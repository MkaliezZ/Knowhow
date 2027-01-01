// One visual observation and the original matching exercise share the same board.
const dialogue900Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 dialogue900');
  const {prop,back,txt,caption,shape,draw,box,round,kid,clock}=readingArt886;
  const slate='#6d878f',fog='#d6e4e7',night='#223e55',sea='#7abed3',plum='#6b588f';
  const plain=s=>s.replaceAll('~',''),escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const title=(x,y,s,w,c=ink,size=14)=>txt(x,y,escape(s),w,c,size);
  const roundBox=(x,y,w,h,c=paper,stroke=fog,wid=1.4)=>b(x,y,w,h,c,8,stroke,wid);
  const arrow=(x,y,u,v,c=jade,w=2.5)=>l(x,y,u,v,c,w)+at(u,v,p('M0 0L-8 -5L-6 0L-8 5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const sizeOf=s=>Array.from(s).reduce((a,z)=>a+(/[MW@%]/.test(z)?.97:/[A-Z0-9]/.test(z)?.76:/[ ijtfl'.:!]/.test(z)?.4:/[^\x00-\x7f]/.test(z)?1.03:.64),0);
  const mark=(x,y,s,w,on=false,c=ink,size=15)=>{
    const h=Math.min(size,w/Math.max(1,sizeOf(plain(s))));
    const accent=c===ink?jade:gold;
    return caption(t(x,y,s.split('~').map((v,i)=>on&&i%2?
      '<tspan font-weight="800" text-decoration="underline" fill="'+accent+'">'+escape(v)+'</tspan>':escape(v)).join(''),c,h));
  };
  const split=(s,w)=>{
    if(sizeOf(plain(s))*14<=w)return [s];
    const q=s.split(' ');
    if(q.length<2){
      if(/^[\u4e00-\u9fff]+$/.test(s)&&s.length>6){const mid=Math.ceil(s.length/2);return [s.slice(0,mid),s.slice(mid)]}
      return [s];
    }
    const subsets=q.slice(1).map((_,i)=>[q.slice(0,i+1).join(' '),q.slice(i+1).join(' ')]);
    const cost=v=>Math.max(...v.map(x=>sizeOf(plain(x))));
    const [a,z]=subsets.sort((u,v)=>cost(u)-cost(v))[0];
    return a.split('~').length%2?[a,z]:[a+'~','~'+z];
  };
  const block=(x,y,s,w,on,c=ink,size=14.5)=>{
    const lines=split(s,w);
    return lines.map((line,i)=>mark(x,y+(i-(lines.length-1)*.5)*17+4.5,line,w,on,c,size)).join('');
  };
  const rail=(i,v,lo,hi,x,u,y=183)=>{
    const unit=(u-x)/(hi-lo),mid=x+(v-lo)*unit;
    return l(x,y,u,y,fog,6)+l(x,y,mid,y,teal,5)+grip(mid,y,i,unit);
  };
  const part=(role,svg)=>'<g data-part="'+role+'">'+svg+'</g>';
  const tag=(x,y,s,w,c=jade,n=13)=>b(x-w/2,y-10,w,20,c,5)+title(x,y+4.4,s,w-5,paper,n);
  const sig=(s,c=blue)=>tag(0,0,s,48,c,15);
  const tint=(show,ok)=>!show?sky:ok?mint:'#ffe3d7';
  const edge=(show,ok)=>!show?blue:ok?jade:coral;
  const row=(i,j,x,y,w,h,s,on,show=false,ok=false,point=false)=>
    tap(i,j,roundBox(x,y,w,h,on?tint(show,ok):paper,on?edge(show,ok):fog,on?1.8:1.15)+
      (on?b(x+1,y+h/2-7,3,14,edge(show,ok),1):'')+block(x+w/2,y+h/2,s,w-10,point,ink,13));
  const diagrams={};
  const insert=(key,name,control,paint)=>{
    if(diagrams[key])throw Error('Duplicate '+key);
    diagrams[key]={name,control,paint};
  };
  const plot=(key,name,labels,render,start=0)=>insert(key,name,C(name,labels,start),render);
  const cosmos=b(1,1,158,110,night,7)+
    [[12,14],[51,10],[126,13],[144,28],[18,82],[38,96],[110,93],[148,89]].map(([x,y])=>d(x,y,1.15,ivory)).join('');
  const stage=(scene='light')=>scene==='space'?cosmos:at(80,56,back[scene],scene==='park'?1.45:1.5);
  const ring=(x,y,r,c=ochre)=>d(x,y,r,'none',paper,5)+d(x,y,r,'none',c,2.6);
  const dash=(x,y,u,v,color=slate)=>l(x,y,u,v,color,1.75,'4 4');
  const trail=(x,y,u,v,q,c=blue)=>dash(x,y,u,v)+l(x,y,x+q*(u-x),y+q*(v-y),c,2.8);
  const glyph=(name,x,y,s=1,rot=0)=>at(x,y,symbol(name),name==='crowd'?s*.8:s,rot);
  const symbol=name=>{
    if(name.startsWith('@'))return sig(name.slice(1));
    const icon=icons[name]||prop[name];
    if(!icon)throw Error('Missing drawing '+name);
    return icon;
  };
  // The line reader uses the very same local voice, speed and stop state as
  // the other English controls. It never needs to move the student's answers.
  function prepareReplay(panel,lines){
    const bar=panel.querySelector('.k-actions'),buttons=[...bar.querySelectorAll('button')];
    const listen=buttons.at(-1),mask=buttons.find(b=>b.textContent==='遮住字幕');
    const transcript=panel.querySelector('.project-legends');
    const refreshMask=()=>{mask.textContent=panel.classList.contains('english880-quiet')?'显示原文':'遮住原文'};
    refreshMask();
    mask.addEventListener('click',refreshMask);
    const watch=new MutationObserver(refreshMask);
    watch.observe(panel,{attributes:true,attributeFilter:['class']});
    lines.forEach((s,j)=>{
      const button=document.createElement('button');
      button.type='button';button.textContent=j?'读第二句':'读第一句';
      button.addEventListener('click',()=>{
        if(listen.classList.contains('active'))listen.click();
        const saved=transcript.textContent;
        transcript.textContent=plain(s);
        try{listen.click()}finally{transcript.textContent=saved}
      });
      listen.before(button);
    });
  }
  const record=(x,y,w,h,line,marked,focus=false)=>roundBox(x,y,w,h,focus?ivory:paper,focus?ochre:fog)+
    '<g class="dictation-line">'+block(x+w/2,y+h/2,line,w-9,marked,ink,13)+'</g>'+
    '<g class="dictation-mask">'+r(15,i=>{const wave=3+6*Math.cos(i*2)**2;
      return l(x+w/2-49+i*7,y+h/2-wave,x+w/2-49+i*7,y+h/2+wave,jade,3)})+'</g>';
  const rightRail=(index,step,y,h,count=1)=>l(159,y,159,y+h*count,slate,3)+grip(159,y+h*step,index,h,true);
  const toggle=(i,v,label,y)=>part(i,tap(i,1-v,roundBox(4,y,172,31,v?mint:paper,v?jade:fog)+
    l(18,y+15,39,y+15,slate,9)+round(18+21*v,y+15,7,v?mint:paper)+title(109,y+20,label,118)));
  const twoChoices=(idx,j,y,opts,ok,show,h=40)=>part(idx,r(2,n=>row(idx,n,4, y+n*(h+2),172,h,opts[n],j===n,show,ok)));
  const cards=(idx,j,y,items,ok,show,step=88)=>r(2,n=>row(idx,n+1,4+n*step,y,step-3,39,items[n],n===j,show,ok));

  function evidence({k,type,tag:target,s1,s2,good,opts,order,why}){
    const required=Number(type),labels=['仅用甲','仅用乙','合用两份'],notes=[s1,s2];
    return {controls:[C('记录甲',['甲入选','甲移开'],k%2),C('记录乙',['乙入选','乙移开'],1-k%2),R('结论',1,2,1+Math.floor(k/2)%2,'条'),C('读法',['对照','圈出处'])],
      prompt:'查证「'+target+'」。点甲、乙移开或放回资料，拖动黄钮选结论。试试少一份记录，哪些事实仍有依据。',action:'查证据',
      render([a,bx,v,h],show){
        const hidden=[a,bx],pick=a?(bx?3:1):(bx?0:2),yes=pick===required,j=v-1,ok=j===order;
        const source=r(2,x=>{
          const y=3+47*x,open=!hidden[x],code='甲乙'[x];
          return part(x,tap(x,open?1:0,roundBox(4,y,172,45,open?paper:fog,open?edge(show,yes):slate)+
            tag(21,y+22,code,26,open?edge(show,yes):slate)+
            (open?block(105,y+22,notes[x],133,h||show,ink,13):title(106,y+28,'已移开 · 点此放回',125,slate,12.8))+
            (open?l(21,y+34,21,y+40,teal,2.6):'')));
        });
        const markSource=toggle(3,h,h?'已标出来源':'圈出来源',99);
        const choices=part(2,cards(2,j,158,opts,ok,show)+rail(2,v,1,2,46,134,144));
        const say=notes.filter((_,idx)=>!hidden[idx]).map(plain).join(' ')||'No source selected.';
        const summary=(labels[pick]||'未选材料')+' → '+opts[j];
        return [source+markSource+choices,say,summary,(yes?'证据范围合适。':'建议'+labels[required]+'。')+
          (ok?'结论相符。':'可以写 '+good+'。')+why,(h?'已标出来源。':'')+(pick===3?'当前未选择依据。':'图示供对照，结论只看所选记录。')];
      }};
  }
  function outline({k,tag:topic,s1,s2,good,miss,why}){
    const labels=topic.split('/'),parts=[s1,s2,good],names=['甲','乙','丙'];
    const order=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,1,0],[2,0,1]][(k+s2.length)%6];
    return {controls:[R('提纲列',1,3,1+k%3,'列'),C('接入材料',names,(k+1)%3),C('线索',['先判断','看词语'])],
      prompt:'按「'+miss+'」的提纲，点选一列，再把下方三条资料中的一条接到这列。换一列重新配对。',action:'检查这一栏',
      render([v,j,h],show){
        const i=v-1,ok=order[j]===i,col=edge(show,ok),x=32+i*58;
        const top=part(0,r(3,z=>row(0,z+1,4+58*z,3,55,36,labels[z],i===z))+l(x,39,x,50,col,2.5));
        const rows=part(1,p('M'+x+' 46H8V'+(77+j*49)+'H22','none',col,2.8)+
          r(3,n=>{const y=54+n*49,c=order[n];
            return tap(1,n,roundBox(16,y,160,45,n===j?tint(show,ok):paper,n===j?col:fog,n===j?2:1.1)+
              tag(32,y+22,names[n],25,n===j?col:slate)+block(111,y+22,parts[c],125,h||show,ink,13.1));
          }));
        const trace=part(2,h?r(3,n=>l(43,96+49*n,159,96+49*n,teal,1.8)):d(170,46,2.7,fog));
        return [top+rows+trace,plain(parts[order[j]]),labels[i]+' · '+names[j]+' · '+plain(parts[order[j]]),
          (ok?'对应正确。':'这里应接材料'+names[order.indexOf(i)]+'。')+why+' '+labels.map((v,n)=>v+' · '+names[order.indexOf(n)]).join(' / '),
          h?'已标出提示词。':''];
      }};
  }
  function spoken({g,k,tag:data,s1,s2,good,opts,order,why}){
    const [target,task]=data.split('/'),notes=[s1,s2],isCommand=g===63;
    const [voice,unit,note,clue,hints,action,start,again,fix]={
      52:['对话','句','记录','依据',['自己找','标出来'],'核对对话','听或读两人的对话，核对「'+target+'」的最后回复。','记录合适。','可改成 '],
      63:['回放','步','动作条','线索',['先执行','标出指令'],'检查口令','逐步了解「'+target+'」的动作，留意'+task+'。','动作和口令相配。','改成 '],
      67:['听到第','句','收据','证据',['自己听读','标关键词'],'检查收据','记录「'+target+'」的选择，按照「'+task+'」核对。','记录吻合。','改记 ']
    }[g];
    return {replay:notes,controls:[R(voice,1,2,1,unit),C(note,opts,k%2),C(clue,hints)],action,
      prompt:start+'拖动黄钮在两句之间切换，点下方选项留一条笔记。',render([v,j,h],show){
        const ok=j===order,n=v-1;
        const source=part(0,r(2,i=>tap(0,i+1,i===0||n||show||isCommand?
          record(4,3+i*48,135,46,notes[i],h||show,n===i):
          roundBox(4,51,135,46,sky,blue)+title(71,79,'点开第二句',117,blue,13)))+rightRail(0,n,26,48));
        const toggleUi=part(2,tap(2,1-h,roundBox(4,101,172,26,h?mint:paper,h?teal:fog)+
          l(18,114,40,114,slate,9)+round(18+22*h,114,7,h?mint:paper)+title(109,119,h?hints[1]:hints[0],119)));
        return [source+toggleUi+twoChoices(1,j,130,opts,ok,show,33),plain(notes[n]),target+' · '+opts[j],
          (ok?again:fix+good+'。')+why,'第 '+v+' '+unit+'。'+(h?'线索已标出。':'')];
      }};
  }
  function scope({k,tag:topic,s1,s2,good,miss,why}){
    const labels=topic.split('/'),notes=[s1,s2],meanings=[good,miss];
    return {controls:[C('焦点',labels,k%2),R('解读顺序',1,2,(k+1)%2+1,'组'),C('词语',['遮盖','显示'],1)],
      prompt:'比较两句话，点选原句，再试着交换两条解读。盖住提示词后，能否辨认各自的含义？',action:'对照原意',
      render([a,z,h],show){
        const swap=z-1,see=show||h;
        const cards=part(0,r(2,i=>{
          const y=3+i*78,read=see?notes[i]:notes[i].replace(/~[^~]+~/,' ____ ');
          return tap(0,i,roundBox(4,y,172,75,a===i?ivory:paper,a===i?blue:fog,a===i?2:1.1)+
            tag(35,y+15,labels[i],56,a===i?jade:slate,11.8)+block(117,y+16,meanings[i^swap],100,false,show?(swap?coral:jade):ink,12.8)+
            block(90,y+53,read,162,see,ink,13));
        }));
        const dial=part(1,rail(1,z,1,2,20,160,179));
        const cover=part(2,tap(2,1-h,tag(90,179,h?'盖住词语':'显示词语',92,h?jade:blue,12)+round(h?128:52,179,3,gold)));
        return [cards+dial+cover,plain(notes[a]),labels[a]+' · '+meanings[a^swap],
          (!swap?'两处都相符。':'上句用「'+good+'」，下句用「'+miss+'」。')+why,h?'提示词可见。':'可遮盖提示词再回忆。'];
      }};
  }
  function pivot({k,tag:kind,s1,s2,good,opts,order,why}){
    const [hinge,topic]=kind.split('/'),stages=['预读','看连接','核对结尾'];
    return {controls:[R('展开到',1,3,1,'步'),C('记录',opts,k%2),C('词句',['自己读','标出变化'])],
      prompt:'读「'+topic+'」。先按第一句预测，再拖动黄钮依次查看连接词和完整后文，选能概括变化的记录。',action:'检查转折',
      render([v,j,h],show){
        const ok=j===order,more=v===3||show,clue=v>=2||show;
        const first=part(2,tap(2,1-h,record(4,4,134,43,s1,show||h,h)+(h?l(16,46,122,46,teal,2):'')));
        const middle=part(0,tap(0,2,tag(70,63,clue?hinge:'…',97,clue?jade:slate))+
          tap(0,more?1:3,more?record(4,79,134,42,s2,show||h,true):roundBox(4,79,134,42,sky)+
            title(71,105,'点开后文',121,blue))+
          rightRail(0,v-1,25,37,2));
        const options=twoChoices(1,j,125,opts,ok,show,35);
        return [first+middle+options,plain(more?s1+' '+s2:clue?s1+' '+hinge:s1),stages[v-1]+' · '+opts[j],
          (ok?'抓住了变化。':'更合适的记录是 '+good+'。')+why,h?'标出变化词。':''];
      }};
  }
  function person({k,tag:kind,s1,s2,good,miss,why,opts}){
    const [topic,...targets]=kind.split('/'),notes=[s1,s2],choices=[good,miss];
    return {controls:[C('名签',targets,k%2),R('放入',1,2,1+Math.floor(k/2)%2,'号'),C('提示',['读全句','标出词卡'])],
      prompt:'「'+topic+'」有两种情境。点名签换一句，试着把两个词分别放回空格。',action:'对照两句',
      render([i,v,h],show){
        const val=opts[v-1],ok=val===choices[i],phrase=notes[i].replace('_','~'+val+'~');
        const names=part(0,r(2,j=>row(0,j,4+88*j,4,85,42,targets[j],i===j)));
        const line=part(2,tap(2,1-h,record(4,52,173,57,phrase,h||show,h)+
          (h?l(41,105,138,105,edge(show,ok),2.3):'')));
        const tokens=part(1,rail(1,v,1,2,46,134,132)+cards(1,v-1,156,opts,ok,show));
        return [names+line+tokens,plain(phrase),targets[i]+' · '+plain(phrase),(ok?'词卡合适。':'换成 '+choices[i]+'。')+why,
          h?'已标出代入的词。':''];
      }};
  }
  // Local scene components use the same 160 × 112 canvas at both zoom levels.
  const motion=(key,name,paint,hint,start=50)=>insert(key,name,R(name,0,100,start,'%',10),(n,s)=>{
    const q=n/100;
    return [paint(q,s),name+' · '+n+'%',typeof hint==='function'?hint(q,s):hint];
  });
  const step=(key,name,labels,paint,notes,start=0)=>plot(key,name,labels,(n,v)=>
    [paint(n,v),labels[n],typeof notes==='function'?notes(n,v):notes[n]],start);
  const band=(x,y,label,c=jade,w=72)=>tag(x,y,label,w,c,12.5);
  const bark='#945f43',rose='#d95a53',purple='#a389d4',leafy='#8fc269',sand='#edb783',light='#fbf2d6';
  const colorize=(s,c,old=blue)=>s.replaceAll(old,c);
  const child=(c,pose='')=>kid(c,pose);
  const together=(left,right,ratio=.58)=>at(-14,0,left,ratio)+at(14,0,right,ratio);
  const monitor=inside=>box(-23,-18,46,32,night,5)+box(-20,-15,40,26,mint,2)+
    at(0,-2,inside,.52)+l(0,14,0,20,ink,4)+l(-12,20,12,20,ink,3);
  const clockAt=(x,y,h,scale=1,m=0)=>at(x,y,clock(h,m),scale);
  const calendar=(x,y,name,c=teal)=>at(x,y,box(-31,-24,62,50,paper,6)+
    box(-31,-24,62,14,c,4)+r(2,j=>l(-18+36*j,-29,-18+36*j,-14,ink,3))+title(0,13,name,55,ink,15));
  const hat=c=>colorize(prop.cap,c);
  const bookOpen=(x,y,s=1)=>glyph('book',x,y,s);
  const keyhole=draw('M-10-6V-12Q0-29 10-12V-6',ink,4)+box(-14,-6,28,23,gold,5)+d(0,5,3,ink);
  const jeans=shape('M-16-19H16L19 20H5L0-3L-5 20H-19Z',blue)+l(-15,-12,15,-12,sky,2)+l(0,-19,0,-13,ivory,2);
  const bloom=shape('M0 17C-32-4-12-21 0-10C15-22 32-4 0 17',rose);
  const charge=(n=3)=>box(-21,-12,39,24,paper,4)+box(18,-6,5,12,ink,2)+r(n,i=>b(-17+11*i,-8,9,16,teal,1));
  const feather=shape('M-14 13Q-5-21 20-21Q18-8 4 3L12 1Q3 12-14 13Z',ivory)+l(-18,19,9,-10,ink,2);
  const speech=(x,y,name,c=blue,w=73)=>at(x,y,shape('M-5 8L1 17L6 8Z',c,'none')+band(0,0,name,c,w));
  const icons={
    guest:child(plum,'wave'),Jo:child(teal),Pat:child(coral,'wave'),Lee:child(blue),runner:child(orange,'run'),
    raincoat:colorize(prop.coat,gold,'#79bb65'),redHat:hat(coral),jeans,
    bank:prop.hall,nurse:prop.suit,doc:prop.note,
    lock:keyhole,exit:prop.open+arrow(-8,0,19,0,gold),gift:prop.wrapped,heart:bloom,quill:feather,
    calendar:box(-21,-21,42,42)+box(-21,-21,42,11,coral)+r(9,i=>b(-16+12*(i%3),-6+9*Math.floor(i/3),8,6,i===4?gold:teal,1)),
    badge:box(-22,-16,44,32)+at(-9,1,child(blue),.42)+r(3,j=>l(4,-6+j*6,15,-6+j*6,blue,1.7)),
    folder:box(-22,-14,44,34,gold,5)+box(-17,-19,34,29)+r(3,i=>l(-12,-12+i*6,12,-12+i*6,slate,2))+box(-22,0,44,19,orange),
    fountain:at(0,0,box(-5,-16,10,26,blue,2)+box(-6,-20,12,11,blue,3)+shape('M-4 10H4L6 14L0 22L-6 14Z',gold)+l(0,15,0,21,ink,1.5)+l(8,-16,8,-6,ink,2),1,30),
    list:box(-17,-19,35,40,ivory)+box(-7,-22,14,6,slate)+r(3,j=>l(-3,-8+j*10,12,-8+j*10,slate,2)+at(-10,-8+j*10,prop.ok,.18)),
    alert:shape('M0-22L24 19H-24Z',gold)+l(0,-7,0,5,ink,4)+d(0,12,2.5,ink),
    guess:round(0,0,19)+title(0,7,'?',26,ochre,21),
    cold:round(0,13,8,blue)+box(-4,-22,8,33,sky,3)+l(0,14,0,-3,blue,4)+r(3,i=>l(6,-15+i*8,12,-15+i*8,ink,2)),
    panel:box(-22,-17,44,30,blue)+r(3,i=>l(-11+11*i,-17,-11+11*i,13,sky,1))+l(-22,-2,22,-2,sky,1)+l(0,13,0,21,ink,4),
    stored:charge(),light:prop.deskLamp,
    skyBird:shape('M-22-12Q-12-14 0-2Q11-15 22-12Q10-6 0 13Q-11-7-22-12Z',bark),
    penguin:round(0,4,17,night)+round(0,-10,11,night)+round(0,7,11,paper)+d(-4,-11,1.6,paper)+d(4,-11,1.6,paper)+shape('M-4-6H4L0-2Z',orange),
    ready:monitor(prop.ok),
    choir:together(child(teal),prop.mic,.67),
    dancer:at(0,1,child(plum,'wave'),.95,22),clapping:child(blue)+at(-1,6,prop.clap,.55),
    wetPaper:together(prop.paper,prop.water),
    drawn:monitor(prop.art)
  };
  const focus=(key,name,scene,items,labels,details)=>step(key,name,labels,n=>
    stage(scene)+r(2,j=>{
      const x=41+78*j;
      return (n===j?d(x,55,32,'#ffebad'):'')+glyph(items[j],x,55,n===j?1.12:.79)+(n===j?l(x-19,95,x+19,95,jade,4):'');
    }),details);
  const lineTags=(left,right,n)=>r(2,j=>band(42+j*76,94,j?right:left,n===j?jade:slate,70));
  const observe=(key,name,scene,things,titles,info,kind=['原先','后来'])=>step(key,name,kind,n=>
    stage(scene)+glyph(things[n],80,47,1.27)+band(80,95,titles[n],n?jade:blue,121),info);
  const pointer=(x,y,c=ochre)=>arrow(x,y-18,x,y,c,3);
  const grid=(count,cols,x,y,w,h,draw)=>r(count,i=>draw(x+w*(i%cols),y+h*Math.floor(i/cols),i));
  const rowOf=(items,y,s=.8)=>items.map((k,i)=>glyph(k,80+(i-(items.length-1)/2)*49,y,s)).join('');
  const three=(key,name,scene,things,titles,detail)=>step(key,name,titles,n=>stage(scene)+r(3,i=>
    (n===i?d(26+i*54,51,24,'#ffedbd'):'')+glyph(things[i],26+i*54,51,i===n?.89:.61))+
    l(26,92,134,92,slate,2.5)+round(26+54*n,92,6,gold),detail);
  const timePair=(key,name,labels,times,notes)=>step(key,name,labels,n=>
    stage('cool')+r(2,i=>clockAt(41+78*i,47,times[i],i===n?1.43:1.01))+
    lineTags(times[0]+':00',times[1]+':00',n),notes);
  const gauge=(x,y,q)=>box(x-16,y-25,32,52,paper,4)+b(x-13,y+24-46*q,26,q*46,sea,1)+r(4,i=>l(x-14,y+19-i*12,x-7,y+19-i*12,slate,1.4));
  const chain=(key,name,scene,actor,thing,dest,notes)=>motion(key,name,q=>stage(scene)+
    glyph(actor,28,53,.9)+glyph(dest,128,52,.93)+glyph(thing,48+60*q,74-25*Math.sin(Math.PI*q),.72)+
    trail(42,95,117,95,q),notes);
  const pair=(key,name,setting,actors,details,labels,notes)=>step(key,name,labels,n=>stage(setting)+
    glyph(actors[n],39,53,1.08)+glyph(details[n],117,53,.99)+arrow(68,53,88,53)+band(80,94,labels[n],n?jade:blue,99),notes);
  const labelScale=(n,max,y=95)=>l(15,y,145,y,slate,3)+round(15+130*n/max,y,5.3,gold);
  const photo=scene=>box(-23,-21,46,42,paper)+at(0,-1,scene,.68);
  const wallClock=(x,y,h)=>clockAt(x,y,h,1.28);
  icons.wrote=together(prop.book,prop.pen);
  icons.goalPost=box(-22,-17,44,35,sky)+r(4,j=>l(-16+j*10,-17,-16+j*10,18,slate,1.5))+l(-22,0,22,0,slate,1.5);
  icons.townView=photo(prop.home);
  icons.writer=child(blue)+at(10,9,prop.pen,.49);
  icons.moneyBook=together(prop.money,prop.book);
  icons.blank=box(-20,-17,40,34,paper,5,slate)+dash(-11,6,11,6);
  icons.treeHome=together(prop.tree,prop.nest);
  icons.nuts=r(3,i=>round(-14+14*i,6-11*(i%2),7,bark));
  icons.price=shape('M-23 0L-9-12H22V12H-9Z',gold)+d(-10,0,2,ink)+title(4,5,'¥',22,ink,17);
  icons.cupPlate=round(0,0,20,paper)+d(0,0,15,ivory,slate,1);
  icons.popular=together(prop.heart,prop.note);
  icons.notice=monitor(prop.note);
  icons.planeMap=together(prop.plane,prop.map);
  icons.Owl=prop.owl;
  // Two independent records. The demonstration can be run with either
  // record set aside so learners can test what each one actually says.
  step('a0','拼成作者卡',['身份','获奖年份'],n=>stage('desk')+glyph('writer',37,56,1.16)+
    (n?glyph('medal',85,57,.7)+tag(122,47,'2021',54):bookOpen(109,57,1.24)),
    ['甲确认 Jo Lee 是作家。','乙记录获奖年份。合用才有身份和年份。']);
  step('a1','年份和钟点',['建成时间','周日开门'],n=>stage('park')+glyph('gate',40,60,.92)+
    (n?wallClock(113,49,9)+band(113,91,'Sun',jade,62):calendar(111,54,'1980')),
    ['1980 是建成年份，不能填到开放时刻。','乙单独给出 Sun 9 am。']);
  pair('a2','两家的午餐','desk',['guest','Jo'],['rice','noodles'],['Wu 家','Li 家'],
    ['Wu 家吃米饭。','Li 家吃面条。两份记录描述的都是具体家庭。']);
  step('a3','一座配一座',['分别清点','配对比较'],n=>stage('light')+
    grid(2,2,n?22:63,31,29,0,(x,y)=>glyph('bridge',x,y,.5))+
    grid(5,5,22,80,29,0,(x,y,i)=>glyph('bridge',x,y,.5)+(n&&i>1?ring(x,y,13):''))+
    (n?r(2,i=>dash(22+29*i,45,22+29*i,66)):''),['A 两座，B 五座。','配去同样两座，B 还多出三座。']);
  motion('a4','传球和目标',q=>stage('day')+glyph('Lee',26,56,.81)+glyph('Pat',100,56,.82)+
    glyph('goalPost',139,49,.67)+glyph('ball',42+45*q,84-23*Math.sin(q*Math.PI),.52)+
    band(29,19,'Kim',blue,43)+band(98,19,'Pat',jade,43),
    '传给 Pat 与帮助 Pat 得分的意图相符。球停在 Pat 旁边，记录没有说明一定得分。');
  step('a5','同步两份日程',['七点','八点'],n=>stage('room')+wallClock(80,39,7+n)+
    glyph(n?'runner':'rice',36,74,.94)+glyph(n?'book':'rice',124,74,.94),
    ['两人都在七点吃早餐。','八点时一个跑步，一个阅读，安排不同。']);
  step('a6','共有的困难',['猫头鹰','蝙蝠','两者都有'],n=>stage('light')+
    (n===2?glyph('owl',29,45,.84)+glyph('tree',79,60,1.12)+glyph('bat',129,45,.84):
    glyph(n?'bat':'owl',81,29,.88)+glyph('tree',46,75,.94)+glyph(n?'hole':'nest',116,77,.83)),
    ['甲提到树木和巢洞减少。','乙提到树木和洞穴减少。','共同的信息是树木减少。']);
  step('a7','拼合约定',['时间','地点','放在一起'],n=>stage('day')+
    (n===1?'':wallClock(n?43:80,54,12))+(n===0?'':glyph('gate',n===1?80:119,54,1.13)),
    ['Noon 是中午十二点。','Gate 给出集合地点。','Noon at the gate 同时保留时刻和地点。']);
  step('a8','对照杯子数量',['订单','收据'],n=>stage('light')+
    r(2+n,i=>glyph('cup',36+i*43,35,.75))+glyph('cupPlate',79,81,.86)+
    (n?ring(122,35,20):''),['订单是两杯一盘。','收据多了一只杯子，盘子数量没变。']);
  timePair('a9','资料的新旧',['去年传单','今年时刻表'],[10,9],['左钟十点是旧记录。','今年更新为上午九点。']);
  motion('a10','定格冲线照',q=>stage('road')+l(121,9,121,98,paper,4)+
    glyph('runner',49+77*q,33,.83)+glyph('runner',27+55*q,81,.8)+
    tag(48+76*q,53,'Ray',37,blue,11),
    q=>q===1?'冲线照片中 Ray 在前，判断名次不需要鞋子颜色。':'这里只演示怎样读冲线照片，途中位置和用时未记录。');
  step('a11','同样的十二个',['六加六','三组四个'],n=>stage('light')+
    grid(12,n?4:6,n?35:23,n?20:30,n?30:23,n?28:35,(x,y,i)=>round(x,y,8,[teal,orange,blue][Math.floor(i/(n?4:6))]))+
    tag(80,98,n?'3 × 4 = 12':'6 + 6 = 12',115),['横排两组六个。','换成三组，每组四个，总数不变。']);
  pair('a12','哪封信谈家务','desk',['guest','Lee'],['bowl','book'],['Amy 的信','Lee 的信'],
    ['Amy 洗碗，与家务相关。','Lee 说阅读。只需保留 Amy 的信。']);
  step('a13','同一天的记录',['活动卡','班级日历'],n=>stage('light')+calendar(44,57,'12 May')+
    glyph(n?'calendar':'science',116,47,.88)+(n?band(116,89,'Fri',jade,62):''),
    ['活动卡给出科学展在五月十二日。','按给定班历，这一天对应星期五。题目没有给年份。']);
  step('a14','按日期找证据',['5 日开放','6 日观察'],n=>stage('lake')+calendar(44,50,n?'6 May':'5 May')+
    glyph(n?'duck':'open',119,60,.95),['南边的小路在 5 日开放。','观察发生在 6 日，不能把开放日当观察日。']);
  step('a15','评论还是配方',['个人感受','材料与做法'],n=>stage('desk')+glyph('salad',81,72,1.04)+
    (n?glyph('pear',35,31,.78)+glyph('nuts',118,30,.72):glyph('heart',84,27,.85)),
    ['Loved 是个人评价。','乙的梨和坚果对应原料，mix 是做法。']);
  insert('a16','占比与实际金额',R('试改 B 的总额',60,160,120,'元',10),n=>{
    const cost=n*.2;
    return [stage('light')+r(2,j=>{
      const y=17+j*45,sum=j?n:80,v=j?cost:20;
      return title(14,y+15,j?'B':'A',17)+b(26,y,sum*.76,19,fog,3)+b(26,y,v*.76,19,j?teal:blue,3)+
        title(91,y+36,sum+' × '+(j?20:25)+'% = '+v,121,ink,12);
    }),'A 20 · B '+cost+' 元',(n===120?'原记录。':'只试改 B。')+'浅条为总额，深色段是书费。'+(cost===20?'两组相等。':cost>20?'B 花得更多。':'A 花得更多。')];
  });
  timePair('a17','两张时间表',['节目单','海报'],[2,3],['节目单是两点。','海报写三点，不能直接说两张一致。']);
  observe('a18','能确认谁参赛','day',['flag','medal'],['plan','5th'],['Pat 的计划不等于已参加。','Jo 有第五名成绩，足以说明参赛。'],['计划','成绩']);
  insert('a19','比较剩余金额',R('试改 B 支出',0,20,12,'元'),n=>[
    stage('light')+r(2,j=>{
      const spent=j?n:17,y=13+j*47;
      return r(20,i=>b(10+7*i,y,i>=spent?6:5,i>=spent?24:16,i>=spent?teal:fog,1))+
        title(80,y+40,(j?'B':'A')+' · 20 − '+spent+' = '+(20-spent),131);
    }),'A 3 · B '+(20-n)+' 元',(n===12?'原记录。':'假设 B 的支出改变。')+'深色格为余额。'+(n<17?'B 留下更多。':n===17?'余额相等。':'A 留下更多。')]);
  step('a20','两种材料',['人物原话','赛程记录'],n=>stage('day')+(n?calendar(111,53,'9 May')+glyph('flag',39,57,.94):
    glyph('Lee',82,67,1.08)+speech(81,21,'hard',blue,67)),
    ['Lee 的 hard 是感受。','9 May 给出完赛日期。']);
  pair('a21','两则图书消息','room',['townView','school'],['book','bus'],['六月','五月'],
    ['六月的消息是免费图书。','五月的消息是图书车。都与图书服务有关。']);
  insert('a22','降雨与收集量',R('假设降雨',0,8,2,'格'),n=>[
    stage('sky')+glyph('cloud',44,28,1.19)+r(n,i=>l(18+9*(i%6),54+20*Math.floor(i/6),15+9*(i%6),65+20*Math.floor(i/6),blue,2.7))+
    gauge(123,68,n/8)+arrow(73,62,94,62),n+' / 8 格',
    '假设同一装置、等比例收集。资料只说当地雨少，格数为试验值，不能照搬方案。']);
  step('a23','追溯消息源',['读 A','读 B','追到源头'],n=>stage('cool')+glyph('school',27,58,.78)+
    tag(85,58,'A',33,blue)+tag(136,58,'B',33,blue)+
    (n!==1?arrow(68,58,50,58):'')+(n?arrow(118,58,104,58):'')+
    (n===2?ring(27,58,24):''),['A 引述学校。','B 引述 A。','逆向追到同一链条，报道有两则，来源并不独立。']);
  insert('a24','试改场地宽度',R('场地宽',4,10,6,'米'),n=>{
    const art=stage('light')+b(15,14,13*n,83,mint,2)+l(15+13*n,8,15+13*n,103,ochre,2.7)+
      r(2,i=>{const w=i?8:5;return b(15,23+i*35,13*w,24,w<=n?jade:coral,3)+title(15+6.5*w,40+i*35,i?'B  8 m':'A  5 m',60,paper,13)});
    return [art,n+' m · '+(n>=8?'A 或 B':n>=5?'A':'—'),(n===6?'题中为 6 米。':'这是试改。')+
      '只比较宽度。'+(n>=8?'两种方案均可单独放下。':n>=5?'只有 A 不超过场地宽度。':'两种都超出。')];
  });
  step('a25','共同看到什么',['第一份回忆','第二份回忆'],n=>stage('sea')+calendar(42,40,n?'Tue':'Mon')+glyph('boat',108,76,n?.96:1.17),
    ['第一人说周一看到船。','另一人说周二看到船。共同的是船，日期不一致。']);
  motion('a26','照片到模型',q=>stage('desk')+glyph('townView',43,53,1.19)+
    at(113,64,prop.home,.49+q*.58,25*(1-q))+labelScale(q,1,99),
    '示意从照片复原纸模型。房屋仅作例子，带日期的照片是依据，模型是再现手段。');
  step('a27','回查器物出处',['展签','口述'],n=>stage('desk')+glyph('bowl',55,55,1.15)+
    (n?glyph('talk',116,45,.93):box(87,29,60,54)+title(117,62,'23',40,ink,18)),
    ['甲有博物馆卡片编号 23，可回查。','有人提过同类物件，但没有给出可追查的编号。']);
  pair('a28','名录与投票','room',['hall','friends'],['list','popular'],['名录 A','投票 B'],
    ['A 出现在正式名录。','B 得到游客欢迎，投票不是登记凭据。']);
  // Three observations linked back to the sequence of the speech.
  icons.slope=shape('M-24 19L-3-21L24 19Z',bark)+draw('M-18 8L-3-21L18 10',leafy,4);
  icons.can=box(-12,-19,24,38,sea,4)+box(-12,-20,24,6,slate)+l(-11,11,10,11,ivory,4);
  icons.chairPair=together(prop.chair,prop.chair);
  icons.workTeam=together(prop.friends,prop.talk);
  icons.planes=photo(prop.map);
  icons.payment=box(-23,-14,46,30,blue,4)+box(-17,-2,10,6,gold,1)+l(-16,10,13,10,paper,1.6);
  icons.terminal=monitor(prop.payment||prop.money);
  icons.silent=monitor(prop.cross);
  icons.questionSign=at(0,0,prop.sign)+at(0,-2,prop.question,.47);
  step('b0','假想的边界',['无雨情境','如何分水','是不是预报'],n=>stage('light')+
    (n===0?glyph('cloud',81,56,1.32)+glyph('cross',80,56,.86):n===1?
    gauge(38,64,.47)+gauge(122,64,.47)+glyph('guess',80,40,.84):glyph('book',80,55,1.6)),
    ['开头用 Imagine 让人设想一年无雨。','故事提出分水问题，两杯水只作示意。','这是故事，没有预报实际天气。']);
  motion('b1','纸船试验',q=>stage('lake')+glyph('boat',35+86*q,76,.95)+
    labelScale(q,1,23),'用纸船试验是喜欢科学的例子。原文没有报告试验数据。');
  step('b2','换框架前后',['问题','纸框试验','结果'],n=>stage('light')+
    b(39,24,82,55,'none',4,n?bark:slate,n?4:12)+glyph(['guess','paper','down'][n],80,54,.72)+
    (n===2?tag(80,94,'lighter',88):''),['问题是能否更轻。','纸框是尝试的方案。','结果确实较轻，没有给出减重数值。']);
  step('b3','同一节课',['时刻','评价教师','课堂感受'],n=>stage('room')+
    (n===0?wallClock(80,55,8):n===1?glyph('teacher',80,57,1.23):rowOf(['happy','friends'],56,1)),
    ['八点开始是时间。','Patient 指老师耐心。','喜欢游戏是说话人自己的感受。']);
  insert('b4','数空座位',R('圈出座位',1,10,5,'个'),n=>[
    stage('room')+grid(10,5,22,34,29,42,(x,y,i)=>glyph('chair',x,y,.49)+(i<n?ring(x,y,14):'')),
    n+' / 10',n===10?'大厅确有十个空位。Could use 是建议。':'继续数座位，原文没有说已在那里阅读。']);
  three('b5','号召的顺序','day',['guess','bag','friends'],['提问','举例','邀请'],
    ['先问扔掉多少。','Reuse bags 是一个例子。','Join us 邀请听众参加。']);
  step('b6','同一座老房子',['共同所见','Jo 喜欢','Bo 不喜欢'],n=>stage('room')+
    (n===0?glyph('home',80,54,1.45):n===1?box(15,23,130,71,mint)+glyph('heart',80,55,.93):
    box(21,13,120,88,night)+glyph('stairs',81,55,1.18)),
    ['两人都看到房屋。','Jo 喜欢宽敞的房间。','Bo 不喜欢昏暗的楼梯。']);
  step('b7','赛程长短',['短赛程','长赛程'],n=>stage('day')+l(19,86,142,86,slate,5)+
    glyph('runner',30,58,.86)+glyph('flag',n?131:79,56,.96),
    ['Short 对应较近的终点。','Long 对应较远的终点。两条赛程不代表指定距离。']);
  insert('b8','尝试了几次',R('查看第几次',1,4,1,'次'),n=>[
    stage('day')+r(4,i=>round(23+i*38,87,i<n?8:5,i<n?teal:paper))+
    glyph('runner',23+38*(n-1),45,.85),n+' / 4','记录说明遇到失败仍然坚持，并没有逐次列出成败。']);
  insert('b9','取证数罐子',R('标记数量',0,6,3,'只'),n=>[
    stage('park')+grid(6,3,36,34,43,45,(x,y,i)=>glyph('can',x,y,.74)+(i<n?ring(x,y,18):'')),
    n+' cans',n===6?'六只罐子是原调查的具体证据。':'标出已经清点的罐子，区分问题和计数。']);
  chain('b10','带新生找书','books','guest','book','child',
    '带 Jo 参观图书馆是帮助新生的实例。图书只代表图书馆的主题，不是赠书记录。');
  insert('b11','兼顾两种需要',R('假设留到以后',0,10,4,'格'),n=>[
    stage('desk')+r(10,i=>glyph('coin',17+14*i,i>=n?76:33,.32))+band(80,13,'later '+n,blue)+band(80,99,'today '+(10-n),jade),
    'later '+n+' · now '+(10-n),'假设共有十格，逐一在两项间划分。原文只建议兼顾两项，没有给出比例。']);
  motion('b12','一起画地图',q=>stage('light')+glyph('school',33,37,.94)+glyph('book',123,76,.94)+
    trail(40,66,92,66,Math.min(1,q*2))+trail(92,66,92,33,Math.max(0,2*q-1))+
    glyph('pencil',40+52*Math.min(1,q*2),68-33*Math.max(0,2*q-1),.82),
    '提问唤起迷路经历，说明地图能帮忙，最后发出一起画地图的邀请。');
  motion('b13','观察根的位置',q=>stage('day')+b(5,59,150,49,bark)+glyph('plant',81,39,.94)+
    r(5,j=>l(80,58,80+(j-2)*17*q,58+(22+13*(j%2))*q,light,3.7)),
    '土壤流失是问题。根在土中伸展有助固土，更多绿色仍是希望。');
  insert('b14','核查价格',R('试改第二张票',2,8,5,'元'),n=>[
    stage('light')+r(2,i=>{const x=i?118:42,v=i?n:5;
      return glyph('ticket',x,18,.62)+b(x-14,97-v*6.5,28,v*6.5,i?jade:blue,3)+title(x,96-v*6.5-3,'¥'+v,44)})
    ,'5 / '+n+' 元',n===5?'今天两票同价，不能说一张便宜。':'试改价格，当前第二张较'+(n>5?'贵。':'便宜。')]);
  step('b15','复述的方向',['Ben 发言','Jo 复述'],n=>stage('room')+
    glyph('Lee',38,69,n?.85:1.08)+glyph('Jo',121,69,n?1.08:.85)+speech(43+73*n,19,'reason',n?jade:blue)+
    arrow(n?96:63,73,n?63:96,73),['先有 Ben 的理由。','复述同一理由是可观察的动作，不能由此断言 Jo 同意。']);
  motion('b16','折起示意图',q=>stage('desk')+at(79,54,
    r(3,j=>b((j-1.5)*(37-20*q),-32,37-20*q,65,j===1?mint:paper,1,blue,1.7)+
    l((j-1.5)*(37-20*q),j%2?13:-10,(j-.5)*(37-20*q),j%2?-10:13,sea,3))),
    '折叠地图是讲解的比方。演示地图形态不等于实际测试了机器。');
  step('b17','两种减废行动',['省纸','再用纸箱'],n=>stage('light')+
    (n?rowOf(['box','box','box'],38,.81)+rowOf(['box','box'],84,.78):
      grid(10,5,23,34,28,45,(x,y)=>glyph('paper',x,y,.54))),
    ['先节省十张纸。','又利用五只纸箱。两种单位应分开记录。']);
  pair('b18','两组留言','room',['child','guest'],['sign','note'],['7 至 9 岁','青少年'],
    ['较小的一组画标志。','青少年写便条。共同点是都做了留言。']);
  motion('b19','未来住宅设想',q=>stage('sky')+box(31,50,99,51,light)+
    shape('M27 49L78 26V49Z',coral)+at(132,49,shape('M-51 0V-23L3 0Z',coral),1,19*q)+
    (q?shape('M83 48L'+(84+22*q)+' 48L125 99H70Z','#ffd54f94','none'):''),
    '屋顶开合示意自然光进入的设想。May 和 could 说明仍是假想。');
  step('b20','模型前后',['看正面','绕到背面'],n=>stage('light')+box(44,31,72,62,light)+
    shape('M35 31L80 5L125 31Z',coral)+(n?r(2,j=>box(56+j*30,52,18,23,sky)):glyph('door',80,70,.82)),
    ['房子只是说明观察方法的示例。','切换视角看到背面，呼应转动模型的收获。']);
  focus('b21','比较两方面','road',['speed','money'],['看速度','看费用'],
    ['有人喜欢速度。','也有人担心费用，不能只看一面。']);
  focus('b22','小组合作','room',['workTeam','watch'],['好处','可能代价'],
    ['小组能交流想法。','May lose time 是可能的代价，并非已经浪费时间。']);
  motion('b23','一起行进',q=>stage('road')+glyph('friends',32+92*q,57,.97)+
    labelScale(q,1,95),'共同步行举例说明全班参加。图标只代表同伴，不表示班级人数。');
  step('b24','刷卡的限制',['接受刷卡','不接受'],n=>stage('desk')+glyph('terminal',115,58,1.13)+
    glyph('payment',n?34:77,55,.95)+(n?glyph('cross',82,45,.83):''),
    ['刷卡可以节省时间。','有些店不收卡，便利并不适用于所有场合。']);
  motion('b25','移动相机',q=>stage('day')+glyph('tree',122,65,1.15)+glyph('camera',26+52*q,66,.91)+
    dash(46+52*q,67,107,67)+glyph('sun',71,21,.69),'远近改变会影响拍摄画面，光线也是要检查的一项。');
  insert('b26','等了多久',R('查看时长',0,10,5,'分'),n=>[
    stage('day')+r(6,i=>glyph('child',18+25*i,54,.52))+labelScale(n,10,93),
    '6 people · '+n+' min',n===10?'六名学生站了十分钟，为加长椅的建议提供依据。':'观察时间还未到记录中的十分钟。']);
  step('b27','画面与感受',['颜色','线条','个人感受'],n=>stage('light')+
    box(24,10,112,87,night)+(n?draw('M26 80Q81-17 134 68M26 35Q85 113 134 26',sky,3):'')+
    (n===2?glyph('calm',81,58,.86):''),['深蓝是可见的颜色。','交叉的曲线是可见的形状。','Calm 是观者感受，不是必须人人同意的事实。']);
  three('b28','从愿望到登台','stage',['heart','calendar','mic'],['愿望','练习','结果'],
    ['Ana 想要表演。','Daily 说明每天练习。','最后登台演唱。']);
  icons.down=arrow(0,-17,0,18,teal,4);
  icons.teamTalk=monitor(prop.friends);
  icons.stadium=box(-23,-16,46,33,teal)+box(-20,-13,40,26,mint)+
    l(0,-12,0,13,teal,1.7)+d(0,0,7,'none',teal,1.6);
  icons.cakeSlice=prop.cake;
  icons.pairPencils=together(prop.pencil,prop.pen);
  const places=(key,name,first,second,labels,detail)=>step(key,name,labels,n=>
    stage(n?second[0]:first[0])+glyph(n?second[1]:first[1],80,58,1.29),detail);
  const dated=(key,name,labels,events,items,notes)=>step(key,name,labels,n=>stage('light')+
    calendar(43,48,events[n],n?jade:blue)+glyph(items[n],115,51,1.02)+l(16+n*71,92,68+n*71,92,teal,4),notes);
  const option=(key,name,things,titles,answer,why)=>step(key,name,titles,n=>stage('desk')+
    r(2,j=>glyph(things[j],39+82*j,42,n===j?1.13:.78)+
      (n===j?glyph(j===answer?'ok':'cross',39+82*j,88,.69):'')),why);
  step('c0','四点有空吗',['邀请','当时的安排'],n=>stage('room')+wallClock(42,54,4)+
    glyph(n?'book':'ball',114,55,1.05)+(n?glyph('cross',119,24,.74):''),
    ['邀请的时间是四点。','同一时段有课，无法赴约。']);
  step('c1','想一起参观',['原计划','提出同行'],n=>stage('day')+glyph('museum',111,50,1.17)+
    glyph(n?'friends':'Jo',40,62,.99),['先有参观博物馆的计划。','Too 表达想一起去，应回应邀请话题。']);
  step('c2','先查日期',['演出','核对日程'],n=>n?stage('desk')+calendar(74,54,'?')+glyph('glass',119,70,.76):
    stage('stage')+glyph('guest',79,61,1.25),['邀请参加下周的演出。','需要查日程，适合留出答复时间，不能视为当场确认。']);
  step('c5','留出选择',['心情','可以自主选择'],n=>stage('park')+glyph('sad',39,56,.89)+
    (n?glyph('friends',122,57,.92)+dash(62,58,96,58)+glyph('guess',80,27,.61):''),
    ['说话人今天难过。','If you like 留出选择权，没有强迫加入。']);
  motion('c6','从准备到目的地',q=>stage('park')+glyph('bag',29,70,.89)+
    glyph('friends',64+55*q,65,.96)+labelScale(q,1,97),
    'Packing 是出发前的准备。Yes, please 接受一起去公园的邀请。');
  option('c7','最后选择',['pear','bread'],['水果','面包'],1,['问题提供水果这个选项。','Bread, please 选中了面包。']);
  chain('c8','物品递给谁','desk','Lee','cookie','guest','Here you are 把饼干递给请求者，接下来应表示感谢。');
  step('c9','准备开始',['提议','准备好'],n=>stage('desk')+glyph('friends',77,42,1.01)+
    glyph(n?'pairPencils':'art',80,82,.78),['提出一起画画。','铅笔已备好，说明准备一起开始。']);
  option('c10','逐项回答',['cakeSlice','milk'],['蛋糕','牛奶'],1,['No, thanks 回绝的是蛋糕。','Yes, please 接受的是牛奶。']);
  step('c11','愿意和能独行',['愿意来','需要帮助'],n=>stage('road')+
    glyph(n?'friends':'Jo',41,62,1.06)+glyph('gate',118,61,.98)+
    (n?dash(65,65,97,65):glyph('ok',79,24,.82)),
    ['Yes 回答愿意来。','But 后说明需要帮助，还不能独自前往。']);
  step('c12','谁提出请求',['先问','再请求'],n=>stage('desk')+glyph('Lee',32,62,.96)+glyph('guest',128,62,.96)+
    glyph(n?'rice':'guess',78,70,.77)+speech(n?110:50,19,n?'Could I…?':'What…?',blue,85),
    ['先问对方需要什么。','Could I have… 是自己请求米饭，并非给别人送饭。']);
  option('c13','还有什么选择',['ball','chess'],['足球','棋类'],1,
    ['足球这次不能选。','Get the board 说明棋类提议已被接受。']);
  insert('c14','同一周内的顺序',R('试选星期',1,5,2,''),n=>{
    const names=['Mon','Tue','Wed','Thu','Fri'],art=stage('light')+
      r(5,i=>band(19+i*30,72,names[i],i===1?jade:i===4?blue:slate,29))+
      glyph('letter',49,29,.81)+glyph('balloons',139,28,.73)+arrow(19+30*(n-1),104,19+30*(n-1),87,ochre);
    return [art,names[n-1],n<=2?'By Tuesday 包括周二当天。':'周五才是聚会。若拖到周二之后，已经超过回复期限。'];
  });
  dated('c15','哪天有空',['今天','明天'],['today','next'],['clock','ok'],['今天要练习。','Tomorrow is OK 说明明天可以。']);
  step('c16','把月份放对',['听日期','加入活动'],n=>stage('desk')+calendar(n?41:79,51,'May 3')+
    (n?glyph('art',115,54,1.03):''),['May 是五月，third 是第三天。','Ben 要在五月三日一起来画画。']);
  pair('c17','两次拒绝','room',['Lee','guest'],['family','book'],['第一人','第二人'],
    ['第一人的原因是亲人来访。','第二人也不能去，原因是有课。']);
  dated('c18','日期有没有定下',['先问周六','另提周日'],['Sat','Sun'],['cross','guess'],
    ['周六的询问遭到拒绝。','How about Sunday? 另提周日，还需对方同意。']);
  places('c19','换到哪里看',['day','stadium'],['room','home'],['原提议','最后一说'],
    ['起初提议去体育场。','Instead 把观看地点改成家里。']);
  step('c20','出席确认到哪步',['有意参加','还需询问'],n=>stage('room')+glyph('Jo',41,61,1.06)+
    glyph(n?'home':'heart',113,56,.97)+(n?glyph('guess',125,24,.62):''),
    ['I’d love to 表达愿意。','Must ask at home first 表明尚未最终确定。']);
  chain('c21','临别祝愿','day','child','heart','school','要到新学校，适合送上祝愿。图中的心形表示祝福，不是实物。');
  // The same modal can predict, infer, permit or set a condition.
  icons.violin=round(-1,11,9,bark)+round(-1,-2,7,bark)+l(-1,-3,-1,-22,bark,5)+
    l(-1,-20,-1,13,ivory,1.4)+l(11,-21,17,16,slate,2.6);
  step('d0','能力还是推断',['亲自提起','旁人推断'],n=>stage('room')+glyph('Jo',49,53,1.03)+
    glyph('bag',72,63,.83)+(n?glyph('guest',129,60,.97)+speech(113,22,'heavy?',blue):''),
    ['Can carry 说的是自己的能力。','Must be 由看到的动作作推断，没有称重记录。']);
  step('d1','能肯定到哪步',['看见灯光','推测有人'],n=>stage('space')+glyph('home',75,63,1.48)+
    b(52,58,11,13,gold,1)+(n?glyph('guess',123,30,.86):''),['亮灯是直接所见。','Might be 表示屋里可能有人，不能据灯光确定。']);
  step('d2','两处 can',['材料特性','给人许可'],n=>stage('desk')+
    (n?glyph('teacher',38,56,1.06)+glyph('brush',94,53,.97)+glyph('ok',131,28,.59):
    r(4,j=>b(12+j*36,32,28,49,[coral,'#d68057','#e6b892','#efdfc7'][j],3))),
    ['Can fade 是颜料可能褪色。色带只说明可能的变化。','You can use 表示许可使用画笔。']);
  step('d3','两处 must',['听叫声','入场规定'],n=>stage('room')+(n?
    glyph('door',43,51,1.17)+glyph('list',108,57,1.09)+glyph('pen',130,66,.81):
    glyph('sound',41,57,.93)+glyph('cat',112,57,1.07)+glyph('guess',80,24,.64)),
    ['听叫声作出较有把握的推断。','Visitors must sign in 是必须遵守的规定。']);
  step('d6','标牌范围',['两样都禁','只许饮料'],n=>stage('room')+r(2,j=>{
    const x=41+j*78;
    return glyph(j?'juice':'bread',x,42,1.02)+glyph(n&&j?'ok':'cross',x,85,n&&j?.83:.67);
  }),['No food or drinks 同时限制两类。','Drinks only 只保留饮料。']);
  step('d7','走路的两种含义',['日常记录','允许通过'],n=>stage('road')+glyph('Jo',43,59,1.01)+
    (n?glyph('open',118,61,.96):calendar(114,53,'daily')),
    ['Daily 表示 Tao 的习惯。','Can 表示可以这样做，不表明实际每天发生。']);
  step('d8','观察与后果',['池塘所见','想到后果'],n=>stage('lake')+glyph('bag',45,77,.87)+
    (n?glyph('duck',117,74,.92)+glyph('guess',88,38,.7):''),['只看见袋子在池塘。','May 表示可能的后果。没有看到鸭子已被困。']);
  focus('d9','有能力还是获准','room',['violin','exit'],['乐器技能','准许离开'],
    ['Can play 表示会演奏，图标只用来指认乐器。','老师允许学生离开。']);
  step('d10','能力与借用',['游泳距离','借用尺子'],n=>stage(n?'desk':'lake')+
    (n?glyph('ruler',82,58,1.57):glyph('pool',80,47,1.12)+tag(80,88,'50 m',77)),
    ['Ann 有游五十米的能力。','另一句是同意借用尺子。']);
  places('d11','观看的时间',['stage','ticket'],['room','film'],['可选体验','已有经历'],
    ['Can see 表示有这个选择。','Saw 与 yesterday 表明已经看过。']);
  focus('d12','同一个 must','day',['castle','ticket'],['值得一看','须出示'],
    ['A must-see 用来推荐值得去的景点。','Must show 表示必须出示门票。']);
  pair('d14','两种不能','light',['pool','ticket'],['cross','lock'],['尚不会','无通行证'],
    ['Yet 说明尚未掌握技能。','另一句限制的是进入条件。']);
  focus('d15','潜在作用和证据','desk',['idea','list'],['以后也许','仍需测试'],
    ['Might 表示作用尚不确定。','测试仍待进行，不能把想法写成已经证实。']);
  step('d16','别把话说满',['有人喜欢','越贵越好？'],n=>stage('day')+glyph('flower',53,60,1.03)+
    (n?glyph('price',114,57,.96)+glyph('guess',106,26,.64):glyph('heart',112,48,.89)),
    ['Some 和 may 都限制范围。','价格最高未必就是最好，不等于一定不好。']);
  step('d17','范围变了多少',['原来的预报','扩大后的说法'],n=>stage('light')+
    b(7,13,n?146:70,63,sea,5)+r(n?8:4,i=>l(13+18*i,43,9+18*i,60,paper,2.8))+
    tag(39,25,'W',39,blue)+tag(119,25,'E',39,blue)+tag(80,94,n?'all day':'after four',105),
    ['西边、四点后、may 都是限制。','扩大为全天、到处并改成 will，已经超出原话。']);
  step('d19','没必要还是禁止',['不必去','禁止去'],n=>stage('road')+glyph('guest',35,56,1.04)+
    glyph(n?'no':'open',121,56,1.09)+(n?l(79,34,79,83,coral,4):dash(60,56,99,56)),
    ['Needn’t 表示没有必要，仍有选择。','Mustn’t 明确禁止。']);
  step('d20','语气有多确定',['很可能','肯定语气'],n=>stage('day')+
    glyph('Jo',34,58,.98)+glyph('gate',125,54,.99)+(n?arrow(59,56,96,56):dash(59,56,96,56)),
    ['Probably 表示可能性高。','Definitely 是肯定表达，并不是已经到达。']);
  focus('d22','两种建议','park',['chair','runner'],['建议休息','可以走一走'],
    ['Should 在句中给出建议。','Could 提供另一个选项。']);
  step('d23','感受与把握',['已接电话','相信会来电'],n=>stage('room')+
    glyph('phone',49,57,1.11)+glyph(n?'clock':'happy',115,56,.94),
    ['Glad 是对已发生事情的感受。','Sure 针对将来的事，表达说话人的把握。']);
  icons.piano=box(-23,-14,46,28,ivory,3)+r(6,j=>l(-16+6.5*j,-12,-16+6.5*j,12,ink,1.3))+
    [-16,-9,4,10,17].map(x=>b(x-2,-12,4,13,ink,0)).join('');
  icons.towerPhoto=photo(prop.tower);
  icons.plainPlate=shape('M-20-7Q-17-23 7-17Q24-16 19 4Q17 19-5 18Q-26 16-20-7',ivory)+
    draw('M-11-6Q2-18 13-5Q16 6 5 9Q-12 14-11-6',sea,2);
  icons.birds=together(prop.bird,prop.bird,.64);
  icons.flagBall=together(prop.ball,prop.flag);
  const wave=(n,y=80,x=18,w=14)=>r(w,j=>{
    const amp=4+(1+Math.cos(j*2.7))*(8-6*n);
    return l(x+9*j,y-amp,x+9*j,y+amp,blue,3.8);
  });
  const mood=(key,name,object,choices,labels,why)=>step(key,name,labels,n=>stage('light')+
    glyph(object,53,55,1.19)+glyph(choices[n],117,52,n?1.08:.88),why);
  mood('e0','先前喜爱与现在','note',['heart','money'],['最初','现在'],['At first 说明原先喜欢这个方案。','But 引出当前的费用顾虑。']);
  mood('e1','结局与推荐','book',['sad','heart'],['看结尾','听推荐'],
    ['Although 让人看到结尾令人难过。','后半仍推荐这本写友谊的书。']);
  motion('e2','从转身到表情',q=>stage('stage')+
    glyph('dancer',54+32*q,62,1.2,32*q-18)+(q>.6?glyph('happy',128,25,.73):'')+labelScale(q,1,99),
    q=>q>.6?'Later 重点转向学会表现喜悦。':'先掌握转身这个动作，沿时间继续看。');
  step('e3','预期和结果',['原来希望','实际看见'],n=>stage('room')+
    (n?['shoe','book','ball','cup'].map((u,i)=>glyph(u,29+33*i,71-(i%2)*23,.72,14*i)).join(''):
    glyph('ok',80,58,1.3)),['期待的是干净的房间。','But 后是杂乱的结果。物品仅作示意。']);
  icons.shoe=prop.shoes;
  step('e4','盘子与感受',['看形状','听感受'],n=>stage('desk')+glyph('plainPlate',n?60:80,57,1.62)+
    (n?glyph('heart',124,39,.95):''),['盘子形状不圆。','Still 保留对盘子的喜爱。']);
  step('e5','谁喜欢下棋',['Kim','姐姐或妹妹'],n=>stage('room')+glyph('chess',79,60,.96)+
    glyph('girl',28,56,n?.74:.97)+glyph('guest',132,57,n?.97:.74)+
    glyph(n?'cross':'heart',28+n*104,19,.56),['Kim 喜欢下棋。','后半句省去了 likes chess，姐妹的看法不同。']);
  motion('e6','追球到最后',q=>stage('day')+glyph('runner',27+67*q,48,.91)+glyph('ball',61+75*q,64,.76,q*300)+
    labelScale(q,1,95),q=>q===1?'追到终场体现努力，比赛仍然输了。':'移动看追球过程。结果和态度分开判断。');
  motion('e7','谁传谁得分',q=>{
    const x=40+93*q;
    return stage('day')+glyph('Lee',26,55,.87)+glyph('Jo',86,55,.84)+glyph('goalPost',134,67,.79)+
      glyph('ball',x,72-25*Math.abs(Math.sin(q*Math.PI*2)),.53)+tag(26,17,'Kai',40)+tag(86,17,'Jo',40);
  },q=>q<.5?'Kai 没有直接射门，改成传球。':q===1?'得分者是 Jo，不能说 Kai 独自得分。':'球来到 Jo 这里，接着看结果。');
  step('e8','相同卷发的评价',['十岁','十二岁'],n=>stage('room')+glyph('curly',56,54,1.22)+
    glyph(n?'heart':'sad',117,56,.92)+band(80,94,n?'12 years':'10 years'),
    ['At ten 不喜欢卷发。','十二岁时转为喜欢，但文中没有给出原因。']);
  motion('e9','照片中的塔',q=>stage('day')+glyph('tower',116,57,1.26)+
    glyph('towerPhoto',28+69*q,66-12*q,.94)+(q===1?glyph('ok',135,22,.57):''),
    '即使只有一张照片，仍然找到了塔。Even so 承接前面的限制。');
  motion('e10','每年秋天相聚',q=>stage('park')+glyph('Jo',26+34*q,63)+glyph('guest',134-34*q,63)+
    at(80,22,colorize(prop.leaf,orange,'#79bb65'),.86),q=>q<1?'两人平时住得远。':'相聚发生在每年秋天。动画只示意一次相聚。');
  observe('e11','材料和作品','desk',['paper','birds'],['plain','wonderful'],
    ['材料是一张看起来普通的纸。','成品令人赞叹。Yet 强调反差，鸟的只数为示意。'],['原材料','做好以后']);
  step('e12','两种活动',['线上画画','也有散步'],n=>stage(n?'park':'room')+
    glyph('drawn',n?41:80,55,n?.96:1.43)+(n?glyph('Jo',116,62,.98):''),
    ['喜欢在线画画。','Too 增加另一项活动，没有放弃画画。']);
  motion('e13','上台前后',q=>stage('light')+glyph(q>.6?'calm':'nervous',49,35,.99)+
    (q>=.5?glyph('guest',112,36,.91):'')+wave(q,83),
    q=>q<.5?'手发抖表示紧张，线条只表示紧张程度的变化。':'看见妈妈后声音逐渐平稳，不是声学测量。');
  step('e14','听懂还是赞同',['理解意见','另选方案'],n=>stage('desk')+glyph('talk',37,45,.94)+
    glyph(n?'note':'ok',115,54,.97)+(n?tag(80,93,'another plan',116):''),
    ['I see your point 表示理解对方。','But 后偏好另一个方案，理解并不表示同意。']);
  motion('e15','沿标记的小路',q=>stage('park')+l(26,80,130,46,bark,23)+dash(26,80,130,46,paper)+
    glyph('child',26+104*q,65-34*q,.87),
    '沿标记的小路走是建议。没有人再来只是可能的未来，不是已有记录。');
  step('e16','错过以后',['第一轮','后来'],n=>stage('day')+glyph('runner',n?99:41,57,1.01)+
    glyph(n?'loop':'cross',n?40:112,49,.95),['未赶上第一轮。','后半句强调继续练习。']);
  step('e17','两种体验',['有些天','另一些天'],n=>stage('cool')+calendar(40,52,'day')+
    glyph(n?'tired':'happy',113,56,1.03),['Some days 的经历比较轻松。','Others 的经历困难。没有交代哪类天数更多。']);
  step('e18','谁的解释',['我的判断','Jo 的说法'],n=>stage('road')+glyph('runner',60,59,.96)+
    arrow(81,61,106,61)+(n?glyph('guest',132,56,.84):glyph('guess',131,58,.77)),
    ['I thought 只是我的猜测。','Jo 说 Lee 去找人帮忙，给同一行为另一种解释。']);
  focus('e19','欣赏与更喜欢','room',['flute','piano'],['笛子','钢琴'],
    ['觉得笛声好听。','Prefer 说明更喜欢钢琴。图中只有乐器示意。']);
  step('e20','人多与找到座位',['当时情况','结果'],n=>stage('room')+glyph('crowd',58,57,1.18)+
    (n?glyph('chairPair',121,68,.97):''),['Though 引出人多的情况。','仍然找到了座位。原文没有解释迟到或票务。']);
  places('e21','不只一种身份',['stage','guest'],['room','teacher'],['舞台上','镇上教学'],
    ['舞台表现为人所知。','Also 表示还教过孩子。']);
  // Pronouns are attached to their owners. A noun can be expressed or elided.
  const owner=(key,name,thing,owners,labels,explain)=>step(key,name,labels,n=>stage('light')+
    glyph(owners[n],40,57,1.04)+glyph(thing,119,56,1.06)+
    (n?arrow(95,53,67,53,jade):arrow(64,53,92,53,blue)),explain);
  const noun=(key,name,thing,person,first,second,meaning)=>step(key,name,['名词在后','独立使用'],n=>
    stage('desk')+glyph(person,40,58,.99)+glyph(thing,115,53,1.01)+
    band(80,94,n?second:first,n?jade:blue,n?67:117),[
      first+' 中，后面明确出现名词。'+meaning,second+' 单独代替物主词与名词。'+meaning]);
  icons.twoGirls=together(prop.girl,prop.girl,.77);
  icons.staff=together(prop.teacher,prop.teacher,.74);
  icons.greenScarf=colorize(prop.scarf,leafy,'#e35244');
  icons.blueBall=colorize(prop.ball,blue,paper);
  icons.starBag=prop.blueBag+at(0,9,prop.star,.32);
  icons.pictures=together(prop.art,prop.photo);
  icons.books=together(prop.book,prop.book,.73);
  const countOwners=(key,name,thing,person,group,words,why)=>step(key,name,['一个人','不止一人'],n=>
    stage('room')+glyph(n?group:person,42,45,1.08)+glyph(thing,118,49,1.02)+band(80,93,words[n],n?jade:blue,115),
    why);
  countOwners('f0','谁的课本','book','girl','twoGirls',["girl's book","girls' book"],
    ['一个女孩，所有格为 girl’s。','多个女孩先写 girls，再在末尾加撇号。']);
  noun('f1','我的同一个包','bag','child','my bag','mine','物品和所属都没变。');
  step('f2','门牌与房间',['共用一间','各有一间'],n=>stage('light')+
    glyph('Jo',37,34,.91)+glyph('Lee',121,34,.91)+
    (n?r(2,j=>glyph('door',37+j*84,81,.84)):glyph('door',80,79,.94)),
    ['Jo and Ben’s room 表示共同的一间房。','Jo’s and Ben’s rooms 表示分别所属。']);
  owner('f3','核对书的主人','book',['girl','boy'],['May 的书','Leo 的书'],
    ['May 是女孩，指她的书时独立使用 hers。','Leo 对应 his。']);
  step('f4','谁来叙述',['当事人','旁观者'],n=>stage('light')+glyph('friends',53,65,1.12)+
    (n?glyph('guest',124,64,.96):'')+speech(52+n*57,23,n?'They':'We',n?jade:blue,66),
    ['We made up our minds 是自己叙述。','旁人说 They made up their minds。']);
  const pointOfView=(key,thing,owner,name,terms,details)=>{
    const dialog=key==='f6'||key==='f13';
    step(key,'说话位置',dialog?['询问','回答']:['物主开口','同伴转述'],n=>stage('light')+
    glyph(owner,35,65,.99)+glyph(thing,80,67,.81)+glyph('guest',125,66,.96)+speech(!!n!==dialog?111:49,19,terms[n],n?jade:blue,87)+
      title(35,103,name,60,ink,12),details);
  };
  pointOfView('f5','starBag','Jo','Jo',['mine',"Jo’s"],['Jo 说自己带星星的蓝包，用 mine。','同伴保留主人名字，改说 Jo’s。']);
  pointOfView('f6','train','child','Bo',['Whose?',"Bo’s"],['Whose 询问玩具火车的主人。','回答 Bo’s，省去重复的 toy train。']);
  pointOfView('f7','greenScarf','girl','Lin',['my scarf',"Lin’s scarf"],['Lin 说自己的绿围巾，用 my。','Nam 转述时保留 Lin’s，围巾仍属于 Lin。']);
  pointOfView('f8','shirt','Jo','Bei',['mine',"Bei’s"],['Bei 指蓝外套为自己所有。','同伴转述时用 Bei’s。']);
  dated('f9','谁的课表',['Aya 的美术','Bo 的科学'],['Tue','Mon'],['art','science'],
    ['Aya 用 her，周二美术。','Bo 用 his，周一科学。']);
  step('f10','内容和所有人',['画面里的人','合照归属'],n=>stage('desk')+glyph('photo',n?42:80,53,1.29)+
    (n?glyph('friends',118,57,.95):glyph('guest',80,50,.71)),['Of 指照片内容，是 Lin 的家长。','Our 修饰照片，表示我们共有。']);
  step('f11','画的作者',['大家合画','Jo 作画'],n=>stage('room')+glyph(n?'Jo':'friends',45,59,1.03)+
    glyph(n?'picture':'art',113,62,1)+speech(80,18,n?'Jo’s':'ours'),['小组共同作品，独立使用 ours。','另一幅由 Jo 画，因此是 Jo’s。']);
  icons.picture=photo(prop.flower);
  noun('f12','你的背包','bag','guest','your backpack','yours','都在问对方的背包。');
  pointOfView('f13','art','Pat','Pat',['yours?','mine'],['对方询问这幅画是否属于你。','画的主人用 mine 回答。']);
  noun('f14','共用同一只球','ball','friends','our ball','ours','两个人共同拥有。');
  noun('f15','她的书包','bag','girl','her bag','hers','主人仍是她。');
  step('f16','蓝球上的名签',['先问你','查看名签'],n=>stage('day')+glyph('blueBall',80,56,1.26)+
    (n?tag(118,77,'Max',59):glyph('guess',118,27,.71)),
    ['Yours 询问对方是不是主人。','球上标着 Max，回答时用 Max’s。']);
  noun('f17','他们的书','books','friends','their books','theirs','仍然是那些书。');
  countOwners('f18','门牌怎么写','door','teacher','staff',["teacher’s","teachers’"],
    ['一位教师对应 teacher’s room。','多位教师对应 teachers’ room。']);
  step('f19','一小时与两小时',['一个小时','两个小时'],n=>stage('road')+
    glyph('runner',32,68,.98)+r(n+1,j=>clockAt(85+42*j,37,j+1,.81))+
    band(80,95,n?'two hours’':'an hour’s',jade,105),
    ['一个整小时，用 an hour’s walk。','两个整小时，用 two hours’ walk。钟面个数表示时长，不指具体时刻。']);
  noun('f20','他们的工作','teacher','friends','their job','theirs','这份工作是教学。');
  noun('f21','我的外套','coat','Jo','my coat','mine','外套的主人不变。');
  // Listening to classroom instructions: acting on an imperative, not just
  // finding a familiar noun. Each control changes the displayed action.
  motion('g0','沿尺子画线',q=>stage('desk')+box(11,6,138,99)+
    box(19,58,122,24,gold,2)+r(21,j=>l(25+5.5*j,59,25+5.5*j,63+(j%5===0?6:0),ink,1.25))+
    l(25,54,25+110*q,54,blue,3)+at(25+110*q,54,shape('M0 0L-5-10V-36H5V-10Z',coral)+
    shape('M0 0L-5-10H5Z',ivory),1,24),q=>q===0?'先找到 ruler，把笔尖放到直边旁。':q<1?'移动笔尖，留下直的线段。':'这条直线对应 straight line。',0);
  step('g1','模型附标签',['仅带模型','补上标签'],n=>stage('desk')+glyph('rocket',68,49,1.28)+
    (n?l(87,49,119,34,blue,1.5)+band(117,29,'model',blue,65):glyph('guess',128,32,.67)),
    ['If 是参加活动的条件，模型还缺下一句指定的物品。','Bring a label 是要求带上的东西。']);
  motion('g2','试移人物',q=>stage('park')+dash(30,12,30,99)+glyph('Jo',30+100*q,54,1)+
    (q?trail(30,92,130,92,q,coral):glyph('ok',113,51,.83)),q=>q?'这是反例。Did you move 是问刚才的情况，没有要求移动。':'人物停在原位，符合 Don’t move。',0);
  observe('g3','问候后的动作','books',['wave','pages'],['Good morning','Open'],['听到问候可以回应。','听到 Open your books 就要翻开书。'],['听到问候','执行动词']);
  observe('g4','活动切换','stage',['book','choir'],['Stop reading','Time to sing'],['先停止阅读。','随后换到唱歌的活动。这里只示意换活动。'],['上一活动','新活动']);
  step('g5','两种提醒',['看展品','看食品'],n=>stage('room')+glyph(n?'bread':'art',80,45,1.1)+
    (n?glyph('alert',123,28,.65):ring(80,44,32,rose)+l(58,22,102,66,rose,4))+
    band(80,95,n?'shouldn’t':'must not',n?jade:rose,113),['must not touch 明确禁止触碰展品。','shouldn’t 给出劝告，不能据此断言食品被严格禁止。']);
  step('g6','门口的路线',['看湿地','换入口'],n=>stage('room')+glyph('door',39,33,.98)+glyph('open',122,33,.98)+
    shape('M15 58Q43 48 69 63Q60 80 20 72Z',sea)+glyph('alert',38,55,.58)+
    (n?draw('M40 92Q120 96 122 74',jade,3)+arrow(122,74,122,61):d(40,92,6,gold)),['地面湿，先看标牌。','the other door 指另一扇门，路线改向右边。']);
  step('g7','涂色的次序',['两处留白','涂左边','再涂右边'],n=>stage('light')+
    r(2,j=>box(12+72*j,28,63,63,j<n?(j?blue:rose):paper,6)+title(44+72*j,65,j?'right':'left',52,j<n?paper:ink,16))+
    pointer(n===2?116:44,25)+r(n,j=>l(22+j*72,100,65+j*72,100,j?blue:rose,4)),['先分清左和右。','左边对应 red，右边等待下一步。','右边涂 blue，左边的红色保持不变。']);
  step('g8','检查抄写格式',['连在一起','补空格','加句点'],n=>stage('desk')+box(5,18,150,77)+
    l(12,70,148,70,sea,1.2)+title(80,59,['Openthebook','Open the book','Open the book.'][n],136,ink,16)+
    (n===2?ring(136,57,7):n?r(2,j=>arrow(61+31*j,85,61+31*j,65)):l(27,66,132,66,coral,3)),
    ['比较三个单词挤在一起的样子。','用两个空格把三个词隔开。','句末加 full stop，注意它紧跟 book。']);
  motion('g9','花旁的视线',q=>stage('park')+r(3,j=>glyph('rose',31+49*j,71,1))+
    ring(31+98*q,58,18)+glyph('camera',31+98*q,23,.62),'Look 只让视线移动。Don’t pick 表明花始终留在园中。');
  motion('g10','跟着鸭子走',q=>stage('lake')+glyph('duck',85+53*q,66,.78,9*Math.sin(12*q))+
    glyph('Jo',26+53*q,60,.96,-8*Math.sin(12*q))+trail(25,93,138,93,q),'like it 指像鸭子那样走。观察沿地面移动的方向。',0);
  insert('g11','从五倒数',R('已过拍数',0,5,0,'拍'),n=>[stage('day')+
    r(5,j=>round(24+28*j,29,11,j<n?fog:j===n?gold:paper)+title(24+28*j,34,5-j,18))+
    (n===5?glyph('runner',123,75,.95)+arrow(42,74,89,74):pointer(24+28*n,34+31)+glyph('Jo',26,85,.73)),
    n===5?'Go!':String(5-n),n===5?'one 之后才听到 Go!':'顺序是 5、4、3、2、1，再开始。']);
  insert('g12','试摆卡片',R('卡片',1,3,3,'张'),n=>[stage('desk')+
    r(n,j=>box(9+49*j,26,42,59,paper,4)+glyph('star',30+49*j,56,.59)),n===1?'1 card':n+' cards',
    n===2?'two 直接修饰 cards。':'前面数到 three，实际卡片要听后面的名词短语。']);
  step('g13','跑道上的顺序',['到第二线','等候','再出发'],n=>stage('light')+b(6,9,148,94,'#f4c29c',6)+
    r(3,i=>l(9,22+32*i,150,22+32*i,paper,3)+title(17,20+32*i,i+1+'',15))+
    glyph(n===2?'runner':'Jo',n===2?119:46,48,.74)+
    (n===1?clockAt(112,38,12,.85):n===2?arrow(44,61,98,61):pointer(87,50)),['先找到第二条线。','Wait 让人物留在原处。','then run 表示随后才跑。']);
  step('g14','them 的指向',['找手','看动作'],n=>stage('room')+glyph('Jo',38,50,1.13)+
    arrow(63,51,85,51)+glyph('palm',114,52,1.05)+(n?glyph('soap',124,81,.7)+r(3,i=>d(99+16*i,27,4,sea)):ring(114,52,29)),
    ['hands 是复数，them 承接它。','动作对象仍是手。']);
  insert('g15','配齐勺子',R('勺子数量',0,4,1,'把'),n=>[stage('desk')+
    r(4,i=>{const x=26+36*i;return round(x,52,16,i<n?paper:fog)+(i<n?glyph('spoon',x,51,.86):'')})+labelScale(n,4),
    n===1?'1 spoon':n+' spoons',n===3?'three 指三把勺子。':n>3?'比口令多了一把。':'还差 '+(3-n)+' 把。']);
  step('g16','离开时的灯',['还亮着','熄灯离开'],n=>stage(n?'night':'room')+glyph('exit',122,53,1.12)+
    (n?'':d(42,50,31,'#ffea94'))+glyph(n?'off':'light',42,50,1)+glyph('Jo',80+55*n,77,.76),
    ['第一句是一条当前的观察。','Always 让关灯成为每次离开时的规则。']);
  step('g17','整理词卡',['打乱词卡','排成问句'],n=>stage('desk')+
    (n?['Can','I','go?']:['go?','Can','I']).map((a,i)=>at(30+50*i,n?57:44+i*14,box(-22,-20,44,40)+title(0,5,a,38,ink,15),1,n?0:i%2?9:-6)).join(''),
    ['用一组示例词卡试一试。','完成排序就够了，Don’t answer 提醒你无需回答问题。']);
  motion('g18','把蓝卡交给 Jo',q=>stage('room')+glyph('guest',30,58,.96)+glyph('Jo',127,58,.96)+
    band(128,15,'Jo',jade,43)+box(24+83*q,55-18*Math.sin(q*Math.PI),32,19,blue,3),
    q=>q===1?'蓝卡已经交给 Jo。':q===0?'Pick up 是先拿起蓝卡。':'it 仍指同一张蓝卡，继续移向 Jo。',0);
  motion('g19','镜头向湖面推进',q=>stage('lake')+
    shape('M5 76Q43 '+(53-44*q)+' 87 '+(66-43*q)+'T155 56V106H5Z',sea)+
    r(3,i=>draw('M'+(17+i*38)+' '+(85-i*10)+'q11 '+(-3-4*q)+' 24 0',paper,2+2*q))+
    glyph('camera',30,23,.67)+l(5,5,153,5,night,4)+l(5,107,153,107,night,4),
    q=>q<.6?'Zoom in 是镜头指令，观察水面占比。':'解说员只说 The water is clear.',0);
  motion('g20','对折纸张一次',q=>stage('desk')+box(18,18,62,78,paper,1)+l(80,18,80,96,slate,2,'4 4')+
    shape('M80 18L'+(142-124*q)+' '+(18-10*Math.sin(Math.PI*q))+'v78L80 96Z',q<.5?ivory:mint),
    q=>q===0?'a sheet of paper 先指出材料。':q===1?'两边合在一起，完成一次 fold。':'沿中线把右半张纸向左翻过去。',0);
  // Keep the unchanged items on the tray, move the replacement, and
  // distinguish a proposed, unavailable, future or already purchased item.
  const tray=(items,s=.86)=>stage('desk')+roundBox(6,18,148,76,paper,slate,2)+
    l(17,83,143,83,fog,2)+rowOf(items,54,s);
  const replaceOne=(key,name,defaultItem,newItem,keep,detail)=>step(key,name,['替换前','替换后'],n=>tray([n?newItem:defaultItem,keep])+
    (n?glyph('ok',55,23,.62):glyph('cross',55,23,.59)),detail);
  replaceOne('h0','主食变，鱼不变','rice','bread','fish',['rice 缺货。留在托盘里的是鱼。','Bread is fine 表示同意换成面包。Keep the fish 保留原来那条鱼。']);
  step('h1','保留原有两项',['第一轮','追加一项'],n=>tray(n?['egg','bread','soup']:['egg','bread'])+
    (n?glyph('plus',129,20,.64):''),['第一轮是鸡蛋和吐司。','too 在保留前两项的基础上加汤。']);
  step('h2','听清谁点单',['Eva 说话','Max 说话'],n=>stage('room')+glyph('Pat',28,69,.93)+
    glyph('Lee',131,69,.94)+speech(n?110:50,19,n?'Tea, please!':'Welcome!',n?jade:blue,93)+
    (n?glyph('tea',83,71,.8):''),['Eva 先问候，还没有商品。','Max 说出自己的名字，后面紧跟他点的茶。']);
  step('h3','换果汁的口味',['先提议','按回答换'],n=>stage('desk')+
    (n?glyph('pear',37,50,.98):round(37,50,18,orange)+glyph('leaf',46,30,.44))+
    arrow(64,49,83,49)+box(93,23,44,53)+b(96,34,38,39,n?leafy:orange,3)+
    band(80,95,n?'pear':'orange',n?jade:blue,92),['先提出橙汁，等回答。','听到 No 以后把杯子换成梨汁。']);
  const sock=shape('M-5-19H7V3Q16 4 16 12Q15 20-4 16Q-8 16-6 4Z',gold)+box(-7,-20,16,8,blue,2);
  const socks=at(-12,0,sock,.9)+at(8,0,sock,.9);
  insert('h4','把袜子按双摆放',R('购买双数',0,3,1,'双'),n=>[stage('desk')+r(3,j=>{
    const x=29+j*51;return roundBox(x-23,19,46,64,j<n?paper:fog)+(j<n?at(x-2,53,socks,.9):'')
  })+labelScale(n,3,98),n+' '+(n===1?'pair':'pairs')+' · '+2*n+' socks',n===2?'两双共有四只。原句中的 shoes 只提到喜欢。':'原句要买两双袜子，观察每双都有两只。']);
  motion('h5','比较衣摆长度',q=>stage('room')+l(19,93,144,93,coral,1.7,'4 3')+
    shape('M52 14L67 9Q80 29 93 9L108 14L132 54L115 64L103 40V'+(93-32*q)+'H57V40L45 64L28 54Z',blue)+
    l(80,21,80,93-32*q,paper,2)+r(3,j=>d(87,29+j*12,2,gold)),
    q=>q===0?'原外套太长。':'新衣摆在基准线上方，符合 shorter。长度为示意。',0);
  const sunGlasses=draw('M-24-9H24',ink,3)+r(2,j=>box(-21+23*j,-10,19,20,night,7)+l(-15+23*j,-6,-18+23*j,1,sky,1.7));
  step('h6','核对两张价签',['查太阳镜','再看帽子'],n=>stage('desk')+r(2,j=>{
    const x=42+j*76;return at(x,42,j?prop.cap:sunGlasses,n===j?1.22:.78)+l(x,62,x,80,slate,1.5)+
      tag(x,87,j?'6':'10',47,n===j?jade:slate,16)
  }),['sunglasses 是复数形式，先问的是它，价格 ten。','hat 的六另挂一张价签。']);
  step('h7','哪一种装袋',['先看偏好','落实购买'],n=>stage('desk')+
    r(2,j=>round(42+76*j,n&&j?65:33,16,j?blue:rose))+
    (n?draw('M91 66Q116 8 145 66',ink,2.8)+box(90,71,56,32,ivory)+round(118,79,6,blue):glyph('heart',43,77,.76)),
    ['红色圆片表示喜欢的那件。原文没有说具体是什么商品。','买下的是 blue。图中蓝色圆片落入购物袋。']);
  focus('h8','评价与需要','room',['doll','blueBag'],['看玩具','看书包'],['nice 是对玩具的评价。','need 和 today 锁定今天需要的书包。']);
  step('h9','能否供应',['问饭和鱼','再问茶'],n=>tray(n?['rice','fish','tea']:['rice','fish'])+
    glyph('ok',n?56:80,23,.65)+(n?glyph('cross',128,54,.96):''),['对饭和鱼的答复是 Yes。','茶被划去。no tea today 没有取消饭和鱼。']);
  step('h10','开放式点单',['问想吃什么','客人回答'],n=>stage('room')+glyph('guest',30,59,.94)+
    arrow(58,57,82,57)+glyph(n?'noodles':'guess',117,55,n?1.11:.92),
    ['问题没有给出商品范围，先不下单。','some noodles 把商品确定为面条。']);
  replaceOne('h11','只换饮料','milk','water','cake',['With milk? 还在询问是否配牛奶。','instead of milk 表示去掉牛奶，换成水。']);
  icons.redPens=together(colorize(prop.pen,rose),colorize(prop.pen,rose),.92);
  icons.bluePens=together(prop.pen,prop.pen,.92);
  step('h12','把笔与清单对照',['检查便宜的','检查蓝色的'],n=>stage('desk')+box(10,10,63,91,ivory)+
    glyph('pen',42,39,.77)+title(42,83,'blue',51,blue)+glyph(n?'bluePens':'redPens',116,48,1.02)+
    glyph(n?'ok':'cross',116,85,.66),['低价并没有改变笔的颜色，红笔不符合。','蓝色和清单中的 blue 对应。']);
  step('h13','车还是那辆车',['问买新车吗','查看付款用途'],n=>stage('road')+glyph('bike',67,62,1.63)+
    (n?glyph('tool',118,36,1.09)+glyph('coin',125,85,.71):glyph('guess',126,39,.86)),
    ['问句不能证实已经买了新车。','mine 仍指原来的车，钱花在 repair 这项服务上。']);
  dated('h14','购买日期',['本次需要','未来计划'],['today','next mo.'],['ruler','light'],['今天需要尺子。','next month 说的是下个月要买的灯。']);
  pair('h15','点单人和饮品','room',['Pat','Lee'],['milk','water'],['Sue','Ben'],['Sue 要的是牛奶。','切换到 Ben，饮料是水。']);
  step('h16','二选一',['摆出选项','按答复留下'],n=>tray(n?['salad']:['soup','salad'])+
    (n?glyph('ok',83,20,.67):band(80,20,'or',blue,38)),['or 连接汤和沙拉，等待选择。','I’ll have the salad 只选沙拉。']);
  const slip=receipt=>box(-20,-24,40,48)+
    (receipt?r(3,i=>l(-12,-14+i*7,3,-14+i*7,slate,2)+d(12,-14+i*7,2,jade))+l(-15,6,14,6,jade,2)+title(0,19,'bill',32):
      glyph('salad',0,-5,.64)+title(0,19,'menu',36));
  step('h17','用餐进度',['用餐前','用餐后'],n=>stage('desk')+round(46,56,31,paper)+
    (n?round(46,56,21,ivory):glyph('salad',46,54,1.02))+at(119,55,slip(n),1.25),
    ['用餐前会看菜单。','We’ve eaten 表明已用过餐，要的是账单 bill。']);
  step('h18','出门前的清单',['列出项目','核对需要'],n=>stage('desk')+box(25,5,110,102,ivory)+r(3,i=>{
    const y=26+30*i;return glyph(['book','milk','soap'][i],52,y,.58)+l(72,y,96,y,slate,2)+
      (n?glyph(i===1?'cross':'ok',113,y,.47):box(106,y-7,14,14))
  }),['用示例物品演示 make a list，录入清单。','then check 允许划去不需要的项目，原句未限定具体商品。']);
  step('h19','每袋与每千克',['Jo 的单位','Ivy 的单位'],n=>stage('desk')+r(2,j=>{
    const x=44+72*j;return box(x-29,13,58,61,ivory)+r(1+j,i=>box(x-24+24*i,35,23,27,j===0||i===0||!n?teal:fog,2))+
      band(x,88,j?'2 kg':'1 kg',slate,61)+(n?ring(x-12,48,18):d(x,43,34,'none',jade,2))
  }),['用一袋重 1 kg 与另一袋重 2 kg 举例。per bag 看一整袋。','per kilo 取相同的 1 kg 作比较。原文没有给实价或袋重。']);
  dated('h20','已点与打算',['已下单','稍后打算'],['now','later'],['soup','tea'],['have ordered 表示汤已经点下。','later 的茶是稍后的计划。']);
  function install(row){
    const [id,name,key,type,sourceTag,s1,s2,good,miss,why]=row;
    const [g,k]=key.split('-').map(Number),alias=({46:'a',47:'b',52:'c',54:'d',60:'e',61:'f',63:'g',67:'h'})[g]+k;
    const order=(g*5+k+s2.length)%2,opts=order?[miss,good]:[good,miss];
    const lesson=({46:evidence,47:outline,52:spoken,54:scope,60:pivot,61:person,63:spoken,67:spoken})[g];
    const task=lesson({g,k,type,tag:sourceTag,s1,s2,good,miss,why,order,opts});
    const diagram=diagrams[alias];
    if(!diagram)throw Error('Missing diagram '+alias);
    if(labs[id])throw Error('Duplicate activity '+id);
    const old=task.controls,used=new Set(old.flatMap(q=>q.labels||[])),idx=old.length,extra=diagram.control;
    const axis=extra.labels?C(extra.name,extra.labels.map(z=>used.has(z)?'图中 '+z:z),extra.start):extra;
    const words=task.prompt+(axis.labels?'点右图切换':'拖右图调整')+'「'+extra.name+'」。';
    lab(id,name,'dialogue-900-'+key,words,[...old,axis],task.action,(values,show)=>{
      const n=values[idx],[cards,spoken,current,proof,extraInfo]=task.render(values,show);
      const [art,status,detail]=diagram.paint(n,values,row);
      const scene=part('trial',at(190,29,art+b(0,0,160,112,'transparent')));
      const handle=axis.labels?tap(idx,(n+1)%axis.labels.length,scene):drag(idx,scene,126/(axis.max-axis.min));
      const buttons=axis.labels?r(axis.labels.length,z=>{
        const w=160/axis.labels.length,x=190+z*w;
        return tap(idx,z,roundBox(x,162,w-2,31,z===n?jade:paper,z===n?jade:fog)+title(x+w/2-1,182,axis.labels[z],w-7,z===n?paper:ink,13));
      }):rail(idx,n,axis.min,axis.max,207,333,178);
      const whole=roundBox(184,3,172,194,paper,'#b9d6cc')+tag(210,16,axis.labels?'对照':'演示',42,jade,12.5)+
        title(293,20,diagram.name,116,ink,14)+handle+title(270,155,status,154,jade,13.5)+buttons;
      const note=status+' · '+detail+extraInfo;
      return [part('outer',cards)+part('figure',whole),spoken+'\n'+current+'\n'+note,proof+'\n'+note];
    });
    const entry=labs[id];
    if(!entry)return;
    // Animation follows the illustration. The chosen source supplies the audio.
    // Restore the classroom's control order before handling any input.
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const tools=root.querySelector('.dialogue900 .project-tools');
      tools.prepend(tools.lastElementChild);
    };
    englishPlayback880(entry,axis);
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const tools=root.querySelector('.dialogue900 .project-tools');
      tools.append(tools.firstElementChild);
      const panel=root.querySelector('.dialogue900'),stage=panel.querySelector('.project-stage');
      const viewport=document.createElement('div'),cue=document.createElement('p'),detail=document.createElement('p'),toggle=document.createElement('button');
      viewport.className='note-view';cue.className='note-cue';toggle.className='note-zoom';
      detail.className='note-detail';detail.setAttribute('aria-hidden','true');
      stage.before(cue,viewport);viewport.append(stage);viewport.after(detail,toggle);
      toggle.type='button';
      let zoom=false;
      const sync=()=>{
        cue.hidden=detail.hidden=!zoom;
        toggle.setAttribute('aria-pressed',String(zoom));
        toggle.textContent=zoom?'显示全图':'放大图示';
        viewport.classList.toggle('enlarged',zoom);
        if(zoom){
          const lines=panel.querySelector('.project-legends').textContent.split('\n');
          if(cue.textContent!==lines[0])cue.textContent=lines[0];
          if(detail.textContent!==lines[2])detail.textContent=lines[2];
        }
      };
      toggle.onclick=()=>{zoom=!zoom;sync()};
      panel.querySelector('.project-check').addEventListener('click',()=>{if(zoom)toggle.click()});
      panel.addEventListener('keydown',e=>{if(zoom&&e.key==='Escape')toggle.click()});
      panel.addEventListener('input',sync);
      panel.addEventListener('click',sync);
      stage.addEventListener('pointermove',e=>{if(zoom&&e.buttons)sync()});
      sync();
      if(task.replay)prepareReplay(panel,task.replay);
    };
  }
  install(["english.cross-check-person-action-and-time-in-two-english-sources","用两份英语人物资料核对身份、行动和时间","46-0","2","给作家补上获奖年份","Jo Lee is a ~writer~.","Jo Lee ~won in 2021~.","Writer, 2021","Painter, 2021","人物卡给身份，事件卡给行动和年份。"]);
  install(["english.sh9-appendix-test-a-focused-search-term-against-two-result-lists","按英语查找目的比较关键词与两份模拟结果","46-1","1","查询公园周日开门时刻","Park ~history~. Built in 1980.","Park hours · ~Sun 9 am~.","Nine on Sunday","1980","把地点、日期和开放时间一起作为关键词。"]);
  install(["english.beijing-three-lower-limit-a-lunch-comparison-to-two-families","对照两份英文午餐介绍时把差别说到具体家庭","46-2","2","比较两家的午餐","The ~Wu family~ has rice.","The ~Li family~ has noodles.","Wu rice, Li noodles","Everyone eats rice","材料各写一家，不能推出所有人的午餐。"]);
  install(["english.compare-place-descriptions-by-the-same-feature","用同一字段比较两份英语城市介绍","46-3","2","比较两个城市的桥数","~Town A~ has two bridges.","~Town B~ has five bridges.","B has three more","A has three more","用同一字段相减，再核对比较方向。"]);
  install(["english.sflep-seven-lower-show-sportsmanship-in-a-report-through-verbs-and-a-quote","在英文赛场短讯里让动作和当事人原话相互印证","46-4","2","动作是否与采访吻合","Kim ~passed the ball~ to Pat.","Kim: I wanted to ~help Pat score~.","They fit.","Kim left the game.","短讯给动作，采访给本人解释，二者可以相互核对。"]);
  install(["english.compare-two-morning-timetables","对照两份英语晨间作息表找异同","46-5","2","找出相同的晨间安排","~Jo~ eats at seven, runs at eight.","~Ben~ eats at seven, reads at eight.","Breakfast at seven","Both run at eight","比较同一时间和动作，八点的活动有差别。"]);
  install(["english.yilin-eight-upper-distinct-shared-pressure","对照两篇英文野生动物材料寻找共有和特有的困难","46-6","2","判断两种动物的共同困难","Owls lose ~trees~ and nesting holes.","Bats lose ~trees~ and caves.","Loss of trees","Loss of caves","两份都提到树木减少，洞穴只在第二份出现。"]);
  install(["english.share-complementary-english-clues-to-finish-a-joint-task","合用伙伴手中不同的英语线索完成共同任务","46-7","2","约定集合时地","My card says ~at noon~.","Your card says ~at the gate~.","Noon at the gate","Noon at the lake","两人各有一部分信息，合起来才能完成任务。"]);
  install(["english.shopping-check-order-to-receipt-lines","对照英语订单和收据找出错误条目并说明","46-8","2","核对订单与收据上的杯数","Order · ~two cups~ and one plate.","Receipt · ~three cups~ and one plate.","One extra cup","One extra plate","盘数相符，收据比订单多记了一个杯子。"]);
  install(["english.choose-an-english-travel-source-that-answers-the-current-question","按英语旅行问题选择适用而且及时的资料","46-9","1","找今年更新的列车时刻","~Last year's~ leaflet says 10 am.","~This year's~ timetable says 9 am.","This year, 9 am","This year, 10 am","本题要查今年的信息，先选日期适用的资料。"]);
  install(["english.jieli5a-rev2-ask-for-an-evidence-check-when-a-story-has-opposing-claims","为故事中的两种说法选择可判定的补充证据","46-10","0","确定谁先过线","Finish photo · ~Ray in front~.","Ari has ~green shoes~.","Ray came first","Ari came first","终点照片能核对谁先过线，鞋色不能。"]);
  install(["english.jieli5a-subject-read-two-valid-addition-statements-before-judging-the-story-claim","对比两条数学句证据再判断故事人物的疑问","46-11","2","两个人能否用不同算式得到十二","Jo says ~six plus six~.","Kim says ~three times four~.","Both get twelve","Only Jo does","先分别算出结果，再回答两种表达能否相同。"]);
  install(["english.pep-five-upper-original-letters-compare","对照两封来信找出谁提到了家务","46-12","0","给提到家务的信件贴标签","~Amy~ wrote, \"I wash dishes.\"","Lee wrote, \"I read a book.\"","Amy's letter","Lee's letter","给肯定证据贴签，直接使用提到洗碗的那封信。"]);
  install(["english.beijing-six-lower-map-a-day-on-a-poster-to-a-weekday","对照英语宣传卡的日期和班级月历写活动日","46-13","2","合并活动名称和星期","Science fair · ~12 May~.","Class calendar · ~12 May, Fri~.","Fair on Friday","Fair on Monday","日期是两份材料的相同字段，借此把活动和星期接起来。"]);
  install(["english.build-a-park-card-from-dated-news-and-observed-evidence","用有日期的英语公告和观察证据制作自然场所卡","46-14","2","核对开放日和观察日","~5 May~ · South path now open.","~6 May~ · I saw ducks there.","Open 5, seen 6","Open 6, seen 5","公告说明开放，次日才记录亲见的鸭子。地点卡保留两个日期。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-search-recipe","为英文食谱项目选择能核对菜名、配料与做法的资料","46-15","1","查菜名、原料和做法","Review · \"I ~loved~ the salad.\"","~Pear salad~ · pears, nuts. Mix.","Pear salad. Mix.","Only a review","食谱列出菜名、材料和动作，评论只表达喜好。"]);
  install(["english.yilin-seven-upper-distinct-budget-compare","比较两份英文预算图时分清比例和实际数额","46-16","2","比较买书的实际金额","A · books ~25% of 80 yuan~.","B · books ~20% of 120 yuan~.","B spends more","A spends more","两份预算的总额不同，A 花 20 元，B 花 24 元。"]);
  install(["english.yilin-seven-upper-distinct-party-review","检查英语联欢会日程与宣传页是否一致","46-17","2","核查联欢会两份时间表","Programme · the play at ~two~.","Poster · the play at ~three~.","Times differ","Times match","同一节目出现两个不同的时间，先标出冲突再查来源。"]);
  install(["english.yilin-seven-upper-distinct-sport-research","给英文运动项目小调查选择能核实比赛经历的资料","46-18","1","确认谁参加过比赛","Pat ~plans~ to enter a race.","Result sheet · ~Jo finished~ fifth.","Jo took part","Pat won","已记录的完赛名次可以证明参加过，计划只说明意愿。"]);
  install(["english.compare-spending-reasons-and-what-each-plan-delays","从两份英语收支记录比较理财取舍及影响","46-19","2","谁将更多钱留下","A got 20 yuan and ~spent 17~.","B got 20 yuan and ~spent 12~.","B kept more","A kept more","相同收入下比较支出，再算出结余分别为 3 元和 8 元。"]);
  install(["english.sh8-space-use-a-biography-quotation-to-support-commitment-without-dating-an-award-from-it","按用途选英语人物引语并保留事件的独立日期来源","46-20","2","保留原话和活动日期","Lee: \"~It was hard~.\"","Race log · Lee finished on ~9 May~.","Hard, May 9","Easy, May 9","引语提供本人感受，日期需要回查独立记录。"]);
  install(["english.she-eight-lower-distinct-leaflet-news","给英语主题折页选取可核对出处的同类新闻实例","46-21","2","两则报道是否同属图书服务","~Town News~ · free books in June.","~School Post~ · book bus in May.","Both about books","Both in June","保留各自出处，分清共同主题和并不相同的时间。"]);
  install(["english.adapt-two-environmental-texts-to-a-local-condition","联系两份环保英语材料，为本地条件选择并调整做法","46-22","2","把节水办法调整到当地","Reuse collected ~rainwater~.","Here we have ~little rain~.","Adapt the idea","Rain is plentiful","做法有供水前提，本地降雨有限，不能直接照搬。"]);
  install(["english.bnu-nine-upper-trace-repeated-reports-to-one-source","沿英语资料注明的出处判断两篇报道能否互相印证","46-23","2","两份报道能否算两处独立来源","News A ~quotes the school~.","News B ~quotes News A~.","One source chain","Two witnesses","第二篇转引第一篇，追溯到的是同一来源。"]);
  install(["english.compare-building-proposals-by-use-and-site-constraints","按用途和场地条件比较两份英语建筑方案","46-24","2","给窄场地选建筑方案","Site width · ~six metres~.","Plan A · ~five~. Plan B · ~eight~.","A fits the width","B fits the width","在同一单位下核对宽度。仅凭宽度不能评价其他条件。"]);
  install(["english.compare-recollections-extract-shared-facts-and-check-disagreement","比较不同英语回忆时找共同事实和可核实的分歧","46-25","2","两个回忆同意哪一部分","I saw a ~boat~ on Monday.","I saw a ~boat~ on Tuesday.","Both saw a boat","Both say Monday","共同事实是看到船，日期还需独立核对。"]);
  install(["english.explain-what-an-interactive-history-display-models-and-documents","说明历史互动展示的史料来源与再现办法","46-26","2","说明场景的材料和再现办法","Source · a ~dated photograph~.","Display · a ~paper model~.","Model from photo","Original building","出处和再现方式分栏，模型并非历史建筑原物。"]);
  install(["english.selective-notes-citation-for-biography-or-artifact-report","为英语传记或器物报告选记可回查的来源信息","46-27","0","保留可回查的器物出处","Museum ~card 23~ · Blue bowl.","Someone mentioned ~a bowl~.","Museum card 23","No record needed","机构和编号帮助查回具体记录。"]);
  install(["english.verify-a-heritage-designation-by-its-list-and-authority","用英语核对遗产地身份、旅游评选及其来源","46-28","2","区分遗产名录和游客投票","~Register~ · Site A listed.","~Travel poll~ · Site B popular.","A listed, B popular","B officially listed","官方名单和游客喜好回答两个问题，不能只看票数。"]);
  install(["english.explain-what-a-nature-thought-experiment-can-show","读懂环保假想叙事提出的问题及其论证边界","47-0","E","假想/问题/范围","~Imagine~ no rain for a year.","~How~ would we share water?","It is ~a story~, not a forecast.","Dry town","假想用于提出问题，不能当作真实预测。"]);
  install(["english.subject-opinion-main-reason-and-example","区分学科偏好陈述、支持理由与课堂例子","47-1","E","偏好/理由/例子","I ~love~ science.","I can ~test my ideas~.","~Yesterday~ I tested paper boats.","Favourite subject","具体的纸船试验为能够检验想法这个理由提供例子。"]);
  install(["english.fltrp-eight-upper-distinct-curiosity-chain","在英语论证图表中对齐发明者的疑问和后续发现","47-2","E","疑问/尝试/发现","~Can~ we make it lighter?","We ~tried~ a paper frame.","It ~weighed less~.","A new frame","先找问题，再分别记录做了什么和看到了什么。"]);
  install(["english.jieli5a-subject-separate-a-reported-class-opinion-from-its-timetable","区分对老师或课堂的评价与课表事实","47-3","E","课表/老师评价/课堂感受","Class ~starts at eight~.","Mr Yu is ~patient~.","I ~enjoy~ the games.","Music class","时间能查课表，人物评价和个人感受要标清对象。"]);
  install(["english.structure-a-short-english-talk-around-a-question-evidence-and-action","围绕一个问题组织英语短讲的证据和结尾","47-4","E","问题/记录/结论","~Where~ can we read?","The hall has ~ten free seats~.","We ~could use~ the hall.","Reading space","空座记录能支持一个可行建议，不能说明只有这一种选择。"]);
  install(["english.she54-six-lower-distinct-speech-outline","把英文环保演讲中的事例放回提纲主体","47-5","E","开头/举例/号召","~How much~ do we throw away?","~For example~, we reuse bags.","~Join us~ this week!","Less waste","主体用实例支撑办法，结尾邀请听众参与。"]);
  install(["english.compare-the-criteria-different-story-characters-use-to-judge-one-person","用英文故事台词辨别不同人物评价同一对象的依据","47-6","E","共同对象/甲的依据/乙的依据","Both saw ~the old house~.","Jo liked ~the wide rooms~.","Bo disliked ~the dark stairs~.","Two visitors","评价同一对象的人可能关注不同的细节。"]);
  install(["english.complete-a-topic-outline-with-three-kinds-of-exercise-benefits","从英文运动说明中提取开头、分类分论点和结尾","47-7","E","开场/分类/结尾","~Let's explore~ races.","~Some~ are short, ~others~ long.","~Choose~ one and try it.","School races","some 和 others 提示分类，前后分别承担引入和收束。"]);
  install(["english.fltrp-seven-lower-distinct-explorer-comment","给英语旅行人物的评价匹配传记证据","47-8","E","人物评价/传记事实/评价依据","Lee was ~determined~.","She ~tried four times~.","She ~kept going~ after failure.","A traveller","次数属于记录，坚持是从反复行动中概括出的依据。"]);
  install(["english.fltrp-seven-lower-distinct-reason-tree","为英文观点图匹配分论点和支撑细节","47-9","E","主张/分论点/细节","Our park ~needs care~.","~One problem~ is litter.","We counted ~six cans~.","Park survey","具体数量支持垃圾问题，分论点再支撑总体主张。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-nomination-reason","为英语人物推荐信选择能支持获奖理由的事实","47-10","E","推荐/理由/事例","I ~nominate~ Mo.","Mo ~helps new pupils~.","Mo ~showed Jo the library~.","Award letter","带新同学参观图书馆是可以核实的具体行动。"]);
  install(["english.fltrp-wusi-seven-upper-distinct-opinion-reasons","为英文金钱观短文安排分论点和结论","47-11","E","一方面/另一方面/结论","~First~, save for later.","~Also~, meet today's needs.","~So~ plan for both.","Money choices","两个方面共同支撑兼顾当前和未来的结论。"]);
  install(["english.classify-a-speech-opening-hook-and-identify-the-call-to-action","在英语演讲里辨认开头方式和行动邀请","47-12","E","提问开头/说明/行动邀请","~Have you ever~ felt lost?","A map ~can help~.","~Come and draw~ one with us.","A school map","提问让听众回想经历，末句邀请行动。"]);
  install(["english.fltrp-eight-lower-distinct-change-draft","按英语改造自然写作框架分配背景、原理和展望","47-13","E","背景/原理/展望","The slope ~lost soil~.","Roots ~help hold~ soil.","We ~hope to see~ more green.","Green hills","区分已经观察到的情况、原理解释和希望发生的变化。"]);
  install(["english.quote-the-opposing-claim-fairly-and-answer-it-with-matching-evidence","准确复述对方的一项理由，再用对应证据作答","47-14","E","对方理由/我的证据/回答","You said it ~costs less~.","Both tickets ~cost five yuan~.","The prices ~match today~.","Ticket debate","先准确复述对方关心的价格，再用同一天的票价回应。"]);
  install(["english.score-one-debate-behaviour-from-an-observable-turn-rather-than-side-preference","按可见的辩论行为记录一项评价证据","47-15","E","评价项目/行为记录/判断","We checked ~listening~.","Jo ~repeated Ben's reason~.","Jo ~showed attention~.","Debate notes","评价倾听要记录看得见的复述行为，不能只凭印象。"]);
  install(["english.sh8-imagine-read-a-story-characters-analogy-without-upgrading-it-to-a-demonstration","读科幻人物的类比时区分论证用途和实际演示","47-16","E","类比/说明作用/未做的事","Think of a ~folded map~.","It ~helps explain~ the idea.","We ~did not test~ a machine.","A science fiction talk","类比帮助理解构想，没有提供实际机器试验的证据。"]);
  install(["english.sh8-learn-by-doing-edit-a-two-minute-speech-by-assigning-each-example-to-its-claim","用具体证据给两分钟英语演讲的论点排次序","47-17","E","第一点/第二点/收束","~First~, we saved ten sheets.","~Next~, we reused five boxes.","~Both~ actions cut waste.","A short speech","按顺序词放置两条证据，结尾回到共同目的。"]);
  install(["english.she54-eight-upper-distinct-age-slide","用英文演讲页中的年龄分组判断概括是否覆盖所有例子","47-18","E","较小组/较大组/共同结论","~Ages seven to nine~ drew signs.","~Teens~ wrote notes.","~Both groups~ made messages.","Age groups","只有能同时容纳标志和文字的概括才覆盖两组。"]);
  install(["english.she54-eight-upper-distinct-opinion-outline","按英语观点、理由和事例组织未来生活写作提纲","47-19","E","观点/理由/设想实例","Future homes ~may save energy~.","Rooms could ~use daylight~.","~For example~, roofs may open.","Future homes","设想中的例子用可能语气，不能登记成已经测得的效果。"]);
  install(["english.yilin-eight-lower-practice-tour-review","为英文虚拟参观评价配上具体操作证据","47-20","E","评价/操作/所得信息","The tour was ~useful~.","I ~turned~ the model.","I ~saw the back~.","Virtual tour","转动模型看见背面，是支撑评价的具体操作和结果。"]);
  install(["english.fltrp-wusi-nine-distinct-essay-positions","分辨英语正反论述中的两方观点和作者结论","47-21","E","正方/反方/作者结论","Some ~like the speed~.","Others ~worry about cost~.","~I would compare~ both.","A new bus","分别找支持和担心的理由，再定位作者本人选择。"]);
  install(["english.fltrp-wusi-nine-distinct-question-opening","让英文正反观点作文的引题问句统领后面的两面论据","47-22","E","引题/好处/顾虑","~Should~ we work in groups?","We ~share ideas~.","We ~may lose time~.","Group work","引题应同时容纳两面观点，不能预先排除顾虑。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-public-sport","在英文体育介绍中给大众参与观点匹配事例","47-23","E","主张/参与者/活动事例","Sports ~can include everyone~.","Our ~whole class~ joined.","We ~walked together~.","Sport for all","全班共同参与的实际活动可以支撑大众参与这一点。"]);
  install(["english.sflep-nine-upper-separate-a-payment-process-from-its-trade-offs","把英文支付说明中“怎样运作”和“利弊如何”分到两个并列部分","47-24","E","运作方式/便利/局限","Users ~tap a card~.","It ~saves time~.","Some shops ~do not accept it~.","Card payment","先讲怎样操作，再从时间和适用场所讨论利弊。"]);
  install(["english.sh9-better-me-keep-two-possible-contributors-distinct-in-an-english-explanation","分辨英文解释里并列的影响因素和作者结论","47-25","E","因素一/因素二/结论","~Light~ affects the picture.","~Distance~ matters too.","~Check both~ before a photo.","A clear picture","两项并列因素都影响效果，结论要兼顾二者。"]);
  install(["english.trace-a-short-written-argument-from-claim-to-evidence","在英语短议论中找出主张、理由和证据之间的联系","47-26","E","建议/理由/测量记录","We ~should add~ a bench.","Some pupils ~need a rest~.","~Six~ stood for ten minutes.","A school bench","最后一条记录为需求提供线索，建议仍可进一步征求意见。"]);
  install(["english.yilin-nine-upper-distinct-art-argument-scope","按英文艺术短文的分论点归类例证","47-27","E","颜色/线条/整体感受","The ~blue~ is deep.","~Curves~ cross the page.","The picture ~feels calm~.","An art note","把可见的色彩和线条分别记录，最后再说整体感受。"]);
  install(["english.yilin-nine-upper-distinct-masterpiece-evidence","用人物行动与结果论证英文短篇里愿望是否实现","47-28","E","愿望/行动/结果","Ana ~wanted to perform~.","She ~practised daily~.","She ~sang on stage~.","A wish comes true","练习是行动，真正上台的结果才说明愿望实现。"]);
  install(["english.polite-invitation-decline","在接受或婉拒邀请时回应核心安排","52-0","court","确认能否参加","Can you play ~at four~?","Sorry, I have class ~then~.","I can't come at four.","I will be there at four.","then 回指四点，时间冲突说明无法参加。"]);
  install(["english.jieli6a-write-an-invitation-that-leaves-a-choice-to-the-reader","英语邮件中把自己的计划写成请对方回应的邀请","52-1","note","把个人计划变成邀请","I plan to visit the museum.","I'd like to ~come too~.","Would you like to join me?","I will go by bus.","把同行的愿望写成可以回答的问题，对方就有机会作出回应。"]);
  install(["english.sflep-nine-upper-invite-an-audience-without-expecting-an-immediate-answer","用英语邀请观众看短剧并给对方留出核对安排的时间","52-2","note","留出查安排的时间","Come to our play ~next week~.","I need to ~check my calendar~.","Let me know tomorrow.","Answer right this minute.","对方需要核对安排，预留答复时间合适。"]);
  install(["english.fltrp-eight-upper-distinct-comfort-choice","用英语安慰同伴时给出可以拒绝的邀请","52-5","chat","给对方选择","I'm feeling ~sad~ today.","Would some ~quiet~ time help?","Join us if you like.","You must play with us.","if you like 把是否参加留给对方决定。"]);
  install(["english.jieli4-review2-keep-a-current-action-destination-and-invitation-in-order","分清前一格眼下的动作、后一格目的地和邀请答复","52-6","chat","接下来去哪里","I'm ~packing~. Off to the ~park~. Join me?","Yes, please!","The park. I can join.","Stay home to pack.","packing 是眼下的动作，去向由 off to 指明，末尾的 Yes 表示接受。"]);
  install(["english.food-offer-polite-choice","听懂食物邀请并说出接受的选择","52-7","food","听出接受的食物","Would you like fruit or ~bread~?","~Bread~, please.","Some bread, please.","Some fruit, please.","从回应里听出 bread，别把第一个提议当成已经接受的食物。"]);
  install(["english.guest-host-offer-thank-boundary","做客时辨认邀请、回应和致谢的次序","52-8","food","做客时下一句","May I have a ~cookie~, please?","Sure. ~Here you are~.","Thank you!","Would you like a cookie?","请求饼干并听到递给自己的话后，接着表达谢意。"]);
  install(["english.invite-partner-join-action","邀请同伴一起做事并回应","52-9","chat","如何答应同行","Let's ~draw together~.","I have my pencils ~ready~.","OK! Let's start.","I'd rather draw alone.","together 是一起做的邀请，表示愿意后接开始行动。"]);
  install(["english.pep-three-lower-distinct-polite-decline","在英文餐桌邀请中分别表达接受和婉拒","52-10","food","分别回应两种食物","Cake? ~No, thanks~.","Milk? ~Yes, please~.","Milk only.","Cake only.","婉拒对应蛋糕，接受对应牛奶，两个回应各有对象。"]);
  install(["english.beijing-five-upper-reply-about-going-and-self-care","分两步回答英语邀请中的参加意愿和自理能力","52-11","chat","能否自己出行","Will you come? Can you come ~alone~?","~Yes~, but I ~need help~ to get there.","Willing, but needs help.","Can come alone.","第一处问愿不愿意，第二处才问能否独自前往。"]);
  install(["english.jieli5a-food-match-a-menu-question-to-a-request-and-an-offer","在用餐对话中区分问偏好、发出邀请和请求菜品","52-12","food","辨认来客的请求","What would you ~like~?","~Could I have~ some rice?","A request for rice.","An offer of rice.","询问偏好后，来客用 Could I have 请求米饭。"]);
  install(["english.pep-five-upper-original-still-an-option","找出拒绝一个邀请以后仍可参加的活动","52-13","court","最后参加的活动","No football? How about ~chess~?","Great! I'll get the ~board~.","They will play chess.","They will play football.","拒绝足球后接受了下棋的建议，拿棋盘是后续线索。"]);
  install(["english.pep5b11-reply-p29","从邀请卡分栏找出回复要求","52-14","note","何时答复邀请","Our party is on ~Friday~.","Please reply ~by Tuesday~.","By Tuesday.","On Friday.","活动日和回复截止日用途不同，reply 后的时间才是答复要求。"]);
  install(["english.pep5b11-story-p45","从多次邀请中看出练习安排的变化","52-15","chat","哪天接受邀请","Can you come ~today~? Or ~tomorrow~?","I must practise today. ~Tomorrow~ is OK.","Tomorrow.","Today.","两次邀请时间不同。今天要练习，答复明确同意明天参加。"]);
  install(["english.yilin-5l-party-invite","核对生日邀请中的日期、来客与活动","52-16","note","核实来客和日期","It's my birthday on ~May third~.","~Ben~ will come to paint with me.","Ben paints on May 3.","Ben paints on March 5.","May 为五月，third 表示第三日，活动是一起画画。"]);
  install(["english.yilin-5l-two-replies","从两份邀请回复中找出各自理由","52-17","chat","甲为什么拒绝","I can't go. My ~cousin~ is here.","I can't either. I have a ~lesson~.","A family visit.","A lesson.","第一位说表亲来访，第二位才说要上课。"]);
  install(["english.yilin-5u-weekend-offer","从周末邀请中辨别接受、拒绝和另约时间","52-18","chat","是否另约时间","Are you free on ~Saturday~?","No. How about ~Sunday~?","Sunday is suggested.","Saturday is agreed.","拒绝周六之后提出周日，新时间仍需对方确认。"]);
  install(["english.match-phone-venue","从邀约和答复辨别看球方式","52-19","court","看球地点","Watch the match ~at the stadium~?","Let's watch it ~at home~ instead.","At home.","At the stadium.","instead 表示用在家观看替换原来的现场观看提议。"]);
  install(["english.shanghai6-interest-before-confirmation","分清愿意参加和已经确认出席","52-20","chat","是否已经确定出席","Will you ~come~ with us?","I'd love to. I must ~ask at home first~.","Interested, still checking.","Attendance confirmed.","受邀者先说意愿再补充条件，还须询问家人。"]);
  install(["english.write-a-greeting-card-fit-occasion-and-reader","仿照范例为一项学校活动写出得体祝愿或邀请","52-21","note","给毕业同伴的祝愿","Is tomorrow your ~last day~ here?","I'm leaving for a ~new school~.","Best wishes at your new school!","Be here for my lesson now!","祝愿与对方向新学校出发的情境相符。"]);
  install(["english.distinguish-helping-ability-possibility-and-inference-with-modals","在英语帮助情境中用 can、may 和 must 区分能力、可能和推断","54-0","sense","能做什么/据线索猜","I ~can~ carry this bag.","It ~must~ be heavy. Look at him!","有能力","很有把握的推断","can 说能力，must 根据表现作强推断。换成 may 就只保留可能。"]);
  install(["english.pep-six-upper-original-might-vs-found","用 might 区分推测和观察记录","54-1","sense","看见/猜测","The light ~is~ on.","She ~might~ be in.","灯亮着","她也许在家","灯亮是观察，might 标出推测。仅凭灯亮不能确认她在家。"]);
  install(["english.sflep-seven-upper-distinguish-can-for-possibility-in-design-notes","读英语设计说明时分清 can 表示可能出现的情况还是使用许可","54-2","sense","材料特性/老师发话","This paint ~can~ fade.","You ~can~ use my brush now.","可能褪色","得到许可","材料说明里的 can 解释可能情况，老师说话时是在准许使用。"]);
  install(["english.sflep-nine-lower-distinguish-must-inference-from-an-instruction","辨认英语现象解释中 must 表示的推断并与必须遵守的要求区分","54-3","sense","听叫声/读规定","It ~must~ be our cat. I hear her meow!","Visitors ~must~ sign in.","根据叫声推断","明确要求","第一句从迹象推测是谁，第二句告诉来访者必须怎样做。"]);
  install(["english.beijing-four-lower-read-both-parts-of-a-no-or-sign","读懂英文标牌上 No 同时管到的两个动作","54-6","sense","共用标牌/另一标牌","~No~ food or drinks.","~Drinks only~ here.","两样都不行","只许饮料","第一句的 No 同时管 food 和 drinks，第二句的 only 限定可以带的东西。"]);
  install(["english.pep4-community-distinguish-an-usual-action-from-a-place-possibility","分清英语句子报告常做的事还是提示可以做的事","54-7","sense","日记/提示牌","Tao ~walks~ here daily.","You ~can~ walk here.","实际习惯","可以做的事","daily 给出经常发生的事实，can 提供选择，不能推断已经走过。"]);
  install(["english.beijing-six-lower-tell-a-warning-about-wildlife-from-a-report","从英语动物保护提醒中分清眼前所见和可能的后果","54-8","sense","眼前情况/后续担忧","A bag ~is~ in the pond.","A duck ~may~ get stuck.","实际所见","可能后果","袋子在水中是眼前情况。may 没有说明鸭子已被困。"]);
  install(["english.distinguish-ability-and-permission-in-an-english-school-exchange","用 can 区分校园问答里的能力和许可","54-9","sense","表演本领/班级许可","I ~can~ play the violin.","You ~can~ leave now, class.","具备技能","获准离开","会拉琴说的是技能，第二句由老师给全班许可。"]);
  install(["english.fltrp-wusi-six-upper-distinct-can-uses","区分英文校园语境中 can 表达的能力与许可","54-10","sense","游泳测试/借物答复","Ann ~can~ swim 50 metres.","You ~can~ take my ruler.","做得到","同意借用","第一句给出能做到的距离，第二句由物主同意他人使用。"]);
  install(["english.jieli6a-distinguish-tourist-options-from-actual-festival-activities","英文景点介绍中的 can 和游记里的实做活动","54-11","sense","景点介绍/我的游记","You ~can~ see a show here.","We ~saw~ a show yesterday.","可选体验","实际经历","介绍只说有这种体验，游记中的过去式和 yesterday 才说明实际经历。"]);
  install(["english.read-a-must-see-as-a-reviewers-recommendation","读懂英语游记标题 a must-see 的推荐意味","54-12","sense","游记标题/入场规定","The castle is a ~must-see~.","You ~must~ show a ticket.","值得看","必须出示","a must-see 是强烈推荐的对象，入场条款中的 must 明确要求出示票。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-can-meaning","从英语校园语境区分 can 表示能力与许可","54-14","sense","还在学习/场馆限制","I ~can't~ swim yet.","You ~can't~ enter without a pass.","尚未学会","条件不允许","yet 帮助定位暂时不会的本领，without a pass 给出准入条件。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-fact-potential","读英语科技结语时区分潜在好处与尚待解决的问题","54-15","sense","技术前景/目前不足","It ~might~ help later.","It ~still needs~ testing.","潜在作用","未解决事项","might 保留未来的可能，still needs 指出仍待完成的测试。"]);
  install(["english.she54-seven-upper-distinct-gift-qualifier","理解礼物交流中的 may 和 not necessarily 并避免绝对化转述","54-16","sense","礼物偏好/限定范围","Some people ~may~ like flowers.","The priciest is ~not necessarily~ best.","部分人可能喜欢","贵未必最好","may 和 not necessarily 都保留其他可能，不能转述成人人喜欢或越贵越好。"]);
  install(["english.weather-report-preserve-uncertainty-time-and-location","在转述英语预报时保留可能性和时空范围","54-17","sense","分区预报/错误转述","It ~may~ rain out west after four.","It ~will~ rain everywhere all day.","有时间和地点限制","扩大范围并改为肯定","原话只说四点后西边有可能下雨，第二句同时改变了时间、地点和语气。"]);
  install(["english.fltrp-eight-lower-distinct-must-reply","回应 Must I 时分清解除要求和明确禁止","54-19","sense","可以不做/不许做","No, you ~needn't~ go.","You ~mustn't~ go.","解除要求","禁止前往","Must I 的否定回答可用 needn't，表示没必要去。mustn't 表示不许去。"]);
  install(["english.preserve-probability-when-reporting-an-inferred-interview-setting","转述采访场景时保留 probably 的推测程度","54-20","sense","采访原话/过度转述","He will ~probably~ come.","He will ~definitely~ come.","很有可能","一定会来","去掉或替换 probably 会改变把握程度，转述采访应保留原话的余地。"]);
  install(["english.should-could-advice-and-available-option","用 should 和 could 区分直接建议与可选办法","54-22","sense","明确建议/可选办法","You ~should~ take a break.","You ~could~ try a short walk.","建议休息","提供选项","这里 should 直接给出建议，could 把散步作为可以考虑的办法。"]);
  install(["english.sh9-great-keep-a-speakers-certainty-or-feeling-separate-from-the-embedded-claim","在形容词句中保留说话人情绪或确信的范围","54-23","sense","个人感受/个人判断","I am ~glad~ he called.","I am ~sure~ he will call.","说话人很高兴","说话人有把握","glad 说明自己的情感，sure 表明说话人的确信程度。两句都以 I 为范围。"]);
  install(["english.discourse-signal-contrast","用转折连接词定位观点变化","60-0","down","but/我的看法","I ~loved~ the plan at first.","But now it seems ~too costly~.","The writer has doubts now.","The writer still loves it.","but 后面的费用顾虑改变了原来的肯定态度。"]);
  install(["english.good-read-keep-a-negative-outcome-and-a-positive-review-in-one-concession","用英语让步句同时保留不利情节和正向读后评价","60-1","up","although/推荐理由","Although the ending is ~sad~,","I ~recommend~ this story of friendship.","Sad ending, worth reading.","Sad ending, avoid the book.","悲伤的结尾保留在让步部分，主句仍然推荐这本写友谊的书。"]);
  install(["english.bnu-nine-upper-link-a-first-success-to-a-later-artistic-aim","沿英文舞蹈经历区分动作练成的转折与后来理解的艺术意义","60-2","turn","but/舞蹈经历","I could finally ~do the turn~.","But later I learnt to ~show joy~.","Skill first, expression later.","Joy first, skill later.","成功转身是技术突破，后来才学会用动作表达情感。"]);
  install(["english.yilin-6u-robot-surprise","用外出前的期待和回家后的发现读懂转折","60-3","down","but/机器人","I expected a ~clean room~.","But I came home to a ~mess~.","The result fell short.","The robot met the goal.","先核对出门前的期待，再核对回家后的实况。两处形成反差。"]);
  install(["english.pep-four-upper-original-still-happy","借 but 和 still 对照故事中的结果与心情","60-4","up","still/制作体验","My plate ~isn't round~.","I ~still like~ it.","An uneven plate I like.","A round plate I dislike.","形状不圆是作品结果，仍然喜欢是作者的心情。"]);
  install(["english.fltrp-wusi-six-upper-distinct-contrast","用英文 but 连接相同背景下的不同情况","60-5","turn","but/两位姐妹","Kim ~likes~ chess,","but her sister ~doesn't~.","They feel differently.","They both like chess.","but 后省略 like chess，结合 doesn't 可还原姐妹二人的不同喜好。"]);
  install(["english.fltrp-seven-lower-distinct-team-spirit","用英语比分转折解释队伍精神和球迷褒奖","60-6","up","yet/比赛精神","Our team ~lost~.","Yet they ~chased every ball~ to the end.","The fans admired their effort.","The fans saw a win.","输球是结果，追到最后体现坚持。赞赏拼搏并不表示比赛赢了。"]);
  install(["english.fltrp-seven-lower-reading-turning-point","用英语把体育比赛的转折动作接到收获上","60-7","up","instead/赛场选择","Kai couldn't ~shoot~.","Instead, he ~passed~. Jo scored.","A pass helped the team.","Kai scored alone.","转折动作是传球，接下来由队友得分。两件事的行动者不同。"]);
  install(["english.fltrp-eight-upper-distinct-looks-turn","用英语解释看待外貌的转折发生在什么时候","60-8","turn","but/外貌看法","At ten I ~hated~ my curls.","But at twelve I ~liked~ them.","Her view changed by twelve.","We know why she changed.","年龄和态度交代了，材料并没有说明变化的原因。"]);
  install(["english.fltrp-wusi-eight-upper-distinct-even-so","读懂英语 even so 承接困难后引出的意外进展","60-9","up","even so/识别建筑","I had ~only one photo~.","Even so, I ~found~ the tower.","Little evidence, success.","No photo, no success.","even so 承接只有一张照片的困难，引出仍然找到塔的进展。"]);
  install(["english.fltrp-wusi-eight-upper-distinct-legend-time","根据英语传说中的转折和时间词解释节日相会","60-10","up","but/节日传说","They lived ~far apart~.","But ~each autumn~ the two met.","A meeting every autumn.","A single meeting in spring.","but 后的 each autumn 说明相会按年重复。"]);
  install(["english.fltrp-wusi-eight-upper-distinct-material-contrast","解释英语艺术说明中作品效果与原料之间的反差","60-11","up","yet/材料与成品","The paper looked ~plain~.","Yet the finished birds were ~wonderful~.","Simple paper, striking art.","Rare paper, ordinary birds.","前句写材料，后句写作品。plain 和 wonderful 不能交换对象。"]);
  install(["english.ljpep-eight-upper-distinct-balanced-view","从英语爱好短文的转折段读出作者对时间分配的看法","60-12","turn","however/安排时间","I ~enjoy~ drawing online.","However, I ~make time~ for walks too.","Keep both activities.","Stop drawing online.","however 补充时间安排上的限制，肯定画画和留时间散步都要保留。"]);
  install(["english.sflep-eight-upper-write-a-diary-turn-through-physical-reactions","用两处身体反应在英文日记里写出情绪转折","60-13","up","then/上台日记","My hands ~shook~ on stage.","Then I saw Mum. My voice ~steadied~.","Nervous, then calmer.","Calm, then nervous.","手发抖和声音变稳是两处身体线索。看见妈妈是变化之间的事件。"]);
  install(["english.yilin-eight-lower-concession","读 I see your point 后的让步与保留意见","60-14","turn","but/讨论方案","I ~see your point~,","but I ~prefer another plan~.","Understands, still disagrees.","Agrees to the plan.","理解对方的理由和接受对方的方案是两件事。"]);
  install(["english.fltrp-nine-upper-distinct-thought-experiment","追踪英文环境假想结尾从设想到现实建议的转折","60-15","turn","so/环境建议","Without care, ~no one might visit~.","So ~stay on the marked path~.","A possible future and advice.","No one has ever visited.","设想中的后果尚未发生，末句是现在可以执行的建议。"]);
  install(["english.fltrp-wusi-nine-distinct-despite-challenge","用英文让步句并置运动员面临的困难与坚持的选择","60-16","up","although/运动经历","Although she ~missed round one~,","she ~kept practising~.","Missed a round, kept going.","Stopped after round one.","让步句交代错过首轮，主句保留继续练习的选择。"]);
  install(["english.fltrp-wusi-nine-distinct-ups-downs","结合英文经历中的转折理解 ups and downs","60-17","turn","but/经历起伏","Some days were ~easy~,","but others were ~hard~.","Both ups and downs.","Only good times.","easy 和 hard 分别支持经历中的顺利和困难两面。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-testimony","在英文戏剧转折中找到改变判断的新证词","60-18","turn","but/新证词","I thought Lee ~ran away~.","But Jo said Lee ~went for help~.","Jo offers another reason.","Jo saw Lee quit.","新证词改变了对离开原因的解释，不能只根据离开就断定放弃。"]);
  install(["english.pep-nine-upper-distinct-music-agree-pivot","从英文乐评对话辨认先认同再改谈个人偏好的转折","60-19","turn","but/个人偏好","I agree the flute ~sounds lovely~,","but I ~prefer the piano~.","Likes both, prefers piano.","The flute is the favourite.","先肯定长笛的声音，再说自己的首选，注意 prefer 的对象。"]);
  install(["english.sh9-leisure-write-a-concession-caption-with-the-result-as-its-main-point","根据视频卡片用让步句突出实际结果","60-20","up","though/现场记录","Though it was ~crowded~,","we ~found seats~.","A crowd, yet seats for us.","A crowd caused a late ticket.","拥挤和仍找到座位构成让步反差。材料没有提供购票时间。"]);
  install(["english.yilin-nine-upper-distinct-life-beyond-the-screen","用英文传记里的转折句辨别成就领域的变化","60-21","turn","but/影响范围","He was ~famous on stage~.","But he also ~taught children~ in town.","From performing to teaching.","He only gave concerts.","第二句把影响范围从舞台扩展到社区教学。"]);
  install(["english.match-apostrophe-position-to-one-or-more-owners","用撇号位置读写一位和多位所属者","61-0","book","课本属于谁/一个女孩/几个女孩","It is the _ book.","It is the _ book.","girl's","girls'","单数 girl 后加撇号和 s，复数 girls 已经以 s 结束，撇号放在末尾。"]);
  install(["english.possessive-before-noun","区分名词前的所属词与可单独使用的物主代词","61-1","work","我说的是同一个包/带名词/省去名词","This is _ bag.","This bag is _.","my","mine","名词前用 my，单独替代 my bag 用 mine。"]);
  install(["english.joint-or-separate-ownership-in-family-labels","区分英语家庭标牌中的共有与分别所有","61-2","people","家庭标牌/共用一间/各有一间","This is _ room.","These are _ rooms.","Jo and Ben's","Jo's and Ben's","共有时只在最后的人名上加所有格。各有一间时两个姓名分别标记所有格。"]);
  install(["english.pep5b11-whose-p54","从所有者姓名推断下一句的物主代词","61-3","book","这是谁的书/女孩 May/男孩 Leo","It is _.","It is _.","hers","his","用 hers 代替 May's book，用 his 代替 Leo's book。"]);
  install(["english.fltrp-eight-lower-distinct-mind-pronoun","在 make up one's mind 中核对物主代词与决定内容","61-4","people","决定再试一次/两人自述/他人转述","We made up _ minds.","They made up _ minds.","our","their","make up one's mind 中表示所属的词要随主语改变。两人各自作决定时用 minds。"]);
  install(["english.identify-found-item-and-verify-its-owner","用英语失物信息核对物件与失主","61-5","work","找有星形标记的蓝包/失主自述/同伴转述","The blue bag with a star is _.","It belongs to Jo. It is _.","mine","Jo's","失主自己说 mine，旁人用 Jo's。要一起核对颜色、物名和特殊标记。"]);
  install(["english.whose-object-match-owner-label","用 Whose 和所属表达寻找玩具主人","61-6","sport","玩具火车属于 Bo/提问/回答","_ toy train is this?","It's _.","Whose","Bo's","Whose 询问物主，回答用 Bo's 替代 Bo's toy train。"]);
  install(["english.jieli4-watch-switch-my-to-a-name-when-a-new-speaker-reports-the-owner","换说话人时保留原来的主人和原物品","61-7","work","绿围巾属于 Lin/Lin 自述/Nam 转述","This is _ scarf.","This is _ scarf.","my","Lin's","换说话人时，my 的指向会变。Nam 要说 Lin's 才仍指原来的围巾。"]);
  install(["english.pep-four-upper-original-pack-mine","从整理行李的对话判断 mine 指谁的衣物","61-8","work","蓝外套属于 Bei/Bei 说/同伴说","The blue one is _.","The blue one is _.","mine","Bei's","mine 指当前说话人，one 代替 coat。换说话人后需要重新标清物主。"]);
  install(["english.jieli5a-rev-keep-subject-pronouns-and-favorite-things-on-the-same-friend-card","对照两张朋友卡核对 Her、His 与科目归属","61-9","book","课表上的课/Aya 女孩/Bo 男孩","_ art class is on Tuesday.","_ science class is on Monday.","Her","His","先对准姓名和课表，再选择 Her 或 His。不能对调二人的课。"]);
  install(["english.jieli5b-combined-of-our-and-parent-in-a-family-caption","用 of 写合影内容，用 our 标共同所属，用 parent 确认家庭角色","61-10","people","照片中的人是 Lin 的家长/合影内容/大家共有","A photo _ Lin's parent.","This is _ photo.","of","our","of 指照片拍了谁。our 指这张照片归我们所有。parent 表示一位家长。"]);
  install(["english.pep5b11-collective-p48","识别作品展里个人与集体的归属","61-11","book","画展上的两幅画/小组作品/Jo 的画","We all drew this. It is _.","Jo drew that. It is _.","ours","Jo's","小组共同拥有的作品用 ours，个人作品可用人名所有格。"]);
  install(["english.pep5b11-collective-p69","把复习表中的两列物主形式放回句子","61-12","work","你带来的背包/背包在后/背包已提","Is it _ backpack?","Is it _?","your","yours","your 后需要被修饰的名词。yours 能独立代替整个所属短语。"]);
  install(["english.pep5b11-owner-p46","在画作交流中判断 yours 与 mine 的指向","61-13","book","画作问答/问对方/自己回答","Is this painting _?","Yes, it's _.","yours","mine","提问者说 yours 指听话人。对方回答 mine 指自己。两处可以是同一人。"]);
  install(["english.pep5b11-owner-p49","从有名词的所属短语换成独立代词","61-14","sport","我们共用的球/保留球名/省略球名","This is _ ball.","The ball is _.","our","ours","our ball 可整体换成 ours。替换后不再重复 ball。"]);
  install(["english.fltrp-seven-upper-distinct-possessive-slot","根据英语名词是否出现选用两类物主代词","61-15","work","她的书包/名词出现/独立作答","It is _ bag.","It is _.","her","hers","此处 her 修饰 bag，hers 可以直接跟在 is 后面表示所属。"]);
  install(["english.pep-seven-lower-distinct-found-clues","在英语运动用品对话里根据物主线索修改猜测","61-16","sport","蓝球上的名签是 Max/先问你/核对名签","Is this ball _?","No, it is _.","yours","Max's","问句是猜测，最后由蓝球上的名字修正物主。"]);
  install(["english.pep-seven-lower-distinct-pronoun-short","用英语物主代词避免重复物品名称","61-17","book","同学们的书/原短语/代替短语","These are _ books.","Those books are _.","their","theirs","theirs 可替代 their books，避免重复书名。"]);
  install(["english.pep-seven-upper-distinct-plural-owner","看英语所有格的撇号位置区分一人和多人","61-18","people","教室门牌/一位教师/多位教师","This is the _ room.","This is the _ room.","teacher's","teachers'","单数教师在 teacher 后加 's，复数 teachers 后只加撇号。"]);
  install(["english.sflep-seven-upper-mark-time-possessives-for-one-or-several-units","给英语旅行时长短语标出单个时间单位和多个单位的所有格","61-19","clock","步行时长/一个小时/两个小时","It is an _ walk.","It is two _ walk.","hour's","hours'","一个时间单位用 hour's，两个用复数 hours 后加撇号。"]);
  install(["english.she54-seven-upper-distinct-job-possessives","按名词是否出现选择职业介绍中的英语所属形式","61-20","work","他们的工作/职业名称前/独立所属","Teaching is _ job.","This job is _.","their","theirs","their 修饰职业名词 job，theirs 在这里作表语。"]);
  install(["english.yilin-seven-lower-distinct-possessive-slot","区分英语物主代词能否单独作表语","61-21","work","我的外套/修饰名词/独立表语","It is _ coat.","It is _.","my","mine","my 后面接名词，mine 可以单独作表语，指 my coat。"]);
  install(["english.read-learning-tool-instruction","从简短课堂指令中识别工具和动作","63-0","draw","画线/工具","Pick up a ~ruler~.","Draw a ~straight line~.","Use the ruler.","Draw a wave.","ruler 是直尺，straight line 说明画出的线要直。"]);
  install(["english.kepu8-money-track-if-trigger-across-a-plan-option-and-direction","沿英语 if 条件链分别读出计划、可选行动和指令","63-1","work","核对必做事项/条件","If you have a model, you ~may~ join.","~Bring~ a label.","Take a label.","Leave the label behind.","满足条件后可以参加，携带标签是另给的行动指令。"]);
  install(["english.jieli5b-review-rebuild-a-negative-instruction-separately-from-time-marked-questions","把否定指令和带时间的行动问句还原为不同句式","63-2","voice","停止动作/否定词","~Don't~ move.","Did you move ~just now~?","Stay still.","Move now.","第一句是当下的禁止指令，第二句核对刚才的动作。"]);
  install(["english.fj6b-task-p81","区分课堂问候和操作指令","63-3","book","听课堂用语/问候后面的动词","~Good morning~, class.","~Open~ your books.","Open the book.","Just say hello.","问候和操作分开听。第二句才要求打开书。"]);
  install(["english.pep-four-lower-original-rule-after-change","情境变化后重新判断该听哪条指令","63-4","voice","跟随新口令/先后","Stop ~reading~.","It's time to ~sing~.","Start singing.","Keep reading.","情境已经改变，stop 把旧活动停下，新指令明确下一步。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-negative-modal","在英文参观告示中区分禁止行为与不推荐行为","63-5","rule","找明确禁止项/用词强弱","You ~must not~ touch the art.","You ~shouldn't~ bring food.","Do not touch the art.","Food is strictly banned.","must not 是明确禁止，shouldn't 在这里表示不建议。"]);
  install(["english.build-a-sourced-health-poster-around-a-specific-action","为英语健康海报核对风险来源、场所规则和目标行动","63-6","rule","执行场所规则/入口标牌","The floor is ~wet~.","Please ~use the other door~.","Take the other entrance.","Walk across the wet floor.","第一句只说明现场情况，第二句才写出应改走的入口。"]);
  install(["english.beijing-three-upper-follow-a-two-object-colouring-request","按两条英文涂色指令把颜色给对物品","63-7","paint","给色块涂色/左右","Colour the ~left~ box red.","Colour the ~right~ box blue.","Red, then blue.","Blue, then red.","红色配左格，蓝色配右格。按位置和颜色两项核对。"]);
  install(["english.copy-short-instruction-word-space-period","抄写短英语指令时保留词间空格和句末符号","63-8","book","抄写一句话/空格和句点","Copy this: ~Open the book~.","Use ~spaces~ and a full stop.","Open the book.","Openthebook","保留三个词之间的空格和句末的点，才能看清词的边界。"]);
  install(["english.garden-sign-symbol-and-action","结合花园英文标牌和图标决定行动","63-9","plant","花园标牌/否定","Look at the ~flowers~.","~Don't pick~ them.","Leave the flowers there.","Pick one flower.","them 指花。看花和摘花是两个动作，后一个被禁止。"]);
  install(["english.pep-three-upper-imitate","分清英语模仿口令中要做的动作和模仿的动物","63-10","animal","模仿动作/动作与动物","Watch the ~duck~.","~Walk~ like it.","Walk like a duck.","Fly like a bird.","duck 指模仿对象，walk 指要执行的动作。"]);
  install(["english.pep-three-upper-reverse-count","辨认英语跳绳口令里的顺数和倒数","63-11","count","听辨倒数/顺序","~Five~, four, three.","Two, ~one~. Go!","Count down.","Count up.","从五到一是倒数，跳动的圆点跟随这个顺序。"]);
  install(["english.yilin3-separate-a-fruit-trick-count-in-from-its-shown-quantity","从英语戏法对话分清数拍口令和展示件数","63-12","work","分清拍数与物品/名词","One, two, ~three~. Look!","I have ~two cards~.","Show two cards.","Show three cards.","第一句数到三是节拍，第二句的 two 才说明卡片件数。"]);
  install(["english.beijing-four-lower-match-a-positive-or-negative-game-instruction-to-the-right-scene","按英语运动会口令里的动作和位置给场景编号","63-13","play","到位再开始/地点","Go to ~line two~.","Wait, then ~run~.","Line two, then run.","Run to line one.","two 修饰 line。按口令先到第二条线，再等待开跑。"]);
  install(["english.match-a-washing-action-to-a-body-part","按英语动作提示找准清洁的身体部位","63-14","people","辨认动作部位/身体部位","Point to your ~hands~.","~Wash~ them, please.","Wash your hands.","Wash your face.","them 回指第一步指过的双手。"]);
  install(["english.pep-four-lower-original-utensil-quantity","按请求递对餐具及数量","63-15","meal","递出餐具/数量","Please bring some ~spoons~.","We need ~three~.","Bring three spoons.","Bring two forks.","先记餐具种类，再用后续的数量补全请求。"]);
  install(["english.pep4-family-distinguish-a-stated-rule-from-the-observation-behind-an-immediate-warning","从印刷对话分清家庭规则和引发本次提醒的观察","63-16","night","找出家规/本次观察","The light is ~still on~.","Always ~turn it off~ when you leave.","Turn it off before leaving.","Always keep it on.","第一句是本次观察，第二句的 always 标出离开时的一贯要求。"]);
  install(["english.jieli5b-review-distinguish-a-prompt-to-answer-from-scrambled-words-to-unpack","根据指令分辨要回答问题还是用词卡重排句子","63-17","book","完成词卡任务/任务动词","Don't ~answer~ the question.","~Put the words in order~.","Arrange the words.","Write your answer.","要求重排词卡成句，不能把它改做答题。"]);
  install(["english.fj6b-body-p18","听清对话中的动作指令","63-18","work","执行最后一步/动作次序","Pick up the ~blue card~.","~Give it to Jo~.","Pass the blue card to Jo.","Keep the card.","it 指刚拿起的蓝卡。拿起只是第一步，还要交给 Jo。"]);
  install(["english.sflep-seven-lower-match-a-landscape-shot-to-its-voice-over","给英语自然景观短片分开写镜头指令和解说词","63-19","screen","选择镜头动作/镜头与解说","~Zoom in~ on the lake.","Say, “The water is ~clear~.”","Move in on the lake.","Say the camera direction.","第一句给拍摄者，第二句的引语才是面向观众的解说。"]);
  install(["english.yilin-eight-upper-distinct-glue-roles","区分英文手作词汇中物品名称与动作指令","63-20","work","按手作指令操作/名词与动词","Here is a ~sheet of paper~.","~Fold~ it once.","Fold the sheet once.","Just name the paper.","paper 指材料，fold 才是要对纸完成的动作。"]);
  install(["english.beijing-four-upper-keep-the-filling-change-the-drink","在英语点餐中只替换缺货的一项","67-0","food","Jo/替换后","No ~rice~. How about bread?","~Bread~ is fine. Keep the fish.","Bread and fish","Rice and fish","米饭缺货，获同意后只替换成面包。鱼保留。"]);
  install(["english.pep-three-lower-distinct-breakfast-chain","接续英文早餐点单时保留原来的食物并添一项","67-1","food","Ann/追加项","Eggs and toast, please.","And some ~soup~ too.","Soup","More eggs","too 提示新增，原来的蛋和吐司还在。"]);
  install(["english.jieli4-food-build-an-order-for-one-person-from-their-spoken-request","点餐时把服务员的问候和每个人自己点的东西分清","67-2","food","Max/本人点单","Welcome! I'm ~Eva~.","I'm ~Max~. Tea, please.","Tea","Welcome","Eva 先问候，点单的是 Max，问候语不登记为商品。"]);
  install(["english.jieli4-food-confirm-which-flavour-a-customer-agreed-to-before-serving","从笼统的饮品请求追问到对方同意的具体口味","67-3","food","Sue/果汁口味","Would you like ~orange~ juice?","No. ~Pear~ juice, please.","Pear juice","Orange juice","橙汁是提议，最终明确选择的是梨汁。"]);
  install(["english.pep-four-lower-original-final-purchase","从试选和最终决定中找出实际购买数量","67-4","shop","Bo/购买数量","I ~like~ these shoes.","I'll buy ~two pairs~ of socks.","Two pairs of socks","Two pairs of shoes","喜欢鞋子和决定购买两双袜子不同，注意词组 two pairs。"]);
  install(["english.pep-four-lower-original-fit-change","从 too long 判断需要怎样更换衣物","67-5","shop","Kai/更换要求","This coat is ~too long~.","May I try a ~shorter~ one?","Shorter coat","Longer coat","too long 表示过长，换货应朝缩短的方向。"]);
  install(["english.pep-four-lower-original-plural-price","把 How much are they 和对应商品的标价配对","67-6","shop","Meg/商品标价","How much are the ~sunglasses~?","~Ten~. The hat is six.","Ten","Six","复数商品是太阳镜，帽子的价格另记。"]);
  install(["english.beijing-five-lower-distinguish-a-market-compliment-from-a-decision","分清英语集市上的称赞、想买和明确选定","67-7","shop","Lee/确定购买","I like the ~red~ one.","I'll ~buy~ the blue one.","Blue","Red","like 只表喜好，buy 对应最后选择。"]);
  install(["english.beijing-five-lower-separate-shopping-needs-from-a-wish-listening-for-why","从英语购物理由辨认现在的需要和单纯的喜欢","67-8","shop","Mia/眼下需要","The toy looks ~nice~.","I ~need~ a schoolbag today.","Schoolbag","Toy","nice 是评价，need 和 today 一同标明当前需要。"]);
  install(["english.jieli5a-food-record-a-request-and-a-reply-as-separate-order-states","检查点单追加项是否获同意，再决定写入哪里","67-9","food","Jim/可供应项目","Rice and fish? ~Yes~.","Tea? Sorry, ~no tea~ today.","Rice and fish","Fish and tea","确认提供的饭和鱼可保留。茶虽被问到却缺货。"]);
  install(["english.jieli5a-rev2-distinguish-permission-to-order-from-the-specific-food-choice","先确认可以点食物，再记录具体想要哪项","67-10","food","Amy/具体选择","What would you ~like~?","Some ~noodles~, please.","Noodles","Any food","询问时不限定食物，答话才给出具体项目。"]);
  install(["english.listen-to-an-english-food-order-and-keep-the-final-items","听英文点餐并记录最后确认的食物和饮品","67-11","food","Kim/最后订单","A ~cake~, please. With milk?","~Water~ instead of milk.","Cake and water","Cake and milk","instead of 只替换饮料，蛋糕仍保留。"]);
  install(["english.yilin-5u-smart-list","用购物清单检验临时看中的东西是否合用","67-12","shop","Ray/照清单核对","The list says ~blue pens~.","These red pens are ~cheap~.","Blue pens","Red pens","便宜不能替代清单中的颜色条件。"]);
  install(["english.pep-six-upper-original-goods-or-services","分清买到一件物品和付费请人做事","67-13","shop","Pat/付费内容","Did you ~buy~ a bike?","No. I paid to ~fix~ mine.","A repair","A new bike","付钱修原来的车属于服务，没有购入新车。"]);
  install(["english.pep-six-upper-original-later-goal","把以后想买的东西和眼下需要分开","67-14","shop","Jo/本次购买","I'll get a lamp ~next month~.","I need a ~ruler today~.","Ruler","Lamp","时间短语把未来购买和眼下需要分开。"]);
  install(["english.assign-an-english-food-request-to-a-person-and-the-correct-column","在不同人和食品饮品之间核对英文订单","67-15","food","Ben/按人核对","~Sue~ asked for milk.","~Ben~ wants water.","Water","Milk","姓名和饮品要成对登记，不能因为先听到 milk 就记到 Ben 名下。"]);
  install(["english.pep-seven-lower-distinct-changed-order","追踪英语点餐文字稿中备选和最后点定的食物","67-16","food","May/最终菜品","Soup ~or~ salad?","I'll have the ~salad~.","Salad","Soup","or 引出备选方案，答复只选沙拉。"]);
  install(["english.pep-seven-lower-distinct-menu-or-price","依据用餐英语词条判断顾客要菜单还是要结账","67-17","food","Tom/服务请求","Are you ~ready to order~?","We've eaten. The ~bill~, please.","Bill","Menu","已经吃过，bill 表示请求结账。点菜前才需要菜单。"]);
  install(["english.kepu8-lower-shopping-list-priorities","听力文字里购物前清单的用途","67-18","shop","Ali/出门前","Make a ~list~ first.","Then check ~what we need~.","List what to buy","Buy everything","清单帮助核对实际需求，不能理解为货架上的东西都要买。"]);
  install(["english.bnu-nine-upper-match-a-spenders-priority-to-the-price-unit","给英语消费对话中的两位说话人分别记下比价单位和选择","67-19","shop","Ivy/比价单位","Jo compares prices ~per bag~.","Ivy checks the price ~per kilo~.","Per kilo","Per bag","两人的比价单位不同。Ivy 以千克为单位。"]);
  install(["english.sh9-food-separate-what-a-speaker-orders-from-their-stated-reason-or-later-plan","按发言人区分已点餐、个人理由和之后的打算","67-20","food","Lee/已经点下","I've ordered ~soup~.","~Later~ I'll have tea.","Soup","Tea","已点的汤与稍后打算喝的茶分开记录。"]);
  return labs;
})();
