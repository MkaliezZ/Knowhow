// Change only the parameters specified by an activity.
// Local diagrams separate observations and model outputs.
const biology878Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('biology878');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'biology-878-'+id.slice(8),question,controls,check,(values,show)=>{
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
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');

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
      const box=root.querySelector('.biology878'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
  const world=(x,y,s=1)=>at(x,y,d(0,0,15,'#479ec5',paper,1)+
    p('M-12-6L-8-11L-2-10L2-7L-2-4L-7-2L-9 5L-13 1ZM5-12L10-8L14-2L9 1L8 9L4 12L2 5L-2 3L0-1L5-4Z',lime)+
    p('M-9-12A15 15 0 1 1-8 12Q12 3-9-12Z','#072a4728'),s);
  const specks=(n,x,y,w,h,c='#ffffffa8')=>r(n,j=>d(x+(j*17.8%w),y+(j*j*8.37%h),.8+(j%3)*.3,c));
  const traverse=(points,dist,v)=>{
    const i=dist.findIndex(z=>z>=v);
    return i<1?points[0]:mix(points[i-1],points[i],(v-dist[i-1])/(dist[i]-dist[i-1]));
  };
  const mist=(x,y,n=4)=>r(n,i=>l(x+i*12,y,x-4+i*12,y+8,river,1.6));
  const rainday=(x,y,s=1)=>at(x,y,cloud(0,-3,.97)+mist(-11,1,3),s);
  const clam=(x,y,s=1)=>at(x,y,p('M-14-5Q0-22 14-5L4 11H-4Z',chalk,clay,1)+r(5,j=>l(0,9,(j-2)*5,-7+Math.abs(j-2),clay,.9)),s);
  const strata=(x,y,w=154,h=97)=>at(x,y,b(0,0,w,h,sand,5)+r(4,i=>b(0,i*h/4,w,h/4,[sand,ochreLight,rock,warm][i],1)+
    r(6,j=>l(3+j*w/6,i*h/4+8,7+j*w/6,i*h/4+10,oak,1))));
  const frog=(x,y,s=1)=>at(x,y,oval(0,0,18,12,leaf,jade,1.2)+r(2,j=>d(j?9:-9,-9,6,lime,jade,1)+glint(j?9:-9,-9,3)+
    oval(j?14:-14,9,9,4,grass,jade,1.2))+stroked('M-7 1Q0 9 7 1',jade,1),s);
  const schoolYard=(col=sky)=>b(17,17,326,122,col,8)+b(17,102,326,37,grass,6)+hillside(28,134,21);
  const timber=(x,y,s=1)=>at(x,y,b(-29,-10,54,20,warm,3,oak,1)+oval(24,0,6,10,sand,clay,1.3)+oval(24,0,3,6,warm,oak,1)+
    stroked('M-21-5H12M-24 2Q-8-1 8 5',clay,.8),s);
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
  const sheep=(x,y,s=1)=>at(x,y,
    r(4,j=>l(-23+j*15,8,-24+j*15,26,oak,6))+oval(-4,-4,32,21,chalk,grey,2)+
    r(10,j=>d(...polar([-5,-9],19,j*36),10,paper))+oval(24,-4,12,16,oak)+
    oval(34,-15,8,4,clay)+glint(27,-9,3)+l(30,4,35,3,pink,1.2),s);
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
  const boxBand=(x,y,w,h,active)=>b(x,y,w,h,'none',6,active?ochre:smoke,active?2.3:1);
  const siteTag=(x,y,u,c=jade)=>d(x,y,10,c,paper,1.3)+txt(x,y+4,u,18,paper,12);
  // Anatomical sketches retain the local observation labels; positions and
  // rotations in these models are for inspection, not measurement.
  const board=(c=sky)=>b(17,17,326,122,c,8);
  const webbed=(x,y,h=1,a=0)=>at(x,y,
    p('M-3 1L-19-13Q-10-16-12-24Q-3-21 1-30Q9-19 13-23Q13-16 22-10L5 2Z',lime,jade,1)+
    [[-19,-13],[-12,-24],[1,-30],[13,-23],[22,-10]].map(P=>seg([0,0],P,jade,1.7)+d(...P,2,leaf,jade,.7)).join(''),h,a);
  const littleFrog=(x,y,s=1,u=0)=>{
    const knee=[-3-29*u,8],ankle=[-31-24*u,15+10*u];
    return at(x,y,p('M-30 8Q-20-17 4-16Q15-25 31-14Q50 6 12 8Q-2 19-30 8',leaf,jade,1.3)+
      oval(11,3,23,7,lime)+glint(21,-13,6)+l(23,0,35,-3,jade,1.6)+
      r(6,i=>d(-18+i*5,-5+3*cos(77*i),2.5,jade))+
      wire([[12,2],[6,14],[19,23]],jade,6)+r(4,j=>l(18,23,17+j*5,30-1.3*j,jade,1.5))+
      seg([-23,1],knee,jade,15)+seg([-23,1],knee,grass,11)+seg(knee,ankle,jade,8)+
      webbed(...ankle,.66,-130+23*u),s);
  };
  const larva=(x,y,s=1)=>at(x,y,p('M4-7Q20-24 47-4Q21-11 10 7Z',grass,jade,1.5)+
    oval(-2,0,15,10,jade)+glint(-10,-4,3)+r(3,i=>l(1+i*3,-5,3+i*3,5,lime,1.2)),s);
  const gill=(x,y,s=1)=>at(x,y,r(3,j=>at(0,0,stroked('M-16-17Q14 0-16 17',rasp,2.3)+
    r(8,i=>l(-4-.145*(i-4)**2,-13+3.6*i,12,-19+i*5.3,coral,1.4)),1,23*j-21)),s);
  const lungs=(x,y,s=1)=>at(x,y,r(2,j=>at(j?12:-12,2,oval(0,0,9,15,pink,rasp,1.5)+
    r(4,i=>stroked('M-6 '+(-8+i*5)+'q6 4 12 0',rasp,.9))))+wire([[-11,0],[0,-11],[11,0]],deep,2.6)+l(0,-11,0,-20,deep,3),s);
  const scales=(x,y,q=.8)=>at(x,y,r(3,j=>r(4,i=>at(-21+i*13+j%2*5,-17+12*j,
    p('M-7 0Q0-4 7 0Q7 8 0 13Q-7 8-7 0',j%2?lime:grass,jade,1.1)+l(0,1,0,8,jade,.6)))),q);
  const lizard=(x,y,s=1,a=0,z=true)=>at(x,y,
    p('M-14 9Q-39 5-60-15Q-83-33-91-6Q-84-42-52-18Q-37-5-13-7Z',leaf,jade,1.3)+
    r(4,j=>{const k=j%2?1:-1,u=j<2?-1:1;
      return wire([[k*15,u*6],[k*26,u*14],[k*17,u*26]],jade,5)+r(5,i=>l(k*17,u*26,k*(8+i*4),u*(32+sin(i*45)*3),jade,1.2));})+
    oval(-1,0,30,14,leaf,jade,1.5)+(z?scales(-3,0,.54):'')+
    at(26,0,wire([[0,0],[12,0]],jade,14)+p('M7-8Q14-16 36-3Q43 3 20 10Q11 14 7 8Z',lime,jade,1.5)+
      glint(18,7,3.2)+glint(18,-7,3.2),1,a),s);
  const shellAnimal=(x,y,h=1)=>at(x,y,r(4,j=>oval(j%2?17:-18,j<2?-13:13,6,8,leaf,jade,1))+
    oval(29,1,11,9,lime,jade,1.4)+glint(33,-3,2.7)+oval(0,0,27,17,jade,ink,1.2)+
    r(7,j=>oval(...polar([0,0],j?13:0,j*60),7,4.8,j?grass:lime,deep,.7)),h);
  drawLab('biology.compare-frog-front-and-hind-limb-forms-before-explaining-movement','伸展后肢，找前肢支点','拖动后足看弯曲与伸展的区别。点肩下的前肢、后肢或蹼，右侧放大对应结构。姿态只表示相对位置。',[R('后肢伸展',0,100,43,'%'),C('特写',['前肢','后肢','蹼'],2)],(v,k)=>{
    const u=v/100,x=143,y=72,H=polar([x+1.3*(-31-24*u),y+1.3*(15+10*u)],14,-220+23*u);
    const g=b(17,17,207,122,k===2?glass:lime)+b(229,17,114,122,mint)+
      littleFrog(x,y,1.3,u)+r(3,j=>target(1,k,j,[[161,93],[123-18*u,77],H][j],13))+
      xdrag(185-57*u,126,-.57)+barLabel(286,['短前肢','长后肢','趾间的蹼'][k],102)+focus(286,81,32)+
      [wire([[277,60],[266,80],[290,96]],jade,7)+r(4,j=>l(290,96,285+j*6,105-j,jade,1.8)),
        wire([[274,62],[303,79],[268,96]],jade,9)+d(303,79,6,gold),webbed(286,98,1.35)][k]+
      txt(286,133,['着地支撑','起跳蹬地','划水面积大'][k],109,deep,13);
    return [g,['前肢相对较短，可以在着地后支撑身体。','长而发达的后肢伸展，适于蹬地和向后划水。','蹼把后足各趾连在一起，展开后与水接触的面积增大。'][k]+'伸展进度 '+v+'%，图中躯干固定便于比较。',
      '蹬地、划水看后肢，着地支撑看前肢。脚部局部图没有完整前肢与比例信息，不能据此测前肢长度。'];
  });
  drawLab('biology.distinguish-neck-mobility-from-body-cover-water-retention','蜥蜴的颈部和保水结构','上下拖动蜥蜴头部，观察转动中心。点颈部和背部两个位置放大，再试试隐藏鳞片图层。',[R('转头示意角',-45,45,20,'°'),C('结构',['颈部','鳞片'],1),C('覆盖图层',['显示','隐藏'])],(v,k,z)=>{
    const O=[157,78],P=polar(O,41,v);
    const g=b(17,17,205,122,sun)+b(228,17,115,122,ice)+lizard(126,78,1.2,v,!z)+
      arcPath(O,47,-45,45,ochre,1.6)+target(1,k,0,O,13)+target(1,k,1,[119,78],14)+
      vdrag(...P,.64)+tap(2,1-z,barLabel(286,k?'覆盖物':'颈部',96)+focus(286,79,31)+
        (k?z?txt(286,84,'已隐藏',62):scales(286,79,.82):
          arcPath([274,78],26,-45,45,teal)+seg([274,78],polar([274,78],26,v),jade,6)+bead(274,78,5))+
        txt(286,131,k?z?'缺覆盖证据':'减少水分散失':'连接头与躯干',108,deep,13));
    return [g,k?(z?'隐藏鳞片图层只表示少了一项证据，颈部仍可转动。':'体表角质鳞片有助减少水分散失。'):'头部绕颈部转动。角度 '+v+'° 仅为图示，不表示实际活动范围。',
      '颈部活动对应头部转动，减少水分蒸发对应角质鳞片。不能用一个结构替另一个结构作证。'];
  });
  drawLab('biology.amphibian-life-stage-versus-reptile','从水中蝌蚪到成蛙','拖动发育时间窗，比较左边的幼体与成体。点右侧换对照动物，观察同在水边活动能否归到同一类。',[R('蛙的观察阶段',1,2,1),C('对照',['蜥蜴','龟'])],(v,k)=>{
    const g=halves(v===1?glass:lime,k?sky:sun)+barLabel(97,v===1?'水中蝌蚪':'成蛙')+
      (v===1?larva(67,72,1.37)+gill(145,75,.72):littleFrog(90,72,.91)+lungs(150,78,.73))+
      xdrag(50+90*(v-1),119,90)+tap(1,1-k,barLabel(263,k?'水中觅食的龟':'蜥蜴')+
        (k?shellAnimal(256,74,1.35):lizard(273,78,.86))+badge(263,123,'肺 · 陆地产卵',deep,134));
    return [g,(v===1?'典型蝌蚪在水中主要用鳃呼吸。':'成蛙主要用肺，湿润裸露的皮肤还能辅助呼吸。')+(k?'龟到水中觅食也要用肺呼吸。':'题中的蜥蜴有角质鳞片，用肺呼吸。'),
      '别只凭生活地点判断。看是否有水生幼体，再结合体表、呼吸和繁殖记录，蜥蜴与龟归爬行动物。'];
  });
  drawLab('biology.compare-the-same-anatomical-columns-before-classifying-frogs-and-lizards','同栏放大蛙和蜥蜴','点体表或呼吸器官，观察同一栏的相同点和差别。点资料框模拟缺失甲的图注，再换到羽毛和被毛。',[C('观察栏',['体表','呼吸']),C('资料',['蛙与蜥蜴','羽毛与被毛']),C('甲的图注',['完整','只记环境'])],(v,k,z)=>{
    const g=halves(sky,mint)+r(2,j=>{
      const x=97+166*j,missing=!j&&z;
      return tap(j?1:2,j?1-k:1-z,barLabel(x,(j?'乙':'甲')+' · '+(missing?'只记环境':k?j?'被毛动物':'鸟':j?'蜥蜴':'成蛙')))+
        tap(0,1-v,focus(x,79,31)+(missing?txt(x,86,'?',40,ink,23):v?lungs(x,81,1.19):k?
          (j?r(9,i=>stroked('M'+(x-21+5*i)+' 97q-7-12 1-37',clay,2)):plumage(x,89,.86,glass,24)):
          j?scales(x,80,.85):oval(x,83,24,16,leaf)+drop([x,71],blue,.93))+
          badge(x,124,missing?'资料待补':v?'用肺呼吸':k?j?'被毛':'羽毛':j?'角质鳞片':'裸露湿润',deep,122));});
    return [g,z?'只给甲的生活环境，不能与乙的结构直接比较，先补甲的对应图注。':v?'两份成体的肺栏都相同。'+(k?'':'蛙还有皮肤辅助呼吸。'):k?'一例有羽毛，一例有被毛。':'成蛙皮肤裸露湿润，蜥蜴有角质鳞片。',
      '体表差异和呼吸器官的共同点可以同时成立。证据要放在同一个比较项目中。'];
  });
  const ova=(x,y,h=1,c=paper)=>at(x,y,p('M0-18C11-18 21 15 0 15S-11-18 0-18',c,clay,1.4)+d(-4,-8,2.8,'#ffffff9e'),h);
  const nest=(x,y,h=1)=>at(x,y,oval(0,0,33,11,oak,clay)+r(8,j=>at(0,0,stroked('M-30-3Q-14 14 31-3',j%2?warm:ochre,1.75),.79+.032*j,4*j-14)),h);
  const kitten=(x,y,h=1)=>at(x,y,stroked('M18 9Q38 11 27-11',clay,6)+b(-11,5,31,13,warm)+
    oval(3,0,21,13,ochreLight,clay,1.4)+p('M-28-10L-30-26L-20-19L-11-25L-6-9Q-7 5-18 6Q-31 5-28-10Z',warm,clay,1.3)+
    glint(-23,-10,2.1)+glint(-14,-10,2.1)+d(-18,-5,1.6,rasp),h);
  const rabbit=(x,y,h=1,c=chalk)=>at(x,y,d(-24,-1,7,paper,oak,1)+oval(-4,0,24,14,c,oak,1.3)+
    oval(-9,5,12,10,c,oak,1.2)+b(-12,12,21,5,c,2,oak,1)+wire([[12,1],[13,14],[21,15]],oak,4)+
    r(2,j=>at(13+j*5,-15,oval(0,-14,4,15,c,oak,1.2)+oval(0,-14,2,11,pink),1,j?10:-16))+
    oval(18,-8,13,11,c,oak,1.3)+glint(22,-11,2.6)+d(31,-5,2.4,rasp),h);
  const eggJar=(x,y,k=0)=>at(x,y,d(0,0,31,glass,blue,1.2)+d(0,0,23,sun,ochre,1)+d(3,-2,9,rasp)+
    (k?d(-11,-7,4,paper,ink,1):''));
  const broodScene=(x,y,v,s=1)=>at(x,y,nest(0,18,1.05)+
    (v?bird(-7,3,.65,warm)+bird(17,5,.52,warm):ova(-12,3,.76)+ova(13,4,.7)),s);
  drawLab('biology.animal-fertilization-site-versus-development','孵化的画面能倒推出受精地点吗','点选动物，拖动两格时间窗，从受精资料移到产卵后的记录。外框只区分母体内外，不表示实际解剖位置。',[C('资料',['一类鱼','典型蛙','鸟','家蚕']),R('观察顺序',1,2,1)],(v,k)=>{
    const ext=v<2;
    const g=halves(ext?glass:sun,ice)+barLabel(97,'受精地点')+barLabel(263,'后续观察')+
      tap(0,(v+1)%4,[fish(63,73,.87),frog(65,81,1.18),bird(70,77,1.6),beetle(67,77,1,1.36)][v]+
        at(129,74,eggJar(0,0,1),.6)+badge(97,120,ext?'水中 · 体外':'体内'))+
      (v===2?broodScene(261,75,1):r(6,j=>ova(225+j%3*38,60+30*Math.floor(j/3),.71,v===3?warm:paper)))+
      boxBand(k===1?20:186,20,154,115,true)+xdrag(164+34*(k-1),78,34,'',1);
    return [g,(ext?'题给样例中精卵在水中结合，是体外受精。':'这份档案明确体内受精。')+(k===2?'本例可从卵继续发育，但单看孵出不能倒推受精地点。':'先看结合的地点。'),
      '典型蛙和题中一类鱼为体外受精，鸟和家蚕为体内受精。这些卵生例子的受精地点可以不同。'];
  });
  drawLab('biology.animal-sexual-reproduction-stage-success','四十枚卵，孵化比例从哪组算','拖动孵出计数。点分母标签，在全部卵与确认受精的卵之间切换。浅色是未列入确认受精的 8 枚。',[R('确认孵出',0,32,24,'枚'),C('分母',['确认受精','全部卵'])],(v,k)=>{
    const m=k?40:32;
    const g=b(18,17,207,122,ice)+r(40,j=>{
      const x=39+(j%8)*23,y=31+19*Math.floor(j/8);
      return tap(0,j<32?j+1:v,ova(x,y,.43,j<32?gold:paper)+(j<v?glint(x,y,4):''));
    })+xdrag(37+v*5.26,129,5.26)+b(231,17,111,122,mint)+
      tap(1,1-k,barLabel(286,k?'全部卵':'已受精',97)+txt(286,64,v,73,deep,17)+l(261,71,311,71,deep,1.6)+
        txt(286,90,m,76,deep,17)+badge(286,121,fmt(100*v/m)+'%'));
    return [g,'黑点表示孵出。以'+(k?'全部卵':'确认受精的卵')+'为分母，'+v+' ÷ '+m+' = '+fmt(v*100/m)+'%。'+(k?'这与原题分母不同。':'符合原题口径。'),
      '原题 40 枚卵，32 枚确认受精，24 枚孵出。24 ÷ 32 = 75%。产卵、受精、孵化和离巢是不同阶段，不能混用。'];
  });
  drawLab('biology.rabbit-birth-and-nursing','幼兔出生前后，分别看哪一条','拖动时间窗，分别看出生前的发育示意和出生后的营养。点母兔切换记录详情。',[R('出生前后',1,2,2),C('记录',['图像','补充说明'])],(v,k)=>{
    const g=halves(lime,blush)+barLabel(96,'家兔')+tap(1,1-k,rabbit(94,96,1.35)+
      (v===1?oval(87,96,18,10,pink,rasp,1.2)+rabbit(87,99,.27):rabbit(127,121,.56,warm)))+
      barLabel(263,v===1?'出生前':'出生后')+focus(263,81,31)+
      (v===1?rabbit(263,87,.7):d(263,79,24,river)+drop([263,80],paper,1.7))+
      badge(263,124,k?(v===1?'母体内发育':'由乳汁供养'):'查文字资料',deep,123)+xdrag(48+(v-1)*45,125,45);
    return [g,v===1?'档案写明幼兔出生前在母体内发育，对应胎生。轮廓只标示关系。':'幼兔出生后由母兔乳汁提供营养，对应哺乳。单看幼兔靠近母兔仍需行为图注。',
      '胎生回答出生前的发育方式，哺乳描述出生后的营养来源，不能合成一个指标。'];
  });
  drawLab('biology.suke-r356-third-category-not-missing','给卵胎生保留独立位置','拖动原档案到表格边缘，点“增列”补齐类别。上行三张是原始记录，下行是整理表。',[R('移动记录',0,100,67,'%'),C('整理表',['两栏','增列'])],(v,k)=>{
    const g=chartBG()+r(3,j=>{
      const x=76+104*j;
      return tile(x-47,25,94,26,['卵生','胎生','卵胎生'][j],tints[j])+
        tap(1,1-k,j===2&&!k?badge(x,114,'＋ 增列',deep,90):tile(x-47,96,94,34,['卵生','胎生','卵胎生'][j],paper));})+
      l(74,72,283,72,smoke,2,'4 4')+xdrag(44+2.1*v,74,2.1,at(72+2.1*v,74,oval(0,0,45,16,gold,ink,1.3)+txt(9,4,'卵胎生',47,ink,13)));
    return [g,k?'整理表已能保留“卵胎生”标签。按原文记录，不把它强行塞入另两栏。':'模型上方有三类记录，下方只有两栏。即使移到最右，原表仍缺卵胎生。',
      '本题沿用图册的卵生、胎生、卵胎生三栏。遇到已明确标注的第三类，要补栏保留。'];
  });
  drawLab('biology.suke-r356-two-independent-columns','鸟和猫的共同点在哪一栏','点图切换母体内外两个观察时点，再点右栏选看受精或后续结果。两份资料中的受精均发生在体内。',[C('观察',['结合地点','卵或幼仔']),C('强调',['鸟','猫'])],(v,k)=>{
    const g=halves(sky,sun)+r(2,j=>{const x=97+j*166;
      return tap(1,j,barLabel(x,j?'猫':'鸟')+boxBand(x-76,20,152,116,k===j))+
        tap(0,1-v,(j?kitten(x-35,80,.98):bird(x-35,77,1.36))+
        (!v?at(x+32,76,eggJar(0,0,1),.66):j?kitten(x+33,86,.59):ova(x+33,76,1.13))+
        badge(x,121,!v?'体内受精':j?'产仔':'产卵',deep,119));});
    return [g,v?(k?'猫的记录为产仔。':'鸟的记录为产卵。')+'两者后续记录需要分栏。':'体内受精只说明精卵结合地点，两份资料在这个项目上相同。',
      '受精位置一栏都填体内。鸟、猫接下来分别产卵、产仔，不能从体内受精推出同一种后续方式。'];
  });
  drawLab('biology.suke-r356-two-ways-to-lay-eggs','两张卵生记录能合并几栏','拖开甲、乙的受精地点注释，点第三张只有“卵生”的卡片，核查还缺什么。',[R('注释展开',0,100,100,'%'),C('查看',['甲','乙','丙'],2)],(v,k)=>{
    const g=chartBG()+r(3,j=>{const x=76+104*j;
      return tap(1,j,b(x-47,24,94,87,k===j?mint:paper)+ova(x,47,.99)+txt(x,79,charName(j)+' · 卵生',88,deep,13)+
        txt(x,103,['体外受精','体内受精','待补'][j],89,j===2?clay:ink,14)+b(x-45+.9*v,84,90-.9*v,25,smoke,0));})+xdrag(40+2.78*v,126,2.78);
    return [g,'三份都写卵生。'+['甲另注体外受精。','乙另注体内受精。','丙没有地点记录，仍需独立的受精资料。'][k],
      '甲、乙共同点只是卵生。只有卵生标签时，受精地点应先记为待查，不能照抄另一行。'];
  });
  const moth=(x,y,s=1)=>at(x,y,r(2,j=>'<g transform="scale('+(j?1:-1)+' 1)">'+
    p('M-1 0Q-31 -9-26-29Q-5-25-1-3Q-9-2-18 6Q-22 21-5 17Z',j?gold:warm,clay,1.3)+
    d(-16,-17,5,orange,clay,1)+d(-13,9,3.6,rasp)+
    r(3,h=>l(0,h*4-4,-11,3+h*5,oak,1.1))+'</g>')+
    oval(0,0,3,15,deep)+stroked('M-5-24L0-13L6-23',ink,1.5),s);
  const bat=(x,y,h=1)=>at(x,y,r(2,j=>'<g transform="scale('+(j?1:-1)+' 1)">'+
    p('M2-3L16-18L36-22L51-11Q41-11 38 1Q28-3 23 9Q14 4 6 16L1 8Z',plum,deep,1.2)+
    [[6,15],[23,9],[38,1],[51,-11]].map(P=>seg([16,-18],P,pink,1.25)).join('')+'</g>')+
    oval(0,0,7,14,clay,deep,1.3)+p('M-7-7L-7-18L0-12L7-18L7-5Z',oak)+glint(-3,-10,1.6)+glint(3,-10,1.6),h);
  const penguin=(x,y,h=1)=>at(x,y,oval(0,0,16,25,night)+d(1,-21,13,night)+oval(3,3,11,20,paper)+
    glint(7,-24,4,paper)+d(8,-24,1.8,ink)+p('M12-25L24-20L11-19Z',gold)+
    wire([[-10,-7],[-21,8],[-25,15]],night,5)+l(-9,24,0,24,orange,4)+l(5,24,13,24,orange,4),h);
  const ostrich=(x,y,h=1)=>at(x,y,wire([[7,1],[20,-6],[20,-33],[27,-36]],clay,6)+d(27,-36,8,clay)+
    glint(29,-38,2.6)+p('M32-37L43-33L32-32Z',gold)+
    r(2,j=>wire([[-3+j*9,2],[-6+j*16,15],[j*18-11,33],[j*18-2,33]],oak,3.1))+
    oval(-5,0,24,15,night)+oval(-11,0,15,11,paper),h);
  const caterpillar=(x,y,h=1)=>at(x,y,r(7,j=>d(j*9-27,-3*sin(j*54),7,j===6?ochreLight:lime,jade,1.1)+
    l(j*9-27,4,j*9-25,10,jade,1.4))+glint(29,-1,2.6),h);
  const chrysalis=(x,y,s=1)=>at(x,y,oval(0,0,11,21,ochreLight,oak,1.3)+
    r(4,j=>stroked('M-9 '+(3+j*4)+'q8 4 18 0',oak,1.2))+stroked('M-9-13L0 5L10-8',clay,1.4),s);
  const hopper=(x,y,h=1,t=true)=>at(x,y,r(2,j=>wire([[9+j*4,2],[-7+j*7,17],[8+j*8,17]],ink,1.7))+
    wire([[-6,3],[15,-18],[29,14],[38,14]],jade,3.6)+oval(1,1,26,7,lime,jade,1.5)+
    (t?p('M-12-6L31 4Q3 8-12-6Z',grass,jade,1.2):'')+d(-19,-4,8,leaf,jade,1)+glint(-21,-7,3.3)+
    stroked('M-23-11L-33-19M-19-11L-25-20',jade,1.5),h);
  drawLab('biology.distinguish-similar-flight-functions-from-shared-animal-classification','三双翅膀同样会飞吗','点一张飞行图观察特写。拖开遮挡片，比较羽毛、昆虫式翅和前肢皮膜。只有运动方式时，暂不填类群。',[C('标本',['鸟','昆虫','蝙蝠']),R('展开结构资料',0,100,82,'%')],(v,k)=>{
    const g=b(17,17,184,122,sky)+r(3,j=>tap(0,j,boxBand(23,21+39*j,172,35,v===j)+
        [bird(67,41,.95),moth(68,80,.62),bat(69,121,.7)][j]+txt(149,44+39*j,'能飞',75,deep,13)))+
      b(209,17,134,122,mint)+focus(275,60,37)+[plumage(275,73,1.1,glass,22),moth(275,67,1.08),bat(275,67,.68)][v]+
      txt(275,115,['有羽毛','翅和三对足','前肢与皮膜'][v],118,ink,13)+b(214+1.23*k,22,123-1.23*k,96,smoke,2)+xdrag(219+1.12*k,130,1.12,'',1);
    return [g,k<45?'只记“能飞”，不能单凭飞行方式确定类群。':['羽毛支持鸟类判断。','三对足和昆虫式翅支持昆虫判断。','前肢与皮膜构成翼，另有被毛、哺乳记录，蝙蝠属于哺乳动物。'][v],
      '蝴蝶、鸽子、蝙蝠都能飞。比较羽毛、足和前肢等结构，就能看出它们分别属于三个不同类群。'];
  });
  drawLab('biology.pep7u-bird-majority-scope','不会飞，身上也有羽毛吗','点鸽子、鸵鸟或企鹅，再点羽毛特写与运动栏。找出能推翻“鸟一定会飞”的例子。',[C('鸟类',['鸽子','鸵鸟','企鹅'],2),C('查看',['体表','运动'])],(v,k)=>{
    const g=board()+r(3,j=>{const x=72+108*j;
      return tap(0,j,b(x-49,35,98,73,[sky,sun,glass][j])+boxBand(x-49,33,98,76,j===v)+
        [bird(x,75,1.82),ostrich(x,75,.87),penguin(x,76,1.01)][j])+
        tap(1,1-k,badge(x,123,k?['能飞','奔跑','善游泳'][j]:'有羽毛',j===v?jade:blue,95));})+
      tap(1,1-k,k?barLabel(72+108*v,'看运动',84):plumage(48+108*v,47,.5,paper,24));
    return [g,['鸽子能飞，也有羽毛。','鸵鸟有羽毛，擅长奔跑而不能飞。','企鹅有羽毛，善游泳而不能在空中飞行。'][v]+(k?'运动方式存在差异。':'三张档案的共同体表特征是羽毛。'),
      '企鹅和鸵鸟都能作为反例。鸟类与爬行动物都有羊膜卵，单靠这一点也不能区分两类。'];
  });
  drawLab('biology.metamorphosis-complete-incomplete-stage-evidence','家蚕和蝗虫在哪个阶段分开','拖动记录窗逐段读图。点第三格切换连续观察与中途缺帧。下行两个若虫图示大小变化，图格不是相同时间间隔。',[R('图格',1,4,3),C('档案',['连续','第三格缺测'])],(v,k)=>{
    const g=halves(sun,lime)+r(4,j=>{
      const x=61+j*79;
      return tap(j===2?1:0,j===2?1-k:j+1,b(x-34,20,68,96,j===v-1?paper:fog)+
        (j===2&&k?txt(x,73,'?',32,clay,26):
        [ova(x,44,.74),caterpillar(x,43,.84),chrysalis(x,44,.82),moth(x,48,.84)][j]+
        [ova(x,91,.74),hopper(x,92,.49,false),hopper(x,93,.65,false),hopper(x,92,.82,true)][j])+
        boxBand(x-35,20,70,96,j===v-1));})+xdrag(61+(v-1)*79,129,79);
    return [g,k&&v===3?'照片缺一段，不能把没拍到蛹写成没有蛹。还要补连续影像和结构图注。':[
      '上行家蚕、下行蝗虫，都从卵开始。','家蚕幼虫和成虫形态差别大。蝗虫若虫的外形已接近成虫。',
      '家蚕有蛹期。蝗虫连续资料显示若虫继续变化，不经过蛹期。','家蚕成虫是蛾。蝗虫成虫与若虫的形态较相似。'][v-1],
      '完全变态有卵、幼虫、蛹、成虫，不完全变态没有蛹期。蛙的发育另列，不能套用昆虫的蛹期。'];
  });
  drawLab('biology.insect-life-stage-crop-effect','幼虫取食和成虫访花','在叶片与花朵之间拖动观察对象。点时间标签切换幼虫和成虫，看改变的是叶片缺口还是花粉位置。',[R('动作进度',0,100,69,'%'),C('阶段',['幼虫','成虫'])],(v,k)=>{
    const x=67+1.76*v,y=68+10*sin(v*3.6);
    const g=schoolYard(k?deep:sky)+tap(1,1-k,smallStem(281,126,.98)+
      (k?flower(280,75,2.4):leafBlade(304,110,2.71,-47)))+
      (!k?r(Math.floor(v/20),j=>d(236+6*j,53+8*j,5.5,sky)):r(4,j=>d(x+17+j*5,y+10,2.6,gold,clay,.6)))+
      drag(0,k?moth(x,y,1.2):caterpillar(x,y,1.16),1.76)+xdrag(x,117,1.76)+barLabel(92,k?'成虫 · 花粉':'幼虫 · 叶片');
    return [g,(k?'本例蛾的成虫访花，若把花粉带到柱头，可能帮助传粉。':'本例幼虫取食叶片，可能造成叶肉缺失。')+'示意进度 '+v+'%，只说明这份记录中的活动。',
      '同一种昆虫不同阶段的作用可不同。只数到 12 只成虫还不够，需要花果、叶片和具体活动记录。'];
  });
  drawLab('biology.animal-development-project-timeline-record','周末空白处不能补一个精确日期','拖动观察日历，对照同一只昆虫的体长和阶段。点周末两格，比较缺测与补回一张原始照片的不同。',[R('记录日',1,5,2),C('周末',['均缺测','找回周日照片'])],(v,k)=>{
    const g=chartBG()+r(5,j=>{const x=57+61*j;
      return tap(j===2||j===3?1:0,j===2||j===3?1-k:j+1,b(x-28,25,56,86,j===v-1?sun:paper)+
        txt(x,48,['周四','周五','周六','周日','周一'][j],54,ink,13)+
        (j<2?caterpillar(x,78,.52+.23*j):j===4||k&&j===3?chrysalis(x,76,1):txt(x,89,'?',40,clay,22)));})+
      xdrag(57+(v-1)*61,128,61);
    return [g,(v<=2?'周四和周五都为幼虫，图示体长增长，未见阶段改变。':v===3||v===4&&!k?'这一天缺观察，不能补写阶段。':'照片已见蛹。')+'转变时间只可限定在周五观察后至'+(k?'周日':'周一')+'观察时之间。',
      '按日期保留体长和发育阶段两栏。缺测保留时间区间，活动和环境也应同日对应，不能只凭一天判断原因。'];
  });
  drawLab('biology.suke-r356-poem-and-bird-record','衔泥到屋檐，还是送食回巢','把鸟拖回巢边，点巢切换两幅资料。看喙中带什么、巢内有没有正被喂食的雏鸟。',[R('靠近鸟巢',0,100,75,'%'),C('记录',['衔泥','送食'])],(v,k)=>{
    const x=51+1.77*v,y=65+.29*v;
    const g=board()+b(209,20,130,12,oak)+b(302,31,24,105,clay)+
      tap(1,1-k,k?broodScene(275,98,1):nest(275,114,1.22))+
      drag(0,bird(x,y,1.47)+ (k?stroked('M'+(x+34)+' '+(y-6)+'q9-7 8 9t9 2',jade,3.4):oval(x+35,y-6,6,5,clay)),1.77)+
      barLabel(103,k?'巢中有幼鸟':'屋檐下衔泥')+xdrag(x,126,1.77);
    return [g,k?(v>91?'喙接近幼鸟口部。档案写明亲鸟喂食，这是育雏证据。':'沿轨迹追到巢内幼鸟，查明送食对象。'):'反复衔泥到屋檐下与筑巢活动相符。此时没有育雏的直接证据。',
      '衔草或衔泥可提示筑巢。要说明正在育雏，需有亲鸟照料或喂食巢中幼鸟的记录。'];
  });
  const whale=(x,y,h=1)=>at(x,y,p('M-47-8Q-39-21-2-13Q29 0 39-2Q43-19 58-15L51-4L61 8Q44 16 38 4Q-9 25-42 9Q-57 2-47-8Z',blue,deep,1.5)+
    p('M-48 0Q-22 14 27 5Q-22 29-48 0Z',glass)+glint(-33,-4,3.5)+
    p('M-21 2Q-15 16 12 24L-2 2',sea,deep,1.2)+stroked('M-13-18q0-14 11-15M-14-19q-7-14-15-10',river,1.8),h);
  const shrimp=(x,y,h=1)=>at(x,y,
    r(5,j=>stroked('M'+(j*5-17)+' 2l-5 7 5 7',clay,1.6))+
    p('M-28-4Q20-22 29 7L23 14Q4 5-26 8Z',warm,clay,1.5)+glint(-20,-3,3.4)+
    r(5,j=>stroked('M'+(j*6-8)+' -7l-3 13',clay,1.1))+
    stroked('M-26-2Q-41-23-48-11M-26 2Q-41-10-49 1',oak,1.3)+p('M26 9L38 13L22 24Z',coral,clay,1.2),h);
  const crab=(x,y,h=1)=>at(x,y,r(2,j=>'<g transform="scale('+(j?-1:1)+' 1)">'+r(4,m=>wire([[12,m*4-8],[29,6*m-9],[35,7*m-2]],clay,2.6))+
      wire([[12,-4],[33,-17]],clay,4)+p('M26-24L39-37L37-25L49-31Q42-9 26-16Z',orange,clay,1.4)+'</g>')+
      oval(0,0,19,14,orange,clay,1.4)+glint(-8,-12,4)+glint(8,-12,4),h);
  const spine=(x,y,h=1)=>at(x,y,r(9,i=>{
    const x=i*9-36;
    return b(x-4,-3,8,6,paper,1,deep,1.2)+seg([x,-3],[x+3,-11],deep,1.2)+seg([x,3],[x+4,12-i*.45],deep,1.2);
  }),h);
  const fin=(x,y,h=1)=>at(x,y,p('M-21 12Q0-16 21-14L17 12Z',saffron,clay,1.5)+
    r(6,j=>seg([-16+j*6,11],[-13+j*6,4-j*3.4],clay,1.1)),h);
  const seaHorse=(x,y,h=1)=>at(x,y,stroked('M-23-23Q10-40 5-17Q-8 2 5 16Q14 30 2 32Q-9 34-7 26Q-6 22-2 27',clay,7)+
    oval(-1,1,11,15,saffron,clay,1.3)+glint(-6,-27,3)+r(4,i=>l(-9,-7+i*5,7,-6+i*5,clay,1.4))+fin(13,-4,.46),h);
  const longFish=(x,y,c=ochre)=>at(x,y,stroked('M-59-1Q-36-30 4-4Q41 17 58-2',c,11)+
    glint(-55,-6,3)+stroked('M-47-9Q-46-4-43-1',ink,1.4));
  const crabFish=(x,y,v,h=1)=>[fish(x,y,h*1.4),crab(x,y+7,h),snail(x,y,h*1.54),shrimp(x,y,h)][v];
  drawLab('biology.invertebrate-absence-vertebral-column','翻开外形图，找到背侧成列的骨节','拖动内部图层，点右侧特写放大脊柱或外部结构。判断依据是档案是否明确记录脊柱，部分外观照片不足以下结论。',[R('内部图层',0,100,82,'%'),C('动物',['鱼','蟹','蜗牛','河虾']),C('放大',['结构','图注'])],(v,k,z)=>{
    const g=b(17,17,202,122,glass)+swell(32,37,7)+hillside(32,131,10)+
      shade(1-.005*v,crabFish(115,79,k,1.56))+(!k?shade(v*.01,spine(126,74,1.21)):'')+
      l(35+v*1.64,30,35+v*1.64,116,deep,1.6,'4 3')+xdrag(35+v*1.64,121,1.64)+
      tap(2,1-z,b(225,17,118,122,mint)+barLabel(284,['鱼','蟹','蜗牛','河虾'][k],102)+focus(284,78,32)+
        (z?txt(284,82,v<30?'未展开':k?'无脊柱':'有脊柱',60,deep,14):v<30?txt(284,86,'?',41,ink,19):k?crabFish(285,79,k,.62):spine(284,77,.74))+
        txt(284,131,v<30?'先查内部资料':k?'外壳非脊柱':'成列椎骨',113,deep,13));
    return [g,v<30?'此时只看外形。局部照片未显示脊柱，不能填写“无脊柱”。':k?'档案明确无脊柱。有外壳或坚硬外骨骼，也不等于有由椎骨组成的脊柱。':'鱼的背侧有一列椎骨，组成脊柱。单独一根短骨不能代表脊柱。',
      '鱼和蛙有脊柱。蟹、虾和蜗牛没有脊柱。分类要凭图注或内部结构证据，不能按大小、软硬或生活在水中分。'];
  });
  const targetLeaf=(x,y,active)=>d(x,y,16,'transparent',active?gold:paper,2.7);
  drawLab('biology.pep7u-aquatic-arthropod-case','把水生例子放回节肢动物图','拖开水面上的挡片，点击两种动物的附肢检查分节特征。两种记录的栖息环境各自固定。',[R('河虾资料展开',0,100,100,'%'),C('观察',['蝗虫','河虾'],1)],(v,k)=>{
    const g=halves(lime,water)+hillside(29,121,10)+swell(205,59,8)+barLabel(97,'草地')+barLabel(263,'池塘')+
      tap(1,0,hopper(85,79,1.35)+targetLeaf(104,68,!k))+
      tap(1,1,shrimp(272,89,1.22)+targetLeaf(257,98,k))+
      b(192+1.44*v,44,144-v*1.44,76,sky,1)+xdrag(193+v*1.43,125,1.43);
    return [g,k?v<70?'遮挡片覆盖了河虾的资料，请向右展开观察附肢。':'河虾在水中生活，也有分节的附肢。它足以反驳“所有节肢动物都生活在陆地”。':'蝗虫提供草地上的陆生例子。一个例子不能概括整个类群的生境。',
      '在本组资料中，蝗虫和河虾同属节肢动物，既有陆生成员，也有水生成员。'];
  });
  drawLab('biology.pep7u-softshell-name-test','绰号里有“鱼”，结构证据怎么说','点甲鱼和鲸，再点放大窗核对肺与分类线索。保留原来的俗称，观察类群标签由什么决定。',[C('资料',['甲鱼','鲸']),C('特写',['呼吸','另一个特征'])],(v,k)=>{
    const g=halves(glass,mint)+swell(35,48,8)+tap(0,1-v,barLabel(97,v?'鲸':'鳖，俗称甲鱼')+
      (v?whale(91,85,1.13):shellAnimal(90,81,1.76)))+
      tap(1,1-k,barLabel(263,k?'再看一项':'用肺呼吸')+focus(263,79,33)+
        (!k?lungs(263,82,1.36):v?whale(260,74,.49)+whale(266,98,.26):shellAnimal(259,79,.84))+
        txt(263,130,k?v?'母鲸哺育幼鲸':'背部有甲':v?'哺乳动物':'爬行动物',140,ink,13));
    return [g,v?'鲸在水中活动，但用肺呼吸，母鲸用乳汁哺育幼鲸，属于哺乳动物。':'鳖的资料中有背甲与肺呼吸，图册将它列为爬行动物。',
      '“甲鱼”等是常用名，不能用名称的一个字代替分类所需要的结构和生殖证据。'];
  });
  drawLab('biology.test-fish-names-against-the-observed-vertebrate-classification-traits','合上常用名，先按资料归类','拖开文字挡片看结构图注，点甲乙两份记录和鲍鱼补充卡。核对“鱼”字是否足够。',[R('揭开图注',0,100,100,'%'),C('记录',['甲','乙','鲍鱼'],1)],(v,k)=>{
    const g=chartBG()+r(3,j=>{const x=76+j*104;
      return tap(1,j,b(x-48,22,96,87,j===k?mint:paper)+
        [whale(x-4,58,.71),fish(x-6,56,1.22),oval(x,54,31,19,ochreLight,clay,1.5)+oval(x,54,22,12,glass,deep,1)+r(6,i=>d(x-14+6*i,44,2,deep))][j]+
        txt(x,97,['肺 · 哺乳类','鳃、鳍 · 鱼类','软体动物'][j],90,ink,13)+b(x-46+.92*v,80,92-.92*v,27,smoke,1));})+xdrag(43+2.7*v,126,2.7);
    return [g,(v<40?'仅看名称和轮廓，先查图注。':['甲虽然有鱼字，资料写的是用肺呼吸的哺乳类。','乙显示鳃、鳍，并有鱼类归属资料。','鲍鱼保留原名，类群栏按软体动物登记。'][k]),
      '按题给资料选乙为鱼类例子。俗称、呼吸器官和类群分别登记。'];
  });
  drawLab('biology.test-whether-scales-are-necessary-using-a-labelled-fish-example','海马没有鳞，能否一票排除','点三份标本，再点体表和其他结构的特写窗。对照鱼类中常见的外观和题中给出的例外。',[C('样本',['鲫鱼','黄鳝','海马'],2),C('核对',['体表','结构记录'])],(v,k)=>{
    const g=halves(glass,ice)+barLabel(97,['鲫鱼','黄鳝','海马'][v])+tap(0,(v+1)%3,
      [fish(87,83,1.83)+scales(86,81,.87),longFish(97,92),seaHorse(98,88,1.16)][v])+
      tap(1,1-k,focus(263,65,38)+(k?(v===1?spine(263,69,.81):gill(246,63,.69)+fin(278,69,.71)):
        v?txt(263,70,'无鳞',66,ink,16):scales(263,64,1.04))+badge(263,121,k?(v===1?'图册鱼类例外':'鳃与鳍'):v?'未见鳞片':'有鳞',deep,136));
    return [g,[k?'鲫鱼的记录写有鳃和鳍。':'许多鱼有鳞，鲫鱼是一例。','黄鳝是原图明确列出的无鳞鱼，不能仅凭无鳞排除。','海马资料写明有脊柱、鳃和鳍，没有鳞片，也属于鱼类。'][v],
      '鳞片是常见外观特征。要结合呼吸、骨骼、运动等证据，保留教材列出的无鳞实例。'];
  });
  const squirrel=(x,y,h=1)=>at(x,y,stroked('M14 12Q48-30 22-20T20-1',clay,13)+
    oval(0,0,17,15,warm,clay,1.5)+d(-13,-13,13,clay)+d(-6,-25,5,clay)+
    glint(-19,-17,3.2)+l(-12,14,5,14,clay,4)+d(-25,-9,2.1,deep),h);
  const earPlant=(x,y,h=1)=>at(x,y,r(3,i=>at((i-1)*10,0,stroked('M0 0Q-11-35 7-68',jade,3)+
    r(6,j=>leafBlade(0,-6-9*j,.52,65*(j%2?1:-1))),1,i*13-13)),h);
  drawLab('biology.separate-shared-water-layer-from-shared-diet-in-fish-records','沿池塘剖面追踪鱼的食物','点鱼看食谱，拖动横线对齐水层。切换虚构池塘的三张图卡，检验同水层是否一定吃同样的食物。',[R('从上至下',1,3,2,'层'),C('档案',['草鱼与青鱼','虚构池塘']),C('对焦',['甲','乙','对照或丙'])],(v,k,z)=>{
    const names=k?['甲','乙','丙']:['草鱼','青鱼','重合位置'],Ys=k?[38,78,78]:[79,84,92],
      diet=k?['藻类','藻类','小型水生动物']:['水草','螺、蚌','两者水层重合'],groups=k?[[1],[2],[2]]:[[2],[2],[2]];
    const g=b(17,17,202,122,glass)+r(3,j=>b(20,20+j*39,195,39,j===v-1?water:[sky,glass,pool][j],1))+
      (!k?oval(91,85,69,22,'none',z===2?deep:paper,1.5):'')+r(3,j=>{const X=[55,116,178][j];
        return tap(2,j,(!k&&j===2?'':fish(X,Ys[j],.79,1,[orange,leaf,plum][j]))+
          (!k&&j===2?badge(110,127,'重合水层',z===j?deep:blue,91):siteTag(X,Ys[j]-18,charName(j),z===j?ochre:blue)));})+
      vdrag(208,39+(v-1)*39,39)+tap(1,1-k,b(224,17,119,122,mint)+barLabel(284,names[z],104)+
        (k?z<2?r(7,j=>d(...polar([284,78],15,j*51),6,leaf,jade,1.3)):shrimp(288,80,.91):
          [earPlant(284,110,.83),snail(265,74,1.1)+clam(308,82),txt(284,80,'交集',99)][z])+txt(284,129,diet[z],110,deep,13));
    return [g,names[z]+'，'+diet[z]+'。'+(groups[z].includes(v)?'对照线经过图示水层。':'再移动对照线。')+(k?'乙和丙都在中层，食物不同。':'这里只标出可能重合的位置，不代表完整活动范围。'),
      '草鱼常在中下层，主要吃水草。青鱼可与它活动水层重合，却常吃螺、蚌等。位置和食物应分栏。'];
  });
  drawLab('biology.test-mammal-classification-against-water-and-flight-counterexamples','海里、空中和树上的共同点','点三种动物或切换观察栏。对照运动方式、哺育方式，看看原来的分组发生什么变化。',[C('动物',['座头鲸','蝙蝠','松鼠']),C('分组',['生境与活动','哺育证据'])],(v,k)=>{
    const g=board()+r(3,j=>{const x=74+105*j;
      return tap(0,j,b(x-50,23,99,76,k?mint:[water,sky,lime][j])+boxBand(x-50,21,99,79,v===j)+
        [whale(x-6,64,.82),bat(x,71,.86),squirrel(x-4,66,.98)][j]+
        (k?[whale(x+2,89,.31),bat(x,88,.27),squirrel(x-17,91,.36)][j]:''))+
        tap(1,1-k,badge(x,120,k?'乳汁哺育':['海中游','空中飞','树上活动'][j],k?jade:blue,95));});
    return [g,['座头鲸在海中游泳，用肺呼吸。','蝙蝠会飞，前肢与皮膜形成翼。','松鼠常在树上活动。'][v]+(k?'三份资料都注明用乳汁哺育幼体。':'只按活动位置会把三者分开。'),
      '座头鲸、蝙蝠和松鼠都属于哺乳动物。母鲸用乳汁哺育幼鲸的记录比“生活在海里”更能说明分类依据。'];
  });
  drawLab('biology.water-fish-caption','把图卡送回原来的水域栏','拖动带鱼卡，在左侧淡水栏和右侧海水栏间移动。点底图查教材中另两张对照卡。',[R('带鱼卡位置',0,100,8,'%'),C('展开',['同页图版','只看带鱼'])],(v,k)=>{
    const x=95+1.7*v;
    const g=halves(glass,water)+tap(1,1-k,barLabel(97,'淡水鱼')+barLabel(263,'海水鱼')+
      (k?'':fish(57,68,.84)+fish(131,68,.86,1,jade)+txt(97,99,'鲤鱼 · 草鱼',134,deep,13)+
        at(259,69,p('M-54-1Q-36-14-6-10L6-28L15-8L37-2L51-18L48-2L54 13L36 3L-6 9L-1 17L-18 9Q-44 8-54-1Z',grey,deep,1.2)+glint(-39,-4,2.7))+txt(263,99,'同栏有鲨鱼',126,deep,13)))+
      drag(0,b(x-58,105,116,28,paper,8,deep,1.5)+stroked('M'+(x-47)+' 120q16-12 36 0t29-2',grey,6)+glint(x-43,116,2),1.7)+xdrag(x+41,119,1.7);
    return [g,v<40?'带鱼卡还在淡水栏，与原图海水栏不一致。':v<60?'正在两栏之间移动。':'带鱼已归入海水鱼栏。草鱼和鲤鱼留在淡水栏。',
      '按题图的水域标题整理。带鱼放回海水鱼栏，不能因为多个名称都带“鱼”字就合并水域。'];
  });
  drawLab('biology.zoo-zones-comparison','动物园导览牌有两种分类办法','把羊的图标沿导览线拖动，再点两座展区的招牌，看判断依据怎样改变。',[R('导览位置',0,100,35,'%'),C('查看',['草食动物区','哺乳动物区'])],(v,k)=>{
    const x=55+2.5*v;
    const g=schoolYard()+r(2,j=>tap(1,j,badge(97+j*166,35,j?'哺乳动物区':'草食动物区',j===k?jade:blue,139)+
      (j?squirrel(276,74,.96):earPlant(93,104,.74))))+
      wire([[55,123],[305,123]],paper,6)+drag(0,sheep(x,100,.83),2.5)+xdrag(x,128,2.5);
    return [g,(k?'哺乳动物区按类群分。羊属于哺乳动物。':'草食动物区按食物类型分。羊以植物为食。')+'图标位置只是游览路线，不能代替动物特征。',
      '同一只羊可符合两个标签。草食按食性，哺乳动物、两栖和爬行动物等按类群。'];
  });
  drawLab('biology.pep7u-growth-same-dog','小狗长大与果树结果','拖动成长时间条，看同一个体怎样改变。点树冠和树干，观察两个项目的证据有什么不同。',[R('观察间隔',0,6,4,'月'),C('果树资料',['树干','含籽果实'])],(v,k)=>{
    const g=halves(sky,lime)+r(10,j=>l(31+14*j,105,31+14*j,114-(j%2)*4,deep,1.2))+
      at(93,78,oval(0,0,27,14,warm,clay,1.3)+r(2,j=>b(j?12:-18,7,7,15,clay))+
        d(-25,-8,15,ochreLight,clay,1.3)+oval(-15,-11,5,11,clay)+glint(-31,-10,3)+glint(-39,-4,4)+stroked('M22-4Q39-13 33-22',clay,5),.82+.084*v)+
      barLabel(97,'同一只小狗')+xdrag(46+17*v,128,17)+tree(262,124,2.15)+b(254,91,16,34,clay,1)+
      d(287,69,12,orange,clay,1.1)+seed(287,69,.54)+target(1,k,0,[263,113])+target(1,k,1,[287,69]);
    return [g,'左图相隔 '+v+' 个月，同一只狗的身长变化用同一量尺观察。'+(k?'右图果实里有种子，涉及繁殖。':'同一株树干逐渐变粗属于生长。'),
      '比较同一只小狗半年后的体长，是观察生长。果树产生含种子的果实涉及繁殖。图中进度不等于果树发育月份。'];
  });
  const cell=(x,y,h=1,wall=false)=>at(x,y,(wall?b(-18,-14,36,28,lime,4,jade,1.5):oval(0,0,17,15,glass,blue,1.4))+
    d(-3,2,6,plumice,plum,1)+d(-2,1,2.4,plum)+r(5,j=>oval(...polar([0,0],11,71*j),3,1.5,wall?leaf:sea)),h);
  const pinecone=(x,y,h=1)=>at(x,y,r(4,j=>r(3,i=>at(12*(i-1),-21+12*j,
    p('M0-12L8-2L0 9L-8-2Z',warm,clay,1.2))))+r(2,j=>seed(-14+28*j,20,.57,ochreLight)),h);
  const fruitHalf=(x,y,h=1,c=orange)=>at(x,y,
    p('M0-20Q34-37 27 3Q20 34 0 24Q-20 34-27 3Q-34-37 0-20Z',sun,c,4.3)+
    l(0,-15,6,-34,oak,3.3)+leafBlade(4,-29,.52,68)+r(2,i=>seed(i?7:-7,2,.55,oak)),h);
  drawLab('biology.classify-shared-traits','分类树的第一条分界','点两条分支再换资料组。逐项找同一个标准及它的另一面，避免把生境或名称混进结构栏。',[C('实例',['海豚与鱼','脊柱','种子','细胞结构']),C('展开',['第一支','第二支'])],(v,k)=>{
    const a=[['肺与哺乳','鳃呼吸'],['有脊柱','无脊柱'],['有种子','无种子'],['有细胞','无细胞结构']][v];
    const g=chartBG()+tap(0,(v+1)%4,badge(85,78,['呼吸等特征','有无脊柱','有无种子','有无细胞'][v],deep,110))+
      r(2,j=>tap(1,j,wire([[140,78],[153,78],[153,48+j*61],[175,48+j*61]],k===j?jade:smoke,2.2)+
        tile(169,32+j*61,92,31,a[j],k===j?gold:paper)))+
      tap(1,1-k,[[at(295,48,p('M-31 0L-22-4Q-14-16 1-7L7-16L10-5L23 1L34-4L29 4L32 9L22 5Q-2 8-15 2H-31Z',blue)+glint(-14,-3,2.4)),fish(293,107,.83)],[spine(299,48,.77),snail(297,110,1.24)],
        [seed(296,48,1.5),earPlant(292,130,.57)],[cell(300,48,1.28),txt(299,113,'病毒',67)]][v].join(''));
    return [g,['海豚与鱼外形都适于在水中运动，肺与哺乳等证据帮助区分它们。','脊柱有或无是同一标准的两支。','与“有种子”成对的是“无种子”，山坡是生境。','病毒无细胞结构，第一步分出。细菌与普通酵母都有细胞，下一步再看是否有成形细胞核。'][v]+'当前看“'+a[k]+'”。',
      '同一层要采用统一标准。“微生物”栏目可以收录不同类群，仅仅很小也不能判作生物，细沙就是反例。'];
  });
  drawLab('biology.classify-vs-identify','把一组分开，还是给一棵树找名字','在左右拖动观察框，分别点分类和鉴别。比较问题的起点与所需记录。树木例只演示检索过程，不凭剪影定种。',[R('观察对象',1,3,2),C('任务',['给一组分类','鉴别一株树'])],(v,k)=>{
    const g=chartBG()+r(3,j=>{const x=78+102*j;
      return tap(0,j+1,b(x-44,21,88,70,v===j+1?sun:paper)+(k?
        [tree(x,84,1.28),fir(x,85,56),smallStem(x,82,.84)][j]:
        [fish(x,56,1.15),snail(x,58,1.29),frog(x,58,1.32)][j])+
        txt(x,109,k?(j===1?'未知树木':'对照图'):(j===1?'无脊柱':'有脊柱'),90,deep,13));})+xdrag(78+102*(v-1),128,102);
    return [g,k?'围绕中间的未知树木查检索表。还需核对实际叶、枝等特征，目标是确认名称。':'按有无脊柱分两组。鱼与蛙在一组，蜗牛在另一组。当前第 '+v+' 份。',
      '给一组动物按共同特征归组叫分类；查一个未知对象的名称侧重鉴别。'];
  });
  drawLab('biology.pep7u-classification-rule-output','把判断条件放在分岔前','点树根切换动物和种子植物，点两条分支看结果。种子植物的特写比较的是种子外有无果皮。',[C('主题',['动物','种子植物'],1),C('分支',['有','无'])],(v,k)=>{
    const g=chartBG()+tap(0,1-v,badge(96,78,v?'种子外有无果皮':'体内有无脊柱',deep,142))+
      r(2,j=>tap(1,j,wire([[168,78],[184,78],[184,48+j*60],[204,48+j*60]],k===j?jade:smoke,2.3)+
        tile(199,32+j*60,89,31,(v?['被子植物','裸子植物']:['脊椎动物','无脊椎动物'])[j],j===k?gold:paper,ink,13)+
        (v?(j?pinecone(316,109,.74):fruitHalf(315,51,.64)):j?snail(316,106,1.08):spine(315,49,.63))));
    return [g,v?(k?'种子外无果皮包被，归裸子植物。':'种子在果实内，外有果皮包被，归被子植物。'):(k?'确定无脊柱的例子归无脊椎动物。':'有椎骨构成的脊柱，归脊椎动物。'),
      '分岔之前填写分类依据，各分支末端填写结果。已知裸子植物一支，另一支应为被子植物。'];
  });
  drawLab('biology.north-r354-taxon-column-contained','点开层级，找出共同的上级','点两组名录，沿树形线索查上级。植物资料的两个属分别挂在同一个科下。',[C('名录',['猫科','苹果和梨']),C('追查',['左项或猫科','直接上级','另一项'])],(v,k)=>{
    const cards=v?['苹果属','蔷薇科','梨属']:['猫科','食肉目','哺乳纲'],points=v?[[83,106],[180,46],[278,106]]:[[296,79],[181,79],[63,79]];
    const g=chartBG()+(v?seg(points[0],points[1],jade,2.4)+seg(points[1],points[2],jade,2.4):
      arrow([112,79],[128,79])+arrow([226,79],[247,79]))+
      points.map(([x,y],j)=>tap(1,j,tile(x-47,y-18,94,36,cards[j],k===j?gold:paper))).join('')+
      (!v?tap(0,1,kitten(299,36,.57)):tap(0,0,fruitHalf(81,49,.75)));
    return [g,'选中'+cards[k]+'。'+(v?'苹果属和梨属是两个属，均归蔷薇科。':'从大到小是哺乳纲、食肉目、猫科。猫科直接归入食肉目。'),
      '同科可以不同属。图中的上下级关系来自给定的分类记录。'];
  });
  drawLab('biology.pep7u-rank-folder-tree','沿着分支逐层找上一级','拖动指针，读一条鸟类分支上的等级；点另例看三个属怎样汇到两个科、同一个目。',[R('层次',1,5,4),C('树图',['鸟的分支','三属对照'])],(v,k)=>{
    const a=['鸟纲','甲目','乙科','丙属','丁种'],g=chartBG()+r(5,j=>tap(0,j+1,tile(27+j*62,25,58,27,a[j],v===j+1?gold:paper,ink,13)))+
      xdrag(56+62*(v-1),68,62)+
      (k?r(3,i=>{const x=70+111*i,u=i<2?113:285;
        return wire([[x,122],[u,94],[188,83]],jade,1.2)+badge(x,127,charName(i)+'属',deep,64);})+
        pointTag(113,94,'松科',ink,54)+pointTag(285,94,'柏科',ink,54)+pointTag(188,92,'同目',ink,61):
        tap(1,1,badge(180,111,v===1?'本例起点':a[v-1]+' 归入 '+a[v-2],deep,176)));
    return [g,'第一张记录到 '+a[v-1]+'。'+(v===1?'上层未列。':'直接上一级是 '+a[v-2]+'。')+(k?'下图是另一份名录，甲乙同科，三属同目。':'科的下一层为属，属的下一层为种。'),
      '科文件夹中放属文件夹。鸟的示例中丙属直接归入乙科，属位于科和种之间。'];
  });
  drawLab('biology.outline-and-grouping','一个轮廓与五个的排列','拖动排列进度，把五个相同图例从一行移动成一圈。点放大镜换单个轮廓，看图例自己是否变形。',[R('排列变化',0,100,73,'%'),C('单个图例',['圆形','短杆','长方形'])],(v,k)=>{
    const shape=(x,y,h=1)=>at(x,y,k?b(-12,-6,24,12,k===1?pool:grass,k===1?6:1,deep,1.4):d(0,0,12,pool,deep,1.5),h);
    const g=b(17,17,205,122,glass)+r(5,j=>shape(...mix([48+j*36,73],polar([119,73],39,[198,126,270,54,342][j]),v/100)))+
      xdrag(42+1.52*v,127,1.52)+tap(1,(k+1)%3,b(226,17,117,122,mint)+focus(284,73,36)+shape(284,73,2.14)+txt(284,126,['近圆形','短杆形','长方形'][k],105));
    return [g,'五个图例的总体排列正在改变，右侧单个图例仍是'+['近圆形','短杆形','长方形'][k]+'。'+(v===100?'环形描述的是整组。':'拖到最右看成环。'),
      '圆形、杆形、长方形写在单个轮廓栏；排成行、成环写在群体排列栏。图中是几何符号。'];
  });
  drawLab('biology.pep7u-individual-composition-question','从一个细胞放大到植株层次','拖动层次条，点细胞数与结构层次的资料栏，核对两种问题各需要什么。',[R('层次图',1,4,2),C('问题',['组成层次','细胞数量'])],(v,k)=>{
    const names=['细胞','组织','器官','植株'];
    const g=chartBG()+r(4,j=>{const x=62+j*79;
      return tap(0,j+1,b(x-37,23,74,89,j===v-1?sun:paper)+[
        cell(x,57,1.4,true),r(6,i=>cell(x+(i%3-1)*20,46+19*Math.floor(i/3),.52,true)),
        leafBlade(x-14,80,1.65,30),smallStem(x,85,.89)][j]+txt(x,105,names[j],68,deep,13));})+
      xdrag(62+(v-1)*79,128,79)+(k?tap(1,0,badge(178,62,'每个个体含几个细胞？',deep,176)):'');
    return [g,k?'判断哪些生物只含一个细胞，查“每个个体的细胞数”。当前层次图没有给出总数。':'已看到'+names[v-1]+'这一层。图中的细胞、组织和叶分别展示结构层次，不按真实数量表示。',
      '细胞到组织、器官、植株的图回答“由哪些层次构成”。图中的一个细胞不表示整株植物只由一个细胞组成。'];
  });
  const leafEdge=(x,y,h=1,teeth=0,w=1)=>{
    const edge=j=>Array.from({length:15},(_,i)=>[(j?1:-1)*(17*sin(i*180/14)+teeth*(i%2?3:-1)*sin(i*180/14))*w,-3*i]);
    return at(x,y,polygon([...edge(0),...edge(1).reverse()],leaf,jade,1.4)+l(0,9,0,-39,jade,1.2)+
      r(5,i=>r(2,j=>l(0,-5-5*i,(j?11:-11)*w,-11-i*5,jade,1.1))),h);
  };
  const branch=(x,y,h=1,bloom=false,bud=false,color=pink)=>at(x,y,
    stroked('M0 0Q9-30-2-60M1-18L-20-39M1-32L24-53',oak,3.6)+
    (bud?leafBlade(-7,-27,.86,-72)+leafBlade(10,-40,.75,78)+leafBlade(1,-51,.77,9):'')+
    (bloom?flower(-20,-39,1.12,color)+flower(24,-53,1.03,color)+flower(-2,-61,.96,color):''),h);
  const moss=(x,y,n=7)=>r(n,j=>at(x+j*13,y+3*cos(j*63),
    l(0,0,0,-14,jade,1.3)+r(3,i=>leafBlade(0,-2-i*5,.37,(i%2?-47:47)))));
  const filaments=(x,y,n=4,c=leaf)=>r(n,j=>at(x-24+16*j,y,
    b(-4,-29,8,58,c,3,jade,.95)+r(5,i=>l(-4,-20+10*i,4,-20+10*i,deep,.9)),1,j*7-12));
  drawLab('biology.pep7u-flower-observation-purpose','叶形、叶缘、花色三层对照','点左右标本切换观察部位，再点特写图。按题目逐次换对照，先把两边的问题对齐。',[C('对照',['叶片形状','叶缘','花色']),C('特写',['甲','乙'])],(v,k)=>{
    const g=halves(mint,lime)+r(2,j=>{
      const x=97+j*166;
      return tap(1,j,boxBand(x-75,22,150,111,j===k)+barLabel(x,charName(j)+' · '+(v===2?(j?'白花':'黄花'):v?(j?'有小齿':'边缘光滑'):(j?'狭长':'宽卵形'))))+
        tap(0,(v+1)%3,v===2?flower(x,86,2.55,j?paper:gold):leafEdge(x,115,1.54,+(v===1&&j>0),v===0&&j?.47:1));
    });
    return [g,['取完整叶片轮廓。甲宽卵形，乙狭长。','看叶片外缘。甲边缘平滑，乙有小齿。','只摘录花色。甲黄色，乙白色。'][v]+'当前高亮 '+charName(k)+'。',
      '叶形图回答叶形，边缘说明回答叶缘差异。比较花色不能用一株的叶形去对另一株的花色。'];
  });
  drawLab('biology.pep7u-matched-outline-columns','比较嘴形时，只有尾部照片够吗','拖开乙图，检查对应部位是否出现。点底图换成昆虫整体或植物叶缘图，记录能直接比较的部分。',[R('乙图可见范围',0,100,47,'%'),C('部位',['嘴','躯干','叶缘'])],(v,k)=>{
    const g=halves(sky,mint)+r(2,j=>{const x=97+166*j;
      return tap(1,(k+1)%3,barLabel(x,charName(j)+' · '+['鸟的嘴','昆虫身体','叶缘'][k])+
        [bird(x-9,82,1.78)+polygon([[x+20,66],[x+(j?38:57),70],[x+20,75]],gold,clay,1.1),
        j?beetle(x,82,0,1.76):hopper(x,78,1.71),leafEdge(x,110,1.46,j)][k]);})+
      b(186+v*1.55,44,155-v*1.55,73,smoke,0)+xdrag(189+v*1.45,126,1.45);
    return [g,v<[85,72,71][k]?'乙图仍有遮挡，请先核查目标部位。局部看不到不等于该结构不存在。':['两张鸟图都能看见嘴，才可直接比较嘴形。','两份都取身体整体轮廓，不能用另一只的触角替代身体。','两张都取叶缘，可比较平滑和有锯齿。'][k],
      '给出乙鸟尾部时应写嘴形未显示。成对资料应指向同名部位，同一问题。'];
  });
  drawLab('biology.flower-tone-not-kind','同一枝花早晚换色，还会换物种吗','拖动观察时点，比较初次照片与后续照片。点图签遮住来源，看看还能保留哪些观察结论。',[R('观察帧',1,4,3),C('编号',['同一株','编号缺失'])],(v,k)=>{
    const g=halves(lime,mint)+r(2,j=>{const x=97+166*j;
      return tap(1,1-k,barLabel(x,k?'编号不详':'植株甲 · '+(j?'后续':'初次'))+
        branch(x,119,.92,true,true,j?[paper,blush,pink,rasp][v-1]:paper));})+xdrag(206+v*30,128,30);
    return [g,(v===1?'当前颜色相近。':'当前花色有差别。')+(k?'两照编号缺失，还要查其他结构特征和来源。':'同一株的花色可随时间与条件改变。画面是示意序列。'),
      '花色变化不证明变成了另一个物种。只有颜色不同的照片也不足以判明是否同种。'];
  });
  drawLab('biology.flowering-before-leaves','现在同时有花有叶，谁最先出现','拖动春季图册查看更早的几天，点击“仅末照”模拟原始记录不完整。时间按先后示意。',[R('春季记录',1,4,3),C('相册',['连续记录','仅末照'])],(v,k)=>{
    const g=board()+r(4,j=>{const x=63+78*j;
      return tap(0,j+1,b(x-36,23,72,91,j===v-1?sun:paper)+
        (k&&j!==3?txt(x,86,'?',61,ink,29):branch(x,109,.71,j>0,j>1))+
        txt(x,39,'第 '+(j+1)+' 帧',66,deep,12));})+xdrag(63+78*(v-1),128,78);
    return [g,k?'末照花叶都有，却没有早期证据，无法断定它们最初是否同时出现。':['尚未看见花和叶。','花已开，叶尚未展开。','花和叶都能看见，回到上帧核查先后。','末态花叶都有，连续资料表明花先出现。'][v-1],
      '题中先开花，几天后展叶，选“花先叶开放”。单张后期照片不能恢复初次出现的时刻。'];
  });
  drawLab('biology.retain-uncertainty-when-a-plant-habitat-photo-lacks-classifying-structures','同住一处，分类线索在哪里','点阴湿地面和湖中两对图，选择生境或结构图层。再点甲的图注，体验照片只拍到一角时怎样记录。',[C('样地',['阴湿地面','湖中']),C('图层',['现地','结构'],1),C('甲图',['完整','局部'])],(v,k,z)=>{
    const g=halves(v?glass:lime,v?water:grass)+r(2,j=>{const x=97+166*j;
      return tap(j?1:2,j?1-k:1-z,barLabel(x,z&&!j?'只见局部':!k?(v?'湖水':'阴湿'):v?j?'有花和果实':'丝状':j?'羽状叶':'薄毯状')+
        (v?j?branch(x,125,.92,true,true)+fruitHalf(x+20,99,.52):filaments(x,83,5):
         j?earPlant(x,126,1):moss(x-57,108,10))+
        (z&&!j?b(26,43,141,50,smoke):''));
    });
    return [g,z?'甲图只保留局部，缺少的结构应注明图未显示。乙按图上可见部位记录。':k?(v?'甲是丝状例，乙有花和果实，果实内有种子支持归入被子植物。':'甲薄毯状，乙有羽状叶。根部未显示，不补写。'):'两份生境相同，不能只凭生活环境归为同一类。',
      '生活水域与结构特征分栏。比较所见形态，不由两个绿色斑块或相近高度推断类别。'];
  });
  drawLab('biology.sort-algal-records-by-documented-water-habitat','绿色藻类的水域标签可靠吗','点三张相册卡换档案。拖开地点标签，对照近海与淡水池塘，保留地点已脱落的第三张。',[R('标签可见度',0,100,100,'%'),C('相册',['近海与池塘','多种颜色','海带与紫菜'])],(v,k)=>{
    const groups=[['水绵','石莼','绿色藻'],['绿 · 甲','绿 · 乙','褐 · 丙'],['海带','紫菜','水绵']][k],place=[['淡水池塘','近海','待核'],['池塘','海边','池塘'],['海水','近海','淡水湖']][k];
    const g=board()+r(3,j=>{const x=74+106*j;
      return tap(1,(k+1)%3,b(x-49,23,98,89,paper)+txt(x,42,groups[j],94,deep,13)+
        (j===1||!j&&k===2?r(4,i=>leafBlade(x-19+i*11,87,1.15,-17+i*12,k===2?(j?plum:clay):leaf)):
          at(x,66,filaments(0,0,4,j===2&&k===1?clay:leaf),.65))+
        txt(x,107,place[j],95,ink,13)+b(x-49+v*.98,90,98-v*.98,24,smoke,0));})+xdrag(47+v*2.7,129,2.7);
    return [g,v<60?'颜色和外形可记录，水域仍需原地点标签。':['淡水池塘和近海各一张，第三张水域待核。绿色不能代替产地。','按水域分组，甲与丙都来自池塘，颜色却不同。','海带是海水中的带状例。近海紫菜和淡水水绵应分开。'][k],
      '水绵放淡水栏，近海石莼放海洋栏。没有地点标签时保留已知颜色、水域写未知。'];
  });
  const tomato=(x,y,u=1,detail=0,h=1)=>at(x,y,
    (u<.27?r(5,j=>oval(...polar([0,0],21,j*72-90),12,9,gold,ochre,1.1)):'')+
    oval(0,0,14+u*18,14+u*17,u<.51?lime:'#ffd6b3',u<.51?jade:coral,detail===1?2:4.4)+
    r(4,j=>at(0,0,p('M2 0Q13 7 0 '+(-10-u*18)+'Q-11 4-1 6Z',u<.51?grass:saffron),1,j*90+45))+
    r(6,j=>seed(...polar([0,0],8+u*10,j*60+15),.29+.15*u,detail===1?gold:paper))+
    d(0,0,4,u<.51?leaf:orange),h);
  drawLab('biology.north-r358-project-menu','把花的子房与切开的番茄对齐','拖动发育进度，在同一位置追踪两组结构。点圆圈放大查看子房与果实、胚珠与种子的对应。六处标记只作示意。',[R('发育进度',0,100,68,'%'),C('特写',['子房与果实','胚珠与种子'],1)],(v,k)=>{
    const u=v/100,P=polar([129,77],(8+u*10)*1.36,15);
    const g=b(17,17,205,122,mint)+tomato(129,77,u,k,1.36)+
      lens([129-(14+u*18)*1.36,74],'子房',[70,31],0,k,1)+
      target(1,k,1,P,8)+xdrag(49+1.52*v,128,1.52)+
      tap(1,1-k,b(226,17,117,122,sky)+barLabel(284,k?'胚珠':'子房',102)+focus(284,77,33)+
       (k?seed(284,78,1.15+u*1.4,gold):tomato(284,77,u,k,.8))+badge(284,125,k?'发育成种子':'发育成果实',deep,106));
    return [g,(k?'同一子房内有多个胚珠，受精后各胚珠可发育成种子。':'花的子房在受精后逐渐发育成果实。')+'图示进度 '+v+'% 用于追踪对应，不表示实测日数。',
      '番茄生活史要用带先后的连续图。果实中有许多种子，对应前一阶段子房内多个胚珠。装置部件图另归设计类。'];
  });
  drawLab('biology.north-r358-team-log','果实照片真的属于开花前吗','拖动日期夹匹配三张示意图，点开原图编号检验标签。甲整理日期，乙按号配图。',[R('日期记录',1,3,1),C('图件',['未开花','花期','结果'],2)],(v,k)=>{
    const g=chartBG()+r(3,j=>{const x=78+j*102;
      return tap(1,j,boxBand(x-45,22,90,72,k===j)+
        [smallStem(x,84,.8),branch(x,88,.76,true,true),tomato(x,58,1,0,.84)][j]+siteTag(x+31,32,j+1))+
        tap(0,j+1,txt(x,113,['开花前','花期','结果期'][j],91,deep,13));})+
      xdrag(78+(v-1)*102,128,102);
    return [g,'图 '+(k+1)+' 与日期记录 '+v+(k+1===v?' 对应。原图编号与时间都已核对。':' 不对应，回查原图号和日期表，保留两边来源。'),
      '先编日期号，再按同一编号配图。果实图落在“开花前”时，应联合复核来源。'];
  });
  drawLab('biology.life-signs-paired-scenes','哪幅图说明繁殖，哪幅说明取食','拖动放大指针，将花和含籽果实对照。点右图切换螳螂与麻雀，再核对发生了什么活动。',[R('黄瓜观察',1,2,2),C('动物',['螳螂','麻雀'])],(v,k)=>{
    const g=halves(lime,sky)+barLabel(97,v===1?'黄瓜花':'含种子果实')+
      (v===1?flower(97,79,2.4,gold):oval(97,77,55,23,lime,jade,3)+r(10,i=>seed(68+14*(i%5),69+16*Math.floor(i/5),.53,paper)))+
      xdrag(54+(v-1)*87,124,87)+tap(1,1-k,barLabel(263,k?'麻雀啄食谷粒':'螳螂捕食昆虫')+
        (k?bird(239,91,1.71,clay)+seed(281,80,.76,gold):
          wire([[222,64],[245,85],[299,110]],jade,11)+d(221,62,9,leaf,ink,1.2)+glint(217,60,3)+
          wire([[232,76],[217,104],[212,85]],jade,3.1)+beetle(213,87,0,.76)+
          r(4,i=>wire([[249+7*i,89+3*i],[246+14*i,76],[258+18*i,116]],jade,1.7))));
    return [g,(v===1?'开花是黄瓜繁殖过程的一部分。':'结果并产生种子与繁殖有关。')+(k?'麻雀啄起并吞下谷粒，是获取食物。':'螳螂捕获并吃下昆虫，属于取食。'),
      '给生命活动配证据要写出发生的细节，不能只列“黄瓜”和“麻雀”等名称。'];
  });
  drawLab('biology.pep8l-radish-color-environment','沿同一根萝卜比较上下两段','上下拖动观察圈，把地面线作为参照。点树叶对照朝阳面与背阴面，区分所见与可能的解释。',[R('观察高度',0,100,62,'%'),C('记录',['萝卜','树叶'])],(v,k)=>{
    const y=126-v*.86;
    const g=b(17,17,192,122,sky)+b(17,76,192,63,sand,2)+
      (k?l(111,32,111,130,oak,6)+leafBlade(111,64,1.36,51,lime)+leafBlade(111,119,1.37,-56,jade)+bulb(47,38,12):
       p('M93 64Q91 50 111 53Q136 48 134 74Q131 111 117 118L112 135L108 118Q92 99 93 64',paper,clay,1.5)+
        p('M94 76Q87 47 111 53Q138 48 133 76Z',grass)+r(3,j=>leafBlade(112,58,.91,47*j-47)))+
      l(21,76,198,76,deep,1.3,'4 3')+d(112,y,15,'#ffffff23',ochre,2.7)+vdrag(182,y,-.86)+
      tap(1,1-k,b(216,17,127,122,mint)+barLabel(279,k?'同一株树':'同一根萝卜',117)+
        focus(279,80,32)+(k?leafBlade(279,101,1.21,7,y<76?lime:jade):d(279,79,23,y<76?grass:paper,oak,1.4))+
        txt(279,131,k?y<76?'朝阳叶':'背阴叶':y<76?'地上部分':'地下部分',111,ink,13));
    return [g,k?'两处叶片颜色有区别，这是观察。叶片所在处的光照不同是环境线索。':'同一根萝卜上下颜色有差别，部位所处环境可能有影响。高度只表示图中的位置。',
      '先写颜色差异，再提出可能解释。仅凭部位颜色不同，不能认定是不同遗传类型或确定唯一原因。'];
  });
  drawLab('biology.jishao-r357-selection-agents','从不同外形追问是谁在选择','点甘蓝叶形和金鱼尾形，拖出长期记录。比较只有外观照片与另有人工取舍记录的两种证据。',[R('历史资料展开',0,100,100,'%'),C('对象',['甘蓝','金鱼'])],(v,k)=>{
    const g=chartBG()+r(3,j=>{const x=74+j*105;
      return tap(1,1-k,k?fish(x-5,57,1.16,.46+.47*j):r(4,i=>at(x,84,
        leafEdge(0,0,1.21,j%2,.7+.14*j),1,-41+i*27)));})+
      tap(0,100,badge(180,104,k?'长期按尾形偏好保留':'长期按叶形偏好保留',deep,210))+
      b(73+2.15*v,91,215-2.15*v,25,smoke,3)+xdrag(73+2.15*v,129,2.15);
    return [g,v<55?'只看到形态不同，还不了解差异保留的过程。':'档案说明人们长期按'+(k?'尾形':'叶形')+'偏好作取舍，能支持人工选择这一解释。',
      '人工选择的关键证据是人的取舍。不能仅凭两张形态不同的照片断定由谁选择。'];
  });
  drawLab('biology.index-variety-photos-under-the-named-species-or-organism-group','同一物种的相册为什么有不同标签','沿照片墙拖动放大镜，看鱼尾和花色。点相册题签换组，观察共同种名与品种细节如何分层。',[R('照片号',1,3,2),C('相册',['金鱼','同种植物'])],(v,k)=>{
    const g=board()+tap(1,1-k,barLabel(180,k?'同一物种的花':'金鱼图册',168))+
      r(3,j=>{const x=78+j*104;
        return tap(0,j+1,b(x-46,46,92,61,j===v-1?sun:paper)+
          (k?flower(x,77,1.93,[paper,pink,rasp][j]):fish(x-11,75,1.17,.5+.36*j))+
          d(x+(k?0:24),75,22,'none',j===v-1?ochre:smoke,2));})+xdrag(78+(v-1)*104,128,104);
    return [g,'选中第 '+v+' 张。'+(k?'图注说明同一物种，品种另记，花色为'+['白色','粉色','深红'][v-1]+'。':'共同栏都写金鱼，这张的尾鳍形状单独登记。'),
      '原档案给出的共同名称与每张照片的可见差异可以同时保留，不能只按颜色另起物种。'];
  });
  const corn=(x,y,h=1)=>at(x,y,oval(0,0,16,35,ochreLight,clay,1.2)+
    r(24,i=>b(-14+(i%3)*9,-28+7*Math.floor(i/3),8,6,gold,2,ochre,.7))+
    p('M0 38Q-23 44-25-11Q-12 17 0 23Q15 20 26-8Q20 25 0 38',leaf,jade,1.2),h);
  const grainStalk=(x,y,v,h=.91)=>at(x,y,stroked('M0 0V-58',jade,2.3)+
    leafBlade(0,-12,.64,-46)+leafBlade(0,-7,.7,43)+r(6,i=>oval(i%2?3:-3,-34-5*i,3,5,gold,oak,.7)),h,v);
  const plotRow=(x,n,z=0)=>b(x-73,113,146,18,sand)+r(5,j=>grainStalk(x-58+j*25,113,j<n?z:0,.91));
  const handFrame=(x,y,c=warm)=>at(x,y,b(-14,-4,28,27,c,7,oak,1.3)+
    r(4,j=>b(-14+7*j,-25+[4,0,1,6][j],7,25,c,3.4,oak,1.1))+at(-12,13,b(-5,-18,9,22,c,4,oak,1.1),1,-39));
  drawLab('biology.breeding-goal-trait-tradeoffs-from-data','两块田里只看高产够吗','拖动示意图，比较风后直立与倒伏。点档案核对产量、环境和多次记录。每边五株用于读图，不代表实测比例。',[R('甲倒伏株数',0,5,3,'株'),C('检查',['产量','环境','重复记录'])],(v,k)=>{
    const g=halves(sun,mint)+r(2,j=>{const x=97+j*166;
      return tap(1,(k+1)%3,barLabel(x,[j?'乙 · 略低':'甲 · 收成高',j?'目标地待查':'单块灌溉田','仅一季'][k])+plotRow(x,j?1:v,52));})+
      xdrag(44+v*23,128,23);
    return [g,'图中甲 '+v+' 株、乙 1 株倾倒。'+['要兼顾单位面积产量与风后直立表现。','只看某块有灌溉的田，不能推出适合较干旱的地点。','只有当季表现，不能判断这种差异是否长期保持。'][k],
      '针对多项目标应比较已有资料中的实际收获、倒伏、目标环境和多次记录。单列技术名称无法证明实际表现。'];
  });
  drawLab('biology.jishao-r357-two-traits','把“高产”和“抗倒伏”拆开看','点每块田的产量卡，再点下方资料栏切换缺测。观察两份都写高产时，直立情况能否直接补上。',[C('资料',['只给产量','另附倒伏记录'],1),C('高亮',['甲','乙'])],(v,k)=>{
    const g=halves(mint,lime)+r(2,j=>{const x=97+j*166;
      return tap(1,j===k?1-j:j,badge(x,35,charName(j)+' · 高产',j===k?deep:blue,119))+
        tap(0,1-v,v?plotRow(x,j?0:3,47):tile(x-67,56,134,65,'抗倒伏待查',paper));});
    return [g,!v?'资料只列高产，抗倒伏栏应写未提供。':charName(k)+'记录为高产、'+(k?'不易倒伏。':'易倒伏。')+'两者共同点只有资料中都写明的高产。',
      '产量和抗倒伏分栏核对，不能由一个性状直接补写另一个性状。田面图只区分本例记录，不按数量定级。'];
  });
  drawLab('biology.greenhouse-record-match','把番茄苗前后高度放到同一周','拖动时间线，让两组的起点和终点同时改变。点温度图签，比较哪些记录可用于研究光照时长。图为虚构数据。',[R('周末记录',1,3,2),C('温度',['甲更高','两棚一致'])],(v,k)=>{
    const series=[[8,11,15,18],[8,10,13,15]],g=halves(sun,sky)+r(2,j=>{
      const x=97+j*166,A=series[j][v-1],B=series[j][v];
      return tap(1,1-k,barLabel(x,(j?'乙 · 光照较短':'甲 · 光照较长'))+
        r(2,i=>{const h=i?B:A,u=x-37+74*i;
          return smallStem(u,100,h*.04)+txt(u,116,h+' cm',65,deep,12);})+
        badge(x,132,k?'同温':j?'温度低':'温度高',k?jade:blue,108));
    })+xdrag(54+126*(v-1),55,126);
    return [g,'第 '+v+' 周示例中，甲长 '+(series[0][v]-series[0][v-1])+' cm，乙长 '+(series[1][v]-series[1][v-1])+' cm。'+(k?'还需确认供水等条件相同。':'同时存在温度差，不能将差别只归于光照。'),
      '查每天的光照时长和同周株高增加量，核对品种、苗龄、温度、供水等条件。示意值不能代替实际观察。'];
  });
  drawLab('biology.jishao-r357-site-or-output','看地图还是看玉米粒','点基地与籽粒两个区域。切换水稻资料，看地点线索和性状说明各填在哪一栏。左图只表示地点栏。',[C('栏目',['基地','籽粒'],1),C('资料',['玉米','水稻'])],(v,k)=>{
    const g=tap(0,0,shortMap(17,17,158,122)+pin(98,89,'点')+badge(97,119,k?'查地图':'海南',v?blue:jade,121))+
      tap(0,1,b(184,17,159,122,sun)+
        (k?sprout(224,117,gold,1.61)+oval(291,81,10,28,paper,ochre,1.4):corn(225,79,1.18)+seed(293,80,2.15,gold))+
        badge(263,34,k?'米粒较长':'籽粒黄色',v?jade:blue,131))+
      boxBand(20+165*v,18,155,119,true)+tap(1,1-k,b(286,56,43,55,'transparent'));
    return [g,v?(k?'“米粒较长”记录的是粒形。':'黄粒玉米的黄色写在籽粒性状栏。'):'基地属于地点栏。地名不能替代籽粒颜色或形状。',
      '原文的海南是地点、黄色是玉米的籽粒性状。介绍水稻品种可引用原报告中水稻米粒较长的描述。'];
  });
  const tapBox=(x,y,s)=>txt(x,y,s,74,ink,13);
  drawLab('biology.pep8l-pea-generation-row','豌豆三行中间缺了哪一代','上下拖动行指针，逐行核对左侧的世代名称。点裁切框试试只留下高茎和矮茎两列。图标只作列名。',[R('世代行号',1,3,2),C('标签',['遮住行名','恢复行名'])],(v,k)=>{
    const names=['亲本','子一代','子二代'];
    const g=chartBG()+r(3,j=>{const y=23+j*38;
      return tap(0,j+1,b(58,y,265,33,j===v-1?sun:paper)+
        tapBox(110,y+21,k?names[j]:'?')+r(2,h=>tapBox(213+h*73,y+21,h?'矮茎':'高茎')));})+
      tap(1,1-k,boxBand(61,25,98,108,!k))+vdrag(40,39+38*(v-1),38);
    return [g,k?'第 '+v+' 行是'+names[v-1]+'，上下一代的关系要沿行名读取。':'现在只看见高茎、矮茎两项，缺少第 '+v+' 行的世代标签，不能从两列名称恢复世代。',
      '给出的顺序是亲本、子一代、子二代，中间是子一代。高矮是性状，不能代替世代名称。'];
  });
  drawLab('biology.suke-r356-same-family-two-aspects','同一家族能既相似又不同吗','点亲代与两名后代，分别核对共同点和不同点。切换到花圃材料，数花瓣并比较深浅。',[C('材料',['兔','花']),C('对照',['亲子','同胞'])],(v,k)=>{
    const g=board()+r(3,j=>{const x=74+j*105;
      return tap(1,j===2?1:j===0?0:1-k,b(x-49,24,98,107,j===1||j===k*2?sun:paper)+
        (v?flower(x,70,j?1.76:2.13,j===2?rasp:pink):rabbit(x,86,j?.84:1.18,j===2?grey:chalk))+
        txt(x,121,['亲代','后代甲','后代乙'][j],86,deep,13));});
    return [g,k?(v?'两个后代的花色深浅有别。':'同窝幼兔的毛色不同。'):(v?'亲代与后代都开五瓣花。':'母兔和幼兔的耳形相近。'),
      '亲子相似和同胞差异能够同时存在。要把每条证据对应到相同的比较项目，不能由轮廓相似推出全部性状相同。'];
  });
  drawLab('biology.tell-a-short-lived-response-from-growth-in-a-timed-life-record','叶姿变化和真正长高分开读','拖过观察时点。点短时反应与四周记录，比较同一量尺下的端点。四周只给出首末高度，未记录的中间值不补算。',[R('记录帧',1,3,2),C('材料',['叶姿','苗高'])],(v,k)=>{
    const h=[6,0,15][v-1],g=halves(mint,ice)+
      (k?(h?smallStem(91,128,h*6/60.64)+l(92,128-6*h,148,128-6*h,ochre,1.5,'4 3'):txt(95,85,'未测',96))+r(4,i=>l(147,128-30*i,155,128-30*i,deep,1.5)+txt(164,132-30*i,5*i,23,deep,11)):
        l(98,121,98,55,jade,3)+r(2,j=>leafBlade(98,75,1.35,(j?1:-1)*(v===2?142:53))))+
      barLabel(72,k?(h?h+' 厘米':'中间时点'):'同一株',96)+(k?['首日 6 cm','期间缺值','四周后 15 cm']:['起初叶姿','暂时下垂','恢复' ]).map((s,i)=>tap(0,i+1,tile(192,31+i*30,136,27,s,v===i+1?gold:paper))).join('');
    return [g,k?'同一株四周从 6 到 15 厘米，增加 9 厘米。不能用不同植株的高度差当作一株长高量。':'叶姿短时改变再恢复，属于短时反应；叶片位置不是株高增长读数。',
      '要说明持续生长，需同一株、同一量尺和可对照的时间记录。甲高 8 厘米、乙高 14 厘米不是甲一周的生长量。'];
  });
  const islands=(x,y,k=0)=>at(x,y,b(-55,-6,110,13,clay)+
    r(3,j=>smallStem(-30+30*j,-6,j===1?.66:.42))+r(12,j=>stroked('M'+(j*8-44)+' 6q-9 12 0 '+(24+5*sin(79*j)),warm,2.5)));
  const algae=(n,x=32,y=65,w=179)=>r(n,j=>oval(x+(j*83)%w,y+(j*29)%17-7,4.6,2.3,leaf,jade,.7));
  const hill=(x=17,y=17,s=.98)=>at(x,y,b(0,0,160,122,sky)+p('M0 77Q40-3 75 67Q126 3 160 80L160 122H0Z',grass)+
    r(5,j=>tree(21+j*28,96+(j%2)*10,.76+.31*j%1)),s);
  drawLab('biology.nutrient-enrichment-dissolved-oxygen-chain','池塘的颜色与氧气记录','沿时序拖动水样记录框，点日间和夜间图签读相应资料。图示只呈现题给事件的先后，图标数量不换算成浓度。',[R('资料序号',1,4,3),C('时窗',['日间','夜间'],1)],(v,k)=>{
    const g=b(17,17,196,122,k?night:sky)+b(17,66,196,73,k?deep:water)+
      tap(1,1-k,k?d(49,39,13,paper)+d(55,34,11,night)+specks(13,74,23,110,31):bulb(49,39,12))+
      algae([0,20,12,9][v-1],25,66,180)+fish(78,95,.68)+
      (v>=3?r(9,j=>oval(88+11*j,109+(j%3)*4,4,2.1,oak))+
        r(3,i=>arrow([120+i*23,89],[120+i*23,104],gold)):'')+
      xdrag(47+(v-1)*47,126,47)+['营养盐记录','藻类记录','分解耗氧','夜间溶氧'].map((s,i)=>tap(0,i+1,tile(217,22+28*i,125,26,s,v===i+1?gold:paper))).join('');
    return [g,['资料先记某营养盐增加，水面颜色本身不能证实原因。','随后记录藻类增多，仍要核对水体其他资料。','死亡有机物分解时的呼吸可消耗水中氧。',k?'档案末段记录夜间溶氧较低，与过程相符。':'不能由中午一次观察排除夜间低氧，需要日夜和多位置资料。'][v-1],
      '题给先后与分解耗氧的解释相符。更完整的解释还需核对温度、时间和其他来源，不能由绿色或单次读数直接下结论。'];
  });
  drawLab('biology.read-plant-structure-and-environmental-role-as-separate-table-columns','浮岛下面是结构还是效果','上下拖动观察框，让放大镜从植株移到水下根系。点两个浮岛的资料牌，核对共同结构与各自的作用栏。',[R('水下观察深度',0,60,43),C('资料',['浮岛甲','浮岛乙'])],(v,k)=>{
    const y=50+v;
    const g=b(17,17,195,122,sky)+b(17,78,195,61,river)+islands(103,72)+d(103,y,20,'#ffffff24',gold,2)+
      vdrag(188,y,1)+tap(1,1-k,b(221,17,122,122,mint)+barLabel(281,'浮岛'+charName(k),103)+focus(281,79,29)+
        (v<27?smallStem(281,101,.92):r(7,j=>stroked('M'+(264+j*5)+' 59q-5 22 3 38',clay,2.1)))+
        txt(281,131,v<27?'植株可见':'根系发达',115));
    return [g,'甲和乙的结构栏都注明根系发达。当前查看'+charName(k)+'，要按本行另列的作用记录说明，不能照抄另一行。',
      '有植物的图像支持结构观察。作用栏目不同应分别保留，没有水质前后数据就算不出改善量。'];
  });
  drawLab('biology.jishao-r354-two-sides-of-a-living-link','两条箭头都能画出来吗','点花与访花昆虫，再点另一份鱼类笔记，分别检查双方从这段关系里得到了什么。箭头指向获益的一方。',[C('观察',['访花','跟随取食']),C('查看',['甲所得','乙所得'])],(v,k)=>{
    const g=board(v?glass:lime)+tap(1,0,(v?fish(70,72,1.32):flower(67,73,2.62))+badge(72,123,v?'甲鱼种':'甲 · 植物',k?blue:jade))+
      tap(1,1,(v?fish(269,74,1.47,1,jade):oval(278,72,22,12,gold,ink,1.2)+r(3,j=>l(269+j*10,64,269+j*10,81,deep,4))+glint(255,69,9)+r(2,j=>oval(270+j*14,55,10,14,paper,deep,1.3)))+badge(281,123,v?'乙鱼种':'乙 · 蜂',k?jade:blue))+
      (k?v?dashed([111,73],[236,73],ink)+badge(174,50,'仍待补',clay):arrow([113,73],[234,73])+badge(174,47,'花蜜'):
        arrow([235,73],[111,73])+badge(174,47,v?'落下食物':'传粉帮助'));
    return [g,v?(k?'未写乙有什么好处，不能说双方都受益。':'只知甲吃到乙掉落的食物。'):(k?'题中的蜂得到花蜜。':'访花时，植物得到传粉帮助。'),
      '分别写出两条受益证据。花和蜂的记录有两个方向，鱼的记录只有一方获益的说明。'];
  });
  drawLab('biology.ecosystem-types-and-resource-service','湿地还能留住多少水','拖动图中填筑宽度。左图展示相同降雨下可供积水的空间变化，点右图比较湿地和农田。图中宽度不对应实际蓄水量。',[R('填筑比例',0,100,36,'%'),C('对照',['农田','湿地'])],(v,k)=>{
    const g=halves(sky,mint)+rainday(50,42)+rainday(132,42)+
      b(23,71,149,59,water)+r(6,i=>grassBlade(37+i*24,112,.9))+
      b(23,71,1.49*v,59,grey,1)+xdrag(28+1.38*v,95,1.38)+
      tap(1,1-k,barLabel(263,k?'湿地':'管理农田')+(k?pond(261,97,.72)+bird(266,77,.91):plantBed(194,64,138,59)+r(5,i=>sprout(208+i*27,112,gold,.98))));
    return [g,'图上余下 '+(100-v)+'% 的原带宽可积水。'+(k?'湿地可见耐湿植被和积水空间，还要查相同降雨下的滞蓄水量。':'农田围绕作物生产，通常接受经常管理。'),
      '评价湿地服务需要相同降雨下的滞蓄水量和可利用生境面积。只凭绿色或有鸟，不能说明水土保持效果。'];
  });
  drawLab('biology.fill-matching-ecosystem-role-columns-with-local-evidence-and-an-open-gap','把两处的生产者对到同一列','点草地与池塘切换来源。沿生态作用栏移动，比较植物、取食动物和资料未给出的项目。',[R('作用栏',1,3,1),C('来源',['草地','池塘'])],(v,k)=>{
    const g=board(k?glass:lime)+r(3,j=>{const x=75+104*j;
      return tap(0,j+1,b(x-46,26,92,84,j===v-1?paper:'#ffffff88')+
        [k?earPlant(x,83,.64):hillside(x-29,81,5),k?fish(x,62,1.02):sheep(x,61,.84),txt(x,68,'?',36,clay,27)][j]+
        txt(x,104,['生产者','取食动物','未报告'][j],87,deep,13));})+xdrag(75+104*(v-1),129,104);
    return [g,[k?'池塘例取水草。':'草地例取绿草。',k?'这份图注的鱼取食水草。':'这份图注的动物吃草。','未报告的作用记为资料未给，不能当成不存在。'][v-1],
      '按同一个生态功能对照两份资料。绿草与水草同放生产者栏；缺少的第三类作用另注资料未给。'];
  });
  drawLab('biology.match-plant-cover-comparisons-to-long-term-rainfall-rather-than-weather','沙漠照片里正在下雨','点天气图签切换拍摄日和长期背景。拖动对照时间范围，看看多年平均和单日天气是否冲突。',[R('对应资料',1,2,1),C('图层',['拍摄日','多年背景'])],(v,k)=>{
    const g=halves(sky,glass)+b(21,89,154,47,sand)+hillside(63,115,5)+r(5,j=>tree(209+j*26,121-(j%2)*8,1.05+j%3*.24))+
      r(2,j=>tap(1,1-k,barLabel(97+j*166,k?(j?'多年平均多':'多年平均少'):(j?'拍照时晴':'拍照时雨'))+
        (k?r(j?5:1,i=>drop([j?208+26*i:94,59],river,.64)):j?bulb(265,61,11):rainday(96,66,1.25))))+
      xdrag(96+(v-1)*166,127,166);
    return [g,v===1?'照片只给某天的天气，干旱地区也能遇到下雨。':'比较长期背景应取相同时段的多年统计。'+(k?'两地长期降水差异可以与当天不同。':'单日照片仍应单独记录。'),
      '水分是材料中的重要线索。即使降水相当，向阳坡水分损失也可能不同，不能只看一次降雨。'];
  });
  const embryo=(x,y,s=1)=>at(x,y,d(0,0,27,blush,rasp,1.2)+d(-3,-9,9,pink,rasp,1.2)+
    stroked('M5-5Q19 8 6 16Q-7 22-11 7',rasp,6)+stroked('M6 3L-4-1M10 12L0 8L-6 4',rasp,3),s);
  const baby=(x,y,h=1)=>at(x,y,p('M-19-7Q0-27 19-7Q14 31 0 34Q-14 31-19-7',sky,deep,1.5)+
    d(0,-11,15,warm,clay,1.1)+glint(-6,-11,2.4)+glint(6,-11,2.4)+stroked('M-5-5Q0-1 5-5',clay,1.3)+
    stroked('M-15 1L12 17M15 0L-9 20',blue,1.4),h);
  const organWall=(x,y,h=1)=>at(x,y,
    p('M-36 -33Q-44-51-79-40Q-107-33-97-8M36-33Q44-51 79-40Q107-33 97-8','none',rasp,9)+
    p('M-36 -33Q-44-51-79-40Q-107-33-97-8M36-33Q44-51 79-40Q107-33 97-8','none',pink,4)+
    r(2,j=>at(j?-94:94,11,oval(0,0,14,10,warm,clay,1)+r(4,i=>d(i*5-8,-2+3*(i%2),1.7,clay))))+
    p('M-41-36Q0-45 41-36Q39-2 14 27V48H-14V27Q-39-2-41-36Z',pink,rasp,1.6)+
    p('M-33-31Q0-34 33-31Q19-16 7 9L3 44H-3L-7 9Q-19-15-33-31Z',paper,rasp,4),h);
  drawLab('biology.human-reproduction-organs-gamete-path','点开卵巢、输卵管与子宫内膜','拖动黄色观察点沿题图顺序移动，或点右侧名称看相应位置。图中距离与所用时间不成比例。',[R('观察顺序',0,100,43,'%'),C('资料',['显示路径','结构说明'])],(v,k)=>{
    const pts=[[42,92],[39,75],[44,57],[64,48],[84,48],[100,55],[125,61],[135,67],[138,80]],
      steps=[0,11,25,39,50,64,78,89,100],P=traverse(pts,steps,v),part=v<12?0:v<65?1:v<94?2:3;
    const g=b(17,17,213,122,blush)+organWall(127,81,.89)+
      (k?d(...P,16,'#ffffff55',deep,1.6):wire(pts,ochre,1.8,'4 4'))+
      barLabel(126,['卵细胞来源','通常受精部位','早期胚胎进入','着床处'][part],146,deep,123)+
      r(4,j=>tap(0,[0,39,78,100][j],tile(234,23+28*j,107,26,['卵巢','输卵管','子宫','子宫内膜'][j],part===j?gold:ice,deep,13)))+
      waypoints(pts,steps,gripAt(P));
    return [g,['卵巢产生卵细胞。精子由睾丸产生。','通常在输卵管中发生受精，受精卵随后继续发育。','早期胚胎来到子宫，子宫是出生前继续发育的主要场所。','通常在子宫内膜着床，图中触点在内壁。'][part],
      '从受精卵形成，到进入子宫并着床、继续发育，再到分娩和出生后喂养。卵细胞来源、受精与着床是不同位置。'];
  });
  drawLab('biology.life-stages-order','受精与出生之间是哪一段','拖动生命历程的时间窗，点击中间的阶段图。三个符号按先后排列，不代表相同长的时段或实际大小。',[R('时间窗',1,3,2),C('中间图',['显示','遮住'])],(v,k)=>{
    const g=board()+r(3,j=>{const x=76+104*j;
      return tap(j===1?1:0,j===1?1-k:j+1,b(x-45,24,90,87,v===j+1?sun:paper)+[
        at(x,59,eggJar(0,0,0),.83),k?txt(x,69,'?',33,deep,28):embryo(x,60),baby(x,56,.92)][j]+
        txt(x,103,['受精卵',k?'待补':'母体内发育','新生儿'][j],85,ink,13));})+xdrag(76+(v-1)*104,129,104);
    return [g,['起点是受精形成的受精卵。',k?'从前一格到出生要经历母体内发育。':'中间是母体内的发育时段，可用胎儿示意图表示。','出生之后进入新生儿阶段。'][v-1],
      '课堂简图的顺序是受精、母体内发育、出生。不能把母体内发育移到新生儿之后。'];
  });
  drawLab('biology.jishao-r357-model-and-sequence','器官位置图能显示发育过程吗','点器官图和连续图切换资料。拖动观察窗，分别查空间位置和时间顺序。',[R('查看标记',1,3,2),C('资料',['系统示意图','发育图序'])],(v,k)=>{
    const g=k?board()+r(3,j=>{const x=75+105*j;
      return tap(0,j+1,boxBand(x-41,22,82,84,j+1===v)+[at(x,64,eggJar(0,0),.89),embryo(x,65),baby(x,62)][j]+
        siteTag(x-30,33,j+1));})+xdrag(75+(v-1)*105,127,105):
        board()+organWall(114,79,.8)+r(3,j=>tap(0,j+1,tile(214,31+j*31,117,28,['输卵管','子宫','卵巢'][j],v===j+1?gold:paper)))+
        d(...[[69,45],[114,69],[39,88]][v-1],16,'none',deep,2.3)+xdrag(37+(v-1)*81,127,81);
    return [g,k?'按序号 '+v+' 读早期发育图。顺序资料能回答阶段问题，不能由三张图量出实际时长。':
      '用有位置图注的系统图辨认'+['输卵管','子宫','卵巢'][v-1]+'。这张图没有发育时点。',
      '查器官归属用系统模型；说明怎样随时间变化要补各阶段连续影像及时间标记。'];
  });
  drawLab('biology.suke-r356-age-sequence-not-deadline','成长先后和个人月份分开看','移动阶段框，比较婴儿期、童年期与青春期的先后。点右侧月历查看同龄人的两条虚构记录。',[R('一般顺序',1,3,2),C('月历',['甲','乙'])],(v,k)=>{
    const g=b(17,17,201,122,mint)+r(3,j=>{const x=53+64*j;
      return tap(0,j+1,b(x-29,22,58,88,j+1===v?sun:paper)+(j?person(x,87,j===1?jade:blue,j===1?.98:1.37):baby(x,62,.71))+
        txt(x,103,['婴儿期','童年期','青春期'][j],55,ink,12));})+xdrag(53+64*(v-1),128,64)+
        tap(1,1-k,b(226,17,116,122,ice)+barLabel(284,charName(k)+' · 模拟月历',106)+
          r(12,i=>tile(235+i%4*25,46+27*Math.floor(i/4),24,24,i+1,i===(k?8:3)?gold:paper,ink,12)));
    return [g,'当前选中'+['婴儿期','童年期','青春期'][v-1]+'。图中同一变化的月份示例为甲 4 月、乙 9 月。两人记录有差异。',
      '一般先后顺序不能规定每个人出现某种变化的确切时间，也不能由两份记录评价个人健康。'];
  });
  drawLab('biology.jishao-r357-compare-structures','手指数量和行走姿势能否同时有同有异','点同一只手的手指标记计数。换到姿态图，对比两行观察能否同时成立。',[R('已核对指头',1,5,3,'个'),C('观察',['一只手','常用姿态'])],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+j*166;
      return barLabel(x,j?'黑猩猩资料':'人')+
        (k?(j?at(x,79,d(-26,-9,11,clay)+wire([[-21,0],[15,-3],[21,23],[36,24]],oak,10)+wire([[-14,0],[-26,26],[-33,26]],oak,7)):person(x,113,blue,1.55)):
          handFrame(x,83,j?ochreLight:warm)+r(5,i=>tap(0,i+1,d(...addV([x,83],[[-23,0],[-11,-19],[-4,-23],[3,-22],[11,-17]][i]),3.1,i<v?jade:paper))));})+
      xdrag(55+(v-1)*62,128,62);
    return [g,k?'给定资料称常用行走姿势不同。这个描述不改变手指栏的记录。':'每侧对照到第 '+v+' 指。资料写两者一只手都有五指，示意图只用于计数。',
      '手指数相同与习惯姿态不同，对应两个比较项目，并无冲突。'];
  });
  const skinStrip=(x,y,h=1)=>at(x,y,b(-59,0,118,44,pink,4)+b(-59,29,118,15,warm)+
    r(12,i=>b(-58+i*9.6,-9,10,14,blush,3,rasp,1.1))+stroked('M-53 21q18-11 29 1t27-3t32 3t19 2',rasp,2.5),h);
  const erythro=(x,y,h=1,form=0)=>at(x,y,form?p('M-20-3Q-6 21 24-15Q13 22-8 15Q-21 11-20-3',rasp,coral,1.6):
    oval(0,0,21,16,coral,rasp,1.4)+oval(0,0,11,7,pink)+stroked('M-14-9Q-4-17 12-10',pink,1.4),h);
  const bone=(x,y,h=1)=>at(x,y,p('M-23-6Q-28-20-37-9Q-41-3-34 0Q-41 8-32 12Q-25 15-22 6H22Q30 20 38 10Q43 2 34 0Q42-9 35-12Q26-15 22-6Z',paper,clay,1.6),h,-24);
  drawLab('biology.immune-barriers-and-innate-response','防御位置在边界还是在内部','拖动阶段框查看两幅独立机理图。左侧表示完整屏障阻挡，右侧表示体内已有颗粒时的吞噬示意。点圆形和方形标记切换。',[R('局部画面',1,2,1),C('标记',['圆形','方形'])],(v,k)=>{
    const marker=(x,y)=>k?b(x-5,y-5,10,10,deep):d(x,y,5,deep);
    const g=halves(sky,blush)+r(2,j=>tap(1,1-k,barLabel(97+166*j,j?'体内 · 吞噬':'边界 · 阻挡')+
      boxBand(20+j*166,20,154,103,v===j+1)+
      (j?cell(263,82,1.81)+marker(281,71)+marker(251,70)+marker(309,53)+arrow([309,66],[296,75]):
        skinStrip(97,78,.93)+r(5,i=>marker(49+i*24,61))+arrow([98,41],[98,51]))))+
      xdrag(97+(v-1)*166,129,166);
    return [g,v===1?'完整皮肤或黏膜在边界提供屏障，能作用于多类外来对象。':'已经进入体内的颗粒可被某些防御细胞吞噬。这也是先天防御的一种。',
      '不同位置的多层防御可协同。能作用于多类对象，不等于特异性保护没有作用。图标仅表示不同外来颗粒。'];
  });
  drawLab('biology.suke-r356-model-is-not-the-body','书的封面和皮肤相似到哪一步','拖动封面，看它覆盖内页。点皮肤图核查能从书本模型借用的含义，切勿把纸板厚度和层数当成真实结构。',[R('封面合拢',0,100,75,'%'),C('类比',['保护作用','真实结构'])],(v,k)=>{
    const g=halves(sun,ice)+barLabel(97,'书本')+b(53,51,93,66,paper,4,clay,1.1)+r(5,i=>l(66,62+i*10,130,62+i*10,smoke,1.4))+
      b(53,51,.93*v,66,teal,2)+xdrag(53+.93*v,119,.93)+tap(1,1-k,barLabel(263,'人体边界示意')+skinStrip(263,73)+
        (k?badge(263,125,'另查结构图',deep,126):r(3,i=>arrow([225+38*i,45],[225+38*i,60],blue))));
    return [g,k?'模型没有给出皮肤真实的层数和厚度，要查有部位标注的人体结构图。':'封面保护内页，完整皮肤也有保护作用。这只是一个功能类比。',
      '类比仅取共同点。右侧也只是屏障图示，不能据图形色块数推断真实皮肤层数。'];
  });
  drawLab('biology.jishao-r357-levels-of-cause','红细胞轮廓和成因要分开读','点细胞图对比轮廓，拖动资料带从可观察形态回到题给解释。单幅外形图不能倒推唯一原因。',[R('资料层次',1,3,1),C('对照图',['形态甲','形态乙'],1)],(v,k)=>{
    const names=['形态记录','蛋白质结构','遗传信息变化'];
    const g=b(17,17,148,122,blush)+tap(1,1-k,barLabel(91,'轮廓示意')+focus(91,89,39)+erythro(91,88,1.41,k))+
      b(170,17,173,122,ice)+r(3,j=>tap(0,j+1,tile(220,103-j*40,113,27,names[j],j<v?gold:paper,deep,13)))+
      r(2,j=>arrow([193,43+40*j],[193,68+40*j]))+vdrag(193,116-(v-1)*40,-40);
    return [g,['图显示细胞形态，不能仅凭形状确定原因。','题给解释中，连接两端的是血红蛋白的结构变化。','按题给资料从上往下看，基因变化可通过血红蛋白结构影响红细胞形态。'][v-1],
      '观察和解释要标不同来源。轮廓图用于比较外形，不能据此判断个人情况。'];
  });
  drawLab('biology.micronutrient-needs-and-evidence','营养资料表，哪条线连到哪幅图','点题中三个主题，检查配图与已知资料。拖动标签质量基准，比较两份食品是否可按同样质量读取。',[C('资料',['铁','钙与维生素 D','维生素 A']),R('乙标签基准',50,200,100,'克',50)],(v,k)=>{
    const g=halves(ice,mint)+tap(0,(v+1)%3,focus(97,69,38)+
      [erythro(97,69,1.53),bone(97,71,.87),txt(97,77,'?',38,clay,28)][v]+badge(97,122,['血红蛋白','骨健康关联','需更多资料'][v],deep,128))+
      barLabel(263,'食品标签')+tile(196,49,135,26,'甲 · 每 100 克',paper)+tile(196,78,135,26,'乙 · 每 '+k+' 克',k===100?gold:paper)+xdrag(211+(k-50)*.68,123,.68,'',1);
    return [g,['血红蛋白含铁。','教材将钙和维生素 D 与骨健康相关过程联系。','科普表中的关联不能直接用来判断个人原因。'][v]+(k===100?'两份标签基准相同。':'两份标签需先统一基准。'),
      '比较食品中的铁要用同一质量基准的成分资料。课堂表述不提供个人诊断或用量。'];
  });
  drawLab('biology.jishao-r357-similarity-is-not-identity','把两个模型轮廓叠在一起','拖动右图与左图重合。点资料开关查看内部符号，判断轮廓相似能说明什么。',[R('图形重叠',0,100,57,'%'),C('视图',['轮廓','内部示意'])],(v,k)=>{
    const x=264-1.69*v;
    const g=chartBG()+d(95,78,46,'#7fdab597',jade,2.5)+
      (k?cell(84,66,.79)+cell(106,91,.77):'')+
      drag(0,oval(x,78,46,45,'#86b6e777',blue,2.3)+(k?r(3,j=>seed(x-19+19*j,80,.73)):''),-1.69)+
      xdrag(x,128,-1.69)+tap(1,1-k,badge(258,31,k?'已展开':'只看轮廓',deep,127));
    return [g,'图形叠合 '+v+'%。'+(k?'两图都画有外层，内部标记不同。要判断功能还需另有文字或观察证据。':'相似只指外轮廓，不能直接推断内部结构和功能一致。'),
      '相似不等于所有方面相同。要说明功能，应分别引用两份材料的功能资料。'];
  });
  drawLab('biology.bnu-seven-lower-folio-137','模型上的箭头能读速度吗','拖动箭头沿示意路径移动，切换两种画面路径。资料只标信息方向，没有真实距离和时间。',[R('演示帧',0,100,57,'%'),C('路径',['直线','转弯'])],(v,k)=>{
    const pts=[[53,91],[124,k?62:91],[224,k?104:91],[299,91]],dist=[0,30,70,100],P=traverse(pts,dist,v);
    const g=chartBG()+r(3,j=>arrow(pts[j],pts[j+1],deep))+r(4,j=>d(...pts[j],7,ice,deep,1.6))+
      badge(68,32,'起点')+badge(284,32,'终点')+txt(180,131,'距离未知 · 用时未知',222,deep,13)+waypoints(pts,dist,gripAt(P));
    return [g,'黄色标记走到演示进度 '+v+'%。方向从左到右。图面路径变化和播放快慢都没有提供真实速度。',
      '先问模型打算解释什么。要算实际速度，资料还须给出实际距离和相应用时，不能拿动画读秒代替。'];
  });
  const notes=(x,y,w,h,hue=teal)=>at(x,y,b(-3,-2,w+6,h+4,hue)+b(0,0,w,h,paper,4)+
    b(w*.27,-6,w*.46,11,sky,4,deep,1)+r(4,i=>l(9,15+10*i,w-9-(i%2)*12,15+10*i,smoke,2)));
  const teacherBoard=(x,v,names)=>{
    const i=v-1;
    return names.map((s,j)=>tap(0,j+1,tile(x-66,78+(j-(names.length-1)*.5)*31-14,132,28,s,i===j?gold:paper,ink,13))).join('');
  };
  drawLab('biology.first-aid-scene-emergency-communication','校园演练的地点描述够具体吗','在纸上导览图中点校园、体育馆和南门内。拖动记录标记，将亲眼所见和个人猜测分开。课堂文字模拟，没有拨号功能。',[C('地点',['学校','东区体育馆','南门内']),R('情况栏',1,2,1)],(v,k)=>{
    const g=shortMap(17,17,187,122)+b(95,38,93,63,ice,6,deep,1.5)+b(121,93,42,14,clay)+
      txt(142,59,'体育馆',83,deep,13)+txt(150,126,'南门',57,clay,12)+r(3,j=>target(0,v,j,[[46,46],[177,52],[140,89]][j]))+
      b(211,17,132,122,sky)+badge(277,36,'模拟记录',deep,110)+tile(222,59,112,26,'有人倒下',k===1?gold:paper)+
      tile(222,90,112,26,'可能太累',k===2?gold:paper)+vdrag(216,72+(k-1)*31,31,'',1);
    return [g,['只写学校，具体区域缺失。','又知道东区体育馆，仍可补入口。','“东区体育馆南门内”给出了入口与具体方位。'][v]+(k===1?'有人倒下属于看见的情况。':'太累是一种猜测。'),
      '按大陆校园演练材料，记录求助号码 120、校名、入口和人员所在位置。现场危险也应说明，由安全位置呼救，不把猜测当事实。'];
  });
  drawLab('biology.attention-switch','棋赛复盘前，小林先做了什么','拖动事件指针，点两幅图核对这一步是在调节情绪还是在分析棋局。仅用静态图标，无声音。',[R('事件顺序',1,2,1),C('说明',['只看图','展开记录'])],(v,k)=>{
    const g=halves(mint,sun)+r(2,j=>tap(0,j+1,boxBand(20+166*j,20,154,114,v===j+1)+
      (j?b(232,45,63,58,warm)+r(6,i=>l(232+i*12,45,232+i*12,103,clay,1)+l(232,45+i*11.5,292,45+i*11.5,clay,1))+d(244,68,5,deep)+d(280,79,5,paper):
        person(97,110,teal,1.55)+stroked('M78 59Q84 24 111 46L118 62',deep,4)+r(2,i=>b(73+38*i,56,11,22,deep)))+
      barLabel(97+166*j,k?(j?'和队友复盘':'先听歌'):'事件 '+(j+1))))+xdrag(97+166*(v-1),124,166);
    return [g,v===1?'先听喜欢的歌，暂时把注意力从失误移开。':'随后与队友分析棋局，开始处理发生失误的问题。',
      '两个阶段可以连续发生。先调节心情，再分析失误，不用某一步代替全过程。'];
  });
  drawLab('biology.health-exhibit-evidence-and-message','健康海报要保留哪几层资料','点呼吸系统图与说明栏，拖动资料层次，检查主张、证据来源、图例和模型局限有没有同时保留。',[R('保留层数',1,4,2),C('聚焦',['结构图','数据图'])],(v,k)=>{
    const g=halves(sky,mint)+tap(1,1-k,barLabel(97,k?'图例与来源':'呼吸系统图')+
      (k?notes(55,53,86,52,blue):lungs(97,78,1.59)))+
      r(4,j=>tap(0,j+1,tile(194,22+j*28,138,27,['宣传主张','资料出处','图例与对象','模型局限'][j],v>j?paper:smoke)))+xdrag(42+36*(v-1),125,36);
    return [g,(k?'找出原出处、时间、参照组和图例。':'说明模型对应哪个结构，能回答什么。')+(v===4?'还可用新情境收集匿名反馈。':'目前仍有未展开的栏目。'),
      '健康主张应配可追查的专业资料和能解释的图，注明示意范围。不用一张没有来源的图直接作结论。'];
  });
  drawLab('biology.infectious-versus-noninfectious-evidence','同一天的两条记录能说明什么','点有相同表现的两张资料卡。拖开原因栏，看只按同一天或同一表现归类会遗漏什么。仅用于辨别档案信息。',[R('原因栏展开',0,100,80,'%'),C('资料',['同日请假','都咳嗽','已分类'])],(v,k)=>{
    const labels=[['病因未给','病因未给'],['有传播证据','烟雾刺激'],['病毒类资料','细菌类资料']][k];
    const g=halves(ice,mint)+r(2,j=>{const x=97+j*166;
      return tap(1,(k+1)%3,barLabel(x,['同日请假','咳嗽','同为传染病'][k])+
        notes(x-44,51,88,39,j?jade:blue)+badge(x,104,labels[j],deep,133)+b(x-68+v*1.36,89,136-1.36*v,29,smoke,1));})+
      xdrag(48+2.64*v,130,2.64);
    return [g,v<50?'先看原始描述，同一日期或相似表现都无法直接说明病因。':[
      '资料没有病因或传播证据，不能说两人之间发生了传播。','同写咳嗽，后续资料的原因不同。','同属传染病也可以对应不同病因，类别与依据都要保留。'][k],
      '按可靠病因和传播资料归类。共同环境刺激也可能引起相似表现，不用课堂卡判断个人病情。'];
  });
  drawLab('biology.medicine-label-and-active-ingredient-check','说明书索引和商品名能回答什么','点两份虚构目录，沿高亮行找出说明书栏目。模型没有真实药名、用法与剂量，只练资料查阅。',[R('索引行',1,4,2),C('来源',['说明书','推广图'])],(v,k)=>{
    const rows=['OTC 标识','有效成分','适用与禁忌','贮藏'];
    const g=halves(sun,ice)+tap(1,1-k,barLabel(97,k?'推广图':'说明书')+
      notes(55,53,84,68,k?ochre:teal)+badge(97,90,k?'商品名':rows[v-1],deep,105))+
      r(4,j=>tap(0,j+1,tile(216,22+j*28,116,27,rows[j],j===v-1?gold:paper)))+vdrag(198,35+(v-1)*28,28);
    return [g,k?'仅有商品名和推广语，不能替代正式说明书或专业核对。':[
      '题中 OTC 只说明非处方药类别。','商品名不同不说明成分一定不同，应查看有效成分栏。','适用、禁忌与有效期均须核实，不能只看宣传语。','查找保存条件看贮藏栏。'][v-1],
      '课堂只核对资料来源与栏目。个人处方和实际用药问题交由医师或药师核对。'];
  });
  drawLab('biology.jishao-eight-upper-public-theme','海报标题和活动记录一致吗','点展览或新闻两个版面。拖动范围窗，比较一句倡议与有时间、年级限定的活动报道。',[C('用途',['态度标题','活动报道']),R('报道范围',1,3,1)],(v,k)=>{
    const g=halves(mint,sky)+b(34,27,127,85,paper,5,jade,1.5)+
      d(98,56,19,'none',coral,4)+l(85,69,111,42,coral,4)+txt(97,98,'共同向毒品说不',123,deep,14)+
      tap(0,1-v,badge(260,47,'班会记录',deep,123)+txt(262,82,['八年级','全校','全区'][k-1],134,deep,17)+
        txt(262,104,'举办禁毒班会',134,ink,13))+xdrag(206+(k-1)*54,125,54,'',1)+boxBand(22+166*v,21,150,113,true);
    return [g,v?(k===1?'记录证实八年级举行班会，这一标题保留了范围。':'原记录只有八年级的一次班会，不能扩大到其他范围。'):'“共同向毒品说不”能直接表达拒绝毒品的态度。',
      '倡议可明确表达立场。事实标题只写材料核实的对象和活动，不扩大报道范围。'];
  });
  const gridTag=(x,y,a,n=8,cols=8)=>r(n,i=>d(x+(i%cols)*12,y+Math.floor(i/cols)*11,4.5,i<a?jade:paper,i<a?deep:grey,.9));
  drawLab('biology.suke-r356-public-health-population','六十份占百分之七十五，分母是谁','拖动答卷数，点年级汇总栏。左侧 80 个圆点分别代表一份有效答卷，右图另看现有资料范围。',[R('选择该项',0,80,60,'份'),C('资料',['问卷','年级汇总'])],(v,k)=>{
    const g=b(17,17,163,122,ice)+gridTag(44,29,v,80,10)+xdrag(40+v*1.49,125,1.49)+
      tap(1,1-k,b(187,17,154,122,mint)+barLabel(264,k?'年级汇总':'有效答卷')+
        (k?r(3,j=>notes(204+j*44,55,33,44,j===1?blue:jade))+txt(265,126,'各班同口径',128):
          txt(264,74,v+' ÷ 80',116,ink,19)+badge(264,111,fmt(1.25*v)+'%',deep,103)));
    return [g,k?'反映全年级参与情况，需各班按同一口径汇总。左图仍是一份独立问卷。':'本次 80 份有效答卷中，选择者 '+v+' 份，所占比例 '+fmt(1.25*v)+'%。',
      '原记录 60 ÷ 80 = 75%。注明范围为 80 份有效答卷，不能改称全年级有 75% 的人选择。'];
  });
  drawLab('biology.jishao-eight-upper-sample-reach','问了两百人，为什么仍可能没有覆盖全校','拖动观察框在年级间移动，点合唱团档案。方格代表不同群体的示意位置，数字 200 是问卷发出数。',[R('查看年级',7,9,8,'年级'),C('发放范围',['某校八年级','仅合唱团'])],(v,k)=>{
    const g=halves(ice,mint)+r(3,j=>tap(0,j+7,b(25,29+j*34,141,31,v===j+7?sun:paper)+
      txt(43,49+j*34,j+7,27)+r(6,i=>d(61+16*i,44+j*34,6,k?(i===j?jade:smoke):j===1?jade:smoke))))+
      vdrag(175,44+34*(v-7),34)+tap(1,1-k,barLabel(262,k?'合唱团':'八年级')+
        notes(232,52,62,54)+badge(263,123,k?'发出 200 份':'本校受访者',deep,132));
    return [g,k?'发给合唱团的 200 份问卷仍集中在一个群体。图示位置不代表实际年级分布。':
      '直接调查的是该校八年级受访者。'+(v===8?'当前查看调查所在年级。':'当前年级没有列入这个调查。'),
      '要说明全校情况还需覆盖其他群体。问卷份数多不能代替调查范围合理。'];
  });
  drawLab('biology.suke-r356-simulation-versus-occurrence','图中的五个标记是五个真实病例吗','拖动记录窗，改变虚拟标记数。点展签对照“模型”和“班级”两种范围，右侧不会出现虚构的真实人数。',[R('模型标记',0,10,5,'个'),C('展签',['模型中','真实班级'])],(v,k)=>{
    const g=halves(sky,ice)+barLabel(97,'课堂模型')+r(10,j=>tap(0,j+1,at(41+28*(j%5),62+32*Math.floor(j/5),
      b(-9,-10,18,20,j<v?gold:paper,4,deep,1)+d(0,0,4,j<v?clay:smoke))))+
      xdrag(35+v*12,127,12)+tap(1,1-k,barLabel(264,k?'真实班级':'课堂记录')+notes(219,55,91,65)+badge(264,89,k?'没有这项数据':v+' 处标记',deep,135));
    return [g,k?'课堂标记不能改写成班级真实病例或个人健康情况。':'模拟图上共有 '+v+' 处标记。标题应保留“课堂模型中的现象记录”。',
      '原图的五处标记只表示模型信息。真实班级人数和疾病情况需要独立资料。'];
  });
  drawLab('biology.suke-r356-illness-categories','总类下的两支和还没归类的卡','点甲乙丙三张资料，再点“常见”与“传染性”字段。看哪张卡能根据原标签连到疾病分支。',[C('资料',['甲','乙','丙']),C('标签',['常见','传染性'],1)],(v,k)=>{
    const g=chartBG()+proofBox(81,36,0,['甲 · 常见','乙 · 常见','丙 · 常见'],v,109)+
      tap(1,1-k,badge(240,34,'疾病',deep,110)+wire([[179,75],[179,56],[291,56],[291,75]],deep,1.6)+l(240,45,240,55,deep,1.4)+
        tile(140,72,86,26,'传染病',!v&&k?gold:paper)+tile(236,72,97,26,'非传染病',paper)+
        txt(244,125,!v&&k?'甲 · 已注明':'未据此分类',165,deep,14));
    return [g,!k?'三张都写“常见”，这个标签不是传染性分类。':v?'本卡缺独立的传染性资料，应留作未定。':'只有甲另注“属于传染病”，可以归入对应分支。',
      '疾病是总类，传染病、非传染病是下属两支。不能把没有明确标注的资料放入另一支。'];
  });
  drawLab('biology.suke-r356-row-label-example','沿疾病分类表找到对应的举例行','上下拖动对照尺，点所在行突出每个例子。图中两类分别列了两个和三个例子，圆点不代表病例。',[R('所在行',1,2,1),C('查阅',['举例','是否列全'])],(v,k)=>{
    const g=chartBG()+r(2,j=>tap(0,j+1,b(31,28+57*j,295,46,j===v-1?sun:paper)+
      txt(76,56+57*j,charName(j)+'类',72)+r(2+j,i=>siteTag(144+54*i,50+57*j,i+1,j===v-1?jade:blue))+
      (k?txt(292,56+57*j,'…?',41,deep,17):'')))+vdrag(321,51+(v-1)*57,57);
    return [g,charName(v-1)+'类所在行列了 '+(1+v)+' 个例子。'+(k?'表头没有声称列全，不能据此统计实际种类总数。':'从类别沿横向同行找到例子，避免串行。'),
      '两行分别有 2、3 个例子，只说明这张表如何举例。不能推出该类实际只有这些例子。'];
  });
  drawLab('biology.suke-r356-two-ways-to-group','同一张脾的图为什么出现在两个目录','点两个目录查看归档依据，拖动索引卡覆盖两个归类位置。换到疾病资料，比较按病因与按拼音排列。',[R('索引位置',0,100,50,'%'),C('例子',['脾的插图','疾病资料'])],(v,k)=>{
    const x=85+v*1.9;
    const g=halves(mint,sky)+r(2,j=>tap(0,j*100,barLabel(97+166*j,(k?['病因分类','名称拼音']:['结构分类','教材章节'])[j])+
      badge(97+166*j,120,(k?['同一病因组','按首字母']:['器官组','免疫章节'])[j],j===+(v>=50)?jade:blue,132)))+
      xdrag(x,91,1.9,b(x-38,44,76,58,paper,6,deep,1.3)+(k?txt(x,68,'同一条目',71):at(x,63,
        p('M-18-5Q-9-19 12-10Q25 3 2 7Q-23 15-18-5',rasp,plum,1.4))));
    return [g,(v<50?'查看左册。':'查看右册。')+(k?'按病因归组和按名称拼音排序使用不同规则，条目位置可以不同。':'同一张脾的图按结构是器官，按教材章节归入免疫主题，标签可以并存。'),
      '先看目录各自采用的规则，再查条目位置，不能单凭目录不同断言资料冲突。'];
  });
  drawLab('biology.suke-r356-learning-goal-and-evidence','作品能证明完成了哪项任务','点三种学习目标。拖动档案条，从计划和提纲走到可检查的完成记录，比较证据的直接程度。',[C('目标',['说明来源','完成分工','模拟沟通']),R('档案进度',1,2,1)],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+j*166;
      return tap(1,j+1,boxBand(x-75,22,150,96,k===j+1)+notes(x-39,55,78,46,j?jade:blue)+
        barLabel(x,(j?['标出处并讲解','本人提交的成稿','演练观察记录']:['海报草稿','分工表','通话提纲'])[v],140,deep,38));})+
      xdrag(97+166*(k-1),128,166,'',1);
    return [g,k===1?['草稿可供修改，尚未见讲解记录。','分工表只列任务，还缺实际提交的作品。','提纲能说明准备了什么，不能证明演练表现。'][v]:
      ['注明数据来源并作讲解，直接支持目标。','按时提交的本人负责的成稿可以核对履行情况。','看演练记录是否清楚说明地点和情况。'][v],
      '根据目标找实际作品。未参加演练时，可以评价海报和提纲内容，沟通表现另需观察。'];
  });
  const basin=(x,y)=>at(x,y,
    b(0,0,181,119,lime)+stroked('M12 13Q83 38 51 67Q35 93 154 107',river,11)+
    stroked('M58 74Q81 49 102 52L127 54',river,5)+oval(136,55,35,24,water,river,2)+swell(114,58,3));
  const fieldNote=(x,y,a,b,c=deep)=>pointTag(x,y,a,ink,132)+badge(x,y+33,b,c,137);
  drawLab('biology.align-river-protection-dates-with-the-waterbody-named-in-each-row','把支流和湖区的资料放回各自地点','点甲支流、乙湖区的图钉。拖动年份，核对记录是否来自同一水域与同一时间。仅用虚构记录，不代表真实政策。',[R('年份',2021,2023,2023,'年'),C('图钉',['支流甲','湖区乙'],1)],(v,k)=>{
    const year=k?2023:2021;
    const g=basin(16,18)+r(2,j=>tap(1,j,pin(73+78*j,74+8*j,charName(j),j===k?coral:blue)))+
      xdrag(44+64*(v-2021),113,64)+b(201,18,140,119,ice)+fieldNote(271,41,k?'湖区乙':'支流甲','方案记录 '+year)+
      txt(270,115,year===v?'年份对应':'未列该年记录',132,deep,14);
    return [g,(k?'乙的方案记于 2023 年。':'甲的方案记于 2021 年。')+(v===year?'当前年份对应。':'不能用其他年份补写。')+'另表的物种观察只覆盖甲。',
      '湖区乙时间线写题表给出的 2023 年。支流观察不能直接填作乙的成效，需另核乙水域同口径的记录。'];
  });
  drawLab('biology.chinese-rare-species-and-field-record-scope','名录、园牌和野外记录能互换吗','点珍稀植物和动物图签，分开查资料明确给出的物种、地点与时间。示意图不提供实际分布坐标。',[C('档案',['银杉','江豚','珙桐','川金丝猴']),C('核对',['名称','出现记录'])],(v,k)=>{
    const g=halves(v===1?water:lime,ice)+tap(0,(v+1)%4,[fir(98,119,94),at(96,76,
      p('M-55-6Q-30-24-7-13Q28 4 43 1L58-10L56 1L64 9L43 6Q-5 31-49 10Q-61 5-55-6',grey,ink,1.2)+glint(-42,-6,3)),
      branch(94,115,1.2,true,true,paper),at(96,74,d(0,0,35,ochreLight)+oval(0,3,25,27,glass)+r(2,j=>glint(j?10:-10,0,4))+d(0,10,4,deep))][v])+
      tap(1,1-k,fieldNote(263,45,['银杉','长江江豚','珙桐','川金丝猴'][v],(k?['本卡无新地点','河段巡护记录','园圃 2018 引种','甲保护区山林']:['珍稀植物例','淡水哺乳动物','园方资料','名录与相册'])[v])+txt(263,122,k?'看地点与时间':'看名录名称',136,deep,13));
    return [g,['银杉是本题的珍稀野生植物例子。','长江江豚是淡水哺乳动物。野外记录要独立标地点与日期。','2018 年引种记录只说明园内有这份登记。','照片明确甲保护区一处山林，名录不能证明在乙山当年拍到。'][v],
      '名录、园中引种与野外观察各有证据范围。示意图只作索引，不能用于野外鉴定。'];
  });
  drawLab('biology.compare-species-checklist-editions-with-a-matched-counting-scope','旧名单一条拆成两条，野外多了一种吗','拖动名录版本，观察一个旧条目重新鉴定后怎样分列。点另页查给定 2024 版本的两类计数。',[R('模拟版本',1,2,2),C('资料',['改版示意','2024 名录'])],(v,k)=>{
    const g=k?bars([1505,694],['鸟类','哺乳动物'],{max:1600,hi:193,paint:j=>shades[j]}).g+
      bird(258,48,1.26)+rabbit(263,110,.99):
      chartBG()+r(49,j=>d(40+11*(j%7),35+11*Math.floor(j/7),3.6,teal))+siteTag(156,66,50)+
      (v===2?r(2,j=>arrow([169,66],[219,45+43*j])+badge(272,45+43*j,'重列 '+charName(j),deep,102)):
        badge(258,66,'旧末条',blue,114))+xdrag(71+(v-1)*170,123,170);
    return [g,k?'所给 2024 版鸟类 1,505 种，哺乳动物 694 种，前者更多。只比较这版名录。':'模拟名录现在有 '+(49+v)+' 条。野外表没增日期，不能把分类订正写成新观察。',
      '模拟旧表 50 条，拆分后 51 条。名录增加 1 条，不能推出野外增加了一种。'];
  });
  drawLab('biology.distinguish-where-protection-occurs-from-where-a-wild-population-still-needs-evidence','八株植物的记录属于哪里','拖动档案卡在保育园与林地之间移动。点现状与较早资料，核查同一条数字能否沿用。',[R('查阅位置',0,100,25,'%'),C('时间',['当前','旧档'])],(v,k)=>{
    const x=70+v*2.16;
    const g=halves(lime,sky)+tap(1,1-k,barLabel(96,'保育园')+barLabel(264,'原生地林区')+
      r(8,j=>smallStem(45+35*(j%4),73+35*Math.floor(j/4),.44))+
      r(5,j=>fir(205+28*j,107,54+13*(j%2)))+
      (k?badge(261,69,'旧档 · 另有日期',deep,131):''))+
      xdrag(x-25,125,2.16,b(x-45,113,90,24,paper,5,deep)+txt(x+13,129,'8 株',52,deep,13));
    return [g,(v<=50?'八株是本题给定的园内现存数。':'移到林区后仍不能把园内数字改成野外数。')+(k?'老林旧记录要注明原时间范围。':'原生地现状仍待同地资料。'),
      '植物园迁地记录、保护中心新增幼崽等只说明本机构情况。核对野外趋势要有原分布区历年可比调查。'];
  });
  drawLab('biology.first-record-date','首次记录、植株数和地区数','点两张资料分别放大。拖动后期地图里的模拟登记区，比较计数单位。示例区块不是实际分布地点。',[R('后期地区示意',11,19,13,'个'),C('阅读',['发现记录','地区范围'])],(v,k)=>{
    const g=halves(lime,mint)+tap(1,0,barLabel(97,'早期 · 若干株')+r(3,j=>branch(53+44*j,119,.68+.13*j,true,true,gold)))+
      tap(1,1,barLabel(263,'后期 · 示意 '+v+' 区')+r(20,j=>b(202+j%5*25,49+17*Math.floor(j/5),23,15,j<v?teal:paper,3)))+
      boxBand(22+166*k,20,150,113,true)+xdrag(206+14*(v-11),127,14);
    return [g,k?'后期资料说十余个县市区，统计地区数量，不能与植株数相减。':'早期“几株”按植株计数。最早书面记录只能说明现有资料最早记于该年。',
      '首次记录日期和后续覆盖范围分开。另题的 2010 年是已知最早记载，不等于实际首次出现。'];
  });
  drawLab('biology.forest-work-shift','同一片林地的两类工作日志','拖动木材和幼树之间的查看框，点地图页对照同面积的两块林地。面积相同时能否填入相同成活率？',[R('工作窗口',0,100,62,'%'),C('资料',['工作日志','等面积图'])],(v,k)=>{
    const g=halves(lime,mint)+r(2,j=>{const x=97+166*j;
      return tap(1,1-k,barLabel(x,k?charName(j)+' · 林地图':j?'幼树成活':'木材产出')+
        (k?patch(x-55,49,110,58,grass)+r(3,i=>tree(x-33+i*33,97,.86)):
          j?r(4,i=>fir(x-49+32*i,109,44+(i%2)*17)):r(3,i=>timber(x+(i-1)*32,93-i%2*23,.94))));})+
      boxBand(26+v*1.65,20,142,93,true)+xdrag(96+1.65*v,126,1.65);
    return [g,k?'地图中两片林地面积相同。幼树是否成活要另查调查记录。':v<50?'木材产量对应资源利用。':'记录幼树成活，更关注森林更新。',
      '从产出日志转向幼树成活记录，工作重点转向森林更新。不能用森林面积直接代替成活率。'];
  });
  drawLab('biology.place-an-ecosystem-photo-under-a-type-and-the-larger-system','从这一片林子逐层展开','拖动目录范围，点两处林地记录。把甲、乙放进同类，同时保留它们的地点编号。',[R('范围层次',1,3,1),C('林地',['甲','乙'])],(v,k)=>{
    const g=b(17,17,159,122,sky)+tap(1,1-k,[hill()+pin(k?137:67,80,charName(k)),
      hill()+b(29,99,138,21,sand)+barLabel(98,'陆地范围'),
      world(95,77,3.31)][v-1])+
      b(183,17,160,122,mint)+teacherBoard(263,v,[charName(k)+'地森林','陆地生态系统','生物圈']);
    return [g,['从一处具体森林记录出发，甲乙可分列。','这片森林属于陆地生态系统。','生物圈是本图中的更大范围。'][v-1],
      '具体森林、陆地生态系统、生物圈由小到大。两处同为森林没有必要合成同一条地点记录。'];
  });
  const oldBook=(x,y,h=1)=>at(x,y,b(-27,-18,54,36,clay)+r(2,j=>at(j?13:-13,-3,b(-12,-18,24,36,chalk,2,clay,1)+
    r(5,i=>l(-8,-10+i*5,8,-10+i*5,deep,1.1)))),h);
  const swatch=(x,y,h=1)=>at(x,y,b(-27,-19,54,38,warm)+r(6,j=>l(-24,-15+6*j,24,-15+6*j,orange,3)+
    r(7,m=>l(-24+8*m,-18+6*j,-24+8*m,-14+6*j,(j+m)%2?teal:gold,3.1))),h);
  const ribbon=(v,frames,list,index=0,span=232)=>{
    const left=180-span/2,u=span/(frames.length-1);
    return chartBG()+r(frames.length-1,j=>arrow([left+span*(j/(frames.length-1))+32,63],[left+u*(j+1)-32,63]))+
      frames.map((a,j)=>{const x=left+j*u;
        return tap(index,j+1,d(x,60,31,v===j+1?sun:paper,j+1===v?ochre:smoke,1.4)+at(x,60,a)+
          txt(x,111,list[j],Math.min(u-5,105),deep,13));}).join('')+xdrag(left+(v-1)*u,128,u,'',index);
  };
  const glassView=(x=0,y=0)=>at(x,y,d(-4,-4,16,snow,deep,3)+l(8,8,20,20,clay,6)+d(-9,-10,4,paper));
  drawLab('biology.discovery-timeline','观察、研究和应用不是同一天','拖动年表，点图给观察和应用分开作注。下面两条史料采用不同例子，图格按先后排列，不是等长年代。',[R('年表项目',1,3,1),C('例子',['小室观察','后续应用'])],(v,k)=>{
    const g=ribbon(v,k?[glassView(),oldBook(0,0,.68),notes(-15,-18,30,36)]:
      [r(6,j=>cell((j%3-1)*14,Math.floor(j/3)*13-7,.37,true)),leafEdge(0,12,.73),oldBook(0,0,.72)],
      k?['记录现象','继续研究','实际应用']:['软木小室','多类材料','归纳概括']);
    return [g,(k?['初次观察是最早的现象记录。','发现与应用之间还需要研究过程。','应用发生在多年以后，另注来源。']:['胡克观察软木中的小室，是早期观察和命名线索。','不同研究者又观察了多类材料。','动植物都有细胞结构，是跨多类材料的概括。'])[v-1],
      '观察、概括和后续应用要分别标注。只知道获奖年份，还不能计算距首次观察的年数。技术效果另需同条件对照。'];
  });
  drawLab('biology.pep7u-image-history-timeline','旧笔记旁的新照片','把时间窗从十九世纪末移到二十世纪三十年代。点图注查看资料性质，避免把后来取得的照片写成早期观察的现场照片。',[R('历史顺序',1,2,1),C('注释',['年代','资料类型'])],(v,k)=>{
    const g=ribbon(v,[oldBook(0,0,.82),b(-22,-17,44,34,deep)+d(0,0,13,paper)+cell(0,0,.53)],k?['早期疑问','后来图像']:['十九世纪末','二十世纪三十年代'],0,180);
    return [g,v===1?'早期笔记记有疑问。不能把后期图像作为当时已经拥有的资料。':'后期图像可以帮助理解早期对象，标注自身年代和来源。相机图标不复原史料内容。',
      '按题给年表，疑问早于后来的图像。把两者放在一起展示时仍需保留各自时间。'];
  });
  drawLab('biology.suke-r356-history-of-ideas','四十年后的解释应该贴在哪一侧','将解释卡拖回它的年代。点传记或校史资料，检查当时的成果和后来提出的解释是否混在一起。',[R('解释卡位置',0,100,37,'%'),C('例子',['校史两卡','传记资料'])],(v,k)=>{
    const x=89+v*1.82;
    const g=chartBG()+r(2,j=>tap(0,100*j,oldBook(89+j*182,60,.84)+barLabel(89+182*j,k?j?'后续资料':'早期成果':j?'40 年后':'发现时')))+
      arrow([132,58],[227,58])+xdrag(x,118,1.82,badge(x,91,'后来的解释',deep,118));
    return [g,(k?'传记写詹纳已有成果时仍未弄清原理。':'校史例中解释晚了四十年。')+(v>75?'应把解释和后来的资料一起列出。':'把解释放在原发现当年，会混淆史料年代。'),
      '早期成果和后来获得的解释分列。要判断原作者是否给出原因，先回查原文，不能将后来的解释补入原话。'];
  });
  drawLab('biology.field-source-check','三本书共用一个原出处','点书本追索转引线。拖动比对尺转到两份叶形图，核查同名资料是否指向同一对象和地点。',[C('资料',['转引','叶形']),R('追查进度',0,100,65,'%')],(v,k)=>{
    const g=v?halves(mint,sky)+leafEdge(96,103,1.57)+leafEdge(263,103,1.57,1,.57)+
      xdrag(49+2.5*k,123,2.5,'',1):chartBG()+r(3,j=>tap(1,30+30*j,oldBook(70+j*110,51,.9)+
        arrow([70+110*j,74],mix([70+110*j,76],[180,97],k/100))))+badge(180,114,'同一原文',deep,128)+xdrag(40+2.67*k,29,2.67,'',1);
    return [g,v?'同名图记中的叶形不同。先对照记录对象与采录地点，不能只凭同名合并。':'三个书目都转引同一段旧文。回到原出处，只能计一条独立的原始文字资料。',
      '转述次数不等于独立来源数。文献与观察记录相互核对时，保留对象和地点。'];
  });
  drawLab('biology.jishao-r357-site-and-find','从泥河湾遗址群放大到马圈沟','点左图的地点，再拖动右侧地层指针。图示只区分地点和地层，抽象位置不代表真实地理坐标或年代。',[R('剖面层次',1,4,2),C('资料',['遗址群','马圈沟'],1)],(v,k)=>{
    const g=shortMap(17,17,156,122)+tap(1,1-k,barLabel(95,k?'马圈沟':'泥河湾遗址群')+
      r(3,j=>pin(50+46*j,80+13*(j%2),j===1?'马':'·',j===1&&k?coral:jade)))+
      strata(183,23,153,109)+traceFossil(246,37+27*(v-1),.68)+vdrag(316,37+27*(v-1),27);
    return [g,(k?'马圈沟是题中发现的具体地点。':'泥河湾遗址群是多个遗址的集合。')+'剖面示意第 '+v+' 层，判断某一遗存的年代要核对自己的地层与测年资料。',
      '遗址群里多处超过百万年，不能推出每件遗存都超过百万年。报告要区分遗址群、具体地点和单件遗存。'];
  });
  drawLab('biology.jishao-r357-slow-change','“逐渐”跨越多少代','沿年代带拖动对照窗，点长期记录与单张照片。示意只标出取样时点，不按图标比例推算年代。',[R('跨代记录',1,5,3),C('资料',['多时点','单时点'])],(v,k)=>{
    const g=chartBG()+l(47,89,318,89,deep,2)+r(5,j=>tap(0,j+1,
      (k&&j!==v-1?d(60+59*j,56,4,smoke):bone(60+j*59,56,.62))+
      siteTag(60+59*j,89,j+1,v===j+1?ochre:blue)))+xdrag(60+59*(v-1),121,59);
    return [g,k?'一张骨骼图只保留一个时点，不能说明长期演化。':'查看第 '+v+' 个时点。要比较不同年代的对应骨骼，图标本身不代表已测出的形态变化。',
      '演化语境中的“逐渐”指许多代的长期变化。不要把它改成某个个体短时间内突然改变。'];
  });
  drawLab('biology.suke-r354-one-specimen-several-comparisons','同一标本的两个局部像谁','点甲乙两个位置，右图放大选中的结构。切换古植物和动物的抽象图例，不将示意图当作具体化石复原。',[C('对照部位',['甲','乙']),C('图版',['动物示意','古植物示意'])],(v,k)=>{
    const loci=[[68,74],[134,92]],g=strata(17,17,164,122)+
      (k?leafEdge(68,105,1.27,1)+seed(134,91,1.57):plumage(62,90,1.14,paper,24)+bone(133,91,.65))+
      r(2,j=>target(0,v,j,loci[j],19))+tap(1,1-k,focus(262,69,43)+
        (k?v?seed(261,70,2.58):leafEdge(263,97,1.43,1):v?bone(263,68,.83):plumage(263,84,1.1,glass,22))+
        badge(262,126,charName(v)+'部位 · 对照'+charName(v)+'类',deep,145));
    return [g,'选中'+charName(v)+'部位。把形态相似的结构、资料位置和相似类群逐项对应。不同部位可分别与不同类群比较。',
      '要补两种可核对的对应结构及其位置，不能只说“整个标本像甲又像乙”。相似线索不等于已确定归类。'];
  });
  drawLab('biology.link-each-deep-sea-depth-number-to-its-event-and-year','潜水器到达深度和拍到动物的深度','上下拖动深度指针，点“动物影像”和“设备”核对两个事件。只读题中虚构简报，两个深度不套入真实年份。',[R('深度标记',500,1000,700,'米',50),C('事件',['动物影像','设备抵达'])],(v,k)=>{
    const y=31+(v-500)*.18,atDepth=k?900:700;
    const g=b(18,17,207,122,deep)+r(6,j=>tap(0,500+100*j,
      l(69,31+j*18,204,31+j*18,'#ffffff45',1)+txt(45,35+j*18,500+100*j,49,paper,12)))+
      tap(1,0,fish(116,67,.68))+tap(1,1,oval(157,103,27,11,gold,ink,1.3)+d(171,103,6,glass,ink,1)+b(145,89,17,8,paper))+
      l(66,y,211,y,gold,2,'5 4')+vdrag(213,y,.18)+b(232,17,109,122,ice)+
      tap(0,atDepth,barLabel(286,k?'设备抵达':'动物影像',95)+badge(286,72,atDepth+' m',deep,98)+txt(286,119,v===atDepth?'指针对齐':'点按对齐',96,ink,13));
    return [g,'当前 '+v+' 米。'+(k?'设备到达 900 米，不能直接作为动物深度。':'动物影像记录在 700 米，仍要保留另一条设备记录。'),
      '虚构题动物填 700 米、设备填 900 米。教材的 2017 年动物观察和 2020 年下潜记录也要分别注明年份与对应字段。'];
  });
  drawLab('biology.match-an-environmental-measure-to-what-its-indicator-can-test','十处节水设施能说明实际用水量吗','点图切换分类与节水两个目标。拖动核查条，比较只记录设施和另有相应指标时能写什么。',[C('目标',['垃圾分类','节约用水'],1),R('资料层次',1,2,1)],(v,k)=>{
    const g=halves(sky,mint)+tap(0,1-v,barLabel(97,v?'10 处新设施':'分类设施')+
      (v?r(10,j=>drop([40+28*(j%5),58+30*Math.floor(j/5)],blue,.96)):
        r(3,j=>b(34+43*j,62,37,39,[teal,blue,clay][j])+l(32+43*j,57,71+43*j,57,deep,4))))+
      tap(1,3-k,fieldNote(263,43,k===1?'仅设施数量':'应查同口径',k===1?'效果待核':v?'校园总用水量':'分类正确记录'))+
      l(96,122,267,122,smoke,3)+xdrag(96+(k-1)*171,122,171,'',1);
    return [g,k===1?'有了设施只能确认措施已记录，不能直接算出成效。':v?'用可比时期、近似人数和相同统计范围下的总用水量核查。':'根据同一标准检查分类正确的记录，保留统计对象与总数。',
      '目标对应各自指标。十处节水设施是建设数量，不是用水量的变化。'];
  });
  drawLab('biology.north-r354-what-follows-from-a-mismatch','最后一格会改变“全部”这个结论吗','点三种情境，拖动记录窗。注意明确反例和资料缺失的差别。月份档案每格代表四个月，六月份留空。',[C('情境',['都开花','都在东','每月都有']),R('证据组',1,3,2)],(v,k)=>{
    const g=board()+r(3,j=>{const x=73+107*j,show=j<k;
      return tap(1,j+1,b(x-48,24,96,107,show?paper:ice)+
        (show?[j===2?smallStem(x,107,.93)+d(x,45,5,pink,rasp,1):branch(x,111,.97,true,true),
          bird(x,68,1.42)+txt(x,116,j===2?'湖西':'湖东',72),
          r(4,m=>tile(x-39+39*(m%2),44+34*Math.floor(m/2),38,30,m+4*j===5?'?':(m+4*j+1)+'月',m+4*j===5?sun:mint))][v]:
          txt(x,83,'未展开',76,ink,13)));});
    return [g,v===2?(k<2?'后面仍有月份待看。':'6 月缺测，既不能保证每个月都有，也不能断言那个月没有。'):k<3?'现有观察还没有覆盖所有对象，继续展开下一份。':v?'一份写湖西，足以反驳“全在湖东”。':'丙这周仅有花苞，不能说三棵都开花。',
      '相反记录可否定全称预期，缺测则暂不能判断。例如预期甲先落叶，当年却是乙先落叶，这一年不支持该预期。'];
  });
  drawLab('biology.pep7u-mobile-counterexample','会移动的玩具和不走动的树','沿路线拖动小车，点右侧植物时间序列，观察哪些记录比移动更能说明生命活动。',[R('玩具位置',0,100,45,'%'),C('植物时点',['新叶','开花','结果'])],(v,k)=>{
    const x=46+v*1.04;
    const g=halves(ice,lime)+l(29,98,161,98,deep,3)+barLabel(97,'沿线玩具车')+
      drag(0,b(x-20,72,40,16,orange)+b(x-9,58,24,18,blue)+r(2,j=>d(x-13+26*j,90,7,deep)),1.04)+xdrag(x,119,1.04)+
      tap(1,(k+1)%3,barLabel(263,['新叶','开花','含籽果实'][k])+branch(261,125,.98,k===1,true)+(k===2?fruitHalf(283,77,.65):''));
    return [g,'玩具车能换位置，仍不是生物。植物扎根原处却能'+['长出新叶','开花','产生含种子的果实'][k]+'。',
      '只看能不能自行换地方会把小车算进去、把扎根的桃树排除。应结合生长、繁殖等多种生命活动。'];
  });
  drawLab('biology.pep8l-conservation-promise','沿步道看鸟，怎样核查约定','把观察者拖到已有步道的三个观察点，点日志查看单次和全月的记录范围。示意图只用于阅读约定和记录。',[R('步道进度',0,100,42,'%'),C('日志',['一次','各次'])],(v,k)=>{
    const pts=[[36,111],[81,96],[150,116],[193,83]],dist=[0,28,68,100],P=traverse(pts,dist,v);
    const g=schoolYard()+tree(135,78,1.41)+bird(144,53)+wire(pts,sand,14)+wire(pts,paper,2,'5 4')+
      tap(1,1-k,b(216,23,122,105,paper)+badge(276,43,k?'本月多次':'一次活动',deep,108)+
        r(4,i=>tile(229,60+15*i,98,15,i===0||k?'有日志':'未列',i===0||k?mint:ice,ink,11)))+
      waypoints(pts,dist,person(...P,jade,1.1)+gripAt(P));
    return [g,k?'逐次核对行为记录中的约定项目，不能只看有无表格。':'一次活动记录不能代表整月。图中人物沿步道前进，没有接近鸟。','把观察约定写成可见行为，例如沿现有步道、不追逐野鸟。核查全月要看各次记录。'];
  });
  drawLab('biology.pep8l-inquiry-retrospective','“鸟多吗”还差几个问题条件','拖动问题卡逐步加入时间、地点和统计对象。点池边或林缘，确认比较的是鸟的种数，不是画面中的个体数。',[R('补充条件',0,3,2,'项'),C('地点',['池边','林缘'])],(v,k)=>{
    const g=schoolYard()+tap(1,0,pond(89,88,.62)+bird(81,67,1.13))+
      tap(1,1,tree(238,105,1.65)+tree(291,112,1.44)+bird(257,64,1,warm))+
      badge(k?278:85,32,k?'林缘':'池边',deep,101)+barLabel(181,['鸟多吗','同一周内','同一周 · 池边和林缘','同周两地各记录几种鸟'][v],205,deep,115)+xdrag(49+v*88,133,88);
    return [g,['原问题没有说明怎样比较。','加入同一周，明确观察时段。','补上两地，统计对象仍待明确。','改为同一周内池边和林缘各记录到几种鸟，可以比较两地记录。'][v],
      '保留修改前后的两版问题卡，展示如何明确时间、地点和统计对象。图中的鸟仅指示观察位置。'];
  });
  drawLab('biology.protected-species-observation-and-reporting','观察照片、名录和公开地图各能说明什么','点三层资料。拖动视窗，把展示区域扩大为概略位置。图内不含真实敏感点位，也不替代现行名录查询。',[R('区域概括程度',1,5,3,'级'),C('资料',['原观察','正式名录','转发截图'])],(v,k)=>{
    const g=shortMap(17,18,165,120)+d(98,76,10+v*8,'#f6cf6b4d',ochre,2)+bird(96,77,1.12)+
      xdrag(45+(v-1)*26,127,26)+b(186,18,155,120,ice)+proofBox(263,23,1,['时间与观察','版本与范围','出处未知'],k,136)+
      txt(263,127,['保留原始记录','按适用辖区核对','不足以核实'][k],139,deep,13);
    return [g,['照片可保留时间与概略地点，但不能代替名录。','按题给查询说明匹配主管部门的版本、日期及管辖范围。','转发图缺正式出处，不能直接作为名录依据。'][k]+'展示用许可资料，不公开敏感点位。',
      '福建地方资料查题给的省级重点保护野生动物名录入口。观察、名录核查与建议分列，不能从土坑照片直接断定原因。'];
  });
  drawLab('biology.record-batch-key','配对照片时能省去一栏吗','点右页的三条记录试配。把照片上某一项遮起来，找出所有与已知信息相符的行。',[C('照片信息',['全保留','遮编号','遮日期']),C('查看记录',['乙组三日','乙组四日','甲组三日'])],(k,v)=>{
    const hit=[true,k===2,k===1],names=['乙组 · 5 月 3 日','乙组 · 5 月 4 日','甲组 · 5 月 3 日'];
    const g=halves(sun,ice)+b(32,25,130,103,paper,5)+b(37,30,120,64,sky,3)+
      oval(96,73,49,16,paper,sea,2)+r(3,j=>oval(71+22*j,62+4*(j!==1),15,12,warm,clay,1.3)+r(3,m=>l(63+22*j+6*m,58+4*(j!==1),68+22*j+6*m,62+4*(j!==1),clay,1.3)))+
      txt(97,115,(k===1?'？组':'乙组')+' · '+(k===2?'？日':'5 月 3 日'),115,ink,14)+
      r(3,j=>tap(1,j,tile(196,24+37*j,133,33,names[j],j===v?gold:paper,hit[j]?deep:muted,13)+
      (hit[j]?d(201,40+37*j,4,jade):'')))+wire([[160,85],[176,85],[191,40+37*v]],hit[v]?jade:coral,2.6);
    return [g,names[v]+(hit[v]?' 符合已知信息。':' 有一项不符。')+'绿点标记候选，现有 '+hit.filter(Boolean).length+' 行。'+['现在只有一行能匹配。','只看三日还分不清甲乙组。','只看乙组还分不清三日和四日。'][k],'照片为乙组五月三日，与乙组三日这一行相配。同日有多个编号时还要查照片所属编号。'];
  });
  drawLab('biology.school-eco-plan','每百份餐用了多少件','示例基线为 100 份餐用 30 件。拖动本周用量，换就餐份数，检查每百份用量有没有下降。',[R('本周用量',0,60,36,'件'),C('本周份数',['100 份','200 份'],1)],(v,k)=>{
    const a=v/(k+1);
    const g=chartBG()+l(32,80,152,80,ochre,1.4,'4 3')+txt(86,29,'每百份餐用量',115,deep,13)+r(2,j=>{
      const x=58+62*j,n=j?a:30;
      return b(x-20,110-n,40,n,j?jade:blue,3)+b(x-19,95-n,38,14,paper,4)+txt(x,107-n,n,36,deep,13)+txt(x,130,j?'本周':'原来',54,ink,13);
    })+l(32,110,152,110)+
      tap(1,1-k,b(170,26,154,84,mint,8)+barLabel(247,(k+1)*100+' 份餐',114,deep,42)+
      r(2,j=>shade(j>k?.18:1,r(5,i=>b(185+i*26,61+j*20,20,15,paper,3,jade,1)+d(192+i*26,68+j*20,4,warm)+d(200+i*26,68+j*20,3,lime)))))+
      txt(246,128,'每格 20 份 · 点图切换',152,ink,12);
    return [g,'本周 '+v+' ÷ '+(k+1)*100+' × 100 = '+a+' 件/百份，比原来'+(a===30?'没有变化。':(a<30?'少 ':'多 ')+Math.abs(30-a)+' 件。')+'份数不同，不能只比件数。','先记录原来每百份餐的使用件数，再写下降目标。每日值日生登记件数和餐数，周五组长核对交接，同口径复查。'];
  });
  const cocoon=()=>oval(0,1,15,21,chalk,ochre,1.4)+r(7,j=>at(0,0,oval(0,0,9,20,'none','#dbb35b',.9),1,-30+10*j));
  drawLab('biology.silk-origin-product','在制品中追溯蚕丝','点实物图或往左拖，沿着制品、蚕丝和家蚕的联系往回追。试换另一种制品。',[R('联系图',1,4,4),C('制品',['丝绸衣物','蚕丝被'])],(v,k)=>{
    const product=k?b(-23,-17,46,34,pink,7,rasp,1.5)+r(3,j=>l(-12+j*12,-14,-12+j*12,15,rasp,1.5)):p('M-20-12L-6-20Q0-12 6-20L20-12L23-1L14 3L12-2L13 18H-13L-12-2L-14 3L-23-1Z',pink,rasp,1.5);
    const g=ribbon(v,[caterpillar(0,0,.72),cocoon(),swatch(0,0,.72),product],['家蚕','蚕茧','蚕丝材料',k?'蚕丝被':'丝绸衣物'],0,246);
    return [g,['家蚕提供了制品中蚕丝的生物来源。','茧由家蚕吐出的丝构成。','这一格是材料，图中用交织的丝线示意。',k?'这里追的是被中蚕丝的来源，不把所有被子都归为蚕丝被。':'这里追的是丝绸衣物中蚕丝的来源，不把所有衣服都归为丝绸制品。'][v-1],'“家蚕产生的丝”应记在原料来源栏。衣物和蚕茧同展，是为了说明生物材料与日常制品的联系。'];
  });
  drawLab('biology.silk-source-column','让展品和书页可以回查','点来源图切换展签与两本书。逐步补全摘录，观察能不能回到原材料核对。',[R('记录完整度',1,3,2),C('来源',['展签','两本书'])],(v,k)=>{
    const names=k?['分别记书名','各自的页码','两个年代分列']:['馆名','展品编号','展签要点'];
    const g=halves(sun,ice)+tap(1,1-k,(k?oldBook(72,68,.87)+oldBook(123,77,.87):b(45,34,104,66,night,2)+swatch(96,66,1.4))+
      badge(97,118,k?'书甲与书乙':'馆藏丝织品'))+
      r(3,j=>tap(0,j+1,tile(195,28+35*j,136,30,names[j],v>j?mint:paper,v>j?jade:muted,13)+siteTag(205,43+j*35,j+1,v>j?jade:smoke)));
    return [g,(k?['只有书名，难以找到原句。','按书名和页码找到两段记载，还要分别记下年代。','两书所列年代若有差异，保留各自出处，再查原始资料。']:['只有馆名，很难辨明是哪个展品。','能定位展品了，摘记里还没有展签说了什么。','馆名、展品编号与要点都在，可以按出处复查。'])[v-1],'展签要能按馆名和展品编号复查。书籍记载不一致时分列书名、页码与说法，继续找原始依据。'];
  });
  drawLab('biology.suke-r354-atmosphere-then-and-now','把两侧资料对到同一行','点图选择古代资料和现代资料，试着使左右两侧能比较。气体图只表示有无明显的游离氧，色块不表示比例。',[C('古代项目',['早期大气','古代海面']),C('现代项目',['氧气情况','海面温度','海水深度'])],(k,v)=>{
    const same=k===v,items=['氧气情况','海面温度','海水深度'];
    const g=halves(sky,mint)+tap(0,1-k,barLabel(97,k?'古代海面':'早期大气')+
      (k?b(35,70,123,31,river)+l(63,58,63,85,coral,5)+d(63,85,7,rasp):world(96,73,1.85))+
      txt(97,124,k?'海面平均温度':'几乎没有游离氧',142,deep,14))+
      proofBox(263,43,1,items,v,132)+txt(263,34,'现代资料',125,deep,13)+badge(180,82,same?'同项':'异项',same?jade:rasp,39);
    return [g,same?(k?'两边都选了海面平均温度，可以再核对范围与单位。题中没有提供升降数值。':'原题描述早期大气中几乎没有游离氧，现代大气中有相当比例的氧气。'):'项目不一致。要比较'+(k?'海面温度，右侧也要读温度，不能拿深度代替。':'大气中的氧气情况，右侧也要读同一成分。'),'不同阶段的大气可按氧气情况对照。左侧是古代海面平均温度时，右侧应使用相应的现代海面平均温度。'];
  });
  drawLab('biology.suke-r354-subject-and-claim-in-a-report','把性状连回对应的实物','点图看展签，再点右页的一条描述。看连线能不能保留资料里对象与表现的关系。',[C('对象',['某品种棉花','甲梨','乙瓜']),C('性状',['纤维较长','果皮颜色','果实大小'])],(v,k)=>{
    const names=['某品种棉花','甲梨','乙瓜'],labels=['纤维较长','果皮颜色','果实大小'];
    const g=halves(sun,mint)+tap(0,(v+1)%3,barLabel(97,names[v])+
      [l(94,89,94,105,jade,3)+r(4,j=>ball(90+12*cos(j*90),72+11*sin(j*90),15,paper))+r(6,j=>stroked('M101 '+(68+j*3)+'q18-8 37-4',ochre,1)),
      p('M89 52Q79 69 71 78Q63 102 96 102Q130 102 117 76Q108 69 104 52Z',gold,clay,1.4)+l(97,54,103,44,clay,3)+leafBlade(101,50,.5,74),
      oval(95,75,37,24,lime,jade,2)+r(4,j=>stroked('M96 52Q'+(51+j*29)+' 75 96 98',jade,1.7))+l(51,102,139,102,ochre,2)][v]+
      txt(97,125,'看'+['纤维','果皮','果实'][v],119,deep,14))+
      wire([[149,74],[175,74],[192,47+k*28]],k===v?jade:coral,2.6)+proofBox(262,34,1,labels,k,142);
    return [g,names[v]+'对应“'+labels[v]+'”。'+(v===k?'这条连线保留了原材料中的对应。':'当前选的是“'+labels[k]+'”，来自另一则资料。'),'某品种棉花是研究对象，纤维较长是所述表现。另两则资料分别记录甲梨的果皮颜色、乙瓜的果实大小，不能互换。'];
  });
  return labs;
})();
