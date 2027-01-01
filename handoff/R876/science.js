// Change only the parameters specified by an activity.
// Local diagrams separate observations and model outputs.
const science876Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('science876');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'science-876-'+id.slice(8),question,controls,check,(values,show)=>{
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
      const box=root.querySelector('.science876'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
  const grey='#90a6af',chalk='#fffbf2';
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
  const pink='#ffc3c3',rasp='#a24161',blush='#fbebed',plumice='#efe1f5',clay='#915d38',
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
  const moon=(x,y,h=16)=>at(x,y,d(0,0,17,chalk,rock,.9)+
    r(7,i=>d(...polar([0,0],i%2?11:6,i*47),1.4+i%3,smoke,rock,.6))+
    p('M-8-15A17 17 0 0 1-8 15Q17 4-8-15Z','#78695e49'),h/17);
  const sunDisk=(x,y,h=18)=>at(x,y,bulb(0,0,17,saffron)+
    r(9,j=>d(...polar([0,0],3+j*1.18,j*51),1.2+j%2,gold)),h/17);
  const spacecraft=(x,y,s=1,a=0)=>at(x,y,b(-34,-7,68,14,blue,1,paper,1)+r(10,j=>l(-30+j*6.6,-7,-30+j*6.6,7,glass,.8))+
    b(-8,-10,16,20,ochreLight,3,ink,1)+p('M-10 12Q0 20 10 12Z',paper,ink,1)+l(0,13,0,19,paper,2),s,a);
  const flight=(x,y,s=1)=>at(x,y,p('M0-29Q-14-18-9 17H9Q14-18 0-29Z',paper,deep,1.2)+
    p('M-9 2L-17 19L-8 16ZM9 2L17 19L8 16ZM-8-16L0-29L8-16Z',coral,deep,1.1)+d(0,-8,5,blue,ink,1)+
    p('M-6 18L-3 29L0 23L4 33L6 18Z',gold),s);
  const traverse=(points,dist,v)=>{
    const i=dist.findIndex(z=>z>=v);
    return i<1?points[0]:mix(points[i-1],points[i],(v-dist[i-1])/(dist[i]-dist[i-1]));
  };
  const coursePoint=(points,dist,v)=>waypoints(points,dist,gripAt(traverse(points,dist,v)));
  const mist=(x,y,n=4)=>r(n,i=>l(x+i*12,y,x-4+i*12,y+8,river,1.6));
  const rainday=(x,y,s=1)=>at(x,y,cloud(0,-3,.97)+mist(-11,1,3),s);
  const wind=(x,y)=>at(x,y,stroked('M-19-4H8Q24-5 13-13Q8-17 4-11M-10 4H15M-16 10H4Q20 10 13 18',blue,2));
  const schoolYard=(col=sky)=>b(17,17,326,122,col,8)+b(17,102,326,37,grass,6)+hillside(28,134,21);
  const pebble=(x,y,s=1,c=rock)=>at(x,y,p('M-24 6L-19-7L-2-19L13-15L24 5L11 13H-14Z',c,oak,1.3)+
    p('M-2-19L13-15L24 5L10 3Z','#28282342')+stroked('M-13-6L-4-10L-5 1',paper,.8),s);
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
  const snail=(x,y,s=1)=>at(x,y,stroked('M-16 7Q0 12 19 2L15-7L10-8M18 3L21-8',jade,3.5)+oval(-1,-2,12,12,ochreLight,clay,1.4)+
    p('M6 5Q-8 8-9-3Q-5-14 2-9Q9-2 0 0L-3-3','none',clay,1.4),s);
  const poolEdge=()=>b(17,17,326,122,sky,6)+p('M17 69Q118 63 183 70T343 68V138H17Z',water)+swell(29,87,4)+swell(241,105,5);
  const growing=(x,y,u)=>at(x,y,l(0,0,0,-15-46*u,jade,3)+leafBlade(0,-7,.56,-66)+leafBlade(0,-12,.53,56)+
    r(Math.floor(u*4),i=>leafBlade(0,-20-i*10,.55,i%2?47:-62)));
  const patch=(x,y,w,h,col=grass)=>b(x,y,w,h,col,5,jade,1.4)+r(3,i=>l(x+5,y+h*(i+1)/4,x+w-5,y+h*(i+1)/4,'#ffffff65',1.1));
  const badge=(x,y,s,c=deep,w=85)=>b(x-w/2,y-11,w,22,c,5)+txt(x,y+4,s,w-3,paper,12.5);
  const plantBed=(x,y,w=140,h=45)=>patch(x,y,w,h,grass)+r(5,i=>grassBlade(x+12+i*(w-24)/4,y+h-6,.63));
  const chartBG=(x=22,y=16,w=316,h=121)=>b(x,y,w,h,ice,7)+r(3,j=>l(x+13,y+23+j*31,x+w-13,y+23+j*31,fog,1.5));
  const pond=(x=175,y=91,s=1)=>at(x,y,oval(0,0,101,31,water,river,1.6)+
    r(3,j=>grassBlade(-79+j*12,-11-j*2,.87))+swell(35,0,3)+swell(-39,13,4),s);
  const boxBand=(x,y,w,h,active)=>b(x,y,w,h,'transparent',6,active?ochre:smoke,active?2.3:1);
  const recorder=(x,y,names,v,idx=0,w=137)=>b(x-2,y-5,w+4,names.length*28+10,smoke,8)+
    r(names.length,j=>tap(idx,j,tile(x,y+j*28,w,27,names[j],j===v?gold:paper,ink,13)));
  const siteTag=(x,y,u,c=jade)=>d(x,y,10,c,paper,1.3)+txt(x,y+4,u,18,paper,12);
  const digital=(x,y,s,c=jade)=>at(x,y,b(-65,-26,130,7,rock,3,deep,1)+
    p('M-50-19H50L62 9H-62Z',smoke,deep,1.4)+b(-42,-15,84,21,night,3)+txt(0,1,s,77,paper,14)+d(51,-4,4,c,deep,1));
  const basket=(x,y,h=24)=>at(x,y,d(0,0,24,orange,clay,1.5)+
    stroked('M-24 0H24M0-24V24M-18-16Q6 0-18 16M18-16Q-6 0 18 16',clay,1.4)+d(-12,-11,4,'#fff5'),h/24);
  drawLab('science.air-mass-measurement-with-scale','称同一个球，哪一次示数可以记','按电子秤上的步骤回放，点球的图签切换前后。数字仅为读秤示例，两次外形和附件视为相同。',[R('称量步骤',1,5,5,'步'),C('同一只球',['充气前','充气后'],1)],(v,k)=>{
    const mass=k?606:600;
    const g=halves(ice,sky)+digital(97,122,['','待归零','0 g','变化中',mass+' g'][v-1],v===5?jade:ochre)+
      tap(1,1-k,(v>=4?basket(97,71,25):'')+barLabel(97,k?'充气后':'充气前',114))+
      barLabel(263,'模拟质量差')+
      txt(263,68,v===5?'606 − 600':'等待读数',133)+badge(263,94,v===5?'增加 6 g':'不抄示数',v===5?deep:clay)+
      r(5,j=>tap(0,j+1,tile(18+65*j,134,63,21,['放平','开机','归零','轻放','稳定'][j],v===j+1?gold:paper,ink,11)));
    return [g,['电子秤先放平。','开机后检查空秤。','空秤归零，再放物品。','轻放同一个球，示数还在变化。','当前 '+mass+' 克。示例充气后多 6 克，说明加入的空气带来质量。'][v-1],
      '放平、开机、归零、轻放物品、等示数稳定。原题只给出质量增加，没有给具体克数。'];
  });
  drawLab('science.sealed-air-mass-comparison','质量多了六克，外形也要变吗','拖动数字模型的空气增量，比较同一刚性容器。切换到乙少一个附件或外形变化的情形，检查能否直接相减。',[R('示意增量',0,6,6,'克'),C('乙的条件',['外形相同','附件不同','外形变大'])],(v,k)=>{
    const g=halves(ice,sky)+r(2,j=>{
      const x=97+166*j,m=214+j*v,w=j&&k===2?33+v*3:33;
      return digital(x,125,j&&k?'待核实':m+' g')+
        b(x-w,46,w*2,51,glass,9,deep,1.8)+b(x-10,40,20,8,grey,2)+
        (j&&k===1?'':stroked('M'+(x+3)+' 42h46v24',clay,4))+
        r(10+j*v,i=>d(x-22+i%5*11,56+Math.floor(i/5)*11,2.9,i<10?teal:ochre))+
        barLabel(x,j?'乙 · 加入后':'甲 · 原来',111,deep,29);
    })+xdrag(235+v*10,77,10);
    return [g,['同一物体外形不变，'+(214+v)+' − 214 = '+v+' 克。色点仅表示相对变化。','乙少了附件，不能把差值全归给空气。','外形变大可能改变周围空气的浮力，不能沿用刚性容器读数。'][k],
      '题设给同一刚性容器 214 克和 220 克，相差 6 克。其他条件不变时，增加的质量来自加入的空气。'];
  });
  drawLab('science.air-release-direction-tethered-model','回放轨道上的气球和气流','沿轨道拖动气球，点开口切换两段录像。观察模型刚开始移动的方向。虚线是原位，运动距离只作示意。',[R('回放进度',0,100,42,'%'),C('开口朝向',['向左','向右']),C('视野',['完整','缺气流图'])],(v,k,w)=>{
    const dir=k?-1:1,x=180+dir*v*.84,h=31-v*.08;
    const g=b(17,17,326,122,sky)+l(29,58,331,58,deep,3)+l(180,43,180,123,teal,1.4,'4 3')+
      b(x-13,52,26,12,rock,4,clay,1)+l(x,64,x,79,ink,2)+
      tap(1,1-k,oval(x,83,h,h*.72,coral,rasp,1.4)+polygon([[x-dir*h,83],[x-dir*(h+10),75],[x-dir*(h+10),91]],coral,rasp,1)+
        d(x-dir*(h+4),83,15,'transparent'))+
      (!w?arrow([x-dir*(h+13),83],[x-dir*(h+44),83],blue)+
        pointTag(x-dir*(h+34),114,'空气',blue,56):barLabel(180,'气流未显示',116,ink,120))+
      arrow([x,36],[x+dir*49,36],jade)+pointTag(x-dir*30,34,'模型',jade,53)+xdrag(x,83,dir*.84);
    return [g,w?'只见模型向'+(k?'左':'右')+'运动，要补查开始时的气流方向以及是否有人直接拨动。':
      '空气向'+(k?'右':'左')+'排出，模型开始向'+(k?'左':'右')+'移动。两支箭头分属空气和气球。',
      '看同一时刻的开口、气流与模型。两段录像开口反向，开始移动方向也反向。箭头表示方向，不代表力的大小。'];
  });
  const blockPull=(y,x,load,felt,value,col=jade)=>b(24,y,312,8,felt?oak:rock,2)+
    (felt?r(38,i=>l(30+8*i,y,33+8*i,y+5,sand,.8)):'')+
    b(x-28,y-23,56,23,warm,3,clay,1.3)+(load?b(x-11,y-33,22,10,grey,3,ink,1):'')+
    l(x+28,y-12,x+51,y-12,ink,2)+b(x+51,y-24,128,24,paper,5,deep,1.4)+
    r(11,i=>l(x+59+i*11,y-20,x+59+i*11,y-(i%2?15:11),ink,1.2))+
    l(x+59+55*value,y-21,x+59+55*value,y-4,col,3)+arrow([x+184,y-12],[x+205,y-12],col);
  drawLab('science.compare-sliding-friction-after-changing-load-on-one-surface','同一木板，加上载荷后读多少','点木块增减载荷。拖动木块回放同一水平板上的匀速阶段，比较稳定读数。测力计每小格 0.2 牛。',[R('回放位置',0,100,30,'%'),C('载荷',['空载','加钩码'])],(v,k)=>{
    const x=59+.6*v,m=k?1.2:.8;
    const g=chartBG()+blockPull(117,x,k,false,m)+tap(1,1-k,b(x-28,84,55,32,'transparent'))+
      barLabel(88,k?'加钩码':'空载',105)+badge(265,36,m+' N')+
      lineBar(142,65,180,m,2,teal,11)+l(214,55,214,73,ochre,2)+xdrag(x,71,.6);
    return [g,'当前为'+(k?'加钩码，约 1.2 牛。':'空载，约 0.8 牛。')+'拖动回放时稳定示数不变，短线标示原来的 0.8 牛。',
      '木块、木板和拉动条件相同。载荷增加后，记录中的滑动阻碍多约 1.2 − 0.8 = 0.4 牛。'];
  });
  drawLab('science.friction-surface-same-load','两块板的阻碍，什么时候比','沿板拖动回放，起动读数会波动。点下方木块切换载荷，比较表面时保持载荷相同。示数为模拟值，每格 0.2 牛。',[R('测试进度',0,100,71,'%'),C('乙载荷',['与甲相同','增加'])],(v,k)=>{
    const x=55+v*.69,f=v<30?.18*sin(v*40):0,a=fmt(.6+f),z=fmt(1.2+k*.4-f);
    const g=chartBG()+blockPull(69,x,false,false,a,blue)+blockPull(128,x,k,true,z)+
      tap(1,1-k,b(x-31,92,62,39,'transparent'))+
      barLabel(95,'光滑板 · '+a+' N',137)+badge(264,88,'毛毡 · '+z+' N',deep,132)+xdrag(x,54,.69);
    return [g,(v<30?'起动读数还在波动，移到 30% 后的稳速段。':k?'乙还加了载荷，不能只比较表面。':'现在比较同载荷稳速读数，毛毡上比光滑板大 '+fmt(z-a)+' 牛。'),
      '要控制木块、载荷和拉动方式，只改变接触表面。结论只限这一组合与测试条件。'];
  });
  drawLab('science.device-testing-and-engineering-report','同一重物，直接提还是沿斜面拉','拖动支架高度，查看斜面角度和理想测力值。切换拉绳方向，核对比较条件。忽略摩擦，按匀速示意。',[R('斜面高度',2,8,5,'格'),C('拉绳',['平行斜面','方向不符'])],(h,k)=>{
    const a=Math.asin(h/10)/rad,A=[107,126],B=polar(A,123,-a),P=mix(A,B,.56),Q=polar(P,12,-90-a),F=polar(Q,62,k?0:-a),z=fmt(h*.6);
    const g=chartBG()+polygon([A,B,[B[0],126]],warm,clay,1.7)+
      l(59,42,59,95,ink,2)+b(41,94,36,26,rock)+arrow([59,84],[59,49],blue)+barLabel(59,'6 N',66)+
      at(...Q,b(-16,-11,32,22,rock,3,clay,1),1,-a)+tap(1,1-k,arrow(Q,F,k?ochre:teal)+d(...F,17,'transparent'))+
      vdrag(...B,-12.3)+badge(290,58,k?'待复测':z+' N',k?clay:deep,85)+txt(286,116,h+' 格高',88,deep,13);
    return [g,k?'拉绳方向不符，不能沿用平行拉动时的数值。':'模拟重物重 6 牛，斜面长 10 格。平行拉力 6 × '+h+' ÷ 10 = '+z+' 牛，比直接提升少 '+fmt(6-z)+' 牛。',
      '举升同一重物，比较稳定用力。过高支架可降低，拉绳应与斜面平行，复测并记录任务、方案、制作、测试、改进和结论。'];
  });
  const wheelCart=(x,y,t,c=teal,a=0,h=11)=>at(x,y,b(-23,-25,46,15,c,4,ink,1)+
    r(2,i=>at(-15+30*i,-h,d(0,0,h,night)+d(0,0,h*.6,paper)+l(0,0,h*.85,0,coral,2.5),1,t)),1,a);
  drawLab('science.wheel-tread-grip-comparison','轮子都转五圈，两车分别走多远','拖动同一回放进度，对比驱动轮红线与坡面前进距离。轮子放大显示，分段按均匀变化示意。',[R('已转圈数',0,5,3,'圈',.25),C('视图',['两种轮面','只看位移'])],(v,k)=>{
    const g=halves(sky,mint)+r(2,j=>{
      const A=[51+166*j,116],B=[158+166*j,72],dist=j?4:28,P=mix(A,B,v/5*dist/28);
      return polygon([A,B,[B[0],119]],warm,clay,1.2)+
        r(5,i=>d(...mix(A,B,i/4),2,ink))+
        (k?d(...P,6,j?blue:jade):wheelCart(...P,v*360,j?blue:teal,-22.36,9))+
        barLabel(97+166*j,charName(j)+' · '+fmt(v/5*dist)+' 厘米',129);
    })+coursePoint([[51,116],[158,72]],[0,5],v);
    return [g,'甲前进 '+fmt(v*5.6)+' 厘米，乙前进 '+fmt(v*.8)+' 厘米。'+(v?'同圈数乙前进得少，有更多空转迹象。':'还在共同起点。'),
      '原题甲乙约五圈分别走 28、4 厘米。另例等时走 30、7 厘米。对比轮面需同车、同坡、同驱动和外径，同时看转动和位移。'];
  });
  drawLab('science.compare-speed-time-or-distance','终点和秒表，哪一个先固定','拖动秒表重放三组数据。帧间按匀速补画，模型到记录的终点就停。点第二车道换组。',[R('秒表',0,12,5,'秒'),C('记录',['30 米直道','同跑 12 秒','同跑 10 秒'])],(v,k)=>{
    const data=[[[30,7],[30,9]],[[8,12],[6,12]],[[1,10],[1.5,10]]][k],max=k===2?1.5:data[0][0];
    const g=chartBG()+r(2,j=>{
      const [m,t]=data[j],q=m*Math.min(1,v/t),x=52+q/max*181,y=67+51*j;
      return tap(1,(k+1)%3,l(52,y,233,y,muted,2.4)+l(233,y-25,233,y+3,ink,1.3,'4 3')+
        (k?bus(x,y-5,j?coral:blue):person(x,y,j?coral:blue,.71))+
        txt(293,y-8,fmt(q)+' 米',78,deep,14));
    })+xdrag(48+22*v,28,22);
    return [g,'回放 '+v+' 秒。'+['同跑 30 米，甲用 7 秒，乙用 9 秒，甲全程更快。','同跑 12 秒，蓝车 8 米，红车 6 米，蓝车更快。','同跑 10 秒，小车 1 走 1 米，小车 2 走 1.5 米，小车 2 更快。'][k],
      '距离相同比用时，时间相同比距离。两者均不相同不能只看时间。另组同程三次平均用时甲 5 秒、乙 4 秒。'];
  });
  const sailboat=(x,y,s=1,a=0)=>at(x,y,p('M-16-10H16L10 0H-10Z',clay,ink,1)+l(0,-38,0,-9,deep,2)+
    p('M2-35V-13H15Z',paper,blue,1)+p('M-2-32L-12-13H-2Z',gold,ochre,.8),s,a);
  drawLab('science.earth-curvature-hull-horizon-model','远去的船，船身与桅杆谁先消失','沿水面拖动小船，在相同眼高下切换平面与曲面。右窗是扣除遮挡的侧视示意，虚线画出视线边界。',[R('沿水面距离',32,160,128,'格',2),C('水面模型',['曲面','平面']),C('干扰',['无遮挡物','另有海浪'])],(v,k,w)=>{
    const O=[37,233],radius=164,eye=[37,57],horizon=Math.acos(radius/176)/rad,
      pos=z=>k?[37+z,69]:polar(O,radius,z/radius/rad-90),
      pts=rangeN(65).map(i=>pos(32+2*i)),P=pos(v),a=k?0:v/radius/rad,
      mask=radius*(1/cos(Math.max(0,a-horizon))-1),
      end=k?P:polar(O,radius+mask,a-90),scale=1.54*90/(v+51);
    const g=b(17,17,196,130,sky)+b(219,17,124,122,sky)+
      (k?b(17,69,196,70,water):polygon([[17,69],...rangeN(81).map(i=>pos(2*i)),[171,146],[17,139]],water,river,1))+
      glint(...eye,4)+l(37,57,37,69,deep,2)+sailboat(...P,1,a)+dashed(eye,end,ochre,1.8)+
      sailboat(281,104,scale)+b(220,104-Math.min(mask,38)*scale,122,32+Math.min(mask,38)*scale,water,2)+
      (w?stroked('M228 99Q256 103 271 83Q294 62 297 92L334 105V117H228Z',river,1,water):'')+
      barLabel(281,w?'海浪干扰':mask>11?'下部被遮挡':mask>0?'开始遮挡':'下部可见',111,deep,124)+
      waypoints(pts,rangeN(65).map(i=>32+i*2),gripAt(P));
    return [g,w?'前景海浪也能挡住船身，要排除额外遮挡再判断。':k?'同一艘船在平面上随距离增大而整体看起来变小。':
      mask>0?'球面模型遮挡约 '+fmt(mask,1)+' 格，船身下部先消失。':'目前船身和桅杆都可见，继续向右拖。',
      '比较同一眼高和距离变化下的可见顺序。示意半径 164 格、眼高 12 格、桅杆顶离水 38 格，未计大气折射。'];
  });
  drawLab('science.direct-length-common-end','只看右端，真的更长吗','拖着下方纸条找同一起点，再看哪条伸得远。切换等长组，检验移动纸条会不会改变长度。',[R('下条起点',0,4,3,'格'),C('纸条',['黄与白','红与蓝','等长组'])],(v,k)=>{
    const x=35+30*v,h=[120,150,120][k],w=k?120:150;
    const g=chartBG()+r(10,i=>l(35+i*30,37,35+i*30,123,smoke,1,'3 3')+txt(35+i*30,134,i,25,deep,12))+
      b(35,46,w,24,k?blue:paper,4,deep,1.2)+xdrag(x+26,97,30,b(x,84,h,26,k?coral:gold,4,deep,1))+
      l(35,29,35,118,jade,2.5)+'<g pointer-events="none">'+dashed([35+w,46],[35+w,118])+'</g>';
    return [g,v?'两条的左端还没有对齐，把下条移到 0 格。':['白条多伸一格，白条长。','红条多伸一格，红条长。','两条都长四格。'][k],
      '同方向放直，先齐一端，再看另一端。若右端齐平，左端伸得更远的更长。眼看有差异时还可以核对相同尺的读数。'];
  });
  drawLab('science.light-level-falloff-same-sensor','直线光路上哪两次能比较远近','沿直线拖动传感器，点中间小孔改变位置。中间距离没有原表数值，不做插值。',[R('距离',30,60,60,'厘米'),C('光路',['三孔对齐','中孔偏移']),C('感光面',['朝向灯','背向灯'])],(v,k,z)=>{
    const x=47+v*4.32,read=z?'待测':v===60?k?'4':'16':v===30&&!k?'60':'未给';
    const g=b(17,17,326,122,night)+
      l(48,76,k?118:x,76,gold,3.3)+sunDisk(46,76,16)+
      r(3,j=>{const a=86+j*32,y=k&&j===1?55:76;
        return tap(1,1-k,b(a-4,28,8,y-34,paper)+b(a-4,y+6,8,120-y,paper)+d(a,y,17,'transparent'))})+
      tap(2,1-z,b(x-8,56,16,41,grey)+b(x+(z?6:-10),59,4,35,orange)+b(x-14,56,28,41,'transparent'))+
      xdrag(x,118,4.32)+barLabel(248,'读数 · '+read,129,ink,36);
    return [g,v+' 厘米。'+(z?'感光面背对灯，不能只比距离。':k?'中间孔偏移，读数同时受光路影响。':'光路一致，比较甲 30 厘米读 60 与丙 60 厘米读 16。'),
      '乙 60 厘米读 4 时中孔偏移。另一组无孔记录中 20 厘米读 70、40 厘米读 23，是不同设置。'];
  });
  const tempBar=(x,y,t,base=18,s=7,c=coral)=>at(x,y,
    b(-6,-8*s,12,8*s+4,paper,6,deep,1)+d(0,3,9,c,deep,1.1)+b(-3,-s*(t-base),6,s*(t-base)+4,c,2)+
    r(8,i=>l(6,-s*(i+1),i%2?15:10,-s*(i+1),ink,1.1)));
  const rainCup=(x,y,z,c=river)=>at(x,y,b(-21,-z*4,42,z*4,c,1)+
    wire([[-21,-82],[-21,0],[21,0],[21,-82]],deep,2.3)+r(21,i=>l(21,-4*i,i%5?27:34,-4*i,deep,1))+
    r(5,i=>txt(45,4-20*i,5*i,20,ink,11)));
  drawLab('science.interval-rain-depth-after-a-gauge-reset','雨量筒倒空过，怎么把两段接起来','拖动记录指针。圆点按交接顺序排列，倒空时保留已记下的那一段。刻度单位为毫米。',[R('记录位置',1,4,3,'步'),C('交接卡',['午后','上午','上午清空','另一天'])],(v,k)=>{
    const [a,b0,e,t]=[[3,8,4,13],[2,9,null,8],[4,10,9,8],[7,19,null,8]][k],
      z=[a,b0,e==null?b0:0,e??b0][v-1],m=(v>1?b0-a:0)+(v===4&&e!==null?e:0);
    const g=halves(sky,ice)+rainCup(79,123,z)+barLabel(71,z+' 毫米',86)+
      txt(263,38,[t+' 时',e==null?'10 时':(t+1)+' 时',e==null?'未清空':'随即清空',k===0?'15 时':k===2?'11 时':'仍是 10 时'][v-1],127)+
      txt(264,70,v===1?'从 '+a+' 起计':b0+' − '+a+(v===4&&e!==null?' + '+e:''),127)+
      badge(263,98,'新增 '+m+' 毫米',deep,122)+l(208,124,316,124,muted,2)+xdrag(208+36*(v-1),124,36);
    return [g,'当前读数 '+z+' 毫米。从起点到所选时刻，累计新降水 '+m+' 毫米。'+(e==null?'未倒水，终点只有一次读数。':'途中清空不抹掉前段降水。'),
      '午后是 (8 − 3) + 4 = 9 毫米。上午清空例是 (10 − 4) + 9 = 15 毫米。不倒水的两例为 9 − 2 = 7 和 19 − 7 = 12 毫米。'];
  });
  drawLab('science.rainfall-gauge-level-surface','雨量筒放在哪里才合适','把左图的小筒从屋檐下拖到空旷处。右图放大一份独立的 11 毫米记录。切换时段看能否比较。',[R('筒的位置',0,100,68,'%'),C('乙时段',['同时 20 分钟','另记一小时'])],(v,k)=>{
    const x=97+v*1.48,roof=x<134;
    const g=b(17,17,247,122,sky)+b(17,116,248,23,grass)+r(6,j=>mist(30+38*j,32+j%2*20,2))+
      b(21,61,64,55,warm)+polygon([[17,62],[61,27],[125,62]],clay,oak,1.3)+
      l(117,63,117,85,river,4)+drop([117,94],blue,.61)+b(x-12,98,24,18,glass,2,deep,1.6)+xdrag(x,89,1.48)+
      b(265,17,78,122,ice)+rainCup(287,119,11)+barLabel(304,'毫米',62)+
      barLabel(192,roof?'檐下':'空旷处',89,ink,71)+tap(1,1-k,badge(186,128,k?'乙 · 一小时':'乙 · 20 分钟',deep,123));
    return [g,(roof?'靠近屋檐排水处，可能额外收进屋顶汇集的水。':'空旷平地适合直接收集自然降雨。')+(k?'两地记录时长不同，不能直接比较。':'两处时段相同，还需核对开口和遮挡。'),
      '直壁筒水深 11 毫米表示这段时间降水深度约 11 毫米。二十分钟与一小时的累计量不能直接相比。'];
  });
  drawLab('science.air-temperature-shade-compare','哪支温度计更能代表周围空气','拖动温度计靠近热墙、直晒点与通风遮阴点。点记录卡切换是否已经稳定。图中没有预设温差。',[R('点位',1,3,2,'处'),C('读数',['刚放入','已经稳定'])],(v,k)=>{
    const x=64+114*(v-1);
    const g=schoolYard()+b(24,26,30,101,clay)+r(5,j=>l(24,38+j*18,54,38+j*18,sand,2))+
      sunDisk(138,45,18)+r(3,i=>arrow([157+i*19,37],[165+i*19,64],ochre))+
      b(245,37,91,8,rock)+l(248,41,248,118,oak,3)+wind(275,77)+
      tempBar(x,98,22,18,4)+xdrag(x,56,114)+
      tap(1,1-k,badge(179,124,['热墙旁','太阳直晒','通风遮阴'][v-1]+' · '+(k?'稳定':'等待'),deep,169));
    return [g,['墙面可能影响示数。','直射阳光可能使温度计自身升温。','通风且遮阴，较适合测附近空气温度。'][v-1]+(k?'记下时刻与环境。':'还要等示数稳定。'),
      '测量位置要能代表周围空气，避免直晒和手温等影响。比较两处时统一通风遮挡、离地高度和时段。'];
  });
  drawLab('science.rain-temperature-cloud-daytime-caution','阴天比晴天少升几度','点开始和结束两帧，比较晴阴两天。换另一组同时起风的记录，查看能否只归因于云。',[C('读数',['开始','结束'],1),C('条件',['晴阴两天','同时起风'])],(v,k)=>{
    const g=halves(sun,sky)+r(2,j=>{
      const x=97+166*j,t=k?23-2*j*v:19+(j?1:4)*v;
      return tap(0,1-v,b(x-73,21,145,112,'transparent')+sunDisk(x-21,57,16)+(j&&(!k||v)?cloud(x-21,68,1.64)+(k?wind(x-26,91):''):'')+
        tempBar(x+34,101,t)+badge(x,122,(k?(j&&v?'12:15':'11:50'):(j?'阴天':'晴天'))+' · '+t+' ℃',deep,120));
    });
    return [g,k?'单日另一组数据从 23 ℃ 降到 21 ℃。遮阳和起风同时发生，需要来风相近的资料。':
      v?'晴天 19 → 23 ℃，阴天 19 → 20 ℃。两次升温分别 4 和 1 ℃，相差 3 ℃。':'两天开始时都为 19 ℃，不能仅凭起温判断升温。',
      '保留同站、同季节和时段的连续记录，注明光照与来风。两次记录不能代表所有晴阴日。'];
  });
  drawLab('science.evaporation-wet-dry-thermometer-comparison','哪一刻湿套温降更大','拖过三个节点，比较等气流的两支温度计。切换布套、纸套两组资料，区分读到的终点和没有记录的后续。',[R('节点',1,3,2,'步'),C('记录',['布套 24 ℃','纸套 25 ℃','纸套 26 ℃'])],(v,k)=>{
    const t=24+k,miss=!k&&v===3;
    const g=halves(sky,ice)+r(2,j=>{
      const x=97+166*j,m=t-(j===0&&v===2?3:0);
      return wind(x-32,64)+(!j&&miss?txt(x+20,80,'？',40,deep,23):tempBar(x+18,102,m))+
        barLabel(x,j?'干套':k&&v===3?'湿纸已干':'湿套',117)+
        txt(x,131,!j&&miss?'读数待查':m+' ℃',124);
    })+xdrag(46+(v-1)*134,107,134);
    return [g,miss?'这张卡只给出五分钟的示数。没有更晚的数值。':v===2?'湿套从 '+t+' ℃ 降至 '+(t-3)+' ℃，干套不变，温降差 3 ℃。':
      v===1?'两支起始温度一致。':'纸干后一段时间，两支又都是 '+t+' ℃。',
      '同种套、相同起温、气流和遮阴。湿套上的水蒸发时吸热。题中布套五分钟下降 3 ℃，纸套记录还给出了回温。'];
  });
  const breeze=(x,y,len=30)=>at(x,y,l(0,0,0,58,oak,3)+
    p('M0 1L'+len+' '+(31-.8*len)+'l0 16L0 16Z',coral,clay,1));
  drawLab('science.compare-weather-using-local-visible-signs','一扇窗看三种天气线索','点天空、地面和小旗分别改变云、雨点和风。地面湿时，看看雨点是否仍在落。',[C('云量',['云少','云多'],1),C('雨点',['没见','正在落']),C('风的线索',['旗垂下','旗飘动'],1)],(v,k,z)=>{
    const g=schoolYard(v?glass:sky)+tap(0,1-v,sunDisk(53,45,14)+r(v?5:1,i=>cloud(78+i*50,49+i%2*7,1.25))+
      b(19,20,283,37,'transparent'))+
      tap(1,1-k,oval(120,115,65,9,pool)+(k?r(9,i=>drop([61+i*20,69+25*(i%2)],blue,.67)):'')+b(39,61,192,64,'transparent'))+
      tap(2,1-z,breeze(273,67,z?39:4)+b(251,62,75,66,'transparent'));
    return [g,(v?'云多。':'云少。')+(k?'可见雨滴正在落下。':'地面仍湿，现在没看见雨。')+(z?'旗在飘动，有风的线索。':'旗子垂下。'),
      '看云量、正在下的雨和同类轻物的摆动，分别写下。本图是记录图层，三项可独立查看。'];
  });
  drawLab('science.weather-phenomena-symbols-and-week-record','校园一周天气，星期二对上了吗','拖动日历读一周的模拟符号。点记录卡切换预报和实况，特别核对周二下午。',[R('星期',1,7,2,'日'),C('记录',['实况','预报'])],(v,k)=>{
    const codes=[0,k?3:1,2,3,1,2,0],labels=['晴','多云','阴','小雨'],s=codes[v-1];
    const g=chartBG()+r(7,j=>{
      const x=45+j*45,m=codes[j];
      return tap(0,j+1,b(x-20,24,40,64,v===j+1?sun:paper)+txt(x,42,'一二三四五六日'[j],26)+
        [sunDisk(x,64,10),sunDisk(x-6,60,8)+cloud(x,74,.81),cloud(x,72,.93),rainday(x,70,.76)][m]);
    })+xdrag(45+(v-1)*45,94,45)+
      tap(1,1-k,badge(180,124,'学校 · 下午'+(k?'预报':'实况')+' · '+labels[s],deep,225));
    return [g,'周'+'一二三四五六日'[v-1]+'下午'+(k?'预报':'实况')+'为'+labels[s]+'。'+(v===2?'本例预报小雨，实况没见下雨，两项都保留。':'例图沿用一套统一符号。'),
      '连续记录须写日期、时间、地点和天气，区分预报与当时观察。周二预报小雨不代表已下雨。'];
  });
  drawLab('science.water-cloud-rain-growth','看见云，一定能接到雨吗','拖动水滴向下追踪从云中到地面的过程。切换下落途中是否继续蒸发。图中放大水滴，不按大小和速度比例。',[R('过程',0,100,53,'%'),C('情景',['到达地面','途中蒸发'])],(v,k)=>{
    const z=Math.max(0,(v-40)/60),y=48+80*z;
    const g=schoolYard()+r(4,i=>cloud(102+i*49,57,1.85))+
      r(5,j=>drop([109+36*j,y],river,(.14+.7*Math.min(1,v/40))*(1-z*k)))+
      oval(177,131,k?1:1+54*Math.max(0,(v-92)/8),4,k?grass:water)+
      vdrag(42,29+.94*v,.94)+badge(278,121,v<20?'小水滴':v<40?'继续长大':k&&v===100?'未落地':v===100?'到地面':'下落',deep,97);
    return [g,v<20?'云中有小水滴，水蒸气冷凝可形成小水滴。':v<40?'小滴长大，可能产生明显下落。':k?'途中水滴继续蒸发，这一组最终没有到达地面。':'较大的水滴在本图中下落，最终到达地面。',
      '云中有小水滴或冰晶。云多未必下雨，要看是否长大、下落以及落地前是否蒸发。'];
  });
  const directions=['北','东北','东','东南','南','西南','西','西北'];
  drawLab('science.wind-direction-origin-vane','风从哪里来，旗带指向哪里','沿罗盘拖动来风标记，或点八个方向。切换风向标与旗带，比较读图规则。',[R('方位序号',1,8,1,'位'),C('标记',['风向标','旗带'])],(v,k)=>{
    const O=[109,79],pts=directions.map((s,i)=>polar(O,36,45*i-90)),a=(v-1)*45-90;
    const g=b(17,17,184,122,sky)+d(...O,52,paper,deep,1.4)+
      r(8,i=>tap(0,i+1,seg(O,pts[i],smoke,1)+d(...pts[i],15,'transparent')+
        txt(109+72*cos(i*45-90),83+55*sin(i*45-90),directions[i],29,deep,12)))+
      (k?'':arrow(polar(O,28,a+180),polar(O,25,a),blue))+
      (k?arrow(O,polar(O,37,a+180),coral):'')+coursePoint(pts,rangeN(8,1),v)+
      tap(1,1-k,b(206,17,137,122,ice)+barLabel(274,k?'旗带吹向':'箭头指向',121)+
        txt(274,78,directions[(v-1+4*k)%8],73,k?clay:deep,22)+badge(274,115,directions[v-1]+'风'));
    return [g,'来风端在'+directions[v-1]+'。'+(k?'旗带向相反的'+directions[(v+3)%8]+'方飘。':'本图风向标箭头指向来风端。'),
      '箭头指北记北风。旗带向东表示从西边来。选开阔、稳定的记录并注明时段，早晚风向可能改变。'];
  });
  const rotor=(x,y,a,s=1)=>at(x,y,r(4,j=>at(0,0,p('M0 0L-5-30Q16-38 18-28Z',tints[j],deep,1.1)+l(0,0,7,-33,shades[j],2),1,j*90))+d(0,0,4,deep),s,a);
  drawLab('science.small-current-wind-tool-fan-vs-fluid','同样十秒，叶轮朝向改变了什么','拖动秒表看两段记录，点侧向装置改变它与风源的距离。示意按匀速回放，只有十秒总圈数来自原题。',[R('时间',0,10,6,'秒'),C('距离',['相同','乙更远'])],(v,k)=>{
    const g=halves(sky,ice)+r(2,j=>{
      const x=97+166*j;
      return tap(1,1-k,wire([[x,79],[x,109]],deep,3)+
        (j&&k?barLabel(x,'没有记录',99,deep,73):rotor(x,75,v*(j?180:504),.97))+
        barLabel(x,j?'侧向':'迎风',92)+badge(x,120,j&&k?'？':fmt(v*(j?.5:1.4))+' 圈'));
    })+xdrag(41+v*27,97,27);
    return [g,k?'距离也变了，不能只看朝向。更远时的圈数没有给出。':'迎风 '+fmt(v*1.4)+' 圈，侧向 '+fmt(v*.5)+' 圈。图为两组各自的轮面正视图。',
      '固定风源、位置和时间，只改变朝向。原题十秒迎风转 14 圈，侧向转 5 圈。'];
  });
  drawLab('science.wind-strength-same-indicator','两次都是北风，强度也相同吗','逐次点读同一仪器的五次模拟记录。再让乙点换仪器或加遮挡，找出哪些比较会受到影响。',[R('第几次',1,5,3,'次'),C('乙位置',['同样布置','改用布条','靠近墙'])],(v,k)=>{
    const m=[2,3,8,2,3];
    const g=halves(ice,sky)+bars(m,['1','2','3','4','5'],{lo:45,hi:165,top:41,base:108,max:8,on:null,paint:i=>i===v-1?orange:teal}).g+
      r(5,j=>tap(0,j+1,b(45+j*24,28,24,101,'transparent')))+barLabel(263,'北风 · 乙点')+
      tap(1,(k+1)%3,k===1?breeze(242,68,27):rotor(255,79,32*m[v-1],.8))+(k===2?b(299,53,25,70,rock):'')+
      badge(263,123,k?'条件不同':'相对示数 '+m[v-1],deep,115);
    return [g,k?'两点的'+(k===1?'指示物灵敏度':'遮挡条件')+'可能不同，不能用乙点代表全校。':'五次中大多为 2 至 3，第三次短时升到 8。应分开描述通常水平和阵风。',
      '风向表示从哪边来，风力表示强弱。统一仪器、位置条件和观察时段，再多次记录。'];
  });
  drawLab('science.infer-specific-heat-from-comparable-heating-records','温升越少，比热容一定越大吗','拖动记录进度。切换等热量、等温升和不同质量三组题卡。中间帧为恒定净功率示意，终点读原记录。',[R('回放',0,100,100,'%'),C('条件',['等热量','等温升','甲质量加倍'])],(v,k)=>{
    const g=halves(sky,sun)+r(2,j=>{
      const x=97+166*j,m=k===2&&!j?2:1,dt=fmt((k===2?4:k?5:j?5:2)*(k&&!j?v:Math.min(100,v*(k?2:1)))/100);
      return b(x-45,100-m*26,63,26*m,j?orange:pool)+wire([[x-45,45],[x-45,101],[x+18,101],[x+18,45]],deep,2)+
        tempBar(x+39,100,dt,0,6)+barLabel(x,charName(j)+' · 质量 '+m+' 份')+badge(x,122,'升高 '+dt+' ℃',deep,119);
    })+xdrag(35+v*2.87,54,2.87);
    return [g,['等质量、等净吸热，甲升 2 ℃、乙升 5 ℃，甲比热容为乙的 2.5 倍。','相同有效功率、等质量升高 5 ℃，甲用 4 分钟、乙用 2 分钟，甲比热容更大。','升高 4 ℃，甲质量和用时均为乙的两倍，单位质量的比热容相同。'][k]+'以上为终点比较。',
      '用净吸热量除以质量和温升的乘积。若只有一杯额外散热，不能直接当作两杯净吸热相同。'];
  });
  drawLab('science.metal-wood-heat-conduction-path','热信号先到，还是标签离得近','拖动进度看两条温度标签变色。点乙标签改为近端，检查判断为什么改变。色带表示达到相同阈值的范围，时间只作模拟。',[R('进度',0,100,56,'%'),C('木棒标签',['同为 6 厘米','距源 1 厘米'])],(v,k)=>{
    const g=chartBG()+r(2,j=>{
      const y=51+60*j,x=j&&k?117:282,n=(j?6:9)*Math.sqrt(v/100);
      return txt(52,y+4,j?'木棒':'铝棒',59)+b(84,y-10,230,20,j?sand:smoke)+b(84,y-10,Math.min(230,n*33),20,orange)+
        r(7,i=>l(84+i*33,y+10,84+i*33,y+17,ink,1))+
        tap(1,1-k,d(x,y,12,84+n*33>=x?rasp:paper,deep,1.6)+b(x-20,y-18,40,36,'transparent'))+
        txt(x,y-18,(x-84)/33+' 厘米',66,ink,12);
    })+xdrag(85+v*2.16,78,2.16);
    return [g,k?'木棒标签离起点更近，先变色也未必说明它的材料传热更快。':'同样条件下，同距 6 厘米处铝棒标签先变化。图中未测真实导热系数。',
      '同形状、相同受热位置和条件、相同测温距离才便于比较。原题中铝棒更快把热传到同距标签。'];
  });
  drawLab('science.solid-thermal-expansion-evidence','铜锤、铁环和一盏指示灯','沿升温和冷却过程拖动滑块，比较铜锤与环孔的投影。再看固定一端的铁棒能否碰到触点。尺寸变化已夸大。',[R('热状态',0,10,7,'档'),C('过程',['升温','冷却'])],(v,k)=>{
    const n=k?10-v:v,h=28+n,x=208+8*n;
    const g=halves(ice,sun)+d(97,75,39,rock,deep,1.2)+d(97,75,33,paper)+d(97,75,h,orange,clay,1.4)+
      d(97,75,33,'none',deep,2)+barLabel(97,h<33?'有间隙':h===33?'正好等宽':'大于环孔',116,deep,125)+
      b(193,72,12,34,deep)+b(205,83,Math.min(x,273)-205,12,grey)+
      b(273,75,5,31,clay)+wire([[276,74],[276,50],[302,50]],deep,1.5)+bulb(308,50,15,x>=273?gold:paper)+
      badge(263,122,x>=273?'接触 · 亮':'分离 · 灭',deep,116)+xdrag(211+v*8,51,8);
    return [g,'当前锤面'+(h<33?'小于':h>33?'大于':'等于')+'环孔。'+(x>=273?'铁棒端已抵达触点。':'铁棒端和触点之间有空隙。')+'指示灯只用来读接触状态。',
      '原题铜锤热时难通过、冷后又能通过。铁棒受热伸长，在题给连接方式下可接触触点。不同装置还需看连接位置。'];
  });
  drawLab('science.thermal-expansion-fit-gap','把伸缩缝放大，预留多少才不会顶住','拖动桥面端点，按画格模拟两侧伸长。切换预留宽度。记录右边的剩余间隙，画格不代表实际工程尺寸。',[R('每侧伸长',0,4,2,'格'),C('预留',['4 格','8 格'])],(v,k)=>{
    const left=180-(k+1)*18+9*v,n=4*(k+1)-2*v,x=Math.min(180,left);
    const g=b(17,17,326,122,sky)+b(17,112,326,27,pool)+r(2,j=>b(77+188*j,88,15,46,rock)+
      b(j?360-x:22,69,x-22,21,grey,2,deep,1.2))+
      l(180,46,180,116,ink,1,'3 3')+r(11,i=>l(135+i*9,48,135+i*9,57,deep,1.1))+
      badge(180,31,n>0?'剩 '+n+' 格':n===0?'恰好接触':'空间不足',n>0?deep:clay,122)+
      xdrag(left,101,9);
    return [g,n<0?'按自由伸长计算缺 '+(-n)+' 格，图中止于接触，不画两段互相穿过。':'预留 '+4*(k+1)+' 格，减去两侧各 '+v+' 格，还剩 '+n+' 格。',
      '留缝给升温伸长提供空间。原题还提醒量具分度不足时不能精确报 0.03 毫米；相变不能套用固体的一般规律。'];
  });
  drawLab('science.thermal-radiation-through-gap','隔着空隙，挡板改变了什么','上下拖动反射板，查看两条相等距离的直达路径。切到日地模型，辨认能穿过真空的传热方式。',[R('挡板中心',38,114,100,'格'),C('情景',['等距传感器','日地空间'])],(v,k)=>{
    const g=k?darkSky()+sunDisk(78,78,31)+world(282,76,2.1)+r(3,i=>arrow([127,55+i*21],[232,55+i*21],gold)):
      chartBG()+b(36,29,27,96,orange)+r(2,i=>{
        const y=47+60*i,blocked=Math.abs(y-v)<=19;
        return arrow([64,y],[blocked?182:261,y],ochre)+
          d(278,y,14,blocked?sky:gold,deep,1.5)+txt(313,y+4,charName(i),19);
      })+b(182,v-19,7,38,grey)+vdrag(185,v,1);
    return [g,k?'太阳与地球之间大部分空间几乎没有空气，太阳辐射仍能到达地面。':'被挡住的直达路径有 '+[47,107].filter(y=>Math.abs(y-v)<=19).length+' 条。挡板削弱直达辐射，不能推算实际温升。',
      '同距比较有无遮挡的差异。房间中即使没有接触，仍不能凭此排除空气流动带来的热量。'];
  });
  const streetLamp=(x,y,on)=>at(x,y,l(0,0,0,-53,smoke,4)+l(0,-53,30,-53,smoke,4)+
    (on?polygon([[24,-50],[33,-50],[63,0],[-5,0]],'#ffd46366','none',0):'')+b(19,-54,18,8,on?gold:grey));
  drawLab('science.compare-energy-designs-for-equal-delivered-service','灯都照够时间，才看省多少电','拖动小时数，在两组功率下比较同一照明服务。点乙灯模拟提前熄灭。画面显示每盏每晚耗电。',[R('规定时长',1,8,4,'小时'),C('两灯功率',['15 与 10 瓦','18 与 15 瓦']),C('乙灯',['照满','早灭一小时'])],(v,k,z)=>{
    const a=v*(k?18:15),m=(v-z)*(k?15:10);
    const g=darkSky()+r(2,j=>{
      const x=42+161*j;
      return tap(2,1-z,streetLamp(x+31,85,!j||!z)+barLabel(x+67,[a,m][j]+' Wh',75,deep,100))+
        lineBar(x,121,119,j?m:a,144,j?gold:teal,10);
    })+xdrag(133+(v-1)*11,63,11);
    return [g,'甲 '+a+' 瓦时，乙 '+m+' 瓦时。'+(z?'乙少亮一小时，服务不等，不能把全部差值算作节能。':'同范围、同照度和时长下少用 '+(a-m)+' 瓦时。'),
      '15 瓦与 10 瓦各亮 4 小时差 20 瓦时；18 瓦与 15 瓦亮 8 小时差 24 瓦时。光伏方案还要核对供能、储能和补充用电。'];
  });
  drawLab('science.junior-carbon-ledger','把移除量从排放账中扣除','横拖移除条，点上方排放条对齐净零。切换原题后可恢复记录。拖动后为假设值，单位都是吨。',[R('移除量',0,550,125,'吨',5),C('年排放',['校园 100','某区 540','甲地 50'],1)],(v,k)=>{
    const a=[100,540,50][k],m=[20,125,50][k],z=a-v;
    const g=chartBG()+lineBar(43,52,270,a,550,ochre,15)+lineBar(43,96,270,v,550,teal,15)+
      dashed([43+270*a/550,41],[43+270*a/550,115])+
      tap(0,a,txt(175,36,'排放 '+a+' 吨 · 移除 '+v+' 吨',245,deep,14)+b(39,42,278,20,'transparent'))+xdrag(43+270*v/550,96,270/550)+
      tap(0,m,badge(179,125,'恢复记录 · '+m+' 吨',deep,177));
    return [g,(m===v?'原记录':'假设')+'净排放 '+a+' − '+v+' = '+z+' 吨。'+(z===0?'同一范围内两端平衡。':z>0?'仍有净排放。':'移除多于排放。'),
      '三组净排放分别为 80、415、0 吨。出现历史高点不等于净零，应对影响的防洪工程也不能直接当作移除量。'];
  });
  drawLab('science.read-energy-status-with-comparable-denominators','总量更多，占比一定更高吗','拖动乙地总发电量，固定该方式的发电量。点图签查看绝对量或所占份额。单位为亿千瓦时。',[R('乙地总量',20,120,90,'亿千瓦时',5),C('比较',['绝对量','份额'],1)],(v,k)=>{
    const z=1800/v,a=30-z;
    const g=halves(mint,sky)+r(2,j=>{
      const x=97+166*j,total=j?v:40,n=j?18:12;
      return tap(1,1-k,barLabel(x,charName(j)+' · '+n+' / '+total)+d(x,81,32,paper,smoke,1)+
        arcPath([x,81],32,-90,-90+360*n/total,teal,2,true)+d(x,81,20,paper)+
        txt(x,86,k?fmt(100*n/total,1)+'%':n,42,deep,13));
    })+xdrag(196+(v-20)*1.32,125,1.32);
    return [g,k?'甲占 30%，乙约 '+fmt(z,2)+'%，甲减乙约为 '+fmt(a,2)+' 个百分点。':'甲 12，乙 18。乙绝对量较大，但还需核对各自的分母。',
      '乙地总量为 90 时占 20%，比甲低 10 个百分点。全球能源消费与我国发电量的地区、对象和分母不同。'];
  });
  drawLab('science.rechargeable-renewable-process','顺着电线追到上游能源','把追踪点从灯移向充电电池，再追到上游。切换四份供电档案，看看能否仅凭充电区分能源来源。',[R('追到第几站',1,3,2,'站'),C('记录',['未提供','日照','风能','煤炭'])],(v,k)=>{
    const g=chartBG()+l(54,76,294,76,deep,3)+bulb(54,72,17)+
      b(149,59,62,31,paper,5,deep,2)+b(156,66,43,17,teal)+b(211,68,5,12,deep)+
      tap(1,(k+1)%4,d(296,76,35,paper)+[txt(296,84,'？',51,ink,26),sunDisk(296,75,20),rotor(296,76,21,.85),pebble(296,76,1,night)][k])+
      barLabel(177,['用电装置','充电电池','电的来源'][v-1])+
      xdrag(54+120*(v-1),119,120);
    return [g,v<3?'灯和电池相同，充电次数不能说明上游资源能否补给。':['供电来源缺失，不能判断。','模型上游是日照，太阳能可再生。','档案中电力来自可再生的风能。','档案中电力来自煤，煤属不可再生资源。'][k],
      '电池储存外部得到的电能。即使充电频率相同，风能和煤炭的补给时间尺度也不同。'];
  });
  drawLab('science.wuhan7l-compare-polymer-service-and-disposal-records','完成相同任务，袋数和废弃数分开算','点不同任务的原始记录。拖动分发次数看重复使用的示意，活动结束才核对废弃数。每格代表一个物品。',[R('已完成',1,6,6,'轮'),C('资料',['48 次分发','30 份材料']),C('统计',['共用过','已废弃'])],(v,k,z)=>{
    const n=k?5:8,q=k?6:8,a=n*v,m=Math.min(a,q);
    const g=halves(mint,sky)+r(2,j=>{
      const x=97+j*166;
      return tap(2,1-z,barLabel(x,j?'乙 · 循环用':'甲 · 一次用')+
        r(j?m:a,i=>b(x-63+i%8*16,49+Math.floor(i/8)*10,13,8,z&&!k&&v===6&&(!j||i<2)?coral:j?blue:teal,2))+
        badge(x,123,z?(v<6||k?'未给':(j?2:48)+' 个'):(j?m:a)+' 个'));
    });
    return [g,'模拟已送 '+a+' 份。'+(z?(k||v<6?'材料没有提供这时的废弃数。':'甲废弃 48 个，乙废弃 2 个，少 46 个。'):'甲用 '+a+' 个，乙已有 '+m+' 个循环使用。'),
      '48 次分发少用 40 个，少废弃 46 个。另一例 30 份材料用袋 30 与 6 个。全面评价还需质量、使用和处置信息。'];
  });
  const cup=(x,y,h=50,c=pool)=>at(x,y,b(-28,-h,56,h,c,2)+wire([[-29,-66],[-29,0],[29,0],[29,-66]],deep,2)+
    r(5,j=>l(18,-10-j*11,29,-10-j*11,paper,1.8)));
  drawLab('science.dissolving-speed-fair-comparison','同量糖溶完，先看同一个终点','拖秒表重放两杯记录。色点只表示未溶颗粒，减少过程为示意。点乙杯改变判读规则。',[R('秒表',0,40,20,'秒'),C('观察终点',['都看颗粒','乙改看温度'])],(v,k)=>{
    const g=halves(sky,ice)+r(2,j=>{
      const x=97+j*166,end=j?40:20,n=Math.ceil(14*(1-Math.min(1,v/end)));
      return tap(1,1-k,cup(x,107)+r(n,i=>d(x-21+i%7*7,100-9*Math.floor(i/7),3,paper,blue,.6))+
        barLabel(x,charName(j)+' · '+(k&&j?'改看温度':'看颗粒'))+
        txt(x,128,k&&j?'终点未知':n?'还有颗粒':end+' 秒全溶',121));
    })+xdrag(38+v*7,53,7);
    return [g,k?'乙另看温度，终点不统一，不能直接比较所用时间。':v<20?'两杯都未达到约定终点。':v<40?'甲已在 20 秒全溶，乙还有颗粒。':'两杯都已全溶，甲用时比乙少 20 秒。',
      '比较搅拌影响时，水量、水温、溶质量和终点要一致。甲 20 秒、乙 40 秒全溶，最终溶解量相同。'];
  });
  drawLab('science.fruit-browning-vs-lighting-evidence','白卡也黄了，还能归因于果片吗','拖动照片进度，分别打开暖色光和切面变色图层。把同一白卡当作参照，图中不推断变色的具体原因。',[R('对照进度',0,100,67,'%'),C('照片',['仅变色','仅换灯','两者都有'])],(v,k)=>{
    const g=halves(ice,ice)+r(2,j=>{
      const x=97+j*166;
      return tap(1,(k+1)%3,b(x-72,25,144,105,smoke)+
        d(x-25,78,37,coral,clay,1.5)+d(x-25,78,32,'#fff1d1')+
        shade(j&&k!==1?v/100:0,d(x-25,78,32,'#aa6735'))+seed(x-25,78,.68,oak)+
        b(x+23,46,39,61,paper)+shade(k&&j?v/190:0,b(x-72,25,144,105,gold))+
        barLabel(x,j?'后拍':'起始',78));
    })+xdrag(28+3*v,125,3);
    return [g,v===0?'先看相同的切面与白卡。':['同一照明下白卡基本不变，果片切面外观改变。','白卡与切面一起偏黄，仅凭这种照片不能断定果片自身变色。','两种变化叠加，应重新对齐照明再比较。'][k],
      '用同一照明、拍摄设置、位置和白卡比较切面，也保留未切表面。即便颜色改变，原因还需核查。'];
  });
  drawLab('science.inhaled-exhaled-gas-evidence','吸入、呼出的两条成分带','点氧气和二氧化碳的色带，切换成分。放大低比例区再复查原题给出的数据。仅判读教材记录。',[C('成分',['氧气','二氧化碳']),C('显示',['0 到 25%','0 到 5%'])],(v,k)=>{
    const a=v?[.03,4]:[21,16],max=k?5:25;
    const g=chartBG()+r(2,j=>tap(0,1-v,
      txt(50,54+42*j,j?'呼出':'吸入',50)+lineBar(79,49+42*j,193,Math.min(max,a[j]),max,v?ochre:teal,18)+
      (a[j]>max?arrow([246,49+42*j],[278,49+42*j],ink):'')+
      txt(307,54+42*j,a[j]+'%',58,deep,14)))+
      r(6,j=>txt(79+38.6*j,127,j*max/5,34,deep,12));
    return [g,(v?'二氧化碳从约 0.03% 增至约 4%。':'氧气从约 21% 降至约 16%。')+(!v&&k?'箭头表示超出当前刻度。':'呼出气体中氧气仍多于二氧化碳。'),
      '原题中呼气对应的石灰水浑浊更明显，支持其二氧化碳较多。数据说明呼出气体里仍有氧气。'];
  });
  drawLab('science.read-element-cells-without-confusing-a-substance','在元素格里找到原子序数','点方格中的数字和符号，再切换镁、硅、氧。按原子序数查模型中质子数，右侧只做计数。',[C('元素',['镁','硅','氧']),C('读取',['序数','符号','相对质量'])],(v,k)=>{
    const n=[12,14,8][v],sym=['Mg','Si','O'][v],m=[24.31,28.09,16][v];
    const g=halves(sun,ice)+r(3,j=>tap(1,j,tile(33,25+35*j,127,33,[n,sym,m][j],k===j?gold:paper)))+
      r(n,j=>d(213+j%5*24,50+Math.floor(j/5)*23,8,teal,paper,1.6)+txt(213+j%5*24,54+Math.floor(j/5)*23,'+',12,paper,11))+
      badge(263,122,n+' 个质子');
    return [g,[n+' 是原子序数，对应 '+n+' 个质子。中性原子有同样数目的电子。',sym+' 是元素符号。',m+' 是本图取用的近似相对原子质量，不是质子数。'][k],
      '元素格不能鉴定未知样品。氧气与水都含氧元素，O₂ 只含氧元素，H₂O 还含氢元素。'];
  });
  drawLab('science.separate-scale-boundary-from-atom-conservation','天平读数变小，原子少了吗','拖过反应前后两帧，点称量边界切换封闭、开放两份独立记录。模拟粒子只核对数目，不与 0.6 克逐一换算。',[R('进程',0,100,74,'%'),C('边界',['封闭','开放'])],(v,k)=>{
    const u=v/100,g=halves(sky,ice)+digital(96,126,v!==0&&v!==100?'回放中':k?v?'−0.6 g':'基线':'126.4 g')+
      wire([[41,44],[41,99],[155,99],[155,44]],deep,2)+
      tap(1,1-k,b(38,42,120,8,k?'#ffffff52':rock,2,deep,1))+
      r(6,i=>{
        const P=[59+i%3*32,66+Math.floor(i/3)*20],Q=[[59,87],[76,85],[96,74],[113,72],[136,88],[89,k?25:58]][i];
        return d(...mix(P,Q,u),7.5,i<4?teal:orange,deep,1.1);
      })+barLabel(261,'全部原子')+r(2,j=>r(j?2:4,i=>d(225+i*25,53+25*j,8,j?orange:teal)))+
      badge(261,99,'甲 4 · 乙 2')+xdrag(205+v*1.12,125,1.12);
    return [g,k?'开放例称量对象减少 0.6 克，同时有气体离开。把边界外的气体一起计入再核对。':'封闭例两次均为 126.4 克，只能说在 0.1 克分辨力下总质量未见变化。',
      '重组前后保留 4 个甲、2 个乙原子。仪器微小波动不能通过删除一个原子来解释。'];
  });
  drawLab('science.trace-element-to-oxide-to-acid-or-base','反应记录支持几段箭头','沿物质类别图选择终点。用钙、碳和反例三份记录核对每个箭头，空白处不自动续写。',[R('查到第几栏',1,3,2,'栏'),C('记录',['钙','碳','氧化铜比较'])],(v,k)=>{
    const names=[['Ca','CaO','Ca(OH)₂'],['C','CO₂','H₂CO₃'],['未列','CuO','不支持']][k],
      g=chartBG()+r(3,j=>tap(0,j+1,tile(21+j*110,53,94,41,names[j],j===v-1?gold:paper)+
        txt(68+j*110,41,['单质','氧化物',['碱','酸','直接成碱？'][k]][j],93,deep,13)))+
      (k<2?arrow([115,72],[131,72])+arrow([225,72],[241,72]):
        dashed([225,72],[241,72],rasp,2))+xdrag(68+110*(v-1),118,110);
    return [g,names[v-1]+'。'+['资料列出金属单质、金属氧化物和碱。','二氧化碳进入水中只有一部分形成碳酸。','这份比较材料不支持氧化铜遇水直接成碱。'][k],
      '箭头仅标所给转化，省略其他物质与条件，并非方程式。一个例子不能证明所有同类氧化物都能这样变化。'];
  });
  drawLab('science.semiconductors-superconductors-use-and-limits','器件控制和线圈电阻是同一件事吗','点芯片切换控制信号，点线圈切换条件。观察线圈直流电阻与系统其他用能分别写在哪里。',[C('器件示意',['截止','导通']),C('线圈条件',['未满足','满足'])],(v,k)=>{
    const g=halves(ice,sky)+tap(0,1-v,
      r(5,j=>l(45,48+j*12,147,48+j*12,v?teal:grey,5))+b(65,38,65,69,deep)+
      tile(77,54,41,36,v?'通':'断',v?gold:paper))+
      tap(1,1-k,r(7,j=>oval(223+j*13,63,15,26,'none',k?blue:clay,3))+
        badge(263,103,k?'直流电阻为零':'未达超导条件',deep,135))+
      txt(97,126,'半导体开关',130)+txt(263,129,'另看制冷用能',140,ink,13);
    return [g,(v?'控制信号使示意开关导通。':'示意开关截止。')+(k?'线圈满足超导条件，但维持低温还可能耗能。':'不能把线圈标成零直流电阻。'),
      '半导体可用作受控开关。超导需满足特定条件。器件类别不等于实际测得的电阻值。'];
  });
  drawLab('science.ozone-depletion-versus-greenhouse-warming','两条辐射路径，各查什么数据','拖动辐射标记，点图层切换紫外和红外路径。每条箭头只举一部分辐射，数量和距离不按比例。',[R('路径进度',0,100,44,'%'),C('观察',['太阳紫外','地表红外']),C('大气作用',['被吸收','直接穿过'])],(v,k,z)=>{
    const P=k?[[89,113],[183,61],z?[275,23]:[273,113]]:[[82,38],[179,66],z?[275,112]:[179,65]],steps=[0,50,100],
      g=b(17,17,326,122,sky)+b(17,111,326,28,grass)+sunDisk(54,44,19)+
      tap(1,1-k,b(19,56,322,20,k?warm:plumice)+txt(99,71,k?'温室气体':'臭氧层',109))+
      arrow(P[0],P[1],k?rasp:violet)+(k||z?arrow(P[1],P[2],k?rasp:violet):'')+
      barLabel(248,k?'长期辐射收支':'地表紫外',120,deep,127)+coursePoint(P,steps,v);
    return [g,k?'温室气体吸收并重新发射部分地表红外辐射。图示只选一个方向，另有向外的辐射。':'平流层臭氧可吸收一部分紫外辐射。臭氧减少时，地表可能接收到更多紫外线。',
      '比较同地同季的高空臭氧和地表紫外资料。分析温室效应增强需核查长期气候、温室气体和辐射收支。'];
  });
  drawLab('science.solar-heater-test-evaluate-improve','同样照十五分钟，比较水温增加量','拖动时间，点乙组切换水量条件。两条模拟记录只用于练习同口径复测，未给的温度不推算。',[R('模拟照射',0,15,15,'分钟'),C('水量',['相同','乙不同'])],(v,k)=>{
    const g=halves(sun,sun)+r(2,j=>{
      const x=97+j*166;
      return tap(1,1-k,sunDisk(x-38,53,17)+r(3,i=>arrow([x-17+i*13,43],[x+10+i*13,72],ochre))+
        b(x-64,76,129,30,deep)+b(x-57,84,j&&k?54:114,14,pool)+
        badge(x,123,j&&k?'待复测':charName(j)+' · '+fmt(20+v*(j?.4:.2))+' ℃',deep,114));
    })+xdrag(97+v*11,73,11);
    return [g,k?'水量改变，不能直接沿用乙组数据。':'同起温 20 ℃。模拟甲升 '+fmt(v*.2)+' ℃、乙升 '+fmt(v*.4)+' ℃，温升相差 '+fmt(v*.2)+' ℃。',
      '原项目比较初温和照射 15 分钟后的温度。统一照射方向、阳光、水量和时间，再评价设计、制作与效果。'];
  });
  const hillsidePlot=(x,y,rise,cover)=>at(x,y,polygon([[0,0],[87,rise],[87,rise+18],[0,rise+18]],sand,clay,1.3)+
    (cover?r(7,i=>grassBlade(6+12*i,(6+12*i)*rise/87,.5)):r(6,i=>d(8+13*i,4+i*rise/6,2.6,clay)))+
    r(3,i=>mist(6+29*i,-20,2)));
  drawLab('science.junior-cover-runoff-comparison','泥沙和水，要分两栏读','点草皮和裸坡的资料卡，切换不同坡度的记录。比较沉降泥沙时注意毫升与克不能直接混用。',[C('比较',['等坡','裸坡更陡']),C('读数',['泥沙','径流'])],(v,k)=>{
    const g=halves(mint,ice)+r(2,j=>{
      const x=97+166*j,n=k?(v?null:j?165:160):j?11:2;
      return tap(0,1-v,hillsidePlot(x-67,49,v&&j?44:25,!j))+
        tap(1,1-k,b(x+26,62,36,48,paper,2,deep,1)+(n==null?txt(x+44,94,'？',30):
        b(x+27,108-n*(k?.25:4),34,n*(k?.25:4),k?river:clay,2)))+
        badge(x,124,(j?'裸坡 ':'草坡 ')+(n==null?'未给':n+(v?' 克':' 毫升')),deep,121);
    });
    return [g,v?'记录为 2 克和 11 克，但裸坡更陡，不能只归因于草皮。':k?'流出 160 和 165 毫升，水量接近不代表泥沙量相同。':'相同坡度时草皮盒沉降沙量 2 毫升，裸土盒 11 毫升。',
      '等坡、同土、同量来水，分别记录水和泥沙。判断流失质量看干泥沙质量，不能只凭水色。'];
  });
  drawLab('science.runoff-ground-cover-compare','少流出的水，都进入深层土壤了吗','拖开径流收集窗查看三组终点记录。点图签对照输入和可收集径流。未收集部分只标去向待查。',[R('揭开记录',0,100,100,'%'),C('同量输入',['300 毫升','200 毫升','100 毫升']),C('看',['径流','未收集'])],(v,k,z)=>{
    const [n,a,m]=[[300,190,120],[200,110,60],[100,68,45]][k];
    const g=halves(sun,mint)+r(2,j=>{
      const x=97+166*j,q=j?m:a,h=48*q/n;
      return tap(2,1-z,hillsidePlot(x-71,49,27,k!==2&&j)+b(x+22,54,43,48,glass)+
        b(x+22,102-h,43,h,river)+b(x+22,54,43,48-h,z?gold:paper))+
        badge(x,122,(k===2?charName(j):j?'覆盖':'裸土')+' '+(v===100?(z?n-q:q)+' 毫升':'待揭开'),deep,130)+
        b(x+21,54,45,48*(100-v)/100,grey,1);
    })+vdrag(179,103-v*.72,-.72);
    return [g,v<100?'向上拖开挡片，再核对终点水量。':z?'未收集的水还可能截留在叶片、表层或其他位置。':
      '两盘径流相差 '+a+' − '+m+' = '+(a-m)+' 毫升。只说明这次控制条件下的径流差异。',
      '保持土、坡度、输入和时段相同。另一份前五分钟数据 180 与 110 毫升，相差 70 毫升，未记录泥沙。'];
  });
  drawLab('science.soil-texture-tests-and-plant-fit','同一把水量尺，三种土的差别','点土样剖面和接水杯，比较同一观察时段的渗水快慢。改变观察时长，检查还能不能直接比较。图示只表示相对快慢。',[C('土样',['砂质土','壤质土','黏质土']),C('时长',['全部相同','右侧较短'])],(v,k)=>{
    const g=chartBG()+r(3,j=>{
      const x=74+j*106,w=7+4*j,h=29-j*10;
      return tap(0,j,b(x-42,29,84,47,tints[j],4,j===v?deep:smoke,1.7)+
        r(3*w,i=>d(x-37+i%w*74/(w-1),38+14*Math.floor(i/w),5.1-j*1.6,clay))+
        wire([[x-29,81],[x-29,115],[x+29,115],[x+29,81]],ink,1.4)+
        (k&&j===2?txt(x,104,'？',27):b(x-28,114-h,56,h,pool,2))+
        txt(x,134,['砂质土','壤质土','黏质土'][j],89,deep,13));
    });
    return [g,k?'时长不同，右杯不能与另两杯直接比较。':['砂粒较多，渗水和透气较强。','壤质土的表现居中。','黏粒较多，黏性较强，渗水较弱。'][v],
      '保持土量、水量、装置和观察时长一致。需要疏松、透气、渗水好的条件时，可对照砂质土资料。'];
  });
  drawLab('science.roots-water-uptake-blank-control','扣掉空白杯也会失去的水','拖动水位回放，点另一份原始记录。中间帧只演示液面下降，终点看两杯下降量之差。',[R('回放',0,100,100,'%'),C('记录',['15 与 4','11 与 3']),C('开口',['相同','不一致'])],(v,k,z)=>{
    const m=k?[11,3]:[15,4];
    const g=halves(mint,sky)+r(2,j=>{
      const x=97+166*j,val=fmt(m[j]*v/100);
      return tap(1,1-k,(j&&z?tile(x-38,55,76,46,'不可比',paper):cup(x,109,50-2*val))+
        (!j?smallStem(x,65,.72)+stroked('M97 61Q77 81 97 100M97 64Q117 85 107 99',oak,1.5):barLabel(x,'空白杯',97))+
        dashed([x-38,59],[x+38,59])+
        txt(x,132,z&&j?'待复测':'少 '+val+' 毫升',133,deep,13));
    })+vdrag(162,58+v*.35,.35);
    return [g,z?'开口不同还可能改变蒸发量，要重新匹配条件。':'有根杯比空白杯额外少 '+fmt((m[0]-m[1])*v/100)+' 毫升。'+(v===100?'结果支持根吸收部分水。':'这是帧间示意。'),
      '相同容器、起始水量、开口与环境，空白杯用于估计非植物造成的失水。两组原题差值分别为 11 和 8 毫升。'];
  });
  drawLab('science.pond-clouding-light-ecosystem-cause-check','池塘更浑，水下为什么更暗','甲日固定，点右边切换乙日和丙日。两根横条分别表示水面与水下 20 厘米的读数。',[C('对照',['甲与乙','甲与丙'],1),C('重点',['水面','水下'])],(v,k)=>{
    const g=halves(sky,sky)+r(2,j=>{
      const x=97+166*j,a=j?(v?90:60):90,m=j?(v?32:36):60;
      return tap(0,1-v,b(x-77,66,154,69,j?rock:pool)+sunDisk(x-50,43,13)+
        (j?r(34,i=>d(x-70+141*(i%9)/9,69+i%4*15,1.8,oak)):'')+
        smallStem(x-52,128,.66)+barLabel(x+16,j?(v?'丙 · 浑':'乙 · 浑'):'甲 · 清',101))+
        r(2,i=>tap(1,i,lineBar(x-32,54+i*47,70,i?m:a,90,i?blue:paper,i===k?16:10)+txt(x+54,59+47*i,i?m:a,36,ink,13)));
    });
    return [g,v?'甲、丙水面同为 90，水下分别为 60 和 32。相同深度下较浑时读数低 28。':'甲、乙水面分别 90 和 60。水面输入也不同，不能只比较清浑。',
      '控制水深与水面光照。另一组同深度清水 80、浑水 35。需要光的水下植物可能受影响，但还要查其他条件。'];
  });
  drawLab('science.seed-germination-needs','十粒种子，哪些算进萌发数','切换记录日期，逐格点开种子卡。只有资料标明已经萌发的才计入，吸水变胖另记。',[R('每组看到第几粒',1,10,10,'粒'),C('同批记录',['第 3 天','第 6 天','另组第 5 天'],1)],(v,k)=>{
    const [a,m]=[[4,1],[8,2],[8,0]][k];
    const g=halves(mint,sun)+r(2,j=>{
      const n=j?m:a,x=97+166*j;
      return barLabel(x,j?'干燥组':'湿润组',106)+r(10,i=>{
        const u=x-54+i%5*27,y=61+32*Math.floor(i/5);
        return tap(0,i+1,b(u-12,y-14,25,29,i<v?paper:smoke)+
          (i<v?seed(u,y,.83)+(i<n?stroked('M'+u+' '+y+'q10 8 0 13',jade,2.4):''):''));
      })+badge(x,123,'已见 '+Math.min(n,v)+' 粒');
    });
    return [g,'两边前 '+v+' 粒按计数顺序示意。'+(v===10?'湿润组多萌发 '+(a-m)+' 粒。':'样本还未看完。')+(k===2?'这是另一批记录。':''),
      '第 6 天湿土 8 粒、干土 2 粒，相差 6 粒。比较水分影响还要控制同批、同温、同空气条件和判定标志。'];
  });
  drawLab('science.growth-bar-claim-control','每格到底是几厘米','拖横向读数线核对两根柱的高度，切换不同纵轴。保留单位和组别，再查条件是否相同。',[R('读数线',0,8,4,'格'),C('记录',['2 厘米一格','1 厘米一格','毫米组','新叶片'])],(v,k)=>{
    const [a,m]=[[4,2],[2,4],[5,7],[6,2]][k],u=['厘米','厘米','毫米','片'][k],scale=k?1:2;
    const g=halves(ice,mint)+r(9,i=>l(39,122-11*i,165,122-11*i,smoke,1))+
      r(2,j=>tap(0,j?m:a,b(57+j*60,122-11*(j?m:a),40,11*(j?m:a),shades[j])+txt(77+j*60,137,charName(j),26,ink,11)))+
      l(36,122-v*11,170,122-v*11,ochre,2)+vdrag(37,122-v*11,-11)+barLabel(262,'每格 '+scale+' '+u)+
      txt(262,73,'当前 '+v*scale+' '+u,129)+badge(263,110,'差 '+Math.abs(a-m)*scale+' '+u);
    return [g,'甲 '+a*scale+'、乙 '+m*scale+'，相差 '+Math.abs(a-m)*scale+' '+u+'。'+(k===2?'品种和浇水都不同，不能只归因于浇水。':k===3?'这是十天内叶片增量。':'按每格代表的长度换算。'),
      '2 厘米一格时，4 格与 2 格相差 4 厘米；1 厘米一格时两格只差 2 厘米。不同指标不能混作同一纵轴。'];
  });
  drawLab('science.junior-inheritance-and-environment','原来高度不一样，换成后代资料呢','切换原观察点与共同环境的记录，点两组来源看条件。株高只示意关系，图中每株代指一组。',[C('阶段',['原地点','共同环境']),C('来源',['甲地','乙地'])],(v,k)=>{
    const g=halves(sky,sky)+r(2,j=>{
      const x=97+166*j;
      return tap(1,j,b(x-70,105,140,27,grass)+
        (!v&&j?b(x-64,30,125,11,grey)+b(x-63,41,125,63,'#29344630'):sunDisk(x-51,43,13))+
        growing(x,113,v?.82+j*.02:j?.46:1)+
        barLabel(x+19,v?'后代 30 株':'来源'+charName(j),92)+boxBand(x-74,21,148,114,k===j));
    });
    return [g,v?'两处来源各 30 株后代在同温同光下，平均高度接近。“只因来源”这一解释变弱。':'原地点遮阴不同，不能把高度差直接认定为可遗传。',
      '比较同环境、多代后代才有助于分辨遗传与环境。子一代暂未表现某性状，不代表以后永远消失。'];
  });
  drawLab('science.junior-plant-respiration-dark','天黑以后，种子的哪项活动还在继续','拖动昼夜标记，比较活种子呼吸与绿叶利用光能。箭头只表示过程，不用来比较快慢。',[R('场景时间',0,24,21,'时'),C('跟踪',['呼吸','光合作用'])],(v,k)=>{
    const day=v>=6&&v<18,x=32+v*12.2;
    const g=(day?schoolYard():darkSky()+b(17,108,326,30,grass))+
      (day?sunDisk(x,39,14):moon(x,39,13))+seed(97,92,2.35)+smallStem(264,120,1.09)+
      tap(1,0,arrow([36,92],[70,92],gold)+arrow([121,92],[160,92],orange)+target(1,k,0,[97,92],24))+
      tap(1,1,(day?arrow([221,45],[246,77],gold):'')+target(1,k,1,[264,85],22))+
      badge(180,121,k?day?'有光':'无光受限':'呼吸继续',deep,109)+xdrag(x,60,12.2);
    return [g,k?(day?'绿色植物可利用光能进行光合作用。':'黑暗时缺少光，光合作用受限。'):'活种子可在黑暗中呼吸，利用有机物中的能量。',
      '原题应归于活种子的呼吸作用。呼吸昼夜都可发生。本图按 6 至 18 时作有光示意，不代表实际日出日落。'];
  });
  drawLab('science.leaf-light-product-comparison','同一片叶，哪一块有淀粉指示','点叶片的左右部分，切换光照和已有检测记录。再去掉起始资料，看看能否认定是新增。',[C('区域',['受光','遮光']),C('查看',['光照','检测']),C('起始资料',['已排除干扰','缺失'])],(v,k,z)=>{
    const g=halves(sky,ice)+p('M25 85Q79-9 168 76Q99 160 25 85Z',leaf,jade,1.5)+l(28,85,164,76,jade,2)+
      (k?oval(64,83,23,17,violet):sunDisk(49,39,13)+b(101,40,45,76,night))+
      target(0,v,0,[67,82],17)+target(0,v,1,[123,78],17)+
      tap(1,1-k,barLabel(263,z?'起始未知':v?'遮光区':'受光区')+focus(263,75,32)+
        d(263,75,23,k?v?warm:violet:v?night:leaf)+badge(263,123,k?v?'未见指示':'有指示':'观察光照',deep,103));
    return [g,z?'起始材料缺失，不能排除原有淀粉造成的差异。':k?'同叶受光区有淀粉指示，遮光区没有相同表现。':'用同一片叶的两个区域，核对光照这一项差别。',
      '在排除原有干扰的条件下，受光与遮光的记录支持光有助于叶片积累淀粉。颜色是检测示意。'];
  });
  drawLab('science.plant-factory-technologies-and-seed-germination','同样占地，怎样增加种植位置','竖拖种植架增加层数，点灯、管道或换气扇查看对应条件。每层三盘只是计数示意。',[R('架层数',1,3,2,'层'),C('设施',['灯带','水肥管','通风扇'])],(v,k)=>{
    const g=chartBG()+l(46,28,46,130,deep,5)+l(202,28,202,130,deep,5)+r(v,i=>{
      const y=129-35*i;
      return b(46,y-4,156,5,rock)+tap(1,0,b(53,y-34,139,5,k===0?gold:smoke))+
        r(3,j=>b(54+48*j,y-11,42,8,teal)+grassBlade(76+48*j,y-10,.8));})+
      tap(1,1,b(62,36,6,86,k===1?river:smoke)+d(65,86,16,'transparent'))+
      tap(1,2,rotor(274,62,k===2?45:0,.9))+vdrag(202,96-(v-1)*35,-35)+badge(275,118,v*3+' 盘');
    return [g,v+' 层共有 '+v*3+' 个种植盘位置，占地保持相同。'+['灯带提供光照。','管道对应灌溉和营养供给。','风扇帮助交换空气。'][k],
      '增加层数可以利用上方空间，实际产量还与温度、光、水、营养和运行条件有关。'];
  });
  drawLab('science.plant-leaf-water-loss-record','透明套内的水滴从哪里来','拖看叶片、水蒸气与内壁水滴三层图。切换盆土是否被套入，辨认其他可能水源。',[R('观察层',1,3,3,'层'),C('套内',['仅枝叶','连盆土一起'])],(v,k)=>{
    const g=halves(mint,sky)+r(2,j=>{
      const x=97+j*166;
      return b(x-32,105,64,26,clay)+l(x,105,x,47,jade,3)+(j?'':smallStem(x,106,.9))+
        tap(1,1-k,b(x-56,24,112,k?111:73,'#79bbcb22',14,blue,1.4))+
        (v>=2&&!j?arrow([x+18,74],[x+40,49],river,'4 4'):'')+
        (v===3&&!j?r(4,i=>drop([x-43+i*28,36],river,.58)):'')+(k?txt(x,124,'土壤',60,paper,12):'');
    })+xdrag(27+(v-1)*150,95,150);
    return [g,k?'盆土中的水也会蒸发，袋壁的水滴可能不只来自叶片。':['两边枝条的差异在是否有叶。','虚线表示部分水以水蒸气散发到空气中。','套内壁的液滴为水蒸气凝结形成的液态水。'][v-1],
      '比较有无叶片要控制照明、套袋和其他水源。图中水滴只表示现象，不能当作散失水量。'];
  });
  drawLab('science.plant-watering-check-soil-moisture','先看哪一盆的土','点植物旁的标记，取出这盆的观察卡。翻开第二张记录，按“仍湿就等一等”的课堂约定判断。',[C('查看',['红签盆','蓝签白盆']),C('蓝签记录',['未看','干','湿'])],(v,k)=>{
    const g=halves(sun,sky)+r(2,j=>{
      const x=97+166*j;
      return tap(0,j,smallStem(x,81,.8)+polygon([[x-44,79],[x-33,131],[x+33,131],[x+44,79]],j?paper:orange,clay)+
        oval(x,80,43,9,j?k===1?sand:k===2?oak:grey:oak)+l(x+28,80,x+28,47,deep,2)+b(x+17,38,26,16,j?blue:coral)+
        target(0,v,j,[x+28,47],19)+txt(x,116,j?['？','干','湿'][k]:'湿',50));
    });
    return [g,v?['白盆记录未知，不能借用红签盆的湿干。','按本例约定，白盆需要补水。','白盆仍湿，按约定等一等。'][k]:'红签位置仍湿，按本例约定先不浇。',
      '分别观察各盆约定位置的土，记录日期和干湿。不能只凭轮值日或旁边一盆的状态决定。'];
  });
  drawLab('science.recognize-flower-petals-and-compare-visible-shapes','从花的正面找到花瓣和花蕊','点花瓣或中心花蕊，在放大窗比对。换到另一朵示意花，比较颜色和外圈形状。',[C('部位',['花瓣','花蕊']),C('对象',['甲花','乙花'])],(v,k)=>{
    const n=k?6:5,c=k?gold:pink,g=halves(mint,ice)+r(n,j=>at(98,78,
      tap(0,0,oval(0,-27,k?12:19,26,c,rasp,1)),1,j*360/n))+
      tap(0,1,d(98,78,16,sun)+r(6,i=>d(...polar([98,78],10,i*60),3,ochre)))+
      target(0,v,0,[98,46],16)+target(0,v,1,[98,78],14)+
      tap(1,1-k,focus(263,69,40)+(v?r(6,i=>d(...polar([263,69],24,i*60),7,ochre))+d(263,69,8,leaf):oval(263,68,k?16:25,34,c,rasp,1.3)))+
      badge(263,124,v?'花蕊':'花瓣');
    return [g,'这幅示意有 '+n+' 片花瓣。'+(v?'中心是花蕊。':'对照两朵花的外圈与颜色。'),
      '两朵花可以都有花瓣和花蕊。外形像小伞属于联想，确认名称还要查叶、枝等资料和图鉴。'];
  });
  drawLab('science.habitat-conditions-use-evidence-not-guess','光照、食物和水怎样影响生活','点植株、水鸟或动物活动区，切换前后。分别跟踪株高记录、觅食线索和贮水结构。',[C('场景',['两盆苗','候鸟','厚叶']),C('记录',['原来','后来'],1)],(v,k)=>{
    const g=schoolYard()+[r(2,j=>tap(1,1-k,growing(91+j*168,118,k?(j?.55:1):.325)+
      barLabel(91+j*168,k?'一周长高 '+(j?1:3)+' 厘米':'共同起点',144))),
      pond(183,98,1.34)+bird(k?236:126,65,1.24)+fish(235,104,.65)+arrow([155,63],[197,63]),
      leafBlade(119,117,2.3,9)+focus(252,79,44)+oval(252,79,34,k?22:9,leaf,jade,1.7)+drop([252,79],pool,k?1.1:.6)][v];
    return [g,['原题这周两组平均长高 3 和 1 厘米，画面只示意增量。判断光照作用要控制品种、水、土和温度。','改变活动地点可能有助获得食物，要结合相近时段的食物记录。','比较厚叶截面，厚叶贮水可能帮助该植物应对干燥。'][v],
      '环境条件影响不同生物的活动。按记录区分可直接看到的变化与适应性的解释。'];
  });
  const insect=(x,y,s=1,active=0,count=6)=>at(x,y,
    r(count,i=>{const z=i%2?1:-1;return wire([[0,0],[z*23,Math.floor(i/2)*21-18],[z*39,Math.floor(i/2)*33-27]],ink,3)})+
    stroked('M-5-26L-23-49M5-26L23-49',deep,2)+
    oval(0,24,16,23,active===3?gold:teal,ink,1)+d(0,-1,15,active===2?gold:grass,ink,1)+
    d(0,-25,11,active===1?gold:leaf,ink,1)+glint(5,-28,2.3)+glint(-5,-28,2.3),s);
  drawLab('science.animal-classify-by-observed-legs','触角和落叶下的足怎样数','拖开叶片，指着胸部两侧的足逐一核对。点触角标记，看看为什么不把头上的线也数进去。',[R('遮挡移开',0,100,0,'%'),C('标记',['胸部','触角'])],(v,k)=>{
    const x=104+v*1.4,g=chartBG()+insect(104,76,1,k?1:2)+
      target(1,k,1,[82,32],13)+target(1,k,0,[104,76],13)+
      xdrag(x,113,1.4,oval(x,113,55,16,leaf,jade,1.2)+l(x-49,113,x+49,113,jade,1.6))+
      badge(251,68,v===0?'看清 4 条':v>68?'看清 6 条':'继续复核',deep,130);
    return [g,(k?'触角连在头部，单独记。':'找连在胸部的三对足。')+(v<=68?'遮挡时只报看清的部分。':'移开遮挡后能核对六条足。'),
      '原图看清四条时，不能填总数为四。反光线、触角和背景线不计入足数。'];
  });
  drawLab('science.insect-body-traits-and-classification','三对足接在哪一段','点头、胸和腹，找触角和足的连接位置。换成只见轮廓的局部图，看看还能不能确认。',[C('部位',['头','胸','腹'],1),C('范围',['全图','局部轮廓'])],(v,k)=>{
    const g=halves(mint,sun)+(k?oval(96,79,24,51,grey):insect(96,79,1.1,v+1)+
      r(3,j=>target(0,v,j,[96,51+27*j],13)))+
      tap(1,1-k,focus(263,69,40)+(k?txt(263,76,'？',55):v===0?stroked('M263 82L242 47M263 82L284 47',deep,3)+d(263,82,14,leaf):
      v===1?r(6,i=>seg([263,70],polar([263,70],32,[-42,42,0,138,222,180][i]),deep,2.5))+d(263,70,13,gold):
      oval(263,70,19,32,teal,deep,1)))+badge(263,123,k?'依据不全':['一对触角','三对足','腹部'][v]);
    return [g,k?'只有局部轮廓，看不到足的连接，不能可靠判断。':['头部有一对触角。','三对足连在胸部。','腹部在胸部之后。'][v],
      '合看头、胸、腹和三对足等特征。不同昆虫作用多样，不能把作用当作共同结构。'];
  });
  drawLab('science.animal-movement-structure-fit','动作发生时，身体哪一部分在动','拖动分镜对照尾部摆动、蹼划水和足部移动。点图签切换观察对象。',[R('慢放',0,100,35,'%'),C('动作',['摆尾','划水','爬行'])],(v,k)=>{
    const x=261-1.5*v;
    const g=b(17,17,326,122,k===2?mint:pool)+
      [fish(x,80,1.6,.8+.49*sin(v*7.2))+target(1,k,0,[x+50,80],23)+arrow([x-15,123],[x-75,123],blue),
      at(96+v,74,l(-17,-32,0,0,clay,6)+polygon([[0,0],[-21,34],[4,38],[28,24]],gold,clay,1.6)+l(0,0,4,38,clay,2),1,45-v*.72)+
        arrow([215,75],[308,75],blue),
      snail(69+v*2,76,2.3)+l(49,92,301,92,oak,3)+arrow([58,122],[133,122])][k]+
      tap(1,(k+1)%3,barLabel(181,['尾部','趾间的蹼','身体下方宽足'][k]))+xdrag(75+v*2,128,2);
    return [g,['鱼的身体和尾部摆动有助前进。画面侧视，用尾部宽窄变化表示摆动。','脚趾间的蹼让脚向后划动时接触更多水。','蜗牛身体下面宽的足接触表面，蚂蚁移动则用腿。'][k],
      '把具体动作与能看见的身体部位配对。动物有翅膀，不等于每次移动都靠翅膀。'];
  });
  const hound=(x,y)=>at(x,y,oval(0,0,43,44,ochreLight,clay,1.4)+
    r(2,i=>oval(i?36:-36,-19,15,26,clay)+glint(i?14:-14,-4,5))+
    oval(0,18,23,18,sand)+oval(0,12,9,6,ink)+stroked('M0 18V25M-8 26Q0 30 8 26',ink,1.4));
  drawLab('science.animal-sense-organs-and-human-help','看、听、闻分别找哪里','点小狗的眼、耳、鼻。再点线索图，看看哪种感觉能帮助它得到信息。',[C('器官',['眼','耳','鼻'])],v=>{
    const g=halves(sun,sky)+hound(96,76)+r(3,i=>target(0,v,i,[[110,72],[60,53],[96,89]][i],12))+
      tap(0,(v+1)%3,[sunDisk(263,68,21),r(3,i=>arcPath([221,65],29+i*17,-35,35,blue,3)),
        flower(264,76,1.6)+r(3,i=>d(239+22*i,42,4,pink))][v]+badge(263,120,['视觉','听觉','嗅觉'][v]));
    return [g,['眼与看到物体的视觉有关。','耳与听到声音有关，如马听见远处声音。','鼻与气味有关，训练过的狗可借助嗅觉寻找物品。'][v],
      '按给出的信息判断主要感觉。靠回声判断位置的例子与听觉有关。'];
  });
  drawLab('science.observe-goldfish-from-body-outline-to-fins','给金鱼画上观察顺序','先看整体，再点头部、侧鳍和尾。拖动分镜对照外形和动作，外形没有告诉你的原因另查资料。',[C('观察',['整体','头部','侧鳍','尾部']),R('分镜',0,8,3,'帧')],(v,k)=>{
    const g=b(17,17,326,122,pool)+swell(31,117,7)+fish(117,76,2,.72+.24*cos(k*45))+
      r(3,i=>target(0,v,i+1,[[78,73],[135,86],[185,74]][i],17))+
      focus(281,74,45)+[fish(279,75,1.02),d(281,73,31,orange)+glint(267,66,5)+arcPath([269,74],26,320,400,clay,3),
      at(278,75,p('M-18-11L22 14L23-14Z',gold,clay,1.3),1,35*cos(k*45)),
      polygon([[250,74],[304,46+8*sin(k*45)],[304,103-8*sin(k*45)]],gold,clay)][v]+xdrag(38+22*k,119,22,'',1);
    return [g,['先看头、躯干、尾。','嘴和鳃盖开合是可见动作，鳃的功能来自说明资料。','侧鳍的动作与游动方向要分别记。','把尾部摆动与同时看到的侧鳍动作分栏。'][v],
      '按同一顺序观察两条鱼。注明看不清的地方，不能单凭一次转向就断定只用哪一部分。'];
  });
  const cellBall=(x,y,h=12,c=grass)=>d(x,y,h,c,deep,1.3)+d(x-1,y+1,h*.4,deep);
  drawLab('science.junior-cell-differentiation','数量增多和功能分化，差别在哪里','拖过相同来源和不同形态两个阶段。点肌细胞、神经细胞或根尖运输区，观察专门结构对应的功能。',[R('示意阶段',1,3,3,'段'),C('查看',['肌细胞','神经细胞','根尖'])],(v,k)=>{
    const g=halves(sky,mint)+cellBall(98,73,24)+arrow([134,75],[211,75])+barLabel(96,'同一来源')+
      (v<3?r(v,i=>cellBall(251+i*37,78,15)):
      [r(3,i=>b(219,50+22*i,97,15,pink)+r(10,j=>l(225+9*j,51+22*i,225+9*j,64+22*i,rasp,1.8))),
        r(6,i=>seg([240,78],polar([240,78],27,42+51*i),violet,2))+cellBall(240,78,15,plumice)+
        wire([[253,78],[302,78],[325,53]],violet,3)+l(302,78,325,100,violet,2),
        r(3,i=>b(225+i*32,42,25,70,mint,4,jade,2)+arrow([237+i*32,99],[237+i*32,54],blue))][k])+
      badge(263,125,v<3?'形态相近':['收缩','传递信号','运输'][k])+xdrag(43+55*(v-1),121,55);
    return [g,v<3?'数目增加、形态接近，还没有展示专门功能。':'出现了与'+['收缩','信号传递','运输'][k]+'相适应的结构，这是分化线索。',
      '同一来源的细胞形成不同结构并承担专门功能，称为细胞分化。根尖图中的长管状细胞和运输功能属于乙区。'];
  });
  drawLab('science.junior-microbe-life-image','公开图版里的三个轮廓','点等大轮廓、小芽和成串小体，再看局部放大。只按课本图注辨认结构，图示不代表真实尺寸。',[C('图版',['二分裂','芽体','孢子'])],v=>{
    const art=j=>[oval(-14,0,13,17,grass,jade,1)+oval(14,0,13,17,grass,jade,1),oval(-6,3,18,23,sun,clay,1.3)+d(13,-11,9,sun,clay,1.3),
      l(0,29,0,5,deep,2)+r(3,i=>l(0,6,i*13-13,-2,deep,1.5)+r(3,m=>d(i*13-13,-5-m*10,4.3,grass,deep,1)))][j];
    const g=halves(ice,mint)+r(3,j=>tap(0,j,b(27,24+j*37,140,34,j===v?gold:paper)+at(61,42+37*j,art(j),.48)+
      txt(118,46+j*37,['等大两体','侧面小芽','成串小体'][j],77,deep,12)))+focus(263,69,43)+at(263,69,art(v),1.15)+
      badge(263,126,['乳酸菌例','酵母例','青霉例'][v]);
    return [g,['相近大小的两个个体是图中二分裂的线索。','母细胞侧面较小的突起是芽体。','图注所说的成串小体是孢子。'][v],
      '乳酸菌、酵母、青霉的题图分别展示二分裂、出芽和孢子。食品的联系与繁殖方式分开说明。'];
  });
  drawLab('science.junior-reproductive-organ-map','产生、输送与发育对应哪里','点图中的器官示意。左侧与右侧分别索引两组功能，不把两条路线连在一起。',[C('左图',['卵巢','输卵管','子宫']),C('右图',['睾丸','输精管'])],(v,k)=>{
    const g=halves(blush,sky)+
      p('M73 53Q96 38 120 53Q122 74 103 83L102 104H91L90 84Q70 72 73 53Z',pink,rasp,2)+
      r(2,i=>at(96,59,'<g transform="scale('+(i?-1:1)+' 1)">'+stroked('M-22-4Q-53-33-62 6',rasp,4)+oval(-47,16,10,7,sun,clay,1.3)+'</g>'))+
      stroked('M245 91Q224 49 269 42Q312 41 286 79',blue,5)+oval(246,89,14,19,warm,clay,1.6)+
      r(3,i=>target(0,v,i,[[49,75],[144,44],[96,62]][i]))+
      r(2,i=>target(1,k,i,[[246,89],[277,43]][i]))+
      badge(97,123,['产生卵细胞','输送卵细胞','胚胎发育'][v],deep,118)+badge(263,123,k?'输送精子':'产生精子',blue,113);
    return [g,['卵巢产生卵细胞。','输卵管输送卵细胞。','子宫是胚胎通常着床并持续发育的器官。'][v]+(k?'输精管负责输送精子。':'睾丸产生精子。'),
      '产生与输送是不同功能。题图只需标明相应器官和功能，示意图省略其余结构。'];
  });
  drawLab('science.match-sensory-organs-to-stimuli-and-signals','从刺激进入感受器，再到大脑','沿神经信号路径拖动光点，切换眼、鼻、舌和皮肤。只追踪感觉信息这一段。',[R('进度',0,100,44,'%'),C('刺激',['光','气味','味道','触压'])],(v,k)=>{
    const pts=[[49,78],[127,78],[198,64],[266,78]],dist=[0,33,66,100];
    const g=chartBG()+wire(pts,deep,3)+[sunDisk(46,77,17),flower(46,79,1.4),ball(49,78,15),arrow([45,42],[45,77],blue)][k]+
      focus(127,78,27)+[oval(127,78,21,11,paper,ink,1)+glint(127,78,8),stroked('M130 58L113 88H135',clay,4),
        oval(127,79,13,21,pink,rasp,1)+r(6,i=>d(122+i%2*10,68+9*Math.floor(i/2),2,rasp)),b(107,66,40,22,sand)+l(107,65,147,65,rasp,3)][k]+
      r(7,i=>d(...polar([280,74],14,51*i),15,pink,rasp,1))+coursePoint(pts,dist,v)+
      barLabel(127,['眼内感受器','鼻腔嗅上皮','舌上味蕾','皮肤感受结构'][k],116,deep,123)+txt(279,127,'大脑',74);
    return [g,(v<33?'外界刺激作用于感受部位。':v<100?'此段为信息经神经传递的示意。':'到达大脑，感觉形成。')+['光被眼中的感受器感受。','嗅觉提供气味线索。','味蕾可提供甜味线索。','皮肤有感受触压等刺激的结构。'][k],
      '看到信号灯与随后举手分开分析。气味线索减少时，味蕾仍可能提供甜味信息。'];
  });
  drawLab('science.prepared-micrograph-current-vs-independent-motion','扣掉整幅图像的平移','拖动逐帧指针，点标记将刻痕锁定。同一片段中，哪个点还相对刻痕移动？',[R('帧序',0,100,83,'%'),C('片段',['共同右移','乙另向上'],1),C('视角',['原画面','锁定刻痕'])],(v,k,z)=>{
    const x=z?0:k?-27*Math.min(v/50,1):54*v/100,y=k?-54*Math.max(0,(v-50)/50):0;
    const g=b(17,17,326,122,night)+r(12,i=>l(31+i*27,21,31+i*27,137,deep,1))+r(5,i=>l(22,25+i*27,338,25+i*27,deep,1))+
      tap(2,1-z,r(2,i=>at(85+135*i+x,79,stroked('M-7 0H7M0-7V7',paper,2)+d(0,0,18,'transparent'))))+
      r(2,i=>siteTag(112+54*i+x,106+i*y,charName(i),i?ochre:blue))+
      r(4,i=>d(102+38*i+x,39+i%2*15,4+i,glass))+xdrag(38+v*2.8,127,2.8);
    return [g,k?'乙随刻痕先左移一格，又相对刻痕上移两格。方向改变是独立运动线索。':'两处刻痕与圆点一起向右两格，整幅画面平移可以解释。',
      '静止图不足以判断生命活动。比较录像速度要统一真实时间。十字是刻痕，锁定后只显示相对位移。'];
  });
  const magnetBar=(x,y)=>at(x,y,b(-26,-15,53,30,blue,3)+b(-26,-15,26,30,rasp,2)+txt(-13,4,'N',21,paper,13)+txt(13,4,'S',21,paper,13));
  drawLab('science.magnet-attraction-through-spacer','隔着固定纸板，谁跟着移动','拖动磁铁看两份课堂记录。纸板保持固定，切换不同材料的纸夹。运动范围只示意跟随关系。',[R('磁铁位置',0,100,35,'%'),C('纸夹',['铁','塑料'])],(v,k)=>{
    const x=53+v*2.5,u=k?121:x;
    const g=chartBG()+b(22,73,316,7,warm,2,clay,1)+
      tap(1,1-k,at(u,93,stroked('M-16-7H11Q25 6 11 9H-14Q-20 0-12-2H10',k?blue:deep,3)+b(-21,-16,45,32,'transparent')))+
      xdrag(x,48,2.5,magnetBar(x,48))+badge(180,122,k?'塑料夹未跟随':'铁夹跟随',deep,183);
    return [g,k?'塑料夹在这段记录中不跟随。还可核对拿走隔板时的对照。':'磁铁与铁夹之间隔着纸，铁夹仍随磁铁改变位置。',
      '隔薄纸可吸引铁制物。换厚纸也改变距离，不能只归因于纸的层数。并非所有金属都有相同表现。'];
  });
  drawLab('science.magnet-decoy-color-size','两条蓝色鱼，谁会上升','上移磁铁模拟钓鱼记录，再换同色材料片。观察外形相同而材料不同的表现。',[R('上移',0,60,36,'格'),C('样品',['蓝色鱼','红色牌'])],(v,k)=>{
    const g=halves(sky,ice)+r(2,j=>{
      const x=97+j*166,y=97-(j?0:v*.61);
      return tap(1,1-k,k?b(x-28,y-13,56,26,coral):fish(x,y,.73,1,blue))+
        magnetBar(x,y-(j?v*.61:0)-26)+badge(x,125,j?k?'铝牌':'纸鱼':k?'铁牌':'铁鱼');
    });
    return [g,'同样的'+(k?'红色外观':'蓝色外观')+'，铁制样品跟随磁铁，另一件没有随之移动。',
      '比较颜色是否决定吸引结果，要控制同色、同大小、相同磁铁和起始距离，核对不同材料。'];
  });
  const mug=(x,y,s=1)=>at(x,y,b(24,-16,30,42,'none',12,blue,9)+b(-32,-25,66,62,grey,8,deep,1.2)+
    b(-36,-33,75,12,teal)+l(-18,-16,-18,26,paper,3),s);
  drawLab('science.material-object-multiple-parts','一只杯子有几种材料','点杯盖、杯身和杯把，分别填写材料。切换只有盖子的图片，检查还能判断哪些部分。',[C('部位',['杯身','杯盖','杯把']),C('照片',['完整','仅杯盖'])],(v,k)=>{
    const m=k&&v!==1;
    const g=halves(sun,ice)+mug(85,78,1.2)+
      (k?b(23,56,150,76,sun):target(0,v,0,[77,93],20)+target(0,v,2,[144,86],16))+
      target(0,v,1,[83,45],17)+recorder(193,34,['杯身','杯盖','杯把'].map((s,i)=>s+' · '+(k&&i!==1?'？':i?'塑料':'金属')),v);
    return [g,m?'当前照片没有这个部位的信息，不能用盖子的材料代填。':['杯身属于金属。','杯盖为塑料。','杯把为塑料。'][v],
      '一件物品的不同部件可能由不同材料制成。记录物品、部位与识别依据。'];
  });
  drawLab('science.common-metals-match-names-and-purposes','沿剖面找金属','拖开电线外层示意，看内部材料。点下方图标切换常见用品，只按题签识别。',[R('图层展开',0,100,47,'%'),C('物品',['电线','铁钉','铝箔'])],(v,k)=>{
    const g=halves(mint,sun)+[b(32,66,133,16,clay,6)+b(30,60,136-v,28,blue)+xdrag(166-v,74,-1),
      at(99,71,b(-54,-5,99,10,grey)+b(-58,-15,9,30,deep)+polygon([[42,-5],[59,0],[42,5]],grey,ink),1,v*.8-40),
      at(97,76,b(-44,-29,88,58,grey)+polygon([[-33,-19],[32,-18],[2,22],[-35,26]],smoke,grey),1,v*.5-25)][k]+
      barLabel(262,['电线','铁钉','铝箔'][k])+txt(263,84,['内层 · 铜','铁','铝'][k],122)+badge(263,118,'金属');
    return [g,k?'转动图片，形状和摆放方向不改变它的材料。':'题中电线内芯是铜，塑料外层不属于金属。只移动图层，不操作实物。',
      '铁、铜、铝和银都是常见金属。混合材料物品要逐一查看部件。'];
  });
  drawLab('science.compare-copper-iron-and-aluminium-sample-observations','三张薄片，用的是同一种比较办法吗','点不同的材料记录，切换等尺寸与不等尺寸。对照亮面、声音与形状三种信息。',[C('记录',['光泽','声音','形状']),C('尺寸',['相同','乙较厚'])],(v,k)=>{
    const g=chartBG()+r(3,j=>{
      const x=71+j*109,c=[clay,grey,smoke][j],h=j===1&&k?31:13;
      return tap(1,1-k,barLabel(x,['铜','铁','铝'][j],78)+b(x-39,92-h,78,h,c,2,deep,1)+
        [polygon([[x-23,92-h],[x-8,92-h],[x-16,92],[x-31,92]],paper,'none',0),
          r(2,i=>arcPath([x,79-h],10+i*6,210,330,blue)),l(x-9,92-h,x+9,92-h,deep,3)][v]+
        txt(x,123,['亮了一些','有声音','看受力处'][v],95,deep,12));
    });
    return [g,k?'乙的厚度也变了，不能只凭弯曲差异判断材料。':['三种样片的相应位置都有变亮的记录。','声音记录归在轻敲栏，本图不播放音频。','受力处形状是否变化另列一栏。'][v],
      '用同长、同宽、同厚样片，在相同位置和相同条件下比较。结论只适用于这次所测样品。'];
  });
  drawLab('science.connect-a-frame-and-document-tool-uses','两张纸条的孔能同时穿过吗','拖动竖条与横条的孔对齐，点圆扣，查看这个接头。只模拟纸条的连接。',[R('竖条横移',0,10,3,'格'),C('圆扣',['取下','放上'])],(v,k)=>{
    const x=67+19*v,ok=v===5;
    const g=chartBG()+b(31,88,152,37,warm,7,oak,1.5)+d(162,106,8,paper,clay,1.4)+
      b(x-15,25,30,100,'#75b9caad',6,blue,1)+d(x,106,8,paper,blue,1.2)+xdrag(x,51,19)+
      tap(1,1-k,ball(k&&ok?162:304,k&&ok?106:73,13,gold)+badge(257,121,ok?k?'两个孔已扣住':'孔已对齐':'先对齐',deep,111));
    return [g,ok?k?'圆扣通过两个孔，还要核对移动后这个角是否保持连接。':'两孔重合，可以点圆扣。':'把两个孔的中心对准，避免只连住一张纸。',
      '纸条用圆扣连接重叠的孔。两根没有孔的棒，题中另有束住接头后再比较的记录。'];
  });
  drawLab('science.diagram-flowchart-decision','判断框换个问法，动作变了吗','拖动亮度条。切换“不超过”和“超过”两种问法，看看是、否两条出口怎样交换。',[R('盒内亮度',4,12,8,'格'),C('判断',['不超过 8 格？','超过 8 格？'])],(v,k)=>{
    const pass=v<=8,g=chartBG()+b(30,34,76,84,night)+r(v,i=>b(35+i%4*17,40+23*Math.floor(i/4),13,18,gold))+
      polygon([[113,78],[174,28],[233,78],[174,128]],sun,ochre)+txt(174,82,k?'＞ 8？':'≤ 8？',79)+
      r(2,j=>tap(1,1-k,arrow([204,78+(j?20:-20)],[254,45+62*j],j===+!pass?teal:smoke)+
        tile(252,30+62*j,83,30,(j===k?'是':'否')+' · '+(j?'改进':'通过'),j===+!pass?gold:paper)));
    return [g,v+' 格，判断答案为“'+(pass!==!!k?'是':'否')+'”，接下来'+(pass?'通过。':'加遮光层再测。'),
      '不超过 8 格包含 8。改问是否超过时，两个出口的“是”和“否”互换，实际规则不变。'];
  });
  drawLab('science.engineering-compare-user-evidence-test-iteration','入口移到前沿，使用问题解决了吗','拖动收纳箱入口，保留原高度与标牌。切换试用记录，比较直接观察与尚未验证的改进设想。',[R('入口前移',0,100,28,'%'),C('证据',['原试用','复测前'])],(v,k)=>{
    const x=68+v*1.8,g=chartBG()+b(41,46,258,74,glass,6,deep,1.4)+b(x-24,49,48,14,night)+
      b(139,76,82,28,paper)+txt(180,95,'收纳箱',74)+person(320,122,teal,1.33)+
      dashed([x,56],[316,78])+xdrag(x,49,1.8)+barLabel(233,k?'还待复试':'原入口在左',132);
    return [g,'入口与使用者的水平间距变'+(v?'小。':'化为零。')+(k?'当前还没有复测结果。':'原试用记录用于提出改动。'),
      '保持箱高与标牌可见，把入口前移后请使用者复试。比较其他装置也要固定载荷和路线，保留未解决的问题。'];
  });
  drawLab('science.evaluate-a-pencil-holder-and-test-a-storage-redesign','把六支笔放进去，再看能不能取','横拖隔板改变容量，点夹子移到侧面。模拟每格放一支笔，检查容量与取用是两个问题。',[R('笔位数量',3,6,4,'格'),C('纸夹',['挡短笔','移到侧边'])],(v,k)=>{
    const g=chartBG()+r(6,j=>{
      const x=51+48*j;
      return b(x-19,60,38,62,j<v?glass:ice)+b(x-6,j?42:71,12,j?70:41,shades[j])+
        polygon([[x-6,j?42:71],[x,j?31:59],[x+6,j?42:71]],sand,ink,1);
    })+xdrag(74+48*(v-1),119,48)+tap(1,1-k,b(k?23:39,48,k?10:24,34,deep,3)+barLabel(185,k?'夹子在侧面':'短笔被挡住',139,deep,23));
    return [g,'能放入 '+v+' 支，还剩 '+(6-v)+' 支。'+(k?'移开遮挡后仍要用同一支短笔复试。':'纸夹挡住短笔，容量够也不表示方便。'),
      '原题有两支笔没放进去，说明容量不足。检查稳定性还要保持桌面、笔和取笔动作相同。'];
  });
  drawLab('science.prototype-before-after-same-test','到一米就算完成吗','拖动进度看纸面测试。点车道切换水平改前、下坡改后和零件脱落三份记录，终点只代表各自的测试。',[R('回放',0,100,78,'%'),C('记录',['原型','换坡','掉护盖'])],(v,k)=>{
    const n=[80,110,120][k],x=41+2.06*n*v/100,y=108+(k===1?(x-41)*.18-39:0);
    const g=schoolYard()+l(41,k===1?69:108,303,k===1?116:108,deep,4)+
      tap(1,(k+1)%3,bus(x,y-5,blue)+barLabel(89,fmt(n*v/100)+' 厘米',125))+
      l(247,43,247,126,clay,2,'5 3')+barLabel(247,'1 米',71)+
      (k===2&&v>75?ball(201,121,6,coral):'')+xdrag(45+2.5*v,127,2.5);
    return [g,['原型水平走 80 厘米，未达到一米。','改后下坡走 110 厘米，仍缺原水平条件的记录。','另一例水平走 1.2 米，但护盖脱落，完整性一项未达到。'][k]+'以上为终点记录。',
      '先统一测试条件，再逐条检查要求。某一项改善不能抹去其他限制。'];
  });
  drawLab('science.pitch-design-vibrating-length','自由段越短，振动怎样变','左右移动夹持点。观察相同慢放时段的振动曲线。切换振幅，比较次数与上下跨度。无声音，周期数仅作示意。',[R('自由段',4,8,6,'格'),C('振幅',['小','大'])],(v,k)=>{
    const x=180-17*v,n=64/(v*v),h=k?25:11;
    const g=chartBG()+b(22,80,x-18,38,warm)+l(22,78,x,78,deep,4)+
      r(3,j=>stroked('M'+x+' 78Q'+(x+20)+' 78 180 '+(78+(j-1)*h),j===1?ink:blue,2))+
      xdrag(x,77,-17,b(x-8,54,16,49,teal))+
      wire(rangeN(121).map(i=>[201+1.09*i,78+h*sin(3*i*n)]),teal,2)+barLabel(257,'相同观察时间',144)+txt(262,126,'约 '+fmt(n,1)+' 次',126);
    return [g,'示意中自由段 '+v+' 格，每段时间约振动 '+fmt(n,1)+' 次。增大振幅只让曲线上下跨度变大。',
      '同一条带、相近拨动方式，自由振动部分较短通常振动较快，音调较高。响度和音调分开记录。'];
  });
  drawLab('science.instrument-tuning-and-improvement','振动偏慢，怎样回到目标','拖动纸面调节钮，观察振动与目标线的相对位置。比较前后记录时保持相同条件。本模型不发声。',[R('示意调节',1,9,3,'格'),C('条件',['拨动一致','拨法改变'])],(v,k)=>{
    const g=chartBG()+lineBar(41,54,278,5,10,grey)+lineBar(41,102,278,v,10,blue)+
      l(180,34,180,121,ochre,2,'3 3')+barLabel(87,'目标频率',116)+
      xdrag(41+v*27.8,102,27.8)+badge(255,75,k?'待复核':v===5?'对齐':v<5?'偏低':'偏高',deep,99);
    return [g,k?'拨动方式也变了，改进效果还要同条件复核。':v===5?'已与目标示意线重合。':v<5?'振动频率低于目标，需查可影响频率的因素。':'振动偏快，已越过目标线。',
      '原题中弦偏松时调整松紧，管类要核对长度和吹口。音准与响度是不同的评价项目。'];
  });
  drawLab('science.sound-spreading-around-source','把探测点绕声源移一圈','沿圆环移动探测标记，再让一个探测点远离声源。圆线只表示波前位置，不能由此断定各处响度相同。',[R('方位',1,8,2,'号'),C('布置',['等距','右侧更远'])],(v,k)=>{
    const O=[122,78],pts=rangeN(8).map(j=>polar(O,j===2&&k?84:48,j*45-90));
    const g=b(17,17,326,122,sky)+r(3,i=>d(...O,15+17*i,'none',river,1.2))+d(...O,9,deep)+
      r(8,i=>tap(0,i+1,d(...pts[i],9,paper,deep,1.2)))+
      l(...O,...pts[v-1],ochre,2)+coursePoint(pts,rangeN(8,1),v)+
      tap(1,1-k,tile(218,50,113,55,k?'距离也变了':'同一半径',paper));
    return [g,k?'右侧点距离更远，读数不同不能只解释为方向影响。':'相同距离比较第 '+v+' 个点和其他方向，多个方向有记录可说明声音能向不止一个方向传播。',
      '以声源为中心选择等距离的多处。遮挡后仍有部分声音到达，可能存在绕行或反射。'];
  });
  drawLab('science.rocket-design-test-and-improve','录像中的两支箭头分别指什么','点气流或模型箭头，辨认作用对象。切换对比记录，检查哪些条件一同改变。仅分析纸面模型。',[C('关注',['气流','模型']),C('比较',['同条件','导向也变'])],(v,k)=>{
    const g=darkSky()+at(181,79,flight(0,0,1.24),1,90)+
      tap(0,0,arrow([139,79],[67,79],gold)+barLabel(81,'气流',80,deep,44))+
      tap(0,1,arrow([224,79],[294,79],paper)+barLabel(276,'模型',80,deep,44))+
      target(0,v,0,[91,79],18)+target(0,v,1,[272,79],18)+
      tap(1,1-k,l(38,k?124:112,314,k?96:112,smoke,2,'4 3')+badge(180,127,k?'导向改变':'比较条件一致',deep,128));
    return [g,(v?'模型受到向右的反冲作用。':'图中气流向左。')+(k?'导向也发生改变，不能把差异只归因于模型改动。':'对比还要查同样的测量口径与多次记录。'),
      '反冲方向与排出的气流方向相反。题中的变化应逐项对照，图示不表达速度和距离。'];
  });
  drawLab('science.water-downhill-route','槽低的一头在哪里','竖拖右边的蓝头改变高低，点中间挡板切换通路。红头在左，旗子在右。',[R('蓝头高度',1,7,2,'格'),C('槽中间',['通畅','挡住'])],(v,k)=>{
    const y=119-v*11,t=(y+75)/2,g=b(17,17,326,122,sky)+
      b(37,75,15,59,coral)+b(304,y,15,134-y,blue)+
      l(44,75,311,y,oak,8)+breeze(328,25,5)+
      (v===4?'':arrow([178,t-9],v<4?[k?193:278,k?t-7:y-12]:[k?162:81,k?t-7:63],river))+
      tap(1,1-k,b(168,t-32,20,35,k?rock:'#ffffff55',4,deep,1))+vdrag(311,y,-11)+
      badge(143,123,k?'不连通':v===4?'两端等高':v<4?'蓝头低':'红头低');
    return [g,k?'中间被挡，不能仅凭出口低判断一路流到另一侧。':v===4?'两端等高，没有高低差来指定流向。':v<4?'水沿连通的槽向右边蓝头流。':'右边更高，水往左边红头流。',
      '先找连续通路，再比较两端的高低。低孔与积水之间若没有相连的低路，水不一定能到达低孔。'];
  });
  drawLab('science.sundial-design-angle-and-test','晷盘与地面应夹多少度','沿弧拖动晷针尖，模拟北纬不同地点。侧视图左南右北，晷针与晷盘保持垂直。点北京恢复原例。',[R('北纬',10,75,40,'°')],v=>{
    const O=[124,83],ang=90-v,A=polar(O,57,ang+180),B=polar(O,57,ang),P=polar(O,66,-v),
      g=b(17,17,326,122,sky)+l(27,83,220,83,deep,1.4,'4 3')+
        l(21,137,220,137,oak,3)+polygon([[63,136],[117,84],[154,136]],warm,clay,1)+
        seg(A,B,deep,6)+arrow(O,P,blue)+arcPath(O,37,0,ang,ochre,2.3)+
        wire([polar(O,11,ang),addV(polar(O,11,ang),times(sub(P,O),1/6)),polar(O,11,-v)],jade,1.5)+
        txt(39,75,'南',30)+txt(210,75,'北',30)+tap(0,40,badge(280,36,v===40?'北京 40°':'回到北京',blue,97))+
        txt(278,83,'晷盘倾角',93)+txt(278,118,ang+'°',85,ink,22)+
        coursePoint(rangeN(66,10).map(j=>polar(O,66,-j)),rangeN(66,10),v);
    return [g,'当地北纬 '+v+'°，赤道式日晷的晷盘与水平面夹角为 90° − '+v+'° = '+ang+'°。晷针指向北侧斜上方。',
      '北京约北纬 40°，倾角约 50°。影尖位置不符时，还要核查晷针与晷盘是否垂直、朝向和底座。'];
  });
  drawLab('science.solar-model-size-and-spacing','把月球拉远，直径会改变吗','横拖月球图标，独立调整间距。切换大小画法，找出各图能支持的比较。本图不按真实比例。',[R('图上间距',85,187,144,'格'),C('直径',['故意相同','仅示意大小'],1)],(v,k)=>{
    const x=130+v;
    const g=darkSky()+tap(1,1-k,world(130,78,k?2.48:1)+barLabel(130,'地球',81))+
      moon(x,78,15)+l(130,78,x,78,paper,1,'3 4')+xdrag(x,78,1)+
      badge(183,128,v+' 格 · 非实际比例',deep,193);
    return [g,k?'只表示地球直径大于月球。拖动间距不会改变两者直径。':'两个图标等大，不能用这张图比较真实大小。',
      '按比例展示要分别核对直径与间距。图标一样大的行星图仍可能可靠表达轨道次序。'];
  });
  drawLab('science.solar-system-small-bodies-and-meteor-evidence','行星绕日，流星和陨石在哪里','拖动进度查看两幅独立示意图。点图签切换绕行与入大气现象。轨道和速度均不按比例。',[R('进度',0,100,68,'%'),C('场景',['绕日','进入大气'])],(v,k)=>{
    const O=[157,78],a=v*3.6,P=addV(O,[79*cos(a),38*sin(a)]),Q=mix([83,35],[216,109],v/100);
    const g=darkSky()+(k?b(17,62,326,53,'#5bbac155')+b(17,111,326,28,rock)+
      (v>=37&&v<94?l(...Q,Q[0]-31,Q[1]-17,gold,5):'')+pebble(...Q,.35):
      sunDisk(...O,17)+oval(...O,79,38,'none',pool,1.4)+world(...P,.73)+moon(...polar(P,17,7*a),4)+
      oval(184,78,135,52,'none',smoke,1.1)+d(184-135*cos(a),78-52*sin(a),4,paper))+
      tap(1,1-k,badge(268,126,k?v<37?'入大气前':v<94?'流星现象':v===100?'陨石':'残留物':'地球与月球',deep,116))+
      xdrag(41+v*2.7,22,2.7);
    return [g,k?'入大气的物质产生发光现象称流星；若有残留物落到地面，才称为陨石。图中为有残留物的一例。':
      '地球绕太阳运行，月球绕地球。外侧细线示意另一天体绕日，不能据图读真实轨道。',
      '彗星可绕太阳运行。尘粒入大气可形成流星雨，落地的岩块记录属于陨石证据。'];
  });
  drawLab('science.satellite-use-and-space-mission-constraints','同样在轨，接收的是什么信息','点卫星或地面目标切换任务，再拖动标记沿箭头追踪信息。图示只标任务联系。',[R('传递进度',0,100,48,'%'),C('用途',['通信','导航','遥感'])],(v,k)=>{
    const O=[174,43],A=[62,106],B=[275,106],pts=k===0?[A,O,B]:k===1?[O,B]:[B,O],dist=k?[0,100]:[0,50,100];
    const g=darkSky()+b(17,108,326,31,grass)+
      tap(1,(k+1)%3,spacecraft(...O,1.13))+wire(pts,sky,1.5,'4 3')+cottage(59,96,.57)+
      tap(1,(k+1)%3,k===2?fir(276,121,56):person(275,121,blue))+
      badge(174,121,['转接消息','位置与时刻','植被影像'][k],deep,109)+coursePoint(pts,dist,v);
    return [g,['通信任务把消息转送另一地。','北斗可提供定位、导航和授时服务。图只画一条信号路径，不演示实际定位。','遥感记录可用来对比同一区域多天的植被变化。'][k],
      '货运飞船承担补给，长期驻留和实验还需要空间站。遥感发现水冰线索也不能直接证明可经济取用。'];
  });
  drawLab('science.space-history-mission-tools-and-human-health','有月面照片，就取回样品了吗','点轨道、地表或返回图。切换到人员日志，比较不同任务能提供的证据。',[C('任务',['观测','无人巡视','采样返回','载人在轨'])],v=>{
    const g=darkSky()+world(69,91,2.32)+moon(266,79,38)+
      [spacecraft(157,45,.84)+wire([[170,47],[231,75],[244,48],[170,47]],gold,1.4),
      at(276,42,bus(0,0,teal),.68),arrow([224,56],[103,65],gold)+pebble(166,58,.52),
      spacecraft(169,63,1.14)+person(167,73,blue,.57)][v]+
      tap(0,(v+1)%4,badge(177,124,['远距离影像','地表移动记录','样品返回记录','航天员日志'][v],deep,179));
    return [g,['观测图说明拍到的范围，不证明到达地表。','无人巡视可以从地表记录影像，不等于取回样品。','嫦娥五号是无人月面采样返回，不能写成航天员在现场。','航天员登船、在轨工作和返回日志是载人活动证据。'][v],
      '按观测、无人探测、采样返回和载人任务分别核对。哈勃在地球轨道，中国天眼在地面。'];
  });
  drawLab('science.bib-number-object-record-check','换盘后，还找得到二号石片吗','左右拖动有两条白纹的石片，点标签让编号跟随或留在原处。观察它换到右盘以后，记录指向谁。',[R('移动进度',0,100,68,'%'),C('标签',['跟着石片','留在原处'])],(v,k)=>{
    const x=84+1.92*v;
    const g=halves(mint,sky)+pebble(44,95,.87)+badge(47,54,'1 号',deep,53)+
      xdrag(x,78,1.92,pebble(x,89,1.25)+r(2,i=>l(x-18,89+8*i,x+18,86+8*i,paper,2.7)))+
      tap(1,1-k,badge(k?84:x,120,'2 号',k?clay:deep,66))+barLabel(178,'记录 · 两条白纹',155);
    return [g,k&&v>10?'编号还留在原地，放好后可能找错。':'按 2 号和两条白纹核对同一块石片。',
      '编号要和样品一起移动。两组共用同一套号码时还要写上组名，同时核对表格和照片。'];
  });
  drawLab('science.choose-a-science-learning-method-for-a-question','一枚足印，怎样记录才能复查','依次点足印、尺子和图册，比较看形状、量长度和找资料分别能回答的问题。',[C('方法',['观察','测量','查资料'])],v=>{
    const paw=(x,y,s=1)=>at(x,y,oval(0,6,18,12,oak)+r(4,i=>oval(-20+13*i,-8-(i===1||i===2?9:0),5,8,oak)),s);
    const g=halves(sun,ice)+tap(0,0,paw(90,76,1.73))+
      tap(0,1,b(31,112,132,16,warm)+r(14,i=>l(36+i*9,113,36+i*9,122,oak,1)))+
      tap(0,2,b(197,27,132,79,paper)+paw(232,63,.96)+paw(292,63,.69)+l(263,27,263,107,smoke,2))+
      badge(263,123,['看轮廓','用同一把尺','查图册出处'][v],deep,128)+
      target(0,v,v,[[91,73],[91,117],[261,71]][v],22);
    return [g,['先观察并画出真实形状。','用同一把尺测量，记录共同单位，图中只示意尺的位置。','查大小和形状接近的图例，记下出处，暂不凭相似就认定。'][v],
      '看叶边用观察，量长度用测量。若要核对底座改进效果，还要有前后作品和相同条件下的测试记录。'];
  });
  drawLab('science.object-description-observed-property','粗线、小孔和白纹各在哪里','点三个样品，放大后数一数。切到另一面时，检查原先那句话还能不能当作这一面的记录。',[C('对象',['石片','叶片','圆片']),C('面',['正面','背面缺图'])],(v,k)=>{
    const art=j=>[pebble(0,0,1)+r(2,i=>l(-9,-7+i*8,12,-9+i*8,paper,2)),
      leafBlade(0,17,1.1)+r(3,i=>d(9,-7+7*i,3,snow)),d(0,0,21,warm,oak,1)+r(2,i=>d(-7+14*i,0,4,snow,deep,1))][j];
    const g=halves(snow,ice)+r(3,i=>tap(0,i,at(53,43+34*i,art(i),.72)+tile(81,29+i*34,82,29,['石片','叶片','圆片'][i],v===i?gold:paper)))+
      tap(1,1-k,focus(262,74,48)+(k?txt(262,82,'？',37,deep,24):at(262,74,art(v),1.88)));
    return [g,k?'背面没有给出图，暂不把正面记录套用到背面。':['正面有两条白纹。','叶片右边有三个小缺口。','圆片中央有两个孔。'][v],
      '写明样品、位置、数量和看得见的特征，这样同伴可以再查。'];
  });
  drawLab('science.sensory-observation-tool-match','要看细纹，还是要比长短','沿铅笔拖动观察窗，切换放大镜、直尺和普通观察。图只演示选工具。',[R('观察位置',1,8,5,'格'),C('工具',['放大镜','直尺','直接看'])],(v,k)=>{
    const x=32+v*25;
    const g=chartBG()+b(33,58,198,24,gold)+polygon([[231,58],[253,70],[231,82]],sand,clay,1.5)+
      r(6,i=>l(35,60+i*3,230,60+i*3,ochre,.6))+
      [focus(x,70,28)+r(5,i=>l(x-20,55+7*i,x+20,55+7*i,ochre,1.4))+l(x+19,90,x+36,107,clay,6),
      b(32,92,243,24,warm)+r(10,i=>l(32+25*i,92,32+25*i,107,oak,1.3)),d(x,70,17,'none',deep,1.2)][k]+
      barLabel(290,['看细纹','比长度','看颜色'][k],86,deep,33)+xdrag(x,116,25);
    return [g,['细小纹理可借助放大镜。','量长短要先对齐起点，用同一把尺核对。','比较颜色需保持合适的光线。'][k],
      '按要核对的特征选工具。封闭盒中的样品可以留下外观记录，不需要开盒。'];
  });
  drawLab('science.surface-roughness-same-contact','两块板，比较的是哪一面','拖动同样宽的取样框，核对有无凸点。切换到只给出局部记录时，看看结论能写多远。',[R('观察位置',0,100,55,'%'),C('记录',['同一面','乙背面未知'])],(v,k)=>{
    const x=74+v*2.12,g=chartBG()+r(2,j=>{
      const y=46+j*60;
      return txt(44,y+6,charName(j),22)+b(61,y-19,253,38,j&&k?paper:warm)+
        (j?k?txt(174,y+5,'未给图片',135):r(20,i=>d(77+i*11,y+i%2*13-6,4,clay)):l(70,y,305,y,clay,1.2))+
        b(x-18,y-20,36,40,'#ffffff35',3,deep,1.2);
    })+xdrag(x,76,2.12);
    return [g,k?'背面没有可比的记录，先标明缺项。':'同一面、同大小区域，示例甲比较平滑，乙可见小凸点。',
      '比较时统一观察办法、区域大小和接触轻重。观察了一小块，不能直接代表整块板的两面。'];
  });
  drawLab('science.data-zero-missing-record-meaning','零次、没有看，画在同一个点吗','拖动观察次数，比较已完成的记录。点第三格打开缺测说明。没有观察的地方不连线。',[R('看到第几次',1,4,4,'次'),C('对象',['瓢虫','雨量'])],(v,k)=>{
    const a=k?[0,null,2,0]:[0,2,null,4],rows=a.slice(0,v).filter(j=>j!==null),n=sum(rows),x=i=>52+83*i,y=h=>103-17*h;
    const g=chartBG()+r(4,i=>{
      const c=a[i];
      return tap(0,i+1,(i>=v?'':c==null?txt(x(i),78,'缺测',49,clay):
        (i&&a[i-1]!=null?l(x(i-1),y(a[i-1]),x(i),y(c),teal,2):'')+
        d(x(i),y(c),12,gold,deep,1)+txt(x(i),y(c)+5,c,20))+
        txt(x(i),135,'第'+(i+1)+'次',64,ink,12));
    })+xdrag(x(v-1),119,83);
    return [g,'有效记录 '+rows.length+' 次。'+(k?'按题设合计 '+n+' 毫米，保留缺项。':'平均 '+n+' ÷ '+rows.length+' = '+fmt(n/rows.length)+' 只。'),
      '0 是观察后的结果，缺测没有数值。0、2、缺测、4 三次有效，平均 2 只。四个时段全没测才在题设雨量表中记缺测。'];
  });
  drawLab('science.everyday-product-development-and-progress','同一任务，比较新旧计时卡','拖动进度条，核对两套模拟工具完成任务的时间。点任务卡改变乙的工作量，看看用时能不能直接比较。',[R('回放秒数',0,12,8,'秒'),C('任务',['同样四份','乙只做两份'])],(v,k)=>{
    const g=halves(ice,sky)+r(2,j=>{
      const x=97+j*166,n=k&&j?2:4;
      return tap(1,1-k,barLabel(x,(j?'乙':'甲')+' · '+n+' 份')+
        r(n,i=>b(x-60+31*i,49,27,48,v>=(i+1)*(j?2:3)?teal:paper,3,deep,1))+
        txt(x,127,Math.min(n,Math.floor(v/(j?2:3)))+' 份完成',122));
    });
    return [g,k?'两边任务量不同，不能只凭总用时评价。':'这组模拟记录甲 12 秒做完四份，乙 8 秒做完四份，只比较完成时间。',
      '新旧产品要承担同样任务。比较速度之外，还应按任务查准确性、方便程度与其他要求。'];
  });
  drawLab('science.food-nutrients-and-balanced-meals','餐盘里有哪些不同的食物','分别点米饭、豆类和蔬菜，看看只记录一种和多种的区别。图示用于食物类别识别，不表示份量。',[C('米饭',['移开','放入'],1),C('豆类',['移开','放入']),C('蔬菜',['移开','放入'],1)],(v,k,z)=>{
    const a=[v,k,z],g=chartBG()+oval(180,76,154,57,paper,smoke,3)+
      r(3,j=>{
        const x=91+j*89;
        return tap(j,1-a[j],d(x,73,34,a[j]?tints[j]:ice)+
          (a[j]?[r(16,i=>oval(x-16+i%4*11,56+10*Math.floor(i/4),7,5,paper,rock,.7)),r(6,i=>seed(x-15+i%3*15,65+(i%2)*21,.76,clay)),
            r(3,i=>leafBlade(x,92,1.21,i*36-36))][j]:txt(x,80,'＋',22))+
          txt(x,119,['米饭','豆类','蔬菜'][j],62,ink,13));
      });
    return [g,'目前展示 '+sum(a)+' 类食物。'+(sum(a)<2?'点空位比较不同类别。':'类别增多，不代表能据此判定营养比例。'),
      '食物能提供水、无机盐、蛋白质、糖类、脂肪和维生素等。单种食物无法提供所需的全部营养。'];
  });
  drawLab('science.identify-boat-parts-and-compare-types','朝右行驶的船，哪个部分在前','点船头、船尾、舱与甲板，再切换为帆船，找出受风与支撑的部件。',[C('部位',['船头','船尾','船舱','甲板']),C('船型',['货船','帆船'])],(v,k)=>{
    const g=poolEdge()+polygon([[49,84],[320,84],[279,124],[82,124]],clay,oak,1.6)+
      (k?l(162,26,162,85,deep,4)+polygon([[166,31],[166,77],[222,77]],paper,blue):b(107,52,84,32,ochreLight)+b(201,59,41,25,gold))+
      l(48,84,320,84,sand,5)+b(129,93,96,27,warm)+
      r(4,i=>target(0,v,i,[[292,96],[78,96],[163,106],[241,84]][i],15))+
      arrow([245,38],[308,38],teal)+badge(87,33,['前端','后端','舱内','平坦面'][v]);
    return [g,['前进方向的一端是船头。','后端是船尾。','内部可装东西的空间是船舱。','舱上方平坦面是甲板。'][v]+(k?'帆受风，桅杆支撑帆。':'货船主要运货。'),
      '比较船型可逐项记录船头、船尾、船舱、甲板、动力部件和用途。图为侧视剖面示意。'];
  });
  drawLab('science.test-boat-criteria-and-improve','装四个环，还要看哪两项','点三条试船记录，分别查看载重、平稳和进水。资料没有记录的表现不替它补上。',[C('船',['甲','乙','丙']),C('重点',['载重','进水'])],(v,k)=>{
    const g=poolEdge()+r(3,j=>{
      const x=72+j*108;
      return tap(0,j,polygon([[x-46,73],[x+46,73],[x+30,110],[x-30,110]],warm,j===v?deep:clay,j===v?3:1)+
        (!j?b(x-31,93,62,15,river):'')+r(j===2?3:4,i=>d(x-28+19*i,84,7,'none',ink,3))+
        txt(x,53,charName(j)+'船',87)+badge(x,125,k?['进水','未进水','未给'][j]:j===2?'3 个':'4 个'));
    });
    return [g,['甲船能装四个，但船舱进水。','乙船装四个、平稳且没有进水。','丙船只能装三个，没达到四个的要求。'][v],
      '这组记录只有乙同时满足要求。修改后应采用相同水盆、载荷、放法和观察时间复测。'];
  });
  drawLab('science.pottery-from-clay-and-kiln','黏土到陶器，哪一步已成形','拖动工序卡查看原料、成形、干燥与完成烧制后的成品图。图示只记录顺序和外观。',[R('工序卡',1,4,2,'张')],v=>{
    const g=chartBG()+r(4,i=>{
      const x=62+79*i;
      return tap(0,i+1,b(x-36,22,72,91,i+1===v?sun:paper)+
        (i?at(x,70,p('M-27-20H27L19 17Q0 25-19 17Z',[null,clay,ochreLight,coral][i],oak,1.5)+
          oval(0,-20,27,7,oak)+(i===3?l(-19,0,19,0,paper,3):'')):pebble(x,66,1,clay))+
        txt(x,105,['原料','成形','干燥','成品'][i],63,deep,13));
    })+xdrag(62+79*(v-1),124,79);
    return [g,['天然原料是黏土。','形状已经改变，还不是最终陶器。','这是干燥后的中间状态。','原记录最后是烧制完成的陶器。'][v-1],
      '教材顺序为捏制成形、干燥、入窑烧制、成品。不同陶瓷原料和加工条件有别。'];
  });
  drawLab('science.protect-soil-and-water-use-with-evidence','清洗任务一样，用水少了多少','沿水量条移动读数线，切换洗花盆和洗碗的记录。比较前检查数量和清洁结果。',[R('读数线',0,18,5,'升'),C('任务',['花盆','碗'])],(v,k)=>{
    const a=k?[18,11]:[12,5];
    const g=chartBG()+r(2,j=>tap(0,a[j],lineBar(47,59+45*j,237,a[j],18,j?teal:blue,18)+
      txt(312,64+45*j,a[j]+' 升',52,ink,13)))+
      l(47+v*13.17,34,47+v*13.17,120,ochre,2)+xdrag(47+v*13.17,123,13.17)+barLabel(182,'同样数量 · 都洗净',152);
    return [g,'两种方法用水 '+a.join(' 和 ')+' 升。相同任务下，后者少用 7 升。读数线当前 '+v+' 升。',
      '漏水记录时间不同时先统一时长。60 毫升除以 10 分钟与 20 毫升除以 5 分钟，分别为每分钟 6 和 4 毫升。'];
  });
  drawLab('science.recoverable-material-sort-by-rule','同样是纸，投放规则一样吗','点两张物品卡和回收箱，查看本题的接收条件。这里只用题给公告，不代表各地规则。',[C('物品',['干纸盒','油湿纸','去盖空瓶','带盖空瓶']),C('公告',['干净纸类','去盖空瓶'])],(v,k)=>{
    const g=chartBG()+r(4,i=>{
      const x=51+83*i;
      return tap(0,i,b(x-32,22,64,59,i===v?gold:paper)+
        (i<2?b(x-21,37,42,29,sand,3,oak,1)+(i?d(x,52,11,clay):''):
          b(x-13,42,26,31,pool)+b(x-6,32,12,12,glass)+(i===3?b(x-9,27,18,9,blue):'')));
    })+arrow([51+83*v,81],[180,104],v===2*k?teal:clay)+
      tap(1,1-k,badge(180,119,k?'只收去盖空瓶':'只收干净纸类',deep,187));
    return [g,v===2*k?'所选物品符合当前课堂公告。':'这张卡不能归到当前栏，要再查对应的接收说明。',
      '干净纸盒与油湿纸要区分。公告只收去盖空瓶时，带盖空瓶不能直接归入这一栏。'];
  });
  drawLab('science.resource-origin-to-product-and-recovery','二十份原料，哪几份可由回收料替代','拖动回收份数，在合格产出相同的前提下核对新料。点原料栏切换铜线和石材样板。',[R('回收或余料',0,12,6,'份'),C('任务',['电线用铜','石材样板'])],(v,k)=>{
    const g=chartBG()+r(2,j=>r(20,i=>b(31+i*15,52+j*33,12,23,j&&i>=20-v?teal:clay,3)))+
      tap(1,1-k,barLabel(181,k?'石料 → 石材样板':'含铜矿石 → 铜 → 电线',266))+
      xdrag(331-v*15,121,-15);
    return [g,'棕色是新料。甲用 20，乙用 '+(20-v)+(k?' 块新石料':' 千克新提取铜')+'，乙少用 '+v+'。绿色是替代部分。',
      '原题中 6 份来自回收铜或合适的边角料，20 − 6 = 14 份新料。前提是成品的数量和质量相同。'];
  });
  drawLab('science.shared-environment-link-need-to-resource','经过公园，也给小动物留下空间','拖动人物沿步道前进，点小路切换到穿过植物的路线。比较哪些地方被路线覆盖。',[R('走过',0,100,47,'%'),C('路线',['小路','穿过草丛'])],(v,k)=>{
    const pts=k?[[44,113],[170,75],[307,113]]:[[44,113],[170,122],[307,113]];
    const g=schoolYard()+fir(76,106,67)+plantBed(119,60,119,39)+bird(267,74,1.3)+beetle(185,76,1,.61)+
      tap(1,1-k,wire([[44,113],[170,122],[307,113]],sand,23))+wire(pts,deep,2,'4 4')+
      person(...traverse(pts,[0,50,100],v),blue,1.21)+coursePoint(pts,[0,50,100],v);
    return [g,k?'路线进入草丛，可能踩到植物和落叶区域。':'小路保留人的通行空间，避开旁边的植物和动物活动区域。',
      '同一处环境能供人活动，也为植物和动物提供生长或活动场所。'];
  });
  drawLab('science.water-clear-versus-container-color','红色来自杯壁，还是水样','拖动透明查看窗检查同一份模拟水样，切换不同颜色的杯壁。两杯的光线保持相同。',[R('对照窗位置',0,100,35,'%'),C('杯壁',['红色','蓝色'])],(v,k)=>{
    const x=64+v*2.32;
    const g=halves(ice,ice)+r(2,i=>tap(1,1-k,cup(97+i*166,115,53,i?snow:k?blue:coral)+barLabel(97+i*166,i?'透明杯':'有色杯')))+
      d(x,84,28,'#ffffff35',deep,1.6)+xdrag(x,119,2.32);
    return [g,(x<133?'左杯的外观颜色受杯壁影响。':x>226?'右侧同样的水样放在无色杯中没有明显颜色。':'移动到杯中比较。')+'图中浅蓝白只用来显示水面。',
      '同样白光、相同位置和无色透明杯有助于比较样品。颜色不能直接鉴定成分。'];
  });
  return labs;
})();
