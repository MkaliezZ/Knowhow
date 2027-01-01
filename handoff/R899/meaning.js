// One visual observation and the original matching exercise share the same board.
const meaning899Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 meaning899');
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
  const rightRail=(index,step,y,h)=>l(159,y,159,y+h,slate,3)+grip(159,y+h*step,index,h,true);
  const switchWord=(i,v,y,label,options,yes,show)=>part(i,tap(i,1-v,
    roundBox(4,y,172,38,show?tint(true,yes):ivory,show?edge(true,yes):ochre)+
    block(90,y+19,options[v],150,false,ink,13)+d(v?169:11,y+19,4,show?edge(true,yes):jade)));
  function route({k,tag:kind,s1,s2,good,miss,why,opts,order}){
    const names=kind.split('/').slice(0,2),messages=[s1,s2];
    return {controls:[C('场景',names,k%2),R('连到右侧',1,2,1+Math.floor(k/3)%2,'行'),C('查看',['当前路径','两条都看','标出条件'])],
      prompt:'读两条规则，点左边情境，纵向拖动金色接点连到相应结果。展开两条路径复查。',action:'沿线检查',
      render([i,v,h],show){
        const j=v-1,ok=i===(j===order?0:1),tone=edge(show,ok);
        const connect=(a,z,c,w)=>p('M69 '+(120+52*a)+'C93 '+(120+52*a)+' 87 '+(120+52*z)+' 112 '+(120+52*z),'none',c,w);
        const source=part(2,r(2,x=>tap(2,(h+1)%3,record(4,3+44*x,172,42,messages[x],h===2||show,h===2&&x===i)))+
          (h?connect(1-i,1-j,slate,2.3):'')+(h===2?l(25,90,152,90,teal,3):''));
        const left=part(0,r(2,z=>row(0,z,3,96+z*52,70,46,names[z],i===z)));
        const right=part(1,r(2,z=>row(1,z+1,108,96+z*52,69,46,opts[z],j===z,show,ok))+
          grip(90,120+j*52,1,52,true));
        return [source+connect(i,j,tone,3.6)+left+right,plain(messages[i]),
          names[i]+' → '+opts[j]+(h?'  /  '+names[1-i]+' → '+opts[1-j]:''),
          (ok?'条件符合。':'调换两个结果再看。')+names[i]+' → '+[good,miss][i]+'。'+why,
          ['只显示当前连接。','两条连接互相对应。','高亮原文的条件词。'][h]];
      }};
  }
  function conversation({k,tag:topic,s1,s2,why,good,opts,order}){
    return {replay:[s1,s2],controls:[C('回合',['只读开头','展开后续'],0),C('最后记录',opts,k%2),C('对照',['不提示','画出重点'])],
      prompt:'关注「'+topic+'」。先听第一句，再点下方话泡了解后续。选一条最终记录，圈出让你改变判断的词。',action:'核对最终信息',
      render([turn,j,h],show){
        const ok=j===order;
        const bubbles=part(0,tap(0,0,record(4,4,159,49,s1,show||h,!turn))+
          tap(0,1-turn,turn||show?record(17,59,159,49,s2,show||h,!!turn):
            roundBox(17,59,159,49,mint,jade)+title(95,89,'点开下一句',135,jade,13)));
        const stripe=part(2,tap(2,1-h,roundBox(4,114,172,33,h?sky:paper,h?blue:fog)+
          l(18,130,39,130,slate,8)+round(18+21*h,130,7,h?mint:paper)+title(108,135,h?'已标出重点':'标出重点',123)));
        return [bubbles+stripe+switchWord(1,j,156,'',opts,ok,show),plain(turn||show?s2:s1),topic+' → '+opts[j],
          (ok?'记录合适。':'可改为 '+good+'。')+why,
          (turn?'已展开后续。':'可先预测，再听第二句。')+(h?'提示开启。':'')];
      }};
  }
  function profile({k,tag:kind,s1,s2,why,good,miss,opts,order}){
    const names=kind.split('/'),notes=[s1,s2];
    return {replay:notes,controls:[C('查看',names,k%2),R('给这一栏配',1,2,1+(k+1)%2,'条'),C('依据',['独立判断','圈出线索'])],
      prompt:'点一栏，拖动黄钮交换笔记。再用两句原话核对人物、程度及动作。',action:'对照两栏',
      render([i,v,h],show){
        const j=v-1,ok=i===(j===order?0:1),x=46+i*88,u=46+j*88;
        const original=part(2,r(2,n=>tap(2,1-h,record(4,3+42*n,172,41,notes[n],h||show,h&&n===i)))+
          (h?l(35,87,146,87,teal,2):''));
        const source=part(0,r(2,n=>row(0,n,4+n*88,90,85,32,names[n],i===n)));
        const target=part(1,r(2,n=>row(1,n+1,4+n*88,158,85,39,opts[n],j===n,show,ok))+grip(u,140,1,88));
        return [original+dash(180-x,122,180-u,157)+l(x,122,u,157,edge(show,ok),3)+source+target,
          plain(notes[i]),names[i]+' → '+opts[j]+' / '+names[1-i]+' → '+opts[1-j],
          (ok?'两栏对应。':'两条笔记需要对调。')+why+' '+names[0]+' · '+good+' / '+names[1]+' · '+miss,h?'已圈线索。':''];
      }};
  }
  function edit({k,type,tag:tagged,s1,s2,good,miss,why}){
    const changed=Number(type),names=tagged.split('/'),lines=[s1,s2,good],which=(k+miss.length)%2,types=['甲稿','乙稿'];
    return {controls:[R('查到第',1,3,k%3+1,'行'),C('保留版本',types,k%2),C('资料',['读材料','折起原文','逐行对照'])],
      prompt:'读三条原始资料。切换甲乙稿，在原文中点出两份稿件唯一改动的那一行。折起原文可以试着自己复述。',action:'检查改动',
      render([a,j,u],show){
        const i=a-1,match=i===changed,ok=j===which,edited=lines.slice();
        if(!ok)edited[changed]=miss;
        const y=x=>3+50*x;
        const left=part(0,r(3,x=>tap(0,x+1,roundBox(4,y(x),172,47,i===x?ivory:paper,i===x?edge(show,match):fog,i===x?2:1.1)+
          b(6,y(x)+2,40,43,i===x?blue:slate,6)+block(26,y(x)+23,names[x],36,false,paper,12.5))));
        const content=part(2,r(3,x=>{
          const center=y(x)+24;
          return u===1&&!show?dash(56,center,167,center):
            u===2?mark(111,center-5,lines[x],121,show,ink,12.8)+mark(111,center+12,edited[x],121,show,ok?jade:coral,12.8)+
              l(55,center-1,165,center-1,fog,1.3):block(111,center,lines[x],120,show,ink,12.5);
        }));
        const bottom=part(1,tap(1,1-j,roundBox(4,156,172,41,tint(show,ok),edge(show,ok))+
          d(j?167:13,176,4.6,edge(show,ok))+block(90,176,edited[i],144,show,ink,13.4)));
        return [left+content+bottom,plain(edited[i]),'第'+a+'行 · '+types[j]+' · '+plain(edited[i]),
          (match?'找到了变化处。':'两稿只有第'+(changed+1)+'行不同。')+'保留'+types[which]+'。'+why+' '+lines.map(plain).join(' '),
          ['上方展示资料。','已折起，先按提纲复述。','对照每行上方原文和下方所选稿。'][u]];
      }};
  }
  function work({k,tag:kind,s1,s2,good,miss,why,order,opts}){
    const roles=kind.split('/').slice(0,2),notes=[s1,s2];
    return {controls:[C('展位',roles,k%2),R('标签位置',1,2,1+Math.floor(k/3)%2,'号'),C('展板',['查看一个','双人展','标出动作'])],
      prompt:'点展位查原句，移动黄钮分配工作标签。切换双人展，观察另一位是否也对应。',action:'核对展板',
      render([i,v,h],show){
        const j=v-1,ok=i===(j===order?0:1);
        const role=part(0,r(2,n=>row(0,n,4+88*n,4,85,34,roles[n],i===n)));
        const card=part(2,r(2,n=>{
          const x=4+n*88,y=n===i?40:43;
          return h||i===n?roundBox(x,y,85,34,n===i?tint(show,ok):paper)+block(x+42,y+17,opts[i===n?j:1-j],80,false,ink,12.4):
            tag(x+42,y+17,'?',37,slate);
        })+tap(2,(h+1)%3,record(4,79,172,42,notes[i],h===2||show,h===2)+(h===2?l(22,122,155,122,teal,2):'')));
        const picker=part(1,r(2,n=>row(1,n+1,4+88*n,157,85,40,opts[n],j===n,show,ok))+rail(1,v,1,2,46,134,139));
        return [role+card+picker,plain(notes[i]),roles[i]+' · '+plain(notes[i])+' → '+opts[j],
          (ok?'记录与标签相符。':'交换两张标签再看。')+why+' '+roles[0]+' → '+good+' / '+roles[1]+' → '+miss,
          ['只看选中的展位。','两张标签同时出现。','标出动作和线索。'][h]];
      }};
  }
  function purpose({k,tag:kind,s1,s2,good,miss,why,order,opts}){
    const names=kind.split('/').slice(0,2),notes=[s1,s2];
    return {controls:[C('我要找',names,k%2),R('取自记录',1,2,1+Math.floor(k/2)%2,'条'),C('记事牌',opts,k%2)],
      prompt:'点选上面要追问的内容，再从两份记录中选择依据。切换记事牌，核对原因、行动、目的和结果。',action:'回查原句',
      render([i,v,j],show){
        const n=v-1,ok=i===(j===order?0:1),match=n===i;
        const top=part(0,r(2,x=>row(0,x,4+x*88,4,85,37,names[x],x===i)));
        const cards=part(1,r(2,x=>tap(1,x+1,record(4,47+x*53,136,50,notes[x],show&&x===n,n===x)))+
          rightRail(1,n,72,53));
        return [top+cards+switchWord(2,j,157,'',opts,ok,show),plain(notes[n]),names[i]+' · 第'+v+'条 → '+opts[j],
          (match?'记录找对了。':'再查第'+(i+1)+'条。')+(ok?'表达相符。':'建议写 '+[good,miss][i]+'。')+why,''];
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
  const flap=(x,y,v)=>at(x,y,box(-20,-14,40,28,ivory)+shape('M-20-14L0 1L20-14Z',gold),1,15*v-7);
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
  const dots=(count,total=10,cols=5,c=teal)=>r(total,j=>{
    const x=12+136/cols*(j%cols+.5),height=76/Math.ceil(total/cols),y=11+height*(.5+Math.floor(j/cols));
    const size=Math.min(8.8,height*.35,53/cols);
    return j<count?round(x,y,size,c):d(x,y,size-1,paper,fog,1.2);
  });
  const lineTags=(left,right,n)=>r(2,j=>band(42+j*76,94,j?right:left,n===j?jade:slate,70));
  const observe=(key,name,scene,things,titles,info,kind=['原先','后来'])=>step(key,name,kind,n=>
    stage(scene)+glyph(things[n],80,47,1.27)+band(80,95,titles[n],n?jade:blue,121),info);
  const recordBox=(scene,object,name,written,statement)=>stage(scene)+glyph(object,39,52,1.15)+
    box(77,12,76,88)+title(115,35,name,68)+l(85,42,144,42,slate,1.7)+
    (written?block(114,68,statement,65,true,jade,14):glyph('guess',115,72,.74));
  // Read the exception on the same line as the rule.
  const weekday=(key,name,items,labels,week,notes)=>step(key,name,week,n=>stage('light')+
    calendar(43,49,labels[n],n?blue:teal)+glyph(items[n],116,52,1.04)+
    r(2,j=>b(33+j*54,92,42,j===n?8:3,j===n?jade:slate,3)),notes);
  const packing=(key,name,items,labels,chosen,notes)=>step(key,name,labels,n=>stage('desk')+
    glyph('bag',104,59,1.43)+glyph(items[n],chosen[n]?104:41,chosen[n]?39:54,.8)+
    (chosen[n]?glyph('ok',137,26,.57):glyph('guess',43,91,.57)),notes);
  weekday('a0','到访日期',['open','phone'],['Mon','Sat'],['星期一','星期六'],['周一在工作日内，可以直接到访。','周六要求先打电话。']);
  weekday('a1','放学后',['runner','pool'],['Tue','Fri'],['星期二','星期五'],['Usually 表示通常的安排，周二按慢跑理解。','Instead 把周五活动换成游泳。']);
  step('a2','在哪里吃午饭',['上学日','假日'],n=>stage('day')+glyph(n?'home':'school',81,48,1.31)+glyph('rice',80,85,.95),
    ['通常午餐地点是学校。','假期改为在家吃。']);
  packing('a3','哪些必须带',['badge','pencil'],['证件','铅笔'],[1,0],['证件列为必须携带。','Optional 表示可带可不带。']);
  step('a4','天气与活动地点',['干燥','下雨'],n=>stage(n?'rain':'day')+glyph('home',116,57,1.39)+
    glyph(n?'child':'art',n?114:41,66,n?.77:1.1),['Dry 时可在这里画画。','Otherwise 进入另一种安排，待在室内。']);
  insert('a5','尝试不同钟点',R('钟点',4,8,5,'点'),n=>[
    stage('room')+clockAt(43,53,n,1.46)+glyph(n<6?'open':'lock',114,55,1.32),
    n+':00 · '+(n<6?'before':n===6?'at':'after'),n<6?'按本题时间线，六点以前允许活动。':'At six 关门，until six 不能延长到六点以后。']);
  step('a6','购买和赠送',['笔记本','附送的笔'],n=>stage('desk')+glyph(n?'pen':'note',49,54,1.19)+
    glyph(n?'gift':'money',115,52,1.08),['Buy 是需要付钱的那一项。','买本子后免费送笔，pen 属于赠品。']);
  insert('a7','开馆时间核对',R('周几到访',1,7,2,''),n=>{
    const day=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][n-1];
    return [stage('light')+calendar(45,43,day,n===1?coral:teal)+clockAt(116,43,10,1.04)+
      r(7,i=>b(10+i*20,i+1===n?78:86,17,i+1===n?20:12,i?jade:coral,2)),
      day+' · 10 am',n===1?'即使十点在营业时段内，except Monday 仍排除周一。':'上午十点在九点至下午四点之间，且没有遇到周一例外。'];
  });
  step('a8','传说的范围',['本地来源','外地来源'],n=>stage('light')+glyph('town',44,58,1.01)+glyph('town',120,58,.91)+
    glyph(n?'guess':'bowl',48+71*n,23,.64)+lineTags('here','elsewhere',n),
    ['这是当地故事中的宴席说法。','外地没有记录，不要把本地说法扩大为普遍事实。']);
  step('a9','白天和夜间',['日照','夜间'],n=>stage(n?'space':'day')+glyph(n?'stored':'panel',41,61,1.07)+
    arrow(72,61,91,61,n?gold:jade)+glyph('home',121,55,1.04),
    ['In sunlight 表示有日照时使用电池板。','At night 用事先储存的电能。没有月光发电的推论。']);
  step('a10','每边多少人',['通常场地','小场地'],n=>{
    const count=n?3:5,s=n?22:5;
    return stage('light')+box(8+s,s,144-2*s,112-2*s,jade,3,paper)+l(80,s,80,112-s,paper,1.7)+
      d(80,56,12,'none',paper,1.4)+r(2,j=>r(count,i=>round(80+(j?1:-1)*(25+12*(i%2)),56+(i-(count-1)/2)*18,6,j?gold:sky)));
  },['Five a side 是两边各五人。','小场地两边各三人，共六人。']);
  observe('a11','平常和昨天','light',['sun','umbrella'],['usually dry','yesterday'],['干燥是通常情况。','昨天是一次具体的下雨记录。'],['平常','昨天']);
  step('a12','不同情况',['地面湿','台阶坏'],n=>stage('room')+glyph(n?'stairs':'water',118,67,1.1)+
    glyph(n?'teacher':'guest',41,58,1.2)+glyph(n?'talk':'alert',85,32,.79),
    ['图示第一条告示的条件与 wait outside。','另一条告示写了 tell a teacher，原句指台阶损坏。']);
  packing('a13','随身物品',['map','ticket'],['地图','票'],[0,1],['Don’t have to 表示没有强制要求。','Must bring 明确票须带上。']);
  step('a14','语音接收',['安静','嘈杂'],n=>stage('room')+glyph('guest',25,59,.83)+
    r(12,j=>{const h=5+7*Math.cos(j)**2;return l(50+j*5,56-h,50+j*5,56+h,teal,2)})+
    (n?r(10,j=>l(45+j*6,34+(j%3)*4,71+j*4,81,coral,2.2)):'')+glyph(n?'guess':'ready',135,55,.79),
    ['这次在安静房间里接收到了声音。','在噪声中漏听。图为两次反馈，不代表所有设备。']);
  step('a15','谁看土壤',['热天','雨天'],n=>stage(n?'rain':'day')+glyph(n?'guest':'Jo',45,60,1.15)+glyph('plant',113,65,1.16)+
    band(43,21,n?'Kim':'Jo',jade,54),['炎热时 Jo 查看土壤。','下雨时同一任务由 Kim 负责。']);
  step('a16','标题与批注',['看标题','看批注'],n=>stage('desk')+box(24,8,112,96)+
    b(39,22,82,14,night)+r(3,i=>l(40,55+i*14,116-i*6,55+i*14,slate,4))+
    b(31,n?44:16,96,n?49:26,'none',4,ochre,2.4),['标题按要求使用深蓝色。','批注的三条短线使用灰色。']);
  motion('a17','远近都适用',q=>stage('light')+glyph('home',31,59,.87)+glyph('globe',130,55,.99)+
    trail(31,89,130,89,q)+glyph('heart',32+97*q,22,.69),'Wherever you are 把祝福送往近处或远处，地点不限制心愿。');
  insert('a18','年龄限制',R('试改年龄',9,15,10,'岁'),n=>{
    const join=11<=n&&n<=14;
    return [stage('cool')+r(7,i=>b(12+20*i,73,16,18,i>=2&&i<=5?teal:fog,3)+title(20+i*20,104,String(i+9),17,ink,12))+
      glyph(join?'cloth':'cross',80,24,.78)+arrow(20+20*(n-9),48,20+20*(n-9),69,ochre),
      n+' years',join?'年龄在 11 至 14 岁内，参加时还需 bring cloth。':n<11?'尚未达到 11 岁下限。':'超过 14 岁上限。'];
  });
  step('a19','负责人何时确定',['尚未批准','通过后'],n=>recordBox('light','flag','leader',n,'I lead'),
    ['Until then 表示角色尚未最终确定。','批准是我来领队的前提。']);
  step('a20','谁先坐下',['看宾客','看主人'],n=>stage('room')+r(2,j=>{
    const x=40+j*80;
    return glyph('chair',x,72,.98)+glyph(j?'guest':'Jo',x+j*15,j?40:51,.83)+(j===n?arrow(x+j*15,6,x+j*15,j?16:23,ochre):'');
  })+lineTags('guests','hosts',n),['宾客受邀后先坐。','Except for hosts 排除主人。主人先让宾客坐下。']);
  observe('a21','整体与例外','light',['happy','soup'],['great','except lunch'],['其余时段评价很好。','午餐的汤凉了，单独列为例外。'],['其他时段','午餐']);
  weekday('a22','两次参观',['museum','art'],['today','next'],['这一次','下一次'],['本次只是参观。','Bring a sketch 用在下一次参观。']);
  step('a23','按本地告示',['干净纸','湿纸'],n=>stage('room')+glyph(n?'wetPaper':'paper',41,53,1.05)+
    arrow(71,54,90,54)+glyph(n?'teacher':'bin',120,54,1.09),
    ['这里接收干净纸。','Except wet paper 将湿纸排除，要求问工作人员。']);
  focus('a24','学习目的','room',['sound','book'],['学读音','查意思'],['学音时跟 Jo 复述。','要理解意思，应结合例句。']);
  step('a25','圈出例外',['看 Pat','看 Lee'],n=>stage('light')+b(69,9,84,89,mint,8,jade,1.5)+
    glyph('Pat',34,59,.91)+glyph('Lee',98,60,.97)+glyph('guest',129,60,.76)+
    arrow(35+63*n,8,35+63*n,33,ochre)+lineTags('Pat','Lee',n),
    ['Everyone except Pat 把 Pat 排除在参加者之外。','Lee 在参加的那组中。']);
  step('a26','运动方式',['企鹅','鹰'],n=>stage(n?'sky':'sea')+glyph(n?'skyBird':'penguin',80,n?30:72,1.05)+
    arrow(37,n?62:76,57,n?39:76),['Penguins swim。鸟类中也有不会飞的。','Eagles fly，能飞的是鹰。']);
  insert('a27','同一标价打折',R('假设原价',10,80,40,'元',10),n=>[
    stage('desk')+glyph('blueBag',42,35,.84)+glyph('redBag',117,35,.84)+
    b(14,62,n*.35,11,blue,2)+b(14,83,n*.7,11,coral,2)+title(118,72,n/2+' 元',63)+title(118,94,n+' 元',63),
    n+' ÷ 2 = '+n/2,'示例中两包同价，只有蓝包减半。红包仍是 '+n+' 元。']);
  insert('a28','超过六人时',R('试改人数',6,12,6,'人'),n=>[
    stage('cool')+(n>6?l(80,7,80,104,slate,2.7):'')+r(n,i=>{
      const j=Math.floor(i/2),x=80+(i%2?1:-1)*(n>6?24+26*(j%2):20);
      return round(x,25+Math.floor(j/(n>6?2:1))*29,8.6,i%2&&n>6?orange:teal);
    }),n+' players',n===6?'六人一组即可。':'超过六人需分两组。图中是一种分法，材料没指定怎样分。']);
  step('a29','随身与停留',['没有标志','遇到标志'],n=>stage('road')+glyph('runner',n?82:45,63,.96)+
    glyph('map',n?91:54,67,.57)+(n?glyph('sign',125,60,1.09):arrow(82,67,129,67)),
    ['Wherever 说明各处都要带地图。','遇到标志还要 stop。地图始终带在身边。']);
  step('a30','有测试依据吗',['拼写','旅行时间'],n=>recordBox('light',n?'clock':'english','test',!n,'better'),
    ['拼写有进步的记录。','没有测试其他方面，不等于没有变化。']);
  step('a31','年龄与感受',['九岁','十二岁'],n=>stage('day')+glyph(n?'happy':'sad',42,57,1.17)+
    glyph(n?'open':'lock',117,57,1.08),['九岁时没有独行许可，人物感到难过。','十二岁时许可和感受都改变了。这只是该人物的经历。']);
  insert('a32','五点前后',R('钟点',3,7,4,'点'),n=>[
    stage('road')+clockAt(43,42,n,1.19)+glyph(n<5?'car':'train',112,74,.97)+
    (n>=5?glyph('sign',113,30,.69):''),n+':00',n<5?'道路仍开放。':n===5?'道路在五点关闭。':'五点后材料给出乘火车的安排。']);
  step('a33','铃响这一刻',['铃响前','铃已响'],n=>stage('books')+glyph('Jo',66,62,1.12)+
    glyph(n?'bag':'book',83,63,.83)+(n?glyph('bell',122,23,.77):''),
    ['Before that 表示继续阅读。','When the bell rings 开始收书包。']);
  insert('a34','行动前检查',R('检查次数',0,2,0,'次'),n=>[
    stage('desk')+box(38,8,84,95)+r(2,i=>box(51,26+i*34,19,20)+l(80,36+i*34,108,36+i*34,slate,2.4)+
      (i<n?glyph('ok',61,36+i*34,.49):'')),n+' / 2',n===0?'还未检查，先复查计划。':n===1?'只表示中间过程，材料没有规定统一次数。':'题中的两次检查例子表示已复查，准备作决定。']);
  step('a35','预备与发生',['雨前准备','正在下雨'],n=>stage(n?'rain':'day')+glyph('Jo',114,60,1.23)+
    glyph('bag',41,72,1.06)+glyph('raincoat',n?114:41,n?67:54,.8),
    ['In case 表示预先把外套装好。','When it rains 指下雨时把外套穿上。']);
  step('a36','归还记录',['Mia 的书','Jo 的书'],n=>stage('desk')+glyph('book',56,54,1.11)+
    glyph(n?'clock':'paper',116,54,.89),['Mia 逾期，需要附说明。','Jo 准时，不必用逾期说明。']);
  insert('a37','同样胜场数',R('试改胜场数',1,5,1,'场'),n=>[
    stage('light')+r(2,i=>{const v=(i?1:3)*n;return title(21,38+i*48,i?'B':'A',21)+
      b(35,23+48*i,v*6,20,i?teal:blue,3)+title(139,39+i*48,String(v),28)}),
    'A '+3*n+' · B '+n,'每场 A 得 3 分，B 得 1 分。按各自比赛计分，不代表两队在交手。']);
  step('a38','红色的含义',['本地市集','别处市集'],n=>recordBox('light','redBag','red',!n,'welcome'),
    ['在本地市集红色表示欢迎。','别的市集可能不同，需要另查。']);
  // A question is shown as a hypothesis. An update is kept distinct from it.
  const dialogue=(key,name,left,right,labels,notes,scene='light')=>observe(key,name,scene,[left,right],labels,notes,['先听到','再听到']);
  const missing=(key,name,object,labels,known,info)=>step(key,name,['已有信息','待补信息'],n=>
    recordBox('cool',object,labels[n],!n,known),info);
  const waveBand=(x,y,len,boost=1,c=teal)=>r(len,i=>{
    const a=3+Math.abs(Math.sin(i*3.7))*boost*11;
    return l(x+i*5,y-a,x+i*5,y+a,c,2.9);
  });
  const turning=q=>{
    const start=98,finish=38;
    const x=start-(start-finish)*Math.max(0,2*q-1),y=91-Math.min(1,2*q)*66;
    return stage('light')+draw('M98 99V25H28',slate,10)+glyph('bank',47,69,.89)+
      l(start,91,start,y,ivory,3)+l(start,y,x,y,ivory,3)+round(x,y,7,gold)+arrow(129,87,129,56);
  };
  step('b0','午餐前后',['午餐','之后'],n=>stage('desk')+glyph('bowl',40,56,n?.83:1.28)+
    arrow(70,56,90,56)+glyph('map',118,56,n?1.23:.69)+(n?ring(118,56,34):ring(40,56,34)),
    ['午餐用来定位时间。','拿地图的动作排在午餐之后，复述要保留 after。']);
  step('b1','修正名牌',['最初猜测','本人说明'],n=>stage('room')+glyph('Jo',80,57,1.33)+
    speech(n?111:45,19,n?'Dan':'Ben?',n?jade:blue)+band(80,95,n?'Dan':'?',jade,68),
    ['问句中的 Ben 仍是猜测。','No 表示否认，I’m Dan 确定名字。']);
  dialogue('b2','交通方式','bus','train',['by bus?','by train'],['公交车出现在问句里。','回答否认公交车，确认搭乘火车。'],'road');
  motion('b3','沿箭头前进',turning,q=>q<=.5?'从下向上前进，先经过银行。':'经过银行以后左转。句末 right? 表示请对方确认。');
  missing('b4','航班状态','plane',['status','departure'],'waiting',['显示屏仍然写着等待。','没有起飞时间，不能把它写成已经出发。']);
  missing('b5','部分没听清','goal',['place','time'],'gym',['体育馆这个地点已经听到了。','只缺时刻，可以用 What time 追问。']);
  step('b6','漏听范围',['检查整行','请求重说'],n=>stage('cool')+glyph('phone',35,56,.94)+
    (n?waveBand(66,56,16)+glyph('loop',105,89,.57):dash(66,56,144,56)),
    ['整句没有传来。','请求重说整句。波形仅示意重播，不凭空补充日期。']);
  step('b7','哪两项实况',['天气猜测','当天答复'],n=>n?stage('sky')+glyph('cold',40,61,1.21)+glyph('wind',114,59,1.17):
    stage('snow')+glyph('guess',84,54,1.11),['Snowing 出现在最初的问题里。','回答先否认下雪，再说 cold 和 windy 两项。']);
  insert('b8','报名人数',R('试改人数',10,50,15,'人',5),n=>[
    stage('cool')+dots(n,50,10)+band(80,98,n===15?'fifteen':n===50?'fifty':'try '+n,jade,89),n+' people',
    n===15?'第一行十人，第二行五人。Fifteen 是更正之前的人数。':n===50?'五行每行十人，make that fifty 要把记录更新为 50。':'中间刻度供数数对照，不是对话新增记录。']);
  step('b9','找辨认特征',['原猜测','放大嘴部'],n=>n?
    stage('lake')+glyph('duck',56,54,1.47)+l(77,44,120,47,ochre,3)+round(125,47,26)+
      at(124,49,shape('M-18-9L16-1L-18 9Z',orange)):
    stage('room')+glyph('cat',63,55,1.32)+glyph('guess',120,29,.73),
    ['最初猜是猫。','答案指出 bill。图中放大的是鸭嘴。']);
  dialogue('b10','文具改口','pencil','fountain',['pencil?','my pen'],['问题里猜铅笔。','It’s my pen 指钢笔，后面明确排除 pencil。'],'desk');
  step('b11','钥匙的位置',['最初猜测','回答位置'],n=>stage('desk')+glyph('bag',44,69,1.14)+
    glyph('key',n?114:42,n?83:59,.85)+(n?ring(114,82,25):glyph('guess',51,22,.61)),
    ['In the bag 是问题中的猜测。','回答确认钥匙在桌面上。']);
  step('b12','问清路线',['对方知道','询问路径'],n=>stage('light')+glyph('Jo',32,68)+glyph('pool',121,40,1.04)+
    (n?dash(52,75,118,75)+dash(118,75,118,58)+glyph('guess',83,69,.63):glyph('ok',34,25,.69)),
    ['Yes, I do 只确认对方知道。','路径仍未说出，图中虚线只示意需要问路。']);
  dialogue('b13','活动更改','ball','pool',['ball?','swim'],['打球是第一次提议。','Instead 换成游泳，agreed 确认同意。'],'sky');
  step('b14','最后的搭配',['红帽提议','最终组合'],n=>stage('desk')+
    (n?glyph('cap',40,46,1.11)+glyph('jeans',115,59,1.19):glyph('redHat',81,57,1.21)),
    ['对话先提议红帽。','No 拒绝红帽，最终是蓝帽和牛仔裤。']);
  step('b15','区分计划和完成',['最初说法','更正后'],n=>stage('light')+glyph('laptop',38,61,1.02)+
    glyph('folder',119,61,.99)+(n?dash(63,61,95,61)+tag(80,21,'not yet',86,blue):arrow(63,61,95,61)+tag(80,21,'sent?',76)),
    ['最初说法是已发送。','更正为还没发。I’ll send it now 表示打算马上发送。']);
  dialogue('b16','偏好来自谁','dancer','choir',['I think','Jo says'],['跳舞只是说话人的猜测。','Jo 本人表示更喜欢唱歌。'],'stage');
  dialogue('b17','动作纠正','jump','clapping',['jumping?','clapping'],['跳跃是提问者的判断。','回答排除跳跃，指出在拍手。'],'room');
  insert('b18','约定时刻',R('钟点',4,5,4,'点'),n=>[
    stage('cool')+clockAt(80,46,n,1.59)+band(80,96,n===4?'proposed':'agreed',n===4?blue:jade,94),
    n+" o’clock",n===4?'四点只是候选时间。':'See you at five 确认约在五点。']);
  step('b19','一周的次数',['每天一次','每周两次'],n=>stage('light')+r(7,i=>{
    const x=20+i*20;
    return box(x-8,44,16,25,paper,2)+(!n||i<2?glyph('foot',x,57,.33):'');
  })+tag(80,93,n?'twice':'every day?',107),
    ['Every day 来自提问。','Twice a week 是每周两次。图格只数次数，不指定星期几。']);
  icons.foot=shape('M-18-13H-2L3-2L19 3V14H-18Z',teal);
  missing('b20','访客与日期','guest',['visit','date'],'yes',['答复已确认会来。','日期仍未知，追问 When。']);
  missing('b21','补齐小狗资料','dog',['age','name'],'three',['Three years old 给的是年龄。','记录中缺少名字，不能用年龄来填。']);
  step('b22','词义和发音',['听到词','理解词义'],n=>stage('light')+(n?
    r(7,j=>glyph('child',20+20*j,57+j%2*8,.55)):waveBand(24,54,23,1.5))+tag(80,94,'crowded',95),
    ['已听到 crowded，缺的是词义。','图中人物挤在一起，示意 crowded 的意思。']);
  step('b23','农场方向',['先定北方','安排树木'],n=>stage('light')+box(31,26,117,73,'#c5e3a1')+
    arrow(14,61,14,26,ink)+title(14,18,'N',19)+glyph('barn',89,69,.85)+
    (n?r(4,j=>glyph('tree',46+28*j,26,.58)):dash(33,26,143,26)),['箭头朝上表示图的北侧。','沿北边布置树木，树的数量为示意。']);
  step('b24','选片结果',['原提议','最终片名'],n=>stage(n?'sky':'lake')+glyph(n?'kite':'sun',79,45,1.28)+
    tag(80,94,n?'Red Kite':'Lake Day?',104),['Lake Day 是最初提议的虚构片名。','Instead 提出替代片，Yes, let’s 表示同意 Red Kite。']);
  step('b25','姓名的末尾',['原猜测','改正后'],n=>stage('light')+r(3,i=>b(14+47*i,24,39,58,i===2?(n?jade:blue):paper,5)+
    title(34+47*i,62,['M','A',n?'E':'Y'][i],34,i===2?paper:ink,26))+
    l(n?108:125,91,n?146:132,91,ochre,4),['M A Y 是提问中的拼法。','末尾换成 E，读出 M A E。']);
  dialogue('b26','出游决定','tree','water',['park?','lake'],['公园是一个选项。','最终 agreed on the lake。'],'day');
  step('b27','向上回读',['代词','前一句'],n=>stage('light')+tag(80,24,'names',108,n?jade:slate)+
    tag(80,89,'they',82,n?slate:jade)+arrow(80,n?76:36,80,n?37:75,ochre),
    ['They 需要一个复数指向。','沿箭头回看上句人名。题中没有提供具体姓名。']);
  missing('b28','采访缺哪项','tennis',['place','how often'],'school',['At school 已说明地点。','还需追问频率，不能擅自填入次数。']);
  dialogue('b29','问候还是邀请','bowl','wave',['invitation?','greeting'],['提问者想确认是否获邀。','本次对话只是问候，不能推广到别的场合。'],'day');
  step('b30','接受帮助',['是否带伞','答复'],n=>stage('rain')+glyph('Jo',80,70,1.04)+
    glyph(n?'umbrella':'guess',80,n?31:22,n?1.18:.72),
    ['对方先提出带伞。','Yes, please 接受帮助，并说明正在下雨。']);
  insert('b31','试调结尾',R('示意响度',1,5,1,'档'),n=>[
    stage('cool')+waveBand(12,49,17,1.49)+waveBand(99,49,11,n*.35,blue)+
    band(51,93,'start',slate,70)+band(124,93,'end',blue,55),
    'end · '+n,'末段波形随设置放大，说明改进的是结尾的清晰度。图示不改变设备音量。']);
  step('b32','哪项还需确认',['改时间','查房间'],n=>stage('room')+(n?
    glyph('door',80,48,1.35)+tag(80,92,'Room 2?',95):clockAt(80,46,4,1.49)+tag(80,92,'four',72)),
    ['Not three 把三点改成四点。','Is it still…? 说明房间还须核实，不要当成又一次改时间。']);
  step('b33','调整小组图稿',['原稿','定稿'],n=>stage('desk')+box(11,10,138,92,paper)+
    glyph('map',n?80:48,56,n?1.4:1)+(n?'':glyph('photo',112,56,.98)),
    ['原稿同时有地图和照片。','Keep the map，drop the photo。定稿只保留地图。']);
  // Keep preference, ability, frequency and an observed event on separate axes.
  const withHeart=(x,y,pic,like,scale=1)=>glyph(pic,x,y,scale)+glyph(like?'heart':'cross',x+20,y-20,.55);
  const pairPeople=(key,name,actors,objects,labels,notes)=>step(key,name,labels,n=>stage('light')+
    r(2,j=>glyph(actors[j],39+j*81,73,n===j?1.08:.83))+
    glyph(objects[n],39+n*81,23,.74)+l(57+80*n,34,57+80*n,45,teal,2.6),notes);
  step('c0','同一道汤',['提问','回答'],n=>stage('desk')+glyph('guest',32,72,.9)+glyph('Jo',126,72,.89)+
    speech(45+n*69,23,n?'Yes, I do.':'Do you…?',n?jade:blue)+glyph('soup',80,85,.92),
    ['问句中 it 回指同一碗汤。','短答和问句都用 do。']);
  motion('c1','在公园放风筝',q=>stage('park')+glyph('Jo',41,76,.87)+glyph('flower',126,85,.78)+
    l(47,71,83+46*q,53-30*q,slate,1.8)+glyph('kite',83+46*q,53-30*q,.84),
    'Spring 是喜欢的季节，公园和风筝补充地点和活动。');
  step('c2','两种愿望',['看 Jo','看 May'],n=>stage('snow')+box(82,6,72,101,light,5)+
    glyph('runner',41,70,n?.67:1.06)+glyph('guest',118,67,n?1.04:.74)+speech(41+n*75,21,n?'May':'Jo',jade,50),
    ['Jo 想在雪地玩。','May 希望留在室内，两人并不相同。']);
  icons.skier=at(0,0,child(blue,'run'),.86,-11)+l(-23,22,22,16,ink,2.5)+l(17,-2,20,17,ink,2);
  icons.fire=shape('M0 21Q-23 20-14-5L-9 2L0-22L8 2L13-7Q23 17 0 21Z',orange)+d(0,10,7,gold);
  step('c3','能做和偏好',['冬季能做','更喜欢'],n=>n?
    stage('room')+glyph('book',55,56,1.13)+glyph('fire',111,55,.94):stage('snow')+glyph('skier',83,54,1.31),
    ['Can ski 表示能做。','Prefer 指向炉边读书。']);
  icons.greenBag=colorize(prop.blueBag,leafy);
  step('c4','颜色与实例',['选颜色','看书包'],n=>stage('light')+r(3,i=>round(34+i*45,24,12,[coral,leafy,blue][i]))+
    (n?glyph('greenBag',80,70,1.07):ring(79,24,18)+arrow(79,77,79,49)),
    ['Green 表示颜色。','Green bag 是这种颜色的具体物品。']);
  focus('c5','拥有与偏好','day',['ball','tennis'],['已经有','更喜欢'],['Have a football 表达拥有。','Like tennis more 表达偏好。']);
  pairPeople('c6','谁喜欢哪样',['Lee','Pat'],['rice','noodles'],['Lee 的食物','Bo 的食物'],['Lee 喜欢米饭。','Bo 喜欢面条。']);
  observe('c7','从例子回到类别','desk',['pear','fish'],['fruit','fish'],['Pears 是 fruit 这一类别的例子。','Also 增加了第二类 fish。'],['第一类','第二类']);
  focus('c8','分类与偏好','day',['duck','rabbit'],['看分类','看喜好'],['Duck 属于 bird。','Rabbit 是个人最喜欢的动物。']);
  step('c9','早餐温度',['冷牛奶','热粥'],n=>stage('desk')+withHeart(65,58,n?'bowl':'milk',n,1.21)+
    (n?r(3,j=>draw('M'+(47+j*16)+' 36q-6-6 0-14',slate,2)):glyph('ice',118,53,.83)),
    ['Don’t like 修饰冷牛奶。','Love 对应温热的粥。']);
  motion('c10','爱玩是什么样',q=>stage('room')+glyph('cat',31+54*q,67,.89)+
    glyph('ball',73+53*q,76-37*Math.sin(q*Math.PI),.7,220*q),
    '追球只是帮助理解 playful 的示例。Cats 是对象，playful 是喜欢的理由。');
  step('c11','行动和评价',['看到的行为','我的看法'],n=>stage('road')+glyph('Jo',108,66)+
    (n?glyph('heart',109,23,.71):glyph('runner',33,70,.91)+glyph('watch',133,32,.64)),
    ['Jo often waits for me 是实际做法。','Kind 是说话人对 Jo 的评价。']);
  icons.math=box(-22,-19,44,39,blue,4)+title(0,5,'2+3',37,paper,16);
  step('c12','今天与最爱',['课表','最爱'],n=>stage('light')+glyph(n?'art':'math',81,54,1.27)+
    glyph(n?'heart':'calendar',119,27,.71),['课表明确今天有数学课。','Art 是最喜欢的课，不能据此把课表换掉。']);
  step('c13','喜好和能力',['喜欢但难','擅长'],n=>stage('desk')+glyph(n?'math':'art',59,61,1.25)+
    (n?glyph('star',117,48,.86):glyph('heart',115,34,.72)+glyph('guess',115,77,.65)),
    ['Art 同时被喜欢且觉得难。','Good at 指数学能力。']);
  icons.dumpling=shape('M-23 9Q-18-15 0-14T23 9Q2 21-23 9Z',ivory)+r(3,i=>l(-9+i*9,-10,-6+6*i,-2,ochre,2));
  step('c14','春节里的小事',['节日','家人一起做'],n=>stage('room')+glyph('lantern',30,39,1.05)+
    (n?glyph('family',99,39,1.12)+r(3,j=>glyph('dumpling',60+j*32,86,.59)):tag(86,90,'Spring Festival',125)),
    ['最喜欢的节日是春节。','共同包饺子是支持这一偏好的具体小事。']);
  step('c15','为什么选这本',['书的主题','翻看地图'],n=>stage('desk')+(n?
    glyph('map',80,54,1.71)+glyph('glass',119,69,.92):bookOpen(80,58,1.63)+
      draw('M55 40Q72 58 60 72',sea,5)),
    ['先确定是关于河流的书。','Clearer maps 说明比较后选择它的理由。']);
  pairPeople('c16','两人的说法',['Jo','Lee'],['dancer','art'],['Jo 自述','Lee 观察'],['Jo 自己说喜欢跳舞。','Lee 观察到 Jo 擅长画画。']);
  step('c17','周一有什么',['课表','最爱'],n=>stage('cool')+glyph('art',41,56,n?.79:1.02)+
    glyph('ball',115,56,n?1.17:1.02)+(n?ring(115,56,32):band(80,18,'Mon')),
    ['周一同时有美术与体育。','I like PE best 说明个人偏爱体育。']);
  focus('c18','兴趣与困难','room',['science','write'],['最爱','难点'],['最喜欢的是科学。','难的是写作，不是前一个对象。']);
  step('c19','程度不是频率',['喜欢程度','练习频率'],n=>stage('light')+glyph('skate',42,61,1.14)+
    (n?calendar(116,55,'?'):r(3,j=>glyph('heart',88+j*25,63-17*j,.53))),
    ['Really 加强喜爱程度，心形只是示意。','没有说多常练习，不能换成每天或每周。']);
  step('c20','季节与活动',['最爱的季节','冬季活动'],n=>stage(n?'snow':'beach')+glyph(n?'runner':'heart',80,56,1.09)+
    band(80,93,n?'winter':'summer'),['Summer 是最喜欢的季节。','也在冬天跑步，不表示改选了冬天。']);
  step('c21','喜欢的那一天',['哪一天','当天社团'],n=>stage('desk')+calendar(n?41:80,55,'Fri')+
    (n?glyph('chess',115,57,1.11):glyph('heart',122,30,.79)),
    ['喜欢星期五。','Then 指星期五那天，有国际象棋社团活动。']);
  step('c22','当前与可能',['目前观察','未来设想'],n=>stage('day')+(n?
    glyph('book',65,55,1.2)+glyph('leaf',64,51,.64)+glyph('guess',119,31,.77):
    r(3,j=>glyph(['seed','sprout','plant'][j],31+j*49,58,.73+.12*j))),
    ['现在喜欢看植物生长。','May enjoy 表示以后或许会喜欢生物。']);
  motion('c23','看猫的动作',q=>stage('day')+glyph('tree',83,56,1.79)+
    glyph('cat',65,82-48*q,.77,-16)+glyph('fish',132,87,.73),
    '沿树干移动的是 climbing 的图解，鱼表示喜欢的食物。');
  focus('c24','爱好与理想','sky',['stamp','plane'],['现在收集','未来想做'],['现在收集邮票。','将来想当飞行员。']);
  step('c25','再次选择',['比较后选','今天再选'],n=>stage('desk')+glyph('apple',41,55,.98)+
    glyph('pear',107,51,.93)+(n?glyph('basket',108,78,1.12):ring(107,52,28)),
    ['Prefer pears to apples 指更喜欢梨。','Again 说明今天再次选梨。']);
  motion('c26','排成一列',q=>stage('lake')+r(3,j=>glyph('duck',20+j*37+42*q,68,.7)+
    l(5+37*j,82,17+j*37+42*q,82,ivory,2.3)),'喜欢的对象是鸭子，游成一列是喜欢的原因。三只只是示意。');
  step('c27','器材和动作',['有相机','拍鸟'],n=>stage('park')+glyph('camera',n?41:80,58,n?1:1.36)+
    (n?glyph('bird',122,42)+dash(68,57,98,43):''),['Has a camera 说明拥有器材。','Often takes bird photos 说明实际行动。']);
  step('c28','喜恶指向谁',['台灯本身','自动联动'],n=>stage('desk')+glyph('light',53,60,1.23)+
    (n?dash(75,53,100,53)+withHeart(115,61,'phone',false,.87):glyph('heart',111,48,.92)),
    ['喜欢的是灯本身。','不喜欢的是自动联动，两种评价并不矛盾。']);
  focus('c29','共同与个人','day',['bowl','plant'],['周日一起','我更喜欢'],['周日共同做饭是事实。','更喜欢园艺，是个人偏好。']);
  motion('c30','阅读时的声音',q=>stage('desk')+bookOpen(55,65,1.33)+waveBand(95,54,11,.14+q*2.1,q>.6?coral:teal),
    q=>q>.6?'Loud beats 让文中读者分心。波形只示意声音强弱。':'读者喜欢安静的背景声。这里没有播放声音。');
  focus('c31','挑战和输赢','stage',['dancer','trophy'],['享受','并不在意'],['喜欢学新动作。','不在意能否获胜。']);
  step('c32','类型和片名',['喜剧类型','片名实例'],n=>stage('stage')+glyph(n?'film':'happy',80,43,1.09)+
    band(80,92,n?'Funny Rain':'comedy',jade,109),['Comedies 指一类影片。','Funny Rain 是今天选择的片名。']);
  // A three-part reconstruction. Scrub the route, scale or object first,
  // then decide which single detail differs between the two versions.
  const trip=(key,name,scene,icons,labels,notes)=>motion(key,name,q=>{
    const x=26+108*q;
    return stage(scene)+r(3,i=>glyph(icons[i],26+i*54,49,i===Math.round(q*2)?.93:.66)+
      band(26+i*54,17,labels[i],i===Math.round(q*2)?jade:slate,49))+
      l(25,91,135,91,slate,4)+l(25,91,x,91,teal,5)+round(x,91,7,gold);
  },q=>notes[Math.round(q*2)]);
  const story=(key,name,setting,pics,titles,details)=>step(key,name,titles,n=>
    stage(setting)+r(3,i=>{const current=n===i;
      return (current?d(26+i*54,55,24,'#ffedab'):'')+
        glyph(pics[i],26+i*54,55,current?.9:.61)+
        (i<2?arrow(46+54*i,86,60+54*i,86,slate,2):'');
    })+l(13+n*54,96,39+n*54,96,teal,5),details);
  step('d0','如何教折纸',['示范','复述','确认'],n=>stage('desk')+
    glyph('Jo',36,62,n===1?1.17:.86)+glyph('Lee',125,62,n===0?1.17:.86)+
    glyph(n===0?'fold':n===1?'talk':'list',80,n===2?51:28,n===2?1:.78)+
    (n===2?'':arrow(n?62:99,65,n?99:62,65)),
    ['先向 Jo 示范一个折法。','Jo 反过来讲出步骤。','最后检查步骤，并没有要求 Jo 保持沉默。']);
  step('d1','同一顶帽子',['丢失','找到','致谢'],n=>stage('park')+glyph('Lee',31,56,.98)+
    (n?glyph('girl',121,58,.95):'')+glyph('cap',n===0?91:n===1?97:52,n===0?88:62,.68)+
    (n===2?speech(67,16,'Thanks!',jade):''),
    ['Sam 的帽子丢了。','捡到帽子的是女孩。','Sam 对她表示感谢。']);
  story('d2','分享前的选择','light',['photo','art','no'],['照片','替代','拒绝'],
    ['提出不要发布照片。','可以考虑分享画作。','对方仍可拒绝，替代方案不表示必须同意。']);
  trip('d3','两人的分工','day',['map','route','barn'],['Jo','Ben','both'],
    ['Jo 拿出地图。','Ben 找到了路。','两人都到了农场。']);
  story('d4','一天的顺序','beach',['pool','calm','happy'],['早上','午餐后','感受'],
    ['早上游泳。','午餐后休息，不能把时间换成早餐前。','Relaxing 是对这次经历的感受。']);
  motion('d5','调整风筝尾巴',q=>stage('sky')+glyph('Jo',28,78,.86)+
    l(33,72,81+40*q,84-59*q,ink,1.4)+glyph('kite',81+40*q,84-59*q,.85)+
    draw('M'+(81+40*q)+' '+(94-59*q)+'q-10 '+(10*q)+' -3 '+(29*q),coral,2.5),
    q=>q===0?'开头风筝落下。':q<1?'插图重现调整尾巴和再试的过程。':'At last 说明最后飞起来了。');
  story('d6','解释轮流做饭','room',['bowl','calm','talk'],['约定','原因','复述'],
    ['约定轮流做饭。','这样爸爸能休息。','Jo 复述了原因，不能改成多做工作。']);
  trip('d7','相对时间','light',['school','exit','calendar'],['first','now','next'],
    ['Remember 回到第一天。','Now 定位在即将离开。','Next year 指向未来的造访。']);
  trip('d8','先后关系','light',['home','tired','suit'],['first','then','later'],
    ['首先回家。','Then 表示回家之后觉得疲惫。','后来才向护士说起。']);
  insert('d9','旅程时间',R('示例用时',2,24,24,'小时',2),n=>[
    stage('light')+glyph(n===2?'train':'watch',78,35,.96)+
    r(24,i=>b(8+i*6,i<n?66:75,5,i<n?18:9,i<n?teal:fog,1))+band(80,99,n+' h'),
    n+' hours',n===24?'把一天按 24 小时图示，表示通车以前的用时。':n===2?'铁路开通以后只要两小时，不是两天。':'中档只用来比较长短，原文未列中间时长。']);
  step('d10','人物与事件',['人物','办展','结果'],n=>stage('stage')+glyph('girl',48,59,1.08)+
    (n===1?calendar(111,54,'2020'):glyph(n?'medal':'art',107,56,1.08)),
    ['Mia 是艺术家。','办展年份写的是 2020。','另有获奖记录。']);
  trip('d11','公园路线','lake',['gate','bridge','boat'],['park','cross','leave'],
    ['先进入公园。','经过桥梁。','乘船离开。']);
  step('d12','怎样兼顾两人',['我需要','Jo 需要','约定'],n=>stage('room')+
    (n===2?box(76,7,9,98,slate,1):'')+glyph('Lee',39,58,n===1?.78:1)+glyph('Jo',118,58,n===0?.78:1)+
    (n===1?'':band(39,18,'quiet',blue,64))+(n===0?'':band(118,18,'practise',jade,67)),
    ['一方需要安静。','Jo 要练习，需求并不相同。','隔成两间，分别满足两个人的需求。']);
  motion('d13','翻过三座山',q=>stage('sky')+r(3,j=>glyph('mountain',29+49*j,66,.87))+
    r(6,i=>{const a=i*.5,b=a+.5,x=13+i*22,y=i%2?34:70;
      return trail(x,y,x+22,i%2?70:34,Math.max(0,Math.min(1,(3*q-a)/(b-a))));
    })+(q===1?glyph('map',117,25,.67):''),
    q=>q===1?'Lee 过了三座山并画出路线图。':'拖动标记，还原旅行者经过三座山的路线。');
  step('d14','湖边的背包',['在湖边','丢包','找回'],n=>stage('lake')+glyph('Lee',51,65,1.13)+
    glyph(n===1?'guess':'bag',n===2?70:111,n===1?38:72,.84),['Mo 在湖边。','接着包丢了。','最后包回到了手里。']);
  motion('d15','穿过矮门',q=>{
    const size=1.8-Math.min(1,2*q)*1.03;
    return stage('room')+glyph('open',112,65,1.54)+
      glyph('Jo',49+63*Math.max(0,q*2-1),96-size*22,size);
  },q=>q<.5?'门太矮，观察人物变小。':'人物变小后才可以通过。');
  insert('d16','给桌面量长度',R('尺端位置',0,20,10,'分米'),n=>[
    stage('light')+box(19,18,122,40,'#e5b482',3)+box(16,63,128,24,ivory,2)+
    r(21,i=>l(19+i*6.1,65,19+i*6.1,i%5?73:81,ink,i%5?1:1.8))+
    arrow(19+n*6.1,101,19+n*6.1,88,coral,3),
    n+' dm = '+n/10+' m',n===20?'尺端对齐右边，20 分米正好是 2 米，供规划桌布用。':'移动至桌面右端。尺端读数尚未覆盖整张桌子。']);
  story('d17','在哪里学会倾听','room',['school','book','talk'],['校内','校外','收获'],
    ['在学校负责社团。','也在图书馆帮忙。','两项经历都教会了倾听。']);
  step('d18','核对复述',['原话','复述','确认'],n=>stage('room')+glyph('guest',36,69)+glyph('Jo',123,67)+
    speech(n===0?48:110,22,['more time','one day','right?'][n],n===0?blue:jade,88)+
    (n===2?glyph('guess',81,66,.71):arrow(n?99:63,69,n?63:99,69)),
    ['原话只是需要更多时间。','对方复述成多一天，增加了具体时长。','用问句确认自己的理解。']);
  motion('d19','给打印机补纸',q=>stage('desk')+glyph('paper',30+62*q,31+14*q,.76)+
    glyph('printer',94,67,1.39)+glyph(q?'doc':'guess',126,31,.62),
    '原记录是没有纸，移动纸张只演示计划的下一步，没有断言已经加好。');
  story('d20','三种表达的区别','light',['talk','note','heart'],['原话','摘要','感想'],
    ['Jo 的原话是请等我。','摘要保留请求，没有说明等几分钟。','Moving 是读者的感受。']);
  trip('d21','Sam 的经历','light',['flag','medal','write'],['join','win','later'],
    ['参加比赛。','赢得奖牌。','Later 只说明写故事在后，没有说每天写。']);
  step('d22','两校之后呢',['当前','未来','再问'],n=>stage('cool')+
    (n===0?r(2,i=>glyph('school',40+i*79,58,1.12)):n===1?glyph('guess',80,54,1.35):calendar(80,54,'May')),
    ['现有记录只涉及两所学校。','不能从两所学校推断将来所有学校都用。','五月再询问是计划。']);
  step('d23','农场之行',['同伴','地点','做什么'],n=>stage('park')+
    (n===0?glyph('friends',80,56,1.33):n===1?glyph('barn',80,53,1.41):
      glyph('duck',87,75,1.02)+r(5,i=>d(55+i*10,27+i*6,2.8,gold))),
    ['同行的是姐妹。','地点是农场。','活动是喂鸭。']);
  step('d24','展签三栏',['作品','年代','作者'],n=>stage('desk')+
    glyph('bowl',39,59,.99)+box(76,11,76,88)+
    r(3,i=>band(114,30+25*i,['bowl','1900','?'][i],n===i?jade:slate,57))+
    arrow(61,30+25*n,77,30+25*n,ochre),['作品是一只碗。','年代栏写有 1900。','作者不详，不能补成 Jo。']);
  step('d25','建议与决定',['建议','猜测','决定'],n=>stage(n===2?'room':'day')+
    (n===1?glyph('cloud',72,51,1.18)+glyph('guess',104,37,.65):glyph('friends',81,64,1.01)),
    ['先建议户外见面。','May 表示猜测可能下雨，不能当作已在下雨。','最终同意留在屋内。']);
  story('d26','演出项目','stage',['list','friends','trophy'],['筹划','合作','结果'],
    ['计划一场演出。','一起合作。','A 后需要名词，成功应写成 a success。']);
  icons.raft=r(4,j=>box(-20,-13+j*7,40,7,bark,3))+r(2,j=>l(-11+j*22,-14,-11+j*22,15,ink,2.4));
  step('d27','故事与推荐',['桥没了','造木筏','推荐理由'],n=>stage('lake')+(n===0?glyph('guess',80,56):
    glyph('girl',77,45,.91)+glyph('raft',79,81,1.16)+(n===2?glyph('heart',118,24,.71):'')),
    ['村里失去了桥。','Ana 做了木筏。','推荐理由是她的勇气。']);
  motion('d28','逐渐融入',q=>stage('room')+glyph('friends',116,61,1.15)+glyph('Jo',26+50*q,63)+
    (q>.7?glyph('heart',82,21,.61):glyph('home',27,20,.63)),
    q=>q===0?'刚到时想家。':q>.7?'后来感到自己属于这里。':'主人把我接纳进来。');
  story('d29','共同的目的','light',['map','clock','goal'],['停靠点','时刻表','目的'],
    ['地图标明各停靠点。','接着查时刻表。','两步都为准时到达，不表示已经抵达。']);
  trip('d30','在哪里碰面','lake',['hall','water','bridge'],['hall','river','bridge'],
    ['从大厅出发。','走到河边。','在桥上遇到 Jo。']);
  story('d31','短片的三种信息','stage',['film','key','heart'],['类型','情节','感受'],
    ['首先介绍类型。','男孩发现钥匙是情节。','喜欢结尾是观后感。']);
  // Workplaces, verb-object pairs and division of labour.
  const actionPair=(key,name,labels,people,things,notes,scene='light')=>step(key,name,labels,n=>
    stage(scene)+glyph(people[n],42,54,1.13)+arrow(69,51,92,51)+glyph(things[n],122,55,1.03)+
    band(80,96,labels[n],jade,111),notes);
  const frame=art=>box(-23,-18,46,36,paper,1)+at(0,0,art,.61);
  icons.factory=shape('M-22 20V-8L-5-17V-7L13-17V-7H22V20Z',slate)+box(12,-22,9,16,ink,1)+
    r(3,i=>box(-17+13*i,-1,9,11,sky,1));
  icons.poem=box(-17,-21,34,42,paper,2)+r(5,i=>l(-11,-13+6*i,11-7*(i%2),-13+6*i,slate,2.3));
  icons.photoBird=frame(prop.bird);icons.picture=frame(prop.child);icons.news=frame(prop.note);
  icons.callWindow=monitor(prop.friends);
  icons.guide=together(prop.map,prop.flag,.64);
  icons.coach=at(0,1,kid(blue,'wave'),.9)+at(14,10,prop.ball,.44);
  const strokePen=(q,x=96,y=50)=>at(x,y,box(-28,-36,56,72,ivory)+r(4,i=>l(-19,-21+13*i,-19+(35-i*3)*q,-21+i*13,blue,2.1))+
    glyph('pen',-10+28*q,6,.76));
  step('e0','送货与载人',['看 Amy','看 Tao'],n=>stage('road')+glyph(n?'car':'van',83,68,1.24)+
    glyph(n?'friends':'box',80,25,.74),
    ['Parcels 对应快递员送件。','Passengers 对应出租车司机载客。']);
  step('e1','从图纸到木椅',['画出设计','制成木椅'],n=>stage('desk')+(n?
    glyph('chair',81,57,1.58)+glyph('tool',126,62,.88):
    box(31,10,98,91,blue)+draw('M55 25V84M55 57H102V84M55 42H93V25H55',sky,3)+glyph('pencil',114,34,.89)),
    ['Designer 负责图样。','Carpenter 按设计完成椅子。']);
  motion('e2','从种植到收获',q=>stage('park')+glyph('plant',50,64,1.59)+glyph('basket',126,80,.87)+
    glyph('tomato',56+66*q,37+21*q,.73),'Grow 是种植动作，移动到篮里的 tomatoes 是产品。');
  focus('e3','工作地点','day',['factory','barn'],['工厂','农场'],['Factory worker 在工厂工作。','Farm worker 在农场工作。']);
  actionPair('e4','理想与榜样',['我想写故事','我敬佩的人'],['pen','Jo'],['book','teacher'],
    ['写故事是作家的工作。','Teacher 是榜样，并未说自己的理想改成教师。']);
  pairPeople('e5','爱做的事',['Pat','guest'],['plant','camera'],['Bo 种植','May 拍照'],['Bo 喜欢种植，对应园艺工作。','May 喜欢拍照，对应摄影。']);
  step('e6','工作和地点',['什么职业','哪里工作'],n=>stage('light')+
    glyph(n?'store':'Jo',70,53,1.39)+glyph('bread',n?117:95,64,.83),
    ['Baker 指做面包的人。','Bakery 指工作的面包店。']);
  pairPeople('e7','教授科目',['Jo','Lee'],['art','math'],['Jo 教什么','Lee 教什么'],['Art teacher 教美术。','Maths teacher 教数学。']);
  actionPair('e8','工作对象',['诊所','图书馆'],['vet','guest'],['cat','book'],['Vet 照顾动物。','Librarian 办理图书借阅。']);
  actionPair('e9','职责与家人',['妈妈引导','爸爸做饭'],['guide','bowl'],['friends','rice'],
    ['Guide 给访客带路。','Cook 负责做饭。']);
  actionPair('e10','不同成果',['Kim 写作','Sam 种植'],['pen','plant'],['book','corn'],
    ['小说由 Kim 写作。','Sam 种植玉米。']);
  icons.corn=shape('M-8 18Q-23-21 0-21Q23-21 8 18Z',gold)+r(3,i=>l(-10,-12+7*i,10,-12+7*i,ochre,1.9))+
    shape('M0 19L-20-1Q-20 21 0 20Q20 21 20-1Z',leafy);
  focus('e11','工作产物','light',['wheat','desk'],['农田里','木工坊'],['小麦对应 grow。','桌子对应 make。']);
  actionPair('e12','两种工作愿望',['为人烘焙','带领队伍'],['bread','coach'],['guest','friends'],
    ['Ari 想为别人烘焙。','Sol 想当运动队教练。']);
  actionPair('e13','职业动机',['照顾他人','讲清想法'],['nurse','teacher'],['heart','idea'],
    ['Care for people 支持护士愿望。','Explaining ideas 支持教师愿望。']);
  step('e14','职业环境',['Kai 驾驶','Nia 种植'],n=>stage(n?'park':'sky')+
    (n?r(3,i=>glyph('rose',38+i*42,65-i%2*18,.84)):glyph('plane',77,48,1.43,-12)),['驾驶飞机联系 pilot。','种玫瑰联系 gardener。']);
  step('e15','同一封信的流程',['上午九点','下午两点'],n=>stage(n?'road':'desk')+
    clockAt(36,47,n?2:9,1.14)+glyph(n?'home':'box',115,62,1.04)+flap(n?83:113,n?76:31,n),
    ['At nine 先分拣信件。','This afternoon 指下午两点，接着投递信件。']);
  motion('e16','初稿交给谁',q=>stage('desk')+strokePen(Math.min(1,q*2),58+39*q,56)+
    (q>=.6?glyph('glass',121,66,1.09):glyph('Jo',124,54,.83)),q=>q<.6?'作者撰写初稿。':'编辑检查同一份初稿。');
  actionPair('e17','讲解和描绘',['向导','插画师'],['map','brush'],['talk','picture'],
    ['Explain routes 是口头路线讲解。','Draw scenes 是画出场景。']);
  step('e18','理想中的服务',['Jo 帮宠物','Lee 开车'],n=>stage(n?'road':'room')+
    (n?glyph('bus',80,55,1.67):glyph('vet',50,52,1.28)+glyph('dog',111,63,1.02)),
    ['照顾宠物对应 vet。','想驾驶公交车，对应 bus driver。']);
  step('e19','服务台',['图书室','问路处'],n=>stage(n?'room':'books')+glyph('guest',52,60,1.16)+
    (n?glyph('sign',111,55,.94)+arrow(77,27,131,27):glyph('book',103,60,.97)),
    ['Find books 帮同学找书。','Give directions 是指路。']);
  step('e20','远程合作',['实时交流','展示方案'],n=>stage('desk')+glyph(n?'drawn':'callWindow',80,61,1.55)+
    glyph(n?'folder':'talk',124,26,.73),['Talk live 需要实时通话。','分享文件方便对方查看方案。']);
  step('e21','早与细心',['工作时段','个人品质'],n=>stage(n?'room':'day')+(n?
    glyph('list',74,60,1.39)+glyph('glass',106,44,.87):
    glyph('sun',79,63,1.29)+b(6,66,149,39,leafy,6)),
    ['Early 只说明时间早，没有确定钟点。','逐项核查体现 Lee 的细心。']);
  step('e22','两门课程',['画人像','跳舞'],n=>stage(n?'stage':'room')+(n?
    glyph('dancer',80,57,1.28):glyph('picture',76,58,1.46)+glyph('brush',115,62,.96)),
    ['Learn to paint portraits 对应绘画。','Perform a dance 对应舞蹈。']);
  step('e23','从兴趣到尝试',['喜欢新闻','先采访一人'],n=>stage('light')+glyph('Jo',42,58,1.06)+
    (n?glyph('mic',81,55,.77)+glyph('guest',118,56,.94):glyph('news',102,55,1.08)),
    ['感兴趣的是新闻，同时觉得害羞。','先采访一个朋友，范围没有扩大到一整组人。']);
  actionPair('e24','从作品推断',['照片','诗作'],['camera','quill'],['photo','poem'],
    ['照片是摄影作品。','诗作对应诗人。']);
  step('e25','极地站岗位',['准备餐食','保障通信'],n=>stage('snow')+glyph('home',39,54,.99)+
    glyph(n?'radio':'bowl',113,55,1.08)+(n?glyph('tool',133,81,.64):glyph('spoon',138,78,.74)),
    ['站内餐食由厨师准备。','维护无线电设备对应技术岗位。']);
  actionPair('e26','工具与用途',['相机','地图'],['camera','map'],['photoBird','friends'],
    ['用相机记录鸟类。','地图在这份记录中用于为人带路。']);
  step('e27','从拍摄到剪辑',['机位','剪辑台'],n=>stage('light')+(n?
    r(3,i=>glyph(['picture','photo','film'][i],31+i*49,55,.84))+l(17,85,143,85,teal,4):
    glyph('camera',39,59,1.13)+glyph('guest',120,58,1.14)+dash(66,58,99,40)),
    ['Film the presenter 表示拍摄主持人。','Join the shots 负责把不同镜头接在一起。']);
  actionPair('e28','服务结果',['邮件送达','故事找到了'],['letter','book'],['guest','child'],
    ['信件到了收件人手里。','孩子找到了要读的故事。']);
  pairPeople('e29','为什么工作',['Pat','Lee'],['heart','money'],['Pat 的理由','Mo 的理由'],
    ['Pat 的动机是帮助别人。','Mo 是为了谋生。']);
  step('e30','先找问题再处理',['寄错地方','画面晃动'],n=>stage('cool')+(n?
    glyph('camera',80,51,1.33,-13)+r(3,i=>draw('M'+(32+i*48)+' 84l5-3 6 4',coral,3)):
    glyph('home',38,52,.97)+glyph('home',119,52,.98)+glyph('box',38,78,.82)+glyph('cross',38,21,.62)),
    ['寄错地方要先核对地址。','镜头晃动时对应的是保持机位稳定。']);
  // What was attempted, why it was done, and which outcome is known.
  motion('f0','想赶上与错过',q=>stage('road')+glyph('runner',22+28*q,54,.87)+glyph('bus',86+43*q,68,.98)+
    dash(36+28*q,94,83+43*q,94),q=>q===1?'But 后的结果是没有赶上。':'奔跑说明想赶上公交，车和人的位置只是示意。');
  step('f1','薄荷与原因',['想种什么','为什么种'],n=>stage('light')+glyph('plant',74,60,1.49)+
    (n?r(3,i=>draw('M'+(109+11*i)+' 65q-11-7 0-16t0-16',teal,2.6)):tag(115,84,'mint',63)),
    ['想种的是 mint。','新鲜的气味解释为什么选择它。波纹仅作气味示意。']);
  motion('f2','提前离开的原因',q=>stage('road')+glyph('Jo',20+60*q,65,.83)+glyph('train',123,69,.93)+
    glyph('watch',116,26,.72),'Jo 提前离开是行动，火车快到是她明说的原因，没有具体发车钟点。');
  step('f3','读书为了什么',['完成任务','周日休闲'],n=>stage('books')+glyph('book',49,62,1.19)+
    glyph(n?'happy':'note',111,55,1.06),['To finish my report 表示完成报告。','For fun 表示阅读的乐趣。']);
  step('f4','今天的分工',['代爸爸洗碗','爸爸在哪里'],n=>stage(n?'room':'desk')+glyph(n?'teacher':'child',56,54,1.08)+
    glyph(n?'laptop':'bowl',99,72,1.02)+glyph(n?'moon':'water',128,30,.75),
    ['今天在替父亲洗碗。','Working late 说明临时分工的原因，没有说每天如此。']);
  actionPair('f5','送别卡片',['怎么做','为了谁'],['photo','picture'],['picture','teacher'],
    ['做的是照片卡。','用照片卡向老师表达感谢。']);
  step('f6','告示与来由',['纪念方式','纪念原因'],n=>stage('park')+
    glyph('dog',48,63,1.02)+glyph(n?'boy':'sign',113,56,1.09),
    ['立告示是纪念的方式。','狗找到了走失的男孩，这是原因。']);
  motion('f7','相机与目标',q=>stage('space')+glyph('moon',128,32,1.03)+
    glyph('camera',32+62*q,80-40*q,.75,-18)+trail(34,86,100,54,q,ivory)+
    (q>.8?tag(117,90,'map?',62,blue):''),
    '移动相机演示派送任务。Hoped to map 只是测绘愿望，资料没有说已完成。');
  step('f8','海湾的吸引力',['看海湾','观察沙滩'],n=>stage('beach')+b(5,n?46:84,150,n?58:21,'#c0654b',6)+
    (n?r(30,i=>d(12+14*(i%10),56+18*Math.floor(i/10),2.7,'#f0b992')):tag(80,20,'Hill Bay',88)),
    ['想访问 Hill Bay。','放大红沙的示意，找出吸引人的景物。']);
  motion('f9','走向桥边',q=>stage('lake')+glyph('bridge',115,59,1.47)+glyph('runner',23+63*q,49,.93)+
    (q>.5?glyph('flag',132,23,.75):''),q=>q<1?'移动人物展示 walked to the bridge。':'到桥边的目的是观看比赛，不是参加比赛。');
  focus('f10','尝试与愿望','day',['tennis','friends'],['尝试活动','希望结识'],['正在尝试网球。','结交新朋友是目的，是否实现还不知道。']);
  motion('f11','轻声的目的',q=>stage('space')+glyph('Jo',29,57,.89)+glyph('sleep',128,61,1.04)+
    waveBand(53,59,11,.1+1.72*(1-q),ivory)+band(80,94,'softly',blue,78),
    '向右拖让声音示意变小。So as not to 表示不想把 Jo 吵醒，没有报告实际结果。');
  motion('f12','一起分享',q=>stage('desk')+glyph('guest',30,54,.92)+glyph('Jo',129,54,.91)+
    glyph('bowl',59+49*q,70,.89),'饭菜在两人之间传递是共享的示意。Everyone shared a dish 解释为什么难忘。');
  insert('f13','第一周以后',R('天数示意',1,8,7,'天'),n=>[
    stage('cool')+r(8,i=>b(6+18.5*i,i<n?68:73,16,i<n?25:20,i<n?(i===7?slate:jade):paper,2)+
      title(14+18.5*i,87,String(i+1),15,i<n?paper:ink,11.5))+
    glyph(n===8?'cross':'note',80,35,1.18),'day '+n,
    n===8?'第八格代表之后。停止复习的具体日期未给。':'One week 是有帮助的时间范围。']);
  step('f14','简答和完整句',['直接回答','补主句'],n=>stage('light')+glyph('home',47,54,.91)+glyph('school',112,54,.91)+
    (n?glyph('runner',81,85,.68):'')+band(80,18,'close',jade,79),
    ['Because it’s close. 可以直接回答 why。','完整表达把 We walk 和近的原因连在一起。']);
  step('f15','接触与保护',['复制品','展柜'],n=>stage('room')+(n?
    box(45,15,70,77,sky,5,blue)+glyph('picture',80,52,1.07)+r(6,j=>d(j<3?28:130,26+20*(j%3),2.8,slate)):
    r(3,j=>glyph('picture',30+j*50,42,.86)+glyph('child',30+j*50,84,.67))),
    ['复制品便于更多人看到艺术品。','展柜与灰尘隔开，对应保护作品的目的。']);
  step('f16','义卖与希望',['准备书本','帮助对象'],n=>stage('books')+glyph('book',51,56,1.23)+
    glyph(n?'child':'money',119,52,.96),['给捐出的书定价是行动。','希望帮助年龄更小的读者。']);
  step('f17','日期和用意',['哪一天','为什么'],n=>stage('light')+(n?
    glyph('friends',81,65,1.13)+speech(80,23,'Thanks!',jade):calendar(80,56,'4 May')),
    ['On 4 May 说明时间。','活动设立的目的是感谢志愿者。']);
  motion('f18','观察日记',q=>stage('light')+glyph('plant',41,72-19*q,.48+q*.91)+
    box(87,11,60,86,ivory)+r(5,i=>l(94,83-13*i,139,83-13*i,fog,1.5))+
    l(94,79,95+42*q,79-49*q,teal,3.1)+round(95+42*q,79-49*q,4.2,gold),
    '写日记是行动，追踪生长是目的。图中只有示意趋势，不代表实测高度。');
  motion('f19','上学怎样过水',q=>stage('lake')+glyph('home',28,49,.88)+glyph('school',129,47,.9)+
    glyph('boat',32+95*q,84,.87),'在这里没有桥。移动小船观察上学方式和当地条件的关系。');
  step('f20','故事的去向',['本地记录','留下给谁'],n=>stage('light')+glyph('book',42,56,1.04)+
    (n?glyph('child',121,54,1.07)+waveBand(68,54,6,.63):glyph('mic',107,57,.94)),
    ['记录旧故事是眼下的行动。','So that children can hear them 表达未来用途。']);
  step('f21','碰到问题以后',['打印受阻','改用手绘'],n=>stage('desk')+
    (n?strokePen(1,82,56):glyph('printer',80,57,1.25)+glyph('cross',116,33,.68)),
    ['打印机停止工作。','So 引出由此作出的改变，改成手绘标牌。']);
  step('f22','目的由谁完成',['同一人','另一个人'],n=>stage('room')+glyph('guest',34,57,.91)+
    glyph(n?'Jo':'chair',121,57,1.02)+(n?waveBand(61,51,8):arrow(61,57,91,57)),
    ['我早走，为的是我能得到座位。','我提高音量，目的是让 Jo 听见。']);
  step('f23','冬季与活动',['自然条件','举办活动'],n=>stage('snow')+glyph('town',43,60,.83)+
    (n?round(113,72,20,paper)+round(113,43,15)+d(108,40,2,ink)+d(118,40,2,ink):glyph('cloud',104,31,.94)),
    ['漫长多雪的冬季是当地条件。','雪雕只是雪艺节的示意。活动与自然条件分开表述。']);
  step('f24','赛事开始时',['年份','初衷'],n=>stage('park')+glyph('flag',32,56,.95)+
    (n?glyph('family',100,60,1.28):calendar(107,53,'2012')),['In 2012 说明开始年份。','To bring families together 说明举办初衷。']);
  motion('f25','插入书签',q=>stage('desk')+bookOpen(79,62,2.1)+
    at(108,18+48*q,shape('M-7-17H7V19L0 12L-7 19Z',rose)),q=>q===1?'书签标出页码，帮助找回阅读位置。':'移动书签，想想 Mia 经常遇到的问题。');
  motion('f26','折起桌面',q=>{
    const w=91-65*q;
    return stage('room')+box(11,17,w,77,bark,4)+b(16+w,18,132-w,76,mint,5)+
      arrow(21+w,55,143,55,jade,3)+(q>.6?glyph('art',89,56,1.06):'');
  },'上方是俯视示意。桌面折起，旁边可供美术活动使用的空间增大。');
  step('f27','两种 so 的关系',['观看目的','程度结果'],n=>stage('stage')+glyph('screen',117,41,1.09)+
    glyph(n?'happy':'Jo',n?44:68,74,1.11)+(n?glyph('star',41,26,.74):arrow(23,69,45,69)),
    ['坐近一些，so that 表示想看清。','So funny that 说明有多好笑以及实际笑了的结果。']);
  function install(row){
    const [id,name,key,type,sourceTag,s1,s2,good,miss,why]=row;
    const [g,k]=key.split('-').map(Number),alias=({35:'a',40:'b',41:'c',42:'d',43:'e',48:'f'})[g]+k;
    const order=(g*5+k+s2.length)%2,opts=order?[miss,good]:[good,miss];
    const lesson=({35:route,40:conversation,41:profile,42:edit,43:work,48:purpose})[g];
    const task=lesson({k,type,tag:sourceTag,s1,s2,good,miss,why,order,opts});
    const diagram=diagrams[alias];
    if(!diagram)throw Error('Missing diagram '+alias);
    if(labs[id])throw Error('Duplicate activity '+id);
    const old=task.controls,used=new Set(old.flatMap(q=>q.labels||[])),idx=old.length,extra=diagram.control;
    const axis=extra.labels?C(extra.name,extra.labels.map(z=>used.has(z)?'图中 '+z:z),extra.start):extra;
    const words=task.prompt+(axis.labels?'点右图切换':'拖右图调整')+'「'+extra.name+'」。';
    lab(id,name,'meaning-899-'+key,words,[...old,axis],task.action,(values,show)=>{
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
      const tools=root.querySelector('.meaning899 .project-tools');
      tools.prepend(tools.lastElementChild);
    };
    englishPlayback880(entry,axis);
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const tools=root.querySelector('.meaning899 .project-tools');
      tools.append(tools.firstElementChild);
      const panel=root.querySelector('.meaning899'),stage=panel.querySelector('.project-stage');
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
  install(["english.rule-unless-exception-and-evidence","读出英语规则的一般要求、例外和须核对的条件","35-0","C","Monday/Saturday/book","Open ~on weekdays~.","Call first ~on Saturdays~.","Walk in","Call first","平日通常开放，周六需要先电话确认。"]);
  install(["english.exercise-frequency-scope","按星期和例外条件概括锻炼习惯","35-1","C","Tuesday/Friday/sport","I usually jog ~after class~.","~On Fridays~ I swim instead.","Jog","Swim","频率概括后还要保留星期五的例外。"]);
  install(["english.keep-place-frequency-and-exceptions-in-an-english-cultural-comparison","用英语对比生活习惯时保留地点、频率和材料给出的例外","35-2","C","School day/Holiday/meal","I ~usually~ eat lunch at school.","~On holidays~ I eat at home.","Usually at school","At home","通常在校用餐，假日另记，不能一概而论。"]);
  install(["english.club-announcement-distinguish-entry-requirements-and-optional-items","从英语招募公告辨认加入条件和可选准备","35-3","C","ID card/Pencils/book","~Bring~ your ID card.","Pencils are ~optional~.","Required","Your choice","招募公告把证件列为必备，铅笔可自选。"]);
  install(["english.end-an-english-dream-paragraph-by-returning-to-the-original-aim","用英语写设想结尾时回扣开头并保留条件","35-4","C","Sunny/Wet/map","We'll paint here ~if it's dry~.","~Otherwise~ we'll stay inside.","Paint here","Stay inside","结尾要扣回设想发生的条件。"]);
  install(["english.ask-and-respond-to-permission-with-an-explicit-condition","用英语询问许可并保留回答中的条件","35-5","C","Before six/After six/clock","May I play here? ~Yes, until six~.","The hall ~closes at six~.","Allowed","Closed","许可到六点为止，不能只保留 yes。"]);
  install(["english.offer-read-what-to-buy-and-what-comes-free","从英语买赠告示中分清要购买的商品和可领的赠品","35-6","C","Notebook/Pen/book","~Buy~ one notebook.","~Get~ a free pen.","Pay for it","Gift","buy 所指的是购买对象，免费的物品跟在 get 后面。"]);
  install(["english.beijing-five-lower-combine-every-day-except-with-a-tuesday-to-sunday-sign","合读英语场馆开放牌时对照 except 和 from … to …","35-7","C","Tue 10 am/Mon 10 am/museum","Open ~from 9 am to 4 pm~","every day ~except Monday~.","Open","Closed","先看星期是否例外，再核对开放时段。"]);
  install(["english.attribute-a-traditional-food-origin-story-and-state-its-limits-in-english","用英语标明传统食物由来传说的出处和适用范围","35-8","C","Our town/Other towns/meal","~Local stories~ link it to a feast.","We have ~no records elsewhere~.","A local tale","Unknown","由来标明是本地传说，不能推及别处。"]);
  install(["english.energy-source-output-conditions-and-response","读出能源小卡说明的发电条件和应对办法","35-9","C","Sunny/After dark/sun","Our panels work ~in sunlight~.","~At night~ we use stored power.","Use panels","Stored power","卡片只说明这个系统如何接续供电。"]);
  install(["english.fltrp-wusi-six-lower-distinct-sports-conditions","从英文运动答疑分清常规玩法与特殊条件","35-10","C","Usual game/Tiny court/sport","We play ~five a side~.","~On a tiny court~ we play three.","Five a side","Three a side","分清本组常规安排和场地不足时的特别约定。"]);
  install(["english.jieli6b-wear-p16","从天气短文区分常态与例外","35-11","C","Most days/Yesterday/sun","It is ~usually~ dry here.","~Yesterday~ it rained.","Dry","Rain","昨天的雨和长期通常干燥并不矛盾。"]);
  install(["english.organize-a-safety-leaflet-by-condition-and-audience","在英语安全提示页上把条件与可执行动作配对","35-12","C","Wet floor/Broken step/road","~If the floor is wet~, wait outside.","~If a step breaks~, tell a teacher.","Wait outside","Tell a teacher","把提示卡上明确列出的条件和动作逐一配好。"]);
  install(["english.pep-seven-lower-distinct-not-needed","把英语规则中的非必需条件改写为可自行选择的事项","35-13","C","Map/Ticket/map","You ~don't have to~ bring a map.","You ~must~ bring a ticket.","Optional","Required","没有必要携带地图意味着可以自己选择。"]);
  install(["english.she54-seven-upper-distinct-user-comment","读智能家居评论时找出影响语音识别的条件","35-14","C","Quiet room/Loud room/screen","It heard me ~in a quiet room~.","It missed my words ~in noise~.","Voice picked up","Words missed","同一设备在两个情境中的结果不同，不能省略测试环境。"]);
  install(["english.yilin-seven-lower-distinct-pet-routine","按英文照料计划中的天气条件分派任务","35-15","C","Hot day/Rainy day/plant","~On hot days~ Jo checks the soil.","~On rainy days~ Kim checks it.","Jo checks","Kim checks","两天任务相同，执行人随天气变化。"]);
  install(["english.yilin-seven-upper-distinct-pairing-colours","读懂英语配色笔记中的搭配规则与适用范围","35-16","C","Main title/Notes/book","Use dark blue ~for titles~.","Use grey ~for notes~.","Dark blue","Grey","区分笔记中的使用位置，不能推成所有文字都用一种颜色。"]);
  install(["english.yilin-seven-upper-distinct-wherever","用英语 wherever 保留不论地点的祝福范围","35-17","C","At home/Abroad/chat","I wish you joy ~wherever you are~.","You may be near or far.","At home too","Abroad too","wherever 让祝福同时适用于家里和外地，两处都不能删去。"]);
  install(["english.yilin-seven-upper-distinct-workshop-sign","从英语服装设计工作坊公告提取报名条件和材料","35-18","C","Age 12/Age 10/work","Design class · ~ages 11–14~.","Bring cloth ~if you join~.","Join with cloth","Below age limit","先看年龄范围，符合条件的人再按要求备布。"]);
  install(["english.confirm-a-team-role-by-need-and-qualified-agreement","用英语确认团队分工及其生效条件","35-19","C","Trip approved/Still pending/people","I'll lead ~if the trip is approved~.","~Until then~, no role is final.","I lead","Wait to confirm","分工等到活动获准才生效，不能把拟定说成已经确认。"]);
  install(["english.culture-advice-set-result-urgency-and-exception","在文化礼仪说明中辨认程度结果、立即先后与例外","35-20","C","Guests/Hosts/people","Guests sit ~as soon as~ invited.","~Except for hosts~, all sit first.","Sit when asked","Let guests sit","立即落座有邀请作前提，主人属于例外。这是本例的安排。"]);
  install(["english.fltrp-eight-upper-distinct-exception-today","用 except for 限定英语日记中的总体评价","35-21","C","Lunch/Other parts/meal","The day was great ~except for~ lunch.","The soup was cold.","An exception","Great","except for 限定总体评价中的例外部分。"]);
  install(["english.fltrp-wusi-eight-upper-distinct-next-event","把英语 next time 引导的条件性时间与主句任务对应起来","35-22","C","Next visit/Today/museum","~Next time~ you come, bring a sketch.","~Today~ just look around.","Bring a sketch","Look around","next time 引出的时间和要做的事需要成对记录。"]);
  install(["english.interpret-local-sorting-instructions-and-reduction","按英文投放标牌的适用地点和例外核对废弃物处理","35-23","C","Clean paper/Wet paper/book","Here we take paper ~except wet paper~.","~Ask staff~ about wet sheets.","Use this bin","Ask staff","限定本处标牌，先核材料再看是否属于例外。"]);
  install(["english.kepu8-learner-match-strategy-to-specific-stage-of-word-difficulty","给具体的英语词汇障碍选合适的练习并保留适用范围","35-24","C","New sound/New meaning/book","~For sounds~, repeat after Jo.","~For meaning~, read the example.","Repeat aloud","Read in context","先分清卡在读音还是词义，再选相应练习。"]);
  install(["english.kepu8-lower-except-membership","辨别 except 排除的人员范围","35-25","C","Pat/Lee/people","~Everyone except Pat~ joined.","Lee was in this group.","Did not join","Joined","except 明确排除 Pat，Lee 属于未被排除的组员。"]);
  install(["english.pep-eight-lower-distinct-minimal-correction","用英文科普原句中的例外证据订正绝对判断","35-26","C","Penguins/Eagles/duck","~Some birds~ cannot fly.","Penguins swim. ~Eagles fly~.","Cannot fly","Can fly","企鹅这个反例可以纠正所有鸟都会飞的绝对说法。"]);
  install(["english.read-shopping-offers-with-eligibility-and-final-payment","读英语购物广告和结账说明时核对优惠范围","35-27","C","Blue bag/Red bag/work","~Only blue bags~ are half price.","Other colours are ~full price~.","Pay half","Pay in full","看清促销附带的颜色范围，不能只抄折扣。"]);
  install(["english.she54-eight-upper-distinct-game-revision","按英文团队活动方案区分限制条件、试做结果和修改步骤","35-28","C","Six players/Ten players/sport","Our trial fits ~six players~.","~For more~ we make two groups.","One group","Two groups","试做记录说明容量，修改办法用在人数超出时。"]);
  install(["english.where-wherever-answer-where-an-action-applies","用 where、wherever 从句确定行动适用地点","35-29","C","At a sign/No sign/road","~Wherever~ you go, carry a map.","Stop ~where~ you see a sign.","Carry and stop","Carry the map","随身带图的范围是所有地点，停下另有地点条件。"]);
  install(["english.yilin-eight-upper-distinct-proverb-share","为英文学习格言分享选择具体经历与适用范围","35-30","C","Spelling/Travel time/book","Practice helped ~my spelling~.","We ~didn't test~ anything else.","Evidence here","No evidence","具体经历能支持拼写练习，不能推出所有任务都有效。"]);
  install(["english.bnu-nine-upper-track-permission-changes-with-a-return-time","用年龄线索转述英语家庭许可条件与本人感受的变化","35-31","C","Age nine/Age twelve/people","~At nine~, no solo trips. I felt sad.","~At twelve~ I could go. I was glad.","Not yet allowed","Allowed","年龄变化伴随许可和感受变化，转述时保留两个时间点。"]);
  install(["english.fltrp-wusi-nine-distinct-island-limit","辨认英文旅游方案中由限制条件引出的解决办法","35-32","C","Before five/After five/map","The road ~closes at five~.","~After five~ take the train.","Road available","Take the train","道路限时引出备选交通办法。"]);
  install(["english.pep-nine-upper-distinct-memory-cue","在英文提醒语中识别触发线索和待办事项","35-33","C","Bell rings/Before bell/clock","~When the bell rings~, collect bags.","~Before that~ keep reading.","Collect bags","Keep reading","铃声是触发任务的线索，之前的安排不同。"]);
  install(["english.read-english-sayings-by-advice-context-and-limit","结合场景解释英语俗语的劝告和适用条件","35-34","C","Not checked/Checked twice/lens","~Look before you leap~.","Check your plan ~before acting~.","Review the plan","Ready to decide","这句俗语提醒行动前先核实，核实过也仍需自己判断。"]);
  install(["english.read-in-case-as-a-precaution-taken-before-a-possible-event","用英语区分 in case 的预先准备和事后行动","35-35","C","Before rain/Raining/map","Pack a coat ~in case~ it rains.","Put it on ~when~ it rains.","Pack the coat","Wear the coat","in case 引出可能情况，准备动作发生在下雨之前。"]);
  install(["english.sflep-nine-upper-pair-each-case-with-the-right-rule-in-an-interview-memo","在英语采访纪要中逐案对应事实和适用的规则解释","35-36","C","Mia/Jo/book","~Late returns~ need a note.","Mia was late. Jo was ~on time~.","Note needed","No late note","先核对两人的归还事实，再逐一套用逾期规定。"]);
  install(["english.sh9-food-read-a-quiz-score-grid-with-the-right-answer-and-interpretation-boundary","按英语问答表的行列追踪分值和适用范围","35-37","C","Team A/Team B/bars:3:1","~Team A~ gets three for each win.","~Team B~ gets one in its game.","Three points","One point","本表分赛制记分，不能跨行借用另一队的分值。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-colour","按英文文化交流信保留颜色使用的条件与文化范围","35-38","C","Our fair/Another fair/people","~At our fair~ red means welcome.","Other fairs ~may differ~.","Welcome","Check locally","局部文化说明保留场合，换到别处先核实。"]);
  install(["english.check-your-paraphrase-to-repair-group-misunderstanding","用英语复述自己听懂的意思再请对方确认","40-0","chat","复述刚听到的请求","Bring the map ~after lunch~.","So you need it ~after lunch~?","After lunch.","Before lunch.","复述原意并用问句确认，保留午饭后的时间。"]);
  install(["english.correct-a-name-in-a-guessing-game","听懂猜名字时的英文更正","40-1","chat","记录更正后的名字","Are you ~Ben~?","No, I'm ~Dan~.","Dan","Ben","开头是猜测，第二句才是本人介绍。"]);
  install(["english.sh54-six-correct-a-negative-travel-check","辨明英语出行核实中的否定并用完整句澄清","40-2","road","核对出行方式","Did you go ~by bus~?","No, I ~took a train~.","I went by train.","I went by bus.","完整澄清句同时改掉原猜测和出行方式。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-repair-route","用英语复述问路步骤确认自己是否理解准确","40-3","map","复述转弯处","Turn ~left after the bank~.","Left ~after~ the bank, right?","Past the bank, then left.","Turn right before the bank.","句末 right 表示请求确认，方向由 left 决定。"]);
  install(["english.renai8l-check-an-unknown-english-word-against-two-clues-without-overclaiming","在英语阅读中标出疑点，用两条线索澄清到可证范围","40-4","lens","航班是否已经出发","The board still says ~waiting~.","We have ~no departure time~ yet.","Departure time unknown.","It left at noon.","两条线索都没有给出离开时刻。"]);
  install(["english.sh9-family-choose-between-requesting-a-repeat-and-checking-an-understood-detail","按漏听范围选择英语重说、复核或澄清请求","40-5","clock","只漏听了时刻","We meet at the gym at …","I missed ~only the time~.","What time did you say?","What place did you say?","地点已知，针对漏听的时间追问。"]);
  install(["english.ask-repeat-specific-missing-detail","没听清时请对方再说一遍或复核一处信息","40-6","chat","整句话都没听清","The line went quiet.","I ~missed the whole sentence~.","Could you say that again?","Did you say Tuesday?","完全漏听可以直接请求重说，避免凭空加入日期。"]);
  install(["english.beijing-three-lower-keep-two-weather-features-after-no","读英语天气电话时分清被否定的猜测和补充的两项实况","40-7","sun","记录两项实况","Is it ~snowing~ there?","No, it's ~cold and windy~.","Cold and windy.","Snowy and cold.","保留冷和有风两项，去掉被否认的下雪。"]);
  install(["english.beijing-three-upper-keep-the-corrected-travel-count","把英语出行点名中改口后的数字记入名单","40-8","people","出行点名人数","There are ~fifteen~ of us.","Sorry, make that ~fifty~.","50 people","15 people","make that 指向改口后的数字，留意重音与词尾。"]);
  install(["english.beijing-three-upper-replace-a-zoo-guess-with-what-is-seen","把英语看动物时的第一猜改成有依据的介绍","40-9","duck","按所见更正动物名称","Is it a ~cat~?","No, look at the bill. It's a ~duck~.","It's a duck with a bill.","It's a cat with paws.","第二句用具体特征纠正第一句的猜测。"]);
  install(["english.confirm-a-guessed-object-and-supply-a-correction","用简短的英语答句确认或纠正物品猜测","40-10","book","用简答纠正物品猜测","Is this your pencil?","It's ~my pen~, not a pencil.","No, it isn't. It's my pen.","Yes, it is.","回答既要表明否定，又要给出正确的物品。"]);
  install(["english.pep-three-lower-distinct-search-clues","在英文找物对话里利用否定回答更新位置猜测","40-11","lens","更新钥匙位置","Are the keys ~in the bag~?","No, they're ~on the desk~.","Look on the desk.","Look in the bag.","否定的地点要从找物清单里删掉。"]);
  install(["english.jieli5b-route-clarify-a-vague-location-question-by-naming-the-destination","初问只得到字面回复时补上真正要找的地点","40-12","map","补问真正需要的信息","Do you know the way to the pool?","Yes, I ~do~.","Where is the pool?","Do you know the way?","第一问只确认对方知道路，接下来要明确问地点。"]);
  install(["english.pep-five-upper-original-final-agreement","分清先提出的办法和最后的约定","40-13","sport","区分提议和约定","Let's ~play ball~.","Let's ~swim~ instead. Agreed!","Go swimming.","Play ball.","instead 更换办法，Agreed 表示这次已有确认。"]);
  install(["english.beijing-six-upper-track-the-final-outfit-after-feedback","从英语服装讨论中追踪被否定的提议与最后搭配","40-14","work","留下最后搭配","How about the ~red hat~?","No, the ~blue hat and jeans~.","Blue hat and jeans.","Red hat and jeans.","被否定的是红帽子，最后确定蓝帽子和牛仔裤。"]);
  install(["english.correct-an-english-account-and-say-what-was-done-to-put-it-right","用英语如实更正自己的说法并交待补救行动","40-15","book","更正并说明补救","I said I'd ~sent the file~.","I hadn't. I'll ~send it now~.","Not sent yet. Send it now.","Sent yesterday.","如实改正原说法，说明接下来会补做的动作。"]);
  install(["english.fj6b-wish-p45","区分同伴的猜测和本人的回答","40-16","people","记录 Jo 的偏好","I think Jo likes ~dancing~.","Jo says, \"I prefer ~singing~.\"","Jo prefers singing.","Jo prefers dancing.","本人直接说出的偏好优先于同伴猜测。"]);
  install(["english.jieli6a-separate-chant-questions-from-the-answer","把英语歌谣里猜测的动作与最终回答分开","40-17","chat","听清最后回答的动作","Are you ~jumping~?","No, I'm ~clapping~.","Clapping","Jumping","问句中的动作只是猜测，最终回答用现在进行时。"]);
  install(["english.pep-six-upper-original-phone-confirmation","区别电话里提出的办法和双方确认的安排","40-18","clock","电话里确认的会面时刻","Could we meet at ~four~?","~Five~ works better. See you at five!","Five o'clock","Four o'clock","最后复述的时刻才是约定。"]);
  install(["english.she54-six-upper-distinct-survey-concession","在英语校园调查中根据回答里的修正信息记录同伴习惯","40-19","road","校园调查，最终的频率","Do you walk ~every day~?","Only ~twice a week~ now.","Twice a week.","Every day.","only 限定当前频率，不能沿用问题里的猜测。"]);
  install(["english.fltrp-seven-upper-distinct-future-followup","用英语 will 区分确认计划与追问细节","40-20","clock","计划已定，追问日期","Will you visit us?","Yes, ~I will~.","When will you come?","Will you visit us?","已经确认会来，下一步问什么时候。"]);
  install(["english.fltrp-seven-upper-distinct-helper-followup","根据英语动物搭档访谈笔记补问尚缺的一项信息","40-21","animal","补问记录缺的字段","My dog is three years old.","My notes lack its ~name~.","What's its name?","How old is it?","已有年龄记录，只需补问名字。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-clarification","用英语区分请求重复、解释词义与核对理解","40-22","book","请对方解释生词","The place was ~crowded~.","I heard the word, but don't know it.","What does crowded mean?","Could you speak louder?","听清声音但不懂词义时，要请求解释。"]);
  install(["english.pep-seven-upper-distinct-farm-plans","根据同伴追问补全英语农场设计说明","40-23","plant","补全农场设计说明","Where will the trees go?","~Along the north side~.","Trees on the north side.","No trees planned.","同伴追问位置，回答应补在种植区域栏。"]);
  install(["english.she54-seven-upper-distinct-film-decision","跟踪英语选片对话从最初提议到双方最后同意的片名","40-24","screen","最后同意的片名","Shall we watch ~Lake Day~?","~Red Kite~ instead? Yes, let's!","Red Kite","Lake Day","读到双方同意的一轮再登记，片名为本题虚构。"]);
  install(["english.spell-name-and-check-confusable-letter-sequence","逐字母确认英语姓名的拼写并明确改动位置","40-25","chat","逐字母改正姓名","Is that ~M A Y~?","~M A E~, with an E at the end.","Mae, final E.","May, final Y.","保留前两个字母，指出末位从 Y 改成 E。"]);
  install(["english.yilin-seven-upper-distinct-outing-dialogue","从英语出游讨论分清提出建议和最终同意的计划","40-26","map","出游最后决定","We could go to the ~park~.","We agreed on the ~lake~.","The lake.","The park.","could 提出一种可能，agreed on 给出最后方案。"]);
  install(["english.kepu8-lower-choose-a-reading-strategy-by-question","按阅读疑问选择英文预测或澄清策略","40-27","book","这一步要澄清什么","I can't tell who ~they~ refers to.","~Look back~ at the names.","Check the previous line.","Guess the ending.","疑问是代词指谁，回看已出现的人名更合适。"]);
  install(["english.ljpep-eight-upper-distinct-interview-shift","核对英语多轮爱好访谈里每个追问需要补充的信息","40-28","sport","采访还缺频率","I play tennis ~at school~.","We know where. Ask ~how often~.","How often do you play?","Where do you play?","先划掉已经补齐的地点，再问频率。"]);
  install(["english.pep-eight-lower-distinct-greeting-surprise","从英文跨文化问候对话听出误解怎样得到澄清","40-29","chat","这次问候有没有发出邀请","Was that an invitation to lunch?","No, ~just a greeting~ here.","A greeting this time.","A lunch invitation.","保留这次对话的适用情境，不能推到所有问候。"]);
  install(["english.yl-eight-tell-an-offer-from-an-accepted-arrangement","从天气电话对话辨别提议和已接受的帮助","40-30","sun","确认对方接受的帮助","Shall I bring an ~umbrella~?","~Yes~, please. It's raining.","Bring an umbrella.","No help wanted.","从直接回应判断这项提议是否被接受。"]);
  install(["english.bnu-nine-upper-diagnose-an-overtime-speech-before-changing-volume","按英文演讲反馈区分超时、听不清和缺少目光交流的改法","40-31","people","发言听不清如何修改","You finished ~on time~.","But we ~couldn't hear~ the end.","Speak up at the end.","Make the talk shorter.","时间符合要求，反馈指向最后一段的可听度。"]);
  install(["english.oral-correction-and-check-intonation","口头澄清时突出更正项并追问待确认项","40-32","clock","改时间，确认地点","Not ~three~. Meet at ~four~.","Is it still ~Room Two~?","Four. Check the room.","Three in Room Two.","时刻已经更正，教室仍在等待答复。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-scope-talk","追踪英文小组讨论中最终保留和删去的内容","40-33","book","小组讨论的定稿","Let's add a ~map and a photo~.","~Keep the map~. Drop the photo.","Map only.","Map and photo.","keep 和 drop 指向相反处理结果，定稿只留下地图。"]);
  install(["english.ask-about-food-and-answer-for-yourself","围绕同一道菜轮流询问和回答喜好","41-0","meal","问同一道菜/回答","Do you ~like~ this soup?","Yes, ~I do~.","Do you like it?","Yes, I do.","换人问答仍围绕 soup，回答与助动词 do 呼应。"]);
  install(["english.beijing-three-lower-give-a-place-based-season-reason","用英语说喜欢的季节时补上地点和在那里能做的事","41-1","map","喜欢的季节/地点与活动","I like ~spring~ best.","I fly kites ~in the park~.","Spring","Kites in the park","补充做什么和在哪里，才把季节偏好讲具体。"]);
  install(["english.beijing-three-lower-hear-reasons-for-opposite-weather-likes","从同一天气下不同的英语活动愿望听懂相反的喜好","41-2","sun","Jo 的愿望/May 的愿望","~Jo~ wants to play in the snow.","~May~ wants to stay indoors.","Play outside","Stay inside","同样的天气可以对应不同愿望，先听准人名。"]);
  install(["english.beijing-three-lower-write-can-and-like-from-two-clues","给英文冬日小记分开填写可以做的事和喜欢做的事","41-3","night","有条件做/更喜欢做","I ~can~ ski in winter.","I ~prefer~ reading by the fire.","Ski","Read","能做一件事不等于最想做它。"]);
  install(["english.beijing-three-upper-pair-a-colour-preference-with-the-speakers-example","给喜欢的颜色配上说话人举的物品","41-4","book","最喜欢的颜色/举出的物品","I like ~green~ best.","Look at my green ~bag~.","Green","A bag","物品为偏好提供例子，分栏时保留颜色和实物。"]);
  install(["english.distinguish-having-a-pet-or-object-from-liking-it","在英语调查中分清拥有和喜欢","41-5","sport","已经拥有/更喜欢","I ~have~ a football.","I ~like~ tennis more.","A football","Tennis","have 表拥有，like 表喜欢，不能从拥有推断最爱。"]);
  install(["english.likes-preference-turn-and-record","询问和记录不同人的英语喜好","41-6","meal","Lee/Bo","~Lee~ likes rice.","~Bo~ likes noodles.","Rice","Noodles","两人面对相同食物问题，记录时不能对调。"]);
  install(["english.pep-three-lower-distinct-plate-choice","在英文食物喜好短句中找出说到的两类食物","41-7","meal","第一类/第二类","First, I like ~fruit~, such as pears.","I also like ~fish~.","Fruit","Fish","pears 是水果的一个例子，鱼才是提到的另一类。"]);
  install(["english.pep-three-upper-two-lists","把英语动物的类别和个人喜欢分成两套记录","41-8","duck","动物类别/个人喜好","A duck is ~a bird~.","I like ~rabbits~ best.","Bird","Rabbit","分类和个人喜好可以在同一段材料中出现。"]);
  install(["english.separate-dislike-from-the-next-food","辨认早餐对话里不喜欢和喜欢的食物","41-9","meal","早餐不喜欢/早餐喜欢","I ~don't like~ cold milk.","I ~love~ warm porridge.","Cold milk","Warm porridge","听清否定，分开记录两个不同的食物。"]);
  install(["english.state-an-animal-preference","用英语介绍自己喜欢的动物","41-10","animal","喜欢的动物/喜欢的原因","I ~like cats~.","They are ~playful~.","Cats","Playful","第一句介绍喜欢的对象，第二句写出特点。"]);
  install(["english.pep-four-upper-original-trait-evidence","用经常做的事解释为什么喜欢这位朋友","41-11","people","朋友的做法/我的看法","Jo ~often waits for me~.","I like Jo because she's ~kind~.","Waits for me","Kind","常见行为给人物评价提供具体支撑。"]);
  install(["english.separate-timetable-facts-from-favourite-subjects","分清英文课表和个人喜欢的科目","41-12","book","课表事实/最喜欢","We ~have maths~ today.","I ~love art~ most.","Maths","Art","上了什么课不直接说明偏好。"]);
  install(["english.beijing-five-upper-favourite-versus-hard-for-me","从英语同伴谈话分清最喜欢、觉得难和学得好","41-13","book","最喜欢/擅长","I ~love art~. It's hard.","I'm ~good at maths~.","Art","Maths","难度高仍然可以喜欢，也不能把擅长自动当成最爱。"]);
  install(["english.beijing-five-upper-support-a-favourite-festival-with-a-memory","给最喜欢的节日配一件能支持理由的英文小事","41-14","people","喜欢的节日/具体理由","My favourite is the ~Spring Festival~.","We ~make dumplings together~.","Spring Festival","Family cooking","从共同做饺子的经历说明为什么期待这个节日。"]);
  install(["english.explain-a-book-preference","说明更喜欢哪本英文读物及理由","41-15","book","更想读/比较理由","I prefer ~the river book~.","It has ~clearer maps~.","River book","Better maps","prefer 指向选择，比较级 clearer 给出理由。"]);
  install(["english.jieli5a-jobs-separate-a-liked-activity-from-a-skill-others-have-noticed","从故事区分角色的兴趣和别人观察到的本领","41-16","people","人物兴趣/旁人观察","Jo says, \"I ~love dancing~.\"","Lee says, \"Jo can ~draw well~.\"","Dancing","Drawing","第一句来自本人，第二句是旁人观察到的本领。"]);
  install(["english.jieli5a-subject-keep-a-liked-class-apart-from-classes-listed-for-one-day","从问答区分最喜欢的科目和某天列出的全部课程","41-17","book","周一课程/最喜欢","~On Monday~ I have art and PE.","I ~like PE best~.","Art and PE","PE","列完当天课程以后再找 best 限定的那一门。"]);
  install(["english.jieli5b-direct-best-preference-and-difficult-task","区别 like ... best 选出的最爱与 difficult 描述的困难","41-18","book","最喜欢/觉得难","I like science ~best~.","Writing is ~difficult~ for me.","Science","Writing","最高偏好和难度属于两种判断。"]);
  install(["english.jieli5b-hobby-read-really-as-strength-of-liking-without-inventing-frequency","用 really 看出喜欢程度，保持频率待查","41-19","sport","喜爱程度/练习频率","I ~really~ like skating.","I ~didn't say how often~.","Very much","Not given","really 加强喜爱程度，不能推出每天都练。"]);
  install(["english.jieli5b-season-separate-a-favourite-from-an-activity-available-in-another-season","辨清最喜欢的季节和另一个季节里也会做的事","41-20","sun","最爱的季节/冬天也会做的事","~Summer~ is my favourite.","I also ~run~ in winter.","Summer","Run","在某个季节做活动不能直接说明它是最爱。"]);
  install(["english.pep-five-upper-original-favourite-day-reason","按社团活动解释最喜欢哪一天","41-21","clock","最喜欢哪天/当天安排","I ~love Friday~ most.","We have ~chess club~ then.","Friday","Chess club","then 回指星期五，社团安排说明了理由。"]);
  install(["english.fj6b-class-p52","从课堂活动推断未来喜欢的学科","41-22","plant","现在的活动/将来可能喜欢","I like ~watching plants grow~.","I ~may enjoy biology~ later.","Watch plants","Maybe biology","从活动推测学科偏好，保留 may 的语气。"]);
  install(["english.jieli6a-fill-an-animal-profile-using-good-at-plus-an-activity","写英语动物简介时区分擅长的活动与喜欢的食物","41-23","animal","擅长的事/喜欢的食物","My cat ~climbs well~.","It ~loves fish~.","Climbing","Fish","动作本领和食物偏好属于简介中的不同栏目。"]);
  install(["english.separate-a-profile-hobby-from-a-dream","从英文个人主页分清爱好和理想","41-24","work","现在的爱好/未来理想","I ~collect stamps~.","I ~want to be a pilot~.","Collect stamps","Become a pilot","从主页里的时间和意愿词区分当前和未来。"]);
  install(["english.fltrp-seven-lower-distinct-favourite-clue","从英语饮食回忆中的比较与重复选择辨别最爱","41-25","meal","比较后选择/再次选择","I ~prefer pears~ to apples.","I picked ~pears again~ today.","Pears over apples","Pears again","偏好判断由直接比较和重复选择共同支持。"]);
  install(["english.pep-seven-lower-distinct-script-facts","用英语参观文字稿核对喜欢的动物和理由","41-26","duck","参观时最喜欢/理由","I liked the ~ducks~ best.","They ~swam in a line~.","Ducks","Swim in a line","观察到的队形为喜欢这种动物提供具体理由。"]);
  install(["english.pep-seven-upper-distinct-object-activity","用物品和动作的不同证据说明家人的爱好","41-27","people","物品线索/行动线索","Dad has a ~camera~.","He often ~takes bird photos~.","A camera","Photographs birds","物品是一条线索，经常拍鸟的行动能进一步说明爱好。"]);
  install(["english.she54-seven-upper-distinct-opinion-scope","分清英语对话里喜欢单件设备和不满联动方式","41-28","screen","设备本身/联动方式","I ~love this lamp~.","I ~dislike the automatic link~.","Like the lamp","Dislike the link","喜欢设备与不满意联动可以同时成立。"]);
  install(["english.yilin-seven-upper-distinct-family-hobby","在英文家庭爱好短文中识别共同参与和个人偏好","41-29","people","一起参与/个人偏好","We ~all cook~ on Sundays.","I ~prefer gardening~.","Cooking","Gardening","家人一起做的事不一定是每个人最喜欢的事。"]);
  install(["english.bnu-nine-upper-keep-a-music-dislike-tied-to-the-setting","说明英语音乐偏好时保留具体场合和不喜欢的原因","41-30","chat","阅读时喜欢/不喜欢的原因","I like ~quiet music when I read~.","~Loud beats distract~ me.","Quiet music","Lose focus","保留阅读场合和分心原因，不能推成任何时候都讨厌音乐。"]);
  install(["english.fltrp-wusi-nine-distinct-activity-choice","核对英文偏好短文中人物喜欢挑战的是哪一方面","41-31","sport","享受的挑战/不感兴趣","I ~love learning new moves~.","I don't care about ~winning~.","New moves","Winning","喜欢挑战自己的动作，不等于追求比赛名次。"]);
  install(["english.yilin-nine-upper-distinct-film-genre-versus-title","区分英语观影交流中的片种偏好和具体片名","41-32","screen","影片类型/示例片名","I like ~comedies~ best.","~Funny Rain~ is my pick today.","Comedies","Funny Rain","喜剧是类别，课堂虚构片名属于今天选的一部作品。"]);
  install(["english.use-peer-teach-back-to-check-english-understanding","英语小组互教后，用复述核实彼此理解","42-0","1","示范/复述/确认","I showed Jo a ~fold~.","~Jo~ explained it back.","I ~checked~ the steps.","I told Jo to stay quiet.","互教时让同伴用自己的话说回去，才能知道哪里没讲清楚。"]);
  install(["english.yilin3-repair-only-the-unsupported-part-of-a-fruit-story-claim","依据英语分镜只纠正复述中说错的一处","42-1","1","第一幕/第二幕/第三幕","Sam ~lost~ a cap.","A girl ~found~ it.","Sam ~thanked~ her.","A boy found it.","只改第二幕中的人物，其他两幕不用改写。"]);
  install(["english.respect-an-explicit-boundary-with-an-english-alternative","用英语复述个人界限并提出可拒绝的替代方案","42-2","2","界限/替代/选择","Please ~don't~ post my photo.","We could share a ~drawing~.","You ~can say no~.","You must say yes.","提出替代方案时还要让对方能拒绝。"]);
  install(["english.retell-scenes-with-the-right-helper","按场景复述谁先做事、谁来帮忙","42-3","0","先行动/帮忙/结果","~Jo~ took out the map.","~Ben~ found the path.","~Both~ reached the farm.","Ben took out the map.","保留最先行动的人与后来帮忙的人各自做的事。"]);
  install(["english.beijing-six-upper-retell-a-day-inside-a-longer-holiday","用英文时间提示复述假期中一天的活动和感受","42-4","1","早上/下午/感受","We ~swam~ in the morning.","We ~rested~ after lunch.","It was ~relaxing~.","We rested before breakfast.","复述保留午饭后的时间线索和这一天的感受。"]);
  install(["english.summarize-how-a-hobby-helps","用问题、关键行动和结果概括爱好故事","42-5","2","困难/行动/结果","My kite ~fell~.","I ~changed~ the tail.","It ~flew~ at last.","It never flew.","用行动后的结果收住故事，不要重复最初的困难。"]);
  install(["english.pep4-family-use-peer-recall-to-check-a-why-rules-help-presentation","用同伴复述核对家庭约定介绍有没有讲清原因","42-6","1","约定/原因/复核","We ~take turns~ cooking.","It gives Dad ~a rest~.","Jo repeated ~why~.","Dad wants more work.","解释约定要保留分工的原因，让同伴能说出来。"]);
  install(["english.beijing-six-lower-find-where-a-speech-turns-to-the-future","从英语毕业发言中找出由回忆转向展望的句子","42-7","2","回忆/过渡/展望","I ~remember~ our first day.","~Now~ we are leaving.","~Next year~ I'll visit.","I visited last year.","用时间词识别从回忆转向未来的变化。"]);
  install(["english.beijing-six-upper-retell-a-health-visit-in-time-order","从英语问诊对话中按实际先后复述经历","42-8","0","开始/随后/讲述","~First~ I came home.","~Then~ I felt tired.","I ~told~ the nurse later.","I felt tired before I got home.","按本人说的时间顺序复述经历，不添加原因。"]);
  install(["english.beijing-six-upper-summarise-a-railways-before-and-after","按通车前、通车和影响概括英文铁路短文","42-9","2","通车前/通车/影响","Trips ~took a day~.","The ~railway opened~.","Now it takes ~two hours~.","Now it takes two days.","把通车后的具体时长与过去的记录分开。"]);
  install(["english.organize-a-short-english-biography-by-dated-actions-and-results","按人物、年份和成果组织英语人物小传","42-10","1","人物/年份/成果","Mia is ~an artist~.","~In 2020~ she held a show.","She ~won a prize~.","She held the show in 2022.","年份要与相应的展览事件对应，人物和成果保持不变。"]);
  install(["english.pep-six-upper-original-picture-sequence","借助三张图卡复述一次游览","42-11","1","图一/图二/图三","We ~entered~ a park.","We ~crossed a bridge~.","We ~left by boat~.","We crossed by plane.","用三幅场景中的动作定位游览路线。"]);
  install(["english.story-resolve-conflict-from-two-perspectives","从英语短篇复述双方的需要和解决冲突的办法","42-12","1","甲需要/乙需要/协商办法","I need ~quiet~.","Jo needs to ~practise~.","We chose ~separate rooms~.","Jo needs silence too.","分开说出双方的需要，才看得出为什么要协商。"]);
  install(["english.fltrp-seven-lower-distinct-profile-opinion","用英语为旅行者简介选择身份与成就材料","42-13","2","身份/路线/成果","Lee is ~a traveller~.","She crossed ~three hills~.","She ~mapped the trail~.","She discovered a new island.","根据确有记录的路线和成果介绍旅行者。"]);
  install(["english.fltrp-seven-upper-distinct-summary-place","在英文故事摘要中保留人物、地点与起止事件","42-14","0","人物地点/开始/结束","~Mo~ was at the ~lake~.","He ~lost his bag~.","He ~got it back~.","Mo was in a city shop.","用人物和地点定位故事，再讲清起点和结局。"]);
  install(["english.yilin-seven-lower-distinct-changed-size","由英文童话梗概中的身体变化推断行动结果","42-15","1","阻碍/变化/结果","The door was ~too low~.","The giant ~became small~.","He could ~go through~.","The giant grew taller.","体形变小可以解释为什么后来能通过小门。"]);
  install(["english.distinguish-weather-readings-from-forecasts-and-design-uses-in-a-summary","写英文摘要时分开实测量与数据应用","42-16","1","量什么/记录/用途","We measured the ~table~.","It was ~two metres~ long.","We ~planned a cover~.","It was twenty metres long.","实测长度和准备做什么是两类信息，数字和单位要一并复核。"]);
  install(["english.fltrp-eight-lower-distinct-speech-summary","用英语演讲中的两类经历核查摘要是否全面","42-17","1","校内/校外/收获","I ~led a school club~.","I ~helped at the library~.","Both taught me to ~listen~.","I only worked at school.","摘要要同时覆盖校内和校外两种经历。"]);
  install(["english.fltrp-eight-upper-distinct-listening-story","写英文和解故事时用复述对方需要表现理解","42-18","2","听见/复述/确认","I need ~more time~.","You need ~another day~.","~Is that right~?","I won't listen.","先说回自己理解的需要，再向对方核实。"]);
  install(["english.good-read-preserve-what-prevents-the-next-action-in-an-english-retelling","用英文复述保留眼下目标和下一步受阻的原因","42-19","1","眼下目标/受阻/下一步","We ~want to print~.","The printer ~has no paper~.","We ~need to refill~ it.","The printer is ready.","缺纸是当前受阻的原因，不能把下一步写成已完成。"]);
  install(["english.keep-an-exact-book-quotation-separate-from-summary-and-opinion","在英文读书日志中分栏登记引语、摘要和评价","42-20","2","原话/摘要/感想","Jo said, \"~Wait for me~.\"","Jo ~asked us to wait~.","It was ~a moving scene~.","The story gives a waiting time.","原话和摘要可互相核对，感想属于读者评价。"]);
  install(["english.kepu8-lower-irregular-win-and-write","用 won 与 wrote 复述过去相连的事件","42-21","2","起点/获奖/后来","Sam ~joined~ a contest.","Sam ~won~ a medal.","Sam ~wrote~ a story later.","Sam writes it every day.","过去的两个动作分别用 won 和 wrote 保留事件顺序。"]);
  install(["english.kepu8-money-summarize-current-payment-scope-and-uncertain-future","用英语分别复述当下使用范围和仍未知的未来情况","42-22","1","现状/将来/待查","~Two schools~ use it now.","Its ~future is unknown~.","We'll ~ask again~ in May.","Every school will use it.","两所学校的现状不能证明将来的普及范围。"]);
  install(["english.pep-eight-upper-distinct-holiday-companion","用英文假期摘要的介词区分同伴和去处","42-23","0","同伴/去处/活动","I went ~with my sister~.","We went ~to the farm~.","We ~fed the ducks~.","I went with my teacher.","with 后说同伴，to 后说目的地。"]);
  install(["english.sh8-heritage-repair-one-unsupported-detail-in-an-otherwise-accurate-art-record","校订英文艺术史摘要时，只改缺证的细节","42-24","2","作品/年代/署名","The card shows ~a bowl~.","It dates to ~1900~.","The maker is ~unknown~.","It was made by Jo.","展签没有署名，只删去无依据的作者信息。"]);
  install(["english.sh8-learn-by-doing-recap-a-speakers-event-prediction-separately-from-a-group-decision","复述英语讨论时分开建议、个人预测和团队已定事项","42-25","1","建议/猜想/决定","We ~could~ meet outside.","I ~think~ it may rain.","We ~agreed~ to stay in.","It is already raining.","提议、预测和已经决定的事各有不同的语气标志。"]);
  install(["english.she54-eight-upper-distinct-group-success","根据英文摘要的句法位置选对表达合作成果的词形","42-26","2","任务/合作/成果","We ~planned a show~.","We ~worked together~.","It was ~a success~.","It was a succeed.","冠词后需要名词 success，不能直接放动词 succeed。"]);
  install(["english.bnu-nine-upper-place-a-character-paragraph-inside-a-book-review","在英文书评中区分情节梗概、焦点人物段和推荐理由","42-27","1","剧情/人物/推荐","A village ~lost its bridge~.","~Ana~ built a raft.","Read it ~for her courage~.","Ben built the raft.","推荐理由指向主人公的行动，保留正确人名。"]);
  install(["english.fltrp-wusi-nine-distinct-mixed-exchange","概括英文交换经历时兼顾困难与归属感","42-28","2","初到/帮助/感受","I ~missed home~.","My hosts ~included me~.","I ~felt I belonged~.","I never felt welcome.","交换经历既有一开始的困难，也有后来的归属感。"]);
  install(["english.sflep-nine-upper-close-a-readiness-plan-by-restating-its-purpose","用英文结句重述准备计划的共同目的","42-29","2","看地图/查时间/共同目的","We ~marked~ each stop.","We ~checked~ the timetable.","We aimed to ~arrive on time~.","We wanted to miss the trip.","结尾从两项准备中提炼共同目的。"]);
  install(["english.sflep-nine-upper-track-changes-of-place-through-a-personal-account","用动作和地点变化还原英文亲历记叙的开端、发展和结局","42-30","1","起点/路上/结局","I ~left the hall~.","I ~walked to the river~.","I ~met Jo on the bridge~.","I went straight home.","人物移动到河边才和桥上的相遇衔接。"]);
  install(["english.yilin-nine-upper-distinct-film-review-order","在英语影评中安排介绍、梗概和个人评论","42-31","2","介绍/情节/评论","It's ~a short film~.","A boy ~finds a key~.","I ~liked the ending~.","The ending was never shown.","前两句介绍片子和情节，最后保留个人评价。"]);
  install(["english.pep-four-upper-original-delivery-work","从送达的对象区分送件与载客两种工作","43-0","W","Amy/Tao/work/road","I ~deliver parcels~.","I ~drive passengers~.","Courier","Taxi driver","看送达的是包裹还是乘客，不能只看到开车。"]);
  install(["english.describe-how-two-jobs-help-make-the-same-item","用英语说明两种职业怎样共同制作一件物品","43-1","W","画图样/做木椅/book/work","I ~draw~ the chair plan.","I ~build~ the chair.","Designer","Carpenter","同一件成品可以由两种职业协作完成。"]);
  install(["english.pep-four-lower-original-workers-or-food","把农场工作和得到的食物分开说","43-2","W","农场工作/农场产品/plant/meal","We ~grow~ tomatoes.","These are our ~tomatoes~.","Grow food","Tomatoes","第一栏写动作，第二栏填得到的食物。"]);
  install(["english.pep-four-upper-original-workplace-word","根据工作场所分清两种 worker 称呼","43-3","W","甲地/乙地/work/plant","I work ~in a factory~.","I work ~on a farm~.","Factory worker","Farm worker","worker 前面的场所词可以限制具体岗位。"]);
  install(["english.beijing-five-lower-answer-why-with-a-job-goal-or-a-role-model","用英语谈理想职业时说清想做的事或想学习的榜样","43-4","W","我的愿望/我的榜样/book/people","I hope to ~write stories~.","I admire my ~teacher~.","Writer","Teacher","想做的工作和敬佩的人可以不同。"]);
  install(["english.jieli5a-jobs-present-a-future-role-as-one-option-supported-by-an-interest","根据明确的兴趣举出一项可尝试的岗位方向","43-5","W","Bo/May/plant/lens","I love ~growing plants~.","I love ~taking photos~.","Gardener","Photographer","由兴趣提出可尝试的方向，不能当作唯一选择。"]);
  install(["english.jieli5a-jobs-use-a-workplace-and-a-job-title-in-the-correct-answer-slots","给职业与工作地点的英文空格分别填合适内容","43-6","W","工作名称/工作地点/work/meal","My ~job~ is baking bread.","I work ~at a bakery~.","Baker","Bakery","baker 指人，bakery 指场所。"]);
  install(["english.jieli5a-jobs-verify-a-job-display-by-name-when-two-people-have-the-same-job","同职业者一起出现时按人名核对实际工作","43-7","W","Jo/Lee/people/book","Jo teaches ~art~.","Lee teaches ~maths~.","Art teacher","Maths teacher","同为教师，需要用姓名和具体课程配对。"]);
  install(["english.fj6b-home-p38","用工作内容验证职业猜测","43-8","W","诊所/图书馆/animal/book","I ~care for sick animals~.","I ~lend books~.","Vet","Librarian","职业推断要由具体服务支持。"]);
  install(["english.fj6b-home-p40","把家庭成员与各自职业配对","43-9","W","Mother/Father/map/meal","Mum ~guides visitors~.","Dad ~cooks meals~.","Guide","Cook","分别读出家庭成员的工作动作再贴标签。"]);
  install(["english.fj6b-home-p64","用职业名回答工作问题","43-10","W","Kim 的工作/Sam 的工作/book/plant","Kim ~writes novels~.","Sam ~grows corn~.","Writer","Farmer","用职业名回答工作问题，别只抄动作。"]);
  install(["english.fj6b-job-p41","把劳动者和劳动成果相连","43-11","W","农民/木工/plant/work","I grow ~wheat~.","I make ~tables~.","Wheat","Tables","对应的是各自劳动得到的成果。"]);
  install(["english.fj6b-why-p43","从爱好读到职业选择","43-12","W","Ari/Sol/meal/sport","I want to ~bake for others~.","I want to ~coach a team~.","Baker","Coach","从愿意长期做的活动走向职业选择。"]);
  install(["english.fj6b-why-p47","给职业愿望补上个人理由","43-13","W","护士愿望/教师愿望/people/book","I like to ~care for people~.","I enjoy ~explaining ideas~.","Give care","Explain ideas","为愿望选能说明喜欢这份工作的理由。"]);
  install(["english.fj6b-wish-p44","在职业词卡中选出理想工作","43-14","W","Kai/Nia/map/plant","Kai wants to ~fly planes~.","Nia hopes to ~grow roses~.","Pilot","Gardener","wants to 和 hopes to 都提示理想工作。"]);
  install(["english.jieli6a-complete-an-english-job-plan-with-a-shift-and-duties","在英语职业短文中补齐工作时段和两项计划任务","43-15","W","上午/下午/clock/work","At ~nine~ I'll sort mail.","At ~two this afternoon~ I'll deliver it.","Sort mail","Deliver mail","把两个时段和两项计划分别写回值班表。"]);
  install(["english.jieli6a-identify-the-contribution-behind-each-job-in-a-caption","给英语职业组图补写各自贡献，避免按职位高低评价","43-16","W","作者/编辑/book/lens","I ~write the draft~.","I ~check the draft~.","Write","Review","区分两种贡献，不能以岗位高低代替具体行动。"]);
  install(["english.jieli6a-support-a-dream-job-with-one-matching-skill","用一句贴合工作的英语能力说明支持职业愿望","43-17","W","导游/插画师/map/book","I can ~explain routes~.","I can ~draw scenes~.","Route talks","Drawing","用贴合职业的具体能力支持愿望。"]);
  install(["english.yilin-6l-career-why","用职业与想做的事解释人物理想","43-18","W","Jo 的理想/Lee 的理想/animal/road","Jo hopes to ~help pets~.","Lee wants to ~drive buses~.","Vet","Bus driver","用想做的事解释职业理想，暂时不当成现职。"]);
  install(["english.she54-seven-upper-distinct-jobs-contributions","从英文职业描述中找出提供的具体服务","43-19","W","图书室/咨询台/book/map","We ~find books~ for pupils.","We ~give directions~.","Find books","Give directions","向谁提供什么服务是工作说明的关键信息。"]);
  install(["english.kepu8-lower-link-digital-tools-to-work-needs","在英语职业项目中把线上活动和工作需要对应起来","43-20","W","远程开会/分享设计/chat/screen","We need to ~talk live~.","We need to ~show the plan~.","Video call","Share a file","分别按即时交流和传递作品两种用途选活动。"]);
  install(["english.sflep-eight-upper-job-character-and-worker-qualities","写英语职业说明时把工作的特点和任职者的品质分开","43-21","W","工作特点/个人品质/clock/people","The work ~starts early~.","Lee ~checks every detail~.","Early hours","Careful","开工时间属于岗位安排，认真细致用人的行为来说明。"]);
  install(["english.she-eight-lower-distinct-art-course","用英语课程介绍匹配学习目标和艺术工作者称谓","43-22","W","绘画课/舞蹈课/book/sport","Learn to ~paint portraits~.","Learn to ~perform a dance~.","Painter","Dancer","根据课程学习目标选择相应的从业者名称。"]);
  install(["english.turn-an-english-career-interest-and-barrier-into-a-first-trial","从英语职业短文找兴趣、顾虑和可做的一次尝试","43-23","W","感兴趣/可以试做/screen/chat","I like ~news~ but feel shy.","I'll ~interview one friend~ first.","News","One interview","保留顾虑，用一次小采访作为试做。"]);
  install(["english.fltrp-wusi-nine-distinct-jobs-output","根据英文作品或成果线索修正职业称谓","43-24","W","作品甲/作品乙/lens/book","Here are my ~photographs~.","These are my ~poems~.","Photographer","Poet","先看实际作品类型，再修正猜测。"]);
  install(["english.fltrp-wusi-nine-distinct-polar-roles","在英文极地科考阅读中核对不同岗位对长期工作的支持","43-25","W","极地岗位甲/极地岗位乙/meal/screen","I ~prepare meals~ at the station.","I ~keep radios working~.","Cook","Technician","长期驻站离不开饮食和通信等不同工作支持。"]);
  install(["english.fltrp-wusi-nine-distinct-tools-to-job","根据英文职业复习图辨认工具与工作任务的联系","43-26","W","工具一/工具二/lens/map","I use a camera ~to record birds~.","I use maps ~to guide people~.","Take photos","Guide visitors","把工具放回工作任务，不能单凭持有物品认定职业。"]);
  install(["english.sh9-leisure-match-a-studio-role-to-the-evidence-in-a-production-note","按演播现场的实际动作辨认英语制作岗位","43-27","W","机位/剪辑台/screen/work","I ~film~ the presenter.","I ~join~ the shots.","Camera operator","Editor","一个岗位负责采集画面，另一个岗位组合镜头。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-poster","为英文职业海报挑选能够说明工作价值的实例","43-28","W","邮递服务/图书服务/work/book","A letter ~reached its reader~.","A child ~found a story~.","Mail arrived","Book found","用受益者得到的具体结果说明工作价值。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-why-work","用英文工作场景说明不同的人为什么工作","43-29","W","Pat 的理由/Mo 的理由/people/meal","Pat works ~to help others~.","Mo works ~to earn a living~.","Help others","Earn money","本例依据两人的原话，工作动机可以有多种。"]);
  install(["english.yilin-nine-upper-distinct-quality-to-consequence","用英文职业描述中的后果解释工作要求","43-30","W","地址写错/镜头不稳/work/screen","The parcel ~went to the wrong house~.","The picture ~shook~.","Check addresses","Steady camera","由可能造成的后果反推工作要求。"]);
  install(["english.she54-nine-lower-purpose-outcome","分清英语中的计划目的和实际造成的结果","48-0","P","原计划/实际结果/clock","I ran ~to catch the bus~.","But I ~missed it~.","Catch the bus","Missed the bus","目的说明想赶上车，实际结果由转折后的过去式给出。"]);
  install(["english.match-a-plant-choice-with-a-reason","用英语把想种的植物和理由连起来","48-1","P","想种什么/选择理由/plant","I want to grow ~mint~.","I like its ~fresh smell~.","Mint","It smells fresh.","选择植物和说明理由分别回答 what 和 why。"]);
  install(["english.jieli5b-review-answer-a-why-question-with-the-characters-stated-reason","用人物明说的理由回答 why 问题","48-2","P","人物行动/明说的原因/chat","Jo ~left early~.","Jo said, \"~My train is due~.\"","Left early","A train was due.","回答原因时优先采用本人直接说明的理由。"]);
  install(["english.pep-five-upper-original-work-or-play","看活动目的区分学习任务和休闲","48-3","P","学习任务/休闲目的/book","I read ~to finish my report~.","I read ~for fun~ on Sundays.","Finish a report","Enjoy a story","同样的阅读动作可能有不同目的。"]);
  install(["english.pep5b11-chores2-p7","用临时变化回答今天为何代做家务","48-4","P","今天代做/临时变化/people","I'm ~washing up for Dad~.","He's ~working late today~.","Wash the dishes","Dad works late.","今天的临时安排要有当天的原因支持。"]);
  install(["english.fj6b-party-p57","找出送别活动的目的","48-5","P","送别活动/举办目的/people","We made ~a photo card~.","We wanted to ~thank our teacher~.","Make a card","Thank our teacher","做卡片是活动，感谢老师是用意。"]);
  install(["english.fltrp-wusi-six-lower-distinct-animal-deed","从英文动物事迹中找出人们纪念它的具体原因","48-6","P","纪念方式/纪念原因/animal","They ~put up a sign~ for the dog.","It ~found a lost boy~.","A sign","The dog found a boy.","回答为何纪念，应选动物完成的具体行动。"]);
  install(["english.pep-six-upper-original-message-purpose","用 to 说明一项太空工作的目的","48-7","P","任务/目的/lens","We ~sent a camera~.","We hoped ~to map the moon~.","Send a camera","To map the moon","用 to 加原形概括工作预定的目标。"]);
  install(["english.pep-six-upper-original-reason-to-visit","用一条景物细节解释为什么想去某地","48-8","P","想去哪里/吸引人的景物/map","I want to ~visit Hill Bay~.","Its beach has ~red sand~.","Hill Bay","Red sand on the beach","用材料明示的景物细节解释愿望。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-combine-purpose","把英文出行记录中的动作和目的合写成一句","48-9","P","出行动作/动作目的/road","We ~walked to the bridge~.","We went there ~to see the race~.","We walked there","to see the race","同一执行者时可以把目的短语接到动作句末。"]);
  install(["english.she54-seven-upper-distinct-new-things-why","围绕尝试新事物的英文主题问句说出动机","48-10","P","新尝试/动机/sport","I'm ~trying tennis~.","I want to ~meet new friends~.","Try tennis","Meet new friends","动作和动机分开，目的要回答为什么尝试。"]);
  install(["english.fltrp-eight-upper-distinct-negative-purpose","用 so as not to 在英语规则故事中说明想避免的事","48-11","P","采取的做法/想避免的事/night","They ~spoke softly~.","They did so ~as not to wake Jo~.","Speak softly","Avoid waking Jo","so as not to 指向想避免的行为。"]);
  install(["english.kepu8-lower-meal-and-memory","从共享餐食英语短文提炼难忘的原因","48-12","P","难忘的事/具体原因/meal","I ~remember that supper~.","~Everyone shared~ a dish.","A shared supper","We all shared food.","从共同参与的具体情景提炼难忘的原因。"]);
  install(["english.sflep-eight-lower-follow-up-on-a-study-tip-that-stopped-working","在英语短剧中追问学习办法为何只管用了一阵","48-13","P","暂时效果/后来受阻/book","The cards ~helped for one week~.","Then I ~stopped reviewing~.","One week of help","No more review","追问方法为什么没持续奏效，要看后来改变的行动。"]);
  install(["english.sh8-appendix-answer-why-and-punctuate-a-fronted-reason","直接回答 why 并校订句首原因从句","48-14","P","直接答句/完整句/road","Why walk? ~Because it's close~.","~Because it's close~, we walk.","Because it's close.","We walk because it's close.","对话可以直接用 because 回答，完整句要接上主句。"]);
  install(["english.sh8-heritage-separate-access-and-care-in-an-english-project-plan","用英语分别说明让人接触艺术和保护作品的目标","48-15","P","接触艺术/保护作品/museum","Copies help ~more people see art~.","Cases ~keep dust away~.","Wider access","Keep dust off","复制品扩大接触范围，展柜承担保护作用。"]);
  install(["english.she-eight-lower-distinct-charity-purpose","用英语目的从句说明义卖准备工作要帮助谁","48-16","P","准备义卖/帮助对象/people","We ~priced donated books~.","We hope ~younger pupils can read~.","Set book prices","Help younger readers","从目的从句找到预期受益者。"]);
  install(["english.yilin-eight-lower-practice-day-purpose","读英文志愿者纪念日介绍时分开日期和设立目的","48-17","P","时间/设立目的/clock","Our school's event is ~on 4 May~.","It aims ~to thank volunteers~.","May 4","Thank volunteers","这是课堂拟设的校内活动。日期和设立目的分栏记录。"]);
  install(["english.yilin-eight-upper-distinct-school-feature","给英语学校博客里的特色活动补出学习目的","48-18","P","博客活动/学习目的/plant","We ~kept a garden diary~.","We did it ~to track growth~.","Write a diary","Track plant growth","to 后面说明记录是为了追踪变化。"]);
  install(["english.yilin-eight-upper-distinct-unusual-school","用英语从办学环境找出特殊上学方式的原因","48-19","P","特殊上学方式/当地条件/map","We ~go to school by boat~.","There is ~no bridge~ here.","Travel by boat","There is no bridge.","用当地通行条件解释为什么要乘船。"]);
  install(["english.fltrp-nine-upper-distinct-purpose-history","用英语目的从句说明记录地方历史的用意","48-20","P","本地记录/未来用途/book","We ~record old stories~.","We do it ~so that children can hear them~.","Collect stories","Let children hear them","行动者和受益者不同，可以用 so that 引出完整目的从句。"]);
  install(["english.fltrp-wusi-nine-distinct-climb-reason","用英语原因从句连接团队遇到的阻碍与任务调整","48-21","P","遇到的阻碍/任务调整/work","Our printer ~stopped working~.","So we ~drew the signs by hand~.","A broken printer","Make signs by hand","用 because 引出原因时，主句交代调整后的做法。"]);
  install(["english.fltrp-wusi-nine-distinct-goal-actor","按目标动作的执行者选择英语目的短语或从句","48-22","P","同一人执行/另有人行动/people","I left early ~to get a seat~.","I spoke up ~so Jo could hear~.","To get a seat","So Jo could hear","主语改变时要说清目的从句中的行动者。"]);
  install(["english.fltrp-wusi-nine-distinct-winter-city","用英语说明城市怎样把冬季气候转化为旅游资源","48-23","P","冬季条件/旅游活动/night","The town has ~long snowy winters~.","It hosts ~a snow art festival~.","A snowy winter","A snow festival","从当地气候转到可以开展的活动。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-origins","为英文赛事起源段概括最初目的","48-24","P","赛事起点/最初用意/sport","Our race ~began in 2012~.","It began ~to bring families together~.","It began in 2012.","To bring families together","创办日期说明何时开始，初衷要找目的短语。"]);
  install(["english.sh9-love-explain-what-makes-a-gift-special-with-evidence-of-the-recipient-s-needs","用收礼者的需要解释一件礼物为何特别","48-25","P","收礼者需要/礼物的作用/book","Mia ~often loses her place~.","The bookmark ~marks her page~.","Find the page again","The gift marks her page.","用书签功能回应读者的实际需要，说明礼物为何合适。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-proposal","为英文校舍提案把空间需求和设计理由配成一组","48-26","P","空间需求/设计办法/work","We ~need room for art~.","~Folding tables~ free up space.","More working space","Tables that fold","先核需求，再看提案中的设计怎样解决它。"]);
  install(["english.yilin-nine-upper-distinct-film-clause-self-check","按影评表达意图区分英语目的与程度结果从句","48-27","P","观看目的/程度结果/screen","I sat near ~so that I could see~.","It was ~so funny that I laughed~.","To see clearly","It made me laugh.","so that 在这里表目的，so 加形容词再接 that 写实际结果。"]);
  return labs;
})();
