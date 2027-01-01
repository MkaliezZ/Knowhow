// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading872Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading872');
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
      const box=root.querySelector('.reading872'),holder=document.createElement('div');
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
      lines.forEach((_,i)=>button('读第'+'一二三四'[i]+(words?'词':'句'),()=>listen(i)));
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
  // Keep the examples in the original lesson bank. The visual exercise is
  // independent of the recorded pair of scored questions.
  function stage(row,guide,controls,draw){
    const {id,title,model,phrases,names,n}=row;
    if(phrases.length<2)throw Error('Missing readings '+id);
    const choices=phrases.map((_,i)=>'句 '+(i+1)),index=controls.length;
    lab(id,title,model,guide+' 点图下方的英文句子切换读法，选出适合当前情境的表达，再核对依据。',[...controls,C('试读',choices,n%choices.length)],'核对情境',(v,show)=>{
      const [picture,target,observation,why]=draw(v,show),j=v[index];
      if(!Number.isInteger(target)||!names[target]||!observation||!why)throw Error(id);
      const part=bg('#e2edeb')+picture+
        tap(index,(j+1)%phrases.length,b(6,143,348,51,show?target===j?jade:red:navy,8)+
        '<g class="dictation-line">'+fit(180,167,phrases[j],331,paper,17)+'</g><g class="dictation-mask">'+fit(180,167,'请先听读',328,paper,16)+'</g>'+
        r(phrases.length,i=>d(180+(i-(phrases.length-1)/2)*17,183,i===j?4:2.3,i===j?gold:paper)));
      return [part,observation,(j===target?'表达准确。':'试读第 '+(target+1)+' 句 · '+phrases[target]+' ')+names[target]+'。'+why];
    });
    localReplay(labs[id],phrases);
  }
  function points(i,v,labels,y=7){
    const w=348/labels.length;
    return r(labels.length,j=>tap(i,j,b(7+w*j,y,w-4,30,v===j?navy:paper,6)+fit(5+w*(j+.5),y+20,labels[j],w-9,v===j?paper:ink,15)));
  }
  function ruler(i,v,min,max,y=120){
    const u=300/(max-min);
    return l(30,y,330,y,teal,3)+grip(30+(v-min)*u,y,i,u);
  }
  const bird=(x,y,scale=1)=>at(x,y,ellipse(0,0,17,10,teal)+d(12,-9,8,teal)+d(14,-11,2,ink)+p('M18-10L29-7L18-5',orange)+p('M6 1Q-10-9-22-5Q-16 5 6 1',jade),scale);
  function install([n,id,title,kind,...settings]){
    const rows=languagePairs.get(id)||[],names=rows.map(z=>z[0]),phrases=rows.map(z=>z[1]);
    const model='read872-'+kind+'-'+n;
    const row={n,id,title,model,kind,settings,rows,names,phrases};
    if(kind==='bundle'){
      const names=['笔','直尺'],art=(i,x,y)=>at(x,y,i?b(-13,-33,26,66,gold,2,ochre,2)+r(11,n=>l(-13,n*6-30,n%5?-6:2,n*6-30,ink,1.3)):
        b(-7,-28,14,53,teal,1,ink,2)+b(-7,-35,14,8,coral,2,ink)+p('M-7 25L0 38L7 25Z','#ffca96',ink,1.5));
      lab(id,title,model,'点桌上的物品，决定把什么装进书包。试试只装一样，比较 and 和 or 两份清单。这里的 or 表示至少带一样，两件都带也满足。',[
        C(names[0],['留在桌上','放入书包'],1),C(names[1],['留在桌上','放入书包'],0),C('清单',['and','or'],0)
      ],'检查行李',([a,v,h],show)=>{
        const both=a+v===2,either=a+v>=1,pass=h?either:both;
        const svg=bg('#e9ede4')+fit(180,23,phrases[h],334,navy,17)+b(11,38,158,121,'#e6cd9e',8,ochre)+b(192,38,154,121,jade,14,ink,2)+b(202,47,134,99,mint,8)+
          r(2,i=>tap(i,1-[a,v][i],art(i,([a,v][i]?230:54)+i*72,95)))+t(89,150,'课桌',ink,13)+
          r(2,i=>tap(2,i,b(9+175*i,166,167,28,(i?either:both)?jade:paper,6)+fit(92+175*i,185,(i?'or':'and')+' · '+((i?either:both)?'满足':'还没满足'),155,(i?either:both)?paper:navy,14)));
        return [svg,'已装入 '+(a+v)+' 件。'+(pass?'符合这份清单。':'还需补物品。'),'and 要求两件都带。or 让你在两个选择中至少满足一项。'];
      });return;
    }
    if(kind==='hill'){
      stage(row,'同一座山的高度可以从两条基线量起。拖动测量杆，选择海平面或山脚，核对两个读数所依据的参照面。',[
        C('起点',['海平面','山脚'],0),R('测量杆',1,5,3,'档')
      ],([a,v])=>{
        const x=190+26*v,y=22+(5-v)*20;
        return [b(0,0,360,139,sky,0)+b(0,122,360,17,blue,0)+p('M26 122L95 62H125L171 22L240 74L296 122Z','#88b898',jade,1.3)+p('M148 42L171 22L196 41L181 39L172 46L162 40Z',paper)+
          l(171,22,x,22,navy,1.6,'3 3')+l(96,62,355,62,ochre,1.6,'4 4')+t(58,55,'山脚',ink,13)+t(58,135,'海平面',paper,12)+l(x,22,x,a?62:122,coral,3)+
          r(6,i=>l(x-5,22+i*20,x+5,22+i*20,ink,1.8))+grip(x,22,1,26)+fit(96,100,(a?200:500)+' m',121,ink,19),a,'山顶 500 m，山脚海拔 300 m。当前从'+(a?'山脚量起。':'海平面量起。'),'相对高度为 500 − 300 = 200 米。平移测量杆不会改变高度差。'];
      });return;
    }
    return liquids(row);
  }
  function liquids(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(kind==='volume'){
      stage(row,'杯子能装 100 mL 水。先注水，再放入体积为 30 mL 的石块。改变起始水量，寻找刚好不溢出的边界。未放石块时，请发出装满杯子的指令。',[
        R('起始水量',50,100,80,' mL',5),C('石块',['取出并恢复水量','放入杯底'],1)
      ],([a,v])=>{
        const total=a+30*v,loss=Math.max(0,total-100),top=126-Math.min(100,total);
        return [b(0,0,360,139,'#edf6f5',0)+b(17,126,326,10,'#e5c9a4',3)+
          b(77,top,100,126-top,'#85d2e6',0)+p('M75 26V126H179V26','none',navy,3)+ellipse(127,top,49,4,'#bde9f4',blue)+
          r(6,i=>l(64,i*20+26,81,i*20+26,ink,1.3)+t(37,i*20+31,100-i*20,ink,12))+
          tap(1,1-v,at(v?127:294,v?103:102,p('M-31 3L-13-21L12-21L31-5L25 21H-19Z','#686c78',ink,2)+p('M-30 3L-13-21L12-21L1-5Z','#a8aaba')+t(1,12,'30',paper,14)))+
          (loss?p('M174 24Q199 20 204 48Q214 26 187 19Q177 20 174 24',blue)+r(3,i=>d(206+i*2,60+i*18,3.6,blue))+ellipse(214,122,9+loss,4,blue):'')+
          fit(282,28,'水 '+a+' mL',119,navy)+fit(282,59,'溢出 '+loss+' mL',120,loss?red:jade)+grip(76,126-a,0,-1,true),!v?0:loss?2:1,
          '占用体积 '+a+(v?' + 30':'')+' = '+total+' mL。'+(v?'杯内剩水 '+(a-loss)+' mL。':'先说装水指令。'),
          'fill 表达装满。石块浸没就排开水，用 displace。超过杯沿才发生 spill over，70 + 30 = 100 时刚好不溢出。'];
      });return;
    }
    if(kind==='tea'||kind==='fewer'||kind==='excess'){
      const tea=n===247,few=n===17,bottle=n===217,units=bottle?'瓶子':'杯子',labels=[units,'饮料'],lim=4;
      stage(row,tea?'点选要查询的物品。拖动刻度，查看即使数量为零，问句开头是否还由所问对象决定。':few?'对照需要的 4 个杯子和 400 mL 水，按取用前的清单改需求。点图切换比较项目。':'每桌按 4 瓶和 400 mL 水备餐。点图选择超额项目，拖动刻度观察超出多少。',[
        C('清点对象',labels),R(tea?'库存刻度':few?'新需求刻度':'备餐刻度',tea?0:bottle?5:1,tea?7:bottle?9:3,tea?0:bottle?6:2,'格'),
        ...(few?[C('饮料用量',['减量','增量'])]:[])
      ],([a,v,direction])=>{
        const total=few&&a&&direction?8-v:v,unit=a?' mL':' 个',factor=a?100:1,target=tea||bottle?1-a:a+(a&&direction?1:0);
        const drawCup=i=>at(25+33*(i%5),30+32*Math.floor(i/5),bottle?p('M-4-11V-4L-10 1V15H10V1L4-4V-11Z',mint,navy,1.3)+b(-6,-13,12,5,jade,1):
          p('M-12-6L-8 14H8L12-6Z',ivory,navy,1.7)+p('M10-4Q24-2 10 7','none',navy,2));
        const water=a?total:lim,cups=a?lim:total;
        return [tap(0,0,b(7,6,172,91,a?paper:milk,7,a?mint:ochre,1.8)+r(cups,drawCup)+fit(93,92,units+' × '+cups,154,ink,14))+
          tap(0,1,b(185,6,167,91,a?milk:paper,7,a?ochre:mint,1.8)+b(203,81-7*water,51,7*water,tea?orange:teal,0)+p('M203 15V81H254V15','none',navy,2)+
          r(10,i=>l(249,81-7*i,257,81-7*i,navy,1.2))+(tea?'':l(198,53,263,53,red,2,'4 3'))+fit(304,37,tea?'茶':'水',71)+fit(303,65,water*100+' mL',78,navy,14))+
          ruler(1,v,tea?0:bottle?5:1,tea?7:bottle?9:3),target,
          (a?tea?'茶':'水':units)+' · '+(tea?'现有 '+v*factor+unit+'。':(few?'需求':'备餐')+'从 '+lim*factor+' 变为 '+total*factor+unit+'。'),
          tea?'问物品是否存在。tea 作物质看待，搭配 Is there。cups 是复数，搭配 Are there。':
          few?'杯子可逐个数，减少用 fewer。water 按用量说，减量用 less，增加用 more。':'瓶子可以逐个数，用 too many。water 按总量表达，用 too much。'];
      });return;
    }
    return spelling(row);
  }
  function spelling(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(kind==='cluster'){
      const [marks,sounds,why]=settings,words=marks.split('/').map(s=>s.split('~')),phon=sounds.split('/'),blocks=[...new Set(words.map(v=>v[1]))];
      if(words.length!==phrases.length||blocks.length<2||phon.length!==words.length||words.some(([pre,piece,post],i)=>!phrases[i].toLowerCase().includes(pre+piece+post)))throw Error(id);
      const label=words.map(v=>v[0]+'__'+v[2]);
      lab(id,title,model,'听读例句，找出缺了一段的词。点下方字母块，把它放回词中。切换例句，检查相同的声音是否总要用同一组字母。',[
        C('例句',names,0),C('字母块',['留空',...blocks])
      ],'核对拼写',([a,slot],show)=>{
        const v=slot-1,[pre,mid,post]=words[a],right=blocks[v]===mid;
        return [bg()+points(0,a,label)+
          card(8,44,344,87)+ '<g class="dictation-line">'+fit(180,68,phrases[a].replace(new RegExp(pre+mid+post,'i'),label[a]),323,ink,16)+'</g><g class="dictation-mask">'+t(180,68,'请先听读')+'</g>'+
          t(134,111,pre,navy,30,'end')+b(144,78,72,45,show?right?mint:warm:milk,10,ochre,1.5)+t(180,111,show?mid:blocks[v]||'__',show?jade:ink,30)+t(226,111,post,navy,30,'start')+
          r(blocks.length,i=>tap(1,i+1,at(180+(i-(blocks.length-1)/2)*104,165,b(-46,-22,92,44,i===v?jade:paper,8)+t(0,8,blocks[i],i===v?paper:ink,22)))),
          '读第 '+(a+1)+' 句。'+(slot?'当前试拼 '+pre+blocks[v]+post+'。':'请补空格。'),(right?'拼对了。':'再看空格位置。')+pre+mid+post+' · '+phon[a]+'。'+why];
      });
      localReplay(labs[id],phrases);return;
    }
    if(kind==='morph'){
      const [marks,features,why]=settings,words=marks.split('/').map(s=>s.split('~')),facts=features.split('/');
      if(words.length!==phrases.length||words.some(([pre,piece,post],i)=>!phrases[i].toLowerCase().includes(pre+piece+post)))throw Error(id);
      lab(id,title,model,'点选例句，拖动放大镜寻找指定字母组合的首字母。沿词身查看它的前后还有什么，先猜作用再揭晓。',[
        C('观察',names,0),R('逐字查看',1,Math.max(...words.map(v=>v.join('').length)),2,'位')
      ],'打开构词说明',([a,v],show)=>{
        const [pre,mid,post]=words[a],word=pre+mid+post,sel=v-1,k=pre.length,w=Math.min(48,312/word.length);
        const px=i=>180+w*(i-(word.length-1)/2);
        return [bg()+points(0,a,words.map(v=>v.join('')))+
          '<g class="dictation-line">'+fit(180,66,phrases[a],332)+'</g><g class="dictation-mask">'+t(180,66,'请先听读')+'</g>'+
          r(word.length,i=>tap(1,i+1,b(px(i)-w*.48,80,w*.96,46,show&&i>=k&&i<k+mid.length?gold:paper,6)+t(px(i),111,word[i]===' '?'␣':word[i],ink,23)))+
          (sel<word.length?d(px(sel),104,w*.49,'none',jade,3):'')+
          t(180,151,'寻找 '+mid+' 的起点',navy,16)+ruler(1,v,1,Math.max(...words.map(v=>v.join('').length)),179),
          '第 '+v+' 位 · '+(word[sel]===' '?'空格':word[sel]||'已经超出本词')+'。',(k===sel?'找到了。':'目标从第 '+(k+1)+' 位开始。')+facts[a]+'。'+why];
      });localReplay(labs[id],phrases);return;
    }
    return figures(row);
  }
  function figures(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(kind==='anatomy'){
      const [parts,why]=settings,words=parts.split('/'),pos={arm:[-35,88],back:[0,83],neck:[0,54],knee:[17,139],feet:[-18,167],eyes:[0,29]};
      const figure=k=>at(93,8,l(-11,103,-19,164,navy,17)+l(11,103,18,164,navy,17)+
        l(-18,167,-30,167,ink,10)+l(18,167,30,167,ink,10)+l(0,39,0,64,'#e89a73',15)+
        p('M-33 109L-28 67Q-26 61-12 60H12Q26 61 28 67L33 109','none','#efb48d',13)+b(-22,58,44,54,jade,9)+
        d(0,28,21,'#fac6a4',ochre)+p('M-22 26Q-24 1 0 3Q24 0 22 26L-9 16L-16 26Z',ink)+
        (k?l(0,63,0,105,mint,2,'4 4'):d(-7,28,2,ink)+d(7,28,2,ink)+p('M-6 40Q0 37 6 40','none',ink,1.4)));
      lab(id,title,model,'点图里的圆圈，选择要描述的部位。试着合上英文提示，先根据人物和动作说一句，再听读核对。',[
        C('观察位置',['圆圈甲','圆圈乙']),C('句子',phrases,1),C('图注',['遮住','显示'])
      ],'核对部位',([a,v,h],show)=>{
        const [,y]=pos[words[a]],back=words[a]==='back';
        const img=bg()+card(7,5,164,187)+figure(back)+
          r(2,i=>{const [u,w]=pos[words[i]];return tap(0,i,d(u+93,w+8,12,i===a?'#ffcc6055':'transparent',i===a?red:ochre,2.5)+l(u+107,w+8,151,w+8,ochre,1.5)+d(151,w+8,11,i===a?navy:mint)+t(151,w+13,'甲乙'[i],i===a?paper:ink,13))})+
          l(174,y+8,193,79,teal,2.4)+t(271,30,back?'背面':'正面',navy,14)+
          b(192,48,156,70,h||show?milk:mint,10)+fit(270,90,h||show?words[a]:'?',141,jade,26)+
          b(185,137,169,41,show?v===a?jade:red:navy,8)+'<g class="dictation-line">'+fit(269,162,phrases[v],157,paper,17)+'</g>';
        return [img,'试读圆圈'+'甲乙'[a]+'对应的部位。',(a===v?'选对了。':phrases[a]+' ')+words[a]+' · '+names[a]+'。'+why];
      });localReplay(labs[id],phrases);return;
    }
    if(kind==='tails'){
      stage(row,'拖动观察线，比较两只虚构小动物的轮廓。用放大镜里的特征说出区别。',[R('观察线',0,10,3,'格')],([a])=>{
        const x=30+30*a,u=a>5?1:0;
        return [b(0,105,360,34,'#b5d5bc',0)+r(2,i=>at(73+174*i,18,
          (i?'':p('M32 58Q82 63 72 16Q70 4 82 4','none',ochre,10))+
          ellipse(7,59,38,21,gold,ochre)+r(2,j=>b(-15+36*j,69,12,23,ochre,5))+at(-47,16,badge('animal'),1.4)))+
          b(u?185:5,5,169,105,'none',7,jade,2.5)+l(x,5,x,119,red,2,'4 3')+ruler(0,a,0,10),u,'观察'+(u?'右边':'左边')+'的小动物，顺着背部往后看。','with 引出带有的特征，without 表示没有这种特征。'];
      });return;
    }
    if(kind==='coat'){
      stage(row,'拖动更衣进度，把袖子套到两只手臂上。观察从动作到穿好后的变化。',[R('穿衣进度',0,4,2,'步')],([a])=>{
        const done=+(a===4),x=33-a*7;
        return [card(12,6,336,101)+person(170,138,teal,2.78)+
          l(146,72,113,58,'#fdba87',14)+l(194,72,227,58,'#fdba87',14)+
          r(2,i=>{const k=i?1:-1;return at(170,68,
            l((22+x)*k,7-x,(50+1.3*x)*k,-6-x,coral,20)+b((k===1?0:-27)+k*x,1-x,27,53,orange,3,ochre,1.5)+
            p('M0 0H24L9 16Z',gold,ochre).replace('<path ','<path transform="translate('+k*x+' '+(1-x)+') scale('+k+' 1)" '))})+
          t(57,50,a+' / 4',navy,18)+ruler(0,a,0,4,128),done,done?'两袖已经穿好。':'正在套外套，动作还在进行。','putting on 关注穿上的动作，wearing 关注穿着的状态。'];
      });return;
    }
    if(kind==='height'){
      stage(row,'点选身高线或发梢。拖动标尺，看看 short 在这两种情况下分别描述什么。',[C('测量',['身高','头发']),R('参照线',0,6,4,'格')],([a,v])=>{
        const x=52+v*12;
        return [b(0,0,360,138,ivory,0)+person(143,130,teal,2)+
          r(11,i=>l(x,i*10+28,x+(i%5?6:14),i*10+28,ink,1.4))+
          tap(0,0,l(x,47,175,47,a?ink:red,2,'4 3')+l(x,130,175,130,ink,1.5)+l(x,47,x,130,a?ink:red,3)+grip(x,80,1,12))+
          tap(0,1,d(144,59,24,'transparent',a?red:jade,2)+l(168,59,207,59,jade,2)+d(260,64,53,sky,navy,2)+
            d(260,75,39,'#fbbe91')+p('M219 67Q211 18 260 20Q303 19 301 67L259 46L233 65Z',ink)+d(242,74,4,ink)+d(278,74,4,ink)+p('M253 91Q260 99 268 91','none',ink,2)+
            l(239,25,239,54,a?gold:paper,3)),a,'关注'+(a?'发梢和头顶之间的长度。':'脚底到头顶的距离。'),'is short 描述人的身高，has short hair 描述发型。'];
      });return;
    }
    return paths(row);
  }
  function paths(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    const home=(x,y,c=coral)=>at(x,y,b(-21,-39,42,39,ivory,2,ink,1.8)+b(-8,-24,16,24,c,2)+p('M-28-38L0-59L28-38Z',c,ink,1.6)+d(4,-12,2,paper));
    const coach=(x,y)=>at(x,y,b(-41,-34,82,31,gold,6,ochre,1.5)+r(4,i=>b(i*19-36,-29,15,14,sky,2,navy))+r(2,i=>d(i*54-27,-2,7,navy)+d(i*54-27,-2,3,paper)));
    const park=(k=0)=>b(0,0,360,138,k?milk:sky,0)+d(275,28,15,gold)+p('M0 83Q56 17 161 80T360 65V131H0Z','#93b993')+b(0,107,360,31,'#799d91',0);
    if(kind==='lane'){
      const [steps,why]=settings,labels=steps.split('/');
      stage(row,'拨动上方开关，拖动路线上的圆钮。沿线观察地点、人物和位移方向，读出当前情境。',[
        C('路线',labels,n%labels.length),R('行进位置',0,8,3,'格')
      ],([a,v])=>{
        const x=55+30*v,atSchool=n===109&&!a,street=n===40,away=n===123,solo=n===227,walk=n===243,there=n===189;
        let scene=park()+tree(217,105,.96),hint=labels[a];
        if(street){
          scene+=home(37,107)+home(328,107,teal)+r(2,i=>l(57+243*i,98,57+243*i,136,paper,4,'4 4'))+
            (a?at(215,115,tree(0,0,1.85),1,-90):'')+person(a?Math.min(x,122):x,111,teal,1.45);
          hint=a?'树横倒在路上，行人到这里就走不动了。':'前后两个路口之间是一段街道。';
        }else if(away){
          scene+=home(40,108)+person(a?x:55,111,orange,1.45)+l(55,105,a?x:55,105,ink,2,'3 4');
          hint='与起点相距 '+(a?v:0)+' 格。'+(a?'人物正在离开。':'人物站在原地。');
        }else if(there){
          scene+=person(35,110,jade,1.42)+home(319,107)+person(a?286:295-30*v,110,orange,1.36)+
            at(a?71:258-30*v,72,badge('book'),.65)+fit(37,48,'我',66,jade);
          hint=a?'说话人请同伴留在远处等候。':'同伴正带着书往说话人方向走。';
        }else{
          scene+=(atSchool||walk?at(292,48,badge('museum'),1.6)+t(292,56,'SCHOOL',ink,11):home(320,107))+
            tree(23,107,1.15)+(walk&&a?coach(x,104):person(x,110,teal,1.45))+
            (solo&&!a?person(x+23,110,orange,1.32)+t(x+23,47,'Jo',navy,13):'')+
            (n===109?person(x-23,108,orange,1.25)+t(x-23,48,'Jo',navy,13):'');
          hint=n===109?'碰见 Jo 时，我正往'+(a?'家走。':'学校走。'):solo?(a?'路上只有我。':'Jo 和我同行。'):'目的地相同，换了一种交通方式。';
        }
        return [scene+points(0,a,labels)+l(55,123,295,123,paper,2.5)+grip(55+30*v,123,1,30),a,hint,why];
      });return;
    }
    if(kind==='ladder'){
      stage(row,'选择行进方向，拖动进度。只看人在第几级，能判断是在上还是在下吗？',[C('起点',['地面','梯顶']),R('进度',0,5,2,'步')],([a,v])=>{
        const k=a?5-v:v,x=137+k*6,y=118-k*14;
        return [park()+p('M96 119L135 27M179 119L218 27','none',ochre,6)+r(6,i=>l(97+6*i,118-14*i,179+6*i,118-14*i,ochre,6))+
          person(x,y,coral,.96)+l(66,34,66,102,jade,4)+at(66,a?109:28,p('M-11 8L0-7L11 8Z',jade),1,a?180:0)+
          fit(275,52,'第 '+k+' 级',128)+ruler(1,v,0,5,124),a,'从'+(a?'梯顶':'地面')+'走了 '+v+' 步，到第 '+k+' 级。','方向取决于起点与位移。up 朝上，down 朝下。'];
      });return;
    }
    if(kind==='around'){
      stage(row,'点院子查看栏杆围住了哪里，再拖鸟沿弧线飞过栏杆。用介词说明位置或运动方向。',[
        C('焦点',['院子边界','飞行路线']),R('飞行位置',0,10,6,'格')
      ],([a,v])=>{
        const fence=(x,y,w)=>b(x,y-16,w,8,'#f2cc89',1,ochre)+r(7,i=>b(x+i*(w-8)/6,y-32,8,35,ivory,1,ochre));
        return [park()+tap(0,0,ellipse(152,87,103,44,a?'#9ad5a2':mint,a?ink:jade)+fence(66,91,178)+home(148,111)+fence(68,121,175))+
          tap(0,1,p('M30 64Q150-21 330 92','none',a?red:navy,2.4).replace('stroke-linejoin','stroke-dasharray="4 5" stroke-linejoin')+bird(30+24*v+.6*v*v,64-17*v+1.98*v*v,.9))+ruler(1,v,0,10,124),a,
          a?'观察鸟从栏杆一侧飞向另一侧。':'栏杆沿着院子边界围住了房子。','around 描述环绕的位置，over 在这里描述从上方越过。'];
      });return;
    }
    if(kind==='apple'){
      stage(row,'改变苹果的位置，移动人物靠近果实。看看从枝头摘和从地上捡分别该怎么说。',[C('苹果',['枝头','落地']),R('步数',0,5,2,'步')],([a,v])=>{
        const x=292-20*v,y=a?106:55;
        return [park()+tree(101,116,2.72)+r(5,i=>d(83+Math.cos(i*2)*25,57+Math.sin(i*2)*22,6,coral))+
          person(x,116,teal,1.63)+l(x-12,82,x-37,y,ink,5)+d(x-37,y,6,'#fdb78f')+
          tap(0,1-a,d(149,y,16,'none',paper,2)+d(149,y,10,red)+p('M149 '+(y-8)+'q-2-15 11-11q-2 8-11 11',jade))+
          ruler(1,v,0,5,125),a,'手与苹果还隔 '+(5-v)+' 步。目标在'+(a?'地上。':'枝头。'),'pick 指采摘，加上 up 后，动作变成从低处捡起。'];
      });return;
    }
    if(kind==='ballgame'){
      stage(row,'拖动球的位置，看它怎样到达目标。将运动轨迹、动作和场地设备合起来判断是哪项运动。',[C('路线',['沿地面','弧线入筐']),R('球的位置',0,10,7,'格')],([a,v])=>{
        const x=61+24*v,y=a?64-17*v+1.72*v*v:99;
        return [park()+person(38,108,coral,1.54)+
          (a?p('M322 104V31H338V72H322','none',navy,4)+p('M282 65L288 86H311L319 65Z','none',paper,2)+l(281,65,322,65,coral,4):p('M280 106V49H325V106M280 49L305 62V106','none',paper,4))+
          r(11,i=>d(61+24*i,a?64-17*i+1.72*i*i:99,2,navy))+at(x-13,y-12,badge('sport'),.66)+ruler(1,v,0,10,126),a,'第 '+v+' 格。观察'+(a?'篮板下方的球筐。':'草地上的球门。'),'play 可以接球类名称。football 用脚踢向球门，basketball 用手投篮。'];
      });return;
    }
    return calendars(row);
  }
  function calendars(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(kind==='calendar'){
      stage(row,'点日期安排见面。金色标出今天，深色标出见面日。让今天和见面日一起向后移，再看相对时间怎么变化。',[
        R('今天（本周）',10,14,12,'日'),C('见面',['前一天','前七天'])
      ],([a,v])=>{
        const day=a-(v?7:1),x=i=>106+(i-1)%7*36,y=i=>53+Math.floor((i-1)/7)*37;
        return [b(7,5,346,129,ivory,8)+t(47,58,'上周',navy)+t(47,95,'本周',navy)+
          r(7,i=>t(106+36*i,24,'一二三四五六日'[i],navy,13))+
          r(14,i=>{const num=i+1,circle=d(x(num),y(num),15,num===day?jade:num===a?gold:paper,[a-7,a-1].includes(num)?teal:mint,2)+t(x(num),y(num)+5,num,num===day?paper:ink);
            return num===a-7||num===a-1?tap(1,+(num===a-7),circle):circle})+
          l(x(10),121,x(14),121,navy,2.5)+grip(x(a),121,0,36)+fit(94,125,'相隔 '+(a-day)+' 天',144,navy,14),v,'今天 '+a+' 日，见面在 '+day+' 日。','昨天只向前数一天。last week 指今天所在周的上一周，不限定是同一个星期几。'];
      });return;
    }
    if(kind==='week'){
      const [who,first,second,why]=settings,examples=[first,second].map(v=>v.split('/'));
      let labels=examples.map(v=>v[0]);
      stage(row,'点两份周记录进行对照。拖动观察日，逐日读出数据，再看整段记录是否支持你选的说法。',[C('记录',labels),R('星期',1,7,4,'')],([a,v])=>{
        const values=examples[a].slice(1).map(Number),x=i=>44+45*i,peak=Math.max(6,...examples.flatMap(e=>e.slice(1).map(Number)));
        return [points(0,a,labels)+r(7,i=>tap(1,i+1,b(x(i)-16,42,32,73,i+1===v?milk:paper,5)+
          b(x(i)-12,107-39*values[i]/peak,24,39*values[i]/peak,i+1===v?orange:teal,3)+t(x(i),99-39*values[i]/peak,values[i],ink,13)))+
          l(x(0),121,x(6),121,mint,2.5)+r(7,i=>t(x(i),127,'一二三四五六日'[i],ink,12))+grip(x(v-1),121,1,45),a,
          '周'+'一二三四五六日'[v-1]+' · '+who+' '+values[v-1]+'，一周有 '+values.filter(x=>x>0).length+' 天有记录。',why];
      });return;
    }
    if(kind==='temperature'){
      const time=n===229,tea=n===119,spice=n===61,labels=time?['上午 7 点','下午 3 点']:tea?['刚沏好','冷藏后']:['汤温','辣椒口感'];
      stage(row,'切换两个场景，拖动刻度查看同一场景内的变化。判断这里讨论的是温度、口感还是时段。图中数字只用于语言练习。',[
        C('场景',labels),R('观察档',0,5,2,'')
      ],([a,v])=>{
        const pepper=spice&&a,value=(time?a?10:23:tea?a?5:72:spice?a?1:74:0)+v,k=pepper?value*11:value*.78;
        const mug=b(150,59,109,47,tea?ivory:mint,12,navy,2)+ellipse(204,59,54,10,tea?ochre:orange,navy)+p('M258 67Q300 64 276 87L257 93','none',navy,5)+
          (a?'':r(3,i=>at(166+i*31,41,p('M0 0Q6-8 0-16T2-28','none',teal,2.4))));
        return [b(0,0,360,138,a?sky:milk,0)+b(38,14,17,82,paper,6,ink,1.5)+
          b(43,93-k,7,k+3,pepper||value>20?red:blue,2)+d(46,97,10,pepper||value>20?red:blue)+
          r(8,i=>l(54,21+i*10,62,21+i*10,navy,1.5))+fit(100,60,value+(pepper?' 级':'°C'),72,navy,17)+
          tap(0,1-a,time?d(a?270:199,a?63:23,18,gold)+tree(187,103,1.7)+l(186,103,a?108:173,103,navy,4)+fit(274,95,labels[a],113,ink,14):
          pepper?at(189,55,p('M-25-6Q15-21 26 17Q58 39 99 13Q63 70 2 40Q-15 32-25-6',red,ochre,2)+p('M-40-34L-25-10L-29 3L-8-12L-21-14','none',jade,8)):mug)+
          ruler(1,v,0,5,124),a,labels[a]+' · '+value+(pepper?' 级辣度。':'°C。'),time?'时段和温度一起读。afternoon 在午后，morning 在上午。':tea?'hot 与 cold 修饰 tea，描述同一种饮料在不同温度时的状态。':'hot 可以指温度高，也可以指味道辣。要看它具体描述什么。'];
      });return;
    }
    if(kind==='degrees'){
      const [axis,ends,scales,notes,why]=settings,[low,high]=ends.split('/'),bands=scales.split('/').map(Number),causes=notes.split('/');
      stage(row,'拖动指针改变记录，观察提示和刻度。比较相距很远的两个例子。这里的数值用来设置场景，词义没有固定的分数线。',[
        R(axis,0,bands.length-1,1,'格')
      ],([v])=>{
        const a=bands[v],m=v/(bands.length-1),theta=Math.PI*(1-m),tx=180+74*Math.cos(theta),ty=104-74*Math.sin(theta);
        return [b(6,4,348,132,paper,9)+p('M106 104A74 74 0 0 1 254 104','none',mint,18)+
          r(bands.length,i=>{const q=Math.PI*(1-i/(bands.length-1));return tap(0,i,d(180+74*Math.cos(q),104-74*Math.sin(q),8,v===i?coral:jade))})+
          l(180,104,tx,ty,navy,4)+d(180,104,6,navy)+fit(54,88,low,82,ink,14)+fit(306,88,high,82,ink,14)+fit(180,17,axis,196,navy,13)+
          ruler(0,v,0,bands.length-1,122),a,'观察记录 · '+causes[v]+'。',why];
      });return;
    }
    return quantities(row);
  }
  function quantities(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(kind==='group'){
      const [step,why]=settings,labels=step.split('/'),all=n===36,concert=n===4,alone=[66,68,120].includes(n),min=alone?2:6;
      stage(row,'拖动人数轴，点亮其中一组，比较人员或人数发生变化后应该怎样说。',[
        C('关注',labels),R('到场人数',min,10,8,'人')
      ],([a,v])=>{
        const one=n===66||n===120?!a:n===68?a:false,qty=all?5:alone?one?1:n===68?2:v:Math.floor(v/2);
        let active=0;
        const people=r(v,i=>{
          const yes=alone?i<qty:a?i>=qty:i<qty,x=39+31*i;
          if(yes)active++;
          return tap(0,alone?1-a:+(i>=qty),at(x,95,
            (yes?ellipse(0,0,15,6,gold):'')+person(0,-1,yes?teal:'#a2b7b0',.95)+
            (concert?i<qty?p('M8-30Q22-33 17-40M7-33Q16-36 13-40','none',coral,1.6):p('M-13-32L0-19L13-32','none',navy,3):'')));
        });
        return [points(0,a,labels)+people+(!alone?l(23+31*qty,43,23+31*qty,102,navy,1.6,'2 3'):'')+ruler(1,v,min,10),a,
          '到场 '+v+' 人，当前圈出 '+active+' 人。'+(all?(a?'五人留下，其余 ('+(v-5)+') 人全都离开。':'只谈其中一部分人，另一部分人早走了。'):'留意主语和动作。'),why];
      });return;
    }
    if(kind==='twice'){
      stage(row,'查看通话记录，再改变小伙伴的邮票数，观察两人的邮票怎样保持倍数关系。',[C('查看',['电话','收藏']),R('同伴邮票',1,6,3,'枚')],([a,v])=>{
        const stamps=(y,k,c)=>r(k,i=>b(73+22*i,y,19,23,c,1,ink)+d(82+22*i,y+9,5,paper)+l(77+22*i,y+18,87+22*i,y+18,ink,1.3));
        return [points(0,a,['电话','收藏'])+(a?t(36,63,'她',navy)+stamps(47,v,mint)+t(36,96,'我',navy)+stamps(80,2*v,gold):
          r(2,i=>card(18+i*169,49,155,55)+at(24+i*169,57,badge('chat'))+t(117+i*169,81,['08:10','16:30'][i],navy,18)))+ruler(1,v,1,6),a,
          a?'同伴 '+v+' 枚，我 '+(2*v)+' 枚。':'通话记录有两条，和邮票数无关。','修饰动作时 twice 表示两次。twice as many ... 表示数量是对方的两倍。'];
      });return;
    }
    if(kind==='count'){
      stage(row,'拖动进度，先倒数再清点来宾。数字变化的方向有什么不同？',[C('任务',['开始前','入场时']),R('经过',0,10,3,'步')],([a,v])=>{
        const now=a?v:10-v;
        return [points(0,a,['开始前','入场时'])+r(10,i=>a?person(38+i*31,104,i<v?jade:'#becbc9',1.1):b(25+i*31,53,26,45,i<now?orange:paper,5))+
          b(149,40,62,37,navy,10)+t(180,68,now,paper,28)+ruler(1,v,0,10),a,'现在读 '+now+'。每走一步就'+(a?'多算一位来宾。':'少报一个数。'),'count down from 指从某个数开始倒数，count 加对象表示逐一清点。'];
      });return;
    }
    if(kind==='comparative'){
      const labels=['Jo','我','Kim'];
      stage(row,'改变参加对话的人数。点人查看借物时的原话。图中给出这一次角色练习的礼貌程度，比较范围改变时该用哪个句式？',[
        C('参加者',['两人','三人']),C('听谁说',labels)
      ],([a,v])=>{
        const present=v<2+a,example=['Could I borrow it, please?','Give it to me.','May I borrow it?'];
        return [r(3,i=>tap(1,i,b(9+116*i,6,109,86,i>=2+a?'#cbd9d6':i===v?milk:paper,7)+
          (i>=2+a?t(295,56,'未参加',navy):person(33+116*i,72,[jade,blue,orange][i],1.15)+t(84+116*i,35,labels[i],navy)+r([3,1,2][i],j=>d(68+116*i+14*j,60,6,ochre)))))+
          fit(180,123,present?example[v]:'Kim 没参加这次对话。',315,navy,18),a,'本次比较 '+(2+a)+' 人，圆点越多表示在本次对话中越有礼貌。','比较 Jo 和我两个人用 more ... than。在三个人中找最高程度，用 the most ... of the three。'];
      });return;
    }
    if(kind==='cats'){
      stage(row,'点左右两个小伙伴看他们各自养了几只猫。移动放大镜，数的是一个人养的猫还是所有的猫？',[C('观察者',['我','男孩']),R('放大镜',1,3,2,'号')],([a,v])=>{
        return [r(2,i=>tap(0,i,b(8+i*176,8,167,99,i===a?milk:paper,8)+person(45+i*176,95,i?blue:jade,1.38)+t(46+i*176,29,i?'he':'I',ink,15)))+
          r(3,i=>tap(1,1+i,at([89,248,296][i],47,badge('animal'))+d([109,268,316][i],65,25,'none',v===i+1?red:teal,v===i+1?3:1.5)))+
          ruler(1,v,1,3),a,'第 '+v+' 只猫归'+(v===1?'我':'男孩')+'养，浅黄色区域有 '+(1+a)+' 只猫。','I’ve got 展开为 I have got，He’s got 展开为 He has got。cats 提示不止一只。'];
      });return;
    }
    if(kind==='snow'){
      stage(row,'点选积雪或雪人，拖动降雪量。雪层增厚后，雪人数量有没有随之变化？',[C('聚焦',['积雪','雪人']),R('雪层',3,7,5,'档')],([a,v])=>{
        const h=132-v*5;
        return [b(0,0,360,138,sky,0)+r(v*6,i=>d((i*97+21)%357,(i*53+7)%96,2.3,paper))+tap(0,0,b(0,h,360,138-h,paper,0))+
          r(2,i=>tap(0,1,at(124+i*107,h,d(0,-22,29,paper,blue,1.6)+d(0,-63,18,paper,blue,1.6)+b(-21,-84,42,9,navy,4)+
            d(-7,-66,2,ink)+d(7,-66,2,ink)+p('M-4-60L18-57L-4-55Z',orange)+r(3,j=>d(0,-36+j*14,2.6,red))+
            (a?d(0,-42,54,'none',teal,2):''))))+l(42,132,42,h,navy,2)+grip(42,h,1,-5,true)+t(72,123,v,navy),a,'雪层 '+v+' 格，雪人仍有两个。','snow 表示雪这种物质，按不可数名词来用。snowmen 是不规则复数，前面用 are。'];
      });return;
    }
    return trading(row);
  }
  function trading(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    const coin=(x,y,s)=>d(x,y,12,gold,ochre,1.7)+t(x,y+5,s,ink,14);
    if(kind==='scale'){
      const weigh=n===206;
      stage(row,weigh?'看看称重前后的显示屏。先不看读数，想想要怎样问重量，再试着用吨作答。':'同一箱货物贴有价签，还可以放在秤上称重。把箱子移到秤上，再点价签或表盘。',[
        C('观察',weigh?['遮住读数','打开读数']:['价签','秤面']),R('称重进度',0,4,4,'步')
      ],([a,v])=>{
        const y=23+v*9,read=weigh?'1 ton':'3 lb';
        return [b(8,5,344,130,paper,8)+b(89,95,185,34,navy,7)+b(77,89,209,9,teal,4)+
          tap(0,1,b(138,99,89,25,a?gold:sky,4)+t(182,117,v<4?'—':a?read:'?',ink,16))+
          b(112,y-20,139,50,'#deb27c',4,ochre,2)+b(167,y-19,22,47,ivory,0)+
          (weigh?tap(0,0,b(257,20,77,36,milk,4)+t(295,44,'重 ?',ink)):tap(0,0,l(238,y-12,272,y+1,ink,1.3)+b(264,y-16,73,35,a?sky:gold,6)+t(300,y+7,'£3',ink,17)))+
          grip(111,y,1,9,true),v===4?a:0,v===4?(a?'秤面显示 '+read+'。':weigh?'先询问重量。':'只看商品的价格。'):weigh?'尚未放稳，先问重量。':'箱子还未落在秤上，只能读价签。',weigh?'weigh 是动词，问重量用 How much does it weigh? ton 是质量单位。':'pounds 在价签上表示英镑，和 weigh 一起出现则表示磅。两处数字相同，单位含义不同。'];
      });return;
    }
    if(kind==='pay'){
      stage(row,'买书花了 10 元。点交易中的人、钱或书，观察同一笔交易的三个表达角度。拖动钱包余额，看看哪一项一直不变。',[
        C('从哪里讲',['花费在书上','付钱买书','书的价钱']),R('原有金额',10,40,25,' 元',5)
      ],([a,v])=>{
        return [points(0,a,['花费在书上','付钱买书','书的价钱'])+
          tap(0,0,b(10,43,96,68,a===0?milk:paper,6)+person(34,101,teal,1.16)+t(74,69,v+' 元',navy)+t(74,94,'余 '+(v-10),navy))+
          tap(0,1,l(111,75,240,75,a===1?coral:navy,2.4)+p('M237 68L250 75L237 82Z',a===1?coral:navy)+coin(176,75,10)+fit(174,105,'给书店',106,navy,14))+
          tap(0,2,b(255,43,95,68,a===2?milk:paper,6)+at(275,50,badge('book'),1.4))+ruler(1,v,10,40,126),a,
          v+' − 10 = '+(v-10)+' 元。'+['买书的人花了钱。','顾客把钱付给了书店。','价签上的金额固定。'][a],'人作主语时可以用 spent ... on 或 paid ... for。把书放在主语位置，改用 cost me。'];
      });return;
    }
    if(kind==='limit'){
      const [items,measures,amounts,why]=settings,labels=items.split('/'),units=measures.split('/'),[lo,hi]=amounts.split('/').map(Number);
      const reduce=n===290,borrow=n===304,fixed=borrow;
      stage(row,'点选要比较的两项，拖动份额线。比较刻度上方的数字和单位，注意哪种数量是按个数，哪种是按用时或金额。',[
        C('查看',labels),R(fixed?'已借':'实际',0,fixed?2:4,fixed?1:3,'格')
      ],([a,v])=>{
        const step=(a?hi:lo),max=step*(fixed?2:5),now=step*v;
        return [points(0,a,labels)+at(12,54,badge(a||fixed?'clock':'work'),1.25)+
          r(fixed?2:5,i=>tap(1,Math.min(i+1,fixed?2:4),b(86+i*(fixed?52:27),57,fixed?48:24,41,i<v?teal:paper,4,navy,1.2)))+
          fit(285,67,now+' / '+max,118,navy,18)+fit(285,92,units[a],118,ink,15)+ruler(1,v,0,fixed?2:4),a,
          labels[a]+' · '+(fixed?'规定上限是 ':reduce?'原来是 ':'需要 ')+max+units[a]+'，现在是 '+now+units[a]+'。'+(fixed?'请读规定。':''),why];
      });return;
    }
    if(kind==='budget'){
      stage(row,'先分配 20 元，再将购物票据与事前计划对照。移动两条滑杆，观察实际花费与原计划相差多少。',[
        C('所在环节',['出门前','购物后']),R('计划',0,20,14,'元'),R('票据',0,20,18,'元')
      ],([a,v,k])=>{
        return [points(0,a,['出门前','购物后'])+r(2,i=>{const y=66+i*47,m=i?k:v;
          return t(44,y+5,['预留','票据'][i],ink)+b(82,y-10,200,20,paper,4)+
            b(82,y-10,10*m,20,i?orange:teal,4)+grip(82+10*m,y,i+1,10)+t(319,y+5,m+' 元',ink)})+
          l(82+10*v,82,82+10*v,98,navy,1.7,'3 3'),a,a?'单据合计 '+k+' 元，与原计划相差 '+Math.abs(v-k)+' 元。':'总额 20 元，计划留出 '+v+' 元，还能分配 '+(20-v)+' 元。',
          'budget 是事先安排的预算。expense 是实际支出，按票据一笔笔记下来。'];
      });return;
    }
    if(kind==='lineage'){
      const labels=['妈妈一侧','爸爸一侧'];
      stage(row,'点选家庭树的一侧，再沿着连线找我父母的兄弟姐妹。切换年龄提示，查看年龄顺序会不会改变英文称谓。',[
        C('亲属',labels),C('年龄线索',['隐藏','展开'])
      ],([a,v])=>{
        const name=['妈妈的姐姐','妈妈','爸爸','爸爸的弟弟'];
        return [r(2,i=>l(49+i*175,16,136+i*175,16,i===a?coral:teal,2.6))+
          l(136,89,224,89,ink)+l(180,89,180,108,ink)+l(136,81,136,89,ink)+l(224,81,224,89,ink)+
          r(4,i=>tap(0,+(i>1),at(49+87*i,0,
            l(0,16,0,29,ink)+person(0,62,i===3*a?orange:teal,.95)+
            fit(0,80,v?name[i]:['女','妈妈','爸爸','男'][i],83,i===3*a?red:ink,13))))+
          b(151,105,58,28,navy,5)+t(180,125,'我',paper,14),a,'从“我”往上找，再沿'+labels[a]+'的横线看。','aunt 可指妈妈的姐姐，uncle 可指爸爸的弟弟。英文称谓本身不区分长幼。'];
      });return;
    }
    return transfers(row);
  }
  function transfers(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(kind==='direction'){
      const [persons,objects,stages,clues,why]=settings,labels=persons.split('/'),items=objects.split('/'),mode=stages.split('/'),notes=clues.split('/');
      if(labels.length!==2||phrases.length!==mode.length||phrases.length!==items.length)throw Error('Flow '+id);
      const legend=mode.map(v=>v[0]==='>'?'从左往右':v[0]==='<'?'从右往左':v[0]==='='?'彼此传递':v[0]==='0'?'留在左边':'留在右边');
      stage(row,'点击传递路线，拖动进度观察从谁出发、经过什么、最后到哪里。再从说话人的角度选一句。',[
        C('路线',mode.map(v=>v.slice(1))),R('传递进度',0,8,3,'格')
      ],([a,v])=>{
        const k=mode[a][0],left=k==='<',both=k==='=',kept=k==='0'||k==='1';
        const x=i=>kept?(k==='0'?46:314):46+(i?8-v:v)*33.5;
        const arrow=(u,y)=>at(u?74:286,y,p(u?'M10-6L0 0L10 6Z':'M-10-6L0 0L-10 6Z',jade));
        const part=(x,y,s)=>at(x,y,b(-40,-14,80,28,gold,7,ochre,1.3)+fit(0,5,s,73,ink,14));
        const pieces=items[a].split('+');
        return [points(0,a,mode.map(m=>m.slice(1)))+b(6,42,348,66,paper,8)+
          r(2,i=>{const obj=(n===5&&i?(a?'她':'plant:树'):labels[i]).split(':');return at(47+i*266,0,(obj.length===1?person(0,83,i?jade:blue,.92):at(-17,45,badge(obj[0]),.86))+
            fit(0,101,obj.at(-1),79,ink,13))})+
          tap(0,(a+1)%mode.length,(kept?'':l(74,60,286,60,navy,2,'5 4')+arrow(left,60))+part(x(left),60,pieces[0])+
            (both?l(74,91,286,91,navy,2,'4 3')+arrow(true,91)+part(x(true),91,pieces[1]):'')+
            (!both?fit(180,99,legend[a],152,navy,13):''))+ruler(1,v,0,8,123),
          a,notes[a]+'。'+(kept?'没有跨到另一端。':legend[a]+'，已走 '+v+' 格。'),why];
      });return;
    }
    if(kind==='senses'){
      stage(row,'切换视觉或听觉，再决定是否主动把注意力投向来源。用手柄对准声源或目标，比较主动和自然感知的差别。',[
        C('感官',['眼睛','耳朵']),C('注意',['自然察觉','主动关注']),R('指向',1,5,3,'格')
      ],([a,v,k])=>{
        const y=20+20*k;
        return [b(5,6,350,130,paper,8)+tap(0,1-a,at(52,73,a?
          p('M-17-4Q-26-37 4-32Q30-30 16 1L5 23Q-11 43-19 13M-9-1Q6-20 7-10L1 3Q-10 1-7 13','none',ochre,6):
          p('M-37 0Q0-42 37 0Q0 42-37 0Z',sky,navy,2)+d(0,0,14,teal)+d(4,(k-3)*3,7,ink)))+
          tap(1,1-v,a?v?b(274,45,58,58,navy,6)+d(303,75,19,sky)+d(303,75,9,jade):
              at(299,75,p('M-23 14L-17 5Q-18-22 0-24Q18-22 17 5L23 14Z',gold,ochre,2)+d(0,18,5,ochre)):
            bird(301,73,1.26))+
          (v?l(99,73,251,y,red,2.5,'4 3')+d(300,y,32,'none',red,1.5):r(3,i=>at(207-i*36,73,p('M0-27Q-26 0 0 27','none',teal,2))))+
          grip(225,y,2,20,true)+fit(161,24,v?'主动':'自然',125,navy,14),2*a+v,'正在用'+(a?'耳朵':'眼睛')+'。'+(v?k===3?'已对准目标。':'手柄还没有对准中心。':'没有特意寻找来源。'),'see 和 hear 侧重自然感知到的结果，look at 和 listen to 强调主动关注。'];
      });return;
    }
    if(kind==='attention'){
      stage(row,'点选两种听众反应。拖动发言位置，跟踪他们的目光，选择和整组听众行为一致的表达。',[C('听众',['各看各的','看向发言人']),R('发言位置',1,5,3,'格')],([a,k])=>{
        const x=60+40*k;
        return [b(18,9,324,54,ivory,5)+person(x,55,coral,1)+at(x+11,5,badge('chat'),.7)+
          r(5,i=>{const u=53+63*i;return tap(0,1-a,l(u,93,a?x:i<2?11:348,a?44:83,a?teal:ochre,2,'3 4')+person(u,129,navy,.98))})+
          grip(x,61,1,40),a,a?'五条视线都指向发言人。':'视线没有落在发言人身上。','No one 与 any attention 连用，表示没有一个人理睬他。Everyone 强调整组都在听。'];
      });return;
    }
    return syntax(row);
  }
  function syntax(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(['bridge','inflect','frame','clause'].includes(kind)){
      const [slices,roles,hints,why]=settings,notes=hints.split('/'),parts=slices.split('/'),labels=roles.split('/');
      const frames=phrases.map((v,i)=>{
        const at=v.indexOf(parts[i]);
        if(at<0)throw Error(id+' missing '+parts[i]+' in '+v);
        return [v.slice(0,at),v.slice(at+parts[i].length)];
      });
      if(parts.length!==new Set(parts).size||parts.length!==phrases.length||notes.length!==parts.length||labels.length!==parts.length)throw Error(id+' rows');
      const role={bridge:'连接处',inflect:'词形',frame:'句式',clause:'从句'}[kind],last=parts.length-1;
      const cues=['先试拼','提示','看结构'];
      lab(id,title,model,'点上方换语境，拖动金色手柄换'+role+'。中间会显示你的试拼，可能有错。先读一遍，再打开提示，最后核对原句。',[
        C('情境',labels),R(role,0,parts.length,0,'号'),C('支架',cues,1)
      ],'核对试拼',([a,v,h],show)=>{
        const m=v-1,[left,right]=frames[a],ok=m===a,step=283/parts.length,select=show?ok?jade:red:navy;
        const line=left+'~'+(show?parts[a]:parts[m]||'____')+'~'+right;
        const noun=left.trim().split(' ').at(-1),tail=right.trim().split(' ')[0];
        const upper=h===1?notes[a]:h===2?(noun||'句首')+'  →  '+notes[a]+'  →  '+(tail||'句末'):labels[a];
        const svg=bg()+points(0,a,labels)+tap(2,(h+1)%3,b(6,43,348,31,mint,6)+fit(180,63,upper,330,jade,15))+
          b(6,79,348,46,paper,8,select,1.5)+
          '<g class="dictation-line">'+em(180,108,show,line,319,19,ink)+'</g><g class="dictation-mask">'+t(180,108,'先听例句再补空',ink)+'</g>'+
          r(parts.length,i=>{const x=180+(i-last/2)*(335/parts.length);return tap(1,i+1,
            b(x-162/parts.length,132,324/parts.length,29,i===m?select:paper,6)+fit(x,152,parts[i],311/parts.length,i===m?paper:ink,16))})+
          l(38,178,321,178,teal,2.4)+r(parts.length+1,i=>d(38+i*step,178,4,navy))+grip(38+v*step,178,1,step);
        return [svg,labels[a]+' · '+(m<0?'请把词块放入空位。':'试拼 '+parts[m]+'。')+(h?notes[a]+'。':''),(ok?'拼对了。':m<0?'例句是 ':'当前和指定的读法不同。正确例句是 ')+phrases[a]+' '+why];
      });
      localReplay(labs[id],phrases);return;
    }
    return closeups(row);
  }
  // Pictograms in the story scenes are drawn locally. No linked images or fonts.
  function detail(key,k=1){
    const book=badge('book'),plate=badge('meal'),leaf=p('M2 23Q7-3 38 6Q36 35 2 23',teal,jade,1.5)+l(1,30,27,10,jade,2.5);
    const apple=d(20,23,13,coral,red)+p('M19 13Q11 4 28 1Q29 10 19 13Z',jade);
    const house=b(6,14,28,23,ivory,1,navy,1.5)+b(16,22,8,15,ochre,0)+p('M0 15L20 0L40 15Z',orange,ochre);
    const grass=b(0,30,40,8,mint,2);
    const sheet=b(3,2,34,34,paper,3,navy,1.5),smile=key==='smile';
    const eye=d(20,19,17,'#ffce85',ochre,1.3)+d(13,15,2,ink)+d(27,15,2,ink);
    const flag=(s)=>b(4,3,32,32,navy,6)+fit(20,23,s,28,paper,12);
    const rain=r(7,i=>l(6+5*i,17+(i%3)*4,3+5*i,27+(i%3)*4,blue,1.8));
    const cloud=d(10,13,7,sky,navy)+d(18,9,8,sky,navy)+d(29,13,7,sky,navy)+b(10,9,18,10,sky,0);
    if(key==='star')return p('M20 1L25 13L39 14L29 23L32 37L20 30L8 37L11 23L1 14L15 13Z',gold,ochre);
    if(key==='day')return d(20,20,11,gold,ochre)+r(8,i=>at(20,20,l(0,-14,0,-18,orange,2),1,i*45));
    if(key==='warm')return grass+detail('day');
    if(key==='rain')return rain+cloud;
    if(key==='storm')return rain+cloud+p('M22 10L11 24H18L14 38L29 20H21L27 10Z',gold,ochre);
    if(key==='snow')return r(3,i=>at(20,20,p('M0-18V18M-5-14L0-9L5-14M-5 14L0 9L5 14','none',blue,1.9),1,60*i));
    if(key==='wind')return p('M1 11H22Q32 11 31 6T24 5M3 18H30Q39 18 38 11M2 26H19Q32 26 30 32T23 31','none',blue,2.5);
    if(key==='umbrella')return p('M3 19Q6-12 37 19Z',orange,ochre,1.3)+p('M20 19V30Q20 39 13 34L12 31','none',navy,2);
    if(key==='drop')return p('M20 1Q-9 35 20 37Q49 35 20 1Z',teal,navy)+p('M12 23Q10 29 18 31','none',paper,2);
    if(key==='fan')return l(20,15,20,36,navy,3)+l(10,37,30,37,navy,3)+d(20,16,15,paper,navy,1.7)+r(4,i=>at(20,16,p('M0 0Q-14-9 0-13Q6-8 0 0',teal),1,k*25+i*90))+d(20,16,3,ink);
    if(key==='cold')return eye+ellipse(20,20,5,3,orange)+p('M4 25L19 20L34 26L27 38H11Z',paper,blue);
    if(['smile','bored','angry','sad','shock'].includes(key))return eye+(key==='angry'?p('M8 8L15 12M25 12L32 8','none',ink,2):'')+
      (key==='shock'?d(20,25,4,ink):p('M12 25Q20 '+(smile?35:key==='bored'?25:18)+' 28 25','none',ink,2));
    if(key==='home')return house;
    if(key==='flower')return l(20,11,20,37,jade,2)+r(6,i=>d(20+10*Math.cos(i*1.047),14+10*Math.sin(i*1.047),5,orange,red))+d(20,14,7,gold);
    if(key==='garden')return grass+at(0,10,detail('flower'),.7)+tree(29,34,.84);
    if(key==='tree')return tree(20,37,.91);
    if(key==='forest')return grass+tree(11,35,.78)+tree(26,33,.82)+tree(21,38,.63);
    if(key==='apple')return apple;
    if(key==='leaf')return leaf;
    if(key==='dog'||key==='bear')return r(2,i=>d(8+i*24,9,7,ochre,ink))+d(20,21,15,key==='bear'?ochre:gold,ink)+d(14,18,2,ink)+d(26,18,2,ink)+ellipse(20,26,9,7,ivory)+d(20,23,3,ink);
    if(key==='fox')return p('M1 1L14 9H26L39 1L34 24L20 36L6 24Z',orange,ochre,2)+d(13,18,2,ink)+d(27,18,2,ink)+d(20,30,4,ink);
    if(key==='bamboo')return r(3,i=>at(6+12*i,37,b(-3,-34,6,34,jade,2)+l(-4,-14,4,-14,mint)+l(-4,-25,4,-25,mint)+p('M0-12L-8-24L-6-15Z',teal),1,8-i*8));
    if(key==='bird')return bird(18,20,.73);
    if(key==='lake'||key==='swim')return (key==='swim'?d(27,12,6,orange,ink)+p('M32 21L9 17L18 5','none',navy,3):'')+r(3,i=>at(1,21+i*6,p('M0 0Q5-5 10 0T20 0T30 0T38 0','none',blue,2)));
    if(key==='hill')return p('M0 33L17 4L39 33Z',teal,jade)+p('M10 16L17 4L26 16L18 14L16 18Z',ivory);
    if(key==='tent')return p('M0 34L16 5H24L40 34Z',gold,ochre,1.5)+p('M6 34L16 7L24 34Z',ochre)+l(15,4,28,36,ink,2);
    if(key==='juice'||key==='milk')return p('M6 4L10 35H30L34 4Z',sky,blue,1.4)+p('M9 14L12 33H28L31 14Z',key==='milk'?paper:orange)+l(20,24,29,1,teal,2);
    if(key==='tea')return b(3,12,25,22,ivory,6,ochre)+ellipse(15,12,12,4,ochre)+p('M29 15Q44 15 30 28','none',ochre,2)+l(17,6,21,1,teal,2);
    if(key==='bowl'||key==='rice'||key==='soup'||key==='noodles')return p('M2 17Q4 37 20 36Q36 37 38 17Z',paper,blue,1.7)+ellipse(20,17,18,6,key==='soup'?orange:milk,navy)+
      (key==='rice'?r(11,i=>d(8+i%5*5,14-Math.floor(i/5)*3,3,paper)):key==='noodles'?p('M8 17Q14 24 14 7T21 8T29 17M10 18Q22 9 29 18','none',ochre,1.8):'');
    if(key==='potato')return at(20,18,ellipse(0,0,17,12,'#eeae61',ochre)+d(-6,2,2,ochre)+d(5,-5,2,ochre),1,-27);
    if(key==='bread')return ellipse(19,21,19,12,gold,ochre)+r(3,i=>l(10+i*8,12,14+i*8,20,ochre,1.5));
    if(key==='burger')return b(3,26,34,8,gold,5,ochre)+b(0,19,40,7,ochre,3)+b(2,14,36,6,jade,3)+p('M2 15Q4-7 38 15Z',gold,ochre,1.5);
    if(key==='cake')return b(3,18,34,16,ivory,2,coral,1.6)+l(4,25,36,25,orange,4)+l(20,17,20,7,blue,3)+d(20,5,3,orange);
    if(key==='sweet')return p('M2 10L15 18L2 29ZM38 10L25 18L38 29Z',gold,ochre)+d(20,20,11,coral)+l(14,14,26,26,paper,4);
    if(key==='tooth')return p('M4 13Q2-1 20 6Q39-2 35 13L29 35L21 22L13 35Z',paper,navy,2);
    if(key==='kitchen')return b(6,14,28,20,teal,5,ink)+l(1,16,39,16,ink,3)+l(6,10,34,10,navy,4)+l(16,5,24,5,ink,3);
    if(key==='pencil')return at(19,19,b(-4,-17,8,29,gold,1,ochre)+b(-4,-18,8,5,orange,1)+p('M-4 12L0 21L4 12Z',ink),1,43);
    if(key==='paint')return sheet+at(10,10,detail('hill'),.62)+d(12,11,4,gold)+at(25,19,detail('pencil'),.48);
    if(key==='copy')return at(1,0,detail('paint'),.8)+at(9,9,detail('paint'),.8);
    if(key==='photo')return b(3,10,34,22,navy,3)+b(9,5,12,7,ink,2)+d(20,21,9,sky)+d(20,21,6,jade)+d(31,15,2,gold);
    if(key==='email')return b(1,6,38,27,paper,3,navy,1.6)+p('M2 7L20 22L38 7M2 32L15 19M38 32L25 19','none',navy,1.8);
    if(key==='key')return d(12,13,8,gold,ochre,2)+p('M17 19L32 34M27 26L32 21M31 31L36 26','none',ochre,5);
    if(key==='bus')return at(20,30,b(-18,-22,36,21,gold,4,ochre,1.3)+r(3,i=>b(-15+11*i,-19,9,9,sky,1,navy))+r(2,i=>d(-11+i*22,1,4,ink)));
    if(key==='rail')return p('M2 37L15 2M38 37L25 2','none',navy,3)+r(5,i=>l(13-i*3,3+i*7,27+i*3,3+i*7,ochre,2.4));
    if(key==='ride')return r(2,i=>d(10+20*i,26,8,'none',navy,2))+p('M10 26L16 14H29L20 26H10M20 26L15 8H11M30 26L26 7H32','none',teal,2);
    if(key==='hat')return b(8,6,24,23,navy,6)+b(0,24,40,8,ochre,4)+l(8,21,32,21,gold,4);
    if(key==='box')return b(4,7,32,28,'#ecbb87',1,ochre,1.7)+l(20,8,20,17,ochre,6);
    if(key==='toy')return b(3,16,34,14,orange,3,red)+b(9,8,18,12,gold,4,ochre)+d(9,31,5,navy)+d(30,31,5,navy);
    if(key==='note')return sheet+at(14,3,detail('pencil'),.62)+r(3,i=>l(9,14+7*i,15+3*i,14+7*i,jade,2));
    if(key==='heart')return p('M20 36Q-5 17 4 7Q11-2 20 10Q29-2 36 7Q45 17 20 36Z',coral);
    if(key==='trophy')return p('M7 3H33Q32 25 20 25Q8 25 7 3M17 23V32H8V36H32V32H23V23',gold,ochre,1.5)+at(13,5,detail('star'),.37);
    if(key==='tag')return p('M0 14L18 2L38 22L24 36Z',gold,ochre,1.5)+d(10,13,3,paper)+t(22,24,'£',navy,14);
    if(key==='door')return b(6,3,28,35,ochre,1)+b(10,7,20,28,ivory,1)+d(25,22,2,navy);
    if(key==='shoe')return p('M4 8H16Q17 19 34 20L38 30H4Z',teal,navy,1.6)+l(3,31,38,31,navy,2)+r(3,i=>l(13+4*i,14+3*i,18+4*i,10+3*i,ivory,1.6));
    if(key==='orange')return d(19,22,16,orange,ochre)+p('M19 8Q20-1 33 1Q30 10 19 8Z',jade)+d(12,17,3,gold);
    if(key==='battery')return b(2,9,33,21,paper,3,navy,2)+b(35,14,4,10,navy,2)+r(3,i=>b(6+i*9,12,6,15,jade,1));
    if(key==='lantern')return l(20,0,20,39,ochre,2)+ellipse(20,19,17,13,red,ochre)+ellipse(20,19,8,13,orange,gold)+l(12,5,28,5,ochre,4)+l(12,33,28,33,ochre,4);
    if(key==='stage')return b(1,4,38,31,navy,2)+p('M1 4H15L8 20L12 34H1ZM39 4H25L32 20L28 34H39Z',red)+l(1,4,39,4,gold,5)+l(2,35,38,35,ochre,4);
    if(key==='hand')return p('M8 29L2 17Q3 13 7 16L12 21V8Q12 3 16 6L17 16V3Q18 0 21 3L22 16V6Q24 2 26 6V17L29 10Q32 8 33 12L30 30Q18 42 8 29Z','#f4ab78',ochre,1.5);
    if(key==='sleep')return l(4,7,4,35,navy,3)+l(36,19,36,35,navy,3)+b(5,18,32,11,teal,2)+b(5,12,12,7,ivory,2,navy);
    if(key==='school')return badge('museum')+d(20,8,4,paper,navy)+l(20,5,20,9,navy,1);
    if(key==='lamp')return l(20,1,20,12,navy,2)+p('M20 9L4 23H36Z',teal,navy,1.6)+d(20,28,7,gold);
    if(key==='broom')return l(29,2,16,27,ochre,4)+p('M11 20L22 25L21 38L1 30Z',gold,ochre);
    if(key==='window')return b(4,3,32,34,sky,1,navy,2)+l(20,4,20,35,navy)+l(4,20,36,20,navy)+d(11,11,5,gold);
    if(key==='clothes')return p('M11 4L1 12L6 20L11 17V36H29V17L34 20L39 12L29 4L20 9Z',teal,navy,1.4);
    if(key==='closet')return b(4,2,32,36,ochre,2)+r(2,i=>b(6+i*15,5,13,31,'#f4cc99',2)+d(15+10*i,22,1.5,ink));
    if(key==='chess')return b(3,2,34,35,ivory,1,ink)+r(8,i=>b(4+(i%2)*16+(Math.floor(i/2)%2)*8,4+Math.floor(i/2)*8,8,8,navy,0));
    if(key==='party')return r(3,i=>l(8+10*i,16,19,38,ink,1)+ellipse(8+11*i,11+i%2*6,7,10,[teal,gold,coral][i],ink));
    if(key==='police')return person(20,39,blue,.8)+p('M7 9L20 2L33 9L29 14H11Z',navy)+d(20,9,3,gold);
    if(key==='cards')return r(2,i=>at(12+i*15,20,b(-10,-15,20,30,paper,3,navy)+at(-6,-7,detail(i?'star':'heart'),.35),1,i?15:-12));
    if(key==='piano')return b(1,6,38,29,ink,2)+r(6,i=>b(2+i*6,10,5,22,paper,0))+[0,1,3,4].map(i=>b(6+i*6,10,4,13,ink,1)).join('');
    if(key==='microphone')return l(9,34,23,18,navy,8)+d(27,11,10,teal,navy,2)+p('M21 9L25 6M24 12L30 7M29 12L32 9','none',paper,1.5);
    if(key==='wall')return p('M2 33L20 12L38 23V36H2Z',jade)+p('M3 31L19 14L33 22','none',ochre,6)+r(2,i=>at(18+14*i,10+11*i,b(-6,-6,12,11,ochre,0)+l(-6,-6,6,-6,ink,2)));
    if(key==='duckdish')return plate+ellipse(19,19,14,7,'#b35224',ochre)+r(3,i=>l(13+i*6,15,9+i*6,22,milk,1.3));
    if(key==='boat')return detail('lake')+p('M1 15H39L32 24H8Z',ochre,ink)+l(25,7,11,29,orange,3);
    if(key==='bin')return b(6,9,28,28,teal,3,navy,1.4)+b(2,6,36,6,navy,2)+r(3,i=>l(12+i*8,16,12+i*8,29,paper,2));
    if(key==='radio')return b(1,9,38,27,gold,3,navy,2)+d(13,23,9,navy)+d(13,23,5,sky)+l(33,10,11,1,navy,2)+r(3,i=>l(25,17+5*i,35,17+5*i,navy,1.5));
    if(key==='store')return house+b(1,9,38,10,paper,1,red)+r(4,i=>b(2+i*10,9,6,10,red,1));
    if(key==='vase')return p('M11 3H29L23 12Q39 26 29 36H11Q1 26 17 12Z',sky,navy,2)+l(12,24,28,24,blue,3);
    if(key==='run')return d(26,6,5,'#f2b184',ink)+p('M13 12L22 14L27 21L36 18M22 14L15 24L9 32H2M15 24L25 27L29 37','none',jade,4);
    if(key==='horse')return p('M5 32H30L34 21L25 5L23 14L19 5L13 18L3 22L7 29L18 25Z',ochre,ink,1.5)+d(15,19,2,paper);
    if(key==='doll')return d(20,12,9,'#ffcb98',ink)+p('M16 19L6 36H34L24 19Z',orange,coral)+d(16,12,1.6,ink)+d(24,12,1.6,ink)+d(9,8,5,ochre)+d(31,8,5,ochre);
    if(key.startsWith('='))return flag(key.slice(1));
    return badge(key);
  }
  function closeups(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(['closeup','collection','screen','label','mood'].includes(kind)){
      const [objects,guides,notes,why]=settings,keys=objects.split('/'),sub=guides.split('/'),hints=notes.split('/'),count=keys.length;
      if(phrases.length!==count||count!==sub.length||count!==hints.length)throw Error('Lens setup '+n);
      const labels=keys.map((_,i)=>'镜头'+'甲乙丙丁'[i]);
      const compare=kind==='collection',display=kind==='screen',faces=kind==='mood';
      stage(row,'点选图中要观察的'+(compare?'展品':faces?'表情或对象':'线索')+'。点放大镜切换倍率，从整体看到局部。试试只看图说一句，再打开线索核对。',[
        C('选区',labels,n%count),R('放大',1,4,2,'倍'),C('提示',['看图','补线索'],1)
      ],([a,v,h],show)=>{
        const art=(i,x,y,z)=>at(x-z*20,y-z*20,detail(keys[i],v),z);
        const accent=[jade,ochre,blue,violet][a],X=i=>28+(184/count)*(i+.5);
        const bg=display?navy:compare?ivory:faces?'#ffe2c2':sky;
        const scene=b(7,5,218,98,bg,7)+
          (compare?l(15,83,215,83,ochre,5):display?l(20,93,213,93,teal,2):'')+
          r(count,i=>tap(0,i,at(X(i),55,b(-89/count,-40,178/count,80,i===a?paper:'transparent',7,i===a?accent:'none',2.4)+
            art(i,0,-6,Math.min(1.43,4/count))+d(0,34,3,i===a?accent:display?paper:ink))))+
          l(293,46,343,99,navy,8)+tap(1,v%4+1,d(283,45,44,paper,accent,3)+art(a,283,46,.64+v*.218)+d(333,21,15,accent)+t(333,26,v+'×',paper,13))+
          tap(2,1-h,b(6,109,348,29,accent,7)+fit(180,128,h||show?sub[a]:'点此查看旁边的记录',326,paper,15));
        return [scene,a,labels[a]+' · '+(h||show?hints[a]+'。':'观察放大镜中的线索。'),why];
      });return;
    }
    return storyboard(row);
  }
  function storyboard(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(kind==='sequence'||kind==='memory'){
      const [objects,captions,cause,why]=settings,icons=objects.split('/'),notes=captions.split('/'),stories=cause.split('/'),count=icons.length;
      if(icons.length!==phrases.length||notes.length!==count||stories.length!==count)throw Error(id);
      const width=336/count,labels=icons.map((_,i)=>'第 '+(i+1)+' 幕');
      stage(row,'拖动手柄逐幕查看过程，点上方的画面也能跳到那一步。合起字幕，凭画面和先后顺序复述，再核对线索。',[
        R('进程',1,count,Math.min(2,count),'幕'),C('字幕',['只看图','打开'],1)
      ],([step,subtitle],show)=>{
        const a=step-1;
        return [b(5,4,350,99,navy,6)+r(20,i=>b(9+i*17.4,7,10,4,sky,1)+b(9+i*17.4,96,10,4,sky,1))+
          r(count,i=>tap(0,i+1,at(12+width*i,14,
            b(2,0,width-4,79,i===a?milk:i>a?'#426580':paper,5,i===a?gold:'none',2)+
            (i>a?d(width/2,39,17,navy)+t(width/2,44,i+1,paper,15):at(width/2-24,4,detail(icons[i],i),1.2)+
            fit(width/2,69,subtitle||show?notes[i]:labels[i],width-10,i===a?ochre:navy,14)))))+
          ruler(0,step,1,count,122),a,labels[a]+' · '+(subtitle||show?stories[a]+'。':'试着根据上一步推断。'),why];
      });return;
    }
    if(kind==='contrast'){
      const [objects,captions,source,why]=settings,kinds=objects.split('/').map(s=>s.split('+')),labels=captions.split('/'),notes=source.split('/');
      if(kinds.length!==phrases.length||labels.length!==kinds.length||notes.length!==kinds.length)throw Error(id);
      stage(row,'查看左侧情境，先猜右边露出的线索。向右拖拉帘，比较不同场景中人物、动作和结果怎样对应。',[
        C('情境',labels),R('打开',0,10,7,'格')
      ],([a,v])=>{
        const x=199+14*v,[start,end]=kinds[a];
        return [points(0,a,labels)+b(6,43,348,94,ivory,9)+
          tap(0,(a+1)%labels.length,at(42,52,detail(start,v),1.88))+
          l(145,88,188,88,teal,3.5)+p('M178 78L192 88L178 98Z',teal)+
          at(227,50,detail(end,v),1.95)+b(x,45,349-x,90,navy,6)+
          (x<265?t((x+350)/2,97,'?',paper,24):'')+grip(x,91,1,14),a,
          labels[a]+' · '+(v>=6?notes[a]+'。':'先预测，再打开拉帘。'),why];
      });return;
    }
    return movement(row);
  }
  function movement(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(kind==='queue'){
      const clean=n===309,organize=n===236,labels=clean?['轮值擦黑板','共同打扫']:organize?['轮流经过','靠右通行']:['依次进入','各做各的'];
      stage(row,'点选全班的安排，沿时间轴逐步回放。每个时刻有几个人在行动？移动和分工有什么区别？',[
        C('安排',labels),R('时刻',1,4,2,'')
      ],([a,v])=>{
        const board=clean?b(110,42,138,37,jade,2,ochre,3)+r(a?0:4-v,i=>l(134,50+10*i,220,50+10*i,paper)):
          b(145,43,70,68,ivory,2,navy,2)+l(180,44,180,111,teal,1.8,'3 4');
        return [points(0,a,labels)+board+r(4,i=>{
          const j=v-1===i,X=a?(organize?201:61+79*i):j?173:36+88*i;
          const Y=a&&organize?55+16*((i+v)%4):!a&&!clean&&i<v-1?51:109;
          const actor=person(X,Y,j||a?orange:teal,a&&organize?.5:.82);
          return tap(1,i+1,actor+(clean&&(a||j)?at(X+3,Y-28,detail(a?'broom':'note'),.59):
            !clean&&a&&!organize?at(X+6,81,detail('pencil'),.55):'')+
            (!a&&j?ellipse(X,109,14,4,gold):''));
        })+ruler(1,v,1,4,124),a,'第 '+v+' 个时刻，'+(a?organize?'大家从右侧通过。':clean?'每个人都在打扫。':'各自在自己的位置操作。':'第 '+v+' 人轮到行动。'),clean?'take turns 表示轮流做。together 表示一起做。':organize?'take turns 说明怎样安排先后。keep to the right 说明靠哪一边走。':'one by one 说明进入的先后次序。separately 强调各自处理自己的事。'];
      });return;
    }
    if(kind==='fall'){
      const visit=n===233;
      stage(row,'点选一片叶子或整幅秋景。拖动时间，留意同一时间里既能看到动作，也能看出季节。',[C('焦点',['落叶动作','季节']),R('经过',0,6,3,'步')],([a,v])=>{
        const x=156+v*7,y=19+v*13;
        return [b(0,0,360,138,sky,0)+b(0,102,360,36,'#aca876',0)+d(284,36,23,gold)+tree(97,111,2.55)+
          r(10,i=>at(92+Math.sin(i*2)*31,52+Math.cos(i*2)*25,ellipse(0,0,15,6,i<=v+2?gold:teal,ochre),1,18*i))+
          tap(0,0,at(x,y,ellipse(0,0,16,8,orange,ochre)+l(-14,0,19,0,ink,1.3),1,30*v)+(!a?d(x,y,21,'transparent',red,2):''))+
          tap(0,1,b(237,58,103,55,a?ivory:mint,6,navy)+
            (visit?person(262,106,teal,1.03)+person(297,106,orange,.93):at(260,66,ellipse(20,15,26,10,gold,ochre)+l(0,15,49,15,ochre,1.6),1,16)))+
          ruler(1,v,0,6,125),a,'当前观察'+(a?visit?'来访发生在哪个季节。':'整棵树叶色的变化。':'树叶从高处落到地面的动作。'),
          'fall 作动词指落下，主语为单数 a leaf 时用 falls。in the fall 在这里表示在秋天。'];
      });return;
    }
    if(kind==='flow'){
      stage(row,'让画面中的水移动起来。点不同来源，沿时间轴看是雨落在室外，还是果汁流入杯中。',[C('来源',['云层','饮料壶']),R('时间',1,7,4,'步')],([a,v])=>{
        return [b(0,0,360,139,a?ivory:sky,0)+(a?
          at(145,36,detail('juice'),1.69,-62)+p('M221 34Q233 38 233 96','none',orange,5)+b(201,108-6*v,62,v*6,orange,0)+p('M201 46V108H263V46','none',navy,2.4):
          r(36,i=>{const x=23+(61*i+v*3)%310,y=(93*i+13*v)%94;return l(x,y,x-4,y+13,blue,1.7)})+at(32,42,detail('home'),1.67)+
          b(0,112-v,360,v+20,'#719db9',0))+
          ruler(1,v,1,7,124),a,'经过 '+v+' 步，'+(a?'杯中果汁增加。':'室外雨势很大。'),'It’s pouring 用来形容大雨。Pour the juice 是让人把果汁倒出来。'];
      });return;
    }
    if(kind==='roll'){
      const noun=n===191,labels=noun?['吃早餐','球场上']:['参加比赛','玩球'];
      stage(row,'点选任务，拖动手柄。留意什么在移动或改变，判断 roll 在这儿是动作还是物品名称。',[C('情境',labels),R('进程',0,6,2,'格')],([a,v])=>{
        const x=24+v*43;
        return [points(0,a,labels)+b(5,43,350,70,a?mint:ivory,8)+(a?
          at(31+x,83,at(-20,-20,badge('sport')),1.12,v*96)+l(16,106,341,106,navy):
          noun?at(147,44,detail('meal'),1.7)+at(148-v*18,64,detail('bread'),1.25-v*.08):
          at(x,51,detail('run'),1.47)+l(335,50,335,109,red,3,'6 5'))+ruler(1,v,0,6,123),a,
          (a?'球沿着地面滚动。':noun?'早餐盘里有一个面包卷。':'跑者在跑道上参加比赛。'),noun?'bread roll 里的 roll 指面包卷。Roll the ball 里的 Roll 是让球滚动的动词。':'join 说明加入活动，roll 说明使球滚起来。'];
      });return;
    }
    if(kind==='messages'){
      stage(row,'点击联络记录，改变断联时长。前后两次谈话之间，有没有过长期中断？',[C('记录',['重新联络','一直联络']),R('对照区间',2,6,4,'周')],([a,v])=>{
        return [points(0,a,['断过一阵','从未中断'])+r(v+2,i=>{const x=26+i*308/(v+1),off=!a&&i&&i<v+1;
          return (i?l(x-308/(v+1)+5,95,x-5,95,off?red:teal,2.5,off?'5 4':''):'')+d(x,95,6,off?red:jade)+
            (off?t(x,70,'×',red,23):at(x-17,49,badge('chat'),.85));
        })+ruler(1,v,2,6,122),a,'中间 '+v+' 周，'+(a?'每周都有联络。':'一直没有消息，最后一周才又交谈。'),'get in touch again 强调中断后的重新取得联系。keep in touch 强调持续联系。'];
      });return;
    }
    return conversation(row);
  }
  function conversation(row){
    const {n,id,title,model,kind,settings,rows,names,phrases}=row;
    if(kind==='dialogue'){
      const [ask,replies,pics,why]=settings,labels=ask.split('/'),words=replies.split('/'),objects=pics.split('/');
      if(labels.length!==phrases.length||words.length!==labels.length||objects.length!==labels.length)throw Error(id);

      stage(row,'点上面的对话页签还原前一句。拖动进度查看上一句、情境线索和说话目的，再选能接上话的英文表达。',[
        C('话题',labels),R('读到',1,3,2,'步')
      ],([a,v])=>{
        const [line,reason]=words[a].split('+');
        return [points(0,a,labels)+person(29,99,teal,1.15)+
          b(56,42,283,37,paper,9)+p('M56 54L39 69L60 67Z',paper)+fit(197,66,line,265,navy,17)+
          person(332,134,coral,1.03)+(v>=2?at(260,86,detail(objects[a]),1.14):'')+
          tap(1,v%3+1,b(51,88,196,27,v===3?gold:sky,5)+fit(149,106,v===3?reason:'先想一想……',182,ink,14))+
          l(65,126,228,126,navy,2)+grip(65+81.5*(v-1),126,1,81.5),a,
          '上文 · '+line+(v===3?' 接话意图 · '+reason+'。':''),why];
      });return;
    }
    throw Error('No activity for '+id);
  }
  [
    [0, "english.and-or-choice-instructions", "区分 and 的并列要求和 or 的备选要求", "bundle"],
    [1, "english.ar-or-use-common-word-anchors", "用 car 和 for 一类熟词比较 ar 与 or 的常见读法", "cluster", "c~ar~/f~or~", "英式常见读法 ɑː/英式强读 ɔː", "car 里是 ar，for 里是 or。for 连读时常弱读。有些口音会读出 r。"],
    [2, "english.beijing-five-lower-read-flowers-as-garden-plants-or-plant-parts", "根据英语并列词判断 flowers 指花卉还是植株上的花", "closeup", "garden/flower", "园艺区 · 花草与树木/放大观察某一株", "花卉和树木是并列的种植对象/只描述这棵植株上的部分", "flowers 和 trees 并列时指花卉，on this plant 把范围限定到一棵植株。"],
    [3, "english.beijing-four-lower-choose-wh-ph-or-ck-to-finish-known-words", "依据熟词和句意选用 wh、ph 或 ck 补全单词", "cluster", "~wh~ale/~ph~oto/du~ck~", "wh 在这里读 w 音/ph 在这里读 f 音/ck 在这里读 k 音", "先听词首或词尾，再依据空格在词里的位置检查字母组合。"],
    [4, "english.beijing-four-lower-keep-different-groups-in-a-holiday-report", "读英语节日短文时分清 some 与 others 各说哪群人", "group", "合唱队/舞蹈队", "some 指一部分人。others 在后一句独立作主语，指另外一些人。"],
    [5, "english.beijing-four-upper-animal-narrator-us", "从动物旅行自述中分清 we、us 和拍照的人", "direction", "people:我们/她", "看树/给我们拍照", ">我们的视线/<她的镜头", "我们是看树的人/她是拍摄者，我们在画面中", "we 是动作的发出者，用主格。of 后面接宾格 us，别误当成了拍照人。"],
    [6, "english.beijing-four-upper-separate-final-er-from-er-inside", "在英语熟词里分清词末 er 和词中 er", "morph", "sist~er~/f~er~n", "er 在非重读词尾，英式发音常读弱元音/er 位于词中重读音节，在 fern 里是长元音", "留意词中的位置与重音，不能只按相同的字母推断读音。"],
    [7, "english.beijing-six-lower-answer-a-nurse-with-the-symptom-asked-about", "在英语问诊角色卡上选对 I have 和 My … hurts", "frame", "I have a headache/My head hurts", "从人说起/从头部说起", "人加 have 和不适名称/部位作主语再说疼痛", "I have 后面接名词短语。My head 作主语时，单数动词用 hurts。"],
    [8, "english.beijing-six-lower-read-sunshine-as-a-feeling-in-a-song", "根据英语歌谣上下文区分阳光意象和天气实况", "mood", "smile/day", "她的微笑让我快乐/上午的天空明亮", "回想人物带来的感受/天气记录里有日照", "人的笑容带来 sunshine 是比喻。天气记录里的 sunshine 才是实际阳光。"],
    [9, "english.beijing-six-lower-track-the-two-readings-of-fans-in-one-scene", "读英语活动报道时分辨同一场景里的两种 fans", "closeup", "people/fan", "看台区发出欢呼/设备在送风", "赛场的人在为球队加油/屋里比原来凉快了", "fans 既可指支持者，也可指风扇。cheered 和 cooled 能把两种意思分开。"],
    [10, "english.beijing-six-lower-use-context-to-read-cold-and-a-cold", "借前后搭配区分英语 cold 表示寒冷还是感冒", "closeup", "snow/cold", "窗外的情况/人物说自己的感受", "说的是室外温度/句子里把 cold 当作名词", "It is cold 描写天气。have a cold 是说感冒了。"],
    [11, "english.beijing-three-upper-separate-naming-a-bird-from-having-a-pet", "从英文救助故事辨认起名字和养宠物的区别", "label", "note/dog", "救助登记 · 名字 Lucky/日常照料 · 每日喂养", "刚给小狗定下名字/家中一直有人养它", "name the dog 后面给出名字。keep a dog 指饲养。"],
    [12, "english.bnu-nine-upper-choose-where-or-which-by-the-gap-after-a-place", "地点名词后依据英语从句缺少的成分选择 where 或 which", "clause", "where/which", "见面地点/参观对象", "we met 已说明见面，缺地点/we visited 还缺参观对象", "把 the park 还原回去。met in the park 需要地点，visited the park 直接接宾语。"],
    [13, "english.bnu-nine-upper-infer-budget-from-the-order-of-saving-actions", "从列出必要开支和追踪支出的英文语境推断 budget 的含义", "budget"],
    [14, "english.check-which-parts-of-a-chinese-expression-carry-over-into-english", "借汉语理解英语时检验两种语言的对应和差别", "collection", "book/screen/paint", "阅读角/放映厅/画廊", "按页阅读文字/持续观看电影/将视线投向一幅画", "汉语的“看”按对象可以用 read、watch、look at。"],
    [15, "english.choose-an-english-frame-for-pain-hurt-and-sore", "用 hurt、sore 和 pain 描述感受时选对句型", "frame", "My arm hurts/I have a sore arm/I have a pain in my arm", "部位开头/形容词/疼痛名词", "让胳膊作主语/用形容词修饰 arm/用名词指出疼的位置", "hurts 是动词，sore 放在 arm 前，a pain 后面用 in 说明部位。"],
    [16, "english.classify-reduce-reuse-and-recycle-by-the-action-in-a-short-guide", "根据具体行动读懂英语 reduce、reuse 和 recycle", "label", "bin/work/page", "少产生垃圾/袋子不丢/旧纸制成新纸", "先从源头减少浪费/还是同一个袋子，再用一回/纸张重新加工", "reduce 是减少，reuse 保留原物继续用，recycle 经过处理再利用材料。"],
    [17, "english.compare-english-quantities-with-more-less-and-fewer", "按计数对象或用量选择 more、less、fewer", "fewer"],
    [18, "english.contrast-initial-and-postverb-it-in-evaluations", "比较 It is easy 与 I find it easy 中 it 的位置和作用", "frame", "It is/I find it", "说明难度/个人判断", "形式主语后面接 is/判断者作主语，it 放在 find 后", "真正要评价的内容是 to begin。find 后的 it 先占宾语的位置。"],
    [19, "english.distinguish-an-experiencer-from-a-cause-in-ed-and-ing-adjectives", "按感受者和引发感受的一方选择 -ed 或 -ing 形容词", "inflect", "interesting/interested", "说游戏/说自己", "是什么引起兴趣/谁对它感兴趣", "-ing 描述带来感受的事物，-ed 描述体验到感受的人。"],
    [20, "english.distinguish-auxiliary-be-do-have-from-main-verbs", "根据邻近动词区分 be、do、have 的作用", "frame", "am/Do/have", "正在绘画/询问习惯/已经画完", "注意 drawing/一般疑问句中 draw 保持原形/过去分词 drawn", "be 和现在分词构成进行时，do 引导一般现在时疑问，have 与过去分词构成现在完成时。"],
    [21, "english.distinguish-english-career-roles-with-want-to-be-from-actions-with-want-to", "区分 want to be 加职业与 want to 加动作的英语愿望表达", "frame", "be/draw", "将来职业/想做的事", "artist 是一种身份/picture 是创作的对象", "want to 后接动词原形。表达身份要用 be，具体动作可以直接用 draw。"],
    [22, "english.exhibit-caption-tell-object-from-replica", "在博物馆英文展签中区分原件、复制件和示意模型", "collection", "paint/copy/museum", "作者亲手画的/根据原画复制/按比例缩小展厅", "展签写着创作年代和作者/制作方注明用于替换真迹/呈现的是建筑的形状", "original 指原件，copy 是复制品，model 是模型。"],
    [23, "english.fj6b-body-p17", "用英语说出不舒服的部位", "anatomy", "arm/knee", "两个都是单数名词，后面用 hurts。"],
    [24, "english.fj6b-body-p20", "按部位补全感受句", "anatomy", "neck/feet", "neck 是单数，用 hurts。双脚 feet 是复数，用 hurt。"],
    [25, "english.fj6b-class-p55", "把地图活动对应到学科", "collection", "map/=cm²", "阅读方位和地形/求四边形占的面积", "借地图认地区/长乘宽得到面积", "用地图学地理，计算长方形面积属于数学任务。"],
    [26, "english.fj6b-word-p74", "看图分清表达身体感受的词组", "anatomy", "eyes/back", "eyes 是复数，搭配 hurt。back 是单数，搭配 hurts。"],
    [27, "english.fltrp-eight-lower-distinct-afraid-reply", "辨别英语 I'm afraid 引出委婉坏消息与表示害怕的用法", "frame", "our trip has been cancelled/of thunder", "委婉通知/真的害怕", "后面交代一件坏消息/后面跟害怕的对象", "I’m afraid 后可接完整的消息。afraid of 后的名词说出害怕什么。"],
    [28, "english.fltrp-eight-lower-distinct-all-over", "根据上下文区分 all over 表示浑身还是到处", "closeup", "rain/map", "衣服从头到脚都湿了/新闻传到了许多地区", "范围是她的全身/范围是世界各地", "all over 放在 wet 后表示浑身都湿，all over the world 表示遍及世界。"],
    [29, "english.fltrp-eight-lower-distinct-by-no-means", "读懂英语 by no means 对判断的整体否定", "degrees", "任务难度", "很轻松/很困难", "1/1/0/0", "一次成功/很快学会/反复失败/试了很多次依然没做成", "by no means 否定后面的 easy，表示绝不容易。quite 加强 easy。"],
    [30, "english.fltrp-eight-lower-distinct-cannot-help", "区别英语 can't help doing 和 help someone do 的含义", "inflect", "smiling/Mia carry books", "忍不住/伸手帮忙", "情不自禁地做某事/后面接被帮助的人和动作", "can’t help doing 表示忍不住做，help sb do 是帮某人做。"],
    [31, "english.fltrp-eight-lower-distinct-carry-research", "根据英语研究语境区分 carry out 和 carry 的具体动作", "label", "note/box", "收集同学的回答/把物件从地上抬起来", "抽样之后逐人访问/双手托着纸箱", "carry out 搭配 survey 是开展调查，carry 直接接箱子是搬运。"],
    [32, "english.fltrp-eight-lower-distinct-hardly-frequency", "在英语科学家介绍中区分 hardly 与 hard 修饰动作时的含义", "week", "完成练习份数", "一组/5/7/6/6/5/5/6", "二组/0/0/0/1/0/0/0", "已知两组任务难度相同，第一组持续投入，第二组几乎没动手。hard 表示努力，hardly 接近否定。"],
    [33, "english.fltrp-eight-lower-distinct-known-as", "用 be known as 核对英语文化称谓与实体", "bridge", "as/for", "人物称谓/成名原因", "poet 是身份/poems 是作品", "known as 后接身份或称号，known for 后接出名的原因。"],
    [34, "english.fltrp-eight-lower-distinct-live-by", "从英语乡村描述中分清 live by 表谋生和表位置", "closeup", "work/lake", "渔获是收入来源/窗外就是海岸", "问如何维持生活/问家住在什么地方", "live by 后接 fishing 表示靠捕鱼谋生。by the sea 表示靠近海边。"],
    [35, "english.fltrp-eight-lower-distinct-no-wonder", "根据 No wonder 前文识别英语说话者觉得结果合理的原因", "contrast", "road+drop/rain+umbrella", "跑了很远/雨势很大", "跑了很久后特别想喝水/碰到大雨，全身都湿透了", "No wonder 后面交代有了前因就容易理解的结果。thirsty 对应长跑，wet 对应大雨。"],
    [36, "english.fltrp-eight-lower-distinct-others-set", "在英语分组描述中区分 others 和 the others 的范围", "group", "只讲一部分/划清全部去向", "others 表示另一些人。the others 特指已限定范围里的其余所有人。"],
    [37, "english.fltrp-eight-lower-distinct-reading-display", "在英语时钟和仪表语境里理解 read 表示显示", "screen", "=25°C/page", "读出仪器上的数值/翻到说明书", "显示屏作主语/向读者发出指令", "显示屏后面的 reads 意为显示。Read 开头的祈使句请人阅读。"],
    [38, "english.fltrp-eight-lower-distinct-shoulder-verb", "结合英语上下文理解 shoulder 从身体部位到承担责任的引申", "label", "work/people", "书包背在身上/大家承诺负责", "肩膀是支撑物品的部位/整个团队愿意承担任务", "shoulder 前有 my 时指肩膀。放在主语后可以作动词表示承担。"],
    [39, "english.fltrp-eight-upper-distinct-above-all", "用 above all 辨认英语寄语中最强调的一点", "bridge", "Above all/Also", "首要提醒/再加一项", "强调最重要的一点/补充并列信息", "above all 有主次之分。also 添加另一条信息。"],
    [40, "english.fltrp-eight-upper-distinct-block-entry", "在英语词表中区分 block 的名词和动词用法", "lane", "两个路口/风后倒树", "one block 是距离单位，blocks the road 里的 blocks 是动词。"],
    [41, "english.fltrp-eight-upper-distinct-blown-away", "结合语境辨认英语短语 blow away 的惊叹含义", "contrast", "screen+shock/wind+hat", "表演现场/大风天", "精彩表演让观众惊叹/帽子离开了头顶", "blew me away 在这里是打动了我。风吹走帽子才是真的位移。"],
    [42, "english.fltrp-eight-upper-distinct-light-up", "从英语语境判断 light up 描写屏幕还是表情", "mood", "screen/smile", "设备由暗变亮/听到好消息", "发亮的是显示屏/高兴的是人的表情", "lit up 同时可以指亮起和喜形于色。留意主语。"],
    [43, "english.fltrp-eight-upper-distinct-stick-plan", "区分英语 stick 的动作义与 stick to 的坚持义", "label", "note/clock", "让纸条贴在桌面/每一天都按计划练习", "纸张接触表面/计划始终没放弃", "stick a note 是粘贴便条，stick to a plan 是坚持计划。"],
    [44, "english.fltrp-eight-upper-distinct-touch-idiom", "用 get in touch 表达英语故事中的重新联系", "messages"],
    [45, "english.fltrp-nine-upper-distinct-according-source", "用 according to 保留英语传记中信息的讲述来源", "collection", "book/chat", "5 月 · 日记/6 月 · 同伴回忆", "按本人留下的文字转述/保留朋友的说法", "according to 后接消息来源。说法不一致时先保留各自出处，不能凭空决定哪一个月是真的。"],
    [46, "english.fltrp-nine-upper-distinct-benefit-flow", "用 benefit 和 benefit from 分清英语环境说明中的受益方向", "frame", "benefits/benefits from", "从项目讲/从学校讲", "主语是提供好处的事物/主语是得到好处的一方", "把受益方 school 圈出来。project benefits school 与 school benefits from project 表达同一方向。"],
    [47, "english.fltrp-nine-upper-distinct-call-on", "在青年主题英语注释中核对 call on 的对象和倡议内容", "dialogue", "谁来帮忙/具体要做什么", "Who did the club call on?+找被号召的人/What help did they ask for?+说出需要做的事", "people/tree", "call on 后面接被号召的人。ask for help with 后面说明需要帮助的具体活动。"],
    [48, "english.fltrp-nine-upper-distinct-come-to-life", "读英文展览介绍时理解 come to life 表示变得生动", "collection", "paint/pencil", "插图让情节变得生动/是谁写下故事", "关注图像的作用/关注作品的作者", "bring ... to life 表示使内容活起来。created 指创作。"],
    [49, "english.fltrp-nine-upper-distinct-fruit-result", "在英语考古注释里辨认 fruit 表示努力的成果", "closeup", "trophy/apple", "终于看到辛苦的成果/餐桌上摆着食物", "谈到努力带来的收获/谈到可食用的水果", "the fruit of our work 指劳动成果，fresh fruit 指新鲜水果。"],
    [50, "english.fltrp-nine-upper-distinct-lost-in", "结合英语语境区分沉浸于活动和在某地迷路", "closeup", "book/forest", "读得忘了时间/走错路找不到出口", "注意力在书里的情节上/需要辨认真实方向", "lost in a story 是沉浸其中，在森林里 got lost 才是迷了路。"],
    [51, "english.fltrp-nine-upper-distinct-own-way", "根据英语注释区分 have one's way 和表示路线的 way", "label", "smile/road", "总能按自己的想法来/认清回家方向", "讲人物如愿以偿/问具体路线", "have one’s way 表示如愿以偿。the way home 是回家的路。"],
    [52, "english.fltrp-nine-upper-distinct-pride-object", "用 take pride in 分清英语句中感到自豪的人和自豪的原因", "direction", "她/people:团队", "自豪感/自豪感", ">她看团队/<团队看她", "感到自豪的是她/感到自豪的是团队", "take pride in 前面说谁感到自豪，后面交代原因或对象。"],
    [53, "english.fltrp-nine-upper-distinct-species-neighbours", "结合英文保护材料解释物种的邻居指哪些生物", "closeup", "owl/home", "相邻的栖息地/相邻的两间房", "猫头鹰和松鼠住在同一片森林/邻居住在隔壁", "读到邻居时先确定环境。在自然环境中可以说共用栖息地的生物。"],
    [54, "english.fltrp-nine-upper-distinct-word-pollution", "根据英文环保语句的词位选择 pollute、pollution 或 polluted", "inflect", "pollute/pollution/polluted", "动作/现象/状态", "can 后面接动词原形/air 后接名词，整体作主语/is 后说明空气的状态", "动词 pollute 表示造成污染，名词 pollution 表示污染现象，polluted 在这里写出状态。"],
    [55, "english.fltrp-seven-lower-distinct-chance-verb", "从英文球队语言中辨认抓住机会和迎接挑战的动作", "label", "star/trophy", "报名窗口只开放一天/明天有一场艰难比赛", "抓住这一回的机会/主动迎接困难", "take a chance 在这里是把握机会。meet the challenge 表示面对挑战。"],
    [56, "english.fltrp-seven-lower-distinct-eager-wait", "根据英语旅行语境区分迫不及待与无法等候", "mood", "lake/bus", "想到大海就兴奋/要迟到了", "只盼快点出发/没有时间继续等车", "can’t wait to do 常表示迫不及待。结合 I’m late 可知确实等不了车。"],
    [57, "english.fltrp-seven-lower-distinct-make-it", "在英语口语中根据障碍判断 make it 表示成功到达", "collection", "clock/page", "交通虽慢，仍赶在开场前到/纸张是制作材料", "说明克服困难后按时到达/说明用什么制成物品", "make it 可指成功到达。made it from paper 则讲制作。"],
    [58, "english.fltrp-seven-lower-distinct-miss-out", "用英语 miss out on 说明错失的活动或机会", "label", "screen/map", "没看到演出/没能去旅行", "错失的是一场表演/错失的是外出的机会", "miss out on 后接错失的活动或机会。"],
    [59, "english.fltrp-seven-lower-distinct-proud-of", "用英语区分为谁自豪与以做某事为荣", "bridge", "of/to", "自豪的对象/自豪的行动", "my team 是名词短语/finish 是动作原形", "proud of 后接名词或动名词，proud to 后接动词原形。"],
    [60, "english.fltrp-seven-lower-distinct-see-as", "识别英文 see A as B 中被看待的对象与身份", "mood", "heart/trophy", "和 Jo 互相倾诉/把 Jo 当成学习榜样", "关系是朋友/想向对方学习", "see Jo as 后面的名词说明在说话人眼里 Jo 是什么身份。"],
    [61, "english.fltrp-seven-lower-distinct-spicy-hot", "根据英文餐桌情境区分 hot 指辣还是温度高", "temperature"],
    [62, "english.fltrp-seven-lower-distinct-surprise-frame", "用英语介词短语说明谁对哪件事感到惊讶", "mood", "shock/trophy", "记录当事人的感受/补上比赛结果这一原因", "只看到 Jo 的表情/还知道让 Jo 惊讶的事", "surprised 描述人的感受。at the result 指明引起惊讶的事情。"],
    [63, "english.fltrp-seven-upper-distinct-better-form", "用英语 had better 及动词原形给出当下建议", "contrast", "clock+bus/road+map", "时间紧迫/路线陌生", "车快开了，要马上出发/需要工具辨明路线", "had better 后直接接动词原形，先判断眼下最需要的行动。"],
    [64, "english.fltrp-seven-upper-distinct-cup-idiom", "用英语喜好语境区分茶饮和 one’s cup of tea 的习语义", "label", "tea/snow", "端来一杯饮料/评价滑冰这项爱好", "可以把茶递给对方/本人不喜欢这项活动", "a cup of tea 可以指一杯茶。not my cup of tea 表示不合我的兴趣。"],
    [65, "english.fltrp-seven-upper-distinct-pick-context", "用英语词表核对 pick 和 pick up 指向的动作", "apple"],
    [66, "english.fltrp-seven-upper-distinct-reader-number", "按英语称呼语人数区分 yourself 和 yourselves", "group", "只对 Ben 说/对全体说", "面对一个人用 yourself，面对一组人用 yourselves。"],
    [67, "english.fltrp-seven-upper-distinct-root-family", "按英语句中位置区分 decide 和 decision", "inflect", "decide/make a decision", "直接表达/使用名词", "一个动词说明决定/需要用 make 搭配名词", "decide 是动词，decision 是名词，常见表达是 make a decision。"],
    [68, "english.fltrp-seven-upper-distinct-self-referent", "用英语代词条目复核 themselves 指回的复数对象", "group", "两个女孩做/一个女孩做", "themselves 回指两个女孩，herself 回指一位女孩。其他在场的人没有参与制作。"],
    [69, "english.fltrp-seven-upper-distinct-stop-purpose", "比较英语 stop doing 和 stop to do 所指的动作", "inflect", "singing/to sing", "停止歌唱/停下来唱", "原先就在唱歌/原来在走路，现在要唱歌", "stop doing 停止当前活动。stop to do 停下原来的事，去做另一件事。"],
    [70, "english.fltrp-seven-upper-distinct-sudden-idea", "按英语主语判断 hit 指碰撞还是突然想到", "contrast", "sport+door/clock+shock", "门前踢球/抬头看钟", "球真的撞到了门/突然意识到自己迟到", "hit 可以指撞上物品，It hit me that 则引出忽然想到的事情。"],
    [71, "english.fltrp-seven-upper-distinct-symbol-versus-wait", "根据后接成分区分英语 stand for 和 stand by", "label", "star/people", "标记的含义是希望/我支持朋友", "解释一个象征符号/朋友遇到困难，我留下来支持他", "stand for 表示代表，stand by sb 表示支持某人。"],
    [72, "english.fltrp-seven-upper-distinct-travel-through", "区分英语 through 表示穿过空间和经历过程", "label", "road/clock", "穿过隧道/度过困难的一年", "从入口走到出口/从年初走到年末", "through 可以沿着空间理解，也可以沿着时间理解。"],
    [73, "english.fltrp-wusi-eight-upper-distinct-celebration-terms", "从英文节日场景辨认表演者、演出场地和装饰物", "collection", "people/stage/lantern", "演员已经就位/表演空间很大/节日挂起红灯笼", "关注跳舞的人/关注舞台/关注装饰", "dancers 是表演者，stage 是场地，lanterns 是装饰物。"],
    [74, "english.fltrp-wusi-eight-upper-distinct-channel-clue", "用英语区分口头转述、书面翻译与发布消息", "screen", "chat/email/screen", "传话/译成英语/发送到网上", "把口头消息告诉同伴/改变书面内容的语言/在网站上公布消息", "tell 引出传达的内容，translate 说明翻译，post 说明公开发布。"],
    [75, "english.fltrp-wusi-eight-upper-distinct-communication-partner", "为英语交际动词补上合适的对象和内容", "frame", "Tell/Say", "先指听者/先说内容", "紧接 Mia/先接 hello，再引出听者", "tell sb sth 先交代告诉谁，say sth to sb 先交代说什么。"],
    [76, "english.fltrp-wusi-eight-upper-distinct-gradual-change", "区分英语 day by day 的逐渐变化与单日事件", "week", "练习得分", "甲表/1/2/3/4/5/6/7", "乙表/1/1/1/1/6/1/1", "day by day 适用于连续几天都有进步的记录，on Friday 指明某一天。"],
    [77, "english.fltrp-wusi-eight-upper-distinct-how-or-more", "在英语科技说明中区分 this way 与 what’s more 的段落作用", "bridge", "This way/What’s more", "由做法推出/再说优点", "说明这样做有什么后果/在前一个好处上追加信息", "This way 回指做法。What’s more 在此补充另一项优点。"],
    [78, "english.fltrp-wusi-eight-upper-distinct-idiom-use", "从英语习语学习建议中提取真实语境和练习方法", "label", "book/chat", "先读完整故事/把短语放进新对话", "从上下文找含义/看能否迁移使用", "先读整段获得语境，再尝试用在其他对话中。"],
    [79, "english.fltrp-wusi-eight-upper-distinct-question-link", "辨认英语 question 和 answer 引出话题时的介词搭配", "bridge", "about/to", "问题话题/答案归属", "rain 是话题/question 是答案对应的问题", "a question about rain 是关于雨的问题，the answer to 是对某个问题的答案。"],
    [80, "english.fltrp-wusi-eight-upper-distinct-revealed-truth", "用英语 it turned out 引出故事后来揭晓的事实", "memory", "animal/fox", "只见身影/靠近看清", "以为是一只猫/尖鼻子大尾巴，原来是狐狸", "I thought 表达原来的看法，turned out to be 说明后来真正发现的结果。"],
    [81, "english.fltrp-wusi-nine-distinct-adjust-words", "在英语生活变化情境中区分安顿、报名和婉拒", "label", "home/note/email", "搬入新家/报名参加/回信婉拒", "习惯新的住所/把名字加入名单/这次不能接受邀请", "settle into 表示逐渐适应，sign up for 表示报名，turn down 表示拒绝。"],
    [82, "english.fltrp-wusi-nine-distinct-booking-steps", "按英语旅行准备顺序填入预订、出发点与到达后的活动", "sequence", "home/rail/hill", "提前安排/火车站/古镇游览", "出发前先把房间定好/车站是旅程起点/到达后探索古镇", "book 表示预订，leave from 指出出发点，explore 表示探索。"],
    [83, "english.fltrp-wusi-nine-distinct-class-method", "从英文课程描述区分小组讨论、角色扮演与观察活动", "collection", "chat/people/sun", "说出不同观点/分配角色表演/记录影子的移动", "需要小组成员讨论/需要扮演故事人物/需要连续观察现象", "discuss 讨论问题，act out 演出来，watch 观察过程。"],
    [84, "english.fltrp-wusi-nine-distinct-inspired-action", "在英语励志句里核对 inspire 的影响对象与后续行动", "memory", "chat/pencil", "老师的鼓励/我们动笔", "先介绍谁影响了我们/再补充受到鼓舞后开始做什么", "inspire sb 说明影响对象。后面加 to write 还能交代行动。"],
    [85, "english.fltrp-wusi-nine-distinct-opposite-habits", "按英文动词搭配构成习惯相反的人物组合", "week", "当天做过几次", "晨读/0/0/1/1/1/1/1", "拖延/3/3/2/1/0/0/0", "form 描述习惯逐渐建立，break 描述旧习惯逐渐停止。这一周只显示变化方向。"],
    [86, "english.fltrp-wusi-nine-distinct-role-part", "用英语 play a part in 说明多方对共同成果的贡献", "label", "pencil/people", "一人画设计图/大家一起搭建", "Jo 参与设计/全组共同参与建造", "play a part in 说明参与某项工作，前后分别找参与者和贡献内容。"],
    [87, "english.fltrp-wusi-nine-distinct-storm-idiom", "根据英文标题语境读懂 take…by storm 的流行含义", "screen", "trophy/storm", "新演出迅速走红/气象报道", "几乎全城都在谈论这场演出/大风和雨影响了城市", "take ... by storm 是大受欢迎，storm 作主语配 hit 可以说真实风暴。"],
    [88, "english.fltrp-wusi-nine-distinct-travel-collocate", "按英语旅行场景核对预订、出发和抵达的搭配", "sequence", "note/clock/museum", "确认机票/六点启程/目的地", "先在网上订好航班/六点真正动身/最后抵达伦敦", "book 表示订票，set off 表示开始旅程。城市前常说 arrive in。"],
    [89, "english.fltrp-wusi-seven-lower-distinct-injury-place", "用英文场景线索区别动作、身体部位和发生地点", "label", "hand/hand/sport", "老师发出指令/说手洗干净了/交代相遇地点", "句首动作词/手这个身体部位/课间活动的操场", "Raise 要求做动作。hand 指手，playground 说明地点。"],
    [90, "english.fltrp-wusi-seven-lower-distinct-not-at-all", "在英文感受和评价里区分 not at all 与程度较轻的说法", "degrees", "遇到的困难", "完全没有/有一点", "0/1/1/1", "全程很顺利/一个词要查字典/一道题要提示/有两处小困难", "not ... at all 把程度降到零，a little 保留少量。"],
    [91, "english.fltrp-wusi-seven-lower-distinct-recipe-verb", "在英语食谱中按动作目标选择烹饪动词", "sequence", "orange/bowl/juice", "去掉外皮/食材进碗/饮料入杯", "先把橙子的皮去掉/搅动原料使它们均匀/让果汁流进杯子", "peel 针对外皮，mix 让原料混合，pour 让液体转移。"],
    [92, "english.fltrp-wusi-seven-lower-distinct-tech-vocabulary", "根据英语手机用语区分设备、软件与消息的动作搭配", "sequence", "battery/screen/email", "补充电量/进入软件/信息送出", "手机接上电源/手指点开应用图标/消息离开发件箱", "charge 的对象是设备，open 的对象是应用，send 的对象是消息。"],
    [93, "english.fltrp-wusi-seven-lower-distinct-transfer-direction", "在英语数字活动中分清保存、下载与上传的方向", "direction", "screen:本机/page:网站", "文件/文件/文件", "0本地保留/<取回副本/>提交副本", "修改留在本机/文件从网站到设备/文件从设备到网站", "save 保存本地修改。download 和 upload 的方向以本机为参照。"],
    [94, "english.fltrp-wusi-seven-upper-distinct-challenge-try", "区分英文注释中向别人提出挑战和接受尝试", "direction", "我/Ben", "挑战/接受", ">发起/<回应", "我发起比赛邀请/他回应我的挑战", "challenge sb to 后面接挑战内容，take up the challenge 指接受挑战。"],
    [95, "english.fltrp-wusi-seven-upper-distinct-covered-short", "区分英文行程注释中覆盖状态和物资短缺", "screen", "snow/bowl", "路上有积雪/食物不够了", "雪覆盖了路面/物资的量已经不足", "covered with 描写覆盖状态，short of 表示缺少。"],
    [96, "english.fltrp-wusi-seven-upper-distinct-money-perspective", "按英语对话的借出方和借入方选用 lend 或 borrow", "direction", "我/你", "我的尺/你的尺", ">我有尺/<你有尺", "我把自己的尺给你暂用/我想暂时用你的尺", "说话者把东西借出去用 lend，从别人那里借来用 borrow。"],
    [97, "english.fltrp-wusi-seven-upper-distinct-past-in-progress", "按英文叙述中的过去时刻选择 was 或 were 和进行中的动作", "inflect", "was/were", "一人书写/多人歌唱", "She 是第三人称单数/They 是复数主语", "过去进行时用 was 或 were 加现在分词。先看主语的单复数。"],
    [98, "english.fltrp-wusi-seven-upper-distinct-repeated-actions", "读英文注释辨认接连发生与分别发生的动作", "queue"],
    [99, "english.fltrp-wusi-seven-upper-distinct-review-entertainment", "读英文节目短评区分连续节目和现场单次演出", "screen", "screen/people", "分多集观看/看了一场现场表演", "电视节目有连续剧集/和观众一起看舞台演出", "series 强调系列，live performance 表示现场演出。"],
    [100, "english.fltrp-wusi-seven-upper-distinct-show-verbs", "辨认英语观演复习中演员、观众和场馆所搭配的动词", "sequence", "people/heart/museum", "演员表演/观众回应/核对开场记录", "观众正在看演员演出/观众鼓掌表示赞赏/回顾场馆六点开放的记录", "performed 由演员完成，clapped 描写观众反应，opened 说明剧场的开放安排。"],
    [101, "english.fltrp-wusi-six-lower-distinct-cannot-help", "区分英语 can't help 后接动作和帮助别人的含义", "inflect", "laughing/him tidy up", "忍不住笑/帮忙整理", "不是有意为之/有人接受帮助", "can’t help 后接动名词表示忍不住。help him 后接动词原形表示帮他做。"],
    [102, "english.fltrp-wusi-six-lower-distinct-experience-count", "读英文假期注释区分一次经历与积累的经验", "collection", "trophy/book", "一次难忘的事/多年积累的能力", "谈某一次具体体验/概括教学经验", "一次经历用 an experience，经验作不可数名词。"],
    [103, "english.fltrp-wusi-six-lower-distinct-stripes-without", "依据英文动物外形注释区分 with 和 without", "tails"],
    [104, "english.fltrp-wusi-six-lower-distinct-time-linker", "从英文注释辨认 before long 与 long before 的时间差别", "bridge", "Before long/long before", "不久以后/早已认识", "很快发生的下一件事/在出行之前很久", "Before long 可放在句首，long before 后面可以说明参照事件。"],
    [105, "english.fltrp-wusi-six-lower-distinct-wear-or-put", "借英文服装注释区分穿着状态和穿上的动作", "coat"],
    [106, "english.fltrp-wusi-six-upper-distinct-afford", "用英文说明能否负担某项开销或抽出时间", "limit", "买自行车/抽出时间", "元/分钟", "100/12", "afford 连着价格，说明买不起。spare an hour 表示挤出一小时。"],
    [107, "english.fltrp-wusi-six-upper-distinct-collocations", "给英文日常动作选择常用搭配并放进作息表", "sequence", "meal/tooth/work", "早餐/刷牙/背包", "先吃早餐/早餐后清洁牙齿/最后背好书包", "First、Then、Finally 把三件事按顺序连起来。"],
    [108, "english.fltrp-wusi-six-upper-distinct-family-links", "核对英文家庭介绍中 have got 的缩写和含义", "cats"],
    [109, "english.fltrp-wusi-six-upper-distinct-on-way", "判断英文 on the way 后面是否需要加 to", "lane", "去上学/放学回去", "on the way to 后面接地点名词。home 作方向副词，前面省去 to。"],
    [110, "english.fltrp-wusi-six-upper-distinct-opposites", "在英文家庭传统介绍中用反义词表示相反感受", "contrast", "people+smile/road+sad", "相聚/分别", "见到家人令我开心/离开时感到难过", "happy 和 sad 表达相反感受。注意 to see 和 to leave 提供的场景。"],
    [111, "english.fltrp-wusi-six-upper-distinct-school-clues", "从英文课堂活动的解释推断所说的学科", "contrast", "plant+lens/museum+book", "温室/遗址", "观察植物生长/查找过去留下的记录", "在这里由研究对象判断学科。plants 对应 biology，the past 对应 history。"],
    [112, "english.fltrp-wusi-six-upper-distinct-sharing", "从英文 share 结构识别共同使用的物品和伙伴", "frame", "a desk/it with Mia", "说物品/说伙伴", "share 后先接物品/用 it 代桌子，再说明同伴", "share sth 说明共用的东西。share sth with sb 还说明了和谁共用。"],
    [113, "english.fltrp54-six-lower-host-at-home-and-on-air", "从场景辨认 host 指节目主持人还是待客的主人", "contrast", "screen+chat/home+door", "电视演播室/客人到家", "引出下一位嘉宾/带客人去看客房", "host 在节目里指主持人，在家中接待客人时指主人。"],
    [114, "english.frame-an-english-event-with-happen-in-or-hit-a-place", "用英语说明事情在哪里发生，或影响了哪个地方", "bridge", "happened in/hit", "发生地点/影响对象", "发生在某地/猛烈影响某地", "happen 在这里不直接带地点宾语，要用 in。hit 可以直接接地名。"],
    [115, "english.good-read-match-a-proverb-to-role-reversal-in-a-new-plot", "用情节里的角色互换挑出相符的英语谚语含义", "contrast", "chat+heart/work+shoe", "倾听同伴/试穿衣物", "从她的角度想一想/把鞋真的穿到脚上", "put yourself in her shoes 表示换位思考。put on her shoes 才是实际穿鞋。"],
    [116, "english.good-read-trace-the-direction-of-an-adaptation-credit", "用 base 和 based on 找出英语改编说明的来源方向", "frame", "is the basis for/is based on", "从故事讲/从电影讲", "把原作看作基础/把影片看作改编结果", "basis 是名词，based on 引出依据。调换主语后要保留原作到电影的方向。"],
    [117, "english.had-better-advise-to-prevent-a-near-term-problem", "用 had better 针对眼前后果提出建议", "contrast", "rain+umbrella/clock+bus", "窗外下雨/末班车将开", "出门需要带伞/不抓紧就要错过末班车", "You’d better 后接动词原形。把建议和眼下的风险对上。"],
    [118, "english.it-adjective-of-evaluates-person-for-evaluates-task", "区分 It is … of 与 for 在人物评价中的所指", "bridge", "of/for", "评价人/评价难度", "kind 在评人的品格/easy 在评事情的难度", "It is kind of you 说明你很友善。It is easy for you 说明这对你来说容易。"],
    [119, "english.jieli4-food-keep-an-unchanged-drink-with-its-new-temperature-word", "只改变饮品的温度标签时保留原来饮品", "temperature"],
    [120, "english.jieli4-now-report-an-action-with-i-or-we-as-the-answering-speaker", "对照回答者是一人还是一组选择 I am 或 We are", "group", "我发言/一起发言", "一人介绍自己用 I am，多人共同介绍自己用 We are。"],
    [121, "english.jieli4-vocab-choose-arrive-or-receive-for-get-from-the-words-after-it", "根据 get 后面的地点或物品辨认“到达”与“得到”", "contrast", "clock+museum/people+box", "早上八点/生日会", "到达学校/收到一件礼物", "get to 加地点表示到达。get 后面直接接 gift 表示得到。"],
    [122, "english.jieli4-vocab-choose-rice-potato-or-soup-from-a-dish-description", "用食物的说明区分 rice、potato 和 soup", "collection", "rice/potato/soup", "蒸熟的米粒/整颗的块茎/碗里的液体", "米饭按碗盛/土豆可以按个数/汤装在碗里", "rice 和 soup 可以按 a bowl of 计量，单个土豆说 a potato。"],
    [123, "english.jieli4-vocab-distinguish-a-destination-there-from-motion-away-from-it", "区分在那里（there）和离开某处（away）", "lane", "留在起点/离开起点", "standing 表示站着，walking away 说明正离开原处。"],
    [124, "english.jieli4-vocab-distinguish-climb-from-get-down-in-a-model-scene", "用贴在模型上的箭头区分 climb 与 get down", "ladder"],
    [125, "english.jieli4-vocab-distinguish-opening-something-from-already-using-it", "分清 open 说打开某物，use 说用它做事", "sequence", "box/toy", "打开箱盖/放入玩具", "先把盖子打开/再说明盒子有什么用途", "open 交代动作，use it for 后面指出用途。"],
    [126, "english.jieli4-vocab-distinguish-study-as-a-room-and-name-the-other-home-places", "据句中用途识别 study，并读出另外三个居家空间", "closeup", "book/kitchen/sleep", "书桌和书柜/锅和灶台/放着床铺", "这里能看书办公/这里可以做饭/这里用来睡觉", "study 在这里是书房，kitchen 是厨房，bedroom 是卧室。"],
    [127, "english.jieli4-vocab-distinguish-tell-as-an-action-and-story-as-the-content", "读 tell a story 时分清讲述动作和故事内容", "frame", "Tell a/A funny", "要求讲述/描述故事", "祈使句从动词开始/名词前加说明特点的词", "tell a story 表示讲故事，a funny story 整体是名词短语。"],
    [128, "english.jieli4-vocab-identify-an-aunt-or-uncle-from-the-family-relationship", "按家庭关系分清 aunt 和 uncle", "lineage"],
    [129, "english.jieli4-vocab-match-football-and-basketball-to-their-different-sport-scenes", "从明确的比赛线索辨别 football 与 basketball", "ballgame"],
    [130, "english.jieli4-vocab-match-gym-and-playground-to-indoor-and-outdoor-school-sport-settings", "从校图标牌分清 gym 与 playground", "bridge", "in/on", "室内活动/室外场地", "gym 当作空间/playground 当作活动场地", "例句用 in the gym 和 on the playground。其他语境中场地介词可能不同。"],
    [131, "english.jieli4-vocab-read-a-railway-a-mountain-and-drive-in-separate-map-roles", "按地图任务区分 railway、mountain 和 drive 的用法", "collection", "rail/hill/bus", "铁轨的方向/地形的高度/公路出行", "交通线路通向北方/山峰的海拔很高/开车可以到达", "railway 指铁路，mountain 指山，drive 表示驾驶。"],
    [132, "english.jieli4-vocab-read-careful-as-how-someone-works-and-deep-as-a-box-dimension", "从纸面线索分清 careful 描写做事、deep 描写深浅", "label", "lens/drop", "仔细检查每一步/离水面还有很长距离", "观察她做事的态度/观察水面到底部有多远", "careful 说明做事细心，deep 写出水有多深。"],
    [133, "english.jieli4-vocab-read-next-as-coming-immediately-after-in-a-sequence", "区分 next 表示接下来和 next to 表示紧邻", "bridge", "Next/next to", "下一步/紧邻", "句首衔接动作/在名词前表示位置", "Next 单独使用可以说明顺序。next to 后接参照物。"],
    [134, "english.jieli4-vocab-separate-a-drink-name-from-a-judgement-about-taste", "分清 drink 的饮品分类、coffee 的名称和 yummy 的评价", "collection", "juice/tea/smile", "选择饮品/个人偏爱的那一种/味道真不错", "先看菜单大类/我喜欢的是咖啡/喝了以后我很满意", "drink 在这里指饮品，coffee 是其中的一种，yummy 是评价。"],
    [135, "english.jieli5a-appendix-choose-between-finding-bringing-and-buying-from-the-action", "按行动证据区分 find、bring 与 buy", "sequence", "lens/work/tag", "桌子下面/带到这里/想付钱买", "先在桌下找到物品/请同伴把东西拿来/说出愿意购买的打算", "found 是找到了，bring 表示拿来，buy 表示花钱买。"],
    [136, "english.jieli5a-appendix-recover-the-food-preference-follow-up-behind-what-about-you", "从上一问恢复 What about you 的具体意思", "dialogue", "第一次见面/选绘画颜色", "How old are you?+先报年龄，再问对方/What colour do you like?+说喜欢的颜色，再反问", "=9/paint", "What about you? 省略了双方都知道的话题。要从上一句恢复真正的问题。"],
    [137, "english.jieli5a-appendix-select-helpful-or-funny-by-the-stated-effect", "按具体作用区分有帮助与好笑", "contrast", "map+road/book+smile", "借到地图/读到故事", "地图帮我找对了路/故事逗我笑了", "helpful 表示提供帮助，funny 说明内容引人发笑。"],
    [138, "english.jieli5a-appendix-separate-a-strength-from-a-fear-using-two-word-list-phrases", "区分擅长某事与害怕某事", "contrast", "swim+trophy/lake+sad", "完成比赛/不敢下水", "游泳是强项/靠近水就紧张", "good at 说明擅长，afraid of 说明害怕的对象。"],
    [139, "english.jieli5a-appendix-separate-roll-as-an-action-from-race-as-an-event", "区分活动名称 race 与物体动作 roll", "roll"],
    [140, "english.jieli5a-appendix-tell-a-food-group-from-the-fruit-subgroup-on-labels", "在展签中区分 food 大类与 fruit 小类", "collection", "meal/apple", "准备一餐/水果分类", "问需要准备哪一大类东西/只看食物中的水果", "food 范围较大。fruit 在这句话里是其中一种。"],
    [141, "english.jieli5a-appendix-tell-sure-as-agreement-from-sure-as-certainty", "从回合位置区分 sure 表同意或确定", "frame", "Sure/I am sure", "答应帮忙/表达确信", "简短回应请求/后面接自己确定的内容", "Sure 可独立作肯定回应。I am sure 后面说明确信的事情。"],
    [142, "english.jieli5a-jobs-distinguish-a-family-identity-answer-from-a-job-answer", "区分 Who 问人物身份与 What does … do 问职业", "frame", "Who/What", "询问身份/询问工作", "回答可以是姓名或关系/回答应是职业", "Who is that woman? 问人物身份。What does she do? 在这里问职业。"],
    [143, "english.jieli5a-subject-use-a-timetable-label-to-identify-what-class-was-meant", "按课程活动线索准确匹配 Art、Computer 与 P.E. 等科目名", "collection", "paint/screen/run", "调色画画/用键盘打字/在跑道跑步", "能用到颜料和画笔/能用到电脑/身体在运动", "用动作找课程。paint 对应 Art，type 对应 Computer class，run 对应 PE。"],
    [144, "english.jieli5a-weekend-pick-go-swimming-or-go-to-the-cinema-from-the-purpose", "区分 go swimming 的活动与 go to the cinema 的目的地", "frame", "swimming/to the cinema", "去游泳/去影院", "go 后接运动的动名词/去某个场所要指出目的地", "go swimming 用动名词表示活动。go to 后跟地点。"],
    [145, "english.jieli5b-combined-about-again-and-also-in-a-project-note", "用 about 标话题，again 标重做，also 标追加项目", "dialogue", "开始介绍/没成功/补充爱好", "What shall we talk about?+选动物园这个话题/I missed it!+鼓励再试一次/You like swimming, right?+另外还喜欢滑冰", "bear/sport/snow", "about 后接话题，again 说明重复，also 增加一项信息。"],
    [146, "english.jieli5b-combined-angry-bored-and-bad-in-separate-description-fields", "区分 angry、bored 两种感受及 bad 对事物的评价", "mood", "angry/bored/sad", "小男孩皱眉/她觉得没意思/评价坏消息", "关注男孩生气的样子/关注女孩觉得乏味/关注消息本身", "angry 和 bored 在这里描写人，bad 修饰 news。"],
    [147, "english.jieli5b-combined-animal-bamboo-and-bear-in-a-label-key", "在展签区分 animal 大类、bear 动物名称和 bamboo 植物名称", "collection", "animal/bear/bamboo", "把熊归入一类/说出具体动物/植物观察", "熊属于动物/眼前这一只是熊/细杆上有竹节", "animal 表示类别，bear 是一种动物，bamboo 是植物。"],
    [148, "english.jieli5b-combined-art-and-chinese-as-distinct-classes", "用 art 与 Chinese 分开标美术课和中文课", "frame", "It’s time for/We have", "课程要开始/今天的日程", "现在到了该上课的时间/说明今天有这门课", "It’s time for 后接当前活动。We have ... today 说明当天有课，未必现在开始。"],
    [149, "english.jieli5b-combined-back-by-and-bring-through-an-object-handover", "用 back 写返回，用 by 写旁边，用 bring 写带到说话处", "label", "run/tree/book", "需要返回/在树边等/把书拿来", "动作的方向是往回/参照物是树/书需要朝说话人移动", "back 是返回，by the tree 说明位置，bring ... here 表达带过来。"],
    [150, "english.jieli5b-combined-build-buy-and-clever-in-a-team-record", "分清 build 制作、buy 购买及 clever 描写的巧思", "dialogue", "自己动手/商店购买/评价想法", "How can I make one?+动手做模型/It is on sale.+建议直接购买/What do you think of my plan?+赞赏好主意", "box/store/star", "build 强调动手搭建，buy 指购买，clever 是对想法的评价。"],
    [151, "english.jieli5b-combined-camp-and-chess-on-two-activity-cards", "辨 camp 的野营用法及 chess 的棋类名称", "collection", "tent/chess", "湖边的帐篷/方格棋盘", "夜间在野外宿营/两人坐下来下棋", "camp by the lake 表示在湖边野营，play chess 是下国际象棋。"],
    [152, "english.jieli5b-combined-early-and-email-in-a-message-delivery", "用 email 区分邮件形式，用 early 说明提早发生", "contrast", "screen+email/clock+home", "发信记录/到达记录", "电子邮件已发出/在约定时间以前到达", "email 指电子邮件，early 在此修饰 arrived，说明到得早。"],
    [153, "english.jieli5b-combined-horse-house-and-heavy-in-a-cartoon-inventory", "区分 horse、house，并用 heavy 标纸面搬运单中的重量", "closeup", "horse/home/box", "牵着马前进/从外面进入家中/搬箱子很费力", "对象是动物/目的地是房屋/谈物品的重量", "horse 和 house 只差一个字母，heavy 说明很重。"],
    [154, "english.jieli5b-combined-lunch-and-noodle-in-a-menu-card", "用 lunch 问中午吃饭安排，用 noodle 识别面条", "label", "clock/noodles", "中午快到了/菜单上的主食", "想知道午餐吃什么/回答是一碗面条", "What’s for lunch? 在问吃什么。a bowl of 说明分量。"],
    [155, "english.jieli5b-combined-maths-and-music-in-a-timetable-correction", "用 maths 和 music 对照数学与音乐课的实际任务", "collection", "=3+4/microphone", "列出加法/合唱排练", "任务是把两个数相加/任务是唱歌", "add numbers 对应 maths，sing 对应 music class。"],
    [156, "english.jieli5b-combined-merry-christmas-and-wonderful-in-reply", "用 Merry Christmas 问候，用 wonderful 描写体验", "mood", "party/smile", "节日见面/回顾表演", "圣诞节送上问候/说刚才的体验很棒", "Merry Christmas 是固定问候，wonderful 用来评价。"],
    [157, "english.jieli5b-combined-people-policeman-party-and-ready-in-a-report", "在班级活动记录区分 people、policeman、party 与 ready", "collection", "people/police/party/star", "许多人/一位警察/庆祝活动/一切就绪", "描述人们在一起/辨认一个人的职业/指明这是什么活动/大家准备好了", "people 是人们，policeman 指一名男警察，party 是聚会，ready 表示已准备好。"],
    [158, "english.jieli5b-combined-piano-song-and-science-on-an-open-day-card", "区分 piano 乐器、song 曲目和 science 学科", "collection", "piano/microphone/plant", "能弹奏的乐器/听过的歌曲/学校里的学科", "黑白琴键用来弹奏/认出熟悉的曲目/记录植物生长是科学任务", "piano 是乐器，song 是歌曲，science 是一门课程。"],
    [159, "english.jieli5b-combined-play-games-and-play-sports-on-activity-cards", "按纸牌文字游戏和体育项目区别 play games 与 play sports", "collection", "cards/sport", "轮流出牌/放学后活动身体", "坐在桌旁玩纸牌/到球场锻炼", "两句都能用 play，后面接 card games 或 sports 来说明活动。"],
    [160, "english.jieli5b-combined-strong-toy-and-take-in-a-paper-return-log", "用 strong 写强度的题设证据，用 toy 写玩具并用 take 写带走方向", "frame", "The wind is strong/A toy/Take it away", "天气报道/物品标签/行动要求", "用形容词说明情况/用名词给物品命名/动词开头请人行动", "strong 描写风力，toy 是玩具，take ... away 表示拿走。"],
    [161, "english.jieli5b-combined-teach-think-and-try-in-a-feedback-log", "用 teach 写教会方式，用 think 写看法，用 try 写尝试", "sequence", "people/chat/star", "示范舞步/谈谈看法/亲自尝试", "教 Jo 一个新舞步/说出自己觉得有趣/现在轮到我试一试", "teach sb to do 是教人做事，think 引出看法，try 表示尝试。"],
    [162, "english.jieli5b-combined-visit-weekend-and-year-in-an-invitation-record", "用 visit 写访问，按 weekend 与 year 两种尺度登记", "frame", "We visit friends/This weekend/Next year", "做什么/本周末/明年", "有主语和动作/和周有关/和年有关", "先分辨完整活动和时间标签，再比较 this 与 next 的时间范围。"],
    [163, "english.jieli5b-combined-word-and-window-on-a-word-card", "把 word 作为文字条目标记，把 window 接到真实位置", "closeup", "note/window", "纸上的单词/窗户旁边", "要求在这里动笔/要求站到指定地点", "write 交代书写，stand by 指站在某物旁边。"],
    [164, "english.jieli5b-combined-worry-and-be-afraid-of-in-a-speakers-report", "按叙述分辨 worry about 的担心与 be afraid of 害怕", "mood", "sad/night", "朋友还没到/四周没有光", "我为朋友担心/我害怕黑暗", "worry about 指心里的担忧，afraid of 指明害怕的对象。"],
    [165, "english.jieli5b-direct-film-and-bookshop-as-a-media-item-and-a-place", "区别 film 是观看的作品，bookshop 是买书的地方", "collection", "screen/book", "在放映厅观看/到售书处选书", "银幕上有影片/目的地是书店", "film 是观看内容，bookshop 是买书的地方。"],
    [166, "english.jieli5b-direct-hamburger-roast-duck-and-the-great-wall", "区分 hamburger、Beijing Roast Duck 菜名和 the Great Wall 地标名", "collection", "burger/duckdish/wall", "夹馅面包/北京特色菜/著名建筑", "两片面包夹着馅料/烤制的鸭肉/绵延在山间的城墙", "hamburger 是食物，Beijing roast duck 是菜名，the Great Wall 是地标名称。"],
    [167, "english.jieli5b-direct-holiday-trip-and-have-a-good-time-as-three-fields", "分别用 holiday、trip 与 have a good time 写时段、出游和体验", "sequence", "clock/bus/smile", "假期将至/短途出发/回来回想", "放假日快到了/进行了一次短途旅行/回想起旅途很愉快", "holiday 是假期，trip 指一次出行，have a good time 评价经历。"],
    [168, "english.jieli5b-direct-mountain-and-beautiful-in-a-travel-caption", "分清 mountain 的地点名词与 beautiful 的外观评价", "label", "hill/heart", "认出景物/表达赞美", "回答这是什么/评价景色怎么样", "mountain 说出景物名称，beautiful 表达观赏者的感受。"],
    [169, "english.jieli5b-direct-over-and-fence-in-a-paper-model-caption", "在纸模中分清 fence 所指的边栏及 over 的上方位置", "around"],
    [170, "english.jieli5b-direct-photo-and-hobby-for-a-student-display", "区分用来展示的 photo 和长期喜欢的 hobby", "label", "photo/paint", "手里拿着照片/平时爱画画", "给对方看这张照片/说出经常做的爱好", "Here is 介绍眼前物品。Drawing 作主语表示画画这项活动。"],
    [171, "english.jieli5b-direct-picnic-as-an-outdoor-meal-and-pick-as-gathering-fruit", "分别用 picnic 表示野餐、pick 表示摘取水果", "collection", "meal/apple", "草地上铺好餐布/树上果实成熟", "邀请同伴一起野餐/邀请同伴一起摘果子", "have a picnic 和 pick some fruit 是两个不同的邀请内容。"],
    [172, "english.jieli5b-direct-yesterday-and-last-in-dated-and-final-position-uses", "通过列表和明确日历区分 yesterday、last 的两种位置", "calendar"],
    [173, "english.jieli5b-lex-check-close-closet-and-clothes-by-the-role-in-the-sentence", "用动词位置与实物含义辨 close、closet 和 clothes", "label", "door/closet/clothes", "房门还敞着/衣橱关着/衣物散开了", "想把门关上/想把衣橱打开/想把衣服叠好", "先找要改变的物品，再说 close、open 或 fold。"],
    [174, "english.jieli5b-lex-choose-by-the-way-or-on-the-way-home-from-the-function-of-the-sentence", "用上下文区分 by the way 与 on the way home", "bridge", "By the way/on the way", "插入新话题/路上相遇", "谈话中顺便问候/往家走的途中", "by the way 用于转移话题。on the way home 表示在回家路上。"],
    [175, "english.jieli5b-lex-choose-learn-for-gaining-a-skill-and-know-for-information-already-held", "用 learn 表示正在获得知识，用 know 表示已经知道", "frame", "I’m learning to/I know how to", "学游泳/已经会游", "还在学习过程中/掌握了方法", "learning to 做某事说明仍在学，know how to 指已经知道怎么做。"],
    [176, "english.jieli5b-lex-distinguish-pe-as-a-subject-from-a-sport-entered-on-an-interest-card", "把 PE 课程名与兴趣卡上的 sport 区分开", "label", "clock/sport", "课表上的十点/自己喜欢的活动", "按时间说明体育课开始/说最喜欢网球", "PE 是体育课程名称。tennis 是一项具体的运动。"],
    [177, "english.jieli5b-lex-label-a-photo-that-shows-snow-without-counting-it-as-a-snowman", "区分照片里的 snow 和能够计数的 snowman", "snow"],
    [178, "english.jieli5b-lex-separate-a-printed-sign-from-the-rule-it-communicates", "用 sign 指标牌，用 rule 指标牌传达的规定", "frame", "a sign/The rule", "看到的物品/要遵守的事", "墙上出现的实体/标牌写的行为要求", "sign 是标识，rule 是它传达的规定。"],
    [179, "english.jieli5b-lex-separate-find-as-an-outcome-from-feel-as-a-persons-reaction", "按写作对象分清 find 的发现结果和 feel 的感受", "memory", "key/smile", "发现物品/事后感受", "找到了原来丢失的钥匙/找到以后很开心", "found 指发生了什么，feel 后接形容词说明现在感觉如何。"],
    [180, "english.jieli5b-lex-separate-take-a-trip-from-take-a-physical-item-away", "用宾语区别 take a trip 与 take ... away", "label", "bus/toy", "背包出发/收走玩具", "计划外出旅行/想让玩具离开桌面", "take a trip 指旅行。take ... away 表示把东西拿走。"],
    [181, "english.jieli5b-lex-tell-a-letter-greeting-from-the-exclamation-oh-dear", "用位置与标点区分 Dear 称呼和 Oh dear 感叹", "frame", "Dear/Oh dear", "写信开头/发现迟到", "接收信人姓名/单独感叹", "Dear 加姓名用于称呼。Oh dear! 独立表达惊讶、担心或懊恼。"],
    [182, "english.jieli5b-lex-use-call-for-reaching-someone-and-talk-for-the-content-exchange", "把 call 和 talk 放回联系与交谈两个场景", "direction", "我/你", "来电/说话+回应", "<请你来电/=一起讨论", "你向我拨电话/双方交换旅行意见", "call me 指打电话联系我。talk about 后接双方谈论的内容。"],
    [183, "english.jieli5b-lex-use-station-for-a-place-and-by-bus-for-a-transport-field", "在会合卡中区分 station 和 by bus 的信息用途", "collection", "rail/bus", "地图上的会合点/出行工具", "大家在车站碰头/我乘公共汽车出发", "at the station 说明地点。by bus 说明交通方式。"],
    [184, "english.jieli5b-review-match-a-verb-and-object-with-the-action-recorded-on-a-card", "按具体动作证据选择动词和受事组合", "closeup", "clothes/broom/window", "整理衣物/清理地板/让空气流通", "把衣物折叠整齐/扫去地上的灰尘/打开窗户", "fold 对应 clothes，sweep 对应 floor，open 对应 window。"],
    [185, "english.jieli6b-look-p29", "分清手持物与穿戴物的动词", "inflect", "holding/wearing", "手里拿着/头上戴着", "物品由手拿着/物品穿戴在身上", "holding 强调手持，wearing 表示穿着或戴着的状态。"],
    [186, "english.jieli6b-sense-p61", "用单元语境辨认 row 的动作含义", "contrast", "lake+boat/people+people", "湖上活动/集合队形", "需要划船移动/大家站成一排", "Row 开头是动词，指划船。in a row 描述排成一行。"],
    [187, "english.jieli6b-sound-p6", "比较 ch 和 sh 的起始音", "cluster", "~ch~eese/~sh~eep", "先阻住再放开气流，起音为 tʃ/让气流持续通过，起音为 ʃ", "注意 ch 和 sh 的起始音，别只听后面的长元音。"],
    [188, "english.jieli6b-tool-p9", "用 with 交代画图所用工具", "bridge", "a tree/with a pencil", "画面内容/绘画工具", "动词直接接所画对象/工具前加介词", "draw a tree 画的是树。draw with a pencil 用铅笔画。"],
    [189, "english.keep-the-place-and-the-object-apart-in-an-english-warning", "分清英语提醒里指物的 it 和指地点的 there", "lane", "带书过来/留在远端", "it 代替要拿来的物品，there 指离说话人较远的位置。"],
    [190, "english.kepu8-lower-agree-on-shared-plan", "从 agree on 识别共同确定的方案", "bridge", "on/with", "共同定时间/支持同伴", "a date 是共同选定的内容/Mia 是持有看法的人", "agree on 引出共同确定的事项，agree with 可以引出认同的那个人。"],
    [191, "english.kepu8-lower-bread-roll-or-motion", "从词性识别 roll 指面包还是滚动", "roll"],
    [192, "english.kepu8-lower-compound-rainstorm", "从 rainstorm 的构词推断天气词义", "morph", "~rain~storm/~rain~", "rain 和 storm 合成了一个表示暴风雨的词/light 和 rain 分写，由形容词说明雨势", "合起来读，看看雨势的强弱由哪部分提供。"],
    [193, "english.kepu8-lower-context-run-business", "从店铺语境判断 run 的管理义", "label", "store/run", "店主的工作/运动员的动作", "负责店铺的经营/沿着街道向前跑", "run a shop 是经营，run down the street 才是跑步。"],
    [194, "english.kepu8-lower-exclamation-verb-degree", "分清 how 感叹的程度与 what 引出的名词", "frame", "How/What", "突出聪明/突出女孩", "clever 后面直接接主语 she/a clever girl 是名词短语", "How 加形容词，再接主语和动词。What 引出含形容词的名词短语。"],
    [195, "english.kepu8-lower-hardly-frequency", "用频率线索理解 hardly 的近否定含义", "week", "来访次数", "第一周/1/0/1/1/1/1/1", "第二周/0/0/0/0/1/0/0", "假设这两周分别反映两人的日常习惯。often 表示经常，hardly ever 表示几乎从不。"],
    [196, "english.kepu8-lower-in-the-eyes-of", "从 in the eyes of 判断评价归属", "label", "school/people", "老师的评语/朋友的评价", "老师说他细心/朋友们说他有趣", "in the eyes of 先说明从谁的角度评价，不能把两条评语的来源调换。"],
    [197, "english.kepu8-lower-lap-vs-laptop", "分辨 lap 和 laptop 的指称对象", "morph", "~lap~/~lap~top", "lap 指坐下时膝盖上方放东西的地方/laptop 是完整的复合词，指便携电脑", "用 sat on 和 closed 观察动作如何限制词义。"],
    [198, "english.kepu8-lower-poet-versus-playwright", "依作品类别区分 poet 和 playwright", "inflect", "poet/playwright", "创作诗歌/创作戏剧", "作品是 poem/作品是 play", "先把作品词圈出来，poet 是诗人，playwright 是剧作家。"],
    [199, "english.kepu8-lower-pound-money-or-mass", "用单位搭配区分 pound 的货币义与重量义", "scale"],
    [200, "english.kepu8-lower-pour-in-weather", "用天气主语识别 pour 的雨势义", "flow"],
    [201, "english.kepu8-lower-search-location-versus-object", "分清 search 的搜寻范围与目标", "bridge", "the garden/for a key", "搜查范围/搜寻目标", "哪里被搜查/寻找的物品是什么", "search a place 说明搜查的范围，search for a thing 说明要找的东西。"],
    [202, "english.kepu8-lower-select-online-services-by-action", "用动作线索区分英语中的搜索与下载", "direction", "screen:设备/map:网站", "查询/地图", ">发出检索/<取得文件", "设备发出检索请求/地图文件送回本地", "search for 描述查找目标的过程，download 表示取得文件。"],
    [203, "english.kepu8-lower-state-context-senses", "根据上下文选择 state 的地区义和状态义", "collection", "map/ride", "驾车穿越一片地区/自行车年久失修", "地图上标出一个州/车辆状况不好", "state 可以指行政区，也可以指所处的状态。"],
    [204, "english.kepu8-lower-take-notes-versus-by-heart", "区分记笔记和背熟内容的英语短语", "label", "note/book", "课堂记录/背熟诗歌", "动笔摘下要点/可以不看文字说出来", "take notes 是做笔记，learn ... by heart 指熟记。"],
    [205, "english.kepu8-lower-translate-versus-translation", "分辨 translate 的动作与 translation 的成果", "inflect", "translate/translation", "请求翻译/查看成果", "Please 后接动作原形/my 后面接名词", "translate 是动词，translation 是名词，在这里指已经译好的文字。"],
    [206, "english.kepu8-lower-weigh-and-ton", "在英语重量说明里区分 weigh 和 ton", "scale"],
    [207, "english.ljpep-eight-upper-distinct-team-idiom", "从英语团队故事的后果理解 let someone down 的含义", "contrast", "people+heart/hand+box", "团队比赛/搬送物品", "答应不让同伴失望/需要沿绳子把东西放低", "let sb down 表示使人失望。let the rope down 写的是向下放绳子。"],
    [208, "english.lujiao-pep-wusi-nine-whole-distinct-borrow", "在英文戏剧情境中分清借用和赠予", "direction", "我/她", "帽子/帽子", "<演出时借用/>赠送", "帽子暂时到我这里/帽子交给她长期留用", "borrow 表示暂借，需要归还。give ... to keep 表示把东西送给对方。"],
    [209, "english.match-regional-english-sign-labels-to-the-same-facility", "按公共场所读懂厕所和洗手间的英美英语标识", "label", "=UK/=US", "英国路牌/美国路牌", "英国车站的常见用词/美国车站的常见用词", "两种说法都能指公共卫生间。这里比较常见用法，具体场所也会采用别的标识。"],
    [210, "english.pep-five-upper-original-food-and-drink", "按吃和喝区分餐单项目", "collection", "bread/juice", "面包/果汁", "需要咀嚼的食物/用杯子盛的饮料", "eat 和 drink 需要根据食物或饮品来选。"],
    [211, "english.pep-five-upper-original-from-and-make", "用 from 和 make 分别回答食材来处与用途", "label", "tree/kitchen", "苹果来自哪里/苹果要做什么", "果子是在农场里摘的/打算把它们做成果派", "from 表示来源，use ... to make 表示用途。"],
    [212, "english.pep-five-upper-original-scope-of-less", "区分少一些与完全不做", "degrees", "今天看电视的时长", "完全没有/比原来少", "1/0/0/0", "今天没看/十分钟/二十分钟/半小时", "原来每天看一小时。用 at all 强调今天完全没看，less 只说明比以前少。"],
    [213, "english.pep-four-lower-original-time-for-or-to", "区分 time for 后的活动名和 time to 后的动作", "bridge", "for/to", "午餐时间/该吃饭了", "lunch 是活动名称/eat 是动词原形", "time for 后接名词，time to 后接动词原形。"],
    [214, "english.pep-four-upper-original-care-object", "读懂 look after 后面写的是谁", "label", "people/animal", "家里的小弟弟/家里的幼猫", "需要照看家人/需要照顾宠物", "两句都用 look after。通过后面的名词辨认照顾的对象。"],
    [215, "english.pep-four-upper-original-short-meaning", "看 short 修饰的是个子还是头发", "height"],
    [216, "english.pep-seven-lower-distinct-times-contrast", "读英语频率词条时区分两次和两倍", "twice"],
    [217, "english.pep-seven-lower-distinct-too-much", "在英语字母词表中按名词类别区分 too much 和 too many", "excess"],
    [218, "english.pep-seven-lower-distinct-trip-verbs", "借英语参观词条区分到达、参观和记录三个动作", "sequence", "home/museum/note", "村口/展厅/笔记本", "先抵达村子/接着参观博物馆/记下最重要的事实", "reach 加地点，visit 加参观对象，record 加要留下的信息。"],
    [219, "english.pep-seven-lower-distinct-weather-idiom", "结合上下文区分英语天气习语和实况", "mood", "cold/rain", "说自己的感受/记录天气", "我今天不舒服/今天外面下雨", "under the weather 是身体不舒服的习语。wet 说明实际天气潮湿多雨。"],
    [220, "english.pep-seven-lower-distinct-work-links", "看英语词表中的介词和副词辨别 work on、work out", "bridge", "working on/worked out", "还在求解/得到结果", "正在做，还不知道结局/已经算出答案", "work on 表示致力于某事，work out 在这里强调解决了问题。"],
    [221, "english.pep-seven-upper-distinct-day-phrase", "结合英语短语范围区分周末与日常惯例", "week", "活动次数", "看望奶奶/0/0/0/0/0/1/1", "阅读/1/1/1/1/1/1/1", "周末集中出现用 at weekends。每天都有记录时用 every day。"],
    [222, "english.pep-seven-upper-distinct-house-work", "按英语语境区分 homework 和 housework", "collection", "book/broom", "学习任务/整理房间", "要完成老师布置的练习/要帮家里做清洁", "homework 表示家庭作业，housework 表示家务。"],
    [223, "english.pep-seven-upper-distinct-like-similar", "用英语词表里的介词搭配描述相似和差异", "bridge", "similar to/different from", "相似/不同", "两幅画有相同之处/和我的画比较差异", "similar 常和 to 连用。此处 different 后接 from 引出比较对象。"],
    [224, "english.pep-seven-upper-distinct-near-next", "识别以 next 开头的英语时间和位置短语", "bridge", "next/next to", "下周/坐在旁边", "week 是时间单位/me 是位置参照", "next week 表示下周。next to me 表示紧挨着我。"],
    [225, "english.pep-seven-upper-distinct-shared-space", "从英语校园设施词汇中区分场所和设备", "label", "door/screen", "走廊左边/书桌上方", "教室在左侧/桌上有投影设备", "classroom 是上课的空间，projector 是设备。"],
    [226, "english.pep-seven-upper-distinct-wish-actions", "从英文生日词条中挑出与动作对象相配的短语", "sequence", "cake/star/people", "烛光/心愿/一起庆祝", "点亮生日蜡烛/在心里许个愿/接下来一起唱生日歌", "动词短语分别是 light the candles、make a wish 和 sing a birthday song。"],
    [227, "english.pep-six-upper-original-gathering-together", "辨认表示共同参加活动的句子", "lane", "同行/单人", "with Jo 点明同行者，alone 表示独自一人。"],
    [228, "english.pep-starting-line-g2l-choose-a-weather-word-rather-than-an-object-label-for-a-symbol", "给天气符号配状态词，给用具配物品词", "label", "wind/umbrella", "观察天空/我带的物品", "外面刮风/手里有伞", "windy 形容天气，umbrella 是一件物品，前面用 an。"],
    [229, "english.pep-starting-line-g2l-distinguish-middle-temperature-labels-on-a-four-level-strip", "按冷热顺序分清 warm 和 cool", "temperature"],
    [230, "english.pep-starting-line-g2l-separate-a-lets-invitation-from-a-speakers-i-want-choice", "区分 Let’s 邀大家一起做和 I want to 说自己想做", "frame", "Let’s/I want to", "邀请同行/个人意愿", "和对方一起做/表达我想做的事", "Let’s 加动词原形发出共同做事的建议。I want to 说出个人愿望。"],
    [231, "english.pep-three-lower-distinct-eat-drink", "根据英文用餐动作区分吃的食物和喝的饮品", "frame", "Eat/Drink", "三明治/牛奶", "咀嚼食物/喝液体", "看宾语。吃三明治用 eat，喝牛奶用 drink。"],
    [232, "english.pep-three-lower-distinct-toy-names", "从英文玩具词卡区分拼写相近的ball和doll", "collection", "sport/doll", "地上一个球/怀里一个娃娃", "让球在地面上滚过来/请人拥抱娃娃", "roll the ball 是滚动球。give the doll a hug 表示抱娃娃。"],
    [233, "english.pep5b11-meaning-p19", "利用句中位置分辨 fall 的两种意义", "fall"],
    [234, "english.pep5b11-meaning-p76", "用例句核对词表里 fall 的义项", "fall"],
    [235, "english.pep5b11-sh-p26", "从短语中分开 ch 和 sh 两种起始音", "cluster", "~ch~air/~sh~oe", "起音 tʃ/起音 ʃ", "先只读词首，再接上其余部分。chair 的起音带短暂的阻塞，shoe 的起音可以延长。"],
    [236, "english.pep5b11-turns-p62", "共用活动中区分轮流和靠右通行", "queue"],
    [237, "english.pep7-clubs-read-even-as-emphasis-within-an-ability-list", "读出 even 在英语能力列表突出哪一项", "inflect", "sing/skate", "唱歌是惊喜/滑冰是惊喜", "前面说了会跳舞/前面说了会游泳", "even 后面是超出听者预期的那项能力，不能只看句子里的第一个动作。"],
    [238, "english.pep8-communicate-read-make-up-as-reconciling-after-a-disagreement", "结合是否带宾语和前文分歧判断 make up 的含义", "contrast", "pencil+book/angry+heart", "创作故事/争执过后", "一个新故事写在纸上/两个人重新做朋友", "make up a story 是编故事。argued 后接 made up 表示和好。"],
    [239, "english.read-a-fixed-phrase-as-one-vocabulary-entry", "把英语固定搭配和习语作为一个完整词条理解", "contrast", "note+smile/cake+meal", "完成测试/甜点时间", "试题做起来很轻松/确实吃掉一块蛋糕", "a piece of cake 在评价难度时是习语，在餐桌上也可以指实物。"],
    [240, "english.read-no-wonder-as-a-reaction-to-an-explained-result", "读出 It’s no wonder that 所评价的结果", "memory", "sport/trophy", "每天练习/最后获奖", "之前每个晚上都坚持训练/有前面的积累，获胜就不让人意外", "前一句提供原因，It’s no wonder that 引出在这种条件下合理的结果。"],
    [241, "english.read-warn-others-to-as-reported-advice-not-completed-action", "从 warn someone to do 识别获告知的人与建议动作", "memory", "people/road", "教练点名/放慢速度", "只说警告给了 Ben/进一步说出教练要求他做的事", "warn sb 指明受提醒的人，后面加 to slow down 才能看出行动。"],
    [242, "english.replace-a-story-paraphrase-with-an-idiom-that-preserves-emotional-polarity", "用故事里的英语习语替换普通短语并保留感情色彩", "degrees", "高兴程度", "略为开心/欣喜若狂", "1/1/0/0", "微微一笑/比预想好一点/惊喜得跳起来/激动得欢呼", "over the moon 是表达非常高兴的习语，a little pleased 的程度较弱。"],
    [243, "english.report-travel-mode-with-by-and-on-foot", "用 by 或 on foot 报告英语出行方式", "lane", "步行/乘车", "步行用 on foot，乘公共汽车用 by bus。"],
    [244, "english.sense-verbs-see-look-hear-listen-for-task", "根据观察任务选择 see、look at、hear 和 listen to", "senses"],
    [245, "english.separate-an-ongoing-interest-from-would-love-to-in-a-club-email", "在英文入社邮件里区分 I love doing 和 I’d love to do", "frame", "I love/I’d love to", "平时爱好/这次意愿", "drawing 是经常做的事/join 针对眼前的机会", "love doing 可以表达爱好。I’d love to 在此表达对邀请的积极回应。"],
    [246, "english.sflep-nine-lower-review-climate-and-landform-adjectives", "复习英语地区形容词时按气候和地形分别选用 mild、humid 与 hilly", "collection", "day/drop/hill", "气温变化不剧烈/空气中水汽多/地面起伏", "说气候温和/说湿度较大/说当地多丘陵", "mild 写气候，humid 写空气湿度，hilly 写地形。"],
    [247, "english.sflep-seven-upper-choose-is-or-are-when-counting-containers", "在校园英语问答中按饮料本身或容器数量选择 is there 和 are there", "tea"],
    [248, "english.sh8-appendix-file-whether-and-agree-with-by-decision-status", "按决策状态区分 whether 和 agree with", "dialogue", "反复考虑/达成一致", "Will you sign up?+我还在犹豫/Is that your plan too?+我赞同同伴", "note/people", "wonder whether 表示还在考虑选择，agree with 表示已经认同某人。"],
    [249, "english.sh8-appendix-read-up-to-as-capacity-or-responsibility-by-its-complement", "按数量和人名理解 up to 的不同用法", "frame", "up to ten people/up to you", "人数上限/决定权", "数字说明最多容纳几人/人说明谁来决定", "up to 加数量表示至多。be up to sb 表示由某人决定。"],
    [250, "english.sh8-body-choose-ed-or-ing-for-a-person-by-checking-their-role-in-a-reaction", "按谁引发感受和谁体验感受选择 -ed 或 -ing", "inflect", "exciting/excited", "消息/听众", "消息引发兴奋/我们体验到兴奋", "说明原因事物用 exciting，说明人的感受用 excited。"],
    [251, "english.sh8-space-distinguish-cannot-afford-a-mistake-from-cannot-afford-a-price", "按语境区别不能承担后果和付不起费用", "limit", "行程余量/购车预算", "分钟/元", "5/10000", "afford to waste time 是承受浪费时间的后果。afford this car 说的是购车开销。"],
    [252, "english.sh8-wildlife-read-progress-as-tracked-movement-or-a-judgment-of-improvement", "按上下文区分 progress 的行程进展和改善评价", "label", "road/book", "旅途记录/学习记录", "已经走完一段路/英语能力有进步", "progress 在不同场景下可以表示路线推进，也能表示学习进步。"],
    [253, "english.sh9-appendix-match-a-preposition-to-a-criterion-object-or-topic", "根据搭配前的词汇角色选择介词，再核所说是人、话题还是安排", "bridge", "to/about/on", "交谈对象/交谈话题/共同约定", "引出 Ben/引出 music/接共同决定的时间", "talk to 后面接人，talk about 后面接话题，agree on 后面接确定的事项。"],
    [254, "english.sh9-family-select-the-contextual-sense-of-practice-and-shame-in-an-english-story", "用行动结果和句式选择 practice 与 shame 的语境义", "dialogue", "怎样熟练/听到坏消息", "How can I get better?+需要练习/The match is off.+表达遗憾", "sport/sad", "It takes practice 说明要求，What a shame! 说明对消息的反应。"],
    [255, "english.sh9-great-choose-with-in-mind-or-in-addition-to-by-the-relation-between-two-facts", "按语意用 with…in mind 或 in addition to", "bridge", "With young readers in mind/In addition to words", "考虑读者/增加形式", "说明心里考虑谁/说明文字之外还增加了什么", "with ... in mind 引出考虑的对象，in addition to 引出已有内容。"],
    [256, "english.sh9-ideas-use-context-and-direction-to-interpret-fill-displace-and-run-over", "按英文语境区分填满、排开和溢出的对象", "volume"],
    [257, "english.sh9-love-choose-a-preposition-that-matches-the-sense-of-look-in-an-english-scene", "依实际意图区分 look at、look for 和 look into", "bridge", "at/for/into", "注视/寻找/调查", "东西就在眼前/东西不知在哪/需要深入查明原因", "look at 看，look for 寻找，look into 调查。注意后面是具体物品还是问题。"],
    [258, "english.sh9-love-read-how-pass-down-or-lie-acts-in-sentence-context", "用英文宾语和位置语境辨认 pass down 与 lie 的词义", "label", "people/hill", "三代人在讲述/小村庄的位置", "故事从长辈传给晚辈/房屋在山的下方", "pass down 是传承，below 用来交代地点。"],
    [259, "english.shanghai-wusi-nine-upper-distinct-portrait", "用英文传记语境区分支持、嘲笑与模仿", "dialogue", "给予支持/取笑/照着做", "May I try this idea?+大家表示同意/They made fun of her.+他们在嘲笑她/They used her steps too.+他们模仿她的办法", "heart/sad/copy", "support her idea 表示支持，laugh at 表示嘲笑，copy her method 是模仿做法。"],
    [260, "english.she-eight-lower-distinct-invention-discovery", "用英语动词区分发现已有现象与创造新物品", "inflect", "discovered/invented", "已有现象/全新工具", "发现原本就存在的规律/创造以前没有的东西", "discover 强调找到了已有的事物，invent 强调设计创造。"],
    [261, "english.she-eight-lower-distinct-return-gesture", "辨别英语故事中 in return 表示回报还是 return 表示归还", "direction", "我/他", "帮忙/书", ">回报帮助/>归还物品", "我以前收到过帮助，现在也帮他/我以前从他那里借过书", "in return 表示作为回报，returned 后接物品时表示归还。"],
    [262, "english.she54-eight-upper-distinct-curiosity-verbs", "在英文访谈中用上下文分辨想出点子与查找答案的表达", "contrast", "people+star/book+lens", "讨论方案/查阅资料", "同伴共同想出新方案/到书里找已有的答案", "come up with 引出想到的主意，look up 指查阅。"],
    [263, "english.she54-eight-upper-distinct-paper-suggestions", "在校报讨论中按行动者选用 plan to 和 invite somebody to", "dialogue", "我的计划/向外邀请", "What do you plan to do?+说自己打算参加/Who else can come?+说明自己请了 Jo", "note/chat", "plan to 的动作由计划者完成，invite Jo to 是邀请 Jo 做。"],
    [264, "english.she54-nine-lower-height-vocabulary", "用英文释义和参照物分清海拔与局部高差", "hill"],
    [265, "english.she54-nine-lower-ignored-message", "联系英文故事情境辨认无人理会的短语含义", "attention"],
    [266, "english.she54-seven-lower-distinct-polite-comparison", "根据英文讨论中的比较范围选择 more politely 或 the most politely", "comparative"],
    [267, "english.she54-seven-upper-distinct-action-verbs", "按设备实际完成的动作辨别提醒和代办的英文表达", "contrast", "clock+plant/drop+plant", "响铃后我来做/设备完成任务", "时钟提醒我去浇水/装置自己给植物供水", "remind me to 只发出提醒。waters the plants for me 说明它代我执行。"],
    [268, "english.she54-seven-upper-distinct-study-action", "从英文学习活动的宾语选择合适的动作词", "sequence", "book/note/clock", "遇到生词/动笔摘录/隔天回看", "先到词典里查词/把重点写下来/回到昨天的课程复习", "look up a word 查词，take notes 记笔记，review a lesson 复习。"],
    [269, "english.she54-six-upper-distinct-sports-verb", "看运动图时根据项目选用英语动词 play、go 或 do", "frame", "play/go/do", "网球/游泳/体操", "球类运动/以 -ing 结尾的活动/体操类活动", "按常见搭配整组记忆。play tennis，go swimming，do gymnastics。"],
    [270, "english.sport-collocations-good-at-for-and-with", "在运动话题中区分 be good at、be good for 与 be good with", "bridge", "at/for/with", "下棋出色/散步益处/善待孩子", "引出擅长的项目/指出受益方/说明善于相处的对象", "good at 讲技能，good for 讲好处，good with 讲应对或相处能力。"],
    [271, "english.tell-finally-after-waiting-from-the-last-step", "从语境分清 finally 表示终于等到还是最后一步", "label", "bus/box", "久等的车到了/包装的最后一步", "等待了很久的结果/完成操作前的最后一个指令", "finally 放在车到达的叙述里可以表示终于。说明步骤时可以表示最后。"],
    [272, "english.tell-sharing-helping-and-listening-apart", "用简短英文区分分享、帮忙和倾听", "collection", "book/lens/chat", "共读一本书/书不见了/老师发言", "两个人一起使用/我帮助她寻找/我们留心听讲", "share a book 是共享，help her find 说谁帮助谁，listen to 表示注意听。"],
    [273, "english.time-for-noun-time-to-action", "用 It's time for 和 It's time to 说明接下来该做什么", "bridge", "for/to", "晚餐/吃东西", "后接名词 dinner/后接动词 eat", "到吃晚餐的时候了可以用 time for dinner，也可以从动作说 time to eat。"],
    [274, "english.understand-a-familiar-english-idiom-from-two-contexts", "从两个熟悉的场景区分英语习语和字面用法", "contrast", "chat+smile/lake+snow", "对话冷场/结冰的湖面", "笑话让现场气氛轻松下来/船把冰面撞开", "break the ice 可比喻打破沉默，也可以是真正打破冰层。"],
    [275, "english.yilin-6u-box-speaks", "沿纸盒自述辨认原物再用与材料再生", "contrast", "box+pencil/box+page", "保留原物/改变材料", "用原来的盒子装笔/纸板加工成新纸", "reuse 不改变物品的基本形态。recycle 在这里经过材料再加工。"],
    [276, "english.yilin-eight-lower-carry-on", "结合短暂休息读懂 carry on doing 的继续含义", "contrast", "meal+paint/paint+work", "午饭过后/离开展厅", "回到没画完的画继续做/把画带走", "carry on 后接动作表示继续，carry ... away 表示带走。"],
    [277, "english.yilin-eight-lower-count-down", "从英文节庆语境辨认倒数和计数的不同目的", "count"],
    [278, "english.yilin-eight-lower-difference-degree", "用 make a difference 的修饰词判断影响大小", "degrees", "修改对结果的影响", "微乎其微/改变很大", "1/1/0/0", "前后没有变化/只提前一秒/提前半小时/节省了大半时间", "make a big difference 表示影响显著。little 表示几乎没有。"],
    [279, "english.yilin-eight-lower-effect-affect", "从环保单元词表分清 affect 和 effect 的句法位置", "inflect", "affect/an effect", "影响工作/产生影响", "can 后直接接动作/has 后面接一个名词短语", "affect 是动词。an effect 是名词短语，后面可用 on 指出对象。"],
    [280, "english.yilin-eight-lower-found-family", "用语境辨认 found 表示创立还是找到", "frame", "found a club/found my bag", "打算创立/已经找到", "plan to 之后是原形/发生在过去的寻找结果", "found 可作创立的动词原形，也可作 find 的过去式。先检查前面的句式。"],
    [281, "english.yilin-eight-lower-managed", "用 managed to 区别实际完成与仅仅尝试", "inflect", "tried/managed", "尝试看/终于成功", "不知道门有没有打开/已经把门打开了", "try to 只说努力过，manage to 明确表示最后做到了。"],
    [282, "english.yilin-eight-lower-pairs-adverbs", "区分 polite 与 politely 在礼仪例句中的位置", "inflect", "polite/politely", "性格评价/答话方式", "放在 is 后说明人/说明 answered 的方式", "polite 是形容词。politely 是副词，在这里修饰回答的动作。"],
    [283, "english.yilin-eight-lower-practice-prefix-speed", "利用英语单元词表中的 high- 辨认交通和科技词义", "morph", "high~-~speed/high~-~tech", "high-speed 描写列车的速度/high-tech 描写设备的技术特点", "连字符把两个部分连成一组，后面的成分决定具体含义。"],
    [284, "english.yilin-eight-lower-recycling-verbs", "从英文环保语境选出分类、回收与耗尽的不同动作", "sequence", "bin/page/box", "分类/纸张回收/库存见底", "按不同材料分开放/把废纸交去回收/最后一张纸也用完了", "sort 强调分组，recycle 是回收，run out of 是用尽。"],
    [285, "english.yilin-eight-lower-remind-pair", "用 remind 后的不同搭配区分提醒与唤起回忆", "bridge", "to/of", "将要做的事/联想到家乡", "后面是 bring/后面是 home", "remind sb to do 提醒某人做事，remind sb of 使某人想起人或事物。"],
    [286, "english.yilin-eight-upper-distinct-adjective-negation", "从英语词表的 un 开头条目区分否定义和词首巧合", "morph", "~un~locked/~un~cle", "locked 是锁着的，un- 在这里表示解除锁定/uncle 是完整的亲属称谓", "不能把所有以 un 开头的词都拆成否定前缀加词根。"],
    [287, "english.yilin-eight-upper-distinct-as-possible", "在英语学习建议里区分尽可能常做和尽可能快做", "inflect", "often/soon", "增加频率/缩短等待", "争取多次练习/争取尽早回复", "as often as possible 表示尽可能频繁。as soon as possible 表示尽快。"],
    [288, "english.yilin-eight-upper-distinct-better-not", "核对英语建议结构中 had better 的否定词位置", "frame", "take/not take", "应该带/不建议带", "肯定形式后用动词原形/否定词放在动词原形前", "had better 后不加 to。表示建议不要做时，用 had better not 加动词原形。"],
    [289, "english.yilin-eight-upper-distinct-offer-seat", "借英语故事注释区分主动提供物品和提出请求", "direction", "我/你", "水/水", ">我有水/<你有水", "我准备把水给你/我想向你要水", "Would you like ...? 询问对方意愿。Could I have ...? 礼貌地为自己提出请求。"],
    [290, "english.yilin-eight-upper-distinct-school-data", "在英语校园比较表中按数量或时长选 fewer 与 less", "limit", "行李件数/用时", "个/分钟", "1/10", "bags 可以逐件数，用 fewer。time 在这里表示所用时间，用 less。"],
    [291, "english.yilin-eight-upper-distinct-secret-word", "用英语友情词表里的完整搭配表达保守秘密", "direction", "我/people:大家", "秘密/消息", "0个人保留/>公开传递", "消息停在我这里/把消息传给在场的人", "keep a secret 是保密，tell everyone 是向大家传达。"],
    [292, "english.yilin-eight-upper-distinct-word-family-stress", "借英语词表区分 pronounce 与 pronunciation 的拼写和功能", "inflect", "pronounce/pronunciation", "询问怎么读/核对读音", "do you 后面需要动词原形/the 后面需要名词", "pronounce 是动词，pronunciation 是名词，词干拼写也有变化。"],
    [293, "english.yilin-nine-upper-distinct-advice-collocation", "给英语练字建议选对搭配和介词", "dialogue", "有难题/字挤在一起", "I need help.+可以向同伴请教/Is this easy to read?+指出书写间距问题", "people/pencil", "ask sb for help 表示向谁求助。pay attention to 后面说明需要留心的地方。"],
    [294, "english.yilin-nine-upper-distinct-career-reply-clue", "用英语对话的下文检验职业评价词", "label", "clock/star", "十次拜访/每天有新发现", "日程很满/总能学到新东西", "busy 后面的数量解释忙碌，fun 后面的新收获解释乐趣。"],
    [295, "english.yilin-seven-lower-distinct-chat-over", "利用英文家居注释理解 over 表示伴随活动的用法", "label", "meal/lamp", "午饭时谈话/灯的位置", "同时吃饭和说话/灯挂在桌面的上方", "over lunch 在这里指吃午饭期间，over the table 描述空间位置。"],
    [296, "english.yilin-seven-lower-distinct-grouped-words", "在英文词表中区分 every day 与 everyday 的用法", "morph", "~every~ day/~every~day", "every day 分开写，在句中交代频率/everyday 连写，在名词前描述日常性质", "用 each day 换一换，能替换的时间短语通常分写。"],
    [297, "english.yilin-seven-lower-distinct-habitat-home", "按英语地貌注释理解 be home to 表示生物栖居", "closeup", "owl/home", "动物栖息地/人的住址", "猫头鹰住在森林里/她家在镇上", "be home to 说明某地是生物的家园，her home 指她的住所。"],
    [298, "english.yilin-seven-lower-distinct-hand-made", "分辨英文工艺说明中的材料和制作方式", "bridge", "of/by", "制作材料/制作方式", "说明还能看出的材料/说明是手工做的", "made of 指材料。made by hand 是手工制作。"],
    [299, "english.yilin-seven-lower-distinct-landscape-vocabulary", "从英文景观描述选择表示水体和地形的名词", "closeup", "lake/hill", "村前水面/村后高地", "前方看到湖泊/后方升起山丘", "lake 是水体，hill 是地形。ahead 和 behind 说明各自的方位。"],
    [300, "english.yilin-seven-lower-distinct-worth-entry", "按英文词表区分 worth 的价值和 be well worth 的推荐语气", "label", "tag/museum", "花瓶的标价/推荐参观", "说明具体价值/认为这个地方值得去", "worth 后接金额说明价值。worth a visit 表示值得参观。"],
    [301, "english.yilin-seven-upper-distinct-festival-sequence", "用英语节俗动词搭配区分布置、纪念和家人团聚", "collection", "lantern/book/people", "布置房间/纪念诗人/家人相聚", "装饰节日场所/追念诗歌的作者/一家人聚到一起", "decorate 后接地点，remember 后接纪念的人，get together 描述团聚。"],
    [302, "english.yilin-seven-upper-distinct-length-last", "借英语节日词表辨认 last 作动词和限定词的用法", "inflect", "lasts/last", "演出时长/最后一场", "主语是单数的 show/the 和 show 之间修饰名词", "lasts 是动词，说明持续时间。the last show 里的 last 是形容词。"],
    [303, "english.yilin-seven-upper-distinct-name-by", "在英语自我介绍中根据 go by 识别常用名", "label", "note/rail", "常用称呼/出行方式", "Elizabeth 平时使用 Liz 这个名字/她出门搭乘火车", "go by 后接名字可以说平时叫什么，接交通工具说明出行方式。"],
    [304, "english.yilin-seven-upper-distinct-one-time", "借英语校园借阅情境理解 at a time 的数量限制", "limit", "一次借阅/借期长短", "本/周", "1/1", "at a time 说明一次能借几本。for two weeks 说明能保留多长时间。"],
    [305, "english.yilin-seven-upper-distinct-price-verbs", "按英语句子主语区分 spend、pay 与 cost 的用法", "pay"],
    [306, "english.yilin-seven-upper-distinct-saving-idiom", "从英文预算说明理解 save for a rainy day 的含义", "label", "tag/umbrella", "预留应急钱/窗外真的下雨", "为以后可能的困难留出钱/实际的天气需要带伞", "save for a rainy day 指防备将来的困难。拿伞时的 rainy day 是实际的雨天。"],
    [307, "english.yilin-seven-upper-distinct-sweet-tooth", "结合英文饮食语境理解 have a sweet tooth 的偏好义", "label", "sweet/tooth", "糖果喜好/牙齿感受", "很喜欢吃甜食/有一颗牙疼", "have a sweet tooth 是爱吃甜食的习语。tooth hurts 描写疼痛。"],
    [308, "english.yilin-seven-upper-distinct-take-apart", "借英语科技爱好语境理解拆解动作和目的", "memory", "radio/lens", "拆开收音机/交代原因", "先把零件分开/我想了解它的工作原理", "take ... apart 说明动作。wanted to see 交代这样做的目的。"],
    [309, "english.yilin-seven-upper-distinct-turn-duty", "借英语值日说明理解 take turns 的轮流关系", "queue"]
  ].forEach(install);
  return labs;
})();
