// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading873Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading873');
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
    if(tag==='bars'&&!ns.length)ns.push(4,7,10);
    if(tag==='bars')return l(1,35,39,35,ink)+r(ns.length,i=>b(i*13+2,33-28*ns[i]/Math.max(...ns),10,28*ns[i]/Math.max(...ns),[blue,orange,jade][i],1.5));
    if(tag==='sun')return sun+grass+l(17,14,17,30,ochre,3)+l(17,30,4,30,ink,2.5)+l(25,9,6,27,gold,1.5,'3 3');
    if(tag==='road')return skyLane();
    function skyLane(){return grass+tree(9,30,.64)+p('M22 15L9 38H39L30 15Z',navy)+l(26,18,25,37,paper,1.5,'3 3')}
    if(tag==='work')return b(5,9,30,26,gold,4,ochre)+p('M12 10V3H28V10M5 16L20 21L35 16','none',ochre,2)+b(16,18,8,6,ivory,1,ochre);
    return page;
  }
  function localReplay(entry,lines,words=false){
    const draw=entry.run;
    entry.run=(root,result)=>{
      draw(root,result);
      const box=root.querySelector('.reading873'),holder=document.createElement('div');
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
          const playing=document.querySelector('.lesson-task .ear-start');
          if(playing?.textContent==='停止')playing.click();
          const original=document.querySelector('.lesson-task audio');
          if(original){
            if(!original.paused)original.pause();
            original.addEventListener('play',stop,{once:true});
          }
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
  function points(i,v,labels,y=7){
    const w=348/labels.length;
    return r(labels.length,j=>tap(i,j,b(7+w*j,y,w-4,30,v===j?navy:paper,6)+fit(5+w*(j+.5),y+20,labels[j],w-9,v===j?paper:ink,15)));
  }
  function ruler(i,v,min,max,y=120){
    const u=300/(max-min);
    return l(30,y,330,y,teal,3)+grip(30+(v-min)*u,y,i,u);
  }
  const bird=(x,y,scale=1)=>at(x,y,ellipse(0,0,17,10,teal)+d(12,-9,8,teal)+d(14,-11,2,ink)+p('M18-10L29-7L18-5',orange)+p('M6 1Q-10-9-22-5Q-16 5 6 1',jade),scale);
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
  // Draw a practice model above the original question. Source media stays in the
  // existing player, so a replay uses its actual clip limits and playback speed.
  const buttonLabel=i=>'甲乙丙丁戊己'[i];
  const words=s=>s.split('/');
  const tile=(key,x,y,size=40)=>at(x-size/2,y-size/2,detail(key),size/40);
  const label=(x,y,w,value,color=navy,pale=paper)=>b(x-w/2,y-14,w,28,color,7)+fit(x,y+5,safe(value),w-10,pale,15);
  const legend=(x,y,v,c=ink,max=112,size=14)=>fit(x,y,safe(String(v)),max,c,size);
  const lineText=(x,y,v,w=326,c=ink,n=17)=>'<g class="dictation-line">'+legend(x,y,v,c,w,n)+'</g><g class="dictation-mask">'+legend(x,y,'先听后看',c,w,15)+'</g>';
  function install([n,id,title,kind,...args]){
    const register=(guide,controls,draw,lines=[],confirm='验证想法')=>{
      lab(id,title,'hear873-'+kind+'-'+n,guide,controls,confirm,draw);
      const entry=labs[id];
      if(lines.length)localReplay(entry,lines);
      const before=entry.run;
      entry.run=(root,result)=>{
        before(root,result);
        const study=root.querySelector('.reading873'),source=document.createElement('details');
        source.className='source-preview';
        const open=document.createElement('summary');
        open.textContent='回到本题的原始材料';
        const help=document.createElement('p');
        help.textContent='上面是独立练习。下方题目的录音和配图仍可直接使用。';
        source.append(open,help);
        const go=document.createElement('button');
        go.type='button';go.textContent='定位到题目';
        const media=()=>document.querySelector('.lesson-task .mini-quiz');
        go.onclick=()=>media()?.scrollIntoView({block:'start'});
        source.append(go);
        source.ontoggle=()=>{
          if(!source.open)return;
          const quiz=media(),listen=quiz?.querySelector('.ear-start');
          if(!listen||source.querySelector('.play-original'))return;
          const trigger=document.createElement('button');
          trigger.className='play-original';trigger.type='button';trigger.textContent='播放或停止本题录音';
          trigger.onclick=()=>{
            study.querySelector('.transcript-tools button:last-of-type')?.click();
            listen.click();
            help.textContent=listen.textContent==='停止'?'用题目播放器中的语速和选段播放。':'已请求切换播放。可在题目中查看选段。';
          };
          source.append(trigger);
        };
        study.append(source);
      };
    };
    for(const make of build){
      make({n,id,title,kind,args,register});
      if(labs[id])return;
    }
    throw Error('Unknown activity '+id);
  }
  const dayNames=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const dayLong=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const mod=(x,n)=>(x%n+n)%n;
  const h24=v=>String(mod(v,24)).padStart(2,'0')+':00';
  const h12=v=>(mod(v,12)||12)+' '+(mod(v,24)<12?'a.m.':'p.m.');
  const hand=(cx,cy,h,size=42,minute=0)=>{
    const needle=(q,r,c,sw)=>at(cx,cy,l(0,0,0,-r*size,c,sw),1,q*6);
    return d(cx,cy,size,paper,navy,2)+r(12,i=>at(cx,cy,l(0,-.9*size,0,-.8*size,ink,i%3?1:2.7),1,i*30))+
      needle(h*5+minute/12,.58,jade,4.5)+needle(minute,.75,red,2.5)+d(cx,cy,3,ink);
  };
  function lib01({n,id,title,kind,args,register}){
    if(!['vowel','consonant','spell','stress','link','rhyme'].includes(kind))return;
    const [left,right,notes,guide]=args;
    const labels=[left,right],samples=notes.split('/').map(v=>v.split(':'));
    const forms=samples.map(([v])=>v.split('~')),lines=forms.map(v=>v.join(''));
    if(lines.length!==4||forms.some(v=>v.length!==3))throw Error(id);
    const slot=[[0,3,1,2],[1,0,2,3],[2,3,0,1],[1,2,3,0]][n%4];
    const labelling=kind==='stress'?'重音与语调':kind==='link'?'语流线索':kind==='rhyme'?'韵脚':kind==='spell'?'字母位置':'听辨';
    register('点词卡或拖动指针，听一遍再给选中的例子分组。可以遮住文字。点“看提示”检查字母和语境。'+
      (kind==='stress'||kind==='link'?'重读和连读会随语境改变，以下只示范一种读法。':'示例用于练习，口音可能有差异。')+' 原题听辨以题目录音为准。',[
      R('词卡',1,4,1,'号'),C(labelling,labels),C('观察',['听读','看提示'])
    ],([k,pick,h],show)=>{
      const row=slot[k-1],[text,a,clue]=samples[row],ans=+a,parts=forms[row];
      const vis=h||show,sound=labels[ans];
      const indices=slot.map((v,i)=>i).filter(i=>+samples[slot[i]][1]===pick);
      const names=indices.map(i=>lines[slot[i]]);
      const heads=r(4,i=>tap(0,i+1,b(10+i*86,7,81,42,k===i+1?gold:paper,7,k===i+1?ochre:mint,1.4)+
        lineText(50+i*86,32,lines[slot[i]],74,ink,16)));
      const selected=vis?parts.join('~'):parts.join(''),word='<g class="dictation-line">'+em(252,94,vis,selected,178,23)+'</g>'+
        '<g class="dictation-mask">'+fit(252,93,'听第 '+k+' 例',153,ink,16)+'</g>';
      const z=ans===0,box=vis?sky:mint;
      let visual=at(47,66,p('M12 15H23L36 4V45L23 35H12Z',navy)+r(k,i=>at(41+i*8,0,p('M0 10Q9 23 0 37','none',teal,2))));
      if(vis){
        if(kind==='vowel'){
          const xyz={a:[42,55],'iː':[20,10],'ɪ':[30,19],'e':[27,32],'ɛ':[27,37],'æ':[30,51],'ɑː':[96,51],'ɒ':[105,49],'ʌ':[65,45],'uː':[106,10],'ʊ':[91,20],'ɔː':[107,31],'ɜː':[65,30],'ə':[64,31]};
          const pts=sound.replaceAll('ˈ','').split('→').map(v=>xyz[v]);
          if(pts.every(Boolean)){
            visual=at(19,64,p('M10 7L116 7L116 55L39 55Z',ivory,navy,1.5)+l(24,31,115,31,teal,1,'4 3')+l(63,8,76,54,teal,1,'4 3')+
              pts.map(([x,y],i)=>(i?l(pts[0][0],pts[0][1],x,y,coral,3):'')+d(x,y,i?5:7,i?jade:orange,ink)).join(''));
          }else visual=label(84,93,127,sound,jade);
        }else if(kind==='stress'){
          const accents=(samples[row][3]||'10').split('');
          visual=r(accents.length,i=>{const x=34+i*101/accents.length;
            return b(x,114-(+accents[i]?43:18),80/accents.length,+accents[i]?43:18,+accents[i]?orange:teal,5)+d(x+40/accents.length,+accents[i]?63:88,3,navy)});
        }else if(kind==='link'){
          visual=b(23,80,48,33,navy,7)+b(92,80,48,33,teal,7)+p(z?'M46 79Q80 37 116 79':'M43 79L56 62M102 79L116 62','none',ochre,3.5)+
            (z?d(82,60,6,gold,ochre):l(81,61,81,120,red,2,'5 3'));
        }else if(kind==='consonant'){
          visual=label(82,92,127,sound,jade)+r(3,i=>l(34+i*35,119,58+i*35,119,navy,2));
        }else{
          const letters=lines[row].length,w=Math.min(22,121/letters);
          visual=r(letters,i=>b(83-letters*w/2+i*w,81,w-1.8,29,i>=parts[0].length&&i<parts[0].length+parts[1].length?orange:teal,2));
        }
      }
      return [bg()+heads+card(7,55,346,78)+visual+word+(vis?legend(252,118,clue,jade,177,14):legend(252,118,'先试着分一组',navy,164,13))+
        ruler(0,k,1,4,148)+points(1,pick,labels,166),
        '第 '+k+' 例。'+(vis?clue+'。':'先听，再试试切换词卡。')+(vis&&kind==='vowel'?'舌位图从左到右表示前到后，从上到下表示高到低。':''),
        (ans===pick?'分组正确。':'这次应选“'+sound+'”。')+lines[row]+' · '+clue+'。'+guide+' 当前选择的“'+labels[pick]+'”组有 '+names.join('、')+'。'];
    },slot.map(i=>lines[i]),'核对读法');
  }
  function lib02({n,id,title,kind,args,register}){
    if(kind==='endings'){
      const [caption,labels,spec,why]=args;
      const keys=words(labels),entries=words(spec).map(v=>v.split(':')),start=n%entries.length;
      const lines=entries.map(v=>v[0].replaceAll('~',''));
      register('点选词卡，先听整词，再看着色位置。拖动指针换一个词，比较它的'+caption+'。下方的积木是拼写提示，一格不一定只读一个音。',[
        R('词卡',1,lines.length,start+1,'号'),C('分组',keys),C('线索',['合起','展开'])
      ],([k,j,h],show)=>{
        const [term,a,note]=entries[k-1],[first,piece,rest]=term.split('~'),length=lines[k-1].length,step=Math.min(35,300/length),y=89;
        return [bg()+r(lines.length,i=>tap(0,i+1,label(52+i*85,23,80,'第 '+(i+1)+' 例',i===k-1?navy:paper,i===k-1?paper:ink)))+
          card(9,45,342,88)+'<g class="dictation-line">'+r(length,i=>{
            const focus=i>=first.length&&i<first.length+piece.length;
            return at(180+(i-(length-1)/2)*step,y-12,b(-step*.47,-23,step*.94,44,(h||show)&&focus?gold:sky,7)+t(0,7,lines[k-1][i],ink,19));
          })+'</g><g class="dictation-mask">'+t(180,82,'先听第 '+k+' 例')+'</g>'+
          legend(180,122,h||show?note:'准备好后再展开线索',navy,316,15)+ruler(0,k,1,lines.length,148)+points(1,j,keys,165),
          '关注'+caption+'。'+(h||show?note:'先听一次。'),(+a===j?'归类正确。':'再对照一次。')+lines[k-1]+' · '+keys[a]+'。'+why];
      },lines,'核对分组');return;
    }
    if(kind==='letters'){
      const [seq,examples,why]=args,group=[...seq],names=words(examples),width=338/group.length;
      register('沿字母带移动，先听目标词，再试着用上方的大写字母或小写字母补空。确认空位在词首还是词尾。',[
        R('目标',1,names.length,2,'号'),C('字形',['小写','大写']),C('补入',group)
      ],([i,cap,j],show)=>{
        const word=names[i-1],pos=word.indexOf('_'),c=group[j],target=word[pos+1].toUpperCase(),ok=c===target;
        const tile=(v,k)=>tap(2,k,at(11+(k+.5)*width,30,b(-width*.45,-22,width*.9,45,j===k?gold:paper,8)+t(0,9,cap?v:v.toLowerCase(),ink,25)));
        const piece=show?target:c;
        return [bg()+group.map(tile).join('')+card(14,66,332,82)+
          em(180,111,true,word.slice(0,pos)+'~'+(cap?piece:piece.toLowerCase())+'~'+word.slice(pos+2),310,32)+
          legend(180,139,pos===0?'看开头':'看末尾',teal,205,14)+ruler(0,i,1,names.length,173),
          '第 '+i+' 词，当前用 '+c+'。'+(cap?'大写用于对照，补写时看小写。':'看小写字形。'),(ok?'补对了。':'再听一遍。')+target+' / '+target.toLowerCase()+' · '+word.replace('_','')+'。'+why];
      },names.map(v=>v.replace('_','')),'核对空位');return;
    }
    if(kind==='az'){
      const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      register('拖动标记找字母。点任意格子把它移到中间，查看相邻位置。切换字形后，再写下听到的三个字母。',[R('序号',1,26,13,'位'),C('字形',['大写','小写']),C('顺序',['向前','倒回'])],([k,small,a])=>{
        const az=small?letters.toLowerCase():letters,sign=a?-1:1;
        const span=[k-1-sign,k-1,k-1+sign].map(i=>az[i]||'·');
        return [bg()+r(26,i=>tap(0,i+1,at(18+i%13*27,28+44*Math.floor(i/13),b(-12,-19,24,38,k===i+1?gold:paper,4)+t(0,6,az[i],ink,17))))+
          card(38,103,284,46)+t(180,134,span.join('   →   '),navy,23)+ruler(0,k,1,26,174),'从 '+az[k-1]+' 向两边各找一个字母。','按当前方向是 '+span.join('，')+'。圆点表示字母表边界。听写时保留读出的顺序。'];
      },['M, N, O','U, W, V'],'读出邻居');return;
    }
  }
  function lib03({n,kind,args,register}){
    if(kind==='zone'){
      const [names,values,why]=args,who=words(names),start=+values;
      register('这里是练习用的两地钟表。拖动左钟下的时间，再调整题设时差。比较表针、天色和日期，判断右边和左边是同一天吗？',[
        R(who[0]+'时间',0,23,18,'时'),R('右边快多少',-12,12,start,'小时'),C('右钟',['自己推算','显示读数'])
      ],([a,v,h],show)=>{
        const right=a+v,k=Math.floor(right/24);
        const skyPanel=(x,i,y)=>{
          const hour=mod(y,24),day=hour>=6&&hour<18,visible=!i||h||show;
          return tap(2,1-h,at(x,0,b(-85,6,170,135,day?sky:navy,10)+
            legend(-12,29,who[i],day?ink:paper,102,15)+tile(day?'day':'night',59,24,29)+
            hand(0,77,hour,37)+legend(0,133,visible?h12(hour):'?',day?ink:paper,129,15)));
        };
        return [bg()+skyPanel(92,0,a)+skyPanel(268,1,right)+ruler(0,a,0,23,157)+
          legend(180,191,'右钟与左钟相差 '+(v>0?'+':'')+v+' h',navy,320,15),h24(a)+'，右钟'+(v<0?'慢 ':'快 ')+Math.abs(v)+' 小时。日夜按 6 点和 18 点切换。',(k>0?'次日':k<0?'前一天':'同日')+' '+h24(right)+'，即 '+h12(right)+'。'+why];
      });return;
    }
    if(kind==='hours'){
      const [person,activities,hours,why]=args,names=words(activities),hh=words(hours).map(Number),read=names.map((v,i)=>v+' at '+h12(hh[i]));
      register('点一张作息卡，按英文中的时刻把钟拨到正确位置。先看时针，再用白天或晚上的线索确认。时钟按整小时走。',[
        C('作息',names),R('时刻',0,23,7,'时')
      ],([v,a],show)=>{
        const want=hh[v],diff=want-a,ok=diff===0;
        return [bg()+points(0,v,names)+card(8,45,341,105)+hand(70,98,a,46)+
          tile(a>=6&&a<18?'day':'night',319,69,39)+legend(207,70,person,navy,126,15)+
          lineText(230,104,read[v],220,navy,18)+label(229,129,135,h24(a),show?ok?jade:red:navy)+ruler(1,a,0,23,174),
          '时针指向 '+(a%12||12)+'，现在是 '+h12(a)+'。', (ok?'已经对准。':'目标是 '+h24(want)+'。'+(Math.abs(diff)===12?'指针重合，但上下午相反。':'向'+(diff>0?'右':'左')+'调 '+Math.abs(diff)+' 格。'))+why];
      },read,'核对作息');return;
    }
    if(kind==='week'){
      const [source,requests,why]=args,items=words(source),shift=n%6;
      register('点星期表，或拖动日期标记选择一格。根据英文线索定位后，试着把整张计划表推迟一天，看看要去哪里找原来的活动。',[
        C('要找的活动',items),R('星期',1,7,4,'日'),C('变更',['按原计划','全表顺延一天'])
      ],([j,d,offset],show)=>{
        const slot=i=>mod(i*2+shift+offset,7),target=slot(j),hit=target===d-1;
        return [bg()+points(0,j,items)+
          card(7,44,345,44)+lineText(180,72,words(requests)[j],311,navy,17)+
          r(7,i=>{const idx=items.findIndex((_,k)=>slot(k)===i);
            return tap(1,i+1,at(30+50*i,129,b(-23,-32,46,63,d-1===i?gold:show&&target===i?mint:paper,5)+
              t(0,-11,dayNames[i],navy,14)+legend(0,17,idx===-1?'—':items[idx],ink,43,14)))})+
          ruler(1,d,1,7,180),dayNames[d-1]+' · '+dayLong[d-1]+'，当前'+(offset?'按顺延后的日程。':'按原表。'),
          (hit?'选对了。':'查找 '+dayLong[target]+' 那一格。')+items[j]+' · '+dayNames[target]+'。'+why];
      },words(requests),'核对星期');return;
    }
    if(kind==='weekday'){
      const name=n===227?'相邻一天':'本日';
      register('在星期转盘上点一个缩写，再拖动转盘下方的标记。看看周日之后是哪天，周一之前又是哪天。',[
        R('转盘',1,7,7,'日'),C(name,['当天','前一天','后一天'])
      ],([a,k],show)=>{
        const j=mod(a-1+[0,-1,1][k],7),angle=i=>i*2*Math.PI/7;
        return [bg()+d(94,93,66,paper,jade,3)+
          r(7,i=>tap(0,i+1,label(94+65*Math.sin(angle(i)),93-65*Math.cos(angle(i)),50,dayNames[i],a-1===i?navy:show&&i===j?teal:milk,i===a-1?paper:ink)))+
          at(94,93,p('M0-45L10-3H-10Z',red)+d(0,0,9,ink),1,360*(a-1)/7)+
          label(264,57,151,dayLong[a-1])+legend(264,103,['当天','前一天','后一天'][k],navy,164)+label(264,133,154,show?dayLong[j]:'?',jade)+ruler(0,a,1,7,183),
          '从 '+dayLong[a-1]+' 出发。','目标是 '+dayLong[j]+'，常用缩写 '+dayNames[j]+'。星期序列首尾相接。'];
      });return;
    }
  }
  function lib04({n,id,kind,args,register}){
    if(kind==='calendar'){
      const [labels,values,clues,why]=args,tabs=words(labels),nums=words(values).map(Number),lines=words(clues);
      const ordinal=d=>d+([11,12,13].includes(d)?'th':({1:'st',2:'nd',3:'rd'}[d%10]||'th'));
      register('在这张练习月历上点选日期，核对题干中要找的栏目。每张卡都标出月份或历法。只在卡片给出的日历内读数。',[
        C('记录',tabs),R('日',1,30,9,'日'),C('指引',['自己找','圈出来'])
      ],([a,k,h],show)=>{
        const target=nums[a];
        return [bg()+points(0,a,tabs)+r(30,i=>{
          const x=24+i%7*31,y=58+Math.floor(i/7)*27,ok=i+1===k;
          return tap(1,i+1,b(x-14,y-13,28,25,ok?gold:paper,4,(show||h)&&i+1===target?red:mint,(show||h)&&i+1===target?2.5:1)+t(x,y+5,i+1,ink,13))})+
          b(233,44,120,137,navy,7)+tile('note',293,72,40)+
          legend(293,112,tabs[a],paper,109,14)+legend(293,144,ordinal(k),gold,95,22)+legend(293,169,'第 '+k+' 日',paper,104,14),
          '练习月份共 30 日。'+lines[a],(k===target?'找对了。':'应找第 '+target+' 日。')+why];
      },lines,'核对日期');return;
    }
    if(kind==='climate'){
      const [sites,labels,observations,why]=args,places=words(sites),seasons=words(labels),data=words(observations).map(s=>s.split('+'));
      const cues=data.map(a=>a[1]);
      register('切换地点，拖动下方时段。保持日期不变比较地点，或只在一地比较前后。选择符合这张观察记录的天气图标。',[
        C('地点',places),R('时段',1,2,1,'段'),C('天气',['晴','雨','雪','风'])
      ],([i,v,j],show)=>{
        const a=2*i+v-1,[icon,note]=data[a],codes=['day','rain','snow','wind'],type=codes.indexOf(icon);
        const art=(x,h)=>at(x,0,b(-83,7,166,124,h===i?ivory:paper,7,h===i?ochre:mint,2)+
          legend(0,28,places[h],navy,144,17)+tile(data[2*h+v-1][0],29,64,48)+
          tree(-36,90,.99)+b(-72,88,144,10,data[2*h+v-1][0]==='snow'?sky:mint,4)+
          legend(0,119,seasons[v-1],ink,141,15));
        return [bg()+tap(0,0,art(93,0))+tap(0,1,art(267,1))+ruler(1,v,1,2,148)+
          r(4,m=>tap(2,m,b(5+m*88,164,85,32,j===m?navy:paper,6)+tile(codes[m],47+m*88,180,27))),
          places[i]+' · '+seasons[v-1]+' · '+note,(j===type?'图标相符。':'再看当前地点和时段。')+why];
      },cues,'核对天气');return;
    }
    if(kind==='thermo'){
      const trend=n===319,values=trend?[14,19,16]:[-7,0,5],labels=trend?['早晨','中午','傍晚']:['甲地','乙地','丙地'];
      register('选择一条天气记录，把温度计的液面拖到读数位置。留意零刻度、温度单位和前后变化。',[
        C('记录',labels),R('温度',-10,20,trend?12:-3,' ℃')
      ],([a,v],show)=>{
        const y=x=>117-4*x,read=values[a],pts=i=>122+i*98;
        return [bg()+card(6,7,347,185)+b(32,17,17,145,sky,7,blue,1.5)+
          b(36,y(v),9,169-y(v),red,0)+d(41,166,12,red)+r(7,i=>l(25,y(i*5-10),31,y(i*5-10),ink,1.5)+t(17,y(i*5-10)+4,i*5-10,ink,10))+
          r(2,i=>l(pts(i),y(values[i]),pts(i+1),y(values[i+1]),teal,2.5))+
          l(53,117,334,117,navy,1.4,'3 4')+l(49,y(v),334,y(v),orange,1.5,'4 5')+
          r(3,i=>tap(0,i,d(pts(i),y(values[i]),i===a?8:5,i===a?red:jade)+label(pts(i),176,81,labels[i],i===a?navy:mint,i===a?paper:ink)))+
          grip(48,y(v),1,-4,true)+label(205,19,156,v+' °C',navy),
          labels[a]+' · '+(read<0?'minus '+Math.abs(read):read)+' degrees Celsius.',(v===read?'读数正确。':'应为 '+read+' °C。')+(trend?'先升高 5 °C，再降低 3 °C。整体从 14 升到 16，后半段却下降了。':'读数低于零时要保留负号。Celsius 指摄氏温度。')];
      },values.map(v=>(v<0?'minus '+Math.abs(v):v)+' degrees Celsius'),'核对温度');return;
    }
  }
  function lib05({n,kind,args,register}){
    const pencil=tile('pencil',0,0,39);
    if(kind==='desk'){
      const [item,targets,why]=args,options=words(targets),labels=['in','on','under'],answers=options.map(v=>'The '+item+' is '+v+' the box.');
      register('点指令卡，拖动黄钮把物品放到听到的位置。试着只改变一个介词，比较前壁遮挡、上边缘和桌面之间的关系。',[
        C('要听的句子',['句一','句二','句三']),R('位置',0,2,0,'层'),C('纸箱',['看外面','看剖面'])
      ],([a,v,h],show)=>{
        const y=[143,97,49][v],relation=labels[[2,0,1][v]];
        return [bg()+b(10,6,340,32,paper,8)+lineText(180,28,answers[a],310,navy)+
          b(5,161,350,25,'#dfb889',7)+b(92,71,176,54,'#d3a573',5,ochre,2)+
          p('M92 73L61 87L87 95L122 78ZM268 73L300 87L274 95L238 78Z',gold,ochre,1.5)+
          l(97,125,97,160,ochre,6)+l(263,125,263,160,ochre,6)+
          tap(1,(v+1)%3,tile(item,180,y,36))+
          tap(2,1-h,b(92,93,176,32,h?'#fff6db33':'#e7c184',4,ochre,1.7)+legend(119,114,'box',ink,41,14))+
          l(309,49,309,143,teal,3)+r(3,i=>tap(1,i,d(309,[143,97,49][i],9,ivory,teal,1.8)))+grip(309,y,1,-47,true)+
          legend(181,180,h?'剖面':'外面',ink,111), '目标是 '+item+'。'+(v===1&&!h?'物品的一部分被挡住了，点箱子看剖面。':'点箱子可以切换视角。'),
          (options[a]===relation?'放对了。':'实际是 '+relation+'，请换一层。')+why];
      },answers,'核对位置');return;
    }
    if(kind==='layers'){
      register('点图把铅笔放进笔袋，再把笔袋放入书包。沿着外层往里找。切换显示方式，检查铅笔和哪一层直接接触。',[
        C('第一步',['铅笔留在外面','放入笔袋'],1),C('第二步',['笔袋留在外面','放入书包']),C('看哪一层',['外层','打开书包','打开笔袋'],2)
      ],([a,v,h])=>{
        const x=v?243:93,px=a?x:46;
        return [bg()+tap(1,1-v,b(164,18,179,167,jade,20,ink,2)+b(175,49,157,122,mint,14)+legend(254,41,'bag',paper))+
          (!v||h?tap(1,1-v,b(x-59,74,118,80,gold,12,ochre,2)+legend(x,96,'case',ink)):label(255,108,134,'点开书包'))+
          ((!a||h===2)?tap(0,1-a,at(px,a?126:39,pencil)):d(x,122,16,ochre)+t(x,128,'?',paper,18))+
          points(2,h,['外面','看书包','看笔袋'],163),a?(v?'两次都已收好。':'铅笔随笔袋一起移动。'):'第一步没有放入，铅笔还在外面。',
          a?(v?'The pencil is in the case. The case is in the bag. 铅笔也在书包里。':'The pencil is in the case. 笔袋还没进书包。'):'The pencil is outside the case. 不在笔袋里，不能随笔袋进入书包。'];
      },['Put the pencil in the case.','Put the case in the bag.'],'追踪铅笔');return;
    }
    if(kind==='missing'){
      const labels=['pencil','book','bag','ruler'];
      register('先看桌上的四件东西，再拉下挡板拿走一件。揭开后指出缺了什么。换一次藏起的位置再试。',[
        C('挡板',['记住桌面','挡住桌面','揭晓桌面']),R('藏起的位置',1,4,3,'号'),C('少了什么',labels)
      ],([h,k,j],show)=>{
        return [bg()+b(8,12,344,113,'#d4b388',6,ochre)+r(4,i=>tap(2,i,b(15+84*i,26,78,84,j===i?milk:paper,7)+
          (k===i+1&&(h===2||show)?'':i===3?b(291,37,24,62,gold,2,ochre)+r(9,j=>l(291,45+j*6,300,45+j*6,ink,1.6)):tile(['pencil','book','work'][i],54+i*84,65,59))))+
          (h===1&&!show?tap(0,2,b(8,12,344,113,navy,6)+legend(180,71,'拿走一件 · 点此揭开',paper,291,20)):'')+
          ruler(1,k,1,4,142)+points(2,j,labels,166),'猜测 · '+labels[j]+'。先回忆原来的位置。',(k===j+1?'找到了。':'再看看第 '+k+' 格。')+'The '+labels[k-1]+' is missing.'];
      },['What is missing?','Look again.'],'验证记忆');return;
    }
    if(kind==='family'){
      const [prompts,answers,why]=args,lines=words(prompts),answersByPrompt=words(answers).map(Number);
      const roles=['grandma','grandpa','mother','father','me','sister','brother'];
      const X=[131,229,131,229,68,180,292],Y=[29,82,138];
      register('从 me 出发看示意家庭树，点人物切换取景框，再用录音里的亲属关系核对。上面两位是母亲的父母。',[
        C('听哪句',lines.map((_,i)=>'第 '+(i+1)+' 句')),R('人物',1,7,5,'号'),C('图注',['打开','遮住'])
      ],([j,v,h],show)=>{
        return [bg()+p('M131 29H229M180 29V52H131V82H229M180 82V109H68V137M180 109V137M180 109H292V137','none',teal,2.5)+
          r(7,i=>tap(1,i+1,label(X[i],Y[i<2?0:i<4?1:2],94,!h||show?roles[i]:i===4?'me':String(i+1),i+1===v?ochre:navy)))+
          b(6,162,348,33,ivory,7)+lineText(180,184,lines[j],327,ink,17),
          '你在看第 '+v+' 号人物。'+(h&&!show?'先找到 me 再往上看。':'关系 · '+roles[v-1]+'。'),
          (v-1===answersByPrompt[j]?'指对了。':'应该指第 '+(answersByPrompt[j]+1)+' 号人物。')+why];
      },lines,'核对相片');return;
    }
  }
  function lib06({n,kind,args,register}){
    if(kind==='sprint'){
      const compare=n===0,improve=n===27,tie=n===303;
      const names=improve?['Last week','Today','Target']:['Jo','Kim','Lee'];
      const lines=compare?['Jo runs faster than Kim.','Kim runs as fast as Jo.','Jo runs more slowly than Kim.']:
        improve?['We ran the same distance.','The course was shorter today.']:
        tie?['Equal times share a place.','The next place is skipped after a tie.']:['Jo finished in ten seconds.','Lee finished in twelve seconds.'];
      const views=compare?['更快','一样快','更慢']:improve?['同为 60 米','今天 40 米']:tie?['按用时','看名次']:['读 Jo','读 Kim','读 Lee'];
      register(['拖动秒针看三人跑同样的距离，改变 Kim 的用时，判断 Jo 相比 Kim 跑得怎样。','把今天的用时调低，再改跑道长度。分清总用时和同程进步，目标线单独标示。','把 Kim 调到与 Jo 或 Lee 同时冲线，再按并列规则排名。这里采用竞赛排名。','拖动回放，先找到某个人过线的瞬间，再从表上读出用时，核对姓名与单位。'][compare?0:improve?1:tie?2:3],[
        R('回放',0,14,7,' s'),R(improve?'今天用时':'Kim 用时',8,14,9,' s'),C(improve?'训练距离':compare?'Jo 相比 Kim':tie?'结果表':'看谁',views)
      ],([s,k,c],show)=>{
        const secs=[10,k,improve?9:12],ds=[60,improve&&c?40:60,60],rank=i=>1+secs.filter(v=>v<secs[i]).length;
        const who=compare?Math.sign(10-k)+1:0;
        const art=bg(mint)+r(3,i=>{
          const y=30+48*i,x=82+ds[i]*3.28*Math.min(1,s/secs[i]),end=82+ds[i]*3.28,done=s>=secs[i];
          return b(4,y-24,352,46,'#fffaf2',5)+b(80,y-21,end-74,40,'#c96449',4)+
            r(3,j=>l(81+j*ds[i]*.82,y-20,81+j*ds[i]*.82,y+18,'#fce4be',1.4,'3 4'))+
            r(8,j=>b(end-6+(j%2)*5,y-21+j*5,5,5,paper,0)+b(end-6+(1-j%2)*5,y-21+j*5,5,5,ink,0))+
            legend(42,y+4,names[i],ink,66,14)+
            (done?d(x,y-1,17,gold):'')+tile('run',x,y-2,32)+
            legend(325,y+4,(show||done)?tie&&c?'#'+rank(i):secs[i]+' s':'…',navy,50,15);
        })+ruler(0,s,0,14,163)+legend(180,193,s+' s  ·  '+ds.join(' / ')+' m',ink,300,15);
        const msg=compare?'Jo '+(who===0?'更快':who===1?'与 Kim 一样快':'更慢')+'。':improve?'上次 10 s，今天 '+k+' s。':tie?'Jo、Kim、Lee 的名次为 '+[0,1,2].map(rank).join('、')+'。':names[c]+' finished in '+secs[c]+' seconds.';
        return [art,'已冲线 '+secs.filter(v=>s>=v).length+' 条记录。'+(improve?'第三条是目标示意。':tie?'用时相同时点看名次。':'假设全程匀速。'),
          compare?(c===who?'判断正确。':'请再看冲线顺序。')+lines[who]+' '+msg:
          improve?msg+(c?'距离不同，不能直接用少了几秒说明进步。':k===10?'Same time.':k<10?'Faster by '+(10-k)+' s.':'Slower by '+(k-10)+' s.'):
          tie?msg+'并列者占用相应位置。1、1 后接 3。':msg+' 回放时刻和这名选手的最终成绩须分开。'];
      },lines,'回读成绩');return;
    }
    if(kind==='measure'){
      const plant=n===305,alt=n===176,lines=plant?['Which is the tallest tree on plot A?','Which is the tallest tree in both plots?']:
        alt?['The summit is nine hundred metres above sea level.','How high is it above the base?']:['How tall is Jo?','How tall is Tim?'];
      const options=plant?['仅 A 区','两区合看']:alt?['从海面','从山脚']:['Jo','Tim'];
      register(plant?'拖动横线找最高的树。把范围缩到 A 区，比较最高级句子里的主语是否改变。':alt?'拖动读数线量山峰。从海面读海拔，再以山脚为起点量高差，核对 above 后面的参照。':'点名字换人，把横线移到头顶，读出身高和单位。试试改用米回答。',[
        C(plant?'取样范围':alt?'量起点':'人物',options),R('读数线',0,plant?10:alt?1000:180,plant?6:alt?600:100,plant?' m':alt?' m':' cm',plant?1:alt?100:10),C('标记',plant?['估一估','标树高']:alt?['标高','标差']:['厘米','米'])
      ],([j,k,h],show)=>{
        const base=159,unit=plant?12:alt?.12:.67,fmt=v=>(h&&!plant&&!alt?(v/100).toFixed(2)+' m':v+(alt||plant?' m':' cm'));
        const y=v=>base-unit*v,expected=plant?[7,9][j]:alt?900:[130,150][j],answer=expected-(alt&&j?300:0);
        const art=bg(sky)+b(0,base,360,41,alt?blue:mint,0)+
          (plant?r(3,i=>{const x=95+89*i,v=[7,5,9][i];return b(x-39,34,79,124,i===2&&!j?'#ced9de':paper,9)+
            tree(x,159,v*unit/41)+legend(x,184,(i===2?'B':'A')+(i+1)+(show||h?' · '+v+' m':''),ink,80)}):
          alt?p('M60 159L107 123H147L205 51L241 116L272 138L319 159Z','#64a389',jade,2)+p('M179 83L205 51L226 89L207 78L194 93Z',ivory)+
            l(44,123,289,123,red,1.7,'5 3')+legend(127,115,'300 m',ink,66)+legend(179,183,'sea level · 0 m',paper,200)+
            (h?l(264,51,264,j?123:159,navy,4)+d(264,51,5,gold)+d(264,j?123:159,5,gold):''):
          r(2,i=>tap(0,i,person(124+i*107,base,i===j?jade:blue,[130,150][i]*unit/41)+label(124+i*107,180,91,options[i],i===j?jade:navy))))+
          r(plant||alt?6:7,i=>{const v=i*(plant?2:alt?200:30);return legend(24,y(v)+4,v,ink,42,12)+l(44,y(v),53,y(v),ink,1.5)})+
          l(53,39,53,base,ink,2)+l(53,y(k),315,y(k),red,2.2)+grip(317,y(k),1,-unit,true)+
          label(180,17,215,options[j]+' · '+fmt(k-(alt&&h&&j?300:0)));
        return [art,'标尺读数 '+fmt(k)+'。'+(alt&&h&&j?'相对山脚 '+fmt(k-300)+'。':'请对照横线与顶部。'),
          (expected===k?'量到了。':'把横线移到 '+fmt(expected)+' 再试。')+(plant?(j?'B3 is the tallest in both plots.':'A1 is the tallest on plot A.'):alt?'The summit is '+fmt(answer)+' above '+(j?'the base.':'sea level.'):options[j]+' is '+fmt(answer)+' tall.')];
      },lines,'核对刻度');return;
    }
  }
  function lib07({n,kind,args,register}){
    if(kind==='poll'){
      const [choice,sample,explain,a,b0]=args;
      const lines=['We asked '+sample+'.','Six chose '+choice+'.','What about the other group?'];
      register('点人数方格调整选中人数，再改受访总数。点统计条切换人数和百分比。把第二组也纳入时，想想结论能说到哪里。',[
        R('A 组选中',0,10,6,'人'),R('A 组受访',10,20,10,'人',2),C('看哪一列',['人数','比例']),C('范围',['只报 A','两组合看'])
      ],([k,m,pc,g],show)=>{
        const u=k+g*Number(a),v=m+g*Number(b0),val=(x,y)=>pc?(x/y*100).toFixed(1).replace(/\.0$/,'')+'%':x+' of '+y;
        const block=(x,y,q,all,id)=>b(x,y,165,107,id&&!g?'#e1e9ed':paper,8)+legend(x+83,y+19,(id?'B':'A')+' · '+val(q,all),ink,148,16)+
          r(all,i=>{
            const xx=x+15+15*(i%10),yy=y+40+24*Math.floor(i/10),on=i<q;
            const dot=person(xx,yy+9,on?id?navy:jade:'#aebec3',.47)+(on?d(xx,yy,2.3,paper):'');
            return !id&&i<10?tap(0,i+1,dot):dot;
          })+tap(2,1-pc,b(x+9,y+85,147,13,'#d3e1e5',6)+b(x+9,y+85,147*(pc?q/all:q/20),13,id?navy:jade,6));
        return [bg()+lineText(180,23,lines[0],330,ink,16)+block(10,34,k,m,0)+block(185,34,+a,+b0,1)+
          label(180,163,274,(g?'A + B':'A')+' · '+choice+' · '+val(u,v))+
          legend(180,193,pc?'每条满格 = 100%':'每条满格 = 20 人',ink,240,13),
          '第 2 句是原报告。图上 '+(g?'两组':'A 组')+' 合计 '+u+' 人选择。'+(k===6&&!g?'选中数与原报告相符。':'按新范围和人数重写一句。'),
          u+' out of '+v+' chose '+choice+'. '+explain+' '+(k/m>+a/+b0?'A 的比例更高。':k/m===+a/+b0?'两组比例相同。':'B 的比例更高。')];
      },lines,'核对样本');return;
    }
    if(kind==='stock'){
      const [item,singular,plural,text,count,why]=args,lines=words(text),ans=words(count).map(Number);
      const group=n===32,dozen=n===44,limit=n===80,code=n===177,one=n===36,field=n===278;
      const options=field?['记到','未观察']:one?['There is','There are']:limit?['在苗圃','去别处']:code?['读编号','读数量']:dozen?['按十捆','逐个数']:group?['每组','全场']:['按食物','按份'];
      register(dozen?'点录音标签听英语数词。拖动总数，看十个一捆后还余几个，再换成逐个排列。':
        '先听一条记录。拖动黄钮改变实物，点上方切换查看角度。'+why,[
        C('查看',options),R(group?'每组数量':'数量',0,dozen?60:group?5:10,dozen?14:3,'个'),C('听哪句',lines.map((_,i)=>'第 '+(i+1)+' 句'))
      ],([j,v,k],show)=>{
        const groups=group?3:1,sum=group&&j?v*3:v,xp=group?3:code?205:12;
        const draw=dozen?r(v,i=>{const a=i%10,h=Math.floor(i/10);return j?d(38+(i%15)*20,66+Math.floor(i/15)*19,6,h%2?navy:jade):
          b(39+49*h+a*1.2,64+a*5,31,9,h<Math.floor(v/10)?navy:orange,2,ink,1.2)+(a===9?b(47+49*h,62,14,59,gold,3)+legend(54+49*h,99,10,ink,14,11):'') }):
          field&&j?b(42,45,276,73,'#d6dfe3')+legend(180,88,'—   no visit',navy,202,20):
          r(groups,g=>{const x=xp+g*115,w=group?110:code?144:336;
            return b(x,45,w,78,limit&&j?'#ffe4d3':paper,7,group&&(!j&&g===0||j)?jade:teal,1.5)+
            r(v,i=>tile(item,x+(i%(group?3:5)+.5)*w/(group?3:5),65+Math.floor(i/(group?3:5))*37,code?27:35))})+
          (code?tile('bus',93,86,90)+label(165,84,64,17+'',j?navy:ochre):'');
        const ref=ans[k],match=field&&j?ref<0:ref===v;
        const read=field&&j?'—':code&&!j?'No. 17':one?options[j]+' '+v+' '+(v===1?singular:plural):
          group&&j?groups+' × '+v+' = '+sum:dozen?Math.floor(v/10)+' × 10 + '+v%10+' = '+v:
          n===53&&!j?'rice':sum+' '+(sum===1?singular:plural);
        return [bg()+points(0,j,options)+draw+ruler(1,v,0,dozen?60:group?5:10,139)+
          b(8,157,344,39,ivory,5)+lineText(180,181,lines[k],325,navy,16),read+'。'+(field&&j?'没有到场，调数量不会改变此格。':'听完再与图中数值比较。'),
          (match?'数量记录相符。':ref<0?'这次没有观察。':'这句给出的'+(group?'每组':'')+'数量是 '+ref+'。')+
          (one?'图中应说 '+(v===1?'There is one '+singular:'There are '+v+' '+plural)+'.':limit?(j?'地点超出许可范围。':'地点符合许可范围。'):why)];
      },lines,'核对记录');return;
    }
    if(kind==='bill'){
      const [item,what,q1,q2,notes]=args,lines=words(notes),buyers=['Jo','Kit'],paid=n===40,offers=n===25;
      register('点购物篮增添一件，拖动数量调到目标。切换'+(paid?'垫款人，核对钱从谁手里付出，最后由谁承担。':offers?'摊位，听完两段报价，比较同一数量的应付总价。':'小票，核对单件价格、件数和修改后的合计。'),[
        R('拿取',1,6,2,'件'),C(paid?'柜台付款':offers?'摊位':'小票',paid?buyers:offers?['A','B']:['第一次','更正后']),C('查看',['清点','结账'])
      ],([v,k,open],show)=>{
        const price=offers?[+q1,+q2][k]:+q1,total=price*v,charge=paid&&k?total:0,goal=offers||paid?3:k?+q2:1;
        const summary=paid?'柜台付款 '+buyers[k]+'，约定由 Jo 全额承担。':offers?'A 共 '+(+q1*v)+' 元，B 共 '+(+q2*v)+' 元。':'袋里有 '+v+' 件。';
        return [bg()+tap(0,v%6+1,b(12,11,174,125,ivory,8)+p('M18 62H180L158 123H40Z','#d9aa6e',ochre,2)+
          r(v,i=>tile(item,54+43*(i%3),40+45*Math.floor(i/3),43))+b(22,91,155,12,gold,4)+legend(99,119,'+ 1',ink,91,15))+
          b(196,7,157,134,paper,7)+legend(275,29,what,ink,133,16)+l(205,38,340,38,teal,1.4,'4 3')+
          legend(274,61,'¥'+price+'  ×  '+v,navy,138,17)+legend(274,88,open||show?'¥'+total:'?',jade,137,22)+
          legend(274,120,paid?buyers[k]+' paid':offers?'Shop '+(k?'B':'A'):k?'Update':'First',ink,138)+
          ruler(0,v,1,6,154)+lineText(180,190,lines[k],336,navy,15),summary+(v===goal?'数量已对上。':'核对目标件数。'),
          (goal===v?'这次':'按图中数量')+'共计 '+total+' 元。'+(paid?(charge?'Jo pays Kit back '+charge+' yuan.':'Jo paid. No money is owed.'):offers?'I’ll take them from '+(+q1<+q2?'A':'B')+', please.':n===164?'最终订 '+q2+' 件给班级，共 '+(+q1*q2)+' 元。':'一件 '+q1+' 元，合购 '+q2+' 件共 '+(+q1*q2)+' 元。')];
      },lines,'结清小票');return;
    }
  }
  function lib08({n,kind,args,register}){
    if(kind==='junction'){
      const land=n===263,update=n===152,look=n===282||n===296,locations=land?['hill','lake','forest']:['school','store','museum'],keys=locations.map(v=>v==='store'?'shop':v);
      const lines=land?['Walk north to the lake.','Turn west to reach the hill.','Follow the east path to the forest.']:
        update?['At the shop, turn left for the school gate.','Change of plan. Turn right at the shop for the museum.']:
        n===296?['Look north. The school is on your left.','The school is on your right when you face south.']:
        look?['Face north. The museum is on your right.','Now face south. Which side is the museum on?']:
        ['Go straight to the shop.','Turn right at the shop.','Stop at the museum.'];
      const turns=land?['west','north','east']:['left','straight','right'];
      register(look?'点指南针换朝向，街道和建筑保持不动。以路口的人为参照，预测'+(n===296?'学校':'博物馆')+'会落在哪一侧。':
        '从下方出发，拖动进度钮，抵达路口后点目的地改方向。'+(update?'听更新后从路口重走一遍，确认新的入口。':'边走边核对路标和终点。'),[
        R('脚步',0,8,4,'步'),C('方向',turns,1),C(look?'观察者':update?'指路版本':'显示',look?['朝北','朝南']:update?['原路线','新路线']:['地标','英文图例'])
      ],([v,j,k],show)=>{
        const face=look&&k?-1:1,goal=land?2:look?1+face*(n===296?-1:1):update?k?2:0:2;
        const route=look?(j-1)*face+1:j,dist=look?0:Math.min(v-4,0),s=Math.max(v-4,0)/4;
        const X=[43,180,317],Y=[108,47,108],x=180+(route-1)*137*s,y=108-dist*15+(Y[route]-108)*s;
        const art=bg('#c6e6c6')+r(4,i=>tree(60+(i%2)*232,150+(i>1?13:0),.44))+
          l(18,108,343,108,paper,29)+l(180,41,180,169,paper,29)+
          l(24,108,335,108,'#bfad89',1.3,'4 6')+l(180,43,180,167,'#bfad89',1.3,'4 6')+
          r(3,i=>tap(1,look?(i-1)*face+1:i,tile(locations[i],X[i],Y[i]-25,42)+
            legend(X[i],Y[i]+23,keys[i],ink,81,14)))+
          (look?tap(2,1-k,at(69,29,d(0,0,21,ivory,teal,1.5)+p('M0-16L9 10L0 5L-9 10Z',red),1,face===1?0:180)):
          legend(69,27,'N ↑',ink,50,15))+
          l(180,168,180,Math.max(108,y),jade,5)+l(180,108,x,Math.min(y,108),jade,5)+
          (look?at(180,108,p('M0 -21L6-11H-6Z',red),1,k*180):'')+
          d(x,y,11,gold,ink,2)+d(x,y,4,navy)+
          (show?d(X[(goal-1)*face+1],Y[(goal-1)*face+1],14,'none',red,3):'')+
          label(285,23,127,(!look&&!update&&!k)?v+' steps':turns[j])+
          ruler(0,v,0,8,184);
        return [art,(look?'固定在路口，标线表示相对朝向。':v<4?'还没到路口。':v===4?'到路口，选择方向。':'已从路口走了 '+(v-4)+' 步。')+'路线通向 '+keys[route]+'。',
          (goal===j?'方向正确。':'应选 '+turns[goal]+'。')+(look?'Facing '+(face===1?'north':'south')+', the '+(n===296?'school':'museum')+' is on your '+turns[goal]+'.':update?lines[k]:lines.at(-1))+(v<8?' 把进度推到 8，核对终点。':'')];
      },lines,'追踪路线');return;
    }
    if(kind==='distance'){
      register('拉动村庄的位置，在地图下方用比例尺对齐两地。切换非等比图，检查哪一种图允许根据图面推算实地距离。',[
        R('图面距离',1,5,3,' cm'),C('图纸',['按比例','示意图']),C('图例',['1 cm = 2 km','1 cm = 5 km'])
      ],([v,j,k],show)=>{
        const step=[2,5][k],x=44+54*v;
        return [bg(mint)+p('M157 0Q221 49 191 100T213 200','none','#80c2e9',21)+
          r(6,i=>tree(30+55*i,145,.52))+tile('home',44,69,52)+tile('school',x,69,52)+
          l(44,99,x,99,ochre,6)+l(44,99,x,99,ivory,2,'6 5')+grip(x,99,0,54)+
          label(180,21,241,j?'Sketch · not to scale':'Map · 1 cm = '+step+' km')+
          b(37,152,286,40,paper,3)+r(5,i=>b(44+54*i,158,54,9,i%2?ivory:navy,0,ink))+
          r(6,i=>legend(44+54*i,185,i+(i===5?' cm':''),ink,43)),v+' cm on paper. '+(j?'图例停用。':'每一格代表 '+step+' km。'),
          j?'Not to scale. 纸上仍可量长度，但不能据此推出实地距离。':v+' × '+step+' = '+v*step+' km. 这里只比较两点间的直线距离。'];
      },['The map shows two kilometres per centimetre.','The sketch is not to scale.'],'读出距离');return;
    }
    if(kind==='rooms'){
      const sign=n===170,build=n===171,lines=sign?['Read in the library.','Paint in the art room.','Eat in the dining hall.']:
        build?['We read there. Reading room.','We learn there. Classroom.','We paint in the art room.']:
        ['Go to room twelve on the ground floor.','Room twenty-one is on the first floor in this building.','The reading room is upstairs on the second floor.'];
      const rooms=['classroom','dining hall','art room','music room',build||!sign?'reading room':'library','gym'],labels=['ground','first','second'];
      const keys=['school','meal','paint','piano','book','sport'],target=sign?[4,2,1]:build?[4,0,2]:[1,2,4];
      register('本楼按英式标注。上下移动电梯，再点门进入。换一条指令，按'+(sign?'活动找到标牌。':build?'构词和房间用途找门。':'楼层和门牌交叉核对。'),[
        R('电梯',0,2,1,'层'),C('房门',['左门','右门']),C('任务',['一','二','三'])
      ],([v,k,j],show)=>{
        const current=v*2+k;
        return [bg(sky)+r(3,i=>{
          const y=121-55*i;
          return tap(0,i,label(49,y+23,78,labels[i],i===v?jade:navy))+
            r(2,a=>{
              const m=i*2+a,x=96+a*108;
              return tap(1,a,b(x,y,104,49,current===m?milk:paper,6,current===m?ochre:teal,1.4)+
                tile(keys[m],x+25,y+18,29)+legend(x+69,y+23,(i+1)*10+a+1,navy,47,17)+legend(x+52,y+43,rooms[m],ink,98,13));
            });
        })+l(333,27,333,146,navy,4)+grip(333,144-v*55,0,-55,true)+lineText(180,192,lines[j],338,ink,15),
          labels[v]+' floor · '+rooms[current]+'。点击楼层或拖动右侧电梯。',(current===target[j]?'到达。':'还要继续找。')+'Room '+((Math.floor(target[j]/2)+1)*10+target[j]%2+1)+' · '+rooms[target[j]]+' · '+labels[Math.floor(target[j]/2)]+' floor.'];
      },lines,'核对门牌');return;
    }
    if(kind==='photos'){
      const lines=n===181?['Both photos show Library Street.','Is there a date on the back?']:['The library was already here in May.','In June, the new bus stop is visible to its right.'];
      register('拖动两张街景之间的分界。让阅览室的屋脊接起来，再看站牌。试着改拍摄角度或遮住日期，判断能否推出变化顺序。',[
        R('早期画面',0,100,44,'%'),C('取景',['同机位','向右移']),C('题签',['附日期','缺日期'])
      ],([v,k,j],show)=>{
        const x=3.6*v,art=i=>bg(i?sky:'#eee2ca')+at(i&&k?-73:0,0,b(0,106,456,94,i?'#9fce9a':'#b7c197',0)+
          b(0,128,456,40,'#6f8696',0)+l(0,148,460,148,paper,2,'14 11')+
          r(4,m=>tree(14+m*85,116,1.2))+b(50,66,115,53,paper,2)+p('M44 66H171L107 39Z',ochre)+b(99,87,19,32,navy,1)+
          r(4,h=>b(58+h*22+(h>=2?24:0),78,11,15,sky,0,navy,1))+
          (i?l(243,79,243,124,ink,3)+b(223,56,40,39,blue,4)+tile('bus',243,74,31):'')+tile('home',381,89,69));
        return [art(1)+'<svg x="0" y="0" width="'+x+'" height="200" overflow="hidden">'+art(0)+'</svg>'+
          label(57,19,98,j?'A':'May')+label(302,19,98,j?'B':'June')+l(x,0,x,200,red,2.6)+grip(Math.max(16,Math.min(344,x)),103,0,3.6)+
          legend(180,190,'Library Street',ink,271,17),
          'A 占 '+v+'%。'+(k?'屋脊与树没有对齐。':'两张图使用同一机位。'),
          (j?'日期不全，无法确定先后。':'同年 May 早于 June。')+(k?'先对齐共同取景区。':'移动分界核对站牌位置。')+(!k&&!j?'A bus stop appears in the June photo. 照片无法确定建站当天。':'')];
      },lines,'比对两期');return;
    }
  }
  function lib09({n,kind,args,register}){
    if(kind==='anatomy'){
      const human=n===51||n===8,plant=n===250,retell=n===1;
      const names=plant?['root','stem','leaf','flower']:human?['hand','ear','eye','mouth']:['wing','foot','eye','beak'];
      const lines=words(args[0]),answers=words(args[1]).map(Number);
      const focus=plant?[[155,156],[155,110],[105,86],[155,43]]:human?[[78,85],[106,53],[136,45],[147,73]]:[[115,101],[149,144],[178,60],[209,77]];
      const scene=plant?b(0,136,360,64,'#c59768',0)+r(7,i=>l(155,131,102+i*17,159+(i%3)*10,ivory,3))+
        l(155,49,155,142,jade,6)+at(151,96,tile('leaf',-37,0,73),1,29)+tile('leaf',184,114,58)+
        r(7,i=>at(155,43,ellipse(0,-17,13,17,orange,ochre),1,i*360/7))+d(155,43,14,gold,ochre):
        human?b(105,90,85,96,teal,20)+l(119,103,87,127,jade,19)+l(87,127,75,94,jade,18)+at(76,82,tile('hand',0,0,51),1,-14)+
        ellipse(147,55,44,42,'#ffc794',ochre)+ellipse(104,53,8,12,'#ffd294',ochre)+
        p('M104 45Q102 4 143 7Q189 3 191 42L160 27L134 34L126 23Z',ink)+d(134,46,4,ink)+d(161,46,4,ink)+
        p('M137 71Q147 80 157 71','none',red,3):
        b(0,143,360,57,'#c2e7f4',0)+r(4,i=>l(8+55*i,153+14*(i%2),43+55*i,153+14*(i%2),paper,3))+
        r(2,i=>l(121+i*26,119,121+i*26,144,ochre,4)+ellipse(126+i*26,144,11,5,orange))+
        ellipse(128,103,61,31,ivory,ochre)+p('M153 109Q121 62 47 84Q93 132 153 109Z',gold,ochre,2)+
        p('M143 93Q161 80 146 58Q154 28 182 48L191 86L172 109Z',teal)+d(168,63,26,jade)+d(179,59,7,paper)+d(180,59,3,ink)+p('M188 67Q209 78 226 74Q215 90 191 82Z',orange,ochre,2);
      register('点图中位置或英文标签。可先关上词签，听一句，找到'+(plant?'结构。根和茎的交界在地面附近。':human?'提到的部位，自己也指一指。':'动作对应的部位，再换一句介绍这只鸭子。'),[
        C('听第几句',lines.map((_,i)=>''+(i+1))),C('选择',names),C('词签',['带词','只看图'])
      ],([j,v,h],show)=>{
        const [x,y]=focus[v],correct=answers[j];
        return [bg(plant?sky:pale)+scene+
          l(x,y,263,26+39*v,navy,1.7,'4 3')+
          r(4,i=>tap(1,i,d(...focus[i],14,v===i?'#fff5ad55':'#ffffff22',show&&i===correct?jade:v===i?red:paper,v===i?3:1.3)+
            label(305,26+39*i,92,h&&!show?i+1+'':names[i],i===v?ochre:navy)))+
          b(6,166,348,31,ivory,7)+lineText(180,187,lines[j],332,ink,16),h?'先听，再点出位置。':'现在指着 '+names[v]+'。',(v===correct?'指对了。':'看看绿色圈。')+names[correct]+' · '+lines[j]+' '+args[2]];
      },lines,'确认部位');return;
    }
    if(kind==='basket'){
      const [keys,labels,items,cues,rel,why]=args,icons=words(keys),opts=words(labels),names=words(items),lines=words(cues),ans=words(rel).map(Number);
      const item=(i,x,y,s)=>icons[i]==='ruler'?at(x,y,b(-17,-5,34,10,gold,1,ochre)+r(7,j=>l(j*5-15,-5,j*5-15,0,ochre,1.4)),s/40,-40):
        icons[i]==='eraser'?at(x,y,b(-15,-8,30,16,'#e4727a',4,red)+b(-10,-8,16,16,blue,1),s/40,-39):
        icons[i]==='fork'?at(x,y,l(0,16,0,-3,navy,4)+l(-7,-3,7,-3,navy,3)+r(3,j=>l(j*7-7,-16,j*7-7,-3,navy,3)),s/40,14):
        icons[i]==='spoon'?at(x,y,l(0,16,0,-5,navy,4)+ellipse(0,-10,6,9,navy),s/40,14):
        icons[i]==='teacher'?person(x,y+s/2,blue,s/42):tile(icons[i],x,y,s);
      const give=n===81||n===193||n===188,missing=n===207||n===235,door=n===187;
      register('点选要听的一句。'+(missing?'拖动遮片查看局部，选出缺失的图。':give?'点下方物品，把它递到人物手边。':door?'听口令，把下面选中的东西打开。':'从下方取一张图，给上面的线索配图。')+'也可以遮住英文再听。',[
        C('任务',lines.map((_,i)=>'第 '+(i+1)+' 句')),C('选取',opts),R(missing?'揭开':'移入',0,100,missing?35:70,'%')
      ],([k,v,h],show)=>{
        const x0=(v+.5)*356/opts.length+2,x=x0+(258-x0)*h/100,y=151-76*h/100;
        const goal=ans[k],w=356/opts.length;
        const intro=give?person(117,107,teal,1.66)+l(127,75,161,81,jade,10)+d(165,82,7,'#ffc793')+l(170,82,219,82,ochre,2,'3 4'):
          missing?b(52,36,114,75,ivory,7)+item(goal,108,73,68)+b(51+1.14*h,34,114-1.14*h,79,navy,1):
          tile(n===191||n===192?'tag':door?'key':'lens',115,74,58)+l(151,74,218,74,teal,3,'4 4');
        const moved=h===100||show;
        return [bg()+lineText(180,24,lines[k],335,navy,16)+intro+
          b(222,38,72,70,moved?milk:paper,8,show?(goal===v?jade:red):teal,2)+
          r(opts.length,i=>tap(1,i,b(4+w*i,140,w-5,56,i===v?milk:paper,8,i===v?ochre:teal)+
            (i!==v||!h||missing?item(i,(i+.5)*w,158,33):'')+legend((i+.5)*w,191,opts[i],ink,w-10,14)))+
          (missing?item(v,258,74,62):h?item(v,show?258:x,show?74:y,show?57:33+h*.21):'')+
          (door?at(224,109,b(0,-70,70,70,'#b37d48',2,ochre)+d(55,-32,4,gold),1,-(show?90:h*.9)):'')+ruler(2,h,0,100,125),
          (missing?'仔细看左侧露出的部分。':'已选 '+names[v]+'，移到终点查看。')+' '+(show?why:''),
          (goal===v?'找对了。':'再听一次，应该选 '+names[goal]+'。')+lines[k]+' '+why];
      },lines,'核对线索');return;
    }
  }
  function lib10({n,kind,args,register}){
    if(kind==='pitch'){
      const [spec,why]=args,items=words(spec).map(s=>s.split(':')),lines=items.map(x=>x[0].replaceAll('~','')),options=['上扬','下降','先升后降'];
      register('选择一句，从左至右拖动指针跟读，末尾试着换方向。'+why+' 曲线是读法示意，不是本机语音的测量结果。原题以原录音为准。',[
        C('句子',lines.map((_,i)=>'第 '+(i+1)+' 句')),R('跟读位置',0,100,75,'%'),C('调型',options)
      ],([k,h,j],show)=>{
        const y=(m,v)=>m===2?115-69*Math.sin(v*Math.PI):v<.53?86-14*Math.sin(v*5.7):84+(v-.53)*(m?91:-95);
        const wave=(m,c,ghost)=>r(32,i=>l(24+i*9.7,y(m,i/32),24+(i+1)*9.7,y(m,(i+1)/32),c,ghost?2.1:4.3,ghost?'3 4':''));
        const marks=items[k][0].split('~'),correct=+items[k][1];
        return [bg()+card(8,7,344,133)+lineText(180,31,lines[k],325,ink,17)+
          r(3,i=>l(20,52+36*i,340,52+36*i,sky,1,'5 5'))+
          (show?wave(correct,jade,true):'')+wave(j,coral,false)+
          d(24+3.104*h,y(j,h/100),7,gold,ink,2)+ruler(1,h,0,100,148)+points(2,j,options,166),
          '在 '+marks[1]+' 附近听语气变化。'+(show?'实线是选择，虚线是参考。':'当前读法 · '+options[j]+'。'),
          (j===correct?'与示例相符。':'可以跟着虚线再读。')+items[k][2]+' '+why];
      },lines,'叠上参考线');return;
    }
    if(kind==='phrases'){
      const [spec,clue]=args,rows=words(spec).map(v=>v.split(':')),lines=rows.map(v=>clean(v[0])),focus=n===61||n===249||n===285;
      register(focus?'拖动重音标记，依次强调不同成分。再读情境提示，找到要更正或强调的词。本机朗读只供核对文字，重音以原题为准。':
        '拖动停顿标记，读一遍两边的意思。点开配对看提示，再判断停顿有没有把紧密相连的词分开。',[
        C('情境',lines.map((_,i)=>'第 '+(i+1)+' 句')),R(focus?'强调哪组':'在第几组之后停',1,focus?4:3,2,'组'),C('提示',['先试','看配对'])
      ],([k,v,h],show)=>{
        const [s,num,note,explain]=rows[k],groups=s.split('~').map(v=>v.trim()),j=+num;
        const x=i=>focus?53+(i-1)*85:10+85*i;
        return [bg()+legend(180,28,note,navy,329,16)+r(4,i=>{
          const a=i+1,pos=52+85*i;
          return tap(1,Math.min(a,focus?4:3),b(pos-41,54,82,44,focus?a===v?gold:paper:a<=v?sky:milk,6)+
            lineText(pos,81,groups[i],77,ink,16)+
            (focus?b(pos-18,a===v?36:45,36,a===v?16:7,a===v?coral:teal,4):''));
        })+(focus?'':l(x(v),44,x(v),109,red,3))+
        l(x(1),126,x(focus?4:3),126,teal,3)+grip(x(v),126,1,85)+
        (h||show?legend(180,167,explain,jade,326,15):legend(180,167,clue,ink,330,15)),
          (focus?'重读第 '+v+' 组':'在第 '+v+' 组后停顿')+'。'+note,(j===v?'与示例一致。':'试试第 '+j+' 组。')+explain+' '+clue];
      },lines,'核对意群');return;
    }
  }
  function lib11({n,kind,args,register}){
    if(kind==='mime'){
      const signal=n===52,coach=n===201,opts=signal?['停下','举手','迈步']:coach?['跑','跳','游']:['坐下','起立','举笔'];
      const lines=signal?['Red. Stop.','Blue. Hands up.','Green. Go.']:coach?['Run.','Jump.','Swim.']:['Sit down.','Stand up.','Show me a pencil.'];
      register('听指令，选择动作，再拖动进度让小人从准备姿势做到位。'+(signal?'本游戏中按老师约定的颜色口令行动。':'可以先停在一半看手脚如何变化。'),[
        C('指令',['一','二','三']),C('动作',opts),R('进度',0,100,80,'%',5)
      ],([k,v,h],show)=>{
        const phase=h/100,run=coach&&v===0||signal&&v===2,jump=coach&&v===1,swim=coach&&v===2,up=signal?v===1:!coach&&v===2,sit=!coach&&!signal&&!v;
        const turn=swim?74*phase:0,wave=run||swim?Math.sin(phase*2.5*Math.PI):0;
        const x=156+(run||swim?95*phase:0),y=111+(sit?22*phase:0)-(jump?48*Math.sin(Math.PI*phase):0);
        const limb=(i,c)=>{
          const ax=i*16+(swim?9:run?25:0)*i*wave,ay=up||swim||jump?-58*phase:5;
          const bx=13*i+(sit?24*phase:run?wave*i*18:0),by=sit?41-21*phase:41;
          return p('M'+9*i+' 0L'+bx+' '+(by-21)+'L'+(run?bx-8:bx)+' '+by,'none',c,8)+
            l(i*11,-24,ax,ay,c,8)+d(ax,ay,5,'#ffc284',ochre)+
            (up&&!signal&&i===1?tile('pencil',ax+10,ay-6,29):'');
        };
        return [bg(sky)+b(0,149,360,51,swim?'#76b9dd':mint,0)+
          (!signal&&!coach?b(125,134,49,8,ochre,2)+l(130,138,130,153,ink,4)+l(170,138,170,153,ink,4)+l(126,96,126,138,ink,6):'')+
          (signal?b(27,16,52,122,ink,13)+r(3,i=>tap(0,i,d(53,40+i*37,15,i===k?[red,blue,jade][i]:'#657878',i===k?paper:ink,2.5)+legend(53,45+i*37,i+1,paper,26))):'')+
          at(x,y,limb(-1,navy)+limb(1,blue)+b(-15,-31,30,38,teal,9)+d(0,-44,14,'#ffcc9c',ochre)+d(5,-45,2,ink)+
            p('M-14-43Q-17-65 4-59L17-52Q3-46-4-48Z',ink),1,turn)+
          lineText(275,32,lines[k],156,ink,16)+ruler(2,h,0,100,176),
          '你在演示'+opts[v]+'。动作进度 '+h+'%。',(k===v?'动作相符。':'再试试“'+opts[k]+'”。')+' '+lines[k]];
      },lines,'核对口令');return;
    }
    if(kind==='greet'){
      const [a,b0,qa,reply,wording]=args,qs=words(qa),rs=words(reply),who=[a,b0],meet=n===56||n===186||n===190;
      const cues=[qs[0],rs[0],qs[1],rs[1]];
      register('点两位同伴切换谁先开口，沿下方时间带看对话。按当时的情境给另一人配一句回应，最后再回放。',[
        C('情境',meet?['相遇','离开']:['第一组','第二组']),R('对话进度',0,4,1,'格'),C('回答',rs)
      ],([i,v,j],show)=>{
        const from=i,to=1-i,dist=meet?Math.min(2,i?v:4-v)*25:0,pos=[105-dist,255+dist];
        const bubble=(side,y,text)=>b(10,y,340,30,paper,10)+at(pos[side],y+28,p('M-9 0L0 11L9 0',paper))+
          lineText(180,y+21,text,314,navy,16);
        return [bg(mint)+b(0,0,360,109,sky,0)+tile('school',180,113,72)+
          (v>=1||show?bubble(from,6,qs[i]):'')+(v>=3||show?bubble(to,49,rs[show?i:j]):'')+
          r(2,m=>tap(0,m,person(pos[m],133,m?navy:jade,1.17)+label(pos[m],149,82,who[m],m===from?jade:navy)))+
          ruler(1,v,0,4,181),who[from]+' 先开口，'+who[to]+' 回答。'+(v<3?'把对话推进到第 3 格看回答。':'试着换一句。'),
          (i===j?'回应合适。':'参考回应是 '+rs[i]+'。')+wording];
      },cues,'对照对话');return;
    }
    if(kind==='survey'){
      const [title,who,what,pics,mark,notes,why]=args,people=words(who),acts=words(what),keys=words(pics),data=words(mark),lines=words(notes),ability=['yes','no'];
      const options=title==='本领'?['能','不能']:title==='喜欢'?['喜欢','不喜欢']:data.filter((w,i,a)=>a.indexOf(w)===i);
      const pass=i=>title==='本领'||title==='喜欢'?ability.indexOf(data[i]):options.indexOf(data[i]);
      register('先点行名，再点列名或同一行的格子。按行和列核对'+title+'，再选记录。换一行保持列不动，看另一条线索是否会改变记录。',[
        C('行',people),C('列',acts),C('填入',options)
      ],([i,j,q],show)=>{
        const a=i*2+j,target=pass(a);
        return [bg()+r(2,m=>tap(1,m,b(98+m*128,4,122,39,m===j?milk:paper,6)+tile(keys[m],119+128*m,23,32)+legend(175+128*m,28,acts[m],ink,76,14)))+
          r(2,m=>tap(0,m,label(49,74+m*56,84,people[m],i===m?jade:navy)))+
          r(4,m=>{
            const x=98+m%2*128,y=49+56*Math.floor(m/2),value=show?options[pass(m)]:m===a?options[q]:'?';
            return tap(Math.floor(m/2)===i?1:0,Math.floor(m/2)===i?m%2:Math.floor(m/2),b(x,y,122,50,m===a?gold:paper,8,m===a?ochre:mint,2)+legend(x+61,y+31,value,navy,110,17));
          })+lineText(180,186,lines[a],330,ink,16),people[i]+' · '+acts[j]+' · '+options[q]+'。对应第 '+(a+1)+' 句。',(target===q?'填对了。':'这一格应填 '+options[target]+'。')+why];
      },lines,'打开记录');return;
    }
  }
  function lib12({n,kind,args,register}){
    if(kind==='reel'){
      const [spec,task,why]=args,rows=words(spec).map(v=>v.split('~')),lines=rows.map(v=>v[2]),N=lines.length;
      const starts=[[2,0,1],[1,2,0],[2,1,0],[1,0,2]],deck=N===4?[3,1,0,2]:starts[n%4];
      const clues=deck.map(i=>rows[i][1]);
      register(task+' 右侧是打乱的图卡。移动胶片，点选这一格应该接上的图，沿时间带逐格复述。需要时遮住英文。',[
        R('胶片',1,N,1,'格'),C('装入画面',clues),C('线索',['看这一格','回看前后'])
      ],([v,k,re],show)=>{
        const current=v-1,pick=deck[k],hit=pick===current,answer=rows[current],display=show?current:pick;
        const scene=rows[display][0].split('+');
        const frame=(i,x,y,w,h)=>b(x,y,w,h,i===v-1?milk:paper,7,i===current?ochre:teal,1.8)+
          tile(rows[i][0].split('+')[0],x+17,y+h/2,28)+legend(x+.6*w,y+h/2+5,rows[i][1],ink,w-36,15);
        const width=344/N;
        return [bg('#dbe8ea')+b(5,4,219,129,navy,8)+b(13,14,203,109,ivory,6)+
          r(13,i=>b(15+i*16,6,7,5,sky,1)+b(15+i*16,125,7,5,sky,1))+
          b(14,72,201,49,mint,4)+r(scene.length,i=>tile(scene[i],113+(i-(scene.length-1)/2)*89,58,77))+
          legend(114,112,rows[display][1],ink,186,16)+
          (re?r(N,i=>tap(0,i+1,frame(i,230,4+130*i/N,125,130/N-4))):
            r(N,i=>tap(1,i,b(230,4+130*i/N,125,130/N-4,i===k?gold:paper,6)+tile(rows[deck[i]][0].split('+')[0],250,3+(i+.5)*130/N,28)+
              legend(305,8+(i+.5)*130/N,clues[i],ink,85,14))))+
          b(6,136,348,32,paper,7)+lineText(180,157,lines[current],333,navy,15)+
          r(N,i=>tap(0,i+1,l(21+i*width,183,6+(i+1)*width,183,i<=current?jade:'#9eb9be',7)))+
          grip(9+width*(v-.5),183,0,width),
          '第 '+v+' 格 · 读第 '+v+' 句。'+(re?'右侧恢复原顺序，点图回找证据。':'试配 '+clues[k]+'。'),
          (hit?'接对了。':'这一格是“'+answer[1]+'”。')+why+' 故事顺序为 '+rows.map(v=>v[1]).join(' → ')+'。'];
      },lines,'接上原画面');return;
    }
  }
  function lib13({n,kind,args,register}){
    if(kind==='signal'){
      const road=n===261,lines=road?['Look for the crossing.','The light is green.','A car is still moving.','Wait.']:
        ['The sensor detects a person.','A signal is sent.','The lamp lights up.','The lamp stays dark.'];
      register(road?'在这张课堂模拟图上，按题设检查斑马线、行人灯和车况。拖动车并读标签，比较哪几个词会使模拟器保留 WAIT。实际通行听从现场指挥。':
        '把人移进或移出感应区。切换信号，分别记录有没有检测到人、发出信号和观察到灯亮。试试让灯保持暗。',[
        R(road?'车距示意':'人距示意',0,6,3,'格'),C(road?'标线':'线路',road?['无标线','斑马线']:['接通','断开'],1),C(road?'信号':'灯具',road?['红灯','绿灯']:['响应','不响应']),C(road?'模型车':'观察',road?['行驶','停稳']:['只看灯','显示路径'])
      ],([v,h,j,k],show)=>{
        const x=105+v*36,ok=road?!!h&&!!j&&!!k&&v>=2:v<=2&&!h&&!j,signal=v<=2&&!h;
        const art=road?bg(mint)+b(0,60,360,83,'#657884',0)+l(2,99,357,99,paper,2,'14 8')+
          (h?r(7,i=>b(69,64+11*i,68,6,paper,0)):'')+person(104,59,blue,.95)+
          tap(2,1-j,b(26,8,35,81,ink,10)+d(43,28,11,j?'#6a7574':red,paper)+d(43,64,11,j?jade:'#6a7574',paper))+
          tap(3,1-k,tile('toy',x,112,59)+(!k?l(x+21,114,x+42,114,gold,3):''))+
          label(232,33,142,ok?'ALL CHECKED':'WAIT',ok?jade:red):
          bg(ok?milk:sky)+b(0,133,360,67,mint,0)+p('M66 65L177 25V138L66 87Z',v<=2?'#ffd15c70':'#74aada40',teal)+
          (k||show?l(38,103,38,64,signal?jade:navy,3,'5 4')+l(38,64,56,64,signal?jade:navy,3,'5 4'):'')+
          b(50,57,23,27,navy,6)+d(62,71,6,v<=2?gold:paper)+
          (ok?d(35,109,30,'#ffcc6099'):'')+tile('lamp',35,111,39)+(!ok?b(15,91,40,40,'#142235bb',6):'')+
          person(x,134,teal,1.27)+label(262,29,159,k||show?signal?'signal sent':'no signal':ok?'on':'off',navy);
        const status=road?[h?'crossing':'no crossing',j?'green':'red',k?'stopped':'moving',v<2?'in the way':'clear zone']:
          [v<=2?'detected':'out of range',signal?'signal':'no signal',ok?'on':'off'];
        return [art+l(105,155,321,155,navy,2)+grip(x,155,0,36)+legend(180,190,status.join(' · '),ink,343,15),
          road?'本模型还要求车停在线外（距离至少 2 格）。':'题设感应范围为 0 至 2 格。'+(ok?'亮灯。':'灯未亮。'),
          road?(ok?'题设四项均满足。只说明通过了本题的条件检查。':'模型显示 WAIT。还需核对 '+[!h?'标线':'',!j?'灯色':'',!k?'车辆是否停稳':'',v<2?'停车位置':''].filter(Boolean).join('、')+'。'):
          (ok?'检测到人、信号传到、灯亮。':signal?'有信号但灯没有响应。':v<=2?'检测到了人，线路未传到。':'人还在感应区外。')+'不能单凭没有亮就推出附近无人。'];
      },lines,'检查条件');return;
    }
    if(kind==='passport'){
      const info=[['China','Asia','Beijing','Chinese','the Great Wall'],['France','Europe','Paris','French','the Eiffel Tower'],['Egypt','Africa','Cairo','Arabic','the pyramids at Giza']];
      const fields=['Country','Continent','Capital','Language','Landmark'],opts=n===260?fields.slice(0,4):info.map(z=>z[0]);
      const lines=n===260?['Find a country.','Find a continent.','Find a capital.','Find a language.']:n===150?['The wall is marked C on the key.','The tower is marked F.','Look for E by the pyramids.']:
        info.map(v=>'Look at '+v[4]+'.');
      const tower=p('M-56 39Q-16 8 -7-44H7Q16 9 56 39H23Q0 8-23 39Z','#9b6550',ink,2)+p('M-11-14H11M-29 7H29M0-43V-56','none',ink,4);
      register(n===260?'翻动国情卡，再沿卡面选一个字段，辨认当前词属于哪一类。语言栏只列一个示例。':'拖动图册，先看轮廓和听到的提示，再点国名。打开图例核对代码和拼写。',[
        R('图册',1,3,1,'页'),C('选择',opts),C(n===260?'抽取':'图例',n===260?fields.slice(0,4):['合上','展开'])
      ],([v,k,j],show)=>{
        const i=v-1,c=info[i],sel=n===260?j:i;
        return [bg(sky)+b(0,106,360,94,i===2?'#f0cb87':mint,0)+d(44,29,14,gold)+
          (i===0?tile('wall',103,75,125):i===1?at(103,81,tower):at(100,87,p('M-83 24L-47-39L0 24ZM-28 24L21-51L70 24Z','#edb259',ochre,2)+p('M21-51L35 24H70Z',ochre)))+
          label(101,20,42,c[0][0])+
          b(185,8,168,113,paper,8)+(n===260?legend(267,50,c[j],navy,153,22)+legend(268,86,show?fields[j]:'?',jade,149,16):
            (show||j?r(3,h=>legend(265,34+33*h,info[h][0][0]+' · '+info[h][0],h===i?jade:navy,147,17)):legend(267,70,'?',navy,129,28)))+
          ruler(0,v,1,3,143)+points(1,k,opts,165),n===260?'第 '+v+' 页 · '+c[j]+'。':'第 '+v+' 页 · '+c[4]+'。',(k===sel?'核对正确。':'再看图例。')+(n===260?fields[j]+' · '+c[j]+'。':c[4]+' · '+c[0]+'。')+'这里的五个字段是不同种类的信息。'];
      },lines,'确认图册');return;
    }
    if(kind==='look'){
      register('两人都可以戴上帽子，分别改变眼镜与衣服颜色。拖动中间的镜片，只看左右都具备的特征，再用 but 说出不同。',[
        C('Jo',['眼镜','不戴']),C('Tim',['眼镜','不戴'],1),C('衣服',['同色','不同色'],1),R('对照镜',0,2,1,'处')
      ],([a,u,k,v],show)=>{
        const both=!a&&!u,contrast=a!==u,words=both?'Both wear glasses.':!contrast?'Neither wears glasses.':(a?'Tim':'Jo')+' wears glasses, but '+(a?'Jo':'Tim')+' does not.';
        const head=(x,i)=>tap(i,1-(i?u:a),at(x,95,b(-49,20,98,65,i&&k?coral:jade,24)+d(0,-13,40,'#ffc998',ochre)+
          tile('hat',0,-52,67)+d(-16,-12,3,ink)+d(16,-12,3,ink)+p('M-9 6Q0 16 9 6','none',ink,2)+
          ((i?u:a)?'':d(-16,-12,12,'none',ink,3)+d(16,-12,12,'none',ink,3)+l(-4,-12,4,-12,ink,3))+
          legend(0,55,i?'Tim':'Jo',paper,78,16)));
        const y=[39,82,135][v];
        return [bg()+head(91,0)+head(269,1)+b(18,y-22,324,44,'#ffce651c',14,ochre,1.7)+grip(180,y,3,48,true),
          '比较 '+['帽子','眼镜','衣服'][v]+'。点人物切换眼镜。',[ 'Both wear hats.',words,k?'Jo wears green, but Tim wears red.':'Both wear green.'][v]+' 保留比较的人和特征。'];
      },['Both wear hats.','Jo wears glasses, but Tim does not.'],'说出对比');return;
    }
  }
  function lib14({n,kind,args,register}){
    if(kind==='reply'){
      const [symbol,context,first,scenarioA,scenarioB,scenarioC,why]=args;
      const lines=[scenarioA,scenarioB,scenarioC].map(s=>s.split('~')),cues=[first,...lines.map(v=>v[0])];
      const best=lines.findIndex(v=>v[1]==='smile');
      if(best<0||lines.some(v=>v.length!==4))throw Error('conversation '+n);
      register(context+' 点一句回答，沿时间带往后走，看对话怎样继续。再回到同一开头，换一种回应。人物反应是这段练习的设定。',[
        R('回合',1,3,2,'轮'),C('我的回应',lines.map(v=>v[2])),C('显示',['情境','比较回应'])
      ],([v,k,h],show)=>{
        const [answer,face,action,next]=lines[k],seen=v>2||show;
        const art=bg()+b(0,0,360,105,sky,0)+
          (h?r(3,i=>tap(1,i,b(8+116*i,7,111,100,i===k?milk:paper,9,i===k?ochre:teal,1.6)+
            tile(seen?lines[i][1]:symbol,62+i*116,41,52)+legend(62+i*116,91,lines[i][2],ink,99,15))):
            b(7,7,346,35,paper,9)+lineText(180,30,first,332,navy,16)+
            tap(0,1,person(43,110,jade,1.38)+tile(seen?face:'bored',43,63,34))+
            tile(symbol,180,78,57)+tap(0,2,person(314,110,blue,1.38))+
            l(72,76,137,76,teal,2,'4 5')+l(220,76,284,76,navy,2,'5 4'))+
          b(8,112,344,34,v>1?ivory:paper,7)+lineText(180,134,v>1?answer:first,331,ink,16)+
          legend(180,164,seen?next:'把时间带拉到第 3 轮',jade,329,15)+ruler(0,v,1,3,183);
        return [art,context+' 听第 1 句后，读第 '+(k+2)+' 句回应。',(k===best?'回应贴合目标。':'再试“'+lines[best][2]+'”。')+why+' '+next];
      },cues,'听者如何回应');return;
    }
  }
  function lib15({n,kind,args,register}){
    if(kind==='dispatch'){
      const [heading,spec,question,why]=args;
      const rows=words(spec).map(v=>v.split('~')),lines=rows.map(x=>x[2]),answers=rows.map(x=>x[3]),labels=rows.map(x=>x[0]),N=rows.length;
      if(rows.some(v=>v.length!==4))throw Error('dispatch '+n);
      register('把时间带往后拉，逐条接收消息。'+question+' 点已经收到的条目留下依据，或切回历史消息，检查原来的记录何时过期。',[
        R('收到第几条',1,N,2,'条'),C('取证',labels),C('显示',['播报','留存单'])
      ],([v,j,h],show)=>{
        const row=rows[v-1],future=j>=v,old=j<v-1,current=rows[j],ok=!future&&answers[j]===row[3];
        const width=332/N;
        return [bg()+b(7,6,346,103,paper,8)+
          r(N,i=>tap(1,i,b(14,11+31*i,83,29,i===j?gold:i<v?mint:'#e2e9ec',6)+legend(55,31+31*i,i<v?rows[i][0]:'···',ink,76,14)))+
          (h?b(105,13,238,90,milk,8)+legend(224,38,heading,ink,223,15)+legend(224,71,future?'待收':answers[j],navy,218,19)+legend(224,94,'#'+(j+1),ochre,134,14):
            (row[1]==='clock'?hand(157,57,({45:10,76:8,82:8,154:3,163:6,270:5,306:9,310:10})[n]||12,33):tile(row[1],157,57,72))+legend(265,36,heading,ink,145,15)+label(267,68,137,labels[v-1]))+
          lineText(180,131,future&&h?'…':h?current[2]:row[2],331,navy,15)+
          r(N,i=>tap(0,i+1,b(14+i*width,144,width-5,15,i<v?jade:'#adbfc5',5)))+
          ruler(0,v,1,N,179),
          question+' '+(future?'这条消息还没收到。':old?'留存 #'+(j+1)+'，现在已收到 #'+v+'。':'留存 #'+v+'，与目前进度同步。'),
          (ok?'已对上。':future?'不能提前登记。':'留存单需要复核。')+'此时 · '+row[3]+'。'+(v===N?why:'拉到最后再确认。')];
      },lines,'复核最新记录');return;
    }
  }
  function lib16({n,kind,args,register}){
    if(kind==='wire'){
      const [spec,task,why]=args,rows=words(spec).map(v=>v.split('~')),lines=rows.map(v=>v[3]),left=rows.map(v=>v[0]);
      const deck=[[1,2,0],[2,0,1],[2,1,0],[1,0,2]][n%4],right=deck.map(i=>rows[i][2]);
      register(task+' 先点左边，再把接头拖到右边对应的位置。打开另外两条线交叉核对。',[
        C('左侧',left),R('接到右侧',1,3,2,'行'),C('参照',['单条','连好其余'])
      ],([i,v,h],show)=>{
        const target=deck.indexOf(i),hit=target===v-1;
        const y=i=>33+47*i,color=[jade,navy,violet];
        const cord=(from,to,c,w=3)=>p('M107 '+y(from)+' C175 '+y(from)+' 178 '+y(to)+' 238 '+y(to),'none',c,w)+d(107,y(from),5,c)+d(238,y(to),5,c);
        const link=r(3,m=>m!==i&&h?cord(m,deck.indexOf(m),'#71979a',2):'')+
          cord(i,v-1,show&&!hit?red:color[i],4)+(show&&!hit?cord(i,target,jade,2):'');
        return [bg()+r(3,m=>tap(0,m,label(55,y(m),100,left[m],i===m?color[m]:paper,i===m?paper:ink))+
          tap(1,m+1,b(246,y(m)-20,110,40,v-1===m?milk:paper,6,v-1===m?ochre:teal)+
            tile(rows[deck[m]][1],264,y(m),30)+legend(317,y(m)+5,right[m],ink,74,14)))+
          link+grip(220,y(v-1),1,47,true)+b(5,155,350,39,ivory,8)+lineText(180,180,lines[i],332,navy,16),
          '第 '+(i+1)+' 句 · '+left[i]+' → '+right[v-1]+'。'+(h&& !hit?'这个接头还连着另一条线。':''),
          (hit?'对应正确。':'绿线连到 '+rows[i][2]+'。')+why];
      },lines,'检查连接');return;
    }
  }
  function lib17({n,kind,args,register}){
    if(kind==='sorter'){
      const [task,spec,why]=args,rows=words(spec).map(s=>s.split('~')),lines=rows.map(x=>x[2]),keys=rows.map(v=>v[0]),deck=[[0,2,1],[2,0,1],[1,2,0]][n%3],opts=deck.map(i=>keys[i]);
      register(task+' 依次点三张材料，把它们放进对应的槽。移动同一张卡会撤回旧位置。一个槽只应该收一张。',[R('材料',1,3,1,'号'),...lines.map((_,i)=>C('卡 '+(i+1),['暂存',...opts]))],([v,...pos],show)=>{
        const i=v-1,filled=pos.filter(Boolean).length,good=pos.map((q,a)=>q&&deck[q-1]===a),correct=good.filter(Boolean).length;
        const tray=(a,y)=>tap(0,a+1,b(7,y,72,41,v-1===a?gold:paper,6,show?good[a]?jade:red:teal,1.7)+
          tile(rows[a][1],32,y+20,35)+legend(62,y+25,a+1,ink,22,14));
        const bars=r(3,j=>{
          const ids=[0,1,2].filter(x=>pos[x]===j+1);
          return tap(v,j+1,b(146,7+j*45,208,40,ids.length>1?'#fbded1':ids.length?mint:paper,8,teal)+legend(208,32+j*45,opts[j],ink,112,15)+
            ids.map((m,h)=>d(277+h*27,27+j*45,12,show?!good[m]?red:jade:navy)+legend(277+h*27,32+j*45,m+1,paper,22)).join(''));
        });
        return [bg()+bars+r(3,j=>pos[j]?l(79,27+j*45,146,27+(pos[j]-1)*45,show&&!good[j]?red:i===j?ochre:teal,i===j?4:2):'')+
          r(3,j=>tray(j,7+j*45))+lineText(180,160,lines[i],332,ink,16)+ruler(0,v,1,3,184),
          '第 '+v+' 条 · '+(pos[i]?opts[pos[i]-1]:'待分类')+'。已放入 '+filled+' 张。'+(new Set(pos.filter(Boolean)).size<filled?'有的槽叠放了两张以上。':''),
          correct+' 处相符。'+keys.map((s,k)=>k+1+' '+s).join('，')+'。'+why];
      },lines,'逐张复核');return;
    }
  }
  function lib18({n,kind,args,register}){
    if(kind==='folio'){
      const [scope,story,checks,comment]=args,leaves=words(story).map(s=>s.split('~')),lines=leaves.map(v=>v[2]),claims=words(checks).map(s=>s.split('~'));
      const controls=['有依据','待核实','不相符'];
      register(scope+' 逐页查阅材料，点选要引用的一页，再换一句待核陈述。只依照当前页作判断，留意同一说法换页后会有什么变化。',[
        R('材料页',1,3,1,'页'),C('陈述',['甲','乙','丙']),C('判断',controls)
      ],([v,k,q],show)=>{
        const [title,icon,note]=leaves[v-1],claim=claims[k],ans=+claim[1][v-1],best=claim[1].indexOf('0');
        return [bg()+r(3,i=>tap(0,i+1,label(63+117*i,19,111,leaves[i][0],i===v-1?navy:paper,i===v-1?paper:ink)))+
          b(7,39,346,79,paper,7)+tile(icon,45,77,60)+l(82,44,82,110,teal,1.4,'4 4')+
          lineText(216,68,note,253,ink,16)+legend(216,98,claim[0],navy,253,15)+ruler(0,v,1,3,139)+points(2,q,controls,164),
          '第 '+v+' 页 · '+title+'。下行陈述'+buttonLabel(k)+'，判断只用这一页。',(ans===q?'判断正确。':'这一页对应“'+controls[ans]+'”。')+(best<0?'现有材料没有直接支持这句。':'可在第 '+(best+1)+' 页找到支持。')+claim[2]+' '+comment];
      },lines,'查阅依据');return;
    }
  }
  const build=[lib01,lib02,lib03,lib04,lib05,lib06,lib07,lib08,lib09,lib10,lib11,lib12,lib13,lib14,lib15,lib16,lib17,lib18];
  [
    [0, "english.adverb-comparative-link-to-action-and-degree", "比较做事方式时用副词比较级修饰动作", "sprint"],
    [1, "english.animal-body-part-and-action", "用身体部位和动作描述一种动物", "anatomy", "It has a beak./It can flap its wings./It can paddle with its feet./It can see with its eyes.", "3/0/1/2", "说一个部位时用单数。描述一对时说 wings、feet 或 eyes。"],
    [2, "english.animal-profile-choose-purpose-and-supported-fact", "根据写作目的给动物图文页挑选可靠材料", "folio", "为图文页找一条关于进食的可核材料。", "June 2~bird~The duck ate grass at noon./June 3~lake~The duck swam at noon./My view~heart~It was my favourite duck.", "It ate grass on June 2.~011~留意日期和 ate。/It swam on June 3.~101~游泳能说明活动。/It was my favourite.~110~这是个人偏好。", "介绍进食的配图应选第一条。"],
    [3, "english.animal-sound-words-and-source-clues", "从英语拟声词和句中线索确定动物与场景", "basket", "dog/bird/duck", "dog/bird/duck", "dog/bird/duck", "Woof! A pet runs to its bowl./Quack! Something swims in the pond./Tweet! A small one sits in a tree.", "0/2/1", "拟声词要和地点、动作一起核对。"],
    [4, "english.answer-an-english-poster-question-with-evidence-or-a-follow-up", "用已有证据或待查说明回答英文海报追问", "folio", "用海报现有材料回答访客提问。", "照片~school~The fair was in our school./门票~tag~Admission was free./节目单~stage~A play opened the fair.", "The fair was at school.~011~照片题注给出地点。/Entry cost five yuan.~121~free 表示免费。/A hundred people came.~111~没有页给出到场人数。", "缺人数时可以回答 We need to check。"],
    [5, "english.ask-and-report-height-with-unit", "用 How tall 问身高并保留数值与单位", "measure"],
    [6, "english.attribute-an-art-opinion-and-its-evidence-in-english", "从英语艺术访谈分清谁持什么看法及其依据", "wire", "May~paint~colour~May likes the bright colours./Jo~people~figures~Jo likes the people in the picture./Kit~hill~view~Kit likes the view of the hills.", "找出三人评价同一幅画时各自的着眼点。", "人物、颜色、山景分别是不同的依据，转述时保留发言人。"],
    [7, "english.birthday-date-ordinal-and-written-forms", "在英语生日安排中用序数词确认月日", "calendar", "April/June", "21/12", "My birthday is on April twenty-first./The party is on June twelfth.", "日期要与月份一起核对，21st 和 12th 的词尾不同。"],
    [8, "english.body-feature-and-function-from-an-english-clue", "用英语动作线索核对身体部位或设备及其用途", "anatomy", "Cover one ear./Watch with one eye./Hold the camera in your hand./Open your mouth to speak.", "1/2/0/3", "动作和用到的部位一起核对，camera 是拿着的物品。"],
    [9, "english.caption-an-event-photo-with-participant-action-and-time", "给活动照片配上对应人物、动作和时间的英文说明", "wire", "Jo · Mon~paint~painted~Jo painted on Monday./Kit · Tue~run~ran~Kit ran on Tuesday./May · Fri~plant~planted~May planted a tree on Friday.", "为照片补齐人名、动作和日期。", "按姓名和日期一起回查，图片只能补充动作信息。"],
    [10, "english.choose-a-cultural-symbol-label-and-state-its-source", "为英文文化展览给符号注明类别、含义和依据", "sorter", "帮展馆区分展品类别、寓意和来源。", "类别~lantern~This is a festival lantern./展签寓意~heart~Here it stands for hope./依据~book~Our guide quotes the maker’s letter.", "保留 here 所限的具体展品。制作者来信是这次说明的依据。"],
    [11, "english.choose-a-shared-way-to-communicate-in-an-english-group", "用共同语言、图卡或重复确认帮助同伴听懂", "reply", "map", "同伴没听清目的地。请确认他听懂了。", "I missed the name of the place.", "Just follow me.~bored~直接带走~Where are we going?", "Let me point. Is this the park?~smile~指图确认~Yes, the park. I see it.", "It is a nice day.~shock~换话题~But where are we going?", "指着地图再确认，能听到对方说出 park。"],
    [12, "english.choose-current-rule-by-source-and-notice-scope", "比较正式规则和转述提醒时核对来源、版本和适用范围", "folio", "核对正式规则、版本和适用范围。", "旧公告~note~In May, the hall closed at six./新公告~school~In June, the hall closes at five./转述~chat~Kit thinks all rooms close early.", "It closed at six in May.~011~这条限五月。/It closes at six in June.~121~新公告改为五点。/All rooms close at five.~111~转述没有正式依据。", "比较时先锁定月份和场所。"],
    [13, "english.choose-homophone-spelling-from-syntax-and-meaning", "根据英语句意与词的位置写对同音词", "spell", "their", "there", "~Their~ team won.:0:后接名词 team/Wait ~there~.:1:地点/~Their~ bus left.:0:后接名词 bus/It is ~there~.:1:回答在哪里", "听到近似读音后根据位置和意义定拼写。"],
    [14, "english.chores-rotation-match-who-when", "从英语家务轮值表确定谁在什么时候做什么", "survey", "家务负责人", "Mon/Tue", "dishes/sweep", "meal/broom", "Jo/Ann/Ann/Leo", "Jo does the dishes on Monday./Ann sweeps on Monday./Ann does the dishes on Tuesday./Leo sweeps on Tuesday.", "日期相同还要继续核对任务。"],
    [15, "english.classify-sport-archive-programme-results-and-actions", "读英语赛事史料时区分项目变化、比赛成绩和体育行为", "sorter", "把运动会年鉴分成三个索引。", "项目变化~run~The relay joined our games in May./比赛成绩~trophy~Our team finished second./体育行为~people~A runner helped a rival get up.", "帮助对手是行为，不能用来补写成绩。joined 引出项目变化。"],
    [16, "english.community-job-match-action-service", "用英语短句把社区职业和能提供的服务配对", "basket", "book/bus/paint", "books/bus/art", "books/bus/art", "I drive a school bus./I lend books to readers./I paint pictures.", "1/0/2", "司机开车，图书管理员借出书，画家作画。"],
    [17, "english.comparative-survey-report-preserve-group-base", "英语小调查比较时说明人数基数与范围", "poll", "art", "two class groups", "分母不同，人数较多的一组比例也可能较低。", "8", "16"],
    [18, "english.compare-a-in-ask-fast-and-father", "用录音比较 ask、fast 和 father 一类词的元音", "vowel", "ɑː", "æ", "f~a~st:0:英式示例，舌位偏后/m~a~p:1:元音偏前而开/f~a~ther:0:第一音节较长/h~a~t:1:先听短元音", "部分口音里 fast 和 map 的元音更接近。听题时要和同一说话人比较。"],
    [19, "english.compare-art-form-and-production-claims-from-english-descriptions", "从英语谈话和资料区分艺术形式、片种线索及制作证据", "sorter", "把展映笔记中的信息按能回答的问题分栏。", "艺术形式~screen~It is a short film./片种线索~fox~A talking fox leads the adventure./制作记录~paint~The credits list hand-drawn frames.", "会说话的狐狸提示虚构情节。制作手法要看片尾资料。"],
    [20, "english.compare-c-and-g-in-familiar-words-and-ce-ge-endings", "比较熟词里 c、g 和词尾 -ce、-ge 的读音", "endings", "c 和 g 的实际读音", "s/dʒ/k 或 ɡ", "~c~ity:0:词首读 s/pa~ge~:1:词尾 g 读 dʒ/~c~at:2:这里读 k/fa~ce~:0:词尾听到 s", "观察后面跟的字母，再用实际读音核实。get 中 g 读 ɡ。"],
    [21, "english.compare-city-local-times-only-as-stated-in-a-call", "从通话中的明确时间判断不同城市的当地晨晚", "zone", "City A/City B", "9", "通话时两地处于同一瞬间。a.m. 表示中午之前，p.m. 表示中午之后。"],
    [22, "english.compare-local-season-and-activity-at-a-shared-date", "在同一日期或节日期间比较不同地点的季节天气与活动", "climate", "North/South", "July/January", "day+We play outside in the sun./snow+We build a snowman./wind+It is windy in July./day+We swim in January.", "同一日期两地的记录可以不同。这里使用虚构地点，不根据一天天气判断整个季节。"],
    [23, "english.compare-matched-community-views-by-location-and-date", "用同一地点与可比视野核对英语社区今昔材料", "photos"],
    [24, "english.compare-music-features-and-personal-feeling", "用英语区分听到的音乐特征和听者的感受", "sorter", "听英文描述，分出声音特点和听者感受。", "快慢~run~The beat is fast./强弱~radio~It gets softer near the end./感受~smile~I feel relaxed.", "前两条描述可听特征。最后一条用 I feel 报告个人感受。"],
    [25, "english.compare-quoted-prices-and-make-a-polite-shopping-choice", "用英语比较两个商品的报价并礼貌作出选择", "bill", "book", "Notebooks", "7", "6", "Three at seven yuan each./Three at six yuan each."],
    [26, "english.compare-season-months-for-two-places", "按地点比较英语月历中的季节", "climate", "Hill Town/Port Town", "January/July", "snow+It snows in winter./day+The sun is out in summer./day+It is sunny in summer./rain+It rains in winter.", "两地分处南北半球。核对同一个月后再比较各自季节。"],
    [27, "english.compare-training-progress-with-a-consistent-measure", "从英语训练访谈中用同一口径核对进步", "sprint"],
    [28, "english.compare-vowel-letter-pairs-ee-oa-ou-in-known-words", "从熟词听辨 ee、oa 和 ou 的读音线索", "vowel", "ə→ʊ", "a→ʊ", "b~oa~t:0:从中央开始滑动/h~ou~se:1:从开口音开始/r~oa~d:0:对照 boat/m~ou~th:1:对照 house", "另一组 green 中 ee 常读 iː，注意它和这里的两个滑动元音不同。"],
    [29, "english.compare-y-as-a-consonant-and-a-vowel-in-common-words", "比较英语熟词里 y 在词首和词尾的两种作用", "spell", "词首辅音", "词尾元音", "~y~es:0:接在元音之前/happ~y~:1:结尾常读 i/~y~ellow:0:开头读 j/bab~y~:1:结尾不是 j 音", "先定位 y 出现在开头还是结尾，听完再按实际读音分组。"],
    [30, "english.connect-a-role-model-to-an-action-and-a-reason", "用一项可核的行动说明为什么敬佩一位榜样", "reply", "heart", "介绍一位值得敬佩的同学，给出可检查的行动。", "Why do you look up to Jo?", "She reads to younger kids on Fridays.~smile~说行动~I can visit the reading group.", "She is the best.~bored~只下结论~What has she done?", "I like Fridays.~shock~只说自己~What about Jo?", "read to younger kids 具体说明做了什么，on Fridays 补足时间。"],
    [31, "english.contrast-the-start-of-when-and-who-in-familiar-words", "核对 wh 熟词开头的 /w/ 和 /h/", "consonant", "w", "h", "~wh~en:0:圆唇后立刻放开/~wh~o:1:气流从声门通过/~wh~ale:0:对照 when/~wh~ose:1:对照 who", "同样写 wh，who 和 whose 的起音与 when 不同。"],
    [32, "english.count-each-group-versus-total-in-scene-description", "读英语场景简图时分清每组数量和总量", "stock", "apple", "apple", "apples", "Three baskets. Two apples in each./Each basket has four apples.", "2/4", "each 指每篮。共三篮，总量还要乘三。"],
    [33, "english.count-spoken-syllables-by-vowel-nuclei", "按听到的发音核对英语词的音节数", "endings", "音节数量", "一节/两节/三节", "~team~:0:一个元音中心/pa~per~:1:分成两拍/~an~imal:2:开头带主要重音/a~lone~:1:第二节重读", "轻拍听到的音节，不要把书面元音字母逐个计数。"],
    [34, "english.daily-routines-compare-when-local-times-are-different", "按给出的时间差核对不同地点的英语日程", "zone", "Club A/Club B", "-8", "先看对方比当地快还是慢。当天 0 点以前的读数要放回前一天。"],
    [35, "english.decode-ai-ay-long-a-through-onset-changes", "用熟词中的 ai 和 ay 拼读换了开头的单音节词", "spell", "ai", "ay", "r~ai~n:0:后面有辅音字母/d~ay~:1:组合位于末尾/tr~ai~n:0:换词首后仍是 ai/pl~ay~:1:换开头后读音相近", "这里的 ai 和 ay 都可对应 eɪ，要看词里的位置再写回来。"],
    [36, "english.describe-items-in-a-scene-with-there-is-or-are", "用 There is 和 There are 核对展台中的物品和数量", "stock", "toy", "car", "cars", "There is one toy car./There are four toy cars.", "1/4", "换一辆与多辆时，试试 is 和 are。"],
    [37, "english.dictionary-ipa-primary-stress-and-variant-check", "借英语词典音标和重音标记核对陌生词的读法", "endings", "音标中的重音位置", "第一节/第二节/第三节", "~win~dow:0:ˈwɪn.dəʊ/be~gin~:1:bɪˈɡɪn/engi~neer~:2:ˌen.dʒɪˈnɪə/ma~chine~:1:məˈʃiːn", "短竖线 ˈ 放在重读音节前。低处的 ˌ 标次重音。这里参照典型非卷舌英式音标。"],
    [38, "english.different-subject-opinions-preserve-qualification-and-speaker", "比较同一学科的多种评价并保留转折与范围", "folio", "读同学对历史课的评价，保留转折后的限定。", "Lee~book~I like history but not the tests./Jo~map~I like maps but dates are hard./Kit~people~I only like the group tasks.", "Lee enjoys the tests.~211~but not 否定测验。/Jo finds dates hard.~101~说的是日期。/Kit likes every task.~112~only 限定小组任务。", "不要把一位同学对一部分内容的看法扩大到全班。"],
    [39, "english.distinguish-an-english-group-price-from-the-price-for-one", "听懂英语商店的单件价格和合购价格", "bill", "apple", "Apples", "4", "2", "One apple is four yuan./Two apples, please."],
    [40, "english.distinguish-cost-and-who-pays-in-an-english-money-text", "从英语交易说明辨认成本及实际承担者", "bill", "pencil", "Pencils", "2", "3", "Jo buys three for herself./Kit pays for Jo. Jo will pay Kit back."],
    [41, "english.distinguish-english-future-predictions-from-observations", "在英语说明中分开已作的观察、未来计划和预测", "sorter", "把校园小树的观察笔记按时间和把握程度归档。", "观察~leaf~I saw two new leaves./计划~photo~I will take a photo tomorrow./预测~tree~The tree may grow taller.", "saw 是观察，will 表这里的计划，may 留有可能性。"],
    [42, "english.distinguish-foot-and-food-vowels-in-oo-words", "用录音区分 oo 在 book 和 food 两组常用词中的元音", "vowel", "ʊ", "uː", "b~oo~k:0:元音较短/f~oo~d:1:元音较长/l~oo~k:0:同 book/m~oo~n:1:同 food", "oo 不能机械地只配一个音。先辨元音音质，再听长短。"],
    [43, "english.distinguish-new-year-event-calendar-and-custom", "读节庆材料辨认采用的历法并比较活动习俗", "calendar", "农历正月/公历一月", "15/1", "The festival is on the fifteenth day of lunar month one./New Year’s Day is on January first.", "元宵节按农历正月十五，元旦按公历一月一日。图中没有做两种日期的换算。"],
    [44, "english.distinguish-spoken-teen-and-tens", "听辨十几和整十并写回英语数值记录", "stock", "pencil", "pencil", "pencils", "Fourteen./Forty./Sixteen./Sixty.", "14/40/16/60", "听重音和结尾，teen 与 ty 分别对应十几和整十。"],
    [45, "english.english-travel-update-record-endpoint-and-pending-detail", "听写英语旅行更新与待核信息", "dispatch", "Trip update", "初稿~bus~Our bus leaves at nine.~09.00/改点~clock~Make that ten, not nine.~10.00/待查~map~The stop is not confirmed.~10.00 · stop unknown", "记录发车时刻和仍待确认的车站。", "更正后的时间可记入，车站仍待确认。"],
    [46, "english.explain-a-craft-maker-material-recipient-and-purpose", "用英语对齐手工作品的制作者、材料、接收者与目的", "wire", "制作者~people~Ann~Ann made a gift for her brother./材料~book~paper~She made it out of paper./用途~tag~bookmark~He can use it to mark a page.", "帮 Ann 给弟弟做的手工礼物补齐说明。", "for her brother 说明接收者，out of paper 说明材料。mark a page 指向用途。"],
    [47, "english.family-member-reference", "在家庭介绍中分清说话人和家庭成员", "family", "I am Jo. This is my grandma./My brother is here.", "0/6", "I 指开口说话的 Jo。my 说明另一位与 Jo 的关系。"],
    [48, "english.family-tree-describe-relation-through-one-person", "按英语家庭图追踪经另一人的亲属关系", "family", "My mother’s father./My mother’s mother.", "1/0", "向上找 mother，再看她的父母，不能只看离自己最近的一排。"],
    [49, "english.first-sound-letter-not-letter-name", "用常见辅音和字母找出生词的起始音", "consonant", "b", "p", "~b~at:0:先合唇再放开/~p~at:1:起音送气明显/~b~ag:0:和 bat 开头相同/~p~en:1:词首送气", "轻轻在嘴前放张纸，看两组词开头送气有什么不同。"],
    [50, "english.fit-a-verified-time-slot-to-a-shared-schedule", "用英文周表找出满足各方时段限制的安排", "survey", "空闲者", "Mon/Tue", "4 pm/5 pm", "clock/clock", "Jo/两人/无/Kit", "Only Jo is free at four on Monday./Both are free at five on Monday./Neither is free at four on Tuesday./Kit alone is free at five on Tuesday.", "共同活动要找两人都有空的 Monday at five。"],
    [51, "english.follow-a-body-part-and-action-in-an-english-direction", "听读身体动作指令时同时找准动作和部位", "anatomy", "Show me your hand./Touch your ear./Point to your eye./Open your mouth.", "0/1/2/3", "先听动作，再听身体部位。指眼睛时隔空指一指。"],
    [52, "english.follow-an-english-colour-cue-and-its-action", "听懂英语颜色信号后做对应动作", "mime"],
    [53, "english.food-order-count-a-serving-versus-mass-food", "读出英语点餐中食物本身和所点份数的差别", "stock", "rice", "bowl of rice", "bowls of rice", "One bowl of rice, please./Two bowls of rice, please.", "1/2", "食物仍叫 rice，份数写在 bowl 或 bowls 前。"],
    [54, "english.formal-dialogue-track-topic-shift-and-decision", "在正式简短英语谈话中定位议题切换与决定", "dispatch", "Club meeting", "议题一~book~Books first. Keep the old list.~keep list/议题二~stage~Next, the hall. Room six may work.~room 6 possible/决定~note~Agreed. Book room eight.~book room 8", "保留正在讨论的议题和最新决定。", "Next 切换议题。may 只作提议，Agreed 才给出决定。"],
    [55, "english.future-discussion-distinguish-scenario-prediction-and-proposal", "在英语未来讨论里区分设定、预测和建议", "sorter", "分清未来讨论中的设定、预测和建议。", "设定~school~Imagine our school on an island./预测~boat~We might travel by boat./建议~map~Let us draw a route.", "Imagine 先设想情境。might 保留可能，Let us 提出行动。"],
    [56, "english.greeting-versus-leave-taking", "按相遇和离开选择英语问候或道别", "greet", "Ben", "May", "Hello, May!/Goodbye, Ben!", "Hello, Ben!/Bye, May!", "相遇时用 Hello，离开时用 Bye。"],
    [57, "english.group-ey-words-by-the-vowel-you-actually-hear", "用词尾 ey 的两组熟词核对短词的实际读音", "spell", "轻读 i", "重读 eɪ", "hon~ey~:0:词尾轻读 i/th~ey~:1:听滑动元音/monk~ey~:0:词尾轻读 i/gr~ey~:1:与 they 押韵", "monkey 和 honey 的词尾可以轻读，they 和 grey 的 ey 读滑动元音。"],
    [58, "english.hear-a-concern-and-offer-support-with-a-choice", "听出同伴的具体顾虑并用英语提供可选择的帮助", "reply", "stage", "同伴担心在台上独自开场。给出可以拒绝的帮助。", "I am nervous about opening alone.", "You must do it alone.~sad~下命令~That still worries me.", "Never mind the show.~bored~跳过顾虑~I still have to open.", "Would you like me to join you?~smile~邀请合说~Yes, let us try together.", "Would you like 给对方留出选择，join 回应 alone。"],
    [59, "english.hear-a-correction-and-update-a-meal-plan", "在英语餐食讨论中听出异议并按更正修改记录", "dispatch", "Lunch order", "下单~bread~Two rolls, please.~2 rolls/异议~hand~Wait, one is enough.~1 roll/确认~meal~Right. Just one roll and tea.~1 roll + tea", "把餐单改成当前的口头记录。", "数量从二改到一，最后还有一杯茶。"],
    [60, "english.hear-a-definition-and-check-it-against-an-example", "听英语定义并核对例子或行动要求是否符合", "sorter", "为一个英语词条整理定义、例子和使用要求。", "定义~book~A guide is someone who shows the way./例子~people~Our guide Lee shows us the town./要求~map~Follow Lee to the meeting point.", "定义解释 guide 的意思，Lee 是实例，Follow 要求做事。"],
    [61, "english.hear-a-function-word-stressed-to-correct-a-relation", "听功能词的对比重音，核对被更正的关系", "phrases", "It is ~for ~May, ~not from May.:2:更正收件人和寄件人的关系:for 指给谁，from 指来自谁/It is ~your ~hat, ~not mine.:2:更正东西的归属:your 和 mine 对照/We ~can ~wait ~here.:2:纠正不能等的说法:can 肯定可以等待", "功能词也能承载对比。"],
    [62, "english.hear-a-hobby-to-work-path-and-check-a-detail", "听出从兴趣走向实践的过程并追问一项缺失信息", "reply", "garden", "从兴趣和实践追问还没提到的时间。", "I love plants. I joined a garden club.", "Do you like plants?~bored~重复爱好~Yes, I just said so.", "When did you join?~smile~追问时间~Last April.", "Did you join a club?~bored~重复行动~Yes, the garden club.", "爱好和入社行动已经知道。when 才能补时间。"],
    [63, "english.hear-a-job-duty-and-a-reason-in-short-accounts", "听英语职业独白时分清任务和工作感受", "wire", "job~bus~driver~I work as a bus driver./task~school~school run~I take children to school./feeling~smile~proud~I feel proud of my work.", "把职业、具体任务和感受分别记下。", "work as 接职业，take 说明做什么，feel 后面的 proud 表达感受。"],
    [64, "english.hear-a-light-final-er-in-familiar-words", "听辨 teacher 一类词的轻读词尾 er", "spell", "词尾 er", "词中 er", "teach~er~:0:英式常见弱读/t~er~m:1:在重读音节/farm~er~:0:最后一节轻读/h~er~d:1:注意中间的元音", "先看重音位置，再听词尾是否弱化。卷舌口音也可能听到 r 音。"],
    [65, "english.hear-a-light-transition-between-vowels", "辨认相邻元音间的轻微过渡音", "link", "近似 j", "近似 w", "s~ee i~t:0:前一个元音偏前/g~o o~ut:1:从圆唇滑向后一个元音/sh~e i~s:0:听 she 和 is 之间/t~wo a~pples:1:先圆唇再打开", "这些是可能出现的平滑过渡，拼写时保留两个原词。"],
    [66, "english.hear-a-nature-description-and-interrupt-for-clarification", "听自然说明时核对比较对象并礼貌插话求证", "reply", "tree", "导游说这棵树较高。请礼貌地确认比较对象。", "This tree is much taller.", "Sorry, taller than which tree?~smile~问比较对象~The one by the lake.", "Is it a tree?~bored~问类别~Yes, it is.", "Stop now!~angry~打断~Please ask politely.", "比较级可以省略已知参照。没听清就用 which 补问。"],
    [67, "english.hear-a-nature-guide-separate-measurement-from-opinion", "听英语自然导览时分开测量记录与讲者的意见", "sorter", "给导览手册保留读数、单位和个人看法。", "长度~road~The path is two kilometres long./用时~clock~Our walk took thirty minutes./意见~smile~It is the loveliest walk here.", "two kilometres 和 thirty minutes 属于不同测量。loveliest 是评价。"],
    [68, "english.hear-a-reasoned-way-to-respond-to-a-setback", "听出失利或变化之后调整行动的理由", "reel", "sport~lost~Our team lost./clock~late~We started too late./run~earlier~So we will start earlier.", "找到赛后调整的具体原因。", "失利是结果。出发太晚解释下一次为什么提前。"],
    [69, "english.hear-a-rule-debate-and-preserve-the-exception", "听英语规则讨论时保留不同意见和例外条件", "sorter", "听规则讨论，保留意见之间的分歧和例外。", "赞成~book~May wants a quiet room for study./异议~chat~Kit wants space for discussion./例外~people~The small room allows group talk.", "小房间可以讨论这一条不能扩大到所有房间。"],
    [70, "english.hear-a-school-problem-and-a-matching-plan", "听出初中新生的困难和应对计划", "reply", "school", "新同学找不到教室，提出能执行的计划。", "I get lost on my way to class.", "Our school is big.~bored~只说现状~Where should I go?", "Let us mark the route before class.~smile~画路线~We can start at the gate.", "You will be fine.~sad~只作安慰~I still need directions.", "标明上课前、画路线和起点，才知道怎样处理困难。"],
    [71, "english.hear-a-shared-vowel-in-selected-al-au-and-aw-words", "对照 al、au、aw 熟词的实际元音和辅音", "spell", "al", "au 或 aw", "w~al~k:0:l 通常不单独读/s~aw~:1:字母组合在末尾/t~al~k:0:对照 walk/~au~tumn:1:看第一音节", "这组英式示例常有 ɔː 音，拼写需要逐词核实。"],
    [72, "english.hear-a-show-order-and-match-speaker-language-and-act", "听英语节目介绍并配对出场位置、语言与节目", "wire", "1 · English~stage~play~First, a play in English./2 · Chinese~book~story~Next, a story in Chinese./3 · English~microphone~talk~Last, a talk in English.", "把节目放回出场顺序，检查语言。", "两个英语节目要再用 first 和 last 分开。"],
    [73, "english.hear-a-single-final-k-from-ck-in-short-vowel-words", "听出短元音词里 ck 对应的一个 /k/", "spell", "词尾 ck", "单个 k", "du~ck~:0:短元音后接 ck/boo~k~:1:双写元音后只有 k/bla~ck~:0:结尾只发一个 k/par~k~:1:注意 r 后的 k", "ck 是两个字母，词尾仍只有一个 k 音。"],
    [74, "english.hear-a-sports-goal-and-a-supportive-reply", "听懂运动访谈里的目标并给出针对性的支持", "reply", "run", "朋友想提高起跑表现。给出与目标有关的支持。", "I want to improve my start.", "What colour is your shirt?~shock~问颜色~Does that help my start?", "I can time your first ten metres.~smile~计时~Then I can compare my starts.", "I like watching races.~bored~说爱好~Can you help me practise?", "开头十米的计时与起跑目标直接相关。"],
    [75, "english.hear-a-survey-distinguish-procedure-results-and-conclusion", "听英语调查报告时分清调查做法、数字结果与样本内结论", "poll", "chess", "club members in two groups", "询问是调查方法。报告时把人数结果限制在这些受访成员里。", "7", "14"],
    [76, "english.hear-a-team-update-and-note-a-check-before-the-next-step", "听英语团队更新并记下行动前还要确认的事项", "dispatch", "Team update", "目的~school~We are visiting a school.~school/约定~clock~Meet at the gate at eight.~08.00 · gate/提醒~email~Check which gate before we leave.~08.00 · which gate?", "写下出发前还要问的一件事。", "集合时间已定，门的具体位置有待核实。"],
    [77, "english.hear-a-vlog-detail-and-distinguish-it-from-a-plan", "听旅行视频时区分记录、后续计划和未确认事项", "dispatch", "Travel diary", "实录~lake~We filmed the lake today.~lake filmed/计划~hill~We plan to see the hill tomorrow.~hill planned/待查~bus~We still need the bus time.~bus time unknown", "注意镜头里的活动和将来安排有何不同。", "已经拍到湖面，山景是计划，车次还没落实。"],
    [78, "english.hear-a-volunteer-appeal-and-check-the-requested-role", "听英语志愿招募时核对所需工作和报名条件", "sorter", "为招募通知分开工作、条件和报名方式。", "工作~plant~Help label our garden plants./时段要求~day~You must be free on Friday./报名方式~email~Email the garden team.", "做什么和何时有空都要满足，邮件只是报名途径。"],
    [79, "english.hear-a-written-consonant-with-no-separate-sound", "按范读区分保留拼写与单独发音的辅音", "spell", "保留字母但不单读", "单独读出", "~k~nee:0:开头 k 不单读/~k~ey:1:能听见 k/lam~b~:0:词尾 b 不单读/~b~ell:1:能听见 b", "先写出完整单词，再遮住只写不单读的字母听一遍。"],
    [80, "english.hear-amount-and-permission-in-a-plant-task", "听出植物活动的正确数量和许可范围", "stock", "plant", "plant", "plants", "Move five plants inside the nursery./Move only two plants inside the nursery.", "5/2", "数量要对，地点也必须在获准的苗圃内。"],
    [81, "english.hear-an-english-table-request-and-pass-the-right-utensil", "听懂英语餐桌请求并递对所需的用具", "basket", "fork/bowl/spoon", "fork/bowl/spoon", "fork/bowl/spoon", "Pass the spoon, please./May I have a fork?/A bowl, please.", "2/0/1", "请求可以换一种说法，递的东西仍按名词确定。"],
    [82, "english.hear-an-event-preview-and-apply-a-schedule-correction", "听节目预告记录主题并更新播出安排", "dispatch", "On air", "主题~bird~Our next show is about birds.~birds/原定~clock~Listen on Friday at eight.~Fri 8/变更~radio~It moves to Saturday at eight.~Sat 8 · birds", "补全节目主题和播出日期。", "moves to 改了日期，主题和时刻未改。"],
    [83, "english.hear-an-opening-and-find-the-inventor-example", "在英语发明介绍中听出开场问题和后文例子", "sorter", "听发明介绍，分开设问、例子和仍要查的条件。", "设问~key~How can I find a lost key?/例子~tag~This tag flashes in the dark./待查~battery~How long does the battery last?", "例子演示闪光，不能单凭它填电池寿命。"],
    [84, "english.hear-an-unstressed-syllable-ending-in-l-or-n", "听辨以 l 或 n 收尾的轻读音节", "endings", "轻读结尾", "末尾 l/末尾 n", "tab~le~:0:听 l 的收尾/butt~on~:1:听 n 的收尾/litt~le~:0:对照 table/sudd~en~:1:对照 button", "末尾辅音可能自己构成一个音节，也可能有很轻的元音过渡。"],
    [85, "english.hear-and-match-calendar-question-to-day-date-or-preference", "按英语日历问句区分星期、日期与要补充的字段", "calendar", "April/June", "2/13", "What is the date? April second./What is the date? June thirteenth.", "What is the date? 问日期。What day is it? 常问星期。图中没有指定年份和星期起点。"],
    [86, "english.hear-and-match-oi-or-oy-with-the-shared-gliding-sound", "听读 oi、oy 并识别 /ɔɪ/ 在词中的位置", "spell", "oi 在词中", "oy 在末尾", "c~oi~n:0:后面还有 n/b~oy~:1:听结尾/j~oi~n:0:音落在 j 和 n 之间/t~oy~:1:与 boy 押韵", "这些例子都含 ɔɪ。根据词中位置选择拼写。"],
    [87, "english.hear-and-report-a-disaster-exhibit-with-source-and-action", "听英语灾害展馆介绍并区分旧记录与当前指引", "dispatch", "Museum display", "往事~storm~The 1990 display shows an old storm.~1990 · storm/旧图~map~This is the route people used then.~old map/本次参观~museum~Today the tour starts in Hall Two.~Hall 2 · today", "找出本次参观的出发厅。", "then 指展签上的年代，today 才指本次参观。"],
    [88, "english.hear-and-separate-a-new-school-fact-from-a-career-possibility", "从英语对话分开已选学科和还在考虑的职业", "sorter", "帮同伴整理课程和职业意向。", "已选课程~paint~I have chosen art./考虑职业~work~I may become a designer./下一步~people~I will talk to a designer first.", "have chosen 确认已选课。may 不能改成已经决定职业。"],
    [89, "english.hear-ar-words-by-their-shared-vowel-and-r", "用 start 和 hard 的元音核对含 ar 熟词", "vowel", "ɑː", "æ", "st~ar~t:0:英式读音参考/b~a~t:1:元音较短/h~ar~d:0:舌位更靠后/m~a~p:1:舌位更靠前", "这里按非卷舌英式读音对照。其他口音中 ar 还可能带有 r 音。"],
    [90, "english.hear-auxiliary-have-in-weak-and-strong-positions", "听辨完成时助动词 have 的弱读和强读", "stress", "助动词弱读", "短答中突出", "~Have~ we met?:0:后面还有主要动词:001/Yes, I ~have~.:1:短答保留助动词:001/~Have~ you been home?:0:注意开头轻读:0001/No, we ~haven't~.:1:否定短答:0010", "完成时问句中的 have 常轻读。短答和对比时可以用较强的形式。示意条指整句主要重拍。"],
    [91, "english.hear-ay-long-a-in-familiar-words", "从 play 和 day 一类熟词听读 ay 的 /eɪ/", "spell", "词尾 ay", "词中 ai", "pl~ay~:0:听词尾/r~ai~n:1:结尾仍有 n/d~ay~:0:换开头，保留 ay/p~ai~nt:1:组合后面是 nt", "这里的两种拼写都对应 eɪ。先比较声音，再看书面词尾。"],
    [92, "english.hear-cause-and-effect-in-a-hobby-story", "听懂爱好经历中的原因和结果", "reel", "photo~saw~I saw a bird photo./bird~watched~So I began watching birds./book~diary~Now I keep a bird diary.", "把兴趣的起点与后来行动分开。", "照片引发兴趣，写日记是后续结果。"],
    [93, "english.hear-dr-and-tr-at-the-start-of-english-words", "听辨 dress 和 train 等熟词起始的 dr 与 tr", "consonant", "dr", "tr", "~dr~ess:0:起音接 r/~tr~ain:1:注意起始清音/~dr~um:0:保留 d 的拼写/~tr~ee:1:与 train 同组", "这两组都从第一个辅音直接过渡到 r，不需要额外添一个元音。"],
    [94, "english.hear-ear-and-eer-words-with-the-near-vowel", "听辨 ear 和 eer 在 near、cheer 等词中的共同读音", "spell", "ear", "eer", "n~ear~:0:对照 hear/ch~eer~:1:以 eer 结尾/cl~ear~:0:对照 near/d~eer~:1:对照 cheer", "这里的两组拼写在许多口音中有相同的韵部。不要据此判断 bear 的元音。"],
    [95, "english.hear-ew-vowel-in-new-and-few", "听辨 new、few 和其他拼写中的相同词尾元音", "rhyme", "与 few 押韵", "与 show 押韵", "n~ew~:0:和 few 对读/sn~ow~:1:与 show 对读/f~ew~:0:听末尾的长元音/gr~ow~:1:从中部滑向后方", "按英式示例比较 new 和 few。其他口音中 new 可能没有 j 音。"],
    [96, "english.hear-examples-and-a-softened-family-request", "在家庭对话中听出具体例子和委婉请求", "reply", "clothes", "家人指出椅子上堆着衣服。试着礼貌请求帮忙。", "Your shirts are on my chair again.", "The chair is blue.~bored~谈颜色~I still cannot sit down.", "You always complain.~angry~指责~Let us talk about the shirts.", "Could you help me fold them?~smile~请求协助~Sure. Let us clear the chair.", "them 指 shirts。Could you 表示委婉请求。"],
    [97, "english.hear-fact-and-opinion-in-a-festival-plan", "听辨节日方案里的可核事实与个人意见", "sorter", "给节日提案分开已核实安排、偏好和设想。", "可查记录~stage~The hall is booked for Friday./意见~lantern~I think lanterns look best./设想~paint~We could paint our own signs.", "场地登记可核对。think 是个人看法，could 给出一种可能。"],
    [98, "english.hear-final-schwa-in-an-unstressed-syllable", "从录音辨认词尾轻读的 /ə/", "vowel", "ə", "uː", "Chin~a~:0:结尾轻读/bl~ue~:1:只有一个重读音节/sof~a~:0:第二音节不重读/tr~ue~:1:注意长元音", "轻读音节中 a 可以读作中央元音 ə。字母多少与发音时长并不等同。"],
    [99, "english.hear-get-and-me-vowels-in-words-with-e", "用听到的元音区分 get 和 me 一类 e 熟词", "vowel", "e", "iː", "g~e~t:0:在 t 前/m~e~:1:开口较小/h~e~n:0:舌位比 iː 低/w~e~:1:与 me 押韵", "get 和 hen 的 e 短而开口稍大。me 和 we 的元音更靠前、更高。"],
    [100, "english.hear-have-to-and-have-got-consonant-contrast", "听辨 have to 和 have got 中 have 的末辅音", "consonant", "f", "v", "ha~ve~ to:0:后面接清音 t/ha~ve~ got:1:保留浊音 v/I ha~ve~ to go.:0:听 to 前面的音/We ha~ve~ time.:1:这里表示拥有", "表示不得不时 have to 常出现 f 音，have got 的 have 通常保留 v。以实际语流为准。"],
    [101, "english.hear-how-english-word-stress-marks-role-or-compound", "听英语主要重音并核对同形词用法和复合词边界", "stress", "重在前", "重在后", "a ~re~cord:0:作名词:10/to re~cord~:1:作动词:01/a ~green~house:0:温室:10/a green ~house~:1:绿色的房子:01", "这里示意常见中性读法，实际重音也会受语境影响。"],
    [102, "english.hear-ie-and-igh-as-the-same-vowel-in-selected-words", "听读 ie 和 igh 熟词中的 /aɪ/ 并保留词尾辅音", "rhyme", "末尾有 t", "元音收尾", "l~ight~:0:别漏掉末尾 t/p~ie~:1:元音结尾/n~ight~:0:与 light 押韵/h~igh~:1:与 pie 押韵", "这些例子都有 aɪ。听完整的韵脚还要检查元音之后有没有辅音。"],
    [103, "english.hear-letter-names-and-word-like-abbreviations", "辨认英语缩写的逐字母读法与合读", "spell", "逐个字母读", "作为词读", "~BBC~:0:三个字母名/~NASA~:1:常合成两音节/~UK~:0:两个字母名/~UNESCO~:1:通常合成一个词", "缩写的读法取决于惯用方式，不能只看字母大小写。设备语音可能采用另一种读法。"],
    [104, "english.hear-linking-r-in-non-rhotic-model", "辨认非卷舌英语示范的词尾 r 连读", "link", "跨词连读", "末尾停顿", "fa~r a~way:0:后接元音/f~ar~.:1:在这里停一下/he~re i~t is:0:听后面的 it/h~ere~.:1:句末停顿", "非卷舌英语里，词尾 r 在后接元音时常连到下一个词。其他口音不一定如此。"],
    [105, "english.hear-long-u-in-familiar-words", "听辨 music 和 unit 一类熟词的 /juː/", "spell", "听见 j 再接 uː", "直接进入 uː", "m~u~sic:0:开头接近 myoo/m~oo~n:1:听 m 之后的元音/~u~nit:0:首部有 j 音/f~oo~d:1:没有 j 音", "music 和 unit 在这些读法里都有 juː。拼写只有一个 u 也能表示两个音。"],
    [106, "english.hear-main-stress-in-common-three-syllable-english-words", "听出三音节英语词的主要重音", "stress", "第一音节重读", "第二音节重读", "~el~ephant:0:开头较突出:100/ba~na~na:1:中间一拍最突出:010/~an~imal:0:第一拍带重音:100/to~mor~row:1:注意第二拍:010", "高格标主要重音，不表示准确声强或音长。先听节奏再看拼写。"],
    [107, "english.hear-narrative-order-and-correct-a-retelling", "按听到的事件顺序核对英语故事复述", "reel", "key~found~First I found a key./police~handed in~I took it to the desk./smile~returned~Later its owner came back.", "先听完整个小故事，再按先后接片。", "先发现钥匙，接着交到服务台，最后失主回来。"],
    [108, "english.hear-oa-and-ow-in-words-with-the-goat-vowel", "听读 oa 和部分 ow 熟词中的 /oʊ/ 或 /əʊ/", "spell", "oa", "ow", "b~oa~t:0:元音后有 t/sn~ow~:1:词尾组合/g~oa~t:0:换开头后韵脚不变/sh~ow~:1:末尾读滑动元音", "这四个词在常见读法中都有类似的滑动元音，now 中的 ow 则不同。"],
    [109, "english.hear-open-syllable-e-in-short-english-words", "听辨 he、she、we 等短词结尾单独发音的 e", "spell", "e 发长元音", "e 不单独读", "h~e~:0:结尾听见 iː/cak~e~:1:末尾 e 不另成音/w~e~:0:与 he 押韵/bik~e~:1:末尾 e 不单读", "he、she、we 的 e 可以自己表示元音。别把所有词尾 e 都当作不发音。"],
    [110, "english.hear-or-and-al-spellings-in-short-and-walk", "在 short 和 walk 两组词中分辨 or、al 拼写与读音", "spell", "or", "al", "sh~or~t:0:在 t 之前/w~al~k:1:l 不单独读/sp~or~t:0:对照 short/t~al~k:1:对照 walk", "按非卷舌读音比较相似的元音，再从短词拼写区分 or 和 al。"],
    [111, "english.hear-ou-and-ow-in-words-like-out-and-down", "用 out 和 down 听辨 ou 与部分 ow 的滑动元音", "spell", "ou", "ow", "~ou~t:0:开头就是滑动元音/d~ow~n:1:字母 w 在组合里/cl~ou~d:0:听中间的 aʊ/br~ow~n:1:韵脚接近 down", "ou 和 ow 在这些词里都能读成 aʊ。比较 show 时要换一组。"],
    [112, "english.hear-ow-in-show-and-now", "比较 show 和 now 这两类 ow 读音", "vowel", "ə→ʊ", "a→ʊ", "sh~ow~:0:从中央元音滑起/n~ow~:1:从较开口位置滑起/sn~ow~:0:对照 show/c~ow~:1:对照 now", "ow 在这两组词中读音不同。左图用圆点表示舌位移动的起点与终点。"],
    [113, "english.hear-peer-pressure-and-choose-a-response-with-room-for-choice", "听出同伴压力的来源并选择保留个人决定的英语回应", "reply", "ride", "同伴用大家都参加来催促。保留自己的决定。", "Everyone is going. You must come.", "I will decide after I check my plan.~smile~自行确认~All right. Let me know.", "I have no choice then.~sad~放弃选择~So you feel forced?", "You are a terrible friend.~angry~攻击对方~Why say that?", "everyone 说明压力来自从众要求。说明自己如何决定即可。"],
    [114, "english.hear-person-place-and-example-without-national-generalization", "听英语访客介绍时对齐人物、地点及其举出的例子", "wire", "Jo · park~tree~trees~Jo saw old trees in the park./Ann · lake~bird~birds~Ann watched birds by the lake./Kit · hill~tent~tents~Kit saw two tents on the hill.", "把每位访客、地点和举出的例子连起来。", "谁看见什么需要和地点一起记。不要只凭图猜。"],
    [115, "english.hear-ph-as-f-in-common-words", "在英语熟词中把 ph 听读为 /f/", "consonant", "f", "p", "~ph~one:0:气流持续摩擦/~p~en:1:闭唇再放开/~ph~oto:0:对照 phone/~p~aper:1:第一个辅音是 p", "ph 在这里作为一个组合表示 f 音。不要把 p 和 h 分开读。"],
    [116, "english.hear-present-and-plural-s-endings-by-the-last-sound", "听辨英语词尾 -s 的三个读音", "endings", "词尾 s", "s/z/ɪz", "cup~s~:0:前面是清辅音 p/box~es~:2:x 后增加一节/pen~s~:1:前面是鼻音 n/read~s~:1:前面是浊辅音 d", "先听原词末音，再判断词尾。拼写都是 s 或 es，读法却可能不同。"],
    [117, "english.hear-regular-past-ed-ending-by-last-sound", "按动词词尾实际发音辨认 -ed 的三种读法", "endings", "词尾 ed", "t/d/ɪd", "play~ed~:1:元音后常读 d/look~ed~:0:前面是清辅音 k/want~ed~:2:t 后面增加一节/need~ed~:2:d 后面增加一节", "先听动词末音。t 和 d 后的 ed 通常增加一个音节。"],
    [118, "english.hear-shared-vowel-in-air-and-chair", "按实音归类 air 和部分 ear、are 熟词", "spell", "air", "ear 或 are", "h~air~:0:组合在末尾/b~ear~:1:听 bear 的读法/ch~air~:0:与 hair 押韵/c~are~:1:以 are 结尾", "这四个词的韵部在常见读法中相近。换成 near，ear 的读音就不同。"],
    [119, "english.hear-silent-letters-in-familiar-kn-wr-and-mb-words", "在熟词中核对词首 kn、wr 和词尾 mb 的不发音字母", "spell", "不单读的词首", "不单读的词尾", "~k~now:0:保留 k 的拼写/thu~mb~:1:b 不单独读/~w~rite:0:实际从 r 起音/cli~mb~:1:末尾听到 m", "kn 中 k、wr 中 w 和这两个 mb 词尾的 b 都写出来，但不额外发音。"],
    [120, "english.hear-teen-and-tens-in-english-quantities", "结合重拍和词尾听辨十几与整十", "stress", "十几", "整十", "thir~teen~:0:独立读数重在末尾:01/~thir~ty:1:首音节突出:10/four~teen~:0:注意末尾 n:01/~for~ty:1:结尾没有 n:10", "用重读位置和末尾 n 交叉检查。数字接名词或对比时重音可能改变。"],
    [121, "english.hear-temporary-pet-care-versus-ownership-and-wish", "听英语宠物对话时区分归属、临时照护与未来意愿", "wire", "主人~dog~Ann~The dog belongs to Ann./临时照料~meal~Kit~Kit feeds it this week./将来意愿~heart~Jo~Jo hopes to have a dog one day.", "核对宠物现在是谁的、谁临时帮忙、谁只表达愿望。", "belongs to 表归属，this week 限定照护时段，hopes 表愿望。"],
    [122, "english.hear-the-final-nasal-in-common-ing-words", "听辨常见 ing 词的词尾鼻音", "consonant", "ŋ", "n", "swi~ng~:0:舌后部抬起/thi~n~:1:舌尖靠近上齿龈/si~ng~:0:结尾没有额外的 g/si~n~:1:听词尾 n", "词尾 ng 常表示一个鼻音 ŋ。对照 sing 和 sin，留意舌头接触的位置。"],
    [123, "english.hear-the-main-vowels-in-on-and-come", "听辨 o 在 on 和 come 一类词里的不同元音", "vowel", "ɒ", "ʌ", "~o~n:0:英式示例圆唇/c~o~me:1:更靠中间/h~o~t:0:与 on 一组/s~o~me:1:与 come 押韵", "本练习按英式示例找韵母，换一种口音 on 的元音可能不同。"],
    [124, "english.hear-the-shared-middle-sound-in-turn-and-shirt", "听辨 turn 和 shirt 中 ir、ur 的重读元音", "spell", "ur", "ir", "t~ur~n:0:读音看重读部分/sh~ir~t:1:元音在 sh 之后/b~ur~n:0:对照 turn/b~ir~d:1:对照 shirt", "非卷舌英式示例中这两组重读元音都可读 ɜː，换到拼写任务仍须分辨 ur 与 ir。"],
    [125, "english.hear-unreleased-stop-between-words", "模仿相邻塞音之间的自然衔接", "link", "两个塞音相邻", "辅音接元音", "bi~g p~ark:0:两个闭塞位置相邻/bi~g a~pple:1:后词以元音开头/goo~d b~oy:0:不要在中间加元音/goo~d i~dea:1:过渡到元音", "塞音相邻时前一个音可以不完全释放，听起来较短不代表拼写缺字。"],
    [126, "english.hear-weak-and-strong-can-in-a-question-and-reply", "听辨 can 在英语问句和短答中的轻重读法", "stress", "can 较弱", "can 突出", "~Can~ you swim?:0:问对方会不会:001/Yes, I ~can~.:1:作为肯定短答:001/We ~can~ run.:0:平静说明能力:001/We ~can~!:1:强调肯定:01", "can 是否成为重读焦点和句中的作用有关。"],
    [127, "english.hear-weak-or-full-form-of-english-function-words", "听辨常见介词和情态动词在语流中的强读与弱读", "stress", "功能词轻读", "功能词重读", "Go ~to~ school.:0:中间介词常轻读:101/Who is it ~for~?:1:句末介词:1001/We ~can~ leave.:0:重音在 leave:001/Yes, we ~can~.:1:短答重音:001", "不要把弱读理解为省去了这个词。按语境补回介词或情态动词。"],
    [128, "english.hear-which-english-words-are-contracted", "从英语口语缩约还原主语和限定动词", "link", "is", "has", "She~’s~ here.:0:后接地点/He~’s~ eaten.:1:接过去分词表示已吃过/He~’s~ ready.:0:接形容词/She~’s~ gone home.:1:已回家", "把缩约还原后连同主语一起读。"],
    [129, "english.holiday-diary-show-change-of-feeling-with-event", "用日记里的事件解释感受为何变化", "reel", "sad~worried~I felt worried before the show./people~friends~My friends sat in front./smile~relaxed~Seeing them helped me relax.", "把日记的情绪词放回事件前后。", "seeing them 指看到朋友，解释了放松的原因。"],
    [130, "english.holiday-names-versus-events-in-english-calendars", "在英文日历区分节日名称、日期和活动", "calendar", "June/April", "1/22", "Children’s Day in China is on June first./Earth Day is on April twenty-second.", "把活动名称和月日一起记下，不要把节日名称当成日期。"],
    [131, "english.home-chore-handoff-confirm-owner-and-checkpoint", "家务协商后确认新负责人和交接时点", "dispatch", "Duty roster", "原值日~broom~I sweep on Fridays, says Jo.~Jo · Fri/提议~people~May offers to take over next week.~May · offer/确认~note~Agreed. May starts next Friday.~May · next Fri", "按播报确定从哪次值日起换人。", "Jo 本周仍负责，May 从下周五接手。"],
    [132, "english.identify-a-consonant-by-an-english-ipa-contrast", "从英语音标和范读区分易混辅音", "endings", "辅音差别", "ŋ/ŋk/n", "ri~ng~:0:后面不再读 k/ba~nk~:1:鼻音之后还有 k/ra~n~:2:舌尖触齿龈/dri~nk~:1:对照 bank", "听完鼻音先别急着选，再确认后面是否紧跟了 k。"],
    [133, "english.identify-a-music-recording-from-english-version-clues", "从英语录音介绍区分曲目与它的演奏版本", "wire", "Work~book~Clouds~The piece is called Clouds./Version A~piano~piano~The first version uses a piano./Version B~people~group~A group plays the second version.", "给虚构曲目和两种演出版本归档。", "标题相同，演奏版本可以不同。这里只练习听懂介绍。"],
    [134, "english.identify-a-school-event-by-its-evidence", "根据活动目的和参加方式辨别英文校园活动", "wire", "read~book~book club~Read stories together at the book club./run~run~sports day~Join a race on sports day./show art~paint~art fair~Bring a picture to the art fair.", "根据参加方式找到对应校园活动。", "读故事、参加比赛和带画参展是三种不同的参加方式。"],
    [135, "english.identify-a-vowel-by-an-english-ipa-contrast", "从英语音标和录音核对元音音质", "endings", "重读元音", "iː/ɪ/e", "sh~ee~p:0:高而靠前/sh~i~p:1:比 iː 稍低/sh~e~ll:2:开口更大/l~ea~f:0:对照 sheep", "用同一个说话人的例子比较元音音质，再把拼写和音标连起来。"],
    [136, "english.identify-final-m-and-n-by-sound-and-context", "从词尾发音和语境区分 /m/ 与 /n/", "consonant", "m", "n", "tea~m~:0:结尾闭双唇/tee~n~:1:结尾舌尖上抬/see~m~:0:合唇收尾/see~n~:1:双唇不用合上", "先听尾音，再根据句意核对 team 和 teen。练习时可以用镜子检查口形。"],
    [137, "english.identify-h-versus-w-at-the-start-of-a-spoken-word", "结合词首 /h/、/w/ 和句中线索核对英语录音", "consonant", "h", "w", "~h~ill:0:气流通过声门/~w~ill:1:双唇先收圆/~h~at:0:与 hill 同类/~w~et:1:从圆唇滑开", "听词首气流与唇形差异，再用句子里的物品或动作核对。"],
    [138, "english.identify-onset-s-or-sh-in-a-venue-word", "根据英语开头 /s/、/ʃ/ 和场景线索辨认路线词", "consonant", "s", "ʃ", "~s~ee:0:听开头摩擦音/~sh~e:1:舌位略后移/~s~ip:0:保持 s 音/~sh~ip:1:对照 sip", "ship 的开头写两个字母，合成一个 ʃ 音。不能用字母数代替声音数。"],
    [139, "english.identify-voicing-of-f-and-v-in-familiar-words", "结合词首摩擦音和语境区分英语 /f/ 与 /v/", "consonant", "f", "v", "~f~an:0:声带不振动/~v~an:1:有振动/~f~ine:0:上齿贴近下唇/~v~ine:1:注意声带振动", "f 和 v 发音部位接近。轻触喉部感受发音时的振动差异。"],
    [140, "english.identify-voicing-of-final-t-and-d", "用词尾实际发音和语境区分英语 /t/ 与 /d/", "consonant", "t", "d", "ca~t~:0:结尾清辅音/ba~d~:1:结尾浊辅音/se~t~:0:对照 said/sai~d~:1:对照 set", "听前面元音的长短和词尾闭塞。实际语流里的 d 也可能不明显。"],
    [141, "english.incident-timeline-integrate-alert-and-observation-sources", "用警示记录和见闻拼出可追溯的英语事件线", "reel", "note~08.00~At eight the board showed a warning./rain~08.15~Jo saw rain at eight fifteen./radio~08.30~The radio repeated the warning at eight thirty.", "按报时接片，再区分告示、见闻和重播。", "第二条是个人所见，第一和第三条是警示的发布和重复。"],
    [142, "english.infer-a-speakers-purpose-from-a-call-to-action", "听英语简讯中的行动号召，区分邀请和告知", "reply", "email", "从活动简讯中找出可落实的邀请。", "The fair is on Friday. Join us by email.", "It will be Friday.~bored~只复述日期~Will you sign up?", "I will email to sign up.~smile~邮件报名~We will send the form.", "I like fairs.~shock~只说喜好~Will you contact us?", "首句告知时间，join us by email 给出行动与途径。"],
    [143, "english.infer-next-programme-topic-from-an-english-rhetorical-introduction", "在英语节目开头用引题问句预测后续主题", "sorter", "从英语节目开头追踪问题指向的内容。", "开场问题~bird~Why do some birds travel so far?/预想主题~map~We may hear about migration./实播内容~radio~Today we follow birds on their journey.", "预想先由疑问句提出，再根据实际开场确认，不能先当作事实。"],
    [144, "english.interpret-a-public-saying-in-the-setting-of-a-life", "联系生平语境解释英文材料转述的名言", "folio", "把虚构人物的格言放回当时的经历。", "早期~book~Mia had little time to read./做法~clock~She read one page each morning./自述~chat~Mia said small steps mattered.", "She read every morning.~101~第二页有明确频率。/She had lots of reading time.~211~little 说明时间有限。/She valued small steps.~110~第三页是转述。", "每日一页说明这里的小步积累指什么。"],
    [145, "english.introduce-a-friend-in-english-with-the-right-name-and-person", "用英语介绍朋友并让姓名与人物对上", "greet", "May", "Tom", "Tom, this is my friend Jo./May, meet my friend Bo.", "Hi, Jo!/Hello, Bo!", "先听介绍者说出的朋友姓名，再向这位新朋友打招呼。"],
    [146, "english.justify-an-english-music-choice-for-a-specific-setting", "用听到的音乐特点解释某一场合的英文选择", "folio", "用英文介绍中提到的声音特点说明选用场合。", "开场~stage~The opener is fast and loud./休息~tea~The break has quiet background sound./感受~smile~Jo likes the opener best.", "The opener is loud.~011~响亮是提到的特点。/The break is quiet.~101~休息时保持轻声。/Everyone prefers the opener.~111~只听到 Jo 的偏好。", "若要轻声交谈，第二页的声音描述更符合条件。"],
    [147, "english.keep-each-consonant-in-common-starting-clusters", "连贯读出词首相邻的两个或三个辅音", "spell", "起首两个辅音", "起首三个辅音", "~sl~ow:0:s 后紧接 l/~spr~ing:1:s、p、r 相邻/~pl~ay:0:p 后紧接 l/~str~ong:1:三个音接续", "听开头相邻的辅音，读时尽量不在两个音之间添加元音。"],
    [148, "english.keep-each-participant-s-reason-with-the-right-speaker-in-an-english-group-report", "在英语小组汇报中给理由保留正确的说话人", "wire", "Lee~clock~shorter~Lee wants a shorter visit to save time./May~bus~cheaper~May chooses the bus to save money./Sam~tree~quieter~Sam prefers the park for its quiet paths.", "从小组汇报中保留每个人的理由。", "同一个小组可以提出不同方案，不能把所有理由都写成组长意见。"],
    [149, "english.keep-the-kw-start-in-familiar-qu-words", "在常见 qu 熟词开头连贯听读 /kw/", "consonant", "kw", "k", "~qu~een:0:先闭塞再圆唇/~k~ey:1:直接接元音/~qu~ick:0:听 w 的滑动/~c~ar:1:辅音后接元音", "queen 和 quick 中 qu 对应 kw，不能把所有带 q 的单词一概而论。"],
    [150, "english.landmark-country-key", "按地标图和英文图例核对国家名", "passport"],
    [151, "english.landmark-names-match-place-clue", "用英文名称和文本线索识别不同地方的文化标志", "passport"],
    [152, "english.landmark-turn-verify-destination-after-route-update", "用地标、转向和入口核对英文路线更新", "junction"],
    [153, "english.last-sound-final-consonant-match", "比较简短词结尾发出的辅音", "consonant", "p", "t", "cu~p~:0:双唇闭合/cu~t~:1:舌尖靠近上齿龈/ca~p~:0:听末尾闭塞/ca~t~:1:对照 cap", "保持词首不动，改最后一个辅音，听词义怎样改变。"],
    [154, "english.leave-and-relay-an-english-phone-message-with-confirmed-fields", "听英语电话后记录约定、物品责任和变更", "dispatch", "Phone memo", "约定~clock~Meet at three in the hall.~3 · hall/物品~book~I will bring the books, says Jo.~Jo · books/变更~school~Same time. Meet in class instead.~3 · class · Jo brings books", "随着电话更正保留时间、场地和分工。", "只换了地点。仍是三点，书仍由 Jo 带。"],
    [155, "english.link-final-consonant-to-next-vowel", "连读常见英语短语中辅音接元音的两词", "link", "辅音接元音", "辅音接辅音", "pic~k i~t up:0:k 后紧接元音/pic~k t~wo:1:k 后面接 t/tur~n o~ff:0:n 接到元音上/tur~n l~eft:1:n 后面接 l", "连读时词的边界在声音里可能不明显，写下来仍要分词。"],
    [156, "english.listen-and-take-selective-notes-on-a-helpful-action", "听英语人物访谈并选记行动及其影响", "sorter", "为访谈分清人物行动、结果和解释。", "行动~book~Lee opened a reading corner./记录变化~bars~Visits rose from six to ten./解释~chat~Lee thinks the new seats helped.", "到访增加是记录。归因于座位是受访者的看法。"],
    [157, "english.listen-to-a-contribution-account-and-separate-person-role-and-team-result", "听读英语事迹，分清个人分工与团队成果", "wire", "May~map~route~May drew the route./Jo~email~email~Jo sent the invitation./Team~people~tour~The team ran the tour together.", "核对两项分工和团队成果。", "together 标明合作完成的成果，不能只归到负责画路线的人身上。"],
    [158, "english.listen-to-a-growth-story-and-recover-what-helped", "听成长故事时分清困难、帮助和结果", "reel", "ride~hard~I could not ride a bike./people~help~My sister helped me practise./ride+smile~success~Now I can ride.", "按故事复原困难、帮助和结果。", "过去不能做的事在练习后做到了。sister 是提供帮助的人。"],
    [159, "english.listen-to-a-weekly-school-timetable-and-check-club-times", "听英语课程和社团安排后核对星期与时段", "week", "Art/PE/Band", "Art is at nine./PE is after lunch./Band is at four.", "先锁定课程，再核对活动属于上午还是下午。"],
    [160, "english.listen-to-an-english-group-plan-and-match-person-to-action", "听英语小组讨论，按人记录将做的工作", "survey", "负责人", "Team A/Team B", "draw/write", "paint/pencil", "Joe/May/Kit/Ann", "Joe will draw for Team A./May will write for Team A./Kit will draw for Team B./Ann will write for Team B.", "抓住 will 后的动作，把名字放到对应组的分工表中。"],
    [161, "english.listen-to-chores-dialogues-and-keep-the-time-frame", "听家务对话时分清平时、眼下和之后的安排", "dispatch", "At home", "平时~broom~Kit usually sweeps the floor.~Kit · sweeps/此刻~meal~Now Kit is doing the dishes.~Kit · dishes/稍后~clothes~Kit will fold the shirts later.~Kit · shirts later", "根据时间词保留对应的家务。", "usually、now 和 later 说明不同的时间关系。"],
    [162, "english.listen-to-community-directions-and-check-a-destination-on-a-map", "听社区英语指路后核对参照物、转弯和终点", "junction"],
    [163, "english.listen-to-repetition-pauses-and-speaker-self-repair", "借重复、停顿和自我修正判断英语发言的最终意思", "dispatch", "Final words", "初说~clock~We meet at six, six.~6/犹豫~bored~Six, um, let me check.~6 · checking/更正~note~Sorry, I mean seven.~7", "分清重复和真正修改时间的表达。", "I mean 后面给出最终时刻，重复两次仍只是一项记录。"],
    [164, "english.listen-to-revised-quantity-and-total-in-an-english-purchase", "从英语买卖对话记下最终数量、合计和实际用途", "bill", "juice", "Juice", "5", "4", "One juice for our class./Make that four for our class."],
    [165, "english.listen-to-which-traits-and-abilities-an-english-introduction-confirms", "从英语人物介绍分清特点、会做的事与需要的帮助", "wire", "特点~smile~friendly~She is friendly./本领~paint~draw~She can draw maps./需要帮助~book~reading~She needs help with reading.", "分清介绍里的特点、本领和需要。", "can 后面接能做的事，needs help with 引出需要协助的内容。"],
    [166, "english.local-event-news-brief-preserve-location-and-status", "为校园播报筛选事件主旨、影响范围和下一次更新时间", "dispatch", "School news", "事件~book~The library is closed today.~library closed/范围~school~Other rooms are open.~library only/更新时间~radio~Our next report is at noon.~library only · update 12", "保留受影响范围和下次更新时间。", "noon 是下一次播报时间，不能填作重开时间。"],
    [167, "english.map-scale-label-versus-unscaled-picture-in-english", "辨认英文地图上的比例尺与非按比例示意", "distance"],
    [168, "english.match-a-floor-label-to-a-room-in-an-english-tour", "在英语导览中用楼层称呼和门牌同时找房间", "rooms"],
    [169, "english.match-an-animal-threat-to-a-supported-conservation-action", "从英语保护材料把所见威胁与有依据的行动对应", "reply", "lake", "观察到岸边有垃圾，只报告有证据的情况。", "We saw litter by the lake today.", "The whole lake is dead.~shock~扩大范围~We did not check the whole lake.", "A factory did this.~angry~猜来源~Do we know who left it?", "Let us report the spot to the park team.~smile~报位置~We can show them our photo.", "目击记录支持报告具体位置。来源和全湖情况需要另查。"],
    [170, "english.match-an-english-school-sign-to-a-place-and-activity", "把英语校园标牌与地点和活动配对", "rooms"],
    [171, "english.match-home-room-words-to-activities-and-labels", "从用途和构词线索辨认英语房间名称", "rooms"],
    [172, "english.match-online-and-print-english-resources-to-a-question", "按英语学习问题选用网上与纸本资源", "reply", "book", "想核对本班纸质读本的图注页码。选择适合的资料。", "Which page has the photo in our edition?", "I will check our printed copy.~smile~核对本版~It is on page twelve in this copy.", "I found an older edition online.~bored~查另一版~Are the page numbers the same?", "Here is a general dictionary.~shock~查词义~We still need the page.", "同版扫描件也可核页。只确认同名书还不足以断定页码。"],
    [173, "english.match-spoken-letter-names-to-written-symbols", "听辨26个英文字母的名称并按顺序记录", "az"],
    [174, "english.model-question-intonation-for-information-and-alternatives", "跟读一般疑问句、信息问句和选择问句的范例语调", "pitch", "Is this ~your bag~?:0:一般疑问句确认归属/Where is ~your bag~?:1:信息问句询问地点/Tea ~or coffee~?:2:列出两项供对方选择", "换问法后跟着重读音节往后听。"],
    [175, "english.name-introduction-turn-taking", "问新同伴的名字并作自我介绍", "greet", "Jo", "Kit", "What is your name?/What is your name?", "I am Kit./I am Jo.", "问的是对方的名字，回答时说自己的名字。"],
    [176, "english.nature-measurement-label-reference-and-units-in-english", "从英语景观资料区分海拔、高出基面与测量单位", "measure"],
    [177, "english.number-label-or-quantity-in-context", "从英语提示区分编号与实际数量", "stock", "people", "group", "groups", "Bus seventeen takes three groups./Four groups on bus seventeen.", "3/4", "seventeen 标识车号，不能拿它当作车上的组数。"],
    [178, "english.obligation-prohibition-and-no-obligation-in-rules", "区分 have to、mustn't 和 don't have to 表达的规则强度", "wire", "have to~tag~wear ID~You have to wear your ID./mustn’t~run~no running~You must not run here./don’t have to~book~optional~You do not have to bring a book.", "按题设分别连接必须、禁止和自选事项。", "don’t have to 允许不做。mustn’t 明确禁止。"],
    [179, "english.offer-help-specific-action-needs", "根据正在做的家务提出一项对方用得上的帮助", "reply", "broom", "家人正在扫地，手上没有簸箕。", "I am sweeping. Where is the dustpan?", "I can bring it to you.~smile~递簸箕~Thanks. I can finish now.", "Shall I turn on the radio?~bored~开收音机~I still need the dustpan.", "Lunch is ready.~shock~报饭点~Let me finish first.", "先看当前动作，再听缺的物品。it 接回 dustpan。"],
    [180, "english.open-final-e-in-common-one-syllable-words", "在 me、he 一类短词中读出词尾元音 e", "vowel", "iː", "e", "m~e~:0:末尾元音/m~e~t:1:注意末尾 t/h~e~:0:与 me 押韵/h~e~n:1:注意末尾 n", "先读完整短词，再看有没有辅音留在 e 后面。"],
    [181, "english.paired-place-images-match-viewpoint-and-caption-time", "比对不同时期的英语图文材料时核对视角和日期", "photos"],
    [182, "english.past-regular-vs-irregular", "区分规则与不规则动词过去式", "endings", "过去式的构成", "规则变化/不规则变化", "walk~ed~:0:walk 末尾加 ed/~went~:1:go 变 went/play~ed~:0:play 末尾加 ed/~saw~:1:see 变 saw", "过去时间并不保证单词有 ed 词尾。"],
    [183, "english.pause-between-meaning-groups-when-reading", "根据意思和范读在英语短句中划分停顿", "phrases", "After ~school, ~we play ~ball.:2:先说放学以后:After school 作为一个时间块/Look ~at ~the red ~bus.:2:看那辆红车:look at 连起来，后面接看的对象", "在需要分段慢读时保持短语完整。"],
    [184, "english.pep-starting-line-g1-ask-and-tell-a-name", "听懂问名字并作回应", "greet", "Ann", "Bo", "Who are you?/What is your name?", "I am Bo./My name is Ann.", "I 和 my 随着说话人改变。"],
    [185, "english.pep-starting-line-g1-follow-classroom-action-and-show-object", "听懂起立、坐下和出示文具", "mime"],
    [186, "english.pep-starting-line-g1-greet-and-say-goodbye", "听懂学校问候与告别", "greet", "Jo", "Bo", "Good morning, Bo!/Bye, Jo!", "Good morning, Jo!/Bye, Bo!", "早晨见面可以说 Good morning，放学分开可以说 Bye。"],
    [187, "english.pep-starting-line-g1-hear-open-it-in-a-picture-sequence", "听故事口令找到要打开的东西", "basket", "book/door/box", "书/门/盒子", "book/door/box", "Open the door./Open the book./Open the box.", "1/0/2", "三个动作都用 open，后面接要打开的东西。"],
    [188, "english.pep-starting-line-g1-match-a-classroom-speaker-to-an-item", "听一句话找出展示物品的同伴", "basket", "pencil/book/ruler", "Bo/May/Ann", "Bo/May/Ann", "May has a book./Bo has a pencil./Ann has a ruler.", "1/0/2", "先看名字下面的物品，再把对应人物和物品一起记住。"],
    [189, "english.pep-starting-line-g1-notice-the-missing-school-item", "在文具游戏里找少了哪一样", "missing"],
    [190, "english.pep-starting-line-g1-order-story-scenes-by-good-night-and-morning", "从问候和画面排故事开头结尾", "greet", "Kit", "Ann", "Hi, Ann!/See you, Kit!", "Hello, Kit!/See you, Ann!", "相遇在故事开头，离开在结尾。"],
    [191, "english.pep-starting-line-g1-recognize-school-supply-and-teacher-words", "听音辨认四种文具和老师", "basket", "pencil/ruler/eraser/book/teacher", "铅笔/尺/橡皮/书/老师", "pencil/ruler/eraser/book/teacher", "Pencil, then book. Find the book./Show me the eraser./Point to the teacher./Find a ruler. Now show me a pencil.", "3/2/4/0", "听完整句。如果有第二条指令，按最后的要求选。"],
    [192, "english.pep-starting-line-g1-review-with-school-supply-sticker-choices", "听线索给复习图补文具标签", "basket", "pencil/book/eraser/ruler", "笔/书/橡皮/尺", "pencil/book/eraser/ruler", "I read it. It is a book./It is long. A ruler./I draw with it. A pencil./An eraser. I can rub it out.", "1/3/0/2", "先看用途，再听物品的名字。"],
    [193, "english.pep-starting-line-g1-say-what-i-have-in-a-school-game", "用 I have 说自己拿的文具", "basket", "pencil/book/ruler", "铅笔/书/尺", "pencil/book/ruler", "I have a book./I have a ruler./I have a pencil.", "1/2/0", "用 I have 加自己拿到的文具名。"],
    [194, "english.pep-starting-line-g1l-answer-a-where-question-with-the-given-position", "听出问位置并用完整位置回应", "desk", "book", "under/on/in", "用完整的句子回答 Where is the book? 先说物品，再说位置。"],
    [195, "english.pep-starting-line-g1l-choose-the-target-from-a-busy-classroom-picture", "先找被问到的东西，再说它在哪里", "desk", "pencil", "on/in/under", "先锁定铅笔，再用参照物 box 说明它的位置。"],
    [196, "english.pep-starting-line-g1l-hear-classroom-place-words", "听音选教室物品与位置图", "desk", "book", "in/under/on", "in 在里面，under 在下方，on 表示放在上面。"],
    [197, "english.pep-starting-line-g1l-match-public-sign-capitals-a-through-d", "听字母名，认生活标志上的 A–D", "letters", "ABCD", "_ant/_book/_cat/_dog", "开头是 A、B、C、D 之一，注意大写标志的字形。"],
    [198, "english.pep-starting-line-g1l-place-an-item-by-heard-instruction", "按英语指令把物品放到指定位置", "desk", "pencil", "under/in/on", "听清物品和介词两个线索，按指令检查铅笔放在哪里。"],
    [199, "english.pep-starting-line-g1l-reason-about-classroom-objects-stored-one-inside-another", "听连着两次收纳，找物品最外层的位置", "layers"],
    [200, "english.pep-starting-line-g1l-replace-a-location-guess-with-the-found-place", "用终于找到的画面订正位置猜测", "reel", "box~box~In the box?/work~bag~In my bag?/pencil+book~book~Here! Under the book.", "区分两次猜测和最后一次发现。", "前两格只是问。听到 Here 后用 under the book 改正猜测。"],
    [201, "english.pep-starting-line-g2l-act-out-a-play-command-in-class", "听活动口令，选择相应的课堂模仿动作", "mime"],
    [202, "english.pep-starting-line-g2l-answer-from-the-character-card-in-a-play-role", "扮演角色时依据角色卡回答会不会", "survey", "本领", "Ben/May", "run/swim", "run/swim", "yes/no/no/yes", "Ben can run./Ben cannot swim./May cannot run./May can swim.", "按照角色卡回答 Can you，每个人的回答可能不同。"],
    [203, "english.pep-starting-line-g2l-attribute-a-routine-answer-to-the-character-who-actually-speaks", "在作息故事中把答话归给实际开口的角色", "reel", "day+meal~May~May says, I eat at seven./bus~Leo~Leo says, I go to school./book~Ann~Ann says, I read at ten.", "把同一故事中的答话交给真正开口的人。", "I 每次都指当前说话人，换一格再认人。"],
    [204, "english.pep-starting-line-g2l-bind-a-playtime-activity-to-the-time-spoken", "听现在几点并把约定活动放进相应时刻格", "hours", "Mia", "Play/Read/Sleep", "16/15/21", "先在答语里找到时刻，再看属于哪一项作息。"],
    [205, "english.pep-starting-line-g2l-bind-a-when-answer-to-the-asked-daily-routine", "把 When 问句的时刻答语归到被问的作息", "hours", "When do you …?", "eat/play/read", "7/16/19", "When 问时间。用 at 引出作息发生的时刻。"],
    [206, "english.pep-starting-line-g2l-change-only-the-weather-marks-on-a-matching-scene", "在同样的底图上只更换英语描述要求的天气线索", "climate", "Park/School", "Morning/Afternoon", "day+It is sunny./rain+It is rainy./wind+It is windy./day+It is sunny.", "保持地点不变，只替换描述要求的天气线索。"],
    [207, "english.pep-starting-line-g2l-check-an-activity-picture-against-two-clues", "用露出的动作图和听到的词补全活动贴纸", "basket", "run/swim/ride", "跑/游/骑", "run/swim/ride", "I can swim./I can run./I can ride a bike.", "1/0/2", "先猜活动，打开遮片再听一次。"],
    [208, "english.pep-starting-line-g2l-check-the-current-day-before-reusing-an-activity-suggestion", "从再次询问星期判断哪项活动建议仍适用", "week", "Run/Read/Play", "When can we run?/Can we read together?/Let us play.", "重新确认星期后再决定提议是哪一天可行。"],
    [209, "english.pep-starting-line-g2l-choose-a-play-activity-from-the-described-weather-card", "听天气并按活动卡选游戏建议", "climate", "Park/Pool", "Morning/Afternoon", "wind+It is windy. Let us fly a kite./rain+It rains. Let us draw inside./day+It is sunny. How about a game?/rain+It is wet. Let us go inside.", "先听天气，再核对同伴提出的活动。"],
    [210, "english.pep-starting-line-g2l-distinguish-a-weather-opportunity-from-the-activity-done", "分清故事里的活动提议与实际去做", "reel", "swim~swim~Let us swim./rain~rain~Oh, it is raining./chess~chess~We play chess at home.", "先记提议，天气变了再看最后做了什么。", "Let us 引出提议。最后一句交代实际行动。"],
    [211, "english.pep-starting-line-g2l-distinguish-breakfast-lunch-and-dinner-in-a-routine-phrase", "听清饭餐词，识别早饭、午饭与晚饭图", "hours", "Meal time", "Breakfast/Lunch/Dinner", "7/12/18", "这里用一天三个时段表示示例家庭的三餐。"],
    [212, "english.pep-starting-line-g2l-distinguish-the-favourite-season-from-the-season-today", "从谈话里分清最喜欢的季节和眼前的季节", "reel", "snow~winter~I like winter best./day~summer~It is summer now./swim~swim~Let us swim today.", "分清最喜欢的季节和眼前的季节。", "best 说偏好，now 说眼前。冬天是偏好，夏天是当前季节。"],
    [213, "english.pep-starting-line-g2l-explain-a-story-refusal-using-earlier-work-and-choices", "回找前面是否帮忙的行动，解释结尾的拒绝", "reel", "plant~ask~Can you help me?/sleep~no help~No, I want to sleep./bread~refuse~No bread for me? No. You did not help.", "回到前一格，寻找结尾拒绝的理由。", "故事里先拒绝帮忙，结尾才出现分面包时的拒绝。"],
    [214, "english.pep-starting-line-g2l-guess-the-season-on-a-card-from-weather-and-a-play-clue", "把天气和活动线索一起用于猜季节卡", "climate", "Lake/Hill", "Summer/Winter", "day+Sunny. We swim./snow+Snowy. We skate./rain+Rainy. We read./wind+Windy. We walk.", "练习卡同时提供活动和季节。只凭一个天气词不能确定季节。"],
    [215, "english.pep-starting-line-g2l-hear-an-ability-question-in-a-play-scene", "听懂同伴用 Can you 问哪项本领", "survey", "本领", "Jo/Bo", "ride/swim", "ride/swim", "no/yes/yes/no", "Jo, can you ride? No./Jo, can you swim? Yes./Bo, can you ride? Yes./Bo, can you swim? No.", "can you 之后的活动决定列，叫到的名字决定行。"],
    [216, "english.pep-starting-line-g2l-identify-play-actions-from-spoken-phrases", "听英语词组辨认游戏项目", "basket", "chess/sport/ride", "棋/球/车", "chess/ball/bike", "Play chess./Ride a bike./Play ball.", "0/2/1", "play 和 ride 后面的词说明具体项目。"],
    [217, "english.pep-starting-line-g2l-keep-can-and-cannot-with-the-asked-play-activity", "把会与不会的回答对准刚问的活动", "survey", "本领", "May/Leo", "draw/ride", "paint/ride", "yes/no/yes/yes", "May, draw? Yes, I can./May, ride? No, I cannot./Leo, draw? Yes, I can./Leo, ride? Yes, I can.", "把回答接在刚刚问到的本领后面。"],
    [218, "english.pep-starting-line-g2l-keep-garden-work-in-order-through-more-than-one-season", "按季节排列同一项收成的几个步骤", "reel", "plant~spring~In spring we plant./drop+day~summer~In summer we water the plants./apple+tree~fall~In the fall we pick apples./box+apple~winter~In winter we eat the apples we kept.", "按季节追踪种植、照料、收获和保存。", "按同一果园的活动顺序复述。不同植株成熟时间可以不同。"],
    [219, "english.pep-starting-line-g2l-keep-opposite-weather-preferences-with-the-speakers-who-expressed-them", "将不同角色对同一天气的喜好各自记清", "survey", "喜欢", "Bo/May", "rain/snow", "rain/snow", "yes/no/no/yes", "Bo likes rain./Bo does not like snow./May does not like rain./May likes snow.", "同一天气不代表同样喜好。"],
    [220, "english.pep-starting-line-g2l-keep-wind-when-a-new-weather-sentence-updates-the-sky", "听出新天气提示补充了哪条条件，保留仍成立的另一条", "climate", "Town/Lake", "First/Update", "day+It is sunny./wind+It is still sunny but now windy./wind+It is windy./rain+It is still windy and now rainy.", "更新时指出新增的天气图标。still 表示前面的天气信息仍要保留。"],
    [221, "english.pep-starting-line-g2l-link-a-peer-and-play-activity-to-the-story-weekday", "用一周故事辨认哪天与哪位同伴做了哪项活动", "week", "Jo/Bo/Kit", "Jo swims./Bo runs./Kit reads.", "把同伴和活动当作一组读，不要把下一天的人名抄过来。"],
    [222, "english.pep-starting-line-g2l-mark-a-name-at-the-crossing-of-favourite-season-and-activity", "用季节和活动定位交叉格，把同伴姓名填进去", "survey", "参加者", "spring/fall", "read/run", "book/run", "Ben/Jo/Jo/May", "Ben reads in spring./Jo runs in spring./Jo reads in the fall./May runs in the fall.", "先找季节，再看活动，两个条件一起决定姓名。"],
    [223, "english.pep-starting-line-g2l-match-a-heard-weekday-to-its-printed-short-label", "把听到的完整星期名称对应到日历短标签", "weekday"],
    [224, "english.pep-starting-line-g2l-match-go-home-and-go-to-school-to-different-routine-actions", "听作息口令，分清去学校与回家", "hours", "My school day", "Go to school/Go home", "8/16", "听清去向。上午上学和下午回家是两个动作。"],
    [225, "english.pep-starting-line-g2l-pick-q-through-u-letter-case-to-fit-a-picture-word", "在图词里补入 Q 到 U 中形态合适的小写首字母", "letters", "QRSTU", "_queen/_red/_sun/_up", "先判断开头要哪个字母名，再比较对应小写的字形。"],
    [226, "english.pep-starting-line-g2l-place-a-heard-daily-time-in-the-person-and-routine-survey-cell", "把听到的作息时刻写进人名与活动交叉格", "hours", "Jo", "Swim/Eat/Read", "9/12/15", "按姓名锁定一张表，再核对活动所在行的时刻。"],
    [227, "english.pep-starting-line-g2l-place-a-heard-weekday-between-its-neighbors-in-a-repeating-row", "在循环周序中用邻居检查星期卡的位置", "weekday"],
    [228, "english.pep-starting-line-g2l-put-a-short-weather-reply-with-the-place-asked-about", "把省略地点的天气答语接回刚问的地方", "climate", "At home/At school", "Morning/Noon", "rain+It is rainy here./day+Sunny now./snow+Snowy here./wind+It is windy now.", "地点来自上一问。here 指当前说话人所在的位置。"],
    [229, "english.pep-starting-line-g2l-put-a-v-through-z-sound-at-the-correct-place-in-a-picture-word", "依图词空位判断 V 到 Z 的字母补在词首还是词尾", "letters", "VWXYZ", "_van/_wet/bo_x/ke_y", "先定位缺口。van、wet 缺开头，box、key 缺结尾。"],
    [230, "english.pep-starting-line-g2l-record-an-ability-answer-in-the-person-and-activity-cell", "把同伴回答记进姓名与项目交叉格", "survey", "喜欢", "Jo/Ann", "ball/chess", "sport/chess", "no/yes/yes/no", "Jo, do you like ball games? No./Jo, chess? Yes./Ann, ball games? Yes./Ann, chess? No.", "把 Yes 或 No 记到当前姓名和项目交叉格。"],
    [231, "english.pep-starting-line-g2l-record-the-weather-guess-the-actor-confirms", "听清哪一个天气猜测得到表演者的肯定", "climate", "Jo/Mia", "Guess/Answer", "wind+Is it windy?/wind+Yes, it is windy./day+Is it sunny?/rain+No, it is rainy.", "后一句回答才能确认或否定原来的猜测。"],
    [232, "english.pep-starting-line-g2l-resolve-a-story-ending-group-reference-across-several-scenes", "从故事各格找出结尾的“这些孩子”指哪些人", "reel", "book~Bo~Bo reads./paint~May~May draws./book+paint~Bo and May~These children help us.", "找出这些孩子包括前面哪两个人。", "最后一句用 these children 同时指前面出现的 Bo 和 May。"],
    [233, "english.pep-starting-line-g2l-resolve-them-as-the-object-carried-through-the-garden-panels", "从前一格找出 them 指的是哪样东西", "reel", "apple+apple~apples~Two apples!/box~box~Here is a box./apple+box~put in~Put them in it.", "把 them 和 it 各自接回前两格的物品。", "them 指两个苹果，it 指一个盒子。"],
    [234, "english.pep-starting-line-g2l-restore-an-initial-letter-in-an-a-to-d-word", "听熟词并补写 a–d 的正确词首", "letters", "ABCD", "_apple/_bag/_cap/_desk", "按熟词开头的拼写补入小写字母，再听完整词检查。"],
    [235, "english.pep-starting-line-g2l-restore-an-occluded-routine-photo-using-an-audio-clue", "用露出的画面线索和听到的词找回日常活动照片", "basket", "meal/sleep/book/tooth", "吃/睡/读/刷", "eat/sleep/read/brush", "I brush my teeth./I read a book./I have dinner./I go to bed.", "3/2/0/1", "听一整组词，再根据牙齿、书、餐具或床确认活动。"],
    [236, "english.pep-starting-line-g2l-retell-a-role-card-as-a-first-person-daily-schedule", "扮演角色时按作息卡用第一人称报活动和时刻", "hours", "I am Bo.", "I read/I run/I sleep", "7/17/21", "替角色作答时，把角色卡的姓名换成 I，时刻按这张卡读取。"],
    [237, "english.pep-starting-line-g2l-update-a-story-character-s-record-with-a-shown-ability", "听完故事再确认角色展示的本领", "survey", "本领", "Kit/Ann", "sing/run", "microphone/run", "no/yes/yes/no", "Kit cannot sing./Kit runs fast./Ann can sing./Ann cannot run.", "听完整个故事，再按两人的实际表现填写。"],
    [238, "english.pep-starting-line-g2l-use-a-match-between-routine-time-and-now-to-interpret-a-story-turn", "比较约定时刻与现在，解释故事人物为何立即行动", "hours", "It starts at …", "Class/Game/Show", "8/14/19", "把约定时刻和现在比较，判断是还早、刚好还是已经迟了。"],
    [239, "english.pep-starting-line-g2l-use-a-weekday-time-and-action-together-in-a-routine-grid", "按星期锁定格子，再读同格的时刻与活动", "week", "9 am/3 pm/5 pm", "We run at nine./We read at three./We play at five.", "先找到英文时刻，再读同一格上方的星期。"],
    [240, "english.pep-starting-line-g2l-use-beginning-and-ending-feeling-words-to-track-a-story-change", "对照故事首尾的情绪词说清人物变化", "reel", "sad~sad~I am sad./bear~bear~Here is my bear!/smile~happy~Now I am happy.", "从中间一格找出情绪转折的原因。", "找到玩具熊后，sad 变成 happy。"],
    [241, "english.pep-starting-line-g2u-connect-heard-known-word-to-a-lowercase-initial", "听熟词并对照词首小写 a–d", "letters", "ABCD", "_arm/_ball/_cup/_day", "把大写字母名和熟词开头的小写字母连起来。"],
    [242, "english.pep-starting-line-g2u-hear-who-the-speaker-is-asking-about", "听出同伴在问照片上的谁", "family", "Who is your sister?/Where is your father?", "5/3", "先确定问的是哪位家庭成员，然后点到照片里的那个人。"],
    [243, "english.pep-starting-line-g2u-identify-heard-family-relationships", "听辨家庭关系词", "family", "Point to your grandpa./Show me your brother.", "1/6", "grandpa 是祖辈，brother 与自己在同一辈。"],
    [244, "english.pep-starting-line-g2u-keep-a-family-story-name-and-relationship-together", "听故事时把一个人的姓名和家庭关系对上", "family", "My sister is May./My father is Tom.", "5/3", "姓名要跟当前那个人物的亲属身份连在一起。"],
    [245, "english.pep-starting-line-g2u-keep-the-pronoun-and-family-information-with-the-person", "根据问句所指人物回应 he 或 she", "family", "She is my mother./He is my father.", "2/3", "先辨认说到的人，再听 she 或 he 和哪个称谓连用。"],
    [246, "english.pep-starting-line-g2u-place-family-photo-cards-from-a-spoken-clue", "听亲属线索，选家庭合影该贴的人物卡", "family", "She is my sister./He is my grandpa.", "5/1", "先用亲属词缩小定位范围，再确定是哪个人物。"],
    [247, "english.pep-starting-line-g2u-present-a-relative-in-a-photo-to-a-classmate", "递出照片并向同伴介绍自己的家人", "family", "This is my father./This is my sister.", "3/5", "This is my 后面接所指人物与自己的关系。"],
    [248, "english.pep-starting-line-g2u-respond-during-a-family-visit-introduction", "听来客见面介绍，用合适的话回应", "greet", "May", "Ben", "This is my friend, Jo./Thank you for having me.", "Hello, Jo. I am Ben./You are welcome, Ben.", "有人介绍新朋友时向新朋友问好。对方致谢时作回应。"],
    [249, "english.place-sentence-stress-to-voice-insistence-or-relief", "为提醒或宽慰选择句中需要重读的词", "phrases", "Please ~remember ~your ~book.:2:强调记住这个动作:remember 提醒别忘了/You ~can ~do ~it.:2:同伴说自己做不到:重读 can 传达鼓励/Take ~the ~blue ~bag.:3:提醒拿蓝包而非红包:blue 是要区分的颜色", "先想说话目的。"],
    [250, "english.plant-photo-label-part", "根据植物部位的位置选英语图签", "anatomy", "Find a root below the ground./The flower is at the top./Find the green leaf on the left./The stem supports the flower.", "0/3/2/1", "用上下位置和连接关系交叉确认名称。"],
    [251, "english.predict-then-verify-a-detail-in-an-english-event-listening-task", "用前置问题预测并核实英语活动信息", "dispatch", "School fair", "前置问题~map~Where will the fair be?~place needed/预提~garden~We hope to use the garden.~garden possible/核实~school~The hall is now confirmed.~hall confirmed", "先决定要听哪类信息，再核对场地。", "希望使用花园是预案，最后确认使用大厅。"],
    [252, "english.prepare-and-hear-an-animal-worker-sequence", "预想信息类别后听出动物搭档的任务顺序", "reel", "dog~look~First the dog looks for the bag./dog+work~find~Then it finds the bag./people+work~return~Finally its partner takes the bag back.", "预想搭档分工，听顺序词验证。", "前两个动作的主语是狗。最后带回包的是搭档。"],
    [253, "english.preserve-conditions-and-uncertainty-in-an-english-environment-claim", "转述英语环境资料时保留预测的条件和可能性", "folio", "为环境资料的转述保留条件和可能性。", "条件~rain~Suppose the rain stops in June./预测~lake~Then the lake may shrink./实测~note~We measured the lake in May.", "Rain has already stopped.~111~假设不等于已发生。/The lake may shrink then.~101~then 要接回条件。/May was our measuring month.~110~测量时间可查。", "报道可能变化时，把前两页连起来说。"],
    [254, "english.profile-select-and-attribute-a-personal-detail", "按交流目的选择个人资料并把信息归给相应的人", "wire", "Jo · email~email~contact~Use Jo’s email to contact her./Kit · times~clock~schedule~Kit lists his free time for a meeting./May · work~paint~portfolio~May shows a drawing for the art club.", "按信息归属选择符合交流目的的材料。", "联系、约时间和介绍作品需要的信息各不相同。"],
    [255, "english.read-air-words-by-keeping-their-shared-vowel-and-final-sound", "用 chair 的元音核对含 air 熟词的拼读", "rhyme", "与 chair 同韵", "与 near 同韵", "ch~air~:0:读末尾的韵部/h~ear~:1:与 near 押韵/p~air~:0:对照 chair/d~ear~:1:对照 hear", "比较 chair 和 pair，注意相同部分并观察 air 的位置。换成 hear，韵部发生变化。"],
    [256, "english.read-aloud-a-short-english-story-with-speaker-cues", "用英语短故事的引号和提示语区分旁白与人物话语", "wire", "Narrator~school~arrived~They arrived at school./Ann~book~my book~Where is my book? asked Ann./Kit~work~your bag~In your bag, said Kit.", "把故事里的叙述与角色的话分开。", "asked Ann 和 said Kit 指明谁说话。第一句是旁白。"],
    [257, "english.read-celsius-and-minus-sign-in-an-english-weather-record", "在英文气温读数中保留零下符号与摄氏单位", "thermo"],
    [258, "english.read-chongyang-aliases-and-lunar-date-in-english", "读英语重阳节资料时并认两个名称和农历日期", "calendar", "Chongyang/Double Ninth", "9/9", "Chongyang falls on day nine of the ninth lunar month./The Double Ninth Festival is on the ninth day of lunar month nine.", "两张卡是同一节日的两个名称，都用农历九月初九。"],
    [259, "english.read-city-direction-and-climate-as-separate-fields", "从英语城市卡分别读取方位和季节气候", "climate", "North city/East city", "May/November", "wind+The northern city is windy./snow+Snow in November./day+The eastern city is sunny./rain+Rain in November.", "方向说明城市在哪里。天气记录只说明该次观察，不能代表多年气候。"],
    [260, "english.read-country-card-by-continent-capital-and-language", "按国情卡区分国家、大洲、首都与语言字段", "passport"],
    [261, "english.read-crosswalk-and-light-instructions-together", "结合英语标线、信号和车况判断能否过街", "signal"],
    [262, "english.read-english-festival-dates-on-two-calendars", "用英语节日日历核对月日和日期类型", "calendar", "公历六月/农历五月", "1/5", "June first is Children’s Day in China./The Dragon Boat Festival is on day five of the fifth lunar month.", "农历五月初五和公历 5 月 5 日不能直接当作同一天。"],
    [263, "english.read-landscape-clue-with-location-and-map-evidence", "用英语地貌说明和地图验证景观类型或行进路线", "junction"],
    [264, "english.read-meaning-groups-to-link-time-place-and-action", "按意群阅读英语短文并把条件与行动配对", "phrases", "If ~it rains, ~stay ~inside.:2:下雨才在室内等:条件 if it rains 对应 stay inside/When ~you finish, ~close ~the book.:2:读完再合上书:时间条件在前，动作在后", "不要把一条的条件接到另一条的动作上。"],
    [265, "english.read-two-syllable-word-with-one-strong-beat", "把英语双音节熟词读出主要重音", "stress", "第一拍重", "第二拍重", "~rab~bit:0:第一个音节较突出:10/to~day~:1:第二个音节较突出:01/~pen~cil:0:首音节重读:10/be~gin~:1:末音节重读:01", "用手轻轻打两拍，让较重一拍与单词的重音位置对齐。"],
    [266, "english.read-weather-for-place-and-time-in-english", "在英语天气记录中对准地点和时段", "climate", "London/Rome", "Morning/Evening", "rain+Rain in the morning./wind+Wind in the evening./day+It is sunny now./rain+Rain later.", "这是一组虚构天气记录。先按地点分栏，再按时段读取。"],
    [267, "english.read-weekday-and-activity-from-an-english-planner", "按星期从英语周历提取并更新活动", "week", "Art/PE/Club", "When is art?/When is PE?/When is the club?", "顺延时，整项活动一起移到下一天。"],
    [268, "english.recipe-track-mixture-through-state-changes", "在英语食谱中追踪混合物及后续处理对象", "reel", "bowl+milk~mix~Mix milk and oats in a bowl./bowl+apple~add~Add apple pieces to it./bowl+bowl~divide~Divide the mixture between two bowls.", "跟踪食谱里 it 和 the mixture 的所指。", "it 先指混好的燕麦和牛奶，分装时其中已经加入苹果。"],
    [269, "english.recognize-used-to-across-a-spoken-word-boundary", "从英语连读辨认 used to 并按句法还原词形", "link", "原来常做", "习惯于", "I ~used to~ run.:0:后接动词原形/I’m ~used to~ running.:1:后接动名词/We ~used to~ swim.:0:过去的习惯/We’re ~used to~ it.:1:后接代词", "注意前面有没有 be 和后面的动词形式。"],
    [270, "english.record-a-heard-routine-with-frequency-time-and-exception", "从英语习惯叙述记录频次、有效时段和例外", "dispatch", "My week", "常规~book~I read after school on weekdays.~weekdays/时段~note~That was my plan in May.~May · weekdays/例外~sport~Except Fridays. I played ball then.~May · Mon to Thu", "把有效月份和每周例外写进频次记录。", "五月从周一到周四，每周四次。不能推到全年。"],
    [271, "english.record-a-lost-property-report-with-a-checkable-detail", "写清英语失物记录中的辨认线索和最后所见", "sorter", "在英语失物单中写清物品、特征和最后所见。", "物品~work~I lost a bag./辨认线索~star~It has a yellow star on it./最后所见~bus~I last saw it on the bus.", "星形标志用于辨认。最后见到的位置并不能证明现在还在那里。"],
    [272, "english.record-an-english-smart-device-trigger-and-observed-action", "用英语区分智能设备的触发条件、信号和观察到的动作", "signal"],
    [273, "english.recover-word-boundaries-after-yod-coalescence", "把英语连贯语流中的同化音还原为相邻词", "link", "原词 n", "原词 t", "te~n b~ags:0:在 b 前可能接近 m/tha~t b~oy:1:在 b 前闭唇可能提前/o~ne p~en:0:在 p 前可能接近 m/tha~t c~at:1:在 k 前舌位可能提前后移", "根据词义和拼写还原原词。语速和口音会影响实际同化。"],
    [274, "english.report-a-lifestyle-sample-with-its-measure-and-denominator", "用英语报告生活习惯调查的时间口径和样本范围", "poll", "walking", "two groups about last week", "last week 是调查的时段，不能直接改成 every week。", "9", "18"],
    [275, "english.report-an-animal-feature-with-evidence-about-one-individual", "用英语报告一个动物个体的观察及其范围", "folio", "用单次观察能支持的范围报告动物行为。", "对象~duck~We watched one duck./时段~day~We watched it for ten minutes./行为~lake~It swam twice in that time.", "We watched two ducks.~211~观察个体只有一个。/It swam twice.~110~限定这段时间。/All ducks swim twice a day.~111~无法推出所有个体和全天。", "同一只、十分钟、两次，三个限制都要保留。"],
    [276, "english.report-an-english-mistake-and-agree-a-specific-repair", "用英语说明自己的错误并确认可核验的补救", "reply", "clock", "把失误和能核对的补救说清楚。", "You missed our meeting.", "It was not important.~angry~否定会议~We were waiting.", "I forgot. I will send my notes by six.~smile~说明并补交~I will check my inbox at six.", "Sorry about that.~bored~只道歉~When can we see your notes?", "承认忘记后说明补交内容和截止时间。"],
    [277, "english.report-choices-with-the-right-group-and-count", "按调查记录用英语报告哪组人选了什么", "poll", "swimming", "two teams about sports", "要带上队名。Six in Group A 与 Six in Group B 指向不同的组。", "4", "10"],
    [278, "english.review-an-english-wildlife-note-for-zero-missing-and-comparable-effort", "核对英语野外观察报告的零记录、缺测和观察口径", "stock", "bird", "bird", "birds", "Monday, no birds in ten minutes./Tuesday, no visit./Wednesday, four birds in ten minutes.", "0/-1/4", "观察十分钟没见到记零，未到场留作缺测。只有观察时长相同的记录可以直接比较次数。"],
    [279, "english.rewrite-interview-as-third-person-profile", "把人物访谈的自述改写为准确的第三人称介绍", "wire", "I play.~sport~He plays.~Ben says, I play ball./I read.~book~She reads.~May says, I read every day./I can run.~run~He can run.~Ben says, I can run.", "把 Ben 和 May 的自述改写成第三人称。", "一般现在时注意 plays、reads 的词尾。can 后仍用原形 run。"],
    [280, "english.rhyme-from-vowel-and-ending", "按元音和其后声音判断简短词是否押韵", "rhyme", "与 rice 押韵", "与 pear 押韵", "n~ice~:0:尾音 s 也要相同/sh~are~:1:比较元音后的部分/m~ice~:0:对照 rice/ch~air~:1:对照 pear", "判断押韵要从重读元音听到词尾，不能只比较开头或拼写。"],
    [281, "english.school-diary-arrival-club", "从英文校园日记分清到校时刻与社团首选", "dispatch", "Monday diary", "到校~school~I arrived at eight.~08.00 · school/参观~paint~I visited the art club.~visited art/选择~chess~But chess was my first choice.~08.00 · chess first", "分别记到校时间和社团首选。", "先参观的社团和最想选的社团可以不同。"],
    [282, "english.school-map-fix-reference-point-and-view", "在英语校园图中随观察位置核对方位参照", "junction"],
    [283, "english.school-trip-listen-for-role-and-confirmed-detail", "在英语参访对话里核对带队者和确认参加者", "wire", "guide~map~Lee~Lee will lead the visit./confirmed~note~Ann~Ann has confirmed her place./undecided~clock~Jo~Jo will decide tomorrow.", "把参访带队人、确认参加者和待定人分开。", "lead 不等于报名。将来再决定的人尚未确认。"],
    [284, "english.self-description-link-claim-to-observed-action", "用能回查的行动支持英语自我描述", "folio", "核对自我介绍中的具体行动。", "签到~clock~I arrived before nine on Tuesday./分工~book~I agreed to sort ten books./回执~note~The desk received ten sorted books.", "I arrived early on Tuesday.~111~没有约定的到达时刻。/I agreed to sort books.~101~分工给出承诺。/The desk got ten books.~110~回执给出数量。", "承诺、到场和交付分别需要依据。"],
    [285, "english.sentence-stress-find-corrected-contrast", "按英语句重音和上下文判断具体更正哪一项", "phrases", "I ~called ~May ~today.:3:对方误以为打给了 Jo:更正人名 May/I ~called ~May ~today.:4:对方误以为是昨天:更正时间 today/I ~called ~May ~today.:2:对方以为发了邮件:更正动作 called", "句子不变，更正的内容可以变。"],
    [286, "english.separate-mobile-hazard-updates-from-historical-disaster-exhibits", "听英语灾害信息时核对历史展签与当前范围", "dispatch", "River gallery", "档案~rain~This photo shows high water in 1982.~1982 · photo/图示~map~The old map covers the whole town.~historic town/现展~museum~This week the east room is closed.~east room · this week", "核对当前关闭范围。", "照片和旧图是历史资料，this week 只影响东展室。"],
    [287, "english.set-a-listening-target-before-a-short-english-task", "听短指令前先定下要找的信息", "basket", "book/clock/door", "书/钟/门", "book/clock/door", "Look for a time. It is seven./Find a place. At the door./Find the thing we read. A book.", "1/2/0", "先决定要听时间、地点还是物品，再寻找对应线索。"],
    [288, "english.shared-r-coloured-vowel-different-spellings", "辨认 bird、turn、term 一类熟词中读音相近的字母组合", "spell", "ir 或 er", "ur", "b~ir~d:0:注意 ir/t~ur~n:1:注意 ur/t~er~m:0:注意 er/h~ur~t:1:对照 turn", "这些重读音节在非卷舌英语里可以有相近的元音，拼写仍然不同。"],
    [289, "english.short-vowel-decoding", "用短元音拼读简单辅元辅单词", "rhyme", "与 cat 押韵", "与 bed 押韵", "h~at~:0:保留短元音和 t/r~ed~:1:结尾是 d/m~at~:0:换开头再拼/f~ed~:1:末尾保留 d", "先读开头的辅音，再把元音和结尾合在一起。每次只换一个音。"],
    [290, "english.silent-e-vowel-pattern", "辨认尾部不发音 e 对前面元音的提示", "spell", "短元音", "词尾 e 提示", "c~a~p:0:结尾没有 e/c~a~pe:1:末尾 e 不单读/k~i~t:0:听短元音/k~i~te:1:听滑动元音", "对照 cap 与 cape、kit 与 kite。词尾 e 是线索，come 等词仍需另听。"],
    [291, "english.simultaneous-city-daylight", "读英语城市连线图比较同一时刻的昼夜", "zone", "West/East", "12", "用题设时差判断这组城市。模拟天色只作晨晚提示，不代表当地实际日出时间。"],
    [292, "english.simultaneous-family-activities-in-progress", "用现在进行时分别报告同一时刻不同人物的活动", "survey", "正在做的事", "Jo/Kit", "9 am/10 am", "clock/clock", "reading/running/writing/reading", "Jo is reading at nine./Jo is running at ten./Kit is writing at nine./Kit is reading at ten.", "先固定同一个时间，再分别说谁正在做什么。"],
    [293, "english.sort-ear-words-by-near-and-bear-pronunciations", "用 near 和 bear 两组熟词核对 ear 的实际读音", "rhyme", "与 near 同韵", "与 bear 同韵", "h~ear~:0:对照 near/p~ear~:1:对照 bear/d~ear~:0:与 hear 押韵/w~ear~:1:与 pear 押韵", "四个词都有 ear，听到的元音却能分出两组。"],
    [294, "english.space-brief-separate-mission-goal-measurement-and-interpretation", "读英语太空任务简报，分清目标、测量结果和解释", "sorter", "把虚构月面任务简报分栏。", "目标~map~The goal was to map a valley./记录~photo~The camera returned six images./解释~night~Dark areas may be shadows.", "六张图是回传数量，目标是否完成和暗区成因仍需检查。"],
    [295, "english.space-mission-sequence-read-operation-status-and-next-question", "从英语任务流程图核对分工、状态与下一步", "reel", "paint~Jo done~Jo has finished the poster./lens~Kit now~Kit is checking the dates./email~May next~May will send it after the check.", "按箭头核对每人的状态和下一步。", "检查尚未结束，发送是附条件的后续计划。"],
    [296, "english.spatial-preposition-static", "用参照物明确位置关系", "junction"],
    [297, "english.spoken-intonation-and-context-check-or-confirm", "结合语调与前文区分英语口头核实和确认", "pitch", "At ~nine~?:0:没听清时间，向对方求证/Yes, at ~nine~.:1:对方给出确定答复/Is it eight ~or nine~?:2:让对方在两个时间中选择", "同一个 nine 在求证和回答里的语调可以不同。"],
    [298, "english.spoken-meaning-groups-keep-conditions-with-their-action", "按意群读英语口头安排并把条件和行动配对", "phrases", "If the ~room ~is free, ~meet there.:3:房间空着就在那里碰头:if the room is free 是一整组/If it ~is busy, ~meet ~outside.:2:有人使用就改到外面:busy 与 outside 在同一安排中", "保留条件，避免把备选说成确定安排。"],
    [299, "english.spoken-story-infer-next-event-from-clues-and-causal-chain", "听英语故事时用事件因果链预测可能的后续", "reel", "wind~wind~The wind grew stronger./hat~hat~My hat blew away./tree+hat~maybe~It may be in that tree.", "从前两格推测最后一格的可能结果。", "风吹走帽子已经发生。may 表示还没有确认帽子在树上。"],
    [300, "english.sport-timeline-evidence", "按英文比赛时间表回读并核对成绩", "sprint"],
    [301, "english.sports-activity-name-and-action-phrase", "用英语说出球类、游泳等熟悉活动的常见搭配", "basket", "sport/swim/ride", "球/游泳/骑车", "ball/swimming/bike", "We go swimming./We play ball./We ride bikes.", "1/0/2", "go swimming、play ball、ride bikes 的动词搭配不同。"],
    [302, "english.sports-discussion-respond-to-concern-and-qualify-agreement", "英语讨论中回应对方顾虑并说明有限度的同意", "reply", "people", "有人担心全班一起讨论太吵。尝试有限度地同意。", "One large group will be too noisy.", "I agree on noise. Let us try pairs first.~smile~回应再提议~Pairs sound manageable.", "That is silly.~angry~直接否定~Noise is still a problem.", "Then nobody should speak.~shock~绝对化~Do we have to stop all talk?", "先接住 noise 这点，再提出两人一组，保留讨论的可能。"],
    [303, "english.sports-ranking-apply-primary-and-secondary-rule-in-order", "按英语赛事规则依次处理名次和并列", "sprint"],
    [304, "english.study-interview-past-method", "听英语访谈辨认过去的学习方法", "dispatch", "Study habits", "以前~book~I used to copy long lists.~copied lists/转折~note~Then I tried short reviews.~tried reviews/现在~cards~Now I use word cards.~word cards now", "回拨到过去，找出以前使用的方法。", "used to 引出曾经抄长词表，now 引出当前使用的卡片。"],
    [305, "english.superlative-scope-between-local-and-general", "限定比较组再用最高级表述动植物记录", "measure"],
    [306, "english.tell-a-habit-from-an-action-happening-now", "结合日常和眼前线索判断英语动作何时发生", "dispatch", "Daily routine", "每天~run~I run every day.~I run/现在~book~I am reading now.~I am reading/后来~run~Now I am running too.~I am running", "按时间线索核对动词的形式。", "日常习惯用一般现在时，两个眼前动作都用进行时。"],
    [307, "english.tell-daily-routine-by-period", "从英语短句区分晨间和晚间的个人作息", "hours", "On weekdays", "I eat/I study/I sleep", "7/19/21", "7 a.m. 和 7 p.m. 指针一样，实际相差十二小时。"],
    [308, "english.trace-feeling-change-through-story-turn", "从短篇中的转折事件解释人物感受如何变化", "reel", "sad~upset~Kit was upset about the rain./home+party~inside~Then we moved the party inside./smile~glad~Kit was glad we could still meet.", "找出转折事件，说说心情为何改变。", "从担心下雨到仍可见面，转折点是把活动移到室内。"],
    [309, "english.track-neighbourhood-change-between-report-and-plan", "从英文社区材料区分过去情形、已经发生的变化和规划", "reel", "forest~past~There used to be trees here./school~now~A school has opened here./garden~plan~They plan to add a garden.", "为社区变化保留正确的时间状态。", "学校已经开放，花园仍在计划中。不能把第三张图放进现状栏。"],
    [310, "english.track-reported-symptoms-and-responses-in-an-english-account", "按时间与发言者核对英语健康记录中的感受、行动和猜测", "dispatch", "Notes", "九点~bored~Jo said she felt tired at nine.~Jo · tired/十点~note~Kit wrote that Jo rested at ten.~Kit · Jo rested/猜想~night~Kit thought it might be a late night.~Kit · guess only", "写明时间、记录者以及哪些是猜想。", "本人感受、他人记录和对原因的猜测分栏保留。"],
    [311, "english.two-classmates-visible-comparison", "用 both 和 but 描述两位同伴的外观", "look"],
    [312, "english.use-dialogue-context-to-identify-indirect-intention", "用上下文辨认英语口语中委婉的婉拒、建议和请求", "reply", "tea", "客人已有热茶并婉拒添杯，选择合适的回应。", "More tea? Oh, I am fine, thanks.", "I will fill it anyway.~shock~继续添加~No more, please.", "All right. Let me know if you want some.~smile~尊重婉拒~Thank you.", "What is your name?~bored~追问名字~We have already met.", "结合添茶情境，I am fine, thanks 在这里是婉拒。"],
    [313, "english.use-falling-intonation-for-neutral-wh-information-questions", "在平静的英语 Wh 信息问句中辨认并模仿常用降调", "pitch", "Where is ~Sam~?:1:平静询问位置/What time is ~it~?:1:平静询问时间/At ~home~?:0:重复地点求证", "这里的普通信息问句在末尾下降，回声式求证可以上扬。"],
    [314, "english.use-friendship-actions-as-evidence-without-assuming-shared-interests", "用同伴的具体行动解释英语材料中的友情", "reel", "book~absent~Jo missed a lesson./note~notes~May brought her the notes./people~together~They went over the lesson together.", "用具体行动说明朋友怎样帮助了 Jo。", "送笔记和一起复习是能从故事指出的依据。"],
    [315, "english.use-intonation-arrow-as-reading-model", "用升降符号模仿英语短问句和陈述句的读法", "pitch", "Is it ~red~?:0:问颜色/It is ~red~.:1:陈述颜色/Blue ~or red~?:2:让对方选一种颜色", "听问句和回答末尾的走向。"],
    [316, "english.verify-ee-and-ea-words-with-their-heard-vowels", "用听到的元音核对 ee、ea 熟词的两个读音组", "vowel", "iː", "e", "tr~ee~:0:长元音/br~ea~d:1:听清末尾 d/t~ea~:0:听到与 tree 相近的音/h~ea~d:1:对照 bread", "ee 和 ea 可以有相同的读音，ea 在 bread 和 head 中又读 e。"],
    [317, "english.volunteer-application-email-link-availability-to-a-needed-task", "用英语志愿申请邮件对齐实际任务、可参与时段和核实问题", "reply", "work", "应聘周六上午图书整理，申请中写明能来的时间并确认地点。", "Can you sort books on Saturday morning?", "I enjoy reading at home.~bored~只说爱好~Are you free then?", "Sunday works for me.~shock~改到周日~The shift is on Saturday.", "I can sort then. Which room?~smile~确认任务时段~Room six, at nine.", "then 承接对方的时段，which room 补问尚未确定的信息。"],
    [318, "english.volunteer-speech-claim-evidence-and-next-step", "用观点、证据和下一步组织英语主题演讲", "sorter", "按功能搭出英语演讲提纲。", "主张~book~We need a second reading table./依据~bars~Ten readers shared four seats./下一步~note~Let us test one more table on Friday.", "先说明主张，用可查人数支持，再给出可执行的下一步。"],
    [319, "english.weather-series-describe-change-over-given-interval", "从三时点英语天气记录分别说清趋势和反向变化", "thermo"],
    [320, "english.write-and-review-an-english-experiment-report-by-evidence-stage", "按证据阶段写和复核英语实验记录", "sorter", "给纸飞机试飞笔记划分证据阶段。", "预测~wind~I expect the wide wings to help./观察~road~This plane flew three metres./复核~note~We need more trials to compare.", "一次飞行有距离记录，尚不能确定宽机翼一定更好。"]
  ].forEach(install);
  return labs;
})();
