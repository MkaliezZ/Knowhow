// Interactive physics diagrams. Only the labels and coordinate scales
// called out by each model carry quantitative information.
const physics883Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('physics883');
  const add=(id,title,question,controls,view,check='查看依据')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'physics-883-'+id,question,controls,check,(values,show)=>{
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

  const mean=a=>sum(a)/a.length;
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
      const box=root.querySelector('.physics883'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
  const landscapeMark=(x,y,w=63,h=70,c=smoke)=>at(x,y,p('M0 0V-'+h+'L'+w*.6+'-'+h+'L'+w+'-'+h*.62+'V0Z',c,deep,1.4)+
    r(3,j=>l(9,-12-j*12,w-12,-12-j*12,deep,1.8)));
  const footer=(x,s,w=128,c=deep)=>metric(x,123,s,c,w);
  const fixed=(n)=>fmt(n,3);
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
  const rays=(points,c=gold)=>points.slice(1).map((P,j)=>ray(points[j],P,Array.isArray(c)?c[j]:c)).join('');
  const divider=(x,y,angle=0,width=166)=>at(x,y,b(-width/2,0,width,5,blueSteel,1)+
    l(-width/2,0,width/2,0,sky,2.3)+lined([-width/2+8,1],[9,0],[-5,6],Math.floor(width/9),smoke),1,angle);
  const lamp=(x,y,h=1,on=true)=>at(x,y,d(0,-3,12,on?gold:smoke,slate,1.6)+
    b(-6,7,12,10,ink,2)+l(-5,11,4,11,paper,1.2)+wire([[-5,5],[-6,-6],[0,1],[6,-6],[5,5]],oak,1.35),h);
  const lineAB=(P,a,length,c=smoke,dash='4 4')=>seg(polar(P,length,a),polar(P,-length,a),c,1.4,dash);
  const stave=(x,y,h,c=jade)=>at(x,y,l(0,0,0,-h,c,4)+p('M0 '+(-h-1)+'l-6 10h12Z',c));
  const axis=(x,y,count,unit,c=slate)=>l(x,y,x+unit*count,y,c,1.4)+r(count+1,j=>l(x+unit*j,y-3,x+unit*j,y+(j%5?4:7),c,1));
  const stamp=(x,y,state)=>d(x,y,10,state===null?slate:state?jade:rose,paper,1.3)+at(x,y,
    state===null?txt(0,5,'?',13,paper,14):stroked(state?'M-5 0L-1 4L6-5':'M-4-4L4 4M4-4L-4 4',paper,2.2));
  // Screen y increases downwards. With the incident source at direction a
  // from O, reflection at normal n has outgoing bearing 2n − a.
  const reflect=(i,m,opts={})=>{
    const {O=[122,95],h=68,rev=false,block=false,flat=false,prior=null}=opts,N=m-90,A=polar(O,h,N-i),B=polar(O,h,N+i);
    const pts=rev?[B,O,A]:[A,O,B];
    const art=bench()+divider(...O,m,184)+seg(O,polar(O,h+9,N),moon,1.5,'4 3')+
      (prior===null?'':seg(O,polar(O,h,prior),smoke,1.7,'3 3'))+
      (flat?arcPath(O,28,m-180,N-i,gold,2.5):arcPath(O,28,N-i,N,gold,2.2))+arcPath(O,20,N,N+i,moon,2)+
      rays(pts.slice(0,block?2:3),[gold,moon])+d(...O,3,paper)+(block?b(O[0]-15,O[1]-10,30,12,rose,2,paper,1):'');
    return [art,A,B,O,N];
  };
  const protractor=(a,v,flat,k,start=5,stop=85)=>{
    const [art,A,B,O,N]=reflect(a,0,{flat});
    const labels=['入射 '+a+'°','反射 '+a+'°','镜面 '+(90-a)+'°'];
    return [art+dragPath(v,q=>polar(O,68,N-(flat?90-q:q)),start,stop,40)+
      toggle(1,k,readout(labels,291,95,[k?slate:deep,k?jade:slate,flat?brass:slate]))+
      (k?arcPath(O,38,N+a,0,rayOrange,3):arcPath(O,37,-180,N-a,rayOrange,3)),
      (k?'反射':'入射')+'光与镜面夹角 '+(90-a)+'°，相对法线为 '+a+'°。'];
  };
  drawLab('physics.jiaoke8-upper-normal','从镜面转量到法线','拖动左侧金点改变光线和镜面的夹角，点右栏切换对照侧。橙弧从镜面起量。',[R('与镜面夹角',5,85,24,'°'),C('侧别',['入射','反射'])],(v,k)=>[
    ...protractor(90-v,v,true,k),'与镜面成 24°，入射角就是 66°。与法线成 38°，反射线与镜面夹角为 52°。']);
  drawLab('physics.light-reflection-angle','在法线另一侧找等角','沿圆弧移动入射点外的光源方向。比较以法线为零和误从镜面起量的结果。',[R('入射角',5,85,65,'°'),C('量角',['左侧','右侧'],1)],(v,k)=>[
    ...protractor(v,v,false,k),'与镜面夹角 25° 时入射角为 65°。图上反射角应量反射线与法线的夹角。']);
  drawLab('physics.predict-output-motion-from-a-rotated-plane-mirror-with-a-fixed-incident-ray','固定来光，还是固定镜面','拖动旋转量，比较两种约束。灰虚线为原反射方向。顺时针为正，逆时针为负。',[R('转动',-18,18,7,'°'),C('改变',['镜面','来光'])],(v,k)=>{
    const m=k?0:v,i=39+(k?-v:v),delta=k?-v:2*v,[g,A,B,O]=reflect(i,m,{prior:-51});
    return [g+dragPath(v,q=>polar(O,k?68:92,k?-129+q:q),-18,18,36)+readout(['法线 '+m+'°','入射 '+i+'°','反射转 '+delta+'°']),
      '法线转动 '+m+'°，入射角 '+i+'°。反射方向相对原来改变 '+delta+'°。',
      '固定来光，镜转 7° 会使反射线同向偏 14°。镜不动而来光偏 6° 时，反射方向只反向偏 6°。'];
  });
  drawLab('physics.r835.014','由出射线倒推镜面转角','沿镜面右端拖动，来光保持固定。点读数区分已知量和所求量，顺时针转为正。',[R('镜面转角',-20,20,3,'°'),C('观察',['求反射偏角','反求镜角'])],(v,k)=>{
    const [g,A,B,O]=reflect(41+v,v,{prior:-49});
    return [g+arcPath(O,52,-49,-49+2*v,rayOrange,3)+dragPath(v,q=>polar(O,90,q),-20,20,40)+
      toggle(1,k,readout(k?['偏转 '+2*v+'°','÷ 2','镜转 '+v+'°']:['镜转 '+v+'°','× 2','偏转 '+2*v+'°'],291,98,[deep,k?brass:slate,jade])),
      v?'镜面'+(v>0?'顺':'逆')+'时针转 '+abs(v)+'°，反射线同向偏转 '+abs(2*v)+'°。':'原方向重合。',
      '入射方向固定，反射光线偏角为镜面转角的两倍。反射线逆转 14° 时镜面逆转 7°。'];
  });
  drawLab('physics.recompute-the-incidence-angle-from-the-local-normal-on-a-turned-interface','界面斜了，从哪里量','转动光线，法线始终垂直于界面。切换倾角，比较相对界面、法线和水平参考线的读数。',[R('与界面夹角',10,80,60,'°'),C('界面',['水平','斜45°'],1)],(v,k)=>{
    const m=k?45:0,O=[115,82],D=m-v,N=m-90;
    return [bench()+lineAB(O,0,92)+divider(...O,m,131)+seg(O,polar(O,61,N),moon,2,'4 3')+ray(polar(O,58,D),O)+
      arcPath(O,21,D,m,rayOrange,2)+arcPath(O,29,N,D,moon,2)+dragPath(v,q=>polar(O,58,m-q),10,80,35)+
      readout(['界面 '+v+'°','法线 '+(90-v)+'°','水平 '+abs(D)+'°']),
      '界面夹角 '+v+'°，入射角 '+(90-v)+'°。图中与水平线夹角为 '+abs(D)+'°。',
      '界面夹角 60° 时入射角为 30°。即使与水平参考线成 15°，也不从那里起量。'];
  });
  drawLab('physics.sk8u-reference-normal','让辅助线垂直镜面','平面镜和入射点固定。拖动白线，直到它与镜面垂直，再核对夹角。',[R('辅助线偏移',-25,25,12,'°'),C('镜面夹角',['25°','45°'])],(v,k)=>{
    const O=[122,100],a=k?45:25;
    return [bench()+divider(...O,0,180)+ray(polar(O,87,-180+a),O)+seg(O,polar(O,68,-90+v),paper,2,'3 2')+
      (v?'':wire([[122,86],[136,86],[136,100]],moon,2))+dragPath(v,q=>polar(O,68,-90+q),-25,25,25)+
      readout(['来光 '+a+'°','线与右侧',90-v+'°'])+stamp(122,126,v===0),
      v?'这条线经过入射点，但还不垂直。':'法线已对齐，入射角为 '+(90-a)+'°。',
      '先过入射点作镜面的垂线。与镜面成 25° 时，入射角为 65°。'];
  });
  drawLab('physics.jiaoke8-upper-reverse','先遇到哪面镜','点起点交换光路，切换单镜与两面平行镜。标记 1、2 对应固定镜面。',[C('方向',['从甲','从乙']),C('镜数',['一面','两面'],1)],(v,k)=>{
    const pts=k?[[44,45],[109,110],[188,31],[278,121]]:[[72,43],[160,108],[248,43]];
    return [b(17,17,326,122,dark)+divider(...pts[1],0,110)+(k?divider(...pts[2],180,110):'')+rays(v?[...pts].reverse():pts,[gold,moon,rayOrange])+
      r(2,j=>tap(0,j,siteTag(...(j?pts.at(-1):pts[0]),j?'乙':'甲',j===v?brass:deep)))+
      dyn(pts[1][0],132,'1',32,paper)+(k?dyn(191,57,'2',32,paper):''),
      (v?'乙':'甲')+' 发出，'+(k?v?'先遇镜 2 再遇镜 1。':'先遇镜 1 再遇镜 2。':'经镜 1 反射。')+'到达'+(v?'甲':'乙')+'。',
      '保持镜面和各反射点不变，沿原路反向传播时各点次序颠倒。'];
  });
  drawLab('physics.reverse-a-single-reflection-path-without-moving-the-mirror-or-normal','从 B 出发还能到 A 吗','点两端交换方向。再转动镜面，检查此时能否称为沿原路径倒走。虚线保留原两段光路。',[C('起点',['A','B'],1),R('转镜',-10,10,0,'°')],(v,k)=>{
    const [g,A,B,O]=reflect(42+(v?-k:k),k,{rev:v});
    return [g+r(2,j=>{const P=polar(O,68,-132+84*j);return tap(0,j,seg(P,O,smoke,1,'3 4')+siteTag(...P,j?'B':'A',j===v?brass:deep))})+
      xdrag(123+k*6,129,6,'',1)+readout(['镜转 '+k+'°','偏离 '+abs(2*k)+'°']),
      k?'反射点仍固定，但法线已转，出射线偏离原路径。':v?'从 B 沿 BO 入射，反射后沿 OA 到 A。':'从 A 经 O 到 B。','只交换起点和终点，不同时改变镜面条件。'];
  });
  drawLab('physics.sk8u-divider-path','纸板挡在反射点','横拖纸板。甲和乙用镜面中部的一条固定路线相互观察，点两端交换方向。接触反射点就记为遮挡。',[R('纸板中心',-80,80,0,'格'),C('起点',['甲','乙'])],(v,k)=>{
    const O=[125,96],A=[50,33],B=[200,33],stop=abs(v)<=17,Q=k?[B,O,A]:[A,O,B];
    return [bench()+divider(...O,0,193)+wire(Q,grey,1.5,'3 4')+rays(stop?[Q[0],O]:Q,[gold,moon])+
      tap(1,0,siteTag(...A,'甲',k?deep:brass))+tap(1,1,siteTag(...B,'乙',k?brass:deep))+
      xdrag(125+v,122,1,b(108+v,93,34,10,coral,1,paper))+readout(['反射点',stop?'被挡住':'畅通'],291,95,[slate,stop?rose:jade]),
      '从'+(k?'乙':'甲')+'出发。'+(stop?'纸板盖住反射点，不能沿这条路径相见。':'这条折线相通，反向也能走通。'),
      '原路反向时仍要经过原反射点。此处只判断指定路线，未考虑其他反射面。'];
  });
  const pairTrace=(i,a,limit)=>{
    const P=[122,104],ok=abs(i-a)<=limit;
    return [bench()+divider(...P,0,185)+seg(P,[122,24],paper,1.5,'4 4')+ray(polar(P,78,-90-i),P)+
      seg(P,polar(P,81,-90+i),paper,1.8,'4 3')+seg(P,polar(P,77,-90+a),ok?moon:rayOrange,3)+
      arcPath(P,28,-90-i,-90,gold)+arcPath(P,36,-90,-90+a,moon)+stamp(123,126,ok)+readout(['入 '+i+'°','记 '+a+'°','差 '+abs(i-a)+'°']),
    '入射 '+i+'°，记录 '+a+'°，差 '+abs(i-a)+'°。'+(ok?'在当前判据内。':'超限，回查原图及测角基准。')];
  };
  drawLab('physics.sk8u-reflection-pair','把记录线和理论线重合','点选入射角，上下调整第二列记录。白虚线为理想方向，彩线是待查的记录。',[R('反射记录',0,80,70,'°'),C('入射',['20°','32°'])],(v,k)=>{
    const [g,n]=pairTrace(k?32:20,v,0);
    return [g+dragPath(v,q=>polar([122,104],77,-90+q),0,80,40),n,'理想反射角等于入射角。20° / 70° 可能混用了镜面和法线，要核查。'];
  });
  drawLab('physics.validate-same-trial-reflection-angle-pairs-with-a-declared-tolerance','三次测角，哪次要重测','点行号，改变允许误差。白虚线给出理论方向，彩线只表示量得的方向。',[C('描线',['第1次','第2次','第3次'],2),R('允差',0,6,2,'°')],(v,k)=>{
    const [i,a]=[[20,21],[35,34],[50,44]][v], [g,n]=pairTrace(i,a,k);
    return [g+xdrag(256+11*k,134,11,'',1),n+'允许相差不超过 '+k+'°。','原要求不超过 2°。前两次各差 1°，第三次差 6° 应复核。'];
  });
  const blockGlass=(x,y=26,h=102)=>b(x-2,y,5,h,water,2,paper,1)+lined([x+3,y+6],[0,8],[5,4],Math.floor((h-4)/8),grey);
  const virtual=(mx,A,ys,on=true)=>{
    const I=[2*mx-A[0],A[1]];
    return b(17,17,326,122,dark)+blockGlass(mx)+ys.map(y=>{
      const M=[mx,y],E=mix(I,M,1.84);
      return ray(A,M)+ray(M,E,moon)+eye(...E,.63)+(on?seg(M,I,paper,1.3,'4 4'):'');
    }).join('')+ball(...A,6,gold)+(on?d(...I,7,'none',paper,1.8):'');
  };
  drawLab('physics.sk8u-virtual-trace','眼睛在哪一段收到光','拖动光点改变两条反射线，点镜后区域显示反向延长线。白虚线不画传播箭头。',[R('物点高度',0,6,3,'格'),C('辅助线',['隐藏','显示'],1)],(v,k)=>{
    const y=104-9*v;
    return [virtual(178,[70,y],[67,88],k)+vdrag(46,y,-9)+toggle(1,k,metric(282,119,k?'虚像点':'补画虚线',deep,102)+b(205,23,124,84,'transparent')),
      '金色入射，青色反射。'+(k?'从眼向镜后反向延长，两条虚线相交定位虚像。':'镜面到眼睛才是图示的实际反射路径。'),
      '镜后虚线是几何辅助线，不能标成由镜后射向人眼的实际光。'];
  });
  drawLab('physics.jiaoke8-upper-virtual','把像点放回交点','拖动金色标记，核对镜后延长线与物点到镜面的距离。换成另一物点再作图。',[R('候选像距',1,9,6,'厘米'),C('物距',['7 厘米','4 厘米'])],(v,k)=>{
    const a=k?4:7;
    return [virtual(177,[177-a*15,76],[55,94])+axis(177,106,9,15,grey)+xdrag(177+v*15,77,15)+
      tag(86,123,'物距 '+a+' cm')+tag(273,123,'像距 '+v+' cm',105,v===a?jade:deep),
      a===v?'标记与交点重合，物像关于镜面对称。':'还应向'+(v<a?'深处':'镜面')+'移动 '+abs(a-v)+' cm。','物距 7 厘米时标在镜后 6 厘米处，仍少 1 厘米。'];
  });
  drawLab('physics.test-which-parts-of-an-image-are-visible-through-a-finite-plane-mirror-with-a-line-of-sight','眼睛移动，像也移动吗','上下拖动左侧眼睛，改变上方遮盖长度。红段或镜外没有可用反射面，本图只追踪一个固定物点。',[R('眼位',1,9,4,'格'),R('上端遮盖',0,7,3,'格')],(v,k)=>{
    const E=[46,133-v*11],I=[304,42],M=mix(E,I),A=[46,42],top=30+k*10,ok=M[1]>=top;
    return [b(17,17,326,122,dark)+blockGlass(175,30,93)+b(168,30,14,10*k,rose,2)+seg(I,M,sky,1.6,'4 4')+
      (ok?rays([A,M,E],[gold,moon]):seg(E,M,grey,1.7,'4 3'))+d(...I,7,'none',smoke,1.5)+d(...A,6,gold)+
      stamp(...M,ok)+vdrag(204,top,10,'',1)+vdrag(26,E[1],-11,eye(...E,.89))+metric(273,116,ok?'路径相通':'已遮挡',ok?jade:rose),
      '眼到固定虚像的连线穿镜面，距顶端 '+fmt((M[1]-30)/10)+' 格，顶端遮盖 '+k+' 格。'+(ok?'可以看到。':'该点被挡住。'),
      '改变眼位会改变反射点和可见范围。物和镜都固定时虚像位置不变。'];
  });
  const pawn=(x,y,h=1,c=orange)=>at(x,y,d(0,-15,7,c,ink,1.2)+p('M-4-10L-9 6H9L4-10Z',c,ink,1.2)+b(-13,5,26,6,c,2,ink,1),h);
  const matchPawn=(v,k,z,a)=>{
    const E=[42,k?38:76],A=[180-12*a,76],I=[180+12*a,76],T=[180+12*v,76];
    const hit=P=>mix(E,P,138/(P[0]-42)),F=hit(I),G=hit(T),ok=v===a&&z===0;
    return [halves(ice,sky)+blockGlass(180)+seg(E,I,blue,1.3,'3 4')+seg(E,T,scarlet,1.8)+ray(A,F,teal)+
      eye(...E,.94)+pawn(...A)+shade(.52,pawn(...I,1,sea))+shade(.74,pawn(...T,z?1.35:1,orange))+d(...F,4,blue)+d(...G,3,scarlet)+
      xdrag(T[0],105,12)+tag(97,121,k?'侧面观察':'正面观察')+stamp(325,35,ok?true:k||z?false:null),
      '棋子中心与像点的视线在玻璃处相差 '+fmt(abs(F[1]-G[1]),1)+' 个图格。'+(z?'替代物大小不同。':ok?'棋子与像等大同位。':k?'换角度后分开，仍需调整。':'同一视线可能掩盖位置差异，试着换角度。')];
  };
  drawLab('physics.jiaoke8-upper-locate','从侧面拆穿假重合','俯视模型中蓝绿色是虚像，橙色是棋子。拖后方棋子，让两条视线在不同角度都重合。',[R('后方距离',1,11,9,'格'),C('观察',['正面','侧面'],1)],(v,k)=>[
    ...matchPawn(v,k,0,6),'透明玻璃便于同时观察像与后面的替代物。只在一个方向上对齐不能确定同位。']);
  drawLab('physics.locate-a-plane-mirror-image-experimentally-with-a-matching-object-behind-clear-glass','替代棋子为什么要等大','拖动替代物，再换大小和视角。画面按棋子中心作视线，蓝绿色表示像。',[R('后方距离',1,11,7,'格'),C('大小',['等大','偏大'],1),C('位置',['正面','侧面'])],(v,k,z)=>[
    ...matchPawn(v,z,k,7),'用相同棋子替代，再换角度检查是否同时重合，才能标出像的位置。']);
  const separation=(n,h,unit,draw,origin=180)=>{
    const A=origin-n*h,B=origin+n*h;
    return b(17,17,326,122,ice)+blockGlass(origin)+draw(A,false)+shade(.57,draw(B,true))+
      l(A,95,B,95,grey,1,'4 4')+metric(96,34,n+' '+unit,slate,92)+metric(264,34,n+' '+unit,deep,92)+
      metric(180,125,'物像间隔 '+fmt(n*2)+' '+unit,teal,153);
  };
  drawLab('physics.jiaoke8-upper-mirror-distance','从物距量到物像间隔','拖动物体，镜后虚像对称移动。切换刻度单位，同一图格的实际长度会变。',[R('物距格数',2,20,18,'格'),C('每格',['1 厘米','0.1 米'])],(v,k)=>{
    const u=k?'米':'厘米',n=k?v/10:v;
    return [separation(n,k?69:6.9,u,(x,j)=>pawn(x,77,.86,j?teal:orange))+r(2,j=>axis(180+(j?v*6.9:-v*6.9),89,Math.floor(v/(k?10:1)),(j?-1:1)*(k?69:6.9)))+xdrag(180-6.9*v,98,-6.9),
      '物距和像距各 '+n+' '+u+'，物到像为 '+fmt(2*n)+' '+u+'。','18 厘米的物距对应镜后 18 厘米。4 米的总间隔在靠近 0.6 米后剩 2.8 米。'];
  });
  drawLab('physics.mirror-virtual-image','对称点都向中间靠','拖动玩偶，记录物体到镜面的垂直距离。灰色短线表示开始的 70 厘米位置。',[R('靠近',0,50,15,'厘米')],v=>{
    const q=70-v;
    return [separation(q,1.9,'cm',(x,j)=>pawn(x,78,1,j?teal:orange))+r(2,i=>l(47+266*i,48,47+266*i,89,grey,2,'3 4'))+
      xdrag(180-1.9*q,99,1.9),'像向镜面靠近 '+v+' 厘米，物像间距减少 '+(v*2)+' 厘米。','0.7 米的物距使物像相距 1.4 米。移近 15 厘米时总间隔缩短 30 厘米。'];
  });
  drawLab('physics.r835.016','动镜子，也能移动像','拖右侧镜面或左侧画框。向右为正，参照地面刻度追踪像的位置。初始画在 0，镜在 80 厘米。',[R('镜的位移',-20,12,10,'厘米'),R('画向右移',0,10,0,'厘米')],(v,k)=>{
    const X=x=>43+x*1.51,imageX=160+2*v-k,pic=x=>at(X(x),67,b(-15,-23,30,46,warm,.8,clay)+leafBlade(0,16,.93));
    return [chartBG()+axis(X(0),99,18,15.1)+l(X(160),23,X(160),100,slate,1.7,'4 4')+pic(k)+shade(.67,pic(imageX))+
      xdrag(X(80+v),38,1.51,blockGlass(X(80+v),25,72))+xdrag(X(k),98,1.51,'',1)+metric(180,126,'像坐标 '+imageX+' cm',teal,142),
      '像相对原位置的位移为 2 × ('+v+') − '+k+' = '+(2*v-k)+' 厘米。画与像相距 '+(imageX-k)+' 厘米。','只动镜子 10 厘米，像移动 20 厘米。镜向画移 5、画向镜移 5，最后相距 140 厘米。'];
  });
  drawLab('physics.sk8u-mirror-endpoints','斜线段的两个端点','左右拖两端，分别从镜面法向量距。注意两组虚线和镜面成的角度。',[R('上端垂距',1,7,2,'厘米'),R('下端垂距',1,7,5,'厘米')],(v,k)=>{
    const P=[[180-v*18,57],[180-k*18,96]];
    return [b(17,17,326,122,ice)+blockGlass(180)+r(2,j=>{const q=j?k:v,[x,y]=P[j];return l(x,y,360-x,y,grey,1.4,'4 3')+
      wire([[170,y],[170,y-9],[180,y-9]],deep,1.5)+metric(265,j?122:32,q+' cm',teal,86)})+wire(P,slate,4)+wire(P.map(([x,y])=>[360-x,y]),teal,4)+
      r(2,j=>xdrag(...P[j],-18,'',j)),
      '上端和像各离镜 '+v+' 厘米，下端各 '+k+' 厘米。两条物像连线均与镜面垂直。','先定位每个端点的镜像，再连接。镜面垂直平分对应点的连线。'];
  });
  drawLab('physics.sk8u-mirror-motion','人靠近时像有多大','拖动人从 1.5 米处靠近镜子。点镜面高亮总间隔或镜后像距。',[R('靠近',0,1.2,.3,'米',.1),C('标注',['总间隔','像距'])],(v,k)=>{
    const n=fmt(1.5-v);
    return [separation(n,88,'米',(x,j)=>person(x,90,j?blue:teal,1.03))+
      toggle(1,k,l(k?180:180-88*n,93,180+88*n,93,k?blue:orange,5)+b(164,28,29,79,'transparent'))+xdrag(180-88*n,98,88),
      (k?'镜后像距 '+n+' 米。':'人与像相距 '+fmt(n*2)+' 米。')+'等大虚像的实际几何高度不变。','仅人靠近 0.3 米，像也靠近 0.3 米，人与像的间距减少 0.6 米。'];
  });
  drawLab('physics.test-coplanarity-in-a-reflection-experiment-by-folding-one-half-of-the-observation-screen','把右半张纸折离光路平面','拖动右侧小窗的纸边，左图为俯视投影。纸只能接收落在它上面的光，虚线为纸外的原路径。',[R('折起角',0,90,34,'°')],v=>{
    const w=89*cos(v),q=[286,90];
    return [bench()+b(32,26,88,89,slate,2)+b(120,26,w,89,teal,1)+divider(120,114,0,181)+l(120,24,120,114,paper,1,'4 3')+
      ray([50,42],[120,114])+(v?seg([120,114],[190,42],moon,2.2,'4 3'):ray([120,114],[190,42],moon))+
      barLabel(289,'沿折痕看',96)+l(245,90,332,90,muted,1,'4 4')+l(244,90,286,90,slate,4)+seg(q,polar(q,41,-v),sea,4)+
      dragPath(v,u=>polar(q,41,-u),0,90,30)+tag(288,121,v?'纸外':'共面',83),
      v?'屏折起 '+v+'°，反射光没有跟着折起，右纸面看不到原来的亮线。':'两半纸摊平，入射线、反射线和法线在同一平面。','纸屏只是用来显示光路，折屏后看不到亮线不表示没有反射。'];
  });
  // Snell's law, n_air ≈ 1, n_water ≈ 4/3, n_glass ≈ 1.5. The
  // diagrams encode geometry, not the intensity in either outgoing ray.
  const refraction=(a,opt={})=>{
    const {glass=false,waterFirst=false,show=1,reverse=false,measure=false}=opt;
    const n=glass?1.5:4/3,s=sin(a)*(waterFirst?n:1/n),tir=s>1,theta=tir?null:asin(s);
    const O=[122,78],A=q=>polar(O,53,-90-q),B=polar(O,53,-90+a),D=polar(O,53,90-theta),bk='#176686';
    const skyC=waterFirst?bk:dark,baseC=waterFirst?dark:glass?indigo:bk;
    const plot=bench(217,skyC)+b(17,78,217,61,baseC,5)+l(18,78,233,78,sky,1.35)+l(122,20,122,136,paper,1.4,'4 4')+
      (glass?'':r(5,j=>l(22+13*j,82,28+13*j,82,sky,1)))+
      (reverse?rays([D,O,A(a)],[gold,moon]):ray(A(a),O)+(tir?'':shade(show===2?.33:1,ray(O,D,moon))))+
      ((!reverse&&(tir||show))?shade(show===3?.25:1,ray(O,B,rayOrange)):'')+
      arcPath(O,22,-90-a,-90,gold,1.8)+(tir?'':arcPath(O,21,90-theta,90,moon,1.8))+
      (measure?seg(O,polar(O,55,90-a),paper,1,'5 4'):'');
    return {plot,A,B,D,tir,theta,angles:['入射 '+a+'°',tir?'全反射':'折射 '+mini(theta)+'°']};
  };
  const branches=(v,k,labels,max=80)=>{
    const {plot,A,B,D,angles}=refraction(v,{show:k?3:2});
    return [plot+dragPath(v,A,10,max,(max-10)/5)+r(2,j=>tap(1,j,siteTag(...(j?D:B),labels[j],j===k?brass:slate)+tag(291,35+j*34,labels[j]+(j?' 进入水':' 回空气'),97,j===k?jade:slate)))+
      tag(291,111,k?angles[1]:'反射 '+v+'°',96),
      '入射角 '+v+'°。'+(k?labels[1]+' 进入水中，'+angles[1]+'。':labels[0]+' 返回空气，反射角 '+v+'°。')];
  };
  drawLab('physics.distinguish-two-branch-ray-records-at-one-boundary-from-two-light-sources','同一个点分出的两条路','拖入射光源，点 A、B 看出射光回到空气还是进入水。线的亮暗只用于选择。',[R('入射角',10,80,45,'°'),C('跟踪',['A','B'])],(v,k)=>[
    ...branches(v,k,['A','B']),'两束光来自同一次入射。A 为反射，B 为折射，两者可以同时出现。']);
  drawLab('physics.label-the-two-outgoing-branches-from-a-single-interface-event','把水面处的光分栏','点甲乙追踪同一点的两条出射线。改变来光角度，看两边相对法线的角度。',[R('入射角',10,80,60,'°'),C('分支',['甲','乙'],1)],(v,k)=>{
    const [g,s]=branches(v,k,['甲','乙']);
    return [g+tree(44,71,.65)+oval(49,115,16,9,rock,oak,1),s+'此处只有示意光路，岸树与水底石分别作类比。','甲表示反射，树的倒影靠反射。乙表示折射，水底石子的光进入空气时也会折射。'];
  });
  drawLab('physics.jiaoke8-upper-bend','玻璃中的光偏转多少','拖动入射方向，以白色延长虚线作直行参照。玻璃折射率取 1.50，读数按整度近似。',[R('入射角',0,75,50,'°'),C('观察',['偏转量','相对法线'])],(v,k)=>{
    const {plot,A,theta}=refraction(v,{glass:true,measure:!k,show:0}),q=Math.round(theta);
    return [plot+dragPath(v,A,0,75,25)+readout(['入射 '+v+'°','折射 '+q+'°',k?'法线参照':'偏 '+(v-q)+'°']),
      '入射 '+v+'°，折射约 '+q+'°，相对直行偏转约 '+(v-q)+'°。','原图 50° 与 31° 的差是 19°。空气斜入玻璃会向法线一侧偏折。'];
  });
  drawLab('physics.refraction-air-water','从空气入水，再从水中出射','拖光源改变角度，点入射介质。上半区放入射介质，下半区放另一种。水的折射率约为 4/3。',[R('入射角',0,80,45,'°'),C('发自',['空气','水']),C('支路',['主看折射','同时看反射'])],(v,k,z)=>{
    const {plot,A,tir,theta,angles}=refraction(v,{waterFirst:k,show:z});
    return [plot+dragPath(v,A,0,80,40)+toggle(1,k,readout([k?'水 → 空气':'空气 → 水',angles[0],tir?'全反射':'折射 '+Math.round(theta)+'°'])),
      (k?'水进入空气。':'空气进入水。')+(tir?'入射角超过临界角，发生全反射。':!v?'垂直入射，传播方向不变。':'折射角约 '+theta.toFixed(1)+'°，'+(k?'偏离':'靠近')+'法线。')+(z?'反射角 '+v+'°。':''),
      '空气入水，45° 对应约 32°。反向从水入空气，过大入射角可能发生全反射。'];
  });
  drawLab('physics.reverse-a-refracted-ray-and-test-direction-with-the-new-incidence-medium','沿入水光反向出发','拖动空气侧端点，切换箭头方向。界面和入射点保持不动，忽略其他分支。',[R('空气侧角度',0,75,40,'°'),C('路径',['入水','反向'])],(v,k)=>{
    const {plot,A,theta}=refraction(v,{reverse:k,show:0});
    return [plot+dragPath(v,A,0,75,25)+readout(['空气 '+v+'°','水 '+mini(theta)+'°',k?'水中出发':'空气出发']),
      '新的入射角为 '+(k?mini(theta):v)+'°，折射角为 '+(k?v:mini(theta))+'°。','原题空气侧 40°，水侧约 29°。反向时从水中约 29° 入射，沿原来光路返回。'];
  });
  drawLab('physics.sk8u-surface-bend','沿法线进入水面','把光源拖到法线正上方，再与斜入射比较。切换读角基准，数值按角度显示。',[R('入射角',0,75,50,'°'),C('参照',['法线','水面'])],(v,k)=>{
    const {plot,A,theta}=refraction(v,{show:0});
    return [plot+dragPath(v,A,0,75,25)+(k?arcPath([122,78],36,-180,-90-v,rayOrange,2.8):'')+
      readout([k?'与水面':'与法线',(k?90-v:v)+'°','折射 '+mini(theta)+'°']),
      !v?'垂直入水，方向不变。':'斜入水，向法线一侧偏折 '+mini(v-theta)+'°。','来光与水面成 40° 时，入射角是 50°。法线与水面垂直。'];
  });
  drawLab('physics.separate-an-increasing-refraction-angle-from-a-proportional-rule','折射角也恰好加倍吗','点表内三条近似记录。灰虚线是始终按第一对角度成正比时的预测，蓝线只连接记录点。',[C('记录',['20°','40°','60°'],1)],v=>{
    const a=[20,40,60],q=[15,29,41],P=j=>[100+60*j,118-q[j]*1.92];
    return [chartBG()+wire([[40,29],[40,118],[254,118]],slate)+wire([[40,118],[220,118-45*1.92]],grey,2,'4 4')+
      wire(a.map((_,j)=>[100+60*j,118-q[j]*1.92]),river,3)+r(3,j=>tap(0,j,d(...P(j),v===j?7:4,v===j?orange:river)+txt(P(j)[0],136,a[j]+'°',44,ink,12)))+
      readout(['量得 '+q[v]+'°','按比例 '+15*(v+1)+'°'],287,103),
      '入射 '+a[v]+'°。记录 '+q[v]+'°，若按第一行同比应是 '+(15*(v+1))+'°。','这些记录同向变化。入射角从 20° 到 40°，折射角从约 15° 到约 29°，不能说角度一定成正比。'];
  });
  const cycleLab=(id,sec)=>{
    const names=sec?['15 Hz','20 Hz']:['3 个周期','50 Hz × 1 s'],freq=sec?[15,20]:[3,50];
    drawLab(id,sec?'每秒几波，几次换向':'从正峰数过零点','点选记录，拖动金点放大阅读其中一个周期。只在电流过零变号时计一次。底带每格代表完整一周。',[
      R('周期内进度',0,100,80,'%',5),C('记录',names),...(sec?[R('整段时长',1,5,2,' s')]:[])],(v,k,t)=>{
      const n=freq[k]*(sec?t:1),P=x=>[36+x*1.8,76-30*cos(3.6*x)],a=P(v),z=+(v>25)+ +(v>75);
      return [bench()+l(27,76,226,76,paper,1.5)+r(5,j=>l(36+45*j,41,36+45*j,112,blueSteel,1,'3 4'))+
        wire(trace(101,P),blueSteel,3)+wire(trace(v+1,P),moon,3)+r(2,j=>d(...P(25+50*j),5,j<z?gold:paper))+
        dyn(125,34,'一个周期 · 正峰到正峰',192,paper)+r(n,j=>b(36+j*180/n,118,Math.max(.8,180/n-1),11,j%2?blueSteel:moon,0))+
        dragPath(v,P,0,100,20)+readout([n+' 个周期','共 '+n*2+' 次','局部 '+v+'%',v===25||v===75?'恰在零点':'已换 '+z+' 次']),
        names[k]+(sec?' × '+t+' s':'')+'，整段 '+n+' 个周期、换向 '+2*n+' 次。放大的一周期走到 '+v+'%'+(v===25||v===75?'，瞬时为零，越过此点才换向。':'，目前在'+(z===1?'负':'正')+'半周。'),
        '相邻正峰间经过两个变号点。频率乘时长得到周期数，起止取同一非零相位且经历整周期时，换向次数再乘 2。'];
    });
  };
  cycleLab('physics.count-current-direction-changes-from-complete-ac-cycles',false);
  cycleLab('physics.suke9-lower-frequency',true);
  const dialBox=(id,init,base)=>{
    const digits=Array.from(init,Number),units=['千','百','十','个'];
    drawLab(id,'让指针和倍率相乘','点刻线选数字，也可以拖动十欧指针。橙圈为原十欧档位，其余三只旋钮各有自己的倍率，零也要占住一位。',[
      R('十欧档',0,9,digits[2]),C('示例',base.map(z=>z[0]))],(v,k)=>{
      const a=Array.from(base[k][1],Number),diff=v-a[2];a[2]=v;
      const total=+a.join(''),P=(O,j)=>polar(O,24,135+j*30);
      return [b(17,17,326,122,ice,8)+a.map((n,i)=>{
        const x=60+i*80,O=[x,69],Y=j=>P(O,j);
        return d(...O,35,i===2?deep:slate)+r(10,j=>seg(polar(O,27,135+j*30),polar(O,31,135+j*30),n===j?gold:paper,1.65))+
          seg(O,Y(n),gold,3)+siteTag(...O,n,i===2?jade:slate)+dyn(x,122,'×'+10**(3-i),73)+
          (i===2?d(...Y(+base[k][1][2]),6,'none',rayOrange,2)+r(10,j=>tap(0,j,d(...Y(j),7,'transparent')))+dragPath(v,Y,0,9,9,gripAt(Y(v))):'');
      }).join(''),a.map((n,i)=>n*10**(3-i)).join(' + ')+' = '+total+' Ω。相比原记录，'+units[2]+'欧档变化 '+diff+' 格，总阻值变化 '+diff*10+' Ω。',
      '每个旋钮的数字只乘本档倍率。十欧档每动 1 格就相差 10 Ω，四档从 0000 到 9999 只能给出整数欧。'];
    });
  };
  dialBox('physics.read-and-set-a-decade-resistance-box-from-its-labeled-multipliers','1047',[['1047 Ω','1047'],['352 Ω','0352'],['1046 Ω','1046']]);
  dialBox('physics.suke9-upper-dial-resistor','1304',[['1304 Ω','1304'],['十欧档原为 2','1324']]);
  drawLab('physics.interpret-a-whole-object-and-two-point-voltage-comparison','给两点之间量一段高度','拖动乙点改读数，点选下方配对。每个点都从相同零线量起，括线标的是差的大小。',[
    R('乙点电势',0,5,3,' V'),C('比较点',['甲乙','甲丙','乙丙']),C('图示',['甲为 1 V','甲为 3 V'])],(v,k,z)=>{
    const a=[z?3:1,v,4],pair=[[0,1],[0,2],[1,2]][k],diff=a[pair[0]]-a[pair[1]],name='甲乙丙',Y=j=>118-15*a[j],X=j=>53+j*63;
    return [bench(217,ice)+r(6,j=>l(32,118-j*15,223,118-j*15,smoke,1,'3 3'))+
      r(3,j=>b(X(j)-12,Y(j),24,a[j]*15,pair.includes(j)?teal:grey,2)+dyn(X(j),134,name[j],34)+dyn(X(j),31,a[j]+' V',43))+
      r(2,j=>l(X(pair[j]),Y(pair[j]),218,Y(pair[j]),rose,1.7))+l(214,Y(pair[0]),214,Y(pair[1]),rose,3)+
      vdrag(X(1),Y(1),-15)+readout([pair.map(j=>name[j]).join(' 与 '),'相差 '+abs(diff)+' V',diff===0?'等电势':name[pair[diff>0?0:1]]+' 较高']),
      '共用零线。'+pair.map(j=>name[j]+' '+a[j]+' V').join('、')+'，两点电压的大小为 '+abs(diff)+' V。图上最大间隔 '+(Math.max(...a)-Math.min(...a))+' V。',
      '比较同一参考下的两个电势，取差的绝对值。两点都为 3 V 时相差零，不能把某一点的读数当成两点间的差。'];
  });
  const coil=(x,y,v,z,w=190)=>{
    const X=x+w*v,Y=y+10,c=z?rayOrange:moon;
    return b(x,y-10,w,20,slate,7)+b(x+(z?w*v:0),y-9,(z?1-v:v)*w,18,c,3)+
      r(40,j=>l(x+w*j/40,y+8,x+w*(j+1)/40,y-8,ink,1.3))+
      r(2,j=>d(x+j*w,y,5,j===z?gold:grey,ink,1.2))+
      l(x,y-28,x+w,y-28,smoke,4)+l(X,y-28,X,y-2,gold,3)+at(X,y-8,p('M-7-6H7L0 5Z',gold,ink))+
      axis(x,Y+9,10,w/10,paper);
  };
  const sliderLab=(id,title,which,start,mx,denom,unit,proof,dual=false)=>{
    const names=['左端固定','右端固定'];
    drawLab(id,title,'拖动金色滑片。发亮部分为计入的均匀电阻丝，忽略接触电阻与温度变化。图为纸面模型。',[
      R('距左端',which===5?1:0,denom,start,unit,denom===100?5:1),...(dual?[C('有效段',names)]:which===0?[C('标记',['40 Ω','20 Ω · 1 A'])]:[])],(v,s)=>{
      const z=dual?s:0,M=which===0&&s?20:mx,L=z?denom-v:v,U=fmt(M*L/denom),u=denom===100?' 格':' cm',q=which===5;
      const S=which===1?'左右差 '+fmt(abs(2*U-M))+' Ω':which===4?'较 12 cm 处':q?'恒压 2 V':M+' Ω 上限';
      const T=which===4?'变化 '+(L-(z?8:12))+' cm':q?fmt(2/U,3)+' A':which===0&&s||which===3?'1 A 电流标记':z?'右移减小':'右移增大';
      return [bench()+coil(35,80,v/denom,z,180)+(which===0?b(32,94,180*U/40,4,rayOrange,2):'')+dyn(124,33,names[z]+' · 总阻 '+M+' Ω',206,paper)+
        dyn(68,127,'0'+u,74,paper)+dyn(181,127,denom+u,84,paper)+xdrag(35+180*v/denom,52,180/denom)+
        readout(['计 '+L+u,U+' Ω',S,T],291,96,[deep,jade,slate,slate]),
        names[z]+'，计入 '+(z?denom+' − '+v+' = ':'')+L+u+'。'+M+' × '+L+' ÷ '+denom+' = '+U+' Ω。'+
        (which===1?'另一侧 '+fmt(M-U)+' Ω，相差 '+fmt(abs(2*U-M))+' Ω。':q?'若保持两端 2 V，电流约 '+fmt(2/U,3)+' A。':T+'。'),proof];
    });
  };
  sliderLab('physics.distinguish-an-adjustment-range-from-rated-current','满行程才到最大阻值',0,25,40,100,' 格','40 Ω 的四分之一是 10 Ω。改看另一铭牌时，20 Ω 是调节上限，1 A 标记电流，不能当成此时的读数。');
  sliderLab('physics.infer-rheostat-change-from-the-connected-fixed-end-and-slider','左右两段相差多少',1,30,50,100,' 格','左段占 30 格，右段剩 70 格。总阻 50 Ω 时，两段分别为 15 和 35 Ω。',true);
  sliderLab('physics.suke9-upper-fixed-end','滑片右移，哪一段变短',2,45,50,100,' 格','只看滑片移动方向无法判断。固定左端时右移使计入长度增加，固定右端时恰好相反。',true);
  sliderLab('physics.suke9-upper-nameplate-quantities','给 20 Ω 和 1 A 找单位',3,50,20,100,' 格','满行程的阻值读作 20 Ω，1 A 表示允许通过的电流上限。另题电阻箱 2×100 + 3×10 + 5 = 235 Ω。');
  sliderLab('physics.suke9-upper-slider-distance','从哪一端量到 12 cm',4,12,20,20,' cm','示意每厘米 1 Ω。改从 20 cm 端量，滑片从 12 移至 15 cm 时，有效长度从 8 cm 减到 5 cm。',true);
  sliderLab('physics.suke9-upper-variable-path','每厘米 2 Ω 的均匀材料',5,7,40,20,' cm','取 7 cm 时电阻为 14 Ω。有效长度从 14 cm 减为 7 cm，若电压不变，电阻减半，电流加倍。');
  drawLab('physics.design-and-evaluate-a-low-voltage-dimming-circuit-with-rated-limits','三档调光的两道检查','点击亮度样本并切换拍摄条件。表中记录与超额示例分别检查，亮圈仅示相对次序。',[
    C('档位',['一档','二档','三档']),C('拍摄条件',['测点固定','三档移近']),C('电压报告',['符合标记','最亮 3.8 V'])],(k,bias,bad)=>{
    const values=[80,110,150],ok=!bad&&!bias;
    return [three(k,(x,j)=>{
      const invalid=bias&&j===2,too=bad&&j===2;
      return b(x-43,24,86,80,invalid?blueSteel:dark,8)+d(x,62,22+6*j,'#f9df9555')+
        lamp(x,62,invalid?1.7:1.2)+dyn(x,98,too?'3.8 V':j===2?'2.5 V':'范围内',75,too?rayOrange:paper)+
        footer(x,invalid?'位置改变':values[j]+' lx',91,invalid||too?rose:deep);
    }),k+1+' 档'+(bias&&k===2?'测点已改变，缺可比照度。':'记录为 '+values[k]+' lx。')+(bad?'最亮档 3.8 V 超过 2.5 V 标记，方案不合要求。':ok?'三档记录依次升高，仍需更多中间点检验平滑性。':'测量距离不一致，不能直接比较三档。'),
    '先按标记排除越界方案，再用同一环境、同一距离的照度比较。亮度下降也不直接说明节能，还需核对整套模型的能耗。'];
  });
  const nominal=(id,volts,start,title,proof)=>{
    drawLab(id,title,'横向拖动电池图中的容量标记，切换标签电压。长度代表容量，能量条使用另一把尺。',[
      R('标签容量',500,4000,start,' mAh',100),C('标称电压',volts.map(z=>z+' V'))],(v,k)=>{
      const a=v/1000,u=volts[k],e=fmt(a*u);
      return [bench(217,ice)+b(34,44,175,47,slate,9)+b(209,55,9,24,deep,2)+b(40,50,162,35,paper,5)+b(40,50,162*v/4000,35,teal,4)+
        r(7,j=>l(40+162/8*(j+1),50,40+162/8*(j+1),85,ice,1.4))+dyn(120,35,'容量 0 – 4000 mAh',174)+
        dyn(120,110,'能量 0 – 32 Wh',176)+gauge(40,117,162,13,e/32,ochre)+xdrag(40+162*v/4000,68,162/4000)+
        readout([v+' mAh',a+' Ah','× '+u+' V',e+' Wh'],291,96,[deep,deep,jade,brass]),
        v+' mAh ÷ 1000 = '+a+' Ah。按 '+u+' V 估计，可用足标称容量时电能约 '+e+' Wh。',proof];
    });
  };
  nominal('physics.estimate-battery-energy-from-nominal-voltage-and-ampere-hour-capacity',[3.6,4,8],1500,'容量较小，储能一定少吗','甲 4 V × 2 Ah = 8 Wh，乙 8 V × 1.2 Ah = 9.6 Wh。分开看容量和标称电压，实际电能还受放电过程影响。');
  nominal('physics.suke9-lower-battery',[3.8,3.6],2500,'从毫安时换到瓦时','2500 mAh 即 2.5 Ah。容量换成 4 Ah 时，3.8 V × 4 Ah = 15.2 Wh。这里用标称电压近似，未模拟损耗。');
  drawLab('physics.size-a-storage-energy-window-separately-from-output-power','能量够，功率也够吗','拖动负载检查 1 小时任务。上条显示可用能量，下条的红线是功率上限。只读虚拟数据。',[
    R('恒定负载',2,20,6,' W',2),C('可用能量',['30 Wh','40 Wh','实际 16 Wh'])],(v,k)=>{
    const e=[30,40,16][k],bad=v>10;
    return [bench(217,ice)+dyn(127,37,'每格 4 Wh · 共 '+e+' Wh',190)+gauge(36,46,180,20,e/40)+
      lined([54,46],[18,0],[0,20],9,paper)+l(36,73,36+v*4.5,73,orange,5)+
      dyn(125,97,'功率上限 10 W',172,rose)+gauge(36,107,180,14,v/20,bad?rose:slate)+l(126,103,126,127,rose,2)+xdrag(36+v*9,114,9)+
      readout([v+' W','需 '+v+' Wh',e>=v?'能量够':'能量不足',bad?'功率越界':fmt(e/v)+' h'],291,96,[deep,deep,e>=v?jade:rose,bad?rose:jade]),
      '模拟上限 10 W。'+(bad?'负载超过上限，不能用储能除以负载来保证时长。':e+' Wh ÷ '+v+' W，估计可维持约 '+fmt(e/v)+' 小时。'),
      '先比瞬时功率，再用实际可用的能量估时长。若有间歇补充，还需逐段核算各时段输出和剩余能量。'];
  });
  const hatch=(x,y,w,h,c=ice)=>b(x,y,w,h,c,2,slate,1.2)+l(x+1,y+1,x+w-1,y+h-1,ink,1)+l(x+w-1,y+1,x+1,y+h-1,ink,1);
  drawLab('physics.convert-level-number-differences-to-height-before-computing-power','升降台只算这段高度','拖动升降台终点，保持各图给定的总用时不变。换成不等间隔轨道时，检查起终标记。',[
    R('终点进度',0,100,100,'%',10),C('轨道',['2 到 8 m','3 到 13 m','2 至 6 号','B 到 D'])],(v,k)=>{
    const [a,h,f,t,m]=[[2,6,120,4,[0,2,4,6,8]],[3,10,90,6,[0,3,8,13]],[.25,1,4,2,[0,.25,.5,.75,1,1.25]],[.2,1,6,2,[0,.2,.6,1.2]]][k];
    const dh=h*v/100,y=z=>129-z*99/(a+h),Y=y(a+dh),w=fmt(dh*f);
    return [bench(217,ice)+b(84,22,7,110,blueSteel)+b(159,22,7,110,blueSteel)+
      m.map((n,i)=>dyn(47,y(n)+4,k===2?i+1+'号':k===3?'ABCD'[i]:n+' m',46)+l(71,y(n),185,y(n),smoke,1.2,'4 3')).join('')+
      l(175,y(a),220,y(a),slate,2)+l(208,y(a),208,Y,jade,3)+l(175,Y,220,Y,jade,2)+
      b(77,Y+3,97,5,deep,1)+vdrag(125,Y,-.99*h/(a+h),hatch(108,Y-9,34,12,warm))+
      readout(['升 '+fmt(dh)+' m',f+' N × 高',w+' J ÷ '+t+' s',fmt(w/t)+' W']),
      '从 '+a+' m 升至 '+fmt(a+dh)+' m，高差 '+fmt(dh)+' m。恒定拉力做功 '+w+' J，平均功率 '+fmt(w/t)+' W。',
      '间隔数比端点数少一。不等距时要把实际间隔相加。反算时长可用功除以功率，如 900 J ÷ 150 W = 6 s。'];
  });
  drawLab('physics.suke9-upper-climb-height','楼层号与层间距','拖动平台上的标记，选择从一楼到达的楼层。保持层高 3 m、重力 400 N，改变记录时长。',[
    R('终点楼层',2,4,3,' 楼'),R('总用时',10,40,20,' s',5)],(v,t)=>{
    const h=(v-1)*3,P=z=>[49+48*(z-1),124-25*(z-1)];
    return [bench(217,ice)+r(4,j=>{
      const [x,y]=P(j+1);
      return b(x-20,y,44,10,j<v?teal:grey,2)+dyn(x,y+9,j+1,24,paper)+(j===3?'':wire([[x+10,y],[x+10,y-8],[x+19,y-8],[x+19,y-16],[x+28,y-16],[x+28,y-25]],slate));
    })+b(30,45,9,74,smoke)+b(30,119-74*t/40,9,74*t/40,brass)+l(210,124,210,P(v)[1],rose,3)+person(P(v)[0],P(v)[1],jade,.71)+dragPath(v,P,2,4,2,gripAt(addV(P(v),[0,-9])))+
    readout([v-1+' 段 × 3 m',h+' m',400*h+' J',fmt(400*h/t)+' W']),
    '一楼到 '+v+' 楼有 '+(v-1)+' 段，竖直升高约 '+h+' m。克服重力做功约 '+400*h+' J，用 '+t+' s，平均功率约 '+fmt(400*h/t)+' W。',
    '只计重心上升的竖直高度，斜向路程不能替代。这里忽略楼层内重心高度差。'];
  });
  drawLab('physics.eight-lower-use-a-work-budget-for-constant-power-handovers','任务交接，还差多少功','拖动交接点，比较剩余功与总时间。横条按功分段，第二条按时间分段，金色空档没有做功。',[
    R('首段工作',0,15,10,' s'),C('任务',['900 J','600 J','1000 J','1200 J'])],(v,k)=>{
    const [w,p1,p2,wait]=[[900,30,60,0],[600,40,25,0],[1000,80,60,4],[1200,40,60,0]][k];
    const first=Math.min(w,p1*v),t=first/p1,t2=(w-first)/p2,pause=t2>0?wait:0,total=t+t2+pause,unit=186/26;
    return [bench(217,ice)+dyn(126,37,'功 · '+p1+' W 交给 '+p2+' W',202)+
      b(32,47,186,18,blueSteel,2)+b(32,47,186*first/w,18,teal,2)+dyn(126,93,'时长 · 每格 1 s',180)+
      b(32,102,t*unit,14,teal,1)+b(32+t*unit,102,pause*unit,14,gold,1)+b(32+(t+pause)*unit,102,t2*unit,14,blueSteel,1)+
      axis(32,119,26,unit)+xdrag(32+186*first/w,56,186*p1/w)+readout(['先做 '+first+' J','剩 '+(w-first)+' J','后 '+fmt(t2)+' s','总 '+fmt(total)+' s']),
      '首段'+(t<v?'在 '+t+' s 已完成全部任务':'用 '+t+' s 完成 '+first+' J')+'。剩余 '+(w-first)+' J ÷ '+p2+' W = '+fmt(t2)+' s。'+(pause?'另计等待 '+pause+' s。':'')+'合计约 '+fmt(total)+' s。',
      '功可以相加。总用时包含等待，等待期间不增加已做的功。若反求后段功率，用剩下的功除以后段工作时间。'];
  });
  drawLab('physics.suke9-lower-balance','谁提供了小球上升的能量','上下拖动配重，观察另一端的小球。按下降量模拟释放能量，再切换整体能量账本。',[
    R('配重释放',0,18,18,' J'),C('能量去向',['其余部分全收','有一部分传出'])],(v,k)=>{
    const out=k?fmt(v*5/18):0,ang=-12+v*24/18,P=j=>polar([121,67],86*j,ang);
    return [bench(217,ice)+polygon([[121,65],[102,101],[140,101]],grey,slate)+seg(P(-1),P(1),brass,6)+
      d(121,67,5,paper,slate,1.4)+ball(P(-1)[0],P(-1)[1]-10,11,orange)+seg(P(1),addV(P(1),[0,8]))+
      vdrag(P(1)[0],P(1)[1]+15,2,hatch(P(1)[0]-14,P(1)[1]+7,28,16,warm))+
      b(31,119,180,11,smoke,1)+b(31,119,10*(v-out),11,teal,1)+b(31+10*(v-out),119,10*out,11,orange,1)+
      readout(['降 '+v+' J','其余部分','增 '+fmt(v-out)+' J','环境 '+out+' J'],291,96,[deep,jade,jade,brass]),
      '配重重力势能减少 '+v+' J。其余部分合计增加 '+fmt(v-out)+' J，传给环境 '+out+' J。',
      '球升高需要的能量可来自配重。能量守恒核算整个系统，不能把系统其余部分的增量全算成球的重力势能。'];
  });
  const vessel=(x,y,w,h,f,c=pool,rim=slate)=>b(x,y,w,h,'#ffffff99',2)+b(x,y+h*(1-f),w,f*h,c,2)+
    l(x,y+h*(1-f),x+w,y+h*(1-f),blue,1.4)+wire([[x,y],[x,y+h],[x+w,y+h],[x+w,y]],rim,2.2);
  const graduate=(x,y,w,h,f,c=pool,n=10)=>vessel(x,y,w,h,f,c)+r(n+1,j=>l(x,y+h*j/n,x+(j%5?7:13),y+h*j/n,slate,1.2))+b(x-6,y+h,w+12,5,blueSteel,2);
  drawLab('physics.measure-liquid-density-by-matching-transferred-volume-with-a-before-after-mass-difference','只把倒出的那份放进分子','选择倒液记录，向下拖动量筒液面模拟洒失。杯中剩余液体不在量筒里。杯形只作示意。',[
    R('途中洒失',0,10,0,' mL'),C('称量记录',['141→87 g','127→105 g','92→68 g','96→70 g'])],(v,k)=>{
    const [a,h,t]=[[141,87,50],[127,105,20],[92,68,30],[96,70,25]][k],V=t-v,m=a-h,rho=fmt(m/V,3);
    return [bench(217,ice)+vessel(30,53,38,53,.89)+vessel(91,53,38,53,.35)+arrow([68,65],[89,65],jade)+
      dyn(49,128,a+' g',54)+dyn(110,128,h+' g',55)+dyn(80,35,'倒液前 → 后',115)+
      r(Math.min(v,5),j=>drop([145,43+15*j],blue,.6))+graduate(167,31,45,85,V/50)+
      vdrag(203,116-1.7*V,1.7)+readout(['杯减 '+m+' g','筒内 '+V+' mL',rho+' g/cm³',v?'计算偏大':'同一份'],291,96,[deep,deep,slate,v?rose:jade]),
      a+' − '+h+' = '+m+' g。用杯的质量差除以量筒中的 '+V+' mL，得约 '+rho+' g/cm³。'+
        (v?'其中有 '+v+' mL 未入筒，分子仍计入这部分，结果偏大。':'质量与体积匹配。'),
      '第二次倒液要从第二次开始前的称量值相减。杯壁残液仍随杯称量，抵消后无需另加，前后称量的器具必须一致。'];
  });
  drawLab('physics.calibrate-a-floating-hydrometer-and-read-the-liquid-surface','液面不动，为何标线变了','左右拖动密度标记，看同一支等截面浮管升降。点选配重。图中浮管长 12 cm，简化为等截面柱。',[
    R('液体密度',.8,1.2,1,' g/cm³',.05),C('配重',['原配重','较重'])],(v,k)=>{
    const ratio=k?8.8:8,h=ratio/v,y=65+6*h,top=y-72;
    return [bench(217,ice)+vessel(34,32,109,103,70/103)+b(78,top,21,72,chalk,4,slate,1.55)+b(79,y-16,19,15,k?indigo:slate,3)+
      r(3,j=>l(80,y-48/(.8+.2*j),99,y-48/(.8+.2*j),rose,1.6))+l(44,65,151,65,jade,1.5,'3 3')+
      l(111,top,111,65,brass,1.4)+l(106,top,116,top,brass,1.3)+
      toggle(1,k,tag(190,44,k?'较重':'原配重',70))+dyn(186,83,'红为旧线',80)+
      l(150,109,221,109,grey,3)+xdrag(150+71*(v-.8)/.4,109,71/.4)+
      readout([v+' g/cm³','浸 '+fmt(h)+' cm','露 '+fmt(12-h)+' cm',k?'须重标':'自由漂浮'],291,96,[deep,slate,jade,k?rose:jade]),
      '等截面模型浸入长度约 '+fmt(h)+' cm，露出约 '+fmt(12-h)+' cm。'+(k?'配重改变后，同一液体下的交界已偏离原标定关系。':'旧线对应 0.8、1.0 和 1.2 g/cm³。比较三条刻线间距。'),
      '自由漂浮时排开液体的质量等于浮管质量。密度越大，所需排液体积越小。刻度未必等距，如靠壁卡住则不能用此关系读数。'];
  });
  drawLab('physics.evaluate-hydrometer-blind-ranking','排序正确，读数就准确吗','点选三支同型浮管比对盲测值和参照值。图中用放大的局部标尺显示交界相对管身的位置。',[
    C('样品',['甲','乙','丙']),C('校核',['揭开标准值','校正后'])],(v,k)=>{
    const a=[1.02,1.08,1.05];
    return [three(v,(x,j)=>{
      const y=55+(a[j]-1.02)*630,n=fmt(a[j]-(k?.03:0));
      return b(x-15,38,30,69,paper,2,slate,1.1)+r(13,i=>l(x-14,44+5*i,x-(i%2?8:1),44+5*i,grey,1.3))+
        b(x-41,y,82,107-y,'#53b1b976',1)+l(x-41,y,x+41,y,blue,2)+at(x+28,y,p('M-9 0L5-5V5Z',jade))+
        dyn(x,33,'读 '+n,89)+footer(x,'标 '+fmt(a[j]-.03),82,k?jade:rose);
    }),'甲乙丙'[v]+'读数 '+fmt(a[v]-(k?.03:0))+' g/cm³，标准值 '+fmt(a[v]-.03)+' g/cm³。'+(k?'减去统一偏差后，排序仍为甲、丙、乙。':'三者均偏高 0.03 g/cm³，仍能排对相对次序。'),
      '排序只检查大小关系。量值需要逐个与标准值比对，三次读数偏差相等时，相减后的差保持不变。'];
  });
  const valve=(x,y,open,rev)=>at(x,y,b(-9,-10,18,20,paper,3,slate,1.4)+
    l(0,-8,open?(rev?-7:7):0,open?-3:8,open?jade:rose,3)+d(0,-8,2,deep));
  drawLab('physics.trace-check-valves-through-two-strokes-of-a-model-pump','跟随活塞，检查两道阀门','拖动活塞位置，点选右上行程和下方故障。箭头表示该行程中段的水流，模型忽略阀门开闭延迟。',[
    R('活塞高度',1,5,4,' 格'),C('行程',['扩腔','压缩']),C('阀门',['正常','入口反装','出口不严'])],(v,k,f)=>{
    const y=84-v*9,a=!k&&f!==1||k&&f===1,e=!!k||f===2;
    return [bench(217,ice)+b(39,100,170,15,pool,3,slate,1.5)+vessel(88,34,78,92,(126-y)/92)+
      vessel(23,84,28,45,.78)+vessel(200,84,28,45,.78)+valve(67,107,a,f===1)+valve(185,107,e,!k)+
      (a?arrow([k?97:39,107],[k?39:97,107],jade):'')+(e?arrow([k?148:216,107],[k?216:148,107],k?jade:rose):'')+
      l(127,23,127,y,slate,7)+b(88,y-6,78,7,slate,2)+vdrag(127,y,-9)+
      dyn(52,68,'入口',52)+dyn(199,68,'出口',53)+toggle(1,k,tag(292,33,k?'压缩':'扩腔',90))+proofBox(292,51,2,['正常','入口反装','出口不严'],f,91),
      '活塞位置 '+v+' 格。'+(k?'压缩时腔压升高，出口可排水。':'扩腔时腔压降低。')+(f===1?k?'入口反装，水也可能退回供水端。':'反装的入口不能进水。':f===2?!k?'出口关闭不严，可能出现回流。':'仅看排出行程难以检查回流。':k?'入口关闭，阻止回退。':'正常入口打开，出口关闭，水进入腔内。'),
      '按压强差和阀的允许方向分别判断。若见气泡和断续出水，也要考虑密封不良。比较回流须观察出口应关闭的阶段。'];
  });
  drawLab('physics.compare-model-pump-output-per-complete-cycle-and-per-time','每循环多，还是每秒多','切换三份记录，拖动累计进度。用均匀的平均量回放，各次实际出水量可有差别。',[
    R('累计进度',0,100,100,'%',25),C('模型',['原记录','甲','乙'])],(v,k)=>{
    const [cycles,t,m]=[[12,0,180],[8,20,160],[12,15,180]][k],q=v/100;
    return [bench(217,ice)+graduate(153,28,51,93,m*q/200)+vdrag(193,121-93*m*q/200,-93*m/20000)+
      dyn(81,37,cycles+' 个循环',111)+r(cycles,j=>d(39+j%4*27,55+Math.floor(j/4)*22,8,j<q*cycles?teal:smoke,slate,1.1))+
      dyn(81,129,t?fmt(t*q)+' s':'未记用时',114)+(t?b(39,112,80*t*q/20,4,brass):'')+readout([q*cycles+' 次',m*q+' mL',m/cycles+' mL/次',t?m/t+' mL/s':'速率未知']),
      '按全段平均值回放至 '+v+'%。全段 '+m+' mL ÷ '+cycles+' 次 = '+m/cycles+' mL/次。'+(t?'再按 '+t+' s 计算，每秒 '+m/t+' mL。':'缺少时间，不能求每秒速率。'),
      '甲每循环 20 mL，乙 15 mL。换成每秒，甲 8 mL，乙 12 mL。分母不同，两项排序可以相反。'];
  });
  drawLab('physics.judge-net-water-transfer-by-cycle','一个往返留下多少水','拖动上槽水位改变回流量。左槽为刚送入时，右槽为一次往返后。两图共用体积刻度。',[
    R('回流',0,45,12,' mL',3)],v=>[bench(217,ice)+graduate(42,43,52,80,1)+graduate(154,43,52,80,(45-v)/45)+
      dyn(68,34,'流入 45 mL',99)+dyn(180,34,'净留 '+(45-v),96)+arrow([101,81],[143,81],slate)+vdrag(193,43+80*v/45,80/45)+
      readout(['推入 45 mL','回流 '+v+' mL','余 '+(45-v)+' mL']),
      '一周期净增 45 − '+v+' = '+(45-v)+' mL。'+(v===45?'本次全部退回，上槽没有新增水量。':'可持续送出的量应按完整周期比较。'),
      '比较同样的往返次数，扣除返回低处的水，不能只看送水瞬间流入上槽的总量。']);

  // Paired observations. Additional data are labelled as simulated
  // classroom measurements, with independent changes to scale and timing.
  const balloon=(x,y,w,h,c)=>oval(x,y,w,h,c,slate,1.5)+oval(x-w*.47,y-h*.4,w*.15,h*.19,'#fff9')+
    at(x,y+h,p('M0 -1L-4 7H4Z',c,slate));
  drawLab('physics.jiaoke8-upper-balloon','把气球和标尺一起入镜','拖动右侧边缘改气球宽度，切换相机距离。两帧采用同一把尺，检查像素变化能说明什么。',[
    R('后帧宽度',2,6,5,' 格'),C('机位',['同距离','右帧放大'])],(v,k)=>{
    return [halves(ice,ice)+r(2,j=>{
      const x=97+166*j,n=j?v:2,s=k&&j?19:14,w=n*s/2;
      return dyn(x,35,(j?'后':'前')+'帧 · '+n+' 格',138)+balloon(x,73,w,13+n*3,coral)+
        axis(x-3*s,121,6,s)+(j?xdrag(x+w,73,s/2):'');
    }),'前帧 2 格，后帧 '+v+' 格。'+(k?'照片一起放大了气球和标尺，直接比图像宽度会误判。':'机位相同，宽度相差 '+(v-2)+' 格。'),
      '照片能记录外形和相对标尺的尺寸。固定机位、角度和标尺有助于比较，成因还要另找证据。'];
  });
  const bolt=(x,y,c=gold)=>at(x,y,stroked('M-48 0L-21 4L-8-6L12 8L22-2L48 0M-8-6L-6-20L7-25M12 8L21 19L33 18',c,2.6));
  drawLab('physics.model-flash-limit','闪光只在第几帧出现','切换一段画面中的三帧，再看自然闪电的图例。两幅画各自标尺独立，只在纸面比较。',[
    C('帧',['之前','闪光','之后'],1),C('标尺',['无标尺','示意标尺'])],(v,k)=>{
    return [halves(dark,night)+r(2,j=>l(43+j*107,77,43+j*107,117,smoke,5)+ball(43+j*107,77,13,grey))+
      (v===1?bolt(97,77)+d(96,69,18,'#fffab92f'):'')+dyn(96,38,'模型 · 第 '+(v+1)+' 帧',135,paper)+
      cloud(250,45,1.1)+at(263,78,bolt(0,0),.75,67)+specks(26,199,24,120,81)+
      r(2,j=>tap(1,1-k,footer(97+j*166,k?['一格 1 cm','一格 1 km'][j]:'显示图尺',102,blue)+
      (k?axis(120+j*166,104,2,16,paper):''))),
      '第 '+(v+1)+' 帧'+(v===1?'球间出现短暂亮光。':'没有明显亮光。')+(k?'示意图尺每格对应的实际长度不同，不能按图面大小直接比较。':'照片都呈分叉无法推出实际长度相同。'),
      '出现亮光、有分叉是画面信息。形成机制属于解释，实际尺寸还需标尺和相应测量。'];
  });
  drawLab('physics.observation-inference-pair','两帧间距说明了什么','拖动第二帧图中的纸片。标尺每大格 1 cm，点上方切换是否记录了气流。',[
    R('后帧间隔',1,6,2,' cm'),C('记录',['有气流标记','未记气流'])],(v,k)=>{
    return [halves(sky,sky)+r(2,j=>{
      const x=97+j*166,n=j?v:4;
      return j&&k===0?r(2,i=>arrow([x+6*i-3,48],[x+6*i-3,94],blue)):
        '';
    })+r(2,j=>{
      const x=97+166*j,n=j?v:4;
      return axis(x-60,110,6,20)+r(2,i=>at(x+(i?1:-1)*10*n,50,polygon([[0,0],[0,53],[i?9:-9,50],[i?9:-9,0]],paper,slate,1.4)))+
        (j?toggle(1,k,tag(x,32,k?'气流未记':'气流经过',124)):dyn(x,37,'第一帧',120))+dyn(x,134,n+' cm',93)+(j?xdrag(x+n*10,77,10):'');
    }),'间距由 4 cm 变为 '+v+' cm，'+(v===4?'没有变化':v<4?'减小 '+(4-v)+' cm':'增大 '+(v-4)+' cm')+'。'+
      (k?'未记录气流，不能补写气流条件。':'记录说明气流经过时的现象，不能从间距推出带电。'),
      '观察栏可写同一标尺上的两帧数值。提出某种成因时，还要补能区分不同解释的证据。'];
  });
  const flake=(x,y,h=10,c=paper)=>at(x,y,r(6,j=>at(0,0,stroked('M0 0V-10M-3-8L0-5L3-8',c,1.5),1,j*60)),h/10);
  drawLab('physics.separate-a-historical-frost-description-from-its-physical-explanation','放大白色屋瓦的局部','拖动镜框，核对屋瓦上各处细节。两幅资料示意分别只有白色描述和已辨认的霜花。',[
    R('视野编号',1,4,2),C('资料',['霜花','只记发白'])],(v,k)=>{
    const x=11+47*v,g=i=>k?oval(0,0,19,13,'#edf9ffbc'):r(i,j=>flake((j%2)*14-7,Math.floor(j/2)*14-7,7));
    return [bench(218,dark)+r(5,j=>at(22+j*42,49,p('M0 5Q19-11 39 4V63Q18 78 0 63Z',j%2?blueSteel:slate,smoke)))+
      dyn(125,36,k?'瓦面发白':'花状覆盖',181,paper)+r(4,i=>at(58+i*47,86,g(i+1)))+
      d(x,86,22,'none',gold,2)+xdrag(x,122,47)+d(291,68,45,slate,ink,2)+at(291,68,g(v),1.84)+footer(291,k?'细节待核':'霜花局部',94),
      '区域 '+v+'。'+(k?'只能描述瓦面发白，尚不能确认固态附着，更不能单凭颜色判定形成途径。':'资料已辨认为霜，花状覆盖可记入观察栏。水蒸气直接凝华属于物理解释。'),
      '古文描述与现代解释分栏保存。放大示意帮助找证据，不能凭绘图添加原资料没有的结论。'];
  });
  drawLab('physics.sk8u-frost-evidence','把温度放回观察时刻','拖动时间游标，切换叶面与午后积雪记录。温度为示例读数，雪层仅表示可见覆盖范围。',[
    R('记录序号',1,4,2),C('场景',['天亮前','午后融雪'])],(v,k)=>{
    const ts=k?[1,2,2,3]:[2,-1,-2,-2],q=ts[v-1],X=i=>41+55*i,Y=i=>76-10*ts[i];
    return [bench(217,ice)+r(4,i=>l(X(i),41,X(i),111,smoke,1,'4 4')+dyn(X(i),129,(k?13:2)+i+'时',43))+
      l(27,76,222,76,slate,1.5)+dyn(210,72,'0°',30)+wire(trace(4,i=>[X(i),Y(i)]),teal,3)+
      r(4,i=>d(X(i),Y(i),4,jade))+dyn(123,35,k?'积雪附近气温':'叶面温度',185)+
      dragPath(v,j=>[X(j-1),Y(j-1)],1,4,3)+
      (k?b(247,76,88,25,rock)+oval(290,74,48-9*v,18-v*3,paper,blueSteel):leafBlade(284,100,2,15)+r(Math.max(0,v-2),j=>flake(291,61+19*j,8)))+
      footer(291,q+' ℃',88),
      (k?'午后':'天亮前')+'第 '+v+' 次记录为 '+q+' ℃。'+(k?'融雪要吸热，可能使附近升温较慢，仍需考虑其他因素。':q<0?'叶面低于 0 ℃ 是读数。寒冷可以早于可见霜花。':'只凭一次温度不能断定出现霜。'),
      '比较天气、气温和可见物态的先后，说明机制时用条件限定，不把同时出现当成唯一因果。'];
  });
  drawLab('physics.turn-a-natural-phenomenon-caption-into-one-answerable-observation-question','借岸边木桩核对连续照片','拖动蓝色浪尖改变后帧水痕，点右侧切换贝壳记录。以岸桩为零点，每格为相同距离。',[
    R('第二次浪尖',1,8,6,' 格'),C('贝壳',['未移动','向桩移动'])],(v,k)=>{
    return [b(17,17,326,122,sand,8)+r(2,j=>{
      const y=45+55*j,n=j?v:4,x=61+n*23,q=61+23*(6-(j&&k?2:0));
      return b(x,y-20,338-x,40,pool,5)+at(x,y-17,swell(0,0,2),1,90)+b(57,y-15,8,28,oak)+d(61,y-15,5,warm,brass)+
        axis(61,y+17,8,23)+dyn(35,y+4,j?'后':'前',24)+
        toggle(1,k,at(q,y+14,p('M0 2Q-26-15 0-19Q26-15 0 2Z',coral,slate)+r(3,i=>l(0,0,(i-1)*7,-13,paper,1))))+
        tag(294,y,n+' 格',64)+(j?xdrag(x,y-14,23):'');
    }),'浪尖相对固定桩的位置从 4 格变为 '+v+' 格，两帧相差 '+abs(v-4)+' 格。贝壳'+(k?'离桩近了 2 格。':'前后均离桩 6 格。'),
      '限定参照物、时间和待测量。贝壳相对水线的变化可能来自水线移动，须用岸上固定点核对。'];
  });
  drawLab('physics.suke9-upper-integrated-circuit','同样数量的元件，能缩小多少','拖动集成区边界，比较 16 个功能单元占用的示意面积。点电子表切换软件画面。',[
    R('单元边长',1,4,2,' 格'),C('表盘程序',['显示时刻','计时界面'])],(v,k)=>{
    const g=(x,size)=>at(x,78,r(4,i=>r(4,j=>b((j-2)*size,(i-2)*size,size-1,size-1,teal,1))));
    return [bench(217,ice)+g(72,11)+arrow([101,79],[133,79],slate)+g(174,2.75*v)+
      dyn(70,37,'分立示意',92)+dyn(174,37,'集成示意',92)+xdrag(174+5.5*v,78,5.5)+
      footer(70,'256 格²',85)+footer(174,16*v*v+' 格²',85)+
      toggle(1,k,b(268,22,47,112,grey,10)+b(249,46,85,60,slate,12)+b(256,53,71,46,dark,6)+dyn(291,82,k?'00.45':'09:30',64,moon)),
      '边长 '+v+' 格时，16 个功能单元合计 '+16*v*v+' 平方格。'+(k?'计时界面':'时刻界面')+'由程序决定，实际芯片是硬件。',
      '同等功能下，更小面积容纳更多元件有利于设备小型化。示意只比较单元面积，没有推算整机尺寸。'];
  });
  const hoist=(x,y,h,n,mark)=>{
    const Y=y-10-h;
    return at(x,y,polygon([[-52,0],[-45,-74],[-38,0]],blueSteel,slate)+
      b(-62,-72,104,7,slate,2)+b(-57,0,116,3,deep)+d(-42,-61,9,ochre,ink,1.2)+
      wire([[-42,-60],[-42,-69],[20,-69],[20,-10-h]],slate,1.75)+d(20,-69,5,grey,ink)+
      hatch(4,-12-h,32,12,n>2?warm:pool)+r(n,j=>d(9+j*5,-6-h,2,slate))+
      r(6,j=>l(45,-10*j,53,-10*j,blueSteel,1.4))+
      (mark?l(-13,-h,52,-h,jade,1.7,'4 3'):''));
  };
  drawLab('physics.define-an-observable-performance-test-for-a-heat-engine-model','转动与负载上升分别观察','拖动时间标记，同看甲乙热机模型和等重负载。示例记录中，两只轮都转动，乙的传动可以脱开。',[
    R('经过时间',0,5,3,' s'),C('乙模型',['带动负载','只见转轮'])],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>{
      const x=97+166*j,q=j?(k?0:10):6;
      return dyn(x,35,charName(j)+' · 升 '+fmt(q*v/10)+' m',133)+hoist(x,121,q*v,2,true)+
        toggle(1,k,at(x-40,95,d(0,0,21,deep,ink)+r(5,i=>seg([0,0],polar([0,0],16,72*i),moon,3)),1,v*26));
    })+vdrag(117,115-v*6,-6),v+' s 内，甲升 '+fmt(.6*v)+' m，乙升 '+(k?0:v)+' m。'+(k?'只见转轮运动，负载位置没变。':'等重、等时才适合直接比较提升高度。'),
      '目标要写成可记录的量。负载位置随时间变化能反映是否带动了负载，只有转动照片不能证明提升效果。'];
  });
  drawLab('physics.suke9-upper-machine-history','比较古今工具的拉力占比','拖动右侧载荷标记改变所提重量，保持各自的拉力比例。点选传动模型，图形不复原历史器械。',[
    R('乙负载',20,100,80,' N',10),C('乙的比例',['1/4','1/2'])],(v,k)=>{
    const a=k?2:4;
    return [halves(sun,ice)+r(2,j=>{
      const x=97+166*j,g=j?v:40,u=j?a:2;
      return barLabel(x,charName(j)+' · 提 '+g+' N')+hoist(x,123,10,Math.ceil(g/20),false)+
        arrow([x-60,54],[x-60,54+g/u],rose)+tag(x-17,91,'拉 '+g/u+' N',69)+
        (j?xdrag(213+(v-20)*1.25,131,1.25):'');
    }),'甲拉力为负载的 1/2，乙 '+v/a+' ÷ '+v+' = 1/'+a+'。'+(k?'两者拉力比例相同。':'乙拉力占比较小，即使读数相同也可能更省力。'),
      '需找同类任务中的负载、施力和工作条件记录。仅凭图样或跨负载直接比较拉力不足以判断。'];
  });
  drawLab('physics.suke9-upper-model-evaluation','同重同高，快和效率分开看','回放两次等重提升。各自到 5 m 即停止，切换乙的总输入功。柱条只表示任务进度。',[
    R('回放',0,10,6,' s'),C('乙全程输入',['80 J','120 J'])],(v,k)=>{
    const w=k?120:80;
    return [halves(ice,mint)+r(2,j=>{
      const x=97+166*j,t=j?5:10,h=Math.min(v/t,1);
      return barLabel(x,charName(j)+' · '+fmt(h*5)+' m')+hoist(x,123,h*50,2,true)+
        at(x-20,100,b(-5,-50,10,50,smoke)+b(-5,-50*h,10,50*h,teal))+(j?toggle(1,k,tag(x-27,126,w+' J',68)):vdrag(x+20,117-v*5,-5));
    }),'等重 10 N，同升 5 m，有用功均为 50 J。'+v+' s 时甲'+(v===10?'已到':'未到')+'，乙'+(v>=5?'已到':'未到')+'。全程效率甲 50%，乙约 '+fmt(5000/w)+'%。',
      '乙用时 5 s，甲用时 10 s。按有用功除以总功比较效率，变快也可能伴随总功增加。'];
  });
  const workStrip=(id,title,prompt,data,key,proof)=>{
    drawLab(id,title,prompt+' 绿条是有用部分，橙条是其余部分。点记录切换，按总量或比例对齐。',[
      C('选中记录',['甲','乙']),C('标尺',['原数量','按占比']),...(data.length>1?[C('组别',key)]:[])],(v,k,g)=>{
      const a=data[data.length===1?0:g],ref=Math.max(...a.map(x=>x[1])),rate=a.map(z=>fmt(100*z[0]/z[1]));
      return [halves(ice,mint)+r(2,j=>{
        const x=97+166*j,[u,w,n]=a[j],s=131/(k?w:ref);
        return tap(0,j,barLabel(x,n,144,j===v?jade:slate)+dyn(x,61,u+' / '+w,139)+b(x-65,71,131,17,smoke)+
          b(x-65,71,s*u,17,teal,2)+b(x-65+s*u,71,s*(w-u),17,orange,2)+dyn(x,109,'其余 '+fmt(w-u),127)+
          tag(x,125,'约 '+rate[j]+'%',96,j===v?jade:slate)+b(x-79,18,158,119,'transparent',8,j===v?jade:'none',2));
      }),a[v][2]+'，'+a[v][0]+' ÷ '+a[v][1]+'，效率约 '+rate[v]+'%。'+(k?'两条按各自总量对齐。':'相同长度代表同样数量。')+'两者相差约 '+fmt(abs(rate[1]-rate[0]))+' 个百分点。',Array.isArray(proof)?proof[g]:proof];
    });
  };
  workStrip('physics.separate-converter-history-from-efficiency-evidence','把年代照片换成能量记录','同口径能量单位下比较两台热机。',[[[20,80,'甲 · 80 份'],[30,100,'乙 · 100 份']]],[],
    '甲效率 25%，乙效率 30%，相差 5 个百分点。只有年代和设备名时，无法判断能量利用率。');
  workStrip('physics.separate-pulley-efficiency-table-differences-from-single-factor-causes','效率有别，差别来自哪里','有用功与总功单位均为 J。可切换同装置对照样例。',[
    [[6,10,'甲 · X 提 2 N'],[9,12,'乙 · Y 提 3 N']],[[6,10,'甲 · X 提 2 N'],[9,13,'乙 · X 提 3 N']]],['原两组','同装置模拟'],
    ['装置与负载一起改变，记录能比较效率，无法将差异单独归因于负载。','同一装置同高度，仅改变负载。这组模拟支持本范围的比较，不能推出所有机械都一样。']);
  workStrip('physics.test-pulley-efficiency-changes-against-a-fixed-extra-work-assumption','相同高度下，额外功也一样吗','两次提升同高。记录有用功和总功，单位均为 J。',[
    [[8,12,'甲 · 轻载'],[16,20,'乙 · 重载']],[[10,14,'甲 · 轻载'],[20,30,'乙 · 重载']]],['第一组','第二组'],
    ['额外功同为 4 J，第二次有用功占比升高。','额外功从 4 J 增至 10 J。第二次效率反而略低，负载大并不保证效率高。']);
  drawLab('physics.compare-effort-travel-and-efficiency-as-separate-design-outcomes','省力能省功吗','点选两段拉动记录，切换到同高无摩擦斜面。理想示例提升 0.6 m，负载 6 N。',[
    C('选方案',['甲','乙']),C('比较',['两次拉动','理想斜面'])],(v,k)=>{
    const a=k?[[3,1.2],[1.5,2.4]]:[[3,2],[4,1.3]],[f,s]=a[v];
    return [twin(v,(x,j)=>{
      const [u,w]=a[j],dx=k?Math.sqrt(w*w-.36)*50:w*50;
      return dyn(x,39,u+' N × '+w+' m',130)+
        (k?polygon([[x-60,101],[x-60+dx,101],[x-60+dx,71]],blueSteel,slate):b(x-60,99,dx,5,grey,1))+
        at(x-60+dx,k?71:99,hatch(-10,-18,20,18,warm),1,k?-atan(30/dx):0)+
        arrow([x-60,k?99:93],[x-60+dx*.55,k?82.5:93],jade)+footer(x,fmt(w*u)+' J',91);
    }),charName(v)+'输入功 '+f+' × '+s+' = '+fmt(f*s)+' J。'+(k?'长坡把拉力减半，距离加倍，输入功相同。':'甲更省力，乙输入功更小。相同有用功下，乙效率更高。'),
      '先看允许的力与空间，再比较功和效率。若限力 3 N，2.8 N 满足要求，3.4 N 超出范围。'];
  });
  drawLab('physics.compare-light-and-sound-transit-only-after-matching-emission-time-and-path','先到达，还是传播更快','拖动记录上的时间线，查看两条同路程信号。切换到光声时取 340 m，光的用时在此秒刻度上近似为零。',[
    R('观察时刻',0,5,4,' s',.5),C('记录',['两种信号','同步光声','灯晚 2 s'])],(v,k)=>{
    const starts=k?[k===2?2:0,0]:[0,2],periods=k?[340/3e8,1]:[4,3],names=k?['光','声']:['甲','乙'];
    return [bench(217,ice)+r(2,j=>{
      const y=53+j*42,w=periods[j],s=starts[j],q=clamp((v-s)/w,0,1);
      return dyn(36,y+4,names[j],21)+l(57,y,211,y,smoke,4)+l(57,y,57+q*154,y,j?jade:blue,4)+
        r(2,i=>d(57+i*154,y,4,slate))+(v>=s?ball(57+154*q,y,8,j?teal:gold):'')+
        dyn(137,y-13,s+' s 发 · '+(v<s?'等待':q===1?'到达':'传播中'),168);
    })+axis(49,123,5,33)+xdrag(49+33*v,123,33)+readout([v+' s 时',k?'光约 1.1 μs':'甲用 4 s',k?'声用 1 s':'乙用 3 s']),
      v+' s 时看同一路程。'+(k?k===2?'灯比声音晚启动 2 s，即使光速更大，光也后到。':'同时发出、路程相同，光约 1.1 微秒即达，声约需 1 s。':'甲 0 到 4 s，乙 2 到 5 s。乙晚到却只用 3 s，比甲更快。'),
      '传播用时等于到达时刻减发出时刻。只有同时发出且通过相同路程，才可直接按到达顺序判断快慢。'];
  });
  drawLab('physics.distinguish-echo-frequency-change-from-two-way-sound-travel-times','两张声波图，各用什么尺','点选记录，拖动图下方的标记。频率模式用相同时间窗数周期，双向模式直接读传播用时。',[
    R('第二条读数',2,7,5),C('记录类型',['频率图','双向计时'])],(v,k)=>{
    return [bench()+r(2,j=>{
      const n=j?v:4,y=51+45*j;
      return dyn(63,y-15,(k?['顺向','逆向']:['发出','回声'])[j],64,paper)+
        (k?arrow([j?213:41,y],[j?41:213,y],moon)+b(41,y+7,23*n,4,gold,2):
          l(39,y,217,y,grey,1)+wire(trace(141,i=>[39+178*i/140,y-10*sin(360*n*i/140)]),j?gold:moon,2.1));
    })+axis(87,124,5,23,paper)+xdrag(87+23*(v-2),124,23)+readout(k?['同一路径','顺向 4 ms','逆向 '+v+' ms','差 '+abs(v-4)+' ms']:
        ['同为 10 ms','发 '+400+' Hz','收 '+v*100+' Hz','差 '+abs(v-4)*100+' Hz']),
      k?'计时差 '+abs(v-4)+' ms。双向传播记录没有给回波频率。':'10 ms 中有 4 和 '+v+' 个周期，频率分别为 400 Hz 与 '+v*100+' Hz。没有给出传播用时。',
      '同长时间窗中周期越多，频率越高。传播用时要有起止事件，不能把相反方向上的用时差直接解释成频率变化。'];
  });
  const spinner=(x,n,angle)=>{
    const O=[x,77],paint=[coral,teal,gold,blue],disc=a=>r(n,j=>arcPath(O,34,a+360*j/n,a+360*(j+1)/n,paint[j],.4,true));
    return disc(0)+r(angle,j=>shade(1/(j+2),disc((j+1)*18)))+d(...O,34,'none',slate,1.5)+d(...O,5,paper,ink);
  };
  drawLab('physics.compare-the-same-coloured-spinning-top-when-still-and-when-rotating','同一只陀螺的分区边界','拖动右边控制点，混合更多转角的外观，模拟边界逐渐模糊。模型不预测实际颜色或转速。',[
    R('取样转角数',1,20,8),C('右盘',['同样三色','改成四色'])],(v,k)=>{
    const P=j=>polar([263,77],46,-90+16*(j-1));
    return [halves(ice,ice)+spinner(97,3,0)+spinner(263,k?4:3,v-1)+dyn(97,34,'三色 · 静止',130)+
      dyn(97,132,'基准图',122)+dragPath(v,P,1,20,19)+
      toggle(1,k,d(263,77,15,paper,teal,2)+dyn(263,82,k?'四':'三',23)),
      '右图合并 '+v+' 个转角样本。'+(k?'分区数也不同，不能只归因于转动。':v===1?'两边都只保留一张。':'同一分区下观察边界清晰度变化。'),
      '观察栏可记录静止时边界清楚、快速转动时看起来模糊。比较转动的影响应保持同一陀螺和观察条件。'];
  });
  drawLab('physics.choose-between-heat-explanations-from-a-specific-heat-remeasurement','温升是否必须伴随比热容下降','拖动复测值，看差值落在不确定范围内还是外面。图用归一化示例，判别带为 ±3，温升已经记录。',[
    R('摩擦后相对值',90,110,99),C('能量记录',['持续做功','未记录'])],(v,k)=>{
    const x=40+8.5*(v-90),close=abs(v-100)<=3;
    return [bench(217,ice)+dyn(125,36,'摩擦前比热容记为 100',201)+b(99.5,48,51,43,mint,2)+
      axis(40,73,20,8.5)+l(125,49,125,86,deep,2)+xdrag(x,65,8.5)+r(3,j=>dyn(40+85*j,102,90+j*10,38))+
      toggle(1,k,k?tag(125,122,'机械功记录缺失',154,slate):arrow([36,121],[94,121],brass)+tag(163,122,'机械功输入',120,jade))+
      readout(['复测 '+v,'差 '+(v-100),close?'判别带内':v<100?'低于区间':'高于区间']),
      '差值为 '+(v-100)+'。'+(close?'差异落在示例误差范围内，未显示明显降低。':v<100?'数值明显降低，但单次记录不能证明温升必须如此。':'复测值升高，不能支持必须下降的说法。')+
      (k?'机械能输入情况还未记录。':'另有机械功输入记录，值得追踪能量去向。'),
      '同种材料、可比条件下的前后复测能检验“必须下降”的预测。未检出差别也不等于证明二者完全相等。'];
  });
  drawLab('physics.distinguish-the-purposes-of-neutral-earth-and-metering-in-home-circuit-schematics','读图符，分清三种记录','点图符查看功能，再切换另一户模拟档案。只比较教材功能标记和同期用电记录，图中不表示接线关系。',[
    C('功能图例',['供电','保护','计量']),C('记录',['甲户','乙户'])],(v,k)=>{
    const e=k?48:36;
    return [three(v,(x,j)=>{
      const marks=['用电回路','保护标记','电能表'];
      return dyn(x,37,marks[j],88)+
        (j===0?lamp(x,78,1.48,!k):j===1?at(x,76,p('M0-26L24-17V2Q20 19 0 28Q-20 19-24 2V-17Z',teal,slate)+
         stroked('M-10 0L-2 7L11-9',paper,3)):b(x-40,55,80,46,slate)+tile(x-34,62,68,31,e+' kWh',mint,ink,14))+
        footer(x,[k?'图标熄灭':'图标发亮','两户相同',charName(k)+'户本期'][j],92,v===j?jade:slate);
    }),['灯图'+(k?'熄灭':'发亮')+'只记录当前状态，不能据此求本期用电量，也不能判断是否已隔离。','两户保护标记相同，只能说明有这项标注，不能说明耗电量相同。','同期电量为 '+e+' kWh，另一户为 '+(k?36:48)+' kWh，相差 12 kWh。'][v],
      '按教材图例，保护接地不承担正常负载回流，计量与保护分工不同。任何图纸标记都不能据以推断实物可以接触。'];
  });
  drawLab('physics.suke8-lower-model','把桥长换成厘米再缩尺','拖动桥端检查模型长度。切换比例和核查方式，可从模型反推原桥。图尺标的是模型厘米数。',[
    R('模型长度',10,50,40,' cm',5),C('比例',['1∶200','1∶300']),C('核查方式',['核对 80 m','反推原长'])],(v,k,q)=>{
    const m=k?300:200,w=v*3.6,h=8000/m,X=33+w;
    return [bench(217,sky)+b(23,94,204,37,pool,5)+swell(30,101,12)+
      r(2,j=>b(30+j*w,59,6,56,slate,1))+stroked('M33 80Q'+(33+w/2)+' 9 '+X+' 80',brass,3)+
      r(7,j=>l(33+w*j/6,80-142*j/6*(1-j/6),33+w*j/6,80,brass,1.3))+l(33,80,X,80,slate,5)+
      dyn(122,35,'模型 0 – 50 cm',197)+axis(33,116,10,18)+
      (q?'':l(33+3.6*h,48,33+3.6*h,125,rose,2,'4 4'))+xdrag(X,80,3.6)+
      readout([v+' cm','× '+m,v*m/100+' m',q?'原桥长度':v===h?'刚好':v<h?'偏短':'偏长']),
      v+' cm × '+m+' = '+v*m+' cm，折合 '+v*m/100+' m。'+(q?'先还原再换米。':'红线对应 80 m 的目标，模型应约 '+fmt(h)+' cm。'),
      '模型和实物取同一单位再按倍数计算。80 m 对应 8000 cm。按 1∶300 制作的 30 cm 模型对应 90 m。'];
  });
  drawLab('physics.sk8u-astronomy-dates','哪一个候选年份仍符合记载','点选两条虚拟推算记录。逐步补上史书中的地点、季节，观察候选是否唯一。示意不对应实际断代。',[
    C('史料线索',['只知日食','加地点','再加时节']),C('查推算',['甲年','乙年'])],(v,k)=>{
    return [twin(k,(x,j)=>{
      const hit=v<2||j===0;
      return b(x-72,21,144,86,night,7)+specks(48,x-65,29,120,59)+d(x,64,21,gold)+d(x+(j?7:-9),62,20,dark)+
        dyn(x,38,charName(j)+'年 · 同地'+(j?'秋':'春'),127,paper)+
        stamp(x+46,69,hit)+footer(x,hit?'仍符合':'时节不符',129,hit?jade:rose);
    },1),charName(k)+'年推算为本地'+(k?'秋':'春')+'季日食。'+(v===2?'史料又记春季，两个候选中仅甲符合。':'只凭'+(v?'日食和地点':'曾有日食')+'不能在这两个年份间取舍。'),
      '史书记录与计算结果是不同类型的资料。交叉核对地点、日期和其他记录，一组候选的筛选结果仍受资料完整性限制。'];
  });
  drawLab('physics.suke9-lower-age','照明变了，机器动力也变了吗','点选年表前后两帧，再切换能查到的车间档案。情景为虚构档案，照明与机器分别核查。',[
    C('年表',['甲年','乙年']),C('资料',['只给照明事件','有机器说明'])],(v,k)=>{
    const show=!v||k;
    return [bench(217,ice)+b(35,43,171,72,paper,7)+
      at(73,80,d(0,0,24,slate)+r(6,j=>seg([0,0],polar([0,0],21,60*j+v*20),smoke,3))+d(0,0,5,gold))+
      (k?l(88,80,126,80,teal,6)+d(94,80,6,orange,deep,1):'')+
      (show?v?b(108,66,43,29,teal,6)+dyn(130,85,'电机',36,paper):
        b(111,63,32,36,brass)+b(119,46,9,22,slate)+cloud(121,47,.6):stamp(129,81,null))+
      toggle(0,v,l(179,31,179,56,slate,2)+lamp(179,70,1.12,!!v))+
      r(2,j=>tap(0,j,tag(77+j*95,126,charName(j)+'年',79,j===v?jade:slate)))+
      readout([v?'电灯普及':'引入蒸汽机','动力资料',show?v?'电动机':'蒸汽机':'未注明']),
      (v?'乙年电灯普及。':'甲年开始引入蒸汽机。')+(k?'补充说明指出机器由蒸汽机驱动改为电动机驱动。':'照明普及时间不能直接证明车间机器的动力来源已改变。'),
      '年表先后支持事件顺序。要判断动力来源改变，还需同一车间前后设备的动力说明。'];
  });
  drawLab('physics.suke8-lower-evolution','给宇宙年龄的估计找复核依据','点选两份资料，比较观测来自同一批还是另一批。星系图和谱线条纹仅示观测类型，不用于反算年龄。',[
    C('资料来源',['同一批资料','独立校准资料']),C('观测图',['星系位置','谱线'])],(v,k)=>{
    return [halves(dark,night)+r(2,j=>{
      const z=j*v,x=97+j*166;
      return toggle(0,v,dyn(x,36,j?'复核样本':'原样本',127,paper)+specks(75,x-70,42,138,64)+
        (k?r(30,i=>b(x-60+4*i,57,4,32,['#ae9cdb',blueSteel,teal,leaf,gold,orange][Math.floor(i/5)],0))+
          r(5,i=>l(x-51+i*23+(z?i*2:0),57,x-51+i*23+(z?i*2:0),89,dark,2)):r(4,i=>
           at(x-47+i*29,74+sin(110*i+z*72)*15,oval(0,0,18,7,'#ffe2a844')+oval(0,0,12,4,'#fff8')+d(0,0,3,paper),1,i*43+30*z)))+
        footer(x,z?'批次 B':'批次 A',102,z?jade:slate));
    }),'约 138 亿年是模型结合观测给出的估计。当前核对'+(k?'谱线':'星系观测')+'，'+(v?'独立批次能补充交叉检验。':'重复引用同一批资料不能充当独立观测。'),
      '距离与谱线等观测可用来检验演化模型。单位“亿年”和约数都要保留，不应改写成精确到年的日期。'];
  });
  const wagon=(x,y,w=34,c=jade,train=false)=>at(x,y,b(-w,-19,w,13,c,3,ink,1.25)+
    (train?r(4,i=>b(-w+4+i*(w-8)/4,-17,(w-10)/5,6,sky,1)):hatch(-w+4,-30,w-8,11,warm))+
    r(2,j=>d(-w+7+j*(w-14),-5,5,ink)+d(-w+7+j*(w-14),-5,2,paper))+l(0,-20,0,-6,orange,2.2));
  drawLab('physics.extrapolate-cart-resistance-with-matched-entry-speed','入口同速后，阻力小能多走多远','拖动乙车位置，反看入口速度。两次取相同小车，甲、乙减速度大小为 2、1 m/s²。点乙轨道下方标注切换理想情形。',[
    R('乙入口速度',2,5,3,' m/s',.5),C('乙轨道',['有阻力','水平合力为零'])],(v,k)=>{
    const P=q=>[96+17*(k?2.5*q:q*q/2),110],a=k?2.5*v:v*v/2;
    return [b(17,17,326,122,ice,8)+r(2,j=>{
      const y=63+j*57,x=96+17*(j?a:2.25),speed=j?v:3;
      return dyn(54,y-22,charName(j)+' · '+speed+' m/s',72)+axis(96,y,13,17)+
        l(96,y,x,y,j?jade:ochre,4)+l(96,y-29,96,y+8,slate,1.7)+
        (j?dragPath(v,P,2,5,6,wagon(x,y,30,jade)+gripAt([x,y-12])):wagon(x,y,30,brass))+
        (j?toggle(1,k,dyn(213,137,k?'2.5 s 后仍运动':'乙停止距离',153)):dyn(239,y-20,'甲停止距离',139))+
        dyn(54,y+1,fmt(j?a:2.25,3)+' m',74);
    }),k?'乙水平合力为零，保持 '+v+' m/s。经过 2.5 s 走过 '+a+' m，这不是停止距离。':
      '甲滑行 2.25 m，乙滑行 '+fmt(a,3)+' m。'+(v===3?'入口均为 3 m/s，减速度较小的乙滑得更远。':'入口速度不同，不能将距离差全部归因于阻力。'),
      '同一斜面同高度由静止释放，可使入口速度一致。恒减速示例中，停止距离等于初速平方除以两倍减速度大小。无水平合力时不会自行停下。'];
  });
  drawLab('physics.align-timing-events-with-distance-markers-when-measuring-average-cart-speed','计时停止的瞬间，车头在哪','拖动车身逐帧读时，再选待核的停止事件。图中匀速小车长 0.2 m，A、B 相距 1.2 m。',[
    R('录像时刻',1.2,4,3.6,' s',.2),C('记录终点',['车头到 B','车尾到 B'])],(v,k)=>{
    const x=75+85*(v-1.2),targetX=k?313:279;
    return [b(17,17,326,122,ice,8)+l(36,83,333,83,grey,4)+
      r(2,j=>l(75+204*j,43,75+204*j,95,rose,1.6,'4 3')+dyn(75+204*j,36,j?'B':'A',33))+
      dyn(177,36,'录像 '+v.toFixed(1)+' s',144)+l(75,102,targetX,102,jade,3)+
      tap(1,k?0:1,dyn(182,127,(k?'车尾到 B · 4.0':'车头到 B · 3.6')+' s',248))+
      shade(.33,wagon(targetX,83,34,orange))+xdrag(x-17,68,85,wagon(x,83)),
      '录像时刻 '+v.toFixed(1)+' s，车头自 A 前进 '+fmt((v-1.2)*.5)+' m。'+(k?'等车尾到 B 计时 2.8 s，车头还走了车长。仍用 1.2 m 除以这段时长 会低估。':'车头从 A 到 B 用 3.6 − 1.2 = 2.4 s，平均 0.50 m/s。'),
      '固定追踪车头或车尾的同一点，由两事件之间的路程除以对应时长。车头与车尾混用时，需重新核对路程。'];
  });
  drawLab('physics.sk8u-train-exit','车头离桥与整列离桥','拖动车身，检查车尾是否离桥。模拟列车长 150 m，匀速 20 m/s。点桥梁更换桥长。',[
    R('车头路程',0,650,450,' m',25),C('桥长',['450 m','500 m'])],(v,k)=>{
    const h=k?500:450,w=.38*h,x=81+.38*v;
    return [b(17,17,326,122,sky,8)+b(20,101,320,32,pool,6)+swell(31,114,19)+
      toggle(1,k,b(81,81,w,10,slate,2)+r(3,j=>b(81+j*w/2-5,91,10,33,blueSteel,2)))+
      r(2,j=>l(81+j*w,42,81+j*w,87,brass,1.8,'4 3'))+dyn(172,36,'桥长 '+h+' m · '+fmt(v/20)+' s',254)+
      tag(177,115,v<h?'车头未到桥尾':v<h+150?'车尾仍在桥上':'车尾已到或越过',165)+xdrag(x-28.5,69,.38,wagon(x,81,57,jade,true)),
      '车头前进 '+v+' m，车尾相对桥头 '+(v-150)+' m。车头过桥需 '+h/20+' s，整列过桥需走 '+(h+150)+' m，计 '+(h+150)/20+' s。',
      '从车头上桥计起，车尾离桥时车头已多走一个车长。若截至车头到达桥尾，只计桥长。'];
  });
  // A planar water boundary. Find the crossing directly from Snell's law
  // with both endpoints fixed. A vertical interface swaps the two axes.
  const crossWater=(P,E,level,vertical=false)=>{
    if(vertical){
      const swap=([x,y])=>[y,x];
      return swap(crossWater(swap(P),swap(E),level));
    }
    const w=E[0]-P[0],a=P[1]-level,h=level-E[1];
    let lo=0,hi=w;
    for(let i=0;i<34;i++){
      const x=(lo+hi)/2;
      if(4*x/3/Math.hypot(x,a)>(w-x)/Math.hypot(w-x,h))hi=x;else lo=x;
    }
    return [P[0]+(lo+hi)/2,level];
  };
  const poolScene=(y,x=17,w=217)=>bench()+b(x,y,w,139-y,'#1f6b96',5)+l(x,y,x+w,y,glass,1.4);
  const viewing=(O,k=1)=>at(...O,oval(0,0,11,6,paper,ink,1.3)+glint(-4,1,4),k,-20);
  const apparent=(P,Q,E)=>[P[0],Q[1]+(Q[0]-P[0])*(Q[1]-E[1])/(E[0]-Q[0])];
  drawLab('physics.distinguish-revealing-a-coin-by-lifting-the-eye-from-refraction-at-a-water-surface','光路能越过杯沿吗','拖动右侧眼点，点杯内切换有水或无水。金线若停在杯壁，虚线部分只是假想直线。',[
    R('眼点高度',0,4,1,' 格'),C('杯中',['无水','加水'])],(v,k)=>{
    const O=[54,120],E=[211,44-6*v],Q=k?crossWater(O,E,78):O,wall=145;
    const H=[wall,mix(Q,E,(wall-Q[0])/(E[0]-Q[0]))[1]],yes=H[1]<64;
    return [bench()+toggle(1,k,b(31,78,114,48,k?'#1f6b96':slate,1)+wire([[31,64],[31,126],[145,126],[145,64]],sky,3))+
      (k?l(31,78,145,78,paper,1.3)+ray(O,Q,moon):'')+
      (yes?ray(Q,E):ray(Q,H)+seg(H,E,grey,1.5,'3 4'))+oval(...O,12,4,gold,brass)+
      viewing(E)+vdrag(211,E[1]+15,-6)+readout([k?'水面折射':'直线追迹',yes?'越过杯沿':'被杯沿挡住',yes?'可见':'不可见']),
      '眼点第 '+v+' 格，'+(k?'光从水下到空气改变方向，':'空气中按直线传播，')+(yes?'此路径能到眼点。':'此路径被杯壁挡住。')+'底部硬币未动。',
      '固定眼点再加水可检查折射作用。无水时抬高眼点若变得可见，改变的是几何遮挡条件。'];
  });
  drawLab('physics.trace-two-viewing-routes-for-one-point-on-a-submerged-object','两条路线追到同一个 P','拖动眼点，分别点选经水面和侧壁的入眼方向。侧壁按极薄的平行透明壁近似，忽略壁内横移。',[
    R('眼点横移',0,6,3,' 格'),C('跟踪',['经水面','经侧面','合看'])],(v,k)=>{
    const O=[72,113],E=[171+5*v,35],a=[crossWater(O,E,70),crossWater(O,E,135,true)];
    return [poolScene(70,26,109)+l(135,70,135,135,glass,1.5)+r(2,j=>{
      const Q=a[j],c=j?moon:gold;
      return tap(1,j,shade(k===2||k===j?1:.27,rays([O,Q,E],c)+seg(Q,mix(E,Q,1.52),paper,1.4,'3 4')+d(...Q,5,c))+d(...Q,14,'transparent'));
    })+siteTag(...O,'P',brass)+viewing(E)+xdrag(E[0],E[1]+16,5)+proofBox(291,34,1,['经水面','经侧面','合看'],k,92),
      '横移 '+v+' 格。'+['金线穿过上表面。','青线经侧面出射。','两条折线路径来自同一 P。'][k]+'眼点相同，入眼方向不同。虚线是向后追踪。',
      '从各自的出射方向倒查水面或侧面，再核对水内路径。两个视方向不意味着水中有两个实物。'];
  });
  const virtualDepth=(id,angle)=>{
    drawLab(id,angle?'视深随观察方向改变吗':'实际 32 cm，看起来有多深','金点是实物 O，白圈是折射线反向延长的轴上交点 P。拖动金色标记。图为两侧对称光路。',[
      angle?R('水中入射角',5,40,30,'°',5):R('实际深度',16,40,32,' cm',2),
      C('延长线',['显示','隐藏'])],(v,k)=>{
      const a=angle?v:5,s=asin(4*sin(a)/3),D=angle?32:v,h=D*1.5,z=D*tan(a)/tan(s),y=72;
      const O=[124,y+h],I=[124,y+z*1.5],Q=j=>[124+j*h*tan(a),y];
      const A=angle?j=>[124+h*tan(j),y]:j=>[124,y+1.5*j];
      return [poolScene(y)+l(124,28,124,136,smoke,1,'4 3')+
        [-1,1].map(j=>{
          const E=polar(Q(j),48,-90+j*s);
          return rays([O,Q(j),E],[moon,gold])+(!k?seg(Q(j),I,paper,1.5,'3 3'):'');
        }).join('')+ball(...O,4,gold)+(!k?d(...I,4,'none',paper,1.6):'')+
        (angle?dragPath(v,A,5,40,7):vdrag(84,O[1],1.5,l(84,O[1],119,O[1],paper,1.4)))+
        readout(['水中 '+a+'°','实 '+D+' cm',k?'隐藏像点':'视 '+mini(z)+' cm',k?'观察实线':'浅 '+mini(D-z)+' cm']),
        '实际深度 '+D+' cm，水内角 '+a+'°。'+(k?'看实线离开水面后怎样偏转。':'对称反向延长线给出的视深约 '+mini(z)+' cm。')+(angle?'换方向时物点不变。':'近轴估算约为实深的 3/4，即 '+D*.75+' cm。'),
        '水到空气的折射线偏离法线。虚线交点不是光真正发出的地方。按近轴估计，32 cm 看成约 24 cm，浅约 8 cm。'];
    });
  };
  virtualDepth('physics.check-apparent-depth-by-tracing-refracted-rays-back-to-a-shallower-virtual-position',true);
  virtualDepth('physics.jiaoke8-upper-depth',false);
  const dualPool=(id,cloudy)=>{
    drawLab(id,cloudy?'云在水中，砖也在水中吗':'倒影和水底石子分别怎么入眼','拖动眼点。点选两件物体分别检查路径。虚线是空气中出射光的反向延长，点位示意取一条代表光线。',[
      R('观察位置',0,6,3,' 格'),C('追光',cloudy?['云','彩砖','合看']:['树梢','石子','合看'],2)],(v,k)=>{
      const A=[58,39],O=[87,125],E=[177+6*v,38],I=[58,117],R=mix(I,E,39/79),Q=crossWater(O,E,78),Z=apparent(O,Q,E);
      return [poolScene(78)+shade(k===1?.25:1,rays([A,R,E],gold)+seg(R,I,gold,1.4,'3 4')+d(...I,4,'none',gold,1.3))+
        shade(k===0?.25:1,rays([O,Q,E],moon)+seg(Q,Z,paper,1.5,'4 3')+d(...Z,4,'none',paper,1.3))+
        tap(1,0,cloudy?cloud(58,45,.87):l(58,74,58,40,rock,4)+leafBlade(58,62,.78,0,lime))+
        tap(1,1,cloudy?b(77,121,20,8,orange):oval(...O,11,5,paper))+viewing(E)+xdrag(E[0],53,6)+
        readout([k===1?'水下物':cloudy?'云的倒影':'树的倒影',k===0?'反射':k===1?'折射':'金线反射',k===2?'青线折射':'眼位 '+v]),
        '眼位 '+v+'。'+['金线在空气一侧折返，倒影按水面作对称。','青线从水中穿出，往回看时视位置偏浅。','同一水面上，金线发生反射，青线从水中折射出来。'][k],
        '按光来到界面前后所处的介质分类。虚线用于追踪视方向，真实物点不随观察位置移动。'];
    });
  };
  dualPool('physics.distinguish-surface-reflection-from-refraction-of-submerged-object-in-one-view',false);
  dualPool('physics.r835.015',true);
  drawLab('physics.predict-a-bottom-spot-shift-from-the-replaced-air-column','只改变水位，光斑往哪移','拖动水面，观察杯底圆点相对初始空心点的横移。使用题设的近似斜率，竖向 1 cm 对应空气横移 0.8、水中 0.5 cm。',[
    R('升高水面',0,4,2,' cm'),C('来向',['右上','左上'])],(v,k)=>{
    const s=k?1:-1,y=94-11*v,P=[124-38*s,28],Q=[P[0]+s*(y-28)*.8,y],O=[Q[0]+s*(127-y)*.5,127],F=[P[0]+s*69.3,127];
    return [poolScene(y)+rays([P,Q,O],[gold,moon])+l(29,127,222,127,grey,1.4)+d(...F,6,'none',paper,1.6)+
      d(...O,4,gold)+vdrag(214,y,-11)+readout(['替换 '+v+' cm','空 '+fmt(.8*v)+' cm','水 '+fmt(.5*v)+' cm',(v?k?'左':'右':'移')+' '+fmt(.3*v)+' cm']),
      '新增水段相同竖直高度下少向'+(k?'右':'左')+'走 '+fmt(.3*v)+' cm。'+(v?'底部光斑向'+(k?'左':'右')+'移。':'初始位置重合。'),
      '保持来光方向和杯底不变。只比较被替换的那一段，水中方向更接近法线，所以横移减小。'];
  });
  const planeSlab=(id,split)=>{
    drawLab(id,split?'回到空气与进入水中':'在第二个交点重新标入射线','拖动来光起点，点选分段。只画主要路径，介质边界上法线彼此平行。',[
      R('入射角',10,65,45,'°',5),C('选段',split?['水面反射','进入水中','平行玻璃板']:['甲','乙','丙'],1)],(v,k)=>{
      if(split&&k<2)return [...branches(v,k,['甲','乙'],65),'折射线跨入另一介质。改看玻璃板时有两次跨界。'];
      const w=asin(sin(v)/1.5),P=[86,56],Q=[86+42*tan(w),98],A=a=>polar(P,35,-90-a),B=polar(Q,35,90-v),pts=[A(v),P,Q,B];
      return [bench()+b(18,56,215,42,indigo,1)+l(86,23,86,88,paper,1,'4 4')+l(Q[0],67,Q[0],134,paper,1,'4 4')+
        r(3,j=>shade(split||k===j?1:.37,ray(pts[j],pts[j+1],[gold,moon,rayOrange][j])))+
        dragPath(v,A,10,65,11)+r(3,j=>dyn(195,42+39*j,charName(j),34,paper))+
        readout(['甲 '+v+'°','乙 '+mini(w)+'°','丙 '+v+'°','两次跨界']),
        '甲与第一法线夹角 '+v+'°，玻璃内约 '+mini(w)+'°，出射角 '+v+'°。'+(split?'进入和离开各一次。':['甲是第一面入射线。','乙先是第一面折射线，随后是第二面入射线。','丙是回到空气的出射线。'][k]),
        '玻璃折射率取 1.5。同一条玻璃内的光线连接两个真实交点，第二个入射角应相对第二条法线量。'];
    });
  };
  planeSlab('physics.jiaoke8-upper-boundary',true);
  planeSlab('physics.use-the-interior-ray-as-the-incident-ray-at-the-second-face',false);
  drawLab('physics.align-object-lens-and-screen-centres-before-reading-image-position','先让三只中心回到同一高度','拖动光屏中心后再改变水平屏距。光轴高 12 cm，像距为 12 cm。只画物体中心发出的两条代表光线。',[
    R('屏中心高度',8,15,9,' cm'),R('水平屏距',5,15,9,' cm')],(v,s)=>{
    const x=120+6*s,y=78+(12-v)*6,blur=25*abs(1-s/12),h=12-v;
    return [bench()+l(30,78,225,78,smoke,1.4,'3 4')+oval(120,78,7,43,blueSteel,moon)+stave(48,94,32,gold)+
      r(2,j=>rays([[48,78],[120,53+50*j],[x,78+(j?25:-25)*(1-s/12)]],j?moon:rayOrange))+
      l(x,y-35,x,y+35,paper,4)+l(x,78-blur,x,78+blur,gold,6)+d(48,78,3,paper)+vdrag(x+10,y,-6)+
      readout(['物 12 cm','镜 12 cm','屏 '+v+' cm',v===12?s===12?'居中且清晰':'中心已对齐':(h>0?'升 ':'降 ')+abs(h)+' cm']),
      '将屏中心'+(h===0?'保持在 12 cm':(h>0?'升高 ':'降低 ')+abs(h)+' cm')+' 即可等高。屏距 '+s+' cm，'+(s===12?'中心光束在屏上会聚。':'中心光束在屏处尚有宽度，调到 12 cm 检查会聚。'),
      '物高、镜高和屏高决定对中。物距和焦距都固定时，还需在水平方向找清晰像。'];
  });
  drawLab('physics.align-source-lens-and-screen-centers-before-interpreting-a-missing-image','屏上接不到像，先看物距','拖动右侧光屏寻找会聚点。保持中心等高，切换物距。只追踪轴上点，虚线表示出射光反向延长。',[
    R('屏距',3,17,5,' cm'),C('物距',['焦外 12 cm','焦内 4 cm'])],(v,k)=>{
    const X=122,x=X+6*v,u=k?24:72,a=k?-72:72,O=[X-u,77],I=[X+a,77];
    return [bench()+l(24,77,229,77,smoke,1.3,'3 3')+oval(X,77,6,43,blueSteel,moon)+
      r(2,j=>d(X-36+j*72,77,3,paper)+dyn(X-36+j*72,94,'F',18,paper))+
      r(2,j=>{const h=j?16:-16,Q=[X,77+h],R=[x,77+h*(1-6*v/a)];return rays([O,Q,R],j?gold:moon)+(k?seg(Q,I,smoke,1.3,'3 4'):'');})+
      ball(...O,5,gold)+(k?d(...I,4,'none',paper,1.4):'')+l(x,35,x,121,paper,3)+xdrag(x,119,6)+
      readout(['焦距 6 cm','物距 '+u/6+' cm','屏距 '+v+' cm',k?'虚像':v===12?'正好会聚':v<12?'屏偏近':'屏偏远']),
      '光屏距镜 '+v+' cm。'+(k?'焦内物点发出的光经透镜后发散，反向延长在物侧相交，移动光屏无法接到这个虚像。':
        '物在两倍焦距处，实像在另一侧 12 cm。'+(v===12?'两条光线在屏上相交。':'移动搜索范围覆盖会聚处。')),
      '先确认物、镜、屏中心与有效入光范围，再看物距是否允许形成实像。亮斑本身不足以证明找到了清晰像。'];
  });
  const pinholeRay=(A,O,B,c,hit=true)=>ray(A,O,c)+ray(O,B,c)+ball(...A,4,c)+(hit?d(...B,4,c):d(...B,4,'none',grey,1.5));
  const hole=()=>l(125,21,125,74,smoke,4)+l(125,82,125,135,smoke,4)+l(25,78,224,78,grey,1,'4 4');
  drawLab('physics.jiaoke8-upper-pinhole','让上端的光穿过小孔','拖动物体和屏改变距离。物高 4.2 格，物和屏互相平行。切换水平截面核对左右。',[
    R('物到孔',6,14,10,' 格'),R('屏到孔',6,14,10,' 格'),C('截面',['竖直','水平'])],(v,k,h)=>{
    const x=125-6*v,y=125+6*k,H=12.6,D=H*k/v;
    return [bench()+hole()+l(y,36,y,120,paper,3)+stave(x,78+H,H*2,moon)+at(y,78-D,stave(0,0,2*D,moon),1,180)+
      pinholeRay([x,78-H],[125,78],[y,78+D],rayOrange)+pinholeRay([x,78+H],[125,78],[y,78-D],moon)+
      (h?arrow([91,35],[64,35],rayOrange)+arrow([162,35],[189,35],moon):arrow([101,55],[101,27],rayOrange)+arrow([149,27],[149,55],moon))+xdrag(x,118,-6)+xdrag(y,118,6,'',1)+readout(['物高 4.2 格','倍率 '+fmt(k/v),fmt(4.2*k/v)+' 格',h?'左 → 右':'上 → 下']),
      '像高约 '+fmt(4.2*k/v)+' 格。红点从'+(h?'左到右，水平截面图上方代表左侧':'上端经过孔到达下方')+'。'+(v===k?'到孔等距，像与物等大。':'大小比等于屏距与物距之比。'),
      '同种均匀介质中光沿直线传播。各点的光经过孔后交叉，屏上得到倒立的实像。用同一方向比较，左上变右下。'];
  });
  drawLab('physics.pinhole-map-ray-endpoints-to-the-limited-receiving-screen','有限的屏能接到哪些点','拖动接收屏的上边缘，切换屏高。以小孔水平线为 0 cm，向上为正，端点计入。',[
    R('屏上沿',0,5,4,' cm'),R('接收屏高',3,8,6,' cm')],(v,k)=>{
    const a=[-3,-1,4],names=['甲','乙','丙'],ok=n=>n<=v&&n>=v-k;
    return [bench()+hole()+l(209,78-7*v,209,78-7*v+7*k,paper,4)+
      a.map((n,j)=>pinCopy(n,j)).join('')+vdrag(220,78-7*v,-7)+
      readout(['上沿 '+v+' cm','下沿 '+(v-k)+' cm','接到 '+a.filter(ok).length+' 点',a.map((n,j)=>ok(n)?names[j]:'').join('')||'无']),
      '接收范围 '+(v-k)+' 至 '+v+' cm。'+a.map((z,j)=>names[j]+' 落在 '+z+' cm').join('，')+'。可接到 '+a.filter(ok).length+' 点。',
      '上方物点落向下方，反之亦然。三点中最高 +4 cm，最低 −3 cm，至少需要 7 cm 高且位置合适的屏。'];
    function pinCopy(n,j){
      return dyn(29,82+7*n+(j===0?-4:0),names[j],21,paper)+pinholeRay([41,78+7*n],[125,78],[209,78-7*n],[gold,moon,rayOrange][j],ok(n));
    }
  });
  drawLab('physics.sk8u-mohist-image','古图上的树为何头朝下','拖动树顶，点选要追踪的端点。屏与树到孔的距离相同，根和梢分别追线。',[
    R('树梢高于孔',1,6,4,' 格'),C('光线',['树梢','树根','两端'],2)],(v,k)=>{
    const h=v*6,plant=l(0,19,0,-h,rock,4)+polygon([[-15,5],[0,-h],[15,5]],leaf,lime,1);
    return [bench()+hole()+at(47,78,plant)+l(203,29,203,128,paper,3)+at(203,78,plant,1,180)+
      r(2,j=>{const y=j?19:-h;return shade(k===2||k===j?1:.12,pinholeRay([47,78+y],[125,78],[203,78-y],j?moon:gold));})+
      vdrag(47,78-h,-6)+readout(['高出 '+v+' 格',k===1?'根像在上':'梢像在下','倒立实像']),
      '树梢高出孔 '+v+' 格，像点低于孔 '+v+' 格。'+['上端光线斜向下。','下端光线斜向上。','两端光线在孔处交叉。'][k],
      '沿直线过孔，方向不在孔处拐弯。原图向上的箭头，投影后朝下。'];
  });
  drawLab('physics.sk8u-model-ray','看箭头，再反向追线','上下拖动中间光线，比较两组箭头方向，点选是否平行。虚线只用来寻找光源。',[
    R('中线高度',1,5,3,' 格'),C('光束',['点源发散','平行'])],(v,k)=>{
    const y=78+8*(3-v),O=[39,y];
    return [bench()+r(3,j=>{
      const A=[105,y+(j-1)*(k?30:11)],B=[219,y+(j-1)*30];
      return seg(k?[39,B[1]]:O,A,grey,1.55,'4 3')+ray(A,B,[moon,gold,rayOrange][j]);
    })+(k?'':ball(...O,7,gold))+vdrag(105,y,-8)+
      readout(['中线 '+v+' 格',k?'平行光':'向外发散',k?'无近交点':'反向相交']),
      '中线第 '+v+' 格，箭头指向右侧。'+(k?'三条线互相平行，在图内不能找到共同发光点。':'反向追线回到同一点，符合点光源发散模型。'),
      '实线带箭头表示光的传播方向，反向延长线不表示又有光往回走。'];
  });
  drawLab('physics.trace-two-perpendicular-mirror-reflections-and-keep-return-direction-distinct-from-ray-position','在直角反光片上反射两次','拖动入射高度，点选一步或两步。镜面相互垂直，两条白虚线分别垂直于对应镜面。',[
    R('离中线',1,5,2,' 格'),C('追迹',['第一次','两次'],1)],(v,k)=>{
    const h=9*v,A=[35,78-h],Q=[188-h,78-h],P=[188-h,78+h];
    return [bench()+wire([[133,23],[188,78],[133,133]],sky,4)+l(33,78,191,78,blueSteel,1,'4 4')+
      lineAB(Q,-45,24,paper)+ray(A,Q)+ray(Q,P,moon)+(k?lineAB(P,45,24,paper)+ray(P,[35,78+h],rayOrange):'')+
      vdrag(...A,-9)+readout(['入射角 45°',k?'向左返回':'向下传播',k?'相隔 '+2*v+' 格':'先转 90°']),
      '入射线在中线以上 '+v+' 格。'+(k?'第二次反射后沿反方向平行返回，两线相隔 '+2*v+' 格。':'第一次在斜镜反射，向下到第二面。'),
      '每次以该点的法线量角。两次反射让方向反转，光线未必沿原线返回，亮点来自入射光。'];
  });
  const tower=(x,y,h)=>at(x,y,b(-14,-52,28,52,ochreLight,1,brass)+polygon([[-19,-51],[0,-72],[19,-51]],jade,slate)+
    d(0,-37,10,paper,slate)+stroked('M-5-38L0-37V-44',slate,2)+b(-5,-16,10,16,brass,1),h/72);
  drawLab('physics.infer-camera-distance-changes-from-constant-focal-length-framing','同一座钟楼能占多高','拖动右图取景距离，保持同一焦距和画幅。远景投影按占高与距离成反比示意，观察裁切能否干扰判断。',[
    R('右图距离',2,8,8,' 份'),C('右图',['原片','裁切后放大'])],(v,k)=>{
    const n=2/v*(k?1.5:1);
    return [halves(ice,mint)+r(2,j=>{
      const x=97+166*j,h=j?n:.5;
      return b(x-61,25,122,76,sky,1,slate)+tower(x,99,72*Math.min(h,1))+axis(x-58,114,6,18)+
        dyn(x,135,charName(j)+' · '+fmt(h*100)+'%',147)+(j?xdrag(x-58+(v-2)*18,114,18):d(x-22,114,5,ink));
    }),'甲距 4 份，乙距 '+v+' 份。'+(k?'乙裁切放大后推算占高 '+fmt(n*100)+'%，不宜直接据图高判断。':'乙占高约 '+fmt(n*100)+'%，'+(v>4?'乙更远。':v<4?'乙更近。':'距离相同。')),
      '未经裁切且条件一致，远处的同一物体占画面比例较小。正对展板后退可拍入更大范围。'];
  });
  drawLab('physics.separate-optical-zoom-from-enlarging-a-digital-crop','放大后多了细节吗','拖动倍率，再点取景框切换方式。示意一对靠得很近的条纹，像素格代表采样区域，不代表实际相机规格。',[
    R('线性放大',1,3,2,' 倍'),C('方式',['镜组变焦','裁切放大'])],(v,k)=>{
    return [bench(217,ice)+toggle(1,k,b(36,28,180,99,dark,6)+b(47,37,158,80,sky,1)+
      (k?b(126-6*v,37,12*v,80,blueSteel,0):r(2,j=>b(126+(j-.5)*7*v-4,37,8,80,slate,0)))+
      r(Math.floor(12/(k?v:1))+1,j=>l(54+12*(k?v:1)*j,37,54+12*(k?v:1)*j,117,'#ffffff9a',.8))+
      r(Math.floor(6/(k?v:1))+1,j=>l(47,41+12*(k?v:1)*j,205,41+12*(k?v:1)*j,'#ffffff9a',.8)))+
      xdrag(49+77*(v-1),127,77)+readout([k?'旧图裁切':'改变焦距',v+' 倍',k?'取 1/'+v*v+' 面积':'重新采样']),
      '放大 '+v+' 倍。'+(k?'原来同一块模糊像素被放大，未取得新的场景细节。':'光学像在感光面上的线性尺寸随倍率改变，细节能否分辨还受镜头和采样限制。'),
      '截取中央四分之一面积可把宽高各放大到两倍显示。仅改变显示大小不保证分开原来未分辨的线。'];
  });
  drawLab('physics.trace-a-camera-sensor-image-separately-from-the-screen-display-signal','从倒立实像到屏上图像','点选感光面或处理后的画面。拖动发光箭头上端，比较透镜两侧与显示端的朝向。',[
    R('物高',2,6,5,' 格'),C('展示',['感光面','显示端'])],(v,k)=>{
    const h=7*v;
    return [bench()+stave(45,83,h,gold)+oval(150,83,6,41,blueSteel,moon)+l(32,83,220,83,grey,1,'3 4')+
      l(202.5,39,202.5,123,paper,3)+rays([[45,83-h],[150,83],[202.5,83+h/2]],gold)+
      rays([[45,83-h],[150,83-h],[202.5,83+h/2]],moon)+at(202.5,83,stave(0,0,h/2,rayOrange),1,180)+vdrag(45,83-h,-7)+
      toggle(1,k,b(254,29,75,80,dark,7)+at(291,72,stave(0,0,k?h*.84:h/2,k?moon:rayOrange),1,k?0:180)+footer(291,k?'显示端':'感光面',87)),
      '物高 '+v+' 格，图中感光面上的像高 '+v/2+' 格。'+(k?'转成信号并处理后可正立显示。':'薄透镜使光会聚成倒立、缩小的实像。'),
      '感光器件先接收光学像，再经电信号处理送到屏幕。显示方向不能直接说明感光面上的成像方向。'];
  });
  const gallery=(id,lit)=>{
    drawLab(id,lit?'一只灯能有多少个像':'镜廊的下一层在哪里','拖动镜间灯，点选镜面或改变展示阶数。按两面平行理想镜展开，只列低阶虚像，实际可见数还受视野限制。',[
      R('灯距左镜',2,8,4,' 格'),R('展开阶数',1,3,lit?2:3),C('镜面',['相对两面','仅左面'])],(v,z,k)=>{
      const x=160+4*v;
      return [b(17,17,326,122,dark,8)+b(160,44,40,63,slate,1)+r(2,j=>toggle(2,k,l(160+40*j,38,160+40*j,105,k&&j?grey:moon,3,k&&j?'4 4':'')))+
        r(k?1:2*z,j=>{
          const n=Math.floor(j/2)+1,a=n*40+(n%2?180-x:x-180)*(j%2?1:-1);
          return shade(1-n*.16,lamp(180+(j%2?a:-a),74,.74));
        })+lamp(x,74,.89)+xdrag(x,102,4)+dyn(180,33,'实际灯 1 只 · 虚像展开 '+(k?1:2*z)+' 个',274,paper)+
        dyn(180,130,k?'单镜只生成一阶像':'向两侧逐层作对称',229,moon),
        '灯距左镜 '+v+' 格。'+(k?'仅有一面镜，显示一个虚像。':'每侧展开 '+z+' 阶，画出 '+2*z+' 个虚像。')+'实物仍为一只灯。',
        '每一层由前一层再作镜面对称。照片中亮点数量还与镜面方向、遮挡、反射损失有关，不能直接当成实物数量。'];
    });
  };
  gallery('physics.distinguish-repeated-mirror-images-from-multiple-independent-light-sources',true);
  gallery('physics.jiaoke8-upper-mirrors',false);
  drawLab('physics.sk8u-cup-comparison','杯中人偶，量哪一条宽','点选距离，再拖动两帧记录之间的观察位置。人偶不变，只有两端的像宽是题给记录，中间为插值示意。',[
    R('两帧间进度',0,3,2),C('对照',['距离甲','距离乙'])],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>{
      const x=97+j*166,w=j?8-v:k?5:8;
      return dyn(x,35,(j?'观察帧':k?'距离乙':'距离甲')+' · '+w+' 格',148)+b(x-57,42,114,65,glass,8,slate)+
        oval(x,55,w*2.7,12,ochreLight)+b(x-w*5,69,w*10,33,teal,7)+r(2,i=>glint(x+(i?1:-1)*w,55,1.8))+
        axis(x-50,120,10,10)+(j?xdrag(x+5*w,85,-5):toggle(1,k,b(x-58,41,116,70,'transparent')));
    }),'当前像宽 '+(8-v)+' 格，与'+(k?'乙':'甲')+'相差 '+abs(8-v-(k?5:8))+' 格。人偶本身未改变。',
      '同一标尺上，距离甲记录为 8 格，距离乙为 5 格，乙的像窄 3 格。没有其他记录时不由这两个数推广距离规律。'];
  });
  const scopeView=(x,width,faint=false)=>d(x,75,45,slate)+d(x,75,40,faint?grey:sky)+
    r(3,j=>{const n=3-j,gap=Math.max(0,4*n-width);return b(x-17-gap,50+j*20,17,12,deep,1)+b(x+gap,50+j*20,17,12,deep,1);})+
    l(x-44,75,x-35,75,paper)+l(x+44,75,x+35,75,paper);
  drawLab('physics.telescope-evaluation-target','两支镜都瞄准同一块标牌','点击镜内图，在相同标牌上找最小还能分开的线对。图用虚拟分辨阈值模拟，不代表实际望远镜性能。',[
    C('镜头',['原镜头','改进镜头']),C('目标',['相同距离','乙目标更近'])],(v,k)=>{
    return [twin(v,(x,j)=>scopeView(x,j?k?0:3:5)+dyn(x,34,j?'改进镜头':'原镜头',114)+
      dyn(x,133,k&&j?'目标更近':'原距离',121)),(v?'改进镜头':'原镜头')+'在此图中'+(v?'底行仍有间隙。':'底行合在一起。')+(k?'乙换了更近的目标，不能把差异只归给镜头。':'同一距离、同一表，才适合比较辨认细节。'),
      '把看得更清改成相同位置下能分清的最小标记。改变距离、照度或目标大小会混入其他影响。'];
  });
  drawLab('physics.telescope-retest-evidence','松开后，镜筒偏了多少','拖动试用时长，同步查看旧、新固定方式与原标线的差距。切换目标，检查清晰度是否能横向比较。',[
    R('试用',0,5,4,' s'),C('乙目标',['同样目标','更近更亮'])],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>{
      const x=97+166*j,drift=j?v:6*v;
      return dyn(x,34,(j?'新':'旧')+' · 偏 '+drift+' 格',119)+scopeView(x,k&&j?1:4,!j||!k)+
        l(x,41,x,109,rose,1.6,'4 3')+l(x+drift,56,x+drift,95,brass,2.7)+
        (j?toggle(1,k,dyn(x,133,k?'目标改变':'同目标',104)):xdrag(x+drift,75,6));
    }),'第 '+v+' s，模拟旧支架偏 '+6*v+' 格，新支架偏 '+v+' 格。'+(k?'乙换了目标，不能直接比较画面清晰度。':'同一目标更便于核验改进。'),
      '按同样试用时长记录松开前后偏移量，重复检查固定效果。比较辨认能力还应保持同一亮度与距离。'];
  });
  drawLab('physics.separate-total-partial-and-annular-eclipse-zones-by-which-light-rays-are-blocked','遮住中心后，外圈完整吗','拖动暗盘并改变视大小。只读二维视圆盘的遮挡关系，示意图不按天体实际尺寸绘制。',[
    R('中心偏移',0,65,20,' 格',5),C('暗盘',['等大','较小','较大'])],(v,k)=>{
    const w=[34,24,40][k],what=v>=34+w?'无面积遮挡':v+34<=w?'全食':w+v<34?'环食':w+v===34?'内切瞬间':'偏食';
    return [bench()+specks(75,24,21,198,111)+d(101,78,38,'#ffd8573b')+d(101,78,34,gold)+
      d(101+v,78,w,ink,grey,.7)+xdrag(101+v,78,1)+readout(['明盘半径 34','暗盘半径 '+w,'偏 '+v+' 格',what]),
      '两盘中心相差 '+v+' 格。'+what+'。'+(what==='内切瞬间'?'两盘边缘在一点相切。':what==='环食'?'边缘仍露出完整亮圈。':'查看明盘是否还留有亮边。'),
      '暗盘完全覆盖明盘为全食。暗盘较小并完整落在明盘内部可出现环食。偏向一侧且只遮一部分为偏食。'];
  });
  drawLab('physics.sk8u-eclipse-order','哪个天体在中间','拖动月球改变它与影带的位置，再点下方选天体顺序。平行光简图只检查排列，忽略实际大小与距离。',[
    R('月球偏离',-4,4,0,' 格'),C('顺序',['日月地','日地月'])],(v,k)=>{
    const M=[k?206:121,78+10*v],E=[k?121:206,78],O=k?E:M,h=k?18:9;
    return [bench()+r(3,j=>arrow([46,49+j*29],[97,49+j*29],gold))+bulb(39,78,14)+
      b(O[0],O[1]-h,228-O[0],2*h,'#060f26b0',0)+d(...E,18,river,moon)+leafBlade(E[0],86,.63,18,lime)+
      d(...M,9,smoke,slate)+vdrag(M[0]-16,M[1],10)+readout([k?'地球居中':'月球居中',abs(v)<3?'影区相交':'已错开',k?'检查月食':'检查日食']),
      '月球偏离 '+v+' 格。'+(k?'月球在地球背光侧。':'月球在太阳与地球之间。')+(abs(v)<3?'示意中影区与目标有重叠。':'顺序合适也会因错开而未进入影区。'),
      '日食是月球遮挡日光，月食是月球运行到地球影区。仅知前后顺序不能断言一定发生食。'];
  });
  const waterside=(id,roof)=>{
    drawLab(id,roof?'屋顶的像该往哪移':'树梢与根的镜像','上下拖动金色候选点，再点选上方标记。水平水面为对称轴，每小格与上下两侧对应。',[
      R('候选点在水下',1,7,roof?4:3,' 格'),C('对照点',roof?['屋顶','阳台']:['树梢','根部'])],(v,k)=>{
      const h=roof?k?3:6:k?1:5,shape=roof?b(72,30,67,48,warm,1,slate)+r(3,j=>b(83+j*18,39,9,12,blueSteel))+
        b(68,54,75,5,brass):l(103,70,103,40,oak,4)+polygon([[82,60],[103,38],[124,60]],jade,slate);
      return [bench(217,sky)+b(17,78,217,61,pool)+shape+shade(.46,'<g transform="translate(0 156) scale(1 -1)">'+shape+'</g>')+
        l(20,78,229,78,slate,2)+r(15,j=>l(170,22+8*j,188,22+8*j,blueSteel,1.1))+
        toggle(1,k,d(103,78-h*8,5,rose,paper,1.4)+l(104,78-h*8,189,78-h*8,rose,1.3,'3 3'))+
        l(103,78+v*8,201,78+v*8,deep,1.6,'3 3')+vdrag(200,78+v*8,8)+
        readout(['上 '+h+' 格','下 '+v+' 格',h===v?'正好对称':(h>v?'下移':'上移')+abs(h-v)+' 格']),
        '原点高出 '+h+' 格，候选点在水下 '+v+' 格。'+(h===v?'上下等距。':(h>v?'向下':'向上')+'调 '+abs(h-v)+' 格方可对齐。'),
        '理想平静水面反射形成倒影。'+(roof?'越高的点，对应的像越深。':'树梢比根高 4 格，树梢的像比根的像低 4 格。')];
    });
  };
  waterside('physics.sk8u-lake-image',false);
  waterside('physics.sk8u-skyline',true);
  const shadowLamp=(id,treeMode)=>{
    drawLab(id,treeMode?'同一棵树的影与像':'遮挡物离灯越远，影子怎样变','拖动遮挡物，检查光源到顶端的直线。点下方切换条件。理想点光源，图示长度均为格。',[
      R('离灯',1,7,4,' 格'),C('图示',treeMode?['地面影子','水面倒影']:['灯高 9','灯高 6'])],(v,k)=>{
      const x=38+10*v,waterMode=treeMode&&k,H=treeMode||!k?9:6,y=129-H*10,w=3*v/(H-3),O=[38,y],B=[x,99];
      const obj=treeMode?l(x,129,x,99,oak,4)+leafBlade(x,122,.68,0,lime):d(x,103,4,ink)+stroked('M'+x+' 107v12l-6 10M'+x+' 119l6 10M'+(x-6)+' 113h12',ink,3);
      return [waterMode?poolScene(78)+at(0,-51,obj)+shade(.5,'<g transform="translate(0 207) scale(1 -1)">'+obj+'</g>')+
        xdrag(x,48,10)+readout(['水面作镜面','倒影 3 格','关于水面对称']):
        bench(217,sky)+l(38,129,38,y,slate,3)+bulb(...O,8)+l(23,129,231,129,grey,4)+
        polygon([O,[38,129],[x,129],B],'#ffdb736e','none')+ray(O,[x+10*w,129],brass)+l(x,129,x+10*w,129,slate,6)+obj+
        xdrag(x,99,10)+readout(['灯高 '+H+' 格','物高 3 格','影长 '+fmt(w)+' 格']),
        '离灯水平距离 '+v+' 格。'+(waterMode?'理想镜面上的像由反射形成，树高不变则像高不变。':'光被遮挡，影长 '+fmt(w)+' 格。灯高、物高固定时越远影越长。'),
        treeMode?'挡光形成的是暗区。光被反射到眼中，向后追迹才能定位镜像。':'只移动同一遮挡物，保持灯高、物高与地面不变。利用相似三角形，影长 = 距离 × 物高 ÷ 高度差。'];
    });
  };
  shadowLamp('physics.jiaoke8-upper-idiom',true);
  shadowLamp('physics.sk8u-shadow-question',false);
  const classifyLight=(id,rough)=>{
    const names=rough?['遮挡','纸面反光']:['水面反射','折射'];
    drawLab(id,rough?'照到纸面后，箭头还平行吗':'光留在同一侧，还是穿过界面','拖动来光方向，点选下方情境。箭头画光的去向，虚线表示法线。',[
      R('入射角',15,55,35,'°',5),C('现象',names)],(v,k)=>{
      const O=[125,79],A=t=>polar(O,56,-90-t),n=asin(.75*sin(v));
      const art=rough?(k?l(33,81,218,81,slate,4)+
        r(3,j=>{const Z=[[74,80],O,[176,80]][j],m=[-10,0,10][j];
          return lineAB(Z,m,24,paper,'')+ray(polar(Z,j===1?56:51,-90-v),Z)+ray(Z,polar(Z,49,-90+v+2*m),moon);}):
        ray(A(v),O)+d(...O,15,slate,paper)+seg(O,polar(O,48,90-v),grey,2,'3 3')+stamp(...polar(O,42,90-v),false)):
        ray(A(v),O)+l(125,24,125,132,smoke,1,'3 3')+ray(O,polar(O,50,k?90-n:-90+v),moon);
      return [(rough?bench():poolScene(79))+art+dragPath(v,A,15,55,8)+readout([names[k],v+'°',rough?k?'向多方向':'后方暗区':k?'穿过水面':'返回空气']),
        '来光与平均法线夹角 '+v+'°。'+(rough?k?'纸面向多方向反光，不能据此把纸页列为光源。':'暗盘后方的直线路径被阻断，形成影区。':k?'进入水中后方向变化，解释筷子的视弯折。':'光返回空气，平静水面的倒影可按镜面成像研究。'),
        rough?'粗糙表面各处法线不同。每一小块仍满足反射规律，整体表现为漫反射。':'先查光是否跨越介质交界面，再区分返回原介质和进入另一介质。'];
    });
  };
  classifyLight('physics.jiaoke8-upper-ray-map',false);
  classifyLight('physics.sk8u-light-branches',true);
  drawLab('physics.suke9-lower-code','哪一段脉冲先到','点选顺序，拖动时间窗。每格 1 ms，传输速度按每毫秒 300 km。画的是接收的信号包络，省略间隔。',[
    R('观察时长',0,4,2,' ms'),C('次序',['短长','长短'])],(v,k)=>{
    const n=k?3:1,m=(4-n),x=39+43*n;
    return [bench()+r(2,j=>{
      const w=(j?m:n)*43,a=j?x:39,c=j?moon:gold;
      return b(a,59,w-2,29,c,3)+dyn(a+w/2,47,(j?m:n)+' ms',w,paper)+
        r(j?m:n,i=>l(a+43*i,60,a+43*i,88,slate,1.1));
    })+b(39+43*v,54,172-43*v,47,'#031324c2',1)+axis(39,106,4,43,paper)+xdrag(39+43*v,102,43)+
      readout(['已读 '+v+' ms',v===4?(k?'乙':'甲'):'继续读',v*300+' km']),
      '当前读入 '+v+' ms，对应空间长 '+v*300+' km。'+(v===4?(k?'长短表示乙。':'短长表示甲。'):'完整次序要读到末尾再判定。'),
      '短脉冲长 300 km，长脉冲长 900 km。无线电波在真空中也能传播，两个脉冲的先后次序承载信息。'];
  });
  drawLab('physics.suke8-lower-leaves','张开的箔片带什么电','拖动右箔片改变张角，再点图内正负号切换两片箔的电性。只表示同种电荷排斥，不由角度反推电荷量。',[
    R('张角',10,90,50,'°',10),C('两片同带',['正电','负电'])],(v,k)=>{
    const P=[125,67],Y=(j,t)=>polar(P,54,90+(j?-1:1)*t/2);
    return [bench(217,ice)+b(48,46,154,85,'#d6edf7',14,slate)+l(125,32,125,67,grey,6)+ball(125,33,12,blueSteel)+
      arcPath(P,24,90-v/2,90+v/2,brass)+r(2,j=>{
        const Q=Y(j,v),s=j?1:-1;
        return seg(P,Q,k?blue:orange,6)+arrow(Q,addV(Q,[s*24,0]),slate)+
          toggle(1,k,siteTag(73+j*104,64,k?'−':'+',k?blue:brass));
      })+dragPath(v,z=>Y(1,z),10,90,8)+readout([v+'°',k?'负与负':'正与正','相互排斥']),
      '两箔片同带'+(k?'负':'正')+'电，图示张角 '+v+'°。更换符号仍可保持同样的张开现象。',
      '同种电荷相互排斥。只看到张开，缺少可区分正负的参照，不能判断电性。'];
  });
  drawLab('physics.tell-a-brief-charge-transfer-from-a-sustained-current-with-a-source-and-a-closed-path','指针偏转维持了多久','拖动读图游标查看电流示例。点选记录，青线表示读数，横轴每格 1 s。',[
    R('时刻',0,6,3,' s'),C('记录',['甲 · 短时','乙 · 稳定'])],(v,k)=>{
    const val=i=>k?2:[3,1,0,0,0,0,0][i],P=i=>[40+i*28,110-val(i)*21];
    return [bench(217,ice)+axis(40,110,6,28)+l(40,40,40,110)+r(4,j=>dyn(27,114-j*21,j,19))+
      wire(trace(7,P),teal,3)+r(7,j=>ball(...P(j),4,teal))+dyn(129,34,'电流 / mA',120)+dragPath(v,P,0,6,6)+
      d(290,65,39,paper,slate)+r(7,j=>seg(polar([290,77],27,-150+j*20),polar([290,77],32,-150+j*20),grey,1.6))+
      arrow([290,77],polar([290,77],28,-150+40*val(v)),rose)+footer(291,val(v)+' mA',81),
      '第 '+v+' s 读数 '+val(v)+' mA。'+(k?'整段记录保持稳定非零，支持观察期内有持续电流。':'先有偏转，随后回到零，支持短时电荷定向转移。'),
      '瞬时偏转只说明某一时刻有电流。要判断能否持续，需要看整个观察期内的示数。'];
  });
  drawLab('physics.test-dual-condition-control-with-a-complete-state-table','只满足一项，哪盏灯会亮','点击图中两枚开关图标，观察四个组合。比较“都满足”与“任一即可”的预测。',[
    C('环境',['白天','天黑']),C('声音',['无声','有声']),C('规则',['两项都要','任一即可'])],(v,k,g)=>{
    const on=(a,h)=>g?a||h:a&&h;
    return [b(17,17,147,122,v?night:sky,7)+toggle(0,v,v?d(58,48,18,gold)+d(65,42,16,night):bulb(55,49,14))+
      toggle(1,k,tag(120,49,k?'有声':'无声',65,k?jade:slate))+lamp(91,98,1.55,!!on(v,k))+
      r(4,j=>{
        const a=Math.floor(j/2),h=j%2,x=170+h*87,y=18+61*a;
        return tap(a===v?1:0,a===v?h:a,b(x,y,82,56,a?night:sky,5,v===a&&k===h?orange:'none',2.6)+lamp(x+41,y+20,.76,on(a,h))+
          dyn(x+41,y+49,(a?'夜':'昼')+(h?'有声':'无声'),68,a?paper:ink));
      }),(v?'天黑':'白天')+'、'+(k?'有声':'无声')+'，按“'+(g?'任一即可':'两项都要')+'”预测为'+(on(v,k)?'亮':'灭')+'。'+
      (v===k?'两规则在此组合预测相同。':'这一组合能区分两种规则。'),
      '只测两个条件都否或都真还不够。补上仅第一项、仅第二项成立的组合，检验两个条件是否都必需。'];
  });
  const hzX=n=>31+187*Math.log(n/8)/Math.log(1e4);
  const hzP=(vals,v)=>dragPath(v,j=>[hzX(vals[j]),102],0,vals.length-1,vals.length-1);
  const toneClass=n=>n<20?'次声':n>20000?'超声':'常用可听频段';
  const toneLab=(id,vals,initial,wing=false)=>{
    drawLab(id,wing?'每秒振动几次':'边界两侧的频率卡','拖动频率点。横轴按倍数排布，绿色带含 20 Hz 和 20 000 Hz 两端。只看示意图，不播放声音。',[
      R('频率卡序号',0,vals.length-1,initial),C(wing?'比较对象':'幅度记录',wing?['甲 10 Hz','乙 400 Hz']:['较强','很弱'])],(v,k)=>{
      const n=vals[v],a=hzX(20),u=hzX(20000),q=wing?k?400:10:k?3:13;
      return [bench(217,ice)+b(a,79,u-a,38,mint,2)+l(31,102,218,102,slate,2)+r(2,j=>l(j?u:a,77,j?u:a,119,jade,2))+
        dyn(a,132,'20',48)+dyn(u,132,'20 000',64)+
        (wing?at(125,50,oval(0,0,7,18,ink)+r(2,j=>at(0,0,oval((j?1:-1)*25,0,24,10,pool,slate),1,(j?1:-1)*(8+v*3))))+
          d(hzX(q),84,4,rose):wire(trace(120,i=>[32+i*1.55,49-q*sin((2+v)*3*i)]),blue,2))+
        hzP(vals,v)+readout([n+' Hz',toneClass(n),wing?'参照 '+q+' Hz':'离下界 '+abs(n-20),wing?fmt(n/q,3)+' 倍':k?'弱':'较强']),
        n+' Hz，属于'+toneClass(n)+'。'+(wing?'相对 '+q+' Hz 为 '+fmt(n/q,3)+' 倍。':'改变振幅不改变频率分类。上图仅示振幅与疏密，时间未标定。'),
        '每秒振动次数表示频率。低于 20 Hz 为次声，高于 20 000 Hz 为超声。'+(wing?'400 ÷ 10 = 40。':'实际能否听见还与强弱等条件有关。')];
    });
  };
  toneLab('physics.distinguish-below-audible-and-above-audible-sound-from-sound-that-is-simply-weak',[12,15,20,800,20000,23000,35000,40000],1);
  toneLab('physics.jiaoke8-upper-ultra',[12,20,800,20000,26000],4);
  toneLab('physics.sk8u-wing-rate',[8,10,20,40,100,200,400,800],0,true);
  const hearing=(id,title,sets,vals,v0)=>{
    drawLab(id,title,'拖动频率卡，查看它是否落在两条带里。横向按倍数排列，端点也算在范围内。只读图，不播放。',[
      R('频率卡序号',0,vals.length-1,v0),...(sets.length>1?[C('范围',['第一组','第二组'])]:[])],(v,k)=>{
      const a=sets[sets.length===1?0:k],n=vals[v],L=Math.max(...a.map(z=>z[0])),U=Math.min(...a.map(z=>z[1])),
        yes=a.map(([l,h])=>n>=l&&n<=h),who=yes.every(Boolean)?'都在范围内':yes[0]?'仅甲':yes[1]?'仅乙':'均不在内';
      return [bench(217,ice)+a.map(([l,h],j)=>{
        const y=49+j*39;
        return dyn(125,y-11,charName(j)+'  '+l+' – '+h+' Hz',189)+b(hzX(l),y,hzX(h)-hzX(l),10,yes[j]?teal:blueSteel,2);
      }).join('')+b(hzX(L),116,hzX(U)-hzX(L),12,gold,2)+l(hzX(n),44,hzX(n),131,rose,2)+hzP(vals,v)+
        readout([n+' Hz',who,'共同范围',L+' – '+U]),n+' Hz，'+who+'。共同频段为 '+L+' 到 '+U+' Hz，区间宽 '+(U-L)+' Hz。',
        '取两个下界中较大的、两个上界中较小的。金色横条表示重合部分，不能用按倍数排布的图长直接相减求赫兹差。'];
    });
  };
  hearing('physics.eight-upper-sound-intersect-two-hearing-ranges-in-a-paper-signal-table','找只在乙范围内的一段',[[[30,15000],[80,18000]],[[50,5000],[200,7000]]],[30,50,80,200,5000,6000,7000,15000,18000],5);
  hearing('physics.jiaoke8-upper-hearing','两段重叠多宽',[[[100,900],[500,1200]],[[100,1500],[400,1800]]],[100,400,500,700,900,1200,1500,1800],3);
  hearing('physics.sk8u-overlapping-hearing','听觉范围的交集',[[[20,20000],[60,65000]]],[15,20,60,800,20000,25000,65000],3);
  drawLab('physics.separate-detection-of-a-sound-signal-from-identification-of-its-source','信号时间与候选事件对齐','拖动档案中事件的时刻标记，点选要查看的测站。只看虚构时间记录，横向不表示地理距离。',[
    R('事件时刻',0,8,2,' 格'),C('站点记录',['甲站','两站'])],(v,k)=>{
    return [bench(217,ice)+r(1+k,j=>{
      const x=80+14*(4+j*2),y=64+j*37;
      return dyn(42,y+4,charName(j)+'站',40)+l(73,y,222,y,grey)+wire(trace(40,i=>[x+(i-20)*1.4,y-13*cos((i-20)*4)*sin((i-20)*36+90)]),jade);
    })+dyn(45,37,'事件',44)+axis(80,33,8,14)+l(80+14*v,31,80+14*v,122,rose,1.6,'4 3')+xdrag(80+14*v,33,14)+
      readout(['事件 '+v+' 格','甲峰 4 格',k?'乙峰 6 格':'乙未列',v<4?'先于甲峰':'需核时序']),
      '候选事件第 '+v+' 格。'+(v<4?'时间先后允许提出关联，仍不能确认来源。':'不早于甲站标记，须核对时序假设。')+(k?'两站还需检查传播条件。':'仅单站不足以定位。'),
      '检出只说明有记录。还需独立事件材料、测站方位与传播时间等证据，保留其他来源和误判可能。'];
  });
  const trackScene=(start,end,q,labels=['甲','乙'],train=true)=>{
    const x=49+152*q;
    return b(17,17,217,122,sky,8)+cloud(85,55,.77)+l(30,86,224,86,slate,3)+
      r(14,j=>l(34+j*14,89,31+j*14,95,blueSteel,2))+
      r(2,j=>l(49+152*j,48,49+152*j,96,brass,1.5,'4 3')+dyn(49+j*152,36,labels[j],56))+
      wagon(x,85,29,jade,train)+dyn(76,119,start,103)+dyn(179,119,end,98);
  };
  drawLab('physics.sk8u-railway','全程平均与最高时速','拖动列车改变相同行程用时。图上位置代表行程回放到第 1 小时的平均进度，不复原瞬时车速。',[
    R('用时',1.5,4,2,' h',.5),C('线路',['360 km','300 km'])],(v,k)=>{
    const s=k?300:360,P=t=>[49+152/t,74];
    return [trackScene('0 km',s+' km',1/v)+b(38,128,180*s/(240*v),5,teal,1)+dragPath(v,P,1.5,4,5)+
      readout([s+' km',v+' h','均 '+fmt(s/v), '最高 300']),
      '行程 '+s+' km，用 '+v+' h，全程平均速度约 '+fmt(s/v)+' km/h。标示最高时速 300 km/h，不能替代平均值。',
      '同一路线比较用时，路程不同时分别用各自路程除以总用时，包含题设规定的停留。'];
  });
  drawLab('physics.jiaoke8-upper-schedule','列车过整点，再过几分钟','拖动时刻指针，观察整点前后两段。点选记录，按两个时刻之差核算区间用时。',[
    R('整点后',0,20,17,' min'),C('出发',['14:48','08:20'])],(v,k)=>{
    const m=k?40:12,x=34+3*m,t=m+v;
    return [bench(217,ice)+dyn(125,39,(k?'08:20':'14:48')+' → '+(k?'09':'15')+':'+num(v),184)+axis(34,91,60,3)+
      b(34,68,m*3,14,teal,2)+b(x,68,v*3,14,orange,2)+l(x,54,x,95,slate,2)+xdrag(x+v*3,75,3)+
      dyn(125,124,'每格 1 min · 竖线为整点',203)+readout(['前 '+m+' min','后 '+v+' min',t+' min',k?'均 '+fmt(9000/t):'无里程']),
      '整点前 '+m+' 分钟，整点后 '+v+' 分钟，共 '+t+' 分钟。'+(k?'150 km ÷ ('+t+'/60 h)，平均约 '+fmt(9000/t)+' km/h。':'只给时间，未给里程。'),
      '1 小时为 60 分钟。14:48 至 15:17 是 29 分钟，08:20 至 09:10 是 50 分钟。'];
  });
  drawLab('physics.sk8u-train-table','累计里程和钟点都做差','点选行程，拖动停站标记。发到两时刻按题给记录固定，比较全程与只算运行的数值。',[
    C('行程',['甲到乙','A 到 C'],1),R('停站',0,15,10,' min',5)],(k,v)=>{
    const s=k?198:60,t=k?90:30,q=(t-v)/2,x=30+191*q/t;
    return [bench(217,ice)+dyn(125,38,k?'08:00 → 09:30':'09:12 → 09:42',199)+
      b(30,55,191,21,teal,2)+b(x,55,v*191/t,21,gold,1)+xdrag(x,65,-191/(2*t),'',1)+
      dyn(125,104,k?'A 到 C 共 198 km':'144 − 84 = 60 km',202)+
      dyn(125,128,'金色停站 · 全段 '+t+' 分',197)+readout([s+' km',t+' min','全程 '+s*60/t,'运行 '+fmt(s*60/(t-v))]),
      '全程用 '+t+' 分钟，含停站平均 '+s*60/t+' km/h。模拟停 '+v+' 分钟，只按运行时间则约 '+fmt(s*60/(t-v))+' km/h。两者口径不同。',
      '9:12 到 9:42 用时半小时。另一行程停站 10 分钟，已包括在 8:00 至 9:30 的 90 分钟内。'];
  });
  drawLab('physics.subtract-departure-from-arrival-in-a-matching-railway-segment','到站时刻和发车时刻选哪一个','点选时刻或里程标记，核对选中区间的时间与路程。第二组给出累计里程和分段用时。',[
    C('选区',['前段','后段','全段']),C('记录',['到发混合','三站运行'])],(v,k)=>{
    const entries=k?['30 km','90 km','180 km']:['09:08 到','09:12 发','09:42 到'],xs=k?[34,108,219]:[34,55,219];
    const a=v===1?1:0,h=v===0?1:2,t=(k?[20,30,50]:[4,30,34])[v],s=(k?[60,90,150]:[0,60,60])[v];
    return [bench(217,ice)+l(34,79,219,79,grey,4)+l(xs[a],79,xs[h],79,teal,6)+r(3,j=>{
      const x=xs[j],y=j===1?115:39;
      return tap(0,j,seg([x,79],[x,y],slate,1.5)+ball(x,79,6,j>=a&&j<=h?teal:grey)+tag(clamp(x,67,184),y,entries[j],89,j>=a&&j<=h?jade:slate));
    })+readout([s+' km',t+' min',s*60/t+' km/h']),
      '选中 '+entries[a]+' 到 '+entries[h]+'，路程 '+s+' km，用时 '+t+' 分，平均 '+s*60/t+' km/h。'+(k?'两段各自的平均速度相等。':'前 4 分钟是本站停留。'),
      '问离开甲站到抵达乙站的运行速度，取 09:12 到 09:42。累计里程相减为所选路段的长度。'];
  });
  const stageDistance=(id,car)=>{
    const sets=car?[[0,12,33],[0,17,46]]:[[3,8,14],[0,6,15]],names=car?['提示','制动','停车']:['提示','变色','停止'];
    drawLab(id,car?'停车记录的两段怎样相接':'起点在 3 m，终点在 14 m','拖动中间事件，起点和终点保持不变。竖标代表位置，颜色代表连续两段，横坐标单位 m。',[
      R('第一段',1,car?30:10,car?12:5,' m'),C('位置记录',sets.map(z=>z[2]+' m 终点'))],(v,k)=>{
      const [a,m,h]=sets[k],t=h-a,n=v,g=n!==m-a,x=37+176*n/t,u=37+176*(m-a)/t;
      return [bench(217,ice)+dyn(125,35,names[0]+' '+a+' m → '+names[2]+' '+h+' m',195)+
        b(37,74,176,16,blueSteel,3)+b(37,74,176*n/t,16,teal,2)+dyn(125,61,names[1]+' '+fmt(a+n)+' m',180)+
        l(x,66,x,97,brass,2.1)+l(u,97,u,117,grey,1,'3 3')+d(u,116,4,slate)+xdrag(x,85,176/t)+
        readout([g?'模拟标记':'原始标记','前 '+n+' m','后 '+fmt(t-n)+' m','共 '+t+' m']),
        '底部小点为原分界 '+m+' m。'+(g?'按拖动位置模拟':'当前采用原分界')+'，前 '+n+' m，加后 '+fmt(t-n)+' m，共 '+t+' m。',
        '相邻位置之差给出分段路程。已知总路程和后一段，用总量减后一段，无需再次相加。'];
    });
  };
  stageDistance('physics.distinguish-distance-before-and-after-a-change-in-a-segment-diagram',false);
  stageDistance('physics.suke8-lower-distance',true);
  drawLab('physics.distinguish-sensor-range-change-from-path-length-after-a-turn','回到原处，路程也等于零吗','沿直线拖动中间点，假设相邻读数之间不折返。切换终点，检查首末差与总路程的区别。',[
    R('中间读数',20,60,55,' cm',5),C('末读数',['35 cm','回到 20 cm'])],(v,k)=>{
    const e=k?20:35,x=31+3*v,a=v-20,h=abs(v-e);
    return [bench(217,ice)+axis(31,108,12,15)+b(25,51,16,39,deep)+
      arrow([91,57],[x,57],jade)+arrow([x,87],[31+3*e,87],brass)+l(x,50,x,104,grey,1,'4 4')+
      xdrag(x,74,3)+dyn(125,35,'20 → '+v+' → '+e+' cm',188)+dyn(125,132,'每格 5 cm',153)+
      readout(['前 '+a+' cm','后 '+h+' cm','共 '+(a+h)+' cm','首末差 '+(e-20)]),
      '两段各取读数差的绝对值，'+a+' + '+h+' = '+(a+h)+' cm。仅首末读数相差 '+(e-20)+' cm。',
      '首尾相同也可能中途折返。若无中间记录且未限定单向运动，平均速率也无法确定。'];
  });
  drawLab('physics.jiaoke8-upper-segment','截取后半段的两条记录','拖动起始时间到标记处。示意轨迹按两段各自匀速插值，只有分界和终点是题给读数。',[
    R('起点时刻',0,3,2.5,' s',.5),C('全程',['1 m · 4 s','1.4 m · 5 s'])],(v,k)=>{
    const [m,t,a,u]=k?[.6,3,1.4,5]:[.5,2.5,1,4],D=z=>z<=t?m*z/t:m+(a-m)*(z-t)/(u-t),
      P=z=>[35+180*z/u,118-74*D(z)/a],s=fmt(a-D(v),4);
    return [bench(217,ice)+l(35,118,216,118)+l(35,118,35,37)+wire([P(0),P(t),P(u)],grey,3)+
      wire([P(v),...(v<t?[P(t)]:[]),P(u)],teal,4)+d(...P(t),5,orange)+dragPath(v,P,0,3,6)+
      dyn(119,32,'累计路程 / m',174)+dyn(125,134,'时刻 / s',147)+readout([v+' s 后','余 '+fmt(s)+' m','余 '+(u-v)+' s',fmt(s/(u-v))+' m/s']),
      '起点 '+v+' s 处累计 '+fmt(D(v),3)+' m。后段 '+fmt(s,3)+' m ÷ '+(u-v)+' s ≈ '+fmt(s/(u-v),3)+' m/s。',
      '取同一段的起终点。全程用时减前段用时，累计路程也要相减。分界时刻为 '+t+' s。'];
  });
  drawLab('physics.pool-distance-and-time-when-the-same-motion-trial-is-divided-into-segments','停下来的 10 秒算不算','拖动停留长度，观察路程图中平台变宽。点选计算口径，核对题目从出发到抵达的记录。',[
    R('停留',0,20,10,' s',5),C('口径',['全程','只算运动'])],(v,k)=>{
    const x=105+v*3.5,t=30+(k?0:v);
    return [bench(217,ice)+axis(35,117,10,17.5)+l(35,117,35,33)+
      wire([[35,117],[105,69],[x,69],[x+35,45]],teal,3)+l(105,69,x,69,k?grey:orange,5)+
      dyn(119,33,'路程 0 → 80 → 120 m',187)+dyn(123,134,'每格 5 s',132)+xdrag(x,69,3.5)+
      readout(['行 20 s','停 '+v+' s','再行 10 s',fmt(120/t)+' m/s']),
      '总路程 120 m，'+(k?'只计两段行进':'含停留共')+t+' s，平均约 '+fmt(120/t)+' m/s。'+(k&&v?'这不是全程口径。':''),
      '两段行进速度均为 4 m/s，平台段为 0。全程包括停 10 s 时共 40 s，平均 3 m/s。'];
  });
  drawLab('physics.recover-the-time-over-a-fixed-distance-by-dividing-by-the-matching-speed','用路程和速度倒推时间','拖动车辆改变剩余路程，切换列车与小车。标尺按各自任务单位设置，速度为对应剩余区间的平均值。',[
    R('剩余距离单位数',1,30,13),C('任务',['小车 · 4 m/s','列车 · 140 km/h'])],(v,k)=>{
    const s=v*(k?5:4),t=s/(k?140:4),u=k?' km':' m';
    return [trackScene('余 '+s+u,'0'+u,1-v/30,['起点','终点'],k)+xdrag(201-152*v/30,72,-152/30)+
      readout([s+u,k?'140 km/h':'4 m/s',fmt(t,3)+(k?' h':' s'),k?fmt(t*60)+' 分':'匀速']),
      '每单位 '+(k?'5 km':'4 m')+'，剩余 '+s+u+'。按题给平均速度需 '+(k?fmt(t*60)+' 分钟':t+' 秒')+'。',
      '时间等于对应的路程除以速度。105 km ÷ 140 km/h = 0.75 h = 45 分钟，题设平均速度已含停站，无需另加。'];
  });
  const forceLine=(x,y,F,u,c=jade)=>F?arrow([x,y],[x+u*F,y],c):d(x,y,4,c);
  const forceName=z=>!z?'合力为零':(z>0?'向前 ':'向后 ')+abs(z)+' N';
  drawLab('physics.bound-resultants-two-collinear','两条共线力有哪些合力','点选第二个力的方向，拖动第二个力的箭头改变大小。以向右为正，首尾相接后看底部合力。',[
    R('第二力',1,7,2,' N'),C('方向',['同向','反向']),C('第一力',['7 N','6 N'])],(v,k,t)=>{
    const a=7-t,n=k?-v:v,x=44+a*12,z=a+n;
    return [bench(217,ice)+dyn(123,35,'向右为正 · 每格 1 N',196)+axis(32,80,16,12)+
      forceLine(44,54,a,12)+forceLine(x,68,n,12,brass)+l(44,46,44,119,grey,1,'4 3')+
      forceLine(44,116,z,12,slate)+l(x+12*n,52,x+12*n,124,grey,1,'4 4')+
      xdrag(x+12*n,66,k?-12:12)+readout([a+' N',k?'反向 '+v:'同向 '+v,'合 '+abs(z)+' N',z===0?'平衡':z>0?'向右':'向左']),
      a+(k?' − ':' + ')+v+' = '+z+' N。若方向关系未知，合力大小可能为 '+abs(a-v)+' N 或 '+(a+v)+' N。',
      '同向相加，反向相减，大小相等且方向相反时合力为零。两个 6 N 的共线力不能合成为 6 N。'];
  });
  const pushing=(id,boat)=>{
    const groups=boat?[[3,3],[4,4]]:[[24,16],[30,25]];
    drawLab(id,boat?'前向推力和小艇合力':'先合推车力，再计阻力','拖动阻力箭头。两条绿色箭头分别表示向前的推力，底部箭头表示所有水平力的合力。',[
      R('反向阻力',0,boat?12:60,boat?10:35,' N',boat?1:5),C('推力',groups.map(a=>a.join(' + ')+' N'),1)],(v,k)=>{
      const [a,q]=groups[k],f=a+q,z=f-v,u=boat?7:1.55;
      return [bench(217,boat?sky:ice)+(boat?at(125,72,p('M-42-3H42L24 13H-22Z',jade,ink)+b(-13,-18,26,14,paper)+swell(-49,19,7,river)):wagon(147,83,45))+
        l(125,24,125,131,slate,1,'3 3')+forceLine(125,34,a,u)+forceLine(125,48,q,u)+
        forceLine(125,95,-v,u,rose)+xdrag(125-u*v,95,-u)+forceLine(125,122,z,u,deep)+
        readout(['推 '+f+' N','阻 '+v+' N',forceName(z)]),
        '两推力合计 '+a+' + '+q+' = '+f+' N。计入反向 '+v+' N 后，'+forceName(z)+'。',
        '只合成指定的两个推力与求全部水平力的合力是两个问题。合力方向不直接表示物体当前运动方向。'];
    });
  };
  pushing('physics.separate-combined-drive-from-net-horizontal-force',true);
  pushing('physics.suke8-lower-joint',false);
  drawLab('physics.classify-motion-and-height-energy-independently-in-state-records','高度、速度分两条记录','横拖小球改变速率，竖拖右标记改变高度。甲固定在 2 m、4 m/s，乙为可变球。均取 1 kg，g 取 10 N/kg。',[
    R('乙球速率',0,6,2,' m/s'),R('乙球高度',0,4,2,' m')],(v,h)=>{
    const x=62+21*v,y=110-18*h;
    return [bench(217,ice)+r(5,j=>l(33,110-18*j,219,110-18*j,grey,1,'3 3'))+
      ball(41,74,8,teal)+forceLine(41,74,4,21,jade)+forceLine(62,y,v,21,brass)+
      vdrag(217,y,-18,'',1)+xdrag(x,y,21,ball(x,y,12,orange))+
      dyn(123,133,'绿甲 · 黄乙 · 底线为零面',206)+readout(['乙动 '+v*v/2+' J','甲动 8 J','乙势 '+h*10+' J','甲势 20 J']),
      '乙动能 '+v*v/2+' J，重力势能 '+10*h+' J。与甲相比，动能'+(v===4?'相等':v>4?'较大':'较小')+'，重力势能'+(h===2?'相等':h>2?'较大':'较小')+'。',
      '同质量、同参考面下分别看速率和高度。升高同时减速时，重力势能增加、动能减小，不能只凭一项判断总量。'];
  });
  drawLab('physics.track-mechanical-and-internal-energy-as-independent-records','温度和运动分开读取','点选两份同高记录，再点对象。铝块同质量同状态，温度条显示 0 到 40 ℃，运动箭头只表示相对大小。',[
    C('看对象',['甲 / 初态','乙 / 后态']),C('记录',['铝块','模型车'])],(v,k)=>{
    const t=k?[20,30]:[36,20],z=k?[4,2]:[0,4];
    return [twin(v,(x,j)=>dyn(x,36,(k?['减速前','减速后'][j]:charName(j))+' · '+t[j]+' ℃',133)+
      (k?wagon(x+6,82,47,jade):b(x-36,56,42,26,grey,2,slate))+l(x-62,84,x+62,84,slate)+
      forceLine(x+9,65,z[j],13,deep)+gauge(x-60,98,120,9,t[j]/40,orange)+dyn(x,128,z[j]?'运动中':'静止',110)),
      '选中记录温度 '+t[v]+' ℃，'+(z[v]?'处于运动状态。':'物体静止。')+(k?'车减速，机械能减少。车轮温度升高，内能增加。':'乙有动能，机械能较大。甲温度较高，内能较大。'),
      '宏观运动与位置对应机械能。对同质量同种物质、无物态变化的比较，温度变化可帮助判断内能的变化。'];
  });
  const dialTime=(v,base=0)=>d(92,78,53,sky,slate,2)+d(92,78,49,paper,smoke)+r(60,i=>seg(polar([92,78],i%5?42:38,i*6),polar([92,78],47,i*6),i%5?grey:slate,1.3))+
    arrow([92,78],polar([92,78],36,6*(v+base)-90),rose)+d(92,78,4,ink);
  const watch=(id,example)=>{
    drawLab(id,example?'跨过整点，时长怎么算':'秒表分秒先归成一栏','沿表盘拖动秒针，保留左侧整分记录。选择第二个任务看跨分或两表的比较。',[
      R('秒读数',0,59,example?18:8,' s'),C('任务',example?['2 分起','过 10 时']:['2 分起','与 75 s 比'])],(v,k)=>{
      const t=(!k?120:example?15:60)+v;
      return [b(17,17,326,122,ice,8)+dialTime(v)+b(165,132,150*t/180,4,teal)+dragPath(v,z=>polar([92,78],36,6*z-90),0,59,59)+
        readout([k&&example?'09:59:45 起':k?'乙表':'计时',k&&example?'10:00:'+num(v):(k?'01':'02')+':'+num(v),t+' s',
          k?example?'跨整点':'相差 '+abs(t-75)+' s':'每分 60 s'],246,150),
        '秒读数 '+v+'。'+(k?example?'整点前 15 s 加整点后 '+v+' s，共 '+t+' s。':'乙 '+t+' s，甲 75 s，'+(t===75?'一样长。':(t>75?'乙':'甲')+'长 '+abs(t-75)+' s。'):'2 × 60 + '+v+' = '+t+' s。'),
        '整分先乘 60，再加不足一分钟的秒数。若两端记录是时刻，求历时要做差。'];
    });
  };
  watch('physics.jiaoke8-upper-stopwatch',true);
  watch('physics.sk8u-watch-display',false);
  drawLab('physics.select-a-clock-or-video-timebase-and-compute-the-interval-between-the-same-events','六帧照片有几个间隔','拖动末帧标记，切换到电子秒表的两个门位。各事件下方显示当前区间用时。',[
    R('结束序号',2,6,6),C('方式',['连续摄影','电子秒表'])],(v,k)=>{
    const n=k?68+[0,3,7,15,21,27][v-1]:.2*(v-1);
    return [bench(217,ice)+r(6,j=>b(28+j*33,49,29,47,j<v?sky:smoke,3)+(k?l(42+j*33,54,42+j*33,92,slate,2):ball(42+j*33,84-4*j,6,teal))+dyn(42+j*33,39,j+1,25))+
      l(42,114,42+(v-1)*33,114,teal,3)+xdrag(42+(v-1)*33,114,33)+
      readout(k?['起 01:08','止 01:'+num(n-60),(n-68)+' s']:['间隔 '+(v-1),'× 0.20 s',n.toFixed(2)+' s']),
      k?'从 1 分 08 秒到 1 分 '+num(n-60)+' 秒，用时 '+(n-68)+' s。中间时刻为模拟读数。':'第 1 张到第 '+v+' 张有 '+(v-1)+' 个间隔，用时 '+n.toFixed(2)+' s。',
      '等间隔摄影按间隔数乘间隔时长。若按秒表连续记录的两个时刻，终点减起点，不能直接取末读数。'];
  });
  drawLab('physics.choose-a-cylinder-that-covers-both-readings-and-the-required-graduation','最高液面会超过量程吗','点击一只量筒，切换预计最高读数。要求分度不大于 1 mL。图只画主刻度，下方列实际分度。',[
    C('选量筒',['甲','乙','丙']),C('最高液位',['88 mL','45 + 8 mL'])],(v,k)=>{
    const a=[[50,1],[100,2],[k?60:100,1]],V=k?53:88,[m,r]=a[v];
    return [three(v,(x,j)=>{
      const [s,u]=a[j];
      return dyn(x,36,s+' mL',83)+graduate(x-19,49,38,54,Math.min(1,V/s),V>s?pink:pool,5)+
        (V>s?stamp(x+30,57,false):'')+footer(x,u+' mL/格',89,s>=V&&u<=1?jade:slate);
    }),m+' mL 量程'+(m<V?'小于':'覆盖')+'预计最高的 '+V+' mL。每格 '+r+' mL，'+(r>1?'过粗。':m<V?'分度符合，量程不足。':'两项都符合。'),
      '范围按最大可能的末读数核对，例如 45 + 8 = 53 mL。量程足够还要检查最小分度。'];
  });
  const rulerChoice=(id,shape)=>{
    drawLab(id,shape?'长直边与纸筒外周':'整根伞绳要读到毫米','拖动长度端点，点选尺具。下方放大相邻 2 cm 内的刻线，尺的长短和刻度疏密分别检查。',[
      R('目标长度',20,60,42,' cm'),C('工具',['30 cm 直尺','50 cm 直尺','100 cm 软尺']),...(shape?[C('对象',['直边','纸筒外周'])]:[])],(v,k,q)=>{
      const wrap=shape&&q,n=[30,50,100][k],gap=k===2&&!shape?2:1,ok=v<=n&&gap===1&&(!wrap||k===2);
      return [bench(217,ice)+(wrap?oval(199,108,17,9,'none',brass,2):'')+b(29,47,1.94*n,18,warm,1,brass)+r(n+1,i=>l(29+1.94*i,47,29+1.94*i,i%5?52:59,slate,.8))+
        dyn(126,35,wrap?'软尺沿周长展开':'一次覆盖长度',184)+l(29,77,29+v*1.94,77,jade,4)+xdrag(29+v*1.94,77,1.94)+
        axis(45,103,20/gap,gap*8)+dyn(125,132,'放大 2 cm · '+20/gap+' 格',177)+
        readout([n+' cm',gap+' mm/格',wrap&&k!==2?'不贴合':ok?'符合':v>n?'量程不足':'分度过粗']),
        '目标 '+v+' cm，尺长 '+n+' cm。20 mm 分 '+20/gap+' 格，每格 '+gap+' mm。'+(wrap?'外周需能贴合曲线。':'要一次量完且分度不大于 1 mm。')+(ok?'符合。':'未同时满足。'),
        '量程足以覆盖全长，分度应达到记录要求。相邻整厘米之间分十小格时，每格 1 mm。'];
    });
  };
  rulerChoice('physics.jiaoke8-upper-range',false);
  rulerChoice('physics.pick-a-length-measuring-tool-by-checking-range-resolution-and-surface-shape',true);
  drawLab('physics.read-a-small-container-deformation-through-a-narrow-liquid-column-and-a-matched-control','同样排液量，哪根管升得高','拖动液面改变排入直管的体积。两管截面积固定。点选对照记录，检查相同背景漂移。',[
    R('体积',0,60,60,' mm³',5),C('共同漂移',['0 mm','3 mm'])],(v,k)=>{
    return [halves(ice,mint)+r(2,j=>{
      const x=97+166*j,A=j?15:5,w=j?26:15,y=101-3.6*(v/A+3*k);
      return dyn(x,36,A+' mm² · '+fmt(v/A+3*k)+' mm',138)+b(x-w/2,43,w,66,paper,2,slate)+
        b(x-w/2+1,y,w-2,105-y,pool,2)+b(x-31,102,62,31,pool,7,slate)+
        r(6,i=>l(x+16,101-i*10.8,x+23,101-i*10.8,slate,1.3))+
        l(x-24,101-10.8*k,x+24,101-10.8*k,brass,1.4,'4 2')+vdrag(x,y,-3.6/A);
    }),'扣除共同漂移 '+3*k+' mm，净上升分别为 '+fmt(v/5)+' 和 '+fmt(v/15)+' mm。排液 '+v+' mm³，细管放大了位移。',
      '净高度 = 体积 ÷ 截面积。对照记录若同漂移，9 − 3 = 6 mm。若显示放大 100 倍，2 mm 对应实际 20 微米。'];
  });
  const thermometer=(x,y,h,top,c=rose)=>b(x-8,y-h,16,h+1,paper,6,slate)+b(x-4,y-top,8,top+3,c,2)+
    d(x,y,10,c,paper,1.5)+lined([x+9,y-h+7],[0,7],[7,0],Math.floor(h/7),slate);
  drawLab('physics.sk8u-instrument-choice','离开测量对象后，读数保留吗','拖动时间。两支起初都为 37 ℃，普通液柱按模拟记录靠近环境温度，另一支短时保留峰值。仅为原理图。',[
    R('经过时间',0,4,2,' 格'),C('环境温度',['20 ℃','25 ℃'])],(v,k)=>{
    const q=fmt(20+k*5+(17-k*5)*.6**v,1);
    return [halves(ice,mint)+r(2,j=>{
      const x=97+j*166,t=j?37:q;
      return dyn(x,34,j?'缩口保留示意':'普通液柱',130)+thermometer(x-35,119,73,12+(t-20)*3)+
        (j?l(x-41,107,x-30,107,slate,2):'')+tag(x+26,72,t+' ℃',76)+
        (j?dyn(x+25,110,'暂保留',71):xdrag(x-12+17*v,109,17));
    }),'经过 '+v+' 格，普通示例为 '+q+' ℃，保留式仍为 37 ℃。环境 '+(20+5*k)+' ℃。',
      '可保留示数的特定设计方便稍后查看。普通液柱随环境改变，因此不能一概认为所有温度计离开后都保留原值。'];
  });
  drawLab('physics.thermometer-response-scale','把两段液柱折成每度位移','切换记录并点读数图。原始模式看位移，换算模式看按同样 1 ℃ 换算的移动量。',[
    C('标尺',['原位移','每升 1 ℃']),C('记录',['同升 5 ℃','升温不同'])],(v,k)=>{
    const t=k?[4,6]:[5,5],h=k?[12,15]:[10,15],a=h.map((n,i)=>n/t[i]);
    return [halves(ice,mint)+r(2,j=>{
      const x=97+166*j,n=v?a[j]:h[j];
      return toggle(0,v,dyn(x,34,charName(j)+' · '+(v?1:t[j])+' ℃',146)+thermometer(x-36,116,72,n*(v?20:4))+
        tag(x+29,79,n+' mm',79)+dyn(x+28,116,v?'换算后':'原记录',76));
    }),h[0]+' ÷ '+t[0]+' = '+a[0]+' mm/℃，'+h[1]+' ÷ '+t[1]+' = '+a[1]+' mm/℃。'+(a[0]>a[1]?'甲':'乙')+'每度上升更多。'+(v?'当前已按每度对齐。':'当前显示原位移。'),
      '温度变化不同时要先统一分母。第二组中乙总位移大，但每度只移 2.5 mm，小于甲的 3 mm。'];
  });
  const heatPair=(id,warmUp)=>{
    drawLab(id,warmUp?'勺柄在相同时刻升温多少':'保温盒在等时内降温多少','拖动时间游标，对照起末温度。只给端点记录，中间按直线插值便于读图，不代表真实温度曲线。',[
      R('时刻',0,60,60,warmUp?' s':' min',5),C('记录',warmUp?['20 ℃ 起','另组温升']:['65 ℃ 起','70 ℃ 起'])],(v,k)=>{
      const a=warmUp?20:k?70:65,h=warmUp?k?[16,7]:[14,4]:k?[-12,-7]:[-7,-12],X=40+2.8*v,
        Y=(j,t)=>(warmUp?112:45)-h[j]*4*t/60;
      return [bench(217,ice)+r(2,j=>seg([40,Y(j,0)],[208,Y(j,60)],j?brass:jade,3)+ball(X,Y(j,v),5,j?orange:teal))+
        axis(40,124,12,14)+l(X,36,X,121,slate,1,'3 3')+xdrag(X,123,2.8)+dyn(127,31,a+' ℃ 同起',180)+
        readout([warmUp?'钢 / 瓷':'甲 / 乙',fmt(a+h[0]*v/60)+' ℃',fmt(a+h[1]*v/60)+' ℃','差 '+fmt(abs(h[1]-h[0])*v/60)+' ℃'],291,96,[slate,jade,brass,deep]),
        '第 '+v+(warmUp?' 秒':' 分钟')+'，按图两者分别'+(warmUp?'升高':'下降')+' '+fmt(abs(h[0])*v/60)+' 和 '+fmt(abs(h[1])*v/60)+' ℃。'+(!warmUp&&k?'第二条为对照示例。':''),
        warmUp?'相同起温、同样时长，第一组钢柄升温 14 ℃，瓷柄升温 4 ℃。另一组温升相差 9 ℃。':'同样条件下温降小的保温效果较好。第一组甲降 7 ℃，乙降 12 ℃。'];
    });
  };
  heatPair('physics.suke8-lower-insulate',false);
  heatPair('physics.suke8-lower-spoon',true);
  const templates=['甲','乙','丙'];
  drawLab('physics.choose-a-light-insulating-material-using-two-independent-tests','轻质与隔热要过两关','点击各样块，拖动质量上限。上方表示同体积质量，下方色条只表示水温下降幅度，观察时长等条件相同。',[
    C('样块',templates),R('质量上限',6,12,9,' g')],(v,k)=>{
    const a=[8,6,12],z=[2,5,1],ok=a.map(n=>n<=k),best=z.indexOf(Math.min(...z.filter((_,j)=>ok[j])));
    return [three(v,(x,j)=>dyn(x,36,charName(j)+' · '+a[j]+' g',91)+gauge(x-38,48,72,11,a[j]/12,ok[j]?teal:rose)+
      gauge(x-38,81,72,10,z[j]/5,orange)+dyn(x,108,'降 '+z[j]+' ℃',84)+
      footer(x,ok[j]?best===j?'优先':'可选':'超重',78,ok[j]?jade:rose))+r(3,j=>sliderPoint([34+j*108+6*k,53],6,1)),
      charName(v)+'重 '+a[v]+' g，降温 '+z[v]+' ℃，'+(ok[v]?'质量合格。':'质量超限。')+'上限 '+k+' g 时，合格者中'+charName(best)+'温降最小。',
      '原题按 9 g 上限排除丙。甲、乙都合格，再选同条件下水温下降较小的甲。'];
  });
  drawLab('physics.choose-low-density-material-under-a-second-performance-limit','等体积耐潮垫，谁更轻','点选样块。先筛选性能，再在同体积下比较质量。拖动体积让三块一起变大。',[
    C('材料',templates),R('相同体积',10,50,30,' cm³',10),C('要求',['耐潮','不要求耐潮'])],(v,k,w)=>{
    const a=[.2,.4,.6],y=Math.cbrt(k)*9;
    return [three(v,(x,j)=>dyn(x,35,a[j]+' g/cm³',90)+at(x,68,polygon([[-y,-10],[0,-y*.72],[y,-10],[0,4]],j?pool:warm)+
      polygon([[-y,-10],[0,4],[0,4+y*.55],[-y,y*.55-10]],j?teal:brass)+polygon([[y,-10],[0,4],[0,4+y*.55],[y,y*.55-10]],j?slate:ochre))+
      dyn(x,107,fmt(k*a[j])+' g',81)+footer(x,w?'不筛耐潮':j?'耐潮':'未达标',88,w||j?jade:rose)),
      charName(v)+'在 '+k+' cm³ 下质量 '+fmt(k*a[v])+' g。'+(w?'只比质量时甲最轻。':'甲不耐潮，乙、丙中乙质量较小。'),
      '先剔除没有达到性能要求的材料。同体积下，质量与密度成正比。'];
  });
  drawLab('physics.eight-upper-sound-choose-a-model-by-matching-noise-reduction-and-space-requirements','先穿过隔音层，再核厚度','点选四份原始记录。厚度按格画出，绿色条为衰减量，检查两项要求是否同时满足。',[
    C('候选',['甲','乙','丙','丁']),C('条件',['5 cm 内降 12','4 cm 内降至 58'])],(v,k)=>{
    const a=k?[[3,13],[4,10],[4,15],[5,18]]:[[5,12],[6,15],[5,11],[4,10]],cap=5-k,need=12+2*k,[h,n]=a[v];
    return [b(17,17,326,122,ice,7)+r(4,j=>{
      const [H,N]=a[j],y=33+30*j;
      return tap(0,j,b(22,y-13,315,26,j===v?warm:paper,4)+dyn(43,y+5,charName(j),30)+r(H,i=>b(62+i*10,y-8,8,16,slate,1))+
        dyn(154,y+5,H+' cm',54)+gauge(184,y-5,57,10,N/18,teal)+dyn(278,y+5,N+' dB',63)+stamp(320,y,H<=cap&&N>=need));
    })+l(62+cap*10,22,62+cap*10,135,rose,1.6,'3 3'),
      charName(v)+'厚 '+h+' cm，'+(h<=cap?'容得下。':'太厚。')+'下降 '+n+' dB，'+(k?'72 − '+n+' = '+(72-n)+' dB。':'要求至少 12 dB。')+(n>=need&&h<=cap?'两项都合格。':'未同时满足。'),
      '先把末读数转成至少需要的衰减量。72 降至 58 dB 或更低，要下降至少 14 dB。'];
  });
  drawLab('physics.suke8-lower-select','筛耐磨外壳，再算能减多少','点候选件，切换两张工程任务。红线表示质量上限。第二组已通过强度检查，比较质量差。',[
    C('选件',['甲','乙']),C('任务',['外壳','同体积零件'])],(v,k)=>{
    const a=k?[120,96]:[75,70];
    return [twin(v,(x,j)=>dyn(x,36,charName(j)+' · '+a[j]+' g',133)+hatch(x-29,48,58,34,j?pool:warm)+
      gauge(x-61,95,120,10,a[j]/120,teal)+(k?'':l(x+19,89,x+19,109,rose,2))+
      footer(x,k?'强度合格':j?'不耐磨':'耐磨',111,k||!j?jade:rose)),
      charName(v)+'质量 '+a[v]+' g。'+(k?'同体积且强度都合格，乙比甲轻 120 − 96 = 24 g。':'两件均不超过 80 g，但示例中仅甲耐磨。'),
      '约束条件要逐条核对。只有同时合格，才适合继续按质量轻重作选择。'];
  });
  drawLab('physics.check-the-validity-of-a-friction-area-comparison','面积减半时，压力变了吗','点选三次记录，检查压力与面积。下方按压力除以面积计算，压痕只示意相对深浅。',[
    C('记录',templates,1),C('基准',['与甲比','与乙比'])],(v,k)=>{
    const a=[6,6,12],s=[12,6,6];
    return [three(v,(x,j)=>{
      const h=a[j]/s[j]*7,w=s[j]*5;
      return dyn(x,35,a[j]+' N',81)+arrow([x,43],[x,43+a[j]*2],rose)+
        b(x-40,83,80,22,ochreLight,3)+hatch(x-w/2,66+h,w,17,warm)+
        dyn(x,101,s[j]+' cm²',78)+footer(x,j===k?'基准':a[j]/s[j]+' N/cm²',88,j===k?jade:slate);
    }),charName(v)+'压强 '+a[v]/s[v]+' N/cm²。'+(v===k?'选另一组与基准比。':a[v]===a[k]?'压力相同，面积不同，适合比较面积影响。':s[v]===s[k]?'面积相同，只改了压力。':'压力和面积都变，不能单独归因。'),
      '研究面积影响应选甲乙，保持压力 6 N 不变。若换窄面还加砝码，就同时改变了两个条件。'];
  });
  drawLab('physics.suke9-upper-kinetic-control','改变速度，还能保持球重吗','点选两球对照组合。同重时比较速度差，箭头每段 1 m/s。切换到同一木块的阻力功记录。',[
    C('配对',['甲乙','乙丙','甲丙']),C('图示',['速度记录','阻力功示例'])],(v,k)=>{
    const a=[2,2,3],u=[1,2,2],pairs=[[0,1],[1,2],[0,2]],p=pairs[v];
    return [halves(ice,mint)+p.map((j,i)=>{
      const x=97+166*i;
      return tap(0,(v+1)%3,dyn(x,36,k?'阻力 2 N':charName(j)+'重 '+a[j]+' N',118)+
        (k?hatch(x-55+30*j,62,27,25,warm):ball(x-29,75,a[j]*7,jade))+
        arrow([x-9,74],[x-9+u[j]*27,74],brass)+axis(x-55,100,4,28)+
        footer(x,k?(j+1)+' m · '+2*(j+1)+' J':u[j]+' m/s',120));
    }).join(''),templates[p[0]]+'和'+templates[p[1]]+'。'+(k?'另取阻力均为 2 N 的木块，移动距离较长的记录克服阻力做功较多。':v===0?'球重同为 2 N，只改变速度。':v===1?'速度相同，球重不同。':'球重和速度都变了。'),
      '要检验速度的影响，应让球重与其他条件相同。用同一木块移动的路程比较做功还要保证阻力大小相同。'];
  });
  drawLab('physics.interpret-the-distance-at-which-a-model-sound-is-no-longer-detected','把刚听不见的位置放在同一把尺上','拖动乙的距离标记，比较两个阈值。点选环境条件，只阅读档案，不播放声音。',[
    R('乙阈值',1,5,4,' m'),C('环境',['背景相同','甲更嘈杂'])],(v,k)=>{
    const a=k?.8:2;
    return [bench(217,ice)+r(2,j=>{
      const y=53+54*j,x=44+(j?v:a)*34;
      return dyn(38,y-17,charName(j),26)+axis(44,y,5,34)+
        r(4,n=>arcPath([34,y],9+n*6,-44,44,blueSteel))+
        (j?'':k?specks(130,30,23,182,37,grey):'')+
        (j?xdrag(x,y,34):d(x,y,8,orange,slate));
    })+readout(['甲 '+a+' m','乙 '+v+' m',k?'背景不同':v===a?'同位置':v>a?'甲较近':'乙较近']),
      '甲 '+a+' m，乙 '+v+' m。'+(k?'嘈杂背景会影响听辨，不能只比较材料。':v===a?'同一位置，没有显示差别。':'同声源、同厚度与背景下，'+(v>a?'甲':'乙')+'在更近位置已听不见，隔声表现较好。'),
      '把阈值位置放回相同背景、声源和厚度下核对。只能概括本组试读记录。'];
  });
  const chute=(x,y,sz=28,c=teal,rect=false)=>at(x,y,(rect?b(-sz,-13,sz*2,12,c,2):
    p('M-'+sz+' 0Q0-31 '+sz+' 0Q'+sz/2+'-8 0 0Q-'+sz/2+'-8 -'+sz+' 0',c,slate))+
    wire([[-sz,0],[0,19],[sz,0],[0,19],[0,-1]],slate,1.25)+hatch(-5,17,10,8,warm));
  drawLab('physics.jiaoke8-upper-criteria','秒表记录和综合分有什么区别','拖动计时权重，比较两项分数对综合结果的贡献。计时项分数来自评比规则，秒表只给时长。',[
    R('计时权重',0,100,60,'%',10),C('设计分',['80 分','95 分'])],(v,k)=>{
    const a=v*.9,z=(k?95:80)*(1-v/100);
    return [bench(217,sky)+chute(78,51,34,k?coral:teal)+dyn(169,50,'计时 90 分',103)+dyn(169,74,'设计 '+(k?95:80)+' 分',104)+
      b(36,102,180,18,orange,1)+b(36,102,1.8*v,18,teal,1)+xdrag(36+1.8*v,111,1.8)+
      readout(['计时 '+v+'%','贡献 '+fmt(a),'设计 '+fmt(z),'合 '+fmt(a+z)+' 分']),
      '计时贡献 '+fmt(a)+' 分，设计贡献 '+fmt(z)+' 分，加权得 '+fmt(a+z)+' 分。',
      '原记录 90 × 60% + 80 × 40% = 86 分。科学性、外观等指标须另定标准，不能从秒表直接读出。'];
  });
  const flightPair=(id,cone)=>{
    drawLab(id,cone?'同一秒内，纸锥走多远':'纸伞计时到半程，还是落地','拖动时间，同步回放两条竖直轨迹。按等速示意课堂记录，不模拟实际下落加速。',[
      R('经过时间',0,cone?3:8,1,' s',.5),C('条件',cone?['同高','乙起点更高']:['都到地面','乙只计半程'])],(v,k)=>{
      return [halves(sky,sky)+r(2,j=>{
        const x=97+166*j,h=cone?k&&j?90:72:72,y0=124-h,u=cone?j?27:36:j?9:12,
          t=Math.min(h/u*(k&&!cone&&j?.5:1),v),y=y0+u*t;
        return l(x-60,124,x+60,124,slate,2)+l(x-58,y0,x+58,y0,grey,1,'3 3')+
          dyn(x-48,31,charName(j)+' '+fmt(t)+' s',56)+
          (k&&j&&!cone?l(x-56,88,x+56,88,rose,2,'3 3'):'')+
          (cone?polygon([[x-17,y-20],[x+17,y-20],[x,y]],j?gold:teal):at(x,y-16,chute(0,0,22,j?orange:teal),.65))+
          (j?'':vdrag(x+39,y,u));
      }),'时刻 '+v+' s。'+(cone?'甲已降 '+Math.min(120,60*v)+' cm，乙已降 '+Math.min(k?150:120,45*v)+' cm。'+(k?'起点不同，首秒按等时路程比。':'同路程时，用时较短者全程平均速度更大。'):
        '甲全程用 6 s。乙'+(k?'在半程 4 s 停表，不能直接比较全程。':'全程用 8 s，落地用时更长。')),
      '比较同一路程要统一起点、终点。若改比同一段时间内的平均速度，则比较这段时间实际走过的距离。'];
    });
  };
  flightPair('physics.jiaoke8-upper-lab',false);
  flightPair('physics.sk8u-cone-race',true);
  drawLab('physics.jiaoke8-upper-parachute','两把纸伞只改一项','点选不同改动，再选想研究的条件。颜色代表材料，展开宽度代表伞面大小，两边起止标记固定。',[
    C('改动',['仅面积','仅材料','都改变']),C('想检验',['面积','材料'])],(v,k)=>{
    return [halves(sky,sky)+r(2,j=>{
      const x=97+166*j;
      return tap(0,(v+1)%3,dyn(x,39,charName(j)+' · '+(j&&v!==0?'乙材':'甲材'),121)+
        chute(x,71,j&&v!==1?44:27,j&&v!==0?coral:teal)+
        footer(x,j&&v!==1?'较大面积':'原面积',122,v===k?jade:slate));
    }),'目标是比较'+(k?'材料':'面积')+'。'+(v===k?'可在同高度、同终点等条件下记录两把伞的下落时间。':v===2?'两个因素一起改变，无法分辨各自作用。':'改变的条件与要检验的因素不对应。'),
      '先把猜想写成条件和可测结果，例如其他条件相同时，伞面面积不同是否改变落地时间。'];
  });
  drawLab('physics.jiaoke8-upper-trial','三把伞里找可比的一对','点选两次记录，共用同一计时口径。丙只作形状和面积的对照，未提供落地时间。',[
    C('配对',['甲乙','乙丙','甲丙']),C('读数',['落地时间','比较差值'])],(v,k)=>{
    const z=[[0,1],[1,2],[0,2]][v];
    return [r(3,j=>{const x=72+j*108;return tap(0,[0,1,2][j],b(x-50,18,100,119,z.includes(j)?sun:ice,6)+chute(x,61,[24,36,29][j],z.includes(j)?teal:grey,j===2)+dyn(x,39,charName(j),44)+
      gauge(x-37,95,74,9,(k?[0,.85,0]:[6.35,7.2,0])[j]/(k?1:8),jade)+
      footer(x,j===2?'未计时':k?j?'多 0.85 s':'参照项':j?'7.20 s':'6.35 s',93,z.includes(j)?jade:slate));}),
      (v===0?'甲乙只改面积，适合比较。':'所选两伞面积、形状一起改变。')+(k?'乙比甲多用 0.85 s。':'已知甲 6.35 s、乙 7.20 s。'),
      '7.20 − 6.35 = 0.85 s。只比较面积时还要核对形状、材料、高度和起止事件。'];
  });
  drawLab('physics.control-a-hand-crank-speed-and-lamp-comparison','同一盏灯的两档转速','拖动回放游标。两个示意转轮在同样时间内转一圈或两圈，亮度只表示原观察次序。图中无实际接线。',[
    R('回放',0,100,20,'%',10),C('比较',['同一负载','换了灯'])],(v,k)=>{
    return [halves(ice,ice)+r(2,j=>{
      const x=97+j*166;
      return dyn(x,35,j?'快档':'慢档',127)+
        at(x-26,78,d(0,0,26,slate)+r(6,i=>seg([0,0],polar([0,0],22,i*60),sky,2))+ball(20,0,5,gold),1,3.6*(j+1)*v)+
        d(x+35,78,j?28:17,j?gold:warm)+lamp(x+35,78,j&&k?1.45:1)+
        footer(x,j&&k?'另一盏灯':'原灯',98,j&&k?rose:deep);
    })+dragPath(v,z=>polar([71,78],20,3.6*z),0,100,10),
      '进度 '+v+'%。'+(k?'灯已更换，不能将亮度差单独归给转速。':'同一装置、同一负载的两档记录中，快档灯更亮。'),
      '结论限定在这一装置和这两档。其他条件改变或超出观察范围时需要另有记录。'];
  });
  drawLab('physics.eight-upper-sound-pick-a-ruler-test-to-isolate-the-vibrating-length','让钢尺只多伸出 4 cm','拖动尺端改伸出长度，切换初始幅度。虚线表示未拨动时的位置，竖向位移放大示意。',[
    R('乙伸出',6,16,12,' cm'),C('乙幅度',['2 mm','4 mm'])],(v,k)=>{
    return [bench(217,ice)+r(2,j=>{
      const x=78+(j?v:8)*9,y=48+55*j,h=j&&k?20:10;
      return b(24,y,54,24,rock)+l(34,y-3,78,y-3,blueSteel,5)+l(78,y-3,224,y-3,grey,1,'3 3')+
        stroked('M78 '+(y-3)+'Q'+(x-20)+' '+(y-3)+' '+x+' '+(y-3-h),slate,4)+
        (j?xdrag(x,y-3-h,9):'')+dyn(51,y+17,charName(j),31,paper);
    })+readout(['甲 8 cm','乙 '+v+' cm','乙 '+(k?4:2)+' mm',k?'幅度不同':v===8?'同长度':'可对照']),
      '甲伸出 8 cm，初始幅度 2 mm。乙伸出 '+v+' cm、幅度 '+(k?4:2)+' mm。'+(k?'幅度也变了。':v===8?'长度没有差别。':'可用同材质记录比较振动快慢。'),
      '研究长度，固定材料与初始拨动幅度，再记录相同时间内的振动次数。'];
  });
  drawLab('physics.jiaoke8-upper-discussion','纸桥承载要补哪些记录','拖动载荷记录，点选两座桥的跨度。每块代表 10 g，所画为桥面仍平稳时的观察记录。',[
    R('乙物块',1,6,4,' 块'),C('跨度',['相同','乙更短'])],(v,k)=>{
    return [halves(sky,sky)+r(2,j=>{
      const x=97+166*j,w=j&&k?36:62,n=j?v:3;
      return b(x-w,93,12,32,grey)+b(x+w-12,93,12,32,grey)+l(x-w,91,x+w,91,slate,4)+
        r(n,i=>hatch(x-32+22*(i%3),71-20*Math.floor(i/3),21,19,warm))+
        dyn(x,37,charName(j)+' · '+n*10+' g',114)+(j?xdrag(x-45+15*v,112,15):dyn(x,116,'参照',70));
    }),'甲 30 g，乙 '+10*v+' g。'+(k?'跨度不同，不能单独归因于折法。':'还需核对其余条件和桥面平稳的判断标准。'),
      '把“很结实”改写成可复核的载荷记录。一次保持平稳并不直接给出极限承载量。'];
  });
  drawLab('physics.application-performance-claim','路线更长，排放一定多吗','拖动乙的里程，点选每人每千米的排放量。比较同一人完成一次出行的总量，线长表示线路里程。',[
    R('乙里程',4,10,8,' km'),C('乙每千米',['30 g','45 g'])],(v,k)=>{
    const c=k?45:30,z=c*v;
    return [bench(217,ice)+r(2,j=>{
      const y=52+j*55,w=j?v:6;
      return dyn(118,y-14,charName(j)+' · '+w+' km × '+(j?c:45)+' g/km',176)+
        l(36,y,36+18*w,y,teal,4)+b(36,y+9,(j?z:270)/2.5,6,brass,2)+r(w+1,i=>d(36+i*18,y,3,deep))+(j?xdrag(36+w*18,y,18):'');
    })+readout(['甲 270 g','乙 '+z+' g',z===270?'相同':(z>270?'甲':'乙')+'少 '+abs(z-270)+' g']),
      '甲每人 45 × 6 = 270 g。乙每人 '+c+' × '+v+' = '+z+' g。相差 '+abs(z-270)+' g。',
      '每人每千米的数据要乘实际行程。原题乙 240 g，比甲少 30 g。'];
  });
  drawLab('physics.design-an-energy-saving-trial-against-an-equivalent-service-baseline','节电率的分母是哪一周','拖动改造后用电量，点选照明条件。上下两条的长度表示整周用电量，单位 kWh。',[
    R('改后用电',36,72,48,' kWh',3),C('服务',['相同照度与时长','缩短照明'])],(v,k)=>{
    return [bench(217,ice)+r(2,j=>dyn(123,37+j*53,j?k?'改后 · 时长缩短':'改后 · 同服务':'改前 · 60 kWh',189)+
      gauge(37,46+j*53,180,15,(j?v:60)/72,j&&k?orange:teal))+
      l(187,42,187,128,slate,1.3,'3 3')+xdrag(37+v*2.5,107,2.5)+
      readout([v+' kWh','差 '+(60-v),'比值 '+fmt((60-v)/.6)+'%',k?'口径不同':'同任务']),
      '相对改前变化为 (60 − '+v+') ÷ 60 = '+fmt((60-v)/.6)+'%。'+(k?'服务时长也变了，不能仅归因于措施。':v>60?'负值表示比原先更耗电。':'同等照明任务下才可比节电效果。'),
      '节电率按改前为基准，60 降至 48 的节电率为 20%。还要复测、核对其他设备增加的耗电。'];
  });
  drawLab('physics.suke9-lower-house','窗户改进后少开几小时灯','拖动记录天数，比较两座模型小屋的照明条件。每日少用一盏 20 W 的灯 3 小时。',[
    R('天数',1,10,10,' 天'),C('室外条件',['同时晴天','乙为阴天'])],(v,k)=>{
    return [halves(sky,k?grey:sky)+r(2,j=>{
      const x=97+166*j;
      return toggle(1,k,(j&&k?cloud(x+38,47,1):bulb(x+38,43,11))+
        polygon([[x-46,98],[x-46,67],[x,37],[x+46,67],[x+46,98]],paper,slate)+
        b(x-34,67,j?40:22,24,pool,1,blueSteel)+lamp(x+24,79,.81,!j));
    })+axis(49,121,10,26)+xdrag(49+v*26,121,26)+
      dyn(180,35,fmt(.06*v)+' kWh',107),
      '少用 0.02 kW × 3 h × '+v+' = '+fmt(.06*v)+' kWh。'+(k?'天气不同，电量变化不能单独归因于窗户。':'还要确认两屋照明效果一致。'),
      '比较采光设计时，同样的室外亮度与室内照明要求缺一不可。实际用电按功率和时间相乘。'];
  });
  drawLab('physics.normalize-writing-material-mass-by-equal-information-capacity','写完同一篇文章要带多重','拖动字数。同一篇文章分别用两类材料记录，最后不足一片也计一片。点材料查看每片容量。',[
    R('字数',20,300,200,' 字',10),C('突出显示',['甲','乙'])],(v,k)=>{
    const count=[Math.ceil(v/20),Math.ceil(v/100)];
    return [twin(k,(x,j)=>dyn(x,38,j?'每张 100 字':'每片 20 字',135)+
      r(count[j],i=>b(x-25+i*.9,91-i*3,51,14,j?sky:warm,3,brass,.85))+
      footer(x,count[j]+' × '+(j?10:6)+' g',123),1)+xdrag(32+v*.97,83,.97),
      '记录 '+v+' 字，甲重 '+6*count[0]+' g，乙重 '+10*count[1]+' g。'+(k?'乙每张 10 g。':'甲每片 6 g。'),
      '先统一书写量，再按材料所需整片数乘单片质量。200 字需甲 10 片或乙 2 张。'];
  });
  drawLab('physics.jiaoke8-upper-exchange','两根弦同时变短和变紧，能确定原因吗','拖动乙弦的右端，点选张力。比较同材质同粗细弦的理想基频，甲长 1 m，张力为参照。',[
    R('乙弦长度',50,100,75,' cm',5),C('乙张力',['相同','增为四倍'],1)],(v,k)=>{
    const ratio=100/v*(k?2:1);
    return [bench(217,ice)+r(2,j=>{
      const y=49+58*j,w=j?v*1.7:170;
      return l(39,y,39+w,y,grey,1.4,'3 4')+wire(trace(31,i=>[39+w*i/30,y-16*sin(i*6)]),j&&k?brass:jade,2.5)+
        d(39,y,4,slate)+d(39+w,y,4,slate)+(j?xdrag(39+w,y,1.7):'')+dyn(125,y+20,(j?'乙 '+v:'甲 100')+' cm',128);
    })+readout([k?'张力比 4':'张力比 1','基频比',fmt(ratio)+' 倍']),
      '理想模型乙与甲基频比约 '+fmt(ratio)+'。'+(k&&v!==100?'长度和张力都改变，不能只归给一个。':v===100&&!k?'条件都相同。':'只改变了一项，便于检验。'),
      '公开两组长度和张力记录。按理想弦模型，基频与长度成反比，同长度时与张力平方根成正比。'];
  });
  drawLab('physics.jiaoke8-upper-inquiry','一次往返和二十次往返','拖动摆球改变摆长，点选质量。采用小摆角理想单摆，g 取 9.8 m/s²。弧线表示两侧极限位置。',[
    R('摆长',25,100,75,' cm',5),C('摆球',['轻球','重球'])],(v,k)=>{
    const T=2*Math.PI*Math.sqrt(v/980),O=[125,29],q=.88*v,P=polar(O,q,79);
    return [bench(217,ice)+l(67,28,183,28,slate,4)+arcPath(O,q,79,101,brass)+l(125,31,125,131,grey,1,'3 3')+
      seg(O,P,ink)+vdrag(...P,.88*cos(11),ball(...P,k?15:10,k?slate:sky))+readout([v+' cm',k?'重球':'轻球','一次 '+fmt(T)+' s','20 次 '+fmt(20*T)+' s']),
      '小摆角下模拟一次往返约 '+fmt(T,3)+' s，20 次约 '+fmt(20*T)+' s。换成'+(k?'重球':'轻球')+'，同摆长下模型周期相同。',
      '若检验质量的影响，保持摆长和初始摆角相同，记录每组完成相同往返次数的总时间。模型预测不能替代测量。'];
  });
  drawLab('physics.jiaoke8-upper-iterate','灯罩透光记录能否复现','点材料，再拖动复测次数。保持入射光和测点一致。用三次虚拟读数的均值与目标 70 单位比较。',[
    C('材料',templates),R('复测记录数',1,3,2,' 次')],(v,k)=>{
    const a=[[71,64,69],[73,75,71],[67,68,69]][v].slice(0,k),m=fmt(mean(a));
    return [bench(217,dark)+lamp(50,76,1.45)+r(4,j=>l(73,53+15*j,115,53+15*j,gold,2))+
      b(116,36,9,81,[smoke,pool,grey][v],2)+r(k,j=>l(128,61+16*j,128+a[j],61+16*j,gold,4))+
      l(198,40,198,114,moon,1.4,'3 3')+xdrag(128+28*k,119,28,'',1)+readout([...a.map((z,j)=>(j+1)+' 次 '+z),'均 '+m]),
      '材料'+charName(v)+'，当前平均 '+m+'，'+(m>=70?'达到':'未达到')+'目标。'+(k<3?'还可追加复测。':'还要查看各次差异。'),
      '保留材料编号、入射条件、读数和待改项。孤立的一次透光记录不能概括所有条件。'];
  });
  drawLab('physics.lk54-9a-water-evidence','厂房位置能代替透明度吗','沿河拖动位置标记，点选是否查看同日模拟测量。数字代表同一方法得到的透明度读数。',[
    R('河段',1,4,3),C('资料',['地图','加同日测量'])],(v,k)=>{
    const a=[52,46,31,37],x=47+51*(v-1);
    return [bench(217,mint)+wire([[26,90],[64,78],[118,91],[176,80],[221,92]],river,31)+
      landscapeMark(96,60,49,32,grey)+r(4,j=>d(47+51*j,85,5,paper))+
      xdrag(x,85,51)+r(4,j=>k?b(30+51*j,107,34*a[j]/52,5,teal,1)+dyn(47+51*j,127,a[j]+' cm',49):'')+
      readout(['第 '+v+' 段',k?a[v-1]+' cm':'仅有位置',k?'同日可比':'缺少测量']),
      '第 '+v+' 段'+(k?'透明度示例 '+a[v-1]+' cm。透明度差别不直接证明来源。':'只有地图位置，不提供清澈程度。'),
      '优先核对同日、相同方法的水体测量。沿岸位置只是线索，不足以确定水质或成因。'];
  });
  drawLab('physics.observable-variable','怎样把罐上小孔变成比较问题','拖动水量刻度，检查两份模拟记录是否有相同终点。两孔面积不同，仅比较相同初始条件下的流出时间。',[
    R('乙流出量',20,60,40,' mL',10),C('乙孔面积',['与甲相同','甲的两倍'],1)],(v,k)=>{
    return [halves(sky,mint)+r(2,j=>{
      const x=97+166*j,q=j?v:40;
      return dyn(x,34,(j?'乙':'甲')+'流出 '+q+' mL',133)+vessel(x-34,44,68,64,1-q/80)+d(x+34,104,k&&j?6:3,ink)+
        drop([x+46,110],blue,.58)+footer(x,q/(j&&k?10:5)+' s',96)+(j?vdrag(x,44+.8*q,.8):'');
    }),'模拟恒定流量下，乙流出 '+v+' mL 用 '+v/(k?10:5)+' s。'+(v!==40?'两次流出量不同，不宜按用时直接比较。':k?'两次流出量相同，可比较孔面积不同对应的用时。':'孔面积也相同，缺少面积对照。'),
      '把问题改为其他条件相同时，不同孔面积下流出相同体积的时间是否不同。数据为简化示例，实际流量还受液位等影响。'];
  });
  drawLab('physics.suke8-lower-streamline','车身外形与阻力的可比条件','拖动乙的阻力示例，保持甲为 45 N。点选车速条件，红箭头长度表示阻力。',[
    R('乙阻力',27,54,36,' N',3),C('速度',['同速','乙更快'])],(v,k)=>{
    return [bench(217,sky)+r(2,j=>{
      const y=53+58*j;
      return at(175,y,b(-26,-14,48,16,teal)+
        (j?polygon([[-27,-7],[-6,-22],[12,-19],[32,-6]],jade,deep):b(-20,-26,36,14,slate))+
        d(-16,3,6,ink)+d(11,3,6,ink))+forceLine(143,y-7,-(j?v:45),2,rose)+
        forceLine(197,y-19,j&&k?30:15,1,jade)+(j?xdrag(143-v*2,y-7,-2):'');
    })+readout(['甲 45 N','乙 '+v+' N',k?'车速不同':'差 '+fmt((45-v)/.45)+'%']),
      '以甲为基准，阻力减小率 (45 − '+v+') ÷ 45 ≈ '+fmt((45-v)/.45)+'%。'+(k?'速度也改变，不能归因于外形。':'其余条件也相同时，才可评价外形差异。'),
      '乙为 36 N 时，减小 9 N，即 20%。若算出负值，表示阻力增大。'];
  });
  drawLab('physics.suke9-upper-battery-evaluation','一次电压读数能说明稳定吗','拖动测量序号，点选是否使用同一负载。图为五次模拟数据，纵轴只画 1.2 到 1.6 V 区间。',[
    R('已看次数',1,5,1),C('条件',['同负载','中途换负载'])],(v,k)=>{
    const a=[1.55,1.53,1.4,1.49,1.43],X=i=>40+i*42,P=i=>[X(i),117-200*(a[i]-1.2)];
    return [bench(217,ice)+l(40,37,40,117)+axis(40,117,4,42)+wire(trace(v,P),jade,3)+r(v,j=>d(...P(j),5,teal))+
      (k?l(103,33,103,115,rose,2,'3 4'):'')+xdrag(X(v-1),117,42)+readout(['第 '+v+' 次',a[v-1]+' V',k?'条件有变':'同负载',v===1?'不足判稳':'极差 '+fmt(1.55-Math.min(...a.slice(0,v)))]),
      '第 '+v+' 次为 '+a[v-1]+' V。'+(k?'第三次起改变负载，不能用全段判断同条件稳定性。':v===1?'一次较高不能说明一直稳定。':'检查单位与连续多次读数，再按允许波动范围评价。'),
      '同负载、同计量单位、同样测量规则才便于复核。极差为已查看记录中最大值与最小值之差。'];
  });
  return labs;
})();
