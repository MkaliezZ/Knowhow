// Change only the parameters specified by an activity.
// Local diagrams separate observations and model outputs.
const chemistry879Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('chemistry879');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'chemistry-879-'+id.slice(10),question,controls,check,(values,show)=>{
      const [art,current,proof]=view(...values.map(n=>fmt(n,7)),show);
      return [art,current,'【原题核对】'+proof];
    });
    if(labs[id])withPlayback(labs[id],controls[0]);
  };
  const fmt=(n,k=2)=>+n.toFixed(k);
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    if(hi-lo===1&&w===260){left=106;w=148;}
    if(hi>=1000){left=62;w=236;}
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+txt(left-(hi>=1000?33:26),y+5,lo,45,ink,13)+txt(left+w+(hi>=1000?33:26),y+5,hi,45,ink,13)+grip(u,y,i,unit);
  };
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const warm='#f5d5a4',grass='#93cfac',pool='#9ed5e8',night='#133e50';

  const txt=(x,y,s,w,c=ink,size=15)=>t(x,y,s,c,Math.min(size,w/Array.from(String(s)).reduce((a,j)=>a+(/[\u4e00-\u9fff]/.test(j)?1.02:.66),0)));
  const bead=(x,y,w,c=gold)=>d(x,y+1.3,w,'#26495726')+d(x,y,w,c,ink,1)+d(x-.34*w,y-.38*w,w*.23,'#fff9');
  const frame=(x,y,w,h,col=paper)=>panel(x,y,w,h,col)+l(x+10,y+3,x+w-10,y+3,'#ffffff8a',2);
  const rad=Math.PI/180,sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad);
  const addV=([x,y],[u,v])=>[x+u,y+v],sub=([x,y],[u,v])=>[x-u,y-v],times=([x,y],k)=>[x*k,y*k];
  const mix=(a,q,f=.5)=>addV(a,times(sub(q,a),f));
  const polar=(P,h,a)=>addV(P,[h*cos(a),h*sin(a)]);
  const arcPath=(O,h,a,q,c=blue,sw=2.3,area=false)=>{
    const A=polar(O,h,a),B=polar(O,h,q);
    return p((area?'M'+O+'L':'M')+A+'A'+h+' '+h+' 0 '+(Math.abs(q-a)>180?1:0)+' '+(q>a?1:0)+' '+B+(area?'Z':''),area?c:'none',area?'none':c,sw);
  };
  const seg=(A,B,c=ink,sw=2.3,dash='')=>l(...A,...B,c,sw,dash);
  const polygon=(pts,col='#91d5bf55',stroke=ink,w=2)=>p('M'+pts.join('L')+'Z',col,stroke,w);
  const sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';

  const shades=[blue,teal,ochre,violet,'#966565','#506789'],tints=[sky,mint,sun,'#eddff6','#efcdca','#d8e1f2'];
  const maxOf=a=>Math.max(...a),mean=a=>sum(a)/a.length;
  const tile=(x,y,w,h,label,fill=ice,c=ink,s=14)=>b(x,y,w,h,fill,4,paper,1)+txt(x+w/2,y+h/2+s*.31,label,w-5,c,s);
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
  const speakObservation=s=>s.replace(/≌/g,'全等于').replace(/∽/g,'相似于').replace(/△/g,'三角符号').replace(/∠/g,'角').replace(/⊥/g,'垂直于').replace(/∥/g,'平行于').replace(/∶/g,'比').replace(/([A-Z])(?=[A-Z])/g,'$1 ').replace(/(\d+)\/(\d+)/g,'$2分之$1').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1')
    .replace(/(\d+):(\d{2})(?!\d)/g,'$1时$2分').replace(/([＋+×÷−＝≈＞＜])/g,
      c=>({'＋':'加','+':'加','×':'乘','÷':'除以','−':'减','＝':'等于','≈':'约等于','＞':'大于','＜':'小于'})[c])
    .replace(/cm³/g,'立方厘米').replace(/dm³/g,'立方分米').replace(/m³/g,'立方米').replace(/cm²/g,'平方厘米').replace(/dm²/g,'平方分米').replace(/(\d)²/g,'$1的平方').replace(/km\/h/g,'千米每小时').replace(/m\/s/g,'米每秒')
    .replace(/℃/g,'摄氏度').replace(/km/g,'千米').replace(/cm/g,'厘米').replace(/m²/g,'平方米').replace(/°/g,'度');
  const withPlayback=(entry,first)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.chemistry879'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
          const msg=new window.SpeechSynthesisUtterance(speakObservation(entry.title+'。'+result.textContent));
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
  const grey='#90a6af',chalk='#fffbf2';
  const sliderPoint=(P,pixels,i=0,vertical=false)=>drag(i,d(...P,10,gold,ink,1.35)+at(...P,p('M-7 0L-2-4V4Z M7 0L2-4V4Z',ink),.86,vertical?90:0)+d(...P,19,'transparent'),pixels,vertical);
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
  const swell=(x,y,n,c=paper)=>r(n,i=>p('M'+(x+15*i)+' '+y+'q3.75-4 7.5 0t7.5 0','none',c,1.35));
  const cloud=(x,y,s=1)=>at(x,y,p('M-15 0a6 6 0 1 1 0-12a9 9 0 0 1 17-3a7 7 0 0 1 11 3a6 6 0 1 1 0 12Z',paper),s);
  const drop=(P,c=blue,s=1)=>at(...P,p('M0-12Q-13 4 0 8Q13 4 0-12Z',c)+d(-2,1,1.5,paper),s);
  const pointTag=(x,y,s,c=ink,w=53)=>b(x-w/2,y-10,w,20,paper,5)+txt(x,y+4,s,w-4,c,13);

  // Material properties are represented as annotated drawings. A hotspot
  // changes what can be read, never the stored exercise or its answer.
  const plum='#74417d',pink='#ffc3c3',rasp='#a24161',blush='#fbebed',plumice='#efe1f5',clay='#915d38',
    oak='#785536',lime='#cfe39f',saffron='#f6aa49',glass='#bce1e5',sea='#288d96',snow='#edf9fe';
  const oval=(x,y,rx,ry,fill,stroke='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  const shade=(opacity,art)=>'<g opacity="'+opacity+'">'+art+'</g>';
  const stroked=(path,color=ink,w=1.6,fill='none')=>p(path,fill,color,w);
  const glint=(x,y,s=3,c=ink)=>d(x,y,s,c)+d(x-s*.3,y-s*.4,s*.3,paper);
  const target=(i,v,choice,P,size=13)=>tap(i,choice,d(...P,size,'none',v===choice?gold:paper,v===choice?3:1.6)+
    d(...P,size+1,'transparent',v===choice?ochre:jade,.8)+d(...P,Math.max(size,17),'transparent'));
  const leafBlade=(x,y,s=1,a=0,c=leaf)=>at(x,y,p('M0 0Q-20-20 0-34Q20-20 0 0Z',c,jade,1.2)+
    stroked('M0 0V-27M0-9L-6-16M0-17L6-23',jade,1),s,a);
  const smallStem=(x,y,s=1)=>at(x,y,stroked('M0 0Q5-18 0-49',jade,3)+
    leafBlade(1,-15,.71,-55)+leafBlade(2,-24,.74,52)+leafBlade(0,-45,.46,0),s);
  const bulb=(x,y,h=17,c=gold)=>d(x,y,h,c)+r(12,i=>seg(polar([x,y],h+3,i*30),polar([x,y],h+6,i*30),ochre,1.4));
  const charName=i=>'甲乙丙丁戊己'[i];
  // A full-width drawing with synchronized in-picture and keyboard controls.
  const drawLab=(id,title,prompt,controls,fn,col=paper)=>{
    const f=controls[0],choice=f.labels??f.names;
    add(id,title,prompt,controls,(...values)=>{
      const [g,s,proof]=fn(...values),v=values[0];
      return [frame(9,9,342,138,col)+g+(choice?rows(choice,v):rail(0,v,f.min,f.max)),s,proof];
    });
  };
  const halves=(a,c)=>b(17,17,160,122,a,8)+b(183,17,160,122,c,8);
  const barLabel=(x,s,width=127,c=deep,y=31)=>pointTag(x,y,s,c,width);
  const xdrag=(x,y,size,body='',i=0)=>(body?drag(i,body,size):'')+sliderPoint([x,y],size,i);
  const vdrag=(x,y,size,body='',i=0)=>(body?drag(i,body,size,true):'')+sliderPoint([x,y],size,i,true);
  const ball=(x,y,h,c=orange)=>d(x,y,h,c,ink,1.2)+d(x-.35*h,y-.42*h,h*.25,'#ffffffb5');
  const specks=(n,x,y,w,h,c='#ffffffa8')=>r(n,j=>d(x+(j*17.8%w),y+(j*j*8.37%h),.8+(j%3)*.3,c));
  const traverse=(points,dist,v)=>{
    const i=dist.findIndex(z=>z>=v);
    return i<1?points[0]:mix(points[i-1],points[i],(v-dist[i-1])/(dist[i]-dist[i-1]));
  };
  const fish=(x,y,s=1,spread=1,c=orange)=>at(x,y,
    p('M17 0L39 '+(-19*spread)+' Q29 0 39 '+(19*spread)+'Z',gold,ochre,1.4)+p('M-15-7Q-2-25 9-11ZM-6 12L4 21L9 8Z',orange,clay,1.2)+
    oval(-3,0,25,14,c,ochre,1.3)+p('M-1 0L10 10L14 3Z',gold,ochre,.8)+
    glint(-18,-4,4)+stroked('M-10-10Q-3 0-10 10',clay,1.2),s);
  const sheep=(x,y,s=1)=>at(x,y,
    r(4,j=>l(-23+j*15,8,-24+j*15,26,oak,6))+oval(-4,-4,32,21,chalk,grey,2)+
    r(10,j=>d(...polar([-5,-9],19,j*36),10,paper))+oval(24,-4,12,16,oak)+
    oval(34,-15,8,4,clay)+glint(27,-9,3)+l(30,4,35,3,pink,1.2),s);
  const badge=(x,y,s,c=deep,w=85)=>b(x-w/2,y-11,w,22,c,5)+txt(x,y+4,s,w-3,paper,12.5);
  const proofBox=(x,y,index,names,v,w=116)=>names.map((s,i)=>tap(index,i,tile(x-w/2,y+28*i,w,26,s,i===v?gold:paper,ink,13))).join('');
  const chartBG=(x=22,y=16,w=316,h=121)=>b(x,y,w,h,ice,7)+r(3,j=>l(x+13,y+23+j*31,x+w-13,y+23+j*31,fog,1.5));
  const pin=(x,y,i=0,c=coral)=>at(x,y,p('M0 0Q-13-12-13-20A13 13 0 1 1 13-20Q13-10 0 0Z',c,paper,1.2)+txt(0,-16,i,20,paper,12));
  const boxBand=(x,y,w,h,active)=>b(x,y,w,h,'none',6,active?ochre:smoke,active?2.3:1);
  const siteTag=(x,y,u,c=jade)=>d(x,y,10,c,paper,1.3)+txt(x,y+4,u,18,paper,12);
  // Counting tiles describe one formula unit. Only a molecule diagram uses
  // connectors. Distances and apparent atom sizes are not measured quantities.
  const pigment={H:paper,O:coral,C:ink,N:blue,S:gold,Na:plum,Cl:leaf,Fe:clay,Ca:saffron,Cu:teal,Ag:grey,K:violet,Mg:sea,Ba:orange,Zn:muted};
  const atom=(x,y,s,h=10,show=true)=>{
    const c=pigment[s]??grass;
    return d(x,y,h,c,ink,.9)+d(x-h*.38,y-h*.49,h*.22,'#fff7')+
      (show?txt(x,y+.37*h,s,1.74*h,['O','N','Fe','Na','C','K','Cu','Mg'].includes(s)?paper:ink,1.16*h):'');
  };
  const tokens=(x,y,list,sel=null,h=10)=>{
    const dist=Math.min(2.16*h,128/list.length);
    return list.map((s,j)=>{const X=x+dist*(j+.5-list.length/2);
      return (s===sel?d(X,y,h+3,gold,ochre,1.2):'')+atom(X,y,s,Math.min(h,.46*dist));}).join('');
  };
  const marker=(x,y,k,s)=>d(x,y,15,k?gold:paper,k?ochre:sky,1.5)+txt(x,y+5,s,28,ink);
  const gauge=(x,y,w,h,prop,bg=teal)=>b(x,y,w,h,ice,3,smoke,1)+b(x,y,w*prop,h,bg,2);
  const pairCard=(x,row,on,sel,detail=true)=>{
    const [formula,name,symbols,tag]=row;
    return b(x-78,19,156,118,on?mint:ice,7,on?teal:smoke,on?2:1)+barLabel(x,name,136,deep,35)+
      txt(x,66,formula,134,ink,19)+tokens(x,86,symbols,sel)+
      (detail?badge(x,119,tag,on?deep:muted,137):'');
  };
  const rockCards=[['CaCO₃','石灰石主要成分',['Ca','C','O','O','O'],'碳酸钙'],['CaO','生石灰',['Ca','O'],'氧化钙'],['Ca(OH)₂','熟石灰',['Ca','O','H','O','H'],'氢氧化钙']];
  const sides=(rows,v,k,visible=true)=>r(2,j=>tap(0,j,pairCard(97+166*j,rows[j],j===v,k,visible)));
  const cGlyph=(x,y,u,h=1)=>at(x,y,
    l(-15,0,14,0,muted,5)+(u?atom(-24,0,'O',12)+atom(0,0,'C',12):atom(-10,0,'C',12))+
    atom(u?24:12,0,'O',12),h);
  const granules=(x,y,w,h,n,c)=>r(n,j=>d(x+(j*19.4+2)%w,y+(j*j*13+3.6*j+2)%h,1.9+j%2,c));
  const glassCup=(x,y,w,h,fill,level=.7,content='',body='')=>{
    const a=x-w/2,bx=x+w/2,top=y-h,T=y-(h-3)*level;
    return b(a,top,w,h,snow,4)+b(a+2,T,w-4,y-T-1,fill,1)+oval(x,T,w/2-2,3,fill,sea,1)+content+
      stroked('M'+(a-5)+' '+(top-3)+'L'+a+' '+top+'V'+(y-4)+'q0 4 5 4H'+(bx-4)+'q4 0 4-4V'+top,deep,2)+
      r(4,j=>l(bx-(j%2?6:11),top+h*(j+1)/5,bx,top+h*(j+1)/5,deep,1.4))+
      l(a+5,top+4,a+5,y-7,'#ffffffaa',2)+body;
  };
  const tablet=(x,y,tint=ice)=>
    at(x,y,polygon([[-14,4],[-7,-9],[12,-10],[16,2],[11,10],[-8,9]],tint,clay,1.2)+wire([[-7,-9],[-3,-1],[12,-10]],clay,1)+l(-3,-1,-8,9,clay,1));
  const dish=(x,y,c=snow)=>oval(x,y,52,14,c,deep,1.5)+oval(x,y-4,48,13,ice,sea,1);
  const crystal=(x,y,c=glass,h=1)=>at(x,y,polygon([[-12,-5],[0,-12],[12,-5],[12,7],[0,13],[-12,6]],c,ink,1.1)+
    wire([[-12,-5],[0,2],[12,-5]],ink,1)+l(0,2,0,13)+polygon([[-12,-5],[0,-12],[12,-5],[0,2]],'#fff7','none',0),h);
  const fieldNote=(x,y,a,u,c=deep)=>barLabel(x,a,126,c,y)+badge(x,y+34,u,c,130);
  const obsPair=(v,k,labels,draw,second=false)=>halves(ice,mint)+r(2,j=>{const x=97+166*j;
    return tap(second?1:0,j,(j===v?boxBand(x-78,19,156,118,true):'')+barLabel(x,labels[j],135)+draw(j,x,k));});
  drawLab('chemistry.beijing9-lower-alias','“石灰”两个字能替代化学式吗','点一张名称卡，点元素看它在两个化学式中的位置。圆片只统计各式的组成，不表示晶体结构。',[C('索引',['熟石灰','石灰石']),C('找元素',['钙','氢','碳'],1)],(v,k)=>{
    const rows=[rockCards[2],rockCards[0]],s=['Ca','H','C'][k],g=sides(rows,v,s);
    return [g,rows[v][1]+'对应 '+rows[v][0]+'。按一份式子数，含 '+rows[v][2].filter(x=>x===s).length+' 个 '+s+'。'+(v?'石灰石按主要成分登记。':'括号后的 2 同时管 O 和 H。'),'熟石灰的化学式是 Ca(OH)₂。石灰石主要成分是 CaCO₃，不能因名称相近合为一条。'];
  });
  const countGrid=(x,y,e,n,cols=8,h=5.1)=>r(n,i=>atom(x+i%cols*(h*2.22),y+Math.floor(i/cols)*h*2.2,e,h,false));
  drawLab('chemistry.beijing9-lower-citrate','一个柠檬酸分子含多少个原子','拖动分子数，在 C₆H₈O₇ 中点碳、氢或氧列。每行表示一个分子，圆片按元素分列计数。',[R('分子数',1,4,2,'个'),C('元素',['C','H','O'],1)],(n,k)=>{
    const list=[6,8,7],g=b(17,17,326,123,ice)+r(3,i=>{
      const x=73+107*i,s='CHO'[i];
      return tap(1,i,b(x-50,21,100,111,k===i?sun:paper)+txt(x,38,['C₆','H₈','O₇'][i],91,ink,16)+
        r(n,j=>countGrid(x-(list[i]-1)*5.25,51+15*j,s,list[i],8,4.73))+
        txt(x,122,list[i]+' × '+n+' = '+list[i]*n,92,deep,14));});
    return [g,n+' 个分子中，'+['碳','氢','氧'][k]+'原子有 '+list[k]*n+' 个。总数为 21 × '+n+' = '+21*n+' 个，氢原子比碳原子多 '+2*n+' 个。','每个分子有 6＋8＋7＝21 个原子。两个分子中氢原子比碳原子多 (8−6)×2＝4 个。'];
  });
  drawLab('chemistry.beijing9-lower-oxide-elements','Fe 和 Cl 是几个元素符号','点卡片看铁的共同位置。点其他元素，观察字母大小写与完整符号。圆片按一份式子计数。',[C('物质',['氧化铁','氯化铁'],1),C('标记',['Fe','O','Cl'])],(v,k)=>{
    const rows=[['Fe₂O₃','氧化铁',['Fe','Fe','O','O','O'],'Fe 和 O'],['FeCl₃','氯化铁',['Fe','Cl','Cl','Cl'],'Fe 和 Cl']],s=['Fe','O','Cl'][k];
    return [sides(rows,v,s),rows[v][0]+' 有两种元素。'+s+' 在左式标 '+rows[0][2].filter(q=>q===s).length+' 个，在右式标 '+rows[1][2].filter(q=>q===s).length+' 个。','两式都有铁。Cl 表示氯，不能把小写 l 当成另一个元素。把 Cl 误拆会多计一种。'];
  });
  drawLab('chemistry.ethanol-formula-hydrogen','把乙醇最后一个氢找回来','点乙醇简式两段，看氢分别来自哪里。拖动分子数检查整份计数。模型连线只表示连接关系。',[R('分子数',1,5,2,'个'),C('标记',['C₂H₅','OH'],1)],(n,k)=>{
    const points=[[47,78],[85,53],[85,106],[127,52],[127,105],[188,78]];
    const g=b(17,17,194,122,ice)+b(216,17,127,122,mint)+r(6,i=>seg(points[i],[i<3?85:i<5?127:158,78],grey,3))+
      l(85,78,158,78,grey,4)+tap(1,0,tile(27,21,104,22,'C₂H₅',k?paper:gold)+atom(85,78,'C',13)+atom(127,78,'C',13))+
      tap(1,1,tile(137,21,61,22,'OH',k?gold:paper)+atom(158,78,'O',13))+
      points.map(([x,y],j)=>tap(1,j===5?1:0,(Number(j===5)===k?d(x,y,11,gold,ochre,1.6):'')+atom(x,y,'H',8.5))).join('')+
      txt(112,133,'5 ＋ 1 ＝ 6',130,deep,14)+barLabel(279,n+' 个分子',107)+
      r(3,j=>badge(279,60+28*j,'CHO'[j]+' × '+[2,6,1][j]*n,[ink,blue,rasp][j],96));
    return [g,'选中部分每份有 '+(k?1:5)+' 个氢原子。'+n+' 个 C₂H₅OH 分子的氢、氧原子分别为 '+6*n+' 和 '+n+' 个。','C₂H₅OH 中 H₅ 和 OH 两部分都有氢，共 6 个。两个分子共 12 个氢原子和 2 个氧原子。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-106','给色素模型清点两类球','拖动份数，点列名分开查看碳球和氢球，再合并。每排一份，只统计题给两类球。',[R('模型份数',1,4,4,'份'),C('清点',['碳','氢','合并'],2)],(n,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+j*166,a=j?11:15;return tap(1,k===j?2:j,
      shade(k===2||k===j?1:.35,barLabel(x,j?'氢 · 每份 11':'碳 · 每份 15')+
        r(n,i=>countGrid(x-(a-1)*4.66,52+16*i,j?'H':'C',a,15,4.2))+badge(x,123,n*a+' 个',j?teal:ink)));});
    return [g,['只数碳球：15 × ','只数氢球：11 × ','两类合计：(15＋11) × '][k]+n+' = '+[15,11,26][k]*n+' 个。题目没有要求统计其余元素。','C₁₅ 给出一个分子含十五个碳原子。四份模型只算碳和氢，需要 4×26＝104 个球。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-116','氧原子跟着哪组模型变化','分别拖动两列模型下方的指针，比较 CO 和 CO₂ 的氧原子数。白点只表示球体高光。',[R('CO',0,5,4,'个'),R('CO₂',0,5,3,'个')],(a,u)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+j*166,n=j?u:a;return barLabel(x,(j?'CO₂':'CO')+' × '+n)+
      r(n,i=>cGlyph(x-38+76*(i%2),54+23*Math.floor(i/2),j,.81))+
      badge(x+39,100,'O × '+n*(1+j),deep,68)+l(x-57,126,x+57,126,smoke,3)+xdrag(x-57+n*22.8,126,22.8,'',j);});
    return [g,'碳原子共 '+(a+u)+' 个，氧原子共 '+a+' ＋ '+u+' × 2 ＝ '+(a+2*u)+' 个。','每个 CO₂ 比一个 CO 多 1 个氧原子。4 个 CO 和 3 个 CO₂ 共有 4＋6＝10 个氧原子。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-146','比较 CaCO₃ 和 CaO 的元素清单','点两种主要成分，看哪一类圆片在另一式中找不到。只数成分，不模拟实物变化。',[C('看哪边',['石灰石','生石灰']),C('元素',['Ca','C','O'],1)],(v,k)=>{
    const s=['Ca','C','O'][k];
    return [sides(rockCards,v,s),rockCards[v][0]+' 由 '+(3-v)+' 种元素组成。'+(k===1?'只有左式含碳。':k?'两个式子都含氧，所标氧原子数不同。':'都含钙，每份式子均标 1 个钙原子。'),'CaCO₃ 的元素清单是 Ca、C、O，CaO 的清单是 Ca、O。相差碳这一种元素。'];
  });
  drawLab('chemistry.lime-names','按主要成分归放三张石灰资料卡','拖动档案页，点图切换元素符号与分类依据。区分样品名称和它的主要成分。',[R('档案页',1,3,2),C('视图',['式子计数','物质类型'],1)],(v,k)=>{
    const [f,s,els,name]=rockCards[v-1],g=halves(sun,ice)+r(3,j=>tap(0,j+1,tile(26,26+36*j,144,32,rockCards[j][1],v===j+1?gold:paper)))+
      tap(1,1-k,barLabel(263,name)+txt(263,66,f,138,ink,20)+tokens(263,87,els)+badge(263,121,k?['盐','氧化物','碱'][v-1]:new Set(els).size+' 种元素'));
    return [g,s+'对应 '+name+'（'+f+'）。'+['石灰石按主要成分归档，不能由此断定整块石灰石是纯净物。','钙与氧两种元素构成的化合物。','氢氧化钙有三种元素，不能列为氧化物。'][v-1],'石灰石主要成分 CaCO₃，生石灰是 CaO，熟石灰是 Ca(OH)₂。氧化钙归氧化物，氢氧化钙归碱。'];
  });
  drawLab('chemistry.nitrogen-label-ammonium','含氮的式子中一定有铵根吗','点左右标签，对照 NH₂ 与 NH₄⁺。切换筛选条件，看保留哪些标签。只作式子分组。',[C('物质',['尿素','氯化铵']),C('条件',['含氮','含铵根'],1)],(v,k)=>{
    const g=obsPair(v,k,['尿素','氯化铵'],(j,x)=>txt(x,61,j?'NH₄Cl':'CO(NH₂)₂',135,ink,18)+
      (j?tile(x-54,72,65,26,'NH₄⁺',gold)+tile(x+13,72,46,26,'Cl⁻',paper):
        r(2,i=>tile(x-60+i*62,72,58,26,'NH₂',k?ice:gold)))+badge(x,119,j||!k?'保留':'不含铵根',j||!k?jade:muted));
    return [g,'按当前条件保留 '+(k?1:2)+' 张。'+(v?'氯化铵含 NH₄⁺ 和 Cl⁻。':'尿素中的两个 NH₂ 各有氮原子，不能把它们当铵根。'),'两式都含 N。只有氯化铵这张标签显示铵根，含氮不等于含铵根。'];
  });
  drawLab('chemistry.separate-carbon-dioxide-and-carbon-monoxide-by-composition-provenance-and-relevant-sensors','同样的碳、不同的氧和不同的记录','拖动每组的分子数，点图切换氧原子计数、碳的质量分数和项目记录。题中相对原子质量取 C 12、O 16，图示仅用于读资料。',[R('每组分子数',1,5,5),C('查看',['氧原子','碳的占比','栏目'])],(n,k)=>{
    const g=halves(ice,sky)+r(2,j=>{const x=97+j*166,s=j?'CO₂':'CO',a=12/(28+16*j);return tap(1,(k+1)%3,barLabel(x,s)+
      (k?cGlyph(x,66,j,1.18)+(k===1?gauge(x-64,91,128,10,a,ink)+badge(x,122,fmt(a*100)+'%'):badge(x,110,j?'32 ＋ 48 千克':'2 千克',deep,124)):
        r(n,i=>cGlyph(x-44+44*(i%3),60+29*Math.floor(i/3),j,.56))+badge(x,119,'O × '+(1+j)*n)));});
    return [g,['每组各 '+n+' 个分子，碳原子数相同。CO₂ 组比 CO 组多 '+n+' 个氧原子。','碳的质量分数分别是 12/28 ≈ 42.86%、12/44 ≈ 27.27%，同种分子取多少份都不变。','直接排放的 CO₂ 是 32＋48＝80 千克。另列的 2 千克 CO 不计入这个项目。'][k],'两种物质都含碳和氧，组成与性质有别。仅测 CO₂ 或凭外观都不能排除 CO。条件和产物记录需分别核对，同名指标才能比较。'];
  });
  drawLab('chemistry.soda-formula-difference','苏打和小苏打，相差哪两枚计数片','点俗名，把 Na₂CO₃ 与 NaHCO₃ 中相同的部分对齐。选一种元素，观察数量变化。图中只比较式子。',[C('名称',['苏打','小苏打']),C('对齐',['Na','H','O'],1)],(v,k)=>{
    const rows=[['Na₂CO₃','苏打',['Na','Na','C','O','O','O'],'碳酸钠'],['NaHCO₃','小苏打',['Na','H','C','O','O','O'],'碳酸氢钠']];
    return [sides(rows,v,['Na','H','O'][k]),rows[v][1]+'是'+rows[v][3]+'。'+['右式的 Na 少 1 个。','左式没有 H，右式标 1 个 H。','两式各标 3 个 O，C 也均为 1 个。'][k],'食品配料标签 NaHCO₃ 对应小苏打。按一个化学式单位比较，比苏打少一个钠，多一个氢。'];
  });
  const ion=(x,y,s,c=ice)=>b(x-20,y-12,40,24,c,11,sea,1.2)+txt(x,y+4,s,37,ink,13);
  const ionSample=(x,list=[],highlight,cap=null)=>glassCup(x,106,112,61,glass,.86,list.map((s,i)=>ion(x-25+i%2*50,66+25*Math.floor(i/2),s,s===highlight?gold:snow)).join(''))+
    (cap?badge(x,124,cap,deep,137):'');
  const hueScale=(x,y,v)=>{const cols=['#c3545d','#ce6941','#d97e45','#e8a444','#e9be43','#dfcf50','#b1c954','#85bf60','#59b898','#48a1a9','#4f85bb','#536cb0','#5754a0','#734790','#83417d'];
    return r(cols.length,i=>tap(0,i,b(x+20*i,y,19,31,cols[i],2)+txt(x+20*i+9,y+47,i,20,ink,12)))+
    l(x,y+56,x+300,y+56,muted,1)+xdrag(x+9+20*v,y-11,20);};
  drawLab('chemistry.acid-class-vs-solution-lookup','pH 标签能替代溶质名称吗','拖动标记读 25 ℃ 的 pH，点资料栏比较两种盐的记录。上方色带仅为数轴，不是指示剂色卡。两栏分别读，滑块不代表实际样品。',[R('示例 pH',0,14,9),C('独立资料',['溶质未知','碳酸钠','碳酸氢钠'])],(v,k)=>{
    const label=v<7?'酸性':v===7?'中性':'碱性';
    const g=chartBG()+hueScale(30,45,v)+badge(94,121,'pH '+v+' · '+label,deep,131)+tap(1,(k+1)%3,badge(253,121,['未给组成','碳酸钠 · 盐','小苏打 · 盐'][k],jade,147));
    return [g,'左栏读数 '+v+'，溶液呈'+label+'。'+(k?'另一资料中的'+(k===1?'碳酸钠':'碳酸氢钠')+'是盐，其水溶液可以呈碱性。':'资料未说明溶质，不能由 pH 反推它具体叫什么。'),'常温 pH 9 或 25 ℃ 时 pH 8 均支持溶液呈碱性。查溶液酸碱性一节，物质归类还要看组成。'];
  });
  drawLab('chemistry.acid-ion-overlap','找出两份酸的清单交集','拖开离子清单下方的纸条。点共同阳离子或不同阴离子，看看残缺标签还能说明什么。符号只列种类，不表示浓度与个数比。',[R('阴离子栏展开',0,100,83,'%'),C('高亮',['共同项','差别项'])],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+166*j;return barLabel(x,v>=70?['盐酸','稀硫酸'][j]:charName(j)+'标签')+
      tap(1,0,ion(x,58,'H⁺',!k?gold:snow))+tap(1,1,ion(x,92,j?'SO₄²⁻':'Cl⁻',k?gold:snow))+
      b(x-56+1.12*v,75,1.12*(100-v),32,smoke)+xdrag(x-55+1.1*v,124,1.1);});
    return [g,v<70?'两张清单都有 H⁺，只看这一行无法分清名称。':'阴离子一项不同。乙有 SO₄²⁻，在题给两种酸各一份的范围内，乙是稀硫酸，甲为盐酸。','共同列出 H⁺。还要看残存的阴离子标记和题中给定的候选范围。'];
  });
  const levelCard=(x,y,s,v,w=104)=>tile(x-w/2,y-13,w,26,s,v?gold:paper,ink,13);
  drawLab('chemistry.avoid-reversing-a-many-to-one-chemistry-map-from-a-shared-product','从共同终点逆推有几条来路','点终点或任一分支，试着只保留能与记录对应的路径。再看同批次的独有记录能否区分。字母是题给符号。',[C('证据',['只见终点','另有 Y','另有 Z']),C('追踪',['甲路径','乙路径'])],(v,k)=>{
    const g=chartBG()+r(2,j=>{const y=46+60*j,u=!v||v===j+1;
      return tap(1,j,shade(u?1:.42,levelCard(83,y,['甲类＋乙类','丙类＋丁类'][j],k===j)+
        arrow([136,y],[240,77],k===j?jade:muted)+levelCard(177,y+(j?5:-5),v?['另有 Y','另有 Z'][j]:'未列',v===j+1,68)));})+
      tap(0,(v+1)%3,levelCard(285,77,v?'X':'P',!v,85));
    return [g,(v?'另例中 X 为共同项，若独有记录 '+(v===1?'Y':'Z')+' 也来自同一批次，支持路径 '+(v===1?'A':'B')+'。':'仅出现 P，图上两条路径都能到达。')+'当前追踪'+(k?'下':'上')+'支。','出现共同产物不等于确定来路。回查原料、过程和同批独有产物，例如 Y 或 Z。空白栏不能当作没有。'];
  });
  drawLab('chemistry.beijing-nine-upper-shared-evidence','只有一种能提供碳，能否排除混合样','点元素报告，再点三种候选。圆片表示题中明确提到的元素种类，不是分子式。',[C('报告',['确认含氢','确认含碳'],1),C('候选',['仅甲','仅乙','都有'],2)],(v,k)=>{
    const names=['仅甲','仅乙','都有'],g=chartBG()+r(3,j=>{const x=79+101*j,u=!v||j!==1;
      return tap(1,j,b(x-46,23,92,106,j===k?sun:paper,5,j===k?ochre:smoke)+txt(x,46,names[j],84,ink,14)+
        tokens(x,74,[['C','H'],['H'],['C','H']][j],v?'C':'H')+badge(x,111,u?'符合':'排除',u?jade:muted,77));});
    return [g,names[k]+(v&&k===1?'无法提供碳。':'符合已知报告。')+(v?'含碳就一定含甲，乙可以有也可以没有。':'三个候选都含氢，不能由此断定含乙。'),'必需的是能提供已确认元素的成分。“仅甲”和“两者都有”都能解释含碳。'];
  });
  drawLab('chemistry.beijing9-lower-alternative','气相变少，粒子去哪了','拖动气相记录，点下半图切换两种假设。圆点表示被追踪的份数，绿色方框仅代表另有新物质的证据。',[R('气相剩余',2,11,7,'份'),C('解释',['有溶解','另见新物质'])],(v,k)=>{
    const g=halves(sky,mint)+r(2,j=>{const x=97+j*166,m=j?v:12;
      return tap(1,1-k,b(x-66,26,132,96,ice,6,deep,1.5)+b(x-65,76,130,45,water,2)+
        r(m,i=>ball(x-49+20*(i%6),39+19*Math.floor(i/6),5,blue))+
        r(12-m,i=>at(x-41+20*(i%5),89+19*Math.floor(i/5),(k?b(-8,-8,16,16,lime,2,jade):'')+ball(0,0,5,blue)))+
        txt(x,135,'气相 '+m+' 份',124,deep,13));});
    return [g,'气相少 '+(12-v)+' 份。'+(k?'当前假设另有独立资料确认新物质，可以支持发生化学变化。':'仅有部分进入液相也能解释气相减少。'),'若气体可溶，须保留溶解解释。支持化学变化的关键是确认产生了原先没有的新物质。'];
  });
  const sampleSwatch=(x,y,c,name)=>at(x,y,oval(0,0,22,13,c,deep,1.2)+oval(-7,-4,8,3,'#fff7')+txt(0,32,name,77,ink,13));
  drawLab('chemistry.beijing9-lower-indicator-scope','同样的颜色，在两张图例中各指什么','点两张虚构三档色卡上的颜色。对照同色标记落在什么档位。只读题型示例，不对应实际试剂。',[C('颜色',['红','紫','蓝']),C('读图例',['图甲','图乙'])],(v,k)=>{
    const codes=[coral,violet,blue],labels=['酸性','中性','碱性'],places=[[0,1,2],[1,0,2]],g=chartBG()+r(2,j=>tap(1,j,tile(28,32+j*55,57,38,'图'+charName(j),k===j?gold:paper)))+
      r(2,j=>r(3,i=>tap(0,places[j][i],b(96+78*i,21+j*58,72,55,places[j][i]===v?sun:paper)+sampleSwatch(132+78*i,39+58*j,codes[places[j][i]],labels[i]))));
    return [g,'当前按图'+charName(k)+'查，'+['红','紫','蓝'][v]+'色对应'+labels[places[k].indexOf(v)]+'。两张图例中同色不一定同档。','应按各自图例读结果。只分酸性、中性、碱性的色卡不能推出精确到小数的 pH。'];
  });
  drawLab('chemistry.classify-common-acids-and-bases-by-aqueous-ion-evidence-and-formula-context','把特征离子从清单里圈出来','点清单放大共同项，切换酸、碱和其他物质。图示只列题给离子种类或式子，不表示实际含量。',[C('材料',['酸','碱','另查组成']),C('看哪份',['甲','乙'])],(v,k)=>{
    const names=[['盐酸','稀硫酸'],['氢氧化钠','氢氧化钾'],['水','碳酸钠']],groups=[[['H⁺','Cl⁻'],['H⁺','SO₄²⁻']],[['Na⁺','OH⁻'],['K⁺','OH⁻']]];
    const g=obsPair(k,v,names[v],(j,x)=>v<2?ionSample(x,groups[v][j],['H⁺','OH⁻'][v],v?'共同 OH⁻':'共同 H⁺'):
      txt(x,82,j?'Na₂CO₃':'H₂O',138,deep,22)+badge(x,119,j?'盐':'非酸'),true);
    return [g,names[v][k]+'。'+['两份清单都列 H⁺，本题 HCl 归为酸。','共同阴离子是 OH⁻，与所给溶液碱性有关。',k?'碳酸钠属于盐，其水溶液可以呈碱性。':'H₂O 虽有 H，不能据此把水列为酸。'][v],'看题给组成与对应离子。式中含 H 或水溶液呈碱性，分别都不足以单独判定溶质类别。'];
  });
  drawLab('chemistry.compare-two-common-alkalis-by-distinguishing-solubility-from-characteristic-reactions','碱性信号相同，溶解上限也一样吗','拖开两份档案的上限条，点图切换溶解表现和名称。条长只表示题中的多与少，不表示定量倍数。',[R('显示进度',0,100,83,'%'),C('档案',['同温同水量','俗名'])],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+166*j;
      return tap(1,1-k,barLabel(x,j?'Ca(OH)₂':'NaOH')+badge(x,59,'均有碱性信号',deep,122)+
        (k?txt(x,94,j?'熟石灰':'烧碱、火碱',129,deep,14):
          gauge(x-62,77,124,11,j?.12:.91)+txt(x,107,j?'少量溶解':'溶得较多',115,deep,13))+
        b(x-65+v*1.3,74,1.3*(100-v),36,smoke,1));})+xdrag(47+2.66*v,126,2.66);
    return [g,v<64?'仅有碱性信号，不能确定两者是同一溶质。':k?'苛性钠、烧碱、火碱均指氢氧化钠。熟石灰另列为氢氧化钙。':'同温同水量下可溶的上限不同，溶得少的也能呈碱性。','两者同属碱，具体溶解性和反应资料要分开核对。苛性钠、氢氧化钠、氢氧化钾和熟石灰按主要成分去重为三种。'];
  });
  drawLab('chemistry.find-the-intersection-of-two-qualitative-colour-records','叠放色卡，两层都符合的还有谁','切换两套原题色卡。点列头核对颜色。浅底表示该卡未提供它的其他颜色，只知道不符合。',[C('材料',['U 与 V','K 与 L']),C('用哪张',['第一张','第二张','同时用'],2)],(v,k)=>{
    const labels=v?['K 蓝色','L 紫色']:['U 蓝色','V 黄色'],pass=v?[[1,1,1],[1,1,0]]:[[1,1,0],[0,1,1]],c=[blue,v?violet:gold];
    const hits=[0,1,2].map(i=>k===2?pass[0][i]&&pass[1][i]:pass[k][i]);
    const g=chartBG()+r(2,j=>tap(1,k===j?2:j,tile(119+103*j,20,96,24,labels[j],k===j||k===2?gold:paper)))+
      r(3,i=>badge(71,59+29*i,charName(i),hits[i]?jade:muted,56)+
        r(2,j=>tap(1,k===j?2:j,tile(118+103*j,47+29*i,96,25,pass[j][i]?'同色':'不同',pass[j][i]?c[j]:ice,pass[j][i]&&(v||!j)?paper:ink,13))));
    return [g,'保留 '+hits.map((a,i)=>a?charName(i):'').filter(Boolean).join('、')+'。'+(k<2?'再点一次列头，两张卡一起核对。':v?'甲、乙的两项记录相同，仍需不同响应。':'两列交集只有乙。'),'U 蓝色对应甲或乙，V 黄色对应乙或丙，留下乙。K 蓝、L 紫只能排除丙。'];
  });
  drawLab('chemistry.flower-color-candidates','同色还剩几份候选','切换两张花汁表，点图查看成分线索。第一张只看颜色，第二张可叠加独立的成分报告。各行仅代表题卡。',[C('档案',['两份黄色','三份对照']),C('线索',['仅颜色','另查成分'])],(v,k)=>{
    const g=chartBG()+r(v?3:2,j=>{const x=v?75+105*j:98+165*j,keep=!v||j!==2&&(!k||j!==0);
      return tap(1,1-k,b(x-48,22,96,110,keep?mint:ice)+txt(x,43,v?charName(j):j?'蒸馏水':'食盐水',90,deep,13)+
        glassCup(x,94,56,40,v?j===2?coral:leaf:gold)+badge(x,117,!v&&k?'无附报':keep?'保留':'排除',keep?jade:muted,80));});
    return [g,!v?'两份记录都为黄色。'+(k?'本表未给独立成分报告。':'颜色不能唯一确定。'):k?'绿色保留甲乙，成分报告又排除甲，仅剩乙。':'甲和乙均为绿色，丙是红色。','黄色样品可能是食盐水或蒸馏水。另一表的成分证据只用于其对应的样品。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-161','同为无色，怎样看相同体积的质量','点气体柱，拖开同温同压下等体积气体的相对质量对照。柱长按相对分子质量作近似示意，空气约取 29。',[R('资料展开',0,100,100,'%'),C('气体',['氧气','二氧化碳'],1)],(v,k)=>{
    const g=chartBG()+r(3,i=>{const u=[29,32,44][i],x=75+i*104;
      const a=b(x-31,103-u*1.73,62,u*1.73,i===k+1?blue:pool)+txt(x,100-u*1.73,u,53,deep,12)+txt(x,124,['空气','氧气','二氧化碳'][i],91,ink,13);
      return i?tap(1,i-1,a):a;})+b(31,17,298,(1-v/100)*88,snow)+vdrag(332,105-.88*v,-.88);
    return [g,'题中两种气体通常都无色。'+(v<80?'把遮挡片继续向上拖。':k?'同温同压，二氧化碳比空气明显重。':'同温同压，氧气比空气略重。'),'仅凭颜色分不开。限定氧气与二氧化碳，在同温压的等体积记录中，质量明显较大的是二氧化碳。'];
  });
  drawLab('chemistry.narrow-a-stated-substance-candidate-set-with-discriminating-physical-properties','一列物性够不够认出样品','点数据列分别看共同信息与可区分的信息，再把两列合在一起。所有判断限定在各组候选内。',[C('档案',['铁与铝','两液体','三种样品']),C('采用',['第一列','第二列','两列'],2)],(v,k)=>{
    const [names,head,data,ref]=[
      [['铁','铝'],['外观','熔点 ℃'],[['银白固体',1538],['银白固体',660]],['银白固体',660]],
      [['甲','乙'],['外观','密度'],[['无色液体',.8],['无色液体',1.2]],['无色液体',1.2]],
      [['甲','乙','丙'],['熔点 ℃','沸点 ℃'],[[10,80],[10,95],[20,95]],[10,95]]][v];
    const ok=data.map(row=>ref.every((s,j)=>k===1-j||row[j]===s));
    const g=chartBG()+r(2,j=>tap(1,k===j?2:j,tile(105+111*j,21,109,23,head[j],k===1-j?paper:gold)+
      r(names.length,i=>tile(105+111*j,49+i*29,109,25,data[i][j],k===1-j?ice:data[i][j]===ref[j]?mint:blush))))+
      r(names.length,i=>badge(64,61+29*i,names[i],ok[i]?jade:muted,66));
    return [g,'已知 '+ref[0]+' 和 '+ref[1]+[' ℃',' 克/立方厘米',' ℃（温度均按摄氏度）'][v]+'。当前资料保留 '+names.filter((s,i)=>ok[i]).join('、')+'。','银白色固体仍有两种可能，熔点 660 ℃ 锁定题内的铝。另一组 10 ℃、95 ℃ 两列相交，只剩乙。'];
  });
  drawLab('chemistry.salt-property-nondiagnostic','都能溶解，清单里应该再找哪一项','点两份清液，核对共同表现。拖开下半栏看各自的阴离子记录。只读原表，图示不表示溶解的数量。',[R('成分展开',0,100,85,'%'),C('记录',['纯碱','食盐'])],(v,k)=>{
    const g=obsPair(k,v,['纯碱','食盐'],(j,x)=>glassCup(x,94,79,43,water)+ion(x,117,j?'Cl⁻':'CO₃²⁻',sun)+b(x-63+1.26*v,103,(100-v)*1.26,29,smoke),true);
    return [g,(k?'食盐':'纯碱')+'也可以完全溶解。'+(v<70?'两种记录在溶解情况这一栏相同。':'另查成分，氯离子与碳酸根离子可以分开对应。'),'完全溶解不能排除食盐。颜色和溶解情况都相同时，应查各自离子成分资料。'];
  });
  // The apparatus atlas identifies items and observations, with no assembly
  // sequence. Index letters are local to the selected drawing.
  const ironStand=(x,y,h=1)=>at(x,y,b(-40,-8,80,8,ink,2)+b(-23,-99,5,91,grey,1,ink)+
    l(-23,-78,23,-78,deep,5)+oval(23,-78,12,4,'none',deep,3)+d(-21,-78,5,ochre),h);
  const sampleJar=(x,y,h=1)=>at(x,y,p('M-15-70V-57Q-24-53-24-47V0H24V-47Q24-53 15-57V-70Z',glass,deep,1.7)+b(-19,-72,38,4,paper,1,deep,1.2)+
    l(-18,-46,-18,-6,paper,3)+b(-14,-35,28,15,paper,1),h);
  const tubePic=(x,y,h=1,color=sky,bubbles=false)=>at(x,y,p('M-11-67V-12C-11 3 11 3 11-12V-67Z',snow,deep,1.7)+
    p('M-9-34V-12Q-8 8 9-12V-34Z',color)+oval(0,-34,9,2,color,blue,.8)+l(-15,-67,15,-67,deep,2.6)+
    (bubbles?granules(-7,-29,13,16,12,paper):''),h);
  const cylinderPic=(x,y,h=1)=>at(x,y,b(-31,-6,62,6,ink,2)+b(-16,-88,32,81,snow,2,deep,1.6)+
    p('M-14-53Q0-45 14-53V-9H-14Z',glass,sea,1.2)+r(12,j=>l(14,-16-6*j,j%2?7:2,-16-j*6,ink,1.3))+
    l(-20,-88,21,-88,deep,2.1),h);
  drawLab('chemistry.beijing-nine-upper-diagram-labels','字母跟图号走','移到图一和图二，点 A 或 B 循引线查看。右边只列资料编号和对象。容器标记不表示样品成分。',[R('图号',1,2,1),C('标号',['A','B'])],(v,k)=>{
    const stand=v===2?1-k:k,pts=[[59,91],[146,94]],g=b(17,17,194,122,sky)+b(219,17,124,122,mint)+
      glassCup(59,125,56,60,snow,.5)+ironStand(163,125,.79)+r(2,j=>{
        const n=v===2?1-j:j,P=pts[n],x=j?157:67;
        return tap(1,j,wire([[x,39],P],k===j?ochre:muted,k===j?3:1.6)+marker(x,36,k===j,'AB'[j])+d(...P,7,k===j?gold:paper,deep,1.5));})+
      fieldNote(281,42,'图 '+v+' · '+'AB'[k],stand?'支架':'容器')+txt(281,120,'图号与标号同记',114,ink,13);
    return [g,'图 '+v+' 的 '+'AB'[k]+' 指向'+(stand?'支架。':'容器。')+'更换图号可能改变同一字母的指向。','图二 A 为支架。另图甲、乙分别是发生与收集部分时，题给氧气在水中的性质对应乙。纯度另查成分记录。'];
  });
  drawLab('chemistry.beijing-nine-upper-inventory-tags','量具标签与照片读数','上下拖动视点，追踪量筒前侧的刻度交点。点左图的器材核对归类。图中水面固定，刻度向上增大，仅示意视差方向。',[R('视点高度',-24,24,16),C('图卡',['量筒','试管夹'])],(v,k)=>{
    const y=77-v,g=b(17,17,111,121,mint)+b(133,17,210,121,ice)+
      tap(1,1-k,(k?at(73,64,b(-9,-31,18,69,warm,5,clay,2)+d(0,-9,13,'none',clay,4)+l(0,-31,0,25,clay,1.5),1,23):cylinderPic(73,102,.85))+
        badge(73,121,k?'夹持工具':'量具'))+
      b(165,31,66,92,snow,3,ink,1.5)+p('M166 70Q198 84 230 70V122H166Z',glass,sea,1.4)+
      r(9,j=>l(j%2?220:215,37+j*10,230,37+j*10,deep,1.3))+
      l(198,77,308,y,ochre,2.3)+d(198,77,3.5,teal)+d(230,77-v*32/110,4,coral)+
      vdrag(307,y,-1,oval(289,y,10,7,paper,deep,1)+glint(285,y,4))+badge(283,119,v===0?'平视':v>0?'偏大':'偏小',deep,88);
    return [g,'左图为'+(k?'试管夹。':'量筒。')+'右图视线'+(v>0?'高于液面最低处，读数偏大。':v<0?'低于液面最低处，读数偏小。':'与凹液面最低处等高。'),'量筒归量具，试管夹归夹持工具。数量没变也可能错放。核查原标签、瓶签与编号，读数不能替代样品身份。'];
  });
  drawLab('chemistry.beijing-nine-upper-vessel-role','同样的容器等于同样的体积吗','点容器查看图注，再切到两只同形烧杯。拖动资料页，核对有没有对应量具的原始读数。',[C('图版',['名称','体积对照']),R('记录页',1,2,1)],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+j*166;return tap(0,1-v,barLabel(x,v?'烧杯 '+charName(j):j?'乙 · 烧杯':'甲 · 试管')+
      (v||j?glassCup(x,99,67,50,water,v?.62:.48):tubePic(x,99,.78,water))+
      badge(x,121,v?k===1?'同形容器':'另测 20.0 mL':j?'盛放容器':'反应容器',deep,120));})+xdrag(164+32*(k-1),79,32,'',1);
    return [g,v?k===1?'同形烧杯与画面液位都不能支持精确读数。':'另有合适量具测得各 20.0 mL 的记录，可以比较体积。':'此图甲为试管，乙为烧杯。另一张功能表中乙可另指支撑器材，要看本图图例。','名称要与所属图号配对。仅凭烧杯不能核实 18.3 mL 的精度，另查合适量具和原始记录。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-154','A 是图中的哪个位置','切换三张独立图，点字母看引线末端与样品记录。仅讨论题给氮气、二氧化碳两类候选。',[R('图号',1,3,2),C('位置',['A','B','C'])],(v,k)=>{
    const names=[['量筒','烧杯','试管'],['样品一','样品二','记录卡'],['容器','样品瓶','记录卡']][v-1];
    const g=chartBG()+r(3,j=>{const x=76+104*j;
      return tap(1,j,(v===1?[cylinderPic(x,103,.64),glassCup(x,103,56,44,water),tubePic(x,103,.8)][j]:
        j===2?b(x-33,51,66,51,paper,5,deep,1.4)+r(3,i=>l(x-22,66+10*i,x+22,66+10*i,smoke)):j===0&&v===3?glassCup(x,103,56,44,water):sampleJar(x,104,.74))+
        l(x-23,39,x+6,74,k===j?ochre:muted,k===j?3:1.5)+d(x+6,74,4,k===j?gold:paper,ink)+marker(x-23,33,k===j,'ABC'[j])+
        txt(x,126,names[j],90,deep,14));});
    return [g,'图 '+v+'，'+'ABC'[k]+' 为'+names[k]+'。'+['三图各三处，共需查 9 处。','题中样品 A 的记录为变浑浊，B 未见，两候选内 A 是 CO₂，B 是 N₂。','这里 A 改指容器。变浑浊的样品标签为 B，故 B 对应 CO₂。'][v-1],'先沿每张图的引线核对名称，再按同图的样品编号查现象。字母只是本图索引。'];
  });
  const scaleArt=(a,u)=>{
    const angle=Math.max(-10,Math.min(10,(u-a)*1.5)),P=[180,83];
    const pan=(j,q)=>{
      const x=j?100:-100,[X,Y]=polar(P,x,angle),left=!j;
      const load=left?tablet(X,Y-21,warm):r(u===25?2:1,i=>at(X-10*(u===25)+i*26,Y-8,
        b(-10,-16,20,16,ink,2)+b(-6,-20,12,5,grey,2)+txt(0,-3,i?5:20,19,paper,11),i?.81:1));
      return b(X-45,Y-32,90,164-Y,'transparent')+l(X,Y,X,Y-7,ink,3)+b(X-39,Y-10,78,6,deep,2)+load+
        badge(X,124,(left?'样品 ':'砝码 ')+q+' g',jade,98);
    };
    return chartBG()+polygon([[158,127],[202,127],P],smoke,deep)+b(138,125,84,6,deep,2)+
      at(...P,l(-100,0,100,0,ink,6)+p('M-3 0V-26L0-39L3-26V0Z',ink),1,angle)+
      r(7,i=>{const theta=-99+i*3;return seg(polar(P,40,theta),polar(P,46,theta),i===3?ochre:muted);})+
      d(...P,5,gold,ink,1)+drag(0,pan(0,a),1.7,true)+tap(1,u===25?0:1,pan(1,u))+
      vdrag(37,83-100*sin(angle),1.7)+badge(180,28,a===u?'平衡':a>u?'左重':'右重',deep,84);
  };
  drawLab('chemistry.hujiao-nine-upper-folio-197','等臂天平两端能否对齐','游码归零。上下拖动左盘调节纸面样品质量，点右盘增减 5 克砝码。指针和盘高只示意轻重方向，不用角度读质量。',[R('样品质量',15,30,22,'克'),C('砝码',['20 g','20＋5 g'],1)],(v,k)=>{
    const u=20+5*k;
    return [scaleArt(v,u),'样品 '+v+' 克，砝码 '+u+' 克，'+(v===u?'两盘平衡。':(v>u?'样品重 ':'砝码重 ')+Math.abs(v-u)+' 克。'),'测固体质量可查托盘天平图。游码归零、两边平衡时，右盘 20＋5＝25 克，所以左盘物体为 25 克。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-198','试管架上是哪一支管','拖动支数，点图交换前两支的位置。根据固定编号寻找有浑浊标记的示例，架本身另算一件。',[R('试管数',2,6,6,'支'),C('位置',['原顺序','交换 1 与 2'])],(v,k)=>{
    const g=chartBG()+tap(1,1-k,b(40,49,280,12,warm,2,clay,1.4)+r(2,j=>b(41+263*j,59,15,58,warm,2,clay,1.3))+
      r(v,i=>{const x=76+i*42,q=i<2&&k?2-i:i+1;
        return tubePic(x,114,.97,q===1?grey:water,q===1)+siteTag(x,29,q,q===1?ochre:blue);})+
        b(35,111,290,10,warm,3,clay,1.2))+txt(180,137,v+' 支 ＋ 1 架 ＝ '+(v+1)+' 件',252,deep,13);
    return [g,'图中共有 '+(1+v)+' 件。1 号管在左起第 '+(k+1)+' 位，示例中只有它标记为浑浊。','六支试管加试管架共七件。照片中位置互换后，仍需按固定编号查样品、对照及各管现象，不能把现象记到架上。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-56','交叉引线的终点在哪里','点图上的甲、乙，拖动黄色观察点沿引线前进。切换样品时间，对应的成分记录单独读。',[R('追踪进度',0,100,68,'%'),C('引线',['甲','乙']),C('样品',['第一瓶','第二瓶'])],(v,k,z)=>{
    const pts=[[[225,38],[169,61],[76,121]],[[77,35],[169,61],[252,88]]],dist=[0,49,100],P=traverse(pts[k],dist,v);
    const g=chartBG()+ironStand(79,125,.84)+sampleJar(251,121,1.06)+r(2,j=>tap(1,j,wire(pts[j],j===k?teal:muted,j===k?3:2)+
      marker(j?54:249,34,k===j,charName(j))+l(j?69:234,35,...pts[j][0],deep,1.6)+d(...pts[j][2],5,k===j?gold:paper,deep,1)))+
      tap(2,1-z,badge(167,118,z?'氮气减少':'氮气较多',deep,95))+waypoints(pts[k],dist,gripAt(P));
    return [g,(k?'乙线终点在样品瓶。':'甲线终点在支架底座。')+(z?'第二瓶氮气减少，不足以断定纯净。':'第一瓶有较多氮气，可能混有装置原有空气。'),'交叉处不能换线，沿到终点再读名称。判断收集到的成分应核对乙对应的时间与组成检测记录。'];
  });
  const gridRead=(rows,cols,data,row,col,ri=0,ci=1,w=190)=>{
    const cw=(w-68)/cols.length,rh=(119-31)/rows.length;
    return b(17,17,w,122,ice)+r(cols.length,j=>tap(ci,j,tile(82+j*cw,20,cw-2,26,cols[j],col===j?gold:paper,ink,13)))+
      r(rows.length,i=>tap(ri,i,tile(21,49+i*rh,59,rh-2,rows[i],row===i?gold:paper,ink,13))+
      r(cols.length,j=>{const sel=i===row&&j===col,body=tile(82+j*cw,49+i*rh,cw-2,rh-2,data[i][j],sel?deep:i===row||j===col?mint:paper,sel?paper:ink,13);
        return tap(i===row?ci:ri,i===row?j:i,body);}));
  };
  const compactRule=(x,label,sign,note)=>b(x-62,17,124,122,mint)+barLabel(x,label,114)+
    d(x,78,26,paper,smoke,2)+txt(x,86,sign,49,deep,22)+badge(x,122,note,deep,114);
  const mapSymbol={'溶':'可溶','不':'难溶','微':'微溶','难':'难溶'};
  drawLab('chemistry.beijing-nine-upper-solubility-legend','横线也表示难溶吗','点行首、列头，读交点。示例在原题两条记录旁增设一行未报告，横线按本表表注处理。',[C('行',['Ca²⁺','未报告行']),C('列',['Cl⁻','CO₃²⁻'],1)],(i,j)=>{
    const s=i?'—':j?'不':'溶',tag=i?'未提供':mapSymbol[s];
    return [gridRead(['Ca²⁺','另行'],['Cl⁻','CO₃²⁻'],[['溶','不'],['—','—']],i,j)+compactRule(278,'本表图例',s,tag),
      i?'本行没有提供资料，不能标为难溶。':(j?'碳酸钙':'氯化钙')+'在表列温度下'+tag+'。','“不”才是本表的难溶记号。钙离子行与碳酸根离子列相交为“不”，横线指不适用或未提供。'];
  });
  drawLab('chemistry.beijing9-lower-solubility-key','在 20 ℃ 表格里定位 NaCl','点行首和列头切换。表中“微”和“难”分开登记，右侧按所选物质更新。',[C('阳离子',['Na⁺','Ca²⁺']),C('阴离子',['Cl⁻','OH⁻','CO₃²⁻'])],(i,j)=>{
    const data=[['溶','溶','溶'],['溶','微','难']],s=data[i][j],f=[['NaCl','NaOH','Na₂CO₃'],['CaCl₂','Ca(OH)₂','CaCO₃']][i][j];
    return [gridRead(['Na⁺','Ca²⁺'],['Cl⁻','OH⁻','CO₃²⁻'],data,i,j)+compactRule(278,f,s,mapSymbol[s]),f+' 查得“'+s+'”，表示在这一表列条件下'+mapSymbol[s]+'。','氯化钠查 Na⁺ 行与 Cl⁻ 列。“微”表示微溶，不能与难溶合并。'];
  });
  drawLab('chemistry.read-a-solute-solvent-result-matrix-with-one-identity-held-fixed','沿同一行换溶剂，沿同一列换溶质','点四格图中的行首和列头。切换教材记录与虚构资料，观察所选交点对应的结果。只读已给资料。',[C('行',['第一行','第二行']),C('列',['第一列','第二列'],1),C('档案',['虚构资料','教材记录','缺测例'])],(i,j,k)=>{
    const [rows,cols,data]=[[['甲','乙'],['溶剂 A','溶剂 B'],[['可溶','几乎不溶'],['几乎不溶','可溶']]],
      [['碘','高锰酸钾'],['水','汽油'],[['几乎不溶','可溶'],['可溶','几乎不溶']]],
      [['P','Q'],['L','K'],[['均一','未给'],['未给','分层']]]][k],s=data[i][j];
    return [gridRead(rows,cols,data,i,j)+tap(2,(k+1)%3,compactRule(278,rows[i]+' 与 '+cols[j],s==='未给'?'？':'表',s)),
      rows[i]+' 在'+cols[j]+'中的记录为“'+s+'”。'+(k===2?'比较 L 中的 P、Q，还缺同判据的 Q 在 L 中的记录。':'同一行横向比较可看不同溶剂的影响。没有一种溶剂在本例中对所有物质都更好。'),'甲在 A 可溶，在 B 几乎不溶，乙方向相反。教材例可固定碘，对照水和汽油两栏。'];
  });
  drawLab('chemistry.read-cross-matched-solute-and-solvent-comparisons-from-a-two-by-two-record','补哪一格，能做两次单因素对比','点行列标题，换一组记录。绿底标同一行或同一列，先确定能保持哪一项相同。两份材料是独立档案。',[C('物质',['甲','丙']),C('液体',['水','液体乙'],1),C('资料',['观察表','旧记录'])],(i,j,k)=>{
    const data=k?[['有剩余','待补'],['未列','无可见剩余']]:[['未见剩余','见固体'],['见固体','未列']],s=data[i][j];
    const g=gridRead(['甲','丙'],['水','液体乙'],data,i,j)+tap(2,1-k,b(217,17,126,122,mint)+barLabel(280,k?'旧记录':'观察表')+
      (['待补','未列'].includes(s)?txt(280,82,'？',72,ink,26):glassCup(280,105,69,55,water,.77,['有剩余','见固体'].includes(s)?granules(256,95,48,6,19,clay):''))+badge(280,124,s));
    return [g,'选中'+(i?'丙':'甲')+'与'+(j?'液体乙':'水')+'，'+s+'。'+(k?'甲与液体乙补齐后可以分别与两格旧记录形成同物质或同液体的对照。':'研究溶剂对甲的影响，要沿第一行比较。'),'保持温度和观察时间等一致。旧表补甲与液体乙这一格，不用对角两格直接比较。'];
  });
  drawLab('chemistry.read-the-special-dash-in-a-solubility-table-within-its-stated-conditions','符号相同，还要看表注','点格子核对符号，切换完整图例和没有表注的截图。第二页只有一个没有出处的“微”字。',[C('页',['题表','裁剪截图']),C('格子',['P–X','P–Y'])],(v,k)=>{
    const g=halves(sky,ice)+proofBox(96,54,1,['P 与 X','P 与 Y'],k,123)+barLabel(96,'题表索引')+
      tap(0,1-v,compactRule(266,v?'出处待核':k?'P 与 Y':'P 与 X',v?'微':k?'难':'—',v?'缺表注':k?'难溶':'特殊状态'));
    return [g,v?'截图与左侧题表没有共同编号，不能把这个“微”填入所选格。':k?'P–Y 的“难”表示难溶。':'P–X 的“—”按本页指未形成该物质或遇水分解。','题表将横杠和难分开。截图缺图例时先回查出处，不能套用另一份表注。'];
  });
  drawLab('chemistry.use-a-solubility-table-to-find-a-discriminating-precipitate-in-a-reaction-record','两种候选能由同一行区分吗','点表头比较两种预测。参照 X、Y 和候选 A、B 沿用题设。第二行仅给出 Y 与 A 的资料，未给项保留空缺。另页看字母不同的反例。',[C('行',['第一行','第二行']),C('列',['第一列','第二列']),C('例子',['原表','相同预测','钡盐资料'])],(i,j,k)=>{
    const [rows,cols,data]=[[['X⁺','Y⁺'],['A⁻','B⁻'],[['难','溶'],['溶','未给']]],
      [['参照一','另参照'],['P','Q'],[['同沉淀','同沉淀'],['未给','未给']]],
      [['Ba²⁺','另行'],['Cl⁻','SO₄²⁻'],[['溶','难'],['未给','未给']]]][k];
    const s=data[i][j],solid=s==='难'||s==='同沉淀',g=gridRead(rows,cols,data,i,j)+tap(2,(k+1)%3,b(217,17,126,122,mint)+
      barLabel(280,'表中预测')+(s==='未给'?txt(280,84,'？',70,ink,25):glassCup(280,105,72,55,glass,.77,solid?granules(253,93,54,9,40,snow):''))+badge(280,122,s));
    return [g,rows[i]+' 与 '+cols[j]+' 对应“'+s+'”。'+(i?'本行记录不全。':k===1?'两列给同样的预测，不能认定唯一身份。':'两列预测有差别，先核对实际条件与现象。'),'X⁺ 与 A⁻ 形成难溶物，与 B⁻ 的预测不同。Ag⁺ 与 Cl⁻ 的“难”也不能与 Al³⁺、CO₃²⁻ 的横线并列为难溶。'];
  });
  const lamp=(x,y,c=gold)=>at(x,y,polygon([[-10,-5],[-18,3],[18,3],[10,-5]],ink,deep,1)+
    r(5,j=>l(-10+5*j,7,-17+j*8.5,14,c,2)));
  const photo=(x,s,swatch,lampColor=gold,ref=paper,level=0)=>at(x,79,b(-70,-43,140,91,night,6)+
    b(-65,-38,130,70,ice,4)+lamp(0,-29,lampColor)+b(-44,-12,54,37,swatch)+
    b(23,-12,23,37,ref,2,smoke,1)+b(-65,-38,130,70,'#132d45'+(level?'65':'00'),4)+txt(0,45,s,125,paper,12));
  drawLab('chemistry.beijing9-lower-tea','光线变了，茶汤颜色还能比吗','初始两张照片来自相同茶汤。左右拖动乙的遮光片，点乙杯切换茶汤或清水。遮光只改变画面。',[R('乙图遮光',0,85,42,'%'),C('乙杯',['红茶','清水'])],(v,k)=>{
    const g=halves(sun,ice)+r(2,j=>{const x=97+j*166;const content=barLabel(x,j&&k?'乙 · 清水':charName(j)+' · 茶汤')+
      b(x-44,48,88,60,paper)+glassCup(x,105,65,50,j&&k?sky:'#ca7142',.76)+(j?shade(v/100,b(x-45,47,90,62,night)):'');
      return j?tap(1,1-k,content):content;})+
      l(208,125,323,125,smoke,4)+xdrag(208+v*115/85,125,115/85);
    return [g,(k?'乙杯是清水。':'两个茶汤样品相同。')+(v?'乙图背景和杯中画面同时变暗，不能据此说浓度更高。':'两侧遮光条件相同，仍应核查样品、杯形等。'),'红茶中的主要溶剂是水。灯光不同时，不能只按照片上的颜色深浅判定浓度。'];
  });
  drawLab('chemistry.check-a-chemical-experiment-with-a-blank-and-a-known-reference','空白、已知样和深背景各管什么','点一支档案管查看作用，拖动到另一轮观察。只比较已记录的颜色，色块为示意，不能用于判断实际样品。',[R('记录轮次',1,4,2),C('查看',['空白','已知样','未知样'],1)],(v,k)=>{
    const rows=[[glass,coral,glass],[glass,glass,glass],[coral,coral,coral],[glass,coral,ink]][v-1];
    const g=chartBG()+r(3,j=>{const x=75+105*j;return tap(1,j,b(x-45,23,90,107,k===j?sun:paper,6,k===j?ochre:smoke)+
      tubePic(x,100,.99,rows[j])+txt(x,121,['空白','已知阳性','未知'][j],85,ink,13));});
    return [g,['空白用于看背景是否也有信号。','已知阳性用于看本轮能否显示应有差别。','未知样要和可靠的参照同时看。'][k]+['参照有差别，未知样无明显显色。不能据此认定物质身份。','阳性未显示预期颜色，本轮暂缓判定。','空白也变色，应核对背景本身。','未知样原有深色，补看同背景未处理的参照。'][v-1],'空白不含目标物，介质及其他条件应可比。若已知样不符合预期，或新介质改变信号，先复核。相同读数未必来自同种物质。'];
  });
  const bubbleGrid=(x,y,count,c=teal)=>r(count,j=>d(x+11*(j%6),y+9*Math.floor(j/6),3.7,c,paper,.8));
  drawLab('chemistry.compare-carbon-dioxide-generation-evidence-by-source-gas-identity-and-conversion-boundary','画定边界，看 36 毫升记到了哪里','题给总量 36 毫升。拖动滞留量，点边框切换统计范围。蓝点是同温同压下每毫升的记号，不是装置或粒子。',[R('留在原系统',0,12,4,'毫升'),C('统计',['只看外部','合看两区'])],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+j*166,n=j?36-v:v;
      return tap(1,1-k,barLabel(x,j?'外部记录':'原系统')+bubbleGrid(x-27,51,n,j?blue:teal)+badge(x,119,n+' mL'));})+
      arrow([151,73],[209,73],jade)+boxBand(k?18:184,18,k?324:158,120,true);
    return [g,'36 − '+v+' = '+(36-v)+' 毫升进入外区。当前所选范围共 '+(k?36:36-v)+' 毫升。'+(k?'跨两区的箭头属框内转移。':'转移出去的物质不再计入原系统。'),'原题 36−4＝32 毫升。只见气泡或总量不能确定气体身份。另查碳来源、同时间段的输出和有效对照下的气体特征记录。'];
  });
  drawLab('chemistry.distinguish-an-experimental-result-from-a-claim-outside-the-tested-range','第四次偏离，能直接删掉吗','逐次拖动读出四份同条件原始数据，点折线图切换时间标签是否齐全。横轴是记录次序，不表示等时间隔。',[R('已读记录',1,4,4),C('时间',['有标签','第 4 项缺失'])],(v,k)=>{
    const nums=[11,12,11,18],P=nums.map((n,j)=>[59+78*j,116-n*4]),avg=fmt(sum(nums.slice(0,v))/v);
    const g=chartBG()+tap(1,1-k,l(47,116,309,116,ink,1.4)+l(47,29,47,116)+l(48,116-4*avg,309,116-4*avg,jade,2,'4 4')+
      (v>1?wire(P.slice(0,v),blue,2.7):'')+r(v,i=>d(...P[i],6,k&&i===3?coral:blue,paper,1)+txt(P[i][0],P[i][1]-10,nums[i],41,ink,14))+
      badge(127,32,'已读均值 '+avg,deep,123)+txt(239,107,k?'末次时间待核':'时间可核',135,ink,13))+
      xdrag(P[v-1][0],128,78);
    return [g,'读到第 '+v+' 次，均值 '+avg+'。'+(v<4?'还要继续读后面的记录。':k?'末次为 18，时间标签缺失，保留原值并回查记录。':'第四次 18 偏离前三次。没有明确错误证据，先保留再复核。'),'异常值不能任意删去。重复仅涉及给定条件，不能扩大到其他批次、时间或所有温度。两次出现、一次未见要按三次报告。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-4','移动时针，让两个位置同一时刻对照','左图固定第 1 分钟。拖动另一位置的记录时针，点起点图例切换初始颜色。图中颜色只表示独立示例记录。',[R('乙的经过时间',1,5,5,'分钟'),C('起始颜色',['相同','不同'])],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+j*166,n=j?v:1,a=j&&k?pink:paper;
      return tap(1,1-k,barLabel(x,charName(j)+'位置 · '+n+' 分钟')+
        sampleSwatch(x-38,68,a,'起点')+arrow([x-10,68],[x+10,68])+
        sampleSwatch(x+38,68,(j&&k?['#bf7997','#be74a0','#b76495','#b25485','#a44275']:['#b6c7e6','#a7b1e4','#7889c3','#6177b3','#4768ad'])[n-1],'记录'));})+
      l(208,125,318,125,smoke,3)+xdrag(208+27.5*(v-1),125,27.5);
    return [g,(v===1?'已对齐第 1 分钟。':'甲乙相差 '+(v-1)+' 分钟，先对齐时刻。')+(k?'起始颜色也不同，不能只归因于位置。':'起始颜色相同，继续检查其他条件。'),'初始颜色和经过时间要可比。甲观察一分钟、乙观察五分钟时，还缺同一时刻记录。'];
  });
  drawLab('chemistry.keep-viewing-colour-changes-separate-from-sample-changes-in-image-records','蓝光下，白色参照卡也变蓝了吗','点后照切换光线。拖动时间标记，核对另一组浅黄到深黄的连续记录。画面里小方块是白色参照。',[R('经过时间',8,12,12,'秒'),C('照片',['灰片蓝光','灰片白光','黄色序列'])],(v,k)=>{
    const yellow=k===2,before=yellow?'#f4dc87':grey,after=yellow?v===8?before:'#c69024':k?grey:blue;
    const g=barLabel(96,'前照 · 白光')+barLabel(263,!k?'后照 · 蓝光':'后照 · 白光')+
      photo(96,'样片与参照',before)+tap(1,(k+1)%3,yellow&&v>8&&v<12?tile(202,49,125,63,'没有记录',ice):
        photo(263,yellow?v+' 秒':'样片与参照',after,k?gold:blue,k?paper:pool));
    return [g,yellow?(v===8?'8 秒还没有可辨变化。':v===12?'12 秒已可见变化。':'这段无图，不能补写发生的精确时刻。'):(k?'两张白光照片中均为灰色。':'白色参照也偏蓝，先核对光线与拍摄设置。'),'蓝光后照不能证明样片生成蓝色新物质。另一时间表只支持 8 秒以后、12 秒以内出现可辨变化。'];
  });
  const samplePlate=(x,y,hue=grey,mark=false)=>at(x,y,polygon([[-46,-8],[-14,-21],[46,-10],[12,8]],hue,deep,1.4)+
    polygon([[-46,-8],[12,8],[12,18],[-46,3]],muted,deep,1.4)+polygon([[12,8],[46,-10],[46,2],[12,18]],grey,deep,1.4)+
    (mark?granules(-22,-11,47,11,22,clay):l(-26,-9,1,-14,paper,2.4)));
  drawLab('chemistry.separate-oxygen-supporting-oxidation-from-being-a-fuel','氧气被消耗，也能把它叫作燃料吗','切换两张已完成的氧化档案。点左栏看反应物，点右栏看变化证据。示意图不表示用量和实验条件。',[C('档案',['木炭氧化','铁锈资料']),C('追踪',['物质角色','现象与产物'])],(v,k)=>{
    const g=obsPair(k,v,['反应物档案','变化证据'],(j,x)=>j?v?samplePlate(x,76,grey,true)+badge(x,119,'新含铁化合物',clay,125):
      bulb(x,74,19)+badge(x,119,'明显发光放热',deep,127):
      (v?samplePlate(x-14,78):tablet(x-30,78,ink))+atom(x+26,73,'O',12)+atom(x+49,73,'O',12)+badge(x,119,v?'铁、氧等':'木炭与氧气',jade,131),true);
    return [g,v?(k?'检出新的含铁化合物，即使没有明显发光也支持发生化学变化。':'潮湿空气中铁锈档案涉及氧和水，不把它当作只有一种反应物。'):(k?'题给相同燃料等条件的对照支持氧气助燃。':'木炭是燃料，氧气助燃，二者都可能被消耗。'),'铁锈形成属于缓慢氧化。氧气参与反应不等于它是燃料。单凭未观察到燃烧也不能反推没有氧气。'];
  });
  drawLab('chemistry.verify-collected-oxygen-by-a-reference-observation-and-a-sampling-control','中间有读数，能替出口作证吗','点三个位置或上下拖动探查标记，切换证据范围。右页指实际记录的位置，空格不当作零。',[R('从上到下',1,3,2,'点'),C('记录',['只有中部','三处检出','参照失效'])],(v,k)=>{
    const names=['出口附近','容器中部','容器下部'],g=halves(sky,mint)+sampleJar(91,132,1.43)+r(3,j=>tap(0,j+1,
      d(91,43+j*36,10,j===v-1?gold:snow,blue,1.6)+l(104,43+36*j,150,43+36*j,j===v-1?deep:muted,1.3)))+
      vdrag(150,43+36*(v-1),36)+barLabel(263,'位置记录')+r(3,j=>tap(0,j+1,tile(192,48+28*j,142,26,names[j]+' · '+(k===2?'待核':k||j===1?'检出':'缺测'),v===j+1?gold:paper)));
    return [g,names[v-1]+'。'+(k===2?'已知样没有应有响应，本轮不能凭阴性结果排除氧。':k?'三个位置均有记录，仍不能据此证明纯度为 100%。':v===2?'这里有一项实测资料。':'此处没有记录，不能借中部数据补齐。'),'时间和取样位置要对应。有效参考下，相似响应只支持类似的助燃表现。四处各两项、已有五项时还缺三项。'];
  });
  drawLab('chemistry.acid-generalization-check','第四份记录会改变结论吗','逐步展开同类材料的四项档案，点条件说明，比较同条件的反例和条件尚待核对的记录。颜色为结论标记。',[R('查看份数',1,4,3),C('第 4 份',['同条件','条件未给'])],(v,k)=>{
    const g=chartBG()+r(4,j=>{const x=63+78*j;return tap(0,j+1,
      b(x-35,27,70,83,j>=v?smoke:j<3?mint:blush)+txt(x,47,charName(j),60,ink,14)+
      d(x,73,14,j>=v?paper:j<3?teal:coral)+txt(x,104,j>=v?'未展开':j<3?'符合':'不符',67,deep,13));})+
      tap(1,1-k,badge(180,126,k?'第四份条件未给':'四份同条件',deep,176));
    return [g,'看到 '+v+' 份，符合的有 '+Math.min(3,v)+' 份。'+(v<4?'未展开的资料不可提前代入。':k?'第四份的条件待查。':'第四份构成反例，不能写成全部符合。'),'单份酸的记录不足以说明多种酸的共性。应查同条件其他材料，保留例外并缩小判断范围。'];
  });
  drawLab('chemistry.beijing9-lower-colour-salt','晶体的白色能确认食盐吗','点两组晶体，拖开身份标签。右侧的胆矾是什么颜色？仅比较题给样品，晶形是示意。',[R('标签展开',0,100,80,'%'),C('对照',['白色晶体','胆矾'],1)],(v,k)=>{
    const g=obsPair(k,v,['白色','蓝色'],(j,x)=>dish(x,88)+r(3,i=>crystal(x-20+i*22,73+i%2*9,j?river:paper,1.09))+
      txt(x,122,j?'胆矾 · 盐':'身份未给',125,deep,14)+b(x-66+v*1.32,107,(100-v)*1.32,21,smoke),true);
    return [g,k?'胆矾是蓝色的盐。这一例即可反驳“所有盐都白色”。':'白色只是外观，不能据此写成食盐。还要查组成或身份记录。','查清样品类别再用外观检验全称判断。一个有依据的反例足以否定“所有”。'];
  });
  drawLab('chemistry.beijing9-lower-exception','塑料样品还有别的性能记录吗','点展柜里的两份资料，切换导电或降解记录。图示条纹表示标签，资料空白不推定性能。',[C('样品',['导电塑料','可降解袋']),C('查看',['导电','降解'])],(v,k)=>{
    const g=obsPair(v,k,['塑料片','袋样品'],(j,x)=>(j?p('M222 64H239Q260 44 281 64H299L305 100H221Z',lime,jade,2)+leafBlade(x,94,.79,24):
      samplePlate(x,78,blue)+wire([[66,80],[83,72],[107,80],[129,71]],gold,3))+
      badge(x,120,j!==k?'资料未给':j?'标为可降解':'标为可导电',j!==k?muted:jade,118));
    return [g,v!==k?'该样品没有给出此项记录。':k?'这种袋的记录只适用于对应材料和条件。':'已知一份塑料可导电，“所有塑料都绝缘”便不成立。','导电塑料构成一个反例。可降解材料资料须注明适用条件，不能推广到一切塑料。'];
  });
  drawLab('chemistry.beijing9-lower-generalize','两种酸怎样保留共同项和空白项','点两份资料查看氢离子。切到外观页，看看一条颜色记录能否补齐另一栏。示意表只区分有无资料。',[C('栏目',['离子','颜色']),C('档案',['甲','乙'],1)],(v,k)=>{
    const g=obsPair(k,v,['甲 · 酸的资料','乙 · 酸的资料'],(j,x)=>v?tile(x-56,64,112,37,j?'颜色未记':'颜色有记录',j?ice:sun):
      ionSample(x,['H⁺'], 'H⁺','共同列出'),true);
    return [g,v?(k?'乙没有颜色记录，不能从甲直接补入。':'甲一张颜色卡不足以代表所有酸。'):'所选资料与另一份都列出 H⁺，它可记入共同粒子特征。','共同项来自两份记录。缺项表示资料不全，既不表示相同，也不表示相反。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-13','十二件透明样品中还有哪些不是玻璃','展柜总数固定。拖动玻璃件数，点图核对材料标签。底层格纹透过两种材料都可看见，色边仅为图例。',[R('玻璃件数',0,12,9),C('显示',['材料边框','只看透明'])],(v,k)=>{
    const g=chartBG()+r(12,j=>{const x=49+(j%6)*52,y=45+45*Math.floor(j/6);
      return tap(1,1-k,r(3,i=>l(x-15+15*i,y-15,x-15+15*i,y+15,muted,1)+l(x-15,y-15+15*i,x+15,y-15+15*i,muted,1))+
        b(x-20,y-17,40,34,'#bde3ee66',3,k?grey:j<v?blue:ochre,2.3)+l(x-12,y+7,x+6,y-12,paper,2));})+
      txt(180,129,k?'材料身份隐藏':'蓝边玻璃 '+v+' · 棕边塑料 '+(12-v),240,deep,14);
    return [g,k?'只见透明，无法从透明性判断材料种类。':'12 − '+v+' = '+(12-v)+' 件透明塑料。'+(v<12?'都是反例。':'本柜没有反例，也不能据此证明所有透明材料都是玻璃。'),'原展柜 12 件中玻璃 9 件，另有 3 件透明塑料，可以反驳“只有玻璃透明”。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-182','硬度和金属外观分开比较','拖开第二份资料。点图切换两种钢材和两件金属标本。凹痕只示意硬度有别，不表示实测数值。',[R('资料展开',0,100,85,'%'),C('资料',['钢材硬度','金属颜色'])],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+166*j;return tap(1,1-k,barLabel(x,k?j?'铜':'甲金属':'钢材'+charName(j))+
      samplePlate(x,77,k&&j?'#bd6848':grey)+(k?'':oval(x,73,j?4:12,j?2:6,ink))+badge(x,119,k?j?'紫红色':'银白色':j?'较小凹痕':'较大凹痕',deep,118));})+
      b(188+1.5*v,21,(100-v)*1.5,112,smoke)+xdrag(198+1.32*v,99,1.32);
    return [g,v<64?'还缺第二份资料，向右展开。':k?'铜的紫红色构成反例，金属并非全是银白色。':'题给两种钢材硬度不同。不能据此概括所有钢材的其他性能。','硬度对比只限两种钢。要检验颜色的全称命题，需查颜色方面的记录。'];
  });
  drawLab('chemistry.repair-an-all-metals-claim-with-one-documented-counterexample','光泽相同，所有结果都相同吗','点资料页，切换色泽、光泽与耐擦记录。拖动对照标记，逐一查看甲乙。痕迹仅表示耐擦结果不同。',[C('记录',['色泽','光泽','耐擦']),R('追踪',1,2,1)],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+166*j;return tap(1,j+1,barLabel(x,'标本'+charName(j))+
      samplePlate(x,75,j&&!v?'#a45540':grey)+(v===2?r(j?4:1,i=>l(x-25+i*13,69,x-13+i*13,77,ink,2)):'')+
      badge(x,120,v===2?'结果'+charName(j):v?'同有光泽':j?'红棕色':'银白色',j+1===k?jade:muted,112));})+
      xdrag(161+38*(k-1),77,38,'',1);
    return [g,'当前追踪 '+charName(k-1)+'。'+['乙为红棕色，反驳所有金属标本都是银白色。','甲乙的光泽记录相同，可保留这项共同点。','两次耐擦结果不同，足以否定全部结果相同。'][v],'反驳全称命题只需一个有效反例，也要保留确实得到了支持的共同项。'];
  });
  const meter=(x,y,w,value,max,txtLabel,c=jade,idx=0,min=0)=>{
    const unit=w/(max-min),fill=(value-min)*unit;
    return txt(x+w/2,y-17,txtLabel,w+25,deep,13)+gauge(x,y-5,w,10,(value-min)/(max-min),c)+xdrag(x+fill,y,unit,'',idx);
  };
  const sign=(n,u='')=>n===0?'不变':(n>0?'增加 ':'减少 ')+fmt(Math.abs(n))+u;
  const stack=(x,y,w,h,values,cols=[blue,jade,ochre],full=sum(values))=>{
    let X=x;
    return b(x,y,w,h,ice,2,smoke)+values.map((n,j)=>{const width=w*n/(full||1),g=b(X,y,width,h,cols[j],1);X+=width;return g;}).join('');
  };
  const plantWorks=(x,y,h=1)=>at(x,y,b(4,-44,11,43,clay,0)+r(3,i=>b(4,-42+i*10,11,4,paper,0))+
    p('M-22 0V-16L-6-27V-15L8-26V-17L22-26V0Z',blue,deep,1.4)+r(4,j=>b(-17+9*j,-12,6,6,gold,0)),h);
  const block=(x,y,q=0,h=1)=>at(x,y,b(-25,-24,50,47,clay,4,oak,1.3)+b(-23,-22,46,43,warm,2)+
    l(-20,-17,20,17,clay,3)+l(-20,17,20,-17,clay,3)+(q?badge(0,0,q,deep,45):''),h);
  const thermometer=(x,y,val,base=15,top=35,h=76,idx=0)=>{
    const u=h/(top-base),Y=y-(val-base)*u;
    return b(x-7,y-h-8,14,h+13,paper,6,blue,1.5)+b(x-3,Y,6,y-Y+4,coral,2)+d(x,y+3,9,coral,ink,1.2)+
      r(5,j=>l(x+9,y-h*j/4,x+16,y-h*j/4,muted,1.5)+txt(x+30,y+4-h*j/4,fmt(base+(top-base)*j/4),28,ink,12))+
      (idx<0?'':l(x-22,Y,x-6,Y,ochre,2)+vdrag(x-27,Y,-u,'',idx));
  };
  drawLab('chemistry.beijing-nine-upper-bj-cement','原料没变，节能能减少多少排放','拖动用能排放条。点两条路线看原料转化与能源消耗分别记入哪一栏。题设两项边界相同。',[R('用能排放',0,12,6,'吨'),C('追踪',['原料转化','生产用能'])],(v,k)=>{
    const g=chartBG()+tap(1,0,tablet(53,52,warm)+arrow([78,51],[117,51])+badge(168,51,'原料 28 吨',k?muted:deep,98))+
      tap(1,1,plantWorks(54,126,.88)+arrow([78,103],[101,103])+meter(117,114,90,v,12,'用能 '+v+' 吨',teal))+
      b(233,28,91,98,paper)+txt(278,51,'合计排放',85,ink,14)+stack(241,64,75,14,[28,v],undefined,40)+txt(278,107,(28+v)+' 吨',86,deep,19);
    return [g,'28 ＋ '+v+' ＝ '+(28+v)+' 吨。'+(k?'用能项比原记录少 '+(12-v)+' 吨。':'原料中碳酸钙转化产生的 CO₂ 属于过程排放，本例保持不变。'),'原排放 28＋12＝40 吨。用能项减半为 6 吨，过程排放仍为 28 吨，总计 34 吨。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-evidence','温度计读到了什么，哪些是解释','上下拖动第二支温度计，切换事实记录和热量解释。两图温标一致，不给出热量或热源。',[R('终温',15,35,26,'℃'),C('栏目',['读数','推断'])],(v,k)=>{
    const g=b(17,17,198,122,snow)+thermometer(48,121,21,15,35,67,-1)+thermometer(158,121,v,15,35,67)+
      txt(66,31,'起始 21 ℃',95,deep,14)+txt(166,31,'末次 '+v+' ℃',94,deep,14)+
      tap(1,1-k,b(222,17,119,122,mint)+barLabel(281,k?'解释栏':'记录栏',108)+
        txt(281,82,k?'热量方向？':v+' − 21',112,ink,17)+badge(281,116,k?'另查条件':(v-21)+' ℃',deep,98));
    return [g,'终温减初温为 '+(v-21)+' ℃。'+(k?'“过程向周围放出热量”已涉及解释，需要核对体系、条件和对照。':'温度读数及其差值可直接记录。'),'原读数从 21 ℃ 变到 26 ℃，温升为 5 ℃。热量流向属于根据证据作出的解释。'];
  });
  drawLab('chemistry.beijing9-lower-alloy-point','熔点刻度能给出组成吗','拖动对齐线，点两个样品突出各自的熔点。温度刻度只用于读表，不代表操作条件。',[R('温标',160,260,180,'℃'),C('档案',['合金','纯金属'])],(v,k)=>{
    const X=t=>47+2.63*(t-160),g=chartBG()+r(6,i=>l(X(160+20*i),78,X(160+20*i),86,ink)+txt(X(160+20*i),102,160+20*i,44,deep,12))+
      r(2,j=>{const u=j?232:180;return tap(1,j,badge(X(u),42,j?'纯金属 232 ℃':'合金 180 ℃',k===j?deep:muted,123)+l(X(u),54,X(u),78,deep,2)+d(X(u),78,5,jade));})+
      l(47,78,310,78,ink,1.5)+l(X(v),58,X(v),124,ochre,1.6,'4 3')+xdrag(X(v),124,2.63);
    return [g,'当前标记离'+(k?'纯金属':'合金')+'记录差 '+Math.abs(v-(k?232:180))+' ℃。两条记录相差 52 ℃。','232−180＝52 ℃。含两种金属的合金不能因表中只有一个熔点记录就改成纯金属。'];
  });
  drawLab('chemistry.beijing9-lower-same-name','熔点和沸点能放在同一条刻度上吗','移动温标指针，点另一份性质标签。只比较某盐的表列数据，未给的栏目不补读。',[R('温标',0,1500,800,'℃',10),C('栏目',['两项温度','溶液酸碱性'])],(v,k)=>{
    const X=t=>41+t*.18,g=chartBG()+r(2,j=>{const a=j?1413:801;
      return l(X(a),51,X(a),104,j?clay:jade,2)+badge(j?273:147,38,j?'沸点 1413':'熔点 801',j?clay:jade,108);})+
      l(41,77,311,77,ink,2)+l(X(801),77,X(1413),77,gold,6)+r(4,j=>txt(41+90*j,99,j*500,49,ink,12))+
      xdrag(X(v),77,.18)+tap(1,1-k,badge(181,122,k?'中性 · 另栏登记':'差 612 ℃',deep,185));
    return [g,'按标记 '+v+' ℃，位于'+(v<801?'熔点下方。':v<1413?'两个记录之间。':'沸点上方。')+(k?'中性是水溶液的性质，不能填作熔点。':'横轴按摄氏度排列。'),'1413−801＝612 ℃。先看表头的物理量和单位，再对同类数据作差。'];
  });
  const skyLayers=(seaLevel=false)=>b(17,17,326,122,sky)+cloud(69,37,.8)+cloud(286,39,.91)+
    b(17,96,326,43,seaLevel?water:lime,5)+(seaLevel?r(2,j=>swell(37+187*j,115,7)):tree(305,126,.91)+tree(50,127,.92));
  drawLab('chemistry.close-an-atmospheric-carbon-ledger-at-a-declared-boundary','哪笔转移穿过了大气边界','拖动植物到土壤的内部转移，点图改变档案。虚线标大气边界，跨线两项统一按吨碳计算。内部量为独立纸面示例。',[R('内部转移',0,8,5,'吨碳'),C('边界记录',['18 入 12 出','44 吨 CO₂ 入'])],(v,k)=>{
    const n=k?12:18,g=skyLayers()+l(19,88,340,88,deep,1.8,'5 4')+
      tap(1,1-k,barLabel(180,k?'44 吨 CO₂ 含 12 吨碳':'大气 · 吨碳',188)+arrow([55,104],[55,50])+badge(106,67,'入 '+n,jade,82)+
        arrow([300,50],[300,104],blue)+badge(249,67,'出 12',blue,82))+
      l(94,119,255,119,clay,3)+xdrag(94+20*v,119,20)+txt(178,106,'内部 '+v,84,ink,12);
    return [g,'大气碳净变化 '+n+' − 12 ＝ '+(n-12)+' 吨碳。内部转移 '+v+' 吨碳没穿过边界。','原题 18−12＝6，植物到土壤的 5 不计入大气。另表 44 吨 CO₂ 含 12 吨碳，不能直接减 12 吨碳。'];
  });
  drawLab('chemistry.compare-mineral-resource-options-with-stock-flow-and-recovery-records','库存、收集和实际再用的三种记录','拖动本月已再用质量，保持收集 60 千克不变。点对比页，核查哪一地区真正再用较多。',[R('已再用',0,60,36,'千克'),C('台账',['本月','地区对照'])],(v,k)=>{
    const g=chartBG()+tap(1,1-k,k?r(2,j=>{const x=103+153*j;return barLabel(x,charName(j)+'区',121)+
      stack(x-64,56,128,26,j?[48,12]:[40,40],undefined,80)+txt(x,104,j?'收 60 · 用 48':'收 80 · 用 40',138,ink,14);}):
      block(61,70,120,1.12)+txt(61,125,'原库存',77,ink,13)+stack(126,53,176,21,[v,60-v])+
      txt(214,39,'收集 60 kg',167,deep,14)+txt(214,94,'蓝色已再用 '+v+' kg',198,ink,13))+
      (k?txt(180,127,'蓝色为已再用量 · 千克',218,deep,13):xdrag(126+176*v/60,121,176/60));
    return [g,k?'甲收集多 20 千克，乙实际再用多 8 千克。两区记录与滑块的本月示例分开。':'本月再用 '+v+' 千克，收集量中尚余 '+(60-v)+' 千克未记为再用。','原存 120、收集 60、再用 36，第三项才回答再用量。年末储量也不同于当年产量。替代量要按交付合格记录核查。'];
  });
  drawLab('chemistry.distinguish-returning-streams-from-external-inputs-at-a-process-boundary','切换甲室与全厂的边界','拖动返回量。点边框切换整厂和甲室，查看返流是否跨过当前边界。数量为同一时段的虚构份数。',[R('内循环',0,8,4,'份'),C('范围',['甲室','整厂'])],(v,k)=>{
    const g=chartBG()+tap(1,1-k,b(109,29,k?217:88,82,'#e1f7ef66',8,deep,2)+
      txt(59,42,'厂外',77,deep,14)+arrow([40,65],[127,65])+badge(74,85,'新 10',jade,62)+
      levelCard(155,66,'甲室',!k,61)+levelCard(278,66,'乙室',!!k,61)+arrow([190,63],[244,63])+
      wire([[278,81],[278,96],[159,96]],clay,2.8)+arrow([159,96],[159,81],clay)+badge(218,96,'返回 '+v,clay,76))+
      l(113,125,313,125,smoke,3)+xdrag(113+v*25,125,25);
    return [g,k?'全厂新投入 10 份。返回的 '+v+' 份在框内循环。':'甲室共收到 10 ＋ '+v+' ＝ '+(10+v)+' 份，既有外部投入也有内部返回。','甲室共收到 14 份。整厂边界只有 10 份从厂外进入，返回的 4 份不能重复登记为新投入。'];
  });
  drawLab('chemistry.distinguish-water-hardness-from-clarity-and-test-a-treatment-against-the-right-indicator','变清了，硬度也降了吗','拖动后测浑浊度，点一个图层看悬浮物或溶解离子。题设硬度读数不变，符号只说明种类。',[R('后测浑浊度',0,12,3,'单位'),C('观察',['悬浮物','钙镁离子'])],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+166*j,n=j?v:12;return tap(1,1-k,barLabel(x,(j?'后测 ':'原测 ')+n)+
      glassCup(x,108,125,57,glass,.89,k?ion(x-26,81,'Ca²⁺',sun)+ion(x+23,81,'Mg²⁺',sun):
      granules(x-51,66,95,34,4*n,clay))+(!j?txt(x,128,'硬度保持不变',139,deep,13):''));})+
      l(210,125,318,125,smoke,3)+xdrag(210+v*9,125,9);
    return [g,'浑浊度降低 '+fmt((12-v)*100/12)+'%。'+(k?'两张记录中的钙镁离子仍可存在。':'悬浮物改变不等于溶解离子减少。')+'不能将此百分比写成硬度降幅。','(12−3)÷12＝75%。透明水样也可能硬度不同，需同源等体积样品的独立硬度记录。'];
  });
  drawLab('chemistry.explain-carbon-neutrality-with-a-bounded-balance-of-emissions-and-removals','净排放的减号只能写一次','拖动核实移除量，点图改变核算口径。资料 A 同年排放 9，资料 B 为校园排放 180 且边界外另有 20，均按各自题设读。',[R('资料 A 核实移除',0,12,6,'吨'),C('范围',['同年同界','未给移除','另例校园'])],(v,k)=>{
    const a=k===2?180:9,m=k===2?35:v,max=k===2?200:12;
    const g=chartBG()+tap(1,(k+1)%3,txt(63,48,'排放',74,deep,14)+gauge(107,34,162,18,a/max,blue)+txt(300,49,a,54,ink,14)+
      txt(63,82,'移除',74,deep,14)+(k===1?txt(198,82,'没有登记',117,ink,14):gauge(107,68,162,18,m/max,jade)+txt(300,82,m,54,ink,14)))+
      (!k?xdrag(107+m*13.5,79,13.5):'')+badge(180,117,k===1?'净额待核':a+' − '+m+' ＝ '+(a-m),deep,173);
    return [g,k===1?'排放量已知，缺少移除资料，不能宣布净零。':'所选边界净排放 '+(a-m)+' 吨'+(k===2?'，界外 20 吨不扣除。':'二氧化碳当量。'+(a===m?'净额为零。':'净额不为零。')),'9−6＝3，重复登记的同一项移除只能扣一次。校园另例 180−35＝145。比较时先统一时期、活动边界和单位。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-155','分解和呼吸的两股流量都去了哪里','拖动光合吸收量。点动物或地面分解记录，看两路向大气的流量怎样合计。使用独立的示例份数。',[R('光合吸收',0,16,8,'份'),C('突出',['呼吸','分解'])],(v,k)=>{
    const g=skyLayers()+tap(1,0,sheep(71,110,.72)+arrow([76,89],[76,42],k?muted:teal)+badge(77,66,'呼吸 7',k?muted:jade,69))+
      tap(1,1,granules(135,105,36,18,18,clay)+arrow([155,104],[155,42],k?clay:muted)+badge(155,66,'分解 3',k?clay:muted,69))+
      arrow([253,42],[253,96],blue)+badge(253,66,'吸收 '+v,deep,81)+l(199,119,299,119,ink,2)+xdrag(199+v*6.25,119,6.25)+
      barLabel(176,'大气 CO₂',132);
    return [g,(k?'分解 3 份':'动物呼吸 7 份')+'是流入的一部分。大气净变化为 7 ＋ 3 − '+v+' ＝ '+(10-v)+' 份。','呼吸和分解的两路均应计入。题给 7＋3−8＝2，大气净增 2 份。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-156','从海洋一侧看双向碳流','拖动返回量，点图更换观察区域。同一条箭头从海洋和大气看，收入与支出正好相反。',[R('海洋返回',60,100,83,'单位'),C('观察区域',['海洋','大气'])],(v,k)=>{
    const g=skyLayers(true)+tap(1,1-k,b(18,k?18:95,324,k?76:43,'none',5,teal,2.1)+barLabel(176,'大气',109)+
      arrow([77,47],[77,116],jade)+badge(109,69,'吸收 90',jade,88)+arrow([286,116],[286,47],blue)+badge(245,69,'返回 '+v,deep,94))+
      l(107,116,255,116,paper,4)+xdrag(107+(v-60)*3.7,116,3.7);
    return [g,'只计这两条边界流，'+(k?'大气':'海洋')+'碳量'+sign(k?v-90:90-v,' 单位')+'。','大气指向海洋的箭头是海洋的吸收。吸收 90、返回 83，净吸收 7 单位。'];
  });
  const tin=(x,y,c=grey,h=1)=>at(x,y,b(-15,-16,30,32,c,3,ink,1)+oval(0,-16,15,4,smoke,ink,1.2)+oval(0,-16,5,2,ink)+
    l(-10,-11,-10,12,paper,2)+oval(0,16,15,3,c,ink,1.1),h);
  drawLab('chemistry.hujiao-nine-upper-folio-192','铝件占几成，先问按件还是按质量','拖动按件数的记录，切换独立的称重报告。蓝色为铝件。数量图与质量图是两道独立资料题。',[R('铝罐数',0,50,30,'件'),C('口径',['按件数','按质量'])],(v,k)=>{
    const a=k?8:v,u=k?12:20,unit=k?' kg':' 件';
    const g=chartBG()+tap(1,1-k,tin(70,56,blue,1.16)+tin(276,56,grey,1.16)+fieldNote(174,42,'铝 '+a+unit,'铁 '+u+unit))+
      stack(43,93,272,12,[a,u],[blue,grey])+(k?txt(180,127,'总质量 20 千克',218,ink,13):l(52,125,308,125,smoke,3)+xdrag(52+v*5.12,125,5.12));
    return [g,'铝件占比 '+a+' ÷ '+(a+u)+' × 100% ≈ '+fmt(a*100/(a+u))+'%。这里总数的单位是'+(k?'千克。':'件。'),'按件数 30÷50＝60%。按质量 8÷20＝40%。不能把件数和千克拼成同一个分母。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-43','光合作用产氧与同期呼吸','拖动同期呼吸耗氧量。点箭头切换毛产生量与净增加量。只处理图上两路，模型中的值不是实地测量。',[R('消耗',0,20,5,'份'),C('读数',['总产生','净变化'],1)],(v,k)=>{
    const g=halves(mint,sky)+smallStem(92,128,1.05)+bulb(45,47,15)+
      tap(1,0,arrow([108,79],[214,49],teal)+badge(264,47,'光合 ＋18',!k?jade:blue,112))+
      tap(1,1,arrow([215,86],[122,88],clay)+badge(264,85,'呼吸 −'+v,k?clay:blue,112))+
      l(186,122,311,122,smoke,3)+xdrag(186+v*6.25,122,6.25);
    return [g,k?'环境中氧气净变化 18 − '+v+' ＝ '+(18-v)+' 份。':'图中光合作用总共产生 18 份氧气。同期呼吸消耗要在求净额时再扣。','植物光合作用能释放氧气，白天也有呼吸。18−5＝13 份。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-57','到达同一终点，哪组少用时间','拖动时钟，观察两条纸面记录到达终点的先后。轨道只显示用时比例，不代表反应物量随时间线性变化。',[R('时钟',0,70,48,'秒'),C('条件',['仅材料不同','温度也不同'])],(v,k)=>{
    const X=n=>57+n*3.77,g=chartBG()+r(2,j=>{const n=j?65:40,y=55+j*47;
      return tap(1,1-k,badge(66,y-20,charName(j)+' '+n+' 秒',deep,73)+l(57,y,X(n),y,smoke,6)+l(57,y,X(Math.min(v,n)),y,j?blue:teal,6)+
        d(X(n),y,7,v>=n?gold:paper,ink,1.4)+txt(234,y-15,v>=n?'已到终点':'未到终点',94,deep,13));})+
      l(X(v),41,X(v),125,clay,1.4,'4 3')+xdrag(X(v),126,3.77)+badge(147,30,k?'两项变动':'单项变动',k?clay:jade,88);
    return [g,'第 '+v+' 秒，'+(v<40?'两组都未到。':v<65?'只有甲到达。':'两组都到达。')+(k?'温度也变了，用时差不能全归因于材料。':'继续确认其他可比条件。'),'相同终点下 65−40＝25 秒，甲少用 25 秒。判断原因还要看变量是否同时改变。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-65','硬度读数和观察时刻同时对齐','拖动乙读数，点时钟查看等体积样品是否同一时刻观察。单位相同，轴从零起。',[R('乙读数',50,150,85,'',5),C('时刻',['相同','不同'])],(v,k)=>{
    const g=chartBG()+bars([120,v],['甲','乙'],{max:150,hi:176,values:false}).g+
      tap(1,1-k,fieldNote(271,37,'甲 120','乙 '+v)+badge(271,116,k?'时刻未齐':'同一时刻',k?clay:jade,112))+
      l(144,113-v*.52,189,113-v*.52,clay,1.6,'4 3')+vdrag(188,113-v*.52,-.52);
    return [g,'甲比乙'+(v===120?'没有差别。':(v>120?'低 ':'高 ')+Math.abs(v-120)+' 个单位。')+(k?'先补相同时点的记录。':'时间已对齐，还需保持其他条件相同。'),'原资料 120−85＝35。读数与条件分开报告，观察时长不同先核对同一时点。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-66','按用途相加，还是按地区合并','切换两份独立用水表，拖动第二张图中的生活用水。条长按各页本身总量分配，两页单位不同。',[R('生活用水',0,80,20,'万吨'),C('账本',['农业与工业','两区合并'],1)],(v,k)=>{
    const g=chartBG()+tap(1,1-k,stack(36,49,288,23,k?[70,90]:[32,18])+txt(96,39,k?'甲区 70':'农业 32',129,ink,14)+
      txt(260,39,k?'乙区 90':'工业 18',136,ink,14))+
      (k?stack(36,96,288,14,[v,160-v],[gold,blue])+txt(229,89,'其他 '+(160-v),122,deep,13)+
        xdrag(36+1.8*v,123,1.8):fieldNote(180,95,'两项合计','50 万立方米'));
    return [g,k?'70 ＋ 90 − '+v+' ＝ '+(160-v)+' 万吨，生活用水只扣一次。':'同区农业 32 加工业 18，合计 50 万立方米。','同区用途相加为 50 万立方米。两区另表按万吨合并，160−20＝140 万吨非生活用水。'];
  });
  const bus=(x,y,h=1,c=blue)=>at(x,y,b(-42,-17,84,35,c,8,deep)+r(5,j=>b(-36+15*j,-11,12,14,sky,2))+
    l(-37,9,38,9,paper,3)+r(2,j=>d(-26+j*52,18,8,ink)+d(-26+j*52,18,3,smoke)),h);
  const jug=(x,y,q,h=1,c=water)=>at(x,y,p('M-8-38V-29Q-23-21-23-16V30H23V-16Q23-21 8-29V-38Z',snow,deep,1.6)+
    b(-21,28-q*44,42,44*q,c,1)+b(-11,-42,22,6,deep)+l(-17,-16,-17,25,paper,2.5),h);
  const pita=(x,y,h=1)=>at(x,y,oval(0,0,16,10,warm,clay,1.2)+r(3,j=>l(-9+7*j,-5,-5+7*j,3,clay,1.5)),h);
  const unitCard=(name,sub,value,label,footer='')=>b(210,17,132,122,mint)+barLabel(276,name,117)+
    txt(276,60,sub,119,deep,14)+txt(276,88,value,121,ink,22)+badge(276,117,footer||label,deep,118);
  drawLab('chemistry.beijing-nine-upper-bj-footprint','四分之一千克食物的碳足迹','拖动食物质量。每个面包图标代表 50 克示例食物，甲表只计生产。点右页讨论乙表额外包含的环节。',[R('食物质量',50,1000,250,'克',50),C('范围',['生产','另计运输冷藏'])],(v,k)=>{
    const g=b(17,17,187,122,sun)+r(v/50,i=>pita(42+34*(i%5),35+21*Math.floor(i/5),.86))+
      xdrag(36+148*(v-50)/950,125,148/950)+tap(1,1-k,unitCard(k?'乙表额外环节':'甲表 · 每千克',k?'缺新增数据':'4 kg CO₂e',k?'？':fmt(v*.004),'千克 CO₂e'));
    return [g,'甲表 '+v+' g ＝ '+fmt(v/1000,3)+' kg，乘 4 得 '+fmt(v*.004)+' kg CO₂e。'+(k?'运输和冷藏没有给出排放，不能直接与甲表比。':'只适用于题设统计环节。'),'250 克为 0.25 千克，生产环节示例是 1 千克二氧化碳当量。还要统一质量与所含环节。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-travel','同一班车，每人分到多少','全程排放固定 12 千克 CO₂。拖动人数，点车厢切换整车与人均。每格表示 1 名乘客，只用于平均分摊。',[R('乘客',1,40,40,'人'),C('读数',['全程','人均'],1)],(v,k)=>{
    const g=b(17,17,187,122,sky)+tap(1,1-k,bus(103,44,1.08)+r(40,j=>b(39+14*(j%10),72+10*Math.floor(j/10),10,7,j<v?jade:paper,2)))+
      l(39,126,175,126,smoke,3)+xdrag(39+136*(v-1)/39,126,136/39)+
      unitCard('同一班车',k?'12 ÷ '+v:'整车不变',k?fmt(12/v,3):12,k?'千克/人':'千克');
    return [g,'平均每人约 '+fmt(12/v,3)+' 千克。'+(k?'改变分母会改变人均值。':'题设固定整车记录，不表示车辆实际排放与人数无关。'),'12÷40＝0.3 千克/人。每人每公里与整车全程不能直接比，需统一人数和距离。'];
  });
  drawLab('chemistry.compare-annual-material-output-with-a-matched-production-basis','把相同产量换成一格格田地','同一季 12 公顷对应 18 吨，假定各格产量相同。拖动面积，点材料页看另一来源的年产量能说明什么。',[R('面积',1,24,20,'公顷'),C('视图',['田地','来源对读'])],(v,k)=>{
    const g=b(17,17,190,122,sun)+r(24,j=>tap(0,j+1,b(23+29.5*(j%6),23+27*Math.floor(j/6),27,25,j<v?grass:paper,2)+
      (j<v?smallStem(36+29.5*(j%6),46+27*Math.floor(j/6),.31):'')))+
      tap(1,1-k,k?b(213,17,130,122,ice)+plantWorks(277,94,1.28)+barLabel(277,'合成纤维',118)+badge(277,120,'年产量接近',deep,114):
      unitCard('每格 1 公顷','1.5 吨/公顷',1.5*v,'吨'));
    return [g,'每公顷 18 ÷ 12 ＝ 1.5 吨，'+v+' 公顷对应 '+1.5*v+' 吨。'+(k?'年度两种纤维产出质量接近，无法推出性能相同。':'点田块可以改变总面积。'),'30÷1.5＝20 公顷。这是按题设产量作的比例推算。选材要另查材料性能。'];
  });
  drawLab('chemistry.convert-mineral-label-figures-between-compound-and-element','标签标的是元素还是整个化合物','拖动液量刻度，点瓶子切换两张独立的虚拟标签。示例只做单位换算。百分数仅用于第二张。',[R('体积',100,1000,250,'毫升',50),C('对象',['镁元素','含钙化合物'])],(v,k)=>{
    const a=(k?75:16)*v/1000,m=k?a*.4:a,g=b(17,17,185,122,sky)+tap(1,1-k,jug(78,87,v/1000,1.37)+
      barLabel(100,k?'化合物 75 mg/L':'镁 16 mg/L',147)+stack(133,64,51,21,k?[.4,.6]:[1])+txt(159,55,k?'钙 40%':'镁',67,ink,12))+
      l(119,117,185,117,muted,2)+xdrag(119+66*(v-100)/900,117,66/900)+unitCard(k?'含钙报告':'镁报告',fmt(v/1000,2)+' 升',fmt(m),k?'毫克钙':'毫克镁');
    return [g,'标签对象有 '+fmt(a)+' 毫克。'+(k?'其中钙占 40%，对应 '+fmt(m)+' 毫克。':'对象已经是元素，无需再乘比例。'),'250 mL 按 16 mg/L 算得 4 mg 镁。另例 1 L 标签写 75 mg 化合物，其中钙占 40%，即 30 mg。'];
  });
  drawLab('chemistry.derive-a-total-water-comparison-from-per-person-values-and-population','补齐人口再比较地区总量','甲区 3 千人，人均 40 立方米。拖动乙区人口，人均固定 30 立方米。点图遮住人口，核对还可比较什么。',[R('乙区人口',1,8,5,'千人'),C('人口资料',['可见','缺失'])],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+166*j,n=j?v:3;
      return tap(1,1-k,barLabel(x,charName(j)+' · 人均 '+(j?30:40))+(k?txt(x,84,'人口未给',123,ink,15):
        r(n,i=>person(x-47+31*(i%4),77+33*Math.floor(i/4),j?teal:blue,.62)))+
        badge(x,125,k?'总量待查':(j?3*n:12)+' 万立方米',deep,132));});
    return [g,k?'这份资料仅支持人均比较，没有人数不能列地区总量。':'乙区总量为 '+3*v+' 万立方米，与甲区相比，'+sign(3*v-12,' 万立方米')+'。','3 千人乘 40 得 12 万立方米，5 千人乘 30 得 15 万立方米。乙比甲多 3 万立方米。'];
  });
  drawLab('chemistry.estimate-a-fossil-reserve-duration-only-under-a-fixed-annual-flow','年产量一变，静态年限怎样变','拖动模拟账本的年产量。点右侧查看另两张固定资料。都假定没有新增储量且以后每年产量不变。',[R('模拟年产量',2,20,5,'单位'),C('右侧资料',['煤表','地区记录'])],(v,k)=>{
    const g=halves(sun,ice)+block(54,65,100,.9)+txt(127,50,'存量 100',85,ink,13)+badge(126,81,fmt(100/v)+' 年',deep,80)+
      meter(41,124,113,v,20,'年产量 '+v,clay,0,2)+tap(1,1-k,barLabel(263,k?'同为万吨':'同为亿吨')+
        txt(263,76,k?'720 ÷ 24':'2079 ÷ 41.3',133,ink,17)+badge(263,112,k?'30 年':'约 50 年'));
    return [g,'模拟静态年限 100 ÷ '+v+' ≈ '+fmt(100/v)+' 年。'+(k?'720 ÷ 24 ＝ 30 年。':'2079 ÷ 41.3 约为 50 年。'),'同为存量 100，年产量 5 或 10 对应 20 年或 10 年。估算依赖假设，不能当作确定耗尽日期。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-117','总放热与每克放热的高低相同吗','点标签切换原记录和等量纸面比较。拖动共同质量，按题中每克数据线性折算，图中仅比较记录。',[R('共同质量',1,4,1,'克'),C('口径',['原记录','等质量'],1)],(v,k)=>{
    const a=k?15*v:30,u=k?12*v:36,g=bars([a,u],['甲','乙'],{max:60,hi:177}).g+
      tap(1,1-k,b(185,17,158,122,sun)+barLabel(264,k?'各 '+v+' 克':'甲 2 克、乙 3 克',136)+
        txt(264,65,'甲 30 ÷ 2 = 15',134,deep,14)+txt(264,94,'乙 36 ÷ 3 = 12',134,deep,14)+badge(264,120,'单位/克',clay,96));
    return [g,k?'等质量下，甲比乙多 '+(a-u)+' 单位。':'原记录甲总量比乙少 6 单位，但样品质量不同。','甲每克放热 15 单位，乙每克 12 单位，甲每克多 3 单位。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-159','按全程人次算出行差额','拖动相同人次。点车辆切换两份独立资料，一份按每人次 2 千克计，另一份比较同路程的甲、乙。',[R('人次',1,30,20),C('资料',['单项','同路程'],1)],(v,k)=>{
    const g=chartBG()+tap(1,1-k,bus(73,51,.78)+gauge(123,42,179,17,(k?3:2)*v/90,blue)+
      txt(218,35,(k?'甲 ':'')+(k?3:2)*v+' 千克',142,ink,13)+(k?bus(73,93,.78,teal)+gauge(123,89,179,17,v/90,teal)+txt(218,82,'乙 '+v+' 千克',137,ink,13):''))+
      l(64,127,304,127,smoke,3)+xdrag(64+(v-1)*240/29,127,240/29);
    return [g,k?'每人次相差 3−1＝2 千克。'+v+' 人次改用乙，少 '+v*2+' 千克。':'每人次 2 千克，共 '+v*2+' 千克。','单项 12 人次合计 24 千克。另题 20 次都从甲改乙，少 20×(3−1)＝40 千克。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-77','把处理记录放在同一时间线上','拖动时钟查看按各自平均值折算的累计处理量，点图看原记录。轨道到达该组记录终点后不再外推。',[R('时钟',0,5,3,'分钟'),C('读数',['累计','每分钟'])],(v,k)=>{
    const g=chartBG()+r(2,j=>{const a=j?70:60,n=j?3:5,w=k?a:a*Math.min(n,v);
      return tap(1,1-k,txt(65,48+51*j,charName(j)+' '+w,67,ink,13)+gauge(104,36+51*j,199,18,w/(k?70:300),j?jade:blue)+
        txt(206,70+46*j,j?'原记录 3 分钟 210 mL':'原记录 5 分钟 300 mL',204,deep,12));})+
      xdrag(58+46*v,134,46);
    return [g,'甲每分钟 60 mL，乙每分钟 70 mL。'+(v>3?'乙只有前三分钟的资料。':k?'乙每分钟多 10 mL。':'按相同分钟数折算，乙累计多 '+10*v+' mL。'),'4 分钟处理 240 mL，平均每分钟 60 mL。比较两种模型要用 300÷5 与 210÷3。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-9','每格五万吨，四格有多少','拖动柱顶读格数，再点右图查看两年粮食产量。两页数据相互独立，示例不提供原因判断。',[R('柱高',0,8,4,'格'),C('右图',['两年产量','核查原因'])],(v,k)=>{
    const g=halves(ice,mint)+r(9,i=>l(39,112-10*i,141,112-10*i,muted,1)+(i%2?'':txt(156,116-10*i,5*i,30,ink,12)))+
      b(65,112-v*10,44,10*v,blue,0)+vdrag(51,112-v*10,-10)+txt(95,133,v+' 格',116,deep,13)+
      tap(1,1-k,k?fieldNote(263,58,'化肥产量未变','增产原因待核'):
        r(2,j=>b(215+62*j,112-[50,57][j],39,[50,57][j],jade)+txt(234+62*j,54-7*j,[50,57][j],52,ink,14))+txt(263,131,'粮食 · 万吨',128,deep,13));
    return [g,'左图 '+v+' 格 × 5 万吨 ＝ '+5*v+' 万吨。'+(k?'未能单独确定增产的原因。':'另一表粮食由 50 到 57 万吨。'),'柱高四格表示 20 万吨。两年相差 7 万吨，不能仅凭这个差值解释原因。'];
  });
  drawLab('chemistry.iodine-basis-interval','“以碘计”指哪部分质量','点标签切换给出的范围和另例单值。拖动包装总质量，查看碘元素对应的毫克数。只做虚拟标签单位核读。',[R('包装质量',100,1000,500,'克',100),C('标签',['18 至 33','20 mg/kg'])],(v,k)=>{
    const a=v/1000,g=halves(sun,ice)+tap(1,1-k,p('M43 32H152L160 106Q97 116 35 106Z',paper,clay,1.4)+
      b(42,29,110,7,warm)+txt(98,57,'以碘计',97,deep,14)+badge(98,83,(k?'20':'18 至 33')+' mg/kg',deep,109))+
      xdrag(43+(v-100)*.12,125,.12)+barLabel(263,a+' 千克')+atom(263,71,'I',19)+
      badge(263,117,(k?fmt(20*a):fmt(18*a)+' 至 '+fmt(33*a))+' mg',jade,143);
    return [g,'按标签折算，所示碘元素质量为 '+(k?fmt(20*a):fmt(18*a)+' 至 '+fmt(33*a))+' 毫克。','500 克即半千克，范围为 9 至 16.5 毫克碘。“以碘计”标的是元素质量，不能改成同质量的碘酸钾。'];
  });
  drawLab('chemistry.normalize-dissolved-gas-volume-to-one-water-volume-under-matching-reporting-conditions','每毫升水对应多少已溶气体','拖动液量刻度，按 200 mL 水对应 8 mL 气体的同条件饱和记录折算。点图查看气体体积口径不明时的边界。',[R('水体积',50,300,100,'毫升',10),C('气体口径',['可比','待核'])],(v,k)=>{
    const g=halves(ice,mint)+barLabel(96,v+' mL 水')+glassCup(91,125,88,80,water,v/300)+vdrag(154,125-v*77/300,-77/300)+
      tap(1,1-k,barLabel(263,k?'记录条件待查':'同条件饱和')+txt(263,80,k?'？':fmt(.04*v)+' mL',132,deep,20)+badge(263,119,k?'状态未记':'0.04 mL/mL',deep,135));
    return [g,k?'气体体积没有统一到相同参照状态。即使商相同，也不能确定可比。':'8 ÷ 200 = 0.04，每毫升水对应 0.04 毫升气体。当前折算 '+fmt(.04*v)+' 毫升。','同温、同气体压强、同体积口径和饱和条件下，100 mL 水对应 4 mL。另表 40÷5＝8，27÷3＝9，乙每升多 1 毫克。'];
  });
  const donut=(x,y,values,colors=[blue,teal,gold],s='',h=34)=>{
    let q=-90;
    return d(x,y,h,smoke)+r(values.length,i=>{const v=values[i],to=q+3.6*v,z=!v?'':v>=100?d(x,y,h,colors[i]):arcPath([x,y],h,q,to,colors[i],1,true);q=to;return z;})+
      d(x,y,h*.656,paper)+txt(x,y+4,s,h*1.23,deep,13);
  };
  const tower=(x,y,s=1,a=0)=>at(x,y,polygon([[-5,0],[-1,-41],[1,-41],[5,0]],snow,deep,1)+
    r(3,i=>at(0,-41,p('M0 0Q-5-14 0-28Q6-11 0 0Z',paper,blue,1.4),1,120*i+a))+d(0,-41,4,deep),s);
  const solarPanel=(x,y,h=1)=>at(x,y,b(-6,-28,12,28,muted,1)+b(-23,-4,46,4,ink,2)+
    b(-38,-49,76,35,blue,3,deep,2)+r(3,j=>l(-18+18*j,-49,-18+18*j,-14,sky,1.5))+l(-38,-31,38,-31,sky,1.4),h);
  drawLab('chemistry.beijing-nine-upper-bj-charts','同口径贡献份额相差多少','拖动乙的贡献份额。点图切换横向比较与单独的 60% 标签。扇区只指题给贡献份额。',[R('乙表',0,100,55,'%'),C('材料',['前后对照','单张标签'])],(v,k)=>{
    const g=halves(mint,ice)+r(2,j=>{const x=97+166*j,m=j?v:k?60:48;
      return tap(1,1-k,barLabel(x,j?'乙 · 贡献':k?'单张图 · 贡献':'甲 · 贡献')+donut(x,81,[m],[teal],m+'%')+
        (!j?txt(x,130,'总贡献为分母',142,ink,13):''));})+xdrag(205+v*1.16,127,1.16);
    return [g,k?'左侧 60% 是某表的贡献份额，不是该气体在大气中的体积分数。':'同口径，乙相对甲'+sign(v-48,' 个百分点')+'。','55% 与 48% 的差为 7 个百分点。没有大气组成表不能将这项份额改成体积分数。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-clean','场馆的电来自哪里','拖动光伏发电供给量。场馆本月用电总量 90，风电 30，三项合计保持不变。点发电图查看各自的贡献。单位为万千瓦时。',[R('光伏',0,60,24),C('来源',['风电','光伏','其他'])],(v,k)=>{
    const a=[30,v,60-v],g=chartBG()+tap(1,0,tower(74,96,1.04,16)+badge(74,119,'风 30',k?muted:jade,81))+
      tap(1,1,solarPanel(168,95,.99)+badge(168,119,'光 '+v,k===1?jade:muted,81))+
      tap(1,2,donut(275,77,a.map(x=>100*x/90),[blue,teal,warm],fmt((30+v)*100/90,1)+'%',45)+
        txt(274,133,'风与光合计',127,ink,12))+xdrag(119+v*1.61,31,1.61);
    return [g,['风电','光伏','其他'][k]+'为 '+a[k]+' 万千瓦时。前两项合计 '+(30+v)+'，约占 '+fmt((30+v)*100/90)+'%。','30＋24＝54，54÷90＝60%。比较两座场馆的绝对电量还要知道各自同期总用电量。'];
  });
  drawLab('chemistry.beijing9-lower-label-unit','都写 40%，分母一样吗','拖动标签百分数，再点左瓶、右侧质量图确认两种口径。两张示例各按 100 单位计，色带只表示份额。',[R('标签数值',0,100,40,'%'),C('分母',['总体积','总质量'])],(v,k)=>{
    const g=obsPair(k,v,['体积 · 100 mL','质量 · 100 g'],(j,x)=>
      (j?donut(x,78,[v],[clay],v+'%'):jug(x,82,v/100,.9,saffron))+
      txt(x,130,v+(j?' 克':' 毫升')+' 果汁',131,deep,13),true);
    return [g,v+'% '+(k?'按质量计，分母是混合物总质量。':'按体积计，分母是混合液总体积。')+'缺少额外资料，不能把克直接当毫升。','体积分数 40% 与质量分数 40% 的计量依据不同，不足以说明组成完全相同。'];
  });
  drawLab('chemistry.beijing9-lower-ocean-area','海陆面积和海水成分能混用吗','拖动格数标记或点格子改变虚构星球的海面格数，初始 71 格近似地球。每格代表总面积的 1%。点右图切换问题。',[R('海面格数',0,100,71),C('所求',['陆地份额','海水中盐'])],(v,k)=>{
    const g=b(17,17,160,122,ice)+r(100,j=>tap(0,j+1,b(29+13.7*(j%10),22+11.2*Math.floor(j/10),12,10,j<v?river:warm,1)))+
      tap(1,1-k,b(183,17,160,122,mint)+barLabel(263,k?'成分资料未给':'陆地面积份额')+
        (k?glassCup(263,112,80,55,water)+txt(264,88,'？',46,ink,21):donut(263,86,[v,100-v],[river,warm],(100-v)+'%',43)));
    return [g,'海面 '+v+'%，陆地 '+(100-v)+'%。'+(k?'没有海水和盐的质量，无法由面积推断组成。':'所有格子相加为整个表面。'),'地球表面约 71% 为海洋，陆地约 29%。海水中食盐质量分数另需质量数据。'];
  });
  drawLab('chemistry.check-the-denominators-of-ocean-surface-coverage-and-earth-water-storage','把海水储量和面积分开看','点左右两个圆，核对各自的总量。右图切换海水与全部咸水，观察写在同一张表上的小项。',[C('分母',['地球表面积','地球总水量'],1),C('水量统计',['海水','合并咸水'])],(v,k)=>{
    const g=obsPair(v,k,['表面积','总水量'],(j,x)=>j?donut(x,79,[96.53,.94,2.53],[blue,k?blue:clay,gold],k?'97.47%':'96.53%',35)+
      txt(x,132,k?'含陆地咸水':'海水单列',135,deep,13):donut(x,79,[71,29],[blue,warm],'71%',35)+txt(x,132,'海洋覆盖',134,deep,13));
    return [g,v?'以总水量为分母。'+(k?'海水 96.53% 加陆地咸水 0.94%，合计约 97.47%。':'96.53% 是海水，另有 0.94% 陆地咸水、2.53% 淡水。'):'71% 的分母是地球表面积，不是地球总水量。','同为水储量的份额可以合并。不能把覆盖率从海水份额中减去来代表淡水。'];
  });
  drawLab('chemistry.compare-mineral-content-records-with-unit-and-denominator-aligned','把千份换成百份再比','按地壳总质量统计，拖动乙在一千份中占的份数。点右图查看另一条矿样资料，核对范围有没有改变。',[R('乙的千份数',0,30,8),C('范围',['同一总体','另查矿样'])],(v,k)=>{
    const g=chartBG()+r(2,j=>{const m=j?v:20,y=54+52*j;return gauge(53,y,184,15,m/30,j?teal:blue)+
      txt(142,y-9,j?'乙 '+v+' / 1000':'甲 2 / 100',164,deep,14);})+
      tap(1,1-k,k?at(288,69,tablet(0,0),1.65)+badge(286,115,'含 M',clay,85):
        r(2,j=>badge(286,61+52*j,(j?v/10:2)+'%',deep,81)))+
      xdrag(53+v*184/30,130,184/30);
    return [g,k?'矿样主要成分含 M，不等于矿样中 M 的含量就是地区总体的 1.2%。':'按同一尺度，甲为 2%，乙为 '+fmt(v/10)+'%，'+(v===20?'二者相同。':v>20?'乙较大。':'甲较大。'),'甲折为 2%，乙原表 8/1000 为 0.8%。条带比较的是千份数，满带为 30 份。成分式与地区含量分栏。'];
  });
  drawLab('chemistry.energy-capacity-vs-output','装机相同，发电量都占一半吗','甲乙额定容量各 10 千瓦。甲用 4 小时等效满负荷时间，拖动乙时长。点图切换装机和电量。为简化示例。',[R('乙等效时长',0,8,6,'小时'),C('比较',['装机','发电量'],1)],(v,k)=>{
    const a=k?4:1,m=k?v:1,g=halves(ice,mint)+tap(1,1-k,tower(63,105,1.02,14*v)+solarPanel(131,104,.86)+
      barLabel(97,'各 10 kW')+barLabel(263,k?'乙电量占比':'乙装机占比')+
      donut(263,85,[100*m/(a+m)],[teal],fmt(100*m/(a+m),1)+'%',43))+
      xdrag(43+13.3*v,126,13.3);
    return [g,'甲、乙装机占比各 50%。'+(k?'乙发电量 '+10*v+' 千瓦时，占 '+fmt(100*m/(a+m))+'%。':'分母为两组装机总容量 20 千瓦。'),'某电源占装机总容量 40% 的分母是全部装机容量。实际发电量还取决于运行功率与时间。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-136','占比更高，实际用量也一定更多吗','旧年总量固定 100，所查能源占 30%。拖动今年总量，点今年的柱切换占比。蓝色为所查能源。',[R('今年总量',20,120,60,'单位'),C('今年占比',['25%','40%'],1)],(v,k)=>{
    const a=v*(k?.4:.25),g=chartBG()+r(2,j=>{const m=j?v:100,z=j?a:30,y=52+53*j;
      return tap(1,1-k,txt(183,y-8,(j?'今年':'旧年')+' '+m+' × '+(j?k?40:25:30)+'% ＝ '+fmt(z),237,ink,14)+
        stack(47,y,264,14,[z,m-z],[blue,smoke],120));})+
      xdrag(47+2.2*v,129,2.2);
    return [g,'今年为 '+fmt(a)+' 单位，与旧年相比'+sign(a-30,' 单位')+'。','80 的 25% 为 20。旧年 30 单位，今年 60×40%＝24 单位，占比提高但实际少 6 单位。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-148','百分比低的气体，所含体积能更大吗','拖动样品总体积，点击图层选同条件的体积分数。另列甲、乙给定的两份资料。按相同温压的体积口径读。',[R('样品',100,600,500,'毫升',25),C('份额',['3%','4%','5%'],1)],(v,k)=>{
    const a=(3+k)*v/100,g=halves(ice,mint)+tap(1,(k+1)%3,barLabel(97,'样品 · '+(k+3)+'%')+
      donut(96,82,[k+3],[clay],a+' mL',39))+
      barLabel(263,'另题 · CO₂ 体积')+r(2,j=>gauge(202,64+j*42,122,13,(10+2*j)/12,j?jade:blue)+txt(263,59+42*j,charName(j)+' '+(10+2*j)+' mL',125,deep,13));
    return [g,v+' × '+(k+3)+'% ＝ '+a+' 毫升。右图甲 200×5%＝10，乙 400×3%＝12。','500 毫升的 4% 是 20 毫升。另题中乙份额较低，实际二氧化碳体积比甲多 2 毫升。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-180','正好达到含量下限，算不算满足','拖动下限指针，点四枚样品查看它与下限的差值。题中下限为 10.5%，包含等号。',[R('模拟下限',9,13,10.5,'%',.1),C('样品',['10%','10.5%','11%','12%'],1)],(v,k)=>{
    const a=[10,10.5,11,12],X=n=>55+(n-9)*62,g=chartBG()+r(4,j=>{const x=65+75*j;
      return tap(1,j,tile(x-35,23,70,27,a[j]+'%',k===j?gold:paper)+l(x,50,X(a[j]),86,a[j]>=v?jade:muted,2.2)+
        d(X(a[j]),86,6,a[j]>=v?jade:grey,ink,1));})+gauge(55,95,248,9,1,smoke)+b(X(v),95,62*(13-v),9,teal,1)+
      l(X(v),68,X(v),123,clay,2)+xdrag(X(v),122,62);
    return [g,'四项中有 '+a.filter(t=>t>=v).length+' 项达到当前下限。所选值 '+a[k]+'% '+(a[k]===v?'恰好等于下限，满足。':a[k]>v?'高于下限。':'低于下限。'),'10.5%、11%、12% 均不低于 10.5%，共三项。本例只读单项含量限制。'];
  });
  drawLab('chemistry.read-nitrogen-phosphorus-and-potassium-as-nutrients-not-complete-fertilizer-mass','看清标签按元素还是按等效量','拖动虚构整袋质量，点标签选择报告。只核读元素质量，图中不涉及使用量。',[R('整袋质量',1,20,10,'千克'),C('标签',['实际氮 12%','实际氮 20%','氧化物等效'])],(v,k)=>{
    const p0=[12,20,15][k],g=halves(sun,ice)+tap(1,(k+1)%3,b(52,44,90,77,paper,4,clay,2)+
      b(49,35,96,11,warm,2,clay,1.2)+badge(97,64,k===2?'等效量':'元素 N',jade,75)+txt(97,103,p0+'%',83,deep,23)+
      barLabel(263,'按实际氮计算')+txt(263,76,k===2?'资料不足':fmt(v*p0/100)+' kg',133,ink,19))+
      meter(211,125,104,v,20,v+' kg',blue,0,1);
    return [g,k===2?'标签按氧化物等效量统计，不能当作同百分比的元素氮。':'按实际氮折算，'+v+' × '+p0+'% ＝ '+fmt(v*p0/100)+' 千克。','10 千克的 12% 是 1.2 千克。按实际氮 20% 与 10% 比较，运输 1 千克氮对应的整袋质量分别为 5、10 千克。'];
  });
  const book=(x,y,h=1)=>at(x,y,b(-29,-20,58,40,clay,4)+r(2,j=>at(j?14:-14,-3,b(-13,-19,26,38,paper,2,deep,1)+
    r(4,i=>l(-9,-10+7*i,9,-10+7*i,muted,1.3)))),h);
  const scrollNote=(x,y,tone=teal)=>at(x,y,b(-25,-26,50,52,paper,3,tone,1.5)+r(4,j=>l(-17,-15+7*j,16,-15+7*j,smoke,2))+l(-18,16,3,16,tone,2)+d(15,14,5,tone));
  const arrowTrip=(v,frames,titles,hide=false)=>{
    const pts=[[72,63],[180,63],[288,63]];
    return chartBG()+r(2,j=>arrow([108+108*j,62],[142+108*j,62],hide?grey:jade,hide?'4 4':''))+
      r(3,j=>tap(0,j+1,d(...pts[j],34,v===j+1?sun:snow,v===j+1?ochre:smoke,1.4)+at(...pts[j],frames[j])+
        txt(72+108*j,116,titles[j],103,ink,13)))+xdrag(72+(v-1)*108,131,108);
  };
  drawLab('chemistry.acid-base-review-map','在离子和用途之间补一步解释','点三个节点或拖动指针，切换中间的性质层。两端之间的虚线表示还缺论据。',[R('层次',1,3,2),C('化学性质',['略去','补入'],1)],(v,k)=>{
    const g=arrowTrip(v,[ion(0,0,'OH⁻',mint),k?ion(0,-12,'H⁺',pink)+ion(0,13,'OH⁻',mint):txt(0,8,'？',45,muted,24),scrollNote(0,0)],['微观粒子',k?'相关性质':'空缺','应用资料'],!k);
    return [g,['熟石灰溶液中的 OH⁻ 属于微观粒子层。',k?'可与酸发生反应是相关化学性质，不是用途本身。':'仅给离子名称，仍需查能解释该用途的性质。',k?'用途的解释要借助对应性质，还要看具体条件。':'从粒子直接跳到用途，解释链条不全。'][v-1],'组成和粒子特征可以联系性质，再从相关性质说明为什么有某一用途。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-fossil','发现油田等于资源刚刚形成吗','沿地层拖动时间标记。点档案区加入新勘查记录，区分原有资源和已知储量。时间轴分段示意，不按年数等分。',[R('示意进程',1,3,2),C('勘查',['旧登记','新增发现'])],(v,k)=>{
    const g=b(17,17,185,122,sky)+r(3,j=>b(18,48+25*j,183,25,[sand,oak,clay][j],1))+
      (v===1?tree(112,49,1.23):p('M23 75Q91 59 193 83L193 96Q119 80 23 96Z',ink))+
      (v===3?tablet(65,43,ink):'')+vdrag(176,44+30*(v-1),30)+
      tap(1,1-k,b(211,17,132,122,ice)+barLabel(276,['古代植被','漫长演变','煤的利用'][v-1])+
      drop([276,75],ink,1.89)+badge(276,119,k?'另有油田记录':'旧油田记录',deep,122));
    return [g,['煤的形成可追溯到古代植物遗骸。','自然形成经历漫长变化，在人类利用时间尺度上不能迅速补充。','煤属于不可再生资源。'][v-1]+(k?'新发现更新已知储量估计。':'右图是另一份油田档案。'),'新发现不表示刚刚形成，也不表示资源变为可再生。按形成所需时间与利用时间比较。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-map','数原子和读温度，是两条证据线','拖动左侧模型，把同一批计数片从变化前排到变化后。点温度栏切换只给温升和另有物质身份档案两种情形。',[R('观察进度',0,100,67,'%'),C('资料',['仅温升','另有身份'])],(v,k)=>{
    const u=v/100;
    const g=halves(ice,sun)+barLabel(96,'计数片示意')+r(4,j=>atom(...polar([97,72],20,j*90-135+90*u),j<2?'C':'O',10))+
      txt(97,112,'碳 2 · 氧 2',128,deep,14)+xdrag(42+1.11*v,125,1.11)+tap(1,1-k,
      thermometer(228,121,29,15,35,65,-1)+txt(309,80,'温升',54,clay,13)+barLabel(263,k?'另有新物质证据':'只记温度上升'));
    return [g,'各元素原子数保持不变，计数片不表示真实分子或化学键。'+(k?'另有独立身份记录说明出现新物质。':'温度上升本身不足以断定出现新物质。'),'原子种类与数目不变可用于微观解释质量守恒。温度变化属于另一类记录。'];
  });
  drawLab('chemistry.beijing-nine-upper-evidence-direction','水在证据链的哪一端','拖动指针重读两个不同档案。点图切换从水出发的组成记录和只看见液滴的史料。只画记录关系。',[R('阅读方向',1,2,1),C('档案',['组成分析','液滴史料'])],(v,k)=>{
    const g=chartBG()+tap(1,1-k,k?scrollNote(83,66)+r(3,i=>drop([235+25*i,65+10*(i%2)],river,1.1)):
      drop([84,68],river,2.24)+r(2,j=>d(233+48*j,65,21,j?glass:paper,deep,1.4)+txt(233+48*j,70,charName(j),28)))+
      arrow([132,67],[206,67])+r(2,j=>badge(83+174*j,108,(k?['观察记录','出现液滴']:['原物质 · 水','两种气体'])[j],v===j+1?jade:muted,124))+
      xdrag(83+174*(v-1),131,174);
    return [g,k?(v===1?'史料记录了一次观察。':'“液滴”是外观记录，不等同于“纯水”。'):(v===1?'水是变化前的原物质。':'由已确认的生成物反推原物质的组成。'),'可按生成物分析原物质的组成。由液滴外观推断其身份还缺独立的成分鉴定。'];
  });
  const targetLeafAt=(x,y,on)=>d(x,y,14,'#ffffff12',on?gold:paper,on?3:1.5)+d(x,y,19,'transparent');
  const crossed=(x,y)=>d(x,y,29,paper,rasp,4)+l(x-20,y-20,x+20,y+20,rasp,4);
  drawLab('chemistry.beijing-nine-upper-sign-purpose','图卡说明是在指出位置还是限制行为','点两张示意图卡，再拖开说明文字。只辨认信息类别，图标为课堂插画。',[C('图卡',['限制','位置']),R('说明展开',0,100,100,'%')],(v,k)=>{
    const g=obsPair(v,k,['禁止事项','器材位置'],(j,x)=>(j?pin(x,94,'点',blue)+l(x-35,94,x+35,94,deep,2):
      crossed(x,77)+b(x-16,76,28,5,ink,2)+stroked('M101 69q5-4 1-10',grey,2))+
      txt(x,126,j?'地点说明':'禁止烟火',119,deep,14)+b(x-62+1.24*k,109,(100-k)*1.24,24,smoke))+
      xdrag(130+k,74,1,'',1);
    return [g,(v?'标出器材在哪里，是位置类说明。':'“禁止烟火”是限制行为的信息。')+'摘录时保留文字和用途分类。','位置、禁止、时间和数量回答不同问题。“禁止烟火”不表示器材位置。'];
  });
  drawLab('chemistry.beijing9-lower-catalog','航天器外壳和观察窗按什么分类','点航天器的窗、外壳或陶瓷片，右页放大对应材料。拖动说明牌查元素信息能否直接决定材料类别。',[C('部件',['观察窗','铝合金','陶瓷片']),R('说明栏',1,2,1)],(v,k)=>{
    const g=b(17,17,181,122,night)+specks(29,22,25,166,103)+
      p('M38 104L55 66L104 52Q146 30 172 59L170 103Z',grey,snow,1.5)+
      tap(0,0,oval(108,68,21,18,glass,deep,3)+targetLeafAt(108,68,v===0))+
      tap(0,1,targetLeafAt(63,89,v===1))+tap(0,2,b(126,91,38,24,paper,3,ink)+targetLeafAt(145,103,v===2))+
      b(205,17,137,122,ice)+barLabel(273,['石英玻璃','铝合金','陶瓷片'][v])+
      [b(240,62,66,24,glass,2,deep)+l(248,80,269,66,paper,3),samplePlate(274,78),tablet(270,74,paper)][v]+
      badge(273,118,k===1?(v===1?'金属材料':'非金属材料'):(v?'都可含铝':'另查组成'),deep,120)+
      xdrag(51+(k-1)*62,127,62,'',1);
    return [g,['石英玻璃与铝合金不能按相同材质登记。','铝合金是金属材料。','陶瓷也可含铝元素，不能仅凭含铝把它归入金属。'][v],'核对材料的整体组成和材料类别，不能仅按共有元素分类。'];
  });
  drawLab('chemistry.beijing9-lower-metal-record','铜片的颜色记录能推广到所有样品吗','拖动查看标本数，点资料切换个别观察与当前范围内的归纳。第四片标为铜。',[R('查看标本',1,4,4),C('栏目',['观察','归纳'])],(v,k)=>{
    const g=chartBG()+r(4,j=>{const x=61+79*j;return tap(0,j+1,(j<v?at(x,65,samplePlate(0,0,j===3?'#bd6852':grey),.69):txt(x,64,'？',46,muted,20))+
      txt(x,38,j===3?'铜':charName(j),70,deep,13));})+
      tap(1,1-k,badge(180,113,k?'相似样品 '+Math.min(v,3)+' 件':v===4?'铜 · 紫红色':'银白色记录',deep,162));
    return [g,k?'当前读了 '+v+' 件，前 '+Math.min(v,3)+' 件颜色相似，不能推广到所有金属。':'有颜色记录时先写观察值。'+(v===4?'铜片的记录为紫红色。':'继续展开后面的档案。'),'铜片呈紫红色填颜色栏。四件中三件相似，只支持这三件的观察归纳。'];
  });
  drawLab('chemistry.beijing9-lower-salt-summary','箭头表示原料关系还是类别关系','拖动箭头指针，点右侧切换海水资源与氯化钠两组概念，读出完整关系。',[R('指针',0,100,47,'%'),C('关系',['资源','类别'])],(v,k)=>{
    const g=chartBG()+tap(1,1-k,(k?tokens(71,63,['Na','Cl']):glassCup(72,90,71,56,water))+
      (k?crystal(254,61,blue,1.1)+crystal(285,67,paper,1.2):dish(262,73)+r(3,j=>crystal(240+22*j,62,paper,.8)))+
      r(2,j=>badge(77+189*j,115,(k?['氯化钠','盐类']:['海水','海盐'])[j],deep,109)))+
      arrow([113,65],[209,65])+xdrag(112+.95*v,65,.95)+barLabel(169,k?'属于':'原料来源');
    return [g,k?'氯化钠属于盐类。右侧类别还包括其他成员。':'海水可作获得海盐的原料，箭头连接资源和产品。','“属于”表类别关系。“可作为原料获得”表原料关系，不能把海水写成一种盐。'];
  });
  const paperStack=(x,y,h=1)=>at(x,y,r(6,j=>at(0,12-5*j,b(-25,-12,50,25,paper,2,deep,1.3)+l(-16,-4,16,-4,smoke)+l(-16,4,9,4,smoke))),h);
  const circuitTag=(x,y,h=1)=>at(x,y,b(-27,-23,54,46,jade,4,deep,2)+r(4,i=>wire([[-21+14*i,21],[-21+14*i,10],[-7+i*5,2],[-7+i*5,-21]],gold,2))+
    b(-12,-10,24,20,ink,1)+r(4,i=>d(-20+i*12,-16,2,orange)),h);
  const cable=(x,y,h=1,color=clay)=>at(x,y,r(5,j=>oval(-11+j*5.5,0,18,21,'none',color,3.4))+
    stroked('M18 13Q28 24 47 13',color,3),h);
  const van=(x,y,h=1)=>at(x,y,b(-38,-19,53,34,teal,3,deep)+b(15,-11,22,26,blue,3,ink)+b(18,-8,14,10,sky,3)+
    r(2,j=>d(-23+47*j,16,8,ink)+d(-23+47*j,16,3,smoke)),h);
  const materialCycle=(n,points,dist,tool,scene,labels)=>{
    const P=traverse(points,dist,n);
    return chartBG()+wire(points,smoke,8)+wire(points,paper,2,'4 4')+
      r(points.length,j=>tap(0,dist[j],d(...points[j],26,ice,muted,1.2)+at(...points[j],scene[j])+
      txt(points[j][0],122,labels[j],97,deep,13)))+waypoints(points,dist,at(P[0],P[1]-13,tool)+gripAt(P));
  };
  drawLab('chemistry.beijing9-lower-sort-symbol','旧书和废纸各自走到哪一站','拖动资料图标沿线移动，点终点对齐。旧书转送和废纸作原料是两条不同的去向。',[R('交接进度',0,100,52,'%'),C('记录',['转送旧书','纸张回收'])],(v,k)=>{
    const g=materialCycle(v,[[70,68],[182,78],[290,50]],[0,52,100],k?paperStack(0,0,.68):book(0,0,.72),
      [block(0,0,0,.63),van(0,0,.51),k?plantWorks(0,17,.85):person(0,17,blue,.96)],k?['废纸','交接','造纸厂原料']:['旧书','转交','低年级继续读']);
    return [g,(k?'纸张不再作为原书使用，交造纸厂作材料。':'书本用途不变，交给另一名学生继续读。')+(v===100?'已到达图示终点。':'图标表示查看路径，不代表真实签收。'),'旧书转送是直接再用，废纸交造纸厂作原料才有进入材料回收的记录。'];
  });
  drawLab('chemistry.beijing9-lower-streams','设备含铜，表上应写哪一种身份','点设备和局部特写，拖动签收页核对是否有接收方凭据。局部仅是资料示意。',[C('视图',['完整设备','铜部件']),R('记录页',1,2,1)],(v,k)=>{
    const g=halves(sky,ice)+tap(0,1-v,barLabel(97,v?'铜部件图':'旧电子设备')+
      (v?circuitTag(91,84,1.41):b(39,53,112,61,ink,4)+b(44,57,102,51,snow,4)+circuitTag(96,81,.74)+b(27,111,139,8,grey)))+
      tap(1,3-k,barLabel(263,k===1?'校内登记':'另有签收')+scrollNote(263,77,k===1?muted:teal)+badge(263,122,k===1?'未见接收方':'接收方已签',deep,111))+
      xdrag(157+46*(k-1),48,46,'',1);
    return [g,(v?'含铜只是部件信息。':'整机按电子废弃物登记。')+(k===1?'单有校内登记不能证明已经移交。':'接收方签收记录可用于核查交接。'),'先保留设备身份，不能直接改登为废铜。是否交专业机构要查接收方和签收记录。'];
  });
  drawLab('chemistry.distinguish-a-physical-property-measurement-from-a-chemical-property-test','是性质、一次变化，还是物理记录','点左侧样品和右页栏目。拖动时间标记查看同一份档案中的性质描述和一次现象。无须进行实验。',[C('档案',['密度','导电性','锈蚀'],2),R('记录页',1,2,1)],(v,k)=>{
    const g=halves(ice,mint)+tap(0,(v+1)%3,barLabel(97,['质量与体积','导电记录','铁样'][v])+
      [block(96,81,'m / V',.93),cable(87,84,1.19),samplePlate(96,84,grey,k===2)][v])+
      fieldNote(263,44,[k===1?'密度':'某次读数',k===1?'能导电':'记录有电流',k===1?'容易生锈':'出现锈层'][v],v<2?(k===1?'物理性质':'物理记录'):k===1?'化学性质':'变化记录')+
      l(157,118,306,118,smoke,3)+xdrag(157+149*(k-1),118,149,'',1);
    return [g,v===2?(k===1?'“容易”表述能否发生化学变化的性质。':'一次已出现新物质的锈蚀记录描述变化。'):'这项资料不需要以产生新物质为依据。导电性和密度都属于物理性质。','沸点、磁响应、透光性等属于物理性质。易氧化、耐腐蚀性需联系化学变化，与一次已经发生的变化分别记录。'];
  });
  const beadChain=(x,y,n,col=deep,h=1)=>at(x,y,r(n,i=>{const X=(i-(n-1)/2)*16,Y=4*(i%2);
    return (i?l(X-16,4-Y,X,Y,col,3):'')+ball(X,Y,6,col);}),h);
  drawLab('chemistry.distinguish-fractionation-from-chemical-conversion-in-resource-flows','原来的小组是被分开，还是连成新组','切换两份示意资料，拖动进度追踪小组。符号只画分组或连接关系，不表示真实原子数、键或装置。',[R('展示进度',0,100,86,'%'),C('环节',['分离组分','形成长链'])],(v,k)=>{
    const u=v/100,g=chartBG()+(k?
      r(4,j=>beadChain(180+(j-1.5)*(72-40*u),70,2,jade))+(v===100?r(3,j=>l(140+32*j,74,156+32*j,70,jade,3)):'')+
        (v===100?'':txt(180,103,'同类小组靠近',151,deep,13)):
      r(6,j=>beadChain(98+j%3*82+u*(j<3?-19:19),66+(j<3?-1:1)*(13+u*14),j<3?2:3,j<3?blue:clay,.83)))+
      l(48,124,312,124,smoke,3)+xdrag(48+v*2.64,124,2.64);
    return [g,k?'仅当资料确认小分子连接成长链新分子时，才判定这一段发生化学变化。':'根据沸点差异分开原有组分，组内符号没有改变，属于物理分离。','前段分离和后段生成新物质应分别归类。有长链新分子形成的资料时，不能把整个过程都写成物理分离。'];
  });
  drawLab('chemistry.distinguish-waste-prevention-direct-reuse-and-material-recovery','少用的杯子与已用后回收的杯子','计划 300 只，实际 80 只。拖动已使用后的回收量，核对哪一段能计入源头少用。点条带看两种交接凭据。',[R('使用后回收',0,80,50,'只',5),C('查凭据',['完好架转交','报废架回收'])],(v,k)=>{
    const g=chartBG()+tap(1,1-k,stack(37,50,285,25,[220,v,80-v],[teal,gold,grey])+
      txt(134,39,'源头少用 220',161,ink,14)+txt(284,39,'已用 80',83,ink,14)+
      badge(130,108,k?'回收单位接收单':'接收班级登记用途',deep,176))+
      xdrag(246+v*.95,99,.95)+txt(274,127,'回收 '+v+' 只',98,deep,12);
    return [g,'300−80＝220 只。另有 '+v+' 只已用后回收，不能再计入源头少用。'+(k?'报废架作材料回收。':'完好架转班继续用。'),'源头减废、直接再用、材料回收三类分开记。称量地点相同不能证明最终去向相同。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-1','两杯都清澈，成分也相同吗','点任一杯查看示例成分报告。拖开报告比较元素图例，图中仅给出种类，外观透明不能作定量判断。',[R('展开报告',0,100,92,'%'),C('高亮',['甲','乙'])],(v,k)=>{
    const g=obsPair(k,v,['甲 · 清澈','乙 · 清澈'],(j,x)=>glassCup(x,92,75,42,sky)+
      tokens(x,115,j?['Na','Cl']:['Ca','Cl'])+b(x-52+1.04*v,101,(100-v)*1.04,26,smoke),true);
    return [g,v<65?'先比较外观，两杯都清澈。请展开成分资料。':'示例报告中，'+(k?'乙列出钠和氯。':'甲列出钙和氯。')+'这两份溶解物的元素清单有差别。','查餐具里有哪些元素属于组成问题。区分清水中的成分，溶解物分析表比外观更直接。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-14','铜与黄铜做导线，还缺什么资料','点两种材料，切到性能页。拖动长度图例对齐两张导线记录。横截面和温度视为同一条件，无实测电导值。',[C('栏目',['组成','导电比较']),R('乙线图长',1,4,3,'格')],(v,k)=>{
    const g=halves(ice,sun)+r(2,j=>{const x=96+166*j;return tap(0,1-v,barLabel(x,j?'乙 · 黄铜':'甲 · 纯铜')+
      (v?l(x-54,75,x-54+27*(j?k:2),75,j?ochre:clay,8)+r(5,i=>l(x-54+27*i,84,x-54+27*i,93,deep,1.6)):
       tokens(x,71,j?['Cu','Zn']:['Cu'],null,15))+
      (!j||!v?txt(x,!j?116:104,v?'甲长 2 格':j?'主要含铜和锌':'只含铜元素',129,deep,13):''));})+
      l(236,125,317,125,smoke,3)+xdrag(209+27*k,125,27,'',1);
    return [g,v?(k===2?'长度已对齐，还要查同温同截面下的导电性能记录。':'长度不一致，不能只归因于材料不同。'):'两份组成不同。含哪些元素回答组成，导电性能才是导线选材依据之一。','能否导电属于物理性质。要用同温、等长、等截面的性能资料，不靠组成清单推断具体导电表现。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-152','沿报告从气体身份读到用途','点档案图，拖动指针把同一对象的名称、密度和应用分开。圆球是 CO₂ 分子的组成示意。',[R('报告栏目',1,3,2),C('显示',['提问','资料'],1)],(v,k)=>{
    const g=arrowTrip(v,[cGlyph(0,0,true,.76),block(0,0,'m / V',.79),smallStem(0,25,.81)],
      k?['二氧化碳','密度','光合作用原料']:['是什么','有什么性质','有什么用途']);
    return [g,['二氧化碳是气体名称，记录到身份栏。','密度是物理性质，读量值时还要核对温度、压强和单位。','作为光合作用原料，说明物质的用途。'][v-1],'气体的密度值不属于用途，植物利用二氧化碳进行光合作用则对应用途。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-167','把九十吨铜料按来源拆开','拖动原生铜料份额，点来源切换新采矿物与回收物的示意图。铜账总量按 90 吨固定。',[R('原生铜料',0,90,54,'吨'),C('来源',['矿物来源','再生来源'],1)],(v,k)=>{
    const g=chartBG()+tap(1,1-k,(k?cable(70,63,.86):tablet(69,62,clay))+arrow([121,65],[208,65])+plantWorks(265,87,1.1))+
      stack(49,98,262,14,[v,90-v],[clay,teal])+xdrag(49+262*v/90,126,262/90)+barLabel(165,k?'再生 '+(90-v)+' 吨':'原生 '+v+' 吨');
    return [g,'铜料 90 − '+v+' ＝ '+(90-v)+' 吨再生料。'+(k?'回收旧金属可提供再生原料。':'新采矿物与回收物属于不同来源。'),'原生铜 54 吨，其余 36 吨为再生铜。另例中的旧铝罐是再生铝来源。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-175','看得见的外观与另外三项性能','点资料索引，拖动金属带局部观察线。外观层只表示示意颜色，其他性能各查相应的记录。',[C('项目',['颜色','导电导热','拉丝','易氧化']),R('查看位置',0,100,62,'%')],(v,k)=>{
    const g=halves(ice,mint)+barLabel(96,'金属带原貌')+b(37,69,119,28,grey,2,deep)+l(39,74,153,74,paper,3)+
      l(41+k*1.12,59,41+k*1.12,103,deep,1.7)+xdrag(41+k*1.12,120,1.12,'',1)+barLabel(263,['银白色','传热或导电','可拉丝','氧化倾向'][v])+
      [samplePlate(262,74),cable(257,75,.92,blue),l(209,80,314,80,muted,3),samplePlate(264,72,grey,true)][v]+badge(263,120,v===3?'化学性质':'物理性质');
    return [g,['镁带的银白色是物理性质。','导热、导电不要求生成新物质。','可拉丝反映延展性。','易氧化描述发生化学变化的倾向，不能仅凭颜色判断。'][v],'导热、导电、易氧化、可拉丝四项中，只有易氧化属化学性质。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-188','修好继续使用的盒子还算材料回收吗','每格一个金属盒，拖动继续使用的件数或点击方格改变分界。剩余报废盒都作为材料回收。点右图读去向。',[R('修好再用',0,100,36,'件'),C('查看',['继续使用','材料回收'],1)],(v,k)=>{
    const g=b(17,17,161,122,ice)+r(100,j=>tap(0,j+1,b(28+14*(j%10),21+11.5*Math.floor(j/10),12,10,j<v?teal:grey,1)))+
      tap(1,1-k,b(186,17,157,122,mint)+barLabel(264,k?'灰色 · 材料回收':'绿色 · 继续使用')+
        (k?plantWorks(264,99,.97):tin(264,77,teal,1.19))+badge(264,120,(k?100-v:v)+' 件'));
    return [g,'本例中 '+v+' 件修好继续用，其余 100 − '+v+' = '+(100-v)+' 件作为材料回收。','原来 36 件继续使用，另有 64 件进入材料回收。废铝型材也能成为再生铝的原料。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-19','灰色、导电和易氧化要分哪几栏','沿三格图追踪物理记录与化学变化的证据。点另例查看碳酸氢铵“易分解”资料。示意不表示反应条件。',[R('项目',1,3,3),C('资料',['金属样品','另例'])],(v,k)=>{
    const g=arrowTrip(v,[at(0,0,samplePlate(0,0),.56),cable(-4,0,.67),k?scrollNote(0,0):at(0,0,samplePlate(0,0,grey,true),.55)],
      ['灰色','可导电',k?'另例 · 易分解':'易氧化'],true);
    return [g,['颜色观察不要求有新物质。','导电性属于物理性质。',k?'碳酸氢铵易分解描述发生化学变化的倾向。':'易氧化要通过发生化学变化体现。'][v-1],'灰色和导电属物理性质，两者都不能替代易氧化的化学性质记录。本图三格是并列项目。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-194','从矿区到构件再到废钢回收','沿路线拖动标记，点每一站查看对应措施。切换地表资料，观察矿区恢复与材料返回生产的差异。',[R('查看位置',0,100,45,'%'),C('矿区图',['原记录','复绿记录'],1)],(v,k)=>{
    const g=materialCycle(v,[[72,70],[179,55],[290,77]],[0,45,100],tablet(0,0,grey),
      [k?tree(0,17,.82):tablet(0,0,clay),at(0,0,samplePlate(0,0,grey),.48),plantWorks(0,17,.85)],
      ['矿区','钢构件','废钢回收']);
    return [g,v<24?(k?'复绿记录对应矿区生态恢复。':'矿区是资源开采环节。'):v<73?'延长构件寿命的措施对应使用期防护。':'废钢返回材料利用环节，核查回收记录。','使用期防护、矿区生态恢复与废钢资源再用分属不同环节。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-31','一片铜的三种性能','拖动线材图观察铜材的延展性，点项目查看传热、导电与铜绿记录。图形只示意形态与证据。',[R('延展示意',0,100,58,'%'),C('另查',['导热','导电','铜绿'])],(v,k)=>{
    const w=55+.66*v,h=1200/w,g=halves(sun,ice)+barLabel(97,'铜片 · 延展')+
      b(97-w/2,79-h/2,w,h,clay,3,oak,1.5)+l(44,122,150,122,muted,3)+xdrag(44+1.06*v,122,1.06)+
      tap(1,(k+1)%3,barLabel(263,['导热','导电','生成铜绿'][k])+
        [b(211,72,103,15,clay)+r(5,j=>d(222+20*j,79,4,[coral,orange,gold,warm,paper][j])),cable(255,74,.98),
          samplePlate(263,78,clay)+granules(249,65,35,13,18,teal)][k]+badge(263,121,k===2?'化学性质':'物理性质',deep,125));
    return [g,(k===2?'能生铜绿以出现新物质为依据。':'导热、导电与延展性都归物理性质。')+'图中拉长没有用新物质解释。','在“能导电、可延展、能生铜绿”三项里，前两项属于物理性质。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-35','资源和加工产品在哪一步分开','点景观或成品图片，拖动水体档案切换河水与湖水。看各图直接记录的对象。',[C('查看',['空气','自然水体','成品']),R('资料页',1,2,1)],(v,k)=>{
    const g=chartBG()+r(3,j=>{const x=73+j*107;
      return tap(0,j,b(x-45,23,90,90,v===j?sun:sky,6,v===j?ochre:smoke,1.4)+
        [cloud(x,67,1.2),k===1?stroked('M151 44Q193 56 171 69T208 77',river,10):oval(x,63,34,19,pool,river),
          k===1?b(x-28,48,56,37,glass,2,blue)+l(x-18,77,x+12,54,paper,3):jug(x,64,.8,.77)][j]+
        txt(x,108,['空气',k===1?'河水':'湖水',k===1?'玻璃':'瓶装纯净水'][j],86,deep,13));})+
      xdrag(124+112*(k-1),128,112,'',1);
    return [g,v===2?'左侧两项来自自然界。右图是加工产品。':'该图列入自然资源。要看对象本身，不能把加工后的产品和原有资源合算。','空气、河水、玻璃三者中有两项自然资源。湖水与瓶装纯净水按自然水体、加工产品配对。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-46','没有可见火焰，能量一定不变吗','点两份资料看现象与能量证据。拖动阅读层次，把“能看见”与另有记录分开。图像只提示现象，不表示能量大小。',[R('资料层',1,2,2),C('档案',['有氧呼吸','迅速氧化'])],(v,k)=>{
    const g=obsPair(k,v,['有氧呼吸','迅速氧化'],(j,x)=>(j?bulb(x,73,20):
      oval(x,72,43,25,grass,jade,2)+oval(x+12,72,12,11,teal)+r(4,i=>d(x-26+i*6,64+13*(i%2),4,paper)))+
      badge(x,121,v===1?(j?'明显发光':'不见火焰'):'有能量释放',deep,119),true);
    return [g,k?'题给迅速氧化伴有明显发光和放热。':'有氧呼吸是题中缓慢氧化的例子。'+(v===1?'外观不见火焰。':'没有火焰也能释放能量。'),'不能由“没有观察到火焰”推出没有能量变化。观察现象与能量资料分栏。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-78','氮气的两份性质记录能否互换','点离线包装图观察氮气标记，再按用途要求核对依据。模型只是气体身份图，不画真实包装过程。',[C('用途要求',['性质较稳定','稳定且无色']),C('查证',['稳定性','颜色'])],(v,k)=>{
    const g=halves(ice,mint)+tap(0,1-v,b(40,33,111,89,snow,8,deep,1.4)+pita(93,100,1.7)+
      r(4,j=>tokens(70+47*(j%2),50+24*Math.floor(j/2),['N','N'],null,8)))+
      barLabel(263,'氮气 N₂')+proofBox(263,49,1,['通常较稳定','无色'],k,132)+
      txt(263,126,v?'两项都查':'先查稳定性',137,deep,13);
    return [g,(k?'无色回答外观问题。':'通常化学性质较稳定与题给用途有关。')+(v?'新用途还要求两个条件都符合。':'颜色不能单独说明化学稳定性。'),'包装资料中与减少接触氧气相关的依据是氮气通常化学性质较稳定。新用途还要求无色，需另看颜色栏。'];
  });
  drawLab('chemistry.place-waste-reduction-actions-at-their-material-cycle-stage','水离开总量后，哪一股回到了生产端','拖动总量 300 吨的回用支路。点图换到 500 吨的固定分流记录，核对剩余两路是否等量。',[R('首例回用水',0,300,90,'吨',10),C('资料',['300 吨','500 吨'])],(v,k)=>{
    const a=k?500:300,m=k?160:v,rest=a-m;
    const g=chartBG()+tap(1,1-k,badge(68,75,a+' 吨',deep,78)+arrow([111,75],[155,75],blue)+
      wire([[160,75],[160,34],[231,34]],jade,3)+arrow([230,34],[241,34])+badge(286,34,'回 '+m,jade,84)+
      r(k?2:1,j=>wire([[160,75],[187,75+41*j],[226,75+41*j]],blue,2.5)+arrow([225,75+41*j],[241,75+41*j],blue)+badge(287,75+41*j,rest/(k+1)+' 吨',deep,84)))+
      (!k?meter(49,120,100,v,300,fmt(v/3)+'%',teal):'');
    return [g,k?'扣除回用 160 吨，剩余 340 吨等分，每支 170 吨。':'回用比例为 '+v+' ÷ 300 ≈ '+fmt(v/3)+'%，另有 '+(300-v)+' 吨。','90÷300＝30%。循环箱修复可延缓废弃，源头少用包装和旧纸盒返回生产的质量则是两项记录。'];
  });
  drawLab('chemistry.route-a-metal-material-claim-to-the-right-section-of-a-concept-map','沿材料卡追到性能和回收台账','点资料节点检查题目问的是身份、性能还是资源去向。切换两份物品记录，比较能直接支持哪些说法。',[R('资料节点',1,3,2),C('内容',['合金边框','铁制品'])],(v,k)=>{
    const g=arrowTrip(v,[at(0,0,samplePlate(0,0),.56),k?b(-24,-5,48,10,clay)+r(3,j=>d(-16+16*j,0,3,[coral,gold,paper][j])):
      b(-21,-18,42,36,'none',2,grey,5),scrollNote(0,0)],
      [k?'铁制品':'合金','性能记录','回收台账']);
    return [g,[k?'先确认所查对象是铁制品。':'材料已知为合金，不能只看名称断言适合做边框。',k?'铁能传热，属于物理性质。':'查相同尺寸的质量记录，以及硬度、抗变形等性能。','已回收并进入再用的量，须从去向台账核查。'][v-1],'回收废铁用于新制品属于资源循环。合金名称、拟定用途与证明适用的性质证据应当分开。'];
  });
  drawLab('chemistry.separate-a-marine-resource-category-from-where-its-evidence-was-recorded','在同一片海里辨认三类资源线索','点鱼、离子或潮流标志，拖动潮流示意位置。运动箭头只表示运动，不能把位移当作成分数据。',[C('线索',['溶解成分','潮流','鱼类']),R('箭头位置',0,100,57,'%')],(v,k)=>{
    const g=b(17,17,191,122,water)+b(17,17,191,24,sky)+swell(24,41,11)+
      tap(0,0,ion(56,66,'Na⁺',v===0?gold:snow))+
      tap(0,2,fish(141,76,.81)+targetLeafAt(141,75,v===2))+
      tap(0,1,arrow([37,111],[187,111],v===1?clay:teal))+xdrag(43+k*1.3,111,1.3,'',1)+
      b(213,17,130,122,mint)+fieldNote(278,47,['溶解物','海水运动','鱼类'][v],['化学资源','能源线索','生物资料'][v]);
    return [g,['海水中的溶解成分属于化学资源线索。','潮流强弱属于水体运动信息，可作为能源资源线索。','观测到的鱼类归入生物资料。'][v]+'还要保留同一海域的位置记录。','不能因地点同在海里就把潮流、鱼类和溶解成分归为同类。'];
  });
  // Hexagonal patches and a tetrahedral coordination shell in orthographic
  // projection. Rotating the camera does not change atoms or connectivity.
  const carbonFragment=(x,y,spatial,theta,links)=>{
    const project=([a,b,c])=>{
      const u=a*cos(theta)-c*sin(theta),q=a*sin(theta)+c*cos(theta);
      return [u,.86*b-.51*q,.51*b+.86*q];
    };
    const raw=[],edges=[];
    if(spatial){
      raw.push([0,0,0]);
      const axes=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
      for(const [j,A] of axes.entries()){
        const center=raw.length;edges.push([0,center]);raw.push(A.map(n=>15*n));
        for(const [k,F] of axes.entries())if(j!==k){
          const z=A.map((n,i)=>15*(n-F[i]));edges.push([center,raw.length]);raw.push(z);
        }
      }
    }else{
      for(const height of [-17,2,21])for(let i=0;i<6;i++){
        const n=raw.length;raw.push([27*cos(i*60),height,27*sin(i*60)]);
        edges.push([n,i===5?n-5:n+1]);
      }
    }
    const points=raw.map(project),art=[];
    if(links)for(const [i,j] of edges){
      const [a,b,c]=points[i],[u,v,w]=points[j];
      art.push([(c+w)/2,l(a,b,u,v,c+w>0?jade:muted,2.7)]);
    }
    points.forEach(([a,b,c],i)=>art.push([c,atom(a,b,'C',5.4+c*.019,false)+(spatial&&i===0?d(a,b,7.6,'none',gold,2):'')]));
    return at(x,y,art.sort((a,b)=>a[0]-b[0]).map(k=>k[1]).join(''));
  };
  drawLab('chemistry.separate-composition-structure-and-change-questions','相同的碳元素，为什么不是同样的结构','拖动下方转角，点任一碳片段切换仅原子和连接图。左图截取石墨三层各一个六元环，右图取金刚石局部，金圈为中心碳。边缘键省略，球的大小只提示前后。',[R('转动视角',-60,60,19,'°'),C('显示',['原子','连接'],1)],(v,k)=>{
    const g=halves(sky,mint)+r(2,j=>{const x=97+166*j;return tap(1,1-k,barLabel(x,j?'空间网络':'片层结构')+carbonFragment(x,86,j,v,k));})+
      xdrag(180+.65*v,134,.65);
    return [g,k?'石墨图有层状排列，金刚石图的中心碳连接四个不同方向的近邻。转动只改变观察角。':'两图黑球都代表碳，单看元素清单无法得到内部的排列与连接方式。','元素种类回答组成，粒子排列与连接回答结构。结构差别可解释硬度差异。导电是性质，出现新物质的记录另列为变化。'];
  });
  drawLab('chemistry.separate-metal-property-evidence-in-a-comparable-test-matrix','一项参照失败，要撤回所有记录吗','点性能页核对哪一项有独立对照。拖动参照标记，比较仅缺导电参照与各项齐全两种档案。符号是报告状态，不是测试流程。',[C('栏目',['导电','划痕','新物质']),R('导电参照',1,2,1)],(v,k)=>{
    const g=chartBG()+r(3,j=>{const x=78+102*j,ok=k===2||j!==0;
      return tap(0,j,b(x-45,20,90,95,v===j?sun:paper,7,v===j?ochre:smoke)+txt(x,39,['导电','划痕','反应记录'][j],81,ink,13)+
        [cable(x-4,65,.78,ok?clay:muted),at(x,67,samplePlate(0,0),.74)+l(x-23,64,x+12,72,ink,2),
          at(x,67,samplePlate(0,0,grey,true),.74)][j]+
        txt(x,105,ok?j===2?'产物已核':'对照正常':'参照失效',82,ok?jade:rasp,13));})+
      xdrag(79+201*(k-1),131,201,'',1);
    return [g,[k===1?'已知导体也没有预期读数，本次导电比较暂缓。':'导电测值还须在尺寸等条件可比时使用。','独立的划痕对照正常。比较基体时应核对表面与镀层。','已确认出现新物质，比只给光泽或颜色更能说明化学变化。'][v],'导电失去有效参照时，可以单独保留有依据的划痕结果。物理性能不能直接证明反应倾向。'];
  });
  const snack=(x,y,j)=>at(x,y,[pita(0,0,1.55),drop([0,0],gold,1.86),fish(0,0,.67),d(0,0,19,orange,clay,1.4)+leafBlade(1,-19,.47,74)][j]);
  drawLab('chemistry.separate-nutrient-category-and-energy','同一张营养卡，换分类标准会怎样','点图切换四张资料，拖动筛选线在有机物和三类主要供能物质之间切换。食物图只是记忆图标，不代表只含一种成分。',[R('分类标准',1,2,2),C('卡片',['糖类','油脂','蛋白质','维生素'],3)],(v,k)=>{
    const names=['糖类','油脂','蛋白质','维生素'],g=chartBG()+r(4,j=>{const x=61+79*j,yes=v===1||j<3;
      return tap(1,j,b(x-37,23,74,85,yes?mint:paper,6,j===k?ochre:smoke,j===k?2.4:1)+shade(yes?1:.48,snack(x,59,j))+
        txt(x,98,names[j],71,ink,13));})+badge(180,125,v===1?'有机物 · 4 类':'主要供能 · 3 类',deep,143)+xdrag(81+198*(v-1),125,198);
    return [g,names[k]+(k===3?'属于有机物，不列入题给三类主要供能物质。':'同时属于题目中的有机物和主要供能物质。')+'绿色底表示当前分类包括的项目。','三类主要供能营养物质为糖类、油脂、蛋白质。维生素提供了不能把两种分类等同的例子。'];
  });
  const waterIcon=(x,y)=>atom(x-14,y+11,'H',7.5)+atom(x+14,y+11,'H',7.5)+atom(x,y,'O',10.5);
  drawLab('chemistry.trace-methane-and-hydrogen-emissions-from-use-back-to-production-data','沿碳元素追踪到使用端，再看上游','拖动核查标记，切换已给完整反应的元素账与车辆排放资料。示意不表示装置或使用方法。',[R('核查环节',1,3,2),C('档案',['甲烷质量账','氢气元素账','车辆全程'])],(v,k)=>{
    const labels=[['甲烷 16 g','氧气 64 g','产物 80 g'],['氢气','氧气','水'],['制取 8 kg','配送 3 kg','使用 0 kg']][k];
    let g=chartBG()+r(3,j=>{const x=73+107*j;
      const a=k===2?[plantWorks(x,76,.9),van(x,61,.75),bus(x,60,.71)][j]:
        k?[tokens(x,62,['H','H']),tokens(x,62,['O','O']),waterIcon(x,62)][j]:
        [r(4,m=>atom(...polar([x,61],18,45+90*m),'H',7.5))+atom(x,61,'C',11),tokens(x,62,['O','O'],null,11),cGlyph(x,45,1,.78)+waterIcon(x,71)][j];
      return tap(0,j+1,b(x-48,22,96,97,v===j+1?sun:paper,6,v===j+1?ochre:smoke)+a+txt(x,110,labels[j],93,ink,13));})+
        txt(180,137,k===2?'同一服务 · 二氧化碳排放':'前两栏是反应物 · 球示意单个分子的组成',280,deep,12);
    return [g,[['给定甲烷提供了反应物中的碳。','还需计入氧气的 64 克。','反应物共 80 克，除 44 克 CO₂ 还应有 36 克水。'],
      ['氢气不含碳。','氧气也不含碳。','给定两气的理想反应形成水，不能凭空产生含碳物质。'],
      ['上游制取环节有 8 千克。','配送另记 3 千克。','使用端记录零，三个环节相加仍为 11 千克。']][k][v-1],
      '理想反应的元素账不能代替全流程排放。应按同等服务核对制取、运输和使用。题图中每种分子只画一个计数图例，不代表实际空间结构。'];
  });
  drawLab('chemistry.beijing-nine-upper-demand-units','同一条流量记录，换算每秒和每小时','拖动甲记录的每分钟毫升数。点乙的两张样本卡，先统一时间和体积单位再比。图示只算平均流量。',[R('甲流量',300,1200,750,'mL/min',50),C('乙记录',['48 L/h','10 mL/s'])],(v,k)=>{
    const other=k?600:800,g=halves(ice,mint)+r(2,j=>{const x=97+166*j,n=j?other:v;
      const body=barLabel(x,j?k?'10 mL/s':'48 L/h':fmt(v/1000,2)+' L/min')+
        glassCup(x,107,84,60,water,n/1200)+txt(x,131,n+' mL/min',132,deep,13);
      return j?tap(1,1-k,body):body;})+vdrag(156,107-v*57/1200,-57/1200);
    return [g,'甲为 '+v+' mL/min，即 '+fmt(.06*v)+' L/h。'+(v===other?'两记录流量相同。':'甲比乙每小时'+(v>other?'多 ':'少 ')+fmt(.06*Math.abs(v-other))+' 升。'),'0.75 L/min＝750 mL/min。900 mL/min 比 48 L/h 每小时多 6 L。10 mL/s 等于 600 mL/min，比较累计量还需相同时长。'];
  });
  drawLab('chemistry.beijing9-lower-benefit','回收量和效益各用哪一个单位','拖动废纸质量，左边每摞代表 100 千克。点右页切换节水与固废两项。两项是独立报表数据，不随左图变化。',[R('废纸',100,1000,500,'千克',100),C('另表指标',['节水','减少固废'])],(v,k)=>{
    const g=halves(sun,sky)+barLabel(96,v+' 千克')+r(v/100,j=>tap(0,100*(j+1),paperStack(44+j%5*26,65+28*Math.floor(j/5),.41)))+
      badge(96,124,v/1000+' 吨')+tap(1,1-k,barLabel(263,k?'减少固体废物':'节约用水')+(k?block(261,76,0,.83):drop([262,78],river,1.85))+badge(263,123,k?'2 吨':'8 吨'));
    return [g,'废纸为 '+v/1000+' 吨。'+(k?'减少固废项目为 2 吨。':'节水项目为 8 吨。')+'两项对象不同，即便单位相同也不能混加。','500 千克是 0.5 吨。节水 8 吨与固废减少 2 吨，不能合称减少固废 10 吨。'];
  });
  drawLab('chemistry.compare-length-scales-after-converting-micrometers-and-nanometers','把微米与纳米标尺对齐','拖动蓝色标线，点对照膜选择厚度。两条横线用同一比例表示厚度，查看哪对可以排除厚度差的影响。',[R('甲厚度',.03,.24,.045,'μm',.005),C('乙厚度',['60 nm','80 nm','90 nm','120 nm','240 nm'],2)],(v,k)=>{
    const a=fmt(v*1000),u=[60,80,90,120,240][k],g=chartBG()+r(2,j=>{const y=51+51*j,n=j?u:a;
      const shape=b(46,y,n*1.1,13,j?teal:blue,2)+txt(177,y-7,j?'乙 '+u+' nm':'甲 '+v+' μm ＝ '+a+' nm',246,ink,14);
      return j?tap(1,(k+1)%5,shape):shape;})+r(5,j=>l(46+66*j,118,46+66*j,123)+txt(46+66*j,136,60*j,44,deep,11))+
      l(46+1.1*a,55,46+1.1*a,118,blue,1.3,'4 4')+xdrag(46+1.1*a,57,1100);
    return [g,v+' μm 等于 '+a+' nm。'+(a===u?'厚度匹配，还要控制面积、温度和时间。':'两者厚度相差 '+Math.abs(a-u)+' nm。'),'1 μm＝1000 nm。0.045 μm 为 45 nm。0.08 μm 与 80 nm 相同，0.12 μm 应配 120 nm。'];
  });
  return labs;
})();
