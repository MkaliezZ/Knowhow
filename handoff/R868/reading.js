// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading868Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading868');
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
      const box=root.querySelector('.reading868'),holder=document.createElement('div');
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
      opts=order?[miss,good]:[good,miss],model='read868-'+key,notes=[s1,s2];
    const row={id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes};
    if(g===50||g===65){
      const raw=notes.map(clean),pos=notes.map(x=>x.indexOf('~')+1),span=notes.map(x=>x.split('~')[1].length),ends=span.map((n,i)=>raw[i].length-n+1);
      const info=[good,miss],names=['上','下'];
      if(Math.min(...ends)<2||pos.some((a,i)=>a<1||a>ends[i]))throw Error(id);
      lab(id,title,model,'对照提示「'+tag+'」。把上下两只黄框分别移到对应的字母上，可直接点字母。打开对照卡核实字母和读音。朗读取决于设备，分组按这里给的书面例词。',[
        ...names.map((n,i)=>R(n+'框起点',1,ends[i],1+(pos[i]+k+i)%ends[i],'格')),C('提示',['先找一找','打开对照卡'])
      ],'核对两词',([a,z,h],show)=>{
        const v=[a,z],ok=v.map((a,i)=>a===pos[i]),solved=ok.every(Boolean),see=h||show;
        const art=bg(navy)+tap(2,1-h,b(7,6,346,31,milk,7)+fit(180,27,tag,324,ink,16))+
          '<g class="dictation-line">'+r(2,i=>{
            const y=45+i*77,word=raw[i],len=word.length,n=span[i],w=Math.min(32,212/len),u=123-len*w/2,x=u+(v[i]-1)*w;
            const frame=see?(ok[i]?jade:red):ochre;
            return b(7,y,346,70,paper,7)+l(237,y+6,237,y+65,'#9ab9b3',1,'3 4')+
              b(x,y+4,w*n,37,see?(ok[i]?mint:blush):milk,6,frame,2)+
              r(len,j=>tap(i,Math.min(j+1,ends[i]),b(u+j*w,y+4,w,38,'transparent')+t(u+(j+.5)*w,y+30,word[j],ink,Math.min(22,w-2))))+
              (see?l(u+(pos[i]-1)*w+3,y+42,u+(pos[i]-1+n)*w-3,y+42,jade,3):'')+
              l(u+n*w/2,y+56,u+(len-n/2)*w,y+56,teal,3)+grip(x+n*w/2,y+56,i,w)+
              tap(2,1-h,b(241,y+5,107,60,see?mint:'#e4eef4',6)+fit(294,y+29,see?info[i]:word.slice(v[i]-1,v[i]-1+n).replaceAll(" ","·"),96,see?jade:navy,16)+
                fit(294,y+52,see?(ok[i]?'已对准':'看绿线'):'点开核对',98,see?frame:blue,14));
          })+'</g><g class="dictation-mask">'+
          r(2,i=>b(7,45+i*77,346,70,paper,7)+at(41,59+i*77,badge('chat'))+t(197,86+i*77,'听第'+(i+1)+'词，再显示原文',navy,16))+'</g>';
        return [art,'上框第 '+a+' 格起，下框第 '+z+' 格起。',(solved?'两处都对准了。':names.map((x,i)=>ok[i]?'':x+'框从第 '+pos[i]+' 格起。').join(''))+why];
      });
      localReplay(labs[id],notes,true);return;
    }
    return letters(row);
  }
  function letters(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
      if(g===51){
      const [from,to,task]=tag.split('/'),people=[from,to],swap=type==='send',reply=type==='reply';
      if(!from||!to||!task)throw Error(id);
      const hint='读信封上面的委托，点两侧头像决定收信人。把信封从起点推到投递处，点正文换稿，检查称呼、内容和落款。';
      lab(id,title,model,hint,[
        C('收信人',people,k%2),C('放入信封',opts,Math.floor(k/2)%2),R('邮路',0,2,0,'站')
      ],'试投递',([a,j,v],show)=>{
        const ok=j===order,route=a===1,target=ok&&route,side=a===1?1:-1,x=180+side*(v-1)*88;
        const art=bg('#e8eeed')+b(0,0,360,30,navy,0)+fit(180,21,s1,338,paper,15)+
          l(68,65,292,65,teal,3,'4 6')+p(side>0?'M287 59L296 65L287 71':'M73 59L64 65L73 71','none',jade,3)+
          r(2,i=>{
            const z=i?323:37;
            return tap(0,i,b(z-33,33,66,65,i===a?mint:paper,9,i===a?jade:'#b0c7c7',1.6)+
              fit(z,48,i===a?'To':'From',58,jade,13)+person(z,79,i?orange:teal,.59)+fit(z,93,people[i],61,ink,14));
          })+
          r(3,i=>tap(2,i,d(92+88*i,65,13,'transparent')+d(92+88*i,65,4,navy)))+
          drag(2,b(x-19,51,38,28,gold,4,ochre,1.6)+p('M'+(x-17)+' 54l17 13l17 -13','none',ochre,2),88*side)+
          fit(180,93,v===2?'已到 '+people[a]:v?'投递途中':'由 '+people[1-a]+' 寄出',183,show&&!route?red:jade,14)+
          b(8,102,344,94,paper,7)+r(19,i=>l(14+i*18,105,21+i*18,105,i%2?coral:blue,3))+
          t(20,124,(reply?'Hi ':swap?'Dear ':'To ')+people[a]+',',show&&!route?red:navy,14,'start')+
          fit(180,144,s2,322,ink,15)+
          tap(1,1-j,b(15,149,330,25,show?ok?mint:blush:milk,5)+fit(180,167,safe(opts[j]),319,show&&!ok?red:ink,15))+
          t(330,191,'From '+people[1-a],show&&!route?red:navy,14,'end')+
          t(21,191,task,ochre,13,'start');
        return [art,people[1-a]+' → '+people[a]+' · '+task,(target?'方向和内容一致。':(!route?'应由 '+from+' 写给 '+to+'。':'')+(!ok?'正文试用 '+good+' ':' '))+why];
      });
      return;
    }
    return invite(row);
  }
  function invite(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
      if(g===52){
      if(type==='clock'){
        const [task,hour,minute,end,target,step]=tag.split('/'),base=+hour*60+Number(minute),span=Number(end)-base;
        const time=n=>String(Math.floor(n/60))+':'+('0'+n%60).slice(-2);
        if(span<=0||target<base||Number(target)>+end)throw Error(id);
        const dial=(x,y,m,c)=>d(x,y,40,paper,c,2)+r(12,n=>at(x,y,l(0,-36,0,-31,c,2),1,n*30))+
          at(x,y,l(0,0,0,-19,navy,4),1,m/2)+at(x,y,l(0,0,0,-29,red,2),1,m*6)+d(x,y,4,c);
        lab(id,title,model,'圈出两条安排中的时刻。拖动时间轴，让左边的钟对准「'+task+'」。再给卡片配上相符的回应，留意右钟固定的参照时刻。',[
          R('从 '+time(base)+' 起',0,span,0,'分',+step),C('安排',opts,k%2),C('线索',['读邀请','圈出时刻'])
        ],'核对安排',([v,j,h],show)=>{
          const n=v+base,ok=n===+target,un=300/span,mark=show?(ok?jade:red):blue;
          const art=bg()+r(2,i=>tap(2,1-h,b(8,4+i*29,344,26,paper,6)+em(180,23+i*29,h||show,notes[i],324,16)))+
            dial(66,105,n,mark)+dial(294,105,+end,jade)+fit(180,81,task,130,navy,15)+
            fit(180,108,'相差 '+(+end-n)+' 分',133,ink,16)+tap(1,1-j,b(110,117,140,26,show?j===order?mint:blush:milk)+fit(180,136,opts[j],133,ink,15))+
            t(66,161,time(n),mark,15)+t(294,161,time(+end),jade,15)+
            l(30,181,330,181,'#a7bcbd',5)+l(30+un*v,181,330,181,jade,5)+
            (show?l(30+un*(target-base),171,30+un*(target-base),191,orange,4):'')+grip(30+v*un,181,0,+step*un);
          return [art,task+' '+time(n)+' · '+opts[j],(ok&&j===order?'时刻和回应相符。':'应把左钟拨到 '+time(+target)+'，选择 '+good+'。')+why];
        });
        return;
      }
      const scene=type==='food'?'meal':type==='note'?'book':type==='court'?'sport':'chat';
      const silent=(art,m)=>'<g class="dictation-line">'+art+'</g><g class="dictation-mask">'+m+'</g>';
      lab(id,title,model,'听或读第一句，给「'+tag+'」选一个回应或记录。拖动对话钮看下一句，再检查有没有误会说话人的意思。点词句可以标出依据。',[
        R('对话',1,2,1,'句'),C('记录',opts,k%2),C('依据',['自己找','标出来'])
      ],'核对对话',([v,j,h],show)=>{
        const ok=j===order,last=v===2;
        const art=bg('#dfede8')+l(7,102,353,102,'#97baae',2)+b(0,103,360,28,'#c8dfd1',0)+
          person(26,105,teal,1.05)+person(334,105,orange,1.05)+
          b(134,106,92,10,ochre,3)+r(2,i=>b(141+74*i,116,5,12,ochre,1))+at(165,82,badge(scene),.72)+
          r(2,i=>{
            const y=6+38*i,x=i?43:7,open=!i||last||show;
            return tap(open?2:0,open?1-h:2,b(x,y,310,34,open?i?milk:paper:navy,9)+
              (open?silent(em(x+155,y+23,h||show,notes[i],295,16),t(x+155,y+23,'听第'+(i+1)+'句',navy,14)):t(x+155,y+23,'点开第二句',paper,15)));
          })+
          t(74,119,'甲',jade,15)+t(286,119,'乙',ochre,15)+
          l(72,144,288,144,teal,3)+grip(last?288:72,144,0,216)+
          tap(1,1-j,b(8,163,344,31,show?ok?jade:red:navy,6)+fit(180,185,safe(opts[j]),325,paper,16));
        return [art,tag+' · '+opts[j],(ok?'记录合适。':'可改成 '+good+'。')+why];
      });
      localReplay(labs[id],notes);return;
    }
    return maps(row);
  }
  function maps(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===53){
      const categories=tag.split('/'),cards=[s1,s2,good],perm=[[2,0,1],[1,2,0],[0,2,1],[2,1,0],[1,0,2]][k%5];
      if(categories.length!==3||new Set(cards).size!==3)throw Error(id);
      lab(id,title,model,'把「'+type+'」的三张英文纸条接到左侧分支上。拖动各纸条前的圆点上下移动接线。补好整张图后，同时检查有没有空枝或重复。',[
        ...perm.map(i=>R(cards[i],1,3,1+(i+k%2+1)%3,'枝'))
      ],'检查分支',(v,show)=>{
        const palette=[jade,blue,violet],ok=perm.map((i,j)=>v[j]===i+1),count=v.map((_,i)=>v.filter(x=>x===i+1).length);
        const art=bg('#e8f1f4')+b(8,6,344,34,navy,7)+fit(180,29,type+' · '+miss,326,paper,15)+
          l(11,71,11,169,navy,3)+r(3,i=>{
            const n=count[i],y=72+49*i;
            return l(11,y,19,y,navy,3)+b(18,y-20,96,40,palette[i],9)+fit(66,y+5,(i+1)+' '+categories[i],87,paper,15)+
              d(116,y,4,palette[i])+(!n?d(116,y,7,'none',red,2):'');
          })+
          r(3,j=>{
            const y=72+j*49,i=v[j]-1,h=72+i*49+(count[i]===1?0:12*(v.slice(0,j).filter(x=>x===v[j]).length-(count[i]-1)/2));
            const c=show?(ok[j]?jade:red):palette[i],line='M116 '+(72+i*49)+'L133 '+h+'C158 '+h+' 156 '+y+' 185 '+y;
            return p(line,'none',paper,6)+p(line,'none',c,3)+
              drag(j,b(183,y-19,170,38,paper,7,c,2)+fit(268,y+5,safe(cards[perm[j]]),156,ink,15),49,true);
          })+
          r(3,j=>{
            const i=v[j]-1,h=72+i*49+(count[i]===1?0:12*(v.slice(0,j).filter(x=>x===v[j]).length-(count[i]-1)/2));
            return drag(j,d(133,h,7,show?(ok[j]?mint:blush):gold,palette[i],2)+d(133,h,10,'transparent'),49,true);
          });
        const n=ok.filter(Boolean).length;
        return [art,count.every(x=>x===1)?'三个分支都有一条记录。':'第 '+count.map((x,i)=>x===0?i+1:'').filter(Boolean).join('、')+' 枝还没有记录。',
          (n===3?'三条都接好了。':'接对 '+n+' 条。'+perm.map((i,j)=>ok[j]?'':cards[i]+' → '+categories[i]+'。').join(''))+why];
      });
      return;
    }
    return modals(row);
  }
  function modals(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===54){
      const [left,right]=tag.split('/'),letters=[good,miss],focus=type==='edit',parts=notes.map(s=>s.split('~'));
      if(!right||parts.some(z=>z.length!==3))throw Error(id);
      const start=(k+1)%2;
      lab(id,title,model,focus?'点上、下句换焦点，拖动拨片交换两句的词块。逐句检查语法和说话人希望传达的意思。':'点两条原话切换焦点，拖动拨片交换两张解读卡。再盖住或露出提示词，看同一表达在两个场景里能否照搬。',[
        C('焦点',[left,right],k%2),R(focus?'词块顺序':'解读顺序',1,2,start+1,'组'),C('词语',['遮盖','显示'],1)
      ],'对照原意',([a,z,h],show)=>{
        const swap=z-1,see=show||h,colour=show?swap?red:jade:navy;
        const art=bg('#e2ecf1')+r(2,i=>{
          const y=6+i*76,j=i^swap,c=a===i?navy:paper,text=focus?parts[i][0]+'~'+letters[j]+'~'+parts[i][2]:notes[i],
          example=see?text:text.replace(/~[^~]+~/,' ____ ');
          return tap(0,i,b(6,y,348,71,a===i?paper:'#eff4f6',8,a===i?navy:'#ccdedf',1.8)+
            b(10,y+4,93,28,c,7)+fit(56,y+23,[left,right][i],84,a===i?paper:navy,13)+
            l(106,y+18,122,y+18,teal,2)+p('M118 '+(y+14)+'l6 4l-6 4Z',teal)+
            b(127,y+4,222,28,show?swap?blush:mint:milk,7)+fit(238,y+24,focus?['说法一','说法二'][i]+' · '+letters[j]:letters[j],211,colour,15)+
            tap(2,1-h,b(10,y+35,339,32,paper,5)+em(180,y+57,see&&(a===i||show),example,327,17)));
        })+l(126,178,234,178,teal,5)+grip(126+108*swap,178,1,108)+
          tap(1,1,t(61,183,focus?'词组一':'解读一',navy,15))+tap(1,2,t(300,183,focus?'词组二':'解读二',navy,15));
        return [art,[left,right][a]+' · '+(focus?clean(parts[a][0]+letters[a^swap]+parts[a][2]):letters[a^swap]),
          (!swap?'两处都相符。':'上句用「'+good+'」，下句用「'+miss+'」。')+why];
      });
      return;
    }
    return timing(row);
  }
  function timing(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===55){
      if(type==='week'){
        const [task,mask,unit]=tag.split('/'),observed=Array.from(mask);
        if(!/^[01?]{7}$/.test(mask))throw Error(id);
        lab(id,title,model,'从周一开始逐日打开记录。绿色表示当天做过，横线表示当天没做，问号表示缺记录。再换一个说法，检查「'+task+'」。',[
          R('查到第',1,7,3,'日'),C('写下',opts,k%2),C('依据',['自己读','点亮线索'])
        ],'核对周历',([v,j,h],show)=>{
          const n=observed.slice(0,v).filter(x=>x==='1').length,lost=observed.slice(0,v).filter(x=>x==='?').length,ok=j===order;
          const art=bg()+r(2,i=>tap(2,1-h,b(8,5+i*29,344,26,paper,5)+em(180,24+i*29,show||h,notes[i],321,16)))+
            r(7,i=>{
              const x=33+i*49,m=observed[i],opened=i<v,c=!opened?'#e3e9ed':m==='1'?mint:m==='?'?milk:paper;
              return tap(0,i+1,b(x-21,64,42,53,c,6)+t(x,82,'一二三四五六日'[i],ink,13)+
                (!opened?d(x,100,3,'#a6bdc6'):m==='1'?p('M'+(x-9)+' 99l6 6l12 -12','none',jade,3):t(x,106,m==='?'?'?':'—',ochre,17)));
            })+
            l(33,132,327,132,'#adbfbd',3)+l(33,132,33+(v-1)*49,132,jade,4)+grip(33+(v-1)*49,132,0,49)+
            fit(180,160,'有记录做过 '+n+' 天 · 缺 '+lost+' 天 · '+unit,330,ink,14)+
            tap(1,1-j,b(8,166,344,29,show?ok?jade:red:navy,7)+fit(180,186,opts[j],326,paper,16));
          return [art,'查到周'+'一二三四五六日'[v-1]+' · '+task,(v===7?'':'再把记录查到周日。')+(ok?'表述正确。':'完整记录支持 '+good+'。')+why];
        });
        return;
      }
      const [task,from,tail,target,unit,step]=tag.split('/'),a=+from,z=+tail,goal=+target,inc=+step;
      const stamp=x=>unit==='时'?Math.floor(x/60)+':'+('0'+x%60).slice(-2):x+unit;
      const length=x=>x+(unit==='时'?'分钟':unit==='年'?'年':unit==='月'?'个月':unit);
      const span=z-a;
      if(!(span>0&&goal>=a&&z>=goal&&!(span%inc)&&!((goal-a)%inc)))throw Error(id);
      lab(id,title,model,'在记录中找到「'+task+'」，用黄钮标出它的位置。两色标尺把整段时间切成前后两段。换一张下方的英文答条，核对它回答的是哪一段。',[
        R('从 '+stamp(a)+' 起',0,span,0,unit==='时'?'分钟':unit,inc),C('答条',opts,k%2),C('词语',['原文','标出时间'])
      ],'对照记录',([v,j,h],show)=>{
        const x=32+296*v/span,ok=v+a===goal,ans=j===order,fill=show?ok?jade:red:blue;
        const art=bg('#e5f1ed')+r(2,i=>tap(2,1-h,b(8,4+i*29,344,26,paper,6)+em(180,23+i*29,show||h,notes[i],321,16)))+
          fit(180,83,task+' · '+stamp(v+a),166,fill,15)+fit(48,83,stamp(a),82,ink,14)+fit(312,83,stamp(z),82,ink,14)+
          b(32,92,296,13,'#e7a968',3)+b(32,92,x-32,13,teal,3)+r(9,i=>l(32+i*37,92,32+i*37,104,paper,1))+
          (show?l(32+296*(goal-a)/span,89,32+296*(goal-a)/span,110,ink,3):'')+grip(x,99,0,296*inc/span)+
          b(8,121,166,31,mint,8)+b(186,121,166,31,milk,8)+fit(91,142,'之前 '+length(v),153,jade,15)+fit(269,142,'之后 '+length(span-v),153,ochre,15)+
          tap(1,1-j,b(8,159,344,35,show?ans?jade:red:navy,7)+fit(180,182,opts[j],325,paper,16));
        return [art,stamp(v+a)+' · '+opts[j],(ok&&ans?'时间和答条都合适。':(ok?'':task+'是 '+stamp(goal)+'。')+(ans?'':'试用 '+good+'。'))+why];
      });
      return;
    }
    return syntax(row);
  }
  function syntax(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===56){
      const words=s1.split('/'),roles=s2.split('/'),n=words.length,target=+type;
      if(n!==roles.length||target<1||target>n||n>5)throw Error(id);
      lab(id,title,model,'沿着句子移动黄钮，也可以直接点选词块。给「'+tag+'」找到对应位置，翻看该处的语法作用，再换下方的说明。',[
        R('词块',1,n,1+(k+target)%n,'号'),C('说明',opts,k%2),C('提示',['只看句子','标出成分'])
      ],'核对成分',([v,j,h],show)=>{
        const x=32+296*(v-1)/(n-1),w=342/n,i=v-1,u=9+(i+.5)*w,ok=target===v,ans=j===order;
        const art=bg('#eff4ee')+b(8,5,344,32,navy,6)+fit(180,27,tag,326,paper,16)+
          r(n,q=>{
            const xx=9+q*w,c=show&&q+1===target?mint:i===q?milk:paper;
            return tap(0,q+1,b(xx+1,46,w-2,45,c,5,i===q?ochre:'#91aeac',1.6)+
              fit(xx+w/2,73,words[q],w-7,ink,17));
          })+p('M'+u+' 94Q'+u+' 108 '+x+' 108','none',ochre,2)+
          l(32,108,328,108,teal,3)+grip(x,108,0,296/(n-1))+
          tap(2,1-h,b(27,128,306,28,show&&!ok?blush:mint,8)+fit(180,148,words[i]+' · '+(h||show?roles[i]:'点开看作用'),296,ink,16))+
          tap(1,1-j,b(8,162,344,32,show?ans?jade:red:navy,8)+fit(180,184,opts[j],324,paper,16));
        return [art,'第 '+v+' 块 · '+words[i],(ans&&ok?'位置和分析一致。':'找「'+words[target-1]+'」，再选「'+good+'」。')+why];
      });
      return;
    }
    return clause(row);
  }
  function clause(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===57){
      const [lead,ending]=tag.split('/'),bits=s2.split('/');
      const endmark=ending||'.';
      if(bits.length!==2)throw Error(id);
      const result=(a,j)=>{
        const ts=a?[bits[1],bits[0]]:bits;
        return lead+' '+(opts[j]==='∅'?'':opts[j]+' ')+ts.join(' ')+endmark;
      };
      lab(id,title,model,'先读原话。点选连接词，按住金色词块横向拖动一个格，试试主语和谓语换位后整句怎样读。切到「标主语」追踪从句主语。',[
        C('接入',opts,k%2),R('语序',1,2,1+Math.floor(k/2)%2,'组'),C('提示',['先拼句','标主语'])
      ],'核对转述',([j,v,h],show)=>{
        const a=v-1,ok=j===order,highlight=show||h,parts=a?[bits[1],bits[0]]:bits;
        const art=bg('#e8edf4')+b(8,6,344,33,paper,7)+em(180,29,highlight,s1,325,16)+
          b(9,47,209,33,navy,7)+fit(113,70,lead,197,paper,16)+
          tap(0,1-j,b(225,47,126,33,show?ok?jade:red:violet,8)+fit(288,70,opts[j],112,paper,16))+
          p('M287 81V87H90V94','none',teal,2)+p('M85 90L90 96L95 90Z',teal)+
          r(2,i=>drag(1,b(9+i*174,96,168,37,i===a?gold:paper,8,show&&a?red:ochre,1.4)+
            fit(93+i*174,120,parts[i],153,ink,16),i?-174:174))+
          tap(2,1-h,fit(93+174*a,150,highlight?'从句主语':'拖动换位',154,navy,13))+
          p('M153 141H200M192 136L200 141L192 146M161 136L153 141L161 146','none',jade,1.8)+
          tap(1,2-a,b(6,160,348,34,show?ok&&!a?mint:blush:paper,6)+fit(180,183,safe(result(a,j)),333,ink,16));
        return [art,result(a,j),(ok&&!a?'连接和语序都合适。':'试读 '+result(0,order)+' ')+why];
      });
      return;
    }
    return rules(row);
  }
  function rules(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===58){
      const [setting,task]=tag.split('/'),pics=['tree','night','book','people','chat','sport','map','plant','clock','screen','meal','work','road'];
      if(!task||!pics.includes(type))throw Error(id);
      const sign=type==='plant'||type==='tree',book=type==='book',quiet=type==='night'||type==='chat',clock=type==='clock';
      lab(id,title,model,'看左边的情境和提示牌。把规则从原文切换到目的，选一个现场做法，再拖动黄钮试行。对照观察栏，看看有没有解决原来的问题。',[
        C('牌面',['规则原文','现场需要']),C('选择',opts,k%2),R('试行',0,1,0,'次')
      ],'检查行动',([i,j,v],show)=>{
        const ok=j===order,done=v&&ok,ink2=v?done?jade:red:navy;
        const scene=b(9,48,106,96,sky,7)+b(10,125,104,18,'#97be88',4)+
          at(22,79,badge(type),1.05)+person(89-v*13,128,orange,.86)+
          (sign?b(47,118,22,21,teal,3)+b(45,116,26,4,jade,2)+
            at(done?55:88,done?122:130,b(0,0,9,6,paper,1,ink,1),1,-17):'')+
          (book?r(3,n=>b(16+n*12,121-(done?0:n*2),9,15,done?jade:blue,1,ink),1):'')+
          (quiet&&!done?r(3,j=>p('M'+(72-7*j)+' '+(97-j*4)+'q-5 5 0 '+(10+j*5),'none',coral,2)):'')+
          (clock?l(71,73,71+(done?21:4),73,teal,4):'')+fit(62,70,setting,96,navy,15);
        const art=bg()+tap(0,1-i,b(8,6,344,35,navy,7)+fit(180,29,notes[i],328,paper,16))+scene+
          tap(1,1-j,b(122,48,229,49,paper,7)+fit(236,66,task,217,ochre,13)+fit(236,87,opts[j],216,ink,16))+
          b(122,102,229,42,v?done?mint:blush:milk,6)+fit(236,119,v?(ok?'符合现场需要':'还有问题'):'准备试行',216,ink2,14)+
          fit(236,137,v?(ok?'已照顾到 · '+setting:'再看 · '+s2):'拖动下方黄钮',219,ink2,14)+
          l(98,172,262,172,teal,4)+grip(98+v*164,172,2,164)+tap(2,0,t(48,178,'原状',navy,14))+tap(2,1,t(310,178,'试行',navy,14));
        return [art,setting+' · '+opts[j],(ok?'符合要求。':'可换成 '+good+'。')+why];
      });
      return;
    }
    return indexLab(row);
  }
  function indexLab(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===59){
      const words=[s1,s2],deck=[...words,good].sort(),slot=deck.indexOf(good),number=type==='ix',goal=number?Number(tag)-1:slot;
      if(new Set(deck).size!==3||!number&&s1>s2)throw Error(id);
      const compare=(x,y)=>{
        let n=0;
        while(n<x.length&&x[n]===y[n])n++;
        const mark=t=>t.slice(0,n)+'~'+(t[n]||'·')+'~'+t.slice(n+1);
        return [mark(x),mark(y),n+1];
      };
      const label=number?'查到哪栏':'插入第';
      lab(id,title,model,number?'按这张练习用索引找到「'+good+'」。上下拖动书签核对栏目，点页角展开每栏的用途。示例页码仅用于本次演练。':'把「'+good+'」插进词表，向上或向下拖动词卡。右侧分别与两个原词比较，点开卡片找最先不同的字母。圆点表示单词已经结束。',[
        R(label,1,3,(k+goal+1)%3+1,number?'号':'行'),C('核对',['自己查','打开索引'])
      ],'查找位置',([v,h],show)=>{
        const focus=v-1,see=show||h,ok=focus===goal,lines=number?[s1,s2,miss]:[...words];
        if(!number)lines.splice(focus,0,good);
        const art=bg('#cfdfd6')+b(6,9,348,182,'#7f5a39',10)+b(11,4,338,178,ivory,6)+l(177,10,177,177,'#d2bc8b',3)+
          fit(89,26,number?'查 '+good:'字母词表',143,navy,16)+l(20,35,168,35,'#dfccac',1)+
          r(3,i=>{
            const y=43+45*i,hit=i===focus,c=show&&hit?ok?mint:blush:hit?gold:paper;
            const tab=b(18,y,147,38,c,6,hit?ochre:'#e4d4b4',1.3)+fit(93,y+25,number?lines[i].split(':')[0]:lines[i],136,ink,16);
            return hit?drag(0,tab,45,true):tap(0,i+1,tab);
          })+
          tap(1,1-h,b(185,12,156,162,paper,6)+
            (number?at(244,19,badge('book'))+fit(262,82,lines[focus].split(':')[0],144,navy,15)+
              fit(262,106,see?lines[focus].split(':')[1]:'点这里展开',145,jade,15)+fit(262,149,good,146,ink,16):
              r(2,i=>{
                const [one,two,n]=compare(words[i],good),y=30+81*i;
                return fit(262,y,see?'先比第 '+n+' 位':'和原词 '+(i+1)+' 比',139,teal,14)+
                  em(262,y+25,see,one,141,17)+em(262,y+47,see,two,141,17);
              })));
        return [art,'第 '+v+' 行 · '+lines[focus].split(':')[0],(ok?'位置正确。':'应在第 '+(goal+1)+' 行。')+why];
      });
      return;
    }
    return contrast(row);
  }
  function contrast(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===60){
      const [hinge,topic]=tag.split('/');
      const arc=type==='down'?-1:type==='up'?1:0,neutral=!arc;
      lab(id,title,model,'先看第一段，猜后面会发生什么。推开遮挡，先只看连接词，再看后半句。对照前后两层意思，改写下方的记录。图线只标示叙述方向，不表示分数。',[
        R('展开到',1,3,1,'步'),C('记录',opts,k%2),C('词句',['自己读','标出变化'])
      ],'检查转折',([v,j,h],show)=>{
        const more=v===3||show,clue=v>=2||show,seen=show||h,endY=neutral?97:97-arc*22;
        const art=bg('#ebf2f5')+tap(2,1-h,b(7,4,346,34,paper,5)+em(180,27,seen,s1,328,16))+
          tap(0,3,b(7,42,346,34,more?ivory:navy,5)+(more?em(180,65,seen,s2,328,16):t(180,65,'后半句 · 先预测',paper,15)))+
          b(7,82,346,46,'#d3e5e3',7)+at(16,91,badge(type==='up'?'sport':type==='down'?'night':'book'),.7)+
          fit(85,110,topic,75,navy,14)+l(129,105,159,105,teal,3)+
          (more?p('M240 105H265L313 '+(endY*.66+41),'none',arc<0?coral:jade,3)+d(313,endY*.66+41,6,arc<0?coral:jade):'')+
          tap(0,2,b(155,89,89,32,clue?gold:paper,6)+fit(199,111,clue?hinge:'…',84,navy,16))+
          l(36,145,324,145,teal,3)+r(3,i=>tap(0,i+1,d(36+144*i,145,11,paper,teal,2)+t(36+144*i,149,i+1,navy,12)))+grip(36+144*(v-1),145,0,144)+
          tap(1,1-j,b(7,164,346,31,show?j===order?jade:red:navy,6)+fit(180,185,opts[j],326,paper,16));
        return [art,['预读','看连接','核对结尾'][v-1]+' · '+opts[j],(j===order?'抓住了变化。':'更合适的记录是 '+good+'。')+why];
      });
      return;
    }
    return owners(row);
  }
  function owners(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===61){
      const [thing,left,right]=tag.split('/'),targets=[left,right],choices=[good,miss];
      if(!right||notes.some(x=>!x.includes('_')))throw Error(id);
      lab(id,title,model,'点一张名签切换情境。拖动中间的词卡，补全名签下面的话。标出词卡，看后面有没有名词，再确认所属关系。',[
        C('名签',targets,k%2),R('放入',1,2,1+Math.floor(k/2)%2,'号'),C('提示',['读全句','标出词卡'])
      ],'对照两句',([i,v,h],show)=>{
        const val=opts[v-1],ok=choices[i]===val,phrase=notes[i].replace('_','~'+val+'~'),X=82+i*196;
        const art=bg('#edf0e9')+r(2,q=>{
          const sel=i===q,x=82+196*q;
          return tap(0,q,b(x-72,5,144,46,sel?navy:paper,7)+person(x-53,46,q?orange:teal,.77)+fit(x+13,34,targets[q],103,sel?paper:ink,15));
        })+at(162,8,badge(type),.89)+p('M180 46Q180 70 '+X+' 51','none',teal,2)+
          fit(180,78,thing,314,navy,15)+tap(2,1-h,b(8,85,344,40,show?ok?mint:blush:paper,7)+
            em(180,111,h||show,phrase,324,18))+
          l(90,144,270,144,teal,4)+grip(90+180*(v-1),144,1,180)+
          r(2,q=>tap(1,q+1,b(8+174*q,162,170,33,q===v-1?gold:paper,6)+fit(93+174*q,184,opts[q],160,ink,16)));
        return [art,targets[i]+' · '+clean(phrase),(ok?'词卡合适。':'换成 '+choices[i]+'。')+why];
      });
      return;
    }
    return look(row);
  }
  function look(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===62){
      const [object,u,v]=tag.split('/'),A=good.split('/'),B=miss.split('/'),a=+u,j=+v;
      if(A.length!==2||B.length!==2||a>1||j>1)throw Error(id);
      const pic=(a,j)=>{
        const eye=(x,y,sz=4)=>d(x,y,sz,paper,ink,1)+d(x+1,y,sz*.56,ink);
        const wing=(x,y,sz,c)=>ellipse(x,y,sz,sz*.62,c,ink);
        const box=type==='box',body=type==='coat';
        const pet=(c,z,long,spot,tail=false)=>at(74,126,
          r(4,n=>l(-42+25*n,-24,-42+25*n,0,ink,7))+
          (tail?p('M37 -32Q69 -41 63 -67Q55 -77 54 -65','none',c,9):l(34,-31,51,-45,c,8))+
          ellipse(0,-34,52,27,c,ink)+
          (spot?r(4,n=>d(-18+n*15,-38+n%2*13,6,'#784524')):'')+
          d(-40,-56,23,c,ink,1.4)+ellipse(-20,-64,9,long?22:10,ochre,ink)+
          eye(-48,-58)+d(-61,-49,5,ink),z);
        if(type==='dog')return pet(a?ochre:gold,j?1:.66,false,false);
        if(type==='tail')return pet(a?orange:gold,.93,a,false,j);
        if(type==='spots')return at(j?10:0,j?-19:0,pet(gold,.84,true,a))+(j?r(3,n=>l(12,83+10*n,29,83+10*n,teal,2)):'');
        if(type==='bird'||type==='eyes'){
          const eyes=type==='eyes',size=eyes?j:0;
          return r(2,n=>l(49+n*32,84,49+n*32,119,'#754d30',4)+l(49+n*32,119,49+n*32+(size?21:9),119,orange,6))+
            ellipse(67,78,38,30,a&&!eyes?teal:gold,ink)+wing(81,81,25,a&&!eyes?jade:orange)+
            d(44,52,22,gold,ink)+p(j&&!eyes?'M29 47L5 52L29 59Z':'M24 48L12 52L24 56Z',orange,ink)+eye(45,48,eyes&&a?9:5);
        }
        if(type==='legs')return r(2,n=>l(52+n*30,j?56:91,52+n*30,121,j?ochre:navy,4))+
          ellipse(68,j?57:81,46,26,a?paper:navy,ink)+d(36,j?40:64,20,a?paper:navy,ink)+
          eye(32,j?38:62)+p('M18 '+(j?38:62)+'l-16 4l16 6Z',gold);
        if(type==='robot')return r(2,n=>b(49+n*29,88,15,34,navy)+b(30+n*69,55,14,j?51:25,orange))+
          b(46,49,50,52,teal,7,ink)+b(51,9,40,40,navy,a?20:2)+eye(59,31)+eye(82,31);
        if(type==='snow')return d(69,91,j?36:25,paper,navy,1.6)+d(69,41,22,paper,navy,1.6)+eye(62,37)+eye(76,37)+
          p('M70 41L94 44L70 47Z',orange)+r(a?3:1,n=>d(69,76+n*13,4,navy));
        if(type==='melon')return d(68,67,55,'#a6cd80',jade,2)+r(2,n=>d(45+46*n,50,8,a?violet:gold,ink))+
          (j?p('M25 76Q69 124 111 76Z',red,ink):p('M58 77Q68 92 79 77Z',red,ink));
        if(type==='fruit')return at(66,75,d(0,0,30,a?red:'#8ca938',ink)+p('M0 -28Q1 -50 15 -51','none',ink,3)+ellipse(19,-46,11,5,jade),j?1.38:.76);
        if(type==='fish')return at(74,68,(a?ellipse(-9,0,42,26,blue)+p('M26 0L54 -22V22Z',blue)+eye(-33,-4):b(-40,-27,80,54,blue)),j?1.08:.62);
        if(box)return j?b(37,28,76,93,a?ink:blue,4,navy)+b(45,35,60,77,paper,3):b(14,48,117,53,a?ink:blue,10,navy)+l(17,63,127,63,paper,2)+l(114,63,114,76,gold,4);
        if(type==='tower')return b(57,a?22:63,30,a?98:57,ochre)+b(49,a?15:56,46,12,gold,3,ink)+
          (j?d(72,a?37:78,10,paper,navy)+l(72,a?37:78,72,a?29:70,navy,2)+l(72,a?37:78,79,a?37:78,navy,2):'');
        if(['hill','dawn','lake'].includes(type)){
          const h=a?39:87;
          return (type==='dawn'?d(115,j?42:17,15,orange):'')+
            p('M5 125L26 '+h+'L'+(j&&type==='hill'?'56 '+(h+23)+'L79 '+h+'L109 '+(h+25):'106 '+h)+'L135 125Z',jade,ink)+
            (type==='lake'?ellipse(75,105,a?30:26,j?8:22,sky,blue):'');
        }
        if(type==='friends'){
          const hare=(x,z,c)=>at(x,124,ellipse(0,-24,20,24,c,ink)+d(0,-48,15,c,ink)+r(2,n=>ellipse(-7+14*n,-71,5,16,c,ink)+eye(-6+12*n,-49,3)),z);
          return hare(34,a?1:.74,paper)+hare(j?76:108,1,gold);
        }
        return at(68,123,b(-17,-54,12,54,navy)+b(6,-54,12,54,navy)+b(-24,-83,48,46,j?blue:orange,6)+d(0,-98,17,'#efbf85',ink)+
          (a&&body?b(-22,-117,44,7,red,3)+b(-16,-130,32,16,red):'')+
          (type==='glasses'&&a?d(-8,-100,7,paper,ink,2)+d(8,-100,7,paper,ink,2):eye(-6,-99)+eye(6,-99)),type==='height'&&a?1:.79);
      };
      lab(id,title,model,'根据两条线索还原「'+object+'」。每次只换一个特征，观察改变的是哪一处。点图下两张标签也可以更换。',[
        C('第一处',A,k%2),C('第二处',B,Math.floor(k/2)%2),C('原话',['先看','圈重点'])
      ],'核对特征',([x,y,h],show)=>{
        const ok=x===a&&y===j;
        const art=bg('#e3efef')+b(7,6,145,145,sky,8)+b(8,124,143,26,'#bedaac',6)+at(10,8,pic(x,y))+
          b(157,6,196,34,navy,7)+fit(255,29,object,178,paper,16)+
          r(2,i=>tap(2,1-h,b(157,45+i*54,196,49,paper,7)+em(255,75+i*54,show||h,notes[i],184,16)))+
          r(2,i=>tap(i,1-(i?y:x),b(7+i*175,158,171,35,show?((i?y===j:x===a)?mint:blush):milk,8)+fit(92+i*175,181,(i?B[y]:A[x]),159,ink,16)));
        return [art,A[x]+' · '+B[y],(ok?'两处都相符。':'对照 '+A[a]+' 和 '+B[j]+'。')+why];
      });
      return;
    }
    return commands(row);
  }
  function commands(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===63){
      const [task,role]=tag.split('/'),pics={draw:'book',paint:'book',rule:'map',play:'sport',voice:'chat'};
      const mark=(i,x,c,z=1)=>at(x,104,d(0,0,20,paper,c,2)+at(-14,-14,badge(i),.7),z);
      const silent=(art,m)=>'<g class="dictation-line">'+art+'</g><g class="dictation-mask">'+m+'</g>';
      lab(id,title,model,'按两步读口令，也可以遮住原文，分别听两句。拖动回放钮看当前场景，点动作条换方案。检查「'+task+'」时特别留意 '+role+'。',[
        R('回放',1,2,1,'步'),C('动作条',opts,k%2),C('线索',['先执行','标出指令'])
      ],'检查口令',([v,j,h],show)=>{
        const after=v===2,ok=j===order,c=show?ok?jade:red:navy,x=after?259:101;
        const item=pics[type]||type;
        const scene=type==='paint'?r(2,i=>b(61+164*i,90,78,26,i&&!after?paper:(ok===!i?red:blue),3,ink,1)):
          type==='draw'?b(74,82,209,42,paper,3)+p(ok?'M90 109H'+(after?271:142):'M90 103q30 -31 62 0t62 0t57 0','none',blue,3):
          type==='count'?r(5,i=>d(74+53*i,103,17,(ok?i:4-i)===(after?4:0)?gold:paper)+t(74+53*i,108,5-i,ink,16)):
          mark(item,101,blue,after?.74:1)+mark(item,259,jade,after?1:.74)+l(134,105,226,105,teal,3)+person(x,125,orange,.56);
        const art=bg()+r(2,i=>tap(0,i+1,b(8,5+i*32,344,29,v===i+1?milk:paper,6,v===i+1?ochre:'#e2e6e8')+
          silent(em(180,26+i*32,h||show,notes[i],328,16),t(180,26+i*32,'第'+(i+1)+'句',ink,14))))+scene+
          l(101,143,259,143,teal,4)+grip(x,143,0,158)+tap(1,1-j,b(8,164,344,31,c,8)+fit(180,185,opts[j],326,paper,16));
        return [art,task+' · '+opts[j],(ok?'动作和口令相配。':'改成 '+good+'。')+why];
      });
      localReplay(labs[id],notes);return;
    }
    return walking(row);
  }
  function walking(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===64){
      const [start,middle,task]=tag.split('/'),left=type==='L',names=left?[good,miss]:[miss,good];
      if(!task)throw Error(id);
      lab(id,title,model,'从下方的「'+start+'」面朝图上方出发。移动行人到路口，点左右目的地选方向，再走到终点。点原文可标出路线依据。这是练习示意图，路段长度不代表实际距离。',[
        R('走到第',0,6,0,'步'),C('路口转向',['向左','向右'],k%2),C('原文',['自己读','标出依据'])
      ],'核对路线',([v,j,h],show)=>{
        const x=180+(j?1:-1)*Math.max(0,v-3)*40,y=145-Math.min(3,v)*18,ok=j===(left?0:1);
        const art=bg('#deeee8')+r(2,i=>tap(2,1-h,b(7,3+i*27,346,25,paper,5)+em(180,21+i*27,h||show,notes[i],324,15)))+
          r(2,i=>tap(1,i,b(7+224*i,60,122,27,i===j?show?ok?jade:red:navy:paper,5)+
            fit(68+224*i,79,names[i],114,i===j?paper:ink,15)))+
          l(60,98,300,98,'#b5c5cb',15)+l(180,98,180,148,'#b5c5cb',15)+l(60,98,300,98,paper,1,'4 4')+
          l(180,148,180,98,paper,1,'4 4')+l(180,148,180,y+4,teal,4)+
          (v>3?l(180,98,x,98,teal,4):'')+
          (v<3?p('M174 77L180 65L186 77Z',jade):at(j?207:153,98,p('M0 -6L11 0L0 6Z',jade),1,j?0:180))+
          person(x,y+8,orange,.73)+tree(12,147,.62)+tree(348,147,.62)+
          fit(100,126,middle,125,navy,14)+fit(100,146,'路口标记',99,teal,12)+
          fit(262,128,start,135,navy,14)+fit(262,147,'起点',110,teal,12)+
          l(30,176,330,176,teal,3)+r(7,i=>tap(0,i,d(30+50*i,176,7,paper,teal)))+grip(30+50*v,176,0,50);
        return [art,task+' · '+(v===6?'到达 '+names[j]:v<3?'向路口前进':v===3?'在路口':'走向 '+names[j]),
          (ok?'转向相符。':'沿图应去 '+good+'。')+why];
      });
      return;
    }
    return editText(row);
  }
  function editText(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===66){
      lab(id,title,model,'读上方反馈。点草稿中的修改处，选一张批注，拖动把手把这处修改应用到正文。对照底稿复查「'+tag+'」，其余内容保持原样。',[
        C('修订',opts,k%2),R('改稿',0,1,0,'次'),C('标记',['原貌','圈出问题'])
      ],'复查改稿',([j,v,h],show)=>{
        const ok=j===order,orig=s2.split('~'),fixed=orig[0]+'~'+opts[j]+'~'+orig[2];
        const art=bg('#e8f0ed')+b(8,5,344,35,navy,6)+fit(180,28,s1,327,paper,16)+
          tap(0,1-j,b(8,46,344,42,paper,6)+em(180,73,h||show,s2,327,17))+
          fit(74,110,tag,114,navy,14)+l(159,104,309,104,teal,4)+grip(159+150*v,104,1,150)+
          b(8,123,344,37,show?ok?mint:blush:paper,7)+em(180,147,!!v,v?fixed:s2,326,17)+
          tap(0,1-j,b(8,164,344,31,milk,6)+fit(180,185,'拟用 · '+opts[j],322,ink,15));
        return [art,(v?'新稿 · ':'底稿 · ')+clean(v?fixed:s2),(ok?(v?'修改到位。':'选词正确，拖动把手应用。'):'建议用 '+good+'。')+why];
      });
      return;
    }
    return orderFood(row);
  }
  function orderFood(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===67){
      const [who,what]=tag.split('/'),artItem=type==='food'?'meal':'work';
      lab(id,title,model,'听或读两句话。移动订单滑块，区分最初想要、提出替换和最终确认。点收据，决定「'+who+'」的'+what+'应该怎样登记。',[
        R('听到第',1,2,1,'句'),C('收据',opts,k%2),C('证据',['自己听读','标关键词'])
      ],'检查收据',([v,j,h],show)=>{
        const ok=j===order,open=v===2||show;
        const art=bg('#ede5db')+b(8,6,344,72,navy,7)+r(2,i=>tap(i&&!open?0:2,i&&!open?2:1-h,
          i&&!open?t(180,60,'点开后续',paper,16):
          b(12,10+i*33,336,30,i?milk:paper,7)+'<g class="dictation-line">'+em(180,31+i*33,h||show,notes[i],326,16)+'</g><g class="dictation-mask">'+t(180,31+i*33,'先听第'+(i+1)+'句',navy,15)+'</g>'))+
          at(32,90,badge(artItem),1.24)+l(29,168,153,168,teal,4)+grip(29+124*(v-1),168,0,124)+
          fit(122,119,who,81,ink,15)+
          tap(1,1-j,b(171,86,181,103,paper,4)+r(13,i=>d(180+13.5*i,189,3,'#ede5db'))+
            fit(261,107,what,167,navy,15)+l(177,117,346,117,teal,1,'4 4')+
            fit(261,143,opts[j],166,show?ok?jade:red:ink,17)+fit(261,173,open?'回看两句':'暂记',160,ochre,14));
        return [art,who+' · '+opts[j],(ok?'记录吻合。':'改记 '+good+'。')+why];
      });
      localReplay(labs[id],notes);return;
    }
    throw Error('Unknown activity '+id);
  }

  [
    ["english.jieli5b-facility-use-a-written-oo-key-to-disambiguate-two-vowel-groups", "借书面读音表给同写 oo 的词分组", "50-0", "ear", "找 oo，对照 school 与 foot", "m~oo~n", "c~oo~k", "school /uː/", "foot /ʊ/", "moon 和 school 一组，cook 和 foot 一组。相同的 oo 可以有不同读音。"],
    ["english.beijing-three-lower-hear-short-u-in-two-places", "在词首和词中听出相同的短音 u", "50-1", "ear", "找 up 和 bus 中相同的短音", "~u~p", "b~u~s", "词首 /ʌ/", "词中 /ʌ/", "分别听词头和 b 后面的音。相同的短音不必出现在同一位置。"],
    ["english.beijing-three-lower-track-short-e-from-egg-to-desk", "从 egg 和 desk 的不同位置听出同一个短音 e", "50-2", "ear", "用 bed 作参照找相同的短音", "~e~gg", "d~e~sk", "词首 /e/", "词中 /e/", "egg、desk 和 bed 的元音相同，desk 要先听到 d 的音。"],
    ["english.beijing-five-lower-restore-au-aw-or-al-using-word-and-sentence-clues", "读英语短句时结合词义补回 au、aw 或 al", "50-3", "ear", "找字母对。I … a big … .", "dr~aw~", "b~al~l", "画 · aw", "球 · al", "I draw a big ball. 两处的拼写不同。再对照 autumn 开头的 au。"],
    ["english.beijing-five-lower-use-book-and-moon-to-check-an-oo-word-sort", "借 book 和 moon 的读音找出分错组的 oo 词卡", "50-4", "ear", "对准 oo，猜哪张应从 book 组移走", "c~oo~k", "f~oo~d", "book /ʊ/", "moon /uː/", "food 要移到 moon 旁边，cook 留在 book 旁。"],
    ["english.beijing-five-lower-use-out-and-head-as-vowel-clues-for-new-word-cards", "借 out 和 head 拼读同组的 ou 与 ea 英语词卡", "50-5", "ear", "找出与 out 和 head 对应的字母对", "sh~ou~t", "br~ea~d", "out /aʊ/", "head /e/", "先辨认 ou 和 ea，再分别试读 shout 和 bread。"],
    ["english.beijing-five-upper-distinguish-a-heard-homophone-with-context", "用英语句意为同音的 ee 和 ea 熟词选拼写", "50-6", "ear", "I … the blue … . 找同音的两种拼写", "s~ee~", "s~ea~", "看见 · ee", "大海 · ea", "see 和 sea 在这里读音相同。I 后需要动词 see，blue 后说的是大海 sea。"],
    ["english.jieli5a-festival-distinguish-two-ow-model-groups-using-a-written-word-card", "用 cow 和 slow 两个例词核对教材中 ow 的两组", "50-7", "ear", "找 ow，分别跟 cow、slow 比", "t~ow~n", "sn~ow~", "cow /aʊ/", "slow /əʊ/", "town 的 ow 和 cow 一样，snow 则与 slow 同组。这里采用英式标注。"],
    ["english.jieli5a-food-find-the-highlighted-ar-or-er-even-when-a-word-contains-both", "核对词中高亮的 ar 或 er，辨认 farmer 的双组合", "50-8", "ear", "同一个 farmer，先找 ar 再找 er", "f~ar~mer", "farm~er~", "第二格 ar", "第五格 er", "ar 和 er 分处词中和词尾，一个词里可以有两个组合。"],
    ["english.jieli5a-fruit-sort-ea-and-ee-by-written-letter-pattern", "用教材词和新词辨认 ea 与 ee 的拼写位置", "50-9", "ear", "找出 team 和 seed 的字母组合", "s~ea~l", "f~ee~t", "team · ea", "seed · ee", "seal 的 ea 对应 team，feet 的 ee 对应 seed。两个词都含 /iː/。"],
    ["english.jieli5a-jobs-check-ou-with-its-position-and-following-letters", "核对 ou 的字母顺序并用后续字母区分词卡", "50-10", "ear", "先圈 ou，再看紧随其后的字母", "m~ou~th", "cl~ou~d", "ou 后是 th", "ou 后是 d", "两个词都是 o 在前、u 在后，后面的 th 和 d 能帮助区分它们。"],
    ["english.jieli5a-life-check-ir-and-ur-model-groups-with-their-written-spelling", "按 bird 和 nurse 两组例词核对 ir、ur 的实际拼写", "50-11", "ear", "像 bird 还是像 nurse，先找字母对", "sk~ir~t", "t~ur~n", "bird · ir", "nurse · ur", "skirt 的 ir 后有 t，turn 的 ur 后有 n。"],
    ["english.jieli5a-subject-find-the-ai-pattern-within-printed-lesson-words", "在常见词中找到相邻字母 ai 并核对拼写", "50-12", "ear", "找相邻的 ai，比较结尾", "tr~ai~n", "w~ai~t", "-ain", "-ait", "train 和 rain、plain 一样以 ain 收尾，wait 的最后一格是 t。"],
    ["english.jieli5a-time-use-school-and-book-as-two-printed-oo-pronunciation-models", "按 school 和 book 例词识别教材中的两组 oo", "50-13", "ear", "对准 oo，跟 school 和 book 比", "f~oo~d", "c~oo~k", "school /uː/", "book /ʊ/", "food 的 oo 属于 school 组，cook 的 oo 属于 book 组。"],
    ["english.jieli5b-hobby-check-the-ee-letter-sequence-in-the-model-word-cards", "用书面例词核对连续 ee 在单词中的位置", "50-14", "ear", "圈出连续 ee，哪一个在词尾", "sh~ee~p", "tr~ee~", "后面有 p", "词尾是 ee", "sheep 的 ee 后面还有 p，tree 的 ee 在最后两格。"],
    ["english.jieli5b-photo-use-the-written-sound-key-to-match-ow-and-ou-examples", "按给定音标比较 ow 与 ou 两种拼写的例词", "50-15", "ear", "找两个 /aʊ/，比较用的字母", "t~ow~n", "cl~ou~d", "ow /aʊ/", "ou /aʊ/", "town 写 ow，cloud 写 ou，这两个组合在例词中读音相同。"],
    ["english.jieli5b-plans-find-ir-in-the-correct-part-of-a-longer-printed-word", "利用词形边界找出长词中含 ir 的部分", "50-16", "ear", "找出复合词前一段的 ir", "sk~ir~t pocket", "sh~ir~t collar", "skirt", "shirt", "在 skirt pocket 和 shirt collar 中，ir 都在第一个词里，别跨过空格取字母。"],
    ["english.jieli5b-room-link-new-written-ai-and-ay-words-to-the-given-vowel-card", "用带音标的书面卡发现 ai 与 ay 的同音例词", "50-17", "ear", "定位 /eɪ/，留意末尾的 y", "r~ai~n", "pl~ay~", "ai /eɪ/", "ay /eɪ/", "rain 和 play 的元音相同。对照 pen 中的 /e/，读音就变了。"],
    ["english.jieli5b-season-sort-written-ea-words-using-two-given-sound-models", "借给定读音卡区分 ea 的两个例词组", "50-18", "ear", "同写 ea。跟 see 还是跟 bed 同组", "t~ea~m", "r~ea~dy", "see /iː/", "bed /e/", "team 中的 ea 是 /iː/，ready 的第一个元音是 /e/。"],
    ["english.jieli5b-weekend-pair-written-ar-examples-with-their-given-vowel", "用书面音标把同写 ar 的词分到正确例组", "50-19", "ear", "找 ar。两张都跟 star 同组吗", "c~ar~", "w~ar~m", "star /ɑː/", "law /ɔː/", "按本卡的英式标音，car 与 star 同组，warm 与 law 同组。"],
    ["english.beijing-six-upper-classify-three-sounds-of-ear", "用 bear、hear 和 learn 三个参照词核对 ear 的读音", "50-20", "ear", "找 ear。比 bear、hear、learn", "p~ear~", "n~ear~", "bear /eə/", "hear /ɪə/", "按这组英式标音，pear 对应 bear，near 对应 hear，learn 中的 /ɜː/ 另成一组。"],
    ["english.fj6b-spell-p35", "比较熟词里同一个元音字母的读法", "50-21", "ear", "圈 a。末尾多出 e 的词读音有何变化", "c~a~p", "c~a~pe", "/æ/", "/eɪ/", "cap 和 cape 首尾辅音相同，元音不同。第二张末尾的 e 不单独发音。"],
    ["english.fltrp-wusi-six-lower-distinct-vowel-group", "按英文发音表将不同拼写的相同元音归组", "50-22", "ear", "用 kite 作参照找 /aɪ/", "t~i~me", "fl~y~", "i…e /aɪ/", "y /aɪ/", "time 和 kite 的 i 都读 /aɪ/，fly 词末的 y 也发这个音。"],
    ["english.fltrp-seven-upper-distinct-vowel-glide", "对照英语语音表辨认双元音和相同尾音的不同元音", "50-23", "ear", "保留起音和尾音，找变了的元音", "m~i~ce", "m~ou~se", "/aɪ/", "/aʊ/", "两词都以 m 的音开头，以 s 的音收尾。中间的双元音从 /aɪ/ 变到 /aʊ/。"],
    ["english.pep-seven-lower-distinct-letter-pair", "用英语读音表识别相同字母组合的不同元音", "50-24", "ear", "圈出 ow，哪张和 cow 同组", "t~ow~n", "gr~ow~", "cow /aʊ/", "slow /əʊ/", "town 与 cow 同组，grow 的 ow 对应 slow 中的元音。"],
    ["english.pep-seven-lower-distinct-short-vowel", "从英语读音表核对同一元音字母的不同读法", "50-25", "ear", "找 a，比较 hat 和 late", "h~a~t", "l~a~te", "jam /æ/", "day /eɪ/", "hat 的元音和 jam、map 一样，late 中的 a 读 /eɪ/。"],
    ["english.yilin-seven-upper-distinct-vowel-pair", "按英语元音表辨认相近元音的区别", "50-26", "ear", "找元音字母，跟 day、play 比", "g~a~me", "t~i~me", "day /eɪ/", "my /aɪ/", "game、day、play 都读 /eɪ/，time 的元音是 /aɪ/。"]
  ].forEach(install);
  [
    ["english.read-english-email-header-and-reply-to-the-original-sender", "根据英文邮件字段确定回信人、收件人与主题", "51-0", "reply", "Bo/Eva/回复原主题", "来信 From Eva · To Bo · Art show", "About the art show", "I can bring a picture.", "I can join the swim team.", "来信的 From 成为回信的收信人。画展主题保留在回信里。"],
    ["english.write-and-hand-over-an-english-birthday-card", "写有称呼与署名的英文生日卡并向收卡人致意", "51-1", "send", "Ali/May/生日卡", "Ali 给过生日的 May 写卡片", "It's your birthday!", "Have a wonderful day!", "Happy birthday to me!", "称呼指向寿星，落款是送出祝福的人。"],
    ["english.jieli6a-address-a-note-of-care-to-the-right-person", "写英语慰问信时把称呼、关心和署名对应起来", "51-2", "send", "Sam/Kim/慰问信", "Sam 听说同学 Kim 生病了", "I'm sorry you're ill.", "I hope you feel better soon.", "I am ill, too. Look after me.", "关心的对象是 Kim。you 承接称呼里的收信人。"],
    ["english.write-a-short-family-thank-you-card-with-sender-and-recipient", "为家人写明称呼、具体感谢和署名", "51-3", "send", "Jay/Dad/感谢卡", "Jay 要谢谢爸爸帮他修好书桌", "Thank you for your help.", "Now I can use my desk again.", "Thanks for the delicious cake.", "点出修过的桌子，才能对应这次具体的帮助。"],
    ["english.postcard-reply-switch-addressee-signature-and-delivery-address", "回英文明信片时写对称呼、署名和收件地址", "51-4", "reply", "Leo/Ann/回寄地址", "Ann 从 6 Hill St 寄卡给 Leo", "Thanks for the beautiful card.", "I'll send mine to 6 Hill St.", "Please send it to Leo.", "回寄时收信人变成 Ann，应使用 Ann 的地址。"],
    ["english.pep-seven-upper-distinct-card-relations", "用英语生日卡称呼和落款确认祝福方向", "51-5", "send", "Jim/Bea/祝福方向", "Jim 要给 Bea 庆祝生日", "A card for your special day.", "Happy birthday, Bea!", "Happy birthday, Jim!", "祝福语里的名字应和称呼相同。Jim 写在落款处。"],
    ["english.beijing-three-upper-address-a-spring-festival-card-and-sign-it", "给英文春节卡放对收信人、祝福和署名", "51-6", "send", "Lin/Sue/春节贺卡", "Lin 给笔友 Sue 送新春祝福", "Happy Chinese New Year!", "Best wishes to your family!", "Have a nice summer holiday!", "把节日、收信人和写信人同时对照，确认贺词适合这个节日。"],
    ["english.beijing-five-lower-write-a-flower-card-for-the-recipient-and-occasion", "把节日送花图改写成称呼和祝愿相配的英语小卡", "51-7", "send", "Tim/Mum/送花卡", "Tim 送花给妈妈庆祝母亲节", "These flowers are for you.", "Happy Mother's Day!", "Good luck with the match!", "用 you 承接称呼中的 Mum，祝愿和鲜花的场合相配。"],
    ["english.jieli5b-combined-hi-friend-from-and-him-in-a-labelled-note", "用 Hi 称呼朋友，用 From 标署名并用 him 指对方", "51-8", "reply", "Eva/Max/代词指向", "Eva 写给 Max，询问他弟弟 Tom", "How is Tom?", "Say hi to him for me.", "Say hi to her for me.", "Hi Max 是称呼，From Eva 是署名。him 在这里指 Tom。"],
    ["english.pep5b11-scene-p34", "给异地朋友回信时保留本地季节", "51-9", "reply", "Bo/Zoe/本地季节", "Zoe 在夏天写来信，Bo 当地正是冬天", "Thanks for your summer photos.", "It's winter here now.", "It's summer here too.", "回信的 here 指 Bo 所在地，不能把对方的当地季节照搬过来。"],
    ["english.fltrp-wusi-six-upper-distinct-pen-pal", "为英文笔友信补上与家庭主题相符的提问和结尾", "51-10", "reply", "Lee/Jo/家庭话题", "Lee 回 Jo 的家庭介绍，想知道她家有几人", "There are four people in my family.", "How many are in yours?", "How far is your school?", "yours 承接对方的家庭，末尾的问题延续原来的通信话题。"],
    ["english.saving-letters-distinguish-request-from-reader-reply", "从英文来信的称呼与内容分清征集人和回信人", "51-11", "reply", "Ava/Kai/征集与回信", "Kai 写给 Ava 征集社团名称", "Thanks for asking for ideas.", "How about the Star Club?", "Please ask Ava for a name.", "征集者 Kai 收回信，Ava 在回信中给出自己的建议。"],
    ["english.she54-six-upper-distinct-postcard-sides", "区分英文明信片的旅行留言和收件地址", "51-12", "post", "Jo/Ben/地址与留言", "Jo 在旅行，给住在 9 Lake Rd 的 Ben 寄卡", "I saw a lake today.", "Wish you were here!", "Ben, 9 Lake Rd", "地址填在收件栏。明信片正文用来写见闻和问候。"],
    ["english.write-an-english-saving-tip-for-a-specific-place-and-reader", "把英语节能材料整理成有对象和条件的读者来信", "51-13", "send", "Lin/Ed/读者来信", "Lin 给编辑 Ed 建议在无人时关闭教室灯", "I read your report on saving energy.", "Turn lights off in empty rooms.", "Keep all rooms dark all day.", "in empty rooms 限定建议的适用条件，原建议不适用于所有房间。"],
    ["english.adapt-a-model-reply-with-own-facts-and-reader", "仿照英语回信的结构，用自己的信息回答来信者", "51-14", "reply", "Kim/Pat/据实回信", "Pat 喜欢跑步，来信问喜欢游泳的 Kim", "You asked about my hobby.", "I like swimming.", "I love running, too.", "回信可模仿句式，个人爱好要根据 Kim 的实际情况写。"],
    ["english.bnu8l-order-an-advice-email-by-acknowledgement-action-and-followup", "按理解难处、提出做法和约定后续组织英语建议邮件", "51-15", "send", "Meg/Leo/约定后续", "Leo 苦于记单词，Meg 建议做卡片并回报", "I know it's hard. Try word cards.", "Tell me how it goes on Friday.", "You must know every word now.", "先理解困难，再提可尝试的做法，最后约一个具体的反馈时间。"],
    ["english.bnu8l-revise-an-advice-email-closing-to-invite-an-observable-update", "把英语建议邮件的结尾改成可回报的尝试邀请", "51-16", "send", "Ray/Sue/邀请反馈", "Ray 想邀请 Sue 试试短时练习并报告结果", "Try five minutes each day.", "Would you tell me if it helps?", "It always works for everyone.", "询问实际效果才能形成可回报的约定，效果不能事先保证。"],
    ["english.reconstruct-a-trip-email-from-completed-stops", "从英语行程记录重建旅行经历邮件", "51-17", "send", "Tim/Kit/旅行顺序", "Tim 告诉 Kit 行程，先看塔，再坐船", "We visited the tower first.", "Then we took a boat.", "We had taken a boat before that.", "then 延续事件次序，before that 会把船程放到参观之前。"],
    ["english.sflep-eight-upper-align-an-email-subject-with-its-closing-question", "让英文私人邮件的主题行和文末征询意见的问题相互照应", "51-18", "send", "Lou/Sam/主题和征询", "Lou 写给 Sam，主题是班级野餐地点", "Subject — Where to have our picnic", "Which place would you choose?", "What shall we wear?", "结尾的问题应让对方回答主题行提出的地点选择。"],
    ["english.sh8-help-revise-a-polite-permission-email-without-reporting-approval-in-advance", "把英语活动邮件改成清楚礼貌的申请并保留审批状态", "51-19", "send", "Ann/Ms Li/申请待批", "Ann 向李老师申请参加演讲，尚未获批", "May I join the speech contest?", "I look forward to your reply.", "Thank you for approving my place.", "提出申请后等待答复，用词须保留尚未批准这一事实。"],
    ["english.yilin-eight-upper-distinct-protection-letter", "给英文动物保护信补上有材料依据的具体请求", "51-20", "send", "Max/Ana/据实请求", "Max 看到池边有废网，请公园管理员 Ana 帮忙", "I saw an old net by the pond.", "Could your team remove it?", "Please close every park now.", "请求须对应已经发现的废网，现有材料无法说明所有公园都应关闭。"],
    ["english.bnu-nine-upper-close-an-advice-letter-with-a-real-follow-up", "用英语建议信结尾邀请反馈并避免保证建议一定奏效", "51-21", "send", "Jay/Bo/建议信结尾", "Jay 给 Bo 推荐跟读，并想听听实际效果", "Reading along may help.", "Let me know how it goes.", "This will solve everything.", "may 保留可能性。反馈邀请与建议的语气相符。"],
    ["english.fl54-nine-revise-a-reply-to-say-what-to-do-and-avoid", "修改英语建议信时补齐可做的事和应避免的事", "51-22", "send", "Tom/Mia/正反建议", "Tom 提醒 Mia 练习时先试读，别一开始就翻译", "Try reading the story aloud.", "Don't translate every word first.", "Translate it all before you read.", "肯定句给出可做的事，否定祈使句补充需要避免的做法。"],
    ["english.fltrp-wusi-nine-distinct-host-mail", "给英文寄宿家庭邮件安排来意、追问和致谢的位置", "51-23", "send", "Leo/Mrs Wu/寄宿询问", "Leo 向寄宿家庭确认到达时间并致谢", "I'm writing to ask about my visit.", "May I come at six? Thank you.", "I'll come at six. Goodbye.", "来意后提出具体问题，再表达感谢。直接宣布时间没有得到确认。"],
    ["english.shanghai-wusi-nine-upper-distinct-formal", "按收信人和目的把英文校园提案写得正式得体", "51-24", "send", "Mae/Mr Lu/正式提案", "Mae 想向校长建议午间开放阅览室", "I am writing about the reading room.", "Could we open it at noon?", "Open it at noon, OK?", "称呼、说明来意和委婉建议共同构成面向校长的正式提案。"],
    ["english.yilin-nine-upper-distinct-advice-with-two-constraints", "根据英语求助信保留写信人想兼顾的两个目标", "51-25", "send", "Ian/Eve/兼顾目标", "Ian 向 Eve 求助，希望兼顾练球和复习", "I need time to study and train.", "How can I make time for both?", "How can I stop training?", "both 承接复习和练球。只要求取消练球就丢掉了一个目标。"]
  ].forEach(install);
  [
    ["english.polite-invitation-decline", "在接受或婉拒邀请时回应核心安排", "52-0", "court", "确认能否参加", "Can you play ~at four~?", "Sorry, I have class ~then~.", "I can't come at four.", "I will be there at four.", "then 回指四点，时间冲突说明无法参加。"],
    ["english.jieli6a-write-an-invitation-that-leaves-a-choice-to-the-reader", "英语邮件中把自己的计划写成请对方回应的邀请", "52-1", "note", "把个人计划变成邀请", "I plan to visit the museum.", "I'd like to ~come too~.", "Would you like to join me?", "I will go by bus.", "把同行的愿望写成可以回答的问题，对方就有机会作出回应。"],
    ["english.sflep-nine-upper-invite-an-audience-without-expecting-an-immediate-answer", "用英语邀请观众看短剧并给对方留出核对安排的时间", "52-2", "note", "留出查安排的时间", "Come to our play ~next week~.", "I need to ~check my calendar~.", "Let me know tomorrow.", "Answer right this minute.", "对方需要核对安排，预留答复时间合适。"],
    ["english.reply-to-party-invitation-with-rsvp-details", "用简短英语回复邀请并确认需带物品和时间", "52-3", "clock", "带画笔到场/8/30/570/540/5", "Please come at ~nine~ with a brush.", "The class begins at ~nine thirty~.", "My brush is ready.", "No brush needed.", "九点带画笔到，九点半开始。要同时回应时间和物品。"],
    ["english.beijing-three-lower-decline-an-invitation-with-one-conflict", "用英语说明周末哪项安排和同伴的邀请撞了时间", "52-4", "clock", "冲突时刻/14/0/960/930/5", "Play at ~three thirty~ on Sunday?", "Music class is from ~three to four~.", "Sorry, I have class.", "See you then!", "邀请落在已有课程内，距离下课还有半小时。"],
    ["english.fltrp-eight-upper-distinct-comfort-choice", "用英语安慰同伴时给出可以拒绝的邀请", "52-5", "chat", "给对方选择", "I'm feeling ~sad~ today.", "Would some ~quiet~ time help?", "Join us if you like.", "You must play with us.", "if you like 把是否参加留给对方决定。"],
    ["english.jieli4-review2-keep-a-current-action-destination-and-invitation-in-order", "分清前一格眼下的动作、后一格目的地和邀请答复", "52-6", "chat", "接下来去哪里", "I'm ~packing~. Off to the ~park~. Join me?", "Yes, please!", "The park. I can join.", "Stay home to pack.", "packing 是眼下的动作，去向由 off to 指明，末尾的 Yes 表示接受。"],
    ["english.food-offer-polite-choice", "听懂食物邀请并说出接受的选择", "52-7", "food", "听出接受的食物", "Would you like fruit or ~bread~?", "~Bread~, please.", "Some bread, please.", "Some fruit, please.", "从回应里听出 bread，别把第一个提议当成已经接受的食物。"],
    ["english.guest-host-offer-thank-boundary", "做客时辨认邀请、回应和致谢的次序", "52-8", "food", "做客时下一句", "May I have a ~cookie~, please?", "Sure. ~Here you are~.", "Thank you!", "Would you like a cookie?", "请求饼干并听到递给自己的话后，接着表达谢意。"],
    ["english.invite-partner-join-action", "邀请同伴一起做事并回应", "52-9", "chat", "如何答应同行", "Let's ~draw together~.", "I have my pencils ~ready~.", "OK! Let's start.", "I'd rather draw alone.", "together 是一起做的邀请，表示愿意后接开始行动。"],
    ["english.pep-three-lower-distinct-polite-decline", "在英文餐桌邀请中分别表达接受和婉拒", "52-10", "food", "分别回应两种食物", "Cake? ~No, thanks~.", "Milk? ~Yes, please~.", "Milk only.", "Cake only.", "婉拒对应蛋糕，接受对应牛奶，两个回应各有对象。"],
    ["english.beijing-five-upper-reply-about-going-and-self-care", "分两步回答英语邀请中的参加意愿和自理能力", "52-11", "chat", "能否自己出行", "Will you come? Can you come ~alone~?", "~Yes~, but I ~need help~ to get there.", "Willing, but needs help.", "Can come alone.", "第一处问愿不愿意，第二处才问能否独自前往。"],
    ["english.jieli5a-food-match-a-menu-question-to-a-request-and-an-offer", "在用餐对话中区分问偏好、发出邀请和请求菜品", "52-12", "food", "辨认来客的请求", "What would you ~like~?", "~Could I have~ some rice?", "A request for rice.", "An offer of rice.", "询问偏好后，来客用 Could I have 请求米饭。"],
    ["english.pep-five-upper-original-still-an-option", "找出拒绝一个邀请以后仍可参加的活动", "52-13", "court", "最后参加的活动", "No football? How about ~chess~?", "Great! I'll get the ~board~.", "They will play chess.", "They will play football.", "拒绝足球后接受了下棋的建议，拿棋盘是后续线索。"],
    ["english.pep5b11-reply-p29", "从邀请卡分栏找出回复要求", "52-14", "note", "何时答复邀请", "Our party is on ~Friday~.", "Please reply ~by Tuesday~.", "By Tuesday.", "On Friday.", "活动日和回复截止日用途不同，reply 后的时间才是答复要求。"],
    ["english.pep5b11-story-p45", "从多次邀请中看出练习安排的变化", "52-15", "chat", "哪天接受邀请", "Can you come ~today~? Or ~tomorrow~?", "I must practise today. ~Tomorrow~ is OK.", "Tomorrow.", "Today.", "两次邀请时间不同。今天要练习，答复明确同意明天参加。"],
    ["english.yilin-5l-party-invite", "核对生日邀请中的日期、来客与活动", "52-16", "note", "核实来客和日期", "It's my birthday on ~May third~.", "~Ben~ will come to paint with me.", "Ben paints on May 3.", "Ben paints on March 5.", "May 为五月，third 表示第三日，活动是一起画画。"],
    ["english.yilin-5l-two-replies", "从两份邀请回复中找出各自理由", "52-17", "chat", "甲为什么拒绝", "I can't go. My ~cousin~ is here.", "I can't either. I have a ~lesson~.", "A family visit.", "A lesson.", "第一位说表亲来访，第二位才说要上课。"],
    ["english.yilin-5u-weekend-offer", "从周末邀请中辨别接受、拒绝和另约时间", "52-18", "chat", "是否另约时间", "Are you free on ~Saturday~?", "No. How about ~Sunday~?", "Sunday is suggested.", "Saturday is agreed.", "拒绝周六之后提出周日，新时间仍需对方确认。"],
    ["english.match-phone-venue", "从邀约和答复辨别看球方式", "52-19", "court", "看球地点", "Watch the match ~at the stadium~?", "Let's watch it ~at home~ instead.", "At home.", "At the stadium.", "instead 表示用在家观看替换原来的现场观看提议。"],
    ["english.shanghai6-interest-before-confirmation", "分清愿意参加和已经确认出席", "52-20", "chat", "是否已经确定出席", "Will you ~come~ with us?", "I'd love to. I must ~ask at home first~.", "Interested, still checking.", "Attendance confirmed.", "受邀者先说意愿再补充条件，还须询问家人。"],
    ["english.write-a-greeting-card-fit-occasion-and-reader", "仿照范例为一项学校活动写出得体祝愿或邀请", "52-21", "note", "给毕业同伴的祝愿", "Is tomorrow your ~last day~ here?", "I'm leaving for a ~new school~.", "Best wishes at your new school!", "Be here for my lesson now!", "祝愿与对方向新学校出发的情境相符。"],
    ["english.sflep-seven-upper-separate-optional-setup-from-the-party-start", "回复英语节庆邀请时分清可提前帮忙和正式开始的时间", "52-22", "clock", "提前帮忙/16/30/1080/1020/10", "The party starts at ~six~.", "Can you help from ~five~?", "I can help early.", "Only at six.", "下午五点开始帮忙，六点正式开始，两者相差一小时。"],
    ["english.pep-eight-upper-distinct-film-meeting-buffer", "从英文观影邀请中算出集合与开场之间的时间", "52-23", "clock", "集合时刻/18/30/1150/1130/5", "The film starts at ~ten past seven~.", "Meet ~twenty minutes earlier~.", "Ten to seven.", "Ten past seven.", "晚七点十分往前推二十分钟是六点五十，英语可用 ten to seven。"],
    ["english.shanghai-wusi-nine-upper-distinct-appointment", "结合英文周历礼貌约定一次会谈", "52-24", "clock", "约谈开始/10/0/660/630/5", "I'm free ~from ten thirty to eleven~.", "Could we meet for ~half an hour~?", "Could we meet then?", "Come at once!", "半小时空档完整用上要从十点半开始。用 Could we 发出礼貌邀请。"]
  ].forEach(install);
  [
    ["english.pep-seven-lower-distinct-animal-fields", "按英语问题把动物资料分到外形、住处和本领栏", "53-0", "Otter", "外形/住处/本领", "brown fur", "in rivers", "can swim", "水獭资料", "in rivers 回答在哪里，can swim 说明会做什么，毛色回答长什么样。"],
    ["english.pep-three-lower-distinct-mind-map", "在英文朋友和宠物思维导图里把特征放回正确分支", "53-1", "Friends", "朋友/宠物/一起做", "Jo is tall", "a white cat", "we draw cats", "谁的特征", "tall 属于 Jo，white 是猫的特征，draw 是共同做的事。"],
    ["english.jieli5b-room-follow-an-inner-place-from-the-building-to-a-room-and-an-object", "从房屋、房间到物件分层读故事地图", "53-2", "House", "前厅/阅览室/厨房", "a bench", "three bookcases", "two bowls", "物件归位", "按房屋、房间、物件三层来读。资料卡记着前厅的长凳、阅览室的书架和厨房的碗。"],
    ["english.fltrp-seven-lower-distinct-food-map", "根据英语食物思维图把食材组合和成品配对", "53-3", "Menu", "水果沙拉/梨汁/都有", "pear and apple", "pear and water", "pear", "原料放哪栏", "前两栏各收完整配方，最后一栏只放两份配方共有的梨。"],
    ["english.fltrp-seven-lower-distinct-landscape-reasons", "在英语景点导图中把地点、特点和喜欢的理由分开", "53-4", "Star Hill", "地点/特点/喜欢原因", "near the sea", "a dark sky", "Dad and I watch stars", "观星记忆", "靠海是位置，暗夜是特点，和爸爸一起看星星是喜欢这里的原因。"],
    ["english.fltrp-seven-lower-distinct-review-box", "用英语书评导图区分情节、读者评论和作品主题", "53-5", "Book note", "情节/读者评论/主题", "she shares a meal", "I love the ending", "kindness unites us", "读者与人物", "分享饭菜是书中的事，I love 是读者评价，善意让人亲近是主题。"],
    ["english.pep-seven-upper-distinct-subject-web", "按英文留言的思维导图分辨课堂活动与未来目标", "53-6", "School", "课堂活动/感受/未来目标", "a number game", "lots of fun", "I hope to teach", "便笺中的时间", "游戏是课堂中的活动，fun 是感受，hope 提示以后的愿望。"],
    ["english.yilin-seven-upper-distinct-subject-map", "从英文学校生活导图追踪课程与学习内容的对应", "53-7", "My day", "音乐/美术/体育", "sing a song", "draw a tree", "play ball", "课程与内容", "唱歌、画树和打球分别是这一天的音乐、美术与体育活动。"],
    ["english.ljpep-eight-upper-distinct-party-map", "按英语聚会邮件中建议的用途归入不同导图分支", "53-8", "Party", "开场话题/点心/活动", "talk about scarves", "pear cakes", "play a game", "建议的用途", "talk about scarves 用围巾作话题，没有规定来客必须戴围巾。"],
    ["english.pep-eight-lower-distinct-hobby-start", "用英文爱好导图区分入门契机与坚持理由", "53-9", "Painting", "开始契机/坚持理由/工具", "my first art class", "show my feelings", "a box of paints", "学画经历", "第一节课引人入门，借颜色表达感受是持续作画的理由。"],
    ["english.preserve-effect-time-markers-when-completing-an-explanatory-mind-map", "填写英语说明文导图时保留作用发生的时段", "53-10", "Lamp", "白天/夜间/关灯后", "stores solar energy", "lights the path", "the path gets dark", "分时记录", "日间储能，夜间照明，关灯后路变暗。作用要连同发生时段保留。"],
    ["english.sh8-space-file-an-object-example-and-a-possible-consequence-in-separate-lecture-fields", "把英语太空垃圾讲稿里的物件实例和可能后果分记", "53-11", "Space", "物件实例/可能后果/昨日观察", "a broken panel", "may block the view", "the view was clear", "太空讲稿", "碎片是物件，may 提示可能性，昨日视野清晰是另一份观察记录。"],
    ["english.sh8-wildlife-split-a-threat-from-a-reason-to-care-in-an-english-planning-web", "在英语保护构思图中分开受威胁的原因和保护的理由", "53-12", "Wetland", "面临风险/保护价值/计划", "bright reflections", "a stop for birds", "we will ask for help", "湿地观察", "反光是风险，候鸟停靠说明价值，will 标出将来要做的事。"],
    ["english.yilin-eight-lower-practice-action-groups", "用英语环保演讲中的分组词整理减量、再用与回收", "53-13", "Waste", "减少使用/再次利用/回收", "use less water", "refill a jar", "recycle cans", "环保行动", "少用水减少消耗，原罐再装物品是再用，交给回收站是回收。"],
    ["english.yilin-eight-upper-distinct-weather-memory", "把英文四季文章中的天气、活动和回忆配成一组", "53-14", "Spring", "天气/活动/回忆", "a steady breeze", "fly a kite", "my first flight", "春日风筝", "稳定的风适合放风筝。第一次放飞的回忆和一般活动名称分开记。"],
    ["english.fltrp-nine-upper-distinct-discovery-record", "给英语考古发现导图分开填首次发现与后续工作", "53-15", "Find", "三月发现/六月工作/下一步", "found a bowl", "drew a map", "will show the map", "考古记录", "首次见到碗在三月，研究者六月才绘图，展出尚在计划中。"],
    ["english.fltrp-nine-upper-distinct-nature-branches", "在英文自然变化导图中区分动物行为、植物生长和环境条件", "53-16", "Garden", "动物行为/植物变化/环境条件", "birds call", "buds open", "less noise", "花园观察", "鸟鸣属于动物行为，花苞开放是植物变化，安静是环境条件。"],
    ["english.match-each-science-proposal-to-its-target-obstacle-in-an-english-mind-map", "用英文思维导图对照各个设想想解决的障碍", "53-17", "Reader", "障碍/解决设想/预期结果", "tiny print", "a zoom button", "easier reading", "阅读工具", "小字难认是障碍，放大按钮是办法，更易阅读是预期结果。"],
    ["english.sh9-better-me-keep-the-problem-helper-and-first-action-distinct-in-a-mind-map", "在英语求助构思图里区分困难、帮助者与第一步", "53-18", "A title", "困难/帮助者/第一步", "too many words", "my teacher", "count the words", "请求帮助", "标题可能超出字数限制，先核对字数，再向老师求助。"],
    ["english.sh9-family-classify-a-family-note-by-whether-it-describes-a-custom-or-an-expectation", "用英文构思图辨认共同惯例与集体约定", "53-19", "Club", "时间惯例/共同活动/交流约定", "first Saturday", "tell stories", "let speakers finish", "故事会", "固定日期回答何时见面，讲故事是活动，让人说完是交流约定。"],
    ["english.sh9-food-keep-personal-preferences-separate-from-habit-records-and-food-categories", "在英语构思图里分开个人喜好、经常行为和食物类别", "53-20", "Oats", "个人喜好/五天行为/食物类别", "I love oats", "ate oats five days", "a grain", "燕麦记录", "love 陈述喜好，五天吃燕麦是行为记录，grain 是类别。"],
    ["english.sh9-ideas-file-the-origin-of-an-idea-apart-from-its-field-and-influence", "在英语构思图里分开想法的来路、应用领域与影响", "53-21", "Design", "来由/应用领域/试用效果", "missed a note", "team records", "less repeated work", "记录工具", "漏记引出设想，小组记录是使用场景。重复工作减少是这次试用的观察。"],
    ["english.sh9-leisure-fill-a-map-by-separating-the-setting-of-a-hobby-from-someones-taste", "按活动场地和喜欢的理由组织英语休闲构思图", "53-22", "Game", "夏季场地/冬季场地/喜欢理由", "in the park", "in the hall", "we can play together", "同一游戏", "这份记录中夏天在公园，冬天在大厅。场地改变，共同游戏的乐趣保留。"],
    ["english.sh9-love-distinguish-an-act-of-care-from-a-story-title-and-an-interpretation-in-a-mind-map", "在英语构思图中区分关爱行动、故事资料与主题理解", "53-23", "A seat", "书名/关爱行动/主题", "The Last Seat", "saves a seat", "think of others", "故事中的关爱", "标题是作品资料，留座是具体行动，为他人着想是从事件中读到的意义。"],
    ["english.sh9-twain-file-a-writers-life-work-or-story-feature-in-the-right-map-branch", "把英语阅读材料分到作者生平、作品与有趣的写法", "53-24", "An author", "作者经历/作品/写法", "grew up by the sea", "The Talking Boat", "a boat tells the tale", "作家资料", "海边成长是作家的经历，作品名和用船口吻叙事的写法分属另外两枝。"]
  ].forEach(install);
  [
    ["english.distinguish-helping-ability-possibility-and-inference-with-modals", "在英语帮助情境中用 can、may 和 must 区分能力、可能和推断", "54-0", "sense", "能做什么/据线索猜", "I ~can~ carry this bag.", "It ~must~ be heavy. Look at him!", "有能力", "很有把握的推断", "can 说能力，must 根据表现作强推断。换成 may 就只保留可能。"],
    ["english.pep-six-upper-original-might-vs-found", "用 might 区分推测和观察记录", "54-1", "sense", "看见/猜测", "The light ~is~ on.", "She ~might~ be in.", "灯亮着", "她也许在家", "灯亮是观察，might 标出推测。仅凭灯亮不能确认她在家。"],
    ["english.sflep-seven-upper-distinguish-can-for-possibility-in-design-notes", "读英语设计说明时分清 can 表示可能出现的情况还是使用许可", "54-2", "sense", "材料特性/老师发话", "This paint ~can~ fade.", "You ~can~ use my brush now.", "可能褪色", "得到许可", "材料说明里的 can 解释可能情况，老师说话时是在准许使用。"],
    ["english.sflep-nine-lower-distinguish-must-inference-from-an-instruction", "辨认英语现象解释中 must 表示的推断并与必须遵守的要求区分", "54-3", "sense", "听叫声/读规定", "It ~must~ be our cat. I hear her meow!", "Visitors ~must~ sign in.", "根据叫声推断", "明确要求", "第一句从迹象推测是谁，第二句告诉来访者必须怎样做。"],
    ["english.modal-can-ability", "用 can 加动词原形说明能力", "54-4", "edit", "会画/经常画", "Kim can ~draw~ well.", "Kim ~draws~ every day.", "draw", "draws", "can 后用动词原形，第二句没有情态动词，主语 Kim 触发第三人称单数。"],
    ["english.pep-five-upper-original-should-not", "按 should 和 shouldn’t 把两类建议分开", "54-5", "edit", "建议做/建议避免", "You ~should~ listen carefully.", "You ~shouldn't~ interrupt others.", "should", "shouldn't", "先分清倾听和打断是相反的行为，再判断建议的方向。"],
    ["english.beijing-four-lower-read-both-parts-of-a-no-or-sign", "读懂英文标牌上 No 同时管到的两个动作", "54-6", "sense", "共用标牌/另一标牌", "~No~ food or drinks.", "~Drinks only~ here.", "两样都不行", "只许饮料", "第一句的 No 同时管 food 和 drinks，第二句的 only 限定可以带的东西。"],
    ["english.pep4-community-distinguish-an-usual-action-from-a-place-possibility", "分清英语句子报告常做的事还是提示可以做的事", "54-7", "sense", "日记/提示牌", "Tao ~walks~ here daily.", "You ~can~ walk here.", "实际习惯", "可以做的事", "daily 给出经常发生的事实，can 提供选择，不能推断已经走过。"],
    ["english.beijing-six-lower-tell-a-warning-about-wildlife-from-a-report", "从英语动物保护提醒中分清眼前所见和可能的后果", "54-8", "sense", "眼前情况/后续担忧", "A bag ~is~ in the pond.", "A duck ~may~ get stuck.", "实际所见", "可能后果", "袋子在水中是眼前情况。may 没有说明鸭子已被困。"],
    ["english.distinguish-ability-and-permission-in-an-english-school-exchange", "用 can 区分校园问答里的能力和许可", "54-9", "sense", "表演本领/班级许可", "I ~can~ play the violin.", "You ~can~ leave now, class.", "具备技能", "获准离开", "会拉琴说的是技能，第二句由老师给全班许可。"],
    ["english.fltrp-wusi-six-upper-distinct-can-uses", "区分英文校园语境中 can 表达的能力与许可", "54-10", "sense", "游泳测试/借物答复", "Ann ~can~ swim 50 metres.", "You ~can~ take my ruler.", "做得到", "同意借用", "第一句给出能做到的距离，第二句由物主同意他人使用。"],
    ["english.jieli6a-distinguish-tourist-options-from-actual-festival-activities", "英文景点介绍中的 can 和游记里的实做活动", "54-11", "sense", "景点介绍/我的游记", "You ~can~ see a show here.", "We ~saw~ a show yesterday.", "可选体验", "实际经历", "介绍只说有这种体验，游记中的过去式和 yesterday 才说明实际经历。"],
    ["english.read-a-must-see-as-a-reviewers-recommendation", "读懂英语游记标题 a must-see 的推荐意味", "54-12", "sense", "游记标题/入场规定", "The castle is a ~must-see~.", "You ~must~ show a ticket.", "值得看", "必须出示", "a must-see 是强烈推荐的对象，入场条款中的 must 明确要求出示票。"],
    ["english.fltrp-wusi-seven-lower-distinct-advice-force", "在英语课堂说明中区分 should 建议与 must 要求", "54-13", "edit", "学习建议/硬性规定", "You ~should~ review new words.", "Under this rule you ~must~ sign in.", "should", "must", "复习是建议。签到属于明确的规定，不能降成可选建议。"],
    ["english.fltrp-wusi-seven-lower-distinct-can-meaning", "从英语校园语境区分 can 表示能力与许可", "54-14", "sense", "还在学习/场馆限制", "I ~can't~ swim yet.", "You ~can't~ enter without a pass.", "尚未学会", "条件不允许", "yet 帮助定位暂时不会的本领，without a pass 给出准入条件。"],
    ["english.fltrp-wusi-seven-lower-distinct-fact-potential", "读英语科技结语时区分潜在好处与尚待解决的问题", "54-15", "sense", "技术前景/目前不足", "It ~might~ help later.", "It ~still needs~ testing.", "潜在作用", "未解决事项", "might 保留未来的可能，still needs 指出仍待完成的测试。"],
    ["english.she54-seven-upper-distinct-gift-qualifier", "理解礼物交流中的 may 和 not necessarily 并避免绝对化转述", "54-16", "sense", "礼物偏好/限定范围", "Some people ~may~ like flowers.", "The priciest is ~not necessarily~ best.", "部分人可能喜欢", "贵未必最好", "may 和 not necessarily 都保留其他可能，不能转述成人人喜欢或越贵越好。"],
    ["english.weather-report-preserve-uncertainty-time-and-location", "在转述英语预报时保留可能性和时空范围", "54-17", "sense", "分区预报/错误转述", "It ~may~ rain out west after four.", "It ~will~ rain everywhere all day.", "有时间和地点限制", "扩大范围并改为肯定", "原话只说四点后西边有可能下雨，第二句同时改变了时间、地点和语气。"],
    ["english.fltrp-eight-lower-distinct-modal-clues", "按英语推测中的线索强弱选择 might 或 can't", "54-18", "edit", "证据有限/实时排除", "Lights on? Jo ~might~ be home.", "In Xi'an now? Jo ~can't~ be in Rome.", "might", "can't", "灯亮只支持一种可能。已知 Jo 此刻在西安，就能排除同时身处罗马。"],
    ["english.fltrp-eight-lower-distinct-must-reply", "回应 Must I 时分清解除要求和明确禁止", "54-19", "sense", "可以不做/不许做", "No, you ~needn't~ go.", "You ~mustn't~ go.", "解除要求", "禁止前往", "Must I 的否定回答可用 needn't，表示没必要去。mustn't 表示不许去。"],
    ["english.preserve-probability-when-reporting-an-inferred-interview-setting", "转述采访场景时保留 probably 的推测程度", "54-20", "sense", "采访原话/过度转述", "He will ~probably~ come.", "He will ~definitely~ come.", "很有可能", "一定会来", "去掉或替换 probably 会改变把握程度，转述采访应保留原话的余地。"],
    ["english.sh8-learn-by-doing-edit-should-and-had-better-not-with-the-base-verb", "编辑含 should 与 had better not 的英语建议句", "54-21", "edit", "一般建议/提醒别做", "You ~should~ ask first.", "You'd ~better not~ rush.", "should", "better not", "第一句给一般建议。第二句的 You'd 是 You had，后接 better not 和动词原形。"],
    ["english.should-could-advice-and-available-option", "用 should 和 could 区分直接建议与可选办法", "54-22", "sense", "明确建议/可选办法", "You ~should~ take a break.", "You ~could~ try a short walk.", "建议休息", "提供选项", "这里 should 直接给出建议，could 把散步作为可以考虑的办法。"],
    ["english.sh9-great-keep-a-speakers-certainty-or-feeling-separate-from-the-embedded-claim", "在形容词句中保留说话人情绪或确信的范围", "54-23", "sense", "个人感受/个人判断", "I am ~glad~ he called.", "I am ~sure~ he will call.", "说话人很高兴", "说话人有把握", "glad 说明自己的情感，sure 表明说话人的确信程度。两句都以 I 为范围。"]
  ].forEach(install);
  [
    ["english.beijing-five-lower-keep-practice-duration-and-frequency-in-separate-notes", "在英语练习记录里分开每次时长和练习频率", "55-0", "week", "说频率/1111111/每天早上", "I practise ~every morning~.", "I play for ~ten minutes~ each time.", "Every morning.", "Ten times a day.", "every morning 指频率，ten minutes 是每次的时长。"],
    ["english.fltrp-wusi-six-lower-distinct-animal-age", "区分英文动物传记中的年份、年龄和持续时间", "55-1", "line", "开始工作/2010/2019/2013/年/1", "The dog was ~three~ in 2013.", "It worked ~from 2013 to 2019~.", "For six years.", "For three years.", "三岁是开始工作时的年龄。按同月同日计算，2013 到 2019 的工作时长为六年。"],
    ["english.fltrp-seven-upper-distinct-frequency-limits", "根据英语习惯记录的次数判断频率两端", "55-2", "week", "核对骑车/0000100/一周记录", "I went by bus on ~six days~.", "I rode a bike ~on Friday~.", "Once this week.", "Never this week.", "周五有一次骑车记录，不能用 never。其他六天坐公交也不能说每天坐。"],
    ["english.kepu8-lower-keep-frequency-and-duration-apart", "在英文上网访谈中区分每周频率和单次时长", "55-3", "week", "上网频率/1010100/每次半小时", "I go online ~three times a week~.", "I stay for ~half an hour~.", "Three times a week.", "Half an hour a week.", "次数和时长分开记录，半小时说的是一次上网持续多久。"],
    ["english.ask-how-long-how-soon-or-how-often-for-the-needed-answer", "根据需要的回答选择 how long、how soon 或 how often", "55-4", "line", "开始阅读/0/30/10/分/5", "I'll start ~in ten minutes~.", "I'll read for ~twenty minutes~.", "How soon will you start?", "How often will you start?", "in 引出等待时间，for 后是时长。问时长用 How long，问频率用 How often。"],
    ["english.sflep-nine-lower-ask-how-long-a-particular-media-task-took", "用 How long did it take 追问英语阅读任务中一个阶段的用时", "55-5", "line", "找到文章/0/25/5/分/1", "I found the article ~in five minutes~.", "Then I read for ~twenty minutes~.", "Five minutes to find it.", "Twenty-five minutes to find it.", "How long did it take you to find it 只问查找阶段，不能把阅读时间算进去。"],
    ["english.pep-four-lower-original-start-or-length", "从活动卡区分几点开始和做多久", "55-6", "line", "活动结束/480/495/485/时/1", "We begin ~at eight~.", "The game lasts ~five minutes~.", "It ends at 8:05.", "It ends at 8:50.", "八点开始，经过五分钟是八点零五分。five 和 fifty 要区分。"],
    ["english.school-time-point-and-duration", "分清英语作息表上的开始时刻与活动用时", "55-7", "line", "开始阅读/530/560/540/时/5", "Class starts ~at nine~.", "We read for ~twenty minutes~ first.", "At nine.", "For nine minutes.", "at nine 说开始时刻，for twenty minutes 说从九点起的阅读用时。"],
    ["english.beijing-five-lower-tell-a-year-a-decade-and-a-duration-apart", "读英语人物小传时区别具体年份、年代和持续时间", "55-8", "line", "加入年份/1990/2000/1995/年/1", "She joined ~in 1995~.", "It was ~in the 1990s~.", "A year in the 1990s.", "A duration of 1,995 years.", "1995 是具体年份。1990 年代是从 1990 到 1999 年，2000 是下一年代的起点。"],
    ["english.jieli5b-direct-minute-as-duration-and-night-as-a-time-of-day", "区分 minute 的时长单位和 night 指的时段", "55-9", "line", "第一场结束/0/10/4/分/1", "One night we sang ~for four minutes~.", "Then we danced ~for six minutes~.", "Six minutes of dancing.", "Six nights of dancing.", "night 交代活动发生的时段。前四分钟唱歌，接着六分钟跳舞。"],
    ["english.pep-five-upper-original-frequency-denominator", "从回答中确认频率说的是哪几天", "55-10", "week", "有证据的天数/111????/后四天未记", "I read on ~Monday and Tuesday~.", "I read on ~Wednesday~ too.", "Three evenings are recorded.", "I read every evening.", "只知道前三天读过，问号表示后四天缺少证据。"],
    ["english.beijing-six-upper-read-every-twelve-years-in-a-zodiac-talk", "从英语生肖对话读懂 every twelve years 的回返间隔", "55-11", "line", "下一次出现/1/25/13/号/1", "Start with card ~one~.", "It returns ~every twelve years~.", "Card thirteen.", "Card twelve.", "每张卡向后一年。编号一开始，跨过十二个间隔后到十三号。"],
    ["english.fltrp-wusi-six-upper-distinct-point-period", "在英文日常人物小传中分清某个时刻和一段时间", "55-12", "line", "演出开始/1080/1170/1110/时/5", "She arrived ~at six~.", "She played from ~6:30 to 7:30~.", "For an hour.", "At six.", "演出从六点半到七点半，持续一小时。六点是到达时刻。"],
    ["english.jieli6a-choose-a-time-tool-for-a-stated-purpose", "根据英语计时需求判断要看时刻还是测一段时间", "55-13", "line", "计时停止/0/60/35/秒/5", "The race starts ~at nine~.", "The runner takes ~35 seconds~.", "Use a stopwatch.", "Read the date.", "需要测一段用时。比赛开始的时刻由钟表给出，经过的秒数可用秒表判断。"],
    ["english.pep-six-upper-original-weekly-frequency", "给一周行动计划写出可核对的频率", "55-14", "week", "本周计划/0101010/每次一项", "Walk on ~Tuesday and Thursday~.", "Walk on ~Saturday~ too.", "Three walks this week.", "Every day this week.", "周二、周四、周六各一次，频率可以逐日核对。"],
    ["english.she54-six-upper-distinct-plan-format", "从英语计划问答中分清制订频率与记录形式", "55-15", "week", "制订计划/0000001/纸质周历", "I make a plan ~every Sunday~.", "I use a ~paper calendar~.", "Once a week.", "On paper.", "every Sunday 说明多常制订计划，用纸记录回答怎样记录。"],
    ["english.pep-seven-lower-distinct-frequency-table", "把英语锻炼频率与人名、运动项目一起登记", "55-16", "week", "Jo 游泳/1000100/只统计 Jo", "Jo swims ~on Monday and Friday~.", "Mo plays ball ~every day~.", "Jo swims twice a week.", "Jo swims every day.", "人物、运动和频率要一起摘记，Mo 的记录不能挪给 Jo。"],
    ["english.bare-time-noun-phrases-mark-duration-or-calendar-time", "用直接作状语的时间名词短语辨认日期与时长", "55-17", "line", "结束跑步/0/45/30/分/5", "I ran ~last Friday~.", "I ran ~thirty minutes~.", "Thirty minutes.", "Last Friday.", "last Friday 表示哪一天，thirty minutes 回答多久。时间名词短语可直接作状语。"],
    ["english.kepu8-learner-recover-an-earlier-life-event-from-year-and-duration", "借助年份和持续时间补英语生平顺序图里的缺项", "55-18", "line", "学习开始/2010/2016/2012/年/1", "She finished the course ~in 2014~.", "It lasted ~two years~.", "It began in 2012.", "It began in 2016.", "结束年份已知，往前数两年得到开始年份。"],
    ["english.kepu8-lower-internet-survey-fields", "把英语访谈回答分别填入活动栏与频率栏", "55-19", "week", "上网活动/1010000/查阅资料", "I look up news ~twice a week~.", "I do it ~on Monday and Wednesday~.", "Read news twice a week.", "Write news twice a week.", "look up news 是查阅新闻。活动和频率要分别保留，不能把查改成写。"],
    ["english.sh8-heritage-read-a-whole-rough-drawing-without-dating-the-finished-work-to-that-day", "区分一次起稿和多年补绘的英文时间范围", "55-20", "line", "开始补绘/2011/2016/2012/年/1", "She planned it ~in 2011~.", "She painted more ~from 2012 to 2016~.", "Four years of later work.", "Four years of planning.", "2011 是起稿年份，按同月同日，后续补绘从 2012 到 2016 共四年。"],
    ["english.fl54-nine-select-both-duration-and-deadline-in-advice", "从英语任务清单中摘记截止时间和所需时长", "55-21", "line", "最晚开始/930/990/970/时/5", "Finish ~by four thirty~.", "The job takes ~twenty minutes~.", "Start by 4:10.", "Start at 4:30.", "下午四点半是截止时刻，倒推二十分钟得到最晚开始时间。"],
    ["english.rail-english-compare-door-to-door-journey-time", "比较英文交通材料中的门到门行程时间", "55-22", "line", "下车/0/35/25/分/5", "Walk ~five minutes~, ride twenty.", "Walk ~ten more~ to the door.", "Thirty-five minutes total.", "Twenty minutes total.", "出发后五分钟上车，再乘二十分钟下车。到门口还要走十分钟，全程三十五分钟。"]
  ].forEach(install);
  [
    ["english.simple-sentence-core-and-verb-complements", "用动词需要的成分辨认英语简单句的主干", "56-0", "2", "哪一块让句子的主干完整", "The guests/arrived/at noon.", "主语/谓语动词/时间状语", "The guests arrived.", "The guests at noon.", "arrived 说明发生什么，不要求另带宾语，at noon 补充时间。"],
    ["english.sh9-appendix-separate-a-linking-verb-description-from-an-action", "在同一动词的不同句子中区分主语状态与有对象动作", "56-1", "5", "哪一块是动作对象", "They/turned/red,/then turned/the key.", "主语/连系动词/表语/动作/宾语", "They turned the key.", "They turned red.", "第一次 turned 表示变成某种状态，第二次是转动钥匙，动作落到 key 上。"],
    ["english.fltrp-wusi-six-upper-distinct-care", "从英文动物照料句子里找出照料者、动作和对象", "56-2", "3", "刷的是谁", "Ann/brushes/the goat/every day.", "照料者/动作/照料对象/时间", "The goat gets brushed.", "Ann gets brushed.", "Ann 是动作发出者，动词后面的 the goat 是照料对象。"],
    ["english.distinguish-letter-word-phrase-and-sentence-in-a-reading-map", "按具体用法区分英语字母、词、短语和完整句子", "56-3", "4", "哪一格本身是完整的句子", "m/fox/a red fox/A fox runs.", "字母/词/名词短语/完整句", "It has a subject and a verb.", "It is just a noun phrase.", "最后一格同时有主语和谓语。a red fox 只是给 fox 增加修饰。"],
    ["english.fltrp-seven-upper-distinct-sentence-roles", "在英语短句中认出表语、动作和动作对象", "56-4", "3", "哪个词描述湖的状态", "The lake/is/quiet/today.", "主语/连系动词/表语/时间状语", "A state of the lake.", "An object of an action.", "quiet 跟在连系动词后，说明湖是什么状态。"],
    ["english.yilin-seven-lower-distinct-help-base", "在英语动物启发短句中识别帮助者与受益者", "56-5", "3", "受帮助的是谁", "Birds/help/us/design/wings.", "启发来源/谓语/受益者/要做的事/设计对象", "We design wings.", "Birds design wings for us.", "help 后的 us 是获得启发的人，设计动作由这些人完成。"],
    ["english.fltrp-eight-lower-distinct-make-role", "用英语 make 加人和职务表达任命关系", "56-6", "4", "选出的职务是哪一块", "They/made/May/group leader.", "主语/谓语/宾语/宾语补足语", "May became group leader.", "May received a leader.", "group leader 补充说明 May 担任何职，指向同一个人。"],
    ["english.fltrp-eight-upper-distinct-lend-borrow", "从英语 lend 词条的双宾语中找物主与借用者", "56-7", "3", "谁借到了物品", "Mia/lent/Tom/a book.", "借出者/借出动作/接收者/物品", "Tom borrowed the book.", "Mia borrowed the book.", "lent 是 lend 的过去式，后面的 Tom 才是书的接收者。"],
    ["english.fltrp-wusi-eight-upper-distinct-object-performer", "分清英语动词后被鼓励的人与要执行的动作", "56-8", "3", "谁要进行比较", "She/asked/them/to compare/the maps.", "教师/要求/学生/执行动作/比较对象", "They compare the maps.", "She compares them.", "ask somebody to do 中，them 所指的学生执行 compare 这一动作。"],
    ["english.identify-which-detail-an-english-adverbial-adds-and-where-it-applies", "判断英语状语补充的信息及其对应动作", "56-9", "3", "哪个词补充行走方式", "We/walked/slowly/to school.", "主语/动作/方式状语/方向状语", "How did we walk?", "Where did we walk?", "slowly 修饰 walked，回答怎样走。to school 回答走向哪里。"],
    ["english.kepu8-lower-adverbial-label", "用 adverbial 术语标记句中时间与方式", "56-10", "4", "找时间状语 adverbial", "He/spoke/quietly/yesterday.", "主语/谓语/方式状语/时间状语", "When did he speak?", "How did he speak?", "yesterday 和 quietly 都补充动词信息，前者给时间，后者给方式。"],
    ["english.kepu8-lower-distinguish-recipient-and-object-in-patterns", "从英语基本句型中分清接收者与所展示的内容", "56-11", "4", "展示的内容是什么", "Jo/showed/me/a map.", "展示者/动作/接收者/展示物", "A map was shown.", "I was the picture.", "me 是看地图的人，a map 是所展示的内容。"],
    ["english.kepu8-lower-predicate-or-object", "按动词功能区分英语表语和宾语", "56-12", "3", "哪一块是表语", "I/feel/cold,/but hold/a cup.", "主语/连系动词/表语/动作/宾语", "Cold describes me.", "Cold is something I hold.", "feel cold 描写主语的感受。hold 的宾语是杯子。"],
    ["english.kepu8-lower-receiver-and-gift", "比较英语双宾语句与宾语补足语句", "56-13", "4", "哪一个词补充说明宾语", "They/called/him/Max.", "主语/称呼/宾语/宾语补足语", "Max and him are one person.", "Max is a gift for him.", "called him Max 中后两块指同一人。对照 gave him a pen，笔和人是两个对象。"],
    ["english.locate-the-english-noun-qualified-by-an-attribute", "用英语定语找到特指的名词", "56-14", "3", "哪部分限定是哪一个男孩", "The/boy/in blue/waved.", "冠词/中心名词/后置定语/谓语", "Which boy?", "How did he wave?", "in blue 修饰 boy，说明是哪一个男孩，并未交代他怎样挥手。"],
    ["english.sh8-body-edit-an-ing-activity-as-subject-or-object-with-the-correct-main-verb", "按英语 -ing 短语作主语或宾语检查主句", "56-15", "1", "哪一块整体作主语", "Reading aloud/helps/me.", "主语/谓语/宾语", "Reading aloud helps.", "I am reading aloud.", "Reading aloud 表示一件事，整个短语作主语。helps 才是主句谓语。"],
    ["english.yilin-eight-lower-run-out", "比较 run out 和 run out of 的主语与宾语", "56-16", "4", "哪一部分说明什么用完了", "We/have/run out of/water.", "主语/助动词/动词短语/用完的东西", "Water has run out.", "We have run out water.", "人作主语用 run out of water，换成 water 作主语可用 run out。"],
    ["english.yilin-eight-upper-distinct-two-objects", "用英文双宾语句辨认接收者和被交付的物品", "56-17", "3", "谁收到东西", "Bo/sent/Li/a card.", "寄出者/动作/接收者/物品", "Li received a card.", "Bo received a card.", "双宾语中 Li 表示接收者，a card 表示寄出的物品。"],
    ["english.sflep-nine-upper-recover-two-verb-object-pairs-around-an-aside", "越过英语插入语找回共用主语的两组动宾搭配", "56-18", "1", "谁既读书又画画", "Ray,/in fact,/reads books/and/draws maps.", "共同主语/插入语/第一组动宾/连词/第二组动宾", "Ray does both.", "Maps do both.", "暂时拿掉 in fact，再看 and 连接的两组动宾，它们共用 Ray。"],
    ["english.sh9-appendix-distinguish-a-second-object-from-a-description-of-the-object", "分清双宾语与说明宾语发生何种变化的补语", "56-19", "4", "哪一块描述变化后的颜色", "They/painted/the door/green.", "主语/动作/宾语/宾语补足语", "The door became green.", "Green received a door.", "green 表示涂完后门的颜色，不能把它当作交付给门的第二件物品。"],
    ["english.sh9-better-me-identify-what-the-complement-describes-in-two-sentence-patterns", "判断英语补足语描述主语还是宾语", "56-20", "3", "happy 描述的是谁", "The news/made/Jo/happy.", "原因/使得/被描述的人/描述状态", "Jo was happy.", "The news felt happy.", "made 后的 happy 说明宾语 Jo 的状态，不能把新闻当成有这种感受的人。"],
    ["english.sh9-better-me-preserve-recipient-and-object-when-reordering-a-two-object-sentence", "改写英语双宾语句时保持接收者、受益者与物品对应", "56-21", "3", "谁是蛋糕的受益人", "Bo/baked/Sam/a cake.", "制作人/动作/受益人/制成物", "Bo baked a cake for Sam.", "Sam baked a cake for Bo.", "改用 for 时保留受益者 Sam。物品 a cake 移到动词后面。"],
    ["english.sh9-family-identify-a-linking-verb-complement-or-the-object-of-a-sense-action", "判断英语感官动词后是主语补足语还是动作宾语", "56-22", "3", "哪一块说明主语闻起来怎样", "The soup/smells/good.", "主语/连系动词/表语", "The soup has a nice smell.", "The soup smells an object.", "此处 smells 是连系动词，good 描写汤的气味。对照 I smell smoke，smoke 是闻到的对象。"]
  ].forEach(install);
  [
    ["english.fltrp-wusi-seven-lower-distinct-embedded-question", "在英语宾语从句中还原特殊疑问词后的陈述语序", "57-0", "ask", "Do you know/?", "Where ~is~ the gate?", "the gate/is", "where", "when", "原问句问地点，保留 where，从句内先放 the gate 再放 is。"],
    ["english.reported-wh-word-order", "在间接疑问中使用主语在前的陈述语序", "57-1", "ask", "Please tell me", "When ~is~ the show?", "the show/is", "when", "why", "时间问题保留 when。tell me 后面用陈述语序。"],
    ["english.sh9-food-keep-statement-word-order-when-embedding-a-menu-question", "把英语直接问句嵌入宾语从句并保持陈述语序", "57-2", "ask", "I wonder", "When ~does~ the menu change?", "the menu/changes", "when", "where", "去掉疑问助动词 does 后，menu 后的动词要用 changes。"],
    ["english.fltrp-wusi-seven-lower-distinct-clause-certainty", "用英语 that 和 whether 区分陈述内容与未决问题", "57-3", "join", "They confirmed", "It ~is finished~.", "it/is finished", "that", "whether", "已经确认完成，that 引出消息内容。whether 会把内容变为一个是否问题。"],
    ["english.fltrp-wusi-seven-lower-distinct-clause-focus", "从英语宾语从句的已知信息反推缺少的连接词", "57-4", "ask", "I want to know", "~Why~ did you choose it?", "you/chose it", "why", "where", "想了解选择的原因，保留 why。原问句的过去时由 chose 承担。"],
    ["english.fltrp-eight-lower-distinct-nature-question", "根据英语自然主题反思选择能回答具体疑问的从句", "57-5", "ask", "We learned", "~How~ do trees store water?", "trees/store water", "how", "when", "问题要解释储水的方式，用 how。主语 trees 放在动词前。"],
    ["english.fltrp-eight-lower-distinct-that-clause", "识别英语陈述性宾语从句中可省略的 that", "57-6", "join", "I think", "The river ~is clean~. 试省去 that", "the river/is clean", "∅", "if", "这里的 ∅ 表示不放连接词。think 后陈述看法可省 that，不必换成 if。"],
    ["english.fltrp-eight-lower-distinct-yes-no-clause", "用 whether 或 if 转述英语中尚无答案的是非问题", "57-7", "ask", "He asked", "~Was~ the door open?", "the door/was open", "whether", "what", "原句问是否开着，whether 引出未决的问题，was 回到主语之后。"],
    ["english.keep-statement-word-order-inside-an-english-object-question", "把英语特殊问句嵌入宾语从句并保持陈述语序", "57-8", "ask", "Can you tell me/?", "~Where~ can we meet?", "we/can meet", "where", "why", "主句 Can you 仍是提问语序，从句用 we can meet。"],
    ["english.kepu8-lower-embedded-theatre-questions", "用宾语从句转问剧场安排", "57-9", "ask", "I wonder", "~When~ does the play start?", "the play/starts", "when", "how much", "核对开场时间要保留 when。starts 与单数主语对应。"],
    ["english.kepu8-lower-embedded-whose-or-whether", "辨别宾语从句问所属还是问是否", "57-10", "ask", "Can you tell me/?", "~Whose~ bag is this?", "this bag/is", "whose", "whether", "问物主需要 whose。这里改成 whose this bag is，whose 指谁的。"],
    ["english.sflep-eight-upper-separate-reported-facts-and-open-yes-no-questions", "把英语节庆通知里的已知消息和待确认事项分别接在 that 与 whether 后", "57-11", "join", "We know", "The festival ~starts on May 1~.", "the festival/starts on May 1", "that", "whether", "通知明确给出日期，we know that 引出已知信息。想问是否举办才用 whether。"],
    ["english.she-eight-lower-distinct-reported-questions", "把英语友谊采访中的直接问句转成陈述语序的转述", "57-12", "ask", "She explained", "~How~ did they settle it?", "they/settled it", "how", "who", "问题保留方法，settled 承担过去时。没有保留 did 的疑问倒装。"],
    ["english.yilin-eight-lower-practice-club-decision", "把英语读书会疑问改成待决事项时保留所问内容", "57-13", "ask", "We need to decide", "~How~ shall we open the club meeting?", "we/should begin", "how", "where", "要决定的是开场方式，地点已定。how 引出方式问题。"],
    ["english.bnu-nine-upper-keep-remaining-and-spent-amounts-distinct-in-indirect-questions", "把英语账目问题嵌入从句时保留已用金额和剩余金额的区别", "57-14", "ask", "Please check", "~How much~ did we spend?", "we/spent", "how much", "how often", "问已经花掉的金额用 how much 和 spent。剩余金额应另查 how much is left。"],
    ["english.keep-statement-word-order-in-an-embedded-wh-question", "把直接 wh 问句放进采访引导语并复核词序", "57-15", "ask", "Could you tell us/?", "~What~ do you see in space?", "you/see in space", "what", "when", "原句问看到的东西。保留 what，不在从句里保留疑问助动词 do。"],
    ["english.object-clause-content-statement-or-open-yes-no", "用 that 与 if 或 whether 说明陈述内容或待确认问题", "57-16", "ask", "I wonder", "~Is~ this true?", "this/is true", "if", "that", "未确认的真假问题用 if 或 whether，不能把它写成陈述内容。"],
    ["english.sh9-food-match-an-embedded-question-word-and-report-a-classmates-opinion-as-theirs", "据所需信息选问词并用英文宾语从句归属观点", "57-17", "join", "Oli thinks", "Oli says, “Tuesday ~is better~.”", "Tuesday/is better", "that", "where", "Oli thinks 把判断归给 Oli，不能仅凭这句话当作所有人的意见。"],
    ["english.sh9-great-adjective-that-clause-or-wh-clause-with-sure-and-certain", "用 that 或 wh 从句表达已知判断与尚待核实的信息", "57-18", "ask", "I want to know", "~Who~ did you call?", "you/called", "who", "that", "要查的是电话打给谁。who 是从句的宾语，主语 you 放在动词前。"],
    ["english.she54-nine-lower-clause-information", "在英语宾语从句中按所缺信息选择引导词", "57-19", "ask", "We need to know", "~Is~ the hall free?", "the hall/is free", "whether", "why", "未定的是场地是否空闲，还没有问其原因。whether 保留问题性质。"],
    ["english.use-adjective-that-clause-to-state-a-reaction-and-its-content", "用形容词加 that 从句说明感受针对的事实", "57-20", "join", "I am glad", "You ~are here~.", "you/are here", "that", "if", "到场是已知事实，that 后的内容说明高兴的原因。"],
    ["english.wonder-if-order", "在 I wonder if 后还原一般疑问句的陈述语序", "57-21", "ask", "I wonder", "~Do~ they like music?", "they/like music", "if", "what", "能用 yes 或 no 回答的问题用 if 引出。they 后直接接 like。"],
    ["english.yilin-nine-upper-distinct-reported-advice-questions", "将英文求助问句按是否或具体信息嵌入句中", "57-22", "ask", "Please tell me", "~Where~ can she get help?", "she/can get help", "where", "whether", "保留表示地点的 where。can 应放在 she 后面。"]
  ].forEach(install);
  [
    ["english.beijing-five-lower-match-a-paper-saving-rule-to-a-positive-alternative", "把英语环保牌上的禁止事项换成同一目标的正面做法", "58-0", "plant", "草地/正面写法", "Do not litter.", "Keep the grass clean.", "Put litter in the bin.", "Leave it on the grass.", "禁止乱丢垃圾的目标是保持整洁，正面提醒应给出垃圾去向。"],
    ["english.beijing-four-lower-replace-a-ruled-out-action-with-an-allowed-one", "回应英语校规提醒时说明接下来改做什么", "58-1", "chat", "走廊/听到提醒后", "No shouting here.", "Classes are in progress.", "I'll speak softly.", "I'll call out again.", "附近正在上课，回应提醒时可说明自己接下来会降低音量。"],
    ["english.pep-four-lower-original-family-rule-purpose", "用家庭成员的需要解释一项约定", "58-2", "night", "家中/约定的理由", "Keep quiet after eight.", "My baby sister sleeps then.", "Use a quiet voice.", "Turn up the TV.", "八点后妹妹要睡觉，降低声音才能照顾她的需要。"],
    ["english.pep-four-lower-original-room-specific-sign", "按教室名称找到对应的规则", "58-3", "book", "阅览室/选对标牌", "Reading Room", "Books have numbered places.", "Return books in order.", "Wash your paintbrush.", "先看房间名称，再找和图书归位有关的规则。"],
    ["english.pep-four-lower-original-shared-room", "用一条班规说明怎样共用教室", "58-4", "people", "共用教室/轮换使用", "Share the room fairly.", "Two groups need one room.", "Take turns.", "Keep it for our group.", "两组都要用同一间教室，轮换是能让双方使用的做法。"],
    ["english.pep4-family-match-a-positive-house-rule-to-whom-it-helps", "把英文家庭约定和它照顾到的人联系起来", "58-5", "night", "家中/照顾夜班家人", "No loud music this morning.", "Dad is asleep after work.", "Keep the room quiet.", "Sing loudly by his bed.", "时间是上午，理由是爸爸下班后正在休息。"],
    ["english.rule-suggest-alternative-and-check-agreement", "解释一条家庭规则并提出同样可行的替代做法", "58-6", "chat", "家庭阅读/同目标的替代", "No phone calls in this room.", "Mum needs to read quietly.", "Call in another room.", "Call beside Mum.", "换到别的房间仍可通话，并且不打扰读书的人。"],
    ["english.environment-sign-action-and-purpose", "用英文环境提示牌说明一项行动及其保护目标", "58-7", "tree", "林间小路/保护环境", "Take your rubbish away.", "Keep the woodland clean.", "Use the bin at the gate.", "Drop it under a tree.", "把垃圾带到出口垃圾桶，对应保持林地整洁的目的。"],
    ["english.jieli5b-sign-pair-a-matching-replacement-action-with-a-different-rule-in-the-same-set", "给两条规则各找对应的替代动作", "58-8", "book", "归还书本/替代动作", "Do not leave books on seats.", "Leave the seats free.", "Use the return shelf.", "Stack books on seats.", "把书送回指定书架才能腾出座位，排整齐放在座位上仍会占地方。"],
    ["english.pep5b11-rule-p57", "把校园地点和行为提醒相匹配", "58-9", "screen", "电脑室/地点与提醒", "Computer Room", "Others use the same account area.", "Sign out after use.", "Leave your page open.", "共用电脑要结束自己的登录，下一位才不会继续进入当前页面。"],
    ["english.pep5b11-rule-p61", "根据图书室内具体行为选择提醒", "58-10", "chat", "图书室/针对高声交谈", "No loud talking.", "Readers need quiet.", "Speak quietly.", "Shout across the room.", "提醒要落在实际干扰阅读的音量上。"],
    ["english.rewrite-rule-to-fit-stated-purpose", "把英语规则改写成能解决问题的具体做法", "58-11", "people", "器材角/解决拥挤", "Don't crowd the desk.", "Only one person fits here.", "Line up and wait.", "All come at once.", "排队等候明确给出一次一人怎样落实。"],
    ["english.beijing-six-lower-give-a-polite-replacement-for-a-wasteful-action", "给英语环保图配一句能马上照做的提醒", "58-12", "plant", "公园/可执行的提醒", "Keep this park clean.", "An empty bag is on the path.", "Put the bag in the bin.", "Keep saying “Clean!”", "提醒要告诉人做哪一个动作，不能只重复目标词。"],
    ["english.fltrp-wusi-six-lower-distinct-sport-leaflet", "辨认英文运动折页中的规则与参加理由", "58-13", "sport", "球类活动/区分规则和理由", "Match rule", "The team needs a starting signal.", "Wait for the whistle.", "It's fun to play.", "等哨声是开赛规则，觉得好玩是参加理由。"],
    ["english.she54-six-lower-distinct-rule-agreement", "将英文班规中的禁止事项改写成明确行动", "58-14", "book", "图书角/把禁止改成做法", "Don't mix up the books.", "Match each number to its shelf.", "Sort by shelf number.", "Mix all the piles.", "按编号归位把不要混放改成能直接实施的做法。"],
    ["english.fltrp-wusi-seven-lower-distinct-rule-purpose", "把英语班级公约中的课堂行为与要解决的问题对应起来", "58-15", "people", "课堂/每个人都有机会", "Do not interrupt.", "Everyone needs a turn.", "Wait until they finish.", "Talk over them.", "等待别人讲完，有助于让每个人完整发言。"],
    ["english.identify-an-unnamed-venue-from-its-distinctive-rules", "用有区分度的英文规则判断告示属于哪个场所", "58-16", "map", "寻找场所/根据规则认地点", "Return books at the desk.", "Find the right room.", "Go to the library.", "Go to the gym.", "交还图书的提示比一般安静要求更能指向图书馆。"],
    ["english.pep-seven-lower-distinct-poster-goal", "为英语班规海报选出能落实共同目标的行动", "58-17", "people", "课堂海报/共同目标", "Hear every idea.", "A few voices take all the time.", "Give each person a turn.", "Let just one person talk.", "轮流发言直接对应每个人的想法能被听到这一目标。"],
    ["english.preserve-time-and-place-when-summarizing-an-english-school-rule", "把英语校规写成笔记时保留时段和地点", "58-18", "clock", "午休教室/保留时段地点", "Read here at lunchtime.", "Here means Room 2.", "Noon in Room 2.", "Any time in any room.", "笔记要同时保留午间和二号教室，不能把规定扩大到所有教室和时间。"],
    ["english.sflep-seven-upper-write-a-scoring-rule-that-names-the-winning-total", "写英语比赛规则时分清一轮怎样得分和最后怎样获胜", "58-19", "sport", "比赛/判断最终获胜", "One point per hit.", "The first to five points wins.", "Reach five to win.", "One hit wins the game.", "单次命中只得一分。必须把本轮得分和整场获胜条件分开。"],
    ["english.write-a-school-rule-and-test-who-it-affects", "在英语校规短文中比较规则的收益与影响", "58-20", "clock", "自习时段/兼顾收益和代价", "Keep the last ten minutes quiet.", "Review now. Discuss later.", "Save talk for the break.", "Talk through review time.", "安静时段有助复习，也压缩讨论时间。把交流另行安排可兼顾两者。"],
    ["english.sh8-learn-by-doing-identify-an-english-week-event-from-its-rule-and-participant-role", "按活动规则和参与者角色辨认英语周项目", "58-21", "work", "项目周/识别工作角色", "Team guides show the route.", "Visitors need directions.", "Lead the visitors.", "Count the tickets.", "show the route 是向导职责，和检票任务对应不同角色。"],
    ["english.sflep-nine-upper-turn-a-school-rule-proposal-into-an-implementation-plan", "给英语校规提案补上有执行者的落实办法", "58-22", "people", "共用器材/落实办法", "Return all equipment.", "Some items are still missing.", "Monitors check the list.", "Just hope for the best.", "提案需要落实到谁来做和做什么。班长核对清单便于检查遗漏。"]
  ].forEach(install);
  [
    ["english.yilin-eight-lower-index-order", "遇到相同首字母时按后续字母查英语词条", "59-0", "word", "第二位", "bag", "box", "bed", "b", "首字母都是 b，下一位 a、e、o 决定 bed 在中间。"],
    ["english.yilin-seven-upper-distinct-alpha-third", "同前缀英语词条如何继续按字母排序", "59-1", "word", "第三位", "back", "base", "bar", "ba", "共同前缀 ba 后是 c、r、s，所以 bar 居中。"],
    ["english.alphabetical-first-difference", "找第一个不同字母确定词的字母序", "59-2", "word", "同形开头", "animal", "apple", "ant", "an", "ant 和 animal 在第三位才分开，i 排在 t 前，an 又比 ap 靠前。"],
    ["english.pep-three-lower-distinct-word-guide", "借英文词汇索引中的字母分区和页号查找词项", "59-3", "ix", "2", "R · p12:room", "S · p15:student", "student", "T · p16:tea", "先找 student 的首字母 S，再读 S 栏标注的页号。"],
    ["english.jieli4-reference-follow-an-alphabet-group-across-a-page-break", "翻页时继续读未结束的字母组", "59-4", "ix", "2", "H · p7:hair 到 hill", "H 续 · p8:home 到 hot", "hospital", "I · p9:ice", "H 组跨页。hospital 在 home 之后、hot 之前，要看 H 的续页。"],
    ["english.luke4a-match-a-weekday-name-to-the-printed-calendar-label", "用词首字母区分英语日历上相近的星期短签", "59-5", "ix", "3", "Mon:Monday", "Tue:Tuesday", "Thursday", "Thu:Thursday", "二者都从 T 开始。Thursday 的第二个字母是 h，短签要保留 Thu。"],
    ["english.pep5b11-alpha-p75", "在字母词表中定位相同首字母的词", "59-6", "word", "起首字母", "actor", "art", "apple", "a", "三个词都以 a 开头，c、p、r 决定 apple 在第二行。"],
    ["english.pep5b11-alpha-p77", "根据共同前缀在词表中插入新条目", "59-7", "word", "共同前缀", "chair", "chat", "chalk", "cha", "cha 后分别是 i、l、t。跳过共同前缀再看。"],
    ["english.fj6b-index-p79", "在相同前缀后继续比较字母", "59-8", "word", "le 词条", "leaf", "lemon", "left", "le", "相同的 le 后是 a、f、m，left 要插在两者之间。"],
    ["english.fj6b-index-p80", "利用词表末段定位词条", "59-9", "word", "词表末段", "star", "sun", "tea", "st", "先比较首字母，t 在 s 后。两个 s 词再看第二个字母。"],
    ["english.jieli6b-alpha-p63", "在总词表中区分相近的 h 开头单词", "59-10", "word", "h 词表", "hill", "home", "hat", "h", "hat 的 a 在 i 和 o 前，所以插到开头。"],
    ["english.jieli6b-alpha-p64", "根据 ma 开头的词条插入查询卡", "59-11", "word", "ma 词条", "map", "market", "mark", "ma", "map 先到 p，mark 和 market 都到 r。mark 先结束，排在 market 前。"],
    ["english.fltrp-seven-upper-distinct-dictionary-next", "逐位比较英语单词的字母以定位词典词条", "59-12", "word", "短词先结束", "brush", "busy", "bus", "bu", "br 在 bu 前，bus 又是 busy 的完整开头。较短的 bus 放在前面。"],
    ["english.pep-seven-lower-distinct-word-neighbours", "在英语字母索引中按第二个字母定位相邻条目", "59-13", "word", "c 词段", "camera", "class", "choice", "c", "先比较第二位 a、h、l，choice 排在中间。"],
    ["english.pep-seven-upper-distinct-index-after-first", "在英语字母词表中依据后续字母定位相邻词条", "59-14", "word", "b 词段", "ball", "bell", "bat", "ba", "第三位 t 在 l 后，而第二位 a 在 e 前。bat 插在 ball 和 bell 之间。"],
    ["english.yilin-seven-lower-distinct-letter-order", "在英语字母词表中用第二和第三个字母定位词条", "59-15", "word", "第三位", "camp", "card", "cap", "ca", "ca 后是 m、p、r，cap 在两项之间。"],
    ["english.yilin-seven-upper-distinct-alpha-second", "按英语字母词表的第二个字母确定检索顺序", "59-16", "word", "词组边界", "book", "coat", "cake", "c", "b 在 c 前。同样是 c 开头，a 在 o 前。"],
    ["english.yilin-seven-upper-distinct-index-heading", "按英文页眉分区确定词条应查的字母段", "59-17", "ix", "2", "G:game 到 gym", "H:hat 到 house", "hobbies", "I:ice 到 item", "hobby 和 hobbies 都归 H 栏，复数形式没有改变首字母。"],
    ["english.kepu8-lower-biography-alphabetic-neighbours", "从 b 段相邻词定位 biography", "59-18", "word", "bi 词段", "bill", "bleed", "biography", "b", "bi 在 bl 前。bill 和 biography 第三位是 l、o，因此目标在两词中间。"],
    ["english.kepu8-lower-u-entries-guidewords", "按 U 段字母次序定位相邻词", "59-19", "word", "u 词段", "umbrella", "university", "unit", "u", "先比较 um 与 un，再比较 uni 后面的 t 和 v。"],
    ["english.sh8-appendix-alphabetical-multiword-entry-under-its-first-word", "在字母词表开头按首词定位多词短语", "59-20", "word", "多词短语", "at once", "at work", "at home", "at", "这三条第一个词相同，接着看第二个词的 h、o、w。at home 排在最前。"],
    ["english.sflep-nine-lower-review-index-unit-numbers-with-a-contents-map", "根据英语词汇索引末尾的单元号回查目录页段", "59-21", "ix", "2", "Unit 2:p10–17", "Unit 3:p18–25", "kite · 3", "Unit 4:p26–33", "练习索引末尾的 3 指单元。查目录的第三单元页段，不能直接翻到第三页。"]
  ].forEach(install);
  [
    ["english.discourse-signal-contrast", "用转折连接词定位观点变化", "60-0", "down", "but/我的看法", "I ~loved~ the plan at first.", "But now it seems ~too costly~.", "The writer has doubts now.", "The writer still loves it.", "but 后面的费用顾虑改变了原来的肯定态度。"],
    ["english.good-read-keep-a-negative-outcome-and-a-positive-review-in-one-concession", "用英语让步句同时保留不利情节和正向读后评价", "60-1", "up", "although/推荐理由", "Although the ending is ~sad~,", "I ~recommend~ this story of friendship.", "Sad ending, worth reading.", "Sad ending, avoid the book.", "悲伤的结尾保留在让步部分，主句仍然推荐这本写友谊的书。"],
    ["english.bnu-nine-upper-link-a-first-success-to-a-later-artistic-aim", "沿英文舞蹈经历区分动作练成的转折与后来理解的艺术意义", "60-2", "turn", "but/舞蹈经历", "I could finally ~do the turn~.", "But later I learnt to ~show joy~.", "Skill first, expression later.", "Joy first, skill later.", "成功转身是技术突破，后来才学会用动作表达情感。"],
    ["english.yilin-6u-robot-surprise", "用外出前的期待和回家后的发现读懂转折", "60-3", "down", "but/机器人", "I expected a ~clean room~.", "But I came home to a ~mess~.", "The result fell short.", "The robot met the goal.", "先核对出门前的期待，再核对回家后的实况。两处形成反差。"],
    ["english.pep-four-upper-original-still-happy", "借 but 和 still 对照故事中的结果与心情", "60-4", "up", "still/制作体验", "My plate ~isn't round~.", "I ~still like~ it.", "An uneven plate I like.", "A round plate I dislike.", "形状不圆是作品结果，仍然喜欢是作者的心情。"],
    ["english.fltrp-wusi-six-upper-distinct-contrast", "用英文 but 连接相同背景下的不同情况", "60-5", "turn", "but/两位姐妹", "Kim ~likes~ chess,", "but her sister ~doesn't~.", "They feel differently.", "They both like chess.", "but 后省略 like chess，结合 doesn't 可还原姐妹二人的不同喜好。"],
    ["english.fltrp-seven-lower-distinct-team-spirit", "用英语比分转折解释队伍精神和球迷褒奖", "60-6", "up", "yet/比赛精神", "Our team ~lost~.", "Yet they ~chased every ball~ to the end.", "The fans admired their effort.", "The fans saw a win.", "输球是结果，追到最后体现坚持。赞赏拼搏并不表示比赛赢了。"],
    ["english.fltrp-seven-lower-reading-turning-point", "用英语把体育比赛的转折动作接到收获上", "60-7", "up", "instead/赛场选择", "Kai couldn't ~shoot~.", "Instead, he ~passed~. Jo scored.", "A pass helped the team.", "Kai scored alone.", "转折动作是传球，接下来由队友得分。两件事的行动者不同。"],
    ["english.fltrp-eight-upper-distinct-looks-turn", "用英语解释看待外貌的转折发生在什么时候", "60-8", "turn", "but/外貌看法", "At ten I ~hated~ my curls.", "But at twelve I ~liked~ them.", "Her view changed by twelve.", "We know why she changed.", "年龄和态度交代了，材料并没有说明变化的原因。"],
    ["english.fltrp-wusi-eight-upper-distinct-even-so", "读懂英语 even so 承接困难后引出的意外进展", "60-9", "up", "even so/识别建筑", "I had ~only one photo~.", "Even so, I ~found~ the tower.", "Little evidence, success.", "No photo, no success.", "even so 承接只有一张照片的困难，引出仍然找到塔的进展。"],
    ["english.fltrp-wusi-eight-upper-distinct-legend-time", "根据英语传说中的转折和时间词解释节日相会", "60-10", "up", "but/节日传说", "They lived ~far apart~.", "But ~each autumn~ the two met.", "A meeting every autumn.", "A single meeting in spring.", "but 后的 each autumn 说明相会按年重复。"],
    ["english.fltrp-wusi-eight-upper-distinct-material-contrast", "解释英语艺术说明中作品效果与原料之间的反差", "60-11", "up", "yet/材料与成品", "The paper looked ~plain~.", "Yet the finished birds were ~wonderful~.", "Simple paper, striking art.", "Rare paper, ordinary birds.", "前句写材料，后句写作品。plain 和 wonderful 不能交换对象。"],
    ["english.ljpep-eight-upper-distinct-balanced-view", "从英语爱好短文的转折段读出作者对时间分配的看法", "60-12", "turn", "however/安排时间", "I ~enjoy~ drawing online.", "However, I ~make time~ for walks too.", "Keep both activities.", "Stop drawing online.", "however 补充时间安排上的限制，肯定画画和留时间散步都要保留。"],
    ["english.sflep-eight-upper-write-a-diary-turn-through-physical-reactions", "用两处身体反应在英文日记里写出情绪转折", "60-13", "up", "then/上台日记", "My hands ~shook~ on stage.", "Then I saw Mum. My voice ~steadied~.", "Nervous, then calmer.", "Calm, then nervous.", "手发抖和声音变稳是两处身体线索。看见妈妈是变化之间的事件。"],
    ["english.yilin-eight-lower-concession", "读 I see your point 后的让步与保留意见", "60-14", "turn", "but/讨论方案", "I ~see your point~,", "but I ~prefer another plan~.", "Understands, still disagrees.", "Agrees to the plan.", "理解对方的理由和接受对方的方案是两件事。"],
    ["english.fltrp-nine-upper-distinct-thought-experiment", "追踪英文环境假想结尾从设想到现实建议的转折", "60-15", "turn", "so/环境建议", "Without care, ~no one might visit~.", "So ~stay on the marked path~.", "A possible future and advice.", "No one has ever visited.", "设想中的后果尚未发生，末句是现在可以执行的建议。"],
    ["english.fltrp-wusi-nine-distinct-despite-challenge", "用英文让步句并置运动员面临的困难与坚持的选择", "60-16", "up", "although/运动经历", "Although she ~missed round one~,", "she ~kept practising~.", "Missed a round, kept going.", "Stopped after round one.", "让步句交代错过首轮，主句保留继续练习的选择。"],
    ["english.fltrp-wusi-nine-distinct-ups-downs", "结合英文经历中的转折理解 ups and downs", "60-17", "turn", "but/经历起伏", "Some days were ~easy~,", "but others were ~hard~.", "Both ups and downs.", "Only good times.", "easy 和 hard 分别支持经历中的顺利和困难两面。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-testimony", "在英文戏剧转折中找到改变判断的新证词", "60-18", "turn", "but/新证词", "I thought Lee ~ran away~.", "But Jo said Lee ~went for help~.", "Jo offers another reason.", "Jo saw Lee quit.", "新证词改变了对离开原因的解释，不能只根据离开就断定放弃。"],
    ["english.pep-nine-upper-distinct-music-agree-pivot", "从英文乐评对话辨认先认同再改谈个人偏好的转折", "60-19", "turn", "but/个人偏好", "I agree the flute ~sounds lovely~,", "but I ~prefer the piano~.", "Likes both, prefers piano.", "The flute is the favourite.", "先肯定长笛的声音，再说自己的首选，注意 prefer 的对象。"],
    ["english.sh9-leisure-write-a-concession-caption-with-the-result-as-its-main-point", "根据视频卡片用让步句突出实际结果", "60-20", "up", "though/现场记录", "Though it was ~crowded~,", "we ~found seats~.", "A crowd, yet seats for us.", "A crowd caused a late ticket.", "拥挤和仍找到座位构成让步反差。材料没有提供购票时间。"],
    ["english.yilin-nine-upper-distinct-life-beyond-the-screen", "用英文传记里的转折句辨别成就领域的变化", "60-21", "turn", "but/影响范围", "He was ~famous on stage~.", "But he also ~taught children~ in town.", "From performing to teaching.", "He only gave concerts.", "第二句把影响范围从舞台扩展到社区教学。"]
  ].forEach(install);
  [
    ["english.match-apostrophe-position-to-one-or-more-owners", "用撇号位置读写一位和多位所属者", "61-0", "book", "课本属于谁/一个女孩/几个女孩", "It is the _ book.", "It is the _ book.", "girl's", "girls'", "单数 girl 后加撇号和 s，复数 girls 已经以 s 结束，撇号放在末尾。"],
    ["english.possessive-before-noun", "区分名词前的所属词与可单独使用的物主代词", "61-1", "work", "我说的是同一个包/带名词/省去名词", "This is _ bag.", "This bag is _.", "my", "mine", "名词前用 my，单独替代 my bag 用 mine。"],
    ["english.joint-or-separate-ownership-in-family-labels", "区分英语家庭标牌中的共有与分别所有", "61-2", "people", "家庭标牌/共用一间/各有一间", "This is _ room.", "These are _ rooms.", "Jo and Ben's", "Jo's and Ben's", "共有时只在最后的人名上加所有格。各有一间时两个姓名分别标记所有格。"],
    ["english.pep5b11-whose-p54", "从所有者姓名推断下一句的物主代词", "61-3", "book", "这是谁的书/女孩 May/男孩 Leo", "It is _.", "It is _.", "hers", "his", "用 hers 代替 May's book，用 his 代替 Leo's book。"],
    ["english.fltrp-eight-lower-distinct-mind-pronoun", "在 make up one's mind 中核对物主代词与决定内容", "61-4", "people", "决定再试一次/两人自述/他人转述", "We made up _ minds.", "They made up _ minds.", "our", "their", "make up one's mind 中表示所属的词要随主语改变。两人各自作决定时用 minds。"],
    ["english.identify-found-item-and-verify-its-owner", "用英语失物信息核对物件与失主", "61-5", "work", "找有星形标记的蓝包/失主自述/同伴转述", "The blue bag with a star is _.", "It belongs to Jo. It is _.", "mine", "Jo's", "失主自己说 mine，旁人用 Jo's。要一起核对颜色、物名和特殊标记。"],
    ["english.whose-object-match-owner-label", "用 Whose 和所属表达寻找玩具主人", "61-6", "sport", "玩具火车属于 Bo/提问/回答", "_ toy train is this?", "It's _.", "Whose", "Bo's", "Whose 询问物主，回答用 Bo's 替代 Bo's toy train。"],
    ["english.jieli4-watch-switch-my-to-a-name-when-a-new-speaker-reports-the-owner", "换说话人时保留原来的主人和原物品", "61-7", "work", "绿围巾属于 Lin/Lin 自述/Nam 转述", "This is _ scarf.", "This is _ scarf.", "my", "Lin's", "换说话人时，my 的指向会变。Nam 要说 Lin's 才仍指原来的围巾。"],
    ["english.pep-four-upper-original-pack-mine", "从整理行李的对话判断 mine 指谁的衣物", "61-8", "work", "蓝外套属于 Bei/Bei 说/同伴说", "The blue one is _.", "The blue one is _.", "mine", "Bei's", "mine 指当前说话人，one 代替 coat。换说话人后需要重新标清物主。"],
    ["english.jieli5a-rev-keep-subject-pronouns-and-favorite-things-on-the-same-friend-card", "对照两张朋友卡核对 Her、His 与科目归属", "61-9", "book", "课表上的课/Aya 女孩/Bo 男孩", "_ art class is on Tuesday.", "_ science class is on Monday.", "Her", "His", "先对准姓名和课表，再选择 Her 或 His。不能对调二人的课。"],
    ["english.jieli5b-combined-of-our-and-parent-in-a-family-caption", "用 of 写合影内容，用 our 标共同所属，用 parent 确认家庭角色", "61-10", "people", "照片中的人是 Lin 的家长/合影内容/大家共有", "A photo _ Lin's parent.", "This is _ photo.", "of", "our", "of 指照片拍了谁。our 指这张照片归我们所有。parent 表示一位家长。"],
    ["english.pep5b11-collective-p48", "识别作品展里个人与集体的归属", "61-11", "book", "画展上的两幅画/小组作品/Jo 的画", "We all drew this. It is _.", "Jo drew that. It is _.", "ours", "Jo's", "小组共同拥有的作品用 ours，个人作品可用人名所有格。"],
    ["english.pep5b11-collective-p69", "把复习表中的两列物主形式放回句子", "61-12", "work", "你带来的背包/背包在后/背包已提", "Is it _ backpack?", "Is it _?", "your", "yours", "your 后需要被修饰的名词。yours 能独立代替整个所属短语。"],
    ["english.pep5b11-owner-p46", "在画作交流中判断 yours 与 mine 的指向", "61-13", "book", "画作问答/问对方/自己回答", "Is this painting _?", "Yes, it's _.", "yours", "mine", "提问者说 yours 指听话人。对方回答 mine 指自己。两处可以是同一人。"],
    ["english.pep5b11-owner-p49", "从有名词的所属短语换成独立代词", "61-14", "sport", "我们共用的球/保留球名/省略球名", "This is _ ball.", "The ball is _.", "our", "ours", "our ball 可整体换成 ours。替换后不再重复 ball。"],
    ["english.fltrp-seven-upper-distinct-possessive-slot", "根据英语名词是否出现选用两类物主代词", "61-15", "work", "她的书包/名词出现/独立作答", "It is _ bag.", "It is _.", "her", "hers", "此处 her 修饰 bag，hers 可以直接跟在 is 后面表示所属。"],
    ["english.pep-seven-lower-distinct-found-clues", "在英语运动用品对话里根据物主线索修改猜测", "61-16", "sport", "蓝球上的名签是 Max/先问你/核对名签", "Is this ball _?", "No, it is _.", "yours", "Max's", "问句是猜测，最后由蓝球上的名字修正物主。"],
    ["english.pep-seven-lower-distinct-pronoun-short", "用英语物主代词避免重复物品名称", "61-17", "book", "同学们的书/原短语/代替短语", "These are _ books.", "Those books are _.", "their", "theirs", "theirs 可替代 their books，避免重复书名。"],
    ["english.pep-seven-upper-distinct-plural-owner", "看英语所有格的撇号位置区分一人和多人", "61-18", "people", "教室门牌/一位教师/多位教师", "This is the _ room.", "This is the _ room.", "teacher's", "teachers'", "单数教师在 teacher 后加 's，复数 teachers 后只加撇号。"],
    ["english.sflep-seven-upper-mark-time-possessives-for-one-or-several-units", "给英语旅行时长短语标出单个时间单位和多个单位的所有格", "61-19", "clock", "步行时长/一个小时/两个小时", "It is an _ walk.", "It is two _ walk.", "hour's", "hours'", "一个时间单位用 hour's，两个用复数 hours 后加撇号。"],
    ["english.she54-seven-upper-distinct-job-possessives", "按名词是否出现选择职业介绍中的英语所属形式", "61-20", "work", "他们的工作/职业名称前/独立所属", "Teaching is _ job.", "This job is _.", "their", "theirs", "their 修饰职业名词 job，theirs 在这里作表语。"],
    ["english.yilin-seven-lower-distinct-possessive-slot", "区分英语物主代词能否单独作表语", "61-21", "work", "我的外套/修饰名词/独立表语", "It is _ coat.", "It is _.", "my", "mine", "my 后面接名词，mine 可以单独作表语，指 my coat。"]
  ].forEach(install);
  [
    ["english.pep-three-lower-distinct-clue-pet", "用英文动物谜语中的颜色和身体特征排除错误答案", "62-0", "legs", "水鸟/1/1", "It has a ~white body~.", "Its ~legs are long~.", "dark body/white body", "short legs/long legs", "white 描写身体，long 描写腿。只符合一条还不够。"],
    ["english.animal-guess-use-two-clues", "用两条英语特征线索核对动物答案", "62-1", "bird", "鸟类谜语/1/1", "It has ~green~ feathers.", "It has a ~long beak~.", "orange wing/green wing", "short beak/long beak", "先看羽毛，再检查鸟喙长度，交叉核对两处线索。"],
    ["english.pair-robot-parts-with-descriptions", "按机器人自述给身体部位配特征", "62-2", "robot", "小机器人/0/1", "My head is ~square~.", "My arms are ~long~.", "square head/round head", "short arms/long arms", "先确认头部形状，再换手臂长度。两处不能互换。"],
    ["english.pep-three-lower-distinct-fruit-features", "用英文外形短语把水果拼成的动物和特征配对", "62-3", "melon", "水果小动物/1/1", "~Grapes~ for eyes.", "A very ~big mouth~.", "lemon eyes/grape eyes", "small mouth/big mouth", "紫色圆片表示葡萄眼睛，大嘴对应 big mouth。"],
    ["english.pep-three-upper-descriptive-words", "在英文动物词卡里分开名称和样子", "62-4", "dog", "词卡 dog/0/1", "It is a ~dog~.", "A ~big golden~ dog.", "golden/brown", "small/big", "两幅都可叫 dog。big 和 golden 分别交代大小和颜色。"],
    ["english.yilin3-match-two-fruit-qualities-to-the-right-rhyme-noun", "按英语歌谣把两个特点归给同一个水果", "62-5", "fruit", "水果谜语/1/0", "It is ~small~.", "It is ~red~, too.", "green/red", "small/big", "两句描写同一个水果。同时满足小和红是这张卡的要求。"],
    ["english.adjective-links-property-to-the-right-noun", "用形容词说明哪件事物及其特点", "62-6", "fish", "寻找玩具/1/0", "The toy is ~small~.", "It looks like a ~fish~.", "rectangle/fish", "small/large", "两句说的是同一个玩具，先看大小，再核对形状。"],
    ["english.pep-four-upper-original-build-the-portrait", "逐句拼合英文描述中的身体部位和特征", "62-7", "tail", "补画小狗/1/1", "It has ~long ears~.", "It has a ~curly tail~.", "short ears/long ears", "straight tail/curly tail", "添加卷尾巴不能丢掉长耳朵。两条线索同时成立。"],
    ["english.describe-person-feature-preference-or-observed-habit", "用词区分人的外形描述、行为特点和兴趣", "62-8", "glasses", "只看人物外形/1/1", "He wears ~glasses~.", "A ~blue~ top. He runs.", "no glasses/glasses", "orange top/blue top", "眼镜和蓝色上衣都看得见。爱好或行为不能只由静态外形推出。"],
    ["english.yilin-5l-spots-and-actions", "从斑点和动作两条线索找出卡通角色", "62-9", "spots", "动作定格/1/1", "It has ~spots~.", "Now it ~jumps~.", "plain/spotted", "on the ground/in the air", "腾空时仍要保留身上的斑点。动作线索与外形线索可以同时核对。"],
    ["english.beijing-six-lower-separate-the-shape-of-a-lost-item-from-its-picture", "用 in the shape of 描述英语寻物卡上的物品外形", "62-10", "fish", "寻物卡/1/1", "In the shape of a ~fish~.", "It is ~large~.", "a box/a fish", "small/large", "in the shape of 说明外形，大号则由 large 给出。"],
    ["english.fj6b-look-p6", "从雪人图补写外形", "62-11", "snow", "雪人/1/1", "~Three~ buttons.", "One ~big~ snowball.", "one button/three buttons", "small body/big body", "数清身上的纽扣，再看下方雪球相对头部的大小。"],
    ["english.jieli6b-person-p28", "用具体衣物补充寻人描述", "62-12", "coat", "服装寻人/1/1", "A ~red hat~.", "A ~blue coat~.", "no hat/red hat", "orange coat/blue coat", "一条说明头上戴什么，另一条说明上衣，不要把颜色交换。"],
    ["english.jieli6b-person-p3", "合并身形与衣着两条线索", "62-13", "height", "体形与服装/1/0", "The ~taller~ one.", "In an ~orange~ top.", "shorter/taller", "orange top/blue top", "身高和衣着要一起保留，单独一个条件还可能选错人。"],
    ["english.pep-six-upper-original-landmark-clue", "从地名与独特外形辨认介绍对象", "62-14", "tower", "蓝湾地标/1/1", "A ~tall tower~.", "It has a ~clock~.", "low tower/tall tower", "no clock/a clock", "蓝湾是练习中的虚构地点。高塔加上钟面才对应这张地标卡。"],
    ["english.she54-six-upper-distinct-animal-modifiers", "在英语动物介绍中让修饰词紧跟要描述的特征", "62-15", "eyes", "小鸟的细节/1/0", "Two ~big eyes~.", "Two ~small feet~.", "small eyes/big eyes", "small feet/big feet", "big 紧跟着描述眼睛，small 修饰脚。检查两处形容词归属。"],
    ["english.write-and-test-an-english-riddle-with-distinguishing-clues", "用两个能区别对象的英语线索编写或核对灯谜", "62-16", "fruit", "灯谜候选/0/1", "I am ~green~.", "I am ~big~.", "green/red", "small/big", "让猜谜的人在这组大小和颜色都能变的图中，同时检验两条线索。"],
    ["english.pep-seven-upper-distinct-return-item", "依据英语失物描述用颜色和物名双重核对", "62-17", "box", "失物招领/1/0", "It's a ~pencil case~.", "It is ~black~.", "blue/black", "pencil case/book", "只有黑色或只有文具盒都不能确认失物，须同时满足物名和颜色。"],
    ["english.yilin-seven-lower-distinct-landscape-picture", "为英语地貌图选择兼顾高低和起伏的说明", "62-18", "hill", "地貌侧面/1/0", "The land is ~high~.", "The top is ~flat~.", "low/high", "flat/uneven", "高低与起伏是不同特征，要同时选择 high 和 flat。"],
    ["english.yilin-seven-lower-distinct-mountain-profile", "用英文山岳资料说明海拔、景物及观赏时机", "62-19", "dawn", "观景时间/1/1", "A ~high~ mountain.", "Come at ~sunrise~.", "low/high", "high sun/low sun", "海拔线索指向高山。日出时太阳靠近地平线，示意图不表示真实高度。"],
    ["english.yilin-eight-upper-distinct-animal-description", "在英语野生动物介绍里区分外形和行为线索", "62-20", "friends", "观察同伴/0/1", "One is ~shorter~.", "They rest ~together~.", "shorter/same height", "far apart/together", "个头是外形线索，一起休息是行为线索。靠近只示意位置，休息须依据原话。"],
    ["english.landmark-caption-evidence", "依据英语景点卡片介绍位置和特征", "62-21", "lake", "山湖示意/1/0", "~High~ in the hills.", "Known for a ~round~ lake.", "low/high", "rounder/narrow", "第一条说位置，第二条说特点。湖面用斜视图表示。"]
  ].forEach(install);
  [
    ["english.read-learning-tool-instruction", "从简短课堂指令中识别工具和动作", "63-0", "draw", "画线/工具", "Pick up a ~ruler~.", "Draw a ~straight line~.", "Use the ruler.", "Draw a wave.", "ruler 是直尺，straight line 说明画出的线要直。"],
    ["english.kepu8-money-track-if-trigger-across-a-plan-option-and-direction", "沿英语 if 条件链分别读出计划、可选行动和指令", "63-1", "work", "核对必做事项/条件", "If you have a model, you ~may~ join.", "~Bring~ a label.", "Take a label.", "Leave the label behind.", "满足条件后可以参加，携带标签是另给的行动指令。"],
    ["english.jieli5b-review-rebuild-a-negative-instruction-separately-from-time-marked-questions", "把否定指令和带时间的行动问句还原为不同句式", "63-2", "voice", "停止动作/否定词", "~Don't~ move.", "Did you move ~just now~?", "Stay still.", "Move now.", "第一句是当下的禁止指令，第二句核对刚才的动作。"],
    ["english.fj6b-task-p81", "区分课堂问候和操作指令", "63-3", "book", "听课堂用语/问候后面的动词", "~Good morning~, class.", "~Open~ your books.", "Open the book.", "Just say hello.", "问候和操作分开听。第二句才要求打开书。"],
    ["english.pep-four-lower-original-rule-after-change", "情境变化后重新判断该听哪条指令", "63-4", "voice", "跟随新口令/先后", "Stop ~reading~.", "It's time to ~sing~.", "Start singing.", "Keep reading.", "情境已经改变，stop 把旧活动停下，新指令明确下一步。"],
    ["english.fltrp-wusi-seven-lower-distinct-negative-modal", "在英文参观告示中区分禁止行为与不推荐行为", "63-5", "rule", "找明确禁止项/用词强弱", "You ~must not~ touch the art.", "You ~shouldn't~ bring food.", "Do not touch the art.", "Food is strictly banned.", "must not 是明确禁止，shouldn't 在这里表示不建议。"],
    ["english.build-a-sourced-health-poster-around-a-specific-action", "为英语健康海报核对风险来源、场所规则和目标行动", "63-6", "rule", "执行场所规则/入口标牌", "The floor is ~wet~.", "Please ~use the other door~.", "Take the other entrance.", "Walk across the wet floor.", "第一句只说明现场情况，第二句才写出应改走的入口。"],
    ["english.beijing-three-upper-follow-a-two-object-colouring-request", "按两条英文涂色指令把颜色给对物品", "63-7", "paint", "给色块涂色/左右", "Colour the ~left~ box red.", "Colour the ~right~ box blue.", "Red, then blue.", "Blue, then red.", "红色配左格，蓝色配右格。按位置和颜色两项核对。"],
    ["english.copy-short-instruction-word-space-period", "抄写短英语指令时保留词间空格和句末符号", "63-8", "book", "抄写一句话/空格和句点", "Copy this: ~Open the book~.", "Use ~spaces~ and a full stop.", "Open the book.", "Openthebook", "保留三个词之间的空格和句末的点，才能看清词的边界。"],
    ["english.garden-sign-symbol-and-action", "结合花园英文标牌和图标决定行动", "63-9", "plant", "花园标牌/否定", "Look at the ~flowers~.", "~Don't pick~ them.", "Leave the flowers there.", "Pick one flower.", "them 指花。看花和摘花是两个动作，后一个被禁止。"],
    ["english.pep-three-upper-imitate", "分清英语模仿口令中要做的动作和模仿的动物", "63-10", "animal", "模仿动作/动作与动物", "Watch the ~duck~.", "~Walk~ like it.", "Walk like a duck.", "Fly like a bird.", "duck 指模仿对象，walk 指要执行的动作。"],
    ["english.pep-three-upper-reverse-count", "辨认英语跳绳口令里的顺数和倒数", "63-11", "count", "听辨倒数/顺序", "~Five~, four, three.", "Two, ~one~. Go!", "Count down.", "Count up.", "从五到一是倒数，跳动的圆点跟随这个顺序。"],
    ["english.yilin3-separate-a-fruit-trick-count-in-from-its-shown-quantity", "从英语戏法对话分清数拍口令和展示件数", "63-12", "work", "分清拍数与物品/名词", "One, two, ~three~. Look!", "I have ~two cards~.", "Show two cards.", "Show three cards.", "第一句数到三是节拍，第二句的 two 才说明卡片件数。"],
    ["english.beijing-four-lower-match-a-positive-or-negative-game-instruction-to-the-right-scene", "按英语运动会口令里的动作和位置给场景编号", "63-13", "play", "到位再开始/地点", "Go to ~line two~.", "Wait, then ~run~.", "Line two, then run.", "Run to line one.", "two 修饰 line。按口令先到第二条线，再等待开跑。"],
    ["english.match-a-washing-action-to-a-body-part", "按英语动作提示找准清洁的身体部位", "63-14", "people", "辨认动作部位/身体部位", "Point to your ~hands~.", "~Wash~ them, please.", "Wash your hands.", "Wash your face.", "them 回指第一步指过的双手。"],
    ["english.pep-four-lower-original-utensil-quantity", "按请求递对餐具及数量", "63-15", "meal", "递出餐具/数量", "Please bring some ~spoons~.", "We need ~three~.", "Bring three spoons.", "Bring two forks.", "先记餐具种类，再用后续的数量补全请求。"],
    ["english.pep4-family-distinguish-a-stated-rule-from-the-observation-behind-an-immediate-warning", "从印刷对话分清家庭规则和引发本次提醒的观察", "63-16", "night", "找出家规/本次观察", "The light is ~still on~.", "Always ~turn it off~ when you leave.", "Turn it off before leaving.", "Always keep it on.", "第一句是本次观察，第二句的 always 标出离开时的一贯要求。"],
    ["english.jieli5b-review-distinguish-a-prompt-to-answer-from-scrambled-words-to-unpack", "根据指令分辨要回答问题还是用词卡重排句子", "63-17", "book", "完成词卡任务/任务动词", "Don't ~answer~ the question.", "~Put the words in order~.", "Arrange the words.", "Write your answer.", "要求重排词卡成句，不能把它改做答题。"],
    ["english.fj6b-body-p18", "听清对话中的动作指令", "63-18", "work", "执行最后一步/动作次序", "Pick up the ~blue card~.", "~Give it to Jo~.", "Pass the blue card to Jo.", "Keep the card.", "it 指刚拿起的蓝卡。拿起只是第一步，还要交给 Jo。"],
    ["english.sflep-seven-lower-match-a-landscape-shot-to-its-voice-over", "给英语自然景观短片分开写镜头指令和解说词", "63-19", "screen", "选择镜头动作/镜头与解说", "~Zoom in~ on the lake.", "Say, “The water is ~clear~.”", "Move in on the lake.", "Say the camera direction.", "第一句给拍摄者，第二句的引语才是面向观众的解说。"],
    ["english.yilin-eight-upper-distinct-glue-roles", "区分英文手作词汇中物品名称与动作指令", "63-20", "work", "按手作指令操作/名词与动词", "Here is a ~sheet of paper~.", "~Fold~ it once.", "Fold the sheet once.", "Just name the paper.", "paper 指材料，fold 才是要对纸完成的动作。"]
  ].forEach(install);
  [
    ["english.beijing-four-lower-find-the-host-building-before-giving-turns-to-an-activity", "先在英语地图上找到活动所在建筑再判断转弯方向", "64-0", "R", "Gate/Tree/参加画展", "Our show is in the ~Art Hall~.", "Turn ~right at the tree~.", "Art Hall", "Gym", "先把画展对应到美术厅，再走到树旁向右转。方向以行人面向为准。"],
    ["english.yilin-5l-after-the-stop", "把到站后的问路回答还原成步行路线", "64-1", "L", "Bus stop/Bank/到站后步行", "Get off at the ~bus stop~.", "At the ~bank~, turn left to the park.", "Park", "Shop", "先下车，再到银行，最后向左去公园。不能提前转弯。"],
    ["english.pep-seven-upper-distinct-directions-chain", "顺着英语问路文字稿追问到具体房间", "64-2", "R", "Hall/Library/找阅览室", "Go ~behind the hall~ to the library.", "Inside, ask for the ~reading room~.", "Reading room", "Office", "先找到图书馆，进去后还要追问室内房间。图中把馆内路线简化成最后一段。"],
    ["english.jieli4-school-combine-an-invitation-room-with-a-floor-direction", "从邀请卡找所去房间，再用楼层信息给客人指路", "64-3", "L", "Gate/Stairs/参加茶会", "Tea is in ~Room 2~ upstairs.", "Go ~up one floor~ and turn left.", "Room 2", "Room 4", "邀请卡给出房间，楼梯处的提示补充楼层和转向。"],
    ["english.beijing-five-lower-begin-the-sightseeing-route-on-day-two", "按英语行程标注从第二天才开始的游览路线", "64-4", "R", "Station/Hotel/第二天游览", "~Day one~ ends at the hotel.", "On day two, go to the ~zoo~.", "Zoo", "Lake", "第一天在酒店结束，次日才开始游览。"],
    ["english.beijing-five-lower-complete-city-notes-for-places-route-and-things-to-do", "用英语城市介绍图分别组织名胜、南北路线和可做的事", "64-5", "L", "South gate/Bridge/从南门看古塔", "Go ~north~ to the bridge.", "Turn west to see the ~tower~.", "Tower", "Station", "图上北下南。向北行走时，西方在左侧，塔是参观目标。"],
    ["english.beijing-five-lower-recover-the-northern-and-southern-ends-of-a-route", "从英语地点说明认出路线两端并按指定方向重排", "64-6", "R", "South/Clock/从南端走到东端", "Start at the ~south~ entrance.", "Turn ~east~ by the clock.", "East gate", "West gate", "先定起点，向北走到钟旁再向右，路线终点在东面。"],
    ["english.integrate-plan-day-route-and-activities-from-two-sources", "综合路线图和活动安排写出能执行的一日计划", "64-7", "R", "Gate/Café/赶九点活动", "It's ~8:50~. Science starts at nine.", "~Lab~ — five minutes via the café.", "Lab", "Gym", "先查九点活动在实验室。按提示步行五分钟可在八点五十五分到达。"],
    ["english.jieli5b-direct-way-over-there-and-a-short-request-to-wait", "用 way 问路线，用 over there 指位置，用 wait a minute 请稍候", "64-8", "L", "Station/Desk/问路后的等待", "~Wait a minute~, please.", "Now go left to the ~library~.", "Library", "Market", "第一句表示稍候。第二句才告诉行进方向，不能把 minute 当成走路时长。"],
    ["english.jieli5b-review-find-the-stated-problem-that-prompts-a-route-request", "找出促使人物问路的具体困难", "64-9", "R", "Street/Map/找到入口", "I can't find the ~entrance~.", "It's on the ~right~ of the map.", "Entrance", "Tickets", "需要找展厅入口，材料没有说明门票存在问题。"],
    ["english.jieli5b-route-anchor-next-to-it-in-the-landmark-named-in-the-reply", "从路线答话找回 next to it 所指地标", "64-10", "L", "Gate/Map board/找相邻地点", "Look for the ~map board~.", "The shop is ~next to it~, on the left.", "Shop", "Bridge", "it 回指转弯处的地图板。再结合左侧的提示找商店。"],
    ["english.jieli5b-route-build-a-shared-city-model-and-keep-the-same-nearby-pair", "为纸面城市图定位相邻设施并交换问答", "64-11", "R", "Road/Bank/问答找邮局", "What's ~next to the bank~?", "The ~post office~, on its right.", "Post office", "Farm", "先固定银行，再核对相邻的邮局。交换问答仍要保留两处位置关系。"],
    ["english.jieli5b-route-choose-a-follow-up-that-specifies-the-remaining-turn-detail", "问路答复少给一项时，追问缺的转向", "64-12", "L", "Gate/Art room/补问转向", "Walk to the ~art room~.", "Which way then? ~Left~ for music.", "Music room", "Pool", "只收到第一句还缺路口方向，追问后补出通向音乐室的左转。"],
    ["english.jieli5b-route-distinguish-the-side-of-the-turn-from-the-side-of-the-destination", "区分转弯方向和终点所在侧", "64-13", "R", "Station/Clock/转向与建筑所在侧", "At the clock turn ~right~.", "The bank is on ~your left~ then.", "Bank", "Museum", "向北出发，先右转向东。此时左侧是北，银行位于东段道路上方。两个方向各有参照。"],
    ["english.jieli5b-route-treat-a-transport-suggestion-and-a-persons-routine-as-different-information", "分开可选出行方式、说话人的习惯与路线细节", "64-14", "L", "Home/Park/本次步行", "I often cycle, but ~today I walk~.", "Go left by the park to ~school~.", "School", "Shop", "习惯骑车并不代表本次也骑车。本次沿公园旁的步行路线去学校。"],
    ["english.jieli6b-visit-p37", "在地图讨论中辨认当前城市和游览目标", "64-15", "R", "City A/Station/想去的城市", "We are ~in City A~.", "We want to visit ~City B~.", "City B", "City C", "实际所在与游览目标分开。示意图只记录这次选择的方向。"],
    ["english.compare-historical-route-network-and-planned-trip", "区分英语材料里的历史路线网络和一次旅行计划", "64-16", "L", "Town A/Market/此次计划", "Old routes ~linked many towns~.", "Our trip goes to ~Town B~.", "Town B", "Town C", "历史路线形成网络，示意图突出的是这次选中的行程。"],
    ["english.yilin-seven-lower-distinct-correct-tour", "按英文景点导图改正地点和活动细节", "64-17", "R", "Gate/Bridge/观景台活动", "Take the right path to the ~deck~.", "~Take photos~ there.", "Deck", "Ticket office", "前往观景台自己拍照。材料没有说可以到售票处领取照片。"],
    ["english.renai8l-keep-a-traders-home-origin-separate-from-the-usual-route-in-an-english-story", "区分英语商旅故事里的来处、习惯路线和本次停留地", "64-18", "L", "Port/Market/商人本次落脚点", "He ~usually~ heads east.", "Today he stays at the ~inn~.", "Inn", "East gate", "平时东行是习惯，这次住处由 today 所在句给出。"],
    ["english.fltrp-wusi-nine-distinct-riverside-tour", "按英文小镇步行导览核对沿途地标和游览顺序", "64-19", "L", "Gate/Garden/小镇游览", "See the ~statue~ in the garden.", "~Then~ visit the theatre.", "Theatre", "Shop", "先在花园看雕像，再去剧院，不能把终点当成第一站。"],
    ["english.she54-nine-lower-visitor-signs", "用英语场馆标志和活动时刻安排观赛路线", "64-20", "R", "Gate/Hall P/下午观赛", "Tennis in ~Hall P~ this morning.", "Races at ~Track C~ this afternoon.", "Track C", "Court B", "上午的网球在 P 馆。下午看比赛要离开馆区，前往 C 赛道。"]
  ].forEach(install);
  [
    ["english.digraph-sh-ch-th", "把常见辅音字母组合当作整体拼读", "65-0", "ear", "先框住两个辅音字母，再读词", "~sh~ip", "~ch~ip", "sh /ʃ/", "ch /tʃ/", "ship 和 chip 的元音与末音相同，先区分开头的辅音。"],
    ["english.fltrp-wusi-six-upper-distinct-sound-pairs", "利用英文辅音表区别 th 和 sh 表示的不同音", "65-1", "ear", "找出 th 和 sh 的不同", "~th~in", "~sh~in", "th /θ/", "sh /ʃ/", "这里有相同的 in，首音分别是 /θ/ 和 /ʃ/。"],
    ["english.fltrp-seven-upper-distinct-onset-symbol", "利用英语辅音表辨认字母组合对应的开头音", "65-2", "ear", "写法相同的 th，比较首音", "~th~ink", "~th~ose", "/θ/", "/ð/", "think 的起音和 thank 同组。those 的 th 和 this 同组。"],
    ["english.fltrp-eight-lower-distinct-initial-clusters", "按英语书面音标把词首辅音组合分组", "65-3", "ear", "读出词首三个辅音", "~str~eet", "~spr~ing", "/str/", "/spr/", "先对齐 s 和 r，中间分别是 /t/ 和 /p/。"],
    ["english.pep5b11-cl-p6", "比较词首两个辅音中的第一个音", "65-4", "ear", "比较紧靠 l 的第一个字母", "~cl~ap", "~pl~an", "/kl/", "/pl/", "两个起首组合末尾都是 /l/。clap 先发 /k/，plan 先发 /p/。"],
    ["english.beijing-four-lower-hear-the-same-ending-in-ch-and-tch", "对照英语熟词中 ch 和 tch 表示的同一个尾音", "65-5", "ear", "结尾同一个音，写法有多长", "bea~ch~", "ca~tch~", "ch /tʃ/", "tch /tʃ/", "ch 和 tch 在这两个例词里发同一个尾音，拼写长度不同。"],
    ["english.beijing-four-lower-sort-the-sh-sound-at-the-two-ends-of-a-word", "把英语短词里的 sh 按词首和词尾分组", "65-6", "ear", "找到 /ʃ/ 在开头还是末尾", "~sh~op", "fi~sh~", "开头 /ʃ/", "结尾 /ʃ/", "shop 开头和 fish 结尾都把 sh 作为一组读。"],
    ["english.beijing-five-lower-hear-the-next-consonant-after-initial-s", "辨认英语词首 sp、st、sw 中紧接着 s 的辅音", "65-7", "ear", "紧接 s 的音是什么", "~sp~in", "~st~op", "/sp/", "/st/", "spin 和 stop 开头的第二个辅音不同。再试 swim，那里是 /w/。"],
    ["english.beijing-five-lower-switch-the-last-letter-to-read-nd-nk-nt", "换掉 n 后的字母拼读 nd、nk、nt 收尾的英语短词", "65-8", "ear", "比较 n 后的末字母", "ba~nd~", "ba~nk~", "nd /nd/", "nk /ŋk/", "band 和 bank 末音不同。对照 tent，nt 表示 /nt/。"],
    ["english.pep5b11-th-p40", "比较 th 在两个熟词中的清浊", "65-9", "ear", "哪个 th 和 this 一样", "~th~ree", "~th~at", "清音 /θ/", "浊音 /ð/", "three 与 thin 同组，that 与 this 同组。"],
    ["english.pep5b11-wh-p60", "按实际起始音分辨不同的 wh 问词", "65-10", "ear", "对照 wh 问词的实际首音", "~wh~at", "~wh~o", "/w/", "/h/", "按本表，what 的开头读 /w/，who 的开头读 /h/。"],
    ["english.fltrp-wusi-six-lower-distinct-final-clusters", "依据英文发音指南辨别复数词末尾的辅音组合", "65-11", "ear", "找复数单词共有的两音结尾", "be~ds~", "car~ds~", "/dz/", "/dz/ 结尾", "两词的词干都以 d 的音结束，加复数 s 后结尾同为 /dz/。"],
    ["english.jieli6b-sound-p12", "对照 tch 与 dge 的词末读音", "65-12", "ear", "找结尾的三字母组合", "ma~tch~", "bri~dge~", "/tʃ/", "/dʒ/", "match 的 tch 和 bridge 的 dge 清浊有别。"],
    ["english.jieli6b-sound-p36", "辨认 kn 和 wr 中未读出的字母", "65-13", "ear", "圈出开头没有发音的字母", "~k~nee", "~w~rite", "k 不发音", "w 不发音", "knee 从 /n/ 开始，write 从 /r/ 开始。首字母没有单独发音。"],
    ["english.jieli6b-sound-p42", "分辨 sp 与 st 起首的辅音组合", "65-14", "ear", "听清 s 后的辅音", "~sp~oon", "~st~ar", "/sp/", "/st/", "s 后分别是 /p/ 和 /t/，两组都从 s 开始。"],
    ["english.jieli6b-sound-p48", "按读音给 ph 和 qu 词卡归类", "65-15", "ear", "看相邻的 ph 和 qu", "~ph~oto", "~qu~een", "ph /f/", "qu /kw/", "photo 的 ph 给出一个辅音，queen 的 qu 对应两个连续辅音。"],
    ["english.fltrp-seven-lower-distinct-sound-sort", "根据英语音标区分词首辅音", "65-16", "ear", "先听首音，再对比元音", "~sh~op", "~sh~eep", "sh /ʃ/", "也读 /ʃ/", "首音都是 /ʃ/。后面的元音不同，不能据此把首音分到两组。"],
    ["english.pep-seven-lower-distinct-sound-slot", "按英语辅音表辨别 c 在词首或词中的实际读音", "65-17", "ear", "比较 c 在两个位置的实际读音", "musi~c~", "~c~lass", "末尾 /k/", "开头 /k/", "music 的末音和 class 的首音相同，字母位置不一样。"],
    ["english.yilin-seven-upper-distinct-consonant-spelling", "从英语辅音表找不同拼写代表的相同辅音", "65-18", "ear", "找出同一个 /f/ 的不同写法", "~ph~one", "~f~ish", "ph /f/", "f /f/", "phone 和 fish 的起音相同，写法不同。"],
    ["english.fltrp-eight-lower-distinct-sound-chart", "用英语辅音表区分 th 拼写对应的两个音标", "65-19", "ear", "框住读音表里的清辅音", "~th~in", "~th~ank", "/θ/ 开头", "也读 /θ/", "两个 th 都读 /θ/。对照 those，那里读 /ð/。"],
    ["english.sh8-appendix-use-a-phonetic-chart-example-instead-of-spelling-alike", "用音标和例词核对拼写相同的 th 两种标音", "65-20", "ear", "找到有声的 th 组合", "~th~is", "~th~ose", "this /ð/", "those /ð/", "这两个词的起始音都是 /ð/，不能直接套用 think 的 /θ/。"]
  ].forEach(install);
  [
    ["english.revise-an-english-poster-sentence-and-recheck-the-source", "根据反馈改写英文海报句并回查事实", "66-0", "fact", "日期", "海报把周五写成了周四", "Join us on ~Thursday~.", "Friday", "Saturday", "核对活动表后只替换日期，保留原来的邀请。"],
    ["english.yilin-seven-lower-distinct-visitor-guide", "根据英文读者反馈修改家乡旅行折页", "66-1", "fact", "行程安排", "折页说可以乘船，码头却已关闭", "You can ~take a boat~ here.", "walk by the lake", "go sailing", "湖畔步行仍可行，关闭码头后不能继续推荐乘船。"],
    ["english.renai8l-revise-one-criterion-in-a-cultural-food-draft-after-comparing-two-ratings", "比较英语习作自评与互评，按一条指出的问题改具体句子", "66-2", "fact", "可见的细节", "互评说只写好玩，没写做了什么", "At camp, ~it was fun~.", "we drew birds", "it was very nice", "补入一个看得见的活动，比换另一个评价词更具体。"],
    ["english.sh9-love-revise-a-special-gift-article-by-connecting-its-details-to-personal-meaning", "根据英语写后清单补充礼物细节为何有意义", "66-3", "fact", "礼物意义", "补出奶奶亲手制作这层意义", "The scarf matters ~a lot~.", "because Gran made it", "very much", "because 引出意义来源，very much 只增加程度。"],
    ["english.fltrp-wusi-six-lower-distinct-writing-check", "应用英文故事互评清单检查时态和顺序词", "66-4", "fact", "过去时", "昨天的故事，保留先后顺序", "Then we ~go~ home.", "went", "will go", "Then 表示接下来，昨天发生的动作还需用过去式 went。"],
    ["english.she54-six-upper-distinct-reply-boundaries", "校对校园英文回帖时给陈述和提问标出正确的开头与结尾", "66-5", "fact", "标点", "上一句是陈述，下一句要提问", "I like art. ~do you.~", "Do you?", "do you!", "问句开头的 D 要大写，结尾用问号。"],
    ["english.notice-and-repair-your-own-english-meaning-error", "核对自己说写的英语，找出并改正影响意思的一处", "66-6", "fact", "本人核实", "原意是妹妹有蓝包，检查代词", "My sister loves ~his~ blue bag.", "her", "my", "物主是妹妹，修饰 blue bag 的词应和她相配。"],
    ["english.sflep-seven-lower-spell-short-comparisons-in-weather-notes", "校对英文景区记录里 dry 和 hot 等短形容词的比较形式", "66-7", "fact", "比较级", "比较天气，核对 dry 和 hot", "It is ~dry and hot~ than here.", "drier and hotter", "dryer and hot", "dry 变 y 为 i 再加 er，hot 双写 t 后加 er。两个词都要用比较级。"],
    ["english.kepu8-lower-revise-a-draft-to-show-a-supported-cause", "依据英语写作互评意见补出有证据的原因", "66-8", "fact", "证据", "路面湿了，记录中写明下过雨", "The road was wet ~for a reason~.", "because it rained", "because it snowed", "能核实的是下雨，不能为了加理由就把雨改成雪。"],
    ["english.revise-a-chain-story-so-the-narrator-and-participants-stay-clear", "改英文接龙故事时固定叙述人并核对代词", "66-9", "fact", "叙述者", "开头是 Jo 自述，后面保持第一人称", "I am Jo. ~She~ found the key.", "I", "They", "叙述者未变，行动者也仍是 Jo，后一句应继续用 I。"],
    ["english.revise-a-health-reflection-for-meaning-and-reader-feedback", "用衔接与准确的频率改写英语反思并核对反馈", "66-10", "fact", "真实频率", "记录只显示周一、周四各一次", "I practised ~every day~.", "twice this week", "once a week", "本周两次有记录，不可把这一周的观察扩大到每天。"],
    ["english.revise-application-email-using-feedback-and-format", "按反馈修改英语应用邮件并核对主旨与格式", "66-11", "fact", "邮件主题", "正文在借书，主题也要反映来意", "Subject — ~My holiday~", "Borrowing a book", "My new shoes", "主题行要帮助收件人预测正文内容。"],
    ["english.sflep-eight-lower-repair-the-exact-boundary-in-a-green-habits-survey", "按反馈修订英文环保问卷中重叠或遗漏的边界选项", "66-12", "fact", "不重不漏", "问卷面向 6 至 12 岁，避免年龄重叠", "A: 6–9. B: ~9–12~.", "10–12", "11–12", "九岁已在 A 栏，B 从十岁起，两个区间才能不重复也不遗漏。"],
    ["english.yilin-eight-upper-distinct-schools-comparison", "比较英文学校资料时保留各校对应的课程和理由", "66-13", "fact", "学校与课程", "甲校教美术，乙校教音乐", "A offers art. B offers ~art~.", "music", "dance", "只修订乙校的课程，不能把甲校的信息整行复制。"],
    ["english.fltrp-wusi-nine-distinct-scope-school", "修正英文学校活动概述中被扩大的人数范围和目标", "66-14", "fact", "范围", "记录只提到六班的部分同学", "~All pupils~ joined the clean-up.", "Some pupils in Class 6", "Everyone in Class 6", "保留班级与部分参与者的范围，不能扩成全班。"],
    ["english.respond-to-specific-appreciation-and-repair-in-an-english-exchange", "在英语对话中致谢、确认反馈并提出必要补救", "66-15", "fact", "回应反馈", "感谢后还要说清楚怎样补救", "Thanks. ~Goodbye~.", "I'll fix the date", "Thanks again", "说出具体的修订行动才让对方知道问题会怎样处理。"],
    ["english.sh9-better-me-revise-the-one-email-part-flagged-by-the-advice-checklist", "根据英语回信自查项只修订待完善的部分", "66-16", "fact", "末尾缺项", "开头和内容已好，结尾缺落款", "Best wishes, ~...~", "Jo", "Dear Jo", "此处是发件人签名，不应重新写一遍收信人称呼。"],
    ["english.sh9-ideas-revise-a-draft-against-meaning-and-sentence-type-checks", "按英语写作自查表同时核内容、句式和标点", "66-17", "fact", "句式与标点", "问对方喜不喜欢这本书", "~you like the book.~", "Do you like the book?", "You like a game.", "保留对象 the book，用 Do 引出一般疑问句，补好问号。"],
    ["english.sh9-leisure-revise-a-film-review-by-filling-one-gap-without-blurring-opinion-and-fact", "按英语影评清单补一处缺漏并维持信息顺序", "66-18", "fact", "影评依据", "同一段配乐再次出现时人物重逢", "The music ~proved the genre~.", "drew my eye to the reunion", "made everyone cry", "写清这处音乐对自己观看的作用，不能替所有观众作判断。"],
    ["english.sh9-twain-revise-a-character-description-using-a-matched-thought-speech-or-action", "按写后清单给英文人物评论补充吻合的想法和行动", "66-19", "fact", "想法与行动", "人物担心门锁着，后来试了把手", "She ~knew~ it was locked.", "worried", "proved", "担心不表示已经证实。试把手是核实的行动。"],
    ["english.yilin-nine-upper-distinct-correct-a-misattributed-claim", "按英语来信中的人物订正错配的信息", "66-20", "fact", "来信人", "只有 Kim 提到周二不能来", "~Leo~ cannot come on Tuesday.", "Kim", "Everyone", "把限制归回实际提出它的人，不能扩大到所有人。"]
  ].forEach(install);
  [
    ["english.beijing-four-upper-keep-the-filling-change-the-drink", "在英语点餐中只替换缺货的一项", "67-0", "food", "Jo/替换后", "No ~rice~. How about bread?", "~Bread~ is fine. Keep the fish.", "Bread and fish", "Rice and fish", "米饭缺货，获同意后只替换成面包。鱼保留。"],
    ["english.pep-three-lower-distinct-breakfast-chain", "接续英文早餐点单时保留原来的食物并添一项", "67-1", "food", "Ann/追加项", "Eggs and toast, please.", "And some ~soup~ too.", "Soup", "More eggs", "too 提示新增，原来的蛋和吐司还在。"],
    ["english.jieli4-food-build-an-order-for-one-person-from-their-spoken-request", "点餐时把服务员的问候和每个人自己点的东西分清", "67-2", "food", "Max/本人点单", "Welcome! I'm ~Eva~.", "I'm ~Max~. Tea, please.", "Tea", "Welcome", "Eva 先问候，点单的是 Max，问候语不登记为商品。"],
    ["english.jieli4-food-confirm-which-flavour-a-customer-agreed-to-before-serving", "从笼统的饮品请求追问到对方同意的具体口味", "67-3", "food", "Sue/果汁口味", "Would you like ~orange~ juice?", "No. ~Pear~ juice, please.", "Pear juice", "Orange juice", "橙汁是提议，最终明确选择的是梨汁。"],
    ["english.pep-four-lower-original-final-purchase", "从试选和最终决定中找出实际购买数量", "67-4", "shop", "Bo/购买数量", "I ~like~ these shoes.", "I'll buy ~two pairs~ of socks.", "Two pairs of socks", "Two pairs of shoes", "喜欢鞋子和决定购买两双袜子不同，注意词组 two pairs。"],
    ["english.pep-four-lower-original-fit-change", "从 too long 判断需要怎样更换衣物", "67-5", "shop", "Kai/更换要求", "This coat is ~too long~.", "May I try a ~shorter~ one?", "Shorter coat", "Longer coat", "too long 表示过长，换货应朝缩短的方向。"],
    ["english.pep-four-lower-original-plural-price", "把 How much are they 和对应商品的标价配对", "67-6", "shop", "Meg/商品标价", "How much are the ~sunglasses~?", "~Ten~. The hat is six.", "Ten", "Six", "复数商品是太阳镜，帽子的价格另记。"],
    ["english.beijing-five-lower-distinguish-a-market-compliment-from-a-decision", "分清英语集市上的称赞、想买和明确选定", "67-7", "shop", "Lee/确定购买", "I like the ~red~ one.", "I'll ~buy~ the blue one.", "Blue", "Red", "like 只表喜好，buy 对应最后选择。"],
    ["english.beijing-five-lower-separate-shopping-needs-from-a-wish-listening-for-why", "从英语购物理由辨认现在的需要和单纯的喜欢", "67-8", "shop", "Mia/眼下需要", "The toy looks ~nice~.", "I ~need~ a schoolbag today.", "Schoolbag", "Toy", "nice 是评价，need 和 today 一同标明当前需要。"],
    ["english.jieli5a-food-record-a-request-and-a-reply-as-separate-order-states", "检查点单追加项是否获同意，再决定写入哪里", "67-9", "food", "Jim/可供应项目", "Rice and fish? ~Yes~.", "Tea? Sorry, ~no tea~ today.", "Rice and fish", "Fish and tea", "确认提供的饭和鱼可保留。茶虽被问到却缺货。"],
    ["english.jieli5a-rev2-distinguish-permission-to-order-from-the-specific-food-choice", "先确认可以点食物，再记录具体想要哪项", "67-10", "food", "Amy/具体选择", "What would you ~like~?", "Some ~noodles~, please.", "Noodles", "Any food", "询问时不限定食物，答话才给出具体项目。"],
    ["english.listen-to-an-english-food-order-and-keep-the-final-items", "听英文点餐并记录最后确认的食物和饮品", "67-11", "food", "Kim/最后订单", "A ~cake~, please. With milk?", "~Water~ instead of milk.", "Cake and water", "Cake and milk", "instead of 只替换饮料，蛋糕仍保留。"],
    ["english.yilin-5u-smart-list", "用购物清单检验临时看中的东西是否合用", "67-12", "shop", "Ray/照清单核对", "The list says ~blue pens~.", "These red pens are ~cheap~.", "Blue pens", "Red pens", "便宜不能替代清单中的颜色条件。"],
    ["english.pep-six-upper-original-goods-or-services", "分清买到一件物品和付费请人做事", "67-13", "shop", "Pat/付费内容", "Did you ~buy~ a bike?", "No. I paid to ~fix~ mine.", "A repair", "A new bike", "付钱修原来的车属于服务，没有购入新车。"],
    ["english.pep-six-upper-original-later-goal", "把以后想买的东西和眼下需要分开", "67-14", "shop", "Jo/本次购买", "I'll get a lamp ~next month~.", "I need a ~ruler today~.", "Ruler", "Lamp", "时间短语把未来购买和眼下需要分开。"],
    ["english.assign-an-english-food-request-to-a-person-and-the-correct-column", "在不同人和食品饮品之间核对英文订单", "67-15", "food", "Ben/按人核对", "~Sue~ asked for milk.", "~Ben~ wants water.", "Water", "Milk", "姓名和饮品要成对登记，不能因为先听到 milk 就记到 Ben 名下。"],
    ["english.pep-seven-lower-distinct-changed-order", "追踪英语点餐文字稿中备选和最后点定的食物", "67-16", "food", "May/最终菜品", "Soup ~or~ salad?", "I'll have the ~salad~.", "Salad", "Soup", "or 引出备选方案，答复只选沙拉。"],
    ["english.pep-seven-lower-distinct-menu-or-price", "依据用餐英语词条判断顾客要菜单还是要结账", "67-17", "food", "Tom/服务请求", "Are you ~ready to order~?", "We've eaten. The ~bill~, please.", "Bill", "Menu", "已经吃过，bill 表示请求结账。点菜前才需要菜单。"],
    ["english.kepu8-lower-shopping-list-priorities", "听力文字里购物前清单的用途", "67-18", "shop", "Ali/出门前", "Make a ~list~ first.", "Then check ~what we need~.", "List what to buy", "Buy everything", "清单帮助核对实际需求，不能理解为货架上的东西都要买。"],
    ["english.bnu-nine-upper-match-a-spenders-priority-to-the-price-unit", "给英语消费对话中的两位说话人分别记下比价单位和选择", "67-19", "shop", "Ivy/比价单位", "Jo compares prices ~per bag~.", "Ivy checks the price ~per kilo~.", "Per kilo", "Per bag", "两人的比价单位不同。Ivy 以千克为单位。"],
    ["english.sh9-food-separate-what-a-speaker-orders-from-their-stated-reason-or-later-plan", "按发言人区分已点餐、个人理由和之后的打算", "67-20", "food", "Lee/已经点下", "I've ordered ~soup~.", "~Later~ I'll have tea.", "Soup", "Tea", "已点的汤与稍后打算喝的茶分开记录。"]
  ].forEach(install);
  return labs;
})();
