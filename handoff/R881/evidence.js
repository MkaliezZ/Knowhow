// Change only the parameters specified by an activity.
// Local diagrams separate observations and model outputs.
const evidence881Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('evidence881');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'evidence-881-'+id,question,controls,check,(values,show)=>{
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
      const box=root.querySelector('.evidence881'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
        stopMotion();endVoice();
        if(e.type==='click'||e.type==='keydown')status.textContent='';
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
  const siteTag=(x,y,u,c=jade)=>d(x,y,10,c,paper,1.3)+txt(x,y+4,u,18,paper,12);
  const face=(x,y,h=1,c=warm,mood=0,hair=oak)=>at(x,y,
    d(-11,1,3,c)+d(11,1,3,c)+d(0,0,12,c,hair,1.2)+p('M-12 3Q-16-18 2-14Q15-14 12-2Q5-4 1-8Q-3-3-10-3Z',hair)+
    glint(-3.9,1,1.55)+glint(5.6,1,1.55)+stroked(['M-3 5q4 5 8 0','M-3 8q4-5 8 0','M-3 6H5','M-3 5q4 8 8 0Z'][mood],rasp,1.2),h);
  const book=(x,y,h=1,c=blue)=>at(x,y,b(-23,-14,46,30,c,4,deep)+r(2,j=>at(j?10:-10,-2,b(-9,-14,18,27,paper,2,deep,.8)+
    r(4,i=>l(-6,-8+i*5,5,-8+i*5,smoke,1.2)))),h);
  const pen=(x,y,h=1,a=0,c=gold)=>at(x,y,b(-3,-15,6,28,c,1,clay,.9)+p('M-3 13L0 19L3 13Z',ink)+b(-3,-17,6,5,pink,1),h,a);
  const bag=(x,y,h=1,c=coral)=>at(x,y,oval(0,-16,8,9,'none',clay,3)+b(-19,-20,38,44,c,10,ink,1.5)+b(-15,2,30,16,'#ffffff62',3,ink,.9)+l(-12,5,11,5,ink,1.7),h);
  const kickball=(x,y,h=1,c=paper)=>at(x,y,d(0,0,10,c,ink,1.2)+r(5,j=>d(...polar([0,0],7,j*72),2.3,ink))+
    polygon(ring([0,0],4,5),ink,ink,.8),h);
  const ring=(A,h,n,start=0)=>Array.from({length:n},(_,j)=>polar(A,h,start+j*360/n));
  const flag=(x,y,h=1,c=coral)=>at(x,y,l(0,0,0,-32,oak,2.3)+p('M0-31L26-25L0-16Z',c,clay,1),h);
  const mirror=(x,y,art,h=1,flip=false,theta=0)=>at(x,y,flip?'<g transform="scale(-1,1)">'+art+'</g>':art,h,theta);
  const kid=(x,y,pose='stand',c=blue,h=1,flip=false,mood=0,phase=0)=>{
    const stride=pose==='run'?16:pose==='walk'?9:0,u=stride*cos(phase),C=c===plum?'#d99165':warm;
    const legs=pose==='kick'?[[[-5,-13],[-6,-3]],[[13,-17],[25,-12]]]:pose==='sit'?[[[7,-10],[4,-2]],[[15,-12],[15,-3]]]:
      [[[-5-u*.25,-13],[-5-u,-3-Math.max(0,u*.55)]],[[6+u*.65,-14],[7+u,-3+Math.min(0,u*.55)]]];
    const hands=({
      raise:[[-12,-20],[9+17*sin(phase*1.8),-34+28*cos(phase*1.8)]],read:[[-10,-29],[12,-30]],paint:[[-13,-19],[18,-40]],wave:[[-15,-23],[20,-54]],run:[[-15,-28+u*.48],[19,-31-u*.63]],
      cheer:[[-19,-54],[19,-54]],kick:[[-20,-36],[16,-24]],look:[[-11,-20],[15,-48]],hush:[[-12,-19],[3,-43]],
      lift:[[-13,-36],[14,-37]],point:[[-12,-18],[28,-33]],hold:[[-12,-19],[20,-29]],walk:[[-10-u,-17],[11+u,-19]],sit:[[-5,-17],[15,-20]]
    })[pose]||[[-12,-20],[11,-20]];
    const arm=(j)=>{const start=[j?7:-6,-33],end=hands[j],E=mix(start,end,.58);E[0]+=j?4:-4;
      return wire([start,E,end],c,5.8)+l(...E,...end,C,4.7)+d(...end,3.1,C);};
    return mirror(x,y,r(2,j=>wire([[j?4:-4,-22],...legs[j]],deep,6)+l(...legs[j][1],legs[j][1][0]+5,legs[j][1][1],ink,5))+
      arm(0)+b(-10,-38,20,21,c,5)+l(-7,-22,7,-22,paper,1.5)+face(0,-50,1,C,mood,c===plum||c===rasp?ink:oak)+arm(1)+
      (pose==='read'?book(1,-27,.63,teal):pose==='paint'?pen(19,-40,.72,38):pose==='kick'?kickball(34,-13,.86):
       pose==='look'?d(17,-51,6,glass,ink,2)+l(19,-47,24,-41,ink,2):''),h,flip);
  };
  const wind=(x,y,h=1)=>at(x,y,stroked('M-22-6H3C23-5 10-22 5-13M-21 0H16Q28-2 22-9M-14 6H11Q26 8 14 16',sea,2.6),h);
  const landscape=(x=17,y=17,w=326,h=122,c=sky,base=grass)=>b(x,y,w,h,c,8)+b(x,y+h*.65,w,.35*h,base,6);
  const studio=(x=17,y=17,w=326,h=122)=>b(x,y,w,h,ice,8)+b(x,y+h*.72,w,.27*h,warm,6);
  const eye=(x,y,h=1)=>at(x,y,p('M-16 0Q0-17 16 0Q0 17-16 0Z',paper,deep,1.4)+glint(0,0,6,deep),h);
  const loaf=(x,y,h=1)=>at(x,y,oval(0,0,18,12,warm,clay,1.3)+r(3,i=>l(-10+8*i,-5,-4+8*i,4,clay,1.8)),h);
  const hen=(x,y,h=1,c=teal)=>at(x,y,oval(-2,0,19,13,c,deep,1.2)+d(12,-11,10,c,ink,1.2)+glint(16,-12,2)+
    p('M21-12L31-9L21-7ZM-19 0L-33-11L-29 4Z',gold,clay,1)+r(2,j=>stroked('M'+(-10+13*j)+' 12v7h5',oak,2)),h);
  const moodCard=(i,v,j,x,y,w,h,g,c=ice)=>tap(i,j,b(x,y,w,h,c,7)+g+b(x,y,w,h,'transparent',7,v===j?ochre:smoke,v===j?3:1));
  const bike=(x,y,h=1,a=0)=>at(x,y,r(2,j=>d(j*44-22,0,15,'none',deep,2.3)+r(6,i=>l(j*44-22,0,...polar([j*44-22,0],14,i*60+a),smoke,1)))+
    wire([[-22,0],[0,0],[17,-19],[-8,-19],[-22,0],[-8,-19],[0,0]],coral,2.6)+wire([[22,0],[14,-28],[22,-28]],ink,3)+l(-12,-21,-5,-21,ink,4),h);
  const heart=(x,y,h=1)=>at(x,y,p('M0 13C-43-14-8-25 0-10C9-28 38-8 0 13Z',rasp),h);
  const hills=(x,y,h=1)=>at(x,y,p('M-63 0L0-84L58 0Z',sea)+p('M-24-52L0-84L25-48L9-55L0-42L-10-60Z',snow)+
    p('M-29 0L20-57L72 0Z',leaf),h);
  const worm=(x,y,h=1)=>at(x,y,l(-29,8,28,8,jade,3)+r(6,i=>d(-24+i*10,-6*sin(40*i),8,i%2?leaf:lime,jade,1))+glint(28,2,2),h);
  const clock=(x,y,h=1)=>at(x,y,d(0,0,19,paper,ink,1.5)+wire([[-7,-6],[0,0],[11,0]],coral,2),h);
  const pigment={H:paper,O:coral,C:ink,N:blue,S:gold,Na:plum,Cl:leaf,Fe:clay,Ca:saffron,Cu:teal,Ag:grey,K:violet,Mg:sea,Ba:orange,Zn:muted};
  const atom=(x,y,s,h=10,show=true)=>{
    const c=pigment[s]??grass;
    return d(x,y,h,c,ink,.9)+d(x-h*.38,y-h*.49,h*.22,'#fff7')+
      (show?txt(x,y+.37*h,s,1.74*h,['O','N','Fe','Na','C','K','Cu','Mg'].includes(s)?paper:ink,1.16*h):'');
  };
  const gauge=(x,y,w,h,prop,bg=teal)=>b(x,y,w,h,ice,3,smoke,1)+b(x,y,w*prop,h,bg,2);
  const miniButton=(x,y,label,pick=0,width=73)=>tile(x-width/2,y-13,width,26,label,pick?gold:paper,ink,13);
  const focus=(v,j,g)=>v===j?g:shade(.4,g);
  const spotlight=(x,y,i,v,j,radius=16,c=gold)=>tap(i,j,d(x,y,radius,'transparent',v===j?c:muted,v===j?3:1.5)+d(x,y,Math.max(19,radius),'transparent'));
  const twin=(v,fn,i=0)=>r(2,j=>moodCard(i,v,j,17+166*j,17,160,122,fn(97+j*166,j),v===j?sun:ice));
  const three=(v,fn,i=0)=>r(3,j=>moodCard(i,v,j,20+j*108,18,103,120,fn(72+j*108,j),v===j?sun:ice));
  const link=(A,B,sel)=>arrow(A,B,sel?coral:muted,sel?'':'3 4');
  const metric=(x,y,s,c=deep,w=113)=>badge(x,y,s,c,w);
  const landscapeMark=(x,y,w=63,h=70,c=smoke)=>at(x,y,p('M0 0V-'+h+'L'+w*.6+'-'+h+'L'+w+'-'+h*.62+'V0Z',c,deep,1.4)+
    r(3,j=>l(9,-12-j*12,w-12,-12-j*12,deep,1.8)));
  const footer=(x,s,w=128,c=deep)=>metric(x,123,s,c,w);
  const fixed=(n)=>fmt(n,3);
  const num=(v)=>v<10?'0'+v:''+v;
  const timer=(m)=>num(Math.floor(m/60)%24)+':'+num(m%60);
  const atYear=(n,y)=>{const x=58+(n-1992)*244/23;return b(x-1,y,2,7,muted)+txt(x,y+24,n,50,ink,13)};
  // Compare the supplied records with what a label alone can establish.
  const forge=(x,y,h=1,c=muted)=>at(x,y,b(15,-66,13,59,c,1,ink)+p('M-34 0V-49L-12-35V-49L10-35V-49L34-35V0Z',c,ink,1.5)+
    r(4,j=>b(-28+15*j,-30,10,10,sun,1,ink))+b(-16,-13,32,13,deep,1),h);
  const pot=(x,y,h=1,style=0)=>at(x,y,p('M-19-39Q-17-21-34-9Q-46 16-20 39H20Q46 16 34-9Q17-21 19-39Z',ochreLight,clay,2)+
    oval(0,-39,20,5,clay)+oval(0,-39,14,2,oak)+l(-33,-5,33,-5,clay,2)+l(-32,19,32,19,clay,2)+r(4,j=>at(-25+17*j,7,
      style?d(0,0,6,sun,rasp,2):p('M-7 7L0-7L7 7Z',rasp))),h);
  drawLab('chemistry.beijing-nine-upper-bj-agreements','把两件事放回年表','拖动年份计算两个事件间隔。点资料栏看年表和排放记录各能证明什么。',[R('年份',1992,2015,2015,'年'),C('查阅',['协定年表','减排结果'])],(v,k)=>{
    const x=58+(v-1992)*244/23;
    return [b(17,17,326,122,ice)+r(24,j=>l(58+j*244/23,63,58+j*244/23,70,grey,1.2))+l(58,62,302,62,muted,4)+
      l(58,62,x,62,teal,5)+atYear(1992,64)+atYear(2015,64)+metric(180,33,'相隔 '+(v-1992)+' 年',deep)+xdrag(x,62,244/23)+
      tap(1,1-k,footer(180,k?'排放数据 · 未列出':'年表 · 两个事件节点',252,k?plum:jade)),
      '从 1992 年到 '+v+' 年相隔 '+(v-1992)+' 年。'+(k?'年表没有提供达标情况。':v===2015?'已到第二个时间节点。':'两个记录之间不补造事件。'),
      '2015 − 1992 ＝ 23 年。通过目标与实现目标要分开查证。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-price','预算上下限一起移动','按虚构账单拖动吨数。切换每吨估价，观察两端金额和区间宽度。',[R('捕集量',0,80,60,'吨'),C('估价',['甲项目','乙项目'])],(v,k)=>{
    const low=v*(k?180:220),high=v*(k?260:310),X=z=>44+z*.0108,L=X(low),H=X(high);
    return [chartBG()+metric(103,33,'每吨 '+(k?'180～260':'220～310')+' 元',deep,153)+metric(261,33,'差 '+(high-low)+' 元',jade,120)+
      l(44,76,X(25000),76,smoke,3)+l(L,76,H,76,teal,10)+d(L,76,5,ink)+d(H,76,5,ink)+
      r(6,j=>l(X(j*5000),72,X(j*5000),83,ink,1)+txt(X(j*5000),98,j*5000,51,ink,11))+
      xdrag(H,59,(k?260:310)*.0108)+footer(180,low+' 至 '+high+' 元',194),
      v+' 吨按每吨 '+(k?'180 至 260':'220 至 310')+' 元计算，最低 '+low+' 元，最高 '+high+' 元，差 '+(high-low)+' 元。','甲 60 吨的最低值是 13,200 元。乙 50 吨的区间宽度是 4,000 元。'];
  });
  drawLab('chemistry.beijing-nine-upper-contribution-claim','研究团队和改进记录','点切资料，再找出能由记录支持的贡献。对照虚线框，哪些岗位或年代没有写明？',[C('档案',['团队名录','工艺演变']),C('追问',['确有记录','尚未说明'])],(v,k)=>{
    return [twin(v,(x,j)=>j?pot(x-39,72,.62)+arrow([x-13,69],[x+10,69])+pot(x+40,67,.78,1)+
      footer(x,k?'最早发明者？':'古已有之 → 改进',139,k?plum:jade):
      r(3,j=>person(x-41+41*j,97,j===1?coral:teal,1.23))+(k?txt(x,37,'谁主持？',120):d(x,70,26,'none',orange,2.4))+
      footer(x,k?'主持人待查':'成员名册',139,k?plum:jade)),
      v?k?'没有说明最初由谁发明。':'工艺早已有之，后来者作出改进。':k?'名单上有姓名不能证明主持研究。':'这位研究者参加了团队。',
      '保留资料动词。“参与”没有说明独自完成，“改进”也不等于首创。'];
  });
  drawLab('chemistry.beijing-nine-upper-museum-tag','展柜和纹饰放大镜','拖动放大镜查看陶器纹饰。再打开展签，看看能否只靠外形断代。',[R('放大位置',0,100,49,'%'),C('展签',['关闭','打开']),C('课堂画样',['三角纹','圆纹'])],(v,k,z)=>{
    const x=42+v*1.38;
    return [b(17,17,326,122,night)+pot(111,78,1.27,z)+xdrag(x,87,1.38,d(x,87,25,'#fff2',gold,2.4)+l(x+18,107,x+32,124,gold,5))+
      tap(1,1-k,b(213,26,117,103,warm,4)+txt(272,51,k?'现代仿制':'展签背面',102)+
        (k?txt(272,83,'按古物复原',103):eye(272,84))+txt(272,115,k?'点此翻回':'点此翻开',102,deep,12)),
      k?'展签说明是现代复原品。':'课堂示意纹饰为'+(z?'圆形。':'三角形。')+'没有断代文字。','正面纹饰可以直接描述，展品年代要查展签或其他记录。'];
  });
  drawLab('chemistry.beijing9-lower-acid-map','相片张数不能代替产量','拖动相片数。给两个年份的产量表补上字段，看看哪一项仍旧不可比较。',[R('行业甲照片',1,5,2,'张'),C('产量表',['缺产品','缺单位','字段齐全'])],(v,k)=>{
    return [halves(ice,mint)+r(5,j=>at(49+j%3*48,66+41*Math.floor(j/3),b(-19,-37,39,40,paper,2,smoke)+
      (j<v?forge(0,0,.47):'')))+xdrag(46+(v-1)*26,124,26)+tap(1,(k+1)%3,barLabel(263,'两年 · 课堂示例',145)+
      r(2,j=>tile(193,46+34*j,140,28,(j?'乙年':'甲年')+' '+(k?'同产品':'？')+' '+(j?'6':'5')+(k===2?'吨':'？'),paper,ink,13))+
      txt(264,130,['产品待查','单位待查','可以比较'][k],130)),
      v+' 张用途图只能说明用途。'+['缺少产品名。','单位未知。','示例同产品同单位，乙年比甲年多 1 吨。'][k],
      '用途图即使重复，也不能据此排名。两年产量表要有产品、年份和同单位产量。'];
  });
  drawLab('chemistry.beijing9-lower-origin','产地、主成分和检测门槛','拖动最低含量要求。点选产地、成分或检测报告，观察哪份资料能判断是否符合要求。',[R('最低含量',95,100,98,'%'),C('资料',['来源','主成分','检测'],2)],(v,k)=>{
    return [r(2,j=>at(17+166*j,17,landscape(0,0,160,122,sky,sand)+(j?wire([[41,91],[78,14],[116,91]],clay,6)+
      l(78,18,78,109,ink,3)+b(51,58,55,23,rock,2):oval(79,72,63,23,water)+swell(41,72,5))+
      badge(80,17,k===1?'主成分 · NaCl':(j?'乙 · 井盐':'甲 · 湖盐'),deep,129)+
      (k===2?badge(80,98,(97+2*j)+'% · '+(v<=97+2*j?'满足':'不足'),v<=97+2*j?jade:plum,129):'')))+
      xdrag(45+(v-95)*54,86,54),k===2?'含量不低于 '+v+'% 时，'+(v<=97?'甲乙都符合。':v<=99?'只有乙符合。':'两者都不符合。'):
      k?'两种记录的主成分相同，不能反推产地或含量。':'产地提示来源，不能单凭照片判定纯度。',
      '要求至少 98% 时，甲 97% 不足，乙 99% 达标。'];
  });
  drawLab('chemistry.beijing9-lower-rank','保留排名，展开两年产量','点年份比较两根柱子。切换名次、产量和单位耗料，观察每个问题要用哪些数据。',[C('年份',['2020','2021'],1),C('比较',['名次','产量','耗料'],1)],(v,k)=>{
    const a=[1064.7,1032.8],g=bars(a,['2020','2021'],{top:39,max:1150,hi:200,lo:56,on:0,selected:i=>i===v});
    return [g.g+proofBox(267,28,1,['两年第一','百万吨','耗料待查'],k,120)+metric(266,125,['排名相同','减少 31.9','缺原料投入'][k],k===2?plum:deep,136),
      (v+2020)+' 年为 '+a[v]+' 百万吨。'+['这一年也排第一。','从 2020 到 2021 减少 31.9 百万吨。','单位耗料还需要相同口径的原料投入。'][k],
      '表中排名未变，绝对产量却减少了。示例地区 56 万吨增至 63 万吨则增加了 7 万吨。'];
  });
  drawLab('chemistry.cave-deposit-position','洞顶与洞底的沉积','拖动沉积进度，观察石钟乳和石笋何时连在一起。再只看其中一边。模型不代表真实速率。',[R('进度',0,100,63,'%'),C('沉积处',['两端','仅洞顶','仅洞底'])],(v,k)=>{
    const a=k===2?0:v*.58,h=k===1?0:v*.44,meet=a+h>=98;
    const rocktip=(x,y,delta,m)=>at(x,y,r(4,j=>{const w=(4-j)*m/4;
      return p('M-'+w+' 0Q-7 '+(.39*delta)+' -3 '+delta+'L3 '+delta+'Q6 '+(.52*delta)+' '+w+' 0Z',[clay,rock,ochreLight,warm][j]);}));
    return [b(17,17,326,122,night)+b(17,17,326,12,rock)+b(17,127,326,12,rock)+specks(44,34,30,287,87,'#fff6')+
      (a?rocktip(177,29,a,32):'')+(h?rocktip(177,127,-h,39):'')+(a&&h&&!meet?drop([177,29+a+(98-a-h)*.46],pool,Math.min(.72,(98-a-h)/25)):'')+
      (a?metric(77,49,'石钟乳 ↓',deep,98):'')+(h?metric(275,103,'石笋 ↑',deep,104):'')+
      xdrag(43+v*2.74,128,2.74)+(meet?metric(178,85,'相接',jade,67):''),
      !v?'沉积还未开始。':meet?'上下两端已经相接，可称石柱。':k===1?'从洞顶向下延伸的是石钟乳。':k===2?'洞底向上堆积的是石笋。':'石钟乳与石笋间仍有空隙。',
      '判断石柱要看到上下相接，不能只看它们靠得近。'];
  });
  const atomRack=(x,y,cnt,s,edge=false)=>r(cnt,j=>atom(x+j*15.6,y,s,7.4,!edge));
  const carbonBranch=(x,y,c=ink)=>at(x,y,d(0,0,17,ice,ink)+atom(-12,0,'O',9)+atom(0,0,'C',9)+atom(12,0,'O',9));
  drawLab('chemistry.compare-scrap-metal-collection-value-using-accepted-mass-and-unit-price','回收站的验收入库口','拖动分界线，看甲类送到的 12 千克里有多少进入账单。再换到缺少同日单价的记录。',[R('甲接收量',0,12,8,'千克'),C('账单',['价格齐全','乙缺当日价'])],(v,k)=>{
    const price=k?6:3;
    return [halves(ice,mint)+barLabel(96,'甲 · 送到 12 千克',145)+r(12,j=>at(32+11.8*j,73,
      b(-5,-19,10,37,j<v?sea:smoke,2,deep,.7)+l(-2,-17,-2,14,'#fff7',1.6)))+
      xdrag(26+11.8*v,98,11.8)+footer(96,'接收 '+v+' 千克',116)+barLabel(263,'乙 · 接收 '+(k?7:5)+' 千克',145)+
      metric(260,69,k?'周一价缺失':'5 × 4 ＝ 20 元',k?plum:deep,136)+footer(263,k?'待核对':'已入账',112),
      '甲按接收量计 '+v+' × '+price+' ＝ '+price*v+' 元。'+(k?'乙不能套用周二价格。':'乙为 20 元，甲'+(v*price>20?'较高。':'较低。')),
      '甲送到 12 千克只接收 8 千克时，8 × 3 ＝ 24 元。另一张账单甲 4 × 6 也得 24 元，乙留空。'];
  });
  drawLab('chemistry.conservation-count','逐个核查原子账','拖动氧气的式前系数，观察右侧所需与左侧提供的氧原子数。另一个题例可检查最简整数比。仅作符号计数。',[R('氧气系数',1,3,1),C('式子',['含碳','水的生成'])],(v,k)=>{
    const a=2*v,z=k?a:4,left=k?a*2:4;
    return [b(17,17,326,122,ice)+metric(180,33,k?z+'H₂ ＋ '+(v===1?'':v)+'O₂ → '+z+'H₂O':'CH₄ ＋ '+(v===1?'':v)+'O₂ → CO₂ ＋ 2H₂O',deep,273)+
      atomRack(48,67,a,'O')+atomRack(205,67,z,'O')+l(177,50,177,129,grey,1.7)+
      r(2,j=>at(48+157*j,93,atomRack(0,0,Math.min(6,left),'H')+(left>6?atomRack(0,20,left-6,'H'):'')+
      (k?'':atom(92,0,'C',8))))+xdrag(48+31.2*(v-1),124,31.2)+metric(266,134,k?'同步倍乘':'固定产物',jade,112),
      '氧原子左 '+a+'、右 '+z+'，氢原子各 '+left+' 个。'+(k?v===1?'各元素守恒，系数已最简。':'两侧相等，系数仍可同除以 '+v+'。':v===2?'碳、氢、氧均相等。':'氧数未相等，碳和氢已经配平。'),
      '甲烷草式少配了氧气。水的生成式中 4、2、4 同除以二，得到 2、1、2。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-74','两项约束都通过了吗','调整纸面展示模型的总质量，再点图例看清晰度。任务要求不超过 500 克且标注可读。',[R('总质量',400,600,480,'克',5),C('图例',['清楚','模糊'])],(v,k)=>{
    const x=49+(v-400)*1.3;
    return [halves(ice,mint)+barLabel(98,'展示模型',113)+b(36,48,117,40,paper)+carbonBranch(65,68)+
      (k?specks(57,92,53,54,32,muted):txt(120,73,'图例',59))+tap(1,1-k,b(27,42,134,57,'transparent'))+
      metric(259,40,v+' 克',v<=500?jade:plum,111)+metric(259,75,k?'需改进':'可读',k?plum:jade,111)+
      l(49,118,179,118,teal,8)+l(179,118,309,118,pink,8)+l(179,105,179,133,ink,2)+xdrag(x,118,1.3),
      '质量'+(v<=500?'符合':'超出')+'限制，图例'+(k?'不清楚。':'清楚。')+(v<=500&&!k?'两项都符合。':'仍不符合展示任务。'),
      '总质量 480 克且标注清晰，同时具备可携带性和可读性依据。'];
  });
  drawLab('chemistry.materials-energy-border','材料循迹和能量去向','切换手电筒的两种阅读路线。选碳账单后调节收集量，角标显示这一环节的排出量。',[C('路线',['外壳','供能','碳账单']),R('收集量',0,120,75,'吨',5)],(v,k)=>{
    const y=104-.5*k;
    return [(v===2?b(17,17,326,122,ice)+carbonBranch(52,74)+link([78,70],[140,55],true)+link([78,80],[140,112],false)+
      gauge(155,43,119,19,k/120,teal)+gauge(155,103,119,19,1-k/120,orange)+txt(301,57,k,53)+txt(299,117,120-k,53)+
      txt(197,33,'已收集',80)+txt(197,94,'直接排出',80):
      b(17,17,326,122,night)+p('M165 51L324 31V121L165 97Z',v?warm:muted)+
      b(48,51,123,47,v?smoke:teal,8,paper)+b(65,61,72,26,v?gold:smoke,2)+b(137,68,7,10,ink)+
      metric(182,120,v?'化学能 → 电能 → 光和热':'9.2 · 合成材料',teal,225))+
      (v===2?vdrag(327,y,-.5,'',1):b(21,32,9,81,smoke)+b(21,113-k*.67,9,.67*k,teal)),
      v===2?'共 120 吨，收集 '+k+' 吨，直接排出 '+(120-k)+' 吨。收集后的长期去向另查。':
      (v?'从电池供电到照明，要查化学与能源。':'外壳如何回收属于材料问题。')+'左边小条预览碳账单收集比例。','导读分开材料和能量。账单这一环节 120 − 75 ＝ 45 吨。'];
  });
  drawLab('chemistry.separate-discovery-and-award-dates','发现和获奖之间','沿时间轴拖到奖章旁，观察两个独立年份。中间的研究过程需要什么记录？',[R('年份',1928,1945,1938,'年')],v=>{
    const x=50+16*(v-1928);
    return [b(17,17,326,122,ice)+eye(54,48,1.3)+landscapeMark(159,69,42,45)+d(303,54,16,gold,ochre,2)+
      p('M294 39L282 23H304L314 40Z',coral)+metric(177,87,'已相隔 '+(v-1928)+' 年',teal,120)+
      r(18,j=>l(50+16*j,107,50+16*j,115,grey,2))+l(50,104,x,104,deep,4)+xdrag(x,106,16)+
      txt(69,133,'1928 发现',103)+txt(287,133,'1945 获奖',104),
      v===1928?'这一年记录最初发现。':v===1945?'获奖距最初发现 17 年。':'已过去 '+(v-1928)+' 年。原题没有标明这一年的具体事件。',
      '共同获奖的名单不能代替发现和后续研究的分别记录。'];
  });
  drawLab('chemistry.separate-first-recorded-adoption-from-universal-replacement-in-a-material-timeline','自行车展签和八年账本','先翻材料目录，再换成通过同一耐用测试的两款样车，按整件购置比较连续使用费用。',[R('使用年数',1,8,8,'年'),C('视图',['目录','净成本'],1)],(v,k)=>{
    const a=Math.ceil(v/4)*160;
    return [(k?r(2,j=>at(30,26+49*j,txt(16,23,charName(j),25)+r(j?1:2,i=>b(43+i*124,1,j?248:122,33,ice,4,smoke)+
      b(43+i*124,1,Math.max(0,Math.min(j?8:4,v-i*4))*30.5,33,j?teal:blue)+
      txt(43+i*124+(j?124:61),22,j?'280 元':'160 元',107,i*4<v&&v-i*4>=2?paper:ink)))):
      tap(1,1,halves(ice,mint)+r(2,j=>bike(97+166*j,73,1.15)+barLabel(97+166*j,j?'2005 · 甲乙均列':'1980 · 甲',143))))+
      xdrag(103+(v-1)*30.5,125,30.5),
      k?'连续用 '+v+' 年，甲买 '+Math.ceil(v/4)+' 件共 '+a+' 元，乙买 1 件共 280 元。':'后一本目录增加乙，甲仍在。下方圆点指定账本期限，切换视图比较费用。',
      '首次记载乙不能说明甲已消失。8 年间甲 320 元，乙 280 元，乙少 40 元。'];
  });
  drawLab('chemistry.solution-bilingual-index','翻索引核算溶液账','点击索引词并拖动水量。按题给温度下每 100 克水最多溶 25 克，观察平衡后的分母。',[R('水量',40,100,50,'克',5),C('索引',['溶剂','溶质','溶液','溶解度'],3),C('固体',['十克','三十克'])],(v,k,z)=>{
    const a=z?30:10,dissolved=Math.min(a,v*.25),m=v+dissolved,y=119-m*.65;
    return [b(17,17,326,122,ice)+proofBox(89,22,1,['solvent','solute','solution','solubility'],k,118)+
      b(185,y,122,119-y,water,1)+wire([[184,25],[184,119],[308,119],[308,25]],deep,3)+
      r(Math.round(dissolved*2),j=>d(192+j*37%106,113-j*17%(111-y),2.3,k===1?coral:deep))+
      r(Math.round((a-dissolved)*2),j=>d(193+(j%16)*7,115-Math.floor(j/16)*5,3,gold,clay,1))+
      barLabel(245,'索引第 '+(k===3?40:33)+' 页',112)+vdrag(322,117-.95*(v-40),-.95)+txt(246,136,'溶液 '+m+' 克',137,deep,12),
      ['水为溶剂，质量 '+v+' 克。','已溶 '+dissolved+' 克，未溶 '+(a-dissolved)+' 克。','溶质质量分数为 '+fmt(100*dissolved/m)+'%。','最多能溶 '+(v*.25)+' 克，还能溶 '+(v*.25-dissolved)+' 克。'][k]+'点数仅示意，杯内高度按溶液质量绘制。',
      '50 克水已溶 10 克时还能溶 2.5 克。100 克水和 30 克固体达平衡，分母为 125 克，质量分数 20%。'];
  });
  drawLab('chemistry.use-a-chemistry-term-index-to-verify-a-reference-in-context','拆看复合板的索引','拖动分层程度，观察树脂基体和纤维的位置。点索引词后，比较词条指向与正文证据。',[R('展开',0,100,45,'%'),C('索引',['合成材料','复合材料'])],(v,k)=>{
    const h=.33*v;
    return [proofBox(86,44,1,['合成材料','复合材料'],k,120)+
      r(3,j=>at(246,80+(j-1)*(h+9),p('M-74-4L-28-14H74L28-4Z',j===1?ink:glass,deep,1.1)+
        (j===1?r(9,i=>l(-49+i*12,-5,-20+i*12,-13,gold,1)):p('M-74-4H28L74-14V-5L28 4H-74Z',sea))))+
      xdrag(45+v*2.6,133,2.6)+arrow([139,k?85:57],[187,k?78:80-h-8],coral),
      k?'整板结合了不同材料，按题中说明可归入复合材料。':'合成树脂可以作为板材中的基体。',
      '索引指向同页不代表同义，须回正文核对组分、材料性质与用途。'];
  });
  drawLab('chemistry.r835.030','四个氧原子到哪儿去','拖动原子重排图，把反应前后的氧逐一对上。点选产物检查氧的分配。这是原子账，不表示真实反应历程。',[R('重排',0,100,35,'%'),C('追踪',['到水中','到氧气中'])],(v,k)=>{
    const start=[[72,61],[102,61],[72,105],[102,105]],end=[[212,58],[293,75],[212,107],[293,98]];
    const points=start.map((a,j)=>mix(a,end[j],v/100));
    return [halves(ice,mint)+barLabel(94,'2H₂O₂')+barLabel(263,'2H₂O ＋ O₂')+r(4,j=>seg(start[j],end[j],smoke,1.6,'2 4'))+
      r(4,j=>{const P=points[j],Q=mix([j%2?123:50,j<2?52:98],[j%2?228:196,j<2?46:93],v/100);
        return (j%2===k?d(...P,15,gold):'')+atom(...P,'O',11)+atom(...Q,'H',8);})+
      xdrag(52+v*2.58,133,2.58),k?'标出的 2 个氧原子可对应 1 个氧分子。':'标出的 2 个氧原子可对应 2 个水分子。',
      '四个氧原子守恒，催化剂无须净提供氧。编号配对只用于计数。'];
  });
  const scroll=(x,y,h=1,c=deep)=>at(x,y,b(-24,-32,48,64,paper,3,c)+b(-16,-24,32,9,c,2)+
    r(4,i=>l(-15,-6+i*8,13,-6+i*8,muted,1.5)),h);
  const loupe=(x,y,h=1)=>at(x,y,d(0,0,17,'#fff5',deep,3)+l(11,13,24,26,deep,5),h);
  const scope=(x,y,h=1)=>at(x,y,b(-33,-7,66,9,ink)+arcPath([-4,-41],35,-92,71,teal,9)+
    b(-20,-82,14,39,deep,2)+b(-24,-91,22,12,teal,2)+b(-17,-48,8,17,ink,2)+
    b(-30,-28,51,5,muted,1)+d(24,-48,10,deep)+d(24,-48,5,gold),h);
  const hut=(x,y,s=1)=>at(x,y,b(-43,-45,86,45,water)+b(-45,-55,90,15,deep)+b(-9,-23,18,23,ink)+
    r(4,j=>b(-36+j*19,-39,13,10,paper,1)),s);
  const rolls=(x,y,n=3)=>r(n,i=>at(x+i*14,y,oval(0,0,10,25,ochreLight,clay)+l(1,17,1,-18,clay,2)));
  const ribbon=(x,y,s,w=126,c=paper)=>b(x-w/2,y-14,w,28,c,10,teal)+p('M'+(x-17)+' '+(y+13)+'l-9 12l21-12Z',c,teal,1.2)+txt(x,y+5,s,w-11,ink,13);
  drawLab('biology.career-task-matching','校园服务地图的三层资料','点校园场所，再展开职责和学校通知。哪些线索能确定服务类型，哪些说明联系渠道？',[C('资料层',['地点','职责','通知'],1),C('场所',['咨询室','图书馆'])],(v,k)=>{
    return [tap(1,1-k,b(17,17,326,122,sky)+hut(80,107,1.13)+footer(81,'学校',113)+arrow([136,84],[172,84])+
      (v===0?txt(247,77,'在校工作',122):v===2?scroll(248,67,1.22)+footer(245,k?'校方借阅通知':'校方开放安排',165):
       k?book(249,69,1.44)+footer(245,'图书借阅管理',152):kid(206,102,'hold',teal,.9)+kid(274,102,'stand',plum,.87,true)+
       ribbon(247,35,'倾听与交流',136)+footer(247,'了解来访者感受',156))),
      v===0?'同一所学校有多种岗位，地点不足以确定职业。':v===1?k?'借阅管理可指向图书管理员。':'交流、倾听是这份咨询职业资料中的职责。':'查学校正式发布的对应安排。',
      '工作场所和职责分栏记录。学校发布的通知比无署名链接更可核查。'];
  });
  drawLab('biology.emergency-trip-record','从通知还是出发开始计时','拖动计时起点，终点固定为到达。切换日志，比较“收到消息”与“出发”的差别。',[R('起点偏移',0,5,5,'分钟'),C('记录',['行车','演练'])],(v,k)=>{
    const base=k?540:480,dur=k?5:20,depart=k?2:5,span=k?12:20,X=q=>47+266*q/span;
    return [b(17,17,326,122,ice)+l(47,88,313,88,smoke,5)+l(X(v),88,X(dur),88,teal,7)+
      [0,depart,dur,...(k?[12]:[])].map((a,j)=>d(X(a),88,4,deep)+txt(X(a),j===1?62:114,['通知','出发','到达','结束'][j],52,deep,13)).join('')+
      xdrag(X(v),88,266/span)+metric(99,34,timer(base+v)+' 起',deep,136)+metric(259,34,timer(base+dur)+' 到',teal,138)+
      txt(180,132,'相隔 '+(dur-v)+' 分钟',155),
      timer(base+v)+' 至 '+timer(base+dur)+' 是 '+(dur-v)+' 分钟。'+(v===depart?'从出发开始计。':v===0?'包含出发前的时间。':'这是自选的部分时段。'),
      '8:05 到 8:20 行车 15 分钟。演练通知到到场为 5 分钟，从引导员出发才算是 3 分钟。'];
  });
  drawLab('biology.first-aid-model-cpr-aed-bleeding-roles','辨认课堂模拟展台','点模拟展台，看目标和器材标签分别指什么。仅核读题内教学记录，不演示急救操作。',[C('展台',['循环主题','训练机','包扎主题'],1),C('标签',['演练目标','教学材料'])],(v,k)=>{
    return [three(v,(x,j)=>[heart(x,67,1.73)+arrow([x-31,33],[x+25,33],coral),
      b(x-32,31,64,61,teal,7)+b(x-25,42,50,29,paper)+wire([[x-22,58],[x-11,58],[x-4,48],[x+2,66],[x+8,55],[x+24,55]],plum,2)+txt(x,88,'AED',50,paper,14),
      at(x,64,b(-34,-15,68,30,warm,9,clay)+b(-13,-11,26,22,paper)+r(3,i=>d(21,8*i-8,1.6,clay)),1,-29)][j]+
      footer(x,(k?['模拟人','教学机','示意图']:['循环支持','心律分析','外出血'])[j],92,v===j?deep:jade)),
      k?'只把模拟人、教学机和图示归入课堂材料。':['对应心肺复苏演练的目标栏目。','对应 AED 训练机的功能说明。','对应包扎止血的主题。'][v],
      '按资料中的目标归类，课堂演练使用教学器材并由专业人员指导。'];
  });
  drawLab('biology.fish-homophone-symbol','年画里的鱼和结构图','拖动透视片，让装饰图案与鱼骨示意分开。再选研究问题，判断哪一层适合取证。',[R('结构片',0,100,55,'%'),C('问题',['民俗祝愿','脊柱位置'])],(v,k)=>{
    const x=89+1.45*v;
    return [b(17,17,326,122,sun)+fish(90,76,1.83)+metric(84,34,'连年有余',coral,101)+
      shade(.85,at(x,77,b(-56,-33,125,66,ice,5,deep)+l(-25,0,52,0,ink,4)+r(8,j=>at(-23+j*9,0,
        wire([[4,-20+j],[0,0],[5,16-j]],teal,2)+d(0,0,3,gold,ink)))+p('M-26 0L-30-16L-49 0L-32 11Z',rock)))+
      xdrag(x,129,1.45)+metric(264,34,k?'找脊柱':'找祝福',deep,132),
      k?'有标注的结构图支持辨认脊柱。':'年画和祝语是文化寓意的线索。','同样出现鱼，图像用途不同。祝语不作为内部结构证据。'];
  });
  drawLab('biology.jishao-eight-upper-task-evidence','两只任务文件夹','点文件夹查看内容，再切换评分单是否已填写。练习签到能否说明已经互评？',[C('目录',['任务三','任务四']),C('评分单',['空白','已填'])],(v,k)=>{
    return [twin(v,(x,j)=>b(x-56,37,68,23,gold,6)+b(x-57,48,114,56,warm)+
      (j?b(x-28,27,56,66,paper,2,deep)+r(3,m=>l(x-18,43+16*m,x+17,43+16*m,grey,1.6)+(k?txt(x,41+16*m,'✓',34,teal,13):'')):
      r(3,i=>scroll(x-28+i*28,62,.87)))+b(x-56,85,112,18,gold)+footer(x,j?'四 · 展示互评':'三 · 小组练习',136)),
      v?k?'任务四已有互评信息。':'空白表只说明准备了表格。':'任务三有三张签到表，说明有签到记录。','不能把签到表当作展示评分结果。'];
  });
  drawLab('biology.north-r358-labels-not-structures','显微镜分图的标注层','点击图号切换分图，再点镜筒上下的目标点。沿引线区分图号和部件名称。',[C('分图',['图 2-3a','图 2-3b']),C('引线',['目镜','物镜','载物台'])],(v,k)=>{
    const y=[34,86,102][k];
    return [b(17,17,326,122,ice)+scope(104,129,1.12)+r(3,j=>spotlight(j===2?118:89,[34,86,103][j],1,k,j,9,coral))+
      arrow([181,68],[k===2?136:109,y],coral)+metric(261,40,'图 2-3'+(v?'b':'a'),deep,135)+
      (v?loupe(262,83,1.07):book(262,82,.89))+footer(261,['目镜','物镜','载物台'][k],127),
      '图 2-3 的分图 '+(v?'b':'a')+'。当前引线指向'+['目镜','物镜','载物台'][k]+'。两图为自绘示例。','a、b 区分分图，2-3 不表示一共有三个部件。'];
  });
  drawLab('biology.nutritionist-workplace','食谱记录中的每百克和实际量','拖动甲食物的纸面记录量。比较两份记录里某成分总量，再切换服务地点和工作内容。',[R('甲的记录量',0,150,50,'克',5),C('职业卡',['训练基地','整理数据'],1)],(v,k)=>{
    const m=fixed(v*.08);
    return [bars([m,5],['甲','乙'],{max:12,top:43,lo:44,hi:190,relief:true}).g+
      tap(1,1-k,b(203,18,138,120,mint)+(k?scroll(269,65,1.03):hut(271,91,1.12))+footer(273,k?'营养数据整理':'在训练基地',123))+
      vdrag(190,113-70*v/150,-70/150),
      '同一成分每 100 克甲有 8 克，乙有 5 克。实际记录甲 '+m+' 克、乙 5 克。右侧是'+(k?'工作任务。':'工作场所。'),'题设甲 50 克含 4 克，乙 100 克含 5 克。按实际量比较。'];
  });
  drawLab('biology.pair-a-material-use-with-a-listed-plant-property','材料展牌上的证据','点击木材切换属性资料，哪些能解释图签中的手工艺用途？再对照乙卡看看缺什么。',[C('展签',['泡桐','乙材料']),C('查阅',['来源','性能'],1)],(v,k)=>{
    return [twin(v,(x,j)=>tree(x-39,99,1.49)+rolls(x,74)+footer(x,k?j?'尚未登记':'轻、韧':j?'产地已登记':'植物图签',133,j&&k?plum:deep)),
      k?v?'乙卡只记录产地，质量和韧性数据缺失。':'轻、韧是与手工艺用途直接相关的材质属性。':'来源和名称不能代替性能数据。','比较两种材料时补同口径性能记录，不能凭名称推断。'];
  });
  const horse=(x,y,h=1)=>at(x,y,r(3,j=>l(-12+12*j,0,-16+12*j,20,clay,4))+oval(-4,-4,23,11,clay)+wire([[13,-5],[18,-25],[31,-16]],clay,10)+glint(19,-25,1.7)+l(-23,-6,-31,-17,oak,4),h);
  const letter=(x,y,h=1)=>at(x,y,b(-30,-17,60,34,paper,3,deep)+wire([[-29,-16],[0,1],[29,-16]],deep,1.5)+d(0,2,5,coral),h);
  const crane=(x,y,h=1)=>at(x,y,r(2,i=>l(i*7,0,i*10,25,deep,1.5))+oval(-2,-6,17,9,paper,deep,1)+
    p('M-7-7L-24-12L-14-2Z',paper,deep,1)+stroked('M13-5Q26-22 16-26Q10-30 22-35',deep,7)+stroked('M13-6Q26-22 16-26Q10-30 22-35',paper,5)+d(22,-35,6,paper,ink,1)+glint(24,-36,1.5)+p('M26-36L42-34L26-33Z',ochre),h);

  const flower=(x,y,h=1,c=coral)=>at(x,y,l(0,0,0,-26,leaf,3)+leafBlade(0,-4,.4,-42)+r(6,j=>d(...polar([0,-25],6,j*60),4.5,c))+d(0,-25,4,gold),h);
  drawLab('biology.pep7u-animal-poetry-voice','诗意和可见动作','拖动画面看动作，再选作者寄托，比对能记录到哪一步。',[R('画面进度',0,100,32,'%'),C('意象',['白鹭','老马']),C('笔记',['动作','联想'])],(v,k,z)=>{
    const x=57+v*2.29;
    return [landscape()+cloud(216,49,1.2)+(k?horse(x,110,1.31):crane(x,98)+at(x-2,90,p('M3 2Q-17 4-39-13L-30-11L-40-20L-29-16L-39-27Q-11-23 3 2Z',paper,deep,1.3),1,-14+.45*v))+
      (z?metric(180,33,k?'志向':'盼望',plum,98):eye(180,33))+xdrag(x,128,2.29),
      z?k?'借老马表达不放弃的志向。':'盼望属于作者寄托。':k?'这里只记录马和向前的动作。':'白鹭展开双翼可以列入动作记录。','先把动作与作者的联想分开。'];
  });
  drawLab('biology.record-observable-plant-clues-without-turning-literary-images-into-species-data','浮叶、花朵和墙上绿团','点图切换片段，再叠上比拟层，判断哪些细节仍可登记。',[C('片段',['浮叶','白花','墙面']),C('资料',['可见','比拟'])],(v,k)=>{
    return [three(v,(x,j)=>[oval(x,84,43,14,water)+r(3,m=>leafBlade(x-26+m*17,83,.57,65)),r(3,i=>flower(x-26+i*24,102,1.26,paper)),
      r(10,i=>b(x-43+22*(i%4),42+20*Math.floor(i/4),21,19,rock,1))+r(8,i=>d(x-29+i*7,61+11*sin(i*40),10,leaf))][j]+
      (k?[letter(x,47,.65),r(3,i=>bulb(x-24+i*24,49,6)),txt(x,39,'Z z z',85)][j]:'')+footer(x,k?['信','灯','未醒'][j]:['浮在水面','枝头白花','只有绿团'][j],88)),
      k?'这层是文字里的比拟。':['叶片在塘边水面，类别未给。','可记录三朵白花。','辨认类别还需同处细节图和标注。'][v],
      '不能从比拟语直接做分类。缺少部位或细节时保留待核。'];
  });
  drawLab('biology.silk-trade-material','桑蚕史的两种证据','拖动丝织品沿路线走，看港口的发现能否证明当地养蚕。路线为示意。',[R('行程',0,100,69,'%'),C('资料',['按朝代','按路线'],1)],(v,k)=>{
    const x=52+v*2.52,y=83-24*sin(v*3.6);
    return [(k?landscape()+b(157,17,49,122,pool,5)+hills(93,101,.78)+hut(290,95,.77)+
      wire(Array.from({length:31},(_,j)=>[52+8.4*j,83-24*sin(12*j)]),deep,2,'5 4')+rolls(x-11,y,2):
      halves(ice,mint)+worm(256,79,1.14)+leafBlade(263,97,1.18,62)+footer(264,'同一行 · 技术',121)+scroll(96,62,1.1)+footer(96,'朝代字段',118))+
      xdrag(x,130,2.52),k?'能追踪丝织品的流通，不能单凭出土地点确定当地养蚕。':'核对同一行的朝代和技术记录。','证明本地养蚕要找同时期、同地点的养蚕档案。'];
  });
  drawLab('biology.space-plant-aims','空间站里的叶片记录','拖到不同日期，点用途切换观察重点。叶片数是课堂数据，不代表真实航天实验。',[R('观察日',1,5,3,'日'),C('栏目',['研究问题','生活用途'])],(v,k)=>{
    const n=[2,2,3,4,6][v-1];
    return [b(17,17,326,122,night)+specks(52,25,26,301,97)+b(38,111,106,16,grey)+l(90,111,90,50,leaf,4)+
      r(n,j=>leafBlade(90,102-9*j,.92,j%2?60:-60,grass))+
      (k?oval(236,77,67,26,paper)+r(4,j=>leafBlade(218+j*11,84,.8,j%2?48:-38))+metric(257,33,'蔬菜食物',sea):
        r(5,i=>b(175+i*32,110-11*[2,2,3,4,6][i],22,11*[2,2,3,4,6][i],i+1===v?gold:teal))+metric(256,32,'当日 '+n+' 片',sea))+
      xdrag(186+32*(v-1),127,32),k?'收获物成为食物的一部分是生活用途。':'第 '+v+' 日记录 '+n+' 片叶，研究的是日期与叶片数量的关系。','研究问题和收获用途可以来自同一对象。'];
  });
  drawLab('biology.suke-r356-chapter-versus-section','章名应该盖住哪几栏','点开整章或单节查看包围范围。拖动周记录，找到所属栏目。',[C('打开',['整章','单节']),R('记录日',1,7,3,'天')],(v,k)=>{
    return [b(17,17,326,122,ice)+metric(180,32,v?'单节标题':'生活与健康',deep,156)+
      focus(0,v,metric(96,63,'生活方式',jade,125)+r(7,j=>b(34+18*j,83,15,18,j<k?teal:smoke,1)))+
      metric(257,63,'用药与急救',plum,132)+scroll(259,102,.58)+b(v?182:22,45,v?153:314,91,'none',7,ochre,2.4)+
      xdrag(41+(k-1)*18,119,18,'',1),v?'单节标题遗漏作息主题。':'连续 '+k+' 天的作息记录放在生活方式栏目。','章名覆盖多个主题，不能用一节的名称代替整章。'];
  });
  drawLab('biology.suke-r356-practice-versus-incident','教学剪报落在哪一栏','拖动插图数，再查原注。留意右侧事件计数栏可以填什么。',[R('教学图',1,4,2,'张'),C('原注',['隐藏','核对'],1)],(v,k)=>{
    return [halves(ice,blush)+r(v,i=>at(58+73*(i%2),49+45*Math.floor(i/2),b(-30,-21,62,42,paper,4,smoke)+person(-11,15,teal,.78)+book(13,6,.56)))+
      xdrag(43+v*26,127,26)+metric(265,43,k?'课堂模拟练习':'原注待核',plum,141)+txt(264,84,'事故次数',136)+txt(264,113,'无法统计',131,plum,18),
      k?'能登记 '+v+' 张教学插图，不把图片数计为事故数。':'缺少原注时先核对来源。','课程图片不能用来推算真实事件。'];
  });
  drawLab('biology.suke-r356-refusal-message','把海报对白说清楚','点对白切换三种表达。看决定是自己作出的，还是留给别人或以后。',[C('对白',['从众','推迟','明确拒绝'],2),C('表现',['人物','态度词'])],(v,k)=>{
    return [studio()+tap(1,1-k,kid(91,130,v===2?'point':'stand',teal,1.13,false,v===2?2:1)+r(3,j=>person(218+35*j,122,shades[j],1.18))+
      ribbon(155,36,k?['听别人','等以后','我拒绝'][v]:['别人都答应了，我也跟着。','改天再说吧。','我有自己的判断，不会答应。'][v],252)+
      (v===2?l(166,74,166,123,coral,7):v?clock(167,93):arrow([134,97],[193,97]))),
      ['以他人选择代替自己的判断。','推迟答复，没有表明拒绝。','说清自己的决定和拒绝态度。'][v],'主题海报需要直接表达拒绝，不能只写推迟。'];
  });
  drawLab('biology.suke-r356-themed-index-heading','两张分组卡与几张项目卡','拖动归档进度，让六张项目卡进入两个小标题。切换计数对象观察结果。',[R('已整理',0,6,4,'张'),C('计数对象',['标题','项目'],1)],(v,k)=>{
    return [halves(mint,sky)+r(2,j=>metric(97+j*166,37,j?'三健':'三减',k?blue:ochre,125))+
      r(6,j=>at(52+166*Math.floor(j/3)+44*(j%3),78,shade(j<v?1:.22,scroll(0,0,.65,k?jade:grey))))+
      xdrag(49+v*43,126,43),k?'目前整理 '+v+' 项，第一组 '+Math.min(v,3)+' 项，第二组 '+Math.max(0,v-3)+' 项。':'小标题有两个，和已整理卡片数无关。',
      '两组三项共 6 张项目卡。每组一张分组卡，共 2 张。'];
  });
  // Flow arrows stand for inferred directions. The objects show evidence.
  const propeller=(x,y,theta,h=1)=>at(x,y,l(0,7,0,52,deep,5)+l(-19,53,22,53,ink,6)+d(0,0,36,'none',muted,2)+
    r(4,j=>at(0,0,p('M0 0Q-24-11-11-30Q10-35 0 0Z',j%2?teal:blue,deep),1,theta+90*j))+d(0,0,6,gold,deep),h);
  const strip=(x,y,deg,phase=0,len=70,c=orange)=>at(x,y,wire(Array.from({length:11},(_,j)=>[j*.15*sin(phase+60*j),j*len/10]),c,9)+
    d(0,len,6,coral,paper,1)+d(0,0,6,ink),1,-deg);
  const stream=(a,z,y,j=0)=>r(3,q=>arrow([a,y+18*q],[z,y+18*q+2*sin(j+120*q)],sea,'4 4'));
  const rod=(x,y,w=90)=>l(x-w/2,y,x+w/2,y,oak,7)+d(x,y,5,gold);
  const feather=(x,y,s=1,a=0)=>at(x,y,p('M0 8C-29-10-10-29 8-34Q24-14 0 8Z',paper,blue,1.4)+
    l(-4,16,6,-26,deep,2)+r(4,j=>wire([[-8+j*3,-6*j-6],[j*1.4,-6*j],[10+j,-4-6*j]],river,1)),s,a);
  drawLab('science.air-clear-trace-movement','隔着空气推羽毛','拖动时间，在出风与停止之间观察羽毛。插入挡板后比较相同时间的位移。箭头是气流示意。',[R('进度',0,100,31,'%'),C('通道',['开放','有挡板'])],(v,k)=>{
    const q=Math.min(v,65),f=k?0:q/65,t=v<65;
    return [studio()+propeller(63,68,q*11,.99)+
      (k?b(156,30,10,84,clay):'')+(t?stream(108,k?144:204,49,v*8):'')+
      feather(212+f*93,98-24*sin(180*f),1.19,26+f*51)+xdrag(47+v*2.66,130,2.66),
      (t?'风扇转动。':'风扇已停。')+(k?'示意挡板隔开气流，羽毛未明显移位。':!v?'羽毛在原处。':'扇叶没有接触羽毛，羽毛向右移开。'),
      '眼睛直接看见轻物移动，从对照推断气流作用。'];
  });
  drawLab('science.air-flow-wind-indicator','碰一下还是持续吹','拖动记录时刻，留意没人碰以后纸带还偏不偏。选择对照，看右边测点会不会和左边一样。',[R('时刻',0,10,6,'秒'),C('甲处条件',['持续气流','短暂接触']),C('乙处条件',['不偏','反向'])],(v,k,z)=>{
    const n=k?Math.max(0,1-(v-2)/3):1;
    return [halves(ice,mint)+r(2,j=>rod(98+166*j,35)+strip(98+166*j,41,j?-33*z:Math.min(1,n)*35,v*90,64,j?teal:orange)+
      footer(98+j*166,j?'乙 · 门外':'甲 · 门内',125))+
      (k&&v<=2?l(29,82,124,75,warm,10):'')+xdrag(49+26*v,140,26),
      (k?v<5?'接触或刚松开时，偏斜不能单独证明有风。':'接触停止后，甲已落回。':'甲处无人接触仍连续右偏，提示局部气流向右。')+
      (z?'乙点示意另一方向。':'乙处未见持续偏转。'),'固定点和直接接触都需核查，不能由一处判断全部位置。'];
  });
  drawLab('science.air-inflate-firm-shape-comparison','封口袋和开口袋','拖动进度查看同样两只软袋。保留袋内纸盒作对照，比较改变开口前后的轮廓。',[R('放气进度',0,100,49,'%'),C('乙袋',['打开','封住'])],(v,k)=>{
    const sack=(x,j)=>{
      const loose=j&&!k,h=loose?42-.29*v:42;
      return at(x,73,b(-26,-10,52,27,warm,2,oak)+
        stroked('M-49 0Q-53 '+(-h*1.43)+' -13 '+(-h)+'H29Q54 '+(-h)+' 47 -1Q50 '+(h*1.32)+' 18 '+h+'H-26Q-55 '+h+'-49 0Z',sea,2,'#8ce5e677')+
        (loose?b(40,-8,12,13,mint)+arrow([44,0],[71,-20],deep,'3 3'):l(41,-14,45,13,rasp,6)));};
    return [halves(ice,mint)+sack(89,0)+tap(1,1-k,sack(257,1))+footer(91,'甲 · 封口')+footer(261,k?'乙 · 封口':'乙 · 开口')+xdrag(44+v*2.72,142,2.72),
      k?'两袋都封住，示意空气被留在袋内。':'乙袋中空气逐渐离开，纸盒还在，乙袋'+(v?'变扁。':'刚打开。'),
      '开口前后只比较空气是否留下，纸盒和袋身都保留。'];
  });
  const tank=(x,y,w,h,level)=>b(x,y,w,h,ice,6)+b(x,level,w,h+y-level,water,4)+swell(x+7,level+6,Math.floor((w-12)/15))+
    wire([[x,y],[x,y+h],[x+w,y+h],[x+w,y]],deep,2.4);
  const cup=(x,top,h,air,wide=72,tissue=false)=>at(x,top,b(-wide/2,0,wide,air,'#fff2d2f8',2)+
    (tissue?b(-20,5,40,8,air>=13?paper:blue,1,ink,1):'')+l(-wide/2,air,wide/2,air,river,2)+
    wire([[-wide/2,h],[-wide/2,0],[wide/2,0],[wide/2,h]],ink,3));
  drawLab('science.air-occupies-space-model','气泡离开时，谁填上空位','切换杯口状态，拖动观察进度。比较倾斜排气前后，杯内水位和纸片颜色怎样变化。每次恢复竖直后读图，水位为示意。',[R('观察进度',0,100,55,'%'),C('对照',['倾斜排气','保持倒扣'])],(v,k)=>{
    const f=k?0:v/100;
    return [tank(20,21,320,114,35)+cup(92,43,78,74,77,true)+
      cup(244,43,78,74-70*f,72,true)+
      (f>0&&f<1?r(4,j=>d(300+j*5,105-(j*19+v)%69,4+j*.55,pool,paper,1.4)):'')+
      barLabel(94,'倒扣',112)+barLabel(257,k?'同样倒扣':'排气过程',125)+xdrag(43+v*2.74,137,2.74),
      k?'空气留在杯里，挡住大部分水。':f>.8714?'纸片所在处可能被水浸到。':'排气后水可进入原来由空气占据的部分。','纸的初始状态相同，气泡跑出、水进入是判断空气占空间的线索。'];
  });
  drawLab('science.r835.014','看旗子，不给空气涂色','拖动风力示意，比较风车、旗子和静止时的变化。切换旗面颜色，谁的颜色变了？',[R('风力示意',0,10,6,'格'),C('旗面',['红色','蓝色'])],(v,k)=>{
    const pts=Array.from({length:21},(_,j)=>[202+j*(.4+v*.5),30+j*.33*(10-v)+sin(j*17+v*60)*Math.min(5,v)]);
    return [landscape()+propeller(76,73,36*v+7*v*v)+l(201,29,201,129,oak,5)+
      polygon([...pts,...[...pts].reverse().map(([x,y])=>[x-11+v,y+10+2.2*v])],k?blue:coral,ink,1)+
      (v?stream(128,182,44,v*11):'')+xdrag(53+v*25,130,25),
      v?'直接看见的是旗子飘动、风车位置变化。':'没有持续送风，旗面垂下。','红或蓝是物体的颜色。风吹动轻物可以提示空气在流动。'];
  });
  drawLab('science.r853.001','风从哪边来','拖动纸带左右摆动，点窗户交换屋内外的标记。逆着飘动方向找风从哪边来。',[R('纸带偏角',-60,60,30,'°',5),C('窗外',['右方','左方'])],(v,k)=>{
    const x=180+74*sin(v),from=v>0?'左':'右',room=(v>0)!==!!k?'屋里':'窗外';
    return [halves(k?sky:sun,k?sun:sky)+rod(180,28)+strip(180,34,v,0,74)+
      tap(1,1-k,metric(71,34,k?'窗外':'屋里',deep,84)+metric(287,34,k?'屋里':'窗外',deep,84))+
      (v?stream(v>0?39:321,v>0?105:255,59):'')+xdrag(x,34+74*cos(v),1.05),
      v?'纸带向'+(v>0?'右':'左')+'偏，风从'+from+'边的'+room+'吹来。':'纸带自然下垂，不能读出明确方向。','从右边来的风使自由端向左；向窗外飘提示风从屋里来。'];
  });
  drawLab('science.r853.003','杯内外水面相差几格','保持两只直筒杯口等深。拖动乙杯水面，点任一杯突出空气区，看谁占的地方更大。',[R('乙的空气柱',1,8,4,'格'),C('突出',['甲杯','乙杯'],1)],(v,k)=>{
    return [tank(21,22,318,112,37)+r(2,j=>{const x=95+164*j,h=j?v:6;
      return tap(1,j,cup(x,28,96,12*h,81)+r(8,q=>l(x-40,28+12*q,x-30,28+12*q,deep,1.6))+
       metric(x,30,charName(j)+' · '+h+' 格',j===k?plum:jade,94));})+vdrag(307,28+12*v,12),
      '甲空气柱 6 格，乙 '+v+' 格。'+(v===6?'空气占据空间相同。':(v<6?'甲':'乙')+'杯内水面更低，空气占据空间更大。'),
      '相同直筒杯、相同深度才按高度比较。外面水下的杯内部分也可能有空气。'];
  });
  const nerves=(x,y,h=1,hot=0)=>at(x,y,
    p('M-51 11Q-68-18-33-40Q2-57 40-31Q71-14 48 11L19 21L-16 11Q-42 23-51 11Z',hot===0?pink:sun,rasp,1.6)+
    r(4,j=>at(-33+j*20,-16,stroked('M-8 16Q-18 2-7-5Q9-14 2-20',rasp,1.6),.95))+
    p('M-36 9Q-60 19-40 35Q-17 51-6 26Q-7 9-36 9Z',hot===1?gold:rock,clay,1.5)+
    r(5,j=>l(-40,16+j*3.6,-16,19+j*3.9,clay,1.1))+
    p('M-8 15Q10 25-4 49L10 49Q18 29 8 14Z',hot===2?teal:glass,deep,1.5),h);
  const organs=(x,y,h=1)=>at(x,y,
    p('M-26-37Q-51-36-50-4V43H47V-4Q49-36 25-37Z',warm,clay)+
    r(2,j=>mirror(0,0,p('M-11-23Q-33-33-36 11Q-33 24-9 13Z',pink,rasp,1.3),1,!!j))+
    p('M13 17Q43 12 35 32Q28 45 4 38L-5 49L-10 42L1 29Q10 32 13 17Z',orange,clay)+
    wire([[14,-48],[11,-12],[13,22]],oak,5)+wire([[-6,-48],[-6,-15],[-22,-5]],deep,5)+wire([[-6,-15],[20,-4]],deep,5),h);
  drawLab('science.animal-behavior-function-and-acquisition','绕开挡板，行为如何解释','拖动回放，观察绕路取食。再换到几轮后的记录，比较“作用”和“形成”需要的证据。课堂轨迹按示意绘制。',[R('进度',0,100,45,'%'),C('录像',['初次','后期']),C('提问',['行为作用','形成证据'])],(v,k,z)=>{
    const track=k?[[51,94],[113,49],[216,49],[302,94]]:[[51,94],[117,108],[87,90],[138,44],[226,40],[302,94]],n=track.length;
    const P=traverse(track,track.map((_,i)=>100*i/(n-1)),v);
    return [b(17,17,326,122,mint)+b(155,67,28,67,oak)+wire(track,sea,2,'4 4')+hen(...P,.74)+
      r(5,j=>d(298+j*6,93+j*9%11,3,ochre))+metric(180,29,z?'多轮与对照':'目标 · 食物',z?plum:deep)+xdrag(47+v*2.66,134,2.66),
      z?'原记录出现多轮用时缩短，对照组没有同样改善，符合有学习成分。':'从目标判断是取食。动画播放时间不表示原记录用时。','按作用分类和判断怎样学会，是两个问题。'];
  });
  drawLab('science.balance-equation-by-preserving-formulas','锁住下标，配齐原子','拖动反应物系数，再改生成物系数。按两边清点，检验是否守恒。只核算题给化学式。',[R('首个可调系数',1,4,2),R('产物系数',1,4,2),C('纸面题',['氧化镁','氨'])],(v,k,z)=>{
    const left=z?[2,2*v]:[v,2],right=z?[k,3*k]:[k,k],syms=z?['N','H']:['Mg','O'],same=left.every((a,j)=>a===right[j]);
    const f=n=>n===1?'':n;
    return [halves(ice,mint)+metric(180,31,z?'N₂ ＋ '+f(v)+'H₂ → '+f(k)+'NH₃':f(v)+'Mg ＋ O₂ → '+f(k)+'MgO',deep,229)+
      r(2,j=>r(2,s=>{const a=(s?right:left)[j],x=37+s*166,y=62+j*37;
        return r(a,q=>atom(x+17*(q%6),y+14*Math.floor(q/6),syms[j],7.9))+txt(x+119,y+4,a,32,a===(s?left:right)[j]?jade:coral);}))+
      xdrag(40+(v-1)*36,129,36)+xdrag(211+(k-1)*36,129,36,'',1),
      syms[0]+' 左 '+left[0]+' 右 '+right[0]+'，'+syms[1]+' 左 '+left[1]+' 右 '+right[1]+'。'+(same?'两种原子数都相同。':'仍有差额。'),
      '氧化镁题为 2∶1∶2。氨的模型为 1∶3∶2，系数比不能直接当质量比。'];
  });
  drawLab('science.brain-parts-and-functions','脑的三个区域','点侧视图中的三个圆点，切换结构与功能。颜色只用来帮助定位。',[C('区域',['大脑','小脑','脑干']),C('图签',['位置','功能'],1)],(v,k)=>{
    return [b(17,17,326,122,ice)+nerves(108,77,1.12,v)+r(3,j=>spotlight(...[[116,58],[74,105],[113,118]][j],0,v,j,13,deep))+
      proofBox(265,24,0,['大脑','小脑','脑干'],v,127)+footer(265,(k?['思维、语言等','协调运动与平衡','调节呼吸、心跳']:['上部较大区域','后下方','向下与脊髓相接'])[v],139,k?plum:jade),
      ['大脑参与思维、记忆和语言。','小脑参与运动协调与平衡。','脑干参与调节呼吸、心跳。'][v],
      '这是主要功能分工示意，活动常需要多个区域协同。'];
  });
  drawLab('science.breathing-air-quality-choice','比较两处环境线索','在教学图上拖动观察标记，看它离图示烟雾或粉尘源多远。关闭可见层后还能推断空气质量吗？',[R('位置',0,100,21,'%'),C('画面',['烟雾','粉尘']),C('显示',['保留线索','遮住'])],(v,k,z)=>{
    const x=46+v*2.68;
    return [landscape()+forge(60,104,.87)+(!z?r(12,j=>oval(72+j*11,57+18*sin(j*35),17,11,k?'#aa753688':'#42596788')):'')+
      siteTag(111,111,'甲')+siteTag(295,111,'乙')+xdrag(x,132,2.68,pin(x,95,'观')),
      z?'看不见颗粒也不能确定空气质量。':'标记'+(v<40?'靠近':'较远离')+'图示来源。图上距离不能换算成实际吸入量。','记录中甲更靠近来源，乙更远。只按课堂图示比较线索。'];
  });
  drawLab('science.capacity-scale-calibration-shape','同样一杯水，刻度多远','拖动水位或点对应份数。模型下段可容 60 毫升，上段横截面积是下段两倍，比较等量时的高度变化。',[R('量杯份数',0,4,3,'份'),C('每份',['20 毫升','30 毫升'])],(v,k)=>{
    const z=k?30:20,m=z*v,Y=a=>129-Math.min(a,60)-Math.max(a-60,0)/2;
    return [b(17,17,326,122,ice)+b(88,Y(Math.min(m,60)),60,Math.min(m,60),water,0)+
      b(58,Y(Math.max(m,60)),120,Math.max(0,m-60)/2,water,0)+wire([[58,23],[58,69],[88,69],[88,129],[148,129],[148,69],[178,69],[178,23]],deep,3)+
      r(4,j=>{const y=Y((j+1)*z);return tap(0,j+1,l(122,y,207,y,j<v?jade:muted,1.5,'4 3')+txt(231+(j%2)*19,y+4,(j+1)*z,33,deep,11));})+
      metric(292,122,m+' mL',teal,92)+b(273,46,46,44,glass,3,deep)+b(275,88-z,42,z,water)+txt(298,38,'量杯',75)+vdrag(40,Y(m),-z*.75),
      '累计 '+v+' × '+z+' ＝ '+m+' 毫升。'+(m<=60?'下段较窄，每份高度变化较大。':'超过 60 毫升后，同体积对应高度增量减半。'),
      '按实际加入量标线，不能等分高度。四份各 30 毫升是 120 毫升。'];
  });
  drawLab('science.early-human-organs-route-and-care','气管和食管在哪里分开','拖动路径圆点，比较空气和食物各自通向哪里。箭头是路径示意，省略共同的上部结构。',[R('进度',0,100,53,'%'),C('追踪',['吸入空气','食物','呼出空气'])],(v,k)=>{
    const path=[[103,30],[103,62],[129,73],[139,89]],track=k===1?[[123,30],[120,68],[122,99],[138,106]]:k?path.reverse():path;
    const i=v<36?0:v<75?1:2,labs=[['气管','支气管','肺'],['食管','食管','胃'],['肺','支气管','气管']][k];
    return [b(17,17,326,122,ice)+organs(109,77)+wire(track,k===1?clay:deep,3)+arrow(track[2],track[3],k===1?clay:deep)+
      d(...traverse(track,[0,36,75,100],v),7,gold,ink,1.6)+r(3,j=>tile(205,24+33*j,117,26,labs[j],i===j?gold:paper))+
      xdrag(54+v*2.54,133,2.54),'当前示意 '+labs[i]+'。'+['空气经气管、支气管到肺。','食物经食管进入胃。','呼出路线反向，从肺经支气管至气管。'][k],
      '区分通向两肺的树状分支和通向胃的食管。'];
  });
  // Disks and distances in the light-path models are deliberately enlarged.
  // Blue outlines mark Earth, the dark side always faces away from the Sun.
  const globe=(x,y,h=23,c=blue)=>d(x,y,h,c,sky,1.2)+arcPath([x,y],h*.96,-90,90,'#092d52cc',1,true)+
    (c===blue?at(x,y,p('M-20-4L-9-17L-2-8L-11 2ZM-12 6L-2 5L-7 17Z',grass),h/23):'');
  const stars=()=>b(17,17,326,122,night)+specks(67,26,27,307,107);
  const lunarDisc=(x,y,h,angle)=>{
    const u=(angle%360+360)%360,f=cos(u),wax=u<180?1:0;
    const edge='M'+x+' '+(y-h)+'a'+h+' '+h+' 0 0 '+wax+' 0 '+2*h;
    const cut=Math.abs(f)<.0001?'v'+(-2*h):'a'+Math.abs(h*f)+' '+h+' 0 0 '+(f>0?1-wax:wax)+' 0 '+(-2*h);
    return d(x,y,h,'#263c53','#dae7ec88',1)+(u===0?'':u===180?d(x,y,h,sun):p(edge+cut+'Z',sun));
  };
  const lightPaths=(v,moonFirst,labels=true)=>{
    const h=23,x=moonFirst?259:158,m=moonFirst?166:267,y=79+v;
    const block=moonFirst?9:h,cy=moonFirst?y:79,tip=moonFirst?302:335;
    return stars()+bulb(50,79,23)+r(3,j=>arrow([82,60+j*19],[116,60+j*19],gold))+
      polygon([[157,cy-block],[tip,cy-block],[tip,cy+block],[157,cy+block]],'#061827bb',muted,1)+globe(x,79,h)+
      globe(m,y,9,sun)+(moonFirst?
        (Math.abs(v)<=32?l(x-14,79+Math.max(-19,Math.min(19,v)),x-9,79+Math.max(-19,Math.min(19,v)),ink,5):''):
        shade(.91,r(18,j=>{const q=y-8.5+j,e=Math.sqrt(81-(8.5-j)**2);return Math.abs(q-79)<h?l(m-e,q,m+e,q,'#251b29',1.24):''})))+
      (labels?metric(x,123,'地球',blue,70)+txt(53,126,'太阳',56,paper):'')+
      (moonFirst?'':metric(218,128,'地影',deep,61));
  };
  drawLab('science.earth-interior-layers-model','剖开地球找圈层','从表面向地心拖动探针，切换外壳厚度和颜色，检查哪些特征是模型约定。',[R('向内',0,58,19,'格'),C('厚度',['夸张','减薄'],1),C('配色',['甲','乙'])],(v,k,z)=>{
    const shell=k?3:13,a=v<shell?0:v<27?1:2;
    return [b(17,17,326,122,ice)+d(107,78,58,z?teal:oak)+d(107,78,58-shell,z?pool:ochreLight)+d(107,78,31,z?blue:coral)+
      d(107,78,15,z?deep:gold)+l(107,78,165,78,ink,2)+xdrag(165-v,78,-1)+
      r(3,j=>tap(0,[1,19,43][j],tile(199,27+j*34,131,29,['地壳','地幔','地核'][j],j===a?gold:paper))),
      '探针位于'+['外层地壳','中间地幔','内部地核'][a]+'。颜色和格数是示意。','薄外壳更能表现相对厚薄，但不是等比例，也不代表真实材料和颜色。'];
  });
  drawLab('science.eclipse-alignment-and-forecast-evidence','满月经过地影的两条路线','上下拖动月球，比较甲、乙两条路径。切换当地地平线，区分发生与本地能看到。侧面光路示意，月球向阳半球的明暗不等于地面所见的月相。',[R('偏离影心',-43,43,-36,'格'),C('当地月球',['在地平线上','在地平线下'])],(v,k)=>{
    const h=Math.abs(v),s=h<32;
    return [lightPaths(v,false)+l(221,43,315,43,paper,1.2,'4 5')+l(221,79,315,79,grey,1.2,'5 4')+
      txt(209,46,'甲',22,paper,13)+txt(209,82,'乙',22,paper,13)+vdrag(322,79+v,1,d(267,79+v,16,'transparent'))+metric(122,33,k?'本地不可见':'月在地平线以上',sea,131),
      (s?h<=14?'月球在图示地影中。':'月面有一部分进入地影。':'月球未进入图示地影。')+(k?'即使有食，当地也不能看见。':'判断能否看见还要核对实际时刻。'),
      '满月只是条件之一，甲错开地影，乙穿过地影。示意忽略半影和大气。'];
  });
  drawLab('science.eclipse-sun-earth-moon-alignment','用影子区分三种现象','点选模型，再改变月球高度。看普通上弦、日食和月食各自需要哪种解释。仅适用于屏幕示意。',[C('位置',['月球在中间','地球在中间','上弦']),R('月球偏移',-40,40,0,'格',4)],(v,k)=>{
    return [(v===2?stars()+bulb(48,65,20)+arrow([84,65],[123,65],gold)+globe(161,65,21)+globe(161,117,10,sun)+
      lunarDisc(278,74,34,90)+metric(277,126,'所见亮部',deep,94)+txt(185,30,'俯视 · 高度另计',129,paper,12):
      lightPaths(k,v===0))+vdrag(324,77+k,1,'',1),
      v===2?'普通上弦由观察方向决定。右图是理想半月，忽略高度差。':Math.abs(k)>=32?'两球错开，没有遮光重叠。':
       v===0?'图中日、月、地依次排列，地面一部分进入月影。':'地球挡在中间且月球进入地影。',
      '上弦月的暗部通常不是地影。此模型用平行光简化，未描绘半影。'];
  });
  drawLab('science.find-north-polaris-sky-anchor','沿斗口量五段','沿 B 经 A 向前拖，比较甲、乙、丙的位置。云遮住基准星时，还能只凭亮度确认吗？',[R('从 A 延长',0,6,3,'段'),C('天气',['清楚','云遮'])],(v,k)=>{
    const P=(x,y)=>[53+x*.78,4+y*.78],A=P(140,97),B=P(120,107),Q=i=>addV(A,times(sub(A,B),i)),M=Q(v);
    return [stars()+[[240,47],[40,147],[195,160]].map(([a,w],i)=>{const [x,y]=P(a,w);const star=d(x,y,4.3,gold)+txt(x+17,y+4,charName(i),20,paper,13);return i?star:tap(0,5,star+d(x,y,15,'transparent'));}).join('')+
      (k?cloud(154,99,2.56):seg(B,M,gold,2)+r(v+1,i=>d(...Q(i),i?2.3:4.1,paper))+d(...B,4.1,paper)+txt(A[0]+7,A[1]+21,'A',25,paper)+txt(B[0]-10,B[1]+19,'B',25,paper))+
      xdrag(...M,15.6),k?'关键两星被挡住，应记录资料不足。':'从 A 延伸 '+v+' 个星距。'+(v===5?'到达甲附近。':'比较与五段的距离。'),
      '按 B 到 A 继续延长约五倍星距，甲最符合。辨认后可作近似北向参考。'];
  });
  const phases=(v,days,angles,blank=-1,labels=days.map(x=>x+'日'))=>r(3,j=>moodCard(0,v,j,20+j*108,18,103,120,at(72+108*j,64,
    (blank===j?cloud(0,5,1.66):lunarDisc(0,0,32,angles[j]))+metric(0,55,labels[j],v===j?jade:deep,88)),night));
  drawLab('science.lunar-calendar-and-phase-cycle','在农历月上找节日','拖动日期或点击节日卡，比较朔和望。图示按一个月近似，不代表具体年份的实测月相。',[R('农历日',1,30,15,'日'),C('月份',['正月','八月'])],(v,k)=>{
    return [stars()+lunarDisc(93,81,48,(v-1)*360/29.53)+
      tap(0,1,miniButton(251,44,k?'八月初一':'春节 · 初一',v===1,150))+
      tap(0,15,miniButton(251,78,k?'中秋 · 十五':'元宵 · 十五',v===15,150))+txt(253,117,'农历 '+v+' 日',127,paper)+xdrag(43+(v-1)*9.4,136,9.4),
      v===1?'初一接近朔，通常看不见受光面。':Math.abs(v-15)<=1?'十五前后接近满月。':'月相周期约一个月。农历小月没有三十。',
      '春节农历初一，元宵正月十五，中秋八月十五。具体满月时刻会变化。'];
  });
  drawLab('science.month-phase-log-sequence','亮面先变多还是变少','点三次记录，再把中间一天改成阴天或遮住日期。未观察到的一天不能画成新月。',[C('记录',['第一张','第二张','第三张']),C('线索',['完整','阴天','无日期'])],(v,k)=>{
    return [phases(v,[3,8,11],[47,90,146],k===1?1:-1,k===2?['?','?','?']:undefined),
      k===2?'日期缺失，不能从摆放次序认定变化方向。':k===1&&v===1?'8 日阴天，未记录到形状。':['3 日细月牙。','8 日接近半圆。','11 日较圆。'][v],
      '有日期的 3 日和 11 日支持亮部增加，未知形状不能代填。'];
  });
  drawLab('science.moon-phase-viewing-geometry','绕着受光球走一圈','拖动观察点或角度，比较固定受光半球和观察者眼中的亮面。此图没有地球遮光。',[R('观察角',0,360,60,'°',5)],v=>{
    const Q=a=>[127+60*cos(a),78+50*sin(a)],P=Q(v),s=Array.from({length:73},(_,j)=>j*5);
    return [stars()+r(3,j=>arrow([27,55+j*21],[77,55+j*21],gold))+oval(127,78,60,50,'none',grey,1.3)+
      globe(127,78,29,sun)+wire([[127,78],P],teal,2,'3 3')+waypoints(s.map(Q),s,eye(...P,.91)+d(...P,18,'transparent'))+
      lunarDisc(267,72,41,v)+metric(266,126,'可见亮部 '+fmt((1-cos(v))*50,1)+'%',teal,140),
      '可见圆盘约 '+fmt((1-cos(v))*50,1)+'% 明亮。朝向灯的半球不变，只改变观察位置。',
      '面对受光一侧可见近整圆，侧看约一半。亮部方向按示意图约定绘制。'];
  });
  drawLab('science.moon-shapes-and-lunar-dates','把观察时间写进月相日志','点击不同农历日，切换天气，保留日期和观察时段。阴天没有观察就不补画。',[C('日记',['初三','十五','廿三']),C('天气',['晴朗','云多'])],(v,k)=>{
    return [phases(v,[],[38,173,269],k?v:-1,['初三·傍晚','十五·夜间','廿三·早晨']),
      k?'保留本次日期和时段，写云多、未观察到月亮形状。':['初三傍晚的细弯亮部。','十五夜间接近整圆。','廿三早晨约半圆。'][v],
      '日志还应写实际公历日期。图示不对应特定年份，实测情况以当天记录为准。'];
  });
  drawLab('science.moon-visible-shape-by-date','三段记录里哪两张可比','点图比较前后亮部，换一组有缺测的记录，看看哪一天不能比较。',[C('记录',['早','中','晚'],2),C('材料',['上半月','下半月','周记录'])],(v,k)=>{
    return [phases(v,[],[[37,67,101],[177,200,247],[47,0,121]][k],k?1:-1,[['初三','初六','初九'],['十五','十八','廿一'],['周二','周四','周日']][k]),
      k&&v===1?'云多未见，只有首尾两张图可以比较。':k===1?'二十一的亮部小于十五。':k?'周日亮部较周二宽。':'初三细弯，初六变宽，初九已超过半圆。',
      '缺测不画黑圆。只比较日志中可靠见到的亮部形状。'];
  });
  // North-facing constellation dials rotate counterclockwise as time advances.
  const skyWheel=(x,y,angle,h=1,reference=false,live=false)=>{
    const pts=[[13,-40],[25,-27],[37,-33],[32,-44],[42,-43],[50,-35],[54,-26]];
    const moved=pts.map(([x,y])=>[x*.78,y*.78]);
    return at(x,y,(reference?'':d(0,0,55,night,grey,1.5)+r(24,j=>seg(polar([0,0],j%3?51:47,15*j),polar([0,0],54,15*j),muted,1.3))+d(0,0,3,gold))+
      at(0,0,wire([...moved.slice(0,4),moved[0]],reference&&!live?muted:gold,1.5)+wire(moved.slice(3),reference&&!live?muted:gold,1.6)+
      moved.map(P=>d(...P,2.8,reference&&!live?muted:paper)).join(''),1,-angle),h);
  };
  drawLab('science.read-planisphere-date-time-and-facing-direction','日期盘和方向标记','拖动日期让 12 日对准指定月份，调整时间和面向。目标为 10 月 12 日 20 时面南。仅演示校准步骤。',[R('月份',9,11,9,'月'),C('时间',['19时','20时','21时'],1),C('面向',['北','南'])],(v,k,z)=>{
    const a=(v-10)*30+(k-1)*15;
    return [stars()+skyWheel(101,76,a+(z?180:0),.91)+b(45,121,112,18,deep)+txt(100,135,z?'面南':'面北',71,paper,13)+
      metric(254,37,v+' 月 12 日',teal,135)+metric(254,75,(k+19)+' 时',deep,123)+xdrag(213+42*(v-9),117,42),
      (v===10&&k===1?'日期与时刻相符。':'先把日期与时刻都对上。')+(z?'方向与南方标记一致。':'还要调整面向。'),
      '日期、时刻和朝向都要核对。图中星点是转盘标记，不作实景认星定位。'];
  });
  drawLab('science.r853.006','两只北天星盘能重合吗','左盘固定为四月 21 时，右盘拖动时刻、点按月份。灰线是左盘参照。每小时约 15°，每月约 30°。',[R('时刻',17,23,20,'时'),C('月份',['四月','五月','六月'],1)],(v,k)=>{
    const a=k*30+(v-21)*15;
    return [stars()+skyWheel(98,70,0,.91)+skyWheel(260,70,0,.91)+skyWheel(260,70,0,.91,true)+skyWheel(260,70,a,.91,true,true)+
      metric(97,128,'四月 21 时',teal,121)+metric(264,128,(k+4)+' 月 '+v+' 时',teal,116)+xdrag(199+20*(v-17),75,20),
      '日期贡献 '+k*30+'°，时刻贡献 '+(v-21)*15+'°。'+(a?'合计相对转角 '+a+'°。':'方向近似重合。'),
      '五月比四月多约 30°，提前两小时可抵消，所以五月 19 时接近四月 21 时。'];
  });
  drawLab('science.solar-lunar-eclipse-and-relative-motion','一圈轨道上谁挡住光','拖动月球绕地球一圈，把轨道切到穿过日地连线的理想位置，核对前后顺序。图为俯视示意，不预测日期。',[R('轨道角',0,360,180,'°',5),C('轨道条件',['相位点偏离','相位点对齐'],1)],(v,k)=>{
    const Q=a=>[202-89*cos(a),78+46*sin(a)],P=Q(v),s=Array.from({length:73},(_,j)=>j*5),near=(v%180===0);
    return [stars()+bulb(46,79,20)+r(3,j=>arrow([74,61+j*18],[95,61+j*18],gold))+
      oval(202,78,89,46,'none',smoke,1.3)+(near&&k?b(P[0]<202?112:202,P[0]<202?73:62,112,P[0]<202?10:32,'#031826ba',1):'')+
      globe(202,78,17)+waypoints(s.map(Q),s,(near&&k&&v===180?d(...P,8,'#50323f',warm,1.3):globe(...P,8,sun))+d(...P,17,'transparent'))+
      metric(53,124,near&&k?v===180?'月食':'日食':'未判食',deep,69),
      near?k?v===180?'太阳、地球、月球排成一线，月球进入地影。':'月球在中间，月影落向地球。':'投影相邻不等于空间重合，已设为上下错开。':'月球绕地公转约一个月。只有在日地连线附近并满足高度条件才可能发生食。',
      '图中只在完全对齐时演示两种食。直接使用屏幕模型辨别位置。'];
  });
  drawLab('science.venus-mercury-atmosphere-temperature-evidence','近的一定更热吗','点两颗行星的图示位置，先按距离提出预测，再叠加题给的平均表面温度。',[C('行星',['水星','金星']),C('资料',['太阳距离','平均温度'],1)],(v,k)=>{
    return [stars()+bulb(40,77,17)+l(42,77,314,77,muted,1.1)+
      r(2,j=>{const x=40+[58,108][j]*2.16;
        return tap(0,j,d(x,77,j?22:14,j?ochreLight:grey)+d(x,77,28,'transparent',v===j?gold:muted,v===j?3:1)+
         txt(x,38,k?['167 ℃','464 ℃'][j]:['5800','10800'][j],92,paper)+metric(x,121,j?'金星':'水星',deep,89));}),
      k?'水星约 167 ℃，金星约 464 ℃。较近的水星反而低约 297 ℃。':
      '平均距离单位为万千米，水星 5800，金星 10800。若只看距离会预测水星更热。',
      '同类平均温度记录提供反例，还要考察大气等因素。行星大小不按比例。'];
  });
  const tideLine=(samples,labels,v,lo,hi,unit,index=0,N=samples.length-1)=>{
    const X=i=>42+211*i/(samples.length-1),Y=n=>97-(n-lo)/(hi-lo)*61;
    const pts=samples.map((q,j)=>[X(j),Y(q)]),y=Y(samples[v]);
    return [chartBG(19,18,247,118)+l(35,97,252,97,grey,1)+wire(pts,sea,2.6)+
      pts.map(([x,y],i)=>tap(index,i*N/(samples.length-1),d(x,y,4,blue)+d(x,y,12,'transparent')+txt(x,115,labels[i],26,deep,12))).join('')+
      xdrag(X(v),y,211/N,'',index)+b(281,31,48,66,ice,2,deep)+b(282,y,46,97-y,water,1)+r(6,j=>l(283,41+j*9,292,41+j*9,ink,1))+
      txt(305,114,samples[v],60,deep,14)+txt(305,131,unit,58,deep,12)+txt(131,134,'时刻',88,deep,11),
      v?fixed(samples[v]-samples[v-1]):null];
  };
  drawLab('science.ephemeral-tide-repeat-record','把潮位记录连起来','横拖读数点，切换同站读数和另一道题的码头数据。找相邻两个记录高点。折线只连接样点。',[R('进度',0,24,12,'格'),C('数据',['码头周期','鲗鱼涌局部'])],(v,k)=>{
    const a=k?[196,172,147,124,110,109,120]:[1,2,3,2,1,2,3,2,1],n=Math.round(v/(k?4:3)),lab=a.map((_,i)=>k?i+8:(6+3*i)%24);
    const [g,delta]=tideLine(a,lab,n,k?90:0,k?210:3.5,k?'厘米':'米',0,24);
    return [g,'第 '+(n+1)+' 个读数为 '+a[n]+(k?' 厘米。':' 米。')+(n?'与上一点相比'+(delta>0?'上升 ':'下降 ')+Math.abs(delta)+(k?' 厘米。':' 米。'):'这是起点。'),
      '码头两个 3 米记录相隔 12 小时。这不代表所有地方潮汐间隔都精确相同。鲗鱼涌 8 时到 11 时下降 72 厘米。'];
  });
  drawLab('science.r835.004','潮位最高点能精确到整点吗','点当天两个观测时段，横拖查看鲗鱼涌站 2023 年 6 月 1 日整点记录。连线只帮助看顺序。',[C('时段',['11至14时','18至20时']),R('区间内进度',0,6,4)],(v,k)=>{
    const a=v?[1600,1680,1640]:[1240,1100,1090,1200],labels=v?[18,19,20]:[11,12,13,14],n=Math.round(k*(a.length-1)/6);
    const g=tideLine(a,labels,n,v?1570:1060,v?1710:1290,'毫米',1,6)[0];
    return [g,labels[n]+' 时为 '+a[n]+' 毫米。'+(v?'这三个整点中 19 时最高。':'13 至 14 时回升 110 毫米。'),
      '相邻整点之间可能存在更高或更低水位，不能由三次整点记录确定全天峰值时刻。'];
  });
  drawLab('science.read-daylight-hours-from-log','白昼从哪一刻量到哪一刻','拖动日出与日落两个端点，比较同地点记录。另有两组日历的分钟变化可叠加。',[R('日出时',5,7,6,'时'),R('日落时',17,19,18,'时'),C('叠加',['不变','同早8分','早8与早3'])],(v,k,z)=>{
    const start=60*v-(z?8:0),end=60*k-(z===1?8:z?3:0),span=end-start,X=v=>40+(v-240)/3.5;
    return [stars()+b(X(start),55,X(end)-X(start),31,gold,2)+bulb(X((start+end)/2),70,10)+
      r(5,i=>txt(X(240*(i+1)),109,4+4*i,33,paper,12))+xdrag(X(start),71,60/3.5)+xdrag(X(end),71,60/3.5,'',1)+
      metric(76,34,timer(start)+' 出',teal,103)+metric(274,34,timer(end)+' 落',teal,103)+metric(178,126,Math.floor(span/60)+' 小时 '+span%60+' 分',deep,150),
      '白昼为 '+Math.floor(span/60)+' 小时 '+span%60+' 分钟。'+(z===2?'日出早 8 分，日落早 3 分，比原来长 5 分。':z?'两个时刻同时提前，时长不变。':'直接求日落和日出之差。'),
      '6 时到 18 时是 12 小时，5 时到 19 时是 14 小时。'];
  });
  // The leaf series, paper gliders and circulation diagrams are classroom
  // illustrations. No rate, environmental measurement or mechanism is
  // inferred from an unobserved interval.
  const dryLeaf=(x,y,step,h=1)=>at(x,y,
    p('M-49 13Q-21-44 48-7Q27 39-49 13Z',step===2?'#f5e7cd88':ochreLight,step===2?rock:clay,1)+
    (step?r(step===1?5:17,i=>d(-34+13*i%69,3+16*sin(43*i),4+i%5,sun)):'')+
    l(-56,15,43,-7,clay,2.2)+r(5,i=>at(-31+14*i,10-i*3,wire([[2,0],[9,-12],[12,-17]],clay,1.2)+l(1,0,15,9,oak,1.3)))+
    (step?r(3*step,i=>at(9+i*11%39,21+i*17%9,p('M0 0L5 3H-3Z',clay))):''),h);
  const plume=(x,y,h=1)=>at(x,y,r(12,i=>seg([0,-11],polar([0,-11],23,-166+i*14),grey,1.6))+
    l(0,-11,0,11,deep,1.4)+oval(0,12,4,8,clay),h);
  const burr=(x,y,h=1)=>at(x,y,oval(0,0,16,21,leaf,clay,1)+r(12,i=>at(0,0,stroked('M0-13L0-21Q2-31 6-22',oak,1.6),1,i*30)),h);
  const drift=(x,y,h=1)=>at(x,y,oval(0,0,19,12,clay)+l(-11,-5,8,1,warm)+swell(-28,4,4),h);
  drawLab('science.food-waste-decomposition-record','这片叶子还在原位吗','点画面前后对照，再检查位置标记和日期。失去位置线索以后，还能把消失解释成分解吗？',[C('记录',['起初','两周后'],1),C('标记',['保留','未找到'])],(v,k)=>{
    return [twin(v,(x,j)=>b(x-71,26,142,78,sun)+(j&&k?wind(x,64,1.4):dryLeaf(x,65,j,1.15)+siteTag(x-55,42,'甲'))+
      footer(x,j?'两周后':'起初',115)),
      v?k?'原叶没有在原位找到，吹走等解释不能排除。':'同一位置看到边缘缺损和碎片。':'起初叶片完整，记录位置。',
      '一眼看到碎片不能反推出分解用时，样品身份、位置和时间都需要记录。'];
  });
  drawLab('science.r835.083','留下来的叶脉','拖动照片序列，把叶脉和叶脉之间的部分分别标出来。两栏对应同一片叶的起始照和复查照。',[R('照片',1,3,2,'张'),C('标注',['叶脉','叶片'])],(v,k)=>{
    return [halves(sun,sun)+dryLeaf(96,76,0,1.37)+dryLeaf(266,76,v-1,1.38)+
      r(2,j=>arrow([94+164*j,32],[93+164*j,k?58:76],k?plum:jade))+metric(91,117,'起始照',deep,93)+
      metric(264,117,['起初','有缺口','部分叶脉'][v-1],teal,111)+xdrag(68+(v-1)*111,141,111),
      ['叶脉之间的部分完整。','可见部分缺口。','叶脉之间的部分明显减少。'][v-1],'照片显示形态变化，不能单凭破洞认定具体是哪种生物造成。'];
  });
  drawLab('science.fruit-structure-and-dispersal-models','同高释放的两枚纸模型','拖动播放进度，比较两枚纸模型。换左侧起始高度，看看比较条件是否还相同。只显示示例轨迹。',[R('进度',0,100,44,'%'),C('起点',['同高','左侧低'])],(v,k)=>{
    const A=43+(k?21:0),q=Math.min(v/58,1);
    return [halves(ice,sky)+l(24,119,334,119,oak,4)+l(27,43,330,43,muted,1,'3 4')+
      wire([[39,A],[136,110]],grey,1.4,'4 5')+wire([[211,43],[257,110]],grey,1.4,'4 5')+
      plume(39+v*.97,A+(102-A)*v/100,.81)+oval(211+46*q,43+67*q,5,9,clay)+
      metric(102,31,'有翼',sea,65)+metric(287,31,'无翼',deep,69)+xdrag(45+v*2.67,133,2.67),
      k?'起点不同，不能把差异只归因于纸翼。':v<58?'同高、同纸材，比较乙先接近地面的趋势。':'示例中无翼者先落地，纸翼可能延长滞空时间。',
      '控制其他条件，比较有翼与无翼。模型表现提示可能性，不能代替真实传播记录。'];
  });
  drawLab('science.seed-dispersal-structure','绒毛、小钩与漂浮','点结构，再拖动情境示意。切换“只看结构”，检查哪些信息不能直接确定。',[C('结构',['绒毛','小钩','浮果']),R('过程',0,100,37,'%'),C('证据',['加上情境','只看结构'])],(v,k,z)=>{
    const x=z?180:73+2.09*k,y=v===0?70+.21*k:79;
    return [landscape()+(!z?[wind(55,48,1.1),b(x-47,34,83,80,warm)+r(10,i=>l(x-43+8*i,36,x-31+8*i,109,clay,1)),
      b(17,78,326,61,water)+swell(55,105,11)][v]:'')+[plume(x,y,1.21),burr(x,y,1.08),drift(x,y,1.49)][v]+xdrag(73+2.09*k,128,2.09,'',1),
      ['绒毛容易受风带动。','钩状结构可能挂在衣物或毛上。','漂浮是随水迁移的可能线索。'][v]+(z?'不能确定已经发生传播。':'画面演示一种可能去向。'),
      '附着果实可能帮助传播种子。花间传递花粉属于传粉，要分开。'];
  });
  drawLab('science.infectious-disease-three-links','图解三个概念位置','点三个概念格核读资料。换到“记录完整度”，看看资料缺一份时哪些说法仍不能确认。只作名词辨析。',[C('概念',['来源','途径','人群']),C('材料',['三栏齐','中栏缺'])],(v,k)=>{
    const name=['传染源','传播途径','易感人群'];
    return [three(v,(x,j)=>(k&&j===1?txt(x,76,'?',45,plum,29):[scroll(x,64,1.06),arrow([x-31,62],[x+32,62],deep)+eye(x,86,.93),
      r(3,i=>person(x-24+i*24,95,shades[i],i===1?1.41:.97))][j])+footer(x,name[j],89)),
      (k&&v===1?'中间栏缺失，无法核对该项。':['关注来源，区分传染源与病原体。','关注途径，预防行为另列。','易感人群指对某种传染病缺少免疫力的人群。'][v]),
      '按课程概念区分传染源、传播途径、易感人群。资料漏记不代表实际不存在。'];
  });
  drawLab('science.junior-hormones-and-targets','同一器官的两条路径','横拖标记，分别沿血液和导管追踪。分泌物、去向和作用是否混在了一起？路径为概念示意。',[R('路径',0,100,61,'%'),C('追踪',['胰岛素','胰液'])],(v,k)=>{
    const a=[62,78],z=[218,k?108:48],P=mix(a,z,v/100);
    return [b(17,17,326,122,ice)+r(2,j=>wire([a,[218,j?108:48]],j?sea:rasp,11)+arrow([182,j?101:55],[201,j?105:51],paper))+
      r(12,j=>d(41+(j*17%54),56+37*sin(j*59)*.45+21,8,ochreLight,clay,1))+
      barLabel(71,k?'胰腺细胞':'胰岛',94)+metric(284,36,'经血液',rasp,110)+metric(284,120,'经导管',sea,105)+
      xdrag(...P,1.56),k?'胰液经导管进入十二指肠。':'胰岛素进入血液，作用于能响应的部位，参与降低血糖。','激素的运输路径与外分泌导管不同，图线也不代表神经。'];
  });
  drawLab('science.microbes-roles-from-known-examples','三份资料的结果','点资料图，看文字记录属于食物制作、分解还是变质。隐藏记录后，判断图片能否直接说明原因。',[C('记录',['酸奶','枯叶','面包']),C('证据',['已给说明','隐藏文字'])],(v,k)=>{
    return [three(v,(x,j)=>[b(x-24,43,49,47,paper,4,deep)+b(x-28,37,57,10,teal)+d(x,67,12,water),
      dryLeaf(x,70,2,.81),loaf(x,66,1.88)+r(5,i=>d(x-18+8*i,63+10*sin(i*63),5,teal))][j]+footer(x,k?'待核':['食物制作','落叶分解','变质'][j],87,k?plum:deep)),
      k?'只有图像，不能判断是否有微生物参与。':['这份资料说明有微生物参与食物形成。','资料记录微生物参与分解。','记录指向食物变质。'][v],
      '按给出的具体结果归类，微小与有无作用是两个问题。'];
  });
  drawLab('science.nitrogen-cycle-land-water-air','沿着氮的去向走','拖动氮元素标记，到土壤处分路。箭头表示元素去向，不代表所有植物都能直接利用空气中的氮气。',[R('路径进度',0,100,39,'%'),C('去向',['生物循环','回到空气','进入水体'])],(v,k)=>{
    const soil=[113,107],paths=[[[57,60],soil,[160,51],[243,63],[217,103],soil],[[57,60],soil,[196,101],[268,41]],[[57,60],soil,[211,111],[309,96]]],track=paths[k];
    const P=traverse(track,track.map((_,i)=>100*i/(track.length-1)),v);
    return [landscape()+b(17,93,265,45,warm)+smallStem(157,90)+sheep(240,60,.78)+b(281,89,62,49,water)+metric(67,30,'大气',sea,76)+
      metric(67,122,'土壤',clay,79)+wire(track,deep,2.3,'6 3')+arrow(track.at(-2),track.at(-1),deep)+waypoints(track,track.map((_,i)=>100*i/(track.length-1)),siteTag(...P,'N',coral)+d(...P,18,'transparent')),
      '空气中的氮先经固氮转化。'+['再经根吸收、动物取食，部分经分解回到土壤。','土壤中的部分氮经转化回到大气。','径流可把含氮物质带入水体。'][k],
      '转移不等于消失，空气、土壤、生物和水体需要分别记账。'];
  });
  const clip=(x,y,h=1,c=deep)=>at(x,y,stroked('M5-3V8Q5 13 0 13Q-6 13-6 7V-7Q-6-16 2-15Q9-15 9-8V8M1 2V-7Q1-10 4-9',c,2.1),h);
  const magnet=(x,y,h=1)=>at(x,y,b(-31,-10,32,20,coral,2)+b(0,-10,31,20,blue,2)+txt(-17,4,'N',24,paper,12)+txt(16,4,'S',24,paper,12),h);
  drawLab('science.magnetic-chain-retention-after-removal','磁铁离开后，夹子还连着吗','拖动磁铁移开，对照夹子串的两段记录。上夹固定，动画表示先后，不表示吸力随距离的精确关系。',[R('移开进度',0,100,54,'%'),C('记录',['随即落下','短暂保持'])],(v,k)=>{
    const fall=Math.max(0,Math.min(1,(v-(k?76:39))/20));
    return [b(17,17,326,122,ice)+l(42,57,190,57,oak,5)+clip(181,70,1,blue)+at(181+19*fall,96+27*fall*fall,clip(0,0,1,teal),1,79*fall)+
      b(54,131,251,5,warm)+metric(92,93,'上夹固定',deep,92)+txt(258,75,fall?'已分开':'仍连接',106)+
      xdrag(193+1.08*v,31,1.08,magnet(164+1.08*v,31)),
      fall?'下夹脱开，只说明吸力不足以悬挂它。':v<36?'上夹在外磁铁影响下吸住下夹。':'下夹仍暂时连着，可比较保持时间。',
      '重物掉下不能证明完全没有磁性，可核对同类夹子的轻小物件对照记录。'];
  });
  drawLab('science.r835.005','相同的钢夹和两种试件','点试件，再按记录顺序回看三次结果。两夹开始都吸不起小铁片，只有甲曾靠近磁铁。',[R('试次',1,3,2,'次'),C('物件',['轻铁屑','重铁钉'])],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>at(95+166*j,0,barLabel(0,j?'乙 · 未靠近':'甲 · 曾靠近')+clip(-23,63,1.2)+
      (k?l(-35,100,2,100,ink,5)+l(-36,94,-36,105,ink,4):b(-29,j?100:81,14,5,clay))+
      r(3,i=>siteTag(32,53+i*28,i<v?k||j?'×':'✓':'·',i<v?deep:muted))+l(-51,109,10,109,oak,4)))+
      xdrag(52+(v-1)*124,133,124),
      k?'两夹在已查看的 '+v+' 次都没吸起重铁钉。':'已看 '+v+' 次，甲每次能吸住轻铁屑，乙不能。','三次记录支持甲仍有微弱吸引作用，不能推出能吸起任意重物。'];
  });
  // Neutral arc of constant length. The upper and lower surface distances
  // differ by their offsets from the centre of curvature. Bending is enlarged.
  const beam=(a,sel=0,measure=false)=>{
    const phi=a*.0054,R=phi?121/phi:0;
    const coord=(f,h)=>phi?[180+(R+h)*sin(f*phi/rad),78+(R+h)*cos(f*phi/rad)-R*cos(phi/rad)]:[180+121*f,78+h];
    const row=h=>Array.from({length:25},(_,i)=>coord((i-12)/12,h)),center=coord(0,-15);
    return b(17,17,326,122,ice)+polygon([...row(-15),...row(15).reverse()],warm,clay,1.7)+
      r(2,j=>{const [x,y]=coord(j?1:-1,15);
        return at(x,y,p('M0 0L-16 25H16Z',grey,deep,1.3)+l(-20,25,20,25,ink,3));})+
      wire(row(0),clay,1.1,'5 6')+r(2,j=>r(9,i=>d(...coord((i-4)*.21,j?12:-12),j===sel?4.5:3,j?plum:deep)))+
      arrow([180,25],center,coral)+vdrag(180,center[1]-11,.31)+
      metric(84,32,measure?'上侧':'上排 · 蓝',deep,101)+metric(276,32,measure?'下侧':'下排 · 紫',plum,101);
  };
  drawLab('science.read-compression-and-extension-in-a-simply-supported-beam','两端支承，跨中下弯','竖拖中间的力箭头。观察同一排相邻标点沿梁面的距离，把整体位移与局部变形分开。弯曲放大显示。',[R('弯曲示意',0,100,57,'%'),C('观察',['上排','下排'])],(v,k)=>{
    return [beam(v,k),!v?'梁尚未弯曲。':k?'下排在外侧，同一段标记间距比原来大，受拉。':'上排在内侧，同一段标记间距比原来小，受压。',
      '只讨论两端支承、跨中下弯的中间部分。观察标点之间距离，不以标点是否下移判断。'];
  });
  drawLab('science.r835.121','原长不同，怎样判断受拉','上下拖动横梁，切换两组原始间距。读数按两次记录之间插值，画面放大变形。',[R('记录进度',0,100,100,'%',10),C('初值',['均为50','60与40'])],(v,k)=>{
    const t=v/100,A=k?60:50,B=k?40:50;
    return [beam(v,0,true)+metric(79,52,A+' → '+fixed(A-t)+' mm',deep,117)+metric(281,52,B+' → '+fixed(B+t)+' mm',plum,117),
      '上侧 '+A+' → '+fixed(A-t)+' 毫米，下侧 '+B+' → '+fixed(B+t)+' 毫米。'+(v?'上侧缩短、下侧伸长。':'此时是原长。'),
      '即使 59 大于 41，也要各自和原长比。上侧 60 变 59，仍是受压。'];
  });
  drawLab('science.stable-support-footprint-lean','重力线落在支撑面内吗','左右拖动模型倾角。切换重块高度和底座宽度，比较重力线是否越过支点。示意绕边缘倾斜，忽略滑动。',[R('向右倾',0,44,24,'°',2),C('重心位置',['低位','高位'],1),C('底座',['窄','宽'])],(v,k,z)=>{
    const w=z?43:23,h=k?72:26,x=184+w,P=[x-w*cos(v)+h*sin(v),128-w*sin(v)-h*cos(v)],dx=P[0]-x;
    return [b(17,17,326,122,ice)+l(37,129,324,129,ink,3)+l(x-2*w,130,x,130,teal,7)+
      at(x,128,b(-2*w,-9,2*w,9,clay,2)+b(-w-12,-85,24,77,water,2,deep)+b(-w-16,-h-9,32,18,ink),1,v)+
      arrow(P,[P[0],134],dx>0?coral:jade)+d(...P,6,gold,ink)+d(x,128,5,coral)+xdrag(P[0],P[1],1.05)+
      metric(87,37,dx>0?'越过支点':'未越过支点',dx>0?plum:jade,123),
      '重力线'+(dx>0?'在右支点外侧，重力使它继续向右翻。':'未越过右支点。')+'模型以黄点表示整体重心。',
      '同角度比较，重心降低或支撑面变宽可以增加稳定余量。'];
  });
  const toy=(x,y,angle,offset,block=true,h=1)=>{
    const u=x+30*angle*rad*h,g=[u-offset*sin(angle)*h,y+offset*cos(angle)*h];
    return at(u,y,d(0,0,30,paper,ink,1.7)+p('M-29 5H29A30 30 0 0 1-29 5Z',teal)+face(0,-34,1.46)+
      (block?b(-11,offset-6,22,12,ink):'')+d(0,offset,4,gold,ink),h,angle)+
      l(g[0],g[1],g[0],y+30*h,plum,1.8,'2 4')+d(u,y+30*h,3.5,coral);
  };
  drawLab('science.toy-restores-upright-from-a-rounded-weighted-base','不倒翁的重心为什么抬高','拖到同一倾角，再比较低配重和居中配重。红点是接触点，黄点代表总重心。圆底作无滑动近似。',[R('倾角',-55,55,30,'°',5),C('重心',['圆心下方','圆心处'])],(v,k)=>{
    const h=k?0:19;
    return [b(17,17,326,122,ice)+l(34,121,325,121,oak,4)+toy(148,91,v,h)+
      l(77,91+h,212,91+h,grey,1.2,'4 4')+metric(278,49,k?'同高':'下置',teal,88)+
      xdrag(148+v*1.19,32,1.19),
      !v?'直立时重力线经过接触点。':k?'理想重心在圆心，倾斜时高度不变，重力没有回复作用。':'倾斜时低重心升高，重力线偏离接触点，产生回正趋势。',
      '相同外形与初始倾角比较，底部配重让直立状态的重心更低。'];
  });
  drawLab('science.r835.059','谁会慢慢摇回来','拖动回放，比较相同圆底玩具放上、取下重块的结果。右侧假设取下后重心在圆心，摇动为慢放示意。',[R('回放',0,100,28,'%'),C('推斜方向',['向右','向左'])],(v,k)=>{
    const a=k?-38:38;
    return [halves(ice,mint)+r(2,j=>metric(98+166*j,31,j?'无重块':'有重块',j?deep:jade,111)+l(40+166*j,126,156+166*j,126,oak,4)+
      toy(98+166*j,99,j?a:a*cos(v*10.8)*(1-v/100)**2,j?0:18,!j,.9))+xdrag(41+v*2.78,137,2.78),
      '左边低重心玩具'+(v===100?'回到直立。':'逐渐摆回。')+'右边理想模型没有相同的回正趋势。','在同一平面，从相同倾角比较底部重块的作用。'];
  });
  drawLab('science.r835.071','塔没有压坏，算通过了吗','点三座塔，拖动载荷回放。积木数量相同，分别核对柱子是否弯塌、整体是否翻倒。',[C('模型',['甲塔','乙塔','丙塔']),R('回放',0,100,88,'%')],(v,k)=>{
    const f=Math.max(0,(k-30)/70);
    return [three(v,(x,j)=>at(x,110,l(-41,0,41,0,oak,4)+at(j===1?4:0,0,at(j===1?-19:0,0,
      r(2,i=>wire([[-19+38*i,0],[-19+38*i+(j===0?18*f:0),-25],[-19+38*i,-53+(j?0:27*f)]],sea,5))+
      at(0,-55+(j?0:27*f),b(-30,-6,60,8,clay,2)+r(3,i=>b(-17+i*12,-21,11,14,gold,1,deep)))),.86,j===1?24*f:0)+
      txt(0,21,charName(j),55)) )+xdrag(51+2.58*k,142,2.58,'',1),
      k<31?'暂未明显变形，继续回放。':['甲塔支柱弯塌。','乙塔柱子未压坏，整体失稳。','丙塔保持直立，柱子也完好。'][v],
      '承重和稳定性都要检查。三塔终态中只有丙满足两项要求。'];
  });
  drawLab('science.trace-deck-load-through-hangers-or-stays-to-supports','从桥面追到主缆或索塔','点桥型，再拖动圆点，跟随标记从桥面追踪一条传力路径。箭头次序仅说明构件关系。',[R('追踪',0,100,47,'%'),C('桥型',['斜拉桥','悬索桥'],1)],(v,k)=>{
    const Y=x=>65-(x-180)**2*.0036,arc=Array.from({length:41},(_,i)=>[88+4.6*i,Y(88+4.6*i)]);
    const A=[206,102],B=[206,Y(206)],T=[272,Y(272)],end=[324,102];
    const P=k?(v<30?mix(A,B,v/30):v<74?[206+(v-30)*1.5,Y(206+(v-30)*1.5)]:mix(T,end,(v-74)/26)):mix(A,T,v/100);
    return [landscape(17,17,326,122,sky,water)+l(28,102,332,102,clay,8)+r(2,j=>l(88+j*184,30,88+j*184,129,deep,8))+
      (k?wire([[36,102],...arc,end],ink,3)+r(9,i=>l(102+i*19.5,102,102+i*19.5,Y(102+i*19.5),deep,1.6)):
      r(2,j=>r(6,i=>l(88+184*j,Y(88),j?206+i*23:155-i*23,102,teal,2))))+
      (k?l(...A,...B,coral,3):seg(A,T,coral,3))+d(...P,7,gold,ink)+xdrag(51+v*2.58,131,2.58),
      k?'桥面经吊杆把荷载传给主缆，索塔和锚碇共同承重。':'斜拉索直接联系主梁和索塔。','仅看一根索不够，要沿连接关系确认桥型。'];
  });
  // Map symbols refer to observed conditions. Terrain sketches are
  // explanatory diagrams, not predictions or authorisations for fieldwork.
  drawLab('science.ocean-resources-and-shared-space','海湾图例会说什么','点选三个海区，切换手头的海图。同一格在不同图层上有不同含义。',[C('区域',['甲区','乙区','丙区']),C('海图',['海水利用图','勘察与管理图'])],(v,k)=>{
    const meanings=k?['发现海底石油','正在开采石油','鱼类保护区']:['海水淡化','海水养殖','潮汐发电'];
    return [three(v,(x,j)=>b(x-46,45,92,60,pool)+swell(x-38,54,5)+barLabel(x,charName(j)+'区',79)+
      at(x,80,k?[pin(0,18,'油',clay),wire([[-20,20],[-5,-16],[5,-16],[20,20]],ink,3)+l(-21,-9,17,-9,ink,4)+l(-24,19,24,19,ink,4),fish(0,0,.71)+oval(1,0,38,21,'none',jade,3)][j]:
       [drop([0,1],river,1.68),r(6,a=>l(-25+10*a,-17,-25+10*a,17,sea)+l(-25,-17+a*6.8,25,-17+a*6.8,sea)),p('M0-20L-16 4H-4L-9 21L14-5H3L10-20Z',gold,ochre,1.5)][j])+
      footer(x,v===j?meanings[j]:'点图例',91,v===j?jade:deep)),
      charName(v)+'区图示为'+meanings[v]+'。'+(k?['调查发现不等于正在开采。','只有这一区标明开采。','应按保护要求判断用途。']:['水滴代表淡水。','网格代表养殖。','闪电指向能源利用。'])[v],
      '第一张图上淡化和发电依次在甲、丙区。活动还受保护区、季节等条件约束。'];
  });
  drawLab('science.ocean-resources-and-sustainable-use','寻找会繁殖的资源','上下拖动潜水镜，再看各层的资源。分层只为定位例子，未表示真实分布深度。',[R('观察层',1,3,2,'')],v=>{
    const h=37+41*(v-1);
    return [halves(water,ice)+b(17,59,160,43,river,0)+b(17,100,160,39,deep,5)+swell(32,24,8)+arrow([40,36],[113,36],paper)+fish(84,79,.79)+
      r(7,j=>d(39+j*14,121+4*cos(66*j),7+j%3,rock,oak,.9))+vdrag(148,h,41,b(26,h-17,105,34,'#ffffff22',5,gold,2.5))+
      barLabel(263,['潮汐能','海鱼','海底矿产'][v-1])+at(262,78,[swell(-41,0,6,blue)+arrow([-36,-15],[36,-15],sea)+arrow([36,15],[-36,15],sea),
        r(6,j=>d(-52+7*j,-6+j%2*12,3.3,gold,ochre,1))+arrow([-8,0],[10,0])+fish(38,0,.55),
        r(6,j=>d(-42+16*j,9*sin(j*63),12,rock,clay,1.5)+d(-44+16*j,9*sin(j*63)-4,3,warm))][v-1])+footer(263,['涨落提供能量','生长与繁殖','锰结核'][v-1]),
      ['可利用的是海水潮汐运动的能量。','鱼群可以繁殖补充，过度捕捞仍会导致资源衰退。','锰结核富含多种金属。深海还面临高压、缺光等限制。'][v-1],
      '三例中海鱼是生物资源。禁渔期给繁殖和生长留下机会。'];
  });
  drawLab('science.quake-same-source-different-site-shaking','同一场地震的两份记录','切换证据，点选甲乙两地。曲线为同量程下的示意波形，不给出真实震级。',[C('记录',['仪器波形','只知房损','仅测甲地']),C('查看',['甲地','乙地'])],(v,k)=>{
    const plot=(x,j)=>l(x-67,75,x+67,75,smoke)+wire(Array.from({length:80},(_,a)=>[x-66+1.66*a,75+(j?12:29)*sin(a*65)*cos(a*2.1-86)]),j?river:coral,1.7);
    return [twin(k,(x,j)=>barLabel(x,charName(j)+'地 · 同次事件')+(v===1?hut(x,105,.82)+(j?'':wire([[x-4,68],[x+9,78],[x-4,89],[x+4,103]],coral,3)):
      v===2&&j?txt(x,81,'？',64,muted,23):plot(x,j))+footer(x,v===1?['旧房受损重','新房受损轻'][j]:v===2&&j?'缺记录':j?'振幅较小':'振幅较大'),1),
      charName(k)+'地。'+['两处震动记录不同，距离相近时还需核对场地和仪器设置。','房屋条件不同，损害轻重不能单独反推地面震动强弱。','只有甲的记录，不能替乙地估读强弱。'][v],
      '同一事件可在不同地点产生不同响应，应核对各点的实际记录。'];
  });
  drawLab('science.rock-formation-process-evidence','一块岩石的三条身世','选一条形成路径，拖动过程标记，观察碎屑、结晶或原有条带怎样改变。',[C('模型',['沉积固结','熔体冷却','原岩变质']),R('过程',0,100,72,'%')],(v,k)=>{
    const u=k/100;
    const slab=(x,f)=>b(x-67,46,134,59,[sand,coral,rock][v],3,oak,1)+[
      r(4,j=>r(9,a=>oval(x-58+a*14.5,54+j*(12+2*f)+sin(j*70+a*88)*3*(1-f),4.9+2.25*f,4+2.7*f,[oak,ochre,rock,clay][j]))),
      shade(f,b(x-67,46,134,59,smoke))+r(22,j=>at(x-59+j*19%118,54+j*13%43,p('M-7 0L-4-6L5-4L7 5L-5 6Z',j%2?grey:paper,deep,.75),f,j*35)),
      r(5,j=>wire(Array.from({length:30},(_,a)=>[x-64+4.4*a,54+j*11+6*f*sin(a*19+35*j)]),j%2?oak:chalk,4))][v];
    return [halves(ice,mint)+slab(97,0)+slab(263,u)+barLabel(97,['松散碎屑','熔融物','原有岩石'][v])+barLabel(263,['压紧与胶结','冷却时结晶','温压影响'][v])+arrow([158,73],[203,73],jade)+xdrag(55+k*2.5,124,2.5,'',1),
      '过程示意 '+k+'%。'+['碎屑间空隙缩小，在胶结物作用下逐渐成岩。','模型中的熔体逐渐冷却，晶体长大。','原岩的结构发生改变，无需整体熔化。'][v],
      '判断形成机制还要核对矿物、结构和来源。只凭颜色无法定类。'];
  });
  drawLab('science.seismic-wave-surface-model','纸标什么时候开始动','拖动扰动前沿，观察模型上的两面纸标。图中等距等时只用于均匀介质的示意。',[R('传播进度',0,100,49,'%')],v=>{
    const X=44+2.75*v,f=x=>X>=x&&X-x<=80?11*sin((X-x)*9)*sin((X-x)*2.25):0;
    return [b(17,17,326,122,ice)+wire(Array.from({length:149},(_,i)=>[33+2*i,78+f(33+2*i)]),sea,6)+
      r(2,j=>{const x=[121,242][j];return flag(x,78+f(x),1,X>=x?orange:smoke)+footer(x,(j?'远点':'近点')+(X>=x?'已到达':'待到达'),92,X>=x?jade:deep)})+
      siteTag(38,78,'源',rasp)+xdrag(X,98,2.75,l(X,34,X,95,ochre,1.8,'3 4')),
      X<121?'扰动刚从左侧出发。':X<242?'近点先接收到扰动，远点尚未接收到。':'扰动先后传到两点。标记只在原处振动，没有跟随扰动一直向右。',
      '换了支撑材料就不能只比较距离。这个模型也不能预测真实房屋的损失。'];
  });
  const volcano=(x,y,s=1)=>at(x,y,p('M-99 0Q-48-10-15-56H15Q47-12 99 0Z',rock,oak,1.4)+
    p('M-65-12L-39-30L-14-55L-18-26L0 0H-77Z',clay)+p('M17-52L50-10L31-16L7-47Z',sand),s);
  drawLab('science.volcano-eruption-effects-and-benefits','火山灰落下之后','切换时间尺度，分别察看火山口、灰云与土地。画面呈现可能影响，不假设每次喷发后都会肥沃。',[C('场景',['喷发中','灰落后','长期风化']),C('焦点',['山口','天空','土地'])],(v,k)=>{
    const terms=[['喷出熔融物和碎块','灰云影响航空','熔岩可能损害道路'],['火山口周边有堆积物','灰尘可影响空气','灰层可能掩埋植被'],['可能形成矿物资源','灰云不会永久停留','有些灰层风化后利于成土']];
    return [landscape()+volcano(135,114)+l(218,124,332,124,v===2?clay:grey,16)+
      (v===2?r(5,i=>smallStem(229+22*i,118,.52)):shade(v?.4:1,r(8,i=>d(119+20*i,38+sin(i*76)*7,15,grey))+wire([[129,58],[143,43],[163,44]],muted,7)))+
      (v===0?wire([[126,56],[144,57],[165,82],[188,98],[223,114],[250,125]],coral,6)+r(12,i=>ball(107+i*5,47-Math.abs(20*sin(i*42)),2.6)):r(8,j=>d(112+j*6,62+j%2*6,3,v===1?smoke:gold)))+
      barLabel(74,['排出物','灰尘','矿物'][v],72,deep,114)+r(3,i=>target(1,k,i,[[133,61],[241,44],[274,116]][i],17)),
      terms[v][k]+'。'+(v===2?'这类作用通常需要较长时间。':'短期影响与喷出物、地形等有关。'),
      '兼看交通、植被等损害，以及矿物资源和长期土壤变化，不能用一种作用概括全部。'];
  });
  drawLab('science.volcano-vent-material-route','跟着熔融物穿过山体','沿剖面拖动标记，注意通过地表开口前后的名称。保持材料与输入量相同，再比较右坡。',[R('路径进度',0,100,54,'%'),C('地表',['缓坡','陡坡'])],(v,k)=>{
    const X=k?207:306,pts=[[125,116],[136,82],[123,65],[126,40],[148,40],[X,94]],t=[0,29,43,60,65,100],P=traverse(pts,t,v);
    return [b(17,17,326,122,sky)+b(17,93,326,46,rock)+polygon([[29,94],[108,40],[148,40],[X,94]],rock,oak,1)+
      wire([[29,94],[108,40],[148,40],[X,94],[341,94]],oak,2.5)+wire(pts,clay,10)+oval(123,116,36,15,coral,clay,2)+
      wire([...pts.filter((_,i)=>t[i]<=v),P],coral,7)+metric(258,121,v>=60?'地表 · 熔岩':'地下 · 岩浆')+waypoints(pts,t,gripAt(P)),
      (v<60?'岩浆在地下，沿通道上移。':'抵达地表后流动的是熔岩。')+(k?'本图右坡较陡。':'本图右坡较缓。'),
      '通道连接地下来源与地表开口。示意路线不能用于预测具体街道的流向。'];
  });
  drawLab('science.r835.088','同一处岩石，换个尺度','拖动取景框定位，在右侧切换观察工具，核对颗粒的形状与位置。',[R('取景区',1,3,2,''),C('工具',['肉眼','放大镜'],1)],(v,k)=>{
    const piece=(x,y,n,s)=>at(x,y,b(-19,-19,38,38,rock,1)+r(28,j=>at(-15+(j*11+n*5)%31,-15+(j*j*3+n*7)%31,
      (j+n)%2?d(0,0,1.3,deep):b(-1.4,-1.7,3,3.4,paper,.2),1,j*77)),s);
    return [halves(ice,mint)+barLabel(97,'岩石表面')+r(3,j=>piece(53+j*44,78,j,1))+xdrag(53+44*(v-1),118,44,b(32+44*(v-1),57,42,42,'transparent',3,ochre,3))+
      piece(263,78,v-1,k?2.8:1)+metric(263,128,'第 '+v+' 区 · '+(k?'放大镜':'肉眼'),deep),
      '第 '+v+' 区。'+(k?'放大后能分辨深浅颗粒及其形状。':'颗粒在视野里很小，远看看起来较均匀。'),
      '放大后细节更多。补记工具和同一观察区，才能复查两份记录。'];
  });
  const grains=(x,y,n,big=0)=>r(20,j=>ball(x-48+j%5*24,y-21+Math.floor(j/5)*14,j===0&&big?10:(j*7%20<n?6.5:3.3),j*7%20<n?ochreLight:clay));
  drawLab('science.r835.077','整份土里有多少粗粒','点选两份等粒数的示意样。试着只看各自最大的颗粒，再查看全部。',[C('窗口',['只看最大粒','摊开比较'],1),C('土样',['甲','乙'],1)],(v,k)=>{
    return [twin(k,(x,j)=>barLabel(x,charName(j)+' · 20 粒')+
      (v?grains(x,77,j?4:15,1):ball(x,77,10,ochreLight))+footer(x,v?'粗粒 '+(j?4:15)+' 个':'最大粒相近'),1),
      charName(k)+'样。'+(v?'图中粗粒个数占 '+(k?'4/20':'15/20')+'。这里只数个数，不代替质量占比。':'只挑最大的一粒，看不出整体粗细。'),
      '原题描述甲以粗砂粒为主，乙只有少量，比较整份再判断。'];
  });
  drawLab('science.soil-types-two-tests-combine','湿度一样再看成团','点选不同样本，切换干湿条件。左边显示颗粒，右边显示松手后的样子。',[C('样本',['粗粒为主','混合颗粒','细粒为主']),C('状态',['干样','同样湿润'],1)],(v,k)=>{
    const u=k?[.88,.56,.18][v]:1;
    return [halves(sun,mint)+barLabel(97,'颗粒示意')+grains(97,80,[18,7,1][v])+barLabel(263,k?'同湿度比较':'干燥时比较')+
      (k?drop([157,115],river,.76):'')+oval(263,104,57,5,smoke)+r(42,i=>ball(263+((i*37)%103-51)*u+13*cos(79*i),99-((i*i*3)%19)*(2.2-u)-6*(1-u)*(i%3),5,k?clay:rock))+
      footer(263,k?['散开','松团','较紧的团'][v]:'散开'),
      k?['粗粒明显且不易黏合，呈砂质特征。','粗细都有，能成松团。保留混合特征，不急于定类。','细粒多，湿时较易黏合，呈黏质特征。'][v]:'干湿会影响成团，不能拿干样和别人的湿样直接比较。',
      '记录粗细和含水状态，在同样润湿条件下再比较。'];
  });
  drawLab('science.soil-water-drainage','第一分钟的出水量','选取原题的两种记录，点装置检查。没有给出数值的地方留空。',[C('记录',['等量输入','不同输入']),C('土样',['甲','乙'])],(v,k)=>{
    return [twin(k,(x,j)=>barLabel(x,v?(j?'200':'50')+' 毫升输入':'等量水')+
      polygon([[x-40,46],[x+40,46],[x+6,63],[x+4,69],[x-4,69],[x-6,63]],sand,oak,1.4)+specks(16,x-23,49,45,9,oak)+
      (v?txt(x,96,'？',48,deep,20):b(x-35,108-[27,10.5][j],70,[27,10.5][j],water,1))+
      wire([[x-35,74],[x-35,108],[x+35,108],[x+35,74]],deep,2)+r(5,i=>l(x+25,108-i*7.5,x+36,108-i*7.5,deep,1.3))+
      footer(x,charName(j)+' · '+(v?'数值未给':(j?7:18)+' 毫升')),1),
      v?(k?'乙的输入量是甲的 4 倍。':'甲只有 50 毫升输入。')+'乙出水多不能单独归因于土样。':
        '第一分钟，'+charName(k)+'流出 '+(k?7:18)+' 毫升。甲多流出 11 毫升。',
      '同样的装置、土样用量和输入水量，比较等时长收集到的水。'];
  });
  drawLab('science.soil-water-retention-after-drain','把干土质量从秤上扣掉','点选称量记录，拖动扣除量，直到扣完干土。已知没有土粒流失。',[C('称量',['单份土','甲土','乙土']),R('扣除比例',0,100,60,'%')],(v,k)=>{
    const dry=v?100:120,wet=[143,124,136][v],keep=wet-dry,left=fmt(dry*(1-k/100)),x=46+1.8*(left+keep);
    return [chartBG()+metric(99,38,'湿重 '+wet+' 克')+metric(261,38,'干重 '+dry+' 克',clay)+
      b(46,64,wet*1.8,26,smoke,2)+b(46,64,keep*1.8,26,river,2)+b(46+keep*1.8,64,left*1.8,26,clay,2)+
      xdrag(x,104,-.018*dry,'',1)+txt(180,134,'余下 '+fmt(keep+left)+' 克',224,deep),
      k===100?'扣完干样，留水 '+keep+' 克。':'还包含 '+left+' 克干土。蓝色部分表示留在湿样中的水。',
      '143 − 120 = 23 克。等量干土组中甲留 24 克，乙留 36 克，乙多 12 克。保水量与初期排水速度分别判断。'];
  });
  drawLab('science.r853.004','把两根计时尺对齐','横拖计时标记，试一试两种对齐方法。原题只给时刻，不据此补画出水量。',[R('甲经过',3,9,5,'分钟'),C('对齐',['同一钟面时刻','各自经过相同时间'])],(v,k)=>{
    const X=43+22*v,t=v+(k?0:-3);
    return [b(17,17,326,122,ice)+r(2,j=>{const x=43+j*66*(1-k),y=50+59*j;return l(x,y,x+198,y,muted,3)+l(x,y,X,y,j?orange:sea,6)+
      r(10,i=>l(x+i*22,y-3,x+i*22,y+7,deep,1))+barLabel(79,y===50?'甲 9:00 起':'乙 9:03 起',112,deep,y-20)+
      metric(256,y-19,timer(540+v+3*j*k)+' · '+(j?t:v)+' 分钟',j?clay:jade,142)})+l(X,44,X,114,ochre,2.8)+xdrag(X,56,22)+xdrag(X,114,22),
      k?'经过 '+v+' 分钟时，甲读 '+timer(540+v)+'，乙读 '+timer(543+v)+'。':'同看 '+timer(540+v)+'，乙只经历了 '+t+' 分钟，少了 3 分钟。',
      '甲 9:05 和乙 9:08 才都是各自开始后的第 5 分钟末。'];
  });
  drawLab('science.sunlight-spectrum-and-color-mixing','让白光散开，让色光重合','拖动屏幕，看分出的色带；再切换到三束色光，拖动光斑重合。示意图不按折射角比例绘制。',[R('展开或重合',0,100,62,'%'),C('光路',['三棱镜','三束色光'])],(v,k)=>{
    const X=213+v,u=1-v/100,light=['#f54d4d','#ff8e38','#ffe968','#81ea80','#4edbed','#7398ff','#c782ff'];
    return [b(17,17,326,122,night)+(k?'<g style="isolation:isolate">'+b(35,24,289,104,'black')+
      r(3,j=>'<g style="mix-blend-mode:screen">'+d(180+82*u*(j-1),75,44,['#ff0000','#00ff00','#0000ff'][j])+'</g>')+'</g>'+
      xdrag(98+82*v/100,122,.82)+xdrag(262-82*v/100,122,-.82):
      polygon([[95,109],[145,24],[195,109]],'#d5f3ff4f',paper,1.4)+l(36,96,120,66,paper,4)+
      r(7,j=>{const Y=65+(X-170)*(.1+j*.045);return wire([[120,66],[169+j*.4,65+j*.6],[X,Y]],light[j],2.1)})+
      xdrag(X,41,1,l(X,53,X,129,smoke,5))+txt(79,55,'太阳光',70,paper,14)),
      k?(v===100?'三斑完全重合，理想模型中得到白光。':v>46?'三色相交处呈白色，两色相交处出现其他颜色。':'红绿蓝是三束色光，向右拖到重合。'):
        '光通过三棱镜后分解成多种颜色的光。接收屏越远，各色位置间距越大。',
      '太阳光有多种颜色成分。红绿蓝色光按适当比例叠加可呈白色，颜料混合不能照搬这个结论。'];
  });
  drawLab('science.use-a-dried-paper-comparison-to-distinguish-oil-and-water-marks','等纸干后还有斑吗','拖到干燥端，检查空白、水迹和疑似油迹。再切换成有旧印的纸。',[R('干燥进度',0,100,67,'%'),C('用纸',['无旧印','有旧印'])],(v,k)=>{
    return [r(3,j=>{const x=72+108*j;return b(x-49,19,98,94,grass)+r(5,i=>l(x-45,28+i*19,x+45,28+i*19,deep,3))+
      b(x-49,19,98,94,'#fff9eae5',3,rock,1)+(k?oval(x-8,71,23,21,'#8d813660'):'')+
      (j?shade(j===1?1-v/100:.87,oval(x+3,67,27,22,'#729783ad')+r(2,i=>l(x-20,66+19*i,x+20,66+19*i,'#46756e80',2))):'')+
      footer(x,['空白纸','水迹','疑似油迹'][j],94)})+xdrag(58+2.44*v,32,2.44),
      k?'连空白纸也有印，干后留下的斑可能是纸上原有的。':v<100?'水迹和油迹刚开始都可能透亮，继续观察干后变化。':'水迹消退，另一处仍有半透明斑，可作油迹线索。',
      '用无旧印的同种纸、保留空白，比较相同条件下干燥前后。单个斑点不能列全营养成分。'];
  });
  drawLab('science.warm-air-updraft-location','暖表面上方还是侧面','拖动时标回放已有示踪记录。先比较两个位置，再切换风扇条件。',[R('示踪进度',0,100,53,'%'),C('条件',['无外加风','有风扇'])],(v,k)=>{
    const move=(x,y)=>{const q=[x+k*v*.77,y-v*(x<180?.5:.03)];return arrow([x,y],q,k?river:jade)+ball(...q,5,x<180?coral:river)};
    return [b(17,17,326,122,ice)+b(57,114,107,13,orange)+b(195,114,107,13,smoke)+barLabel(107,'温暖区')+barLabel(249,'侧面')+l(56,103,298,103,grey,1.4,'4 4')+
      r(3,j=>move(86+j*22,110-j*3)+move(209+j*22,110-j*3))+
      (k?arrow([42,82],[87,82],blue)+d(34,82,15,paper,blue,1)+r(4,a=>at(34,82,oval(0,-7,3,7,blue),1,90*a+v*3)):'')+xdrag(52+2.56*v,137,2.56),
      !v?'示踪点在两区相近高度，从这里开始看。':k?'有外来气流，移动方向不能只归于温差。':'温暖表面上方的点明显上移，同高度侧面的点没有同样的变化。',
      '在排除明显外来气流的记录里，现象支持较暖的空气在局部上升。'];
  });
  drawLab('science.r835.095','追随一颗水中标记','沿环路拖动观察点。切换完整隔板，看看还能否跟着原来的水流跨到右侧。室温附近的水流示意。',[R('一圈进度',0,100,38,'%'),C('水槽',['连通','完全隔开'])],(v,k)=>{
    const X=k?155:286,A=[[74,107],[74,51],[X,51],[X,107],[74,107]],t=[0,25,50,75,100],P=traverse(A,t,v);
    return [tank(39,20,282,103,35)+b(51,126,67,11,coral)+(k?b(177,18,7,106,deep,1)+barLabel(252,'隔板右侧',116,deep,78):'')+
      r(4,j=>arrow(A[j],A[j+1],[coral,clay,river,sea][j]))+waypoints(A,t,gripAt(P)),
      ['左下温暖区的水上升。','标记随水沿上部向右。','在循环右侧下降。','沿底部向左补充。','回到起始位置。'][Math.floor(v/25)]+(k?'完整隔板挡住了跨区的水流。':'水的流动能把热带到其他位置。'),
      '连通时示踪点沿右侧下降，再沿底部向左。隔板阻断跨区水流，不意味所有传热都停止。'];
  });
  const beadDrop=(x,y,s=1)=>at(x,y,p('M-16 0Q-18-17 0-17Q18-17 16 0Z',river,blue,.8)+oval(-6,-10,4,2,paper),s);
  drawLab('science.water-absorbs-versus-sits-on-top','水滴到哪里去了','拖动时标，比较等大水滴落在同样干燥的材料上之后，水在表面还是进入内部。',[R('观察进度',0,100,56,'%'),C('比较',['纸和塑料片','花垫和白垫'])],(v,k)=>{
    const u=v/100;
    return [halves(ice,ice)+r(2,j=>{const x=97+166*j,absorb=j===k;return barLabel(x,(k?['花垫','白垫']:['纸','塑料片'])[j])+
      b(x-56,74,112,23,!j&&k?ochreLight:absorb?paper:smoke,3,muted,1)+
      (absorb?r(5,i=>wire([[x-51,76+i*4],[x-11,79+i*4],[x+48,76+i*4]],grey,1.2))+
       oval(x,75+7*u,35*u,9*u,'#4297d4ba')+beadDrop(x,74,1-u):k?beadDrop(x+69*u,74+27*Math.max(0,(u-.8)*5),.9):beadDrop(x,74))+
      footer(x,v?(absorb?'内部有湿斑':k?'水珠滚动':'表面成珠'):'原先干燥')})+xdrag(58+244*u,140,2.44),
      v?(k?'花垫上的水滚走，白垫里面出现湿痕。选白垫吸住小水滴。':'这份纸内部出现湿斑，塑料片上的水仍成珠。'):'起始水滴等大，两份材料内部都干燥。',
      '观察水有没有进入材料。比较同类材料时，也要控制面积、层数和等待时间。'];
  });
  drawLab('science.waterproof-material-leak-check','是渗过去，还是绕过去','点选盖层，切换滴水后的两次观察。跟着水路查明下层纸变湿的原因。',[C('盖层',['薄膜','布面','边缘溢水']),C('记录',['刚开始','稍后'],1)],(v,k)=>{
    return [three(v,(x,j)=>b(x-31,65,62,8,j===1?sand:river,1)+b(x-39,95,78,11,paper,1,grey,1)+
      (!k||!j?beadDrop(x,65):j===1?oval(x,69,23,4,sea)+drop([x,84],river,.68)+oval(x,99,18,4,water):
      wire([[x,63],[x+35,63],[x+35,95]],sea,3.2)+oval(x+26,99,12,4,water))+
      barLabel(x,['薄膜','布面','边缘'][j],84)+footer(x,k&&j?'下面纸湿':'下面纸干',91)),
      !k?'此刻下层纸都还干，继续核对稍后的记录。':['本次薄膜下方纸仍干，适合给纸卡作盖层。','水通过材料到达下层，不能说它最防水。','水绕过边缘到下层，无法判断材料本身是否被穿透。'][v],
      '要看下层，还要排除水从边缘绕过的情况。只看表面的水珠不够。'];
  });
  drawLab('science.r853.002','小书包能挡水多久','滑动观察时标，比较同样水量下的两份示例。切到里面看书本，核对湿痕何时出现。',[R('等待进度',0,100,82,'%'),C('视角',['外面','里面'],1)],(v,k)=>{
    return [halves(mint,ice)+r(2,j=>{const x=97+j*166,f=j?0:Math.max(0,(v-60)/40);return bag(x,75,1.55,j?sea:orange)+
      (k?b(x-26,51,52,55,paper,3,ink,1.3)+r(5,i=>l(x-19,60+i*9,x+17,60+i*9,smoke,1.6))+oval(x-9,57,19*f,18*f,'#2786b8be'):
      r(4,i=>drop([x-17+i*11,49+9*(i%2)+v*.26],blue,.65)))+
      footer(x,charName(j)+' · '+(k?f?'里面有湿痕':'里面仍干':'表面有水'))})+xdrag(58+2.44*v,29,2.44),
      k?(v<=60?'这一刻两本书都干，暂时分不出谁能挡得更久。':'等待相同时长，甲里面出现湿痕，乙里面仍干。这段记录支持乙保持干燥更久。'):'两只书包外面都能看到水，切换视角才知道书本是否变湿。',
      '在水量相同时，比较内部出现湿痕的先后。观察结束时还干，不保证永不渗水。'];
  });
  return labs;
})();
