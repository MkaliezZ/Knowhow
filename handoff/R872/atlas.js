// All source records are supplied explicitly by the individual activities.
// Keep measured values separate from inferred and unavailable values.
const atlas872Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('atlas-872-lab');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'atlas-872-'+id.slice(10),question,controls,check,(values,show)=>{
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

  const rad=Math.PI/180,sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad);
  const degrees=x=>x/rad;
  const addV=([x,y],[u,v])=>[x+u,y+v],sub=([x,y],[u,v])=>[x-u,y-v],times=([x,y],k)=>[x*k,y*k];
  const distance=(a,q=[0,0])=>Math.hypot(...sub(a,q)),mix=(a,q,f=.5)=>addV(a,times(sub(q,a),f));
  const polar=(P,h,a)=>addV(P,[h*cos(a),h*sin(a)]);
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
  const board=(header,a,b,c,art)=>frame(9,9,342,138)+art+
    bkg(231,16,114,124)+[header,a,b,c].map((s,i)=>txt(288,37+i*30,s??'',104,i===0?ink:i===1?blue:jade,i?14:15)).join('');
  const bkg=(x,y,w,h)=>b(x,y,w,h,'#f0f7f6',7);
  const number=(z,k=2)=>Math.abs(fmt(z,k)-z)<1e-8?''+fmt(z,k):'约 '+fmt(z,k);
  const regular=(n,o=[120,77],h=54,start=-90)=>Array.from({length:n},(_,i)=>polar(o,h,start+360*i/n));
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
  const ellipse=(x,y,u,v,col,stroke=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.7"/>';
  const sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const pales=[mint,sky,warm,'#eedff8'];
  const sq=(x,y,s,fill=mint,c=ink,sw=.8)=>b(x,y,s,s,fill,0,c,sw);
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const boxPoints=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const arrowIcon=(P,c,a=0,s=1)=>at(...P,p('M-15-5H1V-11L16 0L1 11V5H-15Z',c,ink,1.3),s,a);
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');
  const dottedPath=(pts,col=muted)=>wire([...pts,pts[0]],col,1.6,'4 3');
  const pairResult=(heading,l1,l2,l3,svg,summary,why,footer='')=>[board(heading,l1,l2,l3,svg)+footer,summary,why];

  const shades=[blue,teal,ochre,violet,'#966565','#506789'],tints=[sky,mint,sun,'#eddff6','#efcdca','#d8e1f2'];
  const rangeN=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
  const maxOf=a=>Math.max(...a),minOf=a=>Math.min(...a),mean=a=>sum(a)/a.length;
  const cumulative=data=>data.map((_,i)=>fmt(sum(data.slice(0,i+1)),7));
  const pct=(x,n,k=1)=>number(100*x/n,k)+'%';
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
  const sayMap=s=>s.replace(/≌/g,'全等于').replace(/∽/g,'相似于').replace(/△/g,'三角符号').replace(/∠/g,'角').replace(/⊥/g,'垂直于').replace(/∥/g,'平行于').replace(/∶/g,'比').replace(/([A-Z])(?=[A-Z])/g,'$1 ').replace(/(\d+)\/(\d+)/g,'$2分之$1').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1')
    .replace(/(\d+):(\d{2})(?!\d)/g,'$1时$2分').replace(/([＋+×÷−＝≈＞＜])/g,
      c=>({'＋':'加','+':'加','×':'乘','÷':'除以','−':'减','＝':'等于','≈':'约等于','＞':'大于','＜':'小于'})[c])
    .replace(/cm³/g,'立方厘米').replace(/dm³/g,'立方分米').replace(/m³/g,'立方米').replace(/cm²/g,'平方厘米').replace(/dm²/g,'平方分米').replace(/(\d)²/g,'$1的平方').replace(/km\/h/g,'千米每小时').replace(/m\/s/g,'米每秒')
    .replace(/℃/g,'摄氏度').replace(/km/g,'千米').replace(/cm/g,'厘米').replace(/m²/g,'平方米').replace(/°/g,'度');
  const withPlayback=(entry,first)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.atlas-872-lab'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
      const toolbar=document.createElement('div'),status=document.createElement('span'),stepper=tools.querySelector('.project-row');
      const slider=stepper.querySelector('input'),choices=stepper.querySelectorAll('.project-choices button');
      toolbar.className='k-actions';
      if(slider&&stage.querySelector('[data-angle]'))bindAngle(stage,slider,first);
      if(slider&&stage.querySelector('[data-waypoints]'))followRoute(stage,slider,first);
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
          const msg=new window.SpeechSynthesisUtterance(sayMap(entry.title+'。'+result.textContent));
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
  const rose='#ffdfd4',grey='#90a6af',chalk='#fffbf2';
  const move=(id,title,q,start,lo,hi,step,view,why,unit='秒',field='时间')=>movable(id,title,q,start,lo,hi,step,view,why,unit,field);
  const sliderPoint=(P,pixels,i=0,vertical=false)=>drag(i,d(...P,10,gold,ink,1.35)+at(...P,p('M-7 0L-2-4V4Z M7 0L2-4V4Z',ink),.86,vertical?90:0)+d(...P,19,'transparent'),pixels,vertical);
  const bgTrack=(x,y,w,h=8,c=smoke)=>b(x,y-h/2,w,h,c,h/2);
  const bus=(x,y,c=teal,facing=1,scale=1)=>{
    const car=b(-21,-20,42,20,c,4,ink,1)+b(-18,-17,21,8,sky,1)+b(7,-17,10,9,sky,1)+
      b(17,-7,4,4,gold,1)+r(2,i=>d(-13+26*i,1,4,ink)+d(-13+26*i,1,1.8,smoke));
    return at(x,y,'<g transform="scale('+facing+' 1)">'+car+'</g>',scale);
  };
  const road=(x,y,w,c=night)=>b(x-5,y-4,w+10,13,c,4)+l(x,y+6,x+w,y+6,'#f9f6eea6',1.5,'9 7');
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

  // Project a pointer onto the nearest leg rather than taking horizontal
  // distance. Each stop carries its own progress through the trip.
  const waypoints=(pts,values,art)=>'<g data-waypoints="'+pts.map((P,i)=>[...P,values[i]]).join(' ')+'">'+art+'</g>';
  const gripAt=P=>bead(...P,7.5)+d(...P,17,'transparent');
  const followRoute=(stage,slider,{min,max,step})=>{
    let active=null;
    const update=e=>{
      if(e.pointerId!==active?.id)return;
      const m=stage.querySelector('svg').getScreenCTM();
      if(!m)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
      let best=Infinity,next=slider.valueAsNumber;
      const pts=active.pts;
      for(let j=1;j<pts.length;j++){
        const [a,b,s]=pts[j-1],[u,w,t]=pts[j],dx=u-a,dy=w-b;
        const f=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)));
        const d=Math.hypot(a+f*dx-x,b+f*dy-y);
        if(d<best){best=d;next=s+(t-s)*f;}
      }
      const v=fmt(Math.max(min,Math.min(max,min+Math.round((next-min)/step)*step)),7);
      if(v!==slider.valueAsNumber){slider.value=String(v);slider.dispatchEvent(new Event('input',{bubbles:true}));}
    };
    stage.addEventListener('pointerdown',e=>{
      const hit=e.target.closest('[data-waypoints]');
      if(!hit||e.button!==0||!e.isPrimary||active)return;
      active={id:e.pointerId,pts:hit.dataset.waypoints.split(' ').map(p=>p.split(',').map(Number))};
      stage.setPointerCapture(e.pointerId);e.preventDefault();
    });
    stage.addEventListener('pointermove',update);
    for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,e=>{if(active?.id===e.pointerId)active=null;});
  };


  // All unscaled plans are schematics. For diagrams with data, preserve the
  // original denominators, units and measurement limits at each cursor stop.
  const water='#89c8df',river='#277bac',rock='#b9a187',sand='#f4dcab',ochreLight='#e9bd83',leaf='#62a772',deep='#215678';
  const plate=(color=ice)=>b(18,18,202,120,color,8);
  const house=(x,y,c=orange,s=1)=>at(x,y,b(-9,-10,18,11,chalk,1,ink,.9)+p('M-12-10L0-18L12-10Z',c,ink,1)+
    b(-6,-8,5,5,water,1)+b(2,-7,4,8,ink,0),s);
  const pin=(P,c=orange,n=1)=>at(...P,p('M0 0Q-10-12-10-18A10 10 0 1 1 10-18Q10-12 0 0Z',c,paper,1.8)+d(0,-18,4,paper),n);
  const flag=(P,c=orange,s=1)=>at(...P,l(0,0,0,-25,ink,1.7)+p('M1-25L17-21L1-15Z',c),s);
  const peak=(x,y,h,col=rock)=>at(x,y,p('M-23 0L0-26L20 0Z',col)+p('M0-26L20 0H5L-2-13Z','#53432340')+
    p('M-9-16L0-26L9-14L3-16L0-13L-3-17Z',chalk),h/26);
  const swell=(x,y,n,c=paper)=>r(n,i=>p('M'+(x+15*i)+' '+y+'q3.75-4 7.5 0t7.5 0','none',c,1.35));
  const cloud=(x,y,s=1)=>at(x,y,p('M-15 0a6 6 0 1 1 0-12a9 9 0 0 1 17-3a7 7 0 0 1 11 3a6 6 0 1 1 0 12Z',paper),s);
  const pine=(x,y,h=23,c=jade)=>at(x,y,l(0,-4,0,0,rock,3)+p('M-9-3L-5-10H-8L0-26L8-10H5L9-3Z',c),h/26);
  const drop=(P,c=blue,s=1)=>at(...P,p('M0-12Q-13 4 0 8Q13 4 0-12Z',c)+d(-2,1,1.5,paper),s);
  const rain=(x,y,n)=>r(n,j=>l(x+j*8,y,x+j*8-3,y+8,river,1.6))+cloud(x+(n-1)*4,y-3,.7);
  const pick=(index,active,value,P,art='',radius=13)=>{
    const selected=active===value;
    return tap(index,value,(selected?d(...P,radius+2,'#ffd54899',ochre,1.6):'')+art+d(...P,radius+7,'transparent'));
  };
  const field=(x,y,w,h,c=mint,stroke=leaf)=>b(x,y,w,h,c,3,stroke,.8)+r(4,i=>l(x+4,y+(i+1)*h/5,x+w-4,y+(i+1)*h/5,stroke,1.1));
  const trail=(points,c=ochre,width=3)=>wire(points,paper,width+2.2)+wire(points,c,width);
  const runway=(x,y,s=1)=>at(x,y,b(-19,-19,38,38,night,6)+p('M-2-12Q0-20 2-12L3-5L14 1V5L3 2L2 10L6 13V15L0 13L-6 15V13L-2 10L-3 2L-14 5V1L-3-5Z',paper),s);
  const delta=(v,up='增加',down='减少',equal='不变')=>v===0?equal:(v>0?up:down)+number(Math.abs(v));
  const changeUnit=(v,u,up,down)=>delta(v,up,down)+(v===0?'':u);
  const pointTag=(x,y,s,c=ink,w=53)=>b(x-w/2,y-10,w,20,paper,5)+txt(x,y+4,s,w-4,c,13);
  const lineBar=(x,y,w,val,max,color=jade,h=13)=>bgTrack(x,y,w,h,ice)+b(x,y-h/2,Math.max(0,w*val/max),h,color,3);
  const unitRow=(base,y,x,w,label,value,max,c=jade,suffix='')=>txt(x-base/2,y+5,label,base-4,ink,13)+
    lineBar(x,y,w,value,max,c)+txt(x+w+23,y+5,number(value,2)+suffix,43,c,13);
  const flatProfile=(pts,bottom,soil=sand,rim=ochre)=>polygon([...pts,[pts.at(-1)[0],bottom],[pts[0][0],bottom]],soil,'none',0)+wire(pts,rim,2.5);
  const sample=(a,i)=>a[Math.floor(i)]+(i%1)*((a[Math.ceil(i)]??a.at(-1))-a[Math.floor(i)]);
  const formatTime=n=>Math.floor(n/60)+'时'+(n%60?String(n%60).padStart(2,'0')+'分':'');
  const key=(x,y,s,c,w=70)=>d(x-w/2+5,y-4,4,c)+txt(x+6,y,s,w-11,ink,12);
  const months=rangeN(12,1).map(n=>n%2?n:'');
  const ref=(x,y,s,w=110)=>txt(x,y,s,w,jade,12);

  add('geography.alishan-belts','沿阿里山收集三张观察卡','在图中拖动登山者，配对同一站的气温和植被。温度和树形均为课堂模拟，不代表当地实测或固定分带。',[R('上山进度',0,100,0,'%',5),C('查看记录',['沿途观察','并排比对'])],(v,k)=>{
    const stations=['山脚','山腰','山顶'],temp=[24,18,12],leafType=['阔叶较多','针阔混合','针叶较多'];
    const ridge=[118,113,115,103,92,86,85,73,65,59,61,54,48,42,31,28];
    const n=Math.round(v/50),z=v/100*(ridge.length-1),x=36+1.81*v,y=sample(ridge,z);
    const skyArt=b(17,17,220,120,'#dceff5',7)+d(59,43,14,gold)+cloud(117,31,.75)+cloud(93,53,.6)+
      p('M17 81L58 57L73 74L105 63L142 76L176 49L196 63L237 46V137H17Z','#a5cfc5')+
      p('M17 103L45 88L60 90L86 72L113 90L156 73L195 86L237 61V137H17Z','#81b99c');
    const hills=flatProfile(ridge.map((h,i)=>[36+181*i/15,h]),137,'#92c588',jade)+
      p('M17 108L36 118V137H17Z','#92c588')+p('M217 28L237 53V137H217Z','#92c588')+
      p('M18 124L68 130L96 104L139 83L173 81L223 55L237 69V137H18Z','#70ad80')+
      p('M42 137L95 128L131 101L156 110L216 73L237 81V137Z','#458e73')+
      wire(ridge.map((h,i)=>[36+181*i/15,h+3]),chalk,4.4)+wire(ridge.map((h,i)=>[36+181*i/15,h+3]),ochre,1.5,'5 4')+
      r(7,i=>tree(27+10*i,112-i*3,.41+(i%2)*.11))+r(5,i=>i%2?tree(100+12*i,88-i*5,.5):pine(100+12*i,88-i*5,24))+
      r(5,i=>pine(160+13*i,57-i*5,19-i%2*4,i%2?night:jade));
    const spots=r(3,i=>{const q=[36+i*90.5,sample(ridge,i*7.5)+3];return pick(0,v,i*50,q,mark(q,orange,4),8)});
    const active=waypoints(ridge.map((h,i)=>[36+181*i/15,h+3]),ridge.map((_,i)=>100*i/15),person(x,Math.max(26,y-6),coral,.48)+gripAt([x,y+3]));
    const card=r(3,i=>tap(0,i*50,b(243,18+40*i,98,38,n===i?sun:ice,5,n===i?ochre:smoke,1)+
      txt(292,33+40*i,stations[i]+' · '+temp[i]+'℃',91,ink,13)+txt(292,49+40*i,leafType[i],88,jade,12)));
    const paired=plate()+r(3,i=>{const xx=54+i*65;return tap(0,i*50,tile(xx-29,110,58,24,stations[i],n===i?sun:mint)+
      b(xx-16,105-temp[i]*2,32,temp[i]*2,shades[i],3)+txt(xx,98-temp[i]*2,temp[i]+'℃',58,ink,13)+
      (i===2?pine(xx,39,19):tree(xx,40,.5))+(i===1?pine(xx+11,40,18):''))});
    return [frame(9,9,342,138)+(k?paired:skyArt+hills+spots+active)+card+rail(0,v,0,100),
      '离当前位置最近的记录为'+stations[n]+'，'+temp[n]+'℃，'+leafType[n]+'。'+(k?'同坡由低到高排列三张卡，观察降温时树形组合的变化。':'点右侧记录卡直接到站。途中只显示最近一站的记录。'),
      '先按山脚、山腰、山顶排序，再对照每个高度的温度与植被。题中只给出山顶较凉，不可把模拟温度当成原页观测值。'];
  });
  add('geography.asia-commentary-link','追踪一滴水到河口或内陆湖','沿河道拖动水滴，点选三条支路。高低位置用色带和山形表示，方向和河道均为概念示意。',[R('顺流进度',0,100,45,'%',5),C('河道',['向东入海','向南入海','内流河'])],(v,k)=>{
    const paths=[[[155,66],[172,56],[197,60],[211,55],[232,78],[247,73],[266,81],[296,69]],[[132,84],[140,94],[131,106],[146,119],[151,136]],[[121,66],[102,55],[85,68],[62,59],[50,71]]];
    const colors=[blue,blue,blue],path=paths[k],q=v/100*(path.length-1),P=[sample(path.map(t=>t[0]),q),sample(path.map(t=>t[1]),q)];
    const art=frame(9,9,342,138,water)+p('M16 16H269L278 30L263 55L287 66L273 78L256 84L247 105L213 102L187 119L161 105L151 130L114 103L93 107L65 94L15 114Z','#c3deac')+
      p('M36 43L69 26L144 32L184 26L236 46L224 71L192 87L153 98L86 84L44 96Z',sand)+
      p('M82 41L117 35L154 43L176 36L204 57L184 78L134 93L103 78L97 61Z',ochreLight)+
      p('M122 41L157 50L164 72L145 88L113 69Z',rock)+peak(134,70,25)+peak(154,68,18)+peak(117,70,18)+
      p('M36 61Q43 54 54 65T53 82Q33 86 36 61Z',water,blue,1.2)+swell(289,106,3)+swell(248,129,2)+
      txt(139,34,'中部高地',84,ink,13)+txt(45,100,'内陆湖',62,ink,13)+txt(311,95,'海洋',50,deep,14)+
      arrow([313,60],[313,33],night)+note(312,26,'北')+
      [0,1,2].sort((i,j)=>(i===k)-(j===k)).map(i=>tap(1,i,trail(paths[i],i===k?blue:river,i===k?4:1.8)+wire(paths[i],'transparent',16))).join('')+
      wire([...path.slice(0,Math.floor(q)+1),P],gold,3)+mark(P,ink,5)+waypoints(path,path.map((_,i)=>i*100/(path.length-1)),drop(P,coral,1.1)+d(...P,18,'transparent'))+
      rail(0,v,0,100);
    return [art,['东侧河道','南侧河道','西侧示意河道'][k]+'已追踪 '+v+'%，'+(k===2?'水最终汇入内陆湖。这是“所有河流都直接入海”的反例。':'它从中部高地向外围低处流动，最后进入海洋。'),
      '总体上，中部高、四周低的地势使许多大河由中部流向周边。存在内流河和局部起伏，因此不能说所有河流都直接入海。'];
  });
  add('geography.airport-reach-region','去机场，谁省下的时间更多','点选城市，拖黄点试算甲城新用时。图示为地面联络线，条形按分钟绘制。',[R('假设甲城新用时',25,90,45,'分钟',5),C('重点城市',['甲城','乙城'])],(v,k)=>{
    const city=['甲城','乙城'],old=[80,60],now=[v,40],save=old.map((x,i)=>x-now[i]);
    const g=plate(mint)+p('M18 50Q56 34 111 63T220 38V68Q183 92 111 76T18 76Z',water)+
      r(2,i=>{const yy=37+i*76;return tap(1,i,trail([[52,yy],[90,yy],[158,76],[190,76]],k===i?jade:muted,k===i?4:2)+
        house(36,yy+6,shades[i],.78)+pointTag(74,yy,city[i],ink,44)+pointTag(149,yy,now[i]+' 分',i===k?jade:ink,56))})+
      runway(195,76,.85)+r(2,i=>{const y=54+42*i;return l(28,y,28+old[i]*1.55,y,smoke,6)+l(28,y,28+now[i]*1.55,y,k===i?teal:blue,4)})+
      handle([28+v*1.55,54],1.55)+txt(88,80,'灰条为原用时',92,night,12);
    return pairResult(city[k]+'到机场','原 '+old[k]+' 分','现 '+now[k]+' 分',changeUnit(-save[k],' 分','多','省'),g,
      '甲城'+changeUnit(-save[0],'分钟','多用','节省')+'，乙城节省 20 分钟。'+(save[0]===20?'两城节省同样多。':(save[0]>20?'甲':'乙')+'城节省更多。')+'比较前后差额和比较当前用时是两个问题。',
      '原题甲城从 80 分钟降至 45 分钟，乙城从 60 分钟降至 40 分钟。甲省 35 分钟，乙省 20 分钟。评价机场区位要看多个城市的实际到达时间。',rail(0,v,25,90));
  });
  add('geography.annualize-northeast-population-changes-over-unequal-census-windows','人口变化要除以几年','拖动时间尺，保持起讫人数不变，检查相同增减量摊到不同年数后有何变化。',[R('假设间隔',5,20,10,'年'),C('记录',['黑龙江','甲增40万','乙增15万'])],(v,k)=>{
    const n=[-646,40,15][k],orig=[10,20,5][k],x=37+v*8.6,from=n<0?40:101,to=n<0?101:40;
    const g=plate()+wire([[37,30],[37,110],[214,110]],ink,1.4)+r(21,j=>l(37+j*8.6,110,37+j*8.6,110+(j%5?4:8),ink,1.1))+
      r(5,j=>txt(37+j*43,132,j*5,27,ink,12))+polygon([[37,from],[x,to],[x,from]],n<0?rose:mint,'none',0)+
      wire([[37,from],[x,to]],n<0?coral:jade,3)+dashed([x,to],[x,from],muted)+mark([37,from])+handle([x,to],8.6)+
      pointTag(121,n<0?30:98,'总变化 '+sign(n)+' 万人',n<0?coral:jade,125);
    return pairResult('年均增减',sign(n)+' ÷ '+v,sign(fmt(n/v,2)), '万人／年',g,
      (orig===v?'按原记录':'仅改变间隔的试算')+'，累积'+changeUnit(n,'万人')+'，每年平均'+(n>0?'增加':'减少')+number(Math.abs(n)/v)+' 万人。图中直线只连起讫点，中间各年未实测。',
      '黑龙江 2010 年 3831 万人，2020 年 3185 万人，十年平均每年减少 64.6 万人。另例甲 40÷20＝2，乙 15÷5＝3，乙年均增加更多。',rail(0,v,5,20));
  });

  const crossSea=(ratio=0,focus=-1)=>{
    let spans=b(19,19,200,111,sky,7)+cloud(71,44,.67)+cloud(170,54,.8)+d(132,34,11,gold)+
      b(19,88,200,44,water,4)+swell(41,119,3)+swell(132,124,5)+swell(108,103,2)+
      p('M19 75H51L63 104L39 98L19 110Z M219 74H186L168 104L200 99L219 103Z',leaf);
    for(const x of [82,157])spans+=p('M'+(x-5)+' 103l3-63h4l3 63Z',paper,deep,1)+
      r(4,j=>l(x,46+j*6,x-(32-j*7),80,blue,.85)+l(x,46+j*6,x+32-j*7,80,blue,.85));
    return spans+l(21,82,217,82,ink,6)+l(23,81,215,81,chalk,1.2,'5 4')+
      (focus<0?bus(42+154*ratio,78,coral,1,.72):'');
  };
  add('geography.bridge-time','桥上省时，接驳会抵去多少','切换两套课堂情境。拖黄点给接驳环节加时，观察省时何时被完全抵消。',[R('接驳额外用时',0,90,0,'分钟',5),C('情境',['120 到 45 分','跨海省 30 分'])],(v,k)=>{
    const gain=k?30:75,net=gain-v;
    return pairResult('全程变化','跨海 −'+gain+' 分','接驳 +'+v+' 分',net?changeUnit(-net,' 分','增加','节省'):'无变化',
      crossSea(.48)+lineBar(31,116,174,gain,90,teal,11)+l(31,116,31+174*v/90,116,orange,6)+sliderPoint([31+174*v/90,116],174/90),
      '青条为跨海节省的 '+gain+' 分钟，橙线为接驳增加的 '+v+' 分钟。其余环节相同时，全程'+changeUnit(-net,'分钟','增加','节省')+'。',
      '两小时＝120 分钟，第一例 120−45＝75 分钟。另一例过海少 30 分钟、接驳多 10 分钟，同起讫点全程省 20 分钟。',rail(0,v,0,90));
  });
  add('geography.compare-total-crossing-and-nested-bridge-and-tunnel-lengths','桥隧长度，只加同一层的分段','按图 10.22 的分层思路读虚构通道。点选整段、主段或部件，蓝色显出范围。长度按比例，连接线合并置右。',[C('层级',['全程','主段','桥段','隧道']),C('路线',['全长50千米','全长46千米'])],(v,k)=>{
    const [len,bridge,tunnel]=k?[46,18,6]:[50,23,7],main=bridge+tunnel,tail=len-main;
    const total=[len,main,bridge,tunnel],left=[0,0,0,bridge],names=['全程','主段','桥段','隧道'],s=308/len;
    const y=[34,74,114],w=total[v]*s;
    const g=frame(9,9,342,138)+b(26+left[v]*s,17,w,117,sky,5)+r(4,i=>{
      const x=26+left[i]*s,t=y[Math.min(i,2)],ww=total[i]*s;
      return tap(0,i,b(x,t-14,ww,28,v===i?blue:pales[i],4,paper,1.3)+txt(x+ww/2,t+5,names[i]+' '+total[i],ww-4,v===i?paper:ink,14));
    })+r(2,i=>tile(26+main*s,60+i*40,tail*s,28,'连接线 '+tail,ice,ink,13))+
      l(26+main*s,49,26+main*s,136,ochre,1,'3 3')+rows(names,v);
    return [g,names[v]+'长 '+total[v]+' 千米。'+bridge+'＋'+tunnel+'＝'+main+' 千米，主段已经计入全程。两端连接线合计 '+len+'−'+main+'＝'+tail+' 千米。',
      '第一例全程 50 减主段 30，主段以外共 20 千米。另一例先合并 18 千米桥段和 6 千米隧道，连接线为 46−24＝22 千米。模拟数字不是实际桥长。'];
  });
  add('geography.city-services-coverage','谁走得到新增的公园和图书馆','在示意街区点选住宅和设施，拖动步行时间上限。每一段路走 5 分钟，绿点表示可达。',[R('时间上限',5,30,15,'分钟',5),C('住宅',['西郊','中心','东郊']),C('新增设施',['社区公园','中心图书馆'])],(limit,i,k)=>{
    const start=[0,3,6][i],end=k?3:1,dist=x=>5*(1+Math.abs(end-x)),count=[0,3,6].filter(x=>dist(x)<=limit).length;
    const X=i=>31+i*29;
    const g=plate(fog)+grid(20,23,29,7,3,(x,y)=>b(x,y,24,22,'#cbded8',3))+
      l(31,78,205,78,paper,8)+l(X(end),40,X(end),78,paper,8)+l(31,78,205,78,smoke,2)+
      trail([[X(start),78],[X(end),78],[X(end),40]],dist(start)<=limit?jade:coral,3)+
      r(7,n=>mark([X(n),78],dist(n)<=limit?jade:grey,4))+r(3,n=>{
        const x=X(n*3);
        return pick(1,i,n,[x,97],house(x,103,dist(n*3)<=limit?teal:grey,.9),12)+txt(x,127,dist(n*3)+'分',47,ink,13);
      })+(k?r(5,j=>house(89+15*j,42,ochre,.65))+pointTag(119,59,'5 座馆',ink,51):tree(60,45,.64)+pointTag(111,39,'公园',jade,50));
    return pairResult(['西郊','中心','东郊'][i]+'出发','步行 '+dist(start)+' 分',dist(start)<=limit?'时间内可达':'超出时间','可达 '+count+' / 3 处',g,
      '按路口计时，模拟三处住宅中有 '+count+' 处到设施不超过 '+limit+' 分钟。'+(k?'五馆共用一个中心入口，远郊到入口仍要 20 分钟。':'住宅位置不同，即使是同一公园，步行时间也不同。'),
      '学校、图书馆、公园的数量描述供给。评价居民可达性还需从各住宅区到达的实际时间，全市多五座图书馆不保证远郊都更快。',rail(0,limit,5,30));
  });
  add('geography.desert-road-detour','固定两座镇，再比较公路里程','拖动行驶里程，看看同样走 300 千米时两辆车分别在哪里。线形仅示意，按标注里程进行比较。',[R('行驶里程',0,450,300,'千米',15)],v=>{
    const path=[[32,108],[48,54],[90,30],[152,39],[190,72],[209,108]],u=v/90;
    const old=[sample(path.map(x=>x[0]),u),sample(path.map(x=>x[1]),u)],straight=[32+Math.min(v,300)*177/300,108];
    const g=plate(sand)+r(4,i=>p('M'+(48+31*i)+' '+(74+i%2*13)+'q18-20 39 0Z',ochreLight))+
      r(3,i=>peak(72+i*22,44,22))+trail(path,ochre)+trail([[32,108],[209,108]],jade)+
      wire([...path.slice(0,Math.floor(u)+1),old],coral,4)+seg([32,108],straight,teal,5)+
      house(32,108,teal,.93)+house(209,108,teal,.93)+waypoints(path,path.map((_,i)=>90*i),pin(old,coral,.82)+d(...old,13,'transparent'))+
      waypoints([[32,108],[209,108]],[0,300],gripAt(straight))+txt(78,131,'旧路 450',83,ochre,12)+txt(172,131,'直达 300',80,jade,12);
    return pairResult('抵达前还差','绕行 '+(450-v)+' km','直达 '+Math.max(0,300-v)+' km','全长差 150 km',g,
      '旧路还剩 '+(450-v)+' 千米。新路'+(v>=300?'已到终点，车辆停在镇口。':'还剩 '+(300-v)+' 千米。')+'两镇之间路程缩短 150 千米。',
      '同一对起讫点、同一单位，450−300＝150 千米。用时还与车速、路况等有关，不能从里程直接得出节省的时间。',rail(0,v,0,450));
  });

  add('geography.compare-changes-from-their-own-starts-before-attributing-unequal-warming-to-light-angle','给两条温度计对齐起点','按第 94 页的读数方法，拖动乙组末值，切换原刻度与温升刻度，再检查时长。虚构数据仅供判读。',[R('乙末值',24,36,30,'℃'),C('刻度',['实际读数','只看温升']),C('时长',['相同','不同'])],(v,k,j)=>{
    const starts=[24,20],end=[32,v],s=k?4.6:4.2,Y=a=>116-(a-(k?0:18))*s;
    let g=plate()+r(2,i=>{
      const x=79+i*79,A=k?0:starts[i],B=k?end[i]-starts[i]:end[i];
      return b(x-10,32,20,87,paper,10,smoke,1.3)+r(10,n=>l(x-20,Y((k?0:18)+n*2),x-12,Y((k?0:18)+n*2),muted,1))+
        b(x-6,Y(B),12,Y(A)-Y(B),i?teal:orange,3)+d(x,Y(A),7,i?teal:orange)+
        txt(x-28,Y(A)+4,A,25,ink,12)+txt(x+22,Y(B)+4,B,24,ink,13)+(i?pointer([x,Y(B)],s):mark([x,Y(B)]))+
        note(x,134,i?'乙':'甲');
    });
    return pairResult(k?'比较温升':'观察终点','甲 +8℃','乙 +'+(v-20)+'℃',j?'时长不同':'时长相同',g,
      '甲从 24 到 32℃，乙从 20 到 '+v+'℃。甲温升 8℃ '+rel(8,v-20)+' 乙温升 '+(v-20)+'℃。'+(j?'时长也变了，不能只归因于角度。':'讨论照射角度还须其他条件一致。'),
      '甲末值较高，但温升 32−24＝8℃，小于乙的 30−20＝10℃。若观察时长不同，要补充同时长、其余条件相同的记录。',rail(0,v,24,36));
  });
  inspect('geography.compare-terrain-records-only-after-aligning-the-geometric-quantity','地形档案中的四种量','点地形或指标。海拔从海平面向上读，水深向下读，区域面积须另看平面图。剖面外形示意。',['峰高','均高','水深','面积'],v=>{
    const fields=['某峰','某高原','某海沟','某平原'],unit=['4200 米','3800 米','7600 米','6 万 km²'];
    const g=plate(sky)+b(19,69,200,68,water,4)+
      flatProfile([[18,61],[36,32],[49,47],[69,35],[101,36],[115,53],[135,62],[148,69],[165,82],[179,131],[195,92],[219,82]],137,sand)+
      l(18,69,219,69,blue,1.5,'4 3')+txt(184,46,'海平面',62,blue,12)+
      r(3,i=>{const x=[36,86,179][i],y=[32,35,131][i];return pick(0,v,i,[x,y],arrow([x,69],[x,y],i===v?coral:ink),7)})+
      tap(0,3,field(40,86,79,41,v===3?sun:mint)+pointTag(79,107,'平原俯视',ink,66));
    return [g,fields[v],unit[v],['点海拔','平均海拔','向下距离','平面范围'][v],v===2?'可比水深':'另找水深',fields[v]+'档案记录 '+unit[v]+'。'+['峰顶标高是单点高度。','高原均高概括整个区域，不能用单峰代替。','与另一海沟比较水深，要采用同样的参照面。','面积用平方千米，不能和高度比较。'][v]];
  },'对比水深要选海沟水深 7600 米。高原的平均海拔和面积分列两个指标，各自与同量资料对比。',2);
  add('geography.compare-water-use-before-and-after-a-plan-on-the-same-billing-basis','把两张水单都换算到一天','按家庭人数不变的设定，拖动后期计费天数，看看总用量更少能否保证日均用量也更少。',[R('后期计费',10,30,20,'天'),R('后期总量',6,12,8,'立方米')],(v,z)=>{
    const avg=z*1000/v;
    const g=plate()+r(2,i=>{
      const n=i?v:30,x=29+i*98;
      return b(x,26,84,103,paper,6)+tile(x,26,84,23,(i?'后 ':'前 ')+n+' 天',i?mint:sky)+
        grid(x+6,53,12,6,5,(x,y,k)=>b(x,y,10,10,k<n?(i?teal:blue):fog,2))+txt(x+42,125,(i?z:15)+' m³',65,ink,13);
    })+lineBar(29,136,84,500,1200,blue,5)+lineBar(127,136,84,avg,1200,teal,5);
    return pairResult('升／天','前 500','后 '+number(avg),avg<500?'日均更少':avg===500?'日均相同':'日均更多',g,
      '每格一天，下方小条比较日均用量。后期 '+z+' × 1000 ÷ '+v+' ＝ '+number(avg)+' 升／天，日均'+changeUnit(avg-500,'升')+'。只看费用还需核对水价和收费项目。',
      '15 立方米用 30 天，日均 500 升。8 立方米用 20 天，日均 400 升，每日少 100 升。天气等因素也可能有影响，家庭实测应先征得同意。',rail(0,v,10,30));
  });
  const rice=(x,y,s=1)=>at(x,y,p('M0 9Q5-3-4-11M0 8L-7 0M1 3L7-4','none',jade,2)+r(4,j=>d(-6+2*j,-9+j*2,2.4,gold,ochre,.7)),s);
  const flower=(x,y,s=1)=>at(x,y,r(6,i=>d(...polar([0,0],5.5,i*60),3.6,'#ed998c',coral,.8))+d(0,0,3.5,gold,ochre,1),s);
  inspect('geography.crop-legend','从“海上米仓”找到作物','点图例，沿台湾岛物产图的读图思路查找同类符号。甲乙是虚拟练习地块，位置与数量均为示意。',['水稻','甘蔗','花卉'],v=>{
    const cane=(x,y)=>at(x,y,p('M-3 10L-6-8M2 8L4-10','none',jade,4)+r(3,i=>l(-7,-6+i*6,6,-8+i*6,ochreLight,1.7)));
    const fields=[[0,2,1],[0,0,2]];
    const g=plate(water)+swell(86,31,3)+swell(155,126,3)+r(2,i=>{const x=30+91*i,y=47-i*11;
      return b(x,y,81,76,mint,11,paper,2)+txt(x+40,y+19,i?'乙':'甲',60)+
        r(3,j=>{const z=fields[i][j],X=x+17+j*23,Y=y+43+j%2*13;return pick(0,v,z,[X,Y],[rice,cane,flower][z](X,Y),9)});
    });
    return [g,['水稻','甘蔗','花卉'][v],'甲地出现',v===1?'乙未标出':'乙地出现','年产量未知',
      ['水稻加工成大米。图中稻作符号出现次数不同，不能据此排产量。','甘蔗符号只在甲地标出，不能拿来说明大米产地。','两地都有花卉标记，比较产量要查同一年、同一单位的统计。'][v]];
  },'“海上米仓”对应水稻。分布符号标注产地，同一种花卉两地都出现时应另找年产量资料。');
  const estuary=(angle=0)=>at(119,78,b(-99,-59,198,118,water,10)+
    p('M-99-59H99V3L69-6L48 6L27-8L16 23L2-4L-18 16L-42 2L-68 16L-99 8Z','#acce99')+
    p('M-34-11L6-23L31-13L19 10L1-2L-16 11L-40 1Z','#d5e8a6')+
    p('M-91-46Q-83-11-63-21T-21-20L1-17L8 2L14 16M-54-48L-37-21M-5-50L1-17L-21 10M87-37L40-26L1-17L23-2','none',river,4)+
    p('M19 20l8-5 9 6-6 6Z M-50 25l16-9 3 7-10 7Z','#93bc86')+swell(-75,38,2)+swell(42,41,2),1,angle);
  inspect('geography.delta-mouth','从珠江下游找到三角洲','点三个位置，按河道走向从陆地找到海域。用示意图判断相邻关系，不据此量距。',['珠江下游','河口平原','南海'],v=>{
    const spots=[[58,57],[119,62],[133,110]];
    const g=estuary()+arrow([45,53],[67,58],blue)+arrow([101,61],[121,65],blue)+
      r(3,i=>pick(0,v,i,spots[i],mark(spots[i],i===v?coral:ink,4),9))+
      pointTag(68,34,'下游',jade,45)+pointTag(162,35,'三角洲',jade,57)+pointTag(133,128,'南海',blue,50);
    return [g,['珠江下游','河口附近','南海'][v],['顺流而下','水道分汊','邻近海域'][v],v===2?'海陆位置':'河流位置','南部沿海',
      ['从下游向河口找，不能反向追到源头。','下游各水道汇向海域。河口附近的三角洲是定位目标。','濒临南海说明陆地与海洋的位置关系。联系航线还要另查航运资料。'][v]];
  },'顺着珠江下游到入海口附近找三角洲，濒临南海说明海陆位置。');


  add('geography.ecosystem-indicator-bases','两个绿色百分数，各除以什么','点选模拟样方的统计范围。每格面积相同，草原小格只表示被植被覆盖的部分，实际综合盖度须按指标定义调查。',[C('范围',['全域','草地样方','河岸照片']),R('样方覆盖格',5,15,12,'格')],(v,n)=>{
    const cells=grid(28,27,23,8,4,(x,y,j)=>{
      const grass=j%8>=4,ix=Math.floor(j/8)*4+j%8-4;
      const base=sq(x,y,22,grass?ix<n?'#cde8a3':sand:j%8<2?mint:ice,paper,.5);
      return tap(0,grass?1:0,base+(grass?(ix<n?at(x+12,y+17,p('M-7-8L0 0V-12M0 0L8-8','none',jade,2)):''):j%8<2?pine(x+11,y+20,18):''));
    });
    const g=v<2?plate()+cells+b(27+v*92,26,185-v*92,93,'none',2,ochre,2.3)+ref(118,134,v?'右侧草地共16格':'全域共32格'):
      plate(sky)+p('M18 84L220 60V137H18Z',mint)+p('M18 94L220 73V137H18Z',water)+r(6,j=>tree(36+30*j,89-j*3,.68))+swell(37,121,8);
    return pairResult(['森林覆盖率','草地覆盖示意','河岸绿化'][v],['森林 8 格','覆盖 '+n+' 格','可见树木'][v],['8 ÷ 32',n+' ÷ 16','水质如何'][v],['25%',pct(n,16,2),'需连续监测'][v],g,
      v===2?'一张照片只记录一个时间、一个视角。评价全年水质，需同河段连续的水质资料。':'全域森林占 8/32，草地样方覆盖 '+n+'/16。分母指向不同范围，不能把百分数相加当作综合覆盖率。',
      '先核对每个百分数相对的范围。河岸绿化可从可比照片中观察，全年水质还要连续测量。',rows(['全域','草地样方','河岸照片'],v));
  });
  add('geography.explain-seasonal-storage-and-release-in-the-liangzhu-water-system','追踪良渚山前水库的一场来水','依据第 67 页文字，拖动时段，比较入流与延后流出的峰值。以下只演示蓄放过程，并非图 3.13 或历史测量。',[R('等长时段',1,8,3,'段'),C('观察',['山前剖面','入出过程'])],(v,k)=>{
    const incoming=[1,4,10,6,2,1,0,0],outflow=[0,1,3,5,5,4,4,2],z=v-1;
    const volume=cumulative(incoming)[z]-cumulative(outflow)[z],incomingNow=incoming[z],out=outflow[z];
    const q=plot([incoming,outflow],rangeN(8,1),{cursor:z,live:z,max:10,cols:[blue,ochre]});
    const terrain=plate(sky)+peak(57,103,43)+peak(79,108,48,'#809d8d')+
      p('M18 63L51 80L77 71L89 101L141 105L159 119L220 119V137H18Z','#a6bd81')+
      b(88,103-volume*2.7,51,volume*2.7,river,0)+p('M133 63H140L150 115H132Z',rock,ink,1)+
      (incomingNow?wire([[44,69],[59,83],[76,79],[92,101-volume*2.7]],blue,.7+incomingNow*.55):'')+
      (out?wire([[142,103],[158,117],[193,119],[217,124]],ochre,1+out*.67):'')+
      (v<=4?rain(29,41,5):d(49,39,12,gold))+house(181,114,coral,.82)+house(199,112,ochre,.72)+
      pointTag(113,40,'蓄 '+volume+' 份',deep,64)+field(158,124,57,10)+txt(188,73,'古城',49,ink,13);
    return pairResult('第 '+v+' 时段','入 '+incomingNow+' 份','出 '+out+' 份','存 '+volume+' 份',k?q.g:terrain,
      '模拟等长时段，每份表示相同水量。蓝线为入流，棕线为出流。'+(out<incomingNow?'来水多于放水，储量增加。':out>incomingNow?'当前放水多于来水，使用前期蓄水。':'入出相等。')+'初始与最终库存均为零。',
      '山谷、低地滞蓄山洪，可削弱并推迟洪峰，枯水期按需放水。模拟中入流第 3 段最高 10 份，出流第 4、5 段最高 5 份，累计各 24 份。',rail(0,v,1,8));
  });
  add('geography.gded7-upper-curve','回到月份和温度轴找读数','拖动点位改查月份。切换两组资料，第一图只给出四月一个点，空位不连成曲线。',[R('月份',2,4,4,'月'),C('原题资料',['单点图','三个月'])],(m,k)=>{
    const a=k?[8,12,19]:[null,null,18],v=a[m-2],x=71+(m-2)*60,Y=n=>112-3.5*n;
    const g=plate()+r(5,i=>l(51,Y(i*5),210,Y(i*5),smoke,1)+txt(34,Y(i*5)+4,i*5,26,ink,12))+
      wire([[51,29],[51,112],[210,112]])+r(3,i=>txt(71+i*60,132,(i+2)+' 月',50,i+2===m?coral:ink,13))+
      (k?wire(a.map((n,i)=>[71+i*60,Y(n)]),teal,3):'')+a.map((n,i)=>n?tap(0,i+2,mark([71+i*60,Y(n)],blue,5)+d(71+i*60,Y(n),15,'transparent')):'').join('')+
      l(x,36,x,112,ochre,1.6,'4 3')+(v?l(51,Y(v),x,Y(v),ochre,1.5,'3 2'):'')+(v?sliderPoint([x,Y(v)],60):drag(0,pointTag(x,59,'缺测',ink,42),60));
    return pairResult(m+' 月均温',v?v+'℃':'缺资料',k&&m>2?'比上月升':'前月数值',k&&m>2?v-a[m-3]+'℃':'未提供',g,
      v?'沿横轴找到 '+m+' 月，再向左读纵轴为 '+v+'℃。'+(k?'两个相邻月的升幅要各用后值减前值。':'这张图没有给出前两个月的读数。'):'黄色游标只标月份，这个月没有给出均温，不能按 0℃ 补点。',
      '甲图四月平均 18℃。另一条曲线二、三、四月是 8、12、19℃，分别上升 4 和 7℃，后段升幅大 3℃。',rail(0,m,2,4));
  });
  move('geography.gded7-upper-density','同样六万人，平均铺开有多密','拖动区域东界，每列 100 平方千米，六组人口均匀铺开仅表示平均密度。',300,200,600,50,v=>{
    const w=180*v/600;
    const g=plate()+b(28,34,w,68,mint,2,jade,1.7)+r(Math.ceil(v/100)-1,j=>l(58+30*j,34,58+30*j,102,smoke,1.1,'4 3'))+
      r(6,i=>person(28+(i%3+.5)*w/3,65+32*Math.floor(i/3),blue,.56))+sliderPoint([28+w,68],.3)+txt(119,127,'每个图标代表 1 万人',179,ink,13);
    return [g,'平均密度','60000 ÷ '+v,number(60000/v),'人／平方千米',
      '总人口 6 万人，面积 '+v+' 平方千米。平均每平方千米 '+number(60000/v)+' 人。真实人口分布可疏可密。'];
  },'甲地 60000÷300＝200 人／平方千米。乙地 400 平方千米 × 150 人／平方千米＝60000 人，即 6 万人。','平方千米','总面积');
  const sphere=(O,h)=>disk(h,O,sky)+ellipse(...O,h*.65,h,'none',smoke)+
    r(5,j=>{const a=30*(j-2);return l(O[0]-h*cos(a),O[1]-h*sin(a),O[0]+h*cos(a),O[1]-h*sin(a),j===2?jade:smoke,j===2?1.6:1)})+
    seg(orb(-90,h,O),orb(90,h,O),blue,1.25);
  move('geography.gded7-upper-equator','跨过赤道，纬度怎样数','上下拖动橙点，沿同一条经线从北纬 14° 出发。图为正视图，角度按球心计算。',-9,-45,45,1,v=>{
    const P=[118,78-52*sin(v)],start=[118,78-52*sin(14)];
    const label=v?(Math.abs(v)+'°'+(v>0?'N':'S')):'赤道 0°';
    return [sphere(centre,52)+mark(orb(-90,52))+mark(orb(90,52))+txt(44,82,'0°',36,jade,12)+
      seg(start,P,orange,4)+l(118,start[1],62,start[1],blue,1.3,'3 3')+txt(50,start[1]-3,'14°N',50,blue,12)+
      l(...P,175,P[1],ochre,1.2,'3 3')+txt(198,P[1]+4,label,48,ochre,13)+pointer(P,.86),
      '到达纬线',label,v<0?'跨过赤道':'距起点','相隔 '+Math.abs(14-v)+'°',
      (v<0?'先走 14° 到赤道，再向南走 '+(-v)+'°。':'起点、终点在同侧或终点在赤道，取纬度差的绝对值。')+'共跨 '+Math.abs(14-v)+'°。'];
  },'北纬 14° 到赤道相隔 14°，再到南纬 9° 又走 9°，沿同一经线共跨 23°。','°','纬度，负值表示南纬');
  move('geography.gded7-upper-extent','同一张纸能装下多宽的地面','拖动比例尺，在同一中心比较两幅图。图宽都为 15 厘米，虚线框划出甲图范围。',8,2,10,1,v=>{
    const mini=(x,n)=>{
      const w=88*2/n,a=88/n;
      return b(x-44,32,88,83,mint,4)+r(2*n+1,i=>l(x-44+i*a/2,32,x-44+i*a/2,115,paper,1)+l(x-44,35+i*76/(2*n),x+44,35+i*76/(2*n),paper,1))+
        p('M'+(x-42)+' 42L'+(x+39)+' 109','none',water,4)+r(3,i=>house(x+(i-1)*w*.25,74+(i%2-.5)*w*.37,ochre,1.4/n))+
        dottedPath(boxPoints(x-w/2,73.5-41.5*2/n,w,83*2/n),ochre)+txt(x,131,(n===2&&x<119?'甲 ':'乙 ')+15*n+' km',85,ink,13);
    };
    return [mini(69,2)+mini(169,v),'乙图每厘米',v+' 千米','覆盖宽度','甲的 '+v/2+' 倍',
      '甲图每厘米 2 千米，覆盖 30 千米。乙图 15 × '+v+'＝'+15*v+' 千米。'+(v===2?'两幅图范围相同。':'甲图比例尺较大，适合表示街区细节。')];
  },'在等大图幅上，每厘米代表 2 千米的图比代表 8 千米的图比例尺大。乙横向覆盖 15 × 8＝120 千米。','千米','乙图每厘米代表');
  add('geography.gded7-upper-loss','在同样条件下读泥沙收集量','拖动草坡收集量，比较两组记录。切换降雨是否相同，观察能支持的结论如何变化。',[R('草坡泥沙',20,90,26,'克',2),C('降雨',['相同','不同'])],(v,k)=>{
    const g=plate(sky)+r(2,i=>{const x=26+i*97,n=i?v:80,h=n*.62;
      return rain(x+12,37,i&&k?2:4)+flatProfile([[x,57],[x+46,89],[x+56,99]],105,sand,i?jade:ochre)+
        (i?r(5,j=>pine(x+6+j*9,61+j*6,12)):'')+
        b(x+57,48,26,62,paper,3,muted,1.1)+b(x+59,108-h,22,h,ochreLight,1)+
        (i?pointer([x+70,108-h],.62):'')+txt(x+42,128,(i?'草坡 ':'裸坡 ')+n+' g',84,ink,13);
    });
    return pairResult('本次比较','坡度相同',k?'雨量不同':'雨量相同',changeUnit(v-80,' 克','多','少'),g,
      '草坡与裸坡相比，收集到的泥沙'+changeUnit(v-80,'克')+'。'+(k?'雨量不同，不能只归因于覆盖状况。':'只描述这次对照结果，不能推广为所有坡面固定的减沙量。'),
      '本次同坡度、同降雨下，草坡比裸坡少流失 80−26＝54 克。',rail(0,v,20,90));
  });

  add('geography.gded7-upper-migration','这座镇的人口从哪里增加','拖动迁出人数，观察城镇边界上的两股流。再改变镇内自然增加人数，看哪一项会变。',[R('迁出',10,1010,310,'人',50),R('模拟自然增加',0,300,100,'人',50)],(v,k)=>{
    const g=plate(mint)+ellipse(119,80,52,48,fog,teal)+r(4,i=>house(99+i%2*33,62+Math.floor(i/2)*23,shades[i],.9))+
      tree(88,98,.47)+person(119,89,ochre,.45)+pointTag(119,110,'自然 +'+k,ink,82)+
      trail([[28,64],[78,64]],jade,7)+arrowIcon([72,64],teal,0,.58)+
      trail([[154,83],[205,83]],orange,Math.max(1,v/120))+arrowIcon([202,83],orange,0,.58)+
      pointTag(52,39,'入 850',jade,63)+pointTag(183,57,'出 '+v,coral,65);
    return pairResult('当年人数','净迁移 '+sign(850-v),'自然 +'+k,'合计 '+sign(850-v+k),g,
      '跨镇界净迁移为 850−'+v+'＝'+(850-v)+' 人。镇内自然增加 '+k+' 人，若无其他调整，总人口'+changeUnit(850-v+k,'人')+'。',
      '迁入 850 人，迁出 310 人，迁移净增 540 人。外地迁来定居计为迁入，与出生、死亡造成的自然增减分开。',rail(0,v,10,1010));
  });
  add('geography.gded7-upper-seam','转动球体，找始终相连的两极','左右拖动金点，转动一条经线。切到赤道或纬线，比较它们与两个极点的关系。',[R('经线转角',-80,80,30,'°',5),C('强调',['经线','赤道','北纬30°'])],(v,k)=>{
    const pts=rangeN(37).map(j=>[118+50*sin(v)*cos(5*j-90),78+50*sin(5*j-90)]);
    const g=plate()+sphere(centre,50)+
      wire(pts,k===0?coral:muted,k===0?3:1.8)+
      l(68,78,168,78,k===1?coral:jade,k===1?3:1.7)+l(118-25*Math.sqrt(3),53,118+25*Math.sqrt(3),53,k===2?coral:smoke,k===2?3:1.3)+
      mark([118,28])+mark([118,128])+note(156,33,'北极')+note(156,133,'南极')+txt(42,83,'赤道',42,jade,12)+
      handle(pts[18],.64);
    return pairResult('正视球体',['经线','赤道','纬线圈'][k],k?'绕地轴一周':'连接两极',k?'与经线相交':'半个大圆',g,
      ['经线弯曲程度随转角变化，两个端点仍通过南、北极。','中缝作为赤道，从正面看投影成横线，实际是绕地球一周的大圆。','北纬 30° 的纬线圈平行于赤道，不经过极点。'][k],
      '球体中缝若表示赤道，地轴与球面相交的两端标南北极。画经线应画连接两极的半圆，不能用平行赤道的纬线圈代替。',rail(0,v,-80,80));
  });
  const durationBoard=(segments,names,limit,route,active=-1,a=340)=>{
    const total=sum(segments),s=184/a;
    return plate()+txt(118,35,route+' · 分钟',185,ink,13)+
      splitBar(26,45,total*s,22,segments,pales,segments.map(String),12)+
      r(segments.length,j=>{const x=26+s*sum(segments.slice(0,j)),w=s*segments[j];return j===active?b(x,45,w,22,'none',2,coral,1.8):''})+
      l(26+limit*s,41,26+limit*s,103,coral,1.5,'3 3')+lineBar(26,91,184,limit,a,teal,14)+
      txt(118,117,names.join('＋'),185,ink,12)+txt(118,134,'绿条 '+limit+' 分钟',180,jade,12);
  };
  move('geography.gded8-upper-air','飞机落地就到终点了吗','拖动落地后的乘车时长，观察空地联程条形什么时候与直达列车一样长。',35,0,70,5,v=>{
    const sum=225+v;
    return [durationBoard([45,60,120,v],['进机场','候机','飞行','乘车'],240,'航空全程',3,300),'全程比较',sum+' 分',formatTime(sum),sum===240?'与列车相同':'比列车'+changeUnit(sum-240,'分','多','少'),
      '45＋60＋120＋'+v+'＝'+sum+' 分钟。'+(sum===240?'和 4 小时列车一样久。':(sum>240?'直达列车':'航空联程')+'节省 '+Math.abs(sum-240)+' 分钟。')];
  },'航空全程 45＋60＋120＋35＝260 分钟，即 4 小时 20 分。直达列车用时 4 小时，节省 20 分钟。','分钟','落地后乘车');
  move('geography.xiang8-upper-air-timetable','当天送达先算门到门时间','拖动两端接驳合计用时，保留飞行两小时、候机一小时。找到与直达列车耗时相同的临界点。',120,0,180,15,v=>{
    const n=180+v;
    return [durationBoard([v,60,120],['接驳合计','候机','飞行'],240,'航空全程',0,360),'联程 '+formatTime(n),'列车 4 小时',n===240?'相同':(n<240?'航空快':'列车快'),Math.abs(n-240)+' 分钟',
      '航空全程 '+v+'＋60＋120＝'+n+' 分钟。'+(v===60?'两者一样快。':v<60?'接驳少于一小时，航空较快。':'接驳超过一小时，列车较快。')+'急件还需查当天班次和交接截止时间。'];
  },'远距离、轻小且有直飞航班，宜先查航空班次和接驳。此例 2＋1＋2＝5 小时，列车 4 小时少用 1 小时。','分钟','两端接驳');

  add('geography.verify-a-one-hour-service-area-with-route-and-transfer-time','一小时能到哪座城市','按第 125 页一小时生活圈的思路，拖动甲城换乘等候段。切换原班次记录与只有甲城时间的新资料。',[R('甲城等待',0,40,25,'分钟',5),C('资料',['两城均有时间','乙仅标距离'])],(v,k)=>{
    const A=v+40;
    const g=plate()+r(2,i=>{const y=43+50*i,T=i?54:A;
      return txt(32,y+7,i?'乙':'甲',21)+(i&&k?tile(48,y-8,104,24,'乙更近 · 耗时？',ice,ink,12):splitBar(48,y-8,T*2,24,i?[54]:[40,v],[sky,sun],i?['54 直达']:['40 乘车','']))+
        (i?'':sliderPoint([48+2*T,y+4],2))})+l(168,30,168,117,coral,1.7,'4 3')+txt(168,132,'60 分',63,coral,13);
    return pairResult('计入换乘','甲 '+A+' 分钟',k?'乙未给时间':'乙 54 分钟',k?(A<=60?'可计入甲':'甲超时'):A<=60?'两城均可达':'仅乙可达',g,
      '甲 40＋'+v+'＝'+A+' 分钟'+(A===60?'，恰好达到 60 分钟，仍应计入。':A<60?'，在一小时范围内。':'，超出一小时。')+(k?'新资料只知乙更近，尚不能判断其用时。':'乙直达用时 54 分钟。'),
      '原班次甲等候 25 分钟，共 65 分钟，只有乙可纳入。改为等候 20 分钟后甲正好 60 分钟。新资料只标乙更近，需补实际时耗。',rail(0,v,0,40));
  });
  add('geography.gded8-upper-bend','贴着河道走，再沿短线走','拖动已走里程，看两条路径的到达顺序。图按各段里程归一显示，曲线外形不作量距依据。',[R('进度按长路计',0,100,50,'%',5),C('资料',['河道与新线','三段与直距'])],(v,k)=>{
    const pts=[[32,76],[69,38],[122,115],[180,76]],segs=k?[8,9,7]:[25,25,25],long=sum(segs),short=k?18:40,x=long*v/100;
    const i=Math.min(2,cumulative(segs).filter(n=>n<=x).length),P=mix(pts[i],pts[i+1],(x-sum(segs.slice(0,i)))/segs[i]);
    const g=plate(mint)+trail(pts,river,8)+wire([...pts.slice(0,i+1),P],blue,3.3)+
      l(32,76,180,76,ochre,2,'4 4')+seg([32,76],mix(pts[0],pts[3],Math.min(1,x/short)),orange,4)+
      txt(34,103,'甲',23)+txt(199,81,'乙',23)+mark(pts[0])+mark(pts[3])+
      (k?pointTag(43,40,'8',blue,23)+pointTag(113,51,'9',blue,23)+pointTag(164,117,'7',blue,23):pointTag(149,31,'75 km',blue,63))+
      mark(mix(pts[0],pts[3],Math.min(1,x/short)),coral,5)+waypoints(pts,[0,...cumulative(segs).map(n=>100*n/long)],gripAt(P));
    return pairResult('剩余千米','河道 '+fmt(long-x), (k?'直距 ':'新线 ')+fmt(Math.max(0,short-x)),'全长差 '+(long-short),g,
      '蓝线已走 '+fmt(x)+' 千米，橙线'+(x>=short?'到达乙点。':'还剩 '+fmt(short-x)+' 千米。')+(k?'直线只给出两地距离，不一定通航。':'两线起点和终点相同。'),
      '第一例从 75 千米改为 40 千米，少走 35 千米。另一例航道 8＋9＋7＝24 千米，比直线 18 千米长 6 千米。',rail(0,v,0,100));
  });
  add('geography.gded8-upper-deep','把深度换成有符号的高度','上下拖动参考线。点资料切换近海观测和坐底记录，比较不同量程。第 10 档在深海表示 10000 米，在近海表示 500 米。',[R('参考线档位',0,20,10,'档'),C('量程',['深海','近海'])],(level,k)=>{
    const z=9000+level*100,h=k?800:10909,u=k?1000:12000,y=n=>36+92*n/u;
    const g=plate(sky)+b(19,36,200,101,'#86c1d3',3)+r(5,i=>b(19,36+i*20,200,20,'#1e5374'+['22','44','66','88','aa'][i],0))+
      l(18,36,220,36,blue,1.8)+swell(115,38,5)+r(5,i=>l(30,y(i*u/4),40,y(i*u/4),paper,1.5)+txt(63,y(i*u/4)+4,-i*u/4,48,paper,11))+
      dashed([85,y(k?(z-9000)/2:z)],[212,y(k?(z-9000)/2:z)],gold)+handle([195,y(k?(z-9000)/2:z)],k?92/2000:92/12000,0,true)+
      l(133,36,133,y(h),chalk,1,'4 3')+b(116,y(h)-7,35,13,gold,6,ink,1)+r(3,i=>d(125+i*8,y(h),2.5,deep))+txt(129,30,'海平面 0 米',125,ink,12);
    return pairResult('水深 '+h+' 米','海拔 −'+h+' 米','参考 '+(k?(z-9000)/2:z)+' 米',changeUnit(h-(k?(z-9000)/2:z),' 米','深','浅'),g,
      k?'海面以下 800 米，海拔写作 −800 米。与参考线相比，观测点'+changeUnit(h-(z-9000)/2,'米','更深','更浅')+'。':'与深度 '+z+' 米相比，坐底点'+changeUnit(h-z,'米','更深','更浅')+'。正水深越大，海拔越低。',
      '海面下 800 米记为 −800 米。坐底深度比 10000 米多 10909−10000＝909 米。',rail(0,level,0,20));
  });


  move('geography.gded8-upper-imports','来源有四地，就足够分散吗','进口固定 80 万吨。拖动甲地供应量，或点九成和均分按钮。其余三地在试算中均分余量。',20,4,80,4,n=>{
    const m=(80-n)/3,values=[n,m,m,m],maximum=Math.max(n,m);
    const g=pie(values,0,[84,78],52)+d(84,78,22,paper)+txt(84,83,pct(n,80),43,ink,13)+
      r(2,i=>tap(0,i?72:20,tile(144,79+i*30,74,26,i?'甲占九成':'四地均分',n===(i?72:20)?sun:ice)))+
      key(183,36,'甲地',blue,68)+txt(181,61,n+' 万吨',70,blue,13);
    return [g,'甲地份额',n+' ÷ 80',pct(n,80),'最大 '+pct(maximum,80),
      '甲地占 '+pct(n,80)+'。'+(n===72?'其余 10% 的分配原题未给，这里等分示意。':n===20?'四地各四分之一，最大单一来源份额最低。':n===80?'全部由一个来源提供。':'其余三地等分，最大单一来源占 '+pct(maximum,80)+'。')+'来源数量相同，也可能有不同集中程度。'];
  },'20÷80＝25%。一地供应九成意味着高度依赖该来源，四地各供 25% 较分散。','万吨','甲地供应量');
  move('geography.gded8-upper-mode','全程报价，接驳费算进来了吗','给同一票货拖动乙方案附加费用，判断何时应改变费用排序。',45,0,75,5,v=>{
    const n=150+v;
    const g=plate()+unitRow(29,44,49,117,'甲',180,225,blue)+
      splitBar(49,73,117*n/225,21,[150,v],[mint,sun],['150',''])+txt(34,87,'乙',24)+
      handle([49+117*n/225,84],117/225)+dashed([49+117*180/225,36],[49+117*180/225,99],ochre)+
      key(67,124,'基本费',teal,68)+key(163,124,'接驳费',gold,68);
    return [g,'全程报价','甲 180 元','乙 '+n+' 元',n===180?'同价':(n>180?'甲':'乙')+'低 '+Math.abs(n-180)+' 元',
      '乙全程 150＋'+v+'＝'+n+' 元。'+(n===180?'两方案同价。':(n>180?'甲':'乙')+'便宜 '+Math.abs(n-180)+' 元。')+'时效须另查班次、接驳和送达时间。'];
  },'乙 150＋45＝195 元，甲 180 元，甲便宜 15 元。轻小急件跨越远距离且机场接驳便利时，可优先核查航空时效。','元','乙接驳费');
  add('geography.gded8-upper-peak','用流量曲线找丰水期','点选原题两条模拟河流，拖动折线上的圆点，区分月流量峰值和两个月的比值。',[R('查看月份',6,9,8,'月'),C('模拟河流',['四个月','两个月'])],(v,k)=>{
    const a=k?[25,75]:[40,90,120,65],i=v-6,m=v,has=i<a.length;
    const pts=a.map((n,j)=>[64+j*47,112-n*.64]);
    const g=plate()+r(4,j=>l(51,112-j*25.6,213,112-j*25.6,smoke,1)+txt(33,116-j*25.6,j*40,28,ink,11)+txt(64+j*47,134,(j+6)+'月',38,ink,12))+
      wire([[51,28],[51,112],[213,112]],ink,1.5)+wire(pts,river,3)+pts.map(P=>mark(P,blue,4)).join('')+
      dashed([64+i*47,28],[64+i*47,112],ochre)+(has?sliderPoint(pts[i],47):drag(0,pointTag(64+i*47,82,'无值',ink,36),47));
    return pairResult(m+' 月流量',has?a[i]+' m³/s':'未提供',has?'是六月的':'不补作零',has?number(a[i]/a[0],3)+' 倍':'不连线',g,
      has?m+' 月为 '+a[i]+' 立方米／秒。'+(k?'七月与六月之比为 75÷25＝3。':'六月至九月以八月流量最大，资料不足以判断全年。'):'本例只给六、七月流量，不能由缺测推断河道干涸。',
      '第一组六月至九月为 40、90、120、65 立方米／秒，峰值在八月。第二组七月是六月的 3 倍。',rail(0,v,6,9));
  });
  add('geography.gded8-upper-poster','节水海报，每个水滴代表一次','拖动天数，点选单次用水或节水记录。日历按每天 3 次作图，两种原题记录分开核算。',[R('持续',1,7,5,'天'),C('任务',['18 升到12 升','每次省4 升'])],(v,k)=>{
    const per=k?4:6,all=per*v*3;
    const g=plate()+r(7,i=>{const x=35+27*i;return tap(0,i+1,tile(x-13,24,26,22,i+1,v>i?mint:fog)+r(3,j=>drop([x,64+j*26],v>i?(k?river:teal):smoke,.86)))});
    return pairResult('单次省 '+per+' 升','每天 3 次',v+' 天 '+v*3+' 次','共省 '+all+' 升',g,
      (k?'海报直接给出单次节约 4 升。':'单次 18−12＝6 升。若也按每天 3 次试算，')+per+' × 3 × '+v+'＝'+all+' 升。',
      '原题第一例单次节约 6 升。海报另一例单次节约 4 升，连续 5 天每天 3 次，节约 4×3×5＝60 升。',rail(0,v,1,7));
  });
  const sheep=(x,y,s=.8)=>at(x,y,l(-6,4,-6,10,ink,2)+l(3,4,3,10,ink,2)+r(4,j=>d(-6+j*4,0,5,paper))+ellipse(8,0,4,5,ink)+d(9,-1,1,paper),s);
  inspect('geography.gded8-upper-regions','麦穗集中处也能找到羊吗','在同一片模拟区域上叠读农业与天然草地。每个图标是样点，绿色块是天然草地范围。',['种植','畜牧','叠加'],v=>{
    const grain=[[47,64],[64,89],[97,87],[34,104],[51,121],[123,108]],herd=[[95,38],[121,63],[156,45],[183,78],[188,114],[91,117]];
    const g=plate(sand)+p('M18 77Q95 37 120 82T217 103','none',water,5)+
      (v===2?p('M78 21H211V95L164 101L137 70L105 75L82 49Z',grass,jade,1.6):'')+
      (v!==1?grain.map(P=>tap(0,0,rice(...P,.85))).join(''):'')+
      (v?herd.map(P=>tap(0,1,d(...P,10,'#bbb99c')+sheep(...P))).join(''):'')+
      arrow([202,55],[202,38],ink)+txt(202,30,'北',22,ink,12);
    return [g,['种植业','畜牧业','重叠检查'][v],['麦穗 6 处','牲畜 6 处','草地内 4 处'][v],['西南集中','需叠草地','草地外 2 处'][v],['还有别类吗','比对位置','不完全重合'][v],
      ['种植业点在西南相对集中，再看畜牧图层，检查是否只有种植业。','畜牧点说明分布，单层看不出与天然草地的重合程度。','六处畜牧点中，模拟草地范围内四处，外部两处。西南也有畜牧点。'][v]];
  },'成片麦穗符号反映主要种植业区，不能排除其他生产方式。检查畜牧业和天然草地是否一致，要叠读同一范围的两张分布图。');
  add('geography.gded8-upper-roadlength','盘山路上，量直线还是跟弯道','拖动路标沿三段公路行进，再查图上量距。路线弯曲只作示意，按各例给出的长度算。',[R('行程进度',0,100,60,'%',5),C('记录',['实地分段','图上量距'])],(v,k)=>{
    const pts=[[37,121],[196,98],[68,74],[151,36]],parts=k?[2,1.5,1.5]:[6,4,7],D=sum(parts),s=v*D/100;
    const j=Math.min(2,cumulative(parts).filter(n=>n<=s).length),P=mix(pts[j],pts[j+1],(s-sum(parts.slice(0,j)))/parts[j]);
    const g=plate(sky)+flatProfile([[18,117],[71,67],[94,74],[151,30],[190,82],[220,106]],137,'#97bc81',jade)+
      r(3,i=>p('M'+(30+24*i)+' '+(124-15*i)+'q70-7 100-26','none','#557e66',1))+
      trail(pts,night,4)+wire([...pts.slice(0,j+1),P],gold,3)+flag(pts[3],coral,.61)+tree(39,107,.54)+
      (k?dashed(pts[0],pts[3],coral,2.9)+pointTag(70,52,'直距 2 cm',coral,75):pointTag(144,124,'6 km',ink,50)+pointTag(187,78,'4 km',ink,51)+pointTag(80,49,'7 km',ink,50))+
      waypoints(pts,[0,...cumulative(parts).map(n=>100*n/D)],gripAt(P));
    return pairResult(k?'图上量距':'沿路量距',k?'1 cm → 2 km':'6＋4＋7',k?'图上共 5 cm':'共 17 km','已走 '+fmt(s*(k?2:1))+' km',g,
      k?'沿路 5 厘米，直距 2 厘米，换算后路程多 (5−2)×2＝6 千米。':'当前到第 '+(j+1)+' 段，累计 '+fmt(s)+' 千米。用各路段实际长度相加。',
      '原题分段 6＋4＋7＝17 千米。另一图比例为每厘米对应 2 千米，路程 10 千米，直距 4 千米。',rail(0,v,0,100));
  });
  move('geography.gded8-upper-rush','四十天客流怎样算日均','拖动统计窗口，保持总客流 120 万人次。彩格代表天数，所有天平均分配只用于计算。',40,20,60,5,v=>{
    const g=grid(25,28,18,10,6,(x,y,j)=>sq(x,y,16,j<v?shades[Math.floor(j/10)%2]:ice,paper,.5));
    return [g,'某站客流','120 万人次','除以 '+v+' 天',number(120/v)+' 万人次/日','统计 '+v+' 天，平均每日发送 '+number(120/v)+' 万人次。真实各日可能不同，车站资料也不能直接代表全国。'];
  },'120 万人次÷40 天＝3 万人次／天。一处排队照片可展示现场，分析全国变化需同口径多期的全国客流资料。','天','统计天数');
  add('geography.gded8-upper-season','年总量相同，夏季占比也相同吗','沿月份拖动，观察同为 60 亿立方米的两个模拟水量年。选夏季，比较六月到八月合计。',[R('月份',1,12,7,'月'),C('范围',['单月','夏季'])],(v,k)=>{
    const a=[3,2,3,3,4,8,12,8,5,5,4,3],z=rangeN(12).map(()=>5),j=v-1;
    const g=plot([a,z],months,{cursor:j,live:j,max:12,cols:[blue,ochre],under:true,lo:47,hi:210}).g;
    const Y=k?28:a[j],Z=k?15:5;
    return pairResult(k?'六月至八月':v+' 月','蓝 '+Y+' 亿 m³','棕 '+Z+' 亿 m³',k?'占 '+pct(28,60)+' / 25%':'蓝为棕 '+number(Y/Z)+' 倍',
      (k?b(114,26,45,88,'#ffe48b70',1):'')+g,
      '蓝线 '+v+' 月为 '+a[j]+' 亿立方米，棕线为 5 亿立方米。'+(k?'夏季蓝线合计 28 亿，棕线合计 15 亿，蓝线更集中。':'蓝线七月是同年一月的 '+a[6]/a[0]+' 倍。'),
      '一月 3 亿立方米，七月为 4 倍，即 12 亿立方米。比较集中程度用夏季水量÷全年总量，本图其他月份为模拟值。',rail(0,v,1,12));
  });
  add('geography.gded8-upper-symbols','图上点变多，矿种会变吗','点图例单独计数，再切换资料。符号一处代表一个矿点，不表示储量。',[C('图例',['全部','铁矿','铜矿']),C('资料',['6 加 4','8 加 5'])],(v,k)=>{
    const f=k?8:6,c=k?5:4;
    const g=plate(mint)+peak(63,80,40)+peak(94,76,51)+p('M20 93Q103 83 112 101T218 86','none',water,5)+
      [[f,[[38,69],[72,50],[98,66],[135,37],[33,115],[79,118],[161,88],[205,55]]],[c,[[44,31],[112,82],[156,60],[185,118],[134,114]]]].map(([n,pts],j)=>
        pts.slice(0,n).map(P=>{const color=v===0||v===j+1?shades[j]:grey;return tap(0,j+1,j?d(...P,7,color,paper,1.5):polygon(regular(3,P,10),color,paper,1.5))}).join('')).join('');
    return pairResult('全图 2 种','△ 铁 '+f+' 处','○ 铜 '+c+' 处','共 '+(f+c)+' 处',g,
      ['两类符号，合计 '+(f+c)+' 个点。','突出铁矿三角符号，共 '+f+' 个。','突出铜矿圆形符号，共 '+c+' 个。'][v]+'图例种类不随同类点的增多而增加。',
      '6 个三角和 4 个圆，标了 2 种矿产。另一图铁矿 8 处、铜矿 5 处，矿点共 13 处。',rows(['全部','铁矿','铜矿'],v));
  });

  move('geography.high-plateau-interior','移动取样线，看高地连不连片','左右拖动取样线，比较甲区孤峰与乙区高原。示意断面按题中约数，地表细节做了简化。',5,0,10,1,v=>{
    const low=[500,500,500,500,500,5500,500,500,500,500,500],high=[4000,4000,4000,4000,4000,4000,4000,4000,4000,4000,4000];
    const g=plate()+[low,high].map((z,j)=>{const x=27+j*99;
      return flatProfile(z.map((n,i)=>[x+8.4*i,105-n*.013]),105,j?ochreLight:grass,j?ochre:jade)+
        l(x+v*8.4,26,x+v*8.4,111,blue,1.7,'3 3')+mark([x+v*8.4,105-z[v]*.013],coral,4)+
        txt(x+42,130,j?'乙 · 高地':'甲 · 孤峰',88,ink,12)})+handle([27+v*8.4,105-low[v]*.013],8.4);
    return [g,'横向取样','甲 '+low[v]+' 米','乙 '+high[v]+' 米','同一高度尺',
      '当前取样甲 '+low[v]+' 米、乙约 4000 米。'+(v===5?'这里甲更高，向两侧移开再比较。':'甲的周边多为 500 米，乙大片地面连片较高。')+'判断高原还要核对地图中高海拔色阶覆盖的范围。'];
  },'甲峰 5500 米只说明点高，周围约 500 米。乙多数地面约 4000 米，更能支持大面积地势高的判断。','格','横向位置');
  inspect('geography.identify-usable-land-as-the-whole-in-a-land-use-composition','同一块耕地，整圆换了谁','点整圆的三种口径。图 3.2 的另外七类合并显示，后两图是另一地的练习资料。',['图 3.2','可利用地','全部地'],v=>{
    const values=[[16,84],[100,300],[100,300,100]][v],labels=['16%','25%','20%'];
    const g=pie(values,0,[87,75],51,[teal,sky,warm])+d(87,75,23,paper)+txt(87,80,labels[v],43,jade,15)+
      key(178,48,'耕地',teal,71)+key(178,78,'其余可用',sky,71)+(v===2?key(178,108,'其他土地',warm,71):'');
    return [g,'分母口径',v===2?'全部土地':'可利用土地',v?[400,400,500][v]+' 公顷':'共八类','耕地 '+labels[v],
      v?'同一地耕地 100 公顷。以 '+(v===1?400:500)+' 公顷为整体，所占份额为 '+labels[v]+'。':'图题限定整圆是中国可利用土地，16% 的分母不包括全部国土。'];
  },'图 3.2 耕地为可利用土地的 16%。练习地可利用 400 公顷，耕地 400×25%＝100 公顷。占全部 500 公顷的 20%。');
  add('geography.kubuqi-statistics','库布齐地块，哪些面积算了两次','点两个范围，拖动绿化带检查重合。每格代表一份面积，格网仅供练习，并非实地统计。',[R('绿化起列',1,7,3,'列'),C('查看',['本年叠加','上年治理','新增治理'])],(v,k)=>{
    const overlap=Math.max(0,Math.min(6,v+3)-v+1)*3;
    const g=grid(23,25,19,10,5,(x,y,i)=>{
      const col=i%10+1,row=Math.floor(i/10),treated=col<=6,prev=col<=4,green=row>0&&row<4&&col>=v&&col<v+4;
      return sq(x,y,19,k===1?(prev?sky:sand):k===2?(treated&&!prev?sun:prev?ice:sand):treated?sky:sand,paper,1)+
        (!k&&green?pine(x+9,y+17,15):'');
    })+(k===0?handle([31+(v-1)*19,128],19):ref(120,135,k===1?'蓝色为上年已治理':'黄色为本年新增'));
    return pairResult(k?['','上年年末','本年新增'][k]:'本年已治理',k===1?'20 格':k===2?'30 − 20':'蓝色 30 格',k===0?'绿化 12 格':k===1?'本年末 30 格':'共 10 格','重叠 '+overlap+' 格',g,
      k?'同口径、无退减的模拟中，累计治理从 20 格到 30 格，本年新增 10 格。当前绿化与本年治理重叠 '+overlap+' 格，不改变这个年际增量。':'蓝底为治理范围，树形为绿化范围。重合 '+overlap+' 格，两类合并去重为 '+(42-overlap)+' 格，不能把合并面积叫作治理总面积。',
      '治理与绿化可能重叠，不能直接相加。估算年度增量需要同一范围、同单位、连续两个年末的累计治理记录。',rail(0,v,1,7));
  });
  const loess=(x,y,rx,ry,h,round=false)=>{
    if(round)return at(x,y,p('M-34 6Q-29-18 0-20Q27-18 34 6Q20 21-10 18Q-22 18-34 6Z',ochreLight,ochre,1.1)+
      p('M0-20Q30-18 34 6Q24 18 0 18Q17-3 0-20Z','#a35d3730')+ellipse(-6,-11,13,5,sand,ochreLight),rx/34);
    const pts=[[x-rx,y],[x-.52*rx,y-ry],[x+.55*rx,y-.8*ry],[x+rx,y],[x+.6*rx,y+ry*.82],[x-.54*rx,y+.88*ry]],low=pts.map(([a,z],i)=>[a+(i<3?-4:5),z+h]);
    return polygon([pts[0],pts[5],pts[4],pts[3],low[3],low[4],low[5],low[0]],'#bd8154',ochre,1)+
      polygon([pts[0],pts[5],low[5],low[0]],'#cf9f67',ochre,.9)+polygon([pts[4],pts[3],low[3],low[4]],'#965e3d',ochre,1)+
      r(5,i=>l(x+rx*(i-2)*.21,y+ry,x+rx*(i-2)*.21+4,y+ry+h-5,'#8b5a3d',1.25))+
      polygon(pts,sand,ochre,1.45)+r(3,i=>l(x-rx*.46,y+(i-1)*ry*.33,x+rx*.44,y+(i-1)*ry*.33,ochreLight,1.3));
  };
  inspect('geography.loess-remnant-shapes','从宽顶到孤丘，追踪残余地表','点不同切割状态，对照图 7.24 的形态描述。图为斜视示意，形态不按实际尺寸。',['宽顶','长梁','横切'],v=>{
    const base=plate('#f0dfc6')+p('M20 107Q87 82 94 112Q101 134 218 91','none','#b38c6c',3);
    const forms=v===2?r(3,i=>loess(55+i*62,76-i%2*19,29,0,0,true))+
      r(2,i=>wire([[85+i*61,29],[82+i*61,57],[91+i*61,94],[85+i*61,119]],river,2,'5 4')):loess(118,59,84,v===0?33:12,36);
    return [base+forms,['塬','墚（梁）','峁'][v],['开阔','狭长','浑圆'][v],['顶面较完整','两侧受切割','横沟切断'][v],['连片','连续延伸','彼此分离'][v],
      ['宽阔平坦的残余高原面，四周发育沟壑，符合塬。','两侧沟谷间保留较长、较窄的条状山梁。','蓝色虚线表示横向沟谷走向。孤立而浑圆的小丘符合峁。'][v]];
  },'图 7.24 读图要看顶部形状和连续性。平坦开阔的是塬，狭长的墚被横沟进一步分割后可形成孤立的峁。');
  inspect('geography.loess-river','沿黄河干流选对两个观察点','先沿蓝线读上下游，再点样点组合。水色为示意，不按颜色换算泥沙数值。',['两点都在前','前后各一点','支流与下游'],v=>{
    const P=[[51,47],[111,44],[177,102],[109,115]],ranks=[[0,1],[1,2],[3,2]][v];
    const g=plate(mint)+polygon([[80,78],[126,54],[177,57],[196,99],[152,109],[128,98]],sand,ochreLight,1)+
      wire([[26,83],[51,47],[111,44],[157,55],[140,84],[177,102],[213,124]],blue,5)+wire([[71,128],[109,115],[140,84]],river,2.8)+
      arrow([76,45],[96,44],deep)+arrow([181,104],[204,118],deep)+r(4,i=>mark(P[i],night,4))+
      ranks.map((id,i)=>pin(P[id],i?orange:jade,.73)).join('')+pointTag(75,84,'黄土高原',ink,64)+
      r(2,i=>b(172+i*21,26,18,24,ranks[i]>=2?ochreLight:water,4,paper,1));
    return [g,'观察范围',['干流上游','干流前后','混入支流'][v],v===1?'可比水色':'重选点位','含沙量待查',
      ['两个点都在进入高原前，缺少流出后的记录。','一前一后两个干流点可比较水色，水色差异只提示继续查证。','支流来源不同，不能替代干流上游观测点。'][v]];
  },'应沿干流在进入和流出黄土高原前后各选一点。比较泥沙多少还须同口径的含沙量监测资料，不能只靠照片。');
  const compass=(O,a,h=42)=>{
    const N=a-90;
    return disk(h,O,'#fffdf4')+r(16,i=>seg(orb(N+22.5*i,h-5,O),orb(N+22.5*i,h,O),smoke,1.1))+
      r(4,i=>txt(...addV(orb(N+90*i,h+10,O),[0,4]),'北东南西'[i],20,i?ink:coral,13))+
      polygon([orb(N,h-6,O),orb(N+90,6,O),orb(N+180,h-6,O),orb(N-90,6,O)],smoke,ink,1.2)+
      polygon([orb(N,h-6,O),orb(N+90,6,O),orb(N-90,6,O)],coral,ink,1.1)+mark(O);
  };
  add('geography.mountain-strike','旋转北针，山脉实际走向会变吗','拖动指南针的金点，每次转 45°。固定纸面的山脉主线，换北向后重新判断两端实际方向。',[R('北针顺时针转角',-90,180,0,'°',45),C('纸面主线',['左下到右上','上到下'])],(a,k)=>{
    const O=[288,78],slope=k?90:-45,z=((slope-a)%180+180)%180,dir=['东西','西北—东南','南北','东北—西南'][z/45];
    const size=k?53:70,A=orb(slope,size),B=orb(slope+180,size);
    const g=frame(9,9,342,138)+plate(mint)+
      r(6,j=>{const [x,y]=mix(A,B,(j+.6)/6);return peak(x+(j%2)*5,y+9,21+(j%3)*5)})+
      dashed(A,B,deep,2.1)+mark(A)+mark(B)+compass(O,a)+dial(O,orb(a-90,32,O),1)+rail(0,a,-90,180);
    return [g,'图上北向为纸面'+['左','左上','上','右上','右','右下','下'][a/45+2]+'方。取两端连线，主线呈'+dir+'走向。局部弯曲不改变大致走向。',
      '上北下南时，左下至右上是东北—西南走向。北针朝右时，纸面上方是西、下方是东，竖直主线为东西走向。'];
  });
  move('geography.pearl-estuary-banks','转动珠江口，东岸一定在右边吗','拖动下方转角把示意图整体旋转，观察两个地名与北针相对位置。圆点只表示河口东西两侧。',-90,-180,180,45,a=>{
    const O=[179,78],E=orb(a,26,[76,78]),W=orb(a+180,26,[76,78]),D=['右','右下','下','左下','左','左上','上','右上'];
    const plan=d(0,0,51,water,paper,1.2)+
      p('M-46 20A50 50 0 1 1 47 17L38 6L32 15L27 8L16 6L11-7L4-19L-4-13L-10 1L-17 13L-22 9L-31 19Z','#a8ce94')+
      p('M-30-34Q-19-14 1-17L-4-39M26-38L1-17L-16 7M-44-12Q-29-1-18-6L1-17','none',river,2.7)+
      swell(-16,32,2)+p('M11 15L21 17L18 23L9 21Z M-20 23L-14 18L-12 25Z','#84b892');
    const g=at(76,78,plan,1,a)+r(2,i=>{
      const P=i?W:E,dy=P[1]>88?14:-14;
      return mark(P,i?jade:coral,4)+pointTag(P[0],P[1]+dy,i?'澳门':'香港',i?jade:coral,38);
    })+compass(O,a,29)+dial(O,orb(a-90,22,O),1);
    return [g,'纸面方位','北朝'+D[(a/45+6)%8],'香港在'+D[(a/45+8)%8],'澳门在'+D[(a/45+12)%8],
      '示意图整体旋转后，香港仍在河口东侧、澳门仍在西侧。现在纸面'+D[(a/45+8)%8]+'方表示东。'];
  },'上北下南，香港在珠江口东侧，澳门在西侧。北针朝左时，东方在纸面上方，香港应放在河口上方。','°','地图转角');


  add('geography.pep-seven-upper-gravity-ratio','在两地称同一件月球仪器','拖动地面测力计，月面示数按地面约六分之一变化。两条刻度同量程，单位为牛顿。',[R('地面重力',12,96,60,'牛',6),C('比较对象',['同一台','调换样品'])],(v,k)=>{
    const g=plate()+r(2,i=>{
      const x=68+i*99,h=i?v/6:v;
      const art=b(x-15,27,30,80,chalk,6,muted,1.4)+r(6,j=>l(x-15,34+j*13,x-9,34+j*13,ink,1)+txt(x-29,38+j*13,j*20,21,ink,11))+
        (i&&k?txt(x,71,'?',20,ink,18):
          wire([[x,27],...rangeN(9).map(j=>[x+(j%2?4:-4),32+j*h*.081]),[x,h*.65+34]],rock,1.6)+
          l(x-10,34+h*.65,x+10,34+h*.65,coral,2.2)+
          (i?mark([x,34+h*.65],teal,3):handle([x,34+h*.65],.65,0,true)));
      return art+txt(x,129,i?'月面':'地面',50,ink,13);
    });
    return pairResult('重力单位 N','地面 '+v,k?'月面待测':'月面约 '+v/6,k?'对象不同':'近似 6 ∶ 1',g,
      k?'更换样品后，不能用两台仪器的读数检验同一物体的重力之比。':'同一台仪器在地面重 '+v+' 牛，月面约 '+v+'÷6＝'+v/6+' 牛。这里变化的是重力，质量不因地点而变。',
      '相同的仪器、相同的力单位，地面 60 牛对应月面约 10 牛。要复核比例，须保留同一箱样品和可核对的仪器记录。',rail(0,v,12,96));
  });
  inspect('geography.pep-seven-upper-trade-bars','追着同一种颜色读贸易变化','沿图 6.8 的图例思路，点选跨年同色柱，再切换同年两类柱。两份题例单位分开。',['服务跨年','货物跨年','同年两类'],v=>{
    const a=v===2?[[31],[11]]:[[18,24],[6,9]],max=v===2?36:28;
    const q=bars(a,v===2?['某年']:['甲年','乙年'],{max,lo:45,values:true,cols:[blue,teal],paint:(i,j)=>v===2||j===1-v?shades[j]:tints[j]});
    const g=q.g+(v===2?'':r(2,i=>r(2,j=>tap(0,1-j,b(q.X(i)+(j-1)*q.w,30,q.w,84,'transparent',0)))));
    return [g,['服务贸易','货物贸易','万亿元'][v],['9 − 6','24 − 18','31 − 11'][v],['增加 3','增加 6','货物多 20'][v],v===2?'同年比类别':'同类比年份',
      ['绿色服务贸易从 6 到 9，增加 3 个单位。','蓝色货物贸易从 18 到 24，增加 6 个单位。','某年货物 31 万亿元、服务 11 万亿元，相差 20 万亿元。'][v]];
  },'跨年要跟同一图例，服务增加 9−6＝3 个单位。同年比较类别，用 31−11＝20 万亿元。');
  add('geography.polar-sea-ice-season-matched-months-and-record-length','两极海冰，日历月和当地季节','点选参考月份，再切换对齐方式。图中白色表示假设海冰范围，南极中央灰色代表陆地。图仅表现季节反差。',[C('参考月',['2 月','8 月']),C('对齐',['同月','当地同季'])],(v,k)=>{
    const j=k?1-v:v,winter=[!v,!!j];
    const g=plate()+r(2,i=>{
      const o=[70+98*i,76],h=winter[i]?37:25;
      const pts=rangeN(24).map(n=>polar(o,h+4*sin(n*45)+2*cos(n*120),n*15));
      return disk(44,o,deep)+r(2,j=>d(...o,14+j*15,'none','#94bada8a',.8))+
        polygon(pts,paper,water,1.5)+(i?polygon(rangeN(15).map(j=>polar(o,15+4*cos(j*120),24*j)),grey,muted,1):'')+
        txt(o[0],29,(i?'南极 ':'北极 ')+((i?j:v)?8:2)+' 月',87,ink,12)+txt(o[0],135,winter[i]?'当地冬季':'当地夏季',87,jade,12);
    });
    return pairResult('季节核对',k?'相隔半年':'同一月份',k?'季节相近':'两季相反','不能推趋势',g,
      '北极 '+(v?8:2)+' 月、南极 '+(j?8:2)+' 月。'+(k?'按各自当地的'+(v?'夏':'冬')+'季配对。':'两半球的当地季节相反。')+'白色仅示意海冰随季节扩缩，不能据图比较两极实际面积。',
      '对照当地夏季，北半球和南半球应分别取夏季资料并标明月份。同一年冬夏两图反映季节差异，判断长期变化须统一季节与口径比较多年。',rows(['2 月','8 月'],v));
  });
  add('geography.read-disaster-loss-panels-by-indicator-unit-and-axis-scale','同样高一格，代表的量相同吗','第 110 页图 5.1 对应 1990—2019 年。这里先按题中虚构分图换算，再查教材图例。模拟柱高不代表真实灾情。',[R('模拟乙每格',10,60,50,'亿元',10),C('查看',['虚构分图','图例含义'])],(v,k)=>{
    const g=k?plate()+r(2,i=>b(31,42+48*i,20,23,i?blue:violet,3)+txt(128,57+i*48,i?'直接经济损失 · 亿美元':'因灾死亡人数 · 人',138,ink,13)):
      r(2,i=>{const x=52+102*i,s=i?v:20,n=i?2:3;
        return r(5,j=>l(x,111-j*19,x+58,111-j*19,smoke,1)+txt(x-17,115-j*19,j*s,28,ink,11))+
          wire([[x,28],[x,111],[x+61,111]],ink,1.5)+b(x+15,111-n*19,30,n*19,blue,1)+
          txt(x+24,132,i?'乙图':'甲图',56,ink,12)});
    return pairResult(k?'图 5.1':'单位 · 亿元',k?'紫柱看人数':'甲 3×20＝60',k?'蓝柱看金额':'乙 2×'+v+'＝'+2*v,k?'另图每格 '+v+' 亿':'甲 '+rel(60,2*v)+' 乙',g,
      k?'试算分图的刻度为每格 '+v+' 亿元，不能套到原页。图 5.1 紫柱按人读、蓝柱按亿美元读。两个指标没有共同的量纲，也不能据此推断未来灾害概率。':'同口径经济损失，甲柱 3 格，乙柱 2 格。换算后分别为 60 亿元和 '+2*v+' 亿元。纸面高度不同，仍需逐图读刻度。',
      '教材图例的两种量分别记人数与金额。虚构分图则为同一时期的同一种量，甲 60 亿元，乙 100 亿元，乙虽矮但数值较大。',rail(0,v,10,60));
  });
  add('geography.regional-evidence-fleet-boundary','同样的接驳任务，一人次排放多少','按图 10.26 的交通服务主题，拖动同程人次。再点不同阶段，检查能否由行驶记录推出全过程排放。',[R('两组各完成',300,900,600,'人次',100),C('核对范围',['行驶','车辆供能','全过程'])],(v,k)=>{
    const g=plate(sky)+r(2,i=>{const y=63+51*i;return road(26,y,184)+bus(50,y-6,i?teal:blue,1,.74)+
      (k===0?lineBar(82,y-12,120,i?30:90,90,i?teal:blue,14):pointTag(142,y-14,'缺供能记录',ink,103))+
      txt(41,y+22,i?'乙':'甲',35,ink,12)});
    return pairResult(['克／人次','供能环节','完整过程'][k],k?'生产待查':'甲 '+number(90000/v),k?'运输待查':'乙 '+number(30000/v),k?'行驶差 '+number(60000/v)+' 克':'少 '+number(60000/v),g,
      k?'行驶阶段每人次相差 '+number(60000/v)+' 克。能源生产与运输的记录未提供。仅凭车辆行驶阶段数据，不能判断供能或全程没有二氧化碳排放。':'两组各 '+v+' 人次，行驶阶段总量相差 90−30＝60 千克。每人次乙少 '+number(60000/v)+' 克。试算保持总量不变。',
      '两组同程各 600 人次，60000 克÷600 人次＝100 克／人次。行驶阶段和供能阶段的统计范围要分开。',rail(0,v,300,900));
  });
  add('geography.resource-use-ceiling','降低单耗后，总量还超限吗','点选园区或产品计划。调整三区每区吨数或生产件数，试着让横条退到红色上限内，两例单位各不相同。',[R('每区吨数或生产件数增减',-500,200,0,'',25),C('计划',['三区合计','产品用水'])],(v,k)=>{
    const unit=k?'升':'吨',n=(k?2000:2200)+v,limit=k?7500:6000,total=n*(k?4:3),h=180/(k?11500:7600),a=k?4:3;
    const g=plate()+txt(118,37,k?'每件 4 升，生产 '+n+' 件':'每区 '+n+' 吨',180,ink,13)+
      splitBar(29,59,h*total,24,rangeN(a).map(()=>n),pales,k?[]:['甲','乙','丙'])+
      l(29+h*limit,47,29+h*limit,102,coral,2.5)+handle([29+h*total,71],a*h)+
      (k?lineBar(29,96,180,5*n,11500,grey,7):'')+txt(118,126,'上限 '+limit+' '+unit,167,coral,13);
    return pairResult('合计用水',total+' '+unit,total<=limit?'未超限':'超过上限',changeUnit(total-limit,unit,'超','余'),g,
      (k?'生产 '+n+' 件，用水 4×'+n+'＝'+total+' 升。灰线按每件 5 升对照。':'三个片区合计 3×'+n+'＝'+total+' 吨。')+(total>limit?'至少还要减少 '+(total-limit)+unit+'。':'符合本月上限。'),
      '三个片区 3×2200＝6600 吨，至少减 600 吨。另一例每件降到 4 升，2000 件仍需 8000 升，超过 7500 升上限。',rail(0,v,-500,200));
  });
  add('geography.restoration-tracking','给修复前后的林地照片对齐季节','同一片地块新增 6 株，拖动成活数，再试不同拍摄时期。图为样方演示，树形不折算成真实覆盖率。',[R('新增树成活',0,6,4,'株'),C('拍摄期',['落叶与盛夏','都在盛夏','都在落叶后'])],(v,k)=>{
    const g=r(2,i=>{
      const x=22+101*i,n=i?3+v:3,winter=k===2||!i&&!k;
      return b(x,26,94,83,winter?'#ebf0f1':mint,5)+r(n,j=>{const a=x+16+j%3*29,y=54+Math.floor(j/3)*25;
        return winter?at(a,y,p('M0 0V-20M0-12L9-19M0-8L-7-16','none',rock,2)):tree(a,y,.56)})+
        txt(x+47,128,(i?'后 ':'前 ')+(winter?'落叶后':'盛夏'),92,ink,13);
    });
    return pairResult('新增 6 株','成活 '+v+' 株','成活率 '+pct(v,6),k?'季节已对齐':'季节不同',g,
      '样方原有 3 株均保留，另种 6 株，新增成活 '+v+' 株。'+(k?'已对齐拍摄季节，可在同一范围继续核查覆盖变化。':'落叶期和盛夏的颜色差别也受季节影响。'),
      '投入的栽植数量不能直接当作恢复结果。比较成活、覆盖和前后同季节的观测，比只看照片是否更绿可靠。',rail(0,v,0,6));
  });

  add('geography.separate-a-single-depth-observation-from-a-region-wide-extreme','海沟的空白区，能填最深值吗','点选剖面的四个位置，再扩大显示窗口。刻度只截取水下 7000 到 8000 米，虚线为两点间示意。',[C('位置',['西端','甲站','乙站','东端'],2),C('范围',['两站','含两端'],1)],(v,k)=>{
    const loc=[64,108,152,196],depth=[null,7400,7900,null],n=depth[v],visible=k||n!==null;
    const g=plate(sky)+b(60,28,146,99,water,2)+r(3,i=>txt(37,36+i*42,7000+i*500,39,deep,11)+l(60,32+i*42,206,32+i*42,sky,1))+
      (k?'':b(60,27,29,101,fog,2)+b(174,27,32,101,fog,2))+
      dashed([108,65.6],[152,107.6],deep)+r(4,i=>{
        if(!k&&(i===0||i===3))return '';
        const P=[loc[i],depth[i]?32+(depth[i]-7000)*.084:84];
        return pick(0,v,i,P,depth[i]?mark(P,deep,4):txt(P[0],P[1]+5,'?',20,coral,16),9)+txt(P[0],49,'西甲乙东'[i],22,ink,12);
      });
    return pairResult(n?'测站记录':'范围核查',n?n+' 米':visible?'暂无测值':'窗口外','已知差 500 米','全沟极值未知',g,
      n?'当前水深 '+n+' 米。两站中乙较深，比甲深 500 米。两点间的虚线不能当成连续实测。':'两端没有公开测深值。地图窗口能扩大，测量范围却不会自动变大。',
      '乙比甲深 7900−7400＝500 米。可报道两站观测结果和已测范围，没有覆盖整条海沟时不写成全沟纪录。',rows(['西端','甲站','乙站','东端'],v));
  });
  add('geography.separate-between-year-water-variability-from-within-year-seasonality','一年偏少，能推出每季都少吗','按图 3.10 的多年平均线读法，拖动光标。切换年和季两个尺度。数值均为模拟份数，不是 1956—2020 年实测。',[R('查看第几段',1,4,2,'段'),C('时间尺度',['四年总量','两年分季'])],(v,k)=>{
    const years=[100,80,80,140],a=[15,35,20,10],z=[20,20,20,20],i=v-1;
    const q=plot(k?[a,z]:years,k?['春','夏','秋','冬']:['前','甲','乙','后'],{cursor:i,live:i,max:k?40:160,cols:[blue,ochre]});
    const g=q.g+(k?'':dashed([44,q.Y(100)],[214,q.Y(100)],coral));
    return pairResult(k?'同季对照':'多年均值 100',k?'甲 '+a[i]+' 份':'本年 '+years[i]+' 份',k?'乙 '+z[i]+' 份':changeUnit(years[i]-100,' 份','高','低'),k?'年总量均 80':'月份待查',g,
      k?'当前季甲 '+a[i]+' 份、乙 '+z[i]+' 份。甲年丰枯季相差 25 份，乙年各季均为 20 份。':'虚线表示四年平均 100 份。当前年总量'+changeUnit(years[i]-100,'份','偏高','偏低')+'，各季甚至各月仍可能差异很大。',
      '图 3.10 的一个年度点落在多年平均线以下，只说明年总量偏少。比较年内丰枯差异要补同口径、同时间粒度的季或月资料。',rail(0,v,1,4));
  });
  inspect('geography.separate-mineral-symbols-from-factory-products-on-a-northeast-map','矿点离钢厂近，等于它在供矿吗','参考图 6-43 的矿产、工业中心和旁注，逐层打开虚构案例。最后用十批进货台账检查来源。',['资源点','工业中心','产品旁注','进货记录'],v=>{
    const g=plate(mint)+p('M18 124Q45 67 63 74T217 29','none',water,4)+peak(63,53,28)+peak(85,58,23)+
      polygon(regular(3,[75,65],11),ochre,paper,1.4)+pointTag(43,89,'铁矿',ink,42)+
      (v>0?b(110,63,37,30,blue,3)+p('M109 68L120 57V67L133 57V65L147 55V74H109Z',deep)+b(139,39,8,24,deep,1)+r(3,i=>b(114+11*i,77,7,10,paper,1)):'')+
      (v>=2?pointTag(157,29,'甲城 · 钢材',jade,98)+dashed([152,40],[133,58],jade):'')+
      (v===3?r(10,i=>b(30+i*18,111,16,19,i<6?ochre:blue,2,paper,1))+arrow([87,70],[106,76],ochre)+arrow([205,86],[153,82],blue):'');
    return [g,['铁矿符号','工业中心','制造产品','10 批进货'][v],['有矿点','邻近矿点','钢材','本地 6 批'][v],v<3?'货源未知':'外地 4 批',v<3?'继续取证':'非全部本地',
      ['三角符号只标铁矿分布。','钢厂与矿点相距不远，还没有供货记录。','旁注明确甲城生产钢材，不能由产品倒推矿料全部来自本地。','模拟台账中棕色为本地、蓝色为外地。存在外来批次足以否定全部来自近矿，批次数也不能换算为重量份额。'][v]];
  },'城市生产什么要核对产品旁注，矿料从哪里来要查进货或货运记录。课堂批次不代表东北实际供应比例。');
  add('geography.sub-saharan-africa-export-mix-and-processing-value','出口额升了，是多卖还是涨价','拖动每吨价格，观察同样十吨原料的出口额。切换加工记录，检查能否说明产业链延伸。数据为同年试算。',[R('模拟单价',2,8,6,'万元/吨'),C('加工记录',['暂无','产能与出货'])],(v,k)=>{
    const g=plate()+r(2,i=>{
      const x=31+95*i,n=i?v:4;
      return r(10,j=>b(x+j%5*15,40+Math.floor(j/5)*16,13,13,'#ca8855',2,ochre,.8))+
        txt(x+36,31,i?'现 10 吨':'原 10 吨',79,ink,13)+lineBar(x,88,76,n,8,i?teal:blue,11)+
        txt(x+36,117,n*10+' 万元',84,ink,13);
    });
    return pairResult('原料出口','数量都 10 吨','金额 '+sign(v*10-40)+' 万',k?'另查零件':'加工未知',g,
      '单价由 4 万元变为 '+v+' 万元，吨数没变，出口额'+changeUnit(10*v-40,'万元')+'。'+(k?'另有模拟记录显示零件产能和出货均增长，这才提供加工环节扩展的线索。':'要判断加工链条是否延伸，需比较零件产能、产量和出口。'),
      '单价升高时，同样的出口吨数也会有更高的出口额。铜矿原料与铜制零件分栏跟踪，判断收益还需成本等资料。',rail(0,v,2,8));
  });
  add('geography.trade-contribution','较高的深色柱说明什么','按年份给同一指标配对。拖动后一年出口额，观察深色总额柱与浅色总额柱。金额为模拟值。',[R('后一年度出口',20,100,80,'亿元',5),C('指标',['贸易额','增长贡献'])],(v,k)=>{
    const total=30+v;
    const q=bars([100,total],['前一年','后一年'],{max:140,values:true,paint:i=>i?blue:pool});
    const g=k?ledger([['年度','总额 / 亿','贡献率'],['前',100,'待查'],['后',total,'待查']],(x,y)=>x===2&&y?sun:null):
      q.g+pointer([q.X(1)+19,q.Y(total)],q.s);
    return pairResult(k?'贡献率':'进出口合计','前 40＋60','后 30＋'+v,k?'资料不足':changeUnit(total-100,' 亿','多','少'),g,
      k?'已知两年贸易总额，缺少用于核算经济增长贡献的资料，不能直接把总额当贡献率。':'前一年进口 40、出口 60 亿元，后一年进口 30、出口 '+v+' 亿元。总额'+changeUnit(total-100,'亿元')+'，进口却始终少 10 亿元。',
      '货物贸易规模用同口径货物进出口总额。深色柱更高代表后一年总额较大，不能推出所有类别都增长。',rail(0,v,20,100));
  });
  move('geography.xiang8-upper-compare-harvest-efficiency','收割进度，先把工时调成一样','拖动两台机器的作业时间。图中每格一亩，按各自记录假设匀速，任务完成后停止。',3,0,4,.5,v=>{
    const g=plate()+r(2,i=>{const total=i?21:24,n=Math.min(total,v*(i?7:6)),y=33+i*57;
      return txt(34,y+17,i?'乙':'甲',22,ink,12)+r(total,j=>{
        const x=51+j%12*13,z=y+Math.floor(j/12)*15;
        return sq(x,z,12,warm,paper,.6)+b(x,z,12*Math.max(0,Math.min(1,n-j)),12,teal,1);
      })+txt(125,y+44,fmt(n)+' / '+total+' 亩',127,ink,12)});
    return [g,'每小时完成','甲 24÷4＝6 亩','乙 21÷3＝7 亩','乙快 1 亩',
      v+' 小时内，甲完成 '+v*6+' 亩，乙完成 '+Math.min(21,v*7)+' 亩。'+(v>3?'乙在第 3 小时已完成全田。':'青格为已收面积。')+'要按各自实际工时比较效率。'];
  },'同一地块由一天缩短到两小时说明工时减少，不能推出亩产变化。另一例甲每小时 6 亩、乙 7 亩，乙效率更高。','小时','已过时间');
  inspect('geography.xiang8-upper-equal-period-growth','同一条折线，合计还是每年','点选两期人口或甲乙两地增量。换算成年均增量，再检查排序。',['十年变化','两地合计','折成年均'],v=>{
    const g=v===0?plot([120,135],['2000','2010'],{min:100,max:140,lo:66,hi:192}).g:
      bars(v===1?[9,14]:[1.8,1.4],['甲 5 年','乙 10 年'],{max:v===1?16:2,paint:i=>shades[i]}).g;
    return [g,['十年合计','万人','万人／年'][v],['135 − 120','甲 +9','甲 +1.8'][v],['增加 15 万','乙 +14','乙 +1.4'][v],['年均 1.5 万','乙合计多','甲年均多'][v],
      ['人口由 120 万到 135 万，纵轴从 100 万起。两端只说明合计增加 15 万人，不代表每年都增加 15 万人。','甲 5 年增加 9 万，乙 10 年增加 14 万。累计值受时间长短影响。','甲 9÷5＝1.8，乙 14÷10＝1.4，甲平均每年多增 0.4 万人。'][v]];
  },'2000—2010 年增加 15 万人。另一例比较平均每年增加人数要除以各自年数，甲比乙每年多 0.4 万人。');


  add('geography.xiang8-upper-journey-stages','乙站换乘，哪一班最早赶得上','从甲到乙，再到丙。拖动乙站所需换乘时间，点选发车点检查候车余量。',[R('至少换乘',5,55,20,'分钟',5),C('乙站发车',['10:10','10:15','10:25','10:50'],2)],(v,k)=>{
    const times=[10,15,25,50],first=times.find(n=>n>=v),T=n=>'10:'+String(n).padStart(2,'0'),X=n=>30+n*3.2;
    const g=plate()+r(3,i=>{const x=48+i*71;return house(x,45,shades[i],.83)+txt(x,65,'甲乙丙'[i],20,ink,12)+(i<2?arrow([x+15,39],[x+51,39],jade):'')})+
      lineBar(30,91,178,v,55,teal,8)+r(4,i=>pick(1,k,i,[X(times[i]),91],mark([X(times[i]),91],times[i]>=v?jade:coral,4),6))+
      handle([X(v),114],3.2)+l(X(v),86,X(v),106,ochre,1.4)+txt(58,134,'10:00 到',74,ink,12)+txt(168,134,'选 '+T(times[k]),82,blue,12);
    return pairResult('最早可乘',first?T(first):'暂无',T(times[k])+' 班',times[k]<v?'差 '+(v-times[k])+' 分':'余 '+(times[k]-v)+' 分',g,
      '10:00 到站，加 '+v+' 分钟，最早 '+T(v)+' 能换乘。'+(first?'这四班中最早赶得上 '+T(first)+'。':'四班均已错过。')+'当前选择 '+T(times[k])+'。按发车时刻不早于换乘完成时刻判断。',
      '先选甲到乙，再由乙到丙。10:00 到，至少要 20 分钟，10:10 和 10:15 赶不上，10:25 是可选班次中最早的。',rail(0,v,5,55));
  });
  move('geography.xiang8-upper-land-share','耕地比重低，耕地一定少吗','甲县面积不变，拖动乙县总面积。每格 50 公顷，两县分别取本县土地总面积为整体。',2000,1000,2500,500,v=>{
    const g=plate()+r(2,i=>{
      const x=30+i*94,n=i?v/50:20;
      return r(n,j=>b(x+(j%5)*14,30+Math.floor(j/5)*8,13,7,i?(j<n*.3?jade:smoke):j<n*.4?jade:smoke,1,paper,.5))+
        txt(x+31,128,i?'乙 30%':'甲 40%',75,ink,13);
    });
    return [g,'耕地面积','甲 400 公顷','乙 '+.3*v+' 公顷',changeUnit(.3*v-400,' 公顷','乙多','乙少'),
      '绿色格是耕地。甲总面积 1000 公顷，耕地 400 公顷。乙总面积 '+v+' 公顷，耕地 '+.3*v+' 公顷，耕地比重始终更低。'];
  },'整圆指本县全部土地。甲 1000×40%＝400 公顷，乙 2000×30%＝600 公顷，乙多 200 公顷。','公顷','乙县土地');
  add('geography.xiang8-upper-mineral-categories','按用途分矿种，再查储量进度','点矿种看用途，再拖动蓝格查看全地区已经查明储量的矿种数。两个任务的口径分开。',[R('已查明储量',15,40,31,'种'),C('矿种',['煤','铁矿','石油'])],(v,k)=>{
    const g=plate()+r(3,i=>tap(1,i,tile(26+i*63,24,59,26,['煤','铁矿','石油'][i],(i===1)===(k===1)?sun:ice)))+
      grid(31,60,18,10,4,(x,y,j)=>b(x,y,16,16,j<v?blue:smoke,4,paper,.6));
    return pairResult(k===1?'金属矿产':'能源矿产','发现 40 种','查明 '+v+' 种','未查明 '+(40-v)+' 种',g,
      ['煤与石油同属能源矿产。','铁矿属于金属矿产。','石油与煤同属能源矿产。'][k]+'另一份统计中每格一种，蓝格是查明储量的子集，未查明的有 40−'+v+'＝'+(40-v)+' 种。',
      '煤、石油同类。40 个已发现矿种中 31 个查明了储量，未查明的为 40−31＝9 种。',rail(0,v,15,40));
  });
  add('geography.xiang8-upper-network-development','线路延长与列车提速分开看','拖动同一起讫点的运行时间，再点选是否增开支线。新点表示新增可达县城，路线只示意连接关系。',[R('运行时间',90,270,150,'分钟',15),C('网络',['原干线','加开支线'])],(v,k)=>{
    const pts=[[35,79],[98,69],[190,88],[140,33],[150,118]];
    const g=plate(mint)+peak(61,56,29)+p('M20 95Q104 79 144 96T217 109','none',water,5)+
      trail(pts.slice(0,3),jade,4)+(k?trail([pts[3],pts[1],pts[4]],blue,3.5):'')+
      r(5,i=>house(...pts[i],i<3||k?orange:grey,.78))+pointTag(49,117,'起点',ink,42)+
      pointTag(187,53,'终点',ink,43)+txt(101,133,'可达 '+(k?5:3)+' 点',85,ink,12);
    return pairResult('同一路程','原 4 小时','现 '+formatTime(v),changeUnit(v-240,'分','多','少'),g,
      '同一路程原为 240 分钟，现为 '+v+' 分钟，'+changeUnit(v-240,'分钟','多用','少用')+'。'+(k?'新支线接通两个灰色县城，显示覆盖范围扩大。':'只看时间缩短不能断言可到达的县城增多。'),
      '4 小时减 2 小时 30 分等于 90 分钟。说明覆盖面扩大，需查可达县城、线路和站点变化。',rail(0,v,90,270));
  });
  add('geography.xiang8-upper-smart-factory','单件省了，总量会翻倍吗','拖动单件成本，切换到产量翻倍的用电试算。电量用原单耗的百分比表示，和货币不混算。',[R('新值',20,100,60,'' ,5),C('比较',['单件成本（元）','新单耗（%）'])],(v,k)=>{
    const a=k?100:80,z=k?2*v:v,unit=k?'%':'元';
    const q=bars([a,z],['原','新'],{max:k?200:100,values:false,paint:i=>shades[i]});
    const g=q.g+pointer([q.X(1),q.Y(z)],q.s*(k?2:1));
    return pairResult(k?'总用电指数':'单件成本','原 '+a+unit,'新 '+z+unit,z===a?'持平':(z<a?'降 ':'升 ')+pct(Math.abs(z-a),a,2),g,
      k?'产量翻倍，新单耗是原来的 '+v+'%，总用电是原来的 '+z+'%。单耗需低于原来的一半才会降低总用电。':'成本从 80 元变为 '+v+' 元。'+(v===80?'保持不变。':'以原值 80 元为分母，'+(v<80?'降幅':'增幅')+'为 '+pct(Math.abs(v-80),80,2)+'。'),
      '成本降幅 (80−60)÷80＝25%。另一例总用电要用单件耗电乘产量，产量翻倍时还需核对单耗降低了多少。',rail(0,v,20,100));
  });
  add('geography.xiang8-upper-stacked-disasters','读分段柱，不能把上端当段长','拖动旱灾段上端，读取两端刻度。点开模拟次年对照，看总量减少时水灾段能否更长。',[R('上端刻度',9,18,15,'万公顷'),C('对照',['原题柱','模拟次年'])],(v,k)=>{
    const Y=n=>115-n*4.9;
    const g=plate()+r(7,i=>l(48,Y(i*3),212,Y(i*3),smoke,1)+txt(32,Y(i*3)+4,i*3,24,ink,11))+
      r(k?2:1,i=>{const x=i?162:95,a=i?8:6,h=i?13:v;
        return b(x-19,Y(a),38,a*4.9,blue,1)+b(x-19,Y(h),38,(h-a)*4.9,ochreLight,1)+
          (i?'':pointer([x,Y(h)],4.9))+txt(x,134,i?'次年':'首年',62,ink,13)});
    return pairResult('万公顷','首年旱 '+(v-6),'首年水 6',k?'次年水 8':'总段高 '+v,g,
      '首年棕色旱灾段 '+v+'−6＝'+(v-6)+' 万公顷。'+(k?'次年水灾增到 8，旱灾为 5，总量 13，比首年'+changeUnit(13-v,'万公顷')+'。':'蓝色段按水灾示意，其余类型在本例省略。'),
      '从刻度 6 到 15，段长是 15−6＝9 万公顷。若其他项的减少超过水灾的增加，即使水灾段变长，总量也会减少。',rail(0,v,9,18));
  });
  add('geography.xiang8-upper-water-efficiency','同样的收成，哪块田用水少','拖动乙田总用水，先按等面积等产量比较，再试着少种一半。缩种示例假设单位面积产量不变。',[R('乙田用水',30,100,70,'吨',5),C('乙田情况',['同面积同产量','面积和产量减半'])],(v,k)=>{
    const g=plate()+r(2,i=>{
      const x=27+98*i,n=i?v:90;
      return field(x,31,i&&k?39:78,50)+r(i&&k?2:4,j=>rice(x+11+j*18,55,.81))+
        lineBar(x,99,78,n,100,blue,12)+(i?handle([x+.78*n,99],.78):'')+txt(x+39,125,(i?'乙 ':'甲 ')+n+' 吨',84,ink,12);
    });
    const z=v*(k?2:1);
    return pairResult('按相同产出','甲 90 吨','乙折为 '+z+' 吨',z===90?'效率相同':(z<90?'乙':'甲')+'效率高',g,
      (k?'乙田产量只有甲田一半，按相同产量折算，用水为 '+v+'×2＝'+z+' 吨。':'两田产量相同，乙比甲用水'+changeUnit(v-90,'吨','多','少')+'。')+'比较方式还应控制作物、天气、面积等条件。',
      '同面积同产量，乙用 70 吨少于甲的 90 吨，乙用水效率更高。村里种植面积也缩小时，不能只比总用水。',rail(0,v,30,100));
  });
  add('geography.xiang8-upper-yangtze-river-profile','沿干流滑动，看海拔怎样下降','沿长江读图的思路，拖动剖面取样线。两组题中河段为示意，连线假设均匀下降，不代表实际长江测量。',[R('里程比例',0,100,50,'%',5),C('河段',['看落差','甲 100 km','乙 300 km'])],(v,k)=>{
    const start=k?300:900,end=k?0:200,drop=start-end,x=31+v*1.72,y=37+v*.68;
    const g=plate(sky)+peak(58,81,36)+peak(85,94,39)+flatProfile([[29,37],[203,105],[218,106]],137,'#adc68c')+
      trail([[31,37],[203,105]],river,4)+house(164,88,coral,.8)+dashed([x,27],[x,116],blue)+
      txt(69,29,start+' m',76,ink,12)+txt(187,130,end+' m',66,ink,12)+
      sliderPoint([x,y],1.72)+txt(74,126,k?'已行 '+v*riverLength(k)/100+' km':'已过 '+v+'%',100,ink,12);
    return pairResult('全段落差',drop+' 米','模拟点海拔',start-drop*v/100+' 米',g,
      k?'河段长 '+riverLength(k)+' 千米，下降 300 米，平均每千米下降 '+(300/riverLength(k))+' 米。图宽统一显示全段比例。':'上端海拔 900 米，下端 200 米，全段落差 700 米。题中未给河段长度，不能求单位距离的平均落差。',
      '900−200＝700 米。同降 300 米时，100 千米的甲段平均每千米降 3 米，300 千米的乙段每千米降 1 米，甲更陡。',rail(0,v,0,100));
  });
  const riverLength=k=>k===1?100:300;

  add('geography.china-local-environment-survey-sampling-and-action-evidence','同一时段，哪一段路缺树荫','点选路段，给同一时刻的街区示意图叠加阴影和匿名问卷。每段分作 6 格，记录只用模拟计数。',[C('调查路段',['西片','广场','东片']),C('证据',['树荫实测','广场问卷','分区调查'])],(v,k)=>{
    const cover=[1,4,2],samples=[8,12,10],n=cover[v];
    const g=plate(mint)+r(3,j=>{const x=29+61*j;
      return tap(0,j,b(x,24,58,109,j===v?sun:fog,6,j===v?ochre:smoke,1)+
        r(6,i=>b(x+21,30+i*15,26,14,i<cover[j]?'#57967f':paper,1))+
        r(cover[j],i=>tree(x+15,43+i*15,.41))+
        r(j+1,i=>person(x+34,118-i*16,blue,.34))+
        txt(x+29,130,k===0?cover[j]+'/6':k===1?(j===1?'30 份':'未访'):samples[j]+' 份',54,ink,12));
    });
    return pairResult(['西片','广场','东片'][v],['阴影 '+n+' 格','只访广场','本区 '+samples[v]+' 份'][k],k?'匿名作答':'日晒 '+(6-n)+' 格',k===1?'样本偏单一':'分点核查',g,
      ['绿格为有树荫的路段。当前片区日晒 '+(6-n)+' 格，还需按相同时段记录步行使用情况。','即使有 30 份回答，也仅来自广场活动者，无法代表整片社区。','同样 30 份问卷覆盖三个片区，还要兼顾不同使用者和时间，保留匿名，不收集无关身份信息。'][k],
      '实测应选有代表性的路段、相同类型的时段，把日晒、树荫和步行情况标到底图。问卷需覆盖不同片区和使用者。',rows(['西片','广场','东片'],v));
  });
  add('geography.china-weather-and-geologic-hazard-cascade-mapping','一场雨，沿沟来水和坡面滑动怎样分','点选上游位置，再逐层打开地形和水道。示意图只讨论证据关系，不作实际风险判断。',[C('降雨位置',['主沟上游','隔岭支沟']),C('观察',['起伏','沟谷来水','坡面条件'])],(v,k)=>{
    const pts=[[62,55],[79,72],[76,91],[116,104],[120,119],[154,131]];
    const g=plate('#d1e4bf')+r(4,j=>p('M'+(24+6*j)+' 120Q'+(31+2*j)+' 63 '+(93+7*j)+' 116','none',ochreLight,1.1))+
      p('M77 26L127 61L125 80L164 92L202 134','none',sand,23)+
      wire([[77,26],[127,61],[125,80],[164,92],[202,134]],ochre,1.5,'4 3')+
      peak(103,45,21)+peak(131,76,23)+peak(172,110,25)+
      wire(pts,river,2)+wire([[172,48],[180,65],[207,79],[217,112]],river,2)+
      (k===1&&!v?wire(pts.slice(0,5),blue,4)+arrow(pts[1],pts[2],deep):k===1?arrow([180,65],[207,79],deep):'')+
      tap(0,0,cloud(54,42,.8))+tap(0,1,cloud(172,42,.8))+rain(v?156:37,47,5)+
      house(105,117,coral,.79)+pointTag(49,121,'低地村点',ink,59)+
      (k===2?d(132,79,15,'none',coral,2)+pointTag(182,122,'陡坡',ink,48):'');
    return pairResult(['先查地形','沟谷路径','坡面条件'][k],v?'隔有山岭':'上游同沟',k===2?'土体资料？':'沿水系核查','不能预报',g,
      k===2?'降雨可能改变土体含水状况，是否引发滑动与陡坡、岩土等条件有关，不能推及所有坡面。':v?'示意雨区与村点隔着山岭，图上距离不能替代汇水路径。':'上游雨区和村点在同一沟谷，查等高线、支沟和来水路径。图示仅说明可能的联系。',
      '看沟谷低地是否与上游连通，还应结合发布的风险信息。持续降雨可能在特定坡面诱发滑动，各坡条件需分别核查。',rows(['主沟上游','隔岭支沟'],v));
  });
  add('geography.gded7-upper-climate','把一个雨多的冬天放回多年记录','拖动时间窗，向前多查几个冬季。每根柱子都是完整冬季的总雨量，虚线为当前窗口平均。',[R('取最近',1,30,5,'年'),C('末年',['含强降雨','假设无此雨'])],(v,k)=>{
    const years=rangeN(30).map(i=>i===29?(k?30:90):20+(i*13)%22);
    const avg=mean(years.slice(-v)),X=j=>28+j*6.2,Y=n=>114-.85*n;
    const g=plate()+b(X(30-v)-2,28,6.2*v,87,sky,3)+
      r(30,j=>b(X(j),Y(years[j]),4.8,114-Y(years[j]),j===29?orange:j<30-v?smoke:blue,1))+
      l(X(30-v),Y(avg),214,Y(avg),jade,2.3,'4 2')+l(26,114,215,114,ink,1.5)+
      handle([X(30-v),116],-6.2)+txt(49,134,'早',43,ink,12)+txt(186,134,'近年',55,ink,12);
    return pairResult('冬季毫米','末年 '+years[29],'近 '+v+' 年','均 '+number(avg,1),g,
      '模拟资料中最近 '+v+' 年冬季平均 '+number(avg,1)+' 毫米。把末年这场 60 毫米的大雨'+(k?'加回':'去掉')+'，均值会'+(k?'上升':'下降')+number(60/v,1)+' 毫米。窗口越短，单次事件影响越明显。',
      '判断通常是否少雨应查多年同季记录。一个冬季或一场大雨不能独自表明常年湿润，更不能用作气候分类的唯一证据。',rail(0,v,1,30));
  });
  add('geography.gded7-upper-green','一枚 A 代表几株木棉','点东西两侧区域，比较旧图和新版图例。图上方为北。新版只给出符号总数，图中位置仅作练习。',[C('选区',['全操场','西侧','东侧']),C('版本',['旧图一枚1株','新版一枚2株'])],(v,k)=>{
    const counts=k?[3,4]:[4,7],n=v?counts[v-1]:sum(counts);
    const g=plate(mint)+b(80,30,76,98,orange,30,paper,1.2)+b(87,37,62,84,leaf,24,paper,1.5)+
      l(87,79,149,79,paper,1.4)+d(118,79,10,'none',paper,1.4)+
      r(2,j=>{const x=26+j*140;return tap(0,j+1,txt(x+23,36,j?'东':'西',39,ink,12)+r(counts[j],i=>tile(x+23*(i%2),42+21*Math.floor(i/2),21,20,'A',!v||v-1===j?sun:fog,ink,13)))})+
      tap(0,0,pointTag(118,79,'操场',ink,46));
    return pairResult('木棉图例','共 '+n+' 枚','每枚 '+(1+k)+' 株','共 '+n*(1+k)+' 株',g,
      (k?'新版只给全图 7 个符号，东西分布为示意。':'旧图西侧 4 个、东侧 7 个符号。')+'所选范围 '+n+'×'+(1+k)+'＝'+n*(1+k)+' 株。',
      '旧图 7＋4＝11 株。新版每个 A 表示两株，7 个 A 共 14 株，分布信息需另查。',rows(['全操场','西侧','东侧'],v));
  });
  add('geography.gded7-upper-local','一句雨季谚语能用哪份记录核查','拖动月份查假设的多年平均降水，再改看一周的逐日观测。两图共用毫米单位，统计时段不同。',[R('查看月份',1,12,7,'月'),C('资料',['多年逐月','本周七天'])],(v,k)=>{
    const a=[8,10,15,22,35,95,140,102,65,31,14,10],weekly=[0,6,0,0,22,4,0],n=sum(weekly);
    const q=bars(k?weekly:a,k?'一二三四五六日'.split(''):months,{max:k?30:160,values:false,paint:i=>k?river:i===v-1?orange:blue});
    const g=q.g+(k?'':handle([q.X(v-1),q.Y(a[v-1])],q.step));
    return pairResult('降水 · 毫米',k?'本周共 '+n:v+' 月 '+a[v-1],k?'对照 '+v+' 月':'峰值在 7 月',k?'天气观察':'雨季线索',g,
      k?'这周共 '+n+' 毫米，不能直接同 '+v+' 月多年平均总雨量 '+a[v-1]+' 毫米比较。标题可以写“本周天气记录”，七天记录不足以判断雨季通常在哪几月。':'模拟多年资料显示 '+v+' 月平均降水 '+a[v-1]+' 毫米，六至八月较集中。应逐月对照谚语所指时段。',
      '谚语可作为待核查的线索，核对通常的雨季要用多年逐月资料。本周调查只支持本周天气说明。',rail(0,v,1,12));
  });
  move('geography.gded7-upper-rainmap','同是 600 毫米，哪个月雨最多','拖动月份，同步比较两座模拟城市的逐月柱高。横轴是月份，蓝柱为甲、绿柱为乙。',7,1,12,1,v=>{
    const a=[10,15,25,30,50,90,125,100,70,40,25,20],z=[...a.slice(6),...a.slice(0,6)],i=v-1;
    const q=bars([a,z],months,{max:140,values:false,lo:49,hi:218,selected:j=>i===j});
    const g=q.g+handle([q.X(i),q.Y(Math.max(a[i],z[i]))],q.step);
    return [g,v+' 月 · 毫米','甲 '+a[i],'乙 '+z[i],'相差 '+Math.abs(a[i]-z[i]),'两城全年都是 '+sum(a)+' 毫米。甲在七月、乙在一月达到峰值 125 毫米。'+v+' 月两地相差 '+Math.abs(a[i]-z[i])+' 毫米。'];
  },'同一城找雨量最多的月份，读逐月柱高。相同年总量可以分配在不同月份，判断雨季还要看月际变化。','月','月份');
  add('geography.gded7-upper-social','把人口密度和交通线叠在一起','点选图层和格网。每格等面积，颜色越深，模拟人口密度越大。每条交通线只说明经过位置。',[C('图层',['密度','交通','叠加']),R('格网编号',1,18,8,'号')],(v,n)=>{
    const a=[30,240,36,85,40,200,410,376,550,257,109,296,15,67,60,130,386,65],route=[6,7,8,9,16,11],i=n-1;
    const P=j=>[40+31*(j%6),44+34*Math.floor(j/6)];
    const g=plate()+r(18,j=>{const [x,y]=P(j);return tap(1,j+1,b(x-15,y-16,30,32,v===1?ice:a[j]>=300?jade:a[j]>=100?grass:mint,2)+
      txt(x,y+1,j+1,24,v!==1&&a[j]>=300?paper:ink,11))})+
      (v?trail(route.map(j=>addV(P(j),[0,10])),coral,2.5):'')+d(...P(i),13,'none',ochre,2);
    return pairResult('第 '+n+' 格',v===1?'密度未显示':a[i]+' 人/km²',v===0?'交通未显示':route.includes(i)?'沿线':'不沿线',v===2?'同区叠读':'查看其他层',g,
      v===2?'第 '+n+' 格密度为 '+a[i]+' 人／平方千米，'+(route.includes(i)?'位于':'不在')+'交通沿线。叠读能看出部分重合，尚不能说明因果。':v?'线路位置与编号可读，居民疏密还要人口图。':'色深表示密度，数字是格网编号。人口集中区与交通线的关系需补交通图。',
      '查人口密度图找居民集中地区。研究沿线分布时应叠读范围和定位一致的交通线图，不能用聚落名代替人口密度。',rows(['密度','交通','叠加'],v));
  });
  inspect('geography.gded7-upper-symbols','核对断续线与三角旁的数字','点河道或山峰，回到图例核对符号。两处高程都以米为单位。',['常年河','时令河','山峰'],v=>{
    const g=plate(mint)+r(2,i=>{
      const x=55+113*i;return tap(0,2,peak(x,72,32)+polygon(regular(3,[x,41],8),v===2?coral:ink,paper,1)+txt(x+23,38,i?715:860,36,ink,12));
    })+tap(0,0,p('M20 89Q84 75 116 104T216 119','none',v===0?blue:river,v===0?5:2.6))+
      tap(0,1,wire([[114,37],[101,60],[128,74],[116,104]],v===1?blue:river,v===1?4:2.8,'7 6')+
        wire([[114,37],[101,60],[128,74],[116,104]],'transparent',15));
    return [g,'图例核对',['蓝色实线','蓝色断续线','三角形'][v],['常年河','时令河','860 − 715'][v],v===2?'差 145 米':'不表示水量',
      ['蓝色实线为常年河，线宽本身不表示实际水量。','断续线在图例中代表时令河，不是漏印。','峰旁数字按图例读作海拔米数。两峰高度相差 145 米。'][v]];
  },'蓝色断续线表示时令河。三角旁数字指山峰海拔，860−715＝145 米。',1);

  const office=(x,y,n,shop=false)=>at(x,y,b(-12,-n*11-4,24,n*11+4,shop?warm:paper,2,deep,1.1)+
    r(n,j=>r(3,i=>b(-9+i*7,-(j+1)*11,4.6,6,shop?ochre:blue,1)))+
    (shop?r(5,j=>b(-14+j*5.6,-12,5.6,6,j%2?paper:coral,1)):'')+b(-4,-7,8,7,deep,1));
  move('geography.gded7-upper-transform','沿千灯湖看同一位置怎样改变','拖动分界线逐块切换前后示意。线左为新照片，线右为旧照片。地块为课堂模拟，不能据格数估算真实面积。',3,0,6,1,v=>{
    const x=26+31*v;
    const g=plate(sky)+cloud(76,38,.7)+d(174,39,10,gold)+
      p('M18 73Q48 59 77 78T148 65Q185 45 220 88V114H18Z',grass)+
      b(19,111,200,26,water,4)+swell(40,126,4)+swell(151,120,3)+
      r(6,j=>{const x=41+j*31;return j<v?(j===2?tree(x,99,.7):office(x,99,1+(j*5)%4,j%3===0)):
        field(x-13,78,27,23,sun,ochre)+rice(x,74,.75)})+road(25,103,189)+
      l(x,22,x,132,night,2.1)+sliderPoint([x,60],31);
    return [g,'同址对照','新图 '+v+' 块','旧图 '+(6-v)+' 块','职业未记录',
      v?'沿道路与水岸对齐位置，能核对商场和办公楼等用地变化。片区建筑变化不能说明每个居民的职业。':'先看旧图位置，向右揭开对应的新图。图中只有土地用途，没有就业记录。'];
  },'同一地点由田地变为商场或办公用地，为服务业用地增加提供线索。判断全村职业变化应另查有代表性的就业记录。','块','揭开新图');
  const sameTown=(x,y,hot,mis,unitText)=>{
    const col=hot?warm:sky;
    return b(x,y,91,100,col,5)+p('M'+x+' '+(y+81)+'q22-44 42-20t49 4v35h-91Z',hot?'#eab790':pool)+
      wire([[x+3,y+21],[x+33,y+34],[x+57,y+28],[x+86,y+39]],jade,1.8,'4 3')+
      wire([[x+4,y+69],[x+37,y+57],[x+73,y+77],[x+86,y+68]],deep,1.4,'4 3')+
      r(2,j=>{const point=[x+25+39*j,y+29+40*j];return mark(point,j===mis?coral:grey,4)+(j===mis?d(...point,9,'none',ink,1.3):'')+
        txt(point[0]+(j? -19:19),point[1]+5,j?'乙':'甲',22,ink,12)})+
      pointTag(x+46,y+48,unitText,ink,71);
  };
  inspect('geography.gded7-upper-twomaps','锁住同一城市，两个点能相减吗','点选两幅月均温图中的参照方式。甲为原题虚构城市，图中位置仅作示意。读北京时采用相同的定位方法。',['同点甲','换到乙','回看位置'],v=>{
    const g=txt(68,30,'一月',64,ink,13)+txt(168,30,'七月',64,ink,13)+
      sameTown(23,36,true,0,v===2?'定位甲':'24℃')+sameTown(123,36,false,v===1?1:0,['12℃','另地','定位甲'][v]);
    return [g,'城市对齐','一月 · 甲',v===1?'七月 · 乙':'七月 · 甲',['一月高 12℃','地点不一致','再查图例'][v],
      ['甲城一月 24℃，七月 12℃，24−12＝12℃，一月较高。','七月落在乙地，不能和甲地一月的读数相减来描述同一城市。','读北京时同样要先固定两图上的北京位置，再按图例读出月平均气温。'][v]];
  },'对照同一地点、同一指标再作差。练习中虚构城市一月比七月高 12℃，该数据不能套到北京。');
  add('geography.gded8-upper-nature','把地形和河流补给分层看','点地图看群山环绕，改看逐月降水，拖动月份查找雨水补给线索。柱高是示意雨量，不能直接当河流量。',[R('月份',1,12,7,'月'),C('图层',['地形与水系','逐月降水'])],(v,k)=>{
    const a=[15,12,19,24,30,50,95,85,48,20,19,11];
    const q=bars(a,months,{max:100,values:false,paint:i=>i===v-1?orange:river});
    const g=k?q.g+handle([q.X(v-1),q.Y(a[v-1])],q.step):
      plate(mint)+r(12,j=>{const p=orb(30*j,1,[0,0]);return peak(118+p[0]*79,90+p[1]*38,18+j%3*4)})+
      p('M84 58Q139 61 116 88T145 136','none',river,5)+house(97,95,ochre,.8)+
      rain(92,64,1+Math.round(a[v-1]/15));
    return pairResult(k?'降水资料':'地形资料',k?v+' 月':'群山环绕',k?a[v-1]+' 毫米':'内部较低',k?'另查流量':'看雨水补给',g,
      '模拟 '+v+' 月降水 '+a[v-1]+' 毫米。'+(k?'雨量有季节差异，若以降雨补给为主，需进一步对照同期河流水量。':'群山环绕说明地表起伏。解释水量季节变化，还应打开降水资料。'),
      '地形特征可描述群山环绕。河流水量的季节变化要优先核查逐月降水，并考虑其他补给与调蓄条件。',rail(0,v,1,12));
  });
  add('geography.gded8-upper-road','向西行，终点比出发点高多少','从左边东部沿海向右边西部高原读行程剖面。切换练习路段，拖动记录点，观察上升后回落。',[R('沿途第几站',1,3,2,'站'),C('资料',['三站练习','318 国道概览'])],(v,k)=>{
    const i=v-1,n=[800,2200,1900],pts=[[37,102],[119,41],[202,54]],q=k?[[37,115],[119,84],[202,42]]:pts;
    const g=plate(sky)+flatProfile(k?[[18,115],[37,115],[78,106],[90,77],[106,98],[119,84],[141,59],[151,70],[170,37],[186,49],[202,42],[218,44]]:pts,136,sand)+
      trail(q,ink,3)+r(3,j=>{const [x,y]=q[j];return mark(q[j],night,4)+txt(x,y-14,k?['上海','沿途','高原'][j]:n[j]+' m',72,ink,12)})+
      txt(53,132,'东 →',50,blue,12)+txt(182,132,'→ 西',50,blue,12)+sliderPoint(q[i],82);
    return pairResult(k?'概略地势':'站点记录',k?['沿海低地','局部起伏','青藏高原'][i]:n[i]+' 米',k?'总体升高':'比起点',k?'不等于单调':sign(n[i]-800)+' 米',g,
      k?'沿 318 国道从上海向西至青藏高原，地势总体升高。中途有起伏，示意站间不作里程或海拔估算。':'本站 '+n[i]+' 米，比起点'+changeUnit(n[i]-800,'米','高','低')+'。'+(i===2?'末段下降 300 米，终点仍高于起点。':'还要看终点，最高海拔不能当净增量。'),
      '从东部低地到西部高原总体升高。另一例终点比起点高 1900−800＝1100 米，先升后降不影响起讫差。',rail(0,v,1,3));
  });
  add('geography.humidity-versus-heat','两套分区，锁住点位再换图','在两张范围相同的示意图间切换。点选甲乙两地，观察同一温度带能否对应不同干湿区。',[C('查看',['温度带','干湿区','叠读']),C('点位',['甲地','乙地'])],(v,k)=>{
    const waterBound=[[124,24],[113,44],[120,74],[137,96],[120,132]];
    const g=plate(v===0?warm:mint)+(v?polygon([[21,24],...waterBound,[21,132]],sand,'none',0)+wire(waterBound,blue,2.3):'')+
      (v!==1?l(24,53,214,53,coral,1.7,'5 2')+l(24,111,214,111,coral,1.7,'5 2')+'':'')+
      r(2,j=>pick(1,k,j,[68+105*j,81],mark([68+105*j,81],ink,4)+txt(68+105*j,101,j?'乙':'甲',29,ink,12),10))+
      (v?r(2,j=>pointTag(69+j*102,39,j?'半湿润':'半干旱',ink,63)):pointTag(118,67,'暖温带',ink,65));
    return pairResult(k?'乙地':'甲地',v===1?'热量另查':'暖温带',v===0?'水分另查':k?'半湿润':'半干旱',v===2?'红线示温度带界':'切换图层',g,
      v===0?'两点都在示意暖温带。这个分类说明热量条件，不能直接判断干湿。':(k?'乙为示意半湿润区。':'甲为示意半干旱区。')+'干湿地区要看水分条件，蓝线为两类水分区示意边界。',
      '判断半干旱区查干湿地区图。即使甲乙同属暖温带，水分条件也可能不同。',rows(['温度带','干湿区','叠读'],v));
  });
  add('geography.pair-map-information-with-an-on-site-observation','图上看得见入口，看得出人流吗','先沿公园图找饮水点，再切换阅览室观察记录。拖动窗口，检查能否直接对比两个入口的计数。',[R('乙入口记录时长',5,20,15,'分钟',5),C('资料',['公园导览','入口计数','错开时段'])],(v,k)=>{
    const g=k?plate()+r(2,i=>{
      const x=33+94*i,n=i?2*v:24;
      return office(x+37,61,2)+r(20,j=>d(x+7*(j%10),72+9*Math.floor(j/10),2.4,j*2<n?blue:smoke))+lineBar(x,95,76,n,40,i?teal:blue,12)+txt(x+36,124,(i?'乙 ':'甲 ')+n+' 人',71,ink,13);
    }):plate(mint)+trail([[33,116],[59,110],[90,44],[182,74],[194,116]],ochre,5)+
      tree(47,78,.77)+tree(122,97,.63)+tree(153,54,.71)+house(33,116,orange,.73)+drop([88,43],blue)+drop([180,74],blue)+
      pointTag(132,28,'饮水点',blue,61)+pointTag(90,124,'入口',ink,51);
    const ok=k===1&&v===15;
    return pairResult(k?'模拟入口记录':'图例定位',k?'甲 15 分 24 人':'入口与步道',k?'乙 '+v+' 分 '+2*v+' 人':'2 个饮水点',k?ok?'乙多 6 人':'窗口未对齐':'计数窗 '+v+' 分',g,
      k?(ok?'同一时间起、同样 15 分钟、只数进门者，乙入口人次较多。':k===2?'即使时长相同，午休前后错开取样也可能带来差异。':'统计时长不同。把乙也调为 15 分钟，同步核对。'):'蓝滴标出步道饮水点。排队情况和水流大小要另查现场记录。另一个入口计数任务当前预设观察 '+v+' 分钟。',
      '地图可以选定观测点。核对哪个入口更忙，应两处同步计数，保持观察时长和进门口径相同。',rail(0,v,5,20));
  });

  add('geography.regional-evidence-reclamation-turn','湿地恢复，所有稻田都消失了吗','沿“北大荒”材料的时间顺序，拖动恢复格数，比较开垦后和部分恢复的模拟地块。',[R('部分恢复',0,6,4,'格'),C('核对指标',['土地用途','蓄水与候鸟'])],(n,k)=>{
    const g=plate()+grid(23,29,32,6,3,(x,y,i)=>{
      const wet=i>=12-n;
      return wet?b(x,y,30,30,water,3)+swell(x+6,y+21,1)+(k?at(x+14,y+10,p('M-10-3Q-4-4 0 1Q5-5 10-4','none',ink,1.6)):''):
        field(x,y,30,30,sun,ochreLight)+rice(x+15,y+16,.75);
    });
    return pairResult('用途示意','稻田 '+(12-n)+' 格','湿地 '+(6+n)+' 格',k?'功能待查':'恢复 '+n+' 格',g,
      k?'鸟形只提示需要记录的对象，不能按图标数量推断种群。检验功能要补同口径蓄水记录、同季候鸟停歇记录。':'模拟开垦后有 12 格稻田，部分恢复后仍有 '+(12-n)+' 格。湿地保护可以和粮食生产并存。',
      '地方记录从扩大耕作转向部分湿地保护，不等于整个地区停止种粮。粮食产量也不能直接代表调蓄和栖息功能。',rail(0,n,0,6));
  });
  inspect('geography.switch-between-land-use-composition-and-location-maps-by-question','整片占比能不能填进未知地块','参照第 13 页图 B 和图 C 的分工看模拟资料。图 B 是 2019 年土地利用构成，以下数值不是原图实测。',['构成图','分布图','资料暂缺'],v=>{
    const gridMap=grid(34,25,28,6,4,(x,y,i)=>{
      const fill=i===16?grey:i%5<2?teal:i%5===2?grass:sand;
      const g=sq(x,y,27,fill,paper,.9);
      return i===16?tap(0,2,g+txt(x+13,y+20,'？',24,paper,16)+(v===2?sq(x-2,y-2,31,'none',coral,2):'')):g;
    });
    const g=v===0?pie([40,25,35],0,[82,77],51,[teal,grass,sand])+
      key(176,49,'林 40%',teal,78)+key(176,80,'草 25%',grass,78)+key(176,112,'其余 35%',sand,79):gridMap;
    return [g,['构成模拟','位置示意','缺测地块'][v],['林多 15 个','深绿林地','未知不等于零'][v],['百分点','浅绿草地','比例不能填'][v],v?'问号待查':'统计范围内',
      ['构成例中林地 40%、草地 25%，可以直接比重。两个图例各自独立。','分布例中深绿标林地、浅绿标草地，点灰格核查资料状态。','暂缺地块的实际类型未给，不能按统计范围内林地的比例给这个位置涂色。'][v]];
  },'第 13 页图 B 适合比较构成份额，图 C 适合查分布位置。标为资料暂缺的区域应保留未知。');
  add('geography.trace-a-cascade-along-a-river-instead-of-by-map-proximity','让水滴按干流顺序经过各站','按图 10.3 读干流节点的方法，拖动水滴，留意弯道和支流汇入口。站间进度不代表实际里程。',[R('顺流进度',0,100,40,'%',5),C('干流图',['甲乙丙','丙在支流'])],(v,k)=>{
    const pts=[[39,46],[104,36],[161,50],[196,80],[164,120],[104,111],[64,85],[35,100]],u=v*.07;
    const P=[sample(pts.map(P=>P[0]),u),sample(pts.map(P=>P[1]),u)];
    const visited=u<2?'甲':u<6?'甲 → 乙':'甲 → 乙 → '+(k?'丁':'丙');
    const g=plate(mint)+peak(120,90,29)+
      (k?wire([[194,120],[181,113],[164,120]],river,3)+named([193,120],'丙',9,7):'')+
      trail(pts,blue,6)+wire([...pts.slice(0,Math.floor(u)+1),P],water,4)+
      arrow([111,39],[134,45],deep)+arrow([132,116],[113,112],deep)+
      named(pts[0],'甲',7,16)+named(pts[2],'乙',4,-16)+named(pts[6],k?'丁':'丙',-18,-6)+
      (k?txt(152,103,'汇合',43,ink,12):'')+waypoints(pts,pts.map((_,i)=>100*i/7),drop(P,coral,1)+d(...P,16,'transparent'))+
      txt(113,131,'干流方向随箭头',107,ink,12);
    return pairResult('已过站点',visited,k?'丙在支流':'丙在干流',k?'不折入支流':'先经过乙',g,
      '沿干流已过 '+visited+'。'+(k?'丙站位于支流，汇入口在乙丁之间，走干流不用进入支流。':'甲、丙的文字离得近，沿水道仍要先过乙。'),
      '顺着干流和箭头逐站核对标记。第一图甲到丙先经乙，第二图干流依次是甲、乙、丁。',rail(0,v,0,100));
  });
  add('geography.use-a-common-location-and-legend-when-comparing-two-monthly-isotherm-maps','从等温带读出的是范围还是点值','按图 5-10 和图 5-11 的对照方法，试着给同一点挑两组都符合色带的数。两个读数只是假设值。',[R('假设一月',1,9,4,'℃'),R('假设七月',21,29,27,'℃')],(v,k)=>{
    const X=n=>32+n*5.8;
    const g=plate()+r(2,i=>{
      const y=48+i*54,a=i?20:0,h=i?k:v;
      return l(32,y,206,y,smoke,3)+b(X(a),y-9,58,18,i?ochreLight:pool,3)+handle([X(h),y],5.8,i)+
        txt(X(a),y+25,a,24,ink,12)+txt(X(a+10),y+25,a+10,28,ink,12)+
        pointTag(i?77:160,y,i?'七月示例 '+k+'℃':'一月示例 '+v+'℃',ink,104);
    });
    return pairResult('甲地同点','一月 0–10℃','七月 20–30℃','试差 '+(k-v)+'℃',g,
      '两个试填值都位于原区间，试算七月比一月高 '+(k-v)+'℃。再移动金点，差值能变而七月更暖的判断不变。虚构试值不是测站记录。',
      '先固定同一城市，再按两幅图的图例读月均温区间。0–10℃ 与 20–30℃ 不重叠，可以判断七月较暖。精确差值还要温度表。',rail(0,v,1,9));
  });
  inspect('geography.xiang8-upper-thermal-belt-location','热量相近，作物条件就齐了吗','逐层打开两村资料。共同底色表示同属暖温带，田、水与土壤只作条件示意，不能由图直接下种植结论。',['热量','水分','土壤与灌溉'],v=>{
    const g=plate(sun)+r(2,i=>{
      const x=27+i*96;
      return house(x+17,60,shades[i],.85)+d(x+66,39,9,gold)+field(x,75,84,40,i?sand:mint,i?ochreLight:teal)+
        (v?rain(x+34,59,i?1:3):'')+(v===2?(i?pointTag(x+40,94,'待核对',coral,62):l(x,118,x+84,118,river,5)): '')+
        txt(x+40,132,i?'乙村':'甲村',44,ink,12);
    });
    return [g,'同属暖温带',['热量相近','示意雨量有别','土壤与灌溉'][v],v===2?'乙缺资料':'还需查条件','不能照搬',
      ['温度带只说明热量类别，甲乙村的水分、土壤资料尚未给出。','模拟中两地降水不同，仅凭同一温度带无法判断水分是否合适。','甲的蓝线示意灌溉渠。乙的灌溉、土壤情况待查，甲能种植不等于乙也一定可以。'][v]];
  },'温度带图用于概括热量条件。判断具体作物在另一地的条件，还需查降水、土壤、灌溉等。');

  return labs;
})();
