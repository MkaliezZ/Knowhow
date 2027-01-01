// Change only the parameters specified by an activity.
// Local diagrams separate observations and model outputs.
const science874Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('science874');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'science-874-'+id.slice(8),question,controls,check,(values,show)=>{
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

  const rel=(a,q)=>Math.abs(a-q)<1e-8?'＝':a<q?'＜':'＞';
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
  const speakScience=s=>s.replace(/≌/g,'全等于').replace(/∽/g,'相似于').replace(/△/g,'三角符号').replace(/∠/g,'角').replace(/⊥/g,'垂直于').replace(/∥/g,'平行于').replace(/∶/g,'比').replace(/([A-Z])(?=[A-Z])/g,'$1 ').replace(/(\d+)\/(\d+)/g,'$2分之$1').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1')
    .replace(/(\d+):(\d{2})(?!\d)/g,'$1时$2分').replace(/([＋+×÷−＝≈＞＜])/g,
      c=>({'＋':'加','+':'加','×':'乘','÷':'除以','−':'减','＝':'等于','≈':'约等于','＞':'大于','＜':'小于'})[c])
    .replace(/cm³/g,'立方厘米').replace(/dm³/g,'立方分米').replace(/m³/g,'立方米').replace(/cm²/g,'平方厘米').replace(/dm²/g,'平方分米').replace(/(\d)²/g,'$1的平方').replace(/km\/h/g,'千米每小时').replace(/m\/s/g,'米每秒')
    .replace(/℃/g,'摄氏度').replace(/km/g,'千米').replace(/cm/g,'厘米').replace(/m²/g,'平方米').replace(/°/g,'度');
  const withPlayback=(entry,first)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.science874'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
          const msg=new window.SpeechSynthesisUtterance(speakScience(entry.title+'。'+result.textContent));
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
  const sliderPoint=(P,pixels,i=0,vertical=false)=>drag(i,d(...P,10,gold,ink,1.35)+at(...P,p('M-7 0L-2-4V4Z M7 0L2-4V4Z',ink),.86,vertical?90:0)+d(...P,19,'transparent'),pixels,vertical);
  const bgTrack=(x,y,w,h=8,c=smoke)=>b(x,y-h/2,w,h,c,h/2);
  const bus=(x,y,c=teal,facing=1,scale=1)=>{
    const car=b(-21,-20,42,20,c,4,ink,1)+b(-18,-17,21,8,sky,1)+b(7,-17,10,9,sky,1)+
      b(17,-7,4,4,gold,1)+r(2,i=>d(-13+26*i,1,4,ink)+d(-13+26*i,1,1.8,smoke));
    return at(x,y,'<g transform="scale('+facing+' 1)">'+car+'</g>',scale);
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
  const clickAt=(i,v,x,y,r=16)=>tap(i,v,d(x,y,r,'transparent'));
  const target=(i,v,choice,P,size=13)=>tap(i,choice,d(...P,size,'none',v===choice?gold:paper,v===choice?3:1.6)+
    d(...P,size+1,'transparent',v===choice?ochre:jade,.8)+d(...P,Math.max(size,17),'transparent'));
  const caption=(P,x,y,s,col=ink,w=68)=>seg(P,[x,y],col,1.2)+mark(P,col,3.2)+pointTag(x,y,s,col,w);
  const focus=(x,y,h=35)=>d(x,y,h+2,paper,ink,1.5)+d(x,y,h,snow,smoke,1.8);
  const leafBlade=(x,y,s=1,a=0,c=leaf)=>at(x,y,p('M0 0Q-20-20 0-34Q20-20 0 0Z',c,jade,1.2)+
    stroked('M0 0V-27M0-9L-6-16M0-17L6-23',jade,1),s,a);
  const flower=(x,y,s=1,c=pink)=>at(x,y,r(5,i=>oval(...polar([0,0],7.6,i*72-90),6,6,c,rasp,.75))+d(0,0,5,gold,ochre,.9),s);
  const grassBlade=(x,y,s=.7)=>at(x,y,stroked('M0 0Q-2-12-10-16M0 0L1-20M0 0Q5-13 11-14',jade,2),s);
  const hillside=(x,y,n)=>r(n,j=>grassBlade(x+j*14,y-(j%2)*4,.46+j%3*.07));
  const butterfly=(x,y,s=1,c=orange)=>at(x,y,r(2,j=>at(0,0,
    p('M0-2Q-3-17-21-18Q-29-9-17 1Q-21 14-11 13Q-3 11 0 1Z',c,ink,1.6)+
    d(-15,-10,4,gold,ink,1.3)+d(-10,7,2,paper),1,j?180:0))+
    oval(0,0,2,12,night)+stroked('M0-10L-6-16M0-10L6-16',night,1.3),s);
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
  const lensLine=(A,B)=>dashed(A,B,ink,1);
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
  const degree=v=>v/rad;
  const xdrag=(x,y,size,body='',i=0)=>(body?drag(i,body,size):'')+sliderPoint([x,y],size,i);
  const vdrag=(x,y,size,body='',i=0)=>(body?drag(i,body,size,true):'')+sliderPoint([x,y],size,i,true);
  const spot=(P,s=1)=>at(...P,d(0,0,8,gold,jade,1.2)+d(0,0,15,'none',ink,1.2)+l(-20,0,20,0,ink,1.1)+l(0,-20,0,20,ink,1.1),s);
  const ball=(x,y,h,c=orange)=>d(x,y,h,c,ink,1.2)+d(x-.35*h,y-.42*h,h*.25,'#ffffffb5');
  const specks=(n,x,y,w,h,c='#ffffffa8')=>r(n,j=>d(x+(j*17.8%w),y+(j*j*8.37%h),.8+(j%3)*.3,c));
  const darkSky=()=>b(16,16,328,124,night,8)+specks(47,19,21,318,114);
  const world=(x,y,s=1)=>at(x,y,d(0,0,15,'#479ec5',paper,1)+
    p('M-12-6L-8-11L-2-10L2-7L-2-4L-7-2L-9 5L-13 1ZM5-12L10-8L14-2L9 1L8 9L4 12L2 5L-2 3L0-1L5-4Z',lime)+
    p('M-9-12A15 15 0 1 1-8 12Q12 3-9-12Z','#072a4728'),s);
  const moon=(x,y,h=16)=>at(x,y,d(0,0,17,chalk,rock,.9)+
    r(7,i=>d(...polar([0,0],i%2?11:6,i*47),1.4+i%3,smoke,rock,.6))+
    p('M-8-15A17 17 0 0 1-8 15Q17 4-8-15Z','#78695e49'),h/17);
  const sunDisk=(x,y,h=18)=>at(x,y,bulb(0,0,17,saffron)+
    r(9,j=>d(...polar([0,0],3+j*1.18,j*51),1.2+j%2,gold)),h/17);
  const spacecraft=(x,y,s=1,a=0)=>at(x,y,b(-34,-7,68,14,blue,1,paper,1)+r(10,j=>l(-30+j*6.6,-7,-30+j*6.6,7,glass,.8))+
    b(-8,-10,16,20,ochreLight,3,ink,1)+p('M-10 12Q0 20 10 12Z',paper,ink,1)+l(0,13,0,19,paper,2),s,a);
  const plane=(x,y,s=1,dir=1)=>at(x,y,'<g transform="scale('+dir+' 1)">'+
    p('M-33 2L-39-15H-31L-21-5H23Q39-5 41 3Q27 8-13 6Z',paper,deep,1.5)+
    p('M-7 2L-20 21H-7L12 2Z M19-5L25 0H34L28-4Z',teal,deep,1.1)+
    r(6,i=>d(-16+i*5,-.8,1.3,blue))+'</g>',s);
  const flight=(x,y,s=1)=>at(x,y,p('M0-29Q-14-18-9 17H9Q14-18 0-29Z',paper,deep,1.2)+
    p('M-9 2L-17 19L-8 16ZM9 2L17 19L8 16ZM-8-16L0-29L8-16Z',coral,deep,1.1)+d(0,-8,5,blue,ink,1)+
    p('M-6 18L-3 29L0 23L4 33L6 18Z',gold),s);
  drawLab('science.astronomical-models-and-changing-evidence','轨道的中心在哪里','拖动亮点沿轨道走，切换历史模型。轨道位置只表示沿曲线的位置，不代表天数和真实速度。',[R('轨道位置',0,358,40,'°',2),C('模型',['地心','日心圆轨道','椭圆轨道','木星观测'])],(v,k)=>{
    const a=k===2?86:53,h=k===2?45:53,f=Math.sqrt(a*a-h*h),O=[172,78],S=[172-f,78];
    const path=t=>[O[0]+a*cos(t),O[1]-h*sin(t)],P=path(v);
    const g=darkSky()+(k===3?
      d(174,79,29,ochreLight,oak,1)+stroked('M151 64Q171 70 198 64M146 73Q176 80 202 73M147 86Q175 90 201 86M153 96Q175 100 196 96',clay,3)+
      r(4,i=>{const z=v*(i+1)+25*i,x=174+(54+i*28)*cos(z),y=79+(15+i*8)*sin(z);
        return oval(174,79,54+i*28,15+i*8,'none','#ffffff55',1)+d(x,y,5,[paper,lime,pink,gold][i],ink,1)})+
      barLabel(73,'四个光点',94,deep,35)+barLabel(267,'木星周围',91,deep,123):
      oval(...O,a,h,'none',glass,1.6)+seg(S,P,smoke,1.5,'3 3')+(k?sunDisk(...S,11):world(...S,1.0))+
      (k===2?mark(O,paper,2.5):'')+barLabel(53,['地球','太阳','太阳'][k],63,ink,35)+
      barLabel(301,k===2?'椭圆':'圆形',65,ink,122)+
      waypoints(rangeN(180).map(i=>path(i*2)),rangeN(180).map(i=>i*2),d(...P,12,paper)+(k?world(...P,.75):sunDisk(...P,8))+d(...P,18,'transparent')));
    return [g,['地心简图中地球位于中心，图中移动的是太阳。这里只比较中心设定与圆形假设，省去复杂的轮系。','日心简图中换成地球绕太阳走。中心设定变了，这幅历史简图仍使用圆形轨道。','太阳位于椭圆的一个焦点，白点是椭圆中心。移动地球，观察它与太阳的距离改变。椭圆的扁程度已夸大。','演示木星附近四个光点换位的解释模型。时间顺序和轨道均为示意，不能代替连续观测记录。'][k],
      '托勒密和哥白尼分别以地球、太阳为模型中心，都采用圆形假设。开普勒依据精确观测改进轨道描述。木星卫星反驳了“所有天体直接绕地球”，并不足以一次定下完整模型。'];
  });
  drawLab('science.chinese-astronomy-discovery-and-instrument','转动观测方向，找重复脉冲','点左侧亮点换方向，拖动右图读数线，比较同一方向两夜和邻近方向的记录。时间和波形为课堂模拟，刻度为秒。',[R('记录时刻',0,12,5,' 秒'),C('记录',['首夜目标','邻近方向','次夜目标','孤立峰'])],(v,k)=>{
    const t=k===1?48:124,interval=k===1?[]:k===3?[5]:[2,5,8,11],X=j=>172+j*12.65;
    const g=darkSky()+barLabel(80,'射电望远镜',103)+
      p('M24 95Q78 176 139 95Z',glass)+r(6,j=>stroked('M'+(24+j*9)+' 95Q77 174 '+(139-j*9)+' 95','#56839c',1))+
      l(24,95,139,95,teal,1.4)+r(3,i=>arrow([t+12*(i-1),45],[80+12*(i-1),88],gold,'3 4'))+
      tap(1,k===1?0:1,d(t,48,8,gold,paper,1)+d(t,48,17,'transparent'))+
      b(156,26,180,100,paper,7)+r(5,i=>l(X(i*3),40,X(i*3),104,smoke,1)+txt(X(i*3),119,i*3,25,ink,12))+
      r(4,j=>l(169,45+j*18,327,45+j*18,fog,1))+
      wire(rangeN(121).map(i=>[X(i*.1),93+sin(i*67+k*137)*2-(interval.includes(i/10)?48:0)]),deep,1.8)+
      l(X(v),36,X(v),100,orange,1.7)+sliderPoint([X(v),94],12.65);
    return [g,'第 '+v+' 秒，'+(interval.includes(v)?'有明显峰值。':'当前没有明显峰值。')+
      ['第 2、5、8、11 秒各有一峰，相隔 3 秒。','邻近方向没有同样的重复信号。点左侧亮点返回目标方向。','再看同一方向，间隔仍为 3 秒。','只看到一个峰，无法核对是否重复。'][k],
      'FAST 接收无线电波。记下观测方向、时间，比较邻近方向与次夜结果，重复脉冲可支持候选解释。还需核对干扰和独立观测。'];
  });
  const yacht=(x,y,s=1,a=0)=>at(x,y,stroked('M-15-6H15L11 0H-10Z',deep,1.1,orange)+l(0,-6,0,-35,ink,1.8)+
    p('M-2-32L-14-9H-2ZM2-27L12-10H2Z',paper,deep,1)+p('M0-34L11-31L0-27Z',coral),s,a);
  drawLab('science.earth-shape-evidence-and-model','驶近的帆船，哪里先露出来','拖动船底圆点比较两种海面。相同船高和观察高度下，右侧小窗只显示视线越过海面的部分。曲率夸大。',[R('航程位置',8,40,38,'°'),C('海面',['球面','平面'])],(v,k)=>{
    const O=[34,380],a=326,h=15,eye=[34,39],tangent=degree(Math.acos(a/(a+h)));
    const path=t=>k?[34+a*t*rad,54]:polar(O,a,t-90),A=path(v),B=k?[A[0],19]:polar(O,a+35,v-90);
    const cutoff=k||v<=tangent?0:a*(1/cos(v-tangent)-1);
    const outline=rangeN(46).map(j=>path(j-4)),hidden=cutoff>=35;
    const g=b(17,17,326,122,sky,8)+l(34,54,...eye,ink,2)+
      (k?b(17,54,251,85,water,0):polygon([[17,54],...outline.slice(2),[250,139],[17,139]],water,'none',0))+
      r(3,j=>swell(36+j*8,83+j*20,4))+
      at(...eye,oval(0,0,11,6,paper,ink,1)+d(4,0,4,jade))+
      yacht(...A,1,k?0:v)+seg(eye,A,cutoff>0?coral:jade,1.7,'4 3')+seg(eye,B,hidden?coral:jade,1.7)+
      (!k&&v>tangent?seg(eye,polar(O,a+cutoff,v-90),ochre,1.8)+mark(path(tangent),ochre,3):'')+
      waypoints(rangeN(33,8).map(path),rangeN(33,8),gripAt(A))+
      b(272,21,66,112,chalk,7)+txt(305,41,'目视',54,ink,13)+b(276,51,58,73,sky,3)+yacht(305,104,1.33)+
      b(276,104-1.33*Math.min(35,cutoff),58,20+1.33*Math.min(35,cutoff),water,0)+
      pointTag(96,126,k?'平面 · 同高度':'球面 · 同高度',deep,114);
    return [g,k?'在平面模型中，视线未被海面挡住，远近都能看到整个船身。这里只研究遮挡，忽略视力和大气条件。':
      (hidden?'桅杆顶也被遮挡。':cutoff>6?'高处的帆已露出，船体仍被海面挡住。':cutoff>0?'船体逐渐露出，船底仍被遮挡。':'从船底到帆顶的视线都能越过海面。')+'向左拖船模拟驶近，右窗按固定大小显示。',
      '同船、同观察高度时，球面会先挡低处，符合驶近的船先见上部的记录。环球航行和太空照片也支持地球近似球形。'];
  });
  drawLab('science.measure-earth-shape-by-shadows-and-orbits','两地的角差怎样换成地球周长','拖动 B 点，换一次角差读数。假设两点近同经线、来光平行，两地间弧长 800 千米。只考察测量误差对估算的影响。',[R('两地角差',5,10,7.2,'°',.1)],v=>{
    const A=[81,58],O=[81,598],radial=t=>polar(O,540,t-90),B=radial(v),tip=polar(O,569,v-90);
    const n=360/v,c=Math.round(800*n);
    const g=b(17,17,195,122,sky,7)+polygon([...rangeN(21,-5).map(radial),[211,138],[34,138]],water,'none',0)+
      wire(rangeN(31).map(i=>radial(i*v/30)),ochre,3)+
      seg([81,19],[81,91],ink,1)+seg(tip,polar(O,500,v-90),ink,1.2)+
      r(3,i=>arrow([51+71*i,23],[51+71*i,50],orange))+l(B[0],23,...B,orange,2)+
      mark(A,ink,4)+txt(A[0]-10,103,'A',29,deep,14)+txt(B[0]+7,103,'B',24,deep,14)+
      waypoints(rangeN(51).map(i=>radial(5+i/10)),rangeN(51).map(i=>5+i/10),gripAt(B))+
      barLabel(115,'弧长 800 千米',143,deep,123)+
      b(219,17,124,122,ice,7)+txt(281,39,'角差 '+v+'°',111,jade,14)+txt(281,68,'360° ÷ '+v+'°',111,ink,13)+
      txt(281,94,'约 '+fmt(n)+' 段',107,deep,14)+txt(281,124,'≈ '+c+' 千米',114,ochre,14);
    return [g,'在球形和远处平行来光的近似下，这段圆心角约为 '+v+'°。周长约为 800 × 360 ÷ '+v+' ≈ '+c+' 千米。保持弧长读数不变，角差读大，估计周长变小。',
      '原题 7.2° 是一周的 1/50，800 × 50＝40 000 千米，与现代赤道周长量级相符。点位、读角都会影响估计。月食的弧形地影主要支持形状判断。'];
  });
  const balloon=(x,y,s=1)=>at(x,y,p('M-7 12C-42-32 42-32 7 12Z',gold,clay,1.2)+
    p('M-3 12C-21-31 21-31 3 12Z',orange)+l(-7,12,-5,20,ink,1)+l(7,12,5,20,ink,1)+b(-6,20,12,7,oak,1),s);
  drawLab('science.aircraft-types-and-lift-principles','哪里有空气，哪里还能前进','点飞行器放大对应图解。对比空气、飞行环境和产生力的方式，图中的高度不按比例。',[C('飞行器',['飞机','热气球','火箭','卫星'])],v=>{
    const items=[plane(66,101,.76),balloon(43,58,.73),flight(122,64,1.15),spacecraft(77,35,.71,14)];
    const g=b(16,16,145,123,night,6)+p('M16 55Q79 61 161 83V139H16Z',water)+p('M16 80Q89 82 161 105V139H16Z',sky)+
      p('M16 115Q90 117 161 134V139H16Z',leaf)+items.map((a,j)=>tap(0,j,a)).join('')+target(0,v,v,[[66,101],[43,58],[122,64],[77,35]][v],17)+
      b(169,16,175,123,ice,6)+barLabel(256,['翼面和升力','空气的浮力','喷气与反冲','绕地飞行'][v],119)+
      [p('M189 83Q193 51 317 82Q228 87 189 83Z',blue,deep,1)+
        arrow([212,108],[212,86],teal)+arrow([292,108],[292,86],teal)+arrow([244,65],[244,45],jade)+
        txt(254,128,'压强差产生升力',145,ink,13),
        balloon(253,80,1.02)+arrow([214,101],[214,58],jade)+arrow([296,101],[296,58],jade)+txt(254,128,'需要周围空气',145,ink,13),
        flight(251,78,.99)+arrow([201,94],[201,53],jade)+arrow([301,63],[301,102],orange)+txt(254,128,'反冲向上 · 气体向下',151,ink,12),
        world(254,80,1.42)+oval(254,80,64,30,'none',blue,1.4)+spacecraft(309,63,.66,19)+txt(254,128,'太空中的航天器',145,ink,13)][v];
    return [g,['飞机在大气中飞行。翼面上下的压强差与升力有关。机翼形状还要考虑阻力，翅痣配重启发了减轻震颤的设计。','热气球也属于航空器。周围空气给它向上的浮力，升降要比较浮力和重力。','火箭向后喷出气体，受到反向推力，不必靠推周围空气前进，可在大气内外飞行。','人造卫星是航天器，进入轨道后在引力作用下绕地球运行。'][v],
      '飞机、热气球依靠大气飞行。航天器可在太空运行，火箭可以在大气层内外提供推力。注意区分飞行环境和力的来源。'];
  });
  drawLab('science.flight-diagram-air-forces-identify','飞机转向，哪支力箭头不转','拖动金点改变推力，下方切换飞行方向。图示相对空气瞬时水平运动，升力、重力各取 4 格，阻力 2 格。格数为演示值。',[R('发动机推力',0,4,3,' 格'),C('相对空气',['向右','向左'])],(v,k)=>{
    const dir=k?-1:1,x=180,len=23,P=[x+dir*(49+len*v),82],delta=dir*(v-2);
    const g=b(17,17,326,122,sky,7)+cloud(57,32,.7)+cloud(311,114,.66)+plane(x,82,1,dir)+
      arrow([x,70],[x,27],jade)+arrow([x,96],[x,134],ochre)+barLabel(216,'升力',52,jade,33)+barLabel(216,'重力',52,ochre,126)+
      arrow([x-dir*49,82],[x-dir*95,82],coral)+barLabel(x-dir*76,'阻力 2',62,coral,57)+
      (v?arrow([x+dir*49,82],P,deep):'')+barLabel(x+dir*99,v?'推力 '+v:'无推力',67,deep,57)+
      arrow([x-dir*132,121],[x-dir*80,121],deep)+txt(x-dir*104,112,'运动',51,ink,12)+
      sliderPoint(P,dir*len);
    return [g,(k?'向左飞，阻力向右。':'向右飞，阻力向左。')+(v?'驱动力顺着图示运动方向。':'无发动机推力时，重力、升力与阻力依然存在。')+
      (delta?'本图水平合力向'+(delta>0?'右':'左')+'，大小 '+Math.abs(delta)+' 格。':'本图水平合力为零。'),
      '瞬时水平运动时，阻力与相对空气的运动反向，重力仍向下，本图升力向上。无推力不能推断无受力，实际斜向滑翔时升力和阻力方向随气流改变。'];
  });
  const crater=(x,y,h,a=0)=>at(x,y,oval(0,0,23,15,'#c0a988',clay,1.3)+oval(0,0,20,12,warm,rock,2)+
    p('M-16 4Q-15-14 17-3Q-17-7-10 8Z',clay),h/23,a);
  drawLab('science.moon-crater-model-limits','从撞击前到坑口隆起','拖动小球或进程条看模型剖面。分别改变落差和粉面类型。尺寸是演示假设，不能用来预报真实撞击。',[R('过程',0,100,86,'%'),C('落差',['较低','较高'],1),C('条件',['同种粉面','改用另一粉面'])],(v,k,z)=>{
    const A=[104,k?32:56],B=[104,80],w=(26+10*k)*(z?1.25:1),u=Math.max(0,Math.min((v-55)/34,1)),depth=21*u,
      P=[104,v<55?A[1]+(B[1]-A[1])*(v/55)**2:B[1]+depth],base=91,width=w*u;
    const a=width,g=b(17,17,174,122,ice,7)+b(20,95,168,42,z?smoke:sand,3)+
      p('M20 91H'+(104-a-12)+'q6 '+(-15*u)+' 12 0q'+a+' '+(depth*2)+' '+(a*2)+' 0q6 '+(-15*u)+' 12 0H188V133H20Z',z?smoke:sand,clay,1.3)+
      l(24,base,183,base,oak,1,'4 4')+l(33,A[1],33,80,deep,1.6)+l(29,A[1],38,A[1],deep)+l(29,80,38,80,deep)+
      (v>55&&v<91?r(8,i=>{const j=i%4;return d(104+(i<4?-1:1)*(11+(7+j*3)*u*3),83-(26+j*3)*sin(u*180),2,clay)}):'')+
      waypoints([A,B,[104,101]],[0,55,89],ball(...P,10,orange)+d(...P,18,'transparent'))+
      b(198,17,145,122,night,7)+moon(269,80,37)+crater(276,84,16,-18)+barLabel(270,'月面示意',93)+
      barLabel(270,'只比较形态',111,deep,124);
    return [g,(v<55?'球还没有接触表面。':v===55?'小球接触原表面，虚线标出起初的高度。':'凹地中央降低，边缘堆起。')+
      (z?'材料变了，不能把两个结果的差别全归给落差。':'在球和材料相同时，才适合比较不同落差。')+'演示进程不表示真实时间。',
      '撞击可以形成类似凹坑的地貌。月球是绕地球的天然卫星，实际月面成因还需独立证据。比较照片宽度要有同平面标尺，缺失的条件不能倒填。'];
  });
  drawLab('science.space-observation-surface-orbit-method','把地表近照定位到轨道图','拖动左图的取景窗，让它对准长沟三处位置。核对标尺和右侧近景对应的位置。',[R('取景位置',0,100,50,'%'),C('图件',['同址有标尺','同址无标尺','近图异址'])],(v,k)=>{
    const A=[39,98],B=[105,65],D=[172,53],path=u=>u<=50?mix(A,B,u/50):mix(B,D,(u-50)/50),P=path(v),j=v<33?0:v<67?1:2;
    const g=b(17,17,179,122,'#daaa78',6)+p('M23 41L72 32L123 50L116 100L63 113L31 83Z',sand)+
      wire([A,B,D],clay,20)+wire([A,B,D],ochreLight,10)+wire([A,B,D],oak,2,'4 3')+barLabel(79,'轨道图',83)+
      (k===1?barLabel(111,'无比例尺',92,ink,124):l(33,122,75,122,night,3)+r(2,i=>l(33+42*i,118,33+42*i,126,night,2))+txt(124,127,'10 千米',75,ink,13))+
      waypoints([A,B,D],[0,50,100],b(P[0]-12,P[1]-11,24,22,'#ffffff44',3,paper,2)+spot(P,.8)+d(...P,19,'transparent'))+
      b(203,17,139,122,clay,6)+b(209,21,127,115,k===2?rock:[ochreLight,sand,warm][j],4)+
      r(8,i=>stroked('M211 '+(45+i*9)+'q28 '+((i%2?1:-1)*(k===2?5:j*5+6))+' 49 0t73 0',oak,i%3===0?2:.9))+
      barLabel(273,k===2?'别处的岩石':'同址近景',108)+barLabel(273,k===2?'位置未对应':['左段','中段','右段'][j],99,deep,123);
    return [g,(k===2?'近照来自另一地点，无法补上取景框内的纹理。':'轨道图可追踪长沟整体走向，定位后的近景显示局部纹理。')+
      (k===1?'缺少标尺，不能从画面给出真实宽度。':'左下标尺代表 10 千米。右图独立放大，不能共用左图的标尺。'),
      '大范围轨道图适合看长沟走向，地面近照要先核对位置。天问一号的环绕、着陆和巡视提供不同视角。实际测距还要有仪器与结果记录。'];
  });
  drawLab('science.sun-and-moon-features','大小不同，看起来能一样大吗','把大光源向远处拖，观察两条视线张开的角度。图中直径比设为 3∶1，用于演示视角，和日月真实比例不同。',[R('大光源距离',2,5,3,' 倍',.1),C('观察',['视角模型','发光与反射','月面近看'])],(v,k)=>{
    const eye=[36,77],a=45*v,S=[36+a,77],m=9,angle=degree(Math.asin(27/a));
    const g=darkSky()+(k===0?
      sunDisk(...S,27)+moon(81,77,m)+r(2,j=>seg(eye,polar(eye,Math.sqrt(a*a-729),j?angle:-angle),gold,1.5)+seg(eye,polar(eye,45,j?degree(Math.asin(.2)):-degree(Math.asin(.2))),paper,1.8))+
      d(...eye,5,paper)+barLabel(105,'距离 '+v+' 倍',107)+barLabel(140,v===3?'两视角相等':v>3?'大光源看起来较小':'大光源看起来较大',156,ink,124)+
      sliderPoint(S,45):
      k===1?sunDisk(64,78,28)+moon(286,68,20)+world(168,105,1.36)+arrow([101,64],[257,62],gold)+arrow([263,78],[197,103],paper)+
        barLabel(71,'恒星发光',93)+barLabel(280,'反射太阳光',103)+barLabel(156,'地球',63):
        moon(122,78,54)+crater(137,60,22,-12)+crater(113,108,13,15)+
        seg([137,60],[243,48],paper,1.4)+barLabel(243,'环形山',79,ink,48)+
        barLabel(263,'月海和月陆',115,deep,90)+barLabel(263,'还有山脉',103,deep,120));
    return [g,k===0?'本图以圆盘本体比较，忽略装饰光芒。直径比为 3∶1，距离比为 '+v+'∶1。'+(v===3?'两者比值相同，视直径相同。':'越远，相同直径所张的视角越小。'):
      k===1?'太阳是发光发热的恒星，月球是绕地球的卫星。可见月光主要是反射的太阳光。箭头只说明能量来源。':'月球表面有环形山、山脉、月海和月陆。月海是颜色较暗的平原区域。',
      '太阳实际大得多，也远得多，因此和月球看起来差不多大。仅凭亮度无法断定一颗天体会自行发光。'];
  });
  const bronze=(x,y,s=1)=>at(x,y,
    p('M-23 21Q-46-7-26-24H26Q44-1 23 21V27H-23Z','#a5ba82',oak,1.6)+oval(0,-23,27,7,leaf,oak,1.2)+
    d(0,-30,5,gold,clay,1.2)+oval(0,0,12,14,'#739269',jade,1.2)+d(0,-3,6,lime)+
    r(2,i=>at(i?28:-28,-5,p('M-8 1L-10-8L-3-6L4-9L9-1L6 7H-6Z',leaf,oak,1.2)+d(-3,-2,2,ink)+d(3,-2,2,ink))),s);
  drawLab('science.distinguish-a-rebuilt-historical-instrument-from-its-original','两个复原模型，一种外部动作','拖动时间线，观察同一水平振动条件下两件复原模型。只演示题给动作，不填补没有记录的内部结构。',[R('演示进度',0,100,78,'%')],v=>{
    const offset=v>12&&v<56?sin((v-12)*18)*5:0,t=Math.max(0,Math.min((v-43)/37,1));
    const g=halves(ice,mint)+r(2,i=>{
      const x=96+i*166+offset;
      return barLabel(96+i*166,'模型 '+charName(i),81)+bronze(x,79,1.09)+
        b(x-60,116,120,8,rock,3)+lineBase(x,132)+ball(x+31+9*t,83+23*t*t,5)+
        p('M'+(x+28)+' 108q12 17 24 0Z',leaf,jade,1.2)+
        tap(0,100,pointTag(x,82,'？',deep,22));
    });
    return [g,v<12?'先看两件复原模型。问号表示内部不同，具体结构没有画出。':v<=43?'按题设，两件复原模型接受同一条件的水平振动。':t<1?'两件模型均出现吐丸动作，进度只表示事件先后。':'两件模型的外部动作相同，不能由此唯一确定古代原物内部构造。',
      '现代复原模型在这次指定振动条件下吐丸。古籍记载和现代试验分别指向不同对象，试验也未检验预报能力。'];
  });
  const lineBase=(x,y)=>arrow([x-24,y],[x+24,y],deep)+arrow([x+24,y],[x-24,y],deep);
  const spring=(A,z,y)=>wire([[A,y],...rangeN(12).map(i=>[A+(i+1)*(z-A)/13,y+(i%2?8:-8)]),[z,y]],deep,2.2);
  drawLab('science.distinguish-forces-by-contact-and-deformation','接触一断，哪支力消失','拖杯子竖直离桌，或将向左滑动的木块移出弹性挡片。箭头表示方向，省略手的作用和部分力，长度不表示大小。',[R('移动进度',0,100,32,'%'),C('情境',['杯子离桌','木块左滑','细线悬书'])],(v,k)=>{
    const x=188.56-v*1.18,y=(k===2?110:106)-v*.5,contact=v<=42;
    const g=b(17,17,326,122,ice,7)+b(24,106,310,15,ochreLight,4)+r(10,j=>l(28+j*30,114,42+j*30,114,clay,.7))+
      (k===0?
        vdrag(156,y-20,-.5,at(156,y,p('M18-30Q45-31 34-16L23-12',paper,deep,2)+p('M-24-39H24L18 0H-17Z',paper,deep,1.8)+
          oval(0,-39,24,5,water,deep,1)+l(-14,-30,-10,-10,glass,3)))+
        arrow([138,y-18],[138,y+26],ochre)+barLabel(71,'重力',58,clay,y+5)+
        (v===0?arrow([167,106],[167,60],jade)+barLabel(252,'桌面支持力',102,jade,74):
          barLabel(265,'桌面力消失',113,jade,72)):
        k===1?
        b(284,42,16,64,rock,3)+spring(283,Math.min(167,x+28),81)+b(Math.min(167,x+28),61,6,42,blue,2)+
        xdrag(x,85,-1.18,b(x-28,64,56,42,sand,4,clay,1.3))+
        arrow([x-9,105],[x+47,105],coral)+barLabel(x+42,'滑动摩擦力',105,coral,129)+
        (contact?arrow([x+25,64],[x-41,64],jade)+barLabel(x-10,'挡片推力',91,jade,39):barLabel(241,'已分离',72,jade,38)):
        vdrag(158,y-20,-.5,l(158,20,158,y-17,deep,1.7)+b(121,y-21,74,17,blue,2)+b(125,y-18,66,11,paper,2))+
        arrow([178,y-13],[178,y+28],ochre)+barLabel(240,'重力',57,clay,y+5)+barLabel(67,'细线',62,deep,35));
    return [g,k===0?v?'杯底与桌面分离后，桌面不再提供接触支持力，地球引力仍在。':'接触并挤压桌面时，桌面因微小的弹性形变对杯子施加向上的支持力。':
      k===1?(contact?'挡片形变，向左推木块。':'木块脱离挡片，挡片的推力消失。')+'木块仍相对桌面向左滑，滑动摩擦力水平向右。':
      (v?'悬起的书不接触桌面，仍受地球吸引，也受到细线拉力。':'书刚到桌面高度。向上移，观察离开后的重力方向。'),
      '重力来自地球吸引。弹力要有接触和弹性形变；滑动摩擦力阻碍相对滑动。三种力的来源不同。'];
  });
  drawLab('science.instrument-types-and-vibration-source','振动的是哪一部分','拖动一个振动周期，比较弦、管中空气和鼓面。只显示放大的慢动作，不发声。蓝点用于追踪振动，不是空气流向。',[R('振动相位',0,360,70,'°',5),C('声源',['吉他','竖笛','鼓'])],(v,k)=>{
    const u=sin(v),g=b(17,17,326,122,ice,8)+
      (k===0?stroked('M49 53Q60 27 111 49Q137 42 151 60L151 99Q137 118 111 110Q57 134 48 100Q35 81 49 53Z',clay,2,warm)+
        d(108,79,21,oak,ink,2)+b(149,65,156,28,oak,4)+r(11,i=>l(162+i*12,66,162+i*12,92,rock,1.3))+
        b(41,71,13,16,clay,1)+l(53,79,302,79,smoke,2,'4 3')+
        wire(rangeN(41).map(i=>[53+i*6.225,79-14*u*sin(i*4.5)]),orange,3.3)+ball(177.5,79-14*u,6,blue):
        k===1?b(34,53,290,50,glass,10,deep,1.5)+b(44,60,265,35,paper,6)+r(7,i=>d(113+29*i,52,5,deep))+
          r(3,j=>r(17,i=>{const x=60+i*14.5;return d(x+9*u*cos(i*180/16),67+j*10,2.8,j===1?blue:teal)}))+
          arrow([64,111],[97,111],blue)+arrow([97,111],[64,111],blue):
          b(69,73,215,42,orange,6,clay,1.6)+r(8,i=>wire([[74+i*25,76],[86+i*25,110],[99+i*25,76]],gold,2.2))+
          oval(177,73,108,21,sand,clay,2)+l(69,73,285,73,rock,1.5,'4 3')+
          stroked('M69 73Q177 '+(73-34*u)+' 285 73',deep,3)+ball(177,73-17*u,6,blue))+
      barLabel(179,['琴弦上下振动','管内空气往复振动','鼓面上下振动'][k],137,deep,32);
    return [g,['端点固定，中间的弦偏离静止位置再返回。二胡和古筝同样属于弦乐器。','蓝色点阵示意管内空气沿管长方向往复振动。小号也属于管乐器。这里只表示振动方式，不计算音高。','击打后鼓面来回振动，虚线表示静止时的剖面位置。'][k],
      '按主要振动部分区分弦乐器、管乐器和打击乐器。吉他靠弦，竖笛靠管内空气柱，鼓靠鼓面。'];
  });
  const magnet=(x,y,s=1)=>at(x,y,b(-8,-40,16,41,coral,2,ink,.9)+b(-8,-20,16,21,blue,2,ink,.9)+
    txt(0,-26,'S',15,paper,12)+txt(0,-5,'N',15,paper,12));
  drawLab('science.magnet-attracts-iron-nickel-and-applications','预测会吸起，观察也一样吗','把磁铁向下拖近四件样品，再隔纸观察。吸起的距离只用于模拟这组课堂现象，不是磁力测量值。',[R('靠近程度',0,100,93,'%'),C('隔层',['无','薄纸'])],(v,k)=>{
    const y=63+.4*v,ready=v>=(k?91:83),m=['铁钉','镍片','铝片','铜片'];
    const g=b(17,17,326,122,ice,7)+r(4,i=>{
      const x=60+i*80,z=ready&&i<2?y+4+k*3:114;
      return (k?b(x-26,y,52,3,paper,1,ochre,1):'')+magnet(x,y)+
        (i===0?at(x,z,p('M-15-6H-11V-2L15 0L-11 2V6H-15Z',grey,deep,1)):b(x-18,z-4,36,8,[rock,grey,smoke,orange][i],3,ink,1))+
        txt(x,133,m[i],62,ink,12);
    })+r(4,i=>drag(0,b(47+i*80,y-43,26,45,'transparent',0),.4,true))+vdrag(98,y-22,.4);
    return [g,(ready?'铁钉和镍片被吸住，铝片和铜片没有明显被吸住。':'在这一帧中样品还没有被吸起，继续拖近。')+
      (k?'同样薄纸下，比较铁底板和木底板，可检查棋子停住是否与铁有关。':'即使曾猜铝片会被吸住，也要把预测和观察分两栏记录。'),
      '普通磁铁能明显吸引铁、镍等，不能从金属这个名称一概判断。磁性门扣、冰箱贴等都利用了磁吸作用，薄纸不一定把它隔断。'];
  });
  drawLab('science.static-separate-by-magnet','磁选后还剩哪种颗粒','横拖磁铁扫过托盘。对照三种混合物，先看两种样品能否分别被吸住。每种画 6 件，图形不同代表类别不同。',[R('扫过位置',0,100,70,'%'),C('混合物',['铁砂和木屑','两种钢件','铁屑和铝片'])],(v,k)=>{
    const x=41+2.72*v,n=rangeN(6).filter(i=>55+46*i<=x+10).length,all=k===1;
    const g=b(18,18,324,119,sky,8)+b(25,84,309,38,sand,4,clay,1.6)+
      r(6,i=>r(2,j=>{const lifted=i<n&&(j===0||all),a=lifted?x-15+(i%3)*15:55+46*i+8*j,y=lifted?60+7*(Math.floor(i/3)+j*2):94+j*17;
        return k===1?j?b(a-5,y-2,10,4,'none',1,coral,1.6):oval(a,y,5,2,'none',deep,1.7):
          j?at(a,y,b(-6,-2,12,5,k===2?smoke:warm,1,clay,1),1,22):d(a,y,3.1,night);
      }))+vLabel(x,53)+l(42,69,42,78,ink,1.3)+l(315,69,315,78,ink,1.3)+
      txt(111,135,'吸起 '+(all?2*n:n)+' 件',99,deep,12)+txt(242,135,'余 '+(12-(all?2*n:n))+' 件',84,ink,12);
    return [g,(all?'两类钢件都被吸起，不能只靠磁铁把它们分成两堆。':'已吸起 '+n+' 件含铁材料，'+(k===0?'木屑':'铝片')+'还留在托盘中。')+
      '向左拖可回放先前位置，数量按已经扫过的区域统计。',
      '磁选要求各成分对磁铁的反应有可用的差异。未知深色颗粒要先核实，不能只按颜色判断。题设食盐、沙和铁屑中先移出铁屑。'];
  });
  const vLabel=(x,y)=>xdrag(x,y-18,2.72,b(x-22,y-31,44,35,blue,5,ink,1)+b(x-22,y-7,44,11,coral,2));
  const lamp=(x,y,on)=>at(x,y,(on?bulb(0,0,20,sun):'')+d(0,0,19,on?gold:paper,clay,2)+
    wire([[-5,15],[-5,-3],[0,4],[5,-3],[5,15]],clay,2)+b(-8,16,16,8,grey,1,ink,1));
  drawLab('science.switch-materials-and-safe-design','哪一段让回路断开了','点开关手柄，或切换触点材料。观察闭合和接通的区别。图中为简化的低压电路概念图。',[C('手柄',['抬起','合上'],1),C('触点',['金属','假设绝缘'])],(v,k)=>{
    const on=v&&!k,Q=v?[218,67]:[206,32],c=on?jade:grey;
    const g=wire([[57,75],[57,31],[114,31],[114,67],[135,67]],c,4)+wire([[218,67],[245,67],[245,31],[296,31],[296,47]],c,4)+wire([[296,90],[296,109],[57,109],[57,89]],c,4)+
      l(43,75,71,75,ink,3)+l(49,89,65,89,ink,4)+txt(33,76,'+',16,ink,12)+txt(33,97,'−',16,ink,12)+
      b(119,75,116,14,warm,3,clay,1.4)+lamp(296,67,on)+
      tap(0,1-v,seg([135,67],Q,blue,6)+d(...Q,9,k?warm:gold,ink,1.4)+d(135,67,6,gold,ink,1)+
        d(218,67,5,k?warm:gold,ink,1)+b(132,19,96,59,'transparent',1))+
      tap(0,1-v,at(169,v?66:50,b(-18,-12,36,15,teal,4,ink,1)+b(-10,-16,20,5,mint,2),1,v?0:-26))+
      tap(1,1-k,barLabel(173,k?'绝缘触点':'金属触点',102,deep,128))+
      barLabel(294,on?'灯亮':'灯灭',60,on?jade:clay,128);
    return [g,!v?'开关抬起，有一段空隙，电流不能绕回路持续通过。':k?'虽然手柄合上，假设的绝缘触点阻断导电路径，灯仍然不亮。':'手柄合上，金属触点使回路接通，小灯泡亮了。绝缘手柄不需要导电。',
      '接线柱、接触片等导电部分可用金属。手柄和外壳用绝缘材料。原题中的图钉、曲别针可导电，干木块起绝缘支撑作用。'];
  });
  drawLab('science.thermal-radiation-no-medium','抽去空气，接收端还会升温吗','拖动照射进度。交替选择空气和近真空，比较同一受照物。只演示吸收辐射造成的升温趋势，不给实测温度。',[R('照射进度',0,100,66,'%'),C('间隙',['空气','近真空']),C('光源',['照射','关闭'])],(v,k,z)=>{
    const u=z?0:v/100,g=b(17,17,326,122,night,7)+
      (k?'':r(36,i=>d(93+i%9*16,52+Math.floor(i/9)*17,2,glass)))+
      (z?d(57,74,24,rock):sunDisk(57,74,24))+
      b(222,45,31,67,muted,3,paper,1)+shade(u,b(222,45,31,67,orange,3))+
      (z?'':r(3,j=>wire(rangeN(50).map(i=>[94+i*2.5,58+j*18+sin(27*i-v*3.6)*4]),gold,2)))+
      b(276,35,12,80,chalk,6)+d(282,113,12,paper)+b(279,96-u*55,6,18+u*55,coral,3)+d(282,113,8,coral)+
      r(6,j=>l(289,96-j*11,298,96-j*11,paper,1.2))+barLabel(148,k?'没有空气':'空气分子',102)+barLabel(135,'只看辐射贡献',126,deep,122);
    return [g,z?'关闭光源，图中不再计入来自该光源的辐射升温。':'受照物吸收能量，温标示意上升。'+(k?'即使空气极少，辐射也能跨越间隙。':'白点表示空气，切换到近真空试试。')+'这里忽略散热，不能据图比较真实升温速率。',
      '热辐射可以在真空中传递。对流需要流体运动，传导需物质传递能量。太阳的能量主要通过辐射穿过近真空的太空到达地球。'];
  });
  const atom=(P,s,c=sky,h=12,col=ink)=>d(...P,h,c,col,1.15)+txt(P[0],P[1]+h*.34,s,2*h-1,col,Math.min(h*1.15,14));
  const waterUnit=(x,y,h=1)=>at(x,y,d(0,0,9,orange,ink,.8)+r(2,j=>d(j?9:-9,-7,5,paper,ink,.9)),h);
  const oxygen=(x,y,h=1)=>at(x,y,d(-8,0,9,orange,ink,.9)+d(8,0,9,orange,ink,.9),h);
  const charge=(x,y,c=night)=>d(x,y,5.5,c,paper,.7)+l(x-2.3,y,x+2.3,y,paper,1.4);
  drawLab('science.track-valence-electrons-during-bonding','电子去了哪里，电荷总数变了吗','沿虚线拖动金点。转移图只画参与变化的一个电子，共享图用两个氢原子说明共用电子对。位置仅为示意。',[R('示意进度',0,100,66,'%'),C('结合方式',['电子转移','电子共享'])],(v,k)=>{
    const t=v/100,a=k?117:83,z=360-a,done=v===100;
    const P=k?[a+29+(34*t),81-8*t]:[a+36+(z-a-72)*t,81],L=k?76:41;
    const g=b(17,17,326,122,ice,7)+
      r(2,j=>{const x=j?z:a;return d(x,81,L,k?'#60a7ab33':j?mint:sky,j?jade:blue,1.2)+
        atom([x,81],k?'H':j?'Cl':'Na',paper,15)+
        barLabel(x,k?'氢原子':done?j?'氯离子 −1':'钠离子 +1':j?'氯侧':'钠侧',90,deep,32)})+
      (k?d(180,81,23,'#ffdc9a4a',ochre,1.2)+charge(360-P[0],162-P[1],jade):
        arrow([122,81],[238,81],deep,'4 3'))+
      drag(0,d(...P,8,gold,ink,1)+charge(...P)+d(...P,18,'transparent'),k?.34:1.22)+
      barLabel(180,k?done?'共用一对电子':'两侧各出一个':done?'合计 0':'电子数不变',125,deep,127);
    return [g,k?done?'一对电子画在两核之间，表示共用。没有把电子对完全划给其中一方。':'两个氢原子各有一个电子。滑到末端，看共用电子对出现在哪里。':
      done?'钠失去一个电子形成 Na⁺，氯得到同一个电子形成 Cl⁻。两者电荷相抵，整体仍为中性。':'追踪的是同一个电子，两个原子核都保留。拉到末端再读转移后的电荷。',
      '电子转移时失去负电荷的一方带正电，得到它的一方带负电。共享示意用核间的一对电子表示共用。滑块仅标注图解步骤。'];
  });
  drawLab('science.direct-constituents-atom-molecule-or-ion','放大框内是独立小组，还是连续结构','拖动放大框，在同一模型中换一个观察位置。晶体画成局部连接示意，省略三维角度和远处结构。',[R('观察列',0,3,1,' 列'),C('物质',['氧气','水','金刚石','氯化钠'])],(v,k)=>{
    const x=52+v*43,unit=(i,j,u,h,s=1)=>k===0?oxygen(u,h,s*.78):k===1?waterUnit(u,h,s*.85):k===2?atom([u,h],'C',rock,9*s):atom([u,h],(i+j)%2?'−':'+',(i+j)%2?mint:sky,((i+j)%2?12:9)*s);
    const g=b(17,17,199,122,ice,8)+b(225,17,117,122,k<2?sky:mint,8)+
      r(3,j=>r(4,i=>{const u=52+i*43,h=42+j*36;
        return (k===2?(i<3?l(u+8,h,u+35,h,ink,2):'')+(j<2?l(u,h+8,u,h+28,ink,2):''):'')+unit(i,j,u,h)}))+
      drag(0,b(x-20,61,40,34,'#ffdf602b',5,ochre,2),43)+sliderPoint([x,124],43)+
      (k===2?r(4,i=>seg([284,78],polar([284,78],43,i*90),grey,4)):'')+
      (k===3?r(4,i=>unit(v+1,1,...polar([284,78],28,i*90),1.13)):'')+unit(v,1,284,78,1.63)+
      barLabel(284,['分子 · O₂','分子 · H₂O','原子 · C','离子 · 1∶1'][k],108,deep,31);
    return [g,['氧气由氧分子构成，图中每两个氧原子连成一个独立的小组。','每个水分子中有两个氢原子和一个氧原子，小组之间没有画成连续网。','金刚石由碳原子连接成延伸的空间结构。放大框只是局部，不能当作独立分子。','正负离子交替排列，换一列，框内离子的符号改变。整个晶体中 Na⁺ 与 Cl⁻ 的数目比为 1∶1。'][k],
      '分子式中的下标说明一个分子的组成。离子晶体的化学式表示离子数目比，不把晶体划成彼此独立的小分子。'];
  });
  drawLab('science.classify-reactions-from-reactants-and-products','把相同的成分从左跟到右','拖动重排进度，跟踪字母令牌。字母表示题中成分，不表示特定原子或反应路径。只在起点和终点读物质类别。',[R('重排进度',0,100,73,'%'),C('记录',['化合','分解','置换','复分解'])],(v,k)=>{
    const a=[
      [[68,289],[167,193]],[[167,193],[68,289]],[[62,244,270],[89,270,115]],[[69,95,265,291],[69,291,265,95]]
    ][k],names=['A','B','C','D'],t=v/100;
    const pos=a[0].map((x,i)=>[x+(a[1][i]-x)*t,81+(i%2?i===1?-1:1:1)*((i===1||i===3)&&k===3||k===2&&i===2?27:0)*Math.min(1,10*t,10*(1-t))]);
    const g=b(17,17,326,122,ice,7)+txt(180,33,['A + B','AB','A + BC','AB + CD'][k],181,deep,17)+
      txt(180,135,['AB','A + B','AC + B','AD + CB'][k],171,jade,17)+
      r(pos.length,i=>dashed([a[0][i],81],[a[1][i],81],smoke,1.4))+
      pos.map((P,i)=>{const dx=a[1][i]-a[0][i];const obj=atom(P,names[i],[gold,mint,rose,sky][i],13);
        return dx?drag(0,obj,dx/100):obj}).join('')+barLabel(53,'原来',55,deep,33)+barLabel(306,'生成',55,jade,124);
    return [g,['两种物质对应一种产物，令牌 A、B 各一个。','一种物质分成两种，令牌总数没有变。','A 取代 B 与 C 结合，B 单独出现。','两种化合物交换成分，A 与 D、C 与 B 重新配对。'][k]+'中途仅为图上移动。',
      '化合为多变一，分解为一变多。单质置换出另一单质是置换。两化合物交换成分生成两种化合物是复分解，如碳酸钠和氯化钙反应。'];
  });
  drawLab('science.classify-samples-at-two-composition-levels','先数物质，再看有几种元素','切换样品，点左图以底色区分物质，点右栏核对元素。比较只有氧元素却装有两种物质的例子。',[C('样品',['纯铜','纯水','铜和铁','氧气和臭氧']),C('着色',['按物质','按元素'])],(k,z)=>{
    const names=[['铜'],['水'],['铜','铁'],['氧气','臭氧']][k],els=[['Cu'],['H','O'],['Cu','Fe'],['O']][k],n=z?els.length:names.length;
    const g=tap(1,0,b(17,17,199,122,ice,7)+r(6,i=>{
      const x=55+i%3*60,y=53+Math.floor(i/3)*52,j=k>1&&i%2?1:0,c=j?sky:warm;
      const part=k===1?waterUnit(x,y):k===3?oxygen(x,y,.9)+(j?d(x,y-13,8,orange,ink,1):''):atom([x,y],names[j],c,14);
      return (z?'':b(x-25,y-23,50,44,c,10))+part;
    }))+tap(1,1,b(224,17,118,122,mint,7)+txt(283,43,(z?'元素 ':'物质 ')+n+' 种',108,deep,14)+
      txt(283,78,(z?els:names).join('、'),106,ink,14)+txt(283,117,k>=2?'混合物':k===1?'化合物':'单质',106,jade,15));
    return [g,'有 '+names.length+' 种物质，涉及 '+els.length+' 种元素。'+['纯铜只有一种物质、一种元素。','水只有一种物质，氢、氧两种元素在同一个化合物中。','铜和铁各是一种单质，装在一起构成混合物。','氧气和臭氧都是单质，但两者混在一起仍是混合物。'][k],
      '先按物质种数分纯净物和混合物，再按元素种数区分单质、化合物。化合物还要看具体组成和性质，如二氧化碳是无机氧化物，葡萄糖是有机物。'];
  });
  drawLab('science.periodic-table-history-order-and-regions','第一列的元素都是金属吗','拖动原子序数，或点周期表中的元素。只画前三周期，横向省略中间空列。硼、硅另用灰色提示交界。',[R('原子序数',1,18,1,'')],v=>{
    const s='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ');
    const group=j=>[3,4,11,12,13].includes(j)?0:[5,14].includes(j)?2:1;
    const g=b(17,17,326,122,ice,7)+r(18,j=>{
      const z=j+1,x=26+(j<2?j*7:(j-2)%8)*27,y=37+(j<2?0:j<10?29:58);
      return tap(0,z,b(x,y,25,27,[glass,warm,smoke][group(z)],3,z===v?coral:paper,z===v?2.3:1)+txt(x+12.5,y+18,s[j],24,ink,12));
    })+txt(135,46,'前三周期',130,muted,13)+
      b(252,24,83,101,paper,5)+txt(293,49,v+' · '+s[v-1],74,ink,16)+txt(293,80,['金属','非金属','交界提示'][group(v)],78,deep,14)+txt(293,111,v+' 个质子',81,jade,13);
    return [g,'原子序数 '+v+'，对应 '+s[v-1]+'。'+(v===1?'氢在第一列顶部，却是非金属。':'蓝色示金属，浅橙示非金属。现代周期表按原子序数递增。'),
      '门捷列夫结合相对原子质量和元素性质整理已知的 63 种元素，并用空位预言未知元素。现代按质子数定序，可概括分布趋势，不能只凭左右位置定类。'];
  });
  const glassCup=(x,y,c,h=44,s=1)=>at(x,y,p('M-32-71H32V-5Q32 0 27 0H-27Q-32 0-32-5Z',snow,deep,1.3)+
    b(-30,-h-1,60,h,c,2)+oval(0,-h,30,3,paper,'none')+shade(.65,oval(0,-h,30,3,c))+
    r(5,j=>l(-31,-10-j*12,-24,-10-j*12,deep,1.1))+l(23,-60,23,-10,'#ffffff81',3),s);
  const fizz=(x,y,v,n=9)=>r(n,i=>d(x+(i*7)%37-18,y-(v*1.3+i*8.3)%30,1.7+i%3,'#ffffff88',paper,.85));
  const flame=(x,y,s=1)=>at(x,y,p('M0 2C-21-5-6-14 0-34C3-20 20-10 0 2Z',orange)+
    p('M0 0Q-9-7 2-21Q11-7 0 0Z',gold),s);
  const wax=(x,y,h=37,fire=true)=>at(x,y,b(-16,-h,32,h,chalk,3,clay,1.3)+oval(0,-h,16,4,ochreLight,clay,1)+
    l(0,-h,0,-h-8,oak,2)+(fire?flame(0,-h-7):''));
  drawLab('science.acids-bases-indicators-and-gas','颜色和气泡各能说明什么','点一杯样品，看紫甘蓝汁指示颜色，再点右边气泡核对鉴别记录。这是课堂记录的图解。',[C('样品',['酸性','中性','碱性']),C('气泡记录',['只见气泡','核对产物'])],(v,k)=>{
    const g=b(17,17,203,122,ice,7)+b(226,17,117,122,sky,7)+barLabel(117,'紫甘蓝汁',107)+
      r(3,j=>tap(0,j,glassCup(55+j*63,110,j===v?[rasp,plum,jade][j]:plumice,51,.82)+
        txt(55+j*63,131,j===v?['红','紫','绿'][j]:'待查',55,j===v?deep:muted,12)))+
      tap(1,1-k,glassCup(285,109,water,45,.84)+fizz(285,104,7)+barLabel(285,k?'已鉴别':'另杯气泡',96)+
        txt(285,131,k?'二氧化碳':'种类未知',96,ink,12));
    return [g,'在题给记录里，紫甘蓝汁遇'+['酸性物质变红。','中性物质保留紫色。','碱性物质变绿。'][v]+
      (k?'另两份白醋与小苏打、石灰石的变化记录确认有二氧化碳生成。':'另一杯只有气泡图，尚不能确认气体种类。'),
      '判断化学变化看新物质的证据。指示剂变色和反应生成气体属于题给的化学变化，白糖熔化仅为物态改变，变黑燃烧另有新物质生成。'];
  });
  drawLab('science.burning-products-and-air-composition','罩内火焰何时熄灭','回放教师展示记录，观察火焰和剩余蜡。点右窗核对三种证据。进度不对应真实秒数，氧气条只表示相对变化。',[R('记录进度',0,100,68,'%'),C('证据',['氧气变化','内壁液滴','石灰水'])],(v,k)=>{
    const t=Math.min(v,70)/70,h=48-16*t,on=t<1;
    const g=halves(sky,ice)+b(31,120,131,8,rock,3)+oval(102,118,18+t*15,4,chalk)+
      wax(98,118,h,on)+stroked('M43 120V37Q43 23 56 23H140Q151 23 151 37V120',deep,2)+
      r(Math.floor(t*9),j=>drop([53+j%2*89,38+Math.floor(j/2)*16],river,.36))+
      tap(1,(k+1)%3,barLabel(263,['可用氧气','液滴记录','产物检测'][k],103)+
        [lineBar(202,74,120,1-t*.61,1,teal,23)+txt(263,113,on?'仍能支持燃烧':'不足以维持',118,ink,13),
          d(263,78,32,paper,deep,1.4)+r(Math.floor(t*7),i=>drop(polar([263,78],19,i*51),blue,.44))+txt(263,131,'原先干燥',108,ink,12),
          glassCup(262,111,water,49,.84)+shade(t,b(238,77,49,32,paper,2))+txt(263,131,v?'出现浑浊':'澄清',92,ink,12)][k]);
    return [g,(on?'火焰还在，氧气逐渐被消耗。':'氧气不足以支持燃烧时火焰熄灭，并不等于氧气用尽。')+
      ['留意蜡的高度，不把熔化流下的部分都算作已燃烧。','题中干燥内壁出现液滴，为生成水提供线索。','另有石灰水变浑浊的记录，支持二氧化碳的判断。'][k],
      '题给蜡烛燃烧记录有水、二氧化碳等新物质的证据。另有少量蜡熔化流下，须区分两类变化。'];
  });
  drawLab('science.wax-change-melting-versus-burning','同一支蜡，核对两条去向','向右拖动进度条。对照流下的一滴蜡和火焰上方已有鉴别的产物，点右框切换证据。',[R('记录进度',0,100,60,'%'),C('证据',['产物报告','只见水珠'])],(v,k)=>{
    const u=v/100,x=110+34*u,y=70+Math.min(u/.64,1)*45;
    const g=halves(sky,mint)+wax(82,118,49-16*u)+
      (v<64?drop([x,y],gold,.95):oval(132,119,14+7*(u-.64),6,v<88?gold:chalk,clay,1.1))+
      arrow([109,42],[187,42],deep,'4 3')+txt(129,132,v>=88?'凝固':'液态蜡',58,ink,12)+
      tap(1,1-k,barLabel(263,k?'只见杯外水珠':'火焰上方',119)+
        (k?glassCup(264,125,water)+r(5,j=>drop([227+j%2*72,77+j*10],blue,.45)):
          r(3,j=>at(262,59+28*j,atom([-19,0],'O',rose,10)+atom([0,0],'C',smoke,10)+atom([19,0],'O',rose,10)))));
    return [g,(v>=88?'液态蜡冷却后又成为固态蜡。':'流下来的蜡仍是蜡。')+(k?'杯外水滴也可能由水蒸气遇冷形成，单凭这一点无法证实燃烧。':'独立报告确认有新生成的二氧化碳。结构图只表示物质种类。'),
      '蜡的熔化、凝固属于状态变化。判断燃烧等化学变化还要核对新产物，不能把固体体积的减少全部算成燃烧。'];
  });
  drawLab('science.separate-product-identification-from-energy-change','相同现象一定是相同变化吗','点两份记录的产物栏，给气泡、温度和液面各找一个反例。蓝框仅含现象，打开后补充题给的组成证据。',[C('现象',['气泡','温度下降','液面降低']),C('组成',['暂不看','核对产物'])],(v,k)=>{
    const tags=[['水蒸气','新生成 CO₂'],['仍是物质甲','产物未知'],['未鉴别','新生成 CO₂ 和水']][v];
    const g=halves(sky,mint)+r(2,i=>{const x=97+166*i;
      return tap(1,1-k,barLabel(x,[['水沸腾','反应记录'],['固体熔化','冷袋记录'],['酒精甲','酒精乙']][v][i],118)+
        glassCup(x,107,i?teal:water,v===2?17:43,.82)+
        (v===0?fizz(x,101,i*9):v===1?arrow([x+41,55],[x+41,101],blue):l(x-28,69,x+28,69,clay,1.5,'4 3'))+
        barLabel(x,k?tags[i]:'点开组成',134,deep,125))});
    return [g,k?['水汽化后仍是水。另一份记录确认有新生成的二氧化碳。','物质甲熔化有组成不变的证据。冷袋只有温度变化，产物仍待查。','只有酒精乙给出新生成的二氧化碳和水，液面降低本身不够。'][v]:'两边的外在现象很相似，试着查阅现象背后的产物记录。',
      '温度变化和物质变化应分开记录。即使都放热，水凝固仍是物态变化，生成新物质才有化学变化的依据。'];
  });
  drawLab('science.rust-marks-vs-surface-debris','同一处红棕色斑点还在吗','拖动记录时间，追踪两块同样照明的表面。点甲切换材料，注意初始照片和清洁后的对照。',[R('照片序号',1,4,3,' 张'),C('甲的材料',['铁片','塑料'])],(v,k)=>{
    const g=halves(sky,mint)+r(2,i=>{const x=98+i*164;
      const n=i?[0,2,5,5][v-1]:[0,5,5,0][v-1];
      return tap(1,1-k,b(x-62,42,124,69,i||!k?grey:glass,5,deep,1)+stroked('M'+(x-44)+' 103l38-53m6 53l38-53','#ffffff55',4)+
        barLabel(x,i?'乙 · 铁片':k?'甲 · 塑料':'甲 · 铁片',104)+
        r(n,j=>at(x-32+j*15,64+j%3*14,p('M-6 0L-2-4L4-6L8-1L4 6L-6 4Z',clay),.7+j*.1,j*15))+
        txt(x,131,['初始外观','新增斑点','清洁以前','清洁以后'][v-1],117,deep,13))});
    return [g,['起初分别编号，定位同一表面。','有新斑点出现，单凭红棕色还无法定性。','两处斑点色泽相似。看下一张同位置的照片。','甲的点消失，符合附着物的特点。乙的印迹仍在，应继续核对性质和材料，不能只凭照片认定铁锈。'][v-1],
      '先确认对象和初始外观，比较相同位置清洁前后的记录。原位保留的红棕色斑还需要进一步核实，尤其不能把塑料上的颜色直接叫作铁锈。'];
  });
  drawLab('science.choose-separation-methods-by-properties','滤纸把盐留住了吗','沿着记录条，从混合物追踪到分开的几种成分。换一组颗粒，观察哪些能通过网孔或滤纸。圆点只用来追踪成分。',[R('记录帧',0,4,3),C('样品',['盐沙铁','糖和沙','盐和木屑','盐和花椒'])],(v,k)=>{
    const s=k===1?'糖':'盐',name=['沙','沙','木屑','花椒'][k],sieve=k===3;
    const g=b(17,17,326,122,ice,8)+
      (v>=2?p('M64 52H199L154 85V93H113V85Z',paper,ink,1.5)+l(103,78,164,78,grey,2,'2 3')+b(65,96,142,36,v===3&&!sieve?water:chalk,5,deep,1):'')+
      r(8,i=>d(87+i*12,62+i%2*7,sieve?7:4,clay,oak,1))+
      r(7,i=>b(87+i*15,v<3?72-i%3*6:v===4&&!sieve?122:102+i%3*9,5,5,teal,1))+
      (k===0?r(5,i=>d(v?250+i*11:85+i*18,v?80:57+i%2*15,4,night)):'')+
      (k===0&&v?barLabel(273,'铁屑移出',94,deep,54):'')+
      barLabel(120,['混合物',k===0?'先看磁性':'核对性质',sieve?'筛网':'溶解后',sieve?'筛下':'过滤后',sieve?'按大小分离':'回收溶质'][v],128)+
      txt(264,104,'褐 · '+name,112,clay,13)+txt(264,125,'绿 · '+s,112,jade,13);
    return [g,sieve?'花椒比盐粒大，筛孔合适时，细盐能通过，花椒被拦下。':
      (k===0?'铁屑可以先按磁性分开。':'')+(v<2?'另一对成分要看溶解性。':v===2?s+'能溶解，'+name+'不溶。':v===3?name+'留在滤纸上，滤液里仍有'+s+'。':'水分减少后，原来溶解的'+s+'可以回收。'),
      '先核实成分的差别。筛分看颗粒大小，磁选看能否被吸起，过滤能截留较大的不溶颗粒，已溶解的物质可随水通过。'];
  });
  drawLab('science.compare-property-observations-with-product-tests','同一张材料卡要查哪些性质','拖动记录进度，分别看铜片的外形、两端温差和表面产物。示意读数不对应真实材料常数。',[R('记录进度',0,100,74,'%'),C('资料',['压片','导热','长期变化'])],(v,k)=>{
    const x=v/100,w=k?222:115+139*x,h=k?36:53*115/w;
    const g=b(17,17,326,122,ice,7)+b(180-w/2,78-h/2,w,h,orange,3,clay,1.4)+
      (k===2?r(Math.floor(x*29),i=>d(87+i*15%185,68+i*14%23,3+i%3,jade)):
        k===0?arrow([180,25],[180,76-h/2],deep)+arrow([180,131],[180,80+h/2],deep)+sliderPoint([180+w/2,78],.695):
        r(2,j=>{const n=j?20+10*x:40-10*x;return barLabel(96+j*168,n.toFixed(1)+' ℃',93,j?deep:coral,45)+d(96+j*168,76,8,j?blue:coral,paper,2)}))+
        barLabel(75,['形状','温差','表面'][k],78,ink,124);
    return [g,['铜片变宽变薄，记录注明仍然是铜。这组资料能说明延展性。','示例两端温差从 20 ℃ 减至 '+fmt(20-20*x)+' ℃。在相同条件下比较温差的改变，可研究材料传热。','题设另有长期接触空气后检出新产物的证据，说明材料的化学性质，单看斑点不够。'][k],
      '可压成片、拉成丝、导热或被磁铁吸引可在不生成新物质的变化中表现。易锈蚀等性质要借助化学变化体现。'];
  });
  drawLab('science.separate-water-composition-from-physical-form','冰化了，水分子和溶质各去了哪','拖动进度追踪六个水分子符号，切换溶解与植物运输。符号只代表组成和去向，不展示真实分子大小。',[R('记录进度',0,100,75,'%'),C('现象',['冰融化','水蒸气冷凝','溶质回收','沿茎运输'])],(v,k)=>{
    const u=v/100;
    const g=b(17,17,326,122,ice,7)+
      (k<2?b(44,27,165,108,snow,7,deep,1)+r(6,i=>{
        const j=i%3,h=Math.floor(i/3),A=k===0?[75+50*j,58+h*45]:[64+53*j,43+h*63+9*j],B=[82+43*j,88+h*27+(i%2?6:0)];
        return waterUnit(...mix(A,B,u),.83)})+barLabel(277,'6 个符号',104,deep,52)+barLabel(277,'H₂O 不变',97,jade,95):
      k===2?glassCup(106,129,water,74-u*62,1.36)+r(6,i=>b(71+12*i,114-(1-u)*(i%3)*19,8,7,paper,1,blue,1))+
        barLabel(247,'加入 2.50 g',122,deep,51)+barLabel(247,u===1?'回收 2.48 g':'溶解的盐',130,jade,101):
        l(107,118,107,44,leaf,10)+leafBlade(107,61,1.3,-54)+leafBlade(107,72,1.4,52)+
        stroked('M107 110L91 129M107 109V132M107 110L124 127',clay,2)+
        r(3,j=>d(107,113-j*6-u*60,2.7,blue))+arrow([139,115],[139,80],deep)+barLabel(243,'矿物离子',103,deep,70));
    return [g,['融化前后仍是水分子，氢和氧元素本来就存在。','气态水冷凝仍是水分子，不是氢气和氧气重新组合。',v===100?'加入与回收相差 0.02 克。说明盐可回收，差额的原因还需另查。':'回放回收记录。溶解后看不见盐粒，不代表盐已经消失。','蓝点表示溶在水中的矿物离子，可随水分沿茎移动。水的组成没有因此改变。'][k],
      '冰、水和水蒸气都含氢、氧元素。水分解成氢气和氧气是另一类变化。糖水可形成均一溶液，油水静置会分层。'];
  });
  drawLab('science.shape-change-material-evidence','放开后回到原形，还是原材料吗','拖动金点改变同一块材料的形状或位置。对照原来的标记，记录能直接看出的变化。',[R('形变进度',0,100,70,'%'),C('材料',['弹簧','陶泥','蓝卡纸','面包'])],(v,k)=>{
    const u=v/100,x=53+23*(8+3*u),h=32/(1+1.75*u);
    const g=b(17,17,326,122,ice,7)+[spring(53,x,74)+r(12,j=>l(53+23*j,102,53+23*j,108,deep,1.3)+txt(53+23*j,126,j,20,deep,11))+
      l(53,104,307,104,deep,1)+sliderPoint([x,74],.69)+barLabel(183,fmt(8+3*u)+' 厘米',122),
      oval(179,82,32+56*u,h,warm,clay,1.5)+d(179,82,4,ochre)+sliderPoint([211+56*u,82],.56),
      polygon([[124-55*u,34],[226-55*u,118],[124-55*u,118]],blue,deep)+polygon([[124+55*u,34],[226+55*u,34],[226+55*u,118]],blue,deep)+sliderPoint([226+55*u,65],.55),
      r(6,i=>b(101+i*25+(i-2.5)*18*u,49,25,61,sand,5,clay,1.3))+sliderPoint([251+45*u,81],.45)][k];
    return [g,['同一根弹簧从 8 厘米伸至 '+fmt(8+3*u)+' 厘米。拖回起点看长度恢复。','棕点标出同一块陶泥，由圆变扁。','两块仍是原来的蓝卡纸，形状和大小有变化。','分开的六片仍是原来的面包。'][k],
      '原材料可以有不同形状。能否恢复原形不能单独决定是否有新物质生成，最好保留同一材料变化前后的标记和记录。'];
  });
  const traverse=(points,dist,v)=>{
    const i=dist.findIndex(z=>z>=v);
    return i<1?points[0]:mix(points[i-1],points[i],(v-dist[i-1])/(dist[i]-dist[i-1]));
  };
  const coursePoint=(points,dist,v)=>waypoints(points,dist,gripAt(traverse(points,dist,v)));
  const mist=(x,y,n=4)=>r(n,i=>l(x+i*12,y,x-4+i*12,y+8,river,1.6));
  const rainday=(x,y,s=1)=>at(x,y,cloud(0,-3,.97)+mist(-11,1,3),s);
  const flake=(x,y,h=1)=>at(x,y,r(6,i=>at(0,0,stroked('M0 0V-17M-4-14L0-10L4-14M-5-10L0-6L5-10',deep,1.5),1,i*60)),h);
  const frost=(x,y,n,m,s=1)=>r(n,i=>{
    const a=x+i%4*29,q=y+Math.floor(i/4)*30;
    return m===0?drop([a,q],river,.72*s):m===1?flake(a,q,.68*s):at(a,q,p('M-9 0L-4-9L7-6L10 5L0 9Z',paper,deep,1.1),s);
  });
  drawLab('science.dew-frost-observation-phase-evidence','冰出现以前，叶面有没有水滴','拖动时间线。用同一处叶面的连续记录比较露、直接出现的霜晶和露珠冻结。温度为示例表面读数。',[R('记录序号',1,5,4),C('路径',['露珠','霜晶','先露后冰','仅末张'],2)],(v,k)=>{
    const temp=[[7,6,5,4,3],[-1,-2,-3,-4,-5],[4,2,1,-1,-3],[null,null,null,null,-3]][k].at(v-1),last=k===3,
      m=k===1||last?1:k===2&&v>3?2:0,n=v===1?0:k===2?Math.min(8,(v-1)*4):(v-1)*2;
    const g=b(17,17,164,122,sky,7)+p('M23 90Q48 9 174 29Q181 133 45 122Z',grass,jade,1.5)+
      stroked('M26 121L163 42M44 80L73 90L103 111M75 55L112 68L142 85',jade,1.5)+
      (temp===null?barLabel(100,'缺少前图',105,deep,81):frost(60,62,n,m))+
      b(188,17,155,122,ice,7)+barLabel(260,'表面温度',106)+
      r(5,j=>tap(0,j+1,tile(194+29*j,103,28,27,j+1,v===j+1?gold:paper,ink,13)))+
      txt(262,80,temp===null?'未知':temp+' ℃',114,deep,23);
    return [g,last?'只有最后一张冰晶照片，不能断定此前是否有露。':v===1?'起始同一表面干燥。后续记录决定能否确认中间有液滴。':
      ['叶面出现可合并、滚动的液态水滴。','低于 0 ℃ 的表面直接看到晶体，期间没有液滴记录，符合水蒸气直接形成冰晶的解释。','同一处水滴随后冻结，有先液后固的记录。'][m],
      '判断时要查同一位置连续图像和表面温度。只知道最后有冰、或只知道空气温度，都不能确定全部过程。'];
  });
  drawLab('science.waterbody-by-observed-location-and-flow','从湖泊到入海口，追踪一滴水','沿原题俯视图拖动黄点。再换到泉口剖面，看一直流动的水怎样从地下水变成地表河水。两图为不同示例。',[R('沿程位置',0,100,48,'%'),C('图层',['地表俯视','泉口剖面'])],(v,k)=>{
    const pts=k?[[44,109],[93,115],[134,94],[171,77],[209,90],[264,104],[319,114]]:
      [[71,68],[119,62],[146,55],[166,66],[193,60],[219,70],[246,65],[283,67]].map(([x,y])=>[x+23,y+8]);
    const pos=k?[0,20,38,50,65,82,100]:[0,22,34,44,55,66,79,100];
    const label=k?v<50?'岩层里的地下水':v===50?'泉口':'汇入地表小河':v<22?'A 湖泊':v<79?'B 河流':'海洋';
    const g=b(17,17,326,122,k?sky:lime,8)+(k?
      p('M17 77L52 34L91 52L171 77L209 90L264 104L343 116V139H17Z',sand)+
      p('M32 58L52 34L91 52L66 51L56 62Z',snow)+
      wire(pts,clay,20)+wire(pts,river,12)+arrow([119,102],[143,90],paper)+
      barLabel(93,'山地剖面',86)+caption([171,77],194,43,'泉口',deep,51):
      at(23,8,p('M246 10H320V131H246Q239 100 246 76Q254 42 246 10Z',river)+
        polygon([[29,76],[34,56],[56,44],[82,38],[105,44],[122,58],[114,75],[91,92],[58,97],[42,91]],water,blue,1.5)+
        polygon([[117,56],[146,49],[168,59],[193,53],[219,63],[246,59],[246,70],[220,77],[193,67],[165,73],[146,62],[116,69]],water,blue,1)+
        arrow([181,62],[200,63],deep)+txt(69,57,'A',27,ink)+txt(178,42,'B',31,ink)+txt(282,35,'海',32,paper)+swell(258,90,3)))+
      barLabel(k?274:127,label,127,deep,k?34:125)+coursePoint(pts,pos,v);
    return [g,'当前位置在'+label+'。'+(k?'水一直在流动，泉口前后所处的位置不同。':'A 是开阔的陆地水面，B 沿河道向右流入海。'),
      '划分地表水和地下水看水本来所在的位置。河流沿河道流动，湖泊是被陆地围住的较大自然积水，冰川是缓慢移动的厚冰体。'];
  });
  drawLab('science.earth-material-weathering','有了裂缝就搬走了吗','沿坡拖动黄色点回放同一块岩石的记录。点右侧切换有无标记，看看坡脚的碎块能否追溯。',[R('记录进度',0,100,58,'%'),C('标记',['同一块','只见坡脚'])],(v,k)=>{
    const pts=[[49,43],[83,56],[171,88],[244,116],[304,116]],pos=[0,32,60,83,100],P=traverse(pts,pos,v);
    const g=b(17,17,326,122,sky,6)+p('M17 70L70 61L249 125H343V139H17Z',rock)+
      (v>=32&&!k?wire(pts.slice(1),water,11)+mist(116,32,5)+arrow([125,71],[151,81],river):'')+
      polygon([[24,64],[29,40],[63,31],[85,55],[70,67]],sand,clay)+
      wire([[55,34],[49,47],[63,51],[60,63]],clay,Math.min(4,.3+v*.11))+
      (k?at(305,116,p('M-11 8L-12-3L-2-9L11-4L8 7Z',ochreLight,oak,1.2)):'')+
      (k?barLabel(270,'来源未知',108,ink,64):waypoints(pts,pos,at(...P,polygon([[-11,7],[-10,-6],[2,-12],[13,1],[8,8]],ochreLight,oak,1.5)+
        d(0,0,5,gold,ink,1)+d(0,0,18,'transparent'))))+
      tap(1,1-k,barLabel(274,k?'补上记录':'隐去标记',106));
    return [g,k?'只看坡脚碎石，不能判断是否来自上面的岩面。':v<32?'裂缝扩大，碎屑仍在原处，记录的是风化破碎。':'带标记的同一块碎屑随水越过下坡位置，能够核实搬运过程。',
      '风化可以让岩石在原地破碎。要确认搬运，应沿水流追踪同一批有标记的碎屑，核对先后与所在位置。'];
  });
  const clam=(x,y,s=1)=>at(x,y,p('M-14-5Q0-22 14-5L4 11H-4Z',chalk,clay,1)+r(5,j=>l(0,9,(j-2)*5,-7+Math.abs(j-2),clay,.9)),s);
  const strata=(x,y,w=154,h=97)=>at(x,y,b(0,0,w,h,sand,5)+r(4,i=>b(0,i*h/4,w,h/4,[sand,ochreLight,rock,warm][i],1)+
    r(6,j=>l(3+j*w/6,i*h/4+8,7+j*w/6,i*h/4+10,oak,1))));
  drawLab('science.fossil-environment-evidence','贝壳留在哪里，能说明什么','点露头里的岩层、路边散石和叶印。把原来位置明确的标本与运输来源未知的散石分开。',[C('观察',['贝壳层','路边散石','叶印','分节印迹'])],v=>{
    const g=b(17,17,326,122,ice,7)+strata(24,24,155,103)+
      tap(0,0,r(4,j=>clam(43+38*j,62,.78)))+tap(0,2,r(4,j=>leafBlade(39+35*j,102,.59,36,clay)))+
      tap(0,3,r(3,j=>at(52+47*j,113,r(4,i=>oval(0,i*4-5,7,3,grey,oak,1)))))+
      b(205,22,130,111,v===1?sky:chalk,7)+
      [r(2,j=>clam(244+49*j,80,1.38)),p('M226 98L237 59L287 46L320 85L306 105Z',rock)+clam(271,79,1.4),
      leafBlade(240,103,1.63,9,clay)+leafBlade(300,103,1.57,-7,clay),r(7,i=>oval(267,57+7*i,18-i,6,grey,oak,1))][v]+
      barLabel(270,['原位岩层','来处未记','比叶脉和边缘','分节可比'][v],109,ink,36)+clickAt(0,1,270,80,40);
    return [g,['原位成层岩石保存许多贝壳化石，支持该岩层可能在有水的环境中形成。','这块石头可能被运来，单靠它不能说明脚下场地的古环境。','比较叶脉、叶缘和保存部位，还应核对其他标本。','可以比较分节，未记录口器或运动方式，不能据此认定同一种动物。'][v],
      '解释过去环境要结合化石及所在岩层。能留下并被发现的只是部分生物，一件化石无法说明当时只有一种生物。'];
  });
  drawLab('science.junior-read-landscape-history','同样高的山，起伏也相同吗','拖动右侧邻谷高度，比较相同水平距离下的起伏。切换海洋化石所在位置，区分过去环境和今天地形。',[R('乙邻谷海拔',100,800,200,' 米',10),C('甲地资料',['原位岩层','商店海螺'])],(v,k)=>{
    const y=124-v/10,g=halves(sky,sky)+
      r(2,i=>{const x=39+i*166,h=i?y:46;
        return polygon([[x-16,128],[x-16,52],[x,44],[x+79,h],[x+132,47],[x+132,128]],sand,clay,1.3)+
          wire([[x,44],[x+79,h],[x+132,47]],leaf,4)+l(x,44,x+97,44,blue,1,'4 3')+
          txt(x+41,34,(i?'乙':'甲')+' · 800 m',101,deep,13)+
          (i?vdrag(x+79,h,-.1):k?
            b(52,63,55,47,warm,4,oak,1)+clam(81,85,1)+barLabel(143,'商店',49,ink,82):
            b(25,70,142,29,rock,3)+r(4,j=>clam(45+j*32,84,.74)))+
          barLabel(x+59,'起伏 '+(i?800-v:20)+' 米',110,ink,127)});
    return [g,'甲以邻地 780 米作例，起伏 20 米。乙地起伏 800 − '+v+'＝'+(800-v)+' 米。'+(k?'商店海螺的产地不明，不能说明当地过去是海洋。':'甲地原位海洋化石支持岩层形成时可能是海洋环境。'),
      '原题两地都约 800 米，甲起伏不足 30 米，乙起伏 600 米。地形看高度和起伏，地质过去要看原位岩层与化石。'];
  });
  drawLab('science.junior-tectonic-overlay','把两张分布图的经纬网对准','拖动橙色对位点，使它落在蓝色十字上。用横向偏移演示未配准的影响，点和边界均为模拟数据。',[R('图层横移',-36,36,24,' 格',2),C('显示',['地震点','火山','一起看'],2)],(v,k)=>{
    const near=[[83,64],[100,77],[124,90],[159,89],[180,80],[205,68],[229,47],[257,38]],extra=[[101,119],[242,106]];
    const g=b(17,17,326,122,sky,6)+r(5,i=>l(33,28+i*24,327,28+i*24,smoke,.8))+
      r(8,i=>l(42+i*40,24,42+i*40,129,smoke,.8))+
      p('M41 46L81 69L128 90L159 89L195 74L235 40L275 33L321 43L304 124L71 125Z',lime)+
      wire([[41,46],[81,69],[128,90],[159,89],[195,74],[235,40],[275,33],[321,43]],jade,3)+
      l(140,38,164,38,blue,2)+l(152,26,152,50,blue,2)+
      [...near,...extra].map(([x,y],i)=>(k===0||k===2&&i%2===0?d(x+v,y,4.4,coral,paper,1):polygon([[x+v,y-6],[x+v-6,y+5],[x+v+6,y+5]],orange,clay,1))).join('')+
      drag(0,d(152+v,38,11,'#ffa74d77',orange,2.5)+d(152+v,38,18,'transparent'),1)+
      barLabel(195,v?'先对齐图层':'网格已对齐',93,deep,123);
    return [g,v?'两层的定位有偏差，不能根据叠加后的距离就判断震带、火山带偏离板块边界。':'同一底图下，示例中 10 个点位有 8 个靠近绿色边界，也有 2 个在板块内部。这个比例不是全球统计。',
      '应先统一地图投影和经纬位置。许多地震和火山集中在板块边界附近，不能说全部都在边界上，也不能据分布图预报下一次事件。'];
  });
  const weather=(x,y,k,s=1)=>at(x,y,[sunDisk(0,0,13),rainday(0,0,1.45),flake(0,0,1.05),cloud(0,6,1.3),wind(0,0)][k],s);
  const wind=(x,y)=>at(x,y,stroked('M-19-4H8Q24-5 13-13Q8-17 4-11M-10 4H15M-16 10H4Q20 10 13 18',blue,2));
  drawLab('science.climate-weather-and-hazard-defense','冬天的一场雪，能代表多少年','拖动记录窗口，从同一年看到多年。切到天气预警，查看短时信息与多年资料的不同用途。温度序列为示例。',[R('冬季记录',1,30,1,' 年'),C('资料',['冬温示例','预报预警'])],(v,k)=>{
    const a=rangeN(v).map(i=>fmt(-6+4*cos(i*103),1)),b1=rangeN(v).map(i=>fmt(7+3*sin(i*74),1));
    const g=k?b(17,17,326,122,sky,7)+r(3,j=>weather(74+106*j,64,[4,1,2][j],1.58)+barLabel(74+106*j,['台风','暴雨','霜冻'][j],81,deep,112)):
      b(17,17,326,122,ice,7)+r(2,i=>{const arr=i?b1:a;return txt(64,58+i*49,i?'南部站':'北部站',83,deep,13)+
        r(30,j=>{const x=114+j*6,y=54+i*49,n=arr[j];return l(x,y-21,x,y+20,fog,3)+(j>=v?'':l(x,y,x,y-n*1.85,i?orange:blue,3))})+
        l(109,54+i*49,295,54+i*49,grey,1.2)+txt(318,57+i*49,fmt(mean(arr),1),39,ink,12)})+
      barLabel(208,'累计 '+v+' 年 · 均温 ℃',152,deep,127)+sliderPoint([114+(v-1)*6,29],6);
    return [g,k?'预报和预警针对具体时段。题给材料把台风、暴雨、霜冻与相应准备联系起来，实际安排应以当地最新通知为准。':
      '示例 '+v+' 年，北部站冬季均温约 '+fmt(mean(a),1)+' ℃，南部站约 '+fmt(mean(b1),1)+' ℃。'+(v===1?'一年或一次降雪不能概括当地气候。':'同口径多年资料可用来概括长期特点。'),
      '天气指短时大气状况，气候要看多年统计。教材概括我国北方冬季通常寒冷干燥、南方较温暖。图中只有温度，不能由它直接读出湿度。'];
  });
  drawLab('science.junior-weather-window','只取一天，会把两地的顺序看反吗','拖动多年区间，取同一时段的两站夏季数据。按题意另设当天甲比乙高 6 ℃。示例不代表具体城市。',[R('同口径夏季记录',1,30,18,' 年'),C('使用口径',['单日最高温','夏季均温'],1)],(v,k)=>{
    const a=rangeN(v).map(i=>25+2*cos(50*i)),b1=rangeN(v).map(i=>28+2*sin(90*i));
    const m=k?[mean(a),mean(b1)]:[35,29];
    const g=halves(ice,sky)+bars(m.map(x=>fmt(x,1)),['甲站','乙站'],{hi:159,lo:48,max:40,paint:i=>[orange,blue][i]}).g+
      txt(263,42,k?'同季 · '+v+' 年':'当天',135,deep,15)+txt(262,77,'甲 '+rel(...m)+' 乙',118,ink,18)+
      barLabel(262,k?'平均温度 ℃':'最高温度 ℃',113,deep,116);
    return [g,k?'累计 '+v+' 个夏季，甲站约 '+fmt(m[0],1)+' ℃、乙站约 '+fmt(m[1],1)+' ℃。比较长期情况要选择足够多年。':'当天最高温甲比乙高 6 ℃。换成同口径多年夏季记录，顺序可能改变。',
      '一场雷阵雨、一次春游的冷暖都属短时情况。要判断一般气候特点或长期趋势，需要同一地点、同一季节、同一方法的多年记录。'];
  });
  const frog=(x,y,s=1)=>at(x,y,oval(0,0,18,12,leaf,jade,1.2)+r(2,j=>d(j?9:-9,-9,6,lime,jade,1)+glint(j?9:-9,-9,3)+
    oval(j?14:-14,9,9,4,grass,jade,1.2))+stroked('M-7 1Q0 9 7 1',jade,1),s);
  const schoolYard=(col=sky)=>b(17,17,326,122,col,8)+b(17,102,326,37,grass,6)+hillside(28,134,21);
  drawLab('science.local-weather-effect-on-activity','雨前雨后，哪些活动换了地方','点天空或切换前后记录，比较同一地点的两幅图。鸟的两段记录均为十分钟。',[C('记录',['之前','之后']),C('现场',['露台读书','旗帜与鸟','鸟飞起','池边蛙'],2)],(v,k)=>{
    const g=schoolYard(v?glass:sky)+tap(0,1-v,weather(61,48,v?k===1?4:1:0,1.22)+d(61,48,23,'transparent'))+
      [p('M213 65L271 36L329 65V125H213Z',warm,oak,1)+b(81,97,70,8,clay,3)+l(93,105,93,123,clay,4)+l(140,105,140,123,clay,4)+
        person(v?263:116,v?120:96,blue,1.23)+(v?mist(95,76,4):''),
        l(117,46,117,117,oak,3)+p(v?'M117 46L158 51L117 65Z':'M117 46L125 72L117 65Z',coral)+
        b(222,55,16,65,rock,2)+r(2,j=>bird((v?263:152)+j*37,92+j*15,.72,blue))+
        barLabel(274,'背风处',78,ink,39),
        tree(105,129,1.83)+bird(164,69,1.24)+
        r(5,j=>d(199+j*27,77,10,j<(v?1:5)?gold:paper,ink,1.3))+
        barLabel(237,v?'10 分钟 · 1 次':'10 分钟 · 5 次',148,deep,39),
        oval(v?180:121,104,v?113:55,24,water,blue,1)+frog(v?263:126,95,.93)+r(3,j=>grassBlade(286+j*12,116,1.45))][k];
    return [g,(v?'之后，':'之前，')+(v?['露台座位被雨淋湿，读书地点换到门厅。','旗帜摆动，两只鸟到背风面，活动组也把轻海报移到了屋里。','十分钟里鸟飞起一次。圆点表示事件次数，不能当作鸟的只数。','浅水连到草边，蛙也被看见游到了草边。']:
      ['露台可以读书。','还没有记录鸟换到背风处。','十分钟里鸟飞起五次，每个黄点记一次。','只有一小片浅水，蛙在里面游。'])[k],
      '在这一次记录中，天气前后活动或地点出现变化。同一时长内鸟飞起由 5 次变为 1 次，还不能推出所有雨天都如此。'];
  });
  const stalk=(x,y,a=0,s=1)=>at(x,y,stroked('M0 0V-38',jade,2.5)+leafBlade(1,-10,.63,61)+leafBlade(-1,-18,.59,-53)+
    r(5,j=>oval(j%2?3:-3,-35-j*3,3,5,gold,ochre,.8)),s,a);
  drawLab('science.weather-effects-on-life-and-production','哪两天适合连着画影子','拖动黄色双日框，核对这周的天气预报。点不同天气，观察对晾晒和田地的影响。',[R('起始日',1,4,2),C('查看',['操场','晾晒','风后田地'])],(v,k)=>{
    const x=58+61*(v-1),ok=v===3;
    const g=k===0?b(17,17,326,122,sky,8)+r(5,j=>tap(0,Math.min(j+1,4),weather(58+61*j,74,j===2||j===3?0:1,1.12)+
      txt(58+61*j,46,'周'+'一二三四五'[j],56,ink,13)+txt(58+61*j,116,['雨','雨','晴','晴','或有雨'][j],56,ink,13)))+
      drag(0,b(x-26,23,113,104,'#ffd35818',7,ochre,2),61)+sliderPoint([x+31,128],61):
      schoolYard()+weather(61,49,k===1?0:4,1.34)+
      (k===1?b(102,87,206,37,warm,6,clay,1.3)+r(35,i=>seed(115+i%12*16,94+Math.floor(i/12)*11,.41,gold))+
        r(3,i=>arrow([142+i*55,79],[142+i*55,40],blue,'3 4')):
        r(6,j=>stalk(61+j*42,120,23+j*10,1.35)));
    return [g,k===0?'周'+('一二三四'[v-1])+'和周'+('二三四五'[v-1])+(ok?'都预报晴，可初选这两天。':'并非连续两天都预报晴。'):
      k===1?'连续晴天和干燥空气有助粮食散失水分。向上的箭头示意水分离开。':'大风可能吹倒作物，影响植物与农业生产。',
      '原题预报周三、周四连续晴，适合初选。活动前还应核对最新预报和实况。蜻蜓低飞或雨后蛙叫是这次观察，不能替代预报。'];
  });
  drawLab('science.weather-symbol-forecast-actual','校区、时间、图例，哪一栏没有对上','点一行预报，再切换实况和图例。没有记录的时段保留问号。',[C('地点时段',['周一北校','周二学校','周日学校','周日山边']),C('资料',['预报','加实况','无图例'],1)],(v,k)=>{
    const labels=['北校区 · 下午','学校 · 下午','学校 · 中午','山边 · 中午'],seen=v===0||v===2;
    const g=b(17,17,326,122,sky,7)+r(4,j=>tap(0,j,tile(23,22+j*28,121,26,'周'+['一','二','日','日'][j]+' '+labels[j],j===v?gold:paper,ink,12)))+
      barLabel(197,'预报',76)+barLabel(288,'实况',75)+
      weather(197,78,k===2?3:v===3?0:1,1.37)+
      (k===1&&seen?weather(288,78,3,1.4):txt(288,85,'？',37,deep,21))+
      txt(197,121,k===2?'查图例':v===3?'晴':'小雨',81,ink,13)+
      txt(289,121,k===1&&seen?'未见下雨':'未提供',91,ink,13)+l(241,30,241,125,grey,1);
    return [g,k===2?'单看云符号，不确定本图表示多云还是阴。先找对应的图例与文字。':
      ['周一北校区下午预报有小雨。南校区上午的照片不能替代北校区下午的实况。','小雨符号只用于周二下午的学校预报栏，不能改写成已下雨。','学校和山边是两个地点，山边预报晴不能替代学校资料。','山边的预报为晴。学校的云和雨记录不能直接填进来。'][v]+(k===1&&seen?'同地点同时间的实际观察没见到雨，两栏都应保留。':''),
      '预报要读图例、地点和时间，实况要写当时实际看到或测到的现象。核对两者时要对齐同一地点和时段。'];
  });
  const timber=(x,y,s=1)=>at(x,y,b(-29,-10,54,20,warm,3,oak,1)+oval(24,0,6,10,sand,clay,1.3)+oval(24,0,3,6,warm,oak,1)+
    stroked('M-21-5H12M-24 2Q-8-1 8 5',clay,.8),s);
  const pebble=(x,y,s=1,c=rock)=>at(x,y,p('M-24 6L-19-7L-2-19L13-15L24 5L11 13H-14Z',c,oak,1.3)+
    p('M-2-19L13-15L24 5L10 3Z','#28282342')+stroked('M-13-6L-4-10L-5 1',paper,.8),s);
  const bricks=(x,y,s=1)=>at(x,y,r(3,j=>r(3,i=>b(-42+i*31+7*(j%2),-21+j*16,29,14,'#d57952',1,clay,.8))),s);
  const cottage=(x,y,s=1)=>at(x,y,b(-42,-24,84,53,sand,2,oak,1)+p('M-51-24L0-58L51-24Z',orange,clay,1.6)+
    b(-14,-3,26,32,clay,2)+r(2,j=>b(j?19:-35,-13,16,20,sky,1,oak,1)+l(j?27:-27,-12,j?27:-27,7,oak,1)),s);
  const spoon=(x,y,c=warm,s=1)=>at(x,y,b(-4,-11,8,45,c,3,oak,1.2)+oval(0,-18,13,19,c,oak,1.2)+oval(1,-18,7,12,'#55333322'),s,31);
  const jug=(x,y,s=1)=>at(x,y,p('M-18-27H18Q7-14 18-4Q41 10 15 28H-15Q-41 10-18-4Q-7-14-18-27Z',ochreLight,oak,1.6)+
    l(-16,21,16,21,clay,2)+stroked('M-18 3Q0-6 18 3',clay,2),s);
  drawLab('science.building-materials-natural-and-manufactured','房子的材料从哪里来','点房子的窗、墙或木门，沿右边的来源链，比较天然材料和加工得到的材料。',[C('部位',['玻璃窗','砖墙','木门','水泥'])],v=>{
    const g=b(17,17,154,122,sky,6)+cottage(94,89,1.07)+r(3,i=>target(0,v,i,[[65,86],[125,109],[93,102]][i],11))+
      tap(0,3,b(41,124,109,7,grey,2))+b(177,17,166,122,ice,8)+
      [pebble(219,79,.79,sand),pebble(219,79,.82,warm),timber(219,77,.81),pebble(219,79,.88,smoke)][v]+
      arrow([249,78],[274,78],jade)+
      [b(281,54,43,46,glass,2,deep,1)+l(287,76,299,61,paper,2),bricks(301,77,.49),timber(301,78,.68),b(280,61,44,31,grey,3)][v]+
      barLabel(260,['多种天然原料','黏土','树木','石灰石等'][v],127)+barLabel(260,v===2?'木材 · 天然':'加工 · 人造',127,deep,119);
    return [g,['玻璃透光，原料来自自然，玻璃本身由多种原料加工获得。','砖由黏土烧制，属于人造材料。','木材可从自然界取得，木门是人使用材料制作的物品。','水泥以石灰石等原料加工制成，属于人造材料。'][v],
      '区分原料的来源与现在材料的属性。木材和石材属天然材料，玻璃、砖、水泥等为人造材料。建筑还需按保温、透光等用途选择。'];
  });
  drawLab('science.natural-manufactured-object-materials','从一棵树到一把勺','拖动画框，看人把同一种原料做成什么。每一步都是示意图。',[R('加工进度',0,100,60,'%'),C('原料',['木头','石头','泥料'])],(v,k)=>{
    const u=v/100,x=64+223*u;
    const g=schoolYard()+[tree(64,113,1.85),pebble(62,94,1.48),pebble(62,91,1.6,warm)][k]+
      arrow([112,76],[233,76],jade)+[spoon(287,80,warm,1.1),at(281,83,pebble(0,26,1.08)+bird(0,-8,1.15,rock)),jug(285,81,1.03)][k]+
      drag(0,b(x-37,29,74,95,'#ffffff22',7,ochre,2),2.23)+sliderPoint([x,124],2.23)+
      barLabel(178,v<31?'原料来自自然':v<70?'人来制作':'人造物',118,deep,39);
    return [g,['树木提供木材，人用它做木勺。','原来的石头是自然物。雕成小鸟摆件，制作摆件的是人。','泥料来自自然，泥罐由人制成。'][k]+(v<31?'当前标出原料。':v<70?'留意中间的人为加工环节。':'材料来源不决定物品是否由人制作。'),
      '有明确制作或拼装过程的物品属于人造物。使用天然材料制作的模型也属于人造物。'];
  });
  drawLab('science.connection-reversible-mode','换标签以后还能装回去吗','移动标签，观察卡槽保留还是薄纸撕破。切换接口后，再试着更换一张标签。',[R('更换进度',0,100,36,'%'),C('接口',['透明卡槽','粘牢的薄纸'])],(v,k)=>{
    const t=1-Math.abs(1-v/50),x=93+151*t,mark=v>=50?'乙':'甲',rip=k&&v>12;
    const g=b(18,17,325,121,ice,7)+b(29,41,132,83,warm,8,oak,1.3)+b(37,51,115,63,clay,3)+
      (rip?p('M39 54L71 54L58 68L72 84L46 93L67 110H39Z',paper):'')+
      xdrag(x+38,83,(v<=50?1:-1)*3.02,b(x-48,57,95,49,v<50?paper:mint,4,blue,1)+txt(x-9,88,mark+' 班',56,deep,16))+
      (k?'':b(29,48,132,14,'#74c3d29e',2,blue,1)+b(29,103,132,14,'#74c3d29e',2,blue,1))+
      barLabel(248,k?'粘接示例':'可换接口',125)+barLabel(249,rip?'原纸已破损':v>=50?'换入乙班':'取出甲班',122,deep,121);
    return [g,k?(rip?'这个粘接示例中，原纸撕裂。即使换上新纸，旧纸和接口也没有完整取下。':'模拟薄纸与底板粘牢的情况。'):'透明槽留在盒上，原标签可完整滑出，新标签可插回。应再查多次开合后是否牢固。',
      '需更换的标签、盖子、轮件可用合适的插槽或卡扣。固定底座等可粘接。能否反复拆装要核对连接处和相邻材料是否完好。'];
  });
  drawLab('science.model-and-engineering-use-from-records','闸门一动，水往哪条沟去','上下拖动分水点。假设入口每轮来水 12 份，忽略损失，调节两支的分配。再换轨道或拱桥，比较模型能解释的范围。',[R('调节位置',0,12,4,' 格'),C('模型',['分水口','轨道接头','拱桥外形'])],(v,k)=>{
    const x=49+v*21;
    const g=k===0?b(17,17,326,122,lime,7)+r(2,j=>{
      const n=j?12-v:v,y=j?112:48;
      return wire([[122,80],[180,y],[253,y]],rock,24)+(n?wire([[122,80],[180,y],[253,y]],river,n*1.6):'')+
        barLabel(297,n+' 份',68,deep,y)})+wire([[32,80],[124,80]],river,19)+barLabel(68,'来水 12 份',92,deep,42)+
        l(119,41,119,119,ink,3)+vdrag(119,116-v*6,-6):
      k===1?b(17,17,326,122,ice,7)+wire([[25,98],[173,98],[175,90],[329,90]],grey,7)+
        xdrag(x,v<6?79:71,21,at(x,v<6?81:73,b(-19,-11,38,17,blue,4)+r(2,j=>d(-13+j*26,9,5,ink))))+
        arrow([176,120],[176,103],ochre)+barLabel(182,'接头不平',113):
      b(17,17,326,122,sky,7)+b(17,105,326,33,water,4)+
        p('M32 117V43H328V117H292C262 38 98 38 68 117Z',rock,clay,1.4)+
        xdrag(x,36,21)+barLabel(181,'观察拱的轮廓',133,deep,92);
    return [g,k===0?'上支 '+v+' 份，下支 '+(12-v)+' 份，合计始终 12 份。这是分配模型，不是实际闸门开度和流量的换算。':k===1?'车轮经过不平接头可能颠簸。模型可说明轨道连续的重要性，不能用它计算真车速度或载客量。':'沿桥面移动标记，可以观察桥面和下方拱形。实际承载力不能仅凭外形图判断。',
      '简化模型只展示指定条件下的原理或动作。工程由多个系统合作，是否改善生活要核对实际使用记录。'];
  });
  const ruler=(x,y,s=1)=>at(x,y,b(-38,-8,76,16,sand,2,clay,1)+r(13,j=>l(-33+5.5*j,-8,-33+j*5.5,j%2?-4:-1,clay,.8)),s);
  const clip=(x,y,s=1)=>at(x,y,b(-13,0,26,15,deep,3)+stroked('M-7 3Q0-31 7 3M-5 11Q0 32 5 11',muted,1.7),s);
  drawLab('science.tool-choice-hold-mark-cut','纸板模型进行到哪一步','移动工具标记，观察直线、纸层或切口发生什么变化。这里仅显示课堂模型记录。',[R('操作进度',0,100,62,'%'),C('任务',['标直线','固定两层','分开两片'])],(v,k)=>{
    const u=v/100,x=68+224*u;
    const g=b(17,17,326,122,ice,7)+b(k===1?39:56,31,247,96,k===1?sky:warm,2,clay,1)+
      (k===0?l(68,80,x,80,blue,2)+ruler(178,92,1.5)+xdrag(x,68,2.24,p('M'+x+' 79l11-36l6 4Z',orange,clay,1)):
        k===1?b(56-17*u,39-8*u,247,96,warm,2,clay,1)+xdrag(108+84*u,45,.84,clip(108+84*u,50,1.22)):
        l(68,78,292,78,blue,1.2,'4 3')+l(68,78,x,78,ice,6)+xdrag(x,78,2.24))+
      barLabel(177,['直尺导线','纸夹暂时固定','沿线分开'][k],121,deep,118);
    return [g,['直尺的直边可以帮助笔留下直线。','两层对齐后用夹子暂时固定，便于以后分开。','标线指出位置，剪裁才使纸片分开。此处只展示纸面变化。'][k],
      '按具体目标选择工具。需要固定后描线再分开的题，依次用夹子、铅笔和剪刀；仅需暂时对齐时不必永久粘住。'];
  });
  drawLab('science.sort-properties-rule','同一批东西能换一种分法吗','点两个盒子中的物品换分组规则，跟踪同一件物品去了哪里。每一轮只按一种特征分。',[C('物品',['餐具和尺','水果卡','彩色片']),C('规则',['第一种','第二种'])],(v,k)=>{
    const groups=[[[0,0,1],[0,1,1]],[[0,0,1],[0,1,0]],[[0,0,1,1],[0,1,0,1]]][v][k],n=[0,0];
    const labels=[[['木制','铁制'],['量长度','舀东西']],[['青色','黄色'],['表面滑','表面粗']],[['红色','蓝色'],['圆形','方形']]][v][k];
    const g=halves(sky,mint)+r(2,j=>barLabel(96+166*j,labels[j],99))+
      groups.map((j,i)=>{const x=96+166*j+(groups.filter(z=>z===j).length===1?0:n[j]++?34:-34);
        return tap(1,1-k,(v===0?i?spoon(x,81,i===1?warm:smoke,.76):at(x,81,ruler(0,0,.72),1,-61):
        v===1?d(x,82,19,i===2?gold:grass,ink,1.3)+(i===1?specks(17,x-12,70,24,24,ink):''):
        i%2?b(x-17,65,34,34,i>1?blue:coral,1):d(x,82,18,i>1?blue:coral))+
        txt(x,129,charName(i),36,deep,12))}).join('');
    return [g,['木尺、木勺、铁勺。','甲青滑、乙青粗、丙黄滑。','四片有两种颜色和两种形状。'][v]+'这次按'+[['材料','用途'],['颜色','表面特点'],['颜色','形状']][v][k]+'分，改变规则后，每一件都要重新判断。',
      '按材料木尺和木勺同组，按用途两把勺同组。水果卡按颜色甲乙同组，按表面特点甲丙同组。分类过程中不能中途换规则。'];
  });
  const rotor=(x,y,a,s=1,c=teal)=>at(x,y,r(3,j=>at(0,0,p('M-3 2Q-11-15 0-35L4-27V-4Z',c,ink,.8),1,120*j))+
    d(0,0,5,gold,deep,1),s,a);
  const coal=(x,y,s=1)=>pebble(x,y,s,night);
  drawLab('science.natural-resources-renewable-and-coal','把形成时间放回资源卡','拖动地层回放条，追踪远古植物到地下煤层的示意。切换到林地，比较可更新资源的生长限制。',[R('过程位置',0,100,66,'%'),C('情境',['煤层','林地'])],(v,k)=>{
    const t=v/100,g=schoolYard()+(!k?
      strata(19,73,322,63)+r(7,j=>t<.35?tree(42+j*45,71,1.22-t*2.2):leafBlade(42+j*45,80+44*(t-.35),.6,76,oak))+
      b(19,70,322,46*t,sand,1)+r(5,i=>l(26,73+i*9*t,331,73+i*9*t,rock,.9))+(v>=35&&v<60?r(7,j=>leafBlade(42+j*45,74+t*46,.57,67,oak)):'')+
      (v>59?b(21,75+43*t,318,8,night,2):'')+barLabel(185,v<35?'远古植物':v<60?'埋藏在地下':'漫长地质过程',139):
      r(5,j=>tree(54+j*61,117,.38+1.51*t))+sunDisk(73,42,14)+barLabel(211,'生长需要时间和条件',158));
    return [g,k?'森林可以更新，但需要时间和适宜环境。过度破坏可能使生物资源无法恢复。':'远古植物被埋藏，经历极漫长的地质变化形成煤。进度只表示先后，人类使用的时间内难以补充。',
      '水、生物、矿产、土壤等是有利用价值的自然资源。煤、石油和天然气属不可再生资源，可再生也不等于取之不尽。'];
  });
  drawLab('science.sustainable-resource-development','开发和复垦各改变了哪一层','拖动开发边界，每格原有一份地下资源。试着复垦，比较地面覆盖和地下剩余量。格数不代表实际储量。',[R('已开采格数',0,10,6,' 格'),C('地表',['开采后','复垦示意'])],(v,k)=>{
    const g=b(17,17,326,122,sky,6)+r(10,j=>{const x=25+j*31,old=j>=v,plant=old||k;
      return b(x,plant?84:109,30,plant?48:23,sand,1)+
        (plant?b(x,79,30,7,leaf,1)+(old?tree(x+15,80,.79):grassBlade(x+15,80,.69)):'')+
        (old?coal(x+14,110,.51):b(x+2,111,26,15,rock,2))})+
        l(25+31*v,43,25+31*v,132,coral,1.6,'4 3')+sliderPoint([25+31*v,79],31)+
        barLabel(113,'地表覆盖 '+(k?10:10-v)+' 格',142,deep,32)+barLabel(266,'余 '+(10-v)+' 份',92,deep,32);
    return [g,'已取走 '+v+' 份，剩余 '+(10-v)+' 份。'+(k?'图中地表重新覆盖植被，地下煤层没有恢复，实际复垦还需监测。':'开采可能扰动土地，造成污染和水土流失。'),
      '煤有供能、炼焦和生产化工材料等用途。露天或地下开采都需权衡储量、用途、环境与后代需要，考虑复垦、减排、提效和替代能源。'];
  });
  drawLab('science.read-energy-source-versus-device','有叶轮的设备都靠风吗','拖动运行进度，看能量从哪里来、经过什么装置。换一台设备时，检查能源名称是否也改变。',[R('演示进度',0,100,42,'%'),C('来源',['风能','水能','太阳能','地热能']),C('设备',['原设备','更新后'])],(v,k,z)=>{
    const c=z?blue:jade,g=b(17,17,326,122,ice,8)+
      [wind(57,77),r(3,i=>swell(33,69+i*10,3,river)),sunDisk(56,76,20),strata(27,56,63,37)+arrow([60,99],[60,63],coral)][k]+
      arrow([97,77],[125,77],deep)+arrow([222,77],[256,77],deep)+
      [l(173,73,173,112,grey,5)+rotor(173,68,v*2,.83,c),
       d(173,74,32,water,deep,2)+rotor(173,74,v*2,.91,c),
       at(175,79,b(-35,-19,70,39,c,2)+r(5,i=>l(-30+i*15,-18,-30+i*15,18,paper,.8))+l(-35,0,35,0,paper,1),1,-14),
       wire([[148,100],[148,54],[160,54],[160,98],[172,98],[172,54],[184,54],[184,98],[196,98],[196,54]],c,4)][k]+
      (k===3?r(3,j=>stroked('M'+(274+13*j)+' 96q-11-8 0-15t0-15',orange,3)):lamp(292,72,true))+
      r(2,i=>d(97+i*125+v*.27,77,4,gold,ink,.8))+
      barLabel(58,['风能','水能','太阳能','地热能'][k],79,ink,124)+barLabel(174,['风力机组','水轮机组','光伏板','换热器'][k],104,c,124)+barLabel(294,k===3?'供热':'用电',67,ink,124);
    return [g,['气流驱动风力发电机组。','流动的水驱动水轮机组。','太阳辐射是能源，光伏板把能量转成电能供小灯使用。','地下热源供热，换热器属于设备。'][k]+
      (z?'更换了同类设备，能源仍相同。':'图中速度不表示能量大小。'),
      '看输入的来源区分能源和装置。风力机和水轮机都有叶轮，但利用的能源不同。太阳灶利用太阳能，燃煤锅炉利用煤。'];
  });
  drawLab('science.radiation-applications-and-safety-evidence','读出的是电量，还是一张检测图','沿已公开的应用示意核对最终交付物。点记录切换能量转换、检测信息和研究目标，不涉及设备操作。',[R('流程节点',1,4,3),C('资料',['发电记录','检测记录','研究目标'])],(v,k)=>{
    const labels=[['释放热量','蒸汽作用','机械转动','电能'],['检测对象','辐射信号','仪器记录','检测信息'],['提出问题','设定目标','等待记录','尚未核实']][k];
    const g=b(17,17,326,122,ice,8)+r(4,j=>{const x=57+81*j;
      const obj=k===0?[r(3,i=>stroked('M'+(x-12+i*12)+' 84q-9-9 0-18t0-18',orange,2.7)),cloud(x,74,1.3),rotor(x,66,15*v,.73),lamp(x,64,true)][j]:
        k===1?[pebble(x,67,1.01),r(3,i=>arcPath([x-18,66],11+9*i,-46,46,blue,2)),b(x-22,50,44,35,blue,3)+l(x-15,68,x+15,68,gold,2),
          b(x-22,45,44,42,glass,3)+wire([[x-17,76],[x-8,59],[x,65],[x+11,50],[x+16,70]],jade,1.8)][j]:
        d(x,64,20,paper,rock,1)+txt(x,71,j<2?'议':'？',27,deep,18);
      return tap(0,j+1,(j<3?arrow([x+27,66],[x+49,66],grey):'')+shade(j<v?1:.33,obj)+tile(x-37,100,74,28,labels[j],v===j+1?gold:paper,ink,13))});
    return [g,'当前核对“'+labels[v-1]+'”。'+['供电用途看能量转换，汽轮机带动发电机把机械能转成电能。','检测用途看仪器得到的信息，不能把它写成发了多少电。','研究目标不等于已经交付的电量或已核实的检测结果。'][k],
      '区分发电、检测与研究目标。实际用途和安全审查应分别核对，场景适用性及防护由专业人员评估。'];
  });
  drawLab('science.technology-social-impact-and-privacy-tradeoff','数字服务能接入，人人都在用吗','拖动试点记录里的设备人数。比较两种已达到借还目标的设计，或切换线下服务。每人图标代表一人，数据仅用于讨论。',[R('有设备的人数',0,10,7,' 人'),C('方案',['借书码','持续采集人脸']),C('服务',['仅限自带设备','另有柜台'])],(v,k,z)=>{
    const n=z?10:v,g=b(17,17,326,122,ice,7)+r(10,j=>{const x=35+32*j;
      return tap(0,j+1,person(x,93,j<v?teal:z?blue:grey,.95)+(j<v?b(x-13,62,6,11,night,1):'')+
        d(x,103,5,j<n?jade:paper,ink,.9))})+
      barLabel(101,k?'额外采集人脸':'使用借书码',139)+barLabel(268,'可用 '+n+' 人',110)+
      sliderPoint([24+31*v,124],31);
    return [g,'本例提供接入机会 '+n+' 人，尚缺实际使用记录。'+(k?'持续采集更多信息，需先说明必要性。':'借书码已经达标，仍要交代记录如何处理。')+(z?'柜台给无设备者另一种选择。':'核对无设备者能否获得同样服务。'),
      '技术影响要看实际用途、覆盖和代价。比较方案应保留相同时间、人群和服务口径。能达标时优先选少收集资料的方案。'];
  });
  drawLab('science.trace-ore-to-steel-and-finished-product','从桥件倒查到哪一批矿石','点批号，沿已核实的领用链向前追溯。撤掉成品领用单，看哪一段不能再确认。',[C('追溯到',['桥件 P','钢材 S','炼铁 B','矿石 M']),C('资料',['领用单在','缺领用单'])],(v,k)=>{
    const g=b(17,17,326,122,sky,7)+r(4,i=>{const x=58+i*81,c=k&&i?grey:i<=v?jade:blue;
      const art=[p('M-25 17V-14H25V17H18Q0-25-18 17Z',deep),
        p('M-24-16H24V-9H5V9H24V16H-24V9H-5V-9H-24Z',grey,deep,1.2),
        p('M-25 14L-16-12H17L24 14Z',muted,deep,1.2),pebble(0,0,.9)][i];
      return tap(0,i,at(x,65,art)+tile(x-31,98,62,28,['构件 P','钢材 S','铁批 B','矿石 M'][i],i===v?gold:paper,ink,13))+
        (i<3?k&&i===0?txt(x+40,70,'？',24,clay,18):arrow([x+27,65],[x+55,65],c):'')});
    return [g,k&&v?'成品 P 与钢材 S 的领用单缺失。即使知道工厂相同，也不能确认 P 用了 S。':
      '可核实路径为 '+['P','S','B','M'].slice(0,v+1).join(' → ')+'。'+['还需核对安装部位验收单。','钢材加工成构件与取得钢材是两个环节。','原铁批经进一步加工得到钢材。','矿石是此档案链的原料起点。'][v],
      '题给完整链为 P → S → B → M。合格钢轨月产 400 根增至 600 根、成本下降能支持供给改善，实际采购增长还可能受到新线路需求影响。'];
  });
  // Diagram positions are a reading aid for supplied observations, not timings.
  const fringe=(x,y,v)=>at(x,y,r(66,j=>{
    const a=360*j/66,X=105*cos(a),Y=43*sin(a);
    return seg([X,Y],[X+10*cos(a)+2*sin(v*4+j*26),Y+8*sin(a)],teal,1.45);
  }));
  const onion=(x,y,s=1)=>at(x,y,r(3,j=>r(3,i=>{const x=i*44-44,y=j*30-30;
    return b(x-22,y-15,44,30,j===1&&i===1?gold:lime,4,jade,1.35)+oval(x+12,y,5,6,teal,jade,.8)})),s);
  drawLab('science.junior-single-cell-life-record','一枚细胞，能独立完成哪些活动','点图中的金色观察区或拖动进度。依次追踪录像里的摄食、移动与排出，再比较洋葱表皮。仅为事件示意。',[R('事件进度',0,100,28,'%'),C('观察对象',['草履虫','洋葱表皮'])],(v,k)=>{
    const x=154+Math.max(0,Math.min(44,v-28)),A=[x-38,121],B=[x-24,98],P=mix(A,B,Math.min(v/28,1));
    const g=b(17,17,326,122,snow,7)+(k?
      onion(128,76,1.15)+caption([126,76],270,54,'表皮细胞',deep,91)+barLabel(270,'属于植株',91,deep,99):
      fringe(x,77,v)+oval(x,77,105,43,glass,deep,2)+oval(x,77,99,38,'#b8eee2',jade,.9)+
      r(47,j=>{const a=j*49,r1=19+j*31%73;return d(x+r1*cos(a),77+.38*r1*sin(a),1+j%2,'#78b6ad')})+
      oval(x-5,67,21,12,plumice,plum,1.4)+d(x+17,76,4,plum)+
      r(2,j=>at(x+(j?67:-75),71,oval(0,0,7,7,snow,teal,1)+r(8,i=>seg(polar([0,0],7,i*45),polar([0,0],14,i*45),teal,1.4))))+
      p('M'+(x-48)+' 117q3-27 33-23l-8 27Z',snow,teal,1.6)+
      r(4,i=>oval(x+12*i,95+5*sin(i*140),4.8,4.8,sky,teal,1.1))+
      (v<=28?d(...P,4.7,ochre):'')+(v>=72?d(x+65+(v-72)*1.64,102+v*.21,4,clay):'')+
      target(0,v,18,[x-32,106],14)+target(0,v,53,[x+64,46],14)+target(0,v,91,[x+65,105],15)+
      barLabel(185,v<29?'摄取食物':v<72?'纤毛摆动和移动':'排出残渣',147,deep,27));
    return [g,k?'金色这一枚是洋葱表皮的一部分。只看到一个细胞，不能就把它当成完整的单细胞生物。':
      (v<29?'追踪食物进入个体的记录。':v<72?'体表纤毛摆动，个体位置改变。':'个体可排出未消化的残渣。')+'三段记录来自同一个草履虫，图示进度不表示真实时长。',
      '草履虫的一个细胞就是完整个体，可以进行多种生命活动。洋葱表皮细胞属于多细胞植物的一部分。'];
  });
  const torso=(x,y,s=1)=>at(x,y,
    p('M-22-65Q-35-57-27-43L-24-34L-13-31L-15-20L-40-10L-31 59H30L40-10L14-20L10-36Q25-49 7-65Z',chalk,rock,1.35)+
    d(-19,-52,2.8,ink)+l(-26,-40,-10,-40,rasp,2.2)+
    stroked('M-10-40H0V-1',rasp,5)+
    p('M-1-6Q24-18 23 3Q20 18-13 12V6Q1 8-1-6Z',pink,rasp,1.2)+
    stroked('M-11 6V19H17Q26 22 18 27H-16Q-26 31-16 36H17Q26 40 17 45H-13V51',orange,5),s);
  drawLab('science.junior-digestion-and-absorption','从口腔追到小肠，哪一步是化学变化','沿消化道示意拖动金点，比较颗粒变小、产物种类变化和吸收。右窗可切换题给对照记录。',[R('路线位置',0,100,70,'%'),C('右窗',['食物去向','酶作用的对照'])],(v,k)=>{
    const pts=[[64,40],[87,40],[87,75],[99,82],[76,86],[76,97],[105,97],[105,105],[70,105],[70,114],[104,114],[104,123],[74,123]];
    const pos=[0,12,26,33,39,43,51,55,65,69,79,83,100];
    const g=halves(sky,ice)+torso(87,79,.97)+coursePoint(pts,pos,v)+
      (k?barLabel(264,'同温 · 同量淀粉',127)+tile(199,55,127,25,'甲 · 产物增多',mint,ink,13)+tile(199,86,127,25,'乙 · 未见同样增加',sun,ink,12):
      barLabel(263,v<13?'口腔':v<28?'食管':v<43?'胃':'小肠',88)+
      (v<43?r(3,j=>r(4,i=>d(226+j*(v<6?15:31)+i%2*12,65+24*(v<6?.5:1)*Math.floor(i/2),5.8,gold,clay,.8))):
        l(287,47,287,114,coral,7)+r(8,j=>d(218+6*j+(v-43)*.65,58+j%3*21,4,jade))+arrow([239,111],[287,111],blue))+
      barLabel(263,v<43?'大小可改变':'吸收进入体内',118,deep,126));
    return [g,k?'原记录中，甲有有效淀粉酶，乙只有水，其他条件相同。仅甲检出更多分解产物，支持酶对特定物质分解的作用。':
      v<13?'咀嚼能把食物颗粒变小。口腔也可以开始化学消化，仅凭颗粒大小还不能证实产物改变。':
      v<43?'金点只表示消化道中的位置。化学变化要另看分解产物的证据。':'许多消化产物在小肠被吸收。右侧用少量符号示意通过肠壁的方向。',
      '咀嚼改变颗粒大小。有效酶组比对照组有更多分解产物，是酶促化学变化的证据。不少消化产物在小肠被吸收。'];
  });
  drawLab('science.junior-immune-memory','挡在外面，还是形成了记忆','点下方场景，拖动进度看示意。只比较三种防御概念，图标数量和时间均不代表真实测量。',[R('图示进度',0,100,62,'%'),C('场景',['完整皮肤','自身应答','现成抗体'])],(v,k)=>{
    const y=36+Math.min(v,60)*.51,n=k===1?Math.floor(v/22):4;
    const g=b(17,17,326,122,snow,7)+(!k?
      r(3,j=>r(10,i=>b(25+31*i,78+18*j,32,18,j?warm:rose,7,clay,1)))+
      r(5,i=>{const x=59+i*59;return i%2?d(x,y,8,blue):polygon([[x,y-8],[x+8,y+7],[x-8,y+7]],teal,jade,1)})+
      barLabel(181,'完整的表面屏障',136,ink,119):
      d(78,79,32,k===1?glass:ice,blue,1.5)+barLabel(78,k===1?'自身':'外来',53,deep,79)+arrow([120,79],[164,79],jade)+
      r(n,i=>at((k===1?186:145+v*.41)+i*32,77,stroked('M-9-12L0 0L9-12M0 0V16',plum,4)))+
      barLabel(237,k===1?'逐步建立应答':'外来抗体示意',138,deep,38)+
      barLabel(227,k===1&&v>=75?'可形成免疫记忆':k===1?'自身参与':'不等于自身建立',149,deep,118));
    return [g,['完整皮肤能阻挡多种外来物，属于非特异性防御。','题中接种后由自身逐渐产生针对特定抗原的免疫应答，涉及特异性免疫。','直接获得现成抗体，和自身逐渐建立应答的来源不同。'][k],
      '核对防御发生的方式。人工主动免疫强调受种者自身建立应答和形成记忆，不能仅看图中有没有抗体。'];
  });
  const beetle=(x,y,t,s=1)=>at(x,y,stroked('M-11-11L-6-4H6L11-11M-12 3H12M-11 13L-5 7H5L11 13M-8-15L0-10L8-15',ink,1.4)+
    oval(0,1,7,12,oak)+glint(0,-9,5.6)+
    (t?r(2,i=>at(i?3:-3,-5,oval(0,t*4,4,4*t+1,t===2?water:warm,deep,.65),1,i?-26:26)):'')+
    r(3,j=>l(-3,2+j*3,3,2+j*3,rock,.9)),s);
  const fir=(x,y,h=60,c=jade)=>at(x,y,
    stroked('M0 0V-75',oak,3.4)+r(8,i=>at(0,-14-i*8,r(2,j=>{
      const f=j?1:-1,u=f*(27-i*3);
      return l(0,-6,u,7,c,2.6)+r(6,m=>l(m*u/6,-6+m*13/6,m*u/6+f*4,-10+m*13/6,leaf,1.8));
    }))),h/76);
  const grain=(x,y,h=1)=>at(x,y,
    stroked('M0 0Q-2-24 4-53M-1-21Q-3-31-10-36M1-14Q4-29 13-30',jade,2)+
    r(5,j=>at(4,-45-j*4,oval(-2,0,2.4,4,ochreLight,ochre,.65)+oval(3,0,2,4,gold,ochre,.65))),h);
  const fish=(x,y,s=1,spread=1,c=orange)=>at(x,y,
    p('M17 0L39 '+(-19*spread)+' Q29 0 39 '+(19*spread)+'Z',gold,ochre,1.4)+p('M-15-7Q-2-25 9-11ZM-6 12L4 21L9 8Z',orange,clay,1.2)+
    oval(-3,0,25,14,c,ochre,1.3)+p('M-1 0L10 10L14 3Z',gold,ochre,.8)+
    glint(-18,-4,4)+stroked('M-10-10Q-3 0-10 10',clay,1.2),s);
  const ant=(x,y,s=1)=>at(x,y,r(3,j=>oval(-7+8*j,0,5-j*.5,4+j*.2,oak))+r(3,j=>stroked('M'+(j*4-7)+'-6l3 6l-3 6',oak,1.3))+
    stroked('M-10 0L-16-6M-10-1L-16 2',ink,1.2),s);
  const caterpillar=(x,y,s=1)=>at(x,y,r(6,j=>oval(8*j-20,3*sin(50*j),6,7,chalk,muted,1))+glint(-23,-1,2.6),s);
  const traceFossil=(x,y,s=1)=>at(x,y,stroked('M-22 10Q-23-8-10-13Q13-20 16-3Q17 14-2 14Q-13 10-10 1Q-6-8 4-3T0 5',oak,3)+
    r(8,i=>seg(polar([0,0],14,23*i-99),polar([0,0],19,23*i-105),clay,1.6)),s);
  const longNeck=(body='#5caba3')=>p('M35 45Q29 40 38 36Q45 30 51 38C67 60 81 69 102 69Q131 59 148 72Q163 81 209 87Q177 89 143 85L143 110H133L129 93Q116 96 105 92L101 110H92L95 85C75 77 57 56 47 45Z',body,deep,1.5)+
    p('M54 48Q75 70 99 74L98 81Q77 76 54 48Z',lime)+glint(44,38,2)+r(5,i=>d(106+i*7,74+i%2*4,2,'#b9e1cd'));
  const ape=(x,y,s=1)=>at(x,y,
    stroked('M-6-2Q-35-8-32-35M7-2Q27-8 31-35',clay,11)+
    oval(0,8,18,25,'#af532a',oak,1.4)+stroked('M-10 19Q-25 20-12 36M9 19Q25 21 13 36',oak,9)+
    d(0,-12,18,'#b84f28',oak,1)+oval(0,-10,13,14,'#5e413a')+
    oval(0,-3,11,7,'#c88b62')+l(-5,-3,4,-3,oak,1.3)+glint(-6,-14,3)+glint(6,-14,3),s);
  const snail=(x,y,s=1)=>at(x,y,stroked('M-16 7Q0 12 19 2L15-7L10-8M18 3L21-8',jade,3.5)+oval(-1,-2,12,12,ochreLight,clay,1.4)+
    p('M6 5Q-8 8-9-3Q-5-14 2-9Q9-2 0 0L-3-3','none',clay,1.4),s);
  const foot=(x,y,s=1,a=0)=>at(x,y,oval(0,2,9,9,oak)+r(3,i=>oval(i*8-8,-7-(i%2)*5,3.4,4,oak)),s,a);
  const poolEdge=()=>b(17,17,326,122,sky,6)+p('M17 69Q118 63 183 70T343 68V138H17Z',water)+swell(29,87,4)+swell(241,105,5);
  const penguin=(x,y,s=1)=>at(x,y,p('M-11-16Q-23-18-23 18Q-14 17-8 2ZM13-17Q28-10 25 16L11 4Z',night)+
    oval(0,1,17,31,night)+oval(2,7,13,22,paper)+d(0,-25,15,night)+glint(6,-27,3,paper)+p('M10-25L25-21L9-19Z',gold)+
    oval(-7,30,8,3,orange)+oval(9,30,8,3,orange),s);
  drawLab('science.animal-environment-adaptation-and-season','迁徙的鸟和留鸟有什么不同','拖动季节记录，追踪两种鸟的位置，再切换到企鹅和鱼的结构。位置变化只表现题给的季节行为。',[R('入冬进程',0,100,63,'%'),C('观察',['两种鸟','企鹅','鱼鳃'])],(v,k)=>{
    const x=68+2.13*v,g=k===0?
      schoolYard()+b(21,21,137,76,snow,8)+fir(117,113,67)+tree(294,117,1.4)+
      bird(67,94,.75,clay)+wire([[68,58],[281,58]],teal,1.7,'4 4')+
      drag(0,bird(x,58,.87,blue)+d(x,58,19,'transparent'),2.13)+barLabel(69,'留鸟',59,clay,124)+barLabel(247,'候鸟迁往另一地',135):
      k===1?b(17,17,326,122,sky,8)+penguin(89,87,1.28)+flake(135,57)+
        lensLine([109,92],[202,75])+focus(243,79,46)+b(205,89,76,13,warm,2,clay,1)+
        r(7,j=>plumage(218+8*j,81,.55,blue,-19))+barLabel(235,'羽毛与脂肪层',137,deep,126):
        poolEdge()+fish(175,83,1.9)+caption([158,81],82,38,'鳃部示意',deep,90)+
          r(5,j=>d(93+j%2*9,119-(v+j*19)%59,3,paper));
    return [g,['蓝色候鸟随季节换栖息地区，棕色留鸟不作这种迁徙。图中两地并不代表实际路线。','厚脂肪层和紧密羽毛有利于企鹅在寒冷环境中保温。','鱼用鳃呼吸。鸟用肺呼吸，另有气囊。不能把不同环境里的动物都套入同一结构。'][k],
      '形态、呼吸和季节行为都能体现适应。迁徙、冬眠、换毛和储食是不同例子，鸟巢还为育雏提供场所。'];
  });
  drawLab('science.animal-food-trace-direct-evidence','鸟站在果子旁，就算吃过了吗','拖动观察录像。点果子或糕屑跳到嘴接触食物的一帧，分开记录出现、接触和取食。',[R('记录进度',0,100,35,'%'),C('片段',['鸟和果','蚂蚁和糕屑','叶片咬痕'])],(v,k)=>{
    const x=79+Math.min(1,v/62)*119,t=Math.max(0,Math.min((v-62)/28,1));
    const g=schoolYard()+(k===0?leafBlade(265,106,.9,52)+
      drag(0,bird(x,90,1.37,blue),1.92)+(t<1?tap(0,62,d(232-18*t,81-2*t,7,rasp,ink,1)+d(232,82,22,'transparent')):'')+
      d(252,91,7,rasp)+d(271,82,7,rasp):
      k===1?drag(0,at(x,99,'<g transform="scale(-1 1)">'+ant(0,0,1.9)+'</g>'),1.92)+tap(0,62,b(221,92,11,9,ochreLight,1)+d(225,98,18,'transparent')):
      beetle(x,89,1,1.6)+leafBlade(247,116,2.4,24)+d(287,78,9,sky))+
      barLabel(173,k===2?'虫在附近':v<62?'靠近':k===1?'接触糕屑':v<90?'啄起一颗':'画面记录吞食',159);
    return [g,k===2?'叶上有缺口，虫在附近。缺少实际取食记录，不能确定咬痕由它造成。':v<62?'只记录接近食物，还没有看到取食动作。':k===1?'蚂蚁用嘴碰取糕屑，比走到果皮旁更直接。':v<90?'鸟已经啄起果实，继续看后面的记录。':'连续画面记录这只鸟吞食一颗果。不能推断只吃这一种。',
      '把可见动作、对象和时间留在同一条记录里。一次取食能说明本次行为，仍需在少干扰条件下反复观察。'];
  });
  drawLab('science.junior-habitat-adaptation-observations','水禽划水，脚趾间发生了什么','控制脚蹼张开程度，看同一只脚的轮廓。右图切换观察时长，检查两地记录可否直接比较。',[R('张开程度',0,100,69,'%'),C('两地时长',['10 分与 1 分','各 10 分钟'])],(v,k)=>{
    const angle=9+.42*v,A=[99,54],B=polar(A,71,90-angle),D=polar(A,71,90+angle);
    const g=halves(water,ice)+r(3,i=>swell(34,41+35*i,7))+l(99,29,...A,orange,7)+
      polygon([A,B,[99,124],D],gold,ochre,1.1)+[B,[99,124],D].map(P=>seg(A,P,orange,4)).join('')+
      waypoints(rangeN(101).map(i=>polar(A,71,81-.42*i)),rangeN(101),gripAt(B))+
      barLabel(263,'观察时长 · 分',128)+r(2,i=>{const n=i&&!k?1:10;
        return txt(206,68+i*42,charName(i),24,ink,12)+b(220,54+i*42,10*n,17,i?teal:blue,3)+txt(267,85+i*42,n,54,ink,11)});
    return [g,'蹼连接脚趾，张开后能增大划水的有效面积。把水中划动的动作、环境和结构一起记。'+(k?'两区观察时长相同，还要核对天气、时段和遮蔽。':'观察时长不同，不能把计数直接比较。'),
      '同样的方法和时长便于比较。记录时把条件、结构与动作分开，某一时段没看见不等于当地不存在。'];
  });
  drawLab('science.track-without-seeing-animal','追踪足印，能叫出动物的名字吗','拖动观察窗，核对脚印、羽毛和空巢附近连续出现的线索。没有看见动物时只记录实际痕迹。',[R('观察进度',0,100,43,'%'),C('线索',['脚印','羽毛','空巢'])],(v,k)=>{
    const x=52+2.53*v;
    const g=schoolYard()+(k===0?b(38,43,277,70,sand,8)+
      r(6,i=>shade(i*48+55<x+28?.9:0,foot(55+i*48,72+i%2*19,1.12,70))):
      k===1?tree(78,109,1.7)+plumage(92,110,.66,blue,-47)+wind(168,41)+plumage(93+2.1*v,108,.77,grey,64):
        oval(261,97,51,18,oak)+r(7,j=>l(223+j*11,107,241+j*10,87,sand,2))+
        (v>=46?bird(110+2.58*(v-46),84,1.15,orange):''))+
      drag(0,b(x-22,30,44,90,'#ffffff14',4,ochre,2),2.53)+sliderPoint([x,121],2.53);
    return [g,[v<12?'只见一个模糊足印，动物种类未知。':'同一区域的连续足印可作为动物可能来过的线索，先记位置、轮廓和大小。','羽毛被风吹动，说明落在哪里与鸟在哪里可能不同。',v<46?'目前只看到空巢。':'连续记录中出现了鸡。'+(v<95?'继续看它走向哪里。':'今天看到鸡走进巢，是更直接的证据。')][k],
      '看见足印、羽毛、巢与亲眼看见动物是不同记录。先画形状、写地点，再用后续观察核对。'];
  });
  const dinosaurBones=()=>wire([[40,40],[53,43],[68,60],[93,75],[128,74],[155,79],[199,87]],paper,3)+
    r(8,i=>stroked('M'+(92+6*i)+' 74q6 10 0 16',paper,1.5))+l(98,79,96,107,paper,3)+l(132,75,138,107,paper,3);
  drawLab('science.distinguish-fossil-evidence-from-reconstruction-detail','恐龙涂成什么颜色，骨头能告诉我们吗','点骨架、皮肤印痕或上色图层。改变复原色，检查图里的骨架和局部纹路是否也变了。图像为证据类型示意。',[C('证据',['骨架','局部印痕','上色推测']),C('复原色',['绿色','棕色'])],(v,k)=>{
    const g=b(17,17,202,122,sky,7)+longNeck(v===0?grey:k?'#bb7849':leaf)+
      (v===0?dinosaurBones():v===1?r(3,j=>d(119+j*5,85,2,oak)):'')+
      target(0,v,0,[74,64],14)+target(0,v,1,[125,81],13)+
      tap(0,2,barLabel(118,k?'预览棕色':'预览绿色',86,deep,125))+
      b(225,17,117,122,ice,8)+barLabel(282,['对照轮廓','只见局部','颜色另查'][v],101)+
      [at(207,43,shade(.83,longNeck(rock))+dinosaurBones(),.63),
        focus(282,88,37)+r(4,i=>r(4,j=>d(260+i*14,67+j*14,5.6,warm,rock,1))),
        r(2,i=>tap(1,i,d(260+i*46,81,18,i?'#bb7849':leaf,k===i?ink:paper,2)))][v];
    return [g,['骨架可以帮助确定画中身体的大致轮廓，不能决定整只动物的花纹和颜色。','一小片保存下的表面纹理，只支持该位置留下过这样的痕迹。','两种上色方案沿用同一个轮廓。参照现代动物的颜色只是一种复原设想。'][v],
      '核对原件上的痕迹先看化石照片。复原图应分别交代骨架、皮肤印痕和推测颜色的依据。'];
  });
  drawLab('science.junior-origin-versus-evolution','从地层读变化，还是从环境找线索','上下拖动岩层标记，比较保存的外形。另看早期环境模型。假设地层连续且未倒转，图中图案不代表祖先关系。',[R('所选层位',1,4,2),C('问题',['已有生物变化','早期环境'])],(v,k)=>{
    const y=132-v*25,g=k?
      darkSky()+d(108,81,47,rock)+p('M66 89Q109 60 146 82L125 95L122 117L94 99Z',orange)+
      cloud(92,55,.9)+cloud(135,60,.66)+r(4,j=>l(194+j*34,54,191+j*34,64,water,2))+
      barLabel(262,'环境模型',114,deep,95)+barLabel(262,'未记具体生物',123,ink,124):
      strata(22,20,165,100)+r(4,j=>r(3,i=>j===0?clam(44+i*58,33,.63):j===1?traceFossil(48+i*58,57,.45):
        j===2?leafBlade(45+i*58,92,.55,44,clay):oval(49+i*58,107,11,6,glass,clay,1)))+
      drag(0,b(19,y-12,171,24,'transparent',4,deep,2.5)+d(188,y,9,gold,ink,1.3),-25,true)+
      b(205,17,136,122,ice,7)+barLabel(272,'自下第 '+v+' 层',110,deep,34)+
      [oval(271,86,36,21,glass,clay,2),leafBlade(255,113,1.87,35,clay),traceFossil(273,82,1.59),clam(274,89,2.15)][v-1];
    return [g,k?'早期环境模型提供生命起源讨论的条件线索，不能直接证明已经出现生命。':'地层中的化石记录的是已经存在过的生物。按层位可以比较不同年代的形态，不能直接把上下两件标本连成祖孙。',
      '化石与地层为生物演化的先后提供证据，生命如何起源需要讨论早期环境和其他线索。'];
  });
  const growing=(x,y,u)=>at(x,y,l(0,0,0,-15-46*u,jade,3)+leafBlade(0,-7,.56,-66)+leafBlade(0,-12,.53,56)+
    r(Math.floor(u*4),i=>leafBlade(0,-20-i*10,.55,i%2?47:-62)));
  drawLab('science.living-growth-multiple-evidence','过几天，再看同一株草','拖动日记页看草长出新叶。再换成鸭子或玩具车，比较同一参照尺下的变化。图中天数和大小为示例。',[R('第几天',1,7,5,' 天'),C('对象',['草','小鸭','玩具车'])],(v,k)=>{
    const u=(v-1)/6,g=halves(sky,sky)+r(2,j=>{
      const t=j?u:0,x=98+j*166;
      return b(x-78,104,156,32,grass,3)+r(6,i=>l(x-61,102-13*i,x-51,102-13*i,ink,1.2))+l(x-61,102,x-61,37,ink,1.1)+
        [growing(x,107,t),bird(x,96-17*t,.8+.94*t,gold,orange),bus(x-28+57*t,101,teal)][k]+
        txt(x,129,'第 '+(j?v:1)+' 天',104,deep,12)});
    return [g,[v===1?'两边是同一天，先看起初叶片。':'同一株草的茎长高了。'+(u>=.25?'还长出新叶，比较移动更有力。':'再过几日核对叶片。'),
      '对照同一只小鸭、同一把尺。体形和翅膀的变化可作为生长记录。','小车位置变了，轮子能转，但没有自身长出新结构的记录。'][k],
      '生长、进食、运动、繁殖等可从多次记录综合判断。暂时不动的种子仍可能有生命，一次没见进食不能推出从不进食。'];
  });
  drawLab('science.living-versus-nonliving-evidence','落叶和树上的叶子一样吗','点花坛中的六个对象，看它们现在的生命活动线索。切换到两周后，再比较同一株草。',[C('时间',['起初','两周后']),C('观察对象',['草','石头','黏土','蚂蚁','落叶','蜗牛'])],(v,k)=>{
    const loc=[[57,79],[110,98],[164,100],[216,92],[261,94],[307,99]];
    const g=schoolYard()+growing(56,104,v)+pebble(110,100,.84)+oval(164,99,18,12,warm,clay,1.2)+ant(216,94,1.27)+leafBlade(249,104,.87,61,ochreLight)+snail(308,96,1.18)+b(20,117,320,20,mint,2)+
      r(6,j=>tap(1,j,d(...loc[j],20,'transparent',k===j?ochre:'none',2.2)+txt(loc[j][0],129,'①②③④⑤⑥'[j],28,ink,15)))+
      barLabel(251,['狗尾草','石头','黏土','蚂蚁','落叶','蜗牛'][k],87);
    return [g,['同一株草两周内长高，出现新叶。','石头不会自己长出器官。','黏土可以被捏成不同形状，没有自身生长的记录。','蚂蚁有取食、运动等生命活动。','按这节课的标准，不再生长的落叶按没有生命归类。长在树上的叶属于植物的一部分。','蜗牛有生长、取食、活动等记录。'][k],
      '本单元按生命活动把①草、④蚂蚁、⑥蜗牛归为有生命。②石头、③黏土和题设⑤落叶归在另一组。'];
  });
  drawLab('science.soil-patch-observation-record','沿着绿地走，分三栏记下所见','拖过观察线。点左下角切换观察日，看看相同范围里这次记到了什么。所有数目只表示示例画面。',[R('观察位置',0,100,80,'%'),C('日期',['第一天','第二天'])],(v,k)=>{
    const data=[[0,tree(48,96,1.37)],[2,pebble(85,98,.65)],[1,butterfly(118,76,.81)],[0,smallStem(160,107,.78)],
      [1,snail(196,103,.79)],[2,pebble(232,97,.61)],[0,l(265,74,265,109,jade,2.4)+leafBlade(265,97,.45,-52)+flower(265,74,.92)],[1,bird(305,81,.84)]];
    const n=[0,0,0],x=26+3.11*v;
    const g=schoolYard()+data.map(([j,a],i)=>{if(k&&i===2)return '';const seen=x>=[48,85,118,160,196,232,265,305][i];
      if(seen)n[j]++;return shade(seen?1:.24,a)}).join('')+
      l(x,23,x,109,ochre,2)+sliderPoint([x,57],3.11)+tap(1,1-k,barLabel(56,k?'次日':'首日',64,ink,125))+
      r(3,i=>barLabel(133+i*82,['植物','动物','其他'][i]+' '+n[i],76,deep,125));
    return [g,'绿地示例记下植物 '+n[0]+' 株、动物 '+n[1]+' 只、其他物体 '+n[2]+' 件。要比较两天先让观察范围一致。',
      '按日期、地点分栏计数并画下所见。不认识的对象先记录位置和样子再核实。一次未见不代表不存在，应在相近时段和条件下多次观察。'];
  });
  const canopy=(x,y,s=1)=>at(x,y,oval(0,0,15,12,leaf,jade,1.4)+d(1,-1,4,grass)+l(0,0,10,-9,jade,1.3),s);
  drawLab('science.ecosystem-model-inputs-borders','把观察边界向外拉','拖动右边框，依次把灯、蓄水桶和供能端画入范围。看跨过虚线的箭头。图示种植架与盖好的透明盒是两个例子。',[R('边界位置',0,2,0,' 格'),C('示例',['种植架','透明盒'])],(v,k)=>{
    const x=161+80*v;
    const g=b(17,17,326,122,ice,7)+b(43,57,96,62,glass,5,deep,1.2)+b(44,101,94,17,sand,1)+
      smallStem(94,106,.78)+
      (k?b(36,52,109,9,muted,3)+sunDisk(210,54,20)+arrow([183,54],[119,76],ochre)+
        arrow([121,94],[202,94],coral)+barLabel(282,'热量可交换',93,deep,95):
        lamp(200,52,true)+arrow([175,56],[104,72],ochre)+
        b(188,85,36,32,water,3,deep,1)+wire([[93,112],[95,125],[199,125],[199,117]],blue,2)+
        arrow([187,101],[115,101],blue)+arrow([269,51],[227,51],ochre)+barLabel(290,'供能',56,ink,30)+
        drop([282,88],blue,.82)+arrow([268,97],[232,97],river)+arrow([20,91],[65,91],jade))+
      wire([[35,134],[35,24],[x,24],[x,134],[35,134]],teal,2.2,'5 4')+
      sliderPoint([x,77],80)+barLabel(83,'观察范围',88,deep,34);
    return [g,k?'盖子限制某些物质进出，但透明盒仍能透光，也可以与环境传热。判断温度变化要看盒内外记录。':
      ['本框中光照、外桶供水、空气都由框外进入。','灯和水桶已经在框内，供能端、补充水和空气仍在框外。','框内包括示意的供能和补水端。扩大边界不代表装置能永久自给。'][v]+'循环的水和外界输入要分开。',
      '先画研究边界，再逐条核对光、热、空气和水的交换。封盖或局部水回流不等于完全自给。模型仅表示选取的组成。'];
  });
  drawLab('science.introduced-species-impact-evidence','覆盖扩大，能确定只有一个原因吗','拖动四次调查的记录。把有覆盖的位置和未覆盖的比较点并排看。照度为示例相对读数，不是物种预测。',[R('调查序号',1,4,3),C('历史资料',['同法连续记录','只留本次'])],(v,k)=>{
    const n=[1,3,5,7][v-1],light=[86,72,55,37][v-1],base=[91,89,91,88][v-1];
    const g=poolEdge()+l(178,21,178,137,deep,2,'5 4')+
      r(2,i=>{const x=100+i*159;return r(4,j=>grassBlade(x-36+j*25,126,1.1))+r(3,j=>arrow([x-36+j*37,42],[x-36+j*37,96],i?gold:ochre,'3 4'))+
        barLabel(x,(i?'未覆盖':'有覆盖')+(k?' · 单次':' · 连续'),146,deep,31)+barLabel(x,'相对照度 '+(i?base:light),117,deep,126)})+
      r(n,j=>canopy(41+19*j,68,.86));
    return [g,k?'当前记录只能说明本次见到覆盖物，不能补写它从哪里来或过去绝对没有。':
      '第 '+v+' 次，有覆盖点读数 '+light+'，未覆盖点 '+base+'。'+(v===1?'需要后续同法调查。':'示例中覆盖增加时下方读数降低，还应查其他环境条件是否改变。'),
      '首先核对物种来源和调查缺口，再看长期数量、本地生物变化与可比点记录。一次发现不等于已经确认入侵影响。'];
  });
  drawLab('science.junior-ecosystem-boundary-and-roles','清走的落叶还在果园里吗','向右拖动边界上的运出数量。点果树、昆虫或土层，查看各自角色。每片叶代表一份示意材料。',[R('运出落叶',0,6,2,' 片'),C('角色',['生产者','消费者','分解者'])],(v,k)=>{
    const g=schoolYard()+tree(79,103,1.67)+sunDisk(149,46,15)+drop([195,61],river,.64)+
      tap(1,1,caterpillar(126,78,.97))+b(20,112,208,24,sand,2)+
      r(6,i=>{const x=32+i*31,leave=i<v;
        return leafBlade(leave?266+i%3*24:x,leave?93+27*Math.floor(i/3):111,.49,46,ochreLight)})+
      r(5,j=>oval(51+j*31,126,5,2.8,clay))+
      wire([[22,21],[232,21],[232,138],[22,138],[22,21]],jade,1.8,'5 4')+
      arrow([211,70],[265,70],clay)+sliderPoint([32+31*v,105],31)+barLabel(285,'园外 '+v+' 份',92)+
      target(1,k,0,[78,61],14)+target(1,k,1,[125,78],16)+target(1,k,2,[138,125],11);
    return [g,'图中园内还留 '+(6-v)+' 份，运出 '+v+' 份。'+['果树利用光等条件制造有机物，是生产者。','食叶昆虫从植物获得食物，是消费者。','土中分解者可分解枯叶，部分物质回到土壤。运出部分不能重复计入园内。'][k],
      '生态系统清单包括生物和非生物环境。解释物质去向，要把园内分解和跨边界运出的部分分开。'];
  });
  drawLab('science.population-community-and-ecosystem-boundaries','框住东池，要数谁','点田螺、鱼或水面，换一个研究层次。切换东池和两池区域，核对同种田螺的画面计数。图中只示意部分生物。',[C('层次',['同种田螺','生物群落','生态系统']),C('区域',['仅东池','东池与西池'])],(v,k)=>{
    const g=b(17,17,326,122,lime,8)+r(2,j=>{const x=99+163*j,m=j===1||k;
      return shade(m?1:.34,
        tap(0,2,oval(x,84,72,48,v===2?water:sky,deep,1.4))+barLabel(x,j?'东池':'西池',68,ink,32)+
        tap(0,0,r(j?3:2,i=>snail(x-34+i*31,106,.78)))+
        tap(0,1,shade(v?1:.21,fish(x+4,72,.71)+grassBlade(x-39,92,1.4)+canopy(x+29,54,.51)))+
        (v===2?tap(0,2,sunDisk(x+55,38,11)+arrow([x+40,47],[x-21,70],ochre,'3 4')):''));})+
      b(k?19:184,20,k?322:157,116,'none',7,ochre,2.3);
    return [g,(k?'同时框住两池，画中有 5 只田螺。':'只框东池，画中有 3 只田螺。')+
      ['同一时间区域内同种田螺的全部个体是一个种群，观察数未必是全部。','群落还包括其他生物种群，可以结合证据研究取食、竞争等相互作用。','水、光、泥土也要记录。把生物群落与其非生物环境及相互作用结合起来，才到生态系统层次。'][v],
      '先对齐时间与区域。两池总数不能与东池数直接等同。种群看同种全部个体，群落看各生物种群，生态系统还要纳入非生物环境。'];
  });
  const panda=(x,y,s=1)=>at(x,y,oval(-4,5,29,18,paper,ink,1.5)+r(2,i=>oval(-21+30*i,15,7,14,night))+
    d(3,-19,8,night)+d(28,-18,8,night)+oval(15,-4,18,16,paper,ink,1.7)+
    r(2,i=>oval(6+i*17,-7,5,6,ink)+glint(6+i*17,-9,2,paper))+oval(16,3,4,2.5,ink),s);
  drawLab('science.rare-animals-and-protection','两片林地之间，通道起什么作用','拖动大熊猫的路线，切换道路上方有没有生态通道。只看地图上能否连通，不把它当成动物真实活动记录。',[R('尝试通过',0,100,64,'%'),C('林地',['道路分隔','保留通道'])],(v,k)=>{
    const x=61+2.35*(k?v:Math.min(33,v));
    const g=b(17,17,326,122,lime,8)+b(159,18,45,120,muted,1)+l(181,23,181,137,paper,2,'6 6')+
      r(2,j=>r(3,i=>fir(49+j*190+i*39,73,48+i*3)+hillside(33+j*191+i*41,131,3)))+
      (k?b(129,73,105,41,grass,5,jade,1.5)+l(128,94,234,94,paper,1.4,'5 4'):'')+
      drag(0,panda(x,91,.77),2.35)+barLabel(280,k?'通道连通':'道路隔开',99,deep,33);
    return [g,k?'通道把图中两片栖息地连起来。动物是否实际使用、种群是否增加，都要查后续监测。':'道路把两个区域分开，模型中的路线在路边停止。这只是栖息地破碎的一种示例。',
      '栖息地缩小、污染、过度捕猎、繁殖困难等都可能影响珍稀动物。保护区、生态通道和禁止盗猎等措施有助于保护生物多样性。'];
  });
  const potato=(x,y,s=1)=>at(x,y,p('M-30-4Q-15-22 11-16Q31-12 31 4Q28 22-4 15Q-33 11-30-4Z',ochreLight,clay,1.5)+
    r(6,i=>oval(...polar([0,0],i%2?12:7,i*60),2,1.6,clay)),s);
  drawLab('science.junior-plant-reproduction-source','追到幼株连接的起点','拖动叶片下方的观察标记，对照块茎和豌豆两份记录。看外形和看来源，能得到的结论一样吗？',[R('沿植株向下',0,100,61,'%'),C('资料',['含来源','只有叶片'])],(v,k)=>{
    const y=42+v*.61,g=halves(ice,mint)+r(2,i=>{
      const x=i?264:95;
      return smallStem(x,103,1.18)+(k?b(x-55,80,110,48,grey,6)+txt(x,112,'缺图',72,ink,14):
        i?seed(x,106,1.58,leaf)+stroked('M268 111q-7 10 5 17',clay,2):
        potato(x,115,1.11)+d(x,99,4,leaf))+
        drag(0,d(x,y,16,'#ffdf6020',ochre,2.2)+d(x,y,19,'transparent'),.61,true)+
        barLabel(x,k?'幼苗叶片':i?'豌豆 · 种子':'马铃薯 · 块茎',123)});
    return [g,k?'两株叶色相近，来源记录被遮住了。仅据叶色不能推断繁殖方式。':
      v<56?'先看幼株的地上部分，还要向下追踪它从哪里来。':'甲从块茎芽眼长出，利用营养器官。乙由豌豆种子萌发，种子里的胚来自受精卵。',
      '核实新苗是否来自种子，或来自母株的根、茎、叶等部位。外形相同并不能替代来源记录。'];
  });
  drawLab('science.seed-and-vegetative-propagation','根、茎、叶上哪里连着幼株','点不同器官，拖动记录条，追踪题中已有的来源记录。只表示先后，不给具体发育时间。',[R('示意进度',0,100,52,'%'),C('器官',['甘薯的根','月季的茎','叶上幼株','马铃薯块茎'])],(v,k)=>{
    const u=v/100,P=[[98,89],[92,72],[122,82],[101,91]][k];
    const g=halves(sky,ice)+
      [p('M42 116Q46 83 95 87Q127 85 155 121Q124 103 99 120Q62 132 42 116Z',pink,clay,1.3),
        l(68,120,116,24,clay,7)+leafBlade(105,51,.83,67)+leafBlade(82,92,.8,-64),
        leafBlade(48,108,3.29,73),potato(99,110,1.29)][k]+
      (v?smallStem(...P,.84*u):'')+d(...P,5,gold,jade,1)+
      caption(P,254,53,['根部','茎的节点','叶片边缘','芽眼'][k],deep,88)+
      barLabel(263,'营养繁殖',103,ink,91)+barLabel(263,['根','茎','叶','茎'][k],51,jade,120);
    return [g,['甘薯可用根繁殖。','月季扦插利用的是茎。','落地生根的叶片边缘可以形成小植株。','马铃薯块茎属于茎，图中标出芽眼。'][k]+'箭头所连部位帮助核对来源。',
      '种子繁殖有利于传播，后代可有变化。营养繁殖利用根、茎、叶等器官，常可较快保持亲本性状。'];
  });
  drawLab('science.local-plant-use-with-evidence','树荫覆盖了座椅，谁在用呢','拖动日光方向，查看同一座椅与树影的关系。再开关使用记录，区分可能遮阴和有人在此休息。',[R('日光位置',0,100,23,'%'),C('资料',['有座椅使用记录','只有树的照片'])],(v,k)=>{
    const sx=67+v*1.76,cx=157+(157-sx)*.88,covered=Math.abs(cx-210)<62;
    const g=schoolYard()+oval(cx,115,63,15,'#1e596f61')+
      seg([sx,41],[157,79],ochre,1.25,'4 3')+seg([157,79],[cx,115],ochre,1.25,'4 3')+
      tree(157,116,1.73)+drag(0,sunDisk(sx,40,14)+d(sx,40,22,'transparent'),1.76)+
      (k?'':b(181,104,64,6,clay,2)+l(188,110,188,120,oak,3)+l(237,110,237,120,oak,3)+person(210,104,blue,.85))+
      barLabel(280,k?'无记录':covered?'中心在阴影中':'中心在阴影外',111,deep,125);
    return [g,k?'只见树的外形，不能据此填入实际使用情况。':(covered?'在这一位置，图中人物和座椅中心处在树荫里。':'改变日光方向后，座椅中心离开这片示意树荫。')+'比较多处树荫和使用情况要对齐地点、时间和天气。',
      '观察到人在树荫中休息，能支持遮阴用途。访谈、材料标签和现场形态是不同来源。外形相近也需先核对种类。'];
  });
  const flowerCard=(x,y,n,s=1)=>at(x,y,r(n,i=>at(0,0,oval(0,-18,8,14,gold,ochre,.8),1,i*360/n))+d(0,0,8,orange,clay,.8),s);
  drawLab('science.observe-campus-plants-and-check-their-signs','同是黄花，花瓣一样多吗','点一株花，切换整株、放大和登记卡。图中花瓣或裂片数来自教材练习卡，名称和身份须由对应资料核对。',[C('观察层次',['整株','放大','登记卡']),C('对象',['甲','乙'])],(v,k)=>{
    const g=halves(mint,sky)+r(2,j=>{
      const x=j?264:96,n=j?4:6;
      return tap(1,j,(v===0?smallStem(x,112,1.04)+flowerCard(x,50,n,.61):flowerCard(x,70,n,v===1?1.3:.9))+
        tile(x-66,111,132,23,charName(j)+' '+(v===0?'黄色':v===1?n+' 片':j?'连翘':'迎春花'),k===j?gold:paper,ink,13));
    });
    return [g,['两株都有黄花。只有花色和掉落的标牌，不能确定牌子应该挂到哪一株。',k?'卡中乙花有四个花瓣状的裂片。':'卡中甲花有六片花瓣。',k?'原题核对过的乙是连翘。':'原题核对过的甲是迎春花。'][v]+'图中只比较这两张卡的记录。',
      '先给整株编号，保留日期、位置和花、枝、叶等局部特征，再核对登记与图鉴。名称等资料要注明来源，现场开花情况另记。'];
  });
  drawLab('science.photosynthetic-leaf-gas-from-evidence','气泡多，就能认出气体吗','沿着既有照片时间轴拖动。比较受光与遮光，再调出空白记录和同号成分报告。圆点为示例累计计数，图中同一时段。',[R('照片序号',1,5,4),C('对照',['受光和遮光','受光和空白','同编号报告'])],(v,k)=>{
    const counts=[2*v,1+Math.floor(v/3)],g=halves(sky,sky)+r(2,j=>{
      const x=96+j*166,n=counts[j];
      return glassCup(x,130,water,52,1.2)+(j===0||k===0?smallStem(x-10,124,.81):'')+
        (k===0&&j===1?b(x-45,33,90,12,ink,2):sunDisk(x,35,12))+
        r(n,i=>d(x+10+i%3*8,112-Math.floor(i/3)*13,3.1,paper,blue,.7))+
        tap(1,j===0?2:1-k%2,barLabel(x-42,j?k?'空白':'遮光':k===2?'氧较多':'受光',52,deep,49))+
        txt(x+55,115,n+' 个',41,ink,12)});
    return [g,(k===2?'题给同号报告记有较多氧气，结合空白记录可讨论绿叶在给定条件下释放氧气。':
      '示例累计 '+counts[0]+' 个与 '+counts[1]+' 个泡。'+(k?'空白中也有气泡，要保留背景记录。':'本次受光与气泡较多有关。'))+'只看气泡外观，无法判断气体种类。',
      '观察记录、同编号成分报告和同条件空白记录各有用途。不能把“见到气泡”直接改写成“已鉴定氧气”。'];
  });
  drawLab('science.plant-morphology-environment-adaptation','水多水少，植物长得有什么不同','点环境和放大镜，在叶片、茎与根之间寻找形态证据。图中图形只作结构示意。',[C('环境',['水中','干旱地','热带雨林']),C('放大',['外形','结构细节'],1)],(k,v)=>{
    const g=b(17,17,326,122,sky,7)+b(17,81,326,57,[water,sand,lime][k],5)+
      [l(97,52,75,120,jade,6)+oval(100,54,51,16,leaf,jade,1.6)+l(100,54,141,47,sky,3)+
        oval(70,119,37,11,chalk,clay,1.2),
        l(98,94,98,41,leaf,27)+stroked('M98 76L72 68V47M97 63H126V46',leaf,13)+
        r(7,j=>l(98,95,46+18*j,116+(j%3)*5,clay,1.3))+r(6,j=>l(91+j%2*14,43+j*8,78+j%2*41,42+j*8,jade,1.3)),
        tree(72,117,1.96)+leafBlade(111,107,2.62,28)+leafBlade(111,107,2.26,-32)][k]+
      (v?tap(1,0,focus(258,78,46)+
        [d(258,78,36,warm,clay,1.2)+r(7,j=>d(...polar([258,78],22,360*j/7),7,paper,clay,1)),oval(258,79,29,32,grass,jade,2)+drop([258,80],blue,1.64),
          leafBlade(247,115,2.26,19)][k]):'')+
        target(1,v,1-v,[[92,81],[98,68],[128,67]][k],15)+barLabel(256,['通气组织','肥厚茎储水','宽大的叶片'][k],112,deep,129);
    return [g,['莲的叶柄、藕中有孔道，利于在缺氧淤泥的环境中输送气体。','一些沙漠植物叶退化成刺，茎肥厚、根系发达，这些特点有助于减少失水、储水或吸水。','温暖湿润的热带雨林中可以见到宽大叶片，有利于利用光。'][k],
      '形态结构与水分、温度等环境条件相联系。不同植物的适宜条件会不同，不能套用同一种环境。'];
  });
  drawLab('science.soil-as-home-with-observed-use','跟着蚯蚓钻进花坛','沿着洞道拖动蚯蚓。点花草的根，比较它和蚯蚓分别怎样用到土。地下部分是观察图的剖面。',[R('洞道位置',0,100,61,'%'),C('看哪里',['蚯蚓','植物的根'])],(v,k)=>{
    const pts=[[172,54],[214,72],[225,101],[267,116],[307,98]],dist=[0,30,55,81,100],P=traverse(pts,dist,v);
    const g=b(17,17,326,122,sky,8)+b(17,68,326,71,sand,4)+specks(69,23,76,304,58,'#94673172')+
      r(7,j=>wire([[94,65],[67+10*j,90],[52+j*14,115+j%2*13]],k?clay:'#866e55',k?3:1.8))+
      smallStem(94,71,.82)+wire(pts.slice(1),oak,16)+oval(214,69,17,8,oak)+
      waypoints(pts,dist,r(8,j=>d(...traverse(pts,dist,Math.max(0,v-j*3.2)),5,pink,rasp,.9))+
        glint(...P,3,rasp)+d(...P,17,'transparent'))+clickAt(1,1,95,103,29)+barLabel(265,k?'根在土中伸展':'同一处洞口',126);
    return [g,k?'草的根伸入土中，有助于固定植株。':'蚯蚓'+(v<30?'在洞口附近，继续追踪。':'从洞口钻进土中，这是它使用土壤的直接线索。'),
      '根的位置和动物钻行、进出的记录，分别说明土壤能为植物扎根、给一些动物提供活动场所。标牌图案不能代替现场观察。'];
  });
  drawLab('science.soil-components-settling-observe','刚搅动的土粒后来去了哪里','拖动静置记录，分别点水面、水中和杯底。只代表这一份示意土样，记录序号不表示真实分钟数。',[R('记录进度',0,100,84,'%'),C('观察层',['水面','水中','杯底'],2)],(v,k)=>{
    const t=v/100,y=[45,78,116][k],g=halves(ice,mint)+glassCup(94,130,water,54,1.5)+
      r(28,i=>{const x=58+i*23%74,A=51+(i*19)%61,B=121-(i%3)*5;
        return d(x,A+(B-A)*Math.min(t*(i%2?1.6:.71),1),i%2?3.3:1.7,oak)})+
      r(3,j=>leafBlade(70+j*20,86+j*11-(39+j*11)*t,.45,76,clay))+
      r(3,j=>tap(1,j,b(36,[35,60,101][j],116,[23,41,30][j],'transparent',2)))+
      b(36,y-12,116,24,'none',4,ochre,2)+barLabel(264,['水面','水中','杯底'][k],81)+
      focus(263,85,39)+[r(2,i=>leafBlade(236+i*17,90-i*11,.77,62,oak)),specks(17,244,63,42,42,clay),
        r(8,j=>pebble(243+j%4*14,81+17*Math.floor(j/4),.32,sand))][k];
    return [g,['右窗是末段可查的漂浮叶屑示意。若是旧纸标签，还须查是否混入的外来物。','水中还可能有尚未沉下的小颗粒。','较大颗粒逐渐沉到杯底。'][k]+'观察时要写清静置时长和颗粒位置，比较时要统一土样量与条件。',
      '分层与漂浮说明土样中有表现不同的成分。不能只凭颜色或一张照片就认定每层所有成分。'];
  });
  drawLab('science.turn-a-visible-event-into-a-question-for-a-second-observation','过一会儿，从哪里再拍一张','切换到后一张照片，保留同一个屋顶作参照。试着移开相机，看看原来的问题还能不能回答。两幅照片都是示例。',[C('照片',['先拍','后拍']),C('对象',['彩虹','热气球']),C('位置',['原地','后拍时换地方'])],(v,k,z)=>{
    const away=v&&z;
    const g=schoolYard()+(!away?cottage(251,109,.71):tree(265,120,1.88))+
      (k?balloon(123,v?42:82,.78):v?'':r(6,i=>arcPath([126,107],72-4*i,183,353,[coral,saffron,gold,leaf,blue,violet][i],4.1)))+
      tap(0,1-v,barLabel(259,away?'参照换了':!v&&z?'将换地点':'同一屋顶',109))+
      (!away&&k?l(85,68,251,68,deep,1.3,'4 4'):'');
    return [g,away?'换了地点，视野和参照物变了，不能把差异都归到观察对象上。':k?v?'示例后图中气球相对同一屋顶更高，拍摄位置和方向应保持一致。':'气球在屋顶旁。可以问，等一会儿再从这里看，它升高了吗？':
      v?'后一张同地点的图没有再拍到彩虹。不能据此回答别处是不是也看不到。':'这次看到了弯弯的彩虹。过一会儿在原处还能看到吗？',
      '观察问题应指明接下来要看什么变化。在相同位置、方向和取景范围内保留共同参照，有助于比较前后记录。'];
  });
  drawLab('science.paired-food-sensory-clue-combine','多答对的几人，能全算给嗅觉吗','点条件行切换两份原题记录。图标只表示答对人数，不表示同一个人的答案。第二份没有给总人数。',[C('记录',['点心 · 同组','包装也不同']),C('视图',['人数图','核对条件'])],(v,k)=>{
    const n=v?[8,3]:[10,6];
    const g=halves(ice,sky)+n.map((count,j)=>{const x=96+j*166;
      return tap(1,1-k,barLabel(x,j?'无气味线索':'能闻到',112)+
        (!k?r(v?count:12,i=>d(x-51+i%6*20,64+23*Math.floor(i/6),7,i<count?jade:paper,muted,.9))+
          txt(x,125,'答对 '+count+(v?' 人':' / 12'),123,ink,14):
          tile(x-61,56,122,28,v&&!j?'包装可见':'看不到外观',v&&!j?sun:paper,ink,13)+
          txt(x,112,v?'未给总人数':'都不品尝',112,deep,13))) }).join('');
    return [g,v?'包装可见且有香气时 8 人，无两种线索时 3 人。两种条件同时不同，不能把差值都归给嗅觉。':
      '同一组 12 人，两轮都看不到外观、不尝。能闻到时 10 人答对，无气味线索时 6 人答对，相差 4 人。这个比较支持气味提供线索。',
      '奶香是嗅觉，甜或酸是味觉，外皮颜色用视觉判断。隔离气味这一因素，要让能否看见等其余条件保持相同。'];
  });
  const foodBowl=(x,y,k)=>at(x,y,
    [r(6,j=>d(-17+6*j,j%2?0:-6,7,chalk,rock,.8)),leafBlade(0,0,1.07,25)+leafBlade(0,0,.88,-35),
      b(-17,-20,25,18,paper,2,rock,1)+b(0,-14,21,16,chalk,2,rock,1),d(0,-13,18,orange,clay,.9)+leafBlade(0,-28,.52,65)][k]+
    p('M-28 0H28Q23 25 0 25Q-23 25-28 0Z',glass,deep,1.1)+l(-22,9,21,9,blue,1.6));
  drawLab('science.varied-meal-food-groups-case','换一道菜，原料类别增加了吗','从四份面点开始，点餐盘依次换入蔬菜、豆制品和水果。只数主要原料类别，不计算个人食量。',[R('更换份数',0,3,2,' 份')],v=>{
    const g=b(17,17,326,122,ice,7)+r(4,i=>{
      const e=i<=v?i:0,x=61+i*79;
      return tap(0,i,foodBowl(x,76,e)+txt(x,120,['谷物','蔬菜','豆制品','水果'][e],68,ink,13))})+
      barLabel(180,'4 份食物 · '+(v+1)+' 类',157,deep,31);
    return [g,'按约定的主要原料类别，当前有 '+(v+1)+' 类。'+(v?'最近加入的是'+['','蔬菜','豆制品','水果'][v]+'。':'即使四份面点名字不同，都是谷物类。'),
      '米饭、青菜、豆腐和水果的组合涉及多种原料。不同菜名未必对应不同类别，菜单也不能直接给出个人所需分量。'];
  });
  const sheep=(x,y,s=1)=>at(x,y,
    r(4,j=>l(-23+j*15,8,-24+j*15,26,oak,6))+oval(-4,-4,32,21,chalk,grey,2)+
    r(10,j=>d(...polar([-5,-9],19,j*36),10,paper))+oval(24,-4,12,16,oak)+
    oval(34,-15,8,4,clay)+glint(27,-9,3)+l(30,4,35,3,pink,1.2),s);
  drawLab('science.animal-cloning-evidence-and-research-responsibility','一张出生照片能回答哪些问题','点图中的报道对象，逐层打开已经给出的记录。图中只标资料范围，不推断其他个体的结果。',[C('报道所附',['出生记录','来源记录','继续随访','研究责任']),C('对象',['绵羊','猕猴'])],(v,k)=>{
    const g=halves(sky,ice)+tap(1,1-k,
      (k?ape(97,78,.92):sheep(98,83,1.19))+barLabel(98,k?'猕猴报道':'绵羊报道',119)+txt(97,131,'案例图示',89,ink,12))+
      r(4,i=>tap(0,i,tile(193,21+28*i,139,27,['出生 · 有记录','来源 · 有鉴定','随访 · 有范围','伦理 · 需另查'][i],i===v?gold:paper,ink,13)));
    return [g,['出生照片和日期支持这个个体有出生记录。后续健康情况应另看随访。','相关鉴定可说明核遗传来源。某项信息一致不能代表全部性状都相同。','正在随访只表示所列个体和时段有记录。长期结果和未成功的情况要分别核对。','比较不同公开报道，还应查研究目标、动物福利、伦理审查和未成功情况，不能只比出生数。'][v],
      '区分出生、来源、随访和责任。只按案例已给资料说明进展，不保证所有个体都有相同结果。'];
  });
  const tokenPair=(x,y,mode)=>r(2,j=>d(x+j*21-10,y,8,mode<0?fog:j<mode?muted:paper,deep,1)+
    (mode<0?txt(x+j*21-10,y+4,'?',12,ink,11):''));
  drawLab('science.inherited-condition-examples-and-family-risk','有共同来源，就能填满家系图吗','点左右两支，查看题中的纸面灰标记。原题两侧记录都未知。切换到假设记录，再逐格看可能组合，不涉及个人判断。',[C('资料',['原题未知','假设各有一灰','假设仅左有灰']),C('组合格',['左一右一','左一右二','左二右一','左二右二'])],(v,k)=>{
    const n=v===0?-1:(k<2?1:0)+(v===1&&k%2===0?1:0),g=halves(sky,ice)+
      barLabel(97,'共同来源',97)+tokenPair(97,55,1)+wire([[97,66],[97,75],[56,75],[56,92]],blue,1.5)+wire([[97,75],[138,75],[138,92]],blue,1.5)+
      tap(0,v?0:1,tokenPair(56,94,v?1:-1)+tokenPair(139,94,v?+(v===1):-1)+b(34,81,135,36,'transparent',1))+
      txt(57,126,'左支',53,ink,12)+txt(139,126,'右支',53,ink,12)+
      r(4,i=>{const x=225+i%2*73,y=51+Math.floor(i/2)*38,a=i<2?1:0,z=v===1&&i%2===0?1:0;
        return tap(1,i,b(x-31,y-15,62,31,k===i?gold:paper,5)+tokenPair(x,y,v?a+z:-1))})+
      barLabel(263,n<0?'不能确定':n===2?'两份灰标记':n?'一份灰标记':'无灰标记',122,deep,120);
    return [g,v?'按所选假设，从左右各取一个标记。当前格共有 '+n+' 份灰标记，'+(n===2?'符合卡片的浅色条件。':'不符合卡片的浅色条件。')+'换一栏假设，组合也会改变。':
      '共同祖先有一个灰标记，不代表已知两边一定都有。四格都保留问号，不能把假设当作已有记录。',
      '纸面模型仅说明共同来源与可能组合。携带某个标记、出现表征和整条染色体数目改变是不同问题。图不用于推断个人健康或法律关系。'];
  });
  drawLab('science.junior-chronic-risk-record','改变年龄构成，总比例也会变吗','拖动乙组年龄构成。用虚拟纸片模拟两组分层调查，方格只代表调查标记，数字不对应真实疾病和个体风险。',[R('乙组较高年龄层',20,80,60,'%',10),C('比较',['合在一起','同年龄层'])],(v,k)=>{
    const rates=[20,v].map(older=>fmt((100-older)*.1+older*.3,1));
    const g=halves(sky,mint)+r(2,j=>{
      const x=96+166*j,older=j?v:20,n=rates[j];
      return barLabel(x,['甲组','乙组'][j]+' · 100 张',114)+
        (!k?r(100,i=>b(x-55+i%20*5.5,54+Math.floor(i/20)*10,4.8,8,i<n?coral:paper,1))+txt(x,124,'有标记 '+n+'%',121,ink,13):
          r(2,i=>tile(x-70,52+i*34,140,30,(i?'高':'低')+'年龄层 '+(i?older:100-older)+' 张',paper,ink,12))+
          txt(x,132,'层内 10% · 30%',119,deep,12));
    });
    return [g,'两组低年龄层都标记 10%，高年龄层都标记 30%。甲组总体 '+rates[0]+'%，乙组总体 '+rates[1]+'%。'+(v===20?'年龄构成相同时，总比例相同。':'两组年龄构成不同，合并后的比例也会不同。'),
      '自报活动量和慢性病比例同时不同，还需按年龄等因素复核。风险因素管理属于预防层面，分组调查不能用于个人诊断。'];
  });
  drawLab('science.junior-evaluate-biotech-public-claim','公告里哪些词不能删','点一张资料卡，再切换到缩短后的标题。对照原记录的时间、地区、用途和适用范围。',[C('信息',['药品核准','特定条件','甲地产量','乙地品质']),C('标题',['保留限定','删去限定'])],(v,k)=>{
    const loc=['适用说明','符合条件者','甲地示例','乙地两季'][v],data=['核准与用途','获准应用','产量较高','品质稳定'][v];
    const g=halves(sky,ice)+
      (v<2?b(62,40,62,70,paper,4,deep,1.4)+r(4,j=>l(70,53+j*9,109,53+j*9,grey,1.7))+d(112,94,11,rose,clay,1.5):
        r(v===2?4:2,j=>grain(65+j*(v===2?19:58),103,1.04)))+
      txt(96,127,['核准文件','适用说明','一地产量','两季记录'][v],120,deep,13)+
      tap(1,1-k,tile(194,30,137,28,k?'范围缺失':loc,k?rose:mint,ink,13)+
        txt(264,84,data,124,ink,15)+barLabel(264,k?'需补回限定':'可查原记录',112,deep,119));
    return [g,(k?'删除“'+loc+'”会丢失适用范围。':'保留“'+loc+'”。')+['核对有日期的核准文件和用途，才能区分实际应用和研究设想。','获准用于符合条件者，不代表能治愈所有疾病。','产量记录不能替代其他地区或品质记录。','两季品质记录不能用于推断所有地点的收成。'][v],
      '逐地、逐项保留条件和记录。获准范围、观察结果和仍需跟踪的事项要分开，不以一个案例推断其他人群或地区。'];
  });
  drawLab('science.junior-health-three-aspects','体能达标，记录就完整了吗','点三栏图示，逐项查看虚构课堂记录。这里不填写个人信息，也不计算健康总分。',[C('资料',['身体活动','心理感受','社会支持'])],v=>{
    const g=b(17,17,326,122,ice,7)+r(3,j=>{const x=74+106*j;
      const art=[person(x,91,blue,1.04)+l(x-30,97,x+30,97,deep,2),
        d(x,71,24,warm,clay,1.3)+glint(x-8,63,2.5)+glint(x+8,63,2.5)+stroked('M'+(x-10)+' 82q10-9 20 0',clay,1.8),
        person(x-20,90,jade,.78)+person(x+19,90,blue,.81)+lineBase(x,47)][j];
      return tap(0,j,b(x-47,24,94,107,j===v?mint:paper,7,j===v?teal:smoke,1)+art+
        txt(x,120,['体能测试','焦虑感受','同伴关系'][j],86,deep,13))});
    return [g,['本题体能达标，属于身体方面的一项记录。睡眠和日常活动等还要分别关注。','题中连续多周有焦虑感受。这层信息不会因为体能达标而消失。','了解同伴交往情况和可用支持，也有助于理解社会适应。'][v],
      '身体、心理和社会适应都应受到关注。连续记录多方面变化并尊重隐私，不能以一种饮料或单个体能指标概括健康。'];
  });
  return labs;
})();
