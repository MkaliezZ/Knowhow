// All source records are supplied explicitly by the individual activities.
// Keep measured values separate from inferred and unavailable values.
const maths869Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('maths-869-lab');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'u869-'+id.slice(5),question,controls,check,(values,show)=>{
      const [art,current,proof]=view(...values.map(n=>fmt(n,7)),show);
      return [art,current,'【原题核对】'+proof];
    });
    if(labs[id])withPlayback(labs[id],controls[0]);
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
  const sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const sq=(x,y,s,fill=mint,c=ink,sw=.8)=>b(x,y,s,s,fill,0,c,sw);
  const digits=(n,singular='')=>fmt(n,5)+singular;
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const boxPoints=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  const tileGrid=(w,h,draw=null,s=Math.min(161/w,95/h),x=118-w*s/2,y=78-h*s/2)=>{
    const g=grid(x,y,s,w,h,(a,b,j)=>draw?draw(a,b,j,j%w,Math.floor(j/w),s):sq(a,b,s,ice,'#b3cccb',.9));
    return {g,x,y,s,W:w*s,H:h*s,P:boxPoints(x,y,w*s,h*s)};
  };

  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const xy=(P,places=2)=>'('+P.map(v=>fmt(v,places)).join(', ')+')';
  const shift=(pts,dx,dy)=>pts.map(P=>addV(P,[dx,dy]));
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
  const splitBar=(x,y,w,h,values,colors=shades,labels=[],size=12)=>{
    const total=sum(values);
    if(total===0)return b(x,y,w,h,ice,h*.08);
    return values.map((v,i)=>{
      const u=x+w*sum(values.slice(0,i))/total,m=w*v/total;
      return !v?'':b(u,y,m,h,colors[i],1.1,paper,.8)+(labels[i]!==undefined&&m>17?txt(u+m/2,y+h/2+4,labels[i],m-5,ink,size):'');
    }).join('');
  };
  const asSeries=a=>Array.isArray(a[0])?a:[a];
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
      const box=root.querySelector('.maths-869-lab'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
  const red='#ba5747',grey='#90a6af';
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
  const edgeLengths=T=>T.map((a,j)=>distance(a,T[(j+1)%T.length]));
  const pairTris=(V,W,opts={})=>{
    const {w=119,h=82,angle=0,flip=false,equalScale=true}=opts;
    const rotateOne=P=>rotate(P,[0,0],angle);
    const rotateW=W.map(([x,y])=>rotateOne([flip?-x:x,y]));
    const fitAt=(pts,cx)=>{
      const {s,P}=fit(pts,w,h,cx,78);
      return {s,pts:P,center:[cx,78]};
    };
    const a=fitAt(V,93),z=fitAt(rotateW,267),scale=Math.min(a.s,z.s);
    return [a,z].map(({s,pts,center})=>equalScale?pts.map(P=>mix(center,P,scale/s)):pts);
  };
  const triBase=[[0,0],[7,0],[2.3,4.3]];
  const upright=[[0,0],[5,0],[0,4]];
  const actionPair=(id,title,question,buttons,view,proof,start=0)=>steps(id,title,question,buttons,k=>{
    const [left,right,detail]=view(k);
    return [twoPanels(left,right),detail,proof];
  },start);
  const phase=(id,title,text,choices,fn,why,start=0)=>steps(id,title,text,choices,k=>{
    const [g,s]=fn(k);
    return [cellPanel(9,9,342,138)+g,s,why];
  },start);
  const sizeSimple=(T,k,centre=avg(T))=>T.map(P=>mix(centre,P,k));
  const stepArrow=(A,Z,c=jade)=>distance(A,Z)<8?seg(A,Z,c,2):arrow(A,Z,c);
  const repeatedTicks=(A,B,n,c=jade)=>r(n+1,i=>{const v=unit(A,B),offset=[v[1]*4,-v[0]*4],P=mix(A,B,i/n);return seg(sub(P,offset),addV(P,offset),c,1.25)});
  const rotateAll=(T,O,a)=>T.map(P=>rotate(P,O,a));
  const letterBag=(letters,k)=>letters[k]+letters[(k+1)%letters.length];
  const heightOn=(Q,A,Z,col=jade)=>perpendicular(Q,project(Q,A,Z),Z,col);
  const levelBar=(x,y,w,height,value,total,c=teal)=>b(x,y,w,height,ice,3)+b(x,y,w*value/total,height,c,3);
  const sketch=(pts,names,c=blue)=>paint(pts,c)+labels(pts,names);

  // Congruence. Keep known conditions attached to their original vertices.
  const tris=(T,letters,c=blue)=>sketch(T,letters,c);
  const arcHint=(T,i,c=jade)=>arcCorner(T,i,c,18);
  const knownAngles=T=>arcHint(T,0,ochre)+arcHint(T,1,violet);
  const matchEdge=(T,U,j,c=orange,n=1)=>[T,U].map(V=>highlightSide(V,j,c,3.7)+markSide(V,j,n,c)).join('');
  const hinge=(theta,r1=6,r2=5,V=[88,121],s=17)=>[V,addV(V,[r1*s,0]),polar(V,r2*s,-theta)];
  inspect('math.copy-included-side-between-two-rays','从两角找夹边','依次点亮三条边。哪一条的两个端点都标了角？',['AC','BC','AB'],k=>{
    const T=dimView(tri(42,63));
    return [tris(T,'ABC')+knownAngles(T)+highlightSide(T,2-k),'42° 与 63°','∠A＝42°','∠B＝63°',['AC 只连 A','BC 只连 B','AB 连 A、B'][k],
      ['AC 的另一个端点是 C，缺 B。','BC 不经过 A。','AB 同时是两角的一边，正好夹在两个已知角之间。'][k]];
  },'角边角的边是已知两角的公共边，这里为 AB。');
  inspect('math.restore-template-from-intact-corners','复原被撕开的纸样','选择保留下来的证据，观察浅色轮廓能否移动。',['只留角','只留底','留三角','底和两角'],k=>{
    const T=[[45,117],[190,117],[100,34]],V=k===0?[T[0],[131,117],mix(T[0],T[2],.8)]:k===1?[T[0],T[1],[165,41]]:sizeSimple(T,.61,T[0]);
    return [paint(T)+(k<3?dottedPath(V,violet):'')+(k!==1?arcHint(T,0,ochre):'')+(k>=2?arcHint(T,1,violet):'')+
      (k===2?arcHint(T,2):'')+(k===1||k===3?highlightSide(T,0):''),
      '复原条件',['一个角','一条边','三个角','底边已固定'][k],['可改边长','顶点可变','可整体放大','两端定方向'][k],k<3?'仍有多解':'唯一到全等',
      ['一角能固定两个方向，却不能固定长度。','整条底边相同，第三个顶点仍可以换位置。','同形缩小后各角不变，纸样大小却变了。','在底边同一侧按两角作射线，交点唯一。翻到另一侧仍可叠合。'][k]];
  },'整条边和两端原角给出角边角，可以复原形状和大小。');
  move('math.compare-two-indirect-span-estimates','把两份读数放在同一把尺上','拖动第二组的厘米标记，与第一组固定的刻度相比较。',1316,1310,1325,1,v=>{
    const x=n=>26+(n-1310)*12.2;
    return [r(16,i=>l(x(1310+i),70,x(1310+i),i%5?83:92,ink,1.35)+(i%5?'':txt(x(1310+i),107,1310+i,36,ink,13)))+
      l(26,70,209,70,ink,2)+seg([x(v),62],[x(1320),62],teal,5)+l(x(1320),43,x(1320),70,blue,2)+txt(x(1320),35,'甲',30,blue)+handle([x(v),62],12.2),
      '局部尺段','甲 1320 cm','乙 '+v+' cm','差 '+Math.abs(v-1320)+' cm','13.2 米即 1320 厘米。两次读数相差 '+Math.abs(v-1320)+' 厘米。'];
  },'全等可以把宽度换到可测的位置。比较实测值时先统一单位，原题两数差 4 厘米。','厘米','第二组读数');
  move('math.congruence-sufficient-correspondence','两条边的铰链在哪里','拖动圆弧上的金点。AB、AC 都固定，哪一个角同时贴着它们？',63,30,120,3,v=>{
    const T=hinge(v),[A,B,C]=T;
    return [arc(240,330,smoke,85,A,1.6)+tris(T,'AB')+highlightSide(T,0,blue)+highlightSide(T,2,teal)+arcHint(T,0,orange)+pointLabel(C,'C',-14,0)+dial(A,C),
      '两条定边','AB＝6','AC＝5','夹角 '+v+'°','∠BAC 的两边分别是 AB 和 AC。此时 BC 长'+number(distance(B,C)/17)+'。'];
  },'在两组对应边等长的基础上，必须让它们的夹角也对应相等，才能直接用边角边。','°','∠BAC');
  move('math.triangle-congruence-check-rigid-superposition-with-size','把旋转的纸片转回去','底图固定。拖住金点逆向转回 70°，观察各边如何重合。',70,0,70,5,v=>{
    const O=centre,A=polar(O,54,156),T=[A,polar(O,53,18),polar(O,42,-85)],U=rotateAll(T,O,v);
    return [arc(156,226,smoke,54,O,2)+paint(T)+dottedPath(T)+paint(U,teal)+seg(O,U[0],ochre,1.6,'4 4')+mark(O)+dial(O,U[0],1),
      '绕定点转动','还差 '+v+'°','边长不变',v?'方向不同':'完全叠合',v?'绿色纸片再逆时针转 '+v+'°，就能与底图重合。':'三条边和三个顶点都能对齐。'];
  },'旋转 70° 只改变方位。如果还移了位置，先把对应点平移对齐，再旋回即可。','°','剩余转角');
  const corresponding=(id,title,q,letters,start,why,read)=>{
    const names=['AB','BC','CA'],other=names.map((_,i)=>letterBag(letters,i));
    actionPair(id,title,q,names,i=>{
      const [T,U]=pairTris(triBase,triBase,{flip:true,angle:15}),detail=read(i,other[i]);
      return [tris(T,'ABC')+highlightSide(T,i,orange),tris(U,letters,teal)+highlightSide(U,i,orange),
        names[i]+' 的两端分别对应 '+other[i][0]+' 和 '+other[i][1]+'。'+detail];
    },why,start);
  };
  corresponding('math.read-and-write-ordered-correspondence-in-congruence-statement','读准全等式里的次序','△ABC≌△QPR。选一条边，追踪两个端点。','QPR',2,
    'A 对 Q、B 对 P、C 对 R。把 CA 倒过来写为 AC，对应边就可写为 QR。',(i,s)=>i===2?'所以 AC 对应 QR。':'橙边对应 '+s+'。');
  corresponding('math.deduce-missing-length-or-angle-from-congruent-parts-and-addition','把 EF 的读数传过去','△ABC≌△DEF，EF 长 9 厘米。找左边与 EF 匹配的边。','DEF',1,
    '对应边等长。BC 和 EF 对应，故 BC 为 9 厘米。',(i,s)=>i===1?'BC＝EF＝9 厘米。':'这条边对应 '+s+'，题中未给该边读数。');
  actionPair('math.prove-congruence-by-sss-from-three-matched-lengths','逐对锁定三条边','两张纸片一正一反。逐步补上长度标记。',['第一对','第二对','第三对'],k=>{
    const V=sides(6,5,4),[T,U]=pairTris(V,V,{flip:true}),draw=(P,letters,c)=>tris(P,letters,c)+r(k+1,j=>markSide(P,j,j+1,shades[j])+textSide(P,j,4+j,12,ink,20));
    return [draw(T,'ABC',blue),draw(U,'DEF',teal),['AB＝DE＝4，单独一条边还不够。','增加 BC＝EF＝5，两边之间仍可能改变夹角。','再给 CA＝FD＝6，三条对应边都已相等。'][k]];
  },'三组对应边分别相等，按边边边判定全等。');
  actionPair('math.prove-congruence-by-asa-with-included-side','两角之间少哪对边','保留两对已知角。试在两图中指定一对对应边。',['AC 与 DF','AB 与 DE','BC 与 EF'],k=>{
    const [T,U]=pairTris(triBase,triBase,{flip:true}),draw=(P,s,c)=>tris(P,s,c)+knownAngles(P)+highlightSide(P,[2,0,1][k]);
    return [draw(T,'ABC',blue),draw(U,'DEF',teal),['AC、DF 都经过未标出的顶角。','AB、DE 都连接两个已知角的顶点，可直接用角边角。','BC、EF 也能用角角边，要用角边角需先推出第三角相等。'][k]];
  },'要直接使用角边角，需 AB＝DE。');
  actionPair('math.derive-aas-congruence-by-computing-third-angle','把角角边转为角边角','两图中的橙边已经等长。先求第三角，再看它夹在哪两个角之间。',['已知角','扣除两角','锁定夹边'],k=>{
    const [T,U]=pairTris(tri(55,40),tri(55,40),{flip:true}),draw=(P,s,c)=>tris(P,s,c)+knownAngles(P)+highlightSide(P,1)+(k?arcHint(P,2):'')+(k===2?markSide(P,1):'');
    return [draw(T,'ABC',blue),draw(U,'DEF',teal),['已知 ∠A＝∠D、∠B＝∠E，橙边只有一端带已知角。','两个 180° 分别减去两对相等的角，得到 ∠C＝∠F。','∠B 与 ∠C 夹着 BC，∠E 与 ∠F 夹着 EF。'][k]];
  },'先补 ∠C＝∠F，再用 ∠B＝∠E、BC＝EF 和 ∠C＝∠F 判定全等。');
  actionPair('math.right-triangle-congruence-match-hypotenuse-and-one-leg','斜边和哪条直角边配对','直角在 A、P。依次高亮边，辨认顶点对应。',['斜边','直角边一','直角边二'],k=>{
    const [T,U]=pairTris(upright,upright,{flip:true}),draw=(P,s,c)=>tris(P,s,c)+rightCorner(P,0)+highlightSide(P,1,blue)+(k?highlightSide(P,k===1?0:2,orange):'');
    return [draw(T,'ABC',blue),draw(U,'PQR',teal),['BC 与 QR 正对直角，都是斜边。','AB、PQ 相邻于直角，若它们等长就满足条件。','AC 与 PR 也是对应直角边。AC 与 QR 则分属直角边和斜边。'][k]];
  },'原题选项中 AB＝PQ 能补齐斜边、直角边的条件。');


  const crossingQuad=[[48,35],[191,55],[188,121],[45,101]],X0=centre;
  const crossed=T=>border(T,grey)+seg(T[0],T[2])+seg(T[1],T[3])+labels(T,'ABCD');
  inspect('math.congruence-obtain-missing-hypothesis-from-midpoint-or-vertical-angle','从两条中点线得到夹角','点亮两组半线段，再找相交处能配对的角。',['中点','对顶角','边角边'],k=>{
    const [A,B,C,D]=crossingQuad,O=X0;
    return [paint([A,O,B])+paint([C,O,D],teal)+crossed(crossingQuad)+sameMark(A,O,1)+sameMark(C,O,1)+sameMark(B,O,2,blue)+sameMark(D,O,2,blue)+
      (k?ang(A,O,B,orange,21)+ang(C,O,D,orange,21):'')+named(O,'O',14,0),'交点 O','OA＝OC','OB＝OD',k?'对顶角相等':'还缺夹角',
      ['两组等长线段都从 O 出发。','∠AOB 和 ∠COD 的两边分别反向延长，形成对顶角。','这两个角正夹在两组等长线段之间，△AOB≌△COD。'][k]];
  },'由对顶角相等补足边角边，不能仅凭相邻推角相等。');
  actionPair('math.transfer-congruence-to-corresponding-medians-or-altitudes','追踪对应边上的中点','先找 BC、QR，标出中点，再连到各自对面的顶点。',['对应底边','取中点','连中线'],k=>{
    const V=[[2,4],[0,0],[6,0]],[T,U]=pairTris(V,V,{flip:true}),draw=(P,s,t,c)=>{
      const [A,B,C]=P,M=mix(B,C);
      return tris(P,s,c)+highlightSide(P,1,c)+(k?named(M,t,0,13)+tick(B,M)+tick(M,C):'')+(k===2?trace(A,M,orange,3):'');
    };
    return [draw(T,'ABC','M',blue),draw(U,'PQR','N',teal),['B 对 Q，C 对 R。','将每条对应底边二等分，M 与 N 对应。','A 与 P 对应，所以连到两中点的中线也对应。'][k]];
  },'全等图形的对应中线相等，AM＝PN。');
  corresponding('math.measure-inaccessible-segment-by-constructed-congruent-copy','用可达边替代测量','已知 △ABC≌△PQR。选择左图中的边，查看右图的可测位置。','PQR',0,
    '只要已证明全等，测出 PQ 就知道 AB 的长度。',(i,s)=>i?'测 '+s+' 得不到 AB 的直接读数。':'PQ 正是 AB 的替代测线。');
  move('math.dynamic-geometry-test-congruence-while-preserving-given-constraints','两臂锁长，第三边能变吗','拖住弧上的金点开合两臂。比较每次的边长和角度。',60,25,125,5,v=>{
    const T=hinge(v),[A,B,C]=T;
    return [arc(235,335,smoke,85,A,2)+paint(T)+highlightSide(T,0)+highlightSide(T,2,teal)+seg(B,C,blue,2.2,'5 3')+arcHint(T,0)+mark(A)+mark(B)+dial(A,C),
      '锁定两条臂','长度 6 和 5','夹角 '+v+'°','第三边 '+fmt(distance(B,C)/17),'两条臂的长度保持不变。夹角为 '+v+'° 时，第三边长'+number(distance(B,C)/17)+'。'];
  },'检验两边能否确定夹角，要保持指定的两条边长，允许夹角和第三边改变。','°','两臂夹角');
  inspect('math.plan-congruence-proof-from-target-and-check-conditions-vs-results','先找含有目标边的三角形','用两种底色试配三角形。橙边是要证相等的线段。',['ABO 和 BCO','ABO 和 CDO','DAO 和 BCO'],k=>{
    const T=crossingQuad,[A,B,C,D]=T,O=X0;
    return [paint(k===2?[D,A,O]:[A,B,O])+paint(k===1?[C,D,O]:[B,C,O],teal)+crossed(T)+highlightSide(T,0)+highlightSide(T,2)+named(O,'O',14,0),
      '目标 AB、CD',k===2?'缺少 AB':'包含 AB',k===1?'包含 CD':'缺少 CD',k===1?'继续核实条件':'无法直接配对',
      ['这对三角形只有一条目标边。','△ABO 和 △CDO 分别含 AB、CD，下一步才是核实全等条件。','两条目标边均未被选中的三角形包含。'][k]];
  },'选择一对三角形时要检查对应边。图中 AC、BD 都经过 O，不能把三个共线点当三角形。');
  const cornerPuzzle=(a,b,x=118,y=78,w=100)=>{
    const edges=boxPoints(x-w/2,y-w/2,w,w),square=edges.map((P,i)=>mix(P,edges[(i+1)%4],a/(a+b)));
    return {edges,square,g:r(4,i=>polygon([edges[i],square[i],square[(i+3)%4]],tints[i],ink,1.7))+paint(square,teal)};
  };
  move('math.measure-a-tilted-grid-square-by-subtracting-four-corner-triangles','拼出倾斜正方形的外框','内侧正方形的水平跨度从 1 变到 5，竖直跨度保留 4。看顶边怎样拼成。',2,1,5,1,v=>{
    const {g,edges:E,square:S}=cornerPuzzle(v,4,118,81,91),Q=mix(E[0],S[0]),P=mix(S[0],E[1]);
    return [g+trace(E[0],S[0],blue)+trace(S[0],E[1],orange)+note(Q[0],27,v,blue)+note(P[0],27,4,ochre),
      '外框一边','水平段 '+v,'转来的段 4','合计 '+(v+4),'四个角部直角三角形全等。外框顶边由两段直角边拼成，长度为 '+v+'＋4＝'+(v+4)+'。'];
  },'原题水平跨度 2、竖直跨度 4，因此外框边长为 6。','','水平跨度');
  move('math.prove-pythagoras-from-one-square-and-four-congruent-right-triangles','弦图中心是怎样的四边形','改变角部直角三角形的形状。观察顶边处的两只锐角和中央角。',3,2,7,1,v=>{
    const {g,square:S,edges:T}=cornerPuzzle(v,5),alpha=atan(v/5);
    return [g+ang(T[0],S[0],S[3],blue,17)+ang(S[1],S[0],T[1],ochre,17)+rightCorner(S,0,red,11)+r(4,i=>markSide(S,i)),
      '平角拆分','锐角 '+fmt(90-alpha,1)+'°','锐角 '+fmt(alpha,1)+'°','中央角 90°','两只锐角互余。平角去掉它们，中央角还剩 90°。其余三个顶点可同样验证。'];
  },'四边等长只能说明是菱形。补证内角都是直角，就能确定是正方形。','','一条直角边');
  move('math.transfer-square-areas-to-hypotenuse-partitions-via-doubled-triangles','顶点滑出正方形，面积会变吗','底边和正方形底边重合。左右移动顶点，保持它在对边所在直线上。',2,-2,6,1,v=>{
    const T=boxPoints(74,33,88,88),A=T[3],B=T[2],P=[74+v*22,33],H=[P[0],121];
    return [paint(T)+dashed([25,33],[211,33])+dashed([25,121],[211,121])+paint([A,B,P],teal)+
      perpendicular(P,H,v<=2?B:A,orange)+txt(118,137,'a',30)+sliderPoint(P,22),
      '以 a 为边长','底＝a','高＝a','面积 a²÷2','顶点位于'+(v<0||v>4?'对边延长线':'对边')+'上。橙色垂距恒等于 a，三角形面积保持 a²/2。'];
  },'顶点移出正方形时，可以把底边所在直线补出，底和高都没变。','格','距左边水平位移');
  move('math.derive-hypotenuse-leg-congruence-from-pythagoras-and-sss','两张直角板缺同一条边','用斜边 10 的一组模型，调节两板共同的直角边 a。比较余下边的平方。',6,3,9,1,v=>{
    const h=Math.sqrt(100-v*v),V=[[0,0],[v,0],[0,h]],[T,U]=pairTris(V,V,{w:83,h:74,flip:true}).map(P=>P.map(([x,y])=>[x<180?x-24:x-99,y]));
    return [paint(T)+paint(U,teal)+matchEdge(T,U,1,blue)+matchEdge(T,U,0,orange,2)+rightCorner(T,0)+rightCorner(U,0),
      '两块直角板','c²＝100','a²＝'+v*v,'余 '+(100-v*v),'两板的另一条直角边平方都是 100−'+v*v+'＝'+(100-v*v)+'。'];
  },'按勾股定理，另一条直角边的平方都是 c²−a²。长度取正，因此第三边也相同。','','共同直角边 a');
  actionPair('math.prove-the-pythagorean-converse-by-constructing-a-right-triangle-and-sss','另造一个直角，再把它传回来','左图给三边 3、4、5。右图按顺序作辅助三角形。',['垂直放置','连接端点','比三边'],k=>{
    const V=sides(3,5,4),[T,U]=pairTris(V,V,{flip:true});
    const dims=(P,n)=>r(n,j=>textSide(P,[0,2,1][j],[4,3,5][j],13,ink,16));
    return [paint(T)+dims(T,3)+(k===2?rightCorner(T,0):''),
      (k?paint(U,teal):wire([U[1],U[0],U[2]],teal,3))+rightCorner(U,0)+dims(U,k?3:2),
      ['右边把两条较短边垂直摆放，暂不在左图标直角。','在辅助图中计算，3²＋4²＝25，连接端点得到斜边 5。','三组边分别相等。对应角相等，原图中两条短边也互相垂直。'][k]];
  },'一般地，设 a²＋b²＝c²。用 a、b 作直角边，勾股定理给出斜边 c，再由边边边传递直角。');


  const para=(dx=31,h=73,w=127)=>[[118-(w+dx)/2,78-h/2],[118+(w-dx)/2,78-h/2],[118+(w+dx)/2,78+h/2],[118+(dx-w)/2,78+h/2]];
  const parallelMarks=(A,B,col=blue)=>{
    const O=mix(A,B),P=unit(A,B),u=times(P,5),n=[u[1],-u[0]];
    return wire([sub(O,n),addV(O,u),addV(O,n)],col,2);
  };
  const crossAngles=(T,c=ochre)=>{
    const [A,B,C,D]=T;
    return ang(B,A,C,c,24)+ang(D,C,A,c,24);
  };
  move('math.prove-opposite-sides-equal-in-a-parallelogram-using-a-diagonal-and-asa','一条对角线截两条平行线','拖动下底，保持 AB∥CD。看 AC 两端橙角怎么变。',0,-3,3,1,v=>{
    const T=para(15*v),[A,B,C,D]=T,a=measure(B,A,C);
    return [tris(T,'ABCD')+seg(A,C)+parallelMarks(A,B)+parallelMarks(D,C)+crossAngles(T)+sliderPoint(mix(C,D,.29),7.5),
      '平行线内侧','∠BAC','∠DCA','同为 '+fmt(a,1)+'°','截线 AC 两侧的两个内错角均为'+number(a,1)+'°。'];
  },'AB∥CD，内错角相等，故 ∠BAC＝∠DCA。','','下底偏移档');
  inspect('math.prove-a-parallelogram-from-two-pairs-of-equal-opposite-sides-via-sss','两对对边只够两组，第三组呢','逐步标出等长线段，最后使用同一条对角线。',['对边一','对边二','共用边'],k=>{
    const T=para(),[A,B,C,D]=T;
    return [paint([A,B,C])+paint([C,D,A],teal)+labels(T,'ABCD')+sameMark(A,B,1,blue)+sameMark(C,D,1,blue)+(k?sameMark(A,D,2)+sameMark(B,C,2):'')+(k===2?sameMark(A,C,3,orange):''),
      '比较两三角形','AB＝CD',k?'AD＝BC':'另找一对',k===2?'AC＝CA':'检查公共边',
      ['沿 AC 分得 △ABC 和 △CDA，AB 与 CD 是第一对。','AD 与 BC 是第二对，不需要假定夹角相等。','AC 是两图形的公共边，已有三对边分别相等。'][k]];
  },'按边边边可得 △ABC≌△CDA。');
  inspect('math.prove-a-parallelogram-from-the-same-opposite-pair-being-parallel-and-equal','平行与相等落在同一对吗','核对箭头和刻痕。换看两个满足部分条件的梯形。',['两腰等长','相邻边等','同一对边'],k=>{
    const T=[[[68,38],[168,38],[203,118],[33,118]],[[68,42],[148,42],[199,106],[20,106]],para()][k],[A,B,C,D]=T;
    return [tris(T,'ABCD')+parallelMarks(A,B)+parallelMarks(D,C)+
      (k?tick(A,B,2,orange):tick(A,D,2,orange))+(k===1?tick(A,D,2,orange):k?tick(C,D,2,orange):tick(B,C,2,orange)),
      'AB∥CD',['AD＝BC','AB＝AD','AB＝CD'][k],k===2?'落在同一对':'落在不同边',k===2?'满足判定':'反例成立',
      ['图中两腰等长，AB 比 CD 短。','图中 AB 与 AD 同长，AB 与 CD 仍不等长。','条件都在 AB、CD 上，可判定这是平行四边形。'][k]];
  },'所需条件是同一组对边既平行又相等。');
  move('math.partition-a-triangle-into-four-congruent-pieces-using-all-three-midsegments','三个分点围出的周长','沿每条边同向取相同比例的分点。调到一半，观察每条连线。',50,20,80,5,v=>{
    const T=dimView(sides(14,12,10)),Q=T.map((P,i)=>mix(P,T[(i+1)%3],v/100)),sumQ=sum(edgeLengths(Q))*10/distance(T[0],T[1]);
    return [paint(T)+r(3,i=>textSide(T,i,10+2*i,13,blue,30))+paint(Q,teal)+Q.map(P=>mark(P)).join(''),
      '边上分点',v+'% 处',v===50?'5、6、7':'还未到中点','周长 '+fmt(sumQ,2),
      v===50?'三段中位线分别是原三边的一半，5＋6＋7＝18。':'分点未到每条边的中点。围出的三角形周长'+number(sumQ)+'，不能直接套一半。'];
  },'三个中点围成三角形的周长为 (10＋12＋14)÷2＝18。','%','沿每条边前进');
  move('math.prove-a-parallelogram-with-equal-diagonals-is-a-rectangle-with-sss','把两条对角线调成一样长','拖动下边让平行四边形左右倾斜，观察对角线读数。',3,-4,4,1,v=>{
    const T=para(v*12,72,120),[A,B,C,D]=T;
    return [tris(T,'ABCD')+trace(A,C,blue,3)+trace(B,D,orange,3)+mark(centre)+(v?'':rightCorner(T,0))+sliderPoint(mix(C,D),6),
      '对角线读数','AC '+fmt(distance(A,C)/12),'BD '+fmt(distance(B,D)/12),v?'不等长':'矩形',
      '对角线一直互相平分。'+(v?'两条对角线不等长，图形仍有倾斜。':'对角线等长后，平行四边形的四个角都是直角。')];
  },'已知平行四边形，加上两条对角线相等即可判定为矩形。','','水平错位量');
  move('math.prove-perpendicular-diagonals-force-a-parallelogram-to-be-a-rhombus-via-sas','对角线互相垂直时，哪两半等长','拖动右顶点改变水平对角线，比较 BO 和 DO。',7,3,9,1,v=>{
    const O=centre,A=orb(180,v*10),B=orb(-90,49),C=orb(0,v*10),D=orb(90,49),T=[A,B,C,D];
    return [paint([A,O,B])+paint([A,O,D],teal)+crossed(T)+sameMark(B,O,2,blue)+sameMark(O,D,2,blue)+trace(A,O,orange,3)+
      squareMark(A,O,B)+squareMark(A,O,D)+named(O,'O',13,-11)+sliderPoint(C,10),
      '两个直角','BO＝DO','AO 共用','边角边','AO 长度为 '+v+' 个单位。BD 始终被 O 平分，两组夹角都是直角。'];
  },'△AOB 与 △AOD 共用 AO，还需 BO＝DO。平行四边形对角线互相平分保证这一点。','','AO 长度');
  move('math.partition-a-square-into-four-congruent-right-isosceles-triangles-with-two-diagonals','旋转正方形，跟住三角形的直角','拖动顶点 A。观察 △AOB 中随图形转动的小方角。',0,0,90,5,v=>{
    const T=regular(4,centre,50,225+v),[A,B,C,D]=T;
    return [paint([A,centre,B],teal)+crossed(T)+squareMark(A,centre,B,11,orange)+named(centre,'O',1,17)+dial(centre,A,1),
      '正方形','AC⊥BD','∠AOB＝90°','直角在 O','即使正方形转了 '+v+'°，两条对角线仍在 O 处垂直相交。'];
  },'AO 在 AC 上，BO 在 BD 上，所以直角顶点是 O。','°','顺时针转动');
  move('math.distinguish-reflection-and-half-turn-when-joining-congruent-triangles-at-a-side','隔着 BC 的两个顶点','沿 BC 方向拖动上方顶点，下面同步作镜像。检查哪条线段被平分。',3,2,4,0.5,v=>{
    const A=[43+v*15,36],B=[43,78],C=[193,78],D=reflect(A,B,C),H=project(A,B,C);
    return [paint([A,B,C])+paint([D,B,C],teal)+seg(A,D)+squareMark(A,H,C)+tick(A,H)+tick(D,H)+
      named(B,'B',-11,0)+named(C,'C',11,0)+named(D,'A′',0,13)+pointLabel(A,'A',0,-14)+sliderPoint(A,15),
      '镜像三角形','AB＝A′B','AC＝A′C','BC⊥AA′','垂足离 B 有 '+v+' 格，离 C 有 '+(10-v)+' 格。AA′ 被平分，BC 未必被平分。'];
  },'B 与 C 各自到 A 和 A′ 等距，因此直线 BC 是 AA′ 的垂直平分线。','格','垂足距 B');
  move('math.remove-the-same-overlapping-angle-from-two-congruent-corner-angles','扣除两扇重叠的角','两只扇面都是 72°。调节中间共同角，观察左右各剩多少。',40,20,54,2,v=>{
    const O=[118,127],angles=[-18-v/2,-90+v/2,-90-v/2,-162+v/2],P=angles.map(a=>polar(O,83,a));
    return [arcPath(O,77,angles[0],angles[2],blue+'42',0,true)+arcPath(O,77,angles[1],angles[3],teal+'50',0,true)+
      r(4,i=>seg(O,P[i])+txt(...addV(polar(O,96,angles[i]),[0,4]),'ABCD'[i],17))+
      ang(P[1],O,P[2],orange,43)+named(O,'O',0,11),
      '两扇各 72°','共同 '+v+'°','∠AOB '+(72-v)+'°','∠COD '+(72-v)+'°',
      '从 ∠BOD 中扣去 ∠BOC，∠COD＝72°−'+v+'°＝'+(72-v)+'°。另一边也一样。'];
  },'原题共同角是 40°，所以 ∠COD 为 32°。','°','共同角');
  actionPair('math.prove-triangle-congruence-from-two-matching-sides-and-a-median-to-one-of-them','小三角形传递整图夹角','从底边中点出发，先在含有 7 的那一侧找三条已知边。',['中点','小图全等','传递夹角','整图全等'],k=>{
    const V=sides(7,6,5);V[1]=[10,0];
    const [T,U]=pairTris(V,V,{flip:true}),draw=(P,s,t,c)=>{
      const [A,B,C]=P,M=mix(A,B);
      return tris(P,s,c)+(k?paint(k===3?P:[A,M,C],teal):'')+seg(C,M)+named(M,t,0,12)+tick(A,M)+tick(B,M)+
        (k?tick(A,C,2,orange)+tick(C,M,3,blue):'')+(k>=2?ang(B,A,C,ochre,20):'');
    };
    return [draw(T,'ABC','M',blue),draw(U,'DEF','N',teal),['AM＝DN＝10÷2＝5。','△AMC 和 △DNF 都有三边 5、6、7，由边边边判全等。','∠CAM＝∠FDN，它们也是两个大三角形中长 10 和 7 两边的夹角。','两组对应边为 10、7，夹角也相等，再用边角边。'][k]];
  },'先证 △AMC≌△DNF。另一侧的 BC 与 EF 还未证相等。');
  move('math.disprove-congruence-from-equal-angles-with-two-scales','等边纸片的边和周长','左片边长固定在 4 厘米。调节右片，观察叠合与周长差。',7,3,8,1,v=>{
    const T=dimView(tri(60,60,8),135,97);
    return [paint(sizeSimple(T,v/8,T[0]),teal)+paint(sizeSimple(T,.5,T[0]),blue)+dottedPath(sizeSimple(T,.5,T[0]),blue),
      '蓝片与绿片','蓝片 12 cm','绿片 '+3*v+' cm','差 '+Math.abs(12-3*v)+' cm',
      '三条边都相差 '+Math.abs(v-4)+' 厘米，周长差为 '+Math.abs(12-3*v)+' 厘米。'+(v===4?'此时正好重合。':'两片形状相同，不能完全重合。')];
  },'边长分别是 4 和 7 厘米时，周长相差 3×(7−4)＝9 厘米。','厘米','绿色边长');


  move('math.prove-kite-diagonal-bisects-a-vertex-angle-by-sss','筝形的对角线怎样分角','调节筝形在 A 点的开口，看 AC 两侧的两个角。',86,50,104,2,v=>{
    const A=[38,78],C=[201,78],B=polar(A,58,-v/2),D=polar(A,58,v/2);
    return [paint([A,B,C])+paint([A,D,C],teal)+tick(A,B)+tick(A,D)+tick(B,C,2,blue)+tick(D,C,2,blue)+
      ang(B,A,C,ochre,21)+ang(C,A,D,ochre,21)+labels([A,B,C,D],'ABCD'),
      '两侧全等','∠BAD '+v+'°','∠BAC '+v/2+'°','∠CAD '+v/2+'°','AB＝AD，CB＝CD，AC 公用，两侧用边边边判定全等。∠BAC＝'+v+'°÷2＝'+v/2+'°。'];
  },'原题顶角 86°，对角线将其平分为两个 43° 的角。','°','∠BAD');
  const rightBoard=(c,a)=>[[0,0],[Math.sqrt(c*c-a*a),0],[0,a]];
  const rightPiece=(P,c,diag=blue)=>paint(P,c)+rightCorner(P,0)+highlightSide(P,1,diag,3.6);
  travel('math.bnu-eight-lower-compass','斜边锁住了，形状还会变吗','两片的斜边均为 10。调节右片的竖直边，比较两片能否重合。','右片直角边',3,8,4,v=>{
    const [T,U]=pairTris(rightBoard(10,6),rightBoard(10,v),{flip:true}),draw=(P,s,c)=>rightPiece(P,c)+highlightSide(P,2,orange)+textSide(P,2,s)+textSide(P,1,10);
    return [twoPanels(draw(T,6,blue),draw(U,v,teal)),v===6?'两条橙边都为 6，两片全等。':'虽然斜边同长、都有直角，橙边 '+v+' 与 6 不等。图中指定对应位置不重合。','补上一对等长的对应直角边即可用斜边、直角边判定全等。'];
  });
  travel('math.bnu-eight-lower-ladder','翻过来的小锐角','斜边和短直角边分别对应相等。调节左片较小锐角，看右片。','左片小锐角',20,44,32,v=>{
    const V=rightBoard(10,10*sin(v)),[T,U]=pairTris(V,V,{flip:true}),draw=(P,c)=>rightPiece(P,c)+markSide(P,1)+markSide(P,2,2)+arcCorner(P,1,orange,24)+txt(avg(P)[0],133,v+'°',43,c);
    return [twoPanels(draw(T,blue),draw(U,teal)),'短直角边对着较小锐角。右片上的对应角也为 '+v+'°。','先由斜边、直角边判定全等，再读对应角。原题右片较小锐角 32°。'];
  },'°',2);
  actionPair('math.bnu-eight-lower-missing','同样是 3 和 4，板子一样吗','先找每块板上的直角，再给两条 4 定位。',['直角','长为 4','比斜边'],k=>{
    const [T,U]=pairTris(rightBoard(5,3),rightBoard(4,3),{flip:true}),draw=(P,j,c)=>paint(P,c)+rightCorner(P,0)+textSide(P,2,3)+
      (k===1?highlightSide(P,j,orange)+textSide(P,j,4):k?highlightSide(P,1,c)+textSide(P,1,5-j):'');
    return [draw(T,0,blue),draw(U,1,teal),['两块板都是直角三角形，各有一条直角边长 3。','左片的 4 是直角边，右片的 4 却是斜边。','左片斜边平方 3²＋4²＝25，斜边为 5。右片斜边只有 4。'][k]];
  },'斜边分别为 5 和 4，所以这两块板不能重合。');
  move('math.bnu-eight-lower-feet','两条垂线怎样传递长度','固定 AD＝13。改变 D 到一边的距离，另一边的垂距与 AF 一起更新。',5,3,6,1,v=>{
    const A=[38,78],D=[183,78],a=acos(Math.sqrt(169-v*v)/13),E=project(D,A,polar(A,100,-a)),F=project(D,A,polar(A,100,a));
    const side=(P,l,sign)=>paint([A,D,P],sign===1?teal:blue)+squareMark(A,P,D)+ang(P,A,D,ochre,21)+tick(D,P,1,teal)+named(P,l,10,sign*6);
    return [side(E,'E',-1)+side(F,'F',1)+named(A,'A',-12,0)+named(D,'D',12,0),
      '公共斜边 13','DE＝DF＝'+v,'AF²＝'+(169-v*v),'AF '+number(Math.sqrt(169-v*v)),'角平分线上的点到两边距离相等。AF²＝13²−'+v+'²＝'+(169-v*v)+'。'];
  },'当 DE＝5 时，DF＝5，AF 为 144 的算术平方根，即 12。','','垂距 DE');
  inspect('math.bnu-eight-lower-add','两个直角正对哪条边','切换两个直角三角形，再合看被标记的斜边。',['ACB','ADB','叠看两图'],k=>{
    const A=[46,78],B=[190,78],C=orb(-132,72),D=orb(42,72);
    const part=(P,s,c)=>paint([A,P,B],c)+squareMark(A,P,B)+named(P,s,0,s==='C'?-11:11);
    return [(k===1?'':part(C,'C',blue))+(k===0?'':part(D,'D',teal))+trace(A,B,orange)+named(A,'A',-12,0)+named(B,'B',12,0),
      '直角所在点',k===1?'':'∠ACB＝90°',k===0?'':'∠ADB＝90°','对边 AB',
      ['C 点的直角对面是 AB。','D 点的直角对面也是 AB。','两个三角形在 AB 上接合，AB 是公共斜边。'][k]];
  },'判断斜边要找直角所对的边，不受三角形朝向影响。');
  move('math.bnu-eight-lower-square-pair','半转时顶点走多远','O 是 BC 中点。拖动像点走完半圈，区分圆弧与直线距离。',180,0,180,10,v=>{
    const O=centre,A=orb(-125,50),B=orb(180,50),C=orb(0,50),T=[A,B,C],U=rotateAll(T,O,v);
    return [disk(50)+paint(T)+paint(U,teal)+(v?arc(-125,-125+v,muted,50,O,2)+trace(A,U[0],orange,2.5):'')+seg(O,A)+seg(O,U[0])+mark(O)+dial(O,U[0],1),
      'AO＝8','转 '+v+'°','直距 '+number(distance(A,U[0])*8/50),v===180?'经过 O':'比较弦与弧',
      v===180?'转过 180°，A、O 与像点共线且 O 在中间。直线距离是 8＋8＝16。':'旋转过程中，橙色线段表示原点位与像点间的直线距离，当前为'+number(distance(A,U[0])*8/50)+'。'];
  },'问两点的距离时量直线段。半转后它正好是直径。','°','绕 O 顺时针转动');
  move('math.bnu-eight-lower-parallel-test','在对角线两旁配对三个字母','调整 ∠BAC，追踪全等式中的 A、B、C 分别去了哪里。',42,30,60,2,v=>{
    const w=75/tan(v),T=para(w-103,75,103),[A,B,C,D]=T;
    return [paint([A,B,C])+paint([C,D,A],teal)+labels(T,'ABCD')+crossAngles(T)+tick(A,B)+tick(C,D),
      'ABC ≌ CDA','A ↔ C','B ↔ D','C ↔ A','BA 对应 DC，AC 对应 CA，所以 ∠DCA＝∠BAC＝'+v+'°。'];
  },'三个字母按原全等式的次序逐个对应。原题 ∠DCA＝42°。','°','∠BAC');
  move('math.translated-congruent-base-overlap','平移后还剩多少重叠','拖动绿色纸片的顶点向右平移。BC 和 EF 长度都为 11 厘米。',4,2,9,1,v=>{
    const A=[60,42],B=[29,112],C=[128,112],T=[A,B,C],U=shift(T,v*9,0),[D,E,F]=U;
    return [paint(T)+paint(U,teal)+trace(E,C,orange)+named(B,'B',0,13)+named(C,'C',0,13)+named(E,'E',0,13)+named(F,'F',0,13)+mark(A)+sliderPoint(D,9),
      '底边平移','BC＝11 cm','BE＝'+v+' cm','EC＝'+(11-v)+' cm','绿色底边左端向右移了 '+v+' 厘米。重叠段 EC 长 11−'+v+'＝'+(11-v)+' 厘米。'];
  },'原题平移 4 厘米，两底边重叠 7 厘米。','厘米','平移 BE');
  move('math.sss-extend-overlap-on-baseline','两头等长，同时添哪一段','拖动 F 改变中间段。B、E 留在原地，C 跟随 F 保持端段等长。',6,3,10,1,v=>{
    const points=[28,64,64+v*11,100+v*11],P=points.map(x=>[x,79]),[B,E,F,C]=P;
    return [seg(B,C)+sameMark(B,E,1,blue)+sameMark(F,C,1,blue)+trace(E,F,orange)+
      r(4,i=>pointLabel(P[i],'BEFC'[i],0,-17))+l(B[0],34,F[0],34,blue,3)+l(E[0],121,C[0],121,teal,3)+
      dashed([B[0],34],B)+dashed([F[0],34],F)+dashed(E,[E[0],121])+dashed(C,[C[0],121])+sliderPoint(F,11),
      '中段共享','BE＝FC','BF＝BE＋EF','CE＝FC＋EF','橙色 EF 是两条长线段共有的一段。两端相等，中间段无论长短，总长都相等。'];
  },'两边同时加 EF，就有 BE＋EF＝FC＋EF，即 BF＝CE。','格','共享 EF');
  inspect('math.equal-altitudes-hypotenuse-legs','在锐角三角形里找公共斜边','切换两条高围成的直角三角形，辨认直角对边。',['高 BD','高 CE','合看'],k=>{
    const A=[118,30],B=[48,120],C=[188,120],D=project(B,A,C),E=project(C,A,B);
    return [border([A,B,C])+labels([A,B,C],'ABC')+
      (k===1?'':paint([B,D,C])+squareMark(B,D,C)+named(D,'D',12,-6)+tick(B,D))+
      (k===0?'':paint([C,E,B],teal)+squareMark(C,E,B)+named(E,'E',-12,-6)+tick(C,E))+trace(B,C,orange),
      '底边 BC',k===1?'':'BD⊥AC',k===0?'':'CE⊥AB',k===2?'BD＝CE':'找直角对边',
      ['∠BDC 是直角，它对着 BC。','∠CEB 是直角，它也对着 BC。','两直角三角形共用斜边 BC，且直角边 BD、CE 等长，故全等。'][k]];
  },'直角顶点分别为 D 和 E，公共斜边为 BC。');
  move('math.recover-equal-remainders-for-opposite-corner-triangles','从等长整边减去相同的尾段','拖动 E，F 同步移动，保持 BE＝DF。观察 AE 与 CF。',3,2,9,1,v=>{
    const T=para(28,69,143),[A,B,C,D]=T,E=mix(B,A,v/11),F=mix(D,C,v/11);
    return [tris(T,'ABCD')+trace(B,E,orange)+trace(D,F,orange)+trace(A,E,blue)+trace(C,F,blue)+
      named(F,'F',0,13)+pointLabel(E,'E',0,-14)+sliderPoint(E,-13),
      'AB＝CD＝11','BE＝DF＝'+v,'AE＝'+(11-v),'CF＝'+(11-v),'整条对边各长 11，去掉橙色的 '+v+'，蓝色两段各为 '+(11-v)+'。'];
  },'平行四边形中 AB＝CD，原题各减 3，得 AE＝CF＝8。','','BE 和 DF');
  move('math.use-rotated-triangle-correspondence-to-derive-a-new-angle-or-length','绕 A 旋转，跟住一条边','拖动 D 转动绿色三角形。看 BC 两个端点的像。',56,22,76,2,v=>{
    const A=[89,106],B=[181,106],C=[149,56],D=rotate(B,A,-v),E=rotate(C,A,-v);
    return [paint([A,B,C])+paint([A,D,E],teal)+trace(B,C,orange)+trace(D,E,orange)+named(A,'A',-10,11)+
      named(B,'B',12,1)+named(C,'C',11,5)+pointLabel(D,'D',13,-1)+named(E,'E',-12,0)+dial(A,D),
      'A 固定','B → D','C → E','BC＝DE＝11','转过 '+v+'° 后，B 到 D，C 到 E。原边 BC 长 11，它的像边 DE 也长 11。'];
  },'旋转保持距离，找两个端点的像即可锁定 DE。','°','转角');
  move('math.check-arc-congruence-in-a-common-radius-before-using-equal-lengths','两个半径为 4 的圆','拖动右侧圆心，直至圆心重合。比较圆心位置与大小。',6,0,9,1,v=>{
    const A=[71,78],B=[71+v*11,78];
    return [disk(44,A,sky)+d(...B,44,teal+'33',teal,2)+seg(A,polar(A,44,-90),blue)+seg(B,polar(B,44,90),teal)+dashed(A,B)+mark(A)+sliderPoint(B,11),
      '半径均 4 cm','圆心距 '+v+' cm','两圆等大',v?'圆心不同':'完全重合',
      v?'半径相同，属于等圆。将乙圆向左平移 '+v+' 厘米即可重合。':'现在圆心也重合了，两个圆的轮廓完全对齐。'];
  },'题中圆心相距 6 厘米，半径相等，属于等圆。','厘米','圆心距离');
  move('math.transfer-equality-among-minor-arcs-chords-and-central-angles-in-equal-circles','转动圆心角使两端重合','橙扇和蓝扇都是 52°。拖动金点使两扇重合，比较弧和弦。',110,0,180,5,v=>{
    const part=(a,c)=>arcPath(centre,53,a,a+52,c+'24',0,true)+arc(a,a+52,c,53)+seg(orb(a,53),orb(a+52,53),c,3)+wire([orb(a,53),centre,orb(a+52,53)],c,1.4);
    return [disk(53)+part(-127,blue)+part(-127+v,orange)+mark(centre)+dial(centre,orb(-127+v,53),1),
      '同圆同角','圆心角 52°','端点差 '+v+'°',v?'沿圆转动':'弧、弦重合',
      '把橙色扇面逆转 '+v+'°，两组端点便会重合。对应的短弧和连接端点的弦也都重合。'];
  },'同圆中两个 52° 的圆心角所对短弧相等，弦也相等。','°','扇面转角');
  move('math.prove-equality-of-two-tangent-segments-from-the-same-external-point','两条切线共用哪条斜边','拖动外点 P。看两个直角标志沿圆移动，找它们共同的对边。',8,6,11,1,v=>{
    const O=[77,78],P=[77+12*v,78],a=acos(4/v),A=polar(O,48,-a),B=polar(O,48,a);
    return [disk(48,O)+paint([O,A,P])+paint([O,B,P],teal)+squareMark(O,A,P)+squareMark(O,B,P)+
      trace(O,P,orange)+named(O,'O',-10,0)+named(A,'A',0,-11)+named(B,'B',0,11)+pointLabel(P,'P',13,-12)+sliderPoint(P,12),
      '切点 A 和 B','OA⊥PA','OB⊥PB','公共斜边 OP','半径均为 4，OP 长 '+v+'。两边以 OP 为公共斜边，OA＝OB，所以 PA＝PB＝'+number(Math.sqrt(v*v-16))+'。'];
  },'半径垂直于过切点的切线。由斜边、直角边得两三角形全等，再得两切线段相等。','','OP');
  move('math.test-both-equal-sides-and-equal-angles-before-calling-a-polygon-regular','四个直角能保证正四边形吗','保持高度为 5，拖动右边改变宽度。观察哪些条件同时满足。',8,3,10,1,v=>{
    const T=boxPoints(43,41,15*v,75);
    return [paint(T)+r(4,i=>rightCorner(T,i))+sliderPoint(mix(T[1],T[2]),15)+textSide(T,0,v)+textSide(T,3,5),
      '正四边形？','四角相等',v===5?'四边相等':'邻边不等',v===5?'正方形':'一般矩形',
      v===5?'此时四边都长 5、四角都为直角，满足两个条件。':'邻边分别长 '+v+' 和 5。四角相等，四边却不全相等。'];
  },'正多边形要各边相等且各角相等。题中的矩形长宽不同，不能叫正四边形。','','矩形宽度');


  const cutTri=(v,w=v,base=[[42,35],[42,125],[194,125]],options={})=>{
    const [A,B,C]=base,[D,E]=[mix(A,B,v),mix(A,C,w)];
    return {A,B,C,D,E,g:paint(base)+paint([A,D,E],teal)+labels(base,'ABC')+
      named(D,'D',-11,0)+named(E,'E',7,-10)+trace(D,E,orange,3.1)};
  };
  const proportions=(v,w=1-v)=>'AD∶AB＝'+fraction(Math.round(v*100),100);
  move('math.justify-auxiliary-parallel-for-included-angle','平行切下一只小三角形','调节 D，始终保持 DE∥BC。比较两条边从 A 出发所取的份数。',50,20,80,5,v=>{
    const {g,A,B,C,D,E}=cutTri(v/100);
    return [g+parallelMarks(D,E)+parallelMarks(B,C)+arcHint([A,D,E],2)+ang(A,C,B),
      '从 A 量起','AD∶AB','AE∶AC','均为 '+fraction(v,100),
      'DE∥BC，△ADE∽△ABC。两条射线上从 A 量起，AD 和 AE 都截取了整边的 '+v+'%。'];
  },'从同一顶点量出对应的分段和整边，得到 AD∶AB＝AE∶AC。','%','AD 占 AB');
  const scaled=(V,n,opts={})=>pairTris(V,sizeSimple(V,n),opts);
  travel('math.compare-congruence-as-unit-similarity','让相似三角形的高重合','右图与左图保持相似。调整右图的高，观察边长怎样变化。','右图高',2,6,5,v=>{
    const V=[[1,4],[0,0],[6,0]],[T,U]=scaled(V,v/4),draw=(P,c,n)=>{
      const [A,B,C]=P,H=project(A,B,C);
      return paint(P,c)+perpendicular(A,H,C,orange)+txt(0.5*(B[0]+C[0]),132,'底 '+1.5*n+'　高 '+n,136,c);
    };
    return [twoPanels(draw(T,blue,4),draw(U,teal,v)),'对应高的比为 '+v+'∶4，所有对应边的比也为 '+v+'∶4。'+(v===4?'相似比为 1，判定全等。':'两图的对应角始终相等，但大小不同。'),
      '相似三角形的对应高之比等于相似比。对应高相等时相似比为 1。'];
  },'',.5);
  travel('math.pep9b-old-congruent','用周长比恢复最长边','左图周长 42、最长边 18。改变右图周长，按同样比例读取最长边。','右图周长',28,56,42,v=>{
    const V=sides(11,13,18),[T,U]=scaled(V,v/42,{flip:true}),draw=(P,n,c)=>paint(P,c)+highlightSide(P,0)+textSide(P,0,n*3/7,14)+txt(avg(P)[0],32,'周长 '+n,104,c);
    return [twoPanels(draw(T,42,blue),draw(U,v,teal)),'右图与左图的周长比为 '+v+'∶42，右图最长边为 18×'+v+'÷42＝'+v*3/7+' 厘米。','对应边的比等于周长比。两图周长都为 42 厘米时，最长边同为 18 厘米。'];
  },'厘米',7);


  // Similarity. Draw both members of every pair to the same scale.
  const tessellate=(T,n,c)=>{
    const [A,B,C]=T;
    return paint(T,c)+r(3,i=>{
      const P=[A,B,C][i],Q=[B,C,A][i],R=[C,A,B][i];
      return r(n-1,j=>seg(mix(P,Q,(j+1)/n),mix(P,R,(j+1)/n),c,1.1));
    });
  };
  const tiledRatio=(id,title,area,unit,answer)=>travel(id,title,'两边每一小段等长。改变右图每边份数，数出两个图中的小三角形。','右图每边',2,5,3,n=>{
    const [T,U]=scaled(tri(60,60,2),n/2,{h:87});
    return [twoPanels(tessellate(T,2,blue)+txt(93,136,'4 块 × '+area/4,119),tessellate(U,n,teal)+txt(267,136,n*n+' 块 × '+area/4,119)),
      '边长比 2∶'+n+'，面积比 4∶'+n*n+'。每小块面积为 '+area/4+unit+'，右图面积为 '+n*n*area/4+unit+'。',answer];
  },'份');
  tiledRatio('math.similar-scale-area','把面积 16 分成四个相同小块',16,'','相似图形的面积比等于相似比的平方。题中大图面积为 16×(3/2)²＝36。');
  move('math.derive-a-fixed-product-for-intercepts-of-a-moving-tangent-between-parallel-tangents','三条切线限定的截长','拖动左侧 D 改变正截长 x。观察右侧截长 y 如何随动，模型取 r＝4。',2,2,8,.5,x=>{
    const y=16/x,O=[118,96],A=[86,96],B=[150,96],D=[86,96-8*x],C=[150,96-8*y],T=project(O,D,C);
    return [disk(32,O)+seg(A,B)+trace(A,D,blue)+trace(B,C,teal)+seg(C,D,orange,2.8)+dashed(O,T)+squareMark(O,T,C,5)+
      named(O,'O',0,13)+named(A,'A',-12,7)+named(B,'B',12,7)+named(C,'C',13,-4)+pointLabel(D,'D',-14,-5)+pointer(D,8),
      '半径 r＝4','x＝'+x,'y '+number(y),'xy＝16','相似关系 x∶r＝r∶y 给出 xy＝r²。x＝'+x+' 时，y＝16÷'+x+'，结果为'+number(y,3)+'。'];
  },'两条截长取正，x 不能为零。等式两边同除以 x，得到 y＝r²/x，x＞0。','','AD 长度 x');
  move('math.find-a-positive-geometric-mean-between-two-segment-lengths','把交叉乘积拼成两个面积','左边是 4 乘 9 的矩形。拖动正方形右边，找到面积相等的位置。',5,2,8,1,v=>{
    const A=boxPoints(24,124-4*10,90,40),B=boxPoints(132,124-v*10,v*10,v*10);
    return [paint(A)+paint(B,teal)+textSide(A,0,'4 × 9')+textSide(B,0,v+'²')+sliderPoint(mix(B[1],B[2]),10),
      '4∶x 和 x∶9','4×9＝36','x²＝'+v*v,'x² '+rel(v*v,36)+' 36',
      v===6?'两块面积相等。4∶6＝6∶9。':'把比例两边同时乘 x×9，就需要 4×9 等于 x×x。当前两块面积不同。'];
  },'比例式可化为 x²＝4×9。图中 x 取正长度，若只作代数运算，−6 也满足原比例式。','','正方形边长 x');
  move('math.test-both-corresponding-angles-and-one-uniform-side-scale-for-polygon-similarity','同是矩形还要比什么','甲为 6×4，乙的长固定为 9。上下拖动乙的上边，比较两种倍率。',6,3,8,1,v=>{
    const T=boxPoints(25,121-44,66,44),U=boxPoints(115,121-v*11,99,v*11);
    return [paint(T)+paint(U,teal)+rightCorner(T,3)+rightCorner(U,3)+textSide(T,0,'6 × 4')+textSide(U,2,'9 × '+v)+pointer(mix(U[0],U[1]),11),
      '各角均 90°','长倍率 9/6','宽倍率 '+v+'/4',v===6?'两图相似':'倍率不同',
      '两组倍率分别为 1.5 和 '+v/4+'。'+(v===6?'对应角相等且对应边成比例。':'两个长宽比不同，还不能相似。')];
  },'题中乙的宽为 6，9÷6＝6÷4＝1.5，两个矩形相似。','','乙矩形宽');
  actionPair('math.read-ordered-vertex-and-side-correspondences-from-a-similarity-statement','从相似式追踪一条边','△ABC∽△EFD。按顺序把左边两个端点换成右图的字母。',['AB','BC','CA'],k=>{
    const [T,U]=scaled(triBase,1.36,{flip:true}),a=letterBag('ABC',k),z=letterBag('EFD',k);
    return [tris(T,'ABC')+highlightSide(T,k),tris(U,'EFD',teal)+highlightSide(U,k),a[0]+' 对 '+z[0]+'，'+a[1]+' 对 '+z[1]+'，所以 '+a+' 对应 '+z+'。'];
  },'BC 的对应边为 FD。顺序取自相似式，图形可翻转或缩放。',1);
  const peakTri=[[115,32],[39,120],[200,120]];
  const slantCut=(v,w=v,T=peakTri)=>{
    const [A,B,C]=T,D=mix(A,B,v),E=mix(A,C,w);
    return {T,A,B,C,D,E,g:paint(T)+paint([A,D,E],teal)+trace(D,E,orange,3)+labels(T,'ABC')+
      named(D,'D',-11,-5)+named(E,'E',11,-5)};
  };
  move('math.derive-side-division-and-nested-whole-ratios-from-a-parallel-segment-inside-a-triangle','分段比与整边比要分开','两腰各分 5 份。改变 AD 占的份数，始终保持截线平行于底边。',2,1,4,1,v=>{
    const {A,B,C,D,E,g}=slantCut(v/5),s=v+'∶'+(5-v);
    return [g+repeatedTicks(A,B,5)+repeatedTicks(A,C,5)+parallelMarks(D,E)+parallelMarks(B,C),
      '前段比余段','AD∶DB','AE∶EC','均为 '+s,'每条边前段占整边的 '+v+'/5，余下 '+(5-v)+'/5。前段比余段为 '+s+'。'];
  },'AD∶DB＝2∶3 时，AE∶EC＝2∶3。2∶5 表示的是 AE∶AC。','份','AD 占');
  move('math.prove-that-a-triangle-cross-section-is-parallel-from-matching-internal-side-ratios','相同份额为什么给出平行线','D 固定在 AB 的 2/5 处。移动 E，看何时落在经过 D 的辅助平行线上。',3,1,4,1,v=>{
    const {A,B,C,D,E,g}=slantCut(.4,v/5),P=mix(A,C,.4);
    return [g+repeatedTicks(A,B,5)+repeatedTicks(A,C,5)+dashed([36,D[1]],[205,D[1]],jade)+mark(P,teal,4),
      '比较整边份额','AD∶AB＝2/5','AE∶AC＝'+v+'/5',v===2?'DE∥BC':'未重合',
      v===2?'E 和辅助平行线截出的点重合。相同份额在一条线段内只能对应一个点。':'虚线平行于 BC，截出 AC 的 2/5。E 现在取 '+v+'/5，尚未落在交点处。'];
  },'过 D 的平行线在 AC 内确定唯一的 2/5 分点。该点就是题设 E，所以 DE∥BC。','份','AE 占五份中的');
  move('math.match-extended-triangle-sections-by-choosing-the-correct-rays-and-corresponding-bases','把截线推到三角形外','D、E 在两腰的延长线上。调节延长倍率，对照内外两条平行底边。',1.5,1.3,2,.1,v=>{
    const [A,D,E]=peakTri,B=mix(A,D,1/v),C=mix(A,E,1/v);
    return [tris([A,D,E],'ADE')+paint([A,B,C],teal)+named(B,'B',-14,-4)+named(C,'C',14,-4)+
      parallelMarks(D,E)+parallelMarks(B,C),
      '外图比内图','AD∶AB','DE∶BC','均为 '+fraction(Math.round(10*v),10),'两图共用 ∠A，DE∥BC 给相等的对应角。按 △ADE 到 △ABC 的顺序，边长比为 '+v+'。'];
  },'D、E 在外侧，DE 比 BC 长。所求为 DE∶BC＝3∶2。','倍','外图倍率');
  actionPair('math.establish-triangle-similarity-from-two-matched-angle-pairs','两个等角把名字排成哪一行','先追踪两个已经标记的角，再确定第三个顶点。',['对齐 A','对齐 B','补上 C'],k=>{
    const [T,U]=scaled(triBase,1.3,{flip:true}),draw=(P,c,s)=>tris(P,s,c)+r(k+1,j=>arcHint(P,j,[ochre,violet,teal][j]));
    return [draw(T,blue,'ABC'),draw(U,teal,'DFE'),['∠A＝∠D，首字母 A 和 D 对应。','∠B＝∠F，第二个位置要填 F。两角分别相等已足够。','余下的 C 对应 E，按顺序写作 △ABC∽△DFE。'][k]];
  },'角的对应顺序不由图形朝向决定。B 对应 F，不能写成 △ABC∽△DEF。');
  travel('math.test-sas-triangle-similarity-only-with-the-included-angle-between-scaled-sides','成比例的两边夹住同一个角','左图两边分别是右图的 2 倍。改变 ∠D，检查第三边的倍率。','∠D',30,100,60,v=>{
    const V=[[0,0],[8,0],polar([0,0],6,60)],W=[[0,0],[4,0],polar([0,0],3,v)],[T,U]=pairTris(V,W,{flip:true});
    const draw=(P,s,c)=>tris(P,s,c)+highlightSide(P,0,blue,3.6)+highlightSide(P,2,teal,3.6)+arcHint(P,0,orange);
    return [twoPanels(draw(T,'ABC',blue),draw(U,'DEF',teal)),
      '∠A＝60°，∠D＝'+v+'°。AB∶DE 和 AC∶DF 都等于 2，BC∶EF 为'+number(distance(T[1],T[2])/distance(U[1],U[2]),3)+'。'+(v===60?'三组倍率一致。':'缺少夹角相等的条件。'),
      '题中 ∠A＝∠D，正是两组比例边的夹角相等，由两边成比例且夹角相等判相似。'];
  },'°',5);
  inspect('math.pair-the-crossing-diagonal-triangles-in-a-trapezoid-and-propagate-the-base-ratio','梯形中两只相对的三角形','沿 AC 与 BD 追踪上下两组角，始终让 AD∥BC。',['对顶角','沿 AC','沿 BD'],k=>{
    const A=[60,35],B=[35,120],C=[201,120],D=[162,35],P=intersection(A,C,B,D);
    return [paint([A,P,D])+paint([C,P,B],teal)+border([A,B,C,D])+labels([A,B,C,D],'ABCD')+named(P,'P',16,-1)+
      (k===0?ang(A,P,D,orange)+ang(C,P,B,orange):k===1?ang(D,A,P,orange,23)+ang(B,C,P,orange,23):ang(A,D,P,orange,23)+ang(C,B,P,orange,23)),
      'AD∥BC',['∠APD','∠PAD','∠ADP'][k],['＝∠CPB','＝∠PCB','＝∠CBP'][k],['P 对 P','A 对 C','D 对 B'][k],
      ['相交的两直线给出对顶角，两图的 P 都在第二位。','AC 截两条平行线，A、C 处内错角相等。','BD 截两条平行线，D 对应 B。'][k]];
  },'由两对角相等，可按同一顺序写为 △APD∽△CPB。');
  const altitudeToHypotenuse=(a,z)=>{
    const h=Math.sqrt(a*z),[A,B,C]=dimView([[0,0],[a+z,0],[a,h]],163,88),D=project(C,A,B);
    return {A,B,C,D,g:paint([A,B,C])+seg(C,D,teal,2.8)+labels([A,B,C],'ABC')+named(D,'D',0,13)+squareMark(A,C,B)+squareMark(A,D,C)};
  };
  inspect('math.align-the-three-similar-right-triangles-created-by-the-altitude-to-a-hypotenuse','直角从 C 换到了哪里','将小三角形 ACD 单独着色。对照大三角形的直角与公共角。',['大图','小图','对应角'],k=>{
    const {A,B,C,D,g}=altitudeToHypotenuse(4,9);
    return [g+(k?paint([A,C,D],teal):'')+(k!==1?squareMark(A,C,B,12,orange):'')+(k?squareMark(A,D,C,12,orange):'')+(k===2?ang(B,A,C,violet,21):''),
      '对应顶点',k!==1?'大图直角 C':'',k?'小图直角 D':'',k===2?'A 对应 A':'',
      ['大三角形的斜边是 AB，直角在 C。','小三角形的斜边是 AC，直角在 D。','∠A 共用，直角 D 与大图的 C 对应，△ACD∽△ABC。'][k]];
  },'同一个字母 C 在大图中是直角顶点，在小图中却是锐角顶点。');
  move('math.derive-hypotenuse-projection-formulas-for-the-altitude-and-legs-of-a-right-triangle','让高的平方与两段乘积同步','AD 可调，DB 保持 9。对比斜边上的两段与高 CD。',4,2,9,1,v=>{
    const {A,B,C,D,g}=altitudeToHypotenuse(v,9);
    return [g+paint([A,C,D],teal)+trace(A,D,blue)+trace(D,B,orange)+squareMark(C,D,B)+
      txt(mix(A,D)[0],135,v,20)+txt(mix(D,B)[0],135,9,20),
      '斜边上的高','AD×DB＝'+v*9,'CD²＝'+v*9,'CD '+number(Math.sqrt(v*9)),
      '由 △ACD∽△CBD，AD∶CD＝CD∶DB。因此 CD²＝'+v+'×9＝'+v*9+'。'];
  },'高是正长度。题中 CD²＝4×9＝36，取正根 CD＝6。','','投影 AD');
  move('math.use-the-outer-to-inner-similarity-scale-to-compute-a-remainder-region','扣掉尖顶还剩几分之几','调整上面小三角形的边长比例。蓝色区域是要保留的部分。',2,1,3,1,v=>{
    const [A,B,C]=peakTri,D=mix(A,B,v/4),E=mix(A,C,v/4);
    return [tessellate(peakTri,4,blue)+polygon([A,D,E],ivory,ochre)+trace(D,E,orange)+labels(peakTri,'ABC')+named(D,'D',-10,-6)+named(E,'E',10,-6),
      '整图 16 格','截取 '+fraction(v,4),'去掉 '+v*v+' 格','剩 '+fraction(16-v*v,16),'按边长的比例 '+fraction(v,4)+' 截取，上方占去 '+fraction(v*v,16)+'，余下 '+fraction(16-v*v,16)+'。'];
  },'对应边比 1∶2，面积比 1∶4。扣去四分之一后还剩四分之三。','份','小图边长占四份中的');


  // A shared horizon makes the corresponding shadows readable at a glance.
  const postShadow=(x,y,h,w,c)=>{
    const A=[x,y],B=[x,y-h],Q=[x+w,y];
    return paint([A,B,Q],c)+seg(B,Q,orange,2,'4 3')+trace(A,B,c,4.5)+seg(A,Q,night,3.2)+squareMark(B,A,Q,6)+ang(A,Q,B,ochre,14)+mark(B,c);
  };
  const sunIcon=(x,y)=>d(x,y,8,gold)+r(8,i=>seg(polar([x,y],11,45*i),polar([x,y],15,45*i),ochre,1.8));
  move('math.infer-an-objects-height-from-simultaneous-shadows-on-a-common-level-plane','同一束平行光下的两根杆','改变光线与地面的夹角。两杆竖直、影子都在同一水平地面上。',45,37,71,2,v=>{
    const a=34/tan(v);
    return [sunIcon(44,34)+l(22,122,220,122,ink,1.6)+postShadow(34,122,34,a,blue)+postShadow(116,122,68,a*2,teal)+
      txt(45,71,'高 1',43,blue,13)+txt(119,39,'高 2',43,jade,13),
      '光线夹角 '+v+'°','短影 '+number(1/tan(v)),'长影 '+number(2/tan(v)),'高÷影 '+fmt(tan(v)),
      '杆与地面垂直，平行光给两影端相同的 '+v+'° 锐角。两组高与影长的比均为'+number(tan(v),3)+'。'];
  },'同一时刻、同一水平地面上的两组直角三角形有另一组锐角相等，因此相似。','°','光与地面夹角');
  move('math.model-a-horizontal-mirror-height-measurement-with-matched-right-triangles','镜中测高要量到哪里','拖动蓝色眼点的高度。小镜保持水平，镜点跟随反射路径移动。',1.5,1,1.9,.1,v=>{
    const X=[42,120],A=[42,120-v*22],D=[196,120],E=[196,32],O=mix(X,D,v/(v+4));
    return [l(24,120,217,120,ink,2)+paint([X,A,O])+paint([E,D,O],teal)+trace(A,X,blue)+trace(D,E,teal)+
      wire([A,O,E],orange,2.3)+ang(X,O,A,violet)+ang(D,O,E,violet)+b(O[0]-12,120,24,5,blue,2)+
      txt(O[0],139,'镜点',35)+txt(192,24,'物顶',45)+txt(43,A[1]-14,'眼',26)+pointer(A,22),
      '镜点两侧','眼高 '+v+' m','目标高 4 m','对应竖直边','图中橙色是视线。相似三角形的竖直边从水平镜面所在平面量到眼点，为 '+v+' 米。'];
  },'观察侧要取眼睛到水平镜面高度的垂直距离。全身高度和斜视线都不是这一段。','米','眼高');
  move('math.infer-an-inaccessible-width-by-building-two-right-triangles-from-a-common-sightline','交叉连线上的等角','拖动 B 调节 AB，保持 B、C、E 共线。辨认 C 处的橙角。',4,2,5,1,v=>{
    const A=[40,80],D=[193,80],C=[130,80],B=[40,80-10*v],E=[193,80+7*v];
    return [paint([A,B,C])+paint([D,E,C],teal)+seg(B,E)+squareMark(B,A,C)+squareMark(C,D,E)+
      ang(A,C,B,orange,25)+ang(E,C,D,orange,25)+named(A,'A',-11,4)+pointLabel(B,'B',-13,1)+
      named(C,'C',4,-14)+named(D,'D',11,-4)+named(E,'E',13,0)+pointer(B,10),
      '两条交线','∠ACB＝∠DCE','均 '+fmt(atan(v/9),1)+'°','直角在 A、D','A、C、D 在同一基线，B、C、E 在一条直线上。C 点两只相对的锐角始终相等。'];
  },'C 处相等的两个角是对顶角。与 A、D 两个直角合起来可判两图相似。','','AB 长度');
  const aperture=(x,y,h=51)=>l(x,y-h,x,y-4,ink,5)+l(x,y+4,x,y+h,ink,5)+d(x,y,3,gold,ink,1);
  move('math.derive-pinhole-projection-size-and-inversion-from-two-similar-triangles','物顶的光线穿过小孔以后','拖动左侧物顶。让视线沿同一条直线越过小孔，观察右侧光屏。',4,1,5,1,v=>{
    const A=[38,78-v*10],O=centre,B=[198,78+v*10];
    return [dashed([20,78],[218,78])+b(198,21,6,114,smoke,2)+arrow([38,78],A,blue)+arrow([198,78],B,teal)+
      seg(A,B,orange,2.3)+aperture(...O)+pointer(A,10)+txt(69,128,'物',20,blue)+txt(167,38,'屏',20,jade),
      '小孔居中','物顶高 '+v+' 格','像点在轴下','下移 '+v+' 格','图中物面和屏到小孔等距。物顶在轴上方 '+v+' 格，光线直行，穿过孔后到轴下方 '+v+' 格。'];
  },'过孔的直线在孔两侧分居光轴上下。实际两段距离不等时，倒立方向仍不改变。','格','物顶高度');
  move('math.use-similar-triangles-to-find-a-visibility-boundary-behind-an-obstacle','临界视线下降了多少','保持观察点高 6、前方水平距离 4。拖动障碍物顶部，比较下降量。',2,1,4,1,v=>{
    const x=38,y=124,A=[x,y-90],B=[98,y-15*v],Q=[x+15*24/(6-v),y],H=[x,B[1]];
    return [l(22,y,225,y,ink,1.4)+paint([A,H,B])+seg([x,y],A,blue,2.6)+trace(H,A,orange)+seg(A,Q,jade,2.4)+
      b(93,B[1],10,15*v,teal,1)+dashed(H,B)+squareMark(A,H,B,6)+mark(A)+txt(x,24,'眼',20)+txt(68,139,'水平 4',57,blue,12)+
      txt(154,38,'眼高 6',67,blue,13)+pointer(B,15),
      '向下作差','顶高 '+v,'下降 '+(6-v),'水平距 4','眼点和障碍顶的高度都从地面量起，视线下降 6−'+v+'＝'+(6-v)+'。'];
  },'原题两点高分别为 6 和 2，竖直下降量与水平距离此时恰好都是 4。','','障碍顶高');
  move('math.bound-a-similarity-based-measurement-using-positive-input-intervals','影长有误差，目标高度在哪段','移动参考影端，参考杆高固定 2，目标影长固定 12。看两个端点对应的高度。',3.5,3,4,.1,v=>{
    const h=24/v;
    return [postShadow(29,119,20,10*v,blue)+postShadow(95,119,h*10,120,teal)+sliderPoint([29+v*10,119],10)+
      txt(40,87,'高 2',48,blue,13)+txt(155,136,'影长 12',81)+txt(97,29,'目标',50,jade,13),
      '同一光照','参考影 '+v,'高度 '+number(h),'范围 6 至 8',
      '两组高与影长之比相等。目标高度为 12×2÷'+v+'，结果为'+number(h)+'。参考影越长，推得的高度越小。'];
  },'正数作除数时取两端验证。24÷4＝6，24÷3＝8，故目标高度落在 6 到 8 之间。','','参考影长');
  const centres=(x,y,step,lo,hi,O=0)=>l(x+lo*step,y,x+hi*step,y,ink,1.8)+r(hi-lo+1,i=>l(x+(i+lo)*step,y-5,x+(i+lo)*step,y+5,ink,1.15));
  inspect('math.recognize-a-homothety-by-a-common-center-and-one-signed-multiplier','先看在中心哪一侧，再读倍数','以 O 为中心，切换像点位置。原点位 P 在右边，OP 为 1 份。',['反向半倍','反向两倍','同向两倍'],k=>{
    const f=[-.5,-2,2][k],O=centre,P=[160,78],Q=mix(O,P,f);
    return [centres(118,78,21,-4,4)+arrow([118,53],[160,53],blue)+arrow([118,105],[Q[0],105],teal)+
      named(O,'O',0,-14)+named(P,'P',0,13)+named(Q,'P′',0,-14),
      'OP＝1 份','OP′＝'+Math.abs(f)+' 份',f<0?'分居两侧':'位于同侧','k＝'+f,
      '像点在 O 的'+(f<0?'另一侧，倍率为负。':'同侧，倍率为正。')+'距离放大到原来的 '+Math.abs(f)+' 倍，k＝'+f+'。'];
  },'题中 P 与 P′ 位于 O 两侧，且 OP′＝2OP，带方向的倍率为 −2。',1);
  move('math.compute-origin-centered-dilation-images-by-multiplying-both-coordinate-components','两个坐标都要跟着变','以原点为中心调节倍率。蓝点 P 为 (−2,5)，橙点为对应点。',2,1,2.5,.25,v=>{
    const {g,O,map}=axes(-7,5,-1,14,true,1,[20,18,190,120]),P=map([-2,5]),Q=map([-2*v,5*v]),H=map([-2*v,0]),K=map([0,5*v]);
    return [g+seg(O,Q,teal)+dashed(H,Q)+dashed(K,Q)+mark(P,blue,5)+mark(Q,orange,4)+named(O,'O',12,0),
      '中心 O','x′＝'+fmt(-2*v),'y′＝'+fmt(5*v),'P′'+xy([-2*v,5*v]),'横坐标与纵坐标同时乘 '+v+'。像点 P′ 的坐标是 '+xy([-2*v,5*v])+'。'];
  },'倍率为 2 时，(−2×2,5×2)＝(−4,10)。','倍','位似倍率');
  move('math.distinguish-translation-identity-and-finite-center-dilation-from-corresponding-point-lines','平移后对应点连线会相交吗','左右拖动橙点，让整个三角形向右平移。观察三条虚线的方向。',3,1,5,1,v=>{
    const {grid,map,s}=axes(0,11,0,7,false,1,[20,18,198,121]),V=[[1,1],[6,2],[2,6]].map(map),U=shift(V,v*s,0);
    return [grid+paint(V)+paint(U,teal)+r(3,i=>dashed([21,V[i][1]],[216,V[i][1]],blue)+stepArrow(V[i],U[i],ochre)+mark(V[i])+mark(U[i]))+
      sliderPoint(U[2],s),
      '向右 '+v+' 格','横坐标加 '+v,'纵坐标不变','三条线水平',
      '同一顶点与像点纵坐标相同，连线都水平。这个例子的三个原顶点高度各不相同，得到三条平行线。'];
  },'即使两个顶点在同一高度，非退化三角形的第三个也不会在该水平线上，至少有两条不同的水平线。','格','平移距离');
  inspect('math.compose-and-invert-signed-dilations-that-share-a-center','同中心的两次反向缩放','每格表示 1 个长度单位。先走 −2 倍，再走 −1/3 倍。',['原位置','第一次','第二次'],k=>{
    const N=[axisPoint(3),axisPoint(-6),axisPoint(2)];
    function axisPoint(n){return [148+18*n,78];}
    const O=axisPoint(0);
    return [centres(148,78,18,-6,3)+mark(O)+pointLabel(O,'O',0,-14)+r(k+1,i=>mark(N[i],shades[i],4)+
      arrow([148,36+i*40],[N[i][0],36+i*40],shades[i]))+pointLabel(N[k],['P','Q','R'][k],0,k===2?13:-13),
      '同一中心 O','起点在右 3',k?'Q 在左 6':'',k===2?'R 在右 2':'',
      ['设 P 在 O 右边 3 格。','乘 −2，方向反过来，距 O 的长度加倍成 6。','再乘 −1/3，回到原来一侧，距 O 为 2。与原来的 3 相比是 2/3。'][k]];
  },'同中心位似的倍率相乘，(−2)×(−1/3)＝2/3。');
  inspect('math.derive-a-rectangle-aspect-ratio-preserved-by-halving-the-long-side','纸张对半裁开，长边换了谁','用长宽比 √2 的纸张示范，切开后将右半张旋转 90°。',['原张','沿中线分','半张转向'],k=>{
    const w=67*Math.SQRT2,T=boxPoints(22,45,w,67),U=boxPoints(142,k===2?55:45,k===2?67:w/2,k===2?w/2:67);
    return [paint(T)+textSide(T,0,'L')+textSide(T,2,'宽 W')+(k?dashed(mix(T[0],T[1]),mix(T[2],T[3]),ochre,2)+paint(U,teal)+
      textSide(U,0,k===2?'W':'L/2')+textSide(U,2,k===2?'短 L/2':'长 W'):''),
      '统一顺序','原比 L∶W',k?'新长 W':'',k?'新宽 L/2':'',
      ['原纸的长为 L，短为 W。','原长减半，半张的长边变成 W，短边为 L/2。','半张旋转后，W 对应 L，L/2 对应 W。'][k]];
  },'按同一顺序列长宽比，L/W＝W/(L/2)。');
  travel('math.test-right-triangle-similarity-from-the-hypotenuse-and-one-leg','直角三角形补出第三边再判相似','两片斜边为 10 和 15，左片一条直角边为 6。调整右片对应边。','右片直角边',6,12,9,v=>{
    const [T,U]=pairTris(rightBoard(10,6),rightBoard(15,v),{flip:true}),remaining=Math.sqrt(225-v*v);
    const draw=(P,a,h,c)=>rightPiece(P,c)+textSide(P,1,h)+textSide(P,2,a)+textSide(P,0,fmt(Math.sqrt(h*h-a*a),2));
    return [twoPanels(draw(T,6,10,blue),draw(U,v,15,teal)),'由勾股定理，两片余下直角边分别是 8 和'+number(remaining)+'。'+(v===9?'三组对应边都放大 1.5 倍。':'给定直角边倍率与斜边倍率不同。'),
      '题中乙的余边为 12。15∶10＝9∶6＝12∶8＝3∶2，由三边成比例可判相似。'];
  });
  move('math.derive-two-margin-widths-for-a-centered-similar-inset-from-an-area-ratio','相似内框两边各留多少','外框为 30×18 厘米，内框保持居中相似。改变内框的宽，跟踪面积占比。',20,10,25,1,v=>{
    const T=boxPoints(28,24,180,108),U=sizeSimple(T,v/30),A=mix(T[3],T[0]),B=mix(T[1],T[2]);
    return [paint(T)+polygon(U,ivory,teal)+trace(A,mix(U[3],U[0]),orange)+trace(B,mix(U[1],U[2]),orange)+
      txt(118,83,v+' cm',55,jade,14)+sliderPoint(U[1],3),
      '宽度比 '+fraction(v,30),'面积比 '+fraction(v*v,900),'余宽 '+(30-v),'单边 '+(30-v)/2+' cm',
      '内框宽 '+v+' 厘米，左右两条橙色余段共 '+(30-v)+' 厘米。居中时每侧留 '+(30-v)/2+' 厘米。'];
  },'面积比 4/9，长度比 2/3，内宽 30×2/3＝20 厘米，每侧留 (30−20)÷2＝5 厘米。','厘米','内框宽');
  travel('math.derive-a-perimeter-ratio-from-one-scale-on-corresponding-sides','三条边一起加倍，周长怎样变','左图边长为 3、3、4。改变右图每条边的共同倍率。','边长倍率',1,3,2,v=>{
    const [T,U]=scaled(sides(3,3,4),v),draw=(P,n,c)=>paint(P,c)+r(3,i=>textSide(P,i,[4,3,3][i]*n,13,c,32));
    return [twoPanels(draw(T,1,blue),draw(U,v,teal)),'右图周长 '+3*v+'＋'+3*v+'＋'+4*v+'＝'+10*v+'。三条边同时乘 '+v+'，总和也乘 '+v+'。','相似三角形的对应边倍率等于周长倍率。原题为 10×2＝20。'];
  },'倍',.5);


  inspect('math.audit-a-similarity-height-report-from-raw-measurements-to-a-model','把测高报告还原成可复算的记录','报告只写 7.2 米。打开两组示范记录，按相似关系检查它们能否复算。',['只看结论','记录一','记录二'],k=>{
    const a=[0,2,2.5][k],z=[0,9,11.25][k],scale=10;
    const g=k?postShadow(30,116,16,a*scale,blue)+postShadow(96,116,72,z*scale,teal)+
      txt(40,86,'1.6 m',52,blue)+txt(35+5*a,134,a+' m',55)+txt(96+5*z,134,z+' m',75)+txt(104,33,'目标高',56,jade,13):
      l(40,123,198,123,smoke,2)+l(112,123,112,34,ink,3)+polygon([[112,34],[169,40],[112,63]],mint,teal)+txt(71,79,'7.2 米？',77,blue);
    return [g,'示范报告',k?'竖高÷影长':'缺原始读数',k?'1.6÷'+a:'缺对应关系',k?'＝7.2÷'+z:'难以复算',
      k?'这组示例用同一水平面、同一时刻的竖杆和影长，估计高度为 1.6×'+z+'÷'+a+'＝7.2 米。':'只有结果，别人无法检查输入数字、单位和模型。'];
  },'两次原始记录须各自成套，标明单位和对应边，写出相似依据与代入过程。图中数字仅示范记录格式。');
  const hill=(n)=>{
    const L=[33,121],T=[33,31],Q=[33+90*n,121],S=mix(T,Q,.75),P=[S[0],121];
    return {L,T,Q,S,P,g:paint([L,T,Q],blue)+paint([P,S,Q],teal)+trace(S,P,teal)+mark(Q)+mark(T)+trace(L,T,orange)+
      txt(35,24,'顶点',41,ochre,13)+txt(Q[0]-1,137,'观测点',58,jade,12)};
  };
  inspect('math.eliminate-an-inaccessible-baseline-with-two-equal-staff-sightlines','两次对准同一个顶点','换观测位置和样杆位置。两根示例样杆等高，杆与目标都垂直于共同水平线。',['近点','远点','叠看'],k=>{
    const a=hill(1),z=hill(1.8);
    return [(k===0?a.g:z.g)+(k===2?seg(a.Q,a.T,blue,2,'4 3')+trace(a.S,a.P,blue)+mark(a.Q):''),
      '同一目标','杆高相同','视线斜率不同','目标高度相同',
      ['近观测点经过近杆杆顶看向目标顶点。','更远的观测点经过远杆杆顶，视线更平缓。','两次小三角形水平边不同，两条视线的上端却共用同一目标顶点。'][k]];
  },'每一轮都可用相似写出目标高度，两式表示同一个未知量，所以可以列成等式。');
  actionPair('math.check-regular-polygon-similarity-by-side-count','换大小也相似，还是碰巧同形','尝试四种图形。比较对应边之比与对应角。',['菱形','正六边形','等腰三角','直角梯形'],k=>{
    const diamond=a=>[[-cos(a),0],[0,sin(a)],[cos(a),0],[0,-sin(a)]],trap=u=>[[0,0],[4,0],[u,2],[0,2]];
    const V=[diamond(31),regular(6,[0,0],1,0),tri(48,48),trap(3)][k],W=[diamond(45),regular(6,[0,0],1,0),tri(65,65),trap(2)][k];
    const [T,U]=scaled(V,1.3),Q=pairTris(V,W,{equalScale:false})[1],draw=(P,c)=>paint(P,c)+arcHint(P,k===3?1:0,orange);
    return [draw(T,blue),draw(k===1?U:Q,teal),['两个菱形的内角可以不同，即使各自四边等长也不够。','正六边形的内角都为 120°，每图六边各自等长，对应边的比都相等。','两个等腰三角形可以有不同的底角。','有直角和一对平行边，也不能保证余下两个角相等。'][k]];
  },'两只正六边形无论大小一定相似。其余类型均可找到一对反例。',1);
  move('math.smallest-enlargement-with-whole-square-tiles','三连方片如何整块放大','每张方片边长作为 1 个单位。增加行数，仍让长与宽保持 3∶1。',2,1,4,1,v=>{
    const {g}=tileGrid(3*v,v,(x,y,j,a,q,s)=>sq(x,y,s,tints[(q+Math.floor(a/3))%2],ink,.9),15);
    return [g+txt(118,29,3*v+' 列',82)+txt(118,132,v+' 行',82),'整块拼接','宽 '+v,'长 '+3*v,'用 '+3*v*v+' 张',
      '宽为 '+v+'，长必须为 '+3*v+'，需 '+v+'×'+3*v+'＝'+3*v*v+' 张。'+(v===1?'这是原图。':v===2?'这是比原图大的第一组整数尺寸。':'还能用更少的方片。')];
  },'方片不裁剪时，放大后的宽至少为 2，长为 6，共需 12 张。','行','宽度');
  travel('math.prove-third-side-equality-in-sss-similarity','三组边能否用同一个除数','左图边长 15、18、21。改变共同除数，检查缩小后是否得到 5、6、7。','共同除数',2,4,3,v=>{
    const [T,U]=scaled(sides(18,21,15),1/v,{equalScale:false,flip:true}),draw=(P,n,c)=>paint(P,c)+r(3,j=>textSide(P,j,[15,21,18][j]/n,13,c,44));
    return [twoPanels(draw(T,1,blue),draw(U,v,teal)),'分别除以 '+v+'，得到 '+[15,18,21].map(n=>n/v).join('、')+'。'+(v===3?'三项都与目标相符。':'目标应为 5、6、7。')+'两栏为读数分别放大。','15÷5＝18÷6＝21÷7＝3。与三个目标读数都匹配的除数是 3。'];
  });
  actionPair('math.choose-similarity-rule-by-known-data','逐项找反例，试验相似条件','两个图按同组条件画出。检查能否保证形状相同。',['一个角','等周长','等面积','三边比'],k=>{
    const V=[tri(30,60,10),sides(3,4,5),[[0,0],[6,0],[1,4]],sides(3,4,5)][k],
      W=[tri(30,90,9),tri(60,60,4),[[0,0],[6,0],[3,4]],sides(6,8,10)][k],[T,U]=pairTris(V,W);
    const draw=(P,c)=>paint(P,c)+(k===0?arcHint(P,0,orange):k===2?heightOn(P[2],P[0],P[1],orange):r(3,i=>textSide(P,i,fmt(edgeLengths(c===blue?V:W)[i]),12,c,22)));
    return [draw(T,blue),draw(U,teal),['都含 30°，另两个角却可不同。','周长均为 12。一只是直角三角形，另一只是等边三角形。','底都是 6、高都是 4。面积都为 12，但一只是等腰三角形，另一只不是。','3、4、5 对应 6、8、10，所有对应边均为原来的 2 倍。'][k]];
  },'三组对应边的比相等可直接判定相似。一个角、周长或面积相同都不能单独保证。');
  inspect('math.count-similar-triangle-pairs-in-parallel-stack','三只同顶点三角形怎样配对','以不同颜色描出一大一小两条边界，每对只数一次。',['小与中','小与大','中与大'],k=>{
    const [A,B,C]=peakTri,S=[.35,.66,1].map(v=>[A,mix(A,B,v),mix(A,C,v)]),[i,j]=[[0,1],[0,2],[1,2]][k];
    return [paint(S[j])+paint(S[i],teal)+r(3,u=>seg(S[u][1],S[u][2],u===i?jade:u===j?blue:grey,u===i||u===j?3.3:1.5)),
      '底边互相平行','小与中','小与大','中与大',
      ['先固定小图，和中图配成第一对。','小图还可与大图配成第二对。','剩余中图和大图配成第三对。三对都可用同一个顶角和平行线的同位角判相似。'][k]];
  },'共有 3 对。交换一对内部的先后顺序，不会产生新的组合。');
  move('math.intersection-height-of-crossed-segments','交叉线把两根杆连起来','左杆为 6 米，调节右杆高度。观察交点的高和下方两段宽度的比例。',12,6,12,1,v=>{
    const A=[40,123],B=[40,75],C=[198,123],D=[198,123-8*v],P=intersection(A,D,B,C),H=project(P,A,C),h=6*v/(6+v);
    return [wire([B,A,C,D],ink,3)+seg(A,D,blue)+seg(B,C,teal)+perpendicular(P,H,C,orange)+mark(P,orange,4)+txt(37,64,6,23)+
      txt(210,D[1]+3,v,18)+l(...A,...H,blue,4)+l(...H,...C,teal,4),
      '交点高度 h','h÷6 '+number(h/6),'h÷'+v+' '+number(h/v),'h '+number(h)+' m',
      '两个小三角形给出的宽度份额相加为 1，即 h÷6＋h÷'+v+'＝1。交点离地'+number(h)+' 米。'];
  },'右杆高 12 米时，方程两边乘 12，得 2h＋h＝12，即 h＝4 米。','米','右杆高');
  travel('math.pep9b-old-included','70° 角两边按同一倍率放大','短边从 6 变为 9。调节右图长边，检查两组倍率何时一致。','右图另一邻边',11,18,15,v=>{
    const make=(a,z)=>[[0,0],[z,0],polar([0,0],a,70)],[T,U]=pairTris(make(6,10),make(9,v));
    const draw=(P,a,z,c)=>paint(P,c)+arcHint(P,0,orange)+textSide(P,0,z)+textSide(P,2,a);
    return [twoPanels(draw(T,6,10,blue),draw(U,9,v,teal)),
      '短边倍率 9÷6＝1.5，长边倍率 '+v+'÷10＝'+v/10+'。'+(v===15?'两组倍率相同，且夹角均为 70°。':'保持同一夹角还不够。'),
      '短边对应短边，倍率 1.5。另一邻边长 10×1.5＝15 厘米。'];
  },'厘米');
  move('math.pep9b-old-sliding','平行横截线能有多长','AB 为 12，BC 为 18。拖动 D，保持 DE∥BC。',8,3,9,1,v=>{
    const {g,D,E,B,C}=cutTri(v/12,v/12,[[41,28],[41,124],[185,124]]);
    return [g+pointer(D,-8)+parallelMarks(D,E)+parallelMarks(B,C)+txt(113,138,'18',36),
      'AD∶AB',''+v+'∶12','DE∶18','DE＝'+1.5*v,
      '△ADE∽△ABC，故 DE＝BC×AD÷AB＝18×'+v+'÷12＝'+1.5*v+'。'];
  },'原题 AD＝8，比例为 8/12＝2/3，对应底边 DE＝12。','','AD 长度');
  move('math.pep9b-old-lettering','字面两个角离中心有多远','两个角沿各自的射线向中心缩小。调节第一个角的新距离，观察第二个角。',18,9,21,1.5,v=>{
    const O=[34,124],P=[34,28],Q=[162,124],T=[P,[162,28],Q,[139,124],[139,51],[34,51]],U=sizeSimple(T,v/24,O);
    return [dashed(O,P)+dashed(O,Q)+paint(T)+paint(U,teal)+named(O,'O',-9,7)+mark(P)+mark(Q)+mark(U[2],teal,4)+pointer(U[0],4),
      '原距 24、32','第一角 '+v,'倍率 '+v/24,'第二角 '+v*4/3,'缩小倍率为 '+v+'÷24＝'+v/24+'。另一处原距 32 厘米，新距 '+v*4/3+' 厘米。'];
  },'同一中心、同一倍率，另一个角缩小到 32×18÷24＝24 厘米。','厘米','第一处像点距中心');
  move('math.pep9b-old-inset','等腰三角形里放一只正方形','三角形底和高都是 16 厘米。拖动正方形顶边，比较横截宽度。',8,3,13,1,v=>{
    const A=[118,26],B=[66,130],C=[170,130],Q=boxPoints(118-3.25*v,130-6.5*v,v*6.5,v*6.5),
      D=mix(B,A,v/16),E=mix(C,A,v/16);
    return [paint([A,B,C])+paint(Q,v<=8?teal:red)+trace(D,E,orange,3)+pointer(mix(Q[0],Q[1]),6.5),
      '底、高都 16','方边 '+v,'截宽 '+(16-v),v===8?'顶角贴两腰':v<8?'还有空隙':'伸出两腰',
      '上方小三角形与原图相似，底和高仍相等。截宽 16−'+v+'＝'+(16-v)+'，'+(v===8?'恰好等于正方形边长。':v<8?'比正方形宽。':'容不下正方形的顶边。')];
  },'令正方形边长 x 与截宽 16−x 相等，得 x＝8 厘米。','厘米','正方形边长');
  move('math.pep9b-old-sight','把同向后退的距离放到一条线上','只看水平位置。两根杆相隔 30 米，近杆后退 4 米，调整远杆后退距离。',7,5,10,1,v=>{
    const a=27,s=4.65,z=a+30*s,u=a+4*s,w=z+v*s;
    return [l(21,82,223,82,ink,2)+r(2,i=>l([a,z][i],53,[a,z][i],82,teal,4))+
      l(a,39,z,39,teal,2)+txt(mix([a,0],[z,0])[0],30,'杆距 30',76)+
      l(a,82,u,82,orange,4)+l(z,82,w,82,orange,4)+dashed([u,82],[u,116])+dashed([w,82],[w,116])+
      l(u,116,w,116,blue,2.5)+txt((u+w)/2,136,'观测点间距 '+(26+v),149,blue,13)+mark([u,82])+sliderPoint([w,82],s),
      '同向后退','近杆 ＋4','远杆 ＋'+v,'差 '+(26+v)+' m','从近观测点到远观测点，先减去近杆退距，再加上远杆退距。30−4＋'+v+'＝'+(26+v)+' 米。'];
  },'只需比较基线位置。原题两观测点比杆脚多相距 7−4＝3 米，相隔 33 米。','米','远杆后退');


  phase('math.trace-a-reordered-middle-triangle-in-two-similarities','跨两条相似式追踪 AB','第一式按 ABC 与 DEF 排列。第二式把 F 调到首位，别让 D、E 跟丢。',['第一式','重排中图','第二式'],k=>{
    const names=['ABC','DEF','HIG'],g=r(3,i=>{
      const T=dimView(triBase,61+i*6,61,62+i*118,70),c=shades[i],s=names[i];
      return tris(T,s,c)+((i<2||k===2)?highlightSide(T,0,orange):'')+txt(62+i*118,129,i===1&&k?'FDE':i===2?'GHI':s,84,c);
    });
    return [g,['△ABC∽△DEF，A 对 D，B 对 E。橙色 AB 对应 DE。','第二式从 F 写起。在 FDE 中，D、E 分别是第二、第三个。','△FDE∽△GHI 中，D 对 H，E 对 I，所以 AB 最终对应 HI。'][k]];
  },'把每个端点各追踪两次，A→D→H，B→E→I。');
  move('math.place-a-pinhole-when-object-and-screen-are-fixed','移动小孔，找到像高 6 厘米','保持物高 3 厘米、物面到屏 45 厘米。拖动竖直孔板，观察倒立像的高度。',15,12,33,1,v=>{
    const Q=[31+4*v,66],h=3*(45-v)/v,T=[31,54],B=[211,66+4*h];
    return [dashed([21,66],[221,66])+arrow([31,66],T,blue)+arrow([211,66],B,teal)+seg(T,B,orange,2)+aperture(...Q,38)+
      l(215,24,215,114,grey,3)+sliderPoint([Q[0],104],4)+l(31,124,211,124,smoke,1.6)+
      txt(31+v*2,140,v,36)+txt(211-2*(45-v),140,45-v,36)+l(Q[0],118,Q[0],130,ink,1.6),
      '孔板位置','物距 '+v,'像距 '+(45-v),'像高 '+number(h),
      '像高＝3×'+(45-v)+'÷'+v+'，得'+number(h)+' 厘米。'+(v===15?'像高正好是物高的两倍。':'想让像高为 6，像距需为物距的两倍。')];
  },'物距和像距之比为 3∶6，两段合计 45 厘米，孔板离物面 15 厘米。','厘米','孔板离物面');
  inspect('math.restore-axis-coordinates-in-a-signed-dilation','带符号的倍率与正长度比','沿纵轴观察 A(0,−3)。变换像点，比较纵坐标之比与到原点的距离比。',['同向两倍','反向两倍','反向一倍'],k=>{
    const n=[2,-2,-1][k],{g,map,O}=axes(-6,6,-7,7),A=map([0,-3]),B=map([0,-3*n]);
    return [g+seg(O,B,teal,3.4)+named(O,'O',13,-10)+named(A,'A',-12,0,blue)+named(B,'A′',13,0,ochre)+
      txt(52,72,'x＝0',58,blue,13),
      '纵坐标比',-3*n+'÷(−3)','k＝'+n,'相似比 '+Math.abs(n),
      'A′ 为 (0,'+(-3*n)+')。两点'+(n<0?'分居 O 两侧':'在 O 的同一侧')+'，倍率为 '+n+'，相似比取其绝对值 '+Math.abs(n)+'。'];
  },'原题 6÷(−3)＝−2，相似比为 2。横坐标都为 0，不能拿 0 作除数。',1);
  move('math.shared-side-correspondence-switch','在共用顶角处找比例中项','AB＝18，AC＝12。将 D 沿 AB 滑动，检查 AB∶AC 和 AC∶AD 何时相同。',8,4,14,1,v=>{
    const A=[34,120],B=[205,120],C=polar(A,114,-45),D=mix(A,B,v/18);
    return [paint([A,B,C])+paint([A,C,D],teal)+named(A,'A',-11,5)+named(B,'B',11,5)+named(C,'C',0,-12)+
      ang(B,A,C,orange,22)+pointLabel(D,'D',0,15)+sliderPoint(D,9.5),
      'ABC 与 ACD','AB∶AC＝1.5','AC∶AD '+number(12/v),v===8?'符合相似式':'倍率不同',
      'AB 与 AC 对应，AC 又与 AD 对应。比较 18×'+v+'＝'+18*v+' 和 12²＝144。'+(v===8?'两积相等。':'两积还不相等。')];
  },'由 △ABC∽△ACD 得 18∶12＝12∶AD，所以 AD＝12²÷18＝8。','','AD 长度');
  travel('math.right-angle-match-evidence','直角相同，锐角怎样再配对','左图 ∠A＝34°。拖动 ∠D，观察 46° 和 56° 分别能否配对。','∠D',32,60,46,v=>{
    const [T,U]=pairTris(tri(34,56),tri(v,90-v)),draw=(P,s,c)=>tris(P,s,c)+rightCorner(P,2)+arcHint(P,0,orange)+arcHint(P,1,violet);
    return [twoPanels(draw(T,'ABC',blue),draw(U,'DEF',teal)),
      '左图锐角 34°、56°。右图锐角 '+v+'°、'+(90-v)+'°。'+(v===56?'∠B＝∠D，可按两角判相似。':v===34?'∠A＝∠D 也能判相似。':'只有一对直角相同。'),
      '∠D＋∠E＝90° 对任何这样的直角三角形都成立。所给选项中 ∠D＝56° 能补出第二对相等的角。'];
  },'°',2);
  inspect('math.successive-parallel-band-area','三角旗的中条带有几块','把旗面分为九个等面积小三角形，依次查看两条截线围成的区域。',['上层','上两层','中间带'],k=>{
    const [A,B,C]=peakTri,H=n=>[mix(A,B,n/3),mix(A,C,n/3)],T=[A,...H(1)],U=[A,...H(2)];
    return [tessellate(peakTri,3,blue)+paint(k===0?T:k===1?U:[T[1],T[2],U[2],U[1]],orange,2.7)+
      seg(...H(1),orange)+seg(...H(2),orange), '总计 9 块',['高的 1/3','高的 2/3','两面积相减'][k],['1² 块','2² 块','4−1＝3 块'][k],['占 1/9','占 4/9','占 1/3'][k],
      ['最上面三角形的高是原高的 1/3，面积为原图的 1/9。','前两层的高是原高的 2/3，面积为原图的 4/9。','用前两层面积减去顶层面积，4/9−1/9＝1/3。'][k]];
  },'条带边界平行于底边，顶端两个小三角形都与整旗相似。');
  move('math.opposite-homothety-gap','以原点为界把两个像连起来','P(3,4) 与 O 相距 5。调节相似比，分别向两侧取像。',2,1,2.5,.25,v=>{
    const {g,O,map}=axes(-10,10,-11,11,true,2),Q=map([3*v,4*v]),S=map([-3*v,-4*v]);
    return [g+trace(O,Q,teal)+trace(O,S,orange)+mark(map([3,4]),blue)+named(O,'O',-16,-9)+named(Q,'P′',17,1)+named(S,'P″',-17,1),
      'OP＝5','OP′＝'+5*v,'OP″＝'+5*v,'像距 '+10*v,
      '两像在原点两侧，各离原点 '+5*v+'。两点间距取两段之和，为 '+10*v+'。'];
  },'OP²＝3²＋4²＝25，OP＝5。原题两像都离 O 为 10，故间距 20。','倍','相似比');
  move('math.pinhole-frame-capture','倒像能否完整落在光屏上','左图横向距离分段缩放，只示意倒立方向。右图按屏面实际比例读像高。改变孔到屏的距离，屏高恒为 5 厘米。',8,4,14,1,v=>{
    const H=v/2,A=[30,45],B=[30,111],O=[88,78],x=88+v*3.5,Q=[x,78+33*(x-88)/58],U=[x,78-33*(x-88)/58];
    return [dashed([19,78],[140,78])+arrow(B,A,blue)+seg(A,Q,orange)+seg(B,U,teal)+aperture(...O,39)+
      l(x,40,x,116,grey,3)+b(157,43,54,70,sky,6,blue,1.3)+l(152,78,216,78,smoke,1)+
      arrow([184,78-H*7],[184,78+H*7],H>5?red:jade)+txt(77,134,'光路示意',95,ink,13)+txt(184,135,'屏面',44,blue,13),
      '物距 120 cm','屏高 5 cm','像高 '+H+' cm',H<=5?'完整容纳':'超出屏面',
      '按相似比计算，60×'+v+'÷120＝'+H+' 厘米。中心对齐，'+(H<=5?'像高不超过屏高。':'像高超出屏高 '+(H-5)+' 厘米。')];
  },'孔到屏距离为 8 厘米时，像高 4 厘米。像和屏中心对齐，上下各余 0.5 厘米。','厘米','孔到屏的距离');
  travel('math.polygon-corner-cut','把右上角的切口同步放大','左卡 8×6，右卡 20×15。试调右卡两条切口直角边。','右卡切口',2,8,5,v=>{
    const cut=(x,y,n,a,c)=>{
      const T=boxPoints(x,y,8*n,6*n),[A,B,C,D]=T,P=[B[0]-a,y],Q=[B[0],y+a];
      return paint([A,P,Q,C,D],c)+wire([P,B,Q],orange,2.5,'4 2')+seg(P,Q,orange,3)+txt(x+4*n,132,'切口 '+a/5+' cm',105,c);
    };
    return [twoPanels(cut(73,60,5,10,blue),cut(217,36,12.5,v*5,teal)),'整张卡片的放大倍率为 2.5。切口倍率为 '+v+'÷2＝'+v/2+'。'+(v===5?'两种倍率一致。':'切口和卡片的放大倍率还不一致。'),
      '对应长度都要乘 20÷8＝15÷6＝2.5。新切口沿两边各量 5 厘米。'];
  },'厘米');
  actionPair('math.aa-exterior-angle','从外角还原内角，再排对应次序','已知 ∠A＝50°，B 处外角为 110°。右图 ∠D＝70°、∠E＝50°。',['外角','内角','匹配'],k=>{
    const [T,U]=scaled(tri(50,70),1.1,{w:96,h:76,flip:true}),Q=addV(T[1],[22,0]);
    return [tris(T,'ABC')+seg(T[1],Q)+(k?arcHint(T,1,violet):ang(Q,T[1],T[2],orange))+
      (k===2?arcHint(T,0,ochre)+arcHint(T,2):''),tris(U,'EDF',teal)+
      (k===2?arcHint(U,1,violet)+arcHint(U,0,ochre)+arcHint(U,2):''),
      ['B 处的相邻外角与内角组成平角。','∠B＝180°−110°＝70°，它与右图的 ∠D 相等。','A 对 E，B 对 D，C 对 F，次序是 △ABC∽△EDF。'][k]];
  },'对应字母按角度 50°、70°、60° 依次填写。');
  actionPair('math.sas-hidden-choice','一条 12 能对应哪一边','两图都在同一顶点标出 60°。换看乙的 12 与甲的 3 或 6 对应。',['12 对 3','12 对 6'],k=>{
    const T0=[[0,0],[6,0],polar([0,0],3,60)],[T,U]=scaled(T0,k?2:4,{equalScale:false,flip:true});
    const draw=(P,n,c)=>paint(P,c)+arcHint(P,0,orange)+highlightSide(P,k?0:2,teal,3)+textSide(P,2,3*n)+textSide(P,0,6*n);
    return [draw(T,1,blue),draw(U,k?2:4,teal),k?'若 12 对应 6，倍率是 2，另一边为 3×2＝6。':'若 12 对应 3，倍率是 4，另一边为 6×4＝24。'];
  },'两图各自放大供读数。原题未指明 12 对应哪边，所以 6、24 都有可能。');
  travel('math.sss-middle','保留两根支条，试换第三根','左图模板为 3、4、5。右图保留 6 和 10，改变余下的长度。','第三根支条',6,13,9,v=>{
    const [T,U]=pairTris(sides(3,4,5),sides(6,v,10)),draw=(P,m,n,c)=>paint(P,c)+highlightSide(P,1,orange)+
      textSide(P,0,5*m)+textSide(P,1,n)+textSide(P,2,3*m);
    return [twoPanels(draw(T,1,4,blue),draw(U,2,v,teal)),'6 与 10 对应 3 与 5，共同倍率 2。橙色支条与 4 的比为 '+v/4+'。'+(v===8?'三组倍率一致。':'还没达到同一倍率。'),
      '保留 6、10 时，模板中只有 3、5 符合这个长度比。另一根应改用 4×2＝8。'];
  });
  tiledRatio('math.similar-contact-pressure','两块相似底面怎样比较面积',20,' 平方厘米','对应边之比为 2∶3，面积比为 4∶9，大底面面积为 20×9÷4＝45 平方厘米。');


  move('math.apply-and-compose-uniform-length-scale-factors-with-an-explicit-direction','沿着同一把尺看印刷倍率','原版边长 5 厘米。拖动右端改变印刷倍率。',1.4,.6,2,.1,v=>{
    const x=29+90*v;
    return [r(11,i=>l(29+i*18,76,29+i*18,82,grey,1.2)+(i%2?'':txt(29+i*18,100,i,27,ink,12)))+
      l(29,76,209,76,ink,1.5)+b(29,46,90,14,blue,3)+b(29,114,90*v,14,teal,3)+
      txt(74,36,'原版 5 cm',92,blue)+dashed([119,60],[119,76])+dashed([x,76],[x,114])+sliderPoint([x,121],90),
      '同一条边','倍率 '+v,'5 × '+v,'长 '+fmt(5*v)+' cm','新图中对应边的长度是 5×'+v+'＝'+fmt(5*v)+' 厘米。'];
  },'印成原来的 1.4 倍时，5×1.4＝7，新长 7 厘米。','倍','印刷倍率');
  move('math.derive-perimeter-scaling-by-summing-only-corresponding-boundary-edges','沿相似图形外沿走一圈','示例用周长为 24 厘米的矩形。改变右图倍率，展开两条周长带。',1.5,1,2,.1,v=>{
    const sizes=c=>[7,5,7,5].map(n=>n*c),draw=(x,z)=>r(4,j=>highlightSide(boxPoints(x-17.5*z,54-12.5*z,35*z,25*z),j,shades[j],4));
    return [draw(63,1)+draw(160,v)+splitBar(28,94,94,14,sizes(1),shades)+splitBar(28,116,94*v,14,sizes(v),shades)+sliderPoint([28+94*v,123],94),
      '甲周长 24 cm','每边乘 '+v,'总和乘 '+v,'乙 '+fmt(24*v)+' cm','每个同色段都乘 '+v+'，它们合起来的周长为 24×'+v+'＝'+fmt(24*v)+' 厘米。'];
  },'相似图形周长的比等于对应边的比。倍率 1.5 时，周长 36 厘米。','倍','对应边倍率');
  // Snowflake construction. A screen-clockwise boundary has its exterior on
  // the left in mathematical coordinates, hence the negative 60° SVG turn.
  const thirdBump=(A,B)=>{
    const M=mix(A,B,1/3),N=mix(A,B,2/3),Q=rotate(N,M,-60);
    return [A,M,Q,N];
  };
  const bumpAll=(T,limit=T.length)=>T.flatMap((P,i)=>i<limit?thirdBump(P,T[(i+1)%T.length]):[P]);
  const seedTriangle=regular(3,centre,55,-90);
  inspect('math.track-the-piece-count-and-total-boundary-length-of-a-snowflake-iteration','一边换四段，一圈换多少','每次把一条长 9 厘米的边换成四条长 3 厘米的折线段。',['原图','换一边','换两边','换三边'],k=>{
    const V=bumpAll(seedTriangle,k),left=3-k;
    return [dottedPath(seedTriangle)+paint(V,teal)+V.map(P=>mark(P,blue,2.5)).join(''),
      '第一轮','原边剩 '+left,'新段 '+4*k,'周长 '+(27+3*k)+' cm',
      '现有 '+left+' 条长度为 9 的边和 '+4*k+' 条长度为 3 的边，共 '+(3+3*k)+' 条，周长 '+(left*9+k*12)+' 厘米。'];
  },'三边全部替换后为 12 段，每段仍是 3 厘米，合计 36 厘米。');
  move('math.compare-parallel-offset-and-uniform-enlargement','四边等距外扩，形状还相似吗','原矩形为 6×4。拖动新矩形右边，让四边同时向外平移相同距离。',1,0,2,.25,v=>{
    const T=boxPoints(76,50,84,56),U=boxPoints(76-v*14,50-v*14,84+28*v,56+28*v);
    return [paint(U,teal)+paint(T)+textSide(T,0,6,10)+textSide(T,3,4,10)+sliderPoint(mix(U[1],U[2]),14),
      '原比 3∶2','新长 '+(6+2*v),'新宽 '+(4+2*v),'新比值 '+fmt((6+2*v)/(4+2*v),3),
      '左右各增 '+v+'，上下也各增 '+v+'，长宽各增 '+2*v+'。'+(v?'两边增加的比例不同，长宽比改变。':'未向外扩展，两矩形重合。')];
  },'向外各平移 1 后，长宽比为 8∶6＝4∶3，原为 3∶2，并不相似。','','外扩距离');
  move('math.test-simultaneous-perimeter-and-area-targets','周长变化与面积格子数','一小格代表原正方形。把每边和周长同时扩大相同倍数。',2,1,4,1,v=>{
    const g=tileGrid(v,v,(x,y,j,i,u,s)=>sq(x,y,s,j?mint:sky,ink,1.2),26).g;
    return [g,'边长 '+v+' 倍','周长 '+v+' 倍','每行 '+v+' 格','面积 '+v*v+' 倍',
      '大正方形每行有 '+v+' 格，共 '+v+' 行。面积变为原来的 '+v*v+' 倍。'];
  },'周长变成 2 倍，边长也变成 2 倍，面积变成 2×2＝4 倍。','倍','周长倍率');
  move('math.pep9b-old-distort','正方形在镜中变宽了多少','高度保持 6 厘米，拖动右侧像的边缘改变宽度。比较两个宽高比。',9,4,11,1,v=>{
    const T=boxPoints(25,52,54,54),U=boxPoints(116,52,v*9,54);
    return [paint(T)+paint(U,teal)+textSide(T,0,'6 × 6')+textSide(U,0,v+' × 6')+
      arrow([86,79],[108,79],ochre)+sliderPoint(mix(U[1],U[2]),9),
      '高度 6 cm','原比值 1','镜中宽 '+v,'宽÷高 '+number(v/6),
      '镜中矩形的宽高比值为 '+v+'÷6，得'+number(v/6)+'。'+(v===6?'宽和高相等。':'宽高比已不同于正方形。')];
  },'宽 9 厘米、高 6 厘米，宽高比的比值为 9÷6＝1.5。','厘米','镜中宽度');
  move('math.folded-sheet-even-pair','每次沿当前长边对折','沿长边中线分开并保留左半或上半。看长边方向每次怎样交替。',4,0,4,1,n=>{
    let w=101*Math.SQRT2,h=101,g='';
    for(let i=0;i<n;i++){
      g+=dottedPath(boxPoints(44,27,w,h),muted);
      if(w>h)w/=2;else h/=2;
    }
    const pts=boxPoints(44,27,w,h);
    return [g+paint(pts,teal)+highlightSide(pts,w>h?0:3,orange),
      '对半 '+n+' 次',w>h?'长边横向':'长边竖向','面积 '+fraction(1,2**n),'长边 '+['原长','√2/2','1/2','√2/4','1/4'][n],
      '每次面积减半，长边与上一次长边之比为 1/√2。当前的长边是最初长边的 '+['1','√2/2','1/2','√2/4','1/4'][n]+'。'];
  },'每两次长边才减半。四次后长边为原长的 1/4，面积则为 1/16。','次','裁开次数');
  actionPair('math.snowflake-added-triangle-area','第二轮的一小块比第一轮小多少','观察左图的新三角形，再看右图把第一轮的一块划成等面积小格。',['第一轮','第二轮','比较单块'],k=>{
    const U=regular(3,[93,78],54),V=bumpAll(U),Q=bumpAll(V),P=regular(3,[267,91],60),
      newTips=V=>r(V.length/4,i=>paint(V.slice(4*i+1,4*i+4),orange));
    return [paint(k?Q:V)+newTips(k?Q:V),k?tessellate(P,3,blue)+paint([P[0],mix(P[0],P[1],1/3),mix(P[0],P[2],1/3)],orange):paint(P,orange),
      ['左图每条边新增一个等边三角形。右栏放大其中一块。','第二轮新增的小三角形，边长变为第一轮新增单块的 1/3。','把第一轮的单块分成 9 块，第二轮新增的每一块恰取其中 1 块。'][k]];
  },'这里只比较新增的单块，面积比为 (1/3)²＝1/9，无须乘新增块数。');
  inspect('math.snowflake-wire','中段改成两腰，折线长多少','把 12 厘米的线段分成三段，只替换中间一段。',['三等分','添两边','去底边'],k=>{
    const A=[35,105],B=[201,105],[,M,Q,N]=thirdBump(A,B);
    return [trace(A,M,blue)+trace(N,B,blue)+(k<2?trace(M,N,blue):dashed(M,N))+(k?wire([M,Q,N],orange,3.9):'')+
      [A,M,N,B].map(P=>mark(P)).join('')+r(3,i=>txt(63+55*i,126,k===2&&i===1?'去掉':4,49)),
      '原长 12 cm','每段 4 cm',k?'新增 2 段':'分 3 段',k===2?'新长 16 cm':'保留两端',
      ['12÷3＝4，每个小段长 4 厘米。','以中段为底，另两边各为 4 厘米。','去掉中段，沿蓝段和橙段数共四段。4×4＝16 厘米。'][k]];
  },'替换一段为两段，净增一段 4 厘米，所以总长 16 厘米。');


  // A perpendicular to a side uses the foot on its supporting line, never
  // an endpoint approximation. All three formulas below use Euclidean units.
  const incenter=([A,B,C])=>{
    const a=distance(B,C),q=distance(A,C),z=distance(A,B);
    return times(addV(addV(times(A,a),times(B,q)),times(C,z)),1/(a+q+z));
  };
  const footMark=(P,A,B,c=jade)=>{
    const H=project(P,A,B);
    return perpendicular(P,H,distance(H,B)>distance(H,A)?B:A,c);
  };
  const innerFrame=(T=peakTri)=>{
    const I=incenter(T),H=T.map((P,i)=>project(I,...leg(T,i))),r=distance(I,H[0]),[A,B,C]=T;
    const bisect=(k,col=teal)=>{
      const [X,O,Y]=corner(T,k);
      return seg(O,I,col,2.4)+ang(X,O,I,col,15)+ang(I,O,Y,col,20);
    };
    const foot=k=>footMark(I,...leg(T,k),[blue,ochre,teal][k]);
    return {A,B,C,I,H,r,g:tris(T,'ABC'),bisect,foot};
  };
  const angleRig=(deg=22,h=149,x=36,y=78)=>{
    const O=[x,y],A=polar(O,h,-deg),B=polar(O,h,deg);
    return {O,A,B,g:wire([A,O,B],ink,2.2)+named(O,'O',-12,0)+named(A,'A',13,0)+named(B,'B',13,0)};
  };
  const bothFeet=(O,A,B,P,labels=true)=>{
    const D=project(P,O,A),E=project(P,O,B);
    return {D,E,g:footMark(P,O,A,blue)+footMark(P,O,B,teal)+seg(O,P,orange,2.6)+
      (labels?pointLabel(D,'D',-4,-11)+pointLabel(E,'E',-4,11):'')};
  };
  move('math.construct-angle-bisector-equal-arcs-intersection','圆规开口改变，哪两个长度仍相等','以 O 为圆心。左右拖动圆弧中部，观察两条射线上的交点 M、N。',7,4,9,1,v=>{
    const {O,A,B,g}=angleRig(),M=polar(O,14*v,-22),N=polar(O,14*v,22);
    return [g+arc(-27,27,orange,14*v,O,2.7)+sameMark(O,M,1,blue)+sameMark(O,N,1,blue)+
      named(M,'M',-3,-12)+named(N,'N',-3,12)+sliderPoint([36+14*v,78],14),
      '以 O 画弧','半径 '+v,'OM＝'+v,'ON＝'+v,'M、N 同在半径为 '+v+' 的圆上，OM 与 ON 都是半径。'];
  },'第一步保证 OM＝ON。弧上截出的弦 MN 不一定等于半径。','','圆规开口');
  move('math.triangle-distinguish-median-angle-bisector-and-altitude-from-marks','只有直角能说明是中线吗','拖动顶点 A，垂足 D 同步移动。底边 BC 为 10 格。',3,2,8,1,v=>{
    const A=[38+16*v,37],B=[38,119],C=[198,119],D=[A[0],119];
    return [paint([A,B,C])+perpendicular(A,D,C,orange)+named(B,'B',-11,4)+named(C,'C',11,4)+named(D,'D',0,13)+
      pointLabel(A,'A',0,-14)+sliderPoint(A,16),
      'AD⊥BC','BD＝'+v,'DC＝'+(10-v),v===5?'恰好是中线':'两段不等',
      '直角始终存在，所以 AD 一直是高。'+(v===5?'此时恰好还平分底边。':'底边未被平分，AD 不是中线。')];
  },'原图仅凭直角标记可确认 AD 为高。判中线还要两段相等，判角平分线还要两角相等。','格','BD 长度');
  const angleHalves=(deg)=>{
    const a=(180-deg)/2-5,z=180-deg-a,[B,C,A]=dimView(tri(a,z),162,91),{I,g,bisect}=innerFrame([A,B,C]);
    return g+bisect(1,blue)+bisect(2,teal)+ang(B,I,C,orange,16)+named(I,'I',0,-13);
  };
  move('math.angles-at-intersection-of-two-interior-triangle-bisectors','角平分线交点处的角','改变 ∠A，追踪两个底角的一半在 △BIC 中占多少。',58,40,96,2,v=>{
    const half=(180-v)/2;
    return [angleHalves(v),'∠A＝'+v+'°','底角和 '+(180-v)+'°','半角和 '+half+'°','∠BIC '+(180-half)+'°',
      '△BIC 的两个底角合计 (180°−'+v+'°)÷2＝'+half+'°。顶角 ∠BIC＝180°−'+half+'°＝'+(180-half)+'°。'];
  },'∠A＝58° 时，底角和 122°，两个半角合计 61°，∠BIC 为 119°。','°','∠A');
  move('math.triangle-centroid-locate-by-concurrence-of-medians','两条中线交在哪里','横移顶点 A。D 是 BC 中点，E 是 AC 中点。跟踪两条中线交点。',3,2,8,1,v=>{
    const A=[38+16*v,38],B=[38,120],C=[198,120],D=mix(B,C),E=mix(A,C),G=intersection(A,D,B,E);
    return [paint([A,B,C])+seg(A,D,blue,2.7)+seg(B,E,teal,2.7)+tick(B,D)+tick(D,C)+tick(A,E,2)+tick(E,C,2)+
      named(B,'B',-12,3)+named(C,'C',12,3)+named(D,'D',0,13)+named(E,'E',13,-4)+
      named(G,'G',v>5?-14:14,-9,ochre)+pointLabel(A,'A',0,-15)+sliderPoint(A,16),
      '匀质三角板','BD＝DC','AE＝EC','AD、BE 交于 G',
      '底边中点 D 不动，E 随 A 移动。连接 A 与 D、B 与 E，交点 G 位于从 A 到 D 的三分之二处。'];
  },'均匀、等厚的三角板的理论重心在中线交点，可用 AD 和 BE 定位。','格','A 的水平位置');
  move('math.angle-bisector-equal-perpendicular-distances-to-two-sides','沿角平分线移动 P，量两条垂距','拖动 P，保持 ∠AOP＝∠POB。找出与两边成直角的线段。',10,6,13,1,v=>{
    const {O,A,B,g}=angleRig(),P=[36+v*10,78],{D,E,g:h}=bothFeet(O,A,B,P);
    return [g+h+ang(A,O,P,ochre,26)+ang(P,O,B,ochre,26)+pointLabel(P,'P',18,0)+sliderPoint(P,10),
      '垂足 D、E','PD '+number(distance(P,D)/10),'PE '+number(distance(P,E)/10),'垂距相等',
      'OP 长 '+v+'。蓝色 PD 与绿色 PE 都从 P 垂直落到角的边上，长度均为'+number(v*sin(22))+'。'];
  },'角平分线上的点到两边的距离相等，所以 PD＝PE。','','OP 长');
  move('math.angle-interior-equidistant-point-implies-internal-bisector','从两条相等的垂线反推平分线','把 P 上下移动到两条垂距都为 3 的位置，比较 O 处两个角。',0,-1.5,1.5,.25,v=>{
    const {O,A,B,g}=angleRig(),P=[36+36/sin(22),78-v*12],{D,E,g:h}=bothFeet(O,A,B,P);
    return [g+h+pointLabel(P,'P',16,0)+ang(A,O,P,blue,30)+ang(P,O,B,teal,30)+pointer(P,12),'P 在角内',
      'PD '+number(distance(D,P)/12),'PE '+number(distance(E,P)/12),v?'两垂距不同':'两垂距都为 3',
      '∠AOP 约 '+fmt(measure(A,O,P),1)+'°，∠POB 约 '+fmt(measure(P,O,B),1)+'°。'+(v?'垂距不同，两个角也不同。':'两个直角三角形共用 OP，垂距相等，故全等。')];
  },'在角内部且到两边距离相等的点位于角平分线上。两垂距都为 3 时，OP 平分 ∠AOB。','','P 上移量');
  inspect('math.prove-incenter-concurrency-using-equal-distances-and-converse','联系三条边的共同垂距','I 是两条内角平分线的交点。逐一使用 B、C 处的等距性质。',['从 B 看','从 C 看','连起来'],k=>{
    const {I,g,bisect,foot}=innerFrame([[95,29],[32,120],[202,120]]);
    return [g+(k!==1?bisect(1)+foot(0):'')+(k?bisect(2)+foot(2):'')+foot(1)+named(I,'I',1,-13),
      '交点 I',k!==1?'BA 与 BC':'',k?'CA 与 CB':'','共同边 BC',
      ['从 B 看，I 到 BA、BC 两边的距离相等。','从 C 看，I 到 CA、CB 两边的距离相等。','BC 和 CB 表示同一条边。两次等距都用到了 I 到这条边的距离。'][k]];
  },'中间量是 I 到 BC 的垂直距离，可以串起对三边的等距关系。');
  move('math.prove-isosceles-from-equal-interior-angles-and-match-opposite-sides','等角所对的是哪两条边','上下拖动顶点 Z，保持两底角相等。按颜色配对角和对边。',6,3,8,1,v=>{
    const X=[46,121],Y=[190,121],Z=[118,121-v*11],a=measure(Y,X,Z);
    return [paint([X,Y,Z])+ang(Y,X,Z,blue,22)+ang(X,Y,Z,orange,22)+trace(Y,Z,blue)+trace(X,Z,orange)+
      named(X,'X',-10,5)+named(Y,'Y',10,5)+pointLabel(Z,'Z',0,-15)+pointer(Z,11),
      '底角均 '+fmt(a,1)+'°','∠X 对 YZ','∠Y 对 XZ','YZ＝XZ',
      '两个底角都约为 '+fmt(a,1)+'°。与 X 不相连的边是 YZ，与 Y 不相连的边是 XZ。'];
  },'同一三角形中等角对等边，∠X＝∠Y 给出 YZ＝XZ。','','底边上的高');
  move('math.combine-an-exterior-angle-bisector-and-the-extended-opposite-side-in-angle-chasing','用两次外角关系找到 ∠BEC','保持 ∠BAC 为 70°。改变 B 角，观察外角的平分线 CE 与延长线 BA 的交点。',34,26,42,2,v=>{
    const V=tri(v,110-v,6),[B0,C0,A0]=V,E0=intersection(B0,A0,C0,polar(C0,1,(v+70)/2)),
      [B,C,A,E]=dimView([...V,E0],166,88,108,79),D=[207,C[1]];
    return [paint([A,B,C])+seg(B,E)+seg(C,D)+seg(C,E,teal,2.7)+ang(A,C,E,orange,19)+ang(D,C,E,ochre,24)+ang(C,E,B,blue,28)+
      named(A,'A',-5,-13)+named(B,'B',-9,9)+named(C,'C',0,13)+named(E,'E',11,-7)+named(D,'D',0,13),
      '∠B＝'+v+'°','外角 '+(70+v)+'°','∠ECD '+(70+v)/2+'°','∠BEC '+(70-v)/2+'°',
      '∠ACD＝70°＋'+v+'°，平分得 ∠ECD＝'+(70+v)/2+'°。再减去 ∠EBC＝'+v+'°，得到 ∠BEC＝'+(70-v)/2+'°。'];
  },'原题 B 角为 34°，∠ACD＝104°，∠ECD＝52°。作为 △BEC 的外角，52° 减 34° 得 18°。','°','∠ABC');
  move('math.bnu-eight-upper-half-angle-lines','两只内错角分别平分','保持两条水平线平行，改变截线倾角。观察绿色角平分线。',126,100,140,2,v=>{
    const x=36/tan(180-v),A=[118-x,42],B=[118+x,114],P=[26,42],Q=[210,114],U=polar(A,54,180-v/2),V=polar(B,54,-v/2);
    return [l(22,42,219,42,blue,2)+l(22,114,219,114,blue,2)+seg(mix(A,B,-.25),mix(A,B,1.25))+
      trace(A,U,teal,2.6)+trace(B,V,teal,2.6)+ang(P,A,U,orange,17)+ang(U,A,B,orange,21)+ang(A,B,V,orange,21)+ang(V,B,Q,orange,17),
      '平行线内侧','内错角相等','各 '+v+'°','半角 '+v/2+'°',
      '两个内错角同为 '+v+'°，各自平分后，每条平分线与原截线在对应角内的夹角都是 '+v/2+'°。'];
  },'先定位题目指的 126° 钝角，再平分得 63°。','°','内错角');


  move('math.bnu-eight-lower-median','顶角平分线落在底边哪里','上下拖动顶点，保持两腰等长和底边长 22 厘米。看底边的两段。',8,4,12,1,v=>{
    const A=[118,121-7*v],B=[41,121],C=[195,121],D=mix(B,C);
    return [paint([A,B,C])+tick(A,B)+tick(A,C)+trace(A,D,teal,2.6)+ang(B,A,D,orange,24)+ang(C,A,D,orange,24)+
      squareMark(A,D,C)+txt(79,137,'11',32)+txt(157,137,'11',32)+mark(D)+pointer(A,7),
      '底边 22 cm','顶角平分线','也是底边中线','每段 11 cm',
      '改变顶点后两腰仍等长。平分线两侧三角形有两腰相等、顶角各一半、公共边相同，底边两段相等。'];
  },'等腰三角形的顶角平分线也是底边中线。22÷2＝11 厘米。','厘米','三角形的高');
  move('math.bnu-eight-lower-distance','已知一条垂距，另一条是多少','点 P 在角平分线上。调整它到 OA 的距离，对照两条垂线。',7,3,8,1,v=>{
    const {g,O,A,B}=angleRig(22,154),P=[O[0]+v*6.6/sin(22),78],{g:h,D,E}=bothFeet(O,A,B,P,false);
    return [g+h+tick(D,P)+tick(E,P)+named(P,'P',13,0)+ang(A,O,P,ochre,19)+ang(P,O,B,ochre,19),
      'P 在平分线上','到 OA '+v+' cm','到 OB '+v+' cm','垂距相等',
      '调整时 P 始终在角平分线上。到 OA 的距离为 '+v+' 厘米，到 OB 的距离也为 '+v+' 厘米。'];
  },'平分线上的点到角的两边距离相等，题中两条垂距都是 7 厘米。','厘米','到 OA 的垂距');
  move('math.bnu-eight-lower-highway','图上两条等距线，换算到实地','图示比例尺 1∶10000。两条线代表道路，改变 P 到两路的相同图距。',3,1,4,.5,v=>{
    const {O,A,B,g}=angleRig(),P=[36+v*12/sin(22),78],{D,E}=bothFeet(O,A,B,P,false);
    return [seg(O,A,grey,6)+seg(O,B,grey,6)+g+footMark(P,O,A,blue)+footMark(P,O,B,teal)+named(P,'P',14,0)+
      l(45,130,93,130,ink,1.6)+repeatedTicks([45,130],[93,130],4)+txt(68,120,'400 m',50,blue,12),
      '1∶10000','1 cm → 100 m','图距 '+v+' cm','每路 '+v*100+' m',
      '每条垂线图距 '+v+' 厘米，换为实际长度是 '+v*10000+' 厘米，即 '+v*100+' 米。'];
  },'1 厘米表示 100 米。图上两段都长 3 厘米，实际到两路各 300 米。','厘米','图上垂距');
  move('math.bnu-eight-lower-heights','从另一侧的垂距找到三角形的高','OB 固定为 9 厘米。点 P 沿平分线移动，观察垂直 OB 的绿色高。',4,2,5,.5,v=>{
    const {g,O,A,B}=angleRig(30,99,49),P=[49+22*v,78],{g:h}=bothFeet(O,A,B,P,false);
    return [paint([O,P,B],teal)+g+h+named(P,'P',14,0)+ang(A,O,P,ochre,18)+ang(B,O,P,ochre,18),
      '底为 OB','底长 9 cm','高 '+v+' cm','面积 '+4.5*v+' cm²',
      '到 OA 的距离为 '+v+' 厘米，同样也是 P 到 OB 的垂距。因此 △POB 面积为 9×'+v+'÷2＝'+4.5*v+' 平方厘米。'];
  },'题中给出的 4 厘米需先由等距性质传到 OB 上，才能作高。面积为 18 平方厘米。','厘米','到 OA 的垂距');
  move('math.bnu-eight-lower-centreline','三边的垂距如何一起变','保持三角形相似，调节内心 I 到一边的距离。沿三个直角标记读数。',5,3,6,1,v=>{
    const T=sizeSimple(peakTri,v/6,centre),{g,I,foot,bisect}=innerFrame(T);
    return [g+bisect(1)+bisect(2)+r(3,i=>foot(i))+named(I,'I',0,-12),
      '内心到三边','相同垂距 '+v,'3 × '+v,'合计 '+v*3,
      '由两条角平分线的性质，I 到三边的垂距都为 '+v+'，三段之和 '+v+'＋'+v+'＋'+v+'＝'+v*3+'。'];
  },'角平分线的交点到三边等距，题中三段之和 5×3＝15。','','一条垂距');
  move('math.bnu-eight-lower-recap','离两个端点一样远的轨迹','保持 PA＝PB，拖动点 P。看它始终沿哪条直线运动。',4,-5,5,1,v=>{
    const A=[47,78],B=[189,78],P=[118,78-10*v],H=centre;
    return [seg(A,B)+dashed([118,21],[118,136],teal,2.5)+tick(A,H)+tick(H,B)+squareMark([118,25],H,B)+
      seg(A,P,blue,2.4)+seg(B,P,blue,2.4)+named(A,'A',-11,0)+named(B,'B',11,0)+pointLabel(P,'P',16,0)+pointer(P,10),
      '到端点等距','PA＝PB','直线垂直 AB','还经过中点',
      'P 位于 AB 的'+(v>0?'上方':v<0?'下方':'中点')+'。它到两端的距离始终相等，轨迹落在经过中点且垂直 AB 的直线上。'];
  },'点到两个端点等距，说明它在线段的垂直平分线上。','','P 的竖向位置');
  move('math.bnu-eight-lower-crossing','两个底角都取一半再合起来','调节 ∠A。关注 B、C 两个底角中紧靠 BC 的部分。',80,40,96,2,v=>{
    const [B,C,A]=dimView(tri((180-v)/2-4,(180-v)/2+4),162,91),I=incenter([A,B,C]);
    return [tris([A,B,C],'ABC')+seg(B,I,blue)+seg(C,I,teal)+ang(I,B,C,orange,25)+ang(I,C,B,orange,25)+named(I,'I',0,-13),
      '∠A＝'+v+'°','∠B＋∠C',(180-v)+'°','半角和 '+(180-v)/2+'°',
      '橙色两角合计为 (∠B＋∠C)÷2＝(180°−'+v+'°)÷2＝'+(180-v)/2+'°。'];
  },'原题 ∠A＝80°，∠IBC＋∠ICB＝(180°−80°)÷2＝50°。','°','∠A');
  move('math.divide-a-circle-into-four-eight-or-sixteen-equal-arcs-by-angle-bisection','旋转第二条直径四等分圆','已知水平直径 AB。拖动另一条直径上端的金点，使四个圆心角相同。',60,30,150,5,v=>{
    const T=[0,v,180,180+v,360],Q=orb(-v);
    return [disk()+r(4,i=>arc(-T[i],-T[i+1],shades[i]))+seg(orb(180),orb(0))+seg(Q,orb(180-v),teal)+
      named(orb(180),'A',-12,0)+named(orb(0),'B',12,0)+named(centre,'O',-7,-13)+
      (v===90?squareMark(orb(0),centre,Q):ang(orb(0),centre,Q,orange,20))+dial(centre,Q),
      '交点为 O','一组 '+v+'°','另一组 '+(180-v)+'°',v===90?'四段弧相同':'弧长不全等',
      '相邻圆心角分别为 '+v+'° 与 '+(180-v)+'°。'+(v===90?'第二条直径垂直 AB，四段弧都占圆周的四分之一。':'要让两角相等，需把直径调到互相垂直。')];
  },'过圆心作与 AB 垂直的直径，得到另外两个等分点。','°','两条直径的夹角');
  move('math.construct-a-triangles-incircle-with-two-angle-bisectors-and-a-perpendicular-radius','圆心确定以后用哪条半径','圆心保持在角平分线交点 I，调节半径直至圆同时接触三边。',80,40,130,5,v=>{
    const {g,I,r:h,bisect,foot}=innerFrame([[95,32],[34,120],[201,120]]);
    return [g+bisect(1)+bisect(2)+d(...I,h*v/100,teal+'22',v>100?red:teal,2.3)+r(3,i=>foot(i))+mark(I)+
      pointLabel(I,'I',0,-11),
      '垂距记作 d','半径 '+v/100+'d',v===100?'与三边相切':v<100?'还没接触':'越过边界',v===100?'内切圆':'继续调节',
      v===100?'用 I 到任一边的垂距作半径，正好通过三处垂足。':v<100?'半径小于公共垂距，圆与三边之间还有空隙。':'半径大于公共垂距，圆已穿过三边所在的直线。'];
  },'内切圆半径为内心到任意一边的垂直距离。','%','半径占垂距');
  travel('math.scale-corresponding-triangle-medians-altitudes-and-angle-bisectors-as-linear-distances','相似放大时跟住底边中点','右图和左图保持相似。调整倍率，观察中线是否也按同一倍数变化。','边长倍率',1,2.5,2,v=>{
    const T0=[[2,4],[0,0],[6,0]],[T,U]=scaled(T0,v),draw=(P,s,c)=>{
      const [A,B,C]=P,M=mix(B,C);
      return tris(P,s,c)+trace(A,M,orange,3)+tick(B,M)+tick(C,M)+mark(M);
    };
    return [twoPanels(draw(T,'ABC',blue),draw(U,'DEF',teal)),'底边 EF 为 BC 的 '+v+' 倍，底边中点同步对应。右图中线也是左图中线的 '+v+' 倍。','中线是对应线段。对应边放大为 2 倍，中线也为 2 倍。'];
  },'倍',.25);
  move('math.bisectors-of-neighboring-parallelogram-angles','先找到邻角，再把它平分','改变平行四边形的已知角。绿色线段平分与它相邻的内角。',64,45,100,1,v=>{
    const T=para(63/tan(v),63,111),[A,B,C,D]=T,U=polar(B,57,(180+v)/2);
    return [paint(T)+ang(B,A,D,blue,20)+seg(B,U,teal,3)+ang(A,B,U,orange,22)+ang(U,B,C,orange,17)+labels(T,'ABCD'),
      '∠A＝'+v+'°','邻角 ∠B',(180-v)+'°','每半 '+(180-v)/2+'°','利用同旁内角互补，∠B＝180°−'+v+'°＝'+(180-v)+'°。平分后每半为 '+(180-v)/2+'°。'];
  },'64° 的邻角为 116°，平分后每个角为 58°。','°','∠A');
  travel('math.convert-bisector-ratio-to-area-and-altitude','由对应角平分线的比读高的比','右图角平分线长 5。改变左图相似倍率。橙色为角平分线，蓝色垂线为高。','左图角平分线',5,15,15,v=>{
    const V=[[1,4],[0,0],[6,0]],[T,U]=scaled(V,5/v);
    const draw=(P,c,n)=>{
      const [A,B,C]=P,I=incenter(P),D=intersection(A,I,B,C);
      return paint(P,c)+footMark(A,B,C,blue)+trace(A,D,orange,2.8)+txt(avg(P)[0],135,'角平分线 '+n,124,c,13);
    };
    return [twoPanels(draw(T,blue,v),draw(U,teal,5)),'对应角平分线之比为 '+v+'∶5。左图的高也是右图对应高的 '+v/5+' 倍。','对应角平分线和对应高的比都等于相似比。原题 15÷5＝3。'];
  });
  move('math.distinguish-two-bisector-loci-on-opposite-semicircles','移动圆周角的顶点，平分线落点动吗','拖动上半圆的金点 C。观察 CD 两旁的角和下半圆两段弧。',64,22,158,2,v=>{
    const A=orb(180),B=orb(0),C=orb(-v),D=orb(90);
    return [disk()+seg(A,B)+wire([A,C,B],blue,2)+arc(0,90,teal)+arc(90,180,orange)+seg(C,D,teal,2.6)+
      ang(A,C,D,ochre,17)+ang(D,C,B,ochre,17)+named(A,'A',-13,0)+named(B,'B',13,0)+named(D,'D',0,11)+dial(centre,C),
      '直径 AB','∠ACD＝45°','∠DCB＝45°','D 始终在正下方',
      'C 变到上半圆 '+v+'° 处。等圆周角对着相等的弧，D 始终把下半圆弧分成两段 90° 的弧。'];
  },'直径所对圆周角为 90°。角平分线再次交圆于不含 C 的下半圆弧中点。','°','从右端起圆心角');


  // Keep the compass opening fixed while changing the direction of a ray.
  const compassLegs=(A,B,col=ink)=>{
    const [nx,ny]=unit(A,B),P=addV(mix(A,B),[ny*22,-nx*22]);
    return wire([A,P,B],col,2.4)+d(...P,4,gold,col,1.4)+mark(A,col)+mark(B,col);
  };
  move('math.jj4a-poly-arc','从 B 画的弧决定了哪条边','示例底边 AB 取 8 厘米。A 端半径固定 4，调节 B 端开口，寻找交点。',7,5,9,1,v=>{
    const A=[55,114],B=[175,114],Q=sides(4,v,8)[2],C=[55+15*Q[0],114-15*Q[1]];
    return [arc(-101,-7,blue,60,A,2.3)+arc(-168,-143,teal,15*v,B,2.3)+paint([A,B,C])+trace(B,C,orange,2.6)+labels([A,B,C],'ABC'),
      '圆规中心 B','AC＝4 cm','BC＝'+v+' cm',v===7?'符合两边':'另一个交点位置',
      '从 B 画出的弧上任一点都距 B '+v+' 厘米。交点 C 到 A 的距离始终为 4 厘米。'];
  },'BC 要长 7 厘米，以 B 为圆心时，圆规两脚相距 7 厘米。','厘米','以 B 为中心的开口');
  const transferArc=(start,n,label,c=teal)=>{
    const E=addV(start,[n,0]);
    return arrow(start,addV(start,[174,0]),grey)+seg(start,E,c,3.1)+arc(-12,12,orange,n,start,2.5)+
      compassLegs(start,E)+named(start,label[0],-10,7)+named(E,label[1],0,14);
  };
  move('math.bnu-five-upper-copy-gap','把第一块窗口边搬到射线上','示例 AB 为 6 格。改变 P 点处圆规开口，看何时得到同长的窗口边。',5,3,8,1,v=>{
    const A=[35,47],B=[143,47];
    return [trace(A,B,blue)+named(A,'A',-9,4)+named(B,'B',11,3)+transferArc([35,111],18*v,'PQ')+dashed(B,[143,115]),
      '从端点 P 出发','AB＝6','PQ＝'+v,v===6?'两段同长':'开口已变',
      '弧在射线上截出 PQ＝'+v+' 格。'+(v===6?'保持原开口，Q 恰是要找的另一个端点。':'要让 PQ 与 AB 相等，需要把开口还原为 6 格。')];
  },'先量取 AB，保持开口，再以 P 为圆心画弧交射线。','格','转移的圆规开口');
  const copyAngle=(x,y,n,alpha,c)=>{
    const O=[x,y],P=polar(O,15*n,0),Q=polar(O,15*n,-alpha);
    return wire([polar(O,15*n+12,0),O,polar(O,15*n+12,-alpha)],ink,2)+arc(-alpha-6,6,c,15*n,O,2.4)+
      mark(O)+trace(P,Q,orange,2.7)+mark(P)+mark(Q)+ang(P,O,Q,c,20);
  };
  travel('math.angle-copy-by-equal-radius-and-endpoint-gap','弦一样长，角就一样大吗','原角示例为 60°，半径 4，弦长 4。保持弦长，改变右图半径。','右图半径',3,7,6,v=>{
    const a=2*(90-acos(2/v));
    return [twoPanels(copyAngle(53,106,4,60,blue)+txt(93,135,'半径 4',100),copyAngle(207,106,v,a,teal)+txt(267,135,'半径 '+v,100)),
      '橙色弦都长 4。右图半径为 '+v+' 时，角为'+number(a,1)+'°。'+(v===4?'半径也相同时才与原角重合。':'同一条弦配上不同半径，角度变了。'),
      '原题用 4 厘米和 6 厘米画弧，不能保证角相同。复制时需同时固定两条半径和弦。'];
  },'厘米');
  inspect('math.equal-reaches-angle-bisector','角内两点到端点的距离都相等','标记 OA＝OB 和 PA＝PB，再找两只三角形重叠的那条边。',['第一对','第二对','公共边'],k=>{
    const {O,A,B,g}=angleRig(28,105),P=[184,78];
    return [paint([O,A,P])+paint([O,B,P],teal)+g+named(P,'P',13,0)+tick(O,A)+tick(O,B)+
      (k?tick(P,A,2,blue)+tick(P,B,2,blue):'')+(k===2?trace(O,P,orange):''),
      'OAP 与 OBP','OA＝OB',k?'PA＝PB':'',k===2?'OP＝OP':'',
      ['两臂的 OA、OB 已相等。','两个三角形里还各有一条与 P 相连的等长边。','O 和 P 同时属于两个三角形，第三对就是 OP 自己。'][k]];
  },'由 OA＝OB、PA＝PB 和公共边 OP，按边边边可证全等。');
  travel('math.bnu-seven-upper-copyangle','复制角的第一步先复制半径','左边从顶点取 4 厘米，右边以新顶点取弧。比较圆规开口。','新半径',2,6,3,v=>{
    const O=[213,103];
    return [twoPanels(copyAngle(54,103,4,54,blue)+txt(93,133,'4 cm',70),arc(-62,8,teal,15*v,O,2.5)+
      arrow(O,[336,103])+compassLegs(O,[213+15*v,103])+txt(267,133,v+' cm',70)),
      '右侧从新顶点到弧的距离为 '+v+' 厘米。'+(v===4?'与原半径一致，可以继续转移橙色弦长。':'还要把圆规开口恢复为 4 厘米。'),
      '新顶点到弧的距离同样取 4 厘米，建立两组对应的等长半径。'];
  },'厘米');
  move('math.bnu-seven-upper-doubleangle','把同一个角首尾接起来','每次从上一次的终边再转 26°。改变转动次数，沿扇面数份数。',2,1,5,1,v=>{
    const O=[107,120],P=n=>polar(O,90,-26*n);
    return [r(v,i=>arcPath(O,83,-i*26,-(i+1)*26,tints[i],0,true)+seg(O,P(i))+arc(-i*26,-(i+1)*26,shades[i],67,O,3))+
      trace(O,P(v),orange,3)+mark(O),
      '每次 26°','重复 '+v+' 次','26° × '+v,'转过 '+26*v+'°',
      '沿同一方向接上 '+v+' 个 26° 角，总转角 '+26*v+'°。'];
  },'两次首尾相接就是 26°＋26°＝52°。','次','转动次数');
  move('math.bnu-eight-lower-chord','半弦、半径和圆心到弦的距离','以 P 为圆心，半径 10。改变弦 AB 的长度，观察弦中点 M。',16,8,18,2,v=>{
    const h=Math.sqrt(100-v*v/4),A=[118-2.5*v,78+5*h],B=[118+2.5*v,78+5*h],M=mix(A,B);
    return [disk(50)+paint([centre,A,B])+perpendicular(centre,M,B,orange)+tick(A,M)+tick(B,M)+named(A,'A',-13,1)+
      named(B,'B',13,1)+named(centre,'P',0,-13)+named(M,'M',0,12),
      'PA＝10','半弦 '+v/2,'PM²＝'+(100-v*v/4),'PM '+number(h),
      'P 到两端距离都为 10，因此 PM 垂直 AB。直角三角形 PAM 中，PM²＝10²−'+v/2+'²＝'+(100-v*v/4)+'。'];
  },'AB＝16，半弦长 8。圆心到中点距离为 √(100−64)＝6。','','弦长 AB');
  move('math.right-triangle-thirty-degree-opposite-leg-is-half-hypotenuse','30° 所对的边如何与斜边比较','固定斜边为 16 厘米。拖动弧上的金点，比较不同角度所对的直角边。',30,18,44,2,v=>{
    const A=[42,126],C=polar(A,132,-v),B=[C[0],A[1]];
    return [arc(-44,-18,smoke,132,A,1.65)+paint([A,B,C])+ang(C,A,B,orange,27)+squareMark(A,B,C)+trace(B,C,teal)+
      seg(A,C,blue,3)+dial(A,C),
      '斜边 16 cm','锐角 '+v+'°','对边 '+number(16*sin(v)),'半斜边 8 cm',
      '角度为 '+v+'°，对面直角边长'+number(16*sin(v))+' 厘米。'+(v===30?'恰好等于斜边的一半。':'与 30° 时的半斜边相比较。')];
  },'直角三角形中 30° 所对直角边等于斜边的一半，即 8 厘米。','°','锐角');
  const semiRight=(v,n=9)=>{
    const O=[118,114],A=[38,114],B=[198,114],C=polar(O,80,-v);
    return {O,A,B,C,g:arc(-180,0,smoke,80,O,2)+paint([A,B,C])+squareMark(A,C,B)+named(A,'A',-9,9)+named(B,'B',9,9)};
  };
  move('math.right-triangle-hypotenuse-median-half-and-converse','斜边中点到直角顶点多远','在半圆上拖动直角顶点，保持斜边长 18。观察橙色中线。',60,24,156,3,v=>{
    const {g,O,A,B,C}=semiRight(v);
    return [g+trace(O,C,orange,3)+named(O,'M',0,13)+tick(A,O)+tick(O,B)+dial(O,C),
      '斜边 AB＝18','AM＝MB＝9','中线长 9','半径不变',
      '半圆以 AB 为直径。直角顶点沿圆弧移动时，到中点 M 的距离始终为 9。'];
  },'直角三角形斜边中线等于斜边的一半，18÷2＝9。','°','沿半圆移动');
  move('math.use-equal-travel-distances-and-midpoint-legs-to-prove-equal-perpendicular-offsets','从中点走相同的距离','A 与 B 到 M 同为 6 个单位。改变 PA 长度，保持 MP＝MQ。',4,2,5,1,v=>{
    const M=centre,A=[58,78],B=[178,78],P=[58,78-10*v],Q=[178,78+10*v];
    return [paint([A,P,M])+paint([B,Q,M],teal)+squareMark(M,A,P)+squareMark(M,B,Q)+tick(A,M)+tick(B,M)+tick(M,P,2)+tick(M,Q,2)+
      named(A,'A',-13,2)+named(B,'B',13,0)+named(M,'M',0,-15)+pointLabel(P,'P',-15,0)+named(Q,'Q',13,1)+pointer(P,10),
      'MA＝MB','MP＝MQ','PA＝'+v+' m','QB＝'+v+' m',
      '两图都有直角，斜边与水平直角边分别相等，故全等。图中 PA＝'+v+' 米，QB 同为 '+v+' 米。'];
  },'示例中两处垂线画在两侧，换到同侧结论不变。原题 PA＝4 米，故 QB＝4 米。','米','PA 长');
  move('math.bnu-eight-lower-half','用镜像拼出一个等边三角形','保持 30° 锐角，调节斜边。看原图和虚线镜像如何拼成等边三角形。',26,16,32,2,v=>{
    const A=[43,78],B=polar(A,v*3.2,-30),D=polar(A,v*3.2,30),C=mix(B,D);
    return [paint([A,B,C])+dottedPath([A,C,D],teal)+ang(B,A,C,orange,26)+ang(D,A,C,orange,26)+squareMark(A,C,B)+
      tick(B,C)+tick(C,D)+trace(B,C,orange,3)+txt(176,78,v/2,43),
      '每半角 30°','斜边 '+v,'拼出 60°','短边 '+v/2,
      '沿长直角边翻折一份，两个 30° 合成 60°。外面等腰三角形成为等边三角形，对面的边被均分，每半长 '+v/2+'。'];
  },'斜边 26 时，短直角边等于斜边的一半，即 13。','','斜边长');
  move('math.bnu-eight-lower-support','斜撑长变了，竖边有多高','让斜撑与底边始终成 30°。拉动底脚调节斜边长度。',18,12,24,1,v=>{
    const A=[37,115],B=polar(A,8*v,-30),C=[B[0],115];
    return [l(22,121,219,121,smoke,4)+paint([A,B,C])+trace(A,B,blue,5)+trace(C,B,teal)+squareMark(A,C,B,10)+
      ang(B,A,C,orange,32)+txt(66,89,'30°',38)+sliderPoint(C,8*cos(30)),
      '水平夹角 30°','斜边 '+v+' cm','竖边在对面','竖高 '+v/2+' cm',
      '斜边长 '+v+' 厘米，竖边正对 30°，高度为 '+v+'÷2＝'+v/2+' 厘米。'];
  },'图中斜边 18 厘米，竖边为 9 厘米。','厘米','斜边长度');
  inspect('math.bnu-eight-lower-parts','把三角形的内角和分成六份','看六个同样大的小角如何组成 1 份、2 份、3 份。',['最小角','中间角','最大角'],k=>{
    const O=[118,119],a=[0,30,90,180];
    return [r(3,i=>arcPath(O,80,-a[i],-a[i+1],k===i?shades[i]:tints[i],0,true))+
      r(7,i=>seg(O,polar(O,84,-30*i),ink,i===0||i===1||i===3||i===6?2.1:1))+
      txt(118,137,'1 ＋ 2 ＋ 3 ＝ 6 份',173),
      '内角共 180°','一份 30°','选中 '+(k+1)+' 份','角度 '+30*(k+1)+'°',
      '把三个角拼成平角，每份 180°÷6＝30°。当前 '+(k+1)+' 份，共 '+30*(k+1)+'°。'];
  },'最小角只占 1 份，即 30°。');
  move('math.locate-a-right-triangles-circumcenter-at-the-hypotenuse-midpoint','直角三角形的外心在哪里','在半圆上拖动 C，比较 AB 中点 O 到三个顶点的距离。',96,24,156,3,v=>{
    const {g,O,A,B,C}=semiRight(v);
    return [g+seg(O,C,teal)+tick(A,O)+tick(B,O)+tick(O,C)+named(O,'O',0,13)+pointLabel(C,'C',0,-13)+dial(O,C),
      '∠C＝90°','OA＝OB','OB＝OC','O 是外心',
      'C 在直径为 AB 的半圆上。三个顶点都到 O 等距，O 始终是 AB 中点。'];
  },'外心是到三个顶点等距的点。直角三角形中，它位于斜边中点。','°','沿半圆移动');


  // Lines and paths. The arrows denote continued extension beyond the frame.
  const lineGuide=(x,z,y,k=2,c=blue)=>{
    if(k===0)return seg([x,y],[z,y],c,3)+mark([x,y])+mark([z,y]);
    if(k===1)return arrow([x,y],[z,y],c)+mark([x,y]);
    return arrow([(x+z)/2,y],[x,y],c)+arrow([(x+z)/2,y],[z,y],c);
  };
  const dottedPoints=(xs,names,y=78)=>xs.map((x,j)=>named([x,y],names[j],0,15)).join('');
  const lineTypes=['线段','射线','直线'];
  inspect('math.segment-ray-line','数端点，看延长方向','点亮不同画法。实心点标端点，箭头表示还可以一直延伸。',lineTypes,k=>{
    return [lineGuide(k===2?22:58,k===0?179:214,78,k),lineTypes[k],'端点 '+(2-k)+' 个',['两端都停止','只向一边延伸','向两边延伸'][k],
      k===1?'符合题图':'换一种看看',['两端都停在实心点，长度有限。','只有左端固定，另一端可以不断延伸。','直线向两边都能延伸，没有端点。'][k]];
  },'有一个端点、另一端向外无限延伸的图形是射线。',1);
  move('math.distance-two-points-shortest-straight-segment','把绕路点拉回直连线上','A、B 相距 8 格。上下拖动 C，对比两段折线与线段 AB。',3,0,5,1,v=>{
    const A=[38,116],B=[198,116],C=[98,116-16*v],z=Math.hypot(3,.8*v)+Math.hypot(5,.8*v);
    return [trace(A,B,teal)+wire([A,C,B],blue,3)+named(A,'A',-9,8)+named(B,'B',9,8)+pointLabel(C,'C',0,-15)+pointer(C,16),
      '两条路线','AB ＝ 8','AC＋CB '+number(z),v?'直连更短':'两路重合',
      '直连长 8 格，经 C 的路长'+number(z)+' 格。'+(v?'C 在 AB 外，折线路线更长。':'C 在线段 AB 上时两种走法才等长。')];
  },'原题 C 不在 AB 所在直线上，故两点间线段 AB 最短。','档','C 离开直线');
  move('math.recognize-a-simple-polygon-by-a-closed-loop-of-straight-segments','三个直边有没有围起来','把金色端点拖回上面的顶点，让头和尾正好接上。',3,0,5,1,v=>{
    const A=[98,35],B=[41,117],C=[191,117],D=mix(A,C,v/8);
    return [(v?dashed(A,D,red):paint([A,B,C],teal))+wire([A,B,C,D],blue,3)+mark(A)+mark(B)+mark(C)+sliderPoint(D,(C[0]-A[0])/8),
      '三条直边',v?'首尾未接上':'首尾都接上',v?'还有缺口':'正好封闭',v?'尚未围成':'三角形',
      v?'虚线表示还没有接上的地方。即使有三条直边，图形也未封闭。':'三条线段已经首尾相接，围成一个三角形。'];
  },'给图形命名前，先核查三条直边是否依次相接并围成封闭图形。','档','缺口大小');
  const combLine=(xs,names,i,j,y,c=orange)=>{
    const L=xs[i],R=xs[j];
    return lineGuide(22,218,78,2,smoke)+dottedPoints(xs,names)+trace([L,y],[R,y],c)+dashed([L,y],[L,78])+dashed([R,y],[R,78])+
      mark([L,y],c)+mark([R,y],c);
  };
  inspect('math.pep3a-name-segments','三个点可以取几对端点','每次从甲、乙、丙中选两个点。看彩色线段跨过哪些点。',['甲乙','乙丙','甲丙'],k=>{
    const [i,j]=[[0,1],[1,2],[0,2]][k];
    return [combLine([43,104,193],'甲乙丙',i,j,54,shades[k]),'端点选择',['甲和乙','乙和丙','甲和丙'][k],k===2?'跨过乙':'两点相邻','共三种',
      ['前两点组成甲乙。','后两点组成乙丙。','最外面的两点也可以作端点，组成甲丙，乙在它的中间。'][k]];
  },'三个端点对互不相同，所以共有 3 条线段。');
  move('math.compare-direct-and-bent-paths','红色直路和蓝色绕路','甲、乙固定。向左右拖动丙，看看蓝色两段有没有比红线短。',4,1,7,1,v=>{
    const A=[38,113],B=[198,113],C=[38+20*v,45],length=distance(A,C)+distance(B,C);
    return [trace(A,B,red)+wire([A,C,B],blue,3.8)+named(A,'甲',0,14)+named(B,'乙',0,14)+pointLabel(C,'丙',0,-16)+sliderPoint(C,20),
      '同样的起终点','红线直连','蓝线经丙','红线较短',
      '以图中红线为 8 格，蓝线约长 '+fmt(length/20,1)+' 格。丙始终离开红线，经过丙就要多走一段。'];
  },'从同样的甲到乙，直连的红色线段最短。','格','丙的水平位置');
  move('math.identify-equal-segments-from-compass-marks','固定圆规开口，转动另一脚','一脚钉在 O，另一脚从 A 转到 B。比较 OA、OB 和 AB 三段。',90,25,160,5,v=>{
    const A=orb(0),B=orb(-v);
    return [disk()+trace(centre,A,blue,3)+trace(centre,B,teal,3)+dashed(A,B,ochre,2.5)+named(A,'A',13,0)+named(centre,'O',0,13)+
      pointLabel(B,'B',0,-13)+dial(centre,B),
      '开口 4 cm','OA＝4 cm','OB＝4 cm','AB '+number(8*sin(v/2)),
      'OA 和 OB 都是同一个开口量出的 4 厘米。虚线 AB 现在长'+number(8*sin(v/2))+' 厘米，随方向变化。'];
  },'只有 OA、OB 一定都长 4 厘米，AB 偶尔也可能长 4 厘米。','°','圆规转角');
  inspect('math.ray-name-anchor','把 AB 写成 BA 会发生什么','上排按 AB 画，下排按 BA 画。比较端点和延伸方向。',lineTypes,k=>{
    const g=r(2,i=>{
      const y=45+i*63;
      return (k===1?lineGuide(i?163:75,i?21:215,y,1,shades[i]):lineGuide(k===2?21:75,k===2?215:163,y,k,shades[i]))+
        dottedPoints([75,163],'AB',y);
    });
    return [g,lineTypes[k],'上排 AB','下排 BA',k===1?'端点换了':'仍是同一条',
      ['线段由两个端点确定，调换名称不改变范围。','射线 AB 从 A 出发，射线 BA 从 B 出发，延伸方向也反过来。','直线向两头延伸。调换字母次序，仍是同一直线。'][k]];
  },'射线名称的第一个字母表示端点，交换次序后会变成另一条射线。');
  move('math.compare-without-resizing','把同一个开口移到另一条线上','乙长 8 格。拖动甲的右端，下面的圆规同步量取相同的长度。',6,3,9,1,v=>{
    const x=53+18*v;
    return [txt(30,46,'甲',21)+txt(30,116,'乙',21)+trace([53,42],[x,42],blue)+mark([53,42])+sliderPoint([x,42],18)+
      trace([53,112],[197,112],teal)+mark([197,112])+compassLegs([53,112],[x,112])+dashed([x,51],[x,112],ochre),
      '左端对齐','甲长 '+v,'乙长 8',v===8?'一样长':v<8?'乙较长':'甲较长',
      '用与甲一样长的开口去量乙。'+(v===8?'另一脚正好到达右端。':v<8?'另一脚落在乙的中间，还差 '+(8-v)+' 格。':'另一脚超过乙的右端。')];
  },'原题另一脚没有到乙右端，因此乙长。','格','甲线段长度');
  move('math.segments-at-given-gap','四个点中截取等长的段','每小格长 1 厘米。调整线段长度，看能把左端放在哪几个点上。',2,1,3,1,v=>{
    const X=[40,92,144,196],N=4-v;
    return [lineGuide(20,216,108,2,smoke)+dottedPoints(X,'ABCD',108)+r(N,i=>{
      const y=84-i*26,L=X[i],Q=X[i+v];
      return dashed([L,y],[L,108])+dashed([Q,y],[Q,108])+trace([L,y],[Q,y],shades[i])+mark([L,y])+mark([Q,y]);
    }),'跨 '+v+' 小格','每段 '+v+' cm','可取 '+N+' 条',rangeN(N).map(i=>'ABCD'[i]+'ABCD'[i+v]).join('、'),
      '共有 '+N+' 个可用的左端点。每个位置向右跨 '+v+' 格，都落在标出的点上。'];
  },'跨两格时，只有 AC 和 BD，合计 2 条。','厘米','所取长度');
  inspect('math.copy-a-segment-using-fixed-compass-opening','把圆规从 AB 移到 C','比较三种移动方法。实线 AB 为示例原长，虚线标出正确落点。',['缩小','不变','放大'],k=>{
    const w=[66,101,139][k];
    return [lineGuide(36,137,54,0)+compassLegs([36,54],[137,54])+pointLabel([36,54],'A',-12,0)+pointLabel([137,54],'B',12,0)+
      transferArc([36,113],w,'CD')+dashed([137,54],[137,113]),
      '移到 C','开口'+['变小','不变','变大'][k],['CD＜AB','CD＝AB','CD＞AB'][k],k===1?'复制成功':'端点偏离',
      ['开口变小，截出的线段太短。','AB 的长度保存在两脚之间，保持不变就有 CD＝AB。','开口变大，截出的线段太长。'][k]];
  },'复制长度时，移动圆规要保持两脚间距不变。');
  move('math.read-a-ray-name-with-its-endpoint-first','射线名称从哪一个字母读起','P 固定在左边。拖动 Q，观察射线从哪里开始、向哪里延伸。',4,2,7,1,v=>{
    const A=[45,78],B=[45+21*v,78];
    return [lineGuide(45,218,78,1)+named(A,'P',0,17)+pointLabel(B,'Q',0,18)+sliderPoint(B,21),
      '端点 P','经过 Q','还可延长','射线 PQ',
      'Q 离 P 有 '+v+' 格。P 才是固定的端点，应先写 P，再写方向上的 Q。'];
  },'射线只有一个端点。从 P 出发经过 Q 的射线记作射线 PQ。','格','PQ 长');
  inspect('math.remove-repeated-lines-through-collinear-points','三种命名画出几条直线','A、B、C 在同一条直线上。依次选两个点，向两端画出直线。',['直线 AB','直线 AC','直线 BC'],k=>{
    const [i,j]=[[0,1],[0,2],[1,2]][k],X=[46,105,183];
    return [lineGuide(21,217,78,2,shades[k])+dottedPoints(X,'ABC')+mark([X[i],78],orange,5)+mark([X[j],78],orange,5),
      '同一直线','选 '+'ABC'[i]+' 和 '+'ABC'[j],'三点都经过','只算一条',
      '无论用哪两个点命名，向两端延伸都经过第三个点。三个名字描述的是同一条直线。'];
  },'按画出来的图形去重，只得到 1 条不同的直线。');
  inspect('math.count-segments-rays-and-lines-with-the-same-marked-points','线段名称正反写要不要再数','依次选一对端点。比较上下两排正写、反写的同一段。',['AB 和 BA','AC 和 CA','BC 和 CB'],k=>{
    const [i,j]=[[0,1],[0,2],[1,2]][k],X=[44,102,191],a='ABC'[i],z='ABC'[j];
    return [combLine(X,'ABC',i,j,45)+lineGuide(X[j],X[i],117,0,teal)+
      txt((X[i]+X[j])/2,31,a+z,43)+txt((X[i]+X[j])/2,136,z+a,43),
      '端点相同',a+z+' 也是 '+z+a,'每对算一次','共 3 条',
      '把 '+a+z+' 反过来写，两个端点仍是 '+a+' 和 '+z+'。去重时只保留一个名称。'];
  },'从三个点选两点作端点，线段 AB、AC、BC 各算一次，共 3 条。');
  move('math.fix-a-line-with-two-distinct-points','一条线同时穿过两个点','绕甲点转动直线。什么时候也能穿过乙？',25,-34,34,1,v=>{
    const A=[66,78],B=[174,78],P=polar(A,129,-v),Q=polar(A,43,180-v);
    return [arrow(A,Q,blue)+arrow(A,P,blue)+named(A,'甲',0,16)+named(B,'乙',0,17,orange)+dial(A,polar(A,73,-v)),
      '固定甲、乙','经过甲',v?'还未经过乙':'也经过乙',v?'继续转动':'方向已确定',
      v?'经过甲的线仍可转动。把蓝线转到橙色乙点上。':'两个点给出唯一的直线。即使换个方向画，也只是重描。'];
  },'经过两个不同点，有且只有一条直线。','°','相对水平转角');
  move('math.two-distinct-points-determine-one-line-incidence','只固定一个点时直线能怎样转','拖住金点绕 P 转动直线。灰色线条表示几种其他方向。',30,0,175,5,v=>{
    const O=centre,P=orb(-v,57);
    return [r(6,i=>dashed(orb(30*i,59),orb(180+30*i,59),smoke,1.4))+
      arrow(O,orb(-v,63),blue)+arrow(O,orb(180-v,63),blue)+named(O,'P',14,13)+dial(O,P),
      '只有点 P','角度 '+v+'°','方向可再变','无数条',
      '当前沿 '+v+'° 方向经过 P。相邻的任意两个方向之间还可以继续取新的方向。'];
  },'图中的可调档位便于操作，直线的方向实际可以连续改变。仅由一点不能确定唯一的直线。','°','转角');
  inspect('math.bnu-seven-upper-ray','向 B 一端延伸，哪个端点留下来','把线段从 B 端不断延长，实心点表示目前的端点。',['原线段','延一点','无限延长'],k=>{
    const x=[131,177,217][k];
    return [lineGuide(42,x,78,k===2?1:0)+pointLabel([42,78],'A',0,17)+pointLabel([131,78],'B',0,17)+
      (k?l(131,71,131,85,ochre,2):''),'从 B 延伸',k===2?'没有右端点':'还有右端点','A 保持不动',k===2?'1 个端点':'2 个端点',
      ['线段 AB 的端点是 A 和 B。','只延长有限一段，右边还有新端点。','从 B 端无限延长，经过 B 后还可以一直向右，只有 A 是端点。'][k]];
  },'无限延长后得到射线 AB，只有 1 个端点。');
  move('math.bnu-seven-upper-fixed','把第二个点移到不同高度','P 固定，拖动 Q。每次检查从两点相互连过去的直线有没有分开。',2,-4,4,1,v=>{
    const P=[64,78],Q=[168,78-v*10];
    return [arrow(P,mix(P,Q,1.41),teal)+arrow(Q,mix(Q,P,1.41),blue)+
      named(P,'P',0,-15)+pointLabel(Q,'Q',15,0)+pointer(Q,10),
      'P、Q 不同','Q 上移 '+v,'反向画也重合','一条直线',
      '改变 Q 的位置后直线方向可以改变。固定这两个点时，从 P 画向 Q 与从 Q 画向 P 都在同一条直线上。'];
  },'通过两个不同点恰有一条直线。','格','Q 上移量');
  inspect('math.bnu-seven-upper-name','两条射线何时完全重合','A、B、C 从左到右排列。分别从 A 经过 B、经过 C，再将两图叠在一起。',['经过 B','经过 C','叠看'],k=>{
    return [lineGuide(39,215,78,1,k===1?teal:blue)+(k===2?dashed([39,78],[204,78],orange,3):'')+
      dottedPoints([39,97,172],'ABC')+(k<2?mark([k?172:97,78],orange,4):''),'同一端点 A','向右延伸',k===2?'方向一致':k?'射线 AC':'射线 AB','一条射线',
      ['从 A 经过 B 还会经过 C。','从 A 向 C 延伸，先经过 B。','两条射线有相同的端点和方向，每一部分都重合。'][k]];
  },'射线 AB 和射线 AC 表示同一条射线，只计 1 条。');


  move('math.bnu-seven-upper-shortest','把绕行路线拉直比较','公园两门直距 70 米，示意两段等长绕行。拖动绕行总长，比较多出的路程。',92,82,106,2,v=>{
    const A=[48,97],B=[188,97],C=[118,97-Math.sqrt(v*v-70*70)];
    return [ellipse(118,95,47,20,mint,teal)+r(5,i=>d(84+17*i,96+(i%2?8:-7),4,shades[i]))+wire([A,C,B],blue,3)+dashed(A,B,orange,3)+mark(A)+mark(B)+mark(C)+
      l(25,128,25+70*1.8,128,blue,7)+l(25+70*1.8,128,25+v*1.8,128,orange,7)+sliderPoint([25+v*1.8,128],1.8),
      '直距 70 m','绕行 '+v+' m','多走 '+(v-70)+' m','下方按长度比',
      '不必知道每个弯怎样走，只需用绕行全长减直距，'+v+'−70＝'+(v-70)+' 米。'];
  },'原题绕行 92 米，多走 92−70＝22 米。','米','绕行全长');
  move('math.shortest-single-boundary-contact-from-opposite-half-planes','过边界的最短折线在哪里','在边界 l 上左右拖动 P。两地分别在边界两侧，虚线是 AB。',4,1,10,1,v=>{
    const A=[47,37],B=[191,117],P=[29+18*v,67],Q=intersection(A,B,[29,67],[210,67]);
    return [b(21,18,198,49,sky,4)+b(21,67,198,70,mint,4)+l(21,67,219,67,jade,2.4)+txt(214,55,'l',13,jade)+
      dashed(A,B,ink,2)+wire([A,P,B],blue,3)+mark(Q,orange,5)+named(A,'A',-12,-4)+named(B,'B',13,1)+
      pointLabel(P,'P',0,18)+sliderPoint(P,18),
      '选择经过点','线段 AB','AP＋PB '+rel(distance(A,P)+distance(P,B),distance(A,B))+' AB',v===4?'两段共线':'有转折',
      v===4?'P 在 AB 与边界的交点。两段沿同一条直线顺次连接，没有绕路。':'P 仍在边界上，但两段没有与 AB 重合，总长大于 AB。'];
  },'必经边界时，取 AB 与边界的交点。中点或垂足都未必满足最短条件。','格','边界上位置');
  move('math.bnu-eight-lower-underpass','直路两侧的两段路怎样取最短','A、B 两地直距 550 米。沿道路拖动 P，读出两段路的合计。',3,0,10,1,v=>{
    const A=[48,35],B=[188,121],P=[48+14*v,78],s=550/distance(A,B),a=distance(A,P)*s,z=distance(B,P)*s;
    return [b(22,70,194,16,smoke,2)+l(22,78,216,78,paper,1.8,'6 5')+dashed(A,B)+seg(A,P,blue,3)+seg(P,B,teal,3)+
      named(A,'A',-13,-2)+named(B,'B',13,3)+pointLabel(P,'P',0,-18)+sliderPoint(P,14),
      '单位 米','AP '+number(a,1),'PB '+number(z,1),'合计 '+number(a+z,1),
      v===5?'两段恰好组成线段 AB，合计 550 米。':'示例中，两段合计约 '+fmt(a+z,1)+' 米，比 AB 多走约 '+fmt(a+z-550,1)+' 米。'];
  },'无论 A、B 到路的垂距是多少，两地在路的两侧时，取交点即可达到最短值 550 米。','档','道路上位置');


  const crossFraction=(nums,k)=>{
    const T=boxPoints(63,37,104,78),pair=[[0,2],[1,3]],values=[nums[0],nums[2],nums[3],nums[1]];
    return l(43,76,83,76,ink,2.4)+l(147,76,187,76,ink,2.4)+txt(115,83,'＝',25)+
      r(2,j=>k===j||k===2?seg(T[pair[j][0]],T[pair[j][1]],shades[j],3.4):'')+
      r(4,i=>tile(T[i][0]-22,T[i][1]-16,44,32,values[i],k===i%2||k===2?tints[i%2]:ice));
  };
  inspect('math.derive-equivalent-proportions-by-cross-products-and-test-new-denominators','把等式两边同乘两个分母','b、d 都不为零。在 a/b＝c/d 中，两边同时乘 bd，分步检查消去的量。',['看左边','看右边','合起来'],k=>{
    return [crossFraction(['a','b','c','d'],k),'同乘 bd',k!==1?'左边消去 b':'',k?'右边消去 d':'',['留下 ad','留下 bc','ad＝bc'][k],
      ['左边 a/b 先乘 b 得 a，再乘 d，得到 ad。','右边 c/d 先乘 d 得 c，再乘 b，得到 bc。','同一个等式两边乘同一个非零数，两个结果仍相等。'][k]];
  },'两个分母都不为零，交叉相乘得到 ad＝bc。');
  inspect('math.track-paper-aspect-ratio-through-folds-that-halve-the-long-side','对折以后，原来的长边还长吗','纸长 12、宽 8 厘米。沿平行短边的中线对折，比较保留的两边。',['原纸','找折痕','两半重合'],k=>{
    const T=boxPoints(37,27,156,104),U=boxPoints(37,27,78,104);
    return [(k===2?dottedPath(T)+paint(U,teal):paint(T))+(k?dashed(U[1],U[2],orange,3):'')+textSide(k===2?U:T,0,k===2?6:12,8)+
      textSide(T,3,8,10)+(k===1?arrow([177,79],[56,79]):''),'纸张对折','原宽仍为 8',k?'原长的一半 6':'原长 12',k===2?'长边是 8':'比较两边',
      ['原纸长 12，宽 8。','中线把 12 厘米长边分成两段 6 厘米。','对折后的边长是 6 和 8 厘米，8 厘米的一边较长。'][k]];
  },'长与宽按折后的实际大小重新判断，原纸的 8 厘米一边成了长边。');
  move('math.derive-the-unique-aspect-ratio-preserved-under-halving-a-rectangle','原长宽比改变，对折后比值怎么变','取原短边为 1，原长边为 r。向左对折后，比较 1 与 r/2。',1.5,1,2,.1,v=>{
    const T=boxPoints(33,36,v*84,84),U=boxPoints(33,36,v*42,84);
    return [dottedPath(T)+paint(U,teal)+trace(U[1],U[2],orange)+textSide(U,0,'r/2',12)+textSide(U,3,1,11)+
      sliderPoint(mix(T[1],T[2]),84),'原比 '+v,'半长 '+fmt(v/2),'短边保留 1','新比 '+number(2/v,3),
      '折后两边为 1 和 '+fmt(v/2)+'。'+(v===2?'两边相等，新图为正方形。':'原短边成为长边。')+'长宽比值为 1÷'+fmt(v/2)+'，即'+number(2/v,3)+'。'];
  },'当 1≤r≤2 时，r/2≤1，折后的长宽比为 1÷(r/2)＝2/r。','','原长宽比 r');
  move('math.compare-segment-lengths-as-a-unit-normalized-directed-order-ratio','厘米和毫米先用同一把尺','甲为 8 厘米。改变乙的毫米数，观察同一尺度下的两段长度。',20,10,80,5,v=>{
    return [trace([36,42],[204,42],blue)+txt(120,30,'甲 8 cm',85,blue,13)+repeatedTicks([36,75],[204,75],8)+
      trace([36,107],[36+v*2.1,107],teal)+txt(120,132,'乙 '+v+' mm',96,teal,13)+sliderPoint([36+v*2.1,107],2.1),
      '统一为毫米','甲 80 mm','乙 '+v+' mm','甲÷乙 '+fraction(80,v),
      '8 厘米等于 80 毫米。甲与乙的长度比为 80∶'+v+'，比值 '+fraction(80,v)+'。'];
  },'20 毫米等于 2 厘米，8∶2＝4∶1。','毫米','乙长度');
  move('math.verify-a-proportion-with-nonzero-denominators-by-cross-products','两个比是否相等，观察交叉乘积','原比例为 9∶15＝12∶20。调节右下角的数，对照交叉乘积。',20,15,25,1,v=>{
    return [crossFraction([9,15,12,v],2),'比较两条斜线','9×'+v+'＝'+9*v,'15×12＝180',v===20?'两比相等':'两比不同',
      '蓝色交叉乘积是 '+9*v+'，绿色是 180。'+(v===20?'两积都为 180，两比相等。':'两积不同，比例不成立。')];
  },'比较 9×20 与 15×12，两积相同。','','第四个数');
  move('math.transfer-a-part-to-part-ratio-to-matching-part-to-whole-fractions','从两段的比转成整段的份额','把 AB 分成 5 个同样长的小段。拖动分点 P，区分 AP∶PB 和 AP∶AB。',2,1,4,1,v=>{
    const P=[34+34*v,74];
    return [r(5,j=>tile(34+j*34,64,34,20,'',j<v?blue:teal))+named([34,74],'A',0,24)+named([204,74],'B',0,24)+
      pointLabel(P,'P',0,-22)+sliderPoint(P,34)+txt(119,130,'AB 共 5 份',122),
      'AP 占 '+v+' 份','PB 占 '+(5-v)+' 份','两段比 '+v+'∶'+(5-v),'占整段 '+v+'/5',
      'AP∶PB＝'+v+'∶'+(5-v)+'。整段需把两部分相加，AP 占整段的 '+v+'/5。'];
  },'2 份和 3 份合成 5 份，AP 占 AB 的 2/5。','份','AP');
  move('math.map-pair-order','用同一段路确定两张地图的倍率','第一段路在甲图为 6、乙图为 4 厘米。拖动第二段的甲图长度。',9,3,12,1.5,v=>{
    const lines=(n,y)=>l(60,y,60+12*n,y,blue,7)+l(60,y+20,60+8*n,y+20,teal,7);
    return [lines(6,41)+lines(v,101)+txt(36,55,'路一',35)+txt(36,115,'路二',35)+sliderPoint([60+12*v,101],12),
      '蓝甲、绿乙','乙是甲的 2/3','甲 '+v+' cm','乙 '+v*2/3+' cm',
      '第二段路同样用乙图除以甲图的倍率 4/6。甲图 '+v+' 厘米对应乙图 '+v*2/3+' 厘米。'];
  },'两张地图各自的比例尺不变。9×4÷6＝6 厘米。','厘米','第二段甲图长');
  move('math.proportion-consistent-inversion','相同比例变成等面积矩形','用 a∶b＝2∶3 作示例。c、d 同乘一个正倍率，比较 ad 和 bc。',2,1,3,.5,v=>{
    const U=boxPoints(30,120-30*v,20,30*v),V=boxPoints(93,120-20*v,30,20*v);
    return [paint(U)+paint(V,teal)+textSide(U,0,'a＝2',12)+textSide(V,0,'b＝3',12)+
      txt(69,120-15*v+4,'d '+3*v,34,blue,13)+txt(148,120-10*v+4,'c '+2*v,42,jade,13),
      'c、d 同倍率','ad＝2×'+3*v,'bc＝3×'+2*v,'都为 '+6*v,
      '正倍率为 '+v+'，c＝'+2*v+'，d＝'+3*v+'。两个矩形的面积都等于 '+6*v+'。'];
  },'一般地，由 a/b＝c/d 同乘 bd，得 ad＝bc。','倍','共同倍率');
  move('math.fourth-map-segment','拖动第四段使两组比值相等','左组为 6∶9，右组为 10∶x。检查对应长度和交叉乘积。',12,9,18,1,v=>{
    const a=[6,9,10,v];
    return [r(4,i=>txt(41,39+i*29,i===3?'x':a[i],31)+l(60,34+i*29,60+a[i]*8,34+i*29,shades[i%2],7))+
      sliderPoint([60+8*v,121],8),'两段一组','6x＝'+6*v,'9×10＝90',v===15?'比例成立':'两积不同',
      '6×'+v+'＝'+6*v+'，与 9×10'+(v===15?'相等。当前 x＝15。':'不相等。调整 x 使两积相等。')];
  },'6x＝90，两边都除以 6，得 x＝15 厘米。','厘米','第四段 x');
  move('math.locate-room-relative-to-hall','谁把一整条路分成两段','拖动邮局改变它在两端之间的位置，观察两段路线在哪里相接。',4,2,8,1,v=>{
    const P=[39+16*v,86];
    return [road(39,86,160)+trace([39,86],P,blue,5)+trace(P,[199,86],teal,5)+
      txt(39,119,'东门',43)+txt(199,119,'车站',43)+mark([39,86])+mark([199,86])+
      b(P[0]-15,42,30,22,sun,2,ochre,1.5)+wire([[P[0]-15,42],[P[0],54],[P[0]+15,42]],ochre)+txt(P[0],33,'邮局',56)+sliderPoint(P,16),
      '从左到右','东门到邮局','邮局到车站','分界是邮局',
      '蓝段到邮局结束，绿段从邮局出发。邮局在东门与车站之间，是两段路的共同端点。'];
  },'沿题目的顺序找中间地点，两段路的分界是邮局。','格','邮局距东门');
  move('math.segment-length-addition-difference-requires-point-order','把相邻两段拼成 AC','AB 固定长 3 厘米。从 B 向右拖动 C，看看总长改变多少。',5,1,7,1,v=>{
    const x=35+17*(3+v);
    return [trace([35,79],[86,79],blue,6)+trace([86,79],[x,79],teal,6)+repeatedTicks([35,79],[x,79],3+v)+
      txt(60,56,'3',34,blue)+txt((86+x)/2,56,v,34,jade)+pointLabel([35,79],'A',0,18)+pointLabel([86,79],'B',0,18)+
      pointLabel([x,79],'C',0,18)+sliderPoint([x,79],17),
      'B 在中间','AB＝3 cm','BC＝'+v+' cm','AC＝'+(3+v)+' cm','从 A 走到 C，先走 3 厘米，再走 '+v+' 厘米，合计 '+(v+3)+' 厘米。'];
  },'两段没有重叠也没有空隙，3＋5＝8 厘米。','厘米','BC 长');
  inspect('math.construct-segment-sum-difference-with-compass','要把 b 接到 a 的哪一头','示例 a 为 5 格，b 为 3 格。试用三种方式放圆规，比较 OB。',['从 O 量','从 A 往回','从 A 向前'],k=>{
    const O=[32,92],A=[127,92],P=[215,92],S=k?A:O,B=[32+[3,2,8][k]*19,92];
    return [arrow(O,P)+trace(O,A,blue)+compassLegs(S,B)+pointLabel(O,'O',0,15)+pointLabel(A,'A',0,15)+mark(A)+
      pointLabel(P,'P',0,15)+named(B,'B',0,15,orange)+seg([S[0],49],[B[0],49],orange,4)+txt((S[0]+B[0])/2,37,'b',23),
      'OA＝a','a＝5，b＝3',['OB＝3','OB＝2','OB＝8'][k],k===2?'得到 a＋b':'没有接在后面',
      ['从 O 量出 b，只得 OB＝b。','从 A 往回量取，得到 a−b。','从 A 沿原方向向前量，B 落在 A 后方，OB＝OA＋AB。'][k]];
  },'先把一脚放在 A，保持 b 的开口，向射线 OP 的原方向截取下一段。');
  const dividedLine=(v,total,letters='AMB')=>{
    const s=168/total,P=[34+v*s,80];
    return trace([34,80],P,blue,4.7)+trace(P,[202,80],teal,4.7)+
      dottedPoints([34,202],[letters[0],letters[2]],80)+pointLabel(P,letters[1],0,18)+sliderPoint(P,s)+
      txt((34+P[0])/2,57,v,42,blue)+txt((202+P[0])/2,57,fmt(total-v),44,teal);
  };
  move('math.midpoint-both-between-and-equal-segments','14 厘米的中点在哪里','拖动 M，看看两段长度何时相等。',5,2,12,1,v=>{
    return [dividedLine(v,14),'总长 14 cm','AM＝'+v,'MB＝'+(14-v),v===7?'M 是中点':'继续移动',
      '两段长度之和总是 14。'+(v===7?'两段都长 7 厘米，M 是中点。':'现在两段相差 '+Math.abs(14-2*v)+' 厘米。')];
  },'中点把整段分成相等的两段，14÷2＝7 厘米。','厘米','AM 长');
  inspect('math.trace-two-nested-midpoints-back-to-the-original-length-and-reference','从最小一段反推整段','从 CD＝7 厘米出发，依次使用 D 和 C 是中点的条件。',['看 CD','补出 CB','补出 AB'],k=>{
    const pts=[37,117,157,197];
    return [lineGuide(37,197,82,0,smoke)+trace([117,82],[157,82],orange)+
      (k?trace([157,82],[197,82],teal)+txt(177,60,7,32,jade):'')+(k===2?trace([37,82],[117,82],blue)+txt(77,60,14,56,blue):'')+
      txt(137,60,7,32,ochre)+dottedPoints(pts,'ACDB',82),
      '两次二等分','CD＝7 cm',k?'CB＝14 cm':'',k===2?'AB＝28 cm':'',
      ['D 是 CB 的中点，CD 和 DB 一样长。','CB＝CD＋DB＝7＋7＝14 厘米。','C 是 AB 中点，AB＝2×CB＝28 厘米。'][k]];
  },'先还原一半，再还原整段，7×2×2＝28 厘米。');
  move('math.compare-midpoint-and-angle-bisector-tests','到两端一样远就是中点吗','上下拖动 M，始终保持 MA＝MB。观察 M 是否在线段 AB 上。',3,-4,4,1,v=>{
    const A=[44,78],B=[192,78],M=[118,78-v*11];
    return [dashed([118,23],[118,133])+seg(A,B,ink)+wire([A,M,B],teal,2.4)+tick(A,M)+tick(B,M)+named(A,'A',-10,0)+
      named(B,'B',10,0)+pointLabel(M,'M',18,0)+pointer(M,11),
      'MA＝MB',v?'M 在段外':'M 在 AB 上',v?'只有等距':'满足两条件',v?'不是中点':'是中点',
      v?'M 到 A、B 的距离相等，却没有落在线段上，这是一个反例。':'M 在线段 AB 上，同时 MA＝MB，符合中点定义。'];
  },'等距之外还要核实 M 在线段 AB 上。','','M 上移格数');


  move('math.bnu-seven-upper-midpoint','把纸带两端折到一起','左右调节折痕 M 的位置。虚线标出 B 沿折痕翻过来的位置，观察是否和 A 对齐。',10,7,12,1,v=>{
    const a=55,m=a+7*v,z=a+7*18,q=2*m-z;
    return [b(a,46,z-a,24,sky,1,blue,1.5)+dashed([m,35],[m,130],red,2.2)+
      txt(a,33,'A',20)+txt(z,33,'B',20)+txt(m,33,'M',20,red)+b(a,97,m-a,24,sky,1,blue,1)+b(q,97,m-q,24,teal+'70',1,teal,1.5)+
      dashed([q,79],[q,132],teal,2.4)+dashed([a,71],[a,130])+sliderPoint([m,58],7),
      '原长 18 cm','左 '+v+' cm','右 '+(18-v)+' cm',v===9?'两端对齐':'差 '+Math.abs(18-2*v)+' cm',
      '上图是折前的纸带，下图把右段向左翻。'+(v===9?'左右各 9 厘米，两端对齐。':'右端翻过去后与 A 还差 '+Math.abs(18-2*v)+' 厘米。')];
  },'对齐折叠时折痕在中点，18÷2＝9 厘米。','厘米','折痕距 A');
  move('math.bnu-seven-upper-segment','两段加起来，多算了哪一段','AD 为 13 米，AC 固定为 9 米。拖动 B，观察 AC 与 BD 的重复部分。',6,3,8,1,v=>{
    const x=n=>34+13*n,B=x(v),C=x(9);
    return [trace([x(0),47],[C,47],blue,5)+trace([B,115],[x(13),115],teal,5)+seg([x(0),81],[x(13),81])+
      b(B,42,C-B,78,orange+'33',3)+dashed([B,47],[B,115])+dashed([C,47],[C,115])+pointLabel([x(0),81],'A',-10,0)+
      pointLabel([x(13),81],'D',10,0)+pointLabel([B,81],'B',-7,-14)+pointLabel([C,81],'C',8,15)+sliderPoint([B,81],13),
      'AD＝13 m','AC＝9 m','BD＝'+(13-v)+' m','BC＝'+(9-v)+' m',
      'AC 与 BD 相加会把橙色 BC 多算一次。BC＝9＋'+(13-v)+'−13＝'+(9-v)+' 米。'];
  },'题中 9＋7−13＝3 米。','米','AB 长');
  move('math.bnu-seven-upper-bisection','知道一半的长度，复原整条线段','中点与左端的距离可调。看右半段怎样随动。',6.5,3,8,.5,v=>{
    const A=[31,83],B=[31+22*v,83],M=mix(A,B);
    return [trace(A,M,blue)+trace(M,B,teal)+tick(A,M)+tick(B,M)+pointLabel(A,'左',0,17)+pointLabel(B,'右',0,17)+pointLabel(M,'中点',0,18)+
      txt(mix(A,M)[0],64,v,32,blue,13)+txt(mix(M,B)[0],64,v,32,jade,13)+sliderPoint(M,11),
      '中点二等分','左半 '+v,'右半 '+v,'总长 '+2*v+' cm',
      '中点到两端的距离相等，每段 '+v+' 厘米，总长 '+v+'＋'+v+'＝'+2*v+' 厘米。'];
  },'6.5 厘米是整条线段的一半，所以全长 13 厘米。','厘米','中点距左端');
  move('math.extend-or-shorten-opposite-diagonal-ends-equally-to-preserve-a-parallelogram','在对角线两端等量延长','OB 和 OD 都是 5，拖动右端，让两端增加相同长度。',3,1,5,1,v=>{
    const O=centre,B=[69,78],D=[167,78],X=[69-9.8*v,78],Y=[167+9.8*v,78];
    return [seg([93,30],[143,126],grey)+trace(B,D,blue)+trace(X,B,orange)+trace(D,Y,orange)+
      named(O,'O',12,-10)+named(B,'B',0,16)+named(D,'D',0,16)+mark(X)+sliderPoint(Y,9.8)+tick(B,O)+tick(D,O),
      '原来各 5','两端各加 '+v,'新半段 '+(5+v),'全长 '+2*(5+v),
      'O 左右各从 5 增加到 '+(5+v)+'。两侧增加量相同，O 还是新线段的中点。'];
  },'题中各延长 3，每端距原交点都是 5＋3＝8。','','每侧延长');
  move('math.derive-triangle-midsegment-parallelism-and-half-length-by-extending-into-a-parallelogram','延长中位线，怎样让 E 成为新中点','原三角形中 D、E 分别是 AB、AC 的中点。从 E 向右拖动 F。',6,2,7,1,v=>{
    const A=[60,35],B=[34,120],C=[178,120],D=mix(A,B),E=mix(A,C),F=[E[0]+12*v,E[1]];
    return [tris([A,B,C],'ABC')+trace(D,E,blue)+trace(E,F,teal)+tick(A,E)+tick(E,C)+named(D,'D',-12,0)+
      named(E,'E',3,-13)+pointLabel(F,'F',0,-16)+sliderPoint(F,12),
      'D、E、F 共线','DE＝6 格','EF＝'+v+' 格',v===6?'E 平分 DF':'两段未等长',
      '示例取 DE 为 6 格。'+(v===6?'DE＝EF，E 同时平分 AC、DF。':'E 已经平分 AC，但还没有平分 DF。')];
  },'延长方向保证 E 在 D、F 之间，再使 DE＝EF，E 就是 DF 的中点。','格','延长 EF');
  move('math.bnu-eight-lower-halfway','中心对称的中心落在哪格','两点横坐标为 −2、10。拖动候选中心，比较它离两端各几格。',2,0,8,1,v=>{
    const x=t=>36+13*(t+2);
    return [centres(x(0),84,13,-2,10)+trace([x(-2),67],[x(v),67],blue)+trace([x(v),67],[x(10),67],teal)+
      r(7,i=>txt(x(2*i-2),108,2*i-2,23,ink,13))+mark([x(-2),84])+mark([x(10),84])+
      txt(x(v),43,v,28,ochre)+sliderPoint([x(v),67],13),
      '横坐标 '+v,'左距 '+(v+2),'右距 '+(10-v),v===4?'中心对称':'距离不等',
      '左边距离是 '+v+'−(−2)＝'+(v+2)+'，右边距离是 10−'+v+'＝'+(10-v)+'。'+(v===4?'两段都长 6。':'继续调整到相同。')];
  },'中心是两点连线的中点，横坐标为 (−2＋10)÷2＝4。','','中心横坐标');
  move('math.trim-two-strips-from-square','上下留白，少掉了哪一条边','正方形纸的上、下各留 2 厘米。拖动右边调节纸张边长 a。',9,5,12,1,v=>{
    const x=64,y=132-v*9,w=9*v;
    return [sq(x,y,w,sun,ink,1.5)+b(x,y+18,w,w-36,mint,0,teal,1.5)+txt(x+w/2,y+13,2,24)+txt(x+w/2,128,2,24)+
      txt(x-18,y+w/2+5,v-4,30,jade)+sliderPoint([x+w,y+w/2],9),
      'a＝'+v+' cm','宽 '+v,'画面高 '+(v-4),'面积 '+v*(v-4)+' cm²',
      '左右没有留白，宽度仍是 '+v+'。上下去掉 4 厘米后，高为 '+(v-4)+'，面积为 '+v*(v-4)+' 平方厘米。'];
  },'a 大于 4，画面宽 a、高 a−4，面积为 a(a−4) 平方厘米。','厘米','纸边 a');
  move('math.bnu-seven-upper-perimeters','一根绳围出的长方形','周长保持 28 米。拖动右边调节长，观察宽与下方半周长怎样变化。',9,7,12,1,v=>{
    const T=boxPoints(34,106-10*(14-v),10*v,10*(14-v));
    return [paint(T)+r(4,i=>highlightSide(T,i,shades[i%2],3.1))+textSide(T,0,v)+textSide(T,3,14-v,9)+
      sliderPoint(mix(T[1],T[2]),10)+splitBar(34,119,140,15,[v,14-v],[blue,teal]),
      '周长 28 m','长＋宽＝14','长 '+v,'宽 '+(14-v),
      '绳长的一半是 14 米。每次长与宽的和都是 14 米，宽＝14−'+v+'＝'+(14-v)+' 米。'];
  },'长 9 米时，宽为 28÷2−9＝5 米。','米','长');
  move('math.derive-square-area-change-after-a-fixed-side-increase-or-decrease','边长加 4，面积多哪三块','保留左下角旧正方形。拖动边界改变 x，观察上方、右侧和角落。',6,3,10,1,v=>{
    const a=7.5*v,x=58,y=131-a,w=30;
    return [tile(x,y,a,a,'x²',ice)+tile(x,y-w,a,w,'4x',sky)+tile(x+a,y,w,a,'4x',mint)+tile(x+a,y-w,w,w,'16',sun)+
      sliderPoint([x+a,131],7.5),
      'x＝'+v,'上方 '+4*v,'右侧 '+4*v,'合计增 '+(8*v+16),
      '新增两块 4×'+v+' 的长方形，再加角落一块 4×4。面积增加 '+(8*v+16)+' 平方厘米。'];
  },'增加的面积为 4x＋4x＋16＝8x＋16。左下角 x² 原来就有，不再计入。','厘米','原边长 x');
  move('math.recover-a-length-from-decomposed-frame-area-with-a-variable-width-factor','先拿掉固定端部，再把余下面积二等分','用 S＝72、F＝12 的示例。改变两条带的共同宽 w，观察共同长度 L。',3,2,6,1,v=>{
    const L=30/v,h=v*5.3,w=L*5.3;
    return [b(36,73-h,w,h,sky,0,blue,1.3)+b(36,73,w,h,mint,0,teal,1.3)+b(145,57,5.3*4,5.3*3,sun,0,ochre,1.3)+txt(52+w,68-h/2,'wL',32,blue,13)+txt(52+w,78+h/2,'wL',32,jade,13)+txt(156,52,'F',29,ochre,13)+
      txt(119,128,'总面积 72，固定端 12',181,ink,13),
      'S−F＝60','每条面积 30','w＝'+v,'L '+number(L),
      '示例每条带面积 30，因此长度为 30÷'+v+'＝'+fraction(30,v)+'。端部面积先从总面积扣除。'];
  },'两条等面积带不重叠，S−F＝2wL。w 为正，故 L＝(S−F)/(2w)。','','带宽 w');
  move('math.decompose-two-side-strips-to-check-a-rectangle-expansion','只数草地新扩出去的部分','原草地为 12×5 米。上方扩 2 米，拖动底边改变下方扩宽量。',3,1,4,1,v=>{
    return [tile(49,25,120,20,'12 × 2',sky)+tile(49,45,120,50,'原草地',ice)+tile(49,95,120,v*10,'',mint)+
      sliderPoint([109,95+10*v],10,0,true)+txt(190,97+v*5,v,24,jade),
      '原宽 5 不计','上增 24 m²','下增 '+12*v+' m²','共增 '+12*(2+v)+' m²',
      '两条新增区域长都为 12 米，合计新增面积 12×(2＋'+v+')＝'+12*(v+2)+' 平方米。'];
  },'原题下方扩宽 3 米，新增面积 12×5＝60 平方米。','米','下方扩宽');
  move('math.bnu-eight-lower-perimeter','用一段绳围正方形','只用其中一根绳，先均分为四份，再用方格数面积。',24,12,32,4,v=>{
    const n=v/4;
    return [tileGrid(n,n,null,12,118-6*n,86-6*n).g+splitBar(37,19,162,12,[1,1,1,1],shades),
      '绳长 '+v+' cm','边长 '+n+' cm',n+' × '+n,'面积 '+n*n+' cm²',
      '一根绳围一圈，每边长 '+v+'÷4＝'+n+' 厘米。每一行有 '+n+' 个 1 平方厘米小格，共 '+n+' 行。'];
  },'原题一段绳长 24 厘米，每边长 6 厘米，面积 36 平方厘米。','厘米','一根绳长度');


  // Patterns. Distinguish what gets added in one step from the total so far.
  move('math.jj4a-poly-tree','层层翻倍的小树','从顶层往下添方片。只数最下面的深色方片。',4,1,5,1,v=>{
    const n=2**(v-1),cent=(j,k)=>[118+(k+.5-2**j/2)*(11.5*16/2**j),26+j*25];
    return [r(v,j=>r(2**j,k=>{
      const A=cent(j,k),P=cent(j-1,Math.floor(k/2));
      return (j?seg(P,A,smoke,1.6):'')+sq(A[0]-5,A[1]-5,10,j===v-1?teal:sky,ink,1);
    })),'第 '+v+' 层',v>1?'上一层 '+n/2:'从 1 片开始',v>1?n/2+' × 2':'','本层 '+n+' 片',
      '这一层新添 '+n+' 片。'+(v>1?'上层每一片下面都分出两片。':'第一层只有一个正方形。')];
  },'按层数 1、2、4、8，第四层新添 8 片。','层','看到第几层');
  const matchstick=(A,B,c=blue)=>seg(A,B,c,3.1)+d(...A,2.8,ochre,ivory,.6)+d(...B,2.8,ochre,ivory,.6);
  const matchRun=(n,vertical=false)=>{
    const w=Math.min(vertical?42:34,180/n),x=118-w*n/2,y=67-w/2,T=boxPoints(x,y,n*w,w);
    return paint(T)+r(n,i=>{
      const V=boxPoints(x+i*w,y,w,w);
      return r(3,j=>matchstick(...leg(V,j),i===n-1&&i>0?teal:blue))+(i?'':matchstick(...leg(V,3)));
    });
  };
  move('math.bnu-four-lower-border-repeat','方框一格一格接起来','增加相邻方框。绿色表示最后添上的三根，接口不再重复放棒。',5,1,8,1,v=>{
    return [matchRun(v)+txt(118,125,v===1?'第一框 4 根':'新增 '+(v-1)+' 组，每组 3 根',183),
      '共 '+v+' 个框','起初 4 根','再添 '+3*(v-1)+' 根','合计 '+(3*v+1)+' 根',
      '第一个方框用 4 根，后面接了 '+(v-1)+' 个框，各用 3 根，共 '+(4+3*(v-1))+' 根。'];
  },'5 个框只有 4 次添加。4＋4×3＝16 根。','个','方框数');
  const seatRow=(n,each=1,joins=false,side=Math.min(44,154/n))=>{
    const a=118-side*n/2,y=78-side/2,radius=Math.min(5.4,side/(3*each)),chairs=(x,y,c)=>d(x,y,radius,c,ink,.9);
    return r(n,j=>{
      const x=a+j*side;
      return sq(x,y,side,j%2?sky:mint,teal,1.2)+r(each,t=>r(2,m=>chairs(x+(t+.5)*side/each,y+(m?side+10:-10),blue)))+
        (joins&&j?l(x,y-2,x,y+side+2,red,2,'4 2')+d(x,78,4,red,paper,1):'');
    })+chairs(a-10,78,orange)+chairs(a+n*side+10,78,orange);
  };
  move('math.solve-a-linked-table-seating-model-and-check-whole-table-counts','拼桌时每多一张增加几个座位','桌子排成一行。分别数蓝色侧位和橙色端位，再把张数换成 n。',3,1,8,1,v=>{
    return [seatRow(v)+txt(118,132,'上、下各 '+v+' 个',152,blue),'n＝'+v,'侧位 2n＝'+2*v,'端位 2','总数 '+(2*v+2),
      '上、下各 '+v+' 人，左右两端各 1 人，共 '+(2*v+2)+' 人。每多一桌，只有侧位增加 2 个。'];
  },'n 张桌子的座位数为 2n＋2，也可以写为 4＋2(n−1)。','张','桌子数 n');
  move('math.match-a-numbered-dot-panel-to-its-doubled-triangular-array','棋盘每次增加一行一列','第一图是 2 行 3 列。调整图号，数黑白棋子的总数与黑棋数。',4,1,6,1,v=>{
    const a=v+1,z=v+2,s=16,x=118-z*s/2,y=78-a*s/2;
    return [b(x-3,y-3,z*s+6,a*s+6,warm,4)+grid(x,y,s,z,a,(u,q,j)=>d(u+8,q+8,6.7,(j%z+Math.floor(j/z))%2?paper:night,ink,.8)),
      '第 '+v+' 图',a+' 行 '+z+' 列','共有 '+a*z+' 枚','黑棋 '+a*z/2+' 枚',
      '比图号多一行、多两列。共有 '+a+'×'+z+'＝'+a*z+' 枚，黑棋占一半，有 '+a*z/2+' 枚。'];
  },'第 4 图是 5 行 6 列，黑棋数为 5×6÷2＝15。','图','图号');
  move('math.pep5a-table-seats','五张方桌外面还能坐几人','每条外露桌边放一个座位，红色接缝不能放座位。',5,1,7,1,v=>{
    return [seatRow(v,1,true)+txt(118,132,'接缝 '+(v-1)+' 处',114,red),'原有 '+4*v+' 位','每接少 2 位','共少 '+2*(v-1)+' 位','还可坐 '+(2*v+2)+' 人',
      v+' 张桌子单放有 '+4*v+' 个座位，拼成一排有 '+(v-1)+' 处接缝，各少 2 个，剩下 '+(2*v+2)+' 个。'];
  },'5 张桌子只有 4 处接合，20−4×2＝12。','张','拼接桌数');
  move('math.pep5a-row-rule','每行多两片，数到第九行','每两片为一组，从第一行的一组开始增加。观察最下面的一行。',9,1,9,1,v=>{
    return [r(v,j=>r(2*(j+1),i=>sq(118+(i-j-1)*10,24+12*j,8.5,j===v-1?shades[Math.floor(i/2)%2]:i>=2*j?warm:ice,muted,.8))),
      '第 '+v+' 行',v+' 组','每组 2 片','本行 '+v*2+' 片',
      '第一行 2 片，每下一行就多 2 片。第 '+v+' 行有 '+v+' 组，共 '+v*2+' 片。'];
  },'第 9 行有 9 组两片，即 9×2＝18 片。','行','显示到第几行');
  move('math.nesting-stack-first-height','叠杯时只增加露出的部分','第一只 9 厘米，以后每只只增加 1.5 厘米。拖动最高的一圈杯口。',4,1,7,1,v=>{
    const base=131,top=base-54-9*(v-1);
    return [r(v,j=>{
      const y=top+9*j;
      return polygon([[65,y],[154,y],[143,y+54],[76,y+54]],j===v-1?sky:mint,teal,1.5)+
        b(61,y-2,97,5,gold,2,ochre,.8);
    })+seg([178,77],[178,131],blue,4)+seg([178,top],[178,77],orange,4)+pointer([109,top],9),
      'n＝'+v,'首只 9 cm','增高 '+(v-1)*1.5+' cm','共 '+(9+(v-1)*1.5)+' cm',
      v+' 只杯只有 '+(v-1)+' 次额外增高。总高 9＋1.5×'+(v-1)+'＝'+(9+(v-1)*1.5)+' 厘米。'];
  },'首只杯已按全高计入，n 只杯总高为 9＋1.5×(n−1) 厘米。','只','套放杯数');
  move('math.bnu-six-upper-seat-count','检查哪种算法多扣了一个接口','调整 n，比较按实际接口扣座与直接扣掉 2n 的结果。',3,1,7,1,v=>{
    return [seatRow(v,1,true)+txt(118,30,'实际接口 '+(v-1)+' 处',162,red)+txt(118,132,'两端仍可坐人',137,ochre),
      'n＝'+v,'按接口 '+(2*v+2),'4n−2n＝'+2*v,'少算 2 个',
      '实际应是 4×'+v+'−2×'+(v-1)+'＝'+(2*v+2)+'，若按 4n−2n 计算只得 '+2*v+'，相当于多扣了一处接口。'];
  },'取 n＝3，应有 8 位。4n−2n 只算出 6 位。','张','桌数 n');
  move('math.subtract-both-copies-of-each-shared-side-from-a-chain-perimeter','贴合纸片，哪些边不再是外边','每张示例纸片为 6×3 厘米，沿长 3 厘米的整边贴合。蓝色轮廓表示外周。',5,1,6,1,v=>{
    const x=118-15*v,T=boxPoints(x,66,30*v,15);
    return [r(v,i=>b(x+i*30,66,30,15,tints[i%2],0))+r(v-1,j=>l(x+30*(j+1),66,x+30*(j+1),81,red,2.5,'3 2'))+border(T,blue,3)+
      txt(118,45,'每张周长 18 cm',166)+txt(118,117,'内部接缝 '+(v-1)+' 条',165,red),
      '单张和 '+18*v,'每处扣 6','共扣 '+6*(v-1),'外周 '+(12*v+6)+' cm',
      '每对相邻纸片共用一条长 3 厘米的边，这条边在原来的周长和中被数了两次，共需扣 '+6*(v-1)+' 厘米。当前 '+v+' 张纸片的外周长为 '+18*v+'−'+6*(v-1)+'＝'+(12*v+6)+' 厘米。'];
  },'5 张单链只有 4 处接缝，5×18−4×2×3＝66 厘米。','张','纸片数');
  move('math.count-sticks-in-a-triangle-chain-by-tracking-the-first-piece-and-shared-edges','一个三角形接一个，每次添几根','每次只与上一只三角形共用一条边。橙色是刚加的小棒。',6,1,8,1,v=>{
    const s=38,y=78+19*sin(60),P=Array.from({length:v+2},(_,i)=>[118-(v+1)*s/4+i*s/2,y-(i%2?s*sin(60):0)]);
    return [r(v,i=>paint(P.slice(i,i+3),shades[i%2]))+matchstick(P[0],P[1],v===1?orange:blue)+
      r(v,i=>matchstick(P[i],P[i+2],i===v-1?orange:blue)+matchstick(P[i+1],P[i+2],i===v-1?orange:blue)),
      '三角形 '+v+' 个','首个 3 根','再添 '+2*(v-1)+' 根','共 '+(2*v+1)+' 根',
      '第一个三角形用 3 根，此后每个只补 2 根，合计 3＋2×'+(v-1)+'＝'+(2*v+1)+' 根。'];
  },'连续拼 6 个需 3＋5×2＝13 根。','个','三角形数');
  move('math.bnu-seven-upper-row','换一个方向数九格小棒','把一排正方形的横棒和竖棒分开数。共用的竖棒只算一次。',9,1,10,1,v=>{
    const w=Math.min(49,176/v),x=118-v*w/2,y=76-w/2;
    return [r(v,j=>r(2,i=>matchstick([x+w*j,y+w*i],[x+w*(j+1),y+w*i],blue)))+
      r(v+1,j=>matchstick([x+j*w,y],[x+j*w,y+w],teal))+txt(118,130,'蓝色横棒，绿色竖棒',182),
      '方格 '+v+' 个','横棒 '+2*v,'竖棒 '+(v+1),'合计 '+(3*v+1),
      '上、下各 '+v+' 根，竖棒比方格多 1 根，有 '+(v+1)+' 根。一共 '+(3*v+1)+' 根。'];
  },'9 个正方形共 18 根横棒、10 根竖棒，合计 28 根。','个','正方形数');
  move('math.bnu-seven-upper-trim','每扇柜门分别贴完整一圈','每扇宽 4、高 8 分米。注意中间相邻的两扇也各贴自己的边条。',3,1,4,1,v=>{
    const x=118-(v*48-6)/2;
    return [r(v,i=>{
      const T=boxPoints(x+48*i,36,42,84);
      return paint(T)+r(4,j=>highlightSide(T,j,shades[j%2],3))+d(x+34+48*i,80,3,orange);
    }),'宽 4 高 8','每扇 24 dm','共 '+v+' 扇','总长 '+24*v+' dm',
      '一扇需要 (4＋8)×2＝24 分米。'+v+' 扇分别贴一周，需 '+24*v+' 分米。'];
  },'三扇各贴一周，24×3＝72 分米，接近的两条边都要保留。','扇','柜门数');
  move('math.bnu-seven-upper-growth','珠帘的底部和每层分开数','底部保留 5 颗金珠。每加一层在上面放 3 颗蓝珠。',8,1,8,1,v=>{
    return [r(3,j=>l(118+(j-1)*27,119-v*12,118+(j-1)*27,128,grey,1.6))+
      r(v,j=>r(3,i=>bead(118+(i-1)*27,113-j*12,5.3,blue)))+l(64,128,172,128,grey,1.6)+r(5,i=>bead(64+i*27,128,6)),
      '底部 5 颗',v+' 层 × 3','上面 '+v*3+' 颗','合计 '+(5+3*v)+' 颗',
      v+' 层新增 '+v*3+' 颗，再加底部 5 颗，总共 '+(5+3*v)+' 颗。'];
  },'题中八层在底部之外，5＋8×3＝29 颗。','层','珠帘层数');
  move('math.bnu-seven-upper-tables','沿外圈数七张方桌的座位','只沿桌子外侧数。每张桌上、下各放一个蓝色座位，整排两头各一个橙色座位。',7,1,8,1,v=>{
    return [seatRow(v)+txt(118,32,'这一侧 '+v+' 位',112,blue)+txt(118,132,'另一侧 '+v+' 位',123,blue),
      '上侧 '+v+' 位','下侧 '+v+' 位','端头 2 位','可坐 '+(2*v+2)+' 人',
      '只数外边的座位，'+v+'＋'+v+'＋2＝'+(2*v+2)+' 位。'];
  },'七张方桌一字排齐可坐 7＋7＋2＝16 人。','张','方桌数量');
  const rectanglePieces=()=>{
    const [A,B,C,D]=boxPoints(41,32,154,93);
    return [[A,B,C],[A,C,D]];
  };
  const innerPieces=(T,P=avg(T))=>T.map((_,i)=>[...leg(T,i),P]);
  const pieceArt=v=>v.map((T,j)=>polygon(T,tints[j%tints.length],ink,1.45)).join('');
  move('math.bnu-seven-upper-induction','只在其中一块三角形内连线','橙点只在右上方的三角形内移动。连到该三角形三个顶点，数最小的块。',5,2,8,1,v=>{
    const [T,U]=rectanglePieces(),P=[85+12*v,47];
    return [pieceArt([...innerPieces(T,P),U])+sliderPoint(P,12),
      '先分两块','左下保留 1','右上分成 3','共 4 块',
      '内点移动后仍在右上三角形内部。原来一块替换成三块，左下一块没动，所以得到 4 块。'];
  },'题目问划分后的小块数。1＋3＝4，不把原来的大三角形重复计入。','档','内点位置');
  move('math.bnu-seven-upper-steps','增加内点，每次净增几块','从一条对角线开始。每次在面积较大的一块内部加点，连到它的三个顶点。',8,0,8,1,v=>{
    const pieces=rectanglePieces(),area=([A,B,C])=>Math.abs(across(sub(B,A),sub(C,A)));
    let points='';
    for(let i=0;i<v;i++){
      const j=pieces.map(area).indexOf(Math.max(...pieces.map(area))),T=pieces[j],P=avg(T);
      pieces.splice(j,1,...innerPieces(T,P));points+=mark(P,i===v-1?orange:teal,3.6);
    }
    return [pieceArt(pieces)+points,'初始 2 块','新内点 '+v,'净增 '+2*v+' 块','现在 '+pieces.length+' 块',
      '一次把一块换成三块，净增 2 块。加 '+v+' 个内点后，总数 2＋2×'+v+'＝'+pieces.length+'。'];
  },'八个内点各多出 2 块，总数为 18 块。','个','新增内点');
  move('math.bnu-seven-upper-replace','公共边上出现一个新点','沿两只三角形的公共边移动点。分别连到两边的对面顶点，数两侧各有几块。',5,2,8,1,v=>{
    const A=[35,78],B=[200,78],P=mix(A,B,v/10),C=[105,25],D=[134,131];
    return [pieceArt([[A,C,P],[C,P,B],[B,P,D],[D,P,A]])+trace(A,B,blue,2.6)+sliderPoint(P,16.5),
      '两边同时分','上侧 2 块','下侧 2 块','总共 4 块',
      '新点在公共边内部，这条边上方的一块被分成 2 块，下方也分成 2 块，共 4 块。'];
  },'公共边上的一个点会同时拆开两边的三角形，合起来 2＋2＝4 块。','档','共边分点位置');
  move('math.bnu-seven-upper-odds','第 n 行和前 n 行的数量','逐行排数。深色是最新一行，浅色是之前排好的数。',3,1,6,1,v=>{
    return [r(v,i=>r(i+1,j=>tile(118-(i+1)*13+26*j,18+20*i,26,20,i*(i+1)/2+j+1,i===v-1?teal:sky,i===v-1?paper:ink,12))),
      '第 '+v+' 行','本行 '+v+' 个','前面 '+v*(v-1)/2+' 个','共 '+v*(v+1)/2+' 个',
      '逐行相加，'+rangeN(v,1).join('＋')+'＝'+v*(v+1)/2+' 个。'];
  },'第三行有 3 个数，前三行合起来是 1＋2＋3＝6 个数。','行','排到第几行');
  move('math.bnu-seven-upper-bars','梯形串中哪些小棒可以共用','长短边交替放置，每个梯形四边各用一根棒，共边只算一次。',6,1,6,1,v=>{
    const x=118-14*v-6,A=i=>[x+i*28+(i%2?0:12),54],B=i=>[x+i*28+(i%2?12:0),103];
    return [r(v,j=>paint([A(j),A(j+1),B(j+1),B(j)],shades[j%2]))+
      r(v,j=>matchstick(A(j),A(j+1))+matchstick(B(j),B(j+1)))+r(v+1,i=>matchstick(A(i),B(i),i&&i<v?orange:blue)),
      '梯形 '+v+' 个','分开 '+4*v+' 根','共边 '+(v-1)+' 根','需 '+(3*v+1)+' 根',
      '每条橙色共边原本数了两次。现在只放一根，需 '+4*v+'−'+(v-1)+'＝'+(3*v+1)+' 根。'];
  },'六个梯形有五处相邻共边，需要 24−5＝19 根。','个','梯形数量');
  move('math.bnu-seven-upper-seating','每边坐两人，两端另算','一整排的上、下两侧，每张桌各有两人。两端的橙色座位各算一次。',5,1,6,1,v=>{
    return [seatRow(v,2)+txt(118,33,'一侧 '+2*v+' 人',122,blue)+txt(118,130,'另一侧 '+2*v+' 人',126,blue),
      '共 '+v+' 张桌','两侧 '+4*v+' 人','两端 2 人','合计 '+(4*v+2)+' 人',
      '每张桌的两侧合计坐 4 人，两端只计算一次。'+v+'×4＋2＝'+(4*v+2)+' 人。'];
  },'五张桌两侧坐 20 人，加两端 2 人，共 22 人。','张','拼桌数量');
  move('math.pep9b-old-repeat','每一段都换成四小段','从一条线段开始，每轮都替换整条折线上的所有段。观察代表段数的点列。',2,0,3,1,v=>{
    const V=[[29,110],[207,110]];
    let T=V;
    for(let i=0;i<v;i++)T=[...T.slice(0,-1).flatMap((P,j)=>thirdBump(P,T[j+1])),T[T.length-1]];
    return [dashed(...V)+wire(T,teal,2.2)+T.map(P=>mark(P,blue,v<3?2.8:1.6)).join(''),
      '第 '+v+' 轮',v?'上轮 '+4**(v-1)+' 段':'起初一段',v?'每段变四段':'','现有 '+(T.length-1)+' 段',
      v?'上轮共有 '+4**(v-1)+' 段，每段换成 4 段，所以有 '+4**(v-1)+'×4＝'+4**v+' 段。':'开始还没有替换，只有一条线段。'];
  },'每轮段数都乘 4，长度缩成三分之一不改变这个计数。两轮后有 16 段。','轮','替换次数');


  move('math.derive-the-golden-section-ratio-from-equal-part-to-part-and-part-to-whole-ratios','把黄金分割的两个比放在一起','整段为 1，右边较长段为 x。移动分点，比较短段和长段的平方。',.62,.51,.89,.01,v=>{
    const P=[210-180*v,37];
    return [splitBar(30,28,180,18,[1-v,v],[blue,teal])+sliderPoint(P,-180)+txt(65,68,'1−x',80,blue)+txt(62,111,'x²',74,jade)+
      levelBar(95,64,116,11,1-v,1,blue)+levelBar(95,107,116,11,v*v,1,teal),
      'x＝'+v,'1−x＝'+fmt(1-v),'x²＝'+fmt(v*v,4),'1−x '+rel(1-v,v*v)+' x²',
      '短段∶长段＝长段∶总长，即 (1−x)∶x＝x∶1。现在左、右两个交叉积分别为 '+fmt(1-v)+' 和 '+fmt(v*v,4)+'。'];
  },'所需等式是 1−x＝x²。滑块以 0.01 为步长只能逼近，准确的正解为 (√5−1)/2。','','较长段 x');
  move('math.locate-both-golden-section-candidates-on-a-line-segment','从 A 端量出较长的一段','全长 100 毫米。拖动分点，调到长段约占 0.618。',61.8,55,70,.1,v=>{
    const A=[26,77],B=[210,77],P=mix(A,B,v/100);
    return [repeatedTicks(A,B,10)+trace(A,P,blue)+trace(P,B,teal)+named(A,'A',0,17)+named(B,'B',0,17)+
      pointLabel(P,'P',0,-20)+sliderPoint(P,1.84)+txt(118,132,'全长 100 mm',148),
      '长段在左','占 '+fmt(v/100,3),'AP '+v+' mm','另段 '+fmt(100-v)+' mm',
      '从 A 开始量，分点距离 A 为 100×'+fmt(v/100,3)+'＝'+v+' 毫米。'];
  },'题中长段约为 100×0.618＝61.8 毫米。这是从 A 量起的距离。','毫米','AP 长度');
  move('math.design-a-golden-proportion-opening-inside-a-frame-with-uniform-margins','边框同宽，内窗长宽各少多少','外框 44×32 厘米。拖动内窗左边，四侧边框同时变宽或变窄。',4,1,12,1,v=>{
    const T=boxPoints(41,22,154,112),U=boxPoints(41+v*3.5,22+v*3.5,154-7*v,112-7*v);
    return [polygon(T,warm,ochre)+polygon(U,mint,teal)+sliderPoint(mix(U[0],U[3]),3.5)+txt(118,82,'内窗',57,jade),
      '每侧 '+v+' cm','长 '+(44-2*v),'宽 '+(32-2*v),'比 '+fraction(44-2*v,32-2*v),
      '水平方向去掉左、右各 '+v+'，竖直方向去掉上、下各 '+v+'。内窗长宽之比为 '+(44-2*v)+'∶'+(32-2*v)+'。'];
  },'内窗长宽比的比值为 (44−2t)/(32−2t)，内窗保留正宽时 t＜16。','厘米','边框宽 t');
  move('math.locate-the-golden-section-as-a-distance-from-the-specified-end','从下端读出短段长度','装饰条共长 100 厘米。金点上面是长段，下面是短段。',61.8,54,72,.1,v=>{
    const y=20+v*1.16;
    return [b(83,20,36,116,teal,4)+b(83,20,36,v*1.16,blue,4)+txt(166,(20+y)/2+4,v,73,blue)+txt(166,(136+y)/2+4,fmt(100-v),73,jade)+
      l(131,20,131,136,grey,1)+l(131,y,147,y,ink,1.6)+sliderPoint([101,y],1.16,0,true),
      '上长下短','上段 '+v,'下段 '+fmt(100-v),'量到下端',
      '从下端量到分界点，是剩下的短段。100−'+v+'＝'+fmt(100-v)+' 厘米。'];
  },'上段约为 61.8 厘米，下端到分界点约为 38.2 厘米。','厘米','上段长');
  move('math.golden-probe-reflection','区间起点不在零刻度','保留区间长度 100。拖动左端，观察两个分割点的绝对刻度同步变化。',20,0,40,5,v=>{
    const x=n=>25+1.34*n,A=[x(v),75],B=[x(v+100),75],P=x(v+38.2),Q=x(v+61.8);
    return [repeatedTicks([25,75],[x(140),75],14)+trace(A,B,blue,3)+sliderPoint(A,1.34)+mark(B)+
      txt(A[0],102,v,30)+txt(B[0],102,v+100,36)+l(P,75,P,36,teal,2)+l(Q,75,Q,53,ochre,2)+
      txt(P-19,34,fmt(v+38.2),43,jade,13)+txt(Q+21,50,fmt(v+61.8),43,ochre,13),
      '区间长 100','从 '+v+' 起','左点 '+fmt(v+38.2),'右点 '+fmt(v+61.8),
      '两点距起点分别 38.2 和 61.8，还要加上起始刻度 '+v+'，得到 '+fmt(v+38.2)+' 与 '+fmt(v+61.8)+'。'];
  },'区间为 20 至 120 时，两处刻度分别是 20＋38.2＝58.2 和 20＋61.8＝81.8。','','左端刻度');
  move('math.compute-convex-polygon-exterior-angle-sum-as-one-full-consistent-turn','内角和相邻外角拼成平角','拖动金点改变转角。把五边形一条边向右延长，看两只角的和。',132,106,146,2,v=>{
    const O=[114,121],A=[33,121],B=polar(O,89,v-180),C=[210,121];
    return [paint([A,O,B,[105,19],[33,50]])+dashed(O,C)+ang(A,O,B,blue,22)+ang(B,O,C,orange,29)+dial(O,B,1),
      '同一平角','内角 '+v+'°','外角 '+(180-v)+'°','合计 180°',
      '相邻外角与内角共用一边，其余两边相反，故外角为 180°−'+v+'°＝'+(180-v)+'°。'];
  },'只需看该顶点的平角，132° 的相邻外角是 48°。','°','内角');
  move('math.calculate-regular-polygon-single-interior-or-exterior-angles-and-test-feasibility','沿正八边形走一周','依次经过顶点，每次都按同样方向转弯。观察累积转过的角度。',3,1,8,1,v=>{
    const V=regular(8,centre,43,22.5),i=v%8,A=V[(i+7)%8],B=V[i],C=V[(i+1)%8],D=mix(A,B,1.55);
    return [paint(V)+r(v,j=>stepArrow(V[j],V[(j+1)%8],blue))+seg(B,D,ochre,2,'3 2')+ang(D,B,C,orange,16)+mark(B,orange,4),
      '转过 '+v+' 次','每次 45°','累计 '+45*v+'°','一周 360°',
      '正八边形向同一方向转 8 次回到原方向，累计一周。当前 '+v+' 次，合计 '+45*v+'°。'];
  },'八个外角相等且和为 360°，每个外角 360°÷8＝45°。','次','已经转弯');
  move('math.prove-a-rotated-inner-square-by-equal-edge-offsets-and-complementary-corner-angles','回到外正方形的同一个角','沿四条边从起点按顺时针方向等长取点。观察左上角两条直角边。',5,2,10,1,v=>{
    const {g,square:Q,edges:T}=cornerPuzzle(v,12-v);
    return [g+trace(T[0],Q[0],blue)+trace(T[0],Q[3],orange)+squareMark(Q[3],T[0],Q[0])+
      txt(118,21,'12',44)+sliderPoint(Q[0],100/12),
      '外边长 12','起始段 '+v,'相邻余段 '+(12-v),'两段垂直',
      '左上角的蓝段从起点量出 '+v+'。橙段是上一条边的余段，长 12−'+v+'＝'+(12-v)+'。'];
  },'沿每边同向取 5，角部两直角边分别长 5 和 7。','','起始段');
  move('math.transfer-equal-acute-angles-across-vertical-angles-in-two-right-triangles','从一侧的锐角传到另一侧','保持 C、D 两处为直角，两条斜交线在 X 处相交。调节 ∠CAX。',37,26,53,1,v=>{
    const X=centre,A=orb(180,86),B=orb(v-90,71),C=project(A,X,B),D=project(B,X,A);
    const Z=dimView([X,A,B,C,D].map(([x,y])=>[x,-y]),162,87),[O,P,Q,R,S]=Z;
    return [paint([P,R,O])+paint([Q,S,O],teal)+squareMark(P,R,O)+squareMark(Q,S,O)+ang(P,O,R,orange)+ang(S,O,Q,orange)+
      named(P,'A',-10,0)+named(Q,'B',4,-11)+named(R,'C',-9,9)+named(S,'D',9,6)+named(O,'X',-6,-13),
      '直角 C、D','∠CAX '+v+'°','对顶角 '+(90-v)+'°','∠DBX '+v+'°',
      '左三角形在 X 的锐角是 90°−'+v+'°＝'+(90-v)+'°。对顶角相等，右三角形另一锐角是 '+v+'°。'];
  },'∠CAX＝37° 时，两个对顶角都为 53°，所以 ∠DBX 为 37°。','°','∠CAX');
  inspect('math.pass-a-midpoint-across-two-intersecting-segments-with-parallel-side-angles','用平行、对顶角和一对半段传递等长','P、X、Q 共线且 PX＝XQ。逐步找出能够夹住这两条边的两个角。',['平行','交点','夹边','结论'],k=>{
    const A=[43,36],P=[176,36],C=[193,120],Q=[60,120],X=centre;
    return [paint([A,P,X])+paint([C,Q,X],teal)+named(A,'A',-10,-5)+named(P,'P',10,-6)+named(C,'C',11,5)+named(Q,'Q',-12,6)+named(X,'X',16,0)+
      ang(A,P,X,orange,22)+ang(C,Q,X,orange,22)+(k?ang(A,X,P,teal)+ang(C,X,Q,teal):'')+
      (k>1?tick(P,X,2)+tick(X,Q,2):'')+(k===3?trace(A,X,orange,3)+trace(X,C,orange,3):''),
      'AP∥CQ','P、Q 内错角',k?'X 处对顶角':'',k===3?'AX＝XC':k>1?'PX＝XQ':'',
      ['平行线被 PQ 截得 ∠APX＝∠CQX。','相交给出对顶角 ∠AXP＝∠CXQ。','PX＝XQ 正好是两对角之间的夹边。','由角边角判 △APX≌△CQX，对应边 AX＝XC。'][k]];
  },'PX＝XQ 本身不能推出另一条线段也被平分，还要用到平行关系和对顶角。');


  const triangleWheel=(n,step=60)=>r(n,j=>polygon([centre,orb(-90+j*step,53),orb(-90+(j+1)*step,53)],tints[j],ink,1.7));
  move('math.screen-a-single-regular-polygon-tile-by-its-vertex-angle-and-covering-pattern','围住一个公共顶点','让正三角形依次边对边靠拢。看中心还空着多大的角。',4,1,6,1,v=>{
    return [triangleWheel(v)+mark(centre)+(v===6?'':arc(-90+v*60,270,orange,18)),
      '每片 60°','已围 '+60*v+'°','剩 '+(360-60*v)+'°',v===6?'刚好铺满':'继续添片',
      '同一个顶点周围共 '+v+' 个 60° 角，已经占去 '+60*v+'°。'+(v===6?'没有重叠或空隙。':'还差 '+(6-v)+' 片。')];
  },'一周 360°，每片提供 60°，正好要 6 块。','块','已放正三角形');
  move('math.verify-mixed-polygon-tile-junctions-before-claiming-a-global-tiling','三只三角形和两只正方形共用一点','先拼三只正三角形，再放正方形。每块都把一个角放在中心。',5,1,5,1,v=>{
    const n=Math.min(3,v),m=v-n,a=n*60+m*90;
    const pieces=r(n,i=>polygon([centre,orb(180+i*60,37),orb(240+i*60,37)],tints[i],ink,1.5))+
      r(m,i=>polygon(boxPoints(118-37*i,78,37,37),tints[i+3],ink,1.5));
    return [pieces+mark(centre)+(a===360?'':arc(180+a,540,orange,20)),
      '同一接点',n+' × 60°',m+' × 90°','合计 '+a+'°',
      '正三角形贡献 '+60*n+'°，正方形贡献 '+90*m+'°。这个接点周围合起来是 '+a+'°。'];
  },'三只 60° 角和两只 90° 角合计 360°，把这个接点周围填满。','块','已拼数量');
  move('math.bnu-eight-lower-mosaic','在密铺里寻找一个完整顶点','加上相邻正三角形，让中心点周围的 60° 角拼成一周。',3,1,6,1,v=>{
    const R=35,X=i=>orb(i*60,R),Q=i=>addV(X(i),sub(X(i+1),centre));
    return [r(6,j=>polygon([X(j),X(j+1),Q(j)],ice,smoke,1))+
      r(v,j=>polygon([centre,X(j),X(j+1)],tints[j],ink,1.5)+ang(X(j),centre,X(j+1),shades[j],15))+
      mark(centre),'每角 60°',v+' 个角','已合 '+v*60+'°',v===6?'完整一周':'还差 '+(360-v*60)+'°',
      '只数和中心直接相接的角。'+v+'×60°＝'+60*v+'°，'+(v===6?'正好满一周。':'尚未铺满。')];
  },'一个内部公共顶点要被围满 360°，所以需要 360÷60＝6 个 60° 的角。','个','中心角数');
  move('math.bnu-eight-lower-bird','把四个小格移到对边','拖动金点，将 2×2 的小块从左边移到右边。移动途中仅演示位置，不粘贴。',0,0,6,1,v=>{
    const x=42,y=33,s=15;
    return [grid(x,y,s,6,6,(a,z,j)=>j%6<2&&j>=12&&j<24?'':sq(a,z,s,mint,teal,.9))+
      trackOutline(x,y,s)+grid(x+v*s,y+2*s,s,2,2,(a,z)=>sq(a,z,s,warm,ochre,.9))+sliderPoint([x+(v+1)*s,78],s),
      '原面积 36','保留 32','移块 4',v===6?'新面积 36':v?'移块途中':'从这里移',
      v===6?'在右边重新接上 4 个小格，和剩下部分没有重叠，总面积仍为 36 平方厘米。':v?'移动途中纸片在上层。把它移到虚线框内再合计面积。':'原方砖为 6×6，橙色四格是将要移走的部分。'];
  },'移去再添回同一块，36−4＋4＝36 平方厘米。','格','向右移动');
  const trackOutline=(x,y,s)=>dottedPath(boxPoints(x+6*s,y+2*s,2*s,2*s),ochre);
  move('math.compare-two-grid-routes-by-counting-horizontal-and-vertical-steps','转弯多就会走得更远吗','甲先往右走 4 格再上 3 格。移动乙的横段，改变先往上走的步数。',1,0,3,1,v=>{
    const {grid,map,s}=axes(-1,5,-.6,3.6,false),A=map([0,0]),B=map([4,3]),M=map([0,v]),N=map([4,v]);
    return [grid+wire([A,map([4,0]),B],blue,4.8)+wire([A,M,N,B],orange,2.9,'6 3')+mark(A)+mark(B)+
      pointer(mix(M,N),s),'相同起终点','甲 4＋3','乙 '+v+'＋4＋'+(3-v),'都是 7 格',
      '乙先上 '+v+' 格，向右 4 格，再上 '+(3-v)+' 格。向右和向上的总步数没有变化，仍是 7 格。'];
  },'原题乙走 1＋4＋2＝7 格，与甲的 4＋3 相等。','格','乙先上');
  inspect('math.grid-route-length-versus-net-displacement','机器人往回一步怎样记','按东、西、北三个动作逐步画路线，分别累计走过的格数和当前位置。',['向东 3','向西 1','向北 2'],k=>{
    const {g,map}=axes(-1,4,-.6,3),P=[[0,0],[3,0],[2,0],[2,2]],Q=P.map(map),[x,y]=P[k+1];
    return [g+arrow(Q[0],Q[1],blue)+(k?arrow(Q[1],Q[2],orange):'')+(k===2?arrow(Q[2],Q[3],teal):'')+
      mark(Q[0])+bead(...Q[k+1],5.2),'向东为右','向北为上','位置 ('+x+','+y+')','路程 '+[3,4,6][k]+' 格',
      ['向东 3 格，横坐标变为 3，路程为 3。','向西退回一格，横坐标减 1，路程仍增加 1。','再向北 2 格，横坐标保持 2、纵坐标变为 2。'][k]];
  },'路程是 3＋1＋2＝6 格，终点是 (2,2)。');
  move('math.check-every-segment-of-a-grid-route-against-an-obstacle','闭线段的端点也不能碰','从 (0,0) 到 (6,0)，上下拖动横段。红色障碍在 x＝3，包含上、下端点。',2,-2,3,1,v=>{
    const {grid,map,s}=axes(-1,7,-2.5,3.5,false),A=map([0,0]),B=map([6,0]),P=map([3,-1]),Q=map([3,2]),ok=v>2||v< -1;
    return [grid+wire([A,map([0,v]),map([6,v]),B],ok?teal:blue,2.7)+trace(P,Q,red,4)+mark(P,red,4)+mark(Q,red,4)+mark(A)+mark(B)+
      (ok?'':d(...map([3,v]),7,'none',red,2))+pointer(map([1,v]),s),
      '横段 y＝'+v,'障碍 −1 至 2',ok?'已经绕开':'碰到 (3,'+v+')',ok?'可走':'不可走',
      ok?'横段经过 (3,'+v+')，在障碍之外。':'横段经过 (3,'+v+')，'+(v===2||v===-1?'正好碰到端点。':'碰到障碍内部。')];
  },'选项只有 y＝3 绕开障碍。另向下走到 y＝−2 也能绕开，但未列在选项中。','','横段高度');
  move('math.monotone-staircase-segment-sums','九米向东，六米向南','改变阶梯段数，每段只向东或向南。网格每格代表 1 米。',3,1,3,1,v=>{
    const {grid,map}=axes(0,9,-6,0,false,1,[37,32,162,90]),A=map([0,0]),B=map([9,-6]);
    return [grid+r(v,i=>{
      const x=9*i/v,y= -6*i/v;return arrow(map([x,y]),map([x+9/v,y]),blue)+arrow(map([x+9/v,y]),map([x+9/v,y-6/v]),teal);
    })+named(A,'A',-12,0)+named(B,'B',13,1),
      '转弯 '+(2*v-1)+' 次','向东 9 m','向南 6 m','共 15 m',
      '分成 '+v+' 组，每组向东 '+9/v+' 米、向南 '+6/v+' 米。没有往回走，路程总是 9＋6＝15 米。'];
  },'三组阶梯有五次转弯，向东和向南的总量没有改变。','组','东南两步为一组');

  return labs;
})();
