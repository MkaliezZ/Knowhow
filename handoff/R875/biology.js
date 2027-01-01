// Change only the parameters specified by an activity.
// Local diagrams separate observations and model outputs.
const biology875Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('biology875');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'biology-875-'+id.slice(8),question,controls,check,(values,show)=>{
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
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+txt(left-24,y+5,lo,47,ink,14)+txt(left+w+24,y+5,hi,47,ink,14)+grip(u,y,i,unit);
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
  const mark=(P,c=ink,h=3)=>d(...P,h,c,paper,1);
  const polygon=(pts,col='#91d5bf55',stroke=ink,w=2)=>p('M'+pts.join('L')+'Z',col,stroke,w);
  const sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');

  const shades=[blue,teal,ochre,violet,'#966565','#506789'],tints=[sky,mint,sun,'#eddff6','#efcdca','#d8e1f2'];
  const rangeN=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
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
      const box=root.querySelector('.biology875'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
  const bgTrack=(x,y,w,h=8,c=smoke)=>b(x,y-h/2,w,h,c,h/2);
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
  const lineBar=(x,y,w,val,max,color=jade,h=13)=>bgTrack(x,y,w,h,ice)+b(x,y-h/2,Math.max(0,w*val/max),h,color,3);

  // Biological observations are represented as annotated drawings. A hotspot
  // changes what can be read, never the stored exercise or its answer.
  const plum='#74417d',pink='#ffc3c3',rasp='#a24161',blush='#fbebed',plumice='#efe1f5',clay='#915d38',
    oak='#785536',lime='#cfe39f',saffron='#f6aa49',glass='#bce1e5',sea='#288d96',snow='#edf9fe';
  const oval=(x,y,rx,ry,fill,stroke='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  const shade=(opacity,art)=>'<g opacity="'+opacity+'">'+art+'</g>';
  const stroked=(path,color=ink,w=1.6,fill='none')=>p(path,fill,color,w);
  const glint=(x,y,s=3,c=ink)=>d(x,y,s,c)+d(x-s*.3,y-s*.4,s*.3,paper);
  const target=(i,v,choice,P,size=13)=>tap(i,choice,d(...P,size,'none',v===choice?gold:paper,v===choice?3:1.6)+
    d(...P,size+1,'transparent',v===choice?ochre:jade,.8)+d(...P,Math.max(size,17),'transparent'));
  const focus=(x,y,h=35)=>d(x,y,h+2,paper,ink,1.5)+d(x,y,h,snow,smoke,1.8);
  const leafBlade=(x,y,s=1,a=0,c=leaf)=>at(x,y,p('M0 0Q-20-20 0-34Q20-20 0 0Z',c,jade,1.2)+
    stroked('M0 0V-27M0-9L-6-16M0-17L6-23',jade,1),s,a);
  const flower=(x,y,s=1,c=pink)=>at(x,y,r(5,i=>oval(...polar([0,0],7.6,i*72-90),6,6,c,rasp,.75))+d(0,0,5,gold,ochre,.9),s);
  const grassBlade=(x,y,s=.7)=>at(x,y,stroked('M0 0Q-2-12-10-16M0 0L1-20M0 0Q5-13 11-14',jade,2),s);
  const hillside=(x,y,n)=>r(n,j=>grassBlade(x+j*14,y-(j%2)*4,.46+j%3*.07));
  const bird=(x,y,s=1,color=blue,beak=gold)=>at(x,y,p('M-7 0L-23-5L-15 3L-22 8L-3 6Z',color,ink,1.1)+
    oval(-1,0,15,10,color,ink,1)+d(10,-8,8,color,ink,1)+p('M17-9L25-6L17-5Z',beak,ink,.7)+
    p('M4 0Q-2 8-17 3Q-6-11 4 0Z',paper)+glint(12,-10,1.9)+stroked('M-3 9L-4 15H-1M4 9L5 15H8',oak,1.4),s);
  const plumage=(x,y,s=1,color=sky,a=0)=>at(x,y,p('M0 12Q-22-2-10-27Q-5-39 0-46Q23-15 0 12Z',color,ink,1.2)+
    l(0,22,0,-36,ochre,1.4)+r(6,i=>stroked('M-9 '+(i*5-26)+'l9 7l8-6',blue,1)),s,a);
  const smallStem=(x,y,s=1)=>at(x,y,stroked('M0 0Q5-18 0-49',jade,3)+
    leafBlade(1,-15,.71,-55)+leafBlade(2,-24,.74,52)+leafBlade(0,-45,.46,0),s);
  const bulb=(x,y,h=17,c=gold)=>d(x,y,h,c)+r(12,i=>seg(polar([x,y],h+3,i*30),polar([x,y],h+6,i*30),ochre,1.4));
  const seed=(x,y,s=1,c=warm)=>at(x,y,p('M-10 2Q-9-10 7-8Q15 2 5 7Q-8 12-10 2Z',c,clay,1)+stroked('M-6 2Q0 5 4 1',ochre,1.2),s);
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
  const darkSky=()=>b(16,16,328,124,night,8)+specks(47,19,21,318,114);
  const world=(x,y,s=1)=>at(x,y,d(0,0,15,'#479ec5',paper,1)+
    p('M-12-6L-8-11L-2-10L2-7L-2-4L-7-2L-9 5L-13 1ZM5-12L10-8L14-2L9 1L8 9L4 12L2 5L-2 3L0-1L5-4Z',lime)+
    p('M-9-12A15 15 0 1 1-8 12Q12 3-9-12Z','#072a4728'),s);
  const sunDisk=(x,y,h=18)=>at(x,y,bulb(0,0,17,saffron)+
    r(9,j=>d(...polar([0,0],3+j*1.18,j*51),1.2+j%2,gold)),h/17);
  const traverse=(points,dist,v)=>{
    const i=dist.findIndex(z=>z>=v);
    return i<1?points[0]:mix(points[i-1],points[i],(v-dist[i-1])/(dist[i]-dist[i-1]));
  };
  const mist=(x,y,n=4)=>r(n,i=>l(x+i*12,y,x-4+i*12,y+8,river,1.6));
  const rainday=(x,y,s=1)=>at(x,y,cloud(0,-3,.97)+mist(-11,1,3),s);
  const flake=(x,y,h=1)=>at(x,y,r(6,i=>at(0,0,stroked('M0 0V-17M-4-14L0-10L4-14M-5-10L0-6L5-10',deep,1.5),1,i*60)),h);
  const clam=(x,y,s=1)=>at(x,y,p('M-14-5Q0-22 14-5L4 11H-4Z',chalk,clay,1)+r(5,j=>l(0,9,(j-2)*5,-7+Math.abs(j-2),clay,.9)),s);
  const strata=(x,y,w=154,h=97)=>at(x,y,b(0,0,w,h,sand,5)+r(4,i=>b(0,i*h/4,w,h/4,[sand,ochreLight,rock,warm][i],1)+
    r(6,j=>l(3+j*w/6,i*h/4+8,7+j*w/6,i*h/4+10,oak,1))));
  const wind=(x,y)=>at(x,y,stroked('M-19-4H8Q24-5 13-13Q8-17 4-11M-10 4H15M-16 10H4Q20 10 13 18',blue,2));
  const frog=(x,y,s=1)=>at(x,y,oval(0,0,18,12,leaf,jade,1.2)+r(2,j=>d(j?9:-9,-9,6,lime,jade,1)+glint(j?9:-9,-9,3)+
    oval(j?14:-14,9,9,4,grass,jade,1.2))+stroked('M-7 1Q0 9 7 1',jade,1),s);
  const schoolYard=(col=sky)=>b(17,17,326,122,col,8)+b(17,102,326,37,grass,6)+hillside(28,134,21);
  const timber=(x,y,s=1)=>at(x,y,b(-29,-10,54,20,warm,3,oak,1)+oval(24,0,6,10,sand,clay,1.3)+oval(24,0,3,6,warm,oak,1)+
    stroked('M-21-5H12M-24 2Q-8-1 8 5',clay,.8),s);
  const cottage=(x,y,s=1)=>at(x,y,b(-42,-24,84,53,sand,2,oak,1)+p('M-51-24L0-58L51-24Z',orange,clay,1.6)+
    b(-14,-3,26,32,clay,2)+r(2,j=>b(j?19:-35,-13,16,20,sky,1,oak,1)+l(j?27:-27,-12,j?27:-27,7,oak,1)),s);
  const beetle=(x,y,t,s=1)=>at(x,y,stroked('M-11-11L-6-4H6L11-11M-12 3H12M-11 13L-5 7H5L11 13M-8-15L0-10L8-15',ink,1.4)+
    oval(0,1,7,12,oak)+glint(0,-9,5.6)+
    (t?r(2,i=>at(i?3:-3,-5,oval(0,t*4,4,4*t+1,t===2?water:warm,deep,.65),1,i?-26:26)):'')+
    r(3,j=>l(-3,2+j*3,3,2+j*3,rock,.9)),s);
  const fir=(x,y,h=60,c=jade)=>at(x,y,
    stroked('M0 0V-75',oak,3.4)+r(8,i=>at(0,-14-i*8,r(2,j=>{
      const f=j?1:-1,u=f*(27-i*3);
      return l(0,-6,u,7,c,2.6)+r(6,m=>l(m*u/6,-6+m*13/6,m*u/6+f*4,-10+m*13/6,leaf,1.8));
    }))),h/76);
  const fish=(x,y,s=1,spread=1,c=orange)=>at(x,y,
    p('M17 0L39 '+(-19*spread)+' Q29 0 39 '+(19*spread)+'Z',gold,ochre,1.4)+p('M-15-7Q-2-25 9-11ZM-6 12L4 21L9 8Z',orange,clay,1.2)+
    oval(-3,0,25,14,c,ochre,1.3)+p('M-1 0L10 10L14 3Z',gold,ochre,.8)+
    glint(-18,-4,4)+stroked('M-10-10Q-3 0-10 10',clay,1.2),s);
  const traceFossil=(x,y,s=1)=>at(x,y,stroked('M-22 10Q-23-8-10-13Q13-20 16-3Q17 14-2 14Q-13 10-10 1Q-6-8 4-3T0 5',oak,3)+
    r(8,i=>seg(polar([0,0],14,23*i-99),polar([0,0],19,23*i-105),clay,1.6)),s);
  const snail=(x,y,s=1)=>at(x,y,stroked('M-16 7Q0 12 19 2L15-7L10-8M18 3L21-8',jade,3.5)+oval(-1,-2,12,12,ochreLight,clay,1.4)+
    p('M6 5Q-8 8-9-3Q-5-14 2-9Q9-2 0 0L-3-3','none',clay,1.4),s);
  const poolEdge=()=>b(17,17,326,122,sky,6)+p('M17 69Q118 63 183 70T343 68V138H17Z',water)+swell(29,87,4)+swell(241,105,5);
  const canopy=(x,y,s=1)=>at(x,y,oval(0,0,15,12,leaf,jade,1.4)+d(1,-1,4,grass)+l(0,0,10,-9,jade,1.3),s);
  const sheep=(x,y,s=1)=>at(x,y,
    r(4,j=>l(-23+j*15,8,-24+j*15,26,oak,6))+oval(-4,-4,32,21,chalk,grey,2)+
    r(10,j=>d(...polar([-5,-9],19,j*36),10,paper))+oval(24,-4,12,16,oak)+
    oval(34,-15,8,4,clay)+glint(27,-9,3)+l(30,4,35,3,pink,1.2),s);
  const horse=(x,y,s=1,c=ochreLight)=>at(x,y,
    stroked('M21-7Q39-9 42 7T46 18',oak,5)+
    r(4,j=>stroked('M'+[-19,-14,12,18][j]+' 4l'+(j%2?4:-5)+' 22',clay,4))+
    p('M-16 6L-33-17L-47-13Q-54-22-34-33L-32-41L-27-34L-22-42L-22-30L-7-12Q25-20 25 0Q25 16-17 8Z',c,clay,1.3)+
    glint(-33,-25,2.5)+stroked('M-23-28L-12-15',oak,4),s);
  const lens=(atPoint,label,box,idx,active,index=0)=>tap(index,idx,
    seg(atPoint,box,deep,1.4)+d(...atPoint,12,'none',idx===active?gold:paper,2.5)+
    tile(box[0]-44,box[1]-12,88,24,label,idx===active?gold:paper,ink,13)+d(...atPoint,18,'transparent'));
  const patch=(x,y,w,h,col=grass)=>b(x,y,w,h,col,5,jade,1.4)+r(3,i=>l(x+5,y+h*(i+1)/4,x+w-5,y+h*(i+1)/4,'#ffffff65',1.1));
  const badge=(x,y,s,c=deep,w=85)=>b(x-w/2,y-11,w,22,c,5)+txt(x,y+4,s,w-3,paper,12.5);
  const plantBed=(x,y,w=140,h=45)=>patch(x,y,w,h,grass)+r(5,i=>grassBlade(x+12+i*(w-24)/4,y+h-6,.63));
  const sprout=(x,y,color=gold,h=1)=>at(x,y,stroked('M0 0V-38',jade,2)+leafBlade(1,-14,.5,63)+leafBlade(-1,-7,.52,-62)+
    r(4,j=>oval((j%2?1:-1)*3,-27-4*j,2.7,4,color,clay,.7)),h);
  const proofBox=(x,y,index,names,v,w=116)=>names.map((s,i)=>tap(index,i,tile(x-w/2,y+28*i,w,26,s,i===v?gold:paper,ink,13))).join('');
  const chartBG=(x=22,y=16,w=316,h=121)=>b(x,y,w,h,ice,7)+r(3,j=>l(x+13,y+23+j*31,x+w-13,y+23+j*31,fog,1.5));
  const pond=(x=175,y=91,s=1)=>at(x,y,oval(0,0,101,31,water,river,1.6)+
    r(3,j=>grassBlade(-79+j*12,-11-j*2,.87))+swell(35,0,3)+swell(-39,13,4),s);
  const shortMap=(x,y,w=171,h=119)=>b(x,y,w,h,lime,7)+
    stroked('M'+(x+4)+' '+(y+h*.63)+'q23-27 48-14t48-14l'+(w-105)+' -18',river,7)+
    wire([[x+13,y+11],[x+38,y+50],[x+w-28,y+64],[x+w-13,y+h-11]],paper,4);
  const pin=(x,y,i=0,c=coral)=>at(x,y,p('M0 0Q-13-12-13-20A13 13 0 1 1 13-20Q13-10 0 0Z',c,paper,1.2)+txt(0,-16,i,20,paper,12));
  const boxBand=(x,y,w,h,active)=>b(x,y,w,h,'transparent',6,active?ochre:smoke,active?2.3:1);
  const recorder=(x,y,names,v,idx=0,w=137)=>b(x-2,y-5,w+4,names.length*28+10,smoke,8)+
    r(names.length,j=>tap(idx,j,tile(x,y+j*28,w,27,names[j],j===v?gold:paper,ink,13)));
  const siteTag=(x,y,u,c=jade)=>d(x,y,10,c,paper,1.3)+txt(x,y+4,u,18,paper,12);
  drawLab('biology.artificial-selection-vs-environmental-selection','同样多的早结籽植株，选择过程一样吗','拖动记录代次，点不同来源。两图故意给出相同数量，每列 10 株，黄色表示早结籽。只比较题给选择情境。',[R('记录代次',1,5,3,' 代'),C('来源',['人为留种','干季记录','只有现状'])],(v,k)=>{
    const n=v+2,g=b(17,17,326,122,ice,8)+
      (k===2?barLabel(88,'前期资料缺失',123,deep,42):
        r(5,j=>tap(0,j+1,b(26+24*j,35,22,78,j+1===v?sun:paper,3)+
          r(10,i=>b(32+24*j,102-7*i,10,6,i<j+3?gold:teal,1))+txt(36+24*j,130,(j+1)+'代',21,deep,11))))+
      b(158,26,175,104,grass,7)+r(10,j=>sprout(176+j%5*34,77+Math.floor(j/5)*45,j<n?gold:teal,.84))+
      (k===0?wire([[165,39],[165,29],[320,29],[320,39]],ink,2):k===1?sunDisk(316,42,12):'')+
      barLabel(245,k===2?'仅有一次照片':'早结籽 '+n+' 株',125,deep,31);
    return [g,['管理者按目标选择留下种子的植株，属于人工选择。','干季无人挑选，早结籽的个体留下更多后代，这是与环境有关的自然选择线索。','一张照片不能交代哪些个体留下后代。可在不同代次查看单帧，仍需另查繁殖来源。'][k]+
      '当前示例中 10 株有 '+n+' 株早结籽，图示数字不是遗传预测。',
      '两种过程都要看哪些个体留下后代和差异能否遗传。只比较目前外形相似，不能判定形成原因。'];
  });
  drawLab('biology.biodiversity-levels-species-genes-ecosystems','记录范围拉近，会漏掉哪种多样性','从整片山地进入湿地，再看同一种睡莲里的不同花色。切换品系记录，检查只看物种名录会漏掉什么。',[C('观察层次',['整片山地','湿地名录','睡莲品系']),C('品系记录',['保留三类','仅剩一类'])],(v,k)=>{
    const flowers=[gold,k?gold:pink,k?gold:paper],g=schoolYard()+
      (v===0?r(3,i=>fir(46+i*29,108,54+i%2*26))+plantBed(123,83,72,40)+pond(265,107,.68)+
        r(3,i=>tap(0,i===2?1:0,barLabel(68+i*103,['林地','草甸','湿地'][i],79))):
        v===1?pond(180,89,1.47)+bird(123,76,1.13)+frog(192,103,.9)+canopy(251,75,1.06)+flower(252,62,.68,flowers[0])+
          r(3,i=>tap(0,i===2?2:1,barLabel(96+84*i,['野鸭','蛙','睡莲'][i],68))):
          pond(179,89,1.51)+r(3,i=>canopy(102+77*i,90,2)+flower(102+i*77,71,1.63,flowers[i]))+
          barLabel(179,'一种睡莲 · '+(k?'一':'三')+'种花色',184))+
      (v<2?tap(0,v+1,d(258,84,28,'transparent',paper,2)+l(276,105,293,122,clay,5)):'')+
      tap(1,1-k,barLabel(106,k?'品系记录 · 1':'品系记录 · 3',115,jade,125));
    return [g,['森林、草甸和湿地是不同生态系统。图中用放大圈标出湿地。','野鸭、蛙和睡莲是不同物种的例子。两份品系记录里，睡莲仍只占名录的一项。','在题设花色差异具有遗传基础的条件下，同种里的不同类型体现遗传多样性。'][v]+
      '当前同种睡莲记录有 '+(k?1:3)+' 类。物种名称可以保持不变。',
      '先看比较对象。种内可遗传的差异、不同物种和不同生态系统，分别对应遗传、物种和生态系统三个层次。'];
  });
  drawLab('biology.biotic-abiotic-factor-and-relevance','树和树下的光，该记在哪一栏','点树冠、光束、鸟或草丛。再拖动树冠宽度看遮挡。四条光线只表示几何遮挡，不代表实测照度。',[R('树冠宽度',40,136,92,' 格',2),C('观察点',['树冠','光照','食虫鸟','草本'])],(v,k)=>{
    const n=[-55,-18,18,55].filter(a=>Math.abs(a)<=v/2).length;
    const g=schoolYard()+sunDisk(46,41,14)+r(4,i=>{const x=132+[-55,-18,18,55][i];return arrow([x,24],[x,Math.abs(x-132)>v/2?104:50],ochre)})+
      b(126,52,12,68,oak,3)+oval(132,63,v/2,20,leaf,jade,1.6)+oval(132,118,v/2,10,'#24745655')+
      bird(265,88,.94)+beetle(245,117,1,.67)+r(3,j=>grassBlade(304+j*12,115,1.22))+
      drag(0,gripAt([132+v/2,63]),.5)+barLabel(267,k===1?'非生物条件':'生物因素',126)+
      r(4,i=>target(1,k,i,[[118,64],[75,34],[265,88],[314,101]][i],14));
    return [g,['树属于生物，树冠还能改变树下环境。','光照是非生物条件。四束示意光中有 '+n+' 束落入树冠投影范围。','食虫鸟是可能影响昆虫数量的生物因素。','草本植物可为动物提供食物，本身也是生物。'][k],
      '生物因素和非生物条件需分开记录。若植被、温度和动物数量都变了，只凭两地记录不能把全部差异归给一个因素。'];
  });
  const woodlouse=(x,y,s=1)=>at(x,y,r(6,j=>oval(j*4-10,0,5,6+3*sin(j*36),grey,night,.9))+
    stroked('M-12-2L-18-6M-12 2L-18 6',ink,1.2),s);
  drawLab('biology.jishao-r357-two-factors','暗处也更湿，怎样分开这两条记录','先看两地观察卡。分别对齐明暗或干湿，比较变化的条件有几项。资料没有提供的组合用问号表示。',[C('比较',['原来两处','相同明暗','相同干湿'])],v=>{
    const g=halves(ice,ice)+r(2,j=>{
      const x=96+j*166,dark=!j||v===1,wet=!j||v===2;
      return tap(0,(v+1)%3,b(x-71,25,142,80,dark?night:sand,7)+
        (wet?r(4,i=>drop([x-44+29*i,40],water,.58)):'')+
        (j&&v?barLabel(x,'记录未知',97,ink,77):r(j?1:5,i=>woodlouse(x-30+i%3*32,68+Math.floor(i/3)*23,.66)))+
        txt(x,128,(dark?'阴暗':'明亮')+' · '+(wet?'潮湿':'干燥'),137,deep,13))});
    return [g,['甲较暗又潮湿，乙较亮又干燥，两项条件同时不同。符号只表示题中的多与少。','假如两边都阴暗，干湿不同，原卡没有右边这个组合的数量记录。','假如两边都潮湿，只改明暗，缺少的记录仍然不能从原卡补出。'][v],
      '阴暗属于光照条件，潮湿属于水分条件。两者同时变化，不能仅据所见数量断定只和光照有关。'];
  });
  drawLab('biology.jishao-r354-includes-versus-affects','“包括”和“影响”能交换吗','拖动树冠边缘，再切换两种连线。看光、水、空气组成哪一栏，以及树冠能改变什么。雨滴只表示模型里的路径。',[R('树冠半宽',12,66,36,' 格',2),C('关系',['组成','相互作用'],1)],(v,k)=>{
    const blocked=rangeN(7).filter(i=>Math.abs(i-3)*21<v).length;
    const g=schoolYard()+l(108,83,108,119,oak,9)+
      r(7,i=>{const x=45+21*i,stop=Math.abs(i-3)*21<v;
        return l(x,26,x,stop?60:104,river,1.3,'5 4')+drop([x,stop?53:102],blue,.54)})+
      oval(108,73,v,14,leaf,jade,1.5)+sliderPoint([108+v,73],1)+
      b(188,25,147,105,ice,7)+txt(262,48,k?'树冠':'非生物环境',133,deep,14)+
      arrow([232,58],[232,94],teal)+tap(1,1-k,tile(247,65,73,25,k?'影响':'包括',sun))+
      txt(262,118,k?'林下的落雨分布':'光、水、空气',133,jade,13);
    return [g,k?'七条简化的竖直路径中有 '+blocked+' 条先遇树冠。叶片会截留或改变雨水去向，实际落到地面的量还需测量。':'“包括”列出环境的组成。光、水和空气即使受树冠影响，仍然属于非生物条件。',
      '组成关系说一个整体包含哪些部分。树冠改变林下雨滴分布，表达的是生物与环境的相互作用。'];
  });
  drawLab('biology.jishao-r354-organism-or-setting-changes','箭头从哪里出发','拖动观察进度。看鸟喙和花筒的配合，再换成树冠遮阴或落叶覆盖，区分结构适应与环境变化。',[R('示意进度',0,100,60,'%'),C('现象',['细长鸟喙','树冠遮光','落叶覆盖'])],(v,k)=>{
    const t=v/100,x=74+123*t;
    const g=schoolYard()+(k===0?
      l(259,115,263,79,jade,5)+p('M219 56L217 91L263 80L275 69Z',pink,rasp,1.4)+flower(271,72,1.12)+
      drag(0,bird(x,83,1.46,blue)+p('M'+(x+24)+' 68l48 6l-48 1Z',ink),1.23):
      k===1?sunDisk(55,39,13)+l(154,110,154,61,oak,8)+oval(154,60,17+96*t,26,leaf)+
        oval(199,116,19+89*t,11,'#26596f59')+sliderPoint([171+96*t,58],.96):
        b(62,99,238,27,sand,4)+r(8,i=>leafBlade(62+i*29,99,.86,51,ochreLight))+
        r(4,i=>drop([92+i*54,115],river,.57))+r(3,j=>arrow([127+j*53,75],[127+j*53,70-34*t],river,'4 3')))+
      barLabel(265,k?'影响周围条件':'结构与取食',119,deep,34);
    return [g,['细长鸟喙可以伸入花筒，说明结构与取食方式相适应。','树冠改变林下得到的光照，属于生物影响周围环境。','落叶覆盖会影响地表水分散失。虚线表示水分离开的方向，未给蒸发速率。'][k],
      '鸟喙与花筒的配合讲适应。树冠遮光、落叶覆盖地面改变环境条件，讲生物对环境的影响。'];
  });
  drawLab('biology.pond-abiotic-columns','池塘调查里，哪个数字代表生物','点水面浮萍、刻度或太阳，切换要记录的项目。再拖动数量，比较单位和所属栏目。',[R('浮萍株数',1,9,6,' 株'),C('指标',['浮萍','水深','光照','水温'])],(v,k)=>{
    const g=poolEdge()+tap(1,2,sunDisk(64,37,13)+d(64,37,21,'transparent'))+
      tap(1,0,r(v,i=>canopy(54+i*18,76+(i%2)*14,.81)))+
      tap(1,1,l(217,43,217,123,oak,5)+r(6,i=>l(218,62+12*i,226,62+12*i,paper,1.7))+
        b(205,41,34,90,'transparent',1))+
      tap(1,3,b(258,50,11,64,paper,6,deep,1)+b(261,74,5,38,coral,3)+d(263.5,114,8,coral)+b(242,36,38,87,'transparent',2))+
      barLabel(157,k?'非生物条件':'生物记录',116)+barLabel(123,[v+' 株浮萍','水深 · 厘米','光照时长 · 小时','水温 · ℃'][k],133,ink,121);
    return [g,k?'所选的是环境条件。画中数量滑块只影响浮萍，不填入任何缺失的环境读数。':'浮萍是水生植物。画面 '+v+' 株，单位是株，属于生物计数。',
      '水、空气、光和温度属于非生物条件。数值本身不能决定分类，浮萍株数应从环境条件栏移出。'];
  });
  drawLab('biology.label-pressure-response-and-self-regulation-on-a-concept-map','分区管理之后，植被就恢复了吗','沿事件线逐项核对。读原有范围、客流变化、实施日和后续观察日。示例曲线只表示时间关系。',[R('档案节点',1,5,3,' 期'),C('证据',['含后续观察','仅到实施日'])],(v,k)=>{
    const x=j=>46+j*49,y=[59,79,101,90,62],n=Math.min(v,k?3:5);
    const g=chartBG()+b(35,47,217,25,mint,3)+txt(291,63,'原区间',74,jade,12)+
      l(x(1),43,x(1),114,coral,1.4,'4 3')+l(x(2),43,x(2),114,blue,1.4,'4 3')+
      txt(x(1),35,'压力',45,coral,12)+txt(x(2),35,'管理',48,blue,12)+
      (n>1?wire(rangeN(n).map(j=>[x(j),y[j]]),jade,2.8):'')+
      r(5,j=>tap(0,j+1,(j<n?mark([x(j),y[j]],jade,5):k&&j>2?txt(x(j),86,'？',21,clay,14):'')+
        tile(x(j)-21,112,42,23,j+1,j===v-1?gold:paper,ink,12)))+
      barLabel(292,'植被',63,deep,105);
    return [g,k&&v>3?'实施后的指标记录被收起，不能从管理实施日补出恢复结果。':
      ['先记植被指标原来所在的区间。','游客突然增多属于压力，指标也出现变化。','分区管理是措施，实施日不等于恢复日期。','第一次后续观察尚未回到原区间。','后续指标回到原区间。这是一条结果记录，不能把所有原因都归给管理。'][v-1],
      '压力、管理措施与系统变化分别登记。要判断管理影响和自我调节作用，还应考虑其他条件和可比资料。'];
  });
  const streamView=(x,v,rain,known)=>at(x,0,b(0,39,155,90,grass,6)+
    wire([[1,66],[42,88],[87,73],[151,97]],known?[water,muted,glass][v]:grey,34)+
    r(3,i=>tree(20+i*22,120,.71))+(rain?rainday(103,62,.86):'')+(known?'':barLabel(77,'缺少记录',89,ink,85)));
  drawLab('biology.compare-river-recovery-phases-with-a-matched-reach','同一场雨，两段小河怎样比较','切换旧照片、客流增加后和治理后的记录。点相邻河段打开同一时期的比较栏。示意图中的水色不能替代水质检测。',[C('时期',['旧照','客流增加','治理以后'],2),C('相邻段',['无资料','加同口径记录'])],(v,k)=>{
    const g=streamView(20,v,v===2,true)+tap(1,1-k,streamView(185,v===2?2:0,v===2&&k,k))+
      (v===1?r(4,j=>person(54+20*j,79,blue,.64)):'')+
      barLabel(97,'治理河段',101)+barLabel(263,'相邻未治理段',126);
    return [g,['旧照中同一段水色较清。','客流增加后的照片中河水发黑，时间相邻不能独自确定原因。','治理以后水色有所恢复，但当年降雨也增加。'][v]+(k?'右图是比较方式示例，应逐项核对相邻未治理段的同期水色和降雨资料。':'右边缺少同期比较。'),
      '分栏保留时间、河段状态和相关事件。对照同一时期邻近河段有助于区分共同变化与局部变化。'];
  });
  drawLab('biology.distinguish-a-park-system-list-from-one-sites-species-list','公园的数量，可以当作植物种数吗','点虚构地图上的甲园，或换到合计清单。先找正在数什么，再核对单位。',[C('范围',['公园名单','甲园名录','若干园合计'])],v=>{
    const g=shortMap(17,18,175,119)+
      [[57,71],[101,117],[149,60]].map(([x,y],i)=>tap(0,i?0:1,pin(x,y,charName(i),v===1&&i?grey:coral)+d(x,y-14,18,'transparent'))).join('')+
      b(199,18,144,119,ice,7)+
      [r(3,j=>tap(0,j===0?1:0,tile(211,27+j*28,119,26,charName(j)+'园',j?paper:mint)))+txt(270,126,'3 座公园',106,deep,13),
        r(6,i=>sprout(229+i%3*41,64+42*Math.floor(i/3),shades[i],.79))+txt(270,128,'6 种植物',113,jade,13),
        r(10,i=>b(214+i%5*23,47+Math.floor(i/5)*23,19,19,i<3?teal:paper,4))+txt(271,122,'覆盖约三成',117,ink,13)][v];
    return [g,['名单每行是一座公园，三行就是三座。点甲园，改看一座园内的植物。','六个符号代表甲园表中列出的六种植物，不能改成六座公园，也不是六株。','十格表示这类清单的整体，约三成是若干园合计覆盖的份额。'][v],
      '公园、植物物种和名录覆盖份额使用不同单位。汇报时保留表题与实际统计范围。'];
  });
  const doveTree=(x,y,s=1)=>at(x,y,l(0,37,0,-32,clay,4)+leafBlade(0,5,1.13,-68)+leafBlade(0,14,1.08,53)+
    r(2,i=>at((i?1:-1)*12,-24,p('M0 0Q-23 13 0 32Q16 7 0 0Z',paper,grey,.9),i?.68:.97,i?-34:36))+d(0,-24,5,rasp),s);
  drawLab('biology.distinguish-rare-species-examples-and-types-of-conservation-in-a-concept-map','珙桐是对象，迁地保护是行动','在概念图上点树、地图箭头和湿地，追踪实例、威胁与保护措施各指什么。',[C('观察图',['珙桐','迁地保护','湿地缩小','保留湿地'])],v=>{
    const g=schoolYard()+tap(0,0,doveTree(70,80,1.18)+d(70,80,23,'transparent'))+
      tap(0,1,arrow([101,62],[175,62],deep,'4 3')+cottage(204,75,.62)+b(104,46,76,33,'transparent',3))+
      tap(0,v===2?3:2,pond(259,105,v===2?.34:.71)+b(200,79,127,55,'transparent',1))+
      [boxBand(27,29,83,96,true),boxBand(101,28,136,77,true),boxBand(217,76,85,54,true),boxBand(182,75,154,60,true)][v]+
      badge(152,124,['物种实例','保护方式','威胁','保护方式'][v]);
    return [g,['珙桐是一种珍稀植物，放在物种实例下。','从原生境移到合适地点加以保护，是一种保护方式。','湿地面积缩小是一种威胁。再点一次湿地，切换到保护行动。','保护原来的湿地属于保护措施，不能和湿地不断缩小放在同一栏。'][v],
      '第 121 页概念图把植物实例和保护方式分开。森林、草原、湿地等不同生态系统还可说明多样性包括哪些层次。'];
  });
  drawLab('biology.eco-rule-scope','只圈出规则写到的时间和地点','把观察标记拖到湖心鸟岛或岸边。切换时段，核对虚构规则中的两个限定。图中不代表实际开放安排。',[R('标记位置',0,100,50,'%'),C('时间',['繁殖季','其他时段'])],(v,k)=>{
    const x=44+2.71*v,inIsland=Math.abs(x-179.5)<=35;
    const g=b(17,17,326,122,lime,8)+oval(179.5,79,86,50,water,river,1.2)+
      oval(179.5,79,35,25,sand,k?oak:coral,k?1.5:3)+bird(181,64,.91)+
      barLabel(63,'岸边',63)+barLabel(287,k?'其他时段':'繁殖季',94)+
      l(44,79,315,79,deep,1.6,'3 4')+sliderPoint([x,79],2.71)+
      badge(178,124,inIsland?'标记在鸟岛':'标记在岛外',inIsland&&!k?coral:deep,121);
    return [g,'模拟规则是“繁殖季禁止进入湖心鸟岛”。'+(inIsland&&!k?'当前时段和地点都在这条规则所写范围内。':'标记超出这条文字明确限定的范围，其他规则未知，不能据此判定开放。'),
      '繁殖季限制适用时间，湖心鸟岛限制地点。改成全年禁止进入全园，会同时扩大两项范围。'];
  });
  drawLab('biology.keep-a-biosphere-reserve-count-tied-to-the-programme-and-report-date','截止三月与截止六月，能放在一条线上吗','分别点名录和月份。以 A 计划、B 名录的虚构示例核查两次统计是否可比，空白处没有提供数量。',[C('名录',['A 计划','B 名录']),C('截至',['三月','六月'])],(v,k)=>{
    const present=v===k,g=halves(mint,sky)+
      r(2,i=>tap(0,i,b(26+i*166,34,142,30,i===v?gold:paper,4)+txt(97+166*i,53,i?'B 名录 · 公园':'A 计划 · 保护区',139,ink,13)))+
      r(2,j=>r(2,i=>tap(1,i,tile(27+166*j+70*i,76,68,27,(i?'六月':'三月')+(i===j?' ●':' ？'),j===v&&i===k?gold:paper,deep,12))))+
      barLabel(181,present?'● 有对应资料':'？ 还要补同一名录',169,deep,123);
    return [g,present?'这个时间与名录有对应材料。数量旁还要保留计划、截止月份和纳入范围。':'这一格没有记录。不能把另一个计划的材料移到这里，也不能把缺失当作零。',
      '第 90 页的数量有指定计划与截止时间。A 计划三月和 B 名录六月的对象不同，不能直接比较增减。'];
  });
  const egret=(x,y,s=1)=>at(x,y,stroked('M-3 2L-8 23M4 2L9 23',oak,1.6)+oval(0,0,18,9,paper,deep,1)+
    stroked('M12 0Q5-20 21-22',paper,6)+d(22,-22,6,paper)+p('M25-24L43-21L26-20Z',orange)+glint(23,-23,1.6),s);
  drawLab('biology.pep7u-occurrence-question-words','两处有白鹭，哪一处数量多','点甲、乙两个标记查阅白鹭记录。再换到数量栏，看图标能不能当作只数。',[C('调查点',['甲地','乙地']),C('所问',['在哪里','有多少'])],(v,k)=>{
    const g=shortMap(18,17,202,121)+r(2,i=>tap(0,i,pin(66+i*98,72+i*32,charName(i),i===v?coral:teal)+d(66+i*98,56+i*32,21,'transparent')))+
      b(226,17,116,121,sky,7)+barLabel(284,charName(v)+'地',68)+
      (k?txt(284,86,'？',76,deep,29):egret(276,76,.95))+txt(284,125,k?'只数未知':'有记录',102,deep,13);
    return [g,k?'甲、乙两地都没给出只数。图标表示出现记录，不能按图标大小或个数判断谁更多。':'记录直接支持'+charName(v)+'地见过白鹭，回答的是地点。',
      '出现地点和数量是两种问题。要比较多少，还要查同范围、同口径的计数资料。'];
  });
  drawLab('biology.separate-local-plant-distribution-abundance-and-use-records','三处位置、十六株、一次旧记载','点位置图或下方清点表，检查“处”“株”和用途记录的差别。另切换到柳树步道。',[C('档案',['位置图','清点表','历史用途']),C('对象',['老梨树','柳树'])],(v,k)=>{
    const g=shortMap(17,17,171,121)+r(k?2:3,j=>tap(0,0,pin(49+49*j,68+36*(j%2),j+1)))+
      b(195,17,148,121,ice,7)+
      [barLabel(269,'已记录地点',111)+r(k?2:3,i=>tree(230+i*38,107,.93))+txt(269,126,k?'2 处':'3 处',103,jade,13),
      k?barLabel(269,'未提供总株数',123,deep,75):barLabel(269,'4 月 · 东园',113)+r(16,j=>tree(228+j%4*28,61+17*Math.floor(j/4),.38))+txt(269,131,'16 株',78,deep,13),
      barLabel(269,k?'十年前访谈':'旧县志',105)+
        (k?b(234,65,73,41,sand,8,clay,1)+r(5,j=>l(239,68+j*8,301,68+j*8,clay,1.2))+stroked('M241 65Q270 28 296 65',clay,2):
        r(6,j=>oval(236+j%3*29,71+Math.floor(j/3)*23,12,7,ochreLight,clay,.9)))+txt(269,128,k?'用柳条编筐':'曾制梨脯',97,ink,13)][v];
    return [g,(k?['5 月沿河步道有两处柳树记录。','两处是出现地点，不能换成全镇总株数。','旧访谈讲过去的编筐用途，不能推断当前使用规模。']:
      ['三处地点是分布资料，不是三株树。','4 月逐株清点，东园记录 16 株，不能改成整个社区的株数。','旧县志说明当地曾经加工梨脯，属于历史利用记录。'])[v],
      '注明对象、地点、时间和来源。分布、逐株数量与用途需要分别取证。'];
  });
  drawLab('biology.separate-sanjiangyuan-designation-milestones-from-monitoring-years','挂牌日期与植被观测日期分两行读','沿两条时间线拖动月份。上行是管理事件，下行是观察记录。题中第 1 月和第 8 月来自虚构练习，不是三江源实际日期。',[R('同一年内',1,12,8,' 月')],v=>{
    const X=i=>109+(i-1)*19,g=chartBG()+
      r(2,j=>txt(60,59+41*j,j?'植被记录':'挂牌',75,ink,13)+l(109,54+j*41,318,54+j*41,smoke,3))+
      r(12,i=>tap(0,i+1,l(X(i+1),46,X(i+1),108,grey,.7,'2 4')+txt(X(i+1),129,i+1,18,deep,12)))+
      d(X(1),54,7,clay)+leafBlade(X(8),105,.55,15)+barLabel(185,'同一年 · 第 '+v+' 月',152)+
      l(X(v),45,X(v),111,orange,2)+sliderPoint([X(v),75],19);
    return [g,v===1?'本月只有挂牌记录，没有同一范围的植被读数。':v===8?'本月有一份植被记录。单次指标不能回答挂牌前后是否改变。':'这一月缺少对应记录。空白不能读作覆盖率为零。',
      '整理三江源材料时，保护节点和指标观测时间要分列。比较前后应有同范围、相近季节、同方法的记录。'];
  });
  const thermometer=(x,y,t,c=coral)=>at(x,y,b(-8,-79,16,82,paper,8,deep,1)+
    b(-4,-(t-19)*5,8,(t-19)*5+5,c,2)+d(0,4,11,c,deep,1.2)+
    r(13,j=>l(8,-5-j*5,j%2?14:20,-5-j*5,ink,1.1))+
    r(4,j=>txt(34,-1-j*20,20+j*4,22,ink,11)));
  drawLab('biology.bnu-seven-lower-folio-107','两人都读到 30 ℃，感受会相同吗','拖动甲的示数到 30 ℃，观察两人写下的词是否也相同。示数变化用来练习读表，不预测人的感受。',[R('甲的示数',20,32,28,'℃')],v=>{
    const g=halves(sky,mint)+r(2,j=>{
      const x=51+166*j,t=j?30:v;
      return thermometer(x,111,t)+txt(x+87,51,charName(j)+' · '+t+' ℃',84,deep,15)+
        barLabel(x+87,j?'略凉':'温和',72,ink,91)})+
      vdrag(51,111-(v-19)*5,-5);
    return [g,(v===30?'两支温度计都是 30 ℃。':'甲 '+v+' ℃，乙 30 ℃，相差 '+Math.abs(v-30)+' ℃。')+'“温和”和“略凉”是个人感受，应与仪表示数分栏。',
      '28 ℃ 是仪表读数。两份表都写 30 ℃ 而感受不同，说明相同示数可以对应不同感受。'];
  });
  drawLab('biology.bnu-seven-lower-folio-141','放大叶片，能找到昨夜的证据吗','点三个孔、叶缘缺口和小虫。再切换到只保留结论的报告，看看还能核对哪些细节。',[C('观察区',['三个孔','叶缘缺口','小虫']),C('报告',['有照片','只留结论'])],(v,k)=>{
    const pts=[[96,64],[147,92],[132,108]],g=halves(sky,ice)+
      (k?barLabel(97,'原图缺失',102,deep,77):p('M34 106Q31 25 165 39Q170 121 34 106Z',leaf,jade,1.5)+
        l(28,110,153,47,jade,2)+r(3,j=>d(86+j*11,58+j%2*13,4.7,sky,jade,.8))+
        d(146,94,11,sky)+beetle(135,105,1,.65)+r(3,j=>target(0,v,j,pts[j],12)))+
      (k?txt(264,73,'甲虫留下的？',132,clay,15)+txt(264,104,'证据待补',107,deep,14):
        focus(261,73,40)+[r(3,i=>d(239+i*22,70+i%2*13,8,sky,jade,1)),
        p('M230 94L248 46Q263 74 283 57L274 101Z',leaf,jade,1),beetle(261,73,1,1.86)][v])+
      txt(263,131,['孔的数量','缺口形状','昆虫位置'][v],121,ink,13);
    return [g,k?'只保留结论，缺少原图或连续记录，无法复核原因。':['画面能数到三个近圆形孔。','叶缘有缺口，画面没有给出形成时间。','小虫停在叶缘，未记录它造成缺口的过程。'][v],
      '图中箭头方向、孔数和昆虫位置可从画面记录。“昨夜是这只甲虫留下的”加上了时间和原因，需要另外的证据。'];
  });
  drawLab('biology.bnu-seven-lower-folio-27','“七天”旁边还写了什么','点包装上的日期、保存条件和期限。把条件记录遮住，检查只知道生产日期时还缺哪一项。此为模拟标签，不判断能否食用。',[C('标签栏',['日期','保存条件','期限']),C('标签',['完整示例','缺条件记录'])],(v,k)=>{
    const g=b(17,17,326,122,sky,7)+p('M35 25H176L167 43V115L176 131H35L44 115V43Z',sand,clay,1.2)+
      r(2,j=>l(46,34+j*88,164,34+j*88,clay,.9,'4 3'))+
      recorder(50,37,['生产日期',k?'？':'指定保存环境','可保存七天'],v,0,111)+
      lens([167,50+v*28],['从何时记','成立条件','期限长度'][v],[267,77],v,v);
    return [g,k?'日期和期限都有文字，仍然缺少对应的保存条件记录，无法确认标签要求是否全部满足。':
      ['生产日期提供时间信息，不能代替环境记录。','“指定保存环境”是七天说明的前提。','七天说明的是期限长度，不能删去限定条件。'][v],
      '先核对包装写明的条件再读期限。只有生产日期不能直接推出满足了全部要求。'];
  });
  drawLab('biology.carbon-action-scope','同样叫排放量，统计范围一样吗','下方切换核算边界，点空白格加入一份模拟生产记录。深色为运输，黄色为生产。数值只为演示相同口径。',[C('统计范围',['运输','生产加运输'],1),C('甲的生产数据',['未提供','示例补齐'])],(v,k)=>{
    const g=chartBG()+r(2,j=>{const y=45+50*j,t=j?4:3,n=j?5:7,ok=j||k;
      return txt(47,y+5,'纸品'+charName(j),46,ink,12)+b(76,y-10,t*20,20,blue,3)+
        (v?tap(1,1-k,b(76+t*20,y-10,20*n,20,ok?gold:paper,2,ochre,.9)+txt(76+t*20+10*n,y+4,ok?'生产 '+n:'缺生产数据',20*n-5,ink,12)):'')+
        txt(76+t*10,y+4,t,34,paper,13)+txt(311,y+5,v?ok?t+n:'？':t,35,ink,14)})+
      barLabel(160,'单位 · 示例份',122,deep,126);
    return [g,!v?'仅运输，甲 3 份、乙 4 份。要比较两个环节的合计，还需分别补上生产。':
      k?'示例补齐后，甲 3 + 7 = 10 份，乙 4 + 5 = 9 份。换成总量，比较顺序改变。':'甲只有运输记录，乙合计 9 份。甲少了生产环节，暂时不能直接比合计。',
      '比较纸品要统一生产和运输边界。一个班一周的旧纸再利用记录，也只支持本班本周的范围。'];
  });
  drawLab('biology.commercial-pickle-batch-test-interpretation','检测单上的 4 和 7 分别属于哪批','拖到两批记录的刻度。点乙批数据模拟调不到这份报告，检查能否用口感或甲批代替。只核对本次测值。',[R('读数线',0,9,4,' mg/kg'),C('乙批资料',['报告在','报告暂缺'])],(v,k)=>{
    const x=77+25*v,g=b(17,17,326,122,ice,8)+
      r(2,i=>tap(1,1-k,txt(50,53+i*36,charName(i)+'批',43,ink,13)+b(77,35+i*36,i?175:100,23,i?k?paper:teal:blue,4)+
        txt(i?164:127,51+i*36,i?k?'未提供':'7 mg/kg':'4 mg/kg',93,i&&k?ink:paper,12)))+
      r(10,i=>l(77+i*25,104,77+i*25,110,ink,1)+txt(77+i*25,127,i,22,ink,12))+
      drag(0,l(x,24,x,111,orange,1.8)+d(x,104,7,gold,ink,1)+b(x-13,20,26,92,'transparent',0),25);
    return [g,'读数线在 '+v+' mg/kg，'+(v===4?'对应甲批检测值。':!k&&v===7?'对应乙批检测值。':'尚未对准现有测值。')+
      (k?'乙批资料暂缺，不能用甲批或“清脆”填入。':'本次甲样品比乙低 7 − 4 = 3 mg/kg。'),
      '检测值要和样品编号、单位一起引用。口感清脆是感官描述。一批的数值也不能推广到品牌所有批次。'];
  });
  drawLab('biology.egg-white-observation','在杯子上标出条件与可见变化','点甲杯的温度标记、白色凝块或右边待查栏目。只读题中记录，未给出的数值不补写。',[C('读取',['温度','外观','蛋白质质量'])],v=>{
    const g=halves(sky,ice)+b(65,38,79,80,paper,6,deep,1.5)+b(67,62,75,54,sand,4)+
      r(8,j=>oval(80+j%3*21,76+Math.floor(j/3)*15,9,5,chalk,grey,.5))+
      l(48,51,48,100,coral,5)+d(48,101,7,coral)+
      target(0,v,0,[48,73],14)+target(0,v,1,[107,90],23)+
      barLabel(103,'甲杯',72)+proofBox(266,36,0,['温度较高','有白色凝块','质量 ？'],v);
    return [g,['温度较高描述给定条件，题中没有列出具体温度值。','甲杯里看到白色凝块，可以填进外观变化一栏。','资料只列温度和是否凝固，不能用图中白色区域的大小判断蛋白质质量。'][v],
      '温度是条件信息，凝块是外观记录。蛋白质质量需要对应的测量或成分资料。'];
  });
  drawLab('biology.jishao-eight-upper-carbon-job','逐月核对和一份倡议，分别完成了什么','点月份查看核对范围。切换到倡议书，确认能否由提出目标推知下学期实际用纸量。',[R('已核对月份',0,12,8,' 个月'),C('资料',['年度汇总表','用纸倡议'])],(v,k)=>{
    const g=halves(ice,mint)+r(12,i=>tap(0,i+1,tile(26+i%4*35,30+Math.floor(i/4)*33,34,31,(i+1)+'月',i<v?gold:paper,ink,12)))+
      (k?b(196,29,132,98,chalk,4)+txt(262,56,'下学期目标',113,deep,13)+txt(262,85,'减少纸张浪费',119,jade,14)+txt(262,111,'实测量未知',115,clay,12):
        barLabel(261,'排放资料核对',118)+lineBar(202,74,121,v,12,teal,19)+txt(262,115,v+' / 12 个月',118,ink,14));
    return [g,k?'倡议提出的是未来目标。左边核对的是排放资料，不是两学期的实际用纸记录。':
      v===12?'示例中 12 个月都核对完了，才可据此支持完成年度核对。':'本年度还缺 '+(12-v)+' 个月未核对，不能说年度表已核验完成。',
      '岗位工作需要逐月核对过的年度表。若要判断用纸量是否减少，应补齐两学期同范围用纸记录。'];
  });
  const tomato=(x,y,s=1,c=coral)=>at(x,y,d(0,0,9,c,clay,1)+p('M0-8L-6-5L-2-11L0-15L2-11L8-6Z',jade),s);
  drawLab('biology.north-r358-linked-factors','两株番茄，还差几项才能比较','点右图的太阳或水滴使记录相同。以长短、多寡为示意，果数不随按钮预测。',[C('乙的光照',['比甲短','与甲相同']),C('乙的水分',['比甲多','与甲相同'])],(v,k)=>{
    const g=halves(sky,sky)+r(2,j=>{
      const x=97+j*166;
      return b(x-73,105,146,25,grass)+smallStem(x,109,1.15)+tomato(x-9,79)+
        barLabel(x+43,'果数？',54,deep,88)+siteTag(x-62,32,charName(j))+
        tap(0,1-v,sunDisk(x,38,10)+b(x-30,55,j&&!v?31:60,5,ochre)+d(x,42,23,'transparent'))+
        tap(1,1-k,r(j&&!k?3:1,i=>at(x-60+16*i,92,p('M0-16Q-13 2 0 2Q13 2 0-16Z',river)))+b(x-72,65,55,33,'transparent'));
    });
    return [g,[['光照、水分同时不同，无法单独归因于光照。','仅保留光照差异。还得核实其他条件和果数记录。'],['光照已经相同，水分仍不同。','这两项都相同，不能用这组对比检验日照时长差异。']][v][k],
      '日照时长直接描述光照。原资料两组的水分也不同，无法确认果实数量差异只因光照。'];
  });
  drawLab('biology.north-r358-proposal-data','叶色对比台，先读颜色再查原因','拖动乙叶色卡，模拟不同的观测结果。点原因栏，看哪些证据仍然缺失。',[R('乙色卡号',1,5,4,'号'),C('视角',['记录色差','追问原因'])],(v,k)=>{
    const colors=['#ebdd84','#cedc75','#9bce73','#59a46c','#257063'];
    const g=halves(ice,mint)+r(2,j=>leafBlade(63+64*j,89,1.8,0,colors[j?v-1:1])+txt(63+64*j,34,charName(j),41))+
      r(5,i=>tap(0,i+1,b(26+i*29,98,26,28,colors[i],4)))+xdrag(39+(v-1)*29,112,29)+
      tap(1,1-k,tile(193,28,140,26,k?'猜想 · 环境？':'观察 · 叶色',k?gold:paper))+
      (k?cloud(241,81,.7)+sunDisk(297,82,15):txt(263,87,'甲 2 号 · 乙 '+v+' 号',128))+
      badge(263,120,k?'环境资料缺失':v===2?'色卡相同':'色卡不同',deep,137);
    return [g,(v===2?'模拟两叶同色。':'模拟甲比乙'+(v<2?'深。':'浅。'))+(k?'“可能受环境影响”是待检验的解释。':'色卡号只代表颜色，不直接量出叶绿素含量。'),
      '两条色泽记录表明叶色有差异。“可能与环境有关”属于假设，还不能确定唯一原因。'];
  });
  drawLab('biology.north-r358-plant-questions','从一株草拉远到大片植被','拖动取景框，在根部、整株与森林之间变焦。点画面切换要研究的问题。',[R('视野层次',1,3,1,'级'),C('研究',['怎样吸水','碳氧平衡'])],(v,k)=>{
    const x=43+(v-1)*53;
    const g=halves(sky,snow)+b(22,78,148,56,ochreLight)+r(5,j=>fir(110+j*11,90+9*(j%2),36+j*4))+
      grassBlade(66,83,1.63)+stroked('M66 82L43 103L40 117M53 93L66 116',oak,2.3)+
      b(x-17,40,34,82,'#ffffff44',5,deep,2)+xdrag(x,40,53)+
      tap(1,1-k,[b(190,55,145,76,warm)+stroked('M269 46V99L249 114M269 99L291 119',oak,7)+
        r(2,j=>arrow([210+108*j,81],[260+18*j,81],river)),smallStem(263,129,1.18)+arrow([209,121],[251,121],river),
        r(6,i=>fir(208+i*22,115+i%2*14,43+i%3*7))+arrow([210,46],[210,74],teal)+arrow([314,77],[314,46],teal)][v-1]+
        barLabel(263,['根部','单株','植被'][v-1])+badge(96,30,k?'气体交换':'吸水',deep,87));
    return [g,k?(v===3?'已有群体视角，还需大片植被的气体交换资料。':'根或一株草的图不足以代表整个生物圈。'):(v===1?'把注意力落在水分进入根部的过程。':'收窄视野，寻找单株吸水的部位。'),
      '一株草怎样吸水问的是植株自身。讨论碳氧平衡要结合大范围气体交换，图中箭头不代表实际通量。'];
  });
  drawLab('biology.north-r358-reserve-claim','把两片子叶分开看','拖开菜豆种子的两瓣。点图签，比较部位信息和关于成分的猜想。',[R('展开程度',0,100,65,'%'),C('资料',['在哪里','可能有淀粉'])],(v,k)=>{
    const x=92+.4*v;
    const g=halves(sun,mint)+r(2,i=>at(i?x:184-x,75,p('M0-44Q-32-48-25 15Q-14 55 9 37Q19 24 11 10Q8-7 16-21Q21-42 0-44Z',warm,oak,2),1,i?15:-9))+
      (v>=50?stroked('M87 97Q102 67 83 60',jade,4)+leafBlade(91,74,.4,26):'')+
      xdrag(x,76,.4)+barLabel(97,v>=50?'两片子叶':'部分遮挡',121,deep,124)+
      tap(1,1-k,focus(263,65,37)+(k?txt(263,75,'？',48,ochre,30):seed(263,65,2.33))+badge(263,121,k?'成分 · 猜想':'部位 · 子叶',deep,136));
    return [g,(v<50?'继续展开，找两片子叶。':'菜豆有两片子叶。')+(k?'“可能有淀粉”还需证据，单凭外形无法确认。':'资料明确指出子叶中贮有养料。'),
      '“有哪些养料”是提问，“可能有淀粉”是猜想，“菜豆的子叶中贮有养料”回答贮存部位。'];
  });
  drawLab('biology.pep7u-nodule-place-grammar','根瘤里、树洞里各住着谁','点根瘤或树洞，再点放大图分开查看所在结构和其中的生物。',[C('结构',['根瘤','树洞']),C('放大',['结构','里面的生物'],1)],(v,k)=>{
    const P=v?[146,72]:[55,98],g=halves(sky,mint)+b(20,69,155,67,warm)+smallStem(70,69,.75)+
      stroked('M70 69Q65 86 45 107L51 123M61 89L89 119M66 82L90 84',oak,2.6)+r(3,i=>d(46+i*8,108-8*i,6,orange,clay,1))+
      b(126,25,39,109,clay)+oval(146,72,13,22,oak,ink,1.4)+seg(P,[220,83],deep,1.3)+
      target(0,v,0,[55,98],18)+target(0,v,1,[146,72],18)+
      tap(1,1-k,focus(263,67,40)+(v?oval(263,67,31,37,oak)+(k?bird(263,69,1.18):''):
        d(263,67,32,warm,clay,1.2)+(k?r(6,i=>at(...polar([263,67],18,i*60),b(-6,-3,12,6,teal,3),1,i*29)):''))+
        badge(263,124,[['根瘤','根瘤菌'],['树洞','小鸟']][v][k],deep,98));
    return [g,(v?'小鸟生活在树洞中。':'根瘤菌生活在豆科植物根瘤中。')+(k?'当前突出生活在其中的生物。':'当前突出所在结构。'),
      '位置栏记根瘤。按生物、所在结构的次序写小鸟、树洞。图中菌体是放大示意。'];
  });
  drawLab('biology.north-r354-prediction-keeps-its-condition','给推想补齐前提和语气','切换四幅推想图，依次补回漏掉的条件和推测语气。虚线表示设想中的联系。',[C('情景',['果期','河冰','桃花','蛙鸣']),C('转述',['漏前提','漏语气','补完整'],2)],(v,k)=>{
    const A=['鸟随果期走','河面结冰','回暖较早','夜间仍冷'][v],B=['先熟处先见鸟','水鸟往下游','桃花提早开','蛙鸣较晚'][v];
    const g=halves(k?sky:ice,k===2?mint:sun)+
      tap(1,k===0?2:0,(k?[smallStem(97,108,1.1)+tomato(100,79,1.45),b(39,67,116,39,pool)+flake(95,69,1.5),
        sunDisk(97,66,25),flake(95,66,1.7)][v]:txt(97,81,'？',60,clay,32))+badge(95,119,k?'若'+A:'条件缺失',deep,132))+
      arrow([156,72],[203,72],k===2?jade:ochre,'4 4')+
      tap(1,k===1?2:1,[bird(263,70,1.72),pond(263,84,.6)+bird(259,68,1.03),flower(263,67,2.15),frog(263,69,1.52)][v]+
        badge(263,119,(k===2?'或许':'断言')+B,k===2?deep:clay,149));
    return [g,['只有结果，不能恢复推想成立的前提。','保留了条件，却把预期说成事实。','若'+A+'，或许会看到“'+B+'”的情形。这是预期。'][k],
      '转述必须保留前提和“可能”的语气。未听到蛙鸣也不能倒推出夜晚一定很冷。'];
  });
  drawLab('biology.north-r354-questions-about-life','湖岸物候相册','拖动月份翻阅三幅模拟记录，再点照片或镜头。比较“记录到了什么”和“用什么观察”。',[R('相册月份',4,10,7,'月',3),C('焦点',['水鸟','开花','果色','工具'])],(v,k)=>{
    const j=(v-4)/3;
    const g=schoolYard([sky,glass,sun][j])+pond(100,92,.74)+r([3,1,2][j],u=>bird(53+u*38,72+u%2*24,.71,[blue,clay,jade][j]))+
      r(3,u=>smallStem(188+u*21,129,.84)+flower(188+u*21,88,.8,[pink,saffron,paper][j]))+
      l(293,115,293,53,oak,5)+canopy(292,53,2.42)+tomato(294,71,1.43,[leaf,gold,coral][j])+
      b(127,32,44,25,ink)+d(149,44,11,pool,paper,2)+
      r(4,i=>target(1,k,i,[[76,78],[211,90],[294,71],[149,44]][i],19))+
      xdrag(37+j*38,123,38/3)+barLabel(72,v+' 月',78,deep,33);
    return [g,['记录日期和种类，可比较季节变化。单张图只能读到当时的状况。','比较各月哪些花开放，追问开花节律。','同一种苹果成熟时果皮颜色怎样变化？要核对同一对象的连续记录。','镜头的特征属于工具问题，与物候变化分开。'][k],
      '迁来季节、花期、果实成熟和不同季节的水鸟种类都与生物有关。模拟照片不用于推断真实的月份规律。'];
  });
  drawLab('biology.pep8l-growth-factor-categories','风向与偏斜的树冠','拖动树冠调整偏斜量，点风纹或太阳。先分开描述外界条件与外形，再看能否建立因果。',[R('树冠中心偏移',-25,25,14,'格'),C('环境',['风大','日照时长'])],(v,k)=>{
    const x=109+v;
    const g=halves(sky,sun)+b(21,109,152,28,grass)+l(109,25,109,133,deep,1,'4 4')+
      stroked('M109 112Q109 72 '+x+' 61',oak,8)+oval(x,55,36,24,leaf,jade,1.4)+
      tap(1,1-k,k?sunDisk(44,54,14):wind(42,59))+xdrag(x,54,1)+
      barLabel(261,'外界条件')+txt(261,62,k?'庭院日照时间':'池边风大',133)+barLabel(261,'植株特点',128,deep,88)+
      txt(261,124,v?(v>0?'右':'左')+'偏 '+Math.abs(v)+' 格':'居中',130);
    return [g,'当前树冠'+(v?'向'+(v>0?'右':'左')+'偏斜':'居中')+'。单独改变外形，'+(k?'日照':'风力')+'记录仍然不变。画格仅示意。',
      '风大、日照时间属于环境信息。树冠偏向一侧是植物的形态特点，二者同处一条记录还不足以确定原因。'];
  });
  drawLab('biology.suke-r356-trait-and-event','西侧长的是哪种颜色','点两株植物的花、叶或地点，切换西侧照片是否可见。缺图时哪些栏还能保留？',[C('记录内容',['花色','叶形','地点']),C('西侧图',['遮住','翻开'])],(v,k)=>{
    const g=halves(mint,sky)+r(2,j=>{
      const x=97+166*j;
      return (!j||k?l(x,103,x,49,jade,3)+leafBlade(x,97,1.08,-50)+leafBlade(x,94,.76,40)+flower(x,46,1.68,j?pink:gold)+
        target(0,v,0,[x,46],19)+target(0,v,1,[x-20,81],15):
        tap(1,1,tile(x-56,30,112,63,'点开照片',paper)))+
        tap(0,2,tile(x-67,107,134,26,v===2?(j?'校园西侧':'校园东侧'):(!j||k?[j?'粉色':'黄色','叶片尖端窄'][v]:'待补'),v===2?gold:paper));
    });
    return [g,v===2?'西侧说明拍摄地点，不能拿它与黄色比较。':v?'叶形是植株本身可描述的特征。':'东侧花黄色，'+(k?'示意照片中西侧花粉色，两条可以比较。':'西侧还要查花色。'),
      '叶片形状属于性状。要比较花色，需查看并填写西侧那株的花色，不能直接填地点。'];
  });
  drawLab('biology.sort-biology-questions-by-form-function-and-environment-relationship','一条鱼能提出几种问题','点尾鳍、游动路线和水草，再切换为叶片，比较外形、活动和环境关系的取证方式。',[C('焦点',['外形','活动','环境']),C('对象',['鱼','叶片'])],(v,k)=>{
    const g=b(17,17,326,122,k?mint:pool,7)+
      (k?leafBlade(74,105,2.06,-22)+r(3,j=>arrow([149+j*29,87],[149+j*29,46],river))+sunDisk(289,55,20):
      at(89,72,'<g transform="scale(-1 1)">'+fish(0,0,1.24)+'</g>')+wire([[132,88],[166,57],[193,73],[241,55]],paper,3,'6 4')+r(4,j=>grassBlade(264+j*16,96,1.4+j%3*.9)))+
      r(3,j=>target(0,v,j,(k?[[46,53],[176,62],[286,57]]:[[48,71],[176,61],[291,64]])[j],21))+
      badge(180,121,(k?['叶缘是什么形状','水蒸气怎样释放','光照不同，展叶情况相同吗']:['尾缘直还是弯','昼夜游动几次','常出现处水草多吗'])[v],deep,264);
    return [g,['比较形态需要同尺度记录，例如喙宽。','比较活动需追踪过程。'+(k?'叶片向空气释放水蒸气是蒸腾作用。':'分昼夜统计需用相同观察时长。'),'把生物表现与外部条件成对记录。'][v],
      '核的位置是结构问题，根毛细胞承担什么任务是功能问题。绿叶制造糖类与活细胞分解糖类释放能量分别对应光合作用、呼吸作用。'];
  });
  drawLab('biology.jishao-r357-question-and-goal','温室效应研究板，问题从哪里来','点地球、入射光和活动本，对比需要解释的问题和准备掌握的本领。箭头只标能量方向。',[C('标记',['地球与大气','太阳光','活动本'])],v=>{
    const g=darkSky()+sunDisk(56,76,22)+d(164,75,46,'#669ed366',pool,1)+world(164,75,2.35)+
      arrow([89,77],[132,77],gold)+arrow([182,54],[213,28],coral)+arrow([196,60],[181,69],orange)+
      b(232,27,100,103,paper)+b(241,34,81,27,v===2?mint:sun)+
      txt(281,54,v===2?'希望学会':'想弄清',78)+r(3,j=>l(245,75+18*j,314,75+18*j,smoke,2))+
      r(3,j=>target(0,v,j,[[166,74],[54,76],[277,90]][j],21));
    return [g,['哪些因素与温室效应有关？这是研究问题。','箭头表示来自太阳的辐射。要了解大气对地表辐射有什么影响，还需提出问题并查证。','理解生物与环境的联系是学习目标。只写目标没有给出研究结果。'][v],
      '活动记录中，准备探究的现象写进问题栏，希望学会的本领写进学习目标栏。'];
  });
  const whale=(x,y,s=1)=>at(x,y,p('M-38-4Q-13-18 18-17Q42-15 36 4Q30 22-5 11L-37 0L-53 7L-49-4L-55-14Z',blue,ink,1.5)+
    glint(24,-7,3)+stroked('M-5 0L-14 9L2 8',ink,1.2,sky)+l(1,-16,9,-16,ink,2),s);
  drawLab('biology.pep7u-breath-response-index','逐帧查看换气和缩触角','拖动进度看前后变化。换成蜗牛，观察触角接近叶尖与缩回的次序。',[R('分镜',0,4,2,'帧'),C('动物',['鲸','蜗牛','水鸟'])],(v,k)=>{
    const x=62+v*58,y=[109,96,83,67,68][v];
    const g=schoolYard()+[b(17,55,326,84,water)+whale(188,y,1.35)+
      (v>=3?stroked('M197 47Q192 10 168 33M197 47Q206 12 224 29',blue,3.4):'')+swell(42,89,3),
      oval(128,85,65,13,leaf,jade,2)+snail(126,66,2)+leafBlade(208,109,1.96,-19)+
      l(166,53,174+Math.min(v,2)*6-(v>2?15:0),v>2?51:45,jade,3.5)+d(174+Math.min(v,2)*6-(v>2?15:0),v>2?51:45,3,deep),
      at(176,74,'<g transform="scale('+(v<3?-1:1)+' 1)">'+bird(0,0,1.8)+'</g>')+(v>=2?r(3,j=>arcPath([267,59],11+j*8,147,209,blue)):'' )][k]+
      xdrag(x,123,58)+barLabel(288,[v<3?'接近水面':'换气',v<2?'靠近':v===2?'接触':'缩回',v<2?'原来方向':v===2?'笛声响':'转头'][k],86);
    return [g,['鲸浮出水面换气，图注重点是呼吸。','叶尖碰触后触角缩回，前后两帧共同显示对刺激的反应。','记录笛声响起后立刻转头，胸部起伏另列为呼吸表现。'][k],
      '发现狮子后奔逃、听叫声后抬头、触角碰叶后缩回，都有相应刺激和反应。'];
  });
  drawLab('biology.north-r354-keep-the-unit-of-an-entry','四幅图需要四个条目吗','拖动编号逐幅核对图片归属。也可点对应缩略图。换成古籍统计，看看还能否按图追溯。',[R('图片编号',1,4,2,'号'),C('资料',['两株树','古籍统计'])],(v,k)=>{
    const u=53+70*(v-1),x=v===4?287:123;
    const g=chartBG()+r(4,j=>{
      const a=53+j*70;
      return tap(0,j+1,b(a-25,26,50,42,j+1===v?gold:paper)+
        (k?txt(a,55,'？',34):[fir(a,65,37),leafBlade(a,62,.87,-22),tomato(a,51,1.17),canopy(a,48,1.3)][j]));
    })+(k?badge(180,121,'1892 种药物 · 1109 幅图',deep,234):
      r(4,j=>l(53+j*70,67,j===3?287:123,108,j+1===v?ochre:muted,j+1===v?3:1))+
      badge(123,119,'甲 · 一个条目',deep,136)+badge(287,119,'乙 · 一个条目',deep,107))+
      xdrag(u,78,70);
    return [g,k?'只有统计总数，'+v+' 号图与条目对应关系未知。不能直接把差 783 当作未配图的种数。':'第 '+v+' 幅图归入'+(x===123?'甲':'乙')+'。两株共两条，配四幅图，不能由差值推断漏记种数。',
      '目录写 26 种就按 26 种，草木志写 240 条就按 240 条。图片、药物种数和附方数各有单位。统计物种时按可靠鉴定记录合并。'];
  });
  const slate=(x,y,s=1)=>at(x,y,p('M-31-7L-19-30L18-25L32-6L21 23L-11 27L-32 16Z',ochreLight,clay,1.6)+
    r(4,j=>l(-17+j*9,-16,-13+j*8,-14,oak,.8)),s);
  const bone=(x,y,s=1,a=0)=>at(x,y,b(-13,-3,26,6,chalk)+r(4,j=>d(j<2?-11:11,j%2?-3:3,4.4,chalk)),s,a);
  drawLab('biology.jishao-r357-specimens-vs-people','六件标本来自几位个体','拖动放大镜检查六件模拟标本。点鉴定说明打开连线；分组以说明为据，形状只作示意。',[R('标本号',1,6,2,'号'),C('档案',['隐藏说明','显示说明'],1)],(v,k)=>{
    const owners=[0,1,0,2,1,2],q=owners[v-1],x=45+(v-1)*54;
    const g=chartBG()+r(6,j=>{
      const u=45+j*54,m=owners[j];
      return (k?l(u,60,76+m*104,107,m===q?shades[m]:smoke,v===j+1?4:1.7):'')+
        tap(0,j+1,b(u-21,23,42,39,v===j+1?ochre:oak)+bone(u,43,1.01,(j%3-1)*34));
    })+tap(1,1-k,k?r(3,j=>badge(76+j*104,119,'个体'+charName(j),j===q?shades[j]:deep,85)):badge(180,119,'点开鉴定说明',deep,173))+xdrag(x,75,54);
    return [g,k?'第 '+v+' 件属于个体'+charName(q)+'。本例共六件标本，来自三个个体。':'目前只能确认有 6 件。没有鉴定说明，不能认定来自 6 个个体。',
      '“百余件化石”按标本计数。同一个体可能留下多件化石。六件、三个个体是虚构展品记录。'];
  });
  drawLab('biology.jishao-r357-ancient-or-found','在两条时间线上寻找热泉','点古海底与考察簿，切换按发现先后或按形成早晚排列的岩石对照。',[C('事件',['形成','发现']),C('排序',['先看展签','按发现','按形成'])],(v,k)=>{
    const g=halves(pool,ice)+strata(20,81,154,54)+p('M54 88L68 66L77 53L84 57L91 80L113 89Z',rock,oak,1.6)+
      r(5,j=>d(79+8*(j%2),26+j*5,2.4,paper))+b(116,31,48,39,paper)+r(3,j=>l(122,39+j*11,158,39+j*11,muted,1.4))+
      target(0,v,0,[80,74],19)+target(0,v,1,[140,51],18)+
      barLabel(260,v?'考察年表':'形成时间')+txt(263,66,v?'2002 年':'约 14.3 亿年前',140)+
      tap(1,(k+1)%3,k?r(2,j=>badge(263,91+j*28,['较早发现 · 较新','较晚发现 · 较古'][k===1?j:1-j],j?jade:blue,139)):badge(263,110,'再看岩石排序',deep,132));
    return [g,k?(k===1?'较晚发现的那块更古老。':'形成顺序可以与发现顺序相反。')+'下方为另一组岩石的先后示例。':(v?'2002 年是现代考察发现的年份。':'展签标明约 14.3 亿年前形成。'),
      '形成和发现是两件事。考察年表填 2002 年发现，先发现的岩石未必最古老。'];
  });
  const skull=(x,y,s=1)=>at(x,y,p('M-27 9Q-29-21-3-23Q17-25 24-7L27 5L8 3L-1 12L-16 7L-21 13Z',sand,oak,2)+
    stroked('M-10-18L-6-10L-14-3L-9 1M1-17L3-10L-4-3M13-7L12-3L20 0',clay,1.1),s);
  const book=(x,y,s=1)=>at(x,y,p('M0 18Q-11 10-27 13V-15Q-13-20 0-13Q14-20 27-15V13Q12 10 0 18Z',paper,deep,1.5)+
    l(0,-13,0,18,deep,1)+r(3,i=>l(-22,i*6-9,-5,i*6-9,muted,1.2)+l(6,i*6-9,20,i*6-9,muted,1.2)),s);
  drawLab('biology.keep-fossil-recovery-dates-and-organism-age-in-separate-timeline-fields','周口店的三个研究史年份','拖动时间签，找出出土和绘图事件。切换档案时分清教材叙述与模拟展签。',[R('事件索引',1,3,2,'项'),C('档案',['教材','模拟展签'])],(v,k)=>{
    const x=60+120*(v-1),on=k?v>1:v<3;
    const g=chartBG()+l(60,98,300,98,muted,3)+r(3,j=>tap(0,j+1,
      shade((k?j>0:j<2)?1:.42,b(23+j*120,22,74,59,paper)+
        (j<2?skull(60+j*120,55):b(276,30,47,42,sun)+skull(301,52,.63)+l(305,62,325,44,ochre,4)))+
      txt(60+j*120,133,[1929,1936,2020][j]+' 年',91)))+
      xdrag(x,98,120)+badge(x,79,!on?'未列':v===3?'绘图':'出土',on?deep:clay,76);
    return [g,(!on?'这份档案未列所选年份。':v===3?'2020 年是模拟展签所写的绘图时间。':(v===2?'1936':'1929')+' 年对应发掘发现。')+'横轴按事件排列，间隔不按比例。',
      '课本记有 1929、1936 年的发掘。模拟展签把 1936 年和 2020 年分列在出土、绘图栏。生物生活年代另需定年依据。'];
  });
  drawLab('biology.suke-r356-discovery-timeline','从展柜追到出土地点','点图中图钉、化石和研究簿。遮去地点后，试着只凭年份找回出土位置。',[C('追查',['地点','标本','发现时间']),C('位置栏',['显示','遮去'])],(v,k)=>{
    const g=shortMap(17,17,326,122)+
      (k?tap(1,0,tile(23,32,93,55,'地点未列',paper)):pin(69,73,'地',coral))+
      b(135,30,88,60,ice)+skull(179,64,1.15)+book(286,58,1.44)+
      r(3,i=>target(0,v,i,[69+109*i,56],26))+
      badge(180,116,[k?'待查原始地点':'北京周口店','出土标本','研究人员发现的年份'][v],deep,214);
    return [g,(k?'地点被遮住，年份本身不能定位。':'北京周口店是发现地点。')+(v===2?'年份对应发现事件。':'底图仅表示字段关系。'),
      '展览按研究史排列时，应把当年发现标本的记录归到发现时间，不能据此认定古人类的生活年代。'];
  });
  drawLab('biology.pep8l-chengjiang-two-dates','澄江化石的时间剖面','拖动放大镜，从古生物所在层到今天的展柜。切换叶片展签，区分首次展出和形成。',[R('资料层',1,3,1,'层'),C('材料',['澄江化石','叶片化石'])],(v,k)=>{
    const y=116-(v-1)*39,u=k?['远古','未记载','去年']:['寒武纪','1984 年','未记载'];
    const g=halves(sun,mint)+strata(18,80,158,58)+b(18,20,158,59,sky)+
      b(41,24,54,34,paper,3,grey,1.2)+(k?leafBlade(73,53,.74,-22):shellPrint(69,40,.46))+
      l(127,48,149,75,oak,5)+l(136,81,159,66,deep,4)+
      (k?leafBlade(61,126,1.25,43,clay):shellPrint(78,109,.72))+
      b(21,y-15,149,30,'#fff3',3,deep,1.2)+vdrag(103,y,-39)+
      r(3,i=>tap(0,i+1,tile(192,30+i*34,142,30,['古代','发现','首展'][i]+' · '+u[i],v===i+1?gold:paper)));
    return [g,['古代对应生物生活或遗迹形成时间。',k?'没有发现日期。':'1984 年是科学家的发现年份。',k?'去年是首次展出时间。':'资料没有给出首展时间。'][v-1]+'图层表示资料，图标不作物种鉴定。',
      '在寒武纪化石展签中，1984 年填入发现栏。去年首次展出不能推断叶片化石去年形成。'];
  });
  const island=(x,y,s=1)=>at(x,y,p('M-28-5L-16-20L2-13L17-18L28 5L11 18L-12 13L-26 7Z',lime,jade,1.2)+fir(2,10,29),s);
  drawLab('biology.jishao-r357-travel-record','达尔文考察簿，哪一年登岛','沿示意航线把船拖到群岛，点开班报看报道时间。航线只标事件进度。',[R('进度',0,100,65,'%'),C('来源',['考察簿','班报'])],(v,k)=>{
    const pts=[[52,97],[115,62],[191,89],[237,57]],dist=[0,30,70,100],P=traverse(pts,dist,v);
    const g=b(17,17,326,122,pool,7)+swell(123,109,3)+island(262,48,.87)+island(310,65,.61)+island(272,94,.58)+
      wire(pts,deep,2,'4 4')+
      tap(1,1-k,barLabel(111,k?'班报 · 今年':'考察 · 1835 年',154))+
      badge(229,123,'加拉帕戈斯群岛',deep,160)+
      waypoints(pts,dist,at(...P,p('M-23 0H23L14 11H-15Z',ochreLight,clay,1.4)+p('M0-3V-29L17-3Z',paper,deep,1.3)+gripAt([0,0])));
    return [g,(v===100?'船已到群岛，记录对象为当地生物。':'拖船沿虚线到达考察地点。')+(k?'今年是班报刊登故事的时间。':'1835 年是考察年份。'),
      '考察年表应保留达尔文、1835 年、加拉帕戈斯群岛和观察对象。后来的报道日期另记。'];
  });
  const shellPrint=(x,y,s=1,c=clay)=>at(x,y,oval(0,-16,14,11,ochreLight,c,1.4)+
    r(7,j=>oval(0,-8+j*5,14-j*1.32,4,sand,c,1))+stroked('M-6-24L-11-32M6-24L12-32M0 24V32',c,1.5),s);
  drawLab('biology.retain-darwins-observation-place-and-time-when-comparing-fossils-and-living-examples','把南美的两份形态图对齐','拖动透明叠片，找出可以比较的结构。切换至著作时间线。叠片为虚构档案，并不证明亲缘。',[R('叠片靠近',0,100,27,'%'),C('记录',['比较材料','发表时序'])],(v,k)=>{
    const x=272-1.87*v;
    const g=chartBG()+(k?l(45,98,315,98,muted,3)+slate(67,66,.85)+bone(68,68)+book(291,62,1.27)+
      xdrag(x,98,-1.87)+badge(68,123,'考察在先')+badge(289,123,'发表在后',blue):
      slate(85,77,1.41)+shellPrint(85,77,1.05)+shade(.68,b(x-35,34,70,85,glass,5,blue,1.3)+shellPrint(x,77,1.05,blue))+
      xdrag(x,35,-1.87)+badge(80,123,'古代 · 化石',clay,112)+badge(278,123,'现代 · 形态',blue,116));
    return [g,k?'考察资料在前，后来著作的时间说明解释形成与发表的先后。移动标记不改变两者顺序。':
      (v===100?'两份模拟形态图已经重叠。相似不等于直接祖先。':'核对地点、年代与可比较的部位。')+'还要看其他材料能否支持二者的联系。',
      '南美古今动物的材料可供比较，著作时间指向解释的发表。两个问题需要不同证据。'];
  });
  drawLab('biology.suke-r356-separate-evidence-types','化石图片和分子摘要各从哪来','点化石板或摘要，把来源信息分别接到展板上。比较合写与分列出处能恢复多少信息。',[C('材料',['化石照片','分子摘要']),C('出处',['合写','分列'],1)],(v,k)=>{
    const g=halves(sun,ice)+slate(96,63,1.25)+shellPrint(96,61)+book(263,64,2)+
      r(2,j=>r(3,i=>d(235+19*i,55+17*j,5,tints[i],deep,1.2)))+
      r(2,i=>tap(0,i,boxBand(23+166*i,22,147,78,i===v)))+
      arrow([97+v*166,96],[k?97+166*v:180,110],deep)+
      tap(1,1-k,k?badge(97,123,'图版出处',clay,120)+badge(263,123,'研究摘要出处',blue,130):
        badge(180,123,'合写 · 对应关系待核',deep,219));
    return [g,(v?'概述分子相似程度的文字属于另一类证据。':'抚仙湖虫化石的照片归入化石证据。')+(k?'可按材料逐项追溯。':'只列总来源不便查到哪段用了哪一份。'),
      '分开注明化石记录和分子资料的出处。画面图标仅标材料种类，不复原真实形态或分子数据。'];
  });
  drawLab('biology.suke-r354-before-life-or-after-life','起源与演化，沿时间轴找问题','拖时间标记看第一批生命、古代马资料与现代马资料。点足趾图比较某些古代马与现代马。',[R('资料所指',1,3,2,'段'),C('线索',['全身图','足趾对照'])],(v,k)=>{
    const g=chartBG()+r(3,j=>tap(0,j+1,b(23+109*j,24,96,77,j===v-1?mint:paper)+
      (!j?txt(71,73,'？',60,blue,33):k?r(j===1?3:1,i=>at(71+109*j+(j===1?i-1:0)*20,36,
        l(0,0,0,31,oak,6)+p('M-7 30L6 30L10 43H-10Z',clay),j===1&&i!==1?.67:1)):horse(74+109*j,61,.78,j===1?sand:clay))+
      txt(71+109*j,96,['最初生命','古代马','现代马'][j],81,deep,13)))+
      arrow([44,120],[318,120],muted)+xdrag(71+109*(v-1),120,109);
    return [g,v===1?'地球最早的生命可能从何而来？这是起源问题。':(k?'部分古代马有三个足趾，现代马只有一个发达的足趾。':'古今的马都属于已经存在的生物。')+'追问后来如何变化，属于演化问题。',
      '起源问最初怎样出现，古今足趾的比较问后来的变化。事件间距与图中比例均不表示实际年代或大小。'];
  });
  drawLab('biology.jishao-r357-origins-question','现存植物能回答起源问题吗','逐一打开现存植物资料，再点最初生命的空白格。检查表中增加的项目能否直接补上这一格。',[R('现存资料数',1,3,2,'份'),C('查看',['比较现存','追溯最早'])],(v,k)=>{
    const g=chartBG()+r(3,i=>tap(0,i+1,shade(i<v?1:.26,b(25+i*73,28,67,87,paper)+
      [grassBlade(58,86,1.4),fir(131,84,48),smallStem(204,87,.88)+flower(204,44,.93)][i]+
      txt(58+i*73,108,['苔藓','松','花草'][i],57,deep,13))))+
      tap(1,1-k,tile(253,28,77,87,k?'待查证':'？',k?gold:sky))+
      xdrag(58+(v-1)*73,125,73);
    return [g,'已打开 '+v+' 份现存资料。'+(k?'表中未记录最早生命怎样出现。':'可以比较所列植物的异同，图标不表示演化先后。'),
      '地球最初的生命如何出现，需要专门证据。比较现存类群后，起源问题仍应保留在尚待查证栏。'];
  });
  drawLab('biology.jishao-r357-three-branches','同样谈马，研究的是什么','点母马和幼驹、毛色对照片与古马化石。切换幼驹颜色，看看研究主题是否改变。',[C('焦点',['新个体','毛色','化石']),C('示意毛色',['相近','不同'])],(v,k)=>{
    const c=k?chalk:ochreLight;
    const g=schoolYard()+horse(91,75,1.12)+horse(162,88,.72,c)+slate(281,76,1.19)+bone(281,73,1.33,26)+
      tap(1,1-k,ball(86,34,11,ochreLight)+ball(161,34,11,c))+
      target(0,v,0,[161,81],21)+target(0,v,1,[124,34],14)+target(0,v,2,[281,74],24)+
      badge(174,121,['新个体从何而来','亲子毛色'+(k?'有差异':'相近'),'多种古马化石的先后'][v],deep,212);
    return [g,['追问新个体的来源，归到繁殖方式。','对比母马和幼驹的毛色，归到性状表现。','按年代比较多种古马的化石，归到演化历程。'][v],
      '材料都提到了马。决定放在哪一栏的是追问的内容，单个家庭的毛色对比不能代表长期演化。'];
  });
  const nest=(x,y,s=1,n=3)=>at(x,y,r(n,j=>bird((j-(n-1)/2)*19,-11,.47,saffron))+
    p('M-35-5H35Q26 17 0 16Q-24 17-35-5Z',clay,oak,1.4)+
    r(6,j=>l(-27+10*j,-2,-20+9*j,7,ochreLight,2)),s);
  drawLab('biology.suke-r356-two-time-scales','一窝幼鸟和不同时代的化石','拖动取景框，点今年的鸟巢或不同年代的地层。两组材料独立，图中没有指定亲缘。',[R('查看范围',1,3,1,'档'),C('记录',['今年育雏','多期化石'])],(v,k)=>{
    const g=halves(sky,sun)+tap(1,0,nest(99,111,1.4)+bird(65,53,1.08)+bird(125,53,1.1,teal))+
      tap(1,1,strata(186,20,153,116)+r(3,i=>slate(215+48*i,40+i*36,.66)+bone(215+48*i,39+i*36,.93,22*i-21)))+
      (k?b(190,21,144,38*v,'#fff3',3,deep,2)+vdrag(329,22+v*38,38):b(35,81,45*v,49,'#fff1',3,deep,2)+xdrag(35+45*v,127,45));
    return [g,k?(v===1?'一份化石记录不足以展示长期变化。':'已框住 '+v+' 个时期，比较前还需确认类群、年代与结构的可比性。'):
      '这对鸟今年育有三只幼鸟。框宽改变观察范围，不能把同一窝当作不同世代。',
      '育雏直接说明产生后代。跨时代的相关类群化石对比更适合追查长期变化。'];
  });
  drawLab('biology.pep8l-life-issue-duration','成燕育雏与多代喙形','沿世代拖动观察窗，看幼鸟成为亲代。切换到独立模拟统计，比较各代成鸟喙形资料。',[R('代次',1,5,2,'代'),C('资料',['家庭图','成鸟统计'])],(v,k)=>{
    const x=54+63*(v-1),data=[4,4,6,5,6];
    const g=chartBG()+(k?r(5,j=>tap(0,j+1,at(54+j*63,88,
        b(-22,-data[j]*8,44,data[j]*8,j===v-1?gold:grass)+txt(0,-6,data[j]+' 只',42,ink,11)+txt(0,15,'第'+(j+1)+'代',56,ink,11))))+
      barLabel(180,'每代 10 只中宽喙的只数',225,deep,28):
      r(5,j=>tap(0,j+1,(j<4?arrow([75+63*j,62],[93+63*j,62]):'')+
        bird(54+63*j,57,.82,j+1===v?blue:muted)+nest(54+63*j,94,.8,2))))+
      xdrag(x,123,63);
    return [g,k?'模拟第 '+v+' 代统计 10 只成鸟，宽喙 '+data[v-1]+' 只。比较多代的比例仍需核实样本代表性。':
      '第 '+v+' 代成燕育雏，子代日后也可能育雏。家族图没有记录整个群体的喙形变化。',
      '成燕与雏燕的亲子关系说明生命延续。讨论喙形是否长期演变，要查许多代成鸟的可比统计。'];
  });
  drawLab('biology.suke-r356-mindmap-topic-home','从花色差异到演化证据','点两朵同种花或化石，按当前问题追踪概念图分支。改变右花颜色后再看分支是否变化。',[C('主题',['个体比较','化石证据']),C('花色',['相同','不同'],1)],(v,k)=>{
    const g=halves(mint,sun)+r(2,i=>l(65+i*65,83,65+i*65,53,teal,2)+flower(65+i*65,50,1.72,k&&i?gold:pink))+
      slate(263,53,1.15)+traceFossil(263,54)+
      r(2,j=>tap(0,j,boxBand(22+166*j,20,150,67,v===j)+
        arrow([97+166*j,88],[97+166*j,107],j===v?deep:smoke)+badge(97+166*j,120,j?'生物进化':'遗传和变异',v===j?deep:grey,140)));
    return [g,v?'化石怎样支持演化？要查年代、类群与比较证据。':'同种花的花色'+(k?'不同':'相同')+'，问题指向个体间的性状。图中未给亲子关系或差异原因。',
      '比较同种花的颜色或亲子性状，查遗传和变异。化石如何支持生物演化，查生物进化。'];
  });
  drawLab('biology.plant-tissue-culture-origin-and-development-map','沿图追问，每株苗的来源相同吗','拖动追踪框检查示意档案。点来源栏区分组织、种子和未记录。只比较资料来源。',[R('苗号',1,5,3,'号'),C('来源记录',['同源组织','另列种子','未提供'])],(v,k)=>{
    const seedling=k===1&&v>3,x=53+63*(v-1);
    const g=chartBG()+
      r(5,i=>tap(0,i+1,l(53+63*i,83,k===2?53+63*i:k===1&&i>2?267:99,45,i+1===v?ochre:smoke,2,k===2?'3 4':'')+
        smallStem(53+i*63,130,.72)))+
      tap(1,(k+1)%3,k===2?badge(180,35,'来源待核',clay):badge(99,35,'同一来源 · 组织',deep,137)+(k===1?badge(267,35,'种子',blue):''))+
      xdrag(x,81,63);
    return [g,'第 '+v+' 株的记录'+(k===2?'缺少来源，苗数不能换算成遗传来源数。':seedling?'指向种子，和组织起点分开。':'从组织开始，材料未显示配子结合，是无性繁殖的例子。'),
      '同源材料有助保留相关性状。判断遗传来源还要核对各批材料来源和差异，五株只作档案例图。'];
  });
  drawLab('biology.suke-r354-blank-versus-absence','五张叶片卡，空白那格怎么算','点最后一张卡补充“符合”或“不符合”的模拟记录。切回空白看有明确判断的张数。',[C('末格',['空白','符合','不符合'])],v=>{
    const g=chartBG()+r(5,i=>{
      const x=52+i*64,a=i<3?1:i===3?2:v;
      const art=b(x-25,21,50,76,i===4?sun:paper)+leafBlade(x+6,60,1.05,-18)+
        b(x-11,65,22,22,fog,4,jade,1.4)+(a===1?wire([[x-7,77],[x-1,82],[x+8,70]],jade,3):a===2?
          l(x-7,69,x+7,83,rasp,3)+l(x-7,83,x+7,69,rasp,3):'');
      return i===4?tap(0,(v+1)%3,art):art;
    })+badge(179,118,(3+(v===1?1:0))+' 张符合 · '+(v===2?2:1)+' 张不符 · '+(v?0:1)+' 张缺失',deep,290);
    return [g,'能确认的判断共有 '+(v?5:4)+' 张。'+(v?'现在的第五张是模拟补充。':'空白没有说明是否符合。'),
      '原记录三张对号、一张叉号、一张空白，所以明确表态的只有四张。图案只表示卡片对象。'];
  });
  const mushroom=(x,y,s=1)=>at(x,y,p('M-5-4L-8 18Q1 24 9 17L4-4Z',sand,clay,1.3)+
    p('M-24 0Q-24-16 0-21Q24-17 24 0Z',coral,clay,1.2)+oval(-9,-7,4,3,paper)+oval(6,-13,5,3,paper),s);
  drawLab('biology.chapter-map-tasks','把事实接到概念图的哪一支','点亮各条连线，再切换真菌、蚯蚓两组例子。检查类群名能否直接回答“起什么作用”。',[C('分支',['类群','结构','生活联系']),C('材料',['真菌','蚯蚓'])],(v,k)=>{
    const paths=(k?['环节动物','许多相似体节','有助疏松土壤']:['真菌','单细胞或多细胞','部分用于食品生产']);
    const g=halves(sun,mint)+(k?r(15,i=>d(34+i*7,75+12*sin(i*27),5.4,pink,rasp,1.1)):mushroom(87,73,2))+
      r(3,j=>tap(0,j,l(145,77,190,42+36*j,v===j?ochre:muted,v===j?3:1.4)+
        tile(189,27+36*j,147,30,paths[j],v===j?gold:paper)))+siteTag(145,77,'图',deep);
    return [g,paths[v]+['回答属于哪一类。','描述结构特点。','讲与环境或生活的联系。'][v],
      '食品生产和蜜蜂帮助传粉可放生活联系栏。蚯蚓的结构、作用、类群依次是相似体节、疏松土壤、环节动物。'];
  });
  drawLab('biology.classify-traits-habit','分类时，圈的是身体还是环境','点种子外围、鱼体和水域。放大后查看每种线索与对象的关系。',[C('线索',['种子外层','鱼体','所在水域'])],v=>{
    const g=halves(water,sun)+d(68,54,30,coral,clay,1)+d(68,54,24,warm)+seed(72,57,.92)+
      fish(103,108,.96)+swell(116,49,3)+
      r(3,j=>target(0,v,j,[[42,54],[97,105],[141,49]][j],15))+
      focus(263,67,40)+[d(263,67,34,coral)+d(263,67,23,warm)+seed(263,67,1.2),fish(263,68,.99),d(263,67,35,pool)+swell(232,62,4)][v]+
      badge(263,122,v===2?'生活环境':'形态结构',deep,126);
    return [g,['种子外面有无果皮包被，需核对果皮与种子的位置关系。','鱼体外形属于动物本身的特征。','生活在水中属于生活环境，不能填在身体结构栏。'][v],
      '外部包被关系可作形态结构线索。在哪里生活要用环境资料回答。'];
  });
  drawLab('biology.fungus-example-limits','同一类群，三种不同联系','在图片间滑动，切换下方的概括范围，看看一个例子中哪些词不能删。图示不用于识别可食种类。',[R('图号',1,3,1,'幅'),C('范围',['部分','所有且唯一'])],(v,k)=>{
    const g=chartBG()+r(3,j=>tap(0,j+1,b(26+106*j,24,94,80,j+1===v?sun:paper)+
      [timber(72,78,1.38)+mushroom(71,52,.85),mushroom(181,63,1.55),
        tomato(282,66,2.8)+r(4,i=>d(277+6*i,63+8*(i%2),6,oak))][j]+txt(73+106*j,100,['枯枝分解','食品生产','果实腐烂'][j],82,deep,12)))+
      xdrag(73+106*(v-1),122,106)+tap(1,1-k,b(23,20,311,86,'none',6,k?rasp:jade,2));
    return [g,['有些真菌能分解枯枝。','部分真菌与食品生产有关。','一些真菌可使果实腐烂。'][v-1]+(k?'改成“所有且唯一”超出了例子的范围。':'保留了范围限制。'),
      '几条资料可以说明真菌有多种作用。不同成员的作用不必相同，单个实例也没有排除其他原因。'];
  });
  drawLab('biology.micro-qualifiers','“一般”和“主要”留下哪些可能','点图中问号，在常见例子旁留出待查空间。切换数量范围与大小描述，检查强断言需要哪些材料。',[C('表述',['保持限定','改成绝对']),C('关注',['个体大小','成员范围'])],(v,k)=>{
    const g=halves(ice,sky)+focus(96,78,51)+r(3,j=>k?siteTag(69+j*29,78,charName(j),blue):
      r(4,i=>oval(68+27*j,52+i*17,6,4,tints[j],jade,1)))+
      tap(0,1-v,b(211,40,104,72,v?blush:paper,7,v?rasp:jade,2)+txt(263,87,v?'×':'？',42,v?rasp:deep,32))+
      barLabel(263,k?(v?'只有三种':'主要包括'):(v?'绝无例外':'一般很小'),115);
    return [g,(k?'列出甲、乙、丙三类。':'图中放大了几个很小的示意个体。')+(v?'划去问号等于排除其他可能，原资料没有这样的证据。':'问号表示没有穷尽所有情况。'),
      '“一般很小”没有排除例外。“主要包括”没有声称只有列举的成员。图标不表示生物实际尺寸。'];
  });
  drawLab('biology.visible-description-explanation','从比方改写成观察句','拖动读图镜查看课本示意图的覆盖区域。切换树干照片和食物插图，分开描述外观和解释。',[R('取景位置',0,100,57,'%'),C('图片',['食物表面','树干'])],(v,k)=>{
    const x=41+1.12*v,inside=x>=71&&x<=133;
    const g=halves(mint,ice)+b(24,38,147,83,k?clay:warm)+
      r(13,j=>l(32+10*j,42,33+10*j,118,k?oak:ochreLight,2.3))+
      b(71,49,62,59,k?leaf:smoke,13)+r(13,i=>k?d(77+i*4,54+i%4*14,6,lime):
        stroked('M'+(76+i*4)+' 102q-6-32 0-46',paper,2.3))+
      focus(263,71,45)+(inside?r(7,i=>k?oval(231+i*10,70+i%2*14,5,15,leaf,jade,1):
        stroked('M'+(235+i*9)+' 95q-7-26 0-48',muted,3)):d(263,71,41,k?clay:warm))+
      badge(263,125,inside?(k?'绿色覆盖物':'毛状外观'):'未选到覆盖处',deep,128)+xdrag(x,78,1.12,d(x,78,17,'#fff2',deep,2));
    return [g,(inside?'已选中覆盖处。':'移动到中间覆盖区域。')+(k?'“绿毯”可改写为树干表面有成片绿色覆盖物。':'引号里的“毛”在描述外观，教材借此引出真菌。'),
      '先保留能看到的形状和颜色。外观比方不能代替种类鉴定，图片不能判断食品安全。'];
  });
  const highland=()=>b(17,17,160,122,sky,6)+polygon([[18,106],[65,27],[91,57],[113,36],[176,104],[176,138],[18,138]],rock,smoke,.9)+
    polygon([[48,55],[65,27],[88,53],[66,45]],snow,snow,1)+b(17,107,160,32,grass);
  const yak=(x,y)=>at(x,y,r(4,j=>l(-31+22*j,3,-30+22*j,29,oak,7))+
    p('M-51 15V-8Q-28-42 13-24L40-13V15L20 10L21 16L-13 9L-8 15Z',clay,oak,2)+
    oval(39,-5,16,20,oak)+stroked('M34-21L15-24L11-32M45-21L58-27L60-36',paper,3)+
    glint(42,-9,3)+oval(44,6,10,5,ochreLight));
  drawLab('biology.highland-trait-evidence','高原畜种的三栏介绍','点山峰或畜体，分别查环境、适应和生产特征。切换绵羊后找出被毛记录。',[C('资料',['环境','适应','畜体资料']),C('对象',['犏牛','绵羊'])],(v,k)=>{
    const g=highland()+(k?sheep(104,94,1.2):yak(91,96))+
      target(0,v,0,[65,43],16)+target(0,v,2,[95,87],19)+
      tap(0,1,badge(94,125,'适应环境',v===1?blue:deep,113))+b(182,17,160,122,sun)+
      barLabel(262,[k?'环境':'高原环境','环境适应',k?'被毛特征':'生产特点'][v])+
      (v===2&&k?r(4,i=>stroked('M'+(203+33*i)+' 57q18 8 0 16t0 19',clay,2)):v===2?txt(262,80,'乳 · 肉',130):wind(262,73))+
      badge(262,119,(k?['寒冷','能耐寒','羊毛细长']:['高寒缺氧','适应高寒缺氧','看生产资料'])[v],deep,134);
    return [g,k?'耐寒描述环境适应。羊毛细长描述被毛，不能拿它直接充当耐寒资料。':'高寒缺氧是环境条件。能适应这种条件描述犏牛的适应能力，乳肉则属于生产特点。',
      '切分句子后看它在说环境、动物应对环境的能力，还是动物外形或生产特点。'];
  });
  drawLab('biology.pep7u-impact-target-scope','把影响接回对应对象','点人、饲养动物、栽培植物，查看三条资料的对象。切换果树摘要，找出被扩大的范围。',[C('对象',['人','饲养动物','栽培植物'],2),C('果树摘要',['部分果树','所有植物'])],(v,k)=>{
    const g=schoolYard()+person(67,93,blue,1.18)+sheep(171,73,.92)+fir(259,96,64)+tomato(269,64,.8)+smallStem(317,94,.81)+
      r(3,j=>tap(0,j,boxBand([33,122,229][j],27,[68,94,k?105:62][j],72,j===v)))+
      arrow([[68,169,261][v],96],[174,110],deep)+badge(177,123,['人的记录另查','饲养动物的记录另查',k?'所有植物都减产？':'部分果树收成受影响'][v],deep,262);
    return [g,v===2?(k?'框中连其他植物也包括了。“都减产”还添了方向，原句只说收成受影响。':'框只圈出示例果树，没有推广到其他植物。'):'目前没有给出这个对象的具体影响，不能借用果树的描述。',
      '按原表把每条影响接回人、饲养动物或栽培植物。文字保留“部分果树”的范围。'];
  });
  const elephant=(x,y,s=1)=>at(x,y,r(3,j=>b(-30+22*j,0,13,30,grey))+
    oval(-7,-4,36,24,grey,ink,1)+d(27,-6,18,grey,ink,1)+
    stroked('M41-5Q46 28 55 15',grey,9)+oval(13,-4,14,19,rock,ink,1)+glint(32,-9,3),s);
  drawLab('biology.pep7u-porpoise-food-region','分布、食物和食量是三种记录','点背景和食物，再打开计量栏。切换江豚与亚洲象，看看哪个数字仍然不能填写。',[C('栏目',['分布','食物','进食总量']),C('动物',['江豚','亚洲象'])],(v,k)=>{
    const g=halves(k?mint:water,snow)+(k?fir(48,88,61)+elephant(99,94,1.02)+leafBlade(145,64,1.13,-12):swell(31,51,3)+whale(96,90,1.11)+fish(140,50,.67))+
      target(0,v,0,[52,48],18)+target(0,v,1,[138,48],19)+
      barLabel(263,k?'亚洲象':'长江江豚')+txt(263,77,(k?['热带雨林等地','树叶、嫩枝','？']:['长江中下游一带','鱼','？'])[v],141)+
      tap(0,2,badge(263,118,'总量 · 待查证',v===2?clay:deep,132));
    return [g,v===2?'只知食物种类，没有一天进食的总量。':(k?'亚洲象生活在热带雨林等地，食物有树叶、嫩枝。':'长江江豚主要分布在长江中下游一带，主要食物是鱼。')+'图标只用于定位文字。',
      '分布回答在哪里，取食回答吃什么。食量需要有统计时段和计量单位的记录。'];
  });
  drawLab('biology.separate-an-animal-caption-trait-from-its-reported-range','只有一张尾羽图，能比长短吗','点两张图签的形态与分布栏目。拖动甲的图片倍率，检查乙的尾羽栏能否补上。',[R('甲图放大',1,3,2,'倍'),C('核查',['尾羽','分布'])],(v,k)=>{
    const g=halves(sun,ice)+barLabel(96,'甲 · 尾部较长')+barLabel(263,'乙 · 高原东部')+
      plumage(72,77,.52*v,sky,72)+xdrag(72+23*v,69,23)+
      polygon([[199,99],[237,49],[261,77],[291,54],[329,99]],rock,deep,1)+pin(301,99,'东')+
      r(2,j=>tap(1,1-k,badge(96+167*j,121,k===j?'该栏有记录':'该栏资料缺失',k===j?deep:clay,136)));
    return [g,k?'乙有概括分布记录，甲只有形态描述。虚构底图不提供实际地点。':'甲图放大至 '+v+' 倍，乙仍没有尾羽记录。放大不能制造同栏可比数据。',
      '尾部较长归入形态栏，高原东部归入分布栏。记录对象、项目和尺度都要一致才能作长短比较。'];
  });
  const chicken=(x,y,s=1)=>at(x,y,oval(0,0,24,17,ochreLight,clay,1.6)+p('M3-9L15-32L27-29L24-4Z',sand,clay,1.2)+
    r(3,j=>d(13+j*6,-31-j%2*4,5,coral))+d(22,-23,11,sand,clay,1.2)+glint(24,-25,2.4)+p('M32-24L43-17L31-18Z',gold)+
    r(2,j=>stroked('M'+(-7+14*j)+' 16v9l8 1',clay,2)),s);
  drawLab('biology.suke-r356-traits-and-uses-of-fowl','尾羽可见，用途从哪儿读','拖动尾羽改变示意长度，再点用途图签遮住或显示文字。核对哪些信息还能从画面读出。',[R('示意尾羽',1,5,4,'档'),C('用途图签',['展示','遮去'])],(v,k)=>{
    const x=105-13*v;
    const g=halves(mint,ice)+r(3,i=>stroked('M124 88Q'+(x-22)+' '+(23+i*13)+' '+x+' '+(63+i*11),shades[i],6))+
      chicken(126,83,1.03)+xdrag(x,62, -13)+badge(96,123,'外形 · 第 '+v+' 档')+
      tap(1,1-k,b(198,29,130,95,paper,5,smoke,1.2)+txt(263,52,'用途记录',116)+
        tile(207,67,113,42,k?'？':'供观赏',k?ice:gold));
    return [g,'当前尾羽示意长度为第 '+v+' 档。'+(k?'遮住图签，无法仅凭外形断定用途。':'“供观赏”来自用途图签，不由长度推算。'),
      '原图签按外形、用途顺序填“尾羽长”“供观赏”。羽色和尾羽长度是形态信息。'];
  });
  drawLab('biology.choose-a-biodiversity-register-by-the-organisms-in-the-question','野生乔木的目录索引','点景物和两份模拟目录。查到公开节选，再切换邻省记录，看看能否确认甲在本县出现。',[C('目录',['野生植物','野生动物']),C('另查',['节选 A','邻省信息','本地调查'])],(v,k)=>{
    const g=halves(mint,ice)+fir(64,112,76)+bird(137,83,.98)+target(0,v,0,[65,70],24)+target(0,v,1,[137,84],21)+
      tap(0,1-v,book(264,57,1.65)+barLabel(263,v?'动物名录':'植物名录'))+
      tap(1,(k+1)%3,badge(263,117,['节选未列甲','邻省见过甲','核对地点日期'][k],deep,135))+
      txt(96,131,'目标 · 乔木甲',139,ink,13);
    return [g,(v?'对象是野生乔木，应查植物目录。':'目录类型匹配。')+['节选未查到，完整版本仍待核。','邻省出现不能证明本县已经记录。','核对有本地地点、日期和对象的正式调查原记录。'][k],
      '先核目录对象，再核资料覆盖地区和版本。课堂模拟资料不涉及法定保护等级。'];
  });
  drawLab('biology.choose-a-direct-sighting-record-or-document-for-the-nature-question','今天和十年前，选哪份记录','把时间指针拖到要查的时点。换场景后看所需的资料。未给数量的格子保留问号。',[R('距今天',0,20,0,'年',10),C('对象',['池边白鹭','老公园','南墙边'])],(v,k)=>{
    const g=halves(sky,sun)+[pond(94,89,.69)+bird(102,70,1.21,paper),fir(63,110,70)+fir(126,104,51),
        b(24,23,145,55,warm)+plantBed(25,80,138,31)][k]+
      (v?book(263,63,1.86):b(213,27,100,66,paper)+b(219,33,88,54,sky)+txt(263,70,'？',49,deep,24))+
      barLabel(263,v?'查当年档案':'查当天现场',123,deep,99)+
      l(46,121,314,121,muted,2)+xdrag(314-v*13.4,121,-13.4)+barLabel(95,v?v+' 年前':'今天');
    return [g,v?'查 '+v+' 年前相应地点的'+['观察原记录','园林树种登记表','现场档案'][k]+'，不能用今天的图替代。':
      ['查今天池边的现场记录。示意图不提供实测只数。','今天的园景只对应现状。','核对今天拍摄、地点明确且已辨认出车前草的照片。'][k],
      '核对上一版名录要找对应版本。询问全县去年产量要查该年该县农业统计，集市招牌不能代表全县品种。'];
  });
  drawLab('biology.food-citation-path','一句话来自口述还是书页','点人物或书本。将书页索引逐项补齐，再比较两种来源的查证方式。',[C('来源',['回忆','地方志']),R('书目信息',0,3,2,'项')],(v,k)=>{
    const g=halves(sky,sun)+person(71,94,teal,1.23)+r(3,i=>oval(126,66-i*8,22-i*3,7,chalk,clay,1))+
      book(262,60,1.7)+target(0,v,0,[69,60],23)+target(0,v,1,[262,59],25)+
      barLabel(96,'小时候常见花卷',144,deep,120)+
      r(3,j=>tap(1,j+1,tile(189+j*49,99,48,29,['书名','版本','页码'][j],j<k?gold:paper)));
    return [g,(v?'地方志属于书籍资料。':'奶奶的回忆属于个人口述。')+(k===3?'已列齐定位书页的三项。':'书籍还缺'+['书名、版本、页码','版本、页码','页码'][k]+'。'),
      '口述保留讲述者和内容。书籍注明书名、版本及所在页更便于复查。'];
  });
  drawLab('biology.suke-r356-exhibit-source-types','沿展厅索引找回统计图','点展板上的统计图、图文和个人便签。逐步补齐索引，检查能否定位原图。',[R('索引项',0,3,2,'项'),C('摘录',['统计图','图文','我的理解'])],(v,k)=>{
    const g=halves(ice,mint)+b(25,30,141,88,paper)+
      r(3,i=>b(34+17*i,99-i*19,12,10+i*19,shades[i]))+flower(128,59,1.22)+b(106,87,52,43,gold)+
      r(3,j=>l(112,95+j*11,149,95+j*11,clay,1.6))+
      r(3,j=>target(1,k,j,[[57,79],[128,56],[132,108]][j],18))+
      r(3,j=>tap(0,j+1,tile(193,27+j*34,140,30,['展区名称','展板号','图名'][j],j<v?gold:paper)))+
      xdrag(197+v*43,130,43);
    return [g,k===2?'“我觉得展板想提醒大家珍惜生命”是观众理解，不能当展板原话。':(v===3?'展区、展板号和图名已齐。':'当前索引有 '+v+' 项，继续补全。')+'摘录时区分原图与文字说明。',
      '保存统计图出处应记展区名称、展板号和图名。与观众个人理解分栏，示意柱形不提供统计值。'];
  });
  // Schematic front view. The person's left appears on the viewer's right.
  const torso=(x=97,y=78,s=1)=>at(x,y,p('M-9-59H9L11-47L36-38Q48-34 55 10L40 16L33-1L29 17L32 58H-32L-29 17L-33-1L-40 16L-55 10Q-48-34-36-38L-11-47Z',blush,rasp,1.3)+
    l(0,-42,0,41,paper,2,'4 3')+stroked('M-5-34Q-17-38-29-33M5-34Q16-38 29-33',smoke,1.4),s);
  const spleen=(x=122,y=85,s=1)=>at(x,y,p('M-8-7Q1-22 9-5Q11 7 4 13Q-2 16-2 7Q0 1-8-1Z',rasp,plum,1.2)+
    stroked('M-7-3L-12-6M-5-2L-12 2',plum,1.1),s);
  const thymus=(x=97,y=52)=>at(x,y,r(2,j=>oval(j?4:-4,0,5,10,pink,rasp,1.3)+r(3,i=>d(j?3:-4,-5+5*i,1.6,rasp))));
  const whiteCell=(x,y,s=1,round=false)=>at(x,y,(round?d(0,0,23,plumice,plum,1.6)+d(-1,-1,17,plum):
    p('M-28-5Q-38-14-21-16Q-13-19-1-25Q21-28 23-7Q41-5 24 9Q22 27 4 20Q-10 31-17 18Q-36 17-24 4Z',plumice,plum,1.4)+
    p('M-13-5Q-4-22 9-9Q18-4 15 10Q9 19 4 8Q-2 1-7 5Q-20 4-13-5Z',violet))+
    r(7,j=>d(...polar([0,0],19,j*49),1.2,plum)),s);
  drawLab('biology.defense-scale','从脾到吞噬细胞，再读作用','点脾、细胞和异物标记。拖动异物看“吞噬”一词描述的变化。三处分别指器官、细胞和作用。',[C('层次',['器官','细胞','作用']),R('示意进度',0,100,52,'%')],(v,k)=>{
    const x=197+.68*k;
    const g=halves(snow,plumice)+torso()+spleen()+whiteCell(273,75,1.41)+
      target(0,v,0,[122,85],17)+target(0,v,1,[281,69],25)+
      tap(0,2,ball(x,86,6.8,coral)+d(x,86,15,'transparent'))+
      l(x,96,x,106,clay,1.4)+xdrag(x,109,.68,'',1)+
      badge(68,119,'脾',v===0?blue:deep,61)+barLabel(267,v===2?'吞噬异物':'吞噬细胞',113);
    return [g,['脾是器官，左侧为正面示意。','右侧独立放大吞噬细胞，大小不与脾比较。','橙色标记代表异物。'+(k===100?'示意异物已进入细胞。':'向右移动，观察标记与细胞轮廓的位置关系。')][v],
      '脾放器官栏，吞噬细胞放细胞栏。“吞噬和清除异物”描述作用。画面只展示位置变化。'];
  });
  drawLab('biology.suke-r356-cell-organ-category','图中更大，就一定是器官吗','拖动放大倍率，点左图的胸腺和脾，再点右图的两种细胞。按结构层次核对名录。',[R('细胞图放大',1,3,2,'档'),C('选取',['胸腺','脾','吞噬细胞','淋巴细胞'],2)],(v,k)=>{
    const g=halves(sky,plumice)+torso()+thymus()+spleen()+
      whiteCell(227,70,.32*v)+whiteCell(301,70,.46*v,true)+
      r(4,j=>target(1,k,j,[[97,52],[122,85],[227,70],[301,70]][j],j>1?21:15))+
      xdrag(215+(v-1)*47,120,47)+badge(67,122,k<2?'器官':'细胞',deep,77)+
      barLabel(263,'独立放大 · '+v+' 档');
    return [g,['胸腺','脾','吞噬细胞','淋巴细胞'][k]+(k<2?'归入器官栏。':'归入细胞栏。')+'放大倍率只改变画面尺寸，图中大小不能作为分类依据。',
      '从胸腺、脾、吞噬细胞的器官名录中移出吞噬细胞。淋巴细胞图即使画得比脾大，也仍是细胞。'];
  });
  const nodes=()=>r(4,i=>oval(71+i%2*6,72+8*i,3,4,jade,deep,1));
  drawLab('biology.suke-r356-organ-name-or-phenomenon','索引图里哪些词能指向结构','点胸腺、脾和淋巴结的位置，再点右页“过敏反应”。试用结构索引与现象索引。',[C('词条',['胸腺','脾','淋巴结','过敏反应'],3),C('索引',['人体结构','生理现象'])],(v,k)=>{
    const points=[[97,52],[122,85],[73,89],[263,42]],ok=(v===3)===!!k;
    const g=halves(snow,ice)+torso()+thymus()+spleen()+nodes()+
      r(3,j=>target(0,v,j,points[j],15))+
      tap(0,3,tile(195,28,137,28,'过敏反应',v===3?gold:paper))+
      tap(1,1-k,tile(195,101,137,28,k?'生理现象':'人体结构',sky))+
      arrow(points[v],[261,100],ok?jade:ochre,ok?'':'5 5')+badge(263,77,ok?'可定位':'换索引',ok?deep:clay,94);
    return [g,v===3?'过敏反应是现象，不能在器官图中为它指定一个器官位置。':['胸腺','脾','淋巴结'][v]+'是结构。图中只标了位置示意，没有画出全部结构。',
      '只编免疫器官索引要移出过敏反应。查淋巴结、过敏反应，依次到结构栏和现象栏。'];
  });
  drawLab('biology.jishao-eight-upper-classification-axis','分类规则一换，同一张卡去哪儿','点上方目录切换分类依据，再点下方分栏。查看“获得方式”是分类标准还是具体条目。',[C('依据',['获得方式','涉及器官','功能']),C('位置',['标题','分组','卡片'])],(v,k)=>{
    const x=[180,88,270][v];
    const g=chartBG()+tap(0,(v+1)%3,badge(180,34,'按'+['获得方式','涉及器官','功能'][v]+'分类',k===0?blue:deep,179))+
      tap(1,1,r(2,j=>l(180,45,88+j*182,67,teal,2)+tile(30+j*182,60,116,27,j?'乙栏':'甲栏',k===1?gold:paper)))+
      tap(1,2,(v?arrow([x,86],[x,104],teal):'')+tile(x-71,104,142,28,v?'同一张资料卡':'待查具体资料',k===2?gold:mint));
    return [g,['“获得方式”说明标题按什么分组。没有卡片内容，不能判断甲乙归属。','按器官整理，示意卡连向甲栏。','按功能重排，同一张卡可以换到乙栏。'][v]+(k===2?'卡片内容本身无需改变。':''),
      '获得方式是分类依据。甲乙只表示示意位置，改变分类标准可以改变卡片分组。'];
  });
  const stomach=(x,y,s=1,c=pink)=>at(x,y,p('M0 0L0 12Q13-8 22 5Q39 31 3 42Q-8 44-21 29L-24 35L-32 29Q-26 12-14 20Q1 34-7 14V0Z',c,rasp,1.6)+
    stroked('M6 19Q14 10 19 15M-3 35Q16 36 21 25',rasp,1.2),s);
  drawLab('biology.model-accuracy-and-beauty','检查食管和胃的连接','拖动食管底端，让管道接到胃的入口。点外观按钮切换配色，检查连接关系是否随之改变。',[R('模型偏移',-4,4,3,'格'),C('外观',['原色','新配色'])],(v,k)=>{
    const x=100+v*9;
    const g=halves(k?plumice:ice,mint)+torso()+stomach(104,83,1,k?warm:pink)+
      wire([[96,26],[96,43],[x,67],[x,83]],rasp,10)+wire([[96,26],[96,43],[x,67],[x,83]],k?warm:pink,6.8)+
      d(100,83,8,'none',deep,1.5)+xdrag(x,65,9)+
      focus(263,68,44)+stomach(267,70,.86,k?warm:pink)+
      l(263+v*8,43,263+v*8,70,rasp,7)+
      tap(1,1-k,badge(263,121,v?'接头偏移':'接口对齐',v?clay:deep,119));
    return [g,(v?'模型偏了 '+Math.abs(v)+' 格，食管没有对准胃入口。':'接头已经对齐。')+'切换色彩不改变结构关系。画格与器官示意不按实物比例。',
      '科学性要核对主要器官连接是否与课本一致，例如食管与胃的连接。外观精致不保证结构正确。'];
  });
  drawLab('biology.pep7u-material-symbol-key','蓝纸与黄线能表示同一部分吗','点两组模型的彩色标记，切换图例是否完整。两组都用食管作为课堂示例。',[C('模型',['蓝纸组','黄线组']),C('图例',['齐全','缺乙组'])],(v,k)=>{
    const g=halves(ice,sky)+r(2,j=>{
      const x=97+166*j;
      return torso(x,79,.92)+stomach(x+5,80,.8)+tap(0,j,b(x-5,28,10,52,j?gold:blue,j?5:1,deep,1))+
        target(0,v,j,[x,51],17)+tap(1,1-k,badge(x,124,j&&k?'图例未列出':(j?'黄线':'蓝纸')+'＝食管',j===v?deep:blue,129));
    });
    return [g,k&&v?'乙缺少图例，不能只凭黄线判断它代表什么。':(v?'黄线':'蓝纸')+'在当前图例中表示食管。材料和颜色是约定。',
      '图例告诉我们符号指代哪个部分，不能由此推出真实颜色或材料。两组表示法在图例明确时都可以成立。'];
  });
  drawLab('biology.suke-r356-chapter-question-or-answer','把章首问题留到证据以后','点开提问页，再翻到待查资料。比较目录、问句和能支持结论的材料。',[C('页签',['背景','提问','待核证据'],1),C('问题',['有哪些防线','是否仅一种'])],(v,k)=>{
    const g=halves(mint,sky)+book(96,80,2.54)+r(3,i=>tap(0,i,tile(25+i*49,25,45,23,['背景','提问','查证'][i],v===i?gold:paper,ink,12)))+
      txt(96,95,v===0?'史':v===1?'？':'…',31,deep,24)+
      tap(1,1-k,barLabel(263,k?'只有一种吗？':'有哪些防线？',141,deep,44))+
      badge(263,101,['已有经历','准备找答案','证据还待补'][v],deep,129);
    return [g,['人类抵御疾病的经历是背景材料。','“'+(k?'抵御方式是否只有一种':'人体有哪些免疫防线')+'”是准备查找答案的问题。','只翻到提问，无法据此写出肯定结论。应继续查阅有证据的内容。'][v],
      '章首提出问题不等于已经回答。先保留问句，再核对后续支持材料。'];
  });
  drawLab('biology.suke-r356-paired-terms-and-summary','并列例子应共用哪个上层','沿图拖动右侧例子的接线端，比较一条链与两个并列分支。点上方类名查看范围。',[R('接线位置',0,100,19,'%'),C('上层',['显示','遮去'])],(v,k)=>{
    const P=mix([87,90],[208,53],v/100);
    const g=chartBG()+l(87,90,154,53,deep,2)+l(...P,268,91,v===100?jade:ochre,2.5,v===100?'':'4 3')+
      tap(1,1-k,tile(92,23,176,30,k?'？':'非传染性疾病',sky))+
      tile(23,90,129,39,'心血管疾病',sun)+tile(201,90,126,39,'癌症',mint)+
      waypoints([[87,90],[208,53]],[0,100],gripAt(P));
    return [g,v===100?(k?'两个例子已经并列，查阅教材补出上层。':'两个例子都归到非传染性疾病。'):v===0?'错误草图把两个例子画成包含关系。把橙点移到共同上层。':'接线还未到达上层，继续向右上方拖动。',
      '教材把这两项列为同一类的例子，应分别连接共同上层。图中没有列出全部类别和例子。'];
  });
  drawLab('biology.suke-r356-birth-as-time-marker','沿发育时间线寻找出生前后','拖动时间指针经过出生这一界线。点两张图查看资料的先后，不按图中大小估计时间。',[R('阶段标记',-1,1,-1,'格')],v=>{
    const x=180+v*110;
    const g=halves(sky,sun)+tap(0,-1,oval(79,65,42,39,pool,blue,1.5)+
      d(88,53,16,warm,clay,1)+stroked('M75 56Q47 77 82 89Q93 89 87 74L103 82M68 65L87 72',clay,6))+
      tap(0,1,oval(276,75,22,29,grass,jade,1.4)+d(276,49,18,warm,clay,1)+glint(270,47,2)+glint(282,47,2)+stroked('M271 55Q276 61 282 55',clay,1.3))+
      tap(0,0,l(180,28,180,127,deep,2,'5 4')+badge(180,63,'出生',deep,65))+
      arrow([45,120],[318,120],muted)+xdrag(x,120,110);
    return [g,['出生前，胎儿周围有羊水。','出生是这组资料的分界事件。','出生后三个月的婴儿照片排在后面。'][v+1],
      '先排出生前的胎儿图，再排出生后的婴儿照片。时间线只表示先后次序。'];
  });
  drawLab('biology.jishao-eight-upper-date-headers','年龄恰好九岁，卡片落在哪栏','拖动年龄卡越过 6 岁、9 岁两条界线。点题注核对 2021 年说明的是什么。课堂模拟表只作分组统计。',[R('年龄',0,12,9,'岁'),C('标记',['年龄','版本'])],(v,k)=>{
    const n=v<6?0:v<9?1:2,x=36+24*v;
    const g=chartBG()+tap(1,1-k,badge(180,35,k?'题注 · 2021 年版':'列标题 · 年龄',k?clay:deep,180))+
      r(3,i=>b([36,180,252][i],54,[144,72,79][i],51,i===n?gold:paper,2,smoke,1.1)+
        txt([108,216,292][i],73,['不满 6 岁','6 至未满 9','9 岁起'][i],i?67:122,ink,12))+
      r(13,i=>l(36+i*24,100,36+i*24,110,deep,1)+txt(36+i*24,131,i,23,ink,12))+
      xdrag(x,92,24);
    return [g,v+' 岁属于“'+['不满 6 岁','满 6 岁且不满 9 岁','满 9 岁及以上'][n]+'”。'+(k?'2021 年只说明资料版本。':'年龄以实际是否已满界定。'),
      '9 岁恰好达到第三栏下界，应进入满 9 岁及以上。版本年份不能当作年龄。'];
  });
  drawLab('biology.jishao-eight-upper-health-chart','六十人次可以来自多少人','用等次数的假设拆分 60 人次，比较原表和模拟分组。可点人形记录逐档切换。',[C('假设每人',['1 次','2 次','3 次','4 次'])],v=>{
    const n=v+1;
    const g=halves(mint,sky)+r(60,i=>{
      const col=i%12,row=Math.floor(i/12);
      return tap(0,(v+1)%4,d(31+12*col,53+14*row,5,shades[Math.floor(i/n)%2]));
    })+barLabel(96,'一班 · 本周')+barLabel(263,'等次数假设')+
      txt(263,76,(60/n)+' 人 × '+n+' 次',131)+badge(263,116,'60 人次',deep,116)+
      txt(96,131,'一点记一人次',127,ink,12);
    return [g,'假设每人参加 '+n+' 次，则 '+(60/n)+' 人就能留下 60 人次。示例只说明多种可能，不还原班级人数。',
      '原资料只给“一班本周参加活动共 60 人次”。转述保留班级、时段和单位，不能改成 60 人。'];
  });
  drawLab('biology.suke-r356-named-example-and-group','把两周名单叠在一起','拖动第二周名册，让同名记录对齐。切换另一份二班周报，检查“四人”的班级和时间。',[R('叠合进度',0,100,29,'%'),C('材料',['两周名册','二班周报'])],(v,k)=>{
    const x=177-.82*v;
    const g=chartBG()+(k?badge(180,33,'二班 · 本周因病请假',deep,185)+
      r(4,j=>person(68+j*72,113,jade,1.17))+xdrag(52+v*2.56,125,2.56)+
      b(35,53,34+2.56*v,63,'#16827a0c',5,deep,1.1):
      tile(25,25,61,28,'第一周',mint)+tile(25,77,61,28,'第二周',sky)+
      r(2,j=>tile(95+j*83,25,75,28,j?'小林':'小齐',j?mint:gold)+
        tile(x+j*83,77,75,28,j?'小周':'小齐',j?sky:gold))+
      dashed([132,53],[x+37,77],ochre,2)+xdrag(x+37,121,-.82));
    return [g,k?'二班本周因病请假的共四人，框外的人仍在原表范围内。这是另一份资料。':
      (v===100?'小齐合并后只算一次，共三名不同同学。':'四条记录中小齐出现两次，沿虚线向左对齐。'),
      '名单里的小林、小齐、小周共三名。另一条“四人”严格归二班本周因病请假人数，不能与名单相加。'];
  });
  drawLab('biology.microbes-distribution-detection-limits','十二份样本与三种报告状态','拖动记录框逐份读取现成表格。再看 A、B、C 三种记录，区分低于报告线和没有数据。仅作材料判读。',[R('读到第几份',1,12,12,'份'),C('表格',['校园记录','A 已报告','B 低于线','C 缺记录'])],(v,k)=>{
    const flags=[1,0,0,1,1,0,1,0,0,1,1,0],n=sum(flags.slice(0,v)),j=k-1;
    const g=chartBG()+(k?r(3,i=>tap(1,i+1,b(28+i*104,24,95,104,j===i?sun:paper)+
      txt(75+i*104,47,'ABC'[i],37,deep,14)+
      [d(75,76,12,teal),l(151,61,208,61,rasp,1.8,'4 3')+arrow([179,65],[179,89],deep),
        txt(282,84,'？',38,clay,25)][i]+txt(76+i*104,113,['已报告','低于报告线','缺记录'][i],88,ink,12))):
      r(12,i=>tap(0,i+1,b(25+i*26,56,24,36,i<v?mint:paper)+
        d(37+i*26,74,7.6,flags[i]?teal:paper,jade,1)+txt(37+i*26,46,i+1,23,deep,11)))+
      xdrag(37+(v-1)*26,105,26)+txt(180,134,'实心 · 见甲类标记',180,ink,12));
    return [g,k?'另表独立判读，校园记录进度不改变本表。'+['A 记录明确。','B 已有判读，只能说低于本次报告线。','C 缺记录，不能补作零。'][j]:
      '本次前 '+v+' 份中，'+n+' 份见甲类标记。模拟排列只还原原表总数，不能推出其他样本的真实情况。',
      '十二份中六份见甲类标记。未检出受本次样品和方法限制，未采样则缺数据。不同地点先核实条件能否比较。'];
  });
  drawLab('biology.jishao-eight-upper-survey-columns','把地区和场所沿同一行读完','拖动横向读表框，点两行调查记录。再看错误摘录把哪两件事接在了一起。',[R('选中行',1,2,2,'行'),C('摘录',['同一行','跨了行'])],(v,k)=>{
    const y=69+(v-1)*39,u=3-v;
    const g=chartBG()+r(3,j=>txt(81+104*j,40,['行名','调查地区','调查场所'][j],96,ink,14))+
      r(2,i=>tap(0,i+1,r(3,j=>tile(45+97*j,52+i*39,95,34,[charName(i),i?'南村':'海城',i?'社区':'学校'][j],
        ((k&&j===2?u:v)===i+1)?j===2&&k?warm:mint:paper))))+
      b(41,y-18,293,36,'none',6,deep,1.8)+vdrag(35,y,39)+
      tap(1,1-k,arrow([222,y],[244,k?69+(u-1)*39:y],k?rasp:teal));
    return [g,(k?'错误摘录把不同地区的场所接在一起。':'沿同一行读取。')+(v===2?'南村对应社区。':'海城对应学校。'),
      '查开展地区要看调查地区列。年份相同不代表记录可以串行，南村的场所是社区。'];
  });
  drawLab('biology.emotion-and-event','掉棒发生了什么，当事人怎样说','拖动接力棒看两格记录，再点对话气泡听人物自己的表述。换同桌情景分开看原话和复述。',[R('回放',0,100,55,'%'),C('场景',['接力赛','同桌对话']),C('资料',['事件','感受或需要'],1)],(v,k,q)=>{
    const x=66+v*.87,y=70+v*.5;
    const g=halves(sky,ice)+b(20,113,154,22,grass)+person(57,115,teal,1.3)+person(142,115,blue,1.36)+
      (k?xdrag(x,45,.87,b(x-25,33,50,24,paper)):vdrag(93,y,.5,l(75,y-6,110,y+5,ochre,7)))+
      tap(2,1-q,tile(192,35,141,69,(k?['同桌正在说话','想先把话说完']:['接力赛时掉棒','我很懊恼'])[q],q?sun:paper))+
      badge(263,121,q?k?'需要':'感受':'事件',deep,74);
    return [g,k?(q?'对方希望把话说完，可复述“你想先把事情讲完，我听着”。':'说话是可记录的事件。'):
      (q?'“很懊恼”是小宁自己表达的感受。':'接力赛掉棒是事件，不能替当事人猜感受。'),
      '事件、感受和需要分开记录。复述时贴近对方原意，不替他说结论。'];
  });
  drawLab('biology.health-dimensions','只问跑步成绩，还能知道什么','点跑道、讨论小组，在问卷上添加或撤回合作分工的问题。仅分析教学问卷的范围。',[C('视角',['跑步成绩','合作分工']),C('问题数',['只有一问','补充一问'])],(v,k)=>{
    const g=halves(sky,mint)+r(2,j=>l(19,83+16*j,175,83+16*j,paper,4))+person(85,94,blue,1.16)+
      r(3,j=>person(215+47*j,95,j===1?teal:blue,1.13))+b(198,49,127,51,k?'#ffffff01':'#f5faf9bd')+
      target(0,v,0,[85,75],22)+target(0,v,1,[262,74],23)+
      badge(95,120,'运动表现')+tap(1,1-k,badge(263,120,k?'能否商量分工':'问卷没有提及',k?deep:clay,128));
    return [g,v?(k?'合作时能否商量分工，提供集体适应方面的信息。':'跑步成绩无法直接回答同伴合作情况。'):'跑步成绩只涉及某项运动表现。',
      '运动与适应属于不同维度。要了解新集体中的适应，可补充小组合作时能否商量分工，不对个人作综合判断。'];
  });
  const service=(x,y,s=1)=>at(x,y,b(-30,-15,60,40,paper,2,deep,1.3)+p('M-36-15L0-34L36-15Z',teal,deep,1)+
    r(3,i=>b(-24+i*19,-9,11,11,pool))+b(-7,8,14,17,blue),s);
  drawLab('biology.jishao-eight-upper-impact-levels','影响落到个人、家庭还是社区','沿范围线拖动定位框。点资料切换“成员相处”和“公共服务”，找出它能直接支持的层面。',[R('层面',1,3,2,'层'),C('资料',['成员相处','公共服务'])],(v,k)=>{
    const x=70+(v-1)*110;
    const g=schoolYard()+person(70,110,jade,1.18)+cottage(180,88,.83)+r(2,i=>person(163+i*34,119,blue,.81))+
      service(290,90)+b(x-45,51,90,77,'#ffffff18',5,deep,2)+xdrag(x,54,110)+
      tap(1,1-k,badge(180,32,k?'社区公共服务负担变化':'家庭成员之间的相处',deep,226));
    return [g,'当前框住'+['个人','家庭','社会服务'][v-1]+'。'+(v===2+k?'可以直接对应这条材料。':'这条材料直接谈的是'+(k?'社区公共服务。':'家庭成员的相处。')),
      '家庭成员之间的相处对应家庭。社会层面的影响可查社区公共服务负担的变化。'];
  });
  drawLab('biology.public-health-disruption-and-service-evidence','社区年鉴里的三组变化','点学校、交通与科研记录。切换原表和待补资料，检查地区、时间和指标能否比较。',[C('对象',['学校','交通','科研']),C('记录',['已知','仍需补查'])],(v,k)=>{
    const g=schoolYard()+service(67,81,1.01)+b(139,60,82,39,blue,8)+r(3,i=>b(146+i*25,66,20,14,paper))+
      r(2,j=>d(156+j*48,100,9,ink,paper,1))+book(289,81,1.58)+
      r(3,j=>target(0,v,j,[68+j*111,77],26))+
      tap(1,1-k,badge(180,123,(k?['同地同周原课程表','同地同时段的基线','项目背景与范围']:['课后活动暂停十天','公交客运量下降','科研项目启动'])[v],deep,221));
    return [g,['暂停十天直接说明安排变化。要查线下转线上，再核对原课程表和同周记录。','客运量下降是交通出行记录，不能与一周停课天数直接比较。','项目启动说明新增科研活动，不能单凭同季度就确定原因。'][v],
      '对齐地区和时段，分别找基线和其他可能变化。三类记录应分项描述。'];
  });
  drawLab('biology.suke-r356-habit-record-and-opinion','给周二下午贴上活动标签','点周历查看活动记录。切换只留评价的版本，看看还能不能找到项目和日期。',[R('星期',1,7,2,'日'),C('周记',['事件和评价','仅评价'])],(v,k)=>{
    const g=chartBG()+r(7,i=>tap(0,i+1,tile(24+i*45,26,42,31,'一二三四五六日'[i],i===1&&!k?gold:paper)))+
      xdrag(45+(v-1)*45,68,45)+
      (!k&&v===2?stroked('M44 88C49 139 94 137 95 88',teal,3.5)+txt(176,110,'下午 · 跳绳',112):txt(122,110,'项目记录缺失',144))+
      tap(1,1-k,badge(281,105,'评价 · 很好',deep,104));
    return [g,(!k&&v===2?'周二下午参加跳绳活动，这是实际安排。':'没有这一天的项目记录，不代表没有活动。')+'“很好”是评价。',
      '实际安排要写可复查的日期和项目。本周只写“很好”还需要补活动日期和项目。'];
  });
  drawLab('biology.antibiotic-scope-and-responsible-use','同样的咳嗽，能填进同一张病因卡吗','点两份模拟病例查看材料。先看表面表现，再翻开报告。只核对课堂海报的证据范围，不提供用药方案。',[C('病例',['甲','乙']),C('材料',['只看表现','查报告'])],(v,k)=>{
    const g=halves(snow,ice)+r(2,j=>{
      const x=96+j*166;
      return tap(0,j,person(x-25,99,j?blue:jade,1.17)+b(x+9,42,49,55,paper,5,j===v?ochre:smoke,2)+
        r(3,i=>l(x+17,55+i*8,x+48,55+i*8,muted,1.4))+txt(x+33,87,charName(j),29)+
        d(x-25,68,23,'none',j===v?ochre:smoke,2))+
        tap(1,1-k,badge(x,121,k?(j?'未列病因':'报告 · 仅病毒'):'表现 · 咳嗽',deep,129));
    });
    return [g,!k?'两张卡都写咳嗽，单凭相同表现不能确定病因。':v?'乙没有病因资料，不能借用甲的结论。':'甲的模拟报告仅指向病毒，不能把抗菌药写成直接杀灭该病毒。',
      '按题卡保留病原类别、规范取得和专业指导。不能把个人剩药给表现相似的同学。'];
  });
  drawLab('biology.infection-prevention-links-classification','通风和免疫保护对应哪里','点课堂概念图中间或右端，再切换海报。仅标注教材的主要对应关系，不模拟传播概率。',[C('示例',['通风','物品清洁','预防接种']),C('海报',['作用环节','适用范围'])],(v,k)=>{
    const x=v===2?293:180;
    const g=chartBG()+r(3,j=>tap(0,j,tile(24+j*105,28,98,30,['通风','物品清洁','预防接种'][j],v===j?gold:paper)))+
      tap(1,1-k,k?badge(180,92,'先核对具体情境及专业指引',deep,260):
        l(73,101,293,101,smoke,2)+r(3,j=>tile(21+j*112,90,95,31,['来源','传播途径','易感人群'][j],j===(v===2?2:1)?mint:paper))+
        arrow([73+v*105,58],[x,89],teal))+
      (k?'':tap(0,2,b(244,90,95,31,'transparent'))+tap(0,0,b(131,90,97,31,'transparent')));
    return [g,k?'具体情境和适用范围需分别核对，不把一项措施说成适用于所有情形。':['教材将通风对应到传播途径。','清洁公共设施的图是擦拭物品，题图主要对应传播途径。','题中按专业安排的预防接种对应保护易感人群。'][v],
      '原题区分传播途径、易感人群。宣传稿还应核对具体适用范围，保留专业指引这一条件。'];
  });
  drawLab('biology.suke-r356-one-classroom-case','同一天请假，能推到同一种原因吗','点空座位，再打开请假原因栏。切换两份课堂故事，观察“可能”与空白分别能支持什么。',[C('故事',['一人缺席','两人请假']),C('查看',['出勤','原因'])],(v,k)=>{
    const g=chartBG()+r(4,i=>{
      const x=62+i*78;
      return tap(1,1-k,(i>v?person(x,95,blue,1.15):d(x,63,20,paper,muted,1.4)+txt(x,71,k?'？':'空',35,deep,20))+
        b(x-29,84,58,22,ochreLight)+l(x-22,106,x-22,117,oak,4)+l(x+22,106,x+22,117,oak,4));
    })+barLabel(180,k?(v?'原因均未写':'可能身体不适'):'当天出勤示意',150);
    return [g,v?'两人同天请假，材料未写缘由。无法确定原因相同。':'事实是该同学今天未到课。身体不适前有“可能”，不能从猜测改写成事实。',
      '先记录出勤情况。缺席日期相同没有给出相同原因的证据。图中座位只表示课堂故事。'];
  });
  drawLab('biology.suke-r356-place-versus-observation','模拟求助单，何处与何时','点地图标记和钟面分别核对地点与时间。切换两份资料，读原句是否还提供了现场情况。',[C('字段',['何处','何时','发生什么']),C('材料',['体育馆东门','操场看台'])],(v,k)=>{
    const g=shortMap(17,17,326,122)+b(34,36,107,58,ice)+txt(81,69,k?'看台':'体育馆',80)+pin(134,87,k?'下':'东')+
      d(221,61,22,paper,deep,1.6)+l(221,61,221,44,deep,2)+l(221,61,232,61,deep,2)+book(300,61,1.05)+
      r(3,j=>target(0,v,j,[[134,68],[221,61],[300,61]][j],20))+
      badge(180,119,(k?['操场看台下','午休时','未注明']:['学校体育馆东门','未注明','有同学摔倒'])[v],deep,188);
    return [g,k?'“午休时”放时间栏，“操场看台下”放地点栏。':'“学校体育馆东门”描述地点，“有同学摔倒”描述现场。'+(v===1?'材料没写具体时间。':''),
      '按原资料整理，地点与时间填反时分别换回。钟面只是时间栏图标，不提供时刻。'];
  });
  drawLab('biology.suke-r356-public-poster-and-statistic','“共同营造”能推出“全员参加”吗','拖动模拟核查进度。查看十二格示例名册，再检查它能否代替全校实际记录。',[R('示例已核对',0,12,5,'格'),C('材料',['倡议','示例名册'])],(v,k)=>{
    const g=halves(mint,ice)+service(97,94,1.45)+tap(1,1-k,badge(97,36,'共同营造无烟校园',k?blue:deep,153))+
      tap(1,1-k,r(12,i=>d(212+34*(i%4),42+25*Math.floor(i/4),9,i<v?teal:paper,deep,1)))+
      xdrag(202+v*10,121,10);
    return [g,(k?'已核 '+v+' 格示例记录。':'左侧句子表达行动倡议。')+(v===12?'十二格都核过也没有说明覆盖了全校。':'尚有 '+(12-v)+' 格未核对。'),
      '“每位同学都参加”需要全体学生范围和实际参与记录。示例核对进度不代表实际人数。'];
  });
  drawLab('biology.suke-r356-record-or-packing-date','同一张标签，两次拍照','点包装、登记簿和相机，再切换拍摄年份。哪一项记录随照片更新？',[C('栏目',['生产日期','登记日期','拍摄日期']),C('照片',['第一年','第二年'])],(v,k)=>{
    const g=chartBG()+b(34,33,68,61,sun,5,clay,1)+tile(34,51,68,26,'3 月 15 日',paper,ink,12)+
      book(179,62,1.52)+txt(180,66,'4 月 8 日',73,ink,12)+
      b(253,38,78,49,blue)+d(291,62,19,pool,deep,1)+txt(291,66,k?'二':'一',28)+
      r(3,i=>target(0,v,i,[67+112*i,62],30))+
      tap(1,1-k,badge(180,119,['生产 · 三月十五日','登记 · 四月八日',k?'照片 · 第二年':'照片 · 第一年'][v],deep,212));
    return [g,'拍摄时间属于第'+(k?'二':'一')+'年。更换照片不会改变原标签上的生产日期。',
      '生产日期是三月十五日，登记日期是四月八日。照片信息能直接更新的是资料拍摄时间记录。'];
  });
  return labs;
})();
