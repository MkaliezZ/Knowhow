// All source records are supplied explicitly by the individual activities.
// Keep measured values separate from inferred and unavailable values.
const maths871Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('maths-871-lab');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'y871-'+id.slice(5),question,controls,check,(values,show)=>{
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
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const warm='#f5d5a4',grass='#93cfac',pool='#9ed5e8',night='#133e50';

  const rel=(a,q)=>Math.abs(a-q)<1e-8?'＝':a<q?'＜':'＞';
  const names=['个','十','百','千','万','十万','百万','千万','亿','十亿','百亿','千亿'];
  const place=n=>names[n]+'位',dig=(a,j)=>Math.floor(a/10**j)%10;
  const txt=(x,y,s,w,c=ink,size=15)=>t(x,y,s,c,Math.min(size,w/Array.from(String(s)).reduce((a,j)=>a+(/[\u4e00-\u9fff]/.test(j)?1.02:.66),0)));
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
  const across=([x,y],[a,q])=>x*q-y*a;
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
  const onRing=(a,name,r=51,O=centre)=>mark(orb(a,r,O))+txt(...addV(orb(a,r+12,O),[0,4]),name,34,ink,12);
  const ellipse=(x,y,u,v,col,stroke=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.7"/>';
  const tint='#eaf4ef',salmon='#ffe1cf',sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const sq=(x,y,s,fill=mint,c=ink,sw=.8)=>b(x,y,s,s,fill,0,c,sw);
  const digits=(n,singular='')=>fmt(n,5)+singular;
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const boxPoints=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  const tileGrid=(w,h,draw=null,s=Math.min(161/w,95/h),x=118-w*s/2,y=78-h*s/2)=>{
    const g=grid(x,y,s,w,h,(a,b,j)=>draw?draw(a,b,j,j%w,Math.floor(j/w),s):sq(a,b,s,ice,'#b3cccb',.9));
    return {g,x,y,s,W:w*s,H:h*s,P:boxPoints(x,y,w*s,h*s)};
  };

  const violetTone='#755786',muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const degreesTo=(A,B)=>degrees(Math.atan2(B[1]-A[1],B[0]-A[0]));
  const star=(P,s,c=gold)=>polygon(Array.from({length:10},(_,i)=>polar(P,i%2?s*.46:s,-90+36*i)),c,ochre,1.4);
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');
  const dottedPath=(pts,col=muted)=>wire([...pts,pts[0]],col,1.6,'4 3');
  const border=(pts,col=ink,w=2.2)=>wire([...pts,pts[0]],col,w);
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
  const perpendicular=(A,H,B,colour=jade)=>seg(A,H,colour,2.3)+squareMark(A,H,B,6,colour)+mark(H,colour);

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
      const box=root.querySelector('.maths-871-lab'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
  const road=(x,y,w,c=night)=>b(x-5,y-4,w+10,13,c,4)+l(x,y+6,x+w,y+6,'#f9f6eea6',1.5,'9 7');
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
  const dial=(O,P,speed=-1)=>'<g data-angle="'+[...O,speed].join(',')+'">'+bead(...P,7.5)+d(...P,19,'transparent')+'</g>';
  const dimView=(pts,w=154,h=82,x=118,y=78)=>fit(pts,w,h,x,y).P;
  const paint=(v,col=blue,width=2.1)=>polygon(v,col+'20',col,width);
  const trace=(A,B,c=teal,w=4.4)=>seg(A,B,c,w);
  const sameMark=(A,B,n,c=jade)=>seg(A,B,c,2.2)+tick(A,B,n,c);
  const arcCorner=(V,j,c=jade,h=15)=>ang(...corner(V,j),c,h);
  const rightCorner=(V,j,c=jade,h=9)=>squareMark(...corner(V,j),h,c);
  const leg=(T,i)=>[T[i],T[(i+1)%T.length]];
  const highlightSide=(T,i,c=orange,w=4.4)=>trace(...leg(T,i),c,w);
  const markSide=(T,i,n=1,c=jade)=>tick(...leg(T,i),n,c);
  const pointLabel=(P,s,x=0,y=-12,c=ink)=>txt(P[0]+x,P[1]+y+4,s,31,c,13);
  const sideLabel=(P,Q,O,s,dist=12,c=ink,width=40)=>{
    const M=mix(P,Q),V=project(O,P,Q),offset=distance(O,V)<1e-5?[0,-dist]:times(unit(O,V),dist);
    return txt(M[0]+offset[0],M[1]+offset[1]+4,s,width,c,13);
  };
  const textSide=(T,i,value,dist=12,c=ink,width=40)=>sideLabel(...leg(T,i),avg(T),value,dist,c,width);
  const cellPanel=(x,y,w,h)=>frame(x,y,w,h,'#f7fbfa');
  const twoPanels=(left,right)=>cellPanel(9,10,168,135)+cellPanel(183,10,168,135)+left+right;
  const sizeSimple=(T,k,centre=avg(T))=>T.map(P=>mix(centre,P,k));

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
  const typed=(x,y,txtValue,c=ink,w=151,size=14)=>txt(x,y,txtValue,w,c,size);
  const mathBoxes=(cells,y=74,w=194,x=118,h=34)=>{
    const extra=5,space=(w+extra)/cells.length;
    return cells.map(([s,col=ice,txtCol=ink],i)=>tile(x-w/2+i*space,y-h/2,space-extra,h,s,col,txtCol,14)).join('');
  };
  const rectBar=(x,y,w,h,col)=>b(x,y,w,h,col,4);
  const factors=n=>rangeN(n,1).filter(j=>n%j===0);
  const primeNumber=n=>n>1&&factors(n).length===2;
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
  const signText=v=>v<0?'−'+abs(v):'＋'+v;
  const valueTerm=(v,letter='',first=true)=>{
    if(!v)return '0';
    return (v<0?'−':first?'':'＋')+(abs(v)===1&&letter?'':abs(v))+letter;
  };
  const multiplyGrid=(a,z,cells,focus=[])=>{
    const w=147/z.length,h=114/(a.length+1);
    return r(z.length,j=>tile(71+w*j,21,w,h,z[j],sun))+
      a.map((s,i)=>tile(19,21+h*(i+1),51,h,s,sky)+z.map((t,j)=>{
        const n=i*z.length+j;
        return tile(71+j*w,21+h*(i+1),w,h,cells[n],focus.includes(n)?warm:ice,ink,14);
      }).join('')).join('');
  };
  const pictogramGrid=(n,cols,fn,w=190,h=111)=>{
    const rows=Math.ceil(n/cols),s=Math.min(w/cols,h/rows,54),x=118-cols*s/2,y=78-rows*s/2;
    return r(n,i=>fn(x+s*(.5+i%cols),y+s*(.5+Math.floor(i/cols)),s,i));
  };
  const groupOfCards=(x,y,w,col=blue)=>r(6,j=>b(x-w*.34+(j%3)*w*.24,y-w*.33+Math.floor(j/3)*w*.35,w*.19,w*.29,col,1.6,ink,.7));
  const flowCue=(first,next,last,a,z)=>mathBoxes([[first,sky],[next,mint],[last,sun]],83)+
    txt(83,47,a,58)+txt(151,47,z,58)+arrow([50,54],[109,54])+arrow([120,54],[177,54]);
  const hundredSheet=(colour,x=61,y=21,s=11.4)=>grid(x,y,s,10,10,(u,v,j)=>b(u,v,s,s,colour(j),.4,paper,.95))+b(x,y,10*s,10*s,'none',1,muted,1);
  const annotatedAxis=(value,min,max,label,lo=null,hi=null)=>{
    const a=axisLab(min,max,1,{x:40,w:156,y:85,labels:[min,max],format:label});
    return (lo===null?'':b(a.pos(lo),66,a.s*(hi-lo),19,mint,1))+a.g+trace(a.point(min,69),a.point(value,69),blue,3)+a.stem(value,ochre,51)+
      (lo===null?'':[lo,hi].map(j=>d(...a.point(j),4,value===j?orange:paper,teal,2)).join(''))+sliderPoint(a.point(value,54),a.s);
  };

  // Reflection in the road preserves AP. The two chosen heights 4 and 6
  // place the optimum at x=4 on a 10-unit baseline.
  const roadLab=(x,allowed=false,angles=false)=>{
    const A=[48,48],B=[188,33],J=[48,108],P=[48+x*14,78],Q=[104,78];
    const a=distance(A,P)/7.5,c=distance(B,P)/7.5;
    const from=measure(A,P,[0,78]),to=measure(B,P,[239,78]);
    const g=l(22,78,214,78,ink,2)+(allowed?l(90,78,146,78,jade,6):'')+
      dashed(A,J)+tick(A,[48,78])+tick(J,[48,78])+dashed(J,B,muted)+
      trace(J,P,violet,2.5)+trace(A,P,blue,3)+trace(P,B,teal,3)+
      (angles?ang([0,78],P,A,blue,20)+ang(B,P,[228,78],teal,20):'')+
      named(A,'A',-13,1)+named(J,'A′',-13,5)+named(B,'B',13,0)+
      txt(P[0],106,'P',20)+(allowed?mark(Q,jade,4):'')+sliderPoint(P,14);
    return {a,c,g,from,to,length:a+c,excess:a+c-distance(B,J)/7.5};
  };
  move('math.reflect-one-destination-shortest-stop','把路的一侧翻过来','水平拖动路上的 P。蓝色 AP 和紫色 A′P 在同一刻有多长？读数取两位小数。',5,2,8,1,v=>{
    const {a,c,g,length}=roadLab(v);
    return [g,'示例长度','AP '+fixed(a,2),'A′P '+fixed(a,2),'PB '+fixed(c,2),
      '路是 AA′ 的垂直平分线。P 移到哪里都有 AP＝A′P，所以两种走法总长相同，当前都约为 '+fixed(length,2)+'。'];
  },'只把 AP 换成 A′P，不改 PB。原式等于 A′P＋PB。','格','沿路位置');
  move('math.restrict-geometric-optimum-to-legal-segment-or-candidate-sites','原来的最短点还在可用区段内吗','绿色段从第 3 格到第 7 格，橙点只能在这段内移动。找出虚线 A′B 的交点。',6,3,7,1,v=>{
    const {g,length,excess}=roadLab(v,true);
    return [g,'允许 3～7 格','位置 '+v,'总长 '+fixed(length,2),'多走 '+fixed(excess,2),
      '长度是示例近似值。'+(v===4?'两段连成直线，达到不受限制时的最小值。这个点又在可用区段内。':'折线仍有转折。移向第 4 格，检查两段是否成一直线。')];
  },'原来最短的接触点仍在允许区段内。限制选择范围不会出现比原来更短的路径。','格','区段位置');
  move('math.derive-equal-boundary-angles-from-straightened-reflection-route','比较最短路径两侧的夹角','拖动 P，直到 A′、P、B 在一条直线上。比较折回的两段与直路所夹的锐角。',4,2,8,1,v=>{
    const {g,from,to}=roadLab(v,false,true);
    return [g,'示例角度','左 '+number(from,1)+'°','右 '+number(to,1)+'°',v===4?'夹角相等':'夹角不同',
      v===4?'折线拉直后跨过道路，形成对顶角。反射保角，故左右两个锐角相等。':'当前两个锐角相差约 '+fixed(abs(from-to),1)+'°。最短时反射后的两段应共线。'];
  },'在最短路径的接触点处，两分支与边界所成的锐角相等。','格','沿路位置');
  move('math.substitute-equal-tangent-segments-to-simplify-a-composite-perimeter','同一点引出的两条切线','圆半径取 4。调节切线段 PA，观察另一侧 PB 和总路程的变化。',6,2,9,1,v=>{
    const h=Math.hypot(4,v),O=[82,78],P=[O[0]+h*11,78],t=acos(4/h),A=polar(O,44,-t),B=polar(O,44,t);
    return [disk(44,O)+dashed(O,P)+[A,B].map((Q,j)=>seg(O,Q,muted)+squareMark(O,Q,P,6)+
      trace(P,Q,j?teal:blue,3.1)+tick(P,Q)+named(Q,j?'B':'A',j?3:0,j?11:-11)).join('')+named(P,'P',14,0)+named(O,'O',-12,0),
      '从 A 经 P 到 B','PA＝'+v,'PB＝'+v,'总长 '+2*v,
      '两条半径都垂直于相应切线。两个直角三角形共用斜边 OP，半径相等，所以两条切线段等长，各为 '+v+'。'];
  },'PA＝PB＝6，沿 A 到 P 再到 B 共走 6＋6＝12。','','切线段 PA');
  inspect('math.pair-reflections-to-track-turn','两次翻折后的绕向','沿两条垂直的示例镜轴依次翻折。始终沿 A、B、C 的顺序观察箭头。',['原图','翻折一次','再翻一次'],k=>{
    const T=[[49,39],[97,53],[66,66]],turn=(q,n)=>q.map(([x,y])=>[n?236-x:x,n===2?156-y:y]),V=turn(T,k);
    return [l(118,16,118,141,smoke,1.6,'4 3')+l(22,78,213,78,smoke,1.6,'4 3')+
      r(k,j=>dottedPath(turn(T,j)))+paint(V)+r(3,j=>arrow(...leg(V,j),teal))+
      pointLabel(V[0],'A',k?11:-11,0)+pointLabel(V[1],'B',k?-11:11,0)+pointLabel(V[2],'C',k?-12:12,k===2?-5:5),
      '已翻 '+k+' 次','A → B → C',k===1?'逆时针':'顺时针',k===2?'恢复绕向':k?'绕向反转':'原始绕向',
      ['原图按顺时针排列。镜轴位置只影响翻折后的位置。','一次镜像改变绕向，顺时针变成逆时针。','第二次镜像再反转，恢复顺时针。两次反射的镜轴不必垂直。'][k]];
  },'每反射一次绕向反转一次。两次反射之后仍为顺时针。');
  move('math.select-the-best-allowed-sight-point-on-a-bounded-ray-after-checking-the-tangent-candidate','最佳视角在允许区段之外','示例中 Q 沿水平射线量距离，竖直目标下端、上端距 Q 分别为 8 米、18 米。拖动观察点。',6,4,12,1,v=>{
    const angle=atan(18/v)-atan(8/v);
    const q=[62,130],a=[62,82],z=[62,22],p1=[62+v*6,130];
    return [trace(z,a,blue)+l(62,130,171,130,smoke,2)+trace([86,130],[116,130],teal,5)+
      named(q,'Q',-14,0)+named(z,'B',-13,2)+named(a,'A',-13,2)+wire([a,p1,z],ink,2)+ang(a,p1,z,orange,29)+
      l(134,80,134,130,muted,1,'4 3')+txt(163,75,'12 m',51)+sliderPoint(p1,6),'t＝'+v+' m',
      '视角 '+number(angle,2)+'°',v>9?'超出范围':'在范围内',v===9?'可行最大':v===12?'理论最大':v<9?'还能右移':'不可用',
      '绿段为 4～9 米。上、下两条视线之间的角是视角。'+(v===12?'达到理论峰值，但此点不允许。':v===9?'正好达到允许的右端点。':'理论峰值在 12 米，峰值前视角随 t 增大。')];
  },'允许区间整体在理论最佳点左边，因此最大的可行位置 9 米给出的视角最大。','m','距 Q');
  move('math.bnu-eight-lower-shrink','等比缩小后，外角变不变','拖动缩放倍数的分母。四边形的两个相邻边方向保持不变。',3,1,4,1,v=>{
    const P=[148,123],A=[36,123],B=polar(P,93,-65),C=addV(B,[-112,0]),T=[A,P,B,C],U=sizeSimple(T,1/v,P);
    return [dottedPath(T)+paint(U)+l(148,123,209,123,muted,1.7,'4 3')+ang(B,P,[209,123],ochre,20)+
      txt(189,108,'65°',40),'缩放 '+fraction(1,v),'边长乘 '+fraction(1,v),'方向未变','外角 65°',
      '两条射线的夹角与射线上的线段长度无关。当前各边是原来的 '+fraction(1,v)+'，外角仍为 65°。'];
  },'等比缩小到三分之一只改变长度。对应角相等，外角仍为 65°。','','倍数的分母');
  move('math.predict-pitch-from-controlled-changes-in-a-string-length','同一根弦，长度与频率怎样变化','只改变模型中的有效长度，保持张力和线密度。图示基频振型的两个极限位置。',48,12,48,3,v=>{
    const x=30,w=v*3.6,g=t=>wire(rangeN(33).map(j=>[x+j*w/32,78+t*35*sin(180*j/32)]),t>0?blue:teal,2.3);
    return [l(30,78,205,78,muted,1.5,'4 2')+g(1)+g(-1)+d(x,78,4,ink)+sliderPoint([x+w,78],3.6),
      '有效长 '+v+' cm','原来 48 cm','频率×'+fraction(48,v),number(48*240/v,1)+' Hz',
      '在这个模型中，基频与有效长度成反比。长度乘频率保持为 48×240＝11520，当前频率为 '+number(11520/v,1)+' 赫兹。'];
  },'同一根均匀弦在相同张力下，长度减半，基频加倍为 480 赫兹。','cm','有效长度');
  move('math.locate-thin-plate-center-by-two-plumb-lines-and-check','一次悬挂能确定哪个范围','按题图重画板上留下的铅垂线。拖动候选点，检查仅凭这条记录能否排除它。',50,20,80,10,v=>{
    const T=[[43,41],[178,35],[215,82],[156,132],[60,143]],P=[65,40],Q=[161,148],f=([x,y])=>[x,78+.96*(y-92)];
    const A=f(P),B=f(Q);
    return [paint(T.map(f))+trace(A,B,teal,3)+named(A,'P',-11,0)+sliderPoint(mix(A,B,v/100),.96),
      '一条记录','橙点在线上','没有交点','不能定位',
      '橙点在记录的 '+v+'% 处，满足重心须在线上这一条件。仅凭这一次记录，其他在线上的候选位置还不能排除。'];
  },'第一次只能确定重心在这条线上。另一次要得到方向不同的直线，才能利用交点定位。','%','沿记录线');
  inspect('math.redundant-plumb-lines-on-plate','两次悬挂，第二条线提供新信息吗','在同一块板上叠加两条记录。比较重合和交叉两种情况。',['第一次','第二次重合','不同方向'],i=>{
    const P=[66,36],Q=[170,120],A=[166,36],B=[70,120];
    return [b(37,36,162,84,sky,4,blue,1.5)+trace(P,Q,blue,6)+
      (i===1?dashed(P,Q,orange,3.4):i===2?trace(A,B,ochre,3.5)+mark(centre,jade,5):'')+
      named(P,'P',-3,-12)+(i?named(i===1?Q:A,'Q',4,i===1?12:-12):''),'记录 '+(i?2:1)+' 条',
      i===2?'不重合':'同一条直线',i===2?'一个交点':'多个候选点',i===2?'可以定位':'不能定位',
      ['首条记录只能确定重心所在的直线。','第二次在同一直线上，所有候选点仍符合两条记录，不能认定中点。','若第二条记录方向不同，交点才是两次记录共同确定的位置。'][i]];
  },'两次记录重合，信息仍然只有一条线，无法单凭这两条记录确定唯一的重心。',1);
  move('math.reverse-a-parabolic-reflector-model-under-stated-conditions','反射器里的可逆光路','焦点 F 固定。上下拖动镜面上的点，追踪从 F 出发的射线。',2,-5,5,1,v=>{
    const face=q=>[53+q*q*1.9,78-q*10],F=[53+100/7.6,78],H=face(v),B=[207,H[1]];
    return [dashed([26,78],[215,78])+wire(rangeN(57).map(i=>face(i/5-5.6)),blue,4)+
      [-4,4].map(j=>wire([F,face(j),[207,face(j)[1]]],smoke,1.7)).join('')+vector(F,H,ochre)+arrow(H,B,teal)+
      named(F,'F',19,v>=0?15:-15)+pointer(H,10),
      '抛物线镜面','点源在 F','出射方向','平行于轴',
      '当前入射点高度为 '+v+' 格。从右侧入射、平行主轴的光会反射经过 F。将这条光路反过来看，从 F 发出的光经镜面反射后向右，与主轴平行。'];
  },'光路可逆，要得到平行于轴的反射光，点光源应放在焦点 F。','格','入射点高度');
  inspect('math.nearest-permitted-point','从亭子到路的三条线段','在按比例的图上点选一条路径，比较垂线段和斜线段。',['4 厘米','5 厘米','6 厘米'],i=>{
    const P=[109,40],q=[[109,112],[55,112],[109+18*root2(20),112]];
    return [l(29,112,212,112,ink,2.4)+r(3,j=>tap(0,j,trace(P,q[j],i===j?teal:smoke,i===j?4:2.5)+
      mark(q[j],i===j?teal:blue,4)))+squareMark(P,q[0],q[2],10)+named(P,'亭',0,-13),
      '所选 '+(4+i)+' cm','垂足在中间',i?'选中斜线段':'选中垂线段','多走 '+i+' cm',
      i?'所选线段和垂线段组成直角三角形。斜边比直角边长，因此这条线段不是最短的。':'三段中 4 厘米最短。已知其中一段是垂线段，所以只能是这一段。'];
  },'从一点到直线的各条线段中，垂线段最短，因此是 4 厘米那条。');
  inspect('math.bnu-eight-upper-surface','把盒子两面摊开','按比例展开两面，虚线为折痕。改变哪条棱沿折线方向，比较三条对角线。',['3 与 5','3 与 6','5 与 6'],k=>{
    const [a,z,h]=[[3,5,6],[3,6,5],[5,6,3]][k],w=a+z,x=118-8*w,y=78-8*h,n=w*w+h*h;
    return [b(x,y,16*w,16*h,sky,0,ink,1.5)+b(x,y,16*a,16*h,mint,0,ink,1.3)+dashed([x+16*a,y],[x+16*a,y+16*h],jade,2.6)+
      trace([x,y+16*h],[x+16*w,y],ochre,3),'横边 '+w+' cm','纵边 '+h+' cm',w+'²＋'+h+'²＝'+n,'长 '+number(root2(n))+' cm',
      '两张相邻长方形沿公共棱摊平。横边 '+a+'＋'+z+'＝'+w+'，纵边 '+h+'，对角线长 √'+n+' 厘米。'];
  },'原题指定横边 3＋5＝8、纵边 6。由勾股定理得 √(8²＋6²)＝10 厘米。');
  move('math.distinguish-constant-axle-height-from-constant-gap-in-a-rolling-model','圆心的高度和轮缘点的高度','圆在水平线上无滑动滚动。拖动圆心，比较绿色垂线和橙色轮缘点。',50,0,100,5,v=>{
    const x=53+1.32*v,h=33,O=[x,91],P=polar(O,h,90+1.32*v/h/rad);
    return [l(16,124,221,124,ink,2)+dashed([17,91],[219,91])+disk(h,O)+seg(O,P,orange,2.7)+
      trace(O,[x,124],teal,3)+squareMark(O,[x,124],[x+20,124],6)+mark(P,ochre,4)+sliderPoint(O,1.32),
      '半径 7 cm','圆心 7 cm','轮缘高度',number((124-P[1])*7/h,1)+' cm',
      '当前轮缘标记高 '+number((124-P[1])*7/h,1)+' 厘米。滚动时圆心到地面的垂线一直连接圆心和切点，始终长 7 厘米。轮缘上的标记点离地高度会变化。'];
  },'切线与经过切点的半径垂直，圆心到支撑线的最短距离始终为 7 厘米。','%','滚动进度');
  move('math.use-equal-step-second-differences-to-test-and-recover-quadratic-curvature','等距取三点，比较相邻增量','由三点得到示例函数 y＝2x²＋x＋1。移动取样窗口，每次相隔 1。',0,-2,2,1,v=>{
    const f=x=>2*x*x+x+1,T=[v,v+1,v+2].map(f),m=maxOf(T),a=T[1]-T[0],z=T[2]-T[1];
    const pos=x=>[44+72*(x-v),125-90*f(x)/m];
    return [wire(rangeN(41).map(j=>pos(v+j/20)),teal,2.4)+r(3,j=>{const A=pos(v+j);
      return dashed(A,[A[0],125])+named(A,T[j],0,-10)+txt(A[0],139,'x='+ (v+j),51,ink,12)})+
      l(30,125,206,125,ink,1.3),'步长 1','前差 '+a,'后差 '+z,'二阶差 4',
      '从 '+v+' 起，三个输出为 '+T.join('、')+'。后一段差减前一段差为 '+z+'−('+a+')＝4。图中纵轴按当前最大值缩放。'];
  },'0、1、2 等距。先求相邻差 4−1＝3、11−4＝7，再求 7−3＝4。','','起点 x');


  // Orthographic globe, centred on 110° E. The local chart in the second
  // activity deliberately magnifies a short interval of longitude.
  const earthMark=(lon,lat)=>[118+52*cos(lat)*sin(lon-110),78-52*sin(lat)];
  const earthScope=()=>{
    const parallels=r(5,j=>wire(rangeN(37).map(k=>earthMark(20+5*k,-60+30*j)),j===2?teal:smoke,1.2));
    const meridians=r(5,j=>wire(rangeN(37).map(k=>earthMark(50+30*j,-90+5*k)),smoke,1.1));
    return disk(52,centre,sky)+meridians+parallels;
  };
  inspect('math.identify-angle-versus-distance-location-coordinates','相同数字，三种定位方法','切换 121、31 的单位与参照。观察平面方格和地球经纬网的区别。',['校园格','经纬度','米数'],k=>{
    const g=k===1?earthScope()+mark(earthMark(121,31),orange,5):
      axes(0,130,0,75,true,10,[32,26,166,98]).g+wire([[32,122.88],[186.5,122.88],[186.5,83.3]],orange,3)+mark([186.5,83.3],teal,5);
    return [g,['校园网格','经纬网','平面位移'][k],['横 121 格','东经 121°','向东 121 m'][k],
      ['纵 31 格','北纬 31°','向北 31 m'][k],k===1?'角度':'平面尺度',
      ['每格 10 米，121 和 31 是格数。','东经 121°、北纬 31° 是经纬度。橙点表示该位置。','这里的位置用两个方向上移动的米数表示。'][k]];
  },'经纬度按角度记录，带有东经、北纬等方位标记。应选北纬 31°、东经 121°。');
  move('math.bnu-eight-upper-geo','同一条纬线上的经度差','放大经纬网局部。拖动乙，两个点保持在北纬 30°。',115,107,118,1,v=>{
    const x=t=>32+(t-107)*15.5;
    return [r(12,j=>l(x(107+j),46,x(107+j),110,smoke,1))+r(3,j=>l(32,53+j*25,203,53+j*25,j===1?teal:smoke,j===1?2:1))+
      trace([x(110),78],[x(v),78],orange,4)+mark([x(110),78],blue,5)+txt(x(110),132,'甲 110°',75)+
      txt(118,34,'北纬 30°',144)+sliderPoint([x(v),78],15.5),'均为东经','甲 110°','乙 '+v+'°','相差 '+abs(v-110)+'°',
      '两点经度都在东经范围，取经度数值的大数减小数，得到 '+abs(v-110)+'°。'];
  },'甲乙纬度相同，经度相差 115°−110°＝5°。','°','乙东经');
  // Track each side of the original strip at a cut across the seam.
  // At a half twist the two tracks exchange sides after one lap.
  const ribbonView=(turn,k)=>{
    const H=[49,105],end=turn?1:0;
    const track=j=>b(44,H[j]-14,135,28,j?sky:mint,2,muted,1)+txt(29,H[j]+5,j?'反':'正',16,ink,13);
    const g=track(0)+track(1)+r(2,j=>txt(195,H[j]+5,turn?(j?'正':'反'):(j?'反':'正'),22,teal,13));
    const lane=k<100?0:end,v=k%100;
    return g+r(Math.floor(k/100),j=>arrow([46,H[turn?j:0]],[175,H[turn?j:0]],teal))+
      (v?vector([46,H[lane]],[46+1.29*v,H[lane]],orange):'')+mark([46+1.29*v,H[k===200?0:lane]],ochre,5);
  };
  move('math.trace-the-face-and-boundary-of-a-half-twisted-paper-loop','过接缝后，笔尖会回到哪一面','把接缝展开看。正、反是粘合前的两面，右端的字标明跨缝后接到哪一面。',75,0,200,25,v=>{
    const back=v>=100&&v<200;
    return [ribbonView(true,v),'半圈扭转','沿中线 '+v/100+' 圈',back?'到原反面':'在原正面',v===200?'回起点同侧':'跟踪笔尖',
      v===200?'第二次跨缝，笔尖回到出发处的原来一侧。全程没有越过纸边。':back?'第一圈后经过接缝，笔尖可从原正面走到原反面，继续走会回到正面。':'沿原正面朝接缝前进。过缝时，对应的面会交换。'];
  },'半扭转使原先的正反两面连通。跟踪笔尖及所在面，两次跨缝后回到出发状态。','%','路程相对一圈');
  inspect('math.bnu-six-lower-ribbon-side','检验能否连续走到原反面','在接缝处展开两面。右端的字标出跨缝后的面，比较两种纸环上走一圈的结果。',['普通纸环','半扭转环'],i=>{
    return [ribbonView(i,100),'起点在正面','沿中线前进','过接缝一次',i?'到原反面':'仍在正面',
      i?'中途不抬笔也不跨纸边，就能由原正面到达原反面。':'普通纸环首尾接在同侧，笔尖绕过接缝仍在原正面。'];
  },'在纸面上沿中线连续画线，能直接检验能否到达原来的反面。');
  move('math.bnu-six-lower-ring-split','普通纸环沿中线分开','纸条没有扭转。把切缝推进到 100%，再看两边如何闭合。',50,0,100,10,v=>{
    const open=v===100;
    const ring=(h,c)=>ellipse(118,h,75,23,'none',c)+ellipse(118,h,75,14,'none',c)+r(24,j=>seg([118+75*cos(j*15),h+23*sin(j*15)],[118+75*cos(j*15),h+14*sin(j*15)],c,1.1));
    return [open?ring(49,teal)+ring(107,blue):ring(69,teal)+ring(87,blue)+r(33,j=>l(43+j*4.68,68,43+j*4.68,87,smoke,.95))+
      wire(rangeN(69).map(j=>[118+75*cos(-90+3.6*v*j/68),78+19*sin(-90+3.6*v*j/68)]),orange,3),
      '中线 '+v+'%','两侧各自闭合',open?'已剪完':'尚有连接',open?'2 个环':'仍是 1 件',
      open?'两条窄带分别首尾相接。完成整圈后，形成两个独立的纸环。':'普通纸环没有扭转，橙线表示已经切开的部分，未完成整圈时仍有连接。'];
  },'普通纸环的两条边并未交换，沿中线完整剪一周产生两个独立的纸环。','%','剪开进度');


  // Hypotheses are checked before conclusions. Concrete examples never
  // promote an unproved statement into a theorem.
  const imply=(a,z,reverse=false)=>{
    if(reverse)[a,z]=[z,a];
    return tile(27,28,182,34,'若 '+a,sky)+arrow([118,65],[118,89])+tile(27,93,182,34,'则 '+z,mint);
  };
  const exampleTest=(a,z)=>!a?'条件不符':z?'符合结论':'构成反例';
  const trialDivides=(n,q,z)=>ledger([['被除数','商','余数'],[n+'÷'+q,Math.floor(n/q),n%q],
    [n+'÷'+z,Math.floor(n/z),n%z]],(i,j)=>!j||i!==2?null:n%(j===1?q:z)?rose:mint);
  move('math.bnu-eight-upper-if-then','区分末位条件与整除结论','改变整数个位，观察末位是 0 与能被 5 整除是不是同一件事。',0,0,9,1,v=>{
    const n=30+v,ok=n%5===0;
    return [imply('末位是 0','能被 5 整除'),'整数 '+n,'末位 '+v,'除以 5 余 '+n%5,
      v?'不符合条件':'符合条件',
      v?(ok?'35 虽能被 5 整除，但末位不是 0。原句没有说逆向也成立。':'此整数不满足末位为 0 的条件，不能用它推翻原句。'):'30 的末位是 0，30÷5＝6。先看末位，再看是否整除。'];
  },'对象限定为整数，另给的条件是末位是 0。能被 5 整除是结论。','','个位数字');
  inspect('math.bnu-eight-lower-reflect','逆向后先标哪组等量','对照同一个三角形。用绿色标出当前已知条件，虚线为两边上的中线。',['原题','逆向'],i=>{
    const T=[[118,27],[40,120],[196,120]],A=mix(T[0],T[1]),B=mix(T[0],T[2]);
    return [paint(T)+seg(T[1],B,i?teal:muted,i?3:1.5,'5 2')+seg(T[2],A,i?teal:muted,i?3:1.5,'5 2')+
      (i?tick(T[1],B)+tick(T[2],A):sameMark(T[0],T[1],1)+sameMark(T[0],T[2],1))+mark(A)+mark(B),
      i?'逆向问题':'原命题','已知',i?'两中线相等':'两腰相等',i?'再问两腰':'再问两中线',
      i?'把原题要证明的两条中线相等当作已知，再问所对应的两腰是否相等。':'原题将两腰相等作为条件，将这两边上的中线相等作为结论。'];
  },'逆向问题交换条件和结论。新条件是这两边上的中线相等。');
  move('math.calculator-pattern-test-more-than-examples','每四个 25 凑成一百','原来的乘数 4、8、12 都是 4 的倍数。试试 5 或其他乘数。',4,1,12,1,v=>{
    return [pictogramGrid(v,4,(x,y,s,i)=>tile(x-s*.5,y-s*.46,s,s*.92,25,i<4*Math.floor(v/4)?mint:sun)),
      '乘数 '+v,'积 '+25*v,'余 '+25*(v%4),v%4?'不是整百':'整百',
      '积为 '+25*v+'，能凑出 '+Math.floor(v/4)+' 个整百。'+(v%4?'还多出 '+25*(v%4)+'，足以否定对任意整数都成立。':'这个例子符合猜想，还应检验不成整组的情况。')];
  },'25×5＝125，并非整百。一个反例足以推翻原猜想。','','乘数');
  move('math.expression-identity-vs-agreement-at-one-value','两次相同的有向移动','从零出发，两次都向右或向左移动 x。比较 x＋x 和 2x 的终点。',-1.5,-3,3,.5,v=>{
    const a=axisLab(-6,6,1,{y:99,labels:[-6,0,6]});
    return [a.g+vector(a.point(0,40),a.point(v,40),blue)+vector(a.point(v,62),a.point(2*v,62),teal)+
      dashed(a.point(v,40),a.point(v,62))+a.stem(v*2,ochre,62),'x＝'+v,'x＋x＝'+2*v,'2x＝'+2*v,'终点相同',
      '两次移动的和是 '+2*v+'。一般地，x＋x＝(1＋1)x＝2x，这个等式对任意有理数都成立。'];
  },'两个 x 相加就是 2x，x 为正、为负或为零都可以。','','数值 x');
  inspect('math.converse-swap-hypothesis-conclusion-test-counterexample','颠倒箭头，保留原来两句话','先辨认哪句话放在“若”后，再看原命题与逆命题的真假。',['原命题','逆命题','检验 9'],i=>{
    return [i===2?trialDivides(9,3,6):imply('能被 6 整除','能被 3 整除',i),i===0?'原方向':'交换方向',
      '先除以 '+(i?3:6),'再除以 '+(i?6:3),i?'逆命题为假':'原命题为真',
      ['能被 6 整除，必能被 3 整除，因为 6＝2×3。','逆命题把两个含有整除的判断整体交换，不在前面加“不”。','9÷3＝3，9÷6 余 3。逆命题的条件满足，结论却不成立。'][i]];
  },'逆命题是“如果一个数能被 3 整除，那么它能被 6 整除”。不要求逆命题为真。');
  const transversal=v=>{
    const P=[95,48],Q=[133,108],A=polar(P,93,0),T=mix(Q,P,1.4),U=mix(P,Q,1.44);
    const D=polar(Q,72,v),B=polar(Q,94,v+180),J=polar(P,65,180);
    return seg(J,A,blue,2.5)+seg(B,D,teal,2.5)+seg(T,U,ink,2.5)+
      ang(T,P,J,ochre,22)+ang(P,Q,B,ochre,22)+
      txt(59,40,'1',22)+txt(91,90,'2',22);
  };
  move('math.geometry-direct-proof-chain-check-known-and-conclusion','先给条件，再写求证','同一条截线的位置固定。改变下方直线的倾角，让两个同位角相等。',5,-15,15,5,v=>{
    const a=atan(60/38);
    return [transversal(v),'同位角','∠1≈'+fixed(a,1)+'°','∠2≈'+fixed(a-v,1)+'°',v?'尚不相等':'可推出平行',
      v?'虽然位置是同位角，角度却不相等。还缺角相等这个条件。':'两角是同一截线的同位角，并且相等。此时直线平行才是待证结论。'];
  },'已知 ∠1 与 ∠2 是同位角，且 ∠1＝∠2。求证 a∥b。','°','下方倾角');
  inspect('math.rational-irrational-operation-invariance-and-counterexample','减去 4，矛盾落在哪里','将“π＋4 为有理数”暂作假设。顺着有理数减法观察矛盾。',['假设','作差','矛盾'],i=>{
    return [i===0?imply('π＋4 为有理数','可记为有理数 q'):imply('q 和 4 都有理',i===1?'q−4 为有理数':'π 也要是有理数'),
      'π＋4＝q',i?'q−4＝π':'假定 q 有理',i===2?'π 是无理数':'检查作差',i===2?'出现矛盾':'继续推理',
      ['若和是有理数，用 q 记它。','两个有理数的差仍是有理数。这里 q−4 恰等于 π。','这会推出 π 是有理数，与已知矛盾，所以最初的假设不成立。'][i]];
  },'若 π＋4 有理，减去有理数 4 应仍有理，这和 π 无理矛盾。故 π＋4 是无理数。');
  move('math.separate-a-solid-face-from-its-two-dimensional-view-outline','长方形轮廓能说明侧面是平面吗','从稍高处慢慢降到水平正视。示意始终是同一个竖放的圆柱。',24,0,36,3,v=>{
    const a=49*sin(v),h=80*cos(v),y=78-h/2;
    return [b(69,y,98,h,mint,0,ink,1.5)+
      (v?wire(rangeN(37).map(i=>[118+49*cos(i*5),y+h+a*sin(i*5)]),ink,1.8)+ellipse(118,y,49,a,sky,blue):'')+
      r(7,j=>l(118+49*cos(22.5*(j+1)),y+a*sin(22.5*(j+1)),118+49*cos(22.5*(j+1)),y+h+a*sin(22.5*(j+1)),teal,1.5)),
      '俯角 '+v+'°','上底为圆面','侧面为曲面',v?'能看到底面':'轮廓为长方形',
      v?'从高处看能辨认弯曲的侧面。降到 0° 再看外轮廓。':'正视的外轮廓是长方形，同一物体的侧面仍然弯曲。轮廓不能直接当成一个平面面片。'];
  },'正视轮廓是长方形，不能推出圆柱有长方形平面侧面。','°','观察俯角');
  move('math.rule-out-angles-only-copy','三对角完全相同，边能否不同','改变右边等边三角形的边长。两个图使用同一比例尺。',6,2,8,1,v=>{
    const T=(x,n)=>[[x-5*n,117],[x+5*n,117],[x,117-n*5*root2(3)]];
    return [paint(T(70,4))+paint(T(165,v),teal)+txt(70,136,4,40)+txt(165,136,v,40),'三个 60°','左边长 4','右边长 '+v,v===4?'此例全等':'此例不全等',
      '两图对应角都是 60°。'+(v===4?'此时边长也相等，图形可以重合。':'边长一个为 4，另一个为 '+v+'，角相等仍不能完全重合。')];
  },'边长 4 和 6 的等边三角形，三对角都相等却不全等。三角对应相等只保证相似。','','右图边长');
  inspect('math.test-general-claim-with-special-shape','周长相同，面积也相同吗','切换两块方格板。先核对周长，再检查面积是否相同。',['2×6 等','2×3 等','2×2 等','1×4 等'],i=>{
    const [a,z,h,k]=[[2,6,3,5],[2,3,3,2],[2,2,3,3],[1,4,2,4]][i],m=2*(a+z),n=2*(h+k);
    const slab=(x,p,q,c)=>grid(x-7*q,78-7*p,14,q,p,(x,y)=>sq(x,y,14,c,paper,1.3))+txt(x,126,p+'×'+q,80);
    return [slab(67,a,z,sky)+slab(170,h,k,mint),'周长与面积','周长 '+m+'、'+n,'面积 '+a*z+'、'+h*k,
      exampleTest(m===n,a*z===h*k),m!==n?'两个周长不同，未满足条件，不能否定原猜想。':a*z===h*k?'把长和宽交换，面积仍然相同。这不是反例。':'周长都是 16，面积却是 12 与 15。这一组满足条件却不符合结论。'];
  },'2×6 与 3×5 的周长同为 16，面积不同，是反例。');
  inspect('math.link-counterexample-to-proof-goal','同样大小的角，要看在什么位置','比较两种画法，橙色角的大小始终相等。看它们是否由同一截线形成同位角。',['同位角','各自角标'],i=>{
    const V=[[44,44],[173,44],[62,116],[184,86]];
    const separate=seg(V[0],V[1],blue,3)+seg(V[2],V[3],teal,3)+
      [[V[0],0],[V[2],degreesTo(V[2],V[3])]].map(([O,a])=>{const Q=polar(O,37,a-40);return seg(O,Q,ink,1.8)+ang(Q,O,polar(O,30,a),ochre,20)}).join('');
    return [i?separate:transversal(0),'两角相等',i?'截线不同':'同一截线',i?'位置不符':'同位角',i?'不能判平行':'可判平行',
      i?'两条独立的短射线与各自直线都成 40°，蓝线和绿线却不平行。':'在同一截线下，两角位置对应且大小相同，可用同位角相等判定两直线平行。'];
  },'要补足两个角的具体位置和截线关系，例如由同一条截线得到的一对同位角。');
  inspect('math.bnu-seven-upper-disprove','加法的终点总在右边吗','选择算式。箭头起点是第一个数，终点表示和。',['2＋3','5＋1','−8＋7','4−2'],i=>{
    const [a,z]=[[2,3],[5,1],[-8,7],[4,-2]][i],n=a+z,s=axisLab(-9,7,1,{labels:[-9,0,7]});
    return [s.g+s.stem(a,blue,55)+s.stem(n,teal,55)+arrow(s.point(a,55),s.point(n,55),z<0?orange:teal),
      '原数 '+a,'加 '+z,'变成 '+n,z<0?'变小':'变大',
      '从 '+a+' 出发，向'+(z<0?'左':'右')+'移动 '+abs(z)+' 个单位，得到 '+n+'。'+(z<0?'这说明加上一个数不一定变大。':'这是加正数的例子。')];
  },'4＋(−2)＝2，结果比 4 小，否定“加数后一定变大”。');
  move('math.verify-polynomial-identity-with-coefficient-comparison-and-counterexample','平方展开少画了哪两块','令 x 非负。拖动正方形的分界，橙色两片是交叉乘积。',1,0,6,1,v=>{
    const s=108/(v+3),t=v*s,h=3*s;
    return [sq(64,24,t,sky)+sq(64+t,24+t,h,mint)+b(64+t,24,h,t,sun,0,ink,1)+b(64,24+t,t,h,sun,0,ink,1)+
      (v?txt(64+t/2,29+t/2,'x²',t):'')+txt(64+t+h/2,29+t+h/2,'9',h),
      'x＝'+v,'左 '+(v+3)**2,'右 '+(v*v+9),'相差 '+6*v,
      '每个橙块面积是 3x。'+(v?'只算 x²＋9 少了 '+6*v+'，因此两式不恒等。':'此时两式数值相等，一个例子不能证明恒等。')];
  },'取 x＝1，左式为 16，右式为 10，单个反例足以否定恒等。','','x');
  inspect('math.distinguish-addition-of-unlike-radicals-from-a-root-of-a-sum','两个根号能直接相加吗','依次画出两段，和假想的 √9 比较。图上取近似长度，结论保留精确值。',['√2','加 √7','比较 √9'],i=>{
    const a=43*root2(2),n=43*root2(7);
    return [l(29,52,29+a,52,blue,12)+(i?l(29+a,52,29+a+n,52,teal,12):'')+
      (i===2?l(29,104,158,104,orange,12)+dashed([158,42],[158,115]):''),
      i?'√2＋√7':'√2',i?'约 4.06':'约 1.41',i===2?'√9＝3':'最简根式',i===2?'不相等':'检查被开方数',
      ['2 不是完全平方数，√2 已是最简根式。','7 也没有大于 1 的完全平方因数。两个最简根式不能合并。','和的平方等于 9＋2√14，大于 9，故和不等于 3。'][i]];
  },'根号中的 2 和 7 不同，不能把两个根式直接合成 √9。精确结果为 √2＋√7。');


  inspect('math.distinguish-a-recorded-pythagorean-example-from-a-general-proposition-and-proof','一组数据可以说明多少','以下用 3、4、5 作示例，不是古代材料抄录。检查算式，再看证据能支持的范围。',['算一组','核对关系','扩大范围'],i=>{
    const T=[[63,119],[175,119],[63,35]];
    return [paint(T)+rightCorner(T,0)+textSide(T,0,4)+textSide(T,1,5)+textSide(T,2,3),
      '示例 3、4、5','3²＋4²＝25','5²＝25',i===2?'只有一例':'本例成立',
      ['平方关系可用具体数据逐项验算。','左边 9＋16＝25，与右边相等。这是对一组数值的核验。','一组记录不能替代一般证明，更不能据此确定不同文明的传播途径。'][i]];
  },'单凭材料可确认它记录了一组符合关系的数值。');
  move('math.classify-a-quadrilateral-as-convex-by-testing-the-lines-through-its-sides','沿一条边检查其余顶点','拖动 D 越过直线 AB。若 C 和 D 异侧，仅这一条边便足以否定凸性。',-2,-3,3,1,v=>{
    const T=[[93,76],[195,76],[174,31],[42,76-13*v]];
    return [paint(T)+l(21,76,214,76,muted,1.5,'5 2')+named(T[0],'A',0,14)+named(T[1],'B',10,10)+
      named(T[2],'C',15,1)+pointLabel(T[3],'D',-15,0)+pointer(T[3],13),
      '相对 AB','C 在上方',v===0?'D 在直线上':v>0?'D 在上方':'D 在下方',v===0?'退化，排除':v>0?'本边通过':'异侧，非凸',
      v===0?'三点共线，是题中排除的退化情形。':v<0?'直线 AB 将 C 与 D 分到两侧，违反凸四边形其余顶点在任一边所在直线同侧的要求。':'这一条边的同侧条件满足。判凸还要检查其余边。'];
  },'只需找到 AB 一条边使 C、D 分居两侧，就能判定四边形不凸。','格','D 的有向高度');
  inspect('math.distinguish-regular-polygons-from-equal-side-only-or-equal-angle-only-shapes','正五边形要同时满足什么','比较三种凸五边形。刻痕代表边长相同，弧线表示相等的内角。',['等边','等角','两者都有'],i=>{
    const a=cos(72),s=sin(72),u=1.24,h=(1-2*a*u)/(2*cos(36)),H=s*u+h*sin(36);
    const data=[[[0,0],[1,0],[1,1],[.5,1+root2(3)/2],[0,1]],
      [[0,0],[1,0],[1+a*u,s*u],[.5,H],[-a*u,s*u]],regular(5)][i];
    const T=dimView(data,153,106);
    return [paint(T)+r(5,j=>(i===1?'':markSide(T,j))+(i===0?'':arcCorner(T,j,ochre,10))),
      '五条边',i===1?'边不全等':'五边相等',i===0?'角不全等':'五角相等',i===2?'正五边形':'不满足定义',
      ['正方形一边外接等边三角形形成的五边形有五条等边，内角却有直角和 60°。','每次转向都是 72°，内角相同，但各边长度不同。','边都相等且内角都相等，满足正五边形定义。'][i]];
  },'凸五边形的五条边等长，五个内角也都相等，这两个条件缺一不可。');
  const isoQuad=v=>[[51+v*9,35],[185-v*9,35],[185,121],[51,121]];
  move('math.find-a-counterexample-when-parallelogram-tests-use-mismatched-opposite-pairs','平行和等长指同一组吗','改变上底两端的缩进。蓝边保持平行，绿边始终等长。',3,0,5,1,v=>{
    const T=isoQuad(v);
    return [paint(T)+highlightSide(T,0,blue)+highlightSide(T,2,blue)+sameMark(...leg(T,1),1)+sameMark(...leg(T,3),1)+labels(T,'ABCD'),
      'AB∥CD','AD＝BC','AB '+(134-18*v),'CD 134',
      '长度用图中单位。'+(v?'AB 与 CD 平行却不等长，等长的是 AD 与 BC，不是同一组对边。':'缩进为 0 时，AB 还恰好等于 CD，这比原条件多了一项。')];
  },'一组对边平行且相等要求两种关系落在同一组。AB∥CD 和 AD＝BC 不够。','格','每端缩进');
  inspect('math.bnu-eight-upper-counter','用面积试出无理数边长','同一比例尺下切换正方形。边长取面积的算术平方根。',['9','0.25','2','16'],i=>{
    const n=[9,.25,2,16][i],s=26*root2(n);
    return [sq(118-s/2,78-s/2,s,mint,teal,1.7),'面积 '+n,'边长 '+(i===2?'√2':root2(n)),
      i===2?'无理数':'有理数',i===2?'构成反例':'符合猜想',
      i===2?'这是正方形，边长 √2 却是无理数。一个这样的例子足以否定原说法。':'此面积对应的边长为有理数。还需要检验其他面积。'];
  },'取面积 2，边长 √2 不是有理数，所以“所有正方形的边长都是有理数”为假。');
  move('math.bnu-eight-upper-evidence-scope','五对底角的实测与证明','浏览五组示例读数，带有测量误差。比较每组差异和一般证明的范围。',1,1,5,1,v=>{
    const a=30+9*v,e=[.1,-.3,.2,.4,-.2][v-1],T=dimView([[0,0],[2,0],[1,-tan(a)]]);
    return [paint(T)+arcCorner(T,0,blue)+arcCorner(T,1,teal)+markSide(T,1)+markSide(T,2),
      '示例 '+v,'左 '+a+'°','右 '+fmt(a+e)+'°','读数差 '+abs(e)+'°',
      '示例中两个读数相差 '+abs(e)+'°。图按理想等腰三角形画，测量值接近只能描述这些读数。'];
  },'仅凭这五次测量，只能说五组读数各自接近。要说明所有等腰三角形底角相等还需要证明。','组','记录');
  move('math.bnu-eight-upper-visual-illusion','只量装饰线的主线段','左端在 1.3 厘米，星形是两端装饰。拖动右端，读主线段两端刻度。',7.8,3,9,.1,v=>{
    const x=t=>28+19*t;
    return [r(91,j=>l(x(j/10),84,x(j/10),j%10?90:99,ink,.85))+r(10,j=>txt(x(j),115,j,19,ink,12))+
      l(x(1.3),70,x(v),70,teal,4)+star([x(1.3)-10,70],8)+star([x(v)+11,70],8)+
      dashed([x(1.3),60],[x(1.3),85])+sliderPoint([x(v),70],19),'主线段','左 1.3 cm','右 '+v+' cm','长 '+fmt(v-1.3)+' cm',
      '从右端刻度 '+v+' 减去左端刻度 1.3，得到 '+fmt(v-1.3)+' 厘米。两侧的星形不计入长度。'];
  },'主线段长 7.8−1.3＝6.5 厘米。','cm','右端刻度');
  inspect('math.bnu-eight-upper-single-failure','正数平方一定更大吗','比较原数和它的平方。两条色带用同一比例尺。',['0.5','2','3','4'],i=>{
    const n=[.5,2,3,4][i],s=164/Math.max(n,n*n);
    return [tile(34,39,n*s,29,n,sky)+tile(34,90,n*n*s,29,n*n,mint),
      '原数 '+n,'平方 '+n*n,n*n+rel(n*n,n)+n,i?'此例变大':'构成反例',
      '把 '+n+' 乘以它自己得到 '+n*n+'。'+(i?'这些大于 1 的正数满足说法。':'0.5 是正数，却有 0.25＜0.5。')+'各组切换时比例尺会变化。'];
  },'0.5 是正数，0.5²＝0.25，小于 0.5，足以推翻猜想。');
  move('math.bnu-eight-upper-polynomial-check','代入自然数，用点阵找因数','改变 n，算出 n²＋n＋5。若能摆成多行多列的完整长方形，就找到合数。',4,0,8,1,v=>{
    const n=v*v+v+5,q=factors(n),ok=q.length>2,h=ok?n/q[1]:Math.ceil(root2(n));
    return [arrangeDots(n,h,{marks:true}),'n＝'+v,'算得 '+n,ok?q[1]+' × '+h:'只有 1 和自身',ok?'合数':'质数',
      ok?'找到两个大于 1 的因数，'+n+'＝'+q[1]+'×'+h+'。这就推翻了总为质数的猜想。':'这个例子得到质数 '+n+'。一例为真不能证明对所有自然数都成立。'];
  },'4²＋4＋5＝25＝5×5，结果为合数。','','n');
  inspect('math.bnu-eight-upper-false-converse','先查除以 3，再查除以 6','切换候选整数。反例必须前一个余数为零，而后一个不为零。',['12','18','9','24'],i=>{
    const n=[12,18,9,24][i];
    return [trialDivides(n,3,6),'整数 '+n,'除以 3 余 0','除以 6 余 '+n%6,exampleTest(true,n%6===0),
      n%6?'9 可以被 3 整除，却不能被 6 整除，满足条件又违反结论。':n+' 同时是 3 和 6 的倍数，不能反驳原命题。'];
  },'9÷3＝3，9÷6 余 3，所以可以选 9 作反例。');
  inspect('math.bnu-eight-upper-text-history','年表需要哪类证据','把候选信息放进“成书之后”的空位。只按题给的先后关系排列，不虚构年份。',['角互补','译本年份','边长','对顶角'],i=>{
    return [tile(26,28,184,27,'作品成书',sky)+arrow([118,57],[118,89])+
      tile(26,93,184,30,['角互补的定义','译本问世的年份','三条边的长度','对顶角的度数'][i],i===1?mint:rose),
      '时间顺序','先成书','后有译本',i===1?'与传播相关':'缺少事件时间',
      i===1?'译本问世是一件传播事件。记下它的年份就能放到年表的相应位置。':'这项内容不提供译本出现的时间，不能据此给传播事件排序。'];
  },'应记录译本问世的年份。');
  move('math.bnu-eight-upper-negate-logic','反例要先通过范围检查','把候选整数移过 1。检验“大于 1 的整数都是质数”。',0,0,10,1,v=>{
    const ok=primeNumber(v),a=axisLab(0,10,1,{labels:[0,1,10]});
    return [b(a.pos(1),52,a.s*9,30,mint,1)+a.g+d(...a.point(1),4,paper,ink,1.6)+sliderPoint(a.point(v,64),a.s),
      '整数 '+v,v>1?'大于 1':'不大于 1',ok?'质数':'非质数',exampleTest(v>1,ok),
      v<=1?'待检验说法只涉及大于 1 的整数。'+v+' 不在其中。':ok?'这个数是质数，符合结论。':v+' 大于 1 且为合数，可作反例。'];
  },'0 不满足大于 1 的前提。可用 4 代替，4＝2×2。','','候选数');
  inspect('math.bnu-eight-upper-proof-review','把已知和目标调换','切换推理方向，辨认何时在判定平行，何时在使用平行线的性质。',['角推平行','平行推角'],i=>{
    return [transversal(0),'同一截线',i?'已知平行':'已知同位角等',i?'推出同位角等':'推出平行',i?'用性质':'用判定',
      i?'平行是已知条件，从它推出同位角相等，用的是平行线性质。':'从一对同位角相等推出两直线平行，用的是平行线判定。'];
  },'以角的关系为条件推出直线平行，这是平行线的判定。');
  move('math.bnu-eight-lower-proof','测了五次就是一般证明吗','浏览五组示例读数。图中三角形按理想角度画，表中记录模拟量角误差。',1,1,5,1,v=>{
    const a=27+7*v,z=72-v*5,u=180-a-z,e=[.4,-.5,0,.3,-.4][v-1],T=dimView(tri(a,z));
    return [paint(T)+r(3,i=>arcCorner(T,i,shades[i],13)),'示例 '+v,a+'°、'+z+'°',fmt(u+e)+'°','和 '+fmt(180+e)+'°',
      '这次模拟测量的和为 '+fmt(180+e)+'°，'+(e?'接近 180°。':'恰好为 180°。')+'测量只反映所量的样本，不能排除误差。'];
  },'五次测量直接说明五次结果都接近 180°。一般结论须由几何证明支持。','组','记录');
  inspect('math.bnu-eight-lower-truth','把相等放在条件栏','切换原命题、逆命题和检验图。两个角画得一样大，顶点是否相同？',['原命题','逆命题','举反例'],i=>{
    const wedge=x=>{const O=[x,97],A=[x+47,97],B=polar(O,47,-55);return wire([A,O,B])+ang(A,O,B,ochre,22)};
    return [i===2?wedge(40)+wedge(139):imply('两角是对顶角','两角相等',i),i?'交换后':'原命题',
      i?'已知相等':'已知对顶角',i?'问是否对顶':'推出相等',i?'逆命题为假':'成立',
      i===2?'两个相等的 55° 角顶点不同，当然不是对顶角。':i?'交换后是“两个相等的角是对顶角”。逆命题未必正确。':'把两角为对顶角当作条件，可以推出两角相等。'];
  },'逆命题为“如果两个角相等，那么这两个角是对顶角”。');
  inspect('math.converse-maintain-quantifier','三对角要作为一个整体交换','切换推理方向，再用两块不同大小的三角板检查逆向。',['原命题','交换条件','检查逆向'],i=>{
    return [i===2?paint(regular(3,[64,77],25))+paint(regular(3,[163,77],48),teal):imply('两三角形全等','三对对应角相等',i),
      '全部三对角',i?'角相等在前':'全等在前',i?'再问全等':'再问对应角',i?'逆向不成立':'成立',
      ['全等三角形的三对对应角分别相等。','把原来的结论整体放到条件处，不能把三对角缩减成一对。','两个大小不同的等边三角形，三对角分别相等却不全等。'][i]];
  },'逆命题是“若三对对应角分别相等，则这两个三角形全等”。这一逆命题为假。');
  move('math.prove-three-collinear-points-cannot-lie-on-one-circle','三个共线点为什么找不到圆心','沿直线移动 C。追踪 AB 和 AC 两条垂直平分线，它们有公共点吗？',8,6,10,1,v=>{
    const u=36+16*v;
    return [l(25,78,210,78,ink,2)+named([36,78],'A')+named([100,78],'B',0,20)+named([u,78],'C',0,23)+
      [68,36+v*8].map((x,j)=>l(x,23,x,133,j?teal:blue,2.3)+squareMark([x,36],[x,78],[x+14,78],6)).join('')+
      sliderPoint([u,78],16),'AB 长 4 格','AC 长 '+v+' 格','两中点不同','两直线平行',
      'AB、AC 中点距 A 分别为 2 格与 '+v/2+' 格。两条垂直平分线互相平行且不重合，找不到共同圆心。'];
  },'圆心应同时在 AB 与 AC 的垂直平分线上。这两条线平行且不同，产生矛盾。','格','AC 长度');
  move('math.explain-the-ambiguity-of-two-proportional-sides-and-a-nonincluded-angle','圆与射线共同筛出顶点 C','固定 A 出发的水平射线，B 到射线的垂距为 3。拖动半径 BC，数交点。',4,1,5,1,v=>{
    const h=10*root2(Math.max(0,v*v-9)),n=v>3?2:v===3?1:0;
    return [disk(v*10,[126,92])+arrow([30,62],[211,62],ink)+named([30,62],'A')+named([126,92],'B',0,17)+
      trace([126,92],[126+10*v,92],blue,2.5)+sliderPoint([126+10*v,92],10)+
      r(n,j=>mark([126+(j?-h:h),62],orange,5)),
      'BC＝'+v,'圆心 B','交点 '+n+' 个','候选 '+n+' 个',
      ['半径比垂距小，没有交点。','圆与射线相切，只有一个交点。','圆和射线有两个交点，两个点到 B 的距离都符合给定长度。'][n]];
  },'所有距 B 为 BC 的点组成圆。还要位于指定射线上，因此 C 只能从两者交点中选。','','半径 BC');
  move('math.organize-methods-by-applicability-and-counterexample','等长对角线能单独判矩形吗','拖动等腰梯形的上底，直到两组对边都平行。比较前后对角线。',3,0,5,1,v=>{
    const T=isoQuad(v),n=number(distance(T[0],T[2]),1);
    return [paint(T)+sameMark(T[0],T[2],1)+sameMark(T[1],T[3],1)+labels(T,'ABCD'),
      '示例长度','AC '+n,'BD '+n,v?'不为矩形':'矩形',
      v?'左右对称保证两条对角线等长，但左右两边不平行，仍不是矩形。':'两组对边都平行，是平行四边形。再结合两条对角线等长，就能判为矩形。'];
  },'应先知道图形是平行四边形，再利用对角线相等判定矩形。','格','上底缩进');


  inspect('math.proposition-truth-value-distinguish-definition-and-theorem','陈述、问句与指令','对照三张图，区分已经作出的判断和要求你完成的事。',['相交直线','请画直线','问角度'],i=>{
    const A=[58,32],B=[178,124],P=[178,32],Q=[58,124];
    return [seg(A,B)+(i===0?seg(P,Q)+mark(centre,orange,5):i===2?seg(centre,P)+ang(P,centre,B,teal,25)+txt(163,82,'?',22):''),
      ['有公共点','请画直线','角是多少度'][i],['陈述','指令','问句'][i],i?'尚无断言':'可判断真假',i?'不是命题':'命题',
      ['“两条相交直线有公共点”作出了可检验的判断。','要求画图，没有陈述一个关系。','这是提问，并未断定角度是多少。'][i]];
  },'“两条相交的直线有公共点”是可判断真假的陈述。');
  const angleDemo=v=>{
    const O=[86,118],A=[193,118],B=polar(O,89,-v);
    return dashed(O,[86,23])+wire([A,O,B],ink,2.6)+ang(A,O,B,teal,26)+mark(B,orange,4);
  };
  move('math.bnu-eight-upper-proposition-kind','锐角和 90° 的界线','沿弧拖动橙点改变角的大小。竖直虚线标出直角边界，试着找到不小于 90° 的锐角。',45,5,120,5,v=>{
    return [angleDemo(v)+dial([86,118],polar([86,118],89,-v)),'当前 '+v+'°',typeByAngle(v),v+'°'+rel(v,90)+'90°',v<90?'符合陈述':'已不是锐角',
      '“所有锐角都小于 90°”陈述了可以判定真假的关系。'+(v<90?'当前是锐角，确实小于 90°。':'达到或超过 90° 就不满足锐角的定义。')];
  },'“所有锐角都小于 90 度”作出了判断。画图指令和提问都不是断言。','°','角度');
  move('math.bnu-eight-upper-proof-foundation','过两点的直线能怎样转动','固定 A 和 B。让另一条直线始终经过 A，转动后它还能同时经过 B 吗？',10,-20,20,5,v=>{
    const A=[60,78],B=[177,78];
    return [l(28,78,207,78,smoke,3)+seg(polar(A,33,v+180),polar(A,149,v),teal)+named(A,'A')+named(B,'B',0,20)+dial(A,polar(A,96,v),1),
      '偏转 '+v+'°','始终过 A',v?'未过 B':'也过 B',v?'条件不符':'两线重合',
      v?'转动后的线只经过 A。经过一点还不能唯一确定直线。':'两条线都经过不同的 A、B 时完全重合，这体现了两点确定一条直线的基本事实。'];
  },'过两个不同点有且只有一条直线。','°','偏转角');
  inspect('math.definition-versus-claim','哪句话划定锐角的范围','看三种角的说法。区分给出定义、说明性质和提出要求。',['规定范围','讨论和角','要求画图'],i=>{
    return [angleDemo(i===1?30:50)+(i===1?trace([86,118],[86,29],blue,2.4):''),['0°＜角＜90°','30°＋60°','画一个锐角'][i],
      ['给定范围','可得直角','要求操作'][i],'这句话是',['定义','性质举例','指令'][i],
      ['同时规定两个界限，明确了什么样的角称为锐角。','30° 和 60° 可以相加成直角，这是两个锐角的例子。','作图要求没有说明锐角的范围。'][i]];
  },'大于 0° 且小于 90° 的角叫锐角。这是定义。');


  const puzzle=(cells,paint=()=>ice)=>{
    const g=grid(62,22,28,4,4,(x,y,j)=>tile(x,y,28,28,cells[j]||'',paint(j),ink,15));
    return g+b(62,22,112,112,'none',1,ink,1.4)+l(118,22,118,134,ink,2.3)+l(62,78,174,78,ink,2.3);
  };
  const pennants=(n,y,c)=>r(n,j=>at(25+j*13,y,l(0,0,0,22,ink,1)+polygon([[0,0],[10,5],[0,10]],c,c,1)));
  const skipRow=(n,v,fn)=>r(n,j=>tap(0,j,tile(26+j*184/n,54,184/n,45,fn(j),v===j?sun:v>j?mint:ice)));
  inspect('math.sort-digits-subtract-iterate','同样四张卡排出最大和最小','每个数字都用一次，升序排列保留开头的零。逐位对齐后做减法。',['降序','升序','相减'],i=>{
    return [digitRow([3,2,1,0],[],39)+digitRow(i?[0,1,2,3]:['?','?','?','?'],[0],77)+
      (i===2?digitRow([3,0,8,7],[2,3],117):''),'四张数字卡','大数 3210',i?'小数值 123':'再排最小',i===2?'差 3087':'0 也占一格',
      ['降序为 3、2、1、0。','升序为 0、1、2、3，按四个位置对齐，数值为 123。','3210−0123＝3087。'][i]];
  },'3210−123＝3087。');
  move('math.finite-state-cycle-explained','第几个记录必定重复','先按最迟重复的情形把 0 到 9 各记一次。再多放一条记录，看它还可落在哪里。',10,1,11,1,v=>{
    return [numberCards(10,5,{base:0,paint:j=>j===0&&v===11?sun:j<v?mint:ice,write:j=>j<v?j:'·',top:24,height:74})+
      (v===11?typed(118,125,'例如再记一个 0',ochre):''),'记录 '+v+' 次','可选 10 种','空位 '+Math.max(0,10-v),v===11?'一定重复':'可不重复',
      v===11?'十个状态都已经出现。第十一次无论是哪个数字，都会重复。':'这是一种尚未重复的记录，因此不能保证第 '+v+' 次就有重复。'];
  },'把起始值计入，记录 10 次仍可能都不同，到第 11 次必有重复。','次','记录数');
  move('math.detect-missing-count-information-by-comparing-two-possible-stories','把挡住的蓝旗换个数量','红队始终有 12 面。试着给蓝队摆 9 面、10 面或其他数量。',9,5,14,1,v=>{
    return [pennants(12,37,red)+pennants(v,89,blue),'红 12 面','蓝 '+v+' 面','相差 '+abs(12-v)+' 面',v<12?'红队多':v>12?'蓝队多':'一样多',
      '蓝队若有 '+v+' 面，两队就相差 '+abs(12-v)+' 面。改变蓝队面数，差也可能改变，所以先问蓝队有几面。'];
  },'只有红旗数不能求差，先问蓝队有几面旗。','面','蓝旗');
  inspect('math.track-alternating-turns-and-stop-when-a-counting-game-reaches-its-goal','一格换一次人','从小青开始，点选第几格，看下一次轮到谁。满三格就停止。',['第一格','第二格','第三格'],i=>{
    const a=['小青','小雨','小青'];
    return [skipRow(3,i,j=>j<=i?a[j]:'·'),'第 '+(i+1)+' 格',a[i]+' 跳',i===2?'满 3 格':'换人',i===2?'停止':'下次 '+a[i+1],
      '已经走过 '+a.slice(0,i+1).join('、')+'。'+(i===2?'第三格由先开始的小青完成。':'每次只前进一步，然后换人。')];
  },'先小青，再小雨，最后小青。第三格是小青。');
  inspect('math.check-a-game-instruction-by-walking-through-a-legal-sequence-instead-of-looking-only-at-the-final-score','口令和举手方向相反','按自己的左右看图。依次发出两个口令，观察箭头怎样换边。',['说左','说右','回看顺序'],i=>{
    const row=(j,y)=>tile(31,y,64,32,j?'右':'左',sky)+arrow([97,y+16],[134,y+16])+tile(137,y,69,32,j?'左手':'右手',mint);
    return [(i!==1?row(0,34):'')+(i!==0?row(1,88):''),'反向规则',i===1?'口令右':'先听左',i===1?'举左手':'举右手',i===2?'再举左手':'左右互换',
      ['第一声是左，按规则要举右手。','第二声是右，按规则要举左手。','先换第一声，再换第二声，口令的顺序保留。'][i]];
  },'按口令顺序应先举右手，再举左手。');
  move('math.use-nearby-allowed-sums-to-spot-an-impossible-teen-addition-record','两盒能不能装下 19 块','第一盒先装到上限，再往第二盒加。每一格只装一块。',9,0,9,1,v=>{
    return [r(2,j=>grid(30+94*j,40,25,3,3,(x,y,i)=>sq(x,y,25,j&&i>=v?ice:j?mint:sky,paper,1))),
      '每盒上限 9','合计 '+(9+v),'离 19 差 '+(10-v),v===9?'两盒都满':'第二盒未满',
      '第一盒已有 9 块，第二盒有 '+v+' 块。即便第二盒装满，两盒最多也只能装 18 块。'];
  },'9＋9＝18，小于 19，所以不可能。','块','第二盒');
  inspect('math.select-an-equal-group-plan-by-testing-two-limits-on-table-fact-candidates','平均分还要满足容量','选择盒数。每行是一个盒，红色卡片表示超出每盒三张的上限。',['三个盒','四个盒'],i=>{
    const n=3+i,m=12/n;
    return [r(n,j=>b(43,24+j*28,112,24,ice,3,ink,.9)+r(m,k=>tile(49+35*k,26+j*28,30,20,j*m+k+1,k===3?rose:mint,ink,12))),
      n+' 个盒','每盒 '+m+' 张','每盒限 3 张',i?'正好装满':'每盒超 1 张',
      '12÷'+n+'＝'+m+'，'+(i?'三张没有超出容量，每盒正好放满。':'平均分成三份可以整除，但每盒四张放不下。')];
  },'选 4 个盒，每盒 3 张。');
  inspect('math.use-row-column-and-box-to-find-a-cells-only-digit','逐个试填，哪条规则会冲突','在左上角试填。红色指出重复，粗线分隔四个小宫。',['1','2','3','4'],i=>{
    const j=[3,12,5,-1][i];
    return [puzzle({0:i+1,3:1,12:2,5:3},k=>k===j?rose:k===0?sun:ice),
      '试填 '+(i+1),['同行有 1','同列有 2','同宫有 3','没有冲突'][i],i===3?'三个条件':'出现重复',i===3?'可填 4':'排除',
      ['横向看这一行已经有 1。','竖向看这一列已经有 2。','粗线围成的小宫里已经有 3。','同行、同列、同宫三项检查都通过。'][i]];
  },'1、2、3 分别被行、列、宫排除，只有 4 可填。');
  inspect('math.locate-the-only-cell-available-for-a-particular-digit','一行里的 1 有两个候选格','第一行从左到右的两处空格为甲和乙。切换 1 的位置，检查所在列。',['甲格','乙格'],i=>{
    return [puzzle([i?'甲':1,3,i?1:'乙',4,'','','','',1],k=>k===i*2?sun:k===8&&!i?rose:k%4===2*i?mint:ice),
      i?'试乙格':'试甲格','本行缺 1',i?'乙列无 1':'甲列有 1',i?'可以放入':'列中重复',
      i?'排除甲后，乙是本行唯一能填 1 的位置。':'第三行已有 1 与甲同列，因此甲不能再填 1。'];
  },'该行需要 1，甲列已有 1，只能填在乙格。');
  move('math.bnu-two-upper-clue-box','只用“对”或“不对”回答','换一个心里想的数。把它两两配对，回答“它是双数吗”。',6,1,10,1,v=>{
    return [arrangeDots(v,2,{marks:true}),'心里想 '+v,'配 '+Math.floor(v/2)+' 对','剩 '+v%2+' 个',v%2?'不对':'对',
      v+(v%2?' 不能全部配对，回答“不对”。':' 恰好配成若干对，回答“对”。')+'问“它是几”则需要说出数。'];
  },'“是双数吗”可以直接用对或不对回答。','','心里想的数');
  inspect('math.bnu-two-upper-split-guess','一问能不能分成两边各四个','改变“比几大”中的数。蓝色是不大于，绿色是大于。',['比 1 大','比 7 大','比 4 大','比 8 大'],i=>{
    const n=[1,7,4,8][i];
    return [numberCards(8,4,{paint:j=>j<=n?sky:mint,height:86,top:34}),'比 '+n+' 大吗','不大于 '+n+' 个','大于 '+(8-n)+' 个',n===4?'各四个':'不均等',
      '问是否比 '+n+' 大，回答“不”时剩 '+n+' 个，回答“是”时剩 '+(8-n)+' 个。'];
  },'用 4 作分界，1 到 4、5 到 8 各有四个。');
  move('math.bnu-two-upper-board-rule','一组四个，前进一格','每凑出 4 个点走一格。试着把 24 个点全部分完。',3,0,6,1,v=>{
    return [r(6,j=>tile(28+j*30,34,30,30,j+1,j<v?mint:ice)+r(4,k=>d(43+j*30,78+15*k,5,j<v?teal:smoke))),
      '24 ÷ 4','走 '+v+' 格','分出 '+4*v+' 个','余 '+(24-4*v)+' 个',
      v===6?'6 组正好分完，所以前进六格。':'还剩 '+(24-4*v)+' 个点，继续每四个分为一组。'];
  },'24÷4＝6，前进 6 格。','格','已走');
  inspect('math.bnu-two-lower-eliminate-pair','每个活动只能分给一人','在分配表中逐步标出已知条件。每行每列都只允许一个圆点。',['小文','再定小丁','看乐乐'],i=>{
    const a=[[1,1],[2,2],[0,0]].slice(0,i+1),z=(x,y)=>a.some(([j,k])=>x===j&&y===k);
    return [ledger([['','舞蹈','绘画','合唱'],...['乐乐','小文','小丁'].map((s,j)=>[s,...[0,1,2].map(k=>z(j,k)?'●':a.some(([p,q])=>p===j||q===k)?'×':'·')])],
      (x,y)=>x&&y&&z(y-1,x-1)?mint:null),'互不重复','小文绘画',i?'小丁合唱':'待定',i===2?'乐乐舞蹈':'继续排除',
      ['小文占去绘画，另外两人不能选绘画。','小丁占去合唱，剩下的活动只有舞蹈。','乐乐只能对应唯一剩下的舞蹈。'][i]];
  },'绘画与合唱都已分配，乐乐参加舞蹈。');
  inspect('math.bnu-two-lower-cell-logic','小船在哪一扇柜门后','先看上下，再排除左边。黄色门表示还符合条件。',['四扇门','只看上排','排除左边'],i=>{
    return [numberCards(4,2,{left:58,width:120,paint:j=>i===0||i===1&&j<=2||i===2&&j===2?sun:ice,write:j=>j<3?j+' 号':'·'}),
      '条件 '+i+' 条','上排 1、2',i===2?'不在左边':'待排除','候选 '+[4,2,1][i]+' 扇',
      ['两行两列共四扇门。','在上排，排除下方两扇门。','上排左边 1 号被排除，留下右边 2 号。'][i]];
  },'小船在 2 号柜。');
  inspect('math.sh54-2b-use-each-number-card-once','算到 24，还要查用了哪些卡','先算结果，再查看每张卡用了几次。红色表示遗漏或重复。',['8×3','20＋4','6×4 甲','6×4 乙'],i=>{
    const a=[[5,3,3],[4,5,4],[5,3,2,4],[2,3,4]][i],n=[2,3,4,5].map(v=>a.filter(x=>x===v).length);
    const s=['(5＋3)×3','4×5＋4','(5＋3−2)×4','2×3×4'][i];
    return [ledger([['卡',2,3,4,5],['次',...n]],(x,y)=>x&&y?n[x-1]===1?mint:rose:null)+typed(118,138,s+'＝24'),
      '结果 24','用了 '+a.length+' 次','不同 '+new Set(a).size+' 张',i===2?'各一次':'漏牌或重复',
      s+'＝24。'+(i===2?'四张牌都只使用一次。':'需要同时满足每张使用一次，仍不符合。')];
  },'先 5＋3＝8，再 8−2＝6，最后 6×4＝24，四张牌各用一次。');
  inspect('math.explain-all-three-checks-for-a-completed-four-by-four-grid','只查行列会漏掉什么','切换一个反例的检查方向，最后与合格填法对照。',['查行','查列','查小宫','修正'],i=>{
    const a=rangeN(16).map(j=>1+(j%4+(i===3?[0,2,1,3][Math.floor(j/4)]:Math.floor(j/4)))%4);
    return [puzzle(a,j=>i===0&&j<4||i===1&&j%4===0?mint:i>=2&&j%4<2&&j<8?i===2&&a[j]===2?rose:sun:ice),
      '行列都通过','查 2×2 小宫',i===3?'1 到 4 齐全':i===2?'两个 2':'仍需检查',i===3?'通过':'未通过全检',
      ['每行都有 1 到 4 各一次。','每列也都没有重复。','左上角的小宫中 2 重复，单查行列会漏掉它。','交换中间两行后，每个小宫恰好有 1 到 4 各一个。'][i]];
  },'还需逐一检查每个两行两列的小宫。');
  move('math.meal-plan-check-multiple-given-constraints','不同百分数，各自乘哪一份','配菜固定 100 克，调节主食量。彩色段仅表示题设成分质量。',200,100,300,25,v=>{
    const x=v*.6;
    return [splitBar(26,39,x,28,[8,92],[teal,ice])+splitBar(26,89,60,28,[5,95],[orange,ice]),
      '主食 '+v+' g','8% 为 '+v*.08+' g','配菜含 5 g','合 '+(5+v*.08)+' g',
      '从主食算出 '+v*.08+' 克，从配菜算出 100×5%＝5 克。两份质量相加，不能直接加百分数。'];
  },'200×8%＋100×5%＝16＋5＝21 克。','g','主食质量');
  inspect('math.identify-exclusive-partners-from-complementary-attendance-records','每次恰有一人出席','逐列查看 3 次记录。列和固定为 1，空格只能填互补的数。',['第一次','第二次','第三次'],i=>{
    const n=[1,0,1][i];
    return [ledger([['会议',1,2,3],['小禾',1,0,1],['伙伴',0,1,0],['合计',1,1,1]],(x,y)=>y&&x===i+1?mint:null),
      '第 '+(i+1)+' 次','小禾 '+n,'伙伴 '+(1-n),'列和 1','本次小禾记 '+n+'，伙伴只能记 1−'+n+'＝'+(1-n)+'，每列都这样核对。'];
  },'三次记录逐列互补，所以伙伴为 0、1、0。');
  inspect('math.pep6b-finish-order','把两条冲线记录接起来','让两条先后关系共用同一个乙。箭头指向较晚冲线的人。',['甲在乙前','乙在丙前','合并'],i=>{
    return [r(3,j=>d(53+j*65,78,21,i<2&&j!==i&&j!==i+1?ice:tints[j])+txt(53+65*j,83,'甲乙丙'[j],33))+
      (i!==1?arrow([74,78],[97,78]):'')+(i!==0?arrow([139,78],[162,78]):''),'没有并列',i!==1?'甲早于乙':'待合并',i?'乙早于丙':'待合并',
      i===2?'丙第三':'一条记录',i===2?'甲在乙前，乙在丙前。三人次序唯一，丙是第三。':'单看一条记录还不能完整排列。'];
  },'冲线顺序是甲、乙、丙。丙第三名。');
  inspect('math.bnu-eight-upper-crossed-labels','“混合”的标签确定贴错了','查看不同内容能否与错标签相容。纸片数量只作示意。',['全红','全蓝','红蓝混合'],i=>{
    return [b(47,41,142,76,ice,7,ink,2)+r(8,j=>tile(56+j%4*32,50+29*Math.floor(j/4),29,26,'',i===0||i===2&&j%2?red:blue)),
      '标签 · 混合',i===2?'标签正确':'标签错误',i===2?'排除':'可以保留','可行 2 类',
      i===2?'如果里面是两色混合，标签反而正确，违反题设。':'只有一种颜色时，“混合”标签确实贴错。全红和全蓝各是一种可能。'];
  },'排除混合，只剩全红和全蓝两类。');
  inspect('math.bnu-eight-upper-reversible-cards','收到两位记录能锁定图形吗','点击记录。找出上排与它相连的全部图形。',['收到 01','收到 10'],i=>{
    const P=[i?153:58,116];
    return [r(3,j=>(!!j===!!i?arrow([58+j*60,63],P):''))+disk(17,[58,42],i?ice:sky)+
      polygon(regular(3,[118,44],22),i?mint:ice)+sq(162,26,32,i?mint:ice)+tile(P[0]-25,116,50,23,i?'10':'01',sun),
      i?'记录 10':'记录 01',i?'三角形':'圆形',i?'正方形':'没有其他','候选 '+(i+1)+' 种',
      i?'三角形和正方形的记录相同，仅凭 10 不能确定是哪一个。':'01 在这组规则中只对应圆形。'];
  },'收到 10 有三角形、正方形两种可能。',1);


  const scaleBeam=(tilt,draw)=>{
    const O=[118,77],A=[50,77-tilt],B=[186,77+tilt];
    return polygon([[95,134],O,[141,134]],mint,teal)+trace(A,B,ink)+mark(O,ochre,5)+
      [A,B].map(([x,y],i)=>l(x-30,y-4,x+30,y-4,blue,3)+draw(x,y-7,i)).join('');
  };
  const weighed=(m,spare,i)=>{
    const n=i===0?1:i===1?0:2,box=(j,x,y)=>r(j===2?spare:m,k=>d(x+(k-((j===2?spare:m)-1)/2)*14,y,6.5,j===n?gold:smoke,ink,.9));
    return scaleBeam([0,12,-12][i],(x,y,j)=>box(j,x,y-7))+box(2,118,28);
  };
  const weighNames=['平衡','左轻','右轻'];
  inspect('math.choose-balanced-three-way-weighing-when-one-piece-is-known-lighter','六块木块，哪两块留下','上方两个圆点表示未上秤的木块。改变称量结果，观察橙色候选。',weighNames,i=>{
    return [weighed(2,2,i),'各放 2 块',weighNames[i],i?'轻的一盘':'未上秤','还剩 2 块',
      i?'天平倾斜，唯一的轻块只能在较高的一盘里。':'等数对称时两边平衡，唯一轻块不可能在盘中，只能是未上秤的两块之一。'];
  },'平衡排除盘中 4 块，余未称的 2 块。');
  inspect('math.justify-worst-case-weighing-depth-by-the-most-demanding-result-branch','四名候选，最后一称够不够','第一次四对四。切换结果，看候选数量和最后一次秤的分支数。',weighNames,i=>{
    return [weighed(4,4,i),'首次 '+weighNames[i],i?'轻盘 4 个':'余下 4 个','再称仅 3 种','4＞3',
      '第一次'+weighNames[i]+'，'+(i?'较轻一盘有 4 个候选。':'未上秤的 4 个是候选。')+'最后一次最多产生左轻、平衡、右轻三种结果，至少有两个候选落入同一结果，不能保证分清。'];
  },'一次称量最多三个分支，不足以区分四个候选，不能保证两次找出。');
  inspect('math.one-light-balance-branch','天平外面还留了一枚','两边各放两枚，最上方一枚未上秤。切换结果看候选数。',weighNames,i=>{
    return [weighed(2,1,i),'共 5 枚',weighNames[i],i?'看高盘':'看盘外','候选 '+(i?2:1)+' 枚',
      i?'若不平衡，轻的一侧有两枚候选。':'平衡时盘中的四枚都正常，唯一较轻的只能是上方这一枚。'];
  },'5−2−2＝1，只有 1 枚仍可能较轻。');
  move('math.equal-quantity-replacement-weigh-in-parts','两包放一起，天平何时平衡','改变左盘大件质量，右盘固定 3 千克和 5 千克。倾斜只表示轻重。',6,3,12,1,v=>{
    return [scaleBeam(Math.sign(8-v)*12,(x,y,j)=>j?tile(x-32,y-30,30,30,3,sky)+tile(x,y-30,30,30,5,sun):tile(x-29,y-36,58,36,v,mint)),
      '大件 '+v+' kg','右盘 3＋5',v+rel(v,8)+'8',v===8?'平衡':v<8?'左轻':'左重',
      '两包共 3＋5＝8 千克。'+(v===8?'天平平衡，大件和两包一样重。':'左盘与右盘相差 '+abs(v-8)+' 千克。')];
  },'平衡时大件就是两包质量之和，为 8 千克。','kg','大件质量');
  const loadBoat=(amount,label)=>{
    const y=77+amount;
    return b(22,90,192,46,sky,2)+polygon([[33,y],[203,y],[175,y+36],[61,y+36]],mint,teal,2)+
      tile(77,y-29,82,28,label,sun)+l(40,y+13,196,y+13,orange,3)+l(22,90,214,90,blue,2.2,'4 2');
  };
  move('math.check-that-a-shared-displacement-mark-justifies-equal-replacement','让第二次吃水线对准标记','同一船、同样水面条件下漂稳。橙线是船身第一次标记，蓝虚线是现在的水面。',3,-4,4,1,v=>{
    return [loadBoat(4*v,'配重'),'相对第一次',v>0?'吃水更深':v<0?'吃水更浅':'标记重合','同船同条件',v?'需调整':'质量可比',
      '假设船身姿态相同。'+(v?'两线没有重合，不能只凭配重件数认定质量一样。':'标记与水面重合，相同排水量支持两次装载质量相等。')];
  },'核对同一船、同样水面条件和稳定状态下同一位置的吃水线是否重合。','格','吃水变化');
  move('math.match-groups-of-middle-objects-on-balances','两个小盒为一组来替换','大盒相当于六个小盒。每次把两个蓝盒换成五块绿色积木。',1,0,3,1,v=>{
    return [r(3,j=>r(j<v?5:2,k=>tile(39+k*(j<v?32:80),29+j*35,j<v?32:80,32,j<v?'块':'小盒',j<v?mint:sky))),
      '已换 '+v+' 组','余 '+(6-2*v)+' 个小盒','已有 '+5*v+' 块',v===3?'全部换完':'继续等量替换',
      '每行总质量相同。'+v+' 行换成 '+5*v+' 块积木，另外 '+(3-v)+' 行保持不变。'];
  },'6÷2＝3 组，3×5＝15 块积木。','组','替换');
  move('math.same-boat-extra-load','船上还有一只空筐','空筐固定 30 克。保持同一水线，改变石子质量，推算相应的玩具象质量。',200,100,300,25,v=>{
    return [loadBoat(0,'筐和石子'),'水线重合','空筐 30 g','石子 '+v+' g','玩具象 '+(30+v)+' g',
      '同船同条件，比较每组实验内的相同吃水线。玩具象与筐、石子的合计质量相同，为 '+(v+30)+' 克。'];
  },'空筐也在船上，要把 30 和 200 相加，玩具象质量为 230 克。','g','石子');
  const abacus=(digits,labels,active=0)=>{
    const n=digits.length,w=Math.min(57,177/n),x=118-w*n/2;
    return b(x,19,n*w,102,ice,4,ink,2)+l(x,56,x+n*w,56,ink,5)+digits.map((q,j)=>{
      const cx=x+w*(j+.5),col=j===active?gold:sky;
      const pill=y=>ellipse(cx,y,14,6,col,ink);
      return l(cx,20,cx,120,ink,2)+pill(q>=5?47:28)+r(4,k=>pill(k<q%5?65+k*12:77+k*12))+
        txt(cx,138,labels[j],45,ink,13);
    }).join('');
  };
  add('math.sh54-2b-read-one-abacus-rod','靠梁才计数','分别改变靠梁的上珠和下珠。靠梁的每颗上珠记 5，每颗下珠记 1。',[R('上珠',0,1,1),R('下珠',0,4,2)],(u,v)=>{
    return [board('算盘一档','上珠 '+5*u,'下珠 '+v,'合 '+(5*u+v),abacus([5*u+v],['个位']))+
      rail(0,u,0,1,174,45,90)+rail(1,v,0,4,174,217,95),
      '靠梁的珠子表示 '+u+'×5＋'+v+'＝'+(u*5+v)+'。','1 颗上珠和 2 颗下珠合计 5＋2＝7。'];
  });
  move('math.sh54-2b-read-adjacent-abacus-rods','十位一颗上珠表示多少','百位固定两颗下珠靠梁。改变十位数，观察上下珠和总数。',5,0,9,1,v=>{
    return [abacus([2,v,0],['百位','十位','个位'],1),'百位 200','十位 '+v*10,'个位 0','合 '+(200+10*v),
      '十位有 '+v+' 个十。百位的 2 表示 200，合计 '+(200+10*v)+'。'+(v===5?'十位上一颗上珠就表示 50。':'')];
  },'百、十、个位分别为 2、5、0，合起来是 250。','','十位数字');
  move('math.pair-small-collections-to-explain-the-alternation-of-odd-and-even','两颗纽扣配成一对','改变纽扣数量。每两颗放入同一列，看看最后一列有没有伙伴。',9,4,12,1,v=>{
    return [r(v,i=>{const x=36+31*Math.floor(i/2),y=54+i%2*48;return d(x,y,13,i===v-1&&v%2?gold:mint,ink,1.2)+d(x-4,y,2,ink)+d(x+4,y,2,ink)}),
      v+' 颗','每对 2 颗','配 '+Math.floor(v/2)+' 对','单出 '+v%2+' 颗',
      v+'＝2×'+Math.floor(v/2)+'＋'+v%2+'。'+(v%2?'有一颗没有伙伴。':'全部配成对。')];
  },'9＝2×4＋1，可以配成 4 对，还单出 1 颗。','颗','纽扣');
  move('math.pep1a-fruit-symbol','苹果卡下藏了几个','在三个蓝点后添上苹果，直到总数和七个位置正好对应。',2,0,6,1,v=>{
    return [r(7,j=>d(41+j*25,42,9,sky,blue,1))+r(3,j=>d(41+j*25,84,9,blue))+
      r(v,j=>at(116+j%4*25,84+35*Math.floor(j/4),d(0,0,9,red)+l(0,-7,3,-14,jade,2))),
      '3＋苹果＝7','试填 '+v,'合 '+(3+v),v===4?'正好':v<4?'还少 '+(4-v):'多 '+(v-4),
      '3＋'+v+'＝'+(3+v)+'。上面七个圆圈表示总数，下面还要补足 7−3 个。'];
  },'苹果卡代表 7−3＝4。','个','苹果');
  move('math.carry-symbol-value-across-equations','先找三角形，再试方框','由 △×6＝48 知每行有 8 个。改变行数，看总数何时达到 56。',6,3,9,1,v=>{
    return [arrangeDots(8*v,8,{marks:true}),'△＝48÷6＝8','□ 试 '+v,'共 '+8*v,'目标 56',
      v+' 行，每行 8 个，合计 '+v*8+'。'+(v===7?'达到第二个等式的总数，方框是 7。':'要换算行数，用总数 56 除以 8。')];
  },'△＝8，□＝56÷8＝7。','','方框');
  move('math.substitute-a-recovered-value-into-a-second-operation','用第一次求出的数翻倍','用三角形和 38 凑成 100。改变三角形，比较两份三角形的合计。',60,54,70,1,v=>{
    return [tile(25,37,1.35*v,28,'△',mint)+tile(25+1.35*v,37,1.35*38,28,'38',sun)+
      r(2,j=>tile(25+j*1.35*v,91,1.35*v,28,'△',mint))+dashed([160,23],[160,80]),
      '△＝'+v,'加 38 得 '+(38+v),'目标 100','两份 '+2*v,
      '先核实 '+v+'＋38'+rel(v+38,100)+'100。'+(v===62?'代入第二式得 62×2＝124。':'只有第一式成立时，才能代入第二式。')];
  },'100−38＝62，再算 62×2＝124。','','三角形');
  inspect('math.expand-linear-by-quadratic-by-distributing-two-term-rows','逐项配对，检查 2 的一行','橙色依次突出 2 参与的三个乘积。注意中间一项是负数。',['乘 x²','乘 −x','乘 3','合并看'],i=>{
    const a=['x³','−x²','3x','2x²','−2x','6'];
    return [multiplyGrid(['x',2],['x²','−x',3],a,i===3?[3,4,5]:[3+i]),'只看第二行','分配 2',i===3?'3 项齐全':a[3+i],'2x²−2x＋6',
      ['2 乘 x²，得 2x²。','把负号带入，2×(−x)＝−2x。','常数项 3 也要乘 2，得 6。','这一行的三项都来自 2 与第二括号逐项相乘。'][i]];
  },'2(x²−x＋3)＝2x²−2x＋6。');
  inspect('math.find-one-product-coefficient-by-matching-degree-pairs','寻找产生 x² 的两种配对','检查乘法表。只把指数和为 2 的格子收入系数和。',['第一行','第二行','合并'],i=>{
    return [multiplyGrid(['2x',3],['x²','−x',4],['2x³','−2x²','8x','3x²','−3x','12'],[[1],[3],[1,3]][i]),
      '二次项','2x × (−x)','3 × x²',['取 −2','取 3','系数 1'][i],
      ['第一行 2x×(−x) 贡献系数 −2。','第二行 3×x² 贡献系数 3。','所有二次项合并为 (−2＋3)x²＝x²。'][i]];
  },'x² 项系数为 −2＋3＝1。');
  move('math.prove-calendar-block-product-difference-from-row-and-column-steps','向右加二，向下加五','拖动左上起点 t。对照两条到右下的路线，起点只加一次。',5,0,12,1,v=>{
    return [tile(37,24,52,31,v,sky)+tile(144,24,52,31,v+2,ice)+tile(37,102,52,31,v+5,ice)+tile(144,102,52,31,v+7,mint)+
      arrow([92,40],[140,40])+arrow([63,58],[63,99])+arrow([92,118],[140,118])+arrow([170,58],[170,99]),
      '左上 '+v,'向右 ＋2','向下 ＋5','右下 '+(v+7),
      '从 '+v+' 出发，先加 2 再加 5 或先加 5 再加 2，都到 '+(v+7)+'，比起点多 7。'];
  },'右下为 t＋2＋5＝t＋7。','','起点 t');


  const superscript=n=>[...String(n)].map(j=>j==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+j]).join('');
  const powText=(q,n)=>q+superscript(n);
  const tens=(a,k)=>a+'×10'+superscript(k);
  const timesTen=(v,k)=>+((Number(v)*10**k).toPrecision(12));
  const powerCells=(q,a,z,cut=false)=>{
    const s=Math.min(32,188/(a+z)),x=118-s*(a+z)/2;
    return r(a+z,j=>tile(x+j*s,62,s,35,q,j<(cut?z:a)?sky:mint))+
      (cut?r(z,j=>l(x+s*j,58,x+s*j+s,103,orange,2.1)):'');
  };
  const powerProduct=(id,q)=>{
    move(id,'把 '+q+' 的两个幂展开','蓝色块是前一个幂的因数，绿色块是后一个幂的因数。改变后一个指数。',4,1,7,1,v=>{
      return [powerCells(q,3,v),'同底数 '+q,'前面 3 个','后面 '+v+' 个',powText(q,3+v),
        powText(q,3)+' 乘 '+powText(q,v)+'，就是 '+(3+v)+' 个 '+q+' 相乘。指数相加，底数保持不变。'];
    },'共 3＋4＝7 个 '+q+' 相乘，结果是 '+powText(q,7)+'。','','后一个指数');
  };
  powerProduct('math.same-base-product-error','a');
  powerProduct('math.multiply-powers-with-the-same-base-by-counting-factors','b');
  move('math.distance-powers-of-ten','每秒的距离乘以秒数','保持每秒 7×10³ 米。拖动时间的指数，观察一共补了几个零。',2,0,4,1,v=>{
    return [digitRow([...String(7*10**(3+v))],rangeN(v,4),67,23)+typed(118,116,'米 / 秒 × 秒 → 米'),
      '每秒 7000 m','共 '+10**v+' s','指数 3＋'+v,tens(7,3+v)+' m',
      '路程＝速度×时间。'+tens(7,3)+' 乘 '+powText('10',v)+' 得 '+tens(7,v+3)+' 米。'];
  },'7×10³×10²＝7×10⁵ 米。','','时间指数');
  move('math.normalize-power-bases-before-using-product-rule','先把 8 换成三个 2','蓝色两组分别是一个 8。改变后面额外乘上的 2 的个数。',5,1,7,1,v=>{
    return [powerCells('2',6,v)+l(24+564/(6+v),49,24+564/(6+v),110,ink,2),
      '8²＝2⁶',powText('2',v),'6＋'+v+'＝'+(6+v),powText('2',6+v),
      '8＝2³，8² 是两组三个 2，先得 2⁶。再并入 '+v+' 个 2，一共 '+(6+v)+' 个。'];
  },'8²·2⁵＝(2³)²·2⁵＝2¹¹。','','后一个指数');
  move('math.power-of-power-multiply-inner-and-outer-exponents','乘方把一组因数重复几次','每一行表示 c³。改变行数，数清所有的 c。',4,1,6,1,v=>{
    return [numberCards(3*v,3,{left:54,width:128,write:()=>'c',paint:j=>tints[Math.floor((j-1)/3)%2]}),
      '每行 3 个','共 '+v+' 行','3×'+v+'＝'+3*v,powText('c',3*v),
      '把 c³ 自乘 '+v+' 次，每组 3 个 c，共有 '+3*v+' 个 c 相乘。'];
  },'(c³)⁴＝c¹²，幂的乘方要将两个指数相乘。','','外层指数');
  inspect('math.power-of-product-apply-exponent-to-each-factor','负系数与每个因式都要平方','选择一列，将两个相同单项式的对应因式相乘。',['系数','字母 x','字母 y'],i=>{
    return [ledger([['系数','x 部分','y 部分'],['−3','x','y²'],['−3','x','y²'],['9','x²','y⁴']],(x,j)=>j&&x===i?sun:null),
      '两个相同因式',['(−3)²＝9','x²','(y²)²＝y⁴'][i],'合并','9x²y⁴',
      ['负数平方为正，(−3)×(−3)＝9。','两个因式中各有一个 x，所以有 x²。','两组各两个 y，指数 2×2＝4。'][i]];
  },'(−3xy²)²＝9x²y⁴，系数与各字母均须平方。');
  move('math.simplify-mixed-power-expression-from-innermost-structure','先算整组的幂，最后再乘 x','用每行 2、x、x 表示 2x²。末尾一个 x 单独画出。',3,1,4,1,v=>{
    return [r(v,j=>tile(32,25+j*28,32,26,'2',sun)+tile(65,25+j*28,32,26,'x',sky)+tile(98,25+j*28,32,26,'x',sky))+tile(159,60,34,34,'x',mint),
      '组数 '+v,'系数 '+2**v,'x 有 '+(2*v+1)+' 个',powText(2**v+'x',2*v+1),
      '系数为 2 的 '+v+' 次方，组内共 '+2*v+' 个 x，再乘外面的一个 x。'];
  },'先将 (2x²)³ 化为 8x⁶，再乘 x 得 8x⁷。','','组数');
  inspect('math.multiply-monomials-by-coefficients-and-matching-variable-bases','按系数、a、b 对齐单项式','切换列，观察系数相乘和同底数指数相加的区别。',['系数','字母 a','字母 b'],i=>{
    return [ledger([['系数','a','b'],['−3','a²','b'],[4,'a','b³'],['−12','a³','b⁴']],(x,y)=>y&&x===i?mint:null),
      '分别相乘',['−3 × 4','a² × a','b × b³'][i],['−12','a³','b⁴'][i],'−12a³b⁴',
      ['系数异号，相乘为 −12。','a 的指数按 2＋1 得到 3。','b 的指数按 1＋3 得到 4。'][i]];
  },'(−3a²b)·(4ab³)＝−12a³b⁴。');
  move('math.divide-same-base-powers-by-cancelling-repeated-factors','从七个 a 中约去几个','设 a 非零。改变除数的指数，每多一个 a 就能再约掉一个。',3,1,7,1,v=>{
    return [powerCells('a',7-v,v,true),'分子 a⁷','分母 '+powText('a',v),'余 '+(7-v)+' 个',v===7?'a⁰＝1':powText('a',7-v),
      '同底数幂相除，因 a≠0，可以约去 '+v+' 个公因数 a。指数相减得 '+(7-v)+'。'];
  },'a⁷÷a³＝a⁴，前提 a≠0。','','除数指数');
  move('math.interpret-negative-integer-exponents-as-reciprocals-of-nonzero-bases','负指数表示取倒数','把一个单位反复对半分。走到负三次方时，还剩最初的几分之一？',3,0,5,1,v=>{
    const n=2**v;
    return [r(n,j=>b(23+190*j/n,54,190/n,48,j===0?teal:ice,0,paper,.9)),'对半 '+v+' 次',
      powText('2',-v),'1 ÷ '+n,'＝'+fraction(1,n),
      '负指数表示相应正整数幂的倒数。现在把 1 分成 '+n+' 等份，涂一份是 '+fraction(1,n)+'。'];
  },'2⁻³＝1/2³＝1/8。','','对半次数');
  move('math.combine-integer-power-rules-with-signed-exponent-arithmetic','分母三个 a 能约掉多少','a≠0，把 a⁻³ 写为分母 a³。拖动分子中 a 的个数，看哪些因数留下。',5,1,7,1,v=>{
    const n=v-3;
    return [r(2,j=>r(j?3:v,k=>tile(27+26*k,34+55*j,26,31,'a',k<Math.min(3,v)?ice:mint)))+
      l(23,77,212,77,ink,1.8)+r(Math.min(3,v),j=>l(30+j*26,31,49+j*26,124,orange,2)),
      '分子 '+powText('a',v),'分母 a³','合并指数 '+n,n?powText('a',n):'1',
      '同底数幂相乘，指数 −3＋'+v+'＝'+n+'。'+(n<0?'余下的因数在分母。':n?'余下的因数在分子。':'分子分母恰好约完。')];
  },'a⁻³·a⁵＝a⁻³⁺⁵＝a²。','','正指数');
  move('math.apply-product-and-quotient-rules-for-nonzero-bases-with-common-negative-exponent','公共指数保留，先合并底数','把两项都写成倒数。分母中的每个 2 和一个 5 配对。',3,1,4,1,v=>{
    return [r(v,j=>tile(31+45*j,28,42,25,'2',sky)+tile(31+45*j,57,42,25,'5',sun)+tile(31+45*j,99,42,25,'10',mint)),
      '每对 2×5','共 '+v+' 对',powText('10',-v),fixed(10**(-v),v),
      '分母为 '+v+' 个 10 的乘积，因此原式等于 1/'+10**v+'。公共指数保持 −'+v+'。'];
  },'2⁻³·5⁻³＝(2×5)⁻³＝10⁻³。','','分母组数');
  move('math.convert-metric-scale-to-a-single-scientific-notation-unit','把纳米的数改为米','保持单位换算关系不变。改变两位数的纳米数，观察首位数字的位置。',45,10,95,5,v=>{
    const s=fixed(v/1e9,9);
    return [mathBoxes([...s].map((j,i)=>[j,i>=9?sun:ice]))+typed(118,124,'小数点后第 8 位'),
      v+' nm','乘 10⁻⁹','系数 '+v/10,tens(v/10,-8)+' m',
      v+' 纳米＝'+s+' 米。把 '+v+' 写成 '+v/10+'×10，指数变为 1−9＝−8。'];
  },'45 nm＝45×10⁻⁹ m＝4.5×10⁻⁸ m。','nm','长度');
  inspect('math.express-binary-storage-conversions-as-powers-of-two','沿两级换算表走到字节','每级都乘 2¹⁰。切换单位，观察同一大小的数值和指数。',['MiB','KiB','B'],i=>{
    return [ledger([['单位','幂','数值'],['MiB','2⁰',1],['KiB','2¹⁰',1024],['B','2²⁰',1048576]],(x,j)=>j===i+1?mint:null,{weights:[1,1,1.4]}),
      '已换 '+i+' 级','每级乘 1024','指数 '+10*i,powText('2',10*i),
      '1 MiB 经过 '+i+' 级换算是 '+1024**i+' '+['MiB','KiB','B'][i]+'，每一级使 2 的指数增加 10。'];
  },'1 MiB＝2¹⁰ KiB＝2¹⁰×2¹⁰ B＝2²⁰ B。');


  const decimalChips=(q,v,y=69)=>{
    const a=String(q),n=a.length,w=Math.min(28,184/n);
    return r(n,j=>tile(118+w*(j-n/2),y-17,w,34,a[j],a[j]==='.'?sun:j===v?mint:ice));
  };
  const powerSteps=(a,k,col=1)=>{
    const n=timesTen(a,k);
    return decimalChips(a,0,40)+arrow([118,61],[118,92])+decimalChips(n,col,114);
  };
  move('math.scientific-notation-normalized','同一个 580000，系数如何规范','改变 10 的指数，保持总数不变。检查系数是否至少为 1 且小于 10。',4,3,6,1,v=>{
    const n=580000/10**v;
    return [powerSteps(580000,-v),'系数 '+n,tens(n,v),'值 580000',v===5?'符合规范':n<1?'系数偏小':'系数偏大',
      '取指数 '+v+' 时需要系数 '+n+'。'+(v===5?'正好位于 1 到 10 之间。':'数值相等，但系数不在规范区间内。')];
  },'580000＝5.8×10⁵，且 1≤5.8＜10。','','指数');
  move('math.scientific-notation-approximation-precision-place','系数的十分位对应哪一位','保留系数 2.4 的写法，改变指数。绿色突出数字 4 所在的报告位。',3,1,5,1,v=>{
    const u=10**(v-1);
    return [decimalChips('2.4',2,42)+arrow([118,63],[118,91])+decimalChips(24*u,1,111),
      tens(2.4,v)+' m','0.1×'+10**v,'对应 '+u+' m',place(v-1),
      '系数中最后一位表示十分之一。乘 '+10**v+' 后每单位为 '+u+' 米，因此报告到'+place(v-1)+'。'];
  },'0.1×10³＝100，所以报告到百位。','','指数');
  move('math.recover-internal-zeros-when-expanding-scientific-notation','把 3.02 的小数点逐位右移','变动指数，观察原有的零和后来补的零。',4,0,5,1,v=>{
    const n=timesTen(3.02,v);
    return [powerSteps(3.02,v),tens(3.02,v),'右移 '+v+' 位','补零 '+Math.max(0,v-2)+' 个','结果 '+n,
      '3.02 乘 '+10**v+' 得 '+n+'。原来 3 与 2 之间的零必须保留。'];
  },'3.02×10⁴＝30200。','','指数');
  move('math.bnu-seven-upper-scale','让最高位成为唯一整数位','对 72000000 移动小数点。观察还原原数时乘上的十的幂。',5,0,8,1,v=>{
    const n=timesTen(72000000,-v);
    return [powerSteps(72000000,-v),'左移 '+v+' 位','系数 '+n,'还原乘 '+powText('10',v),v===7?'得到 7.2':'继续调整',
      '小数点左移 '+v+' 位得到 '+n+'。要还原为 72000000，就要再乘 10 的 '+v+' 次方。'];
  },'72000000＝7.2×10⁷，指数为 7。','','左移位数');
  move('math.bnu-seven-upper-speed','一个 4 后面接了几个零','从 4 次每秒开始，逐位乘十，找到 400000 对应的一级。',4,0,6,1,v=>{
    const n=4*10**v;
    return [digitRow([...String(n)],rangeN(v,1),62,25)+typed(118,114,'每秒 '+n+' 次'),
      '目标 400000','补 '+v+' 个零',tens(4,v),v===5?'恰好相等':v<5?'还少':'超出',
      '在 4 后面写 '+v+' 个零，数值等于 4×'+10**v+'，和目标相比'+(v===5?'相等。':v<5?'偏小。':'偏大。')];
  },'400000＝4×10⁵，指数为 5。','','指数');
  const compareBands=(a,z,names,unit)=>{
    const s=172/Math.max(a,z);
    return [a,z].map((v,j)=>b(31,42+j*57,s*v,21,j?teal:blue,3)+txt(115,35+j*57,names[j]+' · '+v+unit,183)).join('');
  };
  inspect('math.bnu-seven-upper-planet','星距要用同一单位档比较','切换数量级，观察两条星距带各表示多少单位。',['百万千米','千万千米'],i=>{
    const k=i?10:1;
    return [compareBands(23/k,9/k,['甲星','乙星'],i?' 千万千米':' 百万千米'),'相同数量级','甲 '+23/k,'乙 '+9/k,'甲更远',
      '甲距中心星 '+23/k+' 个单位，乙为 '+9/k+' 个单位。换算到相同数量级后直接比较。'];
  },'2.3×10⁷＝23×10⁶，大于 9×10⁶，所以甲星更远。');
  inspect('math.scientific-count-unit-rebase','米换纳米，两个指数怎么合','逐步完成米的规范化、单位换算与指数合并。',['改写米','换成纳米','合并指数'],i=>{
    return [mathBoxes([[4.2,sky],['10⁻²',mint],i?['10⁹',sun]:['米',ice]])+typed(118,123,['0.042 米','−2 和 9','42000000 纳米'][i]),
      '0.042 m','4.2×10⁻² m',i?'1 m＝10⁹ nm':'先改写',i===2?'4.2×10⁷ nm':'再换单位',
      ['把 0.042 变成 4.2，需要乘回 10⁻²。','每米有 10⁹ 纳米，长度数值再乘 10⁹。','−2＋9＝7，所以为 4.2×10⁷ 纳米。'][i]];
  },'0.042×10⁹＝4.2×10⁷ 纳米。');
  move('math.write-small-nonzero-numbers-in-normalized-scientific-notation','规范化一个小于 1 的正数','移动小数点，让 7 成为个位。还原小数时指数取负。',3,1,5,1,v=>{
    const n=timesTen(.00072,v);
    return [powerSteps(.00072,v),'右移 '+v+' 位','系数 '+n,'还原 '+powText('10',-v),v===4?'系数合规':'系数不合规',
      '右移 '+v+' 位得到 '+n+'。原数可写作 '+tens(n,-v)+'，'+(v===4?'系数 7.2 合规。':'但系数不符合要求。')];
  },'0.00072＝7.2×10⁻⁴，首位 7 在万分位上。','','右移位数');
  inspect('math.compare-small-scientific-notation-values-with-normalized-significands','系数小，原数也一定小吗','统一用同一个十的幂作单位，比较两条色带。',['10⁻⁵','10⁻⁴'],i=>{
    const n=i?0.88:8.8,q=i?1.2:12;
    return [compareBands(n,q,['第一项','第二项'],' 份'),'每份 '+(i?'10⁻⁴':'10⁻⁵'),'第一项 '+n,'第二项 '+q,'第二项大',
      '两数用同一单位表示，分别是 '+n+' 份与 '+q+' 份。不能只比较原系数 8.8 和 1.2。'];
  },'1.2×10⁻⁴＝12×10⁻⁵，大于 8.8×10⁻⁵。');
  inspect('math.compute-measurement-ratios-or-products-in-scientific-notation','乘积前面的 18 还要改吗','先计算系数和指数，再移动小数点。保持乘积不变。',['系数','指数','规范化'],i=>{
    return [flowCue('6×3','18','1.8','合并','÷10')+typed(118,126,i===2?'指数 −6 ＋ 1＝−5':'指数 −4 ＋ (−2)＝−6'),
      '两数相乘','系数 18',i?'18×10⁻⁶':'再合指数',i===2?'1.8×10⁻⁵':'系数待规范',
      ['系数相乘得 6×3＝18。','10 的幂的指数相加，−4＋(−2)＝−6。','18 改成 1.8，少掉的一个 10 需补到幂中，指数加 1。'][i]];
  },'先得 18×10⁻⁶，再规范为 1.8×10⁻⁵。');


  const scaledDivision=(a,z,v)=>{
    const x=timesTen(a,v),y=timesTen(z,v),q=fmt(a/z,4);
    return [ledger([['被除数','除数','商'],[a,z,q],[x,y,q]],(i,j)=>j?i===2?mint:j===2?sun:null:null),
      '同乘 '+10**v,x+'÷'+y,'＝'+q,'商不变',
      '同时将被除数和除数乘以 '+10**v+'，'+a+'÷'+z+'＝'+x+'÷'+y+'＝'+q+'。'];
  };
  inspect('math.pep5a-divisor-impact','同一根绳可以剪成几段','绳子始终长 6 米。切换每段长度，数出整段数。',['1.5 米','1 米','0.75 米','0.5 米'],i=>{
    const a=[1.5,1,.75,.5][i],n=6/a;
    return [r(n,j=>b(25+186*j/n,62,186/n,33,tints[j%2],2,ink,1))+typed(118,119,'总长 6 米'),
      '每段 '+a+' m','6 ÷ '+a,'整段 '+n,'无剩余','同样长的绳子，每段越短，段数越多。每段 '+a+' 米可得 '+n+' 段。'];
  },'四种分别剪出 4、6、8、12 段。每段 0.5 米得到最多。');
  move('math.pep5a-scale-contrast','同时扩大，商变几倍','逐步消除 0.72 和 0.08 的小数部分，核对每行的商。',1,0,2,1,v=>scaledDivision(.72,.08,v),
    '0.72÷0.08＝72÷8＝9，商仍为原来的 1 倍。','位','同移小数点');
  inspect('math.pep5a-below-one','商和一份的关系','蓝带是全部，绿带是一份的大小。先看能不能凑出一整份。',['2.4÷3','3.2÷3','4÷4','9÷6'],i=>{
    const [a,z]=[[2.4,3],[3.2,3],[4,4],[9,6]][i];
    return [compareBands(a,z,['全部','一份'],''),'被除数 '+a,'除数 '+z,'商 '+number(a/z),a/z<1?'不足 1 份':a===z?'正好 1 份':'超过 1 份',
      '正数相除，'+a+rel(a,z)+z+'，所以商'+rel(a,z)+'1。'];
  },'只有 2.4＜3，2.4÷3＝0.8，小于 1。');
  move('math.division-by-fraction-predict-result-relative-to-input','五个单位里有几份四分之一','把每个单位等分，改变每份大小，观察五个单位中的小份数。',4,1,6,1,v=>{
    return [r(5,j=>r(v,n=>b(27+37*j,28+n*100/v,33,100/v,tints[n%2],1,paper,1))),
      '共 5 个单位','每份 '+fraction(1,v),'每列 '+v+' 份','合计 '+5*v+' 份',
      '5 除以 '+fraction(1,v)+' 就是数出 5 中有多少份这样的数。每个单位分成 '+v+' 份，合 '+5*v+' 份。'];
  },'5÷(1/4)＝5×4＝20，比 5 大。','份','每列等分');
  inspect('math.bnu-three-upper-shift-divide','把 32 个百装进柜子','每格代表 100 枚印章。切换柜数，每行代表一柜。',['四柜','八柜'],i=>{
    const n=i?8:4,q=32/n;
    return [arrangeDots(32,q,{marks:true,square:true}),'共 3200 枚','平均分 '+n+' 柜','每柜 '+q+' 百',q*100+' 枚',
      '32 个百分成 '+n+' 份，得到每柜 '+q+' 个百，即 '+100*q+' 枚。'];
  },'3200÷8＝400，每柜 400 枚。',1);
  inspect('math.division-scale-both-integers-invariant','能不能只去掉一个零','切换要除以十的位置。比较新商与原商 8。',['只去前零','只去后零','同时去零'],i=>{
    const a=i===1?240:24,z=i===0?30:3;
    return [ledger([['总数','每份','份数'],[240,30,8],[a,z,a/z]],(x,y)=>y===2?x===2?(i===2?mint:rose):sun:null),
      '原商 8',a+'÷'+z,'新商 '+a/z,i===2?'商不变':'商已改变',
      i===2?'同时把两个数除以 10，原来 240 里有 8 个 30，现在 24 里有 8 个 3。':'只改变一个数会改变商。'];
  },'240÷30＝24÷3＝8。');
  move('math.jj4a-missing-factor','固定份数，让总数翻倍','八个格子代表八份，改变总量倍数，观察每份跟着怎样变。',2,1,4,1,v=>{
    return [numberCards(8,4,{write:()=>45*v,paint:j=>tints[(j-1)%2],height:80,top:39}),
      '总量 '+360*v,'仍分 8 份','每份 '+45*v,'除数乘 '+v,
      '原商 360÷45＝8。要保持 8 份，'+360*v+' 应除以 '+45*v+'。'];
  },'被除数变为 2 倍，除数也变为 2 倍，即 45×2＝90。','倍','总量倍数');
  move('math.jj4a-bn-key-pattern','总量固定，每份大小反向变化','把原来的 12 份继续均分，总量保持 3960。',2,1,3,1,v=>{
    return [r(12,j=>r(v,k=>b(26+(j%4)*47+k*44/v,28+35*Math.floor(j/4),44/v,31,tints[k],2,paper,1))),
      '总量 3960','分 '+12*v+' 份','每份 '+330/v,'原来的 '+fraction(1,v),
      '除数从 12 变成 '+12*v+'，商从 330 变成 '+330/v+'。用 '+12*v+'×'+330/v+'＝3960 验算。'];
  },'除数 24 是原来的两倍，商变成一半，330÷2＝165。','倍','份数倍数');
  move('math.compare-distance-to-integer','看谁离 2 更近','固定左边的 1.85，拖动右边的点。数轴上每小格表示 0.05。',2.1,2,2.25,.05,v=>{
    const a=axisLab(1.8,2.25,.05,{labels:[1.85,2,2.25]}),k=fmt(v-2);
    return [a.g+trace(a.point(1.85,62),a.point(2,62),blue,5)+trace(a.point(2,62),a.point(v,62),teal,5)+sliderPoint(a.point(v,62),a.s),
      '到 2 的距离','左 0.15','右 '+k,k===.15?'一样近':k<.15?'右边近':'左边近',
      '1.85 到 2 相差 0.15，'+v+' 到 2 相差 '+k+'。比较差的大小即可。'];
  },'0.10＜0.15，所以 2.1 离 2 更近。','','右点');
  move('math.bnu-five-lower-decimal-hundred','二十格计时盘换成小数','从上方开始，顺时针转动指针。每格占全圈的二十分之一。',7,0,20,1,v=>{
    return [disk()+r(20,j=>seg(orb(-90+18*j,43),orb(-90+18*j),j<v?teal:ink,2))+
      (v===20?disk(40,centre,mint):v?arcPath(centre,40,-90,-90+18*v,teal,1,true):'')+
      arrow(centre,orb(18*v-90,45),ochre)+dial(centre,orb(18*v-90,45),18),'已走 '+v+' 格',v+'/20','每格 0.05 圈','共 '+fixed(v/20,2)+' 圈',
      '把分母 20 化为 100，分子也乘 5，得 '+v*5+' 个百分之一圈。'];
  },'7/20＝35/100＝0.35。','格','已走');
  move('math.fraction-decimal-dual-ticks','五等分的数轴','把 0 到 1 平均分成 5 格。拖动点，比较格数、分数和小数。',3,0,5,1,v=>{
    return [annotatedAxis(v,0,5,n=>n/5),'每格 0.2','共 '+v+' 格',v+'/5','＝'+v/5,
      '每格为 1/5，也就是 0.2。走 '+v+' 格到达 '+v+'/5，计算 '+v+'÷5＝'+v/5+'。'];
  },'走到第三格末端，3/5＝0.6。','格','格数');
  move('math.fraction-sum-mixed-decimal-choose-exact-notation','分数换成百分格再相加','蓝色先涂 0.35。每次增加二十分之一，观察绿色格数。',3,0,13,1,v=>{
    return [hundredSheet(j=>j<35?blue:j<35+v*5?teal:ice),'先有 0.35','再加 '+v+'/20','绿色 '+5*v+' 格','合 '+fixed(.35+v/20,2),
      v+'/20＝'+fixed(v/20,2)+'，与 0.35 相加得 '+fixed(.35+v/20,2)+'。'];
  },'3/20＝0.15，0.35＋0.15＝0.50。','份','增加几个 1/20');
  move('math.bnu-four-lower-leading-nulls','把雨量图的一格再分十份','整条为原图一格，代表 0.2 毫米。拖动涂色边界。',3,0,10,1,v=>{
    return [r(10,j=>tile(28+18*j,51,18,49,'',j<v?teal:ice))+sliderPoint([28+18*v,76],18),
      '整格 0.2 mm','每份 0.02 mm','涂 '+v/10+' 格',fixed(v*.02,2)+' mm',
      '每份 0.2÷10＝0.02 毫米。涂 '+v+' 份，表示 '+fixed(.02*v,2)+' 毫米。'];
  },'0.2×0.3＝0.06 毫米，十分位要写 0。','份','涂色');
  move('math.decimal-multiply-scale','乘成整数之后如何还原','先把两个因数分别扩大 10 倍和 100 倍，再逐位还原积。',2,0,3,1,v=>{
    const n=840/10**v;
    return [powerSteps(840,-v),'24×35＝840','应除 1000','已除 '+10**v,'当前 '+n,
      '两个因数共把积放大 1000 倍。'+(v===3?'缩回 1000 倍得到 0.84。':'目前还需除以 '+10**(3-v)+'。')];
  },'24×35＝840，840÷1000＝0.84。','位','小数点左移');
  move('math.decimal-long-division-place-wise-by-integer','先看够不够每组一整升','四个容器表示四组，虚线是 1 升刻度。改变总量同时平均分。',2.6,2,5,.2,v=>{
    return [r(4,j=>b(29+46*j,28,39,100,ice,3,ink,1)+b(30+46*j,127-70*v/4,37,70*v/4,sky,1))+
      dashed([20,57],[209,57],ochre,2),'总共 '+v+' L','均分 4 组','每组 '+fmt(v/4)+' L','个位 '+Math.floor(v/4),
      v<4?'总量不足 4 升，各组分不到完整一升，个位写 0。':'总量够每组一整升，商的个位为 1。'];
  },'2.6÷4＝0.65，每组的整数部分为 0 升。','L','总量');
  move('math.decimal-divisor-scale-both-terms-equally','让除数 0.12 变成整数','同步移动两数的小数点。检查哪一步除数变成 12。',1,0,2,1,v=>scaledDivision(3.6,.12,v),
    '同时扩大到 100 倍，3.6÷0.12＝360÷12。','位','两数同移');
  inspect('math.round-decimal-quotient-for-purpose','均摊统计值和实际合计','比较精确平均数、直接截取和四舍五入到分，乘回四人检查。',['精确','截取','四舍五入'],i=>{
    const a=[2.135,2.13,2.14][i],n=fmt(a*4,3);
    return [decimalChips('2.135',4,50)+typed(118,118,'4 × '+a+'＝'+n),
      '均摊 '+a,'合计 '+n,n+rel(n,8.54)+'8.54',i===2?'按要求记录':'待舍入',
      ['精确平均数是 2.135 元。调查表要求保留到分。','截去千分位得到 2.13 元，忽略了 5 应进一的要求。','千分位为 5，百分位进一。记录值乘回去有 0.02 元差异，这是舍入造成的。'][i]];
  },'8.54÷4＝2.135，按四舍五入记录 2.14 元。统计均值不是逐人实际支付方案。');
  move('math.decimal-division-repeating-remainder-or-terminate','余数为零还要继续算吗','把 1 的小数位补零，逐步计算 1÷8。看每一步的余数。',3,1,4,1,v=>{
    const q=10**v,n=Math.floor(q/8),s=fixed(n/q,v);
    return [decimalChips(s,v+1,48)+typed(118,113,q+'＝8×'+n+'＋'+q%8),
      '写到第 '+v+' 位','商 '+s,'余 '+q%8+' 个单位',v<3?'尚未除尽':'已经除尽',
      '用 '+fixed(1/q,v)+' 作单位。'+(q%8?'还有余数，应继续向下一位除。':'余数已是零，继续补零不改变结果。')];
  },'1÷8＝0.125，算完千分位余数为零，可以停止。','位','商的小数位');
  move('math.check-a-truncated-decimal-quotient-by-rebuilding-the-original-total-and-reading-the-remainder-unit','发到十分之一升，不能超量','对照总量 8.30 升的竖线。改变每组发放量，保持三组等量。',2.7,2.4,2.9,.1,v=>{
    const n=fmt(3*v),q=fmt(8.3-n);
    return [r(3,j=>tile(26+21*v*j,55,21*v,43,v,tints[j]))+l(200.3,37,200.3,117,ink,2),
      '每组 '+v+' L','合计 '+n+' L',q>0?'剩 '+q+' L':'缺 '+(-q)+' L',v===2.7?'可发最大量':q<0?'已超过':'还能增加',
      q<0?'三组需要 '+n+' 升，超过原量。':'三组发出 '+n+' 升，余下 8.30−'+n+'＝'+fixed(q,2)+' 升。'];
  },'每组发 2.7 升，一共用 8.1 升，还剩 0.20 升。','L','每组');
  move('math.pep5a-extend-zero','把 0.08 移成 8','同时移动被除数的小数点。追踪 3.2 在每一级变成的数。',2,0,2,1,v=>scaledDivision(3.2,.08,v),
    '除数扩大 100 倍变成 8，被除数 3.2 也扩大 100 倍变成 320。','位','向右移');
  move('math.pep5a-operation-sense','每支笔是一个 1.8 元','增加或减少铅笔数量。观察总价为何是单价乘数量。',7,1,10,1,v=>{
    return [r(v,j=>at(35+j*18,52,b(-4,0,9,61,tints[j%2],1,ink,1)+polygon([[-4,0],[5,0],[.5,-15]],sun,ink,1))),
      '单价 1.8 元','买 '+v+' 支','1.8×'+v,'共 '+fmt(1.8*v)+' 元',
      '一共 '+v+' 份 1.8，'+v+' 个相同的单价相加，可以写成乘法。'];
  },'应列 1.8×7＝12.6 元。','支','数量');
  move('math.bnu-five-upper-tip-zeros','每次十五个千分之一升','每排是一条传感器记录，包含 15 个千分之一升。观察首位的零。',4,1,7,1,v=>{
    return [arrangeDots(15*v,15,{marks:true}),'每次 0.015 L','共 '+v+' 次',v*15+' 个千分之一',fixed(v*.015,3)+' L',
      '每次 0.015 升，'+v+' 次有 '+v*15+' 个千分之一升，写成 '+fixed(v*.015,3)+' 升。'];
  },'0.015×4＝0.060＝0.06 升。','次','记录');
  inspect('math.sh54-5a-factor-vs-one','正数乘什么会变小','蓝色为原来的 4.8，绿色为乘积。每组内部使用同一比例尺。',['乘 1','乘 2','乘 1.01','乘 0.97'],i=>{
    const q=[1,2,1.01,.97][i],n=fmt(q*4.8,3);
    return [compareBands(4.8,n,['原数','乘积'],''),'乘数 '+q,q+rel(q,1)+'1','积 '+n,n+rel(n,4.8)+'4.8',
      q===1?'乘 1 保持原数。':q>1?'乘数大于 1，原数为正，积变大。':'乘数是大于零且小于 1 的数，结果小于一整份。'];
  },'4.8×0.97＝4.656，小于 4.8。');
  inspect('math.sh54-5a-decimal-quotient-point','整数和十分之一分别平均分','将 36.8 拆成 36 个一和 8 个十分之一，依次平均分给四份。',['分整数','分零头','看商'],i=>{
    return [r(4,j=>tile(36,23+j*28,79,26,'9 个一',sky)+tile(118,23+j*28,88,26,i?'2 个 0.1':'待分',i?mint:ice)),
      '分成四份','36÷4＝9',i?'0.8÷4＝0.2':'还有 0.8',i===2?'商 9.2':'继续观察',
      ['每份已有 9 个一，9 要写在个位。','8 个十分之一分成四份，每份 2 个十分之一，2 写在十分位。','9 个一加 2 个十分之一，小数点写在 9 和 2 之间。'][i]];
  },'36.8÷4＝9.2，小数点在 9 和 2 之间。');
  move('math.decimal-product-via-fraction-units','两条涂色带的交叉区域','固定蓝色 7 列，改变黄色行数，交叉的绿色小格代表乘积。',3,0,10,1,v=>{
    return [hundredSheet(j=>j%10<7?j<10*v?teal:sky:j<10*v?sun:ice),'宽 0.7','高 '+v/10,'交叉 '+7*v+' 格','积 '+fixed(7*v/100,2),
      '共 7 列和 '+v+' 行相交，占 100 格中的 '+7*v+' 格，对应乘积 '+fixed(7*v/100,2)+'。'];
  },'7/10×3/10＝21/100＝0.21。','行','涂色行数');
  move('math.pep4b-inverse','追踪 0.058 中的 5','逐位把小数点右移，让 5 从百分位到个位。',1,0,3,1,v=>{
    return [powerSteps(.058,v),'右移 '+v+' 位','乘 '+10**v,'得到 '+timesTen(.058,v),['百分位','十分位','个位','十位'][v],
      '每右移一位，数值扩大为原来的 10 倍。当前是原来的 '+10**v+' 倍。'];
  },'小数点向右移两位，0.058×100＝5.8。','位','右移');
  move('math.pep4b-roundtrip','把 42.5 倒着缩回去','结果已知。改变逆向除数，再乘 100 核对能否回到 42.5。',2,0,3,1,v=>{
    const n=timesTen(42.5,-v);
    return [powerSteps(42.5,-v),'除以 '+10**v,'候选 '+n,'乘回 '+timesTen(n,2),v===2?'还原成功':'与目标不同',
      '用 '+n+' 乘 100 得到 '+timesTen(n,2)+'。'+(v===2?'符合题意。':'要回到 42.5，需让两步互为逆运算。')];
  },'原数为 42.5÷100＝0.425。','位','左移');


  move('math.compare-total-prices-across-an-all-units-quantity-discount-cliff','多一本却更便宜吗','拖动购买本数跨过 40。对比相邻几笔订单，查看哪一本开始整单变价。',40,38,44,1,v=>{
    const total=q=>fmt((q>40?2.8:3)*q);
    return [ledger([['本数','单价','总价'],...[v-1,v,v+1].map(q=>[q,q>40?2.8:3,total(q)])],(x,j)=>j===2?mint:null),
      v+' 本',v<=40?'按原价':'整单降价','每本 '+(v<=40?3:2.8),'共 '+total(v)+' 元',
      v<=40?'没有超过 40 本，全部按每本 3 元。':'超过 40 本后，全部 '+v+' 本都按每本 2.8 元结算。'];
  },'40 本共 120 元。41 本已超过门槛，41×2.8＝114.8 元。','本','购买');
  move('math.compare-a-number-with-its-double-by-cases','a 与 2a 谁更靠右','在数轴上移动 a，观察加倍后的位置。',-6,-6,6,1,v=>{
    const s=axisLab(-12,12,2,{labels:[-12,0,12]});
    return [s.g+s.stem(2*v,teal,36)+sliderPoint(s.point(v,64),s.s),'a＝'+v,'2a＝'+v*2,
      v+rel(v,v*2)+v*2,'较大值 '+Math.max(v,2*v),
      'a 的两倍在数轴上'+(v<0?'向左离零更远，所以 a 较大。':v?'向右离零更远，所以 2a 较大。':'也等于零，两个值相等。')];
  },'−6 在 −12 的右边，较大值为 −6。','','a');
  move('math.compare-two-variable-unit-yields-by-dividing-normalized-quantities','每平方米要除以哪一块面积','举例令 b＝60 克。改变甲区面积，乙区始终多 2 平方米。',4,1,8,1,v=>{
    return [r(v+2,j=>tile(25+18.6*j,88,18.6,31,'',j<v?mint:sun)+(j<v?tile(25+18.6*j,36,18.6,31,'',sky):'')),
      '每格 1 m²','乙 '+(v+2)+' m²','乙 180 g',number(180/(v+2))+' g/m²',
      '乙的种子总量 3b＝180 克。用乙区自己的总量除以乙的面积 '+(v+2)+' 平方米。'];
  },'单位面积产量＝乙区总产量÷乙区面积＝3b/(a＋2)。','m²','甲区面积');
  move('math.solve-two-type-counts-by-unit-difference-from-a-common-baseline','把小券逐张改成大奖券','一共有 11 张。橙色每张换 5 枚，蓝色每张换 2 枚。',3,0,11,1,v=>{
    const n=22+v*3;
    return [numberCards(11,4,{write:j=>j<=v?5:2,paint:j=>j<=v?sun:sky}),'大奖券 '+v+' 张',
      '小券 '+(11-v)+' 张','兑 '+n+' 枚',n===37?'恰好 37':n<37?'少 '+(37-n):'多 '+(n-37),
      '全是小券能换 22 枚。每改一张多 3 枚，现在为 22＋3×'+v+'＝'+n+' 枚。'];
  },'需要多换 37−22＝15 枚，15÷3＝5 张大奖券。','张','大奖券');
  move('math.check-integer-feasibility-in-a-two-type-total-with-endpoint-and-step','介于上下界之间就一定能达到吗','每行是一支笔。把三颗星改为七颗，寻找总数 29。',1,0,8,1,v=>{
    const n=24+4*v;
    return [r(8,j=>r(j<v?7:3,k=>star([45+k*23,29+14*j],6.7,k>2?gold:sky))),
      '每次多 4 颗','七星笔 '+v+' 支','共 '+n+' 颗',n<29?'低于 29':'超过 29',
      '总数 24＋4×'+v+'＝'+n+'。从 28 再加 4 就是 32，中间没有 29。'];
  },'29−24＝5，不是 4 的倍数，无法贴出 29 颗。','支','七星笔');
  const feet=(n,v,cols)=>pictogramGrid(n,cols,(x,y,s,j)=>at(x,y,b(-15,-13,30,26,j<v?mint:sky,5)+
    r(j<v?4:2,k=>d(-6+12*(k%2),-6+11*Math.floor(k/2),3.8,j<v?teal:blue)),s/35));
  move('math.derive-the-number-of-replacements-from-an-all-one-type-baseline','把鸡换成兔，脚数多多少','从全是鸡开始。每格一只动物，每点一只脚。保持动物总数不变。',0,0,12,1,v=>{
    return [feet(12,v,4),'共 12 只','鸡 '+(12-v)+' 只','兔 '+v+' 只','脚 '+(24+2*v)+' 只',
      '每换一只兔多 2 只脚。从 24 开始，换 '+v+' 只后是 '+(24+2*v)+' 只脚，'+(v===5?'达到目标。':'与 34 相差 '+abs(10-2*v)+' 只。')];
  },'增加 34−24＝10 只脚，需换 10÷2＝5 只兔。','只','换兔');
  inspect('math.account-for-both-gained-and-avoided-lost-points-in-a-score-swap','从扣分变成加分要走多远','从 −2 分出发，先撤销扣分，再增加 8 分。',['原来答错','消掉扣分','改为答对'],i=>{
    const a=axisLab(-2,8,1,{labels:[-2,0,8]}),z=[-2,0,8][i];
    return [a.g+(i?arrow(a.point(-2,59),a.point(0,59),blue):'')+(i===2?arrow(a.point(0,59),a.point(8,59)): '')+a.stem(z,orange,58),
      '原来 −2 分','现在 '+z+' 分','增加 '+(z+2)+' 分',i===2?'两段合计':'看下一步',
      ['起点是 −2 分，不是 0 分。','从 −2 到 0 已经多了 2 分。','从 0 到 8 又多 8 分，总增加 2＋8＝10 分。'][i]];
  },'8−(−2)＝10，增加 10 分。');
  move('math.start-from-a-mixed-trial-and-choose-which-kind-to-replace','换车不增加车的总数','初始有四辆四轮车。每格代表一辆车，每点代表一个轮子。',0,0,6,1,v=>{
    return [feet(10,v+4,5),'共 10 辆','两轮 '+(6-v)+' 辆','四轮 '+(4+v)+' 辆','共 '+(28+2*v)+' 轮',
      '把 '+v+' 辆两轮车换成四轮车，比原来多 '+2*v+' 个轮子。'+(v===2?'现在恰好 32 个。':'每次替换净增 2 个。')];
  },'要从 28 增加到 32，需要用两辆四轮车换掉两辆两轮车。','辆','替换');
  move('math.bnu-five-upper-ancient-count','二十首与五十二足各指什么','每格代表一个头。改变兔的只数，检查头和脚是不是同一个量。',6,0,20,1,v=>{
    return [feet(20,v,5),'鸡 '+(20-v)+' 只','兔 '+v+' 只','总头数 20','总脚数 '+(40+2*v),
      '每格只有一只动物，始终有二十个头。'+(v===6?'这时脚数也正好符合五十二足。':'改变动物组成后，脚数改变，头数仍是二十。')];
  },'二十首指二十个头，每只动物只有一个头，因此动物总数填 20 只。','只','兔数');
  move('math.impossible-leg-count','为什么脚数会跳过 21','点数代表脚数。逐只把鸡换成兔，找 20、21、22 三个记录。',3,0,7,1,v=>{
    const n=14+2*v;
    return [feet(7,v,4),'兔 '+v+' 只','脚 '+n+' 只','每次加 2','始终是偶数',
      '脚数 14＋2×'+v+'＝'+n+'，总是偶数。换三只得到 20，换四只就到了 22。'];
  },'21 是奇数，不能写成 14 加上若干个 2。','只','兔数');
  move('math.interpret-forest-size-in-ten-thousands','以万为单位怎样还原棵数','每次把数值乘十，观察从 125 到 125 万要添几个零。',3,0,4,1,v=>{
    const n=125*10**v;
    return [digitRow([...String(n)],rangeN(v,3),62,26)+typed(118,119,'1 万＝10000'),
      '125 个'+names[v],'乘 '+10**v,n+' 棵',v===4?'125 万棵':'还要再乘',
      '125 个'+names[v]+'合 '+n+' 棵。万表示一万个一，需要连续乘十 4 次。'];
  },'125×10000＝1250000 棵。','','乘十次数');
  inspect('math.jj4a-review-sort','哪一个问题沿画框走一圈','选择要观察的量。图中用示例画框区分件数、平均数和周长。',['装箱','平均画数','一圈绳长','三个班'],i=>{
    const T=boxPoints(47,37,142,82);
    return [i===2?border(T,orange,4.1)+border(boxPoints(57,47,122,62),teal,1.8):
      pictogramGrid(i===0?8:6,i===0?4:3,(x,y,s,j)=>b(x-17,y-14,34,28,i===3?tints[j%3]:ice,1,blue,3)),
      '关注对象',['框数','人均画数','边线总长','合计件数'][i],'单位看'+(i===2?'长度':'个数'),i===2?'属于周长':'不属于周长',
      i===2?'绳子正好沿外边界走一圈，需要求周长。':'当前关注的是件数，不涉及沿外沿量长度。'];
  },'沿框外沿围一圈要多少绳，问的就是周长。');
  move('math.bnu-four-upper-beat-repeat','按组计数，再乘遍数','只做数量统计。蓝色六组每组两个点，绿色四组每组三个点。',5,1,6,1,v=>{
    return [r(v,j=>r(10,k=>r(k<6?2:3,m=>d(25+k*19+m*5,31+j*18,2.2,k<6?blue:teal)))),
      '每行一遍','6×2＝12','4×3＝12','共 '+24*v+' 拍',
      '一遍共有 12＋12＝24 拍。重复 '+v+' 遍，共 24×'+v+'＝'+24*v+' 拍。'];
  },'(6×2＋4×3)×5＝120 拍。','遍','重复');
  inspect('math.pep1a-tell-ten','问合起来，还是问相差','切换问题。每个点代表一朵花，上排六朵红花，下排四朵黄花。',['红花','黄花','共几朵','相差'],i=>{
    return [r(6,j=>d(44+29*j,51,11,i===1||i===3&&j<4?ice:red))+r(4,j=>d(44+29*j,101,11,i===0||i===3?ice:gold)),
      '红 6，黄 4',['只看红花','只看黄花','两种合计','红花多'][i],['6','4','6＋4','6−4'][i],[6,4,10,2][i]+' 朵',
      ['红花数量已知。','黄花数量也已知。','求两种花共有几朵，要把两排数量相加。','差是多出来的两朵，要做减法。'][i]];
  },'6＋4＝10，回答的是两种花一共有几朵。');
  move('math.pep1b-choose-unit','谁折的和折了多少只','保持总数 16 只，改变蓝鸟只数。三名同学这个条件会用到吗？',9,0,16,1,v=>{
    return [pictogramGrid(16,4,(x,y,s,i)=>at(x,y,polygon([[-12,-5],[0,-2],[11,-10],[4,7],[-4,7]],i<v?blue:paper,ink,1))),
      '3 名同学','纸鸟 16 只','蓝 '+v+' 只','白 '+(16-v)+' 只',
      '求白鸟只数要用总数减蓝鸟数，即 16−'+v+'。3 表示人数，不能从纸鸟数里减去。'];
  },'要用 16 和 9，白鸟共有 16−9＝7 只。','只','蓝鸟');
  inspect('math.pep1b-order','船先离开，又返回','逐步查看湖边船数，每排至多十条。',['起初','划走','回来'],i=>{
    const n=[30,22,27][i];
    return [pictogramGrid(30,10,(x,y,s,j)=>at(x,y,polygon([[-8,-3],[8,-3],[4,4],[-4,4]],j>=n?ice:i===2&&j>=22?gold:teal,'none',0))),
      '原有 30 条',i?'划走 8 条':'尚未离开',i===2?'回来 5 条':'','湖边 '+n+' 条',
      ['湖边有三排，每排十条。','先划走 8 条，剩下 30−8＝22 条。','回来 5 条，要在 22 的基础上再加 5。'][i]];
  },'30−8＋5＝27 条。');
  move('math.two-step-intermediate-quantity','蓝灯笼先按倍数摆成排','红色固定一排六个。每添一排蓝色，就相当于再多一份红灯笼数。',3,1,5,1,v=>{
    return [r(v+1,j=>r(6,k=>ellipse(43+30*k,30+j*19,9,7.8,j?blue:red))),
      '红 6 个','蓝 '+v+' 倍','先求 '+6*v+' 个','合 '+(6*v+6)+' 个',
      '先由 6×'+v+' 求出蓝灯笼是 '+6*v+' 个，再把红灯笼 6 个加上。'];
  },'先算蓝灯笼 6×3＝18 个，才能求总数。','倍','蓝色数量');
  inspect('math.picture-story-math-information-panels','三格连环画中有什么信息','按原图顺序看原有、放进、封好。最后一格的篮子还能推算出球数吗？',['原有','又放进','封好'],i=>{
    return [r(3,j=>tap(0,j,b(22+65*j,36,60,86,j===i?sun:ice,4,smoke,1)))+
      r(5,j=>d(37+j%3*15,62+17*Math.floor(j/3),6,blue))+r(3,j=>d(102+j*15,68,6,teal))+
      b(162,61,40,26,mint,3,ink,1.7)+l(158,61,206,61,ink,2)+r(3,j=>txt(52+65*j,111,['原有','又放进','封好'][j],53,ink,12)),
      '依次读图','原有 5 个',i?'新放 3 个':'',i===2?'共 8 个':'继续看图',
      ['第一格提供起始球数。','第二格说明球数增加，要做加法。','封好后虽看不见球，仍可从前两格推出有 8 个。'][i]];
  },'封篮时里面共有几个球可以求出，5＋3＝8。');
  move('math.revise-a-math-comic-so-another-reader-can-recover-the-operation','借书袋中少了哪条记录','试填可能借出的本数。图中浅色是借出的，深色是书架上剩下的。',4,0,12,1,v=>{
    return [r(12,j=>b(28+j*15,49,13,64,j<12-v?teal:ice,2))+l(24,115,211,115,ink,3),
      '原有 12 本','假设借 '+v+' 本','还剩 '+(12-v)+' 本','借出数待确认',
      '若借 '+v+' 本，就剩 '+(12-v)+' 本。试填不同数量会得到不同的余数，需要在借出那一格标出实际本数。'];
  },'应补充实际借出的本数。原图无法唯一确定剩余本数。','本','假设借出');
  move('math.pep2b-missing-tie','21 元能买几条玩具鱼','试填每条价格。每个完整色块代表一条，空白表示余钱。',3,2,10,1,v=>{
    const n=Math.floor(21/v);
    return [b(25,54,189,48,ice,1)+r(n,j=>tile(25+9*j*v,54,9*v,48,v,tints[j%2])),
      '预算 21 元','每条 '+v+' 元','可买 '+n+' 条','剩 '+21%v+' 元',
      '单价若是 '+v+' 元，21÷'+v+' 商 '+n+' 余 '+21%v+'。原题缺少单价，因此条数没有唯一值。'];
  },'先问每条玩具鱼多少钱，再用 21 元除以单价。','元','试填单价');
  move('math.sh54-3a-compare-pooled-demand-and-capacity','三个班合并与车辆总容量','每辆车有 50 个乘客座位。前两班分别为 32、35 人，改变第三班人数。',36,29,39,1,v=>{
    const n=v+67;
    return [splitBar(28,40,1.7*n,28,[32,35,v],tints,[32,35,v])+splitBar(28,90,170,28,[50,50],[sky,mint],['50','50'])+
      dashed([198,25],[198,132],ink,1.8),'乘客 '+n+' 人','座位 100 个','相差 '+abs(n-100),n===100?'正好':n>100?'座位不足':'有空座',
      '32＋35＋'+v+'＝'+n+'。两车共 2×50＝100 个乘客座位，'+(n===100?'正好够。':n>100?'缺 '+(n-100)+' 个。':'余 '+(100-n)+' 个。')];
  },'乘客 103 人，座位 100 个，少 3 个座位。','人','第三班');
  move('math.choose-linked-conditions-before-division','每柜层数与桌子有什么关系','每个柜子都分成六层。改变柜子数，观察层数和桌子数的关系。',5,1,7,1,v=>{
    return [r(v,j=>r(6,i=>b(26+27*j,31+16*i,24,16,tints[i%2],1,ink,.9))),
      '柜子 '+v+' 个','每柜 6 层','共 '+6*v+' 层','仍有 12 张桌',
      '每个柜子有 6 层，'+v+' 个柜子就有 '+6*v+' 层。12 张桌子不参与计算。'];
  },'用柜数 5 和每柜层数 6，得 5×6＝30 层。','个','柜子');


  move('math.recover-a-baseline-period-average-from-a-combined-total-and-a-rate-change','前后三个月平均数不同','改变前三个月的月均用量，后面三个月始终每月平均少 20 张。每柱用该段月均数表示。',90,75,120,5,v=>{
    const n=v*6-60;
    return [bars([v,v,v,v-20,v-20,v-20],[1,2,3,4,5,6],{max:130,paint:i=>i<3?blue:teal,values:false}).g,
      '前段平均 '+v,'后段 '+(v-20),'合计 '+n,n===540?'恰好 540':'相差 '+abs(n-540),
      '三个月各按平均数计算。3×'+v+'＋3×'+(v-20)+'＝'+n+' 张。它们不必是每月实际用量。'];
  },'把后段每月少的 20 张补上，(540＋3×20)÷6＝100 张。','张','前段月均');
  move('math.bnu-seven-upper-stairs','集合到哪一层，共走多少层','每个圆点代表一人。改变集合楼层，沿箭头数出每组走过的层数。',2,1,3,1,v=>{
    const n=[3,1,2],counts=n.map((q,j)=>q*abs(j+1-v)),Y=j=>154-38*j;
    return [r(3,j=>tile(27,Y(j+1)-14,115,28,'',j+1===v?sun:ice)+txt(46,Y(j+1)+4,(j+1)+'F',33)+
      r(n[j],k=>d(75+21*k,Y(j+1),7,teal))+(j+1===v?'':arrow([156+j*21,Y(j+1)],[156+j*21,Y(v)]))),
      '集合 '+v+' 楼','一楼 '+counts[0],'二、三楼 '+counts[1]+'＋'+counts[2],'合 '+sum(counts)+' 层',
      '各楼人数分别乘要走的层数。'+counts.join('＋')+'＝'+sum(counts)+' 层。'];
  },'集合到二楼，一楼三人和三楼两人各走一层，共走 5 层。','楼','集合');
  move('math.compute-route-average-speed-with-time-weights-and-zero-speed-stops','用总时间计算全程平均速度','两段路程不变，第一段用 0.5 小时，改变第二段用时。对比距离和时间条。',1,.5,2,.25,v=>{
    const s=v+.5;
    return [splitBar(27,39,184,33,[80,120],[sky,mint],['80 km','120 km'])+
      splitBar(27,92,184,33,[.5,v],[sky,mint],['0.5 h',v+' h']),
      '全程 200 km','共 '+s+' h','平均速度',number(200/s)+' km/h',
      '全程平均速度为 200÷'+s+'，即 '+number(200/s)+' 千米每小时。'+(v===.5?'两段恰好等时。':'两段用时不同，不能直接把速度等权平均。')];
  },'总路程除以总用时，列 (80＋120)÷(0.5＋1)。','h','第二段用时');
  const shadowView=(angle,unit=false)=>{
    const H=42,O=[80,119],P=[80,77],Q=[80+42/tan(angle),119];
    return [l(24,119,217,119,ink,2)+trace(O,P,blue,4)+trace(O,Q,teal,5)+
      (unit?r(12,j=>l(80+10.5*j,119,80+10.5*j,j%4?126:131,ink,1.1)):'')+
      seg(polar(P,54,180+angle),Q,ochre,1.8,'4 2')+d(...polar(P,54,180+angle),9,gold)+squareMark([80,79],O,Q,7),
      number(1/tan(angle))];
  };
  inspect('math.infer-a-solstice-from-comparable-noon-shadow-records','同一根杆在不同季节的正午影长','示意北京当地正午，用近似的太阳高度角画图。杆高和地面保持不变。',['冬至','春分','夏至','秋分'],i=>{
    const angle=[27,50,73,50][i],[g,n]=shadowView(angle);
    return [g,'示例高度角',angle+'°','影长与杆高比',n,
      '图中太阳高度角越小，光线越倾斜，影子越长。'+(i?'与冬至的正午影长比较。':'北京冬至前后的正午太阳高度接近全年最低，正午杆影接近全年最长。')];
  },'应比较不同日期的当地正午，冬至前后查找接近全年最长的正午杆影。');
  move('math.pep3b-calendar-scale','多长时间能走完四季更替','从春季起沿环形日历逐月记录。每季按三个月示意。',3,1,12,1,v=>{
    return [r(12,j=>d(...orb(-75+j*30,48),10,j<v?shades[Math.floor(j/3)]:ice,smoke,.8))+
      txt(118,83,['春','夏','秋','冬'][Math.floor((v-1)/3)],37),'已记 '+v+' 月','一轮 12 个月','还差 '+(12-v)+' 月',v===12?'已满一年':'继续记录',
      '按每月一格，一年有十二格。'+(v===12?'一整年可以观察春夏秋冬的更替。':'记录尚未走完四季的一整个周期。')];
  },'要记录完整四季更替，合适的时间是一年。','个月','记录时长');
  move('math.gnomon-marker-ruler','找出土圭上量影长的位置','竖立的蓝杆为表，地面刻度为圭。改变光线角度，观察影子落在哪个方向。',42,24,72,6,v=>{
    const [g,n]=shadowView(v,true);
    return [g,'杆长固定','影长 '+n+' 倍','从杆脚起','沿地面读',
      '当前影长为杆高的 '+n+' 倍。从杆脚沿绿色影子量到影子末端。影长会随角度改变，需要读水平放置的圭。'];
  },'地面影长从杆脚起量，应看平放的圭。','°','光线对地角');
  inspect('math.pep2b-timer-check','总滴数相同，哪一壶更稳定','切换甲乙两壶。每根柱表示一分钟的滴数，横虚线对应平均值。',['甲壶','乙壶'],i=>{
    const a=i?[6,14]:[10,10],s=bars(a,['第 1 分','第 2 分'],{max:16});
    return [s.g+dashed([49,s.Y(10)],[216,s.Y(10)],orange,2),'共 20 滴','平均 10 滴','相差 '+(a[1]-a[0])+' 滴',i?'相差 8 滴':'两次相同',
      i?'先 6 滴后 14 滴，总量与甲一样，逐分钟的变化却更大。':'两次都是 10 滴，按这两分钟记录，甲壶更稳。'];
  },'甲两次之差为 0，乙为 8，所以甲更稳。');
  const stackSheets=(n,col=sky)=>r(n,j=>polygon([[49,127-9*j],[153,127-9*j],[185,115-9*j],[81,115-9*j]],col,ink,.95));
  move('math.bnu-two-lower-stack-ratio','一百张一叠，数厚度','每叠 100 张，图中每层代表 1 厘米。拖动增加纸张。',600,100,1000,100,v=>{
    return [stackSheets(v/100),'共 '+v+' 张','每 100 张 1 cm','合 '+v/100+' 叠','约 '+v/100+' cm',
      '把 '+v+' 张分成 '+v/100+' 个一百张。按每叠 1 厘米估计，厚约 '+v/100+' 厘米。'];
  },'600÷100＝6 叠，共约 6 厘米。','张','纸张');
  const truckCrates=(v,m)=>pictogramGrid(v,3,(x,y,s)=>at(x,y,b(-21,-14,34,23,sky,2,ink,1.2)+
    b(13,-6,10,15,mint,2,ink,1)+d(-11,12,4,ink)+d(15,12,4,ink)+txt(-4,2,m,30,ink,13),s/52));
  move('math.pep3b-unit-load','六辆车每辆分几箱','每辆车显示相同箱数。拖动每辆箱数，使六车合计正好 42 箱。',6,3,10,1,v=>{
    return [truckCrates(6,v),'每车 '+v+' 箱','共运 '+6*v+' 箱','目标 42 箱',v===7?'正好':'相差 '+abs(42-6*v)+' 箱',
      '六辆车装得一样多，6×'+v+'＝'+6*v+'。'+(v===7?'刚好用完 42 箱。':'可用总数除以车数找每车数量。')];
  },'42÷6＝7，每辆车装 7 箱。','箱','每辆');
  inspect('math.scale-between-unmatched-groups','哪一批正好是两个四件组','一列表示一件背心，每件五粒扣。按四件一组着色。',['8 件','6 件','10 件'],i=>{
    const n=[8,6,10][i];
    return [arrangeDots(5*n,n,{colours:j=>shades[Math.floor((j%n)/4)]}),'每件 5 粒',n+'÷4＝'+n/4,'共 '+5*n+' 粒',i?'不是两组':'恰好两组',
      '这批有 '+n+' 件，相当于 '+n/4+' 个四件组。'+(i?'不能直接用 20 粒两遍。':'正好可以算 20＋20。')];
  },'8 件是 4 件的 2 倍，恰好用两遍 20 粒。');
  move('math.scale-a-fleet-output-through-one-vehicle-in-the-same-time','先求一辆车运几箱','已知 4 辆车一天运 96 箱。保持每辆一天 24 箱，改变车辆数。',7,1,9,1,v=>{
    return [truckCrates(v,24),'96÷4＝24','车辆 '+v+' 辆','24×'+v,'共运 '+24*v+' 箱',
      '先求每车每天 24 箱，再乘实际车辆数 '+v+'，得到 '+24*v+' 箱。'];
  },'96÷4×7＝168 箱。','辆','车辆');
  move('math.extend-fixed-rate-table','单价相同，补全总价表','改变数量，比较多买或少买一本的总价。',6,2,9,1,v=>{
    return [ledger([['本数','单价','总价'],...[v-1,v,v+1].map(a=>[a,22,a*22])],(x,j)=>j===2?mint:null),
      '每本 22 元','买 '+v+' 本','22×'+v,'共 '+v*22+' 元',
      '每增加一本，价格增加 22 元。'+v+' 本共有 '+v+' 个 22 元。'];
  },'22×6＝132 元。','本','数量');
  move('math.estimate-large-stack-by-block-thickness','九毫米的一叠，十叠有多厚','每叠有 100 张同样的纸，图中每层代表约 9 毫米。',10,1,10,1,v=>{
    return [stackSheets(v,mint),'共 '+v+' 叠',100*v+' 张','每叠 9 mm','约 '+9*v+' mm',
      '将 '+100*v+' 张按每 100 张分组，有 '+v+' 叠。估计厚度为 '+v+'×9＝'+9*v+' 毫米。'];
  },'1000÷100＝10，合约 9×10＝90 毫米。','叠','纸叠');
  move('math.pep4a-stack','一万张需要多少个百','每个小方格代表一摞 100 张，厚 1 厘米。逐行将方格填满。',10000,1000,10000,1000,v=>{
    return [hundredSheet(j=>j<v/100?teal:ice),'共 '+v+' 张','每摞 100 张','合 '+v/100+' 摞','厚 '+v/100+' cm',
      '每行十摞，共 '+v/1000+' 行。'+v+'÷100＝'+v/100+' 摞，厚 '+v/100+' 厘米。'];
  },'10000 张为 100 摞，厚度为 100 厘米。','张','纸张');
  move('math.jj4a-bn-hundred-million','一亿里有多少个一百万','每格代表 100 万张，叠起约 85 米。拖动数量直到达到一亿张。',100,10,100,10,v=>{
    return [hundredSheet(j=>j<v?blue:ice),'共 '+v+' 格',v===100?'1 亿张':v*100+' 万张','85 × '+v,'约 '+85*v+' 米',
      '有 '+v+' 个 100 万张，就有 '+v+' 份 85 米，合计约 '+85*v+' 米。'];
  },'1 亿÷100 万＝100，85×100＝8500 米。','格','百万张数');
  move('math.bnu-four-lower-water-lot','每盆八个百分之一升','每格一盆。每行十盆可节约 0.8 升，观察合计。',100,10,100,10,v=>{
    return [hundredSheet(j=>j<v?j%20<10?teal:grass:ice),'每盆 0.08 L','共 '+v+' 盆','0.08×'+v,'共 '+fmt(.08*v)+' L',
      v+' 盆有 '+v+' 份 0.08 升。每十盆合 0.8 升，'+v/10+' 行合 '+fmt(v*.08)+' 升。'];
  },'0.08×100＝8 升。','盆','数量');
  move('math.convert-amounts-by-checking-which-currency-and-batch-size-a-rate-quotes','250 中有几份 100','按题中课堂换算表，每一格是 50 单位甲币，相当于 2.40 元。',250,50,400,50,v=>{
    return [r(v/50,j=>tile(25+j%4*47,43+37*Math.floor(j/4),46,34,'2.4',tints[Math.floor(j/2)%2])),
      v+' 单位','是 '+v/100+' 倍','每百 4.80 元',fixed(v*.048,2)+' 元',
      '把 '+v+' 单位与 100 单位比较，金额也乘 '+v/100+'，得到 '+fixed(v*.048,2)+' 元。'];
  },'250÷100＝2.5，4.80×2.5＝12.00 元。','单位','甲币数量');
  move('math.stop-idle-flow','每半分钟可少流多少水','模拟流量固定每分钟 3.5 升。每个小格代表半分钟。',2,0,4,.5,v=>{
    return [r(8,j=>tile(27+46*(j%4),41+38*Math.floor(j/4),45,35,j<v*2?'1.75':'',j<v*2?sky:ice)),
      '每分钟 3.5 L','关水 '+v+' 分钟','共 '+2*v+' 格','省 '+3.5*v+' L',
      '每半分钟相当于 1.75 升，关水 '+v+' 分钟共省 '+3.5*v+' 升。'];
  },'3.5×2＝7 升。','分钟','关水时长');
  move('math.meal-mass-and-nutrient-percentage-denominator','把表中的一百克换成实际份量','仅按练习数据计算。上方色条是 100 克，绿色段代表其中 8 克。',50,25,125,25,v=>{
    return [splitBar(27,38,145,29,[8,92],[teal,ice])+splitBar(27,91,1.45*v,29,[8,92],[teal,ice]),
      '食品 '+v+' g','标准份的 '+fraction(v,100),'蛋白质',v*.08+' g',
      '份量是标准的 '+fraction(v,100)+'，成分质量也乘相同倍数，得到 '+v*.08+' 克。'];
  },'50 克是一半，8×1/2＝4 克。','g','表中份量');
  move('math.check-file-fit-and-estimate-remaining-copy-time-from-reported-progress','文件放得下，要看剩余量','蓝色是已用量，绿色是可用量。改变底部文件条，比较它与两块盘的空余长度。',2,1,3,.2,v=>{
    return [splitBar(27,25,120,29,[6.8,1.2],[sky,mint],['甲',''])+splitBar(27,64,180,29,[9.6,2.4],[sky,mint],['乙',''])+
      b(27,109,15*v,20,sun,1,ochre,1)+sliderPoint([27+15*v,118],15),
      '文件 '+v+' GB','甲余 1.2 GB','乙余 2.4 GB',v<=1.2?'两盘都够':v<=2.4?'只有乙够':'都不够',
      '甲有 8−6.8＝1.2 GB 可用。乙有 12×20%＝2.4 GB 可用。将 '+v+' GB 分别与这两个量比较。'];
  },'1.2＜2＜2.4，只有乙能存下该文件。','GB','文件大小');
  move('math.pep6b-lighting-days','把预算分成每天的用量','每格代表一天的 6 千瓦时。观察已用量什么时候刚好等于预算。',12,0,20,1,v=>{
    return [numberCards(20,5,{paint:j=>j<=v?mint:ice,write:()=>6}),'预算 120','已用 '+6*v,'剩 '+(120-6*v),'已过 '+v+' 天',
      '每天消耗 6 千瓦时，用 '+v+' 天共 '+6*v+' 千瓦时，还可以用 '+(20-v)+' 天。'];
  },'120÷6＝20，预算可用 20 天。','天','已用');
  move('math.pep6b-remaining-paper','从每天用量还原总数','日历上每个使用日消耗 24 张。改变天数，统计总张数。',15,1,15,1,v=>{
    return [numberCards(15,5,{paint:j=>j<=v?sky:ice,write:j=>j<=v?24:'·'}),
      '每天 24 张','共 '+v+' 天','24 × '+v,'共 '+24*v+' 张',
      '总张数等于每日张数乘天数，'+v+' 个 24 合计 '+v*24+' 张。'];
  },'24×15＝360 张。','天','天数');
  move('math.serving-order-reversal','先换成实际质量，再比较两份','甲每 100 克含 10 克，乙每 100 克含 6 克。乙固定取 100 克。',50,20,120,10,v=>{
    const a=v/10;
    return [compareBands(a,6,['甲','乙'],' 克'),'甲取 '+v+' 克','甲含 '+a+' 克','乙含 6 克',a===6?'一样多':(a<6?'乙':'甲')+'多 '+abs(6-a)+' 克',
      '按模拟表，甲是标准份的 '+v/100+'，含 '+a+' 克蛋白质。乙按一整份计算，含 6 克。'];
  },'甲为 10×0.5＝5 克，乙为 6 克，乙多 1 克。','克','甲取');
  move('math.aggregate-meal-log-by-category-and-measured-portion','杯子不同，先各自换算毫升','蓝色每杯 150 毫升，绿色一杯 200 毫升。图中容器同宽。',2,0,4,1,v=>{
    return [r(v+1,j=>b(31+j*36,35,30,88,ice,3,ink,1)+b(32+j*36,122-(j===v?80:60),28,j===v?80:60,j===v?mint:sky,2)),
      '甲 '+v+' 杯','甲 '+150*v+' mL','乙 200 mL','合 '+(200+150*v)+' mL',
      '先把甲换为 '+v+'×150＝'+v*150+' 毫升，再加乙的 200 毫升。'];
  },'2×150＋200＝500 毫升。','杯','甲杯数');
  move('math.carbon-footprint-convert-activity-with-matching-factor-units','用电量与每单位因子','按练习给定因子换算。每个蓝色格代表 10 千瓦时，绿色格表示对应的估算量。',60,10,100,10,v=>{
    return [r(v/10,j=>tile(27+18*j,41,18,32,10,sky,ink,11)+tile(27+18*j,88,18,32,5,mint)),
      '用电 '+v+' kWh','每单位 0.5 kg','估算 '+v*.5+' kg','二氧化碳当量',
      '每 10 千瓦时按题设折算为 5 千克二氧化碳当量，'+v+' 千瓦时对应 '+v*.5+' 千克二氧化碳当量。'];
  },'按题设 60×0.5＝30 千克二氧化碳当量。','kWh','用电量');
  inspect('math.combine-field-production-by-multiplying-each-area-by-its-own-yield-rate','一公顷一格，哪几格乘 a','分别选甲田和乙田，再看合计。颜色表示本次计入的田地。',['看甲田','看乙田','看合计'],i=>{
    return [numberCards(10,5,{paint:j=>j<=4?i===1?ice:sky:i===0?ice:mint,write:j=>j<=4?'a':'b',top:39,height:78}),
      '每格 1 公顷','甲 4 格','乙 6 格',['4a','6b','4a＋6b'][i],
      ['甲田四公顷，产量为 4a 千克。','乙田六公顷，产量为 6b 千克。','两块田的总产量要把 4a 与 6b 相加。'][i]];
  },'甲 4a，乙 6b，合计 4a＋6b 千克。');
  move('math.rescale-beat-axis-to-seconds-with-a-specified-tempo','从起点刻度到终点经过几格','用静态时间轴观察每分钟 120 个等长单位。开始在第 2 格末，拖动结束刻度。',5,2,8,1,v=>{
    return [r(8,j=>tile(26+j*23,53,23,38,j+1,j>=2&&j<v?mint:ice))+l(72,40,72,105,ink,2.3)+sliderPoint([26+v*23,94],23),
      '每拍 0.5 秒','从 2 到 '+v,'经过 '+(v-2)+' 拍','时长 '+(v-2)*.5+' 秒',
      '每单位为 60÷120＝0.5 秒。两个时刻之间经过 '+v+'−2＝'+(v-2)+' 个单位，共 '+(v-2)*.5+' 秒。'];
  },'累计第 2 拍末到第 5 拍末经过 3 拍，3×0.5＝1.5 秒。','','结束刻度');


  const orderCards=(names,keys,order,j)=>ledger([['顺位','对象','比较'],...order.map((k,i)=>[i+1,names[k],keys[k]])],(x,y)=>y===j+1?mint:null);
  inspect('math.bnu-three-lower-alphabet-run','按首字的音序重排四本书','先看原来的排列，再只比较大写字母。观察排在第一位的书。',['原顺序','音序'],i=>{
    return [orderCards(['春风','白云','山谷','月光'],['C','B','S','Y'],i?[1,0,2,3]:[0,1,2,3],0),
      '首字音序',i?'B C S Y':'C B S Y','B 在 C 之前',i?'首本白云':'尚未排好',
      i?'比较首字音序，B 早于 C、S、Y，所以白云在最前。':'当前春风摆在前面。查看字母表，B 应放在 C 前。'];
  },'白云的首字音序 B 最早，排第一。');
  inspect('math.bnu-three-lower-alpha-break','首字母相同，比较第二位','切换要查看的字母位置。蓝色表示四张书签的待比较字母。',['看首位','看次位'],i=>{
    const a=['bao','bei','bi','bu'];
    return [r(4,j=>r(a[j].length,k=>tile(73+30*k,22+j*28,30,26,a[j][k],i===k?sky:ice))),
      '按位比较',i?'a e i u':'b b b b',i?'a 最早':'仍相同',i?'bao 最前':'再看后一位',
      i?'第二位依次是 a、e、i、u，其中 a 在字母表里最靠前。':'四个拼音全都以 b 开头，第一位不能区分先后。'];
  },'比较第二个字母，a 最前，故选 bao。');
  move('math.bnu-three-lower-book-insert','将 K 插在相邻两字母之间','横向拖动 K。比较当前位置两侧的字母能否保持从小到大的音序。',2,1,5,1,v=>{
    const a=['B','F','L','M'];a.splice(v-1,0,'K');
    return [mathBoxes(a.map(s=>[s,s==='K'?sun:sky]),62,185)+sliderPoint([44+37*(v-1),108],37),
      'K 在第 '+v+' 张','左 '+(a[v-2]||'无'),'右 '+(a[v]||'无'),v===3?'顺序正确':v<3?'应右移':'应左移',
      v===3?'F 在 K 之前，L 在 K 之后，顺序完全符合。':'按 B、F、K、L、M 的音序找 K 两侧的字母。'];
  },'K 在 F 后面、L 前面，排第三。','','位置');
  move('math.ratio-allocation','把红棋和白棋按 2 比 3 排列','每行是一份。调节每份棋子数，让五份加起来有 30 枚。',4,1,8,1,v=>{
    return [arrangeDots(v*5,v,{colours:(i,j)=>j<2?red:smoke,marks:true,dotSize:7}),
      '每份 '+v+' 枚','红 '+2*v+' 枚','白 '+3*v+' 枚','共 '+v*5+' 枚',
      '红占两份，白占三份。总数是 '+v*5+'，'+(v===6?'恰为 30，红棋有 12 枚。':'需要让每份等于 30÷5。')];
  },'先求 30÷(2＋3)＝6，红棋占 2 份，共 12 枚。','枚','每份');
  move('math.ratio-total-vs-difference-recover-unit','相差的八人对应几份','甲排成五份，乙排成三份。改变每份人数，橙色是多出来的部分。',3,1,8,1,v=>{
    return [r(5,j=>tile(28+36*j,39,36,29,v,j<3?sky:sun))+r(3,j=>tile(28+36*j,91,36,29,v,sky)),
      '甲 '+5*v+' 人','乙 '+3*v+' 人','相差 '+2*v+' 人',v===4?'差恰为 8':'差为 2 份',
      '多出的两份共 '+2*v+' 人。已知多 8 人，就用 8 除以 2 求每份人数。'];
  },'份数相差 5−3＝2，每份 8÷2＝4 人。','人','每份');
  move('math.ratio-batch-limiting-material-and-feasible-scale','两种纸都要够才能成套','一套用 3 张蓝纸和 5 张白纸。每行一套，缺少的纸用粉色表示。',5,1,7,1,v=>{
    return [r(v,j=>r(8,k=>b(48+k*18,22+j*16,16,14,k<3?j<6?sky:rose:j<5?ice:rose,1,ink,.7))),
      '做 '+v+' 套','蓝用 '+3*v+'/18','白用 '+5*v+'/25',v<=5?'两种都够':'材料不足',
      v<5?'两种材料都还有余量。':v===5?'白纸刚好用完，蓝纸剩 3 张，不能再做完整的一套。':'白纸至少缺 '+(5*v-25)+' 张。'];
  },'蓝纸够 6 套，白纸只够 5 套，至多完成 5 套。','套','试做');
  move('math.bnu-six-upper-meal-total','500 克中每个百分格是多少','把模型的 500 克平均分成 100 格，拖动蔬菜所占百分数。',36,0,100,2,v=>{
    return [hundredSheet(j=>j<v?teal:ice),'每格 5 克','占 '+v+'%','共 '+v+' 格','蔬菜 '+5*v+' 克',
      '每个百分之一代表 5 克，'+v+' 个百分之一合 '+v*5+' 克。'];
  },'500×36%＝180 克。','%','蔬菜占比');
  move('math.reserve-then-ratio','先留合作用纸，再按比分','全班共 60 张，先扣掉橙色部分；剩下五份中，甲取蓝色两份。',10,0,30,5,v=>{
    const n=(60-v)/5;
    return [splitBar(27,53,185,42,[v,n,n,n,n,n],[sun,sky,sky,mint,mint,mint],['留',n,n,n,n,n]),
      '先留 '+v+' 张','剩 '+(60-v)+' 张','每份 '+n+' 张','甲 '+n*2+' 张',
      '按比划分的总量是 '+(60-v)+' 张。甲分 '+n+'×2＝'+n*2+' 张，乙分 '+n*3+' 张。'];
  },'(60−10)÷(2＋3)×2＝20 张。','张','先留');
  inspect('math.separate-fixed-and-share','出库按原数的三分之一','先把 60 箱等分成三组，移出一组后再加入 12 箱。',['原有','发出','入库'],i=>{
    return [r(3,j=>tile(28+j*60,47,60,42,i&&j===2?'移走':20,i&&j===2?ice:sky))+
      (i===2?tile(148,98,36,30,12,mint):''),'原有 60 箱',i?'发出 20 箱':'三组各 20',i===2?'收到 12 箱':'','现有 '+[60,40,52][i]+' 箱',
      ['三分之一以原有 60 箱为基数。','去掉 20 箱，仓库还有 40 箱。','40＋12＝52，收到的 12 箱要加在剩余量上。'][i]];
  },'60−60×1/3＋12＝52 箱。');
  inspect('math.ratio-three-group-share','十个人按人数分五十份','每格一人，每人分五份。切换选中组，数它占几格。',['甲组','乙组','丙组'],i=>{
    const n=[2,3,5][i];
    return [numberCards(10,5,{write:()=>5,top:40,height:78,paint:j=>(j<3?0:j<6?1:2)===i?sun:ice}),
      '人数 2、3、5','共 10 人','选中 '+n+' 人','分到 '+5*n+' 份',
      '每人分 50÷10＝5 份。所选组有 '+n+' 人，得到 '+n+'×5＝'+5*n+' 份。'];
  },'乙组 3 人，共得 50÷10×3＝15 份。',1);
  move('math.linear-pairing-model-allocate-input-to-matching-outputs','二十四块板分成两类','改变用来做方形件的板数，剩下的全部做圆形件。',8,0,24,1,v=>{
    return [pictogramGrid(24,6,(x,y,s,j)=>j<v?sq(x-9,y-9,18,sky,blue):d(x,y,9,mint,teal,1.2)),
      '共 24 块','方形 x＝'+v,'圆形 '+(24-v),'总数不变',
      '总数减去方形用板数，圆形用板数为 24−'+v+'＝'+(24-v)+' 块。'];
  },'从总数 24 块中取走 x 块，余下 24−x 块。','块','方形用板');
  inspect('math.follow-signed-calculation-loop-until-strict-cutoff','等于 5 时能停止吗','先乘 2，再加 3。每轮结束都要检查结果是否严格大于 5。',['第一轮','第二轮'],i=>{
    const v=i?5:1,n=2*v+3;
    return [flowCue(v,2*v,n,'×2','＋3'), '输入 '+v,'结果 '+n,n+rel(n,5)+'5',i?'输出 13':'继续循环',
      i?'5 成为第二轮的起点。5×2＋3＝13，大于 5，停止。':'第一轮得到 5。等于 5 尚未达到大于 5 的条件，继续下一轮。'];
  },'第一次得到 5，第二次得到 13，最后输出 13。');
  move('math.compose-two-stage-input-rule','先算面积再算用量','每一格代表 1 平方分米。蓝色两排各 x 格，绿色另加 3 格。',5,1,9,1,v=>{
    const n=2*v+3;
    return [r(3,j=>r(j===2?3:v,k=>sq(29+k*20,46+j*21,20,j===2?mint:sky))),
      'x＝'+v,'面积 '+n+' dm²','每格 4 克','合计 '+4*n+' 克',
      '图案面积为 2×'+v+'＋3＝'+n+' 平方分米。乘以单位面积用量 4，得到 '+4*n+' 克。'];
  },'x＝5 时，(2×5＋3)×4＝52 克。','','x');
  move('math.bnu-seven-upper-feed','机器先平方，再减三','移动输入，比较一对相反数经过同一台机器后的结果。',-5,-6,6,1,v=>{
    return [flowCue(v,v*v,v*v-3,'平方','−3'),'输入 '+v,'平方 '+v*v,'减去 3','输出 '+(v*v-3),
      '先算 ('+v+')²＝'+v*v+'，再减 3。'+(v?'把输入换成 '+(-v)+' 也得到相同的输出。':'零的平方是零。')];
  },'负数要整体平方，(−5)²−3＝25−3＝22。','','输入');
  move('math.bnu-seven-upper-double','同一输入分两路计算','左右两路同时读取 x。观察一路算完的结果是否会成为另一路的输入。',4,-3,8,1,v=>{
    const a=2*v+1,z=v-3;
    return [tile(93,20,50,26,v,sun)+tile(23,62,85,30,'左 '+a,sky)+tile(127,62,85,30,'右 '+z,mint)+
      wire([[65,60],[65,33],[93,33]])+wire([[143,33],[169,33],[169,60]])+
      wire([[65,94],[65,118],[169,118],[169,94]])+tile(93,105,50,27,a+z,sun),
      'x＝'+v,'2x＋1＝'+a,'x−3＝'+z,'合 '+(a+z),
      '两路各自用 '+v+' 作输入，再将 '+a+' 与 '+z+' 相加，得到 '+(a+z)+'。'];
  },'输入 4，左路得 9，右路得 1，最后 9＋1＝10。','','输入 x');
  move('math.build-a-derived-ratio-from-two-measured-columns','模型中最后一步除以什么','取总质量 M＝30。调节读数 L，先完成两次修正，再计算质量占比。',6,2,16,1,v=>{
    const n=2*v-3;
    return [flowCue(v,2*v,n,'×2','−3')+splitBar(26,119,186,15,[n,30-n],[teal,ice]),
      'L＝'+v,'a＝'+2*v,'d＝'+n,'占 '+fraction(n,30),
      '成分质量 d＝2L−3＝'+n+'。总质量是 30，所以占比等于 '+n+'÷30，不是除以仪器读数。'];
  },'先修正读数再整体除以总质量，列式 (2L−3)÷M。','','读数 L');
  move('math.telescope-adjacent-reciprocal-differences-and-check-finite-remainder','相邻两个单位分数相减','把通分后的分子画成两排格子。分母取连续的两个正整数。',4,1,8,1,v=>{
    const n=v*(v+1);
    return [r(2,j=>r(v+1-j,k=>tile(26+20*k,39+j*50,20,33,'',k===v?sun:sky))),
      '公分母 '+n,(v+1)+'/'+n,v+'/'+n,'差 1/'+n,
      '1/'+v+'−1/'+(v+1)+' 通分后，分子为 '+(v+1)+'−'+v+'＝1，分母为 '+n+'。'];
  },'1/4−1/5＝(5−4)/20＝1/20。','','小分母');
  move('math.use-fixed-ten-column-grid-to-find-adjacent-number-patterns','百数表向下走了一整行','展示百数表中第 21 至 40 格。改变起始数，看正下方同一列。',26,21,30,1,v=>{
    return [numberCards(20,10,{base:21,top:41,height:75,paint:j=>j===v?sun:j===v+10?mint:ice,size:12}),
      '每行 10 格','起点 '+v,'下移一格','到 '+(v+10),
      '每行有十个数，同一列向下一行要加 10。'+v+'＋10＝'+(v+10)+'。'];
  },'26 的正下方是 26＋10＝36。','','起点');
  inspect('math.complete-a-number-grid-that-increases-by-one-in-two-directions','这张表向下也只加一','从左上角 6 开始。点按步骤，在表中寻找下一格。',['起点','向右','再向下'],i=>{
    return [numberCards(9,3,{left:60,width:117,base:0,write:j=>6+Math.floor(j/3)+j%3,paint:j=>[0,1,4][i]===j?sun:ice}),
      '从 6 开始','每步加 1','走 '+i+' 步','到 '+(6+i),
      ['这张表按行列两方向分别加一。','向右一格是 7。','再向下也只加 1，得到 8。'][i]];
  },'按本表规则 6＋1＋1＝8，不是向下加 10 的百数表。');
  move('math.evaluate-expression-by-substituting-known-group','保持和不变，哪个式子一定不变','拖动 a，令 b＝6−a。比较三个表达式随分界点的变化。',2,0,6,1,v=>{
    const z=6-v;
    return [splitBar(27,37,180,33,[v,z],[sky,mint],['a','b'])+sliderPoint([27+30*v,69],30)+typed(118,114,v+'＋'+z+'＝6'),
      'a＋b＝6','3(a＋b)＋1＝19','a−b＝'+(v-z),'a＋3b＝'+(v+3*z),
      '当前 a 为 '+v+'，b 为 '+z+'。分界点变化时，a−b 和 a＋3b 的值可以改变。只有将 a＋b 整体代入的 3(a＋b)＋1 始终等于 19。'];
  },'用 6 整体代替 a＋b，可求 3×6＋1＝19。','','a');
  inspect('math.linear-combination-target-without-solving-all-variables','按列加两个等式','把 x、y 的系数与等号右侧各放一列。按列相加，观察目标式怎样出现。',['合 x','合 y','合右侧'],i=>{
    return [ledger([['x 项','y 项','右侧'],['3x','y',19],['x','2y',13],['4x','3y',32]],(x,j)=>j&&x===i?sun:null),
      '两式相加','3x＋x＝4x','y＋2y＝3y','19＋13＝32',
      ['3 个 x 和 1 个 x 合成 4 个 x。','1 个 y 加 2 个 y 是 3 个 y。','等号右边同时相加，得到 32。不必分别解出 x、y。'][i]];
  },'把两个等式相加得 4x＋3y＝19＋13＝32。');
  move('math.bnu-eight-upper-remainder','按除以五的余数着色','把 1 到 20 每行排 5 个。改变余数，看选中的数字落在第几列。',2,0,4,1,v=>{
    const a=rangeN(20,1).filter(i=>i%5===v);
    return [numberCards(20,5,{paint:i=>i%5===v?mint:ice}),'除以 5','余 '+v,'每行一个','共 4 个',
      '余数 '+v+' 对应 '+a.join('、')+'，相邻的两个数相差 5。'];
  },'除以 5 余 2 的有 2、7、12、17，共 4 个。','','余数');
  move('math.system-mix-by-conserving-component-and-total-mass','两项质量分别乘对应比例','用数字表作数学示例。第二份固定取 y＝40，拖动第一份的 x。深色表示盐的质量。',60,10,100,10,v=>{
    return [splitBar(29,39,1.8*v,29,[10,90],[blue,sky])+splitBar(29,91,72,29,[25,75],[teal,mint]),
      'x＝'+v+' g','第一份 '+v/10+' g','第二份 10 g','共 '+(v/10+10)+' g',
      '两份的基数各自不同。盐质量相加为 0.10×'+v+'＋0.25×40＝'+(v/10+10)+' 克。'];
  },'分别求盐的质量再加，表示为 0.10x＋0.25y。','g','第一份 x');
  inspect('math.compare-mixture-by-sugar-water-ratio','比值的分母是水还是总量','按题目给出的两行数据汇总。切换比较的分母，观察两个不同的比值。',['除以水','除以总量'],i=>{
    const n=i?54:40;
    return [ledger([['','糖','水','合计'],['甲',2,10,12],['乙',12,30,42],['总',14,40,54]],(x,y)=>y===3?(x===1?sun:x===2+i?sky:null):null),
      '糖 14 克','分母 '+n+' 克','14/'+n,'＝'+fraction(14,n),
      i?'除以 54 得到糖占总质量的比值，这与题问不同。':'水的质量是 10＋30＝40 克。糖与水之比为 14/40。'];
  },'糖共 14 克，水共 40 克。14÷40＝7/20。');
  move('math.spiral-neighbor-check','相邻两项相加，反查缺项','调整第二项。按相邻两项之和重新生成第三项与第四项，核对 21 和 34。',12,8,16,1,v=>{
    const a=[8,v,v+8,8+2*v];
    return [r(4,j=>{const x=43+50*j;return wire(rangeN(32).map(k=>polar([x,105],a[j]*1.8,-106+32*k/31)),shades[j],3)+
      seg([x,105],[x,105-1.8*a[j]],shades[j])+txt(x,127,a[j],41)}),'第二项 '+v,'第三项 '+a[2],'第四项 '+a[3],v===13?'都符合':'再调整',
      '半径按同一比例画。8＋'+v+'＝'+a[2]+'，再算 '+v+'＋'+a[2]+'＝'+a[3]+'。'];
  },'21−8＝13，再用 13＋21＝34 核对。','cm','第二项');
  move('math.comparison-symbol-smaller-side','两排圆点一一配对','上排先摆四个，下面始终是九个。拖动上排数量，比较大小符号。',4,1,10,1,v=>{
    return [r(Math.min(v,9),j=>l(35+18*j,51,35+18*j,104,smoke,1.6))+r(v,j=>d(35+18*j,51,7.5,blue))+r(9,j=>d(35+18*j,104,7.5,teal)),
      '上 '+v+' 个','下 9 个',v+rel(v,9)+'9',v<9?'上排少':v>9?'上排多':'一样多',
      '一一配对后'+(v===9?'两排正好一样多。':v<9?'下排还有 '+(9-v)+' 个。':'上排还剩一个。')];
  },'4 比 9 小，写 4＜9。','个','上排');
  move('math.pep1a-compare-total','把两部分合起来和九比较','上排先放四个蓝点，再加橙点。检查何时与下排相同。',5,1,6,1,v=>{
    return [r(4+v,j=>d(35+j*18,50,7,j<4?blue:orange))+r(9,j=>d(35+18*j,104,7,teal)),
      '左 4＋'+v,'右 9','左值 '+(4+v),'应填 '+rel(v+4,9),
      '先算出左边是 '+(4+v)+'，再和 9 比。'+(v===5?'两排数量一样多，用等号。':'调整橙色数量，再观察等号成立的条件。')];
  },'4＋5＝9，填等号。','个','橙点');
  inspect('math.equality-balance-both-expressions','不同算式的结果能相等吗','左盘是 18÷3。点击右边的算式，看天平何时平衡。',['3×3','2×3','12÷3','4×2'],i=>{
    const n=[9,6,4,8][i];
    return [scaleBeam(Math.sign(n-6)*12,(x,y,j)=>tile(x-26,y-30,52,30,j?n:6,j?mint:sky)),
      '左 18÷3＝6','右 '+n,'6'+rel(6,n)+n,n===6?'可用等号':'不能相等',
      '右边算式得到 '+n+'，'+(n===6?'与 18÷3 的值相同，可以用等号连接。':'与左边的 6 不相等。')];
  },'18÷3＝6，2×3＝6，所以 18÷3＝2×3。');


  // Fold a chosen branch in an expression tree. Display both the old
  // grouping and its replacement so students can trace unmodified terms.
  const treeSum=(left,right,op,val,i)=>{
    const end=i===3;
    const A=i===1||end?left[1]:left[0],B=i===2||end?right[1]:right[0];
    return tile(25,21,89,31,A,i===1?sun:sky)+tile(121,21,89,31,B,i===2?sun:mint)+
      wire([[69,53],[69,76],[165,76],[165,53]],muted)+d(117,76,13,ink)+txt(117,81,op,24,paper)+
      arrow([117,90],[117,105])+tile(58,108,118,28,end?val:A+op+B,end?sun:ice);
  };
  const ordered=(tokens,span,expression,value,complete)=>{
    const x=26,s=184/tokens.length;
    return r(tokens.length,j=>tile(x+j*s,24,s,30,tokens[j],j>=span[0]&&j<=span[1]?sun:ice))+
      arrow([118,58],[118,78])+tile(37,82,162,25,expression,mint)+
      (complete?txt(118,131,'＝'+value,119,ink,16):'');
  };
  inspect('math.sh54-2b-divide-before-adding-or-subtracting','先框出优先运算','尝试框住开头或后面的部分，再检查括号是否改变了原式。',['先加','先除','算完'],i=>{
    return [ordered([18,'＋',24,'÷',6],i?[2,4]:[0,2],i?'18＋4':'42÷6',i?22:7,i===2),
      '18＋24÷6',i?'24÷6＝4':'18＋24＝42',i?'保留原意':'改变了原意',i===2?'结果 22':'看运算级别',
      i?'除法先算，先把 24÷6 换成 4，再做加法。':'先加相当于额外添加括号 (18＋24)÷6，原式没有这样的括号。'];
  },'先算 24÷6＝4，再算 18＋4＝22。');
  inspect('math.pep3a-ride-order','到站前、下车后和上车后','蓝点表示原乘客，橙点表示新上车的乘客。按事情顺序增减。',['到站前','下去 8 人','上来 6 人'],i=>{
    const n=[32,24,30][i];
    return [arrangeDots(n,8,{colours:j=>i===2&&j>=24?orange:blue}),'原有 32 人',i?'下车 8 人':'尚未下车',i===2?'上车 6 人':'','车上 '+n+' 人',
      ['先记录原有 32 人。','下车用减法，32−8＝24。','上车用加法，从 24 人增加到 30 人。'][i]];
  },'32−8＋6＝30 人。');
  move('math.pep3a-same-level','乘除同级，先求一份','36 个点分成 6 行。调节要取的行数，把 36÷6 的结果乘上这个数。',4,1,6,1,v=>{
    return [arrangeDots(36,6,{colours:(j,k)=>k<v?teal:smoke}),'36÷6＝6','每行 6 个','取 '+v+' 行','得 '+6*v+' 个',
      '先从左往右算 36÷6＝6，再乘 '+v+' 得 '+6*v+'。'];
  },'36÷6×4＝6×4＝24。','行','取出');
  move('math.pep3a-order-compare','先除再加，哪个数保持不动','把 24 平均分成四份，每份 6。改变前面的加数，检查整个算式。',16,12,20,1,v=>{
    return [ordered([v,'＋',24,'÷',4],[2,4],v+'＋6',v+6,true),'后段 24÷4','商 6','保留 '+v,'合 '+(v+6),
      '后面是除法，先算得到 6。前面的 '+v+' 与加号要保留，得到 '+v+'＋6。'];
  },'24÷4＝6，16＋6＝22。','','前面的加数');
  move('math.pep3a-tree-order','括号里数的是每车可用位置','每车八格，橙色留给包。调节留出的位置，观察每车能容纳多少人。',2,0,5,1,v=>{
    const n=8-v;
    return [numberCards(8,4,{write:i=>i>n?'包':'人',paint:i=>i>n?sun:mint,top:36,height:80}),
      '每辆 8 格','留 '+v+' 格','每辆坐 '+n,'36÷'+n,
      '括号先算 8−'+v+'，得到每辆可坐的 '+n+' 人。36 是总人数，随后才用总数除以每辆可坐人数。'];
  },'括号中 8−2＝6，表示每辆车可以坐 6 人。','格','放包');
  inspect('math.pep3a-regroup','改变分组，乘除结果也会变','比较从左到右和额外加括号两种分组。',['原式','加括号'],i=>{
    return [ordered([36,'÷',6,'×',2],i?[2,4]:[0,2],i?'36÷12':'6×2',i?3:12,true),
      i?'36÷(6×2)':'36÷6×2',i?'先乘得 12':'先除得 6',i?'再除':'再乘','结果 '+(i?3:12),
      i?'括号让整个 6×2 作除数，改变了原题。':'原式没有括号，乘除同级，从左到右先算 36÷6。'];
  },'36÷6×2＝6×2＝12。');
  inspect('math.pep3a-exchange-total','把 12 换成 8＋4 后保留整组','每行表示一份。对比两种写法各有几个 8 和几个 4。',['12×3','加括号','不加括号'],i=>{
    return [r(3,j=>(i!==2||j===0?tile(40,29+32*j,99,29,i?8:12,sky):'')+(i?tile(139,29+32*j,50,29,4,mint):'')),
      ['12×3','(8＋4)×3','8＋4×3'][i],i===2?'只有一个 8':'三份完整','总计 '+(i===2?20:36),i===2?'改变原意':'保持原值',
      i===2?'无括号时只把 4 乘了 3，少算两份 8。':'每份都要有 8 和 4，三份才是 36。'];
  },'用 (8＋4) 整体替换 12，得到 (8＋4)×3。');
  move('math.pep3b-bracket-first','先算糖价，再算找零','每包 4 元，付 15 元。每添一包，观察剩下的钱。',2,1,3,1,v=>{
    return [r(15,j=>d(47+35*(j%5),42+Math.floor(j/5)*35,12,j<4*v?gold:mint,ink,1)),
      '付 15 元','买 '+v+' 包','先算 '+v+'×4','余 '+(15-4*v)+' 元',
      '橙色为花费的 '+4*v+' 元。要先算乘法求总价，再用 15 减去总价。'];
  },'先算 2×4＝8 元，再算 15−8＝7 元。','包','糖');
  inspect('math.bnu-three-upper-card-use','两张 3 分别用到哪里','用不同颜色区分两张 3。先把 5 与一张 3 合成 8，再使用另一张 3。',['原来的卡','合成 8','再乘 3'],i=>{
    return [mathBoxes(i===0?[[5,sky],[3,mint],[3,sun]]:i===1?[[8,sky],[3,sun]]:[[24,mint]])+
      typed(118,123,['5、3、3','5＋3＝8','8×3＝24'][i]),'每张一次','原数 5、3、3',i?'先得 8':'选择两张',i===2?'结果 24':'保留另一张 3',
      ['需要使用五、三、三，不能换成别的卡。','先合并前两张，第三张仍可使用。','第二张 3 作最后的乘数，恰好把三张卡全部使用一次。'][i]];
  },'(5＋3)×3＝24。');
  inspect('math.sh54-3a-retain-the-uncomputed-part','哪些符号要原样抄下','只替换先完成的乘法，注意 86 与减号的位置。',['标乘法','下一行','算完'],i=>{
    return [ordered([86,'−',7,'×',8],[2,4],i?'86−56':'86−(7×8)',30,i===2),
      '86−7×8','保留 86−','7×8＝56',i?'写 86−56':'先算乘法',
      ['优先处理 7×8，前面部分原样保留。','下一行仍从 86 开始，减数换为乘积 56。','最后 86−56＝30。'][i]];
  },'第一步只算乘法，下一行写 86−56。');
  inspect('math.mixed-operations-priority-and-parentheses','括号让哪一段先算','切换是否加括号，比较黄色分组和最终结果。',['无括号','有括号'],i=>{
    return [ordered([18,'＋',6,'×',4],i?[0,2]:[2,4],i?'24×4':'18＋24',i?96:42,true),
      i?'(18＋6)×4':'18＋6×4',i?'先算 18＋6':'先算 6×4','第一步得 24','结果 '+(i?96:42),
      i?'括号把 18＋6 合并成乘数，第一步改为求和。':'没有括号时，乘法先于加法。两种第一步都得到 24，只是来源不同。'];
  },'改成 (18＋6)×4 后，先算括号里的 18＋6。');
  inspect('math.calculator-clear-check-estimate-input','计算器上的 302 和 32','对照要录入的 246×32。先看输入，再模拟改正和求值。',['看屏幕','改正输入','按等号'],i=>{
    return [b(29,34,180,81,night,6)+txt(118,84,['246 × 302','246 × 32','7872'][i],160,paper,21),
      '目标 246×32',i?'输入已一致':'多录 0',i===2?'246×32＝7872':'尚未求值',i?'可核算':'先纠正',
      ['第二个因数多了一个 0，直接求值会算成 246×302。','改成 32，重新核对两个因数和乘号。','现在算出的 7872 才是所求乘积。'][i]];
  },'先将第二个因数改为 32，再按等号。');
  inspect('math.identify-an-operation-law-in-a-letter-equality','加数次序不变，哪两个先加','观察三个字母卡的位置。上方括线表示先加的两个数。',['先加 m n','先加 n r','交换 m n'],i=>{
    const x=i===1?91:26;
    return [mathBoxes((i===2?['n','m','r']:['m','n','r']).map(q=>[q,sky]),88)+wire([[x,61],[x,45],[x+119,45],[x+119,61]],teal,3),
      '三个加数',i===2?'次序改变':'次序不变',['(m＋n)＋r','m＋(n＋r)','(n＋m)＋r'][i],i===2?'交换律':'结合律',
      i===2?'交换 m、n 是改变次序。':'加法结合律保持 m、n、r 的次序，只改变优先相加的那一对。'];
  },'(m＋n)＋r＝m＋(n＋r) 表示加法结合律。');
  inspect('math.separate-independent-brackets-from-shared-operands','两处小括号分别算什么','切换先处理哪一支，再把两处括号同时换成结果。',['原式','左括号','右括号','两边完成'],i=>{
    return [treeSum(['42＋18',60],['15−9',6],'÷','60÷6',i),'左右两支','左得 60','右得 6',i===3?'写 60÷6':'除号不变',
      ['左边是整个被除数，右边是整个除数。','42＋18 替换为 60。','15−9 替换为 6。','两处小括号都算完，得到 60÷6。'][i]];
  },'两个小括号的结果分别是 60 与 6，写成 60÷6。');
  inspect('math.keep-the-outer-operation-in-nested-brackets','先拿掉小括号，中括号还在','按层折叠算式，观察 96 后面整个除数的范围。',['原式','小括号','中括号','除法'],i=>{
    return [tile(24,36,188,36,['96÷[20−(7＋5)]','96÷[20−12]','96÷8','12'][i],sky)+
      tile(36,92,164,29,['7＋5','20−12','96÷8','完成'][i],sun),
      '先算内层','小括号 12','中括号 8','最后得 12',
      ['先求最内层的和。','只把 7＋5 换为 12。中括号里的 20−12 仍是一个整体。','中括号整体替换成 8。','96÷8＝12。'][i]];
  },'只完成小括号时是 96÷[20−12]。');
  inspect('math.replace-an-intermediate-result-with-its-producing-expression','从最后一步倒着还原乘积','先写最后的减法，依次换回 60 的来源和 42 的来源。',['最后一步','换回 60','换回 42'],i=>{
    return [tile(24,30,188,33,['60−9','18＋42−9','18＋7×6−9'][i],sky)+mathBoxes([[42,sky],[60,mint],[51,sun]],104),
      '结果 51','60＝18＋42','42＝7×6','保留减 9',
      ['最后一步从 60 减 9。','把 60 换成 18＋42。','把 42 换回乘积 7×6，乘法本来就先算，不必再加括号。'][i]];
  },'合成 18＋7×6−9，按乘、加、减得到 51。');
  inspect('math.use-every-number-once-without-brackets','达到 24 还要核对四个原数','切换算式，蓝色卡是实际使用的数字。分别检查是否漏卡和计算结果。',['18＋6','24＋0','24＋1','18＋2'],i=>{
    const a=[[6,3,4,2],[6,4,2,2],[6,4,3,2],[6,3,4,2]][i],q=['6×3＋4＋2','6×4＋2−2','6×4＋3−2','6×3＋4−2'][i];
    return [digitRow(a,i===1?[2,3]:[],54)+typed(118,115,q),'核对四张卡','结果 '+[24,24,25,20][i],i===1?'漏 3 重 2':'各用一次',i===0?'两项都满足':'不满足',
      q+'＝'+[24,24,25,20][i]+'。'+(i===1?'虽然得到 24，但两次用了 2。':i?'每张用了 1 次，但结果不是 24。':'每张牌正好一次，且没有括号。')];
  },'6×3＋4＋2＝24，符合全部条件。');
  inspect('math.protect-the-whole-divisor-when-merging-steps','先把盒子合成一整箱','观察一盒、一箱和整批三层数量。每小点是一枚徽章。',['一盒','一箱','整批'],i=>{
    return [i<2?arrangeDots(i?60:15,5,{colours:(j,k)=>shades[Math.floor(k/3)]}):numberCards(9,3,{write:()=>60,paint:()=>mint}),
      '每盒 15 枚','每箱 4 盒','一箱 60 枚',i===2?'共 9 箱':'求每箱总数',
      ['每盒装 15 枚。','四盒组成一箱，每箱装 15×4＝60 枚。','总数除以一整个箱子的枚数，540÷60＝9。'][i]];
  },'540÷(15×4)＝9 箱。');
  inspect('math.check-a-verbal-operation-against-the-final-step','两堆合起来后再平均分','蓝色 36，绿色 12。比较把两堆都分和只把后一堆分。',['都分六份','只分后者'],i=>{
    return [r(6,j=>tile(41,25+j*18,111,18,6,sky,ink,12)+tile(152,25+j*18,37,18,2,mint,ink,12))+
      b(39,24,151,i?110:20,'none',3,i?muted:orange,1.9)+(i?b(151,43,40,90,ice,0):''),
      '先合并再分',i?'36＋12÷6':'(36＋12)÷6',i?'36＋2':'48÷6',i?'得 38':'每份 8',
      i?'没有括号，只把后面的 12 除以 6，36 依然全部保留。':'把 36 和 12 合成一个整体，再除以 6。橙色框表示其中一份。'];
  },'把和作被除数，用 (36＋12)÷6。');
  inspect('math.combine-a-sequence-of-calculations-by-replacing-intermediate-results','谁是从 96 中减去的数','从最后一步出发逐次展开，检查被减数和减数的位置。',['96−90','展开 90','展开 18'],i=>{
    return [tile(24,31,188,36,['96−90','96−18×5','96−(32−14)×5'][i],sky)+
      splitBar(28,96,180,28,[90,6],[sun,mint],['减去 90','']),
      '被减数 96','减数 90','90＝18×5','18＝32−14',
      ['90 是要从 96 中扣掉的数。','把 90 换成乘积 18×5。','18 来自 32 与 14 的差，作为乘数要用括号保护。'][i]];
  },'原式为 96−(32−14)×5＝6。');
  move('math.pep4b-regroup','每箱有几片，再乘箱数','一行代表一箱，每格是一袋。每袋 8 片，一箱 5 袋。',3,1,4,1,v=>{
    return [numberCards(5*v,5,{write:()=>8,paint:j=>Math.ceil(j/5)===1?sun:sky}),
      '每袋 8 片','一箱 5 袋','每箱 40 片','共 '+40*v+' 片',
      '一整行有 5×8＝40 片。'+v+' 箱共有 '+v+'×40＝'+40*v+' 片。'];
  },'3×(5×8) 里的 5×8 表示一箱的片数。','箱','箱数');
  inspect('math.pep4b-flow','除号两边都需要先算','切换左右计算支路，检查被除数和除数是否都作为整体。',['两支','左和','右差','相除'],i=>{
    return [treeSum(['86＋34',120],['26−20',6],'÷','120÷6＝20',i),
      '最后相除','被除数 120','除数 6','商 20',
      ['加和与差都要先算。','左边 86＋34＝120，是被除数。','右边 26−20＝6，是除数。','被除数在前，除数在后，最后算 120÷6。'][i]];
  },'保留两边的括号，(86＋34)÷(26−20)。');
  inspect('math.parentheses-fraction-sign','扣三份再补一份，实际扣几份','把整体分成五份。比较原式与括号里填加或减时的净扣除量。',['原式','括号加','括号减'],i=>{
    const n=i===1?4:2;
    return [r(5,j=>tile(28+j*36,52,36,41,j<n?'扣':'留',j<n?rose:mint)),
      '一共 5 份',['−3 再＋1','扣 3＋1','扣 3−1'][i],'扣 '+n+' 份','余 '+(5-n)+'/5',
      i===1?'括号内相加会扣去四份，比原式多扣两份。':'去掉三份又补回一份，相当于扣去两份，括号内要用减号。'];
  },'1−3/5＋1/5＝1−(3/5−1/5)，填减号。');
  move('math.common-and-extra-portions','每人红蓝带合几份','每小格为八分之一米。每人一行，两格红带和一格蓝带。',8,1,8,1,v=>{
    return [r(v,j=>r(3,k=>b(54+43*k,24+14*j,42,13,k===2?blue:red,1,paper,.8))),
      '1/4＝2/8','每人 3/8 m','共 '+v+' 人','合 '+fraction(3*v,8)+' m',
      '每人共需三个八分之一米。'+v+' 人需 '+3*v+' 个八分之一米，即 '+fraction(3*v,8)+' 米。'];
  },'8×(1/4＋1/8)＝8×3/8＝3 米。','人','人数');
  inspect('math.bnu-seven-upper-game','算两组卡片，再求乘积','左边两张卡求和，右边两张卡作差。逐支看它们构成的乘数。',['原卡','和','差','相乘'],i=>{
    return [treeSum(['5＋3',8],['4−2',2],'×','8×2＝16',i),'卡片 2 3 4 5','左边得 8','右边得 2','乘积 16',
      ['两个括号分别决定一个乘数。','左边先得 5＋3＝8。','右边先得 4−2＝2。','8 与 2 相乘，得 16。'][i]];
  },'(5＋3)×(4−2)＝8×2＝16。');


  inspect('math.pep1a-parts-order','交换两组花，数目会变吗','交换左右两组的位置。每个图标始终代表一朵花。',['左三右五','左五右三'],i=>{
    const n=i?5:3;
    return [r(8,j=>{const x=32+j*23+(j<n?0:7),c=(j<n?!i:i)?red:gold;
      return r(5,k=>d(...polar([x,79],6,72*k),4.3,c))+d(x,79,3,ink)}),
      '左边 '+n+' 朵','右边 '+(8-n)+' 朵',i?'5＋3':'3＋5','共 8 朵',
      '只是两组花交换了位置，既没有添花也没有拿走花。'+n+'＋'+(8-n)+'＝8。'];
  },'3＋5＝5＋3＝8。');
  move('math.pep1a-nine-near','从十加五少拿一个','保持第二排五个不动，改变第一排数量。浅色空位表示离十还差多少。',9,6,10,1,v=>{
    return [r(10,j=>d(34+j*18,53,7.5,j<v?teal:ice))+r(5,j=>d(34+j*18,98,7.5,gold)),
      '10＋5＝15','少 '+(10-v)+' 个',v+'＋5','共 '+(v+5),
      '第一个加数比 10 少 '+(10-v)+'，和也比 15 少 '+(10-v)+'。'];
  },'9 比 10 少 1，所以 9＋5＝15−1＝14。','个','第一排');
  move('math.pep1b-nine','先拿十个，怎样补回来','浅色为拿走的沙包。拖动放回数量，检查实际拿走几个。',0,0,4,1,v=>{
    return [numberCards(14,7,{paint:j=>j<=10-v?ice:j<=10?sun:sky,write:j=>j<=10-v?'':j<=10?'回':'留',top:42,height:72}),
      '原有 14 个','拿走 10 个','放回 '+v+' 个','实际拿 '+(10-v)+' 个',
      '先拿 10 个后余 4 个。放回 '+v+' 个，实际拿走 '+(10-v)+' 个，还剩 '+(4+v)+' 个。'];
  },'要拿 9 个，先拿 10 个多拿了 1 个，所以放回 1 个。','个','放回');
  move('math.multiplication-array-rows-columns','横行和竖列怎样对应','图中三行，每行四个。拖动框，任选一列从上往下数。',2,1,4,1,v=>{
    return [b(38+40*(v-1),23,39,110,sun,6,ochre,1.5)+r(12,j=>d(58+40*(j%4),43+35*Math.floor(j/4),9,j%4===v-1?orange:blue))+
      sliderPoint([58+40*(v-1),133],40),'第 '+v+' 列','每行取 1 个','共有 3 行','竖列 3 个',
      '第 '+v+' 竖列从每一横行各取 1 个，共 3 个。整张图有 4 列。'];
  },'三行上下对齐，每竖列有 3 个。','','选第几列');
  move('math.multiplication-fact-from-neighboring-group','在四盒旁边再添盒子','每盒始终六个小块。前四盒共 24 个，橙色表示新增。',1,0,4,1,v=>{
    return [pictogramGrid(4+v,4,(x,y,s,i)=>groupOfCards(x,y,s,i<4?teal:ochre)),
      '原有 24 个','新添 '+v+' 盒','多 '+6*v+' 个','现有 '+(24+6*v)+' 个',
      '每加一盒，就多 6 个。现在总数为 24＋'+v+'×6＝'+(24+6*v)+'。'];
  },'24＋6＝30 个。','盒','新添');
  move('math.count-a-partly-filled-last-group-by-adding-occupants-or-removing-empty-places','一幅座位图，两种数法','前三排各四人，最后一排人数可变。比较按实有人数加和按满座数减。',2,0,4,1,v=>{
    return [numberCards(16,4,{paint:j=>j<=12?sky:j<=12+v?mint:ice,write:j=>j<=12+v?'●':'空',left:50,width:136}),
      '满座 16','前三排 12','末排 '+v+' 人','空 '+(4-v)+' 座',
      '实际人数是 3×4＋'+v+'，也可算 4×4−'+(4-v)+'，都是 '+(12+v)+' 人。'];
  },'3×4＋2 与 4×4−2 都得到 14 人。','人','末排');
  move('math.build-four-fact-by-doubling-pairs','圈出完整的六个一行','从上往下改变圈入的行数。每行始终有六枚贴画。',2,1,4,1,v=>{
    return [b(38,25,160,26*v,sun,7,ochre,1.5)+r(24,j=>star([53+26*(j%6),38+26*Math.floor(j/6)],10,j<6*v?gold:ice)),
      '每行 6 枚','圈入 '+v+' 行',v+' × 6','圈中 '+6*v+' 枚',
      '圈中有 '+v+' 个 6，合计 '+6*v+'。圈外还有 '+(24-6*v)+' 枚。'];
  },'圈住的两行各 6 枚，共 12 枚。','行','圈入');
  inspect('math.identify-square-product-duplicate','交换乘数，写法也能相同吗','比较两个点阵。右边把左边的行数和每行点数交换。',['2×4','3×1','1×4','3×3'],i=>{
    const [a,z]=[[2,4],[3,1],[1,4],[3,3]][i];
    return [arrangeDots(a*z,z,{cx:66,w:83,h:86})+arrangeDots(a*z,a,{cx:169,w:83,h:86})+txt(66,133,a+'×'+z,65)+txt(169,133,z+'×'+a,65),
      '乘积 '+a*z,'换位后 '+a*z,'数值相同',a===z?'写法也相同':'写法变化',
      a===z?'两个乘数本身相同，交换后仍写作 3×3。':'乘数位置对调，乘积不变，但写法不同。'];
  },'3×3 交换两个乘数，仍是 3×3。');
  move('math.recover-missing-factor-swap','一行九个，几行有六十三个','增减行数，寻找方框代表的数。',5,1,9,1,v=>{
    return [arrangeDots(v*9,9,{marks:true}),'□＝'+v,'每行 9 个','共 '+v*9+' 个',v===7?'正好 63':'差 '+abs(v*9-63)+' 个',
      v+'×9＝'+9*v+'。'+(v===7?'找到正好有 63 个的排法。':'每次整行增加或减少九个。')];
  },'63÷9＝7，所以 □ 填 7。','','行数');
  move('math.bnu-two-upper-split-square','七段彩线按哪里分开','一行一段，每段八圈。拖动分界，比较两部分各有多少圈。',5,1,6,1,v=>{
    return [r(56,j=>d(55+18*(j%8),32+15*Math.floor(j/8),5.6,'none',j<8*v?blue:teal,2))+l(33,24+15*v,199,24+15*v,orange,2)+
      handle([198,24+15*v],15,0,true),'共 7 段','前 '+8*v+' 圈','后 '+8*(7-v)+' 圈','合计 56 圈',
      v+'×8＋'+(7-v)+'×8＝56。后面有 '+(7-v)+' 段，每段也要按 8 圈算。'];
  },'前五段、后两段分别是 5×8 与 2×8，合计 56 圈。','段','前段数');
  inspect('math.pep3a-two-days','从八百二十中扣除两次','上方表示全部，彩色块区分两次取走和余下的部分。',['只取一次','再取一次','合并扣除'],i=>{
    const n=i?422:235;
    return [splitBar(25,51,186,47,i===1?[235,187,398]:[n,820-n],i===1?[sun,sky,mint]:[sun,mint],i===1?[235,187,398]:[n,820-n]),
      '原有 820','取走 '+n,'余 '+(820-n),i?'两次都扣':'还要取 187',
      ['第一次取走 235，余 585。','再减 187，得到 398。','两次取走的一共 235＋187＝422，从原数一次扣除也得 398。'][i]];
  },'820−(235＋187)＝820−422＝398。');
  move('math.pep3b-row-count','先数一块看台，再数整场','每块看台用八行九列小点表示。假设所有位置都坐满。',5,1,5,1,v=>{
    return [r(v,j=>grid(30+36*j,63,3.55,9,8,(x,y)=>d(x,y,1.4,shades[j])))+typed(118,114,'每块 8 排 × 9 人'),
      '每块 72 人','看台 '+v+' 块','72 × '+v,'共 '+v*72+' 人',
      '每块 8×9＝72 人，按 '+v+' 块计，总数为 '+v*72+'。'];
  },'每块 72 人，五块满座共 360 人。','块','看台');
  inspect('math.pep3b-choose-division','拆成两个能被六整除的数','切换拆法，检查两项分别除以 6 的余数。',['91＋5','72＋24','80＋16','50＋46'],i=>{
    const a=[91,72,80,50][i],z=96-a;
    return [ledger([['原数','商','余数'],...[a,z].map(n=>[n,Math.floor(n/6),n%6])],(x,y)=>y&&x===2?[a,z][y-1]%6?rose:mint:null),
      '合计 96','除以 6','余 '+a%6+' 和 '+z%6,i===1?'都能整除':'有余数',
      i===1?'72÷6＝12，24÷6＝4，合计 16，适合口算。':'虽然两项合为 96，分别除以 6 都有余数。'];
  },'拆成 72＋24，两项都能被 6 整除。');
  inspect('math.bnu-three-upper-equal-packets','先分整捆，再分散棒','每根粗条代表十根一捆，细条代表一根。四行是四个组。',['分整捆','添散棒'],i=>{
    return [r(4,j=>r(2,k=>b(35+54*k,27+27*j,46,18,sky,3,blue,1)+txt(58+54*k,40+27*j,10,38,blue,12))+
      (i?r(2,k=>l(154+27*k,36+27*j,174+27*k,36+27*j,teal,4)):'')),
      '四组平均分','每组 2 捆',i?'每组 2 根散棒':'散棒暂留','每组 '+(20+i*2)+' 根',
      i?'八根散棒分成四份，每份再加两根。':'八捆平分，每组先得两捆，也就是二十根。'];
  },'80÷4＋8÷4＝20＋2＝22 根。');
  move('math.nearly-hundred-shortfall','每份多算一个，一共多算几个','先算七个 100。逐行把多算的一格扣回，恢复七个 99。',3,0,7,1,v=>{
    return [r(7,j=>b(29,23+16*j,151,14,sky,1)+tile(182,23+j*16,24,15,j<v?'−1':1,j<v?rose:sun,ink,11)),
      '原估 700','应减 7','已减 '+v,'目前 '+(700-v),
      '橙色尾格放大显示。七个 100 每份多 1，要减七次 1。'+(v===7?'已经得到 693。':'还需减 '+(7-v)+'。')];
  },'100×7−1×7＝700−7＝693。','份','已调整');
  move('math.multiplication-distribution','共同的乘数只提取一次','每行蓝色部分表示 27，绿色部分表示 13。改变共同的行数。',6,1,7,1,v=>{
    return [r(v,j=>splitBar(28,23+16*j,180,16,[27,13],[sky,mint],[27,13],11)),
      '每行 40','蓝 '+v*27,'绿 '+v*13,'共 '+40*v,
      '27×'+v+'＋13×'+v+'＝(27＋13)×'+v+'，行数仍然是 '+v+'。'];
  },'两项都乘 6，提出公因数 6 就是 (27＋13)×6。','行','行数');
  inspect('math.associate-and-reorder-with-one-operation','哪两个加数恰好凑满一百','选一对加数填入百分格。剩下的第三个数仍要加回。',['27 和 73','27 和 18','18 和 73'],i=>{
    const [a,z]=[[27,73],[27,18],[18,73]][i],n=a+z;
    return [hundredSheet(j=>j<a?blue:j<n?teal:ice),'先合两项',a+'＋'+z+'＝'+n,'再加 '+(118-n),'总和 118',
      n===100?'27 和 73 正好填满 100 格，再加 18 即可。':'两项合并为 '+n+'，还差 '+(100-n)+' 才能直接凑百。'];
  },'27＋73＝100，100＋18＝118。');
  move('math.repair-a-rounded-factor-product-by-adjusting-every-copy-exactly-once','少算一包，少的是几张','把二十包作基准，调节实际包数。橙色整包都应扣掉。',19,15,20,1,v=>{
    return [numberCards(20,5,{write:()=>26,paint:j=>j>v?sun:sky}),'每包 26 张','基准 520 张','扣 '+26*(20-v)+' 张','余 '+v*26+' 张',
      '比二十包少 '+(20-v)+' 包，每包是 26 张。应从 520 中扣掉 '+(20-v)*26+' 张。'];
  },'19 包比 20 包少 1 包，520−26＝494 张。','包','实际');
  inspect('math.combine-successive-subtractions-by-tracking-the-removed-total','两天的阅读量先加还是先减','色带全长表示尚未读的 93 页，绿色标出目前余下的页数。',['今天','明天','合并扣'],i=>{
    return [splitBar(25,56,186,40,i===1?[17,13,63]:i?[30,63]:[17,76],i===1?[sky,sun,mint]:[sky,mint],i===1?[17,13,63]:i?[30,63]:[17,76]),
      '起初 93 页','今天 17 页',i?'明天 13 页':'只扣今天','剩 '+(i?63:76)+' 页',
      ['今天先读 17 页，还有 76 页。','再读 13 页，余下 63 页。','一起扣除时，先合并两天读过的 17＋13 页。'][i]];
  },'93−(17＋13)＝93−30＝63 页。');
  move('math.quantify-an-omitted-distributive-copy','每行少加的 3 在哪里','五份中每份都是 20＋3。先只加一次 3，再逐行补齐。',1,1,5,1,v=>{
    return [r(5,j=>tile(32,23+22*j,144,21,20,sky)+tile(176,23+22*j,30,21,3,j<v?mint:rose)),
      '5×20＝100','已加 '+3*v,'应加 15','还少 '+3*(5-v),
      '图中粉色是遗漏的项。已计入 '+v+' 份 3，还缺 '+(5-v)+' 份，即 '+3*(5-v)+'。'];
  },'正确应加 5×3，只加了 3，少 4×3＝12。','份','已加的 3');
  inspect('math.choose-a-product-pair-and-regroup-without-losing-a-factor','先找出乘起来等于一百的两个数','选取两个因数。剩下的第三个因数不能丢。',['25 和 31','25 和 4','31 和 4'],i=>{
    const [a,z,n]=[[25,31,4],[25,4,31],[31,4,25]][i];
    return [mathBoxes([[a,mint],[z,mint],[n,sky]])+typed(118,126,a*z+' × '+n),
      '先算 '+a+'×'+z,'积 '+a*z,'还要乘 '+n,'结果 3100',
      a*z===100?'25 和 4 先乘为 100，31 保留作另一个乘数。':'选中的两个因数乘积为 '+a*z+'，不能直接凑成 100。'];
  },'交换并结合，(25×4)×31＝100×31。');
  inspect('math.pep4b-batch','把两笔支出合成一笔','预算 800 元。对比两笔费用依次扣除和合并扣除的结果。',['买纸','再买颜料','合并'],i=>{
    const q=[628,500,500][i];
    return [splitBar(25,54,186,43,i===1?[172,128,500]:[800-q,q],i===1?[sky,sun,mint]:[sun,mint],i===1?[172,128,500]:[800-q,q]),
      '原有 800 元','支出 '+(800-q)+' 元','剩 '+q+' 元',i===2?'一次扣除':'按笔扣除',
      ['买纸 172 元，先扣去这一笔。','再花 128 元，仍然要减。','一次扣除时，两笔支出相加得 300，再从 800 减。'][i]];
  },'800−(172＋128)＝500 元。');
  move('math.pep4b-rescue','每份五十二都拆成两部分','每行的 52 分成 50 和 2，改变行数，观察第二部分有几份。',6,1,6,1,v=>{
    return [r(v,j=>tile(32,24+18*j,134,18,50,sky,ink,12)+tile(166,24+18*j,34,18,2,sun,ink,12)),
      '共 '+v+' 行','蓝 '+50*v,'橙 '+2*v,'合计 '+52*v,
      '同样的 '+v+' 行，50 和 2 都出现 '+v+' 次。第二部分要写 2×'+v+'。'];
  },'52×6＝50×6＋2×6，不能只加一个 2。','行','行数');
  move('math.pep4b-explain','把 107 的乘积左右分开','拖动竖线拆分 107。两边的高都保持 32，求整块面积。',100,80,105,1,v=>{
    return [splitBar(25,50,181.9,54.4,[v,107-v],[sky,mint])+sliderPoint([25+v*1.7,52],1.7)+typed(118,128,v+'＋'+(107-v)+'＝107'),
      '高 32','左 '+v*32,'右 '+(107-v)*32,'总 '+107*32,
      '整块 107×32＝'+v+'×32＋'+(107-v)+'×32。两部分分别乘以相同的数，使用乘法分配律。'];
  },'107＝100＋7，分配后是 100×32＋7×32。','','左宽');
  move('math.pep4a-evidence','用拆分法复算 24×15','拖动竖线改变 15 的拆法，再把左右两个部分的积相加。',10,1,14,1,v=>{
    return [grid(35,31,7,15,12,(x,y,j)=>sq(x+27,y,7,j%15<v?sky:mint,paper,.55))+sliderPoint([62+v*7,124],7),
      '每格代表 2','左 '+24*v,'右 '+24*(15-v),'合计 360',
      '每列 12 格，每格代表 2。拆成 24×'+v+'＋24×'+(15-v)+'，算得 '+v*24+'＋'+24*(15-v)+'＝360。'];
  },'24×10＋24×5＝360，提供了不同计算过程的核验。','列','左侧');
  inspect('math.bnu-four-upper-swap-array','转向后排和列互换','每个点代表一人，箭头表示队伍正面方向。换方向后不移动任何人。',['朝上','朝右'],i=>{
    return [arrangeDots(84,14,{w:158,h:82,cy:85,colours:(j,k)=>shades[(i?j%14:k)%2]})+
      (i?arrow([199,85],[217,85]):arrow([118,48],[118,25])),
      i?'14 排':'6 排',i?'每排 6 人':'每排 14 人',i?'14×6':'6×14','共 84 人',
      '一共 '+(i?'14 排，每排 6 人。':'6 排，每排 14 人。')+'改变朝向只改变按哪个方向数排，总人数不变。'];
  },'6×14＝14×6＝84 人。');
  move('math.bnu-four-upper-scale-pair','先凑五百克，再平衡','左盘的三件质量不变。给右盘调节砝码，观察哪边更重。',650,640,670,1,v=>{
    return [scaleBeam(Math.sign(v-658)*11,(x,y,j)=>j?tile(x-28,y-31,56,30,v,mint):
      tile(x-30,y-43,60,20,'375＋125',sky,ink,11)+tile(x-30,y-23,60,21,158,sun)),
      '左 500＋158','右 '+v+' 克','相差 '+abs(v-658)+' 克',v===658?'平衡':v<658?'右盘轻':'右盘重',
      '375＋125＝500。再加 158 是 658 克，右边放 '+v+' 克时'+(v===658?'天平平衡。':'尚未平衡。')];
  },'三件共 375＋125＋158＝658 克，右盘也需 658 克。','克','右盘');
  move('math.bnu-four-upper-area-law','左右同高，拼合看面积','沿 40 厘米的底边移动分界。两块板的高度都固定为 8 厘米。',26,4,36,2,v=>{
    return [splitBar(27,57,180,36,[v,40-v],[sky,mint],[v,40-v])+sliderPoint([27+4.5*v,47],4.5)+typed(118,124,'高 8 厘米'),
      '宽共 40 cm','左 '+v*8,'右 '+(40-v)*8,'共 320 cm²',
      '左宽 '+v+'、右宽 '+(40-v)+'。两块面积分别为 '+v*8+' 和 '+(40-v)*8+' 平方厘米，合计 320。'];
  },'(26＋14)×8＝320 平方厘米。','cm','左宽');
  inspect('math.swapped-or-redistributed','和都相等，哪一组只换位置','上方固定 32＋18，下方表示新式。追踪原来的两个加数。',['18＋32','20＋30','31＋19'],i=>{
    const a=[18,20,31][i];
    return [splitBar(27,34,180,34,[32,18],[sky,mint],[32,18])+splitBar(27,88,180,34,[a,50-a],i?[sun,ice]:[mint,sky],[a,50-a]),
      '原和 50','新和 50',i?'加数已变':'保留原加数',i?'不是只交换':'只交换位置',
      i?'和仍为 50，但原加数有所改变，不是直接使用交换律。':'18 和 32 都保留下来，仅交换位置。'];
  },'加法交换律把 32＋18 写成 18＋32。');
  inspect('math.split-two-digit-divisor','把除数 24 拆成两个乘数','先把 96 个点排成每行 24 个，再看每四个一组能组成几组。',['看整行','分四个','每六组'],i=>{
    return [grid(22,56,8,24,4,(x,y,j)=>d(x+4,y+4,3,i?shades[Math.floor(j/4)%2]:teal))+
      (i===2?r(4,j=>b(21,56+8*j,194,8,'none',2,ink,.7)):'')+typed(118,118,['每行 24 个','每组 4 个','每行 6 组'][i]),
      '96÷24','24＝4×6','96÷4＝24','24÷6＝4',
      ['每行有 24 个点，共 4 行。','每 4 个点一组，总共有 24 组。','每 6 组为一行，共 4 行，等于原来的商。'][i]];
  },'96÷24＝96÷4÷6。');
  inspect('math.subtract-fraction-bracket','一米绳分成十二格','切换用绳步骤，一格是十二分之一米。绿色是余下部分。',['先用三分一','又用四分一','合计'],i=>{
    return [r(12,j=>tile(26+j*15.5,57,15.5,40,'',j<4?sky:i&&j<7?sun:mint)),
      '每格 1/12 米','先用 4 格',i?'再用 3 格':'余 8 格',i?'剩 5/12 m':'剩 2/3 m',
      ['1/3 米占 4 格。','再用 1/4 米也就是 3 格，共用 7 格。','12−4−3＝5，余下五个十二分之一米。'][i]];
  },'1−1/3−1/4＝5/12 米。');
  move('math.decimal-board-seam','同高展板合成一整块','两块板合计宽 2 米，高为 1.5 米。拖动分隔线，比较分算和合算。',.7,.3,1.7,.1,v=>{
    const z=fmt(2-v);
    return [splitBar(48,25,140,105,[v,z],[sky,mint],[v,z])+sliderPoint([48+70*v,78],70),
      '高 1.5 米','左 '+fmt(1.5*v),'右 '+fmt(1.5*z),'合 3 m²',
      '宽度 '+v+'＋'+z+'＝2 米，两块板一起按 2×1.5 求面积，得到 3 平方米。'];
  },'(0.7＋1.3)×1.5＝3 平方米。','m','左宽');
  move('math.pep6b-regroup-product','拆出四十个二十五','蓝色部分为 40 份，拖动增加剩余份数。每份都是 25。',4,0,8,1,v=>{
    return [arrangeDots(40+v,8,{colours:j=>j<40?blue:orange,square:true}),'每格 25','蓝 1000','橙 '+25*v,'共 '+(1000+25*v),
      '25×'+(40+v)+'＝25×40＋25×'+v+'。先算蓝色部分 1000，再加 '+25*v+'。'];
  },'25×(40＋4)＝1000＋100＝1100。','份','另加');
  move('math.bnu-seven-upper-table','输入增加，乘负五后输出怎么走','起点固定输入 2，输出 −10。改变新的输入，沿数轴看输出变化。',3,0,5,1,v=>{
    const a=axisLab(-25,0,5),n=-5*v;
    return [a.g+a.stem(-10,blue,50)+a.stem(n,teal,50)+vector(a.point(-10,50),a.point(n,50)),
      '新输入 '+v,'新输出 '+n,'原输出 −10','变化 '+sign(n+10),
      '变化量为新值减原值，'+n+'−(−10)＝'+(n+10)+'。输入每增加 1，输出就减少 5。'];
  },'输入由 2 到 3，输出由 −10 到 −15，变化量 −5。','','新输入');


  // Rounding is done with nonnegative integer units. A half unit always
  // carries to the next one, including money whose third decimal is 5.
  const roundedUnit=(n,u)=>Math.floor((n+u/2)/u)*u;
  const roundDecimals=(digits,n)=>{
    const [before,after]=digits.split('.'),value=Number(before+after);
    return fixed(roundedUnit(value,10**(after.length-n))/10**after.length,n);
  };
  const decimalRounding=(raw,n)=>{
    const a=raw.indexOf('.'),val=roundDecimals(raw,n),next=+raw[a+n+1];
    return [mathBoxes([...raw].map((q,j)=>[q,j===a+n?mint:j===a+n+1?sun:ice]),54)+
      typed(118,111,'保留 '+n+' 位 → '+val),'保留 '+n+' 位','后一位 '+next,next>=5?'进一':'舍去',val,
      '绿色为保留的末位，橙色 '+next+' 决定'+(next>=5?'进一':'舍去')+'，结果 '+val+'。'];
  };
  const nearestInterval=(n,a,z)=>{
    const s=axisLab(a,z,(z-a)/10,{x:42,w:150,labels:[a,z]}),h=(a+z)/2;
    return s.g+dashed(s.point(h,40),s.point(h,98))+trace(s.point(a,65),s.point(n,65),teal,3)+sliderPoint(s.point(n,65),s.s)+
      txt(118,35,'中点 '+h,154,ink,13);
  };
  const lastPlace=(n,k)=>{
    const str=String(n),m=str.length-1-k;
    return mathBoxes([...str].map((a,j)=>[a,j===m?mint:j===m+1?sun:ice]),62)+typed(118,121,place(k)+'右边看 '+str[m+1]);
  };
  const preciseWan=(n,v,u)=>{
    const q=timesTen(n,-v);
    return [powerSteps(n,-v),'单位 '+u,'除以 '+10**v,'数值 '+q,v===4?'万'+u:'尚未到万',
      '把计数单位改成 '+names[v]+u+'时，每单位相当于 '+10**v+u+'，数值应除以 '+10**v+'。实际总量不变。'];
  };
  move('math.choose-estimation-nearby-tens-vs-exact-count-for-a-small-set','一篮 39 个靠近哪个整十','拖动数量点到 39，比较两侧距离。两端分别是 30 与 40。',39,30,40,1,v=>{
    return [nearestInterval(v,30,40),'数量 '+v,'距 30 差 '+(v-30),'距 40 差 '+(40-v),v<35?'靠近 30':v>35?'靠近 40':'距离一样',
      v+' 个离整十数 30 差 '+(v-30)+'，离 40 差 '+(40-v)+'。'+(v===35?'正好在中点。':'相差较少的更接近。')];
  },'39 添 1 就是 40，粗略报告约 40 个。','个','物品');
  inspect('math.qualify-a-quantity-gap-by-using-the-same-reference','只多一点和多很多','以蓝盒 20 颗作参照。切换比较对象，找出多出的数量。',['红盒','黄盒'],i=>{
    const n=i?81:22;
    return [bars([20,22,81],['蓝','红','黄'],{max:90,paint:j=>j===0?blue:j===i+1?i?gold:red:smoke}).g,
      '蓝盒 20 颗','所选 '+n+' 颗','多 '+(n-20)+' 颗',i?'多得多':'只多一点',
      '与蓝盒相差 '+n+'−20＝'+(n-20)+' 颗。红盒与蓝盒的数量更接近。'];
  },'红盒比蓝盒只多 2 颗，黄盒多 61 颗。');
  inspect('math.check-the-reasonableness-of-a-large-integer-difference-with-nearby-landmarks','用整百数检查减法','先估两数，再对照实际差。观察两个数向上改写对差的影响。',['原数据','整百估算','核对差值'],i=>{
    return [ledger([['','被减数','减数','差'],['实',3872,1960,1912],['估',3900,2000,1900]],(x,j)=>i===2?x===3&&j?sun:null:j===i+1?mint:null,{weights:[.6,1.4,1,1]}),
      '整百估算','3900−2000','约 1900','与实际差 12',
      ['两个数分别靠近 3900 和 2000。','换成整百数相减得 1900，可快速检查大致范围。','实际为 1912，估算比实际小 12。'][i]];
  },'3900−2000＝1900，原差约为 1900。');
  move('math.pep2b-seat-estimate','百点图铺到一千','每张小图完整地画十行十列。增加整张小图，数几个一百。',6,1,10,1,v=>{
    return [r(v,j=>grid(27+(j%5)*37,34+47*Math.floor(j/5),3.2,10,10,(x,y)=>d(x,y,1.13,j%2?blue:teal))),
      '一图 100 点','已铺 '+v+' 图','共 '+100*v+' 点','还差 '+(1000-v*100)+' 点',
      '每多一块增加 100 个点，'+v+' 块就是 '+v+' 个百。'];
  },'1000÷100＝10，需要 10 块相同的图。','块','图块');
  move('math.pep2b-near-thousand','在两个整千之间定位','拖动点，让它落在 3820。比较到 3000 与 4000 的距离。',3820,3000,4000,20,v=>{
    return [nearestInterval(v,3000,4000),'数值 '+v,'左差 '+(v-3000),'右差 '+(4000-v),v===3500?'距离相同':v<3500?'靠近 3000':'靠近 4000',
      '从 '+v+' 再走 '+(4000-v)+' 到达 4000，向左要走 '+(v-3000)+' 才到 3000。'];
  },'3820 离 4000 只有 180，比到 3000 的 820 更近。','','标记数');
  move('math.pep2b-close-hundred','数线上离右端还有几个一','此段数线长 100 个单位，每个大格是 10。移动点，检查到右端的差。',3277,3200,3300,1,v=>{
    const a=axisLab(3200,3300,10,{labels:[3200,3300],x:42,w:152});
    return [a.g+trace(a.point(v,63),a.point(3300,63),teal,5)+sliderPoint(a.point(v,63),a.s),
      '当前位置 '+v,'右端 3300','还要走',3300-v+' 个一',
      '右端减去当前数，3300−'+v+'＝'+(3300-v)+'。'];
  },'从 3277 到 3300 还差 23 个一。','','位置');
  add('math.pep2b-bounds','两袋各不到十元','以不同示例单价试算。每袋都小于十元，两袋合计能达到二十元吗？',[R('米价',6,9.5,8,'元',.5),R('面价',6,9.5,9,'元',.5)],(a,z)=>{
    return [board('带了 20 元','米 '+a+' 元','面 '+z+' 元','余 '+(20-a-z)+' 元',
      splitBar(28,59,180,34,[a,z,20-a-z],[sky,mint,ice],[a,z,''])+typed(118,120,'单价示例'))+
      rail(0,a,6,9.5,174,43,94)+rail(1,z,6,9.5,174,219,92),
      '本例花 '+(a+z)+' 元。一般地，两件都小于 10 元，合计必小于 20 元。','两件都按 10 元向大估也才 20 元，因此一定够。'];
  });
  move('math.pep2b-hundred-band','五百多只还差多少','在 501 到 599 中选择一个已折数量。灰色是距离 900 的剩余量。',556,501,599,1,v=>{
    return [splitBar(26,52,185,39,[v,900-v],[mint,ice],[v,900-v])+typed(118,124,'合计 900 只'),
      '已折 '+v,'还差 '+(900-v),'范围 301～399','三百多',
      '900−'+v+'＝'+(900-v)+'。已折数量比 500 大又比 600 小，剩余量就比 400 小又比 300 大。'];
  },'500 多只按 501 至 599 只算，还差 301 至 399 只。','只','已折');
  move('math.bnu-two-lower-line-estimate','按每行十五个字估一页','每格表示估计的一个字。改变行数，观察总字数如何增长。',8,1,9,1,v=>{
    return [arrangeDots(v*15,15,{square:true}),'每行约 15 字','共 '+v+' 行','15 × '+v,'约 '+15*v+' 字',
      '按每行 15 字估计，'+v+' 行约有 '+15*v+' 字。这是估计，实际每行字数可能不同。'];
  },'15×8＝120，整页约 120 字。','行','行数');
  move('math.bnu-two-lower-stride-total','按步长估计直线距离','每一步按 60 厘米估算。增加步数，观察从起点算起的总长。',6,1,8,1,v=>{
    return [r(v,j=>at(34+j*23,74+12*(j%2),ellipse(0,0,8,4.6,teal)+d(9,0,2,teal)))+
      l(23,107,23+v*23,107,ink,2)+r(v+1,j=>l(23+j*23,101,23+j*23,113,ink,1.5)),
      '一步约 60 cm','走 '+v+' 步','60 × '+v,'约 '+60*v+' cm',
      '每步按 60 厘米取值，'+v+' 步大约有 '+v*60+' 厘米。'];
  },'6×60＝360，估计走了 360 厘米。','步','步数');
  move('math.bracket-a-primary-division-result-with-nearby-divisible-tens','用两个整十商夹出平均值','固定 3 天，调节总量。比较 150、当前总路程与 180 各自平均分的结果。',176,150,180,1,v=>{
    return [ledger([['总路程','天数','日均'],[150,3,50],[v,3,number(v/3,1)],[180,3,60]],(x,j)=>j===2?mint:null),
      v+' km','日均 '+number(v/3,1),v===150?'等于 50':'大于 50',v===180?'等于 60':'小于 60',
      '都分成 3 份，总量越大，每份也越大。'+(v>150&&v<180?'日均路程严格落在 50 到 60 千米之间。':'选到边界时，得到相应的整十商。')];
  },'150＜176＜180，所以 50＜176÷3＜60。','km','三天总路程');
  move('math.pep3a-method-tree','把每个十当成一个小格','每行六格，每格就是一个十。改变行数，算准确的乘积。',8,1,8,1,v=>{
    return [arrangeDots(6*v,6,{square:true}),'每行 6 个十','有 '+v+' 行','合 '+6*v+' 个十','准确值 '+60*v,
      '先算 6×'+v+'＝'+6*v+'，再把 '+6*v+' 个十写成 '+60*v+'。'];
  },'60×8 先算 6×8＝48，再补一个零为 480。','','乘数');
  move('math.bnu-three-lower-crowd-sample','按相近区域估看台人数','八个区域大小相近。调整每区的估计数，看看结果受多大影响。',45,40,50,1,v=>{
    return [numberCards(8,4,{paint:j=>tints[j%2],write:()=>v,top:33,height:89}),
      '共 8 区','每区约 '+v,'8 × '+v,'约 '+8*v+' 人',
      '每区取 '+v+' 人时总计约 '+v*8+' 人。每区估数相差 1 人，合计相差 8 人。'];
  },'8×45＝360，按此估计约 360 人。','人','每区约');
  const pole=(h,base,scale)=>b(53,129-h*scale,8,(h-base)*scale,teal,1)+polygon([[61,129-h*scale],[103,139-h*scale],[61,149-h*scale]],orange,red,1)+
    b(33,129-base*scale,49,base*scale,smoke,1)+l(21,129,213,129,ink,2);
  move('math.bnu-three-upper-pole-scale','用楼层高度估旗杆高度','每层约 3 米，改变旗杆对应的层数。杆脚在地面上。',5,2,7,1,v=>{
    return [pole(3*v,0,5)+r(v,j=>tile(132,114-j*15,59,15,j+1,j%2?sky:mint,ink,11)),
      '每层约 3 m','对应 '+v+' 层','3 × '+v,'约 '+3*v+' m',
      '从地面起算，'+v+' 个 3 米约为 '+v*3+' 米。'];
  },'约有五层高，旗杆约 3×5＝15 米。','层','相当于');
  move('math.bnu-three-upper-pole-base','离地总高度包括底座吗','杆顶离地约 16 米，拖动台面高度，观察杆身长度。',2,0,7,1,v=>{
    return [pole(16,v,6)+l(119,33,119,129,blue,2)+l(171,33,171,129-6*v,teal,3)+
      dashed([59,33],[180,33])+dashed([78,129-6*v],[185,129-6*v])+pointer([64,129-6*v],6),
      '总高约 16 m','台高 '+v+' m','16−'+v,'杆身约 '+(16-v)+' m',
      '蓝色为离地高度，绿色为杆身。杆身从台面量起，约有 '+(16-v)+' 米。'];
  },'16 米包含台高 2 米，所以杆身约 16−2＝14 米。','m','台高');
  inspect('math.bnu-three-upper-donate-round','把每班捐书数估成整百','对照三个班的实际记录与就近的整百估数。',['原记录','按整百估'],i=>{
    const data=i?[200,200,200]:[198,205,197];
    return [bars(data,['甲班','乙班','丙班'],{max:250}).g,'三个班',i?'三个 200':'198、205、197','合计 '+sum(data)+' 本',i?'估计值':'实际值',
      i?'三个数都靠近 200，按每班约 200 本估计，合计约 600 本。':'这次实际总和也恰好是 600，但逐项估算不一定总与实际相等。'];
  },'按每班 200 本估算，约为 600 本。');
  move('math.near-multiple-reading-days','估计天数和读完所需天数','每一天最多读 6 页。将页数从 120 调到 121，观察还需几天。',121,117,126,1,v=>{
    const n=Math.ceil(v/6);
    return [numberCards(21,7,{write:j=>Math.max(0,Math.min(v-6*j+6,6))||'·',paint:j=>6*j<=v?mint:j<=n?sun:ice}),
      '共 '+v+' 页','每天最多 6 页','120÷6＝20','至少 '+n+' 天',
      '按 120 页估约 20 天。'+(v>120?'20 天最多读 120 页，还剩 '+(v-120)+' 页，需要第 21 天。':'按每天最多六页，这些页数可以用二十天读完。')];
  },'原题只求约数，120÷6＝20 天。实际 121 页至少需要 21 天。','页','总页数');
  move('math.rounded-seat-upper-check','用最多人数检查座位总量','前两组都取上限 100 人。改变第三组人数，检查三组合计的最大值。',100,60,100,5,v=>{
    return [splitBar(26,57,183,43,[100,100,v,100-v],[sky,mint,sun,ice],[100,100,v,'']),
      '容量 300','前两组 200','合计 '+(200+v),'余 '+(100-v)+' 个',
      '本例有 '+(200+v)+' 人。三组各不超过 100 人，即便每组均取上限，也只有 300 人。因此一定够坐。'];
  },'总人数最多 3×100＝300，与空位数相同。','人','第三组');
  move('math.sample-days-estimate','三天记录能估多少天','前三天借出 19、21、20 本，假设后续每天约为三天的平均数。',20,3,20,1,v=>{
    return [numberCards(20,5,{paint:j=>j<=3?sky:j<=v?mint:ice,write:j=>j>v?'·':j===1?19:j===2?21:20}),
      '已知 3 天','共 60 本','平均 20 本',v===3?'实记 60 本':'约 '+v*20+' 本',
      '蓝色是已知记录，绿色是估计。按每天 20 本计算，'+v+' 天共 '+v*20+' 本。'];
  },'先由 60÷3 得到每日 20 本，开放 20 天估计 400 本。','天','开放天数');
  move('math.rounding-place-interval','离 3700 和 3800 哪个更近','在数轴上比较 3746 和中点 3750。到中点时四舍五入取较大的整百。',3746,3700,3800,1,v=>{
    return [nearestInterval(v,3700,3800),'当前 '+v,'距左 '+(v-3700),'距右 '+(3800-v),'约 '+roundedUnit(v,100),
      '取最接近的整百。'+v+(v<3750?' 小于中点 3750，舍去后两位。':' 达到或超过中点 3750，百位进一。')];
  },'3746 距 3700 差 46，距 3800 差 54，所以取 3700。','','位置');
  move('math.large-number-truncated-unit-vs-rounding','按万元准确改写','元改写成万元要除以 10000。逐步改变计数单位。',4,1,4,1,v=>preciseWan(340000,v,'元'),
    '340000 元恰好等于 34 万元，无需舍入。','位','左移');
  move('math.relative-budget-estimate-bound-safe','怎样估才能确保钱够','每件实际 18 元，预算 80 元。试用不同的整十单价估算四件总价。',20,10,30,10,v=>{
    return [r(4,j=>tile(26+j*v*1.5,54,v*1.5,38,v,v>=18?mint:rose))+l(146,33,146,116,ink,2)+txt(146,133,'80 元',76),
      '每件估 '+v,'估价 '+4*v,'预算 80 元',v===20?'高估仍够':'此估法不足',
      v===20?'单价向大估，四件总价也不超过预算，实际必然够。':v<18?'估得偏低，即使估计值够，也不能仅凭这一点确认。':'估得太高而超出预算，也不能据此断定实际钱不够。'];
  },'每件向大估到 20 元，4×20＝80，所以实际一定够。','元','估计单价');


  move('math.choose-decimal-rounded-precision-with-place-value-evidence','百分位是 9 时还要进位','改动要保留的小数位数。看 8.796 的末位和后一位怎样变化。',2,1,2,1,v=>decimalRounding('8.796',v),
    '千分位为 6，百分位的 9 要进一。记录为 8.80，保留末尾的 0 才明确有两位小数。','位','保留');
  inspect('math.estimate-decimal-sum-or-difference-with-one-sided-tenths-bounds','从上下两侧夹住一个和','查看原数与分别向下、向上取一位小数的结果。切换两种边界。',['向下','原和','向上'],i=>{
    const a=[2.3,2.38,2.4][i],z=[4.1,4.14,4.2][i],n=fmt(a+z),s=axisLab(6.4,6.6,.02,{labels:[6.4,6.6]});
    return [s.g+s.stem(n,orange,45)+txt(s.pos(n),36,n,47),'两数之和',a+'＋'+z,'＝'+n,['下界','精确和','上界'][i],
      ['两个加数都变小，得到严格下界 6.4。','2.38＋4.14＝6.52，落在两个边界中间。','两个加数都变大，得到严格上界 6.6。'][i]];
  },'2.3＋4.1＝6.4，2.4＋4.2＝6.6，原和大于 6.4 且小于 6.6。');
  move('math.separate-an-exact-change-to-wan-or-yi-units-from-rounding','把人数换成万人','小数点左移表示换大单位。检查最后两位是否代表原数的实际人数。',4,1,4,1,v=>preciseWan(384400,v,'人'),
    '384400÷10000＝38.44 万人，不能略掉 0.44 万人。','位','左移');
  move('math.separate-a-class-donation-projection-from-the-measured-two-class-total','已知两班，另六班只是估计','蓝色为已知 28 和 32。改变其余六班的假定平均数，比较年级估计总数。',30,25,35,1,v=>{
    return [numberCards(8,4,{paint:j=>j<=2?sky:sun,write:j=>j===1?28:j===2?32:v,top:38,height:81}),
      '实记 60 本','估每班 '+v,'估六班 '+6*v,'约 '+(60+6*v)+' 本',
      '已统计的 60 本保持不变。其余六班按 '+v+' 本估，预计共有 60＋'+6*v+'＝'+(60+6*v)+' 本。'];
  },'28＋32＋6×30＝240，本题是假定其余班级平均数后的估计。','本','假设班均');
  inspect('math.compare-rounding-a-total-with-adding-rounded-parts','合计后再取近似，次序能换吗','切换舍入时机。同样的两项人数，先舍入可能改变合计。',['先合再舍','先舍再合'],i=>{
    return [ledger([['','甲','乙','合计'],['实',14200,14300,28500],['估',i?10000:'—',i?10000:'—',i?20000:30000]],(x,y)=>y===2&&x?i?rose:mint:null,{weights:[.5,1,1,1]}),
      '精确合计','28500 人次',i?'先舍入各项':'合计再舍入',i?'得 2 万':'得 3 万',
      i?'每项先舍到万位会变成 1 万加 1 万，不符合题定次序。':'合计 28500，千位是 8，万位进一得约 3 万。'];
  },'先将 14200 与 14300 相加，再四舍五入到万位，约为 3 万人次。');
  move('math.choose-the-first-discarded-digit-for-wan-or-yi-rounding','舍到亿位，要看哪一位','移动绿色保留位，橙色是立即相邻的下一位。',8,4,8,1,v=>{
    const q=dig(362843000,v-1);
    return [lastPlace(362843000,v),place(v),place(v-1)+'是 '+q,q>=5?'进一':'舍去','约 '+roundedUnit(362843000,10**v),
      '四舍五入到'+place(v)+'，只用紧邻的'+place(v-1)+'数字 '+q+' 判断进位。'];
  },'亿位为 3，紧接的千万位是 6，由 6 决定进一。','','保留位右侧位数');
  inspect('math.optimize-a-digit-card-number-under-a-rounded-target','取到八万，怎样把原数尽量排大','每次选一张卡作千位。万位固定 8，剩下三张自动从大到小排列。',['0','1','5','6'],i=>{
    const a=[0,1,5,6][i],q=[8,a,...[6,5,1,0].filter(x=>x!==a)],n=+q.join('');
    return [digitRow(q,[1],68)+typed(118,116,'万位近似 '+roundedUnit(n,10000)),
      '千位 '+a,'本组最大 '+n,a<5?'约 8 万':'约 9 万',a===1?'满足且最大':a===0?'还可增大':'超出范围',
      '没有 7，万位只能用 8。'+(a>=5?'千位达到 5，会进到 9 万。':'千位未达到 5，可保留万位。剩下卡片倒序排列。')];
  },'千位取小于 5 的最大可用数字 1，后面排 650，最大为 81650。');
  inspect('math.distinguish-poetic-ten-thousand-from-count','日常用语里的万和计数的万','选择一段说明，检查能否写成一个经过清点的准确数。',['万象更新','一万枚','万籁俱寂','千言万语'],i=>{
    return [i===1?hundredSheet(()=>teal):tile(31,57,174,38,['万象更新','','万籁俱寂','千言万语'][i],ice),
      '语境',i===1?'清点记录':'日常表达',i===1?'每格 100 枚':'并非精确计数',i===1?'10000 枚':'不可直接换算',
      i===1?'清点无误的一万枚可以准确写成 10000 枚。图中一百格，每格代表一百枚。':'这里是习惯用语，不能从“万”字直接得到一万个对象的精确记录。'];
  },'经过清点确认的一万枚印章表示准确数量。');
  const edgeRounding=(id,title,goal,unit,upper,why)=>{
    const mark=goal+(upper?unit/2:-unit/2),name=unit===10000?'万位':'千位';
    move(id,title,'放大舍入边界附近的十个单位。每格是 1，试着跨过中间的界限。',mark,mark-5,mark+5,1,v=>{
      const a=axisLab(mark-5,mark+5,1,{labels:[mark-5,mark+5],x:50,w:136}),z=roundedUnit(v,unit);
      return [a.g+dashed(a.point(mark,28),a.point(mark,112),orange,2)+sliderPoint(a.point(v,64),a.s)+typed(118,34,'边界 '+mark),
        '舍入至'+name,'原数 '+v,'约为 '+z,z===goal?'符合':'不符合',
        '将 '+v+' 四舍五入到'+name+'得 '+z+'。'+(upper?'从 '+mark+' 起进到下一档。':'要到 '+mark+' 才能进到 '+goal+'。')];
    },why,'','候选整数');
  };
  edgeRounding('math.find-rounding-band-for-visitor-count','约五万人，最少能到多少',50000,10000,false,'44999 只到 4 万，45000 恰好进到 5 万，最少 45000 人。');
  move('math.scale-average-quantity-to-many-trees','六万棵怎样乘每棵产量','每个树形格代表一万棵。每棵年产量暂按 20 千克估算。',6,1,9,1,v=>{
    return [pictogramGrid(v,3,(x,y,s)=>at(x,y,l(0,0,0,13,ink,3)+d(0,-3,12,teal),s/42)),
      '树 '+v+' 万棵','每棵约 20 kg','合 '+v*20+' 万 kg','约 '+v*200000+' kg',
      '先算 '+v+'×20＝'+v*20+'，再接上万作单位。单棵产量为估计值，总产量也只能估计。'];
  },'60000×20＝1200000 千克，是估计值。','万棵','树数');
  move('math.group-large-counts-by-familiar-benchmarks','百万学生折合多少所学校','按每校约 1000 人估算，每个方格代表 10 所这样的学校。',100,10,100,10,v=>{
    return [hundredSheet(j=>j<v?blue:ice),'人数 '+v+' 万','每格约 1 万人','共 '+v+' 格','约 '+10*v+' 所',
      v+' 万人折算为 '+v*10000+' 人，再除以每校 1000 人，约有 '+v*10+' 所学校。'];
  },'1000000÷1000＝1000，约相当于一千所这样的学校。','万人','人数');
  move('math.convert-grain-count-estimate-into-kilograms','按每克粒数估计米的质量','总数固定 30000 粒，改变每克估计粒数，比较估计质量。',30,20,40,5,v=>{
    return [pictogramGrid(v,8,(x,y,s,j)=>ellipse(x,y,4,8,sun,ochre))+typed(118,137,'一克的示例粒数'),
      '共 30000 粒','每克约 '+v+' 粒','总数 ÷ 每克',number(30000/v,1)+' g',
      '若每克约有 '+v+' 粒，质量就估为 30000÷'+v+'≈'+fixed(30000/v,1)+' 克。每克粒数估得越多，总质量估得越少。'];
  },'按每克约 30 粒，30000÷30＝1000，估重 1000 克。','粒','每克约');
  move('math.estimate-reading-volume-from-daily-time','每分钟、每天、连续多天','按每分钟约 120 字，每天 30 分钟估计。一格代表一天。',10,1,10,1,v=>{
    return [numberCards(10,5,{paint:j=>j<=v?mint:ice,write:j=>j<=v?3600:'',top:40,height:76,size:11}),
      '每分钟 120','每天约 3600','持续 '+v+' 天','约 '+v*3600+' 字',
      '先求一天 120×30＝3600 字，再乘 '+v+' 天，约为 '+v*3600+' 字。'];
  },'120×30×10＝36000，约读三万六千字。','天','持续');
  move('math.pep4a-check-calc','补回漏掉的零，积怎样变','第二个乘数 40 不变，给第一个乘数 32 添零。观察积同步变化。',0,0,2,1,v=>{
    const s=10**v;
    return [ledger([['输入','乘数','显示'],[32,40,1280],[32*s,40,1280*s]],(x,y)=>y===2&&x!==1?sun:null),
      '放大 '+s+' 倍','输入 '+32*s,'结果 '+1280*s,v===1?'符合原题':'核对输入',
      '一个乘数乘 '+s+'，另一个保持 40，积也乘 '+s+'，得到 '+1280*s+'。'];
  },'漏掉一个零，32×40 的结果应乘回 10，1280×10＝12800。','个','补零');
  edgeRounding('math.pep4a-nearest','约四万的最大整数在哪里',40000,10000,true,'45000 已进至 5 万，再小 1 的 44999 是舍到 4 万的最大整数。');
  move('math.jj4a-bn-cut-thousands','只差一次进位的场馆记录','从 6384999 开始，每次增加或减少 1 人次，看万位近似数何时改变。',6384999,6384996,6385003,1,v=>{
    const n=roundedUnit(v,10000);
    return [lastPlace(v,4),'尾数 '+v%10000,'千位 '+dig(v,3),v%10000>=5000?'进一':'舍去','约 '+n/10000+' 万',
      '保留万位，千位为 '+dig(v,3)+'，'+(v%10000>=5000?'达到进位标准。':'未达到 5。')+'近似值为 '+n/10000+' 万人次。'];
  },'6384999 的千位是 4，尾数 4999 舍去，约为 638 万人次。','人次','实际');
  edgeRounding('math.jj4a-bn-round-window','约四万六千的最小整数',46000,1000,false,'45499 舍到 45000，45500 的百位为 5，进到 46000。最小值为 45500。');
  move('math.jj4a-bn-equivalent-units','改写为万米，不改变实际距离','移动小数点，确定从米到万米需要几次十进换算。',4,1,4,1,v=>preciseWan(48070000,v,'米'),
    '48070000÷10000＝4807，准确写成 4807 万米。','位','左移');
  inspect('math.jj4a-bn-two-scales','产量表的单位已经是万个','分别查看实际数量、准确改写和表格中需要填写的整数。',['原记录','准确改写','到万位'],i=>{
    return [i===0?lastPlace(364785200,4):tile(25,57,186,38,i===1?'36478.52 万个':'产量（万个） 36479',i===1?sky:mint),
      '364785200 个','尾数 5200','千位 5','填 36479',
      ['先定位万位与紧邻的千位。','按万改写而未舍入时是 36478.52 万个。','千位达到 5，万位加 1，表头已有单位，只填 36479。'][i]];
  },'尾数 5200 进一，364785200 个约为 36479 万个。');
  inspect('math.jj4a-bn-input-check','先估两万，再检查计算器','把 396 看作 400，51 看作 50。逐个切换显示值，比较数量级。',['2016','20196','201960','2019600'],i=>{
    const n=[2016,20196,201960,2019600][i];
    return [decimalChips(n,0,46)+decimalChips(20000,0,109),'估计 20000','候选 '+n,'相差 '+abs(n-20000),i===1?'接近估值':'位数不同',
      '400×50＝20000。'+(i===1?'20196 接近这个数，复算 396×50＋396＝20196。':'候选数与 20000 的数量级不符。')];
  },'积约两万，精确结果 20196。');


  move('math.jj4a-pa-book-scale','按每本四万字估算','每个书脊是一册，每册暂按四万字计算。拖动调整册数。',8,1,10,1,v=>{
    return [r(v,j=>tile(28+18*j,41,18,76,4,tints[j%2]))+typed(118,138,'单位 · 万字'),
      v+' 本','每本约 4 万字','4 × '+v,'约 '+4*v+' 万字',
      '把每本书的实际字数近似为四万，读 '+v+' 本约有 '+4*v+' 万字。每本的实际字数未必都相同。'];
  },'4×8＝32，约三十二万字。','本','书本数');
  move('math.single-day-mass-projection','只估需要统计的那一类','可回收物按每天 12 千克，其他按 18 千克。比较同样天数下两类的估计量。',30,5,30,5,v=>{
    return [bars([12*v,18*v],['可回收','其他'],{max:600}).g,'估 '+v+' 天','可回收每天 12','12 × '+v,'约 '+12*v+' kg',
      '只看可回收物，按这天的记录估为 '+12*v+' 千克。另一类的 '+18*v+' 千克不计入。'];
  },'可回收物的估计为 12×30＝360 千克。','天','天数');
  move('math.estimate-large-count-by-representative-units','一格约二十五片，十二格有多少','小径分成 12 格。每格填入五行五列的示意叶片。',12,1,12,1,v=>{
    return [r(12,j=>{const x=40+39*(j%4),y=25+36*Math.floor(j/4);
      return b(x,y,37,34,ice,2)+(j<v?grid(x+5,y+5,6,5,5,(a,z)=>d(a,z,2.4,teal)):'')}),
      '每格约 25 片','铺 '+v+' 格','25 × '+v,'约 '+25*v+' 片',
      '每格暂按相同的 25 片估算。'+v+' 格约用 '+25*v+' 片，实际可能有差异。'];
  },'25×12＝300，整条约需 300 片。','格','已铺');
  inspect('math.round-a-decimal-cost-after-aggregation-when-the-charge-rule-counts-the-basket-as-one','整单舍入和逐项舍入相差多少','每项精确到千分位。分别模拟两种舍入次序，再核对题目约定。',['整单舍入','逐项舍入'],i=>{
    return [r(3,j=>tile(27+61*j,36,60,31,i?'0.34':'0.336',sky))+arrow([118,69],[118,94])+
      tile(46,96,144,30,i?'合 1.02 元':'1.008 → 1.01 元',i?rose:mint),
      '一共三项',i?'先记 0.34':'先合 1.008',i?'共 1.02 元':'记 1.01 元',i?'不合约定':'符合约定',
      i?'每项先舍入成 0.34 会合计为 1.02，与约定次序不同。':'0.336×3＝1.008，整单保留两位小数，第三位是 8，百分位进一。'];
  },'先求整单 1.008 元，后取到分，记录为 1.01 元。');
  inspect('math.pep5a-place-test','两个乘数都缩小十倍','从已知的 42×9 开始，分两次把乘数缩小，跟踪小数点位置。',['原式','改 42','再改 9'],i=>{
    const a=[378,37.8,3.78][i];
    return [decimalChips(a,0,55)+typed(118,113,['42×9','4.2×9','4.2×0.9'][i]),
      '积 '+a,'原来的','1/'+10**i,['近 400','近 40','近 4'][i],
      ['两个乘数都未调整。','一个乘数缩为十分之一，积也变为十分之一。','再缩一次得 3.78，它与 4 只差 0.22。'][i]];
  },'4.2×0.9＝3.78，给定选项中最接近 4。');
  move('math.pep5a-energy-cost','相同天数，耗电差怎样积累','每天用电量分别为 0.72 与 0.56 千瓦时，按用量稳定计算。',30,1,30,1,v=>{
    const q=fmt(.72*v),n=fmt(.56*v);
    return [compareBands(q,n,['甲','乙'],' 度'),'历时 '+v+' 天','每天差 0.16','总差 '+fmt(.16*v),'单位 kWh',
      '一天相差 0.72−0.56＝0.16 千瓦时。累计 '+v+' 天，差为 '+fmt(.16*v)+' 千瓦时。'];
  },'(0.72−0.56)×30＝4.8 千瓦时。','天','累计');
  move('math.pep5a-rounded-quotient','循环小数在哪一位进一','7÷6 的前几位是 1.16666…，后面的 6 继续重复。改变保留位数。',2,1,4,1,v=>decimalRounding('1.16666',v),
    '保留两位小数时，千分位 6 决定进一，结果为 1.17。','位','保留');
  move('math.bnu-five-upper-yarn-scale','每束很轻，合并成组再估','每 25 束归为一组，一束约重 0.16 克。调节束数。',250,25,250,25,v=>{
    return [numberCards(10,5,{paint:j=>j<=v/25?mint:ice,write:j=>j<=v/25?'4 g':'',top:40,height:77}),
      '每格 25 束','每格约 4 克','共 '+v/25+' 格','约 '+fmt(.16*v)+' 克',
      '25 束约重 25×0.16＝4 克。'+v+' 束有 '+v/25+' 组，估计共重 '+fmt(.16*v)+' 克。'];
  },'0.16×250＝40，约重 40 克。','束','样线');
  move('math.payment-third-decimal','单价乘长度再保留到分','每米 2.35 元。改变长度，突出计算结果的千分位。',1.5,1,2,.1,v=>{
    const n=235*Math.round(10*v),s=fixed(n/1000,3),t=roundDecimals(s,2);
    return [decimalChips(s,s.length-1,48)+b(28,99,v*89,23,sky,2)+sliderPoint([28+89*v,110],89),
      '长 '+v+' m','精确 '+s,'千分位 '+n%10,'付 '+t+' 元',
      '2.35×'+v+'＝'+s+' 元。千分位为 '+n%10+'，按题意到分应记 '+t+' 元。'];
  },'2.35×1.5＝3.525 元，按分四舍五入为 3.53 元。','m','长度');
  move('math.household-emission-unit-base','两类用量按各自因子折算','模拟表中用水固定 2 吨。改变用电量，比较两部分的估计值。',8,0,12,1,v=>{
    return [bars([v*.5,.6],['用电项','用水项'],{max:6.4}).g,'单位 kg','电 '+v*.5,'水 0.6','估计 '+fmt(v*.5+.6),
      '按练习给定因子，用电项为 '+v+'×0.5＝'+v*.5+'，用水项为 2×0.3＝0.6，合计 '+fmt(v*.5+.6)+' 千克。'];
  },'8×0.5＋2×0.3＝4.6 千克。','kWh','用电量');
  move('math.pie-chart-rounded-labels-sum-and-precision','整数百分数能否精确对应人数','总人数保持 40，调整第一组人数。检查比例是否有小数。',22,16,26,1,v=>{
    return [pie([v,40-v]),'共 40 人','男 '+v*2.5+'%','女 '+(40-v)*2.5+'%',v%2?'需小数部分':'恰为整数',
      '每人占 2.5%，'+v+' 人占 '+v*2.5+'%，余下 '+(40-v)+' 人占 '+(40-v)*2.5+'%。'+(v%2?'整数标签会有误差。':'可用整数百分数精确表示。')];
  },'男生 22÷40＝55%，女生 18÷40＝45%，两项均无舍入误差。','人','男生');
  move('math.pep6b-water-price','用已知总价找每吨价格','题设使用固定单价。九吨共三十六元，增加一吨就多一格。',13,6,15,1,v=>{
    return [numberCards(15,5,{write:j=>j<=v?4:'',paint:j=>j>v?ice:j<=9?sky:mint}),
      '每吨 4 元','用 '+v+' 吨','4 × '+v,'费用 '+4*v+' 元',
      '先用 36÷9 得到每吨 4 元。按这个单价，'+v+' 吨需 '+4*v+' 元。'];
  },'36÷9×13＝52 元。','吨','用量');
  move('math.estimate-water-loss-from-timed-samples','把三次记录拉平','每次都是一分钟。从较高的第二柱向第一柱移量，保持三柱总和不变。',0,0,2,1,v=>{
    const a=[18+v,22-v,20],s=bars(a,['一','二','三'],{max:25});
    return [s.g+dashed([49,s.Y(20)],[217,s.Y(20)],orange,2),
      '总量 60 mL','移动 '+v+' mL','时间 3 分钟',v===2?'已平分':'总量不变',
      '移量只是图中的均分操作。三次始终合计 '+a.join('＋')+'＝60 毫升，平均每分钟 60÷3＝20 毫升。'];
  },'总量除以总时间，60÷3＝20 毫升每分钟。','mL','移量');
  move('math.width-ratio-rounding','短边除以长边，看第四位','按比例画出 21 厘米和 34 厘米。改变小数保留位数。',3,1,4,1,v=>{
    const s='0.617647',q=roundDecimals(s,v);
    return [b(51,21,136,84,sky,1,teal,2.1)+l(51,21,51,105,orange,4)+
      mathBoxes([...s].map((z,j)=>[z,j===v+2?sun:ice]),124,177,118,25),
      '21÷34','0.617647…','后一位 '+s[v+2],'约 '+q,
      '用较短的 21 除以较长的 34。保留 '+v+' 位小数，看紧跟的 '+s[v+2]+'，得 '+q+'。'];
  },'21÷34＝0.617647…，第四位为 6，保留三位小数取 0.618。','位','保留');
  move('math.bnu-seven-upper-mountain','沿高度阶梯累计温度变化','只按题中模型，每级升高 200 米，温度降低 1.2℃。改变上升高度。',800,0,1200,200,v=>{
    const q=v/200;
    return [r(6,j=>b(31+29*j,113-16*j,29,16*(j+1),j<q?mint:ice,0,paper,.9))+
      mark([31+29*q,129-16*q],orange,5),
      '上升 '+v+' m','共 '+q+' 级','每级 −1.2℃','变化 '+fmt(-1.2*q)+'℃',
      '升高分成 '+q+' 个 200 米。模型中温度变化为 '+q+'×(−1.2)＝'+fmt(-1.2*q)+'℃。'+(q?'负号表示下降。':'没有上升就没有变化。')];
  },'800÷200＝4 段，下降 4.8℃，变化量为 −4.8℃。','m','升高');
  move('math.bnu-seven-upper-rounding','保留十分位要检查哪一格','在 37.468 的十分位和百分位之间切换，比较两次保留结果。',1,1,2,1,v=>decimalRounding('37.468',v),
    '保留十分位，看百分位的 6，十分位进一后是 37.5。','位','保留');
  move('math.round-the-final-value-of-a-radical-expression-after-exact-evaluation','先合并同类根式，最后舍入','√20＝2√5。蓝色两份和绿色一份长度都是 √5。调整最终记录精度。',2,1,4,1,v=>{
    const s='6.708203',n=roundDecimals(s,v);
    return [splitBar(26,35,186,33,[1,1,1],[sky,sky,mint],['√5','√5','√5'])+
      mathBoxes([...s].map((a,j)=>[a,j===v+2?sun:ice]),111,184),
      '和 3√5','6.708203…','看 '+s[v+2],'约 '+n,
      '先精确相加得到 3√5，保留 '+v+' 位小数时看下一位 '+s[v+2]+'，最后约为 '+n+'。'];
  },'3√5≈6.70820，千分位为 8，到百分位取 6.71。','位','保留');
  move('math.bnu-eight-upper-rounding','先把给定近似值完整相加','先算 1.4142＋3.1416。保留位数作用于和，观察舍入点。',2,1,3,1,v=>{
    const s='4.5558',n=roundDecimals(s,v);
    return [ledger([['√2',1.4142],['π',3.1416],['和',s],['取近似',n]],(x,y)=>y===3?mint:null,{head:false}),
      '和 '+s,'保留 '+v+' 位','看 '+s[v+2],'约 '+n,
      '按给出的两个近似值求和为 4.5558。第 '+(v+1)+' 位是 '+s[v+2]+'，将第 '+v+' 位进一得到 '+n+'。'];
  },'1.4142＋3.1416＝4.5558，千分位为 5，记录到百分位是 4.56。','位','保留');


  move('math.historical-unit-chain','从步到尺，再从尺到寸','按题中旧制换算。每排一步，每个区块是一尺，每尺分十寸。',2,1,4,1,v=>{
    return [r(v,j=>r(5,k=>b(26+37*k,30+j*26,37,20,tints[k%2],1,ink,.8)+r(9,m=>l(26+37*k+3.7*(m+1),42+j*26,26+37*k+3.7*(m+1),50+j*26,ink,.6)))),
      v+' 步','每步 5 尺','合 '+5*v+' 尺','合 '+50*v+' 寸',
      '只按本题约定，先把 '+v+' 步乘 5，再把 '+v*5+' 尺乘 10，得 '+v*50+' 寸。'];
  },'2 步＝10 尺＝100 寸。','步','长度');
  move('math.compare-historical-measures-by-the-standard-behind-the-unit','都叫一升，实际容量相等吗','两地各取一个平满量器，示例底面积相等。改变乙的内高，观察容积。',6,3,8,1,v=>{
    return [r(2,j=>{const h=(j?v:5)*10,x=45+86*j;
      return b(x,112-h,56,h,j?mint:sky,0)+wire([[x,112-h],[x,112],[x+56,112],[x+56,112-h]])+txt(x+28,132,j?'乙一升':'甲一升',74,ink,13)}),
      '高度示例','甲 5 格','乙 '+v+' 格',v===5?'此例相同':v>5?'乙容量较大':'甲容量较大',
      '甲高 5 格，乙高 '+v+' 格。同底面积的量器容积随内高变化。两地虽都把读数叫作一升，还要核对实际单位容量。'];
  },'需要先比较两个量器的实际容量，或用统一标准量器复量。','格','乙内高');
  inspect('math.classify-a-historical-unit-by-the-quantity-measured','同一袋粮，量的是哪个量','切换展品。看每件工具测量的是长度、轻重或容积。',['尺','秤','斗'],i=>{
    return [i===0?b(28,57,180,37,sun,2,ink,1.7)+r(21,j=>l(28+9*j,57,28+9*j,j%5===0?79:69,ink,1.4)):
      i===1?scaleBeam(0,(x,y,j)=>tile(x-24,y-30,48,30,j?'砝码':'粮食',j?sky:sun)):
      polygon([[48,43],[188,43],[161,117],[75,117]],sun,ink)+r(7,j=>d(58+20*j,51,6,gold)),
      '按资料卡',['尺、寸','斤、两','斗'][i],['比较长短','比较轻重','量占据空间'][i],['长度','轻重','容量'][i],
      ['尺用来量长度。','用秤比较粮食的轻重。','斗用于盛装粮食，测量能装多少，归在容量一栏。'][i]];
  },'按资料分类，斗用来量容量。',2);
  move('math.separate-a-literal-quantity-in-an-idiom-from-a-measurement','把约定的一钧放大一千倍','按课堂资料约定，每钧只在本题中按 15 千克换算。连续放大十倍。',3,0,3,1,v=>{
    return [powerSteps(15,v),'每钧 15 kg','数量 '+10**v+' 钧','15×'+10**v,'合 '+15*10**v+' kg',
      '本题 '+10**v+' 钧表示 '+10**v+' 份 15 千克，因此为 '+15*10**v+' 千克。'];
  },'按给定标准，千钧折合 1000×15＝15000 千克。','','乘十次数');
  move('math.spot-a-missing-rate-in-a-historical-measure-conversion','三丈和九米还缺哪个依据','试设一丈的米数，检查什么换算标准才能使 3 丈折成 9 米。本图不指定历史进率。',3,2,4,.5,v=>{
    return [r(3,j=>tile(29+j*v*15,39,v*15,29,v,sky))+tile(29,92,135,28,'9 米',mint),
      '试设 '+v+' 米','3 丈折 '+v*3+' 米',v*3+rel(v*3,9)+'9','实际标准待查',
      '若按一丈 '+v+' 米，三丈换算结果为 '+v*3+' 米。检验原资料需要补查它实际采用的进率。'];
  },'应核实原资料规定 1 丈等于多少米，不能仅凭两个结果判断标准。','米','每丈假设');
  inspect('math.pair-an-instrument-and-unit-with-a-display-measurement','给书桌选量具和单位','要量的是沿桌边的距离。切换工具，观察对应的量。',['卷尺','量杯','电子秤','钟表'],i=>{
    return [b(38,52,156,23,sun,2,ink,1.5)+l(50,75,50,125,ink,5)+l(181,75,181,125,ink,5)+
      (i===0?l(38,36,194,36,teal,3)+r(17,j=>l(38+j*9.75,36,38+j*9.75,26,teal,1.1)):tile(68,91,95,31,['','毫升','克','分钟'][i],ice)),
      '目标 · 长度',['卷尺','量杯','电子秤','钟表'][i],['厘米','毫升','克','分钟'][i],['长度','容量','质量','时间'][i],
      i?'该工具测量的是'+['','容量','质量','时间'][i]+'，不能直接测桌边的长度。':'将卷尺沿桌边，两端刻度的差表示长度，可以用厘米记录。'];
  },'量书桌长度应选卷尺和厘米。');
  move('math.normalize-storage-units-before-estimating-large-data-volumes','先合计 KiB，再换字节','每份记录 2 KiB。每列代表 10 份，拖动数量观察两级换算。',50,10,60,10,v=>{
    return [arrangeDots(v,v/10,{square:true}),v+' 份','每份 2 KiB','共 '+2*v+' KiB',2048*v+' 字节',
      v+'×2＝'+2*v+' KiB。题目约定 1 KiB＝1024 字节，因此共有 '+v*2048+' 字节。'];
  },'50×2×1024＝102400 字节。','份','记录');
  move('math.model-two-period-multiplicative-change-with-one-constant-rate','每轮多一成，基数跟着变','起初有 200 人次。每轮用上一轮的总量计算新增量。',2,0,2,1,v=>{
    const a=[200,220,242];
    return [bars(a.map((n,j)=>j<=v?n:0),['初始','一轮','二轮'],{max:270,values:false}).g,
      '第 '+v+' 轮','总量 '+a[v],'本轮增 '+(v?a[v]-a[v-1]:0),'增长 10%',
      v?'由 '+a[v-1]+' 人次增加一成，多出 '+(a[v]-a[v-1])+' 人次，本轮共有 '+a[v]+' 人次。':'起始 200 人次，第一轮按 200 的 10% 增加。'];
  },'200×1.1×1.1＝242 人次。','','已过轮数');
  inspect('math.compare-two-period-percentage-declines-separately-from-average-absolute-drops','平均少用量和等效下降率','两种模型首尾都为 200 和 162 千克。比较中间值是否一样。',['每期等量减','每期等率减'],i=>{
    const n=i?180:181;
    return [bars([200,n,162],['开始','一期','二期'],{max:230}).g,'两期少 38 kg',
      i?'先减 20':'先减 19',i?'再减 18':'再减 19',i?'每期降 10%':'平均少 19 kg',
      i?'每期乘 0.9，200 变为 180 再变为 162。下降量不同，等效下降率相同。':'两期平均每期少 19 千克，不能把有单位的 19 直接写成 19%。'];
  },'平均每期少 19 千克，等效保留率 √(162/200)＝0.9，下降率为 10%。');
  move('math.separate-current-and-cumulative-totals-in-two-round-branching','每人邀请两人，谁能参与本轮','蓝点是本轮开始前已加入的人，绿点是本轮新成员。新成员下一轮才能邀请。',2,1,3,1,v=>{
    const n=3**(v-1);
    return [pictogramGrid(n,3,(x,y,s)=>at(x,y,d(-12,0,5,blue)+wire([[10,-8],[-12,0],[10,8]],muted,1.4)+d(10,-8,5,teal)+d(10,8,5,teal),s/39)),
      '第 '+v+' 轮','原来 '+n+' 人','新增 '+2*n+' 人','累计 '+3*n+' 人',
      '本轮开始时有 '+n+' 人，每人邀请 2 名新人，共新增 '+2*n+' 人，加上原成员才是累计人数。'];
  },'第一轮过后共 3 人，第二轮新增 3×2＝6 人，累计 9 人。','','轮次');
  inspect('math.distinguish-the-second-year-level-from-the-two-year-increase','今年新增不能重复用最初的基数','把每年开始时的株数和新增株数分开记录。',['第一年','第二年'],i=>{
    const n=i?220:200;
    return [splitBar(25,52,184*n/220,46,[n,n/10],[sky,sun],[n,n/10]),
      '原有 '+n+' 株','按 10% 增加','新增 '+n/10+' 株','年末 '+(n+n/10)+' 株',
      i?'第二年只算 220 的 10%，新增 22 株。242 是年末总量。':'第一年新增 20 株，年末总数为 220，这是第二年计算的基数。'];
  },'第二年新增 220×10%＝22 株。');
  inspect('math.pep1a-chain-first','第一步的和不是最后的和','依次把三组圆点合起来。看哪一步刚好把 2 和 4 圈在一起。',['原三组','先算 2＋4','再加 3'],i=>{
    return [r(9,j=>d(38+20*j,76,8,j<2?blue:j<6?teal:orange))+
      (i?b(26,57,i===1?124:184,38,'none',7,ink,2):''),
      '2＋4＋3',i?'第一步 6':'2、4、3',i===2?'第二步 9':'','求第一步',
      ['三个加数依次是 2、4、3。','先合前两组，框里 2＋4＝6 个。','把最后的 3 加上得 9，题目只问前一步。'][i]];
  },'第一步算 2＋4，得数是 6。');
  inspect('math.explain-and-check-a-math-result','从总价中去掉一本来验算','整条表示 319 元，点选要去掉的那本书，找回另一本的价格。',['去 146','去 173'],i=>{
    const a=i?173:146;
    return [splitBar(25,52,185,47,[146,173],i?[sky,ice]:[ice,mint],[146,173]),
      '合计 319 元','减去 '+a,'剩 '+(319-a),i?'得到第一本':'得到第二本',
      '从 319 减去 '+a+' 得 '+(319-a)+'。要验出 173，应去掉价格为 146 元的那一本。'];
  },'319−146＝173。');
  inspect('math.switch-the-given-and-unknown-count-in-a-part-whole-story','改变问题后，哪些数要给出来','切换未知量。上午和下午组成全天，橙色框表示要找的数。',['求全天','求下午','求上午'],i=>{
    return [tile(28,28,180,36,i?'全天 280':'全天 ？',i?sky:sun)+tile(28,83,82,38,i===2?'上午 ？':'上午 128',i===2?sun:mint)+
      tile(110,83,98,38,i===1?'下午 ？':'下午 152',i===1?sun:mint),'上午＋下午','等于全天',['128＋152','280−128','280−152'][i],
      '得 '+[280,152,128][i]+' 张',
      ['知道两段才能合计。','将全天 280 张和上午 128 张作为条件，就能反求下午。','给出全天与下午则可反求上午。'][i]];
  },'应给出全天 280 张和上午 128 张，下午为 280−128＝152 张。',1);
  inspect('math.preserve-the-total-when-reversing-an-operation-without-recomputing','从和里取走哪一块','蓝色和绿色两部分合为 643。选择要取走的数，检查剩余量。',['去 375','去 268','全取走'],i=>{
    const n=[375,268,643][i];
    return [splitBar(25,53,186,43,[375,268],[i===1?sky:ice,i===0?mint:ice],[375,268]),
      '原和 643','取走 '+n,'余 '+(643-n),i?'不等于 268':'等于 268',
      '643−'+n+'＝'+(643-n)+'。已知两个加数的和，减去其中一个加数就得到另一个。'];
  },'643−375＝268，方框中应填 375。');
  inspect('math.reverse-a-two-stage-machine-in-reverse-order','先撤销最后做的一步','结果 68，倒着找原数，再按原来顺序验算。',['原步骤','逆推','验算'],i=>{
    return [i?i===1?flowCue(68,17,10,'÷4','−7'):flowCue(10,17,68,'＋7','×4'):flowCue('？','？',68,'＋7','×4'),
      '结果 68','先撤销 ×4','再撤销 ＋7',i?'原数 10':'倒着想',
      ['原操作最后一步乘 4，逆推要先除以 4。','68÷4＝17，17−7＝10。','用 (10＋7)×4＝68 核实。'][i]];
  },'逆运算顺序与原来相反，68÷4−7＝10。');
  const tell=(v,n)=>arrangeDots(n,Math.min(n,4),{colours:j=>j<2**(v-1)?blue:teal,marks:true,dotSize:8});
  move('math.prove-minimum-notification-rounds-by-doubling-and-constructing-a-schedule','最少几轮能让十个人知道','前几轮尽量多通知。达到 10 人就停止，蓝色是原已知者，绿色是新增者。',3,0,4,1,v=>{
    const n=Math.min(10,2**v),q=v?2**(v-1):1;
    return [tell(v,n),'第 '+v+' 轮','开始 '+q+' 人','新增 '+(n-q)+' 人','累计 '+n+' 人',
      v===4?'上一轮最多有 8 人，本轮只需其中 2 人各通知一个新人即可达到 10 人。':'此时最多 '+n+' 人知道，离 10 人还差 '+(10-n)+' 人。新人要到下一轮才能通知。'];
  },'三轮最多 8 人，第四轮可达到 10 人，至少四轮。','','已过轮次');
  move('math.cascade-notification-capacity','通知人数的翻倍上限','开头为一人。每位知情者都通知一名不同的新人，观察每分钟最多知道的总人数。',3,0,4,1,v=>{
    const n=2**v;
    return [tell(v,n),'第 '+v+' 分钟','新增 '+(v?n/2:0),'总数 '+n,'已含班长',
      v?'上一分钟最多 '+n/2+' 人，新增最多 '+n/2+' 人，本分钟末最多 '+n+' 人。':'还未开始通知，只有班长知道。'];
  },'依次为 1、2、4、8，三分钟后最多 8 人，已包括班长。','分钟','时间');
  move('math.test-visual-length-illusions-by-endpoint-readings','忽略箭头，按端点刻度量','上段保持 13 到 67。拖动下段整体平移，对照两组端点的差。',25,8,30,1,v=>{
    const X=q=>27+q*2.12;
    const track=(z,y,s)=>l(X(z),y,X(z+54),y,blue,2.8)+r(2,j=>{const a=X(z+j*54),q=(j?1:-1)*s;
      return wire([[a+q,y-9],[a,y],[a+q,y+9]],teal,2.5)+txt(a,y-15,z+j*54,29,ink,12)});
    return [track(13,53,11)+track(v,120,-11)+l(X(0),77,X(86),77,ink,1.3)+r(87,j=>l(X(j),77,X(j),j%5?81:86,ink,.65))+sliderPoint([X(v+27),120],2.12),
      '上 67−13','下 '+(v+54)+'−'+v,'均长 54 mm','相差 0 mm',
      '下段为 '+(v+54)+'−'+v+'＝54 毫米。移动整段没有改变端点间距。箭头开口会影响直观印象，实际长度用两端刻度之差计算。'];
  },'67−13＝79−25＝54，两段相差 0 毫米。','mm','第二段起点');
  move('math.bnu-seven-upper-comparelines','从同一个 O 量到 A 和 B','OA 始终 13 厘米。水平拖动 B，比较重合部分和不重合部分。',8,1,12,1,v=>{
    return [arrow([30,79],[215,79],ink)+trace([30,79],[199,79],blue)+trace([30,79],[30+13*v,79],teal)+
      named([30,79],'O',0,21)+named([199,79],'A',0,21)+pointLabel([30+v*13,79],'B',0,-24)+sliderPoint([30+13*v,79],13),
      'OA＝13 cm','OB＝'+v+' cm','13−'+v,'AB＝'+(13-v)+' cm',
      'B 在 O 与 A 之间，重合的是 OB。用 OA 减去 OB 得到 AB＝'+(13-v)+' 厘米。'];
  },'同一射线上 13−8＝5 厘米。','cm','OB');


  // Duration is represented only by distances on a silent time axis.
  move('math.place-a-rhythmic-sequence-on-an-elapsed-beat-axis','边界时刻和最后的结束时刻','从零开始，第一段长 1，末段长 2。调整中间一段的长度。',.5,.5,2,.5,v=>{
    const a=axisLab(0,5,.5,{labels:[0,1,2,3,4,5],y:96});
    return [a.g+splitBar(36,50,a.s*(3+v),37,[1,v,2],[sky,mint,sun])+sliderPoint(a.point(v+1,67),a.s),
      '第一段 1 拍','第二段 '+v+' 拍','第三段起 '+(1+v),'全段末 '+(3+v),
      '第三段从前两段的合计 '+(1+v)+' 拍处开始。再加 2 才是结束时刻。'];
  },'从时刻 0 计，1＋0.5＝1.5，第三段从 1.5 拍处开始。','拍','中间段');
  move('math.encode-a-single-melody-as-a-step-graph-with-rests','纵值固定，时长画在哪个方向','坐标图横轴按拍计，纵轴为题中标值。保持纵值 5，从时刻 1 开始。',2,1,4,1,v=>{
    const X=n=>49+n*30;
    return [arrow([38,113],[213,113],ink)+arrow([49,121],[49,24],ink)+r(6,j=>txt(X(j),133,j,23,ink,12))+
      txt(32,51,'5',23)+dashed([49,46],[79,46])+trace([79,46],[X(1+v),46],blue)+
      [1,v+1].map(j=>dashed([X(j),46],[X(j),113])).join('')+sliderPoint([X(v+1),46],30),
      '纵值 5','始点 1','时长 '+v,'终点 '+(v+1),
      '纵值保持 5，所以用水平线段。横向长度是 '+v+' 拍，右端坐标是 '+(1+v)+'。'];
  },'起点 (1,5)，终点 (3,5)，连接成水平线段。','拍','持续');
  move('math.align-two-melody-time-axes-by-changing-origin-and-time-unit','平移整组时间，时长不变','甲的边界为 0、1、3 秒。将乙的三个边界一起左移，观察对应点。',0,0,4,1,v=>{
    const n=4-v,X=q=>32+24*q;
    return [r(2,j=>splitBar(X(j?n:0),37+j*48,72,20,[1,2],[sky,mint])+[0,1,3].map(k=>txt(X(k+(j?n:0)),72+j*48,k+(j?n:0),19,ink,12)).join(''))+
      sliderPoint([X(n+3),94],-24),'乙左移 '+v+' 秒','前段 1 秒','后段 2 秒',v===4?'边界重合':'长度不变',
      '乙现在从 '+n+' 秒开始。所有边界同时减 '+v+'，相邻时刻的差不变。'];
  },'从 4、5、7 都减 4，得 0、1、3。时长相同，各为 1 秒和 2 秒。','秒','左移');
  move('math.locate-a-counterexample-in-a-peer-review-of-a-rhythm-timeline','时间轴上哪里应该断开','前段从 0 开始，后一段从 3 开始。拖动前段的终点，为中间留出 1 拍空白。',3,1,3,1,v=>{
    const a=axisLab(0,4,1,{y:96});
    return [a.g+trace(a.point(0,57),a.point(v,57),blue,10)+trace(a.point(3,57),a.point(4,57),teal,10)+
      sliderPoint(a.point(v,57),a.s),'前段 '+v+' 拍','后段起 3','中间空 '+(3-v)+' 拍',v===2?'符合记录':'调整终点',
      '前段结束于 '+v+'，到 3 之间'+(v===3?'没有空白。':'相差 '+(3-v)+' 拍。')+'目标是保留一拍空白。'];
  },'第一段到时刻 2 为止，2 至 3 之间空一拍，后一段从 3 开始。','拍','前段终点');
  inspect('math.bnu-three-lower-pack-swap','花朵必须恰好二十四朵','选择大包和小包的组合，按每包的实际朵数点清。',['三大','两大两小','一大三小','四小'],i=>{
    const [a,z]=[[3,0],[2,2],[1,3],[0,4]][i],n=a*9+z*3;
    return [r(a+z,j=>b(27+47*j,36,43,85,j<a?sky:mint,4)+r(j<a?9:3,k=>d(36+47*j+k%3*12,53+Math.floor(k/3)*24,5,orange))),
      '大包 '+a+' 个','小包 '+z+' 个','共 '+n+' 朵',n===24?'可以比价':'数量不合',
      a+'×9＋'+z+'×3＝'+n+' 朵。'+(n===24?'满足恰好 24 朵，才可进入比价。':'离 24 朵相差 '+abs(n-24)+' 朵。')];
  },'两大包和两小包有 18＋6＝24 朵。');
  inspect('math.sh54-3a-list-pairs-within-a-budget','两件不同商品能否不超一百元','三种不同组合都试一次。竖线是 100 元上限。',['包与杯','包与灯','杯与灯'],i=>{
    const [a,z]=[[58,43],[58,51],[43,51]][i],n=a+z;
    return [splitBar(28,56,1.65*n,42,[a,z],[sky,mint],[a,z])+l(193,34,193,118,orange,3)+txt(193,134,'100',42),
      '两件合计',a+'＋'+z,n+' 元',n>100?'超 '+(n-100)+' 元':'余 '+(100-n)+' 元',
      '合计 '+n+' 元，'+(n>100?'超过 100 元，排除。':'符合最多 100 元的限制。')];
  },'买杯和灯共 43＋51＝94 元，其余两种都超过 100 元。');
  move('math.compare-feasible-lesson-menus-by-a-stated-objective-and-report-ties','先筛预算，再比较指标','调整代币预算。蓝色柱在预算内，橙色柱超预算，绿色柱是可行方案中的最大指标。',9,7,10,1,v=>{
    const cost=[8,9,10,7],scores=[9,11,12,8],best=[3,0,1,2][v-7];
    return [bars(scores,['甲','乙','丙','丁'],{max:14,paint:j=>j===best?teal:cost[j]<=v?blue:orange}).g,
      '预算 '+v,'费用 8 9 10 7','选 '+'甲乙丙丁'[best],'指标 '+scores[best],
      '先排除超过 '+v+' 代币的选项。剩下的方案中，'+'甲乙丙丁'[best]+'的指标最高，为 '+scores[best]+'。'];
  },'丙的指标虽高但需 10 代币。预算为 9，选指标为 11 的乙。','枚','预算');
  inspect('math.minimize-boat-hire-cost-with-spare-seats-and-whole-boats','先满足八人容量，再比较租金','一格表示一个位置。蓝色已用，灰色空余。比较几种租用方案。',['一大','两小','一大一小','两大'],i=>{
    const a=[[6],[4,4],[6,4],[6,6]][i],n=sum(a),cost=sum(a.map(v=>v===4?24:30));
    return [r(a.length,j=>r(a[j],k=>tile(27+30*k,35+47*j,30,39,'',k+(j?a[0]:0)<8?sky:ice))),
      '可坐 '+n+' 人','租金 '+cost+' 元',n<8?'不够坐':'容量够',i===1?'够且最低':'继续比较',
      n<8?'单船最多六人，不能容纳全部八人。':'有 '+n+' 个位置，共需 '+cost+' 元。两条小船已恰好够用，租金也最低。'];
  },'两条小船坐 8 人，需 24×2＝48 元，低于 54 和 60 元。');
  move('math.infer-rider-count-from-two-fleet-plans-only-when-the-full-seat-condition-is-known','把二十八个位置换成小车','每一排代表一辆七座小车，改变替换车辆数。原车与小车都要坐满。',3,1,5,1,v=>{
    return [arrangeDots(7*v,7,{marks:true}),'每车 7 座','共 '+7*v+' 座','原车 28 座',v===4?'人数不变':v<4?'座位不足':'不能满座',
      '接送的人数必须相同。'+v+' 辆小车坐满是 '+v*7+' 人，'+(v===4?'正好等于 28 人。':'与原车相差 '+abs(28-v*7)+' 人。')];
  },'28÷7＝4，需要 4 辆小车。','辆','小车');
  move('math.pep4a-affordable','两千元买书架还能剩多少','每个 128 元，橙色格表示已选择的书架。改变数量后看总价与余额。',15,10,16,1,v=>{
    const q=2000-128*v;
    return [numberCards(16,4,{paint:j=>j<=v?sun:ice,write:j=>j<=v?128:'·'}),'预算 2000 元','买 '+v+' 个','总价 '+128*v,q>=0?'余 '+q+' 元':'缺 '+(-q)+' 元',
      '先算 '+v+'×128＝'+v*128+' 元。'+(q>=0?'扣除后余 '+q+' 元。':'总价超过预算 '+(-q)+' 元。')];
  },'128×15＝1920 元，2000−1920＝80 元。','个','书架');
  move('math.jj4a-choose-load','最后一车不满也要算一次','每车次最多装 32 箱。每格显示一次实际运量，先尽量装满。',21,19,23,1,v=>{
    const z=684-32*v;
    return [numberCards(24,6,{paint:j=>j>v||j>22?ice:j===22?sun:sky,write:j=>j>v||j>22?'':j===22?12:32}),
      '计 '+v+' 车次','载量上限 '+32*v,'待运 '+Math.max(0,z)+' 箱',v===22?'恰为最少':z>0?'未运完':'有多余车次',
      z>0?'即使每次装满，还有 '+z+' 箱待运。':'装满二十一次后还剩 12 箱，再增加一次就能全部运完。'];
  },'684＝32×21＋12，至少需要 22 车次。','次','车次');
  move('math.jj4a-album-select','二十一页放满以后还剩几张','前 21 页已放满 168 张。改变照片总量，观察第 22 页是否需要。',172,168,176,1,v=>{
    return [numberCards(8,4,{paint:j=>j<=v-168?mint:ice,write:j=>j<=v-168?168+j:'·',top:40,height:78}),
      '总量 '+v+' 张','前 21 页 168','另有 '+(v-168)+' 张','至少 '+Math.ceil(v/8)+' 页',
      v===168?'正好 21 页，没有新的照片。':'剩下 '+(v-168)+' 张照片仍要放进新的一页，不能把余数丢掉。'];
  },'172÷8 商 21 余 4，至少 22 页。','张','照片总量');
  move('math.whole-bus-price-comparison','先够人数，再算租车费用','只用每辆 45 座的车。改变车辆数，与 180 人比较。',3,1,5,1,v=>{
    return [r(v,j=>tile(28,24+j*22,182,21,'45 座 · 600 元',j<4?sky:sun,ink,12)),
      '共 '+45*v+' 座','需要 180 座','费用 '+600*v,v===4?'刚好坐满':v<4?'还差 '+(180-45*v)+' 座':'有空位',
      '按 '+v+' 辆计算，座位 '+45*v+' 个，费用 '+v*600+' 元。要选满足人数的最少车辆。'];
  },'180÷45＝4，4×600＝2400 元。','辆','车辆');
  inspect('math.term-deadline-screen','到期时间不能晚于使用日期','按课堂模拟规则，只有到期后才能取。竖线标出两年后的目标时刻。',['3 年','2 年','5 年'],i=>{
    const n=[3,2,5][i],a=axisLab(0,5,1);
    return [a.g+l(a.pos(2),31,a.pos(2),90,orange,3)+trace(a.point(0,54),a.point(n,54),teal,8)+mark(a.point(n,54)),
      '需要时刻 2 年','期限 '+n+' 年',n===2?'恰好到期':'晚 '+(n-2)+' 年',n===2?'符合':'不符合',
      n===2?'到使用日时正好满足题设的到期条件。':'按模型，到第 2 年时仍未到期。'];
  },'给定期限中只有 2 年在目标日期已经到期。');
  inspect('math.lunch-response-bases','票数多，比例也一定高吗','比较原始票数与统一到 100% 的比例条。蓝色为喜欢票。',['按票数','按比例'],i=>{
    return [r(2,j=>splitBar(27,37+j*56,i?180:j?120:180,31,j?[16,4]:[21,9],[sky,ice],
      [i?j?'80%':'70%':j?16:21,j?4:9].map((q,k)=>i&&k?'':q))),
      '周一 21/30','周二 16/20',i?'70% 和 80%':'21 和 16',i?'周二率高':'周一票多',
      i?'周一喜欢率 70%，周二喜欢率 80%，分母不同要比较相应比率。':'总有效票数分别为 30 和 20，只看喜欢票数会误判。'];
  },'周二 16÷20＝80%，高于周一 21÷30＝70%。');
  move('math.select-least-cost-transport-under-time-limit','限时内选择费用最低的方案','改变可用时间，表中绿色是符合时限且费用最低的方式。',35,20,45,5,v=>{
    const k=v>=40?0:v>=30?1:2,rows=[['步行',40,0],['公交',30,2],['地铁',20,4]];
    return [ledger([['方式','分钟','费用'],...rows],(x,j)=>!j?null:j===k+1?mint:rows[j-1][1]>v?rose:ice),
      '限时 '+v+' 分钟','选 '+rows[k][0],'用时 '+rows[k][1]+' 分','费用 '+rows[k][2]+' 元',
      '先排除超过 '+v+' 分钟的选项。符合限时的方式中，'+rows[k][0]+'费用最低。'];
  },'步行超时，公交和地铁都满足要求，公交只需 2 元。','分钟','时限');
  inspect('math.test-itinerary-deadline-and-spending-per-person','时间与费用都不能超上限','选择一条记录。分别核对返校时间和每人费用，相等也算达标。',['16:00','15:45','16:05'],i=>{
    const a=['16:00','15:45','16:05'][i],v=[80,82,75][i];
    return [ledger([['项目','上限','记录'],['返校','16:00',a],['费用',80,v]],(x,j)=>x===2&&j?i===3-j?rose:mint:null),
      '两项都要满足',i===2?'晚 5 分钟':'准时',i===1?'多 2 元':'未超支',i===0?'达标':'排除',
      ['两项正好等于上限，都符合。','虽提前返校，但费用已经超支。','费用不超，返校时间却晚了五分钟。'][i]];
  },'16 时返校且每人花费 80 元，两个条件都符合。');
  move('math.check-room-upgrades-by-preserving-beds-and-room-count','仍住四间，为什么总价下降','以四间双人房为例。每次把两间双人房替换成一间单人房和一间三人房。',1,0,2,1,v=>{
    const a=v===0?[2,2,2,2]:v===1?[1,3,2,2]:[1,3,1,3];
    return [r(4,j=>b(27+j*46,36,43,64,tints[a[j]-1],4)+r(a[j],k=>d(48+j*46,49+18*k,6.6,teal))+
      txt(48+j*46,122,[0,90,150,190][a[j]],39)),
      '共 8 人','住满 4 间','费用 '+(600-20*v),'比原省 '+20*v,
      '已换 '+v+' 次，当前房费为 '+(600-v*20)+' 元。每替换一次，人数与房间数都不变。两间双人房共 300 元，换成 90＋190＝280 元，因此每次省 20 元。'];
  },'替换一次，费用减少 300−280＝20 元。','次','替换');
  move('math.bnu-eight-lower-network','从中心向三个村庄分别直连','三村到中心距离相同。改变共同距离，比较三段总长。示意中只计直连路径。',4,2,6,1,v=>{
    return [r(3,j=>{const A=orb(-90+j*120,v*8);return trace(centre,A,shades[j],3)+mark(A,shades[j],6)})+mark(centre,ink,5),
      '三条线路','每条 '+v+' km','3 × '+v,'共 '+3*v+' km',
      '从中心到三村各有一段，三段互不重叠。把共同距离 '+v+' 千米乘以 3。'];
  },'三个村庄各需 4 千米线路，共 3×4＝12 千米。','km','共同距离');
  move('math.bnu-seven-upper-zero','不能随意把等号两侧的 x 约掉','移动 x，看 4x 与 9x 在数轴上何时重合。',2,-3,3,1,v=>{
    const a=axisLab(-27,27,9,{labels:[-27,0,27]});
    return [a.g+a.stem(9*v,teal,40,6)+a.stem(4*v,orange,65,4),'x＝'+v,'4x＝'+4*v,'9x＝'+9*v,v===0?'恰好相等':'右减左 '+5*v,
      '从右式减去左式得到 5x＝'+v*5+'。'+(v?'差不为零，两式不相等。':'x 为零时等式成立，不能除以这个可能为零的因式。')];
  },'移项得 5x＝0，解得 x＝0。');
  move('math.use-the-inverse-product-to-explain-zero-dividend-and-impossible-zero-divisor','零个物品平均分成七份','尝试每份不同数量，用乘法检查能否回到总数 0。',1,0,3,1,v=>{
    return [r(7,j=>b(26+27*j,40,25,76,ice,4,smoke,1)+r(v,k=>d(38.5+27*j,55+22*k,7,teal))),
      '7 份','每份 '+v,'合计 '+7*v,v===0?'总数是零':'不符合',
      '若每份有 '+v+' 个，七份合计 '+7*v+'。只有每份为零，乘回去才得到 0。'];
  },'0×7＝0，且除数 7 不为零，所以 0÷7＝0。','个','每份');
  inspect('math.locate-zero-before-shortening-a-product-chain','含零的乘积遇到非零除数','依次折叠乘除法。观察每个结果传给下一步的数。',['乘 0','乘 −9','除以 11'],i=>{
    return [tile(23,36,191,34,['(−37)×0','0×(−9)','0÷11'][i],sky)+arrow([118,73],[118,96])+tile(86,98,64,30,0,mint),
      '从左到右','含零乘积','除数 11≠0','结果 0',
      ['−37 与 0 的乘积为 0。','0 再乘 −9 仍等于 0。','除数 11 非零，0 除以 11 也为 0。'][i]];
  },'先得乘积 0，再除以非零数 11，结果仍为 0。');
  move('math.pep4b-endpairs','从首尾逐步向中间配对','六段依次有 2 到 12 颗珠子。切换第几对，观察和。',2,1,3,1,v=>{
    const a=2*v,z=14-a;
    return [digitRow([2,4,6,8,10,12],[v-1,6-v],47,30)+r(14,j=>bead(34+13*j,103,5.7,j<a?sky:gold)),
      '第 '+v+' 对','左 '+a+' 颗','右 '+z+' 颗','和 14 颗',
      '从两端各向内走 '+(v-1)+' 位，对应 '+a+' 和 '+z+'。首尾每对之和都是 14。'];
  },'第二小的 4 与第二大的 10 配对，和为 14。','','选第几对');
  move('math.translate-an-increasing-row-stack-into-a-triangular-total-model','两份阶梯怎样拼成一个长方形','蓝色第几行就有几张。用一份倒置的绿色阶梯补齐每行。',5,1,9,1,v=>{
    const s=Math.min(22,111/v);
    return [grid(118-(v+1)*s/2,78-v*s/2,s,v+1,v,(x,y,j)=>sq(x,y,s,j%(v+1)<=Math.floor(j/(v+1))?sky:mint,ink,.7)),
      '共 '+v+' 行','每行 '+(v+1)+' 张','双份 '+v*(v+1),'原有 '+v*(v+1)/2,
      '一份正放一份倒放，每行都凑成 '+(v+1)+' 张，共 '+v+' 行。原来一份占长方形的一半。'];
  },'两份共有 n(n＋1) 张，原来总数为 n(n＋1)/2。','行','行数 n');

  return labs;
})();
