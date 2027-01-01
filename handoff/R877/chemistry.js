// Change only the parameters specified by an activity.
// Local diagrams separate observations and model outputs.
const chemistry877Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('chemistry877');
  const add=(id,title,question,controls,view,check='查看原题推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'chemistry-877-'+id.slice(10),question,controls,check,(values,show)=>{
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
  const seg=(A,B,c=ink,sw=2.3,dash='')=>l(...A,...B,c,sw,dash);
  const polygon=(pts,col='#91d5bf55',stroke=ink,w=2)=>p('M'+pts.join('L')+'Z',col,stroke,w);
  const sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';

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
      const box=root.querySelector('.chemistry877'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
      const toolbar=document.createElement('div'),status=document.createElement('span'),stepper=tools.querySelector('.project-row');
      const slider=stepper.querySelector('input'),choices=stepper.querySelectorAll('.project-choices button');
      toolbar.className='k-actions';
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
  const bus=(x,y,c=teal,facing=1,scale=1)=>{
    const car=b(-21,-20,42,20,c,4,ink,1)+b(-18,-17,21,8,sky,1)+b(7,-17,10,9,sky,1)+
      b(17,-7,4,4,gold,1)+r(2,i=>d(-13+26*i,1,4,ink)+d(-13+26*i,1,1.8,smoke));
    return at(x,y,'<g transform="scale('+facing+' 1)">'+car+'</g>',scale);
  };

  // All unscaled plans are schematics. For diagrams with data, preserve the
  // original denominators, units and measurement limits at each cursor stop.
  const water='#89c8df',river='#277bac',rock='#b9a187',sand='#f4dcab',ochreLight='#e9bd83',leaf='#62a772',deep='#215678';
  const swell=(x,y,n,c=paper)=>r(n,i=>p('M'+(x+15*i)+' '+y+'q3.75-4 7.5 0t7.5 0','none',c,1.35));
  const drop=(P,c=blue,s=1)=>at(...P,p('M0-12Q-13 4 0 8Q13 4 0-12Z',c)+d(-2,1,1.5,paper),s);
  const pointTag=(x,y,s,c=ink,w=53)=>b(x-w/2,y-10,w,20,paper,5)+txt(x,y+4,s,w-4,c,13);

  // A hotspot changes what can be read, never the stored exercise or its answer.
  const plum='#74417d',pink='#ffc3c3',rasp='#a24161',blush='#fbebed',plumice='#efe1f5',clay='#915d38',
    oak='#785536',lime='#cfe39f',saffron='#f6aa49',glass='#bce1e5',sea='#288d96',snow='#edf9fe';
  const oval=(x,y,rx,ry,fill,stroke='none',sw=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  const shade=(opacity,art)=>'<g opacity="'+opacity+'">'+art+'</g>';
  const stroked=(path,color=ink,w=1.6,fill='none')=>p(path,fill,color,w);
  const target=(i,v,choice,P,size=13)=>tap(i,choice,d(...P,size,'none',v===choice?gold:paper,v===choice?3:1.6)+
    d(...P,size+1,'transparent',v===choice?ochre:jade,.8)+d(...P,Math.max(size,17),'transparent'));
  const focus=(x,y,h=35)=>d(x,y,h+2,paper,ink,1.5)+d(x,y,h,snow,smoke,1.8);
  const leafBlade=(x,y,s=1,a=0,c=leaf)=>at(x,y,p('M0 0Q-20-20 0-34Q20-20 0 0Z',c,jade,1.2)+
    stroked('M0 0V-27M0-9L-6-16M0-17L6-23',jade,1),s,a);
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
  const specks=(n,x,y,w,h,c='#ffffffa8')=>r(n,j=>d(x+(j*17.8%w),y+(j*j*8.37%h),.8+(j%3)*.3,c));
  const darkSky=()=>b(16,16,328,124,night,8)+specks(47,19,21,318,114);
  const plane=(x,y,s=1,dir=1)=>at(x,y,'<g transform="scale('+dir+' 1)">'+
    p('M-33 2L-39-15H-31L-21-5H23Q39-5 41 3Q27 8-13 6Z',paper,deep,1.5)+
    p('M-7 2L-20 21H-7L12 2Z M19-5L25 0H34L28-4Z',teal,deep,1.1)+
    r(6,i=>d(-16+i*5,-.8,1.3,blue))+'</g>',s);
  const pebble=(x,y,s=1,c=rock)=>at(x,y,p('M-24 6L-19-7L-2-19L13-15L24 5L11 13H-14Z',c,oak,1.3)+
    p('M-2-19L13-15L24 5L10 3Z','#28282342')+stroked('M-13-6L-4-10L-5 1',paper,.8),s);
  const lens=(atPoint,label,box,idx,active,index=0)=>tap(index,idx,
    seg(atPoint,box,deep,1.4)+d(...atPoint,12,'none',idx===active?gold:paper,2.5)+
    tile(box[0]-44,box[1]-12,88,24,label,idx===active?gold:paper,ink,13)+d(...atPoint,18,'transparent'));
  const patch=(x,y,w,h,col=grass)=>b(x,y,w,h,col,5,jade,1.4)+r(3,i=>l(x+5,y+h*(i+1)/4,x+w-5,y+h*(i+1)/4,'#ffffff65',1.1));
  const badge=(x,y,s,c=deep,w=85)=>b(x-w/2,y-11,w,22,c,5)+txt(x,y+4,s,w-3,paper,12.5);
  const sprout=(x,y,color=gold,h=1)=>at(x,y,stroked('M0 0V-38',jade,2)+leafBlade(1,-14,.5,63)+leafBlade(-1,-7,.52,-62)+
    r(4,j=>oval((j%2?1:-1)*3,-27-4*j,2.7,4,color,clay,.7)),h);
  const proofBox=(x,y,index,names,v,w=116)=>names.map((s,i)=>tap(index,i,tile(x-w/2,y+28*i,w,26,s,i===v?gold:paper,ink,13))).join('');
  const chartBG=(x=22,y=16,w=316,h=121)=>b(x,y,w,h,ice,7)+r(3,j=>l(x+13,y+23+j*31,x+w-13,y+23+j*31,fog,1.5));
  const shortMap=(x,y,w=171,h=119)=>b(x,y,w,h,lime,7)+
    stroked('M'+(x+4)+' '+(y+h*.63)+'q23-27 48-14t48-14l'+(w-105)+' -18',river,7)+
    wire([[x+13,y+11],[x+38,y+50],[x+w-28,y+64],[x+w-13,y+h-11]],paper,4);
  const pin=(x,y,i=0,c=coral)=>at(x,y,p('M0 0Q-13-12-13-20A13 13 0 1 1 13-20Q13-10 0 0Z',c,paper,1.2)+txt(0,-16,i,20,paper,12));
  const boxBand=(x,y,w,h,active)=>b(x,y,w,h,'transparent',6,active?ochre:smoke,active?2.3:1);
  const recorder=(x,y,names,v,idx=0,w=137)=>b(x-2,y-5,w+4,names.length*28+10,smoke,8)+
    r(names.length,j=>tap(idx,j,tile(x,y+j*28,w,27,names[j],j===v?gold:paper,ink,13)));
  const siteTag=(x,y,u,c=jade)=>d(x,y,10,c,paper,1.3)+txt(x,y+4,u,18,paper,12);
  // Particle diagrams show identity and grouping, not a measured scale.
  // Ionic solids and solutions use formula labels or separate ions.
  const paint={O:rasp,N:blue,H:snow,C:night,Cl:jade,Na:violet,S:ochre,Mg:teal,Cu:clay,Ca:sea,I:plum};
  const atom=(x,y,s,h=10,letter=true)=>d(x,y,h,paint[s]||teal,ink,1.2)+
    d(x-h*.36,y-h*.36,h*.24,'#ffffff55')+(letter?txt(x,y+h*.31,s,h*1.72,s==='H'?ink:paper,h*1.02):'');
  const molecular={
    O2:[['O',-9,0],['O',9,0]],O3:[['O',-16,6],['O',0,-4],['O',16,6]],
    N2:[['N',-9,0],['N',9,0]],H2:[['H',-7,0],['H',7,0]],
    H2O:[['H',-13,8],['H',13,8],['O',0,-2]],CO2:[['O',-18,0],['C',0,0],['O',18,0]],
    CH4:[['H',0,-14],['H',-15,0],['H',15,0],['H',0,14],['C',0,0]],
    NH3:[['H',-13,8],['H',13,8],['H',0,-14],['N',0,0]]};
  const molecule=(x,y,f='H2O',s=1,a=0,letters=true)=>at(x,y,molecular[f].map(([z,u,v])=>
    atom(u,v,z,z==='H'?7.1:10,letters)).join(''),s,a);
  const beadCloud=(x,y,n,F,cols=3,s=.79,spacing=43)=>r(n,i=>molecule(
    x+(i%cols-(cols-1)/2)*spacing,y+Math.floor(i/cols)*32,typeof F==='function'?F(i):F,s,(i%4-2)*17,s>=.72));
  const gridP=(j,x=42,y=39,dx=42,dy=31)=>[x+j%4*dx,y+Math.floor(j/4)*dy];
  const flask=(x,y,h=40,c=pool)=>at(x,y,b(-28,-h,56,h,c,2)+wire([[-29,-67],[-29,0],[29,0],[29,-67]],ink,1.9)+
    r(5,j=>l(18,-10-j*11,29,-10-j*11,paper,1.8)));
  const plainFormula=s=>s.replace(/[0-9]/g,n=>'₀₁₂₃₄₅₆₇₈₉'[n]);
  const formulaParts=s=>Array.from(s.matchAll(/([A-Z][a-z]?)(\d*)/g),([,atomType,count])=>[atomType,+(count||1)]);
  const elementRow=(x,y,s)=>formulaParts(s).map(([a,n],i,lst)=>
    atom(x+35*(i-(lst.length-1)/2),y,a,13)+txt(x+35*(i-(lst.length-1)/2),y+29,'×'+n,33,deep,12)).join('');
  const keyLine=(x,y,name,n,c=teal,w=134)=>b(x-w/2,y-11,w,22,paper)+txt(x-14,y+4,name,w-36,ink,13)+
    siteTag(x+w/2-15,y,n,c);
  const ledger=(x,y,s,c=deep)=>badge(x,y,s,c,132);
  drawLab('chemistry.audit-pure-substance-and-element-count-branches-in-a-classification-tree','第一道分岔，先看几种物质','点样品，沿分类树看判据。把 D 换成只含氧元素的双组分气样，检查两层分类的次序。',[C('样品',['A','B','C','D'],3),C('D 号卡',['空气','氧气与臭氧'])],(v,k)=>{
    const left=v<2,label=['Cu','H₂O','糖水',k?'O₂ ＋ O₃':'空气'][v];
    const g=chartBG()+tap(1,1-k,badge(67,79,label,deep,83))+
      r(2,j=>tap(0,j?2:0,seg([103,79],[146,45+60*j],left===!j?teal:smoke,2)+
        tile(137,31+60*j,83,28,j?'混合物':'纯净物',left===!j?gold:paper)))+
      r(2,j=>tap(0,j,l(220,45,251,32+38*j,v===j?teal:smoke,2)+
        tile(248,19+38*j,87,27,j?'化合物':'单质',v===j?gold:paper)))+
      (k?molecule(266,112,'O2',.83)+molecule(309,112,'O3',.8):molecule(268,112,'N2',.81)+molecule(312,112,'O2',.81));
    return [g,label+'。'+['只含铜单质，属于纯净物。','只有水这一种物质。虽含氢和氧两种元素，仍是纯净物。','水和蔗糖是两种物质，归混合物。',k?'氧气和臭氧都只含氧元素，却是两种物质。':'空气含氮气、氧气等多种物质。'][v],
      '先数物质，只有纯净物才能按元素种数继续分。原表 D 为空气，四份中混合物两份，单质与化合物各一份。'];
  });
  drawLab('chemistry.classify-pure-mixture','一瓶无色气体里有几种分子','拖动滑条，将图上 8 个位置逐个换成氮气分子。点宏观观察窗盖住粒子图，判断光看外观够不够。',[R('图中氮气分子',0,8,1,'个'),C('观察窗',['显示粒子','只看外观'])],(v,k)=>{
    const g=b(17,17,193,122,sky)+
      tap(1,1-k,k?barLabel(114,'无色透明',108,deep,70):
        r(8,j=>molecule(...gridP(j,49,43,43,40),j<v?'N2':'O2',.88,22*(j%2))))+
      b(217,17,125,122,ice)+keyLine(279,44,'氧气',8-v,rasp,113)+keyLine(279,74,'氮气',v,blue,113)+
      badge(279,115,v===8||!v?'纯净物':'混合物',deep,100)+xdrag(33+v*20,120,20);
    return [g,'模型清单有 '+(8-v)+' 个 O₂ 和 '+v+' 个 N₂。'+(v===8||!v?'只含一种物质。':'即使只有一个位置不同，也有两种物质。')+(k?'容器的透明外观不能替代组成资料。':''),
      '纯氮气和纯氧气各是一种物质。洁净干燥的空气、无色透明的食盐水仍可含多种物质。'];
  });
  drawLab('chemistry.element-compound-classification','同是碳，为什么还会是混合物','拖动观察窗从一种结构移到两种结构。切换到分子卡，区分每个分子的原子数与元素种数。',[C('材料',['金刚石','石墨','两者混合','C₆₀'],2),R('放大窗位置',0,100,50,'%')],(v,k)=>{
    const x=50+k*2.6;
    const crystal=(x,y)=>at(x,y,r(3,j=>wire([[0,0],polar([0,0],31,120*j-30)],ink,2)+
      atom(...polar([0,0],31,120*j-30),'C',8))+atom(0,0,'C',10)+seg([0,0],[24,19],deep,2)+atom(24,19,'C',7));
    const sheets=(x,y)=>r(3,j=>l(x-42,y-19+j*19,x+42,y-19+j*19,ink,2)+
      r(5,i=>atom(x-38+i*19+(j%2)*6,y-19+j*19,'C',7)));
    const g=chartBG()+(v===3?r(60,j=>{const theta=j*137.5,radius=Math.sqrt(j/60)*46;
      return d(...polar([179,69],radius,theta),3.9,night,smoke,.9)}):
      r(2,j=>(v===2?j:v)?sheets(104+154*j,66):crystal(106+152*j,64)))+
      d(x,73,35,'#ffffff10',teal,2.5)+xdrag(x,117,2.6,'',1);
    return [g,v===2?'金刚石和石墨是两种单质。混在一起只含碳元素，仍是混合物。':v===3?'一个 C₆₀ 分子有 60 个碳原子，只有一种元素。点图只数原子，不画笼状键。':'单独的'+(v?'石墨':'金刚石')+'只含碳元素。图为区分不同结构的简化片段。',
      '先确认纯净再数元素。纯氧气、氮气属单质，纯水、氨含多种元素，属化合物。'];
  });
  drawLab('chemistry.substance-count-samples','两种外观和两种物质相同吗','分别点冰水、混合气体、盐水。推开观察窗，透过外观检查粒子标记。',[R('揭开进度',0,100,78,'%'),C('材料',['冰和水','氧气和臭氧','食盐水'])],(v,k)=>{
    const g=halves(sky,mint)+
      tap(1,(k+1)%3,flask(95,113,k===1?0:43,glass)+(k===0?b(78,60,31,28,snow,4,blue,1):'')+
        barLabel(97,['两种状态','一份气样','均匀透明'][k]))+
      r(6,i=>{
        const x=215+i%3*46,y=53+42*Math.floor(i/3);
        return k===2&&i%3===0?badge(x,y,i?'Cl⁻':'Na⁺',i?jade:violet,39):
          molecule(x,y,k===1?i%2?'O2':'O3':'H2O',.79,k||i>2?i*25:0);
      })+(v<100?b(187+1.52*v,28,152-1.52*v,87,grey):'')+xdrag(191+1.43*v,122,1.43);
    return [g,['冰和液态水中的分子都是 H₂O，状态不同仍是一种物质。','O₂ 与 O₃ 是不同物质，只有氧元素也可以是混合物。','水分子和溶解的盐所形成的离子可以均匀分布，样品仍是混合物。'][k],
      '纯净物看组成，不看是否分层或均匀。图中只示意微粒身份，不表示相态密度或浓度。'];
  });
  drawLab('chemistry.classify-oxides-by-purity-two-elements-and-oxygen','含氧还不够，检查三道条件','点样品查看成分，再换一组记录。跟踪纯净物、恰好两种元素和含氧三个条件，绿色标记是该条条件成立。',[C('样品',['甲','乙','丙','丁'],2),C('资料',['课内四卡','混合反例'])],(v,k)=>{
    const fs=(k?['O2 和 N2','CO2','CuO','O2 和 CO2']:['O2','NaCl','MgO','CaCO3'])[v],
      parts=fs.split(' 和 '),elements=[...new Set(parts.flatMap(name=>formulaParts(name).map(z=>z[0])))],
      tests=[parts.length===1,elements.length===2,elements.includes('O')];
    const g=halves(sky,mint)+tap(1,1-k,barLabel(96,plainFormula(fs),139)+
      r(elements.length,j=>atom(96+40*(j-(elements.length-1)*.5),77,elements[j],17))+
      ledger(96,119,'元素 · '+elements.length+' 种'))+
      r(3,i=>tile(193,25+29*i,139,27,['一种物质','两种元素','含氧'][i]+(tests[i]?' · 是':' · 否'),tests[i]?paper:sun,ink,13))+
      badge(263,124,tests.every(Boolean)?'氧化物':'不归入',tests.every(Boolean)?jade:clay);
    return [g,plainFormula(fs)+'。'+(tests.every(Boolean)?'只含一种化合物，由两种元素组成且有氧。':
      !tests[0]?'先看出是混合物，不能当作一种氧化物。':!tests[1]?'元素种数不等于二。':'虽然元素有两种，但其中没有氧。'),
      'MgO、CO₂、CuO、H₂O 符合定义。CaCO₃、Ca(OH)₂ 含三种元素，O₂ 是单质。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-96','带着氧元素标记逐格查看','拖动框检查三个化学式，点右下角的补充卡把碳酸钙也放进来。每个圆只代表一种元素。',[R('检查到第几张',1,3,2,'张'),C('补充卡',['收起','加入 CaCO₃'])],(v,k)=>{
    const names=['H2O','O2','NaCl','CaCO3'],g=chartBG()+r(4,j=>{
      const x=64+79*j,n=names[j],lst=formulaParts(n);
      return tap(j===3?1:0,j===3?1-k:j+1,b(x-37,25,73,85,j===v-1?sun:paper)+
        (j===3&&!k?txt(x,75,'＋',49,blue,23):txt(x,47,plainFormula(n),69)+
        r(lst.length,i=>atom(x+22*(i-(lst.length-1)/2),72,lst[i][0],10))+
        txt(x,102,lst.length+' 种',61,deep,12)));
    })+xdrag(64+79*(v-1),124,79);
    return [g,['H₂O 中有氢、氧两种元素。','O₂ 中的两个氧原子属于同一种元素。','NaCl 有两种元素，但没有氧。'][v-1]+(k?'补充的 CaCO₃ 有三种元素。':''),
      '三张原题卡只有水属于氧化物。两种元素、其中一种是氧，这两个条件须同时满足。'];
  });
  drawLab('chemistry.distinguish-element-in-a-mixture-from-a-matching-elementary-substance','检测到一种元素，就能写成单质吗','点两层报告查看元素和具体成分。把“含碘”与“碘酸钾”分开，再对照氧气和水。',[C('材料',['饮水','食盐','氧气','水']),C('证据',['元素栏','成分栏'])],(v,k)=>{
    const name=['Ca','I','O','O'][v],f=['','KIO3','O2','H2O'][v];
    const g=halves(mint,sun)+tap(1,0,barLabel(97,'检出元素')+atom(97,81,name,27))+
      tap(1,1,barLabel(263,'具体形式')+(!k||!f?txt(263,84,k?'报告没写':'点开',130):
        v===1?elementRow(263,67,f):molecule(263,76,f,1.75))+
        badge(263,122,k&&f?plainFormula(f):'待查',deep,110));
    return [g,!k?'元素资料说明含有 '+name+'，还需查它以什么形式存在。':['报告没有指明形式，不能说检出金属钙。','碘酸钾是具体含碘化合物。','氧气是氧元素形成的一种单质。','纯水含氧元素，但组成中还有氢元素。'][v],
      '只给总钠不能确定钠来自哪一种盐。只有氧元素也可以同时有氧气和臭氧两种物质。'];
  });
  drawLab('chemistry.methane-mixture-name','一个甲烷分子与一份天然气样品','点分子图中的碳和四个氢，再拖动右侧标记，把部分位置换成另一种分子。仅画连接关系，不表示键角。',[R('其他分子图标',0,3,1,'个'),C('查看',['碳原子','氢原子'])],(v,k)=>{
    const g=halves(mint,sky)+molecule(97,76,'CH4',2.06)+target(1,k,0,[97,76],19)+
      r(4,j=>target(1,k,1,polar([97,76],30,j*90),13))+
      beadCloud(263,38,6,i=>i<v?'N2':'CH4',3,.62,42)+xdrag(204+v*39,98,39)+
      badge(264,123,v?'多种成分':'只有甲烷',deep,124);
    return [g,(k?'一个甲烷分子含四个氢原子。':'一个甲烷分子含一个碳原子。')+(v?'右图另有氮气示意，不能用 CH₄ 表示整份气样。':'右图只标有甲烷分子。'),
      'CH₄ 表示甲烷，天然气以甲烷为主要成分，还可能有其他成分。图中数量不代表天然气的实际比例。'];
  });
  drawLab('chemistry.salt-formula-vs-source','石灰石标本中有多少碳酸钙','拖动杂质分界，横条按整份质量分格。切换两块标本，点恢复键回到各自原题。',[R('杂质占比',0,30,10,'%'),C('总质量',['80 克','60 克'])],(v,k)=>{
    const m=k?60:80,z=fmt(m*v/100),n=fmt(m-z),x=316-2.72*v;
    const g=chartBG()+pebble(64,53,1.15)+tap(0,10,badge(249,44,'恢复 10%',blue,127))+
      b(44,84,272,25,ochreLight)+b(44,84,x-44,25,teal)+r(11,j=>l(44+27.2*j,84,44+27.2*j,109,paper,1.2))+
      xdrag(x,97,-2.72)+txt(118,132,'CaCO₃ · '+n+' 克',147)+txt(266,132,'杂质 '+z+' 克',118);
    return [g,(v===10?'原题。':'当前假设。')+'共 '+m+' 克，杂质 '+v+'%，计 '+z+' 克。碳酸钙 '+n+' 克，质量分数 '+(100-v)+'%。',
      '80 克标本中 90% 是碳酸钙，因此有 72 克。54 克加 6 克的样品，杂质占 6 ÷ 60 = 10%。主成分相同不等于纯度相同。'];
  });
  const salts=[
    ['NaCl','氯化钠','Na⁺','Cl⁻',1,'食盐'],
    ['Na2CO3','碳酸钠','Na⁺','CO₃²⁻',2,'纯碱'],
    ['NaHCO3','碳酸氢钠','Na⁺','HCO₃⁻',1,'小苏打'],
    ['CaCO3','碳酸钙','Ca²⁺','CO₃²⁻',1,'石灰石主成分']];
  const saltPair=(x,y,j,k=2)=>at(x,y,
    r(salts[j][4],i=>b(-65,-24+i*27,56,24,k===0?gold:paper)+txt(-37,-8+i*27,salts[j][2],51,deep,13))+
    b(-3,-24,68,24,k===1?gold:paper)+txt(31,-8,salts[j][3],62,deep,13));
  drawLab('chemistry.recognize-a-chemical-salt-by-its-ion-pair-and-distinguish-it-from-food-salt','改换阴离子，阳离子数会不会变','点左侧三种阴离子，观察右图中与它们配对的钠离子数。再看小苏打与纯碱是否只是写法不同。',[C('阴离子',['氯离子','碳酸根','碳酸氢根'],1),C('核对',['钠离子','阴离子'])],(v,k)=>{
    const [f,n,,,m]=salts[v];
    const g=halves(ice,mint)+recorder(29,35,salts.slice(0,3).map(row=>row[3]),v)+
      tap(1,1-k,saltPair(263,54,v,k)+badge(263,104,plainFormula(f),deep,118))+
      txt(263,131,'+'+m+' 与 −'+m,121,deep,13);
    return [g,n+'的式中 '+m+' 个钠离子对应一个'+['氯离子','碳酸根离子','碳酸氢根离子'][v]+'，正负电荷总量相抵。图只表示组成比。',
      'NaCl、Na₂CO₃、NaHCO₃ 都属于盐。小苏打与纯碱的阴离子和元素组合不同，不能只改式子前的系数。'];
  });
  drawLab('chemistry.beijing9-lower-alkali-name','揭开“纯碱”的标签','拖开名称挡片，再看化学式和离子组成。点下方标签，比较“碱”字和化学类别的区别。',[R('揭开比例',0,100,65,'%'),C('关注',['俗称','组成'])],(v,k)=>{
    const x=49+v*2.62;
    const g=chartBG()+tap(1,1-k,badge(103,42,'碳酸钠',deep,121)+txt(103,88,'Na₂CO₃',115,deep,21)+
      (x>=245?saltPair(250,74,1,k?1:2):r(2,j=>badge(212,58+29*j,'Na⁺',k?blue:deep,54))))+
      (v<100?b(x,24,320-x,89,sun,4):'')+badge(112,128,'俗称 · 纯碱',k?deep:clay,127)+
      xdrag(x,110,2.62);
    return [g,k?'钠离子与碳酸根离子组成的碳酸钠归为盐。':'“纯碱”是碳酸钠的俗称，名称中的字不能直接决定类别。',
      '盐湖展牌应注明碳酸钠的俗称是纯碱。Na₂CO₃ 是一种盐，不能把名称拆成“纯净的碱”。'];
  });
  drawLab('chemistry.beijing9-lower-table-salt','食盐、氯化钠和盐类在哪一层','点调味品包装，循主成分找到类别。打开盐类抽屉后试着另选一种盐，能否反推回原商品？',[C('查看',['食盐','主成分','盐类']),C('抽屉',['氯化钠','碳酸钠','碳酸氢钠'])],(v,k)=>{
    const g=chartBG()+tap(0,0,b(29,42,75,69,glass,7,deep,1.3)+tile(33,62,67,28,'食盐',v===0?gold:paper))+
      arrow([106,75],[131,75])+tap(0,1,tile(133,54,81,42,'NaCl',v===1?gold:paper))+arrow([216,75],[238,75])+
      tap(0,2,badge(284,33,'盐类',v===2?blue:deep,99))+
      recorder(235,49,salts.slice(0,3).map(q=>q[1]),k,1,98);
    return [g,['菜谱中的盐通常指食盐，是日常用品名。','食盐的主要成分是氯化钠。',salts[k][1]+'是盐类的一种。'][v]+(k?'抽屉选中的另一种盐不能等同于氯化钠。':''),
      '盐是一类物质，氯化钠是其中一种。食盐商品可以有其他配料。'];
  });
  drawLab('chemistry.match-common-salt-uses-to-tested-properties-rather-than-to-similar-names','同属盐类，材料用途能随意替换吗','点四张材料图签，用阴离子或阳离子分别查找相同之处。再对照成分名、用途条件。',[C('记录',['食盐','玻璃原料','配料','石灰石']),C('查看',['阳离子','阴离子'])],(v,k)=>{
    const [s,n,pos,neg]=salts[v],same=salts.filter(q=>q[2+k]===(k?neg:pos)).length;
    const g=halves(sun,ice)+r(4,j=>tap(0,j,tile(28,23+28*j,138,27,salts[j][5],j===v?gold:salts[j][2+k]===(k?neg:pos)?mint:paper)))+
      tap(1,1-k,saltPair(263,50,v,k)+txt(263,101,plainFormula(s),115)+txt(263,130,n,134));
    return [g,'当前成分 '+n+'。四张中有 '+same+' 张含 '+(k?neg:pos)+'。相同离子或同属盐类不代表能互相替用。',
      '按题序为氯化钠、碳酸钠、碳酸氢钠、碳酸钙。还要分开查用途和质量要求。关于产气的解释另需气体身份与前后对照。'];
  });
  drawLab('chemistry.beijing9-lower-marine','海水中写着“钠”，是金属颗粒吗','拖动放大镜观察离子图，切换到镁盐。离子按组成比例举例，不代表实际配比或在水中固定配对。',[R('放大镜',0,100,32,'%'),C('示例',['钠盐','镁盐'])],(v,k)=>{
    const x=60+v*2.4;
    const g=b(17,17,326,122,pool)+r(2,i=>swell(35+152*i,34,8))+
      r(k?6:8,j=>{const m=k?3:4,metal=k?j%3===1:j%2===0;return badge(55+j%m*250/(m-1),56+41*Math.floor(j/m),metal?k?'Mg²⁺':'Na⁺':'Cl⁻',metal?deep:blue,53);})+
      d(x,77,36,'#ffffff26',gold,2.8)+xdrag(x,122,2.4);
    return [g,k?'镁盐属于海水中的化学资源。图示为镁离子和氯离子。':'钠元素可以离子形式存在于海水中。看到钠元素记录不能说海面漂着金属钠。',
      '清单中的元素名、盐类和金属单质所指不同。镁盐是溶解在海水中的资源。'];
  });
  // Classroom scale for interpreting existing chart readings at 25 °C.
  const phColor=n=>n<7?rasp:n>7?blue:jade;
  const phType=n=>n<7?'酸性':n>7?'碱性':'中性';
  const phPos=n=>40+20*n;
  const phScale=(y=77,show=true)=>
    b(40,y-7,140,14,pink,3)+b(180,y-7,140,14,pool,3)+d(180,y,8,grass,deep,1.3)+
    r(15,i=>l(phPos(i),y-5,phPos(i),y+6,ink,1)+
      (show?txt(phPos(i),y+24,i,20,ink,11.2):''))+
    l(180,y-20,180,y+10,jade,2,'2 3');
  const phIndex=(v,y,index=0)=>l(phPos(v),y-22,phPos(v),y,phColor(v),3)+xdrag(phPos(v),y-24,20,'',index);
  drawLab('chemistry.ph-relative-neutral','把 pH 读数移到中性线两边','在常温刻度上拖动金色指针。点题中两组样品，比较它们与 7 的相对位置。颜色仅区分区间。',[R('pH',0,14,4,''),C('参照',['甲5 乙8','甲8 乙11 丙5'])],(v,k)=>{
    const vals=k?[8,11,5]:[5,8],g=chartBG()+phScale(70)+
      r(vals.length,j=>tap(0,vals[j],siteTag(phPos(vals[j]),117,charName(j),phColor(vals[j]))))+
      phIndex(v,70)+tap(1,1-k,badge(v>=8?91:270,35,'pH '+v+' · '+phType(v),phColor(v),109));
    return [g,'指针 pH '+v+'，常温下呈'+phType(v)+'。'+(k?'参照中甲、乙同在 7 的右侧，都是碱性。':'参照中甲 5 偏酸，乙 8 偏碱。'),
      '常温下 pH 为 4 的溶液偏酸。横轴从小到大时，纯水左侧的橙汁呈酸性。'];
  });
  drawLab('chemistry.beijing9-lower-ph-scale','从 7 出发数几格','拖动读数线，点“另一个读数”比较同温样品。数格只求刻度差，不表示质量倍数。',[R('读数',2,12,9,''),C('参照',['中性 7','样品 4','样品 6'])],(v,k)=>{
    const a=[7,4,6][k],p0=phPos(a),p1=phPos(v),g=chartBG()+phScale(72)+
      tap(1,(k+1)%3,badge(v>=7?94:266,32,'参照 '+a,phColor(a),105))+
      l(p0,81,p0,116,phColor(a),2)+l(p1,99,p1,116,phColor(v),2)+
      r(Math.abs(v-a),j=>b(Math.min(p0,p1)+j*20+1,107,18,13,phColor(v),3))+
      txt(179,135,'相差 '+Math.abs(v-a)+' 格',142,deep,12)+phIndex(v,72);
    return [g,'pH '+v+' 与 '+a+' 相差 '+Math.abs(v-a)+' 个刻度单位。'+(v<7&&a<7?'两者都偏酸，'+(v===a?'这项读数相同。':'较小者酸性较强。'):'指针位于'+phType(v)+'范围。'),
      '常温 9 比 7 高两格。4 与 6 均偏酸，4 的酸性较强。'];
  });
  drawLab('chemistry.alkaline-dilution-curve','向 7 靠近，会穿到另一侧吗','拖过三次记录和后面的推想区。点虚线切换直线外推与趋势示意，横向步长不代表加水量。',[R('图上位置',1,8,5,'格'),C('看法',['靠近 7','直线外推'])],(v,k)=>{
    const Y=n=>121-(n-4)*12,X=i=>52+(i-1)*38,values=[11,10,9,8,7.5,7.25,7.13,7.06],
      n=i=>k?12-i:values[i-1],pts=rangeN(v,1).map(i=>[X(i),Y(n(i))]);
    const g=chartBG()+b(146,24,185,108,k?blush:mint)+
      r(8,j=>txt(31,Y(4+j)+4,j+4,25,ink,11))+l(45,Y(7),328,Y(7),jade,2,'4 3')+
      tap(1,1-k,barLabel(231,k?'无依据的外推':'趋势示意',135))+
      (v>1?wire(pts.slice(0,3),blue,2.7):'')+(v>3?wire(pts.slice(2),k?rasp:teal,2.7,'5 4'):'')+
      r(v,j=>d(...pts[j],4,j<3?blue:k?rasp:teal))+xdrag(X(v),Y(n(v)),38);
    return [g,(v<=3?'题给记录 pH '+n(v)+'。':'右侧仅为示意，后段没有实测数值。')+
      (k?'按原斜率延长会越过中性线，不符合本题的单纯稀释条件。':'原来偏碱时，常温下只用纯水稀释趋近 7，不应外推为酸性。'),
      '三次数值 11、10、9 均在中性线之上。直接延伸到 4 缺乏依据。'];
  });
  drawLab('chemistry.beijing9-lower-ph-resolution','一张只留整数的报告能恢复原值吗','拖动精细刻度，观察按四舍五入保留的整数。再切换到整数色卡，比较报告用词。色块只作读数提示。',[R('示例原值',5.5,7.9,6.8,'',.1),C('输出',['四舍五入','整数色卡'])],(v,k)=>{
    const x=35+(v-5.5)*120,n=Math.round(v);
    const g=chartBG()+r(3,j=>tap(0,j===2?7.7:6+j,tile(28+102*j,28,99,36,k?'约 '+(6+j):''+(6+j),n===6+j?gold:tints[j])))+
      r(25,j=>l(35+j*12,90,35+j*12,j%5?99:107,ink,1.1)+
        (j%5?'':txt(35+j*12,127,fmt(5.5+j/10,1),35,ink,12)))+
      xdrag(x,84,120);
    return [g,k?'色卡只能按最接近的档位近似报告。此处按相邻档近似匹配示意为约 '+n+'。':'模拟原值 '+v.toFixed(1)+'，保留整数为 '+n+'。同一个整数可能来自不同原值。',
      '整数色卡最接近 6 时写 pH 约为 6。四舍五入后为 7，不足以确认原值恰好是 7。'];
  });
  drawLab('chemistry.ph-report-resolution','色卡都像 6，仪表能分开吗','点两份样品或切换下方刻度，查看题给误差范围。比色与仪表是两种分辨能力，绿色区只表示读数范围。',[C('记录',['整数色卡','仪表'],1),C('样品',['甲','乙'])],(v,k)=>{
    const m=k?6.2:5.8,x=180+(m-6)*320;
    const g=chartBG()+tap(0,1-v,b(36,68,288,65,'#f3f7f9'))+r(2,j=>tap(1,j,tile(41+152*j,31,131,31,charName(j)+' · '+(v?(j?'6.2':'5.8'):'约 6'),j===k?gold:paper)))+
      (v?r(9,i=>l(52+32*i,92,52+32*i,103,ink,1.2)+txt(52+32*i,123,fmt(5.6+.1*i,1),32,ink,12))+
        b(x-16,71,32,20,grass)+l(x,68,x,102,deep,2):b(51,83,261,18,grass)+txt(182,128,'约 6',61))+
      tap(0,1-v,b(36,68,288,65,'transparent'));
    return [g,v?'所选'+charName(k)+'约 '+m+'，题给误差均小于 0.05。两份仪表读数差 0.4，误差范围没有重叠。':'两份色卡都只读约 6，不能据此断定原值完全相同。',
      '同温下，甲 5.8 小于乙 6.2，甲酸性更强。整数色卡最接近 5 时只能写约 5。'];
  });
  drawLab('chemistry.compare-acidity-at-the-same-temperature-without-treating-ph-as-a-linear-amount','不拿 pH 数字做除法','点任一样品读同温数轴，换成两杯 pH 相同、体积不同的液体。三组数据独立。',[C('记录',['4、6、8','果汁资料','pH 相同']),C('样品',['甲','乙','丙'])],(v,k)=>{
    const values=[[4,6,8],[3.2,4.1,5],[5,5,5]][v],g=chartBG()+r(3,i=>{
      const x=67+113*i,h=v===2?17+18*i:44;
      return tap(1,i,flask(x,108,h,phColor(values[i]))+
        badge(x,36,charName(i)+' · '+values[i],i===k?deep:blue,91)+boxBand(x-34,46,68,68,i===k));
    })+txt(180,134,v===2?'同一 pH，体积不同':'同温资料',213,deep,13);
    return [g,'所选 pH '+values[k]+'，常温下呈'+phType(values[k])+'。'+['甲偏酸最明显，乙也偏酸。','三份果汁的酸性依次减弱。','不能从相同 pH 推出含酸量或所需中和量相同。'][v],
      '同温下 pH 越小通常酸性越强。不能用 6 ÷ 3 断定含酸质量或酸性相差两倍。溶液颜色在图中只标类别。'];
  });
  drawLab('chemistry.beijing9-lower-claim','两个品牌读数一样，配方就一样吗','拖动乙的 pH 指针让它与甲对齐，再点包装看目前留下的资料。刻度仅用于常温课堂判读。',[R('乙的 pH',3,11,8,''),C('核查',['读数','配方资料'])],(v,k)=>{
    const g=chartBG()+phScale(93)+phIndex(v,93)+siteTag(phPos(8),131,'甲',blue)+
      tap(1,1-k,badge(94,38,k?'成分待核':'甲 · pH 8',blue,126)+badge(256,38,k?'配方未知':'乙 · pH '+v,deep,120));
    return [g,'乙在常温下呈'+phType(v)+'。'+(v===8?'两者读数一样，不能证明配方相同。':'两者的 pH 相差 '+Math.abs(8-v)+'。')+'资料没有列出全部成分。',
      '用品的水溶液 pH 为 8 支持其呈碱性。品牌相同或不同都需要按组成资料核对配方。'];
  });
  drawLab('chemistry.sensor-evidence-channels','坐标上同是 7，纵轴写的是什么','分别点 pH 和温度栏，换到纵轴读图。拖动读图线查看两图同高刻度的不同含义。',[R('示意刻度',3,10,7,'格'),C('资料',['同一时刻','两幅坐标']),C('关注',['pH','温度'])],(v,k,z)=>{
    const g=halves(mint,sun)+r(2,j=>{
      const x=97+166*j;
      return tap(2,j,barLabel(x,(j?k?'升温量':'温度':'pH')+(k?' '+v+(j?' ℃':''):''),125,j===z?deep:blue)+
        (k?r(8,i=>l(x-53,123-10*i,x+53,123-10*i,smoke,1))+
          l(x-60,122-(v-3)*10,x+60,122-(v-3)*10,j?coral:teal,2.6):
        txt(x,81,j?'28 ℃':'6.5',103,ink,23))+
        (k?'':badge(x,119,j?'温度记录':'酸碱读数',j===z?deep:blue)));
    })+(k?vdrag(180,122-(v-3)*10,-10):xdrag(50+(v-3)*37,96,37)+txt(298,101,v+' 格',57,ink,12));
    return [g,k?'甲图表示 pH '+v+'，乙图表示升温 '+v+' ℃。数值相同不等于测量对象相同。':'同一时刻 pH 是 6.5，温度是 28 ℃。判断酸碱程度先看 pH 那一栏。',
      'pH 为 7 与升温 7 ℃ 的含义不同。读图要同时核对量名和单位。'];
  });
  drawLab('chemistry.design-a-soil-acidity-and-growth-comparison-with-replicates-and-nutrient-controls','东端一点，能代表整片土吗','沿地块拖动取样框，再点同一深度的几张记录。改为盆栽对比，核查水分是否相同。仅使用模拟档案。',[R('样区',1,5,5,'区'),C('资料',['分区图','两盆对比']),C('水分',['不同','一致'])],(v,k,z)=>{
    const x=54+(v-1)*62,ph=[6.7,6.5,6.9,6.3,5.8];
    const g=k?halves(mint,sun)+r(2,j=>{
      const u=97+j*166;
      return tap(2,1-z,smallStem(u,100,j?.72:1)+b(u-34,98,68,24,z||!j?oak:sand)+
        barLabel(u,j?'酸性较弱':'较酸')+r(z||!j?3:1,i=>drop([u-16+16*i,128],river,.5)));
    }):b(18,22,324,111,sand)+r(5,j=>tap(0,j+1,patch(26+j*62,31,57,64,tints[j])+
      pin(54+j*62,68,j+1)+txt(54+j*62,87,ph[j].toFixed(1),51,ink,13)))+
      xdrag(x,114,62)+txt(326,124,'东',22,ink,11)+r(z?2:1,i=>miniDrop([35+14*i,118],.36));
    return [g,k?(z?'水分已对齐，还要统一养分、光照和测量时点。':'两盆的酸碱条件和水分都不同，还不能单独归因。'):
      '第 '+v+' 区示意 pH '+ph[v-1]+'。最东端的一个读数不能替代各区重复记录。',
      '各区记录应保持深度、方法一致。只在同种植物和已比较的酸碱范围内解释株高等指标，不能推广至所有植物。'];
  });
  const gasCell=(x,y,w,h,art)=>b(x,y,w,h,snow,7,smoke,1.8)+art;
  const miniDrop=(P,h=.72)=>drop(P,river,h);
  const waterPile=(x,y,n,h=0)=>r(n,i=>molecule(x+i%4*28+h*cos(i*80),y-Math.floor(i/4)*23,
    'H2O',.6,18+90*sin(i*60),false));
  drawLab('chemistry.distinguish-phase-change-from-decomposition-in-water-records','水分子散开，还是原子重新组合','拖动分子卡，先看两种记录的起点，再点“蒸发”与“分解”查看终点。中间位置只演示原子计数，不表示实际反应路径。',[R('粒子卡进度',0,100,72,'%'),C('记录',['蒸发','分解'])],(v,k)=>{
    const u=v/100,A=[[95,76],[82,86],[108,86],[163,76],[150,86],[176,86]],
      B=k?[[122,65],[49,102],[63,102],[140,65],[181,102],[195,102]]:
        [[66,41],[53,51],[79,51],[175,102],[162,112],[188,112]];
    const g=gasCell(18,17,201,122,r(6,j=>atom(...mix(A[j],B[j],u),j%3?'H':'O',j%3?7:10)))+
      tap(1,1-k,b(224,17,119,122,mint)+barLabel(283,'原子数',99)+
        keyLine(283,64,'氢',4,blue,101)+keyLine(283,94,'氧',2,rasp,101)+txt(282,127,k?'H₂ 与 O₂':'H₂O',112))+
      xdrag(37+v*1.61,129,1.61);
    return [g,k?'终点是 2 个 H₂ 和 1 个 O₂，出现不同分子。氢、氧原子仍分别为 4 个、2 个。':'终点仍为 2 个 H₂O，只改变分子间的距离与运动状态。',
      '蒸发前后都为水分子；分解记录有新种类的分子。元素种类和各类原子的总数不变。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-109','二十个水分子，液滴里有几个','拖动气液边界上的计数指针，看液滴里的图标增加。每个红白组合计一个水分子。',[R('凝入液滴',0,20,15,'个')],v=>{
    const g=halves(ice,sky)+r(2,j=>{
      const x=97+j*166,n=j?v:20-v;
      return tap(0,j?Math.min(20,v+1):Math.max(0,v-1),barLabel(x,(j?'液滴 ':'气态 ')+n+' 个',109)+
        (j&&n?oval(x,85,68,41,pool):'')+
        r(n,i=>molecule(x+(i%5-2)*(j?19:29),53+j*10+Math.floor(i/5)*(j?14:20),'H2O',.39,i*41,false)));
    })+xdrag(47+v*13.2,129,13.2);
    return [g,'液滴中 '+v+' 个，气态还剩 20 − '+v+' = '+(20-v)+' 个。总数始终为 20。',
      '水蒸气凝结时分子种类不变。若 15 个进入液滴，另 5 个仍为气态，图不按真实密度。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-44','氧分子液化后还成对吗','拖动液化计数，数一数上方与下方的红色双球。每对代表一个 O₂，图中没有氧原子单独消失。',[R('液态分子',0,40,27,'个')],v=>{
    const g=gasCell(17,17,227,122,b(20,122-v*.63,221,14+v*.63,glass)+
      r(40-v,i=>molecule(33+i%10*21,29+Math.floor(i/10)*19,'O2',.46,i*26,false))+
      r(v,i=>molecule(32+i%10*21,128-11*Math.floor(i/10),'O2',.46,i%2*8,false)))+
      badge(295,35,'共 40 对',deep,86)+txt(295,72,'气 '+(40-v),82)+txt(295,119,'液 '+v,82)+
      vdrag(252,120-v*1.75,-1.75);
    return [g,'封闭模型共有 '+(40-v)+' + '+v+' = 40 个 O₂，仍有 80 个氧原子。改变的是聚集状态。',
      '若全部液化，液态含 40 个氧分子。分子种类和总数不因液化而变，图标只作计数。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-ice','干冰分子之间的距离怎么变','拖动状态轴，让六个 CO₂ 从紧密位置移向分散位置。点右侧图签，放大其中一个分子。',[R('间距变化',0,100,61,'%'),C('放大',['结构','组成'])],(v,k)=>{
    const g=gasCell(18,17,221,121,r(6,i=>{
      const P=mix([84+i%3*44,92+21*Math.floor(i/3)],[56+i%3*74,45+54*Math.floor(i/3)],v/100);
      return molecule(...P,'CO2',.72,(i%2?1:-1)*v*.41);
    }))+xdrag(43+v*1.69,126,1.69)+
      tap(1,1-k,b(246,17,96,121,ice)+focus(294,68,38)+(k?elementRow(294,60,'CO2'):molecule(294,68,'CO2',1.22))+badge(294,121,'CO₂',deep,81));
    return [g,'图中六个分子始终为 CO₂。'+(k?'每个有 1 个碳原子和 2 个氧原子。':'分子之间的间距改变，分子内的标记没有改变。'),
      '干冰直接变为气态二氧化碳叫升华。图中只展示前后间距差异，不说明实际运动路径。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-142','原来六十克，固体还剩多少','将分界拖向右侧，查看原先固体和已升华部分的质量。点原始记录恢复 25 克。',[R('已升华',0,60,25,'克')],v=>{
    const x=32+v*4.92;
    const g=chartBG()+r(12,j=>molecule(43+j*24.5,68-j%2*16,'CO2',.38,0,false))+
      b(32,88,295.2,24,ice)+b(32,88,x-32,24,pool)+b(x,88,327.2-x,24,grey)+
      txt(104,131,'已升华 '+v+' 克',147)+txt(252,131,'剩 '+(60-v)+' 克',131)+
      xdrag(x,100,4.92)+tap(0,25,badge(180,31,'原记录 · 25 克',deep,148));
    return [g,'剩余固体 60 − '+v+' = '+(60-v)+' 克。上方 CO₂ 图标说明物质身份，质量由下方两段长度表示。',
      '升华时固态直接变成气态。原题已升华 25 克，固体还剩 35 克。'];
  });
  const splitMass=(v,max,a,q,u='克',x=42,y=80,w=276)=>{
    const z=x+w*v/max;
    return b(x,y-11,w,22,warm)+b(x,y-11,z-x,22,pool)+
      txt(98,y+44,a+' '+fmt(v)+u,157,blue)+txt(262,y+44,q+' '+fmt(max-v)+u,157,ochre)+xdrag(z,y,w/max);
  };
  drawLab('chemistry.beijing-nine-upper-bj-cool','冰场热量流向图','移动回收分界，比较供热与未回收的份额。点上面的 CO₂ 标签核对制冷剂。',[R('回收量',0,80,52,'份'),C('二氧化碳',['液态','气态'])],(v,k)=>{
    const g=chartBG()+tap(1,1-k,molecule(60,36,'CO2',.66)+molecule(k?129:99,36,'CO2',.66)+badge(199,36,k?'气态 CO₂':'液态 CO₂')+txt(287,41,'共 80 份',79))+
      splitMass(v,80,'供热','未回收','份');
    return [g,'回收率为 '+v+' ÷ 80 × 100% = '+fmt(v*1.25)+'%。'+(k?'分子散开，组成没变。':'制冷剂仍是 CO₂。'),
      '液态二氧化碳变为气态属于物理变化。热量记录另算，52 份用于供热，回收率为 65%。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-vapor','灯盏中少去的液体','拖动质量分界。只把有蒸发记录的部分划给蒸发，其余暂列待查，图标不是分子计数。',[R('蒸发证据',0,12,5,'克')],v=>{
    const g=chartBG()+p('M42 35H128Q88 84 42 35Z',clay,oak)+l(58,42,110,42,gold,5)+
      r(v,i=>bead(143+15*i,49-i%2*21,4,water))+splitMass(v,12,'蒸发','待查');
    return [g,'共减少 12 克，已知蒸发 '+v+' 克，此模型仍有 '+(12-v)+' 克待核实。'+(v<12?'不能把差值直接算作反应量。':'全部减少量都可由蒸发解释。'),
      '蒸发改变状态。原题 12 − 5 = 7 克，需另找证据解释去向。'];
  });
  drawLab('chemistry.distinguish-inward-moisture-and-carbon-dioxide','固体增重的两个来源','拖动分界调整水分贡献。点图签遮住来源记录，看只凭总量还能知道什么。',[R('吸收的水',0,1.5,.9,'克',.1),C('记录',['两路来源','只有总量'])],(v,k)=>{
    const g=chartBG()+tap(1,1-k,miniDrop([57,39])+arrow([79,39],[132,39])+badge(180,39,'增重 1.5 g')+arrow([280,39],[228,39])+r(3,i=>bead(296+14*i,39,6,grass)))+
      (k?tile(27,66,304,57,'来源未记 · 分界只能假设',sun):splitMass(v,1.5,'水','气体','g'));
    return [g,k?'总量未知来源。假设水有 '+v+' g 也只是一个可能，不能推出只吸收了水。':'按给定的两路输入且无其他进出，气体贡献 1.5 − '+v+' = '+fmt(1.5-v)+' g。',
      '只记增重无法确定水的贡献。资料另给水为 0.9 g、余量为与样品结合的气体，故为 0.6 g。'];
  });
  drawLab('chemistry.beijing-nine-upper-tare-difference','秤上连杯称，扣哪只杯','拖动秤下方的去皮指针，或直接点空杯，观察读数和编号能否同时对上。',[R('扣除质量',0,45,34,'克'),C('称量单',['甲 57 g','乙 51 g'],1)],(v,k)=>{
    const M=k?51:57,m=k?34:42,ok=m===v;
    const g=halves(ice,sun)+tap(1,1-k,flask(97,90,33,pool)+badge(97,55,(k?'乙':'甲')+' · '+M+' g')+
      b(37,92,120,24,deep)+txt(97,109,'净示值 '+(M-v)+' g',110,paper,13))+
      (k?tap(0,30,tile(196,37,134,28,'甲杯 30 g',v===30?gold:paper)):'')+
      tap(0,m,tile(196,72,134,30,(k?'乙':'甲')+'杯 '+m+' g',ok?gold:paper))+xdrag(40+6.1*v,129,6.1);
    return [g,M+' − '+v+' = '+(M-v)+' g。'+(ok?'扣的是同一只杯，这才是样品质量。':'所扣质量与这张称量单的杯号不符。'),
      '两张单独立。第一张甲杯得 15 g；第二张扣乙杯 34 g，得 17 g，不能扣同单中甲杯的 30 g。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-58','同一份水的三态账','拖动水面改变蒸发量。点左侧的冰与融水对照，分子图只说明身份。',[R('蒸发量',0,12,4,'克'),C('起点',['冰','融水'])],(v,k)=>{
    const g=halves(ice,mint)+tap(1,1-k,barLabel(97,k?'融水 12 g':'冰 12 g')+
      (k?b(30,65,134,63,pool):polygon([[33,57],[153,48],[163,112],[46,127]],sky,blue))+waterPile(55,110,12,k?4:0))+
      r(v,i=>molecule(206+i%4*34,30+Math.floor(i/4)*20,'H2O',.51,i*20,false))+
      b(194,126-3.3*(12-v),138,3.3*(12-v),water)+vdrag(328,86.4+3.3*v,3.3)+
      badge(252,109,'水 '+(12-v)+' g',deep,98);
    return [g,'冰全部融化后有 12 克液态水，蒸发 '+v+' 克，液态剩 '+(12-v)+' 克。冰、水、水蒸气都由 H₂O 分子构成。',
      '这三态只涉及水一种物质。原题剩余液态水 12 − 4 = 8 克。'];
  });
  const bubble=(x,y,h=5)=>d(x,y,h,'#ffffff80',river,1.2)+d(x-h*.25,y-h*.3,h*.31,paper);
  const bath=(n,k=0)=>gasCell(21,21,151,114,b(25,52,143,79,pool)+
    (k===1?seed(84,103,2.4,rasp)+seed(127,108,1.9,clay):'')+
    r(n,j=>bubble(37+(j*37)%120,113-(j*53)%56,3+j%4)));
  drawLab('chemistry.beijing9-lower-bubbles','压强下降与汽水气泡','拖动气体转移条，追踪原有 CO₂ 的去向。图把液面上方压强下降后的变化分成若干帧，不给压强和溶解量的定量关系。',[R('转到气相的标记数',0,10,4,'个')],v=>{
    const g=gasCell(18,17,220,122,b(23,70,210,64,pool)+
      r(10,i=>{const x=42+42*(i%5),y=(i<v?29:87)+26*Math.floor(i/5);
        return (i<v?'':d(x,y,14,'#e9fbff6e'))+molecule(x,y,'CO2',.6,0,false);}))+
      badge(291,42,'上方 '+v,blue)+badge(291,104,'液中 '+(10-v))+
      r(Math.min(5,v),j=>bubble(34+j*45,69,4))+vdrag(241,112-v*7,-7);
    return [g,'图中 '+v+' 个标记转入气相，'+(10-v)+' 个仍在水中。总数仍为 10 个，分子都叫 CO₂。',
      '气泡可以来自原已溶解的气体。压强下降可使部分气体逸出，因此不能仅凭冒泡推出生成新物质。'];
  });
  drawLab('chemistry.bubbles-evidence','冒泡录像里能看出水的身份吗','拖动时间线，从液态水、气泡到冷凝液。点右图决定是否叠加组成鉴别记录。',[R('录像帧',1,3,2),C('身份栏',['未查','已查'])],(v,k)=>{
    const g=halves(ice,mint)+bath(v===2?14:0)+(v===3?r(5,i=>miniDrop([41+i*27,31],.48)):'')+
      tap(1,1-k,barLabel(263,['液态水','气泡内','冷凝液'][v-1])+focus(263,79,31)+
        (k?molecule(263,80,'H2O',1.21):txt(263,87,'?',48,ink,25))+badge(263,124,k?'H₂O':'查看身份'));
    return [g,['起初，档案注明样品是纯水。','气泡本身只说明出现了气相。','录像中又有小液滴出现。'][v-1]+(k?'这一帧核实为 H₂O。':'组成栏未展开，外观不能代替鉴别。'),
      '水沸腾变为水蒸气，冷凝后仍是水，属于物理变化。只有气泡的记录应补气体成分和原先是否已有。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-3','红豆特写的两栏观察记录','拖动红豆录像看气泡增多。点右侧的两栏，分开记录看见了什么、气体究竟是什么。',[R('画面气泡',0,14,9,'个'),C('记录栏',['现象','身份'])],(v,k)=>{
    const g=halves(ice,sun)+bath(v,1)+barLabel(96,'红豆近景')+proofBox(262,25,1,['看得见的','需核实的'],k,129)+
      badge(262,106,k?'名称未知':v?'气泡 '+v+' 个':'未见小泡',k?ochre:deep,125);
    return [g,k?'没有鉴别记录，不能从圆泡形状认定气体是氧气或二氧化碳。':'本帧豆粒周围可辨认 '+v+' 个气泡。数量是示意读数。',
      '原录像能记录豆粒表面有气泡。汽水中原有气体逸出也会冒泡，形状不说明来源。'];
  });
  drawLab('chemistry.reaction-evidence-differentiate','同样的气泡，不同的来源','点击三份来源资料，逐一比对原样、空白与末样。再切到只看画面，检验能否区分。',[C('核对',['原有空气','新物质 X','来源未查'],1),C('图层',['组成报告','录像'])],(v,k)=>{
    const rows=['原样','空白','末样'],data=[['有空气','无 X','仍是空气'],['无 X','无 X','有 X'],['未查','未查','未查']][v];
    const g=halves(ice,mint)+tap(1,1-k,bath(10)+barLabel(97,k?'录像帧':'组成对照'))+
      r(3,j=>tile(188,31+j*33,50,28,rows[j],deep,paper,13)+tile(240,31+j*33,97,28,k?'未展开':data[j],j===2?gold:paper));
    return [g,k?'三份画面都有泡，不能凭画面区分。':[
      '报告确认只是原有空气逸出、未生成新物质。若检出氮气，氮元素不来自只含氢、氧的纯水。',
      '末样有 X，匹配的原样与空白都没有；另已排除外来混入，这才支持生成新物质。','气体可能早已溶在样品中。还要查气体种类、原先样品和其他可能来源。'][v],
      '冒泡、变色、浑浊或能量变化都应另记。结合对照和独立成分证据，才可判定是否形成新物质。'];
  });
  drawLab('chemistry.co2-visibility-limits','照片中的浑浊与报告中的产物','点两幅液体照片换焦，再点下方鉴别报告。两份档案均已确认新物质，浑浊是否都能拍到？',[C('照片',['甲','乙']),C('资料',['仅照片','加鉴别'])],(v,k)=>{
    const g=halves(ice,sky)+r(2,j=>{const x=97+j*166;
      return tap(0,j,boxBand(x-73,21,146,90,v===j)+flask(x,104,53,j?glass:'#b9c7bc')+(j?'':specks(76,x-26,53,52,47,paper))+pointTag(x,34,charName(j),ink,46))+
        tap(1,1-k,badge(x,125,k?'确认新物质':'展开报告',v===j?jade:blue,119));});
    return [g,(v?'乙图清澈，只能说观察时无可见固体析出。':'甲图能直接展示浑浊。')+(k?'成分鉴定另证实两份均有新物质。':'照片不能直接回答是否有反应。'),
      '有无可见沉淀和有无新物质是两个问题。若选浑浊照片用于展示，选甲。'];
  });
  const duo=(x,y,c1=teal,c2=ochre,h=12)=>bead(x-h*.84,y,h,c1)+bead(x+h*.84,y,h,c2);
  const torn=(x,y,v,col=paper)=>at(x,y,
    p('M-52 -26H-5L-11-7L-1 4L-8 24H-52Z',col,ink)+
    at(v,0,p('M-5 -26H43V24H-8L-1 4L-11-7Z',col,ink),1,v*.25));
  const plate=(x,y,a,spots=0,s=1)=>at(x,y,
    b(-51,-5,54,10,smoke,3,ink,1.3)+at(0,0,b(-1,-5,53,10,smoke,3,ink,1.3)+
      r(spots,j=>d(6+6*j,-1+j%2*3,3,clay)),1,-a),s);
  const fireMark=(x,y,s=1)=>at(x,y,p('M0 0Q-28 -4 0 -47Q28 -4 0 0Z',saffron,ochre)+
    p('M0 0Q-11 -6 0 -25Q11 -6 0 0Z',sun),s);
  drawLab('chemistry.beijing-nine-upper-bj-flow','流程图中的分子跟踪窗','拖动分子间距模型。点两条流程线，分清仍保持组合与前后重新组合，图中只比较两端。',[R('甲的分散度',0,100,52,'%'),C('聚焦',['甲 · 间距','乙 · 重组'])],(v,k)=>{
    const g=r(2,j=>{
      const y=47+j*62;
      return tap(1,j,b(18,y-29,324,58,j===k?mint:ice)+siteTag(38,y,charName(j))+
        (j?duo(88,y)+duo(140,y):molecule(84,y,'H2O',.89)+molecule(134,y,'H2O',.89))+
        arrow([168,y],[196,y])+(j?duo(231,y,teal,teal)+duo(295,y,ochre,ochre):
          molecule(270-21-.26*v,y,'H2O',.89)+molecule(270+21+.26*v,y,'H2O',.89)));
    })+xdrag(291+.26*v,69,.26);
    return [g,k?'下行的双色粒子重新组合成两类同色粒子，乙变为丙和丁。':'上行只是水分子间距变化，向左收拢可表示从水蒸气到液态水。',
      '水蒸气凝结只改变物态。第二份资料中，乙变成丙和丁提供了新物质证据。'];
  });
  drawLab('chemistry.beijing-nine-upper-flame-versus-glow','遮住光亮，还能判断燃烧吗','点一下舞台换场景，再切换明暗模拟相机曝光，追踪独立的物质证据。',[C('画面',['灯泡','燃烧图','锈迹']),R('画面亮度',1,10,8)],(v,k)=>{
    const g=darkSky()+tap(0,(v+1)%3,shade(.24+.076*k,[bulb(98,67,27)+b(84,94,28,22,smoke)+wire([[86,68],[98,81],[110,68]],ink,2),
      fireMark(98,108,1.68)+oval(98,112,38,6,clay),plate(98,84,0,8,1.3)][v]))+
      badge(252,52,['灯丝发光','燃烧发光','生锈无亮光'][v],blue,139)+pointTag(252,102,['未见新物质','有新物质','有新物质'][v],deep,139);
    return [g,['灯丝发光可以没有燃烧。','档案另有燃烧产物记录，光亮本身没有给出物质名称。','缓慢生锈能生成新物质，通常并不发光。'][v]+'显示亮度 '+k+' 档只改变图像。',
      '两幅光亮图共同可见的是发光。不能凭光亮判定燃烧，也不能凭不发光排除化学变化。'];
  });
  drawLab('chemistry.classify-each-stage-with-verified-composition-or-state-evidence','折弯和表面变化分两段看','拖动展柜的阶段标。点鉴别框，区分单纯变暗与已经证实新物质。',[R('阶段',0,2,1),C('第二段资料',['只记变暗','鉴别完整'],1)],(v,k)=>{
    const g=halves(ice,mint)+barLabel(97,['起点','第一段末','第二段末'][v])+plate(100,91,v?41:0,v===2?7:0,1.13)+xdrag(51+46*v,124,46)+
      tap(1,1-k,barLabel(263,'第二段成分报告')+badge(263,71,k?'检出新物质':'尚未鉴别',k?jade:ochre,133)+txt(263,115,k?'已排除混入':'不能只凭变暗',141,ink,14));
    return [g,v===2?(k?'第二段已有新物质及排除混入的记录，支持化学变化。':'只有表面变暗，暂时不能分类。'):v?'第一段是同一片金属弯曲，组成未变。':'用原金属作起点，对每一段分别比较。',
      '原题先物理、后化学。另一组中，水结冰仍是水；只记变暗待判；确认新物质的片段有化学变化依据。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-16','蜡烛图中两条不同的证据线','点火焰上方和蜡液区的圆圈，放大对应的成分资料。拖动观察标记改变蜡液示意范围。',[C('图上区域',['蜡液','产物']),R('蜡液示意宽度',1,5,3)],(v,k)=>{
    const g=darkSky()+b(66,83,75,50,'#fdf0c2')+oval(103,83,38,8,paper)+
      oval(103,84,10+5*k,5,warm,ochre,1)+l(103,82,103,63,oak,3)+fireMark(103,70,.88)+
      lens([94,87],'蜡液',[248,116],0,v)+lens([114,38],'产物',[248,35],1,v)+
      (v?molecule(248,75,'CO2',1.43):badge(248,75,'仍是蜡',blue,111));
    return [g,v?'产物报告确认新生成 CO₂，支持发生化学变化。':'蜡由固态变液态，图示宽度档 '+k+' 不改变物质身份。',
      '同一画面可有多种变化。蜡熔化是物理变化，燃烧另有新产物证据。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-164','二氧化碳四张变化卡','点选一张卡，展开物质去向。把物态和体积的改变，与参与生成新物质的过程并列。',[C('变化',['升华','压缩','形成碳酸','光合作用']),C('时点',['之前','之后'],1)],(v,k)=>{
    const g=halves(ice,mint)+barLabel(97,k?'之后':'之前')+tap(1,1-k,
      (!k||v<2?r(6,i=>molecule(97+(i%3-1)*(v===k?30:49),82+(i<3?-1:1)*(v===k?10:25),'CO2',.47,0,false)):
        v===2?badge(97,79,'H₂CO₃',blue,103):leafBlade(104,114,1.7,-23)+molecule(136,67,'O2',1.1)))+
      proofBox(263,22,0,['干冰升华','气体压缩','形成碳酸','光合作用'],v,139);
    return [g,['固态直接变气态，仍是 CO₂。','体积缩小，仍是 CO₂。','有一部分 CO₂ 与水形成碳酸，出现新物质。','有光照等条件下，植物利用 CO₂ 和水合成有机物，并释放氧气。'][v]+'图标只示意身份与距离。',
      '常温常压下无色是物理性质。四张变化卡中升华和压缩是物理变化，共 2 张。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-18','透明晶体切磨前后','拖动切磨图，比较大块和碎粒。点右侧的鉴别窗，查看外观以外的材料身份。',[R('晶粒分散',0,100,63,'%'),C('身份报告',['待核','仍是金刚石'],1)],(v,k)=>{
    const g=halves(ice,mint)+b(24,24,146,86,deep)+
      r(4,j=>r(5,i=>{const x=97+(i-2)*(18+v*.12),y=68+(j-1.5)*(14+v*.08);return at(x,y,
        polygon([[-9,-7],[9,-7],[9,7],[-9,7]],(i+j)%2?glass:paper,snow,1.1)+l(-9,-7,9,7,smoke,1),1-v*.005,v*.47);}))+
      xdrag(41+v*1.1,127,1.1)+tap(1,1-k,barLabel(263,'鉴别窗')+focus(263,80,31)+
        (k?r(6,j=>atom(...polar([263,80],18,j*60),'C',8)):txt(263,88,'?',43,rasp,23))+txt(263,132,k?'仍是金刚石':'待核实',141));
    return [g,(v?'晶体碎成小粒，外观可能发白。':'起初为大块晶体。')+(k?'档案另确认同一金刚石，切磨属于物理变化。':'缺少身份资料，不能仅据外观下结论。'),
      '金刚石切磨后形状虽变，身份未变。粉末看似白色不能单独证明出现新物质。图中 C 仅表示元素。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-17','三张照片里谁改变了身份','选一种材料拖动进度，先看形状或状态，再读右侧的终点鉴别记录。',[C('照片',['冰融化','纸撕碎','铁生锈']),R('示意进度',0,10,6)],(v,k)=>{
    const g=halves(ice,mint)+barLabel(97,'变化示意')+[
      b(35,113-3*k,124,3*k,pool)+b(69+k*2,54+k*2.9,56-4*k,53-k*5.3,sky,5,blue),
      torn(94,84,2*k),plate(97,83,0,Math.min(8,k),1.18)][v]+
      xdrag(42+11*k,125,11,'',1)+proofBox(263,25,0,['冰 → 液态水','纸 → 纸片','铁 → 出现锈'],v,140)+txt(263,128,v===2?'有新物质':'物质身份未变',132,v===2?ochre:deep,14);
    return [g,['冰和融水都由水分子构成。蒸气冷凝后仍是水也可作同样检查。','纸片变小，仍是原材料。','锈与原金属不同，检验资料确认出现新物质。'][v]+'图中第 '+k+' 格只演示过程。',
      '三例只有铁生锈出现新物质。形状、物态等线索应与身份记录一同看。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-33','把六张变化卡叠在一起','点选打算合并的卡组，拖动统计窗，核对物理变化共有多少张。',[R('已读卡片',1,6,6,'张'),C('突出显示',['只变形','只变物态','有新物质'],1)],(v,k)=>{
    const names=['变形','变形','碎裂','蒸发','凝固','锈蚀'];
    const g=chartBG()+r(6,j=>{const a=j<3?0:j<5?1:2,x=31+50*j;
      return tap(1,a,b(x,31,46,68,j>=v?fog:tints[a],4,k===a?ochre:paper,k===a?2.1:1)+
        (j<v?[plate(x+24,57,42,0,.37),miniDrop([x+23,55],.85),plate(x+23,55,0,7,.39)][a]:'')+
        txt(x+23,90,j<v?names[j]:'未读',44,ink,13));})+xdrag(54+50*(v-1),121,50);
    return [g,'当前 '+Math.min(3,v)+' 张仅变形，'+Math.min(2,Math.max(0,v-3))+' 张仅变物态，合计物理变化 '+Math.min(v,5)+' 张。'+(v===6?'最后一张有新物质。':''),
      '玻璃碎裂只变形，水蒸发只变物态，铁锈蚀有新物质。六张卡中 3 + 2 = 5 张为物理变化。'];
  });
  drawLab('chemistry.mark-an-unchecked-product-identity-as-missing-in-a-change-record','空白栏能算作没有新物质吗','点十个记录格检查身份。拖动已核实数，看“没有发现”和“还没查”两类怎样变化。',[R('确认同一物质',0,8,6,'条'),C('凸显',['同一','有新物质','缺资料'],2)],(v,k)=>{
    const g=halves(ice,mint)+r(10,j=>{const a=j>=8?1:j<v?0:2,x=40+j%5*28,y=50+38*Math.floor(j/5);
      return tap(1,a,d(x,y,13,k===a?gold:tints[a],shades[a],1.1)+txt(x,y+4,['同','新','?'][a],24,ink,13));})+
      proofBox(263,35,1,['同一物质 '+v,'新物质 2','待判 '+(8-v)],k,139)+xdrag(39+v*14.5,123,14.5);
    return [g,'10 条中，同一物质 '+v+' 条，有新物质 2 条，待判 '+(8-v)+' 条。'+['结论需要身份核实。','已独立确认新物质。','不能把缺资料并入“同一”。'][k],
      '原题分成 6、2、2 条。甲已确认同一物质，乙身份栏空着，纵使都没有变色也应留作待查。'];
  });
  drawLab('chemistry.separate-a-color-reversal-from-a-complete-composition-reversal','颜色回去了，成分也回来了吗','拖动观察时针看紫、红、紫三帧。点报告切换两种假设，找出同一照片可以支持的不同解释。',[R('观察时点',1,3,3),C('假设',['未鉴别','前后相同','前后不同'])],(v,k)=>{
    const g=chartBG()+r(3,j=>{const x=82+j*97;
      return tap(0,j+1,boxBand(x-43,24,86,89,j+1===v)+flask(x,98,45,[plum,rasp,plum][j]))+
        tap(1,(k+1)%3,badge(x,42,k&&j!==1?(j===2&&k===2?'成分 B':'成分 A'):'?',blue,72));})+xdrag(82+(v-1)*97,128,97);
    return [g,'第 '+v+' 帧是'+(v===2?'红色':'紫色')+'。'+['照片直接支持颜色恢复，成分还没有数据。','假设鉴别仍为 A，与原颜色相容。','假设末样改为同色的 B，照片仍一样。'][k],
      '首末颜色相同，不能由此推出全部成分恢复。需要同一方法分析前后成分，A、B 是两种假设标签。'];
  });
  drawLab('chemistry.separate-an-observation-line-from-a-product-identity-in-a-metal-record','颜色取样与成分报告','拖动取样圈从灰色移到深色区，再点开独立报告，对比两个表面同样深色的样品。',[R('取样位置',0,100,81,'%'),C('身份记录',['仅照片','报告 P','报告 Q'])],(v,k)=>{
    const x=40+v*1.15;
    const g=halves(ice,mint)+b(24,43,145,52,smoke)+b(97,43,72,52,night,0)+
      r(12,j=>l(28+12*j,45,28+12*j,93,'#ffffff45',1))+l(x,68,x,119,ochre,2)+d(x,68,14,'none',gold,3)+xdrag(x,121,1.15)+
      proofBox(263,24,1,['身份栏为空','确认新物质 P','鉴定为 Q'],k,145)+txt(262,129,v>=50?'中心位于深色区':'中心位于灰色区',147);
    return [g,(v>=50?'取样中心呈深色。':'取样中心呈灰色。')+['仅凭颜色不能指定物质。','这份报告另确认深色区有新物质 P。','另一暗区的报告只说明鉴定为 Q。'][k],
      '现象栏写颜色变暗，身份栏需有对应位置的鉴定资料。两种白色固体是否同一种，也要分别鉴定。'];
  });
  drawLab('chemistry.separate-the-observed-phenomenon-column-from-the-equation-column','符号预期不能替照片填空','切换虚构纸卡的符号与照片。点右栏前后翻页，找出图像被挡住和两份记录相互矛盾的区别。',[C('符号列',['▼ 固体','△ 气体']),C('现象栏',['遮挡','有固体','发光'])],(v,k)=>{
    const g=halves(ice,mint)+tap(0,1-v,barLabel(97,'纸卡图例')+txt(97,90,v?'△':'▼',86,blue,47)+txt(97,125,v?'预期气体':'预期固体',131))+
      tap(1,(k+1)%3,flask(263,126,49,pool)+[b(211,62,105,67,smoke)+r(8,j=>l(214+j*13,65,214+j*13,126,deep,3)),
      r(12,j=>bead(242+j%6*8,120-Math.floor(j/6)*8,4,paper)),bulb(263,89,25)][k]+barLabel(263,['图像遮挡','看见固体','出现亮光'][k]));
    return [g,['没有可判读图像，保留符号预期，不填已观察。',v?'现象与纸卡只写气体不一致，保留冲突并查原记录。':'图像可见固体，但其具体身份还需鉴别。','只观察到发光，不能写出唯一产物化学式。'][k],
      '▼、△ 只按本题虚构图例理解。符号、目击现象和物质鉴别属于不同证据。'];
  });
  drawLab('chemistry.test-what-conserved-total-mass-can-establish-about-new-substances','两台秤都显示二十克','点秤切换甲、乙封闭记录，拖开成分挡片。比较总读数和各成分质量，色条是示意分配。',[R('资料展开',0,100,80,'%'),C('封闭记录',['甲 · 融化','乙 · 转化'])],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+j*166,n=k&&j?8:0;
      return tap(1,1-k,b(x-62,104,124,25,deep)+txt(x,121,'20 g',104,paper,14)+
        b(x-60,56,120,36,pool)+b(x+60-n*6,56,n*6,36,gold,0)+barLabel(x,(j?'末态':'初态')+(k?'乙':'甲'))+
        txt(x,78,k?(j?'原有 + 新物质':'原有物质'):(j?'液态水':'冰'),111,deep,13)+b(x-61+1.22*v,48,122-1.22*v,50,smoke,1));})+
      xdrag(36+v*1.22,73,1.22);
    return [g,'封闭记录前后都是 20 g。'+(v<60?'暂只看秤读数，无法断定有没有新物质。':k?'乙还核实有新物质，原有物质减少。':'甲仍是水，只发生物态变化。'),
      '质量相等不能单独分类。要比较组成记录，甲有物态证据，乙有独立的新物质证据。'];
  });
  drawLab('chemistry.use-unchanged-identity-to-classify-an-irreversible-change-of-shape','把碎片拼回去能否作为分类依据','拖开或合拢两片材料，切换纸、玻璃和陶瓷档案。再看两份能恢复外观的中途记录。',[R('分开距离',0,45,28),C('材料',['纸','玻璃','陶瓷']),C('恢复外观的另例',['甲','乙'])],(v,k,j)=>{
    const g=halves(ice,mint)+barLabel(97,['干纸','玻璃','陶瓷'][k])+torn(78,78,v,[paper,glass,warm][k])+xdrag(101+v,121,1)+
      tap(2,1-j,barLabel(263,'另例 '+charName(j)+' · 中途')+r(3,h=>bead(226+h*37,72,14,j&&h?[jade,blue,orange][h]:jade))+
        badge(263,115,j?'两种新物质':'仍为同种',deep,126));
    return [g,['纸质未变，撕开只改变外形。','记录确认玻璃碎裂后成分不变。','陶瓷难拼回，仍缺新物质证据。'][k]+(j?'另例乙中途检出新物质。':'另例甲各阶段都只有原物质。'),
      '不能恢复原形和能恢复外观都无法单独分类。铝片留下折痕也只说明形变，要追查各时点物质身份。'];
  });
  const foodPack=(x,y,name,c=warm)=>at(x,y,
    b(-16,-42,32,22,c,3,ink,1.3)+b(-26,-28,52,68,c,10,ink,1.3)+b(-19,-45,38,8,deep)+
    b(-21,-10,42,31,paper)+txt(0,10,name,39,ink,13)+l(-20,-16,-20,-4,'#ffffffc2',3));
  drawLab('chemistry.beijing9-lower-daily-acids','把标签拆成产品和成分','点两只瓶子看配料摘录，拖动放大框在水和酸之间移动。这里只列与问题有关的成分。',[R('配料行号',1,2,2),C('商品',['食醋','饮料'])],(v,k)=>{
    const names=['水',k?'碳酸':'醋酸'],y=52+47*(v-1);
    const g=halves(mint,ice)+r(2,j=>tap(1,j,foodPack(60+j*74,78,j?'饮料':'食醋',j?pool:warm)+boxBand(29+j*74,27,62,100,j===k)))+
      r(2,j=>tap(0,j+1,tile(199,34+j*47,101,36,names[j],v===j+1?gold:paper)))+
      vdrag(316,y,47);
    return [g,(k?'饮料':'食醋')+'中含有'+names[v-1]+'。同一商品还有'+names[2-v]+'，不能把成分名当成整瓶产品的化学名称。',
      '食醋里的醋酸只是其中一种成分。饮料含有碳酸，不等于整瓶是纯碳酸。'];
  });
  drawLab('chemistry.classify-familiar-organic-and-inorganic-compounds-with-carbon-containing-exceptions','含碳卡中找出反例','沿化学式拖动检视窗，点右侧展开分类。比较葡萄糖、二氧化碳与碳酸盐，再核对不含碳的另三张。',[R('卡片',1,6,2),C('显示',['元素','分类'],1)],(v,k)=>{
    const i=v-1,f=['C6H12O6','CO2','CaCO3','NaCl','HCl','NaOH'][i],
      name=['葡萄糖','二氧化碳','碳酸钙','氯化钠','氯化氢','氢氧化钠'][i],kind=['有机物','无机 · 氧化物','无机 · 盐','无机 · 盐','无机 · 酸类资料','无机 · 碱'][i];
    const g=chartBG()+r(6,j=>tap(0,j+1,tile(31+50*j,25,46,26,j+1,j===i?gold:paper)))+
      elementRow(106,76,f)+tap(1,1-k,barLabel(255,name+' '+plainFormula(f),150,deep,68)+badge(255,98,k?kind:i<3?'有碳':'无碳',i?blue:jade,140))+
      xdrag(54+50*i,126,50);
    return [g,name+'。'+(i===4?'HCl 是盐酸中的溶质，按本题酸类卡核对。':kind+'。')+(i===1||i===2?'这里有碳，却归无机物。':'物品含多种物质时逐项分类。'),
      '三张含碳卡只有葡萄糖为有机物。CO₂、碳酸盐等归无机物，不能从燃烧产物反推原料类别。'];
  });
  drawLab('chemistry.condiment-component-class','调味品里谁和谁同类','点一项具体配料，查看式中元素和对应类别。切换两种配料清单，比较同一产品里能否兼有两类物质。',[C('行号',['第一项','第二项','第三项']),C('摘录',['糖与盐','复合调味品'])],(v,k)=>{
    const i=[[0,1,2],[2,3,1]][k][v],f=['C12H22O11','NaCl','H2O','C2H4O2'][i],org=i===0||i===3;
    const g=halves(ice,mint)+recorder(28,36,k?['水','醋酸','氯化钠']:['蔗糖','氯化钠','水作对照'],v)+
      tap(1,1-k,barLabel(263,plainFormula(f))+elementRow(263,66,f)+badge(263,121,org?'有机物':'无机物',org?jade:blue,114));
    return [g,['蔗糖','氯化钠','水','醋酸'][i]+'属于'+(org?'有机物。':'无机物。')+(k?'这份配料表同时含两类成分。':'蔗糖和氯化钠都可呈白色晶体，化学类别却不同。'),
      '食糖中的蔗糖是有机物，食盐中的氯化钠是无机盐。混合产品要分别描述具体成分。'];
  });
  drawLab('chemistry.daily-product-component','从用品名称追到酸、碱、盐','点成分卡，沿连线从商品读到具体物质。再切换名称与化学式，核对类别标在谁身上。',[C('生活资料',['食醋','熟石灰','食盐']),C('成分框',['名称','化学式'])],(v,k)=>{
    const name=['醋酸','氢氧化钙','氯化钠'][v],label=['酸','碱','盐'][v];
    const g=chartBG()+proofBox(77,36,0,['食醋','熟石灰','食盐'],v,98)+
      arrow([127,49+28*v],[158,77])+tap(1,1-k,tile(158,56,114,42,k?['CH₃COOH','Ca(OH)₂','NaCl'][v]:name,sun))+
      arrow([273,77],[293,77])+d(311,77,17,deep)+txt(311,82,label,29,paper)+txt(214,123,'具体成分',109,ink,13);
    return [g,'把“'+label+'”标给'+name+'，这是该生活资料中点名的成分。'+(v===0?'食醋作为商品还含水。':'分类应对照具体物质的组成。'),
      '食醋里的醋酸属于酸。熟石灰的主要成分氢氧化钙属于碱，氯化钠属于盐。'];
  });
  drawLab('chemistry.separate-familiar-name-and-formula-card','翻开“食用碱”和“柠檬酸”的配料面','点包装切换商品，拖动标签露出成分。分清商品俗称、主要成分与整份样品。',[R('翻开标签',0,100,74,'%'),C('包装',['食用碱','果汁'])],(v,k)=>{
    const g=halves(mint,sun)+tap(1,1-k,k?foodPack(97,77,'果汁',gold):
      polygon([[60,36],[132,36],[143,125],[51,125]],paper,blue)+badge(97,77,'食用碱'))+
      r(3,j=>tile(190,23+j*28,146,26,(k?['水','糖','柠檬酸']:['主要成分','Na₂CO₃','归入盐类'])[j],paper))+
      b(190+v*1.46,23,146-v*1.46,83,smoke,1)+xdrag(190+v*1.46,122,1.46);
    return [g,v<51?'名称只给了线索，把标签继续向右展开。':k?'水、糖和柠檬酸同时列出，整瓶是混合物。':'配料说明主要成分为碳酸钠。俗称带“碱”，碳酸钠仍属盐。',
      '食品名称不等同于化学类别。果汁可含柠檬酸，但不能说整瓶是纯柠檬酸。'];
  });
  drawLab('chemistry.nutrition-organic-inorganic','整理六张营养物质卡','拖动收纳进度，将六张卡依次归到化学类别。点标签，检查为什么水应单独移出有机物组。',[R('已整理',0,6,4,'张'),C('重点',['无机物','有机物'])],(v,k)=>{
    const names=['油脂','水','蛋白质','糖类','矿物质','维生素'],order=[2,0,3,4,1,5];
    const g=chartBG()+r(2,j=>tap(1,j,tile(27+107*j,23,j?199:103,28,j?'有机物':'无机物',k===j?gold:paper)))+
      r(6,j=>{const i=j<v?order[j]:j;
        return tap(1,+!([1,4].includes(j)),tile(27+i*51,56+(j<v?0:39),49,30,names[j],j<v?(i<2?sky:mint):paper,ink,13));})+
      xdrag(43+v*45,131,45);
    return [g,'整理 '+v+' 张，已归无机类 '+[1,4].filter(i=>i<v).length+' 张。'+(k?'糖类、油脂、蛋白质、维生素归有机类。':'水和矿物质归无机类。'),
      '油脂、水、蛋白质、糖类四张中，应移出水。化学类别与营养作用是两个不同问题。'];
  });
  drawLab('chemistry.beijing9-lower-ore','从矿石展牌追到元素形式','点赤铁矿和含铜矿石，切换成分证据，比较矿物标签只写含某元素时还缺什么。',[C('档案',['赤铁矿','含铜矿石']),C('放大',['元素','形式'],1)],(v,k)=>{
    const g=halves(sun,ice)+tap(0,1-v,pebble(96,79,1.65)+specks(20,68,63,50,28,v?jade:clay)+
      barLabel(97,v?'含铜矿石':'赤铁矿'))+tap(1,1-k,barLabel(263,k?'存在形式':'元素')+
        (k?(v?txt(263,90,'成分未写',131):elementRow(263,64,'Fe2O3')):atom(263,76,v?'Cu':'Fe',20))+
        badge(263,122,k?v?'待核实':'Fe₂O₃':v?'铜元素':'铁元素'));
    return [g,v?'只知道含铜，还不能确定铜的存在形式，更不能标成纯铜。':'主要成分 Fe₂O₃ 中铁和氧组成化合物，铁以化合态存在。式中铁、氧原子数之比为 2∶3。',
      '元素检出、元素存在形式、展品是否为纯净物，必须逐层核对。'];
  });
  drawLab('chemistry.beijing9-lower-marine-life','海边三件标本要查三种资料','点贝壳、海带或珊瑚，比较成分、产量和生态记录。拖动贝壳成分示意图，看主成分与全部成分的区别。',[R('碳酸钙示意占比',65,99,89,'%'),C('标本',['贝壳','海带','珊瑚'])],(v,k)=>{
    const g=b(17,17,326,122,glass)+b(17,89,326,50,sand)+
      tap(1,0,at(73,84,p('M0 0Q-68-53 0-56Q68-53 0 0',paper,clay,1.8)+r(7,i=>seg([0,0],polar([0,-24],31,-154+22*i),clay,1.4))))+
      tap(1,1,r(4,j=>leafBlade(161+j*9,87,1.8+j%2*.3,-41+23*j)))+
      tap(1,2,r(4,j=>wire([[273+j*5,87],[274+j*5,73],[246+j*24,51],[240+j*25,37]],rasp,7)+l(246+j*24,51,254+j*24,38,rasp,5)))+
      r(3,j=>tap(1,j,tile(26+106*j,87,97,24,['看成分','年产量','生态记录'][j],k===j?gold:paper)))+
      b(36,121,280,10,smoke)+b(36,121,2.8*v,10,jade)+xdrag(36+2.8*v,126,2.8);
    return [g,['假设贝壳中碳酸钙占 '+v+'%，其余仍有 '+(100-v)+'%。条形仅用于解释“主要”。','海带年产量是产出记录，不能直接代表珊瑚生长。','要看珊瑚的生长、覆盖等同口径生态记录。'][k],
      '“主要成分”允许其他成分存在，题目没有提供实际占比。海带产量变化不能替代珊瑚生态资料。'];
  });
  drawLab('chemistry.beijing-nine-upper-water-questions','同一条河的水和水分子','沿水道拖动样点，分别点开检出栏和水分子栏。同一种纯水的组成与具体河水样品的检测值要分开。',[R('样点',1,2,1),C('问题',['样品记录','水的组成'])],(v,k)=>{
    const A=[[59,71],[141,71]];
    const g=halves(lime,ice)+stroked('M29 41Q64 98 95 73T162 104',river,22)+tree(74,45,.5)+
      r(2,i=>tap(0,i+1,pin(...A[i],charName(i))))+xdrag(A[v-1][0],113,82)+
      tap(1,1-k,barLabel(263,k?'水这种物质':charName(v-1)+' 样品')+
        (k?molecule(263,78,'H2O',1.7):badge(263,78,v===1?'检出钙离子':'未检出钙离子',deep,138))+
        txt(263,126,k?'氢元素和氧元素':'地点与时刻有关',141,ink,13));
    return [g,k?'H₂O 说明水由氢、氧元素组成。取样点改变，不会改变水分子的组成。':'两份样品在钙离子检测中的结果不同。未检出只限本次方法与样品。',
      '问河中悬浮物含量要给出取样地点、时间和检测方法。问水的元素组成不需要指定某条河。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-61','透明水样里有溶解盐吗','在水样中增加成对的钠离子和氯离子标记，点图切换外观与成分放大图。标记只表示类别。',[R('正负离子组数',0,3,2,'组'),C('模式',['外观','成分'],1)],(v,k)=>{
    const g=halves(ice,mint)+tap(1,1-k,flask(97,108,49,glass)+barLabel(97,'外观透明')+
      (k?beadCloud(263,38,6,'H2O',3,.69,46)+r(v,i=>badge(217+46*i,97,'Na⁺',violet,43)+badge(217+46*i,122,'Cl⁻',jade,43)):
        badge(263,72,'成分未展开',deep,130)))+xdrag(39+v*38,126,38);
    return [g,k?(v?'示意中水分子外还有溶解盐形成的离子，属于混合物。':'此模型设定只有水。真实样品还要排查其他成分。'):'看起来透明也可能含溶解盐，先展开成分图。',
      '含溶解盐的河水是混合物。每组正负离子只表示数量比，不表示溶液中存在成对的分子。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-38','读量筒前后差，分母用哪个体积','拖动气体末刻度。点两张原题卡核对差值和占比。仅第二张给定温压相同且仅氧气全部移出。',[R('体积减少量',0,75,52,'毫升'),C('初读数',['250 mL','150 mL'])],(v,k)=>{
    const a=k?150:250,before=a-v;
    const g=chartBG()+r(2,j=>{const x=89+j*182,w=j?before:a;
      return tap(0,k?30:52,b(x-29,27,58,94,paper,5,ink,1.3)+b(x-27,29,54,w*.36,pool)+
        r(11,i=>l(x+14,29+i*9,x+28,29+i*9,ink,1))+txt(x,136,(j?'末 ':'初 ')+w+' mL',92,deep,13));})+
        badge(180,51,'差 '+v,deep,79)+arrow([133,92],[225,92])+vdrag(232,29+.36*before,-.36);
    return [g,a+' − '+before+' = '+v+' mL，占原体积 '+fmt(100*v/a)+'%。'+(k?'在给定假设下可估计原氧气比例。':'缺少成分条件时只报告体积差。'),
      '250 到 198 减少 52 mL；150 到 120 减少 30 mL，在题给条件下 30 ÷ 150 = 20%。'];
  });
  drawLab('chemistry.separate-distillation','追踪盐水中水分子的去向','拖动分子标记沿示意箭头移动，比较蒸气和冷凝液。点卡片另查同压沸点差，图不表示实际装置。',[R('分子行程',0,100,55,'%'),C('对照',['分离原理','另题沸点'])],(v,k)=>{
    const x=52+2.55*v,y=82-40*sin(v*1.8);
    const g=chartBG()+b(27,75,82,47,pool)+badge(67,107,'Na⁺  Cl⁻',blue,76)+b(253,75,78,47,glass)+
      stroked('M52 82 Q180 0 307 82',jade,2.2)+tap(1,1-k,badge(180,117,k?'100 − 78 = 22 ℃':'蒸气 → 冷凝',deep,136))+
      txt(292,114,'水为主',69,deep,13)+xdrag(x,y+26,2.55)+drag(0,molecule(x,y,'H2O',1.15),2.55);
    return [g,(v<16?'起点有水分子和盐的离子。':v<84?'水较易挥发，盐主要留在原处。':'蒸气冷凝为液态水，所得液体的纯度需另查。')+(k?'另一题同压沸点相差 22 ℃。':'普通过滤不能截留已溶解的盐离子。'),
      '利用挥发性差异回收水，选蒸馏。液体以较易挥发的成分为主，不等于已证实只含该成分。'];
  });
  const cloudy=(x,y,n,c=pool,h=48)=>flask(x,y,h,c)+r(n,i=>d(x-23+46*((i*13)%31)/31,y-4-(i*19+i*i*.73)%(h-8),1.8,clay));
  drawLab('chemistry.beijing9-lower-target','一条 pH 读数能覆盖哪些目标','拖动常温水样的 pH，点“偏酸”和“污染物”两种结论。看看哪一栏能由当前记录更新。',[R('模拟 pH',3,10,6,'',.1),C('目标',['酸碱性','污染物'])],(v,k)=>{
    const g=chartBG()+phScale(101)+phIndex(v,101)+r(2,j=>tap(1,j,tile(34+j*151,21,141,35,j?'污染物未测':'pH '+v+' · '+phType(v),k===j?gold:paper)));
    return [g,k?'没有各污染物的独立检测记录。即使 pH 接近 7，也不能推出污染物全部消失。':'常温记录为 pH '+v+'，呈'+phType(v)+'，'+(v<7?'支持偏酸判断。':'不支持偏酸描述。'),
      '要查同一批样品的 pH 核实偏酸描述。酸碱性只是一项指标。'];
  });
  drawLab('chemistry.evaluate-a-model-water-filter-by-paired-inlet-and-outlet-measurements','四张进出水记录，差值要在同一行算','点不同的进出水对照卡。点样品核对时点，同源、同时、同方法才适合检验装置效果。样品只作资料研究。',[C('记录',['乙 24','甲 18','乙 16','缺一项']),C('时点',['同步','延时'])],(v,k)=>{
    const a=[24,18,16,23][v],z=[6,7,8,null][v];
    const g=halves(sky,mint)+r(2,j=>{const x=97+j*166,n=j?z:a;
      return tap(1,1-k,(n===null?txt(x,77,'?',92,ink,36):cloudy(x,108,n))+
        barLabel(x,(j?'出水 ':'进水 ')+(n??'缺记录'))+txt(x,131,k&&j?'后来才读':'同一时段',134,deep,13));});
    return [g,z===null?'乙缺出水值，不能借用甲的 5。':(k?'出水延时，原水静置也可能变清。需另有同时段未处理样。':'本行浑浊指标 '+a+' − '+z+' = '+(a-z)+' 个单位。')+'只说明这一项指标。',
      '乙 24 到 6 降 18。另一表中甲 18 到 7 降 11，乙 16 到 8 降 8。流量、溶解成分等另查，不据此推断饮用条件。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-64','褪色的水样和空着的盐分栏','拖动右杯颜色，比较色阶。点盐分报告查看现有证据；色块仅代表颜色深浅。',[R('末态色阶',0,8,2,'级'),C('显示',['颜色','盐分栏'])],(v,k)=>{
    const cols=['#e7f6fb','#d6ebee','#cbdbe8','#b09cd1','#997ac7','#825eb4','#73459b','#603480','#52216a'];
    const g=chartBG()+r(2,j=>tap(1,1-k,flask(83+191*j,126,57,cols[j?v:8])+barLabel(83+191*j,k?'盐分 · 未测':'色阶 '+(j?v:8),110)))+
      r(9,j=>tap(0,j,b(151,115-j*10,31,10,cols[j],0)))+vdrag(201,120-v*10,-10);
    return [g,k?'只给除色记录，缺少盐分数据，不能排名除盐效果。':'颜色由第 8 级到第 '+v+' 级，'+(v<8?'颜色变浅。':'本次没有变浅。')+'色阶差不换算成浓度差。',
      '活性炭吸附资料中的颜色变化能直接回答颜色指标。除盐、其他成分需要各自的数据。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-67','总用水上升，单件耗水也会上升吗','拖动产出基准切换总量和每百件，点两组资料轮换。每格小方块代表 100 件。',[C('记录',['两家工厂','新旧工艺'],1),R('显示口径',0,1,0)],(v,k)=>{
    const count=v?[2,3]:[1,1],water=v?[14,15]:[6,4],a=water.map((x,i)=>k?x/count[i]:x);
    const g=bars(a,v?['旧','新']:['甲','乙'],{max:16,hi:165,paint:j=>shades[j]}).g+
      tap(0,1-v,b(180,19,160,81,ice)+r(2,j=>r(k?1:count[j],i=>tile(191+46*i,22+31*j,43,28,'100',tints[j]))))+
      txt(263,130,k?'每百件 · 吨':'合计 · 吨',137)+xdrag(170+90*k,95,90,'',1);
    return [g,(k?'每百件':'总量')+'分别用水 '+a[0]+'、'+a[1]+' 吨。'+(k?'每百件相差 '+(a[0]-a[1])+' 吨。':v?'产出数量不同，先统一分母。':'两厂都按百件统计，可直接比较。'),
      '甲乙相差 2 吨。旧工艺 14 ÷ 2 = 7，新工艺 15 ÷ 3 = 5，新工艺每百件也少 2 吨。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-68','回到同一个河流断面读数','拖动末次记录，点下游另一断面。看看一张工程照片或异地读数为什么不能替代同地前后值。',[R('末次浓度',0,30,9,'毫克每升'),C('末次断面',['原位','下游'])],(v,k)=>{
    const g=shortMap(17,18,155,120)+r(2,j=>tap(1,j,pin(50+88*j,87+j*5,charName(j))+d(50+88*j,66+j*5,14,'none',j===k?gold:paper,2.4)))+
      bars([24,v],['初次甲','末次'+charName(k)],{max:30,lo:213,hi:315,paint:j=>shades[j]}).g+vdrag(330,113-2.6*v,-2.6);
    return [g,k?'末次取自下游，不是甲断面的前后对照。':'同断面读数由 24 到 '+v+' mg/L，'+(v<=24?'下降量为 '+(24-v):'上升 '+(v-24))+' mg/L。',
      '24 − 9 = 15 mg/L。核对治理成效要查同断面同一指标的可比前后值，工程照片不能替代。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-69','泥粒与颜色两道目标','点前后照片切换时点，再换目标条件。两份方案起点相同，颜色和泥粒要分别比较。',[C('净化目标',['只看泥粒','两项都降'],1),C('资料',['原样','处理后'],1)],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{
      const x=97+166*j,pass=!v||j;
      return tap(1,1-k,barLabel(x,'方案 '+charName(j))+cloudy(x,108,k?3:18,k&&j?glass:warm)+
        badge(x,124,k?pass?'符合目标':'只降泥粒':'起点相同',k&&!pass?ochre:jade,128));});
    return [g,(k?'两杯的泥粒都减少，仅乙颜色也变浅。':'初样含相同数量的泥粒标记，颜色相同。')+(v?'两项都要改善，只有乙符合。':'只看悬浮泥沙，两个方案都符合。'),
      '泥沙看悬浮物指标。甲只降泥粒、乙两项都降，若要求两项同时改善，达标 1 个。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-76','把两份净水模型的进水对齐','拖动乙杯液面至相同体积，点杯子切换原水批次。两个模型材料始终不同。',[R('乙的体积',150,350,250,'毫升',25),C('原水',['同批同浊度','乙另取'])],(v,k)=>{
    const g=halves(ice,sky)+r(2,j=>{const x=97+166*j,h=j?v:300;
      return tap(1,1-k,cloudy(x,105,k&&j?18:9,pool,h*.165)+barLabel(x,(j?'乙 ':'甲 ')+h+' mL')+
        r(6,i=>bead(x-34+i*13,124,j?6:5,j?clay:grey)));})+l(38,55.5,323,55.5,jade,1.3,'4 3')+vdrag(315,105-v*.165,-.165);
    return [g,(v===300&&!k?'两组都为 300 mL，批次和浑浊度相同，只有材料类别不同。':'材料外还改变了'+[v!==300?'水量':'',k?'原水条件':''].filter(Boolean).join('和')+'，效果差别不能单独归因给材料。'),
      '应选同批等量原水、相同测量方法。题给两组只改变 1 项因素，才适合比较材料。'];
  });
  drawLab('chemistry.limit-a-water-quality-summary-to-the-independently-recorded-indicators','水质报告中哪一列可以连线','点指标栏核对前后读数。切换记录，分清指标下降、缺测和标签修复三类信息。',[C('记录',['甲样','另一表']),C('栏目',['颗粒','其他指标','标签'])],(v,k)=>{
    const up=v&&k===1,known=!k||up,label=k===2&&v;
    const g=halves(ice,mint)+recorder(28,35,['颗粒指数',v?'指标 Q':'有机指标','标签资料'],k,1)+
      tap(0,1-v,barLabel(263,known?'初期 → 末期':label?'记录质量':'资料不足')+
        (known?arrow([212,up?99:66],[310,up?66:99])+badge(263,122,k?'上升':v?'下降':'70 → 20',up?ochre:jade,127):
         badge(263,84,label?'恢复完整':'没有可比值',deep,127)));
    return [g,known?(k?'Q 上升，与颗粒下降方向不同。':v?'颗粒下降，另一指标 Q 上升。':'颗粒指数从 70 降到 20，下降 50。'):label?'标签完整度属于记录质量，不是水质指标。':'该栏无可比读数，不能从颗粒下降补写结论。',
      '分别报告每项的变化。没有测量写未知，Q 上升要保留，标签恢复另记。箭头只示方向。'];
  });
  drawLab('chemistry.soil-structure-evidence','土壤酸碱和结构两条线','拖动 pH 末值。点土块切换两种假设的紧实程度，看看同一 pH 下土粒间隙是否只能有一种画法。',[R('第二期 pH',5,7,5.8,'',.1),C('结构假设',['较松','紧实'])],(v,k)=>{
    const g=halves(sun,ice)+tap(1,1-k,barLabel(97,'结构假设')+r(20,j=>bead(97+(j%5-2)*(k?18:26),87+(Math.floor(j/5)-1.5)*(k?17:22),8,j%3?clay:oak)))+
      bars([6.8,v],['初期','二期'],{min:5,max:7,lo:215,hi:335,paint:j=>shades[j]}).g+vdrag(331,113-(v-5)*39,-39);
    return [g,'同地块 pH 从 6.8 到 '+v+'，'+(v<6.8?'酸性增强。':v===6.8?'该指标未变。':'酸性减弱。')+'紧实程度是另一种证据，左图只是假设。',
      '6.8 降至 5.8 最直接说明酸性增强。若要判断板结，还要看同条件下两期土壤紧实程度。'];
  });
  // The in-graph window is inclusive in both directions. A point on either
  // edge meets that criterion even when it fails the other one.
  const gateMap=(a,gate1,gate2,reverse,index,art,xName,yName)=>{
    const X=m=>50+m*14,Y=n=>120-n*9,pass=([m,n])=>(reverse?m<=gate1:m>=gate1)&&n>=gate2;
    const x=X(gate1),y=Y(gate2);
    return b(17,17,197,122,ice)+b(reverse?50:x,30,reverse?x-50:190-x,y-30,'#a4d8ae98',0)+
      r(6,i=>l(50,Y(i*2),190,Y(i*2),smoke,.7)+l(X(i*2),30,X(i*2),120,smoke,.7))+
      wire([[50,30],[50,120],[190,120]],ink,1.6)+l(x,30,x,120,teal,1.8,'4 2')+l(50,y,190,y,teal,1.8,'4 2')+
      r(a.length,j=>tap(2,j,siteTag(X(a[j][0]),Y(a[j][1]),charName(j),pass(a[j])?jade:clay)+
        (index===j?d(X(a[j][0]),Y(a[j][1]),13,'none',ochre,2.2):'')))+
      xdrag(x,128,14)+vdrag(35,y,reverse?-.09:-9,'',1)+b(218,17,125,122,mint)+art+
      badge(280,75,xName,deep,110)+badge(280,102,yName,blue,110)+txt(280,131,'符合 '+a.filter(pass).length+' 份',112,ink,13);
  };
  drawLab('chemistry.hujiao-nine-upper-folio-11','光纤材料的双门槛','点四条档案的坐标点。横向拖动损耗上限，纵向拖动弯曲次数的下限，绿色范围内含边界。横轴每大格为损耗 2，纵轴一大格为 200 次。',[R('损耗上限',1,6,3),R('最低弯曲次数',200,800,500,'次',100),C('样本',['甲','乙','丙','丁'],2)],(v,k,z)=>{
    const a=[[5,2],[4,7],[2,6],[2,3]],[m,n]=a[z],yes=a.flatMap(([x,y],j)=>x<=v&&100*y>=k?[charName(j)]:[]).join('、');
    const art=stroked('M235 40C269 84 288 4 326 43',blue,10)+stroked('M235 40C269 84 288 4 326 43',gold,3)+d(235,40,7,gold)+d(326,43,7-m*.65,gold);
    const g=gateMap(a,v,k/100,true,z,art,'损耗 '+m,'弯曲 '+100*n+' 次');
    return [g,charName(z)+'损耗 '+m+'、弯曲 '+100*n+' 次。损耗不超过 '+v+' 且弯曲至少 '+k+' 次的有 '+(yes||'零份')+'。',
      '传光应看损耗，还需满足弯曲要求。原题上限 3、下限 500 次，只有丙的 2 和 600 次同时符合。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-181','钢轨表面的磨损和承重要求','点图中材料。横向拖承重下限，纵向拖耐磨下限，比较落在右上绿色区域内的档案。边界计入，网格每大格 2 分。',[R('承重下限',4,10,8),R('耐磨下限',4,10,7),C('材料',['甲','乙','丙','丁'],1)],(v,k,z)=>{
    const a=[[9,6],[9,8],[7,9],[6,6]],[m,n]=a[z],yes=a.flatMap(([x,y],j)=>x>=v&&y>=k?[charName(j)]:[]);
    const art=l(230,54,332,54,night,6)+d(273,36,15,smoke,ink,2)+d(273,36,6,paper,ink,1.2)+arrow([301,36],[325,36],ochre);
    return [gateMap(a,v,k,false,z,art,'承重 '+m,'耐磨 '+n),charName(z)+'承重 '+m+' 分、耐磨 '+n+' 分。两项分别至少 '+v+' 和 '+k+' 分时，符合者为 '+(yes.join('、')||'零份')+'。',
      '钢轨表面反复摩擦，应关注耐磨性。原门槛为承重至少 8、耐磨至少 7。乙为 9 和 8，符合两项要求。'];
  });
  drawLab('chemistry.beijing9-lower-hardness','硬度尺不能代替密度表','沿同一硬度尺移动对照标。点飞机图和硬度尺，比较选材时所需的证据。',[R('硬度对照标',1,7,4),C('用途',['比硬度','选轻强板材'])],(v,k)=>{
    const g=chartBG()+tap(1,1-k,plane(284,47,1.21,1)+badge(116,35,k?'密度、强度未给':'同一硬度标尺',deep,154))+
      l(49,90,307,90,ink,2)+r(7,j=>tap(0,j+1,l(49+j*43,85,49+j*43,95,ink,1.5)+txt(49+j*43,113,j+1,32,ink,12)))+
      badge(135,69,'铜',blue,57)+badge(221,69,'青铜',jade,67)+xdrag(49+(v-1)*43,130,43);
    return [g,k?'硬度不能单独证明既轻又强。还缺密度与强度记录。':'铜 3、该青铜 5。硬度至少为 '+v+' 时，'+(v<=3?'两者都满足。':v<=5?'仅这份青铜满足。':'两者都不满足。'),
      '同一标尺上该青铜更硬。不能把硬度值当成强度值，也不能据此判断质量。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-189','一根细导线需要两种性质','点选材料查看同条件导电记录，拖动示意图看线材拉长时会不会出现断点。只演示材料档案。',[C('材料',['甲','乙','丙'],2),R('拉丝示意',0,100,68,'%')],(v,k)=>{
    const x=95+2.12*k,short=v===2&&k>54;
    const g=chartBG()+tap(0,(v+1)%3,badge(101,37,v?'有导电记录':'绝缘',v?jade:ochre,135)+
      badge(252,37,v===2?'易断':'易拉丝',blue,123))+d(59,86,21,clay,ink,1.2)+d(59,86,9,sky,ink,1)+
      l(62,86,short?167:x,86,clay,9-.065*k)+(short?l(184,86,x,86,clay,5):'')+xdrag(x,86,2.12,'',1)+
      txt(180,128,['只易拉丝','导电且易拉丝','导电但易断'][v],231);
    return [g,'当前示意 '+k+'%。'+['甲能拉丝，但不能作为导电芯材。','乙的两种性质都满足。','丙有导电能力，却不适合拉成连续细线。'][v],
      '导电性查同条件测试值。选细导线还要易拉丝，三份中选乙。图中断点不表示真实强度或断裂阈值。'];
  });
  drawLab('chemistry.keep-observed-metal-properties-and-reference-ratios-separate','银的参照改了，铜的密度会变吗','拖动银的参照值，三根导电性相对柱同比缩放。点材料读密度和对应门槛。甲是另一道换算题。',[R('银的参照',50,100,100,'',5),C('资料',['铜','铝','甲'])],(v,k)=>{
    const n=[99,61,64],a=n.map(m=>m*v/100),labels=['铜','铝','甲'];
    const g=bars(a,labels,{max:100,lo:43,hi:204,on:1,paint:j=>k===j?jade:pool}).g+
      l(43,113-.468*v,204,113-.468*v,ochre,2,'5 3')+vdrag(215,113-.78*v,-.78)+
      b(230,18,109,118,mint)+barLabel(284,'银 '+v,94)+txt(284,68,'密度',98,ink,13)+
      badge(284,88,['9.0 g/cm³','2.7 g/cm³','未列'][k],deep,102)+txt(284,125,'门槛 '+fmt(.6*v),106,ink,13);
    return [g,labels[k]+'的相对数是 '+fmt(a[k])+'，门槛也要按比例改为 '+fmt(.6*v)+'。改参照不改变实际导电本领和密度。',
      '银为 100 时铜 99、铝 61，均达到 60。等体积时铝密度小，质量较小。银改为 50 时，甲从 64 改记 32。'];
  });
  drawLab('chemistry.metal-unit-evidence-map','同一块金属的两页索引','拖动观察窗从光泽移向锈斑。点目录核对选材问题应该去哪一节查证。',[R('镜头位置',0,100,79,'%'),C('查阅',['第 6.1 节','第 22 页起'],1)],(v,k)=>{
    const x=39+v*1.14;
    const g=halves(ice,mint)+b(25,39,145,63,smoke,4,deep,1.3)+
      r(4,j=>l(33+j*14,84,54+j*14,48,paper,2))+r(14,j=>d(111+j*17%55,52+j*13%42,4+j%4,clay))+
      d(x,72,20,'#ffffff22',ochre,2)+xdrag(x,122,1.14)+proofBox(263,35,1,['金属物理性质','金属腐蚀'],k,139)+txt(263,120,k?'查锈蚀记录':'查导电和密度',138);
    return [g,(v<57?'左边示意金属光泽。':'右边是表面锈斑示意。')+(k?'腐蚀和防护问题查第 22 页起的对应内容。':'导电、密度等查 6.1 节的物性资料。'),
      '题给目录中物理性质与腐蚀分属不同资料。不能凭光泽或密度表判断耐腐蚀性。'];
  });
  drawLab('chemistry.beijing9-lower-warming','温度升高几度，最高温持续多久','拖温度计读数。点右图切换峰值和两条假想温度曲线，比较峰值相同的记录，曲线不对应实物性能。',[R('末温',20,50,42,'℃'),C('第二份资料',['仅峰值','随时间记录'],1)],(v,k)=>{
    const Y=n=>117-(n-20)*2.7,g=halves(ice,mint)+b(53,27,15,91,paper,7,ink,1.4)+
      b(57,Y(v),7,120-Y(v),rasp,2)+d(60,121,11,rasp,ink,1.3)+vdrag(83,Y(v),-2.7)+
      badge(136,55,v+' ℃',deep,72)+txt(133,112,'起初 20 ℃',77,ink,13)+tap(1,1-k,barLabel(263,'示例 · 同峰值')+
        wire([[197,49],[197,116],[326,116]],ink,1.5)+
        (k?wire([[198,115],[234,62],[265,106],[321,112]],blue,3)+wire([[198,115],[220,62],[282,62],[320,111]],rasp,3):
          d(222,62,5,rasp)+d(237,62,5,blue))+txt(260,133,'时间 →',104,ink,12));
    return [g,'温度变化为 '+v+' − 20 = '+(v-20)+' ℃。'+(k?'右图两条曲线最高温相同，保持较高温度的时长却不同。':'仅凭最高温无法比较保温时间。'),
      '20 ℃ 到 42 ℃ 升高 22 ℃。温度变化不直接等于放出的热量。比较持续时间还需要随时间的记录。'];
  });
  drawLab('chemistry.compare-tabulated-boiling-points-under-matching-pressure','98 ℃ 和表中 100 ℃ 能直接比较吗','拖动读数线，点压强和纯度记录。比较条件改变时，不自动把差值归结为某一种原因。',[R('水样沸点记录',94,104,98,'℃'),C('条件',['都未核','只核压强','同压纯水'])],(v,k)=>{
    const Y=n=>123-8.7*(n-94),g=halves(ice,mint)+
      r(6,j=>l(53,123-j*17.4,163,123-j*17.4,smoke,1)+txt(34,127-j*17.4,94+2*j,29,ink,12))+
      l(53,Y(100),164,Y(100),jade,3)+l(53,Y(v),163,Y(v),rasp,2,'4 2')+vdrag(129,Y(v),-8.7)+
      proofBox(263,26,1,['条件不详','压强已对齐','同压 · 已核纯度'],k,140)+txt(263,129,'示例 '+v+' ℃',139);
    return [g,'与标准大气压下纯水的表值相差 '+Math.abs(100-v)+' ℃。'+['压强、纯度均未核。','还要查样品纯度。',v===100?'示例读数与表值一致。':'若两项已匹配，仍有差别要复核测量与记录。'][k],
      '只写 98 ℃ 尚不能直接比较。两种纯液体应取甲表中同一压强下的两个数，温标也要相同。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-179','合金和成分金属差多少度','拖动合金卡片读数，上移至成分金属上方构造假想反例。点压强标签，核对能不能直接比较。',[R('合金卡',520,720,580,'℃',10),C('压强',['相同','不一致'])],(v,k)=>{
    const g=chartBG()+r(11,i=>l(43+27*i,87,43+27*i,96,ink,1.2)+(i%2?'':txt(43+27*i,115,520+20*i,45,ink,12)))+
      b(43,71,1.35*(v-520),12,pool)+l(232,49,232,103,clay,2,'3 2')+xdrag(43+1.35*(v-520),75,1.35)+
      tap(1,1-k,badge(98,34,k?'压强不一致':'同压强',k?clay:deep,116))+tap(0,580,badge(255,34,'回原题 580 ℃',blue,136))+
      txt(228,133,'成分金属 660 ℃',162,clay,13);
    return [g,k?'压强条件不一致，先找同压强记录。':(v===580?'原题。':'假设数据。')+'合金熔点 '+v+' ℃，比 660 ℃ '+(v===660?'没有差别':(v<660?'低 ':'高 ')+Math.abs(v-660)+' ℃')+'。',
      '同压下 660 − 580 = 80 ℃。这两项数据只能支持特定材料的比较，不能推出所有合金的熔点规律。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-184','在时间轴上数锈点','拖动两个已有观察时点，点右侧的两条记录，区分同样多的锈点与同样长的观察时间。',[R('查看哪次',1,2,1),C('对照',['甲 7 天','乙 3 天'])],(v,k)=>{
    const n=v===1?3:8;
    const g=halves(sky,ice)+barLabel(97,'第 '+(v===1?2:5)+' 天 · '+n+' 处')+
      b(31,46,132,60,smoke,4,ink,1.4)+r(n,j=>bead(48+(j%4)*32,61+29*Math.floor(j/4),7,clay))+
      xdrag(49+92*(v-1),125,92)+proofBox(262,31,1,['甲 · 第 7 天','乙 · 第 3 天'],k,139)+
      r(7,i=>b(197+19*i,99,17,25,i<(k?3:7)?jade:paper));
    return [g,'同一铁片第 '+(v===1?2:5)+' 天有 '+n+' 处锈点。右侧另例的观察时长为 '+(k?3:7)+' 天，需与另一份对齐。',
      '第 2 天 3 处、第 5 天 8 处，增加 5 处。两份记录即使锈点数相同，观察天数不等也不能说同期表现相同。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-187','月报损下降等于寿命变长吗','点金属件改变维护后的报损数。切换寿命栏，看看需要用什么时间资料补证。',[R('维护后月报损',0,14,9,'件'),C('核对',['报损','使用寿命'])],(v,k)=>{
    const g=chartBG()+r(2,j=>r(7,i=>{const n=1+j*7+i,x=44+i*45,y=42+36*j;
      return tap(0,n===v?v-1:n,d(x,y,14,n<=v?clay:smoke,deep,1.2)+d(x,y,5,paper,ink,1.2));}))+
      tap(1,1-k,badge(180,117,k?'更换间隔 · 未列':'原 14 件 → 现 '+v+' 件',k?ochre:deep,223));
    return [g,'原每月 14 件，现 '+v+' 件，少 '+(14-v)+' 件。'+(k?'还需查相同环境下各件的更换间隔。':'这是每月报损统计，不能直接当成平均使用寿命。'),
      '原题每月少 14 − 9 = 5 件。要核对新涂层是否延寿，应在可比环境下查更换间隔。'];
  });
  drawLab('chemistry.compare-material-timing-records-only-when-the-reading-rule-matches','计时从哪一秒起算','点前三份材料记录比较终点，再看录像。拖动计时起点，对比从开机和从首次发亮计算的差异。',[R('录像计时起点',0,19,5,'秒'),C('材料',['甲与乙','甲与丙','规格不同'])],(v,k)=>{
    const a=[[8,13],[8,6],[12,9]][k];
    const g=chartBG()+tap(1,(k+1)%3,badge(106,34,'甲 '+a[0]+' 秒',blue,121)+badge(253,34,(k===1?'丙 ':'乙 ')+a[1]+' 秒',k?clay:jade,121))+
      b(43,65,266,19,deep)+b(113,65,196,19,gold)+r(20,i=>l(43+i*14,73,43+i*14,84,ink,1))+
      xdrag(43+14*v,94,14)+r(3,j=>tap(0,[0,5,19][j],txt([43,121,300][j],130,['开机 0','发亮 5','熄灭 19'][j],77,ink,13)));
    return [g,['同轮次同规格同终点，甲 8 秒，乙 13 秒。','丙另用终点，不能按 6 秒直接排在甲前。','乙规格变了，需暂撤排序。'][k]+'另段录像从 '+v+' 秒计至 19 秒，共 '+(19-v)+' 秒。'+(v===5?'正是发亮时长。':'与发亮时长口径不同。'),
      '材料对照选甲、乙。录像应从同一起点计时，亮光持续 19 − 5 = 14 秒。'];
  });
  drawLab('chemistry.beijing9-lower-evidence-sets','资料抽屉里哪些条件一并改变了','点样品与时钟切换乙的记录。再看两班的色卡，拖动色阶分界，检验判读标准是否一致。',[C('乙记录',['样品不同','时刻不同','都不同'],2),R('乙班色阶分界',1,5,4)],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+166*j;
      return tap(0,(v+1)%3,barLabel(x,charName(j)+' · '+(j&&v!==1?'样品 B':'样品 A'))+
        d(x,69,22,paper,ink,1.4)+wire([[x,52],[x,69],[x+(j&&v?14:-14),69]],deep,2.7)+
        r(6,i=>b(x-66+i*22,101,21,23,['#f4efdd','#e8deab','#dbb966','#b88b3d','#996433','#6d462b'][i])))+
        (j?xdrag(x-66+k*22,113,22,'',1):l(x,97,x,131,ink,3));});
    return [g,['时刻相同，样品不同，其余条件也须一致。','样品相同但时刻不同。','时刻和样品同时不同，差异不能只归给样品。'][v]+(k===3?'另例的两班分界已对齐。':'色阶分界不同，会影响两班判读。'),
      '原记录同时换了样品和时刻。比较两个班对同一色卡的结果，应保留各自判读标准。'];
  });
  const pairTable=(names,flags,ctrl)=>r(4,j=>{
    const x=90+j*71;
    return tap(ctrl(j),+!flags[j],txt(x,40,names[j],66,ink,13)+tile(x-30,49,60,25,'A',paper)+
      tile(x-30,78,60,25,flags[j]?'B':'A',flags[j]?gold:paper)+txt(x,128,flags[j]?'改变':'相同',59,flags[j]?clay:deep,13));
  })+siteTag(39,62,'甲')+siteTag(39,90,'乙',blue);
  drawLab('chemistry.hujiao-nine-upper-folio-113','四栏对照中变化了几项','逐列点两份资料的 A 和 B 标记，让条件相同或不同。纸面代号只用于核对变量数量。',[
    C('条件一',['相同','不同'],1),C('条件二',['相同','不同']),C('条件三',['相同','不同']),C('条件四',['相同','不同'])],(...flags)=>{
    const n=sum(flags.slice(0,4));
    return [chartBG()+pairTable(['条件一','条件二','条件三','条件四'],flags,j=>j),'4 栏中 '+(4-n)+' 栏一致，改变 '+n+' 项。'+
      (n===1?'单项不同，才具备比较这一条件的基础。':n?'改变不止一项，无法把结果单独归给一项。':'没有不同条件，缺少对照差异。'),
      '四栏中三栏相同，4 − 3 = 1。若同时改变两项，不能只归因给其中一项。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-134','编号不同能检验温度影响吗','点温度和其他三列，构造只在温度条件上有差别的一对档案。编号用于区分纸张，不充当温度。',[
    C('温度档',['一致','有差']),C('材料档',['一致','有差']),C('时长档',['一致','有差']),C('观察档',['一致','有差'])],(...f)=>{
    const n=sum(f.slice(0,4));
    return [chartBG()+pairTable(['温度','材料','时长','观察法'],f,j=>j),'两张档案编号甲、乙。'+(!f[0]?'温度没有差异，不能看出温度的影响。':n===1?'温度不同，其余 3 项相同，具备对照基础。':'还有 '+(n-1)+' 项改变，需要先对齐。'),
      '只有纸张编号不同，缺少温度差异。四项设计要比较其中一项，应固定其余 3 项。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-150','把缺时间和缺样号的记录分开','点五张气泡记录查看资料。拖动补录数，观察有时间且有样号的完整记录数。补录仅是假设找到原件。',[R('找回缺项',0,3,0,'条'),C('记录',['一','二','三','四','五'],2)],(v,k)=>{
    const t=k!==2||v>0,id=k<3||v>=k-1;
    const g=chartBG()+r(5,j=>{const x=57+j*61;
      return tap(1,j,boxBand(x-29,25,57,81,j===k)+bubble(x,42,j+4)+
        txt(x,72,j===2&&!v?'缺时刻':'有时刻',52,ink,13)+txt(x,96,j>=3&&v<j-1?'缺样号':charName(j),54,ink,13));})+xdrag(55+v*82,126,82);
    return [g,'第 '+(k+1)+' 份'+(!t?'缺时刻':!id?'缺样品标识':'两栏完整')+'。目前完整 '+(2+v)+' 份，比较气泡早晚还要统一计时起点。',
      '五份中一份缺时间，另外两份缺标识。原题可用 5 − 1 − 2 = 2 份。'];
  });
  drawLab('chemistry.interpret-a-household-fuel-transition-with-matched-service-constraints-and-evidence','把家庭回忆与可比条件并排','点访谈档案中的变动项。拖动样本窗，在只访谈已更换设备的三户与补充其他家庭之间切换。',[R('另访未更换户',0,6,0,'户'),C('条件',['换器具','换用途','对齐服务'])],(v,k)=>{
    const g=halves(mint,sun)+r(9,j=>{
      const x=49+48*(j%3),y=33+29*Math.floor(j/3);
      return tap(0,j<3?0:j-2,b(x-12,y+4,24,16,j<3?jade:j<3+v?blue:paper)+polygon([[x-16,y+5],[x,y-6],[x+16,y+5]],j<3?warm:j<3+v?glass:ice,deep,1));
    })+xdrag(46+v*17,126,17)+proofBox(262,37,1,['燃料和锅都换','取暖与做饭','同服务同设备'],k,144);
    return [g,['器具也变了，不能把提速全归给燃料。','取暖与做饭不同，时段也要对齐。','还须保留价格、时间和服务量资料。'][k]+'当前 '+(3+v)+' 户，仍应检查样本代表性。',
      '只访三户只作初步观察，地区统计和亲历、回忆要分开标来源与时间。比较应统一设备条件、用途和服务。'];
  });
  drawLab('chemistry.interpret-school-air-sensor-data-with-colocation-time-and-pollutant-scope','校门与院内，先把传感器放在一起','沿校园路线拖动乙传感器，点时钟同步采样。右侧以题中单次差 1 单位为例，对照约 3 单位的短期波动。',[R('乙的位置',0,1,1),C('采样',['8 时和 15 时','同为 8 时'])],(v,k)=>{
    const g=halves(lime,ice)+b(90,33,76,47,paper)+r(6,j=>b(97+j%3*22,40+18*Math.floor(j/3),16,11,blue))+
      wire([[31,79],[31,52],[76,52],[76,79]],clay,5)+siteTag(50,62,'甲')+siteTag(50+87*v,96,'乙',blue)+xdrag(50+87*v,123,87)+
      tap(1,1-k,barLabel(263,k?'同为 8 时':'8 时 / 15 时')+
        r(2,i=>b(198,59+43*i,i?123:41,11,i?pool:gold)+txt(260,86+43*i,i?'约 3 · 波动':'1 · 单次差',129,deep,12)));
    return [g,(!k?'时窗不同，先在同一时段同步记录。':v?'两处同一时段，还需同地校对仪器并核对天气。':'已同地同时，可以先检查基线，再增加同步样本。')+'单次差小于波动，不宜直接排名。',
      'PM₂.₅ 只是一类颗粒指标，不直接说明气态污染物变化。应对齐时段、校对设备并报告波动范围。'];
  });
  drawLab('chemistry.beijing-nine-upper-bj-classaction','纸杯总数要除以几周','把改进后的两周总量拖到不同值。点第二根柱，比较直接看合计和统一为每周的结果，班级人数相同。',[R('两周合计',40,180,100,'个',10),C('右列',['两周合计','每周平均'],1)],(v,k)=>{
    const n=k?v/2:v;
    const g=bars([80,n],['原每周',k?'现每周':'现两周'],{max:k?100:200,paint:j=>shades[j]}).g+
      tap(1,1-k,b(227,19,113,119,mint)+r(v/10,i=>at(243+23*(i%4),38+17*Math.floor(i/4),p('M-7-7H7L5 6H-5Z',i<8?blue:jade)))+
      txt(282,132,'每图 10 个',110,ink,12))+vdrag(205,113-.39*v,-.39);
    return [g,k?'平均每周 '+v+' ÷ 2 = '+n+' 个，和原来相比'+(n===80?'没有变化。':(n<80?'少 ':'多 ')+Math.abs(80-n)+' 个。'):'左边计一周，右边计两周，不能直接相减。',
      '同人数下记录每周纸杯数。改进后 100 ÷ 2 = 50 个，每周少 80 − 50 = 30 个。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-162','四周少用了几张纸','拖动时间条，逐周叠加节纸量。点两种统计方法，比较每周差值与累计差值。',[R('统计周数',1,8,4,'周'),C('显示',['前后用纸','少用纸张'])],(v,k)=>{
    const g=chartBG()+r(8,j=>tap(0,j+1,b(38+j*36,38,25,71,j<v?glass:fog)+
      (j<v?b(38+j*36,38,25,71*70/360,gold):'')+txt(50+j*36,130,j+1,24,deep,12)))+
      tap(1,1-k,barLabel(180,k?'每周少 70 张':'每周 360 → 290 张',196))+
      xdrag(50+36*(v-1),95,36);
    return [g,'同人数下，'+v+' 周原用纸 '+360*v+' 张，改进后 '+290*v+' 张。少用 (360 − 290) × '+v+' = '+70*v+' 张。黄色部分表示每周节省。',
      '统一人数和周数。原题 4 周少 70 × 4 = 280 张。'];
  });
  drawLab('chemistry.low-carbon-scope','领用总量和人均量能一起下降吗','切换周报和两天记录，点样本行对比人数。拖动乙日人数，保持领用量为 80 个。',[R('乙日人数',40,160,80,'人',10),C('案例',['两周对照','两日人均'],1)],(v,k)=>{
    const g=halves(ice,mint)+r(2,j=>{const x=97+166*j,n=k?(j?80:100):(j?240:300);
      return tap(1,1-k,barLabel(x,(k?charName(j)+'日':j?'本周':'上周')+' '+n+' 个')+
        r(n/20,i=>at(x-52+(i%5)*26,54+17*Math.floor(i/5),b(-7,-4,14,10,blue)+stroked('M-4-4Q0-11 4-4',blue,1.4)))+
        txt(x,112,k?(j?v:100)+' 人':'人数未列',129,ink,13));})+
      xdrag(39+(v-40)*2.3,129,2.3);
    return [g,k?'甲日每人 1 个，乙日 80 ÷ '+v+' ≈ '+fmt(80/v)+' 个。'+(v===80?'总量变小，人均相同。':'人数不同会改变人均量。'):'两周同口径，发放总量从 300 到 240，少 60 个。缺人数，不能算人均。每个袋图代表 20 个。',
      '原题两日分别是 100 ÷ 100 和 80 ÷ 80，都是每人 1 个。总量和人均量要分列。'];
  });
  drawLab('chemistry.map-chemistry-goals-to-evidence','每件少用，全年总量一定少吗','拖动新包装的产量，比较每件节约与全年合计。点指标标签改看用水量，数值均为课堂假设。',[R('第二年产品数',50,200,150,'件',5),C('指标',['塑料用量','用水量'])],(v,k)=>{
    const u=k?'升':'克',g=bars([1000,8*v],['第一年','第二年'],{max:1600,hi:189,lo:53,paint:j=>shades[j],upper:'1600'}).g+
      tap(1,1-k,b(201,18,139,119,ice)+barLabel(270,k?'用水 · 每件':'塑料 · 每件')+badge(270,63,'10 → 8 '+u,deep,123)+
        txt(270,96,'100 → '+v+' 件',133,deep,13))+xdrag(221+(v-50)*.66,120,.66);
    return [g,'每件从 10 降到 8 '+u+'。总量从 100 × 10 = 1000 到 '+v+' × 8 = '+8*v+' '+u+'，'+(8*v<1000?'也下降。':8*v===1000?'恰好持平。':'反而上升。'),
      '包装应比每件塑料质量。若要判断全年总用水量，除了每件用水还需两年的产品数量。'];
  });
  drawLab('chemistry.hujiao-nine-upper-folio-137','排放指数的降幅分母取谁','拖动沿线路的末期指数，点两年年表与燃料使用表切换。两年的排放指数须同一口径。',[R('第二年排放指数',0,60,35),C('展示',['排放年表','燃料表'])],(v,k)=>{
    const g=chartBG()+l(61,97,300,97,deep,4)+l(61,97,61+v*3.98,97,teal,6)+l(260,68,260,116,clay,2,'3 2')+
      tap(1,1-k,badge(180,32,k?'使用量与排放要分开':'原指数 50 · 现 '+v,deep,208))+
      bus(61+3.98*v,89,blue,1,.8)+xdrag(61+3.98*v,122,3.98);
    return [g,k?'只有燃料使用表还不够。需要两年同口径的排放记录。':'指数从 50 到 '+v+'，相对起点'+(v===50?'未变。':(v>50?'上升 ':'下降 ')+Math.abs(v-50)+' ÷ 50 = '+Math.abs(50-v)*2+'%。'),
      '原指数 50，现指数 35。下降 15，降幅 15 ÷ 50 = 30%，分母取原指数。'];
  });
  drawLab('chemistry.read-share-changes-in-a-multi-year-energy-chart','份额下去了，总量还有多大','拖动次年总量看色条。点左侧三组资料切换，条长表示总量，深色为其中某来源。',[R('次年总量',40,160,150,'份',10),C('资料',['用量','排放','单年'])],(v,k)=>{
    const a=k?40:100,rate=[30,40,70][k],now=v*rate/100;
    const g=chartBG()+r(2,j=>{
      const n=j?v:a,s=j?rate:k?50:40,y=44+j*48;
      if(k===2&&j===0)return txt(178,49,'单年示例 · 能源占 70%',220);
      return tap(1,(k+1)%3,b(83,y-12,1.5*n,24,pool)+b(83,y-12,1.5*n*s/100,24,deep)+
        txt(51,y+5,s+'%',53,ink,14)+txt(83+1.5*n*s/200,y+5,n*s/100,1.5*n*s/100-1,paper,13));
    })+xdrag(83+1.5*v,121,1.5)+tap(0,k?60:150,badge(64,125,'回原值',blue,78));
    return [g,'总量 '+v+' × '+rate+'% = '+now+(k?' 万吨。':' 份。')+(k===2?'单年只计算该来源。':'与前期 '+(k?20:40)+' 相比，变化量为 '+fmt(now-(k?20:40))+'。'),
      '45% 到 38% 下降 7 个百分点。用量题 40 到 45，增加 5 份；排放题 20 到 24，增加 4 万吨。60 的 70% 是 42。'];
  });
  drawLab('chemistry.beijing9-lower-impact','海水读数与缺测的珊瑚记录','拖动第二次的 pH 读数。点海底观察窗，标出缺测月份，看看水样和生态记录能否互相代填。',[R('同海区第二次 pH',7.6,8.4,8,'',.1),C('珊瑚记录',['本月缺测','找回记录'])],(v,k)=>{
    const g=halves(glass,mint)+swell(29,53,9)+b(21,109,151,26,sand)+
      tap(1,1-k,r(4,i=>wire([[60+i*15,108],[59+i*13,91],[41+i*23,74],[36+i*23,62]],rasp,5)+l(41+i*23,74,52+i*23,65,rasp,4))+
        barLabel(97,k?'已找回原件':'本月缺测')+badge(98,120,k?'按原件填写':'不可填 0',deep,117))+
      bars([8.2,v],['初次','二次'],{min:7.6,max:8.4,lo:222,hi:316,paint:j=>shades[j]}).g+vdrag(331,113-(v-7.6)*97.5,-97.5);
    return [g,'常温水样 pH 从 8.2 到 '+v+'，'+(v===8.2?'读数未变。':(v<8.2?'下降 ':'上升 ')+fmt(Math.abs(v-8.2))+'。')+'二者仍都偏碱。珊瑚生长要另查生态记录。',
      '8.2 降至 8.0，差 0.2。缺测月份明确标为缺测，不能把缺测当成零生长。'];
  });
  drawLab('chemistry.beijing9-lower-tradeoff','丰收图里缺了哪份环境报告','拖动田间示意产量。点右侧档案轮换收入、水质和土壤记录，检查哪些问题可以回答。',[R('示意产量指数',60,150,120,'',10),C('资料',['只有产量','收益和水质','另有土壤 pH'])],(v,k)=>{
    const g=halves(lime,ice)+b(22,96,150,38,sand)+r(5,i=>sprout(39+i*29,108,gold,v/99*.84))+
      barLabel(97,'示意产量 '+v)+xdrag(38+1.3*(v-60),124,1.3)+proofBox(262,34,1,['仅产量资料','净收益和水质','补土壤 pH'],k,139);
    return [g,'产量指标为 '+v+'。'+['只凭产出，不知道酸碱度、收益和水质的情况。','这两项分别覆盖经济与环境；是否酸化仍要查土壤资料。','加入同条件两期土壤酸碱度，才可进一步判断趋势。'][k],
      '产量高不证明土壤未酸化。农业项目综合评价可同时看净收益和水质跟踪结果。'];
  });
  drawLab('chemistry.compare-same-month-air-pollutant-records-before-attributing-an-emission-change','把两年的同一个月对齐','拖动月份，点参照线切换同月、错季和不同指标。折线是课堂构造的相对指数，非实测值。',[R('第一年月份',1,12,1,'月'),C('对照',['同月','相隔半年','指标不同'])],(v,k)=>{
    const xs=i=>39+25*i,A=[71,65,59,53,47,41,39,44,50,56,63,69],B=A.map((x,i)=>x-9-i%4),j=(v-1+(k===1?6:0))%12;
    const g=chartBG()+r(12,i=>tap(0,i+1,txt(xs(i),132,i+1,24,deep,12)))+
      r(2,z=>{const f=z?B:A,c=z?jade:blue,i=z?j:v-1,pts=f.map((n,h)=>[xs(h),145-n*1.35]);
        return tap(1,(k+1)%3,wire(pts,c,2.4)+l(...pts[i],xs(i),118,c,1.5,'3 2')+d(...pts[i],5.3,c,paper,1.4)+
          badge(99+162*z,32,(z&&k===2?'颗粒物':'SO₂')+' · '+(i+1)+' 月',c,136));})+xdrag(xs(v-1),109,25);
    return [g,'第一年 '+v+' 月，对应第二年 '+(j+1)+' 月。'+['同站同指标，月份一致可减少季节错配。','相差半年，尚有季节干扰。','第二年换了指标，不能当作同种物质变化。'][k],
      '一月比一月、二月比二月。比较多年变化要对齐站点、时间、指标和方法，解释成因另查气象、生产与排放。'];
  });
  drawLab('chemistry.match-a-marine-use-claim-to-evidence-with-compatible-time-and-site','同一个海湾三个登记点','沿海湾移动样方，再点记录框，核查时间、计数面积与地点。漂浮物仅作示意。',[R('登记点',1,3,2),C('记录',['7 月同面积','改为冬季','扩大面积'])],(v,k)=>{
    const x=68+111*(v-1),y=[83,66,92][v-1],w=k===2?85:59;
    const g=b(18,16,324,123,water)+p('M18 17H342V52Q265 27 216 36Q101 56 18 42Z',lime)+
      r(3,i=>tap(0,i+1,siteTag(68+i*111,31,charName(i))+swell(40+108*i,100,4)))+
      r(32,j=>at(29+(j*39)%299,55+(j*j*17)%62,b(-4,-2,8,4,j%2?paper:ochre,1),1,j*28))+
      tap(1,(k+1)%3,b(x-w/2,y-26,w,52,'#ffffff45',2,deep,2.4)+badge(178,127,k===1?'冬季记录':k===2?'样方面积变大':'七月同口径',deep,115))+
      xdrag(x,52,111);
    return [g,'样点 '+charName(v-1)+'。'+['同湾、同月、同面积，适合比较三个登记点。','冬季不能替代七月资料。','面积改变，数量不可直接并排，要统一统计范围。'][k],
      '比较本区两年夏季浓度也要同季同口径。解释利用差异要有两地同时段的相关记录，特定条件结论不能无限外推。'];
  });
  drawLab('chemistry.read-equal-mass-production-comparisons-without-assuming-equivalent-products','年产等量可以推出织物等效吗','拖动天然来源的年产量与合成纤维厂对齐，再点布样看织法和厚度这两项试验条件。比例为假设。',[R('天然来源年产指数',40,150,100,'',10),C('织物资料',['织法不同','同织法同厚度'])],(v,k)=>{
    const g=bars([100,v],['合成','天然'],{hi:162,max:150,paint:i=>shades[i]}).g+vdrag(176,113-.52*v,-.52)+
      tap(1,1-k,b(189,18,152,120,mint)+r(2,j=>at(201+j*69,38,r(7,i=>l(i*9,0,i*9,62,blue,4)+
        l(0,5+8*i,54,5+8*i,j&&!k?warm:gold,4)+r(3,h=>l(i*9,2+16*h+8*((i+j*(1-k))%2),i*9,9+16*h+8*((i+j*(1-k))%2),blue,4)))))+
        badge(265,123,k?'条件已对齐':'织法有差别',deep,130));
    return [g,'年产质量指数分别为 100 和 '+v+'。'+(v===100?'同年等量。':'产量有差异。')+(k?'仍需耐磨试验记录。':'先统一织法和厚度。'),
      '年产量只对比一定时期内的质量。能否替代看同条件下的功能测试，环境影响另需明确产品和过程范围。'];
  });
  drawLab('chemistry.compare-fuels-by-useful-energy-not-equal-fuel-mass-alone','服务量对齐后，哪项排放更低','拖动服务份数。四张原题卡相互独立，分别按同等供热、饮水次数与投入量计算。点击图例换卡。',[R('服务份数',1,6,2,'份'),C('案例',['供热 40','杯 10 次','供热 100','供暖投入'])],(v,k)=>{
    const a=[6*v,250*v,8*v,40*v][k],b2=[5*v,600+50*v,5*v,32*v][k],unit=['克','克','千克','MJ'][k],
      label=[40*v+' 单位供热',10*v+' 次饮水',100*v+' 单位供热',v+' 份取暖'][k];
    const g=bars([a,b2],k===1?['一次性','重复用']:['甲','乙'],{lo:53,hi:193,max:[40,1600,50,250][k],paint:i=>shades[i]}).g+
      tap(1,(k+1)%4,b(202,18,142,121,ice)+barLabel(273,label)+badge(273,67,(k===3?'投入':'排放')+' · '+unit,deep,119)+
        txt(273,96,(a>=b2?'相差 ':'乙多 ')+Math.abs(a-b2)+unit,130,deep,13))+xdrag(218+22*(v-1),122,22);
    return [g,[v*2+' 份甲燃料排 '+a+' 克，'+v+' 份乙燃料排 '+b2+' 克。每份排放高不一定合计高。',
      '一次性杯 '+a+' 克，重复杯制造 600 加清洗 '+50*v+'，共 '+b2+' 克二氧化碳当量。','同供热量下甲 '+a+'、乙 '+b2+' 千克，乙少 '+(a-b2)+' 千克。','同服务下投入差为 '+(a-b2)+' MJ。投入与排放并非同一指标。'][k],
      '比较要对齐服务、设备条件及生产运输使用等统计阶段。80 单位供热需甲 4、乙 2 份，乙少排 2 克；杯子 20 次共 700 克、40 次少 200 克；供热 300 单位少 9 千克；投入 40 与 32 差 8 MJ。'];
  });
  return labs;
})();
