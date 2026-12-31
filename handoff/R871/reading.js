// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading871Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading871');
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
      const box=root.querySelector('.reading871'),holder=document.createElement('div');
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
      opts=order?[miss,good]:[good,miss],model='read871-'+key,notes=[s1,s2];
    const row={id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes};
    if(g===121){
      const target=good.charCodeAt(0),cap=target<97?0:1,index=good.toUpperCase().charCodeAt(0)-65;
      const letter=(a,u)=>String.fromCharCode(65+(a+26)%26+32*u),slot=s1.indexOf('_');
      if(slot<0||index<0||index>25)throw Error(id);
      lab(id,title,model,'转动字母带，点中间的字模切换大小写。先把字母放回空格，再按旁边的写法核对。字母带在 Z 后绕回 A。',[
        R('字母位置',1,26,miss.toUpperCase().charCodeAt(0)-64,'位'),C('字模',['大写','小写'],miss===miss.toUpperCase()?0:1),C('提示',['自己试','看线索'],0)
      ],'压印核对',([v,u,h],show)=>{
        const ch=letter(v-1,u),ok=ch===good,word=s1.replace('_',ch);
        const art=bg('#dcebed')+fit(180,19,tag,330,navy,15)+b(8,28,344,47,paper,9)+em(180,60,true,s1.replace('_','~'+ch+'~'),316,27)+
          fit(180,94,h?s2:'转动下方字母带',334,teal,14)+
          r(5,i=>{const a=(v-3+i+26)%26,center=i===2;return tap(center?1:0,center?1-u:a+1,b(15+67*i,103,62,53,center?show?ok?jade:red:navy:paper,8)+t(46+67*i,139,letter(a,u),center?paper:ink,29))})+
          l(24,179,336,179,teal,3)+grip(24+(v-1)*12.48,179,0,12.48);
        return [art,'试印 '+word+' · 第 '+v+' 个字母，'+(u?'小写':'大写')+'。',(ok?'字形和位置都合适。':index===v-1?'字母找对了，切换大小写。':'再找找 '+good+' 的位置。')+why];
      });return;
    }
    return dates(row);
  }
  function dates(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===122){
      const [aa,bb,da,db]=type.split(',').map(Number),ticks=tag.split('/'),xs=i=>33+i*294/(ticks.length-1);
      if(!ticks[aa+da]||!ticks[bb+db]||ticks.length>7)throw Error(id);
      lab(id,title,model,'点左侧的日期或时刻，切换说话的参照点。拖动黄点标出这句话提到的时间，点击「画出间隔」核对两者之间相差几格。再换另一句，看看是否落在同一天或同一时刻。',[
        C('参照',[ticks[aa],ticks[bb]],0),R('时间格',1,ticks.length,aa+1,'格'),C('推算',['只看原句','画出间隔'],0)
      ],'核对日期',([a,v,h],show)=>{
        const start=a?bb:aa,delta=a?db:da,end=start+delta,ok=v-1===end,x=xs(start),to=xs(end);
        const art=bg('#d3e7ea')+r(2,i=>tap(0,i,b(8,7+37*i,344,34,a===i?paper:'#edf4f4',7,a===i?teal:'none',1.5)+b(12,10+37*i,61,28,a===i?navy:blue,5)+fit(42,29+37*i,ticks[i?bb:aa],56,paper,14)+em(211,29+37*i,show||!!h,notes[i],263,15)))+
          (h||show?l(x,98,to,98,ochre,3)+d(to,98,5,ochre)+d(x,98,5,jade):d(x,98,5,jade))+
          r(ticks.length,i=>tap(1,i+1,b(xs(i)-23,107,46,41,start===i?mint:paper,7,v-1===i?show?ok?jade:red:navy:'none',2)+fit(xs(i),133,ticks[i],43,ink,14)))+
          l(33,173,327,173,teal,2)+grip(xs(v-1),173,1,294/(ticks.length-1));
        return [art,ticks[start]+' → '+ticks[v-1]+'，移动了 '+(v-1-start)+' 格。'+(h?'句中要移动 '+delta+' 格。':''),(ok?'时间对上了。':'这句指向 '+ticks[end]+'。')+why];
      });return;
    }
    return senses(row);
  }
  function senses(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===123){
      const expected=Array.from(type,Number),acts=['see','hear','smell','taste','feel'],words=['视觉','听觉','嗅觉','味觉','触觉'],trace=[
        p('M-19 0Q0-22 19 0Q0 22-19 0',paper,ink,2)+d(0,0,8,teal)+d(0,0,4,ink),
        p('M-7 0C-16-18 13-23 11-4C11 2 5 2 5 11Q-3 22-8 10M-4-6Q1-14 5-6Q6 0-2 1','none',navy,3),
        p('M0-15L-10 5Q-14 10-4 9Q5 16 11 7M4 6Q8 3 10 5','none',ochre,3),
        p('M-17-5Q0-13 17-5Q11 11 0 11Q-13 10-17-5Z',red)+p('M-9 3Q0-1 9 3V9Q0 22-9 9Z','#ffa286',coral),
        p('M-9 11L-16 0Q-18-6-13-3L-8 0V-12Q-5-17-3-12V-2V-16Q0-21 2-16V-2V-12Q5-16 7-12V0V-7Q12-10 12-6V7L6 15H-5Z','#ffd1a6',ink,1.5)
      ];
      if(expected.length!==2||expected.some(v=>!acts[v]))throw Error(id);
      lab(id,title,model,'从上面的两张记录中选一句，点图标试配感官。轮流核对两句，再按问题选一条可写进小书的记录。',[
        C('记录',['第一句','第二句'],0),C('感官',acts,1),C('摘录',opts,k%2)
      ],'对照观察',([a,v,j],show)=>{
        const art=bg('#edece1')+fit(180,18,tag,334,navy,15)+r(2,i=>tap(0,i,b(8,25+32*i,344,30,i===a?paper:'#f4edde',6,i===a?teal:'none',2)+em(180,45+32*i,show,notes[i],330,15)))+
          r(5,i=>tap(1,i,b(9+69*i,95,65,62,i===v?show?expected[a]===i?mint:warm:gold:paper,9)+at(41+69*i,119,trace[i])+t(41+69*i,150,acts[i],ink,14)))+
          tap(2,1-j,b(7,163,346,31,show?(j===order?jade:red):navy,6)+fit(180,184,opts[j],326,paper,15));
        return [art,'第 '+(a+1)+' 句 · '+acts[v]+' · '+words[v],(v===expected[a]?'感官匹配。':'这一句突出'+words[expected[a]]+'。')+(j===order?'摘录合适。':'应选 '+good+'。')+why];
      });return;
    }
    return debate(row);
  }
  function debate(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===124){
      const [keep,change]=tag.split('/'),parts=[keep,change],target=Number(type),sign=['已同意','有保留'];
      if(!parts[target]||!change)throw Error(id);
      lab(id,title,model,'听或读两句话，把两个话题分别拨到「已同意」或「有保留」。点下方的会议记录切换转述，核对哪些内容还要讨论。可以遮住原文，先听完再做决定。',[
        C(parts[0],sign,0),C(parts[1],sign,0),C('记录',opts,k%2)
      ],'核对分歧',([a,u,j],show)=>{
        const art=bg('#e5eee5')+'<g class="dictation-line">'+r(2,i=>b(7,6+34*i,346,32,paper,8)+em(180,27+34*i,show,notes[i],326,15))+'</g><g class="dictation-mask">'+fit(180,43,'请听两句话',326,navy,17)+'</g>'+
          r(2,i=>{const sel=[a,u][i],x=8+175*i;return tap(i,1-sel,b(x,80,169,73,paper,7,show?(sel===Number(i!==target)?jade:red):'none',1.7)+fit(x+84,100,parts[i],157,ink,15)+
            b(x+5+80*sel,113,79,32,sel?warm:mint,6)+r(2,n=>t(x+44+80*n,134,sign[n],sel===n?ink:'#627a80',14)))})+
          tap(2,1-j,b(8,161,344,33,show?j===order?jade:red:navy,7)+fit(180,183,opts[j],326,paper,15));
        return [art,parts[0]+' · '+sign[a]+'，'+parts[1]+' · '+sign[u]+'。',(a===target&&u!==target?'两项都分清了。':parts[target]+' 已同意，'+parts[1-target]+' 有保留。')+(j===order?'转述合适。':'建议记录 '+good+'。')+why];
      });
      localReplay(labs[id],notes);return;
    }
    return hierarchy(row);
  }
  function hierarchy(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===125){
      const heads=tag.split('/'),rows=notes.map(x=>x.split('/')),target=Number(type),pos=rows[target].indexOf(good);
      if(heads.length!==3||rows.some(x=>x.length!==3)||pos<0)throw Error(id);
      lab(id,title,model,'从总栏目沿两条支路向下找。点中间的栏目展开三个例子，再拖动下方的阅读框选出符合线索的一项。试着逐级读出完整路径。',[
        C('支路',heads.slice(1),k%2),R('寻找',1,3,1,'项')
      ],'核对路径',([a,v],show)=>{
        const x=60+(v-1)*120,ok=a===target&&v===pos+1;
        const art=bg('#e2efec')+fit(180,18,miss,330,navy,14)+b(96,26,168,31,navy,7)+fit(180,47,heads[0],157,paper,16)+
          r(2,i=>l(180,57,90+180*i,75,a===i?teal:'#aec7c4',3))+
          r(3,i=>l(90+180*a,106,60+i*120,130,i===v-1?ochre:'#acc8c5',2.2))+
          r(2,i=>tap(0,i,b(8+i*180,74,164,33,i===a?jade:paper,6)+fit(90+180*i,96,heads[i+1],151,i===a?paper:ink,15)))+
          r(3,i=>tap(1,i+1,b(5+120*i,129,110,32,i===v-1?gold:paper,7,show&&i===v-1?ok?jade:red:'none',2)+fit(60+120*i,150,rows[a][i],102,ink,15)))+
          l(60,181,300,181,teal,3)+grip(x,181,1,120);
        return [art,heads[0]+' → '+heads[a+1]+' → '+rows[a][v-1],(ok?'路径与线索相符。':'试试 '+heads[target+1]+' → '+good+'。')+why];
      });return;
    }
    return gestures(row);
  }
  function gestures(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===126){
      const [symbol,target]=type.split(':'),start=Number(target),labels=tag.split('/');
      if(!labels[start]||labels.length!==2)throw Error(id);
      lab(id,title,model,'点左右两幅图切换场景。拖动观察线，从看见的动作，读到场合，再核对说话人实际给出的信息。最后点底下的英文说明，选出与指定场景相符的一条。手势图仅表示本例观察，不能用来推断所有人的意思。',[
        C('看图',labels,1-start),R('展开',1,3,1,'步'),C('说明',opts,k%2)
      ],'核对语境',([a,v,j],show)=>{
        function scene(i){
          const route=symbol==='way',nod=symbol==='nod',eye=symbol==='eye',up=symbol==='up',move=v-1;
          const hand=p('M-8 12L-17-1Q-18-5-13-3L-9 0V-11Q-7-14-5-11V-4V-16Q-2-20 0-16V-4V-12Q3-17 5-12V-4V-8Q10-11 10-7V7L6 14H-7Z','#fbcfa6',ochre,1.2);
          return tap(0,i,at(7+175*i,7,b(0,0,170,89,i===a?paper:'#e5edeb',8,i===a?jade:'none',2)+
            (route?b(8,14,42,35,sky,3)+b(118,14,43,35,mint,3)+t(29,36,'A',navy,17)+t(139,36,'B',jade,17)+person(84,32,blue,.66)+person(84,68,teal,.66)+l(84,44,84+(i?24:-24)*(1+move/2),36,ochre,3)+d(84+(i?24:-24)*(1+move/2),36,5,orange):
             person(32,61,blue,.94)+b(85,39,49,26,teal,9)+at(109,27+(nod?move*3:0),d(0,0,15,'#ffdcba')+d(-8,eye?3:-1,2,ink)+d(0,eye?3:-1,2,ink)+p('M-14-6Q-10-23 9-14L16-6Z',ink),1,nod?move*-12:0)+
             (nod||eye?(eye?l(98,29,73,58,ochre,2,'4 3'):p('M134 16 Q150 25 134 36M134 29V36H141','none',teal,2)):at(67,up?43-move*10:31,hand,1.08,symbol==='palm'?move*14:0)))+
            fit(85,82,v>=2?labels[i]:'图 '+(i+1),156,navy,14)));
        }
        const art=bg('#e0efed')+scene(0)+scene(1)+em(180,119,show,v<3?'拖到第 3 步查看补充信息':notes[a],335,15)+
          l(38,141,322,141,teal,2)+grip(38+142*(v-1),141,1,142)+
          tap(2,1-j,b(7,161,346,32,show?j===order&&a===start?jade:red:navy,6)+fit(180,182,opts[j],330,paper,15));
        return [art,'任务 · 给「'+labels[start]+'」配说明。'+(v<3?'先看动作，再查有没有场合和原话。':'已展开本例的补充信息。'),(a===start&&j===order?'对应正确。':'对照「'+labels[start]+'」看 '+good+'。')+why];
      });return;
    }
    return instructions(row);
  }
  function instructions(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===127){
      const covers=notes.map(x=>x.split('/')),goal=Number(type);
      if(covers.some(a=>a.length!==3))throw Error(id);
      lab(id,title,model,'这是一张能试运行的指令卡。分别点两种写法，拖动播放头看执行前、执行中、执行后的变化。选择符合任务的那条，再核对下面的口头说明。',[
        C('试运行',['甲','乙'],k%2),R('进度',1,3,1,'步'),C('说明',opts,k%2)
      ],'核对指令',([a,v,j],show)=>{
        const icon=k===0?b(26,94,78,32,paper,4,navy)+r(3,i=>b(30+i*25,98,21,24,ivory,1,teal)+(i<2||a!==goal&&v===3?t(40+25*i,115,i+1,ink,14):'')):
          k===1||k===3?badgeAt(k===1?'book':'talk',a,v):
          k===2?at(36+(v-1)*22,108,d(-13,8,10,paper,navy,2)+d(13,8,10,paper,navy,2)+p('M-13 8L-6-6H7L13 8H-13M7-6L2 8M7-6L11-12','none',ink,2),.92)+l(12,130,107,130,a===goal?navy:teal,4):
          k===6?person(34,129,teal,.8)+b(a===goal&&v===3?87:55,101,25,28,gold,2,ochre)+l(13,130,116,130,ink):
          k===5?badgeAt('page',a,v)+r(a===goal?v:0,i=>l(45,99+6*i,62,99+6*i,jade,2)):
          person(22+(a===goal?v-1:0)*24,132,navy,.82)+b(86,92,21,40,ochre,1)+d(92,114,2,paper);
        function badgeAt(name,u,q){return at(35+(u===goal?q*4:0),90,badge(name),1);}
        const art=bg('#e9eee5')+fit(180,18,tag,330,navy,15)+r(2,i=>tap(0,i,b(7,24+30*i,346,28,a===i?navy:paper,6)+fit(180,43+30*i,(i?'乙 · ':'甲 · ')+covers[i][0],329,a===i?paper:ink,15)))+
          b(7,88,346,49,paper,5)+icon+fit(233,117,v===1?'执行前':covers[a][v-1],220,ink,15)+
          l(33,152,327,152,teal,2)+grip(33+(v-1)*147,152,1,147)+tap(2,1-j,b(7,169,346,27,show?j===order&&a===goal?jade:red:navy,6)+fit(180,188,opts[j],328,paper,15));
        return [art,'试运行 '+(a?'乙':'甲')+' · '+(v===3?'结果已显示。':'继续拖动查看执行结果。'),(goal===a?'指令符合要求。':'试运行另一条指令。')+(j===order?'说明合适。':'可以说 '+good+'。')+why];
      });return;
    }
    return comparison(row);
  }
  function comparison(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===128){
      const [kind,...levels]=type.split(':').map(Number),[axis,unit]=tag.split('/'),n=levels.length,max=Math.max(...levels);
      if(!unit||n!==4||levels.some(x=>!(x>0)))throw Error(id);
      lab(id,title,model,'图中数字只用于练习这两句的表达。拖动刻度展开记录，按坐标轴读变化方向。试着把范围从句子写明的对象扩大到其他记录，核对哪条转述仍有根据。',[
        R('展开',1,4,2,'项'),C('范围',['原句','加入对照'],0),C('转述',opts,k%2)
      ],'核对变化',([v,h,j],show)=>{
        const x=i=>37+71*i,y=q=>136-q*60/max;
        const art=bg('#dceced')+r(2,i=>em(180,20+i*22,show,notes[i],336,15))+
          b(6,49,348,111,paper,6)+fit(180,65,axis+' · '+unit,326,teal,13)+
          r(n,i=>tap(0,i+1,(i<v?b(x(i)-21,y(levels[i]),42,136-y(levels[i]),i===v-1?mint:sky,3)+t(x(i),y(levels[i])+14,levels[i],ink,13):d(x(i),133,3,teal))))+
          (h?b(299,69,40,67,gold,4)+fit(319,88,'另组',35,ink,13)+t(319,121,Math.round(max*1.12),ink,13):'')+
          l(12,136,347,136,navy,2)+l(x(0),147,x(3),147,teal,2)+grip(x(v-1),147,0,71)+
          tap(2,1-j,b(7,166,346,29,show?j===order?jade:red:navy,6)+fit(180,186,opts[j],329,paper,15));
        const current=levels[v-1],change=v===1?'尚未比较':current===levels[0]?'与首项相同':current>levels[0]?'高于首项':'低于首项';
        return [art,unit+' · '+current+'，'+change+'。'+(h?'另组记录不在原句范围内。':'展开四项比较。'),(j===order?'保留了原意。':'应选 '+good+'。')+why];
      });return;
    }
    return exclaim(row);
  }
  function exclaim(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===129){
      const parts=notes.map(x=>x.split('/')),heads=['What','How'];
      if(parts.some(a=>a.length!==2))throw Error(id);
      lab(id,title,model,'切换句子的重心，点开头换引导词。点蓝色句块试排主语和动词，最后切换标点。试着让两种感叹句都读通。',[
        C('强调',['事物','程度'],k%2),C('句首',heads,0),C('语序',['主语在前','动词在前'],k%2),C('标点',['!','?'],1)
      ],'朗读核对',([a,v,h,j],show)=>{
        const [focus,tail]=parts[a],swap=tail.split(' '),end=h?[swap.at(-1),...swap.slice(0,-1)].join(' '):tail;
        const sentence=heads[v]+' '+focus+' '+end+(j?'?':'!'),ok=a===v&&!h&&!j;
        const art=bg('#f4ebd8')+at(8,7,badge(type),.88)+fit(195,30,tag,296,navy,16)+
          r(2,i=>tap(0,i,b(7,49+36*i,346,33,a===i?paper:'#ebdfc6',7)+fit(180,71+36*i,parts[i][0],325,a===i?jade:ink,17)))+
          tap(1,1-v,b(7,129,73,32,gold,6)+t(43,150,heads[v],ink,16))+
          tap(2,1-h,b(85,129,223,32,navy,6)+fit(196,150,end,214,paper,16))+
          tap(3,1-j,b(314,129,39,32,coral,6)+t(333,151,j?'?':'!',paper,19))+
          fit(180,187,sentence,336,show?ok?jade:red:ink,16);
        return [art,'试读 · '+sentence,(ok?'引导词、语序和标点都合适。':'试读 '+heads[a]+' '+focus+' '+tail+'! ')+why];
      });return;
    }
    return profiles(row);
  }
  function profiles(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===130){
      const labels=tag.split('/'),who=Number(type);
      if(labels.length!==3||![0,1].includes(who))throw Error(id);
      lab(id,title,model,'把介绍卡的两条信息移到对应栏目。点左边记录换一句，拖动连线选择右栏，再试着补全底部的名签。可以先用本机语音听一遍。',[
        C('原话',['第一句','第二句'],0),R('送到',1,2,1,'栏'),C('填写',opts,k%2)
      ],'核对信息',([a,v,j],show)=>{
        const to=(a+who)%2,ok=v-1===to;
        const art=bg('#ede6dc')+person(30,51,v===1?jade:navy,.91)+fit(196,33,labels[0],288,navy,16)+
          l(196,75+a*46,258,75+(v-1)*46,show?ok?jade:coral:ochre,3)+r(2,i=>tap(0,i,b(7,54+46*i,195,42,a===i?paper:'#f6f2ec',7,a===i?teal:'none',2)+
            '<g class="dictation-line">'+em(105,80+46*i,show,notes[i],182,15)+'</g>')+
            tap(1,i+1,b(251,54+46*i,101,42,i===v-1?navy:paper,6)+fit(302,80+46*i,labels[i+1],96,i===v-1?paper:ink,14)))+
          '<g class="dictation-mask">'+fit(103,100,'请听两句介绍',175,ink,15)+'</g>'+grip(228,75+46*(v-1),1,46,true)+
          tap(2,1-j,b(8,155,344,37,show?j===order?jade:red:navy,6)+fit(180,179,opts[j],325,paper,16));
        return [art,'第 '+(a+1)+' 句 → '+labels[v]+'。',(ok?'归栏合适。':'这句话应放在「'+labels[1+to]+'」。')+(j===order?'填写正确。':'试填 '+good+'。')+why];
      });localReplay(labs[id],notes);return;
    }
    return percents(row);
  }
  function percents(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===131){
      const [rate,base,extra]=type.split(':').map(Number),labels=tag.split('/');
      if(!Number.isInteger(rate*base/100)||!labels[1])throw Error(id);
      lab(id,title,model,'先从英文中圈定分母。在两组不同的总量之间切换，拖动蓝色扇区还原百分比。想一想，同样的百分比能否直接代表相同的数量。对照组只用于试算。',[
        C('范围',labels,1),R('着色',0,100,50,'%'),C('报告',opts,k%2)
      ],'核对范围',([a,v,j],show)=>{
        const whole=a?extra:base,part=+(whole*v/100).toFixed(2),rad=v*Math.PI/50,active=show?(!a&&rate===v?jade:coral):blue;
        const art=bg('#e3f0ef')+em(180,19,show,s1,333,15)+d(73,89,56,paper)+
          (v===100?d(73,89,56,active):v===0?'':p('M73 89V33A56 56 0 '+(v>50?1:0)+' 1 '+(73+56*Math.sin(rad))+' '+(89-56*Math.cos(rad))+'Z',active))+
          r(10,i=>at(73,89,l(0,-53,0,-57,ink,1.2),1,i*36))+d(73,89,31,paper)+t(73,95,v+'%',ink,18)+
          tap(0,1-a,b(140,35,211,33,navy,6)+fit(246,57,labels[a],195,paper,15))+
          fit(245,91,s2,198,teal,15)+fit(245,122,whole+' × '+v+'% = '+part,201,ink,17)+
          l(22,153,338,153,teal,3)+grip(22+v*3.16,153,1,3.16)+tap(2,1-j,b(7,169,346,28,show?j===order?jade:red:navy,6)+fit(180,188,opts[j],327,paper,15));
        return [art,(a?'假设对照':'原文范围')+' · '+part+' / '+whole+'。'+(Number.isInteger(part)?'':'若按个体计数，这个试算值不是整个人数或件数。'),(!a&&v===rate?'比例与分母都对。':'原文按 '+base+' 的 '+rate+'% 算。')+(j===order?'范围合适。':'应选 '+good+'。')+why];
      });return;
    }
    return planner(row);
  }
  function planner(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===132){
      const [kind,slot]=type.split(':').map(Number),ticks=tag.split('/'),parts=s2.split('/');
      if(!ticks[slot]||parts.length!==2)throw Error(id);
      lab(id,title,model,'把愿望变成一份能回看的记录。点选两种做法，再拖动日历标记安排中的时间。点击最下方的成果框，检查届时可以拿什么来核对。',[
        C('行动',parts,k%2),R('安排在',1,ticks.length,1,'格'),C('成果',opts,k%2)
      ],'核对计划',([a,v,j],show)=>{
        const x=i=>56+124*i;
        const art=bg('#edece0')+b(6,5,348,42,paper,8)+at(12,8,badge('work'),.9)+em(202,31,show,s1,283,15)+
          r(2,i=>tap(0,i,b(7+175*i,53,171,39,i===a?jade:paper,6)+fit(92+175*i,78,parts[i],161,i===a?paper:ink,15)))+
          r(3,i=>tap(1,i+1,b(4+124*i,101,104,35,paper,7)+b(4+124*i,101,104,8,i===v-1?orange:teal,3)+fit(x(i),127,ticks[i],96,ink,14)))+
          l(x(0),151,x(2),151,teal,2)+grip(x(v-1),151,1,124)+
          tap(2,1-j,b(7,169,346,27,show?a===kind&&j===order&&v===slot+1?jade:red:navy,6)+fit(180,188,opts[j],331,paper,15));
        return [art,ticks[v-1]+' · '+parts[a]+' → '+opts[j],(a===kind&&j===order&&v===slot+1?'行动、时间和成果相符。':'核对 '+ticks[slot]+' · '+parts[kind]+' → '+good+'。')+why];
      });return;
    }
    return reviews(row);
  }
  function reviews(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===133){
      const [kind,want]=type.split(':').map(Number),source=[s1,s2],labels=['记录','看法'];
      lab(id,title,model,'把左侧的记录和右侧的看法分开，滑动取景框对准支持判断的那句话。点底部切换评论，检查它和作品细节的联系。例子为虚构作品。',[
        R('取景',1,2,1,'句'),C('归入',labels,0),C('评论',opts,k%2)
      ],'核对短评',([v,a,j],show)=>{
        const right=v===want+1,index=kind===v-1?0:1;
        const art=bg('#eee7db')+fit(180,20,tag,330,navy,16)+b(17,27,302,90,ink,5)+
          r(2,i=>tap(0,i+1,b(23,33+i*41,289,37,i===v-1?paper:sky,5,i===v-1?gold:'none',2)+em(168,57+i*41,show,source[i],277,15)))+
          grip(337,51+(v-1)*41,0,41,true)+
          r(2,i=>tap(1,i,b(8+175*i,124,169,32,a===i?show?index===a?jade:red:navy:paper,6)+fit(92+175*i,146,(i?'看法 · 我认为':'记录 · 能查到'),159,a===i?paper:ink,15)))+
          tap(2,1-j,b(8,162,344,32,show?j===order&&right?jade:red:navy,6)+fit(180,183,opts[j],328,paper,15));
        return [art,'第 '+v+' 句 → '+labels[a],(index===a?'类型对了。':'这句属于'+labels[index]+'。')+'重点看第 '+(want+1)+' 句。'+(j===order?'评论有依据。':'建议选 '+good+'。')+why];
      });return;
    }
    return past(row);
  }
  function past(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===134){
      const [mode,mask]=type.split(':'),bits=mask.split('').map(Number),times=['过去','现在'];
      if(bits.length!==7||bits.some(x=>x!==0&&x!==1))throw Error(id);
      lab(id,title,model,'切换过去与现在，拖动标记读七次记录。实心点表示观察到该行为或状态，空心点表示当次没有出现。把记录与原话对照，点下栏选择适合的表达。',[
        C('时段',times,0),R('记录',1,7,3,'次'),C('表达',opts,k%2)
      ],'核对时间',([a,v,j],show)=>{
        const dots=a?(mode==='stop'?[0,0,0,0,0,0,0]:mode==='repeat'?[1,0,0,1,0,1,0]:[0,1,0,1,1,1,1]):bits;
        const art=bg('#e0efed')+fit(180,20,tag,326,navy,15)+r(2,i=>tap(0,i,b(7,27+i*32,346,30,a===i?paper:'#eef6f5',7)+em(180,47+i*32,show,notes[i],329,15)))+
          r(7,i=>tap(1,i+1,d(30+50*i,114,16,dots[i]?jade:paper,v-1===i?orange:teal,v-1===i?3:1.3)+t(30+50*i,119,i+1,dots[i]?paper:ink,14)))+
          l(30,145,330,145,teal,3)+grip(30+50*(v-1),145,1,50)+tap(2,1-j,b(7,164,346,30,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],331,paper,15));
        return [art,times[a]+'前 '+v+' 次中有 '+dots.slice(0,v).reduce((s,x)=>s+x,0)+' 次符合记录。',(j===order?'表达合适。':'应选 '+good+'。')+why+'点阵为另编示例。'];
      });return;
    }
    return offers(row);
  }
  function offers(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===135){
      const [topic,aim]=tag.split('/'),leads=['Why not','How about','We can',"Let's"],ends=['?','?','.','.'],actions=notes.map(z=>z.split('/')),bypass=Number(type);
      if(!aim||actions.some(x=>x.length!==2))throw Error(id);
      lab(id,title,model,'点左侧换一种邀请开头，选一件两个人能一起做的事。试着拨动动词形式，读一读下方拼好的邀请。',[
        C('开头',leads,k%4),C('行动',actions.map(x=>x[0]),k%2),C('形式',['动词原形','-ing'],0)
      ],'试发邀请',([v,a,j],show)=>{
        const ok=a===bypass&&j===Number(v===1),line=leads[v]+' '+actions[a][j]+ends[v];
        const art=bg('#e7eef1')+person(20,48,jade,.82)+person(339,48,blue,.82)+b(40,5,280,47,paper,8)+fit(180,24,topic,268,navy,15)+fit(180,44,aim,264,teal,14)+
          r(4,i=>tap(0,i,b(7+87*i,61,84,33,i===v?navy:paper,6)+fit(49+i*87,83,leads[i],79,i===v?paper:navy,15)))+
          r(2,i=>tap(1,i,b(7+175*i,100,171,34,i===a?mint:paper,6)+fit(92+175*i,122,actions[i][j],162,ink,15)))+
          tap(2,1-j,b(7,143,346,46,show?ok?jade:red:navy,8)+fit(180,172,line,331,paper,17));
        return [art,line,(ok?'建议与说法都合适。':'试读 '+leads[v]+' '+actions[bypass][Number(v===1)]+ends[v]+' ')+why];
      });return;
    }
    return apologies(row);
  }
  function apologies(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===136){
      const steps=[s1,s2],phrases=tag.split('/'),labels=['事情经过','表示歉意','补救或决定'],types=type.split('').map(Number);
      if(phrases.length!==2||types.length!==2)throw Error(id);
      lab(id,title,model,'按说话顺序移动话筒，分辨当事人在说明什么。点下方的用途标签，试着为每句标明用途。最后给回应换一种说法，检查它有没有越过对话中已经确定的事。',[
        R('话筒',1,2,1,'人'),C('作用',labels,0),C('回应',opts,k%2)
      ],'听后核对',([v,a,j],show)=>{
        const art=bg('#e4efea')+r(2,i=>tap(0,i+1,person(i?336:23,40+49*i,i?navy:jade,.81)+
          b(i?7:42,5+49*i,310,45,v===i+1?paper:'#f3f8f5',7,v===i+1?teal:'none',1.5)+
          fit(i?162:197,21+49*i,phrases[i],291,teal,13)+'<g class="dictation-line">'+em(i?162:197,40+49*i,show,steps[i],297,15)+'</g>'))+
          '<g class="dictation-mask">'+fit(197,40,'请听第一句',288,ink,14)+fit(162,89,'请听第二句',288,ink,14)+'</g>'+
          l(33,116,327,116,teal,2)+grip(33+294*(v-1),116,0,294)+
          r(3,i=>tap(1,i,b(7+116*i,133,113,27,a===i?navy:paper,7)+fit(63+i*116,152,labels[i],104,a===i?paper:ink,14)))+
          tap(2,1-j,b(7,165,346,30,show?j===order?jade:red:navy,6)+fit(180,185,opts[j],330,paper,15));
        return [art,'第 '+v+' 句 → '+labels[a],(types[v-1]===a?'句子用途正确。':'这句对应「'+labels[types[v-1]]+'」。')+(j===order?'回应合适。':'建议说 '+good+'。')+why];
      });localReplay(labs[id],notes);return;
    }
    return bounds(row);
  }
  function bounds(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===137){
      const [kind,mid,step]=type.split(':'),base=+mid,delta=+step,strict=kind==='over',cap=kind==='up',axis=tag.split('/');
      lab(id,title,model,'把标记拖到原文数字的两边，也试试正好等于它。点上方换成第二条记录，辨别严格界限、约数和没有提供的信息。示例刻度只用来测试边界。',[
        R('移动刻度',-3,3,0,'格'),C('记录',axis,0),C('转述',opts,k%2)
      ],'核查限定词',([v,a,j],show)=>{
        const n=base+v*delta,ok=strict?v>0:cap?v<=0:null;
        const art=bg('#e2eff0')+r(2,i=>tap(1,i,b(7,5+i*33,346,30,i===a?paper:'#edf6f6',6,i===a?teal:'none',1.6)+em(180,25+i*33,show,notes[i],330,15)))+
          b(8,78,344,78,paper,8)+(show&&!a?(strict?l(183,97,327,97,jade,6):cap?l(33,97,180,97,jade,6):''):'')+
          l(33,97,327,97,navy,1.3)+r(7,i=>tap(0,i-3,l(33+49*i,92,33+49*i,102,navy,1.6)+fit(33+49*i,119,String(base+delta*(i-3)),46,ink,14)))+
          d(180,97,6,cap&&!a?jade:paper,navy,2)+grip(180+49*v,139,0,49)+tap(2,1-j,b(7,163,346,31,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],330,paper,15));
        return [art,'试值 '+n+' · '+(a?'第二句需单独核实。':ok===null?'约数没有给出精确区间。':ok?'符合第一句的数值范围。':'不符合第一句的数值范围。'),(j===order?'保留了限定。':'用 '+good+'。')+why];
      });return;
    }
    return solve(row);
  }
  function solve(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===138){
      const [goal,before,left,right]=type.split(':').map(Number),[unit,one,two]=tag.split('/'),max=Math.max(before,left,right,1),changes=[left,right];
      if(!two||!Number.isFinite(max))throw Error(id);
      lab(id,title,model,'先读记录与限制，点选解决办法，拖到复查一栏。两个分支使用另编的课堂示例，条形长短按数字变化。最后挑一句符合复查结果的转述。',[
        C('办法',[one,two],k%2),R('复查',0,1,0,'步'),C('记录',opts,k%2)
      ],'核查改动',([a,v,j],show)=>{
        const now=v?changes[a]:before,line=(n,i)=>b(76,108+i*27,229,17,sky,4)+b(76,108+i*27,229*n/max,17,i?jade:blue,4)+t(329,123+i*27,n,ink,15);
        const art=bg('#e5f1e9')+em(180,20,show,s1,326,15)+r(2,i=>tap(0,i,b(7+175*i,29,171,34,i===a?navy:paper,6)+fit(92+i*175,51,i?two:one,163,i===a?paper:ink,15)))+
          em(180,84,show,v?s2:'拖动标记查看复查说明',332,15)+
          b(7,94,346,65,paper,6)+t(38,122,'之前',ink,14)+t(38,149,v?'复查':'未改',ink,14)+line(before,0)+line(now,1)+
          l(24,177,88,177,teal,3)+grip(24+64*v,177,1,64)+
          tap(2,1-j,b(112,164,242,30,show?j===order&&a===goal?jade:red:navy,6)+fit(233,184,opts[j],232,paper,14));
        return [art,unit+' · '+before+' → '+now+'。'+(v?'已到复查点。':'比较两种做法。'),(j===order&&a===goal?'办法和记录相符。':'查看「'+(goal?two:one)+'」，可写 '+good+'。')+why];
      });return;
    }
    return enough(row);
  }
  function enough(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===139){
      const [m,h,n]=type.split(':').map(Number),units=tag.split('/'),source=notes.map(e=>e.split('/'));
      if(source.some(x=>x.length!==2))throw Error(id);
      lab(id,title,model,'移动实际水平，对照两条要求线。切换任务时，保留同一个读数，观察它能不能同时达到两条要求。再切换 enough 和 too 的说法，读出句子怎样跟着条件变化。',[
        R(units[0],0,10,n,'格'),C('标准',units.slice(1),0),C('说法',['enough','too'],0)
      ],'核对门槛',([v,a,j],show)=>{
        const want=a?h:m,ok=v>=want,report=source[j][ok?0:1],x=q=>25+31*q;
        const art=bg('#eceddf')+fit(180,20,units[0]+' · '+v+' 格',319,navy,15)+
          r(2,i=>tap(1,i,b(6,29+41*i,348,38,a===i?paper:'#f7f6eb',6)+fit(180,46+41*i,units[1+i]+' ≥ '+(i?h:m),320,ink,14)+
            l(25,57+41*i,335,57+41*i,sky,7)+l(25,57+41*i,x(v),57+41*i,v>=(i?h:m)?jade:orange,7)+l(x(i?h:m),50+41*i,x(i?h:m),65+41*i,ink,2.6)))+
          r(11,i=>tap(0,i,t(x(i),127,i,ink,13)))+l(x(0),143,x(10),143,teal,2)+grip(x(v),143,0,31)+
          tap(2,1-j,b(7,162,346,32,ok?jade:navy,6)+fit(180,183,report,328,paper,16));
        return [art,units[a+1]+' · '+(ok?'达到要求。':'还差 '+(want-v)+' 格。')+' '+report,(ok?good:miss)+'。'+why];
      });return;
    }
    return predict(row);
  }
  function predict(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===140){
      const [kind,label]=tag.split('/'),index=Number(type),claims=['待核实','有依据','与原文冲突'];
      const illustration=()=>[
        person(62,103,navy,1.4)+b(13,44,30,60,ochre,4)+d(35,77,2,paper)+person(95,103,jade,.87),
        r(5,i=>b(9+19*i,51-i%2*8,16,55+i%2*8,[jade,blue,ochre][i%3],2)+l(13+19*i,59-i%2*8,20+19*i,59-i%2*8,gold,3)),
        ellipse(55,72,42,46,sky,navy,3)+p('M34 42Q25 103 72 95Q33 77 51 43',ivory),
        r(4,i=>b(7+26*i,42+(i%3)*14,24,63-i%3*14,i%2?blue:teal,2)+r(3,j=>b(12+i*26,77+j*9,13,5,gold,1))),
        person(38,109,jade,1.55)+person(88,109,navy,1.24)+b(41,79,30,26,gold,3,ochre),
        b(7,80,98,28,sky,6)+p('M16 80H92L78 96H30Z',navy)+p('M50 32V76H19Z',ivory,ochre)+p('M54 39V76H86Z',orange)
      ][k];
      lab(id,title,model,'先只看标题和插图，选择一个值得回读的问题。慢慢拉开右边的两条原文，检查图下的预测是仍待核实、已有支持，还是与原文冲突。',[
        R('展开',0,2,0,'条'),C('问题',opts,k%2),C('预测',claims,0)
      ],'核查预测',([v,j,a],show)=>{
        const art=bg('#f0ebde')+fit(180,21,kind,323,navy,17)+b(5,27,104,90,paper,7)+illustration()+
          r(2,i=>tap(0,i+1,b(115,28+41*i,238,38,v>i?paper:'#d7e6e4',6)+(v>i?em(234,53+41*i,show,notes[i],227,15):fit(234,53+41*i,'线索 '+(i+1),220,navy,14))))+
          l(138,120,332,120,teal,3)+grip(138+97*v,120,0,97)+
          tap(2,(a+1)%3,fit(180,151,'预测 · '+label+' · '+claims[a],334,show&&v===2?(a===index?jade:red):ink,15))+
          tap(1,1-j,b(7,162,346,32,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],329,paper,15));
        return [art,'已读 '+v+' 条，'+(v<2?'读完再定。':claims[a]+'。'),(v===2&&a===index?'区分正确。':'读完两句应标为「'+claims[index]+'」。')+'回读 '+good+'。'+why];
      });return;
    }
    return exhibits(row);
  }
  function exhibits(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===141){
      const areas=tag.split('/'),target=Number(type);
      if(!areas[target])throw Error(id);
      function picture(){
        const edge=p('M0 53Q40 31 88 58T176 41V78H0Z','#89c7c6');
        if(k===0||k===5)return edge+r(4,i=>p('M-2 '+(46+6*i)+'Q29 '+(24+7*i)+' 52 '+(53+5*i)+'T96 '+(44+8*i),'none',paper,2))+
          p('M85 52L113 6L129 25L139 5L179 41V78H92Z',navy)+p('M91 56L110 31L116 50L136 28L166 48','none',gold,3);
        if(k===1)return b(7,8,67,62,ivory,1,ochre)+r(4,i=>l(17,19+12*i,63-(i%2)*12,19+12*i,ochre,2))+b(93,9,77,58,'#ffebbe',1,ochre)+r(3,i=>at(98+i*22,30+i%2*12,ellipse(9,2,8,6,ochre)+l(4,7,3,14,ink,2)+l(13,7,14,14,ink,2)+d(18,-1,4,ink)));
        if(k===2)return r(17,i=>l(8+4*i,38-22*Math.cos(i/2)**2,8+4*i,38+22*Math.cos(i/2)**2,teal,2))+person(128,69,coral,1.38)+p('M123 29Q119 68 93 55M134 28Q154 21 160 8','none',coral,7);
        if(k===3)return ellipse(52,38,33,23,gold,ochre)+d(34,35,4,navy)+p('M78 37L110 13L110 61Z',coral)+p('M125 48Q139 5 160 27M151 24L161 27L159 17','none',teal,3)+d(139,54,6,navy);
        return b(0,49,176,29,sky,0)+b(6,36,164,12,gold,1,ochre)+p('M6 36L-2 42L6 48Z',ink)+d(123,27,9,ochre)+d(123,16,8,ochre)+d(117,10,3,ochre)+d(129,10,3,ochre)+d(125,14,1,ink);
      }
      lab(id,title,model,'这是一张另绘的线索图。移动取景框，检查图中左右两处各给出什么信息。展开英文说明，再给选中的部分配上合适的解说。',[
        R('取景框',1,2,1,'区'),C('说明',['只看图','读展签'],0),C('解说',opts,k%2)
      ],'检查展签',([v,h,j],show)=>{
        const art=bg('#ebe5d6')+b(43,4,274,120,paper,5)+at(48,6,picture(),1.5)+b(47+(v-1)*132,6,134,117,'transparent',4,orange,3)+
          tap(0,3-v,b(6,5,34,117,navy,6)+t(23,69,v,ivory,22))+grip(113+132*(v-1),121,0,132)+
          tap(1,1-h,em(180,151,show,h?notes[v-1]:areas[v-1]+' · 点击读展签',332,15))+
          tap(2,1-j,b(7,161,346,33,show?j===order&&v===target+1?jade:red:navy,7)+fit(180,183,opts[j],333,paper,15));
        return [art,'要介绍的是「'+areas[target]+'」，当前看到「'+areas[v-1]+'」。',(j===order&&v===target+1?'图文对应。':'对照 '+areas[target]+'，选 '+good+'。')+why];
      });return;
    }
    return memory(row);
  }
  function memory(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===142){
      const route=tag.split('/'),labels=s1.split('/'),uses=s2.split('/');
      if([route,labels,uses].some(a=>a.length!==3))throw Error(id);
      lab(id,title,model,'先看三处位置和对应的词块。点「遮住」按路线回想，再拖动脚印到其中一处，点「新例」用不同句子核对。最后点最下面一栏回答本次指定的任务。',[
        R('脚印',1,3,1,'处'),C('卡片',['记词','遮住','新例'],0),C('回答',opts,k%2)
      ],'回想核对',([v,a,j],show)=>{
        const xs=i=>60+120*i;
        const art=bg('#e4f0ed')+l(60,59,300,59,teal,4)+r(3,i=>tap(0,i+1,b(4+120*i,6,112,73,i===v-1?navy:paper,8)+
          at(xs(i)-18,12,badge(['plant','book','screen'][i]),.86)+fit(xs(i),67,route[i],103,i===v-1?paper:navy,15)))+
          r(3,i=>fit(xs(i),97,a===1?'•••':labels[i],113,ink,15))+
          l(60,115,300,115,teal,2)+grip(xs(v-1),115,0,120)+
          tap(1,(a+1)%3,em(180,151,show,a===2?uses[v-1]:type,330,15))+
          tap(2,1-j,b(7,162,346,31,show?j===order?jade:red:navy,6)+fit(180,183,opts[j],326,paper,16));
        return [art,'第 '+v+' 站 · '+route[v-1]+'。'+(a===1?'先想再翻。':type),(j===order?'回想正确。':'试试 '+good+'。')+why];
      });return;
    }
    return stress(row);
  }
  function stress(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===143){
      const beats=type.split('').map(Number),parts=notes.map(z=>z.split('/')),labels=parts.map(a=>a[0]+a[1]),captions=tag.split('/');
      if(parts.some(z=>z.length!==3)||beats.length!==2)throw Error(id);
      lab(id,title,model,'点选例子，切换哪一拍读得较重。点分开的音节把它们拼回完整的词，分辨单词内部的重拍与旁边的上下文。音节块表示课堂重读提示。',[
        C('例子',captions,0),C('较重',['第一拍','第二拍'],0),C('拼回',['分开','合上'],0),C('结论',opts,k%2)
      ],'拍读核对',([a,v,h,j],show)=>{
        const art=bg('#efe6d5')+r(2,i=>tap(0,i,b(7+i*175,6,171,31,i===a?navy:paper,7)+fit(92+175*i,27,captions[i],158,i===a?paper:navy,15)))+
          fit(180,61,parts[a][2],326,ink,16)+r(2,i=>tap(1,i,b(111+72*i,111-(v===i?40:20),66,v===i?40:20,v===i?jade:teal,4)))+
          tap(2,1-h,b(8,117,344,39,paper,6)+(h?em(180,144,true,parts[a].slice(0,2).map((z,i)=>v===i?'~'+z+'~':z).join(''),317,25):
          r(2,i=>fit(144+72*i,143,parts[a][i],68,v===i?coral:ink,v===i?23:16))))+
          tap(3,1-j,b(7,163,346,31,show?j===order&&v===beats[a]?jade:red:navy,6)+fit(180,184,opts[j],330,paper,15));
        return [art,labels[a]+' · 标在第 '+(v+1)+' 拍。',(v===beats[a]?'重拍正确。':'试把第 '+(beats[a]+1)+' 拍读重。')+(j===order?'结论合适。':'选 '+good+'。')+why];
      });return;
    }
    return distance(row);
  }
  function distance(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===144){
      const [place,one,many]=tag.split('/'),isAnimal=type==='pet',food=type==='dish',pronouns=['this','that','these','those'];
      function thing(i){return isAnimal?ellipse(0,0,11,13,ivory,ochre)+d(0,-9,12,ivory,ochre)+p('M-10-14L-11-24L-2-19M10-14L11-24L2-19',gold,ochre)+d(-4,-9,1.7,ink)+d(4,-9,1.7,ink)+d(0,-4,2,ochre):
        food?ellipse(0,12,21,5,paper,teal)+d(0,0,12,i%2?coral:orange)+p('M0-10Q0-22 10-20Q9-12 0-10',jade):at(-19,-18,badge(i%2?'book':'work'),.95);}
      lab(id,title,model,'拖动整组物品，或把说话人移到另一端，再增减数量。点四个指示词中的一个，检查它和当前的远近、单复数是否一致。图中以中线分区示意远近。',[
        R('位置',1,4,1,'格'),R('个数',1,3,k%3+1,'个'),C('说话人',['在左','在右'],0),C('指示词',pronouns,0)
      ],'试着介绍',([v,n,a,j],show)=>{
        const near=a?v>=3:v<=2,want=(near?0:1)+(n>1?2:0),x=82+65*(v-1),who=a?334:26;
        const line=pronouns[want]+' '+(n===1?'is '+one:'are '+many);
        const art=bg('#deeff4')+b(0,95,360,48,'#bedbc4',0)+fit(180,20,place,327,navy,15)+l(180,30,180,133,teal,1.7,'5 5')+
          r(2,i=>tap(2,i,person(i?334:26,118,a===i?navy:'#9ebbb5',1.48)))+
          l(who,83,x,59,ochre,1.8,'5 4')+r(n,i=>at(x+(i-(n-1)/2)*29,88+(i%2)*9,thing(i),.83))+
          l(82,125,277,125,jade,3)+grip(x,125,0,65)+
          r(4,i=>tap(3,i,b(7+i*87,147,84,28,i===j?show?want===j?jade:red:navy:paper,6)+t(49+87*i,166,pronouns[i],i===j?paper:ink,15)))+
          fit(180,194,show?line[0].toUpperCase()+line.slice(1)+'.':(near?'近处':'远处')+' · '+n+' 个',324,ink,14);
        return [art,(near?'近处':'远处')+' · '+(n>1?many:one)+' · '+pronouns[j],(j===want?'选对了。':'试试 '+pronouns[want]+'。')+(n===1?s1:s2)+' '+why];
      });return;
    }
    return connected(row);
  }
  function connected(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===145){
      const chunks=notes.map(s=>s.split('/')),names=tag.split('/'),focus=type.split('').map(Number);
      if(chunks.some(a=>a.length!==3)||names.length!==2)throw Error(id);
      lab(id,title,model,'拖动读音标记到彩色括号对应的位置，点切换两组词句，再试着从头读到尾。可以遮住原文，只听设备朗读。标记表示本次练习的读法，实际口音和轻重可能有差异。',[
        C('词句',names,0),R('定位',1,3,1,'段'),C('标记',['隐藏','显示'],0),C('要点',opts,k%2)
      ],'试读核对',([a,v,h,j],show)=>{
        const art=bg('#e0eae8')+r(2,i=>tap(0,i,b(7+175*i,8,171,31,i===a?navy:paper,6)+fit(92+175*i,29,names[i],159,i===a?paper:ink,15)))+
          '<g class="dictation-line">'+r(3,i=>tap(1,i+1,b(6+117*i,55,114,58,i===v-1?milk:paper,7)+fit(63+117*i,91,chunks[a][i],108,i===v-1?coral:ink,22)))+'</g><g class="dictation-mask">'+fit(180,88,'先听本机朗读，再显示原文',323,navy,16)+'</g>'+
          ((h||show)?at(focus[a]*117,0,p('M12 111V120H114V111','none',jade,3)):'')+
          l(63,141,297,141,teal,3)+grip(63+(v-1)*117,141,1,117)+tap(3,1-j,b(7,163,346,31,show?j===order&&focus[a]===v-1?jade:red:navy,6)+fit(180,184,opts[j],329,paper,15));
        return [art,'第 '+(a+1)+' 组 · 第 '+v+' 段。',(v-1===focus[a]?'位置正确。':'这次留意第 '+(focus[a]+1)+' 段。')+(j===order?'要点正确。':'选 '+good+'。')+why];
      });localReplay(labs[id],chunks.map(a=>a.join(k===2||k===3?'':' ')));return;
    }
    return articles(row);
  }
  function articles(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===146){
      const [cats,first,second]=type.split(':'),targets=[first,second].map(Number),words=tag.split('/'),examples=notes.map(z=>z.split('/')),names=['a','an','the','some','不加'];
      if(examples.some(a=>a.length!==2)||targets.some(z=>!names[z]))throw Error(id);
      function item(i){
        if(cats==='things')return i?d(0,0,21,ivory,navy,2)+l(0,0,0,-14,ink,2)+l(0,0,10,3,ink,2):p('M-12-24L-29-14L-21-2L-14-6V24H14V-6L21-2L29-14L12-24Q0-8-12-24',blue);
        if(cats==='animals')return r(3,z=>at(-18+z*19,8-z%2*15,p('M-13 0Q-7-11 1-7L9-11L8-5L16 0Q3-1-6 4L-14 8Z',teal)+d(7,-4,1,ink)));
        if(cats==='light')return d(0,-1,18,gold,ochre,2)+b(-8,15,16,10,navy,2)+r(6,z=>at(0,-2,l(0,-23,0,-28,orange,2),1,-110+z*42));
        if(cats==='menu')return i?b(-24,-9,48,24,ochre,8)+ellipse(0,-6,24,9,gold):d(0,3,17,orange)+p('M-2-12Q0-22 13-19Q7-8-2-12',jade);
        return r(i?2:1,z=>at(z*16-5,0,b(-4,-22,8,39,z?blue:ochre,2)+p('M-4 16L0 25L4 16',ink),1,13));
      }
      lab(id,title,model,'点选桌上的两件物品或两段语境，读清数字与前文。点词条把冠词或限定词放进空格。试着换一种语境，看原来的选择是否还能用。',[
        C('情境',words,0),C('放入',names,0)
      ],'核对用法',([a,j],show)=>{
        const line=examples[a][1].replace('_',j===4?'':names[j]+' '),ok=targets[a]===j;
        const art=bg('#eee9dc')+r(2,i=>tap(0,i,b(7+175*i,6,171,84,a===i?paper:'#e4e5da',9,a===i?teal:'none',2)+at(92+175*i,39,item(i),.89)+fit(92+175*i,81,words[i],158,navy,14)))+
          em(180,111,show,examples[a][0],328,15)+r(5,i=>tap(1,i,b(7+i*70,123,66,31,j===i?navy:paper,7)+t(40+70*i,144,names[i],j===i?paper:ink,15)))+
          fit(180,182,line,335,show?ok?jade:red:ink,17);
        return [art,'试读 · '+line,(ok?'形式合适。':'这里选「'+names[targets[a]]+'」。')+why];
      });return;
    }
    return some(row);
  }
  function some(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===147){
      const [row,col]=type.split('').map(Number),subjects=['人','物'],modes=['某个','任一','没有'],terms=[['someone','anyone','no one'],['something','anything','nothing']];
      if(!terms[row]?.[col])throw Error(id);
      lab(id,title,model,'先读上方语境。先点人或物选择一行，再点词语切换所在列。再把它放回原句，试着替换后面的词语，检查意思、动词或修饰位置。',[
        C('指向',subjects,0),C('范围',modes,1),C('接续',opts,k%2)
      ],'核对全句',([a,v,j],show)=>{
        const line=s1.replace('_',terms[a][v]).replace('#',opts[j]),ok=a===row&&v===col&&j===order;
        const art=bg('#e4eeed')+fit(180,21,tag,329,navy,15)+em(180,44,show,s2,331,15)+
          r(3,i=>tap(1,i,b(48+i*103,54,99,24,v===i?gold:paper,6)+t(97+i*103,71,modes[i],ink,14)))+
          r(2,u=>tap(0,u,b(6,82+34*u,38,31,a===u?teal:paper,6)+t(25,103+34*u,subjects[u],ink,14))+
            r(3,i=>tap(a===u?1:0,a===u?i:u,b(48+103*i,82+34*u,99,31,a===u&&i===v?navy:paper,6)+fit(97+i*103,103+34*u,terms[u][i],93,a===u&&i===v?paper:ink,15))))+
          tap(2,1-j,b(7,156,346,38,paper,7)+fit(180,181,line,332,show?ok?jade:red:ink,16));
        return [art,line,(ok?'搭配合适。':'可用 '+terms[row][col]+'，接续选 '+good+'。')+why];
      });return;
    }
    return tags(row);
  }
  function tags(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===148){
      const [op,pro]=tag.split('/'),negative=Number(type),forms=s1.split('/'),facts=s2.split('/');
      if(forms.length!==2||facts.length!==2)throw Error(id);
      lab(id,title,model,'先遮住问尾，读清前半句。点问尾的两个词块，核对肯否、时态和指代。再翻出事实记录，检查应该怎样回应。',[
        C('问尾',['遮住','拼接','看记录'],0),C('肯否',[op,forms[1]],1),C('指代',[pro,facts[1]],1),C('回应',opts,k%2)
      ],'核对问尾',([v,a,u,j],show)=>{
        const line=[op,forms[1]][a]+' '+[pro,facts[1]][u]+'?',ok=a===1-negative&&u===0;
        const art=bg('#e8ede7')+b(7,6,346,41,paper,7)+em(180,33,show,forms[0]+',',324,17)+
          tap(0,(v+1)%3,b(7,55,95,36,navy,6)+fit(54,79,['展开','查记录','遮住'][v],88,paper,15))+
          (v===0?b(108,55,245,36,'#c9d6d6',7)+t(230,79,'？',ink,18):
          tap(1,1-a,b(108,55,121,36,gold,6)+fit(168,79,[op,forms[1]][a],113,ink,16))+
          tap(2,1-u,b(234,55,119,36,mint,6)+fit(294,79,[pro,facts[1]][u]+'?',106,ink,16)))+
          fit(180,116,v?line:'先判前半句的肯否',325,show?ok?jade:red:navy,16)+
          fit(180,145,v===2?facts[0]:'查记录后核对回答',331,teal,15)+tap(3,1-j,b(8,161,344,31,show?j===order?jade:red:navy,7)+fit(180,182,opts[j],330,paper,15));
        return [art,'问尾 · '+(v?line:'暂时遮住。'),(ok?'问尾正确。':'问尾用 '+[op,forms[1]][1-negative]+' '+pro+'? ')+(j===order?'回答有依据。':'试答 '+good+'。')+why];
      });return;
    }
    return board(row);
  }
  function board(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===149){
      const [stage,next]=type.split('').map(Number),rule=tag.split('/'),actions=['Ask','Answer','Make','Skip','Check'];
      if(rule.length!==2||!actions[stage]||!actions[next])throw Error(id);
      lab(id,title,model,'点棋盘把棋子沿箭头移动一格。先看格子的任务，再对照资料卡。走到带星号的一格，点下方选出合适的输出。发生跳过时，下一格重新读规则。',[
        R('走到',1,2,1,'格'),C('操作',actions,0),C('输出',opts,k%2)
      ],'核对任务',([v,a,j],show)=>{
        const task=[stage,next][v-1],from=rule[v-1];
        const art=bg('#e4efed')+r(2,i=>tap(0,i+1,b(6+181*i,7,167,64,i===v-1?navy:paper,7)+
          fit(89+181*i,31,(i===0?'1':'★ 2')+' · '+actions[i?next:stage],153,i===v-1?paper:ink,17)+fit(89+181*i,56,rule[i],157,i===v-1?gold:navy,15)))+
          l(89,86,270,86,teal,3)+grip(v===1?89:270,86,0,181)+em(180,117,show,notes[v-1],332,15)+
          r(5,i=>tap(1,i,b(7+70*i,128,66,27,i===a?jade:paper,6)+fit(40+70*i,147,actions[i],61,i===a?paper:ink,14)))+
          tap(2,1-j,b(7,163,346,31,show?v===2&&a===next&&j===order?jade:red:navy,6)+fit(180,184,opts[j],330,paper,15));
        return [art,from+' · '+(v===1?'第二格才核对输出。':actions[a]),(a===task?'操作符合当前格。':'本格要执行 '+actions[task]+'。')+'星号格可用 '+good+'。'+why];
      });return;
    }
    return genre(row);
  }
  function genre(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===150){
      const [header,left,right]=tag.split('/'),slot=Number(type);
      lab(id,title,model,'先读第一行，试着把片段放进一个栏目。翻开下一条线索，再点左右两个栏目重新归档。最后选出真正支持归档的形式特征。',[
        R('阅读',1,2,1,'行'),C('栏目',[left,right],0),C('证据',opts,k%2)
      ],'核对体裁',([v,a,j],show)=>{
        const art=bg('#e8e2d6')+r(2,i=>tap(1,i,b(4+i*177,7,174,35,i===a?navy:paper,7)+fit(91+177*i,30,i?right:left,163,i===a?paper:navy,15)))+
          b(a?49:9,50,302,100,'#cfbfa9',5)+b(a?47:7,47,302,100,paper,5)+
          fit(158+40*a,68,header,286,teal,15)+r(2,i=>tap(0,i+1,em(158+40*a,95+27*i,show,v>i?notes[i]:'点击展开第二行',285,15)))+
          l(78,145,282,145,teal,3)+grip(v===1?78:282,145,0,204)+
          tap(2,1-j,b(7,165,346,30,show?a===slot&&j===order?jade:red:navy,6)+fit(180,185,opts[j],330,paper,15));
        return [art,'暂放在「'+(a?right:left)+'」。'+(v===1?'继续读。':'两条线索都已展开。'),(a===slot&&j===order?'体裁和证据相配。':'可放入「'+[left,right][slot]+'」，看 '+good+'。')+why];
      });return;
    }
    return blueprint(row);
  }
  function blueprint(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===151){
      const [x,y]=type.split('').map(Number),source=tag.split('/'),plans=s1.split('/'),results=s2.split('/');
      if(!source[x]||!plans[y]||results.length!==2)throw Error(id);
      lab(id,title,model,'把灵感来源接到合适的设计。左边可换起点，右边换方案，拉开底下的纸条查看所选方案要检查的结果。判断哪一项最能核对指定的设计要求。',[
        C('起点',source,0),C('方案',plans,0),R('试验记录',0,2,0,'步'),C('核对',opts,k%2)
      ],'核查设计',([a,v,h,j],show)=>{
        const ok=a===x&&v===y,art=bg('#e0ecef')+fit(78,20,'起点',142,teal,14)+fit(282,20,'设计',142,teal,14)+
          l(140,45+39*a,220,45+39*v,show?ok?jade:red:ochre,3)+
          r(2,i=>tap(0,i,b(5,27+39*i,140,35,i===a?navy:paper,6)+fit(75,50+39*i,source[i],133,i===a?paper:ink,14))+
            tap(1,i,b(215,27+39*i,140,35,i===v?navy:paper,6)+fit(285,50+39*i,plans[i],133,i===v?paper:ink,14)))+
          fit(180,124,h===2?results[v]:h===1?'检查 '+plans[v]:'要解决或借鉴 · '+source[x],330,navy,16)+l(25,146,335,146,teal,3)+grip(25+h*155,146,2,155)+
          tap(3,1-j,b(7,166,346,29,show?ok&&j===order?jade:red:navy,6)+fit(180,186,opts[j],330,paper,15));
        return [art,'指定起点「'+source[x]+'」。当前 '+source[a]+' → '+plans[v]+'。',(ok&&j===order?'方案对准需求。':'试试 '+plans[y]+' · '+good+'。')+why];
      });return;
    }
    return craft(row);
  }
  function craft(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===152){
      const [src,act,obj]=type.split('').map(Number),materials=tag.split('/'),ops=s1.split('/'),items=s2.split('/');
      if(!items[obj]||!materials[src]||!ops[act])throw Error(id);
      lab(id,title,model,'点材料、做法和成品三层，各选一项。把指定的材料接到合适的加工步骤，再检查最下方的英文展签有没有扩大原来的说法。图中展示两套简化例子。',[
        C('材料',materials,0),C('处理',ops,1),C('成品',items,0),C('展签',opts,k%2)
      ],'核对展签',([a,h,v,j],show)=>{
        const chosen=[a,h,v],correct=chosen.every((q,i)=>q===[src,act,obj][i]),art=bg('#eceadd')+
          fit(180,18,'起点 · '+materials[src],326,navy,15)+
          r(2,i=>l(92+175*chosen[i],45+46*i,92+175*chosen[i+1],91+46*i,teal,5))+
          r(3,i=>r(2,q=>tap(i,q,b(7+175*q,27+i*46,171,36,chosen[i]===q?navy:paper,7)+fit(92+175*q,50+i*46,[materials,ops,items][i][q],162,chosen[i]===q?paper:ink,15))))+
          tap(3,1-j,b(7,163,346,31,show?correct&&j===order?jade:red:navy,6)+fit(180,184,opts[j],329,paper,15));
        return [art,materials[a]+' → '+ops[h]+' → '+items[v],(correct&&j===order?'展签与路线对应。':'参照 '+materials[src]+' → '+ops[act]+' → '+items[obj]+'。')+good+'。'+why];
      });return;
    }
    return gallery(row);
  }
  function gallery(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===153){
      const columns=tag.split('/'),lines=notes.map(z=>z.split('/')),q=Number(type);
      if(columns.length!==3||lines.some(z=>z.length!==3))throw Error(id);
      lab(id,title,model,'两张虚构作品卡片要按同一列对照。拖动竖框，点其中一格展开。未记录的内容留空，不把另一张卡的信息移过来。最后点下栏核对介绍。',[
        R('对照列',1,3,1,'列'),C('展开',['卡片 A','卡片 B'],0),C('介绍',opts,k%2)
      ],'比较档案',([v,a,j],show)=>{
        const art=bg('#daeae9')+fit(180,18,'查找 · '+columns[q],332,navy,15)+r(3,i=>tap(0,i+1,b(8+116*i,25,111,27,i===v-1?navy:paper,5)+fit(63+116*i,44,columns[i],102,i===v-1?paper:ink,14)))+
          r(2,u=>tap(1,u,b(8,57+32*u,343,30,u===a?mint:paper,5)+r(3,i=>fit(63+i*116,77+32*u,lines[u][i],106,ink,15))))+
          b(8+116*(v-1),56,111,64,'transparent',5,ochre,2)+l(63,139,295,139,teal,3)+grip(63+(v-1)*116,139,0,116)+
          tap(2,1-j,b(7,163,346,30,show?j===order&&v-1===q?jade:red:navy,6)+fit(180,183,opts[j],329,paper,15));
        return [art,(a?'B':'A')+' · '+columns[v-1]+' → '+lines[a][v-1],(v-1===q&&j===order?'比较合适。':'查「'+columns[q]+'」，选 '+good+'。')+why];
      });return;
    }
    return beForms(row);
  }
  function beForms(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===154){
      const people=tag.split('/'),verbs=['am','is','are'],modes=['陈述','否定','提问'];
      lab(id,title,model,'把话筒交给自己、一个同伴或一组同伴。选择 be 动词，再切换陈述、否定与一般问句。留意对话框中的主语和动词如何换位。',[
        C('主语',people,0),C('动词',verbs,k%3),C('用途',modes,0)
      ],'核对介绍',([a,v,h],show)=>{
        const subject=people[a],verb=verbs[v],term=a===2?s2:s1,txt=h===2?verb[0].toUpperCase()+verb.slice(1)+' '+subject+' '+term+'?':subject+' '+verb+(h?' not ':' ')+term+'.';
        const art=bg('#dae9eb')+fit(180,18,type,332,navy,15)+r(3,i=>tap(0,i,b(8+i*116,25,112,83,a===i?paper:'#eaf4f3',7,a===i?teal:'none',1.7)+
          r(i===2?2:1,q=>person(64+116*i+(i===2?q*29-14:0),80,[jade,navy,ochre][i],1.06))+fit(64+116*i,100,people[i],105,ink,15)))+
          r(3,i=>tap(1,i,b(8+116*i,115,112,30,v===i?navy:paper,6)+t(64+116*i,135,verbs[i],v===i?paper:ink,16)))+
          tap(2,(h+1)%3,b(8,153,344,39,paper,6)+fit(180,179,txt,325,show?a===v?jade:red:ink,18));
        return [art,txt,(v===a?'搭配正确。':'主语 '+subject+' 需要 '+verbs[a]+'。')+why];
      });return;
    }
    return happening(row);
  }
  function happening(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===155){
      const names=tag.split('/'),where=notes.map(x=>x.split('/'));
      lab(id,title,model,'让画面沿时间轴走几格，注意两个区域里谁在移动。点选场景，再点下方的描述标签，区分眼前的动作和人物、动物的特征或平常的习惯。',[
        R('时间',0,5,1,'秒'),C('观察',names,0),C('说法',['此刻','特征或平时'],0)
      ],'读一读',([v,a,h],show)=>{
        function draw(i){
          const x=i*177+5,x1=29+v*21,ball=d(x1,81-21*Math.abs(Math.sin(v*.8)),9,orange,ochre);
          const cat=at(x1,i?87-19*Math.abs(Math.sin(v*.7)):87,ellipse(0,0,21,10,i?paper:gold,ochre)+d(12,-11,10,ivory,ochre)+p('M5-18L7-27L13-21L18-27L20-16',ochre)+d(16,-12,2,ink)+p('M-19-1Q-30-17-20-22','none',ochre,3));
          return tap(1,i,at(x,6,b(0,0,172,102,i===a?sky:'#edf1f0',8,i===a?teal:'none',2)+fit(86,20,names[i],152,navy,14)+
            l(8,95,164,95,jade,2)+(k===0?cat:k===3?(b(104,39,54,55,ochre,4)+r(3,z=>l(108,51+14*z,155,51+14*z,ivory,2))+person(49,92,blue,1.02)+b(52+v*12,68-v*4,23,15,gold,2)):
            i?(person(25,91,jade,.94)+person(147,91,navy,1.14)+ball):person(x1,92,navy,1.23)+tree(155,92,1.3))));
        }
        const art=bg()+draw(0)+draw(1)+l(31,125,329,125,teal,2)+grip(31+v*59.6,125,0,59.6)+
          tap(2,1-h,b(7,143,346,49,paper,7)+fit(180,160,h?'特征或平时':'此刻',314,teal,13)+em(180,182,show,where[a][h],326,16));
        return [art,names[a]+' · '+v+' 秒 · '+clean(where[a][h]),why];
      });return;
    }
    return focus(row);
  }
  function focus(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===156){
      const groups=s1.split('/'),ideal=type.split('').map(Number),focus=tag.split('/');
      lab(id,title,model,'同一句话可以强调不同内容。点词块切换轻重，再拉动下方的对照标尺，比较哪一个词回答了上面的疑问。重读高度只表示示范，不是录音的声学测量。',[
        C('第一块',['轻','重'],1),C('第二块',['轻','重'],0),C('第三块',['轻','重'],0),R('对照',1,3,1,'段')
      ],'核对焦点',([a,u,h,v],show)=>{
        const sel=[a,u,h],ok=sel.every((x,i)=>x===ideal[i]);
        const art=bg('#e8eee5')+fit(180,22,s2,331,navy,16)+r(3,i=>tap(i,1-sel[i],b(7+116*i,32,113,91,paper,7)+
          b(20+i*116,sel[i]?42:66,87,sel[i]?42:18,sel[i]?jade:sky,4)+fit(63+i*116,108,groups[i],106,sel[i]?coral:ink,sel[i]?19:15)))+
          l(63,143,295,143,teal,2)+grip(63+116*(v-1),143,3,116)+
          b(7,163,346,30,show?ok?jade:red:navy,6)+fit(180,184,focus[v-1],327,paper,15);
        return [art,groups.map((w,i)=>sel[i]?w.toUpperCase():w).join(' '),(ok?'与示范一致。':'示范 · '+groups.map((w,i)=>ideal[i]?w.toUpperCase():w).join(' ')+'。')+why];
      });return;
    }
    return zoo(row);
  }
  function zoo(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===157){
      const labels=tag.split('/'),rows=notes.map(z=>z.split('/')),valid=type.split('').map(Number);
      lab(id,title,model,'在两条过去记录之间移动时间指针。分别把动作或状态放进句子，点击下方的动词标签换一种形式，再对照时态和主语。',[
        R('记录',1,2,1,'条'),C('词形',opts,0)
      ],'核对过去',([v,j],show)=>{
        const i=v-1,target=valid[i]===0?order:1-order,read=rows[i][0].replace('_','~'+opts[j]+'~');
        const art=bg('#eeeadf')+r(2,n=>tap(0,n+1,b(8+n*175,7,169,70,i===n?paper:'#f6f4eb',8,i===n?teal:'none',1.8)+fit(92+n*175,30,labels[n],156,navy,15)+fit(92+n*175,58,rows[n][1],155,ink,15)))+
          l(92,95,267,95,teal,4)+grip(92+175*i,95,0,175)+em(180,135,true,read,331,18)+
          r(2,n=>tap(1,n,b(8+n*175,155,169,35,n===j?show?j===target?jade:red:navy:paper,6)+fit(92+175*n,178,opts[n],158,n===j?paper:ink,16)));
        return [art,clean(read),(j===target?'选对了。':'用 '+opts[target]+'。')+why];
      });return;
    }
    return roles(row);
  }
  function roles(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===158){
      const people=tag.split('/'),positions=['主语','宾语','所属'],items=notes.map(z=>z.split('/'));
      lab(id,title,model,'把代词放进句子中的不同位置，核对它指的是谁、在句子中做什么。拖动标记换人，点下栏变换词形。',[
        R('人物',1,2,1,'组'),C('位置',positions,k%3),C('试填',positions.map(q=>q+'形式'),0)
      ],'检查代词',([v,a,j],show)=>{
        const q=items[v-1],x=t=>89+182*t,word=q[j],line=['_ found a bag.','I thanked _.','This is _ bag.'][a].replace('_',a?word:word[0].toUpperCase()+word.slice(1));
        const art=bg()+r(2,i=>tap(0,i+1,b(7+181*i,5,165,66,v===i+1?paper:'#d0e3df',6)+r(items[i].length-2,n=>person(x(i)+n*28-(items[i].length-3)*14,46,i?navy:jade,.91))+fit(x(i),64,people[i],153,ink,14)))+
          l(x(0),86,x(1),86,teal,2)+grip(x(v-1),86,0,182)+fit(180,129,line,332,show?word===q[a]?jade:red:navy,19)+
          r(3,i=>tap(2,i,b(8+116*i,149,112,40,i===j?navy:paper,7)+fit(64+116*i,175,q[i],106,i===j?paper:ink,16)));
        return [art,positions[a]+' · '+line,(word===q[a]?'填写的词形合适。':'此处用 '+q[a]+'。')+why];
      });return;
    }
    return preps(row);
  }
  function preps(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===159){
      const parts=tag.split('/'),words=['in','on','at'],week=k===2;
      if(week){
        lab(id,title,model,'点选周课表，再拖动日期。把只在两天的课与连续开课的日期范围叠到同一排，核实星期二是否有课。',[
          C('课程',['A','B'],0),R('星期',1,5,2,'天')
        ],'核对范围',([a,v],show)=>{
          const days=a?[1,2,3,4]:[1,4],ok=days.includes(v);
          const art=bg()+r(2,i=>tap(0,i,b(7,6+37*i,346,34,i===a?paper:'#d5eae7',7)+em(180,29+37*i,show,notes[i],328,16)))+
            r(5,i=>tap(1,i+1,b(8+70*i,89,64,50,days.includes(i+1)?jade:paper,7)+t(40+70*i,119,['Mon','Tue','Wed','Thu','Fri'][i],days.includes(i+1)?paper:ink,15)))+
            l(40,164,320,164,teal,3)+grip(40+70*(v-1),164,1,70);
          return [art,(a?'B':'A')+' · 周'+('一二三四五'[v-1])+(ok?'有课。':'不在表中。'),why];
        });return;
      }
      lab(id,title,model,'分别查看月份、具体日期和钟点，点选介词拼在时间前。再打开完整通知，把三处时间短语放回同一句。',[
        R('时间层次',1,3,1,'项'),C('介词',words,k%3),C('通知',['片段','完整'],0)
      ],'核对时间',([v,a,h],show)=>{
        const line=words[a]+' '+parts[v-1],full=parts.map((x,i)=>(i===v-1?words[a]:words[i])+' '+x).join(' · ');
        const art=bg('#eae7da')+fit(180,25,s1,330,navy,15)+r(3,i=>tap(0,i+1,b(7+i*116,36,113,46,v===i+1?navy:paper,8)+fit(63+116*i,66,parts[i],107,v===i+1?paper:navy,16)))+
          l(63,100,295,100,teal,3)+grip(63+116*(v-1),100,0,116)+r(3,i=>tap(1,i,b(7+i*116,122,113,30,a===i?gold:paper,6)+t(63+116*i,143,words[i],ink,15)))+
          tap(2,1-h,fit(180,181,h?full:line,331,show?v===a+1?jade:red:ink,18));
        return [art,line+' · '+s2,(a===v-1?'选对了。':'这里用 '+words[v-1]+'。')+why];
      });return;
    }
    return before(row);
  }
  function before(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===160){
      const labels=tag.split('/');
      lab(id,title,model,'拖动时间指针切换前后两份记录。点动词切换过去和现在的说法，再打开对照图，检查旧记录能否说明今天的情况。',[
        R('记录',1,2,1,'次'),C('动词',opts,k%2),C('视图',['分开','并列'],0)
      ],'核对变化',([v,j,h],show)=>{
        const i=v-1,line=notes[i].replace('_','~'+opts[j]+'~'),ok=opts[j]===([good,miss][i]);
        function shape(n){
          const x=89+182*n;
          if(k===0)return at(x-18,42,badge(n?'screen':'book'),.95);
          if(k===1)return at(x,61,ellipse(-11,-3,10,16,orange)+ellipse(11,-3,10,16,orange)+l(0,-9,0,12,ink,3));
          if(k===2)return person(x,86,n?navy:jade,n?1.43:1.16);
          return at(x-17,41,badge(n?'bars:3:1:2':'work'),1);
        }
        const art=bg()+r(2,n=>tap(0,n+1,b(7+181*n,6,165,85,paper,8,i===n?teal:'none',2)+fit(89+182*n,26,labels[n],156,ink,15)+(h||i===n?shape(n):'')))+
          l(89,108,271,108,teal,3)+grip(89+i*182,108,0,182)+em(180,147,true,line,333,16)+
          r(2,n=>tap(1,n,b(7+175*n,161,171,32,j===n?navy:paper,7)+t(92+175*n,182,opts[n],j===n?paper:ink,15)));
        return [art,clean(line),(ok?'与时间一致。':'此处应选 '+[good,miss][i]+'。')+why];
      });return;
    }
    return got(row);
  }
  function got(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===161){
      const labels=tag.split('/'),pairs=notes.map(z=>z.split('/')),own=type.split('').map(Number);
      lab(id,title,model,'切换介绍对象，点不同的开头补全短句。再打开记录，检查信息说的是特征、拥有的东西，还是经常做的动作。',[
        R('对象',1,2,1,'组'),C('开头',k===1?['is','has','often']:opts,0),C('记录',['收起','显示'],0)
      ],'核对人称',([v,j,h],show)=>{
        const i=v-1,current=k===1?['is','has','often'][j]:opts[j],entry=pairs[i],correct=k===1||current===[good,miss][own[i]];
        const line=labels[i]+' '+current+' '+entry[k===1?j:0]+'.';
        const art=bg()+r(2,n=>tap(0,n+1,b(8+175*n,7,169,85,i===n?paper:'#d8eae4',7)+(k===1?at(70+n*175,14,badge(['book','sport'][n])):r(1+own[n],q=>person(92+175*n+(q-own[n]/2)*30,64,n?blue:jade,1.06)))+fit(92+175*n,84,labels[n],160,ink,14)))+
          l(92,111,267,111,teal,3)+grip(92+175*i,111,0,175)+fit(180,149,line,330,show?correct?jade:red:navy,17)+tap(2,1-h,fit(180,181,h?entry.at(-1):'点开资料',324,teal,15));
        return [art,line,(correct?'搭配成立。':'动词应选 '+[good,miss][own[i]]+'。')+why];
      });return;
    }
    return phone(row);
  }
  function phone(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===162){
      const names=tag.split('/'),roles=['找人','代记','留言','转接','介绍','约回电'],ends=type.split('').map(Number);
      lab(id,title,model,'点电话两端切换说话人，再把消息移到对应的用途。看清谁接电话、谁要传话。可以遮住原文再听一次，最后切换底部的记录。',[
        C('电话',names,0),R('用途',1,6,1,'项'),C('记下',opts,k%2)
      ],'核对留言',([a,v,j],show)=>{
        const art=bg('#e1edec')+l(54,38,301,38,teal,2,'5 4')+r(2,i=>tap(0,i,b(18+202*i,7,122,58,i===a?navy:paper,9)+at(31+202*i,17,badge('talk'),.83)+fit(97+202*i,42,names[i],74,i===a?paper:ink,14)))+
          '<g class="dictation-line">'+em(180,89,show,notes[a],330,15)+'</g><g class="dictation-mask">'+fit(180,89,'点击下方的朗读按钮',320,navy,15)+'</g>'+
          r(6,i=>tap(1,i+1,b(6+i*59,100,54,28,v===i+1?gold:paper,6)+t(33+i*59,119,roles[i],ink,14)))+
          l(33,144,328,144,teal,3)+grip(33+59*(v-1),144,1,59)+tap(2,1-j,b(7,164,346,30,show?j===order&&v===1+ends[a]?jade:red:navy,6)+fit(180,184,opts[j],327,paper,15));
        return [art,names[a]+' · '+roles[v-1]+'。','这句属于「'+roles[ends[a]]+'」。'+(j===order?'记录正确。':'应记 '+good+'。')+why];
      });localReplay(labs[id],notes);return;
    }
    return thanks(row);
  }
  function thanks(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===163){
      const help=s1.split('/'),effect=s2.split('/'),target=Number(type);
      lab(id,title,model,'把两项帮助分别与产生的结果连起来。点两侧选择，再展开感谢信，检查感谢的对象、已经发生的帮助和具体影响是否一致。',[
        C('帮助',help,0),C('结果',effect,1),C('信件',['连线','展开'],0)
      ],'核对信件',([a,v,h],show)=>{
        const ok=a===v&&a===target,art=bg('#f2ead8')+fit(180,20,tag,330,navy,15)+
          l(141,49+42*a,220,49+42*v,show?ok?jade:red:ochre,3)+r(2,i=>tap(0,i,b(6,31+42*i,145,36,a===i?navy:paper,7)+fit(78,54+42*i,help[i],137,a===i?paper:ink,15))+
          tap(1,i,b(209,31+42*i,145,36,v===i?navy:paper,7)+fit(281,54+42*i,effect[i],137,v===i?paper:ink,15)))+
          tap(2,1-h,b(8,118,344,74,paper,6)+(h?fit(180,145,'Thank you for '+help[a]+'.',327,navy,16)+fit(180,174,effect[v]+'.',324,ink,16):p('M12 122L180 169L348 122','none',ochre,2)+d(180,164,13,coral)));
        return [art,help[a]+' → '+effect[v],(ok?'帮助和影响相符。':'用 '+help[target]+' → '+effect[target]+'。')+why];
      });return;
    }
    return changes(row);
  }
  function changes(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===164){
      const labels=tag.split('/'),frames=s1.split('/'),use=s2.split('/');
      if(frames.length!==3||use.length!==3)throw Error(id);
      lab(id,title,model,'沿着三张观察卡移动标记。点「拆句」看每个谓语连接的内容，给句子选择对应的说明。再向前后各走一步，对比动词怎样改变意思。',[
        R('观察卡',1,3,1,'张'),C('说明',use,0),C('分析',['原句','拆句'],0)
      ],'核对句意',([v,j,h],show)=>{
        const i=v-1;
        const art=bg()+r(3,n=>tap(0,n+1,b(6+117*n,7,114,85,n===i?paper:'#d2e8e6',8)+at(42+117*n,18,badge(labels[n]))+fit(63+117*n,80,(n+1)+' · '+frames[n].split('~')[1],108,navy,15)))+
          l(63,110,297,110,teal,3)+grip(63+117*i,110,0,117)+em(180,147,h||show,frames[i],331,17)+
          r(3,n=>tap(1,n,b(6+117*n,161,114,31,j===n?navy:paper,7)+fit(63+117*n,181,use[n],106,j===n?paper:ink,15)));
        return [art,clean(frames[i]),(i===j?'说明合适。':'这句表示「'+use[i]+'」。')+why];
      });return;
    }
    return fold(row);
  }
  function fold(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===165){
      const heads=tag.split('/'),rows=s1.split('/'),goal=Number(type);
      lab(id,title,model,'像打开三折页那样逐栏展开。点一栏换到编辑位置，试放两条候选文字。看清给谁读、前面交代了什么，再决定要保留哪句。',[
        R('展开',1,3,1,'栏'),C('编辑',heads,0),C('试放',opts,k%2)
      ],'检查折页',([v,a,j],show)=>{
        const art=bg('#e5ece0')+fit(180,22,s2,327,navy,15)+r(3,i=>tap(1,i,b(6+117*i,36,114,74,i<v?i===a?navy:paper:'#d1dfd5',7)+fit(63+117*i,60,heads[i],106,i<v&&a===i?paper:ink,14)+fit(63+117*i,90,i<v?rows[i]:'未展开',107,i<v&&a===i?gold:navy,15)))+
          l(63,130,297,130,teal,3)+grip(63+117*(v-1),130,0,117)+
          tap(2,1-j,b(7,153,346,39,show?j===order&&a===goal?jade:red:navy,6)+fit(180,178,opts[j],332,paper,15));
        return [art,'试放到「'+heads[a]+'」'+(a>=v?'，展开后查看。':'。'),(a===goal&&j===order?'内容和栏目相配。':'可放在 '+heads[goal]+' · '+good+'。')+why];
      });return;
    }
    if(g===166){
      const pair=notes.map(s=>s.split('/'));
      lab(id,title,model,'点箭头交换两项活动的先后，再分别选择两边的动词形式。这里练习 prefer doing A to doing B。判断换位后是否仍与上面的偏好相符。',[
        C('顺序',['甲在前','乙在前'],0),C('左项',['原形','-ing'],0),C('右项',['原形','-ing'],1)
      ],'核对偏好',([a,u,v],show)=>{
        const line='I prefer '+pair[a][u]+' to '+pair[1-a][v]+'.',ok=a===Number(type)&&u&&v;
        const art=bg()+fit(180,25,tag,330,navy,15)+r(2,i=>tap(i+1,1-[u,v][i],b(7+201*i,43,145,75,i?paper:navy,7)+fit(79+201*i,68,i?'比较项':'更喜欢',137,i?navy:gold,14)+fit(79+201*i,99,pair[i?1-a:a][i?v:u],136,i?ink:paper,16)))+
          tap(0,1-a,d(180,80,23,gold)+t(180,87,'⇄',ink,25))+b(7,138,346,45,paper,7)+fit(180,167,line,327,show?ok?jade:red:ink,16);
        return [art,line,(ok?'顺序和形式都合适。':'更偏好 '+good+'，两边都用 -ing。')+why];
      });return;
    }
    if(g===167){
      const [i,j]=type.split('').map(Number),x=good.toLowerCase(),y=s2.toLowerCase(),alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ',target=x[i].toUpperCase();
      if(x[i]!==y[j])throw Error(id);
      lab(id,title,model,'横向和纵向共用一个字母。拖动下方字母尺填交叉格，点「看提示」查线索。两条词都要能读通。',[
        R('字母',1,26,alphabet.indexOf(miss.toUpperCase())+1,'位'),C('提示',['遮住','看提示'],0)
      ],'核对交叉',([v,h],show)=>{
        const c=alphabet[v-1],len=27,start=180-(x.length-1)*len/2,y0=90-(y.length-1)*len/2,ok=c===target;
        const tile=(a,b0,z)=>b(a-13,b0-13,26,26,z?paper:gold,4)+t(a,b0+6,z?z.toUpperCase():c,ink,16);
        const art=bg('#dce9ec')+fit(180,18,h?s1:tag,330,navy,14)+r(x.length,n=>tile(start+n*len,y0+len*j,i===n?'':x[n]))+
          r(y.length,n=>n===j?'':tile(start+len*i,y0+n*len,y[n]))+
          l(25,179,335,179,teal,3)+grip(25+12.4*(v-1),179,0,12.4);
        return [art,x.slice(0,i)+c+x.slice(i+1)+' × '+y.slice(0,j)+c+y.slice(j+1),(ok?'两词都成立。':'应填 '+target+'。')+why];
      });return;
    }
    return words(row);
  }
  function words(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===168||g===169||g===170||g===174){
      const cards=notes.map(s=>s.split('/')),change=g===170||g===174;
      if(cards.some(a=>a.length!==3))throw Error(id);
      lab(id,title,model,change?'点缩写所在的那一行，拉开折片，核对展开后的意思。切换另一行，比较上下文和说话人，再给任务挑一句说明。':'点选词卡，移动放大框看左右两部分。展开下方的例句，根据完整语境核对词尾或中心词给出的线索。',[
        C('词卡',cards.map(a=>a[0]),0),R(change?'展开':'聚焦',1,2,1,'步'),C('线索',['收起','展开例句'],0),C('结论',opts,k%2)
      ],'核查词义',([a,v,h,j],show)=>{
        const info=cards[a],x=v===1?89:271;
        const art=bg('#efeade')+fit(180,20,tag,328,navy,15)+r(2,i=>tap(0,i,b(7+175*i,29,171,31,i===a?navy:paper,6)+fit(92+175*i,50,cards[i][0],162,i===a?paper:ink,15)))+
          (change?b(v===1?92:8,67,v===1?176:344,36,paper,7)+fit(180,91,info[v-1],v===1?161:330,jade,17):
            r(2,i=>tap(1,i+1,b(7+175*i,67,171,36,i===v-1?gold:paper,6)+fit(92+175*i,91,info[i],159,ink,17))))+
          l(89,118,271,118,teal,2)+grip(x,118,1,182)+tap(2,1-h,em(180,151,show,h?info[2]:'点开原句核对',329,15))+
          tap(3,1-j,b(7,163,346,30,show?j===order?jade:red:navy,6)+fit(180,183,opts[j],330,paper,15));
        return [art,(change?info[v-1]:info[0]+(g===169?' ':'')+info[1])+' · '+type,(j===order?'判断正确。':'应选 '+good+'。')+why];
      });return;
    }
    return edit(row);
  }
  function edit(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===171||g===177||g===183){
      const names=tag.split('/'),clips=s1.split('/'),detail=s2.split('/'),slot=Number(type);
      if([names,clips,detail].some(r=>r.length!==3))throw Error(id);
      lab(id,title,model,g===171?'把三条笔记按日期或经历展开。拖动底片选中证据，翻出完整句子，核对日记中的人称、时态与先后顺序。':g===177?'在采访、现场和推测的笔记中寻找证据。把要用的那一句放进导语，展开来源，看看报道有没有超出已核实的范围。':'逐条查看岗位和经历，把能支持能力的那条拖到推荐栏。展开核对这件事与岗位的关系，选择恰当的申请或推荐用语。',[
        R('选择材料',1,3,1,'条'),C('展开',['提纲','完整记录'],0),C('写入',opts,k%2)
      ],'核对依据',([v,h,j],show)=>{
        const art=bg('#eee8d7')+b(5,6,350,84,navy,6)+r(17,i=>b(12+i*20,12,8,4,paper,1)+b(12+i*20,80,8,4,paper,1))+
          r(3,i=>tap(0,i+1,b(10+115*i,20,110,56,i===v-1?gold:paper,6)+fit(65+i*115,41,names[i],104,teal,14)+fit(65+i*115,64,clips[i],105,ink,15)))+
          l(65,107,295,107,teal,3)+grip(65+115*(v-1),107,0,115)+
          tap(1,1-h,em(180,145,show,h?detail[v-1]:'点开第 '+v+' 条记录',330,16))+
          tap(2,1-j,b(7,162,346,32,show?j===order&&v===slot+1?jade:red:navy,6)+fit(180,183,opts[j],330,paper,15));
        return [art,names[v-1]+' · '+clips[v-1],(j===order&&v===slot+1?'能由这条记录支持。':'对照「'+names[slot]+'」，试写 '+good+'。')+why];
      });return;
    }
    if(g===172||g===176){
      const labels=tag.split('/'),choices=notes.map(a=>a.split('/')),target=Number(type);
      lab(id,title,model,g===172?'点选沟通任务，再切换渠道，比较不同方式能保留什么线索。最后按指定任务判断哪条建议合适。':'同一个词可以按两种意思读。拉动分界线切换场景，给画面选字面或引申的解释，再判断两段怎样联系起来。',[
        R('场景',1,2,1,'项'),C('读法',choices.map(q=>q[1]),k%2),C('结论',opts,k%2)
      ],'核对对应',([v,a,j],show)=>{
        const art=bg('#e5eee8')+r(2,i=>tap(0,i+1,b(7+i*175,6,171,77,i===v-1?paper:'#d6e6e6',7)+at(75+i*175,12,badge(choices[i][2]))+fit(92+i*175,71,labels[i],157,navy,15)))+
          l(92,100,267,100,teal,3)+grip(92+175*(v-1),100,0,175)+em(180,133,show,choices[v-1][0],328,15)+
          tap(1,1-a,fit(180,155,'配对 · '+choices[a][1],329,teal,14))+
          tap(2,1-j,b(7,165,346,29,show?v-1===a&&j===order?jade:red:navy,6)+fit(180,185,opts[j],331,paper,15));
        return [art,'重点核对「'+labels[target]+'」。'+labels[v-1]+' → '+choices[a][1],(a===v-1?'搭配合适。':'试配 '+choices[v-1][1]+'。')+good+'。'+why];
      });return;
    }
    if(g===173){
      const labels=tag.split('/'),actions=s1.split('/'),links=s2.split('/'),target=Number(type);
      lab(id,title,model,'拖动下方的阅读指针，比较三个词句。点击不同的说明标签，把描述动作的词与时间、地点或对象的状态分开。',[
        R('示例',1,3,1,'句'),C('说明',links,0),C('判断',opts,k%2)
      ],'核对作用',([v,a,j],show)=>{
        const art=bg()+r(3,i=>tap(0,i+1,b(6+117*i,7,114,34,i===v-1?navy:paper,6)+fit(63+117*i,30,labels[i],105,i===v-1?paper:ink,15)))+
          em(180,74,true,actions[v-1],332,18)+l(63,101,297,101,teal,3)+grip(63+(v-1)*117,101,0,117)+
          r(3,i=>tap(1,i,b(6+117*i,122,114,29,i===a?mint:paper,6)+fit(63+117*i,142,links[i],106,ink,14)))+
          tap(2,1-j,b(7,161,346,32,show?j===order&&a===v-1?jade:red:navy,6)+fit(180,182,opts[j],330,paper,15));
        return [art,'重点核对 '+labels[target]+'。当前选中「'+links[a]+'」。',(a===v-1?'作用正确。':'这处是「'+links[v-1]+'」。')+good+'。'+why];
      });return;
    }
    return continuous(row);
  }
  function continuous(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===175){
      const words=tag.split('/'),judges=type.split('').map(Number),rules=['直接加','去 e','双写末字母','ie 换 y'];
      lab(id,title,model,'选动词，切换词尾处理方式。拖动拼写尺从原形经过变形再接 ing。观察错误操作会多出或漏掉哪个字母。',[
        C('原形',words,0),C('处理',rules,0),R('拼到',1,3,1,'步')
      ],'检查拼写',([a,u,v],show)=>{
        const word=words[a],cut=n=>[word,word.slice(0,-1),word+word.at(-1),word.slice(0,-2)+'y'][n],stem=cut(u),built=[word,stem,stem+'ing'],ok=judges[a]===u;
        const art=bg()+r(3,i=>tap(0,i,b(6+117*i,8,114,34,i===a?navy:paper,6)+fit(63+i*117,30,words[i],105,i===a?paper:ink,17)))+
          r(4,i=>tap(1,i,b(6+87*i,49,85,28,i===u?gold:paper,6)+fit(48+i*87,68,rules[i],79,ink,14)))+
          r(3,i=>tap(2,i+1,b(6+117*i,90,114,48,i===v-1?show?ok?jade:red:navy:paper,8)+fit(63+i*117,120,i<v?built[i]:'…',107,i===v-1?paper:ink,18)))+
          l(63,166,297,166,teal,3)+grip(63+117*(v-1),166,2,117);
        return [art,word+' · '+rules[u]+' → '+built[v-1],rules[judges[a]]+'，写成 '+cut(judges[a])+'ing。'+why];
      });return;
    }
    if(g===178&&k===0){
      lab(id,title,model,'移动两队抵达时间，再改约定的时间。比较读数核对 late、early 和 on time 的分界。',[
        R('要求',0,30,15,'分'),R('Blue',0,30,10,'分'),R('Green',0,30,20,'分')
      ],'核查时刻',([v,a,u],show)=>{
        const x=q=>30+10*q,when=n=>n===v?'on time':n>v?(n-v)+' min late':(v-n)+' min early',time=n=>'8:'+String(n).padStart(2,'0');
        const art=bg()+fit(180,24,'Meet at '+time(v),329,navy,17)+l(x(v),49,x(v),180,coral,2,'4 3')+
          r(3,i=>l(30,56+57*i,330,56+57*i,[coral,blue,jade][i],3)+grip(x([v,a,u][i]),56+57*i,i,10))+
          r(2,i=>fit(180,91+57*i,(i?'Green':'Blue')+' · '+time(i?u:a)+(show?' · '+when(i?u:a):''),330,i?jade:blue,16));
        return [art,'Blue · '+when(a)+'，Green · '+when(u),why];
      });return;
    }
    if(g===178||g===179||g===180||g===181||g===182){
      const rows=notes.map(z=>z.split('/')),labels=tag.split('/'),target=Number(type),verb=({
        178:'对照新闻记录和推测，保留发生的事、地点和时间。',179:'分别对照动作、状态和句中执行者，检查改写后有没有遗失条件。',180:'切换动词表的列，展开两条标注，比较拼写和读法。',181:'把场景或特征提到句首，再还原为陈述语序，核对主语和动词。',182:'切换中心词，再沿箭头拼出程度、连接词和相应结果。'
      })[g];
      if(rows.some(q=>q.length!==3))throw Error(id);
      lab(id,title,model,verb+' 点选两行，移动指针核查三段信息，再点连读窗切换结论。',[
        C('切换',labels,0),R('检查',1,3,1,'段'),C('结论',opts,k%2)
      ],'比较原句',([a,v,j],show)=>{
        const art=bg('#e8f0ed')+r(2,i=>tap(0,i,b(7+175*i,6,171,29,i===a?navy:paper,7)+fit(92+175*i,26,labels[i],161,i===a?paper:navy,15)))+
          r(2,i=>r(3,n=>tap(1,n+1,b(6+117*n,42+37*i,114,33,i===a?(n===v-1?gold:paper):'#d5e6e1',6)+fit(63+117*n,64+i*37,rows[i][n],106,ink,15))))+
          l(63,130,297,130,teal,2)+grip(63+117*(v-1),130,1,117)+
          tap(2,1-j,b(7,154,346,38,show?j===order?jade:red:navy,6)+fit(180,179,opts[j],331,paper,15));
        return [art,rows[a].join(' ')+' · '+rows[a][v-1],(j===order?'对照正确。':'应选 '+good+'。')+'注意「'+labels[target]+'」。'+why];
      });return;
    }
    if(g===184){
      const [from,to,item]=tag.split('/');
      lab(id,title,model,'拖动物品，观察它从谁手里到了谁手里。再切换叙述者，核对借入、借出和所配的介词。',[
        R('递交',0,6,0,'步'),C('主语',[from,to],0),C('动词',['lent','borrowed'],0)
      ],'检查方向',([v,a,j],show)=>{
        const line=(a?to:from)+(j?' borrowed ':' lent ')+item+(j?' from ':' to ')+(a?from:to)+'.';
        const art=bg()+person(45,88,blue,1.36)+person(315,88,jade,1.36)+t(45,109,from,navy,16)+t(315,109,to,ink,16)+p('M88 42H272M261 34L272 42L261 50','none',teal,3)+
          at(67+v*37,68,b(-20,-4,40,8,gold,2,ochre)+p('M20-4L28 0L20 4',ink),1,-12)+l(67,132,289,132,teal,2)+grip(67+v*37,132,0,37)+
          tap(2,1-j,b(7,153,346,39,show?a===j?jade:red:navy,7)+fit(180,178,line,331,paper,16));
        return [art,(v===0?'交付前。':v===6?'交付后。':'递交中。')+'假设已借出 · '+line,(a===j?'方向正确。':a?s2:s1)+' '+why];
      });return;
    }
    return syntax(row);
  }
  function syntax(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===185){
      const words=['bag','red','tin','pot','cup'],vowels='aeiou';
      lab(id,title,model,'野餐清单漏了一个词。选中词卡，再把标记拖到短元音栏目，点「核对清单」看这一栏能否补上。',[
        C('词卡',words,2),R('栏目',1,5,1,'列'),C('查漏',['遮住','对齐'],0)
      ],'核对清单',([a,v,h],show)=>{
        const art=bg('#eef0dc')+at(156,9,badge('work'),1.1)+r(5,i=>tap(1,i+1,b(6+70*i,56,67,76,i===v-1?navy:paper,7)+t(39+70*i,83,vowels[i].toUpperCase()+' '+vowels[i],i===v-1?paper:ink,17)+t(39+70*i,114,i===v-1?words[a]:h&&a!==i?words[i]:'…',i===v-1?gold:ink,16)))+
          l(39,149,319,149,teal,3)+grip(39+(v-1)*70,149,1,70)+em(180,186,h||show,words[a][0]+'~'+words[a][1]+'~'+words[a][2],322,23);
        return [art,words[a]+' → '+vowels[v-1],(v===a+1?'填对了。':'应放在 '+vowels[a]+' 栏。')+why];
      });return;
    }
    if(g===186||g===191||g===192){
      const phrases=tag.split('/'),target=type.split('').map(Number),actions=g===186?['上扬','下降']:g===191?['第一处','第二处']:['whether','weather'];
      lab(id,title,model,g===186?'点选问句，再点击线尾改变箭头。按本例比较两句的句尾走向。设备示范音只供参考，以标注为准。':g===191?'换一句话，把呼吸线放在两个可选位置之一，再按意义群读一遍。注意别把相连的词组拆开。':'换一句话，点空格试放同音词。先看句子的意思，再对照字母和例句。',[
        C('句子',phrases,0),C('选择',actions,0),C('提示',['试读','看标记'],0)
      ],'核对标记',([a,v,h],show)=>{
        const parts=notes[a].split('/'),ok=v===target[a],x=v===0?121:239;
        const art=bg()+r(2,i=>tap(0,i,b(7+175*i,8,171,33,a===i?navy:paper,6)+fit(92+175*i,30,phrases[i],159,a===i?paper:ink,14)))+
          '<g class="dictation-line">'+(g===186?tap(1,1-v,p(v?'M34 92Q128 60 211 72L320 119M302 120L320 119L312 101':'M34 92Q128 109 211 99L320 55M303 52L320 55L314 71','none',teal,4)+fit(180,152,notes[a],330,ink,18)):
          g===191?r(3,i=>tap(1,i===0?0:1,fit(62+i*118,103,parts[i],110,ink,17)))+l(x,66,x,129,orange,4)+d(x,138,8,ochre):
          tap(1,1-v,em(180,89,true,notes[a].replace('_','~'+actions[v]+'~'),330,17)+r(7,i=>b(64+34*i,108,29,30,paper,4)+t(78+34*i,128,actions[v][i]||'',navy,16))))+
          '</g><g class="dictation-mask">'+fit(180,99,'听两句再核对',329,navy,16)+'</g>'+fit(180,183,actions[v]+(h||show?' · 示例为'+actions[target[a]]:''),330,show?(ok?jade:red):ink,15);
        return [art,phrases[a]+' · '+actions[v],why];
      });
      if(g!==192)localReplay(labs[id],notes.map(x=>x.replaceAll('/',' ')));
      return;
    }
    if(g===187){
      const minutes=[13,14,15,30,40,50],words=['thirteen','fourteen','fifteen','thirty','forty','fifty'];
      lab(id,title,model,'点选英语读法，拖动分钟尺给十点钟的表盘对时。留意 -teen 或 -ty，查看时针也会跟着分钟略微移动。',[
        C('读法',words,4),R('分钟',0,59,14,'分')
      ],'核对钟面',([a,v],show)=>{
        const art=bg('#e2eeed')+d(92,84,75,paper,navy,3)+r(60,i=>at(92,84,l(0,-70,0,i%5?-67:-63,navy,1.5),1,i*6))+
          r(12,i=>t(92+51*Math.sin(i*Math.PI/6),89-51*Math.cos(i*Math.PI/6),i||12,ink,14))+
          at(92,84,l(0,0,0,-33,ink,5),1,300+v/2)+at(92,84,l(0,0,0,-58,coral,3),1,v*6)+d(92,84,4,ink)+
          tap(0,(a+1)%6,fit(259,63,'ten '+words[a],164,navy,20))+t(259,111,'10:'+String(v).padStart(2,'0'),show?v===minutes[a]?jade:red:ink,30)+
          l(25,180,335,180,teal,3)+grip(25+310*v/59,180,1,310/59);
        return [art,'ten '+words[a]+' · 当前指到 '+v+' 分。','应为 10:'+minutes[a]+'。'+why];
      });return;
    }
    return clocks(row);
  }
  function clocks(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===188){
      const lines=['Would you like _ tea?','Is there _ tea left?',"There isn't _ tea.",'I have _ tea.'],cases=['招待','询问','否定','肯定'];
      lab(id,title,model,'拖动水位改变杯中茶量。换一个说话目的，再点 some 或 any，分别核对句型与杯中实际情况。',[
        R('茶量',0,5,3,'格'),C('目的',cases,0),C('填入',opts,0)
      ],'核对情境',([v,a,j],show)=>{
        const ok=j===order===(a===0||a===3),truth=a===1?null:a===2?v===0:v>0;
        const art=bg('#ece7db')+b(74,39,30,51,paper,12,ochre,5)+b(19,18,64,93,paper,8,navy,2)+b(23,105-v*16,56,v*16,'#c97e38',3)+r(5,i=>l(24,25+i*16,34,25+i*16,ink,1.5))+
          r(4,i=>tap(1,i,b(120+115*(i%2),22+46*Math.floor(i/2),109,38,a===i?navy:paper,7)+t(174+115*(i%2),46+46*Math.floor(i/2),cases[i],a===i?paper:ink,14)))+
          em(180,143,true,lines[a].replace('_','~'+opts[j]+'~'),331,18)+r(2,i=>tap(2,i,b(7+175*i,158,171,33,i===j?gold:paper,6)+t(92+175*i,180,opts[i],ink,15)));
        return [art,truth===null?'这杯能回答 '+(v?'Yes.':'No.'):(truth?'与茶量相配。':'改变茶量或换一个情境。'),(ok?'本例搭配合适。':'这里试试 '+(a===0||a===3?'some':'any')+'。')+why];
      });return;
    }
    if(g===189){
      lab(id,title,model,'拖动列车开出与我到站的时刻。越过同一时刻时，检查 by the time 后的参照点与 already 表示的先后是否还成立。',[
        R('开车',0,30,8,'分'),R('到站',0,30,14,'分')
      ],'检查界点',([a,v],show)=>{
        const when=x=>'9:'+String(x).padStart(2,'0'),line=a<v?'The train had already left.':a===v?'The train left as I arrived.':'The train was still there.';
        const art=bg()+r(2,i=>fit(180,23+i*69,(i?'I arrived · ':'Train left · ')+when(i?v:a),327,navy,15)+l(30,50+69*i,330,50+69*i,teal,4)+grip(30+10*(i?v:a),50+69*i,i,10))+
          fit(180,160,'By the time I got there …',327,teal,14)+fit(180,184,line,331,ink,16);
        return [art,'开车时间相对到站时间'+(a===v?'相同。':(a<v?'早 ':'晚 ')+Math.abs(a-v)+' 分钟。'),(a<v?'可以说 had already left。':'开车并不早于到站。')+why];
      });return;
    }
    if(g===190){
      const numerals=['zero','one','two','three','four','five','six','seven','eight'],denom=['','','half','third','quarter','fifth','sixth','seventh','eighth'];
      lab(id,title,model,'用分母决定一条纸带分几份，再逐份涂色。加上一条或两条完整纸带，读一读整数和分数部分怎样衔接。试试涂满一整条。',[
        R('整条',0,2,1,'条'),R('分母',2,8,4,'份'),R('涂色上限',1,8,3,'份')
      ],'核对读法',([a,v,u],show)=>{
        const n=Math.min(u,v),word=n===v?numerals[a+1]:(a?numerals[a]+' and ':'')+numerals[n]+' '+(n===1?denom[v]:v===2?'halves':denom[v]+'s');
        const art=bg('#f2eade')+r(2,i=>b(14,9+35*i,332,28,i<a?jade:paper,5)+fit(180,28+35*i,i<a?'one':'—',314,i<a?paper:teal,15))+
          r(v,i=>tap(2,i+1,b(14+i*332/v,81,332/v-2,36,i<n?gold:paper,4)+t(13+(i+.5)*332/v,105,i+1,ink,14)))+
          fit(180,145,(a?a+' + ':'')+n+' / '+v,332,navy,20)+fit(180,180,word,330,ink,19);
        return [art,word+(u>v?'。可涂份数不超过本条总份数。':''),why+(n===v?'这一整条直接并入整数。':'')];
      });return;
    }
    return finish(row);
  }
  function finish(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===193){
      lab(id,title,model,'沿跑道移动选手，观察观众的反应。点选人或赛事作为主语，把状态和引起这种感受的事物分开，再替换形容词。',[
        R('进度',0,6,4,'格'),C('主语',['The fans','The race'],0),C('形容词',opts,0)
      ],'核对描述',([v,a,j],show)=>{
        const line=(a?'The race is ':'The fans are ')+opts[j]+'.',art=bg(sky)+b(0,82,360,53,'#de936a',0)+l(0,108,360,108,paper,2)+r(8,i=>person(34+42*i,76-(v+i)%3*4,i%2?jade:navy,.86))+
          person(33+48*v,117,coral,1.12)+l(322,85,322,132,paper,3)+l(33,147,321,147,teal,2)+grip(33+48*v,147,0,48)+
          tap(1,1-a,fit(180,185,line,331,show?(a===0)===(j===order)?jade:red:ink,18));
        return [art,line,(a?'The race is exciting. ':'The fans are excited. ')+why];
      });return;
    }
    if(g===194){
      const who=['Mia','Ben'],where=['at school','in town'],times=['on Friday','on Sunday'],labels=['人物','地点','时间'];
      lab(id,title,model,'先定下事实，再依次把焦点移到人物、地点和时间。检查强调句是否把其他信息也保留下来。',[
        C('谁',who,0),C('哪里',where,0),C('何时',times,0),R('强调',1,3,1,'项')
      ],'复核事实',([a,u,h,v],show)=>{
        const parts=[who[a],where[u],times[h]],line='It was ~'+parts[v-1]+'~ that '+(v===1?'':parts[0]+' ')+'sang'+(v===2?'':' '+parts[1])+(v===3?'':' '+parts[2])+'.';
        const art=bg()+fit(180,25,parts[0]+' sang '+parts[1]+' '+parts[2]+'.',331,navy,16)+
          r(3,i=>tap(i,1-[a,u,h][i],b(7+116*i,42,113,62,i===v-1?gold:paper,6)+fit(63+116*i,64,labels[i],104,teal,14)+fit(63+116*i,90,parts[i],105,ink,15)))+
          l(63,125,295,125,teal,3)+grip(63+(v-1)*116,125,3,116)+em(180,171,true,line,332,17);
        return [art,clean(line),why];
      });return;
    }
    if(g===195){
      const lines=['Bright stars shine','Silver rivers flow','Night birds call','Yellow lanterns glow'],beats=[[1,1,1],[2,2,1],[1,1,1],[2,2,1]],sounds=['braɪt · stɑːz · ʃaɪn','ˈsɪlvə · ˈrɪvəz · fləʊ','naɪt · bɜːdz · kɔːl','ˈjeləʊ · ˈlæntənz · ɡləʊ'];
      lab(id,title,model,'四行短句为本次练习新写。点选一行，观察下方读音，移动计数器试分音节，再展开音节点。每个双元音仍只对应一个音节。',[
        R('行号',1,4,1,'行'),R('计算',1,7,3,'拍'),C('提示',['先数','分音节'],0)
      ],'核查长短',([v,u,h],show)=>{
        const n=beats[v-1].reduce((x,y)=>x+y,0);
        const art=bg('#e5ebf3')+r(4,i=>tap(0,i+1,b(7,6+i*29,346,27,i===v-1?navy:paper,6)+fit(107,25+i*29,lines[i],193,i===v-1?paper:ink,14)+
          ((h||show)?r(beats[i].reduce((x,y)=>x+y,0),q=>d(221+23*q,20+i*29,6,i===v-1?gold:teal)):'')))+
          fit(180,145,sounds[v-1],328,navy,17)+l(36,175,324,175,teal,2)+grip(36+48*(u-1),175,1,48);
        return [art,'第 '+v+' 行，试填 '+u+' 个音节。',(u===n?'数对了。':'这行共 '+n+' 个音节。')+why];
      });return;
    }
    if(g===196){
      const words=['slightly','quite','extremely'],feelings=['a little cold','fairly cold','very, very cold'];
      lab(id,title,model,'移动观察者自述的程度尺，再点击修饰词，比较英文记录有没有夸大原话。刻度只区分本例的三档表达。',[
        R('自述',1,3,1,'档'),C('修饰词',words,2)
      ],'核对程度',([v,a],show)=>{
        const art=bg('#d7eaf1')+r(3,i=>tap(0,i+1,b(8+116*i,23,112,79,i===v-1?navy:paper,8)+r(i+1,q=>d(64+116*i+(q-i/2)*19,47,7,i===v-1?paper:blue))+fit(64+116*i,81,feelings[i],105,i===v-1?paper:ink,14)))+
          l(64,123,296,123,teal,3)+grip(64+116*(v-1),123,0,116)+tap(1,(a+1)%3,em(180,172,true,'It feels ~'+words[a]+'~ cold.',330,19));
        return [art,'原话 · '+feelings[v-1],(v-1===a?'本例的程度相符。':v-1<a?'程度写得太重。':'程度写得偏轻。')+why];
      });return;
    }
    throw Error('Unknown activity '+id);
  }

  [
    ["english.restore-letter-case-in-short-runs", "补齐三个相邻字母的大小写", "121-0", "print", "按顺序填进中间", "h _ j", "先读 H 到 J，再对照两边的字形。", "i", "J", "h 后面是 i，这行用小写。"],
    ["english.starting-line-g2l-match-m-through-p-capitals-with-lowercase-at-word-start", "对照大写字母和图词，补 M 到 P 的小写词首", "121-1", "print", "照着 P 补出铅笔", "_encil", "大写 P 从 M 往后数三步。", "p", "m", "pencil 用小写 p 开头，milk 才是 m。"],
    ["english.alphabet-match-upper-and-lower", "把同一个英文字母的大小写配对", "121-2", "print", "给 G 配小写伙伴", "G → _", "两张字模的大小写不同，位置相同。", "g", "D", "G 和 g 都在第七位。"],
    ["english.beijing-three-upper-track-b-and-d-in-word-cards", "在姓名和动物词卡上认出方向不同的 b 和 d", "121-3", "print", "找出小狗的词首", "_og", "竖在右边，圆肚子在左边。", "d", "b", "dog 的首字母是 d，和姓名 Dan 的 D 同一位。"],
    ["english.capitalize-names-and-place-labels", "在英语名签中把人名和地名的开头写成大写", "121-4", "print", "补全名签上的地名", "Mina · _eijing", "城市名由大写开头。", "B", "b", "Beijing 和 Mina 都把首字母大写。"],
    ["english.identify-a-letter-in-a-street-sign", "从公共标志中辨认英文字母", "121-5", "print", "把标志中的 P 记成小写", "→ P · _", "箭头只指方向，不抄进字母栏。", "p", "P", "P 的小写是 p。"],
    ["english.recognize-the-ordered-letters-that-build-a-word", "按顺序辨认构成英文单词的字母", "121-6", "print", "对照 book 补漏掉的一位", "bo_k", "从左到右逐个数，别跳过重复的字母。", "o", "k", "book 中间两个字母都是 o。"],
    ["english.kepu8-lower-literary-name-capitals", "核对英语文学人名的各部分首字母", "121-7", "print", "按姓名表补全姓氏开头", "Jane _usten", "姓的首字母在字母表第一位。", "A", "a", "Jane 和 Austen 都用大写字母起头。"]
  ].forEach(install);
  [
    ["english.yilin-seven-lower-distinct-diary-day", "核对英文户外日记日期与文中相对时间", "122-0", "2,3,-1,0", "Thu/Fri/Sat/Sun/Mon", "We hiked ~yesterday~.", "I feel better ~today~.", "Fri", "Sun", "周六的昨天是周五，周日写的 today 则是周日。"],
    ["english.bj-three-lower-reset-tomorrow-for-each-dialogue", "翻到新一天的英语对话时重新判断 tomorrow 指哪天", "122-1", "1,2,1,1", "Mon/Tue/Wed/Thu/Fri", "Let's go ~tomorrow~.", "See you ~tomorrow~.", "Wed", "Thu", "两个 tomorrow 都向后数一天，说话日变了，日期也跟着变。"],
    ["english.anchor-english-relative-time-phrases-to-the-story-event", "根据英语故事的参照事件理解相对时间短语", "122-2", "1,2,1,0", "May 2/May 3/May 4/May 5", "It opened ~the next day~.", "The bell rang ~just then~.", "May 4", "May 3", "第一句从五月三日数到次日，第二句的 just then 指所叙述的当时。"],
    ["english.fj6b-day-p23", "区分今天的日期和明天的节日", "122-3", "1,2,1,0", "May 30/May 31/Jun 1/Jun 2", "Children's Day is ~tomorrow~.", "We celebrate ~today~.", "Jun 1", "May 31", "五月三十一日的次日是六月一日，两句指向同一天。"],
    ["english.pep-six-lower-reading-weekend-log", "结合英文周末留言的日期还原动作发生日", "122-4", "1,2,1,0", "Thu/Fri/Sat/Sun", "I will bake ~tomorrow~.", "I'm baking ~today~.", "Sat", "Fri", "周五预告和周六实况都落在周六。"],
    ["english.pep-seven-upper-distinct-post-date", "辨别英语生日帖的发布时间和正文日期", "122-5", "2,3,-1,0", "Jun 4/Jun 5/Jun 6/Jun 7", "My party was ~yesterday~.", "I turn thirteen ~today~.", "Jun 5", "Jun 7", "发帖日、办派对的日子和生日需要分开记录。"],
    ["english.biography-relative-year", "用英文传记中的相对时间补全年表", "122-6", "0,1,1,3", "1990/1991/1992/1993/1994", "She left ~the following year~.", "She returned ~three years later~.", "1994", "1993", "先从 1990 到 1991，再从 1991 加三年。"],
    ["english.sh9-family-infer-when-a-story-rule-starts-from-a-relative-time-clue", "用英语叙事的相对时间还原约定何时开始生效", "122-7", "0,2,6,4", "9:54/9:55/9:56/9:57/9:58/9:59/10:00", "It opens ~in six minutes~.", "Only ~four more minutes~ to wait.", "10:00", "9:54", "等待的起点不同，开门时刻仍是十点。"]
  ].forEach(install);
  [
    ["english.pep-three-lower-distinct-senses-action", "把英文感官动词同观察中实际使用的感觉对应", "123-0", "40", "比较两块布的触感", "~Touch~ both pieces of cloth.", "I ~see~ two blue squares.", "Feel both pieces.", "Compare their colours.", "同样用手摸才能比较触感，颜色来自视觉。"],
    ["english.match-senses-to-evidence-in-a-simple-english-report", "用英语分清是摸到、闻到还是尝到", "123-1", "23", "记录橙子的气味", "It ~smells~ fresh.", "It ~tastes~ sour.", "It smells fresh.", "It tastes sour.", "fresh 是第一句闻到的感受，sour 是尝到的味道。"],
    ["english.pep-three-lower-distinct-scene-matching", "给英文感官小书的同一场景配上多条观察句", "123-2", "04", "给草地页再配一句触觉", "I ~see~ green grass.", "I ~feel~ soft grass.", "I touch the grass.", "I hear a train.", "触摸对象也是原来那片草地。"],
    ["english.pep-three-lower-distinct-sense-book", "按英文感官小书的主题选择页句并作分享", "123-3", "10", "给音乐教室配听觉页句", "We ~hear~ songs here.", "We ~see~ three drums here.", "We hear songs.", "We see drums.", "歌声能听到，鼓的数量来自眼睛观察。"],
    ["english.taste-and-texture-adjectives-recommend-food-by-criteria", "按口味、口感和温度用英语说明食物差别", "123-4", "34", "只记录饼干的味道", "The biscuit ~tastes~ sweet.", "It ~feels~ rough to my fingers.", "It is sweet.", "It feels rough.", "粗糙说的是触感，不表示甜度。"],
    ["english.fltrp-seven-upper-distinct-tea-memory", "用英语从喝茶回忆里找出触发思乡的细节", "123-5", "20", "哪条线索勾起了家乡记忆", "The ~smell~ of tea took me home.", "I ~saw~ a tall tower abroad.", "The smell of tea", "The tall tower", "took me home 是闻到茶香后产生的联想。"],
    ["english.read-food-memories-with-a-specific-sensory-clue", "用感官线索说明食物为什么唤起某段回忆", "123-6", "31", "是什么让我想起爷爷", "The ~taste~ reminded me of Grandpa.", "Later I ~heard~ the train.", "The taste", "The train", "reminded me of 明确把味道和爷爷联系起来。"],
    ["english.sh9-love-anchor-a-sensory-detail-to-the-moment-a-gift-was-received", "把有根据的感官细节放到收到礼物的具体时刻", "123-7", "41", "第一次收到书签时", "The bookmark ~felt~ cold at first.", "Later, I ~heard~ a bell.", "It felt cold.", "I heard a bell.", "later 把铃声放在了另一个时刻。"]
  ].forEach(install);
  [
    ["english.sflep-seven-lower-agree-with-one-influence-but-question-an-only-claim", "用英语承认一种成长影响再对“只有它才重要”提出异议", "124-0", "0", "Friends matter/Only friends", "~Friends matter~, I agree.", "But my teacher ~also~ helped me.", "Friends are one influence.", "Only friends matter.", "也受到老师影响，反对的是 only 的范围。"],
    ["english.fltrp-seven-upper-distinct-counter-offer", "辨认英文节庆讨论中的同意、顾虑与替代提议", "124-1", "1", "Size/Colour", "I love the ~red~ flag.", "It is ~too big~. Try a smaller one.", "Keep red and cut the size.", "Change red to green.", "保留红色，缩小尺寸。提议没有更换颜色。"],
    ["english.fltrp-seven-upper-distinct-disagree-kindly", "在英语协商中先回应再提出不同的庆祝方案", "124-2", "0", "A party/The hall", "I agree we should ~have a party~.", "The hall is full. ~Our room~ is free.", "Try our classroom.", "Cancel the party.", "先答应办庆祝活动，再提出改用空教室。"],
    ["english.bnu8l-state-the-exact-point-accepted-without-changing-the-speech-preference", "转述英语对话中的局部同意与仍保留的选择", "124-3", "1", "Vote by voice/Tone is clear", "I agree we can ~hear the tone~.", "But let's ~vote on paper~.", "Vote on paper.", "Vote by voice.", "认可语调清楚，同时主张纸上表决。"],
    ["english.fltrp-eight-upper-distinct-reach-agreement", "区分英语争议中的议题和是否达成一致", "124-4", "0", "Class paper/Its name", "We ~all want~ a class paper.", "We ~still disagree~ on its name.", "The name is open.", "The name is fixed.", "同意办班报，名字尚未定下。"],
    ["english.fltrp-eight-upper-distinct-speaker-scope", "核对英文辩论文字稿里部分同意后保留的分歧", "124-5", "1", "Time cost/Accuracy", "I ~trust the result~ too.", "But this method ~takes too long~.", "Reliable but slow", "Quick and reliable", "takes too long 指耗时，结果的可信度已得到认可。"],
    ["english.sh8-imagine-agree-to-one-requirement-without-accepting-an-entire-proposal", "用英语说明同意哪一项以及仍待修改的地方", "124-6", "1", "Map size/Heading", "We ~all like~ the heading.", "Use the map ~if it fits~.", "Check the map size.", "Everything is ready.", "地图还要检查尺寸，标题已经确认。"],
    ["english.sh9-better-me-respond-to-a-stated-objection-with-a-politer-feasible-option", "用英语回应同伴提出的限制，再试一种具体办法", "124-7", "0", "Need to see/Small print", "Yes, everyone must ~see it~.", "This is ~too small~. Can we enlarge it?", "Try a larger copy.", "Keep this small copy.", "大家都要看清，放大副本是对准困难的建议。"]
  ].forEach(install);
  [
    ["english.jieli5b-combined-food-fruit-grape-and-kind", "用 food、fruit、grape 读类别三级，并用 kind 追问具体种类", "125-0", "0", "food/fruit/grain foods", "pear/grape/apple", "noodles/rice/bread", "grape", "What kind of fruit grows in bunches?", "grape 是水果的一种，葡萄成串生长。noodles 在另一条支路。"],
    ["english.pep-three-lower-distinct-old-things-question", "按英文旧物问句的类别给出具体例子", "125-1", "1", "old things/books/toys", "stories/poems/comics", "dolls/kites/balls", "dolls", "Which toys look like little people?", "dolls 指玩偶，是旧玩具的一种。"],
    ["english.jieli5a-appendix-use-kind-to-ask-about-a-type-of-item", "从物品类别理解 what kind of", "125-2", "1", "menu/drinks/soups", "milk/juice/tea", "pea soup/pumpkin soup/tomato soup", "pumpkin soup", "What kind of soup uses pumpkins?", "pumpkin 是原料名，完整的菜名要保留 soup。"],
    ["english.beijing-six-lower-extend-a-word-row-using-a-common-category", "从整行英语词确定类别再补一个同类词", "125-3", "0", "word box/colours/shapes", "gold/white/blue", "circle/triangle/square", "blue", "red, yellow, green, …  再加「蓝色」", "共同类别是颜色，blue 符合这条线索。"],
    ["english.examples-introduced-by-such-as-do-not-close-category", "理解 such as 或 including 引出的动物例子及类别范围", "125-4", "0", "pond life/animals/plants", "frog/snail/duck", "lotus/reed/grass", "duck", "Animals such as frogs and …  找有羽毛的", "such as 列出动物的例子，池边还有其他种类。"],
    ["english.kepu8-lower-classify-poetic-examples", "辨认英语诗评中总称与列举的关系", "125-5", "1", "poem/people/nature", "poet/fisher/child", "mountains/rivers/stars", "rivers", "Nature, including mountains and …  找河流", "山与河流是诗中列举的两种自然景物。"],
    ["english.kepu8-lower-place-names-levels", "在英语地名表区分大洲和城市", "125-6", "1", "places/continents/cities", "Asia/Europe/Africa", "Lima/Cairo/Venice", "Venice", "找出意大利城市", "Venice 是城市，Europe 是大洲。"],
    ["english.yilin-eight-lower-category-evidence", "为英语网络导览中的分支选择上位栏目", "125-7", "0", "city guide/places/people", "City Museum/town park/library", "residents/visitors/guides", "City Museum", "Which place shows the town's past?", "City Museum 是参观地点，residents 指当地居民。"]
  ].forEach(install);
  [
    ["english.sh8-body-test-whether-a-nod-means-listening-or-agreement-using-the-next-turn", "用后续一句话核对点头是聆听还是同意", "126-0", "nod:1", "Mia 点头/Ben 点头", "I ~agree~ with your plan.", "Please ~tell me more~.", "Ben wants to hear more.", "Ben accepts the plan.", "Ben 只要求继续说明，Mia 明确同意。"],
    ["english.coordinate-a-gesture-with-an-english-oral-explanation", "让手势、目光或动作与英语口头说明互相配合", "126-1", "way:0", "指向 A/指向 B", "Point to ~A~ as you say it.", "The finger points to ~B~.", "Look at A, please.", "Look at B, please.", "口头说明里的字母应和动作指向一致。"],
    ["english.anchor-an-english-gesture-to-a-shared-landmark", "用手势和英语地标消除面对面指向歧义", "126-2", "way:1", "A 门/B 门", "I mean the gate marked ~A~.", "Can you point to ~B~ too?", "Go to Gate B.", "Turn to your left.", "两人面对面，直接说出 B 门并请对方再指一次更清楚。"],
    ["english.bnu-eight-lower-reading-gesture-context", "把英文手势说明中的人群与场合限定词保留下来", "126-3", "palm:0", "本组排练/另一组排练", "~In our group~, this means stop.", "~Here~, it means hello.", "Our group uses it to stop.", "Everyone means stop.", "动作的含义按本组约定解释，不能把范围扩大。"],
    ["english.sh8-body-caption-a-gesture-using-an-explicit-scene-clue-before-naming-the-emotion", "给英语手势图加说明时先核场景线索", "126-4", "up:1", "邀请提问/无声片段", "Any questions? A hand goes up.", "We can ~only see~ the hand rise.", "A hand goes up.", "She has a question.", "没有声音的片段只给出了动作，意图需要再核实。"],
    ["english.sh8-body-clarify-a-gesture-interpretation-without-assigning-a-person-a-fixed-trait", "用礼貌的英语追问替代从一个动作给人定性", "126-5", "eye:1", "尚未回答/正确复述", "Lee looked down. We ~waited~.", "Lee ~repeated every step~ correctly.", "What helps you listen?", "You never listen.", "正确复述提供了听懂的证据，追问沟通方式更合适。"],
    ["english.sh8-body-outline-two-contextual-meanings-with-a-worked-example-for-each", "替同一动作写两种英语释义并各配一例", "126-6", "palm:1", "校门入口/舞台排练", "At the gate it means ~wait~.", "At rehearsal it means ~begin~.", "Start the scene.", "Wait at the gate.", "排练约定用这个动作表示开始，入口另有约定。"],
    ["english.sh8-body-read-hand-shape-and-movement-as-separate-sign-description-fields", "按手形、朝向和动作核对英语手语图解", "126-7", "hand:0", "定格照/连拍说明", "One still. ~No movement record~.", "The notes say the hand ~moves up~.", "Check the motion in a clip.", "It must move up.", "定格照可查手形，却不能单独确定运动方向，需查完整图解。"]
  ].forEach(install);
  [
    ["english.yilin-eight-upper-distinct-paper-imperative", "用英语祈使句表达手作顺序和不要做的事", "127-0", "1", "前两格写数字，最后一格留空", "Fill all three boxes./前两格写好/第三格也写了", "Don't fill the last box./前两格写好/最后一格空着", "Leave the last one blank.", "Write in every box.", "Don't fill 阻止在最后一格书写。"],
    ["english.imperative-instructions", "用动词原形开头表达操作指令", "127-1", "0", "直接发出翻开书的指令", "Open your book./学生开始翻书/指令可以执行", "Opening your book./读到一个短语/缺少完整的指令", "Start with Open.", "Start with Opens.", "直接向对方发出指令，用动词原形 Open。"],
    ["english.fltrp-seven-lower-distinct-negative-command", "用英语否定祈使句劝阻具体动作", "127-2", "1", "让骑车的人留在车道上", "Ride on the grass./转向草地/骑到了草地上", "Don't ride on the grass./避开草地/沿车道骑行", "Keep off the grass.", "Go onto the grass.", "Don't 接动词原形，明确制止在草地骑车。"],
    ["english.fltrp-seven-lower-distinct-please-place", "给英语祈使句正确安放 please 和句末逗号", "127-3", "0", "把 please 放在句尾，补出逗号", "Be quiet, please./先提出请求/用逗号隔开 please", "Be, quiet please./在 Be 后停下/逗号切开了 Be quiet", "Be quiet, please.", "Be, quiet please.", "句尾的 please 可用逗号隔开，Be 和 quiet 连读。"],
    ["english.fltrp-seven-lower-distinct-warning-or", "读懂英语祈使句后 or 引出的不良后果", "127-4", "1", "Leave now, or you'll be late.", "Wait here./继续等/按句中预测会迟到", "Leave now./现在动身/按要求动身了", "Waiting risks being late.", "Waiting saves time.", "or 引出不按要求行动时的后果。"],
    ["english.fltrp-wusi-eight-upper-distinct-imperative-result", "区分英语祈使句后 and 引出的结果与 or 引出的另一种后果", "127-5", "0", "Write it down, or you may forget.", "Write it down./记在纸上/多了一条备忘", "Don't write it down./没有记下/可能忘记", "You may forget without a note.", "You will certainly forget.", "may 指一种可能，不能说必然。"],
    ["english.sh8-comics-match-an-immediate-warning-to-the-visible-panel-cue", "在漫画里用英文短祈使句指明眼前具体状况", "127-6", "1", "前面有箱子，让人把它移开", "Look at the box./看向箱子/箱子还在原地", "Move the box, please./开始移箱/通道空了", "The way is clear now.", "Say it again after it is clear.", "箱子移开后，已经没有同一个障碍。"]
  ].forEach(install);
  [
    ["english.fltrp-wusi-nine-distinct-even-more", "读懂英语未来预测中 even 对比较级的强调", "128-0", "0:48:42:38:33", "四代样机从早到晚/噪声读数", "This bus is quieter.", "The next one may be ~even quieter~.", "Even quieter than this bus", "The quietest in the world", "even 强调比较程度，参照对象是这一辆车。"],
    ["english.beijing-five-lower-preserve-one-of-and-the-place-boundary-in-a-city-caption", "转述英语名胜介绍时保留 one of 和比较范围", "128-1", "0:65:79:82:85", "本市公园从小到大/面积示意", "It is ~one of~ the largest parks", "~in this city~.", "Among the largest in town", "The largest in the country", "one of 指一组中的一个，in this city 限定了范围。"],
    ["english.fltrp-wusi-seven-upper-distinct-gradual-change", "用英语比较级重复结构读懂逐渐变化", "128-2", "0:60:48:31:20", "沿途四次观测/剩余距离", "The island looked closer.", "It was getting ~closer and closer~.", "The distance got smaller.", "The island grew larger.", "越来越近说的是距离逐步缩短。"],
    ["english.paired-comparatives-track-two-changes", "用成对比较级表达两种变化的方向", "128-3", "1:11:16:22:38", "出发时间从早到晚/站内人数", "~The later~ we left,", "~the busier~ the station became.", "Later trips met bigger crowds.", "Leaving late emptied the station.", "两项同时增加，记录本身不能证明一种变化造成另一种变化。"],
    ["english.fltrp-nine-upper-distinct-paired-comparison", "用英语成对比较级说明一种变化伴随另一种变化", "128-4", "1:25:20:15:10", "依次多等五分钟/余下分钟", "~The longer~ we wait,", "~the less time~ we have.", "More waiting, less time left", "More waiting, more time left", "前半句越久，后半句越少。"],
    ["english.fltrp-wusi-nine-distinct-linked-change", "按英文读书经历判断两个比较级描述的变化方向", "128-5", "1:9:7:5:3", "等书的时间从短到长/耐心自评", "~The longer~ I waited for the book,", "~the less patient~ I felt.", "I grew less patient.", "I became more patient.", "等待时间增加，耐心自评分下降。"],
    ["english.sflep-nine-lower-bound-a-superlative-by-personal-experience", "用 that I’ve ever seen 限定英语最高级只及个人见闻", "128-6", "0:8:12:15:20", "我见过的树从矮到高/高度示意", "It is the tallest tree", "~that I've ever seen~.", "Tallest among trees I have seen", "Tallest tree on Earth", "另一个人见过的树可以更高，个人见闻不覆盖整个世界。"]
  ].forEach(install);
  [
    ["english.yilin-seven-lower-distinct-exclamation-head", "按英语感叹句的中心词选择 what 或 how", "129-0", "sport", "跑得真快", "a fast runner/she is", "fast/she runs", "What", "How", "a fast runner 是名词短语，fast 修饰 runs 时表示程度。"],
    ["english.fltrp-wusi-eight-upper-distinct-exclaim-shape", "看英文感叹句的中心词选择 what 或 how", "129-1", "talk", "声音真清楚", "a clear voice/she has", "clearly/she sings", "What", "How", "voice 是名词，clearly 强调唱得多么清楚。"],
    ["english.exclaim-with-what-and-how-in-an-english-tour", "用 What 和 How 两种感叹句介绍景物", "129-2", "plant", "这座花园真美", "a pretty garden/it is", "pretty/the garden is", "What", "How", "garden 是事物，pretty 是特征。"],
    ["english.sh9-ideas-reorder-english-words-and-punctuate-a-question-or-exclamation", "用词序与标点重组成英语信息问句或感叹句", "129-3", "book", "这本书真有用", "a useful book/this is", "useful/this book is", "What", "How", "useful 的开头是辅音音素，用 a。感叹句中 this is 保持陈述语序。"],
    ["english.fj6b-word-p26", "用感叹句说出惊喜", "129-4", "screen", "这部电影太精彩了", "an exciting film/it is", "exciting/the film is", "What", "How", "exciting 的开头是元音音素，单数名词 film 前用 an exciting。"],
    ["english.exclamation-what-noun-how-property", "用 what 或 how 感叹事物与特征", "129-5", "sun", "今天阳光真好", "a lovely day/it is", "lovely/the day is", "What", "How", "What 引出 a lovely day，How 突出 lovely。"],
    ["english.exclamative-what-how-noun-or-degree", "按名词短语或程度表达选择 what 和 how 感叹句", "129-6", "plant", "这些花真香", "sweet flowers/they are", "sweet/the flowers smell", "What", "How", "flowers 是复数，不加 a。How 后面用 sweet 表示程度。"]
  ].forEach(install);
  [
    ["english.beijing-three-upper-greet-the-person-just-introduced", "听到 This is 后向刚被介绍的朋友问好", "130-0", "0", "谁是刚介绍的新朋友？/正在招呼/新朋友", "~Lily~, come here.", "This is ~Ella~.", "Hello, Ella!", "Hello, Lily!", "This is 后面介绍的是 Ella，Lily 是刚才被叫来的同伴。"],
    ["english.name-card-respect-preferred-form", "读两种姓名介绍并按本人提供的称呼交流", "130-1", "1", "本人希望怎么称呼？/希望的称呼/姓名", "My name is ~Lin Mei~.", "Please call me ~Mei~.", "Hi, Mei!", "Hi, Lin!", "优先使用本人给出的称呼。"],
    ["english.pep-three-lower-distinct-board", "读英文自我介绍板时分清姓名栏和来自哪里", "130-2", "0", "填写 From 一栏/Name/From", "I'm ~Ben~.", "I'm from ~Canada~.", "Canada", "Ben", "Name 要填姓名，From 后面填来处。"],
    ["english.pep4-community-separate-a-diary-speakers-origin-from-the-new-home", "沿视频日记说话人分辨来自哪里和现住哪里", "130-3", "1", "Jin 现在住哪里？/现在住处/原来住处", "I'm from ~West Town~.", "Now I live in ~Green City~.", "Green City", "West Town", "now 标明现在，from 指来处。"],
    ["english.pep-five-upper-original-newcomer-help", "分清新同学来自哪里和想学什么", "130-4", "1", "她想学什么？/想学的事/来处", "I'm from ~Dali~.", "I want to learn to ~skate~.", "Skating", "Dali", "want to learn 指向要学的活动。"],
    ["english.fltrp-seven-upper-distinct-self-fields", "按英文自我介绍的句首提示填写生日月份和愿望", "130-5", "0", "核对生日月份/生日月份/愿望", "My birthday is in ~June~.", "I hope to play the ~guitar~.", "June", "Guitar", "in June 填生日月份，hope 介绍心愿。"],
    ["english.fltrp-eight-upper-distinct-self-map", "英语自画像中给外貌、能力和偏好各找一条说明", "130-6", "1", "找出画画这项本领/能力/外貌", "I have ~curly hair~.", "I can ~draw curls~.", "I can draw curls.", "My hair is curly.", "can 后面说能做的事，头发卷是外貌。"]
  ].forEach(install);
  [
    ["english.yilin-eight-upper-distinct-ocean-scope", "在英语海洋介绍中保留百分比所指的统计范围", "131-0", "60:20:40", "20 bays surveyed/40 other bays", "60% of the ~20 surveyed bays~ were clean.", "Clean bays", "12 surveyed bays", "24 surveyed bays", "只能直接说明调查过的二十个海湾。"],
    ["english.shanghai6-percentage-scope-in-a-green-plan", "读懂英文计划中百分数限定的对象", "131-1", "25:80:120", "80 new bikes/120 bikes in all", "Plan: paint 25% of the ~80 new bikes~.", "Paint blue", "20 new bikes", "30 new bikes", "new 限定了分母，只把八十辆新车纳入计划。"],
    ["english.read-world-surface-share-and-keep-the-denominator", "从英文海陆比例说明中找准地球总表面积和统计范围", "131-2", "71:100:50", "全部地表图格/局部图格", "Oceans cover about 71% of ~Earth's surface~.", "等面积百格示意", "About 71 cells in 100", "71 cells in any small map", "全地表的近似比例不能直接套用到某张局部地图。"],
    ["english.yilin-seven-upper-distinct-budget-share", "用英文饼图核对家庭各类预算占比的大小", "131-3", "25:400:600", "Family A · 400/Family B · 600", "Food is ~a quarter~ of A's budget of 400.", "Food", "100 for food", "150 for food", "a quarter 是四分之一，家庭 A 的预算总量是四百。"],
    ["english.read-an-english-percentage-with-its-reference-group", "读英语百分数时保留比例所对应的群体", "131-4", "40:25:50", "25 readers/50 readers", "40% of ~25 readers~ chose fiction.", "Fiction", "10 readers", "20 readers", "比例相同，另一组人数翻倍时相应人数也翻倍。"],
    ["english.she-eight-lower-distinct-budget-share", "从英语义卖项目预算读出各项用途所占份额", "131-5", "30:200:300", "Budget · 200/Trial · 300", "~Plan~: 30% of 200 yuan for books.", "Books", "60 yuan planned", "60 yuan already paid", "预算是计划分配，不能据此断言已经支付。"],
    ["english.she-eight-lower-distinct-survey-scope", "写英语储蓄调查报告时把百分比还原到受访群体", "131-6", "20:30:150", "30 respondents/150 pupils in all", "Six of ~30 respondents~ saved weekly.", "Weekly savers", "20% of respondents", "20% of all pupils", "六除以三十，结论只直接适用于受访者。"]
  ].forEach(install);
  [
    ["english.connect-an-english-career-wish-to-a-checkable-near-term-action", "用英语把职业愿望和一项可回查的近期行动连起来", "132-0", "1:1", "Mon/Wed/Fri", "I want to be a writer. ~Wednesday~ is free.", "Buy a hat/Write a tale", "A new story", "A new hat", "星期三写一篇故事，作品能作为写作练习记录。"],
    ["english.beijing-six-lower-write-a-scrapbook-caption-as-a-hope", "给毕业纪念册的未来画像配一句英语心愿", "132-1", "0:2", "Now/Next week/One day", "~One day~ I want to be a painter.", "Paint a landscape/See a match", "A painting", "A ticket", "愿望写的是将来当画家。配一幅自己画的风景更能说明心愿。"],
    ["english.write-a-future-self-letter-with-a-checkable-next-step", "在写给未来自己的英语信中安排可核对的下一步", "132-2", "1:0", "Today/Tomorrow/Sunday", "~Today~ I will check two new words.", "Learn everything/Look them up", "Two word notes", "A big dream", "把查到的两个词记下来，未来可以据此核对。"],
    ["english.promise-with-action-owner-and-checkpoint", "用英语作出有行动者和核对点的承诺", "132-3", "0:1", "Thursday/Friday/Saturday", "I promise to send the list ~on Friday~.", "Send the list/Make it sunny", "A sent message", "A sunny day", "承诺由自己发送，消息记录可以证明是否按约完成。"],
    ["english.term-action-goal", "把英文新学期计划中的做法与目标配对", "132-4", "0:0", "Daily/Monthly/Yearly", "I want clearer speech. I'll practise ~daily~.", "Read aloud/Buy a poster", "A short recording", "A poster", "每天朗读并留下一段录音，可以比较发音的变化。"],
    ["english.yilin-seven-upper-distinct-hobby-future", "在英语爱好短文中补出练习怎样支持未来职业", "132-5", "1:2", "Mon/Tue/Wed", "I hope to act. I practise lines ~on Wed~.", "Draw a car/Rehearse", "A rehearsal clip", "A picture", "排练台词为今后的表演做准备。"],
    ["english.shanghai-wusi-nine-upper-distinct-dream-job", "从英语职业咨询中提取实现目标要做的准备", "132-6", "0:1", "May 3/May 4/May 5", "Reporter training: check one quote ~May 4~.", "Check the source/Guess a name", "A checked note", "A guess", "核对引语的来源并留下记录，是记者需要练习的技能。"]
  ].forEach(install);
  [
    ["english.yilin-seven-lower-distinct-fantasy-appeal", "辨认英文奇幻作品介绍中的情节和推荐理由", "133-0", "0:0", "找出钟在故事里做的事", "The ~clock~ sends two friends to an island.", "I love the ~surprise~.", "The trip is unexpected.", "The clock never works.", "抵达小岛是情节，惊喜是读者的反应。"],
    ["english.write-an-english-performance-review-with-a-checkable-detail", "用可回查的现场细节写英语演出评论", "133-1", "1:1", "看现场细节再写感受", "I ~found~ the entrance moving.", "One quiet drum ~grew louder~.", "The rising sound drew me in.", "The dancing was excellent.", "鼓声由弱到强可以支持听觉方面的评论，没有舞蹈记录。"],
    ["english.yilin-eight-upper-distinct-book-life", "区分英文学校故事书中的场景、内容与推荐理由", "133-2", "0:1", "找明白的推荐理由", "Two new pupils ~share a desk~.", "I ~like how~ they become friends.", "Read it for the friendship.", "Read it for the races.", "同桌是故事情境，成为朋友的过程是推荐理由。"],
    ["english.yilin-eight-upper-distinct-booklet-review", "给英语好友班刊撰写与作品细节对应的友善评价", "133-3", "0:0", "对班刊中的图片给具体反馈", "Each hobby has ~a photo~.", "I ~enjoyed~ this page.", "The photos made each hobby clear.", "Everything was the best ever.", "第一条评论解释了图片怎样帮助读者，比笼统夸奖明确。"],
    ["english.fltrp-nine-upper-distinct-review-shift", "在英语书评中追踪读者看法改变与计划采用的办法", "133-4", "1:0", "找出改变后的看法", "~Now~ I think maps are useful.", "The reader ~plans~ to draw a map.", "A map seems worth trying.", "The map is already finished.", "认为有用是看法的改变，打算画图不能当作已经完成。"],
    ["english.sh9-leisure-plan-a-film-review-with-background-plot-opinion-and-a-specific-reader-in-mind", "把英语影评素材分清背景、情节、评价和推荐对象", "133-5", "0:0", "为短片的音乐评价找细节", "Two voices ~meet at the station~.", "I ~felt~ their joy in the duet.", "The duet conveys joy.", "The costumes look new.", "在车站合唱是故事细节，服装没有相应记录。"],
    ["english.yilin-nine-upper-distinct-painter-profile-wrap", "用英语给画家介绍补一段有作品依据的个人评价", "133-6", "1:1", "找支持活力评价的画面", "I ~find~ the birds full of life.", "A bird spreads its wings and ~dives~.", "The dive looks lively.", "I heard a loud song.", "展翅俯冲是画面可见的动作，没有声音信息。"]
  ].forEach(install);
  [
    ["english.fltrp-wusi-seven-lower-distinct-former-habit", "根据英语传记中的 used to 判断过去的习惯与现在的改变", "134-0", "stop:1111101", "步行记录 · 过去怎么上学", "I ~used to walk~ to school.", "~Now~ I cycle.", "I used to walk.", "I still walk every day.", "过去常走路，现在改成骑车。"],
    ["english.used-to-affirm-negative-and-question-for-past-pattern", "用 used to 对比过去的惯常状态和现在", "134-1", "stop:1111111", "场馆开放记录 · 用 Did 追问过去", "It ~used to open~ on Sundays.", "It is closed on Sundays ~now~.", "Did it use to open on Sundays?", "Did it used to open on Sundays?", "did 已标明过去，后面用 use to。"],
    ["english.yilin-eight-lower-used-contrast", "分清 get used to 和 used to 后的动作形式", "134-2", "start:0000000", "骑车记录 · 正在慢慢适应", "I ~used to walk~ every day.", "I am ~getting used to~ cycling.", "getting used to cycling", "getting used to cycle", "适应某项活动用 get used to doing，表示过去习惯用 used to do。"],
    ["english.fltrp-seven-upper-distinct-used-to-past", "从英语 used to 恢复过去的习惯或状态", "134-3", "stop:1111111", "地点记录 · 哪段时期是湖", "There ~used to be~ a lake here.", "Today it is a square.", "It was a lake.", "It is still a lake.", "used to be 指过去的状态。"],
    ["english.fltrp-wusi-seven-lower-distinct-old-negative", "将英语 used to 改写为含 did 的否定句和疑问句", "134-4", "start:0000000", "游泳记录 · 否定过去的习惯", "I ~never swam~ as a child.", "Now I often swim.", "I didn't use to swim.", "I didn't used to swim.", "否定句中 didn't 后面是 use。"],
    ["english.sflep-nine-lower-contrast-one-memory-with-an-old-habit", "用 once 和 sometimes 区分英语回忆中的一次经历与过去的习惯", "134-5", "repeat:0001000", "到访记录 · 过去总共几次", "I went there ~only once~ in May.", "Now I ~sometimes~ go.", "Once in May", "Once a week in May", "only once 表示过去那个月只有一次，sometimes 表示有时发生。"]
  ].forEach(install);
  [
    ["english.pep-three-lower-distinct-card-invite", "用英文提议一起做卡片并区分单人行动", "135-0", "1", "邀请两人一起做贺卡/一起动手", "watch me work/watching me work", "make a card together/making a card together", "make", "watch", "together 表明共同参与，watch me 只让对方观看。"],
    ["english.pep-three-upper-garden-plan", "用 We can 为校园花园提出具体行动", "135-1", "0", "The grass is dry./提出浇草的具体行动", "water the grass/watering the grass", "plant a tree/planting a tree", "water", "plant", "目标是给现有草坪浇水。也可用 We can 说出具体做法。"],
    ["english.suggest-a-specific-alternative-with-why-not", "用 Why don’t we 或 Why not 提出合适的替代行动", "135-2", "1", "I'm busy on Friday./周六两人都有空", "meet on Friday/meeting on Friday", "meet on Saturday/meeting on Saturday", "Saturday", "Friday", "换到周六可以避开已说出的冲突。"],
    ["english.jieli6a-change-the-verb-after-why-not-and-how-about", "用 Why not 和 How about 提建议时换对动词形式", "135-3", "0", "We need help from Lin./提议请 Lin 帮忙", "ask Lin for help/asking Lin for help", "help Lin/helping Lin", "ask", "help", "Why not 后用 ask，How about 后用 asking。help Lin 会改变帮助的方向。"],
    ["english.reply-to-a-new-classmate-with-a-shared-activity", "接住新同学的爱好并提出共同活动", "135-4", "0", "I like drawing./邀请新同学一起画画", "draw together/drawing together", "read a report/reading a report", "draw", "read", "共同画画回应了新同学的兴趣，可以用问句征求意见。"],
    ["english.fltrp-eight-lower-distinct-suggestion-question", "用英语疑问句提出可商量的团队建议", "135-5", "1", "Our team needs a map./试用问句和大家商量", "hide the map/hiding the map", "make a map/making a map", "make", "hide", "两种问句都能征求意见。How about 后接 making，We can 是陈述式提议。"]
  ].forEach(install);
  [
    ["english.jieli6a-support-an-apology-with-the-story-action", "联系英语故事里实际做过的事补写道歉", "136-0", "02", "Tao · what happened/Tao · tomorrow", "I ~forgot~ your book.", "I'll ~bring it tomorrow~.", "Sorry I forgot your book.", "Sorry I lost your keys.", "道歉要承认忘了带书，明天带来是补救。"],
    ["english.beijing-four-upper-apology-and-joint-repair", "回应英文道歉并约好一起补救", "136-1", "12", "Bo/Sue", "I'm ~sorry~ about the mess.", "Let's ~clean up~ together.", "It's OK. Let's clean up.", "No need. Leave the mess.", "先表示谅解，再约好一起收拾。"],
    ["english.beijing-four-upper-borrow-and-report-damage", "在英语借物对话中从借用转到说明损坏和致歉", "136-2", "01", "Kit · what happened/Kit · to Pat", "I ~broke~ your ruler.", "I'm ~sorry~.", "Sorry. I'll replace it.", "May I borrow it?", "尺子已经损坏，先道歉并提出补偿，借用请求不合时序。"],
    ["english.pep5b11-rule-p65", "从影院对话读出提醒与道歉的关系", "136-3", "01", "An observer/A viewer", "People ~turned towards us~ as we talked.", "~Sorry~ for being noisy.", "We'll be quiet.", "Let's talk louder.", "周围人在交谈时转过头，随后为噪声道歉。"],
    ["english.she54-seven-lower-distinct-apology-space", "用英文为追问私人问题道歉并给对方选择", "136-4", "12", "Lee/Lee", "~Sorry~ I kept asking.", "You ~needn't answer~.", "It's fine to skip that.", "Tell me now.", "承认追问，并把是否回答的选择留给对方。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-verdict", "分清英文戏剧结尾的道歉、谅解和最终决定", "136-5", "12", "The actor/The director", "I'm ~sorry~ I was late.", "I understand. We'll ~start at five~.", "We start at five.", "The show is cancelled.", "谅解后的明确决定是五点开始，并未取消。"]
  ].forEach(install);
  [
    ["english.beijing-four-upper-new-year-goal-more-than", "读懂英文新年目标里 more than 和具体数量的区别", "137-0", "over:10:1", "目标/读书记录", "Read ~more than ten~ books.", "I finished ~ten~.", "Ten is short of the goal.", "Ten meets the goal.", "整数计数至少要达到十一。"],
    ["english.pep-six-upper-original-limits-of-a-count", "读出 over 和 may 对统计数字的限制", "137-1", "over:20:1", "看得见/遮挡处", "~Over 20~ balls are visible.", "There ~may~ be more behind the box.", "More than 20 are visible.", "Exactly 20 in all", "over 排除二十，may 不保证遮挡处一定还有。"],
    ["english.distinguish-a-lower-bound-from-an-exact-depth-in-english", "用 over 保留英语测量标签的严格下界", "137-2", "over:2000:100", "鲸/沉船", "Whale: ~over 2,000~ metres down.", "Wreck: ~3,800~ metres down.", "Deeper than 2,000 metres", "Exactly 2,000 metres", "鲸的位置给出了严格下界，沉船的数值不能替代鲸的深度。"],
    ["english.sh8-wildlife-carry-approximation-year-and-unknown-into-english-podcast-notes", "按纸面访谈保留年份、约数和未提供的数据", "137-3", "about:120:5", "2019/2021", "2019: ~about 120~ nests.", "2021: the reserve ~opened~.", "About 120 nests in 2019", "120 nests in 2021", "后一个年份没有提供巢数。"],
    ["english.sh8-wildlife-keep-an-up-to-bound-separate-from-a-typical-value-in-an-animal-blog", "写英语动物介绍时保留 up to 上界和观察对象", "137-4", "up:42:1", "成体/幼体", "Adults can grow ~up to 42~ cm.", "Two young ones: ~14 and 17~ cm.", "Adults can reach 42 cm.", "Every adult is 42 cm long.", "up to 包含上界，不表示每只都达到上界。"],
    ["english.yilin-eight-upper-distinct-wild-data", "在英语动物问答中辨认约数和趋势的区别", "137-5", "about:50:2", "五月/四月", "May: ~about 50~ birds.", "April: ~no count~.", "No trend can be confirmed.", "Numbers rose by 50.", "缺少四月同口径记录，约数不能推出趋势。"]
  ].forEach(install);
  [
    ["english.choose-a-school-plan-whose-action-addresses-the-evidenced-cause", "让英文校园计划中的解决行动回应查到的原因", "138-0", "1:8:8:2", "次日散落纸张/清走旧纸/加上桶盖", "Wind blows paper out of ~open bins~.", "Count loose sheets ~the next day~.", "Fewer sheets with lids", "Sweeping stopped the wind", "桶盖改变了纸被吹出的条件，复查时再数散落纸张。"],
    ["english.beijing-four-upper-find-which-help-worked", "在英语互助对话中认出真正奏效的办法", "138-1", "0:0:3:0", "能读清的行数/放大字号/只换纸色", "I ~still can't~ read the small print.", "After larger print: ~It works!~", "Larger print helped.", "Colour alone helped.", "It works 紧跟放大字号后的尝试。"],
    ["english.fltrp-wusi-seven-upper-distinct-volunteer-routine", "从英文志愿者报道解析排练遇到的困难和调整方法", "138-2", "1:0:0:1", "一小时内安排的短暂停顿/延长排练/短暂休息", "An hour ~without a break~ was tiring.", "The group added ~one short pause~.", "One break in an hour", "An hour-long break", "改变的是一小时中的停顿安排，休息没有持续整整一小时。"],
    ["english.fltrp-nine-upper-distinct-green-check", "用英文家庭习惯记录说明环境问题、行动与复查方法", "138-3", "0:4:1:4", "每次购物用的塑料袋/带布袋/只列清单", "We used ~four bags per trip~.", "Count bags on the ~next trip~.", "One bag this time", "One bag all year", "要按相同的每次购物口径比较。"],
    ["english.plan-and-review-school-pressure-support-with-stated-limits", "用英语把校园压力中的限制、支持选择和复查结果写清", "138-4", "1:3:3:1", "同一天待交任务/加一项练习/协商提交日", "Three tasks are ~due on Friday~.", "Check the ~agreed dates~ next week.", "Only one still due Friday", "No pressure remains", "修改日期可以核对，不能由日期断言个人感受完全改变。"],
    ["english.sh9-ideas-choose-a-note-that-demonstrates-how-an-idea-solved-a-defined-problem", "按英语单元目标选出能说明办法怎样解决问题的记录", "138-5", "0:0:7:0", "闭台后的还书本数/开放还书箱/更换书架", "The desk shuts ~before I arrive~.", "Count returns ~after closing~.", "Seven books after closing", "A larger bookshelf helped", "闭台后仍有七本归还，和新设的还书箱相符。"]
  ].forEach(install);
  [
    ["english.yilin-eight-lower-practice-manners-result", "用英语 too 和 enough 判断礼貌行为能否实现", "139-0", "4:8:6", "等待时间/简短说明/完整发言", "She waited long enough./She did not wait long enough.", "She did not interrupt too soon./She spoke too soon.", "等待时间足够", "等待时间不足", "例子中等到对方讲完才开口，显示耐心。"],
    ["english.fltrp-wusi-seven-upper-distinct-rewrite-enough", "用英语形容词加 enough 改写能否完成某事", "139-1", "3:7:5", "可放书本数/三本/七本", "The box is big enough./The box is not big enough.", "It isn't too small./It is too small.", "容量够用", "容量不足", "big 是形容词，enough 放在后面。"],
    ["english.degree-too-enough-threshold", "用 too 和 enough 判断是否达到可行门槛", "139-2", "5:9:7", "可用绳长/近处/远处", "It is long enough./It isn't long enough.", "It isn't too short./It is too short.", "长度达标", "绳子太短", "正好等于门槛时已经够用。"],
    ["english.sh8-appendix-for-of-evaluation-and-an-enough-threshold", "在英语短记中核对人物评价和足够条件", "139-3", "6:8:6", "支架承重/小展板/大展板", "It is strong enough./It is not strong enough.", "It isn't too weak./It is too weak.", "承重达标", "承重不足", "条件来自支架的承重，并不评价摆展板的人。"],
    ["english.sh8-wildlife-update-an-enough-statement-for-two-time-and-task-specific-thresholds", "按时间及任务分别改写英语 enough 的达标表述", "139-4", "4:7:5", "字迹深浅/教室/会场", "It is dark enough./It isn't dark enough.", "It isn't too light./It is too light.", "当前地点达标", "当前地点不够深", "同一张海报可能只达到教室要求。"],
    ["english.yilin-eight-lower-enough-order", "区分 enough 修饰形容词与名词时的位置", "139-5", "4:8:6", "椅子数量/四人组/八人组", "There are enough chairs./There aren't enough chairs.", "There aren't too few chairs./There are too few chairs.", "椅子够用", "座位不足", "enough 放在名词 chairs 前。描述通道足够宽则说 wide enough。"]
  ].forEach(install);
  [
    ["english.fltrp-eight-upper-distinct-title-prediction", "从英语故事题名的性格词推测可能出现的阻碍", "140-0", "2", "A Shy Host/把来客拒之门外", "Bo opened the door.", "He ~invited~ both guests in.", "Did Bo invite them in?", "What did the guests eat?", "题名引发猜测，邀请客人进门与预测冲突。"],
    ["english.bnu8l-turn-an-emoji-reading-question-into-a-checkable-text-target", "把英语读前疑问改成可以逐项回到文中核对的阅读目标", "140-1", "1", "Marks on My Books/记号表示已经读完", "I marked ~five~ books.", "The marks mean ~finished~.", "How many, and why?", "Who sold the books?", "原文指出数量和用途，能分别查到。"],
    ["english.fltrp-eight-upper-distinct-mirror-guess", "从英语故事的镜面图像提出可回读验证的问题", "140-2", "1", "The Silver Mirror/印记像月亮", "A ~pale curve~ crossed the glass.", "It looked ~like the moon~.", "What did the curve look like?", "How much did the mirror cost?", "浅色曲线与月形联想都有文字支持。"],
    ["english.yilin-eight-lower-practice-headline-angle", "用英文报道副标题缩小城市变化的阅读重点", "140-3", "1", "Our City · New Ideas/社区提供试验空间", "Teams design and ~test~ tools.", "A local ~lab~ is open to them.", "Where can teams test ideas?", "How old is the city?", "副标题把焦点放在创新，开放的实验室可以做测试。"],
    ["english.sh9-twain-distinguish-an-authors-verified-name-from-an-illustration-based-prediction", "区分英语读前卡的作者身份资料和场景预测", "140-4", "0", "A Writer at the Door/两人是亲属", "One ~carried a case~.", "The other ~held the door~.", "What did each person do?", "How old were their parents?", "动作能查到，亲属身份没有证据。"],
    ["english.she54-nine-lower-journey-preview", "从探险报道的标题与图像提出待核实的英语问题", "140-5", "0", "A Shorter Route/航行已经节省时间", "We ~hoped~ to save time.", "Our boat set out ~at dawn~.", "What was the aim of this trip?", "What colour was the captain's hat?", "目标和出发时刻已知，实际用时还要查航行记录。"]
  ].forEach(install);
  [
    ["english.fltrp-wusi-eight-upper-distinct-painted-movement", "用英语把画作的线条特征和观看感受联系起来", "141-0", "0", "柔和的水波/尖锐的山峰", "The ~curves~ make me feel calm.", "The ~sharp lines~ feel tense.", "Curves make me feel calm.", "Curves are sharp corners.", "线条是观察到的特征，makes me feel 用来引出个人感受。"],
    ["english.art-label-identify-creator-work-and-form", "把英语美术展签的作者、作品和表现形式对齐", "141-1", "0", "文字展签/作品示意", "~Bo Lin~ · Three Cattle · Ink", "A sketch of ~three animals~", "Artist: Bo Lin", "Artist: Three Cattle", "这张虚构展签按作者、标题、材料排列。Ink 指墨。"],
    ["english.she54-seven-upper-distinct-opera-expression", "按声音与形体线索读懂英文戏曲表演介绍", "141-2", "1", "声音/动作", "The singer holds a ~high note~.", "One ~sleeve~ flies up.", "A sleeve rises.", "A note stays high.", "上扬的袖子是动作，高音是声音线索。"],
    ["english.yilin-seven-lower-distinct-museum-label", "从英语展签提取工艺品造型和观赏方式", "141-3", "0", "鱼尾/观看方式", "The fish has a ~red tail~.", "Move around to ~see both sides~.", "The tail is red.", "Watch only from the front.", "red 表示颜色，观看方法在另一句中。"],
    ["english.fltrp-wusi-eight-upper-distinct-material-role", "分辨英文艺术报道中材料本身与它扮演的形象", "141-4", "1", "原材料/扮演的角色", "The artist used a ~pencil~.", "A bear uses it as a ~bridge~.", "It acts as a bridge.", "It acts as a boat.", "铅笔是实物，桥是它在故事里扮演的形象。"],
    ["english.bnu-nine-upper-anchor-contrasting-moods-to-two-parts-of-a-painting", "用英语把一幅画中两种不同感受分别落到具体区域", "141-5", "1", "水面/山峰", "The waves look ~peaceful~.", "The jagged peaks look ~wild~.", "Sharp peaks feel wild.", "Sharp peaks are smooth waves.", "分开看左右两区，锯齿般的轮廓对应山峰。"]
  ].forEach(install);
  [
    ["english.learn-a-word-with-its-partners", "把新词和常用搭配一起记", "142-0", "日记常搭配哪个动词？", "garden/library/studio", "grow plants/keep a diary/edit a film", "We ~grow plants~ here./I ~keep a diary~ now./We ~edit a film~ together.", "keep", "grow", "keep a diary 是常用搭配，连动词一起记。"],
    ["english.test-english-flashcards-by-retrieval-and-an-unseen-example", "用英语卡片做主动回想并用新例检查", "142-1", "哪一站的例子表示归还？", "gate/desk/screen", "meet/return/show", "I ~meet~ Mia./~Return~ the book./Please ~show~ the photo.", "desk", "gate", "抽走词卡后用例句检查 return 的意思。"],
    ["english.fltrp-wusi-seven-upper-distinct-memory-journey", "用英语熟悉地点与物件建立形容词记忆路线", "142-2", "图书室对应哪个形容词？", "tree/library/screen", "tall/quiet/bright", "The tree is ~tall~./This room is ~quiet~./The screen is ~bright~.", "quiet", "bright", "按树、图书室和屏幕的顺序分别记高、安静、明亮。"],
    ["english.link-english-words-to-a-retraceable-memory-route", "用固定路线记忆并复查英语词项", "142-3", "由种子走到电影，中间是什么？", "garden/shelf/studio", "seed/story/film", "Plant the ~seed~./Read a ~story~./Make a ~film~.", "story", "seed", "中间站书架对应故事，复查时路线保持不变。"],
    ["english.kepu8-learner-keep-usage-cues-in-an-english-vocabulary-notebook", "用整句保留新词的搭配和意义线索并能在新语境重用", "142-4", "表达已经适应新座位", "garden/reading room/lab", "grew up/got used to/turned on", "I ~grew up~ here./I ~got used to~ sitting here./I ~turned on~ the screen.", "got used to sitting here", "got used to sit here", "表示适应时，to 后可以接动词的 -ing 形式。"],
    ["english.pep-nine-upper-distinct-initial-memory-test", "用英文首字母提示词反查记忆清单的顺序", "142-5", "按 R、S、T 回想第二项", "garden/desk/studio", "Rose/Stone/Tree", "R for ~Rose~./S for ~Stone~./T for ~Tree~.", "Stone", "Tree", "S 仍在第二位，T 在第三位。"]
  ].forEach(install);
  [
    ["english.beijing-four-lower-read-a-stress-mark-and-a-sentence-arrow-separately", "把英语词内重读记号和句尾升降箭头分开读", "143-0", "00", "升调例/降调例", "rea/dy/Ready? ↗", "rea/dy/Ready. ↘", "Same stressed syllable", "Stress switches at the end", "两例都是第一拍重读，句末升降在变化。"],
    ["english.jieli5a-rev-use-print-markers-to-identify-the-stronger-syllable-of-a-word", "按印刷方块标记辨认词内哪个音节较重", "143-1", "01", "table/today", "ta/ble/TA · ble", "to/day/to · DAY", "Different strong beats", "Both start strong", "大写音节是重拍，table 在前，today 在后。"],
    ["english.jieli5b-holiday-check-the-er-sound-without-inferring-that-every-er-word-is-a-job", "从 -er 例词区分末尾读音与词所代表的类别", "143-2", "00", "职业/亲属", "teach/er/a teacher", "broth/er/a brother", "Same ending, different groups", "Both are jobs", "两词的末尾都可弱读，词义所属的类别不同。"],
    ["english.beijing-six-lower-rejoin-syllables-on-a-song-sheet", "从英语歌谱的音节连字符还原完整单词再朗读", "143-3", "01", "拼读一/拼读二", "sun/ny/sun-ny day", "a/way/look a-way", "Join parts of one word.", "Add a space at each mark.", "课堂分音节的短横不是单词间的空格。"],
    ["english.fltrp-eight-lower-distinct-record-stress", "按书面词性给英语 record 标出重音位置", "143-4", "01", "名词/动词", "rec/ord/keep a record", "re/cord/record a sound", "Stress moves to the second beat.", "Stress never moves.", "作名词时通常第一音节重读，例中动词通常重读第二音节。"]
  ].forEach(install);
  [
    ["english.demonstrative-distance-number", "按距离和数量使用 this、that、these、those", "144-0", "bag", "展示桌/a school item/school items", "单数用 is。", "复数用 are。", "this", "those", "指示词同时要和数量、位置相符。"],
    ["english.jieli5a-food-assign-these-and-those-to-the-correct-tray-in-a-dialogue", "按远近指向核对 these 和 those 对应哪盘食物", "144-1", "dish", "点心桌/an apple/apples", "只有一个时用单数。", "近处用 these，远处用 those。", "these", "those", "把说话人移到另一端，再判断哪边更近。"],
    ["english.answer-what-is-that-at-the-zoo", "用英语问答远处一只动物的名称", "144-2", "pet", "小猫观察区/a cat/cats", "远处可问 What's that? 回答 It's a cat.", "多只时可以答 They're cats.", "that", "these", "问名称时要说出是什么动物。"],
    ["english.switch-from-one-animal-to-a-group", "按动物数量切换 This is 和 They are", "144-3", "pet", "宠物介绍台/a cat/cats", "近处一只可说 This is a cat.", "多只也可说 They are cats.", "This is", "They are", "数量变多，名词和动词一起变化。"],
    ["english.match-near-and-far-demonstratives", "看远近和数量选择英语指示词", "144-4", "bag", "两人面对面/a school item/school items", "this 或 that。", "these 或 those。", "this", "that", "距离以当前说话人的位置为准。"]
  ].forEach(install);
  [
    ["english.fltrp-nine-upper-distinct-sentence-beat", "按英语书面句子的内容与功能区分默认重读和弱读位置", "145-0", "11", "连接词一/连接词二", "tea/and/milk", "pens/and/books", "Light and", "Stress and every time", "在没有特别对比时，连接两项的 and 常轻读。"],
    ["english.beijing-six-upper-link-word-boundaries-within-a-phrase", "在同一意群里连读英语词尾辅音和下一词开头的元音", "145-1", "11", "两处衔接/另一个例子", "Pick/it/up", "Put/it/on", "Join across it.", "Pause twice.", "前后都能和 it 自然衔接，意群结束后再停顿。"],
    ["english.beijing-five-upper-read-l-clusters-without-an-extra-vowel", "连读英文词首 bl、cl、fl、pl 并辨出第一个辅音", "145-2", "00", "蓝色/线索", "b/l/ue", "c/l/ue", "Different first sounds", "Add a vowel before l", "先辨开头的辅音，再直接连到 l 的音，不额外加元音。"],
    ["english.beijing-five-lower-distinguish-final-st-and-ld-in-short-words", "比较英语熟词末尾的 st 和 ld 并连读收尾", "145-3", "22", "最好/寒冷", "b/e/st", "c/o/ld", "Keep the last two sounds.", "Add another vowel.", "st 或 ld 的两个辅音依次收尾。"],
    ["english.beijing-six-upper-notice-unreleased-stops-across-words", "在英语短语中听出相邻塞音间第一音收住的读法", "145-4", "11", "黑色书包/红色书", "a/black/bag", "a/red/book", "Link to b without an extra vowel.", "Insert another syllable.", "black 的尾音或 red 的尾音可以收住后直接进入下一个词，拼写保持不变。"]
  ].forEach(install);
  [
    ["english.indefinite-article-first-sound", "按后一个词的起始音选 a 或 an", "146-0", "things:0:1", "uniform/hour", "one uniform/I wear _uniform.", "one hour/I wait for _hour.", "a uniform", "an uniform", "uniform 开头是辅音音素，hour 的 h 不发音。"],
    ["english.sflep-eight-upper-generic-and-local-animal-groups", "用英语复数名词前的冠词区分类别和明确的一群动物", "146-1", "animals:4:2", "泛指海豚/前面的三只", "Talk about the species./I like _dolphins.", "Three dolphins swam up./I saw _dolphins again.", "the dolphins", "a dolphins", "泛指一类用复数，回指已经出现过的三只可用 the。"],
    ["english.definite-article-shared-reference-in-context", "用英文冠词区分初次提到与已明确的事物", "146-2", "light:0:2", "第一次提起/回到同一盏", "No light has been mentioned./I saw _light.", "One light was on./I turned off _light.", "a light", "an light", "一盏尚未指明的灯用 a，回指同一盏时用 the。"],
    ["english.jieli5a-food-match-some-and-a-or-an-with-menu-words", "依据菜单名词的写法选择 some、a 或 an", "146-3", "menu:1:3", "一个橙子/一些面包", "Ask for one orange./I'd like _orange.", "Ask for some bread./I'd like _bread.", "some bread", "a bread", "一个橙子用 an，表示一些面包可用 some。"],
    ["english.fltrp-seven-upper-distinct-item-count", "用英语冠词和数词清点书包中的文具", "146-4", "pens:0:4", "一支铅笔/两支钢笔", "One pencil./I have _pencil.", "Exactly two pens./I have _two pens.", "two pens", "a two pens", "一支用 a，直接报出 two pens 时无需另加冠词。"]
  ].forEach(install);
  [
    ["english.yilin-seven-lower-distinct-indefinite-agreement", "按英文不定代词选择谓语单复数", "147-0", "12", "盒中什么也没有", "The box is empty, so _ # inside.", "No objects at all.", "is", "are", "nothing 表示没有事物，作主语时用单数 is。"],
    ["english.indefinite-compounds-reference-and-scope", "在假期叙述中用不定代词交代人、物和范围", "147-1", "00", "假期里遇见某人", "I met _ #.", "I spoke with a new friend.", "kind", "kindly person", "说未点名的某个人用 someone，kind 放在后面。"],
    ["english.choose-indefinite-pronouns-for-unstated-reference", "按对象范围和语气选用常见不定代词", "147-2", "11", "中性询问有没有找到什么", "Did you find _ #?", "No object was specified.", "useful", "usefully", "开放询问用 anything，形容词 useful 放在后面。"],
    ["english.fltrp-wusi-seven-upper-distinct-pronoun-question", "用英文不定代词询问历史参观中未指明的人或事", "147-3", "11", "询问参观时学到什么", "Did you learn _ #?", "We visited the old town.", "new", "news", "参观后问有没有学到新东西，可以用 anything new。"],
    ["english.sflep-eight-upper-put-descriptors-after-person-and-thing-pronouns", "给英语复合不定代词加后置形容词说明需要怎样的人或物", "147-4", "00", "找一位有空的同伴", "We need _ #.", "A person with time to help.", "free", "freely", "someone free 表示有空的人。"]
  ].forEach(install);
  [
    ["english.form-an-english-tag-question-from-pronoun-auxiliary-and-polarity", "按主语、限定动词和肯否形式构成英语反意疑问句", "148-0", "0", "is/it", "The door ~is~ open/isn't", "Record: open./they", "Yes, it is.", "No, it isn't.", "前面肯定，常用否定问尾，door 用 it 指回。"],
    ["english.fltrp-wusi-nine-distinct-wonder-tag", "在英文古迹介绍的反意疑问句中复用被动助动词", "148-1", "1", "is/it", "The tower ~isn't~ used today/isn't", "Record: still in use./they", "Yes, it is.", "No, it isn't.", "前句是否定被动句，问尾用 is it。按事实，该塔仍在使用。"],
    ["english.sh54-six-respond-to-a-check-with-a-correction", "核对英语问尾前的判断并给出正确信息", "148-2", "0", "does/she", "May ~lives~ here/doesn't", "May lives in another town./it", "No, she doesn't.", "Yes, she does.", "问尾按前句构成，回答按事实改正。"],
    ["english.fl54-nine-recover-the-verb-behind-an-english-check", "从英语附加问句辨认前句的时间和主语", "148-3", "0", "did/they", "The boys ~visited~ in June/didn't", "Visit: June last year./he", "Yes, they did.", "Yes, he does.", "visited 对应过去时间，the boys 用 they 指回。"],
    ["english.sflep-nine-upper-build-positive-tags-after-never-and-hardly", "为含 never 或 hardly 的英文观演记录补肯定式附加问句", "148-4", "1", "can/they", "They can ~hardly~ see the stage/can't", "The stage is almost hidden./it", "No, they can't see it well.", "Yes, it is clear.", "hardly 使前半句带有否定意义，问尾用 can they。"]
  ].forEach(install);
  [
    ["english.jieli5b-review-tell-a-free-sentence-square-from-a-source-based-answer-square", "区分自由造句格与按资料回答的格", "149-0", "21", "自由造句/据卡回答", "Make a sentence about books.", "~No books~ here. Are there any?", "No, there aren't.", "There are two books.", "造句时可以另设情境，回答时必须按卡片。"],
    ["english.jieli5a-rev-switch-between-asking-writing-and-answering-on-a-game-card", "看游戏卡的 Ask、Answer 或 Make 决定输出内容", "149-1", "12", "答科目/用 often 造句", "Friday: Art. What do you have?", "Use ~often~ in your own sentence.", "I often draw.", "Art on Friday.", "星号格让你造句，必须使用 often。"],
    ["english.jieli5a-rev2-follow-a-board-game-rule-before-answering-the-next-printed-task", "先执行棋盘的轮次规则，再回答之后的问答格", "149-2", "31", "跳过本次/下一轮作答", "~Skip~ one turn.", "West: Friday. Which day?", "Friday.", "Skip again.", "跳过只执行一次，星号格要按资料回答。"],
    ["english.jieli5b-review-colour-a-board-square-only-after-the-stated-success-condition", "先核指定任务是否合格，再给格子涂色", "149-3", "24", "先说一句/检查再涂色", "Use the word ~green~.", "A passed. B pending. C failed.", "Colour A only.", "Colour A and B.", "待核的 B 暂时不能涂色。"],
    ["english.sh8-wildlife-revise-a-single-answer-quiz-to-match-the-stated-evidence-and-response-rule", "按给定资料和作答规则检查英文小测答案", "149-4", "01", "提出问题/根据记录作答", "Ask about Route West.", "West: Fri. East: no record.", "West runs on Friday.", "Both run on Friday.", "East 没有记录，不能把 West 的日期套用过去。"]
  ].forEach(install);
  [
    ["english.kepu8-lower-classify-a-book-by-form", "从作品形式辨认英语文学体裁", "150-0", "1", "The Gate/人物传记/剧本", "[~A child enters~.]", "Child: May I come in?", "Stage directions", "A year of birth", "人物上场提示和分角色台词共同指向剧本。"],
    ["english.fltrp-eight-lower-distinct-science-venue", "从英文科普写法推断文章适合的栏目", "150-1", "0", "A Night at the Museum/参观指南/科学原理", "Open from six until nine.", "~Tickets~ at the front desk.", "Hours and tickets", "A cause and an effect", "时间和购票提示供访客安排参观。"],
    ["english.classify-an-english-space-text-by-its-purpose-and-structure", "用篇章作用和结构辨认英语科普文章", "150-2", "1", "A Wet Window/科幻故事/科普说明", "Why do drops form?", "Water vapour ~cools~ into drops.", "A question and an explanation", "An imaginary future", "从现象提出问题并解释原因，符合科普说明的写法。"],
    ["english.sh9-twain-match-a-literary-genre-to-a-structural-clue-in-an-original-extract", "从英文新片段的结构线索识别文学体裁", "150-3", "0", "A Lost Key/侦探故事/旅行指南", "The key was missing.", "Lee ~checked the log~ for clues.", "A search for clues", "Advice for tourists", "丢失、查记录和找线索构成查疑过程。"],
    ["english.yilin-nine-upper-distinct-literature-form-cue", "用英文作品片段的形式线索判断文学体裁", "150-4", "1", "At Noon/操作手册/剧本", "[~Two girls enter~.]", "Joy: We are early!", "Actors and lines", "Tool instructions", "方括号标动作，人物名后接台词。"]
  ].forEach(install);
  [
    ["english.lujiao-pep-wusi-nine-whole-distinct-need-design", "从英文少年发明故事追踪不便如何变成设计要求", "151-0", "01", "wet gloves/dark path", "add lights/add a better grip", "Can we see the path?/Can we hold it with wet gloves?", "Test with wet gloves.", "Check the colour.", "湿手套拿不住，改进后也要用相同条件检查握持效果。"],
    ["english.fltrp-wusi-seven-lower-distinct-local-problem", "用英语社区人物报道还原需求、设计与服务对象", "151-1", "10", "heavy boxes/small print", "large labels/a cart", "Can older readers see the label?/Can we move the boxes?", "Ask readers to read.", "Count the wheels.", "服务对象读不清文字，改用大字标签后请读者试读。"],
    ["english.yilin-seven-lower-distinct-nature-design", "在英文仿生说明中对齐动物特征和设计启发", "151-2", "00", "webbed feet/warm fur", "swim fins/a thick coat", "How much water can they push?/Does the coat keep us warm?", "Check the push in water.", "Check warmth.", "选择蹼足的推水特征，观察脚蹼是否也有相应作用。"],
    ["english.fltrp-eight-upper-distinct-idea-origins", "给英语发明反思图归纳不同的创意起点", "151-3", "11", "a storm/a lost pen", "a rain cover/a pen holder", "Does the bag stay dry?/Can I find the pen?", "Locate the pen.", "Test the rain cover.", "丢笔是日常不便，固定笔的位置能直接回应它。"],
    ["english.fltrp-wusi-nine-distinct-river-purpose", "读英文水利工程介绍时用早期困难解释原设计目标", "151-4", "01", "floods/long walks", "a footpath/a channel", "Is the walk shorter?/Can water flow away?", "Follow the water.", "Measure walking time.", "早期困难来自洪水，疏导水流才对应原设计目标。"]
  ].forEach(install);
  [
    ["english.yilin-seven-lower-distinct-craft-material", "读民间工艺英语介绍分辨原料与制成品", "152-0", "010", "bamboo/clay", "shape and fire/weave", "a basket/a pot", "Fruit goes in the basket.", "Fruit is the main material.", "竹是原料，篮子是成品，装水果是用途。"],
    ["english.fltrp-wusi-seven-upper-distinct-snow-house", "读英文传统住所说明分清季节变化和用料差异", "152-1", "101", "cloth/snow", "stack blocks/sew", "a summer tent/a winter shelter", "Some families used it in winter.", "Everyone lives in snow all year.", "例子只说过去部分家庭在寒冷地区的冬季住所。"],
    ["english.she-eight-lower-distinct-craft-caption", "为英语手工艺展签配对材料、制作方式与成品", "152-2", "001", "thread/bamboo", "stitch on cloth/build a frame", "a kite frame/embroidery", "Thread forms a pattern.", "A bamboo frame is embroidery.", "刺绣用线在布面上形成图案。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-kite", "在英文风筝介绍中区分材料和造型", "152-3", "110", "clay/silk", "fire it/cover the frame", "a fish kite/a clay cup", "Silk is the material.", "Fish is the material.", "fish 表示风筝造型，silk 才是覆盖骨架的材料。"],
    ["english.shanghai-wusi-nine-upper-distinct-stamps", "依据英文邮票通信整理建筑的形状、用料和居住功能", "152-4", "011", "wood/paper", "fold a card/build walls", "a postcard/a square studio", "Artists use the studio.", "Square is the material.", "木材、正方形和使用这间工作室的艺术家分别回答不同问题。"]
  ].forEach(install);
  [
    ["english.sh8-heritage-separate-place-of-making-current-display-and-temporary-venue", "介绍艺术品时区分制作地点、常设收藏和临展地点", "153-0", "2", "制作地/常设收藏/临展", "Hill Town/East Hall/West · May", "Old Lake/West Hall/未记录", "A visits West Hall in May.", "West Hall now owns A.", "五月的临展有期限，不能替代长期收藏。"],
    ["english.sh8-heritage-compare-two-art-cards-using-the-same-viewing-fields", "并读英文名画卡片时，用相同字段核对地点与可见特征", "153-1", "1", "展馆/笔触/主题", "North Hall/bold strokes/sea", "South Hall/未记录/hill", "Only A records brushwork.", "Both use bold strokes.", "展馆可直接对照，B 的笔触信息缺失。"],
    ["english.sh8-heritage-track-two-parts-through-an-exhibition-without-inferring-a-permanent-transfer", "跟读分开的两个画卷部分，区分同展与馆藏变更", "153-2", "1", "部分/收藏/本月同展", "left/East Hall/North Hall", "right/West Hall/North Hall", "Different collections", "One new collection", "同展地点相同，原来的两处收藏仍分别列出。"],
    ["english.sh8-wildlife-separate-a-commemorative-song-title-from-the-person-it-honours", "读纪念作品时区分题名里的形象和作品纪念的人", "153-3", "1", "标题/纪念对象/作者", "The Bird/a teacher/未记录", "A Small Tree/a doctor/未记录", "A honours a teacher.", "The bird made A.", "标题中的形象与纪念的人要分别记录，作者没有给出。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-artwork-value", "为英文画作介绍选择能解释历史价值的细节", "153-4", "2", "场景/背景/衣着", "field/a bridge/straw hat", "street/a shop/short coat", "Both show clothing.", "Both record prices.", "草帽和短上衣为了解衣着提供了画面证据。"]
  ].forEach(install);
  [
    ["english.verb-be-agreement", "按主语人称与数量选择 be 的形式", "154-0", "变换人物，保持同一地点", "I/Mia/Mia and Kai", "at school", "at school", "am", "is", "I 配 am，一个人名配 is，并列两人配 are。"],
    ["english.pep-six-upper-original-report-speaker", "转述时让主语和 be 动词一起改变", "154-1", "把自己的话转述给别人", "I/Bo/Bo and Kim", "ready", "ready", "is", "am", "从 I 换成 Bo 时动词也要改成 is。"],
    ["english.fltrp-seven-upper-distinct-be-polarity", "把英语 be 的人称配合带入否定句和一般问句", "154-2", "试着提出一般问句", "I/Lee/Lee and Sue", "on the team", "on the team", "is", "are", "提问时把 be 放到主语前，否定时在 be 后放 not。"],
    ["english.yilin-seven-upper-distinct-class-verb-workbook", "在英语自我介绍和同伴介绍中转换 be 动词", "154-3", "把自我介绍换成介绍同伴", "I/Lin/Lin and Ali", "a student", "students", "am", "are", "人数变化时，student 的单复数也随之改变。"]
  ].forEach(install);
  [
    ["english.jieli4-now-answer-animal-action-separately-from-size-or-appearance", "分开用英语描述动物的外形与当下动作", "155-0", "cats", "左边的小猫/右边的小猫", "It ~is walking~./It ~is orange~.", "It ~is jumping~./It ~is white~.", "walking", "orange", "颜色描述外形，is walking 等说明眼前正在做的事。"],
    ["english.jieli4-revision-report-different-current-actions-for-groups-in-one-place", "在同一个场景里把正在做的动作分别说给两组人", "155-1", "yard", "第一组/第二组", "Bo ~is walking~./Bo usually walks here.", "They ~are playing~ ball./They play here every day.", "is", "are", "此刻只有一个人在走，右边一组有两人在玩球。"],
    ["english.jieli5a-life-describe-two-simultaneous-local-activities-without-generalizing", "按同一观察时刻分别写两地人物正在做的事", "155-2", "sites", "In the park/At school", "Lee ~is walking~./Lee often walks here.", "Two boys ~are playing~./They usually play at school.", "park", "school", "两幅图取同一个时刻，地点与主语要分别记录。"],
    ["english.yilin-5u-tidy-visit", "看时间词分清临时整理和日常习惯", "155-3", "tidy", "整理书本/整理玩具", "She ~is tidying~ books now./She tidies books ~daily~.", "He ~is putting~ toys away./He often tidies his room.", "now", "often", "now 突出眼下的动作，daily 或 often 说明平时习惯。"]
  ].forEach(install);
  [
    ["english.beijing-six-upper-mark-stress-for-a-correction", "从英语单词重音读到句中需要澄清的信息", "156-0", "001", "谁/做什么/哪位老师", "We/called/the teacher", "The student? No.", "teacher", "student", "要更正的是人，强调 teacher。单词内部 teacher 的重音在第一个音节。"],
    ["english.sentence-stress-shows-correction", "根据英语句中的重读找出被更正的内容", "156-1", "010", "请求/颜色/物品", "I wanted a/blue/hat", "A red hat?", "blue", "red", "前一句把颜色听错，回答突出 blue，帽子这一信息没有变化。"],
    ["english.keep-strong-words-and-light-connecting-words-in-rhythm", "按范读突出实词并连贯读轻读的连接部分", "156-2", "101", "动作/连接/交通工具", "Take/the/bus", "按示范突出动作与交通工具", "Take the bus", "the", "take 和 bus 是实词，中间的 the 自然轻读。"],
    ["english.kepu8-lower-place-stress-on-contrasting-online-actions", "根据英语问答中的对比关系确定重读词", "156-3", "010", "人物/操作/对象", "I/shared/the file", "Did you delete the file?", "shared", "file", "纠正的是操作，突出 shared，文件本身没有换。"]
  ].forEach(install);
  [
    ["english.describe-a-past-scene-with-was-were-or-there-was-were", "用 was 或 were 写过去状态与当时存在的事物", "157-0", "01", "Yesterday · 8:00/Yesterday · 9:00", "The hall _ quiet./one hall", "There _ two chairs./two chairs", "was", "were", "前者说单数对象的过去状态，后者介绍当时有两把椅子。"],
    ["english.fltrp-wusi-six-lower-distinct-park-report", "用英文过去问答复查动物园里曾看见的事物", "157-1", "01", "上次去动物园/同日稍后", "_ there a tiger?/one tiger", "_ there two bears?/two bears", "Was", "Were", "过去问有没有，注意 a tiger 与 two bears 的数量。"],
    ["english.fltrp-wusi-six-lower-distinct-rescue-recount", "按英语动物故事时间线选择动作的过去式", "157-2", "00", "周一的故事/周二的故事", "The fox _ home./come home", "The birds _ back./come back", "came", "come", "come 的过去式是 came，主语数量改变时也不改回原形。"],
    ["english.yilin-seven-lower-distinct-novelist-interview", "用英语一般过去时核对作家年表中的问答", "157-3", "01", "1986 · 问句/1986 · 回答", "Did her first book _ out in 1986?/question", "It _ out that year./answer", "come", "came", "问句中 did 后用原形，肯定回答叙述过去时用 came。"]
  ].forEach(install);
  [
    ["english.object-pronoun-after-verb", "在动词和介词后选人称代词宾格", "158-0", "action", "Leo/Ada", "he/him/his", "she/her/her", "him", "he", "动词 thank 与介词 for 后表示人时都可用宾格。her 也可以表示所属。"],
    ["english.pep-seven-upper-distinct-pronoun-role", "根据英语句中位置选择主格、宾格或所属词", "158-1", "possess", "The twins/Bo", "they/them/their/2", "he/him/his", "their", "they", "they 是动作的发出者，their 放在名词前表示所属。"],
    ["english.yilin-seven-upper-distinct-object-form", "在英语句中根据主语和宾语位置选择代词形式", "158-2", "roles", "Lily/Tom", "she/her/her", "he/him/his", "she", "him", "Lily 作主语用 she，Tom 作宾语用 him。"],
    ["english.jieli5b-lex-use-their-before-a-noun-and-them-as-an-object", "用 their 指所属，用 them 指动作涉及的人", "158-3", "plural", "Kim and Teo/Both teams", "they/them/their/2", "they/them/their/2", "them", "their", "感谢的对象用 them，表示他们的东西用 their。"]
  ].forEach(install);
  [
    ["english.pep5b11-prep-p30", "按月日与钟点为同一活动填写时间介词", "159-0", "notice", "May/May 8/9:00", "School fair", "填写集市通知", "on", "in", "月用 in，具体日期用 on，时刻用 at。"],
    ["english.clock-calendar-preposition", "按时间尺度选择 at、on、in", "159-1", "notice", "July/Friday/noon", "Club visit", "从月读到正午", "at", "on", "noon 表示具体时刻，Friday 表示星期。"],
    ["english.jieli5a-subject-read-on-and-from-to-with-their-proper-weekday-scope", "从 on 和 from…to… 确定周课表注明的日期范围", "159-2", "week", "A/B", "A: ~on~ Monday and Thursday", "B: ~from~ Monday ~to~ Thursday", "B", "A", "A 只列首尾两天，B 从周一连续排到周四。"],
    ["english.pep-seven-upper-distinct-time-preps", "在一行英语通知中分别标示星期和钟点", "159-3", "notice", "April/Tuesday/3 pm", "Art show", "同一行通知", "on", "at", "星期与钟点分别用 on 和 at。"]
  ].forEach(install);
  [
    ["english.beijing-five-lower-keep-a-past-sighting-apart-from-the-present-search", "找东西时用英语区分上次看到的位置和现在的情况", "160-0", "place", "Then · book/Now · screen", "My key _ by the book then.", "It _ by the screen now.", "was", "is", "上次在书旁不能保证现在还在那里，第二条记录才交代当前位置。"],
    ["english.butterfly-position-change", "用 was 和 is 追踪蝴蝶的位置", "160-1", "move", "刚才 · 左/现在 · 右", "The butterfly _ on the left.", "Now it _ on the right.", "was", "is", "过去的位置用 was，现在用 is。"],
    ["english.height-then-now", "用 was 和 am 描述自己的身高变化", "160-2", "height", "Last year · 1.2 m/Now · 130 cm", "I _ 1.2 m tall.", "Now I _ 130 cm tall.", "was", "am", "一米二是 120 厘米，与 130 厘米相差 10 厘米。图中人物只示意变化。"],
    ["english.fltrp-nine-upper-distinct-plastic-past", "结合英文时间标志区分材料问世时的评价与今天的判断", "160-3", "change", "At first/Today", "The material _ a new idea.", "It _ still under review.", "was", "is", "最初的期待与今日的评价要按各自时间记录。"]
  ].forEach(install);
  [
    ["english.jieli4-watch-change-who-has-to-have-when-the-answer-speaker-changes", "根据答话者所属的人称变化选择 have", "161-0", "10", "They/Mae", "two tickets/两个人共两张票", "one ticket/一人有一张票", "has", "have", "they 作主语用 have，第三人称单数 Mae 用 has。"],
    ["english.pep-four-upper-original-description-frames", "按 is、has 和 often 三种开头整理人物介绍", "161-1", "00", "Kim/Bo", "quiet/short hair/reads/安静，短发，常看书", "tall/curly hair/plays ball/个高，卷发，常打球", "has", "is", "is 介绍特点，has 表示拥有，often 修饰经常做的动作。"],
    ["english.fltrp-wusi-six-upper-distinct-number", "根据英文短文中主语的变化切换 have got 与 has got", "161-2", "01", "Lee/Lee and Ali", "a pen/一个人有一支笔", "a notebook/两人共有一本笔记本", "has got", "have got", "姓名并列作主语时用 have got，物品数量不决定动词形式。"],
    ["english.have-got-family-details-and-questions", "用 have got 和 has got 核对家庭介绍中的成员与物品", "161-3", "01", "My brother/My cousins", "a kite/哥哥有风筝", "two balls/两位表亲有两个球", "has got", "have got", "介绍家庭时先看主语，再核对物品与数量。"]
  ].forEach(install);
  [
    ["english.pep-seven-lower-distinct-phone-roles", "区分英语电话里的找人、转接和留言", "162-0", "03", "Kim/Pat", "May I ~speak to~ Sam?", "I'll ~put you through~.", "Pat will connect Kim to Sam.", "Sam has left a message.", "接听人要转接，还没有提到留言。"],
    ["english.beijing-four-upper-call-back-at-a-better-time", "电话中听到对方在休息后礼貌地约好再打", "162-1", "05", "Lea/Lea · 再答", "Could I ~speak to~ Tim?", "He's resting? I'll ~call later~.", "Lea will call again.", "Wake Tim now.", "听到对方在休息后，来电者准备另找时间。"],
    ["english.jieli5a-festival-identify-the-caller-and-the-referent-of-your-in-a-family-call", "用 This is 找来电者，用 your 确认问题指向谁", "162-2", "40", "Bo/Mae", "~This is~ Bo.", "May I speak to ~your sister~?", "Bo is on the phone.", "Mae wants her own sister.", "This is 给出来电者姓名，第二句的 your 指向通话另一端。"],
    ["english.pep-seven-lower-distinct-pick-message", "辨别英语电话用语中代人记话和自己留话", "162-3", "12", "接听人/来电人", "Can I ~take~ a message?", "May I ~leave~ a message?", "The caller leaves the message.", "The caller takes it for herself.", "接听人为别人记话用 take，来电者自己留言用 leave。"]
  ].forEach(install);
  [
    ["english.she54-seven-lower-distinct-letter-impact", "在英文感谢信中把帮助细节和实际影响连起来", "163-0", "0", "感谢陪我排练演讲", "practising with me/the lift", "I felt calmer/I arrived early", "calmer", "early", "一起排练能说明正式发言时心情更平静。"],
    ["english.fltrp-seven-lower-distinct-thank-you-effect", "在英语感谢信中将捐赠物与受益结果配对", "163-1", "1", "感谢给小队捐的书", "the balls/the books", "We played ball/We read together", "read", "play", "捐书与增加阅读机会相对应。"],
    ["english.state-a-family-support-action-and-its-result", "从事实说明家人的支持及其作用", "163-2", "0", "感谢家人教我修车", "showing me how/the lunch", "I fixed the bike/I had a meal", "bike", "meal", "亲手修好车是能够核对的具体变化。"],
    ["english.write-a-specific-english-thank-you-for-a-received-action", "用英语感谢对方已提供的一项具体帮助", "163-3", "1", "感谢同桌昨天借我的尺", "the ride/lending me a ruler", "I got to school/I drew straight lines", "ruler", "ride", "昨天借尺使我画出了直线，感谢已经发生的帮助。"]
  ].forEach(install);
  [
    ["english.sh9-family-use-linking-verbs-to-report-continuity-change-or-appearance", "用英语系动词分清持续状态、新变化与观察印象", "164-0", "state", "plant/plant/plant", "It ~stayed~ green./It ~turned~ red./It ~looked~ dry.", "持续/变色/观察印象", "stayed", "turned", "单看照片可以说看上去怎样，不能推出一段时间的变化。"],
    ["english.fltrp-seven-upper-distinct-be-description", "区分英语 be 后的身份、特征和地点信息", "164-1", "be", "book/plant/sport", "May ~is~ a pupil./May ~is~ kind./May ~is~ at school.", "身份/特征/地点", "kind", "pupil", "三个 is 后面的内容分别回答是谁、什么样和在哪里。"],
    ["english.yilin-eight-upper-distinct-seasonal-pattern", "在英语景物句中辨别表示状态和发生动作的动词", "164-2", "act", "sun/plant/road", "The sky ~looks~ clear./Leaves ~fall~./The path ~is~ wet.", "观察印象/动作/状态", "fall", "is", "fall 说明发生的动作，另外两句在描述景物。"],
    ["english.shanghai-wusi-nine-upper-distinct-state-change", "用英文系动词区分感觉、显得与逐渐变化", "164-3", "look", "work/book/plant", "I ~feel~ cold./I ~look~ tired./I ~grow~ stronger.", "感受/印象/逐渐变化", "grow", "feel", "感到、看上去和逐渐变得提供了不同的观察角度。"]
  ].forEach(install);
  [
    ["english.yilin-eight-lower-leaflet-action", "在英文倡议折页中写出读者可完成的行动", "165-0", "2", "问题/目标/行动", "Litter/Clean paths/Join us", "补充具体集合地点和时间", "Meet at the gate at three.", "Do more good things.", "能按时间地点去做的事更方便执行。"],
    ["english.sflep-eight-upper-close-a-neighbourhood-speech-with-an-audience-action", "按社区听众能做的事把英文演讲的问题、措施和号召接起来", "165-1", "2", "问题/措施/号召", "Waste/Use again/Your turn", "给居民写一个能做到的号召", "Bring your own bag.", "Build a factory today.", "面向居民，应给出个人能采取的行动。"],
    ["english.graduation-speech-sort-ceremonial-functions-by-section", "按表达作用整理英语毕业演讲的开场、主体和结束", "165-2", "0", "开场/主体/结尾", "Welcome/Our story/Thanks", "给毕业演讲开头加问候", "Dear teachers and friends", "That's all. Goodbye.", "先招呼现场听众，告别放在结尾。"],
    ["english.sh9-love-plan-a-spoken-story-with-a-clear-theme-and-a-relevant-audience-takeaway", "按英文口述先后和面向听众的主题选择内容", "165-3", "1", "开头/经过/结果", "We met/We tried/We won", "给听众补充过程", "We practised every week.", "We got the final prize.", "排练放在相遇和获奖之间。"]
  ].forEach(install);
  [
    ["english.yilin-eight-lower-prefer-pattern", "用 prefer doing A to doing B 表达旅行偏好", "166-0", "1", "步行比坐车更合我意", "ride/riding", "walk/walking", "walking", "riding", "更喜欢的放在 prefer 后面，两项用相同形式。"],
    ["english.fltrp-seven-upper-distinct-preference-order", "按英语 prefer 后两项的顺序还原偏好", "166-1", "0", "比起跑步，我更喜欢游泳", "swim/swimming", "run/running", "swimming", "running", "to 后面是用来比较的活动。"],
    ["english.kepu8-lower-order-of-prefer", "还原 prefer 两项活动的偏好顺序", "166-2", "1", "我更爱看书，其次是打球", "play ball/playing ball", "read/reading", "reading", "playing ball", "交换两边会改变偏好。"],
    ["english.state-an-english-preference-with-two-parallel-choices", "用平行结构表达英语个人偏好", "166-3", "0", "比起跳舞，我更喜欢唱歌", "sing/singing", "dance/dancing", "singing", "dancing", "这里的 to 连接两个并列活动。"]
  ].forEach(install);
  [
    ["english.jieli6a-check-a-shared-letter-in-an-english-word-puzzle", "用英语纵横词的交叉字母同时核对两个单词", "167-0", "21", "横 · 火车，纵 · 地图", "火车第三位和地图第二位", "map", "train", "o", "train 与 map 共用 a。"],
    ["english.luke4a-rebuild-weekday-spelling-before-the-shared-day-ending", "用共同结尾 day 检查英语星期名中缺漏或写反的字母", "167-1", "61", "横 · 星期六，纵 · 日子", "先从末尾读 day", "day", "Saturday", "e", "Saturday 的共同结尾 day 从第六位开始。"],
    ["english.check-a-crossword-answer-against-an-english-definition-and-crossing-letters", "用英文填字题的释义、格数和交叉字母核对词条", "167-2", "21", "横 · 一本书，纵 · 狗", "横四格，纵三格", "dog", "book", "a", "book 的第三位和 dog 的第二位都是 o。"],
    ["english.kepu8-lower-check-an-english-puzzle-against-all-clues", "用首字母格数与释义同时核对英语填字题", "167-3", "11", "横 · c 开头的猫，纵 · 帽子", "两个词都是三格", "hat", "cat", "u", "核对首字母、格数与 a 的位置。"]
  ].forEach(install);
  [
    ["english.word-formation-suffix-and-context-fit", "把词尾线索和句子功能合用来推测词义", "168-0", "词尾线索", "哪个词指人？", "teach/er/A ~teacher~ helps us learn.", "care/ful/Be ~careful~ on the steps.", "teacher", "careful", "句中 teacher 指人，careful 说明做事的态度。"],
    ["english.fltrp-wusi-six-lower-distinct-context-wool", "利用英文衣物资料中的例子推测生词类别", "168-1", "衣物介绍", "哪个词说明羊毛材质？", "wool/len/A ~woollen~ hat is made of wool.", "rain/coat/The ~raincoat~ keeps me dry.", "woollen", "raincoat", "由 made of wool 核对 woollen 的意思。"],
    ["english.infer-unfamiliar-word-from-contrast-or-explanation", "借上下文的解释和对照推断一个英语生词", "168-2", "活动时段", "nocturnal 表示什么？", "nocturn/al/It rests by day and hunts ~at night~.", "day/time/It sleeps in the ~daytime~.", "active at night", "active only at noon", "昼夜活动的对照补充了词形不能给出的含义。"]
  ].forEach(install);
  [
    ["english.yilin-eight-lower-wheel-compound", "用英语字母词表辨认复合名词中的核心词", "169-0", "中心词", "哪一项说的是人？", "library/user/A library ~user~ borrows books.", "school/card/Show your school ~card~.", "library user", "school card", "末尾的 user 表示使用者，card 是物品。"],
    ["english.pep-seven-upper-distinct-compound-room", "识别英语校园词条中的中心名词", "169-1", "中心词", "哪一项是吃饭的地方？", "dining/hall/We eat lunch in the dining ~hall~.", "science/class/I study in science ~class~.", "dining hall", "science class", "hall 表示场所，dining 提供用途。"],
    ["english.kepu8-lower-read-the-head-of-a-compound", "结合末尾成分和语境确定英文合成词所属类别", "169-2", "中心词", "哪一项是天气预告？", "weather/forecast/The weather ~forecast~ says rain.", "rain/cloud/A rain ~cloud~ is overhead.", "weather forecast", "rain cloud", "forecast 是预报，cloud 表示云。"]
  ].forEach(install);
  [
    ["english.jieli5a-appendix-expand-shes-were-and-id-to-keep-their-sentence-jobs", "用句子核定常见缩写的完整形式", "170-0", "缩写还原", "正在等候的句子", "I'd/I would/~I'd~ like some water.", "I'm/I am/~I'm~ waiting here.", "I am waiting here.", "I would waiting here.", "点餐用 would like，正在等待用 am waiting。"],
    ["english.jieli4-food-expand-id-like-on-an-order-card-without-changing-its-choice", "把 I’d like 展开时保留同一人的选择", "170-1", "人物选择", "Mia 点了什么？", "Mia: I'd/Mia: I would/Mia: I'd like ~tea~.", "Roy: I'd/Roy: I would/Roy: I'd like ~milk~.", "Mia would like tea.", "Mia would like milk.", "展开形式时要把同一人的选择留在原行。"],
    ["english.expand-or-contract-when-is-in-a-singular-event-question", "在询问单个活动时间时互换 When is 和 When’s", "170-2", "疑问句", "怎样问一场音乐会的时间？", "When's/When is/~When's~ the concert?", "Where's/Where is/~Where's~ the concert?", "When is the concert?", "Where is the concert?", "when 问时间，where 问地点。"]
  ].forEach(install);
  [
    ["english.write-a-short-english-diary-with-a-decision-and-an-outcome", "用第一人称及过去时写清日记中的事、选择和结果", "171-0", "1", "Saturday/Choice/Result", "rain/indoors/dry", "Rain began./I ~chose~ to stay inside./I stayed dry.", "I chose to stay inside.", "She will stay inside.", "日记用第一人称记下当时的决定。"],
    ["english.she54-eight-upper-distinct-curiosity-story", "按疑问、探究行动和感受写英文好奇故事", "171-1", "2", "Question/Test/Feeling", "why/check/excited", "Why did it move?/I looked closer./I ~jumped~ and called my sister.", "I jumped with excitement.", "I felt bored.", "跳起来叫妹妹一起看，是能支持兴奋的行为。"],
    ["english.yilin-eight-lower-practice-trip-log", "把英语多日行程笔记扩写为日期与活动相符的游记", "171-2", "2", "Friday/Saturday/Sunday", "arrival/photos/walk", "We arrived./I took photos./We ~walked home~.", "We walked home on Sunday.", "I took photos on Sunday.", "拍照属于周六，步行回家属于周日。"]
  ].forEach(install);
  [
    ["english.beijing-six-upper-compare-message-speed-and-keepsakes", "按英语对话中的实际需要比较写信和即时联系", "172-0", "0", "马上答复/保存手迹", "I need a reply ~right now~./Call/talk", "Keep the ~handwriting~./Letter/page", "Call for an immediate reply.", "Post a letter for a reply now.", "时间紧迫时通话能即时交流，手写信保留笔迹。"],
    ["english.she54-seven-lower-distinct-communication-channel", "按英文交流任务选择能传达所需信息的方式", "172-1", "1", "传达语调/反复查拼写", "Listen to my ~tone~./Voice/talk", "Check the ~spelling~ later./Text/book", "Send the spelling in writing.", "Send only a spoken name.", "需要复核字母顺序时，应留下文字。"],
    ["english.bnu8l-match-a-communication-medium-to-the-cue-that-must-survive", "选择能保留指定线索的英语沟通媒介", "172-2", "0", "同步看指向/复查编号和图", "Watch where I ~point~ now./Video call/screen", "Keep a ~labelled diagram~./Saved file/page", "Show the gesture live.", "Provide only an ID number.", "即时画面能显示动作，标注过的图便于事后复核。"]
  ].forEach(install);
  [
    ["english.choose-or-form-english-manner-adverbs-for-observed-actions", "根据动作语境选择或构成英语方式副词", "173-0", "0", "quietly/happily/soon", "Walk ~quietly~./Smile ~happily~./Come ~soon~.", "安静地/开心地/很快", "walk quietly", "walk quietness", "quiet 加 ly，happy 先把 y 变成 i。"],
    ["english.read-when-where-and-how-adverbs-modify-actions", "按时间、地点和方式读出副词补充的指令信息", "173-1", "2", "soon/here/slowly", "Come ~soon~./Wait ~here~./Move ~slowly~.", "时间/地点/方式", "Slowly tells us how.", "Slowly tells us where.", "slowly 说明动作怎样发生。"],
    ["english.kepu8-lower-object-description-versus-manner", "区分英语宾语的状态与动作的方式", "173-2", "1", "open/slowly/now", "Keep it ~open~./Close it ~slowly~./Read it ~now~.", "对象状态/动作方式/时间", "Open describes the object.", "Open tells the time.", "open 指物品维持的状态，slowly 修饰关的动作。"]
  ].forEach(install);
  [
    ["english.expand-texting-abbreviation-using-context-and-audience", "按上下文和读者需要辨认或展开英语消息简写", "174-0", "聊天信息", "谁说马上回来？", "BRB/be right back/Jo: ~BRB~.", "FYI/for your information/Kai: ~FYI~, the shop is open.", "Jo will be right back.", "Kai will be right back.", "BRB 在这条消息里说的是短暂离开后马上回来。"],
    ["english.fltrp-wusi-six-lower-distinct-faq-audience", "借英文体育注释读出缩写和适用人群", "174-1", "体育课注释", "哪个标记指初学者？", "Beg./beginners/Class A · ~Beg.~", "Adv./advanced/Class B · ~Adv.~", "Class A", "Class B", "本例注释 Beg. 表示初学者，按本表图例解释。"],
    ["english.pep-seven-upper-distinct-exam-word", "读英语课程词表区分科目缩写和时间标记", "174-2", "课表", "如何还原 IT 2:15 pm？", "IT/Information Technology/~IT~ · Room 3", "pm/after noon/2:15 ~pm~", "IT at 14:15", "IT at 02:15", "IT 标科目，pm 标下午，两者不可交换。"]
  ].forEach(install);
  [
    ["english.pep-seven-lower-distinct-ing-spelling", "按英语动词结尾选择双写、去尾或变形后加 ing", "175-0", "123", "make/run/lie", "先变词尾", "再加 ing", "lying", "lieing", "lie 要将 ie 换为 y，make 去掉末尾不发音的 e。"],
    ["english.fltrp-seven-upper-distinct-ing-spelling", "根据英语动词末尾特点拼写进行式的动词部分", "175-1", "203", "swim/play/lie", "看词尾", "重读闭音节", "swimming", "swiming", "swim 双写 m，play 直接加 ing。"],
    ["english.yilin-seven-upper-distinct-festival-ing", "给英语庆祝活动选择进行时词尾拼写", "175-2", "210", "run/dance/sing", "庆祝活动", "动作", "running", "runing", "run 双写 n，dance 去 e，sing 直接加 ing。"]
  ].forEach(install);
  [
    ["english.fltrp-eight-upper-distinct-hand-title", "从英语发明故事的双关题名辨认实物和帮助意义", "176-0", "1", "A hand · 物品/A hand · 帮助", "A model ~hand~ held the page./一只手/book", "Please ~give me a hand~./帮个忙/talk", "A hand can also mean help.", "Both are body parts only.", "发明是一只模型手，也能给人帮忙。"],
    ["english.fltrp-seven-lower-distinct-double-title", "用两段不同的旅行体验解释英文标题的双关", "176-1", "1", "Sweet honey/Sweet welcome", "The honey tasted ~sweet~./味道甜/plant", "What a ~sweet~ welcome!/令人愉快/talk", "Taste and kindness", "Taste only", "第一句说味道，第二句说友善的招待。"],
    ["english.sh9-great-interpret-a-biography-anecdotes-literal-detail-and-figurative-praise", "把英语人物轶事里的具体细节和双关表达分开", "176-2", "0", "Paper/Story", "It was just a sheet of ~paper~./实物重量/page", "It was a ~heavy~ story./题材沉重/book", "A light sheet, a serious story", "Heavy paper only", "纸张可以轻，故事的题材却可能很沉重。"]
  ].forEach(install);
  [
    ["english.sh8-learn-by-doing-write-an-english-news-lead-from-the-event-and-verified-scope", "用英语新闻要素写导语并保留已核实范围", "177-0", "0", "事实/提议/猜测", "meeting/open it/more", "~20 met~ in Room 3 on Thursday./Open it to everyone next time./More may come.", "20 met in Room 3 on Thursday.", "The next meeting is open to all.", "下一次是否开放尚未确定。"],
    ["english.sh8-learn-by-doing-match-each-interview-quote-to-its-own-speaker-and-claim", "给英语新闻的不同评价各找对应讲述者和直接引语", "177-1", "1", "Mo/Aya/记录", "signs/roles/play", "Signs helped me./I liked ~choosing roles~./The play ended.", "Aya liked choosing roles.", "Mo liked choosing roles.", "评价需要保留说话人的身份。"],
    ["english.yilin-eight-upper-distinct-headline-cause", "从英文事件标题区分自然现象和报道的直接影响", "177-2", "1", "起因/直接影响/未提及", "rain/move/time", "It rained./The fair ~moved indoors~./No new time was given.", "The fair moved indoors.", "The fair ended early.", "雨是起因，改到室内是已报道的影响。"]
  ].forEach(install);
  [
    ["english.jieli4-vocab-decide-whether-late-fits-the-listed-start-time", "用到达时刻与要求时刻判断 late 是否合适", "178-0", "clock", "校车", "Blue", "Green", "late", "early", "晚于约定才叫 late，正好抵达是 on time。"],
    ["english.she-eight-lower-distinct-news-lead", "用英语新闻导语交代事件、地点和时间并避免个人猜测", "178-1", "0", "车站记录/无据推测", "At noon/Train 3/was delayed.", "It/will never/run again.", "A delay was reported at noon.", "The train stopped forever.", "延误有记录，永久停运没有依据。"]
  ].forEach(install);
  [
    ["english.nonfinite-ing-ed-recognize-role-in-context", "读懂非谓语 -ing 与 -ed 形式说明的动作和状态", "179-0", "1", "动作作主语/描述结果", "Mending/clothes/takes time.", "The mended/coat/is here.", "Mended describes the coat.", "The coat does the mending.", "mending 指活动，mended 表示修补过的状态。"],
    ["english.shorten-a-clause-without-changing-role-time-or-condition", "简写英语从句时保留动作执行者、时间和条件", "179-1", "1", "完整句/简写", "If she wins,/Mia/will speak.", "If successful,/Mia/will speak.", "Mia must win first.", "Mia has already won.", "简写仍保留条件和同一位行动者。"]
  ].forEach(install);
  [
    ["english.irregular-verb-variants-by-inflection-slot", "把不规则动词的并列变体登记到正确一列", "180-0", "0", "一般过去/过去分词", "learn/learned/learnt", "learn/learned/learnt", "Both columns allow both forms.", "Learnt only fits the first.", "这两个变体都可以进入过去式和过去分词两栏。"],
    ["english.sh8-appendix-read-irregular-spelling-stays-sound-varies", "从动词表认出 read 拼写相同而音标改变", "180-1", "1", "现在/过去", "I read/daily./riːd", "I read/yesterday./red", "Same spelling, different vowels", "Same vowels", "时间不同，书写仍为 read，元音会变化。"]
  ].forEach(install);
  [
    ["english.fltrp-eight-upper-distinct-tail-subject", "读英语倒装叙述时从 came 后找出现的新事物", "181-0", "0", "方向在前/常规语序", "Out/came/two rabbits.", "Two rabbits/came/out.", "Two rabbits appeared.", "Out is the subject.", "方向放在句首，came 后面才出现主语。"],
    ["english.fltrp-nine-upper-distinct-degree-front", "把英语句首 So 加形容词的强调结构还原为通常语序", "181-1", "1", "强调特征/还原", "So happy/were/the children!", "The children/were/so happy!", "Keep were.", "Change were to was.", "还原后谓语仍要和复数 children 对应。"]
  ].forEach(install);
  [
    ["english.kepu8-lower-so-such-result", "用 so 和 such 连接程度与结果", "182-0", "1", "形容词/名词短语", "It was so/cold that/we left.", "It was such/a cold day that/we left.", "such a cold day", "so a cold day", "so 后直接接形容词，such 可接名词短语。"],
    ["english.degree-result-so-or-such-with-a-that-clause", "用 so 或 such 接程度结果和 that 从句", "182-1", "0", "程度/名词短语", "It was so/small that/we left.", "It was such/a small room that/we left.", "so small", "such small", "两种结构都能接 that 引出结果。"]
  ].forEach(install);
  [
    ["english.yilin-eight-lower-practice-application-evidence", "为英语志愿申请中的能力陈述选择相关经历", "183-0", "1", "岗位/经历/爱好", "guide/games/music", "Explain rules in English./I ~taught games in English~./I like songs.", "I can explain rules in English.", "I have won every game.", "教过游戏能够支持说明能力，没有比赛成绩记录。"],
    ["english.yilin-nine-upper-distinct-recommend-role-match", "为英语推荐信选出符合岗位的事例和结尾", "183-1", "1", "岗位/经历/结束", "editor/review/request", "An editor is needed./Tom ~checked our articles~./Please consider Tom.", "Consider Tom for the editor role.", "Choose Tom as a runner.", "审稿经历与编辑岗位相符，结尾应点明推荐目的。"]
  ].forEach(install);
  [
    ["english.borrow-and-lend-track-the-same-transfer", "用 borrow 和 lend 从两方描述同一借用", "184-0", "lend", "Bo/Ava/the marker", "Bo lent the marker to Ava.", "Ava borrowed the marker from Bo.", "lent", "borrowed", "物品的去向不变，只改变主语。"],
    ["english.pep-seven-lower-distinct-lend-direction", "通过英语词表动词辨认借出和接受物品的人", "184-1", "lend", "Bo/Rita/the pen", "Bo lent the pen to Rita.", "Rita borrowed the pen from Bo.", "from", "to", "Rita 希望从 Bo 那里借到笔，图中展示请求实现后的交接。"]
  ].forEach(install);
  [
    ["english.beijing-three-lower-audit-five-vowel-word-baskets", "在英语野餐短文里按五个短元音栏目查漏词", "185-0", "picnic", "野餐", "五栏", "中间音", "cup", "cap", "这五个示例都按中间元音分类，首字母不起决定作用。"]
  ].forEach(install);
  [
    ["english.jieli6a-follow-a-model-fall-or-rise-in-travel-questions", "按英语朗读示例区分两种旅行问句的句尾走向", "186-0", "01", "确认路线/询问地点", "Are we going by train?", "Where will we stay?", "rise", "fall", "本例一般疑问句末尾上扬，特殊疑问句末尾下降，实际说话时也会随语气变化。"]
  ].forEach(install);
  [
    ["english.starting-line-g2l-distinguish-teen-minute-words-from-tens-in-a-printed-time", "把 thirteen、fourteen、fifteen 与整十分钟分开", "187-0", "minute", "十点", "thirteen", "thirty", "forty", "fourteen", "forty 是四十，fourteen 是十四。其他两组也要分清十几与整十。"]
  ].forEach(install);
  [
    ["english.quantifier-some-any-offer", "用 some 和 any 体现询问、提议或否定", "188-0", "tea", "分享", "tea", "water", "some", "any", "招待时常用 some，中性询问和否定中常用 any。"]
  ].forEach(install);
  [
    ["english.place-a-completed-event-before-a-by-the-time-reference", "按 by the time 与 already 判断叙述中的完成界点", "189-0", "train", "先后", "Train", "Station", "earlier", "later", "already 突出在给定参照时刻之前已经完成。"]
  ].forEach(install);
  [
    ["english.read-an-english-fraction-and-mixed-number", "把英语分数读法对应到分子、分母与整数", "190-0", "fraction", "整数", "Whole", "Part", "one", "two", "先说完整单位，再用 and 接剩余的分数部分，分子大于一时分母词通常用复数。"]
  ].forEach(install);
  [
    ["english.kepu8-lower-keep-meaning-groups-in-a-reading", "按英语意义群安排对话朗读停顿", "191-0", "01", "称呼之后/时间短语之后", "Mia,/open the/door.", "After the/last lesson,/we left.", "last lesson", "last", "第一句在称呼后停顿，第二句在完整的时间短语后停顿。"]
  ].forEach(install);
  [
    ["english.shanghai-wusi-nine-upper-distinct-sound-alikes", "利用英文句意辨别同音异形词并核对拼写", "192-0", "01", "要不要/天气", "I wonder _ to go.", "The _ is fine.", "whether", "weather", "whether 表示是否，weather 表示天气，常见读法相同。注意 e、h 的位置以及单词的后半部分。"]
  ].forEach(install);
  [
    ["english.yilin-eight-upper-distinct-excited-crowd", "区分英文经历叙述中感到兴奋的人和令人兴奋的事件", "193-0", "race", "人物", "fans", "race", "excited", "exciting", "人感到兴奋，比赛令人兴奋，词尾不同。"]
  ].forEach(install);
  [
    ["english.cleft-sentence-place-the-focus-on-an-established-fact", "用 it is 或 was … that 突出已知事实中的焦点", "194-0", "focus", "强调", "It was", "that", "Friday", "Sunday", "被强调部分放在 It was 和 that 中间。变化焦点不应改变其他事实。"]
  ].forEach(install);
  [
    ["english.check-alternating-line-lengths-by-pronounced-syllables", "根据音标核对英语诗行的音节数和长短交替", "195-0", "beats", "音节", "long", "short", "three", "five", "按本例标音，依次是 3、5、3、5，长短交替。重音符号不另算。"]
  ].forEach(install);
  [
    ["english.choose-a-degree-adverb-that-matches-a-description", "按观察程度选择英语修饰词", "196-0", "degree", "程度", "slightly", "extremely", "slightly", "quite", "这里的三个词都修饰 cold。不要把轻微感受说成极端情况。"]
  ].forEach(install);
  return labs;
})();
