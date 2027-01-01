// Interactive chemistry diagrams. Only the labels and coordinate scales
// called out by each model carry quantitative information.
const chemistry884Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('chemistry884');
  const add=(id,title,question,controls,view,check='查看依据')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'chemistry-884-'+id,question,controls,check,(values,show)=>{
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
      const box=root.querySelector('.chemistry884'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
  const drop=(P,c=blue,s=1)=>at(...P,p('M0-12Q-13 4 0 8Q13 4 0-12Z',c)+d(-2,1,1.5,paper),s);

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
  const xdrag=(x,y,size,body='',i=0)=>(body?drag(i,body,size):'')+sliderPoint([x,y],size,i);
  const vdrag=(x,y,size,body='',i=0)=>(body?drag(i,body,size,true):'')+sliderPoint([x,y],size,i,true);
  const ball=(x,y,h,c=orange)=>d(x,y,h,c,ink,1.2)+d(x-.35*h,y-.42*h,h*.25,'#ffffffb5');
  const specks=(n,x,y,w,h,c='#ffffffa8')=>r(n,j=>d(x+(j*17.8%w),y+(j*j*8.37%h),.8+(j%3)*.3,c));

  const badge=(x,y,s,c=deep,w=85)=>b(x-w/2,y-11,w,22,c,5)+txt(x,y+4,s,w-3,paper,12.5);
  const proofBox=(x,y,index,names,v,w=116)=>names.map((s,i)=>tap(index,i,tile(x-w/2,y+28*i,w,26,s,i===v?gold:paper,ink,13))).join('');
  const siteTag=(x,y,u,c=jade)=>d(x,y,10,c,paper,1.3)+txt(x,y+4,u,18,paper,12);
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
  const axis=(x,y,count,unit,c=slate)=>l(x,y,x+unit*count,y,c,1.4)+r(count+1,j=>l(x+unit*j,y-3,x+unit*j,y+(j%5?4:7),c,1));
  const stamp=(x,y,state)=>d(x,y,10,state===null?slate:state?jade:rose,paper,1.3)+at(x,y,
    state===null?txt(0,5,'?',13,paper,14):stroked(state?'M-5 0L-1 4L6-5':'M-4-4L4 4M4-4L-4 4',paper,2.2));
  const vessel=(x,y,w,h,f,c=pool,rim=slate)=>b(x,y,w,h,'#ffffff99',2)+b(x,y+h*(1-f),w,f*h,c,2)+
    l(x,y+h*(1-f),x+w,y+h*(1-f),blue,1.4)+wire([[x,y],[x,y+h],[x+w,y+h],[x+w,y]],rim,2.2);
  const graduate=(x,y,w,h,f,c=pool,n=10)=>vessel(x,y,w,h,f,c)+r(n+1,j=>l(x,y+h*j/n,x+(j%5?7:13),y+h*j/n,slate,1.2))+b(x-6,y+h,w+12,5,blueSteel,2);

  const hatch=(x,y,w,h,c=ice)=>b(x,y,w,h,c,2,slate,1.2)+l(x+1,y+1,x+w-1,y+h-1,ink,1)+l(x+w-1,y+1,x+1,y+h-1,ink,1);
  const column=(x,level,top,height,wide=38)=>{
    const part=clamp(top+height-level,0,height);
    return b(x-wide/2,top,wide,height,warm,3,slate,1.4)+
      b(x-wide/2+1,top+height-part,wide-2,part,sea,1)+r(4,j=>l(x-wide/2+3,top+height*j/4,x+wide/2-3,top+height*j/4,paper,1))+
      l(x-35,level,x+35,level,blue,1.7,'3 3');
  };
  // One vertical drag handle, also used by the original classroom test.
  const cases=['示意柱','记录一','记录二'];
  add('physics.infer-where-immersion-ends-from-a-buoyancy-rise-and-plateau','拖着柱体走过浮力曲线的拐点','底面初触液面为零。拖动柱体，或点曲线上的位置。青色为没入部分。记录一、二用原题数据，每格 1 cm。',[
    R('下移',0,8,3,' 格'),C('资料',cases)],(v,k)=>{
    const g=[4,6,3][k],unit=[1,.2,.4][k],a=[12,8,11][k],h=g*a,y=68+v*a-h,
      F=q=>fmt(Math.min(q,g)*unit),P=j=>[174+18*j,119-63*F(j)/F(8)],G=k===1?4:null;
    return [frame(9,9,342,180)+b(16,17,133,163,ice)+vessel(25,54,114,122,108/122)+
      column(75,68,y,h)+l(75,19,75,y,slate,1.6)+axis(174,119,8,18)+l(174,45,174,119)+r(3,j=>dyn(174+72*j,140,4*j,28))+dyn(158,60,F(g),27)+
      wire([P(0),P(g),P(8)],teal,3)+r(9,j=>tap(0,j,d(...P(j),j===v?6:3,j===v?orange:jade)+d(...P(j),10,'transparent')))+
      l(P(v)[0],P(v)[1],P(v)[0],120,brass,1,'3 3')+tag(244,31,'浮力 '+F(v)+' N',148)+
      drag(0,b(50,y,52,h,'transparent')+l(96,y+h/2,110,y+h/2,slate)+gripAt([110,y+h/2]),a,true)+tabs(1,k,cases,164,189,249),
      '下移 '+v+' 格，浮力 '+F(v)+' N。'+(G?'静悬示数 '+fmt(G-F(v))+' N。':'')+(v<g?'仍在增加排液体积。':v===g?'刚好完全浸没，曲线由此变平。':'全浸后继续下移，浮力不变。'),
      '等截面模型每格增加 '+unit+' N，平台为 '+F(g)+' N，故第 '+g+' 格刚好浸没。'+(k===2?'3 cm 为由两段数据推得的位置。':'')+'液体密度均匀，物体未碰底。'];
  });
  const meterSpring=(x,top,force,max,c=teal)=>{
    const h=force*34/max;
    return b(x-14,top,28,54,paper,5,slate)+b(x-7,top+7,5,h,c,2)+
      lined([x+2,top+7],[0,3.4],[8,0],11,blueSteel)+l(x-9,top+7+h,x+11,top+7+h,rose,2.5);
  };
  const weigh=(id,heavy)=>{
    drawLab(id,heavy?'仍会下沉的重物，也受浮力吗':'隔着液面，测力计少了多少','上下拖动柱体。测力计按静悬平衡关系读数，不接触杯壁和杯底。忽略空气浮力，模型取等截面柱。',[
      R('没入体积',0,100,100,'%',10),C('记录',heavy?['水中','油中']:['4.8 N 物块','7.4 N 物块'])],(v,k)=>{
      const g=heavy?7:k?7.4:4.8,full=heavy?k?2.4:3:k?2.3:1.5,f=fmt(full*v/100),t=fmt(g-f),y=55+.36*v;
      return [bench(217,ice)+vessel(43,79,168,55,43/55,k&&heavy?ochreLight:pool)+
        l(125,25,125,y,ink,1.6)+meterSpring(75,21,g,8,brass)+meterSpring(175,21,t,8)+
        wire([[75,75],[75,80],[175,80],[175,75]],smoke,1,'3 3')+
        column(125,91,y,36,30)+vdrag(125,y+18,.36)+
        readout(['重 '+g+' N','拉 '+t+' N','浮力 '+f+' N',v===100?'完全浸没':v?'部分没入':'刚接触'],291,96,[brass,deep,jade,slate]),
        '左表为空气中记录，右表为液中记录。'+g+' − '+t+' = '+f+' N。'+(heavy?'重力仍较大，松开后会下沉。':'若触底，下方还可能有支持力，不能把差值全算作浮力。'),
        heavy?'本例相同物块完全浸没，水中拉力比油中小 0.6 N，浮力相应大 0.6 N。':'静止时重力等于拉力加浮力。读数摆动、接触底面或绳已松弛时，不能直接套用该测量关系。'];
    });
  };
  weigh('physics.infer-buoyant-force-from-two-spring-scale-readings',false);
  weigh('physics.suke8-lower-suspension',true);
  drawLab('physics.separate-depth-and-liquid-for-weight-reading','只改深度，还是换了液体','点选要对照的两图，拖动右侧调节位置。三图取同一刚性小球，完全浸没。为算浮力，补设球重 3 N。',[
    C('对照',['甲乙','甲丙','乙丙']),R('乙再下移',0,3,1,' 格')],(v,k)=>{
    const skip=[2,1,0][v];
    return [r(3,j=>{
      const x=72+108*j,y=j===1?79+k*6:67,c=j===2?pool:glass;
      return b(x-51,17,101,122,skip===j?ice:sun,6)+
        tap(0,(v+1)%3,dyn(x,35,charName(j)+(j===2?' 盐水':' 清水'),82)+
        vessel(x-38,41,76,70,.9,c)+l(x,38,x,y,slate)+ball(x,y,10,skip===j?grey:orange)+
        footer(x,j===2?'拉 1.5 N':'拉 1.8 N',87,skip===j?slate:jade))+
        (j===1?vdrag(x+23,y,6,'',1):'');
    }),'乙额外下移 '+k+' 格。'+['甲乙只改浸没位置，浮力都为 1.2 N。','甲丙同位置换液体，拉力少 0.3 N，浮力增加 0.3 N。','乙丙的深度和液体都不同，无法单独判断哪一项的作用。'][v],
    '比较同一液体中的深浅要保持排开体积相同。若比较液体种类，宜也对齐浸没位置。'];
  });
  drawLab('physics.suke8-lower-displaced','排开的是水下几层','拖动等截面柱体。每层 1 cm，截面积 8 cm²，柱高 5 cm。右边把排开的体积画成同样大小的层。',[
    R('底面深度',0,8,5,' cm')],v=>{
    const h=Math.min(v,5),y=26+8*v;
    return [bench(217,ice)+vessel(28,52,109,85,71/85)+column(82,66,y,40)+vdrag(82,y+20,8)+
      r(5,j=>b(163,115-j*17,49,15,j<h?teal:paper,1,slate))+
      readout([v+' cm 深','浸 '+h+' 层',8*h+' cm³',v>5?'体积不再增':'每层 8 cm³']),
      '底面在水下 '+v+' cm，实际浸入 '+h+' cm。排液体积为 8 × '+h+' = '+8*h+' cm³。',
      '刚性物体完全浸入均匀液体后，继续下移但未碰底，排液体积与所受浮力均不变。'];
  });
  drawLab('physics.distinguish-buoyancy-chapter-and-examples','谁给冰山向上的力','点冰山或木块查看受力，再点选要追踪的力。物体处于漂浮平衡，箭头仅表示两力等大、方向相反。',[
    C('对象',['海中冰山','水面木块']),C('标出',['浮力','重力','合看'])],(v,k)=>{
    return [bench(217,sky)+b(17,65,217,74,pool)+swell(26,69,12)+
      toggle(0,v,v?hatch(75,43,98,53,warm):polygon([[54,65],[102,54],[125,38],[160,58],[182,68],[151,124],[84,120]],paper,blueSteel))+
      l(38,65,207,65,blue,1.5,'4 4')+r(2,j=>shade(k===2||k===j?1:.17,arrow([j?136:114,80],[j?136:114,j?122:38],j?brass:jade)))+
      readout([v?'木块':'冰山',k===1?'地球的引力':v?'水向上托':'海水向上托',k===2?'二力平衡':k?'重力':'浮力']),
      (v?'木块':'冰山')+'是受力物体。'+(k===1?'向下的重力来自地球。':(v?'水':'海水')+'对浸入物体有向上的浮力。')+(k===2?'漂浮静止时两力平衡。':''),
      '先到浮力一章找浸在液体中的物体和液体之间的相互作用。示意图不按密度比例绘制。'];
  });
  const contactPlate=(x,y,w,h,n,force)=>{
    return b(x-67,y-34,134,70,smoke,4,slate)+r(n,j=>{
      const X=x+(n===1?0:j%2?35:-35),Y=y+(n===1?0:j<2?14:-14);
      return b(X-w/2,Y-h/2,w,h,teal,2,slate)+d(X,Y,3,paper);
    })+arrow([x,y-41-force],[x,y-36],brass);
  };
  drawLab('physics.calculate-pressure-using-normal-force-and-actual-contact-area','四个脚底和整块底板，面积取谁','拖动图上的宽度标记改变单脚接触面积。青色为实际接触面，灰底不受压。总压力固定为 48 N。',[
    R('单脚面积',10,100,20,' cm²',10),C('压力来源',['展品 48 N','月面车 30 kg'])],(v,k)=>{
    const A=4*v/10000;
    return [bench(217,ice)+contactPlate(125,88,v*.45,22,4,18)+xdrag(160+v*.225,74,.225)+
      (k?r(4,j=>l(41,60+j*16,50,60+j*16,slate,4)):b(37,58,13,62,slate,3))+
      readout(['4 × '+v+' cm²',fmt(A,4)+' m²','48 N',fmt(48/A)+' Pa']),
      (k?'月面模型 30 kg × 1.6 N/kg = 48 N。':'四脚合计压力 48 N。')+'实际总面积 '+fmt(A,4)+' m²，平均压强 '+fmt(48/A)+' Pa。',
      '用总压力除以全部真实接触面积。每脚 20 cm² 时共 0.008 m²，压强 6000 Pa。总面积 0.04 m² 时为 1200 Pa。'];
  });
  drawLab('physics.choose-a-pressure-control-when-both-force-and-area-change','支脚加宽后能抵消增重吗','拖动履带端点，点选压力倍率。青色长度代表面积，向下箭头表示压力。虚线为原来的宽度。',[
    R('面积倍率',.25,3,2,' 倍',.25),C('压力倍率',['0.5 倍','1 倍','1.5 倍'],2)],(v,k)=>{
    const f=(k+1)/2,z=f/v;
    return [bench(217,ice)+r(2,j=>{
      const y=78+32*j;
      return b(44,y-9,57*v,18,teal,2)+r(Math.floor(10*v),i=>l(45+i*5.7,y-8,45+i*5.7,y+8,dark,1.5));
    })+arrow([100,59-23*f],[100,59],brass)+l(101,61,101,128,rose,1.7,'3 3')+xdrag(44+v*57,94,57)+
      readout(['力 × '+f,'面积 × '+v,'压强 × '+fmt(z,3),z===1?'不变':(z>1?'增':'减')+fmt(abs(z-1)*100)+'%']),
      '压强倍率 '+f+' ÷ '+v+' ≈ '+fmt(z,3)+'，'+(z===1?'没有改变。':z>1?'压力增长占优势或接触面积缩小。':'单位面积上平均分到的力更小。'),
      '原题压力变 1.5 倍、面积变 2 倍，压强为原来 75%。若压力不变而面积变 3 倍，压强变为三分之一。'];
  });
  drawLab('physics.suke8-lower-pad','两块垫子都折算到 1 m²','点选软垫。每格 0.01 m²，比较总压力与压强。切换为相同压力，只考察面积。',[
    C('对照',['甲','乙']),C('载荷',['原记录','都为 20 N'])],(v,k)=>{
    const a=[.12,.25],f=k?[20,20]:[24,35],p=f.map((n,i)=>n/a[i]);
    return [twin(v,(x,j)=>dyn(x,36,charName(j)+' · '+f[j]+' N',118)+
      r(j?25:12,i=>b(x-56+i%(j?5:4)*12,47+Math.floor(i/(j?5:4))*12,11,11,j?blueSteel:teal,2))+
      b(x+26,47,20,61,smoke,2)+b(x+26,108-.3*p[j],20,.3*p[j],brass,1)+footer(x,fmt(p[j])+' Pa')),
      '选中 '+f[v]+' N ÷ '+a[v]+' m² ≈ '+fmt(p[v])+' Pa。两垫压强相差约 '+fmt(abs(p[0]-p[1]))+' Pa。',
      '1 Pa = 1 N/m²。相同压力下，接触面积越小，平均压强越大。'];
  });
  drawLab('physics.suke8-lower-pascal','长度化成米，面积还要再乘一次','拖动长方形底面的一条边。固定另一边 20 cm，切换已知压力和已知压强两种求法。',[
    R('可变边长',5,25,10,' cm'),C('已知量',['压力 12 N','压强 800 Pa'])],(v,k)=>{
    const a=20*v/1e4,p=k?800:12/a,F=k?800*a:12;
    return [bench(217,ice)+b(50,38,6*v,76,teal,1)+r(4,j=>l(50,38+j*19,50+6*v,38+j*19,paper,1.1))+
      r(Math.floor(v/5),j=>l(50+j*30,38,50+j*30,114,paper,1))+xdrag(50+6*v,76,6)+
      dyn(127,131,v+' × 20 cm',165)+(k?r(5,j=>d(54+j*6*v/5,53,2,gold)):d(50+3*v,76,5,gold))+
      readout([v*20+' cm²',fmt(a,4)+' m²',fmt(F)+' N',fmt(p)+' Pa']),
      '接触面积 '+v*20+' cm² = '+fmt(a,4)+' m²。'+(k?'压力 800 × '+fmt(a,4)+' = '+fmt(F)+' N。':'平均压强 12 ÷ '+fmt(a,4)+' ≈ '+fmt(p)+' Pa。'),
      '1 cm² = 0.0001 m²。边长 20 cm 的正方形，面积为 0.04 m²。'];
  });
  const loadShip=(id,big)=>{
    const cap=big?12:5,tare=big?3:2,s=big?'t':'kg';
    drawLab(id,big?'货物增加时，两力怎样改变':'排水量里包含空船吗','拖动货舱的标记。船体按等截面简化，g 取 10 N/kg。水面固定，切换液体观察平衡吃水。',[
      R('货物',0,cap-tare,big?3:2,' '+s),C('水域',['1000 kg/m³','1025 kg/m³']),C('查看',['受力','排水量'],big?0:1)],(v,k,z)=>{
      const m=tare+v,dens=k?1025:1000,amt=m*(big?1000:1)/dens,h=42*m/cap*1000/dens,Y=83+h,x=54+138*v/(cap-tare);
      return [bench(217,sky)+b(17,83,217,56,pool)+swell(24,102,13)+
        b(47,Y-51,151,51,warm,3,slate,1.6)+b(49,83,147,h-1,teal,2)+
        r(v,j=>hatch(56+15.2*j,Y-48,14,14,ochreLight))+dyn(125,33,'满载排水 '+cap+' '+s,187)+
        l(27,83,225,83,blue,1.3,'3 3')+xdrag(x,Y-29,138/(cap-tare))+
        (z?l(207,83,207,Y,rose,3)+l(201,Y,214,Y,rose,2):arrow([91,81],[91,81+38*m/cap],brass)+arrow([158,81],[158,81-38*m/cap],jade))+
        readout(['空船 '+tare+' '+s,'总 '+m+' '+s,'余 '+(cap-m)+' '+s,z?fmt(amt*(big?1:1e3),3)+(big?' m³':' L'):m*10+(big?' kN':' N')]),
        '漂浮时排液质量 '+m+' '+s+'，体积约 '+fmt(amt*(big?1:1e3),3)+(big?' m³':' L')+'。'+(z?'排水量包含船体与载荷。':'浮力与总重力大小均为 '+m*10+(big?' kN。':' N。')),
        '满载排水量减去空船和已有载荷才是剩余载货量。保持质量不变，液体密度越大，排开的体积越小。'];
    });
  };
  loadShip('physics.floating-load',true);
  loadShip('physics.r835.024',false);
  const nucleon=(x,y,R,q=1)=>d(x,y,R,q?rose:blueSteel,ink)+glint(x-R*.35,y-R*.43,R*.21,paper);
  drawLab('physics.r843.003','从原子整体逐层放大','点图中间切到更小结构。各层独立放大，右侧按直径比十万比一另算同一比例下的长度，不给夸克指定直径。',[
    C('层次',['原子','原子核','核子']),R('图中核直径',1,10,1,' mm')],(v,k)=>{
    const O=[125,77];
    return [bench()+tap(0,(v+1)%3,d(...O,54,slate,moon,1.3)+
      (v===0?specks(166,88,42,74,69,moon)+d(...O,5,gold)+dyn(125,120,'核外区域',103,paper):
       v===1?r(6,j=>nucleon(...polar(O,28,j*60),14,j%2))+nucleon(...O,14):
       d(...O,45,rose)+r(3,j=>{const P=polar(O,25,120*j-30);return d(...P,12,gold)+dyn(P[0],P[1]+5,j===2?'d':'u',18);}))+
       d(...O,55,'transparent'))+
       tag(291,35,['示意原子','质子与中子','质子示例'][v],93)+dyn(291,71,'核 '+k+' mm',91)+
       l(257,95,327,95,grey,3)+xdrag(257+(k-1)*70/9,95,70/9,'',1)+footer(291,k*100+' m',90),
      ['原子核在原子中央，占很小区域。','图中红为质子，蓝为中子。二者统称核子。','质子含两个上夸克和一个下夸克作为价夸克。这里只示意层次。'][v]+'若核直径画作 '+k+' mm，同尺度下原子直径约 '+100*k+' m。',
      '原子、原子核、夸克依次进入更小尺度。题设 1 mm × 100000 = 100000 mm = 100 m。'];
  });
  drawLab('physics.r835.004','一节反向，电势台阶怎么变','点任意一个理想电源图符切换它的方向。从左向右读每一步的升降，距起始虚线的高度表示电压大小。仅作纸面比较。',[
    C('第一节',['正向一','反向一']),C('第二节',['正向二','反向二']),C('第三节',['正向三','反向三']),C('每节',['1.5 V','2 V'])],(a,q,h,k)=>{
    const n=k?2:1.5,s=[a,q,h].map(x=>x?-n:n),V=sum(s);
    return [bench(217,ice)+l(26,79,227,79,grey,1,'3 3')+s.map((u,j)=>{
      const x=36+62*j,y=79-8*sum(s.slice(0,j)),next=y-u*8;
      return toggle(j,+(u<0),wire([[x,y],[x+24,y],[x+24,next],[x+62,next]],u<0?rose:jade,3)+
        b(x-1,23,58,112,'transparent')+siteTag(x+24,(y+next)/2,u>0?'+':'−',u>0?teal:rose));
    }).join('')+readout([...s.map(z=>(z>0?'+':'')+z+' V'),'差 '+abs(V)+' V']),
      '从起点算，电势依次变化 '+s.join('、')+' V，合计 '+V+' V。两端电压大小为 '+abs(V)+' V。',
      '各节同向才直接相加。题中三个 2 V 台阶两升一降，净升 2 V。'];
  });
  drawLab('physics.r835.027','等热量，海陆温差怎么来','拖动砂的温度变化，切换吸热与放热。两份质量相同，初温 25 ℃，按题设水的比热容为砂的五倍。',[
    R('砂的温变大小',0,20,15,' ℃'),C('热量方向',['吸热','放热'])],(v,k)=>{
    const s=k?-1:1;
    return [halves(sky,sun)+r(2,j=>{
      const x=j?263:97,q=(j?v:v/5)*s,y=81-1.85*q;
      return dyn(x,35,(j?'干砂':'水')+' · '+fmt(25+q)+' ℃',140)+
        b(x-59,80,78,39,j?ochreLight:pool,5)+(j?specks(91,x-58,80,76,38,brass):swell(x-52,88,4))+
        l(x+42,44,x+42,119,smoke,10)+l(x+42,81,x+42,y,s>0?rose:blue,7)+l(x+27,81,x+57,81,slate,1.5)+
        (j?vdrag(x+42,y,-1.85*s):d(x+42,y,5,slate))+
        dyn(x-19,65,abs(q)+' ℃',76);
    }),'等质量、同样'+(k?'放热':'吸热')+'，砂变化 '+v+' ℃，水只变化 '+fmt(v/5)+' ℃。'+(v?k?'放热后水温较高。':'吸热后砂温较高。':'两者仍是初温。'),
      '在此模型中，温变大小与比热容成反比。水温变化较小，有助于缓和附近的气温变化。'];
  });
  const primaries=['#ed5045','#53c870','#4a8bee'];
  drawLab('physics.r835.019','红和绿叠在一起为什么有两种结果','点击两块滤片切换颜色。先比较两束色光照在同一屏区，再比较同一束白光依次通过两片。理想三色光等强示意。',[
    C('第一片',['红一','绿一','蓝一']),C('第二片',['红二','绿二','蓝二'],1),C('方式',['分束叠光','滤片串放'])],(a,h,k)=>{
    const none=k&&a!==h,name=none?'无透射光':a===h?'红绿蓝'[a]:['黄','品红','青'][a+h-1],u=none?dark:a===h?primaries[a]:[gold,'#f774e6',moon][a+h-1];
    const filter=(x,y,z,i)=>tap(i,(z+1)%3,b(x-9,y-21,18,42,primaries[z],4,paper,1.2)+b(x-17,y-22,34,44,'transparent'));
    return [bench()+ (k?l(30,78,59,78,paper,8)+l(59,78,129,78,primaries[a],8)+
      (none?'':l(129,78,206,78,u,8))+filter(59,78,a,0)+filter(129,78,h,1):
      r(2,j=>{const y=45+66*j,z=j?h:a;return l(30,y,78,y,paper,8)+seg([78,y],[206,78],primaries[z],7)+filter(78,y,z,j);}))+
      b(193,40,28,76,slate,4)+d(207,78,13,u,paper)+readout([k?'逐片筛选':'独立照明',name]),
      '第一片透'+'红绿蓝'[a]+'，第二片透'+'红绿蓝'[h]+'。'+(k?'串放只留下两片都能通过的成分。':'两束光独立到达屏幕并叠加。')+'屏区显示'+name+'。',
      '红、绿两束等强色光可合成黄色。理想红片和绿片依次筛选同一束白光，透过范围没有交集。'];
  });
  drawLab('physics.r835.012','经过平衡点时力矩和转动分开看','沿圆周拖动线圈截面。零度在正上方，顺时针为正。橙色箭头表示相对力矩，紫色弧线表示已有运动。',[
    R('相对平衡点',-90,90,0,'°',5),C('已有运动',['静止','正向转动'],1),C('过点处理',['不换','换向'],1)],(v,k,z)=>{
    const O=[125,78],P=t=>polar(O,43,t-90),Q=P(v),J=P(v+180),M=sin(v)*(z&&v>0?1:-1);
    return [bench(217,ice)+b(26,41,24,74,rose)+b(200,41,24,74,blue)+dyn(38,83,'N',18,paper)+dyn(212,83,'S',18,paper)+
      r(3,j=>arrow([53,54+24*j],[195,54+24*j],smoke))+d(...O,43,'none',grey,1.3)+
      l(125,26,125,129,slate,1,'3 3')+seg(Q,J,brass,5)+ball(...J,7,z&&v>0?orange:slate)+d(...O,5,ink)+
      (z?arcPath(O,12,7,173,orange,3)+arcPath(O,12,187,353,slate,3):d(...O,12,'none',slate,3))+
      (k?arcPath(O,51,177,276,indigo,3)+arrow(polar(O,51,262),polar(O,51,276),indigo):'')+
      dragPath(v,P,-90,90,36)+tag(291,32,v+'°',89)+dyn(291,63,'相对力矩',90)+
      l(251,83,331,83,grey,1)+(v?arrow([291,83],[291+M*39,83],orange):d(291,83,4,brass))+
      footer(291,v===0?'零力矩':M>0?'向正向':'向反向',89),
      '位置 '+v+'°，'+(v===0?k?'此刻力矩虽为零，已有运动可因惯性继续。':'恰好静止，单线圈理想模型不能自行启动。':
        '磁场力的转动作用指向'+(M>0?'正向。':'反向。'))+(z?'设定过点换向。':'设定不换向。'),
      '此半周模型中，通过零度后改变电流方向可维持正向转动作用。不换向时力矩反向，并不意味着运动立即反向。'];
  });
  const echoLab=(id,metal)=>{
    const unit=metal?' cm':' m',speed=metal?5000:1500,m=metal?.25:.75,u=metal?' μs':' ms';
    drawLab(id,metal?'提前返回的回波来自哪里':'两次回声差能换成多大深度差','拖动反射面或回波峰。按竖直原路往返、同一介质声速 '+speed+' m/s 计算。图中一格 5'+u+'。',[
      R(metal?'内部回波':'甲地回波',4,metal?36:40,metal?20:24,u,metal?1:2),...(!metal?[R('乙地回波',4,40,16,u,2)]:[]),C('图层',['传播路径','回波图'])],(...args)=>{
      const [a]=args,h=metal?40:args[1],k=args[metal?1:2],z=abs(h-a)*m,P=n=>46+n*4.1,Y=n=>46+n*2.07;
      const g=k?r(2,j=>{
        const t=j?h:a,x=P(t),y=68+48*j;
        return axis(46,y,8,20.5,paper)+dyn(30,y-11,metal?j?'底':'内':charName(j),18,paper)+
          wire([[x-11,y],[x-7,y+3],[x,y-26],[x+6,y+4],[x+9,y]],j?rayOrange:moon,2.4)+
          (metal&&j?'':xdrag(x,y-27,4.1,'',j));
      }):b(29,44,190,87,metal?blueSteel:'#1e668a',2)+r(2,j=>{
        const t=j?h:a,x=79+91*j,y=Y(t),c=j?rayOrange:moon;
        return b(x-22,27,44,16,slate,2,paper)+l(x-14,39,x+14,39,c,2)+
          r(2,i=>{const X=x-7+i*14;return (t>7?arrow([X,i?y:45],[X,i?45:y],c):l(X,45,X,y,c,2));})+
          (metal?l(j?29:x-37,y,j?219:x+37,y,gold,3):b(x-43,y,86,133-y,brass,1))+
          (metal&&j?'':vdrag(x+18,y,2.07,'',j));
      })+r(9,j=>l(29,Y(j*5),38,Y(j*5),paper,1));
      return [bench()+g+readout([a+u+' · '+m*a+unit,h+u+' · '+m*h+unit,'差 '+z+unit,metal?'内部较浅':a===h?'同深':a<h?'甲较浅':'乙较浅']),
        a+u+' 对应单程 '+a*m+unit+'，'+h+u+' 对应 '+h*m+unit+'。相差 '+z+unit+'。'+
          (metal?'提前反射说明可能有内部界面，不能据此认定缺陷种类。':'同高测点中，较晚返回对应较深处。'),
        metal?'板底回波若在第 8 格，则第 3 格比第 5 格更近。两条路径按不同横向位置错开画出。':
          '深度差 = 声速 × 往返时差 ÷ 2。相差 12 ms 即 0.012 s，水底相差 9 m。'];
    });
  };
  echoLab('physics.r835.021',false);
  echoLab('physics.r841.001',true);
  drawLab('physics.r835.020','声源振幅与接收距离分开改','拖动右侧听者远近，调节左边源振幅。理想开阔场景中相对接收振幅按距离的倒数变化，不等于主观响度。无声观察。',[
    R('距离',1,6,4,' m'),R('源振幅',1,5,3,' 格')],(v,k)=>{
    const x=65+25*v;
    return [bench(217,ice)+b(40,43,17,61,brass,7)+l(59,41,59,105,slate,3)+
      wire(trace(45,i=>[59-4*k*sin(i*180/44),42+i*1.4]),orange,2)+
      r(6,j=>shade(1-j*.12,arcPath([65,75],21+j*22,-18,18,teal,.6+k*.6)))+
      person(x,110,deep,.92)+axis(65,120,6,25)+xdrag(x,68,25)+xdrag(59-4*k,75,-4,'',1)+
      tag(291,36,'距离 '+v+' m',93)+tag(291,67,'振幅 '+k,93)+gauge(252,89,82,11,k/(5*v),teal)+footer(291,'相对 '+fmt(k/v),90),
      '距离 '+v+' m，源振幅 '+k+' 格，简化相对接收振幅约 '+fmt(k/v)+'。源不变时，越远通常越弱。',
      '若同时增大振幅和距离，不能只凭振幅判断谁听起来更响。还要保持阻挡、环境等一致。'];
  });
  drawLab('physics.r843.001','同一时刻，气温相差多少','分别拖动两地温度计，切换记录时刻。背景仅表示城区与郊野，比较的是同条件下的空气温度。',[
    R('城区',14,36,29,' ℃'),R('郊野',14,36,26,' ℃'),C('时刻',['同时','相差四小时'])],(v,k,g)=>{
    return [halves(sky,g?night:mint)+r(2,j=>{
      const x=j?263:97,n=j?k:v,y=112-(n-14)*3;
      return dyn(x,35,j?g?'郊野 22:00':'郊野 18:00':'城区 18:00',136,j&&g?paper:ink)+
        (j?r(3,i=>tree(x-56+22*i,107,.65)):r(3,i=>b(x-69+i*23,56+8*(i%2),21,51-8*(i%2),blueSteel,2)+r(4,m=>b(x-64+i*23,70+8*m,9,4,warm))))+
        b(x+28,43,12,70,paper,5,slate)+l(x+34,y,x+34,112,rose,5)+vdrag(x+34,y,-3,'',j)+
        footer(x-15,n+' ℃',85);
    }),'城区 '+v+' ℃，郊野 '+k+' ℃。'+(g?'时刻不同，缺郊野 18:00 的同期记录。':'同期城区减郊野为 '+(v-k)+' ℃，'+(v>k?'城区较高。':v<k?'城区较低。':'两地相同。')),
      '先核对时刻与观测条件。如果城区为 29 ℃、郊野为 26 ℃，这一时刻的差为 3 ℃。单次温差不能代表全年。'];
  });
  drawLab('physics.scalars-speed','把停留画进全程路程图','拖动第一段终点、平台右端或全程终点，分别改前段、停留、后段用时。图按分段匀速示意，横轴单位秒。',[
    R('第一段',10,60,30,' s',5),R('第二段',10,60,30,' s',5),R('停留',0,40,0,' s',5),C('路程',['60 m + 90 m','各 120 m'])],(u,v,w,k)=>{
    const a=k?120:60,h=k?120:90,t=u+v+w,X=z=>36+1.14*z,y=116-a*80/(a+h),z=fmt((a+h)/t);
    return [bench(217,ice)+axis(36,116,16,11.4)+l(36,116,36,27)+
      wire([[36,116],[X(u),y],[X(u+w),y],[X(t),36]],teal,3)+l(X(u),y,X(u+w),y,brass,4)+
      xdrag(X(u),y+11,1.14)+xdrag(X(t),36,1.14,'',1)+xdrag(X(u+w),y-11,1.14,'',2)+
      dyn(128,134,'每格 10 s',158)+readout(['总 '+(a+h)+' m','停 '+w+' s','共 '+t+' s',z+' m/s']),
      '先行 '+a+' m 用 '+u+' s，停 '+w+' s，再行 '+h+' m 用 '+v+' s。总路程除以总时间，约 '+z+' m/s。',
      '60 m 和 90 m 各用 30 s、不停留时为 2.5 m/s。加入平台段后，停留时间也计入全程，不能一概把两段速率平均。'];
  });
  // Fractions refer to equivalent volumes at the same T and P.
  // The hundred-grid is an accounting grid, not a microscopic picture.
  const tri=['氮气','氧气','其余'],gasColors=[teal,orange,indigo];
  const hundred=(x,y,pitch,n,k=-1,first=78,last=99)=>{
    return r(n,j=>{
      const s=j<n*first/100?0:j<n*last/100?1:2;
      return b(x+j%10*pitch,y+Math.floor(j/10)*pitch,pitch-1,pitch-1,k===-1||k===s?gasColors[s]:smoke,1.4);
    });
  };
  drawLab('chemistry.beijing-nine-upper-composition-history','消耗一部分，能认出全部吗','点资料的三层证据。每格是同一份样品的百分之一体积，用灰格保留尚未鉴定的成分。',[
    C('档案',['初始','现象停止','独立鉴定'])],v=>{
    return [bench(217,ice)+tap(0,(v+1)%3,r(100,i=>b(33+11*(i%10),24+11*Math.floor(i/10),9.6,9.6,
      !v?smoke:i>78?orange:v===1?smoke:i<78?teal:indigo,1.7)))+
      r(3,j=>tap(0,j,tag(187,40+j*36,['起始','部分','鉴定'][j],66,v===j?jade:slate)))+
      readout([['尚未分类','一部分参与','多个组分'][v],['100 格','21 格','78 + 21 + 1'][v]]),
      ['整份气样还没有区分成分，不能从外观断定只含一种物质。','现象随某部分耗尽而停止，不足以给剩余部分逐一命名。','同份气样检出氮气、氧气等，说明它含不同物质。'][v],
      '把停止现象和直接鉴定分开。此处用现代干燥空气近似数示意份额，不把数值当成史料原读数。'];
  });
  const airGrid=(id,small)=>{
    const L=small?100:200,H=small?1000:800,T=small?800:600,unit=small?'m³':'mL';
    drawLab(id,small?'氧气占总体积的多少':'氮气、氧气和剩下的 1%','拖动总量，点组分高亮对应格。每格占总体积 1%，按干燥空气的近似体积分数估计，各部分按同温同压折算。',[
      R('总体积',L,H,T,' '+unit,100),C('高亮',tri,1)],(v,k)=>{
      const a=[78,21,1],t=a[k];
      return [b(17,17,326,122,ice)+hundred(27,24,11,100,k)+
        r(3,j=>tap(1,j,tag(238,35+29*j,tri[j]+' '+a[j]+'% · '+fmt(v*a[j]/100)+' '+unit,181,k===j?gasColors[j]===orange?brass:gasColors[j]:slate)))+
        gauge(158,116,164,10,v/H)+xdrag(158+164*v/H,121,164/H),
        tri[k]+'体积约 '+v+' × '+t+'% = '+fmt(v*t/100)+' '+unit+'。每格约 '+fmt(v/100)+' '+unit+'。',
        small?'氧气体积除以空气总体积得到体积分数。100 mL 中约 21 mL，与 800 m³ 中约 168 m³ 比例相同。':
        '总体积的 78% 若对应 390 mL，先除以 0.78 得 500 mL，其余 1% 为 5 mL。湿空气的分母还要计入水蒸气。'];
    });
  };
  airGrid('chemistry.compute-a-dry-air-component-volume-with-the-correct-mixture-denominator',false);
  airGrid('chemistry.hujiao-nine-upper-folio-37',true);
  drawLab('chemistry.hujiao-nine-upper-folio-39','把新证据填进剩下的一格','拖动放大框内的紫色进度。在氮、氧合计 99% 的简表中，每一小格代表总体积的 0.1%。',[
    R('新组分份额',0,1,.9,'%',.1)],v=>{
    const z=Math.round(v*10);
    return [b(17,17,326,122,ice)+hundred(27,24,11,100)+l(137,128,164,91,indigo,1.5)+
      dyn(244,38,'剩余 1% · 放大十份',169)+r(10,j=>b(164+j*16,52,14,39,j<z?indigo:smoke,2))+
      xdrag(164+16*z,71,160)+tag(245,119,'未解释 '+fmt(1-v)+'%',167),
      '新增解释 '+v+'%，余下 1% − '+v+'% = '+fmt(1-v)+'%。'+(v?'已有额外成分的证据，“只有氮和氧”需修正。':'图中的空缺本身不能确定物质名称。'),
      '按题给氩气约 0.9% 计算，余项约 0.1%。近似份额不代表以此精度鉴定了全部成分。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-40','五百升中，谁占最后一格','点两份气样或移动总量标记。左图按干空气近似比例，右图是单一氮气的对照。',[
    C('样品',['干空气','只含氮气']),R('总量',100,800,500,' L',100)],(v,k)=>{
    return [twin(v,(x,j)=>hundred(x-50,22,10,100,-1,j?100:78,j?100:99)+dyn(x,135,j?'一种成分':'多种成分',119))+
      l(180,33,180,120,grey,2)+vdrag(180,120-(k-100)*87/700,-87/700,'',1),
      k+' L '+(v?'纯氮只含一种物质，非氮成分为 0 L。':'干空气含多种成分，属混合物。除氮、氧外合计约 '+k/100+' L。'),
      '100% − 78% − 21% = 1%。500 L 空气中其余成分约合 5 L。不同物质的种类不随样本总量改变。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-42','把一个百分格拆成两个','点选 100 格或 200 格。切换先扣掉的成分，看灰色以外还剩多少格。',[
    C('总格数',['100 格','200 格']),C('扣除',['只扣氮','氮和氧'])],(v,k)=>{
    const n=1+v;
    return [bench(217,ice)+toggle(0,v,r(n,j=>hundred((n===1?72:24)+103*j,27,10,100,k?2:-1))+
      (k?'':r(n,j=>r(78,i=>b((n===1?72:24)+103*j+10*(i%10),27+10*Math.floor(i/10),9,9,smoke,1.4)))))+
      readout([100*n+' 格','扣 '+(k?99:78)*n,'留 '+(k?1:22)*n+' 格']),
      '以 '+100*n+' 格表示全部。氮 '+78*n+' 格，氧 '+21*n+' 格，'+(k?'其余 '+n+' 格。':'非氮共 '+22*n+' 格。'),
      '改变总格数时各部分也按相同比例改变。非氮中仍含氧，扣除氮和氧后才是其余成分。'];
  });
  drawLab('chemistry.interpret-crust-element-mass-shares-at-the-reported-scale','地壳平均组成能代表一块岩石吗','拖动总质量，再点选平均模型或单一样品。分条按质量计，氧 48.60%，硅 26.30%。',[
    R('质量数值',50,300,100,'',10),C('取样',['按平均值建模（kg）','单块岩石（g）'])],(v,k)=>{
    const u=k?' g':' kg';
    return [bench(217,ice)+dyn(122,39,'氧 + 硅 · 74.90%',193)+
      (k?polygon([[45,81],[70,49],[137,56],[173,95],[48,95]],rock,slate)+stamp(121,78,null):
        b(33,55,184,33,grey)+b(33,55,184*.486,33,teal,1)+b(33+184*.486,55,184*.263,33,orange,1))+
      l(33,116,217,116,slate,2)+xdrag(33+(v-50)*184/250,116,184/250)+readout([v+u,k?'样品未知':'按平均值','氧 '+fmt(.486*v),'合 '+fmt(.749*v)]),
      '若按平均组成，'+v+u+' 中氧约 '+fmt(.486*v)+u+'，氧和硅约 '+fmt(.749*v)+u+'。'+(k?'这只是假设值，单个样品仍须查实。':'这份模型按平均值设定。'),
      '这是地壳平均质量分数，不能把 200 g × 48.6% 算出的 97.2 g 当成指定岩石的实测氧质量。'];
  });
  drawLab('chemistry.infer-oxygen-share-from-selective-gas-removal-and-check-systematic-bias','前后体积差代表哪一份','拖动剩余气体边界，切换体积记录。按同温同压、其余气体无流失的纸上模型。',[
    R('末读数相对记录',-10,10,0,' mL'),C('记录',['250 → 198','400 → 316','100 → 79','100 → 81']),C('选择性移除',['全部','只移除一部分'])],(v,k,h)=>{
    const [a,q]=[[250,198],[400,316],[100,79],[100,81]][k],z=q+v,n=a-z,w=183*z/a;
    return [bench(217,ice)+dyn(125,36,'原量 '+a+' mL',157)+
      b(34,47,183,27,blueSteel,2)+b(34,85,183,27,smoke,2)+b(34,85,w,27,blueSteel,2)+
      (h?r(6,j=>d(44+j*17,97,3,orange)):'')+xdrag(34+w,97,183/a)+dyn(123,131,h?'剩余中仍有目标气体':'只余其他气体',199)+
      readout(['余 '+z+' mL','减 '+n+' mL',fmt(n*100/a)+'%',h?'低估':'可据差值']),
      '减少 '+a+' − '+z+' = '+n+' mL，占原样 '+fmt(n*100/a)+'%。'+(h?'如果只移出一部分，这个值会低估目标份额。':'符合模型假设时才可视作目标组分所占份额。'),
      '分母取初始体积。末态若更热且压强相同，余气体积会偏大，差值相应偏小。'];
  });
  const subscript=n=>n===1?'':String(n).split('').map(v=>'₀₁₂₃₄₅₆₇₈₉'[+v]).join('');
  const atomColor=s=>({O:rose,H:blue,C:slate,N:indigo,Ca:brass,Al:teal,Cl:jade,S:ochre}[s]||deep);
  const token=(x,y,s,c=atomColor(s),h=11)=>d(x,y,h,c,paper,1.1)+txt(x,y+3.8,s,2*h-1,paper,12);
  const waterMolecule=(x,y,s=1)=>at(x,y,token(0,0,'O')+token(-13,10,'H',blue,8)+token(13,10,'H',blue,8),s);
  const tokenRow=(x,y,a,unit=24)=>a.map((s,j)=>token(x+j*unit,y,s)).join('');
  drawLab('chemistry.explain-water-composition-from-product-identities-and-conditions-of-volume-inference','气体身份和两栏数值分别检查','拖动记录柱，切换鉴定资料。课堂数据假定纯水分解、两边同温同压，只读取纸面结果。',[
    R('氧气理论体积',5,25,12,' mL'),R('氢气漏记',0,100,0,'%',5),C('鉴定记录',['未附','已附'],1),C('展示',['体积','元素来源'])],(v,k,u,h)=>{
    const a=fmt(2*v*(1-k/100)),ratio=fmt(a/v);
    const bar=(x,n,i)=>b(x-22,45,44,81,smoke,2)+b(x-22,126-n*1.6,44,n*1.6,i?rose:blue,2)+
      r(6,j=>l(x+16,126-j*16,x+25,126-j*16,slate,1.2))+
      (!i?l(x-25,126-v*3.2,x+25,126-v*3.2,brass,1.5,'3 3'):'')+
      dyn(x,35,u?i?'O₂':'H₂':i?'乙栏':'甲栏',70)+(i?vdrag(x,126-1.6*n,-1.6):vdrag(x,126-1.6*n,3.2*v/100,'',1));
    return [bench(217,ice)+(h?r(2,j=>waterMolecule(61+j*58,51))+
      arrow([89,77],[89,101],slate)+(u?tokenRow(39,117,['H','H','H','H'],21)+tokenRow(165,117,['O','O'],21):stamp(89,118,null)):
      bar(75,a,0)+bar(172,v,1)+stamp(123,36,u||null))+
      readout([u?'身份已附':'身份待查',a+' mL',v+' mL',ratio+' ∶ 1']),
      '记录体积 '+a+' mL 和 '+v+' mL，比为 '+ratio+' ∶ 1。'+(u?'已确认产物为氢气和氧气。':'缺鉴定记录，不能据两列数值确定名称。')+(k?'漏记使比例偏小。':'这是体积比。'),
      '理想体积比约为 2∶1，不能当质量比。元素归属依据鉴定资料，水并非氢气和氧气的混合物。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-60','有元素清单，就能读体积比吗','点图切换产物鉴定层级。只有最后一张题设附了定量记录。',[
    C('资料层级',['仅有气泡','确认身份','体积记录'])],v=>{
    return [halves(ice,mint)+r(2,j=>{
      const x=97+166*j,c=j?rose:blue,s=j?'O':'H';
      return tap(0,(v+1)%3,dyn(x,36,v?(j?'氧气':'氢气'):'未鉴定',134)+
        (v===0?r(4,i=>d(x+24*sin(i*91),54+13*i,5+i,glass,blueSteel)):
         v===1?tokenRow(x-11,73,[s,s],22):gauge(x-56,65,112,23,j?.5:1,c))+
        footer(x,['有气泡',s+' 元素',j?'12 mL':'24 mL'][v],115));
    }),['仅见气泡，尚不能确定气体身份。','纯水是唯一分解物。检测到氢气和氧气，说明水含氢、氧元素。图标只代表种类。','另给定同温同压记录，24 mL ∶ 12 mL = 2∶1。'][v],
      '鉴定与定量是两步。只知道元素种类，不足以读出两栏体积比。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-75','图例和评审分数怎样一起改','点图补符号说明，拖动第二次总分。两轮都按同一份 20 分量表。分数和图例是独立档案。',[
    R('第二次得分',10,20,17),C('说明',['缺图例','补图例'])],(v,k)=>{
    return [bench(217,ice)+toggle(1,k,r(2,j=>r(3,i=>d(50+29*i,48+30*j,10,j?blue:rose,slate)))+
      (k?token(156,48,'O')+token(156,78,'H'):stamp(156,48,null)+stamp(156,78,null)))+
      gauge(34,108,181,13,v/20,teal)+l(151.65,101,151.65,130,brass,2)+xdrag(34+181*v/20,115,181/20)+
      readout(['满 20','原 13','现 '+v,'变化 '+(v-13)]),
      (k?'已补红蓝两种元素符号。':'符号含义不明，应先补图例。')+'同量表分差 '+v+' − 13 = '+(v-13)+' 分。',
      '复盘既要记录可检验的改动，又要按同一量表比较得分。13 到 17 提高 4 分，不能只凭总分确定哪一项起作用。'];
  });
  const ionicFormula=(id,poly)=>{
    const sets=poly?[['Mg',2,'OH',1],['Al',3,'SO₄',2],['Na',1,'SO₄',2],['Ca',2,'OH',1]]:
      [['Mg',2,'O',2],['Al',3,'O',2],['Ca',2,'Cl',1]],ions=sets.map(([x,a,y,h])=>x+['','⁺','²⁺','³⁺'][a]+' 和 '+y+['','⁻','²⁻'][h]);
    drawLab(id,poly?'把原子团整个装进括号':'正负电荷抵消后，还能再约吗','点离子组合，拖动两行末端标记。每格代表一个离子，检查电荷总数和最简个数比。',[
      C('组合',ions),R('正离子数',1,6,poly?1:2,' 个'),R('负离子数',1,6,2,' 个')],(v,n,m)=>{
      const [x,a,y,h]=sets[v],z=n*a-m*h,gcd=(i,j)=>j?gcd(j,i%j):i,div=gcd(a,h),u=h/div,w=a/div,
        form=x+subscript(u)+(poly&&w>1?'('+y+')':y)+subscript(w);
      return [bench(217,ice)+r(2,j=>{
        const L=j?m:n,Y=j?98:51;
        return r(6,i=>i<L?token(45+31*i,Y,j?y:x,j?deep:jade,14):d(45+31*i,Y,13,'none',smoke,1.4))+
          xdrag(45+(L-1)*31,j?124:26,31,'',j+1);
      })+readout(['正 '+n*a,'负 '+m*h,z?'净 '+z:n>u?'尚可约分':'最简且中性',z?'继续调数':form]),
        x+' 贡献 +'+a*n+'，'+y+' 贡献 −'+h*m+'，代数和 '+z+'。'+(z?'还未抵消。':n>u?'数量比还能化简，规范式为 '+form+'。':'最简数量比 '+u+' ∶ '+w+'，写作 '+form+'。'),
        poly?'阴离子作为一个整体计数，多于一个时通常用括号把整个原子团括起来。':'取正负电价绝对值的最小公倍数，各自相除得到两个离子的最简个数。'];
    });
  };
  ionicFormula('chemistry.r835.005',false);
  ionicFormula('chemistry.r835.006',true);
  drawLab('chemistry.r835.011','先追碳和氢，再算氧的差额','拖动样品总质量，点选是否给出完整元素质量记录。只核对题设纯净物完全反应的纸面数据。',[
    R('样品',3,6,4.6,' g',.2),C('资料',['只有产物','另有质量记录'],1)],(v,k)=>{
    const O=fmt(v-3);
    return [bench(217,ice)+tokenRow(48,50,['O','C','O'])+waterMolecule(159,46)+
      toggle(1,k,k?b(36,85,72,25,slate,1)+b(108,85,18,25,blue,1)+b(126,85,O*30,25,rose,1):b(36,85,v*30,25,grey,1)+stamp(89,96,null))+
      axis(36,118,6,30)+xdrag(36+v*30,97,30)+readout([v+' g',k?'C 2.4 g':'含碳',k?'H 0.6 g':'含氢',k?'O '+O+' g':'氧未定']),
      '样品总量 '+v+' g。'+(k?'按完整记录，氧的质量为 '+v+' − 2.4 − 0.6 = '+O+' g。':'二氧化碳和水中的氧也可能来自氧气，不能只看产物判断样品是否含氧。'),
      '只有样品和氧气参与，只生成二氧化碳和水时，样品必含碳、氢。完整定量记录才可核算剩余质量。'];
  });
  drawLab('chemistry.r835.008','电子从哪来，又到哪去','拖动右侧原子数，点选左侧模型。每个小金点代表一个电子的计数，横线对应能匹配的一对记录。',[
    R('接收原子数',1,5,2),C('给出记录',['2 个铝各失 3','单原子失 2'])],(v,k)=>{
    const a=k?2:6,h=2*v;
    return [bench(217,ice)+r(2,j=>r(j?h:a,i=>d(j?162:88,32+10*i,4,gold,brass,1.2)))+
      r(Math.min(a,h),j=>l(95,32+10*j,155,32+10*j,teal,1.4))+
      toggle(1,k,r(k?1:2,j=>token(53,39+30*j,k?'X':'Al',jade,13)))+r(v,j=>token(196,37+j*20,'O',rose,10))+
      vdrag(177,22+20*v,20)+readout(['给 '+a+' 个','收 '+h+' 个',a===h?'正好匹配':'相差 '+abs(a-h)]),
      '每个氧原子得 2 个，共需 '+h+' 个。左侧给出 '+a+' 个，'+(a===h?'电子数守恒。':'还未配平电子数。')+(k?'中性原子失 2 个电子，成 +2 价阳离子。':'两铝共给 6 个电子，需三个氧原子接收。'),
      '先看给出和接受的电子总数。这个模型只追踪电子，原子的质子数没有改变。'];
  });
  drawLab('chemistry.r835.009','配平式中的 X 怎么拆开','点选方程式，逐层扣掉已知部分，再按系数分组。圆片代表原子计数，略去反应条件。',[
    C('配平式',['CaCO₃ → CaO + X','N₂ + 3H₂ → 2X']),C('核查',['原子总数','扣已知','分给 X'])],(v,k)=>{
    const a=v?['N','H','H','H']:['C','O','O'];
    return [bench(217,ice)+dyn(125,37,v?'N₂ + 3H₂ → 2X':'CaCO₃ → CaO + X',197)+
      tap(1,(k+1)%3,k===2?r(v+1,i=>b(59,45+i*44,132,42,mint,6,teal)+tokenRow(87,66+i*44,a)):
        tokenRow(40,71,v?['N','N','H','H','H','H','H','H']:['Ca','O','C','O','O'])+
          (k&&!v?l(29,71,75,71,orange,4):k?l(35,97,209,97,teal,3):''))+
      readout(v?['N 2 · H 6','分给 2X',k===2?'X = NH₃':'每份几个']:['扣 Ca 和 O','余 C 1 · O 2',k===2?'X = CO₂':'核对余项']),
      ['先统计左侧各元素的原子总数。','扣除右侧已知部分。','按 X 的系数均分。'][k]+(v?'2X 共含 2 个氮和 6 个氢，每份是 NH₃。':'扣掉 CaO 后，余 1 个碳和 2 个氧，X 是 CO₂。'),
      '原子数按元素分别守恒。系数在分组时用，不能直接抄成化学式里的下标。'];
  });
  drawLab('chemistry.r835.026','箭头能把三种金属排成一列吗','点击图中记录边，切换链式或共同参照资料。箭头只表示题给置换记录所支持的强弱方向。',[
    C('资料',['锌铁铜','共同参照']),C('第一条',['保留','缺页'])],(v,k)=>{
    const P=v?[[66,43],[182,43],[124,114]]:[[50,77],[125,77],[202,77]],names=v?['甲','乙','丙']:['Zn','Fe','Cu'];
    const edge=(a,h)=>arrow(mix(P[a],P[h],.27),mix(P[a],P[h],.73),brass);
    return [bench(217,ice)+toggle(1,k,k?seg(P[0],P[v?2:1],grey,2,'4 4'):edge(0,v?2:1))+edge(1,2)+
      r(3,j=>tap(0,1-v,token(...P[j],names[j],j===1?teal:deep,18)))+
      readout([k?'缺第一条':'两条在列',v||k?'次序不全':'Zn → Fe → Cu']),
      k?'当前只保留 '+names[1]+' 指向 '+names[2]+' 的记录。':v?'甲、乙均强于丙，甲乙之间没有可推导的单向路径。':'锌强于铁，铁强于铜，故锌强于铜。',
      '有同向相连的比较链才可间接排序。共同强于同一参照，不足以区分两者。'];
  });
  const massChart=(v,m,z)=>b(34,43,183,24,smoke,3)+b(34,43,183*v/z,24,pool,3)+
    b(34,43,m*183/z,24,teal,3)+axis(34,73,10,18.3)+gauge(34,111,183,15,m/v,teal);
  drawLab('chemistry.calculate-dilution-with-conserved-solute-mass-and-a-changing-total','总量变，哪段质量没变','拖动总量条右端，确认左侧 12 g 溶质没有损失。下方绿色条表示在整份溶液中的占比。只改虚拟质量账。',[
    R('增加水的质量',0,150,40,' g',10),C('原总质量',['80 g','100 g','50 g'])],(v,k)=>{
    const a=[80,100,50][k],n=a+v,f=fmt(1200/n);
    return [bench(217,ice)+massChart(n,12,250)+l(34+a*183/250,38,34+a*183/250,79,rose,1.6,'3 3')+
      xdrag(34+n*183/250,54,183/250)+dyn(125,104,'12 g ÷ '+n+' g',175)+
      readout(['原 '+1200/a+'%','增加 '+v+' g','共 '+n+' g','现 '+f+'%']),
      '原总量 '+a+' g，溶质始终为 12 g。新总量 '+n+' g，质量分数约 '+f+'%。',
      '同一份溶质，质量分数越小，对应的总质量越大。80 g 的 15% 与 120 g 的 10% 都含 12 g 溶质。'];
  });
  drawLab('chemistry.concentration-fraction','分母取水，还是整份溶液','拖动两段质量边界，点选分母。绿色为溶质，蓝色为水。假定均已溶解，条长按纸上质量计。',[
    R('溶质',1,10,9,' g'),R('总量',40,120,90,' g',5),C('分母',['溶液','溶剂'])],(m,v,k)=>{
    const n=k?v-m:v;
    return [bench(217,ice)+massChart(v,m,120)+xdrag(34+1.525*m,55,1.525)+xdrag(34+1.525*v,55,1.525,'',1)+
      l(34+(k?m:0)*1.525,91,34+v*1.525,91,k?rose:jade,4)+readout(['溶质 '+m+' g','水 '+(v-m)+' g','分母 '+n+' g',fmt(100*m/n)+'%']),
      m+' ÷ '+n+' × 100% ≈ '+fmt(100*m/n)+'%。'+(k?'此处除以溶剂质量，不是溶质质量分数。':'分母含溶质与水。'),
      '9 g 与 81 g 水合计 90 g，溶质占 10%。保持盐质量不变而增加水量，质量分数降低。'];
  });
  drawLab('chemistry.beijing9-lower-invisible','看不见颗粒，还剩多少糖','拖动水的质量，保持总质量 90 g。点杯子切换混合前后，金点每点代表 1 g 的糖，不代表单个分子。',[
    R('水',80,89,85,' g'),C('图层',['混合前','均匀后'],1)],(v,k)=>{
    const n=90-v;
    return [bench(217,ice)+vessel(45,41,157,84,k?.89:v/100)+toggle(1,k,r(n,j=>
      ball(k?60+(j*53%130):69+11*j,k?66+(j*17%53):118,5,gold)))+
      dyn(125,35,'合计 90 g',145)+vdrag(207,120-(v-80)*7,-7)+readout(['水 '+v+' g','糖 '+n+' g',k?'已分散':'聚在底部']),
      '无损失时，糖的质量为 90 − '+v+' = '+n+' g。'+(k?'分散后仍计入总质量。':'切换画面查看同样数量的标记。'),
      '看不见固体颗粒不表示溶质消失。总质量 90 g、水 85 g，对应糖 5 g。体积未按密度换算。'];
  });
  drawLab('chemistry.distinguish-dissolved-ions-from-retained-molecules','分样后，正负离子能只留一类吗','点选溶质模型，再点杯子分样。正负标记表示分散的离子，连在一起的双色球表示题设完整分子。水分子略去。',[
    C('粒子',['正负离子','双色分子']),C('取样',['整杯','一半'])],(v,k)=>{
    return [halves(sky,ice)+r(2,j=>{
      const x=97+j*166,n=k?4:j?0:8;
      return toggle(1,k,vessel(x-63,26,126,104,n/9)+r(n,i=>{
        const X=x-29+i%2*58,Y=119-20*Math.floor(i/2);
        return v?ball(X-6,Y,7,orange)+ball(X+6,Y,7,teal):token(X-13,Y,'+',rose,9)+token(X+12,Y-4,'−',blue,9);
      })+dyn(x,43,v?n+' 个分子':n+' 正 · '+n+' 负',126));
    }),(k?'两杯各有':'原杯有')+(v?k?' 4 个完整分子标记。':' 8 个完整分子标记。':k?' 4 个正和 4 个负离子标记。':' 8 个正和 8 个负离子标记。'),
      '等分均匀溶液时两类离子都应在各份中。按给定图例识别结构与电荷标记，不能只从颜色判断。'];
  });
  drawLab('chemistry.distinguish-saturation-and-amount-after-splitting','等分后，饱和状态也减半吗','拖动分样质量，原样为 80 g 均一糖水。温度与组成比例不变，图中按质量分条。',[
    R('甲份',10,70,20,' g',10),C('原样',['已饱和','未饱和'])],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>{
      const x=97+166*j,n=j?80-v:v;
      return dyn(x,34,charName(j)+' · '+n+' g',115)+vessel(x-45,45,90,77,n/80)+
        r(n/10,i=>d(x,117-9.6*i,k?2.2:4,brass))+
        (j?toggle(1,k,stamp(x+60,82,k?null:true)):vdrag(x+43,122-.9625*n,-.9625));
    }),'甲 '+v+' g，乙 '+(80-v)+' g。乙含糖量约为甲的 '+fmt((80-v)/v)+' 倍。两份质量分数相同，且都'+(k?'未饱和。':'保持饱和。'),
      '分出一份时溶质、溶剂同倍数减少。20 g 与 60 g 两份中糖质量之比为 1∶3。饱和与否取决于同温下的组成。'];
  });
  const labelsLab=(id,mode)=>{
    const cases=mode===1?['水和 L','水、A、B']:['盐酸词条','加上溶剂栏'];
    const headers=['溶质','溶剂','整份'];
    drawLab(id,['HCl 写在哪一栏','互溶液体谁是介质','词条中的物质名称'][mode],'点三栏高亮相应组成。图为名称分类，不表示微粒种类、比例或配制。',[
      C('范围',headers,mode===2?2:0),C('档案',cases)],(v,k)=>{
      const a=mode===1?k?'A 与 B':'液体 L':'HCl',h=mode===1?'水溶液':'盐酸';
      return [bench(217,ice)+tap(0,v===2?0:2,b(34,32,183,95,v===2?sun:paper,6,v===2?brass:smoke,2)+dyn(125,53,h,148)+(k?l(46,116,202,116,teal,2.4):''))+
        tap(0,0,tile(42,67,79,42,a,v!==1?mint:ice))+
        tap(0,1,tile(130,67,79,42,mode!==1&&!k?'查定义':'水',v!==0?sky:ice))+
        proofBox(291,34,0,headers,v,88),
        headers[v]+'栏。'+[mode===1?'按水介质的约定，'+a+'是已溶组分。':'HCl 是氯化氢的化学式，表头限定为溶质。','题设水溶液以水作溶剂。',h+'含水和'+a+'，属于混合物。'][v]+(mode===1&&k?'两种已溶物均应列出。':''),
        mode===1?'溶质可以不止一个。液体互溶也应按题给介质约定命名。':'氯化氢、水和盐酸分别对应溶质、溶剂和整份水溶液。资料表中的单个式子不能代表整份样品是纯净物。'];
    });
  };
  labelsLab('chemistry.acid-name-formula-columns',0);
  labelsLab('chemistry.assign-solvent-labels-to-two-miscible-liquids-using-the-specified-water-convention',1);
  labelsLab('chemistry.beijing9-lower-solution-name',2);
  drawLab('chemistry.filter-solid','沙粒和溶解的盐去了哪里','拖动分离过程标记。按普通滤纸能截留图中沙粒、溶液能通过的理想模型。小蓝点表示已溶成分。',[
    R('过程',0,100,60,'%',10),C('样品',['沙与水','粗沙与盐水'],1)],(v,k)=>{
    const g=v/100;
    return [bench(217,ice)+b(40,79-49*(1-g),172,49*(1-g),pool,1)+
      b(40,133-45*g,172,45*g,pool,1)+r(18,i=>b(38+10*i,79,8,5,slate,1))+
      r(7,i=>ball(56+23*i,44+i%3*9+(28-i%3*9)*g,6,rock))+
      (k?r(16,i=>d(47+i*10,g>=(i+.5)/16?133-g*(42-i%4*8):77-(1-g)*(42-i%4*8),2.4,blue)):'')+
      vdrag(217,38+86*g,.86)+readout(['过程 '+v+'%','沙被截留',k?'盐随液相':'无盐记录']),
      v+'% 的过程示意。'+(k?'已经溶解的盐随溶液通过，不能被普通滤纸单独截留。':'沙粒最终留在滤纸上方，穿过的是滤液。'),
      '按粒子是否能通过来追踪。滤渣中为较大不溶物，水和已溶组分主要进入滤液。示意不表示真实粒径或速率。'];
  });
  const capacity=(id,title,data,proof)=>{
    drawLab(id,title,'每行用同一质量单位。点 A 或 B，再沿蓝条拖动所报份额。红线为限度，橙段须核查。均为固定条件下的独立纸面比较。',[
      C('关注',['A','B']),C('资料',data.map(z=>z[0])),R('相对原记录',-2,2,0,' 份')],(v,k,u)=>{
      const [name,a,m,w]=data[k],z=a.map((x,j)=>x+(v===j?u:0)),n=z[v],h=m[v],g=Math.max(...m,...a)+2,p=177/g;
      return [bench(217,ice)+r(2,j=>{
        const y=47+j*55,x=39+z[j]*p;
        return tap(0,j,b(27,y-22,196,51,j===v?sun:paper,4)+dyn(126,y-6,'AB'[j]+' 记录 '+z[j]+' · 上限 '+m[j],174)+
          b(39,y,177,11,smoke,1)+b(39,y,p*Math.min(z[j],m[j]),11,teal,1)+b(39+m[j]*p,y,Math.max(0,z[j]-m[j])*p,11,orange,1)+
          l(39+m[j]*p,y-3,39+m[j]*p,y+16,rose,2))+(j===v?xdrag(x,y+10,p,'',2):'');
      })+readout([name,'AB'[v]+' 核对',n>h?'多 '+fmt(n-h):n<h?'余 '+fmt(h-n):'正好限度']),
        'AB'[v]+' 的记录为 '+n+' 份，上限 '+h+' 份。'+(n>h?'多出的 '+fmt(n-h)+' 份不能全算在平衡液相中。':n<h?'尚在限度内。':'达到给定上限。')+w,proof];
    });
  };
  capacity('chemistry.distinguish-original-abundance-from-solubility-in-a-two-source-comparison','原样含量与溶解能力分别比较',[
    ['原样表',[8,2],[5,6],'A 的原样份额较大，但限度比 B 小。'],['换条件示例',[8,2],[10,3],'条件改变时限度也可能变。']],
    '若只有原样的质量分数，先换成同一基准的实际质量，再与同条件的容量相比较。');
  capacity('chemistry.read-component-share-and-solubility-together-before-predicting-a-crystal-label','同样 50 份水，限度怎么折算',[
    ['原记录',[12,20],[10,25],'这里给出当前上限。'],['50 份水',[10,10],[8,12.5],'每 100 份水的限度 16 和 25 都要减半。']],
    '上限必须与当前水量匹配。若原有量超出平衡溶解容量，才需进一步查析出或其他去向。');
  capacity('chemistry.use-a-stated-property-gap-to-check-which-stream-can-hold-a-target','分支账上的份额留得住吗',[
    ['液支一',[6,8],[5,9],'检查是否把超额部分也算作留在液支。'],['条件 R',[8,5],[10,2],'需要给超额部分另查去向。']],
    '分别将 A、B 各自的液支记录与对应容量比较。两项总和不能替代各项约束。');
  drawLab('chemistry.beijing9-lower-saturate','写明对谁饱和','点选溶质和条件档案，检查哪些信息能从一杯糖水的记录转给另一种溶质。示意不添加其他物质。',[
    C('想核对',['糖','食盐']),C('档案',['温度有记','未记温度'])],(v,k)=>{
    return [bench(217,ice)+vessel(35,35,113,89,.8)+r(12,i=>ball(48+i%4*26,63+21*Math.floor(i/4),6,gold))+
      toggle(1,k,stamp(191,41,k?null:true)+tag(191,78,k?'温度缺':'温度有记',77))+
      proofBox(291,25,0,['查糖','查盐'],v,91)+footer(291,v?'无盐的上限':k?'条件待补':'糖已饱和',94),
      (v?'当前只说明糖的情况，不能推断对食盐也饱和。':'记录说糖已饱和。')+(k?'再核验限度必须补当时温度。':'温度与溶质名称都要保留。'),
      '饱和要指明特定温度、溶剂和溶质。另一种溶质有自己的限度，需另查证据。'];
  });
  const compareSolution=(id,dilute)=>{
    drawLab(id,dilute?'继续加水，浓度与饱和怎样变化':'很稀的一杯也能饱和吗','点选两杯并调节乙。甲为 100 g 水，给定温度下上限 2 g。乙在每 100 g 水中上限 40 g。两种溶质分别计。',[
      C('对象',['甲','乙'],1),dilute?R('乙的水量',100,200,100,' g',10):R('乙已溶',1,40,10,' g')],(v,k)=>{
      const z=dilute?10:k,m=dilute?k:100,pct=fmt(100*z/(m+z));
      return [twin(v,(x,j)=>{
        const f=j?z/(m*.4):1,w=j?m:100;
        return dyn(x,35,(j?z:2)+' g / 水 '+w+' g',140)+vessel(x-55,43,71,62,w/220)+
          b(x+33,46,17,58,smoke)+b(x+33,104-58*f,17,f*58,teal)+
          footer(x,(j?pct:1.96)+'% · '+(f===1?'已饱和':'未饱和'),132);
      })+vdrag(dilute?279:304,dilute?105-62*m/220:104-58*z/40,dilute?-62/220:-58/40,'',1),
      (v?'乙溶质 '+z+' g，上限 '+fmt(.4*m)+' g，质量分数约 '+pct+'%。':'甲 2 g 达到自己的上限，质量分数约 1.96%。')+'乙'+(z===.4*m?'已饱和。':'未饱和。'),
      '是否饱和要与各自上限比较，浓稀要比较实际质量分数。温度不变，给未饱和的溶液加水，仍未饱和且变稀。'];
    });
  };
  compareSolution('chemistry.distinguish-saturation-from-a-comparison-of-concentration-across-different-solutes',true);
  compareSolution('chemistry.r835.024',false);
  const thermal=(id,title,sets,proof)=>{
    drawLab(id,title,'横拖时间标记，切换记录。只给前后两端的数据，虚线按直线插值示意。温度单位 ℃，色线各自从本组初温算起。',[
      R('观察进度',0,100,100,'%',10),C('记录',sets.map(z=>z[0]))],(v,k)=>{
      const [name,names,a,h]=sets[k],lo=Math.min(...a,...h)-1,hi=Math.max(...a,...h)+1,
        temp=(j,t)=>a[j]+(h[j]-a[j])*t/100,Y=n=>115-(n-lo)*72/(hi-lo),X=t=>60+t*1.42,
        diff=fmt((h[0]-a[0]-h[1]+a[1])*v/100),value=j=>fmt(temp(j,v));
      return [bench(217,ice)+r(4,j=>l(55,43+j*24,213,43+j*24,smoke,1))+
        dyn(36,47,hi,28)+dyn(36,119,lo,28)+r(2,j=>{
          const c=j?brass:teal;
          return l(60,Y(a[j]),202,Y(h[j]),c,2.4,'5 3')+d(60,Y(a[j]),4,c)+
            d(X(v),Y(value(j)),j?4:6,c,paper,1.2);
        })+l(X(v),36,X(v),130,grey,1)+xdrag(X(v),125,1.42)+
        readout([name,names[0]+' '+value(0)+'°',names[1]+' '+value(1)+'°','变化差 '+diff+'°'],291,96,[deep,jade,brass,slate]),
        v+'% 时，'+names.map((s,j)=>s+'从 '+a[j]+' 到 '+value(j)+' ℃，变化 '+fmt(value(j)-a[j])+' ℃').join('。')+'。前者温变减后者为 '+diff+' ℃。',proof];
    });
  };
  thermal('chemistry.beijing9-lower-energy','两边都降温 5 ℃，还能单独归因吗',[
    ['空白稳定',['样品','空白'],[24,24],[19,24]],['空白也降',['样品','空白'],[24,24],[19,19]]],
    '24 到 19 ℃ 为降温 5 ℃。同期空白也降 5 ℃ 时，不能仅据这组记录把降温归因于溶解。');
  thermal('chemistry.compare-perceived-temperature-change-with-chemical-energy-transfer-in-controlled-records','把反应记录和参照放在同一时段',[
    ['原记录',['样品','参照'],[20,20],[27,22]],['起温有差',['样品','参照'],[20,25],[27,27]]],
    '样品升温 7 ℃，参照升温 2 ℃，样品多升 5 ℃。判断能量转移还需核查受热对象、质量等条件，不能从温差直接读焦耳数。');
  thermal('chemistry.dissolution-temperature-baseline','末温更高就升温更多吗',[
    ['两杯记录',['甲杯','乙杯'],[18,28],[23,25]],['另一示例',['样品','参照'],[22,22],[17,22]]],
    '甲 18 到 23 ℃，升高 5 ℃。乙 28 到 25 ℃，降低 3 ℃。各用本杯的终温减去初温。');
  thermal('chemistry.interpret-dissolution-heating-or-cooling-using-an-unmixed-control','扣掉空白的温度漂移',[
    ['空白下降',['样品','空白'],[20,20],[16,19]],['空白不变',['样品','空白'],[20,20],[16,20]]],
    '同起点、同终点比较。样品降温 4 ℃，空白降 1 ℃ 时，多降 3 ℃。若不同步，应补同一时段的记录。');
  thermal('chemistry.separate-thermal-and-mass-fraction-evidence-in-solution-records','温度变了，封闭样品的总质量呢',[
    ['总质量不变',['样品','空白'],[22,22],[19,22]],['都降两度',['甲','乙'],[21,22],[19,20]]],
    '封闭无损失的样品可以降温而总质量不变。两杯降温相同也不足以证明质量分数相同，还需查溶质和溶液质量。');
  drawLab('chemistry.beijing-nine-upper-reaction-columns','热量箭头和新物质图例分两栏','点击资料图，选取有独立记录的证据。温度变化和物质鉴定需分别核实。',[
    C('已附资料',['热量','新固体','两者都有'])],v=>[
      halves(sun,ice)+tap(0,v===0?2:0,vessel(52,39,89,77,.65)+
      (v===1?stamp(96,76,null):r(4,i=>arrow(polar([96,79],23,45+i*90),polar([96,79],65,45+i*90),brass)))+footer(96,v===1?'能量待核':'向外放热',108))+
      tap(0,v===1?2:1,vessel(219,39,89,77,.65)+(v===0?stamp(264,76,null):r(11,i=>hatch(231+i%5*13,101-11*Math.floor(i/5),10,10,warm)))+
      footer(264,v===0?'物质待核':'检出新固体',109)),
      ['只有热量证据，还不能确定生成了哪种物质。','只认出新固体，缺少热量转移方向的记录。','新固体属于物质栏，向外放热属于能量栏。'][v],
      '温度变化不能单独鉴定生成物，不能把新物质记录代替热量测定。']);
  const patina=(x,y,n,w=100,h=37)=>r(n,i=>{
    const X=x+6+(i*17.7)%(w-12),Y=y+6+(i*i*7.1)%(h-12);
    return d(X,Y,3.5+i%2,brass)+d(X-1,Y+1,2.1,scarlet)+d(X+4,Y-2,1.5,clay);
  });
  const sampleIron=(x,y,n,coat=0)=>at(x,y,b(-57,0,114,37,blueSteel,5,slate)+l(-51,4,51,4,glass,2)+
    (coat?b(-57,0,coat===1?114:44,37,teal,3)+(coat===2?b(10,0,47,37,teal,3):''):'')+
    patina(coat===2?-13:-57,0,coat===1?0:n,coat===2?23:114));
  drawLab('chemistry.beijing9-lower-damage','从锈斑照片能算维修费吗','拖动取景框检查栏杆表面，再点选有无维修档案。照片只示斑迹，另附虚拟单据。',[
    R('栏杆段',1,4,3),C('记录',['仅照片','有单据'])],(v,k)=>{
    return [bench(217,sky)+r(4,j=>{
      const x=53+j*48;
      return b(x-12,33,24,91,slate,4)+patina(x-12,35,[0,3,9,1][j],24,81);
    })+b(33,43,185,8,blueSteel)+b(33,104,185,8,blueSteel)+
      b(36+48*(v-1),30,34,86,'none',2,gold,3)+xdrag(53+48*(v-1),121,48)+
      (k?readout(['两次维修','80 元','60 元','共 140 元']):stamp(291,61,null)+footer(291,'费用未知',92)),
      '第 '+v+' 段'+(v===1?'未画锈斑。':'有红褐色斑迹。')+(k?'另查全年两张单据，80 + 60 = 140 元。':'照片不能直接支持年度维修费或损失质量的估算。'),
      '把现象记录与费用、质量损失的测量分开。维修频次和各次费用应来自相应档案。'];
  });
  const rustRecord=(id,title,diag,start)=>{
    const list=diag===0?['仅表层','表层与环境','表层与时间']:diag===1?['只有环境','环境和时长','温度和时长']:['干燥有氧','有水无氧','有水有氧'];
    drawLab(id,title,'甲为同批潮湿、有氧、裸露样片，记录 5 格时间。点选乙档案，拖动时间标记。含时长变化的档案会另加 2 格。锈迹只作定性示意。',[
      C('乙环境',list,start),R('乙基础时长',1,10,5,' 格'),...(diag===3?[C('乙表层',['裸露','连续隔离','局部缺口'])]:[])],(v,t,c)=>{
      const z=diag===0?1:diag===3?c:0,N=diag===1?v===2?2:0:diag===0?v===1?0:2:v,
        q=t+(diag===0&&v===2||diag===1&&v>0?2:0),changes=[N===0?'水分':N===1?'氧气':'',z?'表层':'',q!==5?'时长':'',diag===1&&v===2?'温度':''].filter(Boolean);
      return [halves(ice,mint)+r(2,j=>{
        const x=97+j*166,wt=j?N!==0:true,air=j?N!==1:true,n=j?q:5;
        return dyn(x,36,charName(j)+' · '+(wt?'有水':'干燥')+(air?'有氧':'无氧'),128)+
          tap(0,(v+1)%3,sampleIron(x,52,wt&&air?n*2:0,j?z:0))+
          gauge(x-56,104,112,9,n/12,j?brass:teal)+
          (j?xdrag(x-56+n*112/12,108,112/12,'',1):'')+dyn(x,132,n+' 格'+(j&&diag===1&&v===2?' · 温度变':''),123);
      }),'乙'+(z===1?'有连续保护层':z===2?'有局部缺口':'为裸露样片')+'，记录 '+q+' 格。'+
        (changes.length===0?'条件未变，缺少对照差异。':changes.length===1?'只改了'+changes[0]+'，适合成对比较。':'同时改变'+changes.join('、')+'，有 '+changes.length+' 项差异，不能只归因于一项。'),
        ['检验表层时保持环境、批次和观察时长相同。','逐列核对批次、保存环境、观察时长和温度。温度和时长不同是两项差异。','考察水时保留氧，考察氧时保留水。同时间、同批样片更能说明问题。','甲与有水无氧的记录只相差氧气时，可查氧气的作用。若还改变表层或时间，需单独核对。'][diag]];
    });
  };
  rustRecord('chemistry.beijing9-lower-rust-variable','只差保护层的两份档案',0,0);
  rustRecord('chemistry.hujiao-nine-upper-folio-191','找出未对齐的条件',1,2);
  rustRecord('chemistry.isolate-water-and-oxygen-effects-in-matched-iron-corrosion-records','氧气和水，哪项保持不变',2,0);
  rustRecord('chemistry.r835.027','把局部缺口放进锈蚀对照',3,1);
  const filmLab=(id,oxide)=>{
    drawLab(id,oxide?'表面有膜，隔离就一定有效吗':'追踪涂层缺口处的接触','点表面截面选择覆盖类型，拖动局部观察线。只观察示意孔隙，不推算反应速率。',[
      C('覆盖',['连续','局部缺口','多孔']),R('观察线',0,8,4,' 格')],(v,k)=>{
      const open=i=>v===1?i===4:v===2&&i%2===0,x=40+21*k;
      return [bench(217,sky)+tap(0,(v+1)%3,b(28,89,192,40,grey,2,slate)+r(9,i=>open(i)?
        (oxide?'':patina(30+i*21,90,3,20,22)):b(30+i*21,76,21.3,13,oxide?indigo:teal,0)))+
        r(4,i=>drop([55+42*i,45+(i%2)*9],blue,.66))+arrow([x,41],[x,open(k)?93:71],brass)+
        xdrag(x,42,21,'',1)+dyn(125,121,oxide?'铝基体':'铁基体',151)+
        readout([['连续','缺口','多孔'][v],'第 '+k+' 格',open(k)?'有通路':'被挡住']),
        '第 '+k+' 格'+(open(k)?'存在直接通路，隔离不完整。':'覆盖连续，示意中挡住直接接触。'),
        oxide?'铝表面致密连续的氧化膜有保护作用。评估隔离还须检查是否有孔隙，不能只看膜的成分。':'潮湿空气中的裸铁更易接触水、氧。破损处会失去原来的隔离条件。'];
    });
  };
  filmLab('chemistry.oxidation-material-rust',false);
  filmLab('chemistry.hujiao-nine-upper-folio-186',true);
  drawLab('chemistry.r835.015','泡沫和浮渣要对照着看','点两只水样图，切换要看的层次。档案只用示意多少，无实际硬度数值。',[
    C('乙记录',['泡沫多浮渣少','泡沫少浮渣多'],1),C('条件',['体积等条件相同','肥皂水量不同','观察时刻不同']),C('关注',['泡沫','浮渣'])],(v,k,h)=>{
    return [halves(sky,mint)+r(2,j=>{
      const x=97+166*j,z=v&&j;
      return dyn(x,33,charName(j)+(j&&k?' · 条件改变':' · 参照条件'),133)+
        toggle(0,v,vessel(x-50,44,100,68,.57)+
          shade(h?.42:1,r(z?4:18,i=>d(x-39+i%9*9.8,70-Math.floor(i/9)*10,5,paper,blueSteel)))+
          shade(h?1:.44,r(z?8:2,i=>oval(x-37+10*i,80+(i%2)*3,5,2.8,rock))))+
        toggle(2,h,footer(x,h?z?'浮渣多':'浮渣少':z?'泡沫少':'泡沫多',113,k&&j?brass:deep));
    }),(k?'观察条件不同，不能据此比较相对硬度。':v?'乙泡沫较少、浮渣较多，同条件下支持乙较硬。':'两组现象相近，不能明确区分相对硬度。')+'当前突出'+(h?'浮渣。':'泡沫。'),
      '核对样品体积、肥皂水量和观察条件。只看一边泡沫较多，而另一边所用肥皂水量不同，证据不足。'];
  });
  const triNames=['甲','乙','丙'];
  drawLab('chemistry.select-an-alloy-by-comparing-measured-properties-with-service-limits','导电和抗弯要同时过线','点击材料，拖动抗弯次数门槛。上条为导电值，下条为抗弯次数，红线表示要求下限。',[
    C('样片',['P','Q','R']),R('次数下限',20,60,30,' 次',5)],(v,k)=>{
    const a=[9,8,6],m=[24,40,60],ok=j=>a[j]>=8&&m[j]>=k;
    return [three(v,(x,j)=>dyn(x,36,'PQR'[j]+' · 导电 '+a[j],94)+gauge(x-39,46,78,11,a[j]/10,teal)+
      l(x+23.4,41,x+23.4,62,rose,2)+dyn(x,78,m[j]+' 次',81)+gauge(x-39,87,78,12,m[j]/60,brass)+
      footer(x,ok(j)?'合格':'未通过',86,ok(j)?jade:slate))+
      r(3,j=>xdrag(33+108*j+k*1.3,93,1.3,'',1)),
      'PQR'[v]+'导电值 '+a[v]+'，抗弯 '+m[v]+' 次。'+(ok(v)?'双项合格。':'未同时满足。')+'当前合格者为 '+(['P','Q','R'].filter((_,j)=>ok(j)).join('、')||'无')+'。',
      '按原门槛 8 和 30，仅 Q 双项通过。评价合金与纯金属也要用同条件的分别实测值，不以一种性能推断全部性能。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-choices','质量和吸水两项逐关检查','点候选样片，拖动质量上限。水滴停留表示本次记录为不吸水，穿入表示吸水。',[
    C('材料',triNames),R('质量上限',15,25,20,' g')],(v,k)=>{
    const a=[22,18,15],x=46+(k-15)*15.5;
    return [bench(217,ice)+r(3,j=>{
      const X=68+j*57;
      return tap(0,j,dyn(X,36,a[j]+' g',51)+b(X-22,64,44,24,j===v?teal:grey,3)+
        drop([X,j===2?76:53],j===2?paper:blue,.8)+stamp(X,100,a[j]<=k&&j!==2));
    })+axis(46,122,10,15.5)+xdrag(x,122,15.5,'',1)+readout([charName(v)+' '+a[v]+' g',v===2?'吸水':'不吸水',a[v]<=k&&v!==2?'两项符合':'条件未齐']),
      '质量上限 '+k+' g。'+charName(v)+(a[v]<=k?'质量达标':'质量超限')+'，'+(v===2?'会吸水。':'不吸水。'),
      '原要求不超过 20 g 且不吸水，18 g 的乙符合。若改作观察窗，还需另查透光记录。'];
  });
  drawLab('chemistry.choose-a-substance-design-by-matching-properties-to-several-use-constraints','同一张选材卡先查哪两栏','点选观察窗或低温绝缘套，逐一核查三份已给记录。图中第一行与第二行分别显示两项要求。',[
    C('对象',triNames),C('用途',['透明观察窗','低温绝缘套'])],(v,k)=>{
    const req=k?['绝缘','耐低温']:['透明','温水稳定'],ok=k?[[1,0],[1,1],[0,1]]:[[1,1],[1,0],[0,1]];
    return [three(v,(x,j)=>{
      const [a,z]=ok[j];
      return dyn(x,36,(k?charName(j):'ABC'[j])+' 样片',92)+
        (k?b(x-27,48,54,20,a?teal:brass,9)+(!z?wire([[x-5,48],[x+3,54],[x,60],[x+7,68]],paper):''):
          polygon([[x-25,43],[x+25,43],[x+(z?25:10),69],[x-25,69]],a?glass:grey,blueSteel))+
          r(2,i=>dyn(x-13,95+27*i,req[i],65)+stamp(x+33,90+27*i,!!ok[j][i]));
    }),(k?charName(v):'ABC'[v])+'的'+req[0]+(ok[v][0]?'合格。':'不合格。')+req[1]+(ok[v][1]?'合格。':'不合格。')+
       '该用途下两项均合格的是'+(k?'乙。':'A。'),
      '要求随用途改变。未在给定条件核验的性质应保留待查，不能用外观或其他条件下的成绩替代。'];
  });
  drawLab('chemistry.material-service-fit','吸汗面料和轻量零件各比什么','点选任务，拖动乙的读数。左侧为甲。面料面积相同，零件等体积且都满足强度要求，读数为示例。',[
    R('乙读数',1,8,6),C('目标',['吸汗','轻量化'])],(v,k)=>{
    const a=4;
    return [halves(sky,ice)+r(2,j=>{
      const x=97+j*166,w=j?v:a;
      return dyn(x,36,charName(j)+(k?' · 密度':' · 吸水量'),124)+
        (k?hatch(x-49,48,50,54,w>a?slate:pool):b(x-48,54,54,38,glass,4)+r(w,i=>drop([x-38+i%4*12,61+17*Math.floor(i/4)],blue,.44)))+
        b(x+27,49,16,56,smoke,2)+b(x+27,105-w*7,16,w*7,teal,2)+footer(x,w+(k?' g/cm³':' g'),112)+(j?vdrag(x+35,105-w*7,-7):'');
    }),k?'同体积下，密度'+(v===a?'相同则质量相同。':(v>a?'甲':'乙')+'较小，质量较小。')+'乙密度 '+v+' g/cm³。':
      '同面积、同条件，乙吸水 '+v+' g，'+(v===a?'和甲相同。':(v>a?'乙':'甲')+'吸水较多。'),
      '先明确要比较的性能，再统一面积或体积等条件。不要直接用整件物品的读数代替单位基准的比较。'];
  });
  drawLab('chemistry.product-property-task','雨衣、杯壳和密封圈要看哪种变化','点选物件，切换观察前后。用图中变化核对需要的物理性质。',[
    C('物件',['雨衣外层','杯外壳','密封圈']),C('记录',['初态','外力作用时','复查'],2)],(v,k)=>{
    const h=k===1?13:28;
    return [bench(217,ice)+tap(1,(k+1)%3,v===0?b(52,78,147,12,teal)+r(k?7:0,i=>drop([64+20*i,64-14*(i%2)]))+
      dyn(126,112,k?'下方未见水':'示例基准',139):
      v===1?b(87,35,73,83,blueSteel,14,slate)+b(82,32,83,13,deep)+ball(k===1?71:41,74,15,orange):
      oval(127,110-h,56,h,teal,slate)+oval(127,110-h,34,.45*h,ice)+b(58,110,138,7,grey)+b(58,102-h*2,138,7,grey))+
      readout([['阻水','耐碰撞','弹性'][v],['初始','观察中','复查'][k]]),
      ['雨衣看规定条件下是否有水渗过。','外壳看同条件受冲击后是否损坏。','密封圈看受压能否贴合，解除压力后能否复原。'][v]+['先记初态。','核对条件。','与初态对照。'][k],
      '用途和证据要相配。吸水能力不等于阻止渗水，外壳抗冲击也不能替代密封圈弹性。'];
  });
  drawLab('chemistry.test-two-composite-material-performance-claims-with-separate-measurements','更轻和更抗弯分别需要什么','拖动相同载荷，两图采用同一跨度和放大的变形示意。初始质量与弯曲量为模拟数据。',[
    R('载荷',0,5,3,' 份'),C('尺寸',['同尺寸','乙更厚'])],(v,k)=>{
    return [halves(sky,ice)+r(2,j=>{
      const x=97+j*166,a=(j?k?1:2:4)*v;
      return dyn(x,36,charName(j)+' · '+(j?k?115:90:110)+' g',127)+
        r(2,i=>hatch(x-64+i*112,77,16,26,grey))+
        stroked('M'+(x-56)+' 75Q'+x+' '+(75+2*a)+' '+(x+56)+' 75',j?teal:brass,j&&k?9:5)+
        (v?arrow([x,48],[x,73+a],rose):'')+footer(x,'弯曲 '+a+' 格',111)+(j?'':vdrag(x,75+a,4));
    }),'同载荷 '+v+' 份。甲弯曲 '+v*4+' 格，乙 '+v*(k?1:2)+' 格。'+(k?'乙还改变厚度，不能单独归因于材料。':'等尺寸时乙轻 20 g。'+(v?'本次乙变形较小。':'无载记录不能判断抗弯。')),
      '轻量要看同尺寸质量，抗弯另需同尺寸、跨度、载荷下的变形量，两条主张分别核对。'];
  });
  drawLab('chemistry.beijing9-lower-fiber-label','织物标签的余项是多少','拖动棉的百分比位置，点选织物总质量。织纹每格示意总质量的 1%，两种纤维合计 100%。',[
    R('棉',0,100,65,'%',5),C('总量',['200 g','100 g'])],(v,k)=>{
    const a=k?100:200;
    return [bench(217,ice)+r(100,i=>at(79+10*(i%10),34+10*Math.floor(i/10),
      b(-5,-3,10,6,i<v?teal:indigo,2),1,i%2===Math.floor(i/10)%2?0:90))+
      l(41,29,41,125,grey,3)+vdrag(41,29+v*.96,.96)+gauge(191,48,30,59,a/200,brass)+
      readout(['棉 '+v+'%',v*a/100+' g','涤纶 '+(100-v)+'%',(100-v)*a/100+' g'],291,96,[jade,jade,indigo,indigo]),
      '总量 '+a+' g。天然棉 '+v*a/100+' g，其余合成涤纶 '+(100-v)*a/100+' g。',
      '棉和羊毛属于天然纤维，涤纶属于合成纤维。题设仅棉与涤纶时，65% 棉之外的 35% 即涤纶。'];
  });
  drawLab('chemistry.choose-a-fabric-label-and-limit-a-fiber-claim-from-two-columns','标签能证明耐磨和吸湿吗','点选布样，切换原批与新批。色线只代表纤维类别。性能展示是分别检测的两栏。',[
    C('布样',['A','B']),C('记录',['原批','新批缺测'])],(v,k)=>{
    return [twin(v,(x,j)=>{
      const ok=k&&j?null:true;
      return dyn(x,35,j?'B · 两类混纺':'A · 单一纤维',129)+
        r(9,i=>b(x-56+13*i,44,10,22,j&&i%2?indigo:teal,2))+r(3,i=>l(x-57,48+7*i,x+56,48+7*i,'#fff8',2))+
        dyn(x-18,91,'吸湿',70)+stamp(x+35,86,!!j)+dyn(x-18,121,ok?'磨耗':'磨耗未填',89)+stamp(x+35,116,ok);
    }),(v?'B 标签为混纺。'+(k?'这批有吸湿记录，磨耗仍待核查。':'原批两项均达标。'):'A 是单一纤维，磨耗达标但吸湿未达标。')+(k?'当前为新批记录。':'当前为原批记录。'),
      '成分来自标签，性能来自同一批样件的独立记录。缺项不能沿用上批通过结论。'];
  });
  drawLab('chemistry.match-instrument-parts-to-their-functions-in-an-appendix','哪一张器材卡能读出毫升','点选器材，再点功能查看标注。图中只比较用途，量筒每小格 1 mL。',[
    C('器材',['铁架台','玻璃棒','量筒']),C('图签',['外形','功能'])],(v,k)=>{
    return [three(v,(x,j)=>{
      const art=j===0?b(x-30,98,60,8,slate)+l(x-19,44,x-19,98,blueSteel,6)+l(x-18,58,x+24,58,slate,4)+
        d(x-18,58,5,brass):j===1?l(x-17,97,x+16,41,blueSteel,7)+l(x-16,96,x+17,40,pool,3):graduate(x-20,42,40,60,.75,pool,20);
      return dyn(x,34,['铁架台','玻璃棒','量筒'][j],84)+art+
        (k?d(x+(j?0:-19),j?61:58,14,'none',rose,2.2):'')+footer(x,k?['支撑固定','引流','量取体积'][j]:'查看功能',90);
    }),['支撑固定器材不提供液体体积。','没有量程与刻度的玻璃棒不可读出 15 mL。','示意刻度共 20 格，液面在第 15 格，表示 15 mL。'][v]+(k?'圈出的是功能提示。':'点功能查看局部。'),
      '支撑、引流和带刻度量取各有任务。只有合适的量程、分度值与读数记录才能支持体积数据。'];
  });
  return labs;
})();
