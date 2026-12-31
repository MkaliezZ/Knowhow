// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading870Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading870');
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
      const box=root.querySelector('.reading870'),holder=document.createElement('div');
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
      opts=order?[miss,good]:[good,miss],model='read870-'+key,notes=[s1,s2];
    const row={id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes};
    if(g===91){
      const entries=[s1,s2].map(z=>z.split('/')),target=Number(type)-1;
      if(entries.some(a=>a.length!==4)||!entries[target])throw Error(id);
      lab(id,title,model,'这两条词表和附注为练习另编，数字不对应教材真实页码。先按问题选一行，再移动竖尺逐列核对完整词条、含义与出处。点「回看例句」检查它在句子里的用法。',[
        C('选行',['上行','下行'],0),R('查列',1,3,1,'列'),C('答案',opts,k%2),C('查阅',['词表','回看例句'],0)
      ],'核对出处',([a,v,j,h],show)=>{
        const xs=[67,180,293],art=bg('#dcebe7')+fit(180,20,tag,329,navy,15)+r(3,i=>tap(1,i+1,fit(xs[i],42,['词条','意思','索引'][i],96,teal,13)))+
          r(2,i=>tap(0,i,b(9,48+34*i,342,31,a===i?navy:paper,5)+r(3,q=>fit(xs[q],69+34*i,entries[i][q],104,a===i?paper:ink,15))))+
          b(xs[v-1]-55,27,110,88,'transparent',5,ochre,2)+l(67,122,293,122,teal,2)+grip(xs[v-1],122,1,113)+
          tap(3,1-h,em(180,153,show,h?entries[a][3]:'点此回看例句',326,15))+
          tap(2,1-j,b(8,163,344,31,show?j===order&&target===a?jade:red:navy,6)+fit(180,184,opts[j],320,paper,16));
        return [art,(a?'下行':'上行')+' · '+entries[a][v-1]+'。'+(h?clean(entries[a][3]):'检查是否需要连读整个短语。'),(a===target?'找到对应行。':'应查'+(target?'下行。':'上行。'))+(j===order?'记录合适。':'应记为 '+good+'。')+why];
      });
      return;
    }
    return causality(row);
  }
  function causality(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===92){
      const [start,finish]=tag.split('/'),[dir,kind]=type.split('').map(Number),labels=['文中给出','只是可能','没有证据'];
      if(!finish||![0,1].includes(dir)||!labels[kind])throw Error(id);
      lab(id,title,model,'把流程分成两步。先点箭头，试着从原因指向结果，再点证据标签，区分文章明确写出的联系、可能性和没有依据的猜测。移动阅读线对照两句，最后核对下方转述。',[
        C('方向',['左到右','右到左'],k%2),C('证据',labels,0),R('阅读线',1,2,1,'行'),C('转述',opts,k%2)
      ],'核对因果',([a,u,v,j],show)=>{
        const art=bg('#deeae6')+r(2,i=>tap(2,i+1,b(7,6+34*i,310,31,i===v-1?paper:'#eef4f3',5)+em(162,27+i*34,show,notes[i],291,15)))+
          tap(2,3-v,b(322,6,32,65,navy,5)+t(338,27+34*(v-1),v,paper,15))+
          b(7,81,133,35,paper,6)+fit(73,104,start,122,navy,15)+b(220,81,133,35,paper,6)+fit(286,104,finish,122,navy,15)+
          tap(0,1-a,b(144,80,72,37,show?u===kind&&a===dir?jade:red:navy,7)+
          p(a?'M203 98H156M165 89L156 98L165 107':'M156 98H203M194 89L203 98L194 107','none',paper,3))+
          r(3,i=>tap(1,i,b(7+i*116,124,114,30,i===u?teal:paper,5)+fit(64+i*116,145,labels[i],104,i===u?paper:ink,14)))+
          tap(3,1-j,b(7,162,346,32,show?j===order?jade:red:navy,5)+fit(180,184,opts[j],327,paper,16));
        const rule=(a?finish:start)+' → '+(a?start:finish);
        return [art,'待检验的说法　'+rule+'。', '核对「'+(dir?finish:start)+' → '+(dir?start:finish)+'」的依据，'+labels[kind]+'。'+(a===dir&&u===kind?'方向和依据相符。':'再查方向和语气。')+(j===order?'转述合适。':'选 '+good+'。')+why];
      });
      return;
    }
    return purpose(row);
  }
  function purpose(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===93){
      const labels=tag.split('/'),key=Number(type)-1;
      if(!labels[key]||labels.length!==3)throw Error(id);
      lab(id,title,model,'第一句下方的批注属于哪一类？移动批注签，用第二句检查前一句的作用。再根据整段内容判断说话人的意图。',[
        R('贴批注',1,3,1,'号'),C('下文',['折起','翻开'],0),C('意图',opts,k%2)
      ],'核对用意',([v,u,j],show)=>{
        const art=bg('#e5eeee')+b(7,6,346,34,paper,6)+em(180,29,show,s1,329,16)+
          p('M'+(54+116*(v-1))+' 55l10 -11l10 11',navy)+
          r(3,i=>tap(0,i+1,b(7+116*i,54,114,30,v===i+1?show?i===key?teal:red:navy:paper,6)+fit(64+116*i,75,labels[i],103,i===v-1?paper:ink,15)))+
          l(64,100,296,100,teal,2)+grip(64+(v-1)*116,100,0,116)+
          tap(1,1-u,b(7,119,346,36,u||show?paper:'#bdd5df',6)+(u||show?em(180,142,show,s2,328,16):fit(180,142,'点开下一句',330,navy,15)))+
          tap(2,1-j,b(7,162,346,32,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],323,paper,16));
        return [art,'给首句的批注是「'+labels[v-1]+'」。'+(u?'现在对照下文。':'试着预测后文。'),(v-1===key?'首句作用正确。':'首句属于「'+labels[key]+'」。')+(j===order?'意图匹配。':'选 '+good+'。')+why];
      });
      return;
    }
    return numbers(row);
  }
  function numbers(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===94){
      const [n,unit]=type.split(':').map(Number),[noun,style]=tag.split('/'),max=unit===1?20:10;
      if(!Number.isInteger(n)||n<1||n>max||!unit||!style)throw Error(id);
      const decimal=n=>n.toLocaleString('en-US');
      const low='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
      const words=z=>z<=20?low[z]:z<100?'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')[z/10]:z===100?'one hundred':z===1000?'one thousand':low[z/1000]+' thousand';
      lab(id,title,model,'按第一行提示移动计数标记。注意图例中每个圆点代表多少，位置和总数也要分开。可用下方的遮片检验自己能否先读出数量，再看英文核对。',[
        R('亮点',1,max,1,'个'),C('回答',opts,k%2),C('数量提示',['盖住','显示'],1)
      ],'核对计数',([v,j,h],show)=>{
        const art=bg('#e6f0ec')+em(180,20,show,s1,329,15)+b(7,29,222,77,paper,7)+r(max,i=>{
          const x=24+i%10*21,y=unit===1?49+35*Math.floor(i/10):65,c=style==='blue'&&i%2===0?orange:teal;
          return tap(0,i+1,d(x,y,9,i<v?c:'#d6e3e6')+(style==='ref'?fit(x,y+4,i+1,17,i<v?paper:navy,11):''));
        })+l(24,115,220,115,teal,2)+grip(24+196*(v-1)/(max-1),115,0,196/(max-1))+
          tap(2,1-h,b(235,29,118,94,navy,7)+fit(294,50,'每点 × '+decimal(unit),108,milk,13)+
            fit(294,78,h||show?decimal(v*unit):'?',103,paper,20)+fit(294,102,h||show?words(v*unit):'点开读数',109,paper,14))+
          b(7,130,346,28,paper,6)+em(180,150,show,s2,329,15)+tap(1,1-j,b(7,163,346,32,show?j===order&&n===v?jade:red:navy,5)+fit(180,185,opts[j],326,paper,16));
        return [art,noun+' · '+(h||show?decimal(v*unit)+' · '+words(v*unit):'先数亮点，核对每点表示的单位。'),(v===n?'亮点数量正确。':'点亮 '+n+' 个。')+(j===order?'回答正确。':'选 '+good+'。')+why];
      });
      return;
    }
    return encourage(row);
  }
  function encourage(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===95){
      const cards=tag.split('/'),cue=Number(type)-1;
      if(!cards[cue]||cards.length!==3)throw Error(id);
      lab(id,title,model,'先看左边同伴遇到的事，点开右边的补充。用中间的标记指出哪一条值得具体回应，再挑一句能让对方自己决定下一步的话。可以遮住原文，用本机英语语音听两遍。',[
        C('补充',['暂不看','展开'],0),R('回应线索',1,3,2,'号'),C('回应',opts,k%2)
      ],'对照细节',([a,v,j],show)=>{
        const art=bg('#e3edec')+
          '<g class="dictation-line">'+r(2,i=>{
            const x=i?331:29,y=6+42*i,hidden=i&&!show&&!a;
            const box=person(x,y+35,i?jade:orange,.83)+b(i?7:53,y,300,37,hidden?'#bcd5e4':paper,7)+
              (hidden?fit(157,y+24,'点开补充',262,navy,15):em(i?157:203,y+24,show,notes[i],285,16));
            return i?tap(0,1-a,box):box;
          })+'</g><g class="dictation-mask">'+b(6,6,348,79,navy,7)+fit(180,52,'听两句，找同伴的具体困难',327,paper,16)+'</g>'+
          r(3,i=>tap(1,i+1,b(7+116*i,94,114,30,i===v-1?show?i===cue?jade:red:navy:paper,5)+fit(64+116*i,115,cards[i],104,i===v-1?paper:ink,14)))+
          l(64,141,296,141,teal,2)+grip(64+116*(v-1),141,1,116)+
          tap(2,1-j,b(7,162,346,32,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],327,paper,16));
        return [art,'你准备回应「'+cards[v-1]+'」。'+(a?'能给对方一个选择吗？':'听听看，对方还说了什么。'),(v-1===cue?'抓住细节。':'重点是「'+cards[cue]+'」。')+(j===order?'回应合适。':'试试 '+good+'。')+why];
      });
      localReplay(labs[id],notes);
      return;
    }
    return viewpoint(row);
  }
  function viewpoint(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===96){
      const [speaker,narrator]=tag.split('/'),[word,changed]=type.split('/');
      if(!narrator||!changed||!s1.includes('~')||!s2.includes('___'))throw Error(id);
      lab(id,title,model,'把话筒从第一位说话人移到第二位，观察蓝框里的人称或称呼怎样变化。对照两个视角，在保留原事实的前提下补全第二句话。',[
        R('话筒',1,2,1,'号'),C('补全',opts,k%2),C('提示',['原句','标记人称'],0)
      ],'核对视角',([v,j,h],show)=>{
        const x=83+(v-1)*194;
        const art=bg('#e4efef')+r(2,i=>tap(0,i+1,b(7+i*194,6,152,43,v===i+1?navy:paper,7)+person(31+i*194,43,i?orange:jade,.81)+fit(100+i*194,33,i?narrator:speaker,105,i+1===v?paper:navy,15)))+
          p('M165 27H195M187 21L195 27L187 33','none',teal,3)+l(83,65,277,65,navy,2)+grip(x,65,0,194)+
          tap(0,3-v,b(7,84,346,39,paper,5)+em(180,109,h||show,v===1?s1:s2.replace('___',opts[j]),327,16))+
          tap(2,1-h,b(7,128,346,28,teal,5)+fit(180,147,h||show?word+'   →   '+changed:'点开人称提示',323,paper,15))+
          tap(1,1-j,b(7,162,346,32,show?j===order?jade:red:navy,5)+fit(180,184,opts[j],325,paper,16));
        return [art,'现在由「'+(v===1?speaker:narrator)+'」说。'+(v===1?'再看第二人要补什么。':'注意是谁的动作。'),(j===order?'视角一致。':'补为 '+good+'。')+why];
      });
      return;
    }
    return reference(row);
  }
  function reference(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===97){
      const target=Number(type)-1,records=s1.split('/').map(a=>a.split(':'));
      if(!records[target]||records.length!==3||records.some(e=>e.length!==3))throw Error(id);
      lab(id,title,model,'这是为练习编写的三栏索引，示例页码只用于这个活动。根据上方的查找任务选一栏，再沿索引拖到正文，看实际内容能否回答问题。',[
        C('索引',records.map(r=>r[0]),0),R('查到',1,3,1,'步'),C('摘录',opts,k%2)
      ],'核对检索',([a,v,j],show)=>{
        const note=records[a],art=bg('#deebe6')+fit(180,21,tag,335,navy,15)+
          r(3,i=>tap(0,i,b(7+116*i,30,113,32,i===a?teal:paper,6)+fit(63+116*i,51,records[i][0],104,i===a?paper:ink,14)))+
          tap(1,v%3+1,b(7,66,345,34,paper,5)+fit(180,88,[note[0],'印刷页 '+note[1],note[2]][v-1],326,navy,16))+
          l(80,116,280,116,teal,2)+grip(80+100*(v-1),116,1,100)+em(180,150,show,s2,332,15)+
          tap(2,1-j,b(7,162,346,32,show?a===target&&j===order?jade:red:navy,5)+fit(180,184,opts[j],327,paper,16));
        return [art,['索引','页码','正文'][v-1]+' · '+note[0]+'。'+(v===3?'用此条核对摘录。':'继续拖到第 3 步查看正文。'),(a===target?'栏目合适。':'查 '+records[target][0]+'。')+(j===order?'摘录正确。':'应记为 '+good+'。')+why];
      });
      return;
    }
    return particles(row);
  }
  function particles(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===98){
      const tails=tag.split('/'),objs=s2.split('/'),pick=+type-1;
      if(tails.length!==3||objs.length!==2||!tails[pick])throw Error(id);
      lab(id,title,model,'看清第一行的场景，再移动金色标记选词块，使句子符合情境。点下方解释核对含义或语序。不同动词短语能不能拆开，要分别检查。',[
        R('词块',1,3,1,'号'),C('核对',opts,k%2),C('提示',['先试','标出词块'],0)
      ],'核对短语',([v,j,h],show)=>{
        const art=bg('#e7f0ec')+b(7,6,346,32,paper,5)+em(180,28,show,s1,327,16)+
          r(3,i=>tap(0,i+1,b(7+116*i,46,114,33,v===i+1?navy:paper,6)+fit(64+116*i,68,tails[i],105,v===i+1?paper:ink,15)))+
          l(64,96,296,96,teal,3)+grip(64+(v-1)*116,96,0,116)+
          tap(2,1-h,b(7,118,346,38,paper,5)+em(180,142,h||show,objs[0]+'~'+tails[v-1]+'~'+objs[1],327,16))+
          tap(1,1-j,b(7,162,346,32,show?j===order&&pick===v-1?jade:red:navy,5)+fit(180,184,opts[j],324,paper,16));
        return [art,'试读 · '+objs[0]+tails[v-1]+objs[1],(v-1===pick?'位置和用法相符。':'试试 '+tails[pick]+'。')+(order===j?'理解正确。':'选 '+good+'。')+why];
      });
      return;
    }
    return rhyme(row);
  }
  function rhyme(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===99){
      const [one,two]=type.split('/'),parts=notes.map(z=>z.split('~'));
      if(!one||!two||parts.some(p=>p.length!==3))throw Error(id);
      lab(id,title,model,'比较最后一个重读元音起到词末的读音。拖动标记，把两个词的开头移开，对齐收尾部分。可遮字用本机英语语音朗读，听不到时按给定的英式读音核对。',[
        R('对齐',0,4,1,'格'),C('对照',['字母','尾音'],0),C('判断',opts,k%2)
      ],'核对韵脚',([v,a,j],show)=>{
        const art=bg('#e0ece9')+fit(180,22,tag,335,navy,15)+
          '<g class="dictation-line">'+r(2,i=>{
            const x=172+(i?1:-1)*(4-v)*12,y=32+37*i;
            return tap(1,1-a,b(7,y,346,33,paper,6)+b(x,y+1,105,31,i?navy:teal,5)+
              fit(x-45,y+23,parts[i][0]||'·',80,ink,17)+fit(x+52,y+23,a?'/'+[one,two][i]+'/':parts[i][1],95,paper,17));
          })+'</g><g class="dictation-mask">'+b(7,32,346,70,navy,6)+fit(180,72,'听两个词的收尾',325,paper,17)+'</g>'+
          l(68,120,292,120,teal,3)+grip(68+56*v,120,0,56)+fit(180,152,show?one===two?'示例尾音相同':'示例尾音有别':'点词块切换字母与尾音',329,teal,14)+
          tap(2,1-j,b(7,162,346,32,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],326,paper,16));
        return [art,'已移动 '+v+' 格。'+(v===4?'从蓝绿框左端开始比。':'再把两处左边缘对齐。'),(j===order?'判断正确。':'选择 '+good+'。')+why];
      });
      localReplay(labs[id],notes,true);
      return;
    }
    return exists(row);
  }
  function exists(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===100){
      const n=+type,[kind,single,plural,when]=tag.split('/');
      if(!n||n>6||!['现在','过去','将来'].includes(when))throw Error(id);
      const form=(z,w)=>w===2?'will be':w?z===1?'was':'were':z===1?'is':'are';
      const icon=i=>kind==='ball'?d(0,0,13,i%2?orange:blue,navy,2):kind==='tree'?tree(0,17,.7):kind==='house'?p('M-15 -3L0 -16L15 -3V15H-15Z',ivory,ochre,1.5)+b(-4,2,8,13,teal,1):at(-20,-17,badge(kind));
      const dates=['现在','过去','将来'];
      lab(id,title,model,'按第一行提示摆出场景，核对时段和个数。切换时段看 There 后面的词如何改变。再回到指定条件，补全下方的句子。',[
        R('数量',1,6,2,'个'),C('时段',dates,0),C('补全',opts,k%2)
      ],'核对时态',([v,a,j],show)=>{
        const art=bg('#e3efef')+em(180,21,show,s1,333,15)+r(6,i=>{
          const x=39+56*i;
          return tap(0,i+1,b(x-26,29,52,42,paper,5)+at(x,50,i<v?icon(i):d(0,0,4,'#c2d3dd')));
        })+l(39,84,319,84,teal,3)+grip(39+56*(v-1),84,0,56)+
          tap(1,(a+1)%3,em(180,115,true,'There ~'+form(v,a)+'~ '+(v===1?single:v+' '+plural)+'.',331,16))+
          b(7,124,346,33,paper,6)+em(180,146,show,s2,327,16)+
          tap(2,1-j,b(7,163,346,32,show?j===order&&v===n&&when===dates[a]?jade:red:navy,5)+fit(180,185,opts[j],326,paper,16));
        return [art,dates[a]+' · '+v+' 个。'+(v===1?'单数。':'复数。'),(v===n&&dates[a]===when?'数量和时段匹配。':'题设是「'+when+'」，摆 '+n+' 个。')+(j===order?'补全正确。':'选择 '+good+'。')+why];
      });
      return;
    }
    return testing(row);
  }
  function testing(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===101){
      const [first,second,kind]=type.split('/'),tags=tag.split('/'),palette={blue:'#3177ab',yellow:'#f4c535',red:'#d24b3e',green:'#418757',orange:'#e08432'};
      if(!second||!kind||tags.length!==2)throw Error(id);
      const mix=!!palette[kind];
      lab(id,title,model,mix?'这是一条调色观察记录。依次打开两种颜料，把它们和右端记录的混合色对照。色块为示意，实际效果随材料而变。':'先读第一行记录，再展开第二行，比较两种条件。移动观察线对照图和文字。横条长度按这一次记录的数值绘制，不能据此推到所有情况。',[
        R(mix?'打开':'展开',1,2,1,'行'),C('核对',tags,0),C('结论',opts,k%2)
      ],'核对记录',([v,a,j],show)=>{
        const art=bg('#e6eeea')+r(2,i=>{
          const y=8+49*i,value=i?second:first,active=i<v||show;
          return tap(1,i,b(7,y,346,44,a===i?paper:'#d1e4ed',6)+fit(60,y+27,tags[i],94,navy,14)+
            (active?(mix?b(128,y+6,80,32,palette[value],6)+fit(247,y+27,value,61,ink,14):b(120,y+12,152,20,'#e1e9e8',5)+
              b(120,y+12,152*Number(value)/Math.max(+first,+second),20,i?navy:teal,5)+fit(310,y+27,value+' '+kind,69,ink,14)):fit(206,y+27,'待展开',120,teal,14)));
        })+(mix?d(315,55,27,v===2||show?palette[kind]:paper,navy,1.6)+fit(315,60,v===2||show?kind:'?',48,paper,14):'')+
          l(100,114,260,114,teal,3)+grip(100+(v-1)*160,114,0,160)+
          tap(1,1-a,em(180,148,show,a<v||show?notes[a]:'再展开一行查看依据',333,16))+
          tap(2,1-j,b(7,162,346,32,show?j===order?jade:red:navy,6)+fit(180,184,opts[j],325,paper,16));
        return [art,tags[a]+' · '+(a<v||show?clean(notes[a]):'暂未查看。'),(j===order?'结论有据。':'参考记录选 '+good+'。')+why];
      });
      return;
    }
    return clauses(row);
  }
  function clauses(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===102){
      const bridges=tag.split('/'),goal=+type-1;
      if(!bridges[goal]||bridges.length!==3)throw Error(id);
      lab(id,title,model,'点两张便签分别对照事实。移动接合点，为两条信息选一个关系，再检查合并后的英文有没有丢掉主语或某一项事实。',[
        C('便签',['第一张','第二张','同时看'],2),R('关系',1,3,2,'号'),C('合句',opts,k%2)
      ],'核对合句',([a,v,j],show)=>{
        const art=bg('#e6efe8')+r(2,i=>{
          const seen=a===2||a===i||show,y=8+i*41;
          return tap(0,a===i?2:i,b(8,y,344,36,seen?paper:'#bad2d7',7)+d(24,y+18,9,i?blue:teal)+fit(24,y+23,i?'B':'A',15,paper,12)+
            (seen?em(191,y+23,show,notes[i],299,15):fit(190,y+23,'点开这张便签',286,navy,14)));
        })+r(3,i=>tap(1,i+1,b(7+i*116,94,114,31,i+1===v?show?i===goal?jade:red:navy:paper,6)+fit(64+i*116,115,bridges[i],103,i+1===v?paper:ink,15)))+
          l(64,142,296,142,teal,2)+grip(64+116*(v-1),142,1,116)+tap(2,1-j,b(7,162,346,32,show?j===order?jade:red:navy,5)+fit(180,184,opts[j],324,paper,16));
        return [art,'两张便签的关系 · '+bridges[v-1]+'。'+(a===2?'检查合句。':'再对照另一张。'),(v-1===goal?'关系正确。':'应为「'+bridges[goal]+'」。')+(j===order?'信息完整。':'改为 '+good+'。')+why];
      });
      return;
    }
    return apply(row);
  }
  function apply(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===103){
      const [symbol,idea]=tag.split('/'),target=Number(type)-1;
      if(!idea||![0,1].includes(target))throw Error(id);
      lab(id,title,model,'这是一句为练习改写的提示和两个虚构小故事。先读一张卡，再拖动图钉，把提示贴到确有相应行动的故事。最后判断换一个地点该怎样做。',[
        C('故事',['A','B'],0),R('图钉',1,2,1,'号'),C('换个情境',opts,k%2)
      ],'核对行动',([a,v,j],show)=>{
        const x=88+184*(v-1),art=bg('#e8efe9')+at(8,6,badge(symbol))+fit(200,31,idea,289,navy,16)+
          r(2,i=>tap(0,i,b(7+184*i,51,162,40,i===a?navy:paper,6)+person(33+184*i,86,i?jade:orange,.75)+
            fit(113+184*i,77,'故事 '+(i?'B':'A'),95,a===i?paper:teal,16)))+
          l(88,106,272,106,teal,2)+grip(x,106,1,184)+
          tap(0,1-a,b(7,124,346,33,paper,6)+em(180,146,show,notes[a],327,16))+
          tap(2,1-j,b(7,163,346,32,show?j===order&&v===target+1?jade:red:navy,6)+fit(180,185,opts[j],324,paper,16));
        return [art,'当前看故事 '+(a?'B':'A')+'，图钉指向 '+(v===1?'A':'B')+'。'+(show?'':'试着在新情境中运用提示。'),(v-1===target?'故事选对了。':'把提示贴到故事 '+(target?'B':'A')+'。')+(j===order?'迁移合适。':'可选 '+good+'。')+why];
      });
      return;
    }
    return ask(row);
  }
  function ask(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===104){
      const gaps=tag.split('/'),index=+type-1;
      if(gaps.length!==3||!gaps[index])throw Error(id);
      lab(id,title,model,'打开两条采访笔记，留意已经说过的细节。用问号标出最值得补的一项，再选一句有助于补上这项信息的追问。',[
        C('笔记',['只看开头','只看补充','合看'],0),R('追问',1,3,1,'号'),C('问题',opts,k%2)
      ],'核对追问',([a,v,j],show)=>{
        const x=64+116*(v-1);
        const art=bg('#e2ece9')+r(2,i=>tap(0,i===a?2:i,b(7,6+38*i,346,35,a===i||a===2||show?paper:'#bed4df',6)+
          (a===i||a===2||show?em(180,28+38*i,show,notes[i],328,15):fit(180,28+38*i,'点开这条记录',321,navy,14))))+
          r(3,i=>tap(1,i+1,b(7+116*i,100,114,30,i+1===v?show?index===i?jade:red:navy:paper,6)+fit(64+116*i,121,gaps[i],103,i+1===v?paper:ink,14)))+
          d(x,93,10,gold,ochre,1.2)+t(x,98,'?',navy,15)+l(64,145,296,145,teal,2)+grip(x,145,1,116)+
          tap(2,1-j,b(7,163,346,32,show?j===order?jade:red:navy,5)+fit(180,185,opts[j],325,paper,16));
        return [art,'追问「'+gaps[v-1]+'」。'+(a===2?'哪一句能得到所缺的信息？':'先合看两条。'),(v-1===index?'缺口找对了。':'优先问「'+gaps[index]+'」。')+(j===order?'问题合适。':'可以问 '+good)+' '+why];
      });
      return;
    }
    return sharing(row);
  }
  function sharing(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===105){
      const allow=type.split('').map(Number),fields=tag.split('/');
      if(allow.length!==3||fields.length!==3||allow.some(x=>x!==0&&x!==1))throw Error(id);
      const switches=fields.map(s=>C(s,['不放','加入'],0));
      lab(id,title,model,'三张卡都是虚构示例。先读用途和许可，再逐一点击选择要放入目标材料的字段。只保留这次任务需要而且授权范围允许的内容。最后对照模拟稿，本活动不会发送任何信息。',[
        ...switches,C('处理',opts,k%2)
      ],'核对范围',([a,c,e,j],show)=>{
        const sel=[a,c,e],list=fields.filter((_,i)=>sel[i]),missed=fields.filter((_,i)=>sel[i]!==allow[i]);
        const art=bg('#e8efef')+em(180,21,show,s1,327,15)+em(180,43,show,s2,327,15)+
          r(3,i=>tap(i,1-sel[i],b(7+i*116,53,114,50,sel[i]?navy:paper,6)+fit(64+i*116,74,fields[i],103,sel[i]?paper:ink,15)+
            fit(64+i*116,94,show?(sel[i]===allow[i]?'合适':'请改'):(sel[i]?'已加入':'不放'),98,sel[i]?milk:teal,13)))+
          b(7,112,346,42,paper,6)+fit(180,129,'模拟稿 · '+list.length+' 项',323,teal,13)+fit(180,148,list.join(' · ')||'空白',327,ink,15)+
          tap(3,1-j,b(7,162,346,32,show?j===order&&missed.length===0?jade:red:navy,6)+fit(180,184,opts[j],327,paper,16));
        return [art,'已加入 '+list.length+' 项。'+(list.length?'请检查用途和许可。':'点卡片编辑模拟稿。'),(missed.length?'请重新核对「'+missed.join('、')+'」。':'字段选择合适。')+(j===order?'处理合适。':'选 '+good+'。')+why];
      });
      return;
    }
    return capability(row);
  }
  function capability(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===106){
      const mask=type.split('/'),[p1,p2,t1,t2]=tag.split('/'),who=[p1,p2],jobs=[t1,t2],marks=['×','✓','?'];
      if(!t2||mask.some(q=>!/^([012]){2}$/.test(q)))throw Error(id);
      lab(id,title,model,'两张原话各对应一行。按列检查记录，再选择能满足该列要求的对象。✓ 是明确符合，× 是明确不符，问号是没有交代。最后选出与完整表格一致的说法。',[
        C('看列',jobs,0),C('勾选',[p1,p2,'两者','都未确认'],0),C('原话',who,1),C('转述',opts,k%2)
      ],'检查安排',([a,v,u,j],show)=>{
        const selected=i=>i===v||v===2,valid=who.filter((_,i)=>mask[i][a]==='1');
        const ok=who.every((_,i)=>selected(i)===(mask[i][a]==='1'));
        const art=bg('#e1ecea')+r(2,i=>tap(0,i,b(110+i*120,6,117,30,i===a?navy:paper,5)+fit(168+120*i,27,jobs[i],108,i===a?paper:ink,15)))+
          r(2,i=>{
            const y=42+i*36;
            return tap(2,i,b(7,y,98,32,i===u?teal:paper,6)+fit(56,y+22,who[i],89,i===u?paper:navy,15))+
              r(2,q=>tap(0,q,b(110+120*q,y,117,32,q===a&&selected(i)?milk:paper,5,q===a&&selected(i)?ochre:'#c7dbe4',2)+
                fit(168+120*q,y+23,marks[mask[i][q]],65,[red,teal,ochre][mask[i][q]],19)));
          })+tap(2,1-u,b(7,119,346,38,paper,5)+em(180,143,show,notes[u],327,15))+
          tap(3,1-j,b(7,163,346,32,show?j===order&&ok?jade:red:navy,5)+fit(180,185,opts[j],329,paper,16));
        return [art,'查看「'+jobs[a]+'」这一列。点行名对照原文。',(ok?'勾选相符。':'按该列，应选 '+(valid.join('、')||'都未确认')+'。')+(j===order?'转述合适。':'用 '+good+'。')+why];
      });
      return;
    }
    return pronouns(row);
  }
  function pronouns(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===107){
      const targets=tag.split('/'),pick=+type-1;
      if(targets.length!==3||!targets[pick])throw Error(id);
      lab(id,title,model,'上面是说话情境。移动连线，指出代词或短语对应的人、物或动作。再选择下方的补全词，点填空行把它放回句中。',[
        R('指向',1,3,k%3+1,'号'),C('选词',opts,k%2),C('复读',['留空','填入'],0)
      ],'核对指向',([v,j,h],show)=>{
        const x=64+116*(v-1);
        const art=bg('#deeee9')+b(7,6,346,35,paper,7)+em(180,29,show,s1,327,16)+
          l(180,42,x,68,navy,2)+p('M'+(x-6)+' 62h12l-6 9Z',navy)+r(3,i=>tap(0,i+1,b(7+i*116,72,114,32,i+1===v?show?i===pick?jade:red:navy:paper,5)+fit(64+i*116,93,targets[i],104,i+1===v?paper:ink,15)))+
          l(64,117,296,117,teal,2)+grip(x,117,0,116)+tap(2,1-h,b(7,135,346,27,paper,4)+em(180,154,h||show,h||show?s2.replace('___','~'+opts[j]+'~'):s2,329,15))+
          tap(1,1-j,b(7,166,346,29,show?j===order?jade:red:navy,5)+fit(180,186,opts[j],325,paper,16));
        return [art,'指向「'+targets[v-1]+'」。检查对象和数量。',(v-1===pick?'所指合适。':'连到「'+targets[pick]+'」。')+(j===order?'选词正确。':'应填 '+good+'。')+why];
      });
      return;
    }
    return permits(row);
  }
  function permits(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===108){
      const [actor,meaning]=type.split('').map(Number),roles=tag.split('/'),intent=['问许可','请人做','问能力','提议帮忙'];
      if(roles.length!==2||!intent[meaning]||!roles[actor])throw Error(id);
      lab(id,title,model,'对话发生在两个同伴之间。把动作标记移到将要做事的人名下，选择提问的用途，再点答复看是否已经获得允许。问许可后要等答复。',[
        R('行动人',1,2,1,'号'),C('用意',intent,0),C('答复',['暂不看','看答复'],0),C('判断',opts,k%2)
      ],'核对角色',([v,u,a,j],show)=>{
        const art=bg('#e1eeea')+r(2,i=>tap(0,i+1,b(8+180*i,6,164,35,i+1===v?navy:paper,6)+person(30+i*180,36,i?jade:orange,.71)+
          fit(100+i*180,29,(i?'回答 · ':'提问 · ')+roles[i],122,i+1===v?paper:ink,14)))+
          l(90,55,270,55,teal,2)+grip(90+(v-1)*180,55,0,180)+
          tap(2,1-a,b(7,72,346,52,paper,5)+em(180,93,show,s1,324,15)+(show||a?em(180,115,show,s2,324,15):fit(180,115,'点此查看答复',300,teal,14)))+
          r(4,i=>tap(1,i,b(6+87*i,130,85,27,i===u?navy:paper,5)+fit(48+87*i,149,intent[i],77,i===u?paper:ink,14)))+
          tap(3,1-j,b(7,163,346,32,show?j===order&&v===actor+1&&u===meaning?jade:red:navy,5)+fit(180,185,opts[j],327,paper,16));
        return [art,'行动人 · '+roles[v-1]+'。提问用途 · '+intent[u]+'。','句中行动人是 '+roles[actor]+'，提问者在'+intent[meaning]+'。'+(j===order?'判断合适。':'选 '+good+'。')+why];
      });
      return;
    }
    return activity(row);
  }
  function activity(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===109){
      const verbs=tag.split('/'),correct=+type-1;
      if(!verbs[correct]||verbs.length!==3)throw Error(id);
      lab(id,title,model,'让上面的词轮转到合适的位置，注意冠词和介词也在词轮上。点开释义核对活动对象，再检查下方另一项活动。',[
        R('动词位置',1,3,2,'号'),C('搭配',opts,k%2),C('释义',['收起','展开'],0)
      ],'核对动作',([v,j,h],show)=>{
        const [obj,hint]=s1.split('/');
        const art=bg('#e8f1ef')+r(3,i=>{
          const x=72+108*i;
          return tap(0,i+1,b(x-52,7,104,31,v===i+1?navy:paper,6)+fit(x,28,verbs[i],97,v===i+1?paper:ink,15));
        })+l(72,55,288,55,teal,2)+grip(72+108*(v-1),55,0,108)+
          tap(2,1-h,b(7,74,346,46,paper,6)+em(180,94,true,'~'+verbs[v-1]+'~ '+obj,327,16)+fit(180,112,h||show?hint:'点此看活动',326,teal,13))+
          em(180,145,show,s2,330,15)+
          tap(1,1-j,b(7,161,346,33,show?j===order&&correct===v-1?jade:red:navy,5)+fit(180,183,opts[j],326,paper,16));
        return [art,'当前试读 · '+verbs[v-1]+' '+obj,(v-1===correct?'第一处搭配正确。':'第一处用 '+verbs[correct]+'。')+(j===order?'第二处合适。':'第二处选 '+good+'。')+why];
      });
      return;
    }
    return double(row);
  }
  function double(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===110){
      const names=tag.split('/');
      if(names.length!==2||!/^(10|01|11|00|or)$/.test(type))throw Error(id);
      lab(id,title,model,'先看上方要求，点两张卡决定要选哪几个。可以试着换掉其中一个，检查条件是否仍然满足。再核对第二行的表述。',[
        C(names[0],['不选甲','选甲'],0),C(names[1],['不选乙','选乙'],0),C('核对',opts,k%2)
      ],'检验选择',([a,u,j],show)=>{
        const flags=[a,u],accept=(x,y)=>type==='or'?x+y===1:String(x)+String(y)===type,ok=accept(a,u);
        const art=bg('#e6efed')+em(180,21,show,s1,331,15)+
          r(2,i=>tap(i,1-flags[i],b(8+175*i,31,168,62,flags[i]?navy:paper,6)+d(39+i*175,62,19,flags[i]?teal:mint)+
            t(39+i*175,68,flags[i]?'✓':i?'乙':'甲',flags[i]?paper:navy,16)+fit(113+175*i,68,names[i],103,flags[i]?paper:ink,15)))+
          r(2,i=>tap(i,1-flags[i],b(9+i*175,99,166,20,show&&ok?jade:paper,5)+fit(92+i*175,114,flags[i]?'点此取消':'点此选中',142,show&&ok?paper:teal,13)))+
          em(180,145,show,s2,327,16)+tap(2,1-j,b(7,161,346,33,show?j===order&&ok?jade:red:navy,5)+fit(180,183,opts[j],328,paper,16));
        const total=a+u;
        return [art,'当前选择 '+total+' 项。'+(total===1?'换成另一张，意思会一样吗？':'可以逐项改变。'),(ok?'选中范围合适。':'应当'+(type==='or'?'任选一张':type==='11'?'两张都选':type==='00'?'都不选':type==='10'?'只选甲':'只选乙')+'。')+(j===order?'表达吻合。':'选 '+good+'。')+why];
      });
      return;
    }
    return invert(row);
  }
  function invert(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===111){
      const [person,verb,tail]=tag.split('/'),choices=type.split('/'),pick=choices[0],forms=k%3?choices:choices.reverse();
      if(!tail||forms.length!==2)throw Error(id);
      lab(id,title,model,'先检查第一行的事实。把小词移到句首，观察主语和动作词的位置，再核对问句开头。按原来的事实作简短回答。',[
        R('移到句首',0,3,1,'格'),C('开头',forms,k%2),C('简答',opts,k%2)
      ],'核对问答',([v,a,j],show)=>{
        const aux=forms[a],start=180-v*40,move=61+v*40;
        const art=bg('#e9efeb')+b(7,6,346,33,paper,6)+em(180,28,show,s1,327,15)+
          b(start-44,45,88,27,navy,6)+fit(start,64,aux,82,paper,16)+
          b(move-47,73,94,27,teal,6)+fit(move,92,person,87,paper,16)+
          b(237,73,116,27,paper,6)+fit(295,92,verb,107,ink,15)+
          l(64,115,295,115,teal,2)+grip(64+77*v,115,0,77)+
          fit(180,149,v===3?aux+' '+person+' '+verb+(tail==='-'?'':' '+tail)+'?':s2,327,navy,16)+
          tap(2,1-j,b(7,162,346,32,show?j===order&&forms[a]===pick&&v===3?jade:red:navy,5)+fit(180,184,opts[j],327,paper,16));
        return [art,v===3?'句首是 '+aux+'，再核对简答。':'移到第 3 格查看完整问句。','问句为 '+pick+' '+person+' '+verb+(tail==='-'?'':' '+tail)+'? '+good+' '+why];
      });
      return;
    }
    return condition(row);
  }
  function condition(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===112){
      const modes=['反复规律','未来安排','假想情况','有条件的约定'],mode=Number(type)-1,[cause,effect]=tag.split('/');
      if(!effect||!modes[mode])throw Error(id);
      lab(id,title,model,'左边列出条件，右边是这句话能支持的结果。切换条件再反向查看，区分「原句能推出」和「原句没有说」。然后判断句子表达哪一种关系。',[
        C('条件',['成立','未满足'],1),C('查阅',['顺着读','倒过来看'],0),C('关系',modes,k%4),C('填句',opts,k%2)
      ],'核对条件',([a,u,h,j],show)=>{
        const known=!a&&!u,art=bg('#e2ece7')+r(2,i=>tap(0,1-a,b(7+194*i,7,152,56,i===0?navy:known?teal:paper,6)+
          fit(83+194*i,29,i?'结果':'条件',138,i===0||known?milk:navy,14)+fit(83+194*i,50,i?effect:(a?'未满足 · ':'')+cause,143,i===0||known?paper:ink,15)))+
          tap(1,1-u,b(161,11,38,48,paper,5)+fit(180,43,u?'←':'→',32,known?teal:ochre,22))+
          fit(180,84,known?'按给定前提读出原句结果':u?'不能只由结果确定原因':'前提未满足，原句未给出结果',329,known?teal:ochre,14)+
          b(7,92,346,64,paper,5)+em(180,115,show,s1,328,16)+em(180,143,show,s2,328,15)+
          tap(3,1-j,b(7,162,346,32,show?j===order&&h===mode?jade:red:navy,6)+fit(180,184,opts[j],325,paper,16));
        return [art,'当前归类 · '+modes[h]+'。'+(known?'再试试改变条件。':'看看原句是否还提供别的线索。'),'本例是「'+modes[mode]+'」。'+(j===order?'表达正确。':'应选 '+good+'。')+why];
      });
      return;
    }
    return relative(row);
  }
  function relative(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===113){
      const [one,two]=tag.split('/'),[m,f]=type.split(':'),target=Number(m)-1,claims=[one,two];
      if(!claims[target]||!f)throw Error(id);
      lab(id,title,model,'上面的两张名词卡是可能的先行词。先看场景，移动连线选出从句修饰的对象。再选择关系词，点从句可把完整形式拼起来检查。',[
        R('先行词',1,2,1,'号'),C('补全',opts,k%2),C('组合',['拆开','连读'],0)
      ],'核对从句',([v,j,h],show)=>{
        const x=v===1?92:268,clause=s2.replace('___',opts[j]==='省略'?'':opts[j]).trim();
        const art=bg('#e0ede9')+em(180,22,show,s1,331,15)+r(2,i=>tap(0,i+1,b(7+176*i,31,170,34,i+1===v?navy:paper,6)+fit(92+176*i,54,claims[i],155,i+1===v?paper:ink,16)))+
          l(x,64,180,112,teal,2.4)+l(92,82,268,82,teal,2)+grip(x,82,0,176)+
          tap(2,1-h,b(7,104,346,49,paper,5)+fit(180,123,h?claims[v-1]:'修饰语',325,teal,14)+fit(180,144,h?clause:s2,324,navy,16))+
          tap(1,1-j,b(7,162,346,32,show?j===order&&v-1===target?jade:red:navy,5)+fit(180,184,opts[j],323,paper,16));
        return [art,claims[v-1]+' · '+(h?clause:s2),'先行词为 '+claims[target]+'，关系词在从句里作'+f+'。'+(j===order?'选择正确。':'选 '+good+'。')+why];
      });
      return;
    }
    return greet(row);
  }
  function greet(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===114){
      const people=tag.split('/'),[who,when]=type.split('').map(Number);
      if(!people[who]||![0,1,2].includes(when))throw Error(id);
      const times=['上午','下午','没提时间'];
      lab(id,title,model,'点名签切换同伴，核对称呼、身份与场合。上方是当时的信息，下面是要说话的人给你的补充。选定要招呼的对象和时段，再回复。有时间信息时按上下午归类。',[
        C('招呼',people,k%2),C('时段',times,2),C('回应',opts,k%2)
      ],'核对称呼',([a,u,j],show)=>{
        const scene=u===0?'sun':u===1?'clock':'chat';
        const art=bg('#e7eeee')+em(180,22,show,s1,331,15)+r(2,i=>tap(0,i,b(7+176*i,32,170,52,a===i?navy:paper,6)+
          person(30+176*i,77,i?jade:orange,.99)+fit(109+176*i,63,people[i],123,i===a?paper:ink,15)))+
          tap(1,(u+1)%3,at(5,85,badge(scene))+b(51,90,301,32,paper,5)+fit(201,111,times[u]+' · '+people[a],282,navy,15))+
          em(180,146,show,s2,329,16)+tap(2,1-j,b(7,161,346,33,show?j===order&&a===who&&u===when?jade:red:navy,5)+fit(180,183,opts[j],327,paper,16));
        return [art,'正在招呼「'+people[a]+'」，'+times[u]+'。','对象是 '+people[who]+'，'+times[when]+'。'+(j===order?'回应恰当。':'选 '+good+'。')+why];
      });
      return;
    }
    return skim(row);
  }
  function skim(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===115){
      const rows=s1.split('/'),names=tag.split('/'),target=+type-1;
      if(rows.length!==3||names.length!==3||!rows[target])throw Error(id);
      lab(id,title,model,'先读上方任务。把阅读条移到能直接回答任务的一行。用「看全页」核对相邻两行有没有容易混淆的内容，再把所需的信息放进摘录。',[
        R('读到',1,3,1,'行'),C('摘录',opts,k%2),C('范围',['只看这一行','看全页'],0)
      ],'检查定位',([v,j,h],show)=>{
        const art=bg('#e5efeb')+fit(180,21,s2,332,navy,15)+r(3,i=>{
          const active=i===v-1,seen=h||active||show;
          return tap(0,i+1,b(7,30+i*33,346,30,active?navy:paper,5)+
            fit(56,51+i*33,names[i],91,active?paper:teal,14)+(seen?fit(225,51+i*33,rows[i],231,active?paper:ink,15):l(135,46+i*33,318,46+i*33,'#dce8ea',6)));
        })+l(72,143,288,143,teal,2)+grip(72+108*(v-1),143,0,108)+
          tap(1,1-j,b(7,162,346,32,show?j===order&&v-1===target?jade:red:navy,6)+fit(180,184,opts[j],327,paper,16));
        return [art,names[v-1]+' · '+rows[v-1],'直接依据在「'+names[target]+'」。'+(j===order?'摘录准确。':'摘录选 '+good+'。')+why];
      });
      return;
    }
    return tradeoff(row);
  }
  function tradeoff(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===116){
      const keys=tag.split('/'),side=+type-1;
      if(keys.length!==2||![0,1].includes(side))throw Error(id);
      lab(id,title,model,'两条记录围绕同一项改变。分别点卡片看证据，再把绿色标记移到收益一侧，另一侧保留限制。最后挑一句同时交代两面的总结。',[
        C('阅读',keys,0),R('收益在',1,2,1,'号'),C('总结',opts,k%2)
      ],'核对两面',([a,v,j],show)=>{
        const art=bg('#e4eeeb')+r(2,i=>{
          const x=92+176*i,col=i===v-1?teal:ochre;
          return tap(0,i,b(x-84,6,168,62,i===a?paper:'#d0e0e6',6)+b(x-66,13,132,23,col,6)+
            fit(x,30,(i+1)+' · '+(i===v-1?'收益':'限制'),117,paper,14)+fit(x,57,keys[i],145,ink,15));
        })+l(92,86,268,86,teal,2)+grip(92+(v-1)*176,86,1,176)+
          tap(0,1-a,b(7,107,346,44,paper,6)+em(180,135,show,notes[a],331,16))+
          tap(2,1-j,b(7,162,346,32,show?j===order&&side===v-1?jade:red:navy,6)+fit(180,184,opts[j],328,paper,16));
        return [art,'「'+keys[v-1]+'」暂放在收益栏。'+(a===v-1?'再找另一项的限制。':'对照上面的标记。'),(side===v-1?'两面分清了。':'收益应连到「'+keys[side]+'」。')+(j===order?'概括合适。':'选 '+good+'。')+why];
      });
      return;
    }
    return plan(row);
  }
  function plan(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===117){
      const kinds=['已定计划','待确认','预测','个人评价'],status=type.split('').map(Number),events=tag.split('/');
      if(!kinds[status[0]]||!kinds[status[1]]||events.length!==2)throw Error(id);
      lab(id,title,model,'点两条记录，检查哪些已经商定，哪些属于预测或仍需确认。给每条分别贴标签，最后核对转述中的语气和行动人。',[
        C('查看',events,0),C('第一条',kinds,k%4),C('第二条',kinds,(k+1)%4),C('转述',opts,k%2)
      ],'核对安排',([a,u,w,j],show)=>{
        const vals=[u,w],art=bg('#e0ede9')+r(2,i=>tap(0,i,b(7,6+i*40,346,36,i===a?navy:paper,6)+
          fit(89,30+i*40,events[i],152,i===a?paper:navy,15)+b(184,10+i*40,160,28,show?vals[i]===status[i]?jade:red:'#e3edc5',5)+
          fit(264,30+i*40,kinds[vals[i]],149,show?paper:ink,14)))+
          r(4,i=>tap(a+1,i,b(7+87*i,89,84,27,i===vals[a]?teal:paper,5)+fit(49+87*i,107,kinds[i],77,i===vals[a]?paper:ink,13)))+
          tap(0,1-a,b(7,121,346,36,paper,6)+em(180,144,show,notes[a],328,16))+
          tap(3,1-j,b(7,163,346,32,show?j===order?jade:red:navy,5)+fit(180,185,opts[j],327,paper,16));
        return [art,'给「'+events[a]+'」贴了「'+kinds[vals[a]]+'」。',events.map((s,i)=>s+' · '+kinds[status[i]]).join('，')+'。'+(order===j?'转述合适。':'转述选 '+good+'。')+why];
      });
      return;
    }
    return updates(row);
  }
  function updates(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===118){
      const rows=type.split('/').map(s=>s.split(':')),names=tag.split('/'),which=rows.findIndex(r=>r[0]!==r[1]);
      if(rows.length!==2||names.length!==2||rows.some(r=>r.length!==2)||which<0)throw Error(id);
      lab(id,title,model,'把时间指针从原计划推到最新通知。逐项检查哪一行有变动，哪一行需要保留。点活动名对照记录，再选择更新后的说法。',[
        R('版本',1,2,1,'版'),C('指出变化',names,k%2),C('新记录',opts,k%2)
      ],'核对改期',([v,a,j],show)=>{
        const art=bg('#e5edeb')+r(2,i=>tap(0,i+1,fit(158+123*i,20,i?'最新通知':'原计划',111,navy,14)))+
          r(2,i=>tap(1,i,b(6,27+35*i,348,33,i===a?navy:paper,5)+fit(53,49+i*35,names[i],87,i===a?paper:ink,14)+
            r(2,t=>b(100+t*123,29+35*i,117,29,t===v-1?milk:'#dae5e9',5)+fit(158+t*123,49+i*35,rows[i][t],108,ink,14))))+
          l(158,110,281,110,teal,2)+grip(158+(v-1)*123,110,0,123)+
          tap(0,3-v,b(6,128,348,30,paper,6)+em(180,149,show,notes[v-1],329,15))+
          tap(2,1-j,b(7,164,346,31,show?j===order&&a===which?jade:red:navy,5)+fit(180,185,opts[j],327,paper,16));
        return [art,names[a]+' · '+rows[a][v-1]+'。'+(v===1?'这是旧版。':'这是更新后。'),'变动的是'+names[which]+'，'+names[1-which]+'保持原样。'+(j===order?'新记录合适。':'选 '+good+'。')+why];
      });
      return;
    }
    return comparison(row);
  }
  function comparison(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===119){
      const labels=tag.split('/'),target=+type-1;
      if(labels.length!==3||!labels[target])throw Error(id);
      lab(id,title,model,'点句子切换原句和线索。拖动下方标记，找出最能说明 it 用法的部分，再选择改写。时间、天气和距离句里的 it 不需要强行找一个具体物品。',[
        C('查看',['原句','线索'],0),R('定位',1,3,1,'号'),C('改写',opts,k%2)
      ],'核对成分',([a,v,j],show)=>{
        const x=64+116*(v-1),art=bg('#e0ece9')+tap(0,1-a,b(7,7,346,46,paper,6)+em(180,36,show,notes[a],331,16))+
          d(180,73,18,navy)+fit(180,79,'it',34,paper,18)+l(180,91,x,105,teal,2)+
          r(3,i=>tap(1,i+1,b(7+i*116,103,114,28,i+1===v?navy:paper,5)+fit(64+i*116,122,labels[i],105,i+1===v?paper:ink,14)))+
          l(64,145,296,145,teal,2)+grip(x,145,1,116)+
          tap(2,1-j,b(7,162,346,32,show?j===order&&v-1===target?jade:red:navy,5)+fit(180,184,opts[j],329,paper,16));
        return [art,'当前标记 · '+labels[v-1]+'。'+(a?'用原句复查。':'点原句查看线索。'),'应核对「'+labels[target]+'」。'+(j===order?'改写恰当。':'可写成 '+good+'。')+why];
      });
      return;
    }
    return agreement(row);
  }
  function agreement(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===120){
      const [p1,p2]=tag.split('/'),[single,multi]=type.split('/'),chief=[p1,p2];
      if(!p2||!multi||!notes.every(n=>n.includes('___')))throw Error(id);
      lab(id,title,model,'点名词卡切换主语，两个动词也可以交换。试着为两行各配一个动词，点句子展开易误判的地方，最后核对底部说明。',[
        C('主语',chief,0),C('分配',['原摆法','上下互换'],k%2),C('说明',opts,k%2)
      ],'核对搭配',([a,u,j],show)=>{
        const verbs=[single,multi],correct=u===(k%3?0:1);
        const art=bg('#e8f0eb')+r(2,i=>{
          const x=correct?i:1-i;
          return tap(0,i,b(7,7+42*i,242,38,i===a?navy:paper,5)+fit(128,32+42*i,chief[i],229,i===a?paper:ink,15))+
            tap(1,1-u,b(256,7+42*i,97,38,show?correct?jade:red:teal,5)+fit(304,32+42*i,verbs[x],89,paper,15));
        })+tap(1,1-u,b(78,93,204,26,paper,6)+fit(180,111,'交换两个动词 ↕',189,teal,14))+
          tap(0,1-a,em(180,146,show,notes[a].replace('___',verbs[correct?a:1-a]),331,15))+
          tap(2,1-j,b(7,162,346,32,show?j===order&&correct?jade:red:navy,5)+fit(180,184,opts[j],325,paper,16));
        return [art,'正在核对「'+chief[a]+'」。'+(show?'观察两行动词。':'点击右边交换配对。'),(correct?'两行都匹配。':'调整为 '+p1+' 配 '+single+'，'+p2+' 配 '+multi+'。')+(j===order?'说明正确。':'选 '+good+'。')+why];
      });
      return;
    }
    throw Error('Unknown activity '+id);
  }

  [
    ["english.pep-seven-upper-distinct-first-item", "按邻近名词选择英语存在句的动词形式", "100-0", "1", "book/one book/books/现在", "先摆最靠近动词的物品，现在有一本书。", "There ___ a book and two pens.", "is", "are", "本练习按邻近名词选择，a book 是单数。"],
    ["english.there-be-existence", "用 there is 和 there are 介绍某处有什么", "100-1", "3", "tree/one tree/trees/现在", "Three trees by the gate ~now~.", "There ___ three trees.", "are", "is", "three trees 是复数。"],
    ["english.future-there-will-be-count-with-conditions", "用 there will be 转述给定条件下未来会有多少", "100-2", "4", "house/one house/houses/将来", "Next year: four houses.", "There ___ four houses next year.", "will be", "was", "将来用 will be，数量变化时这一形式不变。"],
    ["english.describe-a-classroom-from-an-inventory", "按教室物品数量补写存在句", "100-3", "5", "book/one book/books/现在", "In class ~today~: five books.", "There ___ five books here.", "are", "is", "动词与复数 books 对应。"],
    ["english.fltrp-wusi-six-lower-distinct-there-was", "用英语过去存在句描述从前岛上的动物", "100-4", "3", "duck/one duck/ducks/过去", "On the island ~long ago~: three ducks.", "There ___ three ducks.", "were", "are", "long ago 指过去，复数用 were。"],
    ["english.describe-what-is-in-a-room", "用英语说出房间里的一件或几件物品", "100-5", "1", "ball/one ball/balls/现在", "One ball in the room now.", "There ___ a ball on the floor.", "is", "are", "单数 a ball 对应 is。"],
    ["english.beijing-four-lower-follow-a-nearby-question-with-a-request-for-location", "区分英语对话中的附近有没有与具体在哪儿", "100-6", "2", "house/one house/houses/现在", "Two houses nearby now.", "___ there two houses nearby?", "Are", "Where", "问附近是否存在两所房子，Are 放句首。具体位置另用 Where 问。"],
    ["english.pep4-community-distinguish-presenting-a-place-from-listing-its-contents", "分清用 This is 介绍眼前场所与用 There are 说明里面有什么", "100-7", "3", "tree/one tree/trees/现在", "This is our park. Three trees ~now~.", "___ three trees in it.", "There are", "This is", "This is 用来介绍公园，接下来用存在句介绍里面的树。"],
    ["english.pep-five-upper-original-park-be-count", "按景物数量选 there is 或 there are", "100-8", "1", "tree/one tree/trees/现在", "One tree beside the stream today.", "There ___ one tree.", "is", "are", "one tree 为单数，不随旁边的景物改变。"],
    ["english.fltrp-wusi-six-upper-distinct-nearest", "依据英文 there be 结构中离动词最近的名词选择形式", "100-9", "2", "ball/one ball/balls/过去", "只摆紧靠动词的两只球，时间是昨天。", "There ___ two balls and a bag.", "were", "was", "按练习的邻近规则，two balls 为复数。"],
    ["english.pep-six-lower-reading-school-absence", "用英语旧校描述判断设施过去是否存在", "100-10", "1", "house/one library/libraries/过去", "Our old school had one library.", "There ___ a library then.", "was", "wasn't", "旧校记录明确存在一座图书馆。"],
    ["english.fltrp-seven-upper-distinct-there-amount", "把英语 there be 陈述改成问句和否定句", "100-11", "4", "book/one book/books/现在", "Four books now. Turn it into a question.", "___ there four books?", "Are", "Is", "把复数谓语 are 提到句首。否定形式可用 aren't。"]
  ].forEach(install);
  [
    ["english.test-a-small-invention-compare-evidence-and-claim", "用英语读发明试验记录并区分测试结果与推广结论", "101-0", "5/3/cards", "无把手/有把手", "No handle: ~five~ cards fell.", "With it, ~three~ fell in this test.", "Two fewer fell in this test.", "It always works perfectly.", "这里只能确认本次少掉两张，不能推广到所有场合。"],
    ["english.explain-an-invention-by-need-change-and-test", "用英语说明一项发明的使用需要、改动和测试结果", "101-1", "7/3/s", "旧扣/新扣", "The old clip took ~seven seconds~.", "The new clip took ~three seconds~.", "The new clip was faster here.", "The new clip never breaks.", "测试量的是时间，未检验耐用性。"],
    ["english.read-input-and-result-in-an-english-colour-trial", "读懂英语调色记录中的两种用色和结果", "101-2", "blue/yellow/green", "A 颜料/B 颜料", "We tried ~blue and yellow~.", "They made ~green~ this time.", "Blue and yellow were used.", "Green and yellow were used.", "and 连接起始用色，green 是观察到的结果。"],
    ["english.read-the-result-of-mixing-colours", "按英文调色记录说出混合后的颜色", "101-3", "red/yellow/orange", "A 颜料/B 颜料", "We mixed ~red and yellow~.", "Our result was ~orange~.", "We got orange.", "We got blue.", "记录中的结果是 orange，两个起始颜色保留在左栏。"],
    ["english.read-water-drop-observations-without-assuming-a-cause", "按英语观察表报告水滴出现的时间和位置", "101-4", "2/6/drops", "8 am/9 am", "Two drops on the bag ~at eight~.", "Six drops on the ~same wall at nine~.", "Six on that wall at nine", "Six on the floor at eight", "数量、位置、时刻必须来自同一行。"],
    ["english.use-an-english-shadow-story-to-plan-a-fair-comparison", "根据英语影子故事设计一次公平比较", "101-5", "8/5/cm", "光源 A/光源 B", "One post. ~Same height~. Shadow: 8 cm.", "Move ~only the lamp~. Shadow: 5 cm.", "Only the lamp position changed.", "They changed two post heights.", "杆高保持不变。这一次只改变了灯的位置。"],
    ["english.select-an-example-that-explains-a-question-led-investigation", "选一段英语实例说明问题怎样推动探究", "101-6", "4/7/cm", "纸桥甲/纸桥乙", "How far can the bridge reach? ~4 cm~.", "We folded it. It reached ~7 cm~.", "The question led to a length test.", "They measured colour.", "问题问跨度，验证时量长度。"],
    ["english.invention-brief-compare-prototypes-under-stated-constraints", "比较英语发明说明中的样机取舍和适用条件", "101-7", "4/9/g", "薄壳/厚壳", "Thin case: ~4 g~. Not tested in rain.", "Thick case: ~9 g~. Tested in rain.", "Thin is lighter in this record.", "Thin is certainly waterproof.", "可比较质量。薄壳的防水效果没有记录。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-lecture", "给英文太空课堂设计能通过观察回答的追问", "101-8", "2/5/s", "甲站/乙站", "Station A: a light flashed for ~2 s~.", "Station B: it flashed for ~5 s~.", "Which flash lasted longer?", "Which light felt happier?", "问持续时间可以用两次记录回答，主观感受不能从这里读出。"],
    ["english.read-an-archaeology-speech-separate-findings-from-explanations", "从英语考古演讲中区分实物发现、解释与开放问题", "101-9", "3/7/pieces", "A 区/B 区", "We found ~three~ pieces here.", "We found ~seven~ there. Date unknown.", "Seven pieces in B", "B is certainly older", "数量是直接发现，年代还没确定。"],
    ["english.sh9-ideas-file-problem-inquiry-finding-and-impact-in-a-four-box-chart", "用纸面模拟稿完成问题、验证、发现和影响四栏", "101-10", "6/2/errors", "旧托盘/有标签", "Six sorting errors ~without labels~.", "Two ~with labels~. We kept the labels.", "Labels stayed after the test.", "Six errors with labels", "两种托盘的比较是检验，保留标签是后续决定。"],
    ["english.sh9-ideas-order-a-story-event-by-its-role-in-the-problem-and-proof", "按照问题、线索、检验和结果给英文故事排序", "101-11", "5/1/lost", "无夹/有夹", "Without a clip we lost ~five~ tags.", "Using a clip we lost ~one~.", "Four fewer were lost with a clip.", "The clip made no difference.", "用有夹和无夹对比检验想法，差四个。"]
  ].forEach(install);
  [
    ["english.beijing-three-upper-keep-two-colours-on-one-creature", "用 and 给同一只动物保留两种颜色", "102-0", "2", "二选一/两色都有/换颜色", "The cat is ~black~.", "The same cat is ~white~ too.", "It's black and white.", "It's black or white.", "and 保留同一只猫身上的两种颜色。"],
    ["english.pep-three-upper-friend-map", "把交友图里的两项行动合成一句英语介绍", "102-1", "1", "同一人/先后两人/互相否定", "Jo ~smiles~ at a new pupil.", "Jo ~says hello~.", "Jo smiles and says hello.", "Jo smiles and I say hello.", "两件事都是 Jo 做的，不能把第二项转给 I。"],
    ["english.pep-four-upper-original-additional-help", "用 also 补充另一种帮助家人的做法", "102-2", "3", "替换/转折/补充", "I wash dishes.", "I ~also~ feed our dog.", "I wash dishes and feed our dog.", "I only feed the dog.", "also 添加第二件事，only 删除了第一件事。"],
    ["english.pep4-community-read-also-as-adding-another-feature", "用 also 接着介绍设施并保留已说的信息", "102-3", "1", "同一所/两所学校/先后替换", "Our school has a gym.", "It ~also~ has a lab.", "It has a gym and a lab.", "The lab replaced the gym.", "两处设施同时属于同一所学校。"],
    ["english.beijing-five-upper-add-a-second-language-without-replacing-one", "读英语国情表时把 also 补充的语言留在同一行", "102-4", "2", "另一行/同一行/不确定", "Country A: People speak English.", "They ~also~ speak French.", "A: English and French", "B: French only", "They 仍指 A 这一行的居民，不切换国家。"],
    ["english.jieli5b-weekend-keep-two-recorded-actions-under-one-person-and-day", "把同一句并列的两件事留在同一人的同日栏", "102-5", "1", "同一日/分两日/二选一", "Lee played chess ~on Sunday~.", "He ~also~ read on Sunday.", "Lee did both on Sunday.", "He read on Saturday.", "动作不同，说的是同一个人和同一天。"],
    ["english.beijing-six-lower-account-for-all-animals-across-places", "用英语把分散在两处的同类动物说全", "102-6", "3", "同一地点/有无对立/分处相加", "Two ducks are ~here~.", "Three more ducks are ~over there~.", "Five ducks in all", "Three ducks in all", "两处各有不同的鸭子，总数为五。"],
    ["english.fltrp-wusi-six-upper-distinct-join", "用英语连接并列的个人信息并检查主语", "102-7", "2", "互换主语/共用主语/删去年龄", "I'm ~ten~.", "I'm ~from York~.", "I'm ten and I'm from York.", "I'm ten and she's from York.", "两项信息都用第一人称。"],
    ["english.fltrp-wusi-seven-lower-distinct-expand-example", "为英文技术变化短文区分举例与补充信息的句子", "102-8", "1", "再添一例/取消用途/比较时间", "The screen can show art.", "It can ~also~ host live talks.", "Art and live talks", "Art only", "后一句用 also 增加用途，不能只保留第一项。"],
    ["english.fltrp-wusi-seven-upper-distinct-add-another", "用 also 和 as well 给英文住宅介绍补充特点", "102-9", "1", "添加/替代/原因", "The house has a garden.", "It has a balcony ~as well~.", "A garden and a balcony", "A balcony instead of a garden", "as well 位于句末，和 also 一样补充信息。"],
    ["english.fltrp-wusi-nine-distinct-paired-features", "用 not only…but also 保留英语评价中的两项并列特征", "102-10", "2", "取其一/两项都要/先后改变", "The frame is ~not only~ light.", "It is ~also~ strong.", "It is light and strong.", "It is strong but not light.", "not only 并不否定 light。strong 是第二个并列特征。"],
    ["english.sflep-nine-upper-check-whether-a-new-local-service-adds-to-or-replaces-an-old-one", "用 in addition to 和 instead of 判断家乡服务是新增还是替换", "102-11", "3", "代替/二选一/保留再添", "We still have a bus.", "A train runs ~in addition to~ the bus.", "Both services run.", "The train replaced the bus.", "in addition to 留下原来的服务。表示替换才用 instead of。"]
  ].forEach(install);
  [
    ["english.yilin-seven-upper-distinct-money-saying", "为英语格言选择符合珍惜物品含义的情景", "103-0", "2", "work/Think before you buy.", "I bought ~every colour~.", "I checked ~what I needed~.", "Check my supplies before shopping.", "Buy more before checking.", "先确认已有物品，再决定要不要购买。"],
    ["english.fltrp-seven-upper-distinct-lesson-message", "用英语从课堂意外中提炼老师希望学生学到的道理", "103-1", "1", "page/Learn from a mistake.", "I ~checked why~ our model fell.", "I hid the broken model.", "Test the weak part next time.", "Hide the next error too.", "错误能提供改进线索，先找原因再尝试。"],
    ["english.fltrp-wusi-seven-upper-distinct-viewpoint-fable", "对照英文寓言中不同角色的观察结论找出共同偏差", "103-2", "2", "lens/One view may miss part of the story.", "I saw one side and ~knew it all~.", "I walked round to ~check both sides~.", "Compare two witnesses.", "Trust the first view only.", "检查多面可以避免凭局部下结论。"],
    ["english.she54-seven-upper-distinct-theme-versus-diary", "从英文日记的具体经历提炼可以迁移的主题", "103-3", "1", "plant/Small steps can build a habit.", "I read ~one page a day~.", "I put off reading every day.", "Practise one move each day.", "Wait for a perfect day.", "把每天读一页迁移到每天练一个动作。"],
    ["english.yilin-seven-lower-distinct-home-saying", "用英语家庭生活片段解释有关家的格言", "103-4", "2", "people/Home matters because of people.", "The hotel had ~large rooms~.", "Our tiny room was ~full of laughter~.", "Make time for a family meal.", "Only compare room sizes.", "共同的生活片段能体现对家的依恋。"],
    ["english.yilin-seven-upper-distinct-quote-learning", "结合英文学习格言选择有实际参与的例子", "103-5", "1", "sport/Try it for yourself.", "After the lesson I ~tried the turn~.", "I only ~watched~ the lesson.", "Fold a model after the demo.", "Watch without trying.", "示范之后亲手实践才体现参与。"],
    ["english.fltrp-eight-lower-distinct-goodwill-quote", "用英语助人小事解释关于善意的格言", "103-6", "2", "clock/Leave time for kindness.", "I ran past a lost visitor.", "I ~showed a new pupil around~ at lunch.", "Help a classmate find a room.", "Ignore a call for directions.", "给人留出时间可以落实为指路。"],
    ["english.fltrp-eight-upper-distinct-quote-view", "用英语相处格言回应同伴间的具体分歧", "103-7", "1", "people/Work together on a shared task.", "We ~carried the model together~.", "We argued and left it behind.", "Share the work on a display.", "Leave a teammate to do it all.", "共同搬运和分工完成展板都体现合作。"],
    ["english.fltrp-eight-upper-distinct-rule-order", "用英文格言解释一条共同约定怎样维持秩序", "103-8", "2", "clock/Agree on a rule before sharing.", "Everyone came at once.", "We ~booked time slots~ for the room.", "Make a turn list for the court.", "Let everyone take the same slot.", "共享资源可以约定轮换，减少冲突。"],
    ["english.kepu8-learner-choose-a-quoted-saying-for-its-specific-learning-claim", "根据英文引语分别支持诚实承认未知和持续向人学习", "103-9", "1", "book/Keep learning from others.", "Our teacher ~asked a pupil for help~.", "He said he ~knew everything~.", "Ask a teammate to explain.", "Pretend to know the answer.", "第一张有向别人求教的行动，遇到不会的事也应如实承认。"],
    ["english.yilin-eight-upper-distinct-learning-saying", "用英语学习情境解释格言中的比喻和启示", "103-10", "2", "lens/A question can open a door.", "I shut the book without asking.", "I asked why and ~started a test~.", "Ask why a shadow moves.", "Never check an idea.", "这里的门比喻探索的机会。"],
    ["english.fltrp-nine-upper-distinct-history-mirror", "借英语历史格言中的比喻说明学习往事的作用", "103-11", "1", "page/Use yesterday to improve tomorrow.", "We ~checked old errors~ before planning.", "We repeated the same mistake.", "Review the last trip before the next.", "Throw away the old notes unread.", "研究先前错误可以帮助改进后面的计划。"]
  ].forEach(install);
  [
    ["english.bnu8l-build-a-listening-follow-up-from-a-detail-the-speaker-just-shared", "把同伴刚提到的细节写进后续英语问题", "104-0", "2", "画的内容/门牌细节/完成日", "I drew a ~street map~ on Monday.", "I used signs to find each door.", "Which signs did you draw?", "Was it a map?", "已经知道是街道图，标志细节还没讲。"],
    ["english.fltrp-wusi-six-lower-distinct-retrace-item", "用英语找回失物时追问最后一次使用的地点", "104-1", "3", "丢的物品/颜色/最后地点", "I lost my ~red pen~.", "I still had it when I wrote a note.", "Where did you write the note?", "What colour was the pen?", "最后用笔的位置有助于缩小范围。"],
    ["english.fltrp-seven-lower-distinct-career-probe", "用英文追问把兴趣转成职业的过程", "104-2", "1", "入行经历/职业/童年兴趣", "I liked drawing as a child.", "Now I ~design shoes~.", "How did you get into design?", "Do you design shoes now?", "从兴趣到职业的过程还没有说。"],
    ["english.ask-a-career-interview-follow-up-from-the-answer", "根据英语职业访谈的回答提出具体开放式追问", "104-3", "2", "工作对象/解决办法/岗位", "I'm a vet. I work with cats.", "Some cats ~hide~ from me.", "How do you help a shy cat?", "Do you work with cats?", "用躲藏这个细节追问处理办法。"],
    ["english.kepu8-lower-separate-known-facts-and-open-questions", "据英语短讯提出材料尚未回答的具体问题", "104-4", "1", "集合地点/活动/时间", "The ~walk~ starts at ten.", "Bring your water bottle.", "Where will we meet?", "What time is the walk?", "活动和时间已有，地点是行动所需的空白。"],
    ["english.pep8-communicate-build-a-new-question-from-a-specific-detail-heard", "用对方已经说过的一个细节提出开放追问", "104-5", "2", "物件/制作过程/材料", "I made a ~lamp~.", "I used paper tubes.", "How did you join the tubes?", "What did you make?", "沿用已知的纸管细节，追问连接方法。"],
    ["english.sh8-heritage-ask-an-interview-question-that-checks-a-missing-preservation-record", "围绕报告尚缺的一条保护证据拟英文访谈追问", "104-6", "3", "行动/地点/成效证据", "We ~put signs~ near the nests.", "We hope this will help.", "What changed after that?", "Did you put up signs?", "愿望不能代表成效，询问实际变化才有用。"],
    ["english.yilin-eight-upper-distinct-school-email", "根据英文学校来信的活动细节提出未获解答的追问", "104-7", "2", "学校活动/参与方式/日期", "Our ~art fair~ is on Friday.", "Guests can join in.", "How can I take part?", "Is it on Friday?", "参与方式未写明，活动日期已经给出。"],
    ["english.choose-a-follow-up-that-asks-for-the-missing-kind-of-support", "用英语选择能补到所缺证据类型的采访追问", "104-8", "1", "人数/地点/时间", "The club met on Monday.", "We used ~Room 5~.", "How many members came?", "Which room did you use?", "要补数量证据，用 how many。"],
    ["english.fltrp-nine-upper-distinct-interview-missing", "用英语榜样访谈角色卡追问尚未获得的原话", "104-9", "3", "发言人/主题/准确原话", "Our coach ~encouraged us~.", "Her words helped me finish.", "What exactly did she say?", "Who encouraged you?", "知道教练给了鼓励，还不知道她说的原话。"],
    ["english.sh9-ideas-show-surprise-and-ask-a-follow-up-about-the-proposed-mechanism", "用英文表达惊讶并追问办法如何起作用", "104-10", "2", "物件/使用过程/目的", "This map ~helps readers~.", "They use it to find shelves.", "Really? How does it work?", "So it helps everyone, right?", "表达惊讶后追问机制，不能假定所有人都受益。"],
    ["english.use-a-real-english-exchange-to-resolve-an-information-gap", "抓住实际英语交流机会，问清缺少的信息", "104-11", "1", "归还时间/借用物/出借方", "The library lends ~board games~.", "We can borrow one today.", "When should we bring it back?", "What can we borrow?", "已知能借什么，安排使用还需要知道何时归还。"]
  ].forEach(install);
  [
    ["english.sh8-help-turn-volunteer-stories-into-a-public-brief-with-only-the-requested-fields", "把志愿故事改成公开英文招募时保留获准的任务信息", "105-0", "110", "任务/时间/家庭住址", "We need helpers ~on Friday~.", "Share the task and time ~only~.", "Publish the task and time.", "Add a home address.", "公开招募只需获准的任务和时间。"],
    ["english.profile-match-public-fields-to-situation", "把个人资料改写成可公开展示的英文卡片", "105-1", "101", "昵称/电话/绘画特长", "Sam chose a ~nickname~.", "Share the nickname and ~art skill~.", "Use the approved name and skill.", "Include the phone number too.", "同意使用昵称和能力并不涵盖电话。"],
    ["english.use-an-english-screen-rule-to-protect-personal-information", "读英语电脑室规则时区分要保存的作品与应保护的信息", "105-2", "010", "账号资料/作品/私信", "Save the ~poster~ for our teacher.", "The teacher requested the poster ~only~.", "Send the work to the teacher.", "Share all the files.", "目标文件是海报，接收人是老师。"],
    ["english.interpret-online-safety-notice-by-sender-and-sharing-scope", "核验英语转发请求的发送人后再确认公开范围", "105-3", "100", "活动日期/个人照片/聊天记录", "We checked ~who sent~ the request.", "Only the date is ~cleared for sharing~.", "Share the approved date only.", "Forward the entire chat.", "确认身份后仍要核对许可范围。"],
    ["english.kepu8-lower-match-public-computer-notices-to-moments", "按使用场景理解英语公共电脑隐私提示", "105-4", "001", "个人口令/私人便笺/作业标题", "This is a ~shared~ computer.", "Display the ~assignment title~ only.", "Remove private notes.", "Show the password.", "这次展示只需要作业标题，不应展示其他个人内容。"],
    ["english.match-an-english-online-rule-to-the-information-at-risk", "将英语网络守则与它要减少的信息风险配对", "105-5", "010", "真实住址/小组编号/姓名全称", "Use a ~team number~ on this chart.", "Keep names and addresses ~private~.", "Use the team number.", "Write a full home address.", "编号足以区分小组。"],
    ["english.pep8-communicate-switch-to-a-shared-topic-without-pressing-for-private-details", "读出个人话题边界并转到双方可参与的英语话题", "105-6", "001", "家庭经历/个人日记/共同爱好", "I prefer ~not to discuss~ my family.", "Let's talk about ~our shared hobby~.", "Ask about the hobby.", "Ask for more family details.", "尊重对方明确划出的范围。"],
    ["english.sflep-eight-lower-mark-added-privacy-reasons-and-a-conclusion-in-an-essay", "用英文过渡词区分保护个人信息的补充理由与结论", "105-7", "110", "盘点必要性/询问许可/公开私信", "Check what is ~needed~. Also ask first.", "~Therefore~, don't post private messages.", "Keep both checks in the plan.", "Publish private messages.", "also 增加第二项检查，therefore 引出结论。"],
    ["english.sh8-learn-by-doing-turn-english-week-planning-notes-into-only-confirmed-notice-fields", "从英语周筹备提纲里挑出已确认且可公开的公告字段", "105-8", "101", "已定日期/待定嘉宾/批准主题", "The date and topic are ~approved~.", "The guest is ~not confirmed~ yet.", "List the date and topic.", "Announce the guest too.", "未确认的嘉宾不能写成已定事项。"],
    ["english.share-an-anonymous-classroom-problem-without-removing-its-actionable-detail", "用英语匿名转述班级烦恼并保留有助于解决的限制", "105-9", "011", "同学姓名/时间冲突/可用时段", "Report a ~clash~ without names.", "Give ~available times~ too.", "Describe times without names.", "Name the pupil in public.", "匿名转述仍保留与解决问题直接相关的时段。"],
    ["english.publish-a-school-memory-with-permission-and-a-source", "为班级纪念册选择有许可、可核对的素材", "105-10", "010", "未许可照片/已授权插图/未核实传言", "Only the drawing has ~permission~.", "We ~checked~ its source.", "Use the drawing.", "Include a rumour too.", "授权与来源核实要同时满足。"]
  ].forEach(install);
  [
    ["english.match-can-and-cannot-to-a-performance", "辨认同一人会做和不会做的事", "106-0", "10/01", "Ann/Lee/游泳/滑冰", "I ~can swim~. I can't skate.", "I can't swim. I ~can skate~.", "Ann can swim but can't skate.", "Ann can do both.", "Ann 这一行有肯定和否定，不能合成都会。"],
    ["english.beijing-three-upper-fill-the-missing-part-in-a-school-duet", "根据 I can 介绍给校园节目补一位搭档", "106-1", "10/01", "Pia/Tia/唱歌/弹琴", "I can sing, ~not play the piano~.", "I can play but ~can't sing~.", "Pia sings. Tia plays.", "Tia sings. Pia plays.", "节目需要两位伙伴，把每项本领与人配准。"],
    ["english.justify-a-talent-with-a-demonstrated-action", "用观察到的动作说明一个人擅长什么", "106-2", "12/01", "Jo/Kit/画画/跳舞", "I can ~draw~. Here's my sketch.", "I dance but ~can't draw~.", "Jo showed a drawing skill.", "Jo cannot dance.", "画画有作品支持，没有交代 Jo 的舞蹈能力。"],
    ["english.pep-four-upper-original-two-roles", "从英语故事的两幅图读出同一人的两种本领", "106-3", "11/20", "Bo/Yu/跑步/跳跃", "I can ~run and jump~.", "I can't jump.", "Bo can do both.", "Yu can do both.", "同一人的两个肯定要一起保留。"],
    ["english.assign-an-english-team-role-from-confirmed-abilities", "用英语把已确认的能力安排到合作任务", "106-4", "12/01", "Lin/Amy/做海报/周五有空", "I can ~make posters~.", "I'm free Friday but can't make posters.", "Check Lin's time first.", "Lin is free on Friday.", "有本领和有时间要分别确认。"],
    ["english.pep-five-upper-original-robot-limits", "读清机器人清单中 can’t 的限制", "106-5", "10/11", "Bot/Jo/折衣/装袋", "I fold clothes. I ~can't bag~ them.", "I ~can do both~.", "Jo can pack the clothes.", "Bot can pack the clothes.", "机器人会折衣，但重复折衣不能完成装袋。"],
    ["english.pep-five-upper-original-team-other-role", "用另一项本领参与同一个团队", "106-6", "01/10", "Sam/Mia/表演/画海报", "I can't act but I can ~draw posters~.", "I can act, ~not draw~.", "Sam can help with posters.", "Sam cannot help at all.", "不会表演也能通过海报参与。"],
    ["english.beijing-six-upper-choose-a-robot-by-its-stated-function", "按英语机器人说明中的具体本领分配任务", "106-7", "12/01", "Bot A/Bot B/拿书/开门", "I can ~carry books~.", "I can open doors, ~not carry books~.", "Only B confirms door opening.", "Both confirm door opening.", "没有说明 A 能否开门，不得自行补成可以。"],
    ["english.fltrp-wusi-six-upper-distinct-skill-chart", "从英文能力表逐项核对两个人都能做的活动", "106-8", "11/01", "Sue/Tom/网球/跑步", "I can play tennis and run.", "I can run but ~can't play tennis~.", "Both can run.", "Both can play tennis.", "找共有活动要从上到下核对一整列。"],
    ["english.pep-seven-upper-distinct-able-action", "从小学动作词回顾中选择与社团要求匹配的本领", "106-9", "10/01", "Ann/Vic/跑步/唱歌", "I can run but can't sing.", "I can sing but ~can't run~.", "Ann runs. Vic sings.", "Vic runs. Ann sings.", "分别按运动队和合唱团的要求找人。"],
    ["english.pep-seven-upper-distinct-club-conflict", "根据英语社团问答区分能力和能否到场", "106-10", "11/10", "Ray/Jo/打鼓/周五有空", "I can drum. ~Friday works~.", "I can drum but ~only on Tuesday~.", "Ray can come on Friday.", "Jo can come on Friday.", "两人都会打鼓，周五能到的是 Ray。"]
  ].forEach(install);
  [
    ["english.noun-substitute-one-or-ones-keeps-the-antecedent", "用 one 或 ones 替代已明确的可数名词", "107-0", "2", "one clip/clips/a pen", "These ~clips~ are thick.", "I need thin ___.", "ones", "one", "要替代复数 clips，用 ones。"],
    ["english.ljpep-eight-upper-distinct-pronoun-number", "根据英语告诫对象的人数选择相应的第二人称反身代词", "107-1", "3", "说话人/一位听者/两位听者", "Jo and Lin, please take care.", "Look after ___.", "yourselves", "yourself", "Jo 和 Lin 都是被提醒的对象，第二人称复数用 yourselves。"],
    ["english.reflexive-pronoun-tracks-same-person-or-emphasis", "用反身代词判断动作回到谁或由谁亲自完成", "107-2", "1", "Jo/同学/老师", "Jo taught ~herself~ to draw.", "Jo taught ___ to draw.", "herself", "himself", "教的人和学的人都是 Jo，herself 回指她本人。"],
    ["english.pep-four-upper-original-help-each-other", "读懂 each other 表示彼此帮助", "107-3", "3", "只向左/只向右/双向", "Jo helps Lin. ~Lin helps Jo~.", "They help ___.", "each other", "themselves", "第二个动作方向相反，合在一起表达彼此帮助。"],
    ["english.yilin-seven-upper-distinct-wordlist-family", "利用英文词表里的反身代词例项判断动作对象", "107-4", "1", "我本人/收卡片者/卡片", "I made the card ~on my own~.", "I made the card ___.", "myself", "itself", "myself 强调制作者是我本人，卡片是制作对象。"],
    ["english.fltrp-eight-lower-distinct-ones-reference", "在英语职业问句中核对 ones 代替的复数名词", "107-5", "2", "职业/工具/地点", "I need two ~tools~. These are old.", "I prefer the new ___.", "ones", "one", "这里替代的是两件工具，复数名词对应 ones。"],
    ["english.pep8-check-who-did-a-task-without-help", "用 by 加反身代词说明谁独立完成了任务", "107-6", "2", "一人/我们两人/旁观者", "Mao and I made it ~without help~.", "We made it by ___.", "ourselves", "myself", "以共同完成的两人作主语，用 by ourselves。"],
    ["english.sflep-eight-upper-shift-reflexive-pronouns-when-retelling", "转述英语自述时让反身代词随说话人视角和人数改变", "107-7", "3", "现在的听者/转述者/Ann 本人", "Ann said, “I made it ~myself~.”", "She made it ___.", "herself", "myself", "转述后主语是 she，反身代词仍指 Ann。"],
    ["english.yilin-eight-upper-distinct-reflexive-object", "用英语反身代词区分复数听者和单数听者", "107-8", "1", "一个听者/几个听者/说话人", "This is ~for you alone~, Bo.", "Help ___, Bo.", "yourself", "yourselves", "只对 Bo 一人说，用单数 yourself。"],
    ["english.yilin-eight-upper-distinct-teach-self", "读懂英语人物故事中用 by 表示自学方式的结构", "107-9", "2", "学习内容/学习办法/时间", "He learnt to draw ~by copying shapes~.", "He learnt by ___ simple shapes.", "copying", "copy", "画画是学习内容，by 后用动名词说明办法。"]
  ].forEach(install);
  [
    ["english.could-subject-distinguish-request-from-permission", "根据主语识别 could 请求他人还是询问许可", "108-0", "11", "Ann/Ben", "Could ~you~ close the door, please?", "Sure. I'll do it.", "Ben will close it.", "Ann asks to close it herself.", "Could you 在此请听者行动。"],
    ["english.ask-to-use-a-room-as-a-guest", "做客时用英语请求使用洗手间", "108-1", "00", "Lee/Mia", "Can ~I~ use the bathroom?", "Of course. It's upstairs.", "Lee has permission.", "Lee only asked where it was.", "问的是能否使用，答复既许可也说明位置。"],
    ["english.beijing-four-lower-ask-for-a-turn-before-trying-a-club-activity", "用 May I have a try 争取一次体验并等对方答复", "108-2", "00", "Sam/Pia", "May ~I~ have a try?", "Please wait for the next round.", "Wait for the next round.", "Start immediately.", "问过不代表现在获准。答复明确要等。"],
    ["english.beijing-four-lower-interpret-an-indirect-no-and-its-safety-reason", "从许可问答中读懂 I’m afraid not 和紧跟的理由", "108-3", "00", "Bo/Kit", "May ~I~ take this book?", "I'm afraid ~not~. It's in use.", "Bo needs to wait.", "Bo can take it now.", "I'm afraid not 是委婉拒绝，接着解释原因。"],
    ["english.pep-four-lower-original-can-or-dont", "分清允许做和请别做的课堂动作", "108-4", "00", "Kim/Ira", "Can ~I~ read here?", "Yes. Please ~don't talk~.", "Read quietly.", "Talking is allowed too.", "允许阅读和要求不讲话须同时保留。"],
    ["english.pep-four-lower-original-room-permission", "从课堂问答确认许可适用的地点", "108-5", "00", "Jo/Max", "May ~I~ eat in this room?", "Only ~outside~ this room.", "Jo can eat outside.", "Jo can eat anywhere.", "许可有地点限制，不能扩大到室内。"],
    ["english.confirm-when-to-open-a-gift-in-english", "用礼貌英语确认是否现在打开礼物", "108-6", "00", "Mia/Lee", "May ~I~ open the gift now?", "Yes, go ahead.", "Mia can open it now.", "Lee must open it.", "收礼人提问，收到同意以后可以打开。"],
    ["english.jieli5a-rev2-tell-a-request-for-permission-from-a-question-about-ability", "用提问情境区分请求许可和询问能力", "108-7", "12", "Lin/Sue", "Can ~you~ swim? It's a skills survey.", "Yes. I learnt last year.", "Sue can swim.", "Lin wants Sue to swim now.", "调查技能时问题关注能力，回答提供学习经历。"],
    ["english.can-and-may-distinguish-request-offer-and-permission", "按说话角色理解 Can you、May I 的请求和提议", "108-8", "03", "Kai/Fay", "May ~I~ carry your bag for you?", "Thanks. That would help.", "Kai offers to carry the bag.", "Fay offers to carry Kai's bag.", "for you 和对方的回应表明是主动提出帮助。"],
    ["english.pep-seven-lower-distinct-modal-purpose", "根据英语问话的对象和场景辨认请求和能力", "108-9", "11", "Tom/Ada", "Can ~you~ pass me the map, please?", "Here you are.", "Tom wants Ada to pass the map.", "Tom is testing Ada's skills.", "礼貌词、眼前的物品与递交动作共同支持请求的解读。"]
  ].forEach(install);
  [
    ["english.jieli5b-lex-keep-play-chess-play-the-piano-and-play-with-in-the-right-collocation", "按棋类、乐器和玩耍对象选择 play 短语", "109-0", "2", "play the/play/play with", "chess/下国际象棋", "I ___ piano in our club.", "play the", "play with", "棋类前一般不加冠词。这里演奏钢琴用 play the piano。"],
    ["english.jieli5a-weekend-match-activity-verbs-to-their-literal-objects", "从活动清单选与对象搭配的 play、read、listen 或 watch", "109-1", "1", "listen to/watch/read", "music/听音乐", "I ___ a storybook.", "read", "listen", "listen to 后接听的内容，读故事书用 read。"],
    ["english.jieli5b-combined-go-camping-go-running-and-ride-bikes", "按照纸面活动图辨 go camping、go running、ride bikes", "109-2", "3", "ride/play/go", "camping/去露营", "We ___ bikes in the park.", "ride", "go", "go camping 对应露营，ride bikes 对应骑车。"],
    ["english.jieli5b-hobby-repair-a-label-with-the-correct-hobby-phrase-and-its-object", "修正爱好图签时保留动词和动作对象", "109-3", "2", "read/draw/ride", "pictures/画图", "I also ___ comics for fun.", "read", "ride", "画图用 draw pictures，读漫画用 read comics。"],
    ["english.jieli5b-lex-use-go-to-the-cinema-and-go-shopping-for-separate-purpose-fields", "将观影去向与采购目的配给各自的 go 短语", "109-4", "1", "go to the/go on a/go", "cinema/去电影院", "We ___ for food on Saturdays.", "go shopping", "go swimming", "go to the cinema 表目的地，go shopping 表活动。"],
    ["english.pep5b11-season-p18", "为季节活动清单选取合适的动宾词组", "109-5", "3", "make/read/fly", "a kite/放风筝", "In winter we ___ a snowman.", "make", "fly", "make a kite 是做风筝，本题要求放飞。雪人用 make。"],
    ["english.pep5b11-sports-p10", "按活动对象选用运动和作业搭配", "109-6", "1", "play/do/go", "tennis/打网球", "After school I ___ my homework.", "do", "play", "球类用 play，做作业用 do。"],
    ["english.fj6b-word-p75", "给校园和日常活动图选择词组", "109-7", "2", "write/read/ride", "a book/读书", "Then I ___ my name.", "write", "ride", "read a book 是阅读，write my name 是写名字。"],
    ["english.fltrp-wusi-six-lower-distinct-sport-verbs", "用英文运动搭配区分球类、体操和游泳", "109-8", "3", "go/do/play", "basketball/打篮球", "I do gymnastics and ___ swimming.", "go", "play", "体操常用 do，游泳常用 go swimming。"],
    ["english.pep-seven-upper-distinct-join-play", "用英语词表里的动词搭配区别加入和演奏", "109-9", "2", "play/join/watch", "a band/加入乐队", "I ___ the guitar there.", "play", "join", "参加乐队用 join，演奏具体乐器用 play。"]
  ].forEach(install);
  [
    ["english.fltrp-seven-lower-distinct-dual-reference", "根据英语两者选择的范围区分 both、either 和 neither", "110-0", "or", "the bus/the train", "Take ~either~ route. Choose one.", "How many choices will you take?", "One of the two", "Both together", "either 在这个要求下允许任选一个。"],
    ["english.recover-both-alternative-or-neither-from-paired-connectors", "用英语成对连词区分两项都成立、二选一和两项都排除", "110-1", "00", "Plan A/Plan B", "~Neither~ A ~nor~ B is ready.", "Select all the plans ready for use.", "No plan is ready.", "Both plans are ready.", "neither 和 nor 同时排除两项。"],
    ["english.friend-profile-both-only-compare", "用 both 和 only 准确说明两位同伴的共同点与差异", "110-2", "10", "Mei/Ivo", "~Only Mei~ can dive. Both can swim.", "Select the divers.", "Only Mei dives.", "Both dive.", "两人共同点是游泳。潜水只属于 Mei。"],
    ["english.pep-five-upper-original-different-shared", "用 both 介绍两位朋友的共同点", "110-3", "11", "Kit/Lin", "Kit likes art. Lin likes art ~too~.", "Select all who like art.", "Both like art.", "Only Kit likes art.", "两人都明确喜欢才可写 both。"],
    ["english.beijing-six-lower-restrict-both-before-a-but-clause", "读英语校园介绍时限定 both 的两个对象并接住 but 后的例外", "110-4", "01", "Hall A/Hall B", "Both are open, ~but only B~ has seats.", "Select the hall with seats.", "Only B has seats.", "Both have seats.", "both 仅说明都开放，but 后限制座位情况。"],
    ["english.beijing-six-lower-interpret-both-sides-and-count-sheets", "读懂 print on both sides 并核对页数和用纸张数", "110-5", "11", "Front/Back", "Print on ~both sides~ of one sheet.", "One page on each side. How many pages?", "Two pages on one sheet", "Two sheets", "正反两面都用，一张纸可放两页。"],
    ["english.fltrp-eight-upper-distinct-two-options", "辨认英语讨论开头并列的两个相反选择", "110-6", "or", "keep it/change it", "~Either~ keep it ~or~ change it. Pick one.", "How are the options related?", "They are alternatives.", "We must do both.", "开场列出相反意见供选，不能合在一起做。"],
    ["english.bnu-nine-upper-check-the-count-after-both-and-each", "根据英语艺术活动中的 both 与 each 核对参与对象和每人份数", "110-7", "11", "Ana/Lee", "~Both~ join. They ~each~ need two cards.", "Select all who join. How many cards?", "Four cards", "Two cards", "两人都参加，每人两张，合计四张。"],
    ["english.yilin-nine-upper-distinct-connector-subject-agreement", "看英语成对连词后靠近谓语的主语", "110-8", "00", "pupils/teacher", "~Neither~ the pupils nor the teacher is in.", "Select those present. Check the verb.", "is", "are", "两方都不在。按本句就近规则，紧邻谓语的是 teacher。"]
  ].forEach(install);
  [
    ["english.form-a-yes-or-no-question-about-an-action-in-progress", "用现在进行时的一般疑问句和短答核对眼前行动", "111-0", "Is/Does", "Mia/drawing/now", "Mia ~is drawing~ now.", "核实正在做的事。", "Yes, she is.", "Yes, she does.", "进行时把 is 提到句首，简答也用 is。"],
    ["english.yilin-seven-upper-distinct-class-be", "用英语 be 的一般疑问句核对新同学身份", "111-1", "Are/Is", "they/new/here", "Both pupils ~are new~ here.", "核实两个人的身份。", "Yes, they are.", "Yes, he is.", "they 主语是复数。"],
    ["english.fltrp-wusi-six-upper-distinct-polar", "把英文校园能力陈述改成一般疑问句并作简答", "111-2", "Can/Do", "they/swim/-", "Both children ~can swim~.", "询问游泳能力。", "Yes, they can.", "Yes, they do.", "can 提前，后接原形 swim。简答保留 can。"],
    ["english.do-does-question-auxiliary", "用 do 或 does 构成一般现在时问句", "111-3", "Does/Do", "Jo/read/at night", "Jo ~reads~ at night.", "核实单人习惯。", "Yes, she does.", "Yes, she is.", "用 Does 构成问句后，reads 还原成 read。"],
    ["english.jieli5a-fruit-complete-dialogue-with-reference-and-positive-or-negative-evidence", "用给定配料记录检查 Yes/No 和被问对象", "111-4", "Does/Is", "it/contain/milk", "This cake contains ~no milk~.", "核对蛋糕是否含奶。", "No, it doesn't.", "Yes, it does.", "记录明确不含牛奶，Does 问句需要 doesn't 作否定简答。"],
    ["english.jieli5a-life-complete-a-current-classroom-check-from-the-evidence-given", "按眼前记录回答课堂活动及服饰的核对题", "111-5", "Is/Do", "Lin/wearing/a hat", "Lin ~isn't wearing~ a hat.", "核实眼前穿戴。", "No, he isn't.", "Yes, he is.", "问的是戴帽子这件事，原来是否定。"],
    ["english.jieli5a-rev-form-a-do-question-for-the-player-who-will-answer", "从指定同伴与给定活动选择完整的 do 问句", "111-6", "Do/Does", "Ann and Jo/play/chess", "Ann and Jo ~play chess~.", "同时询问两个人。", "Yes, they do.", "Yes, she does.", "两个同伴一起作主语，用 Do 和 they。"],
    ["english.pep-seven-upper-distinct-answer-helper", "让英语简短回答的助动词和问句对应", "111-7", "Did/Do", "you/visit/the park", "I ~didn't visit~ the park.", "询问过去的一次出行。", "No, I didn't.", "No, I don't.", "问句和简答都要保留过去时。"],
    ["english.pep-seven-upper-distinct-verb-function", "分辨英语句中表示动作和帮助构成问句的 do", "111-8", "Do/Are", "you/do/your homework here", "I ~do~ my homework here.", "区分两处 do 的作用。", "Yes, I do.", "Yes, I am.", "句首 Do 是助动词，you 后面的 do 表示做作业。"]
  ].forEach(install);
  [
    ["english.zero-and-first-conditional-choose-general-or-future-outcome", "用零条件句与第一条件句区分常规结果和未来安排", "112-0", "1", "按下按钮/灯亮", "If I press this button,", "the light ___ ~every time~.", "comes on", "came on once", "every time 说明常规结果，两边都用一般现在时。"],
    ["english.conditional-first-outcome", "用真实条件句表达未来可能性", "112-1", "2", "明天晴/去散步", "If it ___ ~tomorrow~,", "we'll go for a walk.", "is sunny", "will be sunny", "真实未来条件通常用一般现在时，主句可用 will。"],
    ["english.second-conditional-hypothesis", "用第二条件句设想与现实有距离的结果", "112-2", "3", "有翅膀/飞到海上", "If I had wings,", "I ___ over the sea.", "would fly", "would flew", "这是想象。would 后跟动词原形。"],
    ["english.fltrp-eight-upper-distinct-lasting-condition", "用 as long as 表达英语鼓励话语的成立条件", "112-3", "4", "愿意练习/提供帮助", "~As long as~ you want to practise,", "I ___ you.", "will help", "helped yesterday", "鼓励中的帮助有一个前提，as long as 引出它。"],
    ["english.if-routine-versus-single-future-action", "用 if 区分反复适用的规则与一次未来行动", "112-4", "2", "周五下雨/改到室内", "If it rains ~this Friday~,", "we ___ indoors.", "will meet", "met yesterday", "指这一次未来活动，主句报告安排。"],
    ["english.pep8-communicate-detect-a-condition-chain-that-skips-a-step", "核对英语条件接龙的下一环是否有承接或缺了一步", "112-5", "2", "选好颜色/制作标签", "If we choose a colour,", "we ___ a label next.", "will make", "made last year", "选颜色承接上一步，做标签引出下一步。"],
    ["english.pep8-communicate-distinguish-an-if-suggestion-from-a-speaker-promise", "从条件句区分建议对方行动和说话人作出的承诺", "112-6", "4", "来信/我回复", "If you write to me,", "I ___ within two days.", "will reply", "replied yesterday", "承诺回复的是 I，前提是收到来信。"],
    ["english.pep8-communicate-move-an-if-clause-without-changing-what-it-controls", "移动 if 分句时保留它限制的行动", "112-7", "4", "需要地图/附地图", "I'll send the time. ~If~ you need a map,", "I'll send ___ too.", "the map", "the time only", "if 只限制是否附地图，发送活动时间已独立说明。"],
    ["english.sflep-nine-lower-keep-a-poems-imagined-condition-in-a-rewrite", "改写英语假想诗时让 would 后的变化回应 if 提出的设定", "112-8", "3", "成为小船/过河", "~If~ I were a little boat,", "I would ___ the river.", "cross", "crossed", "假想设定与结果对应，would 后用原形。"]
  ].forEach(install);
  [
    ["english.fltrp-wusi-nine-distinct-travel-relative", "按英文旅游名词所指选择引导定语从句的关系代词", "113-0", "2:主语", "the guide/the hotel", "We stayed near a lake. Find ~a place~.", "___ stands by the lake", "which", "who", "从句说明旅馆的位置，which 指物，作 stands 的主语。"],
    ["english.fltrp-nine-upper-distinct-hero-relative", "用英语定语从句说明自己敬佩的是哪一类人", "113-1", "1:主语", "nurses/hospitals", "I admire ~people~ for their care.", "___ listen to patients", "who", "who they", "who 已经作 listen 的主语，不再另加 they。"],
    ["english.fltrp-nine-upper-distinct-nature-relative", "用英语关系从句限定受某项自然变化影响的对象", "113-2", "2:主语", "the birds/the ponds", "Only the ~water areas~ were restored.", "___ were restored", "that", "who", "限定被恢复的池塘，that 代替 ponds。"],
    ["english.relative-pronoun-role-and-omission-in-defining-clause", "用关系词在限制性定语从句中判断何时可以省略关系词", "113-3", "1:宾语", "the book/the author", "I read ~a book~ yesterday.", "___ I read yesterday", "省略", "what", "I 是从句主语，先行词作 read 的宾语，本限制性从句可省略关系代词。"],
    ["english.sflep-nine-lower-identify-a-past-actor-by-a-present-clue", "用英语 who 从句把现在的识人线索和过去的行动连到同一个人", "113-4", "1:主语", "the boy/the bag", "A pupil ~found the bag~ yesterday.", "___ found it yesterday", "who", "省略", "动作的执行者是男孩。关系词在从句中作主语，不能省去。"],
    ["english.sh9-twain-attach-a-relative-clause-to-the-right-noun-and-read-its-restriction", "用英语定语从句找修饰对象并限定所指群体", "113-5", "2:主语", "the bikes/the riders", "Only some people ~wore hats~.", "___ wore hats", "who", "which", "从句只圈出戴帽子的骑车人。"],
    ["english.sh9-twain-build-a-character-guessing-clue-from-two-relative-clause-details", "用英语定语从句合成可排除相近角色的猜人线索", "113-6", "1:主语", "the painter/the runner", "One makes pictures. The other runs.", "___ paints maps", "who", "who she", "绘图动作排除跑步者。who 前指画画的人。"],
    ["english.shanghai-wusi-nine-upper-distinct-relative", "用英文定语从句锁定某位工匠或某件作品", "113-7", "2:宾语", "the potter/the cup", "A potter ~made~ this object.", "___ the potter made", "which", "who", "the potter 是从句主语，杯子是动作对象。"],
    ["english.yilin-nine-upper-distinct-gallery-relative-subject", "用限制性定语从句分清画中人物与创作者", "113-8", "1:主语", "the artist/the child", "A child is in the picture. Find its ~maker~.", "___ painted the child", "who", "which", "画中的孩子是动作对象，创作者才是执行者。"]
  ].forEach(install);
  [
    ["english.beijing-three-upper-match-teacher-and-part-of-day", "按上下午和老师名签选英语问候", "114-0", "10", "Ms Li/Mr Wu", "It's ~9 am~. Greet the new teacher.", "His badge says ~Mr Wu~.", "Good morning, Mr Wu.", "Good afternoon, Ms Li.", "9 am 在上午，称呼跟着名签读。"],
    ["english.pep-three-lower-distinct-neighbours", "读英文邻里介绍时把人物称呼和身份对上", "114-1", "02", "Mrs Lu/May", "Meet my neighbour and her daughter May.", "Greet ~May's mother~.", "Hello, Mrs Lu.", "Hi, May.", "要问候的是母亲，不是女儿。"],
    ["english.pep-three-upper-names", "按师生英语名签找完整称呼", "114-2", "11", "Mia Zhang/Ms Lin", "It's ~2 pm~ in class.", "Greet the teacher, ~Ms Lin~.", "Good afternoon, Ms Lin.", "Good morning, Mia.", "下午用 Good afternoon，教师姓名按名签。"],
    ["english.pep-three-upper-opening", "按英文交友主题找开场白", "114-3", "02", "Kim/Bo", "~Kim~ likes drawing. Bo likes chess.", "Start a chat about art.", "Hi, Kim. What do you draw?", "Bo, shall we play chess?", "围绕绘画选对象和开场问题。"],
    ["english.choose-the-host-or-visitor-line-at-an-arrival-gate", "按接站人和来客的身份接续英语问候", "114-4", "11", "Lin/Amy", "Lin meets ~Amy~ at the station at 3 pm.", "Help Lin greet the visitor.", "Welcome, Amy!", "Welcome, Lin!", "从接站人 Lin 的视角欢迎来客。"],
    ["english.pep5b11-birthday-p41", "根据生日对话确定祝福对象", "114-5", "02", "Nia/Tim", "It's ~Nia's~ birthday. Tim has a card.", "Help Tim speak to the birthday girl.", "Happy birthday, Nia!", "Happy birthday, Tim!", "祝福送给过生日的 Nia。"],
    ["english.pep-seven-upper-distinct-title-surname", "从英文自我更正中选准教师称呼", "114-6", "10", "Ms Li/Ms Lin", "It's 8 am. I'm Ms Li. Sorry, ~Ms Lin~.", "Use my ~corrected~ name.", "Good morning, Ms Lin.", "Good morning, Ms Li.", "以后面明确更正的称呼为准。"],
    ["english.yilin-seven-upper-distinct-familiar-name", "用英文姓名表辨认正式名字与日常称呼", "114-7", "12", "Alex King/Alexander King", "I use Alex with friends.", "Use my ~full name~ on the badge.", "Alexander King", "King Alex", "Alexander 是正式名，King 为姓。日常称呼 Alex 不适用这张名签。"],
    ["english.yilin-seven-upper-distinct-school-greetings", "在英文校园初遇时分清称呼与时间问候", "114-8", "00", "Ada/Max", "At 10 am, ~Ada~ asks Max his name.", "Answer as Max and greet Ada.", "I'm Max. Good morning, Ada.", "I'm Ada. Good evening, Max.", "回答者是 Max，招呼的是 Ada，上午用 morning。"]
  ].forEach(install);
  [
    ["english.notice-scan-action-details", "按目的定位英语活动信息", "115-0", "2", "When/Where/Bring", "Saturday/In the main hall/One pencil", "只想知道活动地点。", "The main hall", "Saturday", "Where 问地点，不能把时间当地点。"],
    ["english.fltrp-wusi-six-lower-distinct-sports-faq", "依据英语运动常见问题定位器材与人数信息", "115-1", "3", "Place/Gear/Team", "School field/A soft ball/Four players", "每队有几个人？", "Four players", "One ball", "器材和人数属于不同栏目。"],
    ["english.she54-six-upper-distinct-scan-for-duties", "扫读英语家庭记录时找准每项家务的执行者", "115-2", "1", "Ada/Tim/Mo", "Does the dishes/Feeds the cat/Waters the plants", "谁洗碗？", "Ada", "Mo", "家务动作要与同一行的人名配对。"],
    ["english.fltrp-wusi-eight-upper-distinct-faq-route", "根据英文常见问题的提问重点定位答复", "115-3", "2", "Hours/Cost/Booking", "Ten to four/Free for pupils/Book online", "How much do pupils pay?", "Nothing.", "Ten.", "Free 表示免费，ten 是时间栏里的数字。"],
    ["english.she54-eight-upper-distinct-margin-note-purpose", "区分英语页边批注中的情节概括、个人感受与生活联想", "115-4", "3", "甲/乙/丙", "She found her way./I was glad./It reminds me of my trip.", "哪一条旁注联系了自己的生活？", "My own trip", "Finding the way", "reminds me of 把阅读内容和自身经历相连。"],
    ["english.choose-skimming-scanning-or-close-reading-to-answer-a-goal", "按英语阅读目标选择略读、寻读和细读", "115-5", "2", "略读/寻读/细读", "Get the main idea./Find a date quickly./Check every reason.", "想尽快找到开幕的具体日期。", "Scan for the date.", "Check every reason.", "目标是一个明确日期，可用寻读。"],
    ["english.return-attention-to-the-target-detail", "英语信息较多时，把注意力拉回题目要找的内容", "115-6", "1", "Bus/Cost/Food", "Leaves at seven/Two coins/Bread and milk", "只记录校车出发时间。", "Seven", "Two", "先锁定校车一栏，费用不能填入时间。"],
    ["english.shanghai-wusi-nine-upper-distinct-annotation", "按英文阅读批注的目的选择标记与简短旁注", "115-7", "3", "情节/感受/问题", "He left the team./I was surprised./Why did he leave?", "哪条旁注留下一个待核实的问题？", "Why did he leave?", "He left the team.", "疑问句保留了尚待找证据的原因。"],
    ["english.she54-nine-lower-directory-scan", "按服务类型和时间快速查找英文目录中的条目", "115-8", "2", "8 am/9 am/10 am", "Breakfast/Lost and found/Tour begins", "什么时候可以去失物招领？", "9 am", "10 am", "先找到服务类型，再沿同一行查时间。"]
  ].forEach(install);
  [
    ["english.fltrp-wusi-nine-distinct-two-sided-change", "从英文短议论中把同一种生活变化的利弊配对", "116-0", "2", "Loneliness/Time", "I sometimes ~feel alone~ at home.", "Working at home ~saves travel time~.", "Less travel, but some loneliness", "More travel, no loneliness", "同一变化可同时节省通勤时间并带来孤独感。"],
    ["english.she54-six-lower-distinct-polar-view", "读英文旅行讨论时把收获、代价和建议分开", "116-1", "1", "Learning/Noise", "We ~learn~ by watching birds.", "Large groups ~may disturb~ them.", "Learn in small, quiet groups.", "All visitors are always noisy.", "安静的小组观察能同时考虑学习与噪声，并未说所有人都吵。"],
    ["english.fltrp-eight-lower-distinct-career-report", "把英语职业报告的挑战与回报写进同一段", "116-2", "2", "Hours/Helping", "I often ~work late~.", "Helping young readers ~feels good~.", "Long hours, but rewarding work", "A short day with no rewards", "职业挑战与成就感都要保留。"],
    ["english.kepu8-lower-classify-net-examples-with-two-labels", "按英语材料中的对象和利弊两层标准归类", "116-3", "1", "Speed/Cost", "The fast train ~saves time~.", "Its tickets ~cost more~.", "Faster but more expensive", "Faster and cheaper", "对象始终是快车，第二项不能换成别的车的费用。"],
    ["english.sh8-heritage-distinguish-original-care-digital-access-and-what-remains-at-risk", "用英语分述原件养护、数字访问和仍存在的风险", "116-4", "2", "Care/Access", "Originals ~still need care~.", "Digital copies ~reach more readers~.", "Wider access, originals still need care", "Digital copies end all risks", "复制品扩大访问范围，原件养护仍有必要。"],
    ["english.she54-eight-upper-distinct-two-sided-record", "按英文历史材料同时整理交通改善和生活困境", "116-5", "1", "New railway/Rent", "The railway ~made trips easier~.", "Rents nearby ~rose~.", "Easier trips but higher rents", "Cheaper homes and slower trips", "同一时期出现的两种变化可以并列，原文没给出单一原因。"],
    ["english.fltrp-nine-upper-distinct-material-tradeoff", "把英文材料说明中的使用优点与废弃问题同时写进结论", "116-6", "2", "Waste/Weight", "The boxes leave ~more waste~.", "They are ~light to carry~.", "Light to carry, but more waste", "Light and waste-free", "使用方便和废弃问题分开判断。"],
    ["english.shanghai-wusi-nine-upper-distinct-skyline", "在英语建筑讨论中辨认同一类建筑的优点与局限", "116-7", "1", "Daylight/Heat", "Glass walls ~bring in daylight~.", "Rooms ~may get hot~.", "Bright rooms, possible heat", "Dark rooms, no heat risk", "may 表示风险，不能说所有房间必然过热。"],
    ["english.she54-nine-lower-exchange-vote", "在英文交流项目总结里分开利弊和班级投票结果", "116-8", "2", "Time/Friends", "The project ~took extra time~.", "We ~made new friends~.", "New friends but more time needed", "Everyone voted for it", "利弊不能代替投票统计，材料没有提供全班决定。"]
  ].forEach(install);
  [
    ["english.future-plan-time-and-confirmed-conditions", "用一般将来时说清旅行安排并标出尚待确认的一项", "117-0", "01", "车次/住宿", "Our train tickets are ~booked~.", "The hotel is ~not confirmed~.", "We'll take the train. Check the hotel.", "Everything is booked.", "车次已定，房间需要确认。"],
    ["english.fj6b-bye-p62", "读出翻纪念册后的联系计划", "117-1", "01", "写信/聚会", "We ~agreed to write~ after graduation.", "A reunion? ~No decision~ yet.", "We plan to write.", "We have fixed a reunion date.", "纪念册后的联络方式已定，聚会日期未定。"],
    ["english.fj6b-gift-p24", "用将来时说准备为家人做什么", "117-2", "01", "早餐/午餐", "I'm ~going to cook~ breakfast for Dad.", "I haven't decided about lunch.", "Breakfast is planned.", "Both meals are planned.", "计划只涉及早餐。"],
    ["english.jieli6a-turn-an-accepted-weekend-idea-into-a-going-to-report", "把同伴接受的周末建议改成 be going to 转述句", "117-3", "10", "游泳/公园", "Swimming? ~Maybe~ another time.", "We ~agreed~ on a walk in the park.", "We're going to the park.", "We're going swimming.", "公园建议得到接受，游泳仍未安排。"],
    ["english.fltrp-eight-lower-distinct-future-career", "读英语职业预测时分清替代旧工作和产生新需求", "117-4", "22", "原岗位/新任务", "Some jobs ~may~ disappear.", "New roles ~could~ appear.", "Both are predictions.", "Only jobs will disappear.", "两个变化都属于可能性，保留新增一面。"],
    ["english.fltrp-eight-upper-distinct-future-class", "写英语未来校园短文时给预测搭配个人评价", "117-5", "23", "未来课堂/我的看法", "I ~think~ classes will be smaller.", "I ~like~ that idea.", "A forecast and an opinion", "Two confirmed changes", "第一句预想未来，第二句表达个人评价。"],
    ["english.match-a-future-scene-drawing-to-the-prediction-its-visible-details-support", "比较未来图景的细节是否足以让同伴读出预测", "117-6", "21", "未来交通/开通日", "I expect ~electric buses~ in every town.", "The start date is ~unknown~.", "A prediction with no fixed date", "Service starts today.", "预测给出具体交通方式，但没有确定日期。"],
    ["english.fltrp-wusi-nine-distinct-future-clues", "依据英语对话中的票据与现场迹象辨别将来表达的用意", "117-7", "02", "自己的行程/天气", "My ticket says ~Friday~.", "Those clouds! It's ~going to rain~.", "A booked trip and a forecast", "Both are reservations.", "票据支持安排，云层支持对天气的预测。"]
  ].forEach(install);
  [
    ["english.renai8l-anchor-an-english-reported-event-date-to-the-original-time-of-speaking", "同时保留过去转述的原计划与后来确认的改期", "118-0", "Apr 8:Apr 10/Hall:Hall", "日期/地点", "They first said ~April 8~ in the hall.", "Now confirmed: ~April 10~, same hall.", "April 10 in the hall", "April 8 in the hall", "最初说的八日已改为十日，地点保留。"],
    ["english.pep-four-lower-original-update-weekend", "按更改后的时间更新周末活动卡", "118-1", "9 am:9 am/1 pm:2 pm", "阅读/游泳", "Reading at nine, swim at one.", "Move ~only the swim~ to two.", "Read at nine, swim at two.", "Read at two, swim at one.", "上午九点的阅读没有变化。"],
    ["english.jieli5a-appendix-use-the-regular-class-days-unless-a-dated-change-applies", "读常态课表和一次性调课记录", "118-2", "Mon:Mon/Fri:Thu", "本周首课/本周末课", "Usually Monday and Friday.", "Show week ~only~: Monday and Thursday.", "Thursday this week", "Thursday every week", "只有展览周调整，不能当成长期变动。"],
    ["english.jieli5a-time-contrast-a-regular-clock-time-with-an-explicit-one-day-change", "用作息卡区分平常钟点与题面给出的一次变动", "118-3", "7 am:8 am/9 am:9 am", "起床/开课", "I ~usually~ get up at seven.", "Today I got up at ~eight~.", "Eight today", "Eight every day", "常态七点，今天这一次八点。"],
    ["english.public-notice-update-keep-confirmed-fields", "核对英语公告的最新版本并保留未改变的安排", "118-4", "10 am:10 am/Room 1:Room 4", "时间/地点", "Meet at ten in Room 1.", "~New room~: Room 4. Same time.", "Room 4 at ten", "Room 1 at ten", "只更新教室号。"],
    ["english.pep7-clubs-read-a-recurring-time-and-its-single-exception", "区分英语招募卡里的固定例会与一次临时调整", "118-5", "Wed:Tue/4 pm:4 pm", "星期/时间", "Club: Wednesdays at four.", "~This week~: Tuesday at four.", "Tuesday this week", "Every Tuesday from now on", "临时变动不改变以后每周的例会。"],
    ["english.pep-eight-upper-distinct-chores-refusal", "从英语家务协商中识别暂时婉拒和改约", "118-6", "wash:wash/now:after lunch", "家务/时段", "Can you wash the dishes ~now~?", "Not now. I can do it ~after lunch~.", "Wash up after lunch", "Never wash up", "暂时婉拒当前时段，另约午饭后。"],
    ["english.sflep-eight-upper-revise-trip-sequence-after-a-route-change", "行程变动后重排英文游记的顺序词与实际见闻", "118-7", "museum:park/market:market", "首站/第二站", "First the museum, then the market.", "We visited the ~park instead~ first.", "Park, then market", "Market, then park", "首站换成公园，第二站仍是市场。"]
  ].forEach(install);
  [
    ["english.anticipatory-it-before-adjective-and-infinitive", "辨认形式宾语 it 后真正受评价的动作", "119-0", "3", "We/easy/to draw", "We find ~it~ easy to draw.", "What do we find easy?", "Drawing is easy for us.", "We are easy to draw.", "实际被评价的是画画这个动作，it 作形式宾语。"],
    ["english.use-empty-it-for-weather-time-distance-and-postposed-action", "用形式主语 it 描述情境或引出句尾真正的主语", "119-1", "1", "to read/for me/itself", "~It~ is fun for me to read.", "What is fun?", "Reading is fun for me.", "I am a fun book.", "it 作形式主语，句尾 to read 才是被评价的活动。"],
    ["english.it-for-time-conditions-and-distance", "用不指向具体事物的 it 报告时间、天气、气温和距离", "119-2", "2", "一个物品/天气/一名同伴", "~It~ is cold outside.", "What does the sentence tell us?", "The weather is cold.", "A thing called it is cold.", "谈天气不需要给 it 指定某个物品。"],
    ["english.fltrp-seven-upper-distinct-effort-frame", "在英语评价句中用 for 标执行者并用 to 引出任务", "119-3", "3", "for Jo/easy/to swim", "It is easy for Jo ~to swim~.", "Which part gives the task?", "Swimming is easy for Jo.", "Jo is easy to swim.", "for Jo 指明执行人，to swim 引出任务。"],
    ["english.sflep-seven-upper-move-the-action-after-it-is-for-a-resolution", "把英语新年目标改写成 It is … for … to … 并保留行动人", "119-4", "2", "每天多远/每天步行/谁有书", "~It~ is my goal to walk every day.", "What will I do?", "I plan to walk daily.", "I plan to drive daily.", "改写保留执行者、步行和每天。"],
    ["english.kepu8-lower-anticipatory-object", "找出 find it 加形容词中的实际评价对象", "119-5", "1", "to wait/difficult/They", "They find ~it~ difficult to wait.", "What do they find difficult?", "Waiting is difficult for them.", "They are difficult people.", "评价的是等待，对人物性格没有作判断。"],
    ["english.sh8-wildlife-choose-for-or-of-by-what-an-empty-subject-adjective-evaluates", "用形式主语 it 时辨析形容词评价行动还是行为人", "119-6", "2", "Jo 的性格/核对清单/清单的颜色", "It is important for Jo to check the list.", "~What~ is important here?", "Checking the list matters.", "Jo is an important person.", "for Jo 引出执行者，important 在此评价行动。"],
    ["english.she54-nine-lower-it-time-sequence", "用 it 和正确语序把英文时间记录写成句子", "119-7", "3", "明天/具体物品/过去天气", "Yesterday: wind at eight, sun at eleven.", "Use ~it~ for the first record.", "It was windy at eight.", "It is sunny at eight.", "yesterday 指向过去，第一条对应早上八点的风。"]
  ].forEach(install);
  [
    ["english.subject-agreement-with-both-either-and-indefinite-pronouns", "按 both、either 或不定代词核对英语主谓一致", "120-0", "is/are", "Everybody/Both players", "~Everybody~ ___ ready.", "~Both players~ ___ ready.", "Both players → are", "Everybody → are", "everybody 按单数，both players 按复数。"],
    ["english.present-simple-verb-agree-with-head-in-schedule-sentence", "在带修饰语的一般现在时句中找主语来配合动词", "120-1", "changes/change", "The list of clubs/The clubs", "The ~list~ of clubs ___ often.", "The ~clubs~ ___ often.", "List is the first subject head.", "First subject head: clubs", "第一句的中心词是 list，of clubs 修饰它。"],
    ["english.sh8-appendix-one-ing-activity-versus-two-main-verb-agreement", "比较一项与两项 -ing 活动作主语的谓语", "120-2", "is/are", "Drawing/Drawing and skating", "~Drawing~ ___ fun.", "~Drawing and skating~ ___ my hobbies.", "Two hobbies → are", "Two hobbies → is", "单个活动与并列的两种爱好需分开看。"],
    ["english.jieli4-home-keep-a-pair-of-people-together-in-a-where-question-and-answer", "问一人或两人在哪儿时保持同一组人物", "120-3", "is/are", "Mia/Mia and Bo", "Where ___ ~Mia~?", "Where ___ ~Mia and Bo~?", "The second asks about two.", "Only one person in both.", "即使 Where 在前，谓语也按所问的人数改变。"],
    ["english.pep-four-upper-original-service-ing", "依据行动人数选 is 或 are 介绍正在进行的服务", "120-4", "is/are", "A guide/Two guides", "~A guide~ ___ helping.", "~Two guides~ ___ helping.", "Two guides → are", "A guide → are", "进行时中的 be 随人数变化。"],
    ["english.pep5b11-change-p52", "看单个和多个动作主体搭配 be", "120-5", "runs/run", "A child/Two children", "~A child~ ___ fast.", "~Two children~ ___ fast.", "One child → runs", "Two children → runs", "一般现在时的肯定句中，动词按主语人数变化。"],
    ["english.fltrp-wusi-six-lower-distinct-plural-clothes", "英语复习中核对成双衣物名称和谓语", "120-6", "is/are", "A pair of jeans/The jeans", "~A pair~ of jeans ___ blue.", "The ~jeans~ ___ blue.", "Pair is singular.", "The jeans → is", "一条牛仔裤用 a pair 作主语时按单数，单独的 jeans 接复数谓语。"],
    ["english.yilin-seven-upper-distinct-mass-agreement", "英语食品量词作主语时依据单位数选择 be", "120-7", "is/are", "One cup of milk/Two cups of milk", "One ~cup~ of milk ___ here.", "Two ~cups~ of milk ___ here.", "Count the cups.", "Milk always forces is.", "看计量单位 cup 的单复数，milk 在两个短语中都不变。"]
  ].forEach(install);
  [
    ["english.jieli5a-appendix-find-a-word-by-unit-and-keep-its-star-meaning", "按单元找词并核对星号标记", "91-0", "2", "often 在哪个单元，是否有星号？", "* open/打开/Unit 2/Please ~open~ it.", "often/经常/Unit 3/I ~often~ walk.", "Unit 3, no star", "Unit 2, starred", "先分清 open 和 often，再把单元号和星号一起核对。"],
    ["english.pep5b11-index-p72", "从单元词表按完整短语查活动", "91-1", "2", "找到表示去钓鱼的完整词条。", "go/去/U1 (4)/We ~go~ together.", "go fishing/去钓鱼/U1 (9)/We ~go fishing~.", "go fishing", "go", "go 后面的 fishing 确定活动，不能只查第一个词。"],
    ["english.pep5b11-index-p73", "借单元词表辨认月份与活动词", "91-2", "1", "找出表示月份的词。", "March/三月/U2 (13)/It starts in ~March~.", "sports day/运动日/U2 (14)/It's our ~sports day~.", "March", "sports day", "时间和活动分开记。月份名首字母大写。"],
    ["english.read-the-page-number-of-the-whole-phrase-in-a-glossary", "按完整英语词组查回课内页码", "91-3", "2", "查「照顾」的例句在哪页。", "look/看/U1 (7)/~Look~ at the sky.", "look after/照顾/U4 (31)/I ~look after~ my cat.", "Page 31", "Page 7", "look after 是一个完整词条。"],
    ["english.beijing-six-lower-trace-two-index-words-back-to-one-lesson", "借英语字母词表的括号数字找出同课词", "91-4", "1", "找与 tree (16) 在同页的词。", "trail/小径/U2 (16)/Take the ~trail~.", "trip/旅行/U4 (26)/Have a good ~trip~.", "trail", "trip", "用括号里的数字核对，不能只按字母相邻判断。"],
    ["english.pep-seven-upper-distinct-page-tag", "读英语单元词表时分清释义和课文页码", "91-5", "1", "哪条注释正确记录「花园」及页码？", "garden/花园/U2 (12)/We have a ~garden~.", "gate/门/U2 (13)/Close the ~gate~.", "garden, page 12", "garden, unit 12", "Unit 2 是单元，括号里的 12 才是页码。"],
    ["english.yilin-seven-lower-distinct-proper-index", "借英文专名表中的中译和括号页码返回故事出处", "91-6", "2", "专名「米娅」的故事在哪页？", "Mina/米娜/U1 (4)/~Mina~ can sing.", "Mia/米娅/U3 (22)/~Mia~ likes maps.", "Mia, page 22", "Mina, page 4", "核对名字拼写和中译，再看对应括号数字。"],
    ["english.yilin-seven-upper-distinct-budget-index", "借英语单元词表区分记录收支的相关动词", "91-7", "2", "找到写支出的词。", "earn/赚得/U2 (17)/I ~earn~ five yuan.", "spend/花费/U2 (17)/I ~spend~ two yuan.", "spend", "earn", "同页出现，例句分别说收入与支出。"],
    ["english.yilin-seven-upper-distinct-clothes-index", "利用英语单元词汇表辨认衣物与材料词", "91-8", "1", "找衣料名称。", "cotton/棉/U3 (20)/Made of ~cotton~.", "coat/外套/U3 (21)/I have a ~coat~.", "cotton", "coat", "棉是材料，外套是成品。"],
    ["english.yilin-seven-upper-distinct-index-by-unit", "用英语单元词表的括号数字回查正文页", "91-9", "2", "查「借入」的课文页。", "lend/借出/U3 (24)/Please ~lend~ me a pen.", "borrow/借入/U3 (25)/May I ~borrow~ a pen?", "Page 25", "Page 24", "动作方向相反，选对动词再查页码。"],
    ["english.yilin-seven-upper-distinct-phrase-boundary", "从英语单元词表辨认学校活动的多词词条", "91-10", "1", "查完整的校园活动「参加社团」。", "join a club/参加社团/U2 (15)/I want to ~join a club~.", "club/社团/U2 (15)/It's a chess ~club~.", "join a club", "club", "单独的名词不包含参加这个动作。"],
    ["english.sh8-appendix-follow-a-unit-phrase-list-back-to-its-assigned-source-page", "沿英语单元短语条目的页码回正文核用法", "91-11", "2", "按「起飞」找回短语例句。", "take/拿/U1 (8)/~Take~ my bag.", "take off/起飞/U3 (30)/Planes ~take off~ here.", "take off, page 30", "take, page 8", "短语整体的意思要用飞机的例句核实。"],
    ["english.sh8-appendix-parse-adjacent-unit-headers-before-retrieving-a-term", "同页相邻单元词表按所属单元与起页查义", "91-12", "2", "Unit 4 起页 26。查本单元的 light。", "light/灯/U3 (25)/Turn on the ~light~.", "light/轻的/U4 (26)/My bag is ~light~.", "not heavy", "a lamp", "同形词按单元范围和例句定意思，不能只看第一个条目。"],
    ["english.sh8-appendix-understand-the-word-list-star-as-a-scope-marker", "按词表星号说明为英文词汇安排认读练习", "91-13", "1", "本表带星号的词只要求认读。找出它。", "* pine/松树/U5 (34)/It's a ~pine~.", "pink/粉色/U5 (35)/The coat is ~pink~.", "pine", "pink", "本题星号的含义见表头，不同书的标记规则可能不同。"]
  ].forEach(install);
  [
    ["english.kepu8-lower-respect-may-in-an-effect-chart", "读英语因果表时保留 may 的可能语气", "92-0", "01", "More trees/Cooler streets", "We planted more trees.", "Streets ~may~ become cooler.", "They may cool the streets.", "Cooling is certain.", "may 只给出可能，不能改成保证。"],
    ["english.she54-nine-lower-effect-preview", "用英文小标题和句子两端预测环境文章的因果方向", "92-1", "10", "Dry fields/Rising heat", "The town grew ~hotter~.", "~As a result~, fields dried out.", "Heat affected the town's fields.", "Dry fields caused the heat.", "气温变化在前，土地变化是材料指出的结果。"],
    ["english.fltrp-seven-lower-distinct-scene-or-inference", "给英语家庭场景区分画中细节与对幸福原因的推测", "92-2", "02", "New house/Laughter", "The family are ~laughing~.", "No house is shown.", "The reason is unknown.", "A new house made them happy.", "可以看到笑容，看不出是否买了新房。待检验的说法没有证据。"],
    ["english.beijing-three-lower-follow-so-to-the-food-groups-purpose", "顺着英语饮食短文中的 so 找到解决的是饿还是渴", "92-3", "00", "Thirst/Getting water", "I was ~thirsty~.", "~So~ I got some water.", "Water was for thirst.", "Hunger made me get water.", "so 引出解决口渴的办法，不能把原因换成饥饿。"],
    ["english.fltrp-seven-upper-distinct-human-impact", "从英文渡渡鸟叙述中梳理环境变化和最后结果", "92-4", "10", "Fewer nests/Lost trees", "People cut down trees.", "This ~left fewer nesting places~.", "Tree loss reduced nesting places.", "Fewer nests made people cut trees.", "这一步只推到筑巢地点减少，不能把它写成渡渡鸟消失的唯一原因。"],
    ["english.fltrp-wusi-seven-upper-distinct-changing-weather", "从英文雪屋结尾还原天气变化引起的连锁结果", "92-5", "00", "Warm air/Melting", "The air grew ~warmer~.", "~So~ the snow roof began to melt.", "Warm air led to melting.", "Melting made the air colder.", "气温上升在先，融化发生在后。"],
    ["english.kepu8-lower-keep-two-effects-of-one-event", "给英文因果图中的同一事件保留不同影响", "92-6", "00", "More rain/More water", "Rain ~filled~ the pond.", "It ~also flooded~ the path.", "One event had two effects.", "The pond stayed empty.", "下雨使池塘蓄水，也淹了小路。两项结果都保留。"],
    ["english.she-eight-lower-distinct-influence-chain", "在英语时尚因果图里排好广告、关注与模仿的次序", "92-7", "10", "Search/Poster", "An ad ~made me look up~ a brand.", "~Then~ I compared two coats.", "The poster prompted a search.", "I searched after comparing coats.", "搜索承接海报，比较外套排在搜索之后。"],
    ["english.she-eight-lower-distinct-landscape-evidence", "用英文灾害图注分开看得见的现象和未经说明的成因", "92-8", "12", "Dry ground/No rain for months", "The photo shows ~dry ground~.", "It gives ~no weather record~.", "Rainfall history is unknown.", "No rain fell for six months.", "照片没记录半年降水。该因果说法需要额外资料。"],
    ["english.she-eight-lower-distinct-outfit-reflection", "给英语穿衣反思补全影响来源与实际后果", "92-9", "00", "Scarf/Trying one", "I liked the dancer's ~scarf~.", "~That made me~ try a similar one.", "The scarf inspired a choice.", "I had already bought it.", "试戴和已经购入不同。"],
    ["english.she54-eight-upper-distinct-shared-lessons", "沿英文说明中的因果关系判断联网给学习机会带来的变化", "92-10", "00", "Faster link/Access", "A faster link ~let us join~ online.", "It made the class ~available~.", "We gained access.", "We completed the course.", "条件具备不能推出已经完成课程。"],
    ["english.yilin-eight-lower-feature-cause", "读英语城市发展图时分清变化表现和成功原因", "92-11", "10", "New park/Teamwork", "Neighbours ~worked together~.", "~That turned~ a yard into a park.", "Cooperation helped make the park.", "A park made the original yard.", "协作是文中指出的原因，公园是成果。"],
    ["english.yilin-nine-upper-distinct-problem-versus-assumption", "辨认英文倾诉中说话人给出的原因和听者的猜测", "92-12", "00", "Fear of errors/Worry", "I'm ~worried~ about my lines.", "It's ~because~ I might forget them.", "I fear I may forget my lines.", "I have already forgotten them.", "担心忘词是说话人给出的理由，担心不等于事情已发生。"]
  ].forEach(install);
  [
    ["english.fltrp-seven-lower-distinct-island-hook", "解释英语议论文开头假想选择的引入作用", "93-0", "2", "公布答案/假想选择/补充地址", "~Would~ you take a drum to an island?", "Let's ask ~why play matters~.", "To introduce the value of play", "To give island directions", "假想选择引出对娱乐价值的讨论，后句说明论题。"],
    ["english.fltrp-seven-lower-distinct-vlog-audience", "从英语旅行短视频开场辨认说话对象和目的", "93-1", "1", "招呼观众/确认票价/提供日期", "~Hi, travellers~! Here's our trail.", "~Leave a comment~ about your route.", "To invite viewers to respond", "To close a ticket office", "开头面向旅行观众，结尾请人留言。"],
    ["english.she54-seven-lower-distinct-tree-blog-purpose", "在英文博客中分清护树经历、心得和发文目的", "93-2", "3", "列出规则/交代费用/讲述经历", "~We saved~ two trees last spring.", "I hope ~you'll protect~ yours too.", "To encourage readers to act", "To sell garden tools", "经历为后面的呼吁提供例子。"],
    ["english.yilin-seven-upper-distinct-video-voice", "辨认英语节日视频介绍中面向观众的开场和转场", "93-3", "2", "作总结/欢迎观看/致歉", "~Welcome~ to our lantern night.", "~Let's~ follow the next group.", "To guide viewers through the event", "To apologise for missing it", "欢迎开启观看，Let's 转向下一组。"],
    ["english.yilin-seven-upper-distinct-welcome-tour", "在英语校园导览中辨认邀请读者和描述设施的语句", "93-4", "3", "发出邀请/核对日期/介绍设施", "Our ~grass field~ is near the gate.", "~Come and meet~ our teams.", "To invite a visit to the field", "To ask for a library card", "先描述运动场位置，再邀请读者来看校队。"],
    ["english.art-material-message", "用材料和展示方式推断英文艺术介绍中的用意", "93-5", "1", "说明材料/问清地点/宣布名次", "I used ~discarded boxes~ for this city.", "~Try building~ with scraps too.", "To encourage reuse", "To list city populations", "旧纸箱的来历和结尾邀请一起支持再利用的目的。"],
    ["english.bnu8l-distinguish-an-opening-inquiry-from-a-closing-invitation-in-an-animal-text", "分清篇首引入问题与篇末邀请继续探究的问题", "93-6", "1", "引出问题/公布结果/介绍人物", "~How~ do shadows move?", "Now ~compare~ noon with four o'clock.", "To suggest further observation", "To report a final score", "开头引入问题，结尾留下还要做的比较。"],
    ["english.fltrp-eight-lower-distinct-conversation-signals", "用英语句首信号区分引出故事、提供建议和核实背景", "93-7", "2", "提供建议/了解背景/确认日期", "~Have you heard~ about the old pier?", "I'll ~tell you its story~.", "To introduce a story", "To ask you to repair a pier", "首句了解对方是否听过，随后准备讲述。"],
    ["english.kepu8-money-find-explaining-role-of-an-embedded-story", "读英语说明时分清嵌入的小故事和全文的说明目的", "93-8", "2", "概括全文/举例/招募", "Jo ~used a code~ to find her book.", "Codes ~help us identify~ things.", "To explain why codes help", "To tell Jo's entire life story", "找书是例子，解释编码的作用才统领这两句。"],
    ["english.yilin-eight-lower-green-invitation", "分辨英文环保短文里的现状说明与行动邀请", "93-9", "3", "欢迎/报名/说明现状", "Our path is ~full of litter~.", "~Join us~ to clean it on Sunday.", "To invite people to clean up", "To advertise a new path", "首句交代现状，第二句邀请行动。"],
    ["english.explain-when-a-source-was-written-before-interpreting-its-call", "用作品的写作背景解释它面向谁、号召什么", "93-10", "1", "交代背景/问路/给出价格", "I wrote this ~after the flood~.", "~Neighbours~, let's rebuild together.", "To call neighbours to help", "To ask tourists to book rooms", "洪水之后的背景、称呼和动词共同说明受众与目的。"],
    ["english.fltrp-wusi-nine-distinct-leaflet-hook", "判断英文课程传单里提问和报名邀请各自的作用", "93-11", "2", "公布时间/吸引注意/说明费用", "~Want to~ learn to draw?", "~Sign up~ for our evening class.", "To recruit learners", "To grade a painting", "首句用提问吸引兴趣，下一句邀请报名。"],
    ["english.pep9-infer-an-art-writers-purpose-from-the-ending", "从英语艺术随笔的结尾判断作者为何讲这段经历", "93-12", "3", "提供票价/邀请报名/回忆感受", "My first sketch ~made me laugh~.", "I hope you ~won't fear mistakes~.", "To encourage beginners", "To sell the sketch", "讲自己的经历是为了鼓励初学者。"]
  ].forEach(install);
  [
    ["english.read-and-check-counts-eleven-to-twenty", "把十一至二十的英文数词与实际数量对上", "94-0", "17:1", "小球/plain", "Show ~seventeen~ balls.", "How many more than ten?", "Seven.", "Six.", "先数满一行十个，再加七个。"],
    ["english.count-a-small-collection-with-one-number-per-object", "用一至十二的英语数词逐一清点物件", "94-1", "12:1", "弹珠/plain", "Show ~twelve~ marbles.", "One more than eleven is ___.", "twelve", "twenty", "第一行十个，下行两个。twelve 和 twenty 不同。"],
    ["english.match-a-spoken-number-to-a-class-roster", "在英文名册里按数词找人，也能按姓名找编号", "94-2", "6:1", "名单/ref", "Bo is number ~six~. Stop at Bo.", "No. 5 is Kim. Who is No. 6?", "Bo", "Kim", "编号六和 Bo 在同一行，五对应 Kim。"],
    ["english.number-words-seat-row-check", "把英文数词、座位编号和行列字段正确对上", "94-3", "10:1", "第二排座位/ref", "Row two: stop at seat ~ten~.", "Row two, seat ten. Which seat?", "10", "2", "图中只列第二排的编号，ten 指具体座位。"],
    ["english.pep-three-lower-distinct-count-categories", "在英文数数活动里只统计指定颜色的物品", "94-4", "6:1", "彩球/blue", "Show ~six~ balls of both colours.", "How many ~blue-green~ balls?", "Three.", "Six.", "只数第 2、4、6 个蓝绿色圆点。"],
    ["english.pep-three-upper-final-count", "从英语数数短句的末尾读出已数到的个数", "94-5", "4:1", "卡片/plain", "One, two, three, ~four~. Stop.", "How many cards did I count?", "Four.", "Three.", "最后一次点到 four，已数四张。"],
    ["english.pep-three-upper-numeral-forms", "用英语说明不同写法表示同一个数", "94-6", "8:1", "数字/plain", "Show ~eight~ dots.", "Which number is the same as eight?", "8", "6", "eight、8 和八个点是同一个数的不同表示。"],
    ["english.pep-three-upper-odd-even", "按英语单双数分组补全十以内数词", "94-7", "8:1", "偶数/ref", "Two, four, six, ... Show the next.", "What follows six here?", "Eight.", "Seven.", "每次增加二，七属于单数列。"],
    ["english.pep-three-upper-question-shift", "读懂卡片数字和卡片总数为什么都能答 six", "94-8", "6:1", "六张卡片/ref", "Show ~six~ cards, numbered from 1.", "What is on the ~last~ card?", "Six.", "One.", "卡片总数和末张编号都为六，因为这里从一开始逐一编号。"],
    ["english.jieli4-vocab-read-fifty-eighty-ninety-and-one-hundred-on-inventory-cards", "读出 fifty、eighty、ninety 和 one hundred 的具体数值", "94-9", "9:10", "展品/plain", "Show ~ninety~ items.", "How many tens make ninety?", "Nine.", "Eight.", "九个十是九十，八个十才是 eighty。"],
    ["english.jieli4-vocab-read-forty-sixty-and-seventy-as-whole-tens", "辨认 forty、sixty、seventy 写出的整十数", "94-10", "7:10", "座位/plain", "Show ~seventy~ seats.", "Which number is seventy?", "70", "60", "七个十组成七十，sixty 为六十。"],
    ["english.large-number-scale-in-english-records", "按英文计数单位核对较大的整数记录", "94-11", "3:1000", "游客/plain", "Show ~three thousand~ visitors.", "How many visitors?", "3,000", "300", "每个点是一千，三个点是三千。"],
    ["english.write-large-english-measurements-in-thousands-with-placeholders", "按 thousand 分组读写英文测量大数", "94-12", "8:1000", "长度，以米计/plain", "Show ~eight thousand~ metres.", "How many metres?", "8,000", "80,000", "按千分组，八后面接三位零。单位仍是米。"]
  ].forEach(install);
  [
    ["english.beijing-five-upper-encourage-after-a-missed-ball", "根据英文同伴对话中一次失误接上体谅和鼓励", "95-0", "1", "漏了一个音/忘记上课/比赛结束", "I ~missed a note~.", "I want to try again.", "That's OK. Want to try together?", "Stop. You always miss it.", "体谅一次失误，接着回应想再试的意愿。"],
    ["english.beijing-four-upper-reassure-about-arrival", "分清英文对话里担心迟到和安慰同伴的话", "95-1", "2", "迷路/担心迟到/作业太多", "I'm worried we'll be ~late~.", "We still have ten minutes.", "We have time. Shall we walk over?", "It's too late now.", "抓住还剩十分钟的事实，给出一起走的选择。"],
    ["english.respond-to-feeling-acknowledge-and-offer-choice", "听懂同伴说出的感受并询问他希望得到的帮助", "95-2", "3", "改作业/想回家/紧张", "I feel ~nervous~.", "I'm not sure what I need.", "What would help you right now?", "I'll decide what you need.", "同伴还不确定，先问想要什么帮助。"],
    ["english.beijing-six-lower-offer-reassurance-with-a-relevant-detail", "用与担心原因有关的英语细节安慰新同伴", "95-3", "2", "找书/找教室/买票", "I'm new here.", "I can't find ~Room 6~.", "Shall I show you Room 6?", "Don't worry about your ticket.", "帮助要对准具体困难。"],
    ["english.encourage-a-peer-with-an-observed-action-and-a-next-step", "用具体表现鼓励同伴并给一个可选的下一步", "95-4", "1", "开头清楚/迟到/没带笔", "I worried about my talk.", "People liked ~my opening~.", "Clear opening! Try the end again?", "The whole thing was perfect.", "用同伴提到的细节肯定开头，再邀请练习结尾。"],
    ["english.fj6b-care-p30", "看情境选择关心的话", "95-5", "2", "邀请比赛/丢了书/借到书", "I ~lost my book~.", "I've looked in my bag.", "Sorry to hear that. Shall I help?", "That's great news!", "先表达关心，再问是否一起找。"],
    ["english.she54-six-lower-distinct-reuse-reply", "在英语环保对话中先鼓励同伴再补充做法", "95-6", "3", "食物/衣服/塑料杯", "I picked up five ~plastic cups~.", "What else can I do?", "Nice work! How about a reusable cup?", "Picking them up was pointless.", "肯定捡杯子的行动，建议下一步。"],
    ["english.yilin-6u-rehearsal-talk", "追踪排练中的鼓励和登台后的变化", "95-7", "1", "排练/买衣服/取消演出", "You helped me ~practise~.", "Now I'm ready to go on stage.", "Glad it helped. Ready for a last try?", "You never practised.", "排练在前，准备上台是后来的变化。"],
    ["english.fltrp-seven-lower-distinct-conversation-cue", "用英语回应对方的分享并鼓励继续说明", "95-8", "3", "拒绝分享/停止活动/继续说明", "I made my own model.", "Can I ~tell you how~?", "I'd love to hear more. How did you start?", "I already know. Stop.", "先接住分享，再问具体步骤。"],
    ["english.ljpep-eight-upper-distinct-encouragement", "从英语对话中的个人经历读出鼓励同伴的依据", "95-9", "1", "相似经历/拒绝合作/说教", "I'm afraid of speaking first.", "It's my ~first try~.", "I felt that too. Shall we practise?", "Only you get nervous.", "相似经历可以说明自己理解同伴。"],
    ["english.yilin-eight-upper-distinct-encouragement-quote", "从英语直接引语辨认朋友的鼓励及其作用", "95-10", "2", "不愿开口/已经学一行/忘记名字", "I know ~the first line~ now.", "There are two more to learn.", "Great start! Want to try line two?", "You learned nothing.", "已学会第一行，下一步接第二行。"],
    ["english.bnu-nine-upper-turn-a-stage-worry-into-a-rehearsal-offer", "在英语招募对话中用针对困难的练习邀请替代空泛鼓励", "95-11", "3", "绘画/售票/面试练习", "I want to join the club.", "I'm worried about ~the interview~.", "Want to practise two questions with me?", "Just be better.", "提出可执行的小练习，对方可以选择是否参加。"],
    ["english.write-an-english-check-in-email-with-a-concrete-offer", "用英语问候缺席同伴并提供可选择的具体帮助", "95-12", "1", "缺课/改名/竞赛", "I ~missed class~ today.", "I don't have our group notes.", "Hope you're well. Want our notes?", "Tell everyone why you were away.", "可提供笔记，无须追问或公开缺席原因。"]
  ].forEach(install);
  [
    ["english.pep-three-lower-distinct-poster-speech", "把英文海报上第一人称介绍改成对同伴的介绍", "96-0", "I/She", "Mia/同学", "~I~ paint boats.", "She ___ boats.", "paints", "paint", "海报上的 I 指 Mia，转述用 She paints。"],
    ["english.beijing-three-lower-let-the-animal-tell-its-own-year", "换成小动物自述时用 I 说对它在某一季做的事", "96-1", "It/I", "观察者/纸偶熊", "~It~ sleeps in winter.", "I ___ in winter.", "sleep", "sleeps", "熊讲自己改用 I 和动词原形，冬季不变。"],
    ["english.beijing-three-upper-turn-you-have-into-a-puppets-own-reply", "动物纸偶换人说话时把 You have 换成 I have", "96-2", "You/I", "主持人/大象", "~You~ have big ears.", "___ have big ears.", "I", "He", "原话中被称作 you 的大象开始说自己，要用 I。"],
    ["english.pep-three-lower-distinct-action-writing", "把英文动作短文改写成讲述自己如何表达心意的句子", "96-3", "Jo/I", "同伴/Jo", "~Jo~ sends a card to Mum.", "I ___ a card to Mum.", "send", "sends", "换成 Jo 自己说，用 I send。卡片仍送给妈妈。"],
    ["english.pep4-family-change-my-to-your-when-a-personal-rule-becomes-an-instruction", "把自述的英语家庭约定改为给同伴的提示", "96-4", "I/You", "Leo/同伴", "~I~ put away my books.", "Leo, please put away ___ books.", "your", "his", "对 Leo 本人提醒，书的所属关系用 your。"],
    ["english.pep4-farm-riddle-shift-from-character-voice-to-observers-label", "把动物自述改成参观者的观察句", "96-5", "I/It", "小鹿/访客", "~I~ eat leaves.", "It ___ leaves.", "eats", "eat", "访客描述眼前的小鹿，用 It eats。"],
    ["english.jieli5b-review-switch-short-answer-pronouns-when-a-printed-interview-becomes-a-report", "在本人回答与第三人称报告间切换代词", "96-6", "I/Rui", "Rui/采访人", "Did you go? Yes, ~I~ did.", "Rui ___ there.", "went", "go", "把 I 换成 Rui，事情仍在过去发生。"],
    ["english.pep5b11-role-p9", "用第一人称读懂扮演角色的一天", "96-7", "He/I", "读信人/岛上角色", "~He~ walks by the sea every day.", "I ___ by the sea every day.", "walk", "walks", "扮演写信人时用 I walk，仍是每天的习惯。"],
    ["english.fltrp-seven-lower-distinct-nature-narrator", "把自然景观的英文说明改写成连贯自述", "96-8", "its/my", "游客/山峰", "Snow covers ~its~ top.", "Snow covers ___ top.", "my", "his", "山峰自己说山顶，用 my top。"],
    ["english.pep-seven-upper-distinct-blind-profile", "将第一人称英语档案改写成匿名猜人线索", "96-9", "I/She", "Lin/猜人同伴", "~I~ draw trains.", "She ___ trains.", "draws", "draw", "匿名线索不报姓名，保留具体爱好。She 后用 draws。"],
    ["english.pep7-clubs-report-an-interview-with-the-correct-person-and-polarity", "将分开采访的短答改写为准确的英语汇报", "96-10", "I/Pia", "Pia/采访人", "~I~ can swim. Jo can't.", "___ can swim.", "Only Pia", "Both children", "两个对象里只有 Pia 作肯定回答。"],
    ["english.pep8-rebuild-first-person-answers-from-third-person-notes", "把第三人称英文记录改写成当事人的回答", "96-11", "his/my", "记录者/Leo", "Leo lent ~his~ sister a book.", "I lent ___ sister a book.", "my", "his", "Leo 本人回答，物主代词变为 my，借出方向保留。"],
    ["english.yilin-eight-upper-distinct-animal-perspective", "用英语动物自述信保持请求者与受信人的视角", "96-12", "our/their", "鸟群/读信人", "Please protect ~our~ trees.", "The birds want us to protect ___ trees.", "their", "your", "鸟群自称 our，读信人转述用 their。"]
  ].forEach(install);
  [
    ["english.fltrp-seven-upper-distinct-appendix-route", "按英语附录目录分辨查发音和查课文注释的入口", "97-0", "2", "找出课文中 bank 的注释页。", "Sounds:71:Long vowels/Notes:75:bank here means river bank/Verbs:82:buy — bought", "哪个栏目解释正文意思？", "Notes, page 75", "Sounds, page 71", "Notes 说明这里的 bank 指河岸，读音栏不解释课文。"],
    ["english.jieli6b-sense-p62", "在附录里查整条地名和固定短语", "97-1", "1", "在地名表查完整地名。", "Places:64:River Park/Verbs:70:park a car/Phrases:73:by the river", "公园的名字是什么？", "River Park", "park", "普通动词 park 与专名 River Park 用途不同。"],
    ["english.fltrp-eight-lower-distinct-appendix-route", "根据英语附录目录选择查对话、专名和动词变化的栏目", "97-2", "3", "查询 go 的过去式。", "Dialogs:44:Let's go!/Places:60:West Hill/Verbs:68:go — went", "查到的动词形式是？", "went", "West Hill", "动词表列出变化形式，West Hill 是地名。"],
    ["english.fltrp-eight-upper-distinct-section-search", "按英文附录总览选择交际、发音和词形资料", "97-3", "2", "查找用于安慰的例句。", "Sounds:64:Word stress/Functions:68:It's OK. Try again./Verbs:80:try — tried", "哪个栏目示范安慰同伴？", "Functions", "Verbs", "按交际意图检索，不只查 try 的词形。"],
    ["english.sh8-appendix-use-glossary-term-reference-to-revisit-the-right-example", "按术语索引回查正文的语法实例", "97-4", "1", "找突出动作承受者的例句。", "Passive:40:A map was drawn./Quotes:45:“Look!” she said./Plural:46:two maps", "需要的是哪一句？", "A map was drawn.", "Two maps.", "被动语态使 map 成为主语，Quotes 查引语边界。"],
    ["english.sh8-appendix-use-people-place-and-festival-headings-to-retrieve-names", "按专名栏目区分人物、地名和节庆", "97-5", "3", "查专名中的节日。", "People:91:Jo Lee/Places:92:Lake View/Festivals:93:Spring Festival", "抄录节日全名。", "Spring Festival", "Lake View", "Festival 也是完整名称的一部分。"],
    ["english.sh8-comics-align-a-collection-contents-entry-with-the-final-strip-order", "合集装订后核对英文目录与实际漫画顺序", "97-6", "2", "旧目录中找第二个故事。", "第一篇:12:Blue Day/第二篇:16:Tiny Cat/第三篇:20:Rain", "三篇之前插入一页，第二篇新起页是？", "17", "16", "三篇各顺延一页，第二篇原起页十六。"],
    ["english.yilin-eight-upper-distinct-named-places", "在英语专名表中辨认多词地名并保留完整形式", "97-7", "2", "查完整地名 Blue River Town。", "Rivers:71:Blue River/Towns:72:Blue River Town/People:73:Mr Blue", "镇名中应保留几个词？", "Three words.", "Two words.", "末尾 Town 不能丢掉，前两词单独指河流。"],
    ["english.yilin-eight-upper-distinct-proper-category", "按英语专名表的释义分辨院校、作品和人物", "97-8", "1", "查找一所学校。", "Schools:62:Pine School/Titles:63:The Pine/People:64:Ms Pine", "哪项是院校名？", "Pine School", "Ms Pine", "三条含同样的 Pine，需要结合栏目。"],
    ["english.fltrp-nine-upper-distinct-listening-index", "从英语附录区分听力原文、交际表达和语音练习入口", "97-9", "3", "回查听力对话原文。", "Phrases:50:Apologies/Sounds:57:Rising tone/Scripts:65:Jo asked for directions.", "原文收录在哪一页？", "65", "57", "Scripts 收录原文，Sounds 供查读音。"],
    ["english.sh9-index-do-not-merge-proper-name-records-by-the-first-name-alone", "查人名索引时按完整称呼核对人物记录", "97-10", "2", "按完整称呼查找 Dr Ann Bell。", "Staff:31:Mrs Ann Hall/Guests:33:Dr Ann Bell/Pupils:34:Ann Bell", "哪一栏匹配称呼和全名？", "Guests", "Pupils", "同名学生没有 Dr 这一称呼。"],
    ["english.sh9-index-recover-two-look-alike-entries-from-their-full-words-and-page-pointers", "用完整拼写和正文页码区分两个近形词条", "97-11", "3", "查 diary 的正文例句。", "Food:32:dairy products/Time:35:daily news/Reading:39:write a diary", "记录正确拼写和页码。", "diary, 39", "dairy, 32", "diary 是日记，dairy 是乳制品相关词。"],
    ["english.sh9-index-turn-a-glossary-term-and-page-pointer-into-a-reference-check", "把术语、页码和所需例句一一对应", "97-12", "1", "找一句用 like 表示比喻的例子。", "Simile:52:Her eyes are like stars./Likes:12:I like books./Verb:15:He likes milk.", "哪条索引支持明喻？", "Simile, 52", "Likes, 12", "相同的 like 可能表示相似，也可能表示喜欢。"]
  ].forEach(install);
  [
    ["english.separable-english-particle-place-the-pronoun", "用 it 或 them 替换可分动词短语的宾语", "98-0", "2", "up it/it up/them up", "One key is on the floor.", "Pick /.", "it 指一把钥匙", "them 指一把钥匙", "可分的 pick up 带代词时，it 放在中间。"],
    ["english.fltrp-seven-lower-distinct-memory-return", "区分英语 bring back 的回忆义和实物归还义", "98-1", "3", "on/away/back", "I borrowed a ruler. I must return it.", "I'll bring it / tomorrow.", "归还实物", "唤起回忆", "代词 it 是尺子，bring it back 说把实物带回来。"],
    ["english.fltrp-seven-upper-distinct-memory-trigger", "读懂英语 bring back 后接回忆时的触发关系", "98-2", "1", "back/down/up", "This photo makes me remember camp.", "It brings / memories.", "照片引发回忆", "把照片拿走", "memories 是回忆，bring back 在这里表示唤起。"],
    ["english.fltrp-wusi-seven-upper-distinct-myth-persistence", "从英文神话中的动作短语读出坚持和放弃的区别", "98-3", "3", "in/out/up", "She tried again and again.", "She didn't give /.", "她坚持了", "她放弃了", "give up 表放弃，前面还有 didn't。"],
    ["english.pep-seven-lower-distinct-look-family", "区别英语词条 look after 和 look forward to 的动作对象", "98-4", "2", "after/forward to/for", "I can't wait to see you.", "I look / seeing you.", "期待见面", "照料同伴", "look forward to 后可接 seeing，look after 是照料。"],
    ["english.yilin-seven-lower-distinct-glossary-idiom", "按英语词表识别 give up 和 give away 的不同结果", "98-5", "1", "away/up/in", "The old books went to another class.", "We gave them /.", "把书赠出", "放弃读书", "give away 指赠送，give up 是放弃。"],
    ["english.yilin-seven-lower-distinct-set-off", "根据英语出游词表辨认动词短语中不可遗漏的部分", "98-6", "3", "a seat/a photo/a break", "Let's rest for five minutes.", "We can take /.", "短暂休息", "拍一张照", "完整搭配 take a break 表示休息一会儿。"],
    ["english.yilin-seven-upper-distinct-phrase-pick", "通过英语字母词表的 phrasal verb 词条核对 pick up 的动作", "98-7", "2", "up it/it up/them up", "Your pen fell. I saw it.", "I picked /.", "捡起笔", "放下笔", "pen 是单数。it 在 picked 和 up 之间。"],
    ["english.yilin-seven-upper-distinct-routine-wordlist", "按英语校园词表的活动词组表达照料和参与", "98-8", "1", "part in/place/care of", "Jo joins the dance show.", "Jo takes / the show.", "参加活动", "照料某人", "take part in 的 in 必须保留，后接活动。"],
    ["english.fltrp-eight-upper-distinct-hold-back", "用英语短语 hold back 读出阻碍与受影响的人", "98-9", "3", "out/up/back", "Fear stopped him from trying.", "Fear held him /.", "他受到阻碍", "他主动邀请别人", "hold someone back 表阻碍某人，him 是受影响的人。"],
    ["english.fltrp-wusi-eight-upper-distinct-separable-check", "用代词替换英语 check out 的宾语时确定词序", "98-10", "2", "out it/it out/them out", "Please check this book.", "Check /.", "it 代替这本书", "them 代替这本书", "代词 it 放在 check 和 out 之间。"],
    ["english.kepu8-lower-phrasal-warm-object", "用代词替换 warm up 的名词宾语", "98-11", "3", "up them/it up/them up", "The two rolls are cold.", "Warm /.", "加热两个面包卷", "只加热一个", "复数用 them，warm them up 表加热这些面包卷。"],
    ["english.sh8-appendix-read-look-after-and-look-for-under-the-same-first-word", "从同一词首下找照料和寻找的正确短语", "98-12", "1", "for/after/forward to", "My keys are missing.", "I'll look / them.", "寻找东西", "替人照料", "look for 是寻找，look after 是照料。"]
  ].forEach(install);
  [
    ["english.match-a-rhyme-by-sound", "按读音为英语韵文选句末押韵词", "99-0", "ed/ed", "这两个词可以押韵吗？", "b~ed~", "r~ed~", "可以", "不可以", "开头的 b 和 r 不同，后面的元音和末音相同。"],
    ["english.match-end-rhyme-by-sound-and-preserve-an-english-poem-s-meaning", "选出押韵且符合诗句意思的行尾词", "99-1", "aɪt/aɪt", "Stars shine at ___. 填押韵又合句意的词。", "l~ight~", "n~ight~", "night", "light", "尾音相同。星星在夜里闪耀，at night 符合句意。"],
    ["english.bnu-nine-upper-test-an-eye-rhyme-against-a-different-spelling", "用两组反例说明英语诗行尾词的拼写与押韵并非一一对应", "99-2", "ʌf/əʊ", "虽然同写 ough，能算同一韵脚吗？", "r~ough~", "th~ough~", "不能", "可以", "这两个词拼写相近，收尾读音却不同。"],
    ["english.beijing-three-lower-separate-short-i-and-rhyme", "读短音 i 的词时分清中间同音和整段押韵", "99-3", "ɪŋ/ɪŋ", "只听末尾，能否放到同一组？", "s~ing~", "w~ing~", "同一组", "不同组", "重读元音和末尾鼻音都一样。"],
    ["english.beijing-six-upper-choose-the-rhyming-word-with-ore-or-oor", "读英语短诗时兼顾 ore、oor 的韵脚和句中词义", "99-4", "ɔː/ɔː", "Knock on the ___. 选合适的词。", "fl~oor~", "d~oor~", "door", "floor", "两词在示范读音里押韵。敲门需要 door。"],
    ["english.yilin-seven-lower-distinct-end-rhyme", "按英文宠物诗行尾重读元音及其后声音寻找韵脚", "99-5", "uː/uː", "两个词的韵脚相同吗？", "bl~ue~", "fl~ew~", "相同", "不同", "ue 和 ew 在这两个词中都读长元音。"],
    ["english.beijing-three-lower-rhyme-stop-with-shop-in-a-chant", "在找小狗的英语韵文中用 shop 和 stop 续接韵脚", "99-6", "ɒp/ɒp", "I saw my dog and had to ___.", "sh~op~", "st~op~", "stop", "step", "stop 和 shop 从重读元音到末尾的 p 都相同。"],
    ["english.beijing-six-upper-hear-the-rhyme-across-are-air-ere", "跨 are、air、ere 三种拼写辨认熟词的相同韵脚", "99-7", "eə/eə", "这两个词和 there 的尾音相同吗？", "c~are~", "h~air~", "按示例都相同", "只有 care 相同", "例词用英式读音。拼写 are、air、ere 在这里对应同一韵脚。"],
    ["english.bnu-eight-lower-reading-rhyme-pairs", "按照英语诗行的收尾音辨认连续押韵和换韵", "99-8", "eɪ/aɪ", "前两行用 day、play，第三行用 sky。", "pl~ay~", "sk~y~", "第三行换韵", "三行一韵", "day 与 play 同韵，sky 和 play 的元音不同。"],
    ["english.yilin-eight-upper-distinct-rhyme-pattern", "在英文季节诗里依据词尾音标判断押韵", "99-9", "əʊ/əʊ", "哪一对可以用来写冬景押韵句？", "sn~ow~", "gl~ow~", "snow and glow", "snow and now", "snow 和 glow 同韵，now 的元音不同。"],
    ["english.yl-eight-compare-end-rimes-across-four-lines", "凭音标找出英文四行诗中相互押韵的两组行尾", "99-10", "eɪ/aɪt", "行尾依次是 day、light、play、night。", "d~ay~", "l~ight~", "第一三行，第二四行", "第一二行，第三四行", "先分清两种韵脚。play 配 day，night 配 light。"],
    ["english.sh9-food-find-end-rhyme-by-sound-and-check-the-word-still-fits-the-poem", "先按结尾音找英语韵脚，再核选词是否符合诗意", "99-11", "ed/ed", "A loaf of ___. 选同时合意的韵脚。", "h~ead~", "br~ead~", "bread", "head", "两词尾音都合适，a loaf of bread 表示一条面包。"]
  ].forEach(install);
  return labs;
})();
