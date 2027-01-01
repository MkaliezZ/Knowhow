// Interactive science diagrams. Only the labels and coordinate scales
// called out by each model carry quantitative information.
const science885Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('science885');
  const add=(id,title,question,controls,view,check='查看依据')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'science-885-'+id,question,controls,check,(values,show)=>{
      const [art,current,proof]=view(...values.map(n=>fmt(n,7)),show);
      return [art,current,'【核对依据】'+proof];
    });
    if(labs[id])withPlayback(labs[id],controls[0],id);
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
  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';

  const tile=(x,y,w,h,label,fill=ice,c=ink,s=14)=>b(x,y,w,h,fill,4,paper,1)+txt(x+w/2,y+h/2+s*.31,label,w-5,c,s);
  // Reuse the same controls for animation, keyboard exploration and dragging.
  // Pause promptly on manual input. A local voice is the only speech source.
  const speakObservation=s=>s.replace(/≌/g,'全等于').replace(/∽/g,'相似于').replace(/△/g,'三角符号').replace(/∠/g,'角').replace(/⊥/g,'垂直于').replace(/∥/g,'平行于').replace(/∶/g,'比').replace(/([A-Z])(?=[A-Z])/g,'$1 ').replace(/(\d+)\/(\d+)/g,'$2分之$1').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1')
    .replace(/(\d+):(\d{2})(?!\d)/g,'$1时$2分').replace(/([＋+×÷−＝≈＞＜])/g,
      c=>({'＋':'加','+':'加','×':'乘','÷':'除以','−':'减','＝':'等于','≈':'约等于','＞':'大于','＜':'小于'})[c])
    .replace(/cm³/g,'立方厘米').replace(/dm³/g,'立方分米').replace(/m³/g,'立方米').replace(/cm²/g,'平方厘米').replace(/dm²/g,'平方分米').replace(/(\d)²/g,'$1的平方').replace(/km\/h/g,'千米每小时').replace(/m\/s/g,'米每秒')
    .replace(/℃/g,'摄氏度').replace(/km/g,'千米').replace(/cm/g,'厘米').replace(/m²/g,'平方米').replace(/°/g,'度');
  const withPlayback=(entry,first,id)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.science885'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
      // Retain the originating workbook class when switching between editions.
      const edition=/^science\.r(862|863|864|882)\./.exec(id);
      if(edition)box.classList.add('terra'+edition[1]);
      const toolbar=document.createElement('div'),status=document.createElement('span'),stepper=tools.querySelector('.project-row');
      const slider=stepper.querySelector('input'),choices=stepper.querySelectorAll('.project-choices button');
      toolbar.className='k-actions';
      if(stage.querySelector('[data-waypoints]'))followRoute(stage,tools);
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
  const sliderPoint=(P,pixels,i=0,vertical=false)=>drag(i,d(...P,10,gold,ink,1.35)+at(...P,p('M-7 0L-2-4V4Z M7 0L2-4V4Z',ink),.86,vertical?90:0)+d(...P,19,'transparent'),pixels,vertical);
  // Project a pointer onto the nearest leg rather than taking horizontal
  // distance. Each stop carries its own progress through the trip.
  const waypoints=(pts,values,art)=>'<g data-waypoints="'+pts.map((P,i)=>[...P,values[i]]).join(' ')+'">'+art+'</g>';
  const gripAt=P=>bead(...P,7.5)+d(...P,17,'transparent');
  const followRoute=(stage,tools)=>{
    let active=null;
    const update=e=>{
      if(e.pointerId!==active?.id)return;
      const m=stage.querySelector('svg').getScreenCTM();
      if(!m)return;
      const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
      let best=Infinity,next=active.slider.valueAsNumber;
      const pts=active.pts;
      for(let j=1;j<pts.length;j++){
        const [a,b,s]=pts[j-1],[u,w,t]=pts[j],dx=u-a,dy=w-b;
        const f=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)));
        const d=Math.hypot(a+f*dx-x,b+f*dy-y);
        if(d<best){best=d;next=s+(t-s)*f;}
      }
      const slider=active.slider,min=+slider.min,max=+slider.max,step=+slider.step;
      const v=fmt(Math.max(min,Math.min(max,min+Math.round((next-min)/step)*step)),7);
      if(v!==slider.valueAsNumber){slider.value=String(v);slider.dispatchEvent(new Event('input',{bubbles:true}));}
    };
    stage.addEventListener('pointerdown',e=>{
      const hit=e.target.closest('[data-waypoints]');
      if(!hit||e.button!==0||!e.isPrimary||active)return;
      const idx=+(hit.closest('[data-turn]')?.dataset.turn||0);
      const slider=tools.querySelectorAll('.project-row')[idx]?.querySelector('input');
      if(!slider)return;
      active={id:e.pointerId,slider,pts:hit.dataset.waypoints.split(' ').map(p=>p.split(',').map(Number))};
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
  const bird=(x,y,s=1,color=blue,beak=gold)=>at(x,y,p('M-7 0L-23-5L-15 3L-22 8L-3 6Z',color,ink,1.1)+
    oval(-1,0,15,10,color,ink,1)+d(10,-8,8,color,ink,1)+p('M17-9L25-6L17-5Z',beak,ink,.7)+
    p('M4 0Q-2 8-17 3Q-6-11 4 0Z',paper)+glint(12,-10,1.9)+stroked('M-3 9L-4 15H-1M4 9L5 15H8',oak,1.4),s);
  const cell=(x,y,h=1,wall=false)=>at(x,y,(wall?b(-18,-14,36,28,lime,4,jade,1.5):oval(0,0,17,15,glass,blue,1.4))+
    d(-3,2,6,plumice,plum,1)+d(-2,1,2.4,plum)+r(5,j=>oval(...polar([0,0],11,71*j),3,1.5,wall?leaf:sea)),h);
  const fish=(x,y,s=1,spread=1,c=orange)=>at(x,y,
    p('M17 0L39 '+(-19*spread)+' Q29 0 39 '+(19*spread)+'Z',gold,ochre,1.4)+p('M-15-7Q-2-25 9-11ZM-6 12L4 21L9 8Z',orange,clay,1.2)+
    oval(-3,0,25,14,c,ochre,1.3)+p('M-1 0L10 10L14 3Z',gold,ochre,.8)+
    glint(-18,-4,4)+stroked('M-10-10Q-3 0-10 10',clay,1.2),s);
  const moth=(x,y,s=1)=>at(x,y,r(2,j=>'<g transform="scale('+(j?1:-1)+' 1)">'+
    p('M-1 0Q-31 -9-26-29Q-5-25-1-3Q-9-2-18 6Q-22 21-5 17Z',j?gold:warm,clay,1.3)+
    d(-16,-17,5,orange,clay,1)+d(-13,9,3.6,rasp)+
    r(3,h=>l(0,h*4-4,-11,3+h*5,oak,1.1))+'</g>')+
    oval(0,0,3,15,deep)+stroked('M-5-24L0-13L6-23',ink,1.5),s);
  const penguin=(x,y,h=1)=>at(x,y,oval(0,0,16,25,night)+d(1,-21,13,night)+oval(3,3,11,20,paper)+
    glint(7,-24,4,paper)+d(8,-24,1.8,ink)+p('M12-25L24-20L11-19Z',gold)+
    wire([[-10,-7],[-21,8],[-25,15]],night,5)+l(-9,24,0,24,orange,4)+l(5,24,13,24,orange,4),h);
  const bat=(x,y,h=1)=>at(x,y,r(2,j=>'<g transform="scale('+(j?1:-1)+' 1)">'+
    p('M2-3L16-18L36-22L51-11Q41-11 38 1Q28-3 23 9Q14 4 6 16L1 8Z',plum,deep,1.2)+
    [[6,15],[23,9],[38,1],[51,-11]].map(P=>seg([16,-18],P,pink,1.25)).join('')+'</g>')+
    oval(0,0,7,14,clay,deep,1.3)+p('M-7-7L-7-18L0-12L7-18L7-5Z',oak)+glint(-3,-10,1.6)+glint(3,-10,1.6),h);
  const ostrich=(x,y,h=1)=>at(x,y,wire([[7,1],[20,-6],[20,-33],[27,-36]],clay,6)+d(27,-36,8,clay)+
    glint(29,-38,2.6)+p('M32-37L43-33L32-32Z',gold)+
    r(2,j=>wire([[-3+j*9,2],[-6+j*16,15],[j*18-11,33],[j*18-2,33]],oak,3.1))+
    oval(-5,0,24,15,night)+oval(-11,0,15,11,paper),h);
  const whale=(x,y,h=1)=>at(x,y,p('M-47-8Q-39-21-2-13Q29 0 39-2Q43-19 58-15L51-4L61 8Q44 16 38 4Q-9 25-42 9Q-57 2-47-8Z',blue,deep,1.5)+
    p('M-48 0Q-22 14 27 5Q-22 29-48 0Z',glass)+glint(-33,-4,3.5)+
    p('M-21 2Q-15 16 12 24L-2 2',sea,deep,1.2)+stroked('M-13-18q0-14 11-15M-14-19q-7-14-15-10',river,1.8),h);
  const shrimp=(x,y,h=1)=>at(x,y,
    r(5,j=>stroked('M'+(j*5-17)+' 2l-5 7 5 7',clay,1.6))+
    p('M-28-4Q20-22 29 7L23 14Q4 5-26 8Z',warm,clay,1.5)+glint(-20,-3,3.4)+
    r(5,j=>stroked('M'+(j*6-8)+' -7l-3 13',clay,1.1))+
    stroked('M-26-2Q-41-23-48-11M-26 2Q-41-10-49 1',oak,1.3)+p('M26 9L38 13L22 24Z',coral,clay,1.2),h);
  const spine=(x,y,h=1)=>at(x,y,r(9,i=>{
    const x=i*9-36;
    return b(x-4,-3,8,6,paper,1,deep,1.2)+seg([x,-3],[x+3,-11],deep,1.2)+seg([x,3],[x+4,12-i*.45],deep,1.2);
  }),h);
  const moss=(x,y,n=7)=>r(n,j=>at(x+j*13,y+3*cos(j*63),
    l(0,0,0,-14,jade,1.3)+r(3,i=>leafBlade(0,-2-i*5,.37,(i%2?-47:47)))));
  const snail=(x,y,s=1)=>at(x,y,stroked('M-16 7Q0 12 19 2L15-7L10-8M18 3L21-8',jade,3.5)+oval(-1,-2,12,12,ochreLight,clay,1.4)+
    p('M6 5Q-8 8-9-3Q-5-14 2-9Q9-2 0 0L-3-3','none',clay,1.4),s);
  const fir=(x,y,h=60,c=jade)=>at(x,y,
    stroked('M0 0V-75',oak,3.4)+r(8,i=>at(0,-14-i*8,r(2,j=>{
      const f=j?1:-1,u=f*(27-i*3);
      return l(0,-6,u,7,c,2.6)+r(6,m=>l(m*u/6,-6+m*13/6,m*u/6+f*4,-10+m*13/6,leaf,1.8));
    }))),h/76);
  const sprout=(x,y,color=gold,h=1)=>at(x,y,stroked('M0 0V-38',jade,2)+leafBlade(1,-14,.5,63)+leafBlade(-1,-7,.52,-62)+
    r(4,j=>oval((j%2?1:-1)*3,-27-4*j,2.7,4,color,clay,.7)),h);
  const caterpillar=(x,y,h=1)=>at(x,y,r(7,j=>d(j*9-27,-3*sin(j*54),7,j===6?ochreLight:lime,jade,1.1)+
    l(j*9-27,4,j*9-25,10,jade,1.4))+glint(29,-1,2.6),h);
  const badge=(x,y,s,c=deep,w=85)=>b(x-w/2,y-11,w,22,c,5)+txt(x,y+4,s,w-3,paper,12.5);
  const proofBox=(x,y,index,names,v,w=116)=>names.map((s,i)=>tap(index,i,tile(x-w/2,y+28*i,w,26,s,i===v?gold:paper,ink,13))).join('');
  const chartBG=(x=22,y=16,w=316,h=121)=>b(x,y,w,h,ice,7)+r(3,j=>l(x+13,y+23+j*31,x+w-13,y+23+j*31,fog,1.5));
  const siteTag=(x,y,u,c=jade)=>d(x,y,10,c,paper,1.3)+txt(x,y+4,u,18,paper,12);
  const ring=(A,h,n,start=0)=>Array.from({length:n},(_,j)=>polar(A,h,start+j*360/n));
  const eye=(x,y,h=1)=>at(x,y,p('M-16 0Q0-17 16 0Q0 17-16 0Z',paper,deep,1.4)+glint(0,0,6,deep),h);
  const moodCard=(i,v,j,x,y,w,h,g,c=ice)=>tap(i,j,b(x,y,w,h,c,7)+g+b(x,y,w,h,'transparent',7,v===j?ochre:smoke,v===j?3:1));
  const gauge=(x,y,w,h,prop,bg=teal)=>b(x,y,w,h,ice,3,smoke,1)+b(x,y,w*prop,h,bg,2);
  const twin=(v,fn,i=0)=>r(2,j=>moodCard(i,v,j,17+166*j,17,160,122,fn(97+j*166,j),v===j?sun:ice));
  const three=(v,fn,i=0)=>r(3,j=>moodCard(i,v,j,20+j*108,18,103,120,fn(72+j*108,j),v===j?sun:ice));
  const metric=(x,y,s,c=deep,w=113)=>badge(x,y,s,c,w);
  const footer=(x,s,w=128,c=deep)=>metric(x,123,s,c,w);
  const num=(v)=>v<10?'0'+v:''+v;
  const timer=(m)=>num(Math.floor(m/60)%24)+':'+num(m%60);
  const scarlet='#c9543a',limeDark='#517f4c',indigo='#574f92',blueSteel='#62879b',violetMist='#e8e3fc',rose='#aa4554',cherry='#d5453a',brass='#996324';
  const tan=a=>Math.tan(a*rad),asin=q=>Math.asin(Math.min(1,Math.max(-1,q)))/rad,atan=v=>Math.atan(v)/rad;
  const abs=Math.abs,clamp=(a,lo,hi)=>Math.min(hi,Math.max(lo,a)),mini=(v,k=1)=>+v.toFixed(k);
  const toggle=(i,k,g)=>tap(i,1-k,g);
  const tag=(x,y,s,w=110,c=slate)=>badge(x,y,s,c,w);
  const slate='#32536a',dark='#0b3248',moon='#76dad9',rayOrange='#fd9966',fogBlue='#d2e8f5';
  const bench=(w=217,bg=dark,info=ice)=>b(17,17,w,122,bg,8)+b(23+w,17,320-w,122,info,8);
  const readout=(arr,x=291,w=96,c=deep)=>arr.map((s,j)=>tag(x,[,76,55,42,31][arr.length]+[0,0,42,35,30][arr.length]*j,s,w,Array.isArray(c)?c[j]:c)).join('');
  const lined=(P,A,u,count,c=muted)=>r(count,j=>seg(addV(P,times(A,j)),addV(addV(P,times(A,j)),u),c,1.15));
  const trace=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const dragPath=(v,f,lo,hi,steps,art='')=>{
    const q=trace(steps+1,i=>fmt(lo+(hi-lo)*i/steps,7)),P=f(v);
    return waypoints(q.map(f),q,art||gripAt(P));
  };
  const dyn=(x,y,s,w,c=ink)=>txt(x,y,s,w,c,13.5);
  const ray=(A,B,c=gold,f=.6)=>seg(A,B,c,2.35)+arrow(A,mix(A,B,f),c);
  const divider=(x,y,angle=0,width=166)=>at(x,y,b(-width/2,0,width,5,blueSteel,1)+
    l(-width/2,0,width/2,0,sky,2.3)+lined([-width/2+8,1],[9,0],[-5,6],Math.floor(width/9),smoke),1,angle);
  const lamp=(x,y,h=1,on=true)=>at(x,y,d(0,-3,12,on?gold:smoke,slate,1.6)+
    b(-6,7,12,10,ink,2)+l(-5,11,4,11,paper,1.2)+wire([[-5,5],[-6,-6],[0,1],[6,-6],[5,5]],oak,1.35),h);
  const axis=(x,y,count,unit,c=slate)=>l(x,y,x+unit*count,y,c,1.4)+r(count+1,j=>l(x+unit*j,y-3,x+unit*j,y+(j%5?4:7),c,1));
  const stamp=(x,y,state)=>d(x,y,10,state===null?slate:state?jade:rose,paper,1.3)+at(x,y,
    state===null?txt(0,5,'?',13,paper,14):stroked(state?'M-5 0L-1 4L6-5':'M-4-4L4 4M4-4L-4 4',paper,2.2));
  const vessel=(x,y,w,h,f,c=pool,rim=slate)=>b(x,y,w,h,'#ffffff99',2)+b(x,y+h*(1-f),w,f*h,c,2)+
    l(x,y+h*(1-f),x+w,y+h*(1-f),blue,1.4)+wire([[x,y],[x,y+h],[x+w,y+h],[x+w,y]],rim,2.2);
  const graduate=(x,y,w,h,f,c=pool,n=10)=>vessel(x,y,w,h,f,c)+r(n+1,j=>l(x,y+h*j/n,x+(j%5?7:13),y+h*j/n,slate,1.2))+b(x-6,y+h,w+12,5,blueSteel,2);

  const hatch=(x,y,w,h,c=ice)=>b(x,y,w,h,c,2,slate,1.2)+l(x+1,y+1,x+w-1,y+h-1,ink,1)+l(x+w-1,y+1,x+1,y+h-1,ink,1);
  // Identify an animal from the visible structures. The first layer
  // deliberately withholds diagnostic features.
  const fauna=[
    ['企鹅',penguin,'游水','羽毛、喙','鸟类'],['蝙蝠',bat,'飞行','毛发、哺乳','哺乳类'],
    ['蛾',moth,'飞行','外骨骼、分节足','昆虫'],['鲸',whale,'游水','肺呼吸、哺乳','哺乳类'],
    ['鲤鱼',fish,'游水','有鳞、用鳃呼吸','鱼类'],['鸵鸟',ostrich,'奔跑','羽毛、喙','鸟类'],
    ['虾',shrimp,'游水','外骨骼、分节足','甲壳类'],['燕',bird,'飞行','羽毛、喙','鸟类']];
  const animals=(id,title,set,reason)=>{
    const data=set.map(j=>fauna[j]);
    drawLab(id,title,'切换档案的可见页。点标本，查移动方式和身体特征各能说明什么。图像只示外观。',[
      C('资料页',['活动','身体特征','比对脊柱'],1),C('放大',data.map(a=>a[0]))],(v,k)=>{
      const [name,,move,trait,kind]=data[k],back=![2,6].includes(set[k]);
      return [three(k,(x,j)=>{
        const [s,icon,u,t,f]=data[j],vertebrate=![2,6].includes(set[j]);
        return barLabel(x,v?s:charName(j)+'号',85)+
          (v?icon(x,78,[1,.78,.9,.69,1,.85,1,1.2][set[j]])+(v===2&&vertebrate?spine(x,79,.95):''):
            oval(x,78,31,22,smoke)+txt(x,85,'?',36,slate,20))+
          footer(x,[u,t,vertebrate?'有脊柱':'无脊柱'][v],96);
      },1),v?name+'有'+trait+'，'+kind+'，'+(back?'属于脊椎动物。':'没有脊柱，属于节肢动物。'):
        '只看到'+charName(k)+'号会'+move+'，还不能定类。打开身体特征页查看。',
      reason];
    });
  };
  animals('science.birds-mammals-identifying-traits','游泳剪影中辨认鸟类',[0,3,4],'企鹅的羽毛支持鸟类判断。背影模糊时先记可见特征，暂缓分类。');
  animals('science.classify-animals-by-multiple-traits','同会飞的三类动物',[1,2,7],'飞行方式不是脊柱证据。蝙蝠有毛发、能哺乳，蛾有外骨骼和分节的足。');
  animals('science.common-animal-groups-and-chinese-examples','重排自然馆的展签',[1,4,5],'比较哺乳、用鳃呼吸和羽毛三组证据。鸵鸟虽不会飞，仍是鸟类。');
  animals('science.junior-animal-body-plans','水中有两种骨骼方案',[4,6,3],'鱼与鲸有脊柱而虾有外骨骼。鲸用肺呼吸、哺乳，不和鲤鱼同属鱼类。');
  const cellsAt=(x,y,v)=>{
    if(!v)return at(x,y,b(-33,-28,66,56,lime,6,jade,3)+b(-29,-24,58,48,mint,5,leaf)+
      b(-10,-20,34,40,glass,7,sea)+d(-20,6,8,plumice,plum)+d(-19,8,3,plum));
    if(v===1)return cell(x,y,1.85);
    if(v===2)return at(x,y,b(-33,-18,66,36,warm,18,oak,2)+b(-30,-15,60,30,sun,15,brass)+
      stroked('M-24 4Q-9-17 7-2T25-4M-10 10Q5-15 17 5',plum,1.6));
    return polygon(ring([x,y],31,8,22.5),plumice,plum,2)+r(8,j=>d(...polar([x,y],31,j*45+22.5),4,rasp))+
      stroked('M'+(x-17)+' '+y+'q5-15 11 0t11 0t10 0',plum,3);
  };
  const cellSet=(id,title,types,samples,micro)=>{
    drawLab(id,title,'逐层查看三种简图中的结构证据，再点任一图查看详细说明。图中尺寸不按实际比例。',[
      C('查证',micro?['有无细胞','成形的核','分类']:['细胞壁','成形的核','分类']),C('标本',samples)],(v,k)=>{
      const name=['植物细胞','动物细胞','细菌','病毒'],f=i=>v===2?name[i]:v===1?i===3?'无细胞':i<2?'有核':'无成形的核':micro?i===3?'无细胞':'有细胞':i===1?'无壁':'有壁';
      return [three(k,(x,j)=>{
        const i=types[j],show=!v||v===1&&i<2;
        return barLabel(x,samples[j],89)+cellsAt(x,77,i)+
          (show?v?d(x+(i?-6:-20),77+(i?4:6),13,'none',orange,3):b(x-39,44,78,65,'none',12,i===3||(!micro&&i===1)?smoke:orange,2.5):'')+
          footer(x,f(i),92);
      },1),samples[k]+'。'+['细胞壁内有大液泡和成形的核。根部细胞未画叶绿体。',micro?'有细胞核。此酵母示意图只突出细胞轮廓和核。':'有核，外围无细胞壁。','有壁，遗传物质没有包在成形的细胞核内。','外壳包裹遗传物质，没有细胞结构。'][types[k]],
      micro?'先按是否存在细胞结构分开，再区分有无成形的核。不能据“没见到核”就认作病毒。':'只在这三种标本中比对。洋葱根细胞没有叶绿体，细胞壁和大液泡等证据仍支持植物细胞。'];
    });
  };
  cellSet('science.junior-compare-cell-plans','比对根、动物和细菌细胞',[0,1,2],['甲','乙','丙'],false);
  cellSet('science.junior-read-microbe-figures','先看细胞，再找细胞核',[2,1,3],['乳酸菌','酵母菌','病毒'],true);
  drawLab('science.r835-old.019','从放大框退回到整个生物','拖动倍率，点选不同观察对象。注意视野边界，比较放大前后的整体。',[
    R('观察层次',0,2,1,' 层'),C('对象',['一棵树','一只草履虫'])],(v,k)=>{
    const bean=(x,y,s)=>at(x,y,oval(0,0,34,17,glass,sea,2)+r(26,j=>seg([34*cos(j*360/26),17*sin(j*360/26)],[39*cos(j*360/26),22*sin(j*360/26)],jade,1))+oval(7,0,8,5,plum),s);
    return [halves(mint,ice)+toggle(1,k,(k?bean(97,72,1.32):fir(97,110,73))+footer(97,k?'草履虫':'树'))+
      d(263,69,45,paper,deep,2)+(k?bean(263,69,.65+.2*v):v===2?cell(263,68,1.72,true):v===1?r(9,i=>cell(241+i%3*22,51+Math.floor(i/3)*17,.56,true)):leafBlade(263,94,1.49))+
      xdrag(223+40*v,125,40),k?'一只草履虫就是一个细胞，图示大小变了，细胞数没有变。':['叶片只是树的一部分。','叶片中的一小块也有许多细胞。','画面只保留了一个叶肉细胞，没有显示整株。'][v],
      '观察范围和图像倍数会影响能数到几个细胞。不能把局部的数目当成全身的数目。'];
  });
  const leafStudy=(x,y,tooth,tip,parallel,scale=1,narrow=false)=>{
    const side=t=>trace(19,i=>{
      const u=i/18;
      return [t*(sin(u*180)**(tip?.88:.5))*(narrow?20:39)*(1+tooth*(i%2?.12:-.07))*(tip?1.17-u*.4:1),-84*u];
    });
    return at(x,y,polygon(side(-1).concat(side(1).reverse()),lime,jade,2.2)+stroked('M0 7V-74',jade,2.2)+
      r(2,j=>'<g transform="scale('+(j?1:-1)+' 1)">'+r(4,i=>parallel?
        stroked('M0-4Q'+(i+1)*(narrow?6:13)+'-44 0-78',leaf,1.7):
        stroked('M0 '+(-9-i*14)+'l'+(narrow?11:i===3?20:26)+' -16',leaf,1.7))+'</g>'),scale);
  };
  const compareLeaf=(id,first)=>{
    const labels=[['光滑','锯齿'],['圆','尖'],['平行','分枝']];
    drawLab(id,first?'把叶脉和叶缘分开看':'两片带齿的叶哪片更像','点叶缘、叶尖或叶脉的白色观察圈，分别改变一个特征，对照左边的观察卡。',[
      C('叶缘',labels[0]),C('叶尖',labels[1],first?1:0),C('叶脉',labels[2],first?0:1)],(v,k,u)=>{
      const test=[v,k,u],key=[1,1,1],diff=test.map((a,i)=>a===key[i]?'':['叶缘','叶尖','叶脉'][i]).filter(Boolean);
      return [halves(ice,mint)+leafStudy(97,109,1,1,0,.9)+leafStudy(263,109,v,k,1-u,.9)+
        footer(97,'参照叶')+footer(263,diff.length?'还有 '+diff.length+' 处':'三处相符')+
        [[292,73],[263,34],[249,80]].map((P,j)=>target(j,test[j],1-test[j],P,11)).join(''),
        '右图有'+(v?'锯齿':'光滑边缘')+'，'+(k?'尖':'圆')+'顶，'+labels[2][u]+'叶脉。'+(diff.length?'还要核对'+diff.join('、')+'。':'三种外形线索吻合。'),
        first?'边缘相同还可看叶脉是并行还是分枝。':'两片都带锯齿，叶尖形状仍可区分它们。'];
    });
  };
  compareLeaf('science.r835.002',true);compareLeaf('science.r852.003',false);
  drawLab('science.junior-branching-plant-key','检索表会把一片叶分两次吗','点叶缘改变标本，沿分叉读去向。换用一对相反的特征核对分支是否互斥。',[
    C('检索分叉',['狭长或有齿','无齿或有齿']),C('叶形',['宽','狭长'],1),C('叶缘',['平','有齿'],1)],(v,k,u)=>{
    const hit=[v?!u:k,!!u],n=hit.filter(Boolean).length;
    return [chartBG()+toggle(2,u,leafStudy(78,117,u,1,0,1,k))+toggle(1,k,barLabel(78,k?'狭长':'宽叶',88,deep,32))+
      toggle(0,v,r(2,j=>arrow([132,77],[208,44+67*j],hit[j]?jade:smoke)+tile(210,29+67*j,99,31,j?'有齿':v?'无齿':'狭长',hit[j]?gold:paper))),
      '右侧亮起 '+n+' 条。'+(n===1?'当前标本可分入一支。':n?'这片叶会被编到两支。':'两支都接不住。'),
      '先按同一性状有或无成对分支。植物也可先按有无种子分，再把无种子的一支按有无发达输导组织分开。'];
  });
  drawLab('science.junior-plant-groups-from-structures','蕨叶背后的繁殖证据','切换标本，点放大框查结构。只看绿色和环境能分清吗？',[
    C('标本',['藻类','苔藓','蕨类','种子植物'],2),C('细节',['远景','放大'],1)],(v,k)=>{
    return [halves(mint,ice)+[
      r(6,j=>stroked('M'+(58+j*13)+' 108q-20-16 0-32t0-32',jade,5)),
      moss(57,99,7)+stroked('M91 86Q73 36 115 44',jade,2)+oval(116,45,8,5,oak),
      l(97,111,97,42,jade,3)+r(6,j=>r(2,i=>leafBlade(97,98-9*j,1-j*.1,i?65:-65))),
      tree(97,111,1.7)+r(3,j=>ball(76+j*17,61+12*(j%2),5,orange))
    ][v]+footer(97,'绿色标本')+toggle(1,k,d(263,67,41,paper,deep,2)+
      (k?[r(6,j=>oval(244+j%3*19,56+Math.floor(j/3)*22,8,10,lime,leaf)),
        stroked('M264 99V58',leaf,3)+oval(264,54,13,19,clay,oak),
        leafStudy(263,98,0,1,0,.73)+r(8,j=>d(252+j%2*22,52+Math.floor(j/2)*10,3,oak)),
        oval(263,64,27,17,warm,clay,2)+sprout(267,73,leaf,.53)][v]:eye(263,67,1.6))+
        footer(263,k?['简化丝状体','孢蒴','叶背孢子囊群','种子'][v]:'细节未见')),
      k?['图中没有根、茎、叶的分化。','茎叶状部分、假根和孢蒴支持苔藓类。','有可辨的根茎叶，叶背有孢子囊，无种子。','有种子，可从前三类中分开。'][v]:'若记录只有阴湿处的绿色植物，还不能凭此分类。',
      '课堂四类简图中，以器官分化、孢子结构和种子为线索，不能只看生境。'];
  });
  const bud=(id,simple)=>drawLab(id,simple?'地下的膨大部分也有芽':'追查新芽和母体的连线','拖时间点，在图上切换记录。虚线框表示只拍到了局部。',[
    R('照片序号',0,3,1),C('对象',simple?['块茎','块根']:['块茎','种子','匍匐茎']),C('范围',['局部','全景'],1)],(v,k,z)=>{
    const isRoot=simple&&k,x=126,y=85,isT=!k;
    return [bench(217,sky)+b(18,85,215,53,sand)+
      (k===2?l(43,84,x,y,jade,3)+sprout(43,83,leaf,1.1)+r(v,j=>l(x,y,x-10+j*12,y+12+j*6,clay,2)):
       oval(126,97,isT?42:31,isT?22:13,isT?ochreLight:isRoot?orange:warm,clay,1.8))+
      (isT?r(3,i=>oval(100+i*25,89+6*(i%2),4,2.5,oak)):'')+
      (isRoot||v===0?'':sprout(x,y,leaf,.36*v))+
      (!z?b(22,83,204,53,smoke)+b(22,26,60,110,smoke)+b(86,29,135,50,'none',4,ochre,2):'')+
      toggle(2,z,readout(['照片 '+v,z?isT?'芽眼':isRoot?'无节点':k===2?'茎相连':'有种皮':'下部未见']))+
      xdrag(48+v*49,126,49),
      (v?'已有后续照片。':'这是起始画面。')+(z?isT?'马铃薯有芽眼，属于块茎。':isRoot?'这份图卡标为块根。膨大和位置不是茎的特有证据。':k===2?'新株与母株之间有水平的茎。':'起点是一枚种子。':'需要补拍芽的起点及连接。'),
      simple?'观察节、芽等结构。地面以下的器官不都属于根。':'用连续照片区分种子萌发、原块茎芽眼萌动和匍匐茎形成新株。'];
  });
  bud('science.leaf-bud-seed-spread-plant-part',false);bud('science.r864.034',true);
  const trophic=(id,title,B,N,F,src,links,why)=>{
    const names=B.concat(N,F),L=B.length,M=L+N.length,cords=[B,N,F].flatMap((group,i)=>group.map((_,j)=>[70+i*(F.length?110:220),group.length===1?78:56+56*j]));
    drawLab(id,title,'箭头从食物指向取食者。点图中节点，模拟它暂时缺少。橙色虚线是中断的直接联系。',[
      C('受扰节点',src.map(i=>names[i])),C('状况',['完整','暂缺'],1)],(v,k)=>{
      const h=src[v],cut=links.filter(([a,j])=>a===h).map(p=>p[1]),others=cut.filter(j=>links.some(([s,e])=>s!==h&&j===e));
      return [chartBG()+links.map(([a,j])=>{
        const off=k&&(a===h||j===h);return arrow(addV(cords[a],[39,0]),addV(cords[j],[-39,0]),off?scarlet:jade,off?'3 4':'');
      }).join('')+names.map((s,j)=>{
        const [x,y]=cords[j],g=tile(x-37,y-14,74,28,s,h===j?(k?pink:gold):j<L?lime:j<M?glass:warm)+
          (k&&h===j?l(x-31,y+10,x+31,y-10,rasp,2):'');
        return src.includes(j)?tap(0,src.indexOf(j),g):g;
      }).join('')+toggle(1,k,metric(180,29,k?'恢复路径':'暂时撤去',deep,94)),
      names[h]+'供'+cut.map(j=>names[j]).join('、')+'取食。'+(k?'直接少了 '+cut.length+' 条来源。'+(others.length?others.map(j=>names[j]).join('、')+'仍有替代来源。':'图中未列其他来源。'):'当前显示完整食物网。'),why];
    });
  };
  trophic('science.ecosystem-balance-and-biodiversity-protection','一条支路能否缓冲变化',['草籽','浆果'],['田鼠','鸟'],['鹰'],[0,1,2,3],[[0,2],[0,3],[1,3],[2,4],[3,4]],'有替代来源不保证系统会恢复。调节有一定限度，保护多样性要连同栖息地一起考虑。');
  trophic('science.ecosystem-producers-biomass-input','有机物最初从哪里来',['高草','矮草'],['昆虫'],['小鸟'],[0,1,2],[[0,2],[1,2],[2,3]],'两种草都能制造有机物。若二者长期都消失，又无外来食物，这一简图内就缺少生产者的输入。');
  trophic('science.food-chain-direction-and-decomposers','多条链经过同一取食者',['草叶','树叶'],['昆虫','兔'],['鸟','狐'],[0,1,2,3],[[0,2],[1,2],[0,3],[2,4],[3,5]],'物质和能量沿取食关系逐级传递。一个节点可能连着多条食物链。');
  trophic('science.food-web-shared-prey-change','找到狐与猫头鹰共享的食物',['草籽'],['鼠','兔'],['狐','猫头鹰'],[1,2,0],[[0,1],[1,3],[1,4],[2,3]],'鼠减少时两种捕食者都可能受影响。要看实际变化，还需多日记录替代食物和天气等。');
  trophic('science.junior-food-web-alternatives','蛇还有哪条直接来源',['田鼠','小鸟'],['猫头鹰','蛇'],[],[0,1],[[0,2],[0,3],[1,3]],'截取原网末端。上游还有草籽→田鼠、草叶→蚱蜢→小鸟两条联系。路径存在不等于数量稳定。');
  drawLab('science.junior-ecosystem-energy-disturbance','三个指标要分别检查','拖动绿色判定带的右边界，设定围绕 100 的容差。点选取样时段，核对原题的 ±10 范围。',[
    R('容差',0,30,10,'',2),C('时间',['扰动前','扰动时','第3年'],2)],(v,k)=>{
    const arr=[[100,100,100],[52,61,42],[96,91,68]][k],inBand=x=>abs(100-x)<=v;
    return [chartBG()+b(93+(100-v)*1.55,40,v*3.1,93,lime)+l(248,36,248,134,jade,1.5)+
      r(3,j=>{
        const y=54+j*32,x=93+1.55*arr[j];
        return tap(1,(k+1)%3,dyn(56,y+4,['草覆盖','食草动物','捕食者'][j],63)+l(93,y,x,y,inBand(arr[j])?jade:orange,6)+
          d(x,y,5,ink)+dyn(311,y+4,arr[j],36));
      })+xdrag(248+1.55*v,31,1.55)+barLabel(108,'范围 '+(100-v)+'—'+(100+v),126),
      '达到范围 '+arr.filter(inBand).length+' 项。捕食者指标 '+arr[2]+(inBand(arr[2])?'，在范围内。':'，尚未进入范围。'),
      '原记录第 3 年为 96、91、68。在 90 至 110 的判据下只有前两项恢复。替代取食不能证明系统全部恢复。'];
  });
  drawLab('science.invasive-species-impact-and-control','观察河面覆盖和水下光路','横拖水生植物带。把目光从水下移回到河面，检查岸边到河心的开阔程度。',[
    R('覆盖宽度',0,10,6,' 格'),C('观察',['水下','俯看'])],(v,k)=>{
    return [bench(217,sky)+b(24,k?25:61,202,k?105:70,water)+
      r(10,j=>j<v?at(35+j*20,k?81:60,oval(0,0,11,7,leaf)+leafBlade(0,0,.58,-32)+leafBlade(0,0,.55,30)+(k?oval(0,-27,10,20,lime)+oval(0,25,10,18,jade):l(0,4,-5,31,oak,2))):
      arrow([35+j*20,37],[35+j*20,113],k?paper:gold))+
      (k?'':fish(130,112,.67))+xdrag(25+v*20,49,20)+readout([k?'通道留白':'直射光线',10-v+' 格']),
      '有 '+v+' 格被覆盖，图中还有 '+(10-v)+' 格露出水面。'+(k?'大片连片会妨碍通行。':'被遮处直射光减少。'),
      '此处按宽度示意，不能直接换算种群数量。水葫芦过度扩展还可能影响水质和其他水生生物。'];
  });
  drawLab('science.junior-biosphere-connections','河口与上游之间的两个方向','拖动记录点，比较颗粒随水移动和有标记的鸟沿河迁移的方向。',[
    R('经过',0,6,2,' 段'),C('轨迹',['泥沙','春季迁鸟'])],(v,k)=>{
    const P=t=>[50+43*t,74+24*sin(t*80)],s=k?6-v:v;
    return [b(17,17,326,122,mint)+b(283,18,58,119,pool)+wire(trace(61,j=>P(j/10)),water,33)+
      r(6,j=>arrow(P(j+.2),P(j+.55),river))+barLabel(70,'上游湿地',90)+footer(293,'河口',76)+
      dragPath(v,t=>P(k?6-t:t),0,6,36,at(...P(s),d(0,0,22,paper,ochre,2)+(k?bird(0,0,.8):r(7,i=>d(...polar([0,0],10,51*i),3,oak))))),
      k?'本例中的鸟从河口向上游迁移，前进 '+v+' 段。':'颗粒随水向河口移动，前进 '+v+' 段。',
      '顺流携带的物质与动物迁移都能跨系统。要核对两地水质变化，还需同季节上下游的记录。'];
  });
  drawLab('science.wildlife-protection-habitat-corridor','两片草地中间能通行吗','上下拖动围栏缺口，让通道与动物活动带相接。图上检查连通性，未模拟实际行为。',[
    R('缺口位置',1,5,2,' 格'),C('通道',['有遮蔽','无遮挡'])],(v,k)=>{
    const y=18+20*v;
    return [b(17,17,326,122,lime)+b(161,17,38,122,slate)+r(4,j=>tree(41+j*74,j%2?125:57,.84))+
      b(48,66,269,24,k?sand:leaf)+b(159,18,42,y-30,oak,1)+b(159,y+12,42,126-y,oak,1)+
      arrow([69,78],[v===3?296:143,78],v===3?jade:rose)+vdrag(181,y,20),
      (v===3?'缺口正对活动带。':'未对齐，原路线仍被阻断。')+(k?'路线缺乏遮蔽。':'草丛保留了遮蔽。'),
      '栖息地总面积相同，原本的联系仍可能被切断。检查缺口位置，还要核对动物对环境的需要。'];
  });
  drawLab('science.habitat-shelter-resource-map','阴面观察记录有多大把握','切换观察时段。点左侧或右侧，放大记录中的行为。数字来自模拟记录。',[
    C('时段',['清早','午后','傍晚'],1),C('地点',['墙根阴面','空地'])],(v,k)=>{
    const n=[[1,1],[2,0],[1,2]][v];
    return [twin(k,(x,j)=>b(x-72,25,144,81,j?sun:glass)+b(x-72,93,144,15,sand)+
      (j?bulb(x+48,46,11):tree(x-46,89,1.47)+bird(x+34,60,1)+caterpillar(x+41,79,.44))+
      r(n[j],i=>snail(x-18+35*i,95,.86))+footer(x,'蜗牛 '+n[j]+' 只',88),1),
      '所选地点有 '+n[k]+' 只。'+(k?'本次没画出小鸟。':'腐叶间有小虫和小鸟，仍需记录是否取食。'),
      '午后两只都在阴面，不能代替其他时段。多次记录啄取小虫比单纯看到鸟更能说明食物联系。'];
  });
  drawLab('science.snail-body-habitat-and-care','怎样读蜗牛的选择记录','切换三次虚拟观察，点“靠近”或“取食”，比较同一次记录中的两栏。',[
    C('次数',['第一次','第二次','第三次']),C('行为',['靠近','取食'])],(v,k)=>{
    const s=[[[3,2],[1,1]],[[2,3],[1,2]],[[3,2],[2,1]]][v][k];
    return [halves(mint,sun)+r(2,j=>{
      const x=97+j*166;
      return toggle(1,k,(j?polygon([[x-31,39],[x+16,34],[x+33,65]],orange):stroked('M64 37Q98 84 128 35',gold,11))+
        r(s[j],i=>snail(x-42+i*43,86,1))+footer(x,(j?'胡萝卜 ':'香蕉 ')+s[j]+' 只'));
    }),'本轮'+(k?'实际取食':'靠近')+'数量为 '+s.join(' 和 ')+' 只。靠近不一定在吃。',
    '同一时段提供两项选择，重复观察并分别记行为。单次靠近次数不能证明始终偏好。'];
  });
  const terminals=[[69,50],[180,92],[293,50]],G=['甲','乙','丙'];
  const boxCircuit=(id,testing)=>drawLab(id,testing?'检测夹接在哪里才会亮':'看不见的第三条线','点选待查的触点对。打开暗箱，换两种接线图，对比同一检测点的灯光。',[
    C('检查',['甲乙','乙丙','甲丙'],2),C('查看',['遮盖','打开']),C('内部',testing?['两条','三条','只接甲乙']:['两条','三条'])],(v,k,z)=>{
    const ok=z!==2||v===0;
    return [chartBG()+b(46,29,268,83,k?paper:slate)+
      (k?r([2,3,1][z],j=>seg(terminals[j],terminals[(j+1)%3],v===j?orange:teal,4)):'')+
      r(3,j=>{
        const P=terminals[j],on=j===v||j===(v+1)%3;
        return (on?wire([P,[P[0],124],[180,124]],brass,2):'')+tap(0,j,siteTag(...P,G[j],on?ochre:teal));
      })+toggle(1,k,lamp(180,124,.85,ok))+toggle(2,z===0,barLabel(181,k?['两条线','三条线','只有甲乙'][z]:'内部未知',76,deep,43))+
      r(3,j=>tap(0,j,tile(28+j*111,j===1?58:72,58,22,['甲乙','乙丙','甲丙'][j],v===j?gold:ice))),
      ['甲乙','乙丙','甲丙'][v]+(ok?'导通，灯亮。':'没有通路。')+(k&&v===2&&!z?'这里经过乙，没有甲丙直连。':''),
      '甲连乙且乙连丙时，甲丙也相通。每两点都导通可以来自两根线或三根线，检测结果不能唯一确定内部。'];
  });
  boxCircuit('science.r864.028',false);boxCircuit('science.r835.010',true);
  drawLab('science.enumerate-all-distinct-contact-pairs-in-a-classroom-box','按固定起点查漏','拖记录夹，按起点从左到右列出新配对。调换两端顺序，观察已查数量。',[
    R('已查',0,6,5,' 对'),C('交换',['原序','倒序'])],(v,k)=>{
    const T=[[56,39],[167,39],[167,113],[56,113]],P=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],pair=j=>P[j].map((_,u)=>'ABCD'[P[j][u^k]]).join('');
    return [chartBG()+r(v,j=>seg(T[P[j][0]],T[P[j][1]],teal,2.5))+
      (v<6?arrow(T[P[v][k]],T[P[v][1-k]],orange,'4 4'):'')+r(4,j=>siteTag(...T[j],'ABCD'[j]))+
      r(6,j=>tap(0,j+1,tile(206+j%2*60,26+Math.floor(j/2)*31,54,28,pair(j),j<v?lime:ice)))+
      xdrag(209+19*v,126,19),'已有 '+v+' 对。'+(v===6?'六对齐全。':'下一对是 '+pair(v)+'。')+'倒序不增加数量。','四个点可查 3＋2＋1 对。若只有红黄蓝三点，红黄和黄红只算一对，别漏黄蓝。'];
  });
  drawLab('science.predict-motor-force-with-single-and-double-reversals','在截面图上分别翻转两个方向','点导体或磁场标记翻转。假设观察者朝前看，叉表示电流向前进入纸面，点表示反向。',[
    C('电流',['向前','向后']),C('磁场',['向上','向下'])],(v,k)=>{
    const dir=k===v?1:-1;
    return [bench(217,ice)+toggle(1,k,r(5,j=>arrow([48+j*38,k?39:117],[48+j*38,k?117:39],river))+
      r(2,j=>b(28,22+97*j,194,16,k===j?river:scarlet)+txt(125,35+j*97,k===j?'S':'N',34,paper,13)))+
      arrow([125,78],[125+dir*81,78],orange)+toggle(0,v,ball(125,78,19,gold)+(v?d(125,78,6,ink):stroked('M117 70L133 86M117 86L133 70',ink,3)))+
      readout(['电流向'+'前后'[v],'磁场向'+'上下'[k],'力向'+(dir===1?'右':'左')]),
      '橙箭头向'+(dir===1?'右':'左')+'。'+(v===k?'与起始状态同向。':'只改变了一种方向。'),'两次独立反向效果相抵。图中比较同一段垂直于磁场的通电直导体。'];
  });
  drawLab('science.test-generator-current-with-closed-motion-controls','反转横切方向，切断回路','拖动横向运动箭头调整相对速度，再点击上方开关。仪表固定，仅示偏转方向和相对大小。',[
    R('向右速度',-3,3,2,' 格'),C('回路',['闭合','断开'])],(v,k)=>{
    const n=k?0:-v;
    return [bench(217,mint)+r(12,i=>at(57+i%4*47,52+Math.floor(i/4)*23,stroked('M-4-4L4 4M4-4L-4 4',smoke,2)))+
      wire([[129,30],[183,30],[183,121],[50,121],[50,30],[85,30]],slate,3)+toggle(1,k,l(85,30,129,k?16:30,orange,4)+d(126,31,15,'transparent'))+
      l(183,42,183,111,brass,7)+(v?arrow([125,81],[125+23*v,81],jade):'')+xdrag(125+23*v,81,23)+
      arcPath([291,84],42,193,347,slate,2)+r(7,j=>seg(polar([291,84],36,210+20*j),polar([291,84],42,210+20*j)))+
      arrow([291,84],polar([291,84],36,270+n*20),scarlet)+footer(291,n?n>0?'右偏':'左偏':'零位',86),
      (k?'开路，虽可产生感应电动势，表中无持续电流。':v?'指针按给定参照'+(v>0?'左偏。':'右偏。'):'没有相对运动，指针回零。'),
      '同一方向、速度下比较回路通断，避免把仪表移动时的晃动误作感应电流。'];
  });
  drawLab('science.periscope-double-reflection-route','潜望镜的第二次转向','拖下镜角度，检查反射光能否到达固定的观察孔。点选光程逐段追踪。',[
    R('下镜倾角',39,51,45,'°'),C('光路',['到上镜','到下镜','到眼睛'],2)],(v,k)=>{
    const z=111+115*tan(2*v-90),through=abs(z-111)<=8;
    return [chartBG()+b(135,28,48,101,glass)+tree(65,84,1.55)+divider(159,44,45,41)+divider(159,111,v,52)+
      ray([67,44],[159,44],ochre)+(k?ray([159,44],[159,111],jade):'')+
      (k===2?ray([159,111],[274,z],orange):'')+b(274,61,6,42,slate)+b(274,119,6,20,slate)+eye(308,111,1.25)+
      vdrag(194,91+(v-45)*2,2)+tap(1,(k+1)%3,barLabel(266,k===2?through?'通过开孔':'被挡住':'继续追光',111)),
      k===2?'下镜改变 '+(v-45)+'°，出射偏 '+(2*v-90)+'°，'+(through?'能到达开孔。':'在孔外。'):'光从景物到上镜'+(k?'，再转向下镜。':'。'),
      '两片平行镜各倾斜 45°，光路转两次后仍向右。下镜反射方向错误，即使入射光已经到下镜也可能看不到目标。'];
  });
  const warmPair=(id,exact)=>drawLab(id,exact?'日晒十分钟升高了多少':'改变起点还能只看末温吗','拖动读数线。沙用橙色，水用蓝色。相同容器、等质量、相同时段，直线仅用于连接设定的起止记录。',[
    R('时间',0,10,6,' 分'),C('沙的初温',exact?['20 ℃','25 ℃']:['20 ℃','30 ℃'])],(v,k)=>{
    const a=20+k*(exact?5:10),y=x=>128-5*(x-20),x=43+17*v,T=a+.9*v,U=20+.4*v;
    return [bench(217,ice)+r(5,i=>l(35,y(20+i*5),219,y(20+i*5),smoke,1))+
      l(43,y(a),213,y(a+9),orange,3)+l(43,128,213,y(24),blue,3)+l(x,35,x,130,slate,1.2,'3 3')+
      d(x,y(T),5,orange,paper)+d(x,y(U),5,blue,paper)+xdrag(x,32,17)+toggle(1,k,readout(['沙 '+fmt(T)+' ℃','升 '+fmt(.9*v)+' ℃','水 '+fmt(U)+' ℃','升 '+fmt(.4*v)+' ℃'],291,91,[coral,coral,blue,blue])),
      '到 '+v+' 分钟，沙与水的温度差 '+fmt(T-U)+' ℃，升温量之差 '+fmt(.5*v)+' ℃。'+(k?'初温不同，末温差不能代替升温差。':'起点相同。'),
      '原设定 20 ℃ 起算，10 分钟沙升 9 ℃、水升 4 ℃。结论限于这次记录，城市气温还受风和云等因素影响。'];
  });
  warmPair('science.land-water-heating-rate-model',false);warmPair('science.r835.112',true);
  drawLab('science.junior-microscope-scale','沿视野直径数细胞','点左侧圆钮换挡。固定 10 倍目镜，同一标尺用同样间距的细胞图案表示。',[
    C('物镜',['4 倍','10 倍','20 倍']),R('标本偏移',0,4,1,' 格')],(v,k)=>{
    const m=[4,10,20][v],n=80/m,w=110/n;
    return [bench(217,dark)+d(126,78,55,paper)+r(n,j=>b(71+j*w,78-.38*w,w-.8,.76*w,
      (j===n/2+k-2)?gold:lime,1,jade,.7))+axis(71,63,n,w,mint)+
      r(3,j=>tap(0,j,ball(46,40+j*38,11,v===j?gold:blueSteel)))+
      xdrag(92+k*17,116,17,'',1)+readout(['物镜 ×'+m,'总倍率 ×'+m*10,'约 '+n+' 个']),
      '固定目镜，物镜换到 '+m+' 倍，直径约排 '+n+' 个细胞。金色是被跟踪细胞，偏出后不可见。','目镜与物镜倍率相乘。物镜从 4 倍换到 10 倍，对应直径从 20 个缩至约 8 个，细胞本身大小没变。'];
  });
  drawLab('science.microscope-use-and-water-microbe-observation','显微照片可看清几个轮廓','在已保存的两张示意照片之间切换，点图查看清晰和模糊版本。保留图号。',[
    C('图号',['视野一','视野二']),C('图像',['清晰','模糊'])],(v,k)=>[
    twin(v,(x,j)=>d(x,70,43,dark,blueSteel,2)+
      (k?r(9,h=>oval(x+22*sin(h*42),70+14*cos(h*43),13,19,'#ccd7ee0c')):
        j?r(3,h=>d(...polar([x,70],21,120*h-90),13,lime,leaf,2)):r(2,h=>oval(x-17+h*34,70,12,22,glass,sea,2)))+
      footer(x,'视野'+'一二'[j],101,v===j?jade:slate))+toggle(1,k,barLabel(180,k?'查原图':'遮去细节',86,deep,28)),
    '视野'+'一二'[v]+(k?'的轮廓不可辨，数量待查。':v?'能辨认三个圆形轮廓。':'能辨认两个椭圆轮廓。'),
    '按图号配注释。模糊图不能据此填零，单凭形状也不推断物种。']);
  drawLab('science.scale-resolution-can-observe-change','量程够，格子也够细吗','拖动温标上的金点，选择不同表盘。两条标线对应起点和终点，只按整格比较。',[
    R('末温',28,29,28.3,' ℃',.1),C('每格',['1 ℃','0.5 ℃','0.1 ℃'])],(v,k)=>{
    const step=[1,.5,.1][k],n=fmt((v-28)/step),x=79+195*(v-28);
    return [chartBG()+axis(79,72,1/step,195*step)+l(79,46,79,91,blue,3)+l(x,46,x,91,orange,3)+
      xdrag(x,49,195)+dyn(79,106,'28.0',51)+dyn(274,106,'29.0',51)+tap(1,(k+1)%3,footer(180,n+' 格')),
      '同在 20 至 40 ℃ 量程中，温差 '+fmt(v-28)+' ℃，相当于 '+n+' 格。'+(Number.isInteger(n)?'正好落在整格。':'无法只按整格精确读。'),
      '量程先包含两个温度，再看分度。0.3 ℃ 在每格 0.1 ℃ 的表上跨 3 格。'];
  });
  const ramp=(id,pair)=>drawLab(id,pair?'重放两条斜坡的拉力记录':'同样高度，斜面能省多少力','沿图拖坡脚。设高 24 厘米、物重 5 牛，忽略摩擦，沿斜面匀速上移。拖下方金点改变上坡进度。',[
    R('斜面长度',40,80,pair?60:50,' 厘米',5),R('走过',0,100,50,'%',10)],(v,k)=>{
    const B=[229,39],A=[229-Math.sqrt(v*v-576)*2.38,96.12],P=mix(A,B,k/100),F=120/v,angle=-asin(24/v);
    return [bench(217,sky)+polygon([A,B,[229,A[1]]],sand,oak)+
      at(...P,b(-9,-14,18,13,blueSteel,2,ink)+arrow([0,-9],[F*11,-9],scarlet),1,angle)+
      dragPath(v,h=>[229-Math.sqrt(h*h-576)*2.38,96.12],40,80,8)+xdrag(P[0],124,(B[0]-A[0])/100,'',1)+
      readout(['高 24 cm',v+' cm',fmt(F)+' N','做功 '+fmt(k*.012)+' J']),
      '走过 '+fmt(v*k/100)+' 厘米，升高 '+fmt(.24*k)+' 厘米，拉力约 '+fmt(F)+' 牛。完整提升做功 1.2 焦。',pair?
      '题中甲 60 厘米配 2 牛，乙 40 厘米配 3 牛。要比上坡拉力，不能改用下坡碰撞后移动的距离。':
      '斜面越长，匀速所需拉力越小，沿坡行程越长。螺纹也可想成绕在圆柱上的斜面。'];
  });
  ramp('science.inclined-plane-tradeoff',false);ramp('science.ramp-effort-distance-tradeoff',true);
  drawLab('science.breathing-rate-fair-count','按同一分钟核对记录','拖动甲的计数窗口。每个完整波形表示一吸一呼，横轴为 60 秒，采用均匀间隔示例。',[
    R('甲的窗口',15,60,30,' 秒',15),C('计法',['一吸一呼','吸呼分开'])],(v,k)=>{
    const a=v*16/60*(k?2:1);
    return [bench(217,ice)+b(33,37,190*v/60,39,mint)+r(2,j=>{
      const n=j?12:16;
      return wire(trace(n*12+1,i=>[33+190*i/(n*12),54+j*52+11*sin(i*30)]),j?blue:jade,1.5)+(j||!k?'':r(2*n,i=>d(33+190*(i+.5)/32,54+(i%2?-11:11),2.1,orange)));
    })+xdrag(33+190*v/60,33,190/60)+toggle(1,k,readout(['甲 '+v+' 秒',a+' 次','乙 60 秒','12 次'])),
    '甲记下 '+a+' 次。'+(k?'但每个波形记了两次，先统一计法。':'折为每分钟 '+fmt(a*60/v)+' 次完整呼吸，乙为 12 次。'),
    '统一一吸一呼的计法、观察时长和距活动结束的间隔。个人的一次记录不能推广给所有人。'];
  });
  const patina=(x,y,n,w=100,h=37)=>r(n,i=>{
    const X=x+6+(i*17.7)%(w-12),Y=y+6+(i*i*7.1)%(h-12);
    return d(X,Y,3.5+i%2,brass)+d(X-1,Y+1,2.1,scarlet)+d(X+4,Y-2,1.5,clay);
  });
  const sampleIron=(x,y,n,coat=0)=>at(x,y,b(-57,0,114,37,blueSteel,5,slate)+l(-51,4,51,4,glass,2)+
    (coat?b(-57,0,coat===1?114:44,37,teal,3)+(coat===2?b(10,0,47,37,teal,3):''):'')+
    patina(coat===2?-13:-57,0,coat===1?0:n,coat===2?23:114));
  const rustSet=(id,waterFirst)=>drawLab(id,waterFirst?'让水和氧气各自成为唯一变量':'同一块铁的表层完整吗','按模拟照片查看甲乙。点乙的环境标记或表面切换档案。两份记录时长相同，锈迹只作定性示意。',[
    C('乙环境',['有水有氧','有水少氧','干燥有氧'],waterFirst?1:0),C('乙保护',['裸露','完整','缺口'],waterFirst?0:2)],(v,k)=>{
    return [halves(ice,ice)+r(2,j=>{
      const x=97+j*166,q=j?v:0;
      return tap(0,(v+1)%3,barLabel(x,charName(j)+' · '+['有水有氧','有水少氧','干燥有氧'][q],126))+
        (q!==2?drop([x-18,54],blue,.8):'')+(q===1?d(x+18,55,2,smoke):r(4,i=>d(x+5+i*8,51+4*(i%2),3,teal)))+
        tap(1,(k+1)%3,sampleIron(x,66,q?0:9,j?k:0)+footer(x,j?['无保护','完整隔离','有划痕'][k]:'裸露'));
    }),v&&k?'乙同时改变了环境和表层，不能单独比较其中一项。':v?'两组表层相同，比较'+(v===1?'供氧差异。':'有水和干燥。'):k?'环境相同，'+(k===1?'隔离层保护表面。':'只有缺口处出现锈迹。'):'当前两组条件相同。',
    '湿润、有氧的裸铁与干燥有氧组可比较水分作用。有水少氧组的未见锈迹只描述该时段。'];
  });
  rustSet('science.iron-rust-conditions-and-prevention',true);rustSet('science.separate-water-and-oxygen-in-rust-evidence',false);
  drawLab('science.model-phase-changes-with-the-same-particles','十二个圆能变成三幅图','切换物态，拖动示意时间。只表示排列和运动差异，不用间距推算水与冰的密度。',[
    C('物态',['固态','液态','气态'],1),R('片段',0,10,4,' 帧')],(v,k)=>{
    const P=(j,u)=>{const a=j%4,h=Math.floor(j/4),s=sin(28*u+j*47);
      return v===2?[58+a*46+14*s,39+h*29+10*cos(j*50+21*u)]:[94+a*21+s*(v?4:.8),57+h*20+cos(j*33+u*30)*(v?5:1)];};
    return [bench(217,dark)+tap(0,(v+1)%3,r(12,j=>d(...P(j,k),6,'none',paper,2)+
      d(...P(j,k),1.1,sky)))+readout(['同种粒子','12 个',['附近振动','近处移动','分散运动'][v]])+xdrag(48+k*15,125,15,'',1),
      '封闭图中保留十二个同样的空心圆。'+['相对位置较固定。','聚集得近，位置可变。','间隔大，散布在容器里。'][v],
      '由水蒸气凝成液滴时，保留原来的粒子种类和个数，改变分布。'];
  });
  const lightColors=['#172b40','#dc3037','#208348','#ffe341','#3b63e1','#d63397','#1addc8','#fff'],lightNames=['暗','红','绿','黄','蓝','品红','青','白'];
  drawLab('science.distinguish-light-mixing-filtering-and-dispersion','三束光汇到同一面屏幕','点三盏灯切换红绿蓝光，对照两束光重合处和三束光共同照射处。按理想等强模型。',[
    C('红灯',['关','开'],1),C('绿灯',['关','开'],1),C('蓝灯',['关','开'],1)],(v,k,z)=>{
    const n=v+2*k+4*z;
    return [bench(217,dark)+r(3,i=>{
      const on=n&(1<<i),y=42+36*i;
      return toggle(i,+!!on,(on?l(58,y,175,77,lightColors[1<<i],6)+(i!==2?l(58,y,170,35,lightColors[1<<i],2):''):'')+
        b(30,y-13,38,26,on?lightColors[1<<i]:smoke,7)+dyn(48,y+4,'红绿蓝'[i],28,on?paper:ink));
    })+d(175,38,14,lightColors[n&3],paper)+d(175,85,26,lightColors[n],paper)+readout(['外围',lightNames[n&3],'中心',lightNames[n]]),
      '外围仅接红绿通道，显'+lightNames[n&3]+'。中心显'+lightNames[n]+'。','红绿蓝三光合成白色。关掉蓝光，只留红与绿，两处都呈黄色。'];
  });
  drawLab('science.choose-an-alloy-from-service-data','按温度上限筛选弹片','横拖档案的温度上限。点三片弹片查看形变和恢复，比较能否恢复和所需温度。',[
    R('允许上限',30,60,45,' ℃',5),C('测试',['初态','形变后','到上限'],2)],(v,k)=>{
    const ok=[false,v>=40,v>=55];
    return [r(3,j=>{const x=72+108*j;return tap(1,(k+1)%3,b(x-49,18,98,93,ice,6)+barLabel(x,['不能恢复','40 ℃','55 ℃'][j],91)+
      wire([[x-35,58],[x,k===0||k===2&&ok[j]?58:88],[x+35,58]],k===2&&ok[j]?jade:slate,7)+
      (k===2?stamp(x+29,97,ok[j]):''));})+
      l(60,121,300,121,smoke,3)+xdrag(60+8*(v-30),121,8),
      '上限 '+v+' ℃，可恢复且符合的有 '+ok.filter(Boolean).length+' 种。'+(k===2?'绿色为恢复状态。':'切到上限查看复原。'),
      '原要求不高于 45 ℃，乙在 40 ℃ 恢复，丙要 55 ℃，甲不能恢复。'];
  });
  drawLab('science.compare-organic-material-uses-and-life-cycle-evidence','先统一要完成的任务量','拖动份数比较标签或材料账。每份食品按 50 克，运输按 1 次计算，分别核对单位。',[
    R('份数',1,10,2),C('情境',['蛋白质','运输护套'])],(v,k)=>{
    const A=k?8*v:4*v,B=k?45:3.5*v;
    return [halves(sun,mint)+r(2,j=>{
      const x=97+j*166;
      return toggle(1,k,barLabel(x,(k?['一次性','周转套']:['甲每50克含4克','乙每100克含7克'])[j])+
        r(k&&j?1:v,h=>b(x-56+(h%5)*23,51+Math.floor(h/5)*26,k&&j?112:19,22,j?teal:orange,4))+
        footer(x,(j?B:A)+' 克'));
    }), (k?'运输 '+v+' 次，用料':'各 '+50*v+' 克，蛋白质')+'分别为 '+A+' 克、'+B+' 克，相差 '+fmt(abs(A-B))+' 克。',
    k?'周转套一只可用十次，制套用料只计一次。清洗和回收等影响还未计入。':'每 100 克，甲含 8 克，乙含 7 克。仅蛋白质含量不能概括全部营养价值。'];
  });
  drawLab('science.match-common-alloy-products-to-their-uses','支架的用料和承重是两件事','点不同材料档案，查看组成或同条件承重记录。图中小点只区分成分。',[
    C('证据',['组成','支架']),C('样品',['甲','乙'])],(v,k)=>[
    twin(k,(x,j)=>v?barLabel(x,j?'铝合金':'另一支架')+b(x-46,60,92,8,slate)+r(2,i=>b(x-42+i*76,66,8,41,blueSteel))+
      b(x-32,44,64,16,brass)+footer(x,j?'通过 · 较轻':'通过 · 较重'):
      barLabel(x,j?'青铜':'纯铜')+r(15,i=>ball(x+(i%5-2)*21,55+Math.floor(i/5)*20,9,j&&i%4===0?blueSteel:ochreLight))+footer(x,j?'铜和锡':'铜'),1),
    v?(k?'铝合金支架既能承载又较轻。':'支架能承载，但较重。'):k?'同时含铜和锡，这件青铜器属于合金。':'样品只含铜，资料指向纯铜。',
    '组成记录支持材料分类。要选轻便支架，还要核对同一规定载荷下的表现。']);
  drawLab('science.plant-factory-build-evaluate-improve','预算内能补齐缺失部件吗','点图中的灯和水管改变设计图，拖预算。用虚拟价格核对材料费用，实际表现仍需评估。',[
    R('预算',40,90,70,' 元',5),C('照明',['缺少','有'],1),C('水管',['缺少','有'])],(v,k,z)=>{
    const n=40+15*k+25*z;
    return [bench(217,ice)+b(37,91,174,12,oak)+r(4,j=>sprout(72+39*j,91,leaf,.7))+
      toggle(1,k,lamp(121,40,.9,k)+b(88,22,70,12,k?gold:smoke))+toggle(2,z,wire([[49,99],[49,56],[194,56]],z?blue:smoke,5)+
        (z?r(4,j=>drop([67+j*39,65],river,.43)):stamp(194,56,false)))+
      gauge(43,115,165,10,n/90,n>v?orange:teal)+xdrag(43+v*165/90,120,165/90)+readout(['费用 '+n+' 元',n>v?'超支':'预算内',k&&z?'待复测':'缺部件']),
      '框架 40 元，照明 15 元，供水部件 25 元。当前'+(n>v?'超出 '+(n-v):'余 '+(v-n))+' 元。','缺供水时修改图纸，补齐后还需复测。预算达标不能代替功能检查。'];
  });
  drawLab('science.plan-and-adjust-forces-cooperatively','看运球板两端怎样配合','调节板两端的高度，按同一时刻比较。拖动画面上的金点，看球滚向较低的一端。',[
    R('左端高度',0,4,1,' 格'),R('右端高度',0,4,3,' 格'),R('时间',0,3,2,' 格')],(v,k,z)=>{
    const A=[49,100-v*12],B=[199,100-k*12],t=.5+(k-v)*z*z*.025,fall=t<0||t>1,Q=mix(A,B,clamp(t,0,1));
    return [bench(217,ice)+seg(A,B,oak,8)+ball(Q[0],fall?123:Q[1]-15,11,orange)+
      vdrag(...A,-12)+vdrag(...B,-12,'',1)+xdrag(67+38*z,126,38,'',2)+readout([fall?'已落下':v===k?'居中':v<k?'向左':'向右','高差 '+abs(v-k)+' 格']),
      '简化滚动示意。'+(v===k?'两侧同高，球从静止开始可保持居中。':'两侧高低不同，球会偏向低端。'),
      '向左滑可先检查左侧是否较低。评价活动还要核对是否掉球、经过站点和用时，不能只看速度。'];
  });
  drawLab('science.read-force-arrows-against-scale-readings','右侧小环上的力箭头','拖动箭头端点增减段数。切换测力计档案核对零点，原刻度每段两牛，校零题每段一牛。',[
    R('箭头',1,4,3,' 段'),C('档案',['标定图','校零图'])],(v,k)=>{
    const f=v*(k?1:2);
    return [bench(217,mint)+b(45,81,86,39,blueSteel)+d(141,103,9,paper,slate,2)+
      arrow([149,103],[149,103-v*18],scarlet)+r(v,i=>l(143,103-i*18,155,103-i*18,ink,1.5))+
      vdrag(176,103-v*18,-18)+toggle(1,k,readout(k?['初 0.4 N','末 2.4 N','图 '+f+' N',v===2?'符合':'待调整']:['每段 2 N','向上','图 '+f+' N'])),
      '从小环向上 '+v+' 段，共 '+f+' 牛。'+(k?'校零得 2.4 − 0.4 = 2 牛。':'原图的三段表示 6 牛。'),
      '力的图示要核对作用点、方向和标度。零点有偏差时先取示数差。'];
  });
  // Preserve the verified scales, forecasts and captions in the original
  // topic models. Every overlay uses the same 360 × 200 viewBox.
  const touch=(id,instruction,render)=>{
    const source=(labs862[id]||labs863[id]||labs864[id]).source;
    const {title,controls,prompt,draw,check}=source;
    add(id,title,'画面操作 · '+instruction+' '+prompt,controls,(...values)=>{
      const show=values.pop(),[art,note,proof]=draw(values,show);
      const extra=render(...values);
      const [layer,now='']=typeof extra==='string'?[extra]:extra;
      const state=controls.map(({name,labels,unit},i)=>name+' '+(labels?labels[values[i]]:values[i]+unit)).join('，');
      // The displacement example labels mass in kg, not weight in N.
      const drawing=art.replace('艇重 ','质量 ');
      return [drawing+layer,(now||state)+'。'+note,proof];
    },check);
  };
  const hot=(i,v,x,y,w=42,h=34)=>tap(i,v,b(x-w/2,y-h/2,w,h,'#f5b34206',7,'#bf6c228c',1.4)+
    d(x+w/2-4,y-h/2+4,3.1,gold,oak,.8));
  const onMap=(i,v,points)=>points.map(([x,y,w,h],j)=>hot(i,j,x,y,w,h)).join('');
  const sw=(i,v,x,y,w,h)=>hot(i,1-v,x,y,w,h);
  const dx=(x,y,pixels,i=0)=>sliderPoint([x,y],pixels,i);
  const dy=(x,y,pixels,i=0)=>sliderPoint([x,y],pixels,i,true);
  const shuttle=(i,v,a,z,y,x=42,width=276)=>l(x,y,x+width,y,smoke,3)+dx(x+(v-a)*width/(z-a),y,width/(z-a),i);
  const lift=(i,v,a,z,x,y=168,h=136)=>l(x,y,x,y-h,smoke,3)+dy(x,y-(v-a)*h/(z-a),-h/(z-a),i);
  const turn=(i,v,low,high,step,P)=>{
    const values=trace(Math.round((high-low)/step)+1,j=>fmt(low+j*step,6));
    return '<g data-turn="'+i+'">'+waypoints(values.map(P),values,gripAt(P(v)))+'</g>';
  };
  touch('science.r862.019','沿圆周拖时针，右侧竖轨调纬度，点昼夜数据换季节。',(v,k,h)=>
    turn(2,h,0,23,1,s=>polar([100,99],69,(s-12)*15-90))+lift(0,v,-85,85,344)+hot(1,(k+1)%3,269,73,135,82));
  touch('science.r862.039','横拖切分柄改变每条棱的份数，点石块使切面贴合或分离。',(v,k)=>
    shuttle(0,v,1,4,177,50,110)+sw(1,k,104,88,161,117));
  touch('science.r862.018','拖左侧纬度标，点击日出或日落图标切换时期。',(v,k)=>{
    const a=asin(sin([0,23.44,0,-23.44][v])/cos(k));
    return lift(1,k,25,55,12,78,57)+r(2,j=>hot(0,(v+1)%4,176+(j?1:-1)*130.5*cos(a),103-69*sin(a),38,35));
  });
  touch('science.r862.048','沿茎干调输送能力，拖叶片供应旁的金点改变轮次。',(v,k)=>
    lift(0,v,2,8,68,139,66)+dy(335,48-k*5,-5,1));
  touch('science.r862.069','横拖橙箭调节每段向外辐射，纵拖右侧金点累计时段。',(v,k)=>
    dx(268+(v-100)*8,33,8)+lift(1,k,1,5,338,176,84));
  touch('science.r862.070','上下拖蓝色基准线，点击柱图区切换实际值或距平。',(v,k)=>
    sw(1,k,180,105,292,144)+dy(17,150-19*(v-12),-19));
  touch('science.r862.016','点右侧终点选择支路，横拖金点追踪从恒星到终点的过程。',(v,k)=>
    onMap(0,v,[[294,38,50,42],[294,100,50,42],[294,156,50,42]])+shuttle(1,k,1,3,186,48,191));
  touch('science.r862.079','拖作物间分界改变留田量，右侧竖轨调需求。',(v,k)=>
    dx(100+18*v,47,18)+lift(1,k,1,8,345,146,87));
  touch('science.r862.062','上下拖气压盒顶面。点连杆换传动，点表盘换刻度。',(v,k,z)=>
    dy(72,53+6*v,6)+sw(1,k,154,100,45,46)+sw(2,z,260,111,130,124));
  touch('science.r862.045','直接点根尖的不同高度。点右图，交替显示位置与形态。',(v,k)=>
    onMap(0,v,[[81,169,64,35],[81,133,64,31],[81,92,64,43],[81,41,64,54]])+sw(1,k,261,82,147,115));
  touch('science.r862.035','分别拖动古建筑和海面，重合时比较左、右两个手柄。',(v,k)=>
    dy(71,99-13*v,-13)+dy(275,99-13*k,-13,1));
  touch('science.r862.059','点风向箭头换季，拖动蓝棕边界改变与典型季风不同的天数。',(k,n)=>
    sw(0,k,183,65,162,36)+dx(16+11*(k?n:30-n),153,k?11:-11,1));
  touch('science.r862.031','先拖右侧河面改变全段的基准高度，再拖左端只改落差。',(n,k)=>
    [dy(341,173-.15*n,-.15)+dy(19,173-.15*(n+k),-.15,1),'上游 '+(n+k)+' 米，下游 '+n+' 米，落差 '+k+' 米']);
  touch('science.r862.038','点裂隙附近拆分或拼回岩块，再点右边档案切换成分。',(k,h)=>
    sw(0,k,104,101,82,96)+sw(1,h,276,98,127,119));
  touch('science.r862.033','点弯曲线改变地形，沿右侧水滴的位置上下拖动查看路径。',(k,n)=>
    sw(0,k,87,96,75,132)+dy(185+(k?10+16*n:75-Math.min(n,4)*18),45+n*25,25,1));
  touch('science.r862.066','点翼身切换分片受力，沿尾翼侧边上下拖动改变上侧压强。',(n,k)=>
    [sw(1,k,134,99,176,38)+lift(0,n,95,108,338,154,116),'尾片净作用 '+(100-n)+'，三片竖直合计 '+(111-n)+'，向上为正']);
  touch('science.r862.065','左右拖内侧红箭头的起点，再上下拖中央板的下端调整面积。',(n,k)=>
    [dx(190+n,88,1)+dy(180,88+12*k,12,1),'外减内 '+(100-n)+'，压差乘面积为 '+(100-n)*k]);
  touch('science.r862.008','点弯曲河道变换时期，点三角洲换资料层，区分旧地貌和当天的记录。',(k,h)=>
    hot(0,(k+1)%3,127,82,119,83)+hot(1,(h+1)%3,265,149,111,42));
  touch('science.r862.040','点图例切换颗粒或有机质。拖动下移把手，对照表层残体是否同步移动。',(v,k)=>
    sw(1,k,264,21,164,32)+dy(240,52+10*v,10));
  touch('science.r862.067','直接点右边放大格调整着色数。沿刻度拖动可逐格改变，每个小格为整体的 10 ppm。',v=>
    [r(81,j=>tap(0,100+10*j,b(211+(9+j)%10*12.5,46+Math.floor((9+j)/10)*10,12.5,10,'transparent',0)))+
      lift(0,v,100,900,345,148,101),v+' ppm = '+fmt(v/10000,3)+'%，放大格内着色 '+v/10+' 格']);
  const soilRoutes=[[[86,167],[112,143],[134,122],[166,109],[199,97]],[[69,26],[69,54],[71,81],[93,103],[116,119]],
    [[242,30],[211,39],[182,53],[161,65],[161,83]],[[295,39],[279,57],[271,72],[258,93],[246,115]]];
  touch('science.r862.030','点不同起点选追踪物，然后拖金点沿路径走，检查它从哪里进入土壤。',(v,k)=>
    onMap(0,v,soilRoutes.map(t=>t[0]))+turn(1,k,0,4,1,i=>soilRoutes[v][i]));
  touch('science.r862.072','上下拖最左端调共同基温，再拖中心楼顶的金点调整城乡温差。',(v,k)=>
    [dy(17,137-3*v,-3)+dy(180,137-3*(v+k),-3,1),'城区 '+(v+k)+' ℃，郊区 '+v+' ℃，同一时刻相差 '+k+' ℃']);
  touch('science.r862.053','左右拖竖线走过一天。上下拖蓝色支出线，观察转为净支出的时刻。',(v,k)=>
    dx(17+(v-9)*24,25,24)+dy(238,149-12*k,-12,1));
  touch('science.r862.085','上下拖光伏板旁的标尺，左右拖储能条右端。对比先达到上限的是哪边。',(v,k)=>
    [lift(0,v,10,100,149,146,95)+dx(191+1.18*k,61,1.18,1),'可用 '+Math.min(v,k)+' 瓦时，能照明 '+Math.min(6,v/10,k/10)+' 小时']);
  touch('science.r862.080','拖第一条柱调供能量，拖第二条柱改变单位排放降幅。向左拉第二条表示减排更多。',(v,k)=>
    dx(88+v*1.5,53,1.5)+dx(88+v*1.5*(1-k/100),119,-.015*v,1));
  touch('science.r862.075','点汽轮机换追踪层。沿轴心转动金点，调节百份输入中转为电的份额。',(k,n)=>
    sw(0,k,174,66,45,43)+turn(1,n,25,45,5,t=>polar([176,65],35,3*t)));
  touch('science.r862.044','点上方根系标签切换样本，点根的中轴查连接，点细枝区换细节。',(v,k,z)=>
    sw(0,v,274,28,134,35)+sw(2,z,174,105,48,97)+sw(1,k,98,137,83,57));
  touch('science.r862.046','点横截面取内侧或外侧，在左边纵剖图中拖动标记追踪运输。',(k,n)=>
    onMap(0,k,[[253,90,61,61],[307,89,31,66]])+dy(k?112:84,k?45+22*n:155-22*n,k?22:-22,1));
  touch('science.r862.017','沿左侧钟盘拖时针。沿最右竖轨调目标时区，留意右边日期。',(n,k)=>
    turn(0,n,0,23,1,h=>polar([86,104],43,h*15-90))+lift(1,k,-12,12,345,158,102));
  touch('science.r862.052','点左边气温曲线换分布。在两图之间拖动金点，重放同一批标点的散开过程。',(k,n)=>
    sw(0,k,75,100,107,126)+lift(1,n,0,5,150,155,104));
  touch('science.r862.086','拖追日板上端的金点调增发记录，拖下方净供电条的末端调驱动耗电。',(v,k)=>
    [shuttle(0,v,0,30,23,212,126)+dx(192+1.2*(100+v-k),157,-1.2,1),'增发减去额外消耗为 '+(v-k)+' 份']);
  touch('science.r862.042','拖团粒图下方的宽度尺。点击放大镜切换大孔与团粒内部。',(n,k)=>
    shuttle(0,n,0,24,184,32,138)+sw(1,k,267,85,91,94));
  touch('science.r862.034','点左侧岩层换形变。弯曲时竖拖中部，开裂时横拖右边，错动时竖拖右边。',(k,n)=>
    hot(0,(k+1)%3,65,99,74,80)+(k===0?dy(180,100-9*n,-9,1):k===1?dx(180+n,100,5,1):dy(269,100+7*n,7,1)));
  touch('science.r862.081','点风机选建设台数，再拖橙色出力条改变实际利用比例。',(v,k)=>
    [r(8,j=>hot(0,(j+1)*10,26+44*j,57,39,70))+dx(20+v*k*.04,137,v*.04,1),'装机 '+v+' 千瓦，平均出力 '+fmt(v*k/100)+' 千瓦']);
  touch('science.r862.057','上下拖红色界线改变少雨月份判据。点柱图区切换地区。',(v,k)=>
    hot(0,(v+1)%3,174,92,281,116)+dy(343,158-k*.52,-.52,1));
  touch('science.r862.063','拖上站基座改变站高差。左下滑块改变天气，点左站气压值更换比较基准。',(v,k,z)=>
    dy(310,151-.17*v,-.17)+shuttle(1,k,-8,8,182,16,55)+sw(2,z,75,109,134,34));
  touch('science.r862.061','横拖液面处的金点调整管的倾角，竖拖左边参照线调高度。',(v,k)=>
    [turn(0,v,0,50,5,s=>[88+k*tan(s),159-k])+dy(29,159-k,-1,1),'竖直高度 '+k+' 格，沿管长约 '+fmt(k/cos(v))+' 格']);
  touch('science.r862.055','拖第一条的末格改变实际水汽压，点第二条切换饱和值。',(n,k)=>
    [dx(109+11*n,46,11)+hot(1,(k+1)%3,217,111,215,39),'相对湿度约 '+fmt(100*n/[10,16,20][k],1)+'%']);
  touch('science.r862.007','点天体名换样本。点两列图条归到同一单位体积，再比较平均密度。',(k,h)=>
    hot(0,(k+1)%4,180,26,195,36)+sw(1,h,180,102,187,94));
  touch('science.r862.071','拖下图岩点模拟镜头移动，拖冰舌尖端改变退缩量。点上图切换配准状态。',(v,n,k)=>{
    const shift=k?0:10*v;
    return [sw(2,k,90,52,100,57)+dx(84+shift,129,10)+dx(239+shift-10*n,142,-10,1),
      '照片中左移 '+(n-shift/10)+' 格，相对岩点退缩 '+n+' 格'];
  });
  touch('science.r862.003','点击下方放大条逐次缩小取景范围。点击上方完整条返回全图。',v=>
    [hot(0,0,180,87,300,28)+hot(0,(v+1)%4,180,141,303,38),'放大后蓝色占视窗的 '+fmt(1400/[10000,100,20,14][v])+'%，实际份额仍为 0.14%']);
  touch('science.r862.032','拖左山体的水平切口。点右边俯视图更换等高距。',(n,k)=>
    dy(108,159-20*n,-20)+sw(1,k,268,102,132,110));
  touch('science.r862.041','左侧金点上下调固体占用，右侧调送入水量。观察蓝色先占空隙还是流到样本外。',(n,k)=>
    [dy(15,179-n*1.6,-1.6)+lift(1,k,0,70,187,177,144),'孔隙 '+(100-n)+' 格，水占 '+Math.min(100-n,k)+' 格，外溢 '+Math.max(0,n+k-100)+' 格']);
  touch('science.r862.027','点火山口切换时期。点左上标牌轮流追踪不同喷出物。',(v,k)=>
    hot(0,(v+1)%3,163,77,62,42)+hot(1,(k+1)%3,80,28,129,34));
  touch('science.r862.074','拖天空中时间标记改变年份。沿地下竖尺调年开采上限。',(n,k)=>
    [shuttle(0,n,0,40,36,174,117)+lift(1,k,1,5,346,151,62),'累计取出 '+Math.min(40,n*k)+' 格，本模型第 '+Math.ceil(40/k)+' 年耗尽']);
  touch('science.r862.077','点击供给柱换排布，拖动最下方储能标尺，对照哪一时段仍有缺口。',(v,k)=>
    hot(0,(v+1)%3,180,75,310,87)+shuttle(1,k,0,8,185,44,272));
  touch('science.r862.083','转动汽轮机上的金点走过夜间，横拖散热标尺，检查供热能维持几小时。',(n,k)=>
    [turn(0,n,0,8,1,t=>polar([188,90],31,t*27-90))+shuttle(1,k,0,2,177,165,150),
      '开机满 '+Math.min(n,Math.floor(30/(4+k)))+' 小时，储热每小时扣 '+(4+k)+' 份']);
  touch('science.r862.047','拖动形成层右缘看茎加粗，点击右边的说明切换着色部位。',(n,k)=>
    dx(143+4*n,97,4)+sw(1,k,274,98,126,116));
  touch('science.r862.049','拖地块的新增量滑块。左右拖转移箭头，把地块中的点移到收集区。',(n,k)=>
    [shuttle(0,n,0,10,50,22,113)+dx(157+k*3,70,3,1),'地块剩 '+(20+n-k)+' 份，两处合计 '+(20+n)+' 份']);
  touch('science.r862.060','绕中心拖动板端。点甲侧或乙侧提高该侧压强，点中心恢复相等。',(n,k)=>
    r(2,j=>hot(1,j+1,...polar([180,99],j?82:-82,n),37,33))+hot(1,0,180,99,41,37)+turn(0,n,0,90,15,v=>polar([180,99],64,v-90)));
  touch('science.r862.056','拖绿箭头调上升速度，点水滴换大小，拖右边时间尺。',(n,k,h)=>
    [dy(217,100-13*n,-13)+hot(1,(k+1)%3,105,100-5*h*(n-1-2*k),39,37)+lift(2,h,0,3,336,159,116),
      '向上为正，合速度 '+(n-1-2*k)+' 格每秒']);
  touch('science.r862.054','点接水板小格，按顺序选中从第一格到该格。拖量筒液面改变雨深。',(n,k)=>
    [r(12,j=>tap(0,j+1,at(31+j%4*45-(j>>2)*9,105+(j>>2)*15,p('M0 0H45L36 15H-9Z','transparent'))))+
      dy(293,146-9*k,-9,1),'面积 '+n+' 平方米乘深度 '+k+' 毫米，得到 '+n*k+' 升']);
  touch('science.r862.082','点击甲屋顶的第 4 至 12 格选面积，拖顶排遮光边界改变遮挡量。',(n,k)=>
    [r(9,j=>hot(0,j+4,33+(j+3)%4*38,65+Math.floor((j+3)/4)*31,34,25))+dx(15+k*38,43,38,1),
      '甲有 '+(n-k)+' 格受光，共收能 '+5*(n-k)+' 份']);
  touch('science.r863.074','点棕块选择千克数，横拖总量条末端调热值，右侧竖尺调利用率。',(n,k,a)=>
    r(4,i=>hot(1,i+1,63+74*i,35,65,36)+(i>=k?dyn(63+74*i,39,(i+1)+' kg',56,slate):''))+
    dx(30+2.5*n*k,88,2.5*k)+lift(2,a,20,100,346,139,92));
  touch('science.r863.054','竖拖拱顶改变拱高，点拱或两端蓝色支座选择受力对象。',(n,k)=>
    hot(1,0,68,167,66,41)+hot(1,0,292,167,66,41)+hot(1,1,124,148-.75*n,65,32)+dy(180,148-n,-1));
  touch('science.r863.055','拖蓝箭头端点改变夹角，沿右边标尺调拉力大小。',(n,k)=>
    [turn(0,n,15,75,5,v=>polar([176,165],1.38*k,180+v))+lift(1,k,20,100,343,159,119),
      '向上分量 '+k+' × sin '+n+'° ≈ '+fmt(k*sin(n))+' 牛']);
  touch('science.r863.046','上下拖艇身，沿图中的位置示意改变压载量。向下表示增加。',n=>
    [dy(133,112+1.5*(n-20),1.5),'潜水器总质量 '+(70+n)+' 千克，排开水质量 90 千克']);
  touch('science.r863.072','点左图中的份数，右图上下拖柱顶改变允许升温。',(n,k)=>
    [r(5,i=>hot(0,i+1,38+i*26,96,25,114))+dy(216,148-4.2*k,-4.2,1),
      '水吸收 '+fmt(4.2*n*k)+' 千焦，另一材料吸收 '+fmt(2.1*n*k)+' 千焦']);
  touch('science.r863.060','拖虚线左端调设定值，拖右端标尺调读数偏差，横拖上方金点看控制轮次。',(n,k,q)=>
    dy(18,442-13*n,-13)+lift(1,k,-2,2,341,140,94)+shuttle(2,q,0,8,17,36,288));
  touch('science.r863.022','拖杯中液面设置余量，沿中央滑轨调途中漏失量，看量筒是否收齐。',(n,k)=>
    [dy(62,148-1.7*n,-1.7)+shuttle(1,k,0,15,85,131,96),'进入量筒 '+(60-n-k)+' 克，途中漏失 '+k+' 克']);
  touch('science.r863.034','拖丰季水柱顶部重新分配全年水量。拖两柱间的金点调跨季容量。',(n,k)=>
    [dy(62,156-1.4*n,-1.4)+shuttle(1,k,0,40,77,129,91),
      '丰季可留 '+Math.min(k,n-50)+' 份，枯季仍缺 '+Math.max(0,n-50-k)+' 份']);
  touch('science.r863.035','拖渠道中间的金点调上限，沿损失箭头往下拖提高损失量。',(n,k)=>
    [shuttle(0,n,20,90,101,105,137)+dy(180,116+k*1.35,1.35,1),
      '实际转出 '+Math.min(60,n)+' 份，送达 '+(Math.min(60,n)-k)+' 份']);
  touch('science.r863.033','拖乙水柱顶部改变总量。点乙下方的人形阵列，沿行数到所需人口。',(n,k)=>
    [r(15,j=>tap(0,j+2,b(194+(j+1)%8*18,112+Math.floor((j+1)/8)*34,18,31,'#2156780b',3,'#a1b8b755')))+dy(276,111-k/10,-.1,1),
      '甲每人 50 立方米，乙每人约 '+fmt(k/n)+' 立方米']);
  touch('science.r863.056','点检测、发令、开门分别模拟中断，再点门扇恢复正常。',v=>
    r(3,j=>hot(0,j+1,61+j*119,32,113,35))+hot(0,0,180,121,198,96));
  touch('science.r863.058','沿折线拖读数点，点右侧动作框更换控制任务。',(v,k)=>
    turn(0,v,1,5,1,t=>[40+(t-1)*37,169-9*[10,7,5,3,2][t-1]])+sw(1,k,276,115,134,38));
  touch('science.r863.038','拖乙液面改变体积。竖拖右方标尺调整每升读数，再核算乙的总量。',(n,k)=>
    [dy(266,152-23*n,-23)+lift(1,k,50,300,340,141,102),
      '同一指标，甲共 300 毫克，乙共 '+k*n+' 毫克。不能凭此判断其他成分']);
  touch('science.r863.036','点路径上的金点前进一段，点下方环节标记轮换水循环范围。',(j,n)=>{
    const x=j===1?54:311,u=j===0?212:118;
    return hot(1,(n+1)%5,...[[x,136],[x,43],[u,43],[u,136],[x,136]][n])+hot(0,(j+1)%3,181,176,141,34);
  });
  touch('science.r863.073','左侧调整初温，右边标尺调整放热量。在图中拖预测点，最后揭示实际末温。',(n,k,a)=>
    dy(57,177-n*1.9,-1.9)+lift(1,k,10,60,337,157,130)+l(188,177-n*1.9,188,177-n*1.9+1.9*k/2,teal,4,'4 5'));
  touch('science.r863.041','拖方块上沿调深度，下沿调块高。比较整体下移和仅下表面下移。',(n,k)=>
    [dy(70,25+20*n,20)+dy(139,25+20*(n+k),20,1),'上表面压力 '+2*n+' 牛，下表面压力 '+2*(n+k)+' 牛，合力向上 '+2*k+' 牛']);
  touch('science.r863.057','点仪表切换传感器。拖乙室内的照度标记，检查哪种仪表能读到差异。',(k,n)=>
    sw(0,k,93,162,135,42)+sw(0,k,266,162,135,42)+lift(1,n,100,600,312,115,73));
  touch('science.r863.009','点左旗控制风，再点中间底座控制振动，最后核对右侧观察。',(n,k)=>
    sw(0,n,58,88,93,99)+sw(1,k,176,88,96,99));
  touch('science.r863.052','点截面中央旋转梁，点右方数据区切换材料的排列。',(n,k)=>
    sw(1,k,125,99,120,120)+sw(0,n,284,101,114,98));
  touch('science.r863.024','拖两个量杯的液面，先看右边混合液的体积和颜色倾向，再核对估计。',(n,k)=>{
    const c='rgb('+[fmt(114+122*k/(n+k)),156,fmt(221-100*k/(n+k))].join(',')+')';
    return dy(55,155-19*n,-19)+dy(142,155-19*k,-19,1)+b(241,155-12*(n+k),92,12*(n+k),c,1)+r(11,i=>l(240,156-i*13.5,240+(i%5?6:13),156-i*13.5,blue,1));
  });
  touch('science.r863.027','点右端三颗粒子。点仍在水下的粒子让它和右边的离开，点飞出的让它及左边的返回。',n=>
    [r(3,j=>hot(0,j>=3-n?2-j:3-j,237+j*39,j>=3-n?55:146,36,42))+shuttle(0,n,0,3,185,63,189),
      '液面下 '+(8-n)+' 颗，上方 '+n+' 颗。离开的是示意中表面附近运动较快的一部分']);
  touch('science.r863.043','拖柱体上沿调整柱体密度，拖液体一侧标尺改变液体密度。',(n,k)=>
    [dy(101,94+100*(n/k-1),100/k)+lift(1,k,1000,1500,176,157,111),'浸入体积分数是 '+n+' ÷ '+k+' ≈ '+fmt(100*n/k)+'%']);
  touch('science.r863.070','点盒壁切换观察位置，拖上方运动标记改变共同速度。',(n,k)=>
    sw(1,k,178,102,285,86)+shuttle(0,n,0,5,19,73,207));
  touch('science.r863.013','点时间标签行改变采样间隔。点小车轨迹改变相邻位置点间距。',(n,k)=>
    sw(1,k,180,39,320,33)+sw(0,n,180,84,319,42));
  touch('science.r863.075','横拖调时间，竖拖调功率。着色格的面积和能量成正比。',(n,k)=>
    [dy(18,20+.16*n,.16)+dx(20+k*40/15,181,40/15,1),n+' 瓦乘 '+60*k+' 秒 = '+n*k*60+' 焦']);
  touch('science.r863.005','拖底层右角调整方形底边，拖前面上缘叠加同样的层。',(n,k)=>
    [dx(115+9*n,166-3*n,9)+dy(115,169-k*8,-8,1),'每层 '+n+' × '+n+'，共 '+n*n*k+' 块']);
  touch('science.r863.030','点热泵切换核算边界。横拖蓝箭调移走的热量，纵拖功箭调外界输入。',(n,k,h)=>
    [dx(113+(n-20)*.63,95,.63)+dy(183,159-k*1.54,-1.54,1)+sw(2,h,183,85,43,39),
      h?'房间净增加 '+k+' 份':'冷藏空间减少 '+n+' 份']);
  touch('science.r863.071','分别拖两侧标记，向中间拖增加输入，向外拖查看负值的含义。',(n,k)=>
    [dx(79+n,102,1)+dx(281-k,102,-1,1),'当前内能改变量是 '+n+' ＋ ('+k+') = '+(n+k)+' 焦']);
  touch('science.r863.047','上下拖左侧标尺改空气密度，横拖吊篮下的金点调载荷。',(n,k)=>
    lift(0,n,800,1300,24,149,95)+shuttle(1,k,0,6,184,56,86)+r(k,i=>d(83+i%3*12,79+(8+k-n/100)*3+72+9*Math.floor(i/3),3.5,sky)));
  touch('science.r863.044','按左边设备、右边货物分别横拖，检查船体相对水面移动多少。',(n,k)=>
    [shuttle(0,n,0,4,24,30,55)+shuttle(1,k,0,8,24,106,104),
     '船体 4 份加设备 '+n+' 份、货物 '+k+' 份，总排水量 '+(4+n+k)+' 份']);
  touch('science.r863.049','点构件换受力方式。拖端点比较伸缩，拖中间看弯曲。',(k,n)=>
    hot(0,(k+1)%3,110,k===2?71+9*n:85,71,44)+(k===2?dy(180,71+12.5*n,12.5,1):dx(291+(k===1?-5:5)*n,85,k===1?-5:5,1)));
  touch('science.r863.016','横拖团块右边改变形状，再拖去右侧的移出量。查看合计。',(n,k)=>
    [dx(126+(51+n*9)*(1-k/100),128-2080/(51+n*9),9*(1-k/100))+shuttle(1,k,0,30,45,266,68),
    '左边 '+(100-k)+' 克，右边 '+k+' 克，两处合计 100 克']);
  touch('science.r863.076','拖正常时段的右界线。再拖蓝色时段的功率标尺，检查总耗电量。',(n,k)=>
    [dx(28+50*n,40,50)+dy(343,154-1.425*k,-1.425,1),'实际用电 '+(80*n+k*(6-n))+' 瓦时，六小时均按额定值是 480 瓦时']);
  touch('science.r863.023','点左图改两组外轮廓，点右图叠加参考线。沿同一行检查长程排列。',(k,n)=>
    sw(0,k,92,91,145,143)+sw(1,n,268,91,145,143));
  touch('science.r863.037','点中部更换原理路线。拖右侧液面，比较两边的水量及原有盐分留在哪边。',(j,n)=>
    sw(0,j,180,104,81,104)+dy(290,178-1.12*n,-1.12,1));
  touch('science.r863.031','点冰或水蒸气选起点，点液态水改变是否经过它。',(k,n)=>
    hot(0,0,72,154,95,35)+hot(0,1,287,154,99,35)+sw(1,n,180,36,109,39));
  touch('science.r863.053','点桥面更换车辆位置，再沿黄色桥跨往下拖动查看支座、桥墩和基础。',(k,n)=>
    [r(3,j=>hot(0,j,79+100*j,44,87,43))+dy(80+100*k,65+34*(n-1),34,1),
      '当前追踪到'+['梁','支座','桥墩或桥台','基础'][n-1]]);
  touch('science.r863.019','点击立方体放大边长单位。拖左侧密度尺，体积不变时比较质量。',(n,k)=>
    hot(1,(k+1)%3,93,121-(k*13),80,61)+lift(0,n,1,5,19,148,101));
  touch('science.r863.051','横拖右上端。点对角线装卸斜撑，虚线圈标出受限时尝试移动到的位置。',(n,k)=>{
    const y=x=>161-Math.sqrt(12100-x*x),x=k?0:n;
    return [sw(1,k,180+x/2,(161+y(x))/2,55,43)+
      (k&&n?l(240,51,240+n,y(n),ochre,2,'4 4')+d(240+n,y(n),8,'none',ochre,2):'')+dx(240+x,y(x),1),
      '尝试横移 '+n+' 格，实际横移 '+x+' 格'];
  });
  touch('science.r863.014','依次拖慢行结束、停留结束和快行结束三个时刻。停留时间计入分母。',(v,k,z)=>
    [dx(20+25*v,96,25)+dx(20+25*(v+z),124,25,2)+dx(20+25*(v+z+k),62,25,1),
      '总路程 '+(2*v+6*k)+' 米，全程用 '+(v+k+z)+' 秒，平均 '+fmt((2*v+6*k)/(v+k+z))+' 米每秒']);
  touch('science.r863.078','拖上条末端调输入电能，拖下条蓝橙分界改变机械输出。',(n,k)=>
    [dx(116+n*2.2,68,2.2)+dx(116+n*k*.022,144,n*.022,1),'电机机械输出 '+fmt(n*k/100)+' 焦，其他 '+fmt(n*(1-k/100))+' 焦']);
  touch('science.r863.042','点方块切换刚释放和后续情形，拖重力尺，保持物体体积不变。',(n,k)=>{
    const y=k&&n<10?73+6*(n-5):k&&n>10?151:117;
    return [sw(1,k,81,y,75,55)+lift(0,n,3,12,150,165,135),'刚释放时浮力减重力为 '+(10-n)+' 牛'];
  });
  touch('science.r863.045','上下拖密度计球部，比较不同液体密度下露出的刻度。',n=>
    turn(0,n,800,1500,100,q=>[99,107+(12000/q-8)*8])+lift(0,n,800,1500,22,175,137));
  touch('science.r863.003','拖纸叠上边缘增减张数。点右边数据切换额外偏差。',(n,k)=>
    dy(85,166-n*(k===2?1.44:1.2),k===2?-1.44:-1.2)+hot(1,(k+1)%3,270,92,150,39));
  touch('science.r863.050','横拖右脚试着外移，点底部中间装卸拉杆。虚线圈只表示尝试位置。',(n,k)=>
    sw(1,k,180,166,97,27)+(k&&n?d(257+n*10,167,9,'none',ochre,2):'')+dx(257+(k?0:n*10),167,10));
  touch('science.r863.080','拖中间储能液面，再拖末端电量，核对两段各自耗散的份额。',(n,k)=>
    [dy(204,149-1.12*n,-1.12)+dy(322,149-.0112*n*k,-.0112*n,1),
     '充入后存下 '+n+' 份，最终输出 '+fmt(n*k/100)+' 份']);
  touch('science.r863.020','拖金点设置质量，竖拖密度尺。下条全宽代表 40 立方厘米，橙色表示材料体积已超出外壳。',(n,k)=>{
    const volume=n/k,over=volume>40;
    return [gauge(22,184,148,11,Math.min(1,volume/40),over?orange:jade)+
      (over?stamp(179,183,false):'')+shuttle(0,n,20,140,175,209,114)+lift(1,k,2,4,342,129,76),
      '所需材料体积 '+fmt(volume)+' 立方厘米，'+(over?'要重新核对给定质量、密度或外部尺寸':volume===40?'可由实心球解释':'还有 '+fmt(40-volume)+' 立方厘米未被材料占用')];
  });
  touch('science.r863.032','点击按顺序排列的地块设面积，再拖第一列蓝色上边缘改蒸发量。',(n,k)=>
    [r(8,j=>hot(1,j+1,43+j*39,95,34,117)+(j>=k?dyn(43+j*39,106,'＋',22,smoke):''))+
      dy(42,165-(600-n)/5,.2),'净水深 '+(600-n)+' 毫米，折合 '+(600-n)*k*1000+' 立方米']);
  touch('science.r864.055','点左边的物体换样本，点右侧投影屏让圆柱转向。球转向时轮廓会变吗？',(n,k)=>
    [sw(0,n,107,93,104,118)+sw(1,k,268,97,143,130)+
      arrow([17,174],k?[17,139]:[56,174],teal),n?'球从不同方向投影仍是圆':k?'圆柱侧面朝光':'圆柱圆面朝光']);
  touch('science.r864.022','点三对足的蓝色接点，各自依次移到下一段。蓝点的位置比足的总数更重要。',(...a)=>
    r(3,i=>r(2,j=>tap(i,(a[i]+1)%3,d(79+96*a[i]+17*(i-1),j?126:98,8,'transparent',gold,1.8)))));
  touch('science.r864.062','点左边灯头换光色，点下方纸片换材料。观察右边是否有光进入眼睛。',(n,k)=>
    hot(0,(n+1)%4,49,67,67,62)+hot(1,(k+1)%4,180,149,98,37));
  touch('science.r864.029','点左图改变纸上的迹象，点右图轮换显色记录。注意没有记录和没有变化的差别。',(n,k)=>
    sw(0,n,91,87,125,99)+hot(1,(k+1)%3,267,92,120,93));
  touch('science.r864.025','点河流、小坡标记或草地切换地点。点右边磁扣框，看同一地点的变化。',(n,k)=>
    polygon([[48,161],[67,136],[90,161]],leaf,jade,1)+
    onMap(0,n,[[39,79,57,88],[69,147,60,47],[310,41,57,68]])+sw(1,k,248,61,53,49)+(k?'':dyn(248,65,'磁扣',41)));
  touch('science.r864.043','点鸟的外层或腹部观察羽毛，再点放大窗比较空隙。',(n,k)=>
    hot(0,0,60,75,47,46)+hot(0,1,88,121,51,44)+sw(1,k,254,88,113,125));
  touch('science.r864.002','点右花改变花瓣，点分类圈轮换要检查的特征，观察卡片移到哪里。',(k,n)=>
    sw(0,k,270,37,66,52)+hot(1,(n+1)%3,180,111,250,78));
  touch('science.r864.003','点上面一根换背景和尺子，横拖下方一根的右端调长度。',(k,n)=>
    hot(0,(k+1)%3,166,49,176,43)+dx(k===2?89+26*n:180+13*n,139,k===2?26:13,1));
  touch('science.r864.004','点声源换小铃或小鼓，点另一个空位改变位置。弧线只作声音方向图示。',(n,k)=>
    sw(0,n,k?290:70,83,81,75)+sw(1,k,k?70:290,83,83,75)+dyn(k?70:290,87,'移到这里',73));
  touch('science.r864.064','点中间换灯具，点左侧输入框追查能量来源。',(n,k)=>
    hot(0,(n+1)%3,192,97,73,109)+sw(1,k,61,100,116,44));
  touch('science.r864.049','点右边屏幕换记录，比较时一起看上方地点和下方时段。',v=>
    [hot(0,(v+1)%3,266,81,124,64)+stamp(327,158,v===2),
      '新读数与原来相差 '+abs([74,81,53][v]-62)+' 分贝，'+(v===2?'场景相近':'条件有变化')]);
  touch('science.r864.016','点杯身筛出无色样本，点下方标牌显示资料。点编号返回最初外观。',n=>
    r(4,j=>{const x=53+85*j;return hot(0,0,x,27,52,33)+hot(0,1,x,97,52,62)+hot(0,2,x,163,66,32);}));
  touch('science.r864.077','点上方地面换类型，点地下部分打开或合上剖面。',(n,k)=>
    sw(0,n,179,50,191,59)+sw(1,k,177,131,239,71));
  touch('science.r864.007','点人物转身，点球换位置。找戴黄手环的左手。',(n,k)=>
    [sw(0,n,180,85,82,122)+sw(1,k,k?268:90,131,57,55),
      '球在画面'+(k?'右边':'左边')+'，在小朋友的'+(n===k?'左边':'右边')]);
  touch('science.r864.013','点任一棵菜的叶、支撑处或根部，查看两图相同位置有什么区别。',n=>
    r(2,j=>onMap(0,n,[[94+172*j,53,106,47],[94+172*j,95,105,28],[94+172*j,133,103,46]])));
  touch('science.r864.073','点左侧图换能源，点右侧灯泡隐藏和显示来源。',(n,k)=>
    hot(0,(n+1)%3,82,104,134,136)+sw(1,k,312,97,65,87));
  const airMass=(id,bottle)=>drawLab(id,bottle?'换盖后的称量还公平吗':'硬球外形没变，为什么变重了','两次档案使用相同硬壳，左为原样。横拖空气份数，点右图部件核对条件。用色点表示比原来多出的空气。',[
    R('增加空气',0,5,2,' 克'),C('外壳条件',bottle?['原盖','重盖多3克']:['相同','加标签多1克'],bottle?1:0)],(n,k)=>{
    const extra=k*(bottle?3:1);
    return [halves(ice,mint)+r(2,j=>{
      const x=97+j*166,h=k&&j;
      return toggle(1,k,(bottle?
        b(x-31,51,62,47,glass,9,deep,2)+b(x-20,36,40,16,h?clay:blue,4):
        d(x,65,36,pool,deep,2)+(h?b(x-13,32,26,11,orange,1):''))+
        r(5,i=>d(x-18+i*9,62,3,blue))+r(j?n:0,i=>ball(x-18+i*9,76,4,orange))+
        footer(x,(j?'后 ':'前 ')+(100+j*(n+extra))+' 克'));
    })+dx(216+19*n,101,19),
    '两次相差 '+(n+extra)+' 克，除去额外部件 '+extra+' 克，空气增加 '+n+' 克。',
    '空气也有质量。外形相同、用同一容器且各部件不变时，差值才可直接归给新装入的空气。'];
  });
  airMass('science.r835-old.024',false);airMass('science.r835.019',true);
  const axleDemo=(id,handle)=>drawLab(id,handle?'把手末端和轴心附近':'提同一高度，手走过多长','沿圆周拖金点转动，左右拖下方半径柄。小圆为固定轴，假设切向用力、匀速、无损耗。',[
    R('转角',0,315,135,'°',15),R('用力半径',2,5,4,' 厘米')],(n,k)=>{
    const O=[106,74],P=v=>polar(O,k*10,v-90),B=polar(O,-k*10,n-90),A=P(n),h=121-10*n*rad;
    return [bench(217,ice)+d(...O,50,mint,jade,2)+d(...O,10,blueSteel,slate,2)+
      (handle?seg(B,A,ochre,9):l(116,74,116,h,slate,2)+b(106,h,20,12,brass))+
      d(...O,10,blueSteel,slate,2)+d(...O,k*10,'none',jade)+arrow(A,polar(A,30,n),orange)+
      dragPath(n,P,0,315,21)+shuttle(1,k,2,5,125,140,72)+
      readout([k+' cm',fmt(n*rad*k)+' cm',fmt(10/k)+' N']),
      '设目标力矩为 10 牛·厘米。半径 '+k+' 厘米，力约 '+fmt(10/k)+' 牛，手移动 '+fmt(n*rad*k)+' 厘米。'+(handle?'':'1 厘米半径的轴收绳 '+fmt(n*rad)+' 厘米。'),
      handle?'粗手柄相当于轮，细杆相当于轴。同样的转动作用，手离轴越远越省力。':'轴不变，提起同样高度需要相同转角。轮缘半径加倍时，手走的弧长也加倍。'];
  });
  axleDemo('science.r835.029',false);axleDemo('science.r835.103',true);
  drawLab('science.r835.015','天平低的一边装的是什么','点样品对，把两盘交换再观察。天平原来已调平，停稳倾斜方向只用来比较轻重。',[
    C('样品',['石与棉','红与蓝','蓝与黄']),C('位置',['原位','交换'])],(n,k)=>{
    const tilt=n===1?0:k?13:-13;
    return [chartBG()+polygon([[166,131],[180,57],[194,131]],slate)+l(78,57-tilt,282,57+tilt,ink,5)+ball(180,57,7,teal)+r(2,j=>{
      const x=78+204*j,y=57+(j?tilt:-tilt),idx=j^k;
      return toggle(1,k,wire([[x-44,y+45],[x,y],[x+44,y+45]],slate)+
        (n?b(x-15,y+15,30,30,[rose,blue,gold][n-1+idx]):idx?r(7,h=>d(x-26+h*8,y+28+6*cos(h*90),11,paper,smoke)):oval(x,y+34,17,11,oak))+
        b(x-48,y+46,96,6,brass)+barLabel(x,(n?['红','蓝','黄'][n-1+idx]:idx?'大棉花':'小石子'),85,deep,29));
    }),n===1?'两盘一样高，红和蓝一样重。':(k?'右':'左')+'边更低。'+(n?'蓝比黄重。':'石子更重。'),
    '物体大不一定重。红与蓝等重，蓝比黄重，所以三块中黄块最轻。'];
  });
  drawLab('science.r835.081','沿池塘拐弯的九厘米细线','拖动弯曲程度把线展直，点尺子换起点。三段线各长 3 厘米，检查两端直线距离。',[
    R('弯曲',0,60,45,'°',5),C('线头刻度',['0 cm','2 cm'],1)],(v,k)=>{
    const A=[42+k*44,109],B=polar(A,66,-v),Q=addV(B,[66,0]),U=polar(Q,66,v);
    return [chartBG()+oval(174,89,51,23,pool)+seg(A,U,blueSteel,2,'4 3')+wire([A,B,Q,U],orange,4)+d(...A,5,ink)+d(...U,5,ink)+
      dragPath(v,u=>polar(A,66,-u),0,60,12)+toggle(1,k,axis(42,118,13,22)+r(14,j=>dyn(42+j*22,139,j,18)))+
      barLabel(176,'线长 9 cm'),
      '两端相距约 '+fmt(3+6*cos(v))+' 厘米。'+(v?'还没有完全拉直。':'刻度 '+(9+2*k)+' 减 '+2*k+'，长 9 厘米。'),
      '先沿弯路贴合，再展直用末刻度减起始刻度。不能用两地直线距离代替弯路长度。'];
  });
  const fitAgain=(id,out)=>drawLab(id,out?'橡皮装得进，拿得出吗':'纸盒改宽后再试','宽度用相同的示意单位。拖盒边调整一个部位，点物体换复试样品。紫色是原来橡皮的尺寸，虚线表示比较位置。',[
    R(out?'缺口档位':'盒宽档位',0,4,1,' 档'),C('复试',['原来的','换小一号'])],(v,k)=>{
    const w=out?156:80+v*23,a=out?22*v:0,bar=128-41*k,ok=out?a>=40:w>=bar;
    return [bench(217,mint)+b(125-w/2,47,w,77,sand,2,oak,2)+
      toggle(1,k,b(125-bar/2,63,bar,39,plumice,3,plum,2)+b(61,63,128,39,'none',3,plum,1))+
      (out?b(125-w/2,87,(w-a)/2,39,oak)+b(125+a/2,87,(w-a)/2,39,oak)+
        b(105,102,40,33,warm,15,clay)+dx(125+a/2,84,11):dx(125+w/2,53,11.5))+
      readout([out?'手指 40':'原宽 128',out?'开口 '+a:'内宽 '+w,k?'换了样品':ok?'宽度足够':'仍偏窄'],291,94),
      (out?'缺口'+(ok?'足以伸入。':'仍挡住手指。'):'当前样品'+(ok?'能放入。':'超出宽度。'))+(k?'但样品换了，还要用原来的再试。':'这次沿用原样复试。'),
      out?'装得进和拿得出是两项要求。改边后还要放回原物检查取出是否方便。':'只改变盒宽，保留原来的橡皮与测试条件，更容易判断改动效果。'];
  });
  fitAgain('science.r835.053',true);fitAgain('science.r852.004',false);
  drawLab('science.r835.073','看一百格的氧气比例','横拖计数窗，分别查看吸入和呼出图中的氧气格。图中格子表示百分比，未追踪具体分子。',[
    R('数到',1,25,16,' 格'),C('记录',['吸入','呼出'],1)],(v,k)=>{
    const n=k?16:21;
    return [bench(217,mint)+toggle(1,k,r(100,i=>b(41+i%20*8.6,43+Math.floor(i/20)*12,7.4,10,i<n?i<v?blue:teal:smoke,2)))+
      shuttle(0,v,1,25,122,42,165)+readout([k?'呼出':'吸入','氧气 '+n+' 格','数到 '+Math.min(v,n)]),
      '这张图的氧气占 '+n+'%。呼出图有 16 格氧气，仍不为零。','按给定记录从 21 格变为 16 格，支持身体利用了一部分氧气。'];
  });
  const tower=(x,c)=>p('M'+(x-13)+' 131l5-55h16l5 55Z',c,ink,1.5)+polygon([[x-14,76],[x,61],[x+14,76]],slate,ink)+
    r(3,j=>b(x-3,81+15*j,6,9,deep,1));
  drawLab('science.r835.060','云的位置要对照不动的参照物','左右拖两张照片中的云，保持相机和塔的位置不动。上方刻度由左向右数。',[
    R('先前',0,6,1,' 格'),R('后来',0,6,4,' 格')],(v,k)=>[
    halves(pool,pool)+r(2,j=>{
      const x=97+j*166,u=x+17*((j?k:v)-3);
      return b(x-78,117,156,21,grass)+tower(x-51,rose)+tower(x+51,paper)+l(u,55,u,116,jade,1.3,'3 3')+
        cloud(u,59,1.07)+xdrag(u,47,17,'',j)+dyn(x,108,j?'后来':'先前',45);
    }),v===k?'两次相对双塔的位置相同。':'这朵云看起来向'+(v<k?'右':'左')+'移了 '+abs(v-k)+' 格。','红塔在左，白塔在右。需要同一观察位置、同一参照物，才能据照片比较两次位置。']);
  drawLab('science.r835.013','蓝色来自哪里','点左边的杯子换杯壁颜色，点右边把同一份清水换到无色透明杯观察。',[
    C('杯壁',['无色','蓝色','黄色'],2),C('观察',['原杯','换到无色杯'])],(v,k)=>[
    halves(ice,ice)+r(2,j=>{
      const x=97+j*166,h=j&&k?0:v,c=[paper,'#559ae3','#ffda72'][h];
      return tap(j,j?1-k:(v+1)%3,vessel(x-40,33,80,70,.69,snow)+b(x-42,34,84,70,c+'ab',6,slate,2)+
        l(x-30,46,x-30,88,paper,4)+footer(x,j?k?'无色杯':'未换杯':'原来的杯子'));
    }),k?'换到透明无色杯后，清水看不出原杯壁的颜色。':'杯子看上去'+['无色','发蓝','发黄'][v]+'，杯壁会影响判断。','同一份清水换杯时，比较杯壁及背景。不能从有色杯里看到的颜色直接推断水的本色。']);
  drawLab('science.r852.011','要等到两项都完成','拖两条时间线的末端，开始时刻相同。竖虚线标出最早能交接的时间。',[
    R('甲整理',2,10,8,' 分'),R('乙清点',2,10,6,' 分')],(v,k)=>{
    const m=Math.max(v,k);
    return [chartBG()+axis(84,118,10,23)+l(84+m*23,34,84+m*23,123,ochre,2,'3 4')+
      r(2,j=>{const u=j?k:v,y=48+43*j;return dyn(52,y+5,charName(j)+' '+u+' 分',58)+
        b(84,y-11,23*u,22,j?teal:blue,4)+dx(84+23*u,y,23,j);})+r(6,j=>dyn(84+j*46,138,2*j,26)),
      '最早 '+m+' 分钟后交接。'+(v===k?'两项同时结束。':(v>k?'甲':'乙')+'较慢，另一项提前 '+abs(v-k)+' 分钟完成。'),
      '两项并行，取较长用时。甲仍需 8 分钟，乙从 6 分钟缩为 4 分钟，交接时间不变。'];
  });
  drawLab('science.r835.062','杯口变宽，水面会怎样','拖右边杯壁调整等深方杯的宽度，切换转移过程。假设无洒漏，水量用格数表示。',[
    R('接收杯宽',4,9,7,' 格'),C('记录',['转移前','一半','全部'],2)],(v,k)=>{
    const n=18*k;
    return [halves(ice,mint)+r(2,j=>{
      const x=j?263:97,w=j?v:4,q=j?n:36-n,h=q/w;
      return tap(1,(k+1)%3,vessel(x-w*6,25,w*12,83,h/10)+r(10,i=>l(x-w*6,108-8.3*i,x-w*6+7,108-8.3*i,slate,1))+footer(x,q+' 立方格'));
    })+dx(263+6*v,55,6),'两杯合计 36 立方格。右杯水深 '+fmt(n/v)+' 格。','同一份水全部转入更宽的容器，水面可以更低，量不变。'];
  });
  drawLab('science.r835.048','旗杆影子朝向哪边','拖动太阳，跟踪从杆尖沿光线落到地面的影子端点。左西右东，示意日出和日落分处两边。',[
    R('方位格',-3,3,2),C('物体',['旗杆','小树'])],(v,k)=>{
    const A=[180+44*v,36],T=[180,72],E=[180-44*v*38/36,110];
    return [b(17,17,326,122,sky)+b(17,111,326,28,grass)+seg([180,110],E,slate,5)+seg(A,T,ochre,1.4,'4 3')+
      seg(T,E,ochre,1.5,'4 3')+toggle(1,k,k?tree(180,110,.88):l(180,72,180,110,ink,3)+polygon([[180,72],[159,79],[180,86]],rose))+
      dyn(56,132,'西',37)+dyn(301,132,'东',37)+bulb(...A,12)+dx(...A,44),
      v?'太阳在偏'+(v>0?'东':'西')+'一侧，影子偏向'+(v>0?'西':'东')+'。':'示意光线竖直入射，影子缩在底部。',
      '早晨太阳大致在东，傍晚太阳大致在西，影子背着太阳。图中只比较左右，不代表当地太阳全天的实际轨迹。'];
  });
  const condensation=(id,foggy)=>drawLab(id,foggy?'近地面的小水滴何时消散':'密封冷杯外面的珠子从哪里来','点画面切换位置。拖动下方的水滴数轴，对照冷却和回暖。水蒸气看不见，数量只作示意。',[
    C('位置',['杯子外壁','空气中'],foggy),C('变化',['起初','冷却凝结','回暖蒸发'],1),R('凝结滴数',2,12,8,' 滴')],(v,k,n)=>{
    const a=k===1?n:k===2?Math.floor(n/4):0;
    return [bench(217,sky)+toggle(0,v,v?b(21,89,209,49,grass)+r(4,i=>tree(42+i*54,103,1.29))+
      shade(.57*a/12,b(22,30,206,84,paper)):b(82,32,88,71,blueSteel,6,slate)+b(77,26,98,10,slate))+
      r(a,i=>drop(v?[54+i%4*48,45+Math.floor(i/4)*29]:[i%2?177:75,44+10*Math.floor(i/2)],river,v?.65:.48))+
      shuttle(2,n,2,12,124,47,156)+proofBox(292,35,1,['起初','遇冷','回暖'],k,93),
      (v?'近地面空气中':'杯外壁')+'，画出 '+a+' 滴。'+['还没形成液滴。','潮湿空气遇冷，小水滴出现。','回暖后部分水滴蒸发成水蒸气。'][k],
      v?'雾是悬浮的小水滴。清晨凝结、午后蒸发都不要求出现冰。':'杯壁不漏，外侧水珠仍可来自周围空气中水蒸气的凝结。'];
  });
  condensation('science.r835-old.010',0);condensation('science.r835-old.012',1);
  drawLab('science.r835-old.026','同一时段，浅盘里少了多少水','拖动时间查看等量盐水记录。点右盘改变温度，保持其他条件相同。图示收支只比较趋势。',[
    R('时段',0,6,3),C('右盘',['同温','较温暖'],1)],(v,k)=>{
    const right=v*(1+k);
    return [halves(ice,k?sun:ice)+r(2,j=>{
      const x=97+166*j,e=j?right:v;
      return toggle(1,k,vessel(x-61,58,122,44,(14-e)/14)+r(3,i=>ball(x-29+28*i,97,2.4,clay))+
        r(e,i=>l(x-45+i%6*17,49-15*Math.floor(i/6),x-40+i%6*17,40-15*Math.floor(i/6),river,1.8))+
        footer(x,'水余 '+(14-e)+' 份'));
    }),'左盘少了 '+v+' 份水，右盘少了 '+right+' 份。蓝线象征蒸发的水，盐的量不随之减少。',
    '不沸腾也能发生蒸发。其他条件相同，较温暖盘中的水一般蒸发更快。'];
  });
  drawLab('science.r852.013','哪一点只转动而没有平移','沿弧线拖前臂末端转动纸板，点两侧牵拉线比较转动趋势。只抽象关节与力矩，未模拟肌肉细节。',[
    R('屈曲示意',0,110,65,'°',5),C('牵拉侧',['前侧','另一侧'])],(v,k)=>{
    const O=[123,99],P=n=>polar(O,83,10-n),M=polar(O,38,10-v),N=polar(O,38,10-v+(k?90:-90));
    return [bench(217,mint)+seg([45,85],O,blueSteel,16)+seg(O,P(v),teal,14)+ball(...O,9,gold)+
      arcPath(O,83,-100,10,smoke)+dragPath(v,P,0,110,22)+tap(1,1-k,arrow(M,N,scarlet)+d(...N,17,'transparent'))+
      readout(['金轴 · 肘部',v+'°',k?'顺时针':'逆时针']),
      '金轴模拟肘关节，示意拉力在前臂上产生'+(k?'顺':'逆')+'时针转动趋势。角度由手动设置。',
      '纸钉固定转动中心，改变牵拉方向可以改变转动趋势。力箭头不是人体结构图。'];
  });
  drawLab('science.r835.046','两个 pH 读数的范围重叠吗','拖动乙仪表的读数点。点下方误差范围，比较读数大小与可能的真值范围。',[
    R('乙读数',6.1,6.6,6.4,'',.05),C('甲读数',['6.2','6.3'],1),C('最大误差',['±0.03','±0.2'],1)],(v,k,j)=>{
    const a=k?6.3:6.2,z=j?.2:.03,x=q=>48+(q-5.9)*256,left=Math.max(v,a)-z,right=Math.min(v,a)+z,ok=left>right+.00001;
    return [chartBG()+(!ok?b(x(left),38,256*(right-left),61,warm):'')+
      r(2,t=>{
        const u=t?v:a,y=50+t*42;
        return l(x(u-z),y,x(u+z),y,t?orange:teal,10)+l(x(u-z),y-9,x(u-z),y+9)+l(x(u+z),y-9,x(u+z),y+9)+
          (t?dx(x(u),y,256):toggle(1,k,ball(x(a),y,8,blue)+d(x(a),y,15,'transparent')))+dyn(33,y+4,charName(t),19);
      })+toggle(2,j,footer(180,'误差 ±'+z,101))+stamp(304,121,ok?true:null),
      '甲 '+fmt(a-z)+' 至 '+fmt(a+z)+'，乙 '+fmt(v-z)+' 至 '+fmt(v+z)+'。'+(ok?(a>v?'甲':'乙')+'的范围完全较高。':'范围重叠或相接，不能保证高低。'),
      '6.3 与 6.4 的误差均可能达 0.2 时有重叠。比较 6.2 与 6.4 时，校准后误差不超过 0.03 的读数可区分。'];
  });
  drawLab('science.r852.012','收到的读数是什么时候的','拖动右边遮阳帘。点屏幕切换旧记录和动作后的新记录，检查照度是否降低。示意读数。',[
    R('遮挡',0,4,3,' 格'),C('显示',['昨天','动作之后'])],(v,k)=>{
    const a=500-80*v;
    return [halves(sun,ice)+r(2,j=>{
      const x=97+166*j,n=j?v:0;
      return b(x-48,26,96,70,sky,4,slate)+bulb(x,56,13)+b(x-48,25,96,n*16,slate)+r(n,i=>l(x-44,35+i*16,x+44,35+i*16,blueSteel,2))+
        (j?dy(x+48,29+16*n,16):'')+toggle(1,k,footer(x,j?k?'新 '+a+' lx':'旧 420 lx':'之前 500 lx'));
    }),k?'新读数与之前相差 '+(500-a)+' 勒克斯。':'屏幕显示昨天 420 勒克斯。时间不对，不能判断动作效果。',
    '发出命令和实际效果分开验证。要比较同一位置、同一轮动作前后的有效读数。'];
  });
  drawLab('science.r852.010','容量够，哪个方向还放不下','拖盒子宽边，选物件甲或乙。左边俯视，右边看高度。固定方向，不旋转，不留额外余量。',[
    R('盒宽',3,7,4,' cm'),C('物件',['8×5×2','9×4×3']),C('盒长与高',['10×4','9×3'])],(v,k,h)=>{
    const L=h?9:10,H=h?3:4,A=k?9:8,B=k?4:5,C=k?3:2;
    return [halves(mint,ice)+r(2,j=>{
      const x=97+166*j;
      return toggle(1,k,b(x-60,100-11*(j?H:v),L*12,11*(j?H:v),paper,2,ink,2)+
        b(x-60,100-11*(j?C:B),A*12,11*(j?C:B),!j&&B>v?pink:lime,2,ochre,1.6))+
        footer(x,[L+' × '+v,L+' × '+H][j]+' cm');
    })+dy(159,100-11*v,-11)+toggle(2,h,barLabel(264,'高 '+H+' cm',94)),
    '物件体积 '+A*B*C+' cm³，盒内容积 '+L*v*H+' cm³。'+(v<B?'宽度还差 '+(B-v)+' cm。':'三个方向都能容下。'),
    '甲长宽高 8、5、2 厘米。10、4、4 的盒子容积较大，但宽度不足 5 厘米。'];
  });
  drawLab('science.r835-old.025','封闭气室进水会浮得更深吗','点右板的气室，按顺序设置进水数量。两块板外形相同，模拟等体积气室，均保持漂浮。',[
    R('进水气室',0,5,3,' 格'),C('显示',['看内部','只看吃水'])],(v,k)=>[
    halves(ice,ice)+r(2,j=>{
      const x=97+166*j,n=j?v:0,y=80-36+(10+3*n);
      return b(x-76,80,152,56,pool)+b(x-66,y,132,36,ochreLight,6,clay,1.5)+r(5,i=>{
        const art=b(x-61+i*25,y+6,22,24,k?ochreLight:i<n?blue:paper,5,k?ochreLight:oak,1.4);
        return j?tap(0,i<n?i:i+1,art):art;
      })+l(x-74,80,x+74,80,deep,1.5,'4 3')+toggle(1,k,footer(x,j?'进水 '+n+' 格':'全部完好',126));
    }),'乙板多进水 '+v+' 格，'+(v?'总质量增大，需要排开更多水，露出的部分较少。':'和甲板吃水一样。'),
    '借鉴含空气的空隙，是要降低整体平均密度。相同外形下含水增多，漂浮时排水量增大。']);
  drawLab('science.r835.084','同一份水冰面在哪里','切换记录，拖动一格所代表的体积，比较同一标尺中的两次位置。给定水和冰的记录为约数。',[
    C('记录',['水','冰']),R('每格',1,3,2,' mL')],(v,k)=>{
    const vol=v?109:100,y=u=>114-(u-90)*3;
    return [bench(217,ice)+b(61,y(vol),126,130-y(vol),v?glass:water,1)+wire([[60,26],[60,132],[188,132],[188,26]])+
      r(Math.floor(26/k)+1,j=>l(60,y(90+j*k),76,y(90+j*k),slate,1.3))+
      l(48,y(100),202,y(100),coral,2,'4 2')+hot(0,1-v,128,82,91,74)+
      lift(1,k,1,3,216,106,68)+readout([vol+' mL','比水面高',fmt((vol-100)/k)+' 格']),
      '从 100 毫升到 '+vol+' 毫升，体积增加 '+(vol-100)+' 毫升，质量没有因此增加。',
      '液态水从 25 ℃ 降至 15 ℃ 仍为液体，与结冰后体积变大不矛盾。左图截取上部刻度。'];
  });
  drawLab('science.r835.089','哪段时间发生了孵化','拖动时钟选择一种可能。点后照片更换记录时刻。照片之间没有连续录像。',[
    R('猜测时刻',8,11,9,' 时',.25),C('后照片',['10 时','11 时'])],(v,k)=>{
    const ok=v>8&&v<=10+k;
    return [halves(sun,mint)+d(95,66,23,warm,clay,1.5)+r(13,i=>d(...polar([95,66],12,i*54),1.4,clay))+
      toggle(1,k,stroked('M216 44Q187 89 236 85L234 72L220 68L226 58Z',oak,2,sand)+caterpillar(273,67,1.12))+
      barLabel(97,'8 时 · 未出',103)+barLabel(263,(10+k)+' 时 · 已出',108)+
      l(42,114,42+92*(2+k),114,teal,7)+d(42,114,6,paper,teal,2)+d(42+92*(2+k),114,6,teal)+dx(42+(v-8)*92,114,92),
      timer(v*60)+(ok?' 在可能时段内，但没有照片确认具体分钟。':' 不符合两张照片。')+'范围是 8 时以后，最迟 '+(10+k)+' 时。',
      '一张显示尚未孵出，一张出现幼虫。两次照片只能限定时间范围，不能把中间某时刻当成事实。'];
  });
  drawLab('science.r835.114','同一台水钟与独立复做','拖读数框在五次一分钟观察中切换。点右图，换另一组独立复做的水钟作对照。数据为示意。',[
    R('读数',1,5,2,' 次'),C('右图',['还是甲','另一组乙'])],(v,k)=>{
    const A=[21,20,21,20,21],B=[18,18,17,18,17],U=k?B:A;
    return [halves(mint,ice)+r(2,j=>{
      const x=97+166*j,S=j?U:A;
      return toggle(1,k,graduate(x-64,33,41,72,S[v-1]/24)+r(5,t=>b(x-14+t*16,106-S[t]*3,12,S[t]*3,v===1+t?orange:teal,2))+
        footer(x,(j&&k?'乙':'甲')+' '+S[v-1]+' mL',116));
    })+dx(90+16*(v-1),56,16),
    '左、右相差 '+abs(A[v-1]-U[v-1])+' 毫升。'+(k?'两组分别搭建，比较同样初始条件下的表现。':'左右都取自甲的五次读数。'),
    '同一装置多次读数相近，说明这几次表现稳定。独立复做要换组重新搭建，再统一水位和时间。'];
  });
  drawLab('science.r835.056','截取纸边变化和第一滴水','横拖录像帧，点右窗查看纸边是否和水滴同时入镜。录像示意。',[
    R('画面',1,4,2,' 帧'),C('取景',['杯子上部','杯口附近'],1)],(v,k)=>{
    const rim=(x,y)=>at(x,y,b(-54,-65,108,65,glass)+wire([[-54,-1],[-54,-65],[54,-65],[54,-1]],slate,3)+
      l(-60,1,60,1+Math.max(0,v-1)*6,brass,4)+(v<3?'':drop([49,11+(v-3)*10],river,.8)));
    return [halves(sky,mint)+rim(94,90)+toggle(1,k,(k?rim(263,84):b(207,34,112,42,glass,3,slate)+b(199,79,126,32,smoke))+
      footer(264,k?'杯口可见':'纸边未入镜'))+dx(47+32*(v-1),126,32),
      '第 '+v+' 帧。'+['纸片贴住杯口。','纸边开始下移。','第一滴水出现。','纸边继续下移，水滴下落。'][v-1]+(k?'能核对两者。':'右图无法核对纸边。'),
      '完整记录要包含从贴住到松动、漏水的变化，检查同帧中纸边与第一滴水的相对位置。'];
  });
  drawLab('science.r841.004','在分叉找出鱼嘴的位置','拖水流标记经过岔口，点支流改变追踪方向。路线仅示意功能，不按实际地形和比例。',[
    R('进程',0,6,2,' 段'),C('支路',['内江','外江'])],(v,k)=>{
    const P=(j,n)=>[31+n*46,78+Math.max(0,n-2)*(j?10:-10)];
    return [b(17,17,326,122,lime)+r(2,j=>tap(1,j,wire([P(j,0),P(j,2),P(j,6)],j===k?blue:pool,20)+
        arrow(P(j,3),P(j,4),paper)+barLabel(277,j?'外江 · 排洪':'内江 · 灌溉',112,deep,j?89:67)))+
      polygon([[129,78],[155,72],[155,84]],gold,brass,1)+barLabel(113,'鱼嘴',63,deep,42)+l(120,54,129,68,oak,1)+
      dragPath(v,t=>P(k,t),0,6,6)+shuttle(0,v,0,6,125,42,122),
      v<2?'水从上游来，还未分开。':v===2?'鱼嘴在两条水路开始分开的地方。':k?'沿外江通往下游，主要排洪。':'内江把水引向灌溉区域。',
      '两条路线反映不同功能。仅凭模型不能断定全年水量分配，也不能假设始终均分。'];
  });
  drawLab('science.r835.025','玩具横移，像距变了吗','俯视图。拖左侧玩具靠近镜面，竖拖旁边的沿镜标记。虚线为镜后的对称位置。',[
    R('到镜面',10,40,30,' cm',5),R('沿镜面',0,10,0,' cm',2)],(v,k)=>{
    const y=95-4*k,x=180-3*v,toy=(s,q)=>at(s,y,r(2,i=>d(i?-10:10,-12,7,q,clay))+d(0,0,15,q,oak,2)+glint(-5,-3)+glint(5,-3)+oval(0,6,5,3,clay));
    return [chartBG()+b(178,24,4,109,deep)+l(180,y,360-x,y,deep,2,'4 3')+l(x,y,180,y,ochre,2)+
      shade(.57,toy(360-x,warm))+xdrag(x,y,-3,toy(x,ochreLight))+dy(37,y,-4,1)+
      barLabel(180,'镜面',61)+footer(180,'间距 '+2*v+' cm',111),
      '物距 '+v+' 厘米，像距相同，间距 '+2*v+' 厘米。沿镜面平移 '+k+' 厘米没有改变间距。',
      '从距镜 30 厘米再靠近 5 厘米，物像间距从 60 变成 50 厘米，缩短 10 厘米。'];
  });
  drawLab('science.r852.009','第二天缺测还是零次','点第二天的记录格补录或恢复缺测，拖动第一天的计数。第三天已确认观察到零次。',[
    C('第二天',['缺测','观察为零']),R('第一天',1,9,6,' 次')],(v,k)=>{
    const n=2+v;
    return [chartBG()+r(3,j=>{
      const x=78+102*j,missing=j===1&&!v;
      return toggle(0,v,barLabel(x,'第'+(j+1)+'天',79)+
        (missing?hatch(x-37,51,74,51):b(x-39,49,78,55,mint)+r(j?0:k,h=>ball(x-24+h%3*23,58+18*Math.floor(h/3),5.4,teal)))+
        footer(x,missing?'缺测':(j?0:k)+' 次',82));
    })+dy(35,103-k*6,-6,1),'记录合计 '+k+' 次，已观察 '+n+' 天，平均 '+fmt(k/n)+' 次。',
    '例中第一天为 6 次。第二天缺测时只除以 2，补录为 0 次后除以 3。'];
  });
  drawLab('science.r835-old.008','透明杯里还有哪些可能','点不同记录，比较少量样品加入足量水前后。粒子只示意物质去向，不按真实大小。',[
    C('状态',['刚加入','稍后']),C('样品',['盐','糖','食用油']),C('细节',['看外观','放大示意'])],(v,k,z)=>{
    return [three(k,(x,j)=>vessel(x-33,34,66,68,.78,snow)+(j===2?b(x-33,47,66,13,gold,2):
      !v?r(6,h=>ball(x-22+9*h,96,z?4.4:3.6,z?(j?orange:blue):smoke)):
      z?r(12,h=>d(x-25+h%4*16,60+15*Math.floor(h/4),2,j?orange:blue)):'')+footer(x,['盐','糖','油'][j],80),1),
      k===2?'油层浮在水面，与水分开。':v?'外观看不出固体颗粒，但物质仍在水中。':'先看杯底的颗粒。',
      '油与水分层。仅凭稍后看不见固体颗粒，不能区分盐水与糖水。放大图里的颜色只用于标记。'];
  });
  drawLab('science.r835.051','把粘贴记号放在接触面','分别点左、右筒的底边标记接点，点黄色小盒调整附件放在筒外哪侧。',[
    C('左筒',['未标','标出']),C('右筒',['未标','标出']),C('附件',['筒外左侧','筒外右侧'])],(v,k,z)=>[
    chartBG()+b(35,102,290,26,ochreLight)+r(2,j=>{
      const x=117+j*126,on=j?k:v;
      return toggle(j,on,b(x-33,44,66,64,j?pool:grass,2)+oval(x,44,33,10,ice,slate)+oval(x,108,33,9,on?orange:smoke,slate)+
        d(x,109,14,'transparent'));
    })+toggle(2,z,b(z?276:46,63,38,36,gold,3,brass)+d(z?295:65,78,8,paper,brass)),
    '已标 '+(k+v)+' 个筒底，附件在'+(z?'右筒外右边。':'左筒外左边。'),'只说“贴牢”不能交代位置。两个筒都要连到底板，逐个检查底部接触面。']);
  drawLab('science.r835.040','做得快与效率高分别看什么','两台机器有用功均为 120 焦。甲用时 4 秒，输入 200 焦。拖乙的两个指标，点上方标签换比较方式。',[
    C('比较',['有用功率','效率']),R('乙用时',2,8,6,' 秒'),R('乙输入',120,240,150,' 焦',10)],(v,k,z)=>{
    const f=j=>v?12000/(j?z:200):120/(j?k:4);
    return [halves(mint,ice)+r(2,j=>{
      const x=97+j*166;
      return toggle(0,v,barLabel(x,charName(j)+' '+fmt(f(j))+(v?'%':' W'),114)+
        gauge(x-58,50,116,15,f(j)/(v?100:60),j?blue:teal))+
        dyn(x,89,(j?k:4)+' 秒 · '+(j?z:200)+' 焦',132);
    })+shuttle(1,k,2,8,112,209,110)+shuttle(2,z,120,240,138,209,110)+dyn(135,117,'乙用时 →',76)+dyn(135,140,'乙输入 →',76),
      (v?'效率由有用功除以输入得到。':'有用功率由有用功除以时间得到。')+(f(0)===f(1)?'两者相同。':(f(0)>f(1)?'甲':'乙')+'更大。'),
      '原记录有用功率甲为 30 瓦，乙为 20 瓦。效率甲为 60%，乙为 80%，两项排序不同。'];
  });
  drawLab('science.r835.110','从产生量到再生纸','每格 5 千克。拖两个边界比较产生量与不合格量。合格纸按 80% 收得，不把废纸总量当作合格量。',[
    R('产生',50,100,100,' kg',5),R('不合格',0,40,20,' kg',5)],(v,k)=>{
    const n=(v-k)*.8;
    return [bench(217,mint)+r(20,j=>b(32+j*9,46,8,36,j>=v/5?smoke:j<k/5?orange:jade,2))+
      dx(32+1.8*v,38,1.8)+dx(32+1.8*k,87,1.8,1)+gauge(32,110,180,14,n/100,blue)+
      readout(['合格 '+(v-k),'可制 '+n,'千克']),
      '合格纸 '+(v-k)+' 千克，按每 10 千克可制 8 千克，能制 '+n+' 千克。',
      '100 千克中 20 千克不合格，结果为 64 千克。要评价源头减量，另比同等条件下每周产生多少。'];
  });
  drawLab('science.r835-old.029','什么粒径能穿过筛孔','横拖两筛条之间的边界。蓝色为示例细粒，棕色为示例粗粒。比较一对样品与全部样品的保证范围。',[
    R('孔径',.5,6,2,' mm',.5),C('示例',['0.8 与 5.5','两种均 0.8'])],(v,k)=>{
    const ok=!k&&v>=1&&v<=5;
    return [halves(snow,sun)+r(2,j=>{
      const x=97+j*166,a=!j||k?.8:5.5;
      return b(x-60,78,60-4*v,9,slate)+b(x+4*v,78,60-4*v,9,slate)+
        toggle(1,k,ball(x,v>a?110:83-4*a,4*a,j?clay:blue)+barLabel(x,a+' mm',84))+
        dx(x+4*v,84,4);
    }),k?'同样大小不能靠筛孔分别拦下。':ok?'已知盐粒小于 1 毫米，石子大于 5 毫米。当前孔径能保证分开。':'对展示样品的结果，不能保证适合整个粒径范围。',
    '理想筛分只比较直径和孔径。题中 2 毫米处于两个范围之间。糖与沙粒径相近时还可考虑溶解性的差异。'];
  });
  drawLab('science.r843.006','折射后的光指向水下哪里','拖水面上的入射点，点眼睛查看反向延长线。按水对空气折射率约 4/3 计算，取此视线与物体竖线相交的位置。',[
    R('入射角',5,45,30,'°',5),C('查看',['实际光路','反向延长'])],(v,k)=>{
    const O=[84,129],P=t=>[84+47*tan(t),82],U=P(v),a=asin(4*sin(v)/3),E=polar(U,57,a-90),Q=[84,82+47*tan(v)/tan(a)];
    return [bench(217,ice)+b(19,82,214,58,pool)+l(21,82,232,82,deep,2)+l(U[0],30,U[0],135,slate,1,'4 3')+
      arcPath(U,24,90,90+v,deep)+arcPath(U,30,-90,a-90,scarlet)+
      l(84,84,84,134,jade,1.7,'2 3')+ray(O,U,ochre)+ray(U,E,scarlet)+ball(...O,6,ochre)+
      (k?seg(Q,U,rasp,2,'4 3')+d(...Q,6,pink,plum,1.4):'')+
      toggle(1,k,eye(...E,1.24)+d(...E,20,'transparent'))+
      turn(0,v,5,45,5,P)+readout(['入射 '+v+'°','折射 '+fmt(a,1)+'°',k?'像在上方':'看延长线'])+sw(1,k,291,79,91,98),
      '入射角 '+v+'°，折射角约 '+fmt(a,1)+'°。'+(k?'视深约为实际深度的 '+fmt(100*tan(v)/tan(a),1)+'%。':'空气中的光偏离法线。'),
      '虚线是入眼光的反向延长，不是真实光路。排去水后少了折射，原来显得较高的花纹回到真实位置。'];
  });
  drawLab('science.r852.014','把盒子移到槽中央','拖方盒横移，在图上比较左右空隙。方盒两侧各要达到最小要求，碰到边界表示无空隙。',[
    R('槽宽',10,12,10,' 格'),R('盒宽',4,8,6,' 格'),R('要求每侧',1,2,1,' 格'),R('向右偏移',-3,3,0,' 格')],(v,k,u,h)=>{
    const L=(v-k)/2+h,H=(v-k)/2-h,ok=Math.min(L,H)>=u,x=180+h*20;
    return [chartBG()+b(180-10*v,44,20*v,53,slate)+b(183-10*v,47,20*v-6,47,paper)+
      b(180-10*v,45,20*u,51,grass)+b(180+10*v-20*u,45,20*u,51,grass)+
      drag(3,b(x-10*k,46,20*k,49,ok?teal:orange,4,slate)+d(x,70,10,gold,ink)+dyn(x,75,'↔',18),20)+
      barLabel(79,'左 '+L+' 格',99)+barLabel(280,'右 '+H+' 格',99)+
      footer(180,ok?'两侧都符合':'还不符合',119,ok?jade:coral),
      '总余量 '+(v-k)+' 格。左 '+L+'、右 '+H+'。'+(ok?'两侧均满足要求。':Math.min(L,H)<0?'出现重叠，不能装入。':(L===H?'两侧':L<H?'左侧':'右侧')+'余量不足。'),
      '10 格槽中放 6 格盒，居中各 2 格。向右偏 2 格时，右侧为 0，总余量仍为 4 格。'];
  });
  drawLab('science.r852.015','找到最不利的装配余量','拖外框和内块的右边缘，调节最小槽宽与最大物宽。按居中摆放，比较两个设计要求。',[
    R('内宽下限',10,15,10,' cm'),R('外宽上限',9,12,10,' cm'),C('要求',['能放进','两侧各1厘米'])],(v,k,h)=>{
    const n=(v-k)/2;
    return [chartBG()+b(180-9*v,41,18*v,78,paper,2,slate,2)+
      b(180-9*k,61,18*k,38,n<h?pink:mint,4,n<h?rasp:jade)+
      dx(180+9*v,43,9)+dx(180+9*k,83,9,1)+barLabel(180,'内宽下限 '+v+' cm',128)+
      toggle(2,h,metric(180,79,n>=h?'可保证':'不能保证',n>=h?jade:rose))+
      footer(180,'每侧 '+n+' cm'),
      '最少总余量 '+(v-k)+' 厘米，居中每边 '+n+' 厘米。要保证要求，内宽下限至少 '+(k+2*h)+' 厘米。','取允许的最小内宽和最大外宽。零余量只达到数学上的容纳边界，不能保证另留空间。'];
  });
  drawLab('science.r835.108','给显微照片找同一个参照点','左图是起点。横拖右图甲上方金点调共同右移量，竖拖丙旁金点调丙额外的水平移动。丙用红色。',[
    R('共同右移',0,4,2,' 格'),R('丙另移动',-2,2,1,' 格'),C('参照',['画面','跟着甲'])],(v,k,z)=>{
    const u=z?0:v;
    return [halves(dark,dark)+r(2,j=>{
      const x=97+j*166;
      return toggle(2,z,r(23,i=>l(x-66+i*6,30,x-66+i*6,99,slate,1))+
        l(x-72,65,x+72,65,smoke,1.5)+r(3,i=>siteTag(x-60+36*i+(j?u+(i===2?k:0):0)*6,65,charName(i),i===2?rose:teal))+
        footer(x,j?'后来':'先前'));
    })+dx(203+6*v,38,6)+dy(325,69-12*k,-12,1),
    '甲乙整体平移 '+v+' 格，相对位置不变。丙相对甲'+(k?(k<0?'向左':'向右')+abs(k)+' 格。':'没有移动。'),
    '所有标记同向等距移动时，固定参照可剔除共同移动。一个点的相对位移还不能证明它是生物。'];
  });
  drawLab('science.r835.117','云里有雪，地面一定落雪吗','拖雪花经过不同空气层，点剖面切换山顶和山脚记录。只比较两个给定过程。',[
    R('下落进度',0,5,2,' 段'),C('地点',['山顶','山脚'],1)],(n,k)=>{
    const P=t=>[152,43+t*(k?16:8)],melt=k&&n>=4;
    return [bench(217,sky)+polygon([[23,135],[85,56],[145,136]],rock)+polygon([[66,81],[85,56],[107,84]],paper)+
      (k?b(107,76,125,58,sun,3):b(111,94,123,41,smoke))+cloud(142,47,1)+
      l(102,k?129:90,232,k?129:90,oak,4)+
      toggle(1,k,readout([k?'山脚':'山顶',melt?'水滴':'雪花',k?'经过暖层':'冷层延伸']))+
      turn(0,n,0,5,1,P)+(melt?drop(P(n)):r(6,i=>seg(P(n),polar(P(n),10,i*60),blue,2))),
      melt?'示例中的雪花已经完全熔化，保持液态到地面，是雨。':k?'模拟记录中尚未全部熔化。':'给定山顶路径没有使雪花熔化，落地为雪。',
      '雪花在较厚暖层中可能完全熔化。要判断雨还是雪，需要看落地状态，不能只看云中形态。'];
  });
  drawLab('science.r843.001','一个点往返，一个点转圈','拖时间点或播放，点画面选择是否保留轨迹。跟踪秋千座板和风车叶尖，留意谁会在端点转向。',[
    R('时刻',0,8,2),C('轨迹',['隐藏','显示'],1)],(n,k)=>{
    const A=[95,33],B=[264,78],s=t=>polar(A,83,90+50*cos(t*45)),w=t=>polar(B,44,t*45-90);
    return [halves(mint,sky)+toggle(1,k,l(49,33,141,33,oak,6)+seg(A,s(n),slate)+b(s(n)[0]-18,s(n)[1],36,6,oak,2)+
      l(264,78,264,132,oak,6)+at(264,78,r(4,j=>at(0,0,polygon([[0,0],[-14,-29],[0,-44]],j?teal:blue),1,j*90)),1,45*n)+
      (k?wire(trace(8*n+1,j=>s(j/8)),rose,2.5)+wire(trace(8*n+1,j=>w(j/8)),deep,2.5):'')+
      ball(...s(n),7,rose)+ball(...w(n),7,blue))+
      shuttle(0,n,0,8,133,48,94),
      '秋千'+(n===4||!n||n===8?'到了一端。':n<4?'正在向右。':'正在向左。')+'风车沿同一方向转过 '+n*45+'°。','秋千在弧线上原路返回，风车这段从上往右、下、左，回到最上面。'];
  });
  const leafyStem=(x,y)=>at(x,y,b(-9,-75,18,75,leaf,4)+leafBlade(1,-64,1.25,58)+leafBlade(-1,-60,1.34,-53)+
    r(5,j=>stroked('M0 0Q'+(-20+j*10)+' 8 '+(j*15-30)+' 16',oak,2.4)));
  drawLab('science.r835-old.018','萝卜的糖从哪儿来','顺着路径拖动标记，分别追踪水、二氧化碳和叶片制造的糖。图示不按真实比例。',[
    R('移动',0,5,2,' 段'),C('追踪',['水','二氧化碳','糖'])],(v,k)=>{
    const route=[[[65,113],[106,98],[106,76],[106,58],[106,36],[132,27]],[[192,64],[180,57],[168,50],[156,43],[144,36],[132,27]],
      [[132,27],[113,39],[113,58],[113,76],[113,99],[113,117]]][k],c=[blue,slate,orange][k];
    return [bench(217,sky)+b(18,96,214,42,sand)+leafyStem(110,104)+oval(110,113,15,21,paper,clay)+bulb(42,39,14)+
      wire(route,c,2.4)+arrow(route[4],route[5],c)+turn(0,v,0,5,1,q=>route[q])+
      proofBox(292,39,1,['根吸收水','空气来气体','叶制造糖'],k,95),
      ['水经根和茎到叶。','二氧化碳来自空气，进入叶片。','叶片利用光能合成糖，一部分运往根中储存。'][k]+'进度 '+v+' / 5。',
      '根可以储藏糖。不能由此推出糖在根部由土壤直接吸入。'];
  });
  drawLab('science.r835.021','纵切是线，横切为什么是点','拖红线跟踪图册中的先后变化。上下移动横切标记，查看相同高度的横截面。',[
    R('着色上移',0,5,3,' 段'),R('截取高度',1,4,2,' 段')],(v,k)=>{
    const y=116-k*16;
    return [halves(mint,ice)+b(63,29,77,91,lime,9,jade)+r(5,j=>l(72+j*15,115,72+j*15,116-16*v,rose,4))+
      l(51,y,162,y,ink,2,'4 2')+dy(50,y,-16,1)+dy(140,116-16*v,-16)+
      d(262,75,49,lime,jade,1.6)+r(12,j=>d(...polar([262,75],37,j*30),5,v>=k?rose:grass,oak,1))+
      barLabel(263,v>=k?'通道已着色':'未到这一层',103),
      '红色到第 '+v+' 段，横切第 '+k+' 段。'+(v>=k?'纵向通道被横截，切口上出现点。':'横截处尚未看到红点。'),
      '纵剖的线和横切的点可来自同一组输水通道。先下后上的记录支持水经茎运向叶。'];
  });
  drawLab('science.r835.043','到达叶片以后，水和盐去哪儿了','拖进程观察两种标记。蓝点跟水，橙点跟溶解的无机盐，点开气孔局部。',[
    R('进度',0,6,3,' 段'),C('观察',['整株','气孔附近'])],(v,k)=>{
    const P=t=>[[81,114],[81,88],[81,57],[109,39],[134,49],[151,74],[193,56]][t];
    return [bench(217,sky)+leafyStem(81,111)+leafBlade(82,54,1.65,70)+
      wire(trace(7,j=>P(j)),river,2,'3 4')+ball(...addV(P(Math.min(3,v)),[-7,2]),5,orange)+ball(...P(v),5,blue)+
      toggle(1,k,k?d(288,73,44,mint,jade)+oval(273,73,10,28,leaf)+oval(302,73,10,28,leaf)+
        ball(266,53,5,orange)+arrow([287,59],[287,99],river)+footer(291,'气孔放大',91):readout(['橙 · 盐','蓝 · 水',v>3?'去向分开':'同路运输']))+
      shuttle(0,v,0,6,128,114,98),
      v>3?'水以水蒸气形式经气孔散失。无机盐不随之蒸发。':'水和无机盐经通道一起向上运输。当前第 '+v+' 段。',
      '气态水在空气中看不见，蓝点只是跟踪标记。无机盐可留在植物体内参与生长。'];
  });
  drawLab('science.r835-old.017','十块拼片里的海陆面积','拖动十块等面积拼片的分界。点右图切换海岸线，观察岛内的浅色湖泊。右图是局部示意。',[
    R('海洋',0,10,6,' 块'),C('海岸线',['隐藏','显示'])],(v,k)=>{
    const shore='M205 38Q245 23 285 42T317 92Q293 123 254 86T205 38Z';
    return [halves(ice,blue)+r(10,i=>b(26+i*14,52,13,52,i<v?blue:leaf,2))+dx(26+14*v,109,14)+barLabel(94,'海 '+v+' · 陆 '+(10-v),120)+
      toggle(1,k,p(shore,grass,k?gold:leaf,k?4:1)+oval(278,62,13,9,sky,teal,1.5)+stroked('M237 39L251 58L264 63',river,3)+footer(263,'海岸与内陆水体')),
      '十份中海洋约占 '+10*v+'%。'+(v===7?'接近地球实际海陆比例。':'试试七块海洋、三块陆地。'),
      '十等份是近似表示。海岸线沿海洋和陆地交界处描绘，陆地中的蓝线或蓝斑也可能是河、湖。'];
  });
  drawLab('science.r835.099','袋壁的水珠能全归给叶片吗','点左边枝条切换带叶或无叶，点底边切换土面。拖金点调节叶片示意散失量。模型只计两个来源。',[
    C('土面',['露出','完全隔开']),C('枝条',['带叶','去叶对照']),R('叶片散失',1,6,3,' 份')],(v,k,n)=>{
    const a=v?0:2,h=k?0:n;
    return [bench(217,ice)+b(32,98,169,33,oak)+toggle(1,k,l(117,98,117,37,jade,4)+
      (k?hot(1,0,119,69,72,51):r(4,j=>leafBlade(117,48+12*j,.92,j%2?62:-62))))+
      b(42,21,150,v?74:94,'#aeeaff32',12,river,2)+r(a+h,j=>drop([j%2?174:57,36+16*Math.floor(j/2)],river,.61))+
      toggle(0,v,b(44,93,149,8,v?slate:'#a06939')+footer(115,v?'土面已隔开':'土面也被罩住',128))+
      lift(2,n,1,6,216,117,79)+readout(['叶片 '+h,'土面 '+a,'合计 '+(a+h)]),
      '示意总量 '+(a+h)+' 份。'+(v?'土面已经隔开。':'其中土面蒸发贡献 2 份，不能都归给叶片。'),
      '水蒸气在较冷袋壁上凝结成水珠。土面隔开、无叶对照等资料有助于区分来源。'];
  });
  drawLab('science.r835.067','同一天能记风也记雨吗','点左图的小旗和水滴，分别开关本日的风、雨记录。对照另外两张天气卡。',[
    C('周一有风',['无','有'],1),C('周一有雨',['无','有'],1)],(v,k)=>{
    return [chartBG()+r(3,j=>{
      const x=74+j*106,W=j?j===2:v,H=j?j===1:k;
      const f=l(x-19,54,x-19,98,slate,2)+polygon([[x-19,54],[x+4,64],[x-19,74]],W?orange:smoke),
        g=drop([x+20,77],H?blue:smoke,1.4);
      return b(x-46,28,92,102,paper,5,smoke)+barLabel(x,'周'+'一二三'[j],78,deep,42)+
        (j?f+g:toggle(0,v,f+d(x-13,71,19,'transparent'))+toggle(1,k,g+d(x+18,77,19,'transparent')))+
        dyn(x,118,(W?'风':'')+(H?'雨':W?'':'未记风雨'),79);
    }),'有风的是'+(v?'周一、':'')+'周三。有雨的是'+(k?'周一、':'')+'周二。','两种现象可以同时出现。灰色表示那一栏没有相应记号，风和雨需要分开核对。'];
  });
  add('science.r882.046','把预报和两夜星图对齐','金框是计算预报。拖动观测窗到目标区，点两晚的标签，对照背景星和蓝点。位置为教学假设。',[R('观测窗位置',1,5,2,'区'),C('观测记录',['第一晚','第二晚'])],(n,k)=>{
    const x=30+60*n,u=223+32*k,v=88-k*20;
    return [b(6,6,348,144,night,11)+
      r(2,j=>tap(1,j,at(15+88*j,14,b(0,0,83,27,j===k?gold:paper,6)+txt(41,19,j?'第二晚':'第一晚',77))))+
      txt(270,33,'预报 · 第 4 区',118,gold)+
      r(77,j=>d(37+j*79%285,52+j*41%60,j%7?.9:2,'#eaf5fe'))+
      r(5,j=>tap(0,j+1,b(30+j*60,47,60,74,'transparent',0,'#51708e',.8)+txt(60+j*60,139,j+1,35,j===n-1?gold:paper)))+
      b(210,47,60,74,'none',3,gold,2,'4 3')+
      drag(0,b(x,47,60,74,'#a1faf321',5,mint,3)+l(x+29,47,x+29,54,mint,2)+l(x+29,114,x+29,121,mint,2),60)+
      (n===4?d(u,v,10,'#6dfaff4f')+d(u,v,5,'#54e7ed',paper,1.5):'')+
      rail(0,n,1,5,174,60,240),
      (k?'第二晚':'第一晚')+' · 第 '+n+' 区。'+(n===4?(k?'蓝点偏右上。':'蓝点偏左下。'):'尚未对准预报的位置。'),
      n===4?'两晚蓝点相对背景星的位置有变化。计算给出查找范围，确认天体身份仍需更多观测。':'观测窗没有对准预报区。其他区域的记录无法直接检验这次预报。'];
  });
  add('science.r882.007','同一方向上的三个标志','点选要找的箱子，再拖动小朋友从旗子向东走。起点是第 0 格，距离要数走过的间隔。',[R('向东走',0,6,3,'格'),C('终点标志',['花朵','星星','圆点'])],(n,k)=>{
    const names=['花朵','星星','圆点'],cx=j=>36+48*j;
    return [b(4,5,352,148,sky,9)+b(4,78,352,75,mint,4)+arrow([114,22],[247,22])+txt(266,27,'东',31)+
      l(13,35,13,86,ink,2)+p('M14 35L40 43L14 51Z',orange)+
      r(7,j=>tap(0,j,b(cx(j)-22,81,44,44,j===n?gold:paper,4)+txt(cx(j),143,j,30)))+
      r(3,j=>tap(1,j,at(cx(2+2*j),103,b(-20,-19,40,38,warm,4,k===j?jade:ochre,k===j?3:1)+
        [r(6,t=>at(0,0,d(0,8,5,coral),1,60*t))+d(0,0,5,gold),p('M0 -15L4 -5L15 -5L7 3L9 14L0 8L-9 14L-7 3L-15 -5L-4 -5Z',ochre),d(0,0,9,blue)][j])))+
      drag(0,person(cx(n),79,teal,1)+d(cx(n),58,22,'transparent'),48)+tabs(1,k,names),
      '从旗子向东走了 '+n+' 格，目标是'+names[k]+'。',n===2+2*k?'方向和距离都对上了。':'目标在第 '+(2+2*k)+' 格。只说向东不能确定终点。'];
  });
  return labs;
})();
