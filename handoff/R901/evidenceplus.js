// One visual observation and the original matching exercise share the same board.
const evidencePlus901Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 evidencePlus901');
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
  // The left side reproduces each lesson's decisions. The right side is a
  // separate demonstration so observing a variation never changes an answer.
  const chips=(idx,v,labels,y=3,h=35,offset=0)=>r(labels.length,n=>{
    const step=174/labels.length;
    return row(idx,n+offset,4+step*n,y,step-2,h,labels[n],v===n+offset);
  });
  const swap=(idx,j,y,h,opts,ok,show,limit=172)=>part(idx,tap(idx,1-j,
    roundBox(4,y,limit,h,tint(show,ok),edge(show,ok),1.5)+
    block(4+limit/2,y+h/2,opts[j],limit-18,false,ink,13.5)+
    l(j?limit-2:10,y+h/2-7,j?limit-2:10,y+h/2+7,edge(show,ok),3.5)));
  const selectThree=(idx,v,y,names)=>part(idx,chips(idx,v,names,y,34,1)+rail(idx,v,1,3,31,147,y+51));
  const arrowRail=(idx,v,y,from,to,kind='mic')=>part(idx,
    tap(idx,1,roundBox(5,y,62,35,v===1?mint:paper)+block(36,y+18,from,57,false,ink,12))+
    tap(idx,2,roundBox(113,y,62,35,v===2?mint:paper)+block(144,y+18,to,57,false,ink,12))+
    arrow(91,y+18,v===1?71:109,y+18)+glyph(kind,88,y+17,.48)+rail(idx,v,1,2,35,145,y+52));
  const excerpt=(i,n,labels,lines,show,top=2,h=43)=>part(i,chips(i,n,labels,top,33)+
    tap(i,1-n,record(4,top+37,172,h,lines[n],show,n)));
  const reveal=(idx,open,arr,show=false)=>part(idx,tap(idx,1-open,b(4,3,172,85,'transparent')+
    record(4,3,172,41,arr[0],show)+(open||show?record(4,47,172,41,arr[1],show,open):
      roundBox(4,47,172,41,sky)+title(90,73,'点开第二句',157,blue,14))+
    l(8,open?52:8,8,open?81:37,teal,3)));
  function rules({k,tag:label, lines,s2,good,opts,order,why}){
    const [setting,task]=label.split('/'),types=['规则原文','现场需要'];
    return {controls:[C('牌面',types),C('选择',opts,k%2),R('试行',0,1,0,'次')],action:'检查行动',
      prompt:'「'+setting+'」要解决什么？对照原文与需要，选择「'+task+'」的行动，拖到试行端。观察结果是否符合要求。',
      render([i,j,v],show){
        const ok=j===order,display=v?(ok?'符合现场需要':'还有问题'):'准备试行';
        const sign=excerpt(0,i,types,lines,show);
        const move=part(2,rail(2,v,0,1,33,147,179)+tag(v?114:66,150,display,115,!v?blue:ok?jade:coral,12.6));
        return [sign+swap(1,j,88,45,opts,ok,show)+move,plain(lines[i]),setting+' · '+opts[j],
          (ok?'符合要求。':'可换成 '+good+'。')+why,types[i]+' · '+display+'。'+(v?(ok?'已照顾到 '+setting+'。':'再看 '+s2):'')];
      }};
  }
  function request({k,type,tag:label, s1,s2,good,opts,order,why}){
    const people=label.split('/'),[context,action]=s1.split('/'),forms=s2.split('/'),use=Number(type);
    return {controls:[C('说法',forms.map(q=>q.replace('_','…')),k%2),R('内容',1,2,1+Math.floor(k/2)%2,'号'),C('试说',['准备','递给对方'])],
      action:'核对措辞',prompt:context+'。'+people[0]+' 的任务是「'+action+'」。点整句换开头，拖词条改内容，点信封传递。',
      render([q,v,a],show){
        const tone=q===use,meaning=v-1===order,ok=tone&&meaning,current=forms[q].replace('_',opts[v-1]);
        const exchange=part(2,tap(2,1-a,roundBox(4,3,172,57,paper)+
          title(35,21,people[0],60,ink,13)+title(145,21,people[1],60,ink,13)+
          arrow(36,40,141,40,teal)+box(20+a*108,30,32,21,gold,3)+draw(a?'M128 30L144 43L160 30':'M20 30L36 43L52 30',ink,1.4)));
        const words=part(1,chips(1,v,opts,150,45,1)+rail(1,v,1,2,47,133,131));
        return [exchange+swap(0,q,65,47,forms.map(f=>f.replace('_',opts[v-1])),ok,show)+words,current,
          (a?people[1]+' 收到':'准备说')+' · '+current,(ok?'语气与内容都合适。':(tone?'':'先检查开头。')+(meaning?'':'要说清 '+good+'。'))+why,
          a?'已把话送给 '+people[1]+'。':'换一个开头再读一遍。'];
      }};
  }
  function report({k,type,tag:label, lines,good,opts,order,why}){
    const who=label.split('/'),target=+type-1;
    return {controls:[C('查看',who,k%2),R('话筒',1,2,1,'号卡'),C('转述',opts,k%2)],action:'核对来源',
      prompt:'点上方人物或来源读原文，再把下方话筒交给能支持转述的一方。点转述可换一句。',
      render([a,v,j],show){
        return [excerpt(0,a,who,lines,show)+arrowRail(1,v,87,...who)+swap(2,j,155,42,opts,j===order,show),
          plain(lines[a]),'正在看「'+who[a]+'」，话筒指向「'+who[v-1]+'」。',
          (v-1===target?'找到来源。':'先把话筒移到「'+who[target]+'」。')+(j===order?'转述吻合。':'改为 '+good+'。')+why,'当前转述为 '+opts[j]];
      }};
  }
  function reply({k,type,tag:label, lines,good,opts,order,why}){
    const locations=label.split('/'),answer=+type-1;
    return {controls:[C('情境',locations,0),C('回应',opts,k%2),R('送往',1,2,1,'号')],
      prompt:'切换情境读原话，点下方话语换一个回应。拖动送信标记，看看它最适合哪种情境。',action:'核对场合',
      render([a,j,v],show){
        return [excerpt(0,a,locations,lines,show)+swap(1,j,87,44,opts,j===order&&v-1===answer,show)+arrowRail(2,v,135,...locations,'letter'),
          plain(lines[a]),'正在看「'+locations[a]+'」，回应将送到「'+locations[v-1]+'」。',
          (v-1===answer?'情境找对了。':'把话送到「'+locations[answer]+'」。')+(j===order?'回应合适。':'改成 '+good+'。')+why,'当前回应为 '+opts[j]];
      }};
  }
  function figure({k,type,tag:label, lines,good,opts,order,why}){
    const [left,real,other]=label.split('/'),match=+type-1,pair=match?[other,real]:[real,other];
    return {controls:[C('材料',['两句','只看形象','只看事实'],0),R('连到',1,2,1,'号'),C('解释',opts,k%2)],action:'核对比喻',
      prompt:'两张卡片分别写形象和事实。点一句可遮住另一句，再点恢复。把形象连到实际所指，选择合适的解释。',
      render([a,v,j],show){
        const cards=part(0,r(2,i=>{
          const hidden=a!==0&&a!==i+1&&!show,y=3+43*i;
          return tap(0,a?0:i+1,hidden?roundBox(4,y,172,41,sky)+title(90,y+26,'点此展开',150,blue,13):
            record(4,y,172,41,lines[i],show,a===i+1));
        }));
        const link=part(1,tag(40,112,left,69,blue)+arrow(73,112,106,99+26*(v-1))+
          r(2,i=>row(1,i+1,106,87+26*i,70,24,pair[i],i===v-1,show,i===match))+rail(1,v,1,2,41,139,147));
        return [cards+link+swap(2,j,161,36,opts,j===order,show),plain(a&&!show?lines[a-1]:lines.join(' ')),left+' → '+pair[v-1]+'。',
          (v-1===match?'所指相符。':'连到「'+real+'」。')+(j===order?'解释吻合。':'应选 '+good+'。')+why,'当前解释为 '+opts[j]];
      }};
  }
  function cause({k,type,tag:label, lines,good,opts,order,why}){
    const [a,b]=label.split('/'),[dir,kind]=type.split('').map(Number),labels=['文中给出','只是可能','没有证据'];
    return {controls:[C('方向',['左到右','右到左'],k%2),C('证据',labels,0),R('阅读线',1,2,1,'行'),C('转述',opts,k%2)],
      prompt:'点方向箭头，试着从原因指到结果。依次核对两行，再看证据能支持哪种说法。点末行更换转述。',action:'核对因果',
      render([q,u,v,j],show){
        const rule=(q?b:a)+' → '+(q?a:b),graph=part(0,tap(0,1-q,
          roundBox(4,3,172,38,paper)+block(35,22,a,58,false,ink,12.2)+block(145,22,b,58,false,ink,12.2)+
          arrow(q?109:71,22,q?71:109,22)));
        const read=part(2,r(2,i=>tap(2,i+1,record(4,44+i*39,132,38,lines[i],show,v===i+1)))+
          rightRail(2,v-1,62,39));
        return [graph+read+part(1,chips(1,u,labels,122,32))+swap(3,j,156,41,opts,j===order,show),
          plain(lines[v-1]),'待检验的说法　'+rule+'。','核对「'+(dir?b:a)+' → '+(dir?a:b)+'」的依据，'+labels[kind]+'。'+
          (q===dir&&u===kind?'方向和依据相符。':'再查方向和语气。')+(j===order?'转述合适。':'选 '+good+'。')+why,
          '当前选「'+labels[u]+'」，转述为 '+opts[j]];
      }};
  }
  function purpose({k,type,tag:label, lines,good,opts,order,why}){
    const labels=label.split('/'),target=+type-1;
    return {controls:[R('贴批注',1,3,1,'号'),C('下文',['折起','翻开'],0),C('意图',opts,k%2)],action:'核对用意',
      prompt:'移动批注签，选出第一句在文中的作用。翻开第二句检查猜测，再看全文的写作意图。',
      render([v,u,j],show){
        return [reveal(1,u,lines,show)+selectThree(0,v,90,labels)+swap(2,j,155,42,opts,j===order,show),
          plain(u||show?lines.join(' '):lines[0]),'给首句的批注是「'+labels[v-1]+'」。'+(u?'现在对照下文。':'试着预测后文。'),
          (v-1===target?'首句作用正确。':'首句属于「'+labels[target]+'」。')+(j===order?'意图匹配。':'选 '+good+'。')+why,'暂选意图为 '+opts[j]];
      }};
  }
  function support({k,type,tag:label, lines,good,opts,order,why}){
    const cards=label.split('/'),cue=+type-1;
    return {controls:[C('补充',['暂不看','展开'],0),R('回应线索',1,3,2,'号'),C('回应',opts,k%2)],action:'对照细节',replay:lines,
      prompt:'先听对方遇到的事，再看补充。找出值得回应的具体细节，换一句让对方能自己决定下一步的话。',
      render([a,v,j],show){
        return [reveal(0,a,lines,show)+selectThree(1,v,90,cards)+swap(2,j,155,42,opts,j===order,show),
          plain(a||show?lines.join(' '):lines[0]),'你准备回应「'+cards[v-1]+'」。'+(a?'能给对方一个选择吗？':'听听看，对方还说了什么。'),
          (v-1===cue?'抓住细节。':'重点是「'+cards[cue]+'」。')+(j===order?'回应合适。':'试试 '+good+'。')+why,'当前回应为 '+opts[j]];
      }};
  }
  function speaker({k,type,tag:label, s1,s2,good,opts,order,why}){
    const people=label.split('/'),terms=type.split('/');
    return {controls:[R('话筒',1,2,1,'号'),C('补全',opts,k%2),C('提示',['原句','标记人称'],0)],action:'核对视角',
      prompt:'拖动话筒换人。标记发生变化的人称或称呼，点下面的句子换词，核对第二位说话人会怎样表达同一事实。',
      render([v,j,h],show){
        const note=s2.replace('___','~'+opts[j]+'~'),cue=part(2,tap(2,1-h,
          record(4,72,172,41,s1,show||h,h)+tag(90,129,h?terms.join(' → '):'标记视角',h?104:75,h?jade:blue)));
        return [arrowRail(0,v,3,...people)+cue+swap(1,j,146,51,opts.map(x=>s2.replace('___',x)),j===order,show),
          plain(v===1?s1:note),'现在由「'+people[v-1]+'」说。'+(v===1?'再看第二人要补什么。':'注意是谁的动作。'),
          (j===order?'视角一致。':'补为 '+good+'。')+why,plain(note)+(h?' · '+terms.join(' → '):'')];
      }};
  }
  function testing({k,type,tag:label, lines,good,opts,order,why}){
    const [first,second,unit]=type.split('/'),names=label.split('/');
    const palette={blue:'#3177ab',yellow:'#f4c535',red:'#d24b3e',green:'#418757',orange:'#e08432'};
    const mix=!!palette[unit];
    return {controls:[R(mix?'打开':'展开',1,2,1,'行'),C('核对',names,0),C('结论',opts,k%2)],action:'核对记录',
      prompt:mix?'展开两种起始颜料，观察本次记录的混合色。示意色随实际材料会有差异。':'逐行展开，点原记录核对条件、数值和单位。试改图示时，左边仍是原始记录。',
      render([v,a,j],show){
        const opened=a<v||show,top=part(0,r(2,i=>{
          const name=i?second:first,y=5+i*38,on=i<v||show;
          return tap(0,i+1,roundBox(4,y,132,37,paper,v===i+1?teal:fog)+
            title(34,y+23,names[i],55,ink,12)+(on?(mix?b(67,y+6,62,25,palette[name],4):
            b(65,y+7,65,23,fog,3)+b(65,y+7,65*Number(name)/Math.max(+first,+second),23,i?jade:blue,3)+
            roundBox(72,y+11,50,15,paper,paper,0)+title(97,y+23,name+' '+unit,47,ink,12)):title(98,y+23,'展开',64,blue,12))+
            (i===v-1?l(12,y+34,125,y+34,teal,2):''));
        })+rightRail(0,v-1,23,38));
        const pick=part(1,tap(1,1-a,record(4,85,172,61,opened?lines[a]:'点开对应行',show,a)+
          l(a?169:11,93,a?169:11,137,jade,2.7)));
        return [top+pick+swap(2,j,151,46,opts,j===order,show),plain(opened?lines[a]:lines[0]),
          names[a]+' · '+(opened?plain(lines[a]):'暂未查看。'),(j===order?'结论有据。':'参考记录选 '+good+'。')+why,
          '已展开 '+v+' 行。暂选 '+opts[j]];
      }};
  }
  function notes({g,k,type,tag:label, lines,good,opts,order,why}){
    const choices=label.split('/'),target=+type-1,join=g===102;
    const names=join?['第一张','第二张','同时看']:['只看开头','只看补充','合看'];
    return {controls:[C(join?'便签':'笔记',names,join?2:0),R(join?'关系':'追问',1,3,join?2:1,'号'),C(join?'合句':'问题',opts,k%2)],
      action:join?'核对合句':'核对追问',
      prompt:join?'先分开看两张便签，再合在一起。移动接合点选信息关系，检查合句是否丢掉一项事实。':'先读采访开头，再看补充。把问号移到缺少的信息，选一句能得到新信息的追问。',
      render([a,v,j],show){
        const cards=part(0,r(2,i=>{
          const visible=a===2||a===i||show,y=3+i*43;
          return tap(0,a===2?i:2,visible?record(4,y,172,40,lines[i],show,a===i):roundBox(4,y,172,40,sky)+title(90,y+26,'点开合看',152,blue,13));
        }));
        const summary=join?'两张便签的关系 · '+choices[v-1]+'。'+(a===2?'检查合句。':'再对照另一张。'):'追问「'+choices[v-1]+'」。'+(a===2?'哪一句能得到所缺的信息？':'先合看两条。');
        const proof=join?(v-1===target?'关系正确。':'应为「'+choices[target]+'」。')+(j===order?'信息完整。':'改为 '+good+'。')+why:
          (v-1===target?'缺口找对了。':'优先问「'+choices[target]+'」。')+(j===order?'问题合适。':'可以问 '+good)+' '+why;
        return [cards+selectThree(1,v,90,choices)+swap(2,j,155,42,opts,j===order,show),
          plain(a===2||show?lines.join(' '):lines[a]),summary,proof,names[a]+' · '+opts[j]];
      }};
  }
  function tale({k,type,tag:label, lines,good,opts,order,why}){
    const [,idea]=label.split('/'),target=+type-1,which=['A','B'];
    return {controls:[C('故事',which,0),R('图钉',1,2,1,'号'),C('换个情境',opts,k%2)],action:'核对行动',
      prompt:'观察两件小事，拖动图钉，把上方提示钉在符合它的故事上。点下面的句子试试换个地方要怎样做。',
      render([a,v,j],show){
        const top=part(0,tap(0,1-a,b(4,3,172,83,'transparent')+record(4,3,172,40,idea,show)+record(4,45,172,40,lines[a],show,a)+l(a?171:9,14,a?171:9,34,blue,3)));
        return [top+arrowRail(1,v,87,...which,'flagPin')+swap(2,j,155,42,opts,j===order,show),
          plain(idea+' '+lines[a]),'当前看故事 '+which[a]+'，图钉指向 '+which[v-1]+'。'+(show?'':'试着在新情境中运用提示。'),
          (v-1===target?'故事选对了。':'把提示贴到故事 '+which[target]+'。')+(j===order?'迁移合适。':'可选 '+good+'。')+why,'在新场合可试 '+opts[j]];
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
  const three=(key,name,scene,things,titles,detail)=>step(key,name,titles,n=>stage(scene)+r(3,i=>
    (n===i?d(26+i*54,51,24,'#ffedbd'):'')+glyph(things[i],26+i*54,51,i===n?.89:.61))+
    l(26,92,134,92,slate,2.5)+round(26+54*n,92,6,gold),detail);
  const chain=(key,name,scene,actor,thing,dest,notes)=>motion(key,name,q=>stage(scene)+
    glyph(actor,28,53,.9)+glyph(dest,128,52,.93)+glyph(thing,48+60*q,74-25*Math.sin(Math.PI*q),.72)+
    trail(42,95,117,95,q),notes);
  const pair=(key,name,setting,actors,details,labels,notes)=>step(key,name,labels,n=>stage(setting)+
    glyph(actors[n],39,53,1.08)+glyph(details[n],117,53,.99)+arrow(68,53,88,53)+band(80,94,labels[n],n?jade:blue,99),notes);
  const labelScale=(n,max,y=95)=>l(15,y,145,y,slate,3)+round(15+130*n/max,y,5.3,gold);
  const photo=scene=>box(-23,-21,46,42,paper)+at(0,-1,scene,.68);
  icons.goalPost=box(-22,-17,44,35,sky)+r(4,j=>l(-16+j*10,-17,-16+j*10,18,slate,1.5))+l(-22,0,22,0,slate,1.5);
  icons.writer=child(blue)+at(10,9,prop.pen,.49);
  // A rule can be tested with both alternatives. In addition to the slider
  // for trying the action, learners can look at the affected place or person.
  const action=(key,name,labels,draw,explain)=>insert(key,name,C(name,labels),(n,[i,j,v],row,order)=>{
    const effect=!v?0:j===order?1:2;
    return [draw(n,effect),labels[n],explain(n,effect)];
  });
  const lookAt=(x,y)=>ring(x,y,29);
  const tidy=(key,scene,item,purpose)=>action(key,'垃圾移到哪里',['看原处','看垃圾桶'],(n,v)=>
    stage(scene)+glyph('bin',121,66,.9)+glyph(item,v===1?121:39,v===1?44:71,.53,-21)+
    (v===1?arrow(37,45,98,38):'')+lookAt(n?121:39,63),
    (n,v)=>v===1?purpose:v===2?'检查原处，垃圾还在。':n?'找到可以投放垃圾的地方。':'先看垃圾现在的位置。');
  tidy('a0','park','paper','草地腾空了。in the bin 具体指出去处。');
  const waves=(x,y,n)=>r(n,j=>draw('M'+(x+8*j)+' '+(y-6-j*5)+'q'+(7+4*j)+' '+(6+j*5)+' 0 '+(12+j*10),j===0?teal:coral,2.5));
  const quiet=(key,scene,person,location,tip,time='')=>action(key,'声音影响谁',['说话处',location],(n,v)=>
    stage(scene)+glyph('Jo',30,62,.85)+glyph(person,124,62,person==='class'?.77:.94)+waves(52,58,[3,1,4][v])+
    pointer(n?124:30,35)+(time?band(83,14,time,blue,63):''),
    (n,v)=>v===1?tip:v===2?'长声波示意干扰仍在，检查所选行动。':'声波长短只表示音量大小。观察'+location+'的需要。');
  quiet('a1','room','class','上课处','speak softly 降低音量，回应走廊里的提醒。');
  quiet('a2','night','baby','妹妹','约定是在八点后轻声说话。','after 8');
  const shelf=(key,reason)=>action(key,'按号归位',['查看 1 号','查看 2 号'],(n,v)=>stage('books')+
    r(2,i=>{const x=43+i*75,j=v===1?i:1-i;
      return box(x-32,23,64,61,ivory)+box(x-20,35,39,46,j?blue:teal)+title(x,64,String(j+1),30,paper,17)+
        band(x,95,String(i+1),slate,42)+(n===i?pointer(x,23):'')
    }),(n,v)=>'示例第 '+(n+1)+' 格。'+(v===1?reason:'书号与架号还没有对上。'));
  shelf('a3','编号相同。Reading Room 里的书有固定位置。');
  step('a4','谁在用教室',['甲组在用','换乙组'],n=>stage('room')+box(37,11,87,82,ivory)+
    glyph('class',81,53,.96)+band(80,91,n?'Team B':'Team A',n?jade:blue)+
    glyph(n?'Lee':'Jo',n?20:140,73,.72),['两组共用一间，先安排甲组。','空间保持不变，换另一组使用。take turns 表示轮流。']);
  quiet('a5','day','sleep','家人','上午有人下班后在休息，保持房间安静。','morning');
  action('a6','在哪个房间通话',['阅读处','另一间'],(n,v)=>stage('room')+l(79,8,79,104,slate,3)+
    glyph('book',28,48,.71)+glyph('phone',v===1?120:57,64,.61)+waves(v===1?132:69,60,v?1:0)+
    pointer(n?120:31,29),(n,v)=>v===1?'换了房间，通话和阅读可以同时进行。':'先核对说话人和读书人是否在同一间屋里。');
  tidy('a7','forest','paper','带到出口的垃圾桶，林间小路保持整洁。');
  action('a8','书与空座',['看座位','看还书架'],(n,v)=>stage('room')+glyph('chair',37,65,1.08)+
    box(90,32,57,59,sand)+l(92,63,145,63,bark,4)+
    glyph('book',v===1?117:36,v===1?47:51,.65)+pointer(n?117:36,29),
    (n,v)=>v===1?'书已在还书架，座位空了。':'摆在椅子上仍然占座。');
  action('a9','共用设备',['本次结束','下位同学'],(n,v)=>stage('room')+glyph(n?'Pat':'Jo',34,57,1.03)+
    at(107,57,monitor(v===1?keyhole:icons.badge),1.46),
    (n,v)=>v===1?'画面回到登录处，不再显示本次资料。':'当前页面还在，检查离开时的操作。');
  quiet('a10','books','book','阅读处','轻声说话，照顾正在看书的人。');
  action('a11','排队的间距',['看桌边','看队尾'],(n,v)=>stage('room')+glyph('desk',33,78,1.01)+
    r(3,i=>glyph(['Lee','Jo','Pat'][i],61+i*(v===1?36:13),66-i*(v===1?0:8),.76))+
    pointer(n?v===1?133:87:61,n&&v!==1?29:43),
    (n,v)=>v===1?'一次一人在桌边，后面两人依次等候。':'人群仍在桌边，只有一个可用位置。');
  tidy('a12','park','bag','空袋已经离开小路。动作比只重复 clean 更能解决问题。');
  step('a13','等待开始信号',['未响','信号后'],n=>stage('day')+glyph('runner',n?119:47,65,.89)+
    l(72,20,72,97,paper,4)+glyph('ball',n?139:62,80,.76)+glyph('flag',35,24,.66)+waves(51,21,n?3:0),
    ['标记还在起点，等哨声。','信号出现后，观察人物越过起点。这里只画信号。']);
  shelf('a14','编号逐一对应，避免归还时混放。');
  const turns=(key,reason)=>step(key,'话筒交给谁',['第一人','第二人','第三人'],n=>stage('room')+
    r(3,i=>glyph(['Jo','Lee','Pat'][i],30+50*i,63,n===i?.99:.79))+
    glyph('mic',30+50*n,24,.66)+r(n,i=>glyph('ok',30+50*i,95,.41)),
    n=>n?'前面 '+n+' 人已说完。'+reason:'一次只把话筒交给一人。');
  turns('a15','等别人说完才接话。');
  focus('a16','还书地点','day',['bookshelf','ball'],['图书馆','体育馆'],['还书的线索和图书馆有关。','只有球类活动的线索不能说明可在这里还书。']);
  icons.bookshelf=box(-22,-21,44,42,sand)+r(5,i=>box(-18+i*8,-11-i%2*5,7,26+i%2*5,[teal,blue,coral][i%3],1));
  turns('a17','轮换让不同的意见都有机会被听见。');
  step('a18','房间与时段',['原安排','换时间','换教室'],n=>stage('room')+clockAt(39,51,n===1?3:12,1.12)+
    glyph(n===2?'open':'door',116,50,1)+band(116,92,n===2?'Room 3':'Room 2',jade,73)+band(39,92,n===1?'3 pm':'noon',blue,61),
    ['午间和二号教室要同时保留。','时间变了，不能从原提醒推出。','地点变了，原提醒只说 here。']);
  insert('a19','命中和获胜',R('连续命中',0,5,1,'次'),n=>[stage('day')+r(5,i=>{
    const x=24+i*28;return round(x,69,12,i<n?gold:paper)+title(x,74,String(i+1),19)
  })+glyph(n===5?'trophy':'ball',24+28*Math.max(0,n-1),30,.85)+labelScale(n,5),n+' / 5',
    n===5?'达到五分，满足本场的获胜条件。':'从零分算起，每次一分，还差 '+(5-n)+' 分。']);
  step('a20','最后十分钟',['安静复习','课间讨论'],n=>stage('room')+glyph(n?'talk':'book',78,40,1.04)+
    r(10,i=>b(11+10*i,80,9,16,teal,2))+b(111,80,39,16,gold,2)+pointer(n?129:61,78),
    ['最后十分钟用十个格子表示，每格一分钟。','讨论移到课间，黄色区域没有规定时长。']);
  motion('a21','带领访客',q=>stage('road')+trail(25,92,133,92,q)+glyph('Jo',64+68*q,51,.8)+glyph('friends',28+68*q,64,.79),
    '向导带访客沿路线移动，show the route 说的是引路。');
  insert('a22','对照归还清单',R('已检查',0,3,1,'件'),n=>[stage('desk')+box(16,6,128,100)+
    r(3,i=>glyph(['ball','pen','book'][i],39,25+31*i,.54)+l(59,25+31*i,99,25+31*i,slate,2)+
      (i<n?glyph(i===1?'cross':'ok',119,25+31*i,.5):box(112,18+31*i,14,14))),
    n+' / 3',n>=2?'示例清单里第二件缺失。原提醒没给物品名称。':'逐件核对才能发现缺项。示例选三件。']);
  // Requests: distinguish what is requested from what is already true.
  insert('b0','铅笔借用示意',R('假设借到',0,3,1,'支'),n=>[stage('desk')+
    r(3,i=>glyph('pencil',31+(i<n?0:69)+i*15,54,.85))+
    lineTags('Lee · '+n,'Jo · '+(3-n),n===1?0:1),
    n+' / 3',n===1?'只借一支，Jo 还余两支。仍需等对方同意。':'原请求只要 one。这是试改数量。']);
  step('b1','确认哪一步',['开头','中间','结尾'],n=>stage('books')+r(3,i=>{
    const x=29+i*51;return box(x-21,34,42,56,n===i?gold:paper)+title(x,68,String(i+1),30)+
      (n===i?glyph('guess',x,24,.66):'')
  }),n=>n===2?'last step 指最后这步，请对方说明。':'用三步作示例，原文只说最后一步。');
  step('b2','申请的范围',['全部活动','只选周六'],n=>stage('desk')+grid(7,4,23,37,38,42,(x,y,i)=>
    box(x-16,y-15,32,31,!n||i===5?gold:paper)+(!n||i===5?l(x-8,y+11,x+8,y+11,jade,2.5):'')+title(x,y+4,['M','T','W','T','F','Sat','S'][i],29,ink,13)),
    ['整周只是范围示意，不能认定负责所有活动。','May I 只申请周六，不能当作获批记录。']);
  motion('b3','示意加入团队',q=>stage('room')+glyph('friends',113,54,1.25)+glyph('Pat',23+47*q,64,.89)+
    trail(23,93,70,93,q),'原成员仍在。加入用 join，先征得对方允许。',0);
  step('b4','补上图题',['看原图','添加标题'],n=>stage('desk')+box(22,7,116,97)+glyph('map',80,65,1.13)+
    (n?band(80,25,'Our map',teal,88):dash(39,29,121,29)),['小组图缺标题。','用示例标题说明 add，未改动地图。']);
  chain('b5','示意借直尺','desk','Jo','ruler','Lee','画直线缺的是 ruler。May I 在借之前询问许可。');
  motion('b6','借给对方橡皮',q=>stage('desk')+glyph('Lee',126,59,.89)+
    glyph('Jo',32,59,.89)+glyph('rubber',103-57*q,72-25*Math.sin(q*Math.PI),.72)+
    speech(119,18,'Sure!',jade,62),'Sure 表示同意。观察 eraser 从回应者移到借用者手边。');
  motion('b7','擦黑板',q=>stage('room')+box(10,12,140,80,jade,2)+r(10,i=>
    i<q*10?'':l(22+12*i,30,22+12*i,72,paper,3))+box(12+116*q,19,20,65,gold,3),
    'Would you please 让请求更礼貌，动作仍然是 clean the board。',0);
  step('b8','查最后所见地点',['回想门口','等待查找'],n=>stage('day')+glyph('gate',81,53,1.55)+
    glyph(n?'guess':'redBag',99,78,.83),
    ['上次看到红书包在门口。','check the gate 只是请求查找，尚不知是否找回。']);
  motion('b9','帽子从高处移下',q=>stage('room')+l(80,43,144,43,bark,5)+glyph('Jo',38,73,1)+
    glyph('cap',111-48*q,25+48*q,.88),q=>q<.2?'先找到高处的帽子。':'这是 get my hat 完成后的示意。原请求没有说对方已经答应。',0);
  motion('b10','放大观察一片叶',q=>stage('park')+r(3,i=>glyph('leaf',25+55*i,56,i===1?.62+.92*q:.64,i*27))+
    ring(80,56,22+17*q),'look at this leaf 只观察这一片叶。旁边的植物没有被拿走。',0);
  motion('b11','巢旁降低音量',q=>stage('forest')+glyph('nest',38,66,1.12)+glyph('bird',39,45,.75)+
    glyph('friends',131,61,.86)+at(112,55,waves(0,0,4),1-.65*q,180),'示意从大声到小声。鸟儿希望访客 keep your voices down。',0);
  step('b12','称呼与任务',['称呼老师','请检查表格'],n=>stage('room')+glyph('teacher',121,65,1.15)+
    glyph('Lee',32,67,.86)+speech(n?88:49,20,n?'check':'Mr Yu',jade,71)+
    (n?glyph('list',78,69,.77):''),['先得体地称呼 Mr Yu。','请求核对的是 form。']);
  icons.clip=draw('M9 6V-14Q9-23 0-23Q-9-23-9-14V12Q-9 23 2 23Q13 23 13 12V-10M-3-10V11Q-3 16 3 16Q8 16 8 11V-9',night,3.3);
  motion('b13','把物件配到纸上',q=>stage('desk')+box(13,18,72,80)+box(20,13,72,80)+
    glyph('clip',132-60*q,50-23*q,.84,16*q),'纸张已有，把 clip 移到纸上。它能夹住这些纸。',0);
  step('b14','九点前后',['九点前','九点起'],n=>stage('room')+clockAt(35,56,n?9:8,1.13)+
    at(108,57,monitor(glyph('art',0,0,.79)),1.62)+(n?b(75,32,66,46,'#111b2bdd',4):''),
    ['用八点示意九点以前，原话没有给此前的具体时刻。','九点起屏幕变暗。只报告观察到的变化。']);
  motion('b15','一起补座位',q=>stage('room')+glyph('desk',117,68,1.23)+glyph('chair',21+66*q,60,.79)+
    glyph('Jo',47+66*q,40,.78)+glyph('Lee',25+66*q,86,.74),
    'move chairs 是把椅子搬过来。右图只是对方若同意后的情境。',0);
  step('b16','向谁征求建议',['看到变化','请老师建议'],n=>stage(n?'room':'park')+
    glyph('Jo',35,59,.92)+glyph(n?'teacher':'friends',123,59,1.06)+
    (n?speech(77,23,'How?',blue,56):dash(57,57,94,57)),['同伴不再一起玩。原因未知。','请老师建议如何沟通，不预设他人有错。']);
  step('b17','核对两条声道',['第一段','第二段'],n=>stage('light')+
    r(2,i=>band(21,31+49*i,i?'R':'L',i?jade:blue,30)+l(44,31+49*i,148,31+49*i,slate,1.3))+
    r(14,i=>{const h=4+11*Math.abs(Math.sin((i+1)*(1+n*.6)));return l(47+i*7,80-h,47+i*7,80+h,teal,4)}),
    ['示意第一段，左侧 L 没有信号。','第二段也只有 R 有声。两段都需核查 L。']);
  step('b18','请人读哪一行',['第 1 行','第 2 行','第 3 行'],n=>stage('desk')+
    box(14,6,132,100)+r(3,i=>{const y=26+30*i;return title(36,y+5,(i+1)+'',25)+
      r(7,k=>l(55+11*k,y,61+11*k,y,i===2?fog:slate,4))+(n===i?l(50,y+10,133,y+10,teal,2.7):'')}),
    n=>n===2?'看不清的是第三行，具体请求用 read line three。':'请求只针对第三行，试着再向下找。');
  const calendarPair=(key,name,labels,dates,items,notes)=>step(key,name,labels,n=>stage('desk')+
    calendar(40,56,dates[n])+glyph(items[n],116,55,1.17),notes);
  const quantity=(count,cols,key)=>grid(count,cols,29,31,100/(cols-1),46,(x,y,i)=>glyph(key,x,y,.82));
  step('c0','电话的时间点',['Ana 周一说','Bo 周二说'],n=>stage('light')+
    r(2,i=>calendar(41+i*78,44,i?'Tue':'Mon',n===i?blue:jade))+
    arrow(n?114:44,88,n?44:114,88)+glyph('phone',n?31:128,84,.61),
    ['周一说 tomorrow，计划打电话在周二。','周二说 yesterday，实际通话在周一。']);
  icons.fixed=together(prop.desk,prop.tool);
  calendarPair('c1','两张桌子的记录',['Lin','Dao'],['Fri','Sun'],['desk','fixed'],['Lin 周五整理自己的桌子。','Dao 周日修的是他姑姑的桌子。']);
  pair('c2','分工记录','room',['Jo','Pat'],['art','list'],['Lin','Hal'],['Lin 带来了画作。','Hal 读的是清单。']);
  icons.ski=at(0,-2,child(teal,'run'),.82)+l(-22,16,16,16,blue,4)+l(-13,22,22,22,teal,3);
  step('c3','季节与活动',['Tai','Yue'],n=>stage(n?'day':'snow')+glyph(n?'kite':'ski',80,47,1.2)+
    band(80,95,n?'summer':'winter',n?jade:blue),['Tai 的一组信息是冬天和滑雪。','Yue 喜欢夏天，也会做风筝。']);
  step('c4','所见与愿望',['所见','愿望'],n=>stage(n?'room':'sea')+
    (n?glyph('Pat',36,68,.97)+d(60,40,4,paper)+d(71,32,7,paper)+round(109,36,30,paper)+glyph('bowl',109,36,.74):
      glyph('boat',87,65,1.33)),['渔夫看到小船。','妻子希望有只新碗。愿望还没有实现。']);
  step('c5','同一个 six',['护士上班','飞行员下班'],n=>stage('room')+clockAt(39,51,6,1.14)+
    glyph('door',126,53,1.16)+arrow(n?119:78,78,n?78:119,78)+band(81,94,n?'finish':'start',jade,71),
    ['六点是护士上班时间。','六点是飞行员结束工作的时间，时刻相同。']);
  pair('c6','谁看见了什么','day',['Jo','Lee'],['bird','kite'],['Jo','Sam'],['Jo 的名字在引号前。','Sam 的名字跟在引号后，看到的是风筝。']);
  step('c7','跟着记录计数',['Team A','Team B'],n=>stage('park')+quantity(n?4:6,n?2:3,n?'egg':'nest'),
    ['A 组数出六个巢。','B 组找到四个蛋。两条记录的单位不同。']);
  step('c8','两家停留处',['Mo 家','Rex 家'],n=>stage(n?'road':'lake')+glyph(n?'town':'tent',111,55,1.29)+
    glyph('family',36,62,.91),['Mo 的一家在湖边露营。','Rex 的一家在镇上。']);
  step('c9','感受发生时',['Kim 开始时','Teo 结束时'],n=>stage('light')+glyph('sad',n?126:34,48,1.01)+
    trail(28,91,130,91,n)+r(n?1:3,i=>d(67+i*13,38,5,blue)),['Kim 在开头很难过。','Teo 在结尾有一点难过。圆点只示意程度。']);
  pair('c10','引号里的说话人','night',['Jo','Lee'],['star','plane'],['Rae 续段','Bo 接话'],['上一段还没闭引号，Rae 接着说看到了星星。','Bo 开口时说自己看到飞机。']);
  motion('c11','开盒后紧接着',q=>stage('room')+glyph('Jo',29,62,.95)+box(88,59,56,38,gold)+
    at(86,58,box(0,-4,59,8,sand),1,-74*Math.min(1,4*q))+
    glyph('cat',60+56*Math.max(0,(q-.25)/.75),63-31*Math.sin(Math.PI*Math.max(0,(q-.25)/.75)),.74)+
    b(89,70,54,25,gold,1),q=>q<=.25?'Leo 先打开盒子。':'第二句的 I 是小猫。盒子一开，它紧接着跳入。',0);
  step('c12','保留可能性',['向导猜测','游客追问'],n=>stage('rain')+glyph(n?'guest':'Jo',40,63,1.03)+
    speech(97,24,n?'Only?':'Maybe',jade,84)+glyph('guess',110,72,.76),['one possible reason 保留其他可能。','游客的问句没有把原因确定下来。']);
  step('c13','说话与喜爱',['Eva 说话','爸爸喜欢'],n=>stage('books')+glyph('Pat',32,66,.94)+glyph('elder',114,68,.97)+
    (n?glyph('book',112,82,.67)+glyph('heart',116,25,.68):speech(55,22,'My father',blue,88)),
    ['Eva 开口，my 指自己的。','真正喜欢书的人是爸爸。']);
  step('c14','推测与记录',['推测','日志'],n=>stage('night')+
    (n?glyph('shine',110,37,1.3)+glyph('note',44,67,1.04):glyph('cloud',68,40,1.22)+glyph('guess',113,71,.75)),
    ['It is thought 表明云只是一种推测。','日志记了一道光，没说那是云。']);
  calendarPair('c15','年代与来源',['译注','目录'],['≈1600','2018'],['quill','book'],['may 提示原文年代在 1600 年前后，不能断言。','2018 指新译本的年份。']);
  chain('d0','答应借用后','desk','Pat','ruler','Jo','Here you are 配合递交动作，回应借尺子。');
  pair('d1','两种发言','room',['Jo','Lee'],['heart','clock'],['致谢','迟到道歉'],['感谢帮助可以回应 You’re welcome.','迟到致歉的交际目的不同。']);
  step('d2','是否来过',['初次来','再回来'],n=>stage('day')+glyph('school',117,53,1.18)+
    glyph('Jo',30,56,.99)+arrow(53,62,89,62)+(n?draw('M97 31Q64 2 28 26',teal,2.6)+arrow(34,22,24,29):''),
    ['第一次见面，尚无返回过程。','back 表明来过，又回到了这里。']);
  step('d3','餐桌上的回应',['婉拒汤','要水'],n=>stage('desk')+glyph(n?'water':'soup',78,57,1.43)+
    glyph(n?'ok':'cross',121,34,.87),['No 指向汤。','Water, please 要水，回应时递水。']);
  step('d4','本人选择',['跑步者','旁观者'],n=>stage('park')+grid(4,2,22,39,34,43,(x,y)=>glyph('runner',x,y,n?.47:.69))+
    glyph('Jo',120,54,n?1.18:.8)+pointer(n?120:42,25),['接力需要四人，另一位同伴可有不同偏好。','watch 是选择旁观，回应尊重这个选择。']);
  step('d5','同意到什么程度',['仍需检验','全同意'],n=>stage('desk')+glyph(n?'ok':'guess',40,53,.87)+
    glyph(n?'list':'science',115,54,1.08)+arrow(65,54,87,54),['but we still need tests 表示仍保留异议。','all of it 才表示全部接受。']);
  motion('d6','离开主人家',q=>stage('day')+glyph('home',48,50,1.37)+glyph('Pat',64+65*q,71,.86)+
    trail(64,97,129,97,q),'告别时向主人致谢，用 Thanks for having us.');
  step('d7','晚饭开始前后',['用餐前','用餐后'],n=>stage('room')+glyph(n?'bowl':'soap',39,55,1.11)+
    glyph(n?'ok':'palm',118,56,.9)+arrow(69,55,91,55),['will start soon 表示还未开餐，先洗手。','用餐后才可以回顾刚才的饭。']);
  motion('d8','餐后收拾示意',q=>stage('room')+glyph('desk',75,70,1.51)+
    r(2,i=>round(53+i*38+q*(64-i*32),50-29*q,14,ivory)),
    'All done 表示餐已结束。Can I help 先询问能否帮忙。',0);
  pair('d9','称呼和身份','room',['teacher','elder'],['phone','home'],['教师来电','家人见面'],['Miss Yu 对应老师来电，回应自己听得见。','Dad 是家庭场合的称呼。']);
  step('d10','共同完成作品',['看作品','看参与者'],n=>stage('room')+glyph('art',n?47:81,58,n?1.05:1.52)+
    (n?glyph('friends',122,53,1.04):''),['画作得到赞美，先致谢。','team helped 补充同伴的贡献，不独占功劳。']);
  step('d11','门口的方向',['离校时','迟到想进'],n=>stage('room')+glyph('door',118,54,1.34)+glyph('Jo',31,56,1)+
    arrow(n?54:89,53,n?90:54,53)+(n?glyph('guess',75,26,.65):''),['Goodbye 用于离开。','课已开始，May I come in 先询问能否进入。']);
  chain('d12','请对方递盘子','desk','Pat','plate','Jo','could 和 please 把传递盘子的动作说成请求。');
  icons.plate=round(0,0,20,paper)+round(0,0,14,ivory);
  step('d13','打断与沟通',['说具体情况','邀请交谈'],n=>stage('room')+glyph('Pat',30,65,.88)+glyph('Jo',129,63,.88)+
    (n?arrow(61,47,96,47)+arrow(96,63,61,63):speech(74,27,'hurt',coral,75)),
    ['I felt hurt 把重点落在刚才的事件和感受。','Can we talk? 邀请对方交流，没有泛化指责。']);
  // A comparison never introduces a second real object. Where a process
  // is conjectured, the diagram explains what can and cannot be inferred.
  insert('e0','排队占去的时间',R('已经等候',0,3,1,'小时'),n=>[stage('day')+r(4,i=>glyph('Jo',26+36*i,42,.75))+
    r(3,i=>box(16+43*i,80,41,19,i<n?teal:paper,3)+(i<n?l(22+43*i,90,52+43*i,90,paper,2):'')),n+' / 3 h',n===3?'原句用 ate 形容三小时都用来等候。':'逐格累计，上午被等待占去的部分越来越多。']);
  motion('e1','一片叶子漂动',q=>stage('lake')+glyph('leaf',27+106*q,67+2*Math.sin(q*10),1.08,9*Math.sin(q*9))+
    draw('M14 82Q40 76 66 82T121 82T152 82',paper,2),'一片叶子像小船那样漂。pond 里仍只数到一个物体。');
  step('e2','谁给我们遮护',['树的形象','父亲的关爱'],n=>stage(n?'room':'park')+
    glyph(n?'elder':'tree',74,40,1.48)+r(2,i=>glyph(i?'Pat':'Jo',43+70*i,80,.77))+
    draw('M20 77Q80-52 140 77',n?teal:leafy,3),['树冠像一顶遮护的伞。','Dad 给予照顾，与遮护的作用相似。']);
  motion('e3','交换家乡食谱',q=>stage('room')+glyph('Jo',26,63,.91)+glyph('Pat',134,63,.91)+
    glyph('list',49+62*q,38,.66)+glyph('note',111-62*q,77,.67)+
    draw('M42 45Q80-8 118 45',teal,2.6),'食谱在两人之间交换。bridge 表示交流建立了联系。',0);
  motion('e4','打开视野',q=>stage('day')+glyph('town',80,59,1.52)+
    box(5,7,57*(1-q)+4,97,teal)+box(151-57*(1-q),7,57*(1-q)+4,97,teal)+
    l(6,8,155,8,bark,5)+l(6,104,155,104,bark,6),
    '窗外景象逐渐显露，用来说明旅行带来新的认识。这里是比喻图。',0);
  motion('e5','从不适到适应',q=>stage('lake')+
    r(3,i=>draw('M8 '+(56+18*i)+' q16 '+(-17*(1-q))+' 34 0t35 0t35 0t39 0',paper,2.6))+
    glyph(q<.5?'nervous':'happy',31+97*q,33,.91),
    q=>q<.5?'rough water 形容开学初的紧张。':'到周五逐渐适应。水面只用来比喻感受。');
  motion('e6','湖面映出天空',q=>b(4,5,152,52,sky,3)+b(4,56,152,50,sea,3)+l(4,56,156,56,teal,2)+
    glyph('cloud',32+96*q,27,.86)+'<g opacity=".64" transform="translate(0 112) scale(1 -1)">'+
    glyph('cloud',32+96*q,27,.86)+'</g>','拖动天空中的云，水面下的倒影跟着移动。like a mirror 写的是湖的映照作用。');
  motion('e7','弯曲的岩石轮廓',q=>stage('beach')+shape('M25 87Q16 28 68 27Q92 4 117 39Q145 49 134 24Q161 62 110 62L93 89Z',slate)+
    at(113,38,draw('M-28-9Q-11-22 4 1Q32 11 21-14',gold,5),q)+
    ring(47+74*q,46,24),'画圈观察突出的弯曲部分。看起来像象鼻，实际是岩石。');
  step('e8','钥匙的作用',['按字面','放回原文'],n=>stage('light')+glyph(n?'guess':'key',37,52,1.02)+
    arrow(65,52,93,52)+glyph(n?'book':'open',121,54,1.19),
    ['钥匙用来打开门。','好奇心引出问题，问题开启探索。']);
  motion('e9','根间的幼鱼',q=>stage('lake')+r(4,i=>draw('M'+(20+i*40)+' 8q-12 24 5 46l-16 38',bark,4))+
    r(2,i=>glyph('fish',36+77*q+i*20,49+22*i,.44+.29*q)),
    '幼鱼在这里的根间长大。nursery 强调庇护幼小生物的作用。');
  motion('e10','烟笼罩街道',q=>stage('road')+r(3,i=>glyph('town',30+50*i,72,.83))+
    r(8,i=>d(23+16*i,29+8*Math.sin(i),6+13*q,'#394459a6')),
    '深色烟雾像围在城市周围的围巾。拖动只作比喻演示，没有污染测量数据。');
  const tracks=[[17,27],[77,8],[146,28],[132,96],[29,95]];
  insert('e11','线路汇到哪里',R('追踪路线',1,5,3,'条'),n=>[stage('light')+
    tracks.map(([x,y],i)=>l(x,y,80,54,i<n?teal:fog,i<n?5:2)+round(x,y,6,i<n?gold:paper)).join('')+
    glyph('railA',80,54,.87),n+' / 5',n===5?'五条线路相遇，heart 比喻枢纽。':'从各端点追踪，观察每条线的共同终点。']);
  motion('e12','碎片的切口',q=>stage('desk')+
    shape('M12 18H65L54 48L72 53L53 93H12Z',teal)+
    at((1-q)*27,0,shape('M65 18H124V93H53L72 53L54 48Z',gold)),
    q=>q===1?'曲折的切口刚好拼合。修复像拼图，需要匹配碎片。':'移动右侧碎片，检查切口能否对准。');
  motion('e13','两种传统相遇',q=>stage('stage')+glyph('Pat',26+30*q,64,.93)+glyph('guest',134-30*q,64,.93)+
    draw('M28 37Q80-3 132 37',gold,3),
    '两种传统在同一舞台交流。bridge 指联系，图中没有真实桥梁。');
  motion('f0','树荫扩展',q=>stage('road')+r(3,i=>
    b(16+i*48,76,15+28*q,20,'#1d694d52',7)+glyph('tree',32+48*i,54,.6+.33*q)),
    '图示树荫变化。may 暗示更凉快只是一种可能，不能直接断言气温下降。');
  motion('f1','田地的变化',q=>stage('day')+b(5,61,150,45,bark,5)+b(5,61,150*(1-q),45,leafy,4)+
    glyph('sun',30+99*q,33,.91)+
    r(3,i=>at(33+i*44,70,draw('M0 0L-7 10L2 15L-1 30',ink,2),q)),
    '热度上升在先，田地变干是 as a result 引出的结果。这里只演示文中顺序。');
  step('f2','证据和猜测',['看笑容','查房屋依据'],n=>stage('light')+glyph('happy',39,56,1.02)+
    (n?glyph('guess',121,54,1)+dash(66,56,93,56):glyph('family',116,55,1.03)),
    ['能看到一家人在笑。','新房没有出现，不能补出笑的原因。']);
  motion('f3','去取水',q=>stage('room')+glyph('Jo',34+55*q,64,.96)+glyph('water',128,52,1.01)+
    trail(37,94,91,94,q),'先口渴，so 之后写的是去取水。',0);
  insert('f4','树与筑巢位置',R('示意移去',0,3,1,'棵'),n=>[stage('forest')+
    r(3,i=>i>=n?glyph('tree',31+i*49,58,.92)+glyph('nest',33+49*i,42,.51):l(17+49*i,77,46+49*i,77,bark,4)),
    '示例还余 '+(3-n)+' 棵','用三棵树各一处位置举例，树少使可用位置减少。材料没有给出精确数量或唯一原因。']);
  motion('f5','屋顶积雪',q=>stage('snow')+glyph('home',65,68,1.63)+
    draw('M25 56L64 32L105 56',paper,2+15*(1-q))+r(3,i=>d(115+12*i,58+14*i,4*q,blue)),
    '气温升高后，屋顶积雪开始融化。线条粗细只示意变化方向。');
  motion('f6','一场雨的两个结果',q=>stage('rain')+
    shape('M12 106L99 106L135 48H93Z',sand)+b(7,90-27*q,61+81*q,15+27*q,sea,5)+
    glyph('leaf',30,83-22*q,.54),
    q=>q<.7?'先看池塘蓄水，继续向右找第二项变化。':'留意水面也覆盖了小路。原句报告两个结果。',100);
  three('f7','先后顺序','room',['sign','laptop','coat'],['看到广告','搜索品牌','比较外套'],
    ['广告引出搜索。','look up 表示查找品牌。','Then 才比较外套。']);
  step('f8','照片能说明什么',['观察地面','寻找记录'],n=>stage('desk')+at(49,55,photo(prop.dunes),1.32)+
    (n?glyph('guess',122,56,1.03):''),['能直接看到地面干燥。','缺少时间序列，无法确定半年降水情况。']);
  motion('f9','看中后试戴',q=>stage('room')+glyph('dancer',35,57,1.13)+glyph('scarf',36,56,.54)+
    glyph('Pat',124,57,1.13)+glyph('scarf',75+48*q,76-19*q,.55),'相似的围巾引起试戴的兴趣。没有付款记录。',0);
  step('f10','能否接入课程',['接入前','可以加入'],n=>stage('room')+glyph('laptop',41,58,1.14)+
    (n?arrow(70,58,93,58)+glyph('class',122,52,.89):dash(73,57,108,57)),
    ['先检查接入条件。','连接改善使课程可参与，无法判断是否完成。']);
  motion('f11','院子变公园',q=>stage('park')+glyph('friends',37,64,.96)+glyph('tree',120,78-34*q,.32+.81*q)+
    glyph('bloom',82,78,.3+.44*q),'邻里先合作，公园是行动成果。');
  step('f12','担心与事实',['看台词','看担心'],n=>stage('stage')+glyph(n?'nervous':'note',78,56,1.21)+
    (n?speech(117,22,'might',blue,68):''),['角色正在准备台词。','might 说明害怕自己可能忘记，尚未证明已经忘词。']);
  // Follow a text from a hook, report or observation to its purpose.
  step('g0','假想的选择',['想象物品','讨论意义'],n=>stage('beach')+glyph('island',47,59,1.18)+
    (n?glyph('friends',117,61,.87)+speech(109,19,'Why?',jade,66):glyph('drum',118,58,.95)+glyph('guess',115,23,.59)),
    ['问题邀请你想象带一件东西去岛上。','引子引向 why play matters，讨论玩耍的意义。']);
  step('g1','路线与留言',['看路线','观众回应'],n=>stage('park')+draw('M20 90L64 57L48 23L132 23',blue,4)+
    glyph('flag',125,23,.69)+(n?glyph('message',107,72,.98):glyph('Jo',27,75,.84)),
    ['先向旅行者打招呼，介绍路线。','邀请观众在下方留下自己的路线。']);
  step('g2','从经历到号召',['上个春天','邀请你行动'],n=>stage('park')+
    glyph('tree',36,50,1.08)+glyph('tree',79,54,.88)+glyph(n?'guest':'friends',126,60,.82)+
    band(80,94,n?'yours too':'two trees',n?jade:blue,98),
    ['记录中他们曾保护两棵树。','用自己的经历鼓励读者行动，没有说读者已经做完。']);
  motion('g3','跟随下一组',q=>stage('night')+r(3,i=>glyph('lantern',28+52*i,23,.63))+
    glyph('friends',82+48*q,70,.98)+glyph('camera',27+48*q,77,.74),'welcome 是开场。镜头随后跟着下一组，引导观众观看。',0);
  motion('g4','走向草地',q=>stage('park')+glyph('gate',27,44,.91)+glyph('team',127,53,.83)+
    glyph('Pat',29+69*q,81,.75)+trail(34,100,99,100,q),
    '场地在门口附近。移动人物演示邀请希望读者前往的地点。',0);
  motion('g5','纸箱变成模型',q=>stage('desk')+r(3,i=>{
    const x=32+49*i,y=57-17*q*(i%2);
    return box(x-18,y-4,36,39+17*q*(i%2),sand,2)+
      shape('M'+(x-18)+' '+(y-4)+'L'+x+' '+(y-4-18*q)+'L'+(x+18)+' '+(y-4)+'Z',teal)+
      r(2,j=>b(x-12+j*15,y+7,9,12*q,blue,1));
  }),q=>q<.5?'用废弃的纸箱作材料。':'示例把旧纸箱变为城市模型，Try 鼓励读者也尝试再利用。',0);
  step('g6','再观察的时间',['中午','下午四点'],n=>stage('sky')+
    b(5,77,150,29,leafy,4)+glyph('sun',n?26:65,n?39:17,.77)+l(73,50,73,89,bark,5)+
    l(74,89,n?129:80,89,slate,6)+clockAt(127,32,n?4:12,.91),
    ['先提出影子怎样移动的问题。','换个时间再观察。图只举一个可能的位置，原文没有给出影长数据。']);
  step('g7','码头与故事',['询问听过没','准备讲述'],n=>stage('sea')+
    r(4,i=>l(14+29*i,66,14+29*i,96,bark,4))+l(11,67,111,67,sand,8)+glyph(n?'book':'guess',116,34,1.02),
    ['提问用来了解读者是否知道这个老码头。','I’ll tell you its story 预告后面会讲故事。']);
  step('g8','给书找编号',['看编号','定位书本'],n=>stage('books')+r(3,i=>{
    const x=35+45*i,y=n&&i===1?26:38;
    return box(x-19,y,38,58,[teal,blue,plum][i])+tag(x,y+19,'B'+(i+1),31,night,12);
  })+band(80,14,'B2',teal,53),['示例先拿到编号 B2。','取出同号书，说明 codes 怎样帮助识别。原文没有限定具体编号。']);
  calendarPair('g9','邀请一起清理',['现状','计划'],['now','Sun'],['paper','bin'],['小路有垃圾。','周日的清理活动需要人参加。']);
  step('g10','洪水后的倡议',['写信背景','邀请合作'],n=>stage('road')+glyph('home',42,49,1.37)+
    (n?glyph('friends',117,64,1.08)+glyph('tool',95,31,.78):b(5,65,150,38,sea,6)),
    ['信写在洪水之后。','let’s rebuild 号召邻里一起重建，不能说已经完成。']);
  step('g11','吸引读者到报名',['开头问题','读到邀请'],n=>stage(n?'night':'room')+
    glyph('art',45,51,1.09)+glyph(n?'list':'guess',118,56,.92)+(n?glyph('pen',117,76,.68):''),
    ['开头问是否想学画。','后面给出晚间课的报名邀请。']);
  step('g12','画作与心情',['回忆第一张','鼓励新手'],n=>stage('room')+glyph('art',39,54,1.1)+
    glyph(n?'writer':'happy',120,57,1.04)+arrow(66,56,94,56),['回忆第一张速写曾逗自己笑。','用这段经历鼓励新手不怕犯错。']);
  step('h0','怎样回应失误',['独自练习','提议一起'],n=>stage('stage')+glyph('nervous',37,56,.98)+
    (n?glyph('guest',121,68,.98)+speech(102,21,'Together?',jade,90):glyph('guess',118,42,.84)),
    ['对方漏掉一个音，仍希望再试。','Want to try 先征求意见，保留对方的选择。']);
  insert('h1','还剩的十分钟',R('假设已过',0,10,0,'分'),n=>[stage('road')+glyph('friends',32+89*n/10,55,.91)+
    r(10,i=>b(11+14*i,88,12,15,i<n?fog:teal,2)),
    (10-n)+' min left',n?'模拟时间流逝，不能据此判断实际路程。':'原话说还剩十分钟，可以商量一起走过去。']);
  step('h2','开口问需要',['看到紧张','询问需要'],n=>stage('room')+glyph('nervous',39,65,1.08)+
    glyph('guest',121,62,.96)+(n?speech(79,21,'What helps?',blue,99):''),['当事人还不确定自己需要什么。','开放式询问，先听对方的想法。']);
  motion('h3','找六号教室',q=>stage('room')+r(3,i=>glyph('door',32+49*i,42,1.03)+
    band(32+49*i,38,String(4+i),blue,27))+glyph('friends',36+92*q,83,.89),
    q=>q===1?'来到 Room 6。Shall I 先询问是否需要带路。':'示例教室门牌从 4 到 6，目标是最后一间。',0);
  step('h4','演讲的两个位置',['开场','结尾'],n=>stage('stage')+glyph('mic',78,40,1.04)+
    l(20,85,140,85,paper,5)+pointer(n?135:27,81)+glyph(n?'loop':'ok',n?127:28,53,.74),
    ['具体肯定开场的优点。','Try the end again? 邀请对方再练结尾。']);
  step('h5','找书的进度',['已查过','提出帮忙'],n=>stage('room')+glyph('bag',46,60,1.29)+
    (n?glyph('friends',119,60,.91)+speech(102,18,'Help?',teal,63):glyph('guess',115,52,.88)),
    ['已经找过书包，书还没找到。','Shall I help? 提出帮助，没有说找到书了。']);
  step('h6','清理后的建议',['原来捡到','今后建议'],n=>stage('park')+
    (n?glyph('cup',82,53,1.28)+glyph('loop',121,32,.76):
      grid(5,3,36,34,43,45,(x,y)=>glyph('cup',x,y,.68))),
    ['先肯定捡起五只塑料杯。','下一步建议使用可重复使用的杯子。']);
  step('h7','登台前的邀请',['准备好了','最后试一次'],n=>stage('stage')+glyph('Jo',49,58,1.06)+
    glyph(n?'loop':'ok',117,53,.83),['对方说自己已准备好。','提出再练最后一次，决定权仍留给对方。']);
  step('h8','从作品追问过程',['看模型','听起点'],n=>stage('desk')+glyph('rocket',80,52,1.33)+
    (n?glyph('guess',31,29,.79)+arrow(52,32,68,45):''),['模型以火箭为例。对方希望多讲一点。','How did you start? 追问起步过程，不替对方作答。']);
  step('h9','分享相似感受',['第一次尝试','同伴陪练'],n=>stage('room')+glyph('Jo',42,62,.94)+
    glyph('mic',78,54,.68)+(n?glyph('guest',120,57,1.08):glyph('nervous',117,37,.77)),
    ['对方是第一次尝试，害怕先开口。','用自己的相似经历回应，再问是否一起练。']);
  step('h10','三行中的下一行',['第一行已会','邀请练第二行'],n=>stage('desk')+box(15,6,131,100)+
    r(3,i=>l(54,26+30*i,128,26+30*i,i===n?teal:slate,i===n?6:3))+
    glyph('ok',34,26,.5)+(n?arrow(23,56,43,56):''),['已会第一行，另有两行。','建议接下来试第二行。第三行还没有练完的证据。']);
  step('h11','面试陪练',['一个问题','两个问题'],n=>stage('room')+r(n+1,i=>glyph('guess',54+54*i,34,.95))+
    glyph('friends',81,80,.91),['面试是担心的具体事情。','two questions 表示提议练习两个问题。']);
  step('h12','分享笔记',['没有记录','提出分享'],n=>stage('room')+glyph('Jo',32,62,.92)+glyph('friends',125,61,.83)+
    (n?arrow(108,28,55,28)+glyph('note',75,51,.71):glyph('guess',75,25,.75)),
    ['缺席的同伴缺少小组笔记。','Want our notes? 先问对方是否需要。']);
  // Deixis: keep the reference fixed while moving the speaker. A switch
  // of viewpoint is shown independently of the student's chosen inflection.
  const viewpoint=(key,scene,person,thing,terms,notes,code=['第一视角','第二视角'])=>step(key,'说话的位置',code,n=>stage(scene)+
    glyph(person,39,69,1)+glyph(thing,121,67,1.02)+speech(n?112:48,19,terms[n],n?jade:blue,85)+
    glyph('mic',n?97:61,75,.52),notes);
  icons.boatArt=photo(prop.boat);
  icons.trainArt=photo(prop.train);
  icons.bigEar=round(-14,-4,12,slate)+round(14,-4,12,slate)+round(0,-3,14,slate)+d(-5,-6,2,ink)+d(5,-6,2,ink)+
    draw('M0 2V16Q0 25 13 16',slate,8);
  const drawing=(key,painter,thing,phrases,texts)=>step(key,'谁介绍这幅画',['本人','同伴'],n=>
    stage('room')+glyph(painter,27,70,.89)+glyph(thing,80,60,.93)+glyph('guest',133,69,.85)+
    speech(n?113:47,20,phrases[n],n?jade:blue,86),texts);
  drawing('i0','Pat','boatArt',['I paint','She paints'],['Mia 本人用 I paint。','同伴用 She paints，画的仍是船。']);
  viewpoint('i1','snow','Jo','bear',['It sleeps','I sleep'],['观察者用 It 描述熊。','纸偶熊谈自己，用 I sleep。'],['观察者','纸偶熊']);
  viewpoint('i2','park','guest','bigEar',['You have','I have'],['主持人对大象说 You。','大象说自己的耳朵，用 I。'],['主持人','大象']);
  step('i3','Jo 的卡片',['同伴说','Jo 自己说'],n=>stage('room')+
    glyph('Jo',38,66,1.01)+glyph('elder',126,66,.92)+glyph('letter',68+24*n,66,.61)+
    speech(n?51:106,20,n?'I send':'Jo sends',n?jade:blue,85),
    ['说 Jo sends 时，Jo 是第三人称。','说 I send 时，还是 Jo 寄给妈妈。']);
  step('i4','谁的书',['Leo 说','同伴提醒'],n=>stage('books')+glyph('Lee',36,65,1.02)+
    glyph('book',57,72,.63)+glyph('Pat',131,66,.93)+speech(n?113:47,20,n?'your books':'my books',n?jade:blue,87),
    ['Leo 说自己的书，用 my。','对 Leo 说时用 your，书仍归 Leo。']);
  viewpoint('i5','forest','deer','guest',['I eat','It eats'],['鹿自己说 I eat。','访客说 It eats，保留吃叶子的事实。'],['小鹿','访客']);
  viewpoint('i6','day','Pat','guest',['I did','Rui went'],['Rui 简短回答 did。','改用名字 Rui 转述，保留过去时间。'],['Rui','采访人']);
  step('i7','海边走路的人',['读信人说','角色自己说'],n=>stage('beach')+
    glyph('Jo',45+n*60,69,1)+trail(45,96,105,96,n)+speech(n?104:56,21,n?'I walk':'He walks',n?jade:blue,89),
    ['读信人用 He walks。','角色本人用 I walk，每天散步的习惯不变。']);
  viewpoint('i8','snow','guest','mountain',['its top','my top'],['游客说山顶用 its top。','用山峰的口吻说 my top。'],['游客','山峰']);
  drawing('i9','Pat','trainArt',['I draw','She draws'],['Lin 自己说 I draw。','同伴转述 She draws，画的是火车。']);
  step('i10','谁会游泳',['Pia','Jo'],n=>stage('lake')+glyph(n?'Jo':'Pat',37,53,1.02)+
    glyph('pool',119,54,.98)+glyph(n?'cross':'ok',79,55,.61),['Pia 会游泳。','Jo 不会。两条信息合起来应保留 Only Pia。']);
  step('i11','同一个妹妹',['记录者说','Leo 自己说'],n=>stage('room')+
    glyph('Lee',33,65,1.01)+glyph('girl',126,68,.95)+glyph('book',71+n*21,66,.68)+
    speech(n?54:104,20,n?'my sister':'his sister',n?jade:blue,83),
    ['记录者用 his 指 Leo 的。','Leo 说 my sister，借书对象没有变。']);
  step('i12','树和鸟群',['鸟群原话','读信人转述'],n=>stage('forest')+glyph('tree',41,68,1.16)+
    r(2,j=>glyph('bird',29+30*j,50+j*15,.58))+glyph('guest',126,66,.99)+
    speech(n?111:49,19,n?'their trees':'our trees',n?jade:blue,85),
    ['鸟群称自己的树为 our trees。','读信人站在鸟群外面，称为 their trees。']);
  // Recorded data stay visible in the source pane. Extra values in the
  // drawing are counterfactuals, not measurements from an additional test.
  const numeric=(key,name,lo,hi,unit,draw,read,step=1)=>{
    const base={
      j0:[5,3],j1:[7,3],j4:[2,6],j5:[8,5],j6:[4,7],j7:[4,9],
      j8:[2,5],j9:[3,7],j10:[6,2],j11:[5,1]
    }[key];
    const [x,y]=base;
    insert(key,name,R(name,lo,hi,y,unit,step),n=>[draw(x,n),x+' / '+n+' '+unit,
      (n===y?'原记录。':'仅试改第二组。')+read(n,x)]);
  };
  const compare=(n,x,unit)=>n===x?'两组相等。':'第二组'+(n>x?'多 ':'少 ')+Math.abs(n-x)+' '+unit+'。';
  const countTwo=(kind,theme,unit,icons)=>numeric(kind,theme,0,8,unit,(x,n)=>stage('light')+
    [x,n].map((m,j)=>{
      const y=10+j*49;
      return roundBox(6,y,148,43,paper)+tag(21,y+21,j?'B':'A',23,j?jade:blue)+
        grid(m,4,50,y+12,27,19,(xx,yy,i)=>icons(j,xx,yy,i));
    }).join(''),(n,x)=>compare(n,x,unit)+({
      j0:'B 表示有把手，结果限本次试验。',j9:'B 是另一区域，不能从数目推出年代。',
      j10:'B 组有标签，记录还写到后来保留了标签。',j11:'B 组使用夹子，比较丢失数量。'
    })[kind]);
  countTwo('j0','掉落卡片数','张',(j,x,y,i)=>at(x,y,box(-9,-6,18,12,j?mint:sky)+d(0,0,2,teal),1,(i%3-1)*16));
  const times=(key,name,what,tagA,tagB,why)=>numeric(key,name,1,8,'秒',(x,n)=>stage('light')+
    [x,n].map((m,i)=>{
      const y=13+49*i;
      return glyph(what,27,y+18,.74)+r(8,j=>b(56+12*j,y,10,j<m?22:9,j<m?i?jade:blue:fog,2))+
        title(99,y+39,(i?tagB:tagA)+' · '+m+' s',103,ink,12.6);
    }).join(''),(n,x)=>compare(n,x,'秒')+why(n,x));
  times('j1','扣合用时','clip','old','new',(n,x)=>n<x?'新扣用时较短。':n>x?'旧扣更快。':'两种扣用时一样。');
  const colours=(key,items,cols)=>step(key,'观察两种颜料',['第一种','放入第二种','看记录结果'],n=>stage('desk')+
    r(2,i=>{const x=41+i*78;return box(x-24,14,48,39,i>n?paper:cols[i])+(i===n?l(x-16,59,x+16,59,jade,2):"")+
      title(x,39,items[i],42,i===1?ink:paper,12.4)})+
    (n===2?box(50,70,60,34,cols[2])+title(80,93,items[2],54,paper,12.8)+
      arrow(41,53,61,71)+arrow(119,53,99,71):round(80,83,16,paper)),n=>n<2?'按原记录依次对照起始颜色。':
    '本次记录得到 '+items[2]+'。示意色不预测任意颜料的实际结果。');
  colours('j2',['blue','yellow','green'],[blue,gold,jade]);
  colours('j3',['red','yellow','orange'],[rose,gold,'#b95720']);
  numeric('j4','九点的水滴数',0,8,'滴',(x,n)=>stage('light')+r(2,i=>{
    const xx=42+76*i;return box(xx-33,13,66,61,ivory)+l(xx-32,15,xx+32,15,teal,3)+grid(i?n:x,3,xx-20,24,19,19,
      (u,v)=>at(u,v,shape('M0-9Q-13 6 0 7Q12 6 0-9Z',sea),.71));
  })+lineTags('8 am','9 am',1),(n,x)=>compare(n,x,'滴')+'两次都看同一只袋子，same wall 指袋壁。只能比较看见的数量，无法判断原因。');
  numeric('j5','试调灯位',3,10,'厘米',(x,n)=>stage('light')+r(2,i=>{
    const len=6*(i?n:x),y=53+50*i;
    return l(7,y,154,y,slate,2)+l(76,y,76,y-18,bark,5)+l(76,y,76+len,y,slate,5)+
      l(76-len,y-36,76+len,y,gold,1.8)+at(76-len,y-36,shape('M-9-2L-5-12H5L9-2Z',gold)+round(0,0,3.2,orange));
  }),(n,x)=>compare(n,x,'厘米')+'同一根杆。图示光线经过杆顶，记录只改变灯位。');
  numeric('j6','折后跨度',2,9,'厘米',(x,n)=>stage('light')+[x,n].map((m,i)=>{
    const a=80-m*7,z=80+m*7,y=30+i*49;
    return box(a-7,y,14,16,slate)+box(z-7,y,14,16,slate)+l(a,y,z,y,i?jade:blue,5)+
      (i?draw('M'+a+' '+y+'L80 '+(y-17)+'L'+z+' '+y,jade,2):'')+
      title(80,y-4,m+' cm',52,ink,12.7);
  }).join(''),(n,x)=>compare(n,x,'厘米')+'这里比较长度，第二行是折后的纸桥。');
  numeric('j7','厚壳的质量',1,10,'克',(x,n)=>stage('desk')+r(2,i=>{
    const a=42+i*76,height=6*(i?n:x);
    return b(a-25,86-height,50,height,i?jade:blue,4)+glyph('phone',a,53-height/2,.65)+
      title(a,102,(i?n:x)+' g',60,ink,13);
  }),(n,x)=>compare(n,x,'克')+'质量能比，薄壳的防水情况未知。');
  times('j8','闪光持续时间','shine','A','B',(n,x)=>n>x?'乙站亮得久。':n<x?'甲站亮得久。':'两站一样久。');
  countTwo('j9','B 区的件数','件',(j,x,y,i)=>glyph('stone',x,y,.41,i*17));
  countTwo('j10','分错的件数','次',(j,x,y,i)=>glyph('cross',x,y,.37));
  countTwo('j11','丢掉的标签','张',(j,x,y,i)=>at(x,y,box(-9,-5,18,10,gold,2)+d(-5,0,2,slate),1,j?6:18));
  // Combining statements. Both details remain on screen when joined.
  const also=(key,name,scene,subject,left,right,reason)=>step(key,name,['第一点','第二点','两项合看'],n=>stage(scene)+
    glyph(subject,34,56,1.02)+r(2,i=>{
      const y=31+50*i;
      return n===i||n===2?arrow(57,56,96,y)+glyph(i?right:left,121,y,.88):d(121,y,17,'none',slate,2);
    }),n=>n===2?reason:'先看一条事实，再切换到合看，保留两项。');
  icons.catPatch=colorize(prop.cat,paper,sand)+d(-9,-6,6,night)+d(11,10,8,night);
  step('k0','同一只猫',['黑色斑块','白色毛发','两色合看'],n=>stage('light')+glyph('catPatch',80,56,1.78)+
    (n===2?ring(80,56,44):ring(n?95:64,n?47:45,13,ochre)),['先看黑色部分。','white too 添加同一只猫的另一特征。','只数到一只猫，身上有两种颜色。']);
  also('k1','Jo 的两个动作','room','Jo','happy','wave','同一人先微笑，又打招呼，两个动作用 and 连接。');
  also('k2','我的两项家务','room','guest','plate','dog','also 保留洗碗，再加上喂狗。');
  also('k3','同一所学校','day','school','ball','science','体育馆和实验室都属于这所学校。');
  also('k4','国家 A 的记录','desk','@A','@English','@French','also 补充同一行的信息。这里的 A 只是示例。');
  also('k5','同一个周日','room','@Sun','chess','book','下棋和阅读都发生在周日。');
  step('k6','分处计数',['这里','那里','合计'],n=>stage('lake')+
    r(5,i=>{const x=[24,53,92,113,138][i],y=34+(i%2)*35,active=(i<2?0:1)===n||n===2;
      return glyph('duck',x,y,active?.73:.5)+(active?d(x,y+17,3,ochre):'')})+
    band(80,98,['2','3','2 + 3 = 5'][n],jade,94),['这里有两只。','那里另有三只。','分处计数后合并，一共五只。']);
  also('k7','介绍自己','room','guest','@ten','@York','主语是同一人，年龄和来源地都保留。');
  also('k8','屏幕的用途','room','screen','art','mic','除展示画作外，还可以做现场演讲。');
  step('k9','同一所房子',['看花园','看阳台','合并两处'],n=>stage('day')+glyph('home',96,54,1.21)+
    (n===1?'':r(3,i=>glyph('flower',19+15*i,74,.52)))+
    (n===0?'':box(98,51,36,16,sand,1)+r(4,i=>l(103+8*i,47,103+8*i,67,bark,2))),
    ['第一条说房子带花园。','as well 添加阳台。','两处都保留，房子没有换。']);
  icons.frame=box(-21,-20,42,40,teal)+box(-15,-14,30,28,ivory);
  also('k10','两个特点','desk','frame','quill','steel','羽毛示意轻，钢材只比喻结实。原文没有说框架的材质。');
  step('k11','两种交通服务',['看公交','看火车','两项合看'],n=>stage('road')+
    (n===1?'':glyph('bus',43,72,1.12))+(n===0?'':glyph('train',118,44,1.09)),
    ['still 表明公交仍然运行。','火车是新增的服务。','in addition to 表示两项服务都保留。']);
  step('l0','先查需要',['检查已有','记缺项'],n=>stage('desk')+r(3,i=>glyph(['pen','book','ruler'][i],34+45*i,40,.8)+
    (n?glyph(i===1?'guess':'ok',34+45*i,81,.55):'')),['用学习用品举例，先核对已有的。','只把缺少的项目列入考虑，原故事没指定商品。']);
  step('l1','从失误找线索',['模型倒下','检查薄弱处'],n=>stage('desk')+
    at(80,61,prop.tower,1.41,n?0:64)+(n?ring(65,76,16):''),['示例用塔形模型，看到结果还需查原因。','圈出待检查处。还没有足够信息确定失败的原因。']);
  motion('l2','换角度查证',q=>stage('light')+glyph('box',80,52,1.12)+
    glyph('camera',28+105*q,58+29*Math.sin(q*Math.PI),.76)+arrow(42+73*q,54+18*Math.sin(q*Math.PI),80,55),
    '只看一侧可能遗漏信息。换情境时，可以比较两位见证人的叙述。');
  insert('l3','每天读一页',R('示例天数',1,5,1,'天'),n=>[stage('books')+
    r(5,i=>box(12+28*i,25,23,56,i<n?ivory:fog)+title(23+28*i,59,(i+1)+'',18))+
    labelScale(n-1,4),n+' '+(n===1?'page':'pages'),'每天一页，连续天数只作举例。把小目标迁移到每天练一个动作。']);
  step('l4','家的意义',['看房间大小','看家人在做什么'],n=>stage('room')+
    (n?glyph('family',80,54,1.45)+glyph('heart',121,20,.7):glyph('bed',80,58,1.64)),
    ['大房间本身还不能说明依恋。','家人一起笑，换个情境可安排共同用餐。']);
  step('l5','看过之后',['看示范','自己动手'],n=>stage('desk')+glyph(n?'paper':'film',47,56,1.06)+
    glyph(n?'fold':'Jo',119,56,1.02)+arrow(n?72:91,57,n?94:71,57),
    ['观看示范是起点。','把亲自尝试迁移到折纸，示意从纸张到作品。']);
  motion('l6','为新同学引路',q=>stage('room')+glyph('door',129,47,1.08)+glyph('friends',33+66*q,69,.94)+
    trail(32,97,113,97,q),'花时间带新同学参观，换成帮助同学找教室也适用。');
  motion('l7','共同搬模型',q=>stage('room')+glyph('Jo',24+48*q,64,.79)+glyph('Pat',91+48*q,64,.79)+
    glyph('tower',57+48*q,59,.72)+trail(55,94,105,94,q),'保持两人和模型一起移动。合作也能用在分工布置展板上。');
  step('l8','约好使用时段',['全挤在一起','约好轮换'],n=>stage('room')+
    r(3,i=>glyph(['Jo','Lee','Pat'][i],n?33+48*i:61+i*16,60-i*5,.75)+
      (n?band(33+48*i,94,'#'+(i+1),jade,41):'')),
    ['多人同时来，只有一间房。','先定轮次也可用于共享场地，示意序号不代表原来有人数记录。']);
  step('l9','向谁请教',['老师提问','换到团队'],n=>stage('room')+glyph(n?'Lee':'teacher',36,61,.98)+
    glyph('Pat',123,61,1.03)+speech(65,22,n?'Explain?':'Help?',blue,78),
    ['老师也可以请学生帮助。','需要时向队友请教，保留主动学习的做法。']);
  motion('l10','问影子为何移动',q=>stage('light')+glyph('sun',31+98*q,24,.91)+
    l(80,56,80,88,bark,5)+l(80,88,129-98*q,88,slate,6)+l(31+98*q,24,129-98*q,88,gold,1.8),
    '换到影子观察，光源移动时影子的方向和长度都可能变。提问引出可观察的探究。');
  step('l11','复盘再计划',['看上次记录','制订新计划'],n=>stage('desk')+
    glyph('note',40,54,.94)+glyph(n?'list':'cross',118,54,.91)+arrow(67,54,92,54),
    ['上次的失误提供线索。','先检查问题，再计划下一次出行。']);
  // A question mark denotes missing evidence. It does not fill in an answer.
  const gap=(key,name,scene,known,detail,labels,feedback)=>step(key,name,[...labels,'锁定追问'],n=>stage(scene)+
    glyph(known,39,54,n===0?1.16:.79)+glyph(detail,118,54,n===1?1.2:.82)+
    (n===2?glyph('guess',83,24,.74)+dash(53,43,70,29)+dash(95,29,109,43):pointer(n?118:39,26)),feedback);
  gap('m0','街道图的细节','desk','map','sign',['画了什么','靠什么认门'],
    ['先看到街道图。','标志帮助定位。','还缺那些标志具体画成什么样，不能自行补出。']);
  gap('m1','最后使用位置','desk','redPen','note',['失物','最后用笔'],
    ['失物是红笔。','写便条时还有笔。','最后写便条的地点仍未知，适合追问 Where。']);
  icons.redPen=colorize(prop.pen,rose);
  gap('m2','兴趣到职业','room','art','shoes',['小时候','现在'],
    ['小时候喜欢画。','现在设计鞋。','从兴趣转向职业的过程没有给出。']);
  step('m3','躲起来的猫',['工作对象','躲藏情况','问处理办法'],n=>stage('room')+glyph('vet',37,56,1.02)+
    glyph('cat',105+13*Math.min(1,n),58,.91)+(n?box(95,57,56,40,sand):'')+
    (n===2?glyph('guess',76,27,.67):''),['对象是猫。','有些猫会躲起来。','追问如何帮助，现有记录没给出做法。']);
  step('m4','集合信息',['出发时刻','携带物品','还缺什么'],n=>stage('park')+
    (n===0?clockAt(77,57,10,1.46):glyph(n===1?'water':'map',78,56,1.14))+(n===2?glyph('guess',117,33,.79):''),
    ['十点出发。','提醒带水瓶。','碰头地点没有写，追问 Where。']);
  icons.tubes=r(3,i=>box(-19+i*14,-20,11,40,sand,3));
  gap('m5','作品制作过程','desk','light','tubes',['成品','材料'],
    ['成品是灯。','使用了纸管。','连接方式没有说明，追问怎样连接。']);
  step('m6','能看到成效吗',['鸟巢','加标牌','检查证据'],n=>stage('forest')+glyph('nest',45,51,1.06)+
    (n?glyph('sign',111,62,1.05):'')+(n===2?glyph('guess',81,25,.67):''),
    ['观察原位置。','标志设在巢的附近。','hope 表达愿望。设标志后的真实改变尚待追问。']);
  calendarPair('m7','展览与参与信息',['展览日期','参与办法'],['Fri','How?'],['art','guess'],
    ['周五有画展。','已知可以参与，具体方式需要问 How。']);
  step('m8','核实俱乐部人数',['星期','房间号','人数'],n=>stage('room')+
    (n===0?calendar(80,54,'Mon'):n===1?glyph('door',80,46,1.38)+band(80,92,'Room 5',jade,88):
      glyph('guess',79,57,1.34)),['聚会是在周一。','5 是房间号。','不能把 5 当作人数。要问 How many。']);
  step('m9','教练的原话',['说话人','已知作用','问原句'],n=>stage('day')+glyph('teacher',33,59,.98)+
    (n===0?glyph('mic',91,53,.92):n===1?glyph('goalPost',121,60,.9)+glyph('runner',91,68,.82):
      speech(99,23,'...?',teal,78)),
    ['教练给予鼓励。','鼓励帮助当事人完成任务，画面用终点举例。','原话未给出，追问 exactly what she said。']);
  gap('m10','地图与书架','books','map','bookshelf',['工具','用途'],
    ['使用地图。','地图帮助找书架。','应追问怎样使用，不能自行补出具体路线。']);
  step('m11','借和还的时间',['可借物','借用日','归还日'],n=>stage('books')+
    (n?calendar(79,53,n===1?'today':'?')+(n===2?ring(79,59,15):''):glyph('chess',81,56,1.34)),
    ['找桌游，图中用棋类举例。','今天能借。','归还日期仍然空缺。应问 When。']);
  function install(row){
    const [id,name,key,type,sourceTag,s1,s2,good,miss,why]=row;
    const [g,k]=key.split('-').map(Number),alias=({58:'a',69:'b',80:'c',89:'d',90:'e',92:'f',93:'g',95:'h',96:'i',101:'j',102:'k',103:'l',104:'m'})[g]+k;
    const order=(g*5+k+s2.length)%2,opts=order?[miss,good]:[good,miss];
    const lesson=({58:rules,69:request,80:report,89:reply,90:figure,92:cause,93:purpose,95:support,96:speaker,101:testing,102:notes,103:tale,104:notes})[g];
    const task=lesson({g,k,type,tag:sourceTag,s1,s2,good,miss,why,order,opts,lines:[s1,s2]});
    const diagram=diagrams[alias];
    if(!diagram)throw Error('Missing diagram '+alias);
    if(labs[id])throw Error('Duplicate activity '+id);
    const old=task.controls,used=new Set(old.flatMap(q=>q.labels||[])),idx=old.length,extra=diagram.control;
    const axis=extra.labels?C(extra.name,extra.labels.map(z=>used.has(z)?'图中 '+z:z),extra.start):extra;
    const words=task.prompt+(axis.labels?'点右图切换':'拖右图调整')+'「'+extra.name+'」。';
    lab(id,name,'evidence-plus-901-'+key,words,[...old,axis],task.action,(values,show)=>{
      const n=values[idx],[cards,spoken,current,proof,extraInfo]=task.render(values,show);
      const [art,status,detail]=diagram.paint(n,values,row,order);
      const scene=part('trial',at(190,29,art+b(0,0,160,112,'transparent')));
      const handle=axis.labels?tap(idx,(n+1)%axis.labels.length,scene):drag(idx,scene,126/(axis.max-axis.min));
      const buttons=axis.labels?r(axis.labels.length,z=>{
        const w=160/axis.labels.length,x=190+z*w;
        return tap(idx,z,roundBox(x,162,w-2,31,z===n?jade:paper,z===n?jade:fog)+title(x+w/2-1,182,axis.labels[z],w-7,z===n?paper:ink,13));
      }):rail(idx,n,axis.min,axis.max,207,333,178);
      const whole=roundBox(184,3,172,194,paper,'#b9d6cc')+tag(210,16,axis.labels?'对照':'演示',42,jade,12.5)+
        title(293,20,diagram.name,116,ink,14)+handle+title(270,155,status,154,jade,13.5)+buttons;
      const note=status+' · '+detail+' '+extraInfo;
      return [part('outer',cards)+part('figure',whole),spoken+'\n'+current+'\n'+note,proof+'\n'+note];
    });
    const entry=labs[id];
    if(!entry)return;
    // Animation follows the illustration. The chosen source supplies the audio.
    // Restore the classroom's control order before handling any input.
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const tools=root.querySelector('.evidencePlus901 .project-tools');
      tools.prepend(tools.lastElementChild);
    };
    englishPlayback880(entry,axis);
    const setup=entry.run;
    entry.run=(root,result)=>{
      setup(root,result);
      const tools=root.querySelector('.evidencePlus901 .project-tools');
      tools.append(tools.firstElementChild);
      const panel=root.querySelector('.evidencePlus901'),stage=panel.querySelector('.project-stage');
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
  install(["english.beijing-five-lower-match-a-paper-saving-rule-to-a-positive-alternative","把英语环保牌上的禁止事项换成同一目标的正面做法","58-0","plant","草地/正面写法","Do not litter.","Keep the grass clean.","Put litter in the bin.","Leave it on the grass.","禁止乱丢垃圾的目标是保持整洁，正面提醒应给出垃圾去向。"]);
  install(["english.beijing-four-lower-replace-a-ruled-out-action-with-an-allowed-one","回应英语校规提醒时说明接下来改做什么","58-1","chat","走廊/听到提醒后","No shouting here.","Classes are in progress.","I'll speak softly.","I'll call out again.","附近正在上课，回应提醒时可说明自己接下来会降低音量。"]);
  install(["english.pep-four-lower-original-family-rule-purpose","用家庭成员的需要解释一项约定","58-2","night","家中/约定的理由","Keep quiet after eight.","My baby sister sleeps then.","Use a quiet voice.","Turn up the TV.","八点后妹妹要睡觉，降低声音才能照顾她的需要。"]);
  install(["english.pep-four-lower-original-room-specific-sign","按教室名称找到对应的规则","58-3","book","阅览室/选对标牌","Reading Room","Books have numbered places.","Return books in order.","Wash your paintbrush.","先看房间名称，再找和图书归位有关的规则。"]);
  install(["english.pep-four-lower-original-shared-room","用一条班规说明怎样共用教室","58-4","people","共用教室/轮换使用","Share the room fairly.","Two groups need one room.","Take turns.","Keep it for our group.","两组都要用同一间教室，轮换是能让双方使用的做法。"]);
  install(["english.pep4-family-match-a-positive-house-rule-to-whom-it-helps","把英文家庭约定和它照顾到的人联系起来","58-5","night","家中/照顾夜班家人","No loud music this morning.","Dad is asleep after work.","Keep the room quiet.","Sing loudly by his bed.","时间是上午，理由是爸爸下班后正在休息。"]);
  install(["english.rule-suggest-alternative-and-check-agreement","解释一条家庭规则并提出同样可行的替代做法","58-6","chat","家庭阅读/同目标的替代","No phone calls in this room.","Mum needs to read quietly.","Call in another room.","Call beside Mum.","换到别的房间仍可通话，并且不打扰读书的人。"]);
  install(["english.environment-sign-action-and-purpose","用英文环境提示牌说明一项行动及其保护目标","58-7","tree","林间小路/保护环境","Take your rubbish away.","Keep the woodland clean.","Use the bin at the gate.","Drop it under a tree.","把垃圾带到出口垃圾桶，对应保持林地整洁的目的。"]);
  install(["english.jieli5b-sign-pair-a-matching-replacement-action-with-a-different-rule-in-the-same-set","给两条规则各找对应的替代动作","58-8","book","归还书本/替代动作","Do not leave books on seats.","Leave the seats free.","Use the return shelf.","Stack books on seats.","把书送回指定书架才能腾出座位，排整齐放在座位上仍会占地方。"]);
  install(["english.pep5b11-rule-p57","把校园地点和行为提醒相匹配","58-9","screen","电脑室/地点与提醒","Computer Room","Others use the same account area.","Sign out after use.","Leave your page open.","共用电脑要结束自己的登录，下一位才不会继续进入当前页面。"]);
  install(["english.pep5b11-rule-p61","根据图书室内具体行为选择提醒","58-10","chat","图书室/针对高声交谈","No loud talking.","Readers need quiet.","Speak quietly.","Shout across the room.","提醒要落在实际干扰阅读的音量上。"]);
  install(["english.rewrite-rule-to-fit-stated-purpose","把英语规则改写成能解决问题的具体做法","58-11","people","器材角/解决拥挤","Don't crowd the desk.","Only one person fits here.","Line up and wait.","All come at once.","排队等候明确给出一次一人怎样落实。"]);
  install(["english.beijing-six-lower-give-a-polite-replacement-for-a-wasteful-action","给英语环保图配一句能马上照做的提醒","58-12","plant","公园/可执行的提醒","Keep this park clean.","An empty bag is on the path.","Put the bag in the bin.","Keep saying “Clean!”","提醒要告诉人做哪一个动作，不能只重复目标词。"]);
  install(["english.fltrp-wusi-six-lower-distinct-sport-leaflet","辨认英文运动折页中的规则与参加理由","58-13","sport","球类活动/区分规则和理由","Match rule","The team needs a starting signal.","Wait for the whistle.","It's fun to play.","等哨声是开赛规则，觉得好玩是参加理由。"]);
  install(["english.she54-six-lower-distinct-rule-agreement","将英文班规中的禁止事项改写成明确行动","58-14","book","图书角/把禁止改成做法","Don't mix up the books.","Match each number to its shelf.","Sort by shelf number.","Mix all the piles.","按编号归位把不要混放改成能直接实施的做法。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-rule-purpose","把英语班级公约中的课堂行为与要解决的问题对应起来","58-15","people","课堂/每个人都有机会","Do not interrupt.","Everyone needs a turn.","Wait until they finish.","Talk over them.","等待别人讲完，有助于让每个人完整发言。"]);
  install(["english.identify-an-unnamed-venue-from-its-distinctive-rules","用有区分度的英文规则判断告示属于哪个场所","58-16","map","寻找场所/根据规则认地点","Return books at the desk.","Find the right room.","Go to the library.","Go to the gym.","交还图书的提示比一般安静要求更能指向图书馆。"]);
  install(["english.pep-seven-lower-distinct-poster-goal","为英语班规海报选出能落实共同目标的行动","58-17","people","课堂海报/共同目标","Hear every idea.","A few voices take all the time.","Give each person a turn.","Let just one person talk.","轮流发言直接对应每个人的想法能被听到这一目标。"]);
  install(["english.preserve-time-and-place-when-summarizing-an-english-school-rule","把英语校规写成笔记时保留时段和地点","58-18","clock","午休教室/保留时段地点","Read here at lunchtime.","Here means Room 2.","Noon in Room 2.","Any time in any room.","笔记要同时保留午间和二号教室，不能把规定扩大到所有教室和时间。"]);
  install(["english.sflep-seven-upper-write-a-scoring-rule-that-names-the-winning-total","写英语比赛规则时分清一轮怎样得分和最后怎样获胜","58-19","sport","比赛/判断最终获胜","One point per hit.","The first to five points wins.","Reach five to win.","One hit wins the game.","单次命中只得一分。必须把本轮得分和整场获胜条件分开。"]);
  install(["english.write-a-school-rule-and-test-who-it-affects","在英语校规短文中比较规则的收益与影响","58-20","clock","自习时段/兼顾收益和代价","Keep the last ten minutes quiet.","Review now. Discuss later.","Save talk for the break.","Talk through review time.","安静时段有助复习，也压缩讨论时间。把交流另行安排可兼顾两者。"]);
  install(["english.sh8-learn-by-doing-identify-an-english-week-event-from-its-rule-and-participant-role","按活动规则和参与者角色辨认英语周项目","58-21","work","项目周/识别工作角色","Team guides show the route.","Visitors need directions.","Lead the visitors.","Count the tickets.","show the route 是向导职责，和检票任务对应不同角色。"]);
  install(["english.sflep-nine-upper-turn-a-school-rule-proposal-into-an-implementation-plan","给英语校规提案补上有执行者的落实办法","58-22","people","共用器材/落实办法","Return all equipment.","Some items are still missing.","Monitors check the list.","Just hope for the best.","提案需要落实到谁来做和做什么。班长核对清单便于检查遗漏。"]);
  install(["english.beijing-three-upper-switch-from-counting-to-sharing-one","从询问文具数量转到礼貌请求其中一件","69-0","0","Lee/Jo","Jo 有三支铅笔/Lee 想借一支","May I _?/I demand to _.","borrow one","take all three","知道数量后仍须征得同意，请求中的 one 保留只借一支的意思。"]);
  install(["english.fltrp-seven-lower-distinct-clarification","在英语交流中礼貌请求解释不懂的内容","69-1","1","Bo/Ms Lu","没听明白最后一步/请老师再解释","You must _./Could you _?","explain the last step","skip the last step","指出具体没听明白的部分，礼貌请求解释。跳过并不解决理解困难。"]);
  install(["english.sflep-eight-lower-ask-for-approval-without-announcing-a-decision","把英语志愿活动的多项打算收束为一项正式许可请求","69-2","0","Kim/Team lead","有多个志愿服务打算/只申请周六值班","May I _?/I will definitely _.","help on Saturday","lead every event","申请尚未获批。May I 只提出一项具体许可请求。"]);
  install(["english.pep5b11-dialog-p63","在多人展示中把请求与回应配对","69-3","1","Amy/Team B","看到乙组展示/先问能否加入","I insist I will _./Could I _?","join your group","replace your group","加入和取代不同。听到同意之后才能把加入当成已确认。"]);
  install(["english.address-one-classmate-with-a-polite-english-request","用英语礼貌地向同伴提出一项指定行动","69-4","0","Leo/Mia","小组图上还缺标题/请同伴补上","Could you _?/You must _.","add the title","erase the title","保留原来要补标题的动作，换成面向同伴的礼貌问句。"]);
  install(["english.borrow-learning-item-and-respond","在课堂情境中请求借用具体学习物品","69-5","0","Rae/Bo","正要画直线，手边没尺/向同桌借用","May I _?/I have decided to _.","borrow your ruler","take your notebook","先说明希望借哪件物品，借直尺对应画线需要。"]);
  install(["english.pep-three-lower-distinct-borrow-reply","在英文借用文具对话中识别请求和递物的回应","69-6","1","Sam/Pat","Pat 回应 Sure/还原借橡皮的请求","I demand to _./Can I _?","borrow the eraser","throw it away","Can I borrow 对应征求许可，Sure 表示同意，递物是接下来的动作。"]);
  install(["english.beijing-four-upper-keep-the-job-in-a-polite-request","把值日命令改成保留原任务的英语请求","69-7","0","Mo/Lee","把 Clean the board 改成请求/保留擦黑板任务","Would you please _?/You have to _.","clean the board","open the door","改语气时不能把原任务换掉。please 和问句让请求更委婉。"]);
  install(["english.community-request-describe-item-and-place","向社区服务人员说清请求、物品与最后看见的地点","69-8","1","Jay/Desk staff","寻找最后在门口见到的红书包/请求查找","You must _./Could you _?","check the gate for my red bag","buy me a new bag","具体说明红色包和最后看到它的地点，有助于服务人员查找。"]);
  install(["english.jieli6b-way-p7","把够不到物品的困难转成求助问句","69-9","0","Eva/Tom","帽子在高处，自己够不到/请同伴帮忙","Could you _?/I order you to _.","get my hat","hide my hat","先明确取帽子的需求，再向够得到的人提出请求。"]);
  install(["english.fltrp-seven-upper-distinct-permission-use","在英语植物材料活动中辨认请求许可和回应","69-10","0","Jo/Teacher","自然课先征求允许/想看一下落叶","May I _?/I will just _.","look at this leaf","take every plant","问是否能观察一片叶子，与直接说自己将怎么做，语气和权限不同。"]);
  install(["english.she54-seven-lower-distinct-polite-animal-appeal","以动物口吻在英文信中委婉地说明困境并提出请求","69-11","1","Bird/Visitors","从小鸟的角度写信/巢边需要安静","You must _./Would you please _?","keep your voices down","come closer and shout","说明巢边困境，再委婉邀请访客降低说话音量。"]);
  install(["english.conversation-register-and-role-evidence","用英语称呼与措辞推断对话关系","69-12","1","Ben/Mr Yu","在办公室向余老师求助/选得体称呼和请求","Hey, _!/Mr Yu, could you _?","check this form","ignore this form","称呼和措辞一起体现师生情境，真正的任务是核对表格。"]);
  install(["english.fltrp-eight-lower-distinct-colour-problem","从英语故事请求中找出具体物品与使用需求","69-13","0","Lin/Max","纸张已有，还缺夹纸的东西/请递一件工具","Could you _?/I demand that you _.","pass me a clip","bring more paper","从用途判断还缺 clip，请求再送纸不能解决夹纸的需要。"]);
  install(["english.health-dialogue-report-onset-change-and-source","在模拟英语求助对话中清楚描述开始时间和已知变化","69-14","1","Bo/Staff","屏幕从九点起变暗/报告可观察的变化","You must _./Could you _?","check the dim screen","replace the entire desk","说明何时开始变暗，不凭现象断定已经损坏。"]);
  install(["english.pep-eight-upper-distinct-guest-request-purpose","根据英文家庭准备清单选出与来客需要相符的请求","69-15","0","May/Brother","客人要来了，座位不足/一起搬椅子","Could you _?/You must _.","help me move chairs","take the seats away","help me 明确是共同完成，根据来客的需要应增加座位。"]);
  install(["english.she-eight-lower-distinct-advice-call","在英语求助电话里把同伴烦恼说成具体事件和请求","69-16","1","Ada/Teacher","课间同伴不再一起玩/想听沟通建议","I demand you _./Could you _?","suggest how to talk to them","punish them now","陈述可见的变化后询问沟通方法，不对同伴的动机作无依据判断。"]);
  install(["english.trace-a-digital-product-complaint-to-a-checkable-next-step","把英语数字产品的故障记录转成可核查的客服请求","69-17","0","Jo/Support","两段录音都只有右声道有声/请客服核查","Could you _?/You have to _.","check the left channel","delete both files","可重复的现象是左声道无声，先核查相应问题。"]);
  install(["english.sh9-better-me-state-a-difficulty-and-request-help-in-the-same-opening","用英文开场同时交代具体困难与希望获得的协助","69-18","0","Bo/Kit","看不清第三行的字迹/请同桌读出","Would you _?/You are ordered to _.","read line three","rewrite the whole book","求助指向具体的一行，避免把问题扩大为整本书。"]);
  install(["english.retell-a-statement-with-speaker-time-and-pronoun-reference","转述英文陈述时保留说话人和时间参照","80-0","1","Ana 周一/Bo 周二","I'll call ~tomorrow~.","I called ~yesterday~.","Ana planned to call on Tuesday.","Bo planned to call on Tuesday.","Ana 的 tomorrow 从周一算起。Bo 说的是已经打过电话。"]);
  install(["english.jieli5b-weekend-keep-the-object-of-a-regular-past-activity-while-changing-the-narrator","改成第三人称转述时保留过去动作的对象","80-1","2","Lin/Dao","I cleaned my desk on Friday.","I fixed ~my aunt's desk~ on Sunday.","Dao fixed his aunt's desk.","Dao fixed Lin's desk.","Dao 说的 my 指自己。修的是他姑姑的桌子。"]);
  install(["english.summarize-a-completed-camp-visit-from-the-right-speakers-view","换到正确的营员视角复述已完成的共同活动","80-2","1","Lin/Hal","I ~brought~ a drawing.","I ~read~ the list.","Lin brought a drawing.","Hal brought a drawing.","两人共同参加，但分工不同。brought 对应 Lin。"]);
  install(["english.jieli5b-season-change-the-reporting-voice-without-moving-season-or-activity","从第一人称转述为第三人称，保留原季节和活动","80-3","2","Tai/Yue","I like winter. I can ski.","I like ~summer~. I can make kites.","Yue likes summer and can make kites.","Yue likes winter and can ski.","保留季节和能力，第一人称换成 Yue 后用 likes。"]);
  install(["english.fj6b-plot-p71","追踪转述之后提出的愿望","80-4","2","Fisher/Wife","I saw a boat.","I ~wish~ we had a new bowl.","His wife wished for a new bowl.","The fisher wished for a new boat.","看到船和提出愿望分属两人。"]);
  install(["english.pep-seven-upper-distinct-job-report","把英语职业采访里的作息转述给同伴","80-5","1","Nurse/Pilot","I ~start~ work at six.","I ~finish~ work at six.","The nurse starts at six.","The pilot starts at six.","两人都说六点，动作不同。注意 starts 和 finishes。"]);
  install(["english.punctuate-short-direct-speech-with-speaker-tag","在简短英语故事中用引号和提示语标明谁说了什么","80-6","2","Jo/Sam","Jo said, “I saw a bird.”","“I saw a ~kite~,” Sam said.","Sam saw a kite.","Jo saw a kite.","提示语在引号前后都能交代说话人。"]);
  install(["english.relay-another-groups-culture-finding-with-their-scope","换组交流后用英语转述发现并保留来源","80-7","2","Team A/Team B","We counted six nests.","We found ~four eggs~.","Team B found four eggs.","Team A found four eggs.","换组交流后保留 Team B 和原数目。"]);
  install(["english.restore-who-did-what-when-two-families-say-we","转述两方经历时按说话人还原 we 的范围","80-8","1","Mo 的家人/Rex 的家人","We ~camped~ by the lake.","We stayed in town.","Mo's family camped by the lake.","Both families camped together.","第一行的 we 只涵盖 Mo 的一家。"]);
  install(["english.sflep-eight-lower-paraphrase-a-listeners-feeling-without-changing-intensity","改述英文音乐来信中的感受时保留程度与发生时点","80-9","2","Kim/Teo","I was very sad at the start.","I felt ~a little~ sad ~at the end~.","Teo felt a little sad at the end.","Teo was very sad at the start.","感受的程度和发生时点都要保留。"]);
  install(["english.sh8-body-follow-a-single-speaker-across-a-paragraph-with-an-unclosed-quotation","根据未闭合的引号辨认跨段仍在说话的人","80-10","1","Rae 续段/Bo 接话","“I looked up. / “I saw ~a star~.”","“I saw a plane,” said Bo.","Rae saw a star.","Bo saw a star.","斜线标段落。第一段末没闭引号，下一段仍由 Rae 讲。"]);
  install(["english.she54-eight-upper-distinct-narrator-change","把宠物自述改成第三人称并保留同时与紧接发生的动作","80-11","2","Leo/Kitten","I opened a box.","~As soon as~ Leo opened it, I jumped in.","The kitten jumped in just then.","Leo jumped into the box later.","第二行的 I 是小猫，as soon as 强调紧接着。"]);
  install(["english.fltrp-nine-upper-distinct-statue-claims","在英语导览文字稿中区分转述的解释和导游确认的结论","80-12","1","Guide/Visitor","One ~possible~ reason is rain.","So rain is the only cause?","The guide mentioned a possibility.","The guide proved it was rain.","提到一种可能性，访客追问没有使它成为确定结论。"]);
  install(["english.pep-nine-upper-distinct-script-speaker-source","追踪英文课堂对话里发言人和被转述者的关系","80-13","2","Teacher/Eva","Who likes this author?","~My father~ loves her books.","Eva says her father likes the books.","Eva says she likes the books.","说这句话的是 Eva，评价作品的是她爸爸。"]);
  install(["english.retain-it-is-thought-as-attribution-when-paraphrasing-a-science-claim","转述 it is thought 引出的说法时保留归因语气","80-14","1","Note/Log","It ~is thought~ to be a cloud.","The log records a light.","Some think it is a cloud.","The log proves it is a cloud.","引述推断要保留来源语气。"]);
  install(["english.sh9-ideas-report-a-translation-note-with-its-degree-of-certainty","转述英文译介注释时保留来源、时代和判断语气","80-15","1","译注/目录","The text ~may~ date from 1600.","New translation: 2018.","The note suggests a date near 1600.","The text was certainly written in 2018.","译注估计原作年代，目录记录新译本年份。"]);
  install(["english.contextual-polite-request","按场合选择请求和回答","89-0","2","问天气/借尺子","Is it raining?","May I ~borrow~ your ruler?","Sure. Here you are.","Yes, the sky is clear.","请求借用时可以答应并递给对方。问天气不能这样回应。"]);
  install(["english.thank-apology-response","按场合回应感谢或道歉","89-1","1","致谢/道歉","Thank you ~for helping~.","Sorry I'm late.","You're welcome.","I'm late too.","回应感谢可以用 You're welcome。"]);
  install(["english.fltrp-wusi-six-upper-distinct-welcome","根据英文见面场合选择欢迎与欢迎回来的表达","89-2","2","首次见面/老同学返校","I'm new here.","It's good to be ~back~.","Welcome back!","Nice to meet you for the first time!","第二位原先来过，back 的语气合适。"]);
  install(["english.pep-four-lower-original-decline-and-ask","分清餐桌上婉拒的物品和新请求","89-3","1","餐桌/换书","More soup? No. ~Water~, please.","Would you like my book?","Here's some water.","Here's more soup.","婉拒的是汤，要的是水。"]);
  install(["english.fltrp-wusi-eight-upper-distinct-polite-boundary","从英语同伴故事中辨认保留个人选择的礼貌回应","89-4","2","接力规则/个人选择","We need four runners.","I ~prefer~ to watch.","That's fine. You can watch.","You must run anyway.","对方表达个人偏好，合适的回应保留选择。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-stance","在英文污染讨论中判断礼貌回应表达赞同还是异议","89-5","1","不同意/赞同","I see, ~but~ we still need tests.","I agree with all of it.","Let's check the evidence.","So you fully agree.","第一人礼貌地保留异议，but 后面才是关键。"]);
  install(["english.pep-three-upper-visit-order","按英语做客清单安排入门、相处和告别","89-6","2","进门/告别","Hello! Lovely to see you.","It's time for us to ~go~.","Thanks for having us.","Please let us in.","告别可向主人致谢。"]);
  install(["english.ljpep-eight-upper-distinct-dinner-timeline","将英语做客建议放入用餐前、中、后的正确栏目","89-7","1","用餐前/用餐后","Dinner will start ~soon~.","We've finished eating.","I'll wash my hands first.","I enjoyed that meal.","尚未开餐时可以先洗手。"]);
  install(["english.pep-eight-lower-distinct-dinner-stages","给英文做客提示按用餐前、用餐时和餐后归类","89-8","2","用餐中/餐后","Have some more rice.","That was our last dish. ~All done~.","Can I help clear the table?","Please start cooking dinner.","餐后可以主动询问是否需要帮忙收拾。"]);
  install(["english.pep8-communicate-record-a-medium-without-inventing-a-relationship","把沟通方式和可证实的说话人关系分别登记","89-9","1","校内通话/家庭见面","This is your ~teacher~ calling.","Hi, Dad!","Hello, Miss Yu. I can hear you.","Hello, cousin. Nice to see you.","教师身份和电话场合都有文字支持。"]);
  install(["english.yilin-eight-lower-practice-compliment-purpose","从英语博客读懂两种赞美回应背后的用意","89-10","1","接受赞美/主动道歉","Your picture is ~great~!","I broke your pencil. I'm sorry.","Thanks. My team helped too.","No, I broke it.","致谢并分享功劳用于回应赞美。"]);
  install(["english.yilin-eight-lower-practice-school-reminder","在英语入校提醒中核对动作、场合和礼貌要求","89-11","2","离校/进教室","Goodbye, everyone!","The class has ~started~.","May I come in, please?","Get out now.","课已开始，礼貌请求进入。"]);
  install(["english.yilin-eight-lower-practice-utensil-advice","用英语把具体餐具动作改成礼貌的用餐提醒","89-12","1","用餐时/操场","The plate is ~beside you~.","Let's play outside.","Could you pass the plate, please?","Give it to me now!","点明盘子和传递动作，用 could 和 please 提出请求。"]);
  install(["english.bnu-nine-upper-replace-a-blame-label-with-an-i-message","把英语争执中的指责改成具体事件、个人感受与倾听邀请","89-13","2","约时间/解决分歧","See you at five.","I ~interrupted~ you earlier.","I felt hurt. Can we talk?","You always ruin everything.","针对打断这件事说感受，再邀请交流，避免扩大指责。"]);
  install(["english.fltrp-seven-lower-distinct-time-monster","结合英语标题和正文识别吞掉时间的比喻","90-0","2","吞掉/花费时间/吃午餐","The queue ~ate my morning~.","I waited ~three hours~.","Waiting took a long time.","I had a huge breakfast.","三小时的等待解释了整个上午被吞掉的感受。"]);
  install(["english.jieli5b-holiday-read-a-song-comparison-as-a-description-not-as-a-new-object","将歌谣中的比拟读成特点，避免多算并未出现的物件","90-1","1","小船/一片叶子/真船","A leaf is ~a tiny boat~.","~One leaf~ floats on the pond.","Only one object is counted.","A boat and a leaf are there.","叶子漂动像船，不能再多算一条船。"]);
  install(["english.she54-six-upper-distinct-family-image","用英文家庭小诗中的后续诗句解释比喻","90-2","2","大树/父亲/院中植物","Dad is our ~tree~.","We rest in ~his care~.","Dad gives us shelter.","Dad grows leaves.","后一句指出父亲给予的关照，对应树荫的保护作用。"]);
  install(["english.fltrp-seven-lower-distinct-food-bridge","结合英语饮食交流事例解释 bridge 的比喻义","90-3","1","桥/文化交流/修路","Lunch built ~a bridge~.","We ~shared recipes~ from home.","Food helped us connect.","We repaired a road.","交换家乡食谱让人交流，桥指联系作用。"]);
  install(["english.fltrp-seven-lower-distinct-travel-quotation","把英文旅行格言中的形象说法对应到体验","90-4","2","新窗口/新的体验/门窗维修","A trip opens ~a window~.","I learned ~another way to live~.","Travel gave a new view.","A window needed repair.","旅行拓展视野，用窗口比喻新的认识。"]);
  install(["english.fltrp-seven-upper-distinct-river-image","用英文家书中水面的变化解释入学经历的比喻","90-5","2","水面转静/逐渐适应/上游来水","My first week was ~rough water~.","By Friday I ~felt at home~.","School became easier for me.","A river flooded the school.","家信里开学的紧张逐渐缓解，水面的变化体现感受。"]);
  install(["english.she54-seven-upper-distinct-postcard-simile","按地点、景物和感受整理英文明信片并用明喻描景","90-6","1","镜子/湖面/房间陈设","The lake is ~like a mirror~.","I see the ~sky in the water~.","A calm lake reflects the sky.","A mirror fell into the lake.","like 引出明喻，明信片实际写的是湖景。"]);
  install(["english.yilin-seven-lower-distinct-rock-shapes","区别英文地貌短文中的真实岩石和外形比喻","90-7","2","石象/岩石外形/活的大象","A ~stone elephant~ guards the shore.","The ~rock~ has a long curved tip.","A rock looks like an elephant.","An elephant lives on the shore.","弯曲的岩石突出部分让人联想到象鼻。"]);
  install(["english.fltrp-eight-upper-distinct-curiosity-key","读懂英文说明结尾用钥匙形容好奇心的理由","90-8","1","钥匙/好奇心/门锁","Curiosity is ~a key~.","A question ~starts a search~.","Curiosity opens a way to learn.","A metal key was lost.","开始探索是比喻中开门的实际所指。"]);
  install(["english.yilin-eight-upper-distinct-ecosystem-metaphor","由英语生态文章中比喻的功能判断它指向的环境","90-9","2","育儿室/鱼类栖息地/教室","This bay is a ~nursery~.","~Young fish~ grow among the roots.","The bay shelters young fish.","A school runs in the bay.","幼鱼生长的地方具有育儿室般的保护作用。"]);
  install(["english.fltrp-nine-upper-distinct-eco-cartoon","用英语说明环境漫画中的视觉比喻和现实指向","90-10","1","围巾/污染覆盖/冬装","The city wears ~a dark scarf~.","~Smoke~ hangs over the streets.","Smoke surrounds the city.","Everyone wears a scarf.","漫画中的深色围巾对应街道上空的烟。"]);
  install(["english.sflep-nine-upper-unpack-a-metaphorical-name-for-a-local-landmark","用英语地方报道里的事实解释地标别称的比喻义","90-11","2","城市心脏/交通枢纽/医院","They call the station ~the heart~.","Five ~rail lines~ meet there.","It connects many routes.","It treats patients.","多线交会支持枢纽的说法。"]);
  install(["english.shanghai-wusi-nine-upper-distinct-restoration","用英文访谈中的比喻解释修复工作的难点","90-12","1","拼图/碎片复原/游戏比赛","Repair is a ~puzzle~.","I match tiny ~broken pieces~.","Many parts must fit.","The repair is a contest.","修复者必须匹配碎片，拼图解释了难点。"]);
  install(["english.yilin-nine-upper-distinct-sound-source-metaphor","解释英文乐评中连接两种传统的比喻","90-13","2","桥/传统相连/建筑选材","The concert made ~a bridge~.","Two ~traditions~ met on stage.","The performance linked styles.","The players designed a bridge.","乐评借桥的连接作用说明两种传统的交流。"]);
  install(["english.kepu8-lower-respect-may-in-an-effect-chart","读英语因果表时保留 may 的可能语气","92-0","01","More trees/Cooler streets","We planted more trees.","Streets ~may~ become cooler.","They may cool the streets.","Cooling is certain.","may 只给出可能，不能改成保证。"]);
  install(["english.she54-nine-lower-effect-preview","用英文小标题和句子两端预测环境文章的因果方向","92-1","10","Dry fields/Rising heat","The town grew ~hotter~.","~As a result~, fields dried out.","Heat affected the town's fields.","Dry fields caused the heat.","气温变化在前，土地变化是材料指出的结果。"]);
  install(["english.fltrp-seven-lower-distinct-scene-or-inference","给英语家庭场景区分画中细节与对幸福原因的推测","92-2","02","New house/Laughter","The family are ~laughing~.","No house is shown.","The reason is unknown.","A new house made them happy.","可以看到笑容，看不出是否买了新房。待检验的说法没有证据。"]);
  install(["english.beijing-three-lower-follow-so-to-the-food-groups-purpose","顺着英语饮食短文中的 so 找到解决的是饿还是渴","92-3","00","Thirst/Getting water","I was ~thirsty~.","~So~ I got some water.","Water was for thirst.","Hunger made me get water.","so 引出解决口渴的办法，不能把原因换成饥饿。"]);
  install(["english.fltrp-seven-upper-distinct-human-impact","从英文渡渡鸟叙述中梳理环境变化和最后结果","92-4","10","Fewer nests/Lost trees","People cut down trees.","This ~left fewer nesting places~.","Tree loss reduced nesting places.","Fewer nests made people cut trees.","这一步只推到筑巢地点减少，不能把它写成渡渡鸟消失的唯一原因。"]);
  install(["english.fltrp-wusi-seven-upper-distinct-changing-weather","从英文雪屋结尾还原天气变化引起的连锁结果","92-5","00","Warm air/Melting","The air grew ~warmer~.","~So~ the snow roof began to melt.","Warm air led to melting.","Melting made the air colder.","气温上升在先，融化发生在后。"]);
  install(["english.kepu8-lower-keep-two-effects-of-one-event","给英文因果图中的同一事件保留不同影响","92-6","00","More rain/More water","Rain ~filled~ the pond.","It ~also flooded~ the path.","One event had two effects.","The pond stayed empty.","下雨使池塘蓄水，也淹了小路。两项结果都保留。"]);
  install(["english.she-eight-lower-distinct-influence-chain","在英语时尚因果图里排好广告、关注与模仿的次序","92-7","10","Search/Poster","An ad ~made me look up~ a brand.","~Then~ I compared two coats.","The poster prompted a search.","I searched after comparing coats.","搜索承接海报，比较外套排在搜索之后。"]);
  install(["english.she-eight-lower-distinct-landscape-evidence","用英文灾害图注分开看得见的现象和未经说明的成因","92-8","12","Dry ground/No rain for months","The photo shows ~dry ground~.","It gives ~no weather record~.","Rainfall history is unknown.","No rain fell for six months.","照片没记录半年降水。该因果说法需要额外资料。"]);
  install(["english.she-eight-lower-distinct-outfit-reflection","给英语穿衣反思补全影响来源与实际后果","92-9","00","Scarf/Trying one","I liked the dancer's ~scarf~.","~That made me~ try a similar one.","The scarf inspired a choice.","I had already bought it.","试戴和已经购入不同。"]);
  install(["english.she54-eight-upper-distinct-shared-lessons","沿英文说明中的因果关系判断联网给学习机会带来的变化","92-10","00","Faster link/Access","A faster link ~let us join~ online.","It made the class ~available~.","We gained access.","We completed the course.","条件具备不能推出已经完成课程。"]);
  install(["english.yilin-eight-lower-feature-cause","读英语城市发展图时分清变化表现和成功原因","92-11","10","New park/Teamwork","Neighbours ~worked together~.","~That turned~ a yard into a park.","Cooperation helped make the park.","A park made the original yard.","协作是文中指出的原因，公园是成果。"]);
  install(["english.yilin-nine-upper-distinct-problem-versus-assumption","辨认英文倾诉中说话人给出的原因和听者的猜测","92-12","00","Fear of errors/Worry","I'm ~worried~ about my lines.","It's ~because~ I might forget them.","I fear I may forget my lines.","I have already forgotten them.","担心忘词是说话人给出的理由，担心不等于事情已发生。"]);
  install(["english.fltrp-seven-lower-distinct-island-hook","解释英语议论文开头假想选择的引入作用","93-0","2","公布答案/假想选择/补充地址","~Would~ you take a drum to an island?","Let's ask ~why play matters~.","To introduce the value of play","To give island directions","假想选择引出对娱乐价值的讨论，后句说明论题。"]);
  install(["english.fltrp-seven-lower-distinct-vlog-audience","从英语旅行短视频开场辨认说话对象和目的","93-1","1","招呼观众/确认票价/提供日期","~Hi, travellers~! Here's our trail.","~Leave a comment~ about your route.","To invite viewers to respond","To close a ticket office","开头面向旅行观众，结尾请人留言。"]);
  install(["english.she54-seven-lower-distinct-tree-blog-purpose","在英文博客中分清护树经历、心得和发文目的","93-2","3","列出规则/交代费用/讲述经历","~We saved~ two trees last spring.","I hope ~you'll protect~ yours too.","To encourage readers to act","To sell garden tools","经历为后面的呼吁提供例子。"]);
  install(["english.yilin-seven-upper-distinct-video-voice","辨认英语节日视频介绍中面向观众的开场和转场","93-3","2","作总结/欢迎观看/致歉","~Welcome~ to our lantern night.","~Let's~ follow the next group.","To guide viewers through the event","To apologise for missing it","欢迎开启观看，Let's 转向下一组。"]);
  install(["english.yilin-seven-upper-distinct-welcome-tour","在英语校园导览中辨认邀请读者和描述设施的语句","93-4","3","发出邀请/核对日期/介绍设施","Our ~grass field~ is near the gate.","~Come and meet~ our teams.","To invite a visit to the field","To ask for a library card","先描述运动场位置，再邀请读者来看校队。"]);
  install(["english.art-material-message","用材料和展示方式推断英文艺术介绍中的用意","93-5","1","说明材料/问清地点/宣布名次","I used ~discarded boxes~ for this city.","~Try building~ with scraps too.","To encourage reuse","To list city populations","旧纸箱的来历和结尾邀请一起支持再利用的目的。"]);
  install(["english.bnu8l-distinguish-an-opening-inquiry-from-a-closing-invitation-in-an-animal-text","分清篇首引入问题与篇末邀请继续探究的问题","93-6","1","引出问题/公布结果/介绍人物","~How~ do shadows move?","Now ~compare~ noon with four o'clock.","To suggest further observation","To report a final score","开头引入问题，结尾留下还要做的比较。"]);
  install(["english.fltrp-eight-lower-distinct-conversation-signals","用英语句首信号区分引出故事、提供建议和核实背景","93-7","2","提供建议/了解背景/确认日期","~Have you heard~ about the old pier?","I'll ~tell you its story~.","To introduce a story","To ask you to repair a pier","首句了解对方是否听过，随后准备讲述。"]);
  install(["english.kepu8-money-find-explaining-role-of-an-embedded-story","读英语说明时分清嵌入的小故事和全文的说明目的","93-8","2","概括全文/举例/招募","Jo ~used a code~ to find her book.","Codes ~help us identify~ things.","To explain why codes help","To tell Jo's entire life story","找书是例子，解释编码的作用才统领这两句。"]);
  install(["english.yilin-eight-lower-green-invitation","分辨英文环保短文里的现状说明与行动邀请","93-9","3","欢迎/报名/说明现状","Our path is ~full of litter~.","~Join us~ to clean it on Sunday.","To invite people to clean up","To advertise a new path","首句交代现状，第二句邀请行动。"]);
  install(["english.explain-when-a-source-was-written-before-interpreting-its-call","用作品的写作背景解释它面向谁、号召什么","93-10","1","交代背景/问路/给出价格","I wrote this ~after the flood~.","~Neighbours~, let's rebuild together.","To call neighbours to help","To ask tourists to book rooms","洪水之后的背景、称呼和动词共同说明受众与目的。"]);
  install(["english.fltrp-wusi-nine-distinct-leaflet-hook","判断英文课程传单里提问和报名邀请各自的作用","93-11","2","公布时间/吸引注意/说明费用","~Want to~ learn to draw?","~Sign up~ for our evening class.","To recruit learners","To grade a painting","首句用提问吸引兴趣，下一句邀请报名。"]);
  install(["english.pep9-infer-an-art-writers-purpose-from-the-ending","从英语艺术随笔的结尾判断作者为何讲这段经历","93-12","3","提供票价/邀请报名/回忆感受","My first sketch ~made me laugh~.","I hope you ~won't fear mistakes~.","To encourage beginners","To sell the sketch","讲自己的经历是为了鼓励初学者。"]);
  install(["english.beijing-five-upper-encourage-after-a-missed-ball","根据英文同伴对话中一次失误接上体谅和鼓励","95-0","1","漏了一个音/忘记上课/比赛结束","I ~missed a note~.","I want to try again.","That's OK. Want to try together?","Stop. You always miss it.","体谅一次失误，接着回应想再试的意愿。"]);
  install(["english.beijing-four-upper-reassure-about-arrival","分清英文对话里担心迟到和安慰同伴的话","95-1","2","迷路/担心迟到/作业太多","I'm worried we'll be ~late~.","We still have ten minutes.","We have time. Shall we walk over?","It's too late now.","抓住还剩十分钟的事实，给出一起走的选择。"]);
  install(["english.respond-to-feeling-acknowledge-and-offer-choice","听懂同伴说出的感受并询问他希望得到的帮助","95-2","3","改作业/想回家/紧张","I feel ~nervous~.","I'm not sure what I need.","What would help you right now?","I'll decide what you need.","同伴还不确定，先问想要什么帮助。"]);
  install(["english.beijing-six-lower-offer-reassurance-with-a-relevant-detail","用与担心原因有关的英语细节安慰新同伴","95-3","2","找书/找教室/买票","I'm new here.","I can't find ~Room 6~.","Shall I show you Room 6?","Don't worry about your ticket.","帮助要对准具体困难。"]);
  install(["english.encourage-a-peer-with-an-observed-action-and-a-next-step","用具体表现鼓励同伴并给一个可选的下一步","95-4","1","开头清楚/迟到/没带笔","I worried about my talk.","People liked ~my opening~.","Clear opening! Try the end again?","The whole thing was perfect.","用同伴提到的细节肯定开头，再邀请练习结尾。"]);
  install(["english.fj6b-care-p30","看情境选择关心的话","95-5","2","邀请比赛/丢了书/借到书","I ~lost my book~.","I've looked in my bag.","Sorry to hear that. Shall I help?","That's great news!","先表达关心，再问是否一起找。"]);
  install(["english.she54-six-lower-distinct-reuse-reply","在英语环保对话中先鼓励同伴再补充做法","95-6","3","食物/衣服/塑料杯","I picked up five ~plastic cups~.","What else can I do?","Nice work! How about a reusable cup?","Picking them up was pointless.","肯定捡杯子的行动，建议下一步。"]);
  install(["english.yilin-6u-rehearsal-talk","追踪排练中的鼓励和登台后的变化","95-7","1","排练/买衣服/取消演出","You helped me ~practise~.","Now I'm ready to go on stage.","Glad it helped. Ready for a last try?","You never practised.","排练在前，准备上台是后来的变化。"]);
  install(["english.fltrp-seven-lower-distinct-conversation-cue","用英语回应对方的分享并鼓励继续说明","95-8","3","拒绝分享/停止活动/继续说明","I made my own model.","Can I ~tell you how~?","I'd love to hear more. How did you start?","I already know. Stop.","先接住分享，再问具体步骤。"]);
  install(["english.ljpep-eight-upper-distinct-encouragement","从英语对话中的个人经历读出鼓励同伴的依据","95-9","1","相似经历/拒绝合作/说教","I'm afraid of speaking first.","It's my ~first try~.","I felt that too. Shall we practise?","Only you get nervous.","相似经历可以说明自己理解同伴。"]);
  install(["english.yilin-eight-upper-distinct-encouragement-quote","从英语直接引语辨认朋友的鼓励及其作用","95-10","2","不愿开口/已经学一行/忘记名字","I know ~the first line~ now.","There are two more to learn.","Great start! Want to try line two?","You learned nothing.","已学会第一行，下一步接第二行。"]);
  install(["english.bnu-nine-upper-turn-a-stage-worry-into-a-rehearsal-offer","在英语招募对话中用针对困难的练习邀请替代空泛鼓励","95-11","3","绘画/售票/面试练习","I want to join the club.","I'm worried about ~the interview~.","Want to practise two questions with me?","Just be better.","提出可执行的小练习，对方可以选择是否参加。"]);
  install(["english.write-an-english-check-in-email-with-a-concrete-offer","用英语问候缺席同伴并提供可选择的具体帮助","95-12","1","缺课/改名/竞赛","I ~missed class~ today.","I don't have our group notes.","Hope you're well. Want our notes?","Tell everyone why you were away.","可提供笔记，无须追问或公开缺席原因。"]);
  install(["english.pep-three-lower-distinct-poster-speech","把英文海报上第一人称介绍改成对同伴的介绍","96-0","I/She","Mia/同学","~I~ paint boats.","She ___ boats.","paints","paint","海报上的 I 指 Mia，转述用 She paints。"]);
  install(["english.beijing-three-lower-let-the-animal-tell-its-own-year","换成小动物自述时用 I 说对它在某一季做的事","96-1","It/I","观察者/纸偶熊","~It~ sleeps in winter.","I ___ in winter.","sleep","sleeps","熊讲自己改用 I 和动词原形，冬季不变。"]);
  install(["english.beijing-three-upper-turn-you-have-into-a-puppets-own-reply","动物纸偶换人说话时把 You have 换成 I have","96-2","You/I","主持人/大象","~You~ have big ears.","___ have big ears.","I","He","原话中被称作 you 的大象开始说自己，要用 I。"]);
  install(["english.pep-three-lower-distinct-action-writing","把英文动作短文改写成讲述自己如何表达心意的句子","96-3","Jo/I","同伴/Jo","~Jo~ sends a card to Mum.","I ___ a card to Mum.","send","sends","换成 Jo 自己说，用 I send。卡片仍送给妈妈。"]);
  install(["english.pep4-family-change-my-to-your-when-a-personal-rule-becomes-an-instruction","把自述的英语家庭约定改为给同伴的提示","96-4","I/You","Leo/同伴","~I~ put away my books.","Leo, please put away ___ books.","your","his","对 Leo 本人提醒，书的所属关系用 your。"]);
  install(["english.pep4-farm-riddle-shift-from-character-voice-to-observers-label","把动物自述改成参观者的观察句","96-5","I/It","小鹿/访客","~I~ eat leaves.","It ___ leaves.","eats","eat","访客描述眼前的小鹿，用 It eats。"]);
  install(["english.jieli5b-review-switch-short-answer-pronouns-when-a-printed-interview-becomes-a-report","在本人回答与第三人称报告间切换代词","96-6","I/Rui","Rui/采访人","Did you go? Yes, ~I~ did.","Rui ___ there.","went","go","把 I 换成 Rui，事情仍在过去发生。"]);
  install(["english.pep5b11-role-p9","用第一人称读懂扮演角色的一天","96-7","He/I","读信人/岛上角色","~He~ walks by the sea every day.","I ___ by the sea every day.","walk","walks","扮演写信人时用 I walk，仍是每天的习惯。"]);
  install(["english.fltrp-seven-lower-distinct-nature-narrator","把自然景观的英文说明改写成连贯自述","96-8","its/my","游客/山峰","Snow covers ~its~ top.","Snow covers ___ top.","my","his","山峰自己说山顶，用 my top。"]);
  install(["english.pep-seven-upper-distinct-blind-profile","将第一人称英语档案改写成匿名猜人线索","96-9","I/She","Lin/猜人同伴","~I~ draw trains.","She ___ trains.","draws","draw","匿名线索不报姓名，保留具体爱好。She 后用 draws。"]);
  install(["english.pep7-clubs-report-an-interview-with-the-correct-person-and-polarity","将分开采访的短答改写为准确的英语汇报","96-10","I/Pia","Pia/采访人","~I~ can swim. Jo can't.","___ can swim.","Only Pia","Both children","两个对象里只有 Pia 作肯定回答。"]);
  install(["english.pep8-rebuild-first-person-answers-from-third-person-notes","把第三人称英文记录改写成当事人的回答","96-11","his/my","记录者/Leo","Leo lent ~his~ sister a book.","I lent ___ sister a book.","my","his","Leo 本人回答，物主代词变为 my，借出方向保留。"]);
  install(["english.yilin-eight-upper-distinct-animal-perspective","用英语动物自述信保持请求者与受信人的视角","96-12","our/their","鸟群/读信人","Please protect ~our~ trees.","The birds want us to protect ___ trees.","their","your","鸟群自称 our，读信人转述用 their。"]);
  install(["english.test-a-small-invention-compare-evidence-and-claim","用英语读发明试验记录并区分测试结果与推广结论","101-0","5/3/cards","无把手/有把手","No handle: ~five~ cards fell.","With it, ~three~ fell in this test.","Two fewer fell in this test.","It always works perfectly.","这里只能确认本次少掉两张，不能推广到所有场合。"]);
  install(["english.explain-an-invention-by-need-change-and-test","用英语说明一项发明的使用需要、改动和测试结果","101-1","7/3/s","旧扣/新扣","The old clip took ~seven seconds~.","The new clip took ~three seconds~.","The new clip was faster here.","The new clip never breaks.","测试量的是时间，未检验耐用性。"]);
  install(["english.read-input-and-result-in-an-english-colour-trial","读懂英语调色记录中的两种用色和结果","101-2","blue/yellow/green","A 颜料/B 颜料","We tried ~blue and yellow~.","They made ~green~ this time.","Blue and yellow were used.","Green and yellow were used.","and 连接起始用色，green 是观察到的结果。"]);
  install(["english.read-the-result-of-mixing-colours","按英文调色记录说出混合后的颜色","101-3","red/yellow/orange","A 颜料/B 颜料","We mixed ~red and yellow~.","Our result was ~orange~.","We got orange.","We got blue.","记录中的结果是 orange，两个起始颜色保留在左栏。"]);
  install(["english.read-water-drop-observations-without-assuming-a-cause","按英语观察表报告水滴出现的时间和位置","101-4","2/6/drops","8 am/9 am","Two drops on the bag ~at eight~.","Six drops on the ~same wall at nine~.","Six on that wall at nine","Six on the floor at eight","数量、位置、时刻必须来自同一行。"]);
  install(["english.use-an-english-shadow-story-to-plan-a-fair-comparison","根据英语影子故事设计一次公平比较","101-5","8/5/cm","光源 A/光源 B","One post. ~Same height~. Shadow: 8 cm.","Move ~only the lamp~. Shadow: 5 cm.","Only the lamp position changed.","They changed two post heights.","杆高保持不变。这一次只改变了灯的位置。"]);
  install(["english.select-an-example-that-explains-a-question-led-investigation","选一段英语实例说明问题怎样推动探究","101-6","4/7/cm","纸桥甲/纸桥乙","How far can the bridge reach? ~4 cm~.","We folded it. It reached ~7 cm~.","The question led to a length test.","They measured colour.","问题问跨度，验证时量长度。"]);
  install(["english.invention-brief-compare-prototypes-under-stated-constraints","比较英语发明说明中的样机取舍和适用条件","101-7","4/9/g","薄壳/厚壳","Thin case: ~4 g~. Not tested in rain.","Thick case: ~9 g~. Tested in rain.","Thin is lighter in this record.","Thin is certainly waterproof.","可比较质量。薄壳的防水效果没有记录。"]);
  install(["english.lujiao-pep-wusi-nine-whole-distinct-lecture","给英文太空课堂设计能通过观察回答的追问","101-8","2/5/s","甲站/乙站","Station A: a light flashed for ~2 s~.","Station B: it flashed for ~5 s~.","Which flash lasted longer?","Which light felt happier?","问持续时间可以用两次记录回答，主观感受不能从这里读出。"]);
  install(["english.read-an-archaeology-speech-separate-findings-from-explanations","从英语考古演讲中区分实物发现、解释与开放问题","101-9","3/7/pieces","A 区/B 区","We found ~three~ pieces here.","We found ~seven~ there. Date unknown.","Seven pieces in B","B is certainly older","数量是直接发现，年代还没确定。"]);
  install(["english.sh9-ideas-file-problem-inquiry-finding-and-impact-in-a-four-box-chart","用纸面模拟稿完成问题、验证、发现和影响四栏","101-10","6/2/errors","旧托盘/有标签","Six sorting errors ~without labels~.","Two ~with labels~. We kept the labels.","Labels stayed after the test.","Six errors with labels","两种托盘的比较是检验，保留标签是后续决定。"]);
  install(["english.sh9-ideas-order-a-story-event-by-its-role-in-the-problem-and-proof","按照问题、线索、检验和结果给英文故事排序","101-11","5/1/lost","无夹/有夹","Without a clip we lost ~five~ tags.","Using a clip we lost ~one~.","Four fewer were lost with a clip.","The clip made no difference.","用有夹和无夹对比检验想法，差四个。"]);
  install(["english.beijing-three-upper-keep-two-colours-on-one-creature","用 and 给同一只动物保留两种颜色","102-0","2","二选一/两色都有/换颜色","The cat is ~black~.","The same cat is ~white~ too.","It's black and white.","It's black or white.","and 保留同一只猫身上的两种颜色。"]);
  install(["english.pep-three-upper-friend-map","把交友图里的两项行动合成一句英语介绍","102-1","1","同一人/先后两人/互相否定","Jo ~smiles~ at a new pupil.","Jo ~says hello~.","Jo smiles and says hello.","Jo smiles and I say hello.","两件事都是 Jo 做的，不能把第二项转给 I。"]);
  install(["english.pep-four-upper-original-additional-help","用 also 补充另一种帮助家人的做法","102-2","3","替换/转折/补充","I wash dishes.","I ~also~ feed our dog.","I wash dishes and feed our dog.","I only feed the dog.","also 添加第二件事，only 删除了第一件事。"]);
  install(["english.pep4-community-read-also-as-adding-another-feature","用 also 接着介绍设施并保留已说的信息","102-3","1","同一所/两所学校/先后替换","Our school has a gym.","It ~also~ has a lab.","It has a gym and a lab.","The lab replaced the gym.","两处设施同时属于同一所学校。"]);
  install(["english.beijing-five-upper-add-a-second-language-without-replacing-one","读英语国情表时把 also 补充的语言留在同一行","102-4","2","另一行/同一行/不确定","Country A: People speak English.","They ~also~ speak French.","A: English and French","B: French only","They 仍指 A 这一行的居民，不切换国家。"]);
  install(["english.jieli5b-weekend-keep-two-recorded-actions-under-one-person-and-day","把同一句并列的两件事留在同一人的同日栏","102-5","1","同一日/分两日/二选一","Lee played chess ~on Sunday~.","He ~also~ read on Sunday.","Lee did both on Sunday.","He read on Saturday.","动作不同，说的是同一个人和同一天。"]);
  install(["english.beijing-six-lower-account-for-all-animals-across-places","用英语把分散在两处的同类动物说全","102-6","3","同一地点/有无对立/分处相加","Two ducks are ~here~.","Three more ducks are ~over there~.","Five ducks in all","Three ducks in all","两处各有不同的鸭子，总数为五。"]);
  install(["english.fltrp-wusi-six-upper-distinct-join","用英语连接并列的个人信息并检查主语","102-7","2","互换主语/共用主语/删去年龄","I'm ~ten~.","I'm ~from York~.","I'm ten and I'm from York.","I'm ten and she's from York.","两项信息都用第一人称。"]);
  install(["english.fltrp-wusi-seven-lower-distinct-expand-example","为英文技术变化短文区分举例与补充信息的句子","102-8","1","再添一例/取消用途/比较时间","The screen can show art.","It can ~also~ host live talks.","Art and live talks","Art only","后一句用 also 增加用途，不能只保留第一项。"]);
  install(["english.fltrp-wusi-seven-upper-distinct-add-another","用 also 和 as well 给英文住宅介绍补充特点","102-9","1","添加/替代/原因","The house has a garden.","It has a balcony ~as well~.","A garden and a balcony","A balcony instead of a garden","as well 位于句末，和 also 一样补充信息。"]);
  install(["english.fltrp-wusi-nine-distinct-paired-features","用 not only…but also 保留英语评价中的两项并列特征","102-10","2","取其一/两项都要/先后改变","The frame is ~not only~ light.","It is ~also~ strong.","It is light and strong.","It is strong but not light.","not only 并不否定 light。strong 是第二个并列特征。"]);
  install(["english.sflep-nine-upper-check-whether-a-new-local-service-adds-to-or-replaces-an-old-one","用 in addition to 和 instead of 判断家乡服务是新增还是替换","102-11","3","代替/二选一/保留再添","We still have a bus.","A train runs ~in addition to~ the bus.","Both services run.","The train replaced the bus.","in addition to 留下原来的服务。表示替换才用 instead of。"]);
  install(["english.yilin-seven-upper-distinct-money-saying","为英语格言选择符合珍惜物品含义的情景","103-0","2","work/Think before you buy.","I bought ~every colour~.","I checked ~what I needed~.","Check my supplies before shopping.","Buy more before checking.","先确认已有物品，再决定要不要购买。"]);
  install(["english.fltrp-seven-upper-distinct-lesson-message","用英语从课堂意外中提炼老师希望学生学到的道理","103-1","1","page/Learn from a mistake.","I ~checked why~ our model fell.","I hid the broken model.","Test the weak part next time.","Hide the next error too.","错误能提供改进线索，先找原因再尝试。"]);
  install(["english.fltrp-wusi-seven-upper-distinct-viewpoint-fable","对照英文寓言中不同角色的观察结论找出共同偏差","103-2","2","lens/One view may miss part of the story.","I saw one side and ~knew it all~.","I walked round to ~check both sides~.","Compare two witnesses.","Trust the first view only.","检查多面可以避免凭局部下结论。"]);
  install(["english.she54-seven-upper-distinct-theme-versus-diary","从英文日记的具体经历提炼可以迁移的主题","103-3","1","plant/Small steps can build a habit.","I read ~one page a day~.","I put off reading every day.","Practise one move each day.","Wait for a perfect day.","把每天读一页迁移到每天练一个动作。"]);
  install(["english.yilin-seven-lower-distinct-home-saying","用英语家庭生活片段解释有关家的格言","103-4","2","people/Home matters because of people.","The hotel had ~large rooms~.","Our tiny room was ~full of laughter~.","Make time for a family meal.","Only compare room sizes.","共同的生活片段能体现对家的依恋。"]);
  install(["english.yilin-seven-upper-distinct-quote-learning","结合英文学习格言选择有实际参与的例子","103-5","1","sport/Try it for yourself.","After the lesson I ~tried the turn~.","I only ~watched~ the lesson.","Fold a model after the demo.","Watch without trying.","示范之后亲手实践才体现参与。"]);
  install(["english.fltrp-eight-lower-distinct-goodwill-quote","用英语助人小事解释关于善意的格言","103-6","2","clock/Leave time for kindness.","I ran past a lost visitor.","I ~showed a new pupil around~ at lunch.","Help a classmate find a room.","Ignore a call for directions.","给人留出时间可以落实为指路。"]);
  install(["english.fltrp-eight-upper-distinct-quote-view","用英语相处格言回应同伴间的具体分歧","103-7","1","people/Work together on a shared task.","We ~carried the model together~.","We argued and left it behind.","Share the work on a display.","Leave a teammate to do it all.","共同搬运和分工完成展板都体现合作。"]);
  install(["english.fltrp-eight-upper-distinct-rule-order","用英文格言解释一条共同约定怎样维持秩序","103-8","2","clock/Agree on a rule before sharing.","Everyone came at once.","We ~booked time slots~ for the room.","Make a turn list for the court.","Let everyone take the same slot.","共享资源可以约定轮换，减少冲突。"]);
  install(["english.kepu8-learner-choose-a-quoted-saying-for-its-specific-learning-claim","根据英文引语分别支持诚实承认未知和持续向人学习","103-9","1","book/Keep learning from others.","Our teacher ~asked a pupil for help~.","He said he ~knew everything~.","Ask a teammate to explain.","Pretend to know the answer.","第一张有向别人求教的行动，遇到不会的事也应如实承认。"]);
  install(["english.yilin-eight-upper-distinct-learning-saying","用英语学习情境解释格言中的比喻和启示","103-10","2","lens/A question can open a door.","I shut the book without asking.","I asked why and ~started a test~.","Ask why a shadow moves.","Never check an idea.","这里的门比喻探索的机会。"]);
  install(["english.fltrp-nine-upper-distinct-history-mirror","借英语历史格言中的比喻说明学习往事的作用","103-11","1","page/Use yesterday to improve tomorrow.","We ~checked old errors~ before planning.","We repeated the same mistake.","Review the last trip before the next.","Throw away the old notes unread.","研究先前错误可以帮助改进后面的计划。"]);
  install(["english.bnu8l-build-a-listening-follow-up-from-a-detail-the-speaker-just-shared","把同伴刚提到的细节写进后续英语问题","104-0","2","画的内容/门牌细节/完成日","I drew a ~street map~ on Monday.","I used signs to find each door.","Which signs did you draw?","Was it a map?","已经知道是街道图，标志细节还没讲。"]);
  install(["english.fltrp-wusi-six-lower-distinct-retrace-item","用英语找回失物时追问最后一次使用的地点","104-1","3","丢的物品/颜色/最后地点","I lost my ~red pen~.","I still had it when I wrote a note.","Where did you write the note?","What colour was the pen?","最后用笔的位置有助于缩小范围。"]);
  install(["english.fltrp-seven-lower-distinct-career-probe","用英文追问把兴趣转成职业的过程","104-2","1","入行经历/职业/童年兴趣","I liked drawing as a child.","Now I ~design shoes~.","How did you get into design?","Do you design shoes now?","从兴趣到职业的过程还没有说。"]);
  install(["english.ask-a-career-interview-follow-up-from-the-answer","根据英语职业访谈的回答提出具体开放式追问","104-3","2","工作对象/解决办法/岗位","I'm a vet. I work with cats.","Some cats ~hide~ from me.","How do you help a shy cat?","Do you work with cats?","用躲藏这个细节追问处理办法。"]);
  install(["english.kepu8-lower-separate-known-facts-and-open-questions","据英语短讯提出材料尚未回答的具体问题","104-4","1","集合地点/活动/时间","The ~walk~ starts at ten.","Bring your water bottle.","Where will we meet?","What time is the walk?","活动和时间已有，地点是行动所需的空白。"]);
  install(["english.pep8-communicate-build-a-new-question-from-a-specific-detail-heard","用对方已经说过的一个细节提出开放追问","104-5","2","物件/制作过程/材料","I made a ~lamp~.","I used paper tubes.","How did you join the tubes?","What did you make?","沿用已知的纸管细节，追问连接方法。"]);
  install(["english.sh8-heritage-ask-an-interview-question-that-checks-a-missing-preservation-record","围绕报告尚缺的一条保护证据拟英文访谈追问","104-6","3","行动/地点/成效证据","We ~put signs~ near the nests.","We hope this will help.","What changed after that?","Did you put up signs?","愿望不能代表成效，询问实际变化才有用。"]);
  install(["english.yilin-eight-upper-distinct-school-email","根据英文学校来信的活动细节提出未获解答的追问","104-7","2","学校活动/参与方式/日期","Our ~art fair~ is on Friday.","Guests can join in.","How can I take part?","Is it on Friday?","参与方式未写明，活动日期已经给出。"]);
  install(["english.choose-a-follow-up-that-asks-for-the-missing-kind-of-support","用英语选择能补到所缺证据类型的采访追问","104-8","1","人数/地点/时间","The club met on Monday.","We used ~Room 5~.","How many members came?","Which room did you use?","要补数量证据，用 how many。"]);
  install(["english.fltrp-nine-upper-distinct-interview-missing","用英语榜样访谈角色卡追问尚未获得的原话","104-9","3","发言人/主题/准确原话","Our coach ~encouraged us~.","Her words helped me finish.","What exactly did she say?","Who encouraged you?","知道教练给了鼓励，还不知道她说的原话。"]);
  install(["english.sh9-ideas-show-surprise-and-ask-a-follow-up-about-the-proposed-mechanism","用英文表达惊讶并追问办法如何起作用","104-10","2","物件/使用过程/目的","This map ~helps readers~.","They use it to find shelves.","Really? How does it work?","So it helps everyone, right?","表达惊讶后追问机制，不能假定所有人都受益。"]);
  install(["english.use-a-real-english-exchange-to-resolve-an-information-gap","抓住实际英语交流机会，问清缺少的信息","104-11","1","归还时间/借用物/出借方","The library lends ~board games~.","We can borrow one today.","When should we bring it back?","What can we borrow?","已知能借什么，安排使用还需要知道何时归还。"]);
  return labs;
})();
