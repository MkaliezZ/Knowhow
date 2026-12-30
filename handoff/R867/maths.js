// All source records are supplied explicitly by the individual activities.
// Keep measured values separate from inferred and unavailable values.
const maths867Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('maths-867-lab');
  const add=(id,title,question,controls,view,check='查看题中推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'k867-'+id.slice(5),question,controls,check,(values,show)=>view(...values.map(n=>fmt(n,7)),show));
    if(labs[id])withPlayback(labs[id],controls[0]);
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const note=(x,y,s,c=ink)=>t(x,y,s,c,13);
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    if(hi-lo===1&&w===260){left=106;w=148;}
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+txt(left-24,y+5,lo,47,ink,14)+txt(left+w+24,y+5,hi,47,ink,14)+grip(u,y,i,unit);
  };
  const meter=(x,y,w,value,total,c=teal,h=16)=>b(x,y,w,h,'#e5efec',4)+b(x,y,Math.max(0,Math.min(1,value/total))*w,h,c,4);
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const warm='#f5d5a4',grass='#93cfac',pool='#9ed5e8',night='#133e50';

  const names=['个','十','百','千','万','十万','百万','千万','亿','十亿','百亿','千亿'];
  const place=n=>names[n]+'位',dig=(a,j)=>Math.floor(a/10**j)%10;
  const txt=(x,y,s,w,c=ink,size=15)=>t(x,y,s,c,Math.min(size,w/Array.from(String(s)).reduce((a,j)=>a+(/[\u4e00-\u9fff]/.test(j)?1.02:.66),0)));
  const grid=(x,y,h,cols,rows,fn)=>r(cols*rows,j=>fn(x+j%cols*h,y+Math.floor(j/cols)*h,j));
  const bead=(x,y,w,c=gold)=>d(x,y+1.3,w,'#26495726')+d(x,y,w,c,ink,1)+d(x-.34*w,y-.38*w,w*.23,'#fff9');
  const frame=(x,y,w,h,col=paper)=>panel(x,y,w,h,col)+l(x+10,y+3,x+w-10,y+3,'#ffffff8a',2);
  const steps=(id,title,prompt,items,draw,start=0)=>add(id,title,prompt,[C('查看',items,start)],(v,show)=>{
    const [art,summary,proof]=draw(v,show);return [art+rows(items,v),summary,proof];
  });
  const travel=(id,title,question,label,min,max,start,fn,unit='',step=1)=>add(id,title,question,[R(label,min,max,start,unit,step)],(v,show)=>{
    const [art,summary,proof]=fn(v,show);return [art+rail(0,v,min,max),summary,proof];
  });

  const rad=Math.PI/180,sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad),tan=a=>Math.tan(a*rad);
  const degrees=x=>x/rad,atan=x=>degrees(Math.atan(x)),acos=x=>degrees(Math.acos(Math.min(1,Math.max(-1,x))));
  const addV=([x,y],[u,v])=>[x+u,y+v],sub=([x,y],[u,v])=>[x-u,y-v],times=([x,y],k)=>[x*k,y*k];
  const distance=(a,q=[0,0])=>Math.hypot(...sub(a,q)),mix=(a,q,f=.5)=>addV(a,times(sub(q,a),f));
  const avg=pts=>times(pts.reduce(addV,[0,0]),1/pts.length),unit=(A,B)=>times(sub(B,A),1/(distance(A,B)||1));
  const polar=(P,h,a)=>addV(P,[h*cos(a),h*sin(a)]);
  const arcPath=(O,h,a,q,c=blue,sw=2.3,area=false)=>{
    const A=polar(O,h,a),B=polar(O,h,q);
    return p((area?'M'+O+'L':'M')+A+'A'+h+' '+h+' 0 '+(Math.abs(q-a)>180?1:0)+' '+(q>a?1:0)+' '+B+(area?'Z':''),area?c:'none',area?'none':c,sw);
  };
  const seg=(A,B,c=ink,sw=2.3,dash='')=>l(...A,...B,c,sw,dash);
  const mark=(P,c=ink,h=3)=>d(...P,h,c,paper,1);
  const named=(P,s,x=0,y=-12,c=ink)=>mark(P,c)+txt(P[0]+x,P[1]+y+4,s,35,c,13);
  const polygon=(pts,col='#91d5bf55',stroke=ink,w=2)=>p('M'+pts.join('L')+'Z',col,stroke,w);
  const handle=(P,scale,i=0,vertical=false)=>drag(i,bead(...P,7)+d(...P,17,'transparent'),scale,vertical);
  const pointer=(P,scale,i=0)=>handle(P,-scale,i,true);
  const ang=(A,O,B,c=jade,h=14,fill=true)=>{
    const start=degrees(Math.atan2(A[1]-O[1],A[0]-O[0])),end=degrees(Math.atan2(B[1]-O[1],B[0]-O[0])),a=(end-start+540)%360-180;
    if(Math.abs(a)<1e-7)return '';
    const size=Math.min(h,distance(A,O)*.68,distance(B,O)*.68);
    return (fill?arcPath(O,size,start,start+a,c+'30',0,true):'')+arcPath(O,size,start,start+a,c,2);
  };
  const board=(header,a,b,c,art)=>frame(9,9,342,138)+art+
    bkg(231,16,114,124)+[header,a,b,c].map((s,i)=>txt(288,37+i*30,s??'',104,i===0?ink:i===1?blue:jade,i?14:15)).join('');
  const bkg=(x,y,w,h)=>b(x,y,w,h,'#f0f7f6',7);
  const fit=(pts,width=171,height=91,cx=119,cy=78)=>{
    const xs=pts.map(e=>e[0]),ys=pts.map(e=>e[1]),l=Math.min(...xs),r=Math.max(...xs),u=Math.min(...ys),v=Math.max(...ys);
    const s=Math.min(width/(r-l||1e-6),height/(v-u||1e-6));
    const map=([x,y])=>[cx+(x-(l+r)/2)*s,cy-(y-(u+v)/2)*s];
    return {s,map,P:pts.map(map)};
  };
  const sides=(a,q,z)=>{
    const x=(a*a+z*z-q*q)/(2*z);return [[0,0],[z,0],[x,Math.sqrt(Math.max(0,a*a-x*x))]];
  };
  const fraction=(n,q)=>{const gcd=(a,z)=>z?gcd(z,a%z):Math.abs(a),v=gcd(n,q);return n/v+(q===v?'':'/'+(q/v))};
  const number=(z,k=2)=>Math.abs(fmt(z,k)-z)<1e-8?''+fmt(z,k):'约 '+fmt(z,k);
  const same=(u,v)=>Math.abs(u-v)<1e-7;
  const movable=(id,title,task,start,lo,hi,step,fn,why,unit='°',name='角度')=>travel(id,title,task,name,lo,hi,start,v=>{
    const [art,heading,line1,line2,line3,msg]=fn(v);
    return [board(heading,line1,line2,line3,art),msg,why];
  },unit,step);
  const inspect=(id,title,task,tabs,fn,why,start=0)=>steps(id,title,task,tabs,i=>{
    const [art,heading,line1,line2,line3,msg]=fn(i);
    return [board(heading,line1,line2,line3,art),msg,why];
  },start);
  const centre=[118,78],orb=(a,h=51,O=centre)=>polar(O,h,a);
  const disk=(h=51,O=centre,c='#edf7f5')=>d(...O,h,c,blue,1.7);
  const arc=(a,q,c=jade,h=51,O=centre,w=3.6)=>arcPath(O,h,a,q,c,w);
  const ellipse=(x,y,u,v,col,stroke=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+u+'" ry="'+v+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.7"/>';
  const sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const sq=(x,y,s,fill=mint,c=ink,sw=.8)=>b(x,y,s,s,fill,0,c,sw);
  const digits=(n,singular='')=>fmt(n,5)+singular;
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const shift=(pts,dx,dy)=>pts.map(P=>addV(P,[dx,dy]));
  const arrowIcon=(P,c,a=0,s=1)=>at(...P,p('M-15-5H1V-11L16 0L1 11V5H-15Z',c,ink,1.3),s,a);
  const star=(P,s,c=gold)=>polygon(Array.from({length:10},(_,i)=>polar(P,i%2?s*.46:s,-90+36*i)),c,ochre,1.4);
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');

  const shades=[blue,teal,ochre,violet,'#966565','#506789'],tints=[sky,mint,sun,'#eddff6','#efcdca','#d8e1f2'];
  const rangeN=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
  const maxOf=a=>Math.max(...a),minOf=a=>Math.min(...a),mean=a=>sum(a)/a.length;
  const pct=(x,n,k=1)=>number(100*x/n,k)+'%';
  const shortPct=(x,n,k=1)=>fmt(100*x/n,k)+'%';
  const dashedLine=(x1,y1,x2,y2,c=muted,w=1.5)=>l(x1,y1,x2,y2,c,w,'4 3');
  const tile=(x,y,w,h,label,fill=ice,c=ink,s=14)=>b(x,y,w,h,fill,4,paper,1)+txt(x+w/2,y+h/2+s*.31,label,w-5,c,s);
  const ledger=(rows,shade=()=>null,opts={})=>{
    const {left=19,width=201,top=20,height=116,size=14,weights=rows[0].map(()=>1),rowHead=false,head=true,click=false}=opts;
    const scale=width/sum(weights),h=Math.min(35,height/rows.length),y=top+(height-h*rows.length)/2;
    return rows.map((row,j)=>row.map((value,i)=>{
      const c=shade(i,j,value),dark=head&&j===0,x=left+scale*sum(weights.slice(0,i));
      const g=tile(x,y+j*h,scale*weights[i],h,value,c|| (dark?night:rowHead&&!i?fog:ice),dark&&!c?paper:ink,Math.min(size,h*.67));
      return click&&!dark?tap(0,j-(head?1:0)+(opts.offset??0),g):g;
    }).join('')).join('');
  };
  const splitBar=(x,y,w,h,values,colors=shades,labels=[],size=12)=>{
    const total=sum(values);
    if(total===0)return b(x,y,w,h,ice,h*.08);
    return values.map((v,i)=>{
      const u=x+w*sum(values.slice(0,i))/total,m=w*v/total;
      return !v?'':b(u,y,m,h,colors[i],1.1,paper,.8)+(labels[i]!==undefined&&m>17?txt(u+m/2,y+h/2+4,labels[i],m-5,ink,size):'');
    }).join('');
  };
  const pie=(values,active=-1,O=centre,radius=53,cols=shades,stepTaps=false,start=-90)=>{
    const total=sum(values);
    if(total===0)return disk(radius,O,ice);
    let a=start;
    const g=values.map((v,i)=>{
      const u=a;a+=v/total*360;
      if(!v)return '';
      const path=v===total?d(...O,radius,cols[i],paper,1.5):arcPath(O,radius,u,a,cols[i],0,true)+
        seg(O,orb(u,radius,O),paper,1.3)+seg(O,orb(a,radius,O),paper,1.3);
      const hi=active===i?(v===total?d(...O,radius+3,'none',ink,2.7):arcPath(O,radius+3,u,a,ink,3.3)):'';
      return stepTaps?tap(0,i,path+hi):path+hi;
    }).join('');
    return g+mark(O,paper,2.5);
  };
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
  const plot=(data,labels,opts={})=>{
    const series=asSeries(data),n=labels.length;
    const {min=Math.min(0,minOf(series.flat())),max=maxOf(series.flat()),lo=52,hi=207,top=31,base=113,
      xValues=rangeN(n),live=null,cursor=null,emphasis=-1,interval=-1,cols=shades,unit=1,stepTaps=false,
      join=true,under=false,marks=true,xmargin=8}=opts;
    const scale=(base-top)/(max-min||1),dx=(hi-lo)/(xValues.at(-1)-xValues[0]||1),X=i=>lo+(xValues[i]-xValues[0])*dx,
      Y=a=>base-(a-min)*scale;
    let g=r(5,i=>l(lo-xmargin,base-i*(base-top)/4,hi+xmargin,base-i*(base-top)/4,i?smoke:ink,i?1:1.6))+
      l(lo-xmargin,top-4,lo-xmargin,base,ink,1.5)+txt((lo-xmargin+13)/2,base+4,min,lo-xmargin-15,ink,11)+txt((lo-xmargin+13)/2,top+4,max,lo-xmargin-15,ink,11);
    g+=r(n,i=>l(X(i),base-3,X(i),base+3,ink,1.5)+(labels[i]!==''?txt(X(i),135,labels[i],i===n-1||i===0?34:Math.min(35,X(i+1)-X(i)-1),ink,12):''));
    if(interval!==-1)g+=b(X(interval),top-4,X(interval+1)-X(interval),base-top+4,'#edca7c42',2);
    g+=series.map((arr,j)=>{
      const pts=arr.map((a,i)=>[X(i),Y(a)]),c=cols[j];
      return (under?polygon([...pts,[hi,base],[lo,base]],c+'1c','none',0):'')+(join?wire(pts,c,2.5):'')+
        (marks?r(n,i=>mark(pts[i],c,4)):'')+(interval!==-1?seg(pts[interval],pts[interval+1],orange,3.6):'');
    }).join('');
    if(cursor!==null)g+=dashedLine(X(cursor),top-6,X(cursor),base,ochre,1.7)+
      series.map((arr,j)=>d(X(cursor),Y(arr[cursor]),6,cols[j],paper,1.4)).join('');
    if(live!==null)g+=handle([X(live),Y(series[0][live])],dx*unit);
    if(stepTaps)g+=r(n,i=>tap(0,i,d(X(i),Y(series[0][i]),14,'transparent')));
    return {g,X,Y,s:scale,dx};
  };
  // Reuse the same controls for animation, keyboard exploration and dragging.
  // Pause promptly on manual input. A local voice is the only speech source.
  const sayMath=s=>s.replace(/(\d+)\/(\d+)/g,'$2分之$1').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1')
    .replace(/(\d+):(\d{2})(?!\d)/g,'$1时$2分').replace(/([＋+×÷−＝≈＞＜])/g,
      c=>({'＋':'加','+':'加','×':'乘','÷':'除以','−':'减','＝':'等于','≈':'约等于','＞':'大于','＜':'小于'})[c])
    .replace(/(\d)²/g,'$1的平方').replace(/km\/h/g,'千米每小时').replace(/m\/s/g,'米每秒')
    .replace(/km/g,'千米').replace(/cm/g,'厘米').replace(/m²/g,'平方米').replace(/°/g,'度');
  const withPlayback=(entry,first)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.maths-867-lab'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
      const toolbar=document.createElement('div'),status=document.createElement('span'),stepper=tools.querySelector('.project-row');
      const slider=stepper.querySelector('input'),choices=stepper.querySelectorAll('.project-choices button');
      toolbar.className='k-actions';
      if(slider&&stage.querySelector('[data-dial]'))bindDial(stage,slider,first);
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
          const msg=new window.SpeechSynthesisUtterance(sayMath(entry.title+'。'+result.textContent));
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
  const red='#ba5747',rose='#ffdfd4',grey='#90a6af',chalk='#fffbf2';
  const move=(id,title,q,start,lo,hi,step,view,why,unit='秒',field='时间')=>movable(id,title,q,start,lo,hi,step,view,why,unit,field);
  const sliderPoint=(P,pixels,i=0,vertical=false)=>drag(i,d(...P,10,gold,ink,1.35)+at(...P,p('M-7 0L-2-4V4Z M7 0L2-4V4Z',ink),.86,vertical?90:0)+d(...P,19,'transparent'),pixels,vertical);
  const bgTrack=(x,y,w,h=8,c=smoke)=>b(x,y-h/2,w,h,c,h/2);
  const ticks=(x,y,w,n=10,ink2=smoke)=>r(n+1,i=>l(x+i*w/n,y-3,x+i*w/n,y+3,ink2,1.1));
  const labelPair=(left,right,y=129,c=muted)=>txt(55,y,left,77,c,12)+txt(182,y,right,75,c,12);
  const bus=(x,y,c=teal,facing=1,scale=1)=>{
    const car=b(-21,-20,42,20,c,4,ink,1)+b(-18,-17,21,8,sky,1)+b(7,-17,10,9,sky,1)+
      b(17,-7,4,4,gold,1)+r(2,i=>d(-13+26*i,1,4,ink)+d(-13+26*i,1,1.8,smoke));
    return at(x,y,'<g transform="scale('+facing+' 1)">'+car+'</g>',scale);
  };
  const road=(x,y,w,c=night)=>b(x-5,y-4,w+10,13,c,4)+l(x,y+6,x+w,y+6,'#f9f6eea6',1.5,'9 7');
  const treeRow=(left,right,y)=>tree(left,y,.7)+tree(right,y,.61);
  const summary=(name,value,unit)=>name+' '+number(value,4)+unit;
  const approaching=(id,title,q,D,a,z,unit,clock,step,start,why,describe,opts={})=>{
    const total=D/(a+z),lo=40,dx=158/D;
    move(id,title,q+' 拖动两车或播放。分成两行画，同一竖线表示同一位置。',start,0,total,step,t=>{
      const u=fmt(a*t,5),v=fmt(z*t,5),x=lo+dx*u,y=198-dx*v,c=fmt(D-u-v,5);
      const flow=road(lo,56,158)+road(lo,107,158)+l(lo,29,lo,121,muted,1.5,'3 3')+l(198,29,198,121,muted,1.5,'3 3')+
        bgTrack(lo,72,x-lo,6,teal)+bgTrack(y,123,198-y,6,blue)+
        (c>0?dashedLine(x,69,y,69,ochre,2):l(x,24,x,123,ochre,2.2))+
        drag(0,bus(x-12,50,teal,1,.6)+d(x-12,45,18,'transparent'),a*dx)+
        drag(0,bus(y+12,101,blue,-1,.6)+d(y+12,96,18,'transparent'),-z*dx)+
        mark([x,56],teal,4.6)+mark([y,107],blue,4.6)+labelPair(opts.from||'甲起点',opts.to||'乙起点',140);
      return [flow,t+' '+clock,summary('甲',u,unit),summary('乙',v,unit),c?'相距 '+c+unit:'两者相遇',
        '经过 '+t+clock+'，甲走 '+u+unit+'，乙走 '+v+unit+'。'+(c?'还相距 '+c+unit+'。':'两段合起来刚好 '+D+unit+'。')+describe(u,v,c,t)];
    },why,clock,'经过');
  };
  approaching('math.bnu-four-upper-meeting-rate','直轨上的车何时碰面？','150 厘米直轨，甲每秒 8 厘米，乙每秒 7 厘米，车头为位置点。',150,8,7,'厘米','秒',.5,4,'每秒缩短 8＋7＝15 厘米，150÷15＝10 秒。',()=> '每秒间距减少 15 厘米。');
  approaching('math.meeting-point-location','两人相遇的地方离西门多远？','甲从西门每分钟走 50 米，乙从东门每分钟走 40 米。用车标表示人的位置。',360,50,40,'米','分钟',.1,2,'360÷90＝4 分钟，甲从西门走 50×4＝200 米。',(u)=>'甲的位置离西门 '+u+' 米。',{from:'西门',to:'东门'});
  approaching('math.linear-model-meeting-and-catching-up-same-clock','相遇时，两段路程相加还是相减？','两人用车标表示，甲每秒 2 米，乙每秒 1 米。路长 360 米。',360,2,1,'米','秒',2,50,'相遇前两段已走路程分别为 2t 和 t。相遇时 2t＋t＝360，解得 t＝120。',(u,v,c,t)=>'两段合计为 2t＋t，当前 '+(u+v)+' 米。');
  approaching('math.bnu-five-lower-closing-rate','相向行走，每分钟相距的路程少多少？','用车标表示两人的位置。原题没给跑道全长，示意取 360 米，速度仍为每分钟 55、65 米。',360,55,65,'米','分钟',.1,1,'相向而行每分钟接近 55＋65＝120 米。示例全长不影响速度之和。',()=> '比较前后相差一分钟的间距，差为 120 米。');
  approaching('math.share-the-distance-at-a-meeting-by-the-speed-ratio-after-checking-equal-times','按 5 比 4 分出相遇地点','两车相距 180 千米，速度比为 5 比 4。用示例速度每小时 50 和 40 千米比较，实际速度没有给出。',180,50,40,'千米','小时',.1,1,'同样时间，路程比等于速度比。180÷9×5＝100 千米，实际用时不能由速度比单独确定。',(u,v,c)=>'相同时间下，甲乙分别占已走总路程的九分之五和九分之四。');
  const onRingRoad=(id,title,q,D,a,z,clock,step,start,why,fractions=false)=>{
    const end=D/(a+z),O=[119,78],h=49,full=2*Math.PI*h;
    move(id,title,q+' 同一顶点出发，甲顺时针、乙逆时针。拖动时间查看两段弧。',start,0,end,step,t=>{
      const A=a*t/D*360,B=z*t/D*360,done=same(t,end),left=fmt(D-t*(a+z),5);
      const path=d(...O,h,'none',ice,13)+d(...O,h,'none',smoke,1.4)+d(...O,h+7,'none',smoke,1)+d(...O,h-7,'none',smoke,1)+
         (t?arc(-90,-90+A,teal,h,O,10)+arc(-90-B,-90,blue,h,O,10):'')+
         mark(orb(-90,h,O),ink,4)+
         (done||t===0?d(...orb(-90+A,h,O),8,gold,ink,1.5):d(...orb(-90+A,h,O),7,teal,paper,1.8)+d(...orb(-90-B,h,O),7,blue,paper,1.8))+
         txt(119,75,done?'首次相遇':t?'合计':'出发',79,ink,13)+txt(119,95,shortPct(t,end,1),76,jade,16);
      const part=x=>fractions?fraction(Math.round(x*1200),1200)+' 圈':fmt(x,4)+' 米';
      return [path,t+' '+clock,'甲 '+part(t*a),'乙 '+part(t*z),done?'满一圈':'还差 '+part(left),
        '经过 '+t+clock+'，甲走 '+part(t*a)+'，乙走 '+part(t*z)+'。'+(done?'两段弧刚好拼成整圈，这是出发后的第一次相遇。':'两人的路程和还差 '+part(left)+' 才能满一圈。')];
    },why,clock,'经过');
  };
  onRingRoad('math.bnu-five-lower-loop-meet','反向跑一圈，第一次迎面相遇','跑道一圈 360 米，甲乙分别每秒跑 4 米和 5 米。',360,4,5,'秒',1,18,'合速度每秒 9 米，360÷9＝40 秒。甲、乙分别跑了 160 米和 200 米。');
  onRingRoad('math.predict-first-circular-meeting-or-lapping-time-from-known-lap-times','分别六分钟和十二分钟一圈，何时相遇？','把一圈看成整体。每分钟甲走六分之一圈、乙走十二分之一圈。',1,1/6,1/12,'分钟',.2,2,'每分钟共走四分之一圈，出发后 4 分钟第一次相遇。',true);
  onRingRoad('math.count-opposite-direction-meetings-on-a-loop','四百米跑道反向跑，要几分钟？','每分钟甲跑 110 米、乙跑 140 米。',400,110,140,'分钟',.05,.8,'400÷（110＋140）＝1.6 分钟，即 1 分 36 秒。');
  onRingRoad('math.bnu-seven-upper-circuit','反向出发，什么时候合计四百米？','甲每秒 6 米，乙每秒 4 米，跑道一圈 400 米。',400,6,4,'秒',1,20,'每秒合计 10 米，第一次相遇要 400÷10＝40 秒。');
  const pointRoad=(xlo,xhi,f,caption='')=>{
    const x=xlo+(xhi-xlo)*f;
    return road(xlo,81,xhi-xlo)+l(xlo,99,xhi,99,smoke,4)+l(xlo,99,x,99,teal,4)+
      (caption?txt(119,33,caption,193):'');
  };
  const constantTrip=(id,title,q,v,stop,unit,clock,step,start,why,say,goal=stop)=>move(id,title,q+' 用车标代表当前位置，拖动车标或调节时间。',start,0,stop,step,t=>{
    const x=39+160*t/stop,s=v*stop,distance=fmt(v*t,5),scale=160/stop;
    return [pointRoad(39,199,t/stop)+ticks(39,99,160,Math.round(stop/step)>10?10:Math.round(stop/step))+
      treeRow(59,180,49)+drag(0,bus(x,74,blue,1,.87)+d(x,65,21,'transparent'),scale)+labelPair('0',s+' '+unit,126),
      t+' '+clock,'每'+clock+' '+v+unit,v+' × '+t,distance+' '+unit,
      '经过 '+t+clock+'，按每'+clock+v+unit+'，走过 '+distance+unit+'。'+say(t,distance)];
  },why,clock,'经过');
  constantTrip('math.pep3a-route-hour','每小时八十五千米，三小时多远？','城际客车匀速行驶。',85,3,'千米','小时',.1,1,'85×3＝255 千米。',t=>t===3?'正好是三段 85 千米。':'再调到三小时核对。');
  constantTrip('math.uniform-speed-distance-time-roles','四分钟的路程用哪个算式？','步行每分钟 60 米，持续 4 分钟。',60,4,'米','分钟',.2,2,'速度乘时间，60×4＝240 米。',()=> '每多一分钟就多 60 米，求的是四个 60。');
  constantTrip('math.compare-two-schedules-for-same-distance','客车到终点时走了多少千米？','每小时 80 千米，3 小时到终点。',80,3,'千米','小时',.25,1.5,'80×3＝240 千米。',()=> '到第 3 小时末读全程路程。');
  constantTrip('math.compute-distance-for-decimal-hours','半小时也是一段时间','自行车每小时 12 千米，行 1.5 小时。',12,1.5,'千米','小时',.1,1,'12×1.5＝18 千米。',t=>t>=1?'满一小时后再骑半小时，还能增加 6 千米。':'半小时是 1 小时的一半。');
  constantTrip('math.uniform-speed-table-step','第 2 和第 5 分钟末各离起点多远？','小车匀速，每分钟 80 米。',80,5,'米','分钟',.25,2,'第 2 分钟末 160 米，第 5 分钟末 400 米。240 米是两时刻间的增量。',()=> '“第几分钟末”要从零时刻开始累计。');
  const earlyLead=(id,title,v,stop,why)=>move(id,title,'同一出发点，甲每分钟 '+v+' 米，早走 '+stop+' 分钟。乙还在原地。',1,0,stop,.1,t=>{
    const x=42+148*t/stop;
    return [road(42,58,148)+road(42,108,148)+drag(0,bus(x,52,teal,.999,.74)+d(x,45,17,'transparent'),148/stop)+
      bus(42,102,blue,1,.74)+dashedLine(x,57,x,122,ochre)+labelPair('起点',v*stop+' 米',138),
      '甲先走 '+t+' 分','甲 '+fmt(v*t)+' 米','乙 0 米','领先 '+fmt(v*t)+' 米',
      t===stop?'乙现在出发，甲已经走了 '+v*stop+' 米。':'乙还没出发，领先量就等于甲已经走过的路程。'];
  },why,'分钟','甲已走');
  earlyLead('math.delayed-start-gap','甲早走三分钟能领先多远？',50,3,'50×3＝150 米。');
  earlyLead('math.bnu-seven-upper-catch','乙出发时甲已经走了多少米？',60,4,'60×4＝240 米。');
  move('math.shared-route-finish-gap','同时同向，甲到终点时乙还差多少？','每分钟甲走 60 米，乙走 50 米。甲恰用 6 分钟到达。',3,0,6,.1,t=>{
    const x=41+156*t/6,y=41+156*50*t/360,v=fmt(360-50*t);
    return [road(41,57,156)+road(41,110,156)+drag(0,bus(x,50,teal,1,.76),156/6)+drag(0,bus(y,103,blue,1,.76),156*50/360)+
      dashedLine(197,21,197,125,ink)+l(y,125,197,125,ochre,3)+labelPair('起点','终点',141),
      t+' 分钟','甲 '+fmt(60*t)+' 米','乙 '+fmt(50*t)+' 米','乙余 '+v+' 米',
      '全程 60×6＝360 米。当前两人相差 '+fmt(10*t)+' 米。'+(t===6?'甲刚到终点，差距就是乙还需走的路程。':'甲也还没到终点。')];
  },'到 6 分钟时乙走 300 米，剩 360−300＝60 米。','分钟','经过');
  move('math.separating-motion-initial-gap','背向走，何时相距二十九千米？','两人起初相距 8 千米，速度每小时各为 3 千米和 4 千米，朝外走。',1,0,3,.1,t=>{
    const s=163/29,L=37+s*(9-3*t),R=37+s*(17+4*t),m=fmt(8+7*t);
    return [road(37,76,163)+dashedLine(37+9*s,31,37+9*s,115,muted)+dashedLine(37+17*s,31,37+17*s,115,muted)+
      l(L,111,R,111,ink,2)+drag(0,bus(L,70,teal,-1,.75),-3*s)+drag(0,bus(R,70,blue,1,.75),4*s)+txt(118,134,m+' 千米',155),
      t+' 小时','甲 '+fmt(3*t)+' 千米','乙 '+fmt(4*t)+' 千米','原有 8 千米',
      '虚线为出发点。现在的间距包括原来的 8 千米，再加两人分别走的路程，共 '+m+' 千米。'];
  },'原来相距 8 千米，每小时再拉开 7 千米，需要（29−8）÷7＝3 小时。','小时','经过');
  move('math.bnu-eight-upper-tunnel','车头进洞后，还要等谁出洞？','列车长 140 米，隧道长 860 米。拖动车身，观察车头到洞口与车尾完全出洞的区别。',430,0,1000,10,s=>{
    const scale=.175,tail=24+s*scale,head=tail+140*scale,L=24+140*scale,R=L+860*scale;
    return [b(L,28,R-L,79,'#d8e8e3',10)+l(20,89,226,89,ink,3)+l(L,35,L,105,ink,3)+l(R,35,R,105,ink,3)+
      r(6,j=>l(L+17+j*24,38,L+4+j*24,52,smoke,2))+drag(0,b(tail,68,head-tail,17,blue,2)+b(head-6,71,5,7,sky,1)+
      mark([head,88],orange,4.5)+mark([tail,88],teal,4.5)+b(tail-6,58,head-tail+12,40,'transparent'),scale)+
      dashedLine(head,60,head,112,ochre)+labelPair('入口 0','出口 860',133),
      '车头 '+s+' 米','车尾 '+(s-140)+' 米',s<860?'车头尚未出洞':s===1000?'车尾刚出洞':'尾部还在洞内','还差 '+(1000-s)+' 米',
      '以入口为零，车尾始终落后车头 140 米。'+(s===860?'车头刚到出口，车尾仍在洞中。':s===1000?'车尾也到出口，整列车通过。':'车头前进 '+s+' 米时，车尾离出口还差 '+(1000-s)+' 米。')];
  },'车尾到出口时，车头已经越过出口一个车长，行进 860＋140＝1000 米。','米','车头路程');
  const lapMotion=(id,title,q,length,laps,target,why)=>move(id,title,q+' 沿箭头顺时针，圆点每回到顶部一次就走完一圈。',1,0,laps,.1,v=>{
    const u=Math.floor(v),f=fmt(v-u),D=fmt(v*length),h=42,O=[119,72],curr=orb(360*f-90,h,O);
    const remaining=fmt(target-D);
    return [d(...O,h,'none',smoke,10)+d(...O,h,'none',paper,1.5)+
      (f?arc(-90,360*f-90,teal,h,O,8):v?d(...O,h,'none',teal,8):'')+
      l(119,21,119,37,ink,2.7)+arrowIcon([161,72],ink,90,.48)+d(...curr,6.5,gold,ink,1.5)+
      txt(...addV(O,[0,-5]),u+' 整圈',56,ink,13)+txt(...addV(O,[0,13]),D+' 米',63,jade,13)+
      r(laps,i=>tap(0,i+1,tile(28+i*180/laps,125,180/laps,16,i+1,i<u?mint:ice,ink,11))),
      '每圈 '+length+' 米','已走 '+v+' 圈',D+' 米',target===length*laps?number(D/1000,4)+' 千米':'还差 '+remaining+' 米',
      '每圈 '+length+' 米，走过 '+v+' 圈，累计 '+D+' 米。'+(target===length*laps?'每满 1000 米可换成 1 千米。':'离 '+target+' 米还差 '+remaining+' 米。')];
  },why,'圈','已走');
  lapMotion('math.pep3a-track-km','走完三圈，还差多少到一千米？','步道每圈 250 米，指示条只记录本题的三圈。',250,3,1000,'3 圈共 250×3＝750 米，离 1000 米还差 250 米。');
  lapMotion('math.track-full-kilometres-after-laps','五圈走到哪里？累计路程呢？','圆形步道每圈 300 米，圈数和回到起点的次数一起变化。',300,5,1500,'300×5＝1500 米，即 1 千米 500 米。');
  const thereBack=(id,title,q,D,n,ends,reason,why)=>move(id,title,q+' 车标表示位置，下面逐段记录已经走过的路程。',.5,0,n,.1,v=>{
    const u=Math.floor(v),f=fmt(v-u),off=u%2===0?f:1-f,x=36+164*off,total=fmt(v*D),length=192/n;
    return [road(36,77,164)+l(36,44,36,96,ink,2)+l(200,44,200,96,ink,2)+
      labelPair(ends[0],ends[1],35,ink)+bus(x,71,blue,(u%2?-1:1)*(v===n?-1:1),.74)+
      r(n,i=>tap(0,i+1,b(23+i*length,109,length-3,18,ice,3)+
        b(23+i*length,109,(length-3)*Math.min(1,Math.max(0,v-i)),18,i%2?teal:blue,3))),
      u+' 个完整单程','本段已走 '+(f?fmt(f*D):0)+' 米','累计 '+total+' 米',f?'还在途中':u%2?ends[1]:ends[0],
      '累计走过 '+v+' 个单程，共 '+total+' 米。'+reason];
  },why,'程','已走单程数');
  thereBack('math.pep3a-round-trip','原路返回，路程会变回零吗？','车站到奶奶家 148 米。',148,2,['车站','奶奶家'],'返回时离车站越来越近，走过的总路程却继续增加。','148×2＝296 米。');
  thereBack('math.school-route-midday-return','午间又回家再返校，全天要算几段？','每个单程 450 米。依次为上学、午间回家、返校、放学回家。',450,4,['家','学校'],'每次完整单程都给累计路程增加 450 米。','共有 4 个单程，450×4＝1800 米，即 1 千米 800 米。');
  thereBack('math.round-trips-plus-one','来回三次，120 米应平分几段？','把每个来回看成两个相同长度的单程。下方色带把 120 米按单程等分。',20,6,['左端','右端'],'三个来回有六个相同的单程。','120÷（3×2）＝20 米。');
  move('math.calibrate-personal-pace-before-estimating-a-walking-distance','把二十步当作一把尺','每 20 步约 10 米。按相同步幅，从 20 步一直数到 160 步。',40,20,160,20,v=>{
    const groups=v/20;
    return [r(8,i=>{
      const x=32+i%4*45,y=30+52*Math.floor(i/4);
      return tap(0,(i+1)*20,b(x,y,41,45,i<groups?mint:ice,6)+ellipse(x+13,y+26,5,11,i<groups?teal:smoke,'none')+
        ellipse(x+28,y+17,5,11,i<groups?teal:smoke,'none'));
    }),'每格 20 步','已有 '+groups+' 格','每格约 10 米','约 '+v/2+' 米',
      v+' 步能分为 '+groups+' 段 20 步，约 '+v/2+' 米。每个脚印格代表一段，步长不同会影响估计。'];
  },'160÷20＝8 段，每段约 10 米，共约 80 米。','步','步数');
  move('math.sh54-3a-accumulate-trips-across-days','相同的三段路，走了四天','每格表示一段 125 米，每行是一整天。移动到 4 天，看累计路程。',1,1,4,1,v=>[
    r(4,j=>tap(0,j+1,txt(43,40+28*j,'第 '+(j+1)+' 天',49,ink,12)+r(3,i=>tile(78+i*46,23+28*j,45,26,'125',j<v?tints[j]:ice)))),
    v+' 天','每天 375 米','共 '+v*3+' 段',375*v+' 米','每天走 125×3＝375 米。'+v+' 天共 '+3*v+' 段，合 '+375*v+' 米。'
  ],'125×3×4＝1500 米。','天','累计');
  const goSections=(id,title,q,names,d1,d2,unit,why,focus=2)=>inspect(id,title,q+' 切换起点、经过点和终点。',names,k=>{
    const L=32,M=32+173*d1/(d1+d2),N=205,X=[L,M,N],s=[0,d1,d1+d2][k];
    return [road(L,85,173)+r(3,j=>tap(0,j,d(X[j],84,6,j<=k?teal:smoke,paper,1.8)+txt(X[j],120,names[j],45,ink,12)))+
      l(L,100,X[k],100,teal,4)+bus(X[k],77,teal,1,.72)+txt((L+M)/2,37,d1,52)+txt((M+N)/2,37,d2,52),
      '到'+names[k],'前段 '+d1+unit,'后段 '+d2+unit,'累计 '+s+unit,
      '现在累计 '+s+unit+'。'+(focus===1?'全程中扣去最后一段，就能得到第一段。':'两段是连续行程，要相加。')];
  },why);
  goSections('math.bnu-three-upper-common-stop','村口到石桥是哪一段？','村口到镇口共 93 里，石桥到镇口 58 里。',['村口','石桥','镇口'],35,58,'里','93−58＝35 里。',1);
  goSections('math.pep4b-routes','经过中庭的路线有多长？','展厅到中庭 165 米，中庭到剧场 238 米。',['展厅','中庭','剧场'],165,238,'米','165＋238＝403 米。');
  inspect('math.compare-a-connecting-route-with-a-direct-route-between-the-same-places','两段飞机航程比直达多多少？','航线卡给出甲乙 620、乙丙 280、甲丙 810 千米。沿两条路线比较。',['直飞','经乙','比差'],k=>{
    const {P:[A,C,B]}=fit(sides(620,280,810),163,89,118,72),mid=mix(A,B);
    return [seg(A,C,k===1?smoke:blue,3.2)+wire([A,B,C],k===0?smoke:teal,3.2)+
      named(A,'甲',-13,1)+named(B,'乙',3,-15)+named(C,'丙',11,0)+
      txt(mid[0]-7,mid[1]-11,620,47)+txt(...addV(mix(B,C),[19,-7]),280,40)+txt(...addV(mix(A,C),[0,21]),810,56),
      '单位 千米',k?'620 ＋ 280':'直飞 810',k?'经乙 900':'只有一段',k===2?'多 90 千米':'比较路线',k===2?'经乙的两段合计比直达多 900−810＝90 千米。':'先比较两条路线各走了哪几段，不能把直飞距离与其中一段直接相减。'];
  },'620＋280−810＝90 千米。');
  inspect('math.pep3a-approach','从两头走来，中间还剩多长？','村口到书店 15 千米。分两步标出走过的路段，不代表两人谁先出发。',['原路','标出 3','再标 4'],k=>{
    const m=k?3:0,n=k===2?4:0,u=15-m-n;
    return [road(29,65,180)+bus(29+12*m,59,teal,1,.69)+bus(209-12*n,59,blue,-1,.69)+
      r(15,i=>b(29+12*i,85,11,15,i<m?teal:i>=15-n?blue:smoke,1))+labelPair('村口','书店'),
      '全程 15 千米','已标 '+(m+n)+' 千米','还余 '+u+' 格',u+' 千米','每格 1 千米。中间未覆盖的长度为 15−'+m+'−'+n+'＝'+u+' 千米。'];
  },'两人共走 3＋4＝7 千米，间距 15−7＝8 千米。');
  const avgMotion=(id,title,q,D,time,distUnit,timeUnit,why)=>move(id,title,q+' 把总长按时间等分，图上用均分后的示意位置来读数。',1,0,time,1,t=>{
    const v=D/time,x=33+t*172/time;
    return [road(33,78,172)+bus(x,72,blue,1,.74)+r(time,i=>tap(0,i+1,tile(33+i*172/time,100,172/time,27,v,i<t?mint:ice)))+
      txt(119,34,'全程 '+D+distUnit,182),
      time+timeUnit+' 平分',D+' ÷ '+time,'每'+timeUnit+' '+v+distUnit,'累计 '+t*v+distUnit,
      '每一段平均 '+v+distUnit+'，按平均分配到第 '+t+timeUnit+'，累计为 '+v*t+distUnit+'。'];
  },why,timeUnit,'已分配');
  avgMotion('math.pep3b-compare-rate','三分钟二百七十米，每分钟走多少？','小车匀速行驶。',270,3,'米','分钟','270÷3＝90 米，平均每分钟走 90 米。');
  avgMotion('math.pep3b-road-constant','全程路程平均到每个小时','168 千米用 3 小时。示意均分，不代表逐小时实测。',168,3,'千米','小时','168÷3＝56，平均每小时 56 千米。');
  move('math.plane-straight-lines-extend-before-classify','两条水平直线会相交吗？','方格纸上改变上方直线的高度，方向保持水平，始终比下方高。',3,1,5,1,v=>{
    const h=110-16*v;
    return [grid(23,14,16,12,7,(x,y)=>sq(x,y,16,'none',smoke,.65))+
      l(21,110,219,110,blue,3)+l(21,h,219,h,teal,3)+dashedLine(57,h,57,110,ink)+dashedLine(180,h,180,110,ink)+sliderPoint([118,h],-16,0,true),
      '两条水平线','相距 '+v+' 格','方向一致','互相平行','同一平面内，两条不同的水平直线处处相距 '+v+' 格。向两端延长也不会相交。'];
  },'两条直线在不同的高度且同为水平，互相平行。','格','间距');
  const divideSpeed=(id,title,q,names,dist,time,units,why,notes,extra={})=>inspect(id,title,q+' 依次比较总量、所用时间和单位时间内的平均路程。',['总路程','看用时','求平均速度'],k=>{
    const v=dist.map((s,i)=>s/time[i]),a=[dist,time,v][k],u=[units[0],units[1],units[0]+'每'+units[1]][k];
    const chart=bars(a,names,{max:maxOf(a)*1.16,paint:i=>shades[i],ticks:false});
    return [chart.g,k===0?'总路程':k===1?'经过时间':'平均速度',u,...names.slice(0,2).map((s,i)=>s+' '+number(a[i],2)),
      notes[k]+(k===2?' '+names.map((name,i)=>name+' '+dist[i]+'÷'+time[i]+'＝'+number(v[i])).join('，')+'。':'')];
  },why);
  divideSpeed('math.order-three-travellers-by-linking-an-equal-time-comparison-and-an-equal-distance-comparison','三人快慢，先找相同条件','甲 6 分钟 360 米，乙 6 分钟 420 米，丙 5 分钟 420 米。',['甲','乙','丙'],[360,420,420],[6,6,5],['米','分钟'],'从快到慢为丙、乙、甲。',['乙和丙的总路程都为 420 米。','甲乙用时相同，乙更远。乙丙路程相同，丙用时更少。','统一为每分钟的平均路程，最高为丙。']);
  divideSpeed('math.compare-speed-two-links','谁先跑完相同的距离？','甲乙均跑 80 米，用时 10 秒、16 秒，丙 16 秒跑 64 米。',['甲','乙','丙'],[80,80,64],[10,16,16],['米','秒'],'三人平均速度每秒 8、5、4 米，顺序为甲、乙、丙。',['甲和乙路程相同。','甲用时少于乙，乙和丙用时相同。','甲比乙快，乙比丙快。']);
  divideSpeed('math.compare-unequal-time-walks-per-minute','同样四分钟，谁走得更快？','小芸 4 分钟走 280 米，小远 4 分钟走 250 米。',['小芸','小远'],[280,250],[4,4],['米','分钟'],'同时间比路程，小芸的平均速度更大。',['小芸多走 30 米。','两人都用了 4 分钟。','单位时间比较，小芸更快。']);
  divideSpeed('math.bnu-eight-lower-routes','路程较短也能有更高的平均速度吗？','火车 2 小时走 180 千米，汽车 3 小时走 210 千米。',['火车','汽车'],[180,210],[2,3],['千米','小时'],'90−70＝20 千米每小时。',['汽车总路程较长。','汽车也多用 1 小时，需要统一时间单位。','火车每小时多走 20 千米。']);
  const withStop=(id,title,q,D,run,wait,why)=>inspect(id,title,q+' 比较只看运行时间和包含停站的全程。色带按时长分块，不表示停站发生的时刻。',['只计运行','全程历时'],k=>{
    const t=run+k*wait;
    return [splitBar(27,50,184,32,[run,wait],[sky,k?warm:ice],[run,''])+
      l(27,93,27+184*t/(run+wait),93,teal,3)+txt(119,33,'运行 '+run+' 分钟',179)+
      txt(119,122,'停站 '+wait+' 分钟',159,k?ochre:muted),
      '路程 '+D+' 千米',t+' 分钟',fraction(t,60)+' 小时',number(60*D/t)+' 千米/时',
      k?'停站也占时间。全程为 '+t+' 分钟，平均速度为每小时 '+number(60*D/t)+' 千米。':'只用 '+run+' 分钟得到每小时 '+number(60*D/t)+' 千米，忽略了停站时间。'];
  },why);
  withStop('math.combine-trip-segments-by-total-distance-over-total-time-including-stops-when-specified','校车停十分钟，全程用时是多少？','8 时出发，9 时到达，期间停站 10 分钟，走了 36 千米。',36,50,10,'从 8 时到 9 时为 1 小时。36÷1＝36 千米每小时。');
  withStop('math.audit-a-train-report-for-whether-stops-are-in-the-time-denominator','列车全程速度要不要计入停站？','运行 54 分钟，停靠 6 分钟，走 180 千米。',180,54,6,'全程用时（54＋6）÷60＝1 小时，平均每小时 180 千米。');
  move('math.keep-outbound-distance-fixed-when-inferring-a-return-speed-from-shorter-time','去回程相同，用时减半会怎样？','原路返回。试改每次单程的示例距离，用时固定为去程 4 小时、回程 2 小时。',120,40,240,20,v=>[
    r(2,j=>{const n=j?2:4;return txt(118,j?93:36,j?'回程 2 小时':'去程 4 小时',184)+
      r(n,i=>tile(25+i*188/n,j?101:44,188/n,29,v/n,j?mint:sky));}),
    v+' 千米','去程每时 '+v/4,'回程每时 '+v/2,'回程是 2 倍','每个色块为平均每小时的路程。若总长相同，回程用时减半，平均速度必为去程的两倍。'
  ],'设单程 D 千米，回程与去程的平均速度比为（D÷2）÷（D÷4）＝2。','千米','示例单程');
  const twoSpeeds=(id,title,q,v,w,end,step,units,why,describe)=>move(id,title,q,end/2,0,end,step,t=>{
    const D=end*Math.max(v,w),dx=152/D,vals=[fmt(v*t,5),fmt(w*t,5)];
    return [r(2,j=>{
      const x=42+vals[j]*dx,y=56+j*55;
      return road(42,y,152)+l(42,y+13,x,y+13,shades[j],5)+
        drag(0,bus(x,y-6,shades[j],1,.71)+d(x,y-16,17,'transparent'),dx*[v,w][j]);}),
      t+' '+units[0],summary('甲',vals[0],units[1]),summary('乙',vals[1],units[1]),'相差 '+fmt(Math.abs(vals[0]-vals[1]))+units[1],
      '以匀速模型演示同一时段。当前甲走 '+vals[0]+units[1]+'，乙走 '+vals[1]+units[1]+'。'+describe];
  },why,units[0],'时间');
  twoSpeeds('math.pep4b-speeds','0.9 米与 95 厘米怎样比较？','甲每秒 0.9 米，乙每秒 95 厘米。统一为厘米。',90,95,1,.05,['秒','厘米'],'0.9 米是 90 厘米，乙每秒多走 5 厘米。','调到一秒，比较同一单位下的路程。');
  twoSpeeds('math.jj4a-same-time','同样一分钟，速度相差几倍？','甲 1 分钟走 256 米，乙 1 分钟走 32 米，比较平均速度。',256,32,1,.125,['分钟','米'],'同时间内，平均速度比等于路程比，256÷32＝8。','一分钟结束时，用甲的路程除以乙的路程。');
  move('math.fare-base-included','车费二十二元，实际走了多少千米？','前 3 千米共 12 元，超过部分每千米加 2 元。移动里程表，看费用何时达到 22 元。',3,1,11,1,v=>{
    const extra=Math.max(0,v-3),price=12+2*extra;
    return [r(11,i=>tap(0,i+1,tile(22+17.6*i,39,17.6,37,i+1,i>=v?ice:i<3?sky:mint,ink,12)))+
      l(22+3*17.6,27,22+3*17.6,87,ink,1.4)+txt(119,113,'前 3 千米共 12 元',186),
      '全程 '+v+' 千米','超出 '+extra+' 千米','加收 '+2*extra+' 元','车费 '+price+' 元',
      '超过 3 千米的部分才按千米加收。当前为 '+price+' 元，'+(price===22?'正好达到题中的费用。':'和 22 元相差 '+Math.abs(price-22)+' 元。')];
  },'（22−12）÷2＝5 千米是超出的里程，实际全程 5＋3＝8 千米。','千米','总路程');
  move('math.compute-a-strip-area-from-effective-width-speed-and-time','作业带越长，覆盖面积怎样变化？','模拟宽 3 米、每小时前进 4 千米的播种机。带宽已放大，路径无重叠。',.5,0,2,.1,v=>{
    const m=4000*v,x=28+88*v;
    return [b(28,46,176,56,warm,3)+b(28,46,88*v,56,grass,3)+r(3,i=>l(28,56+i*18,x,56+i*18,teal,2.3,'3 3'))+
      drag(0,b(x-8,39,16,70,blue,3)+bus(x+4,82,teal,1,.62),88)+
      txt(119,31,'有效宽度 3 米',186)+txt(118,130,m+' 米',157),
      v+' 小时','已走 '+m+' 米',m*3+' 平方米',fmt(m*3/10000)+' 公顷',
      '把路程换成米，再乘 3 米的有效宽度。所得面积除以一万，得到 '+fmt(m*3/10000)+' 公顷。'];
  },'4×2＝8 千米，8000×3＝24000 平方米，即 2.4 公顷。','小时','作业时间');
  const pairSliders=(id,title,q,controls,draw,why)=>add(id,title,q,controls,(u,v,k)=>{
    const [g,h,a,z,m,text]=draw(u,v);
    return [board(h,a,z,m,g)+rail(0,u,controls[0].min,controls[0].max),text,why];
  });
  pairSliders('math.pep5a-train-parts','两段列车路程能合并计算吗？','两段均按每小时 200 千米行驶。任意调整示例时间 a、b，比较两段合计。',[R('第一段 a',1,5,2,'小时'),R('第二段 b',1,5,3,'小时')],(a,z)=>[
    r(a+z,i=>b(26+i*18.6,53,17,39,i<a?blue:teal,2))+
      txt(119,36,'一格 200 千米',192)+txt(119,123,'200 × ('+a+'＋'+z+')',186),
    '相同速度','第一段 '+a*200,'第二段 '+z*200,'共 '+200*(a+z)+' 千米',
    '两段路程分别为 200a 和 200b 千米，相加就是 200 乘以总时间。当前合计 '+200*(a+z)+' 千米。'
  ],'200a＋200b＝200（a＋b）千米。');
  move('math.bnu-five-upper-echo-trip','回声走过的是一段还是两段？','用示例距离 s＝170 米，声速按每秒 340 米计算。图中亮点只代表传播位置。',.25,0,1,.05,t=>{
    const f=t<.5?2*t:2*(1-t),x=45+140*f;
    return [b(186,23,19,106,muted,5)+r(5,j=>l(188,39+18*j,202,25+18*j,smoke,2))+
      person(36,105,blue,.8)+l(45,65,185,65,smoke,2)+l(45,91,185,91,smoke,2)+
      l(45,65,t<=.5?x:185,65,teal,3)+(t>.5?l(185,91,x,91,blue,3):'')+d(x,t<=.5?65:91,6,gold,ink,1.7)+
      txt(116,35,'单程 s 米',132)+txt(117,127,'累计 '+fmt(340*t)+' 米',161),
      t+' 秒',t<.5?'去程':t===.5?'到岩壁':t===1?'返回起点':'回程','每秒 340 米','全程 2s 米',
      '从发出到返回，声音经过两个相同的单程。示例已传播 '+fmt(340*t)+' 米，完整路程是 2 倍的单程距离。'];
  },'总路程 2s 米，除以声速 340 米每秒，即 2s÷340 秒。','秒','示例时间');
  move('math.line-tie-vs-overtake','第二轮打平，前后领先者变了吗？','蓝线为甲，绿线为乙，纵轴为累计得分。拖动查看各轮。',2,1,3,1,v=>{
    const a=[5,8,12],z=[3,8,10],j=v-1;
    return [plot([a,z],[1,2,3],{max:14,cursor:j,live:j,stepTaps:false}).g,
      '第 '+v+' 轮','甲 '+a[j]+' 分','乙 '+z[j]+' 分',a[j]===z[j]?'打平':'甲领先',
      v===2?'两人累计都为 8 分。前后还要分别比较第一轮与第三轮。':'甲的累计得分比乙多 '+(a[j]-z[j])+' 分，打平前后都是甲领先。'];
  },'5 大于 3，8 等于 8，12 大于 10。第二轮打平前后甲都领先。','轮','查看');
  move('math.reverse-route-fraction','走到桥再折返，离学校多远？','一格是十分之一千米。第 7 格到桥，再往回走 2 格。',6,0,9,1,v=>{
    const m=v<=7?v:14-v,x=30+m*24;
    return [road(30,78,168)+r(8,i=>l(30+i*24,91,30+i*24,99,muted,2))+
      bus(x,71,teal,v<7?1:-1,.75)+labelPair('校门','桥')+
      l(30,36,30+Math.min(v,7)*24,36,blue,3)+(v>7?arrow([198,43],[x,43],ochre):''),
      '走过 '+v+' 格',v<7?'去程':v===7?'到桥':'折返','离学校 '+m+' 格',fraction(m,10)+' 千米',
      '实际走过 '+fraction(v,10)+' 千米，离校门的距离为 '+fraction(m,10)+' 千米。'+(v>7?'折返时要从离校门的距离中减去返回部分。':'')];
  },'十分之七减十分之二等于十分之五，即二分之一千米。','格','累计走过');
  inspect('math.two-path-fraction-difference','去图书馆，哪条路线较短？','整条底带长代表 1 千米。甲分两段分别为四分之一与二分之一，乙两段各三分之一。',['原分段','分成十二份','比较总长'],k=>[
    r(2,j=>{const y=42+56*j,v=j?8:9;
      return txt(33,y+19,'甲乙'[j],24)+splitBar(49,y,165,28,j?[4,4,4]:[3,6,3],k===2?[tints[j],tints[j],ice]:[sky,mint,ice],k?[]:j?['1/3','1/3']:['1/4','1/2'])+
        (k?r(13,i=>l(49+165*i/12,y,49+165*i/12,y+28,muted,.75)):'')+l(49+165*v/12,y-5,49+165*v/12,y+33,ink,1.8);
    }),
    '一条底带 1 千米',k?'甲 9/12':'甲 3/4',k?'乙 8/12':'乙 2/3',k===2?'乙短 1/12':'统一分母',
    k?'同样长的十二等份，甲占 9 格，乙占 8 格。':'先分别合并同一路线的两段，再把两条路线的长度通分比较。'
  ],'甲 3/4 千米，乙 2/3 千米，乙路较短。');
  const spokeWheel=(O,h,theta,n,c)=>{
    const rim=d(...O,h,ice,c,3)+r(n,j=>seg(polar(O,h-2,theta+360*j/n),polar(O,h+2,theta+360*j/n),c,1.5));
    return rim+r(4,j=>seg(O,polar(O,h-4,theta+90*j),muted,1.4))+seg(O,polar(O,h-3,theta),c,3)+d(...polar(O,h-2,theta),4,gold,ink,1.2)+mark(O,ink,4);
  };
  move('math.combine-gear-tooth-ratio-and-wheel-circumference-to-model-travel-per-pedal-turn','前盘转一圈，后轮能滚几圈？','前盘 40 齿、后盘 20 齿，链条不交叉，假设传动无滑动。车轮周长 2 米。',.25,0,1,.025,v=>{
    const A=[73,70],Z=[183,70],ang=acos(20/110),a=v*360;
    return [r(2,j=>seg(polar(A,40,j?ang:-ang),polar(Z,20,j?ang:-ang),muted,2.5))+
      spokeWheel(A,40,a,40,blue)+spokeWheel(Z,20,2*a,20,teal)+txt(73,132,'前 40 齿',103)+txt(183,132,'后 20 齿',90),
      '前盘 '+v+' 圈','经过 '+fmt(v*40)+' 齿','后轮 '+fmt(v*2)+' 圈','行进 '+fmt(v*4)+' 米',
      '前盘转动带过的链条长度对应 '+fmt(v*40)+' 齿，后轮转 '+fmt(v*2)+' 圈，行进 '+fmt(4*v)+' 米。'];
  },'前盘转一圈，后轮转 40÷20＝2 圈，滚动前进 2×2＝4 米。','圈','前盘');
  move('math.pep6a-wheel-turn','车轮滚动二十五圈，路程怎样累计？','无滑动。车轮图放大，金点标识转角，下方进度条独立表示总长。',4.5,0,25,.25,v=>[
    spokeWheel([119,63],37,v*360-90,32,blue)+meter(28,119,182,v,25,teal,10)+
    ticks(28,124,182,25,paper),'每圈 80 厘米',v+' 圈',v*80+' 厘米',fmt(v*.8)+' 米',
    '每滚一圈前进一个车轮周长。转 '+v+' 圈时前进 '+v*80+' 厘米，即 '+fmt(v*.8)+' 米。'
  ],'80×25＝2000 厘米，即 20 米。','圈','滚动');
  move('math.bnu-six-lower-route-sum','先北再西，实际路线有多长？','地图每格 1 厘米，对应实地 60 米。先向北 3 格，再向西 2 格。',2,0,5,1,v=>{
    const A=[172,126],M=[172,36],N=[112,36],P=v<=3?[172,126-30*v]:[172-(v-3)*30,36];
    return [grid(82,36,30,4,3,(x,y)=>sq(x,y,30,ice,smoke,1))+arrow([48,116],[48,51],ink)+txt(48,40,'北',33)+
      wire([A,M,N],muted,2,'3 3')+wire(v<3?[A,P]:[A,M,P],teal,4)+mark(P,ochre,5),
      '每格 60 米','向北 '+Math.min(v,3)+' 格','向西 '+Math.max(v-3,0)+' 格','累计 '+60*v+' 米',
      '地图上已走过 '+v+' 厘米，实际路程为 '+v+'×60＝'+v*60+' 米。要沿折线累计，不是直接连两端。'];
  },'（3＋2）×60＝300 米。','厘米','已走图长');
  move('math.odometer-direct-proportion','里程表上的大数，要先减去什么？','三次读数为 320、380、440 千米。选择记录时点，比较这次实际经过的路程。',0,0,2,1,v=>{
    const a=[320,380,440],n=a[v]-a[0];
    return [ledger([['时点','读数','本次'],...a.map((m,i)=>[i+' 小时',m,m-320])],(i,j)=>j===v+1?mint:null,{click:true}),
      v+' 小时',a[v]+'−320',n+' 千米',v?'每小时 60 千米':'起点读数',v?'用本次 '+n+' 千米除以 '+v+' 小时，两次平均值都为每小时 60 千米。':'320 是出发前已有的里程，经过时间为零时不能计算平均速度。'];
  },'60÷1 与 120÷2 都等于 60 千米每小时。','小时','时点');
  move('math.fraction-active-minutes','八分钟里停靠两分钟，哪几格算入？','小舟每分钟走全程的十二分之一。示例把第 4、5 分钟设为停靠，原题没有规定停靠时刻。',3,0,8,1,v=>{
    const row=[1,1,1,0,0,1,1,1],n=sum(row.slice(0,v)),x=26+n*15.5;
    return [r(8,j=>tap(0,j+1,tile(24+j*24,26,23,27,row[j]?'行':'停',j>=v?ice:row[j]?mint:warm,ink,12)))+
      r(12,j=>b(25+j*15.5,111,14.5,15,j<n?teal:ice,1))+l(23,97,214,97,pool,2)+
      polygon([[x-10,86],[x+14,86],[x+8,94],[x-8,94]],blue,ink,1)+polygon([[x,85],[x,65],[x+10,85]],gold,ochre,.7),
      '经过 '+v+' 分钟','行进 '+n+' 分钟','停靠 '+(v-n)+' 分钟','全程的 '+fraction(n,12),
      '时间格按行进或停靠标记，路程格只在行进时增加。已走全程的 '+n+'/12。'];
  },'真正行进 8−2＝6 分钟，走完全程的 6/12，即 1/2。','分钟','经过');
  inspect('math.fraction-time-common-window','两船都按十分钟折算','甲三分之一小时走 4 千米，乙二分之一小时走 5 千米。每格代表六分之一小时。',['甲船','乙船','比一格'],k=>[
    r(2,j=>{const n=j?3:2;return txt(118,35+57*j,j?'乙 30 分钟走 5 千米':'甲 20 分钟走 4 千米',193,ink,13)+
      r(n,i=>tile(28+61*i,41+j*57,60,30,j?'5/3':'2',k===2?i?ice:tints[j]:k===j?tints[j]:ice));}),
    '每格 10 分钟','甲 4÷2＝2','乙 5÷3＝5/3','甲更远','按平均速度折算，'+(k===0?'甲平均每 10 分钟走 2 千米。':k===1?'乙平均每 10 分钟走三分之五千米。':'两船每 10 分钟分别走 2 千米、三分之五千米，甲多走三分之一千米。')
  ],'用统一的六分之一小时比较，2 大于 5/3，甲船较快。');
  inspect('math.rate-inverted-units','时间与路程的比，单位怎样读？','同一条 12 千米的路用 3 小时，比较两种除法。',['时间÷路程','路程÷时间'],k=>[
    grid(29,45,15,12,1,(x,y,i)=>sq(x,y,14,k?tints[Math.floor(i/4)]:i?ice:mint,paper))+
      r(3,i=>tile(29+i*60,75,59,34,k?'4 千米':'1 小时',tints[i])),
    k?'求每小时':'求每千米',k?'12 ÷ 3':'3 ÷ 12',k?'4 千米':'1/4 小时',k?'速度':'单位路程用时',
    k?'路程除以时间才是每小时平均走几千米。':'3 小时按 12 千米平均分，每千米用时四分之一小时，也就是 15 分钟。'
  ],'3 小时与 12 千米的比表示每千米平均用时 1/4 小时。',1);
  move('math.split-speed-unknown','相遇问题中，什么时候用速度差？','甲乙分别每小时 a 和 b 千米，a 大于 b。图中取 a＝60、b＝40 示意，按小时对齐路程。',1,0,3,1,v=>{
    const x=27+v*60,y=27+v*40;
    return [txt(119,34,'甲 · 每小时 a 千米',189)+txt(119,88,'乙 · 每小时 b 千米',189)+
      r(2,j=>r(3,i=>b(27+i*(j?40:60),j?96:41,j?39:59,22,i<v?shades[j]:ice,2)))+
      dashedLine(y,69,y,130,ochre)+l(y,130,x,130,ochre,3),
      v+' 小时','甲走 '+v+'a','乙走 '+v+'b','路程差 '+v+'(a−b)',
      '每小时多走 a 减 b 千米，'+v+' 小时相差 '+v+' 份速度差。示例相差 '+20*v+' 千米。'];
  },'3a−3b＝3（a−b）千米。求两人路程之和才使用速度和。','小时','经过');
  move('math.subtract-travel-times-before-and-after-a-speed-increase-on-one-route','同一路程，提高速度能节省多久？','150 千米路程，原来平均每小时 30 千米。改变新速度到每小时 50 千米。',40,30,60,5,v=>{
    const t=150/v;
    return [r(2,j=>{const n=j?t:5;return txt(119,37+56*j,(j?'调整后 ':'原来 ')+number(n,2)+' 小时',190)+meter(27,46+56*j,185,n,5,shades[j],19)})+
      r(6,i=>l(27+i*37,100,27+i*37,123,paper,1.1)),
      '全程 150 千米','新速度 '+v,'需 '+number(t)+' 小时','省 '+number(5-t)+' 小时','同样的路程，用总路程除以平均速度。'+v+' 千米每小时时，新用时为 '+number(t)+' 小时。'];
  },'150÷30−150÷50＝5−3＝2 小时。','千米/时','新速度');
  move('math.infer-distance-to-a-landmark-from-timetable','从桥前十八千米到桥后四十二千米','把桥定为零点，客车匀速。拖动车查看从 9 时到 11 时的位置。',.5,0,2,.1,t=>{
    const x=36+83*t,P=fmt(t*30-18),m=Math.round(t*60),stamp=(9+Math.floor(t))+':'+String(m%60).padStart(2,'0');
    return [b(78,29,16,90,pool,1)+road(36,86,166)+l(85.8,35,85.8,120,ink,2,'3 3')+
      txt(86,30,'桥',32)+drag(0,bus(x,80,blue,1,.78),83)+labelPair('−18 千米','＋42 千米'),
      stamp,P<0?'桥前 '+(-P):P===0?'正在过桥':'桥后 '+P,'行驶 '+fmt(t*30)+' 千米','经过 '+t+' 小时',
      '过桥前与过桥后的两段要相加。'+(t===2?'客车两小时走完 60 千米。':'当前距 9 时的位置已有 '+fmt(30*t)+' 千米。')];
  },'（18＋42）÷（11−9）＝30 千米每小时。','小时','过了');
  move('math.identify-when-shortest-distance-is-not-least-travel-time','速度一样，哪条路线用时少？','甲路 12 千米，乙路 15 千米，均无等候。改变两条路线的共同示例速度。',30,10,60,5,v=>[
    r(2,i=>{const t=(i?15:12)*60/v,y=46+i*59;
      return txt(119,y-9,(i?'乙 15 千米':'甲 12 千米')+' · '+number(t,1)+' 分',190)+meter(27,y,182,t,90,shades[i]);}),
    '每小时 '+v+' 千米','甲用时 12÷速度','乙用时 15÷速度','甲用时较少',
    '时间是路程除以相同的正速度。示例中甲少用 '+number(180/v,2)+' 分钟，具体时长会随速度变化。'
  ],'同速度、无等候时，12 千米的甲路比 15 千米的乙路快。','千米/时','共同速度');
  move('math.model-a-fixed-trip-after-a-speed-change-at-a-known-time','第二段时间要用哪一段路程？','全程 75 公里，前一小时速度为 v，余程速度为 1.5v，速度按公里每小时计。取 0 到 75 之间的示例值。',25,5,70,5,v=>{
    const s=75-v,z=1.5*v;
    return [splitBar(26,52,186,35,[v,s],[sky,mint],[v,s])+l(26+v*186/75,43,26+v*186/75,98,ink,1.5)+
      sliderPoint([26+v*186/75,69],186/75)+txt(119,120,'蓝色为第一小时的路程',192,ink,13),
      '第一段 '+v,'余下 '+s,'新速度 '+z,'需 '+number(s/z)+' 小时',
      '先从 75 公里扣掉第一小时走的 '+v+' 公里。第二段 '+s+' 公里除以新速度 '+z+'，需 '+number(s/z)+' 小时。'];
  },'第一段路程为 v 公里。第二段用时（75−v）÷（1.5v）小时，要求 0＜v＜75 才有两段正路程。','公里/时','初速度 v');
  const unitRate=(id,title,q,n,a,source,target,why)=>move(id,title,q+' 把总量平均分给每份。点选或拖动，查看各份累计分到多少。',1,0,n,1,v=>{
    const cols=n<=8?3:6,N=a/n,s=n<=8?42:21;
    return [grid(119-cols*s/2,78-Math.ceil(n/cols)*s/2,s,cols,Math.ceil(n/cols),(x,y,i)=>i>=n?'':tap(0,i+1,tile(x,y,s,s,N,i<v?mint:ice))),
      a+source+' 分 '+n+' 份','每份 '+N+source,'已计 '+v+target,'合 '+v*N+source,
      '把 '+a+source+' 分成 '+n+' 份，平均每份 '+N+source+'。当前累计 '+v*N+source+'。'];
  },why,target,'累计');
  unitRate('math.pep6a-water-share','六人一天人均用水多少？','6 人一天共用水 270 升。',6,270,'升','人','270÷6＝45 升。平均数不代表每个人实际都用这么多。');
  unitRate('math.compare-emissions-intensity-with-total-under-changing-activity','每次服务平均估算值','每周估算排放 90 千克二氧化碳当量，服务 30 次。',30,90,'千克','次','90÷30＝3，每次服务平均估算排放 3 千克二氧化碳当量。');
  inspect('math.compute-an-overall-daily-rate-from-two-unequal-periods','不同天数的两段怎样合并平均？','第一段 3 天整理 24 页，第二段 5 天整理 16 页。看全程时先分别相加。',['前 3 天','后 5 天','全程'],k=>[
    ledger([['阶段','天数','页数'],['甲',3,24],['乙',5,16],['合计',8,40]],(i,j)=>j===k+1?mint:null,{click:true}),
    '天数 '+[3,5,8][k],'页数 '+[24,16,40][k],'每天平均',[8,3.2,5][k]+' 页','先把相应的页数除以天数。两段天数不相等，全程不能把两段的平均速度直接相加再除以 2。'
  ],'总页数 40，总天数 8，全程平均每天 5 页。');
  move('math.bnu-eight-lower-equal-money','两批米混合后每千克花多少？','第一批 5 千克每千克 4 元，第二批每千克 6 元。把第二批调回 5 千克比较。',3,0,10,1,v=>{
    const cost=20+v*6,weight=5+v;
    return [ledger([['批次','千克','元'],['甲',5,20],['乙',v,6*v],['合计',weight,cost]],(i,j)=>j===3?sun:j===2?mint:null),
      '总重 '+weight+' 千克','总价 '+cost+' 元',cost+' ÷ '+weight,'每千克 '+number(cost/weight)+' 元','用总价除以总质量。'+(v===5?'两批质量相等，均价恰好在两种单价正中。':'质量较多的一批对均价影响更大。')];
  },'各买 5 千克，均价（4×5＋6×5）÷10＝5 元每千克。','千克','第二批');
  inspect('math.pulse-window-before-recovery','两段时长不同，怎样比较次数？','活动前 30 秒计 36 次，结束时 15 秒计 24 次。按各自频率折算到一分钟。',['原始次数','换成每分钟'],k=>[
    r(2,j=>{const n=j?4:2;return txt(119,34+j*59,(j?'结束时 15 秒':'活动前 30 秒')+(k?'换算':''),180)+
      r(n,i=>tile(25+i*188/n,42+j*59,188/n,29,k||!i?j?24:36:'',k||!i?tints[j]:ice));}),
    k?'统一一分钟':'时长不同',k?'36 × 2＝72':'前 36 次',k?'24 × 4＝96':'后 24 次',k?'多 24 次/分':'不可直接比',
    k?'结束时折算为每分钟 96 次，比活动前的每分钟 72 次多 24 次。':'不能直接用 36 减 24，计数的时长不相同。'
  ],'24×4−36×2＝24 次/分。');
  const phaseChart=(speeds,times,t,high,width=164)=>{
    const h=75,L=47,N=times.at(-1),X=a=>L+a*width/N,Y=v=>109-v*h/high;
    const trace=speeds.map((v,i)=>[X(times[i]),Y(v)]);
    const i=times.findIndex(u=>u>=t),now=i===0?speeds[0]:speeds[i-1]+(speeds[i]-speeds[i-1])*(t-times[i-1])/(times[i]-times[i-1]);
    const pts=[...trace.slice(0,i),[X(t),Y(now)]];
    const g=(t===0?'':polygon([[L,109],...pts,[X(t),109]],mint,'none',0))+l(L,109,214,109,ink,1.5)+l(L,24,L,109,ink,1.5)+
      wire(trace,blue,2.7)+dashedLine(X(t),Y(now),X(t),109,ochre,1.7)+txt(29,37,high,26,ink,11)+
      times.map(v=>txt(X(v),132,v,25,ink,12)).join('')+sliderPoint([X(t),Y(now)],width/N);
    return {g,now,X,Y};
  };
  move('math.read-an-idealized-rail-speed-profile-with-a-cruise-part-and-a-dwell','速度图上，水平线表示停车吗？','中间 4 个时间单位保持正速度。示例取先加速 2 格、后减速 2 格，竖轴为速度，横轴为时间。',3,0,8,.25,t=>{
    const {g,now}=phaseChart([0,4,4,0],[0,2,6,8],t,4),a=t<2?t*t:t<=6?4*t-4:24-(8-t)**2;
    return [g,'时间 '+t,'速度 '+now,t<2?'加速段':t<=6?'匀速段':'减速段','面积 '+fmt(a,4),'示例图下的绿色面积反映累计路程。'+(t>=2&&t<=6?'水平段速度保持 4，仍在增加路程。':'速度越高，相同时间内新增面积越大。')];
  },'中间水平线在零以上，连续 4 个时间单位保持非零速度。','格','示例时间');
  move('math.calculate-simulated-rail-distance-from-speed-graph-triangles-and-rectangles','从零匀加速十分钟，路程是多少？','纵轴是千米每小时，横轴是分钟。拖到第 10 分钟，比较三角形与外接矩形的面积。',5,0,10,.5,t=>{
    const {g,now}=phaseChart([0,180],[0,10],t,180),D=fmt(now*t/120,5);
    return [b(47,34,164,75,ice,0)+g,t+' 分钟','瞬时 '+now,'均速 '+now/2,'路程 '+D+' 千米',
      '从零线性升速，到当前时刻的平均速度为每小时 '+now/2+' 千米。把 '+t+' 分钟换成小时，累计 '+D+' 千米。'];
  },'完整三角形的面积为 180×（10÷60）÷2＝15 千米。','分钟','时间');
  move('math.infer-a-feasible-symmetric-ramp-duration-from-an-idealized-rail-distance','两端线性变速，等效满速行驶多久？','示例取 T＝8 小时，V＝60 千米每小时。两端各 u 小时且不重叠。调节 u 查看面积。',2,.5,3.5,.5,u=>{
    const x=n=>36+20*n,P=[[36,116],[x(u),34],[x(8-u),34],[196,116]];
    return [b(36,34,160,82,ice,1)+polygon(P,mint,teal,1.7)+l(x(8-u),34,x(8-u),116,blue,1.6,'4 3')+
      l(x(u),34,x(u),116,blue,1.6,'4 3')+sliderPoint(P[1],20)+labelPair('0','T＝8',137),
      '两端各 '+u+' 小时','匀速 '+fmt(8-2*u)+' 小时','等效 '+(8-u)+' 小时','路程 '+60*(8-u)+' 千米',
      '两块三角形各是底乘高的一半，面积之和等于一个宽 u、高 V 的矩形。和中段合并后，等效满速时间为 T−u。'];
  },'0≤2u≤T 时，D＝V(T−2u)＋Vu＝V(T−u)。','小时','两端各用');
  move('math.check-a-cumulative-rail-distance-graph-against-a-speed-profile','速度降到三十，路程会减少吗？','竖轴为速度，横轴为时间。仅为说明趋势，示例用 1 小时从 90 线性降到 30 千米每小时。',.5,0,1,.05,v=>{
    const {g,now}=phaseChart([90,30],[0,1],v,90),D=fmt(v*(90-30*v),4);
    return [g,'示例 '+v+' 小时','速度 '+fmt(now),'仍大于零','累计 '+D+' 千米','绿色面积只增不减。当前示例速度为每小时 '+fmt(now)+' 千米。同一小段时间内，新增路程越来越小。'];
  },'速度始终为正且逐步下降，累计路程仍增加，但增长变慢。题目没有给出具体用时。','小时','示例时间');
  const riverCompare=(id,title,q,V,U,T1,T2,flow,lo,hi,start,why)=>move(id,title,q,start,lo,hi,1,v=>{
    const u=flow?v:U,s=flow?V:v,a=s+u,z=s-u,A=fmt(T1*a),B=fmt(T2*z),max=Math.max(A,B,1);
    return [r(2,i=>{const y=50+58*i,D=i?B:A,w=174*D/max;
      return txt(116,y-14,(i?'逆流 ':'顺流 ')+(i?z:a)+' 千米每小时',199,ink,13)+
       b(31,y,174,20,ice,5)+b(31,y,w,20,shades[i],5)+
       (!i?arrow([37,y+10],[25+w,y+10],paper):arrow([25+w,y+10],[37,y+10],paper));}),
      '水速 '+u,'静水速度 '+s,'顺流 '+A+' 千米','逆流 '+B+' 千米',
      flow?'两段同为 '+T1+' 小时，水流带来的增减相抵，路程合计 '+(A+B)+' 千米。':
       '顺流 3 小时走 '+A+' 千米，逆流 4 小时走 '+B+' 千米。'+(A===B?'两段路程相等。':'两段还差 '+Math.abs(A-B)+' 千米。')];
  },why,'千米/时',flow?'示例水速':'静水速度 x');
  riverCompare('math.separate-still-water-and-current-contributions-for-two-equal-travel-times','水速变了，两船路程之和会变吗？','静水速度为每小时 16 千米，两船分别顺、逆流行 1.5 小时。水速须小于 16。',16,0,1.5,1.5,true,0,12,4,'1.5(16＋u)＋1.5(16−u)＝48 千米。');
  riverCompare('math.infer-still-water-speed-from-unequal-travel-times','往返同一条水路，哪个量相同？','水速每小时 2 千米，设船的静水速度为每小时 x 千米。顺流 3 小时，逆流 4 小时。',0,2,3,4,false,8,20,12,'顺流速度 x＋2，逆流速度 x−2。往返距离相等，3(x＋2)＝4(x−2)。');
  move('math.bnu-eight-lower-current','逆流每小时实际前进多远？','船在静水中每小时走 12 千米，水速每小时 3 千米。调节时间直到累计达 27 千米。',1,0,3,.1,v=>{
    const x=30+60*v;
    return [b(24,33,192,91,sky,8)+r(4,j=>arrow([65+j*44,48],[37+j*44,48],blue))+
      polygon([[x-12,69],[x+14,69],[x+8,78],[x-8,78]],teal,ink,1.5)+
      l(30,100,x,100,teal,4)+sliderPoint([x,100],60),
      '每时 12−3','逆流每时 9','经过 '+v+' 小时','走 '+fmt(v*9)+' 千米','船的前进方向与水流相反。逆流每小时走 9 千米，离目标还差 '+fmt(27-9*v)+' 千米。'];
  },'27÷（12−3）＝3 小时。','小时','经过');
  const cargo=(id,title,q,arrival,off,on,why,peak=false)=>inspect(id,title,q+' 切换站内三个阶段。',['到站','卸货后','再装后'],k=>{
    const values=[arrival,arrival-off,arrival-off+on],n=values[k];
    return [grid(35,30,22,8,2,(x,y,i)=>sq(x,y,19,i>=n?ice:k===2&&i>=values[1]?mint:sky,muted,.8))+
      b(29,80,178,6,night,2)+r(3,j=>d(52+j*65,91,7,ink))+txt(118,126,'每格 1 箱',156),
      ['刚到站','先卸 '+off+' 箱','再装 '+on+' 箱'][k],'现有 '+n+' 箱',peak?'截至当前最多':'初始 '+arrival+' 箱',peak?maxOf(values.slice(0,k+1))+' 箱':'净变 '+sign(n-arrival),
      '当前车上 '+n+' 箱。'+(peak?'比较三个阶段的箱数，取最大值。':'先卸后装，不能只累计新增加的箱子。')];
  },why);
  cargo('math.update-a-truck-load-by-separating-unloaded-and-loaded-box-counts','卸五箱再装八箱，离站时有多少？','车上原有 13 箱。',13,5,8,'13−5＋8＝16 箱。');
  cargo('math.account-for-transient-capacity-when-loading-and-unloading-order-varies','停站过程中，哪个时刻箱数最多？','车上原有 12 箱，先卸 4 箱再装 5 箱。',12,4,5,'三个阶段依次 12、8、13 箱，最多 13 箱。',true);
  move('math.count-boxes-crossing-a-route-cut-by-pairing-upstream-and-downstream-stops','七站货运，离站后哪一批还在车上？','每个较早站向每个较晚站发 1 箱。格子的行是始发站，列是目的站。选择离开的站号。',2,1,7,1,v=>{
    const n=7-v;
    return [grid(48,26,15,7,7,(x,y,i)=>{
      const a=Math.floor(i/7)+1,z=i%7+1;
      return tap(0,a,sq(x,y,14,a>=z?paper:a<=v&&z>v?teal:ice,smoke,.65));})+
      r(7,i=>txt(35,37+i*15,i+1,16,ink,11)+txt(55+i*15,22,i+1,16,ink,11))+
      l(48+15*v,26,48+15*v,131,ochre,1.8)+txt(187,66,'绿色',53)+txt(187,92,'在车上',54),
      '离开站 '+v,'始发 '+v+' 站','后续 '+n+' 站','有 '+v*n+' 箱','起点属于前 '+v+' 站，终点在后 '+n+' 站的组合仍在车上。'+v+'×'+n+'＝'+v*n+' 箱。'];
  },'离开第 2 站时，始发站 2 种，目的站 5 种，所以有 10 箱。','站','离开');
  move('math.sum-live-shipments-from-an-ordered-origin-and-destination-manifest','查看离开每一站的货单','三条横线对应三批货，货到目的站先卸下，本站新货再装上。',1,1,4,1,v=>{
    const a=[[1,3,4],[2,4,3],[1,2,2]],hit=([i,j])=>i<=v&&v<j,count=sum(a.filter(hit).map(row=>row[2]));
    return [r(4,j=>tap(0,j+1,tile(24+j*49,25,45,26,j+1,j===v-1?sun:ice)))+a.map(([i,j,n],m)=>{
      const X=u=>46+49*(u-1),y=67+m*29;
      return l(X(i),y,X(j),y,hit(a[m])?teal:smoke,5)+tile((X(i)+X(j))/2-17,y-11,34,22,n+'箱',hit(a[m])?mint:ice);
    }).join(''),
      '离开第 '+v+' 站','在车批数 '+a.filter(hit).length,'共 '+count+' 箱',v===2?'4＋3＝7':'看区间',
      '离开本车站时，绿色批次已装上且尚未送到。'+(v===2?'1 到 2 的 2 箱已卸，1 到 3 和 2 到 4 的仍在车上。':'')];
  },'第二站卸下 2 箱后装 3 箱，4＋3＝7 箱。','站','离开');
  move('math.audit-a-route-load-ledger-for-impossible-unloads-and-final-conservation','终点的装卸记录能对齐吗？','起初空车，共装 24 箱。按账面已卸 23 箱核对。',23,0,24,1,v=>[
    grid(42,26,26,6,4,(x,y,i)=>tap(0,i+1,sq(x,y,23,i<v?ice:warm,muted,.8)+(i<v?l(x+3,y+20,x+20,y+3,teal,2):''))),
    '装入 24 箱','已卸 '+v+' 箱','未解释 '+(24-v)+' 箱',v===24?'已对齐':'仍需核查','账面差额为 '+(24-v)+' 箱。若要求末站空车，应核对缺漏的卸货记录或余货，不能按预期强填为零。'
  ],'24−23＝1，有 1 箱未解释。','箱','已卸');
  inspect('math.represent-a-stopwise-box-load-as-a-discrete-table-or-a-step-graph','两次装卸之间，箱量线怎样画？','示例到站 3 箱，途中没有任何装卸，到下一站再加 2 箱。',['刚上路','行驶中','装货后'],k=>[
    l(34,116,209,116,ink)+l(34,116,34,25,ink)+l(34,67,[49,155,155][k],67,teal,4)+
      (k===2?wire([[155,67],[155,35],[200,35]],blue,4):'')+
      txt(74,136,'行驶',68)+txt(171,136,'下一站',75),
    '横轴为时间','纵轴为箱量',k===2?'示例增 2 箱':'没有装卸',k===2?'5 箱':'3 箱','行驶时位置改变，车上箱数保持不变。只有装卸事件才让曲线跳到另一高度。'
  ],'相邻作业之间，箱量不变，画水平线段。');
  // Unwrap angles at twelve o'clock so each full turn adds one hour.
  const bindDial=(stage,slider,{min,max,step})=>{
    let state=null;
    const angle=e=>{
      const box=stage.querySelector('svg').getBoundingClientRect();
      const dx=(e.clientX-box.left)*360/box.width-118,dy=(e.clientY-box.top)*200/box.height-78;
      return Math.hypot(dx,dy)<9?null:Math.atan2(dy,dx)*180/Math.PI;
    };
    stage.addEventListener('pointerdown',e=>{
      const hit=e.target.closest('[data-dial]');
      if(!hit||e.button!==0||state||!e.isPrimary)return;
      const a=angle(e);if(a===null)return;
      state={a,id:e.pointerId,v:slider.valueAsNumber,speed:+hit.dataset.dial};
      stage.setPointerCapture(e.pointerId);e.preventDefault();
    });
    stage.addEventListener('pointermove',e=>{
      if(state?.id!==e.pointerId)return;
      const a=angle(e);if(a===null)return;
      state.v=Math.max(min,Math.min(max,state.v+((a-state.a+540)%360-180)/state.speed));
      state.a=a;
      const next=fmt(min+Math.round((state.v-min)/step)*step,7);
      if(next!==slider.valueAsNumber){
        slider.value=String(next);slider.dispatchEvent(new Event('input',{bubbles:true}));
      }
    });
    for(const name of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(name,e=>{if(state?.id===e.pointerId)state=null});
  };
  const pad=n=>('0'+n).slice(-2);
  const timeText=m=>{const v=(m%1440+1440)%1440;return pad(Math.floor(v/60))+':'+pad(v%60)};
  const spanText=m=>m<60?m+'分':Math.floor(m/60)+'小时'+(m%60?m%60+'分':'');
  const watchFace=(m,{speed=0,turn=0,focus='',O=centre,seconds=false,markAngle=false}={})=>{
    const hour=-90+(m%720)*.5,minute=-90+(m%60)*6;
    const short=focus==='长'?smoke:blue,long=focus==='短'?smoke:jade;
    const rim=d(...O,61,ice,ink,2.1)+d(...O,54,paper)+
      r(60,j=>seg(orb(j*6,j%5?56:53,O),orb(j*6,59,O),j%5?muted:ink,j%5?.8:2))+
      (Math.abs(turn)>=360?d(...O,57,'none',gold,3.4):turn?arc(minute-turn,minute,gold,57,O,3.4):'')+
      r(12,j=>{const [x,y]=orb(j*30-90,44,O);return txt(x,y+4,seconds?j*5:j||12,21,ink,12)});
    const hands=(markAngle?ang(orb(hour,33,O),O,orb(minute,33,O),ochre,24):'')+
      (!seconds?seg(O,orb(hour,26,O),short,6):'')+
      seg(orb(minute+180,7,O),orb(minute,36,O),seconds?red:long,3.3)+
      d(...O,5,ink,paper,1.5)+d(...O,2,gold);
    return rim+hands+(speed?'<g data-dial="'+speed+'">'+d(...O,62,'transparent')+'</g>':'');
  };
  const bigSteps=(k,base=0)=>watchFace(base+k*5,{speed:30,turn:30*k});
  inspect('math.sh54-1b-clock-hand-length','钟面上的短针和长针','分别点亮两根指针，在同一钟面上比较它们从中心伸出的长度。',['看短针','看长针','一起看'],j=>[
    watchFace(140,{focus:['短','长',''][j]}),'两根指针',j===1?'看绿色':'蓝色时针',j===0?'看蓝色':'绿色分针',j===2?'长短不同':j?'长针指 4':'短针已过 2',
    j===0?'短针是时针，已经走过 2 但还没到 3。':j===1?'长针是分针，指着 4，走过 4 个大格，共 20 分钟。':'同样从中心量起，时针短，分针长。'
  ],'普通双针钟面上，短针是时针，长针是分针。');
  const exactHour=(id,title,from,to,why)=>move(id,title,'拨动钟面，或拖到最后一格。观察分针回到 12 时，时针停在哪个数上。',0,0,12,1,k=>{
    const m=from*60+k*5;
    return [bigSteps(k,from*60),timeText(m),'已过 '+k*5+' 分',k%12?'还没到整时':'分针指 12',k===12?'时针指 '+to:'从 '+from+' 时起',
      k===12?'现在是 '+to+' 时整，电子钟显示 '+timeText(m)+'。':k?'时针已走过 '+from+'，分针走了 '+k+' 大格。':'起点是 '+from+' 时整。分针走满一圈，时针前进一个大格。'];
  },why,'大格','分针走过');
  exactHour('math.sh54-1b-read-whole-hour','从八时拨到九时整',8,9,'时针指 9，分针指 12，读作九时，电子钟写 9:00。');
  exactHour('math.clock-hand-meaning-half-hour','从三时拨到四时整',3,4,'分针正好指 12，小时数看时针所指的 4。');
  move('math.sh54-1b-read-half-hour','分针走半圈，时针在哪里？','顺着钟面拨分针，让它停在 6。再看看短针是否指向下一个整时。',3,0,12,1,k=>[
    bigSteps(k,180),timeText(180+5*k),'分针指 '+(k%12||12),k===6?'时针在正中':k===12?'时针到 4':'从 3 时出发','过了 '+5*k+' 分',
    k===6?'分针走了半圈，时针在 3 和 4 正中，读作三时半。':k===12?'分针走完一圈，时针才到 4。':'分针走了 '+k+' 个大格，时针从 3 向 4 移动。'
  ],'半时是 30 分钟，分针指 6，时针刚好走了一大格的一半。','大格','经过');
  inspect('math.sh54-1b-order-hours-and-halves','同一上午的三项活动','顺着时间看三个钟面，分针两次走过半圈。',['第一件','第二件','第三件'],k=>[
    watchFace(480+k*30),timeText(480+k*30),['到校','读书','做操'][k],'距到校 '+k*30+' 分',k===2?'到 9 时':'下一项隔半时',
    ['8 时先到校。','从 8 时开始，半小时后是 8 时半，开始读书。','再过半小时到 9 时，开始做操。'][k]
  ],'8 时、8 时半、9 时依次是到校、读书、做操。');
  const countMinutes=(id,limit,base,title,why)=>move(id,title,'按顺时针方向拨动钟面，每个大格含 5 个小格。拨到滑条末端核对。',1,0,limit,1,k=>[
    bigSteps(k,base),timeText(base+5*k),k+' 个大格','5 × '+k,k*5+' 分钟',
    '分针从 12 走了 '+k+' 个大格，经过 '+5*k+' 分钟。'+(k===12?'满一小时，分针回到 12。':'')
  ],why,'格','分针走过');
  countMinutes('math.time-units-minute-second-event-size',12,60,'一小时能数到多少个小格？','12 个大格，每大格 5 分钟，1 小时等于 60 分钟。');
  countMinutes('math.clock-count-five-minutes-from-twelve',3,120,'分针从十二到三','走 3 大格，3×5＝15 分钟。');
  countMinutes('math.pep3a-clock-parts',4,120,'分针转过四个大格','分针走了 4 个大格，4×5＝20 分钟，正好是三分之一小时。');
  move('math.translate-an-analog-clock-reading-to-a-two-digit-minute-display','四时刚过，分钟怎样补零？','在钟面上拨动分针，看看它走到 1 时经过了几个小格。',1,0,5,1,k=>[
    watchFace(240+k,{speed:6,turn:6*k}),timeText(240+k),'时针从 4 起',k+' 个小格','分钟写 '+pad(k),
    '从 4 时整经过 '+k+' 分钟。分钟不足两位，十位补 0，写成 '+timeText(240+k)+'。'
  ],'一个大格有 5 分钟，4 时 5 分写成 4:05。','分','经过');
  const minutesPass=(id,title,prompt,from,span,why,explain=t=>'从 '+timeText(from)+' 到 '+timeText(from+t)+' 经过 '+t+' 分钟。',step=1,start=0)=>move(id,title,prompt+' 可沿钟面拨动。',start,0,span,step,t=>{
    const v=from+t;
    return [watchFace(v,{speed:6,turn:t*6}),timeText(v),'从 '+timeText(from),v>=1440?'进入次日':Math.floor(v/60)>Math.floor(from/60)?'已过整点':'还在同一小时',t+' 分钟',explain(t)];
  },why,'分','经过');
  minutesPass('math.check-whether-a-task-fits-between-two-listed-clock-times','课间放得下八分钟整理吗？','9:10 开始整理，9:20 开始上课。',550,10,'10−8＝2。可以做完，还余两分钟。',t=>t<8?'整理还差 '+(8-t)+' 分钟，距离上课还有 '+(10-t)+' 分钟。':'已在 9:18 整理完成。到下一节课共留有 2 分钟。');
  minutesPass('math.bnu-two-lower-match-delta','投球赛用时','9:12 开始，9:20 结束。',552,8,'两时刻在同一小时内，20−12＝8 分钟。');
  minutesPass('math.elapsed-time-clock','经过整点，分钟数怎样接着数？','从 9:42 开始，10:15 停下。',582,33,'先走 18 分钟到 10:00，再走 15 分钟。合计 33 分钟。',t=>t<18?'从 9:42 起已经过 '+t+' 分钟，离 10:00 还有 '+(18-t)+' 分钟。':'先到 10:00 用了 18 分钟，再走 '+(t-18)+' 分钟，合计 '+t+' 分钟。');
  minutesPass('math.elapsed-across-midnight-use-next-date','周一深夜到周二零时','从周一 23:50 走到次日 00:00，看看日期什么时候切换。',1430,10,'从 23:50 到次日零时还剩 60−50＝10 分钟。',t=>t===10?'钟面回到 12 时，日期已是周二，刚过了 10 分钟。':'现在还是周一，距次日零时还剩 '+(10-t)+' 分钟。');
  minutesPass('math.bnu-three-lower-reschedule','延长参观要推迟多久？','原计划 11:00 离开，参观延长至 11:20。',660,20,'起点和终点都在 11 时这一小时内，最少推迟 20 分钟。',t=>'已经比原计划晚 '+t+' 分钟，到参观结束还差 '+(20-t)+' 分钟。');
  minutesPass('math.shichen-date-change','子时横跨两天','星期一 23:30 已进入子时，继续拨到次日 1 时。',1410,90,'子时从星期一 23 时到星期二 1 时。',t=>t<30?'仍是星期一，子时从 23 时就已开始。':'已经过午夜，来到星期二 '+timeText(1410+t)+'，距 1 时还有 '+(90-t)+' 分钟。',5);
  minutesPass('math.travel-deadline-check','玩具车沿时间走多远？','小车每分钟走 24 米。从 9:05 拨到 9:15。',545,10,'24×10＝240 米。',t=>'已经过 '+t+' 分钟，每分钟 24 米，共走了 24×'+t+'＝'+24*t+' 米。');
  minutesPass('math.reconcile-segment-running-times-and-station-dwells-in-a-timetable','到站后停留的时间算在运行里吗？','甲站 08:05 发车，乙站 08:55 到，09:03 再发车。',485,58,'运行 55−5＝50 分钟。另有 8 分钟停站，不能合入。',t=>t<50?'列车尚在运行，已行驶 '+t+' 分钟。':t===50?'恰好进站，甲乙之间运行 50 分钟。':'停站 '+(t-50)+' 分钟，甲乙站之间的运行时间仍为 50 分钟。');
  const stripe=(x,y,width,v,max,colour=teal,step=0)=>{
    const u=x+width*v/max;
    return bgTrack(x,y,width,14,ice)+(v?b(x,y-7,width*v/max,14,colour,3):'')+
      (step?r(Math.floor(max/step)-1,j=>l(x+width*step*(j+1)/max,y-7,x+width*step*(j+1)/max,y+7,paper,1)):'')+
      l(u,y-10,u,y+10,ink,1.7);
  };
  inspect('math.compare-two-elapsed-durations-from-a-common-clock-window','读书更久，还是结束更晚？','两行共用同一条分钟尺。切到“对齐起点”，只比较条长。',['实际时刻','对齐起点'],k=>[
    r(2,j=>{
      const y=53+55*j,from=j?13:5,len=j?5:10,left=k?30:30+(from-5)*13.5,w=len*13.5;
      return txt(118,y-14,timeText(120+from)+' 至 '+timeText(120+from+len),170,ink,13)+
        l(30,y,206,y,smoke,2)+b(left,y-9,w,18,tints[j],3,shades[j],1)+txt(left+w/2,y+4,'甲乙'[j]+' '+len+' 分',w-5,ink,12);
    })+ticks(30,128,175.5,13),
    k?'从零开始量':'下午两点后','甲读 10 分','乙读 5 分',k?'甲多 5 分':'乙结束更晚',
    k?'两条左端对齐，甲的条长多出 5 分钟。':'乙从 2:13 才开始，虽然结束得晚，读书时间仍较短。'
  ],'甲读了 15−5＝10 分钟，乙读了 18−13＝5 分钟。甲更久。');
  move('math.calibrate-a-counted-time-estimate-with-a-clock','数二十下，秒表走了多久？','原来数 20 下只用 16 秒。改变同样 20 下的用时，比较估计和实测。',16,12,24,1,v=>[
    watchFace(v,{seconds:true,turn:v*6,speed:6}),'数完 20 下','实测 '+v+' 秒','每下 '+fmt(v/20)+' 秒',v<20?'数得偏快':v>20?'数得偏慢':'恰好 20 秒',
    '每数一下实际用时 '+fmt(v/20)+' 秒。'+(v<20?'比 1 秒短，需要数慢一些。':v>20?'比 1 秒长，数得偏慢。':'刚好每下平均 1 秒。')
  ],'20 下只用了 16 秒，说明数得偏快。应放慢后再和实际秒数比较。','秒','实测用时');
  const clockTwins=(id,title,prompt,a,why,msg,showAngle=false)=>inspect(id,title,prompt,[a===260?'凌晨':'上午',a===260?'下午':'晚上'],k=>{
    const m=a+k*720;
    return [watchFace(m,{markAngle:showAngle}),timeText(m),'短针'+(a%60?'过':'指')+Math.floor(a/60),'分针指 '+(a%60/5||12),showAngle?'较小角 90°':k?'加上 12 小时':a===260?'当天凌晨':'当天上午',msg(k)];
  },why);
  clockTwins('math.pep2b-day-part','七时是早上还是晚上？','小河刚起床准备去上学。比较两个指针完全相同的钟面。',420,'结合起床上学的情境，读作早上 7 时。',k=>k?'晚上 7 时是 19:00，指针位置一样，但不符合题中的早起上学。':'7:00 对应早上 7 时，与刚起床去上学相符。');
  clockTwins('math.clock-convert-twelve-to-twentyfour-context','下午四时二十分怎样写？','同一钟面有上午、下午两种解释。换成 24 时记时法，分钟数变吗？',260,'下午 4 时加 12 小时是 16 时，仍是 20 分，写作 16:20。',k=>k?'小时数由 4 加到 16，分钟保持 20。':'04:20 对应凌晨 4 时 20 分。题目写的是下午，需要再往后数 12 小时。');
  clockTwins('math.twin-clock-angle-type','九时与二十一时的夹角','换一段时间，观察夹在蓝色时针与绿色分针之间的扇形。',540,'两个时刻相差 12 小时，较小角都是 3×30°＝90°，都是直角。',k=>(k?'21:00':'09:00')+'，较小角占 3 个大格，每格 30 度，合计 90 度。',true);
  const raceRecord=(id,title,amount,why)=>inspect(id,title,'保持 50 米和记录数字不变，试填不同时间单位，观察总秒数的变化。',['秒','分','时'],k=>{
    const n=amount*[1,60,3600][k];
    return [b(24,31,188,44,fog,6)+l(33,68,205,68,teal,3)+l(35,38,35,71,ink)+l(202,38,202,71,ink)+person(187,66,jade,.71)+
      r(6,j=>l(35+j*33.4,67,35+j*33.4,72,ink,1))+tile(27,85,61,37,'50 米',sky)+tile(91,85,60,37,amount,mint)+tile(154,85,58,37,'秒分时'[k],sun),
      '试填记录',amount+' '+['秒','分钟','小时'][k],n+' 秒',k?'重新看单位':'短跑常用秒',
      '如果填“'+'秒分时'[k]+'”，总用时就是 '+n+' 秒。'+(k?'数字相同，单位一换，表示的时长完全不同。':'完整的时间记录需要同时写出数字和单位。')];
  },why);
  raceRecord('math.pep2b-duration-unit','五十米短跑约用十什么？',10,'50 米短跑成绩约 10，按情境用秒作单位。');
  raceRecord('math.pep2b-progress-check','补全小航的短跑记录',11,'“11”后缺少时间单位，单凭数字不能确定用时。应查原记录确认。');
  move('math.pep2b-time-book','水钟的四张观察卡','从 9:08 起，每过十分钟留一张卡。拨动分针看先后。',2,1,4,1,k=>[
    watchFace(548+(k-1)*10,{speed:60,turn:(k-1)*60}),timeText(548+(k-1)*10),'第 '+k+' 次记录','经过 '+(k-1)*10+' 分',k===1?'最早':'在首卡之后',
    '第 '+k+' 张比第一张晚 '+(k-1)*10+' 分钟。四张的小时数相同，比较分钟数即可。'
  ],'8 小于 18、28、38，所以第一张 9:08 最早。','次','记录');
  move('math.sum-disjoint-opening-intervals-without-counting-the-closure','服务台午间关闭，怎样累计？','上轨是 08:40 至 14:20，蓝条和绿条分别表示两段开放时间。下轨只累计开放的分钟。',80,0,340,10,t=>{
    const a=Math.min(t,80),z=Math.max(t-260,0),u=30+178*t/340;
    return [txt(119,37,'08:40 至 14:20',174)+splitBar(30,56,178,18,[80,180,80],[sky,ice,mint],['开','关闭','开'])+
      sliderPoint([u,54],178/340)+txt(119,103,'累计开放时长',172)+stripe(30,120,178,a+z,160,jade,80),
      timeText(520+t),'早段 '+a+' 分','午后 '+z+' 分','累计 '+(a+z)+' 分',
      (t>=80&&t<260?'服务台正在关闭，累计时长不增加。':'')+'上午开放 '+a+' 分钟，下午开放 '+z+' 分钟，合计 '+(a+z)+' 分钟。'];
  },'两段分别 80 分钟，午间关闭的 180 分钟不能加进去。合计 160 分钟。','分','自 08:40 起');
  move('math.pep3a-fixed-trip','同样一千米，走完相差多久？','两人从同一时刻出发，用条长记录经过的时间。到达后对应的计时条停止。',10,0,14,1,t=>[
    r(2,j=>txt(40,52+51*j,'甲乙'[j],27)+stripe(59,48+51*j,146,Math.min(t,j?11:14),14,shades[j],1))+
      dashedLine(59+146*11/14,31,59+146*11/14,118),
    '已过 '+t+' 分','甲计 '+t+' 分','乙计 '+Math.min(11,t)+' 分',t>=11?'乙已到达':'都还在走',
    t<11?'计时条表示用时，不代表各自已走的距离。':'乙用时固定为 11 分钟。甲还差 '+(14-t)+' 分钟走完。'
  ],'甲用 14 分钟，乙用 11 分钟，同样走 1 千米，乙少用 3 分钟。','分','计时');
  move('math.pep3b-turn-cycle','每次转三大格的时针','沿顺时针拨短针，每次跳过三个大格。观察四幅钟面。',3,1,4,1,k=>[
    watchFace(180*(k-1),{speed:90,focus:'短'}),'第 '+k+' 幅','从 12 出发','已转 '+(k-1)*3+' 格','指向 '+((k-1)*3||12),
    '从 12 起按 3 个大格为一步，已走 '+(k-1)+' 步，时针指向 '+((k-1)*3||12)+'。'
  ],'依次为 12、3、6、9。由 6 起按顺时针经过 7、8，到 9。','幅','钟面');
  const lettersRate=(id,title,body,each,n,why,limit=false)=>move(id,title,body,1,0,n,1,k=>[
    r(n,j=>{const w=184/n,top=43;return tile(27+w*j,top,w-2,56,each,j<k?mint:ice,j<k?ink:muted)+txt(27+w*(j+.5),120,(j+1)+'分',w-2,muted,11)})+
    txt(119,32,limit?'每分钟取上限':'均分成等量的六份',195,ink,13),
    k+' 分钟','每份 '+each+' 字',(limit?'最多 ':'均分 ')+k*each+' 字',n+' 份 '+n*each+' 字',
    '每格 '+each+' 字，'+k+' 格是 '+k*each+' 字。'+(limit?'这是用每分钟上限得到的最大数。':'用同样长的条表示平均数，实际每分钟讲的字数未必相等。')
  ],why,'分钟','累计');
  lettersRate('math.bnu-three-lower-speech-rate','六分钟讲完五百四十字','把 540 字平均分到 6 格中，每格代表一分钟。',90,6,'540÷6＝90，平均每分钟 90 字。');
  lettersRate('math.character-count-time-limit','三分钟最多能输入多少字？','每分钟最多录入 23 个字，每增加一分钟就再添一份。',23,3,'3×23＝69，最多 69 字。',true);
  inspect('math.opening-hours-twin-clock','晚上八时，阅览室还开着吗？','横轴是一整天，绿色窗内从 9 时开放到 21 时。点击两人的到达时刻。',['小光早 8 时','小禾晚 8 时'],k=>{
    const h=k?20:8;
    return [bgTrack(28,79,180,20)+b(28+9*7.5,69,90,20,teal,2)+ticks(28,79,180,24,paper)+
      arrow([28+7.5*h,36],[28+7.5*h,64],ochre)+[0,9,21].map(v=>txt(28+v*7.5,114,v+'时',40)).join(''),
      timeText(60*h),k?'晚上 8 时':'早上 8 时',k?'9＜20＜21':'8＜9',k?'开放中':'未开门',
      k?'小禾到达时是 20 时，仍在 9 时到 21 时之间。':'小光到达时是早上 8 时，还要等一小时。'];
  },'晚上 8 时即 20 时，只有小禾到达时开放。');
  move('math.overnight-finish-by-midnight','灯从二十一时亮到几点？','从晚上 9 时起拨时针，走满 8 小时。',2,0,8,1,t=>[
    watchFace(60*(21+t),{speed:30}),timeText(60*(21+t)),t>=3?'次日':'当天','已亮 '+t+' 小时',t===8?'熄灯':'还亮 '+(8-t)+' 小时',
    t<3?'还差 '+(3-t)+' 小时到午夜。':'前 3 小时到午夜，再亮 '+(t-3)+' 小时，此刻是次日 '+(t-3)+' 时。'
  ],'21 时到午夜共 3 小时，剩下 5 小时，次日 5 时熄灯。','小时','亮灯');
  inspect('math.fixed-break-schedule-repair','哪段空闲够连续读三十分钟？','每个格子是 5 分钟，竖虚线表示需要连续的 30 分钟。',['14:10 开始','15:00 开始'],k=>[
    r(2,j=>txt(118,35+58*j,j?'15:00 至 15:35':'14:10 至 14:30',154,k===j?ink:muted,13)+stripe(33,54+58*j,168,j?35:20,35,j===k?teal:smoke,5))+
      dashedLine(177,40,177,127,ochre,2),
    '需要 30 分',k?'第二段':'第一段',k?'空闲 35 分':'空闲 20 分',k?'还余 5 分':'差 10 分',
    k?'35 分钟能连续读满 30 分钟，并有 5 分钟剩余。':'20 分钟不足 30 分钟。中途有间断，不能把两段拼起来当连续时间。'
  ],'第一段 20 分钟，第二段 35 分钟。只有第二段满足要求。');
  move('math.jj4a-remainder-clock','一百二十五小时里有几个整天？','每走满 24 小时，钟表读数就回到 08:00。拖到末尾，观察不满一天的余数。',24,0,125,1,v=>{
    const q=Math.floor(v/24),u=v%24;
    return [r(6,j=>stripe(31,28+20*j,171,Math.min(24,Math.max(0,v-j*24)),24,j<q?blue:teal,4)),
      timeText((8+v)*60),q+' 个整天','另 '+u+' 小时','起点 08:00',
      v+' 小时拆成 '+q+' 个整天和 '+u+' 小时。只要在 8 时的基础上往后数余下的小时数。'];
  },'125÷24＝5 余 5。从 08:00 再过 5 小时就是 13:00。','小时','经过');
  inspect('math.bnu-four-upper-span-timing','核对导航要从哪里开始计时？','模拟同一条记录。上轨保留全部时间，下轨只看选择的区间。',['从教室','从校门'],k=>[
    txt(33,42,'教室',39,ink,13)+txt(79,42,'校门',39,ink,13)+txt(200,42,'书店',48,ink,13)+
      splitBar(31,55,175,15,[5,20],[warm,sky])+b(31+35*k,87,175-35*k,13,teal,3)+
      r(3,i=>{const x=[31,66,206][i];return l(x,50,x,105,ink,1)+txt([33,79,199][i],126,['08:02','08:07','08:27'][i],40,ink,12)}),
    '导航预计 18 分',k?'校门至书店':'教室至书店',k?'实际 20 分':'实际 25 分',k?'多 2 分钟':'起点不符',
    k?'与导航的起终点一致，从 8:07 到 8:27 实际用了 20 分钟。':'这 25 分钟包含了校内步行，不能直接与导航的 18 分钟比较。'
  ],'去掉教室到校门的 5 分钟，用校门到书店的 20 分钟核对。');
  inspect('math.bnu-four-upper-closest-time','离预计二十六分钟有多远？','蓝色虚线是预计用时。点选实际用时，比较它与虚线的间隔。',['甲 23 分','乙 30 分','丙 27 分'],k=>{
    const a=[23,30,27],diff=a[k]-26,{g,X,Y}=bars(a,['甲','乙','丙'],{max:32,selected:i=>i===k,on:0,values:false});
    return [g+dashedLine(43,Y(26),218,Y(26),blue,2)+l(X(k),Y(26),X(k),Y(a[k]),orange,4),
      '预计 26 分',a[k]+' 分钟',diff>0?'多用 '+diff+' 分':'少用 '+(-diff)+' 分','相差 '+Math.abs(diff)+' 分',
      '甲乙丙'[k]+'实际用了 '+a[k]+' 分钟。比较相差多少，只看间隔大小，不分早到或晚到。'];
  },'实际用时与 26 分钟的差距依次是 3、4、1 分钟，丙最接近。');
  inspect('math.shadow-comparable-log','影长比较，要固定哪个时刻？','同地同方向同一土圭，第一周周一 12 时长 35 厘米。试选第二周周一的一笔。',['9 时','12 时','15 时'],k=>{
    const h=[9,12,15][k],n=[56,34,48][k];
    return [r(2,j=>{const y=65+j*58;return txt(119,y-22,'第'+(j+1)+'周 '+(j?h:12)+'时',163)+
      l(34,y,207,y,smoke,2)+l(37,y,37,y-18,ink,4)+l(37,y,37+2.8*(j?n:35),y,j&&k!==1?muted:blue,7)}),
      '影长示意','原长 35 厘米','本次 '+n+' 厘米',k===1?'时刻相同':'时刻不同',
      k===1?'两次都在 12 时测量，减少一天内时刻变化的干扰。第二周的影长 34 厘米。':'时刻从 12 时改为 '+h+' 时，日内变化也可能使影长改变。'];
  },'选第二周周一 12 时的 34 厘米，保持测量时刻一致。');
  move('math.bnu-five-lower-clock-span','七次记录之间有几个间隔？','时间线上每个点是一次记录。点与点之间才计时，每段六分之一小时。',2,1,7,1,v=>[
    txt(118,38,'每段 10 分钟',176)+r(6,i=>l(31+i*29,79,60+i*29,79,i<v-1?teal:smoke,6))+
    r(7,i=>tap(0,i+1,d(31+i*29,79,7,i<v?gold:paper,ink,1.3)+txt(31+i*29,118,i+1,25))),
    '第 '+v+' 次',v-1+' 个间隔',(v-1)*10+' 分钟',fraction(v-1,6)+' 小时',
    '第 1 次记录用作起点。到第 '+v+' 次，中间有 '+(v-1)+' 段，每段六分之一小时。'
  ],'7 次记录之间有 6 个间隔，6×1/6＝1 小时。','次','记录');
  move('math.decimal-hour-average-recheck','九十分钟怎样换成每小时？','将 18 千米按平均速度平摊到 3 个半小时段，找出两段合起来的距离。',1,0,3,1,k=>[
    r(3,j=>tile(26+j*62,30,61,29,'30 分',j<k?sky:ice)+tile(26+j*62,61,61,30,'6 千米',j<k?mint:ice))+
      road(31,124,171)+bus(31+k*57,117,blue,1,.7),
    '平均分配',k*30+' 分钟',k/2+' 小时',k*6+' 千米',
    '按平均速度演示，每半小时行进 18÷3＝6 千米。'+(k===2?'两个半小时段合为 1 小时，行进 12 千米。':'已选 '+k+' 段，合计 '+k*6+' 千米。')
  ],'1 小时 30 分钟是 1.5 小时。18÷1.5＝12 千米每小时。','段','半小时段');
  move('math.pep6a-roller-time','压路机前轮滚过几圈？','每分钟滚 5 圈，每圈前进 4 米。金点随轮转动，下面每一大格代表 1 分钟。',1,0,3,.1,t=>{
    const n=fmt(5*t);
    return [spokeWheel([118,62],38,360*n-90,20,blue)+stripe(32,123,172,t,3,teal,1),
      t+' 分钟','转 '+n+' 圈','每圈 4 米','走 '+n*4+' 米',
      '已转 '+n+' 圈，每圈前进 4 米，累计前进 '+n*4+' 米。'];
  },'5×3＝15 圈，15×4＝60 米。','分钟','经过');
  const skyBand=(x,y,w,first,last,lo,hi)=>{
    const u=(first-lo)*w/(hi-lo),v=(last-lo)*w/(hi-lo);
    return b(x,y,w,22,night,4)+b(x+u,y,v-u,22,warm,1)+d(x+(u+v)/2,y+11,6,gold,ochre,1);
  };
  inspect('math.pair-daily-times','日出推迟，日落也推迟，白天变多长？','看两天的日出、日落。下方把起止时刻各自的偏移放大，单位为分钟。',['周一','只改日出','再改日落'],k=>{
    const first=390+(k?5:0),last=1050+(k===2?2:0),len=last-first;
    return [skyBand(24,24,189,first,last,360,1080)+r(2,j=>{
      const y=77+j*42,change=j?last-1050:first-390;
      return txt(49,y+4,j?'日落':'日出',41,ink,13)+stripe(78,y,123,change,5,j?teal:blue,1);
    }),
      ['周一','假想中间步','周二'][k],'出 '+timeText(first),'落 '+timeText(last),spanText(len),
      '日落减去日出是 '+len+' 分钟。'+['作为比较起点。','只推迟日出，白天先缩短 5 分钟。','再推迟日落 2 分钟，净缩短 3 分钟。'][k]];
  },'日出晚 5 分钟，日落只晚 2 分钟，周二白天比周一短 3 分钟。');
  move('math.sleep-whole-clock','从早晨七时倒推入睡时刻','模拟卡片中一天分 12 等份，取 5 份即 10 小时。从起床时刻逆时针拨回。',2,0,10,1,v=>[
    watchFace((31-v)*60,{speed:-30}),timeText((31-v)*60),v>7?'前一晚':'起床当天','倒推 '+v+' 小时','还要退 '+(10-v)+' 小时',
    v<=7?'从 07:00 退回 '+v+' 小时，尚需退 '+(10-v)+' 小时。':'先退 7 小时到午夜，再退 '+(v-7)+' 小时到前一晚 '+timeText((31-v)*60)+'。'
  ],'一天的 5/12 为 10 小时。从 07:00 往前倒推，入睡时刻是前一天 21:00。','小时','倒推');
  inspect('math.daylight-compare-duration-using-rise-set-changes-together','白昼从两端各增加多少？','中间原有的白昼压缩表示，只将两端的变化按每格 1 分钟放大。',['昨天','早晨早 4 分','傍晚晚 6 分'],k=>{
    const a=k?4:0,z=k===2?6:0;
    return [txt(59,43,'日出',76)+txt(178,43,'日落',76)+b(79,60,63,37,warm,1)+txt(110,83,'原白昼',59,ink,13)+
      r(10,j=>sq(j<4?27+13*j:142+13*(j-4),72,13,(j<4?k:k===2)?gold:night,paper,1))+
      (a?arrow([79,114],[27,114],teal):'')+(z?arrow([142,114],[220,114],teal):''),
      '增加量','日出前 '+a+' 分','日落后 '+z+' 分','合计 '+(a+z)+' 分',
      '日出越早，白天从清晨一端延长。日落越晚，白天从傍晚一端延长。两端多出的 '+a+' 分钟和 '+z+' 分钟相加。'];
  },'4＋6＝10，今天白昼比昨天长 10 分钟。');
  move('math.solar-noon-midpoint-as-symmetric-daylight-model','把白昼从正中间分开','日出 06:30，日落 18:50。左右拖动分界点，直到两段时间相等。',330,0,740,10,t=>{
    const x=29+179*t/740;
    return [skyBand(21,56,195,390,1130,357,1163)+labelPair('06:30','18:50',35)+
      sliderPoint([x,67],179/740)+txt(118,113,'两侧相差 '+Math.abs(740-2*t)+' 分钟',186,ink,14),
      timeText(390+t),'左 '+t+' 分','右 '+(740-t)+' 分',t===370?'正好对称':t<370?'再往右':'再往左',
      '从日出起 '+spanText(t)+'，到日落还有 '+spanText(740-t)+'。'+(t===370?'两段相等，按题中对称假设得到 12:40。':'调到两段等长。')];
  },'白昼 740 分钟，半段 370 分钟，即 6 小时 10 分钟。06:30 往后数到 12:40。','分钟','日出后');
  move('math.night-duration-use-adjacent-dates-across-midnight','从周一日落走到周二日出','蓝条、绿条以午夜为界。横轴跨过两个日期，每格 10 分钟。',330,0,700,10,t=>{
    const x=28+180*t/700;
    return [b(23,21,191,113,night,9)+r(8,j=>star([43+22*j,34+6*(j%3)],3,paper))+
      tile(36,51,67,24,'周一',sky)+tile(128,51,68,24,'周二',mint)+
      splitBar(28,93,180,19,[330,370],[sky,mint])+l(28+180*330/700,83,28+180*330/700,121,gold,2)+sliderPoint([x,102],180/700),
      timeText(1110+t),'午夜前 '+Math.min(330,t)+' 分','午夜后 '+Math.max(0,t-330)+' 分',spanText(t),
      t<330?'从周一 18:30 起走过 '+t+' 分钟，还未到午夜。':'到午夜用了 330 分钟，再过 '+(t-330)+' 分钟，累计 '+spanText(t)+'。'];
  },'18:30 到次日零时共 5 小时 30 分，再加 6 小时 10 分，夜长 11 小时 40 分。','分','日落后');
  move('math.compute-an-average-daily-shift-in-a-clock-time-without-inferring-every-day','日出记录的日均变化量','只知道首末两条日出记录。把总变化平均分到 195 个日期间隔。横轴显示平均分摊的天数。',65,0,195,5,n=>{
    const delta=10260*n/195;
    return [txt(119,35,'平均分摊示意',173,ink,13)+wire([[31,107],[205,107],[205,50]],smoke,1.5,'3 3')+
      l(31,107,205,50,blue,2)+sliderPoint([31+174*n/195,107-57*n/195],174/195)+labelPair('04:45','07:36',132),
      '日出推迟','总计 171 分','等分 '+n+' 天',number(delta,1)+' 秒',
      '两端相差 10260 秒，平均分给 195 天，其中 '+n+' 天分到 '+number(delta,1)+' 秒。直线只演示等分，真实的逐日变化未知。'];
  },'7:36 比 4:45 晚 171 分钟。10260÷195 约为 52.6 秒，日均约推迟 53 秒。','天','平均分摊');
  const zoneBack=(id,title,from,delta,why)=>move(id,title,'乙地慢，要从甲地时刻往前退。沿逆时针拨时针，留意午夜。',1,0,delta,1,v=>{
    const m=60*(24+from-v),day=v>from;
    return [watchFace(m,{speed:-30}),'甲 '+timeText(from*60),'回退 '+v+' 小时','乙 '+timeText(m),day?'前一天周二':from===2?'仍在周三':'仍在当天',
      '从 '+timeText(from*60)+' 倒退 '+v+' 小时，得到 '+(day?'周二':'当天')+' '+timeText(m)+'。'+(v===delta?'已经退足两个地方的时差。':'')];
  },why,'小时','回退');
  zoneBack('math.bnu-seven-upper-clocks','甲地下午三时，乙地慢六小时',15,6,'下午 3 时写作 15:00，退回 6 小时，乙地当天 09:00。');
  zoneBack('math.bnu-seven-upper-timezone','周三凌晨退回七小时',2,7,'周三 02:00 退 2 小时到午夜，再退 5 小时，乙地是周二 19:00。');
  const daysOfWeek='一二三四五六日',weekday=i=>'星期'+daysOfWeek[(i%7+7)%7];
  const monthDays=(year,month)=>[31,year%4===0&&(year%100!==0||year%400===0)?29:28,31,30,31,30,31,31,30,31,30,31][month-1];
  const monthGrid=(count,skip,colour,click=null,format=n=>n,days=true)=>{
    const n=Math.ceil((count+skip)/7),w=28,h=Math.min(23,(days?102:121)/n),top=(days?88:79)-n*h*.5;
    return (days?r(7,j=>tile(21+j*w,top-19,w,19,daysOfWeek[j],night,paper,12)):'')+
      r(n*7,j=>{
        const num=j+1-skip,col=j%7,on=num>0&&num<=count;
        const g=tile(21+col*w,top+Math.floor(j/7)*h,w,h,on?format(num):'',on?colour(num,col)||ice:fog,ink,Math.min(13,h*.67));
        return click?click(num,col,g,on):g;
      });
  };
  const yearGrid=(year,colour,click,withCount=true)=>r(12,j=>{
    const x=22+j%3*65,y=21+Math.floor(j/3)*29,num=j+1;
    const g=tile(x,y,65,29,num+'月'+(withCount?' '+monthDays(year,num)+'日':''),colour(num)||ice,ink,12);
    return click?click(num,g):g;
  });
  move('math.infer-extra-weekdays-from-full-weeks-and-leftover-days','三十天中哪两列多一天？','1 日是周三。点任一列的日期，数一数这个星期在月历上出现几次。',1,1,7,1,v=>{
    const data=rangeN(30,1).filter(u=>(u+1)%7===v-1);
    return [monthGrid(30,2,(n,j)=>j===v-1?n>28?gold:mint:null,(_,j,g)=>tap(0,j+1,g)),
      weekday(v-1),'首次 '+data[0]+' 日','末次 '+data.at(-1)+' 日',data.length+' 次',
      weekday(v-1)+'在这个月出现 '+data.length+' 次，日期是 '+data.join('、')+' 日。'];
  },'30 天是 4 周再多 2 天，29、30 日与 1、2 日同星期，周三和周四各出现 5 次。','','星期次序');
  const weeks=(id,title,first,col,hops,why)=>move(id,title,'只画题中需要的日期。每往下一行，仍在同一列，日期增加 7。',0,0,hops,1,k=>{
    const end=first+7*k,skip=(col-first+8)%7;
    return [monthGrid(first+7*hops,skip,(n,j)=>n===end?gold:j===col?mint:null),
      weekday(col),first+' 日出发','经过 '+7*k+' 天','落在 '+end+' 日',
      first+' 日加 '+7*k+' 天，得到 '+end+' 日。整周移动不改变星期。'];
  },why,'周','向后');
  weeks('math.calendar-step-same-weekday','三日之后两个星期',3,0,2,'3＋7＋7＝17 日。');
  weeks('math.navigate-monthly-calendar-rows-using-seven-day-weekday-offsets','星期三往下一行',7,2,1,'同列相邻两行差 7 天，7＋7＝14 日。');
  const daysStrip=(id,title,prompt,dates,why,note,inclusive=false,start=0)=>move(id,title,prompt,start,0,dates.length-1,1,k=>{
    const cols=dates.length<5?dates.length:4,rows=Math.ceil(dates.length/cols),w=194/cols,h=44;
    return [r(dates.length,j=>{
      const x=22+(j%cols)*w,y=78-h*rows/2+Math.floor(j/cols)*h;
      return tap(0,j,tile(x,y,w,h,dates[j],j===k?gold:j<k?mint:ice));
    }),dates[k],'经过 '+k+' 天','含首日 '+(k+1)+' 天',inclusive?'首尾都记':'数间隔',note(k,dates[k])];
  },why,'天','距首日');
  daysStrip('math.calendar-month-end-and-leap-year-rule','四月三十日翻一页','四月有 30 天。点下一页，看看月号和日号怎样改变。',['4月30日','5月1日'],'四月到 30 日就结束，下一天是五月一日。',k=>k?'月份增加 1，日期从 1 开始。':'现在是四月最后一天，再过一天要翻到五月。');
  daysStrip('math.repeated-days-counts-interrupted-schedule','六月七日至九日有几条记录？','第一天已经留下一条记录。每经过一天再添一条。',['6月7日','6月8日','6月9日'],'9−7＋1＝3 天，首尾都要记。',k=>'从 7 日起经过 '+k+' 天，已经记了 '+(k+1)+' 天。',true);
  daysStrip('math.bnu-three-upper-leap-log','二〇二四年二月底的天气日记','闰年二月有 29 天。逐日点亮从 2 月 28 日到 3 月 1 日的日记页。',['2月28日','2月29日','3月1日'],'2024 年有 2 月 29 日。首尾都记，共 3 篇。',k=>'日历翻了 '+k+' 页，连首日一共写了 '+(k+1)+' 篇。',true);
  daysStrip('math.bnu-three-upper-weekday-window','从周一填到周日','2025 年 1 月 6 日为星期一。顺次填入每天的记录。',rangeN(7,6).map(n=>'1月'+n+'日'),'星期一到星期日经过 6 天，1 月 12 日填最后一格。',(k,s)=>s+'是'+weekday(k)+'。七天含首日在内，最后一天只需往后推六日。',true);
  daysStrip('math.bnu-three-upper-cross-month-week','跨过一月底，间隔七天','从 2026 年 1 月 30 日开始，经过 7 个整天再记。',['1月30日','1月31日',...rangeN(6,1).map(n=>'2月'+n+'日')],'先到 1 月 31 日用 1 天，剩下 6 天到 2 月 6 日。',(k,s)=>s+'距离 1 月 30 日经过 '+k+' 天，还差 '+(7-k)+' 天到第二次记录。');
  inspect('math.distinguish-a-fixed-day-of-month-from-a-fixed-number-of-days-between-events','每月一日与每三十天总是同一天吗？','以平年为例，从不同月份的 1 日出发。对照两种换海报的日期。',['从一月起','从二月起','从四月起'],k=>{
    const month=[1,2,4][k],n=monthDays(2027,month),a=['1月31日','3月3日','5月1日'][k];
    return [ledger([['第一次',month+'月1日'],['过 30 天',a],['下月初',(month+1)+'月1日']],(_,j)=>j===1?sky:j===2?mint:null),
      month+' 月有 '+n+' 天','日期差 '+Math.abs(n-30)+' 天',k===2?'恰好重合':'不重合',k===2?'只是个例':'一个反例',
      '从 '+month+' 月 1 日出发，到下月 1 日要过 '+n+' 天。过 30 天是 '+a+'。'];
  },'例如 1 月 1 日往后 30 天是 1 月 31 日，而下月 1 日是 2 月 1 日。两种安排不总相同。');
  move('math.bnu-three-upper-month-proof','二月总是二十八天吗？','对照同一个月在不同年份的月末。绿色标出每年二月的最后一天。',2023,2023,2026,1,y=>{
    const n=monthDays(y,2),skip=[2,3,5,6][y-2023];
    return [monthGrid(n,skip,j=>j===n?mint:null),y+' 年','二月 '+n+' 天',n===29?'有 29 日':'无 29 日',n===29?'找到反例':'再换一年',
      y+' 年的二月一共有 '+n+' 天。'+(n===29?'一个 29 天的二月就能说明二月并非总是 28 天。':'仅看这一年，不能证明每年二月都只有 28 天。')];
  },'要比较不同年份的二月。2024 年二月有 29 天。','年','年份');
  move('math.bnu-three-upper-month-count','十二张月末照片中，几张拍在三十一日？','2027 年每月末拍一次。含 31 日的月份用绿色突出，逐月累计。',3,1,12,1,m=>{
    const n=rangeN(m,1).filter(i=>monthDays(2027,i)===31).length;
    return [yearGrid(2027,j=>j>m?ice:monthDays(2027,j)===31?mint:sky,(j,g)=>tap(0,j,g)),
      '已拍 '+m+' 次',m+'月'+monthDays(2027,m)+'日','31 日共 '+n+' 次','其他 '+(m-n)+' 次',
      '前 '+m+' 个月中，有 '+n+' 个月的最后一天是 31 日。只数这些绿色格。'];
  },'1、3、5、7、8、10、12 月末共 7 次拍在 31 日。','月','累计至');
  move('math.bnu-three-upper-annual-shift','闰年二月一日走到三月一日','2028 年 2 月 1 日是周二。月历最后一个日期格写“三”，即三月一日。',28,0,29,1,t=>{
    const s=t<29?'2月'+(t+1)+'日':'3月1日';
    const g=monthGrid(30,1,n=>n===t+1?gold:n<30&&(n-1)%7===0?mint:n===30?sky:ice,null,n=>n===30?'三':n);
    return [g,s,weekday(t+1),Math.floor(t/7)+' 周','另 '+t%7+' 天',
      '经过 '+t+' 天，星期向后移动 '+t%7+' 格，到'+weekday(t+1)+'。末尾的“三”标记三月一日。'];
  },'2028 年是闰年。29 天等于 4 周零 1 天，周二再向后一天是周三。','天','经过');
  move('math.calendar-words-in-a-verse','在年历中先找三月','从一年十二个月中点选月份，再考虑具体日期。',1,1,12,1,k=>[
    yearGrid(2027,j=>k===j?j===3?gold:sky:null,(j,g)=>tap(0,j,g),false),
    '月份栏','第 '+k+' 个月',k===3?'找到三月':'寻找 3 月',k===3?'枝头冒新芽':'看月份编号',
    '这是第 '+k+' 个月。诗句中的“三月”告诉我们月份，不能据此确定是三月的哪一天。'
  ],'三月是一年里的第三个月，应先找月份。','月','查找');
  move('math.sort-calendar-records-into-quarters','把月份装进四个季度袋','年历每一行都是完整的三个月。点任一月份查看它所在的季度。',1,1,4,1,k=>{
    const m=3*k;
    return [yearGrid(2027,j=>Math.ceil(j/3)===k?tints[k-1]:null,(j,g)=>tap(0,Math.ceil(j/3),g),false),
      '第 '+k+' 季度',m-2+' 月至 '+m+' 月','共 3 个月',k===3?'第三季度':'继续找一找',
      '第 '+k+' 季度对应 '+(m-2)+'、'+(m-1)+'、'+m+' 月。每个季度从固定的月份开始。'];
  },'第一季度为 1 至 3 月，第二季度为 4 至 6 月，第三季度为 7 至 9 月。','季度','查看');
  move('math.month-repeat-skips','四月至六月的换书日','只在每月 31 日换书，没这一天就跳过。逐月检查日历最后两格。',4,4,6,1,k=>[
    ledger([['月','30日','31日'],['4月','有','无'],['5月','有','换书'],['6月','有','无']],(i,j)=>j===k-3?i===2?k===5?mint:sun:sky:null,{click:true,offset:4}),
    k+' 月',monthDays(2027,k)+' 天',k===5?'有 31 日':'无 31 日',k===5?'换书':'跳过',
    '这个月最后一天是 '+monthDays(2027,k)+' 日，'+(k===5?'要在最后一天换书。':'没有 31 日，因此跳过。')
  ],'只有 5 月有 31 日，所以这三个月共换书 1 次。','月','查看');
  move('math.calendar-extra-row','五行月历排得下三十一天吗？','从星期一排起，1 日是周五。先留空格，再逐日填满月历。',25,1,31,1,v=>[
    monthGrid(31,4,n=>n===v?gold:n<v?mint:null,(n,j,g,on)=>on?tap(0,n,g):g,n=>n<=v?n:''),
    '共 35 格','前面空 4 格','已填 '+v+' 天','余 '+(31-v)+' 格',
    '前面留空 4 格，加上已排的 '+v+' 天，一共占去 '+(4+v)+' 格。五行共 35 格。'
  ],'4＋31＝35，正好等于 5×7，够用。','日','填写至');
  const nineDates=(id,title,why,sumMode)=>inspect(id,title,'同月的三行三列中，日期横向相差 1，纵向相差 7。分两步走到角上。',['中心','上下移动','再横移'],k=>{
    const upper=[16,9,8][k],lower=[16,23,24][k];
    return [grid(64,24,36,3,3,(x,y,i)=>{
      const n=8+Math.floor(i/3)*7+i%3;
      return tile(x,y,36,36,n,n===16?gold:n===upper?sky:sumMode&&n===lower?mint:ice);
    }),
      '中心 16 日',k?'上 '+upper+' 日':'在中心',sumMode&&k?'下 '+lower+' 日':k===2?'左上 8 日':'纵向差 7',sumMode&&k?'和为 '+(upper+lower):'横向差 1',
      k===0?'上下两格分别比中心小 7 和大 7。':k===1?'从中心 16 向上一行到 9。'+(sumMode?'向下一行到 23。':''):'左上是 16−7−1＝8。'+(sumMode?'右下是 16＋7＋1＝24，偏差大小相同、方向相反。':'')];
  },why);
  nineDates('math.calendar-nine-cell-sum-center-and-edge-conditions','月历对角两格的和','8＋24＝32，正好为中心数 16 的两倍。',true);
  nineDates('math.bnu-seven-upper-calendar','从十六日走到左上角','先向上减 7，再向左减 1，得到 8 日。',false);
  const printJobs=(id,title,press,other,name,binding,why)=>move(id,title,'打印与'+name+'可以同时开始。两条进度都结束，才能装订。',press,0,Math.max(press,other)+binding,1,t=>{
    const join=Math.max(press,other),max=join+binding;
    const rows=[['打印',0,press],[name,0,other],...(binding?[['装订',join,binding]]:[])];
    return [rows.map(([s,from,n],j)=>{
      const x=72+136*from/max,y=49+36*j,w=n*136/max;
      return txt(45,y+4,s,48,ink,13)+b(x,y-9,w,18,tints[j],2)+
        (t>from?b(x,y-9,Math.min(n,t-from)*136/max,18,shades[j],2):'');
    }).join('')+dashedLine(72+136*t/max,32,72+136*t/max,133,ink)+sliderPoint([72+136*t/max,29],136/max),
      '第 '+t+' 分钟','打印 '+Math.min(press,t)+' 分',name+' '+Math.min(other,t)+' 分',t<join?'还等 '+(join-t)+' 分':t===max?'已完成':'装订中',
      t<join?'两项都做完，还得等 '+(join-t)+' 分钟。完成得早的一项不会拖长总用时。':t===join?'两项同时就绪，可以装订。':'装订已经用了 '+(t-join)+' 分钟。'];
  },why,'分','经过');
  printJobs('math.bnu-four-lower-task-overlap','打印八分钟时可以写标签吗？',8,3,'写标签',2,'写标签的 3 分钟可以放入打印的 8 分钟内。另加装订 2 分钟，最快 10 分钟。');
  printJobs('math.waiting-overflow-tail','自动打印结束还要等多久？',4,6,'理封面',0,'同时开始后，打印 4 分钟完成，整理需 6 分钟。至少再等 2 分钟。');
  const sixty=(v,unit='′')=>grid(29,35,18,10,6,(x,y,j)=>sq(x,y,16,j<v?j%10<5?sky:mint:ice,j<v?teal:smoke,.7))+
    txt(118,29,'60 小格 · 已取 '+v+unit,193,ink,13);
  const degreeMinutes=(id,n,u,why)=>move(id,'把 '+n+'°'+u+'′ 统一成角分','固定整数度数，拖动角分到题给数。每一格表示 1 角分，满 60 格是 1 度。',0,0,u,1,v=>[
    sixty(v),'每度 60′',n+'° ＝ '+60*n+'′','再加 '+v+'′','合计 '+(60*n+v)+'′',
    n+' 度相当于 '+60*n+' 角分，加上 '+v+' 角分，一共 '+(60*n+v)+' 角分。'
  ],why,'角分','零散部分');
  degreeMinutes('math.angle-degrees-minutes-seconds-sixty-conversion',1,20,'把 1 度化为 60 角分，再加 20 角分，共 80 角分。');
  degreeMinutes('math.bnu-seven-upper-minutes',2,18,'把 2 度化为 120 角分，再加 18 角分，共 138 角分。');
  const sexagesimal=(id,title,question,n,parts,why,isAngle=true)=>move(id,title,question,12,0,parts,1,v=>[
    sixty(v,isAngle?'′':'份'),'整份 '+n,'另 '+v+'/60',number(v/60,4),'合 '+number(n+v/60,4)+(isAngle?'°':''),
    v+' 个六十分之一是 '+number(v/60,4)+'，再加原有的整数 '+n+'，得到 '+number(n+v/60,4)+(isAngle?' 度。':'。')
  ],why,isAngle?'角分':'份','增加');
  sexagesimal('math.read-a-sexagesimal-diagonal-approximation-by-place-value-before-comparing-it','六十进位中的一整份和二十四小份','按练习卡的记法，分号左边是整数，右边按六十分之一计。取到 24 小份。',1,24,'24÷60＝0.4。1 加 0.4 得 1.4。',false);
  sexagesimal('math.pep9b-old-minute','把二十四度四十五分换成小数','计算器要求十进制度数。把额外的角分铺到 45 格，看它占一度的多少。',24,45,'45 角分是 45/60 度，即 0.75 度。合起来为 24.75 度。');
  inspect('math.degree-borrow-across-empty-minutes','四十度怎样借到角秒？','要减去 12°14′25″。把上一单位的一份拆成下一单位的 60 份。',['原角','借 1 度','再借 1 分','相减'],k=>{
    const a=[[40,0,0],[39,60,0],[39,59,60],[27,45,35]][k],s=sum([3600*a[0],60*a[1],a[2]]);
    return [ledger([['度','角分','角秒'],a,[12,14,25]],(i,j)=>j===1?i===k?sun:mint:j===2?sky:null),
      k===3?'中间行为差':'中间行为原角',a[0]+'°'+a[1]+'′'+a[2]+'″','共 '+s+' 秒',k===3?'已完成相减':'末行为减数',
      ['角分、角秒都是零，无法直接逐位减。','先从 40 度借 1 度，化为 60 角分。','再由 60 角分借 1 角分，化为 60 角秒。总量仍为 40 度。','从改写后的原角逐位减去底行，得到 27 度 45 分 35 秒。'][k]];
  },'40 度等于 39 度 59 分 60 秒。每借一份都保留了总角度。');
  inspect('math.carry-minutes-after-recovering-an-acute-angle','精确到角分，怎样处理连续进位？','从题给的计算器读数出发。看角秒能否进一分，再检查角分。',['原读数','角秒舍入','角分进位'],k=>{
    const a=[[29,59,36.18],[29,60,0],[30,0,0]][k];
    return [ledger([['度','角分','角秒'],a],(i,j)=>j?i===2-k?sun:sky:null)+
      txt(118,134,k===0?'36.18″ ＞ 30″':k===1?'60′ ＝ 1°':'30°00′',192),
      k?'已取整分':'计算器显示',a[0]+' 度',a[1]+' 角分',a[2]+' 角秒',
      ['36.18 角秒超过半分，舍入后向角分进一。','59 角分加 1 角分等于 60 角分，需要再进一度。','进位后为整 30 度，保留两位角分 00。'][k]];
  },'按给定读数，精确到 1 角分，记作 30°00′。');
  add('math.maximize-travel-over-allowed-chainring-sprocket-pairs','同样踏一圈，哪组链轮走得更远？','链条不打滑且不交叉，车轮大小固定。先换前盘和后盘，再拨动踏板，比较后轮转数。',[
    R('踏板',0,1,.25,'圈',.05),C('前盘',['36 齿','48 齿'],0),C('后盘',['16 齿','20 齿','24 齿'],2)
  ],(v,a,z)=>{
    const n=[36,48][a],m=[16,20,24][z],O=[73,72],Z=[184,72],t=acos((n-m)/111),f=n/m;
    const g=r(2,j=>seg(polar(O,n,j?t:-t),polar(Z,m,j?t:-t),muted,2.3))+
      spokeWheel(O,n,360*v,n,blue)+spokeWheel(Z,m,360*v*f,m,teal)+txt(73,136,'前 '+n+' 齿',103)+txt(184,136,'后 '+m+' 齿',80);
    return [board('每踏 1 圈','后轮 '+fmt(f)+' 圈','已踏 '+v+' 圈','后轮 '+fmt(v*f,4)+' 圈',g)+rail(0,v,0,1),
      '前盘 '+n+' 齿，后盘 '+m+' 齿。每踏一圈后轮滚 '+n+'÷'+m+'＝'+fmt(f)+' 圈。'+(f===3?'已选到比值最大的组合。':'试试前盘齿数增大或后盘齿数减小。'),
      '相同踏数和轮周长下，每踏一圈后轮转得越多，路程越远。48÷16＝3，前 48 齿、后 16 齿最远。'];
  });
  const gear=(O,n,v,c,scale=1,shift=0)=>spokeWheel(O,n*scale,360*v+shift,n,c);
  move('math.mesh-tooth-count-and-speed','小轮带动大轮，转数怎样变？','两轮直接啮合，金点标出转向。转动小轮，比较两轮在接触处经过的齿数。',.5,0,5,.1,v=>{
    const turns=fmt(v*18/30);
    return [gear([72,73],18,v,blue,1.8)+gear([158.4,73],30,-turns,teal,1.8,6)+
      txt(62,130,'18 齿',75)+txt(158,141,'30 齿',88),
      '小轮 '+v+' 圈','经过 '+fmt(v*18)+' 齿','大轮 '+turns+' 圈','方向相反',
      '小轮转 '+v+' 圈，接触处经过相当于 '+fmt(v*18)+' 齿的长度。大轮每圈要经过 30 齿，因此转 '+turns+' 圈。'];
  },'每分钟经过 18×80＝1440 齿。1440÷30＝48 圈，大轮每分钟转 48 圈。','圈','小轮转数');
  move('math.single-idler-rotation-and-final-speed','三只等齿轮的旋转方向','从同一侧看，甲顺时针。每一对都是外啮合，金点标出各轮的转动。',.15,0,1,.025,v=>[
    r(3,j=>gear([56+60*j,72],20,j===1?-v:v,shades[j],1.5,j===1?9:0)+txt(56+60*j,126,'甲乙丙'[j]+' '+(j===1?'逆':'顺'),54,ink,13)),
    '三个各 20 齿','甲 '+v+' 圈','乙 '+v+' 圈','丙 '+v+' 圈',
    '外啮合让方向反转，甲和乙相反，乙和丙也相反。所以甲、丙同向。各轮齿数相同，转数也相同。'
  ],'两次反向后，丙和甲同为顺时针，各每分钟转 40 圈。','圈','甲轮转数');
  move('math.two-stage-gears-on-shared-shaft','同轴的乙和丙怎样一起转？','甲 10 齿啮合乙 30 齿，丙 15 齿啮合丁 45 齿。乙、丙固定同轴，分别画在两个平面。',.5,0,3,.1,v=>{
    const t=v/3;
    const g=gear([42,54],10,v,blue,.9)+gear([78,54],30,-t,teal,.9,6)+
      gear([78,103],15,-t,teal,.9,6)+gear([132,103],45,t/3,ochre,.9,182)+
      dashedLine(78,54,78,103,ink,1.6)+txt(34,30,'甲',23)+txt(122,49,'乙',24)+txt(50,122,'丙',22)+txt(194,117,'丁',26);
    return [g,'甲 '+v+' 圈','乙 '+number(t)+' 圈','丙 '+number(t)+' 圈','虚线为同轴',
      '甲转 '+v+' 圈，乙转 '+number(t)+' 圈。乙和丙是同一根轴带动，转数、转向都相同。'];
  },'甲每分钟 120 圈，乙每分钟 10×120÷30＝40 圈。丙与乙同轴，每分钟也转 40 圈。','圈','甲轮转数');
  // A filled endpoint belongs to the step on the left. Subtracting the
  // integer threshold before taking the ceiling keeps exact boundaries stable.
  const ladderPrice=(id,title,prompt,base,first,span,fee,unit,step,focus,why)=>move(id,title,prompt,focus,base-span,base+4*span,step,x=>{
    const n=Math.max(0,Math.ceil(fmt((x-base)/span,6))),price=first+fee*n;
    const X=u=>46+36*((u-base)/span+1),Y=j=>112-20*j;
    const g=r(5,j=>{
      const y=Y(j),low=46+36*j,end=low+36,c=n===j?jade:blue;
      return l(low,y,end,y,c,3)+d(end,y,3.6,c)+(j?d(low,y,3.6,paper,c,1.2):'')+
        txt(29,y+4,first+j*fee,24,c,12)+txt(end,135,base+j*span,32,ink,12);
    })+dashedLine(X(x),Y(n),X(x),122,ochre)+handle([X(x),Y(n)],36/span);
    return [g,'当前 '+x+unit,'首档 '+first+' 元','另计 '+n+' 档','合计 '+price+' 元',
      '超出首档 '+fmt(Math.max(0,x-base),4)+unit+'，另计 '+n+' 档。费用为 '+first+'＋'+n+'×'+fee+'＝'+price+' 元。'+(n?'本档含右端点，不含左端点。':'')];
  },why,unit,'用量');
  ladderPrice('math.charge-only-the-excess-distance-in-whole-fare-units','四千米刚过，车票怎样跳档？','前 4 千米 9 元，此后每开始 1 千米加 2 元。横轴为千米，左边标价为元。试从 4 滑到 4.2。',4,9,1,2,'千米',.1,4.2,'超出 0.2 千米也计一档，9＋2＝11 元。');
  ladderPrice('math.infer-a-parcel-weight-interval-from-a-round-up-charge','能开出二十一元收据的重量范围','从 0.5 千克起画。首重 1 千克 12 元，此后每 0.5 千克或不足一档加 3 元。找出金额等于 21 元的整段。',1,12,.5,3,'千克',.05,2.25,'多收 9 元是三档续重。2 千克仍在第二档，2.5 千克仍在第三档。重量大于 2 千克且不超过 2.5 千克。');
  ladderPrice('math.compute-stepped-charges-by-rounding-only-the-excess','超过六十分钟一分钟，计几档？','图从 15 分钟画起。30 分钟内 9 元，之后每开始 15 分钟另收 2 元。拖过 60 分钟。',30,9,15,2,'分钟',1,61,'超过基础时间 31 分钟，开始第三档。9＋3×2＝15 元。');
  const waterCost=(id,title,first,a,z,max,start,why,goal=0)=>move(id,title,'横轴用水量（吨），纵轴费用（元）。折点左边每吨 '+a+' 元，右边新增部分每吨 '+z+' 元。'+(goal?'拖到横线对应的金额。':''),start,0,max,1,v=>{
    const total=first*a+(max-first)*z,sum=Math.min(v,first)*a+Math.max(v-first,0)*z;
    const X=x=>46+158*x/max,Y=y=>116-86*y/total;
    return [l(46,116,214,116,ink)+l(46,116,46,24,ink)+wire([[46,116],[X(first),Y(first*a)],[X(max),Y(total)]],blue,3)+
      dashedLine(X(first),Y(first*a),X(first),116)+dashedLine(46,Y(first*a),X(first),Y(first*a))+
      (goal?dashedLine(46,Y(goal),204,Y(goal),ochre,2)+txt(30,Y(goal)+4,goal,24,ochre,12):'')+
      [0,first*a,total].map(n=>txt(30,Y(n)+4,n,24,ink,12)).join('')+
      [0,first,max].map(n=>txt(X(n),134,n,31,ink,12)).join('')+
      handle([X(v),Y(sum)],158/max),
      '已用 '+v+' 吨','首段 '+Math.min(v,first)*a+' 元','后段 '+Math.max(0,v-first)*z+' 元','合计 '+sum+' 元',
      '用水 '+v+' 吨，前 '+Math.min(first,v)+' 吨按每吨 '+a+' 元，另有 '+Math.max(v-first,0)+' 吨按每吨 '+z+' 元。'+(goal?'费用与目标 44 元相差 '+Math.abs(goal-sum)+' 元。':'')];
  },why,'吨','用水量');
  waterCost('math.recover-use-from-a-tiered-water-bill','用水量超过十吨后，折线变陡了吗？',10,2,3,16,10,'用 14 吨时，10×2＋4×3＝32 元。');
  waterCost('math.recover-usage-from-a-progressive-bill-by-comparing-the-charge-at-the-breakpoint','从四十四元账单沿折线找用量',8,3,5,14,8,'第二段每吨（54−24）÷（14−8）＝5 元。超出部分（44−24）÷5＝4 吨，共用 12 吨。',44);
  move('math.bnu-eight-upper-tier','十四吨水分开计价','每根柱代表 1 吨。前 10 吨每吨 2 元，超过的每吨 3 元。逐吨拖动，看总价怎样累加。',10,1,14,1,n=>[
    r(14,j=>tap(0,j+1,b(23+j*13.6,j<10?59:30,12, j<10?58:87,j<n?j<10?teal:blue:ice,2)))+
      txt(87,133,'每吨 2 元',122,ink,13)+txt(185,133,'3 元',61,ink,13),
    '已用 '+n+' 吨','前段 '+Math.min(n,10)*2+' 元','超出 '+Math.max(0,n-10)*3+' 元',(n*2+Math.max(0,n-10))+' 元',
    n<=10?'尚未超过 10 吨，用量全部按每吨 2 元计费。':'前 10 吨仍为 20 元，另付 '+(n-10)+'×3＝'+(n-10)*3+' 元。'
  ],'14 吨分成前 10 吨和后 4 吨。20＋12＝32 元。','吨','计价');
  move('math.bnu-eight-upper-tickets','恰好三十人，哪张票价生效？','不足 30 人每人 12 元，满 30 人全团每人 10 元。点方格改变人数。',29,25,35,1,n=>[
    grid(44,24,22,7,5,(x,y,j)=>{const g=sq(x,y,20,j<n?n>=30?mint:sky:ice,j===29?ochre:smoke,j===29?2:1);
      return j>=24?tap(0,j+1,g):g}),
    n+' 人',n<30?'不足 30':'全员优惠','每人 '+(n<30?12:10)+' 元','合计 '+n*(n<30?12:10)+' 元',
    n>=30?'已达团体门槛，所有 '+n+' 人都按 10 元计。':'还差 '+(30-n)+' 人取得团体价，当前全团按每人 12 元计。'
  ],'30 人恰好满足“满 30 人”，全团费用 30×10＝300 元。','人','购票人数');
  const countGrid=(n,v,opts={})=>{
    const {cols=n<=10?n:n<=25?5:10,colour=blue,live=true,hot=0,inverse=false,round=false,W=184,H=113,cx=118,cy=78}=opts;
    const rows=Math.ceil(n/cols),pitch=Math.min(W/cols,H/rows),x=cx-cols*pitch/2,y=cy-rows*pitch/2;
    return grid(x,y,pitch,cols,rows,(x,y,j)=>{
      if(j>=n)return '';
      const c=j<v?colour:ice;
      const g=round?d(x+pitch*.5,y+pitch*.5,pitch*.41,c,smoke,1):sq(x+.7,y+.7,pitch-1.4,c,j%10===4?muted:smoke,.7);
      return live?tap(hot,inverse?n-j-1:j+1,g):g;
    });
  };
  const rateCells=(id,title,text,n,focus,unit,name,why,opts={})=>move(id,title,text+' 点格子或拖动，观察比例。',focus,0,n,1,v=>{
    const value=opts.inverse?n-v:v,ratio=pct(value,n,2);
    return [countGrid(n,value,opts),'总共 '+n+unit,name+' '+value+unit,
      opts.decimal?value+'/100':value+' ÷ '+n,opts.decimal?number(value/n):ratio,
      '总数是 '+n+unit+'，'+name+' '+value+unit+'，所占比例为 '+ratio+'。'+(opts.decimal?'写成小数是 '+number(value/n)+'。':'')];
  },why,unit,opts.inverse?'缺页':name);
  rateCells('math.pie-chart-share-total','四十人中的百分之三十五','每个圆点代表 1 名同学。把蓝点数调到正好占 35%。',40,10,'人','选甲','全班 40 人，选择甲活动的有 40×35%＝14 人。',{round:true});
  rateCells('math.sports-success-rate-compare-different-attempts','命中率的分母是哪一个数？','整盘代表 12 次投篮，蓝色是命中。点选不同命中数，看看哪个数不变。',12,9,'次','命中','12 次是总投篮次数，命中数为 9。命中率 9÷12＝75%。',{round:true,cols:4});
  rateCells('math.pep6b-self-evidence','每周五次练习，四次独立检查','每格是一次练习，试把已检查的次数从四次改到五次。',5,4,'次','已查','以 5 次练习为总数，4÷5＝80%。',{colour:teal});
  rateCells('math.pep6a-rate-yield','二十千克原料有多少变为成品？','按每格 1 千克表示原料。找到出品率 35% 对应的质量。',20,5,'千克','成品','20×35%＝7 千克。');
  rateCells('math.bnu-six-upper-sample-pass','缺页数怎样影响抽查合格率？','抽查 80 本，蓝色为合格。用滑条改变缺页数，先找合格本数。',80,6,'本','合格','缺页 6 本，合格 80−6＝74 本。74÷80＝92.5%。',{inverse:true});
  rateCells('math.bnu-six-upper-percent-grid','像素画的蓝色比例','像素总数由 10 行、10 列决定，原画有 37 格蓝色。',100,37,'格','蓝色','37 格占全部 100 格的 37%，写成小数为 0.37。',{decimal:true});
  rateCells('math.bnu-six-lower-percent-shade','二十格纹样里涂了七格','每格占一整幅的 1/20。看看每涂一格增加几个百分点。',20,7,'格','涂色','涂色 7 格占 20 格的 7/20，即 35%。',{colour:violet});
  move('math.percent-equivalent-decimal-and-fraction','把二十分之七铺成百分格','左边 20 格中每一格，都对应右边 100 格中的 5 小格。改变左边的格数，观察等值表示。',7,0,20,1,n=>[
    countGrid(20,n,{cols:4,cx:57,W:76,H:95,cy:73,colour:teal})+countGrid(100,n*5,{live:false,cx:163,W:100,H:100,cy:73,colour:blue})+
      txt(57,139,n+'/20',76)+txt(163,139,(5*n)+'/100',93),
    '同一个比例','每格分 5 份','分母 × 5','占 '+n*5+'%',
    '分子分母同时乘 5，'+n+'/20 等于 '+5*n+'/100，写为 '+5*n+'%。'
  ],'7/20＝35/100＝35%。','格','左边涂色');
  move('math.percent-rate-change-vs-point-difference','百分率相减，用什么单位？','蓝条表示原来的 40%，下条表示新数据。竖线对齐原来的终点。',45,35,50,1,v=>[
    txt(120,35,'原使用率 40%',167)+stripe(29,56,180,40,100,blue,10)+
      txt(120,99,'新使用率 '+v+'%',168)+stripe(29,118,180,v,100,teal,10)+
      dashedLine(101,46,101,128,ochre),
    '原来 40%','现在 '+v+'%',v+' − 40',sign(v-40)+' 个百分点',
    '先看两个百分数前的数字。'+v+' 减 40 得 '+(v-40)+'。'+(v>=40?'增加 ':'减少 ')+Math.abs(v-40)+' 个百分点。'
  ],'45−40＝5，直接相差 5 个百分点。若求相对增长率，才需要再除以原来的 40。','%','新使用率');
  inspect('math.percent-successive-changes-update-base','两次各剔除百分之十，剩多少？','一格一件。第一轮从 100 件中剔除，第二轮只从余下的部分中剔除。',['开始','初检','复检'],k=>{
    const n=[100,90,81][k];
    return [grid(63,23,11,10,10,(x,y,j)=>sq(x,y,10,j<n?teal:j>=90?rose:sun,smoke,.6)),
      '剩余 '+n+' 件',k?'本轮基数 '+[0,100,90][k]:'起初 100 件',k?'剔除 '+[0,10,9][k]+' 件':'尚未剔除','累计少 '+(100-n)+' 件',
      ['最初 100 件是第一次计算的基数。','初检剔除 100×10%＝10 件，余下 90 件。','复检基数变成 90 件，只剔除 90×10%＝9 件。'][k]];
  },'100×90%×90%＝81 件。第二次的 10% 不再以 100 件为基数。');
  move('math.infer-which-integer-counts-can-actually-be-reported-by-a-rounded-percentage','只知道舍入后的命中率能还原次数吗？','举例固定投篮总数 250 次，按四舍五入显示整百分数。寻找同样显示 80% 的几个命中数。',200,196,204,1,n=>{
    const value=100*n/250,rounded=Math.round(value);
    const xs=rangeN(9,196);
    return [txt(119,34,'总投篮 250 次 · 示例',194,ink,13)+
      r(9,j=>{const u=xs[j],x=28+j*22.4,h=Math.round(.4*u)===80;
        return tap(0,u,d(x,74,u===n?9:6,u===n?gold:h?teal:smoke,ink,1)+
          (j%2?'':txt(x,104,u,32,ink,12)));})+txt(119,131,'绿色区间均显示 80%',185,ink,13),
      n+' 次命中','原值 '+fmt(value)+'%','显示 '+rounded+'%',rounded===80?'落在候选内':'不在候选内',
      n+' 次除以 250 次，原命中率为 '+fmt(value)+'%，显示成 '+rounded+'%。换一个相邻的整数再看。'];
  },'必须核对总投篮次数，并检查哪些整数命中数按同一规则舍入后符合公布值。例中 199、200、201 次都能显示 80%。','次','示例命中');
  move('math.mark-a-percentage-with-no-eligible-observations-as-undefined-instead-of-zero','零粒发芽，一定是零百分比吗？','固定发芽记录为 0，改变实际纳入统计的颗数。特别比较 0 粒与 1 粒。',0,0,12,1,n=>[
    frame(32,33,172,89,ice)+r(n,j=>d(53+26*j%156,61+Math.floor(j/6)*34,8,warm,ochre,1.5))+
      (!n?txt(118,82,'未纳入任何颗粒',160,muted):''),
    '发芽 0 粒','总数 '+n+' 粒','0 ÷ '+n,n?'0%':'没有定义',
    n?'实际总数大于 0，发芽数为 0，发芽率才是 0%。':'总数也是 0，分母不能为 0，暂时不能写发芽率。'
  ],'需要先确认纳入统计的种子总数大于零。','粒','统计总数');
  move('math.normalize-percent-per-mille-and-per-ten-thousand-to-the-same-denominator','千分之三扩大到一万件','每个框表示 1000 件，框中的 3 个点代表抽到的 3 件。逐框累加。',2,1,10,1,n=>[
    grid(27,42,37,5,2,(x,y,j)=>tap(0,j+1,sq(x,y,34,j<n?sky:ice,smoke,1)+(j<n?r(3,k=>d(x+9+8*k,y+17,3,blue)):''))),
    n*1000+' 件','每千件 3 件','共抽 '+n*3+' 件','比例仍为 3‰',
    n+' 组千件共抽 '+n+'×3＝'+n*3+' 件。数量同比例放大，抽检比例不变。'
  ],'一万件是十个一千件，10×3＝30 件。','组','千件组数');
  move('math.pep6b-travel-survey','三类绿色出行怎样合并？','每格是 1 次出行。依次加入步行、骑行、公交，剩余是私家车。',1,0,3,1,k=>{
    const n=[0,28,45,75][k],names=['未合并','步行 28','骑行 17','公交 30'];
    return [grid(62,22,11.3,10,10,(x,y,j)=>sq(x,y,10.3,j<n?j<28?blue:j<45?teal:ochre:ice,smoke,.55)),
      names[k],'已合并 '+n+' 次','占 '+n+'%','未计 '+(100-n)+' 次',
      ['总数为 100 次。','步行 28 次。','再加骑行 17 次，共 45 次。','再加公交 30 次，共 75 次。其余 25 次为私家车。'][k]];
  },'28＋17＋30＝75，绿色出行占 75%。','类','纳入');
  move('math.pep6a-matched-years','二百吨中处理了多少？','每格代表 2 吨，共 100 格。拖到 190 吨，读出处理率。',180,0,200,2,v=>[
    countGrid(100,v/2,{live:false,colour:teal}),'清运 200 吨','处理 '+v+' 吨','余 '+(200-v)+' 吨',v/2+'%',
    '共清运 200 吨，每 2 吨占总量的 1%。已按要求处理 '+v+' 吨，处理率 '+v/2+'%。'
  ],'190÷200＝95%。','吨','已处理');
  move('math.bnu-seven-upper-f-stacked-share','中间色段占比要读哪两个刻度？','从柱上的 24% 起，沿中间色段向上量到 61%，观察色段长度。',43,24,61,1,v=>{
    const Y=u=>131-u*1.08;
    return [b(66,23,71,108,sky,3)+b(66,Y(61),71,37*1.08,mint,0)+b(66,Y(24),71,24*1.08,warm,1)+
      b(66,Y(v),71,(v-24)*1.08,teal,0)+[0,24,61,100].map(z=>txt(40,Y(z)+4,z+'%',40,ink,12)+l(61,Y(z),142,Y(z),ink,1)).join('')+
      pointer([137,Y(v)],1.08)+txt(187,Y(v)+5,v+'%',56,jade),
      '从 24% 起','读到 '+v+'%',v+' − 24','长度 '+(v-24)+'%',
      '从下边界 24% 到当前 '+v+'%，这段占总量的 '+(v-24)+'%。要量两条界线之间的差。'];
  },'61%−24%＝37%，61% 还包含下方的第一段。','%','上界');
  inspect('math.bnu-seven-upper-f-age-cut','六十岁及以上包含哪两段？','总共 500 人。点击互不重叠的年龄组，最后合并。',['60 至 64 岁','65 岁起','合并'],k=>[
    splitBar(25,55,187,29,[385,35,80],[ice,k===1?fog:blue,k===0?fog:teal])+
      txt(119,37,'全村 500 人',185)+txt(119,116,'60 至 64 岁与 65 岁及以上',192,ink,13),
    '已纳入',k===1?'未含前组':'前组 35 人',k===0?'未含后组':'后组 80 人',[35,80,115][k]+' 人',
    ['只数 60 至 64 岁，还漏掉 65 岁及以上的人。','只数 65 岁及以上，还漏掉 60 至 64 岁。','两组年龄互不重叠，完整覆盖 60 岁及以上。'][k]
  ],'35＋80＝115 人。题目要人数，无需再除以 500。');
  move('math.bnu-eight-upper-threshold-report','达到一百六十四厘米，包含恰好达到吗？','改变达标线，观察五次试跳中被计入的次数。题中要求达到 164 厘米。',164,160,171,1,v=>{
    const a=[161,164,164,168,170],ok=a.filter(h=>h>=v).length;
    const {g,Y,s}=bars(a,[1,2,3,4,5],{min:158,max:172,paint:(i,j,z)=>z>=v?teal:smoke,values:false});
    return [g+dashedLine(48,Y(v),215,Y(v),ochre,2)+pointer([214,Y(v)],s),
      '线 '+v+' 厘米',ok+' 次达标','共 5 次',ok*20+'%',
      '5 次高度为 161、164、164、168、170 厘米。达到或超过 '+v+' 厘米的有 '+ok+' 次，占 '+ok*20+'%。'];
  },'两次 164 厘米都应计入，共 4 次达标，4÷5＝80%。','厘米','达标线');
  // Compare quantities first on one absolute scale, then as a share
  // of each row's own total. A merged row uses the sum of both bases.
  const twoSamples=(id,title,question,labels,a,b,unit,why,merge=false)=>inspect(id,title,question,
    merge?['比数量','比比例','合并两组']:['比数量','比比例'],k=>{
      const stats=[a,b],high=Math.max(a[1],b[1]),value=stats.map(([n,z])=>pct(n,z,2)),count=a[0]+b[0],base=a[1]+b[1];
      const g=k===2?
        txt(118,37,labels[0]+' + '+labels[1],182)+
        splitBar(28,53,180,25,[a[0],a[1]-a[0],b[0],b[1]-b[0]],[blue,sky,teal,mint])+
        txt(118,111,count+' ÷ '+base+' ＝ '+pct(count,base,2),191):
        stats.map(([n,z],j)=>{
          const y=52+j*55,w=k?180:180*z/high;
          return txt(118,y-14,labels[j]+' '+n+' / '+z+unit,184,ink,13)+splitBar(28,y,w,20,[n,z-n],[shades[j],tints[j]])+
            l(28+w,y-2,28+w,y+22,ink,1.3);
        }).join('');
      return [g,k===2?'合计':k?'各自为整体':'同一数量尺',
        k===2?'合计 '+count+unit:labels[0]+' '+(k?value[0]:a[0]+unit),
        k===2?'总数 '+base+unit:labels[1]+' '+(k?value[1]:b[0]+unit),
        k===2?pct(count,base,2):k?'看深色比例':'看深色长度',
        k===2?'把两组的数量与总数分别相加，合计 '+count+' 除以 '+base+'，得到 '+pct(count,base,2)+'。':
          k?labels[0]+'占 '+value[0]+'，'+labels[1]+'占 '+value[1]+'。'+why:
          labels[0]+'为 '+a[0]+'，'+labels[1]+'为 '+b[0]+'。深色表示要比较的数量，浅色表示余下部分。再把两行拉到相同总长看比例。'];
    },why);
  twoSamples('math.compare-options-using-unequal-group-sizes-and-an-overall-percentage-target','人数不同的两组怎样合并支持率？','低年级 300 人中 50% 支持，高年级 100 人中 90% 支持。观察两组的人数权重。',['低年级','高年级'],[150,300],[90,100],'人','支持 150＋90＝240 人，总人数 400。合计支持率 60%，不能直接平均两个百分率。',true);
  twoSamples('math.bnu-six-upper-target-rate','投中更多次，命中率也高吗？','先比较甲乙命中次数，再把两人的投掷总次数都看作百分之百。',['甲','乙'],[18,25],[15,20],'次','甲 72%，乙 75%。本轮乙命中率高。');
  twoSamples('math.bnu-six-upper-evidence-change','蔬菜质量不同，占比能相同吗？','深色部分是蔬菜，整条表示草案中的食材总量。比较相同长度和相同总量两种画法。',['甲','乙'],[120,400],[150,500],'克','两份的蔬菜占比同为 30%，乙多 30 克。');
  twoSamples('math.single-shot-evidence','一次套中与十次中九次','只讨论给出的套圈记录。浅色表示未中，深色表示套中。',['甲','乙'],[1,1],[9,10],'次','甲本次 100%，乙本次 90%，这些数据不能保证下一次的结果。');
  twoSamples('math.group-pass-rate-vs-count','两组参测人数不一样，怎样比通过率？','甲组 20 人通过 16 人，乙组 30 人通过 21 人。先比较通过人数，再统一分母的画法。',['甲组','乙组'],[16,20],[21,30],'人','甲组 80%，乙组 70%，甲组通过率更高。');
  twoSamples('math.compare-category-rates-using-each-group-denominator','借书人数和借书比例谁更高？','甲班 20 人，乙班 40 人。保留班级规模看人数，再把整班看作一条同样长的带。',['甲班','乙班'],[8,20],[12,40],'人','乙班有 12 人借书，人数更多。甲班 40% 高于乙班 30%。');
  twoSamples('math.explain-a-rising-category-amount-with-a-falling-share-of-a-growing-total','科学角借得更频繁，占比一定升高吗？','深色表示科学角借的道具，整条表示同年的总借用件数。',['去年','今年'],[80,200],[90,300],'件','借用量从 80 件增到 90 件，所占比例由 40% 降到 30%。');
  twoSamples('math.pool-sports-hit-rates-with-the-actual-number-of-attempts-as-weights','两组各十次，合计命中率是多少？','每组投 10 次。深色为命中，浅色为未中。合并后重新数总次数。',['第一组','第二组'],[7,10],[8,10],'次','合计 7＋8＝15 次命中，共投 20 次，命中率 75%。',true);
  inspect('math.check-whether-a-reported-percentage-can-exceed-one-hundred-by-its-denominator-role','为什么有些百分数可以超过百分之百？','比较两种记录的基数。蓝色是参照总量，绿色是用于相除的数量。',['发芽率','藏书增长率','新量比原量'],k=>{
    const n=[27,30,54][k],base=k?24:30,max=k?54:30;
    return [txt(118,33,(k?'原藏书 ':'记录总数 ')+base,187)+stripe(34,53,166,base,max,blue)+
      txt(118,97,['发芽 27 粒','增加 30 本','现有 54 本'][k],188)+stripe(34,116,166,n,max,teal),
      ['部分占比','增长率','总量倍比'][k],n+' ÷ '+base,pct(n,base),n>base?'超过 100%':'不超过 100%',
      ['发芽数属于总数，27÷30＝90%，不能超过百分之百。','书增加 54−24＝30 本，增量大于原来 24 本，增长率为 125%。','54÷24＝225% 是现有数量相对原数量的比率，需减去 100% 才是增长率。'][k]];
  },'发芽率 90%，藏书增长率 125%。增长量可以超过原有量。');
  move('math.reconcile-dry-mass-and-water-share-against-the-same-wet-mass','干物和失水加起来是哪个整体？','把 600 克作为整体。干物 510 克保持不变，拖动查看水分被扣除后的质量。',30,0,90,5,n=>[
    txt(118,36,'原有 600 克',180)+splitBar(26,50,183,25,[510,90],[warm,sky])+
      splitBar(26,91,183,25,[510,90-n,n],[warm,blue,ice])+txt(118,136,'样品现重 '+(600-n)+' 克',176,ink,13),
    '基数 600 克','干物 510 克','已失 '+n+' 克','失水 '+pct(n,600),
    '从原来的 600 克减去 '+n+' 克水，余 '+(600-n)+' 克。'+(n===90?'水分全部扣除，余下 510 克干物占原来的 85%。':'还有 '+(90-n)+' 克水分。')
  ],'干物 510÷600＝85%，失水 90÷600＝15%。分母都是原来的 600 克。','克','扣除水分');
  move('math.bnu-six-upper-percent-beat','四个单位中的一个半占多少？','整段共 4 拍。用每小格半拍的长度尺量出休止部分，只比较时长。',1.5,0,4,.5,n=>[
    r(8,j=>tap(0,(j+1)/2,tile(21+j*24,55,23,43,'½',j<2*n?sky:ice)))+
      r(4,j=>txt(45+j*48,124,'第'+(j+1)+'拍',43,ink,12))+txt(118,36,'4 拍 ＝ 8 个半拍',174),
    '已量 '+n+' 拍','占 '+2*n+' 个半拍','共 8 个半拍',pct(n,4),
    '休止 '+n+' 拍是 '+n*2+' 个半拍，共有 8 个半拍，所占比例 '+pct(n,4)+'。格子只表示时长，不表示实际出现位置。'
  ],'1 拍半占 4 拍的 3/8，即 37.5%。','拍','休止时长');
  move('math.bnu-six-upper-plate-fraction','餐盘的第二类占几份？','按 5、3、2 的顺序将 400 克分成 10 个等份，选择一类。',2,1,3,1,n=>{
    const a=[5,3,2],j=n-1;
    return [pie(a,j)+r(10,i=>seg(centre,orb(i*36-90,53),paper,1.4)),
      '每份 40 克','第 '+n+' 类','占 '+a[j]+' 份','合 '+40*a[j]+' 克',
      '10 份合 400 克，每份 40 克。选中的第 '+n+' 类占 '+a[j]+' 份，所以有 '+40*a[j]+' 克。'];
  },'400÷（5＋3＋2）＝40 克。第二类 3 份是 120 克。','类','第');
  inspect('math.compare-rounded-rates','显示相同，原始百分数也相同吗？','数轴从 82% 到 83%，橙线是四舍五入的中点。比较两个测得值。',['甲 82.2%','乙 82.4%','取整显示'],k=>[
    l(31,84,207,84,ink,2)+ticks(31,84,176,10,ink)+dashedLine(119,29,119,105,ochre,2)+
      r(2,j=>{const x=k===2?31:31+35.2*(j+1),y=46+20*j;return seg([x,y],[x,84],shades[j],1.4)+d(x,y,k===j?7:5,shades[j])})+
      r(3,j=>txt(31+j*88,126,[82,82.5,83][j]+'%',50,ink,12)),
    k===2?'两组显示':'实际数值',k===2?'甲 82%':'甲 82.2%',k===2?'乙 82%':'乙 82.4%',k===2?'同样显示':'乙较高',
    k===2?'两数都在 82.5% 左边，都显示为 82%。':'两组实际相差 0.2 个百分点，均没有达到 82.5% 的进位门槛。'
  ],'取整后都显示 82%，实际乙的达标率较高。');
  inspect('math.survey-multiple-response-percentage-denominator-and-overlap','多选时，人数和选票能当同一个分母吗？','20 人一共产生 30 个选择，其中 12 人选篮球。用同一分子切换两种口径。',['按参与者','按选择数'],k=>{
    const n=k?30:20;
    return [countGrid(n,12,{live:false,round:!k,cols:k?6:5,colour:k?blue:teal}),
      k?'30 次选择':'20 位参与者','篮球 12','12 ÷ '+n,pct(12,n),
      k?'12 个篮球选择占全部 30 个选择的 40%。这回答的是选择构成。':'12 位篮球参与者占全部 20 人的 60%。这才是题目所问。'];
  },'题目问参与者中的比例，分母要用 20 人，12÷20＝60%。');
  const differenceBars=(first,last,baseName,nowName,unit,scale,live=false)=>{
    const width=172/scale,x=32;
    return txt(118,32,baseName+' '+first+unit,183,ink,13)+b(x,43,first*width,19,sky,2)+
      txt(118,95,nowName+' '+last+unit,182,ink,13)+
      b(x,106,width*Math.min(first,last),19,teal,2)+
      (first!==last?b(x+width*Math.min(first,last),106,width*Math.abs(first-last),19,last>first?gold:rose,1):'')+
      dashedLine(x+width*first,39,x+width*first,130,blue,1.5)+
      (live?sliderPoint([x+width*last,115],width):'');
  };
  const relativeTo=(id,title,prompt,labels,original,target,unit,why)=>{
    const span=Math.abs(original-target),limit=Math.max(original,target)+span/2,lo=Math.max(0,Math.min(original,target)-Math.ceil(span/2)),hi=Math.floor(limit);
    move(id,title,prompt+' 上方蓝条固定为比较基数，拖动下条看差额。',target,lo,hi,1,n=>{
      const change=n-original,action=change>0?'多':change<0?'少':'相同';
      return [differenceBars(original,n,...labels,unit,limit,true),
        '基数 '+original+unit,'相差 '+Math.abs(change)+unit,Math.abs(change)+' ÷ '+original,change?action+' '+pct(Math.abs(change),original,2):action,
        labels[1]+'为 '+n+unit+'。'+(change?'比'+labels[0]+action+' '+Math.abs(change)+unit+'，差额占'+labels[0]+'的 '+pct(Math.abs(change),original,2)+'。':'正好与基数相同，差额是 0。')];
    },why,unit,labels[1]);
  };
  relativeTo('math.pep6a-growth-base','实际一百件，比计划增加多少？','原计划生产 80 件，题给实际产量 100 件。',['计划','实际'],80,100,'件','多出的 20 件除以计划的 80 件，增长 25%。');
  relativeTo('math.pep6a-change-width','通道从八米拓宽到十米','原通道宽 8 米，比较拓宽部分与原宽的比。',['原宽','现宽'],8,10,'米','拓宽 2 米，2÷8＝25%。');
  relativeTo('math.pep6a-water-poster','洗同样多的抹布，节水率看谁？','改进前用水 40 升，改进后用 30 升。',['原用水','改进后'],40,30,'升','少用 10 升，以改进前为基数，10÷40＝25%。');
  relativeTo('math.reverse-percent-comparison-base','甲盒五十支，乙盒四十支','问甲比乙多百分之几，因此先固定乙盒。',['乙盒','甲盒'],40,50,'支','甲盒多 10 支，原量是乙盒的 40 支，10÷40＝25%。');
  relativeTo('math.round-trip-rate-base','回程比去程少用百分之几？','去程 50 分钟，回程 40 分钟。浅红段表示省下的用时。',['去程','回程'],50,40,'分钟','少用 10 分钟，以去程 50 分钟为基数，少用 20%。');
  move('math.pep6a-completion-rate','完成率和超额率相差多少？','把原计划长看作 100%。拖到完成率 118%，看超过基线的金色部分。',108,95,125,1,v=>[
    differenceBars(100,v,'原计划','完成率','%',125,true),
    '计划 100%','完成 '+v+'%',v+' − 100',v>=100?'多 '+(v-100)+'%':'差 '+(100-v)+'%',
    '完成率 '+v+'%。'+(v>=100?'全量里包含计划内的 100%，只取超出的 '+(v-100)+'%。':'还不足原计划，未完成 '+(100-v)+'%。')
  ],'118%−100%＝18%，比原计划多 18%。','%','完成率');
  const growth=(id,title,q,base,unit,target,parts,why)=>move(id,title,q,0,0,target,parts,v=>{
    const up=fmt(base*v/100,4),amount=fmt(base+up,4);
    return [differenceBars(base,amount,'原量','新量',unit,base*(1+target/100)),
      '增加 '+v+'%',base+' × '+v+'%','多 '+up+unit,'共 '+amount+unit,
      '原量的 '+v+'% 是 '+up+unit+'，再加原来的 '+base+unit+'，得到 '+amount+unit+'。'];
  },why,'%','增幅');
  growth('math.distinguish-percent-of-baseline-from-an-increase-in-tenths','增产二成，增加几箱？','去年 80 箱为基数，每成代表原来的 10%。把增幅调到 20%。',80,'箱',20,5,'二成是 20%。多 16 箱，今年共收 96 箱。');
  growth('math.bnu-seven-upper-tag','加价百分之三十怎样得到标价？','固定成本 50 元，将加价幅度调到 30%。金色段是加价金额。',50,'元',30,2,'50×30%＝15 元，再加上成本 50 元，标价 65 元。');
  const reverseRate=(id,title,prompt,n,target,unit,a,z,lo,hi,step,start,why)=>move(id,title,prompt+' 改变上方的原量，直到下方结果与竖虚线相合。',start,lo,hi,step,u=>{
    const v=fmt(u*n/100,4),scale=176/(hi*Math.max(1,n/100)),x=30;
    return [txt(118,37,a+' '+u+unit,177)+b(x,50,u*scale,18,sky,2)+sliderPoint([x+u*scale,59],scale)+
      b(x,94,v*scale,18,teal,2)+dashedLine(x+target*scale,85,x+target*scale,119,ochre,2)+
      txt(118,135,z+' '+v+unit,178,ink,13),
      z+'占 '+n+'%',u+' × '+n+'%','目标 '+target+unit,same(v,target)?'刚好符合':v<target?'调大原量':'调小原量',
      '试取'+a+' '+u+unit+'，'+z+'为 '+u+'×'+n+'%＝'+v+unit+'。'+(same(v,target)?'正好与已知量一致。':'与目标相差 '+fmt(Math.abs(v-target),4)+unit+'。')];
  },why,unit,a);
  reverseRate('math.pep6a-restore-base','本月七十二人，怎样倒推上月？','比上月多 20%，本月等于上月的 120%。',120,72,'人','上月','本月',45,75,5,55,'上月人数等于 72÷120%＝60 人。');
  reverseRate('math.distinguish-fewer-last-year','今年少两成，怎样找去年的树数？','今年 80 棵，比去年少 20%，故只占去年的 80%。',80,80,'棵','去年','今年',70,125,5,80,'80 棵对应去年的 80%，去年有 80÷80%＝100 棵。');
  reverseRate('math.bnu-seven-upper-recovercost','九折后为一百零八元','九折是原价的 90%，把 108 元与折后价对齐。',90,108,'元','原价','折后',100,140,2,108,'108 元对应原价的 90%，原价为 108÷0.9＝120 元。');
  reverseRate('math.convert-net-package-area-to-gross-stock-by-checking-the-waste-rate-denominator','废料占采购面积的五分之一','净面料需 80 平方厘米。废料占采购面积的 20%，剩余 80% 可用。',80,80,'平方厘米','采购','净料',80,120,2,96,'采购面积的 80% 是 80 平方厘米，采购面积应为 100 平方厘米。');
  inspect('math.choose-same-month-or-previous-month-base','求校车同比，哪个月作基数？','今年 5 月 900 人次。更换比较月份，观察增量和增长率一起变化。',['去年 5 月','今年 4 月'],k=>{
    const base=k?800:750;
    return [differenceBars(base,900,k?'今年 4 月':'去年 5 月','今年 5 月','人次',900),
      k?'月环比':'同比','基数 '+base,'多 '+(900-base),pct(900-base,base),
      k?'今年 4 月是紧邻的上月，以它为基数回答月环比问题。':'同比要回到上一年的同一个月，基数是去年 5 月的 750 人次。'];
  },'同比比较今年 5 月和去年 5 月，基数 750 人次，增长率 20%。');
  move('math.express-a-minimum-reduction-as-an-upper-bound','至少降低百分之十，能耗指标最高取多少？','原单位产出能耗 80，调节本期数值。下方滑条向右时，观察刚好满足条件的最大值。',74,64,80,1,n=>[
    differenceBars(80,n,'上期','本期','',80,true),
    '减少 '+(80-n),'降幅 '+pct(80-n,80,2),n<=72?'达到要求':'未达到',n===72?'恰在边界':n<72?'仍可增加':'还需降低',
    '比上期减少 '+(80-n)+'，占上期的 '+pct(80-n,80,2)+'。'+(n===72?'刚好降低 10%，再增大就不满足。':n<72?'降低幅度大于 10%。':'降幅还不足 10%。')
  ],'至少减少 80×10%＝8，故最高为 80−8＝72。','','本期指标');
  inspect('math.bnu-seven-upper-price','先涨再降同样的百分数，能回到原价吗？','第一步把 200 元作为基数。第二步要找新的基数。',['原价','涨 10%','再降 10%'],k=>{
    const n=[200,220,198][k],base=k===2?220:200;
    return [differenceBars(base,n,'这一步基数','当前价格','元',220),
      '原价 200 元','本步 '+base+' 元',k===2?'减去 22 元':k?'增加 20 元':'尚未调整','现价 '+n+' 元',
      ['原价 200 元，先以它为基数。','200 元的 10% 是 20 元，加到原价，得到 220 元。','第二步基数是 220 元，减少 22 元，比先前涨价的金额多 2 元。'][k]];
  },'200×1.1×0.9＝198 元。两次用来算百分数的基数不同。');
  move('math.travel-percent-moving-time','已走五分之一，匀速走完全程要多久？','走全程的 20% 用时 18 分。路程平均分成 5 份，匀速且不停留时每份时间一样。',1,0,5,1,n=>[
    road(30,60,175)+bus(30+35*n,52,blue,1,.8)+
      r(5,j=>tap(0,j+1,tile(30+35*j,90,35,32,'18',j<n?mint:ice))),
    n+' 段','路程 '+n*20+'%','每段 18 分',n*18+' 分钟',
    '路程已走 '+n+' 个 20%，时间也用去 '+n+' 个 18 分钟，共 '+n*18+' 分钟。'
  ],'18÷20%＝90 分钟。','段','累计');
  move('math.compare-three-irrigation-amounts-with-one-baseline','三种方式累计用水是原量的几倍？','每块地面积相同。漫灌为一整条，喷灌为 40%，滴灌为 20%。逐块累计用水量。',1,1,3,1,v=>{
    const f=[1,.4,.2],name=['漫灌','喷灌','滴灌'],s=fmt(sum(f.slice(0,v)));
    return [r(3,j=>tap(0,j+1,txt(44,47+j*37,name[j],43,ink,13)+stripe(72,43+j*37,139,f[j],1,j<v?shades[j]:smoke,.2))),
      '漫灌 x 吨','已计 '+v+' 块','本块 '+f[v-1]+'x','合计 '+s+'x',
      '以漫灌用水量为一倍。已计入的前 '+v+' 块地用水量相当于 '+s+' 倍漫灌用量。'];
  },'x＋0.4x＋0.2x＝1.6x，共是漫灌用水量的 1.6 倍。','块','纳入');
  const discountShop=(id,title,goal,price,prompt,why)=>move(id,title,prompt+' 每格代表原价的 5%，绿色实付，浅黄色是节省。',goal,0,100,5,rate=>{
    const paid=fmt(price*rate/100),saved=fmt(price-paid);
    return [grid(28,43,18,10,2,(x,y,i)=>tap(0,(i+1)*5,sq(x,y,17,i<rate/5?teal:warm,paper,1)))+
      stripe(29,99,178,rate,100,jade,10)+txt(118,129,'原价 '+price+' 元',176),
      '实付 '+rate+'%','支付 '+paid+' 元','省 '+saved+' 元','省 '+(100-rate)+'%',
      '当前实付比例 '+rate+'%，支付 '+paid+' 元。节省的是余下的 '+(100-rate)+'%，共 '+saved+' 元。'];
  },why,'%','实付比例');
  discountShop('math.percent-original-price','八折背包应付多少？',80,150,'背包原价 150 元，八折对应 80%。','实付 150×80%＝120 元。');
  discountShop('math.distinguish-paid-discount-rate-from-the-share-saved','七五折是省了还是付了百分之七十五？',75,100,'以 100 元作为示例原价，七五折对应每 100 元付 75 元。','实付占 75%，节省占 25%。');
  discountShop('math.discount-phrase-owner','降三成的文具，价签该写几折？',70,40,'原价 40 元，降三成意味着节省 30%。试把实付比例调到 30% 对照。','降价三成，即支付七成，七折价为 40×70%＝28 元。');
  const simpleInterest=(id,title,question,principal,years,why)=>move(id,title,question+' 每个绿色小格都是一年的新增利息。',1,0,years,1,t=>{
    const interest=principal*2/100;
    return [tile(28,26,180,31,'本金 '+principal+' 元',sky)+
      r(years,j=>tile(28+180*j/years,71,180/years,29,interest+' 元',j<t?mint:ice,j<t?ink:muted))+
      txt(118,128,'合计 '+(principal+interest*t)+' 元',187),
      '经过 '+t+' 年','每年 '+interest+' 元','利息 '+interest*t+' 元','本金不变',
      '按题设单利模型，每年按固定本金 '+principal+' 元乘 2%，得到 '+interest+' 元。到第 '+t+' 年，累计利息 '+interest*t+' 元。'];
  },why,'年','经过');
  simpleInterest('math.distinguish-simple-interest-from-maturity-value-with-consistent-time-units','两年的利息要不要加上本金？','课堂模型本金 1200 元、年利率 2%，两年内本金不变。',1200,2,'利息共 1200×2%×2＝48 元。1248 元是本金与利息之和。');
  simpleInterest('math.bnu-six-upper-annual-rate','每年固定增加多少？','程序模拟本金 500 元、年利率 2% 的三年单利。查看每一年的新增额。',500,3,'固定增量是每年的 500×2%＝10 元，三年累计利息为 30 元。');
  inspect('math.apply-a-given-tax-rate-to-the-specified-assessment-base','免计部分要不要乘百分之四？','课堂模拟收入 800 元，其中 300 元免计。依次拆出免计部分和真正参与计算的基数。',['收入','扣免计','算 4%'],k=>[
    txt(118,36,'总额 800 元',173)+splitBar(24,51,190,34,[300,500],k?[ice,mint]:[sky,sky],['300','500'])+
      txt(118,119,['未拆分基数','免计 300 元','500 元的 4%'][k],175),
    '总额 800 元',k?'免计 300 元':'先找免计额',k?'基数 500 元':'排除免计部分',k===2?'结果 20 元':'题目问基数',
    ['总额中含免计部分，不能直接全部乘 4%。','扣除 300 元，剩下 500 元作为基数。','500 元乘 4% 得 20 元。基数仍是 500 元。'][k]
  ],'800−300＝500 元，4% 对应的基数为 500 元。');
  move('math.count-complete-spending-thresholds-before-comparing-a-percentage-discount','满百减二十五，零头还享受一次吗？','每满 100 元减 25 元，可累加。拖过 200 元的门槛，再停到题给的 239 元。',199,190,240,1,n=>{
    const q=Math.floor(n/100),tail=n%100;
    return [r(3,j=>{const y=40+38*j,u=j<q?100:j===q?tail:0;
      return stripe(27,y,133,u,100,u===100?teal:blue,10)+txt(192,y+5,u+' 元',53,ink,13)}),
      '订单 '+n+' 元',q+' 个完整百元','共减 '+25*q+' 元','实付 '+(n-25*q)+' 元',
      '每个完整的百元都能减 25 元。'+tail+' 元零头没有再满 100 元，不能多减。'];
  },'239 元有两个完整百元，优惠 50 元，实付 189 元。','元','订单金额');
  move('math.pep6a-repeated-base','原总额的百分之零点五是多少？','题设每期收原总额 1200 元的 0.5%。每格表示总额的千分之一，拖到 5 格。',2,0,10,1,n=>[
    txt(119,39,'局部放大 · 合计 1%',184,ink,13)+r(10,j=>tap(0,j+1,b(24+19*j,56,17,41,j<n?teal:ice,2)))+
    txt(118,122,'每格 1.2 元',162),
    '取 '+n+'‰','即 '+n/10+'%','1200 × '+n/10+'%',fmt(n*1.2)+' 元',
    '每一格是 1200 元的千分之一，即 1.2 元。取 '+n+' 格是 '+fmt(n*1.2)+' 元。'
  ],'0.5%＝5‰，1200×0.005＝6 元。','格','取用');
  const isolate=(id,title,principal,total,years,why)=>inspect(id,title,'把模拟总额中的本金移开，观察剩下部分。方框表示账目，金额看标注。',years===1?['本息合计','扣掉本金']:['本息合计','扣掉本金','按年均分'],k=>{
    const value=total-principal;
    return [tile(28,23,181,32,'总额 '+total+' 元',sky)+
      tile(28,64,181,25,'本金 '+principal+' 元',k?ice:warm,k?muted:ink)+
      (k?l(42,78,194,78,red,1.8):'')+
      (k===2?r(years,j=>tile(28+181*j/years,101,181/years,31,value/years+' 元',mint)):
        tile(28,101,181,31,k?'总利息 '+value+' 元':'另含利息',k?mint:ice)),
      k?'分离利息':'含本金',total+' − '+principal,k?'共 '+value+' 元':'待相减',k===2?'每年 '+value/years+' 元':'共 '+years+' 年',
      k===2?'利息总额按 '+years+' 年均分，每年 '+value/years+' 元。':k?'总额中去掉本金，得到 '+years+' 年累计的利息 '+value+' 元。':'本息合计包括原本金和全部利息，先把本金找出来。'];
  },why);
  isolate('math.bnu-six-upper-term-total','把程序要显示的利息单独取出',600,609,1,'609−600＝9 元。');
  isolate('math.infer-annual-interest','两年利息相等，一年是多少？',1000,1040,2,'总利息 1040−1000＝40 元。按题设两年均分，每年 20 元。');
  inspect('math.bnu-six-upper-receipt-choice','相同书包，两店优惠怎样比较？','甲店 120 元打八折，乙店 110 元直接减 12 元。先把两店价签都换成实付金额。',['原价','应用优惠','比实付'],k=>{
    const a=k?96:120,z=k?98:110;
    return [r(2,j=>txt(118,36+56*j,(j?'乙店 ':'甲店 ')+(j?z:a)+' 元',168)+stripe(29,55+56*j,179,j?z:a,120,shades[j])),
      k?'实付':'标价',k?'甲 120 × 80%':'甲打八折',k?'乙 110 − 12':'乙减 12 元',k===2?'相差 2 元':'比较同一口径',
      ['标价相差 10 元，尚未使用优惠。','甲店打折实付 96 元，乙店减价后实付 98 元。','乙店实付比甲店多 98−96＝2 元。'][k]];
  },'甲 120×80%＝96 元，乙 110−12＝98 元，相差 2 元。');
  const nested=(id,title,question,labels,total,first,second,unit,why)=>inspect(id,title,question,['看整体','第一层','第二层'],k=>{
    const n=fmt(total*first/100,4),z=fmt(n*second/100,4),values=[total,n,z];
    return [r(3,j=>{
      const y=40+j*39,w=184*values[j]/total;
      return txt(119,y-7,labels[j]+(j<=k?' '+values[j]+unit:''),192,j<=k?ink:muted,13)+
        b(27,y,j<=k?w:184,13,j<=k?shades[j]:ice,2);
    }),
      labels[k],k?values[k-1]+unit:'全部',k?(k===1&&first===100/3?'占 1/3':[0,first,second][k]+'%'):'100%',values[k]+unit,
      k===0?'先确定全部的量是 '+total+unit+'。':k===1?'从'+labels[0]+'中取出'+labels[1]+' '+n+unit+'。这个量是下一步的新基数。':'用'+labels[1]+'的 '+n+unit+' 乘 '+second+'%，得到'+labels[2]+' '+z+unit+'。'];
  },why);
  nested('math.label-local-percent','八成棉，是谁的八成？','棉衣共 600 克，其中填充物 200 克。标签上的 80% 指填充物内部。',['棉衣总重','填充物','其中的棉'],600,100/3,80,'克','应取填充物 200 克的 80%，得 160 克。');
  nested('math.recover-a-subcategory-from-two-levels-of-sales-charts','从全店到读物部，再到科普区','全店 12 万元。读物部占全店的 40%，科普区占读物部的 25%。',['全店','读物部','科普区'],12,40,25,'万元','读物部 4.8 万元，科普区销售额为 4.8×25%＝1.2 万元。');
  move('math.threshold-before-or-after','打完折还够减十元的门槛吗？','原价 120 元先打八折，折后满 100 元再减 10 元。用 125 元作临界对照。',120,115,135,1,n=>{
    const paid=fmt(.8*n),pass=paid>=100;
    return [txt(119,38,'折后价 '+paid+' 元',175)+stripe(27,61,182,paid,112,teal)+
      dashedLine(27+182*100/112,42,27+182*100/112,92,ochre,2)+
      txt(119,118,pass?'满 100，再减 10':'不足 100，停止',182,pass?jade:ochre),
      '原价 '+n+' 元','八折 '+paid+' 元',pass?'再减 10 元':'不再减','付 '+fmt(paid-(pass?10:0))+' 元',
      '先打八折得 '+paid+' 元。'+(pass?'已经达到 100 元，再减 10 元。':'没有达到 100 元，不再减 10 元。')];
  },'120 元打八折是 96 元，没有达到折后满 100 元的条件，实付 96 元。','元','原价');
  inspect('math.linear-profit-model-margin-based-on-cost','计算利润率的分母从哪里选？','题设不计其他费用。售价 50 元，成本 40 元，利润为 10 元。试比较两种分母。',['除以成本','除以售价'],k=>[
    txt(118,36,'售价 50 元',172)+splitBar(27,56,182,29,[40,10],[sky,warm],['成本 40','10'])+
      l(27,96,k?209:172.6,96,jade,3)+txt(118,121,k?'以售价作分母':'以成本作分母',177),
    '利润 10 元',k?'售价 50 元':'成本 40 元','10 ÷ '+(k?50:40),k?'20%':'25%',
    k?'10÷50＝20%，表示利润占售价的比重。':'这道题按成本计算利润率，利润除以成本，即 10÷40＝25%。'
  ],'题中的成本利润率以成本 40 元为分母。');
  inspect('math.bnu-eight-lower-tourist','十一人团票，免一人再打折','每张原价 80 元，先数收费人数，再考虑这部分人的实付单价。',['原票价','免一人','其余八折'],k=>{
    const n=k?10:11,price=k===2?64:80;
    return [grid(21,47,33,6,2,(x,y,j)=>j===11?'':tile(x,y,33,33,k&&j===10?'免':price,k&&j===10?sun:k===2?mint:sky)),
      n+' 人付费',price+' 元一人',n+' × '+price,'共 '+n*price+' 元',
      k===0?'未用优惠时共 11 张票。':k===1?'免 1 人后剩 10 人付费，还要使用八折。':'10 人每张 80×80%＝64 元，共 640 元。'];
  },'11−1＝10 人付费，10×80×80%＝640 元。');
  const jobProgress=(id,title,prompt,tmax,speed,amount,time,why,baseT=1,step=1)=>move(id,title,prompt,baseT,0,tmax,step,t=>{
    const total=tmax*speed,x=30+175*t/tmax;
    return [txt(118,35,'每'+time+' '+speed+amount,173)+wire([[30,104],[30,50],[205,50]],smoke,1.3,'4 3')+
      l(30,104,205,104,ink,1.7)+l(30,104,205,50,blue,2.5)+
      dashedLine(x,104-54*t/tmax,x,104,teal)+sliderPoint([x,104-54*t/tmax],175/tmax)+
      stripe(30,124,175,t,tmax,teal,tmax<=15?1:tmax/10),
      t+' '+time,speed+' × '+t,t*speed+' '+amount,'还差 '+(total-t*speed)+amount,
      t+' '+time+'内完成 '+speed+'×'+t+'＝'+speed*t+amount+'。'+(t===tmax?'已达到题中终点。':'直线表示按同样速度累积，下方进度与时间同步。')];
  },why,time,'经过');
  jobProgress('math.match-the-time-unit-to-a-work-rate-before-multiplying','一季度有几份月产量？','每月做 120 个纸袋，按月计数。拖到三个月。',3,120,'个','月','1 个季度有 3 个月。120×3＝360 个。');
  jobProgress('math.fill-time-count-table-by-machine-rate','由三秒的分拣数推到七秒','3 秒完成 180 件，先均分为 3 份，再调到 7 秒。',7,60,'件','秒','180÷3＝60，7 秒完成 60×7＝420 件。',3);
  jobProgress('math.pep4a-time-total','每分钟漏四克，一小时合计多少？','1 小时包含 60 个同样长的分钟。沿进度线逐分钟累加。',60,4,'克','分钟','1 小时为 60 分钟，60×4＝240 克。');
  jobProgress('math.jj4a-bn-million-time','一百万张要标记多久？','每分钟 250 张，按 100 分钟一档拖到总量达到 100 万张。',4000,250,'张','分钟','1000000÷250＝4000 分钟。250×4000 正好是 100 万张。',500,100);
  const sameJob=(id,title,prompt,total,unit,days,start,goal,why)=>move(id,title,prompt+' 整条总量保持不动，改变平均分成的天数。',start,days[0],days[1],1,n=>{
    const part=total/n;
    return [txt(118,38,'固定 '+total+unit,171)+r(n,j=>b(25+j*187/n,56,187/n-1,37,j===0?gold:j%2?sky:mint,1))+
      txt(118,122,'每一格表示一天',182),
      n+' 天','日均 '+number(part,2)+unit,total+' ÷ '+n,n===goal?'符合新条件':n===start?'原计划':'试算',
      '平均分成 '+n+' 份，每天 '+number(part,2)+unit+'。'+(n===goal?'符合调整后的约定。':'天数越少，每天要完成的平均量越多。')];
  },why,'天','总天数');
  sameJob('math.hold-total-work-fixed-when-the-completion-time-changes','同一批书改为十天装完','每天 35 本，原计划 12 天，合计 420 本。试调为 10 天。',420,'本',[7,14],12,10,'35×12＝420 本，改成 10 天后每天平均装订 42 本。');
  sameJob('math.jj4a-fixed-total','每天整理二十四页，几天整理完？','原计划每天 16 页，12 天共 192 页。调整天数，找到日均 24 页的分法。',192,'页',[6,16],12,8,'16×12＝192 页，192÷24＝8 天。');
  move('math.separate-completed-work-before-finding-the-second-stage-rate','前三天印完后，怎样分剩下的海报？','共 600 张，前三天每天 80 张，后两天按平均数画。点各天，比较分段速度。',3,0,5,1,n=>{
    const a=[80,80,80,180,180],done=sum(a.slice(0,n));
    return [bars(a,['1日','2日','3日','4日','5日'],{max:200,paint:j=>j<n?j<3?blue:teal:ice}).g+
      r(5,j=>tap(0,j+1,b(48+j*33.8,27,33.8,110,'transparent',0))),
      '已过 '+n+' 天','完成 '+done+' 张','还剩 '+(600-done)+' 张',n<3?'先看前三天':'末段按均值',
      n<3?'前 3 天每过 1 天加 80 张。':'前 3 天印了 240 张，余 360 张平均分成 2 份，每天 180 张。后两根柱表示平均量。'];
  },'（600−3×80）÷2＝180 张。','天','累计');
  move('math.compute-rate-from-two-cumulative-readings','用两个累计读数找出每分钟速度','横轴分钟数，纵轴累计装盒数。对照第 2 分钟末的 18 盒与第 6 分钟末的 54 盒。',6,0,15,1,n=>{
    const X=v=>43+11*v,Y=v=>116-v*5.6;
    return [l(43,116,212,116,ink)+l(43,116,43,20,ink)+l(43,116,208,32,teal,2.4)+
      [2,6,15].map(z=>dashedLine(X(z),Y(z),X(z),116)+dashedLine(43,Y(z),X(z),Y(z))+
        txt(26,Y(z)+3,z*9,25,ink,12)+txt(X(z),135,z,25,ink,12)+mark([X(z),Y(z)],blue,4)).join('')+
      sliderPoint([X(n),Y(n)],11),
      n+' 分钟','增量 36 盒','相隔 4 分钟','累计 '+9*n+' 盒',
      '从 2 到 6 分钟新增 54−18＝36 盒，4 分钟完成 36 盒，每分钟 9 盒。到第 '+n+' 分钟末共装 '+9*n+' 盒。'];
  },'（54−18）÷（6−2）＝9，9×15＝135 盒。','分钟','经过');
  add('math.two-team-pauses','中途停机的一分钟要扣在哪里？','甲每分钟装 12 袋，乙每分钟 10 袋。选择甲停机的一分钟，播放五分钟内的装袋进度。',[R('经过',0,5,3,'分钟'),R('甲停在第',1,5,3,'分钟')],(t,pause)=>{
    const a=12*(t-(t>=pause?1:0)),z=10*t;
    const g=r(2,j=>txt(34,56+50*j,'甲乙'[j],27)+r(5,u=>{
      const off=!j&&u===pause-1;
      return tap(1,u+1,tile(52+33*u,32+j*50,33,38,off?'停':j?10:12,off?rose:u<t?tints[j]:ice,off?red:ink));
    }));
    return [board(t+' 分钟','甲 '+a+' 袋','乙 '+z+' 袋','共 '+(a+z)+' 袋',g)+rail(0,t,0,5),
      '示例中甲在第 '+pause+' 分钟暂停。当前甲工作 '+a/12+' 分钟，乙工作 '+t+' 分钟，共装 '+(a+z)+' 袋。',
      '停在哪一分钟不影响五分钟的合计。甲工作 4 分钟，乙工作 5 分钟。12×4＋10×5＝98 袋。'];
  });
  add('math.pep5a-output-hours','每小时 a 个，连续 t 小时','每一列代表一小时，每列的圆点数代表该小时加工件数。改变 a 和 t，观察阵列。',[R('时间 t',1,8,4,'小时'),R('速度 a',1,5,3,'个每小时')],(t,a)=>[
    board('总件数','每小时 '+a+' 个','工作 '+t+' 小时',a+' × '+t+' ＝ '+a*t,
      grid(118-t*10,78-a*10,20,t,a,(x,y,i)=>d(x+10,y+10,7,(i%t)%2?blue:teal)))+rail(0,t,1,8),
    '每列 '+a+' 个，有 '+t+' 列，共 '+a*t+' 个。总件数等于每小时的件数乘小时数。',
    '每小时 a 个，t 小时有 t 份 a，写成 at。'
  ]);
  move('math.combine-unit-task-rates-by-shared-time','四小时完成全任务，一小时占多少？','整盘表示全部任务，按 4 个小时等分。拖到 1 小时，数完成的扇形。',1,0,4,1,n=>[
    pie([1,1,1,1],-1,centre,53,rangeN(4).map(i=>i<n?teal:ice)),
    '总量记作 1','分成 4 份','完成 '+n+' 份',fraction(n,4),
    '稳定工作 '+n+' 小时，完成总量的 '+fraction(n,4)+'。每小时的工作量都是整盘的四分之一。'
  ],'总任务看成 1，1÷4＝1/4。','小时','工作');
  inspect('math.split-an-unshared-and-a-shared-work-phase-before-dividing-by-combined-rates','乙刚加入时，已经做了多少？','每格代表任务的六分之一。区分乙刚加入的瞬间与一起做完一小时的时刻。',['开始','乙刚加入','再过一小时'],k=>{
    const n=[0,1,4][k];
    return [r(6,j=>tile(25+31*j,52,31,46,j<n?j<2?'甲':'乙':'',j<n?j<2?sky:mint:ice)),
      '已过 '+k+' 小时','甲 '+fraction(k,6),'乙 '+fraction(k===2?2:0,6),'剩 '+fraction(6-n,6),
      ['全任务未动，甲准备独做一小时。','乙刚加入，尚未贡献工作量。甲已经完成 1/6，还剩 5/6。','再过一小时，甲又完成 1 格，乙完成 2 格。这个时刻晚于题目所问。'][k]];
  },'乙加入时只扣甲独做的 1/6，剩下 5/6。');
  inspect('math.pep6a-joint-trip','两车满载各运一次','总量分成 12 份。甲 6 次运完，乙 12 次运完，比较每次的装载量。',['只看甲','只看乙','两车各一次'],k=>{
    const a=k===1?0:2,z=k?1:0;
    return [grid(43,49,25,6,2,(x,y,j)=>sq(x,y,23,j<a?sky:j<a+z?mint:ice,smoke,1))+
      txt(118,123,'一格为总量的 1/12',185),
      '共 12 份','甲运 '+a+' 份','乙运 '+z+' 份','完成 '+fraction(a+z,12),
      '甲每次运 12÷6＝2 份，乙每次运 12÷12＝1 份。当前共运 '+(a+z)+' 份。'];
  },'各运一次完成 1/6＋1/12＝3/12＝1/4。');
  move('math.compare-work-bases','同一任务分成十八份，谁每天做得多？','按各组独做进度分别画两条总量。一组 6 天完工，二组 3 天完工。',1,0,6,1,n=>[
    r(2,j=>{const days=j?3:6;return txt(119,38+53*j,(j?'二组':'一组')+'每天 '+18/days+' 份',174)+
      r(days,u=>tile(25+186*u/days,46+53*j,186/days,27,18/days,u<n?tints[j]:ice));}),
    n+' 天','一组 '+n*3+' 份','二组 '+Math.min(18,n*6)+' 份',n>=3?'二组已做完':'分别独做',
    '两条总量相同，按不同天数等分。第一组每日做 3 份，第二组每日做 6 份。'
  ],'18÷6＝3，18÷3＝6。','天','观察');
  move('math.linear-work-total-with-rate-change-and-time-split','移动八小时中的分界点','蓝格为每小时 12 件，绿格为每小时 18 件。移动分界，检查两段加起来始终为 8 小时。',3,0,8,1,n=>[
    r(8,k=>tile(23+24*k,46,24,41,k<n?12:18,k<n?sky:mint,ink,12))+
      sliderPoint([23+24*n,98],24)+txt(119,129,'前 '+n+' 小时，后 '+(8-n)+' 小时',182,ink,13),
    'x ＝ '+n,'前段 '+12*n+' 件','后段 '+18*(8-n)+' 件','总计 '+(144-6*n)+' 件',
    '前段 '+n+' 小时做 '+12*n+' 件，后段还有 '+(8-n)+' 小时，做 '+18*(8-n)+' 件。两段合计 '+(144-6*n)+' 件。'
  ],'前段时间 x，后段 8−x，总件数为 12x＋18(8−x)。','小时','前段 x');
  move('math.match-a-robot-cycle-to-a-complete-output-count','六秒一个周期，什么时候记一件？','从空闲状态开始。只有当前格走满 6 秒才算完成一件。',5,0,54,1,n=>{
    const full=Math.floor(n/6),rest=n%6;
    return [r(9,j=>{const x=26+21*j,u=Math.min(6,Math.max(0,n-6*j));
      return b(x,39,18,68,ice,2)+b(x,107-68*u/6,18,68*u/6,u===6?teal:gold,2)+txt(x+9,128,j+1,19,ink,12);}),
      n+' 秒','每件 6 秒','已完成 '+full+' 件','另 '+rest+' 秒',
      '已经过 '+full+' 个完整周期。'+(rest?'另有 '+rest+' 秒，当前这件尚未完成。':'此刻没有未满的周期。')];
  },'54 秒正好 9 个完整周期，完成 9 件。','秒','经过');
  move('math.bnu-seven-upper-work','两组合作分拣二百七十件','每一行表示同一个小时，蓝色 36 件，绿色 54 件。两组的工作量可以相加。',1,0,3,1,n=>[
    r(3,j=>tap(0,j+1,splitBar(28,28+j*37,182,31,[36,54],j<n?[sky,mint]:[ice,ice],['36','54']))),
    n+' 小时','每小时 90 件','已做 '+90*n+' 件','剩 '+90*(3-n)+' 件',
    '每小时合计 36＋54＝90 件。'+n+' 小时已分拣 '+90*n+' 件，还有 '+(270-90*n)+' 件。'
  ],'270÷（36＋54）＝3 小时。','小时','经过');
  inspect('math.bnu-seven-upper-teamwork','两人一小时能整理多少卡片？','同一批 120 份卡片，分别按独做时间均分。取两组各一份小时工作量再合并。',['甲独做','乙独做','合作一小时'],k=>[
    r(2,j=>{const m=j?6:4;return txt(119,37+56*j,(j?'乙 6 小时':'甲 4 小时'),183)+
      r(m,i=>tile(26+i*186/m,46+56*j,186/m,29,120/m,!i&&(k===j||k===2)?tints[j]:ice));}),
    '总量 120 份','甲每时 30 份','乙每时 20 份',k===2?'共 50 份':'先分整批',
    ['甲一小时完成 120÷4＝30 份。','乙一小时完成 120÷6＝20 份。','合作一小时分别取甲、乙各一个格子的量，合计 50 份。'][k]
  ],'120÷4＋120÷6＝50，两人一小时共整理 50 份。');
  return labs;
})();
