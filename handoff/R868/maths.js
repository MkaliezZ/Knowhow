// All source records are supplied explicitly by the individual activities.
// Keep measured values separate from inferred and unavailable values.
const maths868Labs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    tree,person,rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip}=projectLabKit('maths-868-lab');
  const add=(id,title,question,controls,view,check='查看题中推理')=>{
    if(labs[id])throw Error('Duplicate model for '+id);
    lab(id,title,'v868-'+id.slice(5),question,controls,check,(values,show)=>view(...values.map(n=>fmt(n,7)),show));
    if(labs[id])withPlayback(labs[id],controls[0]);
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const label=(x,y,s,c=ink,size=14)=>t(x,y,s,c,Math.min(size,Math.max(10,186/(String(s).length||1))));
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    if(hi-lo===1&&w===260){left=106;w=148;}
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+txt(left-24,y+5,lo,47,ink,14)+txt(left+w+24,y+5,hi,47,ink,14)+grip(u,y,i,unit);
  };
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const pairs=(n,fn)=>r(n,j=>at(180+((j+.5)/n-.5)*344,0,fn(j)));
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

  const point=(i,x,y,unit,c=gold)=>drag(i,bead(x,y,8,c)+d(x,y,20,'transparent'),unit);
  const rad=Math.PI/180,sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad),tan=a=>Math.tan(a*rad);
  const degrees=x=>x/rad,atan=x=>degrees(Math.atan(x)),acos=x=>degrees(Math.acos(Math.min(1,Math.max(-1,x))));
  const addV=([x,y],[u,v])=>[x+u,y+v],sub=([x,y],[u,v])=>[x-u,y-v],times=([x,y],k)=>[x*k,y*k];
  const distance=(a,q=[0,0])=>Math.hypot(...sub(a,q)),mix=(a,q,f=.5)=>addV(a,times(sub(q,a),f));
  const avg=pts=>times(pts.reduce(addV,[0,0]),1/pts.length),unit=(A,B)=>times(sub(B,A),1/(distance(A,B)||1));
  const polar=(P,h,a)=>addV(P,[h*cos(a),h*sin(a)]);
  const rotate=(P,O,a)=>{const [x,y]=sub(P,O);return addV(O,[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)])};
  const project=(P,A,B)=>{const [x,y]=unit(A,B);return addV(A,times([x,y],(P[0]-A[0])*x+(P[1]-A[1])*y))};
  const across=([x,y],[a,q])=>x*q-y*a;
  const measure=(A,B,C)=>{const [x,y]=unit(B,A),[w,h]=unit(B,C);return acos(x*w+y*h)};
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
  const dim=(A,B,s,c=jade,delta=16)=>{
    const [x,y]=unit(A,B),u=[delta*y,-delta*x],E=addV(A,u),F=addV(B,u);
    return seg(E,F,c,1)+seg(A,E,c,1,'3 2')+seg(B,F,c,1,'3 2')+txt(...addV(mix(E,F),[0,-4]),s,95,c,13);
  };
  const squareMark=(A,B,C,h=8,col=jade)=>{
    const P=times(unit(B,A),h),Q=times(unit(B,C),h);
    return wire([addV(B,P),addV(addV(B,P),Q),addV(B,Q)],col,1.6);
  };
  const tick=(A,B,count=1,c=jade)=>{
    const [x,y]=unit(A,B),q=[y*4.3,-x*4.3];
    return r(count,i=>{const M=addV(mix(A,B),times([x,y],(i-(count-1)/2)*5));return seg(sub(M,q),addV(M,q),c,2)});
  };
  const ang=(A,O,B,c=jade,h=14,fill=true)=>{
    const start=degrees(Math.atan2(A[1]-O[1],A[0]-O[0])),end=degrees(Math.atan2(B[1]-O[1],B[0]-O[0])),a=(end-start+540)%360-180;
    if(Math.abs(a)<1e-7)return '';
    const size=Math.min(h,distance(A,O)*.68,distance(B,O)*.68);
    return (fill?arcPath(O,size,start,start+a,c+'30',0,true):'')+arcPath(O,size,start,start+a,c,2);
  };
  const board=(header,a,b,c,art)=>frame(9,9,342,138)+art+
    bkg(231,16,114,124)+[header,a,b,c].map((s,i)=>txt(288,37+i*30,s??'',104,i===0?ink:i===1?blue:jade,i?14:15)).join('');
  const bkg=(x,y,w,h)=>b(x,y,w,h,'#f0f7f6',7);
  const labels=(pts,letters,offset=12,c=ink)=>{
    const O=avg(pts);
    return pts.map((P,i)=>{
      const [x,y]=times(unit(O,P),offset);return letters[i]?named(P,letters[i],x,y,c):'';
    }).join('');
  };
  const tri=(a,q,L=1)=>[[0,0],[L,0],polar([0,0],L*sin(q)/sin(a+q),a)];
  const sides=(a,q,z)=>{
    const x=(a*a+z*z-q*q)/(2*z);return [[0,0],[z,0],[x,Math.sqrt(Math.max(0,a*a-x*x))]];
  };
  const fraction=(n,q)=>{const gcd=(a,z)=>z?gcd(z,a%z):Math.abs(a),v=gcd(n,q);return n/v+(q===v?'':'/'+(q/v))};
  const number=(z,k=2)=>Math.abs(fmt(z,k)-z)<1e-8?''+fmt(z,k):'约 '+fmt(z,k);
  const same=(u,v)=>Math.abs(u-v)<1e-7;
  const regular=(n,o=[120,77],h=54,start=-90)=>Array.from({length:n},(_,i)=>polar(o,h,start+360*i/n));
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
  const cylinder=(x,y,r,h,fill=sky)=>b(x-r,y-h,2*r,h,fill,0,ink,1.5)+ellipse(x,y,r,r*.2,fill)+ellipse(x,y-h,r,r*.2,mint);

  const sun='#fceabe',ice='#f0f5f8',violet='#7c5c9c';
  const sq=(x,y,s,fill=mint,c=ink,sw=.8)=>b(x,y,s,s,fill,0,c,sw);
  const digits=(n,singular='')=>fmt(n,5)+singular;
  const sum=arr=>arr.reduce((a,x)=>a+x,0);
  const boxPoints=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
  const tileGrid=(w,h,draw=null,s=Math.min(161/w,95/h),x=118-w*s/2,y=78-h*s/2)=>{
    const g=grid(x,y,s,w,h,(a,b,j)=>draw?draw(a,b,j,j%w,Math.floor(j/w),s):sq(a,b,s,ice,'#b3cccb',.9));
    return {g,x,y,s,W:w*s,H:h*s,P:boxPoints(x,y,w*s,h*s)};
  };

  const muted='#7a999d',smoke='#b9d1d1',fog='#e4f0ed';
  const xy=(P,places=2)=>'('+P.map(v=>fmt(v,places)).join(', ')+')';
  const star=(P,s,c=gold)=>polygon(Array.from({length:10},(_,i)=>polar(P,i%2?s*.46:s,-90+36*i)),c,ochre,1.4);
  const dashed=(A,B,c=muted,w=1.6)=>seg(A,B,c,w,'4 3');
  const dottedPath=(pts,col=muted)=>wire([...pts,pts[0]],col,1.6,'4 3');
  const border=(pts,col=ink,w=2.2)=>wire([...pts,pts[0]],col,w);
  const formatShift=(v,axis=0)=>v===0?'不动':(v>0?(axis?'上':'右'):(axis?'下':'左'))+Math.abs(v);
  const offset=(dx,dy)=>[dx&&formatShift(dx),dy&&formatShift(dy,1)].filter(Boolean).join('、')||'不动';
  const crossing=(P,h=5,c=jade)=>l(P[0]-h,P[1],P[0]+h,P[1],c,2)+l(P[0],P[1]-h,P[0],P[1]+h,c,2);
  const vector=(A,B,c=teal,dash='')=>distance(A,B)<9?seg(A,B,c,2):arrow(A,B,c,dash);

  // Positive y points up in all problems. Only the last mapping step uses
  // screen coordinates. A square always stays square after the mapping.
  const axes=(xmin,xmax,ymin,ymax,show=true,cell=1,area=[20,18,199,120])=>{
    const [x,y,w,h]=area,s=Math.min(w/(xmax-xmin),h/(ymax-ymin)),midX=(xmin+xmax)/2,midY=(ymin+ymax)/2;
    const map=([a,z])=>[x+w/2+(a-midX)*s,y+h/2-(z-midY)*s];
    const O=map([0,0]),[L,T]=map([xmin,ymax]),[R,B]=map([xmax,ymin]),gridX=Math.ceil(xmin/cell),gridY=Math.ceil(ymin/cell);
    const grid=r(Math.floor(xmax/cell)-gridX+1,i=>{const u=map([(i+gridX)*cell,0])[0];return l(u,T,u,B,'#d3e5e3',.85)})+
      r(Math.floor(ymax/cell)-gridY+1,i=>{const u=map([0,(i+gridY)*cell])[1];return l(L,u,R,u,'#d3e5e3',.85)});
    const g=grid+(show&&ymin<=0&&ymax>=0?arrow([L,O[1]],[R,O[1]],'#45616a'):'')+(show&&xmin<=0&&xmax>=0?arrow([O[0],B],[O[0],T],'#45616a'):'');
    return {g,grid,map,O,s,L,T,R,B,from:([u,z])=>[(u-O[0])/s,(O[1]-z)/s]};
  };

  const shades=[blue,teal,ochre,violet,'#966565','#506789'],tints=[sky,mint,sun,'#eddff6','#efcdca','#d8e1f2'];
  const rangeN=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
  const maxOf=a=>Math.max(...a),minOf=a=>Math.min(...a),mean=a=>sum(a)/a.length;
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
  // Reuse the same controls for animation, keyboard exploration and dragging.
  // Pause promptly on manual input. A local voice is the only speech source.
  const sayMath=s=>s.replace(/(\d+)\/(\d+)/g,'$2分之$1').replace(/(\d+(?:\.\d+)?)%/g,'百分之$1')
    .replace(/(\d+):(\d{2})(?!\d)/g,'$1时$2分').replace(/([＋+×÷−＝≈＞＜])/g,
      c=>({'＋':'加','+':'加','×':'乘','÷':'除以','−':'减','＝':'等于','≈':'约等于','＞':'大于','＜':'小于'})[c])
    .replace(/cm³/g,'立方厘米').replace(/dm³/g,'立方分米').replace(/m³/g,'立方米').replace(/cm²/g,'平方厘米').replace(/dm²/g,'平方分米').replace(/(\d)²/g,'$1的平方').replace(/km\/h/g,'千米每小时').replace(/m\/s/g,'米每秒')
    .replace(/km/g,'千米').replace(/cm/g,'厘米').replace(/m²/g,'平方米').replace(/°/g,'度');
  const withPlayback=(entry,first)=>{
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const box=root.querySelector('.maths-868-lab'),stage=box.querySelector('.project-stage'),tools=box.querySelector('.project-tools');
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
  const ticks=(x,y,w,n=10,ink2=smoke)=>r(n+1,i=>l(x+i*w/n,y-3,x+i*w/n,y+3,ink2,1.1));
  const road=(x,y,w,c=night)=>b(x-5,y-4,w+10,13,c,4)+l(x,y+6,x+w,y+6,'#f9f6eea6',1.5,'9 7');
  const summary=(name,value,unit)=>name+' '+number(value,4)+unit;
  // Mathematical coordinates: x across, y from front to back, z up.
  // Orthographic basis and depth use the same camera for every shape.
  const plus3=(a,v)=>a.map((x,i)=>x+v[i]),times3=(a,s)=>a.map(v=>v*s);
  const mix3=(A,B,k=.5)=>A.map((n,j)=>n+(B[j]-n)*k);
  const O3=[0,0,0],faces3=[[0,1,5,4],[1,3,7,5],[3,2,6,7],[2,0,4,6],[4,5,7,6],[2,3,1,0]];
  const edges3=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];
  const axes3=[[1,0,0],[0,1,0],[0,0,1]];
  const faceCodes=['前','右','后','左','上','下'],axisCodes=['长','宽','高'],axisTones=[blue,jade,ochre];
  const faceTones=['#b7e2df','#79beb7','#93c8da','#689fb2','#ffdda1','#f5b383'];
  const faceLines='#285662',fogLine='#80b8b6',shadeLine='#23454d';
  const cubeCorners=(size,base=O3)=>rangeN(8).map(k=>size.map((n,i)=>base[i]+(k&(1<<i)?n:0)));
  const world=(bounds,opts={})=>{
    const {yaw=30,pitch=23,w=175,h=104,x=118,y=78,ratio=null}=opts;
    const a=cos(yaw),z=sin(yaw),u=cos(pitch),v=sin(pitch);
    const eye=[z*u,-a*u,v],dir=[a*u,z*u,-a*u,-z*u,v,-v];
    const flatten=([i,j,k])=>[a*i+z*j,v*(z*i-a*j)-k*u];
    const depth=P=>sum(P.map((q,i)=>q*eye[i]));
    const pts=bounds.map(flatten),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),left=minOf(xs),right=maxOf(xs),top=minOf(ys),bottom=maxOf(ys);
    const s=ratio||Math.min(w/(right-left||1e-9),h/(bottom-top||1e-9));
    const project=P=>{const [i,j]=flatten(P);return [x+s*(i-(left+right)/2),y+s*(j-(top+bottom)/2)]};
    const segment=(A,B,...style)=>seg(project(A),project(B),...style);
    const panel=(points,...style)=>polygon(points.map(project),...style);
    const center=P=>P.reduce((a,p)=>plus3(a,times3(p,1/P.length)),O3);
    const sorted=layers=>layers.sort((a,b)=>a[0]-b[0]).map(item=>item[1]).join('');
    const box=(size,base=O3,config={})=>{
      const {colours=faceTones,stroke=faceLines,line=1.55,grid=null,transparent=false,skip=[],paperGrid='#ffffff96',hit=null}=config;
      const vv=cubeCorners(size,base);
      const face=(j)=>{
        const indices=faces3[j],quad=indices.map(i=>vv[i]),[A,B,,D]=quad;
        const plane=typeof colours==='function'?colours(j):colours[j]||ice;
        if(!plane)return '';
        let g=panel(quad,plane,stroke,line);
        if(grid){
          const [nx,ny]=j===0||j===2?[grid[0],grid[2]]:j===1||j===3?[grid[1],grid[2]]:[grid[0],grid[1]];
          const [a,b,c,d]=quad;
          const lines=(n,A,B,C,D)=>n>1?r(n-1,m=>segment(mix3(A,B,(m+1)/n),mix3(C,D,(m+1)/n),paperGrid,1)):'';
          g+=lines(nx,a,b,d,c)+lines(ny,a,d,b,c);
        }
        return hit?hit(j,g,quad,project(center(quad))):g;
      };
      const active=rangeN(6).filter(j=>!skip.includes(j)&&(dir[j]>1e-6||transparent&&dir[j]<-1e-6));
      return sorted(active.map(j=>[dir[j],face(j)]));
    };
    const skeleton=(size,base=O3,edge=null)=>{
      const v=cubeCorners(size,base);
      return sorted(edges3.map(([a,b],j)=>{
        const shown=faces3.some((face,k)=>face.includes(a)&&face.includes(b)&&dir[k]>1e-6);
        const P=project(v[a]),Q=project(v[b]);
        return [shown?1:0,edge?edge(j,P,Q,shown):seg(P,Q,shown?ink:muted,shown?1.9:1.2,shown?'':'4 3')];
      }));
    };
    return {project,segment,panel,box,dir,eye,s,depth,sorted,center,skeleton};
  };
  const blockWorld=(size,opts={})=>world(cubeCorners(size),opts);
  const solid=(size,opts={})=>blockWorld(size,opts).box(size,O3,opts);
  const spinSurface=(g,degPerDrag=180,i=0)=>drag(i,g,156/degPerDrag);
  const tintFaces=(ids,c=gold)=>j=>ids.includes(j)?c:faceTones[j];
  const simpleEdges=(cam,size,fn,base=O3)=>cam.skeleton(size,base,(j,P,Q,shown)=>fn(j,P,Q,shown)||seg(P,Q,shown?ink:muted,shown?1.9:1.2,shown?'':'4 3'));
  const cubes=(cam,items,size=[1,1,1])=>cam.sorted(items.map(([base,colours=faceTones,extra={}])=>[
    cam.depth(plus3(base,times3(size,.5))),cam.box(size,base,{line:1.2,colours,...extra})]));
  const stack=(layers,opts={})=>{
    const width=layers[0].length,depth=layers.length,high=maxOf(layers.flat());
    const {cap=high,paint=()=>faceTones,touch=null,numbered=false}=opts;
    const cam=blockWorld([width,depth,cap],opts);
    const g=[];
    for(let j=0;j<depth;j++)for(let i=0;i<width;i++){
      const n=layers[j][i],P=[i,j,0];
      const tile=cam.panel([P,[i+1,j,0],[i+1,j+1,0],[i,j+1,0]],ice,'#b9d4d2',1);
      g.push([-999,touch?touch(i,j,tile):tile]);
      for(let k=0;k<n;k++){
        const q=[i,j,k],O=plus3(q,[.5,.5,.5]);
        const skip=[];
        if(layers[j-1]?.[i]>k)skip.push(0);
        if(layers[j]?.[i+1]>k)skip.push(1);
        if(layers[j+1]?.[i]>k)skip.push(2);
        if(layers[j]?.[i-1]>k)skip.push(3);
        if(k+1<n)skip.push(4);
        const cube=cam.box([1,1,1],q,{colours:paint(i,j,k),skip,line:1.15});
        g.push([cam.depth(O),touch?touch(i,j,cube):cube]);
      }
      if(numbered&&n&&cam.dir[4]>.4){
        const O=cam.project([i+.5,j+.5,n]);
        g.push([cam.depth([i+.5,j+.5,n-.5])+.001,txt(O[0],O[1]+4,n,cam.s*.8,ink,12)]);
      }
    }
    return {g:cam.sorted(g),cam};
  };
  const count3=(x,y,z,fn)=>rangeN(z).flatMap(k=>rangeN(y).flatMap(j=>rangeN(x).map(i=>fn(i,j,k))));
  const ground=(cam,size,col=ice)=>cam.panel([[0,0,0],[size[0],0,0],[size[0],size[1],0],[0,size[1],0]],col,smoke,1.1);
  const volume=([u,v,w])=>fmt(u*v*w,5),surface=([u,v,w])=>fmt(2*(u*v+v*w+w*u),5);
  const dimText=size=>size.map(v=>fmt(v,3)).join(' × ');
  const stripLabels=(labels,y=128,col=ink)=>r(labels.length,j=>txt(118+((j+.5)/labels.length-.5)*203,y,labels[j],203/labels.length-4,col,13));
  const dash3=(cam,a,b,c=muted)=>cam.segment(a,b,c,1.4,'4 3');
  const sphere=(O,h,c=teal)=>d(...O,h,c,ink,1.3)+r(9,j=>d(O[0]-h*j*.024,O[1]-h*j*.032,h*(.91-j*.08),'#ffffff1b'))+
    d(O[0]-h*.3,O[1]-h*.34,h*.14,'#f8ffffaa');
  move('math.cuboid-cube-check-three-dimensions','从四周观察同一个积木','左右拖动积木，比较三个方向的长度与每个面的形状。边上的浅线把一条棱平均分成 3 份。',25,0,360,5,a=>[
    spinSurface(solid([3,3,3],{yaw:a,grid:[3,3,3]}),360),
    '同一块积木','长 3 格','宽 3 格','高 3 格',
    '三个方向都是 3 格。每个面都能铺成 3 行 3 列的正方形，转动后仍然如此。斜着看会让面看起来变窄。'
  ],'六个面都是一样大的正方形，这是正方体。','°','观察方位');
  inspect('math.choose-contact-faces-that-let-simple-solids-stand-or-stack-stably-in-a-classroom-model','平底方块和球面怎样接触？','用侧视图比较理想平面和球面，橙色标记实际接触的位置。',['放在平面','放在球上'],k=>[
    (k?sphere([118,96],41):b(32,55,172,76,mint,4,ink,1.5))+
    b(71,23,94,32,warm,1,ink,1.5)+(k?d(118,55,4,orange):l(71,55,165,55,orange,4)),
    k?'曲面':'平面',k?'接触集中':'整面托住',k?'没有平底':'底面贴合',k?'不易稳定':'容易放平',
    k?'理想球面与平底只有一个接触点。方块稍有偏移就不容易保持平衡。':'平面可以承托方块的整个底面，侧面图里看到一段接触线。'
  ],'球的接触处是曲面，不能给木方底部提供整面承托。');
  move('math.fit-cube-block-pieces-by-counting-and-checking-their-shapes','把三格长条接成四格','蓝色部分已放好。拖动下方滑条，改变接在右端的个数。',0,0,3,1,n=>{
    const m=3+n,cam=blockWorld([6,1,1],{yaw:18,pitch:22,w:184});
    return [cubes(cam,rangeN(m).map(j=>[[j,0,0],j<3?[sky,blue,sky,sky,'#e9f3fb']:faceTones]))+
      dash3(cam,[4,0,1.45],[4,0,-.58],ochre)+txt(118,32,'虚线标记第 4 格末端',186,ink,13),
      '已有 3 格','补 '+n+' 格','合 '+m+' 格',m===4?'正好':m<4?'差 1 格':'多 '+(m-4)+' 格',
      '一排 '+m+' 个小正方体。'+(m===4?'正好到达第 4 格。':m<4?'还没到第 4 格末端。':'已经超过了计划长度。')];
  },'目标 4 格减去已经摆好的 3 格，还要补 1 块。','个','接上');
  const layFloor=(id,title,cols,rows,prompt,why)=>move(id,title,prompt,1,0,rows,1,n=>{
    const size=[cols,rows,1],cam=blockWorld(size,{yaw:26,pitch:39});
    return [ground(cam,size)+count3(cols,rows,1,(i,j)=>cam.panel([[i,j,0],[i+1,j,0],[i+1,j+1,0],[i,j+1,0]],ice,smoke,.8)).join('')+
      cubes(cam,count3(cols,n,1,(i,j,k)=>[[i,j,k],j%2?[sky,pool,sky,sky,'#cfe8f7']:faceTones])),
      '每排 '+cols+' 个','已铺 '+n+' 排','共 '+n*cols+' 个','还缺 '+(rows-n)*cols+' 个',
      n+' 排，每排 '+cols+' 个，共 '+n*cols+' 个。'+(n===rows?'整个底面已经铺满一层。':'还可以再铺 '+(rows-n)+' 排。')];
  },why,'排','排数');
  layFloor('math.pep1a-cube-layers','两排积木有几个？',2,2,'每排 2 块，不往上叠。试着铺满两排。','2＋2＝4。底层一共四个小正方体。');
  layFloor('math.cube-edge-and-unit','六厘米乘四厘米的底面怎样铺满？',6,4,'沿 6 厘米方向铺一排，每个小正方体棱长为 1 厘米。逐排铺满。','每排 6 个，共 4 排，6×4＝24 个。');
  inspect('math.count-box-edges-by-layers','只数纸盒上下两圈的边','先看每一圈，再看两圈合计。浅色竖线用于连接上下两圈。',['上圈','下圈','合起来'],k=>{
    const a=[5,3,2],cam=blockWorld(a);
    return [simpleEdges(cam,a,(j,P,Q)=>seg(P,Q,j<8&&(k===2||k===0&&j>=4||k===1&&j<4)?j<4?blue:jade:smoke,j<8?3.4:1.4)),
      k===2?'上下两圈':k?'下圈':'上圈','每圈 4 条',k===2?'共 8 条':'选中 4 条','竖棱不计',
      k===2?'上面一圈有 4 条边，下面一圈也有 4 条。竖直连接的棱没有算在其中。':'高亮边沿一个长方形绕回起点，一共四条。'];
  },'按题意只数上下两个长方形的边，4＋4＝8 条。');
  move('math.pep3a-unfold-face','盒盖与底面的位置关系','拖动盒盖。橙色盖和绿色底面始终朝向相同的平面方向。',1,0,2,.1,v=>{
    const size=[5,3,2],cam=blockWorld([5,3,4]);
    return [cam.box(size,O3,{transparent:true,colours:j=>j===5?teal:sky+'66',skip:[4]})+
      cam.panel([[0,0,2+v],[5,0,2+v],[5,3,2+v],[0,3,2+v]],gold,ink,1.6)+
      (v?[0,1,3].map(i=>dash3(cam,cubeCorners(size)[4+i],cubeCorners([5,3,2+v])[4+i])).join(''):''),
      '上盖与底面','形状相同',v?'拉开观察':'盖子合上','互为相对面',
      '前后左右四个面都与底面共用一条边。盖子合好后，它与底面平行，两者没有公共边。'];
  },'有四个侧面与底相邻，剩下的盖与底相对。','格','抬起盖子');
  inspect('math.pep3a-fold-overlap','六张方片能盖住六个不同面吗？','用六个位置表示盒子的六个面。逐张查看，其中两张落到同一个位置。',['前五张','第六张叠放','清点空位'],k=>[
    grid(38,24,54,3,2,(x,y,i)=>tile(x,y,52,52,i===5?'空':i===1&&k?'2、6':i+1,i===5?k===2?rose:ice:i===1&&k?sun:mint)),
    '六个面位',k?'片数 6 张':'片数 5 张','覆盖 5 个面','空着 1 个面',
    k===0?'五张方片各盖住一个位置，还剩一个空位。':k===1?'第六张叠在第 2 张上，覆盖的不同位置没有增加。':'数位置而非数纸片，只有 5 个位置被覆盖。'
  ],'两格重合导致六格只占五个不同的面，仍有一个面空着。');
  move('math.bnu-three-lower-crease-hole','打开折纸，两孔相距多远？','左半页固定，右半页绕折痕展开。圆孔中心到折痕各 3 厘米。拖到完全打开。',60,0,180,5,v=>{
    const cam=world([[-5,-3,0],[5,3,0],[0,3,5]],{yaw:-8,pitch:53,w:171,h:91});
    const right=[-5*cos(v),0,5*sin(v)],A=cam.project([-3,0,0]),B=cam.project(times3(right,3/5));
    return [cam.panel([[-5,-3,0],[0,-3,0],[0,3,0],[-5,3,0]],sky,blue)+
      cam.panel([[0,-3,0],plus3(right,[0,-3,0]),plus3(right,[0,3,0]),[0,3,0]],'#94dbc5aa',teal)+
      cam.segment([0,-3,0],[0,3,0],ink,2,'4 2')+seg(A,B,ochre,1.8)+d(...A,4,paper,blue,2)+d(...B,4,paper,jade,2),
      '展开 '+v+'°','左距 3 厘米','右距 3 厘米',v===180?'相距 6 厘米':v===0?'孔位重合':'继续展开',
      v===180?'展开后两个孔分居折痕两侧，连线垂直折痕。孔距等于两段 3 厘米的和。':'孔到折痕的距离保持不变。完全摊平时，再把折痕两边的距离相加。'];
  },'3＋3＝6 厘米。','°','展开角');
  move('math.bnu-four-upper-box-section','纸片水平穿过纸盒，大小会变吗？','长 9、宽 6、高 4 厘米。上下移动平行底面的截面，对照底面轮廓。',2,0,4,.25,v=>{
    const size=[9,6,4],cam=blockWorld(size);
    return [ground(cam,size,sky)+cam.skeleton(size)+
      cam.panel([[0,0,v],[9,0,v],[9,6,v],[0,6,v]],'#ffd466d9',ochre,2)+pointer(cam.project([9,0,v]),cam.s*cos(23)),
      '平行于底面','离底 '+v+' 厘米','长 9 厘米','宽 6 厘米',
      '纸片只在高度方向移动。每个水平位置都沿长边占 9 厘米，沿宽边占 6 厘米，高 4 厘米不参与截面尺寸。'];
  },'与底面平行的截面和底面全等，用 9 厘米 × 6 厘米的长方形。','厘米','离底');
  move('math.bnu-four-upper-roll-face','星星滚到哪一面？','从侧面看，方块向右滚。每次都绕右下角翻过一个直角。左右拖动星星。',30,0,180,5,t=>{
    const full=Math.floor(t/90),a=t%90,w=48,P=[91+full*w,112],O=rotate(addV(P,[-24,-24]),P,a);
    const g=l(32,113,206,113,ink,2.3)+r(4,j=>l(43+j*w,114,43+j*w,120,muted,1.3))+
      at(...O,sq(-24,-24,48,mint,ink,1.8)+l(-23,-23,23,-23,ochre,3)+star([0,-14],8),1,t)+
      mark(P,ochre,4);
    return [spinSurface(g),t+'°','已翻 '+full+' 次',a?'正在翻滚':['星星朝上','星星朝右','星星朝下'][full],'每次 90°',
      '星号靠近带颜色的那条边，表示该面。'+(a?'翻滚中方块绕接地棱转动。':['最初有星星的面朝上。','第一次翻完，上面转到右侧。','第二次翻完，有星星的右侧面贴地。'][full])];
  },'向右翻两个直角，原来的上面朝下。','°','滚动角');
  const rowBox=(id,title,q,size,why,units='厘米')=>move(id,title,q,1,0,size[2],1,n=>{
    const [a,z,h]=size,cam=blockWorld(size);
    const g=cam.skeleton(size)+ground(cam,size)+
      (n?cam.box([a,z,n],O3,{grid:[a,z,n],paperGrid:'#407e865e'}):'');
    return [g,'底面 '+a+' × '+z,'高度 '+n+units,'每层 '+a*z+' 格','体积 '+a*z*n,
      '底面有 '+a+'×'+z+'＝'+a*z+' 个单位方格。铺到第 '+n+' 层共 '+a*z*n+' 个单位立方体，体积为 '+a*z*n+' 立方'+units+'。'];
  },why,units,'当前高度');
  rowBox('math.cuboid-layered-volume','七乘四的底面铺到三层','长 7 厘米，宽 4 厘米。每层高 1 厘米，拖动查看体积怎样积累。',[7,4,3],'7×4×3＝84 立方厘米。');
  rowBox('math.bnu-five-lower-load-bins','运输箱的内部空间能容纳多少？','只看内尺寸 12、8、6 分米，按立方分米逐层装满。',[12,8,6],'12×8×6＝576 立方分米。','分米');
  rowBox('math.bnu-five-lower-cubic-chain','每个方向十个方块，共有多少个？','一层排成十行十列，每块边长 1 厘米。向上叠满 10 层。',[10,10,10],'每层 100 块，10 层共 1000 块。');
  move('math.cuboid-volume-interior-dimensions-capacity','算容积该量箱内还是箱外？','分别查看外框 12、10、8 分米和内部空间 11、9、7 分米。滑动将外壳的一部分隐去。',0,0,1,1,k=>{
    const size=[12,10,8],inner=[11,9,7],cm=blockWorld(size),s=k?inner:size;
    return [k?cm.box(inner,[.5,.5,.5])+cm.skeleton(size):cm.box(size),
      k?'内部空间':'外边界',dimText(s),'单位 分米',volume(s)+' 立方分米',
      k?'水能占据内部空间。三项都选内尺寸，计算 11×9×7＝693 立方分米。':'外尺寸乘积包含箱壁材料，无法直接表示盛水的内部空间。'];
  },'用内长 11、内宽 9、内高 7 分米计算容积。','','内部视图');
  // Six panels remain rigid. The cover has a second hinge, so its
  // direction in space turns twice as far as the first side panel.
  const foldPanels=(angle,opts={})=>{
    const {size=[1,1,1],cover=true,sides=[0,1,2,3,4,5],marked=[],colour=gold,join=false,extra=false,
      yaw=30,pitch=27,shadow=false}=opts;
    const [w,d,h]=size,c=h*cos(angle),s=h*sin(angle);
    const A=[0,0,0],B=[w,0,0],C=[w,d,0],D=[0,d,0];
    const a=[-c,0,s],b=[w+c,0,s],e=[w+c+w*cos(2*angle),0,s+w*sin(2*angle)];
    const far=P=>plus3(P,[0,d,0]);
    const east=P=>plus3(P,[w,0,0]);
    const up=[0,d+c,s],down=[0,-c,s];
    const faces=[[A,D,far(a),a],[A,B,C,D],[B,b,far(b),C],[b,e,far(e),far(b)],[D,C,east(up),up],[A,B,east(down),down]];
    const active=sides.filter(j=>cover||j!==3);
    const cols=['#9ed7d2','#c4e6f4','#6db3b4','#8cb9db','#f3c69f','#fbe0b8'];
    const tilt=angle/90;
    const cam=world(active.flatMap(j=>faces[j]),{w:152,h:106,x:258,y:78,yaw:yaw*tilt,pitch:90*(1-tilt)+tilt*pitch});
    const plain=[
      [[-h,0,0],A,D,[-h,d,0]],faces[1],[B,[w+h,0,0],[w+h,d,0],C],
      [[w+h,0,0],[2*w+h,0,0],[2*w+h,d,0],[w+h,d,0]],
      [D,C,[w,d+h,0],[0,d+h,0]],[A,B,[w,-h,0],[0,-h,0]]
    ];
    const flat=world(active.flatMap(j=>plain[j]),{w:138,h:101,x:90,y:78,yaw:0,pitch:90});
    const color=j=>marked.includes(j)?colour:cols[j];
    const plan=active.map(j=>{
      const q=plain[j],O=flat.project(flat.center(q)),points=q.map(flat.project),tag=opts.labels?.[j]??'';
      const width=distance(points[0],points[1]);
      return flat.panel(q,color(j),ink,1.2)+(tag?txt(O[0],O[1]+4,tag,width-3,ink,13):'');
    }).join('');
    let live=cam.sorted(active.map(j=>{
      const q=faces[j],c=color(j)+(marked.includes(j)?'ef':'ab');
      return [cam.depth(cam.center(q)),cam.panel(q,c,marked.includes(j)?ochre:faceLines,1.45)];
    }));
    if(join){
      live+=cam.segment(C,east(up),red,3.5)+cam.segment(C,far(b),blue,2.3)+mark(cam.project(C),ink,4);
    }
    const sticker=extra?[[0,3],[0,2],[0,0],[2,2],[2,0],[3,2],[3,0]].map(([j,u])=>{
      const p=plain[j],P=flat.project(p[u]),Q=flat.project(p[(u+1)%4]),O=flat.project(flat.center(p));
      const normal=times(unit(O,mix(P,Q)),4.1);
      return polygon([P,Q,addV(mix(Q,P,.15),normal),addV(mix(P,Q,.15),normal)],warm,ochre,1);
    }).join(''):'';
    const seam=join?flat.segment(C,[w,d+h,0],red,3.5)+flat.segment(C,[w+h,d,0],blue,2.3)+mark(flat.project(C),ink,4):'';
    return frame(9,9,342,138)+plan+sticker+seam+arrow([160,78],[177,78],muted)+spinSurface(live,90);
  };
  const foldDemo=(id,title,task,opts,steps,proof,start=40)=>travel(id,title,
    task+' 左边是纸样，左右拖动右图折起或展开。','折起角度',0,90,start,v=>[
      foldPanels(v,opts),v+'°。'+(v===0?steps[0]:v===90?steps[2]:steps[1]),proof
    ],'°',5);
  foldDemo('math.rectangular-prism-net-opposite','找出与 B 面相对的纸片','按图中 A、B、C、D 排列，E、F 接在 B 的上下方。金色突出 B 和 D。',
    {labels:'ABCDEF',marked:[1,3]},
    ['B 与 A、C、E、F 都直接共边。','保持 B 不动，D 跟着 C 翻过来，观察两个金色面。','A、C 相对，E、F 相对。B 和 D 也平行相对，不共用棱。'],
    '与 B 相对的是 D。',60);
  foldDemo('math.opposite-face-pair-sum','相对面上的数都要凑成七','横排 2、1、5、□，上下接 3 和 4。把 1 作为不动的底面，注意盖住它的是哪格。',
    {labels:['2','1','5','□','3','4'],marked:[1,3]},
    ['2 和 5 在 1 的左右，3 与 4 在 1 的上下。','横排第 4 格绕两道折痕转动。','方框与 1 相对。其他两对为 2、5 与 3、4，都能相加得 7。'],
    '□ 与 1 相对，7−1＝6，应填 6。',65);
  foldDemo('math.bnu-seven-upper-close','横排四格，哪一格与甲相对？','先找到甲和丙之间的乙，把乙固定在底部。',
    {labels:'甲乙丙丁上下',marked:[0,2]},
    ['甲、丙在乙的两侧，各连着乙的一条边。','两张金色面同时绕乙的两侧向上转。','甲、丙隔着盒子相望。乙、丁也形成一对相对面。'],
    '横排四格围成一圈，甲与丙相对。');
  foldDemo('math.pep3a-fold-flat','梅兰竹菊合围后谁对着梅？','只看盒子侧面。金色两面中间隔着兰。',
    {labels:'梅兰竹菊',sides:[0,1,2,3],marked:[0,2]},
    ['保持兰面不动，左边是梅，右边是竹。','这四片展开时是一条直带，合围后首尾也会相接。','梅与兰、菊相邻，竹隔在对面。'],
    '四个侧面围成一圈，梅与竹相对。');
  foldDemo('math.bnu-five-lower-letter-fold','三格纸条两端同时折起','只取 A、B、C 三格，以 B 为底。',
    {labels:'ABC',sides:[0,1,2],marked:[0,2]},
    ['A 和 C 分别接在 B 的左右两边。','A、C 与 B 的公共边保留，两端逐渐靠近直立。','折成两个直角时，A、C 都竖直并且相互平行。'],
    '与 B 相接的两个端面 A 和 C 相对。');
  foldDemo('math.align-printed-edge-marks-from-the-same-corner-when-folding-a-cube-net','同时折起北面和东面，两条彩边在哪里相遇？','底面 U 固定，红色是 N 的右边，蓝色是 E 的上边。两线从同一个黑点出发。',
    {labels:['','U','E','','N'],sides:[1,2,4],join:true,yaw:48},
    ['红蓝两条边共享底面右上角。','共同端点不动，远端逐渐靠近。','两条边重合成一条棱，从共同端点出发的相同位置能够接齐。'],
    '两边折后成为同一条棱，靠近 U 的端点仍是同一个顶点。');
  foldDemo('math.track-face-adjacency-when-opening-and-refolding-a-box','保留的折边会变成什么？','金色两块共用一整条边。转动其中一片，观察共同的线段。',
    {size:[4,3,2],sides:[0,1],marked:[0,1],labels:['侧','底']},
    ['两片在同一平面，连接线段未被剪开。','夹角发生变化，两片的共同线段没有分开。','连接处成为一条棱，两面一直相邻。'],
    '未剪断的折边仍是两面共同的棱。');
  foldDemo('math.bnu-three-lower-net-mix','六张全等正方形合成什么盒？','给六张大小相同的正方形编号，折到直角看它们能否封住六个方向。',
    {labels:'123456'},
    ['六张大小一样的正方形组成连通纸样。','四个面逐渐立起，最后一张逐渐翻到顶部。','六面正好封闭，长、宽、高都等于原来一格的边长。'],
    '由六个全等正方形围成的这种盒子是正方体。');
  foldDemo('math.bnu-three-lower-flap-ignore','展开封闭纸盒，怎样清点六个面？','金色是底和盖，其余四面围成一圈。不计粘贴用的小纸片。',
    {size:[4,3,2],labels:['左','底','右','盖','后','前'],marked:[1,3]},
    ['纸样中有两张底、盖片和四张侧片。','四周各一面，底盖另成一对。','封好后上下一对、前后一对、左右一对，共六面。'],
    '2 个底面和 4 个侧面，合计 6 个面。');
  foldDemo('math.cuboid-surface-select-exposed-faces','无盖盒的五个面怎么围合？','保留一张底板和四周的侧板，顶部不再另接纸片。',
    {size:[5,3,2],labels:['左','底','右','','后','前'],cover:false,marked:[1]},
    ['底是长乘宽，左右连两块宽乘高，前后连两块长乘高。','四条底边都保留着相连的侧板。','上方开口，只有一个底和四个侧面。'],
    '还需要两个长×高的面和两个宽×高的面。');
  foldDemo('math.distinguish-carton-measures','给封闭纸箱贴纸，要把哪些部分算进去？','从展开图看外面，贴纸只铺在外表面上。',
    {size:[5,3,2],labels:'123456'},
    ['纸样里六个矩形各代表一个外表面。','折叠改变角度，不改变每一面的面积。','六面都要贴满，形状不同的三对矩形都应计算。'],
    '要把六个面的面积相加，求纸箱的外表面积。');
  foldDemo('math.distinguish-glue-tabs','七个小纸舌会变成七个新面吗？','纸样边缘另画出七个粘贴小纸舌，右图只画形成盒面的正方形。',
    {labels:'123456',extra:true},
    ['只给大正方形编号。小纸舌附着在纸样边缘。','小纸舌用于粘接，折好后不独立占据盒面。','成品的六个方向各由一张正方形盖住。'],
    '正方体盒面仍是 6 个，不把七个小纸舌加进面数。');
  foldDemo('math.bnu-seven-upper-hidden','乙丙丁戊都与甲相邻，己面在哪里？','依据四个相邻面排出一种可能的纸样。只关注甲、己是否共边。',
    {labels:'乙甲丙己丁戊',marked:[1,3]},
    ['甲周围四条边都已有相邻面。','四个相邻面逐渐围起甲，剩余一片往上合。','己面与甲面相隔一层空间，没有公共棱。'],
    '甲的四个邻面已经找齐，剩下的己与甲相对。');
  foldDemo('math.compare-opposite-corner-surface-paths-on-three-two-face-box-nets','两片矩形展开后怎样合并尺寸？','长度 6 的公共棱保持不变。两边横向宽度分别为 2 和 3。',
    {size:[3,6,2],sides:[0,1],labels:['2','3']},
    ['横向宽度为 2＋3＝5，另一方向仍是 6。','公共棱方向的长度始终是 6。','两个相邻面共用长度为 6 的棱，展开只合并另一方向。'],
    '展开矩形两边为 5 和 6。',90);
  foldDemo('math.bnu-five-lower-net-pairs','哪些矩形是长乘高？','用一个长宽高各异的样盒，金色表示与长边相连的两块侧板。',
    {size:[5,3,2],labels:['左','底','右','盖','后','前'],marked:[4,5]},
    ['金色两片的横边是长方体的长，另一条边是高。','前后两片一起立起，尺寸不变。','长乘高对应前后两个相对的面。'],
    '由长与高围成的长方形有 2 个。');
  move('math.net-folding-overlap-versus-six-squares','六格直条能封住上下口吗？','按同一方向逐格围，顶视图只画侧面的位置。上方六格记录已折到第几面。',3,1,6,1,n=>{
    const a=[[82,60],[154,60],[154,129],[82,129]];
    return [r(6,j=>tap(0,j+1,tile(23+j*32,22,31,23,j+1,j>=n?ice:j>=4?rose:mint)))+
      polygon(a,ice,smoke,1.5)+r(n,j=>seg(a[j%4],a[(j+1)%4],j>=4?red:teal,j>=4?4:9))+
      txt(118,99,'未封口',62,ink,13),
      '围了 '+n+' 格','侧面 '+Math.min(4,n)+' 个','重合 '+Math.max(0,n-4)+' 格','上下还空着',
      n<=4?'所有平行折痕方向都相同，直条只能绕成一圈侧面。':'第 5 格回到了第 1 格的位置。红色表示重合，仍然没有上下两片盖。'];
  },'直条所有折痕都平行，折到第 5 格开始重叠，没有伸出去封住上下口的面。','格','已围');
  const edgeAxis=j=>j<8?j%2:2;
  const vertexDiagram=(size,axis,showAll=false)=>{
    const cam=blockWorld(size,{yaw:26,pitch:25});
    const O=cam.project([size[0],0,0]),P=cam.project([0,0,0]),Q=cam.project([size[0],size[1],0]),U=cam.project([size[0],0,size[2]]);
    return cam.box(size,O3,{colours:j=>faceTones[j]+'6c'})+cam.skeleton(size)+[P,Q,U].map((point,j)=>
      showAll?seg(O,point,axisTones[j],5.3):tap(0,j,seg(O,point,axisTones[j],j===axis?5.3:2.1))).join('')+mark(O,ink,5);
  };
  inspect('math.cuboid-edge-lengths-by-parallel-groups','从同一个顶点伸出哪三条棱？','点一条彩色棱或切换方向。三条线共有黑色起点，图中角度受视角影响。',['长','宽','高'],k=>[
    vertexDiagram([6,4,3],k),axisCodes[k]+'方向',['左右延伸','前后延伸','竖直延伸'][k],'共同起点','两两垂直',
    ['沿蓝色棱量出长度。','沿绿色棱量出前后的宽度。','沿橙色棱量出高度。'][k]+'三条棱分别代表三个互相垂直的测量方向。'
  ],'长方体同一顶点的三条棱给出长、宽、高。');
  inspect('math.same-cuboid-volume-compare-surface-by-dimensions','八个方块换摆法，表面积会一样吗？','每个小方块棱长为 1 厘米。比较两个长方体，包含底面。',['2 × 2 × 2','4 × 2 × 1'],k=>{
    const a=k?[4,2,1]:[2,2,2];
    return [solid(a,{ratio:36,grid:a,paperGrid:faceLines}),dimText(a),'共 8 个方块','体积 8 cm³','表面积 '+surface(a)+' cm²',
      '两个模型都有 8 块。'+(k?'上下面各 8 格，前后面各 4 格，左右面各 2 格，共 28 格。':'六个面各 4 格，共 24 格。')];
  },'体积相同，都是 8 立方厘米。表面积分别为 24 和 28 平方厘米。');
  const dyeCounts=(n,i,j,k)=>[i,j,k].filter(v=>!v||v===n-1).length;
  move('math.count-painted-cubes-by-corners-edges-faces-and-interior','逐层找恰有两面染色的小块','4 × 4 × 4 的大正方体六面涂色。左图选一层，右侧俯视这一层，橙色表示恰好涂了两面。',1,1,4,1,v=>{
    const s=[4,4,4],cam=blockWorld(s,{x:66,w:87,h:102});
    const target=k=>sum(count3(4,4,1,(i,j)=>+(dyeCounts(4,i,j,k)===2)));
    const layer=dyeCounts.bind(null,4);
    const g=cam.skeleton(s)+cam.box([4,4,1],[0,0,v-1],{grid:[4,4,1]})+
      grid(126,33,23,4,4,(x,y,u)=>{
        const i=u%4,j=3-Math.floor(u/4),n=layer(i,j,v-1);
        return tile(x,y,23,23,n,n===2?gold:n===3?rose:ice,ink,12);
      });
    return [g,'第 '+v+' 层','格内为染色面数','本层 '+target(v-1)+' 块','累计 '+sum(rangeN(v).map(target))+' 块',
      v===1||v===4?'顶层或底层的四个角涂了三面。每条边中间的 2 块才恰好涂了两面，本层共 8 块。':'中间层只有四个角所在的小块恰好涂了两面，每层 4 块。'];
  },'分层相加为 8＋4＋4＋8＝24 块。也可数 12 条棱，每条去掉两个端点后有 2 块。','层','自下而上');
  move('math.count-the-two-exposed-or-hidden-contact-faces-when-cutting-or-joining-blocks','把长方体切开，多了几个新面？','在长 12 厘米的中间切开，切面与长边垂直。左右两半分开查看，橙色新面一左一右。',1,0,5,.25,n=>{
    const s=[6,3,4],view=blockWorld([17,3,4],{yaw:32,pitch:24});
    const shape=(base,side)=>view.box(s,base,{colours:j=>j===side&&n?gold:faceTones[j]+'80',transparent:true});
    return [spinSurface(shape([8.5+n/2,0,0],3)+shape([(5-n)/2,0,0],1),5),
      '截面 3 × 4',n?'新增两个面':'切口合拢','每面 12 cm²',n?'多 24 cm²':'外表未增加',
      n?'每块得到一个新的长方形切面，面积为 3×4＝12 平方厘米。间隔大小不改变这两块材料的表面积。':'贴合时切口还在内部，不算作组合体的外表。'];
  },'新露出的面积为 2×3×4＝24 平方厘米。','厘米','分开距离');
  move('math.face-edge-vertex','一枚圆点贴一个顶点','按下层、上层的顺序贴标记。框架中的虚线部分也有顶点。',4,0,8,1,n=>{
    const size=[6,4,3],cam=blockWorld(size),pts=cubeCorners(size).map(cam.project);
    return [cam.skeleton(size)+pts.map((P,j)=>tap(0,j+1,d(...P,6,j>=n?ice:j<4?gold:teal,ink,1.25))).join(''),
      '上层 '+Math.max(0,n-4)+' 点','下层 '+Math.min(4,n)+' 点','共 '+n+' 点','余 '+(8-n)+' 点',
      '每条竖棱有两个端点。底面四角共 4 个点，顶面四角也有 4 个点，不能漏掉后方的点。'];
  },'4＋4＝8 个顶点，贴 8 枚。','枚','已贴');
  inspect('math.bnu-five-lower-box-purpose','同样直立，哪个茶盒更省桌面？','示例甲为 4 × 3 × 6，乙为 5 × 3 × 4，尺寸单位相同。保持比例，切换到俯视。',['斜着看','看底面'],k=>[
    r(2,j=>{const s=j?[5,3,4]:[4,3,6];
      return solid(s,{x:65+106*j,y:69,yaw:k?0:23,pitch:k?90:21,ratio:15,grid:k?s:null})+
        txt(65+106*j,137,j?'乙':'甲',70);}),
    '占地比较','甲 4 × 3','乙 5 × 3',k?'12 ＜ 15':'看桌面接触处',
    k?'俯视图中甲底面积 12，乙底面积 15。甲虽然较高，却占地更少。':'直立的茶盒只用底面接触桌面，高度并不决定占地面积。'
  ],'按指定的直立方向比较两只茶盒的底面积。');
  const pairedAreas=(id,title,dim,why)=>{
    const [x,y,z]=dim,a=[x*z,y*z,x*y];
    inspect(id,title,'每个标数的单位是平方厘米。先看标出的三个面，再把盒子转向另一侧，配齐三组。',['正面三片','相对三片','合计'],k=>{
      const g=solid(dim,{yaw:k===1?210:30,pitch:k===1?-23:23,hit:(j,g,quad,P)=>{
        const amt=a[j<4?j%2:2];
        return g+txt(P[0],P[1]+5,amt,35,ink,14);
      }});
      return [g,k===2?'三对相对面':'三个可见面','前后各 '+a[0],'左右各 '+a[1],'上下各 '+a[2],
        k===2?'三种面积之和为 '+sum(a)+' 平方厘米。每种都有两片，共 '+surface(dim)+' 平方厘米。':'当前三个面面积分别为 '+a.join('、')+' 平方厘米。每个面的对面都与它全等。'];
    },why);
  };
  pairedAreas('math.bnu-five-lower-paired-area','看见二十四、十二、十八，背后还有什么？',[6,3,4],'（24＋12＋18）×2＝108 平方厘米。');
  pairedAreas('math.cuboid-corner-half-area','十二、二十、十五各出现几次？',[4,5,3],'（12＋20＋15）×2＝94 平方厘米。');
  const connected=(id,n,desk,why)=>move(id,desk?'桌上的三块方块露出几个面？':'两块方块贴合后要扣几个面？',
    '改变相邻方块之间的间隙。'+(desk?'不计朝下贴着桌面的面。':'连底面也计入外表。'),.4,0,1,.1,gap=>{
      const size=[2*n-1,1,1],cam=blockWorld(size,{yaw:25,pitch:26,w:172});
      const touches=gap===0?(n-1)*2:0,flat=desk?n:0;
      const g=(desk?ground(cam,size):'')+cubes(cam,rangeN(n).map(j=>[[(1+gap)*j+(n-1)*(1-gap)/2,0,0],side=>side===1&&j<n-1&&gap?gold:faceTones[side]]));
      return [spinSurface(g,1),n+' 块共 '+6*n+' 面','贴合扣 '+touches+' 面','底部扣 '+flat+' 面','露出 '+(6*n-touches-flat)+' 面',
        gap?'分开时，面对面的方块侧面仍然露在外面。拖到间隙 0。':'共有 '+(n-1)+' 处贴合，每处使两个面藏入内部。'+(desk?'还要去掉与桌面接触的 3 个底面。':'底面也属于外表。')];
    },why,'格','间隙');
  connected('math.bnu-five-lower-table-skin',3,true,'3×6−2×2−3＝11 个面。');
  connected('math.bnu-six-upper-exposed-blocks',2,false,'2×6−2＝10 个小正方形面。');
  move('math.bnu-five-lower-pack-plan','四本书整齐叠起来有多厚？','每本长 18、宽 12、厚 2 厘米。保持书的方向，逐本往上叠。',1,1,4,1,n=>{
    const size=[18,12,8],cam=blockWorld(size,{pitch:16,yaw:32});
    return [cam.skeleton(size)+cubes(cam,rangeN(n).map(j=>[[0,0,j*2],i=>i===4?tints[j]:i===0?shades[j]:chalk]),[18,12,2]),
      n+' 本书','长 18 厘米','宽 12 厘米','厚 '+2*n+' 厘米',
      '长、宽不随叠放改变，上下方向每增加一本就增加 2 厘米。当前厚度 '+2*n+' 厘米。'];
  },'2×4＝8 厘米。','本','已叠');
  inspect('math.bnu-five-lower-sides-total','两块相邻纸板各自还缺哪块？','两张纸板的公共边长 8 厘米，另一边各长 6 和 5 厘米。按相对面配对。',['已有两面','配 8 × 6','再配 8 × 5'],k=>[
    r(2,j=>{const h=j?45:54,y=j?89:26;
      return tile(26,y,83,h,j?'8 × 5':'8 × 6',tints[j])+
        (k>j?tile(125,y,83,h,j?'40':'48',tints[j]):b(125,y,83,h,ice,4,smoke,1));}),
    '左已有，右补齐','新增 '+k+' 片','单位 cm²','共补 '+[0,48,88][k],
    k===2?'只配这两张对应的相对面。补 48 和 40 平方厘米，共 88 平方厘米。':k?'面积 8×6＝48 的一片与第一张全等。':'右边两个空位表示与已有两面分别相对的纸板。'
  ],'8×6＋8×5＝88 平方厘米。');
  inspect('math.cuboid-panel-inventory','封闭盒子还少哪种板？','按盒面尺寸分三对。每类都应有两块，检查已备的五块纸板。',['已备纸板','检查缺口','补齐'],k=>[
    r(3,j=>r(2,i=>{
      const missed=j===2&&i===1;
      return tile(29+i*91,24+j*36,89,34,missed&&k<2?k?'缺一片':'空位':['8 × 5','8 × 3','5 × 3'][j],missed?[ice,rose,gold][k]:tints[j]);
    })),
    k===2?'六面齐全':'已备 5 张','上下 2 张','前后 2 张',k===2?'左右 2 张':'左右 1 张',
    k===2?'加上第二张 5 × 3 厘米板，三对都已经完整。':'上下两面和前后两面都配齐了，还差一张与已有侧板全等的纸板。'
  ],'还缺一张 5 厘米 × 3 厘米的纸板。');
  move('math.open-tank-inner-measures','敞口水箱，壁厚要扣几次？','外长 8、宽 6、高 5 分米。底板和四壁各厚 1 分米，虚线外框表示外尺寸。逐层填满蓝色空间。',2,0,4,1,v=>{
    const size=[8,6,5],cam=blockWorld(size);
    return [cam.skeleton(size)+cam.box([8,6,1],O3,{colours:()=>warm})+
      cam.panel([[1,1,1],[7,1,1],[7,5,1],[1,5,1]],sky,blue,1.6)+
      (v?cam.box([6,4,v],[1,1,1],{grid:[1,1,v],colours:i=>i===4?sky:blue}):'')+
      cam.panel([[1,1,5],[7,1,5],[7,5,5],[1,5,5]],'#ffffff14',blue,1.3),
      '内底 6 × 4','内高 4 分米','已装 '+v+' 层','当前 '+24*v+' 升',
      '长和宽各扣两侧壁厚，高只扣底板厚度。每升高 1 分米增加 24 升，装满需要 4 层。'];
  },'内尺寸为 6 × 4 × 4 分米，最大容积 96 立方分米，即 96 升。','分米','水深');
  move('math.package-grid-layout','十二只小盒沿三个方向怎样排？','每只 6 × 4 × 2 厘米，先排成行，再铺成层，最后向上叠两层。',1,1,4,1,n=>{
    const shape=[[1,1,1],[2,1,1],[2,3,1],[2,3,2]][n-1],size=[6,4,2],ext=shape.map((m,i)=>size[i]*m);
    const cam=blockWorld([12,12,4],{pitch:26,yaw:27});
    return [cam.skeleton([12,12,4])+cubes(cam,count3(...shape,(i,j,k)=>[[i*6,j*4,k*2],k?faceTones:[sky,pool,sky,sky,'#a2d6de']]),size),
      volume(shape)+' 只盒','长 '+ext[0]+' 厘米','宽 '+ext[1]+' 厘米','高 '+ext[2]+' 厘米',
      '沿长 '+shape[0]+' 只，沿宽 '+shape[1]+' 行，向上 '+shape[2]+' 层。当前占据 '+dimText(ext)+' 厘米的空间。'];
  },'长 6×2＝12，宽 4×3＝12，高 2×2＝4。外箱尺寸为 12 × 12 × 4 厘米。','步','装箱');
  move('math.added-cube-hidden-contact','添一块，为什么表面积只多四？','每处贴合使新、旧方块各有一个面不再外露。局部示意中，金色面属于新增方块。',1,1,3,1,n=>{
    const points=[[0,1,1],[1,2,1],[1,1,0]],cam=blockWorld([2,3,2]);
    const plus=6-2*n;
    return [cubes(cam,[...points.slice(0,n).map(P=>[P]),[[1,1,1],()=>gold]]),
      n+' 处贴合','新增 6 面','扣去 '+n*2+' 面','变为 '+(28+plus)+' cm²',
      '原面积 28 平方厘米，增加 6 个单位面后因贴合减少 '+2*n+' 个，净增 '+plus+' 个。'+(plus===4?'与题中 32 平方厘米一致。':'与题目不符。')];
  },'6−（32−28）＝2，每处贴合少两个面，所以只有 1 处贴合。','处','假设贴合');
  inspect('math.square-face-missing-edge','还差一条棱才能围出正方形吗？','已知两条棱长 3 和 7 厘米。试换第三条，金色标出相等棱围成的面。',['3 厘米','5 厘米','7 厘米'],k=>{
    const n=[3,5,7][k],size=[7,3,n],ids=k===0?[1,3]:k===2?[0,2]:[];
    return [solid(size,{yaw:k===0?46:23,colours:tintFaces(ids)}),dimText(size),'第三棱 '+n,k===0?'3 × 3':k===2?'7 × 7':'三条不同',k===1?'无正方形':'有正方形',
      k===1?'三条尺寸都不同，任意两条都不能作同一正方形的邻边。':'第三条与已有的 '+n+' 厘米棱相等，得到一对面积为 '+n*n+' 平方厘米的正方形面。'];
  },'第三条必须等于 3 或 7 厘米，两个值都能成立。');
  inspect('math.corner-face-triple','三张面有共同顶点吗？','在透明盒上选一组三个面。先排除含有相对面的组合，再找三面共同点。',['上左下','前左下','右前后'],k=>{
    const size=[5,4,3],ids=[[4,3,5],[0,3,5],[1,0,2]][k];
    const cam=blockWorld(size,{yaw:k===2?38:-35,pitch:-21});
    const shared=faces3[ids[0]].filter(i=>ids.every(j=>faces3[j].includes(i)));
    return [cam.box(size,O3,{transparent:true,colours:j=>ids.includes(j)?faceTones[j]+'b5':'#ecf4fa30'})+
      shared.map(i=>d(...cam.project(cubeCorners(size)[i]),6,gold,ink,2)).join(''),
      ids.map(j=>faceCodes[j]).join('、'),k===1?'两两相邻':'含相对面','公共点 '+shared.length+' 个',k===1?'金点标出':'没有交点',
      ['上面与下面相对，它们不可能共用一个顶点。','前面和左面共用一条竖棱，下端点也在下面。','前面与后面相对，三面不可能有共同顶点。'][k]];
  },'前、左、下三个面相交于同一个顶点。');
  move('math.tied-box-height-change','加高三厘米，两圈绳各增加几段？','示意盒原长、宽、高取 8、5、3 厘米。蓝绳绕长和高，绿绳绕宽和高。绳结不变。',1,0,3,.5,v=>{
    const h=3+v,cam=blockWorld([8,5,6]),size=[8,5,h];
    const loop=(P,Q,c)=>{
      const R=plus3(Q,[0,0,h]),S=plus3(P,[0,0,h]);
      return wire([P,Q,R,S,P].map(cam.project),c,2.5)+[P,Q].map(X=>v?cam.segment(plus3(X,[0,0,3]),plus3(X,[0,0,h]),orange,3.8):'').join('');
    };
    return [cam.box(size,O3,{transparent:true,colours:()=>sky+'66'})+loop([0,2.5,0],[8,2.5,0],blue)+loop([4,0,0],[4,5,0],jade),
      '增高 '+v+' 厘米','蓝绳多 '+2*v,'绿绳多 '+2*v,'共多 '+4*v+' 厘米',
      '每圈有两段竖直绳，横向长度不变。橙色表示四段新增量，共 '+4*v+' 厘米。'];
  },'两圈一共四段随高度增加，4×3＝12 厘米。','厘米','增高');
  move('math.net-side-seam','四个侧面的横边怎样排列？','底面长 8、宽 3 厘米。从宽边出发，沿底面顺次走一圈。下面是相应的侧带。',1,1,4,1,n=>{
    const points=[[59,79],[59,34],[179,34],[179,79]],lengths=[3,8,3,8];
    return [polygon(points,ice,smoke,1.7)+r(n,j=>seg(points[j],points[(j+1)%4],shades[j],4))+
      splitBar(25,98,186,32,lengths,lengths.map((_,i)=>i<n?tints[i]:ice),lengths.map((q,i)=>i<n?q:'')),
      '第 '+n+' 个面','横边 '+lengths[n-1]+' 厘米','从 3 起步',lengths.slice(0,n).join('、'),
      '展开的侧带宽度对应底面四条边。相邻的边在长和宽之间交替，第 '+n+' 条是 '+lengths[n-1]+' 厘米。'];
  },'底面四边依次为 3、8、3、8，后三块的横边依次为 8、3、8 厘米。','个','走到');
  move('math.painted-core-side','八个无色小块外面还要补几层？','橙色表示从未接触外表面的内核。拖动假设的每棱方块数，找出内核恰好 8 块的模型。',3,3,6,1,n=>{
    const size=[n,n,n],cam=blockWorld(size),k=n-2;
    return [cam.skeleton(size)+cam.box([k,k,k],[1,1,1],{grid:[k,k,k],paperGrid:ochre,colours:()=>gold})+
      r(3,j=>r(n-1,i=>mark(cam.project(times3(axes3[j],i+1)),teal,2.6))),
      '原棱 '+n+' 块','内棱 '+k+' 块','内核 '+k**3+' 块',n===4?'符合 8 块':'继续调整',
      '与外表面接触的方块都带色。每个方向两端各减 1 块，内核棱长是 '+k+' 块，共 '+k**3+' 块。'];
  },'内核 8＝2×2×2，原棱每端各补 1 块，有 4 块。','块','每棱');
  move('math.cube-face-colour-assignments','六个面等可能，怎样让红色更常出现？','左右拖动改变红色面数。两种颜色都要用。展开图每一格代表一个面。',3,1,5,1,n=>{
    const coords=[[0,1],[1,1],[2,1],[3,1],[1,0],[1,2]];
    return [coords.map(([x,y],j)=>{const g=tile(45+x*37,22+y*37,37,37,j<n?'红':'蓝',j<n?rose:sky,j<n?red:blue);
      return j<5?tap(0,j+1,g):g;}).join(''),
      n+' 红 '+(6-n)+' 蓝','红 '+fraction(n,6),'蓝 '+fraction(6-n,6),n===3?'机会相等':n>3?'红的机会大':'蓝的机会大',
      '各面朝上的机会相同。红面 '+n+' 个，蓝面 '+(6-n)+' 个。'+(n>3?'红面数较多，所以红面朝上的机会较大。':'要使红面机会更大，红面数需超过蓝面数。')];
  },'给出的三种方案中，4 个红面、2 个蓝面符合条件。','个','红色面');
  inspect('math.two-frames-stock','两副框架各需要几根五厘米小棒？','加粗的蓝线是长度 5 厘米的棱，灰线表示 8 厘米。按方向分组计数。',['正方体','长方体','合计'],k=>{
    const build=(j,x,w)=>{
      const size=j?[8,5,5]:[5,5,5],cam=blockWorld(size,{x,w,h:k===2?82:100});
      return simpleEdges(cam,size,(i,A,B,front)=>seg(A,B,size[edgeAxis(i)]===5?blue:smoke,front?3:2,front?'':'4 3'));
    };
    return [k===2?build(0,60,80)+build(1,163,101):build(k,118,158),
      k===2?'合计':k?'8 × 5 × 5':'5 × 5 × 5','每方向 4 根',k===2?'12 ＋ 8':k?'两组长 5':'三组长 5',(k===2?20:k?8:12)+' 根',
      k===2?'12 根加 8 根，一共需要 20 根 5 厘米小棒。':k?'长方体中有两组每根长 5 厘米，另有 4 根长 8 厘米。':'正方体三个方向的 12 条棱都是 5 厘米。'];
  },'12＋2×4＝20 根。');
  move('math.distinguish-a-cuboid-corner-edge-sum-from-full-frame-length-before-ratio-sharing','三条棱共三十六厘米，宽占多少？','比例固定为 4∶3∶2。示意图只看长度之比。拖到三条棱合计 36 厘米。',3,1,6,1,v=>[
    vertexDiagram([4,3,2],1,true),
    '每份 '+v+' 厘米','总长 '+9*v+' 厘米','宽 '+3*v+' 厘米',v===4?'总量符合':'总量未对齐',
    '长宽高依次是 '+4*v+'、'+3*v+'、'+2*v+' 厘米。绿色棱是宽，始终占 9 份中的 3 份。'
  ],'份数合计 4＋3＋2＝9，每份 4 厘米，宽为 3×4＝12 厘米。','厘米','一份长度');
  const liquidBlue='#62c5db',surfaceBlue='#daf7f6',deepWater='#378ba6';
  const cup=(x,y,w,h,amount,total,opts={})=>{
    const {steps=10,show=true,fill=liquidBlue,baseLevel=null,upper=teal,handleOn=false,open=true,index=0}=opts;
    const scale=h/total,level=y-amount*scale,u=x-w/2,right=x+w/2;
    const glass=b(u,y-h,w,h,ice,3),water=amount>0?b(u+1,level,w-2,h*amount/total,fill,1):'';
    return glass+water+
      (baseLevel!==null&&amount>baseLevel?b(u+1,level,w-2,(amount-baseLevel)*scale,upper,1):'')+
      b(u+w*.13,y-h+5,w*.12,h-10,'#ffffff69',3)+
      (amount?l(u+2,level,right-2,level,deepWater,1.8):'')+
      wire([[u,y-h-4],[u,y],[right,y],[right,y-h-4]],ink,2.4)+
      (open?l(u-3,y-h-4,u+3,y-h-4,ink,2)+l(right-3,y-h-4,right+3,y-h-4,ink,2):l(u,y-h,right,y-h,ink,3))+
      (show?r(steps,j=>l(right-w*((j+1)%5?.16:.34),y-h*(j+1)/steps,right,y-h*(j+1)/steps,ink,1.25)):'')+
      (baseLevel!==null?dashedLine(u-5,y-baseLevel*scale,right+5,y-baseLevel*scale,ochre,1.7):'')+
      (handleOn?pointer([x,level],scale,index):'');
  };
  const vessel=(amount,total,step,col,showUnit='')=>{
    const n=total/step;
    return cup(122,128,75,94,amount,total,{steps:n,fill:col,handleOn:true})+
      r(n+1,j=>j&&j!==n&&j%Math.max(1,Math.floor(n/4))?'':txt(55,132-j*94/n,j*step+showUnit,52,ink,12));
  };
  inspect('math.select-a-calibrated-vessel-to-compare-liquid-volumes','高瓶的果汁一定更多吗？','比较相同一批果汁装在原瓶和同规格量杯中的情形。量杯数字是说明方法的示例。',['原瓶','换同规格量杯'],k=>[
    (k?cup(68,112,57,81,180,300)+cup(169,112,57,81,210,300):
      cup(68,112,41,88,180,205,{show:false,fill:gold})+cup(169,112,81,62,210,285,{show:false,fill:gold}))+
      stripLabels(k?['180 毫升','210 毫升']:['窄瓶','宽瓶'],135),
    k?'同单位':'比较原瓶',k?'左 180 毫升':'左侧液面高',k?'右 210 毫升':'右侧瓶身宽',k?'读数可比':'仅高度不足',
    k?'按相同刻度读出毫升数才能直接比较。示例中右边的 210 毫升反而更多。':'瓶的宽窄不同，液面较高不一定说明液体更多。'
  ],'用合适的带刻度量杯量出两份液体的毫升数，再比较。');
  move('math.relate-a-litre-to-millilitres-by-counting-equal-pours','每次一百毫升，要倒几次才到一升？','每格 100 毫升，1 升是 1000 毫升。通过滑条逐次倒入。',3,0,10,1,n=>[
    cup(117,129,83,103,n*100,1000)+r(6,i=>txt(48,133-i*20.6,i*200,46,ink,12))+
      txt(194,34,'1 升',45,jade,13),
    n+' 次',n*100+' 毫升',n/10+' 升',n===10?'刻度已到':'差 '+(10-n)+' 次',
    '已加入 '+n+' 个 100 毫升，合计 '+n*100+' 毫升。还差 '+(1000-100*n)+' 毫升达到 1 升刻度。'
  ],'1000÷100＝10 次。','次','倒入');
  const compareLevels=(id,title,q,lo,hi,max,first,second,why)=>inspect(id,title,q,['起始','变化后','比较差值'],k=>{
    const n=k?hi:lo;
    return [cup(76,114,62,88,lo,max,{fill:pool})+cup(166,114,62,88,n,max,{baseLevel:k===2?lo:null})+
      (k===2?dashedLine(45,114-88*lo/max,197,114-88*lo/max,ochre):'')+
      txt(76,135,lo+' 毫升',87,blue,13)+txt(166,135,n+' 毫升',87,jade,13),
      k?'加入后':'加入前','基准 '+lo+' 毫升','现为 '+n+' 毫升','相差 '+(n-lo)+' 毫升',
      k===0?first:k===1?second:'对齐两次读数的起点，新增的 '+(hi-lo)+' 毫升对应新物体的体积。'];
  },why);
  compareLevels('math.irregular-solid-volume-full-immersion-difference','物体的体积是量杯的末读数吗？','左边保留初始读数，右边显示同一量杯的后续记录。物体完全浸没，无水溢出。',65,92,100,
    '初始读数已经有 65 毫升。','完全浸没后读 92 毫升，其中仍包含原来的水。','92−65＝27 毫升，即 27 立方厘米。');
  compareLevels('math.immersion-tool-offset','网篮和模型一起测，怎样扣除网篮？','同一量杯水量不变。第一次仅网篮完全浸没，第二次加入模型完全浸没。左边保留第一次读数。',210,285,300,
    '210 毫升包括水和网篮占的空间。','285 毫升包括原来两者及模型占的空间。','保持网篮不变，285−210＝75 毫升，模型体积 75 立方厘米。');
  const twoStones=(id,title,q,lo,hi,unit,why)=>inspect(id,title,q,['最初','浸没后','只看上升量'],k=>{
    const delta=hi.map((a,i)=>a-lo[i]),line=k?hi:lo;
    return [r(2,j=>{
      const x=68+100*j,u=k===2?delta[j]:line[j];
      return cup(x,115,64,90,u,10,{baseLevel:k===1?lo[j]:null,fill:k===2?teal:pool})+
        txt(x,136,'甲乙'[j]+' '+u+unit,88,ink,13);
    }),k===2?'只比差值':k?'液面位置':'起始位置',
      '甲 '+(k===2?delta[0]:line[0])+unit,'乙 '+(k===2?delta[1]:line[1])+unit,k===2?(delta[0]>delta[1]?'甲升得多':'乙升得多'):'同规格杯',
      k===0?'两只杯子的形状和大小相同，先保留各自的起始读数。':k===1?'浸没后新增的绿色部分才表示升高的量，虚线为原水面。':'把升高部分移到底部对齐比较。甲升 '+delta[0]+unit+'，乙升 '+delta[1]+unit+'。'];
  },why);
  twoStones('math.volume-displacement-compare','相同水深，哪一块使液面升得更多？','同样的直筒杯，最初水深都是 5 厘米。石块完全浸没，均无溢出。',[5,5],[7,8],'厘米','甲升 2 厘米，乙升 3 厘米。乙的石块体积大。');
  twoStones('math.immersion-starting-mark','末读数更高，石子一定更大吗？','同样的等分直筒杯，甲最初在第 2 格，乙最初在第 5 格。浸没后无溢出。',[2,5],[7,9],'格','甲升 7−2＝5 格，乙升 9−5＝4 格。甲的石子体积较大。');
  move('math.upright-container-height-change-by-fixed-base','直槽液面升高，对应多少水？','底面积 45 平方厘米。只画增加的水层，每升高 1 厘米多出一个底面积乘 1 厘米的体积。',1,0,3,.1,v=>{
    const size=[9,5,3],cam=blockWorld(size,{pitch:18});
    return [cam.skeleton(size)+ground(cam,size)+
      (v?cam.box([9,5,v],O3,{colours:i=>i===4?pool:liquidBlue}):'')+pointer(cam.project([9,0,v]),cam.s*cos(18)),
      '底面积 45 cm²','升高 '+v+' cm','45 × '+v,fmt(45*v)+' cm³',
      '用示例底形表示 45 平方厘米。新增水层的高度 '+v+' 厘米，增加体积 '+fmt(45*v)+' 立方厘米。'];
  },'升高 2 厘米，增加 45×2＝90 立方厘米。','厘米','升高');
  const capHeight=f=>{
    let lo=0,hi=2;
    for(let i=0;i<22;i++){
      const h=(lo+hi)/2;
      if(h*h*(3-h)/4<f)lo=h;else hi=h;
    }
    return (lo+hi)/2;
  };
  move('math.bnu-five-lower-spill-water','满杯浸入小球，应该读哪一杯？','左边盛满，右边只收集溢水。改变球体浸没部分的体积，观察收集杯的读数。球与两杯大小不按同一比例。',0,0,23,1,v=>[
    cup(68,111,75,70,1,1,{show:false})+sphere([68,30+11*capHeight(v/23)],11,ochre)+
      (v?wire([[106,44],[119,44],[143,63]],liquidBlue,2.4):'')+
      cup(169,111,48,65,v,25,{steps:5})+stripLabels(['满杯','溢水 '+v+' mL'],133),
    '已浸 '+v+' cm³','收集 '+v+' mL',v===23?'完全浸没':'还未全浸','1 mL＝1 cm³',
    '杯内原本已满，溢出量等于排开的水量。'+(v===23?'完全浸没，球的体积等于收集的 23 毫升。':'现在的溢水还只对应浸没的部分。')
  ],'小球完全浸没后排开 23 毫升水，体积为 23 立方厘米。','立方厘米','已浸入部分');
  move('math.bnu-five-lower-water-mark','三份三百六十毫升，满杯是多少？','把直筒杯等分成五份。先用三份反推每份，再补到五份。',3,0,5,1,n=>[
    cup(121,129,90,103,n,5,{steps:5,handleOn:true})+
      r(6,j=>txt(52,133-j*20.6,j*120,44,ink,12))+dashedLine(73,67.2,183,67.2,ochre),
    n+'/5 杯','每份 120 mL','已装 '+n*120+' mL','还差 '+(5-n)*120+' mL',
    '3 份合 360 毫升，所以每份 120 毫升。'+n+' 份合 '+n*120+' 毫升。'
  ],'360÷3×5＝600 毫升。','份','份数');
  inspect('math.mixed-ball-displacement','同一个大球，怎样消去它的影响？','两次都从满杯开始，溢水全部收集。比较两次球的组合，再去掉共同部分。',['第一次','两次并排','去掉相同部分'],k=>{
    const row=(j,y)=>sphere([46,y],17,teal)+r(j?3:1,i=>sphere([82+25*i,y],10,gold))+txt(189,y+5,j?'20 mL':'14 mL',56,ink,13);
    return [k===2?sphere([83,79],11,gold)+sphere([117,79],11,gold)+txt(176,84,'6 mL',58):
      row(0,49)+(k===1?row(1,107):''),
      k===2?'只留差额':'收集溢水','1 大＋1 小',k?'1 大＋3 小':'共 14 毫升',k===2?'多 2 个小球':'球形示意',
      k===2?'两次都减掉一个大球和一个小球。多出的 2 个小球共排开 6 毫升水。':k?'第二次用同一个大球，小球多了 2 个，排水多 6 毫升。':'第一组 1 个大球和 1 个小球排水 14 毫升。'];
  },'（20−14）÷（3−1）＝3，每个小球体积 3 立方厘米。');
  inspect('math.bnu-six-upper-shift-base','水柱结冰后，增量除以哪个量？','题图中原读数 90 立方厘米，结冰后 100 立方厘米。先找增量，再选参照。',['原水柱','结冰后','比原量'],k=>[
    cup(71,113,56,86,90,100,{fill:pool})+cup(169,113,56,86,k?100:90,100,{baseLevel:k?90:null,fill:k?sky:pool,upper:gold})+
      stripLabels(['原体积 90',k?'现体积 100':'未变化'],135),
    '单位 cm³','增量 '+(k?10:0),k===2?'10 ÷ 90':'参照 90',k===2?'占原来 1/9':'先求变化',
    ['原有体积 90 立方厘米，是比较基数。','末读数比原来多 10 立方厘米。','增加的 10 立方厘米与原来的 90 立方厘米相比，是九分之一。'][k]
  ],'（100−90）÷90＝1/9。');
  inspect('math.cylinder-water-space','罐子排开的水和里面能盛的水一样吗？','分别观察密封罐外部排水量和打开后能装满的内部空间。按标注读量，罐壁厚度示意。',['密封浸没','打开装水'],k=>[
    (k?cup(119,126,92,90,300,300,{steps:6}):
      cup(119,132,156,106,95,100,{show:false})+b(77,45,84,78,warm,6,ink,2)+b(72,42,94,10,ochre,3))+
      txt(119,86,k?'300 毫升':'排开 350 mL',89,ink,13),
    k?'内部读数':'外部排水量',k?'装水 300 mL':'排水 350 mL',k?'能装多少':'占多大空间',k?'表示容积':'包含罐壁',
    k?'打开后装满的 300 毫升才表示罐子的容积。':'密封罐浸没时排开的水量对应整个罐外部所占的体积，包含罐壁。'
  ],'最多能装水 300 毫升，容积就是 300 毫升。');
  const powersTen=(id,title,units,why,start=0)=>inspect(id,title,'每个方向都把一个大单位均分为十份。依次从线段扩展到面，再到体。',['长度','面积','体积'],k=>{
    const s=[10,10,10],a=units[0],u=units[1],prefix=['','平方','立方'][k];
    const art=k===0?l(30,78,205,78,teal,4)+r(11,i=>l(30+17.5*i,70,30+17.5*i,86,ink,1.3)):
      k===1?grid(63,23,11,10,10,(x,y)=>sq(x,y,11,mint,blue,1)):
        solid(s,{grid:s,paperGrid:'#285d7388'});
    return [art,k===0?'分小段':k===1?'铺小格':'叠十层','1 '+prefix+a,['10','10 × 10','10 × 10 × 10'][k],10**(k+1)+' '+prefix+u,
      '1 '+prefix+a+'等于 '+10**(k+1)+' '+prefix+u+'。'+['只需沿一个方向分成 10 段。','两个方向各分成 10 份，所以有 100 个小方格。','每层 100 个小方块，竖直方向有 10 层。'][k]];
  },why,start);
  powersTen('math.volume-units-cubic-cm-dm-litre-conversion','立方分米换成立方厘米，为什么要乘三次十？',['分米','厘米'],'1 立方分米等于 1000 立方厘米。',1);
  powersTen('math.dimension-conversion-audit','长度、面积和体积的进率一样吗？',['米','分米'],'1 立方米是 1000 立方分米，写成 100 立方分米的记录有错。');
  move('math.volume-shift-decimal','零点零八五立方米是多少立方分米？','1 立方米分成 10 层，每层 100 个 1 立方分米的小格。图中只放大第一层，目标是 0.085 立方米。',50,0,100,5,n=>[
    grid(62,22,11.2,10,10,(x,y,j)=>sq(x,y,10.8,j<n?teal:ice,paper,.75)),
    '第一层 100 格','已有 '+n+' 格',n+' dm³',n/1000+' m³',
    '每格占整个大正方体的千分之一。当前 '+n+' 格为 '+n+' 立方分米，也就是 '+n/1000+' 立方米。'
  ],'0.085×1000＝85 立方分米。','格','当前层');
  move('math.packing-grid-bound-by-whole-counts-three-axes','两厘米方块怎样装满箱子？','箱内 12 × 10 × 8 厘米，沿三个方向分别排小方块，方向与箱边对齐。',1,0,4,1,n=>{
    const cam=blockWorld([6,5,4]);
    return [cam.skeleton([6,5,4])+(n?cam.box([6,5,n],O3,{grid:[6,5,n],paperGrid:faceLines}):''),
      '长向 6 个','宽向 5 个','已有 '+n+' 层','共 '+30*n+' 个',
      '12÷2＝6，10÷2＝5，一层 30 个。8÷2＝4，最多能放 4 层。当前 '+n+' 层已有 '+30*n+' 个。'];
  },'三个方向分别为 6、5、4，共能码 6×5×4＝120 个。','层','码放');
  move('math.composite-solid-volume-separate-levels-and-voids','贴合一整面，体积会被扣掉吗？','棱长都为 2 厘米，一个小方格边长为 1 厘米。逐个把三个正方体拼成一排。',1,1,3,1,k=>{
    const cam=blockWorld([6,2,2]);
    return [cam.skeleton([6,2,2])+cubes(cam,rangeN(k).map(j=>[[2*j,0,0],j===1?[pool,blue,pool,pool,sky]:faceTones,{grid:[2,2,2]}]),[2,2,2]),
      '每块 2 × 2 × 2','每块 8 cm³','已拼 '+k+' 块','体积 '+8*k+' cm³',
      '共用的面没有厚度，三维空间没有重叠，已拼部分是 '+k+' 个 8 立方厘米。'];
  },'3×（2×2×2）＝24 立方厘米，不扣除相贴的面积。','块','正方体');
  const cornerCut=(id,w,h,n,why)=>foldDemo(id,'四角各去 '+n+' 厘米，底边还剩多长？',
    '原纸板 '+w+' × '+h+' 厘米。角上各去一个边长 '+n+' 厘米的正方形，金色部分是盒底。',
    {size:[w-2*n,h-2*n,n],cover:false,labels:['','','','','',''],marked:[1]},
    ['长边两头各少 '+n+' 厘米，所以底长 '+w+'−2×'+n+'＝'+(w-2*n)+' 厘米。',
     '底宽 '+h+'−2×'+n+'＝'+(h-2*n)+' 厘米。四条侧片都和剪掉的小方形一样宽。',
     '折成直角时，底面 '+(w-2*n)+' × '+(h-2*n)+' 厘米，高度正好 '+n+' 厘米。'],why);
  cornerCut('math.fold-an-open-box-after-removing-four-equal-corner-squares',18,14,3,'底长 12 厘米，底宽 8 厘米，盒高 3 厘米。');
  cornerCut('math.bnu-five-lower-lid-flap',20,14,2,'底面长边由 20 厘米两端各扣去 2 厘米，得 16 厘米。');
  cornerCut('math.bnu-seven-upper-f-box-fold',22,22,4,'底面是正方形，边长 22−4−4＝14 厘米。');
  move('math.base-area-height','底面积二十四，怎样找出高度？','底面示例长 6、宽 4 厘米，面积固定为 24 平方厘米。上拉金点，使体积到 144 立方厘米。',3,1,8,1,n=>{
    const size=[6,4,n],cam=blockWorld([6,4,8]);
    return [cam.box(size,O3,{grid:[1,1,n]})+pointer(cam.project([6,0,n]),cam.s*cos(23)),
      '底面积 24 cm²','高 '+n+' cm',24*n+' cm³',n===6?'符合目标':n<6?'继续升高':'过高',
      '每升高 1 厘米，体积增加 24 立方厘米。当前体积为 24×'+n+'＝'+24*n+' 立方厘米。'];
  },'144÷24＝6，高 6 厘米。','厘米','高度');
  move('math.soil-volume-common-unit','挖土方，深度怎样统一成米？','长 5 米，宽 4 米。虚线框表示深 30 厘米时挖走的土层，浅层按实际比例展示。',15,0,30,1,n=>{
    const cam=blockWorld([5,4,.3],{pitch:26});
    return [cam.skeleton([5,4,.3])+(n?cam.box([5,4,n/100],[0,0,.3-n/100],{colours:j=>j===4?warm:ochre,grid:[5,4,1]}):''),
      '深 '+n+' 厘米','即 '+n/100+' 米','底 20 平方米',n/5+' 立方米',
      '底面 5×4＝20 平方米。把当前深度 '+n+' 厘米写成 '+n/100+' 米，挖走 '+n/5+' 方土。'];
  },'30 厘米等于 0.3 米，20×0.3＝6 立方米，即 6 方土。','厘米','深度');
  move('math.slab-volume-to-thickness','工程图里的板厚用毫米表示','板面 30 × 20 厘米，体积 300 立方厘米。改变厚度，找与记录一致的读数。右边短尺把厚度方向单独放大。',3,1,10,1,n=>{
    const size=[30,20,n/10];
    return [solid(size,{w:132,h:94,x:90,y:78})+
      b(179,125-n*9,20,n*9,warm,1)+r(11,j=>l(200,125-j*9,j%5?207:214,125-j*9,ink,1))+
      pointer([188,125-n*9],9),
      '板厚 '+n+' 毫米','即 '+n/10+' 厘米','体积 '+60*n+' cm³',n===5?'符合 300 cm³':'对照 300 cm³',
      '板面 600 平方厘米，厚度 '+n/10+' 厘米，体积 '+n*60+' 立方厘米。图纸记录毫米数，应填厘米数的 10 倍。'];
  },'300÷600＝0.5 厘米，即 5 毫米。','毫米','厚度');
  move('math.paper-stack-single-volume','一百张纸合成一厘米厚','整叠纸长 20、宽 15、厚 1 厘米。按纸张均匀且紧密叠放估算，逐步减少张数。',50,1,100,1,n=>{
    const size=[20,15,n/100],cam=blockWorld([20,15,1],{pitch:16});
    return [cam.skeleton([20,15,1])+cam.box(size,O3,{colours:j=>j===4?sky:blue})+
      txt(118,139,'纸张紧密叠放',172,muted,12),
      n+' 张','厚 '+n/100+' cm','体积 '+3*n+' cm³','每张约 3 cm³',
      '整叠体积是 300 立方厘米，按 100 张平均，每张约 3 立方厘米。当前 '+n+' 张合计约 '+3*n+' 立方厘米。'];
  },'20×15×1÷100＝3，每张约 3 立方厘米。','张','保留');
  move('math.three-dimensional-uniform-scale-volume-factor','三个方向依次翻倍，体积怎样变？','原长宽高 3、2、1 厘米。一次只把一个方向放大到两倍，比较能装下几个原模型。',1,0,3,1,n=>{
    const base=[3,2,1],mult=base.map((_,j)=>j<n?2:1),size=base.map((u,i)=>u*mult[i]),cam=blockWorld([6,4,2]);
    return [cam.skeleton([6,4,2])+cubes(cam,count3(...mult,(i,j,k)=>[[3*i,2*j,k],()=>tints[(i+j+k)%3]]),base),
      dimText(size),'原体积 6 cm³','现 '+volume(size)+' cm³','为原来 '+2**n+' 倍',
      '先后有 '+n+' 个方向翻倍，可放下 '+2**n+' 个原模型。每增加一个翻倍的方向，体积再乘 2。'];
  },'体积倍率是 2×2×2＝8，体积由 6 增至 48 立方厘米。','个','翻倍方向');
  move('math.pep6b-wall-volume','一米长墙体的材料用量','固定墙高 2 米、厚 0.3 米，逐渐加长到 1 米。观察体积与长度。',.5,0,1,.1,n=>{
    const cam=blockWorld([1,.3,2],{yaw:32,pitch:17});
    return [cam.skeleton([1,.3,2])+(n?cam.box([n,.3,2],O3,{grid:[Math.round(n*10),1,4],colours:j=>j===0?warm:j===4?sun:'#c89368'}):''),
      '长 '+n+' 米','厚 0.3 米','高 2 米',fmt(.6*n)+' 立方米',
      '墙体的竖直截面积是 2×0.3＝0.6 平方米。当前长 '+n+' 米，用料体积 '+fmt(.6*n)+' 立方米。'];
  },'1×0.3×2＝0.6 立方米。','米','长度');
  inspect('math.bnu-seven-upper-f-box-report','纸片一样大，折出的盒子容积相同吗？','两张同样大的正方形纸片。比较两种不同的剪角方式，盒高分别为 3 与 4 厘米。',['甲盒','乙盒','并排'],k=>{
    const box=(n,x,w)=>{
      const s=n?[10,10,4]:[12,12,3];
      return solid(s,{x,w,y:74,ratio:k===2?5.6:10,pitch:30,skip:[4],transparent:true,colours:j=>j===5?sky:faceTones[j]+'ae'});
    };
    return [k===2?box(0,64,93)+box(1,169,94)+stripLabels(['甲','乙'],131):box(k,118,168),
      k===2?'差 32 cm³':k?'乙 10 × 10':'甲 12 × 12',k===2?'两盒纸片相同':'高 '+(k?4:3)+' cm','甲 432 cm³','乙 400 cm³',
      ['甲的底面 144 平方厘米，乘高 3 厘米，容积 432 立方厘米。','乙的底面 100 平方厘米，乘高 4 厘米，容积 400 立方厘米。','甲盒矮一些，但底面更大。432−400＝32，甲的容积多 32 立方厘米。'][k]];
  },'12×12×3−10×10×4＝32 立方厘米。');
  move('math.convert-tight-fit-packing-dimensions-to-inner-and-outer-dimensions-with-clearance','包装盒左右都要留空','产品长 20 厘米。两端各留同样的空隙，拖到每端 0.5 厘米。',.25,0,1,.05,n=>{
    const w=n*9;
    return [b(28-w,45,180+w*2,58,sun,2,ochre,1.4)+b(28,48,180,52,sky,2,blue,1.25)+
      txt(118,81,'产品 20 厘米',142)+stripLabels(['左 '+n,'右 '+n],131),
      '每端 '+n+' cm','总空隙 '+fmt(2*n)+' cm','最小内长',fmt(20+2*n)+' cm',
      '产品两端各加 '+n+' 厘米，总共需要加 '+fmt(2*n)+' 厘米，最小内长 '+fmt(20+2*n)+' 厘米。'];
  },'20＋0.5＋0.5＝21 厘米。','厘米','每端留空');
  // Bend a rectangular sheet through f turns. Its arc length remains
  // exactly the original width. At f = 1 the two cut edges coincide.
  const rollPaper=(perimeter,height,f,opts={})=>{
    const {route=null,caps=false,phase=-.35}=opts;
    const radius=perimeter/(2*Math.PI),rf=f?radius/f:0;
    const point=(u,h)=>f?[rf*sin(360*(u+phase)*f),rf*(1-cos(360*(u+phase)*f)),h]:[(u+phase)*perimeter,0,h];
    const n=32;
    const points=rangeN(n+1).flatMap(j=>[point(j/n,0),point(j/n,height)]);
    const lid=(top)=>rangeN(n).map(j=>{
      const a=360*j/n,off=top?height+radius*1.2*(1-f): -radius*1.2*(1-f);
      return [radius*cos(a),radius*(1+sin(a)),off];
    });
    const cam=world(caps?points.concat(lid(false),lid(true)):points,{yaw:16*f,pitch:21*f,w:178,h:105});
    const jobs=rangeN(n).map(j=>{
      const q=[point(j/n,0),point(j/n,height),point((j+1)/n,height),point((j+1)/n,0)];
      const a=cam.project(q[0]),u=cam.project(q[3]),vis=u[0]>=a[0];
      return [cam.depth(cam.center(q)),cam.panel(q,vis?'#b5e3e5':'#c6dded',vis?'#b5e3e5':'#c6dded',.55)+
        cam.segment(q[0],q[3],blue,1.8)+cam.segment(q[1],q[2],blue,1.8)+
        (j%4===0?cam.segment(q[0],q[1],fogLine,.9):'')];
    });
    if(caps)for(const top of [false,true]){
      const q=lid(top);
      jobs.push([top?999:-999,cam.panel(q,'#ffda87dd',ochre,1.4)]);
    }
    const seam=r(2,j=>cam.segment(point(j,0),point(j,height),j?ochre:blue,1.7,f>.88?'4 3':''));
    const track=route!==null?r(n,j=>{
      const a=cam.project(point(route*j/n,height*j/n)),b=cam.project(point(route*(j+1)/n,height*(j+1)/n));
      return seg(a,b,b[0]<a[0]?muted:red,b[0]<a[0]?1.3:3);
    })+mark(cam.project(point(0,0)),jade,5)+mark(cam.project(point(route,height)),red,5):'';
    return cam.sorted(jobs)+seam+track;
  };
  move('math.bnu-three-lower-net-sort','卷起圆柱纸盒需要哪几种纸片？','蓝色矩形按宽边卷起，金色的两张圆片分别盖住两端。展开状态下圆片分开放置。',60,0,100,5,n=>{
    const g=n?rollPaper(12,5,n/100,{caps:true}):
      b(58,53,120,50,sky,1,blue,1.7)+d(116,32,19.1,gold,ochre,1.25)+d(116,124,19.1,gold,ochre,1.25);
    return [spinSurface(g,100),'纸盒三部分','两个圆形','一个长方形',n===100?'首尾已合拢':'卷起 '+n+'%',
      '两个圆片的大小相同，分别作上下底。长方形一条边长等于圆周长，另一条等于柱高。'];
  },'两张全等的圆片加一张长方形，正好盖住两端和侧面。','%','卷起');
  const wrapRoute=(id,title,prompt,c,h,part,why)=>move(id,title,prompt+' 从圆柱展开到长方形，绿色是起点，红色是终点。灰色线段表示转到背面的部分。',35,0,100,5,n=>[
    spinSurface(rollPaper(c,h,1-n/100,{route:part}),100),
    '周长 '+c+' 厘米',part===1?'绕一整周':'绕半周','横跨 '+c*part+' 厘米','升高 '+h+' 厘米',
    n===100?'展开图中两端横向相距 '+c*part+' 厘米，竖向相距 '+h+' 厘米。两点间直线段最短。':'绕过的弧长在展开时不变。'+(part===1?'虽然首尾位于同一母线，展开后应连到右上角。':'半圈在长方形上占宽度的一半。')
  ],why,'%','展开');
  wrapRoute('math.unroll-cylinder-shortest-route-with-prescribed-winding','绕完整一圈，要连到哪一个 B？','纸筒周长 12 厘米，高 5 厘米。上下两点位于同一母线。',12,5,1,'展开后选横向相距 12 厘米、竖直相距 5 厘米的 B。直接向上会漏掉绕行的一圈。');
  wrapRoute('math.bnu-eight-upper-wrap','绕半周的最短贴线怎样拉直？','周长 16 厘米，高 6 厘米。',16,6,.5,'半周长 8 厘米，与高 6 厘米形成直角。最短长度为 √（8²＋6²）＝10 厘米。');
  inspect('math.pep6b-recast-volume','把黏土长方体捏成圆柱，体积怎样变？','原块长宽高 8、5、6 厘米。重塑不损失材料，两图只表示形状变化。',['长方体','重塑为圆柱'],k=>[
    k?cylinder(118,116,43,72,sky):solid([8,5,6],{colours:j=>j===4?warm:sky}),
    k?'圆柱':'长方体',k?'材料不变':'底 40 cm²',k?'总量保留':'高 6 cm','体积 240 cm³',
    k?'只改变外形，材料既未增加也未流失。新体积仍是 240 立方厘米。':'先用能直接测量的长方体求体积，8×5×6＝240 立方厘米。'
  ],'重塑前后体积不变，圆柱体积 240 立方厘米。');
  const cylinderHeight=(id,title,q,goal,why)=>move(id,title,q+' 上下移动金点，观察高度和体积怎样对应。',2,1,goal+2,1,n=>{
    const H=86/(goal+2),h=n*H,y=121-h;
    return [cylinder(118,121,42,h,sky)+ellipse(118,y,42,8.4,mint)+
      r(n-1,j=>ellipse(118,121-(j+1)*H,42,8.4,'none','#3f738444'))+
      l(177,y,177,121,blue,2)+pointer([177,y],H),
      '底 30 cm²',n+' 厘米','体积 '+30*n+' cm³',goal===n?'符合目标':goal>n?'继续增加':'稍微降低',
      '示意图只比较不同高度，底面积不变。每高 1 厘米，体积就增加 30 立方厘米，现在是 '+30*n+' 立方厘米。'];
  },why,'厘米','高度');
  cylinderHeight('math.pep6b-cylinder-conserve','一百二十立方厘米的圆柱有多高？','黏土重塑成底面积 30 平方厘米的圆柱，体积仍为 120 立方厘米。',4,'体积除以底面积，120÷30＝4 厘米。');
  cylinderHeight('math.bnu-seven-upper-volume','容积三百六十，筒内多高？','内底面积 30 平方厘米，容积为 360 立方厘米。',12,'360÷30＝12 厘米。');
  move('math.bnu-six-lower-wrap-trial','纸筒周长翻倍，底面积也翻倍吗？','橙色虚线标记原半径。改变底周长，将原圆与新圆叠放比较。',15,10,20,1,n=>{
    const factor=n/10,h=26*factor;
    return [disk(h,centre,sky)+disk(26,centre,warm)+seg(centre,orb(-28,h),blue,2.5)+seg(centre,orb(20,26),ochre,2,'3 2')+
      handle(orb(0,h),2.6),
      '周长 '+n+' cm','原周长 10 cm','半径 '+factor+' 倍','面积 '+fmt(factor**2)+' 倍',
      '底周长是原来的 '+factor+' 倍，半径也是 '+factor+' 倍。面积要乘两个这样的倍数，得到 '+fmt(factor**2)+' 倍。'];
  },'周长由 10 变为 20，半径变为 2 倍，底面积变为 2×2＝4 倍。','厘米','周长');
  move('math.hollow-cylinder-wall-volume','直管的管壁占多少空间？','外径 10 厘米，长 10 厘米。调节壁厚至 1 厘米，观察内孔和管壁截面积。π 取 3.14。',1,0,5,.25,v=>{
    const inner=5-v,ring=3.14*(25-inner**2),h=10*inner;
    return [disk(50,centre,teal)+(v<5?disk(h,centre,paper):'')+seg(centre,orb(0,h),blue,2)+
      seg(orb(0,h),orb(0,50),ochre,3.2)+handle(orb(0,h),-10),
      '外半径 5 cm','内半径 '+inner+' cm','截面 '+number(ring,3)+' cm²',number(ring*10,3)+' cm³',
      '外半径固定为 5 厘米。内半径等于 5 减壁厚，得到 '+inner+' 厘米。外圆面积减内圆面积再乘 10，管壁体积为 '+number(ring*10,3)+' 立方厘米。'];
  },'内半径 4 厘米，管壁体积 3.14×（25−16）×10＝282.6 立方厘米。','厘米','壁厚');
  move('math.rotating-triangle-volume','让直角三角形绕四厘米直角边旋转','绕竖直边转一周。观察 3 厘米直角边的端点扫出什么轨迹。π 取 3.14。',90,0,360,10,a=>{
    const cam=world(cubeCorners([6,6,4],[-3,-3,0]),{pitch:16,yaw:0,h:114});
    const tip=[0,0,4],circle=u=>[3*cos(u),3*sin(u),0],draw=(j)=>cam.panel([tip,circle(j),circle(j+10)],'#9edadd46','#78aebe8c',.65);
    return [spinSurface(r(a/10,i=>draw(i*10))+
      cam.panel([O3,tip,circle(a)],'#ffcd5594',ochre,1.6)+cam.segment(O3,tip,ink,2.5)+
      (a?wire(rangeN(a/10+1).map(j=>cam.project(circle(j*10))),blue,2.2):'')+mark(cam.project(circle(a)),red,4),360),
      '已转 '+a+'°','转轴长 4 cm','半径 3 cm',a===360?'圆锥已形成':'继续转动',
      '不动的边是圆锥的高，另一条直角边扫出半径为 3 厘米的底面。'+(a===360?'整周围出的圆锥体积为 37.68 立方厘米。':'')];
  },'圆锥体积＝底面积×高÷3，3.14×3²×4÷3＝37.68 立方厘米。','°','旋转');
  const prism=(base,h,opts={})=>{
    const {active=-1,cap=false,edge=-1,tapSides=false,tapEdges=false,plate=true}=opts;
    const a=base.map(([x,y])=>[x,y,0]),z=base.map(([x,y])=>[x,y,h]),n=a.length;
    const cam=world([...a,...z],opts);
    const panels=a.map((P,j)=>{
      const q=[P,a[(j+1)%n],z[(j+1)%n],z[j]];
      const g=cam.panel(q,j<=active?tints[j%3]+'d7':'#e1f1f374',faceLines,1.4);
      return [cam.depth(cam.center(q)),tapSides?tap(0,j+1,g):g];
    });
    const art=(plate?cam.panel(a,cap?'#dc7b6cba':sky,cap?red:blue,1.6):'')+
      cam.sorted(panels)+(plate?cam.panel(z,cap?'#8dbfeac7':'#e5f0f583',blue,1.6):'')+
      r(n,j=>{
        const g=cam.segment(a[j],z[j],j===edge?orange:ink,j===edge?4:1.5);
        return tapEdges?tap(0,j,g):g;
      });
    return {g:art,cam,a,z};
  };
  const sidePanels=(id,title,q,n,why)=>move(id,title,q+' 逐边点亮对应的长方形侧面。',1,1,n,1,v=>{
    const base=regular(n,[0,0],2.7,n===5?-54:22.5);
    const {g}=prism(base,3,{active:v-1,tapSides:true,h:88,y:64});
    return [g+r(n,j=>tap(0,j+1,tile(27+j*184/n,117,184/n,21,j+1,j<v?tints[j%3]:ice,ink,12))),
      n+' 条底边','已配 '+v+' 片','剩余 '+(n-v)+' 片',v===n?'全部配好':'逐条对应',
      '底面有 '+n+' 条边，每条边都需要一张长方形连接另一个底面的对应边。已配 '+v+' 片。'];
  },why,'片','侧面');
  sidePanels('math.bnu-five-lower-house-fold','两端五边形之间要接几片？','用五边形柱示意纸房。两端五边形对应边之间各有一片。',5,'五条底边各对应一片长方形，需 5 片。');
  sidePanels('math.bnu-seven-upper-covers','直八棱柱有多少个侧面？','底面是八边形。上方立体和下方侧带编号对应。',8,'直八棱柱有 8 个矩形侧面，上下两个底面不在其中。');
  const triangleBase=[[0,0],[4,0],[1.2,3]];
  inspect('math.identify-prism-parts-from-bases','哪条棱连接红蓝两个底面？','从三个顶点分别选一条橙色棱。透明显示内部连线。',['第 1 条','第 2 条','第 3 条'],k=>[
    prism(triangleBase,4,{edge:k,cap:true,tapEdges:true}).g,
    '橙色侧棱','下端在红面','上端在蓝面','连接对应顶点',
    '选中的第 '+(k+1)+' 条棱一端在红色底面，另一端在蓝色底面，连接相互对应的顶点。'
  ],'侧棱连接两个底面的对应顶点，同一底面上的边不是侧棱。');
  move('math.prism-pyramid-distinguish-base-and-side-face-incidence','两张全等三角形怎样形成三棱柱？','在直三棱柱示例中保持两个底面不变，转动检查三个连接面。',35,0,360,5,v=>[
    spinSurface(prism(triangleBase,3.5,{yaw:v,active:2,cap:true}).g,360),
    '两个底面','三角形全等','两底平行','三个侧面',
    '转到 '+v+' 度，两个全等的三角形仍互相平行，三个四边形分别连接它们的对应边。'
  ],'底面是三角形，这个立体是三棱柱。','°','方位');
  inspect('math.triangular-prism-net-match-lateral-edges-and-two-ends','柱高八厘米，侧带上的三段各多宽？','三角形底边长分别为 3、4、5 厘米，三个侧面共用高度 8 厘米。',['边 3','边 4','边 5'],k=>{
    const tri=[[27,92],[27,56],[75,92]],pairs=[[0,1],[0,2],[1,2]];
    const widths=[3,4,5];
    return [polygon(tri,ice,muted,1.4)+seg(...pairs[k].map(j=>tri[j]),blue,3.6)+
      r(3,j=>{const w=widths[j]*10,x=94+10*sum(widths.slice(0,j));
        return tap(0,j,tile(x,38,w,80,widths[j],k===j?sky:ice));})+
      txt(153,136,'共同高度 8',137,ink,13),
      '对应底边','宽 '+widths[k]+' 厘米','高 8 厘米','共宽 12 厘米',
      '高亮边长 '+widths[k]+' 厘米，与它相接的长方形宽度也为 '+widths[k]+' 厘米。柱高是所有侧面的共同高度。'];
  },'三个长方形侧面的宽对应三条底边，依次是 3、4、5 厘米。');
  const foldEdges=(id,title,why)=>inspect(id,title,'示例中以底面为中心，四边保留折痕，右侧再连一片盖。核对立体框架上两类棱。',['全部棱','保留折痕','剪开接缝'],k=>{
    const a=[3,3,3],cam=blockWorld(a);
    const intact=[0,1,2,3,5];
    return [simpleEdges(cam,a,(i,P,Q,shown)=>{
      const keep=intact.includes(i),hi=k===0||keep===(k===1);
      return seg(P,Q,hi?keep?blue:ochre:smoke,hi?3.2:1.6,shown?'':'4 3');
    }),k===1?'折痕':k===2?'接缝':'总计 12 条','保留 5 条','剪开 7 条','5 ＋ 7 ＝ 12',
    ['上圈 4、下圈 4、竖棱 4，共 12 条。','底面四边和盖子连接处 1 条保留，共五条。','另外的七条边需要剪开，重新折起时沿接缝合拢。'][k]];
  },why);
  foldEdges('math.bnu-five-lower-net-cut','十二条棱里有多少要重新接上？','12−5＝7，共 7 条接缝。');
  foldEdges('math.bnu-seven-upper-cuts','展开后留下五条折痕，剪开了几条棱？','保留五条，12−5＝7 条需要剪开。');
  move('math.total-uncut-fold-length','只数折痕，哪些长度要加在一起？','中央正面 8 × 5 厘米，底面下边另接背面。点折痕，按顺序累计，外框不计。',1,1,5,1,n=>{
    const seams=[[[86,38],[150,38]],[[86,38],[86,78]],[[86,78],[150,78]],[[150,78],[150,38]],[[86,94],[150,94]]],lens=[8,5,8,5,8];
    return [b(86,22,64,112,sky,1,muted,1)+b(70,38,96,40,sky,1,muted,1)+
      txt(118,63,'正面',68,ink,13)+txt(118,119,'背面',65,ink,13)+
      seams.map(([P,Q],j)=>tap(0,j+1,seg(P,Q,j<n?j===4?ochre:jade:muted,3,j<n?'':'4 2'))).join(''),
      '第 '+n+' 条',lens[n-1]+' 厘米','累计 '+sum(lens.slice(0,n))+' 厘米',n===5?'背面已计':'先看正面四周',
      n===5?'前四条合计 26 厘米。加上底面连接背面的 8 厘米，共 34 厘米。':'正面四边都是折痕。当前已计入 '+lens.slice(0,n).join('、')+' 厘米。'];
  },'2×（8＋5）＋8＝34 厘米。','条','累计');
  inspect('math.carry-oriented-prism-cap-markings-around-a-net','一段接缝同样长，两端能对齐吗？','上方三角形边从左至右标 A、B，下方取出侧带对应边。沿虚线核对。',['对齐','反向'],k=>{
    const a=[61,67],z=[176,67],q=[61,92],r=[176,92];
    return [polygon([a,z,[106,24]],sky,blue,1.4)+b(61,92,115,36,mint,1,jade,1.4)+
      named(a,'A',-15,0)+named(z,'B',15,0)+named(q,k?'B':'A',-15,0)+named(r,k?'A':'B',15,0)+
      dashed(a,q,k?red:jade,2)+dashed(z,r,k?red:jade,2),
      '两条等长边',k?'A 对 B':'A 对 A',k?'B 对 A':'B 对 B',k?'标记错位':'两端吻合',
      k?'边长虽然一样，端点名称却对反了，对应的图案也可能接错。':'把 A 对 A、B 对 B，才能确认底盖和侧带在同一条棱的同一端相接。'];
  },'除长度外，还应检查两边的 A、B 端点是否一一对应。');
  // Rows are ordered front to back. A front view retains column
  // maxima. From the left, the front row appears on the right.
  const outlines=layers=>{
    const front=layers[0].map((_,i)=>maxOf(layers.map(a=>a[i]))),left=layers.map(maxOf).reverse();
    return {front,left,total:sum(layers.flat()),spots:layers.flat().filter(n=>n>0).length};
  };
  const orbitStack=(h,yaw,pitch,opts={})=>stack(h,{yaw,pitch,...opts}).g;
  const towardFront=(id,title,q,layers,why)=>move(id,title,q+' 左右拖动立体，逐渐转到正前方，看看前后叠在一起的方格。',20,0,100,5,v=>{
    const {front,spots,total}=outlines(layers),t=v/100;
    return [spinSurface(orbitStack(layers,32*(1-t),31*(1-t),{paint:(i,j)=>side=>side===4?warm:j?pool:mint}),100),
      v===100?'主视图':'向正面转动','前排 '+layers[0].join('、'),'后排 '+layers[1].join('、'),'列高 '+front.join('、'),
      '整座积木有 '+total+' 块，占底面 '+spots+' 格。正面每列只取前后最高层数，依次为 '+front.join('、')+'，在正面共看到 '+sum(front)+' 格。'];
  },why,'%','转到正面');
  towardFront('math.bnu-seven-upper-stacks','前后两排怎样合成主视图？','前排 1、3、2 层，后排 2、1、2 层。浅蓝是后排。',[[1,3,2],[2,1,2]],'三列高度为 2、3、2，正面格数 2＋3＋2＝7。');
  towardFront('math.generate-three-cube-stack-views-from-a-full-height-grid','从正面读左右两列的高度','前排 1、3 层，后排 2、1 层。浅蓝是后排。',[[1,3],[2,1]],'左列取 1 和 2 中较高的 2，右列取 3 和 1 中较高的 3。');
  const heightList=(arr,opts={})=>{
    const {x=157,y=84,pitch=35,labels=true,pick=null,selected=null}=opts;
    const w=arr[0].length,h=arr.length;
    return r(w*h,k=>{
      const i=k%w,j=h-1-Math.floor(k/w),v=arr[j][i],a=x+(i-w/2)*pitch,u=y+(h/2-1-j)*pitch;
      const g=tile(a,u,pitch,pitch,v||'空',selected?selected(i,j,v):v?mint:ice,ink,14);
      return pick?pick(i,j,g):g;
    })+(labels?txt(x,y+h*pitch/2+17,'前排',70,ink,12)+txt(x,y-h*pitch/2-6,'后排',70,ink,12):'');
  };
  const smallStack=(a,opts={})=>stack(a,{w:97,h:108,x:68,pitch:27,yaw:26,...opts}).g;
  inspect('math.bnu-seven-upper-mirror','两垛互换前后，正面增高了吗？','左边看摆法，右边投到正面。颜色只帮助辨认来自哪一垛。',['前低后高','前高后低'],k=>{
    const a=k?[[5],[2]]:[[2],[5]];
    return [smallStack(a,{paint:(i,j)=>()=>j?pool:mint})+
      r(5,j=>sq(162,109-j*21,21,j<a[0][0]?mint:pool,ink,1)),
      '正面 5 层','前 '+a[0][0]+' 层','后 '+a[1][0]+' 层','高度差 0 层',
      k?'前面已经有 5 层，把后面 2 层完全挡住。':'前面 2 层挡住后面的下两层，后面还露出 3 层，一共 5 层。'];
  },'前后次序改变，最高层数仍是 5，正视图高度变化 0 层。');
  move('math.bnu-seven-upper-enough','四个占位，每垛最多两层','从每格一块开始，逐格增加第二层。左边看实物，右边记录各位置层数。',1,0,4,1,n=>{
    const a=[[1,1],[1,1]].map((q,j)=>q.map((_,i)=>1+ +(2*j+i<n)));
    return [smallStack(a,{cap:2})+heightList(a,{x:172,y:77,pick:(i,j,g)=>tap(0,2*j+i+1,g)}),
      '共 4 个位置','已加 '+n+' 块','当前 '+(4+n)+' 块',n===4?'到达上限':'还可加 '+(4-n),
      '底层 2×2＝4 块。已有 '+n+' 个位置堆至 2 层，合计 '+(4+n)+' 块。'];
  },'最多 4 个位置，每个位置 2 块，4×2＝8 块。','块','补第二层');
  move('math.test-cube-view-feasibility-with-peak-witnesses','主视要四层，左视限制三层，行得通吗？','只画受限的左列。俯视中这列仅前排能放积木。调节它的高度，检查两个方向的要求。',3,1,4,1,n=>[
    smallStack([[n],[0]],{cap:4})+heightList([[n],[0]],{x:165,y:78,selected:(i,j)=>j?ice:n>3?rose:mint}),
    '前排 '+n+' 层','后排空位',n===4?'主视达 4':'主视不足 4',n<=3?'符合前排上限':'突破上限 3',
    n===4?'只有左前格提供 4 层峰值，这会让前排最高层数至少为 4，与左视的 3 层上限矛盾。':'左前格可以放 '+n+' 层，但左后格不能添加积木，主视左列仍达不到 4 层。'
  ],'同一位置既要有 4 层又不能超过 3 层，条件矛盾。','层','左前格');
  move('math.maximize-cube-count-under-feasible-view-constraints','已知三个高度上限，怎样装到最多？','把三个位置并排记录，不代表实际相邻。每格先放一块，再逐层补到上限，检查总数。',2,0,6,1,n=>{
    const caps=[2,4,3],heights=[1+Math.min(1,n),1+Math.max(0,Math.min(3,n-1)),1+Math.max(0,n-4)];
    return [r(3,i=>r(caps[i],j=>sq(54+47*i,99-j*24,24,j<heights[i]?tints[i]:ice,ink,1))+
      txt(66+47*i,139,'≤'+caps[i],41,ink,12)),
      '各格上限','2、4、3 层','已用 '+sum(heights)+' 块','还可补 '+(6-n),
      '此步只核对局部容量。相容的三视图中，每格加到各自上限不会超过任一方向的轮廓，最大和是 2＋4＋3。'];
  },'全部取各自上限，最多 9 块。','块','从三块起补入');
  const stackReview=(a,compare=null)=>{
    const {front,left,spots}=outlines(a),source=compare&&outlines(compare);
    const display=(name,values,expected)=>name+' '+values.join('、')+(expected&&values.join()!=expected.join()?' 变':'');
    return [smallStack(a,{cap:3})+heightList(a,{x:173,y:77,selected:(i,j,n)=>!n?ice:compare&&compare[j][i]!==n?sun:n===3?pool:mint}),
      '俯视 '+spots+' 格',display('主',front,source?.front),display('左',left,source?.left)];
  };
  inspect('math.minimize-equal-peak-cube-stacks-with-shared-witnesses','两行两列都要三层峰，至少几垛最高？','每格至少一块，蓝色表示 3 层垛。比较两垛并排和错开的情况。',['一垛','同一排','对角放','全满'],k=>{
    const a=[[[3,1],[1,1]],[[3,3],[1,1]],[[3,1],[1,3]],[[3,3],[3,3]]][k];
    return [...stackReview(a),k<2?'还有不足':'四处达标',
      ['一垛只能让一行与一列有 3 层峰。','两垛在同一排，后排仍只有 1 层。','两垛放在对角，每行、每列各有一垛 3 层，要求全满足。','四垛都到 3 层当然满足，但用的高垛更多。'][k]];
  },'两排各要一垛 3 层，所以至少两垛。对角放置能够同时满足两列。');
  inspect('math.construct-distinct-cube-solids-with-identical-three-views','改动一垛，哪些视图会改变？','从前排 3、1，后排 1、3 开始。主视列高从左到右读，左视峰值从后往前读。',['原样','去右前','左前降','右前升'],k=>{
    const states=[[[3,1],[1,3]],[[3,0],[1,3]],[[2,1],[1,3]],[[3,2],[1,3]]];
    return [...stackReview(states[k],states[0]),['原始轮廓','少一占位','峰值变低','三图不变'][k],
      ['先记下俯视占位以及两个方向的峰值。','右前一块被移走，俯视图少一个位置。','左前高度降为 2，前排与左列都不再有 3 层。','右前从 1 加为 2，原来占位未变，前排与右列的峰值也都还是 3。'][k]];
  },'题设只看填格轮廓，右前格从 1 层增至 2 层，三图不变。');
  inspect('math.choose-extra-layer-information-to-uniquely-rebuild-a-stack','只有三张轮廓，能唯一还原积木吗？','示例中两件作品的行峰和列峰相同，俯视同为四格。比较层高表，假定每垛都不悬空。',['作品甲','作品乙','看差异'],k=>{
    const a=[[3,1],[1,3]],z=[[3,2],[2,3]];
    return [...stackReview(k?z:a,k===2?a:null),'共 '+(k?10:8)+' 块',
      k===2?'黄色位置比甲多一层，但没有改变主视和左视的最高层数。俯视标明各格的实际层数后，每一垛都能还原。':'这件作品正面和左面均看到 3、3 层。换一件，观察哪些格子的层数不同。'];
  },'俯视图中每格补上实际层数，就能确定每垛的位置与高度。');
  move('math.derive-horizontal-layer-footprints-from-column-heights','第二层有哪些方块？','前排 1、2，后排 3、0。左图高亮当前层，右边层高表中的金色格子在这一层有方块。',1,1,3,1,n=>{
    const a=[[1,2],[3,0]];
    return [smallStack(a,{paint:(i,j,k)=>()=>k===n-1?gold:'#d8ebf0b3'})+
      heightList(a,{x:172,y:78,selected:(i,j,v)=>v>=n?gold:ice}),
      '从下数第 '+n+' 层','层高 ≥ '+n,'有 '+(4-n)+' 块',['左前右前左后','右前、左后','左后'][n-1],
      '层高表大于等于 '+n+' 的格子都占据第 '+n+' 层。'+(n===2?'右前高 2、左后高 3，符合条件。':'')];
  },'第 2 层的两个位置是右前和左后。','层','切片');
  inspect('math.pep9b-old-third','少一块右后角，俯视图少几格？','同样大小的小方块只铺一层。看左边的摆法和右边的俯视占格。',['甲满铺','乙缺一角'],k=>{
    const a=[[1,1],[1,k?0:1]];
    return [smallStack(a)+heightList(a,{x:172,y:77}),k?'乙':'甲','前面 2 格','后面 '+(2-k)+' 格','共 '+(4-k)+' 格',
      k?'乙的右后角是空位，俯视只有 3 格。':'甲两行两列都满，俯视图占 4 格。'];
  },'一层中一个方块占一格，甲乙相差 4−3＝1 格。');
  const orthogonal=(id,title,size,q,why)=>inspect(id,title,q+' 每个方格边长 1 厘米，三个视图按相同比例绘制。',['主视','俯视','左视'],k=>{
    const [x,y,z]=size,[w,h]=[[x,z],[x,y],[y,z]][k],s=Math.min(160/Math.max(x,y),99/Math.max(y,z));
    return [solid(size,{yaw:k===2?-90:0,pitch:k===1?90:0,ratio:s,grid:size,paperGrid:faceLines}),
      ['主视图','俯视图','左视图'][k],'横 '+w+' 厘米','竖 '+h+' 厘米',['左右 × 高','左右 × 深','深 × 高'][k],
      ['从正前方观察，前后深度在投影中消去。','从正上方观察，高度消去，留下左右与前后两个方向。','从左面观察，左右长度消去，横向表示深度，竖向表示高度。'][k]+'当前横向 '+w+' 厘米，竖向 '+h+' 厘米。'];
  },why);
  orthogonal('math.rectangular-solid-third-view-dimensions','从左面看，长方体的水平边是哪一条？',[9,4,6],'正面宽 9 厘米、高 6 厘米，俯视时看到前后深度 4 厘米。','左面观察的水平长为 4 厘米，高为 6 厘米。');
  orthogonal('math.read-the-three-dimension-pairs-in-orthographic-views','怎样直接读出八厘米和三厘米？',[8,5,3],'模型左右长 8、前后深 5、高 3 厘米。切换方向，观察哪两个尺寸同时出现。','主视图横向 8 厘米，竖向 3 厘米，符合题目要求。');
  move('math.overpass-lines-not-parallel','俯视交叉的两条路，空间中相交吗？','蓝线沿东西方向在桥面上，绿线沿南北方向通过桥下。拖动立体，从俯视转向侧面。',10,0,90,5,v=>{
    const cam=blockWorld([8,8,3],{pitch:90-v,yaw:.4*v,h:106,w:157});
    return [spinSurface(cam.segment([4,0,0],[4,8,0],teal,6)+
      dash3(cam,[4,4,0],[4,4,3],ochre)+cam.segment([0,4,3],[8,4,3],blue,6)+
      mark(cam.project([4,4,0]),ink,3.4)+mark(cam.project([4,4,3]),gold,3.4),90),
      '桥面与桥下',v?'高差显出':'俯视重合','方向不同','高度不同',
      v?'两点的平面位置相同，高度却不同，不能成为两条直线的公共点。':'俯视压缩了竖直方向，两点暂时看起来重合，转动观察高度。'];
  },'两条直线高度不同，方向也不同，不相交且不平行。','°','离开俯视');
  move('math.account-for-a-raised-footing-when-shadow-distance-is-measured-from-a-common-level','总高度中有多少属于平台？','从共同地面测到顶部是 5.8 米。调整平台高度到 0.8 米，保持顶部高度不变。',.4,0,2,.1,n=>{
    const base=127-17*n,top=127-5.8*17;
    return [l(28,127,211,127,ink,2)+b(61,base,106,17*n,warm,2)+l(114,base,114,top,teal,6)+
      l(49,top,49,127,blue,1.5)+dashedLine(49,top,114,top,blue)+
      pointer([153,base],17)+txt(183,51,'杆身',56,jade,13),
      '总高 5.8 米','平台 '+n+' 米','5.8 − '+n,'杆高 '+fmt(5.8-n)+' 米',
      '杆长从平台顶面开始量。总高减去平台的 '+n+' 米，得 '+fmt(5.8-n)+' 米。'];
  },'5.8−0.8＝5 米。','米','平台高度');
  move('math.find-segment-orthographic-length-from-height-difference','直杆向水平面作正投影会留下什么？','沿竖直方向向下投射，所有点的横向位置都不动。将观察方向转到正上方。',30,0,90,5,a=>{
    const cam=blockWorld([4,4,3],{pitch:a,yaw:20});
    const O=cam.project([2,2,0]),Q=cam.project([2,2,3]);
    return [spinSurface(ground(cam,[4,4,3],mint)+seg(O,Q,blue,3)+
      r(5,i=>mark(mix(O,Q,i/4),i?blue:ochre,3.5))+mark(O,ochre,4.4),90),
      '与桌面垂直','投影方向向下',a===90?'五点重合':'转到俯视','落在杆底',
      '杆上每个点到地面的垂足相同。'+(a===90?'竖直观察时，只留下杆底这一个点。':'蓝点演示同一根杆上的不同高度。')];
  },'理想细直杆的正投影是一个点。','°','俯角');
  move('math.classify-a-planar-region-orthographic-collapse','竖立的薄方片投到桌上是什么形状？','理想纸片没有厚度。逐渐把纸片绕贴桌的一条边立起，金色部分是它在桌面上的正投影。',55,0,90,5,a=>{
    const cam=blockWorld([5,5,4],{pitch:34,yaw:24});
    const P=[.5,.5,0],Q=[4.5,.5,0],U=[0,4*cos(a),0],V=[0,0,4*sin(a)];
    const A=plus3(P,U),B=plus3(Q,U),E=plus3(A,V),F=plus3(B,V);
    return [spinSurface(ground(cam,[5,5,4])+cam.panel([P,Q,B,A],gold,ochre,2.7)+
      cam.panel([P,Q,F,E],'#80cee6a0',blue,1.6)+dash3(cam,A,E)+dash3(cam,B,F)+cam.segment(P,Q,ochre,3.5),90),
      '抬起 '+a+'°','底边长度不变',a===90?'另一向压成零':'投影有面积',a===90?'只留线段':'继续立起',
      a===90?'该纸片垂直桌面，竖直方向投影长度为 0，水平方向仍保留一条边。':'抬得越高，投影沿垂直于底边的方向越窄。'];
  },'直立时所有垂足落在同一条直线上，投影是一条线段。','°','立起角度');
  move('math.recover-depth-information-lost-in-one-orthographic-view','深度不同的两点，正面能看见几个？','P(3,1,2)、Q(3,5,2) 的左右坐标与高度相同。逐渐转向正面，沿 y 轴观察。',0,0,90,5,v=>{
    const cam=blockWorld([6,6,4],{yaw:90-v,pitch:0}),P=cam.project([3,1,2]),Q=cam.project([3,5,2]);
    return [spinSurface(cam.panel([[0,0,0],[6,0,0],[6,0,4],[0,0,4]],sky+'80',muted,1.2)+
      cam.skeleton([6,6,4])+dashed(P,Q)+d(...Q,7,teal)+d(...P,4.2,gold,ink,1.4),90),
      'P 与 Q','x 都是 3','z 都是 2',v===90?'只见 1 处':'两点分开',
      v===90?'忽略 y 后，P、Q 都映成（3，2），两个投影重合。':'两点只有前后坐标不同，转到正面才能让这个方向在图上消去。'];
  },'正面投影只保留 x 和 z，看到一个不同的点。','°','转向正面');
  move('math.check-shared-dimension-alignment-across-three-views','主视与左视的高度线能对上吗？','同一比例下，主视高 18 毫米，初始左视高 16 毫米。上下拖动左视图顶端，核对共同高度。',16,12,20,1,n=>{
    const h=4.6;
    return [b(40,110-18*h,67,18*h,sky,1,blue,1.6)+b(140,110-n*h,50,n*h,mint,1,teal,1.6)+
      dashedLine(30,110-18*h,207,110-18*h,ochre,1.7)+l(30,110,207,110,ink,1.7)+
      pointer([165,110-n*h],h)+txt(72,134,'主视',69)+txt(165,134,'左视',67),
      '主视 18 mm','左视 '+n+' mm','相差 '+Math.abs(18-n)+' mm',n===18?'高平齐':'高度不符',
      '两张视图都保留同一高度。'+(n===18?'橙色虚线与两个上边对齐。':'同一比例下相差 '+Math.abs(18-n)+' 毫米，违背高平齐要求。')];
  },'18 毫米与 16 毫米不一致，未做到高平齐。','毫米','左图高度');
  move('math.track-an-oriented-solid-through-a-quarter-turn','横放的盒子绕竖轴转，哪条尺寸没变？','示例长宽高为 6、3、2 格。观察点固定不动，物体转动，虚线标出主视图高度。',20,0,90,5,a=>[
    spinSurface(solid([6,3,2],{yaw:a,pitch:0,ratio:24})+
      dashedLine(27,54,209,54,ochre)+dashedLine(27,102,209,102,ochre),90),
    '已转 '+a+'°','竖向高 2 格','绕竖直轴转',a===90?'横向变为 3':'高度不变',
    '绕竖直方向转动只会改变水平方向上的投影。上边与下边始终在同两条高度线上，示例中相距 2 格。'
  ],'旋转前后，主视图的竖向尺寸仍为原高度。','°','绕轴转动');
  const hiddenLine=(id,title,hidden,why)=>inspect(id,title,
    hidden?'高面板在前，后面较低的一条边被挡住。题目要求画出隐藏棱。':'前一级低，后一级高。观察较矮一级的顶前棱在主视图中的位置。',['斜看结构','转到正面','表示这条棱'],k=>{
    const cam=blockWorld([5,4,4],{yaw:k?0:36,pitch:k?0:23});
    const h=hidden?4:2,back=hidden?2:4;
    const g=cam.box([5,2,back],[0,2,0],{colours:()=>pool})+cam.box([5,2,h],O3,{colours:()=>sky})+
      (k===2?cam.segment([0,0,2],[5,0,2],ink,2.3,hidden?'5 3':''):k===0?cam.segment([0,hidden?4:0,2],[5,hidden?4:0,2],orange,3):'');
    return [g,hidden?'前高后低':'前低后高','内部棱',hidden?'被遮挡':'可以看到',k===2?hidden?'画虚线':'画实线':'看可见性',
      hidden?'从正面看，后方棱被完全挡住。题目要求标出隐藏部分，应在它自己的投影位置画虚线。':'轮廓内部的这条棱没有被遮挡，仍然可见。应用实线表示。'];
  },why);
  hiddenLine('math.choose-visible-hidden-or-overlapping-edge-lines','后面的棱被挡住怎样表示？',true,'不可见且不与其他线重合的棱，按题意画虚线。');
  hiddenLine('math.find-visible-step-edges-within-an-outer-silhouette','阶梯内部的这条棱能看到吗？',false,'这条可见的顶前棱要在轮廓内部用实线画出。');
  move('math.recognize-a-right-prism-by-the-direction-of-its-bases','正上方看竖直的三棱柱','让视线从水平移动到竖直，蓝色为上底面，红色为下底面。',25,0,90,5,v=>[
    spinSurface(prism(triangleBase,4,{yaw:0,pitch:v,cap:true}).g,90),
    '俯角 '+v+'°','侧棱竖直',v===90?'两底重合':'侧棱有投影',v===90?'三角形':'继续俯视',
    v===90?'竖直侧棱沿视线方向缩成点，两张全等三角形在俯视图中重合。':'随着俯角增大，侧棱在投影中的长度逐渐缩短。'
  ],'从正上方能看到与三角形底面全等的轮廓。','°','俯角');
  move('math.recognize-sphere-views-by-equal-diameter-circles','圆球转动，俯视的外框会变吗？','只看球，金点是辅助观察旋转的标记。外接虚框保持固定。',20,0,360,10,v=>{
    const h=51;
    return [spinSurface(dottedPath(boxPoints(118-h,78-h,h*2,h*2))+sphere(centre,h)+mark(orb(v,31),gold,5),360),
      '已转 '+v+'°','球心固定','直径不变','外框仍是圆',
      '金点改变位置，但球的外轮廓始终与同一虚框相切。圆球的正投影不因自身转动而改变直径。'];
  },'球的正投影仍是直径相同的圆。','°','球体转角');
  inspect('math.select-an-orthographic-view-that-separates-all-given-solids','三件物体哪一张视图能一次分清？','示例两盒正面都是 4 × 5，深度分别为 2、4。圆柱直径 4，高 5。',['主视','左视','俯视'],k=>[
    r(3,j=>{const x=52+66*j,w=12*(k===1&&j===0?2:4),h=12*(k===2?j===0?2:4:5);
      return (k===2&&j===2?d(x,72,24,sky,ink,1.5):b(x-w/2,72-h/2,w,h,sky,0,ink,1.5))+txt(x,127,['浅盒','深盒','圆柱'][j],57,ink,13);}),
    ['正面相同','两件仍相同','三件不同'][k],k===2?'一圆两矩形':'均为矩形',k?'盒深不同':'看不出深度',k===2?'能分清':'还需换角度',
    ['主视图都是一样大的矩形。','浅盒不同，但深盒与圆柱的左视外框仍相同。','两个盒子俯视是深度不同的矩形，圆柱俯视是圆。'][k]
  ],'追加俯视图能一次区分三件物体。');
  // In the point light examples the screen and the object are parallel.
  // Distances are measured from the same centre of projection.
  const lightSource=P=>d(...P,13,'#ffc34f33')+d(...P,6,gold,ochre,1.6)+d(...P,2.5,paper);
  const screenLine=(x,y=19,h=117)=>b(x-2,y,8,h,'#aec3cc',2)+l(x,y,x,y+h,ink,2.2);
  const raySketch=(x,y,size,dist,screen,scale=1,opts={})=>{
    const A=[x,y],X=x+dist*scale,S=x+screen*scale,half=size*scale*.5,H=half*screen/dist;
    const art=screenLine(S)+polygon([A,[S,y-H],[S,y+H]],'#ffdd8d63','none',0)+
      polygon([[X,y-half],[S,y-H],[S,y+H],[X,y+half]],'#45617133','none',0)+
      r(2,j=>{const sign=j?1:-1,P=[X,y+sign*half],Q=[S,y+sign*H];
        return seg(A,P,ochre,1.7)+dashed(P,Q,ochre,1.5)+mark(Q,ochre,3);})+
      dashedLine(x,y,S,y,muted,1)+lightSource(A)+l(X,y-half,X,y+half,teal,5.5)+l(S,y-H,S,y+H,blue,5.2);
    return {g:art,X,S,H,A};
  };
  move('math.identify-projection-rays-plane-and-image','纸片的一个角投到墙上哪里？','侧视图中，先标出灯点，再经过纸片角，把投射线延伸到墙上。上下拖动纸片角。',1,-3,3,1,n=>{
    const A=[38,77],P=[115,77-n*7],Q=mix(A,P,2.2);
    return [screenLine(Q[0])+seg(A,P,ochre,2)+dashed(P,Q,ochre,2)+lightSource(A)+
      l(115,P[1],115,121,teal,5)+pointer(P,7)+d(...Q,5.3,blue,paper,1.6)+
      txt(39,132,'灯点',51)+txt(175,132,'墙上交点',61,ink,12),
      '投射线','过灯与物点','蓝点在墙上','影点随之移动',
      '纸片角改变高度，墙上的蓝点沿墙移动。这个投射线与墙的交点是对应角的投影。'];
  },'投影是墙上的交点，不是灯点或两者之间的距离。','格','物点相对高度');
  move('math.trace-central-shadow-boundary-past-the-object','从三角板的顶点找到对应影点','作图演示。由灯点向三角板顶点画射线，再继续延伸到右侧的屏。',5,0,10,1,n=>{
    const A=[35,98],M=[118,66],Q=[201,34],P=mix(A,Q,n/10);
    return [screenLine(201)+polygon([M,[119,115],[145,106]],mint,teal,1.8)+
      seg(A,mix(A,Q,Math.min(n,5)/10),ochre,2.6)+(n>5?dashed(M,P,ochre,2.5):'')+
      lightSource(A)+mark(M,teal,4)+mark(P,n===10?blue:ochre,5)+
      txt(38,134,'灯',36)+txt(125,134,'三角板',71)+txt(201,134,'屏',32),
      '灯 → 物 → 屏',n<5?'还未到顶点':n===5?'经过板角':'延长作图',n===10?'交点在屏上':'再往右延长',n===10?'找到影点':'观察次序',
      n===10?'从光源经物点所作的射线与屏相交，交点是对应影点。':'投射线必须经过灯点和指定的板角。虚线只用于定位几何边界。'];
  },'从点灯经过板角向屏延长，取它和屏的交点。','步','作图');
  move('math.distinguish-central-and-parallel-rays-by-geometry','不同方向的三条线有公共中心吗？','上下移动灯点，观察三条投射线的共同起点和各自方向。',0,-3,3,1,n=>{
    const P=[41,78-n*12];
    return [screenLine(201)+r(3,j=>arrow(P,[198,33+j*44],shades[j]))+
      lightSource(P)+pointer(P,12),
      '三条射线','方向不同','同一个起点','中心投影',
      '改变灯点后，三条射线依然在同一个点相交，无法同时互相平行。这个共同点就是投影中心。'];
  },'有共同投影中心的模型为中心投影。','格','灯高变化');
  move('math.scale-a-point-source-shadow-on-a-parallel-screen','放大率的两段距离从哪里起量？','灯到纸片固定 12 厘米，拖动屏，让它离纸片 18 厘米。绿色是纸片，蓝色是影子。',12,2,22,1,v=>{
    const {g,S,X}=raySketch(33,73,5,12,12+v,5.1);
    return [g+sliderPoint([S,116],5.1)+txt((33+X)/2,124,'12',46)+
      txt(118,30,'从灯到屏 '+(12+v)+' 厘米',170,ink,13),
      '纸屏间隔 '+v,'灯至物 12','灯至屏 '+(12+v),'放大 '+fraction(12+v,12)+' 倍',
      '灯到屏等于灯到纸片再加纸片到屏的距离，所以放大率为 '+(12+v)+'÷12＝'+fraction(12+v,12)+'。'];
  },'灯到墙为 12＋18＝30 厘米。应取灯到墙比灯到纸片，即 30∶12。','厘米','纸片至屏');
  inspect('math.locate-a-point-light-from-two-object-shadow-rays','两条连线交于一点，就能当作灯位吗？','金色是候选灯点，绿点为物点，蓝点为对应影点。沿每条线从灯点向右核对顺序。',['都先遇物','一处颠倒','两处颠倒'],k=>{
    const A=[30,77];
    const art=r(2,j=>{
      const P=[205,30+95*j],M=mix(A,P,.52),bad=j<k;
      return seg(A,P,muted,1.5)+arrow(mix(A,P,.2),mix(A,P,.42),ink)+mark(M,bad?blue:jade,6)+mark(P,bad?jade:blue,6);
    });
    return [art+lightSource(A),'从灯点出发','上 '+(k?'影在前':'物在前'),'下 '+(k===2?'影在前':'物在前'),k?'不能成立':'次序符合',
      k?'至少一条线上先遇到影点、再遇到物点。仅有交点还不足以支持候选灯位。':'每条线上都先经过物点，再到达影点。两组点都与这个候选灯位相容。'];
  },'对应直线相交后还要核对次序，物点必须在灯点和相应影点之间。');
  move('math.recover-streetlamp-height-with-rod-and-shadow','灯柱到影尖这条底边包括几段？','灯柱到杆底 5 米，影子又延伸 2 米。图中竖向高度只示意两相似三角形。',5,0,7,1,n=>{
    const A=[37,118],P=[152,118],Q=[198,118],T=[37,27],M=mix(T,Q,5/7);
    return [wire([T,A,Q,T],muted,1.5)+seg(T,A,blue,4.5)+seg(P,M,teal,5)+lightSource(T)+
      l(37,118,37+23*Math.min(5,n),118,teal,4)+(n>5?l(152,118,37+23*n,118,ochre,4):'')+
      txt(92,139,'5 米',81,ink,13)+txt(176,139,'2 米',42,ink,13)+sliderPoint([37+n*23,111],23),
      '从灯柱底量','到杆 '+Math.min(n,5)+' 米','影段 '+Math.max(n-5,0)+' 米','已量 '+n+' 米',
      n===7?'两段连在同一直线上，已量到共同影尖，完整底边为 7 米。':'从灯柱底开始，先经过 5 米到杆底，再沿影子延长到影尖。'];
  },'大三角形的水平底边为 5＋2＝7 米。','米','量到底边');
  move('math.check-a-single-parallel-light-direction-from-two-rods','影长比例相同，方向也要核对吗？','俯视地面。两杆高 2 米与 3 米，影长 4 米与 6 米。转动第二条影子，保持长度不变。',25,-30,30,5,a=>{
    const P=[47,52],Q=[47,92];
    return [arrow(P,[111,52],blue)+arrow(Q,polar(Q,96,-a),teal)+mark(P,ink,4)+mark(Q,ink,4)+
      dashedLine(47,92,199,92,muted,1)+txt(119,31,'固定方向',154,ink,13),
      '高比影长','2∶4 ＝ 3∶6','方向差 '+Math.abs(a)+'°',a?'不同向':'同向',
      '两组高与影长的比均为 1∶2。'+(a?'但影子方向不同，不能用同一组平行光解释。':'影子从各自杆底朝同一方向，方向条件也满足。')];
  },'除了高度和影长比例，还需检查两影从杆底到影尖是否同向。','°','影子转角');
  move('math.construct-orthographic-projection-by-perpendicular-feet','平行光线什么时候成为正投影？','四条投射线彼此平行，右侧竖线表示屏。调整投射线与屏的夹角，找出垂直位置。',80,70,110,2,a=>{
    const x=201,dy=102*tan(a-90),start=x-102;
    return [screenLine(x)+r(4,j=>{
      const y=50+19*j;
      return arrow([start,y-dy],[x,y],shades[j]);
    })+(a===90?squareMark([99,50],[201,50],[201,19],11):''),
      '方向相同','与屏夹角',Math.min(a,180-a)+'°',a===90?'形成正投影':'斜投影',
      a===90?'四条投射线均垂直于投影面，满足正投影条件。':'四条线虽然平行，但与屏不垂直，属于斜投影。'];
  },'正投影要求每条投射线都垂直于投影面。','°','从屏方向起量');
  move('math.compare-central-projection-scales-at-two-depths','等宽的纸片，靠灯近时影子怎样变？','示例灯屏相距 30 格，物片宽 4 格，始终平行屏。用同一片先后放在不同位置，蓝线是影宽。',12,6,24,1,n=>{
    const {g,X}=raySketch(33,78,4,n,30,5.25);
    return [g+sliderPoint([X,78],5.25),'灯屏 30 格','灯物 '+n+' 格','纸片宽 4 格','影宽 '+number(120/n)+' 格',
      '放大率为 30÷'+n+'，影宽为 '+number(120/n)+' 格。灯和屏不动，片距灯越近，分母越小，影子越宽。'];
  },'两片等宽、屏距相同且各自影子可量，离光源较近的那片影子较宽。','格','灯到物片');
  move('math.pep9b-old-light','两束投射线都与地面成六十度','两条不同直线都向同一侧倾斜。左右移动第二条，保持两角不变。',72,48,100,2,x=>{
    const base=y=>[y,121],top=y=>polar(base(y),106,-60);
    return [l(23,121,215,121,ink)+[46,46+x].map((y,j)=>seg(base(y),top(y),shades[j],2.4)+
      ang(top(y),base(y),[y+48,121],shades[j],17)+txt(y+27,107,'60°',39,ink,12)).join('')+
      sliderPoint(base(46+x),1),
      '两线平行','同向倾斜','均为 60°','交点 0 个',
      '两个同位角都为 60 度。平移一条直线后，只改变两线距离，两条不同的平行直线没有交点。'];
  },'同一平面内两条不同直线既平行，就没有交点。','格','水平间隔（示意）');
  inspect('math.pep9b-old-classify','正投影也属于平行投影吗？','逐组查看四组投射线，判断同一组内的射线方向是否相同。',['甲','乙','丙','丁'],k=>{
    const g=k===3?l(34,121,207,121,ink,3)+r(3,j=>arrow([64+53*j,34],[64+53*j,117],teal)):
      screenLine(201)+r(3,j=>arrow([42,k?55+j*31-(k===1?22:0):78],[197,55+j*31],shades[j]))+(k?'':lightSource([42,78]));
    return [g,'甲乙丙丁'[k]+'组',k?'同方向':'同起点',k===0?'中心投影':k===1?'斜投影':'正投影',k?'属于平行投影':'不平行',
      ['甲组从同一点出发，方向不同。','乙组射线互相平行，虽然斜着到达投影面，仍属于平行投影。','丙组都垂直于同一竖直投影面，彼此平行。','丁组都垂直于同一水平投影面，彼此平行。'][k]];
  },'乙、丙、丁三组都是平行投影，其中丙、丁还是正投影。');
  move('math.broken-shadow-vertical-restoration','影子爬上墙，怎样恢复旗杆原高？','每向右 3 米，光线下降 2 米。沿地面从旗杆移向 12 米外的墙，观察墙顶影点与累计落差。',6,0,12,1,n=>{
    const X=x=>44+12*x,Y=y=>131-12*y,h=9-n*2/3;
    return [l(X(0),Y(0),X(12),Y(0),ink,2.5)+l(X(0),Y(0),X(0),Y(9),blue,4)+
      l(X(12),Y(0),X(12),Y(5),ink,4)+l(X(12),Y(0),X(12),Y(1),teal,5)+
      r(4,j=>wire([[X(3*j),Y(9-2*j)],[X(3*j+3),Y(9-2*j)],[X(3*j+3),Y(7-2*j)]],smoke,1.2,'3 3'))+
      l(X(0),Y(9),X(12),Y(1),ochre,2.5)+dashedLine(X(n),Y(h),X(n),Y(0),muted)+sliderPoint([X(n),Y(h)],12),
      '向右 '+n+' 米','落差 '+number(2*n/3)+' 米','余高 '+number(h)+' 米','墙上高 1 米',
      '平行光下每 3 米水平距离对应 2 米落差。目前下降 '+number(2*n/3)+' 米。到墙共下降 8 米，另有 1 米落在墙上。'];
  },'墙上的 1 米是竖直高度。旗杆高 12×2÷3＋1＝9 米。','米','水平移过');
  move('math.shadow-gap','用影长差和高度差确定共同斜率','两杆影长 3 米与 5 米，竖杆的高比影长相同。试调这个比例，使两根杆的高度相差 1 米。',.4,.2,.8,.05,k=>{
    const h1=fmt(3*k),h2=fmt(5*k);
    return [r(2,j=>{
      const x=j?114:34,s=j?95:57,h=s*k;
      return l(x,120,x+s,120,ink,2.5)+l(x,120,x,120-h,shades[j],4)+l(x,120-h,x+s,120,ochre,1.8)+txt(x+s/2,138,j?'5 米':'3 米',54,ink,12);
    })+pointer([114,120-95*k],95),
      '高与影长比 '+k,'矮 '+h1+' 米','高 '+h2+' 米','相差 '+fmt(2*k)+' 米',
      '两段影长相差 2 米，杆高就相差 2×'+k+'＝'+fmt(2*k)+' 米。'+(same(k,.5)?'正好满足高差 1 米，较高杆高 2.5 米。':'继续调整至相差 1 米。')];
  },'高与影长的比为 1÷（5−3）＝0.5，较高杆为 5×0.5＝2.5 米。','','高与影长比');
  move('math.point-lamp-screen','影宽十五厘米时，屏距灯多远？','灯到物片 20 厘米，物片宽 6 厘米。左右拖动纸屏，保持与物片平行。',38,25,60,1,n=>{
    const {g,S}=raySketch(34,72,6,20,n,3);
    return [g+sliderPoint([S,117],3),'物距 20 厘米','屏距 '+n+' 厘米','影宽 '+fmt(.3*n)+' 厘米',n===50?'正好符合':n<50?'屏再远些':'屏移近些',
      '屏距与物距的比为 '+n+'÷20，影宽随之变为 6×'+n+'÷20＝'+fmt(.3*n)+' 厘米。'];
  },'影宽是物宽的 15÷6＝2.5 倍，屏到光源为 20×2.5＝50 厘米。','厘米','屏距');
  move('math.design-three-paper-model-views-at-one-scale','三十二厘米怎样缩放到八厘米内？','纸面只留 8 厘米，橙线标出右边界。改变比例 1∶n 的后项。',2,2,5,1,n=>{
    const u=32/n;
    return [txt(118,36,'纸面上限 8 厘米',178)+b(29,49,88,22,warm,1)+
      b(29,88,11*u,24,u>8?rose:mint,2,ink,1.1)+dashedLine(117,41,117,121,ochre,2)+
      txt(118,134,'图长 '+number(u)+' 厘米',180,ink,13),
      '比例 1∶'+n,'32 ÷ '+n,number(u)+' 厘米',u===8?'刚好放下':u>8?'超出限制':'留有余地',
      '图长等于实长除以 '+n+'，得 '+number(u)+' 厘米。'+(u>8?'仍超出 8 厘米上限。':'不超过纸上允许的 8 厘米。')];
  },'选项中只有 1∶4 能把 32 厘米缩到 8 厘米内。','','比例后项');
  inspect('math.read-facade-openings-and-plan-depth-on-a-paper-building','同样高的窗，开在前墙还是后墙？','左边保持窗底高 4 格。右边为俯视平面，分别把开口符号放到两个平行墙面。',['前墙开口','后墙开口'],k=>{
    const y=k?45:106;
    return [grid(28,28,12,7,7,(x,y)=>sq(x,y,12,ice,smoke,.8))+
      b(52,40,36,24,sky,1,blue,1.6)+l(52,64,88,64,teal,3)+
      b(132,45,79,61,fog,1,muted,1)+l(132,45,211,45,ink,4)+l(132,106,211,106,ink,4)+
      l(155,y,188,y,teal,6)+txt(171,32,'后墙',72,ink,12)+txt(171,133,'前墙',72,ink,12)+txt(69,133,'窗底 4 格',82,ink,12),
      '立面相同','高度固定','查看俯视标记',k?'后墙开口':'前墙开口',
      '左图能给出窗底高，却不能单独确定深度。右图绿色开口落在'+(k?'后墙':'前墙')+'上，补充了前后位置。'];
  },'查看平面图中开口符号落在哪一面墙，再对应到立面高度。');
  inspect('math.validate-an-assembled-paper-model-against-all-target-views','后边多伸出一格，哪个方向能复核？','示例中原来深 3 格，模型深 4 格。橙色标出模型多出的部分。',['主视','俯视','左视'],k=>{
    const gridCells=k===0?[6,3]:k===1?[6,4]:[4,3];
    return [tileGrid(...gridCells,(x,y,i,j,u,s)=>sq(x,y,s,k&&(!u&&k===1||!j&&k===2)?warm:sky,ink,1)).g,
      ['正面','上面','左侧'][k],k?'看见深度':'深度消去',k?'4 格和 3 格':'正面一样',k===2?'横轴量深度':'换方向验证',
      ['主视图只保留左右和高，不能发现多出来的一格深度。','俯视能看出后边多了一排。','从左面看，水平轴就是总深度，能直接复核原来的 3 格和模型的 4 格。'][k]];
  },'前后总宽还可以从左侧复核。');
  inspect('math.select-the-covered-faces-of-a-solid-from-its-views-and-purpose','有顶无底的长方体罩需要哪些布？','长 4、宽 3、高 2 米。从侧面开始，逐步加入所需的面。',['前后两面','再加左右','最后加顶'],k=>{
    const g=solid([4,3,2],{pitch:29,skip:[5],transparent:true,colours:j=>j===4?k===2?gold:'#ffffff18':j%2?k?mint+'c8':'#ffffff20':sky+'c8'});
    return [g,'无底罩','前后 16 m²',k?'左右 12 m²':'还缺左右',k===2?'总计 40 m²':'待加顶面',
      ['前后两片各 4×2＝8 平方米。','左右两片各 3×2＝6 平方米。四周合计 28 平方米。','再加顶面 4×3＝12 平方米，底部开口不用布。'][k]];
  },'2×（4＋3）×2＋4×3＝40 平方米。');
  move('math.pep9b-old-cube','让一个正方形面正对投影面','棱长 7 厘米。左右拖动，使每条边按 1 厘米一格直接投到图上。',50,0,100,5,v=>{
    const s=[7,7,7],k=1-v/100;
    return [spinSurface(solid(s,{grid:s,paperGrid:'#53848f',yaw:33*k,pitch:27*k}),100),
      '边长 7 厘米',v===100?'正对一个面':'斜看中','转到正对时','7 × 7 ＝ 49',
      v===100?'另一个平行面正好投到同一个正方形中，外框面积为 49 平方厘米。':'斜看时还会看见其他面。转到 100% 让一个面平行投影面，再计数。'];
  },'正投影轮廓是边长 7 厘米的正方形，面积 49 平方厘米。','%','转到正面');
  const stripe=(x,y,w,n,M,col=teal,tick=0)=>{
    const end=x+w*n/M;
    return b(x,y-9,w,18,ice,3)+b(x,y-9,end-x,18,col,3)+
      (tick?r(Math.floor(M/tick)-1,j=>l(x+w*(j+1)*tick/M,y-8,x+w*(j+1)*tick/M,y+8,paper,1)):'')+l(end,y-12,end,y+12,ink,1.6);
  };
  const mapPaper=(x=27,y=22,w=181,h=112)=>b(x,y,w,h,'#f3f6ea',3,smoke,1)+
    r(Math.floor(w/14),i=>l(x+(i+1)*14,y,x+(i+1)*14,y+h,'#d8e4d5',.65))+
    r(Math.floor(h/14),i=>l(x,y+(i+1)*14,x+w,y+(i+1)*14,'#d8e4d5',.65));
  const tickLine=(x,y,n,step,col=ink)=>l(x,y,x+n*step,y,col,1.65)+r(n+1,i=>l(x+step*i,y-4,x+step*i,y+4,col,1.3));
  const compass=(x,y)=>arrow([x,y+36],[x,y],ink)+txt(x,y-6,'北',24,ink,12);
  inspect('math.map-drawing-select-scale-to-fit-paper','六十米怎样刚好画满十二厘米？','把 60 米先换成 6000 厘米。纸面上限是 12 厘米，过长的图用箭头指向纸外。',['1∶50','1∶500','1∶5000'],k=>{
    const n=[50,500,5000][k],u=6000/n;
    return [mapPaper(30,31,168,84)+tickLine(30,91,12,14)+
      l(30,74,Math.min(198,30+u*14),74,u>12?red:teal,6)+(u>12?arrow([191,74],[219,74],red):'')+
      txt(114,132,'可用 12 厘米',155),
      '1∶'+n,'6000 ÷ '+n,'图长 '+u+' 厘米',u>12?'超出纸面':u===12?'恰好放满':'还有余量',
      '实长不变，图长等于 6000 除以 '+n+'，得 '+u+' 厘米。'+(u===12?'与纸长正好相同。':'这不是正好 12 厘米。')];
  },'6000÷12＝500，应选 1∶500。');
  const mapUnits=(id,title,prompt,unit,timesN,measure,why,scaleName='厘米')=>move(id,title,prompt+' 每前进一格，再加一个单位对应的距离。',1,0,timesN,1,n=>{
    const pitch=163/timesN;
    return [mapPaper()+r(timesN,j=>tap(0,j+1,tile(37+j*pitch,49,pitch,32,unit,j<n?mint:ice)))+
      tickLine(37,100,timesN,pitch)+sliderPoint([37+pitch*n,100],pitch)+txt(118,127,'一格 '+unit+' '+measure,161,ink,12),
      '图长 '+n+scaleName,'每格 '+unit+measure,n+' × '+unit,'实长 '+n*unit+measure,
      '已经量到 '+n+' 格，实地长度为 '+n+'×'+unit+'＝'+n*unit+measure+'。'];
  },why,scaleName,'已量');
  mapUnits('math.map-graphic-scale-resize-with-drawing','三格长的操场有多长？','图示比例尺的一格代表 20 米。',20,3,'米','3×20＝60 米。','格');
  mapUnits('math.pep6a-check-scale','沿射线量到三厘米','图上 1 厘米代表 15 千米，沿同一方向逐格量。',15,3,'千米','3 厘米代表 15×3＝45 千米。');
  mapUnits('math.pep9b-old-map','先找到每厘米代表的实长','图上 3 厘米对应 21 米，先算出 21÷3＝7，再量另一条边的 5 厘米。',7,5,'米','图上 1 厘米表示 7 米，5 厘米对应实长 35 米。');
  const mapGrid=(id,title,question,n,start,route,summary,why,unit='格')=>move(id,title,question,start,0,n,1,k=>{
    const {map,g}=axes(-.5,8.7,-.5,6.6,true,1,[26,22,184,105]);
    const path=rangeN(k+1).map(i=>map(route(i))),P=route(k);
    return [g+r(5,i=>txt(...addV(map([2*i,0]),[0,13]),2*i,22,muted,11))+
      r(3,i=>txt(...addV(map([0,2+2*i]),[-12,4]),2+2*i,18,muted,11))+
      (k?wire(path,teal,3.6):'')+path.map(q=>mark(q,teal,3)).join('')+mark(path.at(-1),ochre,5),
      '从 '+xy(route(0)),'横坐标 '+P[0],'纵坐标 '+P[1],'位置 '+xy(P),summary(k,P)];
  },why,unit,'已走');
  mapGrid('math.translate-differences-of-grid-indexes-into-physical-distances-using-the-scale-of-each-direction','向右四格再向上两格','横轴向右增大，纵轴向上增大。逐格移动，观察哪一个坐标发生变化。',6,2,n=>[2+Math.min(n,4),3+Math.max(n-4,0)],
    (n,P)=>'先走横向 '+Math.min(4,n)+' 格，再走竖向 '+Math.max(n-4,0)+' 格。当前点 '+xy(P)+'。','2＋4＝6，3＋2＝5。终点（6，5）。');
  mapGrid('math.translate-forty-five-degree-bearings-using-grid-diagonal-distance','沿东偏北四十五度走三十米','横轴向东，纵轴向北。小正方形的对角线对应 10 米，每次沿对角线前进。',3,1,n=>[1+n,2+n],
    (n,P)=>'已走 '+n*10+' 米，越过 '+n+' 条对角线，两个坐标同时加 '+n+'，到达 '+xy(P)+'。','30÷10＝3，横纵坐标各增加 3，终点（4，5）。','段');
  move('math.pep6b-unified-map','图上四厘米，实际十二千米','把四格均分到十二千米。再把每格表示的实际长度换算成厘米。',4,1,4,1,n=>[
    r(4,j=>tap(0,j+1,tile(22+j*48,35,48,38,'3 km',j<n?sky:ice)))+
      tickLine(22,91,4,48)+txt(118,123,'每格 1 厘米',153),
    '图长 '+n+' cm','实际 '+3*n+' km','即 '+300000*n+' cm','1∶300000',
    '图上 '+n+' 厘米，实地 '+3*n+' 千米，即 '+300000*n+' 厘米。图上 1 厘米对应实地 300000 厘米。'
  ],'12 千米＝1200000 厘米。1200000÷4＝300000，比例尺 1∶300000。','厘米','取图上的');
  move('math.pep6b-map-distance','路线分成两段，怎样用比例尺？','示例折线的两段在图上分别长 3 厘米与 4 厘米，每厘米表示 2 千米。沿路计量。',3,0,7,1,v=>{
    const A=[53,115],T=[53,43],B=[149,43],P=v<=3?[53,115-24*v]:[53+24*(v-3),43];
    return [mapPaper()+wire([A,T,B],smoke,3,'5 4')+wire(v<=3?[A,P]:[A,T,P],teal,4)+
      r(8,j=>tap(0,j,d(j<=3?53:53+(j-3)*24,j<=3?115-24*j:43,j===v?6:3,j===v?gold:ink)))+
      txt(142,104,'图上 1 cm',96,ink,13)+txt(142,122,'实地 2 km',96,ink,13),
      '第一段 '+Math.min(3,v),'第二段 '+Math.max(0,v-3),'图上共 '+v+' cm','实地 '+v*2+' km',
      '前后两段总共走过 '+v+' 厘米，实际路线长 '+v*2+' 千米。两段方向只作示意，实际要累计路程。'];
  },'（3＋4）×2＝14 千米。','厘米','已走图长');
  inspect('math.compare-two-map-scales','两张比例尺不同的图，能直接比线段吗？','甲图 1∶10000，图长 4 厘米。乙图 1∶20000，图长 3 厘米。切换到同一实地单位。',['比图长','比实长'],k=>[
    r(2,j=>txt(118,36+55*j,'甲乙'[j]+(k?' 实地 '+[400,600][j]+' 米':' 图上 '+[4,3][j]+' 厘米'),184)+
      stripe(31,55+55*j,174,k?[400,600][j]:[4,3][j],k?600:4,shades[j],k?100:1)),
    k?'同一实地单位':'不同的比例尺','甲每厘米 100 m','乙每厘米 200 m',k?'乙长 200 m':'甲图线较长',
    k?'实地长度甲 400 米，乙 600 米，乙长 200 米。':'图上甲多 1 厘米，但甲图中每厘米代表的距离只有乙图的一半。'
  ],'甲路 400 米，乙路 600 米。乙路长 200 米。');
  inspect('math.campus-map-reference-switch','画礼堂的位置，起点是校门还是旗杆？','每厘米代表 10 米。校门向北 20 米是旗杆，向北 65 米是礼堂。',['从校门量','从旗杆量'],k=>[
    compass(43,50)+l(92,126,92,28.5,smoke,3.3)+arrow([92,k?96:126],[92,28.5],jade)+
      [0,20,65].map((n,j)=>mark([92,126-1.5*n],j===k?ochre:ink,4)+txt(162,130-1.5*n,['校门 0','旗杆 20','礼堂 65'][j],99,ink,13)).join(''),
    k?'起点 旗杆':'起点 校门','方向 正北',k?'相距 45 米':'相距 65 米',k?'图上 4.5 cm':'图上 6.5 cm',
    k?'从校门到礼堂的 65 米中去掉前 20 米，旗杆到礼堂为 45 米，图上向北 4.5 厘米。':'若从校门量，是 65 米。题设要求从旗杆出发，须平移起点。'
  ],'旗杆向北 45 米是礼堂，图上向北 4.5 厘米。');
  inspect('math.model-height-support','塔模型的比例尺要用哪一段高度？','带展台共高 35 厘米，展台高 5 厘米。只有塔身模型按 1∶100 制作。',['含展台','只量塔身','还原实塔'],k=>[
    b(49,118,137,15,k?ice:warm,3,ink,1.3)+polygon([[78,118],[104,55],[117,28],[129,55],[155,118]],sky,blue,1.7)+
      r(4,j=>l(103-j*6,55+j*16,131+j*6,55+j*16,teal,3))+
      l(193,28,193,k?118:133,ochre,2.5)+dashedLine(117,28,193,28)+dashedLine(155,118,193,118),
    '模型 35 cm','展台 5 cm',k?'塔身 30 cm':'还没扣展台',k===2?'实塔 30 m':'先量塔身',
    ['35 厘米包括展台，若全乘比例会多算一段。','塔身高 35−5＝30 厘米。','30 厘米乘 100 是 3000 厘米，即 30 米。'][k]
  ],'塔身模型长 30 厘米，还原的实塔高 30 米。');
  move('math.enlarged-detail-map','放大图长二十八毫米，实际多长？','比例尺 4∶1。拖动下方实物尺寸，观察图纸上的长度何时达到 28 毫米。',4,1,8,1,n=>[
    txt(118,34,'图长 '+4*n+' mm',165)+stripe(29,53,176,n*4,32,blue,4)+
      txt(118,98,'实长 '+n+' mm',165)+stripe(29,116,176,n,32,teal,1)+
      dashedLine(183,38,183,69,ochre),
    '图实比 4∶1','图长 '+4*n,'实长 '+n,n===7?'符合题目':'目标 28 mm',
    '图长是实际长度的 4 倍。实长 '+n+' 毫米时，图长 '+n*4+' 毫米。'
  ],'图是放大图，用 28÷4＝7 毫米还原。','毫米','实长');
  move('math.map-reference-offset','从学校正西走到书店','地图上北下南。1∶2000 即图上 1 厘米表示 20 米。学校距左框 7 厘米。',2,0,4,1,n=>{
    const x=31+(7-n)*24;
    return [mapPaper(31,26,183,105)+compass(56,49)+tickLine(31,112,7,24)+
      mark([199,79],blue,5)+txt(193,58,'学校',42,ink,13)+l(x,79,199,79,teal,3)+
      sliderPoint([x,79],-24),
      '向西 '+20*n+' 米','图上左移 '+n+' cm','7 − '+n,'距左框 '+(7-n)+' cm',
      '向西是向左。已左移 '+n+' 厘米，因此距左边框 '+(7-n)+' 厘米，实地已走 '+20*n+' 米。'];
  },'80 米对应图上 4 厘米，书店距左边框 7−4＝3 厘米。','厘米','向西');
  inspect('math.usable-map-margin','留好四周边距，哪张图最大？','纸张 24 × 16 厘米，四边留 2 厘米。虚框内只能用 20 × 12 厘米。按比例缩放 60 × 40 米场地。',['1∶300','1∶400','1∶500'],k=>{
    const n=[300,400,500][k],w=6000/n,h=4000/n;
    return [b(28,18,180,120,ice,3,smoke,1)+b(118-w*3.75,78-h*3.75,w*7.5,h*7.5,k?mint:rose,0,k?teal:red,1.6)+
      dottedPath(boxPoints(43,33,150,90),ink),
      '1∶'+n,'长 '+w+' 厘米','宽 '+number(h)+' 厘米',k?k===1?'可放且较大':'能放，更小':'宽超界',
      k===0?'图长 20 厘米正好，图宽超过 13 厘米，超出可用的 12 厘米。':k===1?'画成 15 × 10 厘米，两方向均能放入。':'12 × 8 厘米能放入，但比 1∶400 画出的图小。'];
  },'给定方案中 1∶400 能放下且画出的图最大。');
  inspect('math.scale-cancels-in-area-share','整张图等比放大，绿地占比改变吗？','图上总面积 80 平方厘米，绿地 12 平方厘米。用方格示意相对面积，两图画面不按实际比例缩放。',['图上面积','还原实地'],k=>[
    grid(48,22,14,10,8,(x,y,i)=>sq(x,y,14,i<12?teal:sky,paper,.8)),
    k?'实地面积':'图上面积',k?'校园 2000 m²':'校园 80 cm²',k?'绿地 300 m²':'绿地 12 cm²','占 15%',
    k?'每个图上平方厘米对应实地 25 平方米。绿地 300 平方米除以总面积 2000 平方米，仍是 15%。':'12 个绿色方格占 80 格的 12÷80＝15%。'
  ],'两个面积都乘相同的面积倍率，所占比例不变，仍为 15%。');
  const scaleLine=(id,title,q,actual,one,start,why)=>move(id,title,q+' 虚线是应到的位置，拖动直道终点核对。',start,0,actual/one+2,1,n=>{
    const pitch=169/(actual/one+2),border=34+actual/one*pitch;
    return [mapPaper()+tickLine(34,101,actual/one+2,pitch)+
      dashedLine(border,45,border,119,ochre,2)+l(34,74,34+pitch*n,74,blue,4)+sliderPoint([34+pitch*n,74],pitch)+
      txt(119,40,'图上 1 cm 对应 '+one+' m',174,ink,13),
      '图长 '+n+' cm','表示 '+n*one+' 米','目标 '+actual+' 米',n*one===actual?'长度符合':n*one<actual?'短 '+(actual/one-n)+' cm':'长 '+(n-actual/one)+' cm',
      '图上 '+n+' 厘米表示实长 '+one*n+' 米。'+(n*one===actual?'已经与实长吻合。':'与目标的图长相差 '+Math.abs(n-actual/one)+' 厘米。')];
  },why,'厘米','图长');
  scaleLine('math.fit-a-long-jump-plan-on-grid-paper','八米长的沙坑在图上画几厘米？','比例尺为 1∶200，学校沙坑长 8 米。',8,2,2,'8 米为 800 厘米，800÷200＝4 厘米。');
  scaleLine('math.audit-a-field-plan-against-its-written-dimensions','图上的十一厘米还差多长？','直道实际 60 米，比例尺 1∶500。已画 11 厘米。',60,5,11,'60 米对应图上 12 厘米，现有 11 厘米，还需加 1 厘米。');
  const coordinateScale=(id,title,x0,x1,y,n,unit,why)=>move(id,title,'两点的纵坐标相同。图上从 '+xy([x0,y])+' 移到 '+xy([x1,y])+'，实际相距 '+n+unit+'。沿横轴逐格计数。',1,0,x1-x0,1,m=>{
    const pitch=165/(x1-x0),scale=n/(x1-x0);
    return [mapPaper(31,28,174,100)+txt(118,49,'纵坐标固定 '+y,176,ink,13)+
      tickLine(36,96,x1-x0,pitch)+r(x1-x0+1,j=>txt(36+pitch*j,116,x0+j,24,ink,12))+
      l(36,74,36+pitch*m,74,blue,3)+sliderPoint([36+pitch*m,74],pitch),
      '共 '+(x1-x0)+' 个单位','每格 '+scale+unit,'已走 '+m+' 格','实地 '+m*scale+unit,
      '横坐标从 '+x0+' 到 '+x1+'，共有 '+(x1-x0)+' 个间隔。一路平均分成这些间隔，每一格对应 '+scale+unit+'。'];
  },why,'格','横向距离');
  coordinateScale('math.calibrate-a-coordinate-map-using-a-known-span','跨过零点，要数几个单位？',-2,4,1,18,'千米','4−（−2）＝6 个单位。18÷6＝3 千米。');
  coordinateScale('math.bnu-eight-upper-campus','图书馆到礼堂，每个坐标单位表示多远？',2,7,3,150,'米','横向相差 7−2＝5 格，每格 150÷5＝30 米。');
  move('math.bearing-scale-origin','怎样标出北偏西四十度的书店？','图上每厘米 200 米，图距 3 厘米。保持 40° 夹角不变，从学校向西北逐段量。',2,0,3,1,n=>{
    const O=[143,120],P=polar(O,30*n,-130);
    return [mapPaper(29,19,176,119)+arrow(O,[143,39],ink)+txt(143,33,'北',24)+
      arrow(O,[43,120],ink)+txt(39,108,'西',25)+dashed(O,orb(-130,90,O))+
      arc(-90,-130,ochre,22,O)+txt(124,88,'40°',26,ochre,12)+
      seg(O,P,teal,3)+r(3,j=>tap(0,j+1,mark(orb(-130,30*(j+1),O),j+1===n?ochre:blue,j+1===n?5:3)))+
      mark(O,ink,4)+txt(174,126,'学校',48,ink,13),
      '北偏西 40°','图距 '+n+' cm','每厘米 200 m','实地 '+200*n+' 米',
      '从正北方向向西偏转 40 度，当前图距 '+n+' 厘米，实地 '+n*200+' 米。'];
  },'书店在学校北偏西 40° 方向，距离 3×200＝600 米。','厘米','已量');
  inspect('math.enlarged-map-original-denominator','复印放大后，每厘米代表的实长会怎样？','原图 1∶60000，复印使同一段从 3 厘米变为 4 厘米。保持实地距离不变。',['原图','放大后'],k=>{
    const n=k?4:3,v=180000/n;
    return [txt(118,35,'同一段实长 180000 cm',186,ink,13)+
      stripe(30,58,176,n,4,k?teal:blue,1)+r(n,j=>tile(27+182*j/n,85,182/n,33,v,k?mint:sky,ink,12)),
      '图长 '+n+' cm','实长 180000 cm','1 cm 对应 '+v,'1∶'+v,
      '每格是图上 1 厘米，格内数字为它代表的实地厘米数。180000÷'+n+'＝'+v+'。'];
  },'3×60000＝180000 厘米。复印后每厘米对应 180000÷4＝45000 厘米，比例尺 1∶45000。');
  const ratioStrips=(a,z,per=1,labels=[],opts={})=>{
    const {scale=Math.max(a,z),cols=shades}=opts;
    return [a,z].map((n,j)=>txt(118,38+59*j,labels[j]??n,180,ink,13)+
      stripe(29,55+59*j,178,n,scale,cols[j],per)).join('');
  };
  const reducePair=(id,title,labels,a,b,units,why)=>inspect(id,title,'固定上下顺序不变。按同一份的大小重新分格，观察两条带的份数。',units.map(z=>'每份 '+z),k=>{
    const g=units[k],m=a/g,n=b/g;
    return [ratioStrips(a,b,g,[labels[0]+' '+a,labels[1]+' '+b]),'每份 '+g,'上 '+m+' 份','下 '+n+' 份',m+'∶'+n,
      '两个数都除以 '+g+'，得到 '+m+' 比 '+n+'，比值仍是 '+fraction(a,b)+'。'+(k===units.length-1?'现在两项只有公因数 1。':'试试更大的公因数。')];
  },why);
  reducePair('math.ratio-order-normalize-units-simplify','十八比十二，怎样同时等分？',['长边','短边'],18,12,[1,2,3,6],'同时除以最大公因数 6，长边比短边为 3∶2。');
  reducePair('math.ratio-reversed-language','乙与甲的比，谁在前面？',['乙组','甲组'],8,12,[1,2,4],'先乙后甲，8∶12＝2∶3，乙是甲的 2/3。');
  move('math.proportion-equal-ratios-find-missing-term','三比五的后项变为二十','每增加一组，同时增加 3 格和 5 格。拖到下方满 20 格。',1,1,4,1,n=>[
    ratioStrips(3*n,5*n,1,['前项 '+3*n,'后项 '+5*n],{scale:20}),
    '同乘 '+n,'3 × '+n+' ＝ '+3*n,'5 × '+n+' ＝ '+5*n,3*n+'∶'+5*n,
    '每组前项 3，后项 5。共 '+n+' 组，前项 '+3*n+'，后项 '+5*n+'，前后比值保持不变。'
  ],'20 是 5 的 4 倍，3×4＝12。','组','组数');
  const productPairs=(arr,k)=>{
    const [a,b,c,d]=arr,X=[38,90,147,199],Y=80;
    return r(4,j=>tile(X[j]-17,Y-17,34,34,arr[j],(j===0||j===3)?k===1?ice:sun:k===0?ice:mint))+
      txt(64,Y+5,'∶',14)+txt(119,Y+5,a*d===b*c?'＝':'≠',17)+txt(173,Y+5,'∶',14)+
      (k!==1?wire([[38,62],[38,42],[199,42],[199,62]],ochre,2.4):'')+
      (k!==0?wire([[90,98],[90,121],[147,121],[147,98]],jade,2.4):'');
  };
  inspect('math.pep6b-product-check','比例中的外项在哪里？','两端用橙色相连，中间两项用绿色相连。切换两组乘积。',['外项','内项','对照'],k=>[
    productPairs([3,5,12,20],k),k===0?'两端':k===1?'中间':'乘积相等',k===1?'5 × 12':'3 × 20','乘积 60','同一个比例',
    k===0?'外项是最左和最右的 3、20，乘积为 60。':k===1?'内项为 5 和 12，相乘也得 60。':'比例成立时，外项的积和内项的积相等。'
  ],'外项的积为 3×20＝60。');
  inspect('math.pep6b-ratio-equation','十二比八的比值怎么读？','把 8 看成一整条，观察 12 比它多出多少，再化成小数。',['按 1 分格','按 4 分格','化成小数'],k=>[
    ratioStrips(12,8,k?4:1,['前项 12','后项 8']),
    '12∶8','12 ÷ 8',k?'3 ÷ 2':'从前往后除',k===2?'比值 1.5':'后项作一份',
    k===2?'12 是一个 8 加半个 8，比值是 1.5。':k?'每 4 个一组，上面是 3 组，下面是 2 组。':'12 比 8 多出的 4，正好是 8 的一半。'
  ],'12÷8＝1.5。');
  inspect('math.pep6b-share-ratio','男生占总人数的百分之几？','18 名男生用蓝色表示，27 名女生用绿色表示。比较两个分母回答的不同问题。',['与女生比','与总数比'],k=>[
    grid(24,32,21,9,5,(x,y,i)=>d(x+9,y+7,7.6,i<18?blue:teal))+
      b(22,k?26:68,190,k?106:64,'none',5,ochre,2),
    '男生 18 人','女生 27 人',k?'分母 45':'分母 27',k?'占总数 40%':'男女比 2∶3',
    k?'把两个组都圈入分母，总人数 18＋27＝45。男生人数占 18÷45＝40%。':'只圈女生时求的是男生与女生的比，尚未包含全体同学。'
  ],'18÷（18＋27）＝40%。');
  move('math.bnu-six-upper-stride-ratio','三十六步走二十七米，平均每步多远？','平均分配这段距离。每格代表一步，步长只按平均值示意。',12,1,36,1,n=>[
    grid(29,38,20,9,4,(x,y,j)=>tap(0,j+1,b(x+6,y+2,9,16,j<n?teal:ice,4,smoke,.8)))+
      txt(118,136,'每行 9 步',174,ink,13),
    n+' 步','均摊 '+n*.75+' 米','27 ÷ 36','每步 0.75 米',
    '距离与步数的比值为 27÷36＝0.75。按平均步长计算，'+n+' 步相当于 '+n*.75+' 米。'
  ],'以米为单位，行进距离与步数的比值为 0.75。','步','取前');
  const fractionalRatio=(id,title,question,values,m,labels,why)=>inspect(id,title,question,['原表示','统一单位','化简'],k=>{
    const [a,z]=values;
    return [ratioStrips(a,z,k?m:0,k?[a/m+' 份',z/m+' 份']:labels),
      '保持顺序',labels[0],labels[1],k===2?a/m+'∶'+z/m:'找到相等小份',
      k?'用同一个小单位量，前者占 '+a/m+' 份，后者占 '+z/m+' 份。':'两个数表示方法不同，先换成相同的小单位，再按原顺序写比。'];
  },why);
  fractionalRatio('math.bnu-six-upper-rhythm-ratio','四分之三和二分之一的长度比','只按时长画两条带，把四分之一拍作为一份。',[3,2],1,['3/4 拍','1/2 拍'],'3/4 和 1/2 分别为 3 和 2 个四分之一，最简比为 3∶2。');
  fractionalRatio('math.ratio-value-after-unit-conversion','四十五秒比两分钟，先统一单位','2 分钟等于 120 秒。取 15 秒为一份，再用前项除以后项。',[45,120],15,['45 秒','2 分钟'],'45÷120＝3/8，比值为八分之三。');
  fractionalRatio('math.mixed-form-ratio-simplify','小数与分数怎样化成整数比？','0.4 等于五分之二。用相同大小的五分之一作单位。',[2,3],1,['0.4','3/5'],'2/5∶3/5＝2∶3。');
  inspect('math.common-water-mix-compare','把两个比的后项都调成九十','原记录甲是 6 比 30，乙是 9 比 45。分别看两个比各项同乘相同倍数的结果。',['原记录','甲放大','乙也放大'],k=>{
    const x=k?3:1,y=k===2?2:1;
    return [ledger([['记录','糖（克）','水（克）'],['甲',6*x,30*x],['乙',9*y,45*y]],(i,j)=>j&&((j===1&&k)||(j===2&&k===2))?mint:null),
      '比值均为 1/5','甲同乘 '+x,'乙同乘 '+y,k===2?'都是 18 克':'目标水量 90',
      ['两组分别同除以 6 和 9，最简比相同。','甲的两项同乘 3，得到 18 比 90。','乙的两项同乘 2，也得到 18 比 90。'][k]];
  },'两组都是 1 比 5。按同样后项 90 比较时，前项都是 18。');
  move('math.crop-to-aspect-ratio','保留长二十四，宽裁到多少？','原纸长 24 厘米、宽 18 厘米。上下拖动下边界，让长和宽的比变成 3∶2。',18,10,18,1,n=>{
    const y=24+6*n;
    return [b(46,24,144,108,rose,0,smoke,1)+b(46,24,144,6*n,sky,0,blue,1.5)+
      r(2,j=>l(94+j*48,24,94+j*48,y,blue,1.2,'3 3'))+dashedLine(46,72,190,72,blue)+
      handle([118,y],6,0,true),'长 24 厘米','宽 '+n+' 厘米','24∶'+n,n===16?'符合 3∶2':'再调宽度',
      '长 24 厘米分为 3 份，每份 8 厘米。宽是 '+n+' 厘米，'+(n===16?'刚好是 2 个 8 厘米。':n>16?'多于 2 份。':'不足 2 份。')];
  },'24÷3×2＝16，宽裁成 16 厘米。','厘米','保留宽度');
  inspect('math.unit-rate-pair-mismatch','找出同速行驶表中写反的两格','第一小时 40 千米确定速度。检查各列路程除以时间是否相同。',['原表','交换后两格'],k=>{
    const a=k?[40,80,120]:[40,120,80];
    return [ledger([['小时',1,2,3],['千米',...a],['每小时',40,a[1]/2,number(a[2]/3)]],(i,j)=>j&&i>1?k?mint:rose:null,{weights:[1.5,1,1,1.45]}),
      '首列 40','第 2 列 '+a[1]/2,'第 3 列 '+number(a[2]/3),k?'速度一致':'速度变化',
      k?'两小时 80 千米，三小时 120 千米，各列之商都为 40。':'第二列算出每小时 60 千米，第三列不足 27 千米，与第一列不一致。'];
  },'交换 120 与 80，修正为 40、80、120 千米。');
  inspect('math.golden-ratio-crop','蝴蝶图的长宽比能保持吗？','原框为 20 × 12 厘米。比较只裁长度、两边同减与两边同除的结果。',['原图','只短长边','各减 2','各减半'],k=>{
    const [w,h]=[[20,12],[18,12],[18,10],[10,6]][k];
    return [dottedPath(boxPoints(35,28,166,99.6))+b(118-w*4.15,78-h*4.15,w*8.3,h*8.3,sky,1,blue,1.3)+
      at(118,78,'<g transform="scale('+(w/20)+' '+(h/12)+')">'+
        p('M0 2Q-63-64-54-12Q-49 6-17 5Q-56 26-21 35Q-9 38 0 9Q14 43 36 27Q46 16 18 6Q66-2 52-31Q31-38 0 2Z',teal,jade,1.2)+l(0,-19,0,23,ink,4)+'</g>'),
      '长 '+w+' 厘米','宽 '+h+' 厘米','宽长比 '+fraction(h,w),k===0||k===3?'形状保持':'比例改变',
      '宽除以长为 '+number(h/w,3)+'。'+(same(h/w,.6)?'与原图 0.6 一致。':'和原图不同。这里只比较边框比例，内部图案按新框示意。')];
  },'长宽都减半后 6÷10＝0.6，与原来的 12÷20 相同。');
  inspect('math.rebuild-proportion-from-products','用两块面积相同的板检查比例','原面积 6×14＝7×12。切换排列，橙线连外项，绿线连内项。',['6∶14 在前','6∶7 在前','换后两项'],k=>{
    const a=[[6,14,7,12],[6,7,14,12],[6,7,12,14]][k],x=a[0]*a[3],z=a[1]*a[2];
    return [productPairs(a,2),'按交叉积核对','外项积 '+x,'内项积 '+z,x===z?'比例成立':'两积不同',
      '两端乘积 '+x+'，中间两项乘积 '+z+'。'+(x===z?'它们与两块板的相等面积 84 一致。':'这组排列不能构成比例。')];
  },'把 6 和 14 放在两端，7 和 12 放中间，得到 6∶7＝12∶14。');
  move('math.zero-as-ratio-term','零次进球还能算比值吗？','固定 5 次射门。由零次进球开始，改变进球数，对照比的前项和后项。',0,0,5,1,n=>[
    r(5,j=>tap(0,j+1,d(44+37*j,73,15,j<n?teal:ice,j<n?jade:smoke,1.4)))+
      txt(118,122,'每个圆代表一次射门',191,ink,13),
    '进球 '+n+' 次','射门 5 次',n+'∶5','比值 '+n/5,
    '按进球数比射门数的顺序写 '+n+'∶5，分母是 5。'+(n===0?'前项为 0 可以计算，0÷5＝0。':'仍用前项除以后项。')
  ],'原记录写成 0∶5，后项非零，比值为 0。','次','进球');
  const firstQuadrant=(n,k,topValue=6)=>{const X=x=>42+161*x/topValue,Y=y=>115-80*y/(k*topValue);
    const g=r(topValue+1,i=>l(X(i),35,X(i),115,smoke,.75)+l(42,Y(i*k),203,Y(i*k),smoke,.75))+
      arrow([42,115],[216,115],ink)+arrow([42,115],[42,21],ink)+
      txt(31,131,0,24,ink,12)+txt(201,133,topValue,29,ink,12)+txt(25,39,k*topValue,26,ink,12)+
      l(42,115,X(topValue),Y(k*topValue),blue,2.4)+
      r(topValue+1,i=>mark([X(i),Y(k*i)],blue,3))+
      dashedLine(X(n),115,X(n),Y(k*n),teal)+dashedLine(42,Y(k*n),X(n),Y(k*n),teal)+
      sliderPoint([X(n),Y(n*k)],161/topValue);
    return g;
  };
  move('math.direct-proportion-invariant-quotient','每多买一本，总价怎样变？','每本 8 元，不另收费用。横轴为本数，纵轴为元。整数点是可购买的本数，直线辅助比较。',2,2,5,1,n=>[
    firstQuadrant(n,8,5),n+' 本','总价 '+n*8+' 元',n*8+' ÷ '+n,'每本 8 元',
    '买 '+n+' 本总价 '+8*n+' 元。总价除以本数始终为 8，数量放大几倍，总价也随之放大几倍。'
  ],'总价＝8×本数，比值固定，成正比例。','本','购买');
  const zeroOrigin=(id,title,what,unit,rate,why)=>move(id,title,'横轴为分钟数，纵轴为'+what+'。从图线任一点回到起始时刻。',2,0,6,1,t=>[
    firstQuadrant(t,rate),'已过 '+t+' 分钟','每分 '+rate+unit,'共 '+t*rate+unit,xy([t,t*rate]),
    t?'从零起步，'+t+' 分钟累计 '+rate+'×'+t+'＝'+t*rate+unit+'。回到零分钟，再看图上的位置。':'时间为 0，累计量也为 0，起点是坐标原点（0，0）。'
  ],why,'分钟','经过');
  zeroOrigin('math.direct-proportion-graph-origin-constant-slope','录入总条数的图线从哪里开始？','记录条数','条',5,'没有初始记录，总条数是分钟数的 5 倍，图线过原点。');
  zeroOrigin('math.bnu-six-lower-line-origin','空雨量器的累计量图从哪里起？','累计毫升数','毫升',3,'开始时雨量器为空，0 分钟对应 0 毫升。');
  inspect('math.identify-inverse-proportion-by-a-fixed-product-in-comparable-rows','二十四张卡片，换行数会改变什么？','每次排满所有行，保持张数不变。比较行数和每行卡片数。',['2 行','3 行','4 行','6 行'],k=>{
    const n=[2,3,4,6][k],m=24/n;
    return [tileGrid(m,n,(x,y,j,i,u,s)=>b(x+1,y+1,s-2,s-2,tints[u%3],2,muted,1)).g,
      n+' 行','每行 '+m+' 张',n+' × '+m,'积始终为 24',
      '排成 '+n+' 行，每行 '+m+' 张。行数乘每行张数是固定总量，一项增加为几倍，另一项就缩小为原来的几分之一。'];
  },'每行张数和行数的积固定为 24，两者成反比例。');
  const balanceBeam=(id,title,arm,max,why)=>move(id,title,'左侧距支点 3 格挂 4 个等重物，右侧距支点 '+arm+' 格。调整右边数量，比较两边“个数 × 格数”。倾斜只表示趋势。',4,1,max,1,n=>{
    const diff=n*arm-12,angle=Math.sign(diff)*9,O=[118,62],atX=x=>polar(O,x*14,angle);
    const bag=(P,k,c)=>{
      const [x,y]=P;
      return l(x,y,x,y+21,ink,1.6)+d(x,y,3.4,ink)+b(x-16,y+20,32,29,ice,6,muted,1.2)+
        r(k,i=>d(x-10+i%4*6.6,y+28+10*Math.floor(i/4),2.9,c));
    };
    return [polygon([[118,62],[102,126],[134,126]],mint,teal,1.7)+seg(atX(-6.3),atX(6.3),ink,5)+
      r(13,j=>d(...atX(j-6),1.4,paper))+bag(atX(-3),4,blue)+bag(atX(arm),n,ochre)+mark(O,gold,5)+
      txt(118,32,diff?diff>0?'右边下沉':'左边下沉':'水平平衡',170),
      '左边 4 × 3','左边积 12','右边 '+n+' × '+arm,'右边积 '+arm*n,
      '左边乘积 12，右边乘积 '+arm*n+'。'+(diff===0?'两个乘积相等，横杆能平衡。':diff<0?'右边不足，试着增加数量。':'右边过大，试着减少数量。')];
  },why,'个','右边');
  balanceBeam('math.compare-count-times-arm-length-on-a-balanced-beam-with-equal-weights','第六格挂几枚棋子？',6,5,'3×4＝12，12÷6＝2 枚。');
  balanceBeam('math.pep6b-balance-product','右边第二格怎样保持平衡？',2,8,'左边 3×4＝12，右边 2×6＝12，应挂 6 个。');
  inspect('math.pep6b-power-table','两次电量费用记录的比值相同吗？','把金额分别除以对应电量，换算成每度的费用。',['第一次','第二次','统一到 1 度'],k=>[
    ledger([['记录','电量','金额'],['一',40,20],['二',80,40],['每度',1,'0.5']],(i,j)=>j===k+1?tints[k]:null),
    k===2?'统一单位':'第 '+(k+1)+' 次',k===0?'20 ÷ 40':k===1?'40 ÷ 80':'20/40＝40/80','比值 0.5','元每度',
    k===2?'两次记录的金额与电量同步翻倍，分别除以相应电量，都是每度 0.5 元。':'这一条记录的金额除以电量是 0.5 元每度。'
  ],'20÷40＝40÷80＝0.5，两次的单位费用都是 0.5 元。');
  move('math.pep6b-shadow-height','同一太阳下的竖杆和树有多高？','示例地面水平。参照杆高 2 米、影长 1.5 米。拖到树影长 6 米，两条光线保持平行。',2,1,4,.25,k=>{
    const h=k*24,s=k*18;
    return [l(25,124,218,124,ink)+l(40,124,40,100,blue,4)+l(40,100,58,124,ochre)+
      tree(121,124,h/42)+l(121,124-h,121,124,teal,2)+l(121,124-h,121+s,124,ochre,2)+
      l(121,124,121+s,124,ink,4)+handle([121+s,124],18),
      '倍数 '+k,'杆影 1.5 米','树影 '+fmt(1.5*k,3)+' 米','树高 '+2*k+' 米',
      '同一时刻两条对应光线平行，影长扩大到 '+k+' 倍，树高也是参照杆高度的 '+k+' 倍。'];
  },'影长相差 6÷1.5＝4 倍，树高约 2×4＝8 米。','倍','影长倍率');
  inspect('math.pep6b-project-days','每天多做三小时，天数怎样变？','工作总量和每小时效率不变。每个小格代表 1 小时，图上每行代表 1 天。',['每日 5 小时','每日 8 小时','每日 10 小时'],k=>{
    const h=[5,8,10][k],n=80/h;
    return [tileGrid(h,n,(x,y,i,j,u,s)=>sq(x,y,s,u%2?sky:mint,paper,.9),Math.min(110/n,180/h)).g,
      '总计 80 小时','每日 '+h+' 小时','需要 '+n+' 天',h+' × '+n+' ＝ 80',
      '原来每天 5 小时，16 天合计 80 小时。改为每天 '+h+' 小时，同样 80 小时需要 '+n+' 天。'];
  },'5×16＝80，80÷8＝10 天。');
  inspect('math.bnu-six-lower-ratio-unit','放大图的每一行满足三倍吗？','四条记录按放大图长度与实际长度的顺序排列，点选一行核对商。',['12 和 4','18 和 6','16 和 8','15 和 5'],k=>{
    const data=[[12,4],[18,6],[16,8],[15,5]],[a,z]=data[k];
    return [ledger([['图长','实长','比值'],...data.map(([a,z],i)=>[a,z,i===k?a/z:'—'])],(_,j)=>j===k+1?a/z===3?mint:rose:null,{click:true}),
      '第 '+(k+1)+' 组',a+' ÷ '+z,'商 '+a/z,a/z===3?'符合三倍':'需要复核',
      '图长除以实长，'+a+'÷'+z+'＝'+a/z+'。'+(a/z===3?'与要求相同。':'和要求的三倍不同。')];
  },'16÷8＝2，需要复核 16 与 8 这一组。');
  move('math.bnu-six-lower-share-pack','黄条三十根，按三比五配蓝条','每组蓝条 3 根、黄条 5 根。增减完整组，直到黄条数达到 30。',2,1,6,1,n=>[
    r(n,j=>r(8,i=>b(29+j*30,23+i*14,24,10,i<3?blue:gold,2))),
    n+' 组','蓝 '+3*n+' 根','黄 '+5*n+' 根','蓝∶黄 3∶5',
    n+' 组有蓝条 '+3*n+' 根，黄条 '+5*n+' 根。每增加一组，蓝增 3 根，黄增 5 根。'
  ],'30÷5＝6 组，蓝条 6×3＝18 根。','组','组数');
  move('math.bnu-six-lower-direct-test','匀速车的速度在哪个运算中保持不变？','示例车以每小时 40 千米匀速行驶。横轴小时数，纵轴千米数。改变正的行驶时间。',2,1,5,1,n=>[
    firstQuadrant(n,40,5),n+' 小时',40*n+' 千米',40*n+' ÷ '+n,'商始终 40',
    '已行 '+n*40+' 千米，用时 '+n+' 小时。路程除以用时得到速度，匀速时这个商不随时间改变。'
  ],'匀速且从起点计起，路程除以正的用时得到固定速度。','小时','用时');
  inspect('math.bnu-six-lower-inverse-test','六十份礼物怎样等量分工？','每格是一份，不同颜色的行区分不同的人。增加人数后观察每人的份数。',['5 人','6 人','10 人','12 人'],k=>{
    const n=[5,6,10,12][k],m=60/n;
    return [tileGrid(m,n,(x,y,i,j,u,s)=>sq(x,y,s,tints[u%3],paper,1)).g,'共 60 份',n+' 人','每人 '+m+' 份',n+' × '+m,
      n+' 人各做 '+m+' 份，两数相乘仍是 60。人数和每人份数的积不变。'];
  },'总份数固定，等量分工时人数×每人份数＝60。');
  move('math.unit-price-graph-horizontal','同样花十二元，哪种商品更贵？','横轴是千克数，纵轴是总价。甲线蓝色，乙线绿色。上下移动预算线，对照两处交点。',12,4,16,1,n=>{
    const X=x=>39+39*x,Y=y=>122-5.8*y,y=Y(n);
    return [l(39,122,210,122,ink)+l(39,122,39,23,ink)+
      l(39,122,X(16/6),Y(16),blue,2.5)+l(39,122,X(4),Y(16),jade,2.5)+
      r(4,j=>txt(X(j+1),139,j+1,22,ink,12))+dashedLine(39,y,207,y,ochre,2)+
      r(2,j=>{const x=X(n/(j?4:6));return dashedLine(x,y,x,122,shades[j])+mark([x,y],shades[j],4)})+pointer([39,y],5.8),
      '预算 '+n+' 元','甲 '+number(n/6)+' 千克','乙 '+number(n/4)+' 千克','甲单价更高',
      '同样 '+n+' 元能买的甲更少。总价图中甲线更陡，每千克费用更高。'];
  },'甲 12÷2＝6 元每千克，乙 12÷3＝4 元每千克，甲更贵。','元','预算');
  move('math.recover-sales-count-after-a-price-change-while-holding-total-revenue-fixed','单价减少四分之一，销量加四分之一够吗？','示例单价 4 元、销量 12 枚。降价后每枚 3 元。用长方形面积表示总额。',15,12,18,1,n=>[
    grid(30,32,9,12,4,(x,y)=>sq(x,y,9,sky,paper,.6))+
      grid(30,92,9,n,3,(x,y)=>sq(x,y,9,n===16?mint:warm,paper,.6))+
      txt(176,56,'48 元',75),
    n+' 枚','单价 3 元','总额 '+3*n+' 元','销量 '+fraction(n,12)+' 倍',
    '示例原总额 48 元。现卖 '+n+' 枚得到 '+3*n+' 元。'+(n===16?'4/3 倍销量正好保持总额不变。':n===15?'销量增 25% 后，总额只有 45 元。':'对比两片方格总数。')
  ],'单价变为 3/4，销量就需变为原来的 4/3，乘积才保持不变。','枚','示例销量');
  const linearPlot=(id,title,q,k,base,start,max,why)=>move(id,title,q+' 横轴为 x，纵轴为 y，虚线用于读坐标。',start,-max,max,1,x=>{
    const X=u=>117+75*u/max,Y=u=>78-47*u/(Math.abs(k)*max);
    const y=k*x,other=k*base;
    return [r(2*max+1,j=>l(X(j-max),31,X(j-max),125,smoke,.75))+
      arrow([29,78],[210,78],ink)+arrow([117,133],[117,20],ink)+txt(217,69,'x',15)+txt(102,27,'y',15)+
      l(X(-max),Y(-max*k),X(max),Y(max*k),blue,2.5)+
      mark([X(base),Y(other)],teal,5)+dashedLine(X(x),Y(y),X(x),78,jade)+dashedLine(117,Y(y),X(x),Y(y),jade)+
      sliderPoint([X(x),Y(y)],75/max),
      'x ＝ '+x,'y ＝ '+y,x?'y ÷ x ＝ '+k:'原点不能求商','点 '+xy([x,y]),
      x?'将横坐标 '+x+' 乘 '+k+'，对应的纵坐标为 '+y+'。直线斜向右下，横纵坐标异号。':'原点在直线上。比例系数要用横坐标非零的点求，不能用 0 除以 0。'];
  },why,'','横坐标 x');
  linearPlot('math.bnu-seven-upper-maps','从负四变十，输入六会变成什么？','同一倍率为 10÷（−4）＝−2.5。拖动金点到 x＝6。',-2.5,-4,-4,6,'6×（−2.5）＝−15。');
  linearPlot('math.bnu-eight-upper-draw','直线 y＝−3x 上的第二个点','从原点出发，拖到横坐标 2。观察横向增加时纵向怎样变化。',-3,0,0,4,'y＝−3×2＝−6。已知原点和（2，−6）就可确定直线。');
  linearPlot('math.bnu-eight-upper-line','经过负五、二十的比例直线','观察点（−5，20），再移动到其他非零横坐标，检查 y 与 x 的比值。',-4,-5,-5,6,'正比例函数 y＝kx，k＝20÷（−5）＝−4。');
  inspect('math.bnu-eight-upper-form','经过原点就一定是正比例吗？','同时检查图像是直线还是曲线，以及它是否经过原点。小图按各式单独选择纵轴单位。',['3x＋1','x²','8−8x','5x−2x'],k=>{
    const f=x=>[3*x+1,x*x,8-8*x,3*x][k],scale=[6,10,2,7][k];
    const X=x=>118+41*x,Y=y=>82-scale*y;
    return [arrow([24,82],[213,82],ink)+arrow([118,137],[118,20],ink)+
      wire(rangeN(41).map(j=>{const x=j/10-2;return [X(x),Y(f(x))]}),teal,2.6)+
      mark([118,82],ink,3)+mark([118,Y(f(0))],ochre,4),
      ['y＝3x＋1','y＝x²','y＝8−8x','y＝3x'][k],k===1?'曲线':'直线','x ＝ 0 时 y ＝ '+f(0),k===3?'正比例':'不满足',
      ['当 x 为 0，y 为 1，直线不经过原点。','曲线经过原点，但 y 除以非零的 x 等于 x，随输入变化。','当 x 为 0，y 为 8，也不经过原点。','5x−2x 化简为 3x，是经过原点的直线，非零输入时 y 与 x 的比固定为 3。'][k]];
  },'只有 y＝5x−2x 即 y＝3x，是正比例函数。');
  move('math.choose-balance-scale-spacing-within-a-fixed-beam','标到六百克，刻度间隔最多多大？','零点到杆端 30 厘米，每 100 克一个间隔，杆端可以用。观察第六个间隔是否越界。',4,4,6,1,n=>[
    txt(103,36,'可用长度 30 厘米',156)+b(28,49,150,40,warm,1)+
      r(7,j=>l(28+5*j*n,54,28+5*j*n,84,5*j*n>150?red:ink,1.8))+
      dashedLine(178,41,178,114,ochre,2)+txt(31,107,'0',24)+txt(28+30*n,107,'600',34,ink,13),
    n+' 厘米一格','共 6 个间隔','需要 '+n*6+' 厘米',n===5?'正到杆端':n<5?'还有空间':'越出杆端',
    '从零到 600 克，共 6 个间隔。每格 '+n+' 厘米时，共长 '+n*6+' 厘米。'
  ],'在给出的方案中，5 厘米正好占满 30 厘米，比 4 厘米大，6 厘米会越界。','厘米','间距');
  move('math.pep1a-between','排第三和第六的两个人之间有几人？','从第 3 位小雨起，沿队伍走到第 6 位小羽。蓝色标出两端，绿色标出经过的中间位置。',3,3,6,1,n=>[
    r(6,j=>{const x=37+32*j,i=j+1;return person(x,91,i===3||i===6?blue:i>3&&i<=n?teal:smoke,.8)+
      txt(x,115,i,26,ink,13)+(i>=3?tap(0,i,d(x,75,16,'transparent')):'');})+
      arrow([78,42],[37+(n-1)*32,42],ochre),
    '第 '+n+' 位','起点第 3','终点第 6','已数 '+Math.min(n-3,2)+' 人',
    '只数位置大于 3 且小于 6 的人。'+(n===6?'现在到达小羽，小羽本人也不算在中间。':'第 3 和第 6 位都不能计入。')
  ],'中间只有第 4 和第 5 位，共 2 人。','位','走到第');
  const flag=(x,y,s=1,c=teal)=>at(x,y,l(0,0,0,-30,ink,1.7)+p('M1-30H15L10-23L15-17H1Z',c),s);
  move('math.count-gaps-in-step-markers','连起点一起，走八步放几面旗？','第 0 步先放一面旗，每走 2 步再放一面。',2,0,8,1,n=>[
    tickLine(34,99,8,20)+r(5,j=>{const x=34+40*j;return (2*j<=n?flag(x,93,.85,j?teal:ochre):'')+txt(x,128,2*j+' 步',38,ink,12);})+
      sliderPoint([34+20*n,100],20),
    n+' 步','已过 '+Math.floor(n/2)+' 段','起点 1 面','共 '+(Math.floor(n/2)+1)+' 面',
    '走完 '+Math.floor(n/2)+' 个两步间隔，增加 '+Math.floor(n/2)+' 面旗，另加起点原有的一面。'
  ],'8÷2＝4 段。起点也放旗，共 4＋1＝5 面。','步','已走');
  move('math.glass-interval-fractions','杯中三条内线，为什么是四份？','上下拖动水面。杯底和杯口是两端，另外三条线等分杯内高度。',2,0,4,1,n=>[
    cup(118,127,88,100,n,4,{show:false,handleOn:true})+
      r(3,j=>l(74,102-j*25,162,102-j*25,ink,1.2,'4 3')+txt(184,106-25*j,j+1,22,ink,12)),
    '内部 3 条线','分成 4 份','水占 '+n+' 份',n+'/4 杯',
    '从杯底数，液面已跨过 '+n+' 个等份。标线条数比等份数少 1。'
  ],'3 条内部线分成 4 份，水占下面 2 份，即 2/4。','份','水量');
  move('math.sequence-gap-count-vs-mark-count-endpoints','两端都有旗，十六面旗隔几段？','第 1 面旗在起点，后面每多一面旗就多 5 米。',8,1,16,1,n=>[
    r(16,j=>{const x=27+12*j;return tap(0,j+1,(j<n?flag(x,83,.64,j===0?ochre:teal):mark([x,83],smoke))+
      (j<15?l(x,90,x+12,90,j<n-1?teal:smoke,3):''));})+
      txt(118,123,'一段 5 米',170),
    '第 '+n+' 面旗','已有 '+(n-1)+' 段','段长 5 米','长 '+(n-1)*5+' 米',
    '从第 1 面到第 '+n+' 面，中间只有 '+(n-1)+' 段，长度 '+(n-1)*5+' 米。'
  ],'16−1＝15 段，15×5＝75 米。','面','旗数');
  move('math.pep4a-equal-gaps','数轴上两个大数之间怎样等分？','起点 1990000，终点 1994000。拖动金点，从左到右跨过四个间隔。',1,0,4,1,n=>[
    tickLine(33,80,4,42)+l(33,80,33+42*n,80,teal,3)+
      txt(53,122,'1990000',71,ink,12)+txt(181,122,'1994000',71,ink,12)+
      txt(118,47,'当前 '+(1990000+1000*n),187)+sliderPoint([33+42*n,80],42),
    '总差 4000','已走 '+n+' 段','比左端多 '+n*1000,'每段 1000',
    '端点相差 4000，平均分成 4 段。每往右移动一段增加 1000，已到 '+(1990000+1000*n)+'。'
  ],'（1994000−1990000）÷4＝1000。','段','跨过');
  const treesOnRoad=(id,title,two,step,why)=>move(id,title,'总长 '+9*step+' 米，间隔 '+step+' 米。'+(two?'两侧都从第二个点开始，两个端点都空着。':'只排一侧。起点空着，终点保留。'),3,0,9,1,n=>{
    const count=Math.min(n,two?8:9);
    return [road(31,81,171)+r(10,j=>{
      const x=31+19*j,live=j>0&&j<=count;
      return tap(0,j,l(x,73,x,94,paper,1)+
        (live?tree(x,68,.57)+(two?tree(x,125,.57):''):mark([x,65],muted,2.5))+
        (!j||j===9&&two?crossing([x,65],4,red):''));
    })+txt(118,32,'已量 '+step*n+' 米',172),
      n+' 个间隔','一侧 '+count+' 个',two?'共两侧':'只算一侧','共 '+count*(two?2:1)+' 个',
      '只在走完一个间隔后的点考虑树位。'+(two?'起点和终点都不设，最后一个间隔的末端也要空出。':'不计起点，终点计入。')+'当前合计 '+count*(two?2:1)+' 个。'];
  },why,'段','走过');
  treesOnRoad('math.jj4a-pa-row-gap','起点不设，终点要设',false,7,'63÷7＝9 个间隔，每个间隔的末端各一个，共 9 个。');
  treesOnRoad('math.jj4a-pa-loop-gap','两侧都排，为什么要先减再乘？',true,8,'每侧 72÷8＝9 个间隔，内部 8 个树位。两侧共 16 个。');
  move('math.circular-gap-infill','圆周八盏灯，每段中间再补一盏','蓝色是原灯，金色是新增灯。从正上方起顺时针逐段补齐，包括最后回到起点的一段。',1,0,8,1,n=>[
    disk(50,centre,fog)+r(8,j=>{
      const a=j*45-90;
      return tap(0,j+1,(j<n?arc(a,a+45,ochre,50):'')+
        d(...orb(a,50),5,blue,paper,1.2)+d(...orb(a+22.5,50),j<n?5:3,j<n?gold:paper,j<n?ochre:smoke,1.1));
    })+txt(118,83,n+' 盏新灯',76,ink,13),
    '原有 8 盏','8 个间隔','已补 '+n+' 盏','共 '+(8+n)+' 盏',
    '完整一圈有 8 个间隔。已在 '+n+' 个间隔的中间补灯。题目问新增的盏数。'
  ],'最后一盏到第一盏也有一个间隔，每段补一盏，一共补 8 盏。','段','填好');
  move('math.divide-several-strips','每条纸带分五段，内部有几条线？','点亮两条纸带内部的分隔线。每画一条线，当前纸带就多一段。',3,0,8,1,n=>{
    const a=[Math.min(4,n),Math.max(n-4,0)];
    return [r(2,j=>{
      const y=37+53*j;
      return b(29,y,180,32,tints[j],1,shades[j],1.5)+r(4,i=>l(65+36*i,y,65+36*i,y+32,i<a[j]?ink:muted,i<a[j]?2.3:1,i<a[j]?'':'3 4'));
    }),'实线 '+n+' 条','甲 '+(1+a[0])+' 段','乙 '+(1+a[1])+' 段',n===8?'都分好':'虚线待画',
      '第一条纸带画了 '+a[0]+' 条，第二条画了 '+a[1]+' 条。两端的边不算内部分隔线。'];
  },'每条 5−1＝4 条内线，两条纸带共 8 条。','条','已画内部线');
  move('math.queue-rank-span','二十四人排成四行，中心线之间有多远？','每行 6 人，相邻中心线隔 2 米。沿队列由第 1 行移到第 4 行。',2,1,4,1,n=>[
    r(4,j=>tap(0,j+1,l(43,34+j*29,193,34+j*29,j<n?teal:smoke,1.4)+
      r(6,i=>d(54+25*i,34+29*j,8,j<n?sky:ice,blue,1))))+
      l(201,34,201,34+29*(n-1),ochre,2.3)+handle([201,34+29*(n-1)],29,0,true),
    '共 4 行','当前到第 '+n+' 行','跨过 '+(n-1)+' 段','相距 '+(n-1)*2+' 米',
    '24÷6＝4 行。第一行到第 '+n+' 行之间有 '+(n-1)+' 个间隔，相距 '+(n-1)*2+' 米。'
  ],'4 行中心线间有 3 段，3×2＝6 米。','行','到第');
  move('math.count-equal-gaps-on-a-closed-loop-without-repeating-the-start','绕池一周，最后还要立一块吗？','周长 84 米，每隔 7 米一块。起点已有一块。顺时针前进，检查末点是否重复。',1,0,12,1,n=>{
    const count=Math.min(n+1,12);
    return [disk(51,centre,ice)+r(12,j=>j<n?arc(-90+30*j,-60+30*j,teal,51):'')+
      r(12,j=>{const P=orb(-90+j*30,51);return sq(P[0]-5,P[1]-5,10,j<count?j?blue:gold:paper,ink,1);})+
      d(...orb(-90+n*30,51),8,'none',orange,2)+txt(118,83,n*7+' 米',72),
      n+' 个间隔',n===12?'回到起点':'含起点','已有 '+count+' 块','每隔 7 米',
      n===12?'末点与第一个位置相同，不能再立第 13 块。':'已走 '+n+' 段，从起点算共有 '+count+' 个不同标记。'];
  },'84÷7＝12 段，闭合一圈共用 12 块。','段','沿池边');
  inspect('math.chain-join-difference','两条链合起来，长度为什么会少？','每个环外长 10 厘米，接上后只增加 8 厘米。图中用不同颜色区分原有链段。',['分开','端点相接','扣掉重叠'],k=>{
    const s=2.9,x=25,z=x+(k===0?32:k===1?26:24)*s;
    const loops=(u,n,c)=>r(n,i=>ellipse(u+(8*i+5)*s,77,5*s,16,'none',c));
    return [loops(x,3,blue)+loops(z,4,jade)+(k===2?b(z,51,2*s,52,'#f4a5449a',1):'')+
      txt(62,39,'26 厘米',83,blue,13)+txt(171,39,'34 厘米',89,jade,13)+
      txt(118,126,k===2?'接好少 2 厘米':k?'两端相碰，未扣重合':'两段分开量',186,ink,13),
      '每环 10 厘米','接一环增 8','新增 1 处接合',k===2?'合计 58 厘米':'原和 60 厘米',
      ['两段原有接合已经计入各自长度。','直接相加 26＋34＝60，还没有扣掉新接合的 2 厘米。','只增加一处接合，扣 10−8＝2 厘米。'][k]];
  },'26＋34−2＝58 厘米。');
  return labs;
})();
