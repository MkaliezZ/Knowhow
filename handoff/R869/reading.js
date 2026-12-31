// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading869Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading869');
  const fit=(x,y,s,w=300,c=ink,n=16)=>t(x,y,s,c,Math.min(n,w/Math.max(1,Array.from(String(s)).reduce((a,z)=>a+(/[^\x00-\x7f]/.test(z)?1:/[MW@%]/.test(z)?.96:/[ iIl.,:]/.test(z)?.34:.65),0))));
  const bg=(c='#e8f1f1')=>b(0,0,360,200,c,0);
  const safe=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const ellipse=(x,y,rx,ry,c,s='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+s+'"/>';
  const red='#a7393a',navy='#2b5377',milk='#fff4da',violet='#6c548f',pale='#edf5f1';
  const em=(x,y,title,ss,w,n=15,c=ink)=>{
    const curr=safe(title?ss:ss.replaceAll('~','')),parts=curr.split('~');
    const wide=[...curr].reduce((a,v)=>a+(/[MW@%]/.test(v)?.98:/[ ijltf.,:]/.test(v)?.35:/[^\x00-\x7f]/.test(v)?1:.64),0);
    const f=Math.min(n,w/Math.max(1,wide)),fg=title?red:c;
    return '<text x="'+x+'" y="'+y+'" font-size="'+f+'" text-anchor="middle" fill="'+c+'">'+
      parts.map((s,i)=>i%2?'<tspan font-weight="800" fill="'+fg+'"'+(title?' text-decoration="underline"':'')+'>'+s+'</tspan>':s).join('')+'</text>';
  };
  const clean=s=>s.replaceAll('~','');
  // Small illustrations identify a source, object or setting. Numeric panels use the figures from the exercise.
  function badge(code){
    const [tag,...ns]=code.split(':'),sun=d(31,8,6,gold),grass=b(2,28,36,7,'#89bb81',4);
    const page=b(5,2,29,34,paper,3,ink,1.5)+r(3,i=>l(11,10+8*i,27-i*3,10+8*i,i===0?jade:blue,2.6));
    if(tag==='plant')return sun+grass+pathLeaf();
    function pathLeaf(){
      return p('M20 31V15Q21 5 10 6Q10 16 20 16M20 24Q35 25 33 15Q24 13 20 24',teal,jade,2);
    }
    if(tag==='night')return b(1,0,37,37,navy,9)+d(24,13,9,milk)+d(28,10,8,navy)+d(9,10,2,gold)+d(14,26,2,milk)+d(31,28,1.5,milk);
    if(tag==='duck')return ellipse(19,25,17,9,gold,ochre)+d(27,13,9,gold,ochre)+d(29,10,2,ink)+p('M34 13L40 15L34 17Z',orange)+p('M4 35H36','none',blue,2);
    if(tag==='owl')return b(6,3,28,31,ochre,12)+d(14,15,7,ivory)+d(26,15,7,ivory)+d(15,15,3,ink)+d(25,15,3,ink)+p('M16 21H24L20 26Z',gold);
    if(tag==='animal')return p('M6 14L5 2L15 9Q21 6 25 9L35 2L34 15Q41 35 20 35Q0 35 6 14',gold,ochre,1.3)+d(13,19,2,ink)+d(27,19,2,ink)+p('M17 25H23L20 28Z',ink);
    if(tag==='people')return person(10,36,orange,.75)+person(30,36,blue,.75)+person(20,38,jade,.9);
    if(tag==='clock')return d(20,19,17,paper,navy,2.5)+l(20,19,20,6,red,2.5)+l(20,19,30,23,navy,3)+d(20,19,3,ink);
    if(tag==='meal')return ellipse(20,20,19,15,ivory,ochre)+ellipse(20,20,14,10,paper,ochre)+d(15,18,5,gold)+d(24,22,4,orange)+p('M18 24Q25 10 31 15L24 19Q22 25 18 24',jade);
    if(tag==='map')return p('M3 5L15 10L26 4L37 9V34L26 29L15 35L3 30Z',mint,jade)+p('M8 7Q27 21 18 32','none',blue,3.5)+tree(29,26,.46);
    if(tag==='museum')return p('M2 12L20 2L38 12Z',gold,ochre,1.5)+r(4,i=>b(6+i*8,14,5,16,'#c78449',1))+b(2,31,36,4,ochre,1);
    if(tag==='lens')return page+l(24,24,36,36,navy,5)+d(19,18,11,sky,navy,2.5)+p('M12 18Q12 13 18 12','none',paper,3);
    if(tag==='chat')return p('M1 4H30V21H15L8 27V21H1Z',jade)+r(3,i=>d(8+7*i,12,1.8,paper))+p('M16 18H39V32H35V37L29 32H16Z',gold,ochre);
    if(tag==='sport')return d(20,19,17,orange,ink,1.5)+p('M4 19H36M20 2V36M9 7Q22 20 9 31M31 7Q18 20 31 31','none',ink,1.6);
    if(tag==='book')return p('M20 10Q10 2 1 5V30L20 34L39 30V5Q30 2 20 10',ivory,navy,1.6)+l(20,10,20,33,navy,1.5)+r(3,i=>l(6,12+i*6,15,15+i*6,teal,1.4)+l(25,15+i*6,34,12+i*6,teal,1.4));
    if(tag==='screen')return b(1,2,38,27,navy,4)+b(4,5,32,21,sky,3)+p('M16 9L27 15L16 22Z',jade)+l(20,29,20,34,ink,4)+l(10,35,30,35,ink,2.5);
    if(tag==='bars')return l(1,35,39,35,ink)+r(ns.length,i=>b(i*13+2,33-28*ns[i]/Math.max(...ns),10,28*ns[i]/Math.max(...ns),[blue,orange,jade][i],1.5));
    if(tag==='sun')return sun+grass+l(17,14,17,30,ochre,3)+l(17,30,4,30,ink,2.5)+l(25,9,6,27,gold,1.5,'3 3');
    if(tag==='road')return skyLane();
    function skyLane(){return grass+tree(9,30,.64)+p('M22 15L9 38H39L30 15Z',navy)+l(26,18,25,37,paper,1.5,'3 3')}
    if(tag==='work')return b(5,9,30,26,gold,4,ochre)+p('M12 10V3H28V10M5 16L20 21L35 16','none',ochre,2)+b(16,18,8,6,ivory,1,ochre);
    return page;
  }
  const warm='#ffe2d2',blush='#ffefe9';
  function localReplay(entry,lines,words=false){
    const draw=entry.run;
    entry.run=(root,result)=>{
      draw(root,result);
      const box=root.querySelector('.reading869'),holder=document.createElement('div');
      holder.className='transcript-tools';
      const status=document.createElement('span');
      status.setAttribute('role','status');
      status.textContent=words?'本机朗读的口音可能和书面读音表有出入。':'只用设备上的英语语音，也可直接读文字。';
      function button(text,fn){
        const el=document.createElement('button');
        el.type='button';el.textContent=text;el.onclick=fn;holder.append(el);return el;
      }
      let slow=false,last=null,watcher;
      function finish(message){
        last=null;watcher?.disconnect();watcher=null;
        status.textContent=message;
      }
      function stop(){
        if(!last)return;
        finish('已停止。');
        window.speechSynthesis?.cancel();
      }
      function listen(i){
        const synth=window.speechSynthesis;
        try{
          const voices=synth?.getVoices().filter(v=>v.localService===true&&/^en(?:[-_]|$)/i.test(v.lang))||[];
          const voice=voices.find(v=>/^en[-_]GB/i.test(v.lang))||voices[0];
          if(!voice||!window.SpeechSynthesisUtterance)throw Error('no local voice');
          stop();
          if(synth.speaking||synth.pending){status.textContent='本机朗读忙，请稍后再试。';return}
          const u=new SpeechSynthesisUtterance(clean(lines[i]));
          u.voice=voice;u.lang=voice.lang;u.rate=slow?.74:1;
          const name='第'+(i+1)+(words?'词':'句');
          u.onend=()=>{if(u===last)finish(name+'已读完。')};
          u.onerror=()=>{if(u===last)finish('本机朗读失败，可看文字核对。')};
          last=u;
          watcher=new MutationObserver(()=>{if(!box.isConnected)stop()});
          watcher.observe(document.body,{childList:true,subtree:true});
          status.textContent='本机朗读'+name+(slow?' · 慢速':' · 常速');
          synth.speak(u);
        }catch{finish('');status.textContent='没有可用的本机英语语音。请看文字，或安装离线语音后重试。'}
      }
      button(words?'读第一词':'读第一句',()=>listen(0));button(words?'读第二词':'读第二句',()=>listen(1));
      const speed=button('慢速',()=>{slow=!slow;speed.setAttribute('aria-pressed',String(slow));});
      speed.setAttribute('aria-pressed','false');
      const blind=button('遮住原文',()=>{
        const hidden=box.classList.toggle('hide-lines');
        blind.textContent=hidden?'显示原文':'遮住原文';blind.setAttribute('aria-pressed',String(hidden));
      });
      blind.setAttribute('aria-pressed','false');
      button('停止朗读',stop);holder.append(status);box.querySelector('.project-stage').after(holder);
    };
  }
  function install([id,title,key,type,tag,s1,s2,good,miss,why]){
    const [g,k]=key.split('-').map(Number),order=(g*5+k+s2.length)%2,
      opts=order?[miss,good]:[good,miss],model='read869-'+key,notes=[s1,s2];
    const row={id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes};
    if(g===68){
      const [title1,caption1,caption2,caption3]=tag.split('/'),labels=[caption1,caption2,caption3],cards=s1.split('/'),head=s2;
      const solution=Number(type)-1;
      if(labels.some(x=>!x)||cards.length!==3||solution<0||solution>2)throw Error(id);
      lab(id,title,model,'这是一份虚构的人物档案。拉动资料架下的黄钮逐条看证据，点上方档案夹切换来源。为「'+head+'」定位直接依据，再选一条能由材料推出的记录。',[
        R('查阅第',1,3,1,'条'),C('记录',opts,k%2),C('标记',['先读','标出线索'])
      ],'核对出处',([v,j,h],show)=>{
        const i=v-1,correct=i===solution,ok=j===order,x=63+117*i;
        const art=bg('#e5ebe8')+b(7,5,346,32,navy,6)+fit(180,27,title1+' · '+head,330,paper,15)+
          r(3,q=>tap(0,q+1,b(8+117*q,44,110,34,i===q?gold:show&&q===solution?mint:paper,7,i===q?ochre:'#a8bfc4')+
            fit(63+117*q,66,labels[q],99,ink,15)))+
          b(7,80,346,45,paper,6)+p('M'+x+' 73l-10 9h20Z',paper)+
          tap(2,1-h,em(180,108,h||show,cards[i],322,17))+
          l(63,144,297,144,teal,4)+r(3,q=>d(63+117*q,144,6,show&&q===solution?jade:paper,navy))+grip(x,144,0,117)+
          tap(1,1-j,b(7,163,346,32,show?ok?jade:red:navy,6)+fit(180,185,safe(opts[j]),328,paper,16));
        return [art,'档案 '+v+' · '+labels[i]+' · '+opts[j],(correct&&ok?'记录和出处都对。':'查看「'+labels[solution]+'」，可记 '+good+'。')+why];
      });
      return;
    }
    return request(row);
  }
  function request(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===69){
      const people=tag.split('/'),parts=s1.split('/'),phrases=s2.split('/'),use=Number(type),intro=parts[0];
      if(parts.length!==2||phrases.length!==2||people.length!==2||![0,1].includes(use))throw Error(id);
      const pattern=(q,action)=>phrases[q].replace('_',action);
      lab(id,title,model,'按场景给「'+people[0]+'」排练一句话。选开头，拖动词条决定具体要做什么，再点信封看对方会接到哪句请求。检查语气和任务是否都合适。',[
        C('说法',phrases.map(q=>q.replace('_','…')),k%2),R('内容',1,2,1+Math.floor(k/2)%2,'号'),C('试说',['准备','递给对方'])
      ],'核对措辞',([q,v,a],show)=>{
        const tone=q===use,meaning=v-1===order,ok=tone&&meaning,current=pattern(q,opts[v-1]),c=show?ok?jade:red:navy;
        const art=bg('#e1edeb')+b(8,5,344,28,paper,6)+fit(180,25,intro,328,navy,15)+
          r(2,n=>{
            const x=n?320:40;return person(x,89,n?orange:teal,1.05)+fit(x,106,people[n],77,ink,13);
          })+tap(2,1-a,b(81,43,198,48,milk,7)+fit(180,63,parts[1],188,ink,14)+l(101,79,259,79,teal,2,'3 5')+
            at(a?252:108,79,b(-12,-8,24,16,gold,2,ochre,1.2)+p('M-11 -6L0 2L11 -6','none',ochre,1.2)))+
          tap(0,1-q,b(7,112,346,33,c,7)+fit(180,134,current,330,paper,16))+
          l(82,162,278,162,jade,4)+grip(82+(v-1)*196,162,1,196)+r(2,n=>tap(1,n+1,fit(82+196*n,192,opts[n],158,n===v-1?jade:navy,14)));
        return [art,(a?people[1]+' 收到':'准备说')+' · '+current,(ok?'语气与内容都合适。':(tone?'':'先检查开头。')+(meaning?'':'要说清 '+good+'。'))+why];
      });
      return;
    }
    return ledger(row);
  }
  function ledger(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===70){
      const [task,total,committed,due,used]=tag.split('/'),cap=+total,paid=+committed,expected=+due,usedLabel=used||'这一笔';
      if(!(cap>0&&paid>=0&&expected>=0&&expected<=cap-paid))throw Error(id);
      const share=type==='share',remaining=cap-paid;
      const money=n=>share?Math.round(n/cap*100)+'%':String(n);
      lab(id,title,model,'这是虚构的课堂账本。总额 '+cap+'，已分配 '+paid+'。在英文便笺中找到「'+usedLabel+'」的数额，拖动黄钮分配这笔钱。再对照余量，选择和记录相符的说明。',[
        R(usedLabel,0,remaining,0,'元'),C('说明',opts,k%2),C('视图',['看数额',share?'看占比':'看依据'])
      ],'对账',([v,j,h],show)=>{
        const ok=v===expected,ans=j===order,balances=[paid,v,remaining-v],labels=['已分配',usedLabel,'未分配'],unit=306/cap,X=27+paid*unit;
        const arc=(u,v,c)=>{
          const a=(u/cap-.25)*2*Math.PI,b=((u+v)/cap-.25)*2*Math.PI;
          return !v?'':v===cap?d(36,158,30,c):p('M36 158L'+(36+30*Math.cos(a))+' '+(158+30*Math.sin(a))+'A30 30 0 '+(v>cap/2?1:0)+' 1 '+(36+30*Math.cos(b))+' '+(158+30*Math.sin(b))+'Z',c,paper,1);
        };
        const colours=[navy,ochre,jade];
        const art=bg('#edf3f1')+r(2,i=>tap(2,1-h,b(7,4+i*28,346,26,paper,5)+em(180,23+i*28,show||h,notes[i],323,16)))+
          r(3,i=>{
            const used=balances.slice(0,i).reduce((s,n)=>s+n,0);
            return b(27+used*unit,69,balances[i]*unit,22,colours[i],1)+
              fit(59+i*121,122,labels[i]+' '+(h?money(balances[i]):balances[i]),112,colours[i],14)+
              (share?arc(used,balances[i],colours[i]):'');
          })+(show?l(X+unit*expected,61,X+unit*expected,101,red,3):'')+grip(X+unit*v,80,0,unit)+
          fit(share?211:180,148,task+' · 总额 '+cap,share?253:303,navy,14)+
          tap(1,1-j,b(share?75:9,157,share?277:342,35,show?ans?jade:red:navy,6)+fit(share?214:180,180,opts[j],share?267:328,paper,16));
        return [art,'已分配 '+(paid+v)+' 元，未分配 '+(remaining-v)+' 元。',(ok&&ans?'金额和记录均相符。':'应将「'+usedLabel+'」放到 '+expected+' 元，选择 '+good+'。')+why];
      });
      return;
    }
    return pathWords(row);
  }
  function pathWords(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===71){
      const [question,A,B]=tag.split('/'),variants=[A,B],moves={gate:['along','through'],stone:['behind','beside'],opp:['opposite','next'],box:['in','under'],street:['along','across'],seed:['to','from'],shelf:['on','beside'],earth:['moon','earth'],wheel:['turn','orbit'],trip:['from','to'],root:['below','above'],bank:['left','right'],towards:['at','to'],inside:['in','beside'],pass:['past','through'],river:['down','up'],water:['under','over']};
      const correct=type.endsWith('2')?1:0,kind=type.replace(/2$/,''),codes=moves[kind];
      if(!codes||!A||!B)throw Error(id);
      lab(id,title,model,'按两行英文确定出发点和参照物。点选两种示意，把黄钮从头推到尾。静态位置图会逐步显示对象，路径图则显示经过的路线。核对「'+question+'」。',[
        C('示意',variants,k%2),R('观察',0,100,40,'%',5),C('记录',opts,Math.floor(k/2)%2)
      ],'核对位置',([i,n,j],show)=>{
        const f=n/100,code=codes[i],ok=i===correct,ans=j===order;
        const dot=(x,y,c=gold)=>d(x,y,7,c,ink,1.6);
        const arrow=(x,y,X,Y)=>l(x,y,X,Y,navy,2,'5 4')+at(X,Y,p('M2 0L-8 -5V5Z',navy),1,Math.atan2(Y-y,X-x)*180/Math.PI);
        const shed=(x,y,c)=>b(x,y,48,34,c,3,ink)+p('M'+(x-4)+' '+y+'l28 -17l28 17Z',ochre,ink)+b(x+17,y+14,14,20,navy);
        const appear=art=>'<g opacity="'+(.2+.8*f)+'">'+art+'</g>';
        let pic=b(8,57,344,76,'#d5e9d6',6);
        if(['gate','pass','street'].includes(kind)){
          const line=kind==='street',across=i&&line,yy=i?95:116;
          pic+=line?b(12,79,336,33,'#8395a2',3)+l(15,95,345,95,paper,2,'6 5'):b(132,63,96,44,'#a8c6bf',4,navy,2)+b(140,84,80,21,'#faf8ec',5);
          const x=across?180:36,y=across?125:yy,X=across?180:324,Y=across?64:yy;
          pic+=arrow(x,y,X,Y)+dot(x+(X-x)*f,y+(Y-y)*f);
        }else if(kind==='earth'||kind==='wheel'){
          const orbit=kind==='earth'||i,blueCentre=kind==='earth'&&!i,theta=f*2*Math.PI;
          const earth=(x,y)=>d(x,y,16,blue,paper)+ellipse(x-3,y-3,7,9,teal);
          pic=b(8,57,344,76,'#1f3554',6)+(orbit?ellipse(180,95,129,21,'none','#a1c7cf'):'')+
            (blueCentre?earth(180,95):kind==='earth'?d(180,95,9,'#efede4'):orbit?d(180,95,4,paper):'');
          const x=180+(orbit?129*Math.cos(theta):0),y=95+(orbit?21*Math.sin(theta):0);
          pic+=kind==='earth'?(i?earth(x,y):d(x,y,9,'#efede4')):at(x,y,d(0,0,16,gold,ink)+l(0,0,0,-14,red,4),1,orbit?0:360*f);
        }else if(kind==='root'){
          pic+=b(10,103,340,29,'#bd9468',4)+l(181,67,181,114,jade,4)+ellipse(193,76,13,6,teal)+
            p('M181 104L164 121M182 103L198 123M181 105V126','none',ivory,3)+appear(arrow(114,i?76:115,161,i?76:115));
        }else if(kind==='trip'||kind==='seed'){
          const start=kind==='trip'?!i:i,xx=start?59:301,X=start?301:59;
          pic+=kind==='seed'?tree(40,122,1.13)+b(272,103,59,20,ochre,5)+ellipse(302,103,30,5,ink):shed(18,90,ivory)+shed(292,90,gold);
          pic+=arrow(xx,86,X,86)+dot(xx+(X-xx)*f,86)+t(83,122,'A',ink,14)+t(260,122,'B',ink,14);
        }else if(kind==='river'||kind==='water'){
          const x=37+280*(kind==='river'&&i?1-f:f),y=kind==='water'&&i?64:76+(x-37)/280*36;
          pic+=p('M9 127L54 61L126 84L241 87L345 94L351 131Z','#b78d67')+
            p('M44 75L78 66L108 78L155 77L260 84L335 86L351 100L232 94L120 89L27 93Z','#79a978')+tree(308,87,.57)+
            l(37,76,317,112,blue,6)+dot(x,y);
        }else if(kind==='stone'){
          const pet=at(i?235:148,70,badge('animal'),1.04),rock=ellipse(168,111,56,19,'#85989b',navy);
          pic+=appear(pet)+rock;
        }else if(kind==='shelf'||kind==='box'||kind==='inside'){
          pic+=kind==='shelf'?b(99,94,126,12,ochre)+l(114,103,114,124,ochre,5)+l(207,103,207,124,ochre,5):b(118,62,124,43,ivory,3,ochre,2);
          const x=!i?170:kind==='box'?170:273,y=!i?82:kind==='box'?118:104;
          pic+=appear(at(x-10,y-10,badge('book'),.52));
        }else if(kind==='towards'){
          pic+=shed(249,87,gold)+arrow(43,111,239,111)+dot(i?43+196*f:239,111);
        }else{
          const road=kind==='opp';
          pic+=(road?b(10,89,340,17,'#849cac',2):'')+(road?b(155,61,50,24,blue,3):shed(156,88,gold))+
            appear(dot(road?i?239:180:i?268:91,road?i?74:119:106));
        }
        const art=bg()+r(2,u=>tap(0,1-i,em(180,20+25*u,show,notes[u],329,16)))+pic+
          l(30,149,330,149,teal,3)+grip(30+3*n,149,1,15)+
          tap(2,1-j,b(8,168,344,28,show?ans?jade:red:navy,6)+fit(180,188,opts[j],325,paper,16));
        return [art,variants[i]+' · '+opts[j],(ok&&ans?'图和话相符。':'应看「'+variants[correct]+'」，记录 '+good+'。')+why];
      });
      return;
    }
    return sequence(row);
  }
  function sequence(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===72){
      const [theme,hinge]=tag.split('/'),frames=s1.split('/'),labels=type.split('/'),spot=Number(s2)-1;
      if(labels.length!==3||frames.length!==3||!hinge||spot<0||spot>2)throw Error(id);
      lab(id,title,model,'把故事胶片逐格推进。推到「'+hinge+'」的那一格，再把挡板移到前一格或后一格，检查少了这一环还能不能解释结局。点记录换一种解释。',[
        R('第',1,3,1,'格'),C('挡板',['拿开','盖第一格','盖第二格','盖第三格']),C('记录',opts,k%2)
      ],'核对故事',([v,z,j],show)=>{
        const x=64+(v-1)*116,ok=j===order,hit=v===spot+1,open=!z||v!==z;
        const art=bg('#d7e3ea')+b(6,5,348,88,navy,6)+r(17,i=>b(11+i*20,9,10,6,paper,1)+b(11+i*20,83,10,6,paper,1))+
          r(3,i=>{
            const y=10+116*i,on=i===v-1,hide=i+1===z;
            return tap(0,i+1,b(y,19,108,60,hide?'#4c5a6e':on?milk:paper,3,on?gold:'#99acbf',2)+
              (hide?t(y+54,55,'盖住',paper,15):fit(y+54,41,theme+' '+(i+1),98,teal,13)+fit(y+54,65,labels[i],99,ink,15)));
          })+l(64,109,296,109,teal,3)+grip(x,109,0,116)+
          tap(1,open?v:0,b(7,126,346,32,paper,6)+em(180,148,show,open?frames[v-1]:'点这里拿开挡板',329,16))+
          tap(2,1-j,b(7,164,346,31,show?ok?jade:red:navy,6)+fit(180,185,opts[j],328,paper,16));
        return [art,labels[v-1]+' · '+(open?clean(frames[v-1]):'已遮挡'),(hit&&open&&ok?'证据和解释相符。':'回看第 '+(spot+1)+' 格。可记 '+good+'。')+why];
      });
      return;
    }
    return weeks(row);
  }
  function weeks(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===73){
      const mask=type.split('/'),who=tag.split('/'),slices=who.slice(1),n=mask[0].length;
      const tick=i=>who[0]==='本周'?'周'+'一二三四五六日'[i]:'第'+(i+1)+'次';
      if(slices.length!==2||mask.length!==2||mask.some(x=>x.length!==n||!/^[01?]+$/.test(x)))throw Error(id);
      lab(id,title,model,'上方两行记录各自对应一件事。移动观察线按次核对，点行名换一条线索。圆点表示发生，短线表示没有，问号是没记录。只根据给出的范围转述，图中的次数不是频率词的固定标准。',[
        C('查看',slices,k%2),R('看到第',1,n,Math.min(3,n),'格'),C('转述',opts,k%2)
      ],'核对范围',([a,v,j],show)=>{
        const u=212/(n-1),counts=mask.map(q=>q.slice(0,v).split('1').length-1);
        const art=bg('#e0efef')+r(2,i=>{
          const y=29+i*41;
          return tap(0,i,b(6,y-20,348,38,i===a?paper:'#eef4f1',6)+fit(50,y+4,slices[i],82,i===a?navy:teal,14))+
            r(n,k=>{
              const x=109+k*u,m=mask[i][k],active=k<v;
              return tap(1,k+1,b(x-13,y-15,26,30,k===v-1?milk:'transparent')+
                (m==='1'?d(x,y,8,active?(i?blue:jade):'#cfdde5'):m==='0'?l(x-6,y,x+6,y,active?ink:'#cddede',2):t(x,y+5,'?',ochre,15)));
            });
        })+l(109,106,321,106,teal,3)+l(109+u*(v-1),8,109+u*(v-1),96,ochre,1.2,'3 4')+grip(109+u*(v-1),106,1,u)+
          fit(50,111,tick(v-1),84,ink,14)+tap(0,1-a,b(8,125,344,32,paper,6)+em(180,147,show,notes[a],326,16))+
          tap(2,1-j,b(8,163,344,32,show?j===order?jade:red:navy,6)+fit(180,185,opts[j],326,paper,16));
        return [art,who[0]+' · 前 '+v+' 格中，'+slices[a]+' 记了 '+counts[a]+' 次。',(j===order?'转述合适。':'比较两行后可改为 '+good+'。')+why];
      });
      return;
    }
    return timeAxis(row);
  }
  function timeAxis(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===74){
      const [a1,a2]=type.split('/'),events=[a1,a2],labels=tag.split('/');
      if(labels.length!==2||events.some(z=>!/^([0-4][0-4]|no)$/.test(z)))throw Error(id);
      lab(id,title,model,'时间图只表示先后，不按实际时长缩放。实点是事件，色带延伸到状态终点，空圈表示截至现在未完成。拖动金色观察线，点两行对照事实，再替第二行选一个匹配的表达。',[
        R('观察线',0,4,2,'格'),C('核对',labels,1),C('第二行',opts,k%2)
      ],'对照时间线',([v,a,j],show)=>{
        const x=t=>104+t*56,art=bg('#e9f0f4')+fit(104,17,'过去',70,teal,12)+fit(328,17,'现在',58,navy,12)+
          r(2,i=>{
            const y=43+i*34,c=i?blue:jade,h=events[i],s=+h[0],e=+h[1];
            let bars=h==='no'?d(x(4),y,7,paper,ochre,2)+l(x(0),y,x(4)-8,y,ochre,2,'4 4'):
              l(x(s),y,x(e),y,c,9)+d(x(s),y,7,c)+d(x(e),y,7,c);
            return tap(1,i,b(7,y-15,346,30,a===i?paper:'#f3f7f9',5)+fit(49,y+5,labels[i],78,c,13)+l(x(0),y,x(4),y,'#adbfcd',2)+
              r(5,q=>d(x(q),y,2.5,ink))+bars);
          })+l(x(0),104,x(4),104,navy,2)+l(x(v),23,x(v),102,ochre,2,'3 3')+grip(x(v),104,0,56)+
          b(7,121,346,33,paper,6)+tap(1,1-a,em(180,143,show,notes[a],322,16))+
          tap(2,1-j,b(7,161,346,33,show?j===order?jade:red:navy,6)+fit(180,183,opts[j],325,paper,16));
        const q=events[a],state=q==='no'?'截至现在仍未完成':v<+q[0]?'尚未到图示时刻':v>+q[1]?'已过图示终点':q[0]===q[1]?'事件发生在这里':v===+q[0]?'从这里开始':v===+q[1]?'延伸至此':'在持续区间内';
        return [art,labels[a]+' · '+state+'。'+(a===0?'再看第二行要表达什么。':''),(j===order?'表达吻合。':'第二行应选 '+good+'。')+why];
      });
      return;
    }
    return morphology(row);
  }
  function morphology(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===75){
      const sets=type.split('/').map(z=>z.split('+')),hints=tag.split('/');
      if(sets.length!==2||hints.length!==2||sets.some(s=>s.length!==2))throw Error(id);
      lab(id,title,model,'拖动中间的分隔钮，把两张词卡拉开。点某张词卡，比较它在例句里的作用，再补全第二句。分色只标出这两个词要比较的部分，∅ 表示这里没有附加部分。',[
        R('拉开',0,6,3,'格'),C('取词',hints,0),C('第二句',opts,k%2)
      ],'核对词义',([v,a,j],show)=>{
        const art=bg('#e1eeeb')+r(2,i=>{
          const y=25+37*i,[s1,s2]=sets[i],colour=i?navy:teal;
          const x=172-v*6,yy=174+v*6;
          const piece=(cx,txt,c)=>b(cx-54,y-14,108,28,c,5)+fit(cx,y+6,txt,99,paper,17);
          return tap(1,i,b(6,y-17,348,34,i===a?paper:'transparent',6)+l(139,y,215,y,ochre,2,'4 5')+
            piece(x-54,s1,colour)+piece(yy+54,s2,violet)+d(17,y,5,a===i?gold:paper,ochre,1));
        })+l(53,96,305,96,teal,3)+grip(53+v*42,96,0,42)+b(7,114,346,41,paper,5)+
          tap(1,1-a,fit(180,129,(a?'B':'A')+' · '+hints[a],315,teal,13)+em(180,148,show,notes[a],330,15))+
          tap(2,1-j,b(7,162,346,32,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],325,paper,17));
        return [art,sets[a].join('').replace('∅','')+' · '+hints[a]+'。'+(v?'对照另一张词卡的用法。':'把两部分连起来读。'),(j===order?'搭配合适。':'用 '+good+'。')+why];
      });
      return;
    }
    return voice(row);
  }
  function voice(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===76){
      const [actor,thing]=type.split('/'),[doer,done]=tag.split('/');
      if(!thing||!done)throw Error(id);
      lab(id,title,model,'把叙述焦点从执行者移到承受者，看词卡如何换位。细箭头始终从执行者指向承受者。再对照下方的另一条记录，补上符合该记录的表达。',[
        C('句首',[actor,thing],0),R('换位进度',0,4,4,'格'),C('另一条记录',opts,k%2)
      ],'核对动作',([a,v,j],show)=>{
        const agent={we:'us',they:'them'}[actor]||actor;
        const z=a?v/4:0,tx=64+232*z,ux=360-tx,fy=32*Math.sin(z*Math.PI);
        const piece=(x,y,s,c)=>b(x-55,y-15,110,30,c,6)+fit(x,y+5,s,104,paper,14);
        const y1=58-fy,y2=58+fy,theta=Math.atan2(y2-y1,ux-tx),arrow=Math.min(74,Math.hypot(y2-y1,ux-tx)*.32);
        const dx=Math.cos(theta),dy=Math.sin(theta),ex=ux-arrow*dx,ey=y2-arrow*dy;
        const art=bg('#e7f0f5')+fit(180,15,'主动和被动 · '+(a===1&&v===4?'承受者在前':z?'换位中':'执行者在前'),275,ink,13)+
          l(tx,y1,ux,y2,ochre,2.5)+l(ex,ey,ex-8*dx+6*dy,ey-8*dy-6*dx,ochre,3)+l(ex,ey,ex-8*dx-6*dy,ey-8*dy+6*dx,ochre,3)+
          tap(0,0,piece(tx,y1,z===1?agent:actor,jade))+tap(0,1,piece(ux,y2,thing,navy))+
          (z===1||z===0?b(121,28,118,23,paper,5)+fit(180,44,z?done:doer,111,ink,14):'')+
          l(52,108,308,108,teal,3)+grip(52+v*64,108,1,64)+
          b(6,124,348,34,paper,5)+em(180,146,show,s2,327,15)+
          tap(2,1-j,b(7,163,346,32,show?j===order?jade:red:navy,6)+fit(180,185,opts[j],325,paper,16));
        return [art,(z===1?thing+' '+done+' '+agent:z>0?'继续拖到第 4 格看被动句':actor+' '+doer+' '+thing)+'。'+clean(s1),(j===order?'记录匹配。':'记录应填 '+good+'。')+why];
      });
      return;
    }
    return forecast(row);
  }
  function forecast(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===77){
      const kinds=type.split('/'),places=tag.split('/');
      const weather={sun:'晴',rain:'雨',snow:'雪',wind:'风',cloud:'多云',light:'小雨'};
      if(kinds.length!==2||places.length!==2||kinds.some(z=>!weather[z]))throw Error(id);
      const draw=(c,v)=>{
        const sun=d(0,0,13,gold,ochre,1.5)+r(8,i=>l(18*Math.cos(i*Math.PI/4),18*Math.sin(i*Math.PI/4),23*Math.cos(i*Math.PI/4),23*Math.sin(i*Math.PI/4),ochre,2));
        const cloud=ellipse(2,-2,31,11,paper)+d(-11,-9,11,paper)+d(6,-10,14,paper);
        return c==='wind'?r(3,i=>p('M-31 '+(-13+i*14)+'h'+(32+10*i)+'q16 0 12 -9q-4 -6 -10 -2','none',teal,3)):
          c==='sun'?sun:c==='cloud'?at(-16,-6,sun)+at(6,8,cloud):cloud+r(c==='light'?3:6,i=>{
            const x=-23+i*(c==='light'?22:9),y=12+(i*5+v)%10;
            return c==='snow'?d(x,y,3,paper,navy,1):l(x,y,x-3,y+5,blue,2.5);
          });
      };
      lab(id,title,model,'天气卡来自两条虚构记录。点一张看它的原文，移动指针在两张卡之间核对地点和时间。保留第二张卡明确写出的条件，再选一条合适的转述或计划。',[
        R('核对',1,2,1,'号卡'),C('判断',opts,k%2),C('提示',['看图','标记原文'])
      ],'核对预报',([v,j,h],show)=>{
        const art=bg('#d4e7e2')+r(2,i=>{
          const x=92+176*i,c=kinds[i];
          return tap(0,i+1,b(x-83,5,166,96,i===v-1?paper:'#dde4e8',7,i===v-1?teal:'#bacfd1',1.5)+
            b(x-79,31,158,66,c==='sun'?'#a5dbed':c==='snow'?'#aebbd7':'#bdcfdf',6)+fit(x,23,places[i],145,ink,14)+at(x-18,64,draw(c,v))+
            (h||show?fit(x+50,73,weather[c],48,navy,15):''));
        })+l(92,110,268,110,teal,3)+grip(92+176*(v-1),110,0,176)+
          b(7,125,346,33,paper,6)+em(180,147,h||show,notes[v-1],325,16)+
          tap(1,1-j,b(7,163,346,32,show?j===order?jade:red:navy,6)+fit(180,185,opts[j],325,paper,16));
        return [art,places[v-1]+' · '+clean(notes[v-1]),(j===order?'条件吻合。':'依据记录，应选 '+good+'。')+why];
      });
      return;
    }
    return sounds(row);
  }
  function sounds(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===78){
      const phones=type.split('/'),parts=notes.map(s=>s.split('~'));
      if(phones.length!==2||parts.some(s=>s.length!==3))throw Error(id);
      lab(id,title,model,'可遮住原文，分别听两条本机示范，或直接查纸面音标。移动音标尺从拼写查到读音，再按问题配对。口音取英式示例，设备读音仅作辅助。',[
        R('音标尺',0,2,0,'格'),C('选择',opts,k%2),C('对照',['拼写','音标'])
      ],'核对音组',([a,j,h],show)=>{
        const cell=(i,n,s)=>tap(0,n,b(69+94*n,32+48*i,89,33,a===n?milk:paper,5)+fit(113+94*n,54+48*i,s,83,n===1?navy:ink,17));
        const inside=r(2,i=>cell(i,0,parts[i][0]||'·')+cell(i,1,h?'/'+phones[i]+'/':parts[i][1])+cell(i,2,parts[i][2]||'·'));
        const art=bg('#e0eeec')+r(3,i=>fit(113+94*i,21,['前面','目标','后面'][i],80,teal,13))+
          r(2,i=>d(33,48+i*48,18,i?navy:teal)+t(33,54+i*48,i?'B':'A',paper,16))+
          '<g class="dictation-line">'+inside+'</g><g class="dictation-mask">'+b(63,30,286,86,navy,7)+fit(206,79,'听 A，再听 B',230,paper,18)+'</g>'+
          l(113,126,301,126,teal,2)+grip(113+94*a,126,0,94)+fit(180,157,tag,323,ink,15)+
          tap(1,1-j,b(7,164,346,31,show?j===order?jade:red:navy,6)+fit(180,185,opts[j],325,paper,16));
        return [art,['查看目标字母前的部分，圆点表示留空。','切换拼写和音标，对照中间一列。','查看目标字母后是否还有其他字母。'][a],(j===order?'判断合适。':'核对结果为 '+good+'。')+why];
      });
      localReplay(labs[id],notes,k!==4);
      return;
    }
    return modal(row);
  }
  function modal(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===79){
      const names=['要求或建议','可选','别做','事实或推测'],zones=type.split('').map(Number),where=tag.split('/');
      if(where.length!==2||zones.length!==2||zones.some(x=>!names[x]))throw Error(id);
      lab(id,title,model,'上面是两个时刻或场合的原话。「要求或建议」含请求和正面建议，「别做」含禁止和劝阻。先给两行各选一个用途，再核对具体语气。可先遮字听本机朗读。',[
        C('上行',names,0),C('下行',names,1),C('解释',opts,k%2)
      ],'核对语气',([a,u,j],show)=>{
        const art=bg('#dcebe9')+r(2,i=>{
          const v=i?u:a,y=6+76*i;
          return b(7,y,346,72,paper,6)+fit(49,y+21,where[i],76,teal,13)+
            '<g class="dictation-line">'+em(216,y+21,show,notes[i],249,15)+'</g><g class="dictation-mask">'+fit(216,y+21,'听第'+(i+1)+'句',230,navy,14)+'</g>'+
            r(4,q=>tap(i,q,b(13+q*84,y+32,81,32,v===q?show?v===zones[i]?teal:red:navy:'#e9f0f2',5)+
              fit(53+q*84,y+54,names[q],75,v===q?paper:ink,14)));
        })+tap(2,1-j,b(7,162,346,32,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],325,paper,16));
        const hits=(a===zones[0]?1:0)+(u===zones[1]?1:0);
        return [art,where[0]+' · '+names[a]+'，'+where[1]+' · '+names[u]+'。',hits+' 行分类正确。上行是「'+names[zones[0]]+'」，下行是「'+names[zones[1]]+'」。'+(j===order?'解释吻合。':'解释选 '+good+'。')+why];
      });
      localReplay(labs[id],notes);
      return;
    }
    return narrator(row);
  }
  function narrator(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===80){
      const who=tag.split('/'),target=Number(type)-1;
      if(who.length!==2||![0,1].includes(target))throw Error(id);
      lab(id,title,model,'两张来源卡各保存一句原话或记录。点卡片读原文，拖动金色话筒选出能直接支持下方转述的一方。换一种转述再判断，留心人称、时间和语气。',[
        C('查看',who,k%2),R('话筒',1,2,1,'号卡'),C('转述',opts,k%2)
      ],'核对来源',([a,v,j],show)=>{
        const x=85+(v-1)*190;
        const art=bg('#e9f2f2')+r(2,i=>tap(0,i,b(8+190*i,6,154,69,a===i?paper:'#d3e4eb',7)+
          at(14+i*190,16,badge(k>13?'book':'chat'))+fit(105+190*i,34,who[i],101,navy,14)+
          fit(104+190*i,55,(i+1)+' 号卡',98,teal,13)))+
          l(85,93,275,93,navy,2)+grip(x,93,1,190)+l(x+19,80,x+33,61,ink,5)+d(x+34,60,7,gold,ink,1.5)+
          b(7,113,346,39,paper,7)+tap(0,1-a,em(180,138,show,notes[a],329,16))+
          tap(2,1-j,b(7,161,346,33,show?j===order&&target===v-1?jade:red:navy,6)+fit(180,183,opts[j],330,paper,16));
        return [art,'正在看「'+who[a]+'」，话筒指向「'+who[v-1]+'」。',(v-1===target?'找到来源。':'先把话筒移到「'+who[target]+'」。')+(j===order?'转述吻合。':'改为 '+good+'。')+why];
      });
      return;
    }
    return correct(row);
  }
  function correct(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===81){
      const test=tag.split('/'),answer=Number(type),states=['没说','否认','确认'];
      if(test.length!==2||!states[answer])throw Error(id);
      lab(id,title,model,'先遮住回答，再一行一行揭开。上方是要核查的说法，问题本身不算证据。按两行说完时的情况移动标记，区分没有交代、明确否认与明确确认。最后核对下方记录。',[
        R('揭开',0,2,1,'行'),C('说法',states,0),C('记录',opts,k%2)
      ],'查对原话',([v,a,j],show)=>{
        const art=bg('#e7eeee')+fit(180,20,'核查 · '+test[0],325,navy,15)+
          r(2,i=>tap(0,v>i?i:i+1,b(7,27+i*32,346,29,v>i||show?paper:'#afcacc',6)+
            (v>i||show?em(180,47+i*32,show,notes[i],329,15):fit(180,47+i*32,i?'再看回答':'先看上句',312,navy,13))))+
          l(63,106,297,106,teal,3)+grip(63+117*v,106,0,117)+r(3,i=>tap(1,i,b(7+i*116,124,113,31,i===a?show?a===answer?jade:red:navy:paper,5)+fit(63+i*116,145,states[i],102,a===i?paper:teal,15)))+
          tap(2,1-j,b(7,162,346,32,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],330,paper,16));
        return [art,show||v===2?test[1]:'还有 '+(2-v)+' 行没有看。','原话对该说法的态度是「'+states[answer]+'」。'+(j===order?'记录合适。':'应记为 '+good+'。')+why];
      });
      return;
    }
    return stock(row);
  }
  function stock(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===82||g===83){
      const [kind,count]=type.split(':'),[one,many]=tag.split('/'),n=+count;
      if(!one||!many||!(n>0&&n<=8))throw Error(id);
      const icon=i=>{
        if(kind==='cup')return p('M-11 -12H11L8 13H-8Z',paper,navy,2)+p('M-9 -5H9L7 11H-7Z',i%2?orange:gold);
        if(kind==='sheet')return at(-20,-18,badge('page'));
        if(kind==='child')return person(0,15,[teal,orange,navy][i%3],.83);
        if(kind==='apple')return d(0,2,13,i%2?orange:coral,red,1.5)+l(0,-9,2,-16,ink,2)+ellipse(6,-12,5,3,jade);
        if(kind==='eye')return p('M-17 0Q0 -21 17 0Q0 21 -17 0Z',paper,navy,1.6)+d(0,0,8,teal)+d(0,0,4,ink)+d(2,-3,2,paper);
        if(kind==='egg')return ellipse(0,0,12,16,'#fff4de',ochre)+ellipse(-4,-5,3,6,paper);
        if(kind==='mouse')return p('M0 5Q-15 -11 -17 11','none',ochre,2)+ellipse(3,3,13,9,'#c1b0a0',ink)+d(3,-5,6,warm,ink)+d(10,1,2,ink)+d(16,5,2,red);
        if(kind==='sheep')return r(2,n=>l(-7+15*n,6,-7+15*n,15,ink,3))+ellipse(-2,0,14,11,paper,teal)+ellipse(11,-3,7,8,navy)+d(13,-5,1.3,paper);
        if(kind==='mango')return p('M1 -12Q-18 -10 -11 9Q4 21 12 3Q15 -10 1 -12',gold,ochre,1.5)+ellipse(6,-13,7,3,teal);
        if(kind==='cake')return b(-15,-6,30,19,'#ad6b42',4)+b(-15,1,30,4,ivory,0)+b(-15,-10,30,7,warm,3)+d(0,-12,4,red);
        if(kind==='bottle')return b(-5,-16,10,6,teal,1)+b(-5,-10,10,7,paper,1,navy,1)+b(-10,-6,20,21,paper,4,navy,1)+b(-10,0,20,7,sky,0);
        if(kind==='rice')return l(1,0,14,14,navy,5)+ellipse(-5,-5,11,9,sky,navy)+ellipse(-5,-5,9,7,paper);
        if(kind==='desk')return l(-11,-3,-11,15,ochre,4)+l(11,-3,11,15,ochre,4)+b(-16,-9,32,7,'#c57e50',2);
        if(kind==='scissors')return l(-6,9,9,-14,navy,3)+l(6,9,-9,-14,navy,3)+d(0,0,2,gold)+r(2,i=>d(-7+14*i,10,6,paper,teal,3));
        if(kind==='sock')return r(2,i=>at(-11+i*14,0,b(-3,-13,8,25,navy,3)+b(-3,5,13,9,navy,3)+b(-3,-8,8,4,gold,0)));
        if(kind==='room')return b(-15,-14,30,29,ivory,2,navy,2)+b(-9,-7,12,22,teal,1)+b(6,-8,6,8,sky,1,ink)+d(0,3,1.5,gold);
        if(kind==='box')return b(-13,-13,26,26,ivory,2,navy,2)+l(0,-13,0,13,ochre,4)+l(-13,-5,13,-5,ochre,2);
        return at(-20,-19,badge(kind));
      };
      lab(id,title,model,'每格表示一个计数单位。先拖动数量，对比一份和多份时英语名词的变化。根据上面的任务摆出指定份数，再完成下方另一句。图符只作计数用。',[
        R('摆放',1,8,n===1?2:1,'份'),C('填句',opts,k%2)
      ],'核对数量',([v,j],show)=>{
        const art=bg('#e7f0ee')+em(180,22,show,s1,336,15)+
          r(8,i=>tap(0,i+1,b(8+43*i,34,42,42,paper,5)+at(29+43*i,55,i<v?icon(i):d(0,0,3,'#bbccda'))))+
          l(29,89,330,89,teal,3)+grip(29+43*(v-1),89,0,43)+fit(180,120,v+' '+(v===1?one:many),334,teal,17)+
          b(7,129,346,29,paper,5)+em(180,149,show,s2,333,15)+
          tap(1,1-j,b(7,163,346,32,show?j===order&&v===n?jade:red:navy,6)+fit(180,185,opts[j],325,paper,16));
        return [art,v===1?'看一个单位时的词形。':'看多个单位时的词形，留心不变的拼写。',(v===n?'数量合适。':'要摆 '+n+' 份。')+(j===order?'表达合适。':'选 '+good+'。')+why];
      });
      return;
    }
    return rank(row);
  }
  function rank(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===84){
      const entries=tag.split('/'),[start,pick]=type.split(':').map(Number),ordinal=i=>i+([11,12,13].includes(i%100)?'th':({1:'st',2:'nd',3:'rd'}[i%10]||'th'));
      if(entries.length!==4||!entries[pick-1])throw Error(id);
      lab(id,title,model,'上方是一段按实际顺序排好的记录，注意起始数字。移动金色标记找到指定项，对照数量与序位，再写下转述。',[
        R('标记',start,start+3,start,'位'),C('写法',opts,k%2),C('标记形式',['数字','序数'])
      ],'核对顺序',([v,j,h],show)=>{
        const art=bg('#e6efed')+em(180,20,show,s1,333,15)+
          r(4,i=>{
            const x=49+87*i,sel=start+i===v;
            return tap(0,start+i,b(x-40,30,81,59,sel?navy:paper,6)+fit(x,53,h?ordinal(start+i):String(start+i),73,sel?milk:teal,17)+fit(x,77,entries[i],74,sel?paper:ink,15));
          })+l(49,106,310,106,teal,3)+grip(49+87*(v-start),106,0,87)+
          b(7,124,346,34,paper,6)+em(180,147,show,s2,329,16)+tap(1,1-j,b(7,163,346,32,show?j===order&&v===start+pick-1?jade:red:navy,6)+fit(180,185,opts[j],325,paper,16));
        return [art,ordinal(v)+' · '+entries[v-start]+'。这一段共列出四项。',(v===start+pick-1?'定位正确。':'找到 '+ordinal(start+pick-1)+'。')+(j===order?'写法合适。':'写作 '+good+'。')+why];
      });
      return;
    }
    return habit(row);
  }
  function habit(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===85){
      const [root,third]=type.split('/'),[solo,group]=tag.split('/');
      if(!root||!third||!group)throw Error(id);
      lab(id,title,model,'点头像切换单人和多人，试着把肯定句改成否定或疑问。看哪一个词随主语变化，再把同一规律带入下方句子。',[
        C('主语',[solo,group],1),C('句式',['肯定','否定','疑问'],0),C('填空',opts,k%2)
      ],'查对变化',([a,v,j],show)=>{
        const subj=a?group:solo,aux=a?'do':'does',verb=v?aux+(v===1?' not':''):a?root:third;
        const parts=v===2?[aux[0].toUpperCase()+aux.slice(1),subj,root]:[subj,verb,v?root:''];
        const example=parts.filter(Boolean).join(' ')+' '+s1+(v===2?'?':'.');
        const art=bg('#e5f0f1')+r(2,i=>tap(0,i,b(8+175*i,6,168,47,i===a?paper:'#d2e1e9',6)+r(i+1,n=>person(36+175*i+n*21,46,n?jade:orange,.81))+fit(118+175*i,35,i?group:solo,105,navy,16)))+
          r(3,i=>tap(1,i,b(8+i*116,60,112,28,i===v?navy:paper,5)+fit(64+i*116,79,['陈述','否定','提问'][i],97,i===v?paper:ink,14)))+
          em(180,112,true,example.replace(v===2?parts[0]:verb,'~$&~'),329,16)+
          b(7,124,346,34,paper,6)+em(180,147,show,s2,329,16)+tap(2,1-j,b(7,163,346,32,show?j===order?jade:red:navy,6)+fit(180,185,opts[j],325,paper,16));
        return [art,example,(j===order?'变化正确。':'第二句填 '+good+'。')+why];
      });
      return;
    }
    return background(row);
  }
  function background(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===86){
      const spans=type.split('/'),acts=tag.split('/'),focus=Number(type[3]);
      if(acts.length!==2||spans.some(s=>!/^\d\d$/.test(s)||s[0]>s[1]||s[1]>'6'))throw Error(id);
      lab(id,title,model,'色带表示一段动作，单点表示短事件。每格只表示先后。把指针移到下行的开始处，再检查上行当时是否正在进行。注意记录片段的终点未必就是动作完成的时刻。',[
        R('时刻',0,6,1,'格'),C('叙述',opts,k%2),C('读记录',['上行','下行'],0)
      ],'核对先后',([v,j,a],show)=>{
        const x=t=>110+t*36,hit=spans.map(([p,q])=>p<=v&&v<=q);
        const art=bg('#e3eef2')+r(7,i=>tap(0,i,b(x(i)-15,4,30,88,'transparent',1)+fit(x(i),17,String(i),24,ink,12)))+
          r(2,i=>{
            const [s,u]=spans[i],c=i?navy:teal,y=39+36*i;
            return tap(2,i,b(6,y-16,348,32,a===i?paper:'#f3f7f6',5)+fit(51,y+5,acts[i],82,hit[i]?c:ink,14)+
              l(x(0),y,x(6),y,'#c2d2e1',2)+r(7,k=>d(x(k),y,2,navy))+l(x(+s),y,x(+u),y,c,10)+
              d(x(+s),y,7,c)+d(x(+u),y,7,c)+(hit[i]?d(x(v),y,5,milk,ochre):''));
          })+l(x(v),20,x(v),95,ochre,1.5,'3 3')+l(x(0),104,x(6),104,navy,2)+grip(x(v),104,0,36)+
          tap(2,1-a,b(7,122,346,35,paper,6)+em(180,145,show,notes[a],326,15))+
          tap(1,1-j,b(7,163,346,32,show?j===order&&v===focus?jade:red:navy,6)+fit(180,185,opts[j],325,paper,16));
        return [art,'第 '+v+' 格 · '+(acts.filter((_,i)=>hit[i]).join('、')||'两行都没有记录')+'。',(v===focus?'找到下行开始时刻。':'看第 '+focus+' 格。')+(j===order?'表达吻合。':'选 '+good+'。')+why];
      });
      return;
    }
    return family(row);
  }
  function family(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===87){
      // A fictional family. Only the nine named people are shown.
      const members=['Mae','Roy','Uma','Ted','Joe','Lia','Eli','Kit','Zoe'],spots=[[128,19],[232,19],[102,65],[37,65],[266,65],[329,65],[54,112],[135,112],[294,112]];
      const [from,to]=type.split('').map(Number),paths=[[0,1],[0,2],[0,4],[1,2],[1,4],[2,3],[4,5],[2,6],[3,6],[2,7],[3,7],[4,8],[5,8]];
      if(!members[to]||!members[from])throw Error(id);
      function trace(a,b){
        const todo=[[a]],seen=new Set([a]);
        while(todo.length){
          const path=todo.shift(),last=path.at(-1);
          if(last===b)return path;
          for(const [u,v] of paths)if(u===last||v===last){
            const n=u===last?v:u;
            if(!seen.has(n)){seen.add(n);todo.push([...path,n])}
          }
        }
      }
      lab(id,title,model,'这是同一个虚构家庭。顶端两人是 Uma 和 Joe 的父母。横向短线连伴侣，分叉线连下代。以深蓝姓名为起点，点名找出「'+tag+'」。还要结合下方两条话，核对所说的人数、称呼或事实。',[
        C('指向',members,from),C('线索',['第一句','第二句'],0),C('转述',opts,k%2)
      ],'核对亲属',([a,u,j],show)=>{
        const mark=trace(from,a),art=bg('#e3efeb')+
          p('M128 19H232M180 19V40H102V65H37M180 40H266V65H329M70 65V88H54V112M70 88H135V112M298 65V112','none',navy,2)+
          r(members.length,i=>{
            const [x,y]=spots[i],active=mark.includes(i),c=i===from?navy:i===a?ochre:active?teal:paper;
            return tap(0,i,b(x-28,y-14,56,28,c,7,active?c:'#97b9c2',1.3)+fit(x,y+5,members[i],51,active?paper:ink,15));
          })+tap(1,1-u,b(6,131,348,29,paper,6)+em(180,151,show,notes[u],330,15))+
          tap(2,1-j,b(7,164,346,31,show?j===order&&a===to?jade:red:navy,6)+fit(180,185,opts[j],325,paper,16));
        return [art,'从 '+members[from]+' 查到 '+members[a]+'。'+(a===from?'试着点另一个姓名。':'点线索切换两句。'),(a===to?'找到了 '+members[to]+'。':'请找 '+members[to]+'。')+(j===order?'记录合适。':'选 '+good+'。')+why];
      });
      return;
    }
    return verse(row);
  }
  function verse(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===88){
      const words=tag.split('/'),target=Number(type)-1;
      if(!words[target]||words.length!==3)throw Error(id);
      lab(id,title,model,'上面是另写的英语短诗片段。拉动遮片，看看少了哪一句会让解释失去依据。点选下方一张批注卡，把两处细节联系起来，再选有依据的理解。',[
        C('遮片',['全部看','遮上句','遮下句'],0),R('批注',1,3,k%3+1,'号'),C('理解',opts,k%2)
      ],'对读诗句',([a,u,j],show)=>{
        const art=bg('#e4eae3')+b(7,6,346,71,'#fffaf1',6)+r(2,i=>
          tap(0,a===i+1?0:i+1,b(12,10+31*i,336,31,i+1===a&&!show?navy:'transparent',4)+
            (a===i+1&&!show?fit(180,30+31*i,'点此揭开',300,paper,14):em(180,31+31*i,show,notes[i],324,16))))+
          r(3,i=>tap(1,i+1,b(8+116*i,87,112,32,u===i+1?show?i===target?jade:red:navy:paper,5)+
            fit(64+116*i,108,words[i],105,u===i+1?paper:ink,15)))+
          l(64,139,296,139,teal,3)+grip(64+116*(u-1),139,1,116)+
          tap(2,1-j,b(7,159,346,34,show?j===order?jade:red:navy,6)+fit(180,182,opts[j],328,paper,16));
        return [art,'用「'+words[u-1]+'」批注'+(a&&!show?a===1?'下面一句。':'上面一句。':'两句之间的联系。'),(u-1===target?'批注有据。':'试着用「'+words[target]+'」重读。')+(j===order?'解释吻合。':'选择 '+good+'。')+why];
      });
      return;
    }
    return politeness(row);
  }
  function politeness(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===89){
      const locations=tag.split('/'),reply=+type-1;
      if(!locations[reply]||locations.length!==2)throw Error(id);
      lab(id,title,model,'上面有两张情境卡。点卡读出当时的原话，再换一句回应，移动传递标记把话送到匹配的情境。既要合乎礼貌，也要说对场合。',[
        C('情境',locations,0),C('回应',opts,k%2),R('送往',1,2,1,'号')
      ],'核对场合',([a,j,v],show)=>{
        const art=bg('#e7efef')+r(2,i=>tap(0,i,b(7+176*i,6,170,48,a===i?paper:'#cfdce3',7)+person(32+i*176,48,i?orange:jade,.91)+fit(108+i*176,35,(i+1)+' · '+locations[i],115,ink,14)))+
          tap(0,1-a,b(7,61,346,32,paper,6)+em(180,82,show,notes[a],325,16))+
          l(92,122,268,122,teal,2)+grip(92+(v-1)*176,122,2,176)+
          p('M'+(82+(v-1)*176)+' 148l10 -11l10 11',navy)+
          tap(1,1-j,b(7,147,346,44,show?j===order&&reply===v-1?jade:red:navy,6)+fit(180,175,opts[j],328,paper,16));
        return [art,'正在看「'+locations[a]+'」，回应将送到「'+locations[v-1]+'」。',(v-1===reply?'情境找对了。':'把话送到「'+locations[reply]+'」。')+(j===order?'回应合适。':'改成 '+good+'。')+why];
      });
      return;
    }
    return figurative(row);
  }
  function figurative(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===90){
      const [left,real,other]=tag.split('/'),match=Number(type)-1;
      if(!other||![0,1].includes(match))throw Error(id);
      const pair=match?[other,real]:[real,other];
      lab(id,title,model,'上面是形象的说法和一条事实。先遮住一句，尝试按字面理解。再读全两句，把左边的形象连到右边的实际所指，检查下方解释。',[
        C('材料',['两句','只看形象','只看事实'],0),R('连到',1,2,1,'号'),C('解释',opts,k%2)
      ],'核对比喻',([a,v,j],show)=>{
        const art=bg('#e0ece7')+r(2,i=>{
          const hide=a!==0&&a!==i+1&&!show;
          return tap(0,a?0:2-i,b(6,6+i*32,348,29,hide?'#c3d6d5':paper,5)+(hide?fit(180,26+32*i,'点此展开',325,navy,14):em(180,26+32*i,show,notes[i],327,15)));
        })+l(122,113,240,92+42*(v-1),teal,3)+b(9,93,115,40,navy,7)+fit(66,119,left,103,paper,15)+
          r(2,i=>tap(1,i+1,b(235,75+42*i,118,34,v===i+1?show?match===i?jade:red:navy:paper,6)+fit(294,98+42*i,(i+1)+' · '+pair[i],111,i===v-1?paper:ink,14)))+
          l(153,144,211,144,teal,2)+grip(153+58*(v-1),144,1,58)+tap(2,1-j,b(7,163,346,32,show?j===order?jade:red:navy,6)+fit(180,185,opts[j],326,paper,16));
        return [art,left+' → '+pair[v-1]+'。',(v-1===match?'所指相符。':'连到「'+real+'」。')+(j===order?'解释吻合。':'应选 '+good+'。')+why];
      });
      return;
    }
    throw Error('Unknown activity '+id);
  }

  [
    ["english.sh8-wildlife-build-an-english-biography-timeline-with-age-year-and-relative-date-fields", "给英语人物时间表分别标注年龄、年份和相对先后", "68-0", "2", "Ari/2015/两年后/后来", "Ari was ~ten in 2015~./She won ~two years later~./Her work was shown ~later~.", "获奖年份", "She won in 2017.", "The show was in 2017.", "获奖时间可从 2015 加两年得到。展览只知道更晚，没有确切年份。"],
    ["english.fltrp-seven-lower-distinct-dream-depart", "区分英语传记中的旅行梦想和真正启程", "68-1", "3", "Bo/心愿/准备/启程", "He ~dreamed~ of sailing at ten./He ~bought a map~ at twelve./He ~set sail~ at fifteen.", "真正出发", "He left at fifteen.", "He sailed at ten.", "梦想和准备不能代替启程。set sail 标志真正出发。"],
    ["english.fltrp-wusi-seven-upper-distinct-writer-timeline", "在英文作家经历中辨别持续创作和一次出版", "68-2", "3", "Kim/起笔/持续创作/发表", "Kim began ~in 2010~./She wrote ~for four years~./Her book ~came out in 2015~.", "出版信息", "It came out in 2015.", "It took one year to write.", "came out 说明出版，for four years 才是持续创作的时长。"],
    ["english.fltrp-wusi-eight-upper-distinct-profile-source", "为英语艺术家简介匹配可核实的展览和教育资料", "68-3", "1", "Lee/学校记录/展览海报/观众评语", "Lee ~studied art~ in York./Her first ~show~ was in Bath./A visitor ~loved~ it.", "学习地点", "She trained in York.", "She studied in Bath.", "上学和办展是两个不同事实，应按学校记录写学习地点。"],
    ["english.good-read-attach-writing-and-award-dates-to-the-right-book-report-claims", "在英语读书报告中把创作时间和获奖时间对应到不同事实", "68-4", "3", "Sam/动笔/完成/获奖", "Sam ~started~ in 2016./He ~finished~ in 2018./He ~won a prize~ in 2020.", "获奖时间", "The prize came in 2020.", "The prize came in 2018.", "完成作品和获奖不能合成同一年。won a prize 才是获奖线索。"],
    ["english.yilin-eight-lower-practice-writer-timeline", "核对英语作家简介中的生卒年份与作品发表时间", "68-5", "2", "May/生年/作品/卒年", "May was ~born~ in 1930./Her first novel ~appeared~ in 1958./She ~died~ in 2001.", "发表年份", "It appeared in 1958.", "It appeared in 2001.", "识别 appeared，避免把生卒年份当成出版时间。"],
    ["english.bnu-nine-upper-preserve-by-and-before-on-a-biography-line", "概括英文音乐家小传时保留 by、before 与 at 的年龄界限", "68-6", "1", "Ray/截至/早于/当时", "~By ten~ he could play the piano./He moved ~before twelve~./~At fifteen~ he gave a concert.", "能力年龄上限", "He could play by ten.", "He first played at ten.", "by ten 只给出最晚界限，不能知道准确起步年龄。before 和 at 的范围也不同。"],
    ["english.fltrp-nine-upper-distinct-growing-view", "在英文传记阅读图中用新材料解释认识为何加深", "68-7", "2", "Jan/初读/新材料/评价", "Jan ~built a boat~./She ~taught neighbours~ to build one./Her work was ~useful~.", "认识如何加深", "She shared her skill.", "She worked alone.", "新材料写到了传授手艺，因此认识超出她会造船这一点。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-breakthrough", "给英文发明小传选出首次成功的时间证据", "68-8", "2", "Ben/初试/突破/量产", "His ~first test failed~./It ~first worked~ in May./He made ten more in June.", "第一次成功", "Success came in May.", "June was the first success.", "first worked 是首次成功的明确信号，批量制作发生在之后。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-impact", "用英文传记中的具体行动说明科学家的影响", "68-9", "3", "Sue/观察/分享/影响", "Sue ~mapped~ the night sky./She ~shared~ her chart./Children ~used it~ to find stars.", "实际影响", "Children used her chart.", "Nobody used the chart.", "分享是行动，孩子们用它找星星是具体结果。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-milestones", "从英文航天员传记中找出目标、准备与入选节点", "68-10", "3", "Tom/目标/训练/选拔", "He ~hoped~ to fly into space./He ~trained~ for five years./He was ~chosen~ in 2019.", "入选节点", "He was selected in 2019.", "He flew in 2019.", "入选有明文证据。入选年份并不自动等于执行任务年份。"],
    ["english.sh9-great-keep-a-later-honour-separate-from-the-person-s-earlier-achievement", "读英语人物图解时区分本人所做与后来纪念", "68-11", "2", "Mia/本人工作/后来纪念/当代参观", "Mia ~designed~ a park./The town ~named a path after her~./We ~visited~ it today.", "纪念方式", "A path bears her name.", "She named her own path.", "named after 明确被纪念者，实施命名的是小镇。"],
    ["english.sh9-great-plan-a-profile-with-separate-background-achievement-and-opinion-fields", "把英语人物写作材料分为背景、成果和他人评价", "68-12", "3", "Jo/背景/成果/他人评价", "Jo ~grew up~ near the sea./She ~built~ a lighthouse./Sailors ~called it a great help~.", "谁肯定了作品", "The sailors praised it.", "Jo praised herself.", "评价由 sailors 作出，作品事实和人物背景要另外记录。"],
    ["english.sh9-great-sort-a-dated-biography-note-apart-from-the-episode-it-contextualises", "读英语人物故事时区分轶事正文与旁注的出版信息", "68-13", "3", "Ann/故事开头/故事结尾/出版旁注", "Ann ~lost~ her notes./A child ~found~ them./This story was ~printed~ in 1980.", "旁注的年份", "The story appeared in 1980.", "Ann lost the notes in 1980.", "旁注记录发表时间，故事发生的年份没有给出。"],
    ["english.sh9-great-use-an-action-and-its-social-effect-to-answer-an-opening-objective", "按英语开篇目标用行动和社会影响介绍人物", "68-14", "2", "Pam/目标/行动/效果", "Pam ~wanted~ a reading room./She ~collected books~./More children ~came to read~.", "为目标做了什么", "She gathered books.", "She only talked about books.", "目标、行动和影响要分开。收集图书才是人物采取的做法。"],
    ["english.sh9-great-write-an-english-profile-milestone-and-its-documented-continuing-impact", "在英语人物稿中标注里程碑和有依据的持续影响", "68-15", "3", "Ed/起点/里程碑/后续", "Ed ~began~ in 1995./A bridge ~opened~ in 2000./People ~still use it~ today.", "持续的作用", "The bridge is still used.", "The bridge is closed.", "opened 给出通桥节点，still use 说明作用延续到现在。"],
    ["english.sh9-ideas-build-a-poster-claim-from-a-sourced-person-problem-and-limited-effect", "按英语海报任务用可核资料连接人物、创意与影响", "68-16", "2", "Bo/人物/创意/影响", "Bo was a ~designer~./He ~put handles on both sides~./Two people could ~carry it~.", "设计改变了什么", "He added two handles.", "He removed all handles.", "海报的创意栏应写双侧手柄，后续两人合搬属于影响。"],
    ["english.yilin-nine-upper-distinct-artist-profile-fields", "把英文作曲家资料分到学习经历、风格和作品栏", "68-17", "1", "Lou/学习/风格/作品", "Lou ~studied~ in Leeds./Her style was ~gentle~./She wrote a piece called ~Rain~.", "学习经历", "She studied in Leeds.", "She wrote a book on Leeds.", "学习地点、风格形容词和作品名称分别由不同记录支持。"],
    ["english.yilin-nine-upper-distinct-artist-two-roles", "为英文艺术家简介的双重身份各找一项作品依据", "68-18", "2", "Amy/画作/文字/访谈", "She ~painted~ a forest./She ~wrote a story~ about it./I ~enjoy both~, she said.", "作家身份", "She also wrote stories.", "She only painted.", "写故事直接支持文字创作者身份，不能单凭她画过森林来推断。"],
    ["english.yilin-nine-upper-distinct-author-impact", "从英文传记中区分作品的出版信息与读者影响", "68-19", "3", "Pat/创作/出版/来信", "Pat ~finished~ a story in May./It ~appeared~ in July./Readers ~began keeping diaries~.", "对读者的影响", "Readers began to write.", "Readers published the book.", "来信具体写到开始记日记。七月是作品发表的时间。"],
    ["english.yilin-nine-upper-distinct-biography-mindmap", "将英文传记中的信念和成果放入不同导图分支", "68-20", "1", "Jay/信念/过程/成果", "~Everyone can learn~, he said./He ~held classes~./Thirty people ~finished~.", "人物信念", "All people can learn.", "Thirty is the limit.", "直接引语陈述信念。三十人完成学习是成果，并没有规定人数上限。"]
  ].forEach(install);
  [
    ["english.beijing-three-upper-switch-from-counting-to-sharing-one", "从询问文具数量转到礼貌请求其中一件", "69-0", "0", "Lee/Jo", "Jo 有三支铅笔/Lee 想借一支", "May I _?/I demand to _.", "borrow one", "take all three", "知道数量后仍须征得同意，请求中的 one 保留只借一支的意思。"],
    ["english.fltrp-seven-lower-distinct-clarification", "在英语交流中礼貌请求解释不懂的内容", "69-1", "1", "Bo/Ms Lu", "没听明白最后一步/请老师再解释", "You must _./Could you _?", "explain the last step", "skip the last step", "指出具体没听明白的部分，礼貌请求解释。跳过并不解决理解困难。"],
    ["english.sflep-eight-lower-ask-for-approval-without-announcing-a-decision", "把英语志愿活动的多项打算收束为一项正式许可请求", "69-2", "0", "Kim/Team lead", "有多个志愿服务打算/只申请周六值班", "May I _?/I will definitely _.", "help on Saturday", "lead every event", "申请尚未获批。May I 只提出一项具体许可请求。"],
    ["english.pep5b11-dialog-p63", "在多人展示中把请求与回应配对", "69-3", "1", "Amy/Team B", "看到乙组展示/先问能否加入", "I insist I will _./Could I _?", "join your group", "replace your group", "加入和取代不同。听到同意之后才能把加入当成已确认。"],
    ["english.address-one-classmate-with-a-polite-english-request", "用英语礼貌地向同伴提出一项指定行动", "69-4", "0", "Leo/Mia", "小组图上还缺标题/请同伴补上", "Could you _?/You must _.", "add the title", "erase the title", "保留原来要补标题的动作，换成面向同伴的礼貌问句。"],
    ["english.borrow-learning-item-and-respond", "在课堂情境中请求借用具体学习物品", "69-5", "0", "Rae/Bo", "正要画直线，手边没尺/向同桌借用", "May I _?/I have decided to _.", "borrow your ruler", "take your notebook", "先说明希望借哪件物品，借直尺对应画线需要。"],
    ["english.pep-three-lower-distinct-borrow-reply", "在英文借用文具对话中识别请求和递物的回应", "69-6", "1", "Sam/Pat", "Pat 回应 Sure/还原借橡皮的请求", "I demand to _./Can I _?", "borrow the eraser", "throw it away", "Can I borrow 对应征求许可，Sure 表示同意，递物是接下来的动作。"],
    ["english.beijing-four-upper-keep-the-job-in-a-polite-request", "把值日命令改成保留原任务的英语请求", "69-7", "0", "Mo/Lee", "把 Clean the board 改成请求/保留擦黑板任务", "Would you please _?/You have to _.", "clean the board", "open the door", "改语气时不能把原任务换掉。please 和问句让请求更委婉。"],
    ["english.community-request-describe-item-and-place", "向社区服务人员说清请求、物品与最后看见的地点", "69-8", "1", "Jay/Desk staff", "寻找最后在门口见到的红书包/请求查找", "You must _./Could you _?", "check the gate for my red bag", "buy me a new bag", "具体说明红色包和最后看到它的地点，有助于服务人员查找。"],
    ["english.jieli6b-way-p7", "把够不到物品的困难转成求助问句", "69-9", "0", "Eva/Tom", "帽子在高处，自己够不到/请同伴帮忙", "Could you _?/I order you to _.", "get my hat", "hide my hat", "先明确取帽子的需求，再向够得到的人提出请求。"],
    ["english.fltrp-seven-upper-distinct-permission-use", "在英语植物材料活动中辨认请求许可和回应", "69-10", "0", "Jo/Teacher", "自然课先征求允许/想看一下落叶", "May I _?/I will just _.", "look at this leaf", "take every plant", "问是否能观察一片叶子，与直接说自己将怎么做，语气和权限不同。"],
    ["english.she54-seven-lower-distinct-polite-animal-appeal", "以动物口吻在英文信中委婉地说明困境并提出请求", "69-11", "1", "Bird/Visitors", "从小鸟的角度写信/巢边需要安静", "You must _./Would you please _?", "keep your voices down", "come closer and shout", "说明巢边困境，再委婉邀请访客降低说话音量。"],
    ["english.conversation-register-and-role-evidence", "用英语称呼与措辞推断对话关系", "69-12", "1", "Ben/Mr Yu", "在办公室向余老师求助/选得体称呼和请求", "Hey, _!/Mr Yu, could you _?", "check this form", "ignore this form", "称呼和措辞一起体现师生情境，真正的任务是核对表格。"],
    ["english.fltrp-eight-lower-distinct-colour-problem", "从英语故事请求中找出具体物品与使用需求", "69-13", "0", "Lin/Max", "纸张已有，还缺夹纸的东西/请递一件工具", "Could you _?/I demand that you _.", "pass me a clip", "bring more paper", "从用途判断还缺 clip，请求再送纸不能解决夹纸的需要。"],
    ["english.health-dialogue-report-onset-change-and-source", "在模拟英语求助对话中清楚描述开始时间和已知变化", "69-14", "1", "Bo/Staff", "屏幕从九点起变暗/报告可观察的变化", "You must _./Could you _?", "check the dim screen", "replace the entire desk", "说明何时开始变暗，不凭现象断定已经损坏。"],
    ["english.pep-eight-upper-distinct-guest-request-purpose", "根据英文家庭准备清单选出与来客需要相符的请求", "69-15", "0", "May/Brother", "客人要来了，座位不足/一起搬椅子", "Could you _?/You must _.", "help me move chairs", "take the seats away", "help me 明确是共同完成，根据来客的需要应增加座位。"],
    ["english.she-eight-lower-distinct-advice-call", "在英语求助电话里把同伴烦恼说成具体事件和请求", "69-16", "1", "Ada/Teacher", "课间同伴不再一起玩/想听沟通建议", "I demand you _./Could you _?", "suggest how to talk to them", "punish them now", "陈述可见的变化后询问沟通方法，不对同伴的动机作无依据判断。"],
    ["english.trace-a-digital-product-complaint-to-a-checkable-next-step", "把英语数字产品的故障记录转成可核查的客服请求", "69-17", "0", "Jo/Support", "两段录音都只有右声道有声/请客服核查", "Could you _?/You have to _.", "check the left channel", "delete both files", "可重复的现象是左声道无声，先核查相应问题。"],
    ["english.sh9-better-me-state-a-difficulty-and-request-help-in-the-same-opening", "用英文开场同时交代具体困难与希望获得的协助", "69-18", "0", "Bo/Kit", "看不清第三行的字迹/请同桌读出", "Would you _?/You are ordered to _.", "read line three", "rewrite the whole book", "求助指向具体的一行，避免把问题扩大为整本书。"]
  ].forEach(install);
  [
    ["english.allowance-ledger-distinguish-balance-from-flow", "从英语零用钱账本读出收入、支出和余额", "70-0", "cash", "本日余额/25/0/8/午餐", "I had 20 and ~earned 5~.", "I ~spent 8~ on lunch.", "17 left", "33 left", "先把收入加到原有的二十元上，午餐是支出，应从二十五元中扣掉。"],
    ["english.make-an-english-shopping-plan-that-fits-needs-and-budget", "用英语清单按实际需要及预算安排购物", "70-1", "cash", "购物清单/20/4/12/两支笔", "I spent ~4~ on a ruler.", "I need ~two pens at 6 each~.", "Enough for two pens", "Only one pen fits", "each 是单价，先乘以二，再检查还够不够付。"],
    ["english.explain-how-money-is-set-aside-by-purpose", "读英语零用钱故事时按花用、分享和储存归类", "70-2", "cash", "零用钱/20/8/5/分享", "I ~spent 8~ and ~shared 5~.", "I kept the rest ~for later~.", "Save 7", "Save 12", "花用和分享分别占用金额，未分配的七元才是剩下可存的部分。"],
    ["english.pep-six-upper-original-agreed-first", "按 first 和 can wait 找出先付的项目", "70-3", "cash", "本次优先/14/0/8/地图", "Buy the ~map first~. It costs 8.", "The game ~can wait~.", "Buy the map now", "Buy the game first", "first 标出优先项，can wait 表示可以推迟。不能把未付款的游戏提前扣掉。"],
    ["english.pep-six-upper-original-balance-after-plan", "按计划表算出指定支出后的余额", "70-4", "cash", "指定支出/20/0/8/文具", "I had ~20~.", "The pencil case ~cost 8~.", "12 left", "8 left", "八元是花掉的金额，二十减八得到十二元的余额。"],
    ["english.pep-six-upper-original-money-uses", "读懂把零用钱分成几份的用途说明", "70-5", "share", "零花钱分份/40/30/10/储蓄", "I spent 30 and ~saved 10~.", "The savings are for ~next month~.", "A quarter saved", "Half saved", "四十元中有十元留到下月。储蓄也占用预算，没有未分配款。"],
    ["english.spending-plan-protect-needed-cost-and-reserve", "按题设的必需支出和保留金额评估英语消费计划", "70-6", "cash", "还能花多少/30/12/10/保留", "Pay ~12~ for a notebook.", "Keep ~10~ for the trip.", "8 available", "18 available", "先扣十二元，再预留十元。十八元是付完本子后手上有的总额。"],
    ["english.fltrp-wusi-seven-upper-distinct-budget-balance", "读英文每周预算表找出漏算的支出与结余", "70-7", "cash", "周预算/25/15/4/会费", "Books and buses cost ~15~.", "Club fees are ~4 more~.", "6 left", "10 left", "会费原先漏记。已用总数应是十九元，另有六元未用。"],
    ["english.kepu8-lower-estimate-time-to-repay", "结合英语零花钱对话推断还清借款所需时间", "70-8", "cash", "多久还清/12/0/4/每周还款", "I owe ~12~.", "I can pay back ~4 a week~.", "Three weeks", "Four weeks", "上方总额表示待还金额。每周还四元，十二除以四需三周。"],
    ["english.kepu8-lower-trace-origin-and-destination-of-money", "按英语单元主问题追踪款项的来源与去向", "70-9", "cash", "收入与去向/15/0/6/书本", "I ~earned 15~ helping at home.", "I ~paid 6~ for a book.", "9 remains", "21 remains", "earned 是来源，paid 表示付出，不能同向相加。"],
    ["english.kepu8-money-update-budget-cost-and-balance-after-replacing-one-entry", "更正英文预算的一项开支后，同时更新总支出和结余", "70-10", "cash", "修正支出/50/28/5/打印", "Printing was ~10~, now 5.", "Other costs stay at ~28~.", "Spend 33, keep 17", "Spend 38, keep 12", "打印费下降五元，总支出减五的同时余额要加五。"],
    ["english.separate-cash-on-hand-from-money-promised-for-repayment", "读英文收支便条时预留已承诺的还款", "70-11", "cash", "兑现还款/20/5/7/还款", "Lunch ~cost 5~.", "I ~promised to repay 7~ today.", "8 can be used", "15 can be used", "尚未交出去的还款也已经有了承诺，不能再纳入自由支出。"],
    ["english.she-eight-lower-distinct-hidden-cost", "读英语免费活动说明时找出没有向访客收取的成本", "70-12", "cash", "访客账本/12/4/0/试吃", "The ticket ~costs 4~.", "Fruit samples are ~free~.", "Visitors pay 4", "Visitors pay for fruit", "从访客角度免费试吃为零，店方购入水果仍可能花钱。"],
    ["english.she-eight-lower-distinct-money-purpose", "从英语零用钱计划辨认花用、储蓄和捐赠", "70-13", "share", "用途分类/40/20/8/捐赠", "I spent 20 and ~gave 8 to charity~.", "The rest goes to ~savings~.", "Save 12", "Give away 12", "捐赠的八元占总额的五分之一。另有十二元尚未分配，可放进储蓄栏。"],
    ["english.fltrp-nine-upper-distinct-pocket-post", "根据英文支出表给零用钱求助帖配上有数字依据的建议", "70-14", "cash", "建议帖/7/3/4/本子", "I have 7. The bus ~costs 3~.", "The notebook ~costs 4~.", "It fits exactly", "I need 3 more", "七元扣三元后恰好够买四元的本子，建议要依据余量。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-package", "核对英语旅行社文字稿里行程包含与另收费的项目", "70-15", "cash", "另付费用/50/35/5/周六早餐", "The tour ~includes two nights~.", "Only Friday breakfast is free. Sat: ~5~.", "Pay 5 more", "Both meals free", "住宿已包括，早餐优惠限周五，不能把周六也记成免费。"],
    ["english.saving-payment-purpose", "按用途摘录英语短文中的储蓄和付款方式", "70-16", "cash", "付款与储蓄/30/10/6/另存", "I ~paid 10 by card~.", "I will ~keep 6 for later~.", "Save 6", "Save 10", "by card 说明付款方式，keep for later 才表示留存的六元。"],
    ["english.sflep-nine-upper-caption-last-years-pie-chart-before-writing-a-budget-target", "为英文收支扇形图写清实际份额和另列的预算目标", "70-17", "share", "实际与目标/40/0/10/实际储蓄", "Last week I ~saved 10 out of 40~.", "My target was ~half~.", "Actual share 25%", "Actual share 50%", "按实际数据计算是四分之一，目标一半要单独说明。"]
  ].forEach(install);
  [
    ["english.fltrp-wusi-seven-lower-distinct-along-or-through", "用英语 along 和 through 区分沿线移动与穿过区域", "71-0", "gate2", "从区域内部通过/沿外沿/穿过内部", "Go ~through~ the tunnel.", "Meet me ~on the other side~.", "Through the tunnel", "Along the outside", "through 要进入内部再出来。沿边走是沿线移动。"],
    ["english.describe-zoo-locations-using-a-landmark", "用参照物描述动物的位置", "71-1", "stone", "小猫和石头/躲在后面/在旁边", "Where is the cat?", "It is ~behind the rock~.", "Behind the rock", "Next to the rock", "参照物是石头。躲在石头后面时，猫身会有一部分被挡住。"],
    ["english.fltrp-eight-upper-distinct-opposite-seat", "借英语词表核对 opposite 在位置描述中的参照物", "71-2", "opp", "黄点相对蓝馆/隔街相对/同侧相邻", "The bank is ~opposite~ the hall.", "A road ~lies between~ them.", "Across the road", "On the same side", "以蓝馆为参照，opposite 对应隔街相对。next to 是同侧相邻。"],
    ["english.bj-three-lower-show-the-change-after-tidying", "用整理前后的英文位置说明补出收纳动作", "71-3", "box", "整理后的书/盒内/盒下", "It was ~under~ the box.", "Now put it ~in~ the box.", "In the box now", "Under the box now", "第一句是原处，第二句给收纳目标。书要从盒下移到盒内。"],
    ["english.community-directions-cross-past-across-and-along", "用英语路线词说明沿路走、经过或穿到另一侧", "71-4", "street2", "到对面/沿街走/走到对面", "Walk ~across~ the street.", "Stop on the ~other side~.", "Across the street", "Along the street", "across 表示到街道另一边，不沿着原来一侧前进。"],
    ["english.explain-animal-or-seed-movement-from-details-in-an-english-text", "从英语自然短文说明动物或种子由什么带到哪里", "71-5", "seed", "种子去向/从树到花盆/从花盆到树", "Wind carries the seed ~from A~.", "It lands ~in pot B~.", "Wind takes it to B", "Wind takes it to A", "wind 是搬运者，from 指起点，lands in 指最后落到的地方。"],
    ["english.jieli5b-room-reconstruct-a-text-map-by-checking-the-reference-after-a-preposition", "按图卡填 on 或 beside，并保留被参照的物件", "71-6", "shelf2", "书和桌子/在上面/在旁边", "The book is ~beside~ the table.", "It isn't ~on~ the table.", "Beside the table", "On the table", "beside 说明位于旁边，on 则表示放在桌面上。"],
    ["english.pep-six-upper-original-goes-around", "读清 goes around 前后两个天体的关系", "71-7", "earth", "谁绕谁/小球绕蓝球/蓝球绕小球", "The ~Moon~ goes around Earth.", "Earth is the ~blue~ one.", "The Moon moves around Earth", "Earth moves around the Moon", "句首 Moon 是绕行者。此处用地球作参照，轨道和大小不按真实比例。"],
    ["english.pep-six-upper-original-model-action", "用英语区分模型的原地旋转和绕行", "71-8", "wheel", "原地转动/中心不动/中心绕行", "The disc ~turns in place~.", "Its centre ~stays here~.", "It spins in place", "It travels around a point", "看圆心是否移动。原地转动时方向标转了一圈，中心仍留在原处。"],
    ["english.fltrp-seven-lower-distinct-food-route", "按英文食物小传中的来源和去向复原传播路线", "71-9", "trip", "食物的传播/甲地到乙地/乙地到甲地", "It came ~from town A~.", "People brought it ~to B~.", "From A to B", "From B to A", "from 和 to 分别标来源和目的地。图示为虚构地点。"],
    ["english.fltrp-seven-upper-distinct-plant-label", "依据英文植物示意图的相对位置区分叶、茎和根", "71-10", "root", "指向根/土下/土上", "Find the ~roots~.", "They grow ~below~ the soil surface.", "Below the surface", "Above the leaves", "示意图的叶片在上，绿色的茎向下接到土层里的根。"],
    ["english.pep-seven-upper-distinct-landmark-swap", "从英语地点说明反推相对位置", "71-11", "bank2", "相对位置/左方/右方", "The hall is ~left of~ the shop.", "The hall has a ~yellow~ wall.", "Shop on the right", "Shop on the left", "如果礼堂在店铺左边，换成礼堂作参照，店铺就在右边。"],
    ["english.yilin-seven-lower-distinct-direction-suffix", "用英文词表识别朝向与静态地点描述", "71-12", "towards", "现在的位置/已经在门口/正在去门口", "I am ~at~ the gate ~now~.", "I'll wait here.", "Already at the gate", "Still on the way", "at 配合 now 表示已经在门口。towards 强调移动方向。"],
    ["english.yilin-seven-lower-distinct-inside-outside", "用英文方位介词表判断边界内外与邻近", "71-13", "inside2", "边界/盒内/盒外旁边", "Look ~beside~ the box.", "The book isn't ~inside~.", "Outside but near", "Inside the box", "beside 要在边界外并且相邻。仅说 outside 没有说明远近。"],
    ["english.yilin-seven-lower-distinct-retell-motion", "在英语探险故事复述中选择描述路径的介词", "71-14", "pass", "跑过门口/跑过外侧/穿进通道", "They ran ~past~ the gate.", "They ~didn't go in~.", "Past the gate", "Through the gate", "past 表示由旁边经过，第二句进一步排除了进门。"],
    ["english.link-an-english-headwaters-label-to-downstream-flow", "用英文标出河源及其与下游的联系", "71-15", "river", "源头与下游/源头往下游/逆流而上", "The river ~starts in the hills~.", "Follow it ~downstream~.", "From the hills down", "From the plain up", "从山地源头往下游走。headwaters 可表示源头水系。"],
    ["english.fltrp-wusi-nine-distinct-desert-route", "从英文绿洲说明复原山地水源到农田的地下路径", "71-16", "water", "水从山地到田地/经地下/从空中越过", "Water flows ~under the ground~.", "It reaches ~the fields~.", "An underground channel", "An overhead route", "under the ground 指地下水道。示意图上方为地表，蓝线表示水的路径。"]
  ].forEach(install);
  [
    ["english.sh8-appendix-plot-separate-discovery-from-outcome", "把故事的转折与已经发生的结果分开", "72-0", "倒下/找到卡扣/站稳", "模型/改变局面的动作", "The stand fell./We ~found a clip~./It stood up at last.", "2", "The clip changed things.", "Standing up was the cause.", "找到卡扣是转折，模型站稳才是结果。"],
    ["english.beijing-six-upper-explain-why-a-race-order-changed", "用英文生肖故事中的转折解释先后名次的变化", "72-1", "途中/冲刺/终点", "赛跑/决定名次的证据", "Hare was ~ahead~./Ox ran past Hare./Ox ~finished first~.", "3", "Ox won this race.", "Hare won at the start.", "本段是另编的动物赛跑。途中位置可能改变，要用终点记录判断名次。"],
    ["english.yilin-nine-lower-reading-robot-turn", "用英文故事的转折和故障细节解释人物决定", "72-2", "正常/故障/处理", "浇水/作出决定的依据", "The clock worked./It ~stopped at six~./Jo sent it for repair.", "2", "The clock stopped.", "It never worked.", "故障出现之后才有送修的决定，原先有正常工作的阶段。"],
    ["english.beijing-five-upper-trace-who-helps-after-a-change", "从英文故事的转折看原来受帮助的人后来帮了谁", "72-3", "受助/遇到别人/回报", "互助/谁后来帮了谁", "Pat helped Bo./Bo saw Kim fall./~Bo helped Kim~ up.", "3", "Bo helped Kim.", "Kim helped Pat.", "第一格 Bo 获得帮助，最后一格他转为帮助别人的人。"],
    ["english.fj6b-plot-p73", "从最后一次请求读出结局变化", "72-4", "初次请求/再次请求/结局", "请求/最后一次请求", "I asked for a toy./I asked for ~a book instead~./I got a book.", "2", "The request changed.", "The toy was delivered.", "instead 提示最后改要了书，结局与新请求对应。"],
    ["english.keep-explicit-story-outcomes-separate-from-guesses-in-english", "用故事可见或明说的情节确认结果及未明信息", "72-5", "捡到/交还/离开", "钥匙/材料明说的结果", "Jo found a key./Jo ~gave it to the guard~./Jo left.", "2", "The guard got the key.", "The owner got it back.", "钥匙交给了门卫。材料没有说失主后来是否领回。"],
    ["english.fltrp-wusi-seven-lower-distinct-calm-interval", "在英语风暴叙事中跟踪短暂停顿后的再次变化", "72-6", "起风/停顿/再起", "风暴/证明风没有就此结束", "Wind shook the roof./All was still./The wind ~rose again~.", "3", "The calm was brief.", "The storm ended at once.", "第二格只是短暂停顿，again 说明情况再度改变。"],
    ["english.fltrp-eight-lower-distinct-turn-meaning", "用英语搭配区别事情出现转折与人们轮流行动", "72-7", "轮流/转折/完成", "划船/形势发生转折", "We ~took turns~ rowing./Things ~took a turn~ for the better./We reached the shore.", "2", "Things improved.", "Everyone swapped seats.", "take turns 表示轮流。take a turn for the better 表示情况转好。"],
    ["english.fltrp-eight-upper-distinct-arc-peak", "在英语童话情节图上区分转折发现与后续行动", "72-8", "迷路/发现/行动", "小径/发现的新线索", "We lost the path./We ~saw fresh tracks~./We followed them.", "2", "Tracks were the clue.", "Following came first.", "发现脚印是转折，跟随脚印是后续行动。"],
    ["english.fltrp-eight-upper-distinct-starting-over", "读英语运动故事时区分暂时退步与最终进展", "72-9", "初测/退步/提高", "训练/最终进展", "She jumped 2 metres./Then only 1.8./At last she ~jumped 2.2~.", "3", "She improved in the end.", "She ended at 1.8 metres.", "中间一次成绩暂时下降，最后一次高于初测。"],
    ["english.good-read-check-an-english-causal-connector-against-the-story-chain", "沿情节图核对因果连接，并识别只有时间先后的句子", "72-10", "下雨/关闭/经过", "场地/有因果词的记录", "It rained hard./The court closed ~because of rain~./Then a bus passed.", "2", "Rain closed the court.", "The passing bus closed it.", "because of 明说关闭原因。then 只表示接下来发生什么。"],
    ["english.ljpep-eight-upper-distinct-summary-selection", "给英语故事缩写保留转折动作和结局", "72-11", "破损/修补/结局", "纸船/改变结果的动作", "The paper boat leaked./We ~patched the hole~./It floated again.", "2", "A patch helped it float.", "It sank for good.", "缩写仍需保留堵住漏洞的转折动作和重新浮起来的结果。"],
    ["english.she54-eight-upper-distinct-plot-peak", "用英文情节图区分冲突加深、关键转折和收束", "72-12", "冲突/和解/结束", "排练/缓解冲突的关键", "Both wanted the lead./They ~agreed to take turns~./Both performed.", "2", "They chose to share.", "One actor went home.", "轮流担任主角的决定缓和了冲突，最后两人都上了台。"],
    ["english.biography-select-turning-point-and-contribution-evidence", "从英语小传选出转折经历与可证实的贡献", "72-13", "受启发/改变方向/贡献", "人物/可证实的贡献", "She met a teacher./She began to study design./She ~built a reading desk~.", "3", "She made a desk.", "She changed every school.", "可以核实的是做出一张阅读桌，不能把可能的影响扩大到所有学校。"],
    ["english.fltrp-nine-upper-distinct-instead-switch", "按英语 instead 的转折关系核对放弃与实际采取的行动", "72-14", "原计划/改主意/实际做法", "周末/代替原计划的行动", "We planned a race./It rained./We ~played chess instead~.", "3", "They played chess.", "They held the race.", "instead 把实际做法与原来计划区分开来。"],
    ["english.fltrp-nine-upper-distinct-turning-action", "把英语传承故事的转折和后续行动分格记录", "72-15", "困境/转折/延续", "手艺/谁带来转机", "Few knew the craft./~Gran showed us how~./We taught our friends.", "2", "Gran passed it on.", "The craft was lost.", "先有长辈传授带来的转折，后来才有朋友间的再次传播。"],
    ["english.sh9-love-separate-a-story-s-theme-from-plot-and-support-two-readings-of-an-ending", "用纸面英语讲稿区分情节概要、主题和结尾的双重感受", "72-16", "故事/主题/感受", "讲稿/最后的双重感受", "Two friends parted./They stayed in touch./I felt ~sad but hopeful~.", "3", "Two feelings together.", "Only sadness remained.", "sad 和 hopeful 都描述讲述者的感受。只保留一项会丢掉结尾的反差。"]
  ].forEach(install);
  [
    ["english.frequency-adverb-position", "把频率副词放在合适位置", "73-0", "1111011/1101110", "本周/准时到/坐公交", "I ~am often~ on time.", "I ~often take~ a bus.", "I often take a bus.", "I take often a bus.", "在这些中性陈述里，often 放在 be 后、主要实义动词前。"],
    ["english.pep-seven-lower-distinct-frequency-steps", "按英语频率副词的强弱次序检查周记", "73-1", "1000100/1111111", "本周/练习/阅读", "I ~sometimes~ practise.", "I read ~every day~.", "Practice on two days.", "I never practise.", "记录中两天有练习。不能说 never，也不能说每天练。"],
    ["english.beijing-three-upper-read-sometimes-as-a-role-at-home", "读懂 Sometimes 后家人在家里临时扮演的角色", "73-2", "0100001/1111111", "本周/爸爸做饭/共进晚餐", "Dad ~sometimes~ cooks.", "We eat together ~every day~.", "Dad cooks on some days.", "Dad is always the cook.", "临时负责做饭不表示一直扮演这一角色。"],
    ["english.beijing-four-lower-keep-sometimes-when-retelling-a-holiday-tradition", "转述英语节日活动时保留 often 和 sometimes 的区别", "73-3", "111011/001000", "六次节庆/看灯/画灯", "We ~often~ look at lights.", "We ~sometimes~ draw them.", "We often see lights.", "We always draw lights.", "often 对应看灯，sometimes 对应画灯。六次活动中只有一次画灯记录。"],
    ["english.beijing-five-upper-keep-frequency-with-the-chore", "让英语频率词只说明它所修饰的那件家务", "73-4", "1111111/0010010", "本周/洗碗/扫地", "I ~always~ do the dishes.", "I ~sometimes~ sweep.", "I sweep on some days.", "I always sweep.", "第一行的 always 只管洗碗，不能移到第二件家务上。"],
    ["english.jieli5a-rev-keep-a-school-week-and-an-occasional-weekend-activity-in-the-right-clauses", "转述同学一周时保留上学范围和偶尔的周末活动", "73-5", "1111100/0000001", "本周/上学/野餐", "I go to school ~on weekdays~.", "I ~sometimes~ picnic at weekends.", "School on weekdays.", "School every single day.", "本周五个工作日上学，周末一次野餐。不能把上学范围扩大到七天。"],
    ["english.jieli5a-rev-keep-an-every-morning-habit-apart-from-a-specific-day-activity", "在同一人物短文中保留每天早晨和特定日安排", "73-6", "1111111/0100100", "本周/早晨阅读/游泳", "Lin reads ~every morning~.", "Lin swims ~on Tue and Fri~.", "She swims twice this week.", "She swims every morning.", "每晨修饰阅读，本周游泳限周二与周五。"],
    ["english.jieli5a-weekend-keep-often-and-sometimes-with-their-own-activities", "同时记清 often 和 sometimes 各指的周末活动", "73-7", "111101/000101", "六个周末/跑步/划船", "I ~often~ run.", "I ~sometimes~ row.", "Running is more frequent.", "Rowing happens every time.", "这六个周末跑步次数更多。转述须保留两个活动的不同频率。"],
    ["english.jieli5b-combined-always-and-every-in-a-complete-checklist", "使用 always 和 every 描述明示范围内每次或每个", "73-8", "11111/11111", "五次课/到场/带书", "I was ~always~ there.", "I brought a book ~every time~.", "All five times.", "Every day of my life.", "两行都覆盖五次课，结论限制在这五次内，不能外推到一生。"],
    ["english.pep5b11-freq-p3", "区分固定周末项目和偶尔加入的活动", "73-9", "111111/010000", "六个周末/下棋/钓鱼", "We play chess ~every weekend~.", "We ~sometimes~ fish.", "Chess is the regular plan.", "Fishing is always planned.", "每个周末都有棋局。钓鱼是偶尔加上的活动。"],
    ["english.report-how-often-each-chore-is-done", "给每项家务配上正确的频率词", "73-10", "1111101/0010000", "本周/整理床铺/洗鞋", "Bo ~usually~ makes his bed.", "He ~sometimes~ washes his shoes.", "He usually makes his bed.", "He usually washes his shoes.", "usually 是整理床铺这一行的频率，洗鞋只记录一次。"],
    ["english.weekly-log-use-frequency-with-stated-window", "用一周英语记录准确描述习惯频率", "73-11", "0000000/1111111", "本周/打球/散步", "I ~never~ played ball this week.", "I walked ~every day~.", "No ball games this week.", "I never play ball in my life.", "never 的范围限定在这周。现有记录不支持一辈子都不打球。"],
    ["english.yilin-5u-habit-grid", "把英语习惯记录放回正确的人物和时段", "73-12", "1111001/0110000", "本周/李晨跑/周夜读", "Li ~often~ runs in the morning.", "Zhou ~sometimes~ reads at night.", "Li often runs early.", "Li often reads at night.", "同时核对人物、动作和时段，夜读属于周同学。"],
    ["english.fj6b-job-p39", "用频率词检查工作日常的转述", "73-13", "11111??/00100??", "本周/上班/打车", "I worked ~every weekday~.", "I took a taxi ~on Wednesday~.", "Work on five weekdays.", "No work at the weekend.", "周末是问号，材料只覆盖工作日，不能把空白当作没上班。"],
    ["english.yilin-6l-sleepy-class", "从一次课堂表现中分辨通常的作息", "73-14", "111110/000001", "六次课/按时/迟到", "I am ~usually~ on time.", "I was late ~today~.", "Today was different.", "I am late every day.", "最后一次表现与此前不同，一次迟到不能代替通常的表现。"],
    ["english.fltrp-seven-upper-distinct-frequency-slot", "在英语 be 和实义动词旁放置频度副词", "73-15", "1111011/0111110", "本周/准备好/朗读", "She ~is usually~ ready.", "She ~often reads~ aloud.", "She is usually ready.", "She reads often a book.", "中性陈述里 usually 放在 is 后，带宾语的 read 前可以放 often。"],
    ["english.ljpep-eight-upper-distinct-greeting-exception", "从英语问候对话判断偶尔使用与通常使用的区别", "73-16", "111101/000010", "六次问候/挥手/拥抱", "I ~usually~ wave.", "I ~sometimes~ give a hug.", "I usually wave.", "I always give a hug.", "本组问候里通常挥手，只在其中一次拥抱。注意 usually 和 sometimes 的指向。"]
  ].forEach(install);
  [
    ["english.present-perfect-past-anchor", "按已结束时间和当前关联区分两种时态", "74-0", "11/no", "昨天丢失/至今未找到", "I lost the key ~yesterday~.", "I still can't open the door. I ___ it.", "haven't found", "didn't find", "当前还没有找回，用完成时连到现在。昨天丢失用一般过去时。"],
    ["english.present-perfect-unfinished", "用时间状语识别持续到现在的状态", "74-1", "11/14", "五月到达/居住至今", "We arrived ~in May~.", "We ___ here ~since May~.", "have lived", "lived", "since 标明起点，居住一直延续到现在。"],
    ["english.she54-seven-upper-distinct-task-record", "依据清单用现在完成时询问进展并追问经历", "74-2", "14/11", "使用经历/首次使用", "~Have~ you ever used a GPS? Yes.", "问第一次的日期。When ___ one?", "did you first use", "have you first used", "第一次是过去具体的一次，did 后接 use。"],
    ["english.fltrp-wusi-seven-lower-distinct-done-or-missing", "从英语设备问答中辨认已经完成与尚未完成的寻找动作", "74-3", "22/no", "查过书架/未查书桌", "I've checked ~the shelf~.", "The desk is next. I ___ it yet.", "haven't checked", "have checked", "已查的是书架。下一项书桌还没查。"],
    ["english.sflep-seven-upper-distinguish-just-already-and-not-yet-in-updates", "用 just、already 和 not yet 区分英语进展消息中的刚完成、已完成和尚未完成", "74-4", "33/no", "刚交表/没发照片", "I've ~just~ sent the form.", "照片还没发。I ___ the photo yet.", "haven't sent", "have already sent", "just 表刚完成，already 表已完成，否定句末 yet 表尚未。"],
    ["english.fltrp-eight-upper-distinct-duration-start", "在英语持续时间问答中区别 since 的起点和 for 的时段", "74-5", "11/14", "一月加入/六个月", "I joined ~in January~.", "I've been here ___ six months.", "for", "since", "for 接时间段，since January 指起点。"],
    ["english.fltrp-eight-upper-distinct-yet-check", "使用英文词表中的 yet 追问动作截至现在是否完成", "74-6", "22/no", "已写完/没寄出", "I've written the letter ~already~.", "提问是否已寄。Have you sent it ___?", "yet", "yesterday", "yet 问截至现在的进展。回答 Not yet 仍有以后完成的可能。"],
    ["english.fltrp-wusi-eight-upper-distinct-already-position", "根据英语完成状态把 already、yet 或 still 放回句中", "74-7", "11/no", "已出发/尚未到", "The bus has ~already~ left.", "It ~still~ hasn't arrived ___.", "yet", "already", "already 在第一句肯定已出发。still 在助动词前，yet 可放本句末。"],
    ["english.fltrp-wusi-eight-upper-distinct-finished-time", "用已结束的年份和持续至今的线索选英语时态", "74-8", "11/24", "去年搬来/工作至今", "I moved here ~last year~.", "I ___ here ~since May~.", "have worked", "worked", "搬来是过去的事件，工作持续至今。"],
    ["english.fltrp-wusi-eight-upper-distinct-period-start", "区分英语 for 后的时长和 since 后的开始时间", "74-9", "11/14", "入学日/三年", "I've studied here ~since~ that day.", "I've studied here ___ three years.", "for", "since", "同一状态，入学日是起点，three years 是时段。"],
    ["english.fltrp-wusi-eight-upper-distinct-recent-or-pending", "在英语同伴调查中区分刚做过与至今还没做", "74-10", "33/no", "刚看戏/未看画室", "We've ~just seen~ the play.", "Art room visits so far: ~zero~.", "We haven't visited it yet.", "We haven't seen the play.", "尚未参观的是画室，刚看过的是戏剧。"],
    ["english.good-read-switch-between-a-dated-reading-event-and-the-current-book-count", "在阅读报告中切换过去日期与截至今天的统计", "74-11", "11/24", "上学期/本学期", "I read six books ~last term~.", "This term ~so far~, I ___ four.", "have read", "read six", "上学期已经结束，本学期统计到现在，只计四本。"],
    ["english.present-perfect-adverbs-separate-experience-and-completion", "用 ever、never、already、yet 和 just 问经历并报告阅读进展", "74-12", "11/no", "曾读过/未交报告", "Have you ~ever~ read it? Yes.", "I've ~never~ handed in a report on it.", "I haven't handed one in yet.", "I've just handed one in.", "ever 问经历，never 否定经历。just 和 already 都不符合未交。"],
    ["english.present-perfect-been-or-gone-for-a-visit", "从 have been to 与 have gone to 核对到访经历和当前去向", "74-13", "12/34", "已返回/仍在外", "Mia ~has been to~ Lima. She's back.", "Bo is still in Lima. He ___ Lima.", "has gone to", "has been back from", "第一段行程结束了。第二人已前往且还没回来，用 gone to。"],
    ["english.yilin-eight-lower-perfect-short", "按主语和现在完成时问句补全英语简答", "74-14", "22/no", "火车到站/公交未到", "~Has~ the train arrived? Yes, it has.", "~Have~ the buses arrived?", "No, they haven't.", "No, it hasn't.", "复数 buses 用 they 和 have，按未到站回答否定。"],
    ["english.yilin-eight-lower-practice-trip-period", "在英语旅行日志中为 since 和 for 选起点或时长", "74-15", "11/14", "五月安顿/居住至今", "I've lived here ~for~ two months.", "I've lived here ___ May.", "since", "for", "日志中五月指起点，两个月指时长。"],
    ["english.yilin-eight-lower-practice-visit-tense", "在英语旅行对话中切换过去的一次行程与至今的经历", "74-16", "14/11", "到访经历/去年旅行", "~Have~ you ever visited York? Yes.", "When ___ there? Last year.", "did you go", "have you went", "经历用完成时，追问具体行程用 did 和原形 go。"]
  ].forEach(install);
  [
    ["english.infer-derived-word-by-root-prefix-and-local-evidence", "把词根、前缀和当前语境合用来推测陌生词", "75-0", "play+∅/re+play", "第一次播放/再放一次", "Please ~play~ the clip.", "I missed it. Please ___ it.", "replay", "replace", "play 和 replay 有共同意义，re- 在这里指再一次。replace 是替换。"],
    ["english.infer-an-english-negative-prefix-from-base-and-context", "用词根和语境辨认 un-、in-、im- 表示的否定", "75-1", "im+patient/in+complete", "不耐烦/没有写全", "He's ~impatient~ with the delay.", "Two pages are missing. It is ___.", "incomplete", "complete", "im-、in- 在这两词里表示否定，类似 un- 在 unfair 中的作用。"],
    ["english.yilin-seven-upper-distinct-occupation-suffix", "从英语词根和后缀辨认活动与从事者", "75-2", "paint+s/paint+er", "做动作/从事者", "She ~paints~ walls.", "She's a ___.", "painter", "paints", "a 后需要指人的名词。painter 指油漆工，也可以指画家。"],
    ["english.jieli5a-jobs-read-a-job-noun-apart-from-its-action-verb", "从岗位标牌区别 driver、writer 与 drives、writes", "75-3", "write+s/writ+er", "描述工作/岗位名", "He ~writes~ stories.", "His job badge says “___”.", "writer", "writes", "岗位名是 writer。同理开车用 drives，司机用 driver。"],
    ["english.fltrp54-six-lower-discover-action-and-discovery-result", "用 discover 说发现的动作，用 discovery 指这次发现", "75-4", "discover+ed/discover+y", "过去做的事/指这件事", "They ~discovered~ a cave.", "It was an exciting ___.", "discovery", "discovered", "discovery 在冠词和形容词后作名词，discovered 在第一句作谓语。"],
    ["english.sflep-seven-upper-unpack-number-plus-noun-ed-in-design-labels", "从英语设计标签里的数词和带 -ed 的名词读出物件特征", "75-5", "two +wheels/four-legg+ed", "数量短语/模型的特征", "The bike has ~two wheels~.", "A ___ model has four legs.", "four-legged", "four-legs", "four-legged 表示一件模型有四条腿，复合形容词不用 legs。"],
    ["english.yilin-seven-lower-distinct-adjective-suffix", "借英文词表辨别以 ful 结尾的形容词和原名词", "75-6", "power+ful/power+∅", "描述车/表示动力", "It is a ~powerful~ car.", "The car needs more ___.", "power", "powerful", "power 本身是名词，powerful 描述性质。power 中的 er 在这里不表从事者。"],
    ["english.kepu8-lower-contrast-tele-and-e-in-compounds", "通过英语前缀区分远距离活动与电子形式", "75-7", "tele+conference/e-+book", "远程开会/电子读物", "We joined a ~teleconference~.", "I read an ___ on my phone.", "e-book", "teleconference", "tele- 强调距离，e- 在这里说明电子形式。"],
    ["english.kepu8-lower-learning-noun-suffix", "利用 learner 的词尾辨认学习者", "75-8", "learn+s/learn+er", "学习动作/学习者", "Bo ~learns~ fast.", "Bo is a fast ___.", "learner", "learns", "learner 在 a fast 后指人，learns 是表示动作的动词形式。"],
    ["english.kepu8-lower-regional-direction-words", "用 southern 和 western 描述区域位置", "75-9", "south+ern/west+ern", "南部/西部", "This is the ~southern~ coast.", "On the west side: the ___ coast.", "western", "southern", "south 和 west 给出两个不同方向，-ern 在这两个词里构成形容词。"],
    ["english.pep8-interpret-less-as-absence-in-an-adjective", "从英语形容词词尾 -less 读出缺少的事物", "75-10", "sound+s/sound+less", "声音仍在/完全无声", "I hear quiet ~sounds~.", "No sound at all. The film is ___.", "soundless", "noisy", "-less 在此指没有。音量低和完全无声也要区分。"],
    ["english.sh8-help-rebuild-a-negative-adjective-with-a-prefix-and-preserve-the-qualified-meaning", "用上下文核对 un-、dis- 否定词及原句的时间限定", "75-11", "un+happy/dis+agree", "刚才不开心/此刻意见不同", "He was ~unhappy then~.", "I don't agree ~now~. I ___ now.", "disagree", "agreed", "dis- 在此否定 agree。now 限定当前，不替过去下结论。"],
    ["english.yilin-eight-upper-distinct-mean-meaning", "在英语字母词表查找 mean 和 meaningful 的不同用途", "75-12", "mean+s/mean+ingful", "表示某种意义/有意义的", "This mark ~means~ “stop”.", "It was a ___ discussion.", "meaningful", "meanings", "means 在第一句作动词。meaningful 描述讨论的性质。"],
    ["english.yilin-eight-upper-distinct-pronunciation-family", "按英语词表核对 humour 与 humorous 的词形变化", "75-13", "humour+∅/humor+ous", "幽默这一特质/描述故事", "Her ~humour~ made me laugh.", "She told a ___ story.", "humorous", "humourous", "humour 变成 humorous 时词干拼作 humor，不能直接在 humour 后加 ous。"],
    ["english.yilin-eight-upper-distinct-related-forms", "利用英语词表对照 danger 和 dangerous 的词性功能", "75-14", "danger+s/danger+ous", "几种危险/描述危险性", "We listed the ~dangers~.", "The path is ___.", "dangerous", "dangers", "dangers 是复数名词，dangerous 用来说明这条路的性质。"],
    ["english.bnu-nine-upper-recognise-a-noun-and-a-verb-without-a-suffix-change", "从英语乐评的句法位置识别不加词缀的名动转换", "75-15", "drum+∅/drum+∅", "一种乐器/演奏动作", "I play the ~drum~.", "We ___ together after class.", "drum", "a drum", "词形不变。第一句 the 后指乐器，第二句主语 we 后需要动词。"],
    ["english.sh9-food-interpret-able-and-ible-as-possibility-rather-than-a-completed-action", "用 -able 和 -ible 英文形容词辨认可做与已做", "75-16", "wash+ed/wash+able", "已经洗过/可以洗", "The coat was ~washed~ yesterday.", "Label: safe to wash. It is ___.", "washable", "washed", "-able 在这里表可以，washed 表发生过。类似地 edible 指可以吃。"]
  ].forEach(install);
  [
    ["english.yilin-eight-lower-passive-frequency", "根据频次与过去时间选择英语被动形式", "76-0", "we/a sale", "held/was held by", "昨天办了一场义卖。", "A sale ___ here ~every May~.", "is held", "was hold", "经常举办用 is held，昨天那场用 was held。hold 的过去分词是 held。"],
    ["english.shanghai-wusi-nine-upper-distinct-present-passive", "按英文手工步骤用一般现在时被动语态介绍风筝制作", "76-1", "we/the paper", "attach/is attached by", "这是制作风筝的固定步骤。", "The paper ___ to the frame.", "is attached", "attaches it", "纸是被固定的对象。把纸放到句首，用 is 和过去分词。"],
    ["english.fltrp-eight-lower-distinct-passive-negative", "根据英语时态表校对被动否定句中的助动词", "76-2", "they/the gate", "will open/will be opened by", "上面是原计划，下面是取消通知。", "It ~will not~ ___ tomorrow.", "be opened", "is opened", "will not 后接 be 和过去分词。"],
    ["english.fltrp-eight-lower-distinct-replacement", "根据 be replaced by 核对英语更新说明中的新旧对象", "76-3", "they/old lamps", "will replace/will be replaced by", "核对旧灯与新灯的先后。", "___ will be replaced by new lamps.", "Old lamps", "New lamps", "旧灯将被换掉，new lamps 表示替代者。"],
    ["english.fltrp-eight-lower-distinct-scheduled-passive", "用英语将来时被动报告计划公布的事项", "76-4", "staff/the films", "will show/will be shown by", "换一种将来表达。", "Films are ~going to~ ___ here.", "be shown", "be showed", "show 的过去分词是 shown，to 后用 be。"],
    ["english.fltrp-eight-lower-distinct-vacancy-passive", "按英语招募海报中的人数和时间补全被动形式", "76-5", "coaches/six helpers", "will train/will be trained by", "招募六人，下周培训。", "Six new helpers ___ ~next week~.", "will be trained", "were trained", "helpers 是受训者，未来安排用 will be trained。"],
    ["english.sh8-appendix-present-passive-procedure-and-agent-credit", "用一般现在时被动写流程并核对是否需注明施事", "76-6", "Asha/the map", "checks/is checked by", "流程中保留核图者姓名。", "The map is checked ___ .", "by Asha", "by the map", "by 后写核对人，其他无须点名的步骤可省略执行者。"],
    ["english.sh8-heritage-report-an-exhibition-using-past-and-future-passives-by-status", "根据展览日志分别写已完成和后续计划的被动句", "76-7", "we/the case", "checked/was checked by", "展柜昨天检查，展签明天改。", "The labels ___ ~tomorrow~.", "will be edited", "were checked", "展柜与展签分别有动作和日期，后一句要报告将来的修改。"],
    ["english.yilin-eight-lower-passive-questions", "用将来时被动问句核对环保展的时间和地点", "76-8", "we/films", "will show/will be shown by", "展映地点是礼堂。", "___ will films be shown? In the hall.", "Where", "When", "问地点用 Where。will 在 films 前，be shown 在后。"],
    ["english.yilin-eight-lower-two-objects", "双宾语句改为英语被动句后保留接收者", "76-9", "Tim/a map", "sent/was sent by", "再补充接收人 Nora。", "___ was sent a map ~by Tim~.", "Nora", "Tim", "改写后仍要保留接收者。Nora 收到地图，Tim 寄出。"],
    ["english.bnu-nine-upper-distinguish-can-be-found-from-should-be-checked", "用含情态动词的英语被动句区分资料可查与应当核对", "76-10", "we/the map", "can check/can be checked by", "图可查。另有要求说应该核日期。", "The date ___ checked. 这是建议。", "should be", "can be", "should 表应该，can 表可以，后面都要保留被动结构中的 be。"],
    ["english.future-passive-keep-scheduled-action-pending", "用一般将来时的被动语态说明尚待执行的安排", "76-11", "we/the set", "will move/will be moved by", "布景明天搬，今天未执行。", "The set is going to ___ tomorrow.", "be moved", "moved", "be going to 后接 be moved，表示将要被搬动。"],
    ["english.passive-focus-and-agent", "用被动结构把接受动作的对象放在句首", "76-12", "children/the boats", "paint/are painted by", "将船放到句首。", "The boats ___ by children.", "are painted", "paint", "boats 为复数并承受涂刷动作，用 are painted。"],
    ["english.passive-time-and-modal-separate-test-plan-and-capability", "用被动语态区分现行流程、试验结果和待执行任务", "76-13", "workers/cups", "wash/are washed by", "日常清洗，昨天测试，明天包装。", "Cups were tested. Next they ___.", "will be packed", "are washing", "清洗是常规，测试已做，包装还没有进行。"],
    ["english.shanghai-wusi-nine-upper-distinct-focus", "按英文住房介绍的叙述重点选择主动或被动表达", "76-14", "residents/beans", "grow/are grown by", "第二句要突出居民的活动。", "Residents ___ beans here.", "grow", "are grown by", "以居民为主语，他们种豆，主动句符合表达重点。"],
    ["english.shanghai-wusi-nine-upper-distinct-future-passive", "用英文一般将来时的被动形式预告参访活动", "76-15", "a reporter/two pupils", "will interview/will be interviewed by", "学生是将接受采访的人。", "Two pupils ___ ~tomorrow~.", "will be interviewed", "will interview a reporter", "将来的动作由记者执行，句首的学生接受采访。"],
    ["english.she54-nine-lower-event-passive", "在英语被动问答中分清事件的时间与完成者", "76-16", "Ivo/the clock", "repaired/was repaired by", "修好了。现在要核对是谁修的。", "Who repaired it? ___", "Ivo did.", "Yesterday.", "时间回答 when，by 后的 Ivo 才能回答 who。"]
  ].forEach(install);
  [
    ["english.pep-four-lower-original-trip-clothes", "按周末出行的天气和地点选衣物", "77-0", "sun/rain", "Town/Farm", "Town: sunny. Wear a hat.", "Lin: ~farm~. Rain. Take boots.", "Boots for Lin", "A sun hat only", "Lin 的地点是农场，带上卡上注明的靴子。"],
    ["english.bj-three-lower-keep-now-apart-from-all-year", "读英文天气卡时区分眼下的天气和全年的描述", "77-1", "sun/sun", "Dali now/Lijiang now", "It's sunny in Dali ~now~.", "Lijiang: sunny ~now~.", "Both sunny now", "Both sunny all year", "两条记录都只给出当下天气。"],
    ["english.pep-four-upper-original-forecast-day", "从英文城市预报中同时取出日期和天气", "77-2", "rain/wind", "Dali · Thu/Dali · Fri", "Thursday: rain.", "Dali on ~Friday~: wind.", "Windy on Friday", "Rain on Friday", "城市一样，星期不同。周五的栏里写的是风。"],
    ["english.pep-four-upper-original-on-days", "用 on … days 表达某类天气下可做的活动", "77-3", "cloud/wind", "Cloudy days/A light wind", "On cloudy days we draw.", "On ~windy~ days we can fly kites.", "Kites on windy days", "Kites every day", "这里有微风这个条件，不能扩展到每天。"],
    ["english.pep-four-upper-original-reminder", "用英语提醒同伴天气造成的活动限制", "77-4", "sun/rain", "Yesterday/Today", "Yesterday: a kite show.", "Rain. ~No kite show today~.", "No show today", "No more shows ever", "提醒只限今天，不推断以后的展演。"],
    ["english.pep-four-upper-original-travel-card", "按旅行卡的地点、天气和活动选择衣服", "77-5", "sun/snow", "Old plan · beach/New plan · hill", "Beach walk: sun hat.", "Snow walk: ~warm coat~.", "Take a warm coat", "Beach clothes only", "目的地和天气都变了，按新卡上的衣物提示安排。"],
    ["english.pep-four-upper-original-weather-impact", "给天气变化找到相应的生活变化", "77-6", "sun/rain", "Monday/Tuesday", "I walked on Monday.", "I took a bus ~because it was rainy~.", "Rain changed my trip", "I still walked", "because 后面解释改乘公交的原因。"],
    ["english.pep-four-upper-original-weather-update", "用新的天气消息更新活动记录", "77-7", "sun/rain", "Plan 1/Update", "Draw outside at two.", "Rain. Draw ~indoors at two~.", "Same time, new place", "New time, same place", "地点移到室内，两点和画画都没变。"],
    ["english.weather-forecast-versus-weather-report", "区分英语天气预报和已经观察到的天气", "77-8", "rain/cloud", "Tue · forecast/Tue · 3 pm", "Rain is ~expected~ on Tuesday.", "At three I see ~clouds, no rain~.", "Cloudy at three", "Rain observed at three", "第一张是预期，第二张是三点看到的情况。"],
    ["english.check-which-outdoor-plan-an-english-forecast-changes", "按地点和时段读懂英语天气预报与行程变化", "77-9", "rain/sun", "Lake · am/Lake · pm", "AM walk moved indoors.", "PM sun. Boat trip ~as planned~.", "Keep the boat trip", "Cancel both events", "上午的调整不适用于下午。"],
    ["english.match-a-season-to-several-clues", "结合天气和活动辨认季节", "77-10", "sun/sun", "Local spring/Local autumn", "Warm sun. New leaves.", "Warm sun. ~Yellow leaves fall~.", "Autumn here", "Spring here", "这两张当地季节卡都有阳光，落叶线索把第二张指向秋天。"],
    ["english.beijing-six-lower-retain-when-and-how-much-in-a-weather-call", "转述英语天气电话时保留不同时段和雨量程度", "77-11", "light/rain", "Now/Next month", "It ~doesn't rain much~ now.", "Next month: ~more rain~.", "Some now, more later", "None now or later", "not much 表量小，后一个时段预报更多。"],
    ["english.jieli6b-wear-p15", "用气候线索选择穿着和活动", "77-12", "sun/snow", "Summer card/Winter card", "Warm: swim, summer clothes.", "Snow: ~skate, winter coat~.", "Skating in a coat", "Swimming in summer clothes", "使用第二张当地季节卡给出的组合。"],
    ["english.she54-six-lower-distinct-season-reply", "在英文回信里把出行月份、天气与活动配成一组", "77-13", "sun/wind", "June · noon/June · evening", "Sunny lunch in the park.", "~Cool wind~. A jacket for our walk.", "A jacket this evening", "A jacket only at noon", "回信要将六月傍晚、凉风和散步时的外套连起来。"],
    ["english.pep-seven-lower-distinct-usual-now", "在英语天气谈话中区分常见情形和眼前变化", "77-14", "sun/rain", "Usually/Today", "It is ~usually~ dry.", "It is raining ~today~.", "Usually dry, wet today", "Rainy every day", "通常与今天描述的时间范围不同。"],
    ["english.pep-seven-lower-distinct-weather-overlap", "读英语天气活动图时判断哪些事两地都能做", "77-15", "sun/snow", "A · sunny/B · snowy", "A: ~chess~ and football.", "B: ~chess~ and snowballs.", "Both can play chess", "Both can play in snow", "第二地有两项活动，其中棋类也是第一地有的活动。"],
    ["english.yilin-eight-upper-distinct-city-weather", "按英语天气卡核对城市与当天温度范围", "77-16", "wind/cloud", "City A/City B", "Windy: 3 to 8°C.", "Cloudy: ~3 to 11°C~.", "B: 3 to 11°C", "B: 8 to 11°C", "最低和最高温都从 B 卡读取。"]
  ].forEach(install);
  [
    ["english.beijing-three-lower-carry-short-a-across-endings", "换掉末尾辅音后听读与 bag 中相同的短音 a", "78-0", "æ/æ", "哪一个和 bag 的元音相同？", "b~a~t", "b~a~d", "A 和 B 都相同", "只有 A 相同", "末音不同，bat、bad、bag 的中间都是短元音 /æ/。"],
    ["english.beijing-four-lower-compare-the-two-sounds-of-th-in-known-words", "给同样写 th 的熟词按实际读音找伙伴", "78-1", "θ/ð", "thin 和哪一个词开头近？", "~th~ree", "~th~is", "A · three", "B · this", "three 和 thin 的 th 都是 /θ/，this 开头是 /ð/。"],
    ["english.group-words-by-a-shared-er-ending", "借熟词读音判断新词能否归入同一词尾组", "78-2", "ə/ə", "哪个词尾和 farmer 一样轻读？", "teach~er~", "sing~er~", "两个都是", "只有 B", "示例中两个词的 er 都是轻读的词尾。"],
    ["english.fltrp-wusi-six-upper-distinct-vowel-table", "在英文元音表中按音标查找关键词并辨别单双元音", "78-3", "eɪ/æ", "哪个目标音是双元音？", "m~a~ke", "m~a~p", "A · make", "B · map", "make 里的 /eɪ/ 是双元音，map 是单元音 /æ/。"],
    ["english.fltrp-seven-lower-reading-read-aloud", "朗读英语故事时按时间辨认 read 的读音", "78-4", "iː/e", "哪一句中的 ea 与 red 的元音相同？", "I r~ea~d daily.", "I r~ea~d last night.", "B · 过去的事", "A · 日常习惯", "过去式 read 读 /red/，原形 read 读 /riːd/。本机可能误读同形词。"],
    ["english.sh9-appendix-compare-phonetic-symbols-by-position-using-a-reference-chart", "用纸面音标表找到同位辅音或元音的证据", "78-5", "θ/ð", "两词的首音和元音分别相同吗？", "~th~in", "~th~is", "首音不同，元音相同", "首音相同，元音不同", "首音分别是 /θ/ 和 /ð/，元音都是 /ɪ/。"],
    ["english.beijing-four-lower-compare-ng-at-the-end-of-a-word-and-inside-it", "按 ng 后面还有没有字母分组并核对熟词读音", "78-6", "ŋ/ŋ", "哪一个写到 ng 就结束了？", "si~ng~", "si~ng~er", "A · sing", "B · singer", "两词都有 /ŋ/，但 singer 的 ng 后面还有 er。"],
    ["english.beijing-four-upper-sort-a-and-e-sound-sets", "用 cake 和 me 两个熟词给元音读音分组", "78-7", "eɪ/iː", "按元音给 cake 和 me 找伙伴。", "gr~a~pe", "th~e~se", "cake 配 A，me 配 B", "cake 配 B，me 配 A", "grape 和 cake 的元音是 /eɪ/，these 和 me 是 /iː/。"],
    ["english.jieli5b-sign-check-the-oa-word-family-with-both-sound-and-spelling-evidence", "同时按书面目标音和 oa 拼写筛选例词", "78-8", "əʊ/əʊ", "哪一个和 oat 同音组且也写 oa？", "b~oa~t", "n~o~te", "A · boat", "两个都写 oa", "两词在示范口音里的元音相同，只有 boat 同时满足拼写要求。"],
    ["english.pep5b11-cl-p35", "从短诗中筛出指定拼读组合的词", "78-9", "bl/br", "从两行中选出以 bl 起头的词。", "~bl~ue", "~br~ight", "A · blue", "B · bright", "blue 的词首两个字母是 bl，bright 的是 br。"],
    ["english.pep5b11-gr-p16", "从相同的第二个辅音往前辨认词首组合", "78-10", "br/ɡr", "哪一组从 g 音滑向 r 音？", "~br~own", "~gr~een", "B · green", "A · brown", "两个词首都有 r，向前核对才能发现一个从 b 开始，一个从 g 开始。"],
    ["english.pep5b11-ng-p50", "从词末听辨鼻音后是否还跟着辅音", "78-11", "ŋ/ŋk", "哪个词尾鼻音后还有 /k/？", "si~ng~", "si~nk~", "B · sink", "A · sing", "sink 的 nk 是 /ŋk/，sing 的 ng 是 /ŋ/。"],
    ["english.fj6b-sound-p69", "比较相同拼写开头的不同读法", "78-12", "w/h", "哪一个开头和 how 一样？", "~wh~en", "~wh~o", "B · who", "A · when", "本组口音中 when 是 /w/ 起头，who 是 /h/ 起头。"],
    ["english.fltrp-wusi-six-lower-distinct-consonant-key", "从英文发音表核对辅音音标与例词的起始音", "78-13", "tʃ/k", "哪个词开头和 cheese 相同？", "~ch~ild", "~ch~orus", "A · child", "B · chorus", "child 开头读 /tʃ/，chorus 开头读 /k/。"],
    ["english.fltrp-seven-lower-distinct-vowel-key", "利用英语音标例词表找相同的元音", "78-14", "eɪ/e", "哪一个词和 rain 的元音相同？", "tr~ai~n", "h~ea~d", "A · train", "B · head", "train 和 rain 的元音都是 /eɪ/，head 的元音是 /e/。"],
    ["english.fltrp-seven-upper-distinct-vowel-map", "据音标为不同拼写的英语词找出同元音组", "78-15", "e/e", "元音相同就一定拼写相同吗？", "r~e~d", "br~ea~d", "同音，不同拼写", "不同音，不同拼写", "red 中 e 和 bread 中 ea 都读 /e/。"]
  ].forEach(install);
  [
    ["english.fltrp-eight-lower-distinct-need-forms", "区分英语 need 作情态动词和普通动词时的否定结构", "79-0", "11", "公告/同义改写", "You ~needn't~ pay.", "You ~don't need to~ pay.", "两种都表示不必", "第二句表示禁止", "need 作情态动词可直接否定，作普通动词用 don't need to。"],
    ["english.listen-for-what-an-english-public-rule-requires-or-forbids", "听懂英语公共规则中必须做、不能做和允许做的事", "79-1", "02", "大厅/展室", "You ~must~ show a pass.", "~Don't~ take photos.", "大厅需要证件", "展室可以拍照", "must 表示要求，Don't 引出禁止行为。"],
    ["english.class-rule-command-and-prohibition", "把英语校规分成要做、禁止做和可以做的事", "79-2", "01", "走廊/操场", "Please ~walk~ here.", "You ~can~ run here.", "可在操场跑", "两处必须跑", "走廊要求步行，操场可以跑。"],
    ["english.advise-safe-actions-with-should-and-should-not", "用 should 与 shouldn’t 说明不同地点的安全做法", "79-3", "02", "楼梯/书架旁", "You ~should~ walk slowly.", "You ~shouldn't~ push.", "两条都是建议", "两条都是过去经历", "should 提出建议，shouldn't 劝阻。"],
    ["english.fj6b-tell-p19", "读懂必须做的事和已经做过的事", "79-4", "03", "清单/日记", "You ~must~ return the key.", "I ~returned~ it at six.", "第二句已做过", "第一句已完成", "must 提出要求。日记里 returned 回顾已完成的动作。"],
    ["english.she54-six-lower-distinct-required-or-banned", "按场合把英文行为描述改成必须做或禁止做的规则", "79-5", "32", "昨天/阅览室", "We ~played~ music yesterday.", "You ~mustn't~ play it here.", "阅览室禁止播放", "今天仍要播放", "昨天的描述不能代替现在的规则，mustn't 表禁止。"],
    ["english.fltrp-wusi-seven-lower-distinct-choice-boundary", "读英语选课短文时保留可以选择和不能放弃的科目", "79-6", "12", "选课/限制", "You ~may~ drop one.", "You ~mustn't~ drop both.", "至少保留一门", "可以两门都退", "may 给出选择，both 落在禁止范围内。"],
    ["english.fltrp-wusi-seven-lower-distinct-place-rule", "将英文活动地点的许可和禁止事项配成完整说明", "79-7", "12", "草坪/展厅", "You ~can~ eat on the lawn.", "~No~ food in the hall.", "吃东西只选草坪", "展厅里也允许", "同一动作在两处的要求不同。"],
    ["english.fltrp-wusi-seven-upper-distinct-chore-obligation", "在英语家务问答中判断必须做和不必做的事", "79-8", "01", "餐桌/地板", "You ~have to~ set the table.", "You ~needn't~ sweep.", "摆桌是要求", "扫地是要求", "have to 表示必须做，needn't 表示不必做。"],
    ["english.pep-seven-lower-distinct-rule-force", "在英文校规笔记中区分允许携带和必须收好", "79-9", "10", "进校/课上", "You ~may~ bring a phone.", "You ~must~ put it away.", "带来可以，课上收好", "课上可随时使用", "许可带入和要求收好并不冲突。"],
    ["english.she54-seven-upper-distinct-neednt-advice", "用 needn’t 说明不必做的事并给出合适建议", "79-10", "10", "材料/建议", "You ~needn't~ print it.", "You ~should~ save a copy.", "不必打印，建议保存", "严禁打印，必须保存", "第一句没有禁止，第二句是建议。"],
    ["english.ljpep-eight-upper-distinct-optional-choice", "用英语情态动词区分明确建议、劝阻与可选办法", "79-11", "21", "劝阻/选择", "You ~shouldn't~ shout.", "You ~could~ write a note.", "可以选择留言", "留言是硬性规定", "could 提供可选办法，第一句在劝阻。"],
    ["english.modal-verb-past-correspondence-and-no-participle", "用语境理解情态动词的过去对应并处理空缺分词", "79-12", "30", "过去/现在", "I ~could~ swim at six.", "~Could~ you help me, please?", "下行在请求帮助", "下行在回忆往事", "过去能做和现在礼貌地请人做要分开，此处请求归入要求或建议一栏。"],
    ["english.sh8-appendix-should-advice-question-and-negative-reply", "用 should 提问并核对简短否定回答", "79-13", "02", "第一张/另一张", "You ~should~ check this one.", "You ~shouldn't~ edit that one.", "Should I edit it? No.", "Should I edit it? Yes.", "问第二张时，简答 No, you shouldn't。核对与改动是两件事。"],
    ["english.pep9-distinguish-an-impossible-guess-from-a-ban", "辨别英语中否定推测与禁止行为的差别", "79-14", "32", "猜测/规定", "It ~can't~ be Leo. He's away.", "You ~can't~ enter this room.", "上行否定推测", "两句都禁止行动", "人在别处是推测的依据，房间规则才限制行动。"],
    ["english.shanghai-wusi-nine-upper-distinct-obligation", "在英文招聘要求中辨认必须具备与可以选修的条件", "79-15", "01", "岗位/选修", "You ~have to~ draw well.", "You ~can~ choose coding.", "画图是要求", "编程是要求", "have to 说明必需条件，can choose 留给自己决定。"]
  ].forEach(install);
  [
    ["english.retell-a-statement-with-speaker-time-and-pronoun-reference", "转述英文陈述时保留说话人和时间参照", "80-0", "1", "Ana 周一/Bo 周二", "I'll call ~tomorrow~.", "I called ~yesterday~.", "Ana planned to call on Tuesday.", "Bo planned to call on Tuesday.", "Ana 的 tomorrow 从周一算起。Bo 说的是已经打过电话。"],
    ["english.jieli5b-weekend-keep-the-object-of-a-regular-past-activity-while-changing-the-narrator", "改成第三人称转述时保留过去动作的对象", "80-1", "2", "Lin/Dao", "I cleaned my desk on Friday.", "I fixed ~my aunt's desk~ on Sunday.", "Dao fixed his aunt's desk.", "Dao fixed Lin's desk.", "Dao 说的 my 指自己。修的是他姑姑的桌子。"],
    ["english.summarize-a-completed-camp-visit-from-the-right-speakers-view", "换到正确的营员视角复述已完成的共同活动", "80-2", "1", "Lin/Hal", "I ~brought~ a drawing.", "I ~read~ the list.", "Lin brought a drawing.", "Hal brought a drawing.", "两人共同参加，但分工不同。brought 对应 Lin。"],
    ["english.jieli5b-season-change-the-reporting-voice-without-moving-season-or-activity", "从第一人称转述为第三人称，保留原季节和活动", "80-3", "2", "Tai/Yue", "I like winter. I can ski.", "I like ~summer~. I can make kites.", "Yue likes summer and can make kites.", "Yue likes winter and can ski.", "保留季节和能力，第一人称换成 Yue 后用 likes。"],
    ["english.fj6b-plot-p71", "追踪转述之后提出的愿望", "80-4", "2", "Fisher/Wife", "I saw a boat.", "I ~wish~ we had a new bowl.", "His wife wished for a new bowl.", "The fisher wished for a new boat.", "看到船和提出愿望分属两人。"],
    ["english.pep-seven-upper-distinct-job-report", "把英语职业采访里的作息转述给同伴", "80-5", "1", "Nurse/Pilot", "I ~start~ work at six.", "I ~finish~ work at six.", "The nurse starts at six.", "The pilot starts at six.", "两人都说六点，动作不同。注意 starts 和 finishes。"],
    ["english.punctuate-short-direct-speech-with-speaker-tag", "在简短英语故事中用引号和提示语标明谁说了什么", "80-6", "2", "Jo/Sam", "Jo said, “I saw a bird.”", "“I saw a ~kite~,” Sam said.", "Sam saw a kite.", "Jo saw a kite.", "提示语在引号前后都能交代说话人。"],
    ["english.relay-another-groups-culture-finding-with-their-scope", "换组交流后用英语转述发现并保留来源", "80-7", "2", "Team A/Team B", "We counted six nests.", "We found ~four eggs~.", "Team B found four eggs.", "Team A found four eggs.", "换组交流后保留 Team B 和原数目。"],
    ["english.restore-who-did-what-when-two-families-say-we", "转述两方经历时按说话人还原 we 的范围", "80-8", "1", "Mo 的家人/Rex 的家人", "We ~camped~ by the lake.", "We stayed in town.", "Mo's family camped by the lake.", "Both families camped together.", "第一行的 we 只涵盖 Mo 的一家。"],
    ["english.sflep-eight-lower-paraphrase-a-listeners-feeling-without-changing-intensity", "改述英文音乐来信中的感受时保留程度与发生时点", "80-9", "2", "Kim/Teo", "I was very sad at the start.", "I felt ~a little~ sad ~at the end~.", "Teo felt a little sad at the end.", "Teo was very sad at the start.", "感受的程度和发生时点都要保留。"],
    ["english.sh8-body-follow-a-single-speaker-across-a-paragraph-with-an-unclosed-quotation", "根据未闭合的引号辨认跨段仍在说话的人", "80-10", "1", "Rae 续段/Bo 接话", "“I looked up. / “I saw ~a star~.”", "“I saw a plane,” said Bo.", "Rae saw a star.", "Bo saw a star.", "斜线标段落。第一段末没闭引号，下一段仍由 Rae 讲。"],
    ["english.she54-eight-upper-distinct-narrator-change", "把宠物自述改成第三人称并保留同时与紧接发生的动作", "80-11", "2", "Leo/Kitten", "I opened a box.", "~As soon as~ Leo opened it, I jumped in.", "The kitten jumped in just then.", "Leo jumped into the box later.", "第二行的 I 是小猫，as soon as 强调紧接着。"],
    ["english.fltrp-nine-upper-distinct-statue-claims", "在英语导览文字稿中区分转述的解释和导游确认的结论", "80-12", "1", "Guide/Visitor", "One ~possible~ reason is rain.", "So rain is the only cause?", "The guide mentioned a possibility.", "The guide proved it was rain.", "提到一种可能性，访客追问没有使它成为确定结论。"],
    ["english.pep-nine-upper-distinct-script-speaker-source", "追踪英文课堂对话里发言人和被转述者的关系", "80-13", "2", "Teacher/Eva", "Who likes this author?", "~My father~ loves her books.", "Eva says her father likes the books.", "Eva says she likes the books.", "说这句话的是 Eva，评价作品的是她爸爸。"],
    ["english.retain-it-is-thought-as-attribution-when-paraphrasing-a-science-claim", "转述 it is thought 引出的说法时保留归因语气", "80-14", "1", "Note/Log", "It ~is thought~ to be a cloud.", "The log records a light.", "Some think it is a cloud.", "The log proves it is a cloud.", "引述推断要保留来源语气。"],
    ["english.sh9-ideas-report-a-translation-note-with-its-degree-of-certainty", "转述英文译介注释时保留来源、时代和判断语气", "80-15", "1", "译注/目录", "The text ~may~ date from 1600.", "New translation: 2018.", "The note suggests a date near 1600.", "The text was certainly written in 2018.", "译注估计原作年代，目录记录新译本年份。"]
  ].forEach(install);
  [
    ["english.pep-three-upper-fruit-choice", "从否定答语后找出真正喜欢的水果", "81-0", "1", "likes bananas/提问与喜好分开记录。", "Do you like bananas?", "~No~. I like oranges.", "Likes oranges", "Likes bananas", "No 回答原问题，I like 后才是喜欢的水果。"],
    ["english.pep-three-upper-correction", "从 No 后的英语说明改正亲属猜测", "81-1", "2", "the man is her uncle/对照称呼。", "Is he your brother?", "No. He's ~my uncle~.", "Her uncle", "Her brother", "先排除兄弟，再确认叔伯。"],
    ["english.jieli5a-fruit-keep-the-questioned-item-with-a-negative-and-replacement", "拒绝一个选项后，另记明确的新偏好", "81-2", "1", "wants melon/看拒绝的是哪一种。", "Would you like some melon?", "~No~, thanks. I like pears.", "Prefers pears", "Wants melon", "拒绝的是甜瓜，明确喜欢的是梨。"],
    ["english.jieli5a-life-keep-a-negative-action-answer-apart-from-the-actual-activity", "把否定答复与后来指出的实际活动分开", "81-3", "1", "is drawing now/只记录当前活动。", "Are you drawing?", "~No~. I'm reading comics.", "Reading comics", "Drawing comics", "漫画在这里是读的对象。"],
    ["english.jieli5a-rev2-reconstruct-the-activity-question-behind-a-negative-correction", "从否定和更正还原问过的动作", "81-4", "2", "they are writing/注意复数主语。", "Are they singing?", "No, ~they're writing~.", "They are writing.", "They are singing.", "Are 引出的唱歌猜测被否定，实际是两人在写字。"],
    ["english.jieli5b-direct-no-before-a-noun-and-no-as-a-short-answer", "读懂 no + 名词的「没有」，再与简短否定回答区别", "81-5", "1", "bought a box/一个 no 后有名词，一个独立作答。", "There are ~no~ pens in the box.", "Did you buy a box? ~No~.", "No pens. No purchase.", "Bought an empty box.", "没有笔和没有买盒子分别由两处 no 说明。"],
    ["english.jieli5b-facility-keep-an-explicit-no-separate-from-the-named-alternative", "从“没有这一项、另有一项”分别填写学校设施", "81-6", "0", "has a pool/别把空白当作否定。", "There is ~no gym~.", "We have a playground.", "Pool unknown", "No pool", "提到了体育馆和操场，没有谈到游泳池。"],
    ["english.jieli5b-holiday-distinguish-did-not-visit-from-a-claim-the-place-does-not-exist", "从没去过该处与该处不存在之间作出区分", "81-7", "0", "the zoo is closed/分开记录行动和场所状态。", "Have you been to the zoo?", "No, ~never~.", "No visit", "No zoo", "没去过不能说明场所停业或不存在。"],
    ["english.pep5b11-now-p51", "用否定后的补充句纠正动作猜测", "81-8", "2", "the cat is resting/检查动作。", "Is the cat running?", "No. It's ~sleeping~.", "Asleep", "Running", "后一句把奔跑的猜测改为睡觉。"],
    ["english.report-confirmed-and-negative-facts-with-statements", "用肯定与否定陈述说清事实", "81-9", "1", "boys are at home now/要保留时间限制。", "The boys ~aren't~ at home now.", "They're at school.", "At school now", "Never at home", "否认此刻在家不能扩大为从不在家。"],
    ["english.fj6b-wish-p46", "否定一种职业后补充另一种", "81-10", "2", "wants to be a cook/记录职业打算。", "A doctor? No.", "I ~want to be a cook~.", "Plans to be a cook", "Already a doctor", "未来打算不能记成已经从事的工作。"],
    ["english.jieli6a-correct-a-wrong-sports-guess-with-the-current-event", "用英语先否定猜错的体育项目，再说明实际项目", "81-11", "1", "they play tennis/两种运动名称不同。", "Do they play tennis?", "~No~, they play table tennis.", "They play table tennis.", "He plays tennis.", "使用 they，并按更正记为乒乓球。"],
    ["english.jieli6a-distinguish-absence-from-inaccessibility-in-a-story", "从英语故事中区分“没有”和“有却够不到”", "81-12", "2", "chalk in cupboard/分开两个地点。", "There's no chalk ~in class~.", "It's ~in the cupboard~, too high up.", "Chalk out of reach", "No chalk anywhere", "柜中有，但位置太高。教室里没有不等于各处都没有。"],
    ["english.jieli6b-look-p2", "用否定回答排除近似颜色", "81-13", "1", "shirt is all blue/核对完整颜色。", "Is the shirt all blue?", "~No~. It's blue and white.", "Two colours", "Blue only", "答话否定的是纯蓝，保留蓝白两色。"],
    ["english.pep-seven-upper-distinct-corrected-guess", "根据英语文字稿的否定回答修正实物记录", "81-14", "1", "this is a duck/注意两处指向。", "A duck? ~No~, it's a goose.", "The duck is in the pond.", "Goose here, duck in pond", "Duck here, goose in pond", "先改正眼前的动物，随后交代鸭子的位置。"],
    ["english.pep7-clubs-distinguish-contradicted-and-unstated-vlog-claims", "用视频稿证据区分说反了与没有提到的说法", "81-15", "0", "Dad filmed it/到场和拍摄是两件事。", "I rehearsed ~with friends~.", "Dad came to watch.", "Filming unknown", "Dad filmed it", "独自排练与原话冲突，是否拍摄没有交代。"]
  ].forEach(install);
  [
    ["english.countable-food-quantity", "按名词可数性选择数量问法", "82-0", "apple:3", "apple/apples", "Put out ~three~ apples.", "How ___ apples are there?", "many", "much", "逐个数苹果用 many。问水量可以用 how much water。"],
    ["english.fltrp-wusi-seven-upper-distinct-quantity-interview", "在英文访谈中按可数性表达数量和足够程度", "82-1", "cup:2", "glass of milk/glasses of milk", "Two glasses give me enough energy.", "I have ___ energy.", "enough", "a few", "milk 和 energy 在这里不按个数。glasses 才是数的对象。"],
    ["english.use-a-few-and-a-little-for-small-food-quantities", "按食物名词的可数性用 a few 和 a little 说明少量", "82-2", "egg:3", "egg/eggs", "Three eggs and a little milk.", "We need ___ eggs.", "a few", "a little", "可逐个数的 eggs 用 a few，少量牛奶用 a little milk。"],
    ["english.pep-three-upper-amounts", "把连续的 How many 问答按物品分别记数", "82-3", "apple:1", "apple/apples", "Four bananas and ~one apple~.", "How many bananas?", "Four.", "Five.", "上方只摆苹果，香蕉单独记录，不能把两类相加。"],
    ["english.beijing-three-lower-limit-an-accepted-offer-to-one-piece", "在英语递食对话中听懂接受后补说的数量", "82-4", "cake:1", "cake/cakes", "Yes, please. Just ~one~ cake.", "How many cakes did she accept?", "One.", "None.", "先接受，再用 one 限定数量。"],
    ["english.fj6b-count-p4", "根据数量介绍冰雪展", "82-5", "child:6", "visitor/visitors", "One ice city. ~Six visitors~ here.", "There ___ many visitors.", "are", "is", "按访客数选复数谓语，不按冰城数量。"],
    ["english.fj6b-room-p51", "按房间数量回答楼层问题", "82-6", "room:2", "lab/labs", "Two labs on the third floor.", "How many labs are on floor three?", "Two.", "Three.", "楼层号码和实验室总数要分栏记。"],
    ["english.fltrp-wusi-six-upper-distinct-count", "在英语饮食小测中根据计量对象选择 how much 或 how many", "82-7", "cup:4", "cup of tea/cups of tea", "Four cups of tea.", "How ___ tea is in the pot?", "much", "many", "按杯数问用 how many cups，直接问茶量用 how much tea。"],
    ["english.fltrp-wusi-six-upper-distinct-leftovers", "根据英文冰箱清单选择食材询问和回答形式", "82-8", "bottle:2", "bottle of milk/bottles of milk", "Two bottles in the fridge.", "How ___ bottles are left?", "many", "much", "bottles 为复数可数名词。"],
    ["english.fltrp-wusi-six-upper-distinct-pieces", "用 piece of 给英文不可数名词计数", "82-9", "sheet:3", "piece of news/pieces of news", "Three pieces of news.", "I have three ___ of news.", "pieces", "piece", "news 在此不能简单加 s，三条消息让 piece 变复数。"],
    ["english.fltrp-wusi-six-upper-distinct-shopping-list", "根据英文烹饪对话判断现有食材与所需数量的差额", "82-10", "apple:5", "apple/apples", "We have ~five~. We need six.", "How many ~more~ apples do we need?", "One.", "Six.", "先摆已有的五个，目标是六个，所以只缺一个。"],
    ["english.she54-six-upper-distinct-quantity-choices", "根据英语早餐对话中食物的形式选择数量短语", "82-11", "cup:3", "cup of juice/cups of juice", "Set out three cups of juice.", "A few ___ of juice, please.", "cups", "cup", "a few 后面用可数名词复数，juice 不变。"],
    ["english.fltrp-wusi-seven-upper-distinct-advice-noun", "在英文故事人物对话中用量词表达一条建议", "82-12", "sheet:1", "piece of advice/pieces of advice", "Give one piece of advice.", "May I give you ___?", "a piece of advice", "an advice", "advice 在这里不可数，一条用 a piece of。"],
    ["english.little-few-and-a-little-a-few-in-food-context", "用 little、few、a little 与 a few 说清食材余量和语气", "82-13", "rice:2", "spoonful of rice/spoonfuls of rice", "Two spoonfuls. Some rice is left.", "We still have ___ rice. 还有一点。", "a little", "a few", "rice 用 a little 表还剩一点。little 则偏向所剩无几。"],
    ["english.yilin-seven-upper-distinct-portion-noun", "用英语量词短语记录不可数食品的份数", "82-14", "cup:3", "cup of tea/cups of tea", "Tea for three. One cup each.", "Please bring three ___.", "cups of tea", "cup of teas", "数杯数时 cups 变复数。"]
  ].forEach(install);
  [
    ["english.read-common-irregular-noun-plurals-on-labels", "辨认常见不规则名词复数并与数目对应", "83-0", "child:3", "child/children", "Three children are here.", "One child, three ___.", "children", "childs", "child 的复数是不规则形式 children。"],
    ["english.yilin-seven-upper-distinct-plural-classes", "给英文可数名词区分规则复数和特殊复数", "83-1", "book:2", "book/books", "Two books for two children.", "Two ___ are on the desk.", "books", "book", "book 规则加 s，child 的复数则换词形。"],
    ["english.yilin3-accept-both-textbook-listed-mango-plurals-on-equivalent-labels", "核对英语词卡时识别教材列出的两种 mango 复数形式", "83-2", "mango:4", "mango/mangoes", "Four mangoes.", "Which other plural is also used?", "mangos", "mango's", "mangoes 和 mangos 都可用，撇号不构成这里的复数。"],
    ["english.beijing-three-lower-keep-a-pair-in-the-plural", "给一条裤子或一双袜子选英语复数问答", "83-3", "sock:1", "pair of socks/pairs of socks", "One pair of socks.", "Where ___ my socks?", "are", "is", "问的是 socks，用 are。问一双作为整体才看 pair。"],
    ["english.introduce-one-or-two-facial-features", "用英语介绍一个鼻子与两只眼睛", "83-4", "eye:2", "eye/eyes", "One nose and two eyes.", "I have one ___ and two eyes.", "nose", "noses", "one 后用单数，two 后用复数。"],
    ["english.pep-three-lower-distinct-mystery-number", "用英文单复数问答辨认摸到的一件或多件物品", "83-5", "sport:3", "ball/balls", "I can feel three balls.", "What ___ these?", "are", "is", "these 指复数物品，配 are。"],
    ["english.pep-three-upper-plurals", "从家庭小诗中辨认 brother 和 brothers 的数量差别", "83-6", "child:2", "brother/brothers", "Lee has two brothers.", "Lee has more than one ___.", "brother", "brothers", "说 two brothers 时用复数。more than one 后接单数名词。"],
    ["english.regular-plural-word-endings", "按词尾形式拼写常见规则复数", "83-7", "box:3", "box/boxes", "Please count three boxes.", "The plural of box is ___.", "boxes", "boxs", "box 末尾是 x，复数加 es。"],
    ["english.jieli5b-facility-build-a-question-from-an-explicit-single-room-or-an-unspecified-number", "按询问一间还是若干间构造完整英语问句", "83-8", "room:4", "room/rooms", "There are four rooms.", "How many ___ are there?", "rooms", "room", "how many 询问数量，后接复数 rooms。"],
    ["english.jieli5b-room-introduce-a-room-with-counted-furniture-and-a-separate-property", "房间介绍中分别写家具数量及局部特征", "83-9", "desk:2", "desk/desks", "Two desks. Each has four legs.", "How many legs on ~each desk~?", "Four.", "Eight.", "问每一张，不是两张的总数。"],
    ["english.apply-irregular-noun-plurals-from-context", "在英语阅读与记录中根据对象和数目选不规则复数", "83-10", "mouse:2", "mouse/mice", "I saw two mice.", "One mouse ran. Both ___ hid.", "mice", "mouses", "表示动物时复数用 mice。"],
    ["english.pep-seven-upper-distinct-end-index", "借英语词表尾部的词形区分单复数歧义", "83-11", "child:2", "woman/women", "Two women walked in.", "I saw two ___.", "women", "womens", "women 已经是复数，无需追加 s。"],
    ["english.pep-seven-upper-distinct-number-sheep", "从小学英语词表回顾中辨别 sheep 的数量", "83-12", "sheep:5", "sheep/sheep", "There are five sheep.", "Five sheep ___ in the field.", "are", "is", "sheep 单复数同形，用 five 判断数量。"],
    ["english.fltrp-wusi-nine-distinct-transport-means", "按限定词和谓语核对英语 means 表示一种或多种方式", "83-13", "sheet:2", "means/means", "Two means of travel.", "These means ___ useful.", "are", "is", "means 单复数同形，these 表示多种。"],
    ["english.sh9-index-carry-a-plural-entry-label-into-a-pair-count-and-agreement", "根据词表 [pl.] 标签和 a pair of 判断名称及谓语", "83-14", "scissors:1", "pair of scissors/pairs of scissors", "One pair of scissors.", "This pair of scissors ___ new.", "is", "are", "短语中的中心词是单数 pair，scissors 保留复数形式。"]
  ].forEach(install);
  [
    ["english.state-a-calendar-date-with-on-the-ordinal-of-month", "用 on the 加序数词和月份说明具体日期", "84-0", "19:4", "Run/Art/Rest/Trip", "Find the ~trip~ in May.", "When is it?", "On the 22nd of May.", "On the 22th of May.", "日期用 on，22 的序数形式以 nd 结尾。"],
    ["english.read-race-positions-from-ordinals", "用英文序数词核对比赛名次", "84-1", "1:2", "No. 4/No. 9/No. 2/No. 3", "Find runner ~No. 9~.", "No. 9 came ___.", "second", "ninth", "号码是身份，名次按终点记录。"],
    ["english.read-and-write-higher-english-ordinals-in-birthdays-and-sequences", "读写较大序数词并说明生日次数或序位", "84-2", "64:3", "64 岁/65 岁/66 岁/67 岁", "Find the ~66th~ birthday.", "It's her ___ birthday.", "sixty-sixth", "sixtieth-six", "复合序数只改变最后一个数词。"],
    ["english.bj-three-lower-find-the-third-place-cutoff-in-a-weekend-poll", "用英语报告周末活动前三项时核对第三名", "84-3", "1:3", "Art/Swim/Run/Read", "Find the last of the ~top three~.", "Which activity is third?", "Running", "Reading", "前三项以第三名为止。"],
    ["english.pep5b11-date-p36", "读懂某月第几个星期日的节日表达", "84-4", "1:2", "May 2/May 9/May 16/May 23", "Find the ~second Sunday~ in May.", "Which date is it here?", "May 9", "May 2", "这里的一个格代表一个星期日，第二个星期日不一定是二号。"],
    ["english.pep5b11-ordinal-p39", "用序数词给一组校园活动排序", "84-5", "1:4", "Welcome/Game/Lunch/Show", "Find the show.", "The show is the ___ event.", "fourth", "four", "说排列位置用 fourth。"],
    ["english.pep5b11-ordinal-p44", "按数量与次序选择数词形式", "84-6", "1:3", "A/B/C/D", "Four cards. Mark ~C~.", "C is the ___ of four cards.", "third", "three", "four 是总数，third 是 C 的位置。"],
    ["english.pep5b11-ordinal-p78", "从词表末段分辨相近的序数词", "84-7", "12:2", "A/B/C/D", "Find number ~thirteen~.", "It is the ___ item.", "thirteenth", "thirtieth", "13 对应 thirteenth，30 对应 thirtieth。"],
    ["english.proofread-numeral-suffixes-in-english-ordinal-labels", "核对英文序数数字标记的末尾字母", "84-8", "10:2", "Oct 10/Oct 11/Oct 12/Oct 13", "Find ~October 11~.", "Write the ordinal form.", "11th", "11st", "11、12、13 的序数缩写都用 th。"],
    ["english.jieli6a-separate-announcement-order-from-running-rank", "区分英文播报提到选手的先后与实际赛跑名次", "84-9", "1:3", "Jin/Bo/Lee/Mo", "Lee was mentioned ~first~. Find Lee.", "Where did Lee finish?", "Third.", "First.", "播报先提人名，成绩表才记录实际名次。"],
    ["english.match-athletics-rank-with-event-count-and-grade", "在英语赛果中分清比赛名次、获奖项目数和年级", "84-10", "1:2", "Bo/Ira/May/Tai", "Ira: Grade 8, three prizes. Find Ira.", "Which place did Ira take here?", "Second.", "Third.", "名次看行列，三个奖项与八年级不能用作名次。"],
    ["english.pep-seven-upper-distinct-ordinal-ending", "按参考表核对复合英语序数词的末位变化", "84-11", "20:2", "Art/Trip/Run/Rest", "Find ~Trip~.", "It's our ___ activity.", "twenty-first", "twentieth-one", "21 只把末位 one 换成 first。"],
    ["english.written-ordinal-rank-and-sequence", "按英文序数词定位列表和事件的顺序", "84-12", "1:4", "Pack/Go/Draw/Share", "Find the step ~after Draw~.", "Which step is fourth?", "Share", "Draw", "画画之后是分享，按顺序数到第四格。"],
    ["english.yilin-seven-lower-distinct-compound-ordinal", "按英文序数词表拼写整十与复合序数", "84-13", "30:3", "A/B/C/D", "Find ~C~.", "C is the ___ item.", "thirty-second", "thirtieth-two", "32 用 thirty-second，整十的序数才用 thirtieth。"],
    ["english.pep-nine-upper-distinct-relay-result-update", "用英文接力解说区分暂时领先和裁判确认的胜者", "84-14", "1:1", "Red/Blue/Gold/Green", "Blue led early. Find the ~final winner~.", "The judges' list is above. Who won?", "Red", "Blue", "按裁判最终记录定位。中途领先不代表终点名次。"]
  ].forEach(install);
  [
    ["english.present-simple-third-person-habit-report", "用一般现在时第三人称单数报告日常习惯", "85-0", "read/reads", "Mia/Mia and Jo", "at home", "Every night, Mia ___ a story.", "reads", "read", "Mia 是第三人称单数，肯定句用 reads。"],
    ["english.fltrp-wusi-six-upper-distinct-routines", "在英文早晨作息中随主语选择一般现在时动词形式", "85-1", "walk/walks", "Jo/Jo and Li", "to school", "Jo and Li ___ to school.", "walk", "walks", "两个人一起步行，主语是复数。"],
    ["english.fltrp-wusi-seven-upper-distinct-timetable-future", "用一般现在时说明英语活动日程里的起止时间", "85-2", "start/starts", "Class A/Classes A and B", "at ten", "The class ___ at eleven.", "ends", "end", "日程中的一节课作主语，起止都按第三人称单数。"],
    ["english.kepu8-lower-future-time-trigger", "在未来时间从句中选择一般现在时", "85-3", "arrive/arrives", "Lee/Lee and Ana", "at noon", "I'll call when Lee ___ tomorrow.", "arrives", "will arrive", "将来时间从句用一般现在时，Lee 后动词变形。"],
    ["english.match-like-doing-to-person-and-activity", "在说兴趣时按人称选 like 或 likes 并保留活动", "85-4", "like/likes", "Lin/Lin and Tai", "painting", "I like painting. Lin ___ it too.", "likes", "like", "主语换成 Lin，保留原来的活动。"],
    ["english.pep-four-upper-original-friend-s", "主语从 I 换成 my friend 时改写动作词", "85-5", "play/plays", "May/May and Bo", "chess", "I play. My friend ___ too.", "plays", "play", "单个朋友是第三人称单数。"],
    ["english.jieli5a-fruit-report-a-classmate-preference-with-matching-subject-and-verb", "将访谈的 I like 改为人名加 likes 并保留来源", "85-6", "like/likes", "Ben/Ben and Max", "swimming", "Ben says, “I like it.” Ben ___ it.", "likes", "like", "转述时主语从 I 换成 Ben。"],
    ["english.jieli5a-time-use-has-goes-and-gets-up-with-their-matching-daily-events", "用 has、goes to 和 gets up 表达不同的一日动作", "85-7", "get/gets", "Ann/Ann and Li", "up early", "Ann ___ breakfast, then goes out.", "has", "have", "依次是 gets up、has breakfast、goes out。"],
    ["english.fltrp-seven-upper-distinct-does-base", "在英语一般现在时否定与问句中用助动词承接人称变化", "85-8", "run/runs", "Al/Al and Bo", "every day", "Does Al ___ every day?", "run", "runs", "does 已经体现人称，后面还原为 run。"],
    ["english.fltrp-seven-upper-distinct-partner-hobby", "把英语同伴爱好记录准确改写成第三人称", "85-9", "enjoy/enjoys", "Ada/Ada and Lin", "skating", "Ada ___ skating with Lin.", "enjoys", "enjoy", "with Lin 说明和谁一起，主语仍是 Ada。"],
    ["english.fltrp-seven-upper-distinct-third-ending", "根据词尾和主语写出英语动词第三人称单数", "85-10", "watch/watches", "Lee/Lee and Jo", "TV after school", "Lee ___ the news at six.", "watches", "watchs", "watch 在此用 -es。"],
    ["english.pep-seven-upper-distinct-does-reset", "把第三人称英语陈述改成问句和否定句", "85-11", "write/writes", "Fay/Fay and Bo", "at home", "Fay doesn't ___ at school.", "write", "writes", "否定句由 does 承担变化，write 用原形。"],
    ["english.present-simple-for-a-published-timetable", "用一般现在时转述已公布的未来日程", "85-12", "leave/leaves", "Bus A/Buses A and B", "at six", "Bus A ___ at six tomorrow.", "leaves", "leave", "按公布班次叙述，主语是单数。"],
    ["english.yilin-seven-upper-distinct-hobby-subject", "给英语爱好表中单人和多人选配一般现在时动词", "85-13", "collect/collects", "Jo/Jo and Ben", "stamps", "Both friends ___ stamps.", "collect", "collects", "both friends 是复数。"],
    ["english.yilin-seven-upper-distinct-spelling-third", "看词尾前一个字母选择英语第三人称单数的拼写", "85-14", "study/studies", "Mei/Mei and Jin", "English", "Mei ___ but her friend plays.", "studies", "studys", "辅音字母加 y，变 y 为 i 加 es。play 中 y 前是元音字母。"]
  ].forEach(install);
  [
    ["english.fltrp-wusi-seven-upper-distinct-interrupted-event", "用英文过去进行时和一般过去时区分背景动作与插入事件", "86-0", "05/33", "看书/铃响", "I ~was reading~.", "The bell ~rang~.", "I was reading when it rang.", "I rang when the book read.", "铃响是短事件。阅读是当时正在发生的背景。"],
    ["english.past-progressive-background", "用过去进行时交代过去某时正在发生的背景", "86-1", "16/44", "做饭/拍照", "They ~were cooking~.", "I ~took~ a photo.", "They were cooking then.", "They started after the photo.", "拍照时他们已经在做饭。"],
    ["english.kepu8-lower-recover-a-task-interrupted-by-an-outage", "从英文断网对话中还原中断前正在做的事", "86-2", "03/33", "发言/断网", "Nia ~was speaking~ online.", "The connection ~dropped~.", "Nia was speaking just before it.", "Nia started after the break.", "断网前是 Nia 在发言，片段终止未说明她发言完毕。"],
    ["english.she54-seven-lower-distinct-parallel-observation", "把英文观察者的动作和动物同时发生的动作配对", "86-3", "15/24", "记录/游泳", "At eight I ~was taking notes~.", "The ducks ~were swimming~.", "Both were happening at eight.", "The ducks had gone by eight.", "两段活动有重叠，观察者在记录，鸭子在游泳。"],
    ["english.express-overlap-or-a-point-event-with-while-and-when", "按过去动作的重叠或瞬间发生连接分句", "86-4", "04/26", "作画/唱歌", "I ~was drawing~.", "Ben ~was singing~.", "Ben sang while I was drawing.", "Ben began after I finished.", "下行在上行过程中开始，while 能连接重叠的活动。"],
    ["english.fltrp-eight-upper-distinct-past-progressive", "用过去进行时问答过去某时刻自己正在做的事", "86-5", "05/33", "学习/电话响", "I ~was studying~ at five.", "The phone ~rang~ at five.", "What were you doing at five?", "What did you do next?", "问五点当时正在做什么，用 were you doing。"],
    ["english.fltrp-eight-upper-distinct-when-interrupt", "在英语 when 叙述中判断突然插入的事件", "86-6", "16/22", "骑车/下雨", "We ~were cycling~ home.", "It ~started~ to rain.", "It started while we were riding.", "We only rode after the rain.", "雨开始时，骑车已在进行。"],
    ["english.ljpep-eight-upper-distinct-background-action", "按天气事件发生的时刻核对英语对话中谁正在做什么", "86-7", "04/22", "等车/起风", "Jo ~was waiting~ for the bus.", "The wind ~rose~.", "Jo was waiting when it rose.", "Jo made the wind rise.", "同一时刻发生的事不必有因果关系。"],
    ["english.ljpep-eight-upper-distinct-completion-boundary", "比较英语一般过去时与过去进行时对动作完成情况的说明", "86-8", "16/33", "读一本书/来访", "She ~was reading~ a book.", "Her friend ~arrived~.", "She was in the middle of reading.", "She had finished it by then.", "进行时只说明当时在读，不能据此断言读完了。"],
    ["english.pep-eight-lower-distinct-past-interview-timing", "从英文多段采访区分同一事件发生时各人正在做的事", "86-9", "04/24", "Ana 走路/Bo 做饭", "Ana ~was walking~ at noon.", "Bo ~was cooking~ at noon.", "Bo was cooking as Ana walked.", "Ana was cooking at noon.", "时间一致，受访者与动作不能交换。"],
    ["english.sh8-appendix-edit-concurrent-actions-and-one-short-event", "在英语日志中校订两个同时动作和一个短事件", "86-10", "05/26", "写作/朗读", "I ~was writing~ when the bell rang.", "Kai ~was reading~ then too.", "Both were busy at the bell.", "Only Kai was busy then.", "写和读是两项背景活动，rang 说明短事件。"],
    ["english.sh8-space-correct-a-past-continuous-report-by-separating-an-ongoing-action-and-an-interruption", "为英语记录分别写已在进行的动作和短时事件", "86-11", "06/55", "画图/灯灭", "I ~was drawing~ a map.", "The lights ~went out~.", "I was drawing when it went dark.", "I only started in the dark.", "灯灭时画图已在进行。"],
    ["english.sh8-space-interview-a-specific-crew-member-at-a-time-inside-a-shared-schedule-grid", "按航天多人日程用过去进行时回答某时刻某人在做什么", "86-12", "05/24", "记录/检查", "At two Lin ~was taking notes~.", "At two Jo ~was checking a screen~.", "At two Jo was checking a screen.", "At two Lin was checking a screen.", "同一时刻要按航天日程分清谁负责检查。"],
    ["english.yilin-eight-upper-distinct-past-backdrop", "用英文过去进行时描述天气变化前的现场背景", "86-13", "15/33", "收衣服/飘雪", "They ~were bringing clothes in~.", "Snow ~began~ to fall.", "They were busy before the snow.", "They started after the snow.", "飘雪是记录中的短事件，之前已开始收衣服。"],
    ["english.yilin-eight-upper-distinct-while-when", "辨析英语过去进行时叙事中的同时动作与突然插入", "86-14", "05/33", "步行/看见鸟", "I ~was walking~ with Fay.", "We ~saw~ a bird.", "We saw it while we were walking.", "We walked only after we saw it.", "看见鸟发生在步行期间，saw 叙述插入的事件。"]
  ].forEach(install);
  [
    ["english.pep-three-upper-family-branches", "从英语家庭树的连线分清同胞与表亲", "87-0", "68", "Eli 的表亲", "Kit and I have ~the same parents~.", "My uncle Joe has a daughter, ~Zoe~.", "Zoe is Eli's cousin.", "Kit is Eli's cousin.", "Eli 和 Kit 的父母相同，Zoe 在另一支。"],
    ["english.beijing-three-upper-count-parents-and-the-speaker-on-a-family-board", "读英语家庭名单时数全 parents 和说话人", "87-1", "83", "Zoe 的姑父 Ted", "Zoe: My ~parents~ and I came.", "Uncle Ted ~joined us~.", "Four people came.", "Three people came.", "parents 是两人，另有 Zoe 和 Ted。"],
    ["english.pep-three-upper-baby-sister", "读懂英文家庭名单里连用的两个词只指一人", "87-2", "62", "Eli 的母亲", "Eli: My ~mum Uma~ is here.", "My brother Kit is here too.", "Mum Uma names one person.", "Mum and Uma are two people.", "亲属称呼和姓名连写指同一人。"],
    ["english.pep-three-upper-family-list", "从英语家庭短句读出 me 也在名单中", "87-3", "67", "Eli 的兄弟 Kit", "Eli: Kit and ~me~ in the photo.", "Two faces. No one else.", "Two children", "Only Kit", "me 指说话人 Eli，也在名单中。"],
    ["english.pep-three-upper-family-tree-talk", "以 me 为起点讲自己的英语家庭树", "87-4", "74", "Kit 的舅舅", "Kit: My mother is Uma.", "~Her brother~ is Joe.", "Joe is Kit's uncle.", "Joe is Kit's brother.", "先向上找到 Uma，再沿旁支查她的兄弟。"],
    ["english.pep-three-upper-short-names", "把同一位家人的两种英语称呼放在一起", "87-5", "85", "Zoe 的母亲", "Zoe: I call Lia ~Mum~.", "Joe calls her ~Lia~.", "Mum and Lia are the same person.", "Mum and Lia are sisters.", "两处称呼都指右侧的 Lia。"],
    ["english.sibling-term-explicit-age-clue", "根据上下文确定英语里的兄弟姐妹是否年长", "87-6", "76", "Kit 的哥哥", "Kit: I'm nine.", "My brother Eli is ~eleven~.", "Eli is older.", "Kit is older.", "兄弟关系由家庭树给出，年龄靠两句比较。"],
    ["english.jieli4-vocab-recognize-grandma-and-grandpa-by-following-two-family-links", "沿两层亲属关系识别 grandma 和 grandpa", "87-7", "60", "Eli 的外婆", "Eli: Uma is my mum.", "~Her mother~ is Mae.", "Mae is Eli's grandma.", "Mae is Eli's sister.", "从 Eli 往上经过母亲，再到母亲的母亲。"],
    ["english.jieli5b-direct-grandparent-from-a-family-tree-clue", "根据家庭树用 grandparent 概括父母的父亲或母亲", "87-8", "81", "Zoe 的爷爷", "Zoe: My dad is Joe.", "~His father~ is Roy.", "Roy is a grandparent.", "Roy is Zoe's father.", "爷爷、奶奶、外公和外婆都可以用 grandparent 表示。"],
    ["english.fltrp-wusi-six-upper-distinct-family-tree", "沿英文家庭树从同辈向上找父母和祖辈", "87-9", "71", "Kit 的外公", "Kit: Mum is Uma.", "Roy is ~her father~.", "Roy is Kit's grandpa.", "Roy is Kit's dad.", "用两代的连线检查，不能停在父母一层。"],
    ["english.fltrp-wusi-six-upper-distinct-family-web", "读英文家庭网页时分清住在一起的亲属和来访者", "87-10", "82", "Zoe 来访的姑姑", "Zoe: I live with my parents.", "Aunt Uma ~visits~ on Fridays.", "Uma is a visitor.", "Uma lives with Zoe.", "亲属关系来自树，居住情况来自短句。"],
    ["english.pep-seven-upper-distinct-family-voice", "从家庭合影介绍中追踪说话人的亲属关系", "87-11", "63", "Eli 的爸爸", "Eli: I'm beside ~my father~.", "His name is ~Ted~.", "Ted is Eli's father.", "Ted is Eli's uncle.", "沿 Eli 所在的一支向上一层，找 Ted。"],
    ["english.pep-seven-upper-distinct-kin-branches", "沿英文家庭树分支辨别同辈关系", "87-12", "78", "Kit 的表亲", "Kit: Uma and Joe are siblings.", "Joe's child is ~Zoe~.", "Kit and Zoe are cousins.", "Kit and Zoe are sisters.", "父母辈是兄妹，两个孩子是表亲。"],
    ["english.pep-seven-upper-distinct-sibling-terms", "读小学英语亲属词时区分性别信息和长幼信息", "87-13", "67", "Eli 的兄弟", "Eli: Kit is my ~brother~.", "I didn't say how old he is.", "Age order unknown", "Kit must be older", "本题只看这段话。brother 自身不说明年龄顺序。"],
    ["english.pep-eight-lower-distinct-speaker-clues", "用英文留言中的亲属称谓与职业线索推断发言人", "87-14", "82", "Zoe 的姑姑", "Zoe: My aunt is a ~pilot~.", "Message: I'm your dad's ~sister~.", "Uma wrote the message.", "Lia wrote the message.", "父亲 Joe 的姐妹是 Uma，职业信息与称谓一起核对。"]
  ].forEach(install);
  [
    ["english.fltrp-seven-lower-distinct-happy-initials", "从英文短诗的行首和场景找出快乐主题", "88-0", "1", "快乐/畏惧/责备", "~Joy~ on my tongue, a pear to share.", "~Joy~ in our feet as we climb the stair.", "Joy in everyday things", "A frightening journey", "开头重复 Joy，分享水果和一起上楼给出日常场景。"],
    ["english.jieli5b-song-tell-a-sound-word-from-the-action-reported-in-a-song", "阅读歌谣时分清拟声词和叙述中的动作", "88-1", "3", "颜色/远近/声音", "~Tick, tick~, the lid taps the tin.", "I ~lift~ it up. The steam slips in.", "Tick copies a sound.", "Lift copies a sound.", "tick 模仿声音，lift 是动作。"],
    ["english.fltrp-seven-lower-distinct-nature-verse", "从英文自然诗的意象中推断描写对象", "88-2", "2", "岩石/露水/风", "On grass I hold a ~drop of sky~.", "The morning sun soon ~drinks me dry~.", "A drop of dew", "A stone on a hill", "草叶上的小水珠映出天空，日出后消失。"],
    ["english.yilin-seven-lower-distinct-home-poems", "比较英文家庭短诗中相同感情的不同表达", "88-3", "3", "告别/争吵/关爱", "Dad ~wraps~ my lunch in blue.", "Mum ~saves~ the warmest seat for me.", "Two acts of care", "A family argument", "两句动作不同，都在为家人着想。"],
    ["english.yilin-seven-lower-distinct-moon-memory", "辨认英文故乡诗中触发回忆的景物", "88-4", "1", "回忆/路线/比赛", "An old ~bridge~ shakes in the rain.", "I ~hear my childhood~ there again.", "The bridge brings back memories.", "The bridge shows a new road.", "眼前的桥牵出童年声音。"],
    ["english.pep-eight-upper-distinct-home-image", "把英文小诗里的归家意象与家人的具体行动相联系", "88-5", "2", "迷路/等候/拒绝", "One ~lamp~ stays by the gate.", "Dad ~keeps it on~ till I come home.", "Light stands for waiting.", "No one expects me.", "门口留灯的动作和等待归家相呼应。"],
    ["english.sh8-help-explain-a-repeated-image-within-an-english-kindness-poem", "用对应诗句解释英语诗歌里反复出现的意象", "88-6", "1", "传递/计数/争执", "A ~seed~ of kindness in my hand.", "I pass the ~seed~ to you.", "Kindness can travel.", "The speaker counts seeds.", "反复出现的种子和 pass 一起支撑善意传递的解释。"],
    ["english.sh8-help-match-an-english-poem-theme-to-text-instead-of-an-author-biography-note", "给英语诗歌主题匹配正文依据并识别作者注", "88-7", "2", "作者住址/成长/书价", "My ~small steps~ cross a garden.", "My ~long steps~ reach a hill.", "The steps suggest growing.", "These lines give an address.", "步幅和范围有变化，可支持成长。作者住址需另外查证。"],
    ["english.she-eight-lower-distinct-verse-echo", "从英文诗节中反复出现的意象读出话语留下的影响", "88-8", "2", "测量/话语影响/水温", "Your words fall like ~pebbles~.", "Their ~rings~ still reach my shore.", "Words have a lasting effect.", "The poem measures water.", "石子和仍在传来的波纹把话语影响写成可见的变化。"],
    ["english.yilin-eight-upper-distinct-poem-shift", "从英文四季诗的光线和落叶线索识别季节过渡", "88-9", "3", "冬春/春夏/夏秋", "Long bright evenings ~grow short~.", "One gold leaf ~lets go~.", "From summer towards autumn", "From winter towards spring", "傍晚亮的时间变短，金黄落叶共同提示转入秋天。"],
    ["english.yl-eight-contrast-seasonal-signals-in-two-stanzas", "根据两组英语诗句的细节读出季节转换", "88-10", "1", "冬春/秋冬/夏秋", "An ~icy~ path begins to run.", "Green tips ~push through~ the snow.", "Spring is arriving.", "Winter is just beginning.", "冰融与新芽共同支持春天到来。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-metaphors", "比较两段英文小诗时辨认比喻和共同主题", "88-11", "2", "交通/陪伴/交易", "A friend is ~a roof~ in the rain.", "A friend is ~a bench~ when I tire.", "Both images suggest support.", "Both name a train station.", "避雨与歇脚分别用比喻写朋友提供的支持。"],
    ["english.lyric-repetition-and-word-choice-support-a-reading", "从短英语诗歌的重复和用词说明一种有据的理解", "88-12", "3", "急躁/厌倦/耐心", "~Again~ I fold the crooked wing.", "~Again~ I try to make it fly.", "The speaker keeps trying.", "The speaker gives up at once.", "重复的 again 和 try 支持持续尝试这一种解释。"],
    ["english.sh9-food-compare-how-two-english-poems-show-not-merely-name-the-work-behind-food", "比较两段英语诗如何用可见细节表现食物背后的劳动", "88-13", "2", "买卖/劳作/航行", "Her sleeves are ~wet~ beside the rice.", "His hands wear ~flour~ like gloves.", "Both show work behind food.", "Both describe sleeping.", "湿袖和沾粉的手给出可见的劳动痕迹。"],
    ["english.yilin-nine-upper-distinct-dream-distance", "从英语诗中意象的变化读出梦想与行动的关系", "88-14", "1", "行动/放弃/迁居", "At night my ~dream~ is a small boat.", "At dawn I ~cut the first board~.", "The dream leads to action.", "The dream is abandoned.", "从想象中的船过渡到锯下第一块木板。"]
  ].forEach(install);
  [
    ["english.contextual-polite-request", "按场合选择请求和回答", "89-0", "2", "问天气/借尺子", "Is it raining?", "May I ~borrow~ your ruler?", "Sure. Here you are.", "Yes, the sky is clear.", "请求借用时可以答应并递给对方。问天气不能这样回应。"],
    ["english.thank-apology-response", "按场合回应感谢或道歉", "89-1", "1", "致谢/道歉", "Thank you ~for helping~.", "Sorry I'm late.", "You're welcome.", "I'm late too.", "回应感谢可以用 You're welcome。"],
    ["english.fltrp-wusi-six-upper-distinct-welcome", "根据英文见面场合选择欢迎与欢迎回来的表达", "89-2", "2", "首次见面/老同学返校", "I'm new here.", "It's good to be ~back~.", "Welcome back!", "Nice to meet you for the first time!", "第二位原先来过，back 的语气合适。"],
    ["english.pep-four-lower-original-decline-and-ask", "分清餐桌上婉拒的物品和新请求", "89-3", "1", "餐桌/换书", "More soup? No. ~Water~, please.", "Would you like my book?", "Here's some water.", "Here's more soup.", "婉拒的是汤，要的是水。"],
    ["english.fltrp-wusi-eight-upper-distinct-polite-boundary", "从英语同伴故事中辨认保留个人选择的礼貌回应", "89-4", "2", "接力规则/个人选择", "We need four runners.", "I ~prefer~ to watch.", "That's fine. You can watch.", "You must run anyway.", "对方表达个人偏好，合适的回应保留选择。"],
    ["english.shanghai-wusi-nine-upper-distinct-stance", "在英文污染讨论中判断礼貌回应表达赞同还是异议", "89-5", "1", "不同意/赞同", "I see, ~but~ we still need tests.", "I agree with all of it.", "Let's check the evidence.", "So you fully agree.", "第一人礼貌地保留异议，but 后面才是关键。"],
    ["english.pep-three-upper-visit-order", "按英语做客清单安排入门、相处和告别", "89-6", "2", "进门/告别", "Hello! Lovely to see you.", "It's time for us to ~go~.", "Thanks for having us.", "Please let us in.", "告别可向主人致谢。"],
    ["english.ljpep-eight-upper-distinct-dinner-timeline", "将英语做客建议放入用餐前、中、后的正确栏目", "89-7", "1", "用餐前/用餐后", "Dinner will start ~soon~.", "We've finished eating.", "I'll wash my hands first.", "I enjoyed that meal.", "尚未开餐时可以先洗手。"],
    ["english.pep-eight-lower-distinct-dinner-stages", "给英文做客提示按用餐前、用餐时和餐后归类", "89-8", "2", "用餐中/餐后", "Have some more rice.", "That was our last dish. ~All done~.", "Can I help clear the table?", "Please start cooking dinner.", "餐后可以主动询问是否需要帮忙收拾。"],
    ["english.pep8-communicate-record-a-medium-without-inventing-a-relationship", "把沟通方式和可证实的说话人关系分别登记", "89-9", "1", "校内通话/家庭见面", "This is your ~teacher~ calling.", "Hi, Dad!", "Hello, Miss Yu. I can hear you.", "Hello, cousin. Nice to see you.", "教师身份和电话场合都有文字支持。"],
    ["english.yilin-eight-lower-practice-compliment-purpose", "从英语博客读懂两种赞美回应背后的用意", "89-10", "1", "接受赞美/主动道歉", "Your picture is ~great~!", "I broke your pencil. I'm sorry.", "Thanks. My team helped too.", "No, I broke it.", "致谢并分享功劳用于回应赞美。"],
    ["english.yilin-eight-lower-practice-school-reminder", "在英语入校提醒中核对动作、场合和礼貌要求", "89-11", "2", "离校/进教室", "Goodbye, everyone!", "The class has ~started~.", "May I come in, please?", "Get out now.", "课已开始，礼貌请求进入。"],
    ["english.yilin-eight-lower-practice-utensil-advice", "用英语把具体餐具动作改成礼貌的用餐提醒", "89-12", "1", "用餐时/操场", "The plate is ~beside you~.", "Let's play outside.", "Could you pass the plate, please?", "Give it to me now!", "点明盘子和传递动作，用 could 和 please 提出请求。"],
    ["english.bnu-nine-upper-replace-a-blame-label-with-an-i-message", "把英语争执中的指责改成具体事件、个人感受与倾听邀请", "89-13", "2", "约时间/解决分歧", "See you at five.", "I ~interrupted~ you earlier.", "I felt hurt. Can we talk?", "You always ruin everything.", "针对打断这件事说感受，再邀请交流，避免扩大指责。"]
  ].forEach(install);
  [
    ["english.fltrp-seven-lower-distinct-time-monster", "结合英语标题和正文识别吞掉时间的比喻", "90-0", "2", "吞掉/花费时间/吃午餐", "The queue ~ate my morning~.", "I waited ~three hours~.", "Waiting took a long time.", "I had a huge breakfast.", "三小时的等待解释了整个上午被吞掉的感受。"],
    ["english.jieli5b-holiday-read-a-song-comparison-as-a-description-not-as-a-new-object", "将歌谣中的比拟读成特点，避免多算并未出现的物件", "90-1", "1", "小船/一片叶子/真船", "A leaf is ~a tiny boat~.", "~One leaf~ floats on the pond.", "Only one object is counted.", "A boat and a leaf are there.", "叶子漂动像船，不能再多算一条船。"],
    ["english.she54-six-upper-distinct-family-image", "用英文家庭小诗中的后续诗句解释比喻", "90-2", "2", "大树/父亲/院中植物", "Dad is our ~tree~.", "We rest in ~his care~.", "Dad gives us shelter.", "Dad grows leaves.", "后一句指出父亲给予的关照，对应树荫的保护作用。"],
    ["english.fltrp-seven-lower-distinct-food-bridge", "结合英语饮食交流事例解释 bridge 的比喻义", "90-3", "1", "桥/文化交流/修路", "Lunch built ~a bridge~.", "We ~shared recipes~ from home.", "Food helped us connect.", "We repaired a road.", "交换家乡食谱让人交流，桥指联系作用。"],
    ["english.fltrp-seven-lower-distinct-travel-quotation", "把英文旅行格言中的形象说法对应到体验", "90-4", "2", "新窗口/新的体验/门窗维修", "A trip opens ~a window~.", "I learned ~another way to live~.", "Travel gave a new view.", "A window needed repair.", "旅行拓展视野，用窗口比喻新的认识。"],
    ["english.fltrp-seven-upper-distinct-river-image", "用英文家书中水面的变化解释入学经历的比喻", "90-5", "2", "水面转静/逐渐适应/上游来水", "My first week was ~rough water~.", "By Friday I ~felt at home~.", "School became easier for me.", "A river flooded the school.", "家信里开学的紧张逐渐缓解，水面的变化体现感受。"],
    ["english.she54-seven-upper-distinct-postcard-simile", "按地点、景物和感受整理英文明信片并用明喻描景", "90-6", "1", "镜子/湖面/房间陈设", "The lake is ~like a mirror~.", "I see the ~sky in the water~.", "A calm lake reflects the sky.", "A mirror fell into the lake.", "like 引出明喻，明信片实际写的是湖景。"],
    ["english.yilin-seven-lower-distinct-rock-shapes", "区别英文地貌短文中的真实岩石和外形比喻", "90-7", "2", "石象/岩石外形/活的大象", "A ~stone elephant~ guards the shore.", "The ~rock~ has a long curved tip.", "A rock looks like an elephant.", "An elephant lives on the shore.", "弯曲的岩石突出部分让人联想到象鼻。"],
    ["english.fltrp-eight-upper-distinct-curiosity-key", "读懂英文说明结尾用钥匙形容好奇心的理由", "90-8", "1", "钥匙/好奇心/门锁", "Curiosity is ~a key~.", "A question ~starts a search~.", "Curiosity opens a way to learn.", "A metal key was lost.", "开始探索是比喻中开门的实际所指。"],
    ["english.yilin-eight-upper-distinct-ecosystem-metaphor", "由英语生态文章中比喻的功能判断它指向的环境", "90-9", "2", "育儿室/鱼类栖息地/教室", "This bay is a ~nursery~.", "~Young fish~ grow among the roots.", "The bay shelters young fish.", "A school runs in the bay.", "幼鱼生长的地方具有育儿室般的保护作用。"],
    ["english.fltrp-nine-upper-distinct-eco-cartoon", "用英语说明环境漫画中的视觉比喻和现实指向", "90-10", "1", "围巾/污染覆盖/冬装", "The city wears ~a dark scarf~.", "~Smoke~ hangs over the streets.", "Smoke surrounds the city.", "Everyone wears a scarf.", "漫画中的深色围巾对应街道上空的烟。"],
    ["english.sflep-nine-upper-unpack-a-metaphorical-name-for-a-local-landmark", "用英语地方报道里的事实解释地标别称的比喻义", "90-11", "2", "城市心脏/交通枢纽/医院", "They call the station ~the heart~.", "Five ~rail lines~ meet there.", "It connects many routes.", "It treats patients.", "多线交会支持枢纽的说法。"],
    ["english.shanghai-wusi-nine-upper-distinct-restoration", "用英文访谈中的比喻解释修复工作的难点", "90-12", "1", "拼图/碎片复原/游戏比赛", "Repair is a ~puzzle~.", "I match tiny ~broken pieces~.", "Many parts must fit.", "The repair is a contest.", "修复者必须匹配碎片，拼图解释了难点。"],
    ["english.yilin-nine-upper-distinct-sound-source-metaphor", "解释英文乐评中连接两种传统的比喻", "90-13", "2", "桥/传统相连/建筑选材", "The concert made ~a bridge~.", "Two ~traditions~ met on stage.", "The performance linked styles.", "The players designed a bridge.", "乐评借桥的连接作用说明两种传统的交流。"]
  ].forEach(install);
  return labs;
})();
