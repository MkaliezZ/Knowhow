// All source records are supplied explicitly by the individual activities.
// Keep measured values separate from inferred and unavailable values.
const biology873Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('biology873');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'biology-873-'+id.slice(8),question,controls,check,(values,show)=>{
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
  const addV=([x,y],[u,v])=>[x+u,y+v],sub=([x,y],[u,v])=>[x-u,y-v],times=([x,y],k)=>[x*k,y*k];
  const distance=(a,q=[0,0])=>Math.hypot(...sub(a,q)),mix=(a,q,f=.5)=>addV(a,times(sub(q,a),f));
  const polar=(P,h,a)=>addV(P,[h*cos(a),h*sin(a)]);
  const arcPath=(O,h,a,q,c=blue,sw=2.3,area=false)=>{
    const A=polar(O,h,a),B=polar(O,h,q);
    return p((area?'M'+O+'L':'M')+A+'A'+h+' '+h+' 0 '+(Math.abs(q-a)>180?1:0)+' '+(q>a?1:0)+' '+B+(area?'Z':''),area?c:'none',area?'none':c,sw);
  };
  const seg=(A,B,c=ink,sw=2.3,dash='')=>l(...A,...B,c,sw,dash);
  const mark=(P,c=ink,h=3)=>d(...P,h,c,paper,1);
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
  const ellipse=(x,y,u,v,col,stroke=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.7"/>';
  const sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const pales=[mint,sky,warm,'#eedff8'];
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const boxPoints=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');
  const dottedPath=(pts,col=muted)=>wire([...pts,pts[0]],col,1.6,'4 3');
  const pairResult=(heading,l1,l2,l3,svg,summary,why,footer='')=>[board(heading,l1,l2,l3,svg)+footer,summary,why];

  const shades=[blue,teal,ochre,violet,'#966565','#506789'],tints=[sky,mint,sun,'#eddff6','#efcdca','#d8e1f2'];
  const rangeN=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
  const maxOf=a=>Math.max(...a),minOf=a=>Math.min(...a),mean=a=>sum(a)/a.length;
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

  // Reuse the same controls for animation, keyboard exploration and dragging.
  // Pause promptly on manual input. A local voice is the only speech source.
  const sayLife=s=>s.replace(/≌/g,'全等于').replace(/∽/g,'相似于').replace(/△/g,'三角符号').replace(/∠/g,'角').replace(/⊥/g,'垂直于').replace(/∥/g,'平行于').replace(/∶/g,'比').replace(/([A-Z])(?=[A-Z])/g,'$1 ').replace(/(\d+)\/(\d+)/g,'$2分之$1').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1')
    .replace(/(\d+):(\d{2})(?!\d)/g,'$1时$2分').replace(/([＋+×÷−＝≈＞＜])/g,
      c=>({'＋':'加','+':'加','×':'乘','÷':'除以','−':'减','＝':'等于','≈':'约等于','＞':'大于','＜':'小于'})[c])
    .replace(/cm³/g,'立方厘米').replace(/dm³/g,'立方分米').replace(/m³/g,'立方米').replace(/cm²/g,'平方厘米').replace(/dm²/g,'平方分米').replace(/(\d)²/g,'$1的平方').replace(/km\/h/g,'千米每小时').replace(/m\/s/g,'米每秒')
    .replace(/℃/g,'摄氏度').replace(/km/g,'千米').replace(/cm/g,'厘米').replace(/m²/g,'平方米').replace(/°/g,'度');
  const withPlayback=(entry,first)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.biology873'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
      const toolbar=document.createElement('div'),status=document.createElement('span'),stepper=tools.querySelector('.project-row');
      const slider=stepper.querySelector('input'),choices=stepper.querySelectorAll('.project-choices button');
      toolbar.className='k-actions';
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
          const msg=new window.SpeechSynthesisUtterance(sayLife(entry.title+'。'+result.textContent));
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

  // All unscaled plans are schematics. For diagrams with data, preserve the
  // original denominators, units and measurement limits at each cursor stop.
  const water='#89c8df',river='#277bac',rock='#b9a187',sand='#f4dcab',ochreLight='#e9bd83',leaf='#62a772',deep='#215678';
  const plate=(color=ice)=>b(18,18,202,120,color,8);
  const peak=(x,y,h,col=rock)=>at(x,y,p('M-23 0L0-26L20 0Z',col)+p('M0-26L20 0H5L-2-13Z','#53432340')+
    p('M-9-16L0-26L9-14L3-16L0-13L-3-17Z',chalk),h/26);
  const swell=(x,y,n,c=paper)=>r(n,i=>p('M'+(x+15*i)+' '+y+'q3.75-4 7.5 0t7.5 0','none',c,1.35));
  const cloud=(x,y,s=1)=>at(x,y,p('M-15 0a6 6 0 1 1 0-12a9 9 0 0 1 17-3a7 7 0 0 1 11 3a6 6 0 1 1 0 12Z',paper),s);
  const drop=(P,c=blue,s=1)=>at(...P,p('M0-12Q-13 4 0 8Q13 4 0-12Z',c)+d(-2,1,1.5,paper),s);
  const pick=(index,active,value,P,art='',radius=13)=>{
    const selected=active===value;
    return tap(index,value,(selected?d(...P,radius+2,'#ffd54899',ochre,1.6):'')+art+d(...P,radius+7,'transparent'));
  };
  const field=(x,y,w,h,c=mint,stroke=leaf)=>b(x,y,w,h,c,3,stroke,.8)+r(4,i=>l(x+4,y+(i+1)*h/5,x+w-4,y+(i+1)*h/5,stroke,1.1));
  const delta=(v,up='增加',down='减少',equal='不变')=>v===0?equal:(v>0?up:down)+number(Math.abs(v));
  const changeUnit=(v,u,up,down)=>delta(v,up,down)+(v===0?'':u);
  const pointTag=(x,y,s,c=ink,w=53)=>b(x-w/2,y-10,w,20,paper,5)+txt(x,y+4,s,w-4,c,13);
  const lineBar=(x,y,w,val,max,color=jade,h=13)=>bgTrack(x,y,w,h,ice)+b(x,y-h/2,Math.max(0,w*val/max),h,color,3);
  const unitRow=(base,y,x,w,label,value,max,c=jade,suffix='')=>txt(x-base/2,y+5,label,base-4,ink,13)+
    lineBar(x,y,w,value,max,c)+txt(x+w+23,y+5,number(value,2)+suffix,43,c,13);
  const formatTime=n=>Math.floor(n/60)+'时'+(n%60?String(n%60).padStart(2,'0')+'分':'');

  // Biological observations are represented as annotated drawings. A hotspot
  // changes what can be read, never the stored exercise or its answer.
  const plum='#74417d',pink='#ffc3c3',rasp='#a24161',blush='#fbebed',plumice='#efe1f5',clay='#915d38',
    oak='#785536',lime='#cfe39f',saffron='#f6aa49',glass='#bce1e5',sea='#288d96',snow='#edf9fe';
  const oval=(x,y,rx,ry,fill,stroke='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  const shade=(opacity,art)=>'<g opacity="'+opacity+'">'+art+'</g>';
  const stroked=(path,color=ink,w=1.6,fill='none')=>p(path,fill,color,w);
  const glint=(x,y,s=3,c=ink)=>d(x,y,s,c)+d(x-s*.3,y-s*.4,s*.3,paper);
  const clickAt=(i,v,x,y,r=16)=>tap(i,v,d(x,y,r,'transparent'));
  const target=(i,v,choice,P,size=13)=>tap(i,choice,d(...P,size,'none',v===choice?gold:paper,v===choice?3:1.6)+
    d(...P,size+1,'transparent',v===choice?ochre:jade,.8)+d(...P,Math.max(size,17),'transparent'));
  const caption=(P,x,y,s,col=ink,w=68)=>seg(P,[x,y],col,1.2)+mark(P,col,3.2)+pointTag(x,y,s,col,w);
  const focus=(x,y,h=35)=>d(x,y,h+2,paper,ink,1.5)+d(x,y,h,snow,smoke,1.8);
  const lawn=(color=sky)=>plate(color)+p('M18 88Q71 72 118 89T220 85V131Q220 138 213 138H25Q18 138 18 131Z','#cee7b8')+
    p('M18 114Q90 127 150 104Q200 94 220 110V130Q220 138 212 138H26Q18 138 18 130Z','#a5ce9c');
  const leafBlade=(x,y,s=1,a=0,c=leaf)=>at(x,y,p('M0 0Q-20-20 0-34Q20-20 0 0Z',c,jade,1.2)+
    stroked('M0 0V-27M0-9L-6-16M0-17L6-23',jade,1),s,a);
  const flower=(x,y,s=1,c=pink)=>at(x,y,r(5,i=>oval(...polar([0,0],7.6,i*72-90),6,6,c,rasp,.75))+d(0,0,5,gold,ochre,.9),s);
  const grassBlade=(x,y,s=.7)=>at(x,y,stroked('M0 0Q-2-12-10-16M0 0L1-20M0 0Q5-13 11-14',jade,2),s);
  const hillside=(x,y,n)=>r(n,j=>grassBlade(x+j*14,y-(j%2)*4,.46+j%3*.07));
  const activeShade=(k,j)=>k===j?sun:fog;
  const portraitFrame=(x,y,w,h)=>b(x,y,w,h,sky,4,paper,2)+peak(x+w*.35,y+h-3,h*.6)+peak(x+w*.62,y+h-3,h*.43)+d(x+w*.74,y+h*.27,h*.1,gold);
  const butterfly=(x,y,s=1,c=orange)=>at(x,y,r(2,j=>at(0,0,
    p('M0-2Q-3-17-21-18Q-29-9-17 1Q-21 14-11 13Q-3 11 0 1Z',c,ink,1.6)+
    d(-15,-10,4,gold,ink,1.3)+d(-10,7,2,paper),1,j?180:0))+
    oval(0,0,2,12,night)+stroked('M0-10L-6-16M0-10L6-16',night,1.3),s);
  const bird=(x,y,s=1,color=blue,beak=gold)=>at(x,y,p('M-7 0L-23-5L-15 3L-22 8L-3 6Z',color,ink,1.1)+
    oval(-1,0,15,10,color,ink,1)+d(10,-8,8,color,ink,1)+p('M17-9L25-6L17-5Z',beak,ink,.7)+
    p('M4 0Q-2 8-17 3Q-6-11 4 0Z',paper)+glint(12,-10,1.9)+stroked('M-3 9L-4 15H-1M4 9L5 15H8',oak,1.4),s);
  const plumage=(x,y,s=1,color=sky,a=0)=>at(x,y,p('M0 12Q-22-2-10-27Q-5-39 0-46Q23-15 0 12Z',color,ink,1.2)+
    l(0,22,0,-36,ochre,1.4)+r(6,i=>stroked('M-9 '+(i*5-26)+'l9 7l8-6',blue,1)),s,a);
  const cells=(x,y,s=1,w=32,h=26,c=glass)=>at(x,y,oval(0,0,w,h,c,teal,1.8)+
    oval(w*.18,h*.18,.36*Math.min(w,h),.32*Math.min(w,h),violet,plum,1.2)+d(.18*w,.12*h,2,plumice)+
    r(7,i=>{const P=[w*.72*cos(51*i),h*.73*sin(51*i)];return oval(...P,2.3,1.4,jade)}),s);
  const bodyOutline=(x,y,s=1)=>at(x,y,d(0,-35,9,clay)+p('M-5-27L-8-21L-19-17L-23 7L-17 9L-10-6L-9 12L-12 42H-4L0 16L4 42H12L9 12L10-6L17 9L23 7L19-17L8-21L5-27Z',warm,oak,1),s);
  const archiveSheet=(x,y,w,h,items,active=-1,index=0)=>{
    const pitch=(h-12)/items.length;
    return b(x+2,y+2,w,h,smoke,5)+b(x,y,w,h,chalk,5,ochreLight,1)+r(items.length,i=>{
      const top=y+6+i*pitch;
      const el=tile(x+4,top,w-8,pitch-1,items[i],i===active?sun:chalk,ink,13);
      return active===-1?el:tap(index,i,el);
    });
  };
  const scope=(x,y,s=1)=>at(x,y,
    stroked('M-6 19Q-28 8-17-10Q-10-16-2-7',night,5)+
    at(1,-10,b(-4,-15,9,26,blue,2,night,1)+b(-6,-16,13,5,night,1)+b(-3,11,7,4,teal,1),1,26)+
    glint(-12,-2,5,orange)+b(-9,8,28,4,ink,1)+b(-15,21,34,6,night,2)+d(5,17,3,gold),s);
  const smallStem=(x,y,s=1)=>at(x,y,stroked('M0 0Q5-18 0-49',jade,3)+
    leafBlade(1,-15,.71,-55)+leafBlade(2,-24,.74,52)+leafBlade(0,-45,.46,0),s);
  const bulb=(x,y,h=17,c=gold)=>d(x,y,h,c)+r(12,i=>seg(polar([x,y],h+3,i*30),polar([x,y],h+6,i*30),ochre,1.4));
  const seed=(x,y,s=1,c=warm)=>at(x,y,p('M-10 2Q-9-10 7-8Q15 2 5 7Q-8 12-10 2Z',c,clay,1)+stroked('M-6 2Q0 5 4 1',ochre,1.2),s);
  const charName=i=>'甲乙丙丁戊己'[i];
  const lensLine=(A,B)=>dashed(A,B,ink,1);
  const microscopeScale=(x,y,w,n)=>l(x-w/2,y,x+w/2,y,night,2)+r(2,i=>l(x-w/2+i*w,y-3,x-w/2+i*w,y+3,night,2))+txt(x,y+15,n,72,night,12);

  const rabbit=(x=114,y=82,s=1)=>at(x,y,
    oval(7,41,77,7,'#163c451a')+
    d(69,-1,12,paper,rock,1.1)+p('M-39 6Q-33-29 1-32Q51-44 64-14Q80 20 50 33H43Q-9 42-42 24Z',chalk,clay,1.4)+
    p('M15 22Q-6 11 14-8Q43-25 53 4Q61 37 33 39H9Q3 39 6 31L20 27Z','#e2cebb',clay,1.2)+
    p('M-28 2Q-15 11-24 32L-27 39H-50Q-56 34-45 30L-39 29L-39 14',chalk,clay,1.4)+
    p('M-53-15Q-78-48-68-61Q-58-67-49-19Q-30-61-16-55Q-10-46-37-14Z',chalk,clay,1.45)+
    p('M-50-23Q-68-44-66-55Q-58-50-50-23ZM-42-23Q-28-52-21-51Q-16-46-42-23Z',pink)+
    p('M-34-20Q-55-36-71-10L-77-2Q-80 9-67 11Q-55 24-39 11Q-19 2-34-20Z',chalk,clay,1.5)+
    glint(-56,-9,4)+oval(-75,0,3.5,2.5,rasp)+stroked('M-74 4Q-70 9-66 6M-64 5L-78 12M-66 1L-82 2',oak,.85)+
    r(6,j=>stroked('M'+(-18+10*j)+' '+(-17-j%3*2)+'q4 5 8 1',rock,1)),s);
  const lungs=(x,y,s=1)=>at(x,y,
    stroked('M0-21V-7L-7 0M0-7L8 0',rasp,3.1)+
    p('M-2-5C-7-17-19 1-15 12Q-9 15-3 9Z M2-5C7-16 19 1 15 12Q7 15 3 9Z',pink,rasp,1.4)+
    stroked('M-2-4L-9 4L-8 9M-9 4L-12 6M2-4L10 5L11 8M10 5L9 10',rasp,1.1),s);
  add('biology.separate-externally-visible-traits-from-labelled-internal-organs-in-a-rabbit-chart','翻开家兔观察图，逐栏找证据','点背部、胸腔或腹腔，切换资料层。仅显示表 8-4 练习给出的内部标注，未提供部分保持空白。',[C('部位',['外形','胸腔','腹腔'],1),C('图层',['只有外形','附内部示意'],1)],(v,k)=>{
    const g=lawn()+hillside(26,127,4)+rabbit(120,83,.95)+
      (k?oval(107,83,17,23,blush,rasp,1)+lungs(107,85,.78)+
        oval(147,83,19,20,'#f2f2f0c0',grey,1.25)+txt(147,89,'?',16,night,16):'')+
      caption([136,54],168,32,'被毛',jade,51)+target(0,v,0,[136,54],9)+target(0,v,1,[107,83],16)+target(0,v,2,[147,83],16);
    return pairResult(['外形记录','胸腔栏','腹腔栏'][v],v===0?'身体被毛':k&&v===1?'肺':'资料待补',
      v===0?'外形图可见':k&&v===1?'内部图标注':'无对应标注',k?'示意位置':'仅外形图',g,
      v===0?'被毛在家兔外形图上可以直接看到。':k&&v===1?'胸腔内的肺来自附加示意。关掉这层，单凭外形就无法核对这项。':'该图层没有给出这一栏的内部器官资料。应标为未提供，不能填没有器官。',
      '身体被毛放外形栏，肺放胸腔内主要器官栏。题中腹腔项目缺资料。只有外形图时，两项内部记录都应留待核对。',rows(['外形','胸腔','腹腔'],v));
  });
  inspect('biology.distinguish-drawn-fur-from-a-measured-thermal-effect','家兔的毛能从照片读出多少','点兔背上的观察圈，再比较图 8-32 文字中的粗毛和绒毛。放大图只表现形态，未给温度。',['整体','粗毛','绒毛','保温'],v=>{
    const g=lawn()+(v===0?rabbit(119,82,.94)+target(0,v,1,[132,55],13):
      rabbit(75,88,.6)+lensLine([82,71],[136,47])+lensLine([82,71],[156,116])+focus(169,76,43)+
      b(142,94,55,8,pink,3)+
      r(11,j=>{const x=144+j*5;return tap(0,2,stroked('M'+x+' 94q-4-6 0-11t0-12',v===2?coral:rock,1.9))})+
      r(4,j=>tap(0,1,stroked('M'+(144+14*j)+' 93q-3-28 6-44',v===1?jade:oak,v===1?3.5:2.5)))+
      (v===3?pointTag(170,117,'体温未知',rasp,73):''));
    return [g,['外形照片','图签 · 粗毛','图签 · 绒毛','功能解释'][v],['体表有毛','较长','较细','有助保温'][v],'无温度记录','不比体温高低',
      ['外形可见被毛。下两层使用图签和文字来辨认毛的类型。','粗毛在放大示意中以较长的毛表示，图中长度不作量测。','绒毛画成较细、较密的毛。局部照片的厚薄还受取景影响。','有助于保温是功能解释。比较具体体温高低还需要可比条件下的读数。'][v]];
  },'照片可记录体表有毛。保温属于解释，即使甲的毛看似较厚，也不能由此断定甲的冬季体温更高。');
  inspect('biology.distinguish-group-fur-appearance-from-what-a-single-hair-record-shows','北极熊看着白，单根毛又怎样','按第 87 页把整体、毛纤维与皮肤分成三个观察层次。点图中的观察圈，辨别材料卡说明的是哪一层。',['整体外观','单根毛','皮肤'],v=>{
    const g=plate('#a9d8ef')+p('M18 110L61 91L123 109L178 77L219 106V137H18Z',snow)+swell(29,128,6,water)+
      at(103,90,p('M-28-17Q-4-67 37-46Q71-35 60 20H37L33-1L-1 2L-7 23H-26L-27-2L-49-5Q-77-2-73-16L-61-20Q-49-40-28-17Z',paper,deep,1.1)+
        d(-41,-28,6,chalk,deep,.9)+glint(-53,-19,2.4)+oval(-71,-15,5,3,ink)+l(-68,-9,-59,-10,grey,1.4))+
      (v?focus(167,78,43)+r(4,i=>stroked('M'+(143+i*13)+' 102L'+(158+i*12)+' 51',v===1?smoke:paper,6))+
        stroked('M140 103H192',night,8)+(v===1?arrow([140,74],[198,74],ochre):caption([161,103],166,61,'皮肤层',deep,56)):
        target(0,v,1,[123,53],11));
    return [g,['看整体','单根毛记录','另一观察层'][v],['偏白','有透光表现','皮肤'][v],'层次不同','不能互换',
      ['从全身照片可以描述整体偏白。点背部观察圈查看单根纤维的材料记录。','箭头示意透光。单根毛的特性和动物整体看上去偏白可以同时成立。','皮肤的颜色另列，不能从外层毛的颜色直接填入。'][v]];
  },'第 87 页将毛色外观与单根毛透光分开描述。完整羽片与局部结构的观察也应分层记录。图示仅为说明。');
  const fennec=(x,y,s=1)=>at(x,y,
    p('M-15 4Q-50-8-43-46Q-18-45-6-17Q-1-20 6-17Q20-46 43-46Q50-10 16 3Z',ochreLight,oak,1.7)+
    p('M-22-6Q-36-12-38-39Q-23-37-10-15Z M22-6Q36-12 38-39Q23-37 10-15Z',pink)+
    p('M-25-6Q-2-38 25-6L32 5L17 10L0 26L-17 10L-32 5Z',warm,clay,1.5)+
    p('M-27 4L-10 2L0 8L10 2L27 4L0 25Z',chalk)+glint(-11,-2,3.5)+glint(11,-2,3.5)+oval(0,14,5,3,ink),s);
  add('biology.jishao-r354-one-feature-two-explanations','一种结构可连到几种作用','点左耳或右耳切换功能说明。再看水鸟羽毛，检查是否漏掉第二项。左右只是两条说明的入口。',[C('提取作用',['第一条','第二条','合并']),C('对象',['耳廓狐','水鸟'])],(v,k)=>{
    const s=k?['保温','防水']:['散热','察觉声音'];
    const g=plate(k?sky:sun)+(k?plumage(111,97,1.35,paper,33)+drop([170,55],river,1.2):fennec(116,91,1.15))+
      (v!==1?r(3,j=>stroked('M'+(35+9*j)+' 86q-6-5 0-12t0-13',orange,2.1)):'')+
      (v!==0?k?arrow([162,67],[194,93],blue):r(3,i=>arcPath([157,56],21+8*i,-28,32,blue,2)):'')+
      target(0,v,0,[79,65],10)+target(0,v,1,[148,65],10);
    return pairResult(k?'同一羽毛':'同一耳廓',v!==1?s[0]:'待补',v!==0?s[1]:'待补',v===2?'保留两项':'还有另一项',g,
      (k?'图册提到减少热量散失和阻挡水沾湿皮肤。':'同一耳廓既与散热相关，也有助于察觉声音。')+(v===2?'两条作用都已保留。':'当前只提取“'+s[v]+'”。'),
      '一项形态特征可能有多种作用。耳廓狐的大耳朵可对应散热和听觉，题面水鸟的羽毛可对应保温和防水。',rows(['第一条','第二条','合并'],v));
  });

  const frog=(x,y,s=1)=>at(x,y,oval(0,10,24,15,lime,jade)+
    p('M-18 18Q-43-8-32 11L-21 24H-36 M18 18Q43-8 32 11L21 24H36',leaf,jade,2)+
    oval(0,-1,26,15,grass,jade,1.3)+r(2,i=>d(i?14:-14,-12,7,gold,jade,1)+glint(i?14:-14,-13,4))+
    stroked('M-16 3Q0 12 16 3',ink,1.1),s);
  const lizard=(x,y,s=1)=>at(x,y,
    p('M-31 0Q-19-16 8-5T44 6Q20 11 8 6Q-11 16-27 6Z',leaf,jade,1.4)+
    p('M-20-6Q-30-16-39-1L-32 6H-22Z',lime,jade,1.1)+glint(-31,-3,2)+
    stroked('M-11-4L-18-16H-25M-13 5L-20 15H-27M10-2L18-13H23M8 4L13 14H21',jade,3.1)+
    r(5,i=>stroked('M'+(i*6-16)+'-4q5 3 0 9',lime,1.2)),s);
  const shell=(x,y,s=1)=>at(x,y,p('M0 17Q-42-1-20-21Q0-38 20-21Q42-1 0 17Z',pink,clay,1.45)+
    r(5,j=>stroked('M0 16Q'+(j-2)*16+'-9 '+(j-2)*9+' '+(-26+Math.abs(j-2)*3),clay,1.1))+oval(0,15,7,3,rose,clay,1),s);
  const starFish=(x,y,s=1)=>at(x,y,polygon(rangeN(10).map(i=>polar([0,0],i%2?14:35,i*36-90)),orange,ochre,1.7)+
    r(5,i=>r(4,j=>d(...polar([0,0],5+j*5.5,i*72-90),1.6,gold,ochre,.45))),s);
  const beetle=(x,y,t,s=1)=>at(x,y,stroked('M-11-11L-6-4H6L11-11M-12 3H12M-11 13L-5 7H5L11 13M-8-15L0-10L8-15',ink,1.4)+
    oval(0,1,7,12,oak)+glint(0,-9,5.6)+
    (t?r(2,i=>at(i?3:-3,-5,oval(0,t*4,4,4*t+1,t===2?water:warm,deep,.65),1,i?-26:26)):'')+
    r(3,j=>l(-3,2+j*3,3,2+j*3,rock,.9)),s);
  inspect('biology.frog-lizard-claim','把两张动物卡叠在一起','点皮肤、肺、鸟趾或羽色，区分共同结构和只在一张资料卡里出现的特征。',['体表','呼吸','鸟趾','羽色'],v=>{
    const foot=(x,web)=>at(x,77,(web?p('M0-8L-20 21L0 27L20 21Z',gold):'')+stroked('M0-27V27M-20 23L0-8L20 22',ochre,3));
    const g=plate(mint)+r(2,j=>{const x=70+97*j;
      return v<2?tap(0,1-v,(j?lizard(x,71):frog(x,71))+(v?d(x,77,19,paper)+lungs(x,79,.75):j?r(4,i=>d(x+i*6-10,97,3,leaf)):drop([x,101],river,.55))+
        note(x,129,j?'蜥蜴':'成蛙')):
        tap(0,v===2?3:2,(v===2?foot(x,!j)+plumage(x+23,46,.43,paper,45):bird(x,75,1.59,j?teal:orange))+note(x,125,j?'乙':'甲'));
    });
    return [g,['体表差异','共同点','都有羽毛','同种示例'][v],['蛙皮肤湿润','成蛙用肺','甲有蹼','甲乙异色'][v],['蜥蜴有鳞','蜥蜴用肺','乙未见蹼','仍可同种'][v],'核对两方记录',
      ['成蛙有湿润皮肤辅助呼吸。蜥蜴体表有鳞，不能照搬这一点。','两者成体都能用肺呼吸，体表特征仍有差别。','两种鸟都有羽毛，蹼只见于甲。','同一种鸟的雌雄羽色可能不同，不能只按羽色判定物种。'][v]];
  },'同时核对两份材料才能提取共同点。成蛙与蜥蜴都能用肺呼吸。羽毛、蹼和羽色也要逐项辨认。');
  inspect('biology.separate-a-marine-habitat-from-echinoderm-body-evidence','海底图鉴，住在哪里和长什么样','点海底生物查看标注，按第 76 页区分海洋生境与体表证据。',['贝类','海星','海胆','藤壶'],v=>{
    const spots=[[52,84],[128,61],[174,109],[71,115]];
    const g=plate(water)+r(6,j=>d(28+30*j,27+12*(j%3),1.8+j%3,'none',snow,1))+
      p('M18 108L57 94L123 116L217 90V135H19Z',sand)+
      r(4,j=>{const pt=spots[j];
        const item=[shell(...pt,.85),starFish(...pt,.96),d(...pt,13,violet)+r(19,i=>seg(polar(pt,9,i*360/19),polar(pt,21,i*360/19),plum,2)),
          r(3,i=>at(58+13*i,116-10*(i%2),p('M-10 10L-5-8H5L10 10Z',chalk,rock,1)+oval(0,-8,5,3,deep)))][j];
        return tap(0,j,(v===j?d(...pt,j===1?34:24,'#fff6',gold,2.5):'')+item);
      });
    return [g,'都在海边',['两片贝壳','体表小棘','体表有棘','附着形态'][v],['软体动物','棘皮动物','棘皮动物','甲壳动物'][v],'生境不能分类',
      ['题中甲的柔软身体和两片贝壳对应部分软体动物的特征。','海星生活在海里。小棘属于体表特征，比海水背景提供更直接的辨认依据。','题面将海星与海胆都列入棘皮动物。','藤壶也能在海边见到，却属于甲壳动物。这是只看生境判断类群的反例。'][v]];
  },'海洋写入生境栏，小棘写入结构栏。海边还能见到甲壳动物等，不能笼统说都是棘皮动物。',1);
  add('biology.distinguish-a-windy-island-wing-count-from-a-proven-cause','海岛昆虫的翅，先统一观察阶段','根据第 63 页海岛主题做模拟计数。点选记录类型，再切换另一座岛，检查能否按同一发育阶段比较。',[C('对象',['无翅','残翅','有完整翅']),C('记录',['甲岛成虫','乙岛混记','乙岛成虫'])],(v,k)=>{
    const data=k?[0,1,1,2,1,1,2,0,2,1,2,0]:[0,0,1,1,0,2,1,0,0,1,2,1];
    const n=k?9:12,count=data.slice(0,n).filter(z=>z===v).length;
    const g=plate(sand)+grid(43,34,40,4,3,(x,y,j)=>{
      if(k&&j>=9)return k===1?txt(x,y+5,'幼',24,ink,14):'';
      return pick(0,v,data[j],[x,y],beetle(x,y,data[j],.93),15);
    });
    return pairResult('模拟样本','成虫 '+n+' 只',k===1?'另混入 3 幼虫':'所选 '+count+' 只',k===1?'按阶段分开':pct(count,n),g,
      k===1?'混合记录含 3 只幼虫。跨岛比较时先分出成虫，保留地点与观察阶段。':'成虫里所选翅型 '+count+' 只，占 '+pct(count,n)+'。单次记录可以描述这种分布，不能由比例单独证实风的作用。',
      '一次记录中无翅、残翅个体多是观察现象。检验风的解释还要同发育阶段、口径可比的环境和生物资料。',rows(['无翅','残翅','有完整翅'],v));
  });
  add('biology.cell-shape-not-size','两图都画成圆，直径就一样吗','拖动乙图的比例尺，图中直径保持不变。两条尺都表示 10 微米，长条图比较横向宽度。',[R('乙图比例尺相对甲',50,150,100,'%',10),C('练习',['近圆形','长条形','缺比例尺'])],(v,k)=>{
    const D=k===1?[48,32]:[54,54],s=22*v/100;
    const g=r(2,j=>{
      const x=66+j*104,z=j?s:22;
      return b(x-45,19,90,118,ice,6)+cells(x,63,1,D[j]/2,k===1?34:27,j?plumice:glass)+
        (k===2?txt(x,122,'未标比例',80,rasp,12):microscopeScale(x,110,z,'10 微米')+(j?drag(0,d(x+z/2,110,4,gold,ink,1)+b(x-30,99,60,23,'transparent',2),.6):''))+
        txt(x-33,37,charName(j),20,ink,12);
    });
    const A=D[0]*10/22,B=D[1]*10/s;
    return pairResult(k===1?'实际宽度':'实际直径',k===2?'甲 未知':'甲 '+number(A,1),k===2?'乙 未知':'乙 '+number(B,1),k===2?'不可比较':'微米 · 甲'+rel(A,B)+'乙',g,
      k===2?'若资料没标比例，即使形状相似也无法据此判断真实大小。试算的比例尺不能作为原图证据。':'用图上长度除以对应标尺长度，再乘 10 微米。甲 '+number(A,1)+' 微米，乙 '+number(B,1)+' 微米。图上看起来一样大时，比例尺也要相同才可直接比较。',
      '近圆形、长条形描述形状。判断实际直径或宽度还需要两幅图各自的比例信息。本图只作换算示例。',rail(0,v,50,150));
  });
  const flea=(x,y,s=1)=>at(x,y,
    p('M-22-21Q-32-57-1-44Q24-39 29-2Q33 30 11 32L-6 52L-4 34Q-29 33-23-8Z','#e4f3e4',sea,1.7)+
    stroked('M-12-20L-39-33L-55-19M-40-34L-52-43M-7-19L-31-13L-46 4M-21-14L-48-8',sea,1.6)+
    glint(-14,-31,6)+oval(13,-15,6,9,rasp)+stroked('M-3-21Q9 12-5 30',clay,2.2)+
    r(5,i=>stroked('M-4 '+(i*6-7)+'q-8 10-15 4',jade,1.4)),s);
  add('biology.animal-data-limits','换个标题，记录对象会跟着变吗','点选同一时长的水蚤心跳计数。切换标题，观察数据是否能跟着换成人群证据。数值只为课堂模拟。',[C('记录',['甲组','乙组','丙组']),C('拟用标题',['水蚤记录','青少年调查'])],(v,k)=>{
    const nums=[19,23,17];
    const g=plate(snow)+flea(76,80,.87)+caption([87,67],56,32,'水蚤',ink,44)+r(3,j=>tap(0,j,
      tile(125,26+36*j,86,32,charName(j)+' '+nums[j]+' 次',activeShade(v,j))));
    return pairResult(k?'对象不一致':'对象一致','对象 水蚤',charName(v)+'组 '+nums[v]+' 次',k?'缺人群资料':'同窗可比较',g,
      '模拟水蚤记录中'+charName(v)+'组计数 '+nums[v]+' 次。'+(k?'改成青少年调查只改了标题，没有增加任何人群数据。':'可比较表内各组的次数，不能从这些记录推出其他物种的情况。'),
      '题表给的是水蚤心跳次数，只支持表内水蚤的比较。更换标题、图形或单位都不能把它变成人群调查。',rows(['甲组','乙组','丙组'],v));
  });

  const fir=(x,y,h=60,c=jade)=>at(x,y,
    stroked('M0 0V-75',oak,3.4)+r(8,i=>at(0,-14-i*8,r(2,j=>{
      const f=j?1:-1,u=f*(27-i*3);
      return l(0,-6,u,7,c,2.6)+r(6,m=>l(m*u/6,-6+m*13/6,m*u/6+f*4,-10+m*13/6,leaf,1.8));
    }))),h/76);
  const sprig=(x,y,s=1)=>at(x,y,stroked('M-31 14Q-2 4 33-22',clay,2.6)+
    r(10,j=>{const x=-27+6*j,y=12-.5*j*6;return at(x,y,stroked('M0 0L-2-21M0 0L19 6',jade,3)+stroked('M1 0L19 6',smoke,1))}),s);
  const grain=(x,y,h=1)=>at(x,y,
    stroked('M0 0Q-2-24 4-53M-1-21Q-3-31-10-36M1-14Q4-29 13-30',jade,2)+
    r(5,j=>at(4,-45-j*4,oval(-2,0,2.4,4,ochreLight,ochre,.65)+oval(3,0,2,4,gold,ochre,.65))),h);
  const stemRoot=(x,y,s=1,stage=2)=>at(x,y,
    stroked('M0 7L3-37',oak,3)+leafBlade(2,-10,.48,-56)+leafBlade(2,-22,.52,61)+
    (stage?stroked('M0 3Q9 8 4 19L9 22M1 6Q-5 7-9 18M4 8L12 11M0 7L-3 22',clay,1.4):'')+
    (stage===2?leafBlade(2,-33,.39,-21):''),s);
  add('biology.cutting-project-controlled-survival-measures','项目照片里，到底有几株成活','拖动期末记录数，看成活率。点开右侧概念图，核对原题约定的“生根并继续生长”。不删除失败记录。',[R('符合成活标准',0,20,15,'个'),C('照片细节',['仅见绿叶','长出新根','生根且生长'],2)],(n,k)=>{
    const g=plate()+grid(25,35,22,5,4,(x,y,i)=>tap(0,i+1,b(x,y,20,20,i<n?mint:smoke,5)+
      (i<n?stroked('M'+(x+5)+' '+(y+10)+'l4 4l7-8',jade,2.1):l(x+6,y+10,x+14,y+10,paper,1.7))))+
      b(140,24,72,105,chalk,5)+tap(1,(k+1)%3,stemRoot(176,87,1.12,k)+txt(177,123,['仅绿','见根','达标'][k],61,k===2?jade:ink,12));
    return pairResult('有效样本 20','成活 '+n+' 个','其余 '+(20-n)+' 个',pct(n,20),g,
      n+'÷20＝'+pct(n,20)+'。'+['叶片尚绿，缺少形成新根的证据。','有新根支持生根进展，是否继续生长还要核实。','这张照片示意符合约定的两项条件。'][k]+'右图演示判据，左图才是整批计数。',
      '按约定期限有 15 个生根并继续生长，15÷20＝75%。比较不同条件需核对来源、初始状态、其他环境和观察时间，保留起始有效分母。',rail(0,n,0,20));
  });
  inspect('biology.distinguish-a-plant-input-effect-from-a-whole-biosphere-benefit-claim','从叶片追到生物圈，证据够用吗','按第 50 页的说法扩大观察范围，从光合原料到多年多物种。点选最后一格，另查资源份额。',['一片叶','一周内','生物圈','资源份额'],v=>{
    const art=[plate(mint)+leafBlade(98,115,2.55,19)+bulb(53,42,10)+arrow([194,58],[142,67],blue)+pointTag(188,40,'CO₂',blue,47),
      lawn()+smallStem(75,109,1.25)+r(7,i=>d(122+13*i,86,5,teal))+txt(164,61,'七天',69,ink,13),
      plate(sky)+d(114,74,45,water)+p('M86 57L100 39L124 54L120 90L103 83L88 76Z M145 78L152 92L130 107L119 98Z',grass)+
        bird(55,51,.64)+fir(69,128,44)+butterfly(179,41,.65)+pointTag(165,115,'多年？',ink,55),
      plate()+unitRow(40,59,60,99,'原',10,20,blue,'%')+unitRow(40,101,60,99,'现',15,20,teal,'%')][v];
    return [art,['光合作用','一物种','多类生物','地方使用'][v],['CO₂ 是原料','一周读数','还需多年','10% 到 15%'][v],
      ['局部作用','限本时段','需环境资料','增 5 个百分点'][v],v===3?'总量未知':'勿推全球',
      ['二氧化碳是植物光合作用原料。增加原料对整个生物圈的影响需要其他资料。','单一植物一周的观测不能替代多物种长期调查。','局部微藻吸收二氧化碳，不能直接推出全球总量下降。','当地原料中来自藻类的份额由 10% 变为 15%，相差 5 个百分点。'][v]];
  },'原料作用、单一植物、地方份额、全球总量对应不同问题。判断多年变化需要匹配的对象、范围和时间。');
  inspect('biology.distinguish-visible-bract-features-from-the-coverage-of-a-rare-plant-distribution-record','“鸽子树”的翅膀在哪里','按第 110 页图 2-4-2 的文字，点白色苞片和中央花序。再打开分布记录，检查别名能否说明地点。',['白色苞片','花序','分布资料'],v=>{
    const g=plate('#b5d7be')+stroked('M25 71L71 33L181 20M103 30L119 60',oak,3.2)+
      leafBlade(84,33,1.6,-130)+leafBlade(152,24,1.72,131)+
      tap(0,0,p('M119 57Q99 46 75 65Q46 95 39 88Q58 120 91 89L119 62Z M122 55Q147 39 175 75Q199 107 200 104Q157 137 124 72Z',chalk,v===0?ochre:paper,2.5))+
      tap(0,1,d(120,66,13,clay)+r(18,j=>d(...polar([120,66],j%2?8:11,j*20),2,rose))+target(0,v,1,[120,66],13))+
      (v===2?archiveSheet(76,85,109,47,['地点与年份','另查文字']):pointTag(113,123,v?'花序':'白色苞片',jade,80));
    return [g,['形态依据','花序位置','分布证据'][v],['白色苞片','位于苞片间','查地点'][v],['形似双翼','另记特征','查年份'][v],'分开写展签',
      ['白色苞片像伸开的翅膀，这解释了“鸽子树”的别名。','中间标出花序，像翅膀的是两侧白色苞片。','一株植物的外观不能表示分布。地点、调查年份和覆盖区域应另列。'][v]];
  },'珙桐的俗称可从苞片形态解释，分布需地点资料。两年前看到的范围不能直接改写为当前全部分布。');
  add('biology.historical-observation-boundary','给旧图分出“所见”和“推想”','切换四幅课堂示意，再点“解释”看哪一条信息是后来补上的。图中现象不等于原因。',[C('材料',['绿植','叶斑','落叶','朝窗']),C('标注',['当时所见','可能解释'])],(v,k)=>{
    const views=[smallStem(112,125,1.53),leafBlade(98,128,2.8,22)+r(6,j=>d(126+11*cos(j*60),78+14*sin(j*60),5,'#d5af4e')),
      r(7,j=>leafBlade(63+j*15,106+12*sin(j*60),.77,28+j*26,j%2?ochreLight:clay)),
      at(102,123,smallStem(0,0,1.5),1,28)+b(164,29,43,52,snow,1,oak,2)+l(186,30,186,80,oak,2)+l(165,55,207,55,oak,2)];
    const obs=['一株绿色植物','叶片有枯黄斑纹','落叶堆在一侧','枝条朝窗口弯'],why=['空气组成改变？','原因待核查','昨夜的风？','光照方向？'];
    const g=lawn()+views[v]+(k?pointTag(71,38,why[v],rasp,104):'');
    return pairResult('当时可见',obs[v],k?'解释另列':'只记画面',k?why[v]:'原因待核',g,
      obs[v]+'。'+(k?[ '要辨别具体气体变化，需同段各气体的含量记录。','叶斑是现象，尚不能从图中读出成因。','风吹是推测，图上没记录昨夜风况。','受光是原先的解释，应和后续证据分栏。'][v]:'点击解释，区分现象和原因。'),
      '保留原图可见现象，解释按来源与时间另记。同一物品被两人描述成不同颜色也是记录，关于眼内差别的说法属于推想。',rows(['绿植','叶斑','落叶','朝窗'],v));
  });
  inspect('biology.match-a-plant-photo-feature-to-its-part-without-using-it-to-claim-rarity','把银杉叶片和林地株数分开看','按第 109 页读图方法点开林木、枝条与两处模拟调查记录。插图仅示意观察层次。',['树形','叶片','林地记录'],v=>{
    const g=lawn()+fir(72,126,99)+hillside(25,128,4)+(v===2?
      archiveSheet(111,31,100,93,['模拟旧记录','甲地 14 株','乙地 9 株']):
      tap(0,v?0:1,lensLine([87,79],[131,53])+focus(164,75,41)+sprig(161,81,.81)+pointTag(165,126,v?'叶形与叶缘':'点开枝条',jade,78)));
    return [g,['银杉图像','枝条局部','两处样地'][v],v===2?'分别计数':'外观资料',v===2?'保留日期':'不能数种群',v===2?'不外推现状':'转看调查',
      ['一株树的图像只能提供画面中的形态特点。','能记录看得见的叶形与叶缘。银杉种群多少需明确统计区域。','甲乙两地的旧记录只对应当时当地，不应从图或旧株数推出现有总数。'][v]];
  },'第 109 页的银杉图片与叶部描述用来辨形。数量资料应保留地点、时间与统计范围。');
  move('biology.pep8l-protection-stamp-evidence','多发一版邮票，会多出几株冷杉吗','拖动发行张数。每张邮票都印有百山祖冷杉的课堂示意，旁边留出野外调查栏。',4,1,8,1,v=>{
    const g=plate()+r(v,j=>{const x=25+j%4*48,y=26+53*Math.floor(j/4);
      return b(x,y,44,49,paper,2)+b(x+4,y+4,36,41,mint,0)+r(4,i=>d(x,y+6+i*11,2.5,ice)+d(x+44,y+6+i*11,2.5,ice))+fir(x+22,y+42,36)});
    return [g,'模拟发行',v+' 张邮票','野外调查','暂无株数',
      '当前有 '+v+' 张图样相同的邮票，表示这个物种被选作图案。变动的是印刷数量，野生植株数仍无记录。'];
  },'邮票可证明采用了冷杉形象。判断野生种群数量变化还须同地区、同口径、多期的植株调查。','张','图中邮票');
  const roseBush=(x,y,grown,s=1)=>at(x,y,
    stroked(grown?'M0 0V-62Q0-79-25-75M0-49Q14-83 27-64M0-47Q-18-62-24-38':'M0 0Q-9-36-30-39M0 0V-54M0 0Q7-44 30-28',jade,3)+
    r(4,i=>leafBlade((i-1.5)*10,-(grown?47:18)-i%2*13,.5,i%2?54:-56))+
    (grown?[[-24,-75],[27,-64],[-24,-38],[0,-62]]:[[-30,-39],[1,-54],[30,-28]]).map(P=>flower(...P,.76)).join(''),s);
  inspect('biology.pep8l-rose-shape-origin','月季照片能说明枝条为什么下垂吗','点两株月季，观察花枝高度和枝条弯曲。切到来源栏，找出照片之外需要的资料。',['常见形态','树状月季','查来历'],v=>{
    const g=lawn()+r(2,j=>tap(0,j,roseBush(68+100*j,122,j,1.06)+
      (v===j?dashed([27+j*99,74-25*j],[106+j*99,74-25*j],rasp,2):'')))+
      (v===2?pointTag(118,43,'形成过程未记录',ink,122):'');
    return [g,['左株','右株','需要另查'][v],['花枝较低','花枝较高','形成过程'][v],v===2?'培育记录':'外形可见','不推断原因',
      ['左株花枝靠近地面，枝条形状可直接描述。','右株花枝集中在较高处。能描述外形，不能从一张照片推出其来历。','要解释枝条为什么下垂，应核对形成过程和相关资料。'][v]];
  },'“花枝集中在较高的位置”和“枝条呈下垂状”可作外形描述。形成原因需另找证据。',1);

  const cotton=(x,y,h=1)=>at(x,y,
    stroked('M0 27Q2 20 0 3',jade,2.8)+leafBlade(-1,25,.48,-46)+leafBlade(0,23,.56,60)+
    p('M-24-9L0 1L25-9Q4 42-24-9Z',ochreLight,oak,1)+
    r(3,i=>d((i-1)*12,-4-(i%2)*10,13,paper,rock,.92))+oval(0,-2,11,14,paper,rock,.7),h);
  const tomato=(x,y,h=1)=>at(x,y,
    p('M0-19C-41-31-35 30 0 26C36 27 38-31 0-19Z','#dc6048',rasp,1.35)+oval(-12,-5,8,5,'#ffffff66')+
    p('M-19-23L-3-21L2-30L4-22L20-26L8-17L13-9L0-15L-12-9L-7-16Z',leaf,jade,.8),h);
  const grape=(x,y,h=1)=>at(x,y,stroked('M0-12Q-1-27 15-29',jade,2)+leafBlade(2,-21,.56,-68)+
    r(4,i=>r(4-i,j=>d((j-(3-i)/2)*11,-11+i*10,7,violet,plum,1))),h);
  const frost=(x,y,s=1)=>at(x,y,r(6,j=>at(0,0,stroked('M0 0V-14M-4-11L0-8L4-11',river,1.8),1,60*j)),s);
  add('biology.pep8l-tomato-topic-attribute','报道主角没变，性状被换了吗','点番茄或葡萄核对原报道，再开关转述，找出哪个词已经变了。图标只表示记录的主题。',[C('报道',['番茄','葡萄']),C('卡片',['按原文','错抄示例'])],(v,k)=>{
    const g=plate(v?mint:sky)+tap(0,0,tomato(66,67,v?.72:1.06))+tap(0,1,grape(170,69,v?1.09:.74))+
      target(0,v,0,[66,67],30)+target(0,v,1,[170,67],30)+
      frost(65,116,.72)+drop([171,115],river,1.1);
    const orig=v?'耐旱性':'耐寒性';
    return pairResult(v?'葡萄':'番茄','原文 '+orig,'卡片 '+(k?(v?'甜度':'产量'):orig),k?'性状已换':'对应一致',g,
      (v?'葡萄耐旱性涉及水分条件，未记录甜度。':'番茄耐寒性说的是应对低温的表现，未给出产量结论。')+(k?'把卡片改回原题性状。':'对象和性状都对上了。'),
      '题目要把报道中的对象和性状配成一对。番茄对应耐寒性，葡萄的耐旱性不能改抄成果实甜度。',rows(['番茄','葡萄'],v));
  });
  add('biology.pep8l-tree-environment-limit','林缘和林内，先看树叶再看位置','点选样株，切换叶片和后代资料。图中大小差异只是一种模拟，没有预设差异来自遗传。',[C('位置',['林缘','林内']),C('记录',['林地','叶片','子代'])],(v,k)=>{
    const g=lawn()+[bulb(49,41,11)+r(5,i=>tree(111+22*i,105-i%2*8,1.55+i%2*.17)),
      pointTag(120,32,'同一树种',jade,85),''][k]+r(2,j=>{
      const x=65+j*90;
      return tap(0,j,(k===0?tree(x,125,.98):k===1?leafBlade(x-8,110,j?1.81:1.29,18):tile(x-36,55,72,37,'未记录',ice))+
        target(0,v,j,[x,95],24)+txt(x,136,j?'林内':'林缘',52,ink,12));
    });
    return pairResult(v?'林内样株':'林缘样株',['环境不同','叶片大小有别','子代未记录'][k],'环境是线索','不能断遗传',g,
      ['同一树种在两处生长，周边遮蔽可能不同。','两株叶片大小存在差别。图示大小不能代替精确量测。','记录今年与去年高度仍是同一个体的比较，没有可比后代资料。'][k],
      '林缘、林内的环境差异可能影响叶片。要判断能否传给后代，还要同条件子代资料，不能说后代都会更矮。',rows(['林缘','林内'],v));
  });
  inspect('biology.suke-r354-growth-setting-or-inheritance','揭开地块图注，看生长条件','先比两处小麦图，再打开土壤资料。换成同品种薄荷，查找窗边和角落条件的差别。',['小麦','土壤说明','薄荷'],v=>{
    const g=plate(v===2?ice:sky)+r(2,i=>{const x=69+97*i;
      return v===2?tap(0,0,(i?b(x-36,32,73,78,'#cfd7df',2):
        b(x-35,30,71,64,sun,2,rock,2)+l(x,30,x,94,rock)+bulb(x-16,47,8))+
        smallStem(x,101,i?.81:1.07)+b(x-17,99,34,17,ochreLight,4)+note(x,131,i?'角落':'窗边')):
        tap(0,v?0:1,b(x-44,103,88,31,v?(i?rock:clay):muted,3)+r(5,j=>grain(x-32+j*16,103,(i?.79:1.07)+j%2*.14))+
          txt(x,123,v?(i?'土壤乙':'土壤甲'):'查看图注',81,paper,13));
    });
    return [g,['长势差异','土壤差异','位置差异'][v],['两处样株','环境线索','光照待核'][v],'遗传资料未给','避免单因解释',
      ['小麦看起来高矮不同。点地块查看环境记录。','两地土壤条件不同，比较长势应保留这个条件，不能从图中认定只有它起作用。','同品种薄荷的位置不同，光照可能有别。图片表现差别，不足以判断遗传原因。'][v]];
  },'小麦要看图注中的地块条件，薄荷要留意窗边和角落的光照。叶片大小或长势本身不能判定遗传差异。');
  add('biology.suke-r354-title-is-not-an-outcome','航天展签上哪一栏有证据','先读搭载经历，再打开虚构的单果质量对照。拖动记录值，观察结论是否随资料而变。',[R('模拟单果质量',70,140,105,'克',5),C('附件',['只有经历','同口径称量'])],(v,k)=>{
    const g=k?plate()+r(2,i=>{const x=69+98*i,n=i?v:100;
      return tomato(x,61,.85)+b(x-36,85,72,28,deep,4)+txt(x,104,n+' g',63,paper,14)+note(x,130,i?'展品':'参照');
    }):plate(night)+r(11,i=>d(31+i*17,34+19*cos(i*27),1.2,paper))+
      oval(113,83,82,33,'none',pool,1.2)+d(105,83,31,river)+leafBlade(104,96,.74,26,grass)+
      at(177,63,b(-21,-8,42,17,sky,3)+seed(0,0,.63),1,24)+txt(62,47,'搭载',53,paper,13);
    return pairResult('材料档案','有搭载经历',k?'质量可对照':'缺少称量',k?changeUnit(v-100,'克','重','轻'):'另例 '+v+' 克',g,
      k?'同一记录口径下，展品 '+v+' 克，参照 100 克。只能说明所给样品，不能由此认定差异的唯一原因。':'航天经历能填材料经历栏。试算滑条当前为 '+v+' 克，未附称量资料时不能把它写入原报道。',
      '材料来源、展出时间与实际表现分栏。要说明单果更重，至少要有同口径的单果质量及参照。',rail(0,v,70,140));
  });
  inspect('biology.jishao-r357-claim-bounds','“对某种昆虫”能扩到哪一步','点选棉花周围的昆虫和纤维。原记录只说对虫甲有一定抗性，没有给出任何其他比较结果。',['虫甲','虫乙','棉纤维'],v=>{
    const P=[[52,61],[182,67],[113,73]];
    const g=lawn()+cotton(114,85,1.51)+beetle(52,61,2,1.32)+butterfly(182,67,1.04)+
      r(3,j=>target(0,v,j,P[j],21));
    return [g,['所列虫种','另一虫种','另一个性状'][v],v?'记录为空':'有一定抗性',v===2?'需长度资料':'未说明全部','不跨范围',
      ['抗性描述保留“所列虫种”和“一定”两个限定。','换成另一虫种后，资料不能直接支持同样的判断。','要说明棉花纤维更长，应补比较同一性状的长度记录。'][v]];
  },'专指一种昆虫的记录不能改成所有昆虫或所有条件。抗虫性也不能代替纤维长度资料。');
  inspect('biology.suke-r356-what-one-trait-can-show','两类棉花，只填有依据的性状','点选两株棉花共同的比较项目。绿色栏表示简报涉及此项，空白项保留未测。',['抗虫性','产量','纤维品质'],v=>{
    const g=plate()+r(2,j=>{
      const x=69+j*97;return cotton(x,59,.89)+txt(x,32,'品类'+charName(j),72,ink,12)+
        tap(0,v===2?0:v+1,tile(x-38,97,76,28,v?'无记录':'有比较',v?fog:mint));
    });
    return [g,['抗虫性栏','产量栏','品质栏'][v],v?'两者都缺':'两类有比较',v?'应留空':'不补数值','只填该项',
      ['有抗虫性比较，可记入这一栏。示意没有提供具体数值或高低。','抗虫性比较不含产量记录，不能填写增产。','纤维品质需独立资料，展签不能写所有品质指标都提高。'][v]];
  },'一项性状的比较仅能进入对应记录栏。产量、纤维品质等其他指标另需证据。');
  inspect('biology.genetic-technology-claim-evidence-scope','技术名称、田间颜色与产量是三件事','打开虚构的油菜展板图层。观察相同光照的色卡，再比较两份报告的面积口径。仅做已有资料判读。',['来源卡','颜色','两地记录','生境'],v=>{
    const g=v===2?ledger([['地方','单位','面积'],['甲','千克','未列'],['乙','千克/㎡','每平米']],(i,j)=>i===1&&j?sun:null):
      lawn()+r(2,i=>{const x=70+i*95;return smallStem(x,119,1.24)+flower(x,57,.97,gold)+pointTag(x,119,
        [i?'亲本乙':'亲本甲','黄色花',null,'环境待查'][v],ink,73)})+(v===3?bird(116,34,.75):'');
    return [g,['来源说明','同光照片','口径核对','环境影响'][v],['有性杂交','可见颜色','总量与单产','长期记录'][v],['遗传组合','未测产量','面积待核','仍需另查'][v],'勿扩大适用',
      ['资料若记载不同亲本有性杂交，支持利用后代的遗传组合。技术名称本身不保证各地表现。','可描述照片所见颜色。“有望”表示预期，不是已经达到的产量。','一地给总量，另一地给每平方米产量。面积、单位、对照、条件、时段及重复记录要核对。','产量变化不能直接说明周边生境影响，应核对长期生态记录。'][v]];
  },'围绕具体对象与目标核证。应用介绍要区分杂交、基因工程产品与环境条件。转述公开评价需保留资料日期、发布机构和适用范围，不扩作一般结论。');
  add('biology.heritable-variation-transmission-evidence','沿几代记录，找差异持续的线索','拖动到子代，比较两份虚构的叶片资料。第一代环境不同，后续图签已注明环境可比。条长表示叶宽示意。',[R('后续代数',0,3,1,'代'),C('记录',['差异持续','差异趋小'])],(v,k)=>{
    const n=k?[72,52,45,40][v]:[72,69,72,70][v];
    const g=plate()+r(2,j=>{
      const x=69+j*98,w=j?n:40;
      return b(x-41,25,82,105,v||!j?sky:sun,4)+leafBlade(x-5,104,w/42,8)+b(x-w/2,110,w,6,j?blue:teal,2)+txt(x,130,'来源'+charName(j),68,ink,12);
    });
    return pairResult(v?'子代 '+v:'初代记录',v?'同环境':'环境不同',v?(k?'差异缩小':'差异仍在'):'看见差异','仍需综合判断',g,
      v===0?'两个个体的外观差别不能独自证明差异可遗传。':k?'环境可比的后续记录中差异趋小，原环境影响的解释增强。':'在可比环境里仍有差异，跨代持续的记录提供遗传来源线索。仍应核对相应的来源和遗传资料。',
      '个体差异可受遗传组成和环境共同影响。只在特定光照出现、或随季节反复变化的记录，不足以证明遗传物质发生变化。',rail(0,v,0,3));
  });

  const cat=(x,y,s=1)=>at(x,y,stroked('M19 25Q44 26 39-3Q38-16 45-18',rock,8)+
    oval(0,9,24,27,paper,oak,1.3)+p('M-23-19L-19-41L-7-30H7L19-41L23-17Q22 2 0 2Q-25 0-23-19Z',chalk,oak,1.4)+
    glint(-9,-17,3)+glint(9,-17,3)+oval(0,-9,3,2,rasp)+r(2,j=>oval(j?12:-12,30,9,4,chalk,oak,1.1)),s);
  const horse=(x,y,s=1,c=ochreLight)=>at(x,y,
    stroked('M21-7Q39-9 42 7T46 18',oak,5)+
    r(4,j=>stroked('M'+[-19,-14,12,18][j]+' 4l'+(j%2?4:-5)+' 22',clay,4))+
    p('M-16 6L-33-17L-47-13Q-54-22-34-33L-32-41L-27-34L-22-42L-22-30L-7-12Q25-20 25 0Q25 16-17 8Z',c,clay,1.3)+
    glint(-33,-25,2.5)+stroked('M-23-28L-12-15',oak,4),s);
  const fish=(x,y,s=1,spread=1,c=orange)=>at(x,y,
    p('M17 0L39 '+(-19*spread)+' Q29 0 39 '+(19*spread)+'Z',gold,ochre,1.4)+p('M-15-7Q-2-25 9-11ZM-6 12L4 21L9 8Z',orange,clay,1.2)+
    oval(-3,0,25,14,c,ochre,1.3)+p('M-1 0L10 10L14 3Z',gold,ochre,.8)+
    glint(-18,-4,4)+stroked('M-10-10Q-3 0-10 10',clay,1.2),s);
  const scroll=(x,y,w,h,content)=>b(x,y,w,h,'#fff2c9',2)+r(2,i=>b(x+i*w-3,y-4,6,h+8,oak,3))+content;
  add('biology.jishao-r357-inherited-or-not','白猫毛色变深，究竟哪一层变了','拖动外层泥点数，核对外观变化。切到旱季树叶，检查一株树的记录有没有子代信息。',[R('模拟泥点',0,10,7,'处'),C('材料',['白猫','树叶'])],(v,k)=>{
    const g=lawn()+(k?leafBlade(65,116,2,8)+leafBlade(165,115,1.05,-13)+note(68,132,'原记录')+note(170,132,'旱季'):
      cat(100,81,1.28)+r(v,i=>oval(101+16*cos(i*122),90+20*sin(i*39),5+i%3,4,clay))+caption([101,90],176,46,'外层',clay,56));
    return pairResult(k?'同株树':'白猫体表',k?'旱季小叶':'外层 '+v+' 处',k?'子代待查':'只是外观','遗传证据不足',g,
      k?'这株树在旱季的叶片变小，只是一代个体的记录。猫的泥点数也不能补充树木的子代资料。':'图上白毛外有 '+v+' 处泥点，颜色随外层覆盖改变。这没有提供遗传改变的证据。',
      '泥土影响毛的外观。要讨论小叶能否传给后代，需比较相近条件下的后代资料。',rail(0,v,0,10));
  });
  inspect('biology.jishao-r357-old-examples','古书里的小麦和今天的说明','顺着两代小麦点开古籍记述与现代解释。分清作者观察到了什么、后人又解释了什么。',['亲代','子代','今注'],v=>{
    const g=plate(ice)+scroll(29,32,120,90,
      tap(0,0,grain(55,103,.78))+arrow([69,80],[96,80],oak)+tap(0,1,grain(116,103,.78))+
      r(2,j=>txt(54+j*62,115,j?'子代':'亲代',56,j===v?coral:ink,12)))+
      tap(0,2,archiveSheet(161,44,51,72,['今注',v===2?'遗传':'？']));
    return [g,['古籍·亲代','古籍·后代','现代解释'][v],v===2?'遗传基础':'小麦','相似现象','注明出处',
      ['亲代小麦是古籍事例中的观察对象。','后代仍是小麦，表明作者已注意亲子代的相似。','把现代解释另列，不能借今天的认识替古籍作者补写物质基础。'][v]];
  },'古代的相似记载与现代遗传学解释来自不同资料，应分别标注，避免混淆认识所处年代。');
  inspect('biology.jishao-r357-two-directions','小马像母马，还是马科长期变化','切换画面，核对比较对象和时间范围。地层只表示多时期，未给出真实年代或演化顺序。',['母马与小马','多个地层','合并核对'],v=>{
    const family=horse(90,84,.97)+horse(169,98,.65);
    const strata=b(24,25,191,100,sand,4)+r(3,i=>{const y=26+i*33;return b(25,y,189,32,[warm,sand,ochreLight][i],1)+
      txt(163,y+21,'时期 '+charName(i),83,ink,12)+horse(83,y+19,.4,rock)});
    const g=v===0?lawn()+family:v===1?strata:plate()+at(14,5,family,.53)+at(76,59,strata,.58)+arrow([72,72],[98,83],blue);
    return [g,['两代个体','跨地层记录','两类证据'][v],v===0?'毛色相近':'时间跨度不同',v===1?'化石线索':'亲代与子代','问题有别',
      ['母马与小马毛色相近，可用来说明亲子相似。','多个地质时期的马科化石适合讨论类群变化。图中马形仅为化石记录的图标。','眼前一对亲子和长期演化的对象、时间尺度都不同，不能用前者代替后者。'][v]];
  },'亲代与子代之间的相似属于遗传现象的线索，类群演化还需跨越许多世代的证据。');
  add('biology.suke-r354-pedigree-symbols-and-certainty','亲属连线能填上问号吗','点两个人物和连线。再展开仅记甲的虚构资料，观察乙的空格能否随之填写。',[C('核对',['甲','亲属关系','乙']),C('资料',['原题问号','补一份甲卡'])],(v,k)=>{
    const g=plate()+tap(0,1,l(72,72,167,72,v===1?coral:muted,2.5)+pointTag(119,74,'亲属',jade,46))+
      r(2,j=>tap(0,j*2,person(65+j*110,84,j?teal:blue,1.25)+
        tile(35+j*110,94,61,28,charName(j)+' · '+(!j&&k?'Aa':'？'),activeShade(v,j*2))));
    return pairResult(['甲的组合','已知联系','乙的组合'][v],v===1?'两人是亲属':v===0&&k?'另例 Aa':'未提供','相同与否','无法确定',g,
      k?'另例补充了甲的 Aa，乙仍只有问号。亲属连线没有注明两人的字母组合相同。':'原图仅注明两人有亲属关系，字母组合均未注明。问号表示暂不能确定。',
      '亲属关系与字母组合是不同字段。不能仅凭连线填入两个相同组合，原图问号应保留。',rows(['甲','亲属关系','乙'],v));
  });
  add('biology.suke-r356-variety-and-human-preference','金鱼尾鳍相差多少，能解释品种来历吗','拖动乙鱼尾鳍张开程度，比较两幅示意。点开历史资料，分清外形描述和人工选择解释。',[R('尾鳍形状档',1,5,4,'档'),C('来源',['外观图','偏好记录'])],(v,k)=>{
    const g=plate('#bfe0e7')+r(6,i=>d(30+i*30,35+i%3*26,3+i%2*2,'none',paper,1.5))+
      fish(67,77,1.04,.45)+fish(155,77,1.08,.25+v*.22,'#df8364')+
      target(0,v,Math.min(5,v===5?1:v+1),[192,77],17)+
      (k?pointTag(119,122,'另查长期外形偏好',ink,141):txt(65,126,'甲',33,deep,13)+txt(156,126,'乙',33,deep,13));
    return pairResult('尾鳍形态','乙第 '+v+' 档','可比较外观',k?'另有历史线索':'成因待查',g,
      k?'人工选择的解释要补长期偏好某些外形的历史资料。形状档位只控制画面。':'图上能直接核对尾鳍形状不同。外形差异本身没有交代人们为什么选择某些品种。',
      '比较金鱼图可描述尾鳍形状差异。讨论品种形成与人工选择的关系还需相关历史和选择资料。',rail(0,v,1,5));
  });

  const pond=(x,y,s=1)=>at(x,y,oval(0,0,47,21,water,sea,1)+swell(-27,0,3)+grassBlade(-40,-4,.83)+
    grassBlade(-30,-15,.61)+oval(27,-7,10,4,leaf)+flower(26,-11,.36),s);
  const ant=(x,y,s=1)=>at(x,y,r(3,j=>oval(-7+8*j,0,5-j*.5,4+j*.2,oak))+r(3,j=>stroked('M'+(j*4-7)+'-6l3 6l-3 6',oak,1.3))+
    stroked('M-10 0L-16-6M-10-1L-16 2',ink,1.2),s);
  const dragonfly=(x,y,s=1)=>at(x,y,oval(-11,-4,12,3,snow,teal,.9)+oval(11,-4,12,3,snow,teal,.9)+
    oval(-10,4,10,2.8,snow,teal,.9)+oval(10,4,10,2.8,snow,teal,.9)+l(0,-9,0,19,deep,3)+d(0,-10,4,night),s,27);
  const cone=(x,y,s=1)=>at(x,y,oval(0,0,8,14,clay,oak,1)+r(4,j=>stroked('M-7 '+(j*5-10)+'q4 4 7 1t6 1',sand,1)),s);
  const branch=(x,y,s=1)=>at(x,y,stroked('M-64 4Q-17 5 15-3L63 0M17-3L37-14',oak,5)+leafBlade(35,-11,.65,67),s);
  const bun=(x,y,s=1)=>at(x,y,p('M-25 5Q-28-23 0-21Q23-19 25 5Q0 16-25 5Z',warm,ochre,1.3)+r(3,i=>at((i-1)*9,-12,oval(0,0,2,6,chalk),1,35)),s);
  const fungus=(x,y,s=1,c=ochreLight)=>at(x,y,stroked('M-4-9L-9 10Q0 13 8 10L4-9Z',clay,1,paper)+
    p('M-18-8C-10-32 10-31 18-8Q22-2 0-5Q-22-2-18-8Z',c,oak,1)+r(3,i=>d(8*i-8,i===1?-17:-12,2,paper)),s);
  const caterpillar=(x,y,s=1)=>at(x,y,r(6,j=>oval(8*j-20,3*sin(50*j),6,7,chalk,muted,1))+glint(-23,-1,2.6),s);
  const striped=(x,y,raised,s=1)=>at(x,y,stroked('M14 9C52 14 39-28 27-11',clay,8)+
    oval(1,8,22,15,ochreLight,oak,1.2)+d(-16,-7,14,warm,oak,1.3)+d(-17,-21,5,clay)+d(-8,-18,4,clay)+
    glint(-21,-10,2.3)+oval(-30,-4,4,2.5,ink)+r(3,i=>stroked('M-2 '+(i*4-3)+'q8-1 18 4',clay,2))+
    stroked(raised?'M-9 11L-18 4L-28-1':'M-11 10L-20 20L-27 22',oak,4)+oval(13,20,10,4,oak),s);
  inspect('biology.north-r354-chipmunk-in-a-still-picture','定格这一刻，图注能写到哪一步','选择一张课堂示意。点放大圈切到下一张图，对照嘴、爪、足与物体的位置。',['前爪','松果','蝴蝶','碎片'],v=>{
    const g=lawn()+[
      striped(63,82,false,1.18)+striped(157,83,true,1.19),
      branch(118,105,1.43)+striped(108,79,false,1.12)+cone(171,88),
      flower(113,99,2.4)+butterfly(113,68,1.86)+stroked('M106 75L95 97M120 75L130 96',ink,1.8),
      leafBlade(55,110,1.12,-37)+leafBlade(175,114,1.32,37)+ant(129,75,2.55)+
        polygon([[71,53],[91,63],[96,78],[72,81],[64,65]],chalk,rock,1.3)
    ][v]+target(0,v,(v+1)%4,[[126,80],[170,88],[112,91],[89,70]][v],18);
    return [g,['右侧小动物','枝头动物','花瓣上的足','浅色碎片'][v],['前爪靠近嘴','旁有松果','双翅展开','口器衔着'][v],'可见位置','意图待查',
      ['右侧动物把前爪举到嘴边。不要推断它平日的习惯或意图。','停在枝头，旁有松果。下一步做什么还未观察到。','足落在花瓣上，双翅展开。单帧没有停留时长。','蚂蚁衔着浅色碎片，旁有叶片。不能把碎片认定为面包或猜测去向。'][v]];
  },'图注先写能核对的形态、位置和动作。意图与连续行为需要进一步观察。');
  inspect('biology.audit-a-class-biodiversity-caption-against-the-captioned-record','让展板图说跟上取景范围','按第 92 页保护多样性主题，点取景框，在今年池塘和同周两处绿地之间切换。景观均为课堂示意。',['池塘','草地','林地','并排'],v=>{
    const g=lawn()+(v===0?pond(121,96,1.67)+dragonfly(84,54):
      r(2,j=>tap(0,j+1,shade(v===3||v===j+1?1:.32,
        (j?fir(150,115,77)+tree(183,117,1.66)+bird(165,61,.58):hillside(25,107,6)+butterfly(69,74,.93)+flower(71,108,.68))+
        b(24+j*96,26,92,102,'none',6,paper,2)))))+pointTag(76,36,v?'同一周':'今年',ink,71);
    return [g,['一处池塘','校园草地','校园林地','两种绿地'][v],v?'同周记录':'一张照片',v===3?'有生境差异':'范围有限','趋势缺资料',
      ['记录今年这一处池塘的景观，变化还需另一期可比记录。','草地一处的常见物种卡不能概括整所校园。','林地记录可与同周草地卡比较，未涵盖所有物种。','可以保留两类绿地、进一步了解环境与常见物种的差异，不能把一周写成长期趋势。'][v]];
  },'本次能支持的是所拍地点、时间和两类绿地记录。保护建议可以结合这些资料提出，实际成效待后续调查。');
  add('biology.jishao-r354-first-record-and-local-impact','先目击，后变化，这两件事各说明什么','点时间节点，再选择要看草食动物还是鸟类记录。图标表示出现记录，不用数量代表野外种群。',[C('时间节点',['首次','后来','资源对照']),C('材料',['牧草','鸟食'])],(v,k)=>{
    const g=lawn()+(k?bird(101,69,1.76):rabbit(108,76,.69))+
      (k&&v===2?pointTag(116,121,'食物资源未记录',ink,123):hillside(29,126,v===2?4:13))+
      (v===2&&!k?pointTag(153,115,'可用牧草减少',ink,101):'');
    return pairResult(k?'鸟类纪事':'草地纪事',v===2?'查食物资源':'动物出现',v===2?(k?'无可比记录':'牧草减少'):'只有目击','原因待核查',g,
      v===2?(k?'只有两次目击日期。若要说本地鸟食物减少，缺少食物资源前后记录。':'牧草减少直接描述本地草食动物面临的条件变化，原因另查。'):'本条只写动物出现的时间，并未测量同期可用食物。',
      '外来动物的出现、数量变化与本地生物所处条件分栏。出现记录本身不能说明资源一定减少。',rows(['首次','后来','资源对照'],v));
  });
  add('biology.jishao-r354-glacier-photo-and-climate-record','冰川照片能替代三十年气温曲线吗','拖动年序对照同一测站的模拟年均温，再把画面切回一张有日期的照片。模拟数据不代表真实气候结论。',[R('查看第几年',1,30,18,'年'),C('证据',['同站年均温','一张照片'])],(v,k)=>{
    const a=rangeN(30).map(i=>fmt(4+i*.04+sin(i*64)*.41,2));
    const g=k?plate(sky)+peak(85,113,80,grey)+peak(165,104,55,grey)+
      p('M85 61L93 75L122 86L153 118L176 135H108L75 98Z',snow,water,2)+pointTag(161,37,'拍摄当日',deep,85):
      plot(a,rangeN(30).map(i=>[0,29].includes(i)?i+1:''),{min:3,max:6,marks:false,cursor:v-1,live:v-1}).g;
    return pairResult(k?'地点与日期':'同一站点',k?'可见冰川':'第 '+v+' 年',k?'没有年均温':a[v-1]+'℃',k?'另查第 '+v+' 年':'共 30 年',g,
      k?'照片只能说明该处拍摄时有冰川。查看第 '+v+' 年的记录，需要另查测站。':'第 '+v+' 年模拟年均温为 '+a[v-1]+'℃。分析长时段变化，须先核对站点及统计口径，不能凭单张照片判断。',
      '一张照片记录特定地点和时刻。讨论三十年的年均气温变化，应使用同站三十年的可比年均气温表。',rail(0,v,1,30));
  });
  inspect('biology.locate-the-unchecked-part-of-a-natural-history-claim','圈出自然笔记里仍缺证据的部分','对照第 24 页证据推理要求，点四个取景范围。灰格表示这一栏没有资料。',['两池','日期','照片数','苔藓'],v=>{
    const art=[pond(80,55,.99)+fish(76,54,.53)+pointTag(174,53,'北池',ink,55)+tile(30,91,174,36,'南池 · 未拍',fog),
      tree(66,122,1.96)+bird(96,57,.85)+archiveSheet(125,28,83,94,['周六有鸟','周六有鸟','周六有鸟','工作日？']),
      r(3,i=>at(42+22*i,42+14*i,portraitFrame(0,0,83,52)+bird(47,24,.63),1,-8))+pointTag(157,120,'个体数？',ink,82),
      pond(112,93,1.56)+r(3,i=>oval(65+45*i,76-i%2*12,22,15,rock)+oval(61+45*i,68-i%2*12,18,7,jade))][v];
    return [plate(sky)+art,['周二北池','三张周六图','拍照增加','三处近水'][v],['南池未查','工作日未查','数量待查','不推全市'][v],'保留原范围','把缺项标出',
      ['周二北池有鱼，南池还没有观察证据。','三个周六记录不能推出工作日一定没有鸟。','同一只鸟可被拍摄多次。要查不同时间范围可比的鸟类数量。','本次三处有苔藓的石面靠近水边，不能说全市苔藓都只能长在水边。'][v]];
  },'先逐段找出照片、时段和对象直接支持的描述，再把其他地点、时间或总量的判断列为待核。');
  inspect('biology.observation-note-versus-claim','观察卡里哪一项要留作假设','点选现场图，核对可见细节、临时代号和证据边界。场景按题目示意。',['叶背','蚂蚁','蜻蜓','红果'],v=>{
    const g=lawn()+[leafBlade(85,132,3.21,32)+at(121,84,beetle(0,0,0,2.17)+r(3,i=>l(-6+i*6,-9,-6+i*6,20,sun,2)),1,26),
      r(4,i=>ant(54+i*42,91+18*sin(i*60),1.2))+bulb(50,42,10),pond(122,109,1.28)+dragonfly(84,59,1.36)+dragonfly(154,80,.81),
      branch(121,106,1.31)+bird(108,76,1.74)+d(157,63,6,coral)][v];
    return [g,['昆虫甲','晨间 4 只','两日均见','暂记鸟甲'][v],['背有三条浅线','傍晚未见','靠近水面','嘴边红果'][v],['附图和地点','核路线时段','反光待验证','附照片编号'][v],'不猜原因',
      ['名称不确定时可暂编号，附茎叶或虫体等可复查照片和位置。','两次记录需先核对路段、起止时刻与计数方法。未见不代表不存在。','水面反光吸引蜻蜓是解释，观察只记录两天都在水边见到。','嘴边有红果可记录。是否在等同伴是推测。'][v]];
  },'现场信息与原因假设分栏。色块缺数值图例时只能描述深浅，同卡扫描连白边都偏色时先检查扫描差异。');
  inspect('biology.photo-count-not-time','调换图号，拍摄时间也会跟着换吗','点选版面次序。树木外观作为季节线索，原图未标年份和拍摄时刻。',['春在前','秋在前','查日期'],v=>{
    const g=r(2,j=>{
      const fall=(v===1?1-j:j)===1,x=70+j*98;
      return tap(0,v===1?0:1,b(x-44,23,87,99,sky,4)+b(x-44,98,87,23,grass,4)+
        tree(x,109,1.55)+(fall?r(8,i=>d(x+18*cos(i*45),70+13*sin(i*45),10,i%2?ochreLight:orange)):'')+
        pointTag(x,37,v===2?'年份？':'图'+(j?'二':'一'),ink,67)+note(x,135,fall?'秋景':'春景'));
    });
    return [g,'版面编号',v===1?'图二是春景':'图二是秋景','时刻未标','年份未标',
      v===2?'两幅图的年份都未给出。即使季节可辨，也无法确认摄于同年。':'调换图号只改变排版。图二不表示第二分钟，季节也不能代替年份。'];
  },'照片要核对明确的拍摄日期、时刻和标签。图号用于查图，无法推出时间先后。');


  const pupa=(x,y,s=1)=>at(x,y,oval(0,0,10,19,clay,oak,1.2)+r(4,i=>stroked('M-8 '+(2+i*4)+'q8 5 16 0',sand,.9))+
    stroked('M-8-8Q2 6 8-4',oak,1.8),s);
  const cocoon=(x,y,s=1)=>at(x,y,oval(0,0,11,16,paper,rock,1.1)+
    r(6,i=>at(0,0,oval(0,0,7,14,'none','#e8ddbc',.7),1,-32+11*i)),s);
  const moth=(x,y,s=1)=>at(x,y,
    p('M0-7Q-20-21-27-4Q-22 12-6 5L-11 10Q-6 18 0 10Q6 18 11 10L6 5Q22 12 27-4Q20-21 0-7Z',chalk,clay,1.5)+
    stroked('M-19-7Q-13 1-5-1M19-7Q13 1 5-1M-7-19L0-11L7-19',rock,1.5)+oval(0,0,4,14,rock,clay,1),s);
  const silk=(x,y,s=1)=>at(x,y,b(-35,-27,70,54,ochreLight,1,clay,1.3)+
    r(7,j=>stroked('M'+(-31+j*10)+'-27v54',chalk,1.1))+r(8,j=>stroked('M-35 '+(-24+j*6)+'h70',ochre,1))+
    r(3,j=>at((j-1)*22,0,p('M-9 0L0-14L9 0L0 14Z',clay)+d(0,0,4,chalk))),s);
  const eaves=(x,y,s=1)=>at(x,y,b(-49,-45,94,81,warm,3)+b(-57,-47,114,10,clay,3)+
    r(7,i=>d(-45+15*i,-38,7,rock,oak,1.1))+b(-42,-14,25,43,glass,1,clay,2)+
    p('M-10-12Q12-22 39-13Q28 26-4 9Z',clay,oak,1.2)+r(6,j=>l(-5+j*6,-12,-2+j*6,4,ochreLight,1.4)),s);
  inspect('biology.object-and-supporting-diagram','扒开标签前，先分清格位和茧','按第 125 页装置示意的读图方式，点开格位、遮挡或重复图。每枚白色椭圆表示一个可见的茧。',['空装置','有标记','有遮挡','同一只'],v=>{
    const cols=v===2?5:4,x0=119-cols*18,count=[0,8,9][v];
    const g=v===3?plate()+r(2,j=>{const x=69+97*j;
      return b(x-43,29,86,93,j?glass:mint,4,j?deep:paper,2)+caterpillar(x,68,j?.76:1.45)+pointTag(x,105,'编号甲',ink,66) }):
      grid(x0,25,36,cols,3,(x,y,i)=>tap(0,v===0?1:v===1?2:0,b(x,y,34,34,warm,2,ochre,1)+
        (i<count?cocoon(x+17,y+17,.85):i>=13?tile(x,y,34,34,'？',grey):'')));
    return [g,['仅有格位','12 格','15 格','两幅图'][v],['图示 12 个','8 个茧','9 个可见茧','编号相同'][v],['无个体记录','4 格未标','空 4 · 遮 2','个体 1 只'][v],'分栏记录',
      ['格位属于装置。鸟巢箱画出十二个空位，也不等于观察到了十二只鸟。','数白色椭圆得八个。格位总数与图示茧数分开记。','两个格子被标签遮挡。可见 9 个茧、4 个空格，另有 2 格未知。','两图都注明是编号甲的幼虫，应记一只、两幅。舱体和固定架属于物品。'][v]];
  },'先读图例，再分别记录装置格位、生物个体或茧。遮挡的区域标为无法判断，同一只个体不重复计数。',2);
  add('biology.silkworm-observation-and-history-of-sericulture','五月八日，怎样核对“首次”','点五月的日记页，切换同批连续记录与单张记录。日期只属于题中档案，不代表固定发育时间。',[R('五月',5,9,8,'日'),C('档案',['连续记录','仅有八日','古镇展品'])],(v,k)=>{
    const ok=k===0||k===1&&v===8;
    const g=plate()+(k===2?silk(118,70,1.33)+txt(118,126,'出土丝织品',105,ink,13):
      r(5,j=>tap(0,j+5,tile(23+j*38,24,36,25,(j+5)+'日',activeShade(v,j+5))))+
      (!ok?pointTag(116,91,'无此记录',ink,88):v<8?caterpillar(119,86,2.04):pupa(119,87,1.47)));
    return pairResult(k===2?'当地历史':'同批观察',k===2?'有年代地点':!ok?'缺记录':v<8?'未记到蛹':'见到蛹',
      k===0?'此前连续记录':k===1?'此前记录缺失':'生产待查',k===0?'八日首次记到':'不能判首次',g,
      k===2?'出土丝织品有助于核查当地使用史，不能用五月 '+v+' 日的发育图证明古代当地生产。':'五月 '+v+' 日'+(ok?(v<8?'未记录到蛹。':'记录到蛹。'):'无日记。')+(k?'单张照片无法确定此前是否出现。':'同批连续记录中八日是第一次记到蛹。'),
      '“首次记到”需要此前同批记录。古代当地生产还需同时期账册、器具等，并与贸易记录对照。',rail(0,v,5,9));
  });
  inspect('biology.suke-r356-sericulture-sources','家蚕经历哪几段，丝织品能回答吗','按日期顺序点选家蚕发育图标。分清发育记录和出土丝织品各自能说明的问题。',['卵','幼虫','蛹','成虫'],v=>{
    const g=plate(mint)+r(4,j=>{
      const x=71+(j%2)*94,y=48+Math.floor(j/2)*60;
      return tap(0,j,b(x-42,y-24,83,49,j===v?sun:paper,6)+
        [grid(x-10,y-9,9,3,3,(x,y)=>d(x,y,3.7,rock)),caterpillar(x,y,1.25),pupa(x,y),moth(x,y,1.1)][j]+
        txt(x-32,y-7,j+1,17,ink,11));
    })+arrow([112,49],[122,49],jade)+arrow([116,72],[104,87],jade)+arrow([112,108],[122,108],jade);
    return [g,'发育阶段 '+(v+1),['卵','幼虫','蛹','成虫'][v],'同批依序', '另查丝织史',
      ['卵是这组发育记录的起点。','幼虫是家蚕生活史的一个阶段。','蛹期与外面的茧不是同一概念。图示的是蛹。','成虫为蚕蛾。要证明古代某处已有丝织品，需年代和出土地点。'][v]];
  },'家蚕一生依次经历卵、幼虫、蛹、成虫。丝织物的年代和出处适合说明历史，不能代替发育记录。');
  move('biology.separate-a-life-scene-caption-from-a-period-activity-record','同一条鱼何时游到水草边','拖动 9:00—10:00 的时间线，点三处记录。每个圆点表示同一条鱼从石旁游到水草旁的一次记录。',22,0,60,1,v=>{
    const moments=[5,22,49],count=moments.filter(m=>m<=v).length,seen=moments.includes(v),X=m=>29+3*m;
    const g=plate(water)+swell(42,28,8)+oval(55,83,27,16,grey,muted,1)+
      r(5,j=>grassBlade(152+j*13,93,1.43+j%2*.48))+
      (seen?fish(127,62,.85)+arrow([79,83],[142,83],deep):pointTag(115,49,'此刻位置未记',ink,102))+
      l(29,111,209,111,deep,2)+moments.map(m=>tap(0,m,mark([X(m),111],m<=v?coral:deep,5)+txt(X(m),134,':'+String(m).padStart(2,'0'),34,ink,12))).join('')+
      handle([X(v),111],3);
    return [g,formatTime(v+540),'已记 '+count+' 次',seen?'一次到达':'查时间点','不是鱼的数量',
      '截至 '+formatTime(540+v)+'，累计 '+count+' 条到达记录。两次记录之间不补画鱼的位置。完整一小时内三次分别为 9:05、9:22、9:49。'];
  },'第 1 页图注只记录一次渔鸥捕鱼场景。三条金鱼在画面中与同一条鱼移动三次也是两种记录。比较上午、下午的次数需同样长的观察时段。','分钟','九时后');
  add('biology.suke-r356-swallow-nest-record','屋檐下的燕巢和亲鸟的往返','拖动到两处模拟时刻节点。切到原始照片，检查两次返回能否直接从空巢照片读出。',[R('上午八时后',0,30,12,'分钟'),C('资料',['返回日志','屋檐照片'])],(v,k)=>{
    const m=[12,24],seen=m.includes(v),X=t=>31+t*5.8;
    const g=plate(sky)+eaves(137,64,.88)+(seen&&!k?bird(131,32,.89,night):'')+
      (k?pointTag(117,125,'只见屋檐和巢',ink,113):l(31,116,205,116,blue,1.7)+
        m.map(n=>tap(0,n,mark([X(n),116],coral,4)+txt(X(n),134,'8:'+n,51,ink,12))).join('')+handle([X(v),116],5.8));
    return pairResult(k?'单张照片':'模拟日志',k?'巢在屋檐下':'8:'+String(v).padStart(2,'0'),k?'未记录亲鸟':'截至此刻',k?'不可计次数':m.filter(n=>n<=v).length+' 次返回',g,
      k?'单幅图只记录屋檐下有燕巢。日志所选的 '+formatTime(480+v)+' 无法由该照片核对。':'日志在 8:12 和 8:24 分别标记返回。'+(seen?'此刻记录亲鸟返回。':'时间点外不补画活动，空白不等于鸟不在。'),
      '巢址可以从屋檐图判断。若要核实当天两次返回，应列出两条带时刻的观察记录。题目未给具体时间，上图为示例。',rail(0,v,0,30));
  });
  inspect('biology.pep8l-swallow-query-scope','一窝雏燕和多种鸟的家园','从一处巢的喂食观察，逐步拉远到一片有多类生境的区域。点选尺度，检查需要哪类记录。',['一处巢','照料记录','多种栖息地'],v=>{
    const g=v===2?lawn()+pond(163,116,.91)+tree(61,119,1.68)+fir(107,116,82)+bird(64,62,.67)+bird(146,97,.62,ochre)+bird(167,48,.74,night):
      plate(sky)+eaves(118,82,1.23)+bird(130,67,.41,ochre)+bird(151,68,.4,ochre)+
      (v?bird(99,53,.97,night)+caption([118,49],59,108,'喂食记录',ink,68):'');
    return [g,['繁殖问题','亲鸟照料','多样性保护'][v],v===2?'多种鸟类':'雏燕出壳后',v===2?'多种生境':'巢内观察',v===2?'记录栖息地':'查喂食日志',
      ['巢中有雏鸟，进一步了解如何照料要查喂食记录。','喂食日志与出壳后亲鸟如何照料有关。','讨论保护多种鸟的家园，要看不同生境及多种鸟类的使用记录。'][v]];
  },'照料幼鸟属于个体繁殖行为问题。保护生物多样性则可以追问如何保留多种鸟的栖息地。');
  add('biology.separate-habitat-types-and-ecosystem-service-records-when-comparing-forest-scenes','两片森林看起来不同，径流呢','参考第 81 页并排画面，切换照片或同面积、同雨量、同时段的模拟径流表。物种排列和数据均为示意。',[R('乙地模拟径流',10,50,30,'份',5),C('材料',['外观','后附记录'])],(v,k)=>{
    const g=plate(mint)+r(2,j=>{const x=67+100*j;
      return b(x-44,25,89,108,sky,4)+r(4,i=>tree(x-28+i*18,109-i%2*5,j?1.42:.81+.31*(i%3)))+
        (j?'':fir(x+12,92,60)+hillside(x-32,118,4))+
        (k?lineBar(x-35,119,70,j?v:25,50,river):note(x,128,j?'桉树林':'热带雨林'))});
    return pairResult(k?'模拟径流':'观察排列',k?'甲 25 份':'植被有别',k?'乙 '+v+' 份':'径流未给',k?'甲 '+rel(25,v)+' 乙':'另例 '+v+' 份',g,
      k?'同样条件下，模拟乙地径流比甲地'+changeUnit(v-25,'份','多','少')+'。图中数字不能当作实际两种林地的通用结论。':'照片可比较外观和排列。当前滑条的 '+v+' 份只是模拟值，需另开可比资料层。',
      '判断生态系统服务须补证据。比较一次降雨后的径流要对齐地块大小、降雨情况和记录时段。',rail(0,v,10,50));
  });
  inspect('biology.silent-spring-evidence','从一本书到校园里的鸟鸣','点书封、今年林地和历年记录。书中提出的问题要怎样用本地资料核对？',['书封','校园一日','同季多年'],v=>{
    const g=v===0?plate()+b(67,26,101,105,deep,4)+b(74,28,91,100,mint,2)+
      txt(120,48,'寂静的春天',82,ink,14)+bird(114,91,1.14,night)+branch(117,110,.61):
      v===1?lawn()+tree(61,123,2)+bird(94,55,.91)+r(3,i=>arcPath([121,49],12+10*i,-32,32,blue,1.9)):
      bars([7,10,8,6],['甲年','乙年','丙年','丁年'],{max:12,values:true}).g;
    return [g,['著作信息','校园鸟鸣','模拟鸣叫次数'][v],v===0?'核书名':'同地点',v===2?'同季同一时段':'未形成对照','次数不等于只数',
      ['封面可核对书名，不能证明本校鸟鸣变少。','一次观察能够记录当时的鸟鸣，缺少同期对照。','示例四年记录是 7、10、8、6 次。丁年少于丙年，但不能说每年都下降。'][v]];
  },'本地鸟鸣变化应比较同季节、同地点、同时段且时长一致的历年记录。生态警示与现状证据分开。');


  const bodySignal=(v,P=[118,80],w=1)=>{
    const art=v===0?
      stroked('M-54 18L-37 9L-21 15L-7-2L12-5L22-18L38-10L49-13',ochre,3)+
        r(3,i=>at(-56,20,stroked('M0 0L-12-9L-17 0',clay,1.7),1,54*i))+
        d(-50,17,8,orange)+r(4,i=>l(47,-13,56,-28+i*9,clay,1.6)):
      b(-65,-13,130,26,rose,12,rasp,1.8)+r(5,i=>oval(-50+i*25,2,8,4,pink,rasp,1.1))+
      r(7,i=>d(-56+i*17,-6+i%2*13,2.75,plum))+arrow([-35,-26],[28,-26],violet);
    return at(...P,art,w);
  };
  inspect('biology.bnu-seven-lower-folio-112','“激素”是名称，还是作用','点术语、原始文献和作用示意。紫点只示意信息由血液运输，不表示真实大小和数量。',['名称','原始文献','作用'],v=>{
    const g=plate(v===2?blush:sun)+(v===2?bodySignal(1)+pointTag(117,122,'调节生命活动',rasp,118):
      tap(0,v===0?1:2,scroll(43,34,149,89,txt(116,63,'激素',81,clay,19)+r(3,j=>l(62,76+j*9,164,76+j*9,rock,1))+
        (v===1?pointTag(119,110,'年代与出处',ink,94):''))));
    return [g,['术语来源','核对命名时间','功能说明'][v],['名称字段','原文日期','调节作用'][v],v===2?'不是日期':'时间待核','两栏分开',
      ['术语出现的历史需要有时间标记的原文。','核对原始文献的日期和原文是否出现该词，本卡没有自行填入历史年份。','参与调节人体生命活动写入主要功能栏，不能当作命名依据。'][v]];
  },'查命名先核对有年代的原始文献。作用说明回答“做什么”，不回答“何时命名”。');
  const footprint=(x,y,s,a=0)=>at(x,y,p('M-13-22Q-18-12-10-1Q-4 6-9 21Q-13 34 2 36Q18 24 15 12L17-16Q20-32 0-29Q-10-29-13-22Z','#669ba9',deep,1)+
    oval(-8,-39,5.5,7,river)+r(4,j=>oval(j*7,-40+j*3,3.4-j*.24,5-j*.46,deep)),s,a);
  add('biology.bnu-seven-lower-folio-126','足迹图放大了，真实足长变了吗','拖动乙图的版面放大比例。两图取同一模拟接触轮廓，勾回各自的标尺，检查能否直接比较。',[R('乙图相对甲',60,120,110,'%',5),C('标尺',['未给','同步缩放'])],(v,k)=>{
    const g=plate()+r(2,j=>{const x=70+j*98,s=j?v/100:1;
      return footprint(x,78,s)+(k?l(x+26,76-28*s,x+26,76+28*s,ink,2)+r(2,i=>l(x+21,76+(i*2-1)*28*s,x+31,76+(i*2-1)*28*s,ink,1.6)):'')+
        txt(x,134,charName(j)+(k?' 同一尺段':' 图'),73,ink,12)});
    return pairResult('纸面比例','乙 '+v+'%',k?'图尺一起变':'缺真实比例',k?'同样实际长度':'不比较足长',g,
      k?'两条黑线表示相同的实际长度。乙图制版比例变到 '+v+'%，标尺也同比例改变，原轮廓仍相同。':'可直接描述接触轮廓。乙图在纸上的长度可随缩放改变，不能由此判定真实足长。',
      '足部对照图能反映接触轮廓形状。比较实际长度需核实比例，不能据此作个体诊断。',rail(0,v,60,120));
  });
  inspect('biology.bnu-seven-lower-folio-28','能从包装正面读到哪一项','点包装正面、标签和日期栏，查看虚构商品记录。这里练习读资料，不据图判断食品状态。',['正面','标签','日期'],v=>{
    const g=plate()+tap(0,(v+1)%3,at(113,79,
      p('M-45-56H47L41-32L46 39L51 55H-46L-42 31L-45-35Z',v===0?warm:mint,clay,1.3)+
      r(2,i=>l(-42,-48+i*95,44,-48+i*95,clay,1.5,'3 2'))+
      (v===0?bun(0,5,1.39)+txt(0,35,'包装示意',78,ink,12):
        archiveSheet(-39,-42,80,84,v===1?['配料顺序','保质期','资料出处']:['生产日期','未给出']))));
    return [g,['可见外观','文字记录','缺起算日期'][v],v?'有配料信息':'袋装形态',v===2?'不能算天数':'运输未记录','不推断状态',
      ['照片显示包装形态，没有运输时长、温度或完整营养信息。','题面有配料与保质期，仍需查看日期栏才能核对是否有起算点。','没有生产日期，无法算从生产到记录日已经过多少天。'][v]];
  },'保质期长短与实际经过天数不同。后者要有起算日期和对应记录日。');
  inspect('biology.bnu-seven-lower-folio-8','航海日记里能直接抄下哪些词','点船、日记和现代注释，区别当时的食物记录与后来的维生素名称。图形不代替原文引句。',['航海见闻','日记','后人名称'],v=>{
    const g=plate(sky)+b(18,98,202,40,water,3)+swell(39,127,10)+
      tap(0,0,p('M30 89H117L99 112H52Z',oak)+l(73,39,73,91,ink,2)+p('M68 41V84H30Z M78 47L106 83H78Z',paper))+
      tap(0,v===1?2:1,scroll(126,42,80,72,
        v===2?pointTag(165,73,'维生素',jade,62):bun(164,85,.91)+txt(166,58,'食物示意',69,ink,12)))+
      (v===1?caption([166,44],119,27,'日记所记',ink,73):'');
    return [g,['航行当天','同时代记述','后人解说'][v],v===2?'查引文年代':'食物种类','名称另查','不改写原话',
      ['当时的见闻与后来的科学命名并不发生在同一阶段。','航海日记中的当日食物种类属于当时的直接记录。','不能把后来的名称放进水手引语，要核对出处、原文和年代。'][v]];
  },'日记直接记录了什么就保留什么。后来的维生素命名应另列研究资料。');
  add('biology.endocrine-timeline','两地都在变化，先后能说明原因吗','拖动同期参照地区的第二年指标。两地数值均为模拟指数，用来区分时间变化与唯一原因。',[R('乙第二年指数',80,140,120,'',5),C('可用记录',['两地同期','只保留甲'])],(v,k)=>{
    const q=plot(k?[100,120]:[[100,120],[100,v]],['第一年','第二年'],{min:60,max:140,lo:57,hi:196,cols:[blue,ochre]});
    const g=q.g+(k?'':pointer([q.X(1),q.Y(v)],q.s));
    return pairResult('前后变化','甲 +20',k?'乙缺资料':'乙 '+sign(v-100),k?'无参照':'变化差 '+sign(120-v),g,
      k?'甲地饮食和生长记录都变了，只看时间先后无法识别两地是否同时变化。':'蓝线为甲，棕线为乙。'+(v===120?'两地同增 20，变化可能有共同背景。':'两地变化量相差 '+Math.abs(120-v)+'。')+'还要看其他条件，不能据此认定唯一原因。',
      '甲只有前后两个年份，乙补入同期条件相近的参照地区，更有助于识别共同的年份变化。',rail(0,v,80,140));
  });
  move('biology.health-history-source','纪念文章的年份应放哪一端','移动出版年，观察它和原研究的间隔。年份为课堂模拟，早期研究与后期人群资料分别标注。',2010,2001,2020,1,v=>{
    const x=36+8*(v-2000);
    const g=plate()+l(36,81,200,81,muted,2)+scope(49,50,.72)+
      r(3,j=>person(134+20*j,62,shades[j],.57))+mark([36,81],blue,5)+
      sliderPoint([x,81],8)+pointTag(60,115,'研究 2000',blue,83)+pointTag(166,115,'文章 '+v,ink,81);
    return [g,'事件年表','相隔 '+(v-2000)+' 年','所指事件不同','人群另查',
      '模拟研究记录在 2000 年，纪念文章在 '+v+' 年，两者相隔 '+(v-2000)+' 年。后期人群统计还应另查其统计时段与对象。'];
  },'纪念文章出版日期对应文章问世。找研究日期要看相应研究记录，不能把文章发表时间转填为研究时间。','年','文章发表年');
  add('biology.pep7u-hooke-book-date','从显微镜中的小室到公开图谱','按第 12 页胡克观察软木的故事，点小室、稿页或书本。两份有年份的附例是虚构年表，和胡克分开。',[C('画面',['软木小室','原始记录','图谱出版']),C('材料',['教材故事','虚构图册','笔记结集'])],(v,k)=>{
    const wall=grid(39,44,15,4,4,(x,y,i)=>at(x+(i%2)*2,y+(i%3),b(0,0,14,14,sun,3,clay,1.4)));
    const g=plate()+tap(0,0,focus(72,76,47)+wall)+tap(0,1,scope(138,99,.88))+
      tap(0,2,b(164,43,47,71,deep,4)+b(170,44,39,67,mint,2)+txt(189,79,k===2?'笔记':'图册',37,ink,13))+
      target(0,v,v,[72,136,187].map((x,j)=>[x,[75,98,77][j]])[v],v?23:41);
    const years=[['日期待核','日期待核','著作问世'],['1890 年','1890 年','1893 年'],['日期待核','日期待核','1912 年']][k];
    return pairResult(['可见结构','观察记录','出版事件'][v],years[v],k?'另例年表':'教材故事','保留来源',g,
      [ '左图为软木小室示意。出版年份只能确定著作问世。','另例为叶片记录，1890 年首次画下细节，1893 年图册出版。左图软木只表示教材背景。','另一份资料仅说明笔记在 1912 年结集出版，初次观察日期不明。'][k],
      '观察与出版分别登记。不能拿书的年份替代首次观察年份，教材转载也应保留原记录与后续出处。',rows(['软木小室','原始记录','图谱出版'],v));
  });
  inspect('biology.research-credit','追踪两条调节路径，分别给谁署名','点神经信号与血液运输示意，再把两份记录合并到团队资料中。紫点代表激素，图示不按比例。',['甲的资料','乙的资料','团队成果'],v=>{
    const g=plate(v===1?blush:sky)+
      tap(0,0,bodySignal(0,[119,v===2?46:80],v===2?.87:1.23))+
      (v===1?plate(blush):'')+(v?tap(0,1,bodySignal(1,[119,v===2?112:86],v===2?.94:1.26)):'');
    return [g,['甲 · 反射','乙 · 内分泌','团队比较'][v],v===1?'血液运输':'神经信号',v===0?'神经调节':'激素调节','核对贡献',
      ['甲记录反射活动中的神经信号，证据对应神经调节。','乙整理分泌物随血液到达作用部位的证据，对应激素调节。','团队完成两类调节的比较。署名顺序不能说明全部成果都由第一人独立完成。'][v]];
  },'把贡献配回各自记录。核对日期看原始报告，个人分工要看贡献说明。激素可随血液运输。');


  const book=(x,y,s=1)=>at(x,y,p('M-46-24Q-20-31 0-20Q19-31 46-24V28Q27 20 0 32Q-18 20-46 28Z',chalk,clay,1.4)+
    l(0,-19,0,30,rock,2)+r(2,j=>r(4,i=>l(-39+j*46,-13+8*i,-8+j*46,-13+8*i,rock,1.4))),s);
  const notice=(x,y,items,n=0)=>at(x,y,b(-30,-42,60,84,paper,5,muted,1.2)+
    b(-16,-46,32,9,grey,2)+r(items.length,j=>tile(-26,-27+j*20,52,19,items[j],j===n?sun:fog,ink,12)));
  const days=(x,y,n,count,color=jade)=>r(count,i=>b(x+i*13,y,11,14,i<n?color:smoke,2));
  const runner=(x,y,s=1,k=0,c=teal)=>at(x,y,
    d(8,-34,8,warm,oak,1)+p('M0-35Q6-49 16-38L18-34L10-35L7-30Z',night)+
    l(-4,0,4,-23,c,12)+stroked('M2-19L-12-11L-21-15M5-15L14-8L20-13',oak,3.7)+
    (k?stroked('M-5 1L-20 7L-24-5M-2 0L8 9L17 22',night,5):stroked('M-5 0L-10 13L-24 11M-3 0L12 6L11 20',night,5)),s);
  inspect('biology.hiv-everyday-contact','展板上的握手场景需要哪条资料','点握手画面与科普资料栏，分清日常交往、资料出处和不应公开的个人信息。',['画面','科普说明','隐私'],v=>{
    const g=plate()+tap(0,1,person(60,119,blue,1.68)+person(174,119,teal,1.68)+
      stroked('M73 84L99 95L117 88M158 84L135 95L117 88',oak,5)+target(0,v,1,[117,88],11))+
      (v===2?tile(56,26,127,26,'不公开身份',blush,rasp):pointTag(118,37,v?'查权威资料':'日常握手',ink,111));
    return [g,['画面事实','教材说明','隐私边界'][v],['普通交往','日常接触','不贴标签'][v],'不推断身份','保留资料来源',
      ['画面描绘两人握手，不能由此给任何人贴上标签。','题给科普卡明确说明握手不传播艾滋病病毒。班报应引用权威科普资料。','解释日常交往情境，无须披露个人健康资料。'][v]];
  },'围绕握手这一具体情境引用权威科普解释，保护个人隐私，不传播猜测。');
  add('biology.independence-and-dialogue','把自己的想法与倾听放在一起','点两人之间的箭头，试着分别打开提出方案和听取建议。两个动作能否同时出现？',[C('自己拟方案',['暂不提出','提出方案'],1),C('听取建议',['暂不听','愿意听'],1)],(v,k)=>{
    const g=plate()+person(49,114,blue,1.47)+person(188,114,teal,1.47)+
      tap(0,1-v,arrow([78,65],[156,65],v?blue:smoke)+pointTag(116,46,v?'我先画一版':'还没提出',ink,97))+
      tap(1,1-k,arrow([156,94],[78,94],k?jade:smoke)+pointTag(116,114,k?'想听听建议':'暂不听取',ink,97));
    return pairResult('小组对话',v?'有独立思考':'方案尚未说',k?'愿意交流':'未见倾听',v&&k?'两者并存':'还差一项',g,
      (v?'小林先提出自己的方案。':'对话中还没提出个人安排。')+(k?'也给同伴表达建议的机会。':'暂未听取同伴建议。')+'只描述这次对话。',
      '自己安排周末并愿意听家人意见，或者先画方案再请同伴建议，都体现独立思考与交流可以并存。',rows(['暂不提出','提出方案'],v));
  });
  add('biology.jishao-eight-upper-drawing-purpose','办过讲解，能直接看出学习效果吗','点开同组学生前后作答记录，拖动后测答对人数。每次 10 人作答同一道题，数字为示例。',[R('后测答对',0,10,8,'人'),C('材料',['讲解图','同组同题表'])],(v,k)=>{
    const g=k?plate()+r(2,j=>txt(119,43+53*j,(j?'讲解后 '+v:'讲解前 6')+' / 10',146,ink,13)+days(55,52+j*53,j?v:6,10,j?teal:blue)):
      plate()+b(82,32,119,57,paper,4,smoke,2)+person(61,115,teal,1.7)+l(76,85,124,57,clay,2)+
      leafBlade(140,79,1.15,24)+r(3,j=>person(121+j*32,131,shades[j],.87));
    return pairResult(k?'同题正确率':'现场画面',k?'前 60%':'正在讲解',k?'后 '+v*10+'%':'不含成绩',k?sign(v*10-60)+' 个百分点':'另例 '+v+' 人',g,
      k?'同一组同题正确率'+changeUnit(v*10-60,'个百分点')+'。前后差异不等于已经证明唯一原因。':'画面只能说明志愿者在讲解。滑条模拟的 '+v+' 人是另附表格，照片没有给出这个数。',
      '图注可记志愿者讲解展板。核对答题正确率变化，应看同组学生听讲前后同题的成绩。',rail(0,v,0,10));
  });
  inspect('biology.jishao-eight-upper-opening-scene','家庭合影能说明整个学期吗','切换两张活动图与学期记录。画面中的场景、参与范围和长期结果要分别核对。',['山水出行','跳绳照片','学期资料'],v=>{
    const g=v===0?lawn()+peak(83,88,55)+peak(157,91,62)+pond(128,100,.88)+
      r(3,j=>person(69+j*36,129,shades[j],j===1?.89:1.45)+b(62+j*36,j===1?107:94,15,18,orange,4)):
      v===1?lawn()+r(3,j=>{const x=53+j*65;return person(x,107,shades[j],1.33)+stroked('M'+(x-10)+' 90C'+(x-43)+' 6 '+(x+43)+' 6 '+(x+10)+' 90',clay,1.5)}):
      ledger([['材料','学期初','学期末'],['照片','一张','未给'],['可比记录','未给','未给']],(_,i)=>i===2?sun:null);
    return [g,['同行看风景','集体活动','长期变化'][v],v===2?'缺可比记录':'只有一刻','不能推到全班','不作健康结论',
      ['几个人一同面对山水，图外的运动频率和健康情况没有记录。','一幅跳绳图只能记录一次活动，不能说明全学期人人都有进步。','要评价前后变化，需同一范围、相同指标和时间可比的记录。'][v]];
  },'照片可描述同行看风景或跳绳。不能从一张出行图概括一家人的健康水平，也不能代表全班一学期的变化。');
  inspect('biology.jishao-eight-upper-reading-purpose','把书目卡翻到出处栏','点标题、说明或页尾，在题给目录结构中定位问题的答案。只做文献检索练习。',['标题','说明','出处'],v=>{
    const g=plate()+archiveSheet(31,28,174,100,['产品甲 · 名称','目录按名称排列','资料出处 · 书名栏'],v);
    return [g,['识别条目','核对顺序','追查原文'][v],['名称字段','按产品名称','查看末尾'][v],'只按题文','不推用法',
      ['标题标记当前条目，想查排序要看目录说明。','题面明确按产品名称排序，未给其他使用信息。','核对说明来自哪本书，要看末尾资料出处。'][v]];
  },'先确定问题，再查能回答它的字段。该段可回答排序及出处位置，不用于个人用药判断。');
  inspect('biology.scientist-source-and-contribution','研究史上的线索、问题与团队成果','按传记叙述选择不同材料，给查阅古籍、比较记述与团队成果分别找依据。图中没有复刻史料原文。',['查阅','比较','团队','荣誉'],v=>{
    const g=plate(sun)+[book(118,77,1.65),
      book(76,75,.97)+notice(174,78,['对照','疑问','笔记'],1),
      r(3,j=>person(70+j*47,113,shades[j],1.53))+pointTag(118,34,'共同研究',ink,96),
      p('M92 30L101 65L130 69L145 30H127L115 50L109 30Z',rasp)+d(119,86,26,gold,ochre,2)+
      polygon(regular(5,[119,86],14),warm,ochre,1.2)][v];
    return [g,['古籍记录','研究笔记','合作资料','获奖记录'][v],['寻找线索','比较和疑问','研究成果','后续评价'][v],'事件各有来源','顺序分开',
      ['传记中团队查阅古籍，这一环节提供研究线索。','研究笔记里比较古籍记述、提出疑问，更能说明怎样从文献中发现问题。','研究成果要查团队资料，与古籍本身提供的线索分开。','获奖说明后续评价，不能代替早先的研究记录。'][v]];
  },'整理屠呦呦研究史时，把查阅文献、提出问题、研究贡献和后来的荣誉分列。题中未提供的引文和年份不补写。');
  inspect('biology.suke-r356-historical-record-and-modern-view','辨认古籍原文和今天的评语','点卷轴和旁注，核对每条信息的说话人。画面仅标注资料类型，没有虚构古籍引文。',['史料','转述','今评'],v=>{
    const g=plate(sun)+tap(0,0,scroll(30,36,76,84,r(5,i=>r(5,j=>b(40+i*12,45+j*13,6,8,i===3?rock:clay,1)))))+
      archiveSheet(117,28,96,100,['原始记载','后人转述','今天看来'],v);
    return [g,['古人所记','后人概述','现代编者'][v],['查原文','应标转述','当代评价'][v],'注明年代','不能倒填',
      ['核对古人是否使用某个词，优先看所引原文。','用现代术语转述时，要把转述者和原作者分清。','“今天看来”说明这是现代编者评价，不能作为古人的原话。'][v]];
  },'古代记录与现代评价的时间、主体不同。展柜上的现代术语是否见于古籍，需核对原文。');
  inspect('biology.suke-r356-nickname-and-fact','俗称能说明整个发育环境吗','点开技术俗称、胎儿期说明和出生记录。图用生命阶段标记，母体示意不按比例。',['俗称','胎儿期','出生年'],v=>{
    const g=plate(blush)+(v===0?book(119,78,1.55)+pointTag(118,75,'“试管婴儿”',plum,98):
      v===1?bodyOutline(91,78,1.29)+oval(92,82,11,14,pink,rasp,1)+d(92,78,4,plum)+
        stroked('M95 85q-10-6-6 4q4 3 7-2',plum,2)+caption([99,84],165,75,'母体内',rasp,66):
        archiveSheet(45,30,147,96,['出生事件','对应年份','阶段环境另查']));
    return [g,['技术名称','题面说明','事件日期'][v],['名称有限','母体内','首例出生'][v],'按阶段核对','查对应资料',
      ['“试管”出现在俗称中，不表示全部发育阶段的环境。','题目明确胎儿期仍在母体内，按这一阶段的说明记录。','首例出生年份说明一个事件，不能代替各发育阶段所在环境的资料。'][v]];
  },'俗称不能直接当作整个发育过程的描述。核对具体阶段，应查清楚说明该阶段环境的资料。');
  move('biology.suke-r356-wellbeing-at-a-glance','一帧课间画面可以代表多久','拖动示意动画的进度，让两名儿童跑过画面。再想一想，活动剪影能否代表完整学期。',45,0,100,5,v=>{
    const x=41+1.59*v;
    const g=lawn()+tree(194,86,1.29)+tree(50,81,1.17)+b(21,88,197,46,'#d69370',5)+
      r(3,i=>l(24,91+i*20,216,91+i*20,chalk,1.2))+runner(x,78,.85,Math.floor(v/10)%2)+
      runner(43+1.48*v,105,.93,Math.floor(v/10+1)%2,blue);
    return [g,'一次课间','两人跑步','模拟帧 '+v+'%','学期记录未知',
      '画面可记录两名儿童正在户外跑步。动画只是示意，不能作为真实活动时长、全班生活或个人健康的记录。'];
  },'更准确的标题是“一次课间活动剪影”。单张画面没有提供完整身体、心理和社会生活资料。','%','动画进度');
  inspect('biology.training-evidence','认出图示和模拟表现怎样分别记录','点开器材识别、观看与教师反馈。边框只表示现有记录，不展示任何实际操作步骤。',['识图','观看','模拟反馈'],v=>{
    const g=plate()+[notice(77,78,['图示','名称','已识别']),person(77,115,teal,1.76),notice(77,78,['项目甲','项目乙','反馈'],2)][v]+
      archiveSheet(124,34,82,89,v===2?['甲待复习','乙已记录']:['图片栏',v?'已观看':'名称正确']);
    return [g,['说出名称','看过示范','逐项观察'][v],['识别图示','观看经历','教师反馈'][v],v===2?'核具体表现':'实际表现另查','不混合记分',
      ['正确说出名称支持识图能力，不足以推出模拟表现。','观看示范是一项经历，没有给出每个项目的观察结果。','要核对模拟中哪项需要再学，应查指导教师的分项观察记录。'][v]];
  },'识图、观看和指导下的模拟练习各有证据。示例反馈不记录真实学员成绩，也不提供现场指导。');


  // Historical reconstructions and classroom records are kept separate.
  const oldWorld=(x,y,s=1,color='#eac4b1')=>at(x,y,
    b(-98,-55,196,110,color,6)+d(48,-30,14,'#f8e1a0')+
    p('M-98-11L-62-29L-27-5L23-21L68-9L98-23V55H-98Z','#a49391')+
    p('M-97 26L-70 14L-44-22L-30-19L-15-1L20 21L58 24L98 18V55H-98Z',oak)+
    p('M-57-3L-45-24L-28-20L-13 1L-30-10L-35 7L-41-16Z',orange)+
    p('M-45-24Q-74-35-42-39Q-56-54-25-51Q-8-49-16-43Q9-36-11-34L-32-30L-35-21Z','#6c6d75')+
    p('M-98 36Q-67 23-29 34T47 35L98 23V55H-98Z','#55889c')+
    swell(-69,43,4)+swell(34,47,3),s);
  const molecule=(x,y,s=1)=>at(x,y,
    wire([[-10,-8],[0,1],[11,-4]],deep,2.6)+l(0,0,-2,12,deep,2.1)+d(-10,-8,4,blue)+d(11,-4,4,orange)+d(0,1,6,teal)+d(-2,12,3,grey),s);
  const planet=(x,y,s=1,c=orange)=>at(x,y,d(0,0,41,c,clay,1)+
    p('M-40-9Q-18-24 1-15L15-23L30-19L11-6L-3-9L-18 3L-36 8Z M-15 32L-12 15L24 12L37 5Q29 27 12 32Z','#823d2d70')+
    oval(20,-12,9,5,'#ffce9a77')+oval(-16,20,6,4,'#6d442765')+oval(-11,-30,10,5,'#fff9'),s);
  const skyField=()=>plate(night)+r(27,i=>d(24+((i*83)%189),25+((i*19)%107),i%3?.7:1.55,paper));
  const bedrock=(x,y,level=-1)=>at(x,y,
    r(4,i=>tap(0,1,b(-86,-50+i*25,172,24,[warm,rock,sand,ochreLight][i],2,level===i?coral:paper,level===i?2:.6)+
      r(9,j=>oval(-78+j*19,-37+25*i+4*sin(j*58),4.6,2.1,'#6b453442')))));
  const stone=(x,y,s=1)=>at(x,y,p('M-28-21L-4-27L22-21L32 6L17 23L-21 26L-31-8Z','#d3b390',clay,1.2)+
    r(7,i=>d(-25+8*i,-16+5*sin(43*i),1.5,rock)),s);
  const traceFossil=(x,y,s=1)=>at(x,y,stroked('M-22 10Q-23-8-10-13Q13-20 16-3Q17 14-2 14Q-13 10-10 1Q-6-8 4-3T0 5',oak,3)+
    r(8,i=>seg(polar([0,0],14,23*i-99),polar([0,0],19,23*i-105),clay,1.6)),s);
  const gapPoint=(x,y,s=1)=>at(x,y,d(0,0,13,paper,muted,1)+txt(0,6,'?',20,ochre,17),s);
  const labSource=(x,y,w=65)=>b(x,y,w,60,ice,8)+r(3,i=>molecule(x+17+17*i,y+21+i%2*18,.69));
  inspect('biology.early-earth-origin-hypotheses-evidence','岩层记录和模型各能支持哪一步','点选古老地层、环境资料和概念模型。示意化石只表示“有年代的可靠遗迹”，不代表最早生命的外形。',['岩层','环境','模型','缺口'],v=>{
    const g=v===0?plate()+bedrock(118,78,0)+traceFossil(120,41,.64):
      v===1?oldWorld(118,77)+pointTag(173,39,'何种证据？',ink,85):
      v===2?plate()+stone(69,77,1.22)+arrow([119,78],[143,78],blue,'3 3')+labSource(149,46):
      plate()+stone(58,76,.92)+gapPoint(121,76)+stone(176,76,.92)+traceFossil(177,78,.67);
    return [g,['经评估遗迹','环境证据','模拟记录','保存有缺口'][v],['古老岩层','地质支撑','有机物线索','未发现'][v],['生命活动线索','核对模型假定','不是全部路径','不等于不存在'][v],'结合独立证据',
      ['经过年代和来源核查的可靠遗迹，与当时生命活动的实际存在有关。','不同解释采用的环境前提不同，需先核对地质证据是否支持各自前提。','模拟结果只支持给定情形下一些有机物可能形成，不能还原生命出现全过程。','未发现完整化石还可能与保存和发现条件有关，不能断定更早时从无生命。'][v]];
  },'把岩层遗迹、环境假定和模型结果分别登记，再查它们能否相互支持。孤立线索不能排除全部其他解释。');
  inspect('biology.jishao-r357-model-boundary','拉远看，模型覆盖了整段历史吗','点时间线上的窗口。蓝框表示报告讨论的一个可能环节，其余位置没有给定证据。横向顺序仅为示意。',['模型窗口','缺失环节','完整叙述'],v=>{
    const g=plate()+l(30,80,207,80,smoke,3)+r(3,j=>{
      const x=58+j*60;
      return tap(0,j,b(x-28,38,55,78,j===v?sun:paper,5,j?muted:blue,j?1:2)+
        (j?gapPoint(x,76):molecule(x,77,1.34))+txt(x,107,['线索','待查','待查'][j],50,ink,12));
    });
    return [g,['给定模型','中间证据','全程结论'][v],v===0?'可能出现':'资料未给',v===2?'无法还原':'保留限定','只覆盖局部',
      ['报告说“在模型中可能出现”，只为本环节提供线索。','相邻环节缺证据，图形上的连线不能把空白填上。','不能把一个模型中的可能情形写成已经重现全部历史。'][v]];
  },'保留“模型中”和“可能”。起源研究的一项线索不等于完全复原起源历史。');
  move('biology.jishao-r357-model-limit','简化模型保留了画面中的哪些东西','拖动观察框，逐层加入地形、水面、树木和云层。每一档都是课堂示意，不是全球环境照片。',2,1,4,1,v=>{
    const g=plate(sky)+peak(87,117,75)+peak(156,115,45)+b(20,113,197,23,sand,3)+
      (v>=2?pond(141,110,.91):'')+(v>=3?fir(58,118,50)+tree(185,124,1.23):'')+(v===4?cloud(145,37,1.12):'')+
      dottedPath(boxPoints(24,23,190,109),deep);
    return [g,'课堂模型',v+' 类图层',['地形','加入水面','加入植被','加入云层'][v-1],'仍有省略',
      '已画出的要素有 '+['地形','地形和水面','地形、水面和树木','地形、水面、树木和云层'][v-1]+'。未画出的环境因素不等于不存在。'];
  },'标题应保留“课堂环境模型示意图”。简化模型突出部分特征，不能当作全球实景或全部环境要素。','层','保留要素');
  inspect('biology.origin-model-evidence','一份检出记录，最远能解释到哪一步','点历史研究结果卡，再查看材料层次与仍缺的证据。彩点只是有机小分子图标，不表示分子结构或实验过程。',['检出记录','物质层次','生命活动'],v=>{
    const g=plate()+archiveSheet(28,32,91,91,['历史记录','氨基酸','检出'],v)+
      (v===2?gapPoint(170,78,1.86):focus(170,78,37)+r(v?3:1,i=>molecule(170+(v?16*(i-1):0),v?68+(i%2)*22:78,v?.7:1.35)));
    return [g,['原始结果','有机小分子','独立证据'][v],v===2?'尚待核对':'报告有检出',v===1?'物质线索':'不证明生命','不判唯一路径',
      ['报告明确写的是检测到氨基酸。','氨基酸归入这里的有机小分子，物质出现与生命活动是不同问题。','资料没有报告生命系统的存在，更未证明唯一的起源路径。'][v]];
  },'该历史模拟材料为某些物质可能出现提供线索。不能由检出记录推出已形成生命。');
  inspect('biology.origin-of-life-organics-versus-life-evidence','从有机物线索跳到生命，还缺哪类记录','点两张模型卡和化石资料，检查每份证据是在回答起源问题还是在说明已有生物的演化。',['两模型','生命活动','化石记录'],v=>{
    const g=plate()+[tap(0,1,labSource(34,40)+labSource(139,40)+note(68,124,'模型甲')+note(171,124,'模型乙')),
      archiveSheet(33,24,170,108,['有机物 · 有记录','持续活动 · 未知','信息延续 · 未知']),
      stone(69,82,1.14)+traceFossil(65,84,.84)+stone(168,76,1.21)+traceFossil(169,76,.9)][v];
    return [g,['相同报告项','缺少资料','带年代的遗迹'][v],['有机物','维持与延续','已有生命'][v],['后续解释有别','需独立证据','演化线索'][v],'标题应分开',
      ['两个模型都报告有机物，后续解释仍可能不同。要核查各自前提和独立证据。','只知有机成分，缺少持续生命活动和信息延续等证据，也不能锁定起源地点与日期。','带年代的化石资料可以帮助比较已有生物的结构变化，须结合地层与分支关系。'][v]];
  },'起源相关的物质线索、能否维持生命活动和已有物种的演化是不同层次的问题，标题不能合并成一个结论。');
  inspect('biology.pep8l-origin-claim-strength','多个解释之间，证据排除了谁','点开左右两条解释，再把天文资料放回中央。图中的连线表示可能符合，并非证明。',['解释甲','解释乙','天文记录'],v=>{
    const g=skyField()+planet(63,74,.83)+molecule(64,72,1.18)+r(2,j=>tap(0,j,dashed([101,74],[149,46+j*60],v===j?gold:smoke)+
      tile(144,29+j*60,65,35,'解释'+charName(j),v===j?sun:ice)))+clickAt(0,2,63,74,38);
    return [g,['甲待检验','乙待检验','有机物记录'][v],'保留可能性','生命活动待查','不称唯一答案',
      ['存在一条可能解释，并不意味着其他解释已经排除。','要区分两个假设，还需能判别它们的独立资料。','天文资料提到有机物，若要说已有生命，还缺生命活动的证据。'][v]];
  },'提出假说与证实假说是不同事件。保留“可能”，并列出支持与限制。');
  inspect('biology.pep8l-primitive-earth-illustration','早期地球的天空，哪个颜色更可信','点两幅不同配色的想象图，再看它们所用资料。颜色只演示画者选择，不代表已知的远古天空。',['想象图甲','想象图乙','核对出处'],v=>{
    const g=v<2?tap(0,1-v,oldWorld(119,77,1,v?'#a9c8d8':'#e6ac88')+pointTag(157,105,v?'乙 · 复原':'甲 · 复原',ink,80)):
      ledger([['图','研究依据','颜色'],['甲','待核','橙调'],['乙','待核','蓝调']],(i,j)=>j&&i===1?sun:null);
    return [g,['暖色画面','冷色画面','依据未附'][v],'同一题材','不是现场拍摄',v===2?'暂难比较':'查采用的资料',
      ['画面中的颜色、山形等含有推测。点一下换另一幅。','同一场景也可有不同想象图，画得像不能代替依据。','比较两位作者采用的研究材料及其与重建内容的联系，不能只按色彩选。'][v]];
  },'“想象图”表示依据有关材料作出的推测画面。证据未给时，无法由画面本身确定实际颜色。');
  inspect('biology.separate-habitability-clues-from-direct-evidence-of-life-in-a-planet-report','火星地形是环境线索还是生命证据','按第 56 页主题点两个模拟观测区。放大位置甲的沟纹，再查位置乙的温度资料。',['地点甲','地点乙','合并审查'],v=>{
    const g=skyField()+planet(72,77,.97)+target(0,v,0,[54,85],8)+target(0,v,1,[82,60],8)+
      lensLine(v===1?[90,60]:[61,85],[134,71])+focus(170,77,39)+
      (v===0?d(170,77,37,ochreLight)+stroked('M154 46Q184 56 162 71T186 101M191 59L166 70M144 80L171 90',clay,3):
       v===1?b(166,49,9,42,pink,3,rasp,1)+d(170,94,9,rasp)+l(170,67,170,90,rasp,4):gapPoint(170,77,1.68));
    return [g,['沟纹示意','温度记录','地点不同'][v],v===0?'疑似旧水流':v===1?'另一处观测':'环境两类线索','未证实生命','另需独立证据',
      ['地形可能与旧水流有关，只提供环境线索。','乙是另一位置，温度记录不能当成甲地的同址数据。','两份环境材料仍不等于生命活动记录，标题应交代各自地点和证据类型。'][v]];
  },'可能适居与确认有生命是两个问题。模拟中的地貌与另一处温度记录均属环境资料。');
  inspect('biology.suke-r354-past-earth-picture-not-camera','画作日期不等于海岸形成日期','点远古复原画和今天的海岸示意。再打开日期栏，把绘制、拍摄、场景年代对应起来。',['复原画','照片示意','日期栏'],v=>{
    const g=[oldWorld(118,77),plate(sky)+peak(82,102,60)+b(18,85,202,52,water,4)+
      p('M18 116Q75 87 126 112T220 119V137H18Z',sand)+swell(94,98,7)+pointTag(160,38,'今日海岸',ink,72),
      ledger([['材料','日期所指'],['复原画','绘制时间'],['照片','拍摄时间'],['古海岸','另查年代']],(x,y)=>y===3?sun:null,{weights:[1,1.38]})][v];
    return [g,['想象重建','现代拍摄','时间字段'][v],v===1?'画面所见':'古环境推测','制作≠形成','材料与景象分开',
      ['古环境复原图依据证据作出推测，并非当时拍摄。','当代海岸照片记录拍摄时的可见景象，这里用示意画表示照片类型。','一幅画可以今天完成，却表现很久以前的海岸。作画时间不能代替地质年代。'][v]];
  },'“原始地球”场景要标注推测性质。绘制日期、照片日期和画面所指年代应分列。');
  inspect('biology.suke-r356-possibility-in-summary','换一个连接词，结论变了多少','点概念图中的连接词，观察证据与结论之间的箭头。下方按钮保留或改变原图的语气。',['最可能','肯定','亲眼见到'],v=>{
    const g=plate()+stone(65,80,1.17)+traceFossil(62,77,.85)+oldWorld(177,79,.4)+
      arrow([89,78],[142,78],v?coral:blue,v?'':'4 3')+pointTag(117,36,['最可能','肯定','亲眼见到'][v],v?rasp:jade,86)+
      txt(61,128,'现有资料',78,ink,12)+txt(177,128,'复原解释',78,ink,12);
    return [g,['保留推测','把握过强','来源改变'][v],v?'资料没有增加':'较可能解释','看连接语','核对证据',
      ['“最可能”仍保留不确定性。','连线从推测改成肯定，证据却没有变化，语气超出了原图。','由资料推测不能改成亲身目击。即使箭头画得很实，也没有多出现场记录。'][v]];
  },'概念图不仅看方框里的词，还要读连接语。“最可能”指目前较有可能的解释。');


  const breadSlice=(x,y,s=1)=>at(x,y,p('M-28-12C-47-45 46-46 28-12L29 28H-29Z','#ffdfa2',clay,4)+
    r(14,i=>oval(-19+(i*13)%37,-21+(i*17)%42,2+i%3,2+i%4,ochreLight,ochre,.5)),s);
  const yogurt=(x,y,s=1)=>at(x,y,p('M-24-21H24L18 30H-18Z',paper,deep,1.4)+
    b(-26,-25,52,7,teal,2)+b(-18,-11,36,22,sky,1)+d(0,0,7,rasp),s);
  inspect('biology.fermentation-record-physical-versus-chemical-signs','一张食品照片能看见气体名称吗','点击面包切面和标签资料，区分看见的现象、测量项目与能识别类别的记录。只读已有材料。',['孔洞','酸度','成分','口感'],v=>{
    const labels=['外观变化','酸度增加','检出某种酸','个人感受'];
    const g=plate()+tap(0,v?0:1,v?yogurt(67,75,1.27):breadSlice(67,82,1.18))+
      archiveSheet(115,24,98,108,labels,v);
    return [g,['孔洞、小泡','酸性特征','已有检测项','口感评分'][v],labels[v],v===2?'核具体项目':'不能识别种类','不猜菌种',
      ['孔隙、裂纹与气泡是外观资料，不能直接读出气体成分。膨起也可能有物理原因。','产品酸度记录描述酸性特征，不能由变化直接确定酸的类别。','若原表明确注明某种有机酸的检测结果，才可按该项目报告。','评分描述感受，不能用来给酸或微生物命名。'][v]];
  },'同一食品的照片、标签、酸度、成分记录和口感各自支持不同信息。核实具体类别要查已有可靠记录。');
  add('biology.food-fermentation-microbes-product-evidence','食品名称、切面与标签怎样对应','点选面包或酸奶，再打开配套科普卡。图中仅转述资料，并未给出实际制作方法。',[C('成品',['面包','酸奶']),C('证据',['照片','科普卡','比较条件'])],(v,k)=>{
    const g=plate()+tap(0,1-v,v?yogurt(65,77,1.29):breadSlice(67,81,1.32))+
      (k?archiveSheet(115,26,98,104,k===2?['原料不同','时长不同','菌种不同']:v?['酸奶','乳酸菌','乳酸']:['面包','酵母','二氧化碳']):
        focus(164,73,38)+(v?oval(164,77,30,20,paper,smoke):r(7,j=>oval(...polar([165,74],21,j*51),3+j%5,6-j%2,ochreLight,ochre,.6))));
    return pairResult(v?'酸奶':'面包',k===0?'仅外观':k===1?v?'乳酸菌 · 细菌':'酵母 · 真菌':'多项不同',k===1?v?'乳酸':'二氧化碳':'物质需另查',k===2?'不能单独归因':'分清记录来源',g,
      k===2?'两份记录中的原料、时长和菌种同时不同，不能把酸度差异只归因于一个因素。':
      k===0?(v?'一杯白色食品的照片未交代生产类别，需要核对可靠产品资料。':'切面照片可以记录孔隙分布，不能直接读出气体名称。'):
      v?'科普卡中酸奶是成品，乳酸菌属于细菌。题面另有乳酸相关记录。':'本题科普资料说明面包孔洞与二氧化碳相关。这一信息来自文字证据，不能从孔形猜出。',
      '同一项目对照要核对记录口径。乳酸菌属于细菌，酵母属于真菌。照片可描述形态，具体作用要结合标签及已有产物资料。',rows(['面包','酸奶'],v));
  });
  inspect('biology.food-history-periods','“当时已有”要怎样画在年表上','按第 129 页文字，点时间轴的三段。书面记载能给时间界限，不能直接定位首次出现。',['更早','西汉','现代效率'],v=>{
    const g=plate(sun)+l(33,97,209,97,clay,2)+r(3,j=>{
      const x=56+63*j;
      return tap(0,j,mark([x,97],j===v?coral:oak,5)+
        [gapPoint(x,61,1.31),bun(x,69,1.11),notice(x,63,['工时','产量'],0)][j]+txt(x,125,['起点？','已有','另查'][j],55,ink,12));
    });
    return [g,['首次日期','文献节点','效率主张'][v],['未给','已有应用','工时与质量'][v],v===1?'不等于首创':'补查证据','区分年代',
      ['在西汉之前是否存在，要看更早资料。','可表述为西汉时已有相关面食的应用记载，不写首次发明于西汉。','现代效率要另查同样产量与质量要求下的工时资料。'][v]];
  },'古书年份与事物首次出现的年份可能不同。丝织品历史和传统面食历史都要保留这一界限。',1);
  add('biology.key-vs-rank-chart','先辨认树叶，还是查它属于哪个科','点上下两层资料。模拟检索只在三张候选卡内有效，不能拿虚构代号给真实植物命名。',[C('候选图',['宽叶甲','窄叶乙','针叶丙']),C('工具',['形态检索','分类等级'])],(v,k)=>{
    const g=plate()+r(3,j=>{
      const x=51+j*66;
      return tap(0,j,b(x-27,26,55,57,activeShade(v,j),6)+[leafBlade(x-8,78,1.43,21),at(x,77,p('M0 0Q-9-21 0-45Q10-17 0 0Z',leaf,jade,1.2)),sprig(x,62,.61)][j]);
    })+pointTag(119,111,k?['科一 › 属甲 › 种甲','科一 › 属乙 › 种乙','科二 › 属丙 › 种丙'][v]:
      ['叶宽 › 候选甲','叶窄 › 候选乙','针形 › 候选丙'][v],ink,176);
    return pairResult(k?'等级关系':'按特征辨认','候选 '+charName(v),k?(v===2?'科二':'科一'):'查检索表',k?'科 ＞ 属 ＞ 种':'看图中性状',g,
      k?'模拟分类图将甲乙放在同科，丙归另一科。判断是否同科要看分类归属。':'先按可观察性状缩小候选范围。真实检索表还要核对叶序、果实等对应性状。',
      '鉴别未知材料查检索表。已知种名，要查科、属、目等上级类群，读分类等级图。',rows(['宽叶甲','窄叶乙','针叶丙'],v));
  });
  add('biology.life-evidence-several-processes','会动、会变大就够了吗','切换几份前后记录，比较一次表面变化和多种生命活动。只做观察推理。',[C('记录',['巡检车','晶体','幼株','雏鸟']),C('时间',['初看','稍后'],1)],(v,k)=>{
    const g=lawn()+[bus(68+76*k,107,blue)+b(178,63,22,48,rock,3)+(k?arrow([154,78],[139,42],coral):''),
      polygon(regular(6,[119,74],k?47:23),glass,deep,1.8)+r(6,j=>seg([119,74],polar([119,74],k?47:23,j*60-90),water,1.5)),
      at(119,124,smallStem(0,0,k?1.52:.85),1,k?19:-13)+bulb(k?175:50,46,11)+(k?leafBlade(120,95,.67,-50):''),
      bird(119,82,k?1.73:.93)+(k?seed(156,76,.44):'')][v];
    return pairResult(['巡检车','结晶','植物','雏鸟'][v],k?['避障','体积增大','新叶与偏向','进食与长大'][v]:'初始形态',v<2?'单一现象':'还可看反应','多项综合',g,
      !k?'先留存初始图，再比较下一次记录。':['传感器和程序也可实现避障，能移动不等于具有生命。','规则晶体也会变大。还应区分是否存在细胞结构、营养和持续代谢。','连续长新叶并随环境变化出现偏向，比单纯变大提供更多生命活动线索。','成长和进食记录可与听到亲鸟叫声抬头等反应共同考虑。'][v],
      '营养、生长和对环境的反应等应综合判断。暂时没有开花结果，不能抹去已有生命活动的证据。',rows(['巡检车','晶体','幼株','雏鸟'],v));
  });
  inspect('biology.north-r354-natural-history-and-naming','从鱼形纹样到分类层级','点古代图案、野果观察与模拟归类表，检查哪一份能说明同属关系。',['图案','野果','分类表'],v=>{
    const g=v===2?ledger([['代号','属','科'],['甲','一','A'],['乙','一','A'],['丙','二','A']],(x,y)=>y&&x===1&&y<3?sun:null):
      plate(sun)+(v===0?p('M80 27H155L148 44Q211 107 142 128H91Q34 102 87 43Z',ochreLight,oak,2)+fish(113,82,1.12,.8,clay):
        branch(116,80,1.47)+r(4,j=>d(64+36*j,95+8*cos(j*34),10,coral,clay,1)));
    return [g,['器物纹样','早期见闻','模拟分类'][v],v===2?'甲乙同属':'外观线索',v===2?'丙与之同科':'未呈现层级','核对归属',
      ['图案能反映人们注意到部分外形特征，不能推出当时已有分级分类体系。','观察野果与记录外形是认识生物的资料。','此例甲乙属名相同，丙同科不同属。归类表能同时列出名称与上下层级。'][v]];
  },'林奈等分类工作重在按一定体系归类。查哪些植物同属，要核对分类表中的属名。');
  inspect('biology.pep7u-fungal-impact-scope','一份正面记录能概括全部真菌吗','点展板的两侧，看看加入另一类资料后，原先的概括还能不能成立。',['益处','不利影响','两例并看'],v=>{
    const g=plate()+r(2,j=>tap(0,j,shade(v===2||v===j?1:.25,
      b(24+j*98,26,92,105,j?blush:mint,4)+
      (j?bun(167,74,1.37)+r(6,i=>d(166+14*cos(i*60),66+9*sin(i*60),5,grey)):
        fungus(70,78,1.64))+txt(70+98*j,115,j?'食品变质':'资源利用',76,ink,13))));
    return [g,['有利实例','相反实例','并列核对'][v],v===0?'只见一种情形':'不能说都有益','不同情境','不作食用判断',
      ['一种资源利用例只能说明存在有益关系。','与某些食品变质有关的实例可反驳“全部有益”。','同一类群存在不同影响，结论应保留具体对象和情境。'][v]];
  },'既有有利也有不利的实例，不能用其中一种影响概括全部真菌。图标不用于物种鉴别。');
  inspect('biology.pep7u-fungal-survey-locality','镇志九种，县志十二种，能说增加三种吗','点选统计范围，区分物种名录和年产量。示意格仅表示名录中的不同条目。',['全镇','全县','年产量'],v=>{
    const g=plate()+r(12,j=>{
      const x=47+j%4*48,y=46+35*Math.floor(j/4);
      return v===2?(j<3?tile(36,27+j*37,164,31,['单位 · 吨','记录生产量','不能代替名录'][j],pales[j]):''):
        shade(j<9||v===1?1:.12,fungus(x,y,.76,pales[j%4]));
    });
    return [g,['全镇名录','全县名录','年产量表'][v],['9 种','12 种','产量指标'][v],'区域口径不同','不能作年增量',
      ['镇志只统计全镇，九个图标表示九条记录。','县志的十二条记录覆盖范围不同，不是同一地区下一年的记录。','产量表回答生产多少，想查有哪些种类应先看名录。'][v]];
  },'先核地区与年份。全镇 9 种、全县 12 种的数值差不能当作一年新增种数。');
  inspect('biology.virus-cell-dependency-from-existing-record','一帧颗粒图能说明数量增加吗','审读现成动画的三种图注。点标记区分单帧、位置和数量。图标仅表示同一组记录，不模拟实际过程。',['单张图','位置改变','细胞条件'],v=>{
    const g=plate()+r(2,j=>{
      const x=29+j*96;
      return b(x,30,85,92,j?sky:mint,6)+(v===0&&j?gapPoint(x+42,75):v===2?j?
        cells(x+42,75,1.03,31,27):pointTag(x+42,74,'仅有图标',ink,71):
        r(4,i=>d(x+22+i%2*18+j*18,65+Math.floor(i/2)*17,6,violet,paper,1.4)))+
        txt(x+42,135,v===2?j?'活细胞示意':'颗粒示意':j?'另一帧':'一帧',80,ink,12);
    });
    return [g,['一次计数','两幅同为 4 个','教材概念'][v],v===2?'依赖活细胞':v===1?'位置有差异':'前后数未知','不画独立分裂','区分证据',
      ['单幅图能看到四个图标，没有前后记录，不能判断数量增加。','两帧位置不同、数量相同。表示位置变化的箭头不能兼作数量增加的证据。','教材强调病毒依赖活细胞，不应把病毒画成独立分裂的细胞。'][v]];
  },'出现、移位、数量变化是不同结论。题面示意用于检查证据，不能依据一次观察判断独立增殖。');

  inspect('biology.jishao-r357-timeline-and-cause','年代表能说明兴衰的原因吗','点年代带上的繁盛或衰退段，再把气候和分布两栏对齐。这里的图案只表示兴衰，没有数量刻度。',['繁盛段','衰退段','找同期资料'],v=>{
    const g=plate()+arrow([31,36],[204,36],jade)+pointTag(58,36,'较早',jade,45)+pointTag(170,36,'较晚',jade,45)+
      r(2,j=>tap(0,j,b(26+j*93,53,88,75,j===v?sun:paper,7,j===v?ochre:rock,1)+
        (v===2?txt(70+j*93,80,'气候 ？',74,clay,13)+txt(70+j*93,107,'分布 ？',74,jade,13):
          r(j?1:3,i=>traceFossil(70+j*93+(j?0:(i-1)*23),79,.48))+txt(70+j*93,116,j?'衰退':'繁盛',72,j?clay:jade,14))));
    return [g,['较早','较晚','缺少两栏'][v],['繁盛在前','衰退在后','气候记录'][v],v===2?'分布记录':'年代排序','原因待查',
      ['模型给出这一类群的繁盛在前。点右栏看下一阶段。','后来衰退可以从先后关系读出，但图中没有哪一种环境因素变化的记录。','把同一时期、对应地区的气候与生物分布资料并列，才有条件讨论它们之间的联系。'][v]];
  },'年代表直接支持繁盛在前、衰退在后。要讨论气候与分布的联系，需要补上同期记录，不能仅凭先后确定成因。');
  const longNeck=()=>p('M35 45Q29 40 38 36Q45 30 51 38C67 60 81 69 102 69Q131 59 148 72Q163 81 209 87Q177 89 143 85L143 110H133L129 93Q116 96 105 92L101 110H92L95 85C75 77 57 56 47 45Z','#5caba3',deep,1.5)+
    p('M54 48Q75 70 99 74L98 81Q77 76 54 48Z',lime)+glint(44,38,2)+r(5,i=>d(106+i*7,74+i%2*4,2,'#b9e1cd'));
  inspect('biology.pep7u-dinosaur-reconstruction-limit','沿复原图描出马门溪龙的颈和躯干','点颈部或躯干比较画中两段，再切到展板，查看两种关于消失原因的推测还缺什么。图像为比例示意。',['描颈部','描躯干','对照推测'],v=>{
    const g=v===2?ledger([['推测','依据','待解'],['甲','待查','待查'],['乙','待查','待查']],(x,y)=>y&&x?sun:null):
      lawn()+hillside(29,120,7)+longNeck()+wire([[50,43],[62,57],[78,69],[98,77]],v?paper:gold,3,'4 2')+
      l(98,77,143,77,v?gold:paper,3,'4 2')+caption(v?[123,77]:[74,66],133,35,v?'躯干':'颈部',deep,55)+
      target(0,v,0,[74,66],12)+target(0,v,1,[123,78],14)+pointTag(130,123,'画中相对长度',deep,104);
    return [g,['画中颈部','画中躯干','两份资料'][v],v===2?'各有推测':v?'躯干较短':'颈部较长',v===2?'分别列依据':'只比图中长度',v===2?'列出未解处':'成因需另查',
      ['黄色虚线沿着颈部走向。点躯干比较两段在这幅图中的相对长度。','这段比画中的颈部短。画面没有比例尺，不能换算真实米数，也没有给出灭绝的过程。','两篇资料提出不同推测。先把各自的证据、未解之处列明，空格不能靠复原图补齐。'][v]];
  },'复原图可比较画中颈部和躯干，不能单靠画面确定消失原因。多种推测要分别交代证据和局限。');
  inspect('biology.speciation-branching-and-isolation-evidence','山脉隔开后就一定是两个物种吗','按顺序翻看同一群体被隔开的一种可能历程，再点证据栏。甲虫的颜色只表示示例差异。',['共同来源','山脉出现','长期分支','证据栏'],v=>{
    const g=v===3?ledger([['判断依据','资料'],['形态','仅体色'],['遗传','待补'],['生殖隔离','待补']],(x,y)=>x&&y>1?sun:null):
      lawn()+r(2,i=>beetle(64+110*i,92,i&&v===2?2:0,1.3))+(v?peak(118,111,59,grey)+peak(131,110,42,rock):
      arrow([84,83],[152,83])+arrow([152,92],[84,92]))+
      (v===2?wire([[64,65],[119,35],[174,65]],ink,2.3)+d(119,35,5,gold,ink,1):pointTag(119,35,v?'交流可能减少':'一个群体',jade,111))+
      pointTag(119,124,v===2?'两支同源':v?'地理阻隔':'可往来',deep,87);
    return [g,['起点','早期变化','一种可能','综合判断'][v],['一个群体','交流受限','差异累积','形态与遗传'][v],['有共同来源','并非必然','体色有别','生殖隔离'][v],'是否成种待查',
      ['题设给出共同来源。往来箭头只表示原来可以交流。','出现阻隔后，群体间交流减少的可能性提高，不能立刻据此分成两个物种。','在不同环境里长期变化，两支可能积累差异。这只画了一种结果，不能把隔离写成必然形成新种。','单凭体色不同还不够。判断物种关系要综合形态、遗传和生殖隔离等可靠资料。'][v]];
  },'山脉带来的直接变化是群体交流可能减少。共同来源可以画成分支，能否形成不同物种还取决于长期变化等条件。',1);
  move('biology.suke-r354-span-after-life-began','这件标本离现在有多久','拖动标本 A 对应的年代点。全程长 10 格，仅为区分时间段与时间点的练习刻度，不代表真实年代。',3,1,9,1,v=>{
    const x=198-v*16;
    const g=plate()+l(38,42,198,42,jade,3)+l(38,37,38,47,jade)+l(198,37,198,47,jade)+
      txt(118,33,'整段历程 · 10 格',163,jade,12)+l(38,103,198,103,rock,2)+l(x,103,198,103,ochre,3)+
      r(11,i=>l(38+i*16,98,38+i*16,108,ink,1))+note(44,129,'起始')+note(191,129,'现在')+
      drag(0,stone(x,72,.77)+traceFossil(x,71,.6),-16)+sliderPoint([x,103],-16);
    return [g,'展品 A','距今 '+v+' 格','全程 10 格','编号要相符','向左移，标本年代变早，距今的间隔变长。当前距今 '+v+' 格，整段历程始终是 10 格。'];
  },'讲义中的历程时长和某一类群的最早记录，都不能代替展品 A 自己的年代。应核对编号与展品相符的记录。',' 格','标本距今');
  add('biology.suke-r356-branches-not-ladder','一条时间轴，三条演化路线','点图中支端或下方选项选择路线，再沿枝条拖动金色圆点。竖线对应同一时刻，进度只表示画图位置。',
    [R('时间进度',0,100,72,'%',1),C('追踪支系',['甲支','乙支','丙支'])],(v,k)=>{
      const A=[37,81],O=[102,81],ends=[[300,33],[300,81],[300,129]],colors=[jade,blue,plum];
      const pos=i=>v<30?mix(A,O,v/30):mix(O,ends[i],(v-30)/70),P=pos(k);
      const g=frame(9,9,342,138)+txt(58,34,'共同来源',83,deep,13)+
        l(P[0],24,P[0],137,ochre,1.5,'3 4')+seg(A,O,ink,3)+
        r(3,i=>tap(1,i,seg(O,ends[i],smoke,5)+
          (v>30?seg(O,pos(i),colors[i],k===i?5:3)+mark(pos(i),colors[i],4.8):'')+
          d(...ends[i],5,colors[i])+tile(310,ends[i][1]-12,28,24,'甲乙丙'[i],k===i?sun:ice,colors[i],14)+d(...ends[i],19,'transparent')))+
        mark(A,ink,5)+mark(O,ink,5)+txt(82,124,'较早',49,muted,13)+arrow([110,119],[148,119],grey)+
        waypoints([A,O,ends[k]],[0,30,100],gripAt(P));
      return [g+rail(0,v,0,100),v<30?'三条路线在分支之前共用这一段，尚不能分别追踪。':v===30?'来到共同节点。选择不同的支端，继续向右拖动。':
        '现在追踪'+['甲','乙','丙'][k]+'支。竖线同时穿过三条分支，画得高低不同只为分开显示，不代表先后和等级。',
        '同一节点之后可以有不同的演化路线。总体描述不能扩大成每个类群在每一步都沿同一路线变化。'];
    });
  inspect('biology.suke-r356-cooperation-in-long-history','把语言、交流和合作连成图','点对话和拼块，或在下方切换时间线，查看语言的作用和“逐渐”表示的变化过程。',['表达信息','协调合作','逐渐形成'],v=>{
    const g=lawn()+person(62,123,jade,1.17)+person(172,123,blue,1.17)+
      (v===2?arrow([34,39],[202,39],ink)+r(5,j=>d(44+j*34,39,4+j,shades[j],paper,1.5))+
        pointTag(118,63,'长期变化',ink,93)+clickAt(0,0,118,39,38):
        tap(0,0,b(34,29,80,28,paper,9,teal,1)+p('M54 56L68 56L60 65Z',paper)+txt(74,48,'一起拼图？',73,jade,12)+
          b(124,29,75,28,paper,9,blue,1)+p('M156 56H171L167 65Z',paper)+txt(162,48,'好呀！',64,blue,12))+
        tap(0,1,arrow([78,81],[155,81],jade)+arrow([155,92],[78,92],blue)+
          polygon([[86,119],[86,100],[v?119:108,100],[v?119:108,119]],gold,ochre,1)+
          polygon([[v?119:131,119],[v?119:131,100],[152,100],[152,119]],mint,jade,1)))+
      clickAt(0,2,181,96,19);
    return [g,['提出想法','共同完成','时间过程'][v],['语言表达','彼此协调','逐步变化'][v],'交流和合作','无具体日期',
      ['用拼图对话作例子。提出想法，得到回应，体现语言方便交流。','两人用语言协调各自的任务，拼块可以合在一起。这是功能示意，不是人类演化中的具体事件。','圆点只示意长期发展过程。课文没有指定唯一的日期，把“逐渐形成”改成“某天完成”就改变了原意。'][v]];
  },'语言发展有助于人们加强交流与合作。“逐渐”保留长期变化的含义。');
  const ape=(x,y,s=1)=>at(x,y,
    stroked('M-6-2Q-35-8-32-35M7-2Q27-8 31-35',clay,11)+
    oval(0,8,18,25,'#af532a',oak,1.4)+stroked('M-10 19Q-25 20-12 36M9 19Q25 21 13 36',oak,9)+
    d(0,-12,18,'#b84f28',oak,1)+oval(0,-10,13,14,'#5e413a')+
    oval(0,-3,11,7,'#c88b62')+l(-5,-3,4,-3,oak,1.3)+glint(-6,-14,3)+glint(6,-14,3),s);
  inspect('biology.suke-r356-distribution-not-descent','分布图能推到哪一年','点两座岛查看教材中的猩猩分布地点。图中方位和外形已简化，不表示覆盖全岛。',['苏门答腊','加里曼丹','追问年代'],v=>{
    const g=plate(glass)+stroked('M23 35Q47 57 84 31',oak,4)+ape(56,77,.91)+
      tap(0,0,p('M91 68L99 66L124 86L133 104L143 116L136 118L108 94Z',v===0?gold:lime,jade,1.4))+
      tap(0,1,p('M153 65L166 55L182 37L192 50L188 63L194 69L183 73L180 92L170 85L155 86L147 76Z',v===1?gold:lime,jade,1.4))+
      (v===2?pointTag(131,123,'缺少年代记录',clay,109):caption(v?[167,69]:[115,88],v?162:120,v?111:44,v?'加里曼丹':'苏门答腊',deep,80))+
      clickAt(0,0,115,88,23)+clickAt(0,1,169,68,25)+clickAt(0,2,56,77,33);
    return [g,v===2?'年代待查':'地点证据',['苏门答腊','加里曼丹','今天的分布'][v],'亚洲','祖先另查',
      v===2?'知道今天分布在哪里，无法直接读出共同祖先生活在哪一年。还要找年代记录与亲缘证据。':'材料提到猩猩主要生活在亚洲的'+(v?'加里曼丹':'苏门答腊')+'等地。分布地点有依据，具体年代没有给出。'];
  },'分布记录支持地点信息。研究共同祖先要另外查找亲缘和年代证据。');

  // Independent, aligned illustrations. No SVG ids are shared by comparison views.
  const swimmer=(x,y,colorful)=>at(x,y,(()=>{
    const a=colorful?'#16465a':'#765534',c=colorful?'#ffb15a':'#c19870',h=colorful?'#e96346':'#a27651';
    const half=()=>p('M61 3Q75 18 105 26L95 15L112 14L93 7L111 0H64Z',c,a,1.25)+
      r(11,j=>{const i=10-j;return at(-55+i*11,0,p('M-3 5Q5 52 33 44Q17 29 19 4Z',i%2?h:c,a,1.25)+
        stroked('M3 13Q9 33 23 39',a,.85),1-i*.049)})+
      stroked('M-69 10L-80 26',a,5)+oval(-80,26,6,5,a)+d(-81,25,1.7,paper)+
      stroked('M-83 6C-116 6-117 46-92 48',a,10)+stroked('M-83 6C-116 6-117 46-92 48',c,7)+
      r(5,j=>at(-103+[4,-2,-3,0,6][j],13+j*8,p('M0-3L12 2L0 3Z',h,a,.6),.93,22-j*12));
    return half()+'<g transform="scale(1 -1)">'+half()+'</g>'+
      p('M-82-14Q-61-28-21-19L78 0L-21 19Q-61 28-82 14Q-95 0-82-14Z',c,a,1.3)+
      r(12,i=>at(-57+10*i,0,stroked('M0-19Q13 0 0 19',a,1.6)+l(8,0,13,0,h,4),1-i*.061));
  })(),1.15);
  travel('biology.suke-r356-fossil-versus-restoration','奇虾的颜色保存在石头里吗','拖动金色分界线，左看化石痕迹示意，右看一种彩色复原。两侧均为教学绘图，核对这件标本需回看教材照片。','痕迹画面宽度',0,100,50,v=>{
    const x=18+3.24*v;
    const g=frame(9,9,342,138,glass)+swimmer(179,78,true)+
      '<g style="clip-path:polygon(0 0,'+x+'px 0,'+x+'px 150px,0 150px)">'+b(0,0,360,200,'none',0)+b(18,15,324,126,'#d5b990',4)+
      r(18,j=>l(23+j*17,23+j%5*24,36+j*17,22+j%5*24,'#c3a583',2))+
      shade(.8,swimmer(179,78,false))+p('M68 33L101 46L93 69L58 58ZM206 81L237 66L282 81L257 112L233 90Z','#d5b990')+
      stroked('M112 16L127 53L121 71L147 103L131 140M127 53L96 45L87 37',clay,.95)+'</g>'+
      (v>24?pointTag(57,28,'痕迹示意',clay,69):'')+(v<76?pointTag(302,28,'复原推测',deep,69):'')+
      drag(0,l(x,17,x,139,paper,5)+l(x,17,x,139,ochre,2)+b(x-10,24,20,110,'transparent',0),3.24)+sliderPoint([x,78],3.24);
    return [g,v===100?'痕迹示意中有磨损和缺口。保存了哪些轮廓须看这件化石的照片，缺口不能证明原生物没有这些结构。':v===0?'复原图可以补画形态和体色。图中橙红色是一种画法，不能据此认定原来的体色。':'移动分界线，比较同一位置的痕迹和补绘部分。亮色来自复原图，不等于化石保留了这些颜色。',
      '核实现存标本优先看化石照片。复原图中的鲜明体色有无实证还需另查。滑动百分比只是画面宽度，不是保存比例。'];
  },'%',1);
  return labs;
})();
