// Self-contained classroom displays. Never request device data or connect to a service.
// All icons, diagrams and fictional records stay in this lesson.
const digital882Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('digital882');
  const add=(id,title,question,controls,view,check='查看依据')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'digital-882-'+id,question,controls,check,(values,show)=>{
      const [art,current,proof]=view(...values.map(n=>fmt(n,7)),show);
      return [art,current,'【核对依据】'+proof];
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

  const tile=(x,y,w,h,label,fill=ice,c=ink,s=14)=>b(x,y,w,h,fill,4,paper,1)+txt(x+w/2,y+h/2+s*.31,label,w-5,c,s);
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
      const box=root.querySelector('.digital882'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
  const traverse=(points,dist,v)=>{
    const i=dist.findIndex(z=>z>=v);
    return i<1?points[0]:mix(points[i-1],points[i],(v-dist[i-1])/(dist[i]-dist[i-1]));
  };

  const badge=(x,y,s,c=deep,w=85)=>b(x-w/2,y-11,w,22,c,5)+txt(x,y+4,s,w-3,paper,12.5);
  const chartBG=(x=22,y=16,w=316,h=121)=>b(x,y,w,h,ice,7)+r(3,j=>l(x+13,y+23+j*31,x+w-13,y+23+j*31,fog,1.5));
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
  const landscape=(x=17,y=17,w=326,h=122,c=sky,base=grass)=>b(x,y,w,h,c,8)+b(x,y+h*.65,w,.35*h,base,6);
  const studio=(x=17,y=17,w=326,h=122)=>b(x,y,w,h,ice,8)+b(x,y+h*.72,w,.27*h,warm,6);
  const eye=(x,y,h=1)=>at(x,y,p('M-16 0Q0-17 16 0Q0 17-16 0Z',paper,deep,1.4)+glint(0,0,6,deep),h);
  const moodCard=(i,v,j,x,y,w,h,g,c=ice)=>tap(i,j,b(x,y,w,h,c,7)+g+b(x,y,w,h,'transparent',7,v===j?ochre:smoke,v===j?3:1));
  const bike=(x,y,h=1,a=0)=>at(x,y,r(2,j=>d(j*44-22,0,15,'none',deep,2.3)+r(6,i=>l(j*44-22,0,...polar([j*44-22,0],14,i*60+a),smoke,1)))+
    wire([[-22,0],[0,0],[17,-19],[-8,-19],[-22,0],[-8,-19],[0,0]],coral,2.6)+wire([[22,0],[14,-28],[22,-28]],ink,3)+l(-12,-21,-5,-21,ink,4),h);
  const heart=(x,y,h=1)=>at(x,y,p('M0 13C-43-14-8-25 0-10C9-28 38-8 0 13Z',rasp),h);
  const clock=(x,y,h=1)=>at(x,y,d(0,0,19,paper,ink,1.5)+wire([[-7,-6],[0,0],[11,0]],coral,2),h);
  const gauge=(x,y,w,h,prop,bg=teal)=>b(x,y,w,h,ice,3,smoke,1)+b(x,y,w*prop,h,bg,2);
  const focus=(v,j,g)=>v===j?g:shade(.4,g);
  const twin=(v,fn,i=0)=>r(2,j=>moodCard(i,v,j,17+166*j,17,160,122,fn(97+j*166,j),v===j?sun:ice));
  const three=(v,fn,i=0)=>r(3,j=>moodCard(i,v,j,20+j*108,18,103,120,fn(72+j*108,j),v===j?sun:ice));
  const metric=(x,y,s,c=deep,w=113)=>badge(x,y,s,c,w);
  const footer=(x,s,w=128,c=deep)=>metric(x,123,s,c,w);
  const num=(v)=>v<10?'0'+v:''+v;
  const timer=(m)=>num(Math.floor(m/60)%24)+':'+num(m%60);
  // Illustration primitives. Button and slider IDs match the accessible
  // controls maintained by the lesson engine.
  const glassBlue='#abe1ec',brick='#b84e4b',purple='#6852a5',slate='#416075',navy='#15314f',chrome='#405671';
  const page=(x,y,s=1,c=blue,n=4)=>at(x,y,b(-18,-22,38,48,smoke)+b(-20,-24,38,48,paper,4,slate,1)+b(-15,-18,27,7,c,1)+r(n,j=>l(-14,-4+7*j,j===n-1?6:13,-4+7*j,grey,2)),s);
  const swatch=(x,y,c)=>b(x-11,y-11,22,22,c,5,ink,1.5)+p('M'+(x-8)+' '+y+'l5 5l10-10','none',paper,3);
  const device=(x,y,s=1,g='',c=ice)=>at(x,y,b(-57,-36,114,76,navy,9)+b(-51,-31,102,62,c,4)+g,s);
  const pc=(x,y,s=1,g='',c=ice)=>at(x,y,b(-8,12,16,36,chrome,3)+b(-25,44,50,6,slate,3)+device(0,0,1,g,c),s);
  const cell=(x,y,s=1,g='',c=ice)=>at(x,y,b(-24,-40,48,80,ink,9)+b(-20,-34,40,62,c,5)+l(-5,34,5,34,paper,2)+g,s);
  const fileBox=(x,y,s=1,c=gold,g='')=>at(x,y,p('M-26-17H-7L0-11H24V17H-26Z',ochre)+b(-21,-11,42,25,paper,2)+p('M-26-6H26L23 19H-23Z',c,oak,1)+g,s);
  const magnify=(x,y,h=1,c=teal)=>at(x,y,l(8,8,22,22,deep,6)+d(0,0,15,'#c1e6f577',c,3)+arcPath([0,0],9,192,261,paper,3),h);
  const lock=(x,y,c=jade,s=1)=>at(x,y,stroked('M-12 1V-9C-12-27 12-27 12-9V1',slate,4)+b(-16,-4,32,24,c,4,ink,1.2)+d(0,5,4,paper)+l(0,5,0,13,paper,3),s);
  const stamp=(x,y,state,h=1)=>at(x,y,d(0,0,11,state===null?slate:state?jade:brick,paper,1.2)+
    (state===null?txt(0,5,'?',12,paper,14):stroked(state?'M-5 0L-1 4L6-5':'M-4-4L4 4M4-4L-4 4',paper,2.4)),h);
  const snap=(x,y,s=1,skyline=glassBlue,ground=leaf)=>at(x,y,b(-34,-23,68,46,paper,4,slate)+b(-30,-19,60,38,skyline,2)+
    d(17,-9,6,gold)+p('M-30 18L-12-9L9 18ZM-5 18L11-1L30 18Z',ground),s);
  const mic=(x,y,s=1,c=teal)=>at(x,y,b(-8,-18,16,25,c,8,ink)+stroked('M-14-3Q-14 13 0 13T14-3M0 13V22M-6 22H6',ink,2.5),s);
  const sound=(x,y,s=1,c=deep,on=true)=>at(x,y,p('M-19-7H-12L0-17V17L-12 7H-19Z',c)+(on?r(3,j=>arcPath([0,0],7+6*j,-43,43,c,2.5)):
    stroked('M8-6L20 6M8 6L20-6',brick,2.5)),s);
  const waveform=(x,y,n=18,h=1,c=teal,space=5)=>r(n,j=>{const q=h*(4+Math.abs(9*cos(34*j)+9*sin(16*j)));return l(x+space*j,y-q,x+space*j,y+q,c,space*.61)});
  const pointer=(x,y,s=1,c=gold)=>at(x,y,p('M0 0L2 21L7 15L13 24L18 21L12 13L21 11Z',c,ink,1.6),s);
  const pinboard=(x,y,text,w,c=gold)=>b(x-w/2,y-12,w,24,c,4)+txt(x,y+4,text,w-4,ink,13);
  const bubble=(x,y,text,w=118,c=paper)=>b(x-w/2,y-14,w,28,c,9,grey,1)+p('M'+(x-16)+' '+(y+13)+'l-8 11l26-11',c,grey,1)+txt(x,y+4,text,w-8,ink,13);
  const tickBox=(x,y,z)=>b(x-8,y-8,16,16,z?jade:paper,3,grey,1)+(z?stroked('M'+(x-5)+' '+y+'l4 4l6-9',paper,2.2):'');
  const item=(x,y,label,w,k,i,z,c=gold)=>tap(i,z,tile(x-w/2,y-13,w,26,label,z===k?c:paper,ink,13)+b(x-w/2+1,y-11,3,22,z===k?ochre:smoke,1));
  const people=(x,y,n,c=jade,h=.74)=>r(n,j=>person(x+(j-(n-1)/2)*23*h,y,j%2?deep:c,h));
  const toggle=(i,v,body)=>tap(i,1-v,body);
  const emphasize=(x,y,w,h,on)=>b(x,y,w,h,'transparent',6,on?ochre:muted,on?2.8:1);
  const oneHot=(i,v,j,x,y,body,w=90,h=67)=>tap(i,j,at(x,y,b(-w/2,-h/2,w,h,v===j?sun:ice,8)+body+emphasize(-w/2,-h/2,w,h,v===j)));
  drawLab('it.limit-profile-details-to-the-sharing-purpose','给读书角做公开预览','点左边的字段，右边会按你的选择生成推荐卡。右下的小眼睛表示公开范围。',[C('书名与理由',['保留书评','去掉书评']),C('住址',['保留地址','不留地址']),C('接送卡',['保留边角','裁去边角'])],(v,k,z)=>{
    const n=2-k-z;
    return [halves(ice,mint)+[v,k,z].map((a,j)=>toggle(j,a,b(25,25+37*j,143,33,paper,4)+tickBox(41,41+j*37,!a)+
      txt(103,46+37*j,['书名和理由','家庭住址','照片边角'][j],102,ink,14))).join('')+
      b(191,23,143,110,paper,6)+book(226,63,1.13)+snap(296,64,.83)+(z?'':b(300,63,25,18,coral,2)+txt(312,76,'卡',18,paper,12))+
      (v?'':txt(262,40,'《小树》很有趣',128,deep,13))+(k?'':pinboard(259,99,'住址栏',86,pink))+eye(310,118,.88),
      '公开卡里还有 '+n+' 处不需要的个人线索。'+(v?'读者也看不到书评了。':n?'检查文字和照片。':'书评保留了，家庭信息已经去掉。'),
      '公开推荐只需相关内容。去掉住址，处理照片边缘拍到的接送卡，再看公开预览。'];
  });
  drawLab('it.pause-before-sharing-a-private-detail','想看作品，要给吗','点一条消息，再点右边的人或作品。看看哪个动作能满足请求，又不交出个人资料。这里只作演示。',[C('来信',['贴纸弹窗','伙伴看画','花草照片']),C('动作',['先停下','只展示','请家人'])],(v,k)=>{
    return [halves(ice,mint)+device(97,82,1.21,r(3,i=>tap(0,i,tile(-48,-30+20*i,96,20,['地址换贴纸','给我口令','发门口照片'][i],v===i?gold:paper,deep,11))))+
      oneHot(1,k,0,222,52,lock(0,0,brick,.86),61,53)+oneHot(1,k,1,303,52,snap(0,0,.78),62,53)+
      oneHot(1,k,2,263,108,people(0,19,2,teal,.95),134,47),
      [ ['先别填地址。','送贴纸的弹窗不用看你的作品。','请家人核实发信人和用途，不自行填家里地址。'],
        ['不要说出口令。','自己打开树的画给同学看，口令留给自己。','可请家人一起确认分享方式。'],
        ['先停一停，看看照片边缘。','门牌和电话也在画面里，先不展示原图。','请家人帮忙去掉门牌和电话，再选接收人。'] ][v][k],
      '别人索要个人资料时先停下。分享作品和交出口令是两件事。'];
  });
  drawLab('it.minimize-identifiable-device-traces','去掉姓名，路线还在吗','拖动时间指针，查看三个活动室的记录。换成按时段汇总后，试着追踪同一编号。人数为课堂示例。',[R('时刻',8,10,9,'时'),C('公示',['逐条编号','分时总人数'])],(v,k)=>{
    const X=72+108*(v-8);
    return [b(17,17,326,122,ice)+(k?'':wire([[72,80],[180,55],[288,82]],rasp,2,'4 4'))+r(3,j=>{const x=72+108*j,y=j===1?55:82,n=[3,5,4][j];return tap(0,j+8,
      tile(x-46,20,92,23,['图书角','画室','棋室'][j],x===X?gold:paper)+
      (k?people(x,87,n,sea,.69)+metric(x,104,n+' 人',x===X?jade:deep,76):metric(x,y,'手环 7',x===X?brick:slate,77))+
      txt(x,133,(8+j)+' 时',82,ink,13))})+xdrag(X+35,124,108),
      k?v+' 时有 '+[3,5,4][v-8]+' 人。只有总人数，不能据此追到某个同学。':'没有姓名，仍能用手环 7 接起不同房间的记录，'+v+' 时可见位置。',
      '若只为公示分时段人数，保留必要的汇总即可。相同编号加时间和地点可能暴露轨迹。'];
  });
  drawLab('it.inspect-the-shared-copy-for-unintended-personal-details','收件人打开的是哪一份','切换文档、表格或照片。点文件的背面图标检查隐藏内容，再比较精简副本。',[C('材料',['简报','表格','照片']),C('版本',['原稿','精简副本']),C('检查',['只看正面','查看详情'])],(v,k,z)=>{
    const name=['批注 · 联系信息','附表 · 联络方式','详情 · 拍摄位置'][v];
    return [halves(ice,sky)+r(2,j=>oneHot(1,k,j,97,49+j*58,(j?page(-45,0,.75):fileBox(-45,0,.65))+txt(20,5,j?'精简副本':'原稿',76,ink,14),137,50))+
      toggle(2,z,device(263,73,1.25,(v===0?page(0,0):v===1?r(6,j=>b(-30+j%2*32,-20+14*Math.floor(j/2),28,12,j<2?teal:smoke,1)):snap(0,0,1.08))+
      (z?b(-47,-24,94,48,k?mint:blush,5)+stamp(0,-10,!!k,.86)+txt(0,14,k?'未带该项':name,91,deep,10):''))+footer(263,z?'返回正面':'打开详情')),
      (k?'精简副本。':'原稿。')+(z?k?'检查确认没有带上“'+name+'”。':'里面仍有“'+name+'”。':'正面看不出是否还有附带资料。'),
      '用准备提交的那份文件复查批注、隐藏附表或详情。只移出当前视线还不够。'];
  });
  drawLab('it.separate-login-secrets-across-accounts','一张公开纸条影响几个账号','点两个锁切换原先的约定。假设甲的旧口令曾出现在纸条上，再比较处理办法。图中形状只代表是否相同。',[C('原先',['相同口令','各用各的']),C('处理',['收回纸条','甲已更换','各自更换'])],(v,k)=>{
    const n=k===0?2-v:k===1?1-v:0;
    return [b(17,17,326,122,ice)+r(2,j=>{const x=78+j*204,h=j?v||k===2:k>0;return toggle(0,v,barLabel(x,charName(j)+'平台',92)+
      lock(x,76,h?jade:brick,1.18)+footer(x,h?'未用暴露口令':'仍用旧口令',111,h?jade:brick))})+
      (v?'':l(105,73,254,73,muted,2,'4 4'))+page(180,71,1.18,brick)+swatch(180,71,brick)+r(3,j=>tap(1,j,d(161+j*19,119,7,j===k?ochre:grey))),
      '还有 '+n+' 个账号在使用公开过的旧口令。'+(k===0?'收回纸条，也不知道谁已看过。':k===1&&!v?'乙原来用的是同一口令，也要处理。':'各自使用不同口令，避免同时受影响。'),
      '模拟账号原先共用口令且已暴露，应告诉师长，从正式入口分别更换。'];
  });
  drawLab('it.distinguish-a-device-identifier-from-a-users-record','一条还车记录能认出谁','点图层，查看物品编号、关联借用栏或按站汇总。图中只演示虚构的单车和角色。',[C('图层',['单车记录','关联使用者','按站汇总']),C('站点',['甲站','乙站'])],(v,k)=>{
    return [twin(k,(x,j)=>barLabel(x,charName(j)+'站')+(v===2?r(j?3:2,i=>bike(x+(i-(j?1:.5))*41,75,.42))+footer(x,(j?3:2)+' 辆可用'):
      bike(x-23,74,.72)+(v?arrow([x+3,74],[x+32,74])+face(x+49,73):siteTag(x+47,73,'?',slate))+
      footer(x,(j?'B29':'B17')+(v?' · 角色 '+(j?'乙':'甲'):' · 已归还'))),1),
      charName(k)+'站。'+['设备编号只确认哪辆车，无法确认借用者。','关联角色栏后有了额外信息。','本例按站汇总可用数，不带个人明细。'][v],
      '展板要比较各站的可用数量，保留按站总数就能回答问题。'];
  });
  drawLab('it.distinguish-an-account-identifier-from-a-display-name','谁交的画','点同名作者切换当前账号。再点作品，看系统记录指向谁。甲乙为课堂代号。',[C('登录',['甲账号','乙账号'],1),C('作品',['甲的画','乙的画'])],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>oneHot(0,v,j,86,49+j*58,face(-40,0,.95)+txt(18,5,'小海星 '+(11+j),81),126,48))+
      arrow([224,76],[156,49+58*v],v===k?jade:brick)+toggle(1,k,snap(271,66,1.39,k?pink:sky)+footer(263,charName(k)+'画 → '+(11+v),117)),
      '昵称相同，记录会挂到 '+(11+v)+' 号。'+(k===v?'账号与作者相符。':'请退出别人的会话，切回自己的账号。'),
      '平台的账号标识可以区分同名作者。交作品前查看当前会话。'];
  });
  drawLab('it.explain-when-a-digital-persona-needs-an-identity-check','头像相同就有权限吗','点选一个展览账号，再查已由老师确认的分工。图中两人都能评论，只有一人分配编辑权。',[C('账号',['甲','乙']),C('证据',['头像和留言','正式分工'])],(v,k)=>{
    return [twin(v,(x,j)=>face(x,61,1.2,warm,0,ink)+barLabel(x,charName(j)+' · 青苗策展')+
      (k?stamp(x+34,65,!j)+footer(x,j?'展览讲解':'权限分配'):bubble(x,102,'我管编辑权限',132))),
      k?['正式名单支持甲有这项分工。','乙的分工是讲解，没有分配权限的依据。'][v]:'能确认'+charName(v)+'用了活动头像，发表了声明。还不能确认职责。',
      '卡通头像可以用于交流，分配权限前仍要通过正式渠道核实名单。'];
  });
  drawLab('it.set-up-a-comfortable-clear-viewing-position','把故事调到看得清','左右拖动平板，点屏幕放大字。换成坐稳的姿势，看看反光和字的大小。',[R('平板位置',0,4,1,'格'),C('文字',['小字','放大']),C('姿势',['前倾','坐直'])],(v,k,z)=>{
    const X=176+24*v,H=[z?61:90,z?48:63];
    return [studio()+b(169,18,82,61,water)+l(210,18,210,79,paper,4)+l(169,47,251,47,paper,4)+
      b(108,110,224,9,clay)+b(34,114,62,8,deep)+l(38,77,38,118,deep,6)+
      toggle(2,z,wire([[55,108],[H[0],H[1]+16]],teal,21)+face(...H,1.5)+wire([[H[0],H[1]+26],[92,102],[119,102]],warm,7))+
      toggle(1,k,device(X,72,1.03,txt(0,7,'小树长大了',97,navy,k?20:10)+(v<3?p('M-45 30L-18-30H26L-1 30Z','#ffffffb2'):''),paper))+
      xdrag(X,128,24),['还靠近反光处。','看看白光有没有挡住字。','还看得到反光。','平板避开了反光。','屏幕不反光了。'][v]+(k?'文字已放大。':'可以点屏幕放大字。')+(z?'坐姿稳定。':'再试试坐稳坐直。'),
      '字太小时可以放大。把设备放稳，避开反光，坐好再看。'];
  });
  drawLab('it.adapt-device-sound-and-use-to-the-shared-space','让出入口，关掉外放','拖动看展品的同学，点右边的喇叭。给排队的人留通道，也照顾旁边的读者。',[R('站位',0,8,3,'格'),C('设备',['外放','静音看字'])],(v,k)=>{
    const x=53+23*v,block=x>=95&&x<169;
    return [studio()+b(90,21,82,102,slate)+b(99,46,64,76,sky)+barLabel(131,'入口',68)+people(53,105,3,leaf,.92)+arrow([63,121],[117,121],block?brick:teal)+
      kid(x,113,'hold',teal,1.12)+device(x+23,80,.25)+xdrag(x,130,23)+kid(301,122,'read',plum,.95,true,k?0:1)+
      toggle(1,k,sound(270,43,1.05,deep,!k)+barLabel(312,k?'文字':'声音',52,deep,43)),
      (block?'还在入口处。':v<2?'站在队伍旁，继续向右移。':'已离开入口。')+(k?'改读文字，旁边也能安静看书。':'声音会打扰读者。'),
      '在允许停留的地方查看设备。安静的场所可以关外放、看文字。'];
  });
  drawLab('it.select-an-input-mode-that-fits-the-interaction','哪种输入管用','切换到展牌或阅览屏，点不同输入图标。所有设备都是示意，不调用摄像头和话筒。',[C('入口',['手写','触屏','扫描','语音']),C('场景',['会写不会读','安静选古籍'])],(v,k)=>{
    const art=[pen(0,0,1.17,31),pointer(-8,-13,1.15),r(4,j=>b(-14+j%2*16,-14+Math.floor(j/2)*16,12,12,ink,1)),mic(0,0)];
    return [b(17,17,326,122,ice)+r(4,j=>oneHot(0,v,j,57+77*(j%2),49+58*Math.floor(j/2),art[j],66,49))+
      toggle(1,k,device(252,70,1.4,k?tile(-32,-17,64,34,'古籍',v===1?gold:sky):txt(0,10,'舟',62,deep,31))+
      footer(256,k?'已有按钮':'认识字形'))+stamp(321,38,v===k?true:null),
      k?['有现成按钮，手写多了一步。','轻触古籍，安静又直接。','现场没有图码。','不宜打扰正在阅读的人。'][v]:
      ['照着字形写，再核对候选字的笔画。','先要有需要的候选字。','没有给出图码。','还不知道怎么读。'][v],
      '选入口时兼顾手里的信息、设备功能和现场要求。'];
  });
  drawLab('it.distinguish-speech-recognition-from-synthesis','说的、写的和读的','沿箭头点信号。对照演示机记录，找到“四”第一次出错的位置。这里只看纸面记录。',[C('环节',['发言','屏幕','播报'],1),C('回答',['带播报','仅字幕'])],(v,k)=>{
    return [three(v,(x,j)=>barLabel(x,['声音输入','识别结果','回答输出'][j],84)+
      [mic(x,76,1.19),device(x,76,.78,txt(0,6,'周四',84,ink,19)),k?page(x,76,1,teal):sound(x,76,1.25,brick)][j]+
      footer(x,j===2?k?'只写周四':'错读“四”':'周四',94))+
      arrow([112,76],[138,76],sea)+arrow([221,76],[248,76],k?jade:brick),
      ['发言声音要变成文字，由识别模块处理。','屏幕上“周四”无误，识别结果保留了原话。',k?'只有字幕，回答可以省去合成声音的环节。':'文字正确，读出的“四”却错了，先检查语音合成。'][v],
      '识别把声音转成文字，合成把文字变成声音。'];
  });
  drawLab('it.coordinate-asynchronous-study-with-a-shared-note','第二天才上线','点留言里的三项信息决定留什么。右侧是伙伴明天能看到的共享页。',[C('任务',['缺段落','读第二段'],1),C('位置',['缺位置','页下留言']),C('截止',['缺时间','明晚前'],1)],(...a)=>{
    const list=['读第二段','页下留言','明晚前'],u=a.slice(0,3),n=sum(u);
    return [halves(sky,mint)+barLabel(97,'今天 · 编辑')+barLabel(263,'明天 · 重开')+u.map((q,j)=>{const y=59+j*31;return toggle(j,q,tickBox(42,y,q)+pinboard(104,y,list[j],92,q?gold:paper))+
      (q?arrow([161,y],[200,y],sea)+pinboard(265,y,list[j],118,paper):l(218,y,311,y,grey,2,'4 5'))}).join(''),
      '共享页保留 '+n+' 项。'+(n===3?'伙伴晚些上线也能接着做。':'还要补上'+['读哪段','在哪回复','何时截止'].filter((s,j)=>!u[j]).join('、')+'。'),
      '分时上线时要把已商定的安排和需要回答的问题留在共同页面。'];
  });
  drawLab('it.assign-and-verify-deliverables-in-a-shared-project','合并后还缺什么','点左边三个工作包，把有负责人的交付物合成展板。点标题核对少分的一项。',[C('摘录',['未交','甲交摘录'],1),C('出处',['未交','乙交出处'],1),C('标题',['未分配','丙交标题'])],(v,k,z)=>{
    const a=[v,k,z];
    return [b(17,17,326,122,ice)+b(172,23,160,108,paper,5,grey,1)+a.map((q,j)=>toggle(j,q,pinboard(87,41+37*j,['甲 · 摘录','乙 · 出处',z?'丙 · 标题':'标题待分'][j],110,q?gold:paper)+
      (q?arrow([144,41+j*37],[170,41+j*37]):''))).join('')+(z?metric(252,43,'访谈小报',deep,133):emphasize(187,30,129,24,false))+
      (v?r(3,j=>l(192,67+10*j,305-j*12,67+10*j,slate,3)):emphasize(189,61,123,29,false))+(k?pinboard(252,111,'出处 · 访谈原稿',132,mint):emphasize(189,100,123,22,false)),
      sum(a)===3?'三项已交，合并后还要核稿。':'待补 '+['摘录','出处','标题'].filter((s,j)=>!a[j]).join('、')+'。'+(!z?'标题还要约定负责人和期限。':''),
      '分工表要有负责人和应交成果。合并时逐项检查，原题两组都遗漏标题。'];
  });
  drawLab('it.reconcile-concurrent-edits-in-a-shared-document','让两份修改回到底稿','点乙的改动，再拖动合并进度。不同字段可分别保留，同一字段有两种修改时先等待确认。日期和时间为课堂例子。',[R('核对版本',0,2,2,'份'),C('乙修改',['联系栏','同一时间'])],(v,k)=>{
    const conflict=k&&v===2;
    return [b(17,17,326,122,ice)+r(2,j=>oneHot(1,k,j,88,48+59*j,txt(0,-3,j?'乙 · 11 时':'乙 · 新邮箱',106)+txt(0,15,j?'改时间':'改联系栏',106,slate,12),123,48))+
      arrow([151,77],[188,77],conflict?brick:teal)+b(192,25,142,107,paper,6)+barLabel(262,v?'合并预览':'共同底稿')+
      pinboard(262,67,conflict?'10 时 / 11 时':v?'10 时':'9 时',120,conflict?pink:v?gold:ice)+pinboard(262,102,v===2&&!k?'新邮箱':'原邮箱',120,v===2&&!k?mint:ice)+
      xdrag(59+119*v,137,119),['底稿写 9 时和原邮箱。','甲改为 10 时，联系栏没变。',conflict?'双方对同一时间改成不同值，暂留两份，请负责人确认。':'甲改时间，乙改邮箱。逐栏核对后可以同时保留。'][v],
      '两份都对照共同底稿，不能只按谁最后保存来决定。'];
  });
  drawLab('it.weigh-an-account-record-when-trusting-a-commitment','迟交了吗','拖动照片的提交日期，点蓝色标记切换约定。原定第 3 天，双方确认顺延才改到第 4 天。',[R('第几天交图',1,5,4,'天'),C('约定',['原约定','确认顺延'])],(v,k)=>{
    const X=i=>49+65*(i-1);
    return [chartBG()+r(5,i=>l(X(i+1),51,X(i+1),116,smoke)+txt(X(i+1),133,'第'+(i+1)+'天',54,deep,13))+
      toggle(1,k,metric(X(3+k),37,'截止',river,74)+l(X(3+k),48,X(3+k),118,river,3,'3 3'))+
      xdrag(X(v),107,65,snap(X(v),77,.79))+stamp(47,34,v<=3+k),
      '第 '+v+' 天提交，生效期限为第 '+(3+k)+' 天。'+(v<=3+k?'本次按时。':'本次超期。'),
      '核查约定及实际交付。题中双方确认顺延一天，按新期限判断，不凭头像或传言。'];
  });
  const calendar=(x,y,h=1,label='今',c=jade)=>at(x,y,b(-22,-20,44,42,paper,4,slate,1)+b(-22,-20,44,12,c,3)+l(-11,-24,-11,-15,ink,3)+l(11,-24,11,-15,ink,3)+txt(0,12,label,39,ink,16),h);
  const house=(x,y,h=1,c=teal)=>at(x,y,p('M-25-6L0-23L25-6Z',c,ink,1.5)+b(-22,-6,44,27,warm,2,ink)+b(-5,3,10,18,deep,1)+r(2,i=>b(-17+26*i,1,8,10,sky,2,blue)),h);
  drawLab('it.select-an-information-source-for-place-and-date','去体育馆前先查哪张','点游客旧照片和馆方新表，切换要核对的线索。三枚小点代表发布者、日期和场馆。',[C('资料',['游客照片','馆方活动表']),C('核查',['发布者','日期','地点'])],(v,k)=>{
    return [twin(v,(x,j)=>barLabel(x,j?'馆方表':'游客照')+[j?house(x,71,1.04):face(x,73,1.65),calendar(x,72,.95,j?'本周':'上月',j?teal:brick),house(x,73,1.03)][k]+
      r(3,i=>tap(1,i,d(x-39+i*39,118,i===k?11:6,i===k?ochre:smoke)+d(x-39+i*39,118,16,'transparent')))),
      [['游客拍下的照片，需回到馆方确认。','上月的安排不一定适用于本周。','虽是同一场馆，日期仍要核对。'],['这张表由体育馆发布。','本周的日期与参观计划相符。','场馆相同，结合日期、发布者再判断。']][v][k],
      '优先查本周馆方活动表，再核对有没有临时变更。'];
  });
  drawLab('it.check-a-surprising-message-with-a-known-source','消息里写的是哪一天','点消息，翻开日历查日期，再找老师一起核对当前安排。',[C('消息',['运动会改期','图书馆闭馆']),C('查看',['转发图片','查日期','问本次安排'])],(v,k)=>{
    return [b(17,17,326,122,mint)+cell(63,77,1.23,(v?book(0,-5,.69):flag(-8,8,.73))+txt(0,23,v?'闭馆':'改期',35,brick,12))+
      r(3,i=>oneHot(1,k,i,142+77*i,75,[snap(0,-10,.74),calendar(0,-9,.84,v?'去年':'？',coral),kid(0,13,'read',teal,.81)][i]+
        txt(0,37,['看图片','看日期','问老师'][i],62),72,96)),
      [v?'图上写着闭馆，先看是哪次。':'同学转来了改期的图。',v?'这是去年的消息。':'没写日期，不能认作这次。',v?'和老师查图书馆今天的安排。':'请老师一起看学校这次的通知。'][k],
      '先核对活动、日期和消息来自哪里。旧消息也可能是从前的真通知。'];
  });
  drawLab('it.check-a-live-caption-against-the-original-speech','字幕和原稿对得上吗','点屏幕上的词切换字幕和核实稿，比较原画面和文字。右边的标记表示与原稿能否对上。',[C('片段',['昆虫','春雨','落日']),C('文字',['自动生成','核实稿'])],(v,k)=>{
    const a=[['蜜峰','蜜蜂'],['春雨贵如游','春雨贵如油'],['太阳升起','太阳落下']][v][k];
    return [landscape(17,17,326,122,v===2?warm:sky)+
      [at(158,63,oval(-11,-17,15,12,paper,sea)+oval(13,-17,15,12,paper,sea)+oval(0,0,27,13,gold,ink)+l(-10,-10,-10,10,ink,5)+l(3,-10,3,10,ink,5)+glint(16,-2,3)),
       cloud(165,55,2.3)+r(7,i=>drop([112+17*i,69+8*(i%2)],blue,.54)),
       bulb(164,68,19,orange)+p('M59 97L108 52L164 77L209 55L268 97Z',teal)+arrow([164,k?29:56],[164,k?56:29],brick)][v]+
       toggle(1,k,metric(179,115,a,deep,176)+stamp(293,115,!!k)),
       (k?'核实稿写':'自动结果写')+'“'+a+'”。'+['结合讲解和原资料核对昆虫名称。','核实稿用的是“油”。','原诗注释说太阳渐渐落下。'][v],
       '字幕能帮助定位。要引用时，回看原声、文字和画面核对。'];
  });
  drawLab('it.refine-a-search-with-object-place-and-purpose','把公园找准','点搜索词，观察本地示例资料中还剩几张卡。只展示筛选原理，不进行联网搜索。',[C('词一',['公园','红桥公园']),C('词二',['不限时间','本周末']),C('词三',['不限内容','开放时间'])],(v,k,z)=>{
    const keep=j=>(!v||j%2===0)&&(!k||!(j&2))&&(!z||j<4),n=r(8,j=>keep(j)?'1':'').length;
    return [b(17,17,326,122,ice)+[v,k,z].map((q,j)=>toggle(j,q,pinboard(69+110*j,37,[['公园','红桥公园'],['不限时间','本周末'],['不限内容','开放时间']][j][q],99,q?gold:paper))).join('')+
      r(8,j=>{const x=51+37*j;return focus(keep(j)?1:0,1,(j<4?calendar(x,79,.72,j&2?'上周':'周末'):snap(x,79,.49))+
        txt(x,119,j%2?'别处':'红桥',35,ink,12))+(keep(j)?d(x,102,4,jade):l(x-15,57,x+15,96,brick,2))})+magnify(326,90,.55),
      '还剩 '+n+' 张。'+(!v?'地点相同吗？':!k?'看看是否为本周末。':!z?'还混有风景照。':'只剩红桥公园本周末开放安排，再核对发布方。'),
      '地点、时间和所需信息能缩小范围。与目标无关的限定词反而可能漏掉资料。'];
  });
  drawLab('it.distinguish-a-generated-picture-from-an-observation-record','画出紫树，能当实拍吗','点树冠替换描述中的颜色，再打开独立观察栏。右侧是另一份课堂记录。',[C('描述',['紫树','绿树','橙树']),C('观察栏',['未提供','有独立记录'])],(v,k)=>{
    const scene=(x,c)=>landscape(x-73,28,146,102)+b(x-4,75,8,47,clay)+r(3,j=>d(x+17*cos(120*j-90),69+10*sin(120*j-90),21,c));
    return [halves(ice,mint)+tap(0,(v+1)%3,scene(97,[plum,leaf,orange][v])+footer(97,'按描述生成'))+
      toggle(1,k,(k?scene(263,leaf):page(263,68,1.2)+magnify(284,82,.86))+footer(263,k?'观察示例':'点开记录')),
      '左图随描述变成'+['紫色','绿色','橙色'][v]+'。'+(k?'右图独立记录的是绿树，核实观察条件后才能引用。':'没有独立记录，不能确认操场上真有这种树。'),
      '生成图可以表达想法，发布时标清示意。现场事实另配具有来源的记录。'];
  });
  drawLab('it.distinguish-search-index-from-live-page','为什么摘要还没变','点时间线查看页面更新和索引刷新的先后。图中两组开放时刻为模拟值。',[C('事件',['更新前','原页改了','索引刷新'],1),C('查看',['词索引','搜索摘要','原页'],1)],(v,k)=>{
    return [three(k,(x,j)=>barLabel(x,['开放 → 页','结果摘要','图书馆'][j],88)+[fileBox(x,74,1.04,gold,magnify(5,-6,.85)),page(x,74,.95),house(x,74,1.1)][j]+footer(x,j===0?'候选第 2 页':(j===1?v>1:v)?'10:00':'9:00',94),1)+
      r(2,j=>arrow([113+108*j,74],[137+108*j,74],j===1&&v===1?brick:jade)),
      ['先从索引取候选页。','摘要记录的是上次整理时的信息。','当前原页才显示现在的安排。'][k]+(v===1?'此时摘要仍是 9 时，原页已改为 10 时。':'此时摘要和原页一致。'),
      '页面可能先更新，摘要随后才刷新。需要当前信息时点回原页核对。'];
  });
  drawLab('it.trace-and-correct-a-redistributed-update','西厅的更正传到哪一组','主办方周一写东厅，周三改西厅。点两个小组，逐一确认收到更正。',[C('摄影组',['旧截图','已确认'],1),C('解说组',['旧截图','已确认'])],(v,k)=>{
    return [b(17,17,326,122,ice)+house(73,64,1.25)+metric(73,110,'周三 · 西厅',jade,100)+[v,k].map((q,j)=>{
      const y=49+j*59;return arrow([111,74],[193,y],q?jade:brick,q?'':'3 3')+
       toggle(j,q,b(202,y-24,133,49,q?mint:blush)+people(227,y+17,2,teal,.73)+txt(285,y-4,j?'解说组':'摄影组',80)+txt(285,y+15,q?'确认西厅':'仍看东厅',76,q?jade:brick,13))}).join(''),
      '确认收到的有 '+(v+k)+' 组。'+(!k?'解说组还在看旧图，回到原交流处更正。':!v?'还要核对摄影组。':'两组都收到这次更正。'),
      '保留主办方更正的出处、日期和适用场次，让原来收到旧图的人看到更新。'];
  });
  drawLab('it.distinguish-provider-remediation-from-user-prevention','撤下之后还在推送吗','点三条路径，逐项修正模拟平台的错误名单。下面的收件人代表原来的订阅者。',[C('活动页',['原名单','已撤下'],1),C('订阅任务',['仍推送','已更正']),C('原受众',['未通知','已通知'])],(v,k,z)=>{
    const a=[v,k,z];
    return [r(3,j=>toggle(j,a[j],b(20+j*108,18,101,120,a[j]?mint:blush,7)+at(70+j*108,77,
      [page(0,-6,1,brick,v?0:4),clock(0,-5,1.09),people(0,17,3,blue,.93)][j]+stamp(26,-19,!!a[j],.86))+
      barLabel(70+j*108,['页面','订阅','收件人'][j],92)+footer(70+j*108,[['原名单','已撤下'],['推送旧版','已更正'],['没更新','收更新']][j][a[j]],90,a[j]?jade:brick)))+arrow([110,85],[137,85])+arrow([217,85],[245,85]),
      !v?'页面仍有旧名单。':!k?'只撤了页面，订阅任务还可能推送。':!z?'更新任务后，还要核实原收件人有没有收到更正。':'检查三处记录，旧页面已撤且推送和通知已更正。',
      '需要平台一方修复配置并核实原受众，不能只要求同学不转发。'];
  });
  drawLab('it.curate-searchable-reusable-resources','下学期还能找回原文吗','点资料卡，保留发布者、日期与原文位置。试着移走一项，判断还能复核什么。',[C('发布者',['无来源','镇文化馆'],1),C('日期',['没写日期','已记日期']),C('位置',['只有截图','原文位置'])],(v,k,z)=>{
    const a=[v,k,z],notes=['谁发布','哪次活动','回原文'];
    return [b(17,17,326,122,sun)+metric(180,32,'今年端午 · 共享卡',jade,208)+a.map((q,j)=>oneHot(j,0,1-q,73+107*j,90,[house(0,-12,.78),calendar(0,-12,.8,'今'),fileBox(0,-12,.85)][j]+
      txt(0,27,q?['文化馆','已记日期','原文位置'][j]:notes[j]+'？',83,ink,13)+stamp(27,-21,q?true:null,.82),96,84)).join(''),
      '可核对 '+sum(a)+' 项。'+(sum(a)===3?'同伴能按记录查回来源，使用前还要复核年份和权限。':'还缺 '+notes.filter((_,j)=>!a[j]).join('、')+'。'),
      '留下发布单位、题名、日期与原文位置，不能用去年的班内资料直接说明今年情况。'];
  });
  drawLab('it.choose-sampling-to-answer-a-real-world-question','窗边的强光漏掉了吗','拖动观测点，改变采样间隔。灰线是课堂模拟的完整变化，彩点是设备留下的记录。',[R('距窗格数',0,4,1,'格'),C('间隔',['逐分','每五分钟'],1)],(v,k)=>{
    const value=j=>12+2*cos(j*40)+(1-v/5)*60*Math.max(0,1-Math.abs(j-7)/2),P=j=>[151+14*j,109-value(j)];
    return [b(17,17,113,122,sky)+b(22,42,15,64,paper,2,river)+bulb(33,34,9)+r(3,j=>arrow([39,56+j*15],[109,56+j*15],orange))+
      xdrag(47+v*17,113,17,b(39+v*17,76,16,24,ink)+d(47+v*17,83,4,grass))+chartBG(136,17,207,122)+
      wire(Array.from({length:14},(_,j)=>P(j)),grey,1.8)+r(k?3:14,j=>d(...P(k?j*5:j),4,blue,paper,1))+
      txt(237,128,'12:00 至 12:13',154,ink,13),
      (v?'测点离窗 '+v+' 格。':'就在窗边。')+(k?'5 分钟采样跳过了第 7 分钟的峰值。':'逐分记录在本例能抓到第 7 分钟的峰值。'),
      '要查窗边短时强光，优先保留窗边覆盖午间的定时记录。不能把一次没测到当作从未出现。'];
  });
  drawLab('it.trim-a-media-clip-between-checked-endpoints','让一句话从头到尾都在','拖动切口。录音的第 3 秒到第 8 秒是完整讲解，波形仅为示意。',[R('起点',0,5,4,'秒'),R('终点',6,11,9,'秒')],(v,k)=>{
    const X=i=>37+26*i;
    return [b(17,17,326,122,ice)+b(X(v),41,X(k)-X(v),70,mint,3)+waveform(X(3),74,26,1.19,muted)+r(26,j=>{const x=X(3)+5*j,h=1.19*(4+Math.abs(9*cos(34*j)+9*sin(16*j)));return x>=X(v)&&x<X(k)?l(x,74-h,x,74+h,teal,3):''})+
      r(12,j=>txt(X(j),132,j,22,ink,12))+xdrag(X(v),35,26,l(X(v),42,X(v),116,brick,3))+xdrag(X(k),35,26,l(X(k),42,X(k),116,deep,3),1),
      '保留 '+v+' 至 '+k+' 秒。'+(v>3?'开头被剪掉。':k<8?'结尾被剪掉。':v===3&&k===8?'完整保留这一句，没带入前后空段。':'整句还在，但还带有空段。'),
      '先定起止位置，再复听边界。开头缺字就把起点往前移，结尾缺音就把终点往后移。'];
  });
  drawLab('it.recognize-technical-limits-on-digital-media-use','预览缺了哪一部分','点选三种样片，拖动播放位置。示例三章等长，完整片长 12 分钟。',[C('版本',['低清全片','只有首章','带水印']),R('位置',0,12,7,'分')],(v,k)=>{
    const hidden=v===1&&k>=4;
    return [b(17,17,326,122,ice)+device(95,70,1.29,hidden?lock(0,0,brick):v?snap(0,0,1.27)+
      (v===2?txt(23,-10,'样片',41,deep,14):''):r(32,j=>b(-40+10*(j%8),-20+10*Math.floor(j/8),10,10,j===6?gold:j>=16?leaf:water,0)))+
      r(3,j=>tap(1,j*4,tile(187,25+j*29,146,26,'第 '+(j+1)+' 章',v===1&&j?smoke:Math.min(2,Math.floor(k/4))===j?gold:paper)))+
      l(53,126,307,126,grey,3)+xdrag(53+k*254/12,126,254/12,'',1),
      ['章节都能看，但分辨率低。',hidden?'已经超出首章，后面两章没有开放。':'首章清晰，试着往后拖。','能看到全片，画面里一直有“样片”水印。'][v],
      '画质、开放内容、时长和水印分别检查。能预览不代表取得转载许可。'];
  });
  drawLab('it.recover-from-a-tested-independent-copy','两台都看见，删后还在吗','点两台电脑模拟移除原文件。再点独立存储卡，比较持有已核对副本的情形。仅改图中状态。',[C('同步目录',['原件在','误删后'],1),C('存储卡',['没备份','已核对'])],(v,k)=>{
    return [b(17,17,326,122,ice)+r(2,j=>toggle(0,v,at(69+114*j,73,pc(0,0,.77,v?fileBox(0,0):page(0,0,1,teal))+metric(0,51,j?'同步端':'电脑',deep,88))))+
      arrow([104,36],[150,36])+arrow([150,53],[104,53])+toggle(1,k,at(296,67,p('M-24-30H10L23-17V31H-24Z',ink)+r(4,j=>b(-18+8*j,-25,6,10,gold,1))+
      (k?page(0,8,.74,teal):l(-12,9,13,9,grey,3))))+footer(296,'独立卡',83,k?jade:slate),
      (v?'两处同步目录一起失去文件。':'两处显示同一份同步文件。')+(k?'另有核对过的独立副本，可另存后复查。':'没有历史版本或独立副本，不能保证恢复。'),
      '同步与备份分开考虑，能在别处找回、打开并核对内容才有恢复依据。'];
  });
  drawLab('it.verify-a-copy-on-the-destination-device','断开后再试展机','点选传送内容，拖动中间的连线开关。原平板保留画作，展机收到的是什么？',[R('连接',0,1,1,''),C('接收',['快捷方式','文件副本'])],(v,k)=>{
    return [halves(ice,mint)+device(85,70,.99,snap(0,0,1.17))+footer(85,'平板原稿',100)+pc(275,64,1.04,
      k||v?snap(0,0,1.19)+(!k?arrow([-43,25],[-21,8]):''):stamp(0,0,false,1.6))+footer(275,k?'副本':'快捷方式',104)+
      l(139,70,154,70,deep,4)+l(219,70,186,70,deep,4)+b(149,61,20,19,deep)+b(178-15*v,63,19,15,teal)+xdrag(200-36*v,103,-36),
      (v?'还连着。':'已经断开。')+(k?'展机有完整副本，可独立打开。':v?'快捷方式能找到平板原稿，试着断开。':'快捷方式没带来文件，原稿还留在平板上。'),
      '获准展示后复制原文件，分别打开原件和副本。离线展览还要断网试开。'];
  });
  drawLab('it.read-the-named-field-in-an-iot-data-response','站距、等待和空座','点数据行送到候车屏，再打乱记录顺序。核对接收端要的是哪一种量。',[C('读取',['第1行','第2行','第3行']),C('顺序',['原顺序','等待提前'])],(v,k)=>{
    const cols=k?[1,2,0]:[0,1,2],a=cols[v],keys=['站距','预计等待','空座'],values=['800 米','6 分钟','12 个'];
    return [halves(ice,mint)+cols.map((j,i)=>item(96,42+i*37,keys[j]+'  '+values[j],140,v,0,i)).join('')+
      arrow([168,42+v*37],[202,72],a===1?jade:brick)+device(267,69,1.22,txt(0,-10,'还要等多久',88,deep,14)+txt(0,17,values[a],90,a===1?jade:brick,17))+stamp(266,123,a===1),
      '读到“'+keys[a]+'”，值为 '+values[a]+'。'+(a===1?'名称和时间单位都吻合。':'候车屏需要时间。'),
      '按名称读取预计等待，保留分钟。顺序变化时不能只按行号，缺项也不猜值。'];
  });
  drawLab('it.structure-collected-observations-as-comparable-rows','哪天真的没下雨','点周二的数据格，分别放入空缺、零或缺测标志。对比雨量图和能算平均的天数。',[C('周二',['空白','填成零','标缺测'],1)],v=>{
    return [chartBG()+r(3,j=>{const x=72+j*108,q=[4,0,6][j];return (q?b(x-28,104-q*8,56,q*8,river):(v===1?l(x-28,104,x+28,104,brick,4):b(x-28,58,56,46,smoke,3)))+
      txt(x,128,'周'+'一二三'[j],67)+tap(0,j===1?(v+1)%3:2,pinboard(x,37,j===1?['空白','0 毫米','缺测'][v]:q+' 毫米',87,j===1?gold:paper))}),
      ['空白可能被误读，查原记录后补明原因。','零会让人以为测了三天，其中一天零雨量。实际只有两天读数。','周二明确缺测。示例中有两天数据，平均为 5 毫米。'][v],
      '没读雨量计要保留缺测标志。图中周一和周三的读数只作说明。'];
  });
  drawLab('it.preserve-input-field-meaning-when-using-a-trained-model','让新样例读懂千米栏','拖动路程，点模型输入栏切换单位处理。旧模型把不足 1 千米记作等级 1，其余为 2。',[R('步道长度',0,3000,1800,'米',100),C('填法',['原数照抄','换成千米'],1)],(v,k)=>{
    const x=41+v*.092,q=k?v/1000:v;
    return [landscape()+wire([[41,77],[317,77]],clay,6)+l(133,51,133,102,brick,2,'3 3')+barLabel(133,'1 千米',80)+barLabel(276,v+' 米',93)+
      xdrag(x,77,.092)+toggle(1,k,metric(101,120,'填入 '+q+' 千米',q===v/1000?jade:brick,150)+arrow([182,121],[210,121])+metric(273,120,'等级 '+(q<1?1:2))),
      '按训练栏理解成 '+q+' 千米。'+(q===v/1000?'路程与原记录相同。':'原来是米，数值相同却把距离放大了 1000 倍。'),
      '1800 米应填 1.8 千米。重新使用旧模型时还要对齐等级含义，不带入事后才知道的标签。'];
  });
  drawLab('it.identify-recorded-data-in-a-familiar-system','屏幕上的数字指什么','点柜号、借出量和截下的手环数字。看编号、计数与缺少说明的数有什么不同。',[C('显示',['12','3','86'])],v=>{
    return [three(v,(x,j)=>barLabel(x,['柜号','借出','截图'][j],84)+[r(6,i=>b(x-33+22*(i%3),56+Math.floor(i/3)*23,20,21,i===5?orange:smoke,1)),
      r(3,i=>book(x-17+17*i,68+i*10,.78)),b(x-15,45,30,64,deep)+b(x-27,55,54,42,ink)+txt(x,83,'86',40,paper,22)][j]+
      footer(x,['12','3 本','86 ？'][j],83)),
      ['12 标出哪一个柜，不能当成借出 12 本。','3 和本一起表示借出数量。','只有 86，缺少项目名称和单位，不能猜是步数还是其他记录。'][v],
      '读数时一起找对象、字段和单位。'];
  });
  drawLab('it.assign-separate-copy-identifiers-for-circulation','借走的是哪一本','点书登记借出。切换记录方式，看看登记表能否把另外两册区分开来。',[C('借出',['左册','中册','右册'],1),C('编号',['同一书号','馆藏号'])],(v,k)=>{
    return [b(17,17,326,122,ice)+r(3,j=>{const x=72+108*j;return tap(0,j,at(x,j===v?55:66,b(-35,-34,70,68,jade,3,ink)+b(-31,-32,3,64,smoke)+txt(3,-8,'昆虫观察',60,paper,13)+
      oval(2,12,12,8,gold)+l(2,4,2,20,ink,1.8))+footer(x,(k?'册 '+(101+j):'书号 B')+(k&&j!==v?'':' · 匹配'),98,k&&j!==v?slate:jade))}),
      k?'馆藏号 '+(101+v)+' 只对应选中的一册。':'三本书的书号相同，凭这条登记无法指出哪册被借走。',
      '同版本可以有共同书号，逐册借还要用唯一的副本编号。'];
  });
  const windmill=(x,y,h=1)=>at(x,y,l(0,0,0,24,oak,3)+r(4,i=>at(0,0,p('M0 0L-13-19L2-19Z',[jade,orange,blue,gold][i]),1,i*90))+d(0,0,3,paper),h);
  drawLab('it.join-two-record-tables-with-an-unchanging-identifier','维修表排过序了','点左表的展品，再切换右表的排列。连线按共同编号走，观察已修的是谁。',[C('展品',['P7','Q2'],1),C('维修排序',['正排','倒排'],1)],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>oneHot(0,v,j,90,49+58*j,(j?windmill(-23,-2,.82):stroked('M-50 8Q-24-20 2 8M-48-5H0',oak,4))+
      txt(29,5,j?'Q2':'P7',49),122,48)+toggle(1,k,pinboard(268,49+58*(j^k),j?'Q2 · 已修':'P7 · 待查',125,j===v?gold:paper)))+
      arrow([152,49+58*v],[203,49+58*(v^k)]),v?'Q2 连接风车和已修记录。':'P7 指向纸桥，未匹配到已修记录。',
      '展品表与维修表按相同编号对应，行号随排序变化，不能代替标识。'];
  });
  drawLab('it.turn-text-evidence-into-labeled-relations','展签里的动作由谁发出','点人像，切换关系箭头。对照展签“顾青制作纸桥，李晴为纸桥拍照”。',[C('人物',['顾青','李晴']),C('动作',['制作','拍照']),C('箭头',['人指向作品','作品指向人'])],(v,k,z)=>{
    const ok=!z&&v===k;
    return [b(17,17,326,122,ice)+r(2,j=>oneHot(0,v,j,72,49+58*j,face(-21,0,1,warm,0,j?ink:clay)+txt(20,5,j?'李晴':'顾青',38),94,50))+
      toggle(2,z,arrow(...(z?[[248,75],[122,49+58*v]]:[[122,49+58*v],[248,75]]),ok?teal:brick))+
      toggle(1,k,pinboard(184,38,k?'拍照':'制作',80))+stroked('M250 87Q289 41 327 87M250 63H327',clay,5)+footer(287,'纸桥',97)+stamp(184,117,ok),
      (v?'李晴':'顾青')+'的原文动作是'+(v?'拍照':'制作')+'。'+(z?'箭头方向反了。':ok?'这条边有出处。':'换回对应的动作。'),
      '从动作者指向对象。同一展签中出现两个名字，不足以添加原文没说的关系。'];
  });
  drawLab('it.translate-between-symbols-and-a-shared-codebook','四盏灯，两种记法','逐盏点灯改变状态。上面按甲班约定记数字，下面按乙班约定写文字。',[C('左一',['灭','亮'],1),C('左二',['灭','亮']),C('左三',['灭','亮']),C('左四',['灭','亮'],1)],(...a)=>{
    const row=a.slice(0,4),words=row.map(i=>i?'明':'暗');
    return [b(17,17,326,122,night)+row.map((q,j)=>toggle(j,q,at(64+j*77,77,txt(0,-36,q,49,paper,16)+(q?bulb(0,-3,16):d(0,-3,16,slate,grey))+b(-8,12,16,9,grey,2)+txt(0,47,words[j],52,q?gold:paper,16)+b(-31,-53,62,107,'transparent')))).join(''),
      row.join(' ')+' 对应 '+words.join(' ')+'，共有 '+sum(row)+' 盏亮。','亮记 1 或明，灭记 0 或暗。改记法仍要逐位保留灯的状态。'];
  });
  drawLab('it.use-a-check-total-to-detect-a-transmission-error','黑格数对，顺序就对吗','点下排任一格翻转颜色。上排是原串，红线连着每个不一样的位置。',[C('首格',['白','黑']),C('次格',['白','黑'],1),C('三格',['白','黑'],1),C('末格',['白','黑'])],(...a)=>{
    const orig=[1,0,1,0],row=a.slice(0,4),n=sum(row),err=row.filter((q,j)=>q!==orig[j]).length;
    return [b(17,17,326,122,ice)+r(4,j=>toggle(j,row[j],at(51+j*50,79,b(-18,-50,36,36,orig[j]?ink:paper,3,grey,1.5)+b(-18,14,36,36,row[j]?ink:paper,3,grey,1.5)+
      (row[j]!==orig[j]?l(0,-12,0,12,coral,3):''))))+metric(279,47,'原串 · 2',deep,91)+metric(279,109,'收到 · '+n,n===2?jade:brick,91),
      '黑格 '+n+' 个，实际不同 '+err+' 格。'+(n!==2?'个数不符，需复查。':err?'只看黑格个数就漏掉了错误。':'这次内容也相同。'),
      '原题先交换前两格，黑格总数依然是二。计数相同并不能推出逐格相同。'];
  });
  drawLab('it.trace-branch-and-loop-exit','最后的 5 去哪了','从 1 开始，拖动检查步数。点判断框改变边界。每次通过后先输出，再加 1。',[R('检查步',1,6,5,'次'),C('判断',['小于5','不超过5'])],(v,k)=>{
    const n=Math.min(v,4+k),stop=v>4+k;
    return [b(17,17,326,122,ice)+toggle(1,k,polygon([[24,63],[90,24],[156,63],[90,102]],stop?pink:gold,slate)+txt(90,68,Math.min(v,n+1)+(k?' ≤ 5 ?':' ＜ 5 ?'),96,ink,17))+
      arrow([156,63],[180,63],stop?brick:jade)+pinboard(250,39,stop?'条件不成立 · 停止':'通过 · 输出',152,stop?pink:mint)+
      r(5,j=>tap(0,j+1,tile(179+j*31,60,29,35,j<n?j+1:'·',j<n?mint:paper)))+xdrag(55+48*(v-1),122,48),
      '已输出 '+Array.from({length:n},(_,j)=>j+1).join('、')+'。'+(stop?'在 '+(n+1)+' 处退出，不再执行。':'下次检查 '+(n+1)+'。'),
      '小于 5 不含 5，最后输出 4。改成不超过 5 后重跑，直到第六次检查退出。'];
  });
  drawLab('it.flowchart-read-decision-exits','沿着“少于12人”走','拖动人数，追踪判断框的出口。点一张桌子即可带入刚好落在两侧的例子。',[R('人数',8,16,12,'人')],v=>{
    const small=v<12;
    return [b(17,17,326,122,ice)+polygon([[21,71],[95,23],[169,71],[95,112]],gold,slate)+txt(95,75,v+' ＜ 12 ?',104)+
      r(2,j=>tap(0,11+j,arrow([167,71],[230,46+60*j],+!small===j?jade:smoke)+pinboard(202,37+78*j,j?'否':'是',39,+!small===j?mint:ice)+
      at(283,46+60*j,oval(0,0,34+15*j,24,+!small===j?warm:paper,slate,1.5)+txt(0,4,j?'大桌':'小桌',63))))+
      xdrag(49+32.5*(v-8),131,32.5),v+' 人。'+(small?'少于 12，走是端到小桌。':'数量达到或超过 12，走否端到大桌。'),
      '问的是“少于”而不是“达到”。正好 12 人走否端。'];
  });
  drawLab('it.read-an-irrigation-decision-table-by-its-primary-condition','什么时候需要看天气','拖动纸面湿度读数，点天气图标。按原题甲乙丙丁规则分组，颜色标出真正经过的条件。',[R('湿度读数',20,70,30,''),C('天气',['有雨','无雨'])],(v,k)=>{
    const q=v<30?0:v>=60?1:2+k;
    return [chartBG()+r(3,j=>{const x=[44,98,260][j],w=[54,162,54][j];return b(x,30,w,28,[warm,grass,water][j],1)+txt(x+w/2,49,['＜30','30 至不足 60','≥60'][j],w-1,ink,13)})+
      xdrag(44+5.4*(v-20),67,5.4)+toggle(1,k,b(42,86,122,42,q>1?sky:smoke)+(k?bulb(72,106,11):cloud(72,105,.95)+drop([70,115],river,.55))+txt(121,111,q>1?'查天气':'跳过',68))+
      r(4,j=>tile(182+j*34,91,31,34,charName(j),j===q?gold:paper)),v+' 落入'+['低段','高段','中段','中段'][q]+'。'+(q<2?'直接':'再读'+(k?'无雨':'有雨')+'，')+'记'+charName(q)+'。',
      '30 归中间段，60 归高段。在中间段固定湿度再改变天气，才能检验天气分支。'];
  });
  drawLab('it.aggregate-iot-readings-with-comparable-units-and-groups','先筛测点，再统一单位','点三枚读数决定纳入哪些记录，核对甲探头的平均水深。记录同在 10 时至 11 时前。',[C('甲9厘米',['排除','计入'],1),C('甲110毫米',['排除','计入'],1),C('乙15厘米',['排除','计入'])],(...a)=>{
    const terms=[9,11,15].filter((_,j)=>a[j]);
    return [b(17,17,326,122,ice)+r(3,j=>{const h=[9,11,15][j];return toggle(j,a[j],at(73+j*107,78,b(-31,-35,62,53,paper,1)+b(-31,18-h*3,62,h*3,a[j]?river:smoke,1)+
      barLabel(0,[ '甲 · 9 厘米','甲 · 110 毫米','乙 · 15 厘米'][j],101,ink,-46)+tickBox(0,35,a[j])))}),
      (terms.length?terms.join('、')+' 厘米，平均 '+fmt(sum(terms)/terms.length)+' 厘米。':'尚未选读数。')+(a[2]?'混入了乙。':terms.length===2?'这两笔都属于甲。':'还要检查是否漏掉记录。'),
      '110 毫米等于 11 厘米。只用甲探头的两个有效值，平均为 10 厘米。'];
  });
  const sensor=(x,y,h=1,c=sea)=>at(x,y,b(-21,-19,42,35,ink,5)+d(0,-2,13,c)+d(0,-2,9,sky)+glint(0,-2,5)+r(4,j=>l(-15+j*10,16,-15+j*10,23,ochre,3)),h);
  drawLab('it.verify-prototype-message-identity-time-and-unit','两个 23 是同一笔吗','点测点，再点平台的来源、时间和单位栏，试着保留一份可复查的记录。时刻是示例。',[C('位置',['教室','走廊']),C('上传',['只有数值','带测点','完整记录'])],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>oneHot(0,v,j,91,49+58*j,sensor(-27,0,.76,j?sea:orange)+txt(17,5,j?'走廊':'教室',70),120,49))+
      arrow([150,49+58*v],[191,73])+device(265,76,1.28,r(3,j=>tap(1,j,tile(-47,-30+20*j,94,20,[23,k?(v?'走廊':'教室'):'测点 ？',k===2?(v?'10:15 ℃':'10:00 ℃'):'时间 ？'][j],j<=k?mint:paper,deep,12)))),
      '当前来自'+(v?'走廊':'教室')+'。'+['只有 23，无法核对来源和含义。','已有测点，还缺时刻和单位。','来源、采样时刻、数值和单位都已保留。'][k],
      '同一个数可能来自不同设备，不能把无单位的原始刻度直接当成另一种量。'];
  });
  drawLab('it.compare-sensor-sites-before-locating-a-change','步道哪一段变化最大','拖动区段框或点两站之间。先对齐测量时刻，再求相邻两站温差。',[R('区段',1,3,1,'段'),C('时刻',['正午同步','乙站缺测'])],(v,k)=>{
    const a=[26,27,35,36],P=j=>[54+j*85,91-(a[j]-26)*4],lost=k&&v<=2;
    return [chartBG()+r(3,j=>tap(0,j+1,seg(P(j),P(j+1),k&&j<=1?smoke:j===v-1?coral:teal,5,k&&j<=1?'4 5':'')+b(55+85*j,40,82,65,'transparent')))+
      a.map((q,j)=>at(...P(j),d(0,0,6,k&&j===1?grey:river)+txt(0,-13,k&&j===1?'？':q+' ℃',64))).join('')+
      r(4,j=>txt(P(j)[0],124,charName(j),26))+xdrag(96.5+85*(v-1),118,85),
      charName(v-1)+'和'+charName(v)+'之间，'+(lost?'乙站没有正午数据，不能补猜。':'差 '+(a[v]-a[v-1])+' ℃。'+(v===2?'在完整记录里这段变化最大。':'')),
      '正午各站的相邻温差是 1、8、1 ℃，先复查乙至丙。变化位置不直接说明原因。'];
  });
  drawLab('it.separate-a-local-observation-from-a-dated-forecast','发布、观测和预报指向哪天','点时间节点，再换到花盆或校门记录。对比记录对象和适用时段。',[C('线索',['现场观测','网络预报']),C('材料',['花盆','校门'])],(v,k)=>{
    return [b(17,17,326,122,ice)+r(2,j=>oneHot(0,v,j,83+193*j,69,(j?cloud(0,-8,1.6)+r(3,i=>drop([-15+15*i,6],blue,.54)):k?house(0,-4):sensor(0,-1,.79))+
      txt(0,34,(k?['8时 · 16℃','最高 23℃']:['15时 · 35%','可能下雨'])[j],103,deep,13),117,88))+
      txt(180,68,'对照',57,deep,15)+footer(85,k?'周三校门':'今天探头',114)+footer(276,k?'周三全区':'明天预报',114),
      (k?['校门周三早上 8 时实测 16 ℃。','周二发布的周三全区预计最高温是 23 ℃。']:['花盆今天 15 时湿度 35%。','明天可能有雨，不能当作今天的实测。'])[v],
      '核对地点、记录时刻、指标和预报目标日期。预报与现场观测分栏记录。'];
  });
  const fan=(x,y,s=1,a=0,c=teal)=>at(x,y,d(0,0,27,paper,slate,1.5)+r(4,j=>at(0,0,oval(0,-13,6,12,j%2?deep:c),1,a+90*j))+d(0,0,5,gold),s);
  drawLab('it.recognize-feedback-by-remeasuring-result','下一轮看不看新温度','两次都从 27 ℃ 开始。拖动下一次实测温度，再点回路切换规则。目标 25 ℃，仅为纸面模型。',[R('新读数',23,27,25,'℃'),C('决策',['固定继续','按新值'],1)],(v,k)=>{
    const on=!k||v>25;
    return [b(17,17,326,122,ice)+sensor(65,65,1.27)+metric(65,113,v+' ℃',deep,75)+vdrag(105,106-17*(v-23),-17)+
      toggle(1,k,polygon([[133,76],[186,34],[239,76],[186,117]],k?gold:smoke,slate)+txt(186,81,k?'＞ 25 ?':'预设表',87)+wire([[288,41],[288,24],[60,24],[60,36]],k?jade:grey,2,'3 3'))+
      arrow([106,65],[144,65],k?jade:grey)+arrow([238,76],[260,76])+fan(292,71,1.08,on?28:0,on?sea:grey)+footer(291,on?'继续':'暂停',87),
      (k?'实测值回到判断，':'只按表继续，读数仅用于显示。')+v+' ℃ 时'+(on?'继续。':'暂停。'),
      '按新值控制时，26 ℃ 继续，25 ℃ 暂停。只显示温度还不能证明使用了反馈。'];
  });
  drawLab('it.improve-control-rule-with-response-log','两版规则在哪里分开','用同一串模拟读数同时检验两版。拖动读数线，两盏灯表示低于阈值时的启动输出。',[R('读数',20,45,37)],v=>{
    const X=q=>45+10.8*(q-20);
    return [chartBG()+r(2,j=>{const limit=j?35:40,y=47+55*j;return b(45,y-13,X(limit)-45,26,j?sky:mint,2)+l(X(limit),y-19,X(limit),y+19,brick,2)+
      txt(120,y+4,(j?'新版':'原版')+' ＜ '+limit,126)+d(303,y,13,v<limit?gold:grey,ink,1.4)})+xdrag(X(v),128,10.8,l(X(v),21,X(v),122,ochre,2,'4 4')),
      '输入 '+v+'。'+(v<35?'两版都启动。':v<40?'原版启动，新版不启动，正好检验差异。':'两版都不启动。'),
      '只测 20 看不出差别。35 至不足 40 的记录能区分两版，例如 37。'];
  });
  drawLab('it.locate-the-decision-in-manual-or-automatic-control','谁决定亮灯','人先启用模型。点明暗卡，再按人工按钮，比较两种模式中谁的变化会改变灯。',[C('模式',['点按','自动']),C('明暗卡',['暗','亮']),C('人工按钮',['关','开'])],(v,k,z)=>{
    const on=v?!k:z;
    return [b(17,17,326,122,ice)+oneHot(1,k,1-k,81,48,b(-55,-20,110,40,k?sky:night)+txt(0,5,k?'亮卡':'暗卡',80,k?ink:paper),120,48)+
      toggle(2,z,pinboard(81,106,z?'手动开':'手动关',116,z?gold:smoke))+r(2,j=>arrow([146,48+58*j],[228,75],v!==j?jade:smoke,v!==j?'':'3 3'))+
      (on?bulb(286,70,27):d(286,70,27,grey))+b(274,93,24,9,ink)+footer(286,on?'灯亮':'灯灭',89),
      (v?'本轮按明暗卡判断。':'本轮由人按按钮决定。')+(on?'灯亮了。':'灯是灭的。'),
      '看动作之前的决策。人工启用不代表启用后的每次亮灭仍由人决定。'];
  });
  drawLab('it.respond-to-missing-input-with-safe-control','空白能当成零吗','点读数卡，拖动检查顺序。模型必须先拿到有效计数，才进入判断。',[C('记录',['有效 0','未收到','校验失败']),R('检查到',1,3,3,'步')],(v,k)=>{
    const ok=v===0;
    return [b(17,17,326,122,ice)+r(3,j=>focus(Math.min(k-1,1+(ok?1:0))>=j?1:0,1,at(70+109*j,73,
      [device(0,0,.8,txt(0,6,['0','—','!'][v],62,deep,26)),stamp(0,0,ok,2.3),ok?swatch(0,0,jade):lock(0,0,brick)][j]+
      metric(0,50,['读取','有效？',ok?'等于零':'暂停'][j],deep,89))))+r(2,j=>arrow([114+109*j,73],[138+109*j,73],k>j+1&&(!j||ok)?teal:grey))+
      xdrag(70+109*(k-1),37,109,'',1),
      [ '先读卡，区分数值、空白和失败标记。',ok?'有效数值，能继续判断。':'不是有效计数，不进入判断。',ok?'0 是有效值，等于零成立。':'暂停记录，请老师复核，不把缺失当成零。'][k-1],
      '未收到数据与校验失败都应记录状态。只有有效的零能直接参加比较。'];
  });
  const leafCard=(x,y,j,h=1)=>at(x,y,b(-22,-26,44,52,paper,4,smoke,1)+(j?leafBlade(0,20,1.17,12,grass):leafBlade(0,20,1.17,-12)),h);
  drawLab('it.compare-model-and-rule-on-held-out-cases','在同样的照片上比一次','点两条方法走过的样本，再切换成同批新图。四张纸片示例均有人工标注，勾表示与标注一致。',[C('样本',['不同批','同批新图']),C('方法',['固定阈值','学习模型'])],(v,k)=>{
    const hit=v?[3,3]:[2,4];
    return [r(2,j=>oneHot(1,k,j,180,48+j*59,txt(-113,4,j?'学习模型':'固定阈值',76)+r(4,i=>at(-43+42*i,0,
      b(-17,-19,34,38,(!v&&!j||v&&i%2)?slate:sky,3)+d(-3,-4,8,i%2?orange:leaf)+stamp(8,9,i<hit[j],.78)))+
      txt(133,4,hit[j]+'/4',44),318,52)),
      (k?'模型':'规则')+'在此示例答对 '+hit[k]+' 张。'+(v?'两者同看明暗都有的新图，表现相同。':'规则只看暗图，模型看的是训练图，不能据此排名。'),
      '都用未参与训练或调整的同一批、有参照答案的新样本，按同一指标比较。'];
  });
  drawLab('it.test-a-trained-classifier-on-unseen-and-out-of-scope-examples','两个按钮装得下三角形吗','点三个新物件，沿箭头看只学过两类纽扣的模型会显示什么。再打开核对标签。',[C('输入',['圆纽扣','方纽扣','三角积木'],2),C('标签',['不核对','对照实物'])],(v,k)=>{
    const shape=(x,y,j)=>at(x,y,[d(0,0,17,orange,oak),b(-16,-16,32,32,gold,3,oak),polygon([[0,-18],[19,16],[-19,16]],teal)][j]+(j===2?'':d(-6,0,3,paper)+d(6,0,3,paper)));
    return [b(17,17,326,122,ice)+r(3,j=>oneHot(0,v,j,53+j*61,68,shape(0,0,j),52,62))+arrow([207,70],[234,70])+device(286,70,.87,shape(0,0,Math.min(v,1)))+
      toggle(1,k,metric(110,120,k?['圆纽扣','方纽扣','积木 · 类外'][v]:'打开实物标签',k?jade:slate,141)+footer(286,v?'方纽扣':'圆纽扣',92)+(k?stamp(223,120,v<2):'')),
      v===2?'积木不在允许类别中。显示方纽扣，不证明输入真是纽扣。':'这是未参加训练的例子。'+(k?'输出与实物类别一致。':'还要比对经过确认的类别。'),
      '先检查类别表的适用范围，再用新样例检验。'];
  });
  drawLab('it.recommendation-output-reflects-input-limits','最短路也是避雨路吗','点两条候选路线，打开廊道资料。距离为课堂示例，推荐器只按路程排序。',[C('路线',['近路','绕行']),C('资料',['只有距离','显示遮雨段'])],(v,k)=>{
    const A=[[49,80],[130,52],[304,80]],B=[[49,80],[129,119],[228,119],[304,80]];
    return [landscape()+house(48,76,.73)+flag(307,87,.91)+r(2,j=>tap(0,j,wire(j?B:A,j===v?deep:muted,7)+wire(j?B:A,'transparent',21)))+
      (k?wire(B,orange,3,'6 4')+r(5,i=>b(126+22*i,105,20,8,clay,1)):'')+
      toggle(1,k,metric(128,31,'① 300 米',v===0?jade:slate,108)+metric(247,31,'② 420 米',v===1?jade:slate,105)),
      (v?'绕行较长，':'近路排第一，')+(k?v?'本例有遮雨廊道。':'这里没有显示廊道。':'但现有资料看不出能否遮雨。'),
      '推荐按已有字段排序。另有需求时，先用结果缩小范围，再查缺少的条件。'];
  });
  drawLab('it.evaluate-ai-assistance-with-human-corrections','校对也算时间','点两条时间带，依次计入初排和人工复核。换到考勤练习，用相同完成标准再比一次。',[C('计时',['只算初排','算到核对完']),C('任务',['文稿','考勤'])],(v,k)=>{
    const a=k?[[150,0],[40,80]]:[[8,1],[2,3]],u=k?'秒':'分钟',unit=176/(k?150:9),tot=a.map(([m,n])=>m+n*v);
    return [chartBG()+r(2,j=>{const x=78,y=47+j*60,[m,n]=a[j];return toggle(0,v,txt(46,y+5,j?'辅助':'手工',50)+b(x,y-15,unit*m,30,sea,2)+
      (v?b(x+unit*m,y-15,unit*n,30,gold,1):'')+txt(296,y+5,tot[j]+u,73,deep,14)+emphasize(x,y-16,unit*(m+n),32,!!v))}),
      v?'两份都已核对无误。辅助共用 '+tot[1]+' '+u+'，节省 '+(tot[0]-tot[1])+' '+u+'。':'辅助只计初排，结果还未核对。右侧空框内要把订正时间也算上。',
      '文稿 9 分钟与 5 分钟相差 4 分钟。考勤 150 秒与 120 秒相差 30 秒。'];
  });
  drawLab('it.separate-ai-data-algorithm-compute','背面照片和更快的处理器','点改动，再点叶片查看正反面覆盖。时间条只表示原题同条件处理器对照，用时缩短不自动等于准确率变高。',[C('改动',['原设置','补背面照','换处理器']),C('检验卡',['正面','背面'],1)],(v,k)=>{
    const has=v===1||!k;
    return [halves(mint,ice)+barLabel(97,'训练图')+r(4,j=>leafCard(46+34*j,76,v===1&&j>1,.78))+
      toggle(1,k,barLabel(262,'新检验卡')+leafCard(241,76,k,1.13)+stamp(307,76,has?true:null,1.3))+
      (v===1?footer(97,'改变数据'):gauge(32,115,129,13,v===2?.5:1))+footer(263,has?'有同类视角':'缺少此视角'),
      ['只有正面照片，遇到背面图要查样本覆盖。','补入背面标注图，改变了训练数据，需在新图上复验。','按原题更快的处理器使耗时减半，视角覆盖没有变化。'][v],
      '判断改进来自哪一项时，保留相同算法、检验条件等资料。'];
  });
  drawLab('it.test-a-small-decision-tree-with-labeled-examples','沿一片叶子的路径走','点叶片边缘和宽度标记，跟着树枝看哪一项决定了输出。图中采用题设的分类规则。',[C('边缘',['有锯齿','无锯齿'],1),C('形状',['细长','宽'])],(v,k)=>{
    const q=v?k?2:1:0;
    return [b(17,17,326,122,ice)+toggle(0,v,polygon(Array.from({length:36},(_,j)=>[62+(k?37:18)*(v||j%2?1:.76)*cos(10*j),69+42*sin(10*j)]),leaf,jade)+l(62,33,62,113,jade))+
      toggle(1,k,metric(62,126,k?'宽叶':'细长',deep,77))+pinboard(150,54,'锯齿？',78)+pinboard(214,102,'细长？',75,v?gold:smoke)+
      r(3,j=>arrow(j?[251,102]:[191,54],[277,35+j*43],q===j?jade:grey)+metric(308,35+43*j,charName(j),q===j?jade:slate,46))+
      arrow([151,68],[175,97],v?jade:grey),
      (v?'无锯齿，再看形状。':'有锯齿，第一步就到终点。')+'输出'+charName(q)+'类。',
      '无锯齿且细长送到乙类。不同真值落到同一叶时，应检查路径中用到的特征是否足够。'];
  });
  drawLab('it.keep-task-constraints-when-transferring-a-simple-model','六本书真的只用一箱吗','每箱至多 8 本。甲固定 3 本，拖动乙的数量，再点分箱规则看最少要几箱。',[R('乙班',1,12,3,'本'),C('规则',['可混装','分班装'])],(v,k)=>{
    const list=[Array(3).fill(0),Array(v).fill(1)],bins=[];
    for(const group of k?list:[list.flat()])for(let j=0;j<group.length;j+=8)bins.push(group.slice(j,j+8));
    return [b(17,17,326,122,ice)+r(3,j=>{const rows=bins[j],x=73+107*j;return toggle(1,k,at(x,81,
      b(-46,-36,92,57,rows?warm:paper,3,rows?oak:grey,1.4)+r(8,i=>b(-39+i*10,-31,8,44,i<(rows?.length||0)?rows[i]?leaf:deep:paper,1))+
      txt(0,-47,rows?rows.length+' 本':'空箱',84)))})+xdrag(53+(v-1)*23,124,23),
      '甲蓝色 3 本，乙绿色 '+v+' 本，'+(k?'分别向上取整再相加':'总本数除以 8 向上取整')+'，至少 '+bins.length+' 箱。',
      '两班各 3 本，能混装时 1 箱即可。必须分班装时要 2 箱。'];
  });
  drawLab('it.verify-negation-and-conditions-in-machine-translation','译文漏了一个词','点英文里的限制词，看看两份译文分别让哪些动作变成了允许。',[C('句子',['红架子','蓝桌子']),C('译文',['漏限制词','保留限制词'])],(v,k)=>{
    return [b(17,17,326,122,ice)+toggle(1,k,pinboard(180,36,v?'Only groups with a star card':'Do not put your cards on the red shelf.',304,k?mint:gold))+
      (v?r(2,j=>at(71+83*j,91,person(0,16,j?sea:teal,1.19)+(j?'':siteTag(-20,-10,'★',ochre))+stamp(18,13,!j||!k)))+b(38,115,146,12,blue):
      b(37,111,142,14,brick)+page(109,k?78:94,.73,teal)+(k?lock(171,83,brick,.62):arrow([171,66],[171,98],deep)))+
      tile(198,69,133,44,(v?['各组都可用','限持星卡组']:['请放上去','不要放上去'])[k],k?mint:blush),
      v?k?'保留 only，只有持星卡的小组可用蓝桌。':'漏掉 only 扩大了允许范围。':k?'保留 not，原文要求不要放。':'漏掉 not，译文把禁止改成了允许。',
      '回到原句核对否定和适用条件。桌子例还应保留把手机放在包里的要求。'];
  });
  drawLab('it.distinguish-a-visible-expression-from-a-persons-feeling','故事没有换，标签变了吗','点明暗版本，打开故事文字核对感受。画卡和输出均为课堂给定的虚构记录。',[C('版本',['明亮','较暗']),C('故事',['合上','翻开'])],(v,k)=>{
    return [twin(v,(x,j)=>face(x,71,2.5)+(j?b(x-63,25,126,84,'#09163383'):'')+
      footer(x,j?'表情不明':'微笑',110))+toggle(1,k,k?bubble(181,36,'故事 · 我很紧张',146,sun):book(181,42,1.07)),
      '程序给'+(v?'暗图贴上“表情不明”':'亮图贴上“微笑”')+'。'+(k?'故事一直写角色紧张。':'打开故事再谈角色的感受。'),
      '两次分类标签不同，应复核画面条件。程序输出不能代替角色感受。'];
  });
  drawLab('it.disclose-generated-content-and-verify-before-sharing','想象图和实拍同展','点展签标清来源，再点两侧的圆形标记，对照有无出处。画面只作版面演示。',[C('展签',['无标注','列来源']),C('年份',['待核对','核实一处','另一处删去'])],(v,k)=>{
    return [halves(mint,sky)+r(2,j=>at(97+166*j,0,r(3,i=>house(-38+38*i,67,.78+i*.11,j?clay:plum))+barLabel(0,v?(j?'街景实拍 · 有时间':'古街 · 生成想象图'):'古街')+
      tap(1,(k+1)%3,stamp(0,114,j?k===2?true:null:k>=1?true:null)+d(0,114,19,'transparent'))))+
      toggle(0,v,metric(180,120,v?'已标注':'补展签',v?jade:deep,99)),
      (v?'两种来源已分开。':'先分清生成图和实拍。')+['解说仍有两处年份未核对。','一处有出处，另一处仍待处理。','保留有据的一处，删掉另一处。'][k],
      '生成标记只交代来源，无法替代核实。未能证实的年份要改正或删去并留下核验依据。'];
  });
  drawLab('it.check-generated-reasoning-against-task-constraints','一对数能推翻“任意”吗','固定第一个数为 1，拖动第二个数。把圆点两两配对，碰到反例还要核对前提。',[R('第二个数',1,9,2)],v=>{
    return [b(17,17,326,122,ice)+barLabel(180,'1 ＋ '+v+' ＝ '+(v+1),155)+r(5,i=>b(34+60*i,55,53,39,paper,10,smoke))+
      r(v+1,j=>ball(50+60*Math.floor(j/2)+21*(j%2),74,10,j?teal:orange))+xdrag(50+32.5*(v-1),117,32.5),
      v===1?'两数相同，违反题设，不能作反例。':v%2?'和为偶数，两个数不同且都是正整数，这是一组反例。':'和为奇数，这一个例子不能证明全部。',
      '1 和 3 符合前提，和为 4，可以推翻任意两个不同正整数的和是奇数的说法。'];
  });
  drawLab('it.compare-service-simulations-under-matched-demand','少等了几分钟','点客流卡，让两方案使用同一份请求或不同人数。等待值只取自题中给出的同批模拟。',[C('客流',['同一批请求','100 和 150 人']),C('方案',['原方案','新方案'])],(v,k)=>{
    return [twin(k,(x,j)=>barLabel(x,j?'新方案':'原方案')+people(x,75,v?j?6:4:4,sea,.79)+
      (v?footer(x,(j?150:100)+' 人 · 时长未给',138):gauge(x-62,82,124,12,j?5/8:1)+footer(x,(j?5:8)+' 分钟')),1),
      (k?'新方案。':'原方案。')+(v?'输入人数不同，不能单独归因于安排。':'同批模拟的平均等待从 8 分钟降到 5 分钟，少了 3 分钟。'),
      '应重放同一份按时刻到达的请求，比较同一指标。实际效果还要用同类时段验证。'];
  });
  drawLab('it.locate-a-scene-announcement-error-before-or-after-speech','蓝盒到底在哪边','点场景、描述与播报，再交换画面里两个盒子。示例播报始终照读文字。',[C('环节',['画面','文字','读出']),C('画面',['蓝左','蓝右'])],(v,k)=>{
    return [three(v,(x,j)=>barLabel(x,['镜头','描述','播报'][j],84)+[r(2,i=>b(x-37+i*39,54,34,40,i===k?river:orange,3,deep)),page(x,73,.95),sound(x,73,1.11)][j]+
      footer(x,!j&&!k?'蓝盒在左':'蓝盒在右',94)),
      k?'画面、文字、播报现在一致。':['画面清楚显示蓝盒在左。','描述首次改成右边，偏差出现在图转文时。','播报照读了错的文字，先查前一步。'][v],
      '对比相邻环节找第一次不一致的地方。画面没拍到的部分要说明未知。'];
  });
  // Classroom message cards use fictitious hosts and symbolic routes only.
  const server=(x,y,s=1,c=jade)=>at(x,y,r(3,j=>b(-27,-27+j*18,54,16,navy,3)+d(-17,-19+j*18,4,c)+l(-5,-19+j*18,17,-19+j*18,grey,2)),s);
  const packet=(x,y,s=1,c=gold)=>at(x,y,b(-17,-12,34,24,c,3,slate,1.4)+wire([[-15,-9],[0,2],[15,-9]],ink,1.2),s);
  const node=(P,s,c=deep)=>d(...P,15,c,paper,1.6)+txt(P[0],P[1]+5,s,27,paper,14);
  drawLab('it.distinguish-ip-address-purpose-and-version','多一位，多几种地址','拖动位数，查看由 0 和 1 组成的所有短地址。下方是缩小的课堂编码模型，不代表可分配地址数。',[R('位数',1,4,2,'位')],v=>{
    const n=2**v;
    return [b(17,17,326,122,night)+r(16,j=>{const x=82+67*(j%4),y=38+27*Math.floor(j/4);return b(x-29,y-11,58,22,j<n?deep:slate,4)+(j<n?txt(x,y+5,j.toString(2).padStart(v,'0'),56,paper,15):'')})+
      vdrag(34,38+(v-1)*27,27),v+' 位有 '+n+' 种组合。'+(v>1?'比 '+(v-1)+' 位多一倍。':'一位可以选 0 或 1。'),
      '每增加一位可把原来的每种编码各分为两种。IPv4 地址为 32 位，IPv6 为 128 位，组合数不是简单增加四倍。'];
  });
  drawLab('it.separate-service-port-from-host-address','给哪台主机的哪个服务','点主机，再点服务门。这里用甲乙和图符指代地址与端口，假设两台主机采用相同的服务约定。',[C('主机',['甲','乙']),C('服务',['阅览','留言'])],(v,k)=>{
    return [b(17,17,326,122,ice)+packet(48,79,1.21)+r(2,j=>{const y=48+60*j;return arrow([71,78],[103,y],v===j?jade:grey)+oneHot(0,v,j,141,y,server(-12,0,.68)+txt(21,5,charName(j),23),72,52)+
      r(2,i=>{const x=223+79*i;return oneHot(1,v===j?k:-1,i,x,y,i?packet(0,0):book(0,0,.89),67,47)})})+
      arrow([178,48+60*v],[194,48+60*v],teal)+l(184,74+60*v,225+79*k,74+60*v,ochre,2),
      '终点是'+charName(v)+'主机上的'+(k?'留言':'阅览')+'服务。'+(k?'同一个留言端口在另一台机器上也可被使用。':'主机不变，还可以改选另一服务。'),
      '先由地址定位主机，再由相应的传输端口区分服务。'];
  });
  drawLab('it.distinguish-local-connectivity-from-gateway-access','校外断了，校内还能用吗','点击校内和对外两段链路。沿着亮线检查本地打印机和外部图书馆能否到达。',[C('校内',['通','断']),C('对外',['外网断','外网通'])],(v,k)=>{
    const ok=!v&&k,edge=(a,q,on)=>seg(a,q,on?jade:brick,4,on?'':'5 5')+stamp(...mix(a,q),!!on,.87);
    return [b(17,17,218,122,mint)+b(242,17,101,122,sky)+pc(52,71,.56)+server(156,71,.69)+b(191,31,38,24,slate)+b(194,22,32,15,paper)+b(193,43,34,18,chalk,1,deep)+house(302,69,1.08)+
      toggle(0,v,edge([86,72],[133,72],!v))+l(169,62,196,49,sea,3)+toggle(1,k,edge([177,75],[269,75],k))+
      footer(76,'校内电脑',98)+footer(182,'打印机',92,v?slate:jade)+footer(292,'外部馆',89,ok?jade:slate),
      v?'电脑与校内交换设备未接通，两条路径都中断。':'本地路径可用，'+(k?'外部链路也接通。':'本地仍可发往打印机，不能据此确认外部可用。'),
      '本地连接与通往外部的路径分别检查。此图假设地址和其他条件都正常。'];
  });
  drawLab('it.separate-the-web-from-other-internet-services','两个入口，一只邮箱','点浏览器或独立客户端，再把信沿路线拖到收件端。这里只演示收取同一封信。',[R('进度',0,100,54,'%'),C('入口',['网页','邮件客户端'])],(v,k)=>{
    const A=[[54,77],[183,59+k*38],[307,77]],t=[0,50,100],P=traverse(A,t,v);
    return [b(17,17,326,122,ice)+server(52,75,1)+r(2,j=>oneHot(1,k,j,183,33+j*94,txt(0,5,j?'邮件客户端':'浏览器',98),111,28))+
      cell(304,76,1.15,v===100?packet(0,-4,.79):'')+wire(A,sea,2,'4 4')+waypoints(A,t,packet(...P,.95,orange)+d(...P,18,'transparent')),
      (k?'独立邮件客户端不必打开网页。':'网页也是读取邮件的一种入口。')+(v===100?'收到的仍是同一封信。':'两种入口都可经互联网访问邮箱。'),
      '万维网是互联网承载的服务之一。访问邮件不一定要经浏览器。'];
  });
  drawLab('it.trace-a-web-request-to-the-named-resource','同一路径会打开同一份清单吗','点纸面网址的主机和路径部分，观察目标怎样变化。示例仅为不可访问的课堂地址卡。',[C('主机',['museum','art','book']),C('路径',['/hall','/map','/list'],1)],(v,k)=>{
    const host=['museum','art','book'][v],path=['/hall','/map','/list'][k];
    return [b(17,17,326,122,ice)+tap(0,(v+1)%3,pinboard(130,35,host+'.example',170,mint))+tap(1,(k+1)%3,pinboard(266,35,path,94,gold))+
      r(3,j=>oneHot(0,v,j,66+79*j,93,house(0,-8,.87,[teal,rasp,blue][j])+txt(0,28,['馆','画','书'][j],58),71,75))+
      tap(1,(k+1)%3,arrow([251,91],[271,91])+[house(303,90),snap(303,91,.95),page(302,90,1.18)][k]),
      '当前主机 '+host+'.example，路径 '+path+'。'+(k===2?'相同的 /list 配上不同主机，仍要分别核实。':'同一主机下，不同路径可以指向不同资源。'),
      '馆方导览和地图用不同路径。art 与 book 两张清单卡的主机名不同。'];
  });
  drawLab('it.explain-network-interchange-and-alternative-paths','断开一段，还有路吗','点乙到丙之间的线，再点下方的节点决定是否增加备用路径。各节点采用同一消息约定。',[C('乙至丙',['连通','中断'],1),C('经丁',['没有','可用'])],(v,k)=>{
    const A=[60,75],B=[159,38],D=[159,117],E=[286,75];
    return [b(17,17,326,122,ice)+seg(A,B,teal,4)+toggle(0,v,seg(B,E,v?brick:teal,4,v?'4 5':'')+stamp(222,57,!v))+
      toggle(1,k,wire([A,D,E],k?teal:grey,4,k?'':'4 5')+node(D,'丁',k?jade:slate))+node(A,'甲')+node(B,'乙')+node(E,'丙')+
      packet(...(!v?mix(B,E,.76):k?mix(D,E,.76):mix(A,B,.7)),.77),
      !v?'甲经乙可达丙。':k?'乙至丙中断，甲仍可经丁到达丙。':'只剩甲至乙可走，无法传到丙。',
      '备用路径必须实际可用。连线以外，各端还要遵守相同的消息约定。'];
  });
  drawLab('it.choose-next-hop-with-a-destination-table','下一站和最终目的地','点包上的目的地，拖动转交次数。甲的纸面表写去丁交乙、去丙交戊，乙表可切到回送甲的情况。',[R('转交',0,3,1,'次'),C('目的地',['丁','丙']),C('乙的表',['继续到丁','回送甲'])],(v,k,z)=>{
    const P=[[78,76],[162,41],[162,113],[295,41],[295,113]],a=k?[0,2,4,4]:z?[0,1,0,1]:[0,1,3,3];
    return [b(17,17,326,122,ice)+r(2,j=>wire([P[0],P[j+1],P[j+3]],grey,2,'4 4'))+wire(a.slice(0,v+1).map(i=>P[i]),jade,4)+
      P.map((q,j)=>at(...q,node([0,0],'甲乙戊丁丙'[j],j===a[v]?jade:deep)) ).join('')+
      toggle(1,k,at(...P[a[v]],packet(-42,0,.96)+pinboard(-42,0,k?'丙':'丁',19,gold)))+toggle(2,z,metric(223,76,z?'乙 → 甲':'乙 → 丁',z?brick:slate,87))+xdrag(60+77*v,137,77),
      '已走 '+a.slice(0,Math.min(v+1,k||!z?3:4)).map(j=>'甲乙戊丁丙'[j]).join(' → ')+'，目的地仍写'+(k?'丙':'丁')+'。'+(!k&&z&&v>=2?'开始绕回，检查转发表。':''),
      '转交给下一站不用改写最终目的地。到达后再拖也不继续转交。'];
  });
  const robot=(x,y,s=1)=>at(x,y,b(-31,-27,62,41,teal,12,slate,1.5)+b(-24,-20,48,22,navy,9)+
    r(2,j=>glint(-10+20*j,-9,5,gold)+d(-22+44*j,18,9,ink)+d(-22+44*j,18,4,grey))+l(0,-27,0,-37,ink,2)+d(0,-38,4,orange),s);
  drawLab('it.trace-how-a-module-changes-a-whole-system-function','能走，能播放吗','点两块功能板，在图中模拟连接或断开。拖动回放看各自的作用，只展示声音标记。',[R('回放',0,100,66,'%'),C('行走',['接通','断开']),C('播放器',['接通','断开'],1)],(v,k,z)=>{
    const x=59+(k?0:2.26*v);
    return [b(17,17,326,122,ice)+l(33,113,321,113,grey,4)+r(2,j=>toggle(j+1,j?z:k,metric(90+j*179,36,['行走','播放'][j]+((j?z:k)?' · 断':' · 通'),(j?z:k)?slate:jade,119)))+
      robot(x,84,.94)+sound(x+34,67,.77,deep,!z)+xdrag(59+2.26*v,130,2.26),
      (k?'位置不变。':'行走模块接通，沿轨道移动。')+(z?'播放模块断开，声音标记关闭。':'播放模块已连接。'),
      '只移除播放器时行走仍可工作。比较断开与恢复两次的记录，定位相应功能。'];
  });
  drawLab('it.validate-interoperable-iot-replacement','同一温度，不同刻度','点模块换接课堂数据。乙用十分之一摄氏度，拖动参考读数，在显示屏切换解释方法。',[R('参考',10,35,23,'℃'),C('模块',['甲','乙','缺记录'],1),C('显示',['直接使用','按约定处理'])],(v,k,z)=>{
    const raw=v*(k===1?10:1),out=k===2?z?'暂无':'0 ℃':(z?v:raw)+' ℃';
    return [b(17,17,326,122,ice)+r(3,j=>oneHot(1,k,j,47+j*65,67,(j===2?stamp(0,-6,null):sensor(0,-7,.64))+txt(0,25,['甲','乙','空'][j],37),53,70))+
      arrow([208,69],[232,69])+toggle(2,z,device(285,73,.94,txt(0,-7,'显示值',75,slate,13)+txt(0,17,out,91,deep,19)))+
      xdrag(50+(v-10)*5.63,123,5.63)+metric(271,125,k===2?'无输入':'模块返回 '+raw,deep,128),
      (k===2?'没有记录。':(k?'乙返回 ':'甲返回 ')+raw+'。')+'显示 '+out+'。'+(k===2&&!z?'不能用零替代缺项。':k===1&&!z?'乙的数字要除以 10。':'本例解释方式吻合。'),
      '替换前对照同一参考量，正常值、单位和缺项处理都要验证。'];
  });
  drawLab('it.trace-dependencies-in-a-smart-service','屏幕亮着，位置还新吗','拖动最后一条位置记录的年龄。点站牌切换昨日时刻表和实时预测，旧表只能作历史资料。',[R('距上次更新',0,40,40,'分',5),C('查看',['昨日表','实时位置'])],(v,k)=>{
    const x=306-v*4;
    return [b(17,17,326,122,sky)+l(100,97,322,97,slate,8)+l(100,97,322,97,paper,1.4,'8 6')+
      toggle(1,k,device(67,71,.76,k?stamp(0,0,v?null:true,1.43):page(0,0,1.1)))+flag(308,91,.97)+
      xdrag(x,120,-4,b(x-21,60,42,28,teal,5)+r(2,j=>d(x-13+26*j,88,5,ink)+b(x-16+18*j,64,13,11,sky,1)))+
      barLabel(197,'记录距今 '+v+' 分',149),
      (k?'看实时输入。':'昨日表可以显示。')+(v?'位置是 '+v+' 分钟前的。图中车代表旧记录，不能当作当前实况。':'有刚更新的位置记录，还需核对预测和调度。'),
      '旧表能显示无法证明实时位置仍有效。遇到输入中断，检查时标和人工核对渠道。'];
  });
  const blossom=(x,y,s=1,open=true)=>at(x,y,l(0,14,0,34,jade,3)+leafBlade(0,30,.5,62)+r(6,j=>oval(12*cos(j*60)*(open?1:.31),10*sin(j*60),7,10,pink,rasp,.8))+d(0,1,open?8:4,gold),s);
  drawLab('it.explain-what-many-examples-add-to-a-prediction','样本里有这样的花吗','点卡片改变花朵状态，切换样本集。图示只比较覆盖情况，不据图片数量估计准确率。',[C('新照片',['晴天盛开','阴天半开'],1),C('已核对图',['多为盛开','补半开图'])],(v,k)=>{
    return [halves(ice,v?smoke:sky)+barLabel(97,'带花名的样例')+r(4,j=>toggle(1,k,at(50+j*31,79,blossom(0,0,.72,!k||j<2)+stamp(0,36,true,.79))))+
      toggle(0,v,blossom(263,76,1.32,!v)+(v?cloud(301,47,1.26):bulb(307,46,12))+footer(263,!v||k?'有近似状态':'尚缺近似图')),
      v&&!k?'样本以晴天盛开的花为主，阴天半开的结果只能当候选。':'有相近开花状态的核实图，仍要比对具体花名、视角和条件。',
      '保留多角度、多状态和已核实花名的样例。缺少相近状态时应谨慎解释。'];
  });
  drawLab('it.check-a-prediction-against-later-observations','下一次真的按时来了吗','拖动时间观察预测与实际。蓝色是已观察的播报，虚线代表预测。示例中此前每隔十分钟一次。',[R('9时后分钟',30,65,57,'分'),C('后续',['仍按原间隔','设置改变'])],(v,k)=>{
    const X=t=>42+(t-30)*7.8;
    return [chartBG()+l(39,85,318,85,slate,2)+r(4,j=>{const t=30+j*10,x=X(t);return txt(x,116,timer(540+t),68,deep,13)+
      (v>=t&&(!k||t<60)?sound(x,65,.85)+d(x,85,4,teal):j===3?d(x,65,17,'none',grey)+l(x,38,x,88,slate,2,'3 3'):'')})+
      (k&&v>=55?flag(X(55),82,1,orange):'')+xdrag(X(v),133,7.8,l(X(v),28,X(v),121,ochre,2)),
      (v<50?'继续查看后面的记录。':v<60?'按已有间隔预测 10 点播报，仍待核对。':k?'本例中 9:55 改了设置，10 时未播。留下偏差再观察。':'10 时出现了播报，和预测相符。'),
      '预测与事实分开记。设置改动后不能把旧间隔直接套到以后。'];
  });
  drawLab('it.design-algorithm-and-verify-by-running','连续两次和累计两次','拖动输入序列。桶盖起初关闭，遇人就开。比较有人时清零和不清零两个程序。',[R('处理到',0,5,4,'张'),C('无人计数',['连续','累计'])],(v,k)=>{
    const input=[1,0,1,0,0],states=[];let count=0,on=false;
    input.forEach(q=>{if(q){on=true;if(!k)count=0;}else if(++count>=2)on=false;states.push([on,count]);});
    const [open,n]=v?states[v-1]:[false,0];
    return [b(17,17,326,122,ice)+r(5,j=>tap(0,j+1,at(47+39*j,63,(input[j]?face(0,-7,1):d(0,-7,12,paper,grey,1))+
      txt(0,30,j>=v?'·':states[j][0]?'开':'关',34,deep))))+
      toggle(1,k,b(251,69,64,48,teal,4)+at(248,66,b(-3,-5,77,9,deep,3),1,open?-32:0)+txt(282,101,'计数 '+n,57,paper,13))+
      xdrag(28+39*v,123,39),
      '第 '+v+' 步，计数 '+n+'，盖'+(open?'开':'关')+'。'+(v===4?k?'累计计数使它提前关了。':'第三张有人已清零，第四张还不能关。':''),
      '按连续规则应为开、开、开、开、关。用无人、有人、无人能区分两种计数。'];
  });
  drawLab('it.select-a-sensing-channel-for-a-classification-task','样子相同，记录够吗','切换辨认任务，再点相机、话筒或触觉板。用同样的观察时间看两份记录能否分开。',[C('任务',['盒内节奏','表面凹凸']),C('记录',['外观','声音','触觉'])],(v,k)=>{
    const ok=v+1===k;
    return [b(17,17,326,122,ice)+r(3,j=>oneHot(1,k,j,49,38+39*j,[eye(0,0),mic(0,0,.67),sensor(0,0,.55)][j],51,35))+
      r(2,j=>at(153+j*123,70,b(-54,-44,108,84,paper)+(!k?b(-31,v?-4:-25,62,v?9:50,warm,3,oak):!ok?stamp(0,0,null,1.4):k===1?
        r(j?6:3,i=>l(-36+i*(j?14:28),-21,-36+i*(j?14:28),19,sea,5)):
        wire(Array.from({length:15},(_,i)=>[-43+6*i,j?12*cos(i*90):0]),jade,3))+metric(0,52,charName(j),deep,74)) ),
      ok?v?'触觉记录在同一条件下有差异，还可重复测量。':'同一时长，乙的间隔更短。':'这组资料没有记录任务需要的差异。',
      '外观相同可以有不同的内部节奏或表面触感。用能记录目标特征的渠道比较。'];
  });
  drawLab('it.use-html-elements-to-express-page-structure','大字就是标题吗','点页面结构和字号，再看右侧阅读工具能读出多少个并列项。',[C('结构',['三个标题','三段文字','三项列表']),C('字号',['常规','放大'])],(v,k)=>{
    return [halves(ice,mint)+b(23,23,147,108,paper,2)+r(3,j=>toggle(1,k,at(95,44+j*33,(v===2?d(-51,-4,4,deep):'')+
      txt(0,5,['科学日','跳绳赛','故事会'][j],99,v===0?deep:ink,k?21:15))))+
      r(3,j=>item(262,37+j*29,['h2 标题','p 段落','li 列表项'][j],135,v,0,j))+footer(262,['3 个标题','3 个段落','列表 · 3 项'][v]),
      (k?'文字放大了，':'常规字号，')+['结构仍是标题。','结构仍是段落。','一个列表下有三个并列活动。'][v],
      '并列活动用列表结构组织。主标题也应有标题标记，字号大不能代替结构。'];
  });
  drawLab('it.apply-a-css-rule-only-to-the-intended-elements','改一条样式，影响哪些段落','点左边六段中的任一段，给它添加或移除 notice。点选择器，比较两条规则选中的范围。',[C('选择器',['.notice','p']),...Array.from({length:6},(_,j)=>C('第 '+(j+1)+' 段',['普通','notice'],+(j===1||j===4)))],(v,...a)=>{
    const selected=j=>!!a[j],n=r(6,j=>v||selected(j)?'1':'').length;
    return [b(17,17,326,122,ice)+r(6,j=>at(85+166*(j%2),36+36*Math.floor(j/2),toggle(j+1,a[j],b(-57,-14,143,31,paper)+tickBox(-43,0,selected(j))+
      txt(-18,5,'P'+(j+1),24,deep,13)+r(3,i=>l(2,-7+7*i,77-14*i,-7+7*i,v||selected(j)?deep:grey,3)))))+
      txt(177,137,'深蓝 '+n+' 段',160,ink,13),
      '带 notice 标记的段落有 '+r(6,j=>selected(j)?'1':'').length+' 段。'+(v?'p 选中全部六个段落。':'.notice 只改变标记段。'),
      '初始页面仅第 2、5 段带 notice，修改这个类时其他段落保留原样。'];
  });
  drawLab('it.resolve-relative-page-links-after-moving-a-site','首页搬进子目录了','点首页改变它所在的目录。再修改相对链接，看看它从哪里起步，能否找到画册。',[C('首页位置',['根目录','news 内'],1),C('链接',['gallery.html','../gallery.html'])],(v,k)=>{
    const hit=v===k;
    return [b(17,17,326,122,ice)+fileBox(45,43,.8)+wire([[45,65],[45,109],[68,109]],slate,2)+fileBox(83,105,.78)+txt(82,137,'news',69)+
      toggle(0,v,at(144,45+61*v,page(0,0,.85)+txt(37,5,'首页',43)+b(-21,-24,80,48,'transparent')))+
      toggle(1,k,wire([[208,45+61*v],[226,45+61*v],[226,45+61*(v-k)],[252,45+61*(v-k)]].map(([x,y])=>[x,Math.max(23,y)]),hit?jade:brick,3)+
      snap(294,45,.97)+emphasize(260,83,67,44,false)+txt(294,108,'未放置',64,slate,13)+stamp(236,116,hit)),
      v?k?'从 news 返回上一级，找到画册。':'会先找 news 里的 gallery.html，那里没有画册。':k?'超出本图的目录范围，需核对实际层级。':'首页与画册在同一层，直接找同目录文件。',
      '把目录整体原样复制，内部关系仍可保留。单独移动首页要重新检查相对路径。'];
  });
  drawLab('it.use-markdown-to-preserve-heading-levels-in-preview','把采访移到正确一级','拖动缩进改变井号数量。切换观鸟笔记，比较平级栏目与栏目下一级的区别。',[R('井号',1,3,3,'个'),C('文稿',['校报','观鸟笔记'])],(v,k)=>{
    const labels=k?['观鸟笔记','春季','湖边']:['校报','新闻','采访','文艺'];
    return [halves(ice,mint)+labels.map((s,j)=>{const level=j===2?v:j?2:1,y=36+j*29;return at(97,y,
      tile(-71,-13,143,26,'#'.repeat(level)+' '+s,j===2?gold:paper,deep,14))+
      pinboard(240+22*(level-1),y,s,88,j===2?gold:paper)}).join('')+xdrag(181+22*(v-1),94,22),
      '#'.repeat(v)+' '+labels[2]+' 是第 '+v+' 级。'+(k?v===3?'比春季低一级。':'要放在春季下面一级。':v===2?'和新闻、文艺平级。':'还没有和新闻平级。'),
      '校报用两个井号加空格写采访。观鸟笔记例中湖边用三个井号加空格。'];
  });
  drawLab('it.distinguish-a-local-bluetooth-link-from-an-internet-uplink','本地更新了，云端呢','拖动计数器。点两段连线，比较平板和远端展板何时能收到新记录。无实时连接处仅保留旧值。',[R('新计数',1,15,8),C('蓝牙',['本地通','断']),C('上行',['上行断','上行通'])],(v,k,z)=>{
    const screen=(x,on)=>device(x,73,.74,txt(0,7,on?v:'旧值',78,deep,21),on?mint:ice);
    return [b(17,17,326,122,ice)+sensor(51,71,1.14)+barLabel(51,v,51)+screen(174,!k)+screen(300,!k&&z)+cloud(287,32,.96)+
      toggle(1,k,arrow([82,70],[130,70],k?brick:jade)+stamp(106,70,!k,.86))+
      toggle(2,z,arrow([218,70],[255,70],z?jade:brick)+stamp(237,70,!!z,.86))+
      footer(172,'平板',81)+footer(298,'展板',76)+xdrag(33+(v-1)*5.86,119,5.86),
      k?'本地断开，平板没收到这个新值。':z?'平板和远端展板都收到 '+v+'。':'只有平板收到 '+v+'。再查上行转发与接收记录。',
      '本地蓝牙与通向平台的连接是两段路径。平板读数正常不能保证云端也已更新。'];
  });
  drawLab('it.route-mqtt-messages-by-subscribed-topic','一条发布，两块屏','点两块屏改变订阅主题。再选一次发布，只有主题完全匹配时才连出绿色箭头。',[C('消息',['东棚温度','西棚温度']),C('甲屏',['东棚','西棚']),C('乙屏',['东棚','西棚'],1)],(v,k,z)=>{
    const a=[k,z],n=a.filter(i=>i===v).length;
    return [b(17,17,326,122,ice)+server(65,72,1.13)+barLabel(67,'服务台',84)+footer(76,v?'西棚 19℃':'东棚 21℃',103)+a.map((q,j)=>{
      const y=49+j*59,ok=v===q;return arrow([100,77],[160,y],ok?jade:grey,ok?'':'4 4')+toggle(1+j,q,
      metric(207,y,charName(j)+'订'+(q?'西棚':'东棚'),ok?jade:slate,86)+device(295,y,.69,txt(0,6,ok?(v?19:21)+' ℃':'—',80,deep,20)))}).join(''),
      '发布 1 次，有 '+n+' 屏匹配。'+(n===2?'两块屏都订阅了相同主题。':'比较东西棚，温度相同类型也不能混发。'),
      '甲订东棚、乙订西棚时，东棚 21 ℃ 发给甲。要同时收到就订同一主题并确认到达。'];
  });
  drawLab('it.separate-a-monitoring-alert-from-a-confirmed-response','显示、接收、确认分开记','点事件号，拖动日志。问号表示当时尚无对应记录，不能替人补上确认。',[R('日志行',1,4,4),C('事件',['E3','E4'])],(v,k)=>{
    const flow=[['E3','显示'],['E4','显示'],['E3','接收'],['E4','人工确认']];
    return [halves(ice,mint)+flow.map(([e,n],j)=>item(97,34+29*j,e+' · '+n,143,k,1,j%2,j<v?gold:ice)).join('')+
      r(3,j=>{const seen=j===0?v>k:j===1?!k&&v>=3:!!k&&v>=4;return stamp(230,39+37*j,seen?true:null)+txt(283,44+37*j,['显示','接收','确认'][j],76)})+
      vdrag(191,34+29*(v-1),29),
      '截至第 '+v+' 行，E'+(k+3)+(k&&v>=4?'已有人工确认记录。':!k&&v>=3?'有显示和接收，未见人工确认。':'尚无人工确认记录。'),
      '按事件编号逐项核对。只在 E4 找到人工确认，不能挪给 E3。'];
  });
  const net=(x,y,h=1,j=3)=>{
    const P=i=>[-39+39*i,0],points=[[-20,20],[-30,0,30],[-15,15]];
    return at(x,y,r(2,i=>points[i].map(v=>points[i+1].map(w=>l(P(i)[0],v,P(i+1)[0],w,i<j?sea:smoke,1.7)).join('')).join(''))+
      r(3,i=>points[i].map(v=>d(P(i)[0],v,7,i<=j?teal:grey,paper)).join('')),h);
  };
  drawLab('it.tell-search-rules-and-learning-apart','推荐是怎样得出的','点一条记录，再横拖查看下一步，找出试候选、查规则和用样例更新的差别。',[C('机制',['排日程','分类表','学习记录']),R('步骤',1,3,2)],(v,k)=>{
    return [b(17,17,326,122,ice)+r(3,j=>tap(1,j+1,at(72+108*j,76,b(-48,-55,96,108,k===j+1?sun:paper)+
      [calendar(0,-6,.92,['冲突','空闲','排定'][j],j?jade:brick),[book(0,-6),page(0,-6,.96),fileBox(0,-6)][j],net(0,-6,.79,j)][v]+
      txt(0,43,[['排除','再试','停止'],['取书','查表','归架'],['样例','调整','新例']][v][j],72))))+
      xdrag(72+(k-1)*108,137,108,'',1),[
      ['第一个候选冲突，排除它。','再查可用时段。','找到可行安排后可停止搜索。'],
      ['先取待归类的书。','按管理员写好的表查。','分类表变了，结果也可能变。'],
      ['使用已有核实结果的样例。','从训练记录中自动调整判断方法。','将学到的方法用于新记录。']][v][k-1],
      '不同方法可能输出同一结果。要查有没有用带标注的记录自动调整方法的证据。'];
  });
  drawLab('it.interpret-the-limits-of-a-blind-dialogue-test','八名读者怎么判断','拖动误认人数，红叉表示误认。点对话框切换界面，蓝点若只跟着程序，就额外泄露了答者身份。',[R('误认人数',0,8,6,'人'),C('界面',['统一','带提示'])],(v,k)=>{
    return [b(17,17,326,122,ice)+toggle(1,k,bubble(99,39,'你好，今天呢？',135)+bubble(267,39,'我们再聊聊。',130)+(k?d(320,48,6,blue):''))+
      r(8,j=>tap(0,j+1,at(51+37*j,88,face(0,0,.95)+stamp(0,24,j>=v,.72))))+xdrag(33+37*v,137,37),
      '这次 8 人中有 '+v+' 人把程序认成人。'+(k?'只给程序加标记，会引入文字之外的线索。':'界面一致，判断依据更接近对话本身。'),
      '题设中有六人误判。该次结果只反映特定条件下的判断表现，不证明系统具有人类全部能力。'];
  });
  drawLab('it.identify-symbolic-connectionist-and-interaction-based-ai','什么信息改变了下一步','点方法和过程标记，把规则连接、标注训练、动作回报分开看。',[C('依据',['邻接规则','图像样例','环境回报']),R('推进',0,2,1)],(v,k)=>{
    const pts=[[48,98],[169,42],[304,94]];
    return [b(17,17,326,122,ice)+[
      wire(pts,grey,3,'3 3')+wire(pts.slice(0,k+1),teal,4)+pts.map((P,j)=>tap(1,j,node(P,charName(j),j<=k?jade:slate))).join(''),
      leafCard(62,72,1)+arrow([91,71],[118,71])+net(174,73,1.1,k)+arrow([231,71],[256,71])+stamp(286,71,k===2?true:null,1.4),
      robot(64+108*k,86,.84)+flag(312,98)+r(2,j=>pinboard(109+j*115,39,['尝试动作','回报改变选择'][j],112,j<k?gold:paper))
      ][v]+xdrag(55+122*k,127,122,'',1),
      [['查甲站邻接表。','甲可到乙，接着查乙。','规则允许换乘时，可以经乙到丙。'],['样本有核实类别。','按样例调整连接。','再看新图上的输出。'],['小车先试行动作。','根据环境后果取得回报。','回报影响下一次动作选择。']][v][k],
      '串联明确规则属于推理。由标注训练与按行动后果调整选择都有学习证据，来源不同。'];
  });
  drawLab('it.relate-ai-milestones-to-the-tasks-they-enabled','在两种棋盘间读年表','依次点年份，比较讨论、研究聚会和两项专门比赛。年表按事件排列，间距不表示年份差。',[C('事件',['1950','1956','1997','2016'],2)],v=>{
    const years=[1950,1956,1997,2016],title=['图灵讨论','达特茅斯聚会','深蓝 · 国际象棋','AlphaGo · 围棋'];
    return [halves(ice,mint)+l(42,32,42,122,teal,3)+years.map((n,j)=>tap(0,j,d(42,33+29*j,7,j===v?ochre:jade)+pinboard(105,33+29*j,n,86,j===v?gold:paper))).join('')+
      [bubble(264,66,'机器的表现？',123),people(263,96,4,teal,1.23),
      r(64,j=>b(231+j%8*8,35+Math.floor(j/8)*8,8,8,(j+Math.floor(j/8))%2?deep:paper,0)),
      b(228,31,70,70,warm)+r(7,j=>l(233+j*10,36,233+j*10,96,slate,1)+l(233,36+10*j,293,36+10*j,slate,1))+
      r(7,j=>d(243+10*(j%3),46+10*Math.floor(j/3),4.6,j%2?paper:ink,slate,.5))][v]+footer(263,title[v],148),
      years[v]+' 年，'+['图灵讨论机器表现。','举行达特茅斯夏季研究聚会。','深蓝在国际象棋系列赛获胜。','AlphaGo 在围棋系列赛获胜。棋盘只画局部。'][v],
      '两次赛果来自不同年代、不同系统和不同棋类任务，不能外推到所有判断。'];
  });
  drawLab('it.distinguish-generating-a-new-example-from-retrieving-a-stored-one','新颖的画面来自哪里','点本次的过程记录，拖动输出进度。左边为已有画面，右边出现一张候选图。',[R('输出过程',0,100,72,'%'),C('记录',['调用编号','生成候选'])],(v,k)=>{
    const f=v/100;
    return [halves(ice,mint)+r(3,j=>snap(50+46*j,66,.59,[sky,pink,warm][j]))+footer(97,'档案 A · B · C')+
      (k?net(168,70,.74,Math.round(f*2))+shade(f,snap(276,71,1.34,plumice,teal)):
      snap(96+175*f,66,.59+f*.72,pink))+footer(267,k?'候选生成':'返回 B',108)+xdrag(50+v*2.6,142,2.6),
      k?'记录说明按所学规律产生候选。右图仅示意生成过程。':'返回档案中的 B 号文件，属于检索。',
      '判断依据是可回查的输出过程，不能只凭画面是否新颖。'];
  });
  drawLab('it.match-multimodal-input-evidence-and-output-to-a-task','字幕里的掌声从哪里来','拖动回放，点画面和音轨开关。第 2 格有人上台，第 3 格有掌声事件，图中不播放录音。',[R('时间格',1,4,3),C('画面',['有画面','缺画面']),C('音轨',['同步','未提供'])],(v,k,z)=>{
    return [b(17,17,326,122,ice)+toggle(1,k,device(93,66,1.07,k?stamp(0,0,null):people(0,24,v>=2?3:0,teal,1.1)+b(-46,21,92,5,clay)))+
      toggle(2,z,b(176,30,155,72,z?smoke:night)+(z?stamp(253,64,null):waveform(188,65,26,v===3?1.39:.2,grass)))+
      r(4,j=>tap(0,j+1,b(47+70*j,112,62,17,j+1===v?gold:smoke)))+xdrag(78+(v-1)*70,121,70),
      '第 '+v+' 格。'+(k?'缺画面。':v===2?'三人上台。':v>2?'三人在台上。':'舞台空。')+(z?'缺少音轨，不能据图添加掌声。':v===3?'同步记录有掌声。':'此格未标掌声。'),
      '带时刻的字幕应分别核对镜头与同步音轨。静止照片不足以判定当时的声音。'];
  });
  drawLab('it.refine-a-generation-request-and-check-the-result','诗墙有四行，还要查什么','点任一行，再拖动字数检查版式。每格代表一个正文字，主题另读原文核实。',[C('选行',['第1行','第2行','第3行','第4行'],2),R('该行字数',5,9,8,'字')],(v,k)=>{
    return [halves(ice,mint)+r(4,j=>tap(0,j,at(97,35+28*j,b(-75,-12,150,25,v===j?gold:paper)+r(j===v?k:7,i=>b(-64+i*14,-6,11,13,i>6?brick:teal,1)))))+
      barLabel(264,'每行目标 7 字')+r(7,i=>b(201+i*18,67,14,14,i<k?leaf:paper,1,slate))+xdrag(217+23*(k-5),109,23,'',1),
      '第 '+(v+1)+' 行 '+k+' 字。'+(k===7?'四行字数都符合，仍要读正文核实初雪主题。':'有四行，字数仍未符合要求。'),
      '逐项核对数量、内容和用途。需要修改时点明哪一项要保留，哪一项要调整。'];
  });
  drawLab('it.match-a-sound-generation-method-to-its-source','同一句播报的三份日志','点日志追踪参数、录音片段或生成模型。只有波形示意，不读取麦克风或播放音频。',[C('方式',['参数合成','片段拼接','模型生成']),R('片段或进度',1,3,2)],(v,k)=>{
    return [b(17,17,326,122,ice)+[wire(Array.from({length:120},(_,i)=>[34+i,74+19*sin(i*9*k)]),blue,2),
      r(3,j=>item(97,41+34*j,['01 花房','02 开','03 放'][j],111,k,1,j+1)),net(95,72,1.18,k-1)][v]+
      arrow([158,74],[192,74])+waveform(205,73,k*8,.99,teal)+xdrag(207+(k-1)*55,118,55,'',1),
      ['按频率、时长等参数产生波形，无需选录音。','记录有片段编号、顺序和接缝，支持拼接。','记录显示利用所学规律逐步输出候选。'][v],
      '同一句话可以来自不同处理路径。判断依据是输入材料和处理日志。'];
  });
  const buttonChip=(x,y,round,c,holes=2,s=1)=>at(x,y,(round?d(0,0,17,c,ink):b(-16,-16,32,32,c,4,ink))+
    r(holes,j=>d(...polar([0,0],7,360*j/holes+(holes===4?45:0)),2.9,paper)),s);
  drawLab('it.distinguish-features-from-verified-training-labels','同一张照片贴了两种标签','点图中两份记录核对孔数，拖动放大倍率。照片是输入，经过核实的类别才是训练目标。',[C('记录',['第一份','第二份']),R('放大',1,4,2,'倍')],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>oneHot(0,v,j,97,49+58*j,buttonChip(-37,0,true,blue)+txt(22,5,j?'四孔':'两孔',69),137,50))+
      buttonChip(262,72,true,blue,2,.82+.48*k)+xdrag(217+(k-1)*30,126,30,'',1),
      '两份使用同一张图。'+(v?'第二份“四孔”与图不符。':'第一份标的“两孔”与照片相符。'),
      '冲突标签先回看原件，按共同规则更正。看不清的先搁置，不能把拍摄时间当形状标签。'];
  });
  drawLab('it.compare-candidate-tree-splits-on-labeled-training-cases','同八张卡，怎样分得更清楚','点分组方式。图中甲类为圆口、乙类为方口，每类各有两红两蓝。再点分支，查其中的真实标签。',[C('第一问',['看槽口','看颜色']),C('分支',['上支','下支'])],(v,k)=>{
    return [b(17,17,326,122,ice)+polygon([[24,75],[73,30],[121,75],[73,120]],gold,oak,1.5)+toggle(0,v,txt(73,80,v?'颜色':'槽口',75))+
      r(2,j=>arrow([120,75],[146,48+j*60],j===k?jade:grey)+oneHot(1,k,j,240,48+j*60,
        r(4,i=>{const cls=v?Math.floor(i/2):j,c=v?j:Math.floor(i/2);return at(-65+43*i,0,buttonChip(0,-8,!cls,c?river:coral,2,.77)+
        txt(0,19,charName(cls),27,ink,13))}),183,54)),
      (k?'下':'上')+'分支里，'+(v?'甲乙各 2 张，两种颜色都混有两类。':k?'4 张都是乙。':'4 张都是甲。')+'只比较这批带标签样例。',
      '按槽口分的两支各含一类，优于本例按颜色分。新样例表现仍需另测。'];
  });
  drawLab('it.interpret-unlabeled-clusters-through-features-and-group-count','红圆和红方还能同组吗','点颜色、形状或两者，追踪同四颗无标签纽扣的位置。细分规则只作分组演示。',[C('依据',['只比颜色','只比形状','形色都看']),C('追踪',['红圆','红方','蓝圆','蓝方'])],(v,k)=>{
    const g=i=>v===0?i>>1:v===1?i%2:i;
    return [b(17,17,326,122,ice)+r(v===2?4:2,j=>b(24+j*(v===2?79:158),26,v===2?73:151,104,[blush,mint,sun,sky][j],8,grey,1))+
      r(4,i=>{const x=v===2?60+79*i:61+158*g(i)+75*(v===0?i%2:i>>1);return tap(1,i,buttonChip(x,74,i%2===0,i>1?river:coral,2,1.39)+
        (k===i?d(x,74,31,'none',ochre,3):'')+txt(x,120,i+1,32))}),
      '第 '+(k+1)+' 颗在第 '+(g(k)+1)+' 组。'+(v===0?'两颗红纽扣同组。':v===1?'红圆和蓝圆同组。':'四个组合分成四组。'),
      '红圆与红方先同组，改按形状后分开。分组依据与组数都会影响结果。'];
  });
  drawLab('it.distinguish-known-targets-from-unlabeled-learning-signals','什么时候拿到类别名','拖动分组过程，再点资料袋。观察训练时有没有可核对的目标。贝壳的深浅是输入特征。',[R('分组进度',0,100,74,'%'),C('名称',['分好后才命名','事先就有类别'])],(v,k)=>{
    const known=k||v===100;
    return [b(17,17,326,122,ice)+r(2,j=>b(25+161*j,51,145,55,j?sky:mint))+
      r(6,i=>{const j=i%2,x=44+54*i+(47+161*j+45*Math.floor(i/2)-44-54*i)*v/100;return at(x,82+11*sin(v*1.8)*(j?1:-1),
        p('M-15-7Q0-25 15-7L5 13H-5Z',j?deep:warm,oak,1)+r(3,t=>l(0,11,t*9-9,-8,j?grey:clay,1)))})+
      toggle(1,k,r(2,j=>metric(97+j*161,34,known?j?'深色':'浅色':'未提供',known?teal:slate,107)))+xdrag(44+v*2.7,125,2.7),
      k?'开始前每个样本已有核实过的类别，可按目标学习。':v<100?'没有现成目标，按特征找相似组。':'组名在分组完成后才出现，不能倒推分组时有标签。',
      '看学习开始时的资料。只有借书组合可以找共现，要预测评分还需已知评分。'];
  });
  drawLab('it.distinguish-token-identifiers-from-contextual-meaning','一个编号，两种语境','点句子，再打开上下文。编号 17 是课堂示例，同一个词元在两句中保持相同编号。',[C('句子',['放下书包','放下成见']),C('可见范围',['仅编号','结合后文'],1)],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>oneHot(0,v,j,97,49+j*58,tile(-66,-15,60,30,'放下',sky)+txt(32,5,k?j?'成见':'书包':'…',64),139,51))+
      arrow([162,49+58*v],[202,76])+toggle(1,k,barLabel(266,'词元 17 · 放下')+
      (k?v?people(263,102,2,teal,1.2)+heart(264,62,.56):bag(263,81,1.04,teal)+arrow([305,54],[305,93]):lock(264,76,slate))+
      footer(262,k?v?'改变看法':'放置物品':'语境未知')),
      k?(v?'“成见”提示态度变化。':'“书包”提示具体动作。'):'编号能确定取到了哪个词元，不能单独说明这里的含义。',
      '词表编号不变。模型还要结合周围词语形成对应语境中的表示。'];
  });
  drawLab('it.relate-pixel-inputs-and-class-scores-in-a-digit-network','读多少像素，给几个分数','点两种灰度网格改变输入大小，再切换输出表。三类分数取自独立展示卡，不是根据示意像素现场计算。',[C('灰度格',['3 × 4','4 × 5']),C('类别表',['0 至 9','2、5、9'],1)],(v,k)=>{
    const rows=3+v,cols=4+v,n=rows*cols;
    return [halves(ice,mint)+r(n,j=>{const a=j%cols,h=Math.floor(j/cols);return toggle(0,v,b(97+21*(a-cols*.5),66+21*(h-rows*.5),19,19,
      [ink,grey,smoke,paper][(h+a+2*h*a)%4],1,slate,.7))})+footer(97,n+' 个灰度数')+
      toggle(1,k,k?[.12,.08,.80].map((q,i)=>at(264,39+i*37,txt(-62,6,[2,5,9][i],20)+gauge(-44,-7,68,15,q,i===2?jade:blue)+txt(47,5,q.toFixed(2),39))).join(''):
      r(10,j=>tile(192+j%5*29,36+34*Math.floor(j/5),26,29,j,paper)))+
      (k?'':footer(263,'10 个分数')),
      rows+' × '+cols+' 得到 '+n+' 个输入。'+(k?'示例分数中第三项 0.80 最高，对应数字 9。':'每个类别各一项，有 10 个输出。'),
      '输入数取决于网格，输出数取决于类别表。最高分的位置要查表，仍需对照原卡。'];
  });
  drawLab('it.trace-learned-representations-from-local-cues-to-patterns','短线怎样组成自行车','拖动层级观察局部线条和轮廓。把处理方式切到原样重复，再比较新获得的线索。',[R('层次',1,3,2,'层'),C('处理',['组合','重复'])],(v,k)=>{
    const sketch=(x,n)=>at(x,75,n===3?bike(0,0,1.17):n===2?r(2,j=>d(j*41-20,5,17,'none',deep,2))+wire([[-20,5],[-6,-15],[16,-15],[21,5]],teal,3):
      r(6,i=>at(-26+i%3*25,-12+24*Math.floor(i/3),l(-8,0,8,0,deep,3),1,-52+33*i)));
    return [b(17,17,326,122,ice)+r(3,j=>tap(0,j+1,b(21+j*108,33,101,76,v===j+1?sun:paper)+focus(j<v?1:0,1,sketch(72+j*108,k?1:j+1))))+
      xdrag(72+(v-1)*108,128,108),k?'连续 '+v+' 层重复输出相同线条，没有看到进一步组合。':['前层记录短线条。','中层把短线连接成轮廓。','后层综合轮廓形成类似自行车的结构判断。'][v-1],
      '层数相同，处理的内容可能不同。是否学到有用特征仍要用新样例验证。'];
  });
  drawLab('it.infer-only-licensed-relations-in-a-knowledge-graph','能沿两条边推出什么','逐步点读图谱，再切换第二份资料。只允许按题给查询规则得出关系。',[R('走过的边',0,2,2,'条'),C('资料',['馆藏街道','采访报告'])],(v,k)=>{
    const names=k?['小叶','顾老师','河道报告']:['青鸟杯','城南馆','东街'],edges=k?['采访','撰写']:['收藏于','位于'];
    return [b(17,17,326,122,ice)+r(3,i=>tap(0,i,at(56+124*i,85,focus(i<=v?1:0,1,(k?[face(0,-9,1.54),person(0,10,plum,1.23),page(0,-11)]:
      [p('M-19-24H19L11 3H-11Z',river,ink),house(0,-6),r(3,j=>house(-24+j*24,-8,.55))])[i])+metric(0,36,names[i],i<=v?jade:slate,78))))+
      r(2,j=>barLabel(118+j*124,edges[j],83)+arrow([88+124*j,74],[146+124*j,74],j<v?teal:grey))+
      xdrag(56+v*124,30,124),v===2?k?'采访作者不能推出共同撰写。缺少小叶的署名记录。':'按收藏于、位于的查询规则，参观前往东街。':'当前到达'+names[v]+'，还需检查下一条边。',
      '街道查询符合给定规则。采访关系不能自动换成作者关系。'];
  });
  drawLab('it.reconstruct-a-game-position-from-an-ordered-move-log','按棋谱占格，再试下一步','拖到第几手，点九宫格试下一步。格子按行从 1 到 9，X 先走。这里只检查轮次和占用。',[R('已走',0,3,3,'手'),C('棋谱',['2、5、7','1、5、3']),R('试落',1,9,4,'号格')],(v,k,z)=>{
    const list=(k?[1,5,3]:[2,5,7]).slice(0,v),ok=!list.includes(z);
    return [halves(ice,mint)+r(9,j=>{const s=list.indexOf(j+1);return tap(2,j+1,tile(38+j%3*40,21+Math.floor(j/3)*38,38,36,s<0?j+1:s%2?'O':'X',z===j+1?gold:s<0?paper:s%2?blush:sky,s<0?slate:s%2?brick:deep,s<0?14:22))})+
      barLabel(263,'轮到 '+(v%2?'O':'X'))+metric(246,75,z+' 号格',deep,88)+stamp(311,75,ok)+xdrag(211+v*33,115,33),
      '下一手由 '+(v%2?'O':'X')+' 走，'+z+' 号格'+(ok?'仍然空着。':'已占用，不能重下。'),
      '2、5、7 后轮到乙，4 号仍空。1、5、3 后首行两端为 X，中心为 O。'];
  });
  drawLab('it.credit-a-played-action-in-its-recorded-state','分数该加在哪一格','局面甲开始时 4 号为 2 分、6 号为 1 分。点格子假设该步获胜，再拖到更新后。',[R('阶段',0,1,1),C('最后一步',['4号','6号'],1)],(v,k)=>{
    const pts=[2+(k?0:3*v),1+(k?3*v:0)];
    return [b(17,17,326,122,ice)+r(9,j=>{const id=j+1,yes=[4,6].includes(id),sel=id===(k?6:4),box=tile(35+j%3*34,26+34*Math.floor(j/3),32,32,id,sel?gold:yes?paper:smoke);
      return yes?tap(1,id===6?1:0,box):box})+r(2,j=>tap(1,j,at(163,42+39*j,txt(0,4,j?6:4,23)+gauge(18,-9,118,18,pts[j]/5,j===k?teal:grey)+txt(153,4,pts[j],28))))+
      xdrag(176+126*v,117,126), (v?'更新后':'更新前')+' 4 号 '+pts[0]+' 分，6 号 '+pts[1]+' 分。'+(v?'只给本局面实际选中的动作加 3。':'按该步获胜的规则试算。'),
      '原题最后一步为 6 号，结果 2、4。相同格在不同局面可能有不同价值。'];
  });
  drawLab('it.balance-exploration-and-use-of-a-learned-game-policy','一直向左会漏掉什么','拖动已有记录的轮次，再点下一次行动。按原题，前五次均向左，未试过等待。',[R('原记录',1,5,5,'轮'),C('下一次',['沿用向左','尝试等待'])],(v,k)=>{
    return [b(17,17,326,122,ice)+r(5,j=>tap(0,j+1,at(56+j*41,57,b(-18,-21,36,42,j<v?mint:paper)+
      (j<v?arrow([11,0],[-10,0]):''))))+toggle(1,k,at(291,68,robot(0,0,.85)+(k?l(-5,28,-5,42,brick,5)+l(5,28,5,42,brick,5):arrow([18,35],[-19,35]))))+
      xdrag(56+(v-1)*41,102,41)+txt(139,132,'过往等待次数 0',192),
      k?'在训练中试一次等待，观察实际回报，不能预先认定更优。':'只重复向左，仍不了解等待的后果。',
      '训练阶段可探索新动作。比较固定策略时，要同一批起点并按各自固定策略执行。'];
  });
  drawLab('it.test-a-game-reward-rule-against-the-intended-goal','送到了，却得分更低','拖动步数累积得分。原题每走一步加 2，送达就结束。再试一版只奖送达，比较两条路线。',[R('步数',0,4,4,'步'),C('规则',['每步加2','只奖送达5分'])],(v,k)=>{
    const score=[k?v>=2?5:0:2*Math.min(v,2),k?0:2*v],paths=[[[55,54],[139,54],[223,54]],[[55,108],[102,84],[157,108],[108,121],[55,108]]];
    return [b(17,17,326,122,ice)+paths.map((ps,j)=>wire(ps,grey,1.8,'3 4')+wire(ps.slice(0,v+1),j?river:jade,4)+
      ps.map((P,i)=>tap(0,i,d(...P,6,deep))).join('')+packet(...ps[Math.min(ps.length-1,v)],.83)+metric(292,j?105:52,score[j]+' 分',j?river:jade,73)+gauge(258,j?120:67,68,7,score[j]/8,j?river:jade)).join('')+
      flag(225,59,.93)+xdrag(52+61*v,137,61),
      '上路 '+score[0]+' 分，下路 '+score[1]+' 分。'+(v<2?'还没有送达。':k?'完成目标的路线得到奖励。':v===2?'上路已送达，得分相同。':'绕路得分更高，东西却没有送到。'),
      '本题走两步送达得 4 分，四步未送达反得 8 分。应同时核对累计回报和任务是否完成。'];
  });
  return labs;
})();
