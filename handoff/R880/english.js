// Each picture cue is tied to its original lesson, independent of graded work.
// English speech uses the device's local voices, with full transcripts offline.
const {labs:english880Labs,withPlayback:englishPlayback880} = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip}=projectLabKit('english880');
  const add=(id,title,question,controls,view,check='核对图文线索')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'english-880-'+id.slice(8),question,controls,check,(values,show)=>{
      const [art,spoken,clue,proof]=view(...values.map(n=>fmt(n,7)),show);
      return [art,spoken+'\n'+clue,'【原题核对】'+proof];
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
  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';

  const shades=[blue,teal,ochre,violet,'#966565','#506789'];
  const tile=(x,y,w,h,label,fill=ice,c=ink,s=14)=>b(x,y,w,h,fill,4,paper,1)+txt(x+w/2,y+h/2+s*.31,label,w-5,c,s);
  // Reuse the same controls for animation, keyboard exploration and dragging.
  // Pause promptly on manual input. A local voice is the only speech source.
  const withPlayback=(entry,first)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.english880'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
      const toolbar=document.createElement('div'),status=document.createElement('span'),stepper=tools.querySelector('.project-row');
      const slider=stepper.querySelector('input'),choices=stepper.querySelectorAll('.project-choices button');
      toolbar.className='k-actions';
      if(slider)followRoute(stage,slider,first);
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
        listen.textContent='听英文';listen.classList.remove('active');stopWatching();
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
      let slow=false;
      const pace=button('慢速',()=>{
        endVoice();slow=!slow;pace.setAttribute('aria-pressed',String(slow));pace.classList.toggle('active',slow);
        status.textContent=slow?'再点“听英文”慢速听。':'已恢复常速。';
      });
      pace.setAttribute('aria-pressed','false');
      const conceal=hidden=>{
        box.classList.toggle('english880-quiet',hidden);
        mask.setAttribute('aria-pressed',String(hidden));
        mask.textContent=hidden?'显示字幕':'遮住字幕';
      };
      const mask=button('遮住字幕',()=>{
        const hide=!box.classList.contains('english880-quiet');
        const check=box.querySelector('.project-check');
        if(hide&&check.getAttribute('aria-expanded')==='true')check.click();
        conceal(hide);status.textContent=hide?'对照图画听英文，也可以随时显示字幕。':'字幕已显示。';
      });
      mask.setAttribute('aria-pressed','false');
      box.querySelector('.project-check').addEventListener('click',()=>conceal(false));
      const listen=button('听英文',()=>{
        if(utterance){endVoice();status.textContent='已停止朗读。';return;}
        stopMotion();
        try{
          const synth=window.speechSynthesis,voices=synth?.getVoices()?.filter(a=>a.localService===true&&/^en(?:[-_]|$)/i.test(a.lang))||[];
          const voice=voices.find(a=>/^en[-_]US/i.test(a.lang))||voices[0];
          if(!voice||!window.SpeechSynthesisUtterance)throw Error('no local voice');
          if(synth.speaking||synth.pending){status.textContent='本机语音占用中，请稍后重试。';return;}
          const msg=new window.SpeechSynthesisUtterance(box.querySelector('.project-legends').textContent.split('\n')[0]);
          msg.voice=voice;msg.lang=voice.lang;msg.rate=slow?.72:.96;
          const close=text=>{if(utterance===msg){endVoice(false);status.textContent=text;}};
          msg.onend=()=>close('已读完当前英文。');
          msg.onerror=()=>{if(utterance===msg)conceal(false);close('本机朗读失败，可直接阅读英文字幕。');};
          utterance=msg;listen.textContent='停止朗读';listen.classList.add('active');watch();
          status.textContent='使用本机英文语音朗读。';synth.speak(msg);
        }catch{conceal(false);endVoice(false);status.textContent='设备暂无可用的本机英文语音，可直接阅读英文字幕。';}
      });
      const interrupt=e=>{
        if(dispatching||toolbar.contains(e.target))return;
        stopMotion();endVoice();
        // Keep controls stationary until a touch has generated its click.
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
  const swell=(x,y,n,c=paper)=>r(n,i=>p('M'+(x+15*i)+' '+y+'q3.75-4 7.5 0t7.5 0','none',c,1.35));
  const cloud=(x,y,s=1)=>at(x,y,p('M-15 0a6 6 0 1 1 0-12a9 9 0 0 1 17-3a7 7 0 0 1 11 3a6 6 0 1 1 0 12Z',paper),s);
  const drop=(P,c=blue,s=1)=>at(...P,p('M0-12Q-13 4 0 8Q13 4 0-12Z',c)+d(-2,1,1.5,paper),s);

  // Story details are represented as annotated drawings. A hotspot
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
      const [g,s,clue,proof]=fn(...values),v=values[0];
      return [frame(9,9,342,138,col)+g+(choice?rows(choice,v):rail(0,v,f.min,f.max)),s,clue,proof];
    });
  };
  const halves=(a,c)=>b(17,17,160,122,a,8)+b(183,17,160,122,c,8);
  const xdrag=(x,y,size,body='',i=0)=>(body?drag(i,body,size):'')+sliderPoint([x,y],size,i);
  const vdrag=(x,y,size,body='',i=0)=>(body?drag(i,body,size,true):'')+sliderPoint([x,y],size,i,true);
  const ball=(x,y,h,c=orange)=>d(x,y,h,c,ink,1.2)+d(x-.35*h,y-.42*h,h*.25,'#ffffffb5');
  const specks=(n,x,y,w,h,c='#ffffffa8')=>r(n,j=>d(x+(j*17.8%w),y+(j*j*8.37%h),.8+(j%3)*.3,c));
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
  const pin=(x,y,i=0,c=coral)=>at(x,y,p('M0 0Q-13-12-13-20A13 13 0 1 1 13-20Q13-10 0 0Z',c,paper,1.2)+txt(0,-16,i,20,paper,12));
  const boxBand=(x,y,w,h,active)=>b(x,y,w,h,'none',6,active?ochre:smoke,active?2.3:1);
  const siteTag=(x,y,u,c=jade)=>d(x,y,10,c,paper,1.3)+txt(x,y+4,u,18,paper,12);
  // Actors are drawn from a common set of poses so the same person can be
  // followed across frames. Accessories move with the corresponding hands.
  const face=(x,y,h=1,c=warm,mood=0,hair=oak)=>at(x,y,
    d(-11,1,3,c)+d(11,1,3,c)+d(0,0,12,c,hair,1.2)+p('M-12 3Q-16-18 2-14Q15-14 12-2Q5-4 1-8Q-3-3-10-3Z',hair)+
    glint(-3.9,1,1.55)+glint(5.6,1,1.55)+stroked(['M-3 5q4 5 8 0','M-3 8q4-5 8 0','M-3 6H5','M-3 5q4 8 8 0Z'][mood],rasp,1.2),h);
  const book=(x,y,h=1,c=blue)=>at(x,y,b(-23,-14,46,30,c,4,deep)+r(2,j=>at(j?10:-10,-2,b(-9,-14,18,27,paper,2,deep,.8)+
    r(4,i=>l(-6,-8+i*5,5,-8+i*5,smoke,1.2)))),h);
  const pen=(x,y,h=1,a=0,c=gold)=>at(x,y,b(-3,-15,6,28,c,1,clay,.9)+p('M-3 13L0 19L3 13Z',ink)+b(-3,-17,6,5,pink,1),h,a);
  const suitcase=(x=0,y=0,h=1,c=clay)=>at(x,y,b(-6,-16,12,11,'none',2,ink,2.4)+b(-18,-12,36,24,c,4,ink,1.5)+
    r(2,i=>b(-11+19*i,-11,3,22,warm,1)),h);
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
  const home=(x,y,s=1,c=warm)=>at(x,y,b(-26,-37,52,37,c,2,oak,1.2)+p('M-33-37L0-62L33-37Z',clay,oak,1.1)+
    b(-8,-23,16,23,oak,2)+r(2,j=>b(-21+32*j,-28,10,13,sky,2,ink,1.2)),s);
  const boat=(x,y,h=1,c=coral)=>at(x,y,p('M-31-8L35-8L25 7H-23Z',c,ink,1.5)+b(-18,-21,31,13,paper,2,deep)+
    r(3,j=>b(-15+j*9,-18,6,5,blue,1))+b(-12,-30,7,9,ink)+swell(-32,8,4),h);
  const ride=(x,y,h=1,c=blue)=>at(x,y,b(-42,-17,84,35,c,8,deep)+r(5,j=>b(-36+15*j,-11,12,14,sky,2))+
    l(-37,9,38,9,paper,3)+r(2,j=>d(-26+j*52,18,8,ink)+d(-26+j*52,18,3,smoke)),h);
  const cafe=(x,y,h=1,tag='SHOP')=>at(x,y,b(-34,-46,68,46,warm,2,oak)+b(-22,-25,19,25,blue,1)+b(5,-27,21,17,sky,1,deep)+
    b(-33,-66,66,20,teal,3)+txt(0,-51,tag,60,paper,13)+r(7,j=>b(-39+j*11,-47,12,15,j%2?paper:coral,3)),h);
  const rain=(x,y,h=1)=>at(x,y,cloud(0,0,1,grey)+r(3,j=>l(-11+11*j,14,-18+11*j,26,river,2.1)),h);
  const wind=(x,y,h=1)=>at(x,y,stroked('M-22-6H3C23-5 10-22 5-13M-21 0H16Q28-2 22-9M-14 6H11Q26 8 14 16',sea,2.6),h);
  const skyMark=(x,y,k,h=1)=>at(x,y,[bulb(0,0,16),rain(0,-3),wind(0,0),cloud(0,0,1.05,grey),r(6,j=>at(0,0,stroked('M0 0V-17M-4-14L0-10L4-14',deep,1.6),1,j*60))][k],h);
  const landscape=(x=17,y=17,w=326,h=122,c=sky,base=grass)=>b(x,y,w,h,c,8)+b(x,y+h*.65,w,.35*h,base,6);
  const studio=(x=17,y=17,w=326,h=122)=>b(x,y,w,h,ice,8)+b(x,y+h*.72,w,.27*h,warm,6);
  const bubble=(x,y,s,w=135,thought=false,pointer=0,c=paper)=>{
    const q=x+pointer*w*.31;
    return b(x-w/2,y-14,w,28,c,10,deep,1.3)+(thought?d(q,y+19,3,c,deep)+d(q+3,y+26,2,c,deep):
      p('M'+(q-7)+' '+(y+13)+'l10 10l4-10',c,deep,1.4))+txt(x,y+5,s,w-11,ink,14);
  };
  const btn=(index,value,hot,x,y,s,w=98)=>tap(index,value,tile(x-w/2,y-13,w,26,s,value===hot?gold:paper,ink,14));
  const tag=(x,y,s,w=101,col=deep)=>badge(x,y,s,col,w);
  const double=(v,names,paint,idx=0,reverse=0,mult=1)=>r(2,j=>{const x=97+166*j;
    return tap(idx,(j^reverse)*mult,b(x-79,18,158,120,j===v?sun:ice,8,j===v?ochre:smoke,1.4)+paint(x,j)+tag(x,122,names[j],137,j===v?deep:sea));});
  const triple=(v,names,paint,idx=0,mult=1,offset=0)=>r(3,j=>{const x=72+108*j;
    return tap(idx,j*mult+offset,b(x-51,18,102,120,v===j?sun:ice,8,v===j?ochre:smoke,1.4)+paint(x,j)+tag(x,122,names[j],93,j===v?deep:sea));});
  const subline=(line)=>'<g data-caption="">'+line+'</g>';
  const readout=(x,y,s,w=224)=>subline(b(x-w/2,y-13,w,26,night,7)+txt(x,y+5,s,w-10,paper,15));
  const eye=(x,y,h=1)=>at(x,y,p('M-16 0Q0-17 16 0Q0 17-16 0Z',paper,deep,1.4)+glint(0,0,6,deep),h);
  const camera=(x,y,h=1)=>at(x,y,b(-21,-13,42,30,deep,4)+b(-12,-19,15,8,ink)+d(3,1,11,glass,paper,2)+glint(3,1,6,deep)+d(-16,-8,2,gold),h);
  const signpost=(x,y,s,w=80)=>l(x,y+6,x,y+29,oak,5)+tile(x-w/2,y-10,w,21,s,paper,ink,12);
  const loaf=(x,y,h=1)=>at(x,y,oval(0,0,18,12,warm,clay,1.3)+r(3,i=>l(-10+8*i,-5,-4+8*i,4,clay,1.8)),h);
  const hen=(x,y,h=1,c=teal)=>at(x,y,oval(-2,0,19,13,c,deep,1.2)+d(12,-11,10,c,ink,1.2)+glint(16,-12,2)+
    p('M21-12L31-9L21-7ZM-19 0L-33-11L-29 4Z',gold,clay,1)+r(2,j=>stroked('M'+(-10+13*j)+' 12v7h5',oak,2)),h);
  const feline=(x,y,h=1,c=orange)=>at(x,y,stroked('M-16 5q-24 0-14-19',c,5)+oval(-2,3,21,14,c,clay,1.1)+
    p('M3-7L1-27L11-22H19L27-27L28-9Z',c,clay,1.2)+d(14,-9,14,c,clay,1)+glint(8,-10,2)+glint(21,-10,2)+d(14,-6,1.8,ink)+
    r(2,j=>l(-10+j*20,16,-10+j*20,23,clay,5)),h);
  const picnic=(x,y,k,h=1,c=coral)=>at(x,y,k===0?d(0,1,10,c,clay,.8)+l(0,-7,0,-14,oak,2)+leafBlade(0,-8,.33,62):
    k===1?p('M-14-6Q-3 8 15-5Q3 18-14-6Z',gold,clay,1.3):leafBlade(0,13,.84,6),h);
  const kite=(x,y,h=1,c=leaf)=>at(x,y,p('M0-20L17-2L0 24L-17-2Z',c,deep,1.5)+p('M0-20L17-2H0V24L-17-2H0Z','#fff6')+
    stroked('M0 24Q10 38-2 41',rasp,1.8),h);
  const flip=(v,art)=>v?art:shade(.38,art);
  const easel=(x,y,h=1,scene='')=>at(x,y,wire([[-22,0],[0,-57],[22,0]],oak,3)+b(-24,-49,48,33,paper,2,clay,1.5)+(scene||tree(0,-19,.55)),h);
  const video=(x,y,w=58,h=41)=>b(x-w/2,y-h/2,w,h,deep,4)+p('M'+(x-6)+' '+(y-10)+'v20l15-10Z',paper);
  const shelf=(x,y,w,c=oak)=>b(x,y,w,32,c,1)+r(Math.floor((w-8)/10),i=>b(x+4+i*10,y+5+(i%2)*4,9,22-(i%2)*4,[pink,gold,grass,glass][i%4],1));
  const bridge=(x,y,h=1)=>at(x,y,l(-44,-4,44,-4,oak,8)+l(-44,-18,44,-18,clay,2)+r(8,i=>l(-42+12*i,-18,-42+12*i,-6,clay,2))+
    r(2,i=>l(-31+62*i,0,-31+62*i,20,oak,6)),h);
  const course=(x,y,w,h)=>b(x,y,w,h,grass,6)+at(x,y,p('M14 0Q102 40 22 122H137Q66 78 78 0Z',water)+swell(47,20,1)+swell(68,97,2),w/160);
  const seaView=(x,y,w,h)=>b(x,y,w,h,sky,6)+b(x,y+h*.54,w,h*.46,water,5)+r(3,i=>swell(x+13+(i%2)*w*.28,y+h*.62+h*.14*i,Math.floor(w/28)));
  const moodCard=(i,v,j,x,y,w,h,g,c=ice)=>tap(i,j,b(x,y,w,h,c,7)+g+b(x,y,w,h,'transparent',7,v===j?ochre:smoke,v===j?3:1));
  const bear=(x,y,s=1,c=clay)=>at(x,y,d(-12,-12,8,c)+d(12,-12,8,c)+d(0,0,18,c)+glint(-6,-2,2.3)+glint(6,-2,2.3)+
    oval(0,6,9,7,warm)+d(0,4,3,oak)+stroked('M-3 8q3 3 6 0',rasp),s);
  const flower=(x,y,h=1,c=coral)=>at(x,y,l(0,0,0,-26,leaf,3)+leafBlade(0,-4,.4,-42)+r(6,j=>d(...polar([0,-25],6,j*60),4.5,c))+d(0,-25,4,gold),h);
  drawLab('english.jieli5b-lex-use-river-and-sea-as-water-place-labels-selected-from-caption-evidence','取景窗里的两种水域','拖动取景框，听对应的英文图注。再换镜头看哪条线索仍能区分水域。',[R('镜头位置',0,100,16,'%'),C('远景',['水岸','交通'])],(v,k)=>{
    const far=v>50,x=46+2.68*v;
    return [seaView(17,17,160,122)+cloud(53,45)+boat(k?69:106,80,1.1)+(k?boat(137,88,.57):bulb(144,42,14))+
      course(183,17,160,122)+home(305,66,.71)+bridge(249,90)+tree(205,64,.76)+(k?ride(249,75,.51):tree(315,125,.67))+
      xdrag(x,122,2.68,b(x-27,27,54,84,'#fff1',7,ink,3)+b(x-25,29,50,80,'none',5,paper,2)+d(x,69,6,'none',paper,2)),
      far?'There is a bridge over the river.':k?'I see two ships on the sea.':'I see a ship on the sea.',
      far?'两岸夹着水道，桥跨过 river。':'海面向远处展开，图注用 sea。','原图 A 写 South Sea，B 写 River Lee。船也能在河里行驶，要核对地名。'];
  });
  drawLab('english.she54-six-upper-distinct-photo-location-action','校报记者对焦','点照片锁定人物，再把问题从地点切到动作。听问句中哪里发生了变化。',[C('人物',['本','苏','两位同学'],1),C('采访',['在哪儿','做什么'])],(v,k)=>{
    const place=['on the playground','in the library','in the art room'][v],act=['running','reading','painting'][v],n=['Ben','Sue','the girls'][v],be=v===2?'are':'is';
    return [triple(v,['Ben','Sue','Ann + Jo'],(x,j)=>[l(x-41,96,x+41,96,coral,4)+flag(x+23,79,.77)+kid(x-11,95,'run'),
      shelf(x-40,27,80)+kid(x,103,'read',rasp),easel(x,99,1.12)+kid(x-29,100,'paint',teal,.71)+kid(x+29,100,'paint',plum,.71,true)][j])+tap(1,1-k,badge(180,30,k?'What?':'Where?',plum,67)),
      (k?'What ':'Where ')+be+' '+n+(k?' doing? ':'? ')+['He is ','She is ','They are '][v]+(k?act:place)+'.',
      k?'问动作，读出 '+act+'。':'问地点，连介词一起说 '+place+'。','把两条信息合起来，Sue is reading in the library.'];
  });
  drawLab('english.beijing-four-upper-differentiate-a-plan-from-sharing','面包真的分了吗','拖动面包下方的圆点，观察想法、切开和递给朋友三个时刻。',[R('故事进度',0,100,0,'%')],v=>{
    const x=103+1.78*Math.max(0,v-26),y=104-19*sin((v-26)*180/74),done=v>=98;
    return [studio()+bear(69,85,1.2)+bear(277,85,1.2,ochre)+
      subline(bubble(132,35,v<26?'Should I share it?':done?'One half each!':'Here you are.',174,v<26,-1))+
      (v<26?loaf(103,106,1.45):p('M102 92a22 14 0 0 0 0 28Z',warm,clay,1.4)+at(x,y,p('M0-12a21 14 0 0 1 0 28Z',warm,clay,1.4)))+
      xdrag(84+2.11*v,127,2.11),v<26?'Should I share it with Jo?':done?'We each have half.':'Here you are, Jo.',
      v<26?'问号和想法泡表示还在考虑。':done?'两边各有相等的一份。':'面包已切开，右半份还在递送中。','用 Should I 问自己怎么办时，不能把打算当成结果。'];
  });
  drawLab('english.sh8-imagine-label-a-fictional-image-without-turning-it-into-a-real-sighting','太空图片的出处','点选图像，再换一页素材。听说明中如何区分虚构场景、观察和未知信息。',[C('图片来源',['创作','观察']),C('选题',['访客','月亮'])],(v,k)=>{
    const g=double(v,[k?'小说插图':'漫画','观测照片'],(x,j)=>b(x-69,23,138,82,night,5)+specks(35,x-58,29,121,70)+
      (k?(j?d(x+28,46,14,paper)+home(x-18,103,.8):d(x-26,53,16,grass)+d(x+32,78,19,lime)):
      j?d(x+13,59,14,'#fff3')+d(x+13,59,5,paper):oval(x,78,46,12,smoke)+oval(x,64,24,16,grass)+glint(x-8,60,3)+glint(x+8,60,3)));
    return [g,[['A visitor in a comic.','A bright spot in a photo. What is it?'],['The artist imagines two green moons.','One moon is visible above the school.']][k][v],
      v?'只说明照片里可见的内容。':'写明想象画面的出处。','亮点的身份缺少资料，漫画中的访客不能替它作证。'];
  });
  drawLab('english.pep-seven-lower-distinct-flat-number','到哪扇窗找人','点公寓窗户听房号和动作，再切换楼层。房号给出的是地点线索。',[C('户型',['左户','右户']),C('楼层',['二层','三层'])],(v,k)=>{
    const loc=201+100*k+v,act=['His sister is singing','Liu is drawing','Ben is cooking','Two children are reading'][v+2*k];
    return [double(v,[loc-v,loc-v+1],(x,j)=>b(x-64,24,128,84,sky,3,oak,3)+b(x-55,31,110,70,paper,1)+
      [kid(x,99,'hold',plum,.98,false,3)+r(3,i=>arcPath([x+8,56],7+i*7,-40,36,sea)),
       easel(x+22,101)+kid(x-21,102,'paint'),kid(x-21,101,'hold')+b(x-2,70,45,24,grey)+oval(x+20,70,23,5,ink),
       kid(x-23,101,'read',jade)+kid(x+23,101,'read',coral,1,true)][j+2*k]),
       act+' in Flat '+loc+'.','先定位 '+loc+'，再观察人物手边有什么。','唱歌的是 201 的姐姐或妹妹，Liu 在 202 画画。'];
  });
  drawLab('english.shanghai-wusi-nine-upper-distinct-scene','一张画能说多少','拖动框选一处现象，切换报道和追问。检查哪些句子还要找资料。',[R('街景焦点',0,100,73,'%'),C('稿件',['看到的','还想问'])],(v,k)=>{
    const waterSide=v<50,x=57+v*2.4;
    return [landscape()+b(17,77,161,62,water)+r(3,j=>at(46+48*j,99+8*(j%2),b(-4,-9,13,25,glass,3,deep)+b(0,-14,5,5,blue),1,79))+
      l(182,112,337,112,grey,28)+ride(268,98,.75)+r(7,i=>oval(216+15*i,39+18*sin(30*i),20,12,'#536572a1'))+
      tap(1,1-k,badge(181,30,k?'?':'眼见',k?plum:deep,54))+xdrag(x,125,2.4,b(x-38,20,76,99,'#fff1',5,deep,2.4)),[['Bottles are floating near the bank.','Smoke hangs above the street.'],
      ['Who left these bottles here?','Has the smoke increased since last year?']][k][+!waterSide],
      k?'还需要来源或跨年调查。':'只报告这一幅里的现象。','要回答是否逐年增多，需要不同年份可比较的记录。'];
  });
  drawLab('english.beijing-three-lower-order-weather-scenes-by-two-sounds','双线索听图','先点图看天气和动作。换组后试着听出哪个单词变了，给原来的三张图编号。',[C('组合',['甲','乙','丙'],1),C('活动组',['跑步与画画','风筝与足球'])],(v,k)=>{
    const a=[['run','draw','draw'],['fly a kite','play football','play football']][k],w=k?[2,0,2]:[0,0,1];
    return [triple(v,['甲','乙','丙'],(x,j)=>skyMark(x-26,43,w[j],.73)+
      (k?(j?kid(x-15,103,'kick',teal,.82):kid(x-9,103,'hold',deep,.77)+l(x+5,81,x+26,50)+kite(x+26,43,.68)):
        (j?easel(x+21,102,.91)+kid(x-14,102,'paint',rasp,.71):kid(x+8,101,'run',rasp,.9)))),
      'It is '+['sunny','rainy','windy'][w[v]]+'. I '+a[v]+'.',charName(v)+'图的动作是 '+a[v]+'，再核对天气。','晴天画画对应第一组乙。第二组先风中踢球、再放风筝，是丙、甲。'];
  });
  drawLab('english.adapt-model-sentence-to-changed-picture','一句话里的活动词槽','点图换物品。切换任务后听开头，在朗读之前尝试自己补全后半句。',[C('图片',['第一张','第二张','第三张'],1),C('句型',['看见','颜色','给谁'])],(v,k)=>{
    const words=[['a bird','a cat','a sheep'],['red','blue','green'],['Dad','Mum','Grandma']][k];
    const s=['I see ','The bag is ','I draw a picture for '][k]+words[v]+'.';
    return [triple(v,k===2?words:['A','B','C'],(x,j)=>k===0?[hen(x,69,1.16),feline(x,70,1.23),sheep(x,73,1.12)][j]:
      k===1?bag(x,66,1.52,[coral,blue,leaf][j]):face(x-16,57,1.4,warm,0,[oak,ink,grey][j])+pen(x+19,74,1.4,31)+book(x-7,86,.76)),
      s,'保留句子开头，末尾换成 '+words[v]+'。','从鸟换成猫，I see a 保留。书包变蓝时只替换颜色词。'];
  });
  drawLab('english.beijing-three-lower-read-a-rainbow-as-food-colours','盘子里的彩虹','拖动圆点，在盘子里添上不同颜色的食物，再换排列方式。什么时候更像标题里的 rainbow？',[R('食物',1,7,4,'份'),C('摆法',['弧线','一排'])],(v,k)=>{
    const x=52+42*(v-1);
    return [b(17,17,326,122,mint)+oval(180,79,151,55,paper,sea,2)+oval(180,80,140,46,ice)+r(v,j=>picnic(66+j*38,k?78:92-40*sin(30*j),j%3,1.47))+
      xdrag(x,123,42),v===1?'I see one red apple.':v===2?'I see red and yellow.':k?'I see three colours in a row.':'The food looks like a rainbow.',
      v<3?'再加一份看颜色怎样变。':k?'颜色一样多，换成弧线再看外形。':'红、黄、绿沿弧线展开。','标题把盘中多种颜色的食物比作彩虹。'];
  });
  drawLab('english.beijing-three-upper-trace-an-uncle-through-a-parent','谁和爸爸是兄弟','点相册里的两位男士，再切换关系线，看兄弟连线落在哪一代。',[C('相片',['丹','本']),C('关系线',['显示','遮住'])],(v,k)=>{
    const a=[[101,40],[258,40],[101,103],[258,103]];
    return [b(17,17,326,122,ice)+(k?'':l(101,47,101,100,grey,3)+r(2,j=>l(122,40+63*j,239,40+63*j,v===1-j?ochre:grey,4,'5 4')))+
      a.map(([x,y],i)=>tap(0,i<2?1:0,(i===3-2*v?d(x,y,22,gold):'')+face(x,y,1.23,warm,0,[clay,plum,ink,oak][i])+
      txt(x+(i%2?42:-42),y+5,['Dad','Ben','Me','Dan'][i],45))).join('')+(k?'':txt(180,v?32:95,'brothers',91,deep,12)),
      v?'Ben is my dad’s brother. He is my uncle.':'Dan is my brother.',v?'沿着爸爸这代找他的兄弟。':'Dan 和我在同一代。','Ben 是爸爸的兄弟，英文说 uncle，长幼未说明。'];
  });
  drawLab('english.bj-three-lower-change-only-the-right-lines-in-a-season-book','翻页后保留哪句话','拖动翻页线，对照两页。再换一本小书，找出这次不变的内容。',[R('翻到秋页',0,100,55,'%'),C('小书',['穿着与活动','树叶与活动'])],(v,k)=>{
    const autumn=v>=50,x=37+2.86*v;
    return [r(2,j=>at(17+166*j,17,landscape(0,0,160,122)+
      (k?l(45,91,45,26,oak,9)+d(45,42,30,j?gold:leaf)+kid(105,100,'read'):
       j?kid(60,99,'kick',rasp,1.12):kid(52,99,'hold',rasp,1.12)+l(73,67,113,31)+kite(113,31,.98))+
      tag(79,109,j?'秋':k?'夏':'春',75,+autumn===j?deep:sea)+boxBand(1,1,158,121,+autumn===j)))+
      xdrag(x,64,2.86,l(x,21,x,134,ink,2)),
      k?'The trees are '+(autumn?'yellow':'green')+'. I read a book.':'I wear a coat. I '+(autumn?'play football.':'fly a kite.'),
      k?'读书动作保留，核对树叶颜色。':'同一件外套，活动改变。','只换图中改变的细节，不能因为换季就把每句话都换掉。'];
  });
  drawLab('english.choose-a-model-and-ask-about-the-part-still-unclear','带着疑问听同伴','切换图卡、范读、同伴示范。听两遍，尝试分辨 sheep 与 see 的开头。',[C('学习工具',['图卡','范读','请同伴'],2),C('目标',['绵羊','小船','风筝'])],(v,k)=>{
    const word=['sheep','ship','kite'][k],near=['see','sip','cat'][k];
    return [halves(ice,mint)+[sheep(97,75,1.6),seaView(26,24,142,82)+boat(99,84,1.3),kite(97,64,1.32)][k]+readout(97,121,word,120)+
      (v===0?eye(263,78,2.1):v===1?r(13,j=>l(208+j*9,79-20*Math.abs(sin(47*j)),208+j*9,81+20*Math.abs(sin(47*j)),teal,4)):
        kid(278,129,'point',rasp,1.08,true)+subline(bubble(257,44,word+' / '+near,135,false,.4))),
      [ 'Here is the word for the picture. '+word+'.',word+'. '+word+'.','Listen to the first sound. '+word+'. '+near+'. '+word+'.'][v],
      [ '图卡把单词和对象配起来。','听完整发音，试着跟读。',k===2?'留意 kite 和 cat 的开头相同。':'两个单词开头不同。试着只说开头。'][v],
      '已经认得图片却拿不准读音，先听范读。仍混淆开头，就请同伴分别示范。'];
  });
  drawLab('english.colour-noun-label-correct-object','拿对一件东西','点物品听完整标签，再换一种颜色，试试只说颜色能不能找到它。',[C('物品',['左','中','右']),C('货架',['帽子与卡片','杯子与风筝'])],(v,k)=>{
    const obj=k?['cup','kite','cup']:['hat','card','hat'],cols=k?['blue','blue','green']:['yellow','yellow','blue'];
    return [triple(v,['A','B','C'],(x,j)=>{const c=k?(j<2?blue:leaf):(j===2?blue:gold);
      return k?j===1?kite(x,57,1.12,c):oval(x+23,65,13,13,'none',c,6)+b(x-22,46,43,40,c,7)+oval(x,47,21,6,ice,c,2):
        j===1?b(x-33,45,66,42,c,4,ink)+flower(x,82,.85):d(x,66,25,c,ink)+oval(x,81,39,7,c,ink);}),
      'Please give me a '+cols[v]+' '+obj[v]+'.',cols[v]+' 放在 '+obj[v]+' 前，一起指向 '+charName(v)+'。','黄色只排除蓝帽子，hat 再排除黄卡片。'];
  });
  drawLab('english.pep-three-lower-distinct-fruit-acting','苹果排字和角色扮演','拖动展示进度，一边看苹果拼字，一边看演员伸直手臂。切换聚光灯，听两种不同的介绍。',[R('展示进度',0,100,72,'%'),C('聚光灯',['演员','作品'],1)],(v,k)=>{
    const pts=[[0,0],[0,1],[0,2],[0,3],[0,4],[1,2],[2,2],[3,0],[3,1],[3,2],[3,3],[3,4],[5,0],[6,0],[7,0],[6,1],[6,2],[6,3],[5,4],[6,4],[7,4]];
    return [halves(k?ice:sun,k?sun:ice)+kid(97,114,v<40?'stand':'cheer',gold,1+v*.003)+picnic(142,51,1,1.4)+
      pts.map(([x,y],j)=>picnic(...mix([215+j*31%97,51+j*37%64],[209+15.4*x,39+16.6*y],v/100),0,.63)).join('')+xdrag(47+v*2.66,127,2.66),
      k?v===100?'We write with apples. The word is hi.':'We are moving apples into letters.':v<40?'I am getting ready.':'I am a tall banana!',
      k?'观察材料与排出的字母。':'演员用动作扮演角色。','HI 是苹果拼出的作品，write with apples 说明材料。'];
  });
  const artist=(x,y,h=1,q=0)=>at(x,y,easel(0,0,1.1,q?feline(0,-31,.48):'')+kid(-44,0,'paint',teal),h);
  const appleTree=(x,y,h=1)=>at(x,y,tree(0,0,2.11)+r(7,j=>picnic(-23+j*22%50,-69+j*37%32,0,.56)),h);
  const noise=(x,y,v,n=5)=>r(n,i=>arcPath([x,y],9+i*4,-50,48,i<v?coral:smoke,2));
  const seasons=(x,y,w,v)=>landscape(x,y,w,122,[sky,sun,sky,sun][v])+r(3,j=>at(x+w*(.23+.28*j),y+101,
    v%2?l(0,0,0,-52,oak,6)+d(0,-49,24,v===1?gold:leaf)+leafBlade(-11,-43,.54,-27,v===1?ochre:jade):
    flower(0,0,1.46,v===0?pink:coral)));
  drawLab('english.pep-three-upper-family-topic','家庭相册里的搭档','点选和我一起入镜的家人，比较示范照片和新拍的照片。听人物和动作是否都对得上。',[C('同伴',['妈妈','爸爸','祖母']),C('相册',['示范','换个动作'])],(v,k)=>{
    const who=['Mum','Dad','Grandma'][v],a=(v+k)%3;
    return [studio()+r(3,j=>btn(0,j,v,67+113*j,34,['Mum','Dad','Grandma'][j]))+
      kid(105,129,['kick','read','paint'][a],teal,.95)+kid(249,129,['stand','read','paint'][a],[plum,blue,rasp][v],1.21,true)+
      (a===2?easel(180,134,1.4,feline(0,-31,.52)):''),a?who+' and I '+(a===1?'read.':'draw a cat.'):'I play with '+who+'.',
      '这一张和我一起的是 '+who+'，动作是'+['踢球玩','读书','画猫'][a]+'。','原照片里和妈妈一起玩，可以说 I play with Mum.'];
  });
  drawLab('english.pep-three-upper-quiet','客厅里的一声轻嘘','拖低说话声的刻度，观察小客人和主人的回应。再换一位正在休息的家人。',[R('说话声',1,5,4,'格'),C('正在休息',['小猫','宝宝'])],(v,k)=>{
    const loud=v>2;
    return [studio()+kid(62,130,loud?'hold':'sit',teal,1,false,loud?3:0)+kid(164,130,loud?'hush':'wave',plum)+noise(70,83,v)+
      oval(267,108,61,24,pink)+(k?face(270,96,1.4):feline(264,99,1.06))+
      (k?b(260,94,23,6,warm)+l(261,97,267,97)+l(274,97,280,97):b(269,85,21,7,orange)+l(270,89,276,89)+l(283,89,288,89))+
      txt(293,68,'Z z',43)+subline(bubble(loud?163:65,36,loud?'Shh!':'OK.',76))+vdrag(326,117-(v-1)*21,-21,l(326,32,326,118,muted,4)),
      loud?'Shh! The '+(k?'baby':'kitten')+' is sleeping.':'OK. I will play quietly.',loud?'看看主人举到嘴边的手指。':'答应以后，声音也轻了。','说 OK 和轻声游戏一起回应了提醒。'];
  });
  drawLab('english.pep-three-upper-tree-arrows','果树旁的三支箭头','点水滴、水壶或苹果，沿箭头听名词和动作的区别。',[C('箭头',['需要','帮忙','收获'],1)],v=>{
    const g=landscape()+appleTree(184,123)+r(3,j=>flip(v===j,arrow(...[[[96,53],[139,65]],[[99,99],[156,118]],[[219,56],[260,79]]][j],v===j?coral:deep)))+
      drop([63,53],river,2.35)+target(0,v,0,[63,49],26)+
      b(46,96,38,26,teal)+oval(46,110,11,10,'none',jade,4)+p('M81 97L102 87L84 112Z',teal)+target(0,v,1,[66,106],26)+
      picnic(293,83,0,2.16)+target(0,v,2,[293,80],33);
    return [g,['The tree needs water.','I water the tree.','The tree gives me apples.'][v],['water 是需要的水。','water 接 the tree，说明我浇树。','苹果由树指向人。'][v],'同一个 water 可以指东西或动作。把谁做、做什么读完整。'];
  });
  drawLab('english.yilin3-follow-farm-they-after-the-question-shifts-to-a-new-group','问句中的小动物换了','点分镜跟随问句。试着把答句里的 they 换回动物名，再听完整回答。',[C('问到谁',['母鸡','鸭子','猫'],1),C('回答方式',['代词','说全名'])],(v,k)=>{
    const a=['hens','ducks','cats'][v],q=['What colour are the hens?','Are the ducks by the pond?','What can the cats do?'][v];
    return [triple(v,['1','2','3'],(x,j)=>[hen(x-21,67,.72,paper)+hen(x+12,88,.76,paper),
      oval(x,82,44,15,pool)+hen(x-18,65,.75,clay)+hen(x+16,83,.75,clay),
      feline(x-17,62,.66)+feline(x+13,89,.67,clay)][j]+(v===j?readout(x,33,k?a:'they',74):'')),
      q+' '+(v===1?'Yes. ':'')+(k?'The '+a:'They')+[' are white.',' are brown.',' can jump.'][v],
      '这一问后面的 they 指 '+a+'。','新问题转到鸭子，池塘边和棕色便都在说鸭子。'];
  });
  drawLab('english.adapt-a-season-caption-to-temperature-and-scenery','看景物，读冷热','点击画页让温度计和图注一起变。再换页组，看看同为夏季时哪句话需要改。',[C('翻页',['前页','后页']),C('比较',['跨季','同季'])],(v,k)=>{
    const i=v+2*k;
    return [double(v,k?['夏','夏']:['春','秋'],(x,j)=>at(x,26,seasons(-89,0,178,j+2*k),.65))+
      b(175,36,10,59,paper,4,muted)+b(177,84-[21,10,41,41][i],6,[21,10,41,41][i]+7,coral)+d(180,90,8,coral),
      'It is '+['spring','autumn','summer','summer'][i]+'. It is '+['warm','cool','hot','hot'][i]+'. I see '+['pink flowers','yellow leaves','red flowers','green trees'][i]+'.',
      k?'两页都热，最后一句看图换。':'冷热和景物都要检查，温度计表示相对冷热。','从春暖花开换到秋凉黄叶，季节、冷热、景物都跟着改。'];
  });
  drawLab('english.beijing-four-lower-change-a-cheer-to-a-check-as-the-picture-changes','跑道边的两句回应','拖动跑步者来到停下的时刻，观察他的表情，再听朋友的话。',[R('分镜',0,100,30,'%')],v=>{
    const stop=v>=78,x=47+2.3*Math.min(78,v);
    return [landscape()+l(28,111,332,111,warm,36)+l(28,125,329,125,paper,2)+kid(302,105,stop?'point':'cheer',rasp,.94,true,stop?1:0)+
      xdrag(47+2.3*v,130,2.3,kid(x,113,stop?'stand':'run',blue,1,false,stop?1:0,v*15))+
      subline((stop?bubble(203,33,'Ouch!',72):'')+bubble(293,33,stop?'Are you OK?':'Come on!',94)),
      stop?'Ouch! Are you OK?':'Come on!',stop?'同伴停下皱眉，先问他是否安好。':'朋友在加油。','表情和动作改变，回应从助威变成关心。'];
  });
  drawLab('english.beijing-four-lower-distinguish-a-clubs-name-from-what-its-members-are-doing-now','标题会告诉你动作吗','保留社团名，点画面换一张照片。再换社团，看两家社团会不会有相同的动作。',[C('抓拍',['看视频','动手做','展示']),C('社团',['舞蹈','美术'])],(v,k)=>{
    const name=k?'Art Club':'Dance Club',pose=[ 'stand',k?'paint':'cheer',k?'hold':'cheer'][v];
    return [tap(0,(v+1)%3,studio()+tag(180,31,name,150)+r(2,j=>kid(97+166*j,126,pose,j?rasp:teal,1.13,!!j))+
      (v===0?video(180,84,74,49):k?v===1?easel(180,133,1.38):r(2,j=>b(113+94*j,69,40,38,paper,2,ink)+tree(133+94*j,103,.71)):
      v===2?l(61,130,298,130,clay,8)+r(3,j=>face(153+27*j,130,.68)):oval(180,124,42,9,ochreLight))),
      name+'. They are '+['watching a video',k?'drawing a tree':'practising a dance',k?'showing their pictures':'performing on stage'][v]+'.',
      '标题是 '+name+'，图注只写镜头里的事。','舞蹈社的照片也可以是看视频。美术社展示时要把画画的图注换掉。'];
  });
  drawLab('english.beijing-four-lower-match-a-dated-picture-diary-to-the-right-action-and-companion','两篇雨天日记','点日期，比较同行人和动作。遮住字幕后，听两个雨天有什么不同。',[C('日记',['五月六日','六月一日','六月三日'],1)],v=>{
    return [landscape(17,17,203,122)+skyMark(52,54,v?1:0)+
      (v?kid(98,127,v===1?'read':'paint',teal,.96)+kid(188,127,v===1?'read':'paint',v===1?plum:coral,.96,true)+(v===2?easel(146,130):''):
      kid(61,131,'hold',teal,.75)+kid(111,132,'hold',blue,1.2)+l(77,110,177,46)+kite(177,46,1.14))+
      proofBox(279,39,0,['6 May','1 June','3 June'],v,103),
      ['May sixth. It is sunny. I am flying a kite with Dad.','June first. It is rainy. I am reading with my sister.','June third. It is rainy. I am drawing with my friend.'][v],
      '这一天是和'+['爸爸放风筝','姐妹读书','朋友画画'][v]+'。','同样有雨，6 月 3 日的图还要有朋友和画画两个线索。'];
  });
  const bench=(x,y,h=1,c=orange)=>at(x,y,b(-41,-33,82,30,c,6,clay)+b(-49,-22,98,22,c,5,clay)+l(-43,-15,43,-15,paper,3),h);
  const whale=(x,y,h=1)=>at(x,y,p('M-48-4Q-27-33 24-5L50-18L46-6L57 8L25 4Q-12 38-45 10Z',sea,deep,1.4)+
    glint(-32,-5,3)+stroked('M-46 5Q-37 13-27 6M-5-22q-3-19-14-16M0-22q3-19 14-16',paper,2),h);
  const pear=(x,y,h=1)=>at(x,y,p('M-8-14Q0-31 8-14Q32 22 0 22Q-32 22-8-14Z',leaf,jade,1.4)+leafBlade(0,-19,.56,54),h);
  const bunny=(x,y,u=1,c=chalk)=>at(x,y,oval(0,0,42,24,c,clay,1.8)+(u>=1?d(29,-12,20,c,clay)+glint(32,-15,3)+
    at(19,-39,oval(0,0,7,22,c,clay,1.6)+oval(0,0,4,17,pink),1,-24)+oval(32,-45,6,17,pink,clay,1.3):'')+
    (u>=2?d(-44,-6,10,paper,clay,1.5):''));
  const bamboo=(x,y,h=1)=>at(x,y,r(2,j=>at(-12+25*j,0,l(0,0,0,-60,leaf,8)+
    r(4,i=>l(-4,-10-15*i,4,-10-15*i,jade,1.8)+leafBlade(1,-10-15*i,.59,i%2?62:-59)),1,j?10:-5)),h);
  const cow=(x,y,h=1)=>at(x,y,r(4,j=>l(-25+16*j,5,-25+16*j,24,clay,6))+oval(-5,-4,34,20,chalk,ink,1.4)+
    d(-18,-12,10,ink)+d(8,3,11,ink)+p('M16-17L8-29L24-24L37-24L52-30L42-16Z',clay)+d(30,-12,16,paper,ink,1.3)+
    glint(24,-16,2.3)+glint(36,-16,2.3)+oval(30,-5,14,8,pink,ink,1)+d(26,-5,2,clay)+d(34,-5,2,clay),h);
  const panes=(x,y,h=1)=>at(x,y,b(-35,-32,70,64,sky,2,oak,4)+l(0,-30,0,30,oak,3)+l(-33,0,33,0,oak,3),h);
  const bike=(x,y,h=1,a=0)=>at(x,y,r(2,j=>d(j*44-22,0,15,'none',deep,2.3)+r(6,i=>l(j*44-22,0,...polar([j*44-22,0],14,i*60+a),smoke,1)))+
    wire([[-22,0],[0,0],[17,-19],[-8,-19],[-22,0],[-8,-19],[0,0]],coral,2.6)+wire([[22,0],[14,-28],[22,-28]],ink,3)+l(-12,-21,-5,-21,ink,4),h);
  const rider=(x,y,h=1,a=0)=>at(x,y,kid(-9,0,'sit',blue)+bike(0,0,1,a)+wire([[-5,-19],[1,-10],polar([0,0],7,a)],ink,5)+l(-4,-31,16,-28,warm,4),h);
  const ovalPond=(x,y,h=1)=>at(x,y,oval(0,0,53,13,water)+swell(-33,0,4),h);
  drawLab('english.beijing-four-lower-return-from-a-book-world-to-the-reader','书翻开之后','拖动书签，回到故事最后一格。再换一本书，看想象中的地点和现实地点怎样区分。',[R('格数',1,3,2,'格'),C('故事',['月球','大海'])],(v,k)=>{
    const x=66+(v-1)*114;
    return [(v===2?(k?b(17,17,326,122,river)+whale(234,88,1.43)+at(98,77,kid(0,25,'wave',teal),1,68):
      b(17,17,326,122,night)+specks(86,37,29,283,77)+oval(183,111,157,23,smoke)+kid(151,105,'wave')+flag(222,100,1.43)):
      studio()+(k?shelf(213,43,89)+kid(107,127,v===3?'hold':'read')+(v===3?b(118,86,23,28,blue):''):
      bench(176,113,2)+kid(176,110,'read',rasp,1.18)))+xdrag(x,129,114),
      [ [ 'I open a book on my sofa.','In my book, I am on the moon.','I am still on my sofa.'],
        ['I open a book in my classroom.','In my book, I swim with a whale.','I close the book in my classroom.']][k][v-1],
      v===2?'In my book 提示想象。':'从首尾两格定位读书人。','想象中的月球之旅与沙发上读书同时出现，不能当成真的出发。'];
  });
  drawLab('english.beijing-four-upper-predict-a-film-from-its-poster','从海报猜主题','点海报的图或片名，听两条线索合在一起的预测。试着再问一个海报没回答的问题。',[C('海报',['河边','雪地']),C('阅读',['先猜主题','找缺失项'])],(v,k)=>{
    const title=v?'Trees in Winter':'Birds by the River';
    return [tap(0,1-v,(v?landscape(17,17,326,122,pool,snow)+r(6,j=>tree(64+j*44,99+14*(j%2),1.12+j*.08))+specks(140,30,34,302,95):
      landscape()+ovalPond(174,113,1.57)+r(4,j=>smallStem(69+j*71,127,.84))+hen(138,81)+hen(201,74,.86,orange))+
      tag(180,32,title,174)+(k?tag(268,118,'? min',103,plum):eye(305,78,1.46))),
      k?'How long is this film?':'It may be about '+(v?'trees in winter.':'birds by a river.'),k?'没有时长数据，保留问题。':'片名和画面共同支持主题预测。','不能从树的数量或鸟的数量推出票价和时长。'];
  });
  drawLab('english.beijing-four-upper-rebuild-a-help-sequence','物品跟谁走','拖动圆点，在请求、递出、接到三个时刻停留。换成两叠纸，看最后谁拿了几叠。',[R('递出进度',0,100,57,'%'),C('物件',['一本书','两叠纸'])],(v,k)=>{
    const z=v<18?0:v<90?1:2,x=111+138*Math.min(1,Math.max(0,(v-18)/72));
    const bundle=(x,y)=>r(4,j=>b(x-16,y-2*j,32,9,paper,1,deep));
    return [studio()+kid(88,133,'hold',teal,1.13)+kid(272,133,'hold',rasp,1.13,true)+
      subline(bubble(z===1?121:231,36,(k?['Do you need help?','Take one.','Thanks!']:['Pass me the book?','Here you are.','Thanks!'])[z],165,false,z===1?-.52:.52))+
      (k?bundle(106,109)+bundle(x,91):book(x,99,.86))+xdrag(89+v*1.84,129,1.84),
      (k?['Do you need help?','Yes, please. Take one.','Now we each have one pile.']:['Could you pass me the book?','Here you are.','Thanks for the book.'])[z],
      z===2?'接到以后看两人手里的物品。':z?'物品正在换手。':'先看谁手里有东西。','递书原话卡先请求，再递书，最后致谢，顺序是③①②。'];
  });
  drawLab('english.beijing-four-upper-state-the-rule-for-an-odd-picture','换标准，找不同','点一张卡猜哪张不同。换一个分类标准，观察下面的连线还会连接哪两张。',[C('我的观察',['左','中','右']),C('标准',['颜色','能否食用']),C('图组',['苹果','梨'])],(v,k,z)=>{
    const a=z?['pear','green ball','yellow ball']:['apple','red book','blue book'],i=k?0:2;
    return [triple(v,['A','B','C'],(x,j)=>j?z?ball(x,62,23,j===1?leaf:gold):book(x,64,1.52,j===1?coral:blue):
      z?pear(x,67,1.07):picnic(x,66,0,2.05))+wire([[72+108*k,91],[72+108*k,102],[180+108*k,102],[180+108*k,91]],teal,4),
      'The '+a[i]+' is different. '+(k?'We can eat it.':'The others are '+(z?'green.':'red.')),
      '金框是你的选择，连线表示两者'+(k?'都不能吃。':'颜色相同。'),'按颜色分，蓝书单列。按能否食用分，梨和两个球分开。'];
  });
  drawLab('english.jieli4-revision-pick-the-drawing-detail-that-changes-what-it-looks-like','再添两笔就认出来','拖动画笔进度。哪一笔让你能说出画的是什么？换一幅图听不同依据。',[R('新增细节',0,2,1,'处'),C('底图',['圆','椭圆'])],(v,k)=>{
    const x=48+v*125;
    return [halves(ice,sun)+r(2,j=>{const x=97+j*166,n=j*v;
      return k?bunny(x,91,n):d(x,77,46,paper,deep,2)+(n?wire([[x-19,61],[x,77],[x+26,77]],rasp,4)+d(x,77,4,ink):'')+
      (n===2?r(12,j=>{const [u,w]=polar([x,77],35,j*30-60);return txt(u,w+4,j+1,18,deep,11)}):'');})+
      xdrag(x,129,125,pen(x+11,120,1,48)),
      (k?['I see an oval.','Now it has long ears.','It looks like a rabbit. It has long ears and a short tail.']:
      ['I see a circle.','Are those clock hands?','Now I can see the hands and numbers. It looks like a clock.'])[v],
      '左图保留底稿，右图已增加 '+v+' 处。','说明猜想时，要点出新增的长耳短尾或指针数字。'];
  });
  drawLab('english.jieli4-vocab-read-cow-and-bamboo-as-an-animal-and-a-plant','牧场和竹林的导览顺序','点展台选起点，再推进导览。听第一个词时，先判断对象是动物还是植物。',[C('导览步数',['第一站','第二站']),C('起点',['牧场','竹林'])],(v,k)=>{
    const i=v^k;
    return [double(i,k?['2','1']:['1','2'],(x,j)=>j?bamboo(x,102,1.17):cow(x,67,1.16),0,k),
      i?'Look at the bamboo. It is a plant.':'Look at the cow. It is an animal.',i?'竹竿上的节和叶片对应 bamboo。':'田里的奶牛对应 cow。','固定展架 A 是 cow，B 是 bamboo。讲解顺序可以改变。'];
  });
  drawLab('english.pep-four-lower-original-sign-action','让教室标牌动起来','拖动圆点，让同学完成标牌上的动作。换标牌再听动词和对象。',[R('动作进度',0,100,33,'%'),C('标牌',['发言','窗户'])],(v,k)=>{
    return [studio()+panes(251,70,1.31)+b(204,29,45,81,water,0)+b(205+39*(1-v/100)*k,29,44,81,glass,1,oak,3)+
      kid(111,132,k?'point':'raise',teal,1.37,false,0,v)+(!k?'':
      arrow([280,62],[218,62],coral))+xdrag(57+v*2.39,129,2.39),
      k?'Close the window.':'Put up your hand.',v===100?'动作完成，再读一遍标牌。':'命令中要听清动词和物品。','举手用 put up，关窗用 close，不能只看教室背景。'];
  });
  drawLab('english.pep-four-upper-original-neighbourhood-scene','小区附近的两张照片','拖动人物走过画面。换出行方式，再遮住背景，判断能否继续说出地点。',[R('路程',0,100,43,'%'),C('方式',['步行','骑车']),C('背景',['保留','遮住'])],(v,k,z)=>{
    const x=56+1.85*v;
    return [landscape()+(!z?r(4,j=>k?home(62+j*77,86,1.03):tree(70+77*j,83,1.4)+flower(36+77*j,98,.79)):'')+
      xdrag(x+27,132,1.85,b(x-19,66,103,59,'transparent')+r(2,j=>k?rider(x+j*60,109,.79,v*11):kid(x+j*60,121,'walk',j?blue:rasp,.92,false,0,v*13+90*j))),
      (k?'We ride bikes':'Two children walk')+(z?'.':k?' near our homes.':' in the garden.'),
      z?'地点依据暂时被遮住。':'地点来自背景，动作来自人物。','社区骑行图要同时有自行车和家附近的环境线索。'];
  });
  const horse=(x,y,h=1)=>at(x,y,r(3,j=>l(-12+12*j,0,-16+12*j,20,clay,4))+oval(-4,-4,23,11,clay)+wire([[13,-5],[18,-25],[31,-16]],clay,10)+glint(19,-25,1.7)+l(-23,-6,-31,-17,oak,4),h);
  const puppy=(x,y,h=1)=>at(x,y,stroked('M-17 4q-15-9-14-19',clay,5)+r(2,i=>l(-12+i*24,0,-12+i*24,18,clay,5))+
    oval(-2,0,21,13,warm,clay,1.8)+d(15,-10,14,warm,clay,1.6)+oval(5,-14,6,13,oak)+glint(19,-13,2)+d(27,-8,4,ink),h);
  const gate=(x,y,h=1)=>at(x,y,r(2,j=>b(-28+46*j,-44,10,44,clay,1))+b(-31,-52,62,13,oak,2),h);
  const sign=(x,y,s,w=82)=>b(x-w/2,y-13,w,26,paper,4,deep)+txt(x,y+5,s,w-4,ink);
  const tomato=(x,y,h=1)=>at(x,y,wire([[-14,0],[0,-53],[14,0]],oak,3)+smallStem(0,0,.8)+r(3,j=>d(j%2?-7:6,-13-j*11,5,coral)),h);
  const clockCode=n=>n===null?'--:--':String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  drawLab('english.pep-four-upper-original-reveal','故事结尾改猜想','拖开幕布，看新的身份线索什么时候出现。换一个故事，听猜想句怎样变成确认句。',[R('揭晓',0,100,27,'%'),C('故事',['水边','奔跑','名字'])],(v,k)=>{
    const x=114+2.16*v,known=v>=71;
    return [landscape()+kid(63,126,'point')+subline(bubble(90,34,['A fish?','A boy?','Mia?'][k],110,false,-1))+
      [ovalPond(218,102,1.4)+hen(218,82,1.32,clay)+tag(218,43,'Dot',76),puppy(217,82,1.64)+tag(218,36,'My friend',102),
      kid(213,119,'wave',plum,1.15)+tag(216,34,'Nina',82)][k]+
      xdrag(x,112,2.16,b(x,18,342-x,121,plum)+r(6,j=>l(x+j*(342-x)/6,23,x+j*(342-x)/6,133,'#fff3',3))),
      (known?['My friend is a duck called Dot.','Here is my friend. It is a dog!','Her name is Nina.']:
      ['My friend likes water. Is it a fish?','My friend can run. Is it a boy?','She likes music. Is it Mia?'])[k],
      known?'用结尾的身份信息修正开头。':'先保留猜想，继续拉幕布。','喜欢水的未必是鱼，听到 duck 和名字 Dot 才能确认。'];
  });
  drawLab('english.pep4-community-read-a-label-pointer-as-a-location-marker','箭头和虚线','先点地图上的标记，分清地名和路线。选路线后拖动行人，看看虚线通向哪里。',[C('地图图层',['蓝引线','点线'],1),R('沿路线走',0,100,24,'%')],(v,k)=>{
    const x=58+k*2.33;
    return [b(17,17,326,122,mint)+gate(54,115,.91)+cafe(295,99,.97,'Library')+tree(162,78,1.16)+tree(191,67,.89)+
      tap(0,0,flip(v===0,sign(79,39,'Park',76)+arrow([118,39],[146,52],blue)))+
      tap(0,1,l(59,108,292,108,v?deep:grey,v?4:2,'4 7')+b(54,102,240,20,'transparent'))+
      drag(1,person(x,108,orange,.85)+d(x,97,20,'transparent'),2.33)+sliderPoint([x,128],2.33,1),
      v?k===100?'I am at the library.':'Follow the dotted line from the gate to the library.':'The blue pointer names the park.',
      v?'行人沿点线从门口到图书馆。':'箭头指的是公园，不能把它当作行走方向。','地名引线标地点，虚线按这幅图的图例表示路线。'];
  });
  drawLab('english.pep4-community-sort-video-diary-captions-by-recorded-time','短片的时间轨','拖动播放头，观察已出现的片段。无时间码的片段留在轨道外，不把它放进确定的先后顺序。',[R('播放秒数',0,70,27,'秒'),C('短片',['街区','出游'])],(v,k)=>{
    const times=k?[8,25,42]:[11,25,null],z=times.filter(n=>n!==null&&n<=v).length;
    return [r(3,j=>{const x=72+j*108;
      return tap(0,times[j]??v,b(x-49,17,98,83,j<z?sun:ice,7,j===z-1?ochre:smoke,1.7)+
        (k?[ride(x,50,.7),seaView(x-43,23,86,49)+boat(x,54,.5),loaf(x,49,1.5)]:[signpost(x,38,'Park',66),kid(x,70,'wave',teal,.78),cafe(x,70,.7)])[j]+
        tag(x,86,clockCode(times[j]),85)+(times[j]===null?'':l(x,100,40+times[j]*4,122,muted,1.3)));})+
      l(40,122,320,122,teal,4)+xdrag(40+v*4,122,4),
      (k?['The trip begins.','We get on the bus.','We see the sea.','We eat lunch.']:['Here is our street.','We see a sign.','We meet Li.'])[z],
      k?'已看到 '+z+' 个片段。':'第三张是商店，但没有时间码。','街区片段先见指示牌，后遇到 Li。到商店的时间未给出。'];
  });
  drawLab('english.pep4-family-read-the-same-english-reply-against-changing-story-panels','同一句话在说哪件事','切换分镜，听同一句答语。再点“动作说明”，听它这一次具体指什么。',[C('分镜',['书房','客厅','厨房'],1),C('旁白',['原答语','动作说明'])],(v,k)=>{
    const action=['drawing in the study','playing football in the living room','making a noise in the kitchen'][v];
    return [tap(0,(v+1)%3,studio()+[shelf(39,48,89)+artist(228,132),bench(104,112,1.35)+kid(213,123,'kick',blue,1.14),
      b(70,79,91,43,muted)+b(96,56,45,24,deep)+noise(248,87,5)+kid(216,123,'hold')][v])+
      subline(bubble(k?146:239,34,k?action:'This is fun!',k?240:146,k,k?.5:0)),
      k?'Jack means '+action+'.':'This is fun!',k?'留意动作和地点。':'这句答语每格相同，先看物件。','第二格的沙发和足球说明是在客厅踢球。'];
  });
  drawLab('english.pep4-farm-picture-pair-choose-a-cue-that-distinguishes-two-places','能认出哪家农场','拖近观察点，比较奶牛和植物的位置；切换照片后找一条只适合右图的提问。',[R('观察位置',0,100,77,'%'),C('照片',['番茄架','池塘'])],(v,k)=>{
    const right=v>=50,x=49+v*2.62;
    return [r(2,j=>at(17+j*166,17,landscape(0,0,160,122)+(k?
      (j?tree(95,88,1.86):home(95,94,1.46))+cow(92,75,.8)+ovalPond(44,101,.7)+hen(41,92,.53):
      tomato(23,105)+tomato(135,103)+cow(61,j?88:40,j?.87:.63)+cow(98,j?82:37,j?.75:.57))+
      siteTag(18,17,charName(j),j===+right?ochre:deep)))+xdrag(x,129,2.62),
      k?'Are the cows under a tree? '+(right?'Yes, they are.':'No, they are in a shed.'):
      right?'The cows are at the front, between the tomato plants.':'The cows are at the back.',
      k?'池边有鸭是共同点。':'两边都有奶牛和番茄，要找前后位置。','B 图可用 near the front 和 between the tomato plants 定位。'];
  });
  drawLab('english.street-map-match-mode-to-marked-space','步道、车道与候车点','点画面选择出行方式。试着移动图中人物，听步行、骑行和等车各用哪个词。',[C('出行方式',['步行','骑车','等车']),R('人物位置',0,100,35,'%')],(v,k)=>{
    const x=43+1.39*k,y=37+40*v;
    return [r(3,j=>tap(0,j,b(18,18+j*41,324,38,v===j?sun:[mint,ice,sky][j])+subline(tag(278,37+j*41,['Footpath','Cycle lane','Bus stop'][j],113))+
      [tree(203,49,.62),bike(202,83,.61),ride(194,118,.58)][j]))+
      drag(1,(v===1?rider(x,y+10,.38):kid(x,y+17,v?'stand':'walk',rasp,.5,false,0,12*k))+d(x,y,17,'transparent'),1.39)+sliderPoint([x+22,y],1.39,1),
      ['I walk along the footpath.','I ride in the cycle lane.','I wait at the bus stop.'][v],
      '对照出行方式和本图路标。','步行对应 footpath。桥关闭后仍要按模拟地图给出的文字提示定位。'];
  });
  drawLab('english.beijing-five-lower-number-fixed-picture-slots-in-listening-order','图卡不动，序号来排','拖动听读进度，植物组第 4 格为复听。换一组再试，从标号 1 读起，检查顺序能不能还原。',[R('听到第几项',0,4,2,'项'),C('组别',['植物','水果'])],(v,k)=>{
    const order=k?[1,3,0,2]:[1,2,0],items=k?['pear','apple','banana','orange']:['leaf','rose','tree'],n=items.length;
    return [r(n,j=>{const x=180+(j-(n-1)/2)*316/n,q=order.indexOf(j);
      return tap(0,q+1,b(x-35,22,70,110,q<v?sun:ice,6)+
      (k?[pear(x,62,.85),picnic(x,63,0,1.86),picnic(x,63,1,1.99),ball(x,61,18,saffron)]:[leafBlade(x-7,86,1.52,24),flower(x,87,1.62),tree(x,87,1.28)])[j]+
        siteTag(x,108,q<v?q+1:'?',q===v-1?ochre:deep));})+xdrag(35+72.5*v,132,72.5),
      (v===0?'Number the cards. ':v>n?'Listen again. ':'')+order.slice(0,v===0?n:v).map(j=>items[j]).join(', ')+'.',
      v===0?'先听完整顺序。':v>=n?'从左到右读编号，再按编号复述。':'新听到的是 '+items[order[v-1]]+'。','三卡编号 3、1、2。四卡编号 3、1、4、2。'];
  });
  const papercut=(x,y,h=1)=>at(x,y,r(8,j=>at(0,0,p('M0 0Q-14-24 0-26Q14-24 0 0Z',coral)+d(0,-16,3,paper),1,j*45))+d(0,0,8,gold),h);
  const feast=(x,y,h=1)=>at(x,y,oval(0,0,36,20,paper,sea,1.4)+r(3,i=>at(-19+19*i,i%2?-6:4,p('M-11 5Q-8-15 9 2Q5 11-11 5Z',warm,clay,1)+l(-4,-1,2,5,clay))),h);
  const sandwich=(x,y,h=1)=>at(x,y,r(5,i=>p('M-30 '+(8-4*i)+'l26-19l33 21l-29 10Z',[warm,coral,gold,grass,warm][i],clay,.9)),h);
  const panda=(x,y,h=1)=>at(x,y,d(-16,-15,10,ink)+d(16,-15,10,ink)+oval(0,0,24,22,paper,ink,1.8)+
    r(2,j=>oval(-9+18*j,1,7,9,ink)+d(-8+16*j,-1,2,paper))+oval(0,9,4,3,ink),h);
  const fan=(x,y,h=1)=>at(x,y,r(7,i=>at(0,0,oval(0,-18,7,21,i%2?clay:saffron,oak,1),1,24*i-72))+hen(8,4,.8,oak)+d(25,2,4,coral),h);
  const peach=(x,y,h=1)=>at(x,y,p('M0 24C-45 6-20-30 0-17C20-30 45 5 0 24Z',pink,rasp,1.4)+stroked('M0-17Q6-10 1 0',rasp)+leafBlade(0,-16,.73,58),h);
  drawLab('english.check-what-a-speakers-gesture-refers-to-in-english','手指和视线指向哪里','拖动手势，观察虚线视线和实线指向能否合起来定位。含糊时，听一句确认问题。',[R('手势方向',0,100,78,'%'),C('场景',['教室','展览'])],(v,k)=>{
    const x=65+2.3*v,clear=v>=69;
    return [studio()+r(2,j=>(k?tree(66+j*230,79,1.26):(j?panes(294,54,.9):shelf(33,33,75))+book(65+j*230,80,1.04)))+
      face(179,105,1.32)+l(187,106,291,77,deep,2,'4 4')+arrow([176,122],[x,64],coral)+xdrag(x,64,2.3),
      k?clear?'This one looks like a tree. The one on the right.':'Do you mean the left picture or the right one?':
      clear?'Bring me that book. The one by the window.':'Do you mean the book by the window?',
      clear?'两条线索指向右边。':'手势和视线没有明确指向同一个对象。','同名的两本书，要看说话人指向哪里。线索分歧就提问。'];
  });
  drawLab('english.extract-farm-animals-from-a-description','听农场主介绍','点农场照片，再点“动物栏”筛出文字中属于这家的动物。',[C('记录',['第一家','第二家']),C('图签',['听原话','动物栏'])],(v,k)=>{
    return [tap(1,1-k,r(3,j=>{const x=72+108*j;return b(x-48,21,96,114,k&&j<2?sun:ice,6)+tag(x,118,'ABC'[j],77)+flip(!k||j<2,[v?cow(x,67,.88):sheep(x,68,.93),ovalPond(x,88,.82)+hen(x,71,.95,clay),
      v?horse(x,61,1)+tag(x,92,'next farm',83):smallStem(x,94,1.06)+oval(x+9,58,7,15,gold)][j]);}))+
      tap(1,1-k,b(17,17,326,122,'transparent')+(k?b(22,20,210,114,'none',8,teal,3):'')),
      (v?['Our farm has cows. The horses are at the next farm. Our ducks swim in the pond.','Our animals are cows and ducks.']:
      ['We keep sheep and ducks. We grow corn.','Our animals are sheep and ducks.'])[k],v?'注意 next farm 切换了地点。':'grow 引出的玉米是作物。','先确定是哪家农场，再选文字中提到的动物。'];
  });
  drawLab('english.jieli5a-festival-match-an-activity-caption-to-one-visible-prop-or-action','物件相同，动作不同','点图切换一对照片，比较双手、物品和动作的去向。',[C('照片',['左图','右图']),C('拍摄组',['年节','相机','风筝'])],(v,k)=>{
    return [double(v,['A','B'],(x,j)=>kid(x-27,105,k===0&&!j||k===2&&j?'paint':'hold',teal,.96)+
      [[r(2,i=>b(x+7+20*i,28,15,71,coral)+r(4,m=>l(x+10+20*i,39+m*14,x+18+20*i,43+m*14,gold,2))),
        panes(x+29,60,.94)+papercut(x+14,65,.77)+pen(x+53,98,.76,90)],
       [camera(x-6,58,.72)+person(x+38,90,grey,1.28),bag(x+21,80,.97)+camera(x+13,57,.72)],
       [l(x-10,77,x+43,45)+kite(x+43,45,.86),easel(x+18,101,1.27,kite(0,-36,.41))]][k][j]),
      [['Ji is writing couplets on paper.','Ji is putting up a paper decoration.'],['She is taking a photo.','She is putting the camera in her bag.'],
      ['She is flying a kite.','She is drawing a kite.']][k][v],'看手边正在使用的物品。','笔放在一旁不代表正在写，贴上窗花用 putting up。'];
  });
  drawLab('english.jieli5a-food-report-one-selected-food-without-inferring-everyones-preference','谁选了哪个摊位','点名字跟随指向，换展台看记录怎样变。只替有记录的人写图注。',[C('发言人',['左边','右边']),C('展台',['午餐','晚餐'])],(v,k)=>{
    const a=(k?['Lee','Ben']:['Mara','Bo']);
    return [studio()+r(2,j=>tap(0,j,face(78+204*j,42,1.27,warm,0,j?clay:ink)+tag(78+j*204,78,a[j],102,v===j?deep:sea))+
      flip(v===j,[k?oval(72,119,38,10,sky)+oval(72,111,25,15,paper,smoke):feast(74,113,1.15),k?fish(278,113,.97):sandwich(283,116)][j]))+
      arrow([182,80],[v?231:129,111],coral),a[v]+' likes '+(k?['rice','fish']:['the dumplings','the vegetable sandwich'])[v]+'.',
      '记录只涉及 '+a[v]+'。','Mara 选饺子，Bo 选三明治，还不能说大家都喜欢哪一样。'];
  });
  drawLab('english.jieli5b-combined-panda-peach-and-turkey-in-an-exhibition-key','水果和动物展签','点图听名称，再切换展签，看移到新栏后名称变不变。',[C('对象',['熊猫','桃子','火鸡']),C('摆放',['原顺序','分栏'])],(v,k)=>{
    const a=k?[0,2,1]:[0,1,2],word=['panda','peach','turkey'][v];
    return [r(3,j=>{const x=72+108*j,i=a[j];return moodCard(0,v,i,x-50,19,100,118,
      [panda(x,66,1.36),peach(x,67,1.29),fan(x,76,1.18)][i]+tag(x,119,k?['Animal A','Animal B','Fruit'][j]:'ABC'[j],89),k&&i===1?blush:ice);}),
      'This is a '+word+'. It is '+(v===1?'a fruit.':'an animal.'),'图卡 '+('ABC'[a.indexOf(v)])+' 位置对应 '+word+'。','原顺序是 panda、peach、turkey，分栏后两种动物排在一起。'];
  });
  const heart=(x,y,h=1)=>at(x,y,p('M0 13C-43-14-8-25 0-10C9-28 38-8 0 13Z',rasp),h);
  const hills=(x,y,h=1)=>at(x,y,p('M-63 0L0-84L58 0Z',sea)+p('M-24-52L0-84L25-48L9-55L0-42L-10-60Z',snow)+
    p('M-29 0L20-57L72 0Z',leaf),h);
  const cocoon=(x,y,h=1)=>at(x,y,stroked('M0-22V-34M-21-31H22',clay,4)+p('M0-22Q-26-8-5 24Q20 2 0-22Z',leaf,jade,1.4)+
    r(3,j=>l(-9,-6+j*7,5,-4+j*7,jade,1.1)),h);
  const moth=(x,y,h=1)=>at(x,y,r(2,i=>mirror(0,0,p('M1-2C26-53 58-25 17 4Q38 34 10 24Q2 18 1-2Z',orange,clay,1.6)+
    d(20,-15,6,sun)+d(15,15,4,gold)+l(1,-7,9,-23,clay),1,!!i))+oval(0,0,4,16,oak),h);
  const worm=(x,y,h=1)=>at(x,y,l(-29,8,28,8,jade,3)+r(6,i=>d(-24+i*10,-6*sin(40*i),8,i%2?leaf:lime,jade,1))+glint(28,2,2),h);
  const checker=(x,y,h=1)=>at(x,y,b(-30,-30,60,60,paper,1,clay)+r(36,j=>b(-30+j%6*10,-30+Math.floor(j/6)*10,10,10,((j+Math.floor(j/6))%2)?ochreLight:clay,0))+
    r(5,j=>d(-25+j*10,[-15,15,5,-15,15][j],4,j%2?ink:paper)),h);
  const picnicCake=(x,y,h=1)=>at(x,y,d(0,0,19,ochreLight,clay,1)+r(8,j=>d(...polar([0,0],15,j*45),4.2,ochreLight,clay,.8))+d(0,0,9,warm,clay),h);
  const tent=(x,y,h=1)=>at(x,y,p('M-62 0L-26-54H16L60 0Z',gold,oak,1.5)+p('M-62 0L-26-54L12 0Z',orange,oak,1.5)+p('M-50 0L-25-37L-2 0Z',ink),h);
  const trailMap=(x,y,h=1)=>at(x,y,p('M-41-24L-13-31L12-24L41-30V24L12 31L-13 24L-41 29Z',mint,jade,1.4)+
    r(2,j=>l(-13+25*j,-23,-13+25*j,24,teal,1))+wire([[-31,16],[-22,-4],[-5,-9],[5,12],[19,8],[29,-13]],orange,3,'4 4')+d(29,-13,5,coral),h);
  drawLab('english.jieli5b-photo-keep-the-age-in-a-photo-tied-to-the-time-actually-given','两张照片之间隔了多久','点选照片，换一对记录。试试哪一对能算出年龄，哪一对只说得出长高了。',[C('相片',['之前','之后'],1),C('记录',['没有年份','相隔两年'])],(v,k)=>{
    return [double(v,['Then',k?'Two years later':'Now'],(x,j)=>r(6,i=>l(x-38,99-13*i,x-27,99-13*i,deep,2))+
      kid(x,105,'wave',blue,.83+k*.11+j*.29)+tag(x+41,52,k?8+j*2:j?'?':5,39,plum)),
      (k?['Ben was eight in this picture.','Two years later, Ben was ten.']:['Qi was five in the photo.','Qi is taller now. How old is Qi now?'])[v],
      k?'同一人，明确相隔两年，8 加 2 等于 10。':'身高没有给出年龄差。','Qi 的五岁属于照片当年，今天的年龄没有说明。'];
  });
  drawLab('english.jieli5b-season-read-personified-weather-as-a-sensory-clue-in-a-poem','谁在给墙上色','拖动效果条，看同一个动词怎样描写自然和人的动作。换成春风，试着说出实际看到的变化。',[R('画面变化',0,100,58,'%'),C('主角',['阳光','画工','春风'])],(v,k)=>{
    return [landscape()+(k===2?wind(65,48,1.49)+r(26,j=>at(39+j*10,123,leafBlade(0,0,.98,12+v*.33+11*sin(42*j)),1)):
      b(130,36,196,88,ice,2,clay)+b(130,37,1.95*v,86,gold,0)+(k?kid(86,123,'hold',deep)+l(104,98,131+1.91*v,68,oak,4)+
      b(128+1.91*v,49,7,36,ochre):bulb(72,57,22)+p('M90 49L129 37V122L91 67Z','#ffda748d')))+xdrag(130+v*1.95,131,1.95),
      ['The sun paints the wall gold.','A painter paints the wall yellow.','The wind combs the grass. The blades bend in waves.'][k],
      k===1?'人和刷子直接入画。':k?'草顺风弯曲，像梳过一样。':'把光线造成的效果写成了人的动作。','读“风轻拍脸颊”时想象柔和触感。'];
  });
  drawLab('english.jieli5b-weekend-distinguish-a-repeated-announcement-from-verified-story-events','听到两次就算证实吗','切换分镜，先听喊话。再打开照片，比较谁来了和东西在不在。',[C('分镜',['第一格','第二格']),C('物品',['礼盒','球']),C('声画',['只听喊话','核对照片'],1)],(v,k,z)=>{
    return [studio()+kid(64,122,'hold',teal,1,false,3)+noise(72,72,4)+
      subline(bubble(121,37,k?'A ball!':'The box is here!',163,false,-1))+
      (z?b(177,93,134,10,oak)+r(2,i=>b(186+108*i,101,7,30,clay))+
        (v?k?ball(247,74,19):b(225,56,42,36,coral)+b(244,55,5,38,gold)+b(222,55,48,9,rasp):k?'':kid(146,128,'run',blue,.92)):
      b(171,58,151,73,smoke)+camera(246,94,1.18)),
      (k?'There is a ball!':'The box is here!')+(z?(v?' I see it in this picture.':k?' The stand is empty.':' A friend comes, but the table is empty.'):''),
      z?'把画面和重复的声音分开记录。':'现在只知道有人这样喊。','礼盒记录 A 有人响应、桌上空，B 有礼盒、无人响应。'];
  });
  drawLab('english.pep-five-upper-original-album-columns','谁的性格，谁的本领','点姓名锁定相册行，再分开听性格与本领，试着自己接上 and。',[C('姓名',['妮娜','利奥','罗伊'],2),C('介绍',['性格','本领','合并'],2)],(v,k)=>{
    const name=['Nina','Leo','Roy'][v],a=['quiet','funny','kind'][v],skill=['skate','swim','draw'][v];
    return [proofBox(77,38,0,['Nina','Leo','Roy'],v,98)+b(144,18,197,119,ice)+
      (k===0?face(242,74,2.1,warm,v===1?3:0):[kid(239,106,'walk',teal)+l(217,110,264,110,deep,4)+r(4,j=>d(223+j*11,115,4,blue)),
        seaView(155,28,173,98)+at(242,77,kid(0,25,'wave'),1,78)+swell(182,91,8),artist(258,120,1.32)][v])+
        (k===1?'':readout(244,35,a,118)),name+(k===1?'':' is '+a)+(k===2?' and':'')+(k?' can '+skill:'')+'.',
      '沿 '+name+' 这一行读取。','Roy 的 kind 是性格，can draw 才说明会画，不能换成喜欢画。'];
  });
  drawLab('english.pep5b11-scene-p13','画里的季节，心里的季节','点画框看图签，点爱心听画画人的喜好。换一对图片再辨认。',[C('想了解',['画面','偏好']),C('画家',['第一位','第二位'])],(v,k)=>{
    return [double(v,['画框','心愿'],(x,j)=>at(x-62,25,(k?seasons(0,0,180,1-j):j?seasons(0,0,180,2):
      landscape(0,0,180,122,sky,snow)+tree(64,108,1.58)+specks(75,11,11,150,94))+(j?heart(147,28,1.16):pen(151,44,1.37,37)),.66)),
      (k?['I paint yellow leaves in autumn.','My favourite season is spring.']:['My picture shows snow in winter.','I love summer.'])[v],
      v?'表达偏好，只能根据画家自己的话。':'写画面标签，看纸上实际画了什么。','画雪的作者可以爱夏天，画黄叶的作者可以爱春天。'];
  });
  drawLab('english.read-a-life-cycle-sequence-from-an-english-caption','生命图和观察记录','拖动指针观察形态。切换到观察记录，看看为什么最后一格只能打问号。',[R('阶段',1,4,3,'步'),C('资料',['完整图','观察记录'])],(v,k)=>{
    return [r(4,j=>{const x=60+80*j;return tap(0,j+1,b(x-37,21,74,90,j+1===v?sun:ice,8)+
      [leafBlade(x-9,96,1.62,16)+r(5,i=>d(x+i*11%15,63+i*17%10,3,paper,oak)),worm(x,67),cocoon(x,72,1.14),k?txt(x,76,'?',48,ink,29):moth(x,65,.99)][j]);})+
      xdrag(60+(v-1)*80,127,80),k&&v===4?'We have no record of the next stage.':
      (k?'We saw ':'The chart shows ')+['eggs.','a caterpillar.','a pupa.','an adult butterfly.'][v-1],
      k?'学生只记到蛹。':'箭头次序从左向右。','幼虫之后是蛹。完整图有成虫，不代表本组观察到了成虫。'];
  });
  drawLab('english.yilin-5l-festival-cards','按家书月份翻页','点月份，记下这一家分享的食物和同时进行的活动。点插画可以翻到下一页。',[C('记录月份',['六月','九月','十月'])],v=>{
    return [proofBox(61,37,0,['Jun','Sep','Oct'],v,70)+tap(0,(v+1)%3,
      [seaView(113,18,228,119)+boat(193,86)+boat(279,109,.75)+p('M124 79L151 33L171 83Z',leaf,ink,1.5)+l(138,54,160,68,warm,3),
       b(113,18,228,119,night)+d(251,51,22,sun)+picnicCake(207,97,1.32)+picnicCake(274,104),
       landscape(113,18,228,119)+hills(249,112,.97)+kid(205,124,'walk',teal,.83)+r(3,j=>b(136,113-10*j,45,10,paper,3,clay))][v]),
      ['In June, we ate rice dumplings and watched boat races.','In September, we shared moon cakes.','In October, we climbed a hill and ate rice cakes.'][v],
      '月份按这一家当年的日记填写。','十月写登山和吃米糕，不能把九月的月饼移过来。'];
  });
  drawLab('english.beijing-six-lower-match-a-farewell-wish-to-a-shared-memory','毕业话别的两轮对话','点回忆画面换话题，按对话轮次听。先回应共同经历，再表达祝愿或约定。',[C('对话进度',['回忆','回应','道别']),C('回忆',['回家路','棋局'])],(v,k)=>{
    return [landscape()+r(2,j=>flip(j===+!!v,kid(61+j*241,126,v===2?'wave':'hold',j?plum:teal,1.24,!!j)))+
      tap(1,1-k,b(113,25,134,100,ice,10,deep)+
      (k?checker(180,74,1.31):home(183,87,.83)+kid(160,113,'walk',teal,.68)+kid(204,113,'walk',plum,.68)))+
      arrow([v?285:77,47],[v?255:106,39],coral),
      (k?['Remember our chess games? I am moving away tomorrow.','I loved those games.','Good luck at your new school!']:
        ['I will miss our walks home.','Me too.','Let us keep in touch.'])[v],
      ['找到共同回忆。','回应同一件事。','现在才送上祝愿或约定。'][v],'话别要联系过去的经历，避免说成第一次见面。'];
  });
  const taxi=(x,y,h=1)=>at(x,y,b(-40,-17,79,22,gold,6,deep)+p('M-24-16L-16-31H17L31-16Z',sky,deep,1.4)+
    l(0,-16,0,-30,deep,2)+r(2,j=>d(j*45-23,5,7,ink))+b(-11,-37,22,6,ochre),h);
  const tower=(x,y,h=1)=>at(x,y,p('M-30 0Q-6-28-2-85H2Q5-28 30 0H15Q0-18-15 0Z',muted,ink,1.6)+
    l(-20,-21,20,-21,ink,4)+l(-11,-45,11,-45,ink,3)+l(0,-83,0,-97,ink,2.4),h);
  const palace=(x,y,h=1)=>at(x,y,b(-36,-41,72,41,coral)+r(5,j=>b(-29+13*j,-30,8,30,deep,1,gold))+
    p('M-47-42Q-23-42-14-61H14Q19-44 47-42L34-37H-34Z',gold,clay),h);
  const opera=(x,y,h=1)=>at(x,y,l(-56,0,56,0,oak,5)+r(3,j=>at(-25+j*26,0,p('M-13 0Q-6-35-35-59Q13-48 15 0Z',paper,sea,1.4),1-j*.13)),h);
  const oar=(x,y,a)=>at(x,y,l(0,-22,0,26,clay,4)+b(-4,13,8,21,clay),1,a);
  const rower=(x,y,h=1,a=0)=>at(x,y,kid(0,-3,'sit',blue,.69)+p('M-42-15H42L32 0H-33Z',orange,oak,1.5)+oar(9,-16,-35-22*sin(a))+swell(-42,3,6),h);
  const rowGear=(x,y,h=1)=>at(x,y,b(-36,-9,72,22,teal,9)+l(-19,-9,-19,13,warm,4)+l(18,-9,18,13,warm,4),h);
  drawLab('english.beijing-six-lower-pick-the-picture-after-a-stated-change','动作前后的定格','拖动翻页点核对先后。听清 after 和 before，试着在画圈之后、涂色之前停住。',[R('进度',0,100,44,'%'),C('物品',['纸','书'])],(v,k)=>{
    const z=k?+(v>=50):v<33?0:v<67?1:2;
    return [(k?double(z,['A','B'],(x,j)=>j?book(x,63,1.96):b(x-33,31,66,64,deep,4)+l(x-24,33,x-24,92,gold,2),0,0,100):
      triple(z,['1','2','3'],(x,j)=>b(x-34,29,68,72,paper,2,smoke)+(j?d(x,64,22,j===2?coral:'none',ink,2):''),0,50))+
      xdrag(42+v*2.76,142,2.76),
      (k?['Before I open it, the book is closed.','After I open it, the book is open.']:
      ['Before I draw, the paper is blank.','After I draw a circle, but before I colour it, the circle is empty.','After I colour it, the circle is red.'])[z],
      '金框是当前时刻，其他图保留作比较。','打开书以后选 B；画出圈但还没上色时选第二张。'];
  });
  drawLab('english.fltrp-wusi-six-lower-distinct-outdoor-collocations','营地里的两件任务','拖动圆点，展开地图或搭起帐篷。留意英文短语怎样同时说出动作和物件。',[R('画面进度',0,100,61,'%'),C('任务',['找方向','准备帐篷'])],(v,k)=>{
    return [landscape()+hills(97,113,.92)+tree(309,115,1.42)+
      (k?(v<10?rowGear(210,117):tent(213,127,.36+.94*v/100)):kid(163,125,'lift',teal,1.34)+trailMap(166,91,.38+v*.008))+
      xdrag(56+2.55*v,130,2.55),k?v<10?'The tent is in its bag. We need to put it up.':'Put up the tent.':'Read a map to find the way.',
      k?'put up 和 tent 连起来说。':'找路线要看地图。','分清 Read a map 和 Put up the tent。'];
  });
  drawLab('english.fltrp-wusi-six-upper-distinct-family-email','邮件里的括号指谁','点人物，再开关括号里的说明，看看姓名和位置是怎样确定的。',[C('相片焦点',['左边','右边'],1),C('邮件',['站位说明','衣着说明'],1),C('补充提示',['遮住','显示'],1)],(v,k,z)=>{
    return [double(v,['Left','Right'],(x,j)=>kid(x,106,'wave',j?leaf:plum,.92))+
      (z?readout(k?261:95,34,k?'boy in green':'Ivy',117):''),
      !z?(k?'This is Lulu with her brother.':'Here are Max and Ivy.'):
      (k?['Lulu is on the left.','The boy in green is Lulu’s brother.']:['Ivy is on the left.','Max is on the right.'])[v],
      z?'提示补充了身份或站位。':'遮住补充语后，只读已给出的人物关系。','绿色衣服这个细节说明 her brother。'];
  });
  drawLab('english.jieli6a-mark-uncertain-transport-in-a-picture-sequence','车离开时，谁在车上','拖动时间轴，观察车和人物有没有一起移动。换到公交站再听已知事实。',[R('分镜',0,100,62,'%'),C('人物',['本','莉莉'])],(v,k)=>{
    const x=77+1.92*Math.max(v-44,0)*2;
    return [landscape()+l(30,116,329,116,grey,22)+(k?
      signpost(238,47,'Bus stop',88)+kid(221,103,'stand',plum)+bike(75,103,.92)+clock(291,52,.84)+l(291,52,291+12*cos(v*3.6),52+12*sin(v*3.6),deep,2.6):
      gate(292,98,1.2)+taxi(124+Math.min(v,44)*4.16,114,.82)+kid(x,99,v<=44||v===100?'stand':'walk',blue,.92,false,0,12*v))+
      xdrag(47+v*2.66,131,2.66),
      k?'Lily is waiting at the bus stop.':v===0?'Ben is standing by a taxi.':v<=44?'The taxi leaves without Ben.':v===100?'Ben walked to the gate.':'Ben is walking to the gate.',
      k?'画面有车，未显示乘坐。':'先比较两条运动轨迹。','Ben 可以确认的路程是步行到了门口。'];
  });
  drawLab('english.jieli6a-match-a-landmark-to-its-whole-english-caption','明信片的完整地名','点城市换插画。切到完整图注，比较景点名称的大小写和前面有没有 the。',[C('城市',['北京','巴黎','悉尼'],1),C('文字',['景点名','完整图注'])],(v,k)=>{
    const name=['the Palace Museum','the Eiffel Tower','Sydney Opera House'][v],city=['Beijing','Paris','Sydney'][v];
    return [tap(0,(v+1)%3,(v===2?seaView(17,17,326,122):landscape())+cloud(85,62)+bulb(302,54,17)+
      [palace(181,107,1.3),tower(180,102,.83),opera(182,102,1.13)][v]+readout(180,123,name+(k?' in '+city:''),289)),
      k?'This is '+name+' in '+city+'.':name+'.','保留完整名称，地点是 '+city+'。','巴黎对应 the Eiffel Tower，不能借用北京图注中的 Museum。'];
  });
  drawLab('english.jieli6a-use-different-lines-for-appearance-ability-and-favourite-food','一张海报三个图标','点颜色、本领或食物图标，听句子开头如何变化。换一只动物试着复述。',[C('栏目',['外形','本领','爱吃']),C('动物',['兔子','小鸟'],1)],(v,k)=>{
    return [triple(v,['颜色','本领','食物'],(x,j)=>[k?d(x-16,62,20,coral)+d(x+16,62,20,blue):d(x,63,23,clay),
      k?hen(x,70,.95,coral)+leafBlade(x,73,1.14,-31,blue):at(x,78,bunny(0,0,2,ochreLight),.76)+arrow([x-35,98],[x-35,54]),
      k?picnic(x,66,0,1.86):leafBlade(x,43,.59,0)+p('M'+(x-13)+' 42h26l-13 57Z',orange,clay,1)][j]),
      (k?['It is red and blue.','It can fly.','It likes fruit.']:['It is brown.','It can jump.','It likes carrots.'])[v],
      ['is 后面说颜色。','can 后面接动作。','likes 后面说喜爱的食物。'][v],'三栏分别说明外形、本领和喜好，不能把会做的事当成偏好。'];
  });
  drawLab('english.jieli6b-talk-p59','跟动作读词组','拖动人物看动作，让桨、船和山坡帮你选出完整短语。',[R('行进',0,100,38,'%'),C('地点',['水边','山坡'])],(v,k)=>{
    const x=68+v*2.16,y=k?122-.57*v:104;
    return [(k?landscape()+p('M18 128L307 53L342 65V138H18Z',leaf)+l(45,128,310,57,warm,6):seaView(17,17,326,122)+cloud(252,49))+
      xdrag(x,131,2.16,k?kid(x-26,y+7,'walk',teal,.68,false,0,v*9)+kid(x+14,y-3,'walk',rasp,.68,false,0,v*9+43):rower(x,y,1.01,v*11)),
      k?'They are climbing a hill.':'They row a boat.',k?'两个人向高处走。':'船上的桨提示 row。','row a boat 对应划船，climb a hill 对应登山。'];
  });
  drawLab('english.pep-six-upper-original-who-went-where','给旅行照片找署名','点旅行者的名字，检查背景和手里的物件，再切到动作特写。',[C('剪贴页',['李','帕特','琼'],2),C('镜头',['全景','特写'])],(v,k)=>{
    return [proofBox(282,35,0,['Li','Pat','June'],v,99)+
      [seaView(21,18,197,119)+rower(116,97,k?1.72:1.03),landscape(21,18,197,119)+tree(138,126,2.31)+
       kid(76,128,'raise',teal,1.32,false,0,55)+pear(109,76,k?.68:.39),
       studio(21,18,197,119)+home(63,73,.6)+easel(145,128,k?1.8:1.25,bridge(0,-29,.37))+kid(92,129,'paint',rasp)][v],
      ['Li rowed a boat on a lake.','Pat picked pears on a farm.','June drew a bridge in town.'][v],
      ['湖面和桨提示划船。','采梨动作对应 Pat。','画板上的桥提示 drew。'][v],'June 画了一座桥，没有说明走过桥。'];
  });
  drawLab('english.routine-picture-caption','洗漱台边看宾语','拖动手的位置，在手、脸和牙齿旁停留。听动词和对象哪一个改变了。',[R('手抬高',0,100,43,'%')],v=>{
    const i=v<35?0:v<75?1:2,X=i===0?82+v*.73:i===1?230+(v-35)*.68:220+(v-75)*.76,Y=i===0?105:i===1?79-(v-35)*.14:85;
    return [studio()+oval(90,115,56,14,paper,sea,3)+wire([[53,101],[53,68],[87,68]],grey,9)+r(3,j=>drop([86,77+j*13],blue,.52))+
      face(258,62,2.13,warm,3)+r(2,j=>oval(X-6+14*j,Y+5*j,14,9,warm,clay,1))+
      (i===2?l(X-17,Y+12,256,76,blue,4)+b(245,71,19,6,paper,1,ink):r(4,j=>d(X+7*j-9,Y-8+(j%2)*8,5,paper,sea)))+
      xdrag(58+v*2.42,127,2.42),['I wash my hands.','I wash my face.','I brush my teeth.'][i],
      i===2?'看牙刷，动词改为 brush。':'洗的对象是'+(i?'脸。':'手。'),'洗手和洗脸都用 wash，宾语分别是 my hands 和 my face。'];
  });
  drawLab('english.she54-six-lower-distinct-festival-cues','同一公园，不同月份','拖动镜头看人和物品，再换照片。哪张同时有队伍和花篮？',[R('进度',0,100,35,'%'),C('记录',['五月','七月','街头'],1)],(v,k)=>{
    const x=51+1.41*v;
    return [landscape()+tree(305,105,1.3)+(k===2?l(30,40,331,40,oak,3)+r(5,i=>l(61+i*57,41,61+i*57,75)+at(61+i*57,78,fish(0,0,.63),1,7*sin(v*4+i*13))):
      r(3,j=>{const u=x+j*54;return kid(u,128,k?'walk':'hold',shades[j],.86,false,0,v*9+j*24)+
        (k?flower(u+16,100,.61)+b(u+4,93,24,14,clay):l(u+16,103,u+27,44)+kite(u+27,42,.79,shades[j]));}))+xdrag(48+2.64*v,132,2.64),
      ['In May, people fly kites in the park.','In July, people carry flower baskets in a parade.','Families hang paper fish over the street.'][k],
      ['风筝和绳子是线索。','队伍手边都有花篮。','纸鱼在街道上方。'][k],'按本次材料，七月是提花篮游行。'];
  });
  const flyer=(x,y,h=1,a=0)=>at(x,y,hen(0,0,.94)+at(0,-2,leafBlade(0,0,.81,-44,sky),1,a),h);
  const wavelet=(x,y,h=1)=>at(x,y,p('M-55 0Q-15-13 0-33Q28-58 36-26Q13-35 20-12Q27 0 56 0Z',water,river,1.7)+swell(-30,-3,3),h);
  const swimmer=(x,y,q=0)=>at(x,y,at(0,0,kid(0,20,'wave',teal,.8),1,70)+l(-4,0,19+6*sin(q),-18*cos(q),warm,5.6)+
    b(-35,2,79,11,water)+swell(-35,4,5));
  const glassware=(x,y,h=1,c=coral)=>at(x,y,oval(13,-1,10,9,'none',c,4)+b(-13,-16,28,33,c,3)+oval(1,-15,13,4,deep,c,2),h);
  const foldingFan=(x,y,h=1,a=0)=>at(x,y,arcPath([0,0],40,-147,-33,coral,1.7,true)+r(8,j=>seg([0,2],polar([0,0],40,-147+16.25*j),gold,1.4)),h,a);
  const pointerHand=(P,V)=>l(...P,...V,warm,6)+d(...V,4,warm);
  drawLab('english.she54-six-upper-distinct-animals-help','不同动物帮不同的忙','点场景换动物，拖动进度观察人和物件怎样跟它一起变化。',[R('画面推进',0,100,47,'%'),C('帮手',['小狗','山羊','小马'])],(v,k)=>{
    const x=95+1.96*v;
    return [landscape()+home(274,88,1.05)+
      [l(32,121,330,121,warm,12)+puppy(x,103)+kid(x-47,122,'walk',blue,.93,false,0,v*9),
       sheep(85,91,1.25)+p('M99 75l8-25l9 22Z',ochreLight,clay)+glassware(x,101,1,teal)+oval(x+1,87,12,3,paper),
       horse(x,94,1.27)+suitcase(x-10,85,.71,blue)][k]+xdrag(x,128,1.96),
      ['The dog helps a person find the way.','The goat provides milk for the family.','The pony carries the bags.'][k],
      ['狗在人的前方。','羊奶是食物。','背上的包随小马移动。'][k],'山羊提供奶，小马负责驮包，作用和动物要一一对应。'];
  });
  drawLab('english.she54-six-upper-distinct-landmark-location','问地点还是问特色','点地图或照片。切换景点后再听 Where 和 Why，比较两种回答。',[C('栏目',['地点','吸引力']),C('景点',['湖心公园','海边小镇'])],(v,k)=>{
    return [double(v,['Where?','Why?'],(x,j)=>j?seaView(x-67,25,134,81)+(k?boat(x-28,70,.76)+boat(x+29,89,.68):
       hen(x-22,66,.87,clay)+hen(x+19,82,.81,teal)):b(x-64,25,128,80,mint)+r(4,j=>l(x-43+25*j,30,x-43+25*j,101,paper,6))+
       (k?b(x+18,25,46,80,water):l(x-64,66,x+64,66,paper,9))+pin(k?x+7:x-45,79,k?'T':'P')),
      (k?['Where is Pine Town? It is near the sea.','Why is Pine Town famous? It is famous for its boat races.']:
       ['Where is Lake Park? In the west of the city.','Why do people visit? To see water birds.'])[v],
      v?'这一栏说明出名的原因。':'位置示意图上北下南，左边为西。','西部是位置，水鸟是来公园的理由。'];
  });
  drawLab('english.she54-six-upper-distinct-sports-report-action','运动会定格报道','拖动镜头暂停在终点前。看看现在能报道什么，换到泳池再听动词。',[R('片段',0,100,47,'%'),C('项目',['赛跑','游泳'])],(v,k)=>{
    const x=62+v*1.89;
    return [(k?b(17,17,326,122,water)+r(2,j=>l(25,44+j*65,335,44+j*65,paper,4,'9 6'))+swimmer(x,79,v*12):
      b(17,17,326,122,warm)+l(23,78,337,78,paper,3)+r(2,j=>kid(x,73+54*j,'run',j?coral:blue,.83,false,0,v*13+j*170))+
      r(11,j=>b(300,23+j*10,15,10,j%2?paper:ink,0)))+xdrag(x,130,1.89),
      k?'Sam is swimming in the pool.':'Two runners are racing side by side.',
      k?'手臂在水里移动。':'终点还在两人前方。','单凭并排奔跑的照片无法宣布谁获胜。'];
  });
  drawLab('english.yilin-6l-picture-labels','等候和行走的两格画','点路边地标换画格，再换一组图片。听图注时把地点和动作放在一起。',[C('时刻',['第一格','第二格']),C('路线',['商店旁','桥边'])],(v,k)=>{
    return [double(v,['1','2'],(x,j)=>[k?bridge(x+10,61,1.14):l(x+46,34,x+46,103,ink,5)+b(x+29,24,31,59,ink)+
      r(3,i=>d(x+45,34+i*18,6,[coral,gold,grass][i])),
      k?trailMap(x+15,57,.76):cafe(x+27,81,.84)][j]+
      r(2,m=>kid(x-37+m*27,104,j?k?'point':'walk':'stand',m?teal:rasp,.72,false,0,m*210))),
      (k?['They wait by the bridge.','They point to a map at the crossing.']:['The children wait by the lights.','The children walk past a shop.'])[v],
      v?'第二格注意手或脚的动作。':'第一格人物留在原地。','等候用 wait，经过商店用 walk past。'];
  });
  drawLab('english.fltrp-seven-lower-distinct-sports-origin','照片可以回答哪些问题','换一个问题，看看照片、个人发言和历史资料各能回答什么。拖动球或游泳者改变定格。',[R('定格位置',0,100,40,'%'),C('运动',['球赛','游泳']),C('问题',['眼前动作','个人偏好','项目起源'])],(v,k,z)=>{
    const x=91+1.74*v,y=k?89:87-33*sin(1.8*v);
    return [(k?b(17,17,326,122,water)+swimmer(x,89,8*v):landscape()+kid(57,128,'hold',teal)+kid(303,128,'hold',plum,1,true)+
      b(173,72,14,60,smoke)+l(173,72,187,72,ink,3)+ball(x,y,8))+xdrag(x,y+17,1.74)+
      tag(180,31,['照片','个人回答','资料待查'][z],122,z===2?plum:deep),
      [k?'I see a swimmer.':'Two players hit a ball across a net.',k?'I enjoy moving through the water.':'I enjoy playing with a friend.','Where did this sport begin?'][z],
      ['只描述动作。','I enjoy 表达个人喜好。','需要补历史资料。'][z],'动作照片没有交代运动起源。'];
  });
  drawLab('english.fltrp-seven-upper-distinct-animal-voice','站在石头上的鸟','点鸟切换眼前动作和一般能力。再拖动想象中的飞行轨迹，原画中的鸟仍站在哪里？',[R('想象轨迹',0,100,26,'%'),C('图注',['此刻','本领'],1)],(v,k)=>{
    const x=165+v*1.36,y=87-42*sin(.91*v);
    return [landscape()+p('M29 121L44 84H107L137 121Z',rock,clay)+
      tap(1,1-k,hen(77,65,1.13))+shade(k?1:.2,wire([[133,94],[203,65],[289,49]],sea,1.7,'3 6')+
       flyer(x,y,1,32*sin(v*14)))+tag(251,103,'想象',71,plum)+xdrag(x,128,1.36),
      k?'The bird can fly.':'The bird is standing on a rock now.',k?'can 说明能力，右边是想象。':'现在进行时描述左侧原画。','不能因为能飞，就把眼前站立改写成正在飞。'];
  });
  drawLab('english.fltrp-seven-upper-distinct-family-memory','照片背面的那句话','点照片切换正面和背面，再换一次家庭回忆。找出哪一张还缺感受。',[C('阅读层',['画面','感受']),C('主题',['花园','牵手'],1)],(v,k)=>{
    return [tap(0,1-v,landscape()+kid(99,130,k?'hold':'stand',teal,.96)+kid(k?145:246,130,k?'hold':'stand',plum,1.42,true)+
      (k?l(118,102,118,89,warm,5):smallStem(162,128,1.16))+
      (v?k?heart(243,69,1.53)+readout(263,112,'safe',109):bubble(196,40,'How did you feel?',169,true,1):
       camera(302,53,1.21))),
      (k?['Mum took my hand.','I felt safe beside her.']:['Dad and I planted a tree in the garden.','How did you feel?'])[v],
      v?k?'felt safe 说出当时感受。':'花园记录没有给出感受，保留提问。':'先读出地点或动作。','感受由说话人补充，不能只根据照片猜出。'];
  });
  drawLab('english.fltrp-seven-upper-distinct-family-scene','一张图和一周记录','拖动记录查看一周中哪些日子有证据。切换照片，比较“正在做”和“天天做”。',[R('保留记录',1,7,1,'天'),C('活动',['读书','做饭'],1)],(v,k)=>{
    return [studio()+kid(136,99,k?'hold':'read',teal,.97)+kid(216,100,k?'hold':'read',rasp,1.16,true)+
      (k?b(151,64,54,33,grey)+oval(178,64,27,6,ink):book(177,73,1.16))+
      r(7,j=>tap(0,j+1,tile(30+43*j,111,38,25,j<v?'✓':'?',j<v?mint:ice)))+xdrag(49+43*(v-1),96,43),
      v===1?(k?'They are cooking together.':'They are reading together.'):
      'We have records of '+(k?'cooking':'reading')+' together on '+['','','two','three','four','five','six','seven'][v]+' days.',
      '本周有 '+v+' 天的记录。问号表示没有记录。','原题只有一张照片，不足以写 every day。即使补齐这一周，也只代表这一周。'];
  });
  const bed=(x,y,h=1)=>at(x,y,b(-46,-16,92,19,clay)+b(-48,-39,7,54,oak)+b(38,-12,7,27,oak)+
    b(-41,-29,84,13,paper,5,smoke)+b(-39,-37,30,13,ice,3)+b(-11,-30,54,26,sea),h);
  const desk=(x,y,h=1)=>at(x,y,b(-37,-37,74,9,oak)+r(2,i=>b(-31+55*i,-28,8,28,oak))+book(2,-43,.69),h);
  const clock=(x,y,h=1)=>at(x,y,d(0,0,19,paper,ink,1.5)+wire([[-7,-6],[0,0],[11,0]],coral,2),h);
  const star=(x,y,h,c=gold)=>polygon(Array.from({length:10},(_,j)=>polar([x,y],j%2?h*.5:h,j*36-90)),c,clay,1);
  const chair=(x,y,h=1)=>at(x,y,b(-15,-25,30,9,oak,2)+l(-13,-41,-13,-1,clay,4)+l(13,-17,13,-1,clay,4),h);
  const keyArt=(x,y,h=1)=>at(x,y,d(-14,0,11,'none',ochre,5)+l(-2,0,28,0,ochre,6)+l(24,1,24,10,ochre,5)+l(16,1,16,7,ochre,5),h,-32);
  const paperBoat=(x,y,h=1)=>at(x,y,p('M-35-13L-22 5H23L35-13L0-7Z',paper,deep,1.4)+p('M-16-6L0-27L17-6Z',gold,clay,1.2),h);
  drawLab('english.fltrp-seven-upper-distinct-festival-clues','节庆动作慢镜头','点人物切换节目，拖动画面看扇子和水滴怎样移动。遮住道具再听，少了哪一条证据？',[R('动作进度',0,100,47,'%'),C('活动',['泼水','扇舞'],1),C('道具',['显示','遮住'])],(v,k,z)=>{
    return [tap(1,1-k,landscape()+r(2,j=>kid(74+j*212,127,k?'cheer':'hold',j?rasp:blue,1.15,!!j)+
      (z?'':k?foldingFan(95+j*170,68,1.05,40*sin(v*3.6+j*90)):r(6,m=>drop([101+j*160+(1-j*2)*(v*1.36+m*4),89-42*sin(v*1.8)+m*4],river,.62)))))+
      xdrag(39+v*2.82,130,2.82),
      z?'What are they holding?':k?'The dancers are waving long fans.':'They splash water on each other.',
      z?'先别猜节庆名称，找回道具。':k?'既有舞蹈也有长扇。':'注意水滴的轨迹。','要把活动与对应画面一起读。'];
  });
  drawLab('english.fltrp-seven-upper-distinct-photo-meaning','照片说明和纪念意义','切换所见和回忆。换一张照片，看看礼物的来历需不需要额外信息。',[C('图注',['肉眼可见','回忆']),C('相片',['杯子','野餐'])],(v,k)=>{
    return [tap(0,1-v,landscape()+(k?tree(86,113,1.76)+r(3,j=>kid(141+j*43,121,'stand',shades[j],j===1?.69:1.09)):
      kid(99,126,'hold',plum,1.41)+glassware(136,87,.96))+
      (v?k?subline(bubble(253,44,'My first picnic',156,true,-.8)):subline(bubble(225,44,'Who gave it to her?',187,true,-.7)):
        eye(285,54,1.61))),
      (k?['My family stands by a tree.','It reminds me of our first picnic.']:['Grandma holds a red cup.','Who gave her the cup?'])[v],
      v?'回忆要由当事人说明。':'仅描述家人和物件。','杯子是红色的可以直接看见，来历需要再问。'];
  });
  drawLab('english.fltrp-wusi-seven-lower-distinct-leaflet-sections','沙漠折页编辑台','点折页切换位置、昼夜和问答。再切换白天和夜间，找出还有哪种资料需要补。',[C('栏目',['位置','昼夜','问题'],1),C('时段',['白天','夜间'])],(v,k)=>{
    return [r(3,j=>moodCard(0,v,j,20+j*108,19,104,118,at(72+j*108,73,
      [trailMap(0,0)+pin(0,8,'D'),(k?d(0,-19,18,paper)+d(9,-22,17,night):bulb(0,-17,17))+p('M-48 48Q-12-12 48 30V58H-48Z',sand),
      txt(0,11,'?',75,k?paper:deep,43)][j]),k?night:ice)),
      ['Where is the desert? Here is a map.',k?'What is it like in the desert at night?':'What is it like during the day?',
      'How does the temperature change from day to night?'][v],
      ['位置栏放地图，图为示意。','昼夜景象可以对照。','温度差要用测量资料回答。'][v],'比较昼夜的栏目可以问气温如何变化，不在图上虚填温度。'];
  });
  drawLab('english.fltrp-wusi-seven-lower-distinct-picture-match','未来厨房的关键物件','拖动显示进度，看星形食物或冰箱清单逐一出现。听发言中哪个动词要求这些细节。',[R('完成项目',0,4,2,'项'),C('想法',['打印机','冰箱'])],(v,k)=>{
    return [studio()+b(42,24,107,104,glass,8,deep,2)+
      (k?l(42,57,148,57,deep,2)+l(134,67,134,94,deep,5)+b(179,26,133,93,night)+
        r(v,j=>picnic(199,39+22*j,j%3,.66)+txt(254,44+22*j,['apples','bananas','lettuce','oranges'][j],77,paper,13)):
      b(54,54,83,55,ink)+b(86,55,19,25,teal)+l(92,102,311,102,oak,7)+r(v,j=>star(118+j*55,87,16)))+xdrag(65+59*v,130,59),
      k?'A screen lists the food left in our fridge.':'The machine prints stars from a food mix.',
      '画面展示设想，已有 '+v+' 项。','只画厨房不够，lists 提示还要有余量清单。'];
  });
  drawLab('english.fltrp-wusi-seven-lower-distinct-route-title','上学路上的一段短片','拖动片段，看两名学生从船走到岸上。再切换到标题，提出阅读时要追踪的问题。',[R('下船进度',0,100,69,'%'),C('依据',['画面','标题'])],(v,k)=>{
    const x=79+v*1.69;
    return [landscape()+b(17,92,126,47,water)+boat(87,106,1.57)+l(122,90,302,90,clay,8)+
      r(2,j=>kid(x+21*j,86,'walk',shades[j],.66,false,0,v*12+180*j))+
      (k?tag(180,32,'When the road to class is long',263):'')+xdrag(x,129,1.69),
      k?'What makes the trip to school difficult?':v<24?'Two pupils are on a boat.':v<50?'Two pupils are getting off a boat.':'The two pupils have left the boat.',
      k?'标题提示关注路程，但困难要在报道里找。':'只写这一刻的位置与动作。','画面能说两名学生下船，不能直接说明全部困难。'];
  });
  drawLab('english.fltrp-wusi-seven-upper-distinct-room-photo','从镜头看房间','点床、钟和书桌，切换位置和评价。听 in the background 对应哪个物品。',[C('焦点',['左侧','后方','右侧'],2),C('问法',['位置','看法'])],(v,k)=>{
    return [studio()+r(3,j=>tap(0,j,b(22+j*106,22,102,110,v===j?'#ffce5f50':'transparent',6,v===j?ochre:smoke)+
      [bed(72,108,.94),clock(180,57,1.23),desk(288,122,1.16)][j]+(k&&v===j?heart(75+j*106,34,.76):''))),
      (k?['I like this bed.','I think that clock looks strange.','I like the desk.']:
        ['The bed is on the left.','The clock is in the background.','The desk is on the right.'])[v],
      k?'这些是说话人的看法。':'位置按照片视角判断。','书桌在右，钟在背景里。'];
  });
  drawLab('english.live-update-distinguish-current-view-from-earlier-clip','回放、直播和缺时间的照片','现在是 11:20。点选不同资料，再遮住时间角标，看还能不能写“现在”。',[C('镜头',['回放','更新','无时间'],1),C('角标',['显示','遮住'])],(v,k)=>{
    return [triple(v,['A','B','C'],(x,j)=>[gate(x,96,1.19),panes(x,75,.81),sign(x+12,63,'Exit',58)][j]+kid(x-16,108,'walk',plum,.69)+
      tag(x,32,k?'?':['09:00','11:20','?'][j],78,k?deep:j===1?jade:plum)),
      k?'When was the picture taken?':['At nine, Mira was at the gate.','It is eleven twenty. Mira is in the hall.','Mira is near the exit in this photo. When was it taken?'][v],
      k?'去掉时间后，先核对来源。':v===1?'更新时刻与现在一致。':'只说片段里能确认的事。','九点回放不能定位现在的人。无时间的照片要查拍摄时刻。'];
  });
  drawLab('english.pair-sound-action-and-image-cues-to-recall-english','折起和展开','点动作，再拖动纸边。试一次遮住字幕听英文，检查单词和纸张运动是否一致。',[R('动作进度',0,100,46,'%'),C('动作',['折起','展开'])],(v,k)=>{
    const t=k?100-v:v,x=299-t*2.38,y=63-13*sin(t*1.8);
    return [b(17,17,326,122,mint)+b(61,60,119,70,paper,1,deep)+l(180,60,180,130,ink,2,'3 5')+
      polygon([[180,60],[x,y],[x,y+70],[180,130]],t>50?gold:sky,deep,1.5)+
      arrow([k?84:268,35],[k?268:84,35],jade)+xdrag(x,y+36,k?2.38:-2.38),
      k?'Unfold the paper.':'Fold the paper.',k?'把右半张从左侧翻回，纸面展开。':'把右半张向左翻，纸面重合。','听动作、看纸边，撤掉词卡再试。'];
  });
  drawLab('english.pep7-clubs-separate-a-visible-action-from-a-club-guess','能从动作认定社团吗','点照片，再选提出猜想或追问。观察哪些信息始终没有显示。',[C('活动',['画牌子','搬椅子','拿相机']),C('语气',['描述','推测','求证'])],(v,k)=>{
    const item=['art','drama','photo'][v];
    return [triple(v,['A','B','C'],(x,j)=>[sign(x,59,'FEST',54)+kid(x-25,105,'paint',teal,.7)+kid(x+26,105,'paint',plum,.7,true),
      chair(x,92,.81)+kid(x-31,106,'hold',teal,.86)+kid(x+31,106,'hold',plum,.86,true),tree(x+22,89)+kid(x-10,105,'hold',teal,.96)+camera(x+8,75,.68)][j]+
      (v===j?badge(x,33,['眼见','猜想','询问'][k],plum,81):'')),
      [ ['They are painting a sign.','Two pupils are moving chairs.','He is holding a camera.'][v],
      (v===2?'He':'They')+' might be in the '+item+' club.',(v===2?'Is he a member':'Are they members')+' of the '+item+' club?'][k],
      ['只说正在做的事。','might 提醒还有别的可能。','直接向当事人确认身份。'][k],'搬椅子不代表已加入戏剧社。'];
  });
  const routeLine=(x,y,w,h)=>wire([[x,y],[x+w*.22,y-h*.68],[x+w*.43,y-h*.52],[x+w*.73,y-h],[x+w,y-h*.62]],ochre,3,'5 5');
  const glyph=(x,y,h=1)=>at(x,y,stroked('M-8-18L-4-23L1-12L7 9Q15 19 18 2',ochre,6)+p('M11 3L9-7L26-9L20 3Z',gold,clay,1)+
    r(3,j=>d(1+2*j,-11+5*j,1.6,paper)),h);
  const grassHill=(x,y,h=1,bare=false)=>at(x,y,p('M-66 0Q-52-48-12-68Q26-84 68 0Z',bare?rock:grass)+
    r(6,j=>bare?at(-39+14*j,-8-j*9%28,p('M-13 0L-4-11L10-6L15 0Z',muted,clay,1)):
      tree(-41+16*j,-5-j*8%26,.81)),h);
  const storage=(x,y,h=1)=>at(x,y,r(3,j=>b(-20+(j%2)*20,-16-Math.floor(j/2)*16,19,16,warm,0,clay,1.2)+l(-15+(j%2)*20,-12-Math.floor(j/2)*16,-5+(j%2)*20,-4-Math.floor(j/2)*16,clay,2)),h);
  const parcelBoat=(x,y,h=1)=>at(x,y,p('M-43-12H43L33 0H-33Z',coral,ink,1.4)+swell(-37,3,5)+storage(0,-12,.97),h);
  const mill=(x,y,h=1,theta=0)=>at(x,y,l(0,0,0,-49,muted,5)+
    r(3,j=>at(0,-49,p('M0 0Q-10-15 0-37L5-4Z',paper,deep,1.5),1,j*120+theta))+d(0,-49,5,orange),h);
  drawLab('english.sflep-seven-lower-explain-a-cover-picture-from-a-new-readers-viewpoint','让新读者猜对场景','拖动封面设计进度，让关键物件逐渐显现。换成纸船故事，看读者会在哪里寻找朋友。',[R('线索清晰度',0,100,76,'%'),C('封面',['雪地','纸船'])],(v,k)=>{
    return [b(17,17,326,122,deep)+b(30,23,11,110,teal)+
      (k?seaView(49,24,284,108)+shade(1-v/100,boat(185,85,1.49))+shade(v/100,
        b(49,24,65,108,grass)+b(255,24,78,108,grass)+home(293,85,.84)+bridge(182,65,1.79)+paperBoat(185,107,1.16)):
        landscape(49,24,284,108,pool,snow)+tree(102,98,1.38)+specks(71,61,33,244,93)+shade(v/100,keyArt(211,102,1.73)))+
      xdrag(56+v*2.57,129,2.57),k?v<50?'Is the story set at sea?':'The paper boat under a city bridge suggests a stream in town.':
      v<50?'What is hidden in the snow?':'Which door might this key open?',
      k?'对照故事里的城市小河，补上桥和纸船。':'让读者从钥匙想到尚未揭晓的门。','封面理由需要同时说出画面物件和它引发的疑问。'];
  });
  drawLab('english.she54-seven-lower-distinct-scene-performers','从舞台人数认节目','点选两个舞台全景，切换焦点看乐器和队形。听英语节目介绍。此处只朗读语言。',[C('舞台',['独奏','合唱'],1),C('视角',['全景','焦点'])],(v,k)=>{
    return [double(v,['A','B'],(x,j)=>b(x-71,24,142,83,night)+
      (j?r(3,q=>r(4,i=>face(x-47+28*i,38+q*22,.72)))+kid(x+48,105,'cheer',teal,.83):
        kid(x-13,103,'hold',teal,1.19)+glyph(x+8,74,1.15))+
      (j===v&&k?(j?r(3,q=>b(x-61,27+22*q,111,22,'none',5,gold,1.4)):d(x+17,67,35,'none',gold,2)):'')),
      v?'A teacher leads three rows of singers. It is a school choir.':'One pupil plays the saxophone alone. It is a solo.',
      v?'三排同学一起唱，有老师指挥。':'画面中只有一位演奏者。','solo 是独奏，choir 指合唱团。'];
  });
  drawLab('english.she54-seven-upper-distinct-film-quality','推近镜头看效果','拖动镜头靠近演员，比较画面能交代的环境与表情。切换评论角度，听特点怎样连到效果。',[R('推近',0,100,51,'%'),C('评论',['镜头','配乐设想'])],(v,k)=>{
    const h=1.1+v*.023;
    return [landscape(17,17,326,122,glass,grey)+shade(1-v/100,tree(68,100,1.43)+bench(275,104,.99))+
      face(174,80,h,warm,1)+l(42,51,42,29,paper,3)+l(42,29,64,29,paper,3)+tag(286,36,k?'声音设想':'镜头',80)+xdrag(44+v*2.71,128,2.71),
      k?'Could quiet music help us notice how lonely the boy feels?':v<40?'How does the wide shot show his surroundings?':'Does the close view help us read his expression?',
      v<40?'远景保留更多环境信息。':'推近后面部变化更醒目，不能仅凭表情断言感受。','把特征与观众的体验联系起来，才说清为什么有效。'];
  });
  drawLab('english.she54-seven-upper-distinct-landscape-roles','河道和山路的去向','拖动货船或行人，追踪起点与终点。换看解说，听清自然条件和人类活动如何联系。',[R('行进',0,100,34,'%'),C('路线',['农场到镇上','山路到旅店'])],(v,k)=>{
    const x=60+v*2.46,y=k?116-22*sin(v*1.8):117;
    return [(k?landscape()+hills(107,113,1.01)+routeLine(47,123,251,31)+cafe(290,92,.91,'INN'):
      seaView(17,17,326,122)+home(70,81,.78)+cow(108,71,.5)+r(2,i=>home(253+i*53,81,.84)))+
      xdrag(x,132,2.46,k?kid(x,y,'walk',blue,.72,false,0,v*11):parcelBoat(x,y,.89)),
      k?'Mountain paths bring walkers to the village. Many stay at local inns.':'Farmers use the river to take goods to town.',
      k?'步行者和旅店组成接待游客的线索。':'货物随着船沿河移动。','说清自然条件提供的作用，不能只罗列山、河、船。'];
  });
  drawLab('english.yilin-seven-lower-distinct-documentary-check','看得出哪座山更高吗','拖动右侧镜头改变取景大小。切换证据栏，找出比较真实高度还缺什么。',[R('右镜头缩放',60,116,83,'%'),C('比较',['表面','海拔'])],(v,k)=>{
    return [halves(sky,sky)+grassHill(96,118,1.12)+grassHill(260,118,v/100,true)+
      (k?r(2,j=>tag(94+166*j,34,'? m',75,plum)):r(2,j=>tag(94+166*j,34,j?'rocks':'trees',87)))+xdrag(196+(v-60)*2.19,128,2.19),
      k?'Which hill is higher? We need both heights above sea level.':'One hill has trees. The other has bare rocks.',
      k?'镜头缩放不等于海拔变化。':'表面差异可以直接比较。','比较哪座更高，需两座山同一基准的海拔值。'];
  });
  drawLab('english.yilin-seven-upper-distinct-custom-evidence','在同一张节庆地图上找地点','点照片找到当地的动作，再打开地点签。留意描述范围能否扩大。',[C('场景',['湖镇','河镇','一座村庄']),C('地点签',['隐藏','打开'],1)],(v,k)=>{
    return [triple(v,k?['Lake Town','River Town','one village']:['A','B','C'],(x,j)=>[
      seaView(x-45,27,90,78)+paperBoat(x,75,.89),kid(x-8,104,'hold',teal,.98,false,3)+noise(x,58,4),
      home(x+16,70,.65)+kid(x-14,105,'cheer',rasp,.92)][j]),
      ['At Lake Town, people float paper boats.','At River Town, people sing.','People dance in that village.'][v],
      '核对地点与动作，只说明材料提到的范围。','one village 只说明这个村庄，不能推广到所有地方。'];
  });
  drawLab('english.describe-a-weather-photo-without-inventing-time-or-place','照片档案缺了什么','点照片切换素材，再选档案栏目。缺少的时间或地点应保持待查。',[C('照片',['街道','倒树']),C('栏目',['所见','时间','地点'])],(v,k)=>{
    return [tap(0,1-v,landscape()+(v?at(72,111,tree(0,0,1.9),1,71)+at(215,116,tree(0,0,1.76),1,74):
      b(18,86,323,51,grey)+ovalPond(168,107,1.63)+home(70,85,.82))+tag(180,36,['照片','Date ?','Place ?'][k],135,k?plum:deep)),
      [v?'Two trees are down in the picture.':'Water covers part of the street.','The date needs checking.','The location needs checking.'][k],
      k?'画面没有这个字段，暂时留空。':'只记录直接可见的事实。','看到树倒地可以写进档案；地点需另查。'];
  });
  drawLab('english.fltrp-eight-lower-distinct-camp-sharing','两个人怎样完成一件事','拖动两份记录靠近，或把营地点移到地图上。听 while 连接的动作和共同目的。',[R('合作进度',0,100,57,'%'),C('任务',['营地','行李'])],(v,k)=>{
    const x=273-v*.96;
    return [landscape()+kid(64,119,'hold',teal)+kid(298,121,'hold',plum,1,true)+
      (k?b(111,41,60,67,paper,2,deep)+b(x,41,56,67,paper,2,deep)+r(4,j=>l(122,53+14*j,153,53+14*j,teal)+l(x+9,53+14*j,x+43,53+14*j,rasp)):
        trailMap(164,81,1.42)+pin(x,83,'C'))+xdrag(x,128,-.96),
      k?'We put our lists together to find the missing bags.':'Bo held the map while Lin marked the camp.',
      k?'合并清单为了查找遗漏。':'两人共同完成营地标记。','分别写出分工，再说明两件事怎样服务同一个目标。'];
  });
  const wheat=(x,y,h=1,a=0)=>at(x,y,l(0,0,0,-52,ochre,2)+r(8,i=>at(i%2?3:-3,-19-i*4.1,oval(0,0,3,6,gold,ochre,1),1,i%2?44:-44)),h,a);
  const medal=(x,y,h=1)=>at(x,y,wire([[-13,-25],[0,0],[13,-25]],coral,7)+d(0,7,15,gold,ochre,1.6)+star(0,7,10,orange),h);
  const letter=(x,y,h=1)=>at(x,y,b(-30,-17,60,34,paper,3,deep)+wire([[-29,-16],[0,1],[29,-16]],deep,1.5)+d(0,2,5,coral),h);
  const shield=(x,y,h=1)=>at(x,y,p('M-59-53Q0-40 59-53V9Q55 42 0 58Q-55 42-59 9Z',night,ochre,2.7),h);
  const binocs=(x,y,h=1)=>at(x,y,r(2,i=>d(-17+i*34,0,16,deep,ink)+d(-20+i*34,-3,10,water)),h);
  const crane=(x,y,h=1)=>at(x,y,r(2,i=>l(i*7,0,i*10,25,deep,1.5))+oval(-2,-6,17,9,paper,deep,1)+
    p('M-7-7L-24-12L-14-2Z',ink)+stroked('M13-5Q9-35 16-31',deep,5)+d(16,-31,6,paper,ink,1)+glint(18,-31,2)+
    p('M21-32L37-30L21-29Z',ochre)+d(15,-36,3,coral),h);
  drawLab('english.fltrp-eight-lower-distinct-logo-meaning','从图形到队徽寓意','拖动两个环使它们相连，或让太阳升起。切到寓意一栏，听 stand for 怎样解释设计。',[R('构图进度',0,100,64,'%'),C('队徽',['圆环','太阳']),C('说明',['图形','寓意'])],(v,k,z)=>{
    return [b(17,17,326,122,ice)+shield(112,76,.94)+(k?bulb(112,93-.48*v,16)+b(66,88,93,14,deep)+l(65,87,159,87,water,3):
      d(80+v*.21,75,23,'none',teal,6)+d(144-v*.21,75,23,'none',gold,6)+arcPath([80+v*.21,75],23,14,76,teal,6))+
      (z?readout(255,75,k?'New starts':'Teamwork',138):eye(254,75,1.91))+xdrag(34+2.84*v,132,2.84),
      z?(k?'The rising sun stands for a fresh beginning.':'The linked rings stand for teamwork.'):
      k?'The sun rises above the line.':v<43?'The two rings move closer.':'The rings overlap.',
      z?'这里读的是成品的设计说明。':'先说看得见的形状。','新起点是队员赋予太阳的含义。'];
  });
  drawLab('english.fltrp-eight-lower-distinct-nature-categories','同一座山里的三种活动','拖动进度，观察望远镜、风机和新路。听图注中哪一种自然资源被用来发电。',[R('进度',0,100,39,'%'),C('画面',['观景','风力发电','修路'],1)],(v,k)=>{
    return [landscape()+hills(244,108,1.03)+
      [kid(86,122,'hold',plum)+binocs(92,75-v*.09,.71),wind(49,52)+mill(132,118,1.04,v*7)+mill(262,111,.71,v*7)+
       b(37,103,44,22,deep)+b(40,106,.38*v,16,gold),l(39,128,39+2.67*v,128-.45*v,warm,13)+signpost(69,62,'Road',68)][k]+xdrag(49+v*2.58,131,2.58),
      ['Visitors admire the view.','Wind turns the turbines to produce electricity.','A new road changes the landscape.'][k],
      ['欣赏自然。','风是资源，电是产物。图示不表示发电量。','修路改变地表。'][k],'利用风力发电，说明自然资源时选 wind。'];
  });
  drawLab('english.fltrp-eight-lower-distinct-seasonal-art','节气画面的资料注释','点插画切换主题，打开注释看文化含义还需要什么说明。',[C('画面',['麦田','餐桌']),C('资料栏',['看画','查注释'])],(v,k)=>{
    return [tap(0,1-v,landscape()+[r(14,j=>wheat(47+j*20,116,.8+j%3*.19,j%2?8:-10))+kid(122,124,'hold',teal)+kid(251,126,'hold',plum)+r(2,j=>stroked('M'+(141+129*j)+' 96q14 17 23 3q-4 15-19 4Z',deep,1.4,smoke)),
      oval(180,85,133,45,warm,clay,2)+feast(117,87,1.32)+picnicCake(219,77)+picnicCake(265,96)][v]+
      (k?tag(181,34,v?'Date and meaning ?':'Special occasion ?',231,plum):eye(180,39))),
      k?'Which note connects this scene to a special day?':v?'Food is set out on a table.':'Two people are cutting wheat.',
      k?'缺少说明时留下问题。':'只描述画中的人物、物品和活动。','一桌食物不直接证明节日，仍要找到相应注释。'];
  });
  drawLab('english.fltrp-eight-upper-distinct-myth-image','故事画和现场记录','点击故事画换场景，切换资料身份。听哪些描述能由图支持，哪些数据需要另找。',[C('画面',['十日','巨人与浪']),C('问题',['画中所见','记录范围'])],(v,k)=>{
    return [tap(0,1-v,(v?seaView(17,17,326,122)+wavelet(263,109,1.28)+wavelet(150,124)+kid(77,126,'point',rasp,1.61):
      landscape(17,17,326,122,sun,warm)+r(10,j=>bulb(49+65*(j%5),42+37*Math.floor(j/5),11)))+
      tag(190,123,k?'Measurements ?':'Story illustration',163,k?plum:deep)),
      k?'This story illustration gives no field measurements.':v?'The artist shows a giant and waves.':'The picture shows ten suns in a traditional tale.',
      '画作能说明描绘了什么。','原题是传说场景，没有现场实测记录。'];
  });
  drawLab('english.good-read-distinguish-a-visible-reading-clue-from-an-unconfirmed-genre','借阅标签能补上哪些信息','拖开遮挡阅读封面标签。换一张照片，判断书名、书类和感受是否都有依据。',[R('揭开标签',0,100,63,'%'),C('书籍',['绿皮书','船图','诗集'])],(v,k)=>{
    const clear=v>=90&&k!==1;
    return [studio()+panes(71,63)+kid(116,124,'read',teal,1.5)+b(184,25,145,105,k===1?deep:k===2?plum:jade,7)+
      (k===1?boat(254,85,1.04):v>=90?readout(256,60,k?'Poetry':'Moon Roads',126)+(k?'':readout(256,97,'Science fiction',129)):'')+
      b(188+v*1.36,32,Math.max(1,136-v*1.36),92,smoke,2)+xdrag(188+v*1.36,127,1.36),
      clear?(k?'The label says poetry. The reader may be enjoying it.':'The label says Moon Roads, a science fiction story.'):
      k===1&&v>68?'A ship is on the cover, but we cannot see the title.':'The title is not clear.',
      clear?'标签确定书类，微笑只提示可能的心情。':'封面还不足以确定书名。','不能从一艘船猜出书名或内容。'];
  });
  drawLab('english.pep8-mark-a-feeling-in-a-photo-as-an-inference','照片里能看见心情吗','点照片看表情和物件，再打开想法框，听 may 怎样保留不确定性。',[C('镜头',['座椅','信封','奖牌'],1),C('表达',['事实','带推测'])],(v,k)=>{
    const a=['Kai is frowning at an empty chair.','She is smiling at a closed envelope.','Leo is looking at a medal.'][v];
    return [triple(v,['A','B','C'],(x,j)=>face(x-10,49,1.25,warm,j===0?1:0)+
      [chair(x+12,104,.91),letter(x+7,85,.99),medal(x+15,82,.92)][j]+(v===j&&k?txt(x+28,48,'?',31,plum,25):'')),
      a+(k?' '+['He might be worried.','She may be excited.','He may be proud.'][v]:''),
      k?'might 和 may 标明推想。':'先写可以指出来的物件、动作和表情。','能看见微笑，不能确认信从哪里来或写了什么。'];
  });
  drawLab('english.sh8-comics-attach-a-relative-time-caption-to-the-right-panel-anchor','几分钟后，从哪一格算','点不同分镜，跟随上一格的时间往后算。切换两组记录，区分同一天与第二天。',[C('画格',['第一格','第二格','第三格'],1),C('记录',['展厅','球场'])],(v,k)=>{
    return [triple(v,k?['2:00','2:15','2:25']:['9:00','9:05','Next day'],(x,j)=>k?[gate(x,96)+kid(x-16,97,'walk',blue,.76),
      kid(x-19,102,'kick',teal),kickball(x,68,1.77)+flag(x+28,83,.82)][j]:[gate(x,99)+b(x-17,61,34,36,oak),keyArt(x,74,1.19),gate(x,97)+kid(x,99,'wave',plum,.75)][j]),
      (k?['Tom arrives at two.','The game starts at two fifteen.','Ten minutes later, Tom scores at two twenty-five.']:
      ['Jia closes the display at nine.','Five minutes later, she returns the key.','The display opens again the next day.'])[v],
      k?'十分钟从 2:15 开始算。':'归还钥匙和重新开馆属于不同日期。','相对时间要先找对起算事件。'];
  });
  drawLab('english.sh8-comics-distinguish-spoken-words-thoughts-and-narration-in-panels','谁听得见这句话','点栏目区分对白、心声和时间说明。换成查地图，观察能不能紧跟着写同伴口头回答。',[C('栏目',['说出口','心里想','时间框']),C('内容',['呼唤','地图'])],(v,k)=>{
    const a=(k?['I should check the map.','I should check the map.','At noon.']:['Over here!','I hope they see me.','A minute later.'])[v];
    return [landscape()+kid(84,126,'wave')+kid(283,124,v?'stand':'wave',plum,1,true)+(k?trailMap(163,101,.81):tree(198,118))+
      subline(v===2?tag(180,36,a,162):bubble(135,34,a,205,v===1,-.77))+(v===0?noise(98,80,4):''),
      a,['对方可以听见这句。','心声只向读者展示。','时间由旁白交代。'][v],'若同伴紧接着回答查地图的建议，前一句要说出口，或另补可听见的线索。'];
  });
  drawLab('english.sh8-comics-revise-a-caption-after-a-readers-specific-interpretation','修一处就能读懂吗','点分镜替换一处信息。选择误读类型，看看改动应该落在时间、指代还是气泡尾巴。',[C('稿件',['初稿','修订']),C('误读',['人物物件','先后','发言人'])],(v,k)=>{
    const s=k===0?v?'Later, Yan brought the map.':'Later, he brought it.':k===1?v?'The next morning, we met again.':'Later, we met again.':'Let us walk.';
    return [tap(0,1-v,landscape()+kid(73,128,'hold',teal)+kid(272,128,'hold',plum,1,true)+
      (k===0?trailMap(115,98,.59)+bag(241,101,.7)+tag(45,68,'Yan',39):k===1?bulb(179,92,19):taxi(166,101,.86)+tag(103,69,'Jo',40)+tag(239,69,'Ben',42))+
      subline(k===2?bubble(174,38,s,248,false,v?-1.26:1.26):tag(180,34,s,294))),
      s,v?['补出姓名和物件。','补清第二天早晨。','气泡尾巴指向 Jo。'][k]:'读者可能误解'+['他和它各指什么。','是否同一天。','是谁说的。'][k],
      '误读时间，只改时间图注；误读说话人，调整气泡指向。'];
  });
  drawLab('english.sh8-space-write-an-english-picture-caption-limited-to-the-action-and-visibility-in-the-frame','舷窗旁的空间站记录','点机位查看手里的设备，再选“下一格”。听还需要哪些记录才能断定结果。',[C('设备',['看窗外','读平板','相机']),C('画格',['当前','下一格'])],(v,k)=>{
    return [b(17,17,326,122,night)+specks(70,28,26,304,105)+d(277,75,51,river,paper,5)+
      p('M234 50L249 38L286 53L281 72L251 82ZM304 73L325 80L312 104L295 116L276 103Z',grass)+
      (k?b(25,23,308,109,ice)+txt(180,77,'No frame',211,plum,21)+tag(183,111,['窗边','平板旁','相机旁'][v],134):
      kid(88,125,'hold',teal,1.43)+[arrow([112,57],[218,58],gold),b(106,66,50,49,smoke)+txt(131,92,'12',33)+smallStem(185,129),camera(121,72,1)][v]),
      k?'What happened next? We need another record.':['A crew member looks out at Earth.','A crew member checks numbers beside a plant tray.','A crew member holds a camera near the window.'][v],
      k?'后续画面缺失。':'这一格只能确认当下的动作。','读数不能证明植物长了多少，拿着相机也不能说明拍摄结果。'];
  });
  drawLab('english.she-eight-lower-distinct-art-clues','剪纸和陶艺的变化','拖动作品进度，看材料怎样从纸张或泥团变成作品。听材料词和艺术形式。',[R('成形过程',0,100,67,'%'),C('材料',['红纸','黏土'])],(v,k)=>{
    const w=23+.48*v;
    return [studio()+(k?oval(180,115,92,16,grey,deep,2)+polygon([[180-w,61],[180+w,61],[204,113],[156,113]],ochreLight,oak)+
      oval(180,61,w,16,clay,oak,2)+oval(180,61,w*.8,11,oak)+arcPath([180,88],42,5,43,clay,2):
      shade(1-v/100,b(134,27,92,96,coral,1))+shade(v/100,papercut(180,76,2.11)))+
      xdrag(49+v*2.62,129,2.62),k?'The student shapes wet clay into a bowl. This is pottery.':'The artist cuts shapes in red paper. This is paper cutting.',
      k?'碗口随进度变宽。':'纸花上的镂空逐渐显现。','pottery 是艺术形式，clay 是材料。'];
  });
  drawLab('english.she-eight-lower-distinct-artwork-detail','从作品标签走到画面','点击作品切换画面，点“找细节”看观众能定位到哪里。',[C('作品',['小巷','市场']),C('介绍',['第一句','找细节'])],(v,k)=>{
    return [tap(0,1-v,landscape()+(v?kid(89,129,'hold',teal,1.25)+r(3,j=>ball(121+j*17,78-j%2*16,9,saffron))+
      kid(273,127,'hold',plum,1.22,true)+b(198,64,52,60,warm,2,clay)+p('M198 64L232 81L250 64Z',ochreLight):
      p('M137 133L165 26H196L223 133Z',warm)+r(2,j=>home(92+176*j,119,1.41)+b(81+176*j,88,22,32,gold,1,oak)))+
      (k?r(2,j=>d(...(v?[[139,77],[225,90]]:[[91,101],[267,101]])[j],31,'none',rasp,2.4)):tag(178,34,v?'Busy Market':'Quiet Lane',144))),
      (v?['I love this busy market.','A boy balances three oranges as a seller folds a paper bag.']:
      ['This painting is called Quiet Lane.','Two yellow doors face a narrow path.'])[k],
      k?'两处标记对应句中能指认的细节。':'标题和喜好没有说清楚具体画面。','写出具体数量、物件、动作，帮助读者定位。'];
  });
  const frames=(x,y,points=false)=>at(x,y,l(-19,0,19,0,ink,3)+r(2,j=>points?star(j*49-24,0,25,glass):d(j*49-24,0,19,glass,deep,2)));
  const headphones=(x,y,h=1)=>at(x,y,arcPath([0,0],19,170,364,deep,4)+r(2,j=>b(j*35-22,-5,9,15,blue,3,ink)),h);
  const cane=(x,y,h=1)=>at(x,y,l(0,0,0,-47,jade,2)+leafBlade(0,-5,.81,28)+leafBlade(0,-13,.62,-47)+b(-3,-55,6,18,clay),h);
  const environment=(v,k=0)=>landscape(17,17,326,122,sky,v===0?water:grass)+
    (v===0?r(9,j=>cane(45+j*29,122+j%2*13,.82+sin(j*45)*.16))+(!k?crane(179,74,.86)+crane(257,73,.96):''):
     v===1?r(17,j=>tree(47+j*57%269,76+j*31%53,.98+j*.026)):
     tree(295,89,.82)+r(37,j=>leafBlade(37+(j*31%288),100+j*47%38,.47,-13)));
  drawLab('english.she-eight-lower-distinct-style-clues','把评价和款式分开','点眼镜或帽子，观察镜框形状和帽带。换成评价时，哪些依据还没有给出？',[C('展台',['圆框','星形','帽子']),C('问题',['能看见','想求证'])],(v,k)=>{
    return [triple(v,['A','B','C'],(x,j)=>(j===2?d(x,63,28,warm,clay)+b(x-28,64,56,17,ink)+oval(x,79,45,8,warm,clay):
      frames(x,64,j===1))+(v===j&&k?badge(x,99,'?',plum,38):'')),
      k?'Does the wearer like it? We need to ask.':['The frames are round.','These frames are shaped like stars.','The straw hat has a dark ribbon.'][v],
      k?'外形没有说明佩戴者的评价。':'形状或颜色可以直接核对。','两副眼镜的镜框形状不同。价格需要额外资料。'];
  });
  drawLab('english.she-eight-lower-distinct-title-prediction','看到下一段，再改预测','拖动故事进度，在门外、门开和打开午餐时暂停。留意 may 和 likely。',[R('下一段',0,100,23,'%')],v=>{
    const z=v<33?0:v<64?1:2,x=64+1.91*v;
    return [landscape()+tree(297,110,1.83)+gate(148,110,1.55)+
      b(121,47,Math.max(1,53-Math.max(0,v-20)*2),62,oak,1)+(z?'':keyArt(146,77,.73))+
      r(2,j=>kid(x+24*j,125,z===2?'sit':'walk',shades[j],.86,false,0,v*11+j*90))+
      (z===2?feast(234,119,.67):'')+xdrag(x,135,1.91),
      ['They may find a way into the garden.','Will they leave soon?','They have unpacked lunch. They are likely to stay for a while.'][z],
      z===2?'树下的午餐改变了“马上离开”的预测。':'先保留预测，再找下一条线索。','标题支持可能进门。看到午餐时，再根据新信息修正。'];
  });
  drawLab('english.yilin-eight-upper-distinct-documentary-record','一个镜头，能问到哪一年','拖动观察框数一数水边的鹤，再换到跨年记录。空白栏代表没有材料。',[R('取景位置',0,100,38,'%'),C('观察跨度',['同一天','每年春天'])],(v,k)=>{
    const x=59+v*2.41;
    return [landscape()+ovalPond(181,96,2.6)+r(3,j=>crane(83+j*93,86+j%2*15,1.12))+
      (k?b(139,19,202,118,ice)+r(2,j=>tag(178+j*111,73,'?',69,plum)):b(x-39,24,78,102,'none',4,ochre,2.4))+
      xdrag(x,129,2.41),k?'Do these birds return every spring?':'Three cranes are visible near this pool.',
      k?'有记录的春天只有一次，问号不代表没有鹤。':'左、中、右分别有一只鹤。','同一镜头不能说明每年都会回来。'];
  });
  drawLab('english.yilin-eight-upper-distinct-ecosystem-photo','把环境词放回画面','点场景换地点，再打开证据标记，听环境词指向哪些细节。',[C('环境',['池塘','林地']),C('观察',['整幅','圈出线索'])],(v,k)=>{
    return [tap(0,1-v,environment(v)+(k?r(2,j=>d(...(v?[[91,73],[228,85]]:[[173,61],[78,98]])[j],32,'none',coral,2.3)):'')),
      v?'A wide area is covered in trees. Animals live in this forest.':'Reeds and water birds surround a shallow pool.',
      v?'树木成片支持 forest。':'浅水、芦苇和水鸟是合在一起的线索。','不能仅凭一棵树判断为森林。'];
  });
  drawLab('english.yilin-eight-upper-distinct-friendship-scene','登山图里的两种合作','点情境换任务，切换焦点找两位同学不同的动作。听完整图注里如何连接分工。',[C('场景',['台阶','辨路'],1),C('焦点',['甲','乙','合作'],2)],(v,k)=>{
    return [tap(0,1-v,landscape()+hills(280,103,.89)+(v?trailMap(173,89,1.13):b(164,87,101,49,rock))+
      flip(k!==1,kid(v?114:198,v?121:88,'hold',teal,.99,!v))+
      flip(k!==0,kid(v?235:125,121,'point',rasp,.99,!!v))+
      (v?arrow([205,91],[189,77],coral):pointerHand([179,61],[153,88]))),
      (v?['One pupil holds the map.','Another checks the path.','One holds the map while another checks the path.']:
      ['One pupil reaches down.','Another stands below.','One pupil offers a hand to the other.'])[k],
      v?'两人的动作指向共同的辨路任务。':'画面能确认伸手帮助这个动作。','听到 while 时把前后的分工连起来。'];
  });
  drawLab('english.bnu-nine-upper-test-an-advertised-sensation-against-what-is-shown','广告里哪条信息能查证','拖动背景透明度，再看商品标签。雪景或树林消失以后，哪条信息还在？',[R('背景显现',0,100,89,'%'),C('产品',['饮品','香皂']),C('关注',['联想','标签'])],(v,k,z)=>{
    return [shade(v/100,k?environment(1):landscape(17,17,326,122,pool,snow)+specks(180,24,23,302,79))+
      (k?b(119,58,116,54,pink,19,rasp,2):b(147,41,66,86,glass,13,deep)+b(161,22,38,23,teal,4))+
      tag(179,81,k?'Soap':'300 ml',k?89:61,z?plum:deep)+
      (z?eye(284,68,1.37):txt(284,83,'?',44,plum,27))+xdrag(53+v*2.54,131,2.54),
      (k?['Does a forest prove the soap smells like pine?','The scent is not on this label. We need to check.']:
      ['Does the snow suggest a cold drink?','The label says three hundred millilitres.'])[z],
      z?'核对能读到的文字。':'景物产生联想，不能代替属性说明。','300 ml 是标示容量；气味要另查香型说明。'];
  });
  drawLab('english.fl54-nine-keep-an-interpretation-of-a-photo-tentative','照片之外，当事人怎么说','点表情切换场景。依次听观察、猜想和回应，找出哪些判断需要修改。',[C('说话轮次',['观察','猜想','再核对'],1),C('照片',['耳机','演出前'])],(v,k)=>{
    return [tap(1,1-k,studio()+face(116,78,3.1,warm,2)+(k?flag(282,105,1.72):headphones(116,78,2.65)+
      r(2,j=>b(96+29*j,73,17,12,warm)+l(98+29*j,82,111+29*j,82,ink,2.3)))+
      [eye(223,62),txt(220,68,'?',51,plum,33),subline(bubble(251,51,k?'I felt nervous.':'How did you feel?',164,false,-.88))][v]),
      (k?['He is waiting for the show.','He looks calm to me.','You looked calm to me, but now I know you felt nervous.']:
      ['Her eyes are closed and she has headphones on.','She might be relaxed.','How did you feel?'])[v],
      v===0?'先记录看见的内容。':v===1?'用 looks 或 might 标出推想。':k?'听取本人说明，修正猜想。':'没有本人说明，保留问题。','猜测与本人回答不同，回顾之前的印象，再写得知的感受。'];
  });
  drawLab('english.fltrp-nine-upper-distinct-habitat-label','水面、地表与植被','拖动取景框，从水面一路观察到草地。比较左、中、右三类证据。',[R('横向取景',0,100,17,'%')],v=>{
    const x=44+2.72*v;
    return [landscape()+b(17,79,161,60,water)+r(7,j=>cane(31+21*j,121,.91))+
      r(20,j=>leafBlade(193+(31*j)%137,102+j*17%34,.66,-9))+tree(302,93,1.17)+
      xdrag(x,125,2.72,b(x-24,24,48,101,'#fff1',4,deep,3)),
      v<41?'Reeds rise from shallow water. This is a wetland.':v<58?'What changes from left to right?':'Grass covers a wide plain with few trees. This is grassland.',
      v<41?'浅水和芦苇是湿地线索。':v<58?'镜头跨到两种环境交界处。':'开阔地面、草为主、树较少。','按图示证据分类，不能只凭地面颜色。'];
  });
  const lantern=(x,y,h=1)=>at(x,y,b(-15,-42,30,84,gold,1)+d(0,0,36,coral,clay)+oval(0,0,20,36,'none',gold)+l(0,-36,0,36,gold)+r(5,j=>l(-6+3*j,42,-6+3*j,55,coral,1.7)),h);
  const puzzle=(x,y,h=1)=>at(x,y,b(-42,-30,84,60,grass,4,deep)+b(-42,-30,42,30,orange)+d(-23,0,9,orange)+b(0,0,42,30,gold)+d(24,0,9,gold)+d(0,18,9,grass),h);
  const clubIcon=(x,y,h=1)=>at(x,y,home(0,0,.96)+d(0,-39,7,gold),h);
  const shoes=(x,y,h=1)=>at(x,y,r(2,j=>at(0,-17*j,p('M-23-16L-12-15L7-8L21-7Q27-4 24 2H-24Z',blue,deep)+l(-22,2,23,2,paper,2)+l(-3,-10,-5,-4,paper))),h);
  const stoneGate=(x,y,h=1)=>at(x,y,r(4,j=>r(6,i=>b(-79+i*26,-69+j*17,26,17,rock,1,oak)))+
    b(-34,-49,68,51,ink,1)+d(0,-42,30,ink)+r(3,j=>l(-24+j*24,-37,-24+j*24,-2,warm,3)),h);
  drawLab('english.lujiao-pep-wusi-nine-whole-distinct-symbol-poster','海报上的形状与作用','点展板换图。切换“解释”，看看除了说出名称，怎样添上含义或作用。',[C('展板',['圆灯笼','蓝河']),C('图注',['名称','解释'])],(v,k)=>{
    return [tap(0,1-v,v?seaView(17,17,326,122)+home(59,81,.83)+home(299,81,.83)+parcelBoat(180,112,1.24)+
      (k?arrow([94,49],[263,49],coral):''):b(17,17,326,122,night)+lantern(111,76,1.13)+
      (k?r(3,j=>face(201+j*43,76,1.33,warm,0,[grey,oak,ink][j]))+heart(243,111,.76):'')),
      (v?['This is Blue River.','Blue River carries goods between towns.']:['The lantern is round.','Its round shape stands for family unity.'])[k],
      k?'解释这一幅海报给出的含义或用途。':'先定位对象本身。','圆形可按本展板的解释象征团聚，蓝河条目需保留河名和运输作用。'];
  });
  drawLab('english.sflep-nine-lower-caption-area-and-dated-population','数字卡下面的单位','点面积或人口栏，切换数字写法。留意哪一栏要读出年份和约数。',[C('栏目',['面积','人口'],1),C('资料',['地区表','海湾岛']),C('写法',['原数据','数字'])],(v,k,z)=>{
    const area=k?(z?'30,000':'30 thousand'):'800',pop=k?(z?'1,200,000':'1.2 million'):z?'2,000,000':'2 million';
    return [double(v,['Area · km²','Population'],(x,j)=>j?r(5,q=>person(x-48+24*q,68,q<3?teal:blue,.83))+
       txt(x,33,k?'2018':'2020',63)+txt(x,96,'about '+pop,144):
       r(24,q=>b(x-42+14*(q%6),24+14*Math.floor(q/6),13,13,teal,2))+txt(x,98,area,137))+
       tag(180,31,z?'123':'原表',44,plum),
      (k?['The area is thirty thousand square kilometres.','In twenty eighteen, about one point two million people lived there.']:
       ['The area is eight hundred square kilometres.','In twenty twenty, about two million people lived there.'])[v],
      v?'保留 about 和年份。图标不表示人数比例。':'面积用平方千米。网格仅示意单位。','海湾岛面积 30,000 平方千米，2018 年人口约 1,200,000。'];
  });
  drawLab('english.sh9-family-select-a-matching-photo-caption-and-revise-a-feeling-sentence','回忆稿要和照片同一刻','点照片查看拍摄时刻，再打开当事人的感受记录，听 felt 后面的词。',[C('照片',['拼图','演出','野餐']),C('记录',['图注','感受'])],(v,k)=>{
    return [triple(v,['12 Apr','After show','3 Jun'],(x,j)=>[puzzle(x,62,.87),kid(x-11,103,'wave',teal)+kid(x+13,104,'cheer',plum,.91),
      seaView(x-43,25,86,78)+feast(x,83,.89)][j]+(j===v&&k?readout(x,40,['relieved','proud','peaceful'][j],88):'')),
      (k?['I felt relieved when the puzzle was finished.','I felt proud after the show.','I felt peaceful at the picnic.']:
       ['April twelfth. Our family finished a puzzle at home.','This photo was taken just after the family show.','June third. A picnic by the lake.'])[v],
      k?'用 felt 加形容词补充本人记录。':'先核对拍摄时刻。','演出刚结束的合影对应 felt proud。'];
  });
  drawLab('english.sh9-great-pair-the-parts-of-an-explanatory-model-with-their-referents','纸点、珠子和路线','拖动蓝环上的纸点或图下圆点，再切换模型。留意图中哪条线能指方向，哪条表示路径。',[R('进度',0,100,26,'%'),C('模型',['蓝环','行星','两地'])],(v,k)=>{
    const a=v*3.6,x=79+2.02*v,stops=Array.from({length:41},(_,j)=>j*2.5);
    return [b(17,17,326,122,k===1?night:ice)+[
      oval(180,76,122,46,'none',blue,5)+waypoints(stops.map(t=>[180+122*cos(3.6*t),76+46*sin(3.6*t)]),stops,d(180+122*cos(a),76+46*sin(a),11,paper,coral,2)+d(180+122*cos(a),76+46*sin(a),17,'transparent')),
      specks(65,33,32,291,88)+arrow([62,83],[305,83],gold)+bead(x,83,18,blue),
      l(68,85,295,85,ink,4)+d(68,85,17,coral)+bead(295,85,17,blue)+tag(69,41,'School',91)+tag(293,41,'Station',85)+d(x,85,5,gold)][k]+xdrag(x,131,2.02),
      ['The ring represents the path. The paper dot is the traveller.','The bead represents a planet. The arrow shows direction.','The line connects the school and the station.'][k],
      '模型没有比例尺，拖动百分比只表示动画进度。','能说明连接关系或前进方向，不能推出实际距离。'];
  });
  drawLab('english.sh9-leisure-order-a-weekend-storyboard-and-add-a-caption-that-contributes-new-information','周末短片的剪辑顺序','点进度把片段依次放到时间线上。换成参观短片，听字幕怎样补充镜头里看不见的收获。',[C('时间线',['开头','接着','结尾']),C('选题',['风筝','参观'])],(v,k)=>{
    return [r(3,j=>moodCard(0,v,j,22+108*j,19,100,119,at(72+j*108,72,flip(j<=v,
      (k?[kid(0,35,'look',teal),easel(0,30,1.15,b(-19,-46,38,24,smoke)+d(-7,-32,9,ink)+d(8,-33,7,paper)),book(0,0,1.43)+pen(12,-19,1.06,50)]:
       [wire([[0,-29],[-27,0],[0,29],[27,0],[0,-29],[0,29]],oak,3)+l(-27,0,27,0,oak,2),kite(0,-7,1.07),
       kid(-17,37,'hold',blue,.76)+l(-2,16,17,-31)+kite(17,-29,.67)])[j]))+tag(72+j*108,122,k?j+1:'BCA'[j],64))),
      (k?['I visited the gallery.','I looked at the drawings.','I learnt how the artist showed light and shade.']:
       ['First we built the frame.','Next we added paper.','Finally we flew the kite.'])[v],
      k?'结尾根据参观笔记说明收获。':'按制作目的组织时间线。','风筝先搭骨架，再加纸，最后放飞，原片段顺序为 B、C、A。'];
  });
  drawLab('english.sh9-love-match-a-thought-bubble-to-its-speaker-and-to-what-the-person-knew-then','人物当时知道什么','拖动故事时间，观察揭晓前后想法框变化。换故事，确认新信息出现的那一刻。',[R('进度',0,100,35,'%'),C('故事',['种子箱','拼图'])],(v,k)=>{
    const after=v>=66,s=(k?['The tray will hold the puzzle.','The puzzle is at the club now.']:['Perhaps I can plant these.','Why are there stones?'])[+after];
    return [studio()+kid(70,131,'stand',teal,.91,false,after?2:0)+subline(bubble(146,35,s,241,true,-1))+
      (k?b(110,113,105,12,clay)+(after?clubIcon(287,132,1.09)+puzzle(288,113,.48):puzzle(169,95,.61)):
       b(186,89,123,39,warm,3,clay)+tag(248,110,'Seeds',86)+
       (after?r(6,j=>oval(203+j*16,81+j%2*4,13,9,grey,deep)):b(179,78,137,13,clay)))+
      xdrag(51+2.53*v,133,2.53),s,after?'这时角色才得到新信息。':'不能用后面的事实替换当时的想法。','交换后才知道拼图已送到社团，打开盒子后才发现石子。'];
  });
  drawLab('english.shanghai-wusi-nine-upper-distinct-image-source','城市导览员的证据袋','点实景和背景资料，切换问题，判断照片能否替代开馆记录。',[C('材料',['实景','档案']),C('问题',['看外形','问时间'])],(v,k)=>{
    return [double(v,['Photo','Record'],(x,j)=>j?book(x,64,2.12)+clock(x+13,59,.93):stoneGate(x,101,.81))+
      (k?badge(180,33,'When?',plum,76):eye(180,39,1.14)),
      (k?['Can a picture tell us when the museum opened?','Find the opening record with a date.']:
      ['The stone wall has a wide gate.','Which features are visible in the photo?'])[v],
      v?'档案示意，未给具体日期。':'外形可以看出来。','核验开馆时间需要带日期的记录。'];
  });
  drawLab('english.she54-nine-lower-culture-preview','寄宿家庭和校园午餐','点照片切换地点。选择报道所见或邀请同学介绍，听问题里有没有预设答案。',[C('照片',['家门口','学校']),C('目的',['报道','提问'])],(v,k)=>{
    return [tap(0,1-v,studio()+(v?kid(97,131,'hold',teal)+kid(261,131,'hold',plum,1,true)+desk(179,138,1.47)+feast(179,74,1.06):
      home(93,128,1.61)+shoes(166,121,1.14)+shoes(227,121,.93)+kid(297,119,'stand',teal))+
      (k?subline(bubble(182,38,v?'Lunchtime?':'What do guests do?',154)):eye(181,38))),
      (v?['The pupils are eating together.','What is lunchtime like at this school?']:
      ['These guests leave their shoes by the door.','What do guests do at this home?'])[k],
      k?'开放式提问允许多种回答。':'只介绍图中的这些人。','不能从一家人的照片推到所有家庭。'];
  });
  drawLab('english.she54-nine-lower-illustrated-booklet','小册子的编排顺序','点击步骤，把地点、图例、来源逐项加到地图上。换到天气页再检查日期。',[C('步骤',['开始','第二步','最后']),C('页面',['地图','天气'])],(v,k)=>{
    return [halves(ice,mint)+
      (k?skyMark(94,61,1,1.41)+(v===2?tag(97,119,'12 May',91):''):trailMap(97,73,1.37)+tag(65,38,'Park',67)+
      (v?siteTag(146,100,'P')+txt(75,100,'P = park',76):'')+(v===2?tag(98,123,'Source: class map',135):''))+
      proofBox(262,39,0,k?['照片','核对日期','写在图下']:['B · Label','C · Key','A · Source'],v,130),
      (k?['Choose a weather photo.','Check the date.','Write the date under the photo.']:['Label the map.','Add a key.','Write the source.'])[v],
      k?'日期应和对应照片放在一起。':'右栏保留原卡片的字母。','先标地名，再配图例，最后写来源，对应 B、C、A。'];
  });
  drawLab('english.she54-nine-lower-weather-photo','乌云能证明积水吗','拖动画面进度，观察水面和长椅、田地的位置。在哪一格能直接看见水覆盖地面？',[R('画面进度',0,100,43,'%'),C('地点',['街道','河岸'])],(v,k)=>{
    const z=v>=48;
    return [landscape(17,17,326,122,glass)+rain(246,49,1.06)+(k?
      r(5,j=>wheat(168+35*j,116,.9))+b(17,62,91,76,water)+l(111,70,111,136,clay,7):
      b(18,104,323,34,grey)+bench(126,114,1.48))+
      (z?shade(.84,b(k?97:18,110-(v-48)*.55,k?244:323,28+(v-48)*.55,water)+swell(121,111,10)):'')+xdrag(53+2.54*v,132,2.54),
      z?(k?'Water has risen above the bank and covers the nearby fields.':'Water covers the road up to the benches.'):
        'Rain clouds alone do not show flooded ground.',
      z?'水面越过地表边界。':'还没有画面积水证据。','只有看见水已漫上街道，才能直接支持 Flooded streets。'];
  });
  drawLab('english.write-image-caption-title-scope-and-visual-evidence','局部图必须写出范围','拖动裁切框选局部，再切换素材。听说明如何保留对象、数量和位置，不补画面外的内容。',[R('取景中心',0,100,87,'%'),C('素材',['画作','河流','桥模'])],(v,k)=>{
    const x=88+v*1.84,all=x>242;
    return [(k===1?seaView(17,17,326,122)+b(305,17,38,122,grass)+boat(257,92,.92):
      k?studio()+bridge(248,91,1.38)+tag(118,53,'Model study',121):b(17,17,326,122,mint)+
       r(3,j=>d(254+j*22,38+11*(j%2),8,rasp))+flower(86,113,1.59))+
      shade(.6,b(17,17,x-87,122,deep,0)+b(x+70,17,273-x,122,deep,0))+xdrag(x,128,1.84,b(x-70,18,140,119,'#fff1',2,ochre,3)),
      all?['Three dots are visible in this detail of the upper right corner.','This crop shows a boat beside the bank.','This is a wooden study model of a bridge.'][k]:
      'This crop shows only part of the picture.',all?'把对象和局部范围同时说清楚。':'继续向右移动，找到图注里的对象。','局部小船图不能代表整条河。模型没有比例尺就不标真实距离。'];
  });
  drawLab('english.yilin-nine-upper-distinct-art-video-feedback','静音剪辑台里的远近感','拖动船离岸，看看下方音量图怎样与远近配合。切换湖景检查字幕，图中只模拟变化，不播放音乐。',[R('片段进度',0,100,38,'%'),C('片段',['远去的小船','清晨的湖']),C('音量线',['减弱','保持'])],(v,k,z)=>{
    const x=75+2.1*v;
    return [seaView(17,17,326,122)+r(3,j=>cane(38+27*j,114,1.07))+
      (k?readout(187,40,'A still morning',179)+cloud(281,52):boat(x,101-.17*v,1.33-.008*v))+
      b(36,114,287,20,night)+r(26,j=>{const h=z?7:13-.44*j;return l(48+10.48*j,129-h,48+10.48*j,129,j<=v*.25?gold:muted,4);})+
      xdrag(48+2.62*v,125,2.62),k?'The still reeds suggest a quiet morning. A gentle sound could fit the view.':
      z?'The boat moves away. The volume stays the same.':'The fading sound makes the boat seem farther away.',
      '下方是音量示意，对比画面与声音设想。','评价要说出声音特点如何支持画面，例如渐弱衬托船远去。'];
  });
  return {labs,withPlayback};
})();
