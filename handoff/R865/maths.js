// All source records are supplied explicitly by the individual activities.
// Keep measured values separate from inferred and unavailable values.
const maths865Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('maths-865-lab');
  const add=(id,title,question,controls,view,check='查看题中推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'h865-'+id.slice(5),question,controls,check,(values,show)=>view(...values,show));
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

  const violetTone='#755786',muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const xy=(P,places=2)=>'('+P.map(v=>fmt(v,places)).join(', ')+')';
  const shift=(pts,dx,dy)=>pts.map(P=>addV(P,[dx,dy]));
  const degreesTo=(A,B)=>degrees(Math.atan2(B[1]-A[1],B[0]-A[0]));
  const angleShift=(u,z)=>((u-z)%360+360)%360;
  const arrowIcon=(P,c,a=0,s=1)=>at(...P,p('M-15-5H1V-11L16 0L1 11V5H-15Z',c,ink,1.3),s,a);
  const star=(P,s,c=gold)=>polygon(Array.from({length:10},(_,i)=>polar(P,i%2?s*.46:s,-90+36*i)),c,ochre,1.4);
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');
  const dottedPath=(pts,col=muted)=>wire([...pts,pts[0]],col,1.6,'4 3');
  const border=(pts,col=ink,w=2.2)=>wire([...pts,pts[0]],col,w);
  const partition=(A,B,k=1)=>mix(A,B,k);
  const formatShift=(v,axis=0)=>v===0?'不动':(v>0?(axis?'上':'右'):(axis?'下':'左'))+Math.abs(v);
  const offset=(dx,dy)=>[dx&&formatShift(dx),dy&&formatShift(dy,1)].filter(Boolean).join('、')||'不动';
  const rightMark=(A,B,C,c=jade,s=8)=>squareMark(A,B,C,s,c);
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
  const pairResult=(heading,l1,l2,l3,svg,summary,why,footer='')=>[board(heading,l1,l2,l3,svg)+footer,summary,why];
  const dimArrow=(A,B,col)=>distance(A,B)<23?seg(A,B,col,2):vector(A,B,col);
  const rulerIcon=(x,y,s,dir=1)=>r(4,i=>l(x+i*s,y,x+i*s,y+dir*(i%3?3:7),blue,1))+l(x,y,x+3*s,y,blue,1.5);
  const perpendicular=(A,H,B,colour=jade)=>seg(A,H,colour,2.3)+squareMark(A,H,B,6,colour)+mark(H,colour);
  const shapeEdge=(pts,c=blue)=>pts.length===1?mark(pts[0],c,4):pts.length===2?seg(...pts,c,3):polygon(pts,c+'26',c,2);
  const labelIf=(P,s,dx,dy,c=ink)=>txt(P[0]+dx,P[1]+dy,s,45,c,12);
  const movePrompt='橙点左右拖，蓝点上下拖。也可用下方滑条逐格调整。';
  const xyControl=(P,U,s,ix=0,iy=1)=>l(U[0],27,U[0],129,smoke,2)+dashed(P,U,blue,1)+handle(P,s,ix)+drag(iy,bead(...U,7,blue)+d(...U,16,'transparent'),-s,true);


  const shades=[blue,teal,ochre,violet,'#966565','#506789'],tints=[sky,mint,sun,'#eddff6','#efcdca','#d8e1f2'];
  const rangeN=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
  const maxOf=a=>Math.max(...a),minOf=a=>Math.min(...a),mean=a=>sum(a)/a.length;
  const cumulative=data=>data.map((_,i)=>fmt(sum(data.slice(0,i+1)),7));
  const diffs=data=>data.slice(1).map((n,i)=>fmt(n-data[i],7));
  const pct=(x,n,k=1)=>number(100*x/n,k)+'%';
  const shortPct=(x,n,k=1)=>fmt(100*x/n,k)+'%';
  const natural=(x,k=2)=>number(x,k);
  const connector=(A,B,c=ink)=>distance(A,B)>10?arrow(A,B,c):seg(A,B,c,2.5);
  const dashedLine=(x1,y1,x2,y2,c=muted,w=1.5)=>l(x1,y1,x2,y2,c,w,'4 3');
  const tile=(x,y,w,h,label,fill=ice,c=ink,s=14)=>b(x,y,w,h,fill,4,paper,1)+txt(x+w/2,y+h/2+s*.31,label,w-5,c,s);
  const ledger=(rows,shade=()=>null,opts={})=>{
    const {left=19,width=201,top=20,height=116,size=14,weights=rows[0].map(()=>1),rowHead=false,head=true,click=false}=opts;
    const scale=width/sum(weights),h=Math.min(35,height/rows.length),y=top+(height-h*rows.length)/2;
    return rows.map((row,j)=>row.map((value,i)=>{
      const c=shade(i,j,value),dark=head&&j===0,x=left+scale*sum(weights.slice(0,i));
      const g=tile(x,y+j*h,scale*weights[i],h,value,c|| (dark?night:rowHead&&!i?fog:ice),dark&&!c?paper:ink,Math.min(size,h*.67));
      return click&&!dark?tap(0,j-(head?1:0),g):g;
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
  const pie=(values,active=-1,O=centre,radius=53,cols=shades,stepTaps=false,start=-90)=>{
    const total=sum(values);
    if(total===0)return disk(radius,O,ice);
    let a=start;
    const g=values.map((v,i)=>{
      const u=a;a+=v/total*360;
      if(!v)return '';
      const path=v===total?d(...O,radius,cols[i],paper,1.5):arcPath(O,radius,u,a,cols[i],0,true)+
        seg(O,orb(u,radius,O),paper,1.3)+seg(O,orb(a,radius,O),paper,1.3);
      const hi=active===i?(v===total?d(...O,radius+3,'none',ink,2.7):arcPath(O,radius+3,u,a,ink,3.3)):'';
      return stepTaps?tap(0,i,path+hi):path+hi;
    }).join('');
    return g+mark(O,paper,2.5);
  };
  const measureBar=(v,max,unit=1,opts={})=>{
    const {x=68,y=32,h=88,width=73,step=unit,mult=1,base=0,dragAxis=false,live=false,color=teal,index=0}=opts,
      high=Math.min(v,max),s=h/(max-base),top=y+(max-high)*s,n=Math.round((max-base)/step),scaleY=i=>y+h-i*step*s;
    return r(n+1,i=>{const tick=scaleY(i),show=i===0||i===n||i%Math.ceil(n/5)===0;
      return l(x-7,tick,x+width+15,tick,smoke,1)+(show?txt(x-25,tick+4,fmt((base+step*i)*mult,4),34,ink,11):'');
    })+b(x+8,top,width-16,Math.max(0,y+h-top),color,2)+
      r(n+1,i=>l(x+8,scaleY(i),x+width-8,scaleY(i),'#ffffff91',.9))+
      l(x,y-5,x,y+h+1,ink,1.6)+l(x,y+h,x+width+10,y+h,ink,1.6)+
      (base?wire([[x-6,y+h+5],[x+5,y+h+8],[x-6,y+h+11]],ink,1.4):'')+
      (v>max?arrow([x+width/2,y+11],[x+width/2,y-10],orange):live?pointer([x+width/2,top],s,index):'');
  };
  const asSeries=a=>Array.isArray(a[0])?a:[a];
  const bars=(data,labels,opts={})=>{
    const series=asSeries(data),n=labels.length;
    const {min=0,max=maxOf(series.flat())||1,lo=48,hi=217,top=35,base=113,selected=null,paint=null,values=series.length===1,
      digits=2,upper=max,lower=min,cols=shades,on=null,ticks=true,relief=false}=opts;
    const step=(hi-lo)/n,scale=(base-top)/(max-min),W=Math.min(step*.7,62),w=W/series.length,
      X=i=>lo+step*(i+.5),Y=a=>base-(a-min)*scale;
    let g=l(lo,base,hi,base,ink,1.5)+l(lo,top-3,lo,base,ink,1.5);
    if(ticks)g+=r(5,i=>{const y=base-i*(base-top)/4;
      return (i===0?'':l(lo,y,hi,y,smoke,.75))+
        (i===0||i===4?txt(lo-16,y+4,i?upper:lower,28,ink,11):'');
    });
    if(min!==0)g+=wire([[lo-5,base-9],[lo+5,base-6],[lo-5,base-3]],ink,1.6);
    g+=labels.map((s,i)=>{
      const x=X(i);
      const active=selected===null||selected(i),hit=on!==null;
      const group=(hit?b(x-step/2,top-12,step,base-top+35,'transparent',0):'')+
        series.map((arr,j)=>{
          const a=arr[i],y=Y(a),left=x-W/2+w*j,h=base-y;
          const c=paint?paint(i,j,a):active?cols[j]:tints[j];
          return b(left+.7,y,Math.max(1,w-1.4),Math.max(0,h),c,Math.min(3,w*.16))+
            (relief&&h>7?b(left+3,y+2,Math.max(1,w-6),3,'#ffffff77',2):'')+
            (values?txt(left+w/2,y-6,fmt(a,digits),w+3,active?ink:muted,12):'');
        }).join('')+txt(x,133,s,step-2,active?ink:muted,12);
      return hit?tap(on,i,group):group;
    }).join('');
    return {g,X,Y,s:scale,w,step};
  };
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
  const iconLine=(items,i,fill,active)=>items.map((name,j)=>b(23+96*j,24,11,11,fill[j],2)+txt(74+96*j,34,name,73,active===j?ink:muted,12)).join('');
  const markerStrip=(labels,v,values)=>b(22,28,193,94,ice,8)+r(labels.length,j=>{
    const x=22+(j+.5)*193/labels.length;
    return tile(x-193/labels.length/2+1,29,193/labels.length-1,38,labels[j],v===j?sky:ice)+
      tile(x-193/labels.length/2+1,69,193/labels.length-1,49,values[j],v===j?mint:fog);
  });


  movable('math.scaled-pictograph-use-key-interval','方块数量和树木棵数一样吗？','每个绿色方块代表 2 棵树，拖动到 4 块。',3,1,6,1,v=>{
    const treePair=i=>at(42+30*i,88,p('M-12 11V-3 M8 11V-3','none',ochre,2.3)+
      polygon([[-19,-1],[-12,-17],[-5,-1]],teal,jade,1)+polygon([[1,-1],[8,-17],[15,-1]],mint,jade,1),.8);
    return [r(6,i=>b(30+30*i,42,19,19,i<v?teal:ice,3,muted,.7))+r(v,treePair)+
      txt(118,126,'每块代表 2 棵',169),'方块 '+v+' 个','每块 2 棵',v+' × 2','共 '+2*v+' 棵','每加一个方块，下方就多一对小树。要先按图例把方块数换成实际棵数。'];
  },'4 个方块表示 4×2＝8 棵树。',' 个','方块数');
  const scaleRead=(id,title,q,unit,amount,start,top,base,word,why,step=1)=>movable(id,title,q+' 上下拖动柱顶金点，按刻度读数。',start,0,top,step,v=>{
    const y=(base+v*unit),h=98,s=h/top;
    const graph=measureBar(v,top,1,{x:79,y:22,h,width:82,step:1,color:teal})+
      r(top+1,i=>txt(186,124-i*s,fmt(base+i*unit),52,ink,11))+(base?wire([[74,127],[84,130],[74,133]],ink,1.5):'')+pointer([120,120-s*v],s);
    return [graph,'起读 '+base+word,'每格 '+unit+word,'走 '+v+' 格','读数 '+fmt(y)+word,'左侧记格数，右侧记实际量。'+base+'＋'+v+'×'+unit+'＝'+fmt(y)+'。'+(base?'省略的部分不能从零重新数。':'')];
  },why,' 格','格数');
  scaleRead('math.bar-chart-axis-scale','柱顶在第三格，人数是多少？','纵轴从零开始，每格 20 人。',20,3,2,5,0,'人','3 格代表 3×20＝60 人。');
  scaleRead('math.pep4b-double','乡村 24 万人应涂几格？','选择乡村这一栏，每格表示 4 万人。城镇的 32 万人不在这一栏。',4,6,3,8,0,'万人','用乡村数量除以每格人数，24÷4＝6 格。');
  scaleRead('math.rescale-odd-bar','每格 2 人，7 人会落在格线上吗？','把柱顶拖到 7 人的位置，也可停在半格上。',2,3.5,2,5,0,'人','7÷2＝3.5，要画三格半。',.5);
  scaleRead('math.line-axis-break-scale','纵轴省略一段后，点 A 怎样读？','从 40 读到 50，分成 5 个小格。把点 A 放到 40 上方 3 格。',2,3,1,5,40,'','每格 (50−40)÷5＝2。点 A 的读数是 40＋3×2＝46。');
  movable('math.read-a-horizontal-bar-between-numbered-marks-by-its-small-intervals','从 20 到 28，每个小格是多少年？','两刻度之间平均分四格。拖动条形右端，停在 20 后的第三小格。',1,0,4,1,v=>{
    const x=26+7*(20+v*2);
    return [l(26,101,222,101,ink,1.5)+b(26,53,x-26,24,teal,3)+r(15,i=>l(26+14*i,98,26+14*i,i===10||i===14?113:107,ink,1.3))+
      note(26,128,'0')+note(166,128,'20')+note(222,128,'28')+dashedLine(x,44,x,101,ochre)+handle([x,65],14),
      '跨度 8 年','4 个小格','每格 2 年','读数 '+(20+v*2)+' 年','横轴以 0 为起点，右端已超过 20 年。再走 '+v+' 格，增加 '+2*v+' 年。'];
  },'小格为 2 年，从 20 再走三格得到 26 年。',' 格','20 后格数');
  movable('math.draw-bar-chart-axes-scale-and-width','数据最高 36，纵轴画到 30 够不够？','每格 5，增加图纸上的格数。橙箭头表示数据仍超出图的上边界。',6,5,10,1,v=>[
    measureBar(36,v*5,5,{x:78,width:94,h:102,y:26,color:v*5<36?blue:teal}),
    '最高值 36','每格 5','上界 '+5*v,5*v<36?'超过上界':'能够容纳','保持每格 5 不变，增加格数可以提高上界。需要 36÷5＝7.2 格，至少保留 8 个完整小格。'
  ],'把数量轴从 0 延长到至少 40，可以完整表示 36。',' 格','格数');
  inspect('math.choose-a-grid-step-that-fits-the-largest-bar-with-exact-grid-tops','八格纸上，哪种刻度能让三柱都落在格线？','人数依次为 12、24、36。试四种每格人数，同时核对高度和整格条件。',['2 人','4 人','6 人','8 人'],v=>{
    const u=[2,4,6,8][v],h=[12,24,36].map(n=>n/u),fit=maxOf(h)<=8,exact=h.every(Number.isInteger);
    const g=r(9,i=>l(40,115-i*11,213,115-i*11,smoke,1))+r(3,i=>{
      const a=Math.min(8,h[i])*11,x=53+i*56;
      return b(x,115-a,36,a,h[i]>8?orange:teal,1)+note(x+18,134,[12,24,36][i])+(h[i]>8?arrow([x+18,40],[x+18,16],ochre):'');
    });
    return [g,'每格 '+u+' 人','上界 '+8*u+' 人',fit?'全部放得下':'有柱超出',exact?'均为整格':'出现半格',
      '三根柱分别需要 '+h.join('、')+' 格。既不能超过 8 格，又必须都是整数格。'];
  },'每格 6 人时高度为 2、4、6 格，全部满足。');
  inspect('math.bnu-four-lower-chart-scale','十格纵轴如何放下 42 株？','只从给出的每格株数中选，比较第一次能够容纳 42 株的刻度。',['1 株','2 株','5 株','10 株'],v=>{
    const u=[1,2,5,10][v],max=u*10;
    return [measureBar(42,max,u,{x:82,width:95,y:31,h:95}),'最高 42 株','每格 '+u+' 株','上界 '+max+' 株',max>=42?'可以画下':'高于上界','在候选刻度中先排除上界不足的选项，再选能放下数据的最小每格株数。'];
  },'每格 5 株可画到 50 株，是给定选项中满足条件的最小值。');
  movable('math.broken-axis-bar-difference','两根柱都从 8 米起读，差多少？','省略部分上方每格 0.5 米。甲条高出 3 格，拖动乙条到高出 5 格。',4,1,6,1,v=>{
    const a=9.5,z=8+v*.5;
    return [r(7,i=>l(62,114-i*14,201,114-i*14,smoke,1)+txt(42,118-14*i,8+i*.5,35,ink,10.6))+
      b(76,72,44,42,blue,2)+b(143,114-14*v,44,14*v,jade,2)+wire([[56,118],[67,122],[56,126]],ink,1.6)+note(98,133,'甲')+note(165,133,'乙')+pointer([165,114-14*v],14),
      '从 8 米起读','甲 '+a+' 米','乙 '+z+' 米','乙减甲 '+(z-a)+' 米','两条柱用同一段起始刻度，作差时这部分抵消。两柱相差 '+Math.abs(v-3)+' 格。'];
  },'乙 10.5 米，甲 9.5 米，乙比甲远 1 米。',' 格','乙条高出');
  const cropBars=(id,title,q,A,B,start,why)=>movable(id,title,q+' 改变纵轴下界，观察两根柱实际露出的长度。',start,0,start,start/4,v=>{
    const x=A-v,y=B-v;
    return [bars([A,B],['甲','乙'],{min:v,max:B+2,paint:i=>shades[i]}).g,
      '从 '+v+' 起画','甲露出 '+x,'乙露出 '+y,'可见比 '+fraction(y,x),
      '可见部分的比为 ('+B+'−'+v+')÷('+A+'−'+v+')。原数量始终是 '+A+' 和 '+B+'，实际相差 '+(B-A)+'。'];
  },why,'','下界');
  cropBars('math.audit-bar-chart-visual-proportion-and-display-context','露出的柱高是两倍，数量就翻倍吗？','甲 98 件，乙 100 件。把下界从 96 拖回到 0。',98,100,96,'乙实际只比甲多 2 件，100÷98 约为 1.02，并没有翻倍。');
  cropBars('math.bnu-seven-upper-f-crop-axis','从 40 人起画，露出部分有几倍？','两班人数是 42 和 48。区分柱子显示的长度与实际人数。',42,48,40,'下界 40 时两柱露出 2 和 8，高柱露出的长度是低柱的 4 倍。');
  movable('math.compare-stacked-versus-side-by-side-bars-by-question','堆叠图上面一层有多高？','下层从 0 到 14。把总柱顶拖到 21，看上层的两端刻度。',20,15,25,1,v=>{
    const y=126-v*4;
    return [b(83,70,70,56,blue,0)+b(83,y,70,70-y,teal,0)+l(56,70,181,70,ochre,2,'5 3')+note(41,74,14)+note(41,130,0)+note(197,y+4,v)+pointer([118,y],4),
      '下层 14','柱顶 '+v,'上层 '+(v-14),'两端相减','堆叠柱顶部表示累计数量。要读上层本身的数值，必须扣除下层的 14。'];
  },'上层数值为 21−14＝7。','','柱顶');
  movable('math.recover-one-missing-subgroup-bar-from-a-known-pair-total','柱子被遮住，怎样补回乙组？','两组共 29 人，甲有 17 人。调节乙组人数，使两段恰好填满。',8,0,16,1,v=>{
    const D=29-17-v;
    return [b(28,55,29*5.6,42,ice,2,muted,1.5)+b(28,55,17*5.6,42,blue,2)+b(28+17*5.6,55,v*5.6,42,jade,2)+
      dashedLine(190.4,34,190.4,122,ochre,2)+note(190,27,29)+handle([28+(17+v)*5.6,76],5.6)+note(76,121,'甲 17'),
      '甲 17 人','乙 '+v+' 人','两组 '+(17+v)+' 人',D===0?'刚好 29 人':D>0?'还差 '+D+' 人':'超出 '+(-D)+' 人',
      '总数固定，甲组与乙组不重叠。把乙组接在甲组后面，合计需要达到橙色虚线的位置。'];
  },'乙组人数为 29−17＝12 人。',' 人','乙组');
  inspect('math.compare-long-bar-labels','都在 300 与 400 之间，怎样求准确差？','横轴每格 100 人。切换读图方式，留意条末端的数字。',['整格读','看标注','核对差'],v=>{
    const A=40+356*.39,B=40+329*.39;
    return [r(5,i=>l(40+39*i,34,40+39*i,112,smoke,1)+txt(40+39*i,129,i*100,35,ink,11))+
      b(40,48,A-40,16,blue,2)+b(40,83,B-40,16,teal,2)+note(26,60,'甲')+note(26,95,'乙')+
      (v?note(A+17,60,356)+note(B+17,95,329):'')+
      (v===2?l(B,75,A,75,ochre,4):''),
      '每格 100 人',v?'甲 356 人':'都高于 300',v?'乙 329 人':'都低于 400',v===2?'甲多 27 人':'还要核对标签',
      '只用整格可以确定范围。末端标注给出精确人数，求差时用两条记录的原值。'];
  },'356−329＝27，甲比乙多 27 人。');


  const intervals=(id,title,q,names,nums,units,why,focus='change',min=0)=>{
    const dz=diffs(nums),ticks=nums.map((_,k)=>names[k]);
    movable(id,title,q+' 左右拖动金色把手，对照相邻两次记录。',1,1,dz.length,1,k=>{
      const i=k-1,a=nums[i],z=nums[k],v=dz[i],m=Math.max(1,maxOf(nums)*.06),
        {g,X,dx}=plot(nums,ticks,{min,max:Math.ceil(maxOf(nums)+m),interval:i,under:true});
      let insight=focus==='drop'?(v===minOf(dz)?'这一段下降最多。':'还有下降更多的区间。'):
        focus==='edge'?'从首年到末年共变化 '+sign(nums.at(-1)-nums[0])+units+'，要逐段检查是否一直增加。':
        v===maxOf(dz)?'这一段的增量最大。':'还可比较其他区间的增量。';
      return [g+handle([(X(i)+X(k))/2,109],dx),names[i]+' 到 '+names[k],'起 '+a+units,'止 '+z+units,
        v<0?'减少 '+(-v)+units:v>0?'增加 '+v+units:'保持不变','变化量＝'+z+'−'+a+'＝'+v+units+'。'+insight];
    },why,' 段','查看第');
  };
  intervals('math.line-chart-change-rate','最高的读数对应上升最多的一段吗？','等时间间隔记录 4、9、10，比较每段增量。',['①','②','③'],[4,9,10],'','第一段增加 5，第二段只增加 1，第一段上升最多。');
  intervals('math.line-drop-year-end','哪一年的待修课桌减少最多？','2021 至 2024 年按年末统计。',['2021','2022','2023','2024'],[50,42,21,17],'张','分别少 8、21、4 张。2023 年比 2022 年末减少最多。','drop');
  intervals('math.line-endpoints-versus-every-year','借阅量有没有逐年增加？','对照四年记录。注意首末变化与逐年变化的区别。',['第1年','第2年','第3年','第4年'],[800,900,850,960],'本','末年 960 本比首年 800 本多，但第三年比第二年减少了 50 本。','edge',750);
  intervals('math.bnu-seven-upper-f-increase','比较销售额的相邻增量','按先后记录 45、61、70、82 万元。',['第1年','第2年','第3年','第4年'],[45,61,70,82],'万元','三个增量为 16、9、12 万元，最大的是 16 万元。');
  intervals('math.bnu-three-upper-growth-peak','幼苗哪一周到哪一周长得最多？','四次周记录依次为 12、16、23、26 厘米。',['第1周','第2周','第3周','第4周'],[12,16,23,26],'厘米','三段分别长高 4、7、3 厘米，第二周到第三周长得最多。');
  const deltaPair=(id,title,q,names,nums,units,why,metric='读数')=>inspect(id,title,q+' 切换起点和终点，最后把两个数相减。',[names[0],names[1],'看变化'],v=>{
    const [a,z]=nums,{g,X,Y}=plot(nums,names,{cursor:v===2?null:v,interval:v===2?0:-1,max:Math.ceil(Math.max(...nums)*1.2)});
    return [g+(v===2?dashedLine(X(0),Y(a),X(1),Y(a))+connector([X(1),Y(a)],[X(1),Y(z)],teal):''),
      v===2?'两点对比':names[v],metric+' '+(v===1?z:a),v===2?'后来 '+z+units:'单位 '+units,
      v===2?(z<a?'下降 ':'上升 ')+Math.abs(z-a)+units:'实测记录','只比较首末两次记录。'+(v===2?'用较大的记录减小的记录，变化方向由先后顺序确定。':'中间的连线用于表示两端变化。')];
  },why);
  deltaPair('math.bnu-four-lower-plot-order','第 2 天到第 5 天苗高变化多少？','跟踪同一株苗，读两次实测的高度。',['第 2 天','第 5 天'],[4,11],'厘米','苗高由 4 厘米增到 11 厘米，一共长高 7 厘米。','苗高');
  deltaPair('math.bnu-four-lower-compare-trend','影长折线下降了多少？','同一根杆，先读上午 9 时，再读 10 时。',['9 时','10 时'],[27,16],'厘米','影长下降 27−16＝11 厘米。','影长');
  const interpolation=(id,title,q,times,values,why)=>{
    const first=times[0],last=times.at(-1),labels=times.map(x=>x+' 时');
    movable(id,title,q+' 蓝点为实测，金点沿线段移动。',first,first,last,.5,v=>{
      const i=times.slice(1).findIndex(x=>v<=x),a=times[i],z=times[i+1],f=(v-a)/(z-a),y=values[i]+f*(values[i+1]-values[i]),hit=times.includes(v);
      const {g,X,Y,dx}=plot(values,labels,{min:minOf(values)-2,max:maxOf(values)+2,xValues:times,cols:[blue]});
      const x=X(0)+dx*(v-first);
      return [g+dashedLine(x,Y(y),x,113,ochre)+dashedLine(45,Y(y),x,Y(y),ochre)+handle([x,Y(y)],dx),
        v+' 时',hit?'实际记录':'连线估计',fmt(y,2)+' ℃',hit?'在实测点上':'比例 '+fraction((v-a)*2,(z-a)*2),
        hit?'所选时刻在原记录中，温度可以直接读取。':'从 '+a+' 时起经过了这段时长的 '+fraction((v-a)*2,(z-a)*2)+'，按相邻两点间的直线估计为 '+fmt(y)+' ℃，没有这个时刻的实测数据。'];
    },why,' 时','时刻');
  };
  interpolation('math.line-chart-between-observations-unknown','连线上 9 时的温度是实测吗？','8 时实测 6 ℃，10 时实测 10 ℃，请拖到 9 时。',[8,10],[6,10],'9 时的 8 ℃ 由连线估计，不能把它记成新增的一次实际观测。');
  interpolation('math.estimate-between-neighboring-samples-on-a-time-line-chart','两次观测之间怎样按时间估计？','8 时、10 时、13 时测得 14、20、17 ℃。把时间调到 9 时。',[8,10,13],[14,20,17],'9 时在 8 至 10 时的正中间，直线估计为 14＋(20−14)÷2＝17 ℃。');
  movable('math.line-time-gap-spacing','不同观察日之间要不要空格？','每横格 1 天。第一、三次是第 2 天与第 6 天。把中间一次调到第 5 天。',4,3,5,1,v=>{
    const x=a=>32+30*(a-1);
    return [r(7,i=>l(x(i+1),37,x(i+1),112,smoke,1)+note(x(i+1),130,i+1))+
      l(32,79,212,79,ink,1.7)+arrow([x(2),52],[x(v),52],blue)+arrow([x(v),52],[x(6),52],jade)+
      mark([x(2),79],blue,5)+mark([x(6),79],teal,5)+handle([x(v),79],30),
      '日期 2、'+v+'、6','先隔 '+(v-2)+' 格','再隔 '+(6-v)+' 格','每格 1 天','图上只放日期，不补写豆苗的高度。横向格数按日期差安排，与记录所在的行号无关。'];
  },'第 2 天到第 5 天隔 3 格，第 5 天到第 6 天隔 1 格。',' 天','中间日期');
  const compareTime=(id,title,q,names,vals,unit,focus,why,mode='difference',options={})=>{
    const [A,Z]=vals,sums=A.map((a,i)=>a+Z[i]),diff=A.map((a,i)=>fmt(Z[i]-a,4)),start=mode==='total'?0:1;
    const drawMode=options.type||'line',label=options.label||['甲','乙'];
    movable(id,title,q+' 同一次记录上下对齐。蓝色为'+label[0]+'，绿色为'+label[1]+'。',1,1,names.length,1,k=>{
      const i=k-1,a=A[i],z=Z[i],idx=i;
      let g='';
      if(drawMode==='bar'){
        g=bars([A,Z],names,{selected:j=>i===j,max:options.max||maxOf(vals.flat()),cols:[blue,teal]}).g;
      }else{
        const C=plot(vals,names,{cursor:i,cols:[blue,teal],max:options.max||maxOf(vals.flat())+2,min:options.min??0});
        g=C.g+handle([C.X(i),108],C.dx);
      }
      const message={
        difference:['差 '+fmt(Math.abs(z-a),4)+unit,'在'+names[i]+'，'+(a===z?'两组数相同。':(z>a?label[1]:label[0])+'比'+(z>a?label[0]:label[1])+'多 '+fmt(Math.abs(z-a),4)+unit+'。')],
        sum:['合计 '+sums[i]+unit,'同一列的两个数相加。'+(sums[i]===maxOf(sums)?'当前合计最大。':'还有合计更多的记录。')],
        total:['甲累计 '+sum(A.slice(0,k)),'从第一个月累加到当月，甲共 '+sum(A.slice(0,k))+' 毫米，乙共 '+sum(Z.slice(0,k))+' 毫米。两地不能混加。'],
        gap:['相差 '+Math.abs(diff[i])+unit,'期初两地相差 '+Math.abs(diff[0])+unit+'，期末相差 '+Math.abs(diff.at(-1))+unit+'。看两条折线在相同时点的竖向间距。'],
        both:[a>=15&&a<=22&&z>=15&&z<=22?'都在范围内':'未同时满足','按月份分别判断。甲'+(a>=15&&a<=22?'符合':'超出范围')+'，乙'+(z>=15&&z<=22?'符合':'超出范围')+'。只数同时满足的月份。'],
        strict:[z>a?'乙严格较多':z===a?'数量相等':'甲较多','严格超过要求乙的记录大于甲，等于不算。按年依次查找第一处满足条件的记录。']
      }[mode];
      return [g,names[i],label[0]+' '+a+unit,label[1]+' '+z+unit,...message];
    },why,'','记录序号');
  };
  compareTime('math.compare-lines-same-time','同一年阅读节，两校差多少人？','找到第三年，比较乙校与甲校。',['第1年','第2年','第3年'],[[120,160,180],[100,150,190]],'人',3,'第三年乙 190 人、甲 180 人，乙比甲多 10 人。','difference',{max:200});
  compareTime('math.temperature-window-overlap','两地都在 15 至 22 ℃ 的是哪几月？','上下限 15 和 22 都包含在内。',['4 月','5 月','6 月','7 月'],[[12,16,21,25],[15,19,24,26]],'℃',2,'只有 5 月的 16 ℃、19 ℃ 同时在区间内，共 1 个月。','both',{min:10,max:30});
  compareTime('math.parallel-lines-gap-trend','两村产量都上升，差距会扩大吗？','先读期初间距，再读期末间距。',['期初','期末'],[[30,42],[20,36]],'吨',2,'差距由 10 吨减至 6 吨，缩小了 4 吨。','gap',{max:45});
  compareTime('math.find-the-first-observed-lead-change-in-paired-annual-series-and-bound-the-date','乙第一次严格超过甲是哪一年？','依次核查 2021 至 2024 年末设备数量。',['2021','2022','2023','2024'],[[18,21,24,27],[16,21,25,26]],'台',3,'2022 年两组同为 21 台。2023 年乙 25 台、甲 24 台，第一次严格超过。','strict',{min:14,max:30});
  compareTime('math.bnu-seven-upper-f-season-total','只统计甲地三个月的降水量','从四月起累加甲地的记录，到六月停下。',['4 月','5 月','6 月'],[[33,48,79],[51,59,37]],'毫米',3,'甲地累计降水量 33＋48＋79＝160 毫米。','total',{type:'bar',max:80});
  compareTime('math.distinguish-a-shared-peak-day-from-household-maxima','两户哪一天合计用电最多？','以天为单位，合并两户当天的记录。',['第1天','第2天','第3天'],[[9,7,4],[2,6,8]],'度',2,'两户合计依次为 11、13、12 千瓦时，第二天最多。','sum',{type:'bar',max:10});
  inspect('math.two-time-series-common-axes-comparison','同一周借书本数怎样比？','取原图第 2 周一列，在同一把纵尺上读取两点。',['A 班','B 班','作差'],v=>{
    const y=a=>121-1.9*a;
    return [r(6,i=>l(57,y(10*i),205,y(10*i),smoke,1)+note(37,y(10*i)+4,i*10))+l(148,23,148,121,ink,1.6)+
      dashedLine(57,y(40),148,y(40),blue,v===0?3:1.5)+dashedLine(57,y(30),148,y(30),teal,v===1?3:1.5)+
      mark([148,y(40)],blue,v===0?7:4)+mark([148,y(30)],teal,v===1?7:4)+(v===2?l(174,y(40),174,y(30),ochre,4):'')+note(148,139,'第 2 周'),
      '第 2 周',v===1?'读下点':'A 班 40 本',v===0?'读上点':'B 班 30 本',v===2?'相差 10 本':'统一刻度','同周比较要在相同的横坐标上读两个纵坐标。图中蓝色为 A 班，绿色为 B 班。'];
  },'第 2 周 A 班比 B 班多借 40−30＝10 本。');
  inspect('math.bnu-seven-upper-f-rebound','同一下落高度，两个反弹读数差多少？','取横坐标 80 厘米这一列，两球分别反弹到 54、47 厘米。',['甲球','乙球','比较'],v=>{
    const vals=[54,47];
    return [r(5,i=>l(56,122-23*i,208,122-23*i,smoke,1)+note(36,126-23*i,20*i))+r(2,i=>{
      const x=100+63*i,H=122-1.15*vals[i];return dashedLine(x,122,x,H,shades[i],2)+bead(x,H,i===v?9:6,shades[i])+note(x,139,'甲乙'[i]);
    })+(v===2?l(131,122-54*1.15,131,122-47*1.15,ochre,4):''),
      '同从 80 cm','甲 54 cm','乙 47 cm',v===2?'相差 7 cm':'对齐起点','横坐标给出相同的下落高度。比较的是两球在这个条件下各自的反弹高度。'];
  },'甲球多反弹 54−47＝7 厘米。');


  const pieChange=(id,title,q,why,mode,total,lo,hi,start,step,unit,name)=>movable(id,title,q+' 深色弧线标出研究的部分，整圆代表总体。',start,lo,hi,step,v=>{
    const a=mode==='angle'?v/360:mode==='percent'?v/100:v/total,n=a*total,deg=a*360,
      g=pie([a,1-a],0,centre,50,[teal,sky])+r(36,i=>seg(orb(-90+10*i,55),orb(-90+10*i,58),i%9?muted:ink,i%9?.8:2));
    return [g,'总量 '+total+unit,name+' '+number(n)+unit,'占 '+pct(a,1),'角 '+number(deg,2)+'°',
      mode==='angle'?'所占比例为 '+v+'°÷360°，乘总体数量 '+total+' 得到 '+number(n)+unit+'。':mode==='percent'?'用总额 '+total+' 乘 '+v+'%，可得 '+number(n)+unit+'。':
        '先用 '+v+'÷'+total+' 得到占比，再乘 360° 得到角度。占比与角度都从原始数量算起。'];
  },why,mode==='angle'?'°':mode==='percent'?'%':' '+unit,mode==='angle'?'扇形角度':mode==='percent'?'所占百分比':name+'数量');
  pieChange('math.reconcile-counts-and-percentages-across-two-charts','选择步行的 20 人占百分之几？','调查共 80 人。将步行人数调到 20。','20÷80＝25%，应填 25。','fraction',80,5,75,30,5,'人','步行');
  pieChange('math.bnu-seven-upper-f-sector-angle','15 人首选科普，对应多少度？','全班 60 人，各选一种。把科普类调为 15 人。','15÷60＝1/4，扇形角度为 360°×1/4＝90°。','fraction',60,5,55,20,5,'人','科普');
  pieChange('math.bnu-seven-upper-f-angle-back','150 人的一张图，72° 代表多少人？','改变扇形角度到 72°。','72°÷360°＝1/5，150×1/5＝30 人。','angle',150,12,348,120,12,'人','该类');
  pieChange('math.bnu-seven-upper-f-slice-total','800 元经费中的 35% 是多少？','材料费占总经费 35%，把扇形调到这项比例。','800×35%＝280 元。','percent',800,5,95,25,5,'元','材料');
  inspect('math.category-share-from-bar-counts','怎样把活动人数转为全班占比？','每人只选一项，先算总人数，再在扇形图上选活动。',['跳绳','踢毽','跑步'],v=>{
    const n=[12,8,20],labels=['跳绳','踢毽','跑步'];
    return [pie(n,v,centre,53,shades,true),'全班 40 人',labels[v]+' '+n[v]+' 人','占 '+shortPct(n[v],40),'角度 '+9*n[v]+'°',
      '总人数为 12＋8＋20＝40。'+labels[v]+'的占比为 '+n[v]+'÷40＝'+shortPct(n[v],40)+'。'];
  },'跳绳人数占全班的 12÷40＝30%。',2);
  const remainderSector=(id,title,q,arr,why,percent=false)=>{
    const total=percent?100:360,labels=arr.map((_,i)=>'第'+(i+1)+'类'),all=[...arr,total-sum(arr)];
    inspect(id,title,q+' 依次放入已知的扇形，浅色留给尚未分配的部分。',labels,k=>{
      const used=arr.slice(0,k+1),left=total-sum(used);
      return [pie([...used,left],k+1,centre,53,[...shades.slice(0,used.length),fog]),
        '放入 '+used.length+' 类','已用 '+sum(used)+(percent?'%':'°'),'剩余 '+left+(percent?'%':'°'),'剩余角 '+fmt(360*left/total)+'°',
        '整圆为 '+total+(percent?'%':'°')+'。扣除 '+used.join('、')+' 之后，余下部分对应的角度为 '+fmt(left/total*360)+'°。'];
    },why);
  };
  remainderSector('math.bnu-seven-upper-sectors','前两类占 30%、45%，第三类是多少度？','三类刚好组成一整张图。',[30,45],'第三类占 25%，圆心角为 360°×25%＝90°。',true);
  remainderSector('math.bnu-seven-upper-f-rounding','四个扇形，最后一个角怎样补？','前三个圆心角为 93°、108° 和 74°。',[93,108,74],'360°−(93°＋108°＋74°)＝85°。');
  inspect('math.locate-pie-boundaries-from-a-shared-starting-ray','乙的终边从哪里开始量？','从顶端半径起顺时针作图。甲占 20%，乙占 15%。比较单独的乙与累计转角。',['只看甲','只看乙','从起点到乙尾'],v=>{
    const a=[-90,-18,-90][v],q=v===0?-18:36;
    return [pie([20,15,65],-1,centre,47,[blue,teal,ice])+arc(a,q,ochre,53,centre,4)+seg(centre,orb(a,59),ink,1.6)+seg(centre,orb(q,59),ink,1.6),
      '起始朝上','甲 72°','乙 54°','标出 '+(q-a)+'°',v===1?'只从乙的起边量到终边是 54°。':'从最初的起始半径量起，需要把依次经过的各个角加起来。'];
  },'甲乙合计 35%，从顶端转到乙的终边为 360°×35%＝126°。');
  inspect('math.compute-pie-angles-before-rounding-a-percent-label','用 10.4% 继续计算，会不会少 1°？','甲在 48 票中得 5 票。比较先取近似和最后取整，下方把约 37° 至 38° 这一段放大。',['原始票数','先用标签'],v=>{
    const a=v?37.44:37.5,x=125+(a-37.5)*160;
    return [pie([5,43],0,[119,58],33)+l(45,112,205,112,ink,1.6)+r(11,i=>l(45+i*16,108,45+i*16,118,muted,1.2))+
      dashedLine(125,94,125,124,ochre)+bead(x,112,5,teal)+note(45,135,'37°')+note(125,135,'37.5°')+note(205,135,'38°'),
      v?'标签 10.4%':'原值 5/48','角度 '+a+'°','整度 '+Math.round(a)+'°',v?'提前舍入':'最后取整',
      '5÷48 取到百分号前一位小数为 10.4%。用这个标签回算只得 37.44°，落在 37.5° 取整分界的左侧。'];
  },'由原始票数算 360°×5÷48＝37.5°，四舍五入为 38°。',1);
  inspect('math.bnu-seven-upper-f-sector-split','把自由阅读等分成三类','自由阅读占全部时间的 75%，另有 25% 用于集体阅读。',['原来两类','等分自由阅读','看其中一类'],v=>{
    const amounts=v?[25,25,25,25]:[75,25];
    return [pie(amounts,v===2?1:-1,centre,52,v?[teal,teal,teal,blue]:[teal,blue]),'全时段 100%','集体 25%','自由 75%',v?'每类 25%':'尚未细分','细分仅发生在自由阅读的 75% 内。集体阅读仍占原来的四分之一，分母一直是全部阅读时间。'];
  },'75%÷3＝25%，应填 25。');
  inspect('math.sector-label-swap','半圆上该写红卡还是蓝卡？','核对红 20、蓝 10、黄 10 的记录。试着交换图中两种颜色的标签。',['原图','交换红蓝','交换红黄','交换蓝黄'],v=>{
    const order=[[1,0,2],[0,1,2],[1,2,0],[2,0,1]][v],colors=['#ca5b54',blue,gold],n=order.map(i=>[20,10,10][i]);
    return [pie([20,10,10],0,centre,51,order.map(i=>colors[i])),'半圆 20 张','当前为'+'红蓝黄'[order[0]]+'卡','原表 '+n[0]+' 张',n[0]===20?'标签对应':'半圆标签错位','总数 40 张，一半是 20 张，只有红卡满足。两个四分之一圆各代表 10 张。'];
  },'交换原图红、蓝两类的名称，半圆改为红色，蓝、黄各占四分之一。');
  inspect('math.detect-a-total-row-counted-as-a-pie-sector','把合计行也放入扇形图会怎样？','文学 30 本、科普 20 本、其他 10 本。切换是否误选合计行。',['只选三类','误选合计'],v=>{
    const arr=[30,20,10,...(v?[60]:[])];
    return [pie(arr,0,centre,52,[blue,teal,ochre,muted]),
      '文学 30 本','原合计 60 本','软件分母 '+sum(arr),'显示 '+shortPct(30,sum(arr)),
      v?'灰色是误加入的合计 60 本。每本书同时出现在类别和合计中，分母被算成了两倍。':'只选择互不重复的三类，文学占 30÷60＝50%。'];
  },'误选时软件把分母算为 120 本，文学会显示 30÷120＝25%。');
  movable('math.sector-smaller-whole','纸类占比上升，重量也上升吗？','第一周共 100 千克，纸类占 30%。第二周占 40%，调节第二周总量到 60 千克。',90,40,120,5,v=>{
    const z=fmt(v*.4);
    return [note(118,33,'第一周 30%')+splitBar(29,42,150,24,[30,70],[mint,ice],[30,''])+
      note(118,94,'第二周 40%')+splitBar(29,103,1.5*v,24,[z,v-z],[mint,ice],[z,''])+dashedLine(74,39,74,132,ochre),
      '第一周 30 kg','第二周 '+z+' kg','占比高 10 个百分点',z>30?'重量增加':z===30?'重量相同':'重量减少',
      '两条使用同一重量刻度，绿色段是实际纸重。第二周重量为 '+v+'×40%＝'+z+' 千克。'];
  },'第一周 30 千克，第二周 24 千克，纸类实际减少 6 千克。',' 千克','第二周总量');
  movable('math.pie-even-if-hundred','60% 和 40% 加起来刚好 100%，能合图吗？','用两个示例班作检验。甲 40 人，改变乙班人数。甲乙步行率始终为 60% 和 40%。',50,20,60,5,v=>{
    const y=fmt(v*.4);
    return [note(116,32,'甲班 40 人')+splitBar(29,42,120,23,[24,16],[sky,ice],['24','16'])+
      note(116,95,'乙班 '+v+' 人')+splitBar(29,105,v*3,23,[y,v-y],[mint,ice],[y,v-y]),
      '甲步行 24 人','乙步行 '+y+' 人','合计 '+(24+y)+' 人','甲占 '+pct(24,y+24),
      '原来的分母分别是两个班的总人数。若要合并步行人数，甲所占的分母要换成两个班步行人数之和。改变人数就可能改变合并结果。'];
  },'不能直接拼图。先用各班人数算出步行人数，再用两班步行总人数作共同分母。',' 人','乙班人数');
  movable('math.bnu-eight-upper-sales-share','两种单价怎样求平均售价？','以 10 件文具为一组。把 2 元文具调到 6 件，其余单价为 5 元。',5,0,10,1,v=>{
    const total=2*v+5*(10-v);
    return [grid(31,48,35,5,2,(x,y,i)=>tile(x,y,34,31,i<v?'2 元':'5 元',i<v?sky:mint))+
      txt(118,32,'同色同单价',146),'2 元 '+v+' 件','5 元 '+(10-v)+' 件','合计 '+total+' 元','平均 '+total/10+' 元',
      '每件售价按件数计权。十件合计为 2×'+v+'＋5×'+(10-v)+'＝'+total+' 元，再除以 10。'];
  },'2×60%＋5×40%＝3.2 元。',' 件','2 元文具');


  const pairedBars=(id,title,q,labels,data,unit,right,why,names=['甲','乙'],colors=[blue,teal])=>{
    const [A,Z]=data,sums=A.map((x,j)=>fmt(x+Z[j],6)),gaps=A.map((x,j)=>fmt(Math.abs(x-Z[j]),6));
    inspect(id,title,q+' 每个类别从左往右依次是'+names.join('、')+'。',labels,v=>{
      const a=A[v],z=Z[v],h=right(a,z,v,sums,gaps);
      return [bars(data,labels,{cols:colors,selected:i=>i===v,on:0,values:false,max:Math.ceil(maxOf(data.flat())*1.15)}).g,
        labels[v],names[0]+' '+a+unit,names[1]+' '+z+unit,h[0],h[1]];
    },why);
  };
  pairedBars('math.multiple-bar-chart-legend-group-compare','两店梨的销量，应该比较哪两根条？','示例果品图，切换类别，观察同时点亮的两条。',['苹果','梨','桃'],[[6,8,5],[5,4,9]],'箱',
    (a,z,i)=>[i===1?'已到梨类':'换到梨类','高亮两根条来自同一果品。示例中该类甲店 '+a+' 箱、乙店 '+z+' 箱。看图例辨店铺，再在同一类别内读高度。'],
    '查看梨这一类别中分别代表甲店和乙店的两条。',['甲店','乙店']);
  pairedBars('math.reconcile-total-change-with-signed-category-differences-from-paired-bars','各类有增有减，总数如何变化？','按类别查看两次服务人数，比较各类变化对总数的贡献。',['甲类','乙类','丙类'],[[8,7,4],[11,5,4]],'人',
    (a,z,i)=>['变化 '+sign(z-a),'当前类别变化 '+sign(z-a)+' 人。三类变化分别为 ＋3、−2、0，合计时减少部分要扣除。'],
    '首次 8＋7＋4＝19 人，第二次 11＋5＋4＝20 人，总人数增加 1 人。',['首次','第二次']);
  pairedBars('math.choose-between-a-category-with-the-largest-total-and-the-largest-group-gap','合计最多和差距最大是同一项吗？','点选活动，分别查看两个班的合计人数和人数差。',['画画','合唱','球类'],[[14,13,9],[12,6,9]],'人',
    (a,z,i,s,g)=>['合计 '+s[i]+' 差 '+g[i],'当前两班共 '+s[i]+' 人，人数相差 '+g[i]+'。分别对照所有活动的合计 '+s.join('、')+' 与差值 '+g.join('、')+'。'],
    '画画合计 26 人最多，合唱相差 7 人最大。',['甲班','乙班']);
  pairedBars('math.paired-legend-reversal','记录顺序变了，怎样找东门的两条？','原表上午先写东门，下午先写西门。按名称重新对齐。',['西门','东门'],[[9,6],[5,8]],'人',
    (a,z,i)=>[i?'已对齐东门':'现在是西门','蓝条读上午 '+a+' 人，黄条读下午 '+z+' 人。按门的名称选取记录，同一列的两个数字来自不同时间。'],
    '东门上午 6 人，下午 8 人，按蓝、黄顺序画成 6、8。',['上午','下午'],[blue,gold]);
  pairedBars('math.pep3b-combine-table','二组把跑步写在前面，怎样填跳绳一栏？','先按活动名称对齐，观察一组、二组的人数。',['跑步','跳绳'],[[6,9],[8,4]],'人',
    (a,z,i)=>['二组填 '+z,'把两个小组中项目相同的数放进同一列。'+(i?'跳绳在二组记录中排在第二项。':'二组先写的是跑步，换列时仍跟着项目名称。')],
    '二组的跳绳有 4 人，应填 4。',['一组','二组']);
  inspect('math.merge-two-grouped-bar-tables-by-the-shared-category-labels','年份顺序不同，怎样配对？','甲按 2019、2020、2021 年排列。乙原来的第一项是 2021 年。',['原次序','按年份对齐'],v=>{
    const years=[2019,2020,2021],other=v?years:[2021,2019,2020];
    return [ledger([['甲',...years],['乙',...other]],(i,j,value)=>value===2021?warm:null,{head:false,rowHead:true,weights:[.6,1,1,1]}),
      '乙首项 2021','甲的第 3 项',v?'同列同年':'同列不同年',v?'可以比较':'先调顺序','对比时，年份和它的数据要作为整体一起移动。不能把原来的第一项直接放到甲的第一项下方。'];
  },'乙第一项是 2021 年，移到甲图 2021 年这一组。');
  inspect('math.statistics-context-scope-bounded-claim','图题中的范围有多大？','从“四年级一班周三课后借书记录”依次提取对象、时段和项目。',['对象','时段','项目'],v=>{
    const parts=['四年级一班','周三课后','借书记录'];
    return [ledger([['对象',parts[0]],['时段',parts[1]],['项目',parts[2]]],(i,j)=>v===j?i?mint:sky:null,{head:false,rowHead:true,weights:[1,2],click:true}),
      '图上写的是',parts[v],['仅这一个班','仅这一时段','统计借书'][v],'保留限定词','完整图题同时限定调查对象、记录时间和记录事项。超出这些条件的范围还需要其他资料。'];
  },'该图能直接描述四年级一班在周三课后的借书记录。');
  inspect('math.club-favourite-vs-membership','参加人数能够说明喜欢程度吗？','记录来自四（1）班。改变核对的指标，观察哪些格子有数据。',['参加人数','喜爱人数','全校人数'],v=>{
    const options=['参加人数','喜爱人数','全校人数'];
    return [v?ledger([[options[v],'棋社','画社'],['记录','未知','未知']],()=>null):
      bars([12,9],['棋社','画社'],{max:15,paint:i=>shades[i]}).g,
      options[v],v?'棋社未知':'棋社 12 人',v?'画社未知':'画社 9 人',v?'缺这项记录':'相差 3 人',
      '题图只统计四（1）班参加两社团的人数。没有统计其他班，也没有调查每个人的喜爱程度。'];
  },'只可说这个班参加棋社的比参加画社的多 12−9＝3 人。');
  inspect('math.count-all-highest-bars-when-the-maximum-is-shared','最高人数有几个月并列？','按月份依次检查，把与最高值相同的月份全都留下。',['1 月','2 月','3 月','4 月'],v=>{
    const a=[6,4,6,2],keep=rangeN(v+1).filter(j=>a[j]===maxOf(a));
    return [bars(a,['1 月','2 月','3 月','4 月'],{max:8,selected:i=>keep.includes(i),on:0}).g,
      '检查到 '+(v+1)+' 月','本月 '+a[v]+' 人','最大 6 人','已找到 '+keep.length+' 个月',
      '扫描到这里，与最大值相等的月份有 '+keep.map(j=>(j+1)+' 月').join('、')+'。遇到相同的最大值也要保留。'];
  },'1 月和 3 月都是 6 人，并列最多。');
  inspect('math.distinguish-a-peak-sales-day-from-the-larger-total-in-a-fixed-pair-of-days','单日最高和两天总数有什么不同？','观察周一到周四的记录，切换统计范围。',['看单日','前两天','后两天'],v=>{
    const a=[8,26,20,18],f=i=>v===0?i===1:v===1?i<2:i>=2,values=a.filter((_,i)=>f(i));
    return [bars(a,['周一','周二','周三','周四'],{selected:f,max:30}).g,
      v?'合计两天':'单日最多',v?'共 '+sum(values)+' 台':'周二 26 台','前两天 34','后两天 38','按天比最大数是 26。按两天合并时，需要先加起两个数，不能只比较两组中最高的一根柱。'];
  },'最高为周二 26 台，前两天共 34 台，后两天共 38 台，后两天合计更多。');
  inspect('math.normalize-weather-counts-to-observed-days-before-comparing-months','晴天数更多，所占的份额也更大吗？','看两份模拟日历。先逐日计数，再把各自天数当作整体。',['按天数','按份额'],v=>{
    const days=(n,sunny,y)=>v?splitBar(51,y,155,29,[sunny,n-sunny],[mint,ice],[shortPct(sunny,n),'']):
      grid(51,y,15,10,n/10,(x,a,j)=>b(x,a,12,12,j<sunny?gold:ice,2,muted,.8));
    return [note(32,52,'甲')+note(32,108,'乙')+days(20,12,31)+days(30,15,87)+(v?dashedLine(128.5,22,128.5,128,ochre):''),
      v?'比占比':'比天数',v?'甲 60%':'甲 12 天',v?'乙 50%':'乙 15 天',v?'甲更高':'乙更多',
      '甲 20 天中有 12 天晴，乙 30 天中有 15 天晴。记录总天数不同，要分别计算各组的比例。'];
  },'乙晴天数更多。甲的晴天超过一半，乙正好一半。');
  const accrual=(id,title,q,names,sets,unit,why,reader)=>{
    add(id,title,q+' 切换单次与累计，再点不同时间。',[C('时间',names),C('指标',['单次','累计'])],(v,k)=>{
      const data=k?sets.map(cumulative):sets,svg=bars(data,names,{selected:i=>i===v,on:0,max:maxOf(data.flat()),values:sets.length===1}).g,
        values=data.map(t=>t[v]),msg=reader(v,k,values);
      return pairResult(names[v],k?'累计':'单次',sets.length>1?'甲 '+values[0]+unit:values[0]+unit,sets.length>1?'乙 '+values[1]+unit:msg[1],svg,msg[0],why,tabs(1,k,['单次','累计']));
    });
  };
  accrual('math.find-when-a-series-first-leads-in-the-running-total','只看本月，会把超过的时间说早吗？','两组每月记录，蓝色为甲，绿色为乙。',['1 月','2 月','3 月'],[[30,15,12],[10,20,40]],'份',
    '前两个月累计甲 45、乙 30。第三个月甲累计 57、乙累计 70，乙第一次超过。',(i,k,[a,z])=>[
      (k?'从首月到本月合计，':'只比较当月，')+(z>a?'乙比甲多 ':'甲比乙多 ')+Math.abs(a-z)+' 份。'+(k?'从首月开始检查第一次超过。':'题目问的是累计数。')]);
  accrual('math.daily-line-total','每天新贴与到当天共贴了多少？','原图统计每天新增的标签，已贴的都保留。',['周一','周二','周三'],[[18,12,15]],'张',
    '周一结束时为 18 张。周二结束时为 30 张，多出的正是周二新贴的 12 张。',(i,k,[a])=>[
      '当天新增 '+[18,12,15][i]+' 张，到当天为止共有 '+[18,30,45][i]+' 张。累计量的相邻差才是新增量。',k?'含以前贴的':'仅当天新增']);
  inspect('math.chart-purpose-change','把两类新书合在一起看三年趋势','先按年份对齐故事书和科普书，再选择显示内容。',['按类','每年合计','连接总量'],v=>{
    const data=[[30,25,40],[20,35,30]],tot=[50,60,70],names=['第1年','第2年','第3年'];
    return [v===2?plot(tot,names,{max:80,under:true}).g:bars(v?tot:data,names,{max:v?80:45}).g,
      v?'当年新购合计':'故事书、科普书','第 1 年 50 本','第 2 年 60 本','第 3 年 70 本','对同一年内两类新购本数相加，三个年份分别得到 50、60、70 本。只需要一条按年份连接合计点的折线。'];
  },'先按年求两类合计，再以年份作横轴、当年合计本数作纵轴画折线图。');
  inspect('math.align-different-unit-time-series-by-year-and-compare-only-within-series-changes','不同单位的两个指标怎样并列看？','两项共用第一年至第三年的时间顺序，切换各自的纵轴单位。',['营业里程','客运量'],v=>{
    const data=v?[15,12,14]:[80,90,100],names=['第1年','第2年','第3年'];
    return [plot(data,names,{min:v?10:70,max:v?16:110,cols:[v?jade:blue],under:true}).g,
      v?'年度客运量':'年末营业里程',v?'万人次':'千米',data.join('、'),v?'先降后升':'连续上升','把两个指标画在各自标好单位的图中，并保持横轴年度对齐。各看自己的变化方向，不能直接拿高度相减。'];
  },'用时间对齐、纵轴单位各自明确的两张图分别展示变化。');
  inspect('math.bnu-seven-upper-f-dual-scale','一张图上有两根纵轴，应该读哪一根？','聚焦同一年。蓝色柱用左轴，绿色点用右轴。',['快递件数','同比增速'],v=>{
    const a=126-180*.45,z=126-20*3;
    return [l(58,27,58,126,blue,2)+l(178,27,178,126,teal,2)+l(58,126,178,126,ink,2)+b(99,a,38,126-a,sky,2,blue,1.5)+
      note(35,a+4,'180',blue)+note(199,z+4,'20%',jade)+mark([118,z],jade,6)+
      (v===0?dashedLine(58,a,118,a,blue,2.4):dashedLine(118,z,178,z,teal,2.4))+note(58,23,'万件',blue)+note(178,23,'增长率',teal),
      v?'折线点':'柱顶',v?'读右轴':'读左轴',v?'增长 20%':'共 180 万件',v?'相对变化':'实际总量','左轴的量是总件数，右轴的量是增长率。图示两轴单位不同，不能互相代替。'];
  },'要求总件数，要从柱顶向左读，得到 180 万件。',1);
  inspect('math.bnu-seven-upper-f-stopwatch','跨过整分，用时缩短了多少？','将 7 分 08 秒和 6 分 49 秒放到同一时间轴。',['换算原成绩','换算新成绩','同轴作差'],v=>{
    const x=z=>31+5.8*(z-400);
    return [r(4,i=>l(x(400+i*10),48,x(400+i*10),111,smoke,1)+note(x(400+i*10),131,400+i*10))+
      l(31,78,205,78,ink,1.8)+(v!==1?note(x(428),46,'428')+mark([x(428),78],blue,5):'')+
      (v!==0?note(x(409),46,'409')+mark([x(409),78],jade,5):'')+(v===2?arrow([x(428),98],[x(409),98]):''),
      '每分 60 秒',v===1?'6 × 60':'7 × 60',v===1?'加 49 秒':'加 8 秒',v===2?'缩短 19 秒':v?'共 409 秒':'共 428 秒',
      '将两次记录都化成秒再比较。相同路程用时越小，完成得越快。'];
  },'7 分 08 秒＝428 秒，6 分 49 秒＝409 秒，缩短 19 秒。');
  movable('math.distinguish-shooter-share-from-share-of-baskets','柱高为 4 人，进球数也是 4 吗？','每人投 5 次，选中的这组都命中 3 次。使组内人数达到 4。',2,1,6,1,v=>{
    const g=grid(69,26,18,5,v,(x,y,i)=>d(x,y,6,i%5<3?teal:ice,muted,1));
    return [g+r(v,i=>txt(41,30+i*18,i+1,18,ink,11))+'','每行 1 人','每人 3 球','人数 '+v,'共 '+3*v+' 球','每一行的三个绿色标记表示这一人投进的球。图柱高度给出有几人，要乘上每人的命中数。'];
  },'3×4＝12，这组共投进 12 球。',' 人','人数');


  const chartChoice=(id,title,q,labels,vals,unit,xlabel,why,example=true,kind='line')=>{
    const top=Math.ceil(maxOf(vals)*1.15),n=vals.length,line=kind==='line';
    inspect(id,title,q+(example?' 下图使用示例数据。':'')+' 切换显示方式，核对同一批数据。',['条形','折线','读数表'],v=>{
      const cols=n<=5?labels:labels.map((x,i)=>i===n-1||i%2===0?x:'');
      const table=n<=5?[labels,vals]:[labels.slice(0,5),vals.slice(0,5),labels.slice(5),vals.slice(5)];
      const svg=[()=>bars(vals,cols,{max:top,values:n<=6}).g,()=>plot(vals,cols,{max:top,under:true}).g,
        ()=>ledger(table,(i,j)=>j%2===0?sky:ice,{head:false,size:13})][v]();
      const sight=v===0?'每根柱都从同一零点起画，便于直接比较数量。':v===1?
        line?'按时间次序连接相邻记录，能看出升降和变化方向。':'不同地区是并列类别，连线没有时间上的连续变化含义。':'表格便于逐项查找精确的原始读数。';
      return [svg,v===2?'每组上下对读':'横轴 '+xlabel,v===2?'下行为'+unit:'纵轴 '+unit,'共 '+n+' 条',
        !example?'第二年 75 本':line?'观察趋势':'比较数量',sight];
    },why);
  };
  chartChoice('math.draw-line-chart-by-time-and-point-value','连续四天的读书页数如何安排坐标？','观察每天的记录，比较横轴与纵轴含义。',['第1天','第2天','第3天','第4天'],[8,12,10,15],'页数','日期','折线图横轴依次表示日期，纵轴表示当天读书的页数。');
  chartChoice('math.bar-or-line-purpose','十天内豆苗的生长趋势怎样看？','连续观察同一棵苗，记录高度。',rangeN(10,1),[2,2,3,4,6,7,8,8,9,10],'高度/cm','天数','用折线图按天连接各次记录，便于观察高度变化。');
  chartChoice('math.bars-to-line-copy-check','从条形图换成折线图，数字变吗？','三个年末的藏书依次为 60、75、80 本。盯住第二年。',['第1年','第2年','第3年'],[60,75,80],'册数','年份','同一年的原始数据不变，折线图第二个点表示 75 本。',false);
  chartChoice('math.data-choose-bar-line-pie-by-question','怎样突出五年占比的升降？','每年都用当年本地总人口作分母，记录老年人口所占百分比。',['一年','二年','三年','四年','五年'],[12,16,15,17,18],'占比/%','年份','以年份为横轴、占比为纵轴的折线图，能直接观察变化趋势。');
  chartChoice('math.daylight-compare-date-trend-versus-duration-frequency-distribution','白昼由长转短的时点怎样找？','在一年中按日期顺序取五次观测，寻找转折。',['2月','4月','6月','8月','10月'],[11,13,15,14,12],'时长/h','日期','用按日期排列的折线图，看何处从上升转为下降。稀疏观测只能指示大致区间。');
  chartChoice('math.bnu-seven-upper-f-chart-match','比较六个地区的图书馆数量','希望在统一的刻度上对比各区数量。',['甲','乙','丙','丁','戊','己'],[7,12,8,5,10,6],'家数','地区','用条形统计图让各地区共用数量刻度，比较相邻柱高。',true,'bar');
  inspect('math.choose-data-series-direction-for-grouped-survey-bars','一个活动对应两根柱，怎样从表变成图？','下图用两班三种活动的示例报名数。切换分组办法。',['原表','按活动分组','按班级分组'],v=>{
    const names=['跳绳','球类','绘画'],A=[12,6,10],Z=[7,8,9];
    return [v===0?ledger([['班级',...names],['甲班',...A],['乙班',...Z]],(i,j)=>i&&j?tints[j-1]:null):
      v===1?bars([A,Z],names,{max:14}).g:bars(A.map((x,i)=>[x,Z[i]]),['甲班','乙班'],{max:14}).g,
      ['每行一班','每组是活动','每组是班级'][v],['每列一项','蓝甲绿乙','颜色区分活动'][v],v?v===1?'每组 2 根':'每组 3 根':'两行数据',
      v===1?'符合目标':'看分组方式','横轴决定柱子按什么类别分组，图例说明每组中的颜色分别代表什么。题目要让每个活动下面都有两班的柱。'];
  },'横轴用课外活动的名称，图例区分甲班与乙班。');
  const combineRows=(id,title,q,names,values,unit,why,keep=names.map((_,i)=>i),ignore=null)=>{
    const total=sum(keep.map(i=>values[i])),n=names.length;
    movable(id,title,q+' 按记录顺序逐行核对，绿色行计入当前合计。',1,0,n,1,v=>{
      const part=keep.filter(i=>i<v),t=sum(part.map(i=>values[i])),all=names.map((name,i)=>[name,values[i]+(i===ignore?.index?ignore.unit:unit)]);
      const table=ledger(all,(i,j)=>j<v?(keep.includes(j)?mint:salmon):null,{head:false,rowHead:true,weights:[1,1.15]});
      return [table,'查看 '+v+'/'+n,'计入 '+part.length+' 项','合计 '+t+unit,v===n?'记录已核完':'继续核对',
        (part.length?part.map(i=>values[i]).join('＋')+'＝'+t+unit+'。':'先确定需要合并哪些项目。')+
        (keep.length<n?'淡橙色表示已检查但不属于所求范围的项目。':'这里只合并题中可以相加的记录。')];
    },why,' 行','已查看');
  };
  combineRows('math.pep1b-category-total','只合并风景和人物邮票','按清单核对，动物票不计入。',['风景','动物','人物'],[24,16,28],'枚','风景与人物一共 24＋28＝52 枚。',[0,2]);
  combineRows('math.pep2b-table-sum','园地的两批菜收了多少？','记录里还写有小鱼，选同一种物品和单位。',['第一批菜','第二批菜','小鱼'],[320,420,200],'棵','两批菜共 320＋420＝740 棵，小鱼不计入。',[0,1],{index:2,unit:'条'});
  combineRows('math.bnu-two-upper-paired-ticket','上下两行的参加人数怎样合并？','从上行小船读到下行木马，合计两项。',['小船','木马'],[13,16],'人','13＋16＝29 人。');
  combineRows('math.bnu-two-lower-round-score','小鹿三轮套圈一共多少分？','每轮分数各算一次。',['第 1 轮','第 2 轮','第 3 轮'],[27,34,13],'分','27＋34＋13＝74 分。');
  combineRows('math.bnu-two-lower-joined-birds','两类鸟合起来有多少种？','同年记录，两类没有重合，可以直接相加。',['甲类','乙类'],[87,236],'种','没有重合，87＋236＝323 种。');
  combineRows('math.jj4a-pa-study-card','两段台阶首尾连接一共多少级？','先读第一段，再走第二段，两段没有重复的台阶。',['第一段','第二段'],[168,235],'级','168＋235＝403 级。');
  combineRows('math.pep1a-school-gate','门外只数小朋友','只把小朋友计入。',['小朋友','老师'],[3,1],'人','门外有 3 个小朋友。老师不计入小朋友人数。',[0]);
  combineRows('math.pep1a-sort-shapes','球和圆柱放到同一组','检查桌面三类物品，只选球和圆柱。',['球','圆柱','正方体'],[4,5,2],'个','球与圆柱共 4＋5＝9 个。',[0,1]);
  combineRows('math.one-choice-survey-total-versus-marks','分成带杯和没带杯两组','两种情况互斥，每位同学只在一组。',['带水杯','没带水杯'],[18,9],'人','18＋9＝27 人。');
  combineRows('math.combine-class-headcounts-with-unknown-row','合并三个班的人数','三班、四班、五班的名单不重复。',['三班','四班','五班'],[38,37,41],'人','38＋37＋41＝116 人。');
  combineRows('math.survey-choice-unit','每人一票，一共有多少人？','四栏是不同选项，全部选票每张记一次。',['唱歌','舞蹈','演奏','其他'],[8,6,4,3],'票','8＋6＋4＋3＝21 票。每人一票，所以有 21 人投票。');
  combineRows('math.bnu-six-upper-plate-check','把三餐中同一类记录相加','只统计三餐谷薯类记录。',['早餐','午餐','晚餐'],[70,120,90],'克','70＋120＋90＝280 克。');
  const fillMissing=(id,title,q,names,values,total,lo,hi,why,unit)=>movable(id,title,q+' 调节中间的金色分界，合计应到目标虚线。',lo+1,lo,hi,1,v=>{
    const z=values[0]+values[1]+v,s=180/(values[0]+values[1]+hi),x=26+s*total;
    return [r(3,i=>txt(58+i*60,41,names[i],56,ink,12))+r(3,i=>txt(58+i*60,62,[values[0],v,values[1]][i],53,shades[i],14))+
      splitBar(26,81,s*z,28,[values[0],v,values[1]],tints)+dashedLine(x,72,x,127,ink,1.6)+handle([26+(values[0]+v)*s,95],s),
      '目标 '+total+unit,'试填 '+v+unit,'合计 '+z+unit,z===total?'合计相符':z>total?'多 '+(z-total):'少 '+(total-z),
      '另外两项一共 '+sum(values)+unit+'。用总量减去两项的和，再把三项加起来复核。'];
  },why,' '+unit,'缺失记录');
  fillMissing('math.fill-second-bin-from-total','三轮共 87 分，中间一轮得几分？','第一轮 32 分、第三轮 34 分。',['首轮','次轮','末轮'],[32,34],87,15,27,'第二轮 87−32−34＝21 分。','分');
  fillMissing('math.frequency-table-category','每人只选一种午餐，饺子频数是多少？','21 人中，米饭 9 人，面条 7 人。',['米饭','饺子','面条'],[9,7],21,1,9,'21−9−7＝5 人，饺子频数为 5。','人');
  movable('math.pep3b-sample-limit','超过 30 分钟，刚好 30 算吗？','改变严格下限，到 30 时数出两组超过的人。',28,25,35,1,v=>{
    const scores=[[20,30,32,45],[29,31,36,50]],counts=scores.map(a=>a.filter(z=>z>v).length);
    return [ledger([['甲',...scores[0]],['乙',...scores[1]]],(i,j,a)=>i?a>v?tints[j]:a===v?warm:null:null,{head:false,rowHead:true}),
      '严格大于 '+v,'甲 '+counts[0]+' 人','乙 '+counts[1]+' 人','乙减甲 '+(counts[1]-counts[0]),
      '等于下限的橙格不计入，只有大于下限才着蓝色或绿色。比较两组符合条件的人数。'];
  },'甲有 32、45 两人，乙有 31、36、50 三人，乙多 1 人。',' 分钟','下限');
  inspect('math.bnu-three-lower-trip-quote','哪条家庭旅行记录属于长途交通？','逐项查看花费的用途。金额大小不决定所属栏。',['早餐','门票','晚餐','大巴票'],v=>{
    const labels=['早餐','门票','晚餐','大巴票'],values=[18,20,30,40],cat=['餐饮','游览','餐饮','长途交通'];
    return [ledger(labels.map((x,i)=>[x,values[i]+' 元',i===v?cat[i]:'待查']),(i,j)=>v===j?mint:null,{head:false,click:true}),
      labels[v],values[v]+' 元','归入'+cat[v],v===3?'计入交通':'不计交通','分类以费用用途为准。车票对应乘车交通，景点门票和餐费另记。'];
  },'大巴票 40 元填入长途交通栏。');
  accrual('math.rank-round-by-round-decimal-scores-using-running-totals','第二轮得分和两轮合计，谁领先？','蓝色为甲，绿色为乙。先看单轮成绩，再切换累计成绩。',['首轮','次轮'],[[18.4,16.2],[17.8,17.1]],'分',
    '累计甲 34.6 分，乙 34.9 分，乙领先 0.3 分。',(i,k,[a,z])=>[(k?'累计':'本轮')+(a>z?'甲领先':'乙领先')+fmt(Math.abs(a-z))+' 分。两轮总分需把同一人的前两轮得分相加。']);
  movable('math.fill-inverse-multiplication-table','除数、商已填，被除数是多少？','除数固定为 15，余数为 0。移动到商为 18。',15,12,20,1,v=>[
    grid(45,25,7.4,20,15,(x,y,i)=>b(x,y,5.9,5,i%20<v?teal:ice,1)),
    '除数 15','商 '+v,'余数 0','被除数 '+15*v,'点阵每一列都是 15 个。没有余数时，按列数乘每列个数就能复原被除数。'
  ],'被除数＝15×18＋0＝270。','','商');
  inspect('math.pep4b-menu','同一张菜单，怎样合并两份的蛋白质？','切换指标列，留意单位是千焦还是克。',['能量','蛋白质'],v=>[
    ledger([['菜品','能量/kJ','蛋白质/g'],['甲菜',630,8],['乙菜',720,11]],(i,j)=>i===v+1&&j?mint:null),
    v?'蛋白质':'能量',v?'甲 8 克':'甲 630 千焦',v?'乙 11 克':'乙 720 千焦',v?'共 19 克':'共 1350 千焦','同一项指标的两份记录才可相加。蛋白质用克作单位，计算时不引入能量列。'
  ],'蛋白质为 8＋11＝19 克。');
  inspect('math.pep4a-row-order','大数排好序，年份还对应吗？','按借阅册次排序时让同一行的年份随着数值一起移动。',['原顺序','从少到多','从多到少'],v=>{
    const rows=[[2022,1085000],[2023,1080500],[2024,1100000]];
    if(v)rows.sort((a,z)=>(v===1?1:-1)*(a[1]-z[1]));
    return [ledger([['年份','册次'],...rows],(i,j)=>j&&rows[j-1][1]===1080500?mint:null,{weights:[1,1.5]}),
      '最小值所在行','第 '+(rows.findIndex(a=>a[0]===2023)+1)+' 条记录','1080500 册次','对应 2023 年',
      '比较 1085000 与 1080500 时，百万、十万、万位相同，千位上 0 小于 5。排序后仍要保留同一行的年份。'];
  },'1080500 最小，对应 2023 年。');
  movable('math.pep4a-population','两年人口相差几人？','去年 103000 人。让今年人数达到 108000，读出多出的长度。',105000,103000,110000,1000,v=>{
    const x=46+(v-100000)*15;
    return [r(11,i=>l(46+15*i,42,46+15*i,114,smoke,1))+l(46,78,196,78,ink,1.6)+
      note(91,31,'103000')+mark([91,78],blue,5)+l(91,78,x,78,teal,4)+handle([x,78],.015)+note(119,132,'每格 1000 人'),
      '去年 103000','今年 '+v,'相差 '+(v-103000)/1000+' 格','多 '+(v-103000)+' 人','数轴从 100000 开始。看今年比去年多走几格，每格换成 1000 人。'];
  },'108000−103000＝5000 人。',' 人','今年');
  movable('math.bnu-seven-upper-f-stem-key','茎叶图里 74 分重复了几次？','左边的 7 是十位。逐个读右栏的个位数字，保留重复的记录。',2,1,5,1,v=>{
    const vals=[2,4,4,8,9],hits=vals.slice(0,v).filter(x=>x===4).length;
    return [tile(23,53,35,44,7,mint)+l(61,42,61,111,ink,2)+r(5,i=>tile(64+30*i,53,29,44,vals[i],i>=v?ice:vals[i]===4?warm:sky)),
      '十位是 7','已读 '+v+' 个','当前 '+(70+vals[v-1])+' 分','74 有 '+hits+' 个','每一个叶数字都表示一个独立的成绩。两个相同的叶 4 要分别计入。'];
  },'叶 4 出现两次，表示 74 分共有 2 次。',' 个','已查看');


  const probe=(id,title,q,head,items,why,opts={})=>{
    const {weights=[1,1.2],light=tints,initial=0}=opts;
    inspect(id,title,q+' 切换记录，检查它能说明什么。',items.map(a=>a[0]),v=>{
      const [key,row,desc,l1,l2,out]=items[v];
      return [ledger([head,...items.map(a=>a[1])],(i,j)=>j===v+1?light[v]:null,{weights,click:true}),desc,l1,l2,key,out];
    },why,initial);
  };
  probe('math.pep4b-reflection','哪些记录支持主动验算的变化？','只查看作业前后可对照的证据。',['内容','记录'],[
    ['笔色',['用笔','换成蓝笔'],'工具变化','记录笔色','未涉及检查','换一种颜色写字，不能看出交卷前是否主动验证计算。'],
    ['前后行为',['检查','差加回减数'],'上次未检查','这次复算','可以对照','把差与减数相加，看能否还原被减数。前后记录具体行为，可说明主动验算的变化。'],
    ['感受',['感受','喜欢计算'],'个人感受','没有步骤','无法核对','喜欢计算是感受，缺乏实际验算的记录。'],
    ['日期',['时间','日期不同'],'先后时间','日期改变','缺少动作','日期只能说明记录先后，不能单独说明验算行为发生了变化。']
  ],'采用上次交卷前没检查、这次把差加回减数复算的前后记录。');
  probe('math.survey-zero-unreported','没有使用和没有查到能都填零吗？','同一户的两种账单，分别判断。',['项目','原始证据'],[
    ['天然气',['天然气','确认未用'],'已确认','实际用量为零','应填 0','有明确证据表明本月用量为零，0 是一条有效的数量记录。'],
    ['用水',['用水','账单未查到'],'数据未得','实际用量未知','标待查','还没有查到账单，不能从缺失资料推出没有用水。']
  ],'天然气记 0，用水量记未查到或待核实。');
  probe('math.missing-statistic-versus-measured-zero','表里的 0 与破折号有什么区别？','发电量以千瓦时计，图注规定“—”表示没有记录。',['日期','原表'],[
    ['周一',['周一','0'],'已记录','0 千瓦时','确认为零','表中明确写了零。'],
    ['周二',['周二','—'],'没有记录','实际量未知','不能补零','破折号是缺测标记，不参与已测数值的比较。'],
    ['周三',['周三','8'],'已记录','8 千瓦时','大于零','周三记录了正的发电量，和没有记录的周二不同。']
  ],'只有周一能够确认发电量为零。',{initial:1});
  probe('math.compare-a-live-data-summary-with-a-fixed-snapshot-cutoff','统计 10:00 至 10:05 的观测，该按哪个时间？','同一条记录有两个时间字段。',['环节','时刻'],[
    ['测到',['测量','10:00'],'窗口之内','实际观测时间','保留本条','记录按观测发生时刻分组，10:00 正在所给时段内。'],
    ['上传',['入库','10:06'],'晚了 6 分钟','窗口之外','只表示到达','按上传时刻统计会漏掉已经在窗口内完成、稍后才上传的观测。']
  ],'按 10:00 的实际测量时刻分组。',{initial:1});
  probe('math.group-location-observations-only-with-a-comparable-time-window','三地都在二月，指标就相同吗？','目标为同年 2 月每日最高气温的平均。',['地区','原表指标'],[
    ['甲地',['甲','最高气温平均'],'同年 2 月','每日最高','符合口径','甲的时间和统计指标一致，可以使用。'],
    ['乙地',['乙','最高气温平均'],'同年 2 月','每日最高','符合口径','乙与甲使用同一种温度记录。'],
    ['丙地',['丙','最低气温平均'],'同年 2 月','每日最低','指标不同','丙虽在同一月份，使用的却是最低气温。应取得相应的最高气温平均后再比较。']
  ],'先查找或计算丙同期每日最高气温的平均值。',{weights:[.7,1.6]});
  movable('math.bnu-three-lower-empty-share','三组分卡片，收到零张怎么分？','改变示例总量，再回到题中已确认的 0 张。',3,0,12,3,v=>{
    return [r(3,i=>b(22+65*i,43,61,63,ice,7,muted,1)+r(v/3,j=>b(32+65*i+6*j,56+j*3,24,32,tints[i],3,shades[i],1.1))+
      note(52+65*i,127,v/3+' 张')),'共 '+v+' 张','平均分 3 组','每组 '+v/3+' 张',v?'三份相等':'都是空的','已经确认收到的卡片数为 '+v+'，平均分给三组，每组 '+v+'÷3＝'+v/3+' 张。'];
  },'0÷3＝0，每组得到 0 张。',' 张','卡片总数');
  inspect('math.separate-a-zero-category-from-an-unrecorded-day-before-counting-weather','空白日能记成没有下雪吗？','五天的记录为晴、晴、阴、雨、空白。对末日作不同假设，留意原始证据。',['原表','假设雪','假设晴'],v=>{
    const row=['晴','晴','阴','雨',['空白','雪','晴'][v]];
    return [ledger([['1','2','3','4','5'],row],(i,j)=>i===4&&j?warm:null),'共 5 天','已填 4 天','已填雪 0 天',v?'最后一天假设':'缺 1 天',
      v?'最后一格是用于比较的假设。无论假设是哪种天气，前四天记录都不变，因此不能从四天断定完整五天。':'分开标注有效记录与缺测记录。只可确认已填写的四天没有记录雪。'];
  },'图注可写“共调查 5 天，4 天有记录，其中雪为 0 天，另 1 天缺测”。');
  inspect('math.compare-estimates-from-consistent-units-and-windows','0.08 与 80，两个用水量谁多？','同一天、同一班级。切换统一单位，再比较。',['原单位','都用升','都用立方米'],v=>{
    const rows=[['0.08 m³','80 L'],['80 L','80 L'],['0.08 m³','0.08 m³']][v];
    return [ledger([['消息一',rows[0]],['消息二',rows[1]]],(i,j)=>i?tints[j]:null,{head:false}),
      '同一时间','同一班级','1 m³＝1000 L',v?'用水量相同':'先统一单位','水量的数值取决于单位。0.08 立方米等于 0.08×1000＝80 升。'];
  },'两条消息的用水量相同，不能只比较数字大小。');
  movable('math.bnu-six-upper-poster-claim','把海报宣称的节水量放回原图检查','改进前每周 260 升，改进后 215 升。把海报数字调到 50 升。',40,30,60,1,v=>{
    const z=215+v;
    return [bars([260,215,z],['原来','改进后','加回'],{max:280,paint:i=>shades[i]}).g,
      '实际少 45 升','海报 '+v+' 升','加回得 '+z,v===45?'完全相符':v>45?'多写 '+(v-45)+' 升':'少写 '+(45-v)+' 升',
      '海报数字若与实际一致，加回到改进后用量就应等于原来的 260 升。'];
  },'实际节水 260−215＝45 升。海报多写了 50−45＝5 升。',' 升','海报节水量');
  inspect('math.carbon-footprint-add-only-within-boundary-avoid-double-count','照明已经包含在用电里，怎么合计？','单位为千克二氧化碳当量。选择计算范围，检查橙色重复部分。',['只看用电','合并校车','重复照明'],v=>[
    txt(116,34,'用电 40，内含照明 12',184)+splitBar(22,52,2.5*[40,65,77][v],34,[[12,28],[12,28,25],[12,28,25,12]][v],[sky,mint,sun,salmon],[12,28,25,12])+
    txt(116,116,v===2?'照明重复计入':v?'另有校车 25':'照明与其他用电',174),
    '照明 12','其余用电 28',v?'校车 25':'校车未计','合计 '+[40,65,77][v],'用电 40 内含照明 12，另有不重叠的校车 25。重复加照明会把同一项算两次。'
  ],'40＋25＝65 千克二氧化碳当量。');
  const clockString=n=>String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  movable('math.daylight-keep-city-date-and-clock-convention-consistent','把两个时刻都拨快，白昼会变长吗？','示例日出 6 时、日落 18 时。同时拨快 1 小时。',0,0,3,1,v=>{
    const x=a=>30+7.8*a;
    return [r(2,i=>{const k=i?v:0,y=48+55*i;
      return l(30,y,217,y,muted,2)+l(x(6+k),y,x(18+k),y,shades[i],9)+note(x(6+k),y-13,6+k+' 时')+note(x(18+k),y-13,18+k+' 时');
    }),'同时拨快 '+v,'日出 '+(6+v)+' 时','日落 '+(18+v)+' 时','时长 12 小时','两端一起增加相同数，作差时相互抵消。这里只改变钟表计时，同地同日的白昼时长不变。'];
  },'钟表读数都增加 1 小时，白昼时长保持原值。',' 小时','拨快');
  movable('math.verify-sunset-switching-by-location-and-date','从 18:52 往后数 15 分钟','以分钟为单位移动，观察何时跨过整点。',8,0,20,1,v=>{
    const m=18*60+52+v;
    return [r(21,i=>l(30+9*i,72,30+9*i,i===8?102:86,i===8?ochre:muted,1.3))+l(30,74,210,74,ink,2)+
      note(39,119,'18:52')+note(102,119,'19:00')+note(191,119,'19:12')+handle([30+9*v,74],9)+txt(120,43,clockString(m),172),
      '日落 18:52','经过 '+v+' 分钟',v<8?'还差 '+(8-v)+' 分整点':'过整点 '+(v-8)+' 分','时刻 '+clockString(m),'从 18:52 到 19:00 需要 8 分钟，再把多出的分钟计入下一小时。'];
  },'8 分钟走到 19:00，再过 7 分钟，切换时间为 19:07。',' 分钟','日落后');
  movable('math.separate-timetable-observations-from-distance-estimates-in-a-rail-report','只有出发和到达时刻，能求什么？','用同日模拟列车举例。固定出发 08:20，移动到达时间。',130,30,210,10,v=>{
    const x=38+v*.8;
    return [l(38,76,206,76,smoke,3)+l(38,76,x,76,teal,6)+note(53,47,'08:20')+note(x,112,clockString(500+v))+handle([x,76],.8),
      '已知两时刻','用时 '+v+' 分钟','里程未知','速度未知','同日到达时刻减出发时刻得到经历的时间。距离和每一时刻的实际速度还需要其他记录。'];
  },'能够直接得到全程经历的时间。',' 分钟','运行时长');
  movable('math.distinguish-a-digit-limit-from-the-absence-of-a-largest-natural-number','999 再加 1 会怎样进位？','改变起点附近的自然数，观察 999 和后继数的位数。',998,997,1001,1,v=>{
    const digits=String(v).padStart(4,' ');
    return [r(4,i=>tile(24+48*i,31,46,28,'千百十个'[i],sky)+tile(24+48*i,62,46,55,digits[i],mint)),
      '当前 '+v,'位数 '+String(v).length,'前一个 '+(v-1),'后一个 '+(v+1),'个位满十会向十位进一。999 加 1 时连续三次进位，千位上出现 1。'];
  },'最大的三位自然数 999 加 1 后是 1000，仍然是自然数。','','自然数');


  const balance=(id,title,question,a,units,why,labels=rangeN(a.length,1),extra=null)=>{
    const lo=minOf(a),hi=maxOf(a),n=a.length,scale=hi-lo;
    movable(id,title,question+' 上下拖动橙线，让线上多出的量恰好补足线下的缺口。',lo+1,lo,hi,1,v=>{
      const m=lo>=20?lo-2:0,bar=bars(a,labels,{min:m,max:hi+2,paint:i=>a[i]>v?blue:a[i]===v?teal:muted}),Y=bar.Y(v);
      const gain=sum(a.map(x=>Math.max(0,x-v))),need=sum(a.map(x=>Math.max(0,v-x)));
      const gap=a.map((x,j)=>x<v?b(bar.X(j)-bar.w/2+1,Y,bar.w-2,(v-x)*bar.s,'#eabb714f',1,orange,1):'').join('');
      const equal=gain===need;
      return [bar.g+gap+l(50,Y,219,Y,orange,2.3)+pointer([212,Y],bar.s),
        '试分 '+v+units,'多出 '+gain,'还缺 '+need,equal?'正好平衡':'两边未平衡',
        '原来各项合计 '+sum(a)+'，如果每项都为 '+v+'，共需 '+v*n+'。'+(equal?'总量不变，这条橙线就是平均水平。':gain>need?'还有余量，可上移。':'还有缺口，可下移。')+(extra?extra(v):'')];
    },why,' '+units,'平均线');
  };
  balance('math.bnu-eight-upper-summer-window','用四个时点的观测求代表值','甲城四次气温是 24、29、33、26 ℃。',[24,29,33,26],'℃','四次读数的和为 112，除以 4 得 28 ℃。');
  balance('math.mean-by-equal-sharing-redistribution','三盒积木移多补少','原来各盒有 2、4、6 个。找出保持总量不变的分法。',[2,4,6],'个','2＋4＋6＝12，12÷3＝4，每盒 4 个。',['甲盒','乙盒','丙盒']);
  balance('math.jj4a-pa-common-height','四名队员的平均身高在哪里？','记录为 142、146、150、154 厘米，图上从 140 起读。',[142,146,150,154],'厘米','592÷4＝148 厘米。');
  balance('math.jj4a-pa-mean-member','怎样找到四条记录的平均水平？','原始记录是 32、34、38、40 千克，图上从 30 起读。',[32,34,38,40],'千克','144÷4＝36 千克。');
  balance('math.jj4a-pa-stock','一周售出这些牛奶，日均多少箱？','每根柱表示一天，从左到右是周一至周日。',[16,19,18,21,20,22,24],'箱','七天共 140 箱，平均每天 140÷7＝20 箱。');
  balance('math.data-missing-excluded-valid-denominator','投中次数为零的那轮要不要算？','第二轮确实没投中。保持四轮都有自己的位置。',[4,0,6,2],'次','总数 12 除以 4 轮，平均每轮 3 次。实际记录 0 仍要算一轮。');
  balance('math.bnu-seven-upper-f-five-day','五次到校用时，哪条水平线表示日均？','记录为 14、16、18、13、14 分钟。',[14,16,18,13,14],'分钟','合计 75 分钟，75÷5＝15 分钟。');
  const trimExtremes=(id,title,q,a,unit,why,variance=false)=>inspect(id,title,q+' 各去掉一个极端值，其他记录照常保留。',['原记录','去一个最低','再去一个最高'],v=>{
    const low=a.indexOf(minOf(a)),high=a.lastIndexOf(maxOf(a)),keep=i=>!(v&&i===low||v===2&&i===high),rem=a.filter((_,i)=>keep(i)),avg=mean(rem),ss=sum(rem.map(x=>(x-avg)**2));
    return [bars(a,rangeN(a.length,1),{max:maxOf(a)+2,paint:i=>keep(i)?teal:smoke}).g,
      '有效 '+rem.length+' 条','合计 '+sum(rem),'平均 '+number(avg),variance?'方差 '+number(ss/rem.length):'原均值 '+number(mean(a)),
      '绿色保留 '+rem.join('、')+'。合计 '+sum(rem)+' 除以 '+rem.length+'，平均为 '+number(avg)+unit+'。'+
      (variance?'按记录数计算，离差平方和 '+number(ss)+'，方差为 '+number(ss/rem.length)+'。':'灰色只表示被去掉的评分，其他同分记录仍算。')];
  },why);
  trimExtremes('math.jj4a-pa-drop-extremes','去掉最高分和最低分，平均分怎样变？','五位评委评分从左到右为 80、85、88、91、96。',[80,85,88,91,96],'分','去掉 80 和 96，均值为 (85＋88＋91)÷3＝88 分。');
  trimExtremes('math.mean-and-outlier','中间三个相同的分数能只算一次吗？','五份评分是 5、8、8、8、10。',[5,8,8,8,10],'分','去掉 5、10，三条 8 都要计入，平均 24÷3＝8 分。');
  trimExtremes('math.recompute-mean-and-variance-after-trimming-one-extreme-at-each-end','去极值后均值与方差如何重算？','评分 1、3、5、7、14。方差按记录数作分母。',[1,3,5,7,14],'分','剩余 3、5、7 的均值为 5，平方差合计 8，方差为 8/3。',true);
  trimExtremes('math.remove-one-high-and-one-low-score-without-dropping-all-ties','两个 10 分，只去一个最高分','评分为 6、8、9、10、10。',[6,8,9,10,10],'分','剩余 8、9、10 的平均为 27÷3＝9 分。');
  trimExtremes('math.judges-trim-denominator','全部平均和去两端平均一定不同吗？','观察 6、8、8、8、10 五条评分。',[6,8,8,8,10],'分','全部平均 40÷5＝8。去掉 6、10 后平均为 24÷3＝8，结果相同。');
  const divideTotal=(id,title,q,total,target,max,unit,item,why)=>movable(id,title,q+' 总量固定，调节平均分成的份数。',Math.max(1,target-2),1,max,1,v=>{
    const h=Math.min(40,174/Math.min(6,v)),n=Math.min(6,v),step=h*.84,rows=Math.ceil(v/n);
    return [r(v,i=>b(118+(i%n-n/2)*h,90+(Math.floor(i/n)-rows/2)*step,h-3,step-3,tints[i%2],4,shades[i%2],1.2))+
      txt(118,32,'总量 '+total+unit,183),'分 '+v+item,'每'+item+'平均',number(total/v)+unit,v===target?'题中份数':'调整份数',
      '当前按 '+v+item+' 分，'+total+'÷'+v+'＝'+number(total/v)+unit+'。'+(v===target?'已对应题目中的统计对象。':'每一份代表一个统计单位。')];
  },why,' '+item,'份数');
  divideTotal('math.weigh-a-counted-batch-before-estimating-one-light-object','把多片合在一起称，每片多重？','调零后 20 片共 40 克，把下方份数调到 20。',40,20,24,'克','片','合称再除以片数，40÷20＝2，平均每片约 2 克。');
  divideTotal('math.pep3b-daily-diff','找出乙组的日均整理量','只取乙组 5 天的 300 本，甲组每天 65 本不参与这次平均。',300,5,8,'本','天','乙组平均每天整理 300÷5＝60 本。');
  divideTotal('math.jj4a-pa-rope-groups','求乙组人均，哪一个人数作分母？','只用乙组 4 人共 376 下的记录，甲组数据另列。',376,4,6,'下','人','乙组 376÷4＝94，平均每人 94 下。');
  divideTotal('math.mean-per-person-per-group','捐书总量要分给多少人平均？','甲 4 人、乙 6 人，共捐 30 本。把份数调到合计人数。',30,10,12,'本','人','总人数 4＋6＝10，平均每人 30÷10＝3 本。');
  divideTotal('math.average-a-yearly-total-by-twelve-and-separate-mean-from-observed-months','年降水量怎样换成月平均？','一整年记录 1440 毫米，把月份数调到 12。',1440,12,12,'毫米','月','平均每月 1440÷12＝120 毫米。');
  divideTotal('math.pep5a-average-jump','青蛙跳四次，平均每次多远？','总距离为 6.8 米。每份代表一次跳跃。',6.8,4,6,'米','次','平均每次 6.8÷4＝1.7 米。');
  const repeatAmount=(id,title,q,item,per,unit,target,max,why,calc=t=>'总量 '+t+unit)=>movable(id,title,q+' 改变份数，观察总量怎样累积。',Math.max(1,target-1),1,max,1,v=>{
    const n=Math.min(10,v),h=Math.min(35,173/n),rows=Math.ceil(v/n),total=fmt(v*per,5);
    return [r(v,i=>b(118+(i%n-n/2)*h,78+(Math.floor(i/n)-rows/2)*Math.min(h,12),h-2,Math.min(h,12)-1,shades[Math.floor(i/n)%2],2)),
      '每'+item+' '+per+unit,'共 '+v+item,'合计 '+total+unit,calc(total),'每份 '+per+unit+'，共有 '+v+' 份。乘法 '+per+'×'+v+'＝'+total+' 表示这些份的总量。'];
  },why,' '+item,'份数');
  repeatAmount('math.billing-period-use-before-unit-price','总水费要除以多少吨？','连续 3 个月每月平均 8 吨。价格不变且没有其他费用。','月',8,'吨',3,6,'总用水量为 3×8＝24 吨，每吨价格应为总水费除以 24。',t=>'费用除以 '+t);
  repeatAmount('math.mean-reconstruct-total-and-missing-entry','每组平均六份，四组合计多少？','把数量调到 4 组。图中按平均数排放等量条。','组',6,'份',4,7,'平均每组 6 份，四组合计 6×4＝24 份。',t=>'每组仍平均 6');
  repeatAmount('math.bnu-seven-upper-roll','一卷纸展开约几米？','约 80 圈，每圈平均 25 厘米。这里每 10 圈换一行。','圈',25,'厘米',80,80,'约 80×25＝2000 厘米，即约 20 米。',t=>'约 '+fmt(t/100)+' 米');
  const repairMean=(id,title,q,n,old,a,z,word,why)=>movable(id,title,q+' 其他记录不变，只更正出错的一项。',a,a,z,1,v=>{
    const current=old-a+v;
    return [ledger([['项目','原表','更正后'],['本项',a,v],['合计',old,current],['平均',fmt(old/n),fmt(current/n)]],(i,j)=>j&&i===2?mint:null),
      '总数改 '+sign(v-a),n+' 条不变','平均改 '+sign(fmt((v-a)/n)),'现均 '+fmt(current/n)+word,'先减去误写的 '+a+'，再放回 '+v+'，得到合计 '+current+'。记录条数保持 '+n+' 不变。'];
  },why,' '+word,'改后读数');
  repairMean('math.corrected-score-mean','把误记的 4 改成 8，均值增加多少？','4 人原来合计 24 个。',4,24,4,8,'个','正确总数为 24−4＋8＝28 个，平均每人 7 个。');
  repairMean('math.update-mean-and-check-median-after-a-single-record-correction','十条读数更正一条，平均数变多少？','原均值 23，原总和 230。把 18 改为 28。',10,230,18,28,'','合计增加 10，平均增加 1，正确均值为 24。');
  const appendValue=(id,title,q,n,avg,last,unit,why)=>inspect(id,title,q,['原统计','补入记录','重算平均'],v=>{
    const total=n*avg+last,k=v?n+1:n;
    return [ledger([['记录','条数','合计'],['原来',n,n*avg],['新增',v?1:'—',v?last:'—'],['当前',k,v?total:n*avg]],(i,j)=>j===v+1?tints[v]:null),
      '原均值 '+avg+unit,v?'实测 '+last+unit:'还没新增','除以 '+k,v===2?'新均 '+number(total/k):'先恢复总量',
      '原来 '+n+' 条的总量为 '+n+'×'+avg+'＝'+n*avg+'。'+(v?'补入一条实测后条数变为 '+(n+1)+'，总量变为 '+total+'。':'只能由原平均数和条数还原合计。')];
  },why);
  appendValue('math.jj4a-pa-mean-change','第七天的雨量怎样并入六天平均？','前六天每天平均 4 毫米，第七天实测 11 毫米。',6,4,11,'毫米','(6×4＋11)÷7＝5 毫米。');
  appendValue('math.bnu-eight-upper-mean-outlier','新增一轮实得 0 分，平均数不变吗？','前四轮平均 12 分，第五轮确实得了 0 分。',4,12,0,'分','总分为 48，轮数变为 5，新平均分为 48÷5＝9.6。');


  const weighted=(id,title,q,names,base,count,vals,why,opts={})=>{
    const {parts='人数',field='人',unit='',target='平均',step=1,share=1,extra=''}=opts;
    const hi=opts.hi??count+2*step,lo=Math.max(step,count-2*step),start=count===lo?count+step:lo;
    movable(id,title,q+' 改变第二组的'+parts+'，把上方的份数与下方的贡献作比较。',start,lo,hi,step,v=>{
      const x=base*vals[0],y=v*vals[1],weights=[base,v],partsTotal=base+v,current=fmt(x+y,6),avg=current/partsTotal;
      return [txt(118,31,names[0]+' 与 '+names[1]+' · '+parts,190,ink,13)+splitBar(23,39,190,28,weights,[sky,mint],weights)+
        txt(118,96,'各自贡献',180,ink,13)+splitBar(23,104,190,28,[x,y],[sky,mint],[fmt(x,5),fmt(y,5)]),
        '共 '+partsTotal+field,'合计 '+current+unit,target==='合计'?'先乘后加':'加权 '+(share===100?pct(avg,1):number(avg)),v===count?'题中权重':'调到 '+count+field,
        names[0]+'为 '+base+'×'+vals[0]+'＝'+fmt(x)+'，'+names[1]+'为 '+v+'×'+vals[1]+'＝'+fmt(y)+'。'+(target==='合计'?'相加即为所求总量。':'合计再除以 '+partsTotal+'。')+extra];
    },why,' '+field,names[1]+parts);
  };
  weighted('math.mean-compare-combine-unequal-group-counts','求两组共完成多少张','甲组 2 人平均 4 张，乙组 1 人完成 10 张。',['甲组','乙组'],2,1,[4,10],'2×4＋1×10＝18 张。',{unit:'张',target:'合计'});
  weighted('math.subgroup-size-mean','纸鹤合并，平均数要怎样加权？','甲 2 人平均 8 只，乙 6 人平均 12 只。',['甲组','乙组'],2,6,[8,12],'(2×8＋6×12)÷8＝11 只。',{unit:'只'});
  weighted('math.group-mean-total-check','两组踢毽总数怎样从人均还原？','甲组 6 人平均 20 个，乙组 4 人平均 15 个。',['甲组','乙组'],6,4,[20,15],'120＋60＝180 个。',{target:'合计',unit:'个'});
  weighted('math.choose-capacity-or-paid-attendance-as-weights-for-occupancy-and-unit-price','平均票价该按座位还是按售出票数算？','甲厅 40 座售一半，乙厅 60 座全售出。单价分别为 20 与 40 元。',['甲厅','乙厅'],20,60,[20,40],'实际售出 20＋60＝80 张。总票款 2800 元，每张平均 35 元。',{parts:'售出票数',field:'张',unit:'元',step:10,hi:60,extra:'乙厅只有 60 座。'});
  weighted('math.bnu-eight-upper-menu-weight','点心每块平均售价','2 块糕每块 3 元，4 块饼每块 6 元。',['糕','饼'],2,4,[3,6],'总价 2×3＋4×6＝30 元，平均每块 5 元。',{parts:'块数',field:'块',unit:'元'});
  weighted('math.bnu-eight-upper-combined-poll','两站合并后的支持率','甲 40 人中一半支持，乙 60 人中四分之三支持。',['甲站','乙站'],40,60,[.5,.75],'合计 20＋45＝65 人支持，总人数 100，支持率为 65%。',{unit:'人',share:100,step:20});
  weighted('math.bnu-eight-upper-combined-days','两段借阅量合并求五天日均','前 2 天日均 18 本，后 3 天日均 23 本。',['前段','后段'],2,3,[18,23],'前段 36 本，后段 69 本，五天日均 (36＋69)÷5＝21 本。',{parts:'天数',field:'天',unit:'本'});
  weighted('math.weight-sampled-group-means-by-represented-populations','两个抽样区怎样估计合并户均？','各抽 10 户，样本户均为 2 和 4 千克。甲区 100 户，乙区 300 户。',['甲区','乙区'],100,300,[2,4],'按两区总户数加权，估计 (100×2＋300×4)÷400＝3.5 千克。',{parts:'总户数',field:'户',unit:'kg',step:50,extra:'用各区总户数加权，合并结果仍是估计值。'});
  weighted('math.normalize-purpose-weights-for-a-composite-score','项目分数按 3∶2 计算','操作 80 分、说明 90 分，操作权为 3，说明权为 2。',['操作','说明'],3,2,[80,90],'(3×80＋2×90)÷5＝84 分。',{parts:'权重',field:'份'});
  weighted('math.bnu-eight-upper-panel-score','内容占七成，表达占三成','内容得 80 分，表达得 90 分。用 7 份和 3 份表示。',['内容','表达'],7,3,[80,90],'80×70%＋90×30%＝83 分。',{parts:'权重',field:'份'});
  weighted('math.bnu-eight-upper-merge-groups','按人数合并日均阅读时间','甲 6 人日均 20 分钟，乙 4 人日均 35 分钟。',['甲组','乙组'],6,4,[20,35],'总阅读 120＋140＝260 分钟，合计 10 人，人均 26 分钟。',{unit:'分'});
  weighted('math.estimate-a-grouped-mean-by-midpoints-with-error-bounds','没有原始数，如何用组中值估计均值？','[0,10) 有 2 条，[10,20) 有 3 条，分别以 5 和 15 代替。',['首组','次组'],2,3,[5,15],'(2×5＋3×15)÷5＝11，仅为估计值。',{parts:'频数',field:'条',extra:'这些数由组中值近似，无法还原每条原始读数。'});
  divideTotal('math.bnu-eight-lower-waste','四天的可回收纸张，日均多少？','总量 12 千克，取宣传前的四天作统计时段。',12,4,7,'千克','天','12÷4＝3 千克。');
  const compareRate=(id,title,q,names,nums,parts,totalUnit,divider,rate,why)=>inspect(id,title,q+' 切换总量和换算后的同一单位。',['总量',divider,'单位量'],v=>{
    const x=nums.map((z,i)=>z/parts[i]),data=[nums,parts,x][v],units=[totalUnit,divider,rate][v];
    return [bars(data,names,{max:Math.ceil(maxOf(data)*1.15),paint:i=>shades[i]}).g,units,names[0]+' '+number(data[0]),names[1]+' '+number(data[1]),'相差 '+number(Math.abs(data[0]-data[1])),
      '把两边的总量分别除以各自的份数，得到 '+nums[0]+'÷'+parts[0]+'＝'+number(x[0])+'，'+nums[1]+'÷'+parts[1]+'＝'+number(x[1])+'。'];
  },why);
  compareRate('math.compare-average-daily-output-from-unequal-observation-days','谁每天平均完成的纸叶更多？','小方 7 天完成 84 片，小许 9 天完成 90 片。',['小方','小许'],[84,90],[7,9],'总片数','天数','片/天','小方每天平均 12 片，小许 10 片，小方更多。');
  compareRate('math.compare-waste-amounts-on-an-equal-per-hundred-residents-basis','把社区材料量都换成每百人','甲 200 人为 2 个百人组，乙 300 人为 3 个百人组。',['甲','乙'],[80,90],[2,3],'千克','百人组数','千克/百人','每百人甲 40 千克、乙 30 千克，甲多 10 千克。');
  compareRate('math.compare-unit-rate-choice-by-division','颜料按每瓶比较，哪包更合算？','第一包 9 元 3 瓶，第二包 16 元 4 瓶。',['第一包','第二包'],[9,16],[3,4],'总价/元','瓶数','元/瓶','每瓶分别是 3 元和 4 元，第一包便宜。');
  compareRate('math.compare-variance-across-unequal-counts-by-normalizing-squared-deviations','用平方和比较波动，为什么还要看记录数？','甲 4 条，乙 10 条。离差平方和为 20 与 30。',['甲','乙'],[20,30],[4,10],'离差平方和','记录数','方差','甲方差为 5，乙方差为 3，甲波动更大。');
  compareRate('math.compare-mean-squared-deviation-with-unequal-counts','记录条数不等，谁的方差更小？','甲 4 条，乙 8 条。离差平方和为 12 与 16。',['甲','乙'],[12,16],[4,8],'离差平方和','记录数','方差','甲方差 12÷4＝3，乙方差 16÷8＝2，乙波动较小。');
  const threshold=(id,title,q,a,lo,hi,goal,unit,why)=>movable(id,title,q+' 拖动达标线。达到或超过都算入。',goal-1,lo,hi,1,v=>{
    const {g,Y,s}=bars(a,rangeN(a.length,1),{min:Math.max(0,lo-3),max:hi+3,paint:i=>a[i]>=v?teal:muted}),
      n=a.filter(x=>x>=v).length;
    return [g+l(50,Y(v),214,Y(v),ochre,2)+pointer([212,Y(v)],s),
      '达标线 '+v+unit,'高于 '+a.filter(x=>x>v).length+' 人','恰等 '+a.filter(x=>x===v).length+' 人','达标 '+n+' 人','逐个检查原记录。恰好等于规定数量也符合“不少于”的条件。'];
  },why,' '+unit,'达标线');
  threshold('math.average-target-count','平均 8 题代表所有人都达标吗？','三人答对 6、8、10 题。达标线为 8。',[6,8,10],5,10,8,'题','8 和 10 达标，实际 2 人。不能只用平均数代替逐人判断。');
  threshold('math.pep6a-threshold-rule','100 次恰好在线上，是否计入？','记录为 99、100、101、102 次。规定不少于 100 次达标。',[99,100,101,102],98,103,100,'次','100、101、102 都满足，共 3 人。');
  movable('math.sh54-5a-period-increments','从第二年末到第五年末，到底隔几年？','起、终累计量为 18、42。移动到第五年末，先数走过的间隔。',3,2,5,1,v=>[
    r(4,i=>mark([45+48*i,77],i<=v-2?teal:muted,5)+txt(45+48*i,106,'第'+(i+2)+'年',44,ink,12))+
    r(v-2,i=>arrow([49+48*i,77],[88+48*i,77]))+note(45,46,18)+note(189,46,42)+handle([45+(v-2)*48,77],48),
    '累计增 24','已过 '+(v-2)+' 年','全段 3 年',v===5?'年均 8':'移到第 5 年','只知道两端的累计记录，不能补写中间的各年值。第二年末到第五年末经历 3 个完整年份。'
  ],'年均增加 (42−18)÷(5−2)＝8。','','到第几年');
  movable('math.mean-over-date-boundary','跨月开放，首尾都算几天？','从 4 月 29 日数到 5 月 2 日，四月有 30 天。',2,1,4,1,v=>[
    r(4,i=>tile(20+50*i,38,48,31,i<2?'4 月':'5 月',i<2?sky:mint)+tile(20+50*i,69,48,48,[29,30,1,2][i],i<v?warm:ice)),
    '首日也算','已数 '+v+' 天','纸张 10 kg',v===4?'日均 2.5 kg':'补齐全部日期','每天都开放，起始日和结束日也都贡献一整天。要用总量除以实际开放天数。'
  ],'4 月两天、5 月两天，共 4 天。日均 10÷4＝2.5 千克。',' 天','已计天数');
  inspect('math.line-interval-mean-gain','两段观测间隔不同，哪段年均长得多？','树高在第 1、3、4 年末分别为 80、92、100 厘米。',['第 1 到 3 年','第 3 到 4 年'],v=>[
    plot([80,92,100],['1年末','3年末','4年末'],{xValues:[1,3,4],min:75,max:105,interval:v}).g,
    v?'从 92 到 100':'从 80 到 92',v?'增长 8 厘米':'增长 12 厘米',v?'经历 1 年':'经历 2 年',v?'年均 8 厘米':'年均 6 厘米','每段的增量都要除以各自的年数。横向距离按实际间隔绘制，年均增长越多，连线越陡。'
  ],'前段年均 12÷2＝6 厘米，后段年均 8÷1＝8 厘米，后段更多。');
  inspect('math.score-choice-before-trial','三轮模拟成绩，用最高值还是平均值？','依次记录为 100、106、109 次。选择统计量，比较两条水平线。',['最高','平均','作差'],v=>{
    const {g,Y}=bars([100,106,109],['第一轮','第二轮','第三轮'],{min:90,max:116});
    return [g+(v!==1?dashedLine(50,Y(109),217,Y(109),ochre,2):'')+(v!==0?dashedLine(50,Y(105),217,Y(105),teal,2):''),
      '总数 315 次','最高 109 次','平均 105 次',v===2?'相差 4 次':'查看水平线','最高值取自单次记录，平均值用 315÷3 得到。两种取法回答的问题不同。'];
  },'最高值比平均值多 109−105＝4 次。');
  inspect('math.separate-average-from-share','比较三组人均借书量怎样画？','每组人均为 4、6、5 本，人数未知。',['看记录','画人均柱','核对总量'],v=>[
    v===1?bars([4,6,5],['甲','乙','丙'],{max:8,paint:i=>shades[i]}).g:
      ledger([['组别','人均','人数'],['甲',4,'未知'],['乙',6,'未知'],['丙',5,'未知']],(i,j)=>j&&i===(v?2:1)?v?warm:sky:null),
    '每人每月','甲 4 本','乙 6 本','丙 5 本','三组人均可以共用统一的刻度画条形图。把三个人均数相加无法得到全班总量，还缺各组人数。'
  ],'用等宽直条分别表示 4、6、5 本，纵轴注明人均借书量。');
  intervals('math.pressure-drop-per-equal-height','每升高一千米，气压下降一样多吗？','模型海拔从 0 到 2 千米，按同样间隔记录气压。',['0 km','1 km','2 km'],[101,90,80],'千帕','前段降 11，后段降 10，前段多下降 1 千帕。','drop',70);


  const deviationSS=(a,x=mean(a))=>sum(a.map(t=>(t-x)**2)),variance=a=>deviationSS(a)/a.length;
  const stripStats=(a,x=mean(a),opts={})=>{
    const {low=minOf(a),high=maxOf(a),selected=-1,threshold=null}=opts,
      lo=Math.min(low,x),hi=Math.max(high,x),s=158/(hi-lo||1),X=z=>40+s*(z-lo),
      h=Math.min(22,81/a.length),Y=i=>73+h*(i-(a.length-1)/2);
    const g=r(a.length,i=>seg([X(x),Y(i)],[X(a[i]),Y(i)],a[i]<x?blue:teal,3)+
      d(X(a[i]),Y(i),5,i===selected?orange:a[i]<x?blue:jade,paper,1))+
      dashedLine(X(x),26,X(x),115,ochre,1.7)+l(40,118,198,118,ink,1.4)+note(40,136,fmt(lo,2))+
      (hi>lo?note(198,136,fmt(hi,2)):'')+txt(118,29,'基准 '+number(x),164,ink,12);
    return {g,X,Y,s};
  };
  const ssWalk=(id,title,q,a,why,unit='')=>movable(id,title,q+' 逐行查看偏离平均数的长度。蓝点在均值左边，绿点在右边或线上。',1,1,a.length,1,v=>{
    const x=mean(a),ss=deviationSS(a.slice(0,v),x),z=a[v-1]-x;
    return [stripStats(a,x,{selected:v-1}).g,'当前 '+a[v-1]+unit,'离差 '+sign(fmt(z)),'平方 '+fmt(z*z),'已累加 '+number(ss),
      '原均值为 '+number(x)+'。记录 '+a[v-1]+' 相对均值的离差为 '+number(z)+'。'+(v===a.length?'平方和为 '+number(ss)+'，除以 '+v+' 条得方差 '+number(ss/v)+'。':'所有条目的离差平方相加得到离差平方和。')];
  },why,' 条','已查看');
  ssWalk('math.calculate-a-sum-of-squared-deviations-from-the-correct-center','把每条离差平方后相加','记录为 5、7、9。橙色虚线放在均值 7。',[5,7,9],'离差为 −2、0、2，平方和 4＋0＋4＝8。');
  ssWalk('math.bnu-eight-upper-variance-units','读数 3、6、9 的方差是多少？','方差使用数据个数作分母。',[3,6,9],'平均值 6，离差平方和 18，方差为 18÷3＝6 平方毫米。','毫米');
  ssWalk('math.bnu-eight-upper-sales-dispersion','销量围绕 10 台怎样波动？','只计算甲款四个月的记录。乙款每月均为 10 台。',[8,12,8,12],'每次离差的平方为 4，方差为 16÷4＝4 平方台。','台');
  const pairedStats=(id,title,q,A,Z,why,mode='spread',target=0)=>inspect(id,title,q+' 切换两组时位置和刻度保持一致。',['甲组','乙组'],v=>{
    const a=v?Z:A,m=mean(a),x=mode==='target'?target:m,ss=deviationSS(a,x),all=[...A,...Z],low=minOf(all),high=maxOf(all),
      g=mode==='trend'?plot(a,rangeN(a.length,1),{min:low-1,max:high+1,cols:[shades[v]]}).g:stripStats(a,x,{low,high}).g,
      info={
        spread:['方差 '+number(ss/a.length),'极差 '+(maxOf(a)-minOf(a)),'均值描述中心位置。比较整齐程度可以看数据偏离自己平均数的大小。'],
        target:['偏差平方和 '+ss,'均方误差 '+number(ss/a.length),'以给定目标 '+target+' 为基准。即使每次读数相同，也可能都偏离目标，不能把稳定与接近目标混为一谈。'],
        max:['最好 '+maxOf(a),'最低 '+minOf(a),'题目只比较各组中最高的一次，其他读数和平均值不作为这次比较依据。'],
        mean:['合计 '+sum(a),'次数 '+a.length,'分别用总和除以记录数，再比较平均水平。不能只比较某一次的结果。'],
        trend:['方差 '+number(ss/a.length),v?'连续下降':'连续升高','重新排列同一组数据不会改变总和与离差平方和。折线还保留了时间顺序。']
      }[mode];
    return [g,v?'乙组':'甲组','均值 '+number(m),...info];
  },why);
  pairedStats('math.compare-variation-around-the-mean-with-squared-error-around-a-target','测得很稳定，就一定更接近 20 吗？','虚线固定在目标 20。甲四次为 22，乙有两次 19、两次 21。',[22,22,22,22],[19,19,21,21],'甲以目标 20 为基准的均方误差是 4，乙是 1，乙更小。','target',20);
  pairedStats('math.estimate-population-spread-from-comparable-sample-variances','样本方差变化，能推断总体变化吗？','用同一名单 3、4、6、7 中可能抽到的两组两条样本作例，按条数计算。',[4,6],[3,7],'两次样本方差为 1、4，可以来自同一总体的抽样差异，不能断定总体方差变化。');
  pairedStats('math.bnu-eight-upper-team-centres','平均拦网都是 5 次，每局也一样吗？','构造两个满足原条件的示例，比较各局记录。',[5,5,5],[2,5,8],'只能确定两队均值相同。示例中逐局表现、最小值与方差都不同。');
  pairedStats('math.bnu-eight-upper-cutoff-goal','只比最好成绩，两队各选哪次？','三次记录分别为甲 150、152、154，乙 149、150、157 厘米。',[150,152,154],[149,150,157],'甲最高 154，乙最高 157，乙胜出 3 厘米。','max');
  pairedStats('math.bnu-eight-upper-seedling-stability','平均苗高一样，哪组更整齐？','甲有 9、10、11 厘米，乙有 8、10、12 厘米。',[9,10,11],[8,10,12],'甲的偏离较小，方差 2/3 小于乙的 8/3，所以甲组较整齐。');
  pairedStats('math.bnu-eight-upper-performance-choice','每轮平均积分谁多？','甲的记录为 2、5、8，乙为 4、4、4。',[2,5,8],[4,4,4],'甲均值 5，乙均值 4，甲平均每轮多 1 分。','mean');
  pairedStats('math.read-time-order-beyond-mean-and-variance','均值和方差相同，温度走势一定相同吗？','两地按时间顺序排出四次温度。',[16,18,20,22],[22,20,18,16],'两者平均气温都是 19 ℃，方差均为 5 ℃²，但甲地升温，乙地降温。','trend');
  pairedStats('math.compare-variability-with-a-common-scale-before-reading-center','平均读数都是 7，谁更集中？','甲的三次读数均为 7，乙为 5、7、9。',[7,7,7],[5,7,9],'甲的三个读数都等于均值，方差为 0，更集中。');
  const splitSS=(id,title,q,a,start,end,why)=>movable(id,title,q+' 在相邻数之间移动金色切口。两组各自重算平均数。',start,1,end,1,v=>{
    const A=a.slice(0,v),Z=a.slice(v),x=mean(A),y=mean(Z),s=deviationSS(A),z=deviationSS(Z),w=184/a.length;
    return [r(a.length,i=>tile(25+w*i,44,w-2,35,a[i],i<v?sky:mint))+
      handle([25+v*w,89],w)+txt(117,121,'均值 '+number(x)+' 与 '+number(y),183),
      '切在 '+a[v-1]+' 后','左组 '+number(s),'右组 '+number(z),'合计 '+number(s+z),
      '左、右组各用自己的均值计算离差平方和。两组均值相差 '+number(Math.abs(y-x))+'，组内平方和合计为 '+number(s+z)+'。'];
  },why,'','左组条数');
  splitSS('math.calculate-the-within-group-sum-of-squares-using-separate-means','切分后，组内平方和怎样合并？','左组取 2、4、6，右组取 8、10。',[2,4,6,8,10],2,4,'A 均值 4，离差平方和 8。B 均值 9，离差平方和 2。合计 10。');
  splitSS('math.bnu-eight-upper-split-loss','在 4 后切开，每组有多分散？','将数据 2、4、10、12 在第二条后切开。',[2,4,10,12],1,3,'两组均值 3 与 11，组内离差平方和各为 2，合计 4。');
  splitSS('math.compare-group-sizes-when-mean-gaps-tie','均值差相同，哪种分组更集中？','甲在第一个数后切，乙在第二个数后切。',[0,2,4,6],1,2,'甲两组的平方和合计 8，乙合计 4。按最小原则选乙。');
  movable('math.update-centered-sum-of-squares-after-appending-one-observation','添加一个数后，离差平方和能保持 8 吗？','原数据 2、4、6。改变第四条读数，看新均值是否移动。',2,0,8,1,v=>{
    const a=[2,4,6,v],x=mean(a),ss=deviationSS(a);
    return [stripStats(a,x,{low:0,high:8,selected:3}).g,'新值 '+v,'新均值 '+x,'平方和 '+ss,ss===8?'保持不变':'增 '+fmt(ss-8),
      '每次加入新读数后，全部记录都相对新均值重新作差。新增值若正好等于原均值，则中心不动，新项贡献零。'];
  },'添加原平均数 4，离差平方和仍为 8。','','新读数');
  movable('math.trace-variance-after-adding-observations-equal-to-the-mean','加入两个均值，方差怎样变化？','原来有 1、5、9，再加入两次实测的 5。',1,0,2,1,v=>{
    const a=[1,5,9,...Array(v).fill(5)];
    return [stripStats(a).g,'均值仍为 5','平方和 32','记录 '+a.length+' 条','方差 '+number(variance(a)),'新增的 5 恰是平均数，离差为零。离差平方和不变，作为分母的记录条数却增加了。'];
  },'加入两条 5 后，方差为 32÷5＝6.4。',' 条','新增');
  movable('math.justify-the-mean-as-the-minimizer-of-squared-distance-to-repeated-observations','哪个代表值使平方和最小？','读数为 9、10、14 分米。移动代表值 a，观察到三点的偏差平方和。',10,8,15,.5,v=>{
    const a=[9,10,14],ss=deviationSS(a,v),extra=3*(v-11)**2;
    return [stripStats(a,v,{low:8,high:15}).g,'代表值 '+v,'平方和 '+ss,'比最低多 '+extra,v===11?'恰为均值':'还能降低',
      '把三个平方展开合并得到 14＋3(a−11)²。第二项永远非负，在 a＝11 时才为 0。'];
  },'代表值取三次读数的平均数 11 分米时，平方和最小，等于 14 平方分米。',' 分米','代表值');
  movable('math.decompose-total-squared-deviation-into-within-and-between-groups','总离差平方和不变，组间部分有多少？','总离差平方和为 96。调节组内份额到题中的 32。',40,0,96,4,v=>[
    note(118,41,'总量 96')+splitBar(24,58,188,38,[v,96-v],[sky,mint],[v,96-v])+
      handle([24+188*v/96,100],188/96)+note(70,130,'组内')+note(166,130,'组间'),
    '总量 96','组内 '+v,'组间 '+(96-v),'两者相加不变','离差平方和可分解为组内和组间两部分。此处只演示数量关系，具体分组能取哪些数值取决于原数据。'
  ],'组间离差平方和＝96−32＝64。','','组内部分');
  inspect('math.select-the-least-within-group-score-instead-of-the-largest-gap','比较三处允许的切分位置','切分的标准是组内离差平方和尽量小。逐一核对三个候选值。',['第一处','第二处','第三处'],v=>{
    const a=[20,13,15];
    return [bars(a,['位置一','位置二','位置三'],{max:25,on:0,selected:i=>v===i}).g,'位置 '+(v+1),'合计 '+a[v],'最小值 13','高出 '+(a[v]-13),
      '这里比较的是相同数据在三个允许位置上的组内离差平方和，越小表示组内越集中。'];
  },'第二处的 13 最小，应在第二处切。');
  inspect('math.keep-the-number-of-groups-and-comparison-rules-fixed','每一条都单独分组，组内波动是什么？','示例取 2、4、7、9 四个不同读数，比较分组方式。',['同一组','分两组','单独分组'],v=>{
    const all=[2,4,7,9],a=[[[2,4,7,9]],[[2,4],[7,9]],[[2],[4],[7],[9]]][v],m=4/a.length,z=sum(a.map(U=>deviationSS(U)));
    return [r(4,i=>tile(23+i*48,35,47,30,all[i],tints[Math.floor(i/m)])+tile(23+i*48,69,47,34,mean(a[Math.floor(i/m)]),tints[Math.floor(i/m)]))+
      note(118,129,'上行读数，下行组均值'),
      '共 '+a.length+' 组','每组 '+m+' 条','平方和 '+z,v===2?'组内无偏差':'组内仍有偏差','每条记录相对它所属组的均值计算偏差。每组恰好一个数时，这个数就是它自己的组均值。'];
  },'四个单独的组内离差均为 0，组内离差平方和合计为 0。');
  movable('math.pool-subgroup-variances-with-matched-counts-and-centers','同均值、同方差，合并会改变方差吗？','A 有 2 条，B 有 6 条。两组均值相同，方差都是 4。改变 B 的条数比较。',4,2,10,1,v=>[
    ledger([['组','条数','平方和'],['A',2,8],['B',v,v*4],['合计',v+2,8+4*v]],(i,j)=>j===3?mint:null),
    '均值相同','组间部分 0','组内 '+(v+2)*4,'合并方差 4','两组均值相同，合并后各读数离中心的距离不变。总平方和为 '+(v+2)*4+'，除以 '+(v+2)+' 条仍为 4。'
  ],'合并方差＝(2×4＋6×4)÷8＝4。',' 条','B 条数');
  movable('math.optimize-three-adjacent-groups-by-evaluating-pairs-of-cut-points','有序五条记录怎样切成三组？','每个相邻空隙只能切一次。遍历两处切口的不同组合。',1,1,6,1,v=>{
    const pairs=[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]],[a,z]=pairs[v-1];
    return [r(5,i=>tile(22+i*39,54,38,43,i+1,tints[i<a?0:i<z?1:2]))+
      [a,z].map(j=>l(21+39*j,44,21+39*j,109,ink,2.1)).join(''),
      '切口 '+a+'、'+z,'第一组 '+a,'第二组 '+(z-a),'第三组 '+(5-z),'5 个排好序的记录中间有 4 个空隙。选 2 个不同空隙后，每组至少一条。先选靠左的切口，不会重复计数。'];
  },'第一刀在第 1、2、3 个空隙时，第二刀分别有 3、2、1 种位置，共 6 种。','','组合编号');
  movable('math.find-a-narrowest-observed-value-interval-covering-a-required-count','选择至少三条记录，区间怎样最窄？','沿数轴滑动窗口，每次包含相邻的三条长度记录。',2,1,5,1,v=>{
    const a=[150,152,153,156,157,158,165],x=n=>35+(n-150)*11,A=a[v-1],Z=a[v+1];
    return [l(33,78,203,78,ink,1.6)+b(x(A)-6,56,x(Z)-x(A)+12,44,'#a3dcc36f',3,teal,1.4)+
      r(7,i=>mark([x(a[i]),78],i>=v-1&&i<=v+1?teal:ink,4)+txt(x(a[i]),i%2?119:44,a[i],27,ink,11)),
      '含 3 条','左端 '+A,'右端 '+Z,'宽 '+(Z-A)+' 厘米','更宽的区间若包含三条以上记录，也包含相邻三条。依次比较所有相邻三条的首尾差即可。'];
  },'宽度依次为 3、4、4、2、8 厘米，最窄区间是 [156, 158]。','','起始序号');
  inspect('math.combine-mean-and-variance-for-a-stated-two-part-decision','平均承重和测试稳定性分别怎样看？','两款纸材采用相同测试量纲，分别切换均值和方差。',['平均承重','方差'],v=>[
    bars(v?[1,4]:[20,24],['甲','乙'],{max:v?5:30,paint:i=>shades[i]}).g,v?'看方差':'看均值',v?'甲 1':'甲 20',v?'乙 4':'乙 24',v?'甲波动较小':'乙均值较高','平均承重较高和测量值较集中是两个不同指标。方差越小，这一批数据相对各自均值越集中。'
  ],'乙平均承重更高，甲的测试结果较稳定。');
  movable('math.bnu-eight-upper-climate-range','最高 26 ℃、最低 −4 ℃，年较差有多大？','从最低处沿温标向上，拖到最高温度。',15,-4,26,1,v=>{
    const y=a=>112-2.8*(a+4);
    return [r(7,i=>l(71,y(5*i-4),158,y(5*i-4),smoke,1))+l(113,112,113,28,ink,3)+
      l(113,112,113,y(v),orange,7)+note(55,33,'26')+note(55,117,'−4')+note(174,y(0)+4,'0')+dashedLine(70,y(0),156,y(0))+pointer([113,y(v)],2.8),
      '低温 −4 ℃','移到 '+v+' ℃','上升 '+(v+4)+' ℃',v===26?'达到最高':'继续向上','跨过 0 ℃ 要把零下和零上相隔的两段都算进去。数值差为 '+v+'−(−4)＝'+(v+4)+'。'];
  },'气温年较差为 26−(−4)＝30 ℃。',' ℃','读数');


  const ordered=arr=>arr.slice().sort((a,b)=>a-b);
  const median=arr=>{const a=ordered(arr),n=a.length;return (a[(n-1)>>1]+a[n>>1])/2};
  const orderedRows=(id,title,q,a,why)=>{
    const z=ordered(a),m=median(z),lo=median(z.slice(0,4)),hi=median(z.slice(4));
    inspect(id,title,q+' 使用上下各四条数据的中位数。',['排序','下半段','全体','上半段'],v=>{
      const ids=[[0,7],[1,2],[3,4],[5,6]][v],g=r(8,i=>{
        const x=24+i%4*47,y=31+Math.floor(i/4)*48;
        return tile(x,y,44,42,z[i],v===0?tints[i>>2]:ids.includes(i)?warm:ice);
      });
      return [g,['先读上排','Q₁＝'+lo,'Q₂＝'+m,'Q₃＝'+hi][v],'下四分位 '+lo,'上四分位 '+hi,'四分位距 '+fmt(hi-lo),
        v?'取橙色两项之和的一半，('+z[ids[0]]+'＋'+z[ids[1]]+')÷2＝'+(z[ids[0]]+z[ids[1]])/2+'。':'原记录 '+a.join('、')+'。从小到大排成上下两行，保留重复值。'];
    },why);
  };
  orderedRows('math.exhibit-distinct-middle-spreads-despite-equal-means-and-variances','上下四个数的中位数相差多少？','记录为 1、1、4、4、6、6、9、9。',[1,1,4,4,6,6,9,9],'Q₁＝2.5，Q₃＝7.5，四分位距为 5。');
  orderedRows('math.calculate-three-quartiles-using-the-sorted-half-convention','八个读数的三个四分位数','先把 7、1、9、3、11、5、15、13 从小到大排列。',[7,1,9,3,11,5,15,13],'下半中位数 4，全体中位数 8，上半中位数 12。');
  orderedRows('math.bnu-eight-upper-half-medians','负温度怎样取下四分位数？','按顺序查看八天的最低气温，单位为 ℃。',[-6,-4,-2,0,1,3,5,8],'下半段中间两项为 −4 与 −2，下四分位数为 −3 ℃。');
  const axisStrip=(a,lo,hi,select,opts={})=>{
    const {y=78,pair=true,active=null,tickmarks=true}=opts,s=164/(hi-lo),x=t=>36+s*(t-lo);
    const g=l(31,y,206,y,ink,1.5)+a.map((v,i)=>{
      const c=select(i)?teal:muted;
      return mark([x(v),y],c,select(i)?5:3)+(tickmarks?txt(x(v),y+(pair&&i%2?-15:26),v,35,c,12):'');
    }).join('');
    return {g,x,s};
  };
  const boxWidth=(id,title,q,a,z,unit,why)=>movable(id,title,q+' 移动右边界，直接看中间箱体的宽度。',a+1,a+1,z+2,1,v=>{
    const {g,x,s}=axisStrip([a,v],a-1,z+3,()=>true,{y:109});
    return [g+b(x(a),32,x(v)-x(a),42,mint,1,teal,1.8)+dashedLine(x(a),74,x(a),109)+dashedLine(x(v),74,x(v),109)+handle([x(v),53],s),
      'Q₁＝'+a+unit,'Q₃＝'+v+unit,'相差 '+(v-a),unit?'单位为百分点':'单位同原数据',
      '左边界到右边界的跨度为上四分位数减去下四分位数。这里只画题中给出的两个位置。'];
  },why,' '+unit,'上四分位数');
  boxWidth('math.compute-and-interpret-the-interquartile-range-beside-the-full-range','箱体从 8 到 13 有多宽？','下四分位数 8，调上四分位数至 13。',8,13,'','中部箱宽为 13−8＝5。');
  boxWidth('math.bnu-eight-upper-interval-middle','从 2% 到 5% 相差几个百分点？','模拟读数下四分位 2%，上四分位 5%。',2,5,'%','5%−2%＝3 个百分点。');
  const boxPlot=(id,title,q,a,vert,why)=>{
    const parts=['下须端','下箱边','中位线','上箱边','上须端'];
    movable(id,title,q+' 按五数概括的次序移动标记。',3,1,5,1,v=>{
      const x=u=>-84+168*(u-a[0])/(a[4]-a[0]),P=a.map(x);
      const svg=l(-84,0,84,0,ink,2)+l(-84,-13,-84,13,ink,2)+l(84,-13,84,13,ink,2)+b(P[1],-25,P[3]-P[1],50,mint,1,teal,2)+
        l(P[2],-25,P[2],25,blue,3)+l(P[v-1],-34,P[v-1],34,ochre,2.5);
      return [at(118,78,svg,vert ? .64 : 1,vert?-90:0)+
        (vert?txt(171,82-P[v-1]*.64,a[v-1],58,ink,14):txt(118+P[v-1],134,a[v-1],38,ink,14)),
        '第 '+v+' 个位置',parts[v-1],'数值 '+a[v-1],'箱内 '+a[1]+' 至 '+a[3],
        '五个位置按值从小到大依次为最小值、下四分位数、中位数、上四分位数、最大值。箱体只在第 2 与第 4 个位置之间。'];
    },why,'','次序');
  };
  boxPlot('math.build-and-read-a-min-max-boxplot-from-five-summary-values','箱体从哪个数开始，到哪个数结束？','五数概括为 2、4、7、9、12。',[2,4,7,9,12],false,'箱体从下四分位数 4 画到上四分位数 9。');
  boxPlot('math.bnu-eight-upper-labelled-box','竖直箱线图的顶边是哪一项？','五数概括为 108、124、133、148、170 次。',[108,124,133,148,170],true,'箱体顶边是上四分位数，即 148 次。最高须端才是 170 次。');
  movable('math.choose-the-smallest-inclusive-usage-limit-covering-a-target-sample-share-and-check-ties','八户中至少六户不超额，限额最低多少？','按用水量从小到大排列。等于限额无需另收费。',6,3,10,1,v=>{
    const a=[3,4,5,6,7,8,9,10],n=a.filter(t=>t<=v).length,{g,Y,s}=bars(a,rangeN(8,1),{max:12,paint:i=>a[i]<=v?teal:ochre});
    return [g+l(50,Y(v),216,Y(v),orange,2.6)+pointer([212,Y(v)],s),'限额 '+v+' 吨','未超 '+n+' 户','占 '+shortPct(n,8),
      n===6?'刚好满足':n<6?'仍少于六户':'还能降低','8 户的四分之三是 6 户，因此限额至少与排序后第 6 户的用水量相同。'];
  },'第六个数为 8。限额最低 8 吨，可保证至少 6 户不超额。',' 吨','限额');
  inspect('math.explain-quartile-ranks-with-ties-and-small-samples','四个 3 相同时，严格小于 3 的有多少？','切换比较符号，核查相同值是否计入。',['小于 3','等于 3','不大于 3'],v=>{
    const a=[3,3,3,3,7,9,10,11],include=x=>[x<3,x===3,x<=3][v];
    return [r(8,i=>tile(21+25*i,54,24,44,a[i],include(a[i])?mint:ice)), 'Q₁＝3',['严格小于','恰好等于','含等号'][v],'符合 '+a.filter(include).length+' 条','共 8 条',
      '最小值已经是 3，而且出现四次。发生并列时，严格小于下四分位数的条数未必正好占四分之一。'];
  },'所有记录都大于或等于 3，严格小于 3 的是 0 条。',1);
  inspect('math.match-a-histogram-and-boxplot-using-supported-distribution-features','10 到不足 30 包括端点 30 吗？','阴影表示允许区间，左实心、右空心。依次放入每组最小值和最大值。',['8 与 18','12 与 30','11 与 28'],v=>{
    const a=[[8,18],[12,30],[11,28]][v],x=t=>26+(t-6)*7;
    return [b(x(10),64,140,29,mint,0)+l(20,78,218,78,ink,1.5)+mark([x(10),78],ink,4)+d(x(30),78,5,paper,ink,2)+
      note(x(10),118,'10')+note(x(30),118,'30')+a.map(n=>note(x(n),43,n)+arrow([x(n),51],[x(n),68],n>=10&&n<30?teal:ochre)).join(''),
      '10 ≤ x ＜ 30','最小 '+a[0],'最大 '+a[1],['低于下界','达到排除端点','均在区间内'][v],
      '要求所有值至少为 10 且严格小于 30。核对最小值和最大值即可判断范围是否相容。'];
  },'最小 11、最大 28 可以满足。8 太小，30 不含在内。');
  inspect('math.separate-a-fixed-reference-threshold-from-a-sample-quantile','同一达标问题，能各用各的中位数吗？','用同一个示例读数 49 作检验。比较统一界线与分别取中位数的结果。',['统一 50','各自中位数'],v=>{
    const A=v?48:50,B=v?54:50;
    return [ledger([['样本','界线','49 达标'],['甲',A,49>=A?'是':'否'],['乙',B,49>=B?'是':'否']],(i,j)=>i&&j?tints[j-1]:null),
      '甲中位数 48','乙中位数 54','示例值 49',v?'两个标准':'同一标准','取各自中位数会出现同样的 49 在甲达标、在乙不达标的情形，不能直接比较达到同一标准的比例。'];
  },'甲乙都应按计划规定的 50 作共同界线。',1);
  inspect('math.test-an-all-members-ordering-claim-using-two-boxplot-extremes','中位数更大，能推出每个人都更高吗？','只标出题目给出的四个位置，比较中心与两组相邻的极端值。',['中位数','找反例'],v=>{
    const A=v?182:170,Z=v?160:173,X=x=>40+7*(x-160);
    return [r(2,i=>l(35,50+60*i,200,50+60*i,smoke,2)+note(23,55+60*i,'甲乙'[i]))+
      mark([X(A),50],blue,5)+mark([X(Z),110],teal,5)+note(X(A),35,A)+note(X(Z),134,Z)+dashedLine(X(A),50,X(Z),110),
      v?'甲最大 182':'甲中位 170',v?'乙最小 160':'乙中位 173',v?'182 ＞ 160':'173 ＞ 170',v?'存在反例':'只说明中位数',
      '只要找到乙的一个值不大于甲的某个值，就能否定“乙每个值都更大”。无需补出未知的四分位数。'];
  },'乙组最小值 160 小于甲组最大值 182，已经给出反例。');
  inspect('math.bnu-eight-upper-graph-questions','想查 120 至不足 130 次的人数','示例仅演示资料形式。选择不同资料，看有没有直接记录所需区间。',['看均值','看中位数','看直方图'],v=>{
    const art=v===2?r(4,i=>b(33+42*i,115-[36,72,60,24][i],42,[36,72,60,24][i],i===1?teal:sky,0,ink,1)+
      note(54+42*i,108-[36,72,60,24][i],[3,6,5,2][i]))+r(5,i=>txt(33+i*42,134,110+i*10,38,ink,11)):
        tile(36,52,164,54,v?'中间位置':'总体平均水平',sky);
    return [art,'按区间找人数','含 120','不含 130',v===2?'示例 6 人':'无法直接读取',
      '按目标区间分组且纵轴表示人数的频数直方图可直接读出柱高。均值、中位数描述整体位置，不能代替区间频数。'];
  },'用分组恰好含 [120, 130)、纵轴为人数的频数直方图。');
  inspect('math.bnu-eight-upper-two-boxes','两班中间一半数据的跨度差多少？','将上下四分位数放在同一横向刻度，比较两箱宽度。',['第一班','第二班','同时看'],v=>{
    const X=x=>42+(x-120)*5;
    return [r(2,i=>{const a=[120,131][i],z=[148,151][i],y=40+55*i;
      return b(X(a),y,X(z)-X(a),25,i===v||v===2?tints[i]:ice,2,shades[i],1.6)+note(X(a),y-6,a)+note(X(z),y-6,z);
    }),'一班 148−120','宽 28 次','二班 151−131','宽 20 次','两个箱体都从各自下四分位数延伸到上四分位数。中位数和极值未给出，图中没有另加这些刻度。'];
  },'第二班箱宽比第一班少 28−20＝8 次。');
  inspect('math.bnu-eight-upper-percentile-compare','两校第 75 百分位相差多少？','比较同一百分位对应的身高数值。',['校一','校二','对照'],v=>{
    const {g}=axisStrip([168,171],165,174,j=>v===2||v===j);
    return [g,'同为 P₇₅','第一校 168 cm','第二校 171 cm','高出 3 cm','百分位次一样，比较的是两个身高数值的差，单位仍为厘米。'];
  },'第二校高出 171−168＝3 厘米。');
  inspect('math.bnu-eight-upper-identify-box','用两端和中位线核对箱线图','应为最小 12、中位 17、最大 20。下图只标三处已知位置。',['甲','乙','丙','丁'],v=>{
    const a=[[12,16,20],[12,17,20],[13,17,20],[12,17,21]][v],target=[12,17,20],{g,x}=axisStrip(a,11,22,j=>a[j]===target[j]);
    return [g+target.map(z=>dashedLine(x(z),45,x(z),110,ochre)).join(''),'下端 '+a[0],'中位 '+a[1],'上端 '+a[2],v===1?'三处都吻合':'仍有位置偏差','橙线是原样本对应的三个位置。只看两端无法排除中位数不同的图，还要逐一核对。'];
  },'第二组三个位置为 12、17、20，都符合给定记录。');
  inspect('math.compare-boxplots-for-center-spread-and-asymmetry-on-a-shared-axis','中位数与箱宽应分别比较','示例把中位线画在各箱正中，仅用于对比给定的中位数和宽度。',['比较中位线','比较箱体'],v=>{
    const x=a=>28+(a-6)*14;
    return [r(2,i=>{const y=41+50*i,m=[12,15][i],w=[8,3][i];return note(25,y+17,'AB'[i])+b(x(m-w/2),y,14*w,26,v?tints[i]:ice,2,shades[i],1.5)+
      l(x(m),y-3,x(m),y+29,ochre,v?1.6:3)+note(x(m),y-9,v?'宽 '+w:m)}),
      v?'A 宽 8':'A 中位 12',v?'B 宽 3':'B 中位 15',v?'A 中部更分散':'B 中位数较高','比较同一刻度',
      '中位数衡量中心位置，箱宽表示上、下四分位数之差。两者大小可以不同步。'];
  },'B 的中位数较高，A 的中部跨度较大。');


  inspect('math.compare-daylight-seasonal-amplitudes-on-matched-dates','两地一年内的白昼长度怎样比较？','示意数据按同一年的月份排列，两地都在各月同一天记录，单位为小时。',['甲地','乙地','同轴对照'],v=>{
    const A=[10,11,12,13,14,15,15,14,12,11,10,9],B=[11,11.5,12,12.5,13,13.5,13,12.5,12,11.5,11,10.5];
    const names=rangeN(12,1).map(x=>[1,4,7,10,12].includes(x)?x:'');
    return [plot(v===2?[A,B]:v?B:A,names,{min:8,max:16,cols:v===1?[teal]:shades}).g,'横轴 月份','纵轴 小时','同一时间顺序',v===2?'蓝甲绿乙':'单地趋势','把两地记录放到相同的月份轴和时长刻度上，比较同月的高度以及相邻月份的升降。'];
  },'用两条折线组成的复式折线统计图，横轴按月份排列。');
  inspect('math.bnu-eight-upper-software-range','中位数公式要框到哪一行？','示例 B2 到 B6 是原始用时，B7 是合计。选择引用范围。',['B2 至 B6','连同 B7'],v=>{
    const a=[3,8,5,6,9],arr=[...a,sum(a)];
    return [ledger([['B2','B3','B4','B5','B6','B7'],arr],(i,j)=>j&&i<5+v?i===5?salmon:mint:null),
      '示例引用','B2:B'+(6+v),'选中 '+(5+v)+' 格','中位 '+median(arr.slice(0,5+v)),
      v?'把合计当成一条新观测会改变样本，连带改变中位数。':'只取原始用时，排序后读取中间位置。电子表格函数名为 MEDIAN。'];
  },'公式为 =MEDIAN(B2:B6)，不选合计 B7。',1);
  const kindTable=(id,title,q,labels,examples,types,why)=>inspect(id,title,q+' 下面给出一行模拟记录。逐项检查。',labels,v=>{
    const t=types[v];
    return [ledger([['字段','例值'],...labels.map((s,j)=>[s,examples[j]])],(i,j)=>j===v+1?mint:null,{click:true}),
      labels[v],examples[v],['标识编号','定量记录','类别记录'][t],t===1?'可以比较数量':'看记录含义',
      ['编号用于区分记录，更换编码不会改变学生实际情况。编号平均值没有相应的测量含义。','记录的是可计数或测量的量，按同一单位可以讨论数量、大小或平均水平。','记录的是类别名称，适合分组计数。把名称换成编码也不能据此取算术平均。'][t]];
  },why,1);
  kindTable('math.bnu-seven-upper-f-table-id','数字都能作为同一类数量求平均吗？','找出没有实际平均水平的字段。',['学号','身高','步行距离','用时'],['018','150 厘米','700 米','12 分钟'],[0,1,1,1],'学号只用来标识个人，求全班平均学号没有实际意义。');
  kindTable('math.bnu-seven-upper-f-variable','哪项记录是定性数据？','区分交通类别和出行数量。',['用时','步数','交通方式','站数'],['18 分钟','230 步','乘车','3 站'],[1,1,2,1],'交通方式直接描述类别，属于定性数据。');
  kindTable('math.bnu-seven-upper-f-survey-review','阅读问卷中哪一栏直接记录类别？','看统计对象的含义。',['读物种类','阅读用时','借书本数','书架层数'],['科普','每天 25 分钟','每月 3 本','4 层'],[2,1,1,1],'读物种类表示类别，其余三项表示可计数或测量的量。');
  inspect('math.restore-the-full-frame-between-rounds-and-compare-sample-means-to-a-known-class-mean','两轮抽卡，第二轮开始前还剩谁？','图示第一轮的 6 张示例卡。检查哪些人还能参加第二轮抽样。',['抽取前','暂不放回','全部放回'],v=>{
    const set=new Set([1,3,9,14,18,25]);
    return [grid(29,32,18,10,3,(x,y,i)=>b(x,y,15,17,v===1&&set.has(i)?paper:v&&set.has(i)?warm:mint,2,muted,1))+
      note(118,118,v===1?'空格为第一轮的卡':'30 人的卡都在'),
      '每人 1 张','首轮抽 6 张','现有 '+(v===1?24:30)+' 张',v===1?'名单缩小':'全班都可抽',
      v===1?'若不放回，第一轮被抽中的六人下一轮机会为零。':'每一轮开始前都应有完整 30 张不同编号的卡。首轮抽出的都放回后还要重新混匀。'];
  },'第一轮后把六张放回并重新混匀，第二轮再从 30 人中不重复地抽 6 人。');
  movable('math.estimate-bag-use-from-household-averages','30 户样本怎样估计 600 户总用量？','一周共用 90 个纸袋。每格代表 30 户，用样本户均估计总体。',300,30,600,30,v=>[
    grid(34,39,35,5,4,(x,y,i)=>tile(x,29+(y-39)*.8,34,27,i<v/30?'90':'',i===0?warm:i<v/30?mint:ice)),
    '样本 30 户','户均 3 个','推算 '+v+' 户','约 '+3*v+' 个','橙色是样本的实际记录，绿色是按相同户均推算的份额。样本平均 90÷30＝3，乘户数得到估计量。'
  ],'600×(90÷30)＝1800 个，是估计值。',' 户','推算户数');
  movable('math.recover-a-missing-component-in-a-weighted-average','综合恰为 82，演示要得多少分？','报告固定 76 分，报告和演示权重是 1∶3。改变演示分。',80,72,92,1,v=>{
    const t=76+3*v;
    return [r(4,i=>tile(23+48*i,36,46,31,i?'演示':'报告',i?mint:sky)+tile(23+48*i,69,46,42,i?v:76,i?mint:sky)),
      '总权重 4','加权和 '+t,'综合 '+t/4,t===328?'恰好达标':t>328?'超过目标':'未达目标','总评为 (76＋3×'+v+')÷4。目标 82 对应四份合计 328 分。'];
  },'演示应得 (82×4−76)÷3＝84 分。',' 分','演示');
  movable('math.compare-rankings-under-two-published-weight-schemes','两项等权时谁领先？','甲 94、70 分，乙 82、82 分。将第一项的权重调到 50%，其余给第二项。',60,0,100,10,v=>{
    const a=fmt(70+.24*v);
    return [splitBar(28,34,180,28,[v,100-v],[sky,mint],[v+'%',100-v+'%'])+
      ledger([['甲',94,70],['乙',82,82]],(i,j)=>i?tints[i-1]:null,{head:false,top:74,height:60}),
      '甲 '+a+' 分','乙 82 分','甲 '+rel(a,82)+' 乙',v===50?'两项等权':'权重不同',
      '乙两项成绩相同，改变权重仍为 82 分。甲综合成绩随第一项所占比例变化。'];
  },'两项等权，甲 (94＋70)÷2＝82，乙也是 82，两人并列。','%','第一项占比');
  movable('math.choose-a-center-measure-for-the-question-being-answered','补充最常选的颜色，应该读哪个量？','模拟领用记录中红 5 次、黄 3 次。改变蓝色次数，观察众数。',7,2,8,1,v=>{
    const data=[5,v,3];
    return [bars(data,['红','蓝','黄'],{max:9,paint:i=>['#bf5549',blue,gold][i]}).g,
      '最高频数 '+maxOf(data),v===5?'红蓝并列':v>5?'蓝色最多':'红色最多','颜色是类别','比较出现次数','找领用次数最多的类别。次数并列时，可同时存在多个众数。'];
  },'应该看领用颜色的众数，即出现次数最多的颜色。',' 次','蓝色次数');
  inspect('math.keep-distinct-data-views-when-summary-input-has-blanks-or-duplicates','机器实测 0 与没测到的记录怎样处理？','示例记录为 0、6、—、9。比较三种纳入方式。',['只留正数','保留实测零','把缺失补零'],v=>{
    const vals=[0,6,v===2?0:'—',9],n=v+2;
    return [ledger([['第1条','第2条','第3条','第4条'],vals],(i,j)=>!j?null:i===2?v===2?salmon:ice:i===0&&v===0?salmon:mint),
      '合计 15','分母 '+n,'算得 '+15/n,v===1?'符合实测':'混淆零与缺失','0 是实际记录，计入总和及记录条数。破折号没有测到，不应占一个有效观测位置。'];
  },'计算所有实测值的平均，保留实测 0，排除没有测到的记录。');
  const differenceLine=(id,title,q,base,lo,hi,why,eps=0)=>movable(id,title,q+' 沿数轴拖动测量点。',base,lo,hi,1,v=>{
    const x=z=>40+158*(z-lo)/(hi-lo),z=v-base;
    return [(eps?b(x(base-eps),55,x(base+eps)-x(base-eps),43,mint,1):'')+
      l(35,78,204,78,ink,1.6)+r(hi-lo+1,i=>l(x(i+lo),73,x(i+lo),84,ink,1.3)+txt(x(i+lo),119,i+lo,16,ink,10))+
      dashedLine(x(base),31,x(base),103,ochre,2)+handle([x(v),78],158/(hi-lo)),
      '基准 '+base,'读数 '+v,'有向差 '+sign(z),eps?Math.abs(z)>eps?'超出范围':'在范围内':'绝对差 '+Math.abs(z),
      eps?'允许误差看绝对值，端点 '+(base-eps)+' 和 '+(base+eps)+' 都在允许范围内。':'离差用读数减平均数，低于均值的点离差为负。绝对差只记录距离。'];
  },why,'','读数');
  differenceLine('math.interpret-signed-deviations-and-their-zero-sum','离差有正负方向吗？','平均值固定为 16，把读数调到 12。',16,10,22,'离差＝12−16＝−4。');
  differenceLine('math.check-an-individual-tolerance-before-comparing-summary-performance','允许误差不超过 3，边界算合格吗？','模型目标读数为 50 mL。依次检查 53、54、47。',50,44,56,'允许区间为 47 至 53 mL，读数 54 mL 超出范围。',3);
  inspect('math.bnu-eight-upper-central-pair','六个字数记录怎样取中位数？','按从小到大排列再圈出中间两项。',['原顺序','排序','取中间'],v=>{
    const a=[210,180,160,360,190,240],z=v?ordered(a):a;
    return [r(6,i=>tile(20+33*i,58,32,42,z[i],v===2&&(i===2||i===3)?warm:ice)), '共 6 条',v?'第 3 项 190':'先排顺序',v?'第 4 项 210':'不能直接取中间',v===2?'中位数 200':'找中间两项','偶数条记录的中位数，取排序后中间两项的平均。'];
  },'中间是 190 与 210，平均为 200 字。');
  movable('math.bnu-eight-upper-rank-ties','中位数是 165，至少几人不低于它？','七条身高按升序排列。改变第四项左边恰好也等于 165 的人数。',1,0,3,1,v=>[
    r(7,i=>tile(20+28*i,57,27,42,i<3-v?'＜':i<=3?'＝':'≥',i===3?warm:i>=3-v?mint:ice))+note(118,123,'相对 165 厘米'),
    '中位第 4 项','左侧并列 '+v,'不低于 '+(4+v)+' 人','保证至少 4 人','第 4 项等于中位数，后面三项都不低于它。前三项可能更低，也可能有相同值。'
  ],'第 4 至第 7 项都不低于 165 厘米，至少有 4 人。',' 人','左边并列');
  movable('math.bnu-eight-upper-same-weights','相同权重一起放大，总评分会改变吗？','评分 76、83、90。让三个权重一起变为 2。',1,1,4,1,v=>[
    ledger([['得分','权重','贡献'],...[76,83,90].map(n=>[n,v,n*v])],(i,j)=>j&&i===1?mint:null),
    '权重都为 '+v,'总权重 '+3*v,'加权和 '+249*v,'综合 83 分','三项权重同时乘同一个正数，加权和与总权重也同时放大，商不变。'
  ],'按 2∶2∶2 等权计算，(76＋83＋90)÷3＝83 分。','','每项权重');
  movable('math.bnu-eight-upper-hand-span','用一拃的平均长度估计桌长','同一人三次量得 17、18、19 厘米。用平均值连续估计四拃。',2,1,5,1,v=>[
    r(v,i=>b(22+38*i,53,38,47,tints[i%2],1,shades[i%2],1.5)+note(41+38*i,81,18))+
      l(22,113,22+38*v,113,ink,1.7),'合计 54 cm','平均 18 cm',v+' 拃','约 '+18*v+' cm','平均一拃 (17＋18＋19)÷3＝18 厘米。桌长约为一拃平均长乘拃数。'
  ],'4 拃约为 18×4＝72 厘米。',' 拃','桌长');
  movable('math.bnu-eight-lower-least','四个数如果都小于 7，能凑出 28 吗？','假设每个数都小于 7。示例让前 3 个取同一个值，第四个补到总和 28。',6,4,7,.5,v=>{
    const z=28-3*v,{g,Y}=bars([v,v,v,z],[1,2,3,4],{max:18});
    return [g+dashedLine(47,Y(7),218,Y(7),ochre,2),'目标均值 7','前三个各 '+v,'最后需 '+z,z===7?'并未严格小于':'最后超过 7','例子显示最后一项的补足作用。一般地，若四个数全部小于 7，相加将严格小于 28，与条件矛盾。'];
  },'“至少一个不小于 7”的否定是“四个都小于 7”。由此反设并求和。','','前三项');
  inspect('math.disprove-a-universal-limit-with-an-unchanged-mean','均值 12 能否保证每条都不超过 15？','用模拟模型的三个深度读数找反例，单位厘米。',['第一组','第二组','第三组'],v=>{
    const a=[[10,12,14],[8,11,17],[8,13,18]][v],{g,Y}=bars(a,['甲','乙','丙'],{max:21,paint:i=>a[i]>15?ochre:teal});
    return [g+dashedLine(46,Y(15),216,Y(15),ink),'平均 '+mean(a),'最大 '+maxOf(a),mean(a)===12?'均值符合':'均值不符',v===1?'构成反例':'条件未齐',
      '反例既要满足三点总和等于 36，也要有一个值严格超过 15。只满足其中一项不能反驳原断言。'];
  },'8、11、17 的平均为 12，其中 17 大于 15，满足两个条件。');
  movable('math.derive-a-half-turn-image-in-coordinates-around-a-nonorigin-center','关于 K(1, 2) 的对应点如何定位？','P 为 (4, 0)。从 P 出发沿 PK 方向移动，让 K 成为中点。',1,0,3,.5,v=>{
    const P=[4,0],K=[1,2],Q=mix(P,K,v),{g,map}=axes(-6,6,-1,7);
    return [g+seg(map(P),map(Q),teal,2)+mark(map(P),blue,4)+mark(map(K),ochre,5)+mark(map(Q),teal,5),
      '移动 '+v+' 倍 PK','当前 '+xy(Q),'中点 '+xy(mix(P,Q)),v===2?'中点为 K':'继续比较','关于 K 中心对称，P、K、像点应共线，且 K 是对应点连线的中点。'];
  },'P′＝2K−P＝(2−4, 4−0)＝(−2, 4)。',' 倍','移动');
  movable('math.compare-the-altitude-and-the-geometric-mean-of-the-two-hypotenuse-segments','点 D 移动时，垂弦长怎样变化？','圆的直径 AB＝13，沿水平直径移动 D 使 AD＝4。图中 C 在上半圆。',6,1,12,1,v=>{
    const h=Math.sqrt(v*(13-v)),D=[66+8*v,78],Z=[D[0],78-8*h];
    return [disk(52)+seg([66,78],[170,78])+wire([[66,78],Z,[170,78]],blue,1.8)+seg(D,Z,teal)+squareMark([66,78],D,Z,5)+
      named([66,78],'A',-12,0)+named([170,78],'B',12,0)+mark(Z)+handle(D,8),
      'AD＝'+v,'DB＝'+(13-v),'CD²＝'+v*(13-v),'CD '+number(h),'由直径所对圆周角为直角，CD 是斜边上的高，两个小直角三角形相似，得 CD²＝AD×DB。'];
  },'CD＝√(4×9)＝6 厘米。',' 厘米','AD');
  inspect('math.shadow-replicate','同一座塔两次测量怎样取平均？','按每次同时观测的竖杆和塔影分别求塔高。',['第一次','第二次','平均'],v=>{
    const h=[9,10,9.5][v],base=v===1?20:9,n=v===1?2:1,s=Math.min(8,89/h);
    return [v===2?bars([9,10],['首次','二次'],{max:12}).g:polygon([[24,124],[24,124-s*h],[24+base*s,124]],sky,blue)+
      polygon([[199,124],[199,124-s],[199+n*s,124]],mint,teal)+note(197,99,'1 米'),
      v===2?'两次平均':'杆影 '+n+' 米',v===2?'9 与 10':'塔影 '+base+' 米','高度 '+h+' 米',v===2?'总和除以 2':'同次取比',
      '同一时刻在水平地面，竖直物体高度与影长的比相同。先各自计算 9÷1 与 20÷2，再平均。'];
  },'两次测高为 9 米和 10 米，平均 9.5 米。');


  const histogram=(counts,start,span,active=()=>true,opts={})=>{
    const {x=39,width=165,base=108,height=74,top=maxOf(counts)||1,labels=true}=opts,w=width/counts.length,s=height/top;
    return l(x,base-height-10,x,base,ink,1.5)+l(x,base,x+width,base,ink,1.5)+
      counts.map((a,i)=>b(x+i*w,base-a*s,w,a*s,active(i)?mint:ice,0,active(i)?teal:muted,1.4)+
        txt(x+(i+.5)*w,base-a*s-7,fmt(a),w-2,ink,12)).join('')+
      (labels?r(counts.length+1,i=>txt(x+i*w,base+21,fmt(start+i*span,5),Math.min(41,w-2),ink,12)):'');
  };
  const classes=(id,title,q,limits,min,max,start,word,why,inc=false)=>movable(id,title,q+' 拖动读数，留意分组边界归属。',start,min,max,1,v=>{
    const index=limits.filter(z=>inc?z<v:z<=v).length,n=limits.length+1,x=z=>29+(z-min)*179/(max-min),
      shown=[min,...limits,max],bound=inc?(index===0?'≤'+limits[0]:limits[index-1]+1+' 至 '+(limits[index]??max)):
      (index===0?'＜'+limits[0]:index===limits.length?'≥'+limits.at(-1):limits[index-1]+' 至 ＜'+limits[index]);
    const left=inc?index===0?min:limits[index-1]+1:shown[index],right=inc?shown[index+1]:index===n-1?max:shown[index+1]-1;
    return [r(n,i=>b(x(shown[i]),52,x(shown[i+1])-x(shown[i]),39,i===index?tints[i]:ice,1,muted,.9)+
      txt((x(shown[i])+x(shown[i+1]))/2,40,'第 '+(i+1)+' 组',x(shown[i+1])-x(shown[i])-3,ink,11))+
      r(limits.length,i=>txt(x(limits[i]),120,limits[i],38,ink,12))+handle([x(v),71],179/(max-min)),
      '读数 '+v+word,'第 '+(index+1)+' 组',bound,inc?'含右端':'含左端',
      '在当前演示的整'+word+'记录中，第 '+(index+1)+' 组包含 '+left+' 到 '+right+'。'+(inc?'刚好等于上界仍计入这一组。':'相邻两组交界处的数值只记入右边一组。')];
  },why,' '+word,'读数');
  classes('math.classify-integer-measurements-on-the-boundaries-of-bands','130 厘米在分界点，应归哪组？','按整厘米记录，界点依次为 120、130、140。', [120,130,140],110,149,128,'厘米','130 属于 130 到 139 厘米组。');
  classes('math.regroup-after-data-correction','把 15 修正为 16，哪一组多出一条？','第一组 11 至 15，第二组 16 至 20。先读 15，再向右移一格。',[15],11,20,15,'厘米','记录从第一组转到第二组，16 至 20 厘米组增加 1 条。',true);
  classes('math.allocate-boundary-scores-to-exclusive-bar-chart-intervals','120 次落在 101 至 120 这一组吗？','三组依次为 100 及以下、101 至 120、121 至 140。',[100,120],80,140,119,'次','120 是第二组含有的上界，应记入 101 至 120 次组。',true);
  movable('math.histogram-bin-assign-boundaries-exactly-once','10 是前一组终点，还是后一组起点？','组界是 0、5、10、15。左端包含，右端不包含。',8,0,14,1,v=>{
    const i=Math.floor(v/5),x=n=>34+11*n;
    return [r(3,j=>b(x(j*5),49,55,53,i===j?mint:ice,1,muted,1)+d(x(j*5),76,4,ink))+
      d(x(15),76,4,paper,ink,1.7)+r(4,j=>note(x(j*5),121,j*5))+handle([x(v),76],11),
      'x＝'+v,'第 '+(i+1)+' 组',i*5+'≤x＜'+5*(i+1),'左闭右开','每个分界值只落在一个组里。上界使用严格小于号，下一组的下界包含等号。'];
  },'10 归入 10≤x＜15 的第三组。','','测量值');
  movable('math.histogram-plan-bin-width-count-and-covered-range','从 10 起分组，几组能装下 11 至 29？','每组跨度为 5，包含左端，不包含右端。逐组向右扩展。',3,1,5,1,v=>{
    const x=z=>30+7*(z-10);
    return [r(5,i=>b(30+35*i,53,35,49,i<v?tints[i%2]:ice,0,muted,1))+r(6,i=>note(30+35*i,123,10+i*5))+
      mark([x(11),78],blue,5)+mark([x(29),78],ochre,5)+note(x(11),42,11)+note(x(29),42,29)+handle([x(10+5*v),101],35),
      '已有 '+v+' 组','从 10 开始','到不足 '+(10+5*v),v>=4?'覆盖最大值':'29 未放入','最后一组的右端必须大于最大值 29。用最少的组数刚好覆盖两端。'];
  },'10、15、20、25 为四组起点，最后一组 [25,30) 包含 29，所以至少 4 组。',' 组','已分');
  movable('math.build-binned-frequency-table-and-reconcile-row-counts','逐条把记录投进两个区间','依次读取 1、3、3、4、5、7。以 4 为界，右组包含 4。',3,0,6,1,v=>{
    const a=[1,3,3,4,5,7],n=a.slice(0,v).filter(x=>x<4).length;
    return [r(6,i=>tile(27+31*i,24,30,30,a[i],i<v?tints[Number(a[i]>=4)]:ice))+
      r(2,i=>b(27+i*95,65,90,39,ice,6,smoke,1)+r(i?v-n:n,j=>bead(43+i*95+j*27,84,7,shades[i]))+
        note(73+95*i,127,i?'4≤x＜8':'0≤x＜4')),
      '已读 '+v+' 条','第一组 '+n,'第二组 '+(v-n),'合计 '+v,
      '相同的读数也分别计数。两个 3 都进入第一组，4 是第二组的左端点。'];
  },'频数分别为 3、3。',' 条','已读');
  const includeBins=(id,title,q,counts,start,span,direction,why,unit='条',abstract=false)=>movable(id,title,q+' 从一端逐组点亮，只合计着色部分。',1,1,counts.length,1,v=>{
    const n=counts.length,hit=i=>direction==='left'?i<v:i>=n-v,shown=counts.filter((_,j)=>hit(j)),m=sum(shown),N=sum(counts),bound=direction==='left'?start+v*span:start+(n-v)*span;
    return [histogram(counts,start,span,hit,{labels:!abstract})+(abstract?note(119,132,'从左到右为四个分数段'):''),
      abstract?'从右取 '+v+' 组':direction==='left'?'不足 '+bound:'至少 '+bound,'合计 '+m+unit,'占 '+pct(m,N),'对应 '+number(m/N*360)+'°',
      '所选各组互不重叠，频数合计为 '+shown.join('＋')+'＝'+m+'，总记录数为 '+N+'。'];
  },why,' 组','合计范围');
  includeBins('math.read-threshold-count-bounds-when-bin-is-split','至少 10 的记录有多少？','各组依次为 [0,10)、[10,20)、[20,30)。从右向左合并。',[5,8,7],0,10,'right','x≥10 包含后两组，8＋7＝15 条。');
  includeBins('math.bnu-seven-upper-f-bin-sum','哪几组都达到 60 分？','第一组都未达标，其余三组都达标。',[3,9,16,7],0,1,'right','后三组 9＋16＋7＝32 人。','人',true);
  includeBins('math.bnu-seven-upper-f-hist-tail','至少 70 分要包含哪些分数段？','50 分起，每 10 分一组，含左端不含右端。',[3,6,12,9],50,10,'right','含 70 分，合并 [70,80) 和 [80,90) 两组，12＋9＝21 人。','人');
  includeBins('math.regroup-histogram-columns-to-draw-service-category-sectors','不足 10 分钟的频数怎样换成圆心角？','等候时间以 5 分钟为组距。把前两组合起来。',[6,10,16,8],0,5,'left','条件人数为 16 人，占 16÷40＝40%，对应圆心角 144°。','人');
  inspect('math.describe-histogram-location-gaps-and-tail-without-raw-values','最后一根柱高为 0，能确定最大值吗？','按从 0 开始的左闭右开区间统计，组距 5。',['首组','中间两组','末组'],v=>{
    const hit=i=>[i===0,i===1||i===2,i===3][v],data=[1,9,10,0],n=sum(data.filter((_,i)=>hit(i)));
    return [histogram(data,0,5,hit),['0 至不足 5','5 至不足 15','15 至不足 20'][v],'频数 '+n,'占 '+shortPct(n,20),v===2?'该组为空':'已汇总',
      '两根中间柱包含 19 条，最后一组没有记录。最大读数在 [10,15) 内，不能从分组图得到确切最大值。'];
  },'19/20 的观测在 5≤x＜15，15≤x＜20 无观测。');
  inspect('math.compare-histogram-shapes-only-after-aligning-bins-and-scale','同样叫第一组，范围是否相同？','用示例值 4.5 检验甲乙的组界。上下两行都从零开始，含左端。',['各用原分组','统一每组 5'],v=>{
    const w=v?5:4;
    return [r(2,i=>{
      const u=(i?w:5)*16.5,y=32+61*i;
      return note(28,y+13,i?'乙':'甲')+r(2,j=>b(43+j*u,y,u,21,tints[j],1,ink,1))+r(3,j=>note(43+j*u,y+38,(i?w:5)*j));
    })+dashedLine(43+4.5*16.5,24,43+4.5*16.5,119,ochre,2.5),
      '示例 4.5','甲在第一组',v?'乙在第一组':'乙在第二组',v?'边界一致':'范围不同','同样的值在组界不一致时可能落入不同组。应取得原始读数，按相同边界重新统计。'];
  },'用原值按共用组界重新分组，不能只改类别名称。');
  inspect('math.check-sample-size-when-changing-histogram-width','重新分组会改变总记录数吗？','三组原频数为 8、15、13。尝试合并前两组或最后两组。',['原分组','并前两组','并后两组'],v=>{
    const counts=[[8,15,13],[23,13],[8,28]][v],names=[['甲','乙','丙'],['甲乙','丙'],['甲','乙丙']][v];
    return [bars(counts,names,{max:30,paint:i=>shades[i]}).g,'现有 '+counts.length+' 组',counts.join('＋'),'合计 '+sum(counts),'样本未变','分组后的各组用独立直条比较频数。合并相邻项目不会增加或删掉记录，只会把原频数相加。'];
  },'全部记录各计一次，总频数仍为 8＋15＋13＝36。');
  movable('math.bnu-seven-upper-f-boundary','第 4 组下界要加几个组距？','从 2 立方米开始，组距为 4 立方米。移动到第四组。',2,1,5,1,v=>{
    const x=31+35*(v-1);
    return [r(5,i=>b(31+35*i,43,35,40,i===v-1?mint:ice,1,muted,1)+note(48.5+35*i,69,i+1))+
      r(6,i=>note(31+35*i,122,2+i*4))+handle([x,87],35),
      '第 '+v+' 组','跨 '+(v-1)+' 个组距','下界 '+(2+4*(v-1)),'上界 '+(2+4*v),'第一组从 2 开始。到第 '+v+' 组时，起点增加了 '+(v-1)+' 个组距。'];
  },'第四组下界是 2＋3×4＝14 立方米。','','组号');
  inspect('math.locate-a-new-modal-interval-after-pairwise-bin-merges','组距从 5 变为 10，最高组会改变吗？','从 0 起顺序合并相邻两组。',['原组距 5','新组距 10'],v=>{
    const counts=v?[10,13]:[9,1,7,6];
    return [histogram(counts,0,v?10:5,i=>counts[i]===maxOf(counts)), '组距 '+(v?10:5),'频数 '+counts.join('、'),'合计 23',v?'后组最多':'首组最多','边界对齐时合并原频数。第一对为 9＋1＝10，第二对为 7＋6＝13。'];
  },'新组 [10,20) 有 13 条，频数最高。');
  const densityBar=(id,title,q,span,f,why,initial)=>inspect(id,title,q+' 切换纵轴的含义，横向宽度保持不变。',['频数','频数÷组距'],v=>{
    const h=v?f/span:f,w=Math.min(155/span,19),s=84/f;
    return [b(53,116-h*s,w*span,h*s,v?mint:sky,0,ink,1.5)+l(53,22,53,116,ink,1.8)+
      r(span+1,i=>l(53+w*i,115,53+w*i,121,ink,1.5))+note(33,120-h*s,h)+note(53+w*span/2,137,'组距 '+span),
      v?'纵轴为密度':'纵轴为频数','柱高 '+h,'频数 '+f,v?'宽 × 高':'直接读高度',
      v?'纵轴是每单位组距的频数，矩形面积 '+span+'×'+h+'＝'+f+' 表示频数。':'纵轴直接写频数，可以读取柱高。组距只表示这组覆盖的横向范围。'];
  },why,initial);
  densityBar('math.draw-equal-width-histogram-from-frequency-table','纵轴标频数，柱高还需除以组距吗？','组距 4，频数 8。',4,8,'纵轴标明频数，因此柱高就是 8。',1);
  densityBar('math.unequal-bin-width-frequency-is-rectangle-area','柱高 3、宽 6，频数怎么读？','题图纵轴标“频数/组距”，把镜头切到这个刻度。',6,18,'取面积，组频数＝3×6＝18。',1);
  inspect('math.choose-histogram-for-numeric-intervals-not-category-bars','叶片长度分布该怎样画？','示例频数分别是 4、8、5。相邻组以 2、4、6、8 厘米为边界。',['按区间','按标签'],v=>[
    v?bars([4,8,5],['甲','乙','丙'],{max:10}).g:histogram([4,8,5],2,2),
    v?'分类条形':'频数直方图',v?'横轴无长度信息':'横轴长度/cm','纵轴频数','共 17 条',
    '连续长度区间有实际边界和跨度。直方图横向按长度排列，柱子相接，可以直接展示每个区间有多少记录。'
  ],'选频数直方图。横轴表示长度区间，纵轴按图例表示频数。',1);
  inspect('math.bnu-seven-upper-f-two-charts','只保留了等级，还能画什么？','示例只记录四类等级的人数，没有原始分数。',['等级表','独立条形'],v=>[
    v?bars([8,12,6,4],['优','良','中','合格'],{max:16}).g:ledger([['优','良','中','合格'],[8,12,6,4]]),
    '四种等级','共 30 人','每人一个类别','人数可比较','等级可以按次序排列，但不能直接恢复每个人的分数。条形图将不同等级分开画，比较人数。'
  ],'按等级分别画条形，各条的高度表示人数。');


  movable('math.recover-total-and-missing-category-from-linked-charts','18 人占精确的 30%，总人数怎样反推？','保持公交人数 18 人不变，调节总人数，让深色扇区正好占 30%。',45,20,100,5,v=>[
    pie([18,v-18],0,centre,51,[teal,sky])+seg(centre,orb(18,59),orange,2.2,'4 3'),
    '公交 18 人','总数 '+v+' 人','实际 '+pct(18,v),'目标 30%','虚线表示从正上方起转过 30% 的整圆。频数除以总数得到精确份额，份额相同才能合并条形与扇形图的信息。'
  ],'总数为 18÷30%＝60 人。',' 人','调查人数');
  movable('math.frequency-and-relative-frequency-with-known-denominators','7 条占 50 条的多少？','50 条有效记录，每个点代表一条。调节落入指定区间的条数。',12,0,50,1,v=>[
    grid(36,43,18,10,5,(x,y,i)=>d(x,y,6,i<v?teal:ice,muted,1)),'有效 50 条','命中 '+v+' 条','频率 '+fmt(v/50),'即 '+shortPct(v,50),
    '相对频数为区间内频数除以全部有效记录数。这里每条占总数的 1/50。'
  ],'7÷50＝0.14，即 14%。',' 条','区间内');
  movable('math.recover-trial-count-from-ratio','正面频率 0.45，对应多少次？','80 次投币，按示例顺序分色显示结果。改变正面次数到频率 0.45。',40,0,80,1,v=>[
    grid(49,30,15.5,10,8,(x,y,i)=>d(x,y,5.8,i<v?gold:sky,i<v?ochre:muted,.8)),
    '总数 80 次','正面 '+v+' 次','反面 '+(80-v)+' 次','频率 '+fmt(v/80,4),'金色按数量集中排列，不表示实际投掷次序。将正面出现次数除以 80，可核对是否等于题给频率。'
  ],'正面次数为 80×0.45＝36 次。',' 次','正面');
  weighted('math.weighted-average-frequency','重复的数怎样求平均？','读数 5 出现两次，10 出现三次。权重就是出现次数。',['读数5','读数10'],2,3,[5,10],'(5×2＋10×3)÷5＝8。',{parts:'频数',field:'条'});
  weighted('math.bnu-eight-upper-score-columns','评委相同分数怎样分别计入？','2 位给 7 分，3 位给 9 分。',['7分组','9分组'],2,3,[7,9],'(7×2＋9×3)÷5＝8.2 分。',{parts:'人数',field:'人',unit:'分'});
  weighted('math.bnu-eight-upper-lifetime-midpoint','将灯泡寿命组中值按个数加权','前一组 400 至不足 500 小时有 3 只，后一组 500 至不足 600 小时有 7 只。',['首组','次组'],3,7,[450,550],'(450×3＋550×7)÷10＝520 小时，为近似均值。',{parts:'数量',field:'只',extra:'用各组区间中点近似组内每个读数。'});
  const rankFrequency=(id,title,q,labels,counts,goal,word,why)=>{
    const N=sum(counts),acc=cumulative(counts),step=186/N;
    movable(id,title,q+' 按顺序拖动到目标位次。相同颜色是一类。',2,1,N,1,v=>{
      const j=acc.findIndex(n=>n>=v),lo=j?1+acc[j-1]:1;
      return [r(N,i=>{const k=acc.findIndex(n=>n>i);return tile(25+step*i,52,step,42,labels[k],tints[k],ink,12)})+
        l(25,115,211,115,smoke,2)+handle([25+step*(v-.5),115],step),
        '排第 '+v+' 位','该值 '+labels[j]+word,'频数 '+counts[j],'第 '+lo+' 至 '+acc[j]+' 项',
        '累计频数依次为 '+acc.join('、')+'。找到第一个达到或超过 '+v+' 的累计频数，就能确定该位置对应的值。'];
    },why,'','位次');
  };
  rankFrequency('math.read-a-median-position-from-a-cumulative-frequency-table','第五项落在哪组重复的读数？','5、6、8 的频数分别为 2、5、2。',[5,6,8],[2,5,2],5,'','第 3 至第 7 项都为 6，第 5 项是 6。');
  rankFrequency('math.bnu-eight-upper-bar-median','第六位同学读了几册？','1、2、3、4 册分别有 2、3、4、2 人。',[1,2,3,4],[2,3,4,2],6,' 册','前两类一共 5 人，第 6 至第 9 位对应 3 册。');
  const modal=(id,title,q,labels,counts,word,why,cols=shades)=>inspect(id,title,q+' 查看每一类的频数，比较最高柱。',labels.map(String),v=>{
    const high=maxOf(counts);
    return [bars(counts,labels,{on:0,max:high+1,paint:i=>i===v?cols[i]:ice===cols[i]?mint:smoke}).g,
      '当前 '+labels[v],counts[v]+word,'最高 '+high+word,counts[v]===high?'达到最高频数':'还不是最多',
      '应报告最高频数所在的类别或数值。柱顶数字表示频数，柱底表示取得这个频数的记录。'];
  },why);
  modal('math.identify-modes-from-frequency-including-ties-and-categories','众数读横轴还是读柱高？','原始读数依次为 3、8、3、5、8、8。',[3,5,8],[2,1,3],' 次','8 出现 3 次，次数最多，所以众数是 8。');
  modal('math.bnu-eight-upper-shoe-mode','鞋码卖出的双数最多，对应多长？','横轴是厘米数，纵轴是售出的双数。',[23,23.5,24,24.5],[2,7,4,3],' 双','售出最多的是 7 双，鞋码对应 23.5 厘米。');
  modal('math.pep3b-vote-color','小组一人一票，谁排第一？','逐个查看四项投票。',['熊猫','松鼠','兔子','海豚'],[4,7,3,6],' 票','松鼠获得 7 票，在四项中最多。');
  movable('math.enumerate-eligible-cut-points-in-sorted-numeric-data','七个有序位置之间能切几刀？','只放一条分界线，两组都要非空。数字只表示位置。',3,1,6,1,v=>[
    r(7,i=>tile(20+28*i,48,27,46,i+1,i<v?sky:mint))+l(19+28*v,37,19+28*v,111,ink,2)+handle([19+28*v,113],28),
    '共 7 条','左 '+v+' 条','右 '+(7-v)+' 条','两组都非空','只可在相邻位置的空隙切。即使出现相同读数，题目也允许按所在位置分开。'
  ],'7 个位置中间有 7−1＝6 个候选切点。','','左组条数');
  movable('math.compare-instrument-tuning-errors-under-a-given-relative-tolerance','目标 400 Hz，读数 404 Hz 相差百分之几？','只观察频率刻度。改变测量值，把绝对误差与目标值相比。',398,392,408,1,v=>{
    const x=118+10*(v-400);
    return [r(17,i=>l(38+i*10,67,38+i*10,83,muted,1))+r(5,i=>note(38+i*40,116,392+i*4))+
      l(118,48,118,97,teal,2)+l(118,75,x,75,ochre,4)+handle([x,75],10),
      '目标 400 Hz','测量 '+v+' Hz','绝对差 '+Math.abs(v-400),'相对误差 '+pct(Math.abs(v-400),400,2),
      '用绝对误差除以目标值 400。测量值比目标高或低相同的量，误差绝对值相同。'];
  },'|404−400|÷400＝1%。',' Hz','读数');
  inspect('math.separate-equal-frequency-steps-from-equal-musical-ratios','相邻两次的差和比都相等吗？','三次频率读数是 200、300、400 Hz。选择相邻两次。',['前两次','后两次'],v=>[
    plot([200,300,400],['第 1 次','第 2 次','第 3 次'],{min:100,max:450,interval:v}).g,
    v?'300 到 400':'200 到 300','差 100 Hz',v?'比 4/3':'比 3/2',v?'和 700':'和 500','两段都增加 100 Hz，但第二段起点更大，所以后项与前项的比不同。仅比较原始读数。'
  ],'相同的是后项减前项的差，两次都是 100 Hz。');
  inspect('math.find-aggregate-publication-details-that-can-expose-single-records','只有一个编号，均值还隐藏原始读数吗？','模拟均值都取 146，比较一条与两条示例记录。',['单条','两条示例甲','两条示例乙'],v=>{
    const a=[[146],[144,148],[140,152]][v];
    return [bars(a,a.map((_,i)=>'记录 '+(i+1)),{min:130,max:160,paint:i=>shades[i]}).g,
      '共 '+a.length+' 条','合计 '+sum(a),'均值 146',v?'多种可能':'能还原原值',
      '单条记录的平均数就是这一条本身。多条记录可有多种分配，示例展示同一均值不必对应唯一一组数据。'];
  },'小组只有一项，公开均值 146 就等于公开这项的读数 146。',1);
  inspect('math.distinguish-group-midpoint-approximation-from-sampling-uncertainty','920 小时首先估计的是哪一批？','从整批中抽 40 盏，用各组中值代替未知的具体寿命。',['抽取样本','分组近似','推及总体'],v=>[
    grid(33,32,18,10,4,(x,y,i)=>b(x,y,15,15,v===0?mint:sky,3,v===0?teal:blue,1))+
      txt(117,129,v?'40 盏按组中值替代':'40 盏样本',175),
    '抽取 40 盏','只有各组频数',v?'均值约 920 h':'精确值未知',v===2?'再估计整批':'先看样本',
    '图中每个小格是一盏抽中的灯。用组中值代替组内未知读数，直接得到的是样本均值的近似数。'
  ],'920 小时首先近似抽中这 40 盏灯的平均寿命。');
  inspect('math.recover-a-batch-success-count-from-cumulative-trial-records','从累计记录还原第 21 至 50 次','前 20 次成功 6 次，前 50 次累计成功 18 次。观察去掉前一批后的记录。',['前 20 次','前 50 次','只看新增'],v=>{
    const n=[20,50,30][v],z=[6,18,12][v];
    return [r(50,i=>{const A=v===1||v===0&&i<20||v===2&&i>=20;
      return b(30+i%10*18,34+Math.floor(i/10)*18,15,15,!A?ice:i<6||i>=20&&i<32?teal:sky,2,muted,.75)}),
      '试验 '+n+' 次','成功 '+z+' 次','频率 '+shortPct(z,n),v===2?'已扣前批':'累计范围',
      '每批内部将成功项排在前面作计数示意。新增批次的分子、分母都要从两次累计量作差。'];
  },'新增批次频率＝(18−6)÷(50−20)＝12÷30＝40%。');
  movable('math.read-stabilization-with-fluctuation-in-a-cumulative-frequency-trace','频率围绕哪个值逐渐稳定？','逐次查看八次检查。横轴是检查序号，尝试比较前四次与后四次的波动。',3,1,8,1,v=>{
    const a=[.70,.25,.56,.39,.49,.51,.48,.50],{g,Y}=plot(a,rangeN(8,1),{cursor:v-1,max:.8,min:.2,live:v-1});
    return [g+dashedLine(44,Y(.5),215,Y(.5),ochre,1.5),'第 '+v+' 次','频率 '+a[v-1],'参考线 0.50','偏离 '+fmt(Math.abs(a[v-1]-.5)),
      '后四个累计频率都在 0.5 附近。可用这个中心作估计，但仍有波动，不能认定下一次读数恰好等于它。'];
  },'较合理的估计中心约为 0.50。','','检查序号');
  inspect('math.pool-compatible-repeat-batches-by-trial-count-rather-than-averaging-rates','两个小组的红色频率怎样合并？','同一转盘，甲 10 次中红 7 次，乙 90 次中红 45 次。',['甲组','乙组','合并'],v=>{
    const n=[10,90,100][v],z=[7,45,52][v];
    return [splitBar(26,60,184,38,[z,n-z],['#ef997a',sky],[z,n-z]),
      '共转 '+n+' 次','红色 '+z+' 次','其余 '+(n-z)+' 次','红色 '+pct(z,n),
      '橙红部分表示本组中红的比例。两组的总次数不同，应把中红次数和总次数分别相加。'];
  },'合并频率＝(7＋45)÷(10＋90)＝0.52。');
  inspect('math.distinguish-known-failures-from-unreadable-trial-records','屏幕丢失的 5 条应该进入分母吗？','18 次读到亮，12 次确认不亮，5 次未能读出。',['查看全部','只看可读'],v=>[
    grid(39,29,23,7,5,(x,y,i)=>b(x,y,19,19,i<18?gold:i<30?night:v?paper:ice,3,muted,1)+(i>=30?note(x+10,y+14,'?'):'')),
    '亮 18 次','不亮 12 次','未知 5 次',v?'可读 30 次':'共 35 次','亮与确认不亮都是可读记录。问号处没有观测值，不能当作不亮，也不进入可读次数的分母。'
  ],'可读记录中亮的频率为 18÷(18＋12)＝0.6。');
  inspect('math.distinguish-zero-observed-hits-from-an-impossible-event','五次没有掷出 6，概率变了吗？','分开查看这五次的观测和公平骰的六种可能。',['这五次','理论可能'],v=>[
    r(v?6:5,i=>tile(30+i*30,54,28,43,v?i+1:'≠6',v&&i===5?warm:ice)),
    v?'等可能点数':'小批记录',v?'六种等可能':'共掷五次',v?'点数 6 是一种':'出现 6 为 0 次',v?'概率 1/6':'频率 0','五次记录只给出这一小批的频率。公平骰下一次仍有六种等可能点数。'
  ],'频率 0 不会改变理论概率 1/6，也不保证下一次一定出现 6。');
  inspect('math.interpret-larger-comparable-trial-batches-without-guaranteeing-closer-estimates','改变一次结果，对两种样本量影响多大？','同一条件，比较 10 次与 500 次。示例从频率 50% 出发。',['10 次','500 次'],v=>{
    const n=v?500:10;
    return [r(n,i=>b(29+i%(v?25:5)*(v?7.2:36),31+Math.floor(i/(v?25:5))*(v?4.7:43),v?6:30,v?4:35,i===n/2?orange:i<n/2?teal:sky,1)),
      '共 '+n+' 次','改变 1 项','变化 '+pct(1,n,2),'新频率 '+pct(n/2+1,n,2),
      '同条件下，一条记录对大批频率影响较小，通常更稳定。某次大样本不保证一定比小样本更接近真实概率。'];
  },'乙的 500 次一般提供更稳定的频率资料。');
  movable('math.test-for-consistent-randomizer-bias-by-comparing-independent-batches','只凭一批 14 次红，能否断言转盘偏向？','第一批 20 次中红 14 次。后续为假设的独立批次，用来比较同一规程下的波动。',1,1,4,1,v=>{
    const a=[14,8,11,9],z=sum(a.slice(0,v));
    return [bars(a.slice(0,v),rangeN(v,1),{max:20,paint:i=>i===0?teal:blue}).g,'查看 '+v+' 批','累计 '+20*v+' 次','红 '+z+' 次','频率 '+pct(z,v*20),
      '第一批红色频率为 70%。示例后续批次只演示增加记录的作用，实际检验还需要同条件独立重复观察。'];
  },'保持规程，增加若干独立批次并比较各批频率，检查是否持续偏离一半。',' 批','查看');
  inspect('math.measure-how-a-fixed-change-alters-success-frequency-in-a-controlled-comparison','两种倾角比较，还应保持什么相同？','模拟实验设计，只查看条件安排。',['仅换角度','同时换材料','只观察一组'],v=>[
    ledger([['项目','甲','乙'],['倾角','角度一','角度二'],['表面','相同',v===1?'不同':'相同'],['重复','多次',v===2?'未测':'多次']],(i,j)=>j===1?sky:v&&j===v+1?salmon:null),
    '考查倾角',v===1?'材料也变化':'材料相同',v===2?'缺一组记录':'两组重复',v?'比较受影响':'可比较频率',
    '需要把角度作为唯一变化条件，保持教具、表面和其他操作一致。两种角度都应有可比的多次记录。'
  ],'只改变倾角，其他操作不变，两种条件都重复记录。',1);
  // Reproducible illustrative positions. The question supplies only
  // totals. Seed 6 gives exactly its 392 inside hits in 500 trials.
  const piDots=(()=>{
    let seed=6;
    const next=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    return rangeN(500).map(()=>{const x=2*next()-1,y=2*next()-1;return [x,y,x*x+y*y<=1]});
  })();
  movable('math.estimate-pi-from-uniform-dots-in-an-inscribed-circle','用圆内点数估计圆周率','下图为按题中总计复现的一组示例点位。逐步显示至 500 点。',100,50,500,50,v=>{
    const pts=piDots.slice(0,v),hit=pts.filter(u=>u[2]).length;
    return [sq(60,20,116,ice,ink,1.5)+disk(58,centre,'#cee9e3')+pts.map(([x,y,z])=>d(118+58*x,78+58*y,1.45,z?teal:ochre)).join(''),
      '总点数 '+v,'圆内 '+hit,'占 '+pct(hit,v,2),'估计 π '+number(4*hit/v,4),'边长为直径的正方形中，内切圆面积占比为 π/4。用均匀取点的圆内频率估计这个比例，再乘 4。'];
  },'500 点中圆内 392 点，所以 π 的估计为 4×392÷500＝3.136。',' 点','显示');
  movable('math.forecast-unseen-complement','合格率约 0.96，不合格件数怎么估？','保持不合格比例估计为 4%，把抽检数量调到 750 件。',500,250,1000,50,v=>{
    const n=v/25;
    return [r(n,i=>{const x=29+i%8*23,y=28+Math.floor(i/8)*21;return b(x,y,20,18,mint,2,teal,.7)+d(x+10,y+9,2.8,ochre)}),
      '共 '+v+' 件','每格 25 件','估计不合格 4%','约 '+n+' 件','一个小格代表 25 件，每格一个橙点表示按 4% 估算约有 1 件不合格。实际件数仍可能波动。'];
  },'不合格率约为 1−0.96＝0.04，750×0.04＝30，估计约 30 件。',' 件','抽检');

  // A coloured object and a tally each retain their original identity.
  const crimson='#d35b54';
  const piece=(x,y,i,c,size=11)=>i===0?d(x,y,size,c):i===1?sq(x-size,y-size,size*2,c,c,0):star([x,y],size*1.3,c);
  inspect('math.pep1a-sort-review','把任务卡按要做的事分开','依次检查四张卡，观察哪次把两组数合起来。',['读数','摆数','7＋8','找数位'],k=>{
    const m=[16,14,15,12][k];
    return [grid(32,53,19,10,2,(x,y,i)=>i<m?bead(x,y,7,k===2?i<7?sky:warm:k===3&&i<10?grass:sky):d(x,y,6,ice))+
      txt(118,114,['读出 16','摆出 14','7 ＋ 8','12 的十位'][k],178),
      ['读法','表示数量','求和','看位置'][k],['十六','一十和四个一','合并两组','1 个十'][k],m,k===2?'要求计算':'不要求求和',
      ['读数时已给定总数 16。','摆 14 个，目标数量已给出。','把 7 个和 8 个合起来，求出的 15 就是和。','找 12 的十位数字，十位上是 1。'][k]];
  },'只有算 7＋8 要求求和。');
  inspect('math.pep1b-match-row','借出的彩笔要从哪一排拿？','按颜色查看。画斜线的表示借出。',['红笔','蓝笔'],k=>{
    const m=k?16:14,n=k?9:6;
    return [r(2,j=>{const y=42+62*j;return txt(118,y,[14,16][j]+' 支中借 '+[6,9][j]+' 支',190,k===j?ink:muted)+
      r(j?16:14,i=>{const x=27+12*i;return b(x,y+8,7,19,k===j?j?blue:crimson:smoke,2)+(i>=(j?7:8)?l(x-2,y+25,x+10,y+9,ink,1.7):'')})}),
      k?'蓝笔':'红笔',m+' − '+n,'还剩 '+(m-n)+' 支',k?'对应题意':'再换一排',k?'16 支蓝笔借出 9 支后还剩 7 支。':'红笔剩 8 支，不能用作蓝笔的余量。'];
  },'只用蓝笔这一行的数，16−9＝7（支）。');
  inspect('math.pep1b-missing-card','给 7 号盒子放卡片','点选四道减法，把剩下的圆点与七格盒一一配对。',['12−5','14−7','13−5','16−9'],k=>{
    const a=[12,14,13,16][k],q=[5,7,5,9][k],m=a-q;
    return [r(a,i=>d(29+12*i,44,5,i<m?teal:smoke))+
      r(7,j=>sq(24+24*j,83,24,mint,teal))+r(m,j=>bead(36+24*j,95,8,j===7?gold:grass))+
      note(108,128,'7 格'),a+' − '+q,'剩 '+m+' 个',m===7?'刚好装满':'多出 1 个',m===7?'放入':'留下',m===7?'差是 7，正好与盒子编号相同。':'13−5 得 8，比规定的 7 多 1。'];
  },'13−5 的结果不是 7，其他三张都能放入。');
  const shapes2=(id,blocks)=>inspect(id,blocks?'红方块在哪个大组里？':'怎样数清红色圆片？','图中是一组示例。先按颜色分，再只把红色分成两堆。',['按颜色','细分红色','看目标'],k=>{
    const goal=blocks?1:0;
    const targets=[[0,1,0,0,1],[0,0,1,1,0]];
    return [r(2,j=>{const y=24+56*j,arr=!j&&k?[0,0,0,1,1]:targets[j];
      return b(21,y,195,49,j?sky:salmon,7)+r(5,i=>piece(39+37*i,y+25,arr[i],k===2&&(j||arr[i]!==goal)?paper:j?blue:crimson))+
        (k&&!j?l(132,y+5,132,y+44,ink,1.7,'3 3'):'')}),
      ['先分两组','红组再分','只数目标'][k],'示例红色 5 个',k?'红圆 3 个':'蓝色 5 个',k?'红方 2 个':'再看形状',
      !k?'颜色已经分开，红色中还包括两种形状。':blocks?'红方块从红积木里挑出来，原来就在红色大组里。':'只检查上面的红组，圆片和其他形状分开后再数。'];
  },blocks?'所有红方块都在红积木这一大组内。':'先找到红色组，再在组内按圆片和其他形状分。');
  shapes2('math.classification-two-level-count-check',false);shapes2('math.classify-shapes-specific-and-broad-group',true);
  movable('math.one-symbol-one-count-pictograph','读懂一个点代表几本书','拖动滑块，按从左到右的顺序点数到最后。',1,0,4,1,v=>[
    r(4,i=>d(47+47*i,63,13,i<v?'#18232a':paper,'#18232a',2)+txt(47+47*i,104,i<v?i+1:'·',29)),
    '图例','1 点 ＝ 1 本','已数 '+v+' 点',v+' 本','已核对 '+v+' 本，'+(v<4?'还有 '+(4-v)+' 个点没有数。':'所有点都已对应。')
  ],'4 个点，每点 1 本，一共 4 本。','点','已核对');
  inspect('math.category-switch-criterion-same-set','怎样把纽扣按颜色装盒？','同一批示例纽扣换一种分法。看看哪两堆各自只有一种颜色。',['颜色','大小','形状'],k=>{
    const keys=[0,1,2,3,4,5,6,7],groups=[0,1].map(j=>keys.filter(i=>((i>>k)&1)===j));
    return [groups.map((a,j)=>b(22,22+j*58,192,52,ice,6)+a.map((i,m)=>{
      const x=46+48*m,y=48+58*j;
      return piece(x,y,(i>>2)&1,i&1?blue:crimson,i&2?16:10)+d(x-3,y,1.7,paper)+d(x+3,y,1.7,paper);
    }).join('')).join(''),['红和蓝','小和大','圆和方'][k],'示例各 4 枚',k?'各有两种色':'一组一种色',k?'需要再分':'可直接数',k?'红、蓝两色在两堆里都能看到，直接数一堆得不到一种颜色的数目。':'按颜色分，大小和形状不同的红纽扣也放在一起。'];
  },'想知道不同颜色的数量，应按颜色分。',1);
  inspect('math.tally-every-item-write-once','第三件物品怎样做到只记一次？','模拟登记当前的梨。问号表示题中没给出种类的物品。',['先定位','记入梨','勾已查'],k=>[
    r(6,j=>tile(21+33*j,27,32,31,j===2?k===2?'梨✓':'梨':'？',j===2?sun:ice))+
    ledger([['第三件','新增'],['苹果','—'],['梨',k?'丨':'—']],(i,j)=>j===2&&k?mint:null,{top:66,height:69}),
    '第三件','只看本次',k?'梨加 1':'待登记',k===2?'已标记':'未标记',['找到第三件，在梨这一栏准备登记。','给梨加一个记号。标明进度可以避免下次再记。','这一件已登记，接下来检查第四件。'][k]
  ],'在梨一栏加一个记号，并标明第三件已查。');
  inspect('math.read-count-table-intersection','星期二扫地人数在哪一格？','先沿行找星期，再沿列找任务，最后定位交叉格。',['找星期','找任务','交叉格'],k=>[
    ledger([['星期','擦桌','扫地'],['一','·','·'],['二','·',k===2?'在这里':'·'],['三','·','·']],(i,j)=>j===2&&i===2&&k===2?warm:j===2&&k!==1?mint:i===2&&k!==0?sky:null),
    '表格示意','行是星期','列是活动',['第 2 个数据行','扫地列','看两者交点'][k],'色块标明查找位置，题中没有给出实际人数。'
  ],'看星期二这一行和扫地这一列交叉的格子。');
  inspect('math.audit-category-labels-against-each-object-when-all-totals-match','总数对了，分组就一定对吗？','只看两件放错的物品。试把两件互换，核对每组数量。',['原登记','交换纠正'],k=>[
    r(2,j=>{const idx=k?j:1-j;return b(23+99*j,27,93,106,j?sky:salmon,7)+note(69+99*j,50,j?'蓝组':'红组')+
      piece(69+99*j,84,idx?1:2,idx?blue:crimson,15)+note(69+99*j,121,'1 件')}),
    '各组各 1 件',k?'颜色已相符':'颜色放反了','个数不变',k?'错放 0 件':'错放 2 件',k?'互换之后，个数没变，每一件都符合所在组的颜色。':'两件物品正好放反，组内件数仍然与实际相同。'
  ],'要按颜色逐件复核。只看总数和组内个数都发现不了互换错误。');
  movable('math.count-kinds-that-can-supply-a-matching-pair','同款纽扣够几套要求？','拖动需求线，按每堆是否达到指定粒数筛选。回到 2 粒。',2,1,4,1,v=>{
    const a=[1,2,4,1],n=a.filter(m=>m>=v).length,y=119-23*(v-.5);
    return [a.map((m,i)=>r(m,j=>{const x=45+i*44,y=107.5-j*23;return d(x,y,10,m>=v?shades[i]:smoke)+d(x-3,y,1.7,paper)+d(x+3,y,1.7,paper)})+txt(45+i*44,135,'甲乙丙丁'[i],32)).join('')+
      l(24,y,211,y,orange,2,'4 3')+pointer([212,y],23),'同一款','至少 '+v+' 粒','符合要求',n+' 种','可选 '+a.map((m,i)=>m>=v?'甲乙丙丁'[i]:'').join('')+'，一共 '+n+' 种款式。'];
  },'第二堆的 2 粒和第三堆的 4 粒都够，其他两堆只有 1 粒。','粒','同款需求');
  inspect('math.check-whether-unlabelled-tallies-identify-a-classification','两串数缺了什么？','同样写 4、3，切换两种可能的颜色顺序。',['只写数','红在前','蓝在前'],k=>[
    ledger([['颜色','数量'],[!k?'？':k===1?'红':'蓝',4],[!k?'？':k===1?'蓝':'红',3]],(i,j)=>!i&&j?k?j===k?salmon:sky:sun:null),
    '示例记录','合计 7 个',k?'红色 '+(k===1?4:3)+' 个':'红色未确定',k?'已补类别':'缺类别',k?'同一串数量按不同颜色顺序登记，红色的个数会不同。':'没有对应颜色，不能看出 4 和 3 分别指哪一类。'
  ],'核对原物后，在每个数旁写上对应颜色名。');
  inspect('math.sort-by-retrieval-purpose','两档窗口由什么决定？','用示例队伍比较两种分法。虚线是示例分档线，题目未给具体数值。',['按衣色','按身高'],k=>{
    const a=k?[0,1,2,3]:[0,3,1,2];
    return [b(21,30,95,107,ice)+b(121,30,95,107,ice)+a.map((i,j)=>{
      const x=45+47*j+(j>1?6:0),y=78-i*15,c=[0,3].includes(i)?blue:orange;
      return b(x-11,y+17,22,122-y-17,c,6)+d(x,y+9,8,c);
    }).join('')+dashedLine(19,55,217,55,ochre,2),k?'按身高':'按衣色','左边 2 人','右边 2 人',k?'符合条件':'高矮混合',
    k?'按身高对照分档条件，可以分别去两个窗口。':'同一种衣色中可能有高有矮，不能决定窗口。'];
  },'按售票约定的身高条件分档。');
  movable('math.bnu-two-lower-shape-count','七巧板中有几块三角形？','拖动滑块，先移去正方形，再移去另一块四边形。图中分开展示七片。',0,0,2,1,v=>{
    const c=14*Math.sqrt(2);
    return [polygon([[25,28],[81,28],[25,84]],sky,blue)+polygon([[90,28],[146,28],[90,84]],mint,teal)+
      polygon([[164,28],[164+2*c,28],[164,28+2*c]],warm,ochre)+
      r(2,j=>{const x=27+j*36;return polygon([[x,98],[x+28,98],[x,126]],sky,blue)})+
      sq(106,98,28,v?ice:sky,v?smoke:blue)+
      polygon([[144,124],[172,96],[200,96],[172,124]],v===2?ice:mint,v===2?smoke:teal),
      '总共 7 片','移去 '+v+' 片','剩 '+(7-v)+' 片',v===2?'全是三角形':'有四边形',v===2?'5 片三角形可分成 2 大、1 中、2 小。':'移走非三角形的片，再数剩下的片。'];
  },'7−1−1＝5（片）。','片','移去');
  inspect('math.audit-a-two-way-count-table-by-summing-both-margins-to-the-same-total','四个格子怎样加不重复？','分别沿时间和活动方向合并同一张报名表。',['按时段','按活动'],k=>[
    ledger([['时段','美工','阅读','合计'],['上午',5,8,k?'·':13],['下午',7,6,k?'·':13],['合计',k?12:'·',k?14:'·',26]],(i,j)=>i&&j?i===3&&j===3?sun:tints[(k?i:j)-1]:null),
    k?'按列':'按行',k?'美工 12 次':'上午 13 次',k?'阅读 14 次':'下午 13 次',k?'12 ＋ 14':'13 ＋ 13','每个格子只用一次，共 26 次报名。'+(k?'按列相加与按行相同。':'换成按活动合并来验算。')
  ],'两种方向都得到 26 次，不能把两种合计再相加。');
  inspect('math.identify-what-a-category-tally-can-no-longer-reveal-about-order-or-individuals','两根票数柱能说明什么？','切换问题，检查颜色柱里有没有留下相应信息。',['票差','谁投的','先后顺序'],k=>[
    bars([7,5],['跳绳','拍球'],{max:8,paint:i=>k?smoke:shades[i]}).g,
    '投票汇总','跳绳 7 票','拍球 5 票',k?'未登记':'相差 2 票',['跳绳比拍球多 7−5＝2 票。','汇总没有姓名，无法还原每个人的选择。','互换投票先后并不改变柱高，不能读出投票顺序。'][k]
  ],'票数可以直接相减。个人投票和先后顺序都没有记录。');
  movable('math.apply-the-correct-group-specific-score-band-before-counting','同样的次数能同时过线吗？','同时改变两人的成绩，比较 40、42、45 次时两条不同的完成线。',42,37,48,1,v=>[
    r(2,i=>{const y=46+i*62,x=23+3.9*(40+5*i);return txt(118,y-10,(i?'乙组 · 小书 45':'甲组 · 小缘 40')+' 次线',190)+
      meter(23,y,187.2,v,48,v>=40+5*i?teal:gold)+l(x,y-4,x,y+20,ink,2.8)}),
      v+' 次',v>=40?'甲已完成':'甲未完成',v>=45?'乙已完成':'乙未完成','比较各组标准',v<40?'两人都没有达到各自标准。':v<45?'小缘达到甲组要求，小书还差 '+(45-v)+' 次。':'两人都达到了自己所在组的标准。'
  ],'42≥40 而 42＜45，只有小缘完成。','次','共同成绩');
  movable('math.enumerate-distinct-decimals-by-fixing-the-decimal-point-and-digit-order','小数点有几个位置？','拖动滑块，依次展开六种数字顺序。每种顺序检查两个空隙。',1,1,6,1,v=>{
    const a=['468','486','648','684','846','864'],rows=a.slice(0,v).map(s=>[s,s[0]+'.'+s.slice(1),s.slice(0,2)+'.'+s[2]]);
    return [ledger([['顺序','第1空','第2空'],...rows],(i,j)=>j===v?tints[i]:null),'已列 '+v+' 行','每行 2 种',v+' × 2',v*2+' 个','先固定数字排列，再把小数点放在数字之间。当前已得到 '+v*2+' 个不同小数。'];
  },'3×2×1＝6 种数字顺序，每种顺序有 2 种小数点放法，共 12 个。','行','列出顺序');
  inspect('math.update-both-margins-on-a-two-way-table-after-one-cell-count-changes','补一人要改动哪些格子？','查看上午学生补登记之前与之后，追踪同一记录进入哪些合计。',['登记前','补登记'],k=>[
    ledger([['时段','教师','学生','合计'],['上午',7,13+k,20+k],['下午',9,15,24],['合计',16,28+k,44+k]],(i,j)=>i>=2&&[1,3].includes(j)?i===2&&j===1?warm:k?mint:sky:null),
    '同一条记录','上午 '+(20+k)+' 人','学生 '+(28+k)+' 人','全日 '+(44+k)+' 人',k?'上午合计、全天学生数和全日总数各加 1。教师人数及下午人数不变。':'定位上午学生的 13 人，注意它同时参与行、列和全表的合计。'
  ],'上午学生改为 14 人，上午共 21 人，全天学生共 29 人，全日合计 45 人。');
  inspect('math.use-response-identifiers-to-find-an-omission-hidden-by-a-repeat','4 人 4 票就能通过核查吗？','点名逐一核对登记次数，按名册查重和查漏。',['A','B','C','D'],k=>{
    const n=[1,2,0,1][k];
    return [ledger([['登记','奖品'],['A','书'],['B','笔'],['B','卡'],['D','书']],(i,j)=>j&&[0,1,1,3][j-1]===k?sun:null),
      '核对 '+'ABCD'[k],'应登记 1 次','登记 '+n+' 次',n===1?'相符':n?'重复':'漏登',n===1?'这位登记一次，继续检查其余名单。':n?'B 出现两次，名册规定每人只能选一样。':'名单里有 C，登记表里却没有 C。'];
  },'B 多登记一次而 C 漏登一次，合计恰好还是 4。');
  movable('math.bnu-four-upper-grid-band','五格长条里能框出几个？','改变矩形横跨的格数，每一行展示一个起点。观察跨 3 格时的情形。',3,1,5,1,v=>[
    r(6-v,j=>r(5,i=>sq(66+19*i,22+23*j,19,i>=j&&i<j+v?mint:ice,smoke))+b(66+19*j,22+23*j,v*19,19,'none',0,teal,1.8)),
    '横跨 '+v+' 格','左端从 1 开始','末次起点 '+(6-v),'共 '+(6-v)+' 个','框不能伸到第五格以外，可选起点有 '+(6-v)+' 个。'
  ],'跨 3 格时分别覆盖 1～3、2～4、3～5 三段，共 3 个。','格','跨度');
  movable('math.bnu-four-upper-table-bars','一格等于 5 次','拖动科普类柱，找到 45 次的位置，再逐格数它和冒险类的高度差。',40,30,50,5,v=>{
    const {g,X,Y,s}=bars([30,v],['冒险','科普'],{max:50,values:false,ticks:false,top:23,paint:i=>shades[i]});
    return [g+r(11,i=>l(48,Y(5*i),217,Y(5*i),'#91b7c1',.9))+dashedLine(64,Y(30),206,Y(30),ink)+pointer([X(1),Y(v)],s),
      '每格 5 次','冒险 6 格','科普 '+v/5+' 格','相差 '+(v-30)/5+' 格','两类借阅相差 '+(v-30)+' 次，除以每格代表的 5 次，得到 '+(v-30)/5+' 格。'];
  },'（45−30）÷5＝3（格）。','次','科普');
  inspect('math.fraction-report-denominator','18 人和哪个整体比较？','同样的 18 名合唱成员，改变观察范围。每个小圆点代表一人。',['甲班','全年级'],k=>[
    grid(31,30,9.2,20,6,(x,y,j)=>d(x,y,3.5,j<18?teal:j<30?pool:k?smoke:ice))+
      txt(118,113,'绿色 18 人 · 前 30 人为甲班',193,ink,12),
    k?'全级为整体':'甲班为整体','合唱 18 人',k?'分母 120':'分母 30',k?'18/120＝3/20':'18/30＝3/5',k?'题目问占全年级的比例，分母取全年级 120 人。':'这是甲班合唱成员占本班的比例，换到全年级再比较。'
  ],'甲班参加合唱的 18 人占整个年级的 18/120＝3/20。');
  inspect('math.combine-quarter-counts','前两个季度怎样合并？','点亮季度，看看分子变了，分母要不要变。',['第一季','第二季','上半年'],k=>{
    const n=[6,9,15][k];
    return [grid(43,40,18.8,9,4,(x,y,i)=>d(x,y,7,i<6&&k!==1?blue:i>=6&&i<15&&k!==0?teal:smoke)),
      '全班 36 人','选中 '+n+' 人',n+'/36',fraction(n,36),'所选人数占全班 '+fraction(n,36)+'，'+(k===2?'上半年包括这两个季度。':'再合并两个季度。')];
  },'上半年共 6＋9＝15 人，占全班的 15/36＝5/12。');
  inspect('math.classify-by-independent-tests','42 可以贴哪几张数的标签？','逐个验证标签，观察能否把 42 个点分成整组。',['偶数','合数','3 的倍数','5 的倍数'],k=>{
    const m=[2,7,3,5][k],cols=k===0?10:k===2?12:k===1?14:10;
    return [grid(120-(cols-1)*6.8,36,13.6,cols,Math.ceil(42/cols),(x,y,i)=>i>=42?'':d(x,y,5.5,k===3&&i>=40?gold:shades[Math.floor(i/m)%2]))+
      txt(118,126,'每 '+m+' 个一组',151),'42 ÷ '+m,Math.floor(42/m)+' 组','余 '+42%m,k===3?'不符合':'符合',
      ['可以 2 个一组分完，是偶数。','42＝7×6，有 1 和自身以外的因数，是合数。','42 可以分成 14 组，每组 3 个。','每 5 个一组还余 2 个，不能整除。'][k]];
  },'偶数、合数、3 的倍数共 3 张。');
  inspect('math.count-events-separately','42 是人数还是人次？','比较两种可能的获评名单。每一列代表一人，每一行代表一个项目。',['尽量重叠','铺满全班'],k=>{
    const line=[16,14,12],offset=k?[0,16,23]:[0,0,0];
    return [r(3,j=>r(35,i=>b(20+i*5.65,36+24*j,5.1,20,i>=offset[j]&&i<offset[j]+line[j]?shades[j]:ice,1)))+
      txt(118,129,'全班 35 列 · 同列为同一人',200,ink,13),'16＋14＋12','合计 42 人次','示例覆盖',k?'35 人':'16 人','本例有 '+(k?35:16)+' 名不同学生获评，总人次仍然是 42。仅凭三个项目的人数不能确定实际获评人数。'];
  },'同一人可能多次获评，所以相加表示 42 人次。');
  inspect('math.five-multiple-card-count','两位数怎样成为 5 的倍数？','固定个位，再列可用的十位数字。灰格排除首位为零或数字重复。',['个位 0','个位 2','个位 5','个位 8'],k=>{
    const a=[0,2,5,8],m=a[k],res=a.filter(v=>v&&v!==m&&m%5===0).map(v=>10*v+m);
    return [ledger([['十位','个位','组成'],...a.map(v=>[v,m,v&&v!==m?v*10+m:'—'])],(i,j)=>j?res.includes(a[j-1]*10+m)?mint:ice:null),
      '个位 '+m,m%5?'不是 0 或 5':'符合个位条件',res.join('、')||'无',res.length+' 个','固定个位后，本列能用的数有 '+res.length+' 个。'+(m%5?'个位必须是 0 或 5。':'十位不能是 0，也不能重复选同一张卡。')];
  },'个位 0 可得 20、50、80，个位 5 可得 25、85，共 5 个。');
  movable('math.experimental-rate-measure-water-saving-matched-exposure','同样一组画具少用多少升？','滑动新方法的用水量，找到 4.2 升，比较相同任务量的差。',5,3,5.8,.1,v=>{
    const diff=fmt(5.8-v);
    return [r(2,i=>{const y=46+57*i,a=i?v:5.8;return txt(118,y-9,(i?'新方法 ':'原方法 ')+a+' 升',185)+
      meter(27,y,185,a,5.8,i?teal:blue,21)+(i?b(27+185*a/5.8,y,185*diff/5.8,21,sun,2):'')}),
      '任务量相同','5.8 − '+v,diff+' 升','每组节省','两种方法都清洗一组相同数量的画具，相差 '+diff+' 升。'];
  },'5.8−4.2＝1.6（升）。','升','新方法');
  movable('math.pep6a-track-survey','绕一周要经过哪四段？','从上方直道左端开始，按顺时针方向逐段累计。',1,0,4,1,v=>{
    const h=90/Math.PI*1.4,x=69,X=x+98,y=78-h,z=78+h,parts=[0,70,160,230,320];
    const A=i=>i<v?teal:smoke;
    return [l(x,y,X,y,A(0),6)+arcPath([X,78],h,-90,90,A(1),6)+l(X,z,x,z,A(2),6)+arcPath([x,78],h,90,270,A(3),6)+
      d(x,y,5,gold,ink,1)+txt(118,y-9,'70',50)+txt(118,z+17,'70',50)+txt(60,83,'90',34)+txt(176,83,'90',34),
      '经过 '+v+' 段','直道 '+Math.ceil(v/2)+' 段','弯道 '+Math.floor(v/2)+' 段',parts[v]+' 米','累计 '+parts[v]+' 米，'+(v===4?'回到起点。':'还有 '+(4-v)+' 段。')];
  },'两段直道、两段弯道相加，70×2＋90×2＝320（米）。','段','已走');
  inspect('math.bnu-six-upper-nested-age','两个年龄范围能直接相加吗？','依次查看 60 岁及以上、65 岁及以上和两组的差。每格 10 人。',['全组','65 岁起','60～64 岁'],k=>[
    grid(27,38,13.9,14,3,(x,y,j)=>sq(x,y,12,k===0?sky:k===(j<11?2:1)?j<11?warm:mint:ice,paper))+
      txt(118,112,'每格 10 人',171),'同一批居民',[42,31,11][k]+' 格',[420,310,110][k]+' 人',k===2?'剩下的部分':'范围包含',
      ['这 420 人中包含了满 65 岁的居民。','310 人都在原来的 420 人里。','去掉 65 岁及以上的 310 人，剩下 60 至 64 岁的居民。'][k]
  ],'420−310＝110（人）。');
  inspect('math.bnu-six-upper-plate-record','四样主料有几类？','按题中约定给各主料归类，把相同的标签合并。',['看主料','加标签','合并同类'],k=>{
    const data=[['米饭','谷薯'],['土豆','谷薯'],['鱼','鱼肉'],['番茄','蔬菜']];
    return [ledger([['主料','类别'],...(k===2?[['米饭、土豆','谷薯'],...data.slice(2)]:data.map(a=>[a[0],k?a[1]:'？']))],(i,j)=>j&&k?tints[k===2?j-1:Math.max(0,j-2)]:null),
      '4 种主料','米饭和土豆',k?'同属谷薯类':'按约定归类',k===2?'一共 3 类':'逐项核对',k===2?'谷薯、鱼肉、蔬菜，一共 3 类。':'主料数和类别数可能不同，检查是否有标签重复。'];
  },'米饭和土豆共用一类，另外两种各一类。');
  movable('math.test-which-vote-outcomes-remain-possible-with-unsubmitted-ballots','最后三票怎样改变票差？','把剩余 3 票分给两人。浅色为原有票数，深色为新增。',1,0,3,1,v=>{
    const a=18-v,z=12+v;
    return [r(2,i=>{const n=i?z:a,y=39+i*62;return txt(118,y,(i?'小弦 ':'小童 ')+n+' 票',187)+
      r(n,j=>b(22+j*10.7,y+10,9.6,19,j<(i?12:15)?tints[i]:shades[i],2))}),
      '分配 3 票','小童 ＋'+(3-v),'小弦 ＋'+v,a===z?'追平':'差 '+(a-z)+' 票',v===3?'三票全给小弦，两人各 15 票。小弦已经达到上限。':'当前小弦还落后 '+(a-z)+' 票。再把一票从小童移给小弦，票差减少 2。'];
  },'12＋3＝15，小弦最多追平，不能反超。','票','给小弦');
  movable('math.pep3b-group-limits','优秀人数增加了多少？','对齐两次的人数条，改变第二次的人数。题目中第二次有 11 人。',9,8,13,1,v=>[
    r(2,i=>{const y=43+i*61;return note(118,y,(i?'第二次 ':'第一次 ')+(i?v:8)+' 人')+
      r(i?v:8,j=>d(27+15*j,y+17,6.6,j>=8?gold:teal))})+dashedLine(139.5,47,139.5,134,ink),
    '第一次 8 人','第二次 '+v+' 人',v+' − 8','增加 '+(v-8)+' 人','对齐两次总人数，第二次比第一次多 '+(v-8)+' 人。图中不表示同一位同学。'
  ],'优秀人数增加 11−8＝3（人）。','人','第二次');
  movable('math.other-category-boundary','三类活动合计有多少人？','每人只选一项，按行把三组依次加入总数。',1,0,3,1,v=>{
    const a=[7,6,4],n=sum(a.slice(0,v));
    return [a.map((m,j)=>txt(50,47+36*j,['唱歌','舞蹈','其他'][j],51)+r(m,i=>bead(92+i*19,42+j*36,7,j<v?shades[j]:ice))).join(''),
      '已合并 '+v+' 组',a.slice(0,v).join('＋')||'还未开始',n+' 人','每人计一次','累计 '+n+' 人，'+(v===3?'三组都已加入。':'还有 '+(3-v)+' 组未计入。')];
  },'每人只选一项，把 7、6、4 相加得 17 人。','组','合并');
  movable('math.bound-a-count-when-a-threshold-falls-inside-a-reported-bar-group','135 次这条界线切开哪一组？','调节第一组里达到 135 次的人数，检查最少和最多能有多少人。',4,0,9,1,v=>[
    r(3,j=>txt(56,45+j*37,['121～140','141～160','161 以上'][j],72,ink,13)+
      r([9,7,3][j],i=>d(99+i*14,41+j*37,6,j?teal:i<v?gold:smoke))),
    '确定有 10 人','首组另有 '+v+' 人','合计 '+(10+v)+' 人','可能的分配','首组中可能有 '+v+' 人在 135 至 140 次之间，其他两组的 10 人一定符合。'
  ],'第一组 9 人中符合的人数可从 0 到 9，合计在 10 到 19 人之间。','人','首组达标');
  movable('math.survey-nonresponse-bound-full-group-share','出勤人数变了，分母会变吗？','四排代表应到的 32 人。改变实到人数再回到 30 人。',30,24,32,1,v=>[
    grid(43,38,21,8,4,(x,y,i)=>d(x,y,8,i<v?teal:ice,i<v?teal:muted,1)),
    '应到 32 人','实到 '+v+' 人','缺席 '+(32-v)+' 人',v+'/32','出勤率为 '+pct(v,32,3)+'。实到和缺席的人数相加总是 32，分母不变。'
  ],'用实到人数除以应到人数。缺席的 2 人也计入应到的 32 人。','人','实到');
  inspect('math.hypothetical-return-threshold','两个可能结果的下界','课堂数值模型只允许两种百分率。切换查看每个结果，检查较小值能否达到。',['1%','4%'],k=>[
    ledger([['原数','增加','合计'],[100,1,101],[100,4,104]],(i,j)=>j===k+1?tints[k]:null,{click:true}),
    '原数 100 元','增加 '+(k?4:1)+' 元','合计 '+(k?104:101)+' 元',k?'较大值':'较小值',k?'增加 4% 得到 104 元，另一个可能值更小。':'增加 1% 得到 101 元，这个结果可以实际出现。'
  ],'题设列尽了两种情形，较小的 101 元就是能达到的下界。');
  movable('math.bnu-seven-upper-f-dot-loss','沿身高点图累计人数','移动游标，逐列加入每个身高对应的点数。',1,1,3,1,v=>{
    const a=[2,5,3],n=sum(a.slice(0,v));
    return [a.map((m,j)=>r(m,i=>d(54+j*64,103-18*i,7,j<v?shades[j]:smoke))+txt(54+j*64,132,158+j,44)).join('')+
      l(25,114,213,114,ink,1.5)+handle([54+(v-1)*64,20],64),
      '身高（厘米）',a.slice(0,v).join('＋'),'1 点 1 人','共 '+n+' 人','已计入 '+v+' 处身高的 '+n+' 人。'+(v===3?'已数完三列。':'继续向右加入下一列。')];
  },'三列共 2＋5＋3＝10（人）。','列','已计');
  inspect('math.test-if-two-separate-counts-determine-a-joint-category','大码蓝鞋要查哪张表？','示例两批鞋的尺码合计与颜色合计相同，看看交叉格会不会变。',['只看合计','第一批','第二批'],k=>{
    const m=k===1?3:1;
    return [ledger([['尺码','蓝色','白色','合计'],['大码',k?m:'？',k?4-m:'？',4],['小码',k?4-m:'？',k?m:'？',4],['合计',4,4,8]],(i,j)=>i===1&&j===1?sun:j===3||i===3?sky:null),
      '示例共 8 双','大码 4 双','蓝色 4 双',k?'大码蓝 '+m+' 双':'交叉格未知',k?'分别合计仍各为 4 双，大码蓝鞋本例为 '+m+' 双。':'只知道各类的总数，不能确定两种条件同时满足的双数。'];
  },'要直接查询，按尺码分行再按颜色分列，用大码行和蓝色列的交叉格。');
  return labs;
})();
