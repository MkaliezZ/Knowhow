// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading867Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading867');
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
  function install([id,title,key,type,tag,s1,s2,good,miss,why]){
    const [g,k]=key.split('-').map(Number),order=(g*5+k+s2.length)%2,
      opts=order?[miss,good]:[good,miss],model='read867-'+key,notes=[s1,s2];
    const row={id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes};
    if(type==='F'||type==='L'){
      const labels=tag.split('/'),isRole=type==='L';
      if(labels.length!==2||notes.some(s=>isRole?!s.includes('~'):!s.includes('_')))throw Error(key);
      const pieces=[good,miss],slot=(i,j)=>notes[i].replace('_','~'+opts[j]+'~');
      lab(id,title,model,isRole?'比较同一个词在两处的意思。点上方两个例句切换位置，拖动下方夹子给标出的词配释义。按“对读”把两处的搭配同时展开。':'点选例句，拖动黄钮给空格换上不同的词。点“对读”，把两个词分别装进两句，看周围的词怎样限定选择。',[
        C('焦点',labels,k%2),R(isRole?'选释义':'选词',1,2,1+Math.floor(k/2)%2,'号'),C('版面',['逐句','对读'])
      ],'核对两处',([i,v,u],show)=>{
        const j=v-1,ok=(j===order?0:1)===i,col=show?ok?jade:red:navy;
        const alternative=h=>h===i?j:1-j,detail=h=>isRole?notes[h]:slot(h,alternative(h));
        const visible=h=>u||i===h;
        const art=bg('#e9f1ed')+
          r(2,h=>{
            const y=5+h*56,selected=h===i,o=alternative(h),c=visible(h)?col:'#778d89',tag=labels[h];
            return tap(0,h,b(7,y,346,52,selected?paper:'#f6f8f6',9,selected?c:'#cbdad7',selected?2:1)+
              b(13,y+7,67,38,selected?c:'#deebe6',6)+fit(46,y+31,tag,60,selected?paper:ink,14)+
              em(215,y+(isRole?21:32),visible(h),visible(h)?detail(h):notes[h].replace('_','____'),254,isRole?15:17)+
              (isRole?fit(215,y+43,visible(h)?'→ '+safe(opts[o]):'…',245,c,14):''));
          })+
          l(92,129,268,129,'#acc4be',4)+grip(92+176*j,129,1,176)+
          r(2,n=>tap(1,n+1,b(8+n*176,147,168,46,n===j?col:paper,8,col,1.5)+fit(92+n*176,176,safe(opts[n]),156,n===j?paper:ink,17)));
        const line=h=>clean(detail(h))+(isRole?' → '+opts[alternative(h)]:'');
        return [art,u?[line(0),line(1)].join(' / '):line(i),(ok?'搭配合适。':'把两项换过来试试。')+why+' '+labels.map((v,n)=>v+' · '+pieces[n]).join(' / ')];
      });
      return;
    }
    return condition(row);
  }
  function condition(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(type==='C'){
      const [left,right,icon]=tag.split('/'),situations=[left,right],outcomes=[good,miss];
      lab(id,title,model,'沿着两条路验证规则。点左边的场景，换到另一个条件。拖动中间的接点，让每个条件连到相应的结果。对照规则看哪几个词决定了走向。',[
        C('场景',situations,k%2),R('连到右侧',1,2,1+Math.floor(k/3)%2,'行'),C('查看',['当前路径','两条都看','标出条件'])
      ],'沿线检查',([i,v,f],show)=>{
        const j=v-1,ok=i===(j===order?0:1),col=show?(ok?jade:red):navy;
        const pathLine=(a,h,c,w)=>p('M125 '+(110+56*a)+'C167 '+(110+56*a)+' 154 '+(110+56*h)+' 198 '+(110+56*h),'none',c,w);
        const art=bg('#e5efee')+b(6,5,348,71,paper,9)+at(11,21,badge(icon),.96)+
          r(2,h=>em(199,31+h*29,f===2||show,notes[h],285,16))+
          (f?pathLine(1-i,1-j,'#7d9996',3):'')+pathLine(i,j,col,5)+
          r(2,h=>{
            const y=86+h*56;
            return tap(0,h,b(7,y,118,48,i===h?col:paper,8,col)+fit(66,y+29,safe(situations[h]),110,i===h?paper:ink,16))+
              tap(1,h+1,b(199,y,154,48,h===j?col:paper,8,col)+fit(276,y+29,safe(opts[h]),145,h===j?paper:ink,16));
          })+grip(180,110+56*j,1,56,true);
        return [art,situations[i]+' → '+opts[j]+(f?'  /  '+situations[1-i]+' → '+opts[1-j]:''),
          (ok?'条件符合。':'调换两个结果再看。')+situations[i]+' → '+outcomes[i]+'。'+why];
      });
      return;
    }
    return more(row);
  }
  const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,1,0],[2,0,1]];
  function more(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===38){
      const parts=[s1,s2,good],labels=tag.split('/'),offset=(s1.length+s2.length+k)%6;
      const start=(1+k%5+6-offset)%6;
      lab(id,title,model,'回放「'+miss+'」。点每条右侧箭头交换前后顺序。拖动底部进度，从第一步读到最后，核对这一步需要的东西是否已经准备好。',[
        R('排列',1,6,start+1,'号'),R('回放到',1,3,3,'步'),C('提示',['看步骤','找衔接'])
      ],'复核先后',([a,v,h],show)=>{
        const seq=orders[(a-1+offset)%6],first=seq.findIndex((id,i)=>id!==i),
          swap=(i,j)=>{const arr=seq.slice();[arr[i],arr[j]]=[arr[j],arr[i]];return (6+orders.findIndex(x=>x.join()===arr.join())-offset)%6+1};
        const art=bg('#e8efed')+l(39,25,39,131,'#b0c9bc',4)+l(39,25,39,25+(v-1)*53,jade,4)+
          r(3,i=>{
            const q=seq[i],y=4+i*53,shown=i<v,col=show?(i===q?jade:red):shown?navy:'#78918a';
            const btn=s=>tap(0,swap(i,i+s),b(316,y+(i===1?(s<0?0:25):0),39,i===1?23:48,navy,6)+
              at(335,y+(i===1?(s<0?12:37):24),p('M-6 3L0 -4L6 3','none',paper,2.6),1,s>0?180:0));
            return tap(1,i+1,b(5,y+3,68,41,col,7)+fit(39,y+29,labels[i],60,paper,14)+
              b(78,y,233,48,shown?paper:'#d9e4de',9,i===v-1?col:'#c3d4cf',i===v-1?2:1)+
              (shown?em(194,y+30,h||show,parts[q],219,16):r(3,k=>d(178+16*k,y+24,3,'#90aca2'))))+
              (i>0?btn(-1):'')+(i<2?btn(1):'');
          })+l(63,179,297,179,'#b3c9be',5)+l(63,179,63+(v-1)*117,179,jade,5)+
          r(3,i=>tap(1,i+1,d(63+i*117,179,10,i<v?jade:paper,jade,1.5)+t(63+i*117,184,i+1,i<v?paper:ink,13)))+grip(63+(v-1)*117,179,1,117);
        return [art,seq.slice(0,v).map(q=>clean(parts[q])).join(' → '),(first<0?'三个位置都合适。':'从「'+labels[first]+'」开始再排。')+why+' '+parts.map(clean).join(' ')];
      });
      return;
    }
    return dictionary(row);
  }
  function dictionary(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===39){
      const terms=tag.split('/'),brief=[good,miss],seq=[order,1-order];
      if(terms.length!==2)throw Error(key);
      lab(id,title,model,'翻查一页小词典。先选要找的线索，再点右页词头或拖动书签。打开释义，对照词条的拼写、用法或场合。',[
        C('检索',['线索甲','线索乙'],k%2),R('右页位置',1,2,1+k%2,'条'),C('小词典',['看词头','打开释义','对照线索'])
      ],'核对检索结果',([i,v,h],show)=>{
        const j=seq[v-1],ok=i===j,fg=show?(ok?jade:red):navy;
        const art=bg('#daeae3')+b(5,9,350,183,navy,8)+b(10,5,167,181,paper,6)+b(182,5,167,181,'#fffaf1',6)+
          l(179,11,179,181,'#9badab',2.5)+r(4,h=>l(174,28+h*44,184,28+h*44,'#8b7953',2))+
          t(93,27,'检索线索',navy,15)+t(265,27,'词条',navy,15)+r(2,q=>{
            const y=35+75*q,item=seq[q],selected=item===j;
            return tap(0,q,b(15,y,156,68,i===q?mint:'#eef3ef',7,i===q?jade:'#dfeae6')+
              t(93,y+22,'线索'+'甲乙'[q],i===q?jade:'#587465',13)+em(93,y+48,i===q&&(show||h===2),notes[q],148,16))+
              tap(1,q+1,b(188,y,154,68,selected?fg:'#f4e8d1',7)+fit(261,y+27,safe(terms[item]),138,selected?paper:ink,16)+
              (h||show?fit(261,y+51,brief[item],136,selected?paper:ink,14):l(229,y+46,288,y+46,selected?mint:ochre,2,'3 3')));
          })+grip(339,69+(v-1)*75,1,75,true);
        return [art,clean(notes[i])+' → '+terms[j]+(h?' · '+brief[j]:''),(ok?'查到了。':'换一条看看。')+terms[i]+' · '+brief[i]+'。'+why];
      });
      return;
    }
    return talk(row);
  }
  // Never select a network voice or ask the engine to choose a default.
  // The transcript and both ways of working with it also work without TTS.
  function localReplay(entry,lines){
    const draw=entry.run;
    entry.run=(root,result)=>{
      draw(root,result);
      const box=root.querySelector('.reading867'),holder=document.createElement('div');
      holder.className='transcript-tools';
      const status=document.createElement('span');
      status.setAttribute('role','status');
      status.textContent='只用设备上的英语语音，也可直接读文字。';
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
          const voice=voices.find(v=>/^en[-_]US/i.test(v.lang))||voices[0];
          if(!voice||!window.SpeechSynthesisUtterance)throw Error('no local voice');
          stop();
          if(synth.speaking||synth.pending){status.textContent='本机朗读忙，请稍后再试。';return}
          const u=new SpeechSynthesisUtterance(clean(lines[i]));
          u.voice=voice;u.lang=voice.lang;u.rate=slow?.74:1;
          const name='第'+(i+1)+'句';
          u.onend=()=>{if(u===last)finish(name+'已读完。')};
          u.onerror=()=>{if(u===last)finish('本机朗读失败，可看文字核对。')};
          last=u;
          watcher=new MutationObserver(()=>{if(!box.isConnected)stop()});
          watcher.observe(document.body,{childList:true,subtree:true});
          status.textContent='本机朗读'+name+(slow?' · 慢速':' · 常速');
          synth.speak(u);
        }catch{finish('');status.textContent='没有可用的本机英语语音。请看文字，或安装离线语音后重试。'}
      }
      button('读第一句',()=>listen(0));button('读第二句',()=>listen(1));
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
  function talk(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===40){
      lab(id,title,model,'对话还没结束时，先猜一猜。点第二个话泡展开后续，或遮住原文听第二句。切换下方的记录，再标出改变判断的词。',[
        C('回合',['只读开头','展开后续'],0),C('最后记录',opts,k%2),C('对照',['不提示','画出重点'])
      ],'核对最终信息',([u,j,h],show)=>{
        const ok=j===order,accent=show?ok?jade:red:navy;
        const art=bg('#e4eeec')+b(5,5,350,33,paper,8)+at(11,8,badge(type),.7)+fit(187,28,tag,277,navy,16)+
          r(2,q=>{
            const y=43+48*q,x=q?33:8;
            return tap(0,q?1-u:0,b(x,y,317,43,q?mint:paper,9,q?jade:navy)+
              at(x+(q?316:1),y+22,p(q?'M0 -6L8 0L0 6Z':'M0 -6L-7 0L0 6Z',q?jade:navy))+
              d(x+20,y+22,12,q?jade:navy)+t(x+20,y+27,q+1,paper,14)+
              (q&&!u&&!show?fit(180,y+28,'点开下一句',201,jade,16):'<g class="dictation-line">'+em(x+173,y+28,show||h,notes[q],269,16)+'</g>'+
              '<g class="dictation-mask" display="none">'+r(24,n=>{const a=3+Math.abs(Math.cos(q+n*1.6))*6;return l(x+82+n*8,y+22-a,x+82+n*8,y+22+a,jade,3);})+'</g>'));
          })+p('M164 136H196L180 146Z',accent)+
          tap(1,1-j,b(9,148,342,45,accent,8)+fit(180,176,safe(opts[j]),319,paper,17));
        return [art,tag+' → '+opts[j],(ok?'记录合适。':'可改为 '+good+'。')+why];
      });
      localReplay(labs[id],notes);
      return;
    }
    return preferences(row);
  }
  function preferences(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===41){
      const labels=tag.split('/'),pairs=[good,miss];
      lab(id,title,model,'听读两句话，点图中的卡片分栏记录。拖动中间的金色接点，试着交换两条笔记。标出原句中的人名、动词或程度词，检查栏名和内容是否相符。',[
        C('查看',labels,k%2),R('给这一栏配',1,2,1+(k+1)%2,'条'),C('依据',['独立判断','圈出线索'])
      ],'对照两栏',([i,v,h],show)=>{
        const j=v-1,ok=i===(j===order?0:1),fg=show?ok?jade:red:navy,x1=92+176*i,x2=92+176*j;
        const art=bg('#e7efee')+b(6,4,348,67,paper,9)+at(12,18,badge(type),.92)+
          r(2,q=>'<g class="dictation-line">'+em(199,29+q*29,show||h,notes[q],293,16)+'</g><g class="dictation-mask" display="none">'+
            r(6,n=>l(77+n*40,23+q*29,108+n*40,23+q*29,teal,4))+'</g>')+
          l(360-x1,106,360-x2,151,'#85a7a3',3,'5 3')+l(x1,107,x2,150,fg,3)+
          r(2,q=>{
            const x=7+176*q;
            return tap(0,q,b(x,77,170,34,q===i?fg:paper,7)+fit(x+85,99,labels[q],160,q===i?paper:ink,15))+
              tap(1,q+1,b(x,151,170,43,q===j?fg:paper,9)+fit(x+85,178,safe(opts[q]),160,q===j?paper:ink,16));
          })+grip(x2,134,1,176);
        return [art,labels[i]+' → '+opts[j]+' / '+labels[1-i]+' → '+opts[1-j],(ok?'两栏对应。':'两条笔记需要对调。')+why+' '+labels.map((v,x)=>v+' · '+pairs[x]).join(' / ')];
      });
      localReplay(labs[id],notes);
      return;
    }
    return retell(row);
  }
  function retell(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===42){
      const parts=[s1,s2,good],labels=tag.split('/'),replaced=Number(type);
      if(labels.length!==3||!parts[replaced])throw Error(key);
      const which=(k+miss.length)%2,button=which?['乙稿','甲稿']:['甲稿','乙稿'];
      lab(id,title,model,'先读三条提示。折起原文，按栏目自己复述。换看甲、乙两稿，在上方定位唯一有出入的一行，再留下贴合材料的版本。',[
        R('查到第',1,3,k%3+1,'行'),C('保留版本',['甲稿','乙稿'],k%2),C('资料',['读材料','折起原文','逐行对照'])
      ],'检查改动',([a,j,u],show)=>{
        const i=a-1,match=i===replaced,ok=j===which;
        const edited=parts.slice();
        if(!ok)edited[replaced]=miss;
        const color=show?ok?jade:red:navy;
        const art=bg('#e7efed')+b(8,5,344,139,paper,9)+
          r(3,h=>{
            const y=9+h*44,focus=i===h,col=show&&h===replaced?jade:focus?navy:'#466a79';
            return tap(0,h+1,b(14,y,72,40,col,6)+fit(50,y+26,labels[h],63,paper,14)+
              b(90,y,255,40,focus?milk:pale,6)+
              (u===1&&!show?l(115,y+21,314,y+21,'#afc1bf',2,'5 4'):
              em(217,y+(u===2?16:26),show,parts[h],244,u===2?13:16)+
              (u===2?em(217,y+33,false,edited[h],244,13,color):'')));
          })+tap(1,1-j,b(8,150,344,44,color,8)+t(37,178,j?'乙稿':'甲稿',paper,15)+
            l(61,158,61,186,'#a1c4ca',1)+em(201,178,false,edited[i],266,16,paper));
        return [art,'第'+a+'行 · '+(j?'乙稿':'甲稿')+' · '+clean(edited[i]),(match?'找到了变化处。':'两稿只有第'+(replaced+1)+'行不同。')+
          '保留'+button[0]+'。'+why+' '+parts.map(clean).join(' ')];
      });
      return;
    }
    return work(row);
  }
  function work(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===43){
      const [part1,part2,icon1,icon2]=tag.split('/'),roles=[part1,part2],icons=[icon1,icon2],text=[good,miss];
      lab(id,title,model,'组成职业展板。点选一个展位，读取下方的工作记录，再点下方和记录相符的英文标签。切到“双人展”，看看两个展位是否都对应。',[
        C('展位',roles,k%2),R('标签位置',1,2,1+Math.floor(k/3)%2,'号'),C('展板',['查看一个','双人展','标出动作'])
      ],'核对展板',([i,v,h],show)=>{
        const j=v-1,ok=i===(j===order?0:1),color=show?ok?jade:red:navy;
        const art=bg('#e4eeed')+r(2,q=>{
          const x=7+176*q,o=q===i?j:1-j,here=i===q,ink1=here?color:'#567381';
          return tap(0,q,b(x,7,170,97,paper,8,ink1,here?2:1)+b(x+6,13,158,30,ink1,5)+fit(x+85,33,roles[q],146,paper,15)+
            at(x+12,52,badge(icons[q]),1.03)+
            (here||h?fit(x+111,76,safe(opts[o]),108,ink1,16):t(x+112,79,'?',ink1,24)));
        })+p('M'+(82+176*i)+' 104l10 12l10 -12Z',color)+
          tap(0,1-i,b(7,116,346,45,milk,8,ochre)+em(180,144,h===2||show,notes[i],327,17))+
          l(92,180,268,180,'#819e9d',4)+r(2,q=>tap(1,q+1,b(35+176*q,166,114,29,q===j?color:paper,7)+fit(92+176*q,186,safe(opts[q]),108,q===j?paper:ink,14)));
        return [art,roles[i]+' · '+clean(notes[i])+' → '+opts[j],(ok?'记录与标签相符。':'交换两张标签再看。')+why+' '+roles[0]+' → '+text[0]+' / '+roles[1]+' → '+text[1]];
      });
      return;
    }
    return headings(row);
  }
  function headings(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(type==='H'){
      lab(id,title,model,'为「'+tag+'」挑一条小标题。点右侧页签盖住或打开其中一行，换一个标题，再把两行都展开。哪一条能概括两处细节？',[
        C('小标题',opts,k%2),C('阅读范围',['只看甲','只看乙','全文'],2),C('细节',['先读','标出依据'])
      ],'检查覆盖范围',([j,h,q],show)=>{
        const open=x=>h===2||x===h,ok=j===order,fg=show?ok?jade:red:navy;
        const art=bg('#e4efeb')+b(10,6,340,188,paper,9)+tap(0,1-j,b(16,12,328,40,fg,7)+fit(180,38,safe(opts[j]),310,paper,17))+
          r(2,n=>{
            const y=58+50*n;
            return tap(1,h===2?1-n:open(n)?1-n:2,b(16,y,282,45,open(n)?pale:'#f7f0dc',8)+
              b(301,y,43,45,open(n)?teal:ochre,7)+t(322,y+28,'甲乙'[n],paper,16)+
              (open(n)?'<g class="dictation-line">'+em(157,y+28,q||show,notes[n],267,16)+'</g><g class="dictation-mask" display="none">'+r(3,n=>d(139+n*18,y+23,4,teal))+'</g>':
              r(2,i=>l(43,y+15+i*14,247-i*51,y+15+i*14,'#cab99b',4))));
          })+tap(1,2,b(16,159,328,29,mint,6)+fit(180,179,h===2?'两条都展开了':'点这里展开全文',284,jade,15));
        return [art,(h===2?'全文':h?'只看乙':'只看甲')+' · '+opts[j],(ok?'标题合适。':'再读两条。建议用 '+good+'。')+why];
      });
      if(g===44&&k===18)localReplay(labs[id],notes);
      return;
    }
    return theatre(row);
  }
  function theatre(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===45){
      const [nameA,nameB,question]=tag.split('/');
      lab(id,title,model,'推移舞台下的黄钮，先看第一场，再走到第二场。分别看人物说了什么、道具或站位怎样改变。点记录牌回答「'+question+'」。',[
        R('走到第',1,2,1,'场'),C('记录牌',opts,k%2),C('提示',['先看戏','标词'])
      ],'对照两场',([v,j,h],show)=>{
        const i=v-1,ok=j===order,colour=show?ok?jade:red:navy;
        const x=i&&type==='first'?194:i&&type==='meet'?150:110,y=i&&type==='meet'?204:250,where=i&&type==='pass'?y-24:x+24;
        const art=bg('#1b3952')+b(18,9,324,120,'#2c526c',7)+p('M18 127L82 11H145L190 127Z','#40637a')+
          p('M183 127L224 11H288L342 127Z','#40637a')+
          r(2,n=>'<g transform="'+(n?'translate(360 0) scale(-1 1)':'translate(0 0)')+'">'+p('M0 0H50Q48 48 22 79L44 136H0Z','#a54945')+l(6,78,25,78,gold,5)+'</g>')+
          b(0,122,360,11,'#bc8755',0)+l(0,124,360,124,'#e7b980',2)+
          r(2,a=>{
            const z=a?y:x,who=a?nameB:nameA,active=(type==='both'&&i)||((type==='solo'||type==='first')?a===0:i===a);
            return ellipse(z,122,24,4,active?'#ffc965':'#443e36')+person(z,120,a?'#ce7449':'#40aaa1',1.12)+
              fit(z,68,who,active?80:75,active?gold:paper,15);
          })+
          (type==='pass'?b(where-9,90,18,13,ivory,2,gold)+p('M'+(where-8)+' 91l8 7l8 -7','none',ochre,1):'')+
          tap(0,2-i,b(8,6,344,42,paper,7)+em(180,33,h||show,notes[i],327,17))+
          l(90,146,270,146,'#9dc7c0',4)+r(2,n=>tap(0,n+1,t(n?313:47,151,'第'+(n+1)+'场',paper,14)))+grip(90+i*180,146,0,180)+
          tap(1,1-j,b(7,163,346,32,colour,6,paper)+fit(180,185,safe(opts[j]),323,paper,16));
        return [art,question+' · '+opts[j],(ok?'记录符合。':'再看一遍。可记 '+good+'。')+why];
      });
      return;
    }
    return sources(row);
  }
  function sources(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===46){
      const required=Number(type),labels=['仅用甲','仅用乙','合用两份'];
      lab(id,title,model,'核对「'+tag+'」。点两张原始记录的左侧标记，试着只保留完成这件事所需的材料。拖动底部黄钮切换结论，检查删去一份后还能否说明。',[
        C('记录甲',['甲入选','甲移开'],k%2),C('记录乙',['乙入选','乙移开'],1-k%2),R('结论',1,2,1+Math.floor(k/2)%2,'条'),C('读法',['对照','圈出处'])
      ],'查证据',([a,bx,v,h],show)=>{
        const xs=[a,bx],both=a===0&&bx===0,pick=both?2:a===0?0:bx===0?1:3,yes=pick===required,j=v-1,ok=j===order;
        const colour=show?yes?jade:red:navy;
        const art=bg('#eaf1ef')+
          r(2,i=>{
            const y=4+49*i,opened=!xs[i];
            return tap(i,opened?1:0,b(6,y,348,45,opened?paper:'#e3e8e6',8,opened?colour:'#b4c0be')+
              b(11,y+4,40,37,opened?colour:'#607572',7)+t(31,y+28,'甲乙'[i],paper,16)+
              (opened?em(201,y+29,h||show,notes[i],285,16):fit(200,y+29,'已移开 · 点此放回',260,ink,14)));
          })+
          fit(180,119,tag,318,navy,15)+l(92,136,268,136,'#b2c7bf',4)+grip(92+176*j,136,2,176)+
          r(2,n=>tap(2,n+1,b(7+176*n,154,170,41,n===j?(show?ok?jade:red:navy):paper,9)+fit(92+176*n,180,safe(opts[n]),158,n===j?paper:ink,15)));
        return [art,(labels[pick]||'未选材料')+' → '+opts[j],(yes?'证据范围合适。':'建议'+labels[required]+'。')+(ok?'结论相符。':'可以写 '+good+'。')+why];
      });
      return;
    }
    return explain(row);
  }
  function explain(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===47){
      const labels=tag.split('/'),parts=[s1,s2,good],seq=orders[(k+s2.length)%6],names=['甲','乙','丙'];
      lab(id,title,model,'把「'+miss+'」的三张记录接回提纲。点上方栏目换一个目标，再选下方与它对应的一条。检查三次，看三类信息分别用什么词表达。',[
        R('提纲列',1,3,1+k%3,'列'),C('接入材料',names,(k+1)%3),C('线索',['先判断','看词语'])
      ],'检查这一栏',([v,j,h],show)=>{
        const i=v-1,ok=seq[j]===i,col=show?ok?jade:red:navy,x=61+i*119,y=75+j*47;
        const art=bg('#e8f1ed')+
          p('M'+x+' 40V47H15V'+y+'H36','none',col,3)+r(3,n=>tap(0,n+1,b(5+119*n,6,112,34,n===i?col:paper,8)+fit(61+119*n,29,labels[n],103,n===i?paper:ink,16)))+
          r(3,n=>{
            const q=seq[n],top=54+n*47,pick=n===j;
            return tap(1,n,b(31,top,323,42,pick?milk:paper,8,pick?col:'#c4d6d1',pick?2:1)+d(52,top+21,14,pick?col:teal)+t(52,top+26,names[n],paper,14)+
              em(210,top+27,show||h,parts[q],269,16));
          });
        return [art,labels[i]+' · '+names[j]+' · '+clean(parts[seq[j]]),(ok?'对应正确。':'这里应接材料'+names[seq.indexOf(i)]+'。')+why+
          ' '+labels.map((v,n)=>v+' · '+names[seq.indexOf(n)]).join(' / ')];
      });
      return;
    }
    return purpose(row);
  }
  function purpose(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===48){
      const [a1,a2,icon]=tag.split('/'),names=[a1,a2],pieces=[good,miss];
      lab(id,title,model,'点上方要追问的信息，分别读两条记录。切换记事牌，检查记录里写的是缘由、想达成的目标，还是已经发生的事。',[
        C('我要找',names,k%2),R('取自记录',1,2,1+Math.floor(k/2)%2,'条'),C('记事牌',opts,k%2)
      ],'回查原句',([i,v,j],show)=>{
        const n=v-1,ok=i===(j===order?0:1),match=n===i,col=show?match?jade:red:navy;
        const art=bg('#edf1ee')+r(2,q=>tap(0,q,b(6+176*q,5,172,39,q===i?navy:paper,8)+fit(92+176*q,30,names[q],154,q===i?paper:navy,16)))+
          r(2,q=>tap(1,q+1,b(37,50+46*q,316,41,n===q?milk:paper,9,n===q?col:'#b6d4cf',1.5)+em(195,76+46*q,show&&n===q,notes[q],294,16)))+
          l(19,70,19,116,navy,4)+grip(19,70+46*n,1,46,true)+
          tap(2,1-j,b(6,145,348,49,show?ok?jade:red:navy,9)+b(13,150,43,39,paper,6)+at(16,152,badge(icon),.9)+fit(200,175,safe(opts[j]),279,paper,16));
        return [art,names[i]+' · 第'+v+'条 → '+opts[j],(match?'记录找对了。':'再查第'+(i+1)+'条。')+(ok?'表达相符。':'建议写 '+pieces[i]+'。')+why];
      });
      return;
    }
    throw Error(key);
  }

  [
    ["english.sh9-leisure-distinguish-a-phrasal-verb-from-its-compound-noun", "根据句中位置区分英语短语动词与复合名词", "34-0", "F", "动作/名称", "Please _ the chairs.", "I like this new _.", "set up", "setup", "动词短语接动作对象，this new 后面需要名词。"],
    ["english.kepu8-lower-poem-reading-word-form", "按诗歌阅读建议的句法位置选择词形", "34-1", "F", "怎样读/声音特点", "Read the poem _.", "Use a _ voice.", "softly", "soft", "一个词说明读的方式，另一个词描述声音。"],
    ["english.fltrp-seven-lower-reading-wave-in-context", "根据英语词条的词性给同一个词选义", "34-2", "L", "词条一/词条二", "~Watch~ the water.", "My ~watch~ is new.", "观察", "手表", "句首指令需要动词，my 后面对应物品。"],
    ["english.match-a-familiar-english-word-to-its-role-in-a-short-turn", "从熟悉场景判断英语词语在短句中的作用", "34-3", "L", "排队/线条", "~Line~ up here.", "Draw a straight ~line~.", "排成队", "线", "up 和 line 搭成动作，straight 可以描述一条线。"],
    ["english.pep-three-lower-distinct-pet-description", "给英文宠物展示卡分别写外形和动作快慢", "34-4", "F", "外形/动作", "My cat is _.", "It runs _.", "small", "quickly", "is 后描述样子，runs 后说明跑的方式。"],
    ["english.beijing-five-lower-distinguish-plant-as-an-action-or-a-living-thing", "从菜园对话认出 plant 表示种植还是植物", "34-5", "L", "菜园甲/菜园乙", "We ~plant~ peas.", "Water this ~plant~.", "种植", "植物", "第一句的 plant 带种植对象，第二句由 this 限定。"],
    ["english.jieli5b-combined-favourite-game-gift-and-a-merry-group", "分开写最爱、活动名称、礼物及节庆的欢快气氛", "34-6", "F", "最爱项目/节庆气氛", "My favourite activity is _.", "What a _ festival!", "dancing", "joyful", "喜爱的活动要用活动名，节庆气氛用形容词。礼物可用名词 gift。"],
    ["english.jieli5b-combined-idea-need-and-new-in-a-design-proposal", "用 idea 记提议，need 记所需，用 new 标新材料", "34-7", "F", "提议/新材料", "I have an _.", "We need _ paper.", "idea", "new", "idea 记录提议，need 表达需要，new 用在材料名前面。"],
    ["english.jieli5b-direct-busy-and-homework-in-a-routine-note", "用 busy 描写状态，用 homework 指老师布置的课业", "34-8", "F", "我的状态/我的课业", "I'm _ today.", "I have some _.", "busy", "homework", "busy 描述人的状态，homework 是所做的课业。"],
    ["english.jieli5b-lex-check-whether-farm-names-a-place-or-far-describes-its-distance", "用 far 描述距离，用 farm 命名地点", "34-9", "F", "距离/地点", "How _ is it?", "It's a _.", "far", "farm", "how far 询问距离，farm 是地点名称。"],
    ["english.jieli5b-route-read-a-compound-place-label-as-the-turn-landmark-not-as-an-action", "识别 bus stop 这类地点词和句中的动作词", "34-10", "L", "地点栏/动作栏", "Meet at the ~bus stop~.", "The buses ~stop~ here.", "公交车站", "停靠", "第一句是地点名，第二句说车在这里做什么。"],
    ["english.beijing-six-lower-choose-worry-or-worried-from-its-frame", "把英语词表中的 worry 与 worried 放回不同句式", "34-11", "F", "动作/感受", "Don't _ about it.", "I'm _ about Kim.", "worry", "worried", "助动词后用原形，be 后表达担心的状态。"],
    ["english.place-names-and-demonyms-by-role", "在英文资料的地名栏和人物栏选用不同词形", "34-12", "F", "地点/人物", "She lives in _.", "She is _.", "Canada", "Canadian", "地点填国家名，介绍人的国籍用相应形式。"],
    ["english.fltrp-seven-lower-distinct-sense-link", "在英语感官系动词后选择表示性质的形容词", "34-13", "F", "感官/动作", "The soup smells _.", "Pour it _.", "sweet", "slowly", "smell 在此连接汤的性质，pour 是可由副词修饰的动作。"],
    ["english.fltrp-seven-lower-distinct-verb-index", "在英语词表末段根据词性标签识别动作词", "34-14", "F", "动作词/名词", "Can you _ this bag?", "Check its _.", "weigh", "weight", "词表 v. 对应称重动作，n. 对应重量。"],
    ["english.fltrp-seven-upper-distinct-growth-pair", "用英语词表区分植物生长的过程名称与动作", "34-15", "F", "动作/过程名称", "The beans _ fast.", "We record their _.", "grow", "growth", "grow 说植物生长，growth 给过程命名。"],
    ["english.pep-seven-lower-distinct-order-sense", "从英语词条的词性和位置辨认 order 的含义", "34-16", "L", "点餐/查看", "We ~order~ tea.", "Check your ~order~.", "点单", "订单", "第一处是具体动作，第二处有 your 修饰。"],
    ["english.pep-seven-upper-distinct-everyday-spacing", "从英语例句判断 everyday 和 every day 的写法", "34-17", "F", "日常物品/频率", "It's an _ tool.", "I use it _.", "everyday", "every day", "合写时修饰名词，分写时表示每天。"],
    ["english.sflep-seven-upper-recognise-caring-as-a-trait-in-a-friend-profile", "在英语朋友介绍中辨认表示性格的 caring 和表示行动的 caring for", "34-18", "L", "人物性格/人物行动", "She is a ~caring~ friend.", "She is ~caring for~ a bird.", "体贴的", "照顾", "名词前描述性格，for 引出照顾的对象。"],
    ["english.fltrp-eight-lower-distinct-heading-back", "根据英语 head 的位置辨认方向动作与身体部位", "34-19", "L", "路线/身体", "We ~head~ north.", "Cover your ~head~.", "前往", "头部", "north 提示方向，your 后的 head 是身体部位。"],
    ["english.fltrp-eight-upper-distinct-doubt-roles", "在英语双义词条中按词性解释 doubt", "34-20", "L", "第一处/第二处", "I ~doubt~ his story.", "I have a ~doubt~.", "怀疑这个动作", "一个疑问", "第一句直接带宾语，第二句有冠词。"],
    ["english.fltrp-eight-upper-distinct-quick-forms", "按英语词表中 quick 和 quickly 的词性修饰不同对象", "34-21", "F", "修饰名词/修饰动词", "Take a _ look.", "Look _ at the map.", "quick", "quickly", "第一处的 look 是名词，第二处为动词。"],
    ["english.fltrp-wusi-eight-upper-distinct-art-noun-verb", "根据句中动作和搭配区分英语艺术活动与从业者", "34-22", "F", "艺术活动/从业者", "I like _.", "I am a _.", "painting", "painter", "一个给活动命名，一个表示从事这项工作的人。"],
    ["english.kepu8-learner-read-a-theme-word-through-contrasting-textual-cues", "用句中对照辨别 notice 是注意到还是一份通知", "34-23", "L", "看到标牌/提醒文本", "Did you ~notice~ the sign?", "Read the ~notice~.", "注意到", "通知", "did 后跟动词原形，the 后指一份通知。"],
    ["english.kepu8-lower-ability-and-able", "按词性选用 ability 和 able", "34-24", "F", "名词/形容词", "She has the _ to lead.", "She is _ to lead.", "ability", "able", "has the 后面找名词，is 后使用 able。"],
    ["english.kepu8-lower-scare-and-scared", "依据 scare 与 scared 的词性辨明动作和感受", "34-25", "F", "引发反应/自身感受", "Loud sounds _ me.", "I feel _.", "scare", "scared", "动作由声响引发，feel 后面说明自己的感受。"],
    ["english.kepu8-lower-sudden-or-suddenly", "从 sudden 的形容词标记推断用法", "34-26", "F", "名词前/修饰发生", "There was a _ change.", "It changed _.", "sudden", "suddenly", "词表中的 adj. 表明 sudden 可以直接修饰名词。"],
    ["english.kepu8-lower-swing-object-or-motion", "用句法线索区分 swing 的物件义和动作义", "34-27", "L", "操场物件/动作指令", "This ~swing~ is red.", "~Swing~ your arms.", "秋千", "摆动", "this 限定一个物件，指令中的 swing 带动作对象。"],
    ["english.renai8l-disambiguate-a-third-person-verb-from-a-plural-noun-after-conversion", "按主语和词位区分 presents 的动词单三与复数名词", "34-28", "L", "人物报道/礼物", "Mo ~presents~ the news.", "I opened two ~presents~.", "播报", "礼物", "同样以 s 结尾，前者与单数主语配合，后者受 two 限定。"],
    ["english.sflep-eight-upper-rewrite-a-repair-label-as-a-verb", "把英语社区服务单上的名词改作动词并补清动作对象", "34-29", "L", "服务项目/行动安排", "Our ~help~ matters.", "We ~help~ new pupils.", "帮助这件事", "帮助某人", "改为动作时还要说明帮助的对象。"],
    ["english.sh8-appendix-select-direct-or-direction-by-adjective-or-noun-field", "按语境读 direct 和 direction 的词性", "34-30", "F", "动词/名词", "Please _ the visitors.", "Which _ is east?", "direct", "direction", "please 后接动作，which 后用名词说明询问对象。"],
    ["english.sh8-body-choose-an-ion-noun-with-the-right-sentence-job-and-related-verb", "用句中功能核对英语动词和 -ion 名词", "34-31", "F", "动作/结果名", "We _ books.", "See our _.", "collect", "collection", "collect 带收集对象，collection 放在 our 后表示收藏。"],
    ["english.sh8-heritage-use-a-measurement-compound-to-label-the-right-object", "把英文度量说明改成不改变尺寸的复合修饰语", "34-32", "F", "单独说明/放在名前", "The bridge is _ long.", "It is a _ bridge.", "ten metres", "ten-metre", "复合修饰语加连字符，单位用单数，长度仍是十米。"],
    ["english.she-eight-lower-distinct-converted-noun", "从英语冠词与助动词判断同形的动作词何时转为名词", "34-33", "L", "第一次/第二次", "Can I ~try~ it?", "Give it a ~try~.", "试一试", "一次尝试", "can 后用动词，a 后的同形词是名词。"],
    ["english.spell-a-derived-adjective-when-adding-a-suffix-changes-the-base", "从名词构成形容词时核对词干的拼写变化", "34-34", "F", "名词/形容词", "We had heavy _.", "The road was _.", "fog", "foggy", "fog 变 foggy 时双写 g，再加 y。"],
    ["english.word-compounds-and-same-form-conversion", "按组成与句法位置区别合成词和词类转换", "34-35", "L", "构词一/构词二", "I packed my ~toothbrush~.", "I ~brush~ my teeth.", "两个词合成名词", "同形名词转作动作", "tooth 与 brush 合成用具名。brush 也可直接表示刷的动作。"],
    ["english.yilin-eight-upper-distinct-weather-suffix", "根据天气名词的词尾构成带 y 的英文形容词", "34-36", "F", "天气名/描述天气", "We woke up to _.", "It was a _ day.", "rain", "rainy", "名词加 y 后可以在 day 前说明天气。"],
    ["english.fltrp-nine-upper-distinct-conversion", "比较英语相同拼写在不同句位的名词与动词用法", "34-37", "L", "物件/行为", "The ~water~ is cold.", "Please ~water~ the tree.", "水", "浇水", "看有无冠词以及后面是否带受事，拼写相同也能分清用法。"],
    ["english.fltrp-nine-upper-distinct-ending-class", "按英语后缀表给人物名词、性质名词与方式副词分类", "34-38", "F", "人物/方式", "Lee is a _.", "Lee speaks _.", "teacher", "kindly", "这里的 er 标人，ly 标说话方式。kindness 的 ness 表示性质名词。"],
    ["english.sh9-index-use-the-asterisk-in-a-unit-word-list-to-set-a-reading-goal", "按单元词表星标、词性和页码安排词条复习", "34-39", "L", "词条甲/词条乙", "★ ~guide~ · v. · p. 12", "~guide~ · n. · p. 24", "先复习带星的动词", "随后查名词", "本例约定星号优先。再按词性和各自页码回查。"],
    ["english.sh9-love-classify-preposition-pairs-by-the-head-word-in-english", "按中心词把带介词的英语搭配归入形容词、动词或名词", "34-40", "L", "搭配甲/搭配乙", "I am ~proud of~ my team.", "I ~look at~ the board.", "形容词搭配", "动词搭配", "先找介词前的中心词，再判断词性。a photo of 以名词为中心。"],
    ["english.she54-nine-lower-route-vocabulary", "根据英语探险人物介绍中的语义和词位选词", "34-41", "F", "身份/行动", "Jo is an _.", "Jo will _ the cave.", "explorer", "explore", "an 后用人物名词，will 后用动词原形。"],
    ["english.yilin-nine-upper-distinct-ing-form-two-roles", "辨认英语句中表示活动和描述体验的两种 ing 形式", "34-42", "L", "活动名称/描述感受", "~Swimming~ is fun.", "The walk was ~exciting~.", "作主语的活动", "令人兴奋的", "前项给活动命名，后一项说明这次经历带来的感受。"]
  ].forEach(install);
  [
    ["english.rule-unless-exception-and-evidence", "读出英语规则的一般要求、例外和须核对的条件", "35-0", "C", "Monday/Saturday/book", "Open ~on weekdays~.", "Call first ~on Saturdays~.", "Walk in", "Call first", "平日通常开放，周六需要先电话确认。"],
    ["english.exercise-frequency-scope", "按星期和例外条件概括锻炼习惯", "35-1", "C", "Tuesday/Friday/sport", "I usually jog ~after class~.", "~On Fridays~ I swim instead.", "Jog", "Swim", "频率概括后还要保留星期五的例外。"],
    ["english.keep-place-frequency-and-exceptions-in-an-english-cultural-comparison", "用英语对比生活习惯时保留地点、频率和材料给出的例外", "35-2", "C", "School day/Holiday/meal", "I ~usually~ eat lunch at school.", "~On holidays~ I eat at home.", "Usually at school", "At home", "通常在校用餐，假日另记，不能一概而论。"],
    ["english.club-announcement-distinguish-entry-requirements-and-optional-items", "从英语招募公告辨认加入条件和可选准备", "35-3", "C", "ID card/Pencils/book", "~Bring~ your ID card.", "Pencils are ~optional~.", "Required", "Your choice", "招募公告把证件列为必备，铅笔可自选。"],
    ["english.end-an-english-dream-paragraph-by-returning-to-the-original-aim", "用英语写设想结尾时回扣开头并保留条件", "35-4", "C", "Sunny/Wet/map", "We'll paint here ~if it's dry~.", "~Otherwise~ we'll stay inside.", "Paint here", "Stay inside", "结尾要扣回设想发生的条件。"],
    ["english.ask-and-respond-to-permission-with-an-explicit-condition", "用英语询问许可并保留回答中的条件", "35-5", "C", "Before six/After six/clock", "May I play here? ~Yes, until six~.", "The hall ~closes at six~.", "Allowed", "Closed", "许可到六点为止，不能只保留 yes。"],
    ["english.offer-read-what-to-buy-and-what-comes-free", "从英语买赠告示中分清要购买的商品和可领的赠品", "35-6", "C", "Notebook/Pen/book", "~Buy~ one notebook.", "~Get~ a free pen.", "Pay for it", "Gift", "buy 所指的是购买对象，免费的物品跟在 get 后面。"],
    ["english.beijing-five-lower-combine-every-day-except-with-a-tuesday-to-sunday-sign", "合读英语场馆开放牌时对照 except 和 from … to …", "35-7", "C", "Tue 10 am/Mon 10 am/museum", "Open ~from 9 am to 4 pm~", "every day ~except Monday~.", "Open", "Closed", "先看星期是否例外，再核对开放时段。"],
    ["english.attribute-a-traditional-food-origin-story-and-state-its-limits-in-english", "用英语标明传统食物由来传说的出处和适用范围", "35-8", "C", "Our town/Other towns/meal", "~Local stories~ link it to a feast.", "We have ~no records elsewhere~.", "A local tale", "Unknown", "由来标明是本地传说，不能推及别处。"],
    ["english.energy-source-output-conditions-and-response", "读出能源小卡说明的发电条件和应对办法", "35-9", "C", "Sunny/After dark/sun", "Our panels work ~in sunlight~.", "~At night~ we use stored power.", "Use panels", "Stored power", "卡片只说明这个系统如何接续供电。"],
    ["english.fltrp-wusi-six-lower-distinct-sports-conditions", "从英文运动答疑分清常规玩法与特殊条件", "35-10", "C", "Usual game/Tiny court/sport", "We play ~five a side~.", "~On a tiny court~ we play three.", "Five a side", "Three a side", "分清本组常规安排和场地不足时的特别约定。"],
    ["english.jieli6b-wear-p16", "从天气短文区分常态与例外", "35-11", "C", "Most days/Yesterday/sun", "It is ~usually~ dry here.", "~Yesterday~ it rained.", "Dry", "Rain", "昨天的雨和长期通常干燥并不矛盾。"],
    ["english.organize-a-safety-leaflet-by-condition-and-audience", "在英语安全提示页上把条件与可执行动作配对", "35-12", "C", "Wet floor/Broken step/road", "~If the floor is wet~, wait outside.", "~If a step breaks~, tell a teacher.", "Wait outside", "Tell a teacher", "把提示卡上明确列出的条件和动作逐一配好。"],
    ["english.pep-seven-lower-distinct-not-needed", "把英语规则中的非必需条件改写为可自行选择的事项", "35-13", "C", "Map/Ticket/map", "You ~don't have to~ bring a map.", "You ~must~ bring a ticket.", "Optional", "Required", "没有必要携带地图意味着可以自己选择。"],
    ["english.she54-seven-upper-distinct-user-comment", "读智能家居评论时找出影响语音识别的条件", "35-14", "C", "Quiet room/Loud room/screen", "It heard me ~in a quiet room~.", "It missed my words ~in noise~.", "Voice picked up", "Words missed", "同一设备在两个情境中的结果不同，不能省略测试环境。"],
    ["english.yilin-seven-lower-distinct-pet-routine", "按英文照料计划中的天气条件分派任务", "35-15", "C", "Hot day/Rainy day/plant", "~On hot days~ Jo checks the soil.", "~On rainy days~ Kim checks it.", "Jo checks", "Kim checks", "两天任务相同，执行人随天气变化。"],
    ["english.yilin-seven-upper-distinct-pairing-colours", "读懂英语配色笔记中的搭配规则与适用范围", "35-16", "C", "Main title/Notes/book", "Use dark blue ~for titles~.", "Use grey ~for notes~.", "Dark blue", "Grey", "区分笔记中的使用位置，不能推成所有文字都用一种颜色。"],
    ["english.yilin-seven-upper-distinct-wherever", "用英语 wherever 保留不论地点的祝福范围", "35-17", "C", "At home/Abroad/chat", "I wish you joy ~wherever you are~.", "You may be near or far.", "At home too", "Abroad too", "wherever 让祝福同时适用于家里和外地，两处都不能删去。"],
    ["english.yilin-seven-upper-distinct-workshop-sign", "从英语服装设计工作坊公告提取报名条件和材料", "35-18", "C", "Age 12/Age 10/work", "Design class · ~ages 11–14~.", "Bring cloth ~if you join~.", "Join with cloth", "Below age limit", "先看年龄范围，符合条件的人再按要求备布。"],
    ["english.confirm-a-team-role-by-need-and-qualified-agreement", "用英语确认团队分工及其生效条件", "35-19", "C", "Trip approved/Still pending/people", "I'll lead ~if the trip is approved~.", "~Until then~, no role is final.", "I lead", "Wait to confirm", "分工等到活动获准才生效，不能把拟定说成已经确认。"],
    ["english.culture-advice-set-result-urgency-and-exception", "在文化礼仪说明中辨认程度结果、立即先后与例外", "35-20", "C", "Guests/Hosts/people", "Guests sit ~as soon as~ invited.", "~Except for hosts~, all sit first.", "Sit when asked", "Let guests sit", "立即落座有邀请作前提，主人属于例外。这是本例的安排。"],
    ["english.fltrp-eight-upper-distinct-exception-today", "用 except for 限定英语日记中的总体评价", "35-21", "C", "Lunch/Other parts/meal", "The day was great ~except for~ lunch.", "The soup was cold.", "An exception", "Great", "except for 限定总体评价中的例外部分。"],
    ["english.fltrp-wusi-eight-upper-distinct-next-event", "把英语 next time 引导的条件性时间与主句任务对应起来", "35-22", "C", "Next visit/Today/museum", "~Next time~ you come, bring a sketch.", "~Today~ just look around.", "Bring a sketch", "Look around", "next time 引出的时间和要做的事需要成对记录。"],
    ["english.interpret-local-sorting-instructions-and-reduction", "按英文投放标牌的适用地点和例外核对废弃物处理", "35-23", "C", "Clean paper/Wet paper/book", "Here we take paper ~except wet paper~.", "~Ask staff~ about wet sheets.", "Use this bin", "Ask staff", "限定本处标牌，先核材料再看是否属于例外。"],
    ["english.kepu8-learner-match-strategy-to-specific-stage-of-word-difficulty", "给具体的英语词汇障碍选合适的练习并保留适用范围", "35-24", "C", "New sound/New meaning/book", "~For sounds~, repeat after Jo.", "~For meaning~, read the example.", "Repeat aloud", "Read in context", "先分清卡在读音还是词义，再选相应练习。"],
    ["english.kepu8-lower-except-membership", "辨别 except 排除的人员范围", "35-25", "C", "Pat/Lee/people", "~Everyone except Pat~ joined.", "Lee was in this group.", "Did not join", "Joined", "except 明确排除 Pat，Lee 属于未被排除的组员。"],
    ["english.pep-eight-lower-distinct-minimal-correction", "用英文科普原句中的例外证据订正绝对判断", "35-26", "C", "Penguins/Eagles/duck", "~Some birds~ cannot fly.", "Penguins swim. ~Eagles fly~.", "Cannot fly", "Can fly", "企鹅这个反例可以纠正所有鸟都会飞的绝对说法。"],
    ["english.read-shopping-offers-with-eligibility-and-final-payment", "读英语购物广告和结账说明时核对优惠范围", "35-27", "C", "Blue bag/Red bag/work", "~Only blue bags~ are half price.", "Other colours are ~full price~.", "Pay half", "Pay in full", "看清促销附带的颜色范围，不能只抄折扣。"],
    ["english.she54-eight-upper-distinct-game-revision", "按英文团队活动方案区分限制条件、试做结果和修改步骤", "35-28", "C", "Six players/Ten players/sport", "Our trial fits ~six players~.", "~For more~ we make two groups.", "One group", "Two groups", "试做记录说明容量，修改办法用在人数超出时。"],
    ["english.where-wherever-answer-where-an-action-applies", "用 where、wherever 从句确定行动适用地点", "35-29", "C", "At a sign/No sign/road", "~Wherever~ you go, carry a map.", "Stop ~where~ you see a sign.", "Carry and stop", "Carry the map", "随身带图的范围是所有地点，停下另有地点条件。"],
    ["english.yilin-eight-upper-distinct-proverb-share", "为英文学习格言分享选择具体经历与适用范围", "35-30", "C", "Spelling/Travel time/book", "Practice helped ~my spelling~.", "We ~didn't test~ anything else.", "Evidence here", "No evidence", "具体经历能支持拼写练习，不能推出所有任务都有效。"],
    ["english.bnu-nine-upper-track-permission-changes-with-a-return-time", "用年龄线索转述英语家庭许可条件与本人感受的变化", "35-31", "C", "Age nine/Age twelve/people", "~At nine~, no solo trips. I felt sad.", "~At twelve~ I could go. I was glad.", "Not yet allowed", "Allowed", "年龄变化伴随许可和感受变化，转述时保留两个时间点。"],
    ["english.fltrp-wusi-nine-distinct-island-limit", "辨认英文旅游方案中由限制条件引出的解决办法", "35-32", "C", "Before five/After five/map", "The road ~closes at five~.", "~After five~ take the train.", "Road available", "Take the train", "道路限时引出备选交通办法。"],
    ["english.pep-nine-upper-distinct-memory-cue", "在英文提醒语中识别触发线索和待办事项", "35-33", "C", "Bell rings/Before bell/clock", "~When the bell rings~, collect bags.", "~Before that~ keep reading.", "Collect bags", "Keep reading", "铃声是触发任务的线索，之前的安排不同。"],
    ["english.read-english-sayings-by-advice-context-and-limit", "结合场景解释英语俗语的劝告和适用条件", "35-34", "C", "Not checked/Checked twice/lens", "~Look before you leap~.", "Check your plan ~before acting~.", "Review the plan", "Ready to decide", "这句俗语提醒行动前先核实，核实过也仍需自己判断。"],
    ["english.read-in-case-as-a-precaution-taken-before-a-possible-event", "用英语区分 in case 的预先准备和事后行动", "35-35", "C", "Before rain/Raining/map", "Pack a coat ~in case~ it rains.", "Put it on ~when~ it rains.", "Pack the coat", "Wear the coat", "in case 引出可能情况，准备动作发生在下雨之前。"],
    ["english.sflep-nine-upper-pair-each-case-with-the-right-rule-in-an-interview-memo", "在英语采访纪要中逐案对应事实和适用的规则解释", "35-36", "C", "Mia/Jo/book", "~Late returns~ need a note.", "Mia was late. Jo was ~on time~.", "Note needed", "No late note", "先核对两人的归还事实，再逐一套用逾期规定。"],
    ["english.sh9-food-read-a-quiz-score-grid-with-the-right-answer-and-interpretation-boundary", "按英语问答表的行列追踪分值和适用范围", "35-37", "C", "Team A/Team B/bars:3:1", "~Team A~ gets three for each win.", "~Team B~ gets one in its game.", "Three points", "One point", "本表分赛制记分，不能跨行借用另一队的分值。"],
    ["english.shanghai-wusi-nine-upper-distinct-colour", "按英文文化交流信保留颜色使用的条件与文化范围", "35-38", "C", "Our fair/Another fair/people", "~At our fair~ red means welcome.", "Other fairs ~may differ~.", "Welcome", "Check locally", "局部文化说明保留场合，换到别处先核实。"]
  ].forEach(install);
  [
    ["english.question-word-to-infinitive-fit-the-missing-decision", "用疑问词加不定式简洁表达待查信息", "37-0", "F", "地点问题/时间问题", "I need to know _ meet. Which park?", "We know _ meet. It's at six.", "where to", "when to", "疑问词指向尚缺的信息，后面接 to 和动词原形。"],
    ["english.fltrp-wusi-seven-lower-distinct-purpose-link", "在英文交通设想中用不定式说明行动目的", "37-1", "L", "出行目的/已有结果", "We cycle ~to save time~.", "We ~saved ten minutes~.", "为了省时间", "已省十分钟", "不定式可以交代设想中的目的，具体节省量另看结果。"],
    ["english.choose-ing-or-to-after-a-junior-english-verb", "在英语初中常用动词后选择 -ing 或不定式", "37-2", "F", "乐于做/打算做", "We enjoy _ together.", "We plan _ together.", "reading", "to read", "enjoy 后用动名词，plan 后用不定式。"],
    ["english.fltrp-wusi-six-upper-distinct-drama", "从英文社团海报提取喜好并用动词的 ing 形式回答", "37-3", "F", "海报提问/报名行动", "Do you enjoy _?", "I hope _ in the club.", "drawing", "to draw", "先用 drawing 回应喜好，再用 hope to 说期待。"],
    ["english.fltrp-wusi-six-lower-distinct-word-family", "在英文人物故事中区分行为、做事者与活动名词", "37-4", "F", "做事的人/活动名称", "He is a _.", "He enjoys _.", "runner", "running", "runner 表示做事者，running 表示活动，动作原形是 run。"],
    ["english.fltrp-wusi-six-upper-distinct-by-method", "依据英文 by 后的动作说明完成一件事的方法", "37-5", "F", "做事方法/做事目的", "I learn by _ aloud.", "I practise _ better.", "reading", "to read", "by 后面接动作的 ing 形式说明方法，to read 说明目的。"],
    ["english.use-ing-after-english-preference-verbs-in-activity-responses", "用动词 -ing 形式表达对活动的喜好与接受程度", "37-6", "F", "喜欢的事/准备去做", "I enjoy _ outside.", "I'm ready _ outside.", "playing", "to play", "enjoy 后接活动，ready 后的不定式说准备做什么。"],
    ["english.fltrp-seven-lower-distinct-forward-ing", "判断英语期待短语里 to 后的动词形式", "37-7", "F", "期待/愿望", "I look forward to _ you.", "I hope to _ you.", "seeing", "see", "look forward to 中的 to 是介词，hope to 中的 to 引出动词原形。"],
    ["english.fltrp-wusi-seven-lower-distinct-without-action", "用英语 without doing 指明没有伴随发生的行为", "37-8", "F", "没有做/目的是", "She left without _.", "She returned _ goodbye.", "speaking", "to say", "without 后接没有伴随发生的行为，第二句表明返回的目的。"],
    ["english.ing-activity-as-sentence-subject", "用动词 -ing 短语作主语描述一项活动", "37-9", "F", "活动作主语/一般动作", "_ books helps me relax.", "I _ before bed.", "Reading", "read", "动名词短语整体作主语，还要留意谓语 helps。"],
    ["english.yilin-seven-lower-distinct-remember-action", "区别英语 remember 后接待做和已做动作", "37-10", "F", "记着去做/记得做过", "Remember _ the gate tonight.", "I remember _ it yesterday.", "to close", "closing", "不定式指还要做的事，动名词指已有记忆的行为。"],
    ["english.yilin-seven-lower-distinct-too-to", "理解英语 too 与不定式组合所隐含的行动限制", "37-11", "L", "行动受限/可以做到", "The box is ~too heavy to lift~.", "It is ~light enough to lift~.", "太重了搬不动", "够轻能搬动", "too 和不定式合起来说明限制，enough 表示条件足够。"],
    ["english.yilin-seven-lower-distinct-wh-infinitive", "用英语疑问词加动词不定式表达尚未解决的问题", "37-12", "F", "询问方法/询问对象", "Tell me _ do it. Show the steps.", "Tell me _ do. Give me a task.", "how to", "what to", "方法对应 how，缺少任务内容时可用 what。"],
    ["english.fltrp-eight-upper-distinct-avoid-gerund", "用 avoid 后的动名词说明英语网络约定", "37-13", "F", "避免/答应", "Avoid _ private photos.", "I promise not _ them.", "sharing", "to share", "avoid 后跟动名词，promise 后接不定式，否定放在 to 前。"],
    ["english.fltrp-eight-upper-distinct-front-purpose", "调整英语目的不定式的位置并保留原行动者", "37-14", "L", "目的在前/目的在后", "~To practise~, I read aloud.", "I read aloud ~to practise~.", "先说明目的", "先讲做法", "两句的练习者和朗读者都是 I，目的的位置可以变化。"],
    ["english.fltrp-wusi-eight-upper-distinct-request-recast", "把英语直接请求改写为带宾语和不定式的叙述", "37-15", "F", "直接请求/转述请求", "Please _ the chairs.", "May asked me _ the chairs.", "move", "to move", "转述时保留 me 这个请求对象，在动作前加 to。"],
    ["english.infinitive-purpose-versus-requested-action", "在英语爱好话题中分清不定式的目的与受要求的行动", "37-16", "L", "受要求/自定目的", "Pat asked me ~to sing~.", "I joined ~to sing~.", "接受请求的动作", "入团目的", "asked me 说明谁被要求，joined 后面的不定式说明为什么加入。"],
    ["english.kepu8-lower-begin-alternatives", "辨认 begin 后表示开始的两种形式", "37-17", "L", "写法一/写法二", "It began ~raining~.", "It began ~to rain~.", "动名词形式", "不定式形式", "本例 begin 后两种写法都可表达开始下雨。"],
    ["english.kepu8-lower-prepositional-to-study", "区分 get down to 中的介词和不定式标志", "37-18", "F", "开始认真做/计划做", "Let's get down to _ the note.", "We plan to _ it now.", "writing", "write", "get down to 中的 to 是介词，plan to 后接原形。"],
    ["english.kepu8-lower-question-word-to-infinitive", "按待解决的问题选择疑问词加不定式", "37-19", "F", "找地点/选时间", "Let's decide _ go. Which town?", "Let's decide _ leave. Eight or nine?", "where to", "when to", "先读后面给出的选项属于地点还是时间。"],
    ["english.sflep-eight-upper-distinguish-by-and-after-with-ing", "用 by doing 与 after doing 分开说明做事方法和后续行动", "37-20", "L", "方法/先后", "I learn ~by drawing~.", "I rest ~after drawing~.", "通过画画", "画画以后", "介词不同，动名词短语回答的问题就不同。"],
    ["english.sflep-eight-upper-request-help-without-surrendering-a-preference", "用 would like 和 would rather 分别提出帮忙请求和说明自己更愿做的事", "37-21", "F", "提出请求/自己的偏好", "I'd like you _ here.", "I'd rather _ outside.", "to wait", "wait", "would like 后面可接对象和不定式，would rather 后用动词原形。"],
    ["english.sh8-appendix-choose-question-infinitive-or-purpose-infinitive", "区分疑问词加不定式与不定式表目的", "37-22", "L", "待查问题/行动目的", "We need to know ~where to sit~.", "We came ~to see the play~.", "坐在哪里", "为了看戏", "第一句需要确定位置，第二句说明前来的目的。"],
    ["english.sh8-help-check-which-person-performs-the-infinitive-and-when-let-needs-no-to", "用英语不定式核对动作执行者及 let 后的动词形式", "37-23", "F", "允许对方做/要求对方做", "Let Jo _ first.", "Ask Jo _ first.", "speak", "to speak", "两句的行动者是 Jo，let 后接不带 to 的形式。"],
    ["english.sh8-help-use-a-purpose-infinitive-without-turning-an-intention-into-a-reported-effect", "用不定式说明目的并保留实际效果仍待观察", "37-24", "L", "目的/结果状态", "We left early ~to avoid crowds~.", "~We don't know yet~ if it worked.", "希望避开人群", "效果有待观察", "目的不自动保证结果，另看实际记录。"],
    ["english.stop-object-from-doing-identify-prevented-outcome", "用 stop … from doing 指出受到阻止的动作", "37-25", "F", "阻止的事/想要做的事", "Rain stopped us from _.", "We wanted _ outside.", "playing", "to play", "from 是介词，后面列出受到阻止的活动。"],
    ["english.yilin-eight-upper-distinct-infinitive-person", "判断英语不定式结构里谁接受要求并执行动作", "37-26", "L", "谁去送/谁去拿", "Mo asked ~Jo to deliver~ it.", "Jo asked ~Mo to collect~ it.", "Jo 执行", "Mo 执行", "ask 后的对象是后面动作的执行者。"],
    ["english.bnu-nine-upper-distinguish-a-proposed-action-from-its-acceptance", "用 suggest 与 consider 接动词的 -ing 形式区分提出办法和考虑办法", "37-27", "L", "提出办法/讨论办法", "I ~suggest walking~.", "We ~consider walking~.", "提议步行", "考虑步行", "两个动词后面都可接 walking，是否采纳还需另看。"],
    ["english.bnu-nine-upper-distinguish-an-infinitive-purpose-from-a-duty", "借助英语主句区分不定式说明做事目的和界定职责", "37-28", "L", "出发理由/职责说明", "I went there ~to help~ pupils.", "My job is ~to help~ pupils.", "为何前往", "工作是什么", "不定式形式相同，功能由前半句决定。"],
    ["english.choose-bare-or-to-infinitive-after-object", "在使役、许可与请求后选择带或不带 to 的不定式", "37-29", "F", "使某人做/请某人做", "The joke made us _.", "She asked us _ again.", "laugh", "to laugh", "make 和 let 后接动作原形，ask 后通常保留 to。"],
    ["english.fltrp-nine-upper-distinct-success-action", "用英语 succeed in doing 核对已经取得的成果", "37-30", "F", "已经做到/计划做到", "We succeeded in _ the hill.", "We plan _ it again.", "climbing", "to climb", "succeed in doing 表示已经成功做到，plan 只说安排。"],
    ["english.fltrp-wusi-nine-distinct-failed-barrier", "读英语 stop…from 句式时核对否定的是阻碍还是行动", "37-31", "L", "被阻止/未被阻止", "Rain ~stopped us from~ playing.", "Rain ~didn't stop us from~ playing.", "雨阻止了活动", "雨没有阻止活动", "第二句的否定指向 stop，不能误成雨让我们停止活动。"],
    ["english.fltrp-wusi-nine-distinct-pointless-form", "用 no point in 说清英文引语认为无益的动作", "37-32", "F", "无益的做法/建议行动", "There's no point in _.", "We need _ the facts.", "arguing", "to check", "in 后用动名词指出无益的行为，替代行动另写。"],
    ["english.fltrp-wusi-nine-distinct-stop-meaning", "按英语上下文区分停止原活动和停下来去做另一件事", "37-33", "F", "停止原活动/停下做新事", "The room fell silent. We stopped _.", "We paused our walk and stopped _.", "talking", "to talk", "安静下来表示不再说话，暂停走路是为了交谈。"],
    ["english.infinitive-as-verb-object-versus-purpose-or-object-complement", "识别动词后的不定式作宾语及其实际行动者", "37-34", "L", "自己决定/请别人做", "I decided ~to lead~.", "I asked ~Kim to lead~.", "我来带队", "Kim 来带队", "decide 后动作由主语执行，ask 后由接受要求的人执行。"],
    ["english.it-before-adjective-brings-the-action-later", "用形式主语 it 评价句末的不定式行动", "37-35", "L", "先行主语/评价对象", "~It~ is fun to draw.", "It is fun ~to draw~.", "占主语位置", "被评价的活动", "形式主语 it 占位，具体评价的是画画这项活动。"],
    ["english.sflep-nine-lower-replace-a-futile-action-after-no-use", "用 It’s no use doing 指出无效做法并用英语另提可检查的办法", "37-36", "F", "无效做法/另试一种", "It's no use _ the same error.", "Try a test _ the cause.", "repeating", "to find", "no use 后面接动名词，后句另提一项可检查的做法。"],
    ["english.shanghai-wusi-nine-upper-distinct-packing", "按英文旅行问答中缺少的信息选用疑问词加不定式", "37-37", "F", "去哪里/带什么", "Help me choose _ go.", "Help me choose _ pack.", "where to", "what to", "旅行问答先辨明缺目的地还是打包物品。"]
  ].forEach(install);
  [
    ["english.follow-an-english-craft-card-and-check-operation-order", "对照纸艺英语卡理解工具、步骤和检验时点", "38-0", "O", "工具/制作/检验", "~Get~ a ruler.", "~Fold~ along the line.", "~Check~ the two edges.", "Paper craft", "先取工具，沿线折好以后才能比对纸边。"],
    ["english.pep-three-upper-paper-garden", "按英语纸花园制作步骤决定下一步", "38-1", "O", "准备/制作/摆放", "~Draw~ three flowers.", "~Colour~ the flowers.", "~Put them~ in the garden.", "A paper garden", "先有花形才能涂色，them 回指画好的花。"],
    ["english.sflep-seven-upper-order-steps-by-what-each-step-produces", "给英语制作说明排步骤时对上前一步产物和后一步所指", "38-2", "O", "起始/利用/完成", "Make ~a paper ring~.", "Put a strip through ~it~.", "Close the ~new ring~.", "A paper chain", "it 指第一只纸环，穿过后闭合成第二只。"],
    ["english.jieli4-care-say-which-part-of-a-task-someone-can-or-cannot-do", "同一任务有几个步骤时，具体说明哪个步骤会或不会", "38-3", "O", "会做/难点/求助", "I ~can~ draw the stars.", "I ~can't~ fold the card.", "~Show me~ the fold, please.", "Making a star card", "先说明掌握了什么，再指出卡住的步骤，最后具体求助。"],
    ["english.fl54-nine-adapt-a-reading-tip-to-a-classmates-constraints", "把英文短文中的一般建议改成同伴可采用的小步骤", "38-4", "O", "目标/练习/检查", "~Pick~ one short line.", "~Say~ it twice.", "~Compare~ it with the model.", "Speak clearly", "将笼统建议拆成能执行、能检查的步骤。"],
    ["english.fj6b-gift-p27", "把贺卡步骤和祝福分开", "38-5", "O", "折纸/装饰/祝福", "~Fold~ the paper in half.", "~Draw~ a heart on the front.", "~Best wishes~ to you!", "A greeting card", "前两条是具体动作，最后一条是写在卡上的祝福。"],
    ["english.sh8-comics-sort-a-favourite-a-making-step-and-a-historical-note-in-a-unit-web", "在英语漫画构思图中区分喜好、制作步骤与历史线索", "38-6", "O", "喜好/背景/制作", "I ~like~ old ships.", "I ~read about~ their history.", "I ~draw~ a comic about one.", "A comic plan", "按构思图分出兴趣、查得的背景和创作行动。"],
    ["english.pep-three-lower-distinct-reuse-steps", "按英文旧物项目步骤区分收集、整理和改造", "38-7", "O", "收集/整理/改造", "~Collect~ used cards.", "~Sort~ them by size.", "~Turn~ them into tags.", "Cards into tags", "先有卡片可分，再把分好的材料改成标签。"],
    ["english.beijing-four-lower-restore-a-missing-middle-in-illustrated-instructions", "根据英文步骤卡前后的物品变化补回中间一步", "38-8", "O", "平面/中间/成品", "Start with ~a flat sheet~.", "~Fold it~ down the middle.", "~Stand~ it like a tent.", "A name tent", "从平纸变成可站立的名牌，需要中间的折痕。"],
    ["english.beijing-four-upper-let-people-off-first", "从英语乘车提醒中分清先下后上和排队等候", "38-9", "O", "到站/让行/上车", "~Wait~ in line.", "~Let people off~ first.", "~Then~ get on.", "At a bus stop", "排队时先让车上乘客下来，再按顺序上车。"],
    ["english.follow-food-route-from-source-to-table", "把简短英语材料中的食物来源、制作和供应环节连起来", "38-10", "O", "来源/制作/供应", "Farmers ~grow wheat~.", "Bakers ~make bread~.", "Shops ~sell the loaves~.", "From farm to shop", "沿着原料、加工和出售三个角色追踪面包。"],
    ["english.pep-four-lower-original-speak-turn", "读懂举手以后还要等什么", "38-11", "O", "提出/等待/发言", "~Raise~ your hand.", "~Wait~ for your name.", "~Then~ ask your question.", "Class discussion", "举手只是发出请求，还要等到被邀请发言。"],
    ["english.turn-a-teacher-model-into-an-english-practice-plan", "把老师示范的英语目标排成可以执行的练习步骤", "38-12", "O", "观察/模仿/复核", "~Watch~ the teacher.", "~Try~ the same movement.", "~Check~ your recording.", "Follow a model", "先看示范，再模仿动作，最后依据记录检查。"],
    ["english.jieli5a-fruit-read-numbered-action-cards-and-restore-a-missing-step", "按编号和动作依赖复原一份纸面制作流程", "38-13", "O", "画线/折叠/展开", "~1.~ Draw a line.", "~2.~ Fold along it.", "~3.~ Open the sheet.", "Paper steps", "沿线折叠依赖已有线条，打开纸才能查看折痕。"],
    ["english.order-a-class-play-from-an-email", "按邮件提示排列排演步骤", "38-14", "O", "读信/分角色/排演", "~Read~ the script I sent.", "~Choose~ your parts.", "~Practise~ together.", "An email from Jo", "先收到并读懂剧本，再决定谁演什么，最后合练。"],
    ["english.pep-five-upper-original-first-step", "从学校建议中找出第一步", "38-15", "O", "第一步/申请/参加", "~First~, choose a club.", "~Next~, sign up.", "~Finally~, go to a meeting.", "A new school", "顺序词说明报名和参加之前先做选择。"],
    ["english.beijing-six-lower-number-fixed-panels-as-the-command-requires", "按英语 Read and number 指令在原图位置回填步骤号", "38-16", "O", "图乙/图丙/图甲", "~1.~ Find a blank page.", "~2.~ Sketch a tree.", "~3.~ Colour the leaves.", "Read and number", "图甲已有颜色，图乙是白纸，图丙只有轮廓。填写编号时保留图名。"],
    ["english.choose-a-checkable-practice-step-for-a-new-difficulty", "用英语为新困难提出一个可验证的练习步骤", "38-17", "O", "困难/练习/检验", "I ~miss~ final sounds.", "I ~repeat~ five words slowly.", "I ~record~ and listen again.", "Listening practice", "针对漏听词尾设计短练习，留下记录供复核。"],
    ["english.fltrp54-six-lower-plan-interview-tasks-by-stage", "按英语提示把采访任务分到访前、访中和访后", "38-18", "O", "访前/访中/访后", "~Prepare~ questions.", "~Take notes~ as Jo speaks.", "~Check~ the report with Jo.", "An interview", "问题为采访作准备，现场笔记再支撑报道。"],
    ["english.she54-six-upper-distinct-ordered-instructions", "用简短英语指令和顺序词写清食谱步骤", "38-19", "O", "开始/接着/最后", "~First~, wash the grapes.", "~Next~, put them in a bowl.", "~Finally~, add yogurt.", "Fruit and yogurt", "them 回指葡萄，顺序词帮助还原操作。"],
    ["english.sports-safety-instructions-match-people-and-sequence", "从运动任务卡找出开始、停止和等候的条件", "38-20", "O", "开始/停止/等候", "~On green~, walk.", "~On red~, stop.", "~Wait~ for the next green.", "Colour commands", "先核提示卡的信号和动作，再确认下一次开始的条件。"],
    ["english.water-saving-tip-track-first-use-to-second-use", "按 then 读出节水提示里同一份水的两次用途", "38-21", "O", "初次用/收集/再利用", "~Wash~ the apples in a bowl.", "~Keep~ the water.", "~Then~ water the plants.", "Use water twice", "then 后继续用的是盆中留下的同一份水。"],
    ["english.fltrp-seven-lower-distinct-blog-or-recipe", "在英语美食博客中分清个人体验和食谱步骤", "38-22", "O", "体验/准备/上桌", "I ~loved~ this salad.", "~Mix~ the fruit gently.", "~Serve~ it in cups.", "Food blog", "第一句交代个人感受，后两句才是食谱指令。"],
    ["english.fltrp-seven-upper-distinct-task-split", "把英语学习建议中的大任务改成小步骤", "38-23", "O", "缩小目标/分练/合练", "~Choose~ one short paragraph.", "~Practise~ each line.", "~Read~ the whole paragraph.", "A long text", "用小段和单句降低一次的任务量，最后合起来检验。"],
    ["english.fltrp-wusi-seven-upper-distinct-cartoon-roles", "按英文动画制作流程对齐工作人员和交付内容", "38-24", "O", "编剧/画师/剪辑", "The writer ~makes a script~.", "Artists ~draw the scenes~.", "An editor ~joins the shots~.", "An animation team", "前一步的产物会交给后一步，先剧本、后分镜、再剪辑。"],
    ["english.match-process-stages-and-functions-in-a-visit-report", "从英语参观记核对处理环节、对象和作用", "38-25", "O", "分类/处理/用途", "~Sort~ the paper by colour.", "~Press~ it into flat packs.", "~Send~ them for reuse.", "Visit to a centre", "跟踪纸张从分拣到打包的变化，them 指纸包。"],
    ["english.procedure-sequence-dependencies", "用顺序信号和前置条件还原英文步骤", "38-26", "O", "开始/继续/最后", "~First~, find the map.", "~Then~ mark your stop on it.", "~Finally~, share the route.", "Route planner", "it 回指已经找到的地图，先标清站点才能分享路线。"],
    ["english.she54-seven-upper-distinct-delivery-code", "读英文配送说明区分分拣标记和送达地点", "38-27", "O", "标记/分拣/送达", "~Mark~ the box with a B.", "~Sort~ it into the B group.", "~Deliver~ it to Hill Road.", "A parcel trip", "B 是分拣标记，最终地点必须另看送达地址。"],
    ["english.kepu8-money-infer-application-review-without-asserting-approval", "从英语动作线索判断申请到了哪一步", "38-28", "O", "已完成/当前/等待", "I ~sent~ the form.", "I am ~waiting~ for a reply.", "I ~may join~ next month.", "Club application", "提交申请只是已完成环节，仍须等待答复。"],
    ["english.pep-eight-upper-distinct-set-aside-return", "借英文食谱里的 back 复原暂时取出再放回的顺序", "38-29", "O", "暂取/处理/放回", "~Take out~ the berries.", "~Mix~ the yogurt.", "~Put~ the berries ~back~.", "Yogurt and berries", "back 暗示浆果原来在里面，并且已被取出。"],
    ["english.sh8-comics-recover-a-missing-production-stage-from-input-and-output", "从动画流程前后所需成品核对漏掉的一步", "38-30", "O", "分镜/中间/播放", "~Plan~ the key frames.", "~Draw~ the frames between.", "~Play~ the full sequence.", "Smooth motion", "只有关键帧时，播放前还要补足中间画面。"],
    ["english.sh8-comics-use-present-passive-and-name-the-agent-when-the-record-needs-it", "写常规制作步骤时按信息需要保留或省略 by 短语", "38-31", "O", "定图/制作/署名", "A ~design~ is chosen.", "The poster ~is printed~.", "It is ~signed by the artist~.", "Printing a poster", "常规制作可省略执行人，署名环节强调是谁签字。"],
    ["english.she54-eight-upper-distinct-hot-water-sequence", "沿流程图用 before 和 after 说明水从处理到使用的顺序", "38-32", "O", "处理前/处理/处理后", "~Before~ treatment, collect water.", "~Treat~ the collected water.", "~After~ treatment, send it on.", "Water route", "before 和 after 以处理为共同参照，按时序定位前后步骤。"],
    ["english.yilin-eight-lower-practice-meal-order", "按英语餐桌提示中的先后条件安排动作", "38-33", "O", "就座/等候/开餐", "~Take~ your seat.", "~Wait~ for the host's signal.", "~Then~ begin.", "At this table", "本例把主人示意作为开餐条件，按这张提示卡判断。"],
    ["english.yilin-eight-upper-distinct-craft-image", "给英文手作图解核对动作与完成状态", "38-34", "O", "打开/对折/确认", "~Open~ the sheet.", "~Fold~ it in half.", "~Check~ the edges match.", "Fold and check", "区分执行折叠和已经对齐的完成状态。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-sorting-centre", "按英文参访文字稿追踪废品分类后的不同去向", "38-35", "O", "分拣/纸类/玻璃", "~Separate~ paper and glass.", "~Paper~ goes to Room A.", "~Glass~ goes to Room B.", "Sorting centre", "分拣之后两条去向平行，依照栏目区分对象，不要求先送纸。"],
    ["english.track-sericulture-and-silk-weaving-in-an-english-process-note", "按英文资料区分养蚕观察与织丝步骤", "38-36", "O", "观察/材料/织物", "The log ~shows a cocoon~.", "A sample card ~shows silk~.", "The cloth ~has woven threads~.", "At a silk exhibit", "按展柜说明分出观察记录、材料样品和织成的物件。"]
  ].forEach(install);
  [
    ["english.jieli4-reference-go-to-an-alphabet-heading-before-comparing-word-spelling", "查词先找首字母题头，再核完整拼写", "39-0", "D", "bear/pear", "B · ~bear~", "P · ~pear~", "熊", "梨", "先按首字母找到 B 或 P，查到后还要逐个核对字母。"],
    ["english.resolve-a-word-sense-from-grammatical-role", "用句中位置和搭配核对同形词的词性与义项", "39-1", "D", "cook · n./cook · v.", "Our ~cook~ is Jo.", "We ~cook~ at six.", "厨师", "做饭", "拼写相同，our 后接人物，we 后接谓语。"],
    ["english.sh8-appendix-match-the-whole-phrase-meaning-between-nearby-unit-entries", "按固定表达的整体义查词组", "39-2", "D", "look up/look after", "~find~ a word", "~care for~ a pet", "查找", "照顾", "把短语整体查出，单看 look 分不出两种动作。"],
    ["english.fj6b-index-p78", "用第二个字母排定查词顺序", "39-3", "D", "cap/cup", "C · ~first~ entry", "C · ~later~ entry", "帽子，a 在前", "杯子，u 在后", "首字母同为 c 时，比较第二个字母的顺序。"],
    ["english.sh9-twain-read-a-biography-word-by-its-local-role-or-attribution", "按英文传记语境核角色词义与归属判断", "39-4", "D", "coach · person/coach · bus", "our ~team leader~", "a ~road vehicle~", "教练", "长途客车", "传记中指导队员的人和出行工具要靠前后搭配区分。"],
    ["english.use-illustrated-dictionary-find-context-sense", "读配图词典条目后用上下文选出本句词义", "39-5", "D", "bank · river/bank · money", "by the ~water~", "save ~money~", "河岸", "银行", "看词典配图以后，回到句子找河水或金钱线索。"],
    ["english.pep-three-lower-reading-index-same-page", "英文词表中两个词指向同页时怎样选词", "39-6", "D", "leaf · p.8/leave · p.8", "a ~green~ part", "~go away~", "叶子", "离开", "本例两词印在同一页，仍要核对拼写和功能。"],
    ["english.jieli4-reference-keep-two-unit-occurrences-of-a-word-until-the-context-chooses-one", "遇到不同单元重复的一词，保留两个记录后再按场景取用", "39-7", "D", "bat · animal/bat · sport", "It ~flies~.", "Hit the ~ball~.", "蝙蝠", "球棒", "两个单元都保留 bat，再按飞行或击球的场景选取。"],
    ["english.beijing-five-lower-tell-search-words-from-a-later-choice-on-paper", "读英语纸面页面时分清检索词和结果中的具体选择", "39-8", "D", "parks/Oak Park", "~search~ term", "one ~result~", "检索词", "具体选项", "先用类别检索，再从结果中选一处具体公园。"],
    ["english.fj6b-word-p22", "按活动查找正确的英语短语", "39-9", "D", "play chess/ride a bike", "move a ~piece~", "use ~pedals~", "下棋", "骑车", "动作与名词成组，不能只看到活动名称就忽略动词。"],
    ["english.fltrp-wusi-six-lower-distinct-look-out-for", "根据英文营地注释读出提醒留意的活动", "39-10", "D", "watch out for/look forward to", "~loose stones~", "~camp day~", "留意风险", "期待到来", "营地提示中要留心松石，活动预告中表达期待。"],
    ["english.organize-an-english-learning-notebook-by-language-use-and-example", "用词条栏目和例句整理英语学习笔记", "39-11", "D", "light · n./light · adj.", "Turn on the ~light~.", "The bag is ~light~.", "灯", "轻的", "按词性、义项和例句记录，回读时可核对名词与形容词。"],
    ["english.fltrp-seven-upper-distinct-compound-entry", "在英语词表中按整体检索多词词条", "39-12", "D", "take part in/take off", "~join~ a race", "a ~plane~ leaves", "参加", "起飞", "把多词短语作为一个检索单位，留意 in 不能漏。"],
    ["english.fltrp-seven-upper-distinct-result-phrase", "在英语词表中查找由核心名词引出的连接短语", "39-13", "D", "as a result of/in front of", "~because of~", "~ahead of~", "由于", "在前面", "检索 result 和 front 相关搭配时，要查完整短语。"],
    ["english.pep-seven-lower-distinct-scarce-frequency", "从英语字母表核对 hardly 和 hardly ever 的含义", "39-14", "D", "hardly/hardly ever", "~almost not~", "~almost never~", "几乎不", "几乎从不", "ever 使整个短语明确指向频率。"],
    ["english.yilin-seven-lower-distinct-neighbour-nouns", "查英文字母词表区别邻居和邻里地区", "39-15", "D", "neighbour/neighbourhood", "a ~person~ nearby", "the local ~area~", "邻居", "街区", "前者指人，后者指居住区域。"],
    ["english.yilin-seven-lower-distinct-pet-verbs", "按英文动物词表选择描写动作和发声的词", "39-16", "D", "hop/bark", "a short ~jump~", "a dog's ~sound~", "跳跃", "吠叫", "配图动作看身体移动，声音词看发声者。"],
    ["english.yilin-seven-lower-distinct-place-gloss", "借英文单元词表区别首都与宫殿对应的地点层次", "39-17", "D", "capital/palace", "a ~city~", "a royal ~building~", "首都", "宫殿", "首都是城市层级，宫殿是建筑物。"],
    ["english.yilin-seven-lower-distinct-unit-entry", "按英文单元词表区分同一拼写的房间和学习动作", "39-18", "D", "study · n./study · v.", "in my ~study~", "I ~study~ art.", "书房", "学习", "前一处可作房间名称，后一处带有学习对象。"],
    ["english.yilin-seven-upper-distinct-index-money", "查英语词表时核对相近货币名的字母与单位", "39-19", "D", "pound/penny", "~£1~", "~1p~", "一英镑", "一便士", "两词首字母相同，需要把金额符号和完整拼写一起核对。"],
    ["english.yilin-seven-upper-distinct-index-variant", "在英语字母词表核对英美拼写变体与共同含义", "39-20", "D", "colour/color", "~UK~ spelling", "~US~ spelling", "颜色，英式", "颜色，美式", "这两个变体表达相同含义，英式写法多一个 u。"],
    ["english.keep-british-and-american-spelling-consistent-in-a-text", "核对词义后按读者和文本约定选用英美拼写", "39-21", "D", "centre/center", "Use ~British~ style.", "Use ~US~ style.", "英式写法", "美式写法", "按任务约定全篇保持同一拼写体系。"],
    ["english.kepu8-lower-choose-disaster-word-from-defining-clue", "利用英语释义中的关键特征选择灾害名称", "39-22", "D", "flood/earthquake", "~water~ covers land", "the ground ~shakes~", "洪水", "地震", "抓住英文释义中的水覆盖陆地和地面震动两种不同特征。"],
    ["english.kepu8-lower-credit-for-reliability", "从英语词条读懂履约语境中的 credit", "39-23", "D", "credit · trust/credit · praise", "give ~time to pay~", "~praise~ the team", "信用赊购", "肯定功劳", "付款履约和表扬贡献对应不同义项。"],
    ["english.sh8-appendix-select-refuse-remind-or-require-by-context", "按上下文核对近形条目 refuse、remind 与 require", "39-24", "D", "refuse/require", "say ~no~", "say it is ~needed~", "拒绝", "要求", "refuse 表示不接受，require 提出要求，另有 remind 表示提醒。"],
    ["english.yilin-eight-lower-check-prefix", "在英文词条中分清查看网页和借出图书", "39-25", "D", "check out a site/check out a book", "~web~ page", "~library~ loan", "查看网页", "借出一本书", "读完短语后还要看对象是网站还是图书。"],
    ["english.yilin-eight-lower-office-meaning", "从 patient 的相邻义项中区分人物和品质", "39-26", "D", "patient · n./patient · adj.", "a ~patient~ here", "Be ~patient~.", "病人", "有耐心的", "冠词和系动词可以帮忙选词性。"],
    ["english.yilin-eight-upper-distinct-alphabetical-action", "从英语字母词表查找由基础词构成的固定表达", "39-27", "D", "keep/keep in touch", "~hold on to~ it", "~stay connected~", "保留", "保持联系", "从 keep 进入词表，继续读完整表达再下判断。"],
    ["english.yilin-eight-upper-distinct-danger-expression", "给英文野生动物词条区分面临危险与具有危险性", "39-28", "D", "in danger/dangerous", "~at risk~", "~can cause~ harm", "面临危险", "具有危险性", "辨清动物自己受到威胁，还是可能给别的对象带来威胁。"],
    ["english.yilin-eight-upper-distinct-news-lexicon", "用英语事件词表辨认场景中的声音和动作", "39-29", "D", "bang/wave", "a loud ~noise~", "~move~ a hand", "砰的一声", "挥手", "本例前一个词记录声音，后一个词描述动作。"],
    ["english.yilin-eight-upper-distinct-us-school-word", "根据英语词表的变体标记区分校内英美用词", "39-30", "D", "rubber/eraser", "~UK~ school word", "~US~ school word", "英式，橡皮", "美式，橡皮", "词表中的地域标记要和学校用品场景一起看。"],
    ["english.fltrp-nine-upper-distinct-hero-entry", "在英语词典例句中区别公众英雄与个人榜样", "39-31", "D", "public hero/my hero", "a ~town~ award", "~my~ role model", "公众英雄", "个人榜样", "同一个 hero 的指代由评价者和语境确定。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-site-words", "依据英文场所定义选用遗址和出生地等词", "39-32", "D", "ruins/birthplace", "~remains~ of walls", "where Lee was ~born~", "遗址残迹", "出生地", "遗留的墙体和出生事件分别指向场所的不同含义。"],
    ["english.sflep-nine-upper-infer-a-maker-term-from-a-spoken-demonstration", "从英语手作讲解前后的用途说明听出陌生词的意义", "39-33", "D", "clip/thread", "~hold~ sheets", "~join~ with stitches", "夹子", "线", "根据手作用途中固定纸张和缝合材料的不同动作推断。"],
    ["english.shanghai-wusi-nine-upper-distinct-mark", "根据英文民俗与校园语境判断同一词的不同含义", "39-34", "D", "fair · n./fair · adj.", "a spring ~fair~", "a ~fair~ rule", "集市", "公平的", "民俗活动的名称与校园规则的性质由句位区分。"],
    ["english.she54-nine-lower-exchange-word-context", "用英文释义把课余时间与国际交流活动分开归类", "39-35", "D", "free time/exchange visit", "~after~ homework", "~partner school~", "闲暇时间", "校际交流访问", "一个词条指可自由安排的时间，一个指与伙伴学校交流的活动。"]
  ].forEach(install);
  [
    ["english.check-your-paraphrase-to-repair-group-misunderstanding", "用英语复述自己听懂的意思再请对方确认", "40-0", "chat", "复述刚听到的请求", "Bring the map ~after lunch~.", "So you need it ~after lunch~?", "After lunch.", "Before lunch.", "复述原意并用问句确认，保留午饭后的时间。"],
    ["english.correct-a-name-in-a-guessing-game", "听懂猜名字时的英文更正", "40-1", "chat", "记录更正后的名字", "Are you ~Ben~?", "No, I'm ~Dan~.", "Dan", "Ben", "开头是猜测，第二句才是本人介绍。"],
    ["english.sh54-six-correct-a-negative-travel-check", "辨明英语出行核实中的否定并用完整句澄清", "40-2", "road", "核对出行方式", "Did you go ~by bus~?", "No, I ~took a train~.", "I went by train.", "I went by bus.", "完整澄清句同时改掉原猜测和出行方式。"],
    ["english.fltrp-wusi-seven-lower-distinct-repair-route", "用英语复述问路步骤确认自己是否理解准确", "40-3", "map", "复述转弯处", "Turn ~left after the bank~.", "Left ~after~ the bank, right?", "Past the bank, then left.", "Turn right before the bank.", "句末 right 表示请求确认，方向由 left 决定。"],
    ["english.renai8l-check-an-unknown-english-word-against-two-clues-without-overclaiming", "在英语阅读中标出疑点，用两条线索澄清到可证范围", "40-4", "lens", "航班是否已经出发", "The board still says ~waiting~.", "We have ~no departure time~ yet.", "Departure time unknown.", "It left at noon.", "两条线索都没有给出离开时刻。"],
    ["english.sh9-family-choose-between-requesting-a-repeat-and-checking-an-understood-detail", "按漏听范围选择英语重说、复核或澄清请求", "40-5", "clock", "只漏听了时刻", "We meet at the gym at …", "I missed ~only the time~.", "What time did you say?", "What place did you say?", "地点已知，针对漏听的时间追问。"],
    ["english.ask-repeat-specific-missing-detail", "没听清时请对方再说一遍或复核一处信息", "40-6", "chat", "整句话都没听清", "The line went quiet.", "I ~missed the whole sentence~.", "Could you say that again?", "Did you say Tuesday?", "完全漏听可以直接请求重说，避免凭空加入日期。"],
    ["english.beijing-three-lower-keep-two-weather-features-after-no", "读英语天气电话时分清被否定的猜测和补充的两项实况", "40-7", "sun", "记录两项实况", "Is it ~snowing~ there?", "No, it's ~cold and windy~.", "Cold and windy.", "Snowy and cold.", "保留冷和有风两项，去掉被否认的下雪。"],
    ["english.beijing-three-upper-keep-the-corrected-travel-count", "把英语出行点名中改口后的数字记入名单", "40-8", "people", "出行点名人数", "There are ~fifteen~ of us.", "Sorry, make that ~fifty~.", "50 people", "15 people", "make that 指向改口后的数字，留意重音与词尾。"],
    ["english.beijing-three-upper-replace-a-zoo-guess-with-what-is-seen", "把英语看动物时的第一猜改成有依据的介绍", "40-9", "duck", "按所见更正动物名称", "Is it a ~cat~?", "No, look at the bill. It's a ~duck~.", "It's a duck with a bill.", "It's a cat with paws.", "第二句用具体特征纠正第一句的猜测。"],
    ["english.confirm-a-guessed-object-and-supply-a-correction", "用简短的英语答句确认或纠正物品猜测", "40-10", "book", "用简答纠正物品猜测", "Is this your pencil?", "It's ~my pen~, not a pencil.", "No, it isn't. It's my pen.", "Yes, it is.", "回答既要表明否定，又要给出正确的物品。"],
    ["english.pep-three-lower-distinct-search-clues", "在英文找物对话里利用否定回答更新位置猜测", "40-11", "lens", "更新钥匙位置", "Are the keys ~in the bag~?", "No, they're ~on the desk~.", "Look on the desk.", "Look in the bag.", "否定的地点要从找物清单里删掉。"],
    ["english.jieli5b-route-clarify-a-vague-location-question-by-naming-the-destination", "初问只得到字面回复时补上真正要找的地点", "40-12", "map", "补问真正需要的信息", "Do you know the way to the pool?", "Yes, I ~do~.", "Where is the pool?", "Do you know the way?", "第一问只确认对方知道路，接下来要明确问地点。"],
    ["english.pep-five-upper-original-final-agreement", "分清先提出的办法和最后的约定", "40-13", "sport", "区分提议和约定", "Let's ~play ball~.", "Let's ~swim~ instead. Agreed!", "Go swimming.", "Play ball.", "instead 更换办法，Agreed 表示这次已有确认。"],
    ["english.beijing-six-upper-track-the-final-outfit-after-feedback", "从英语服装讨论中追踪被否定的提议与最后搭配", "40-14", "work", "留下最后搭配", "How about the ~red hat~?", "No, the ~blue hat and jeans~.", "Blue hat and jeans.", "Red hat and jeans.", "被否定的是红帽子，最后确定蓝帽子和牛仔裤。"],
    ["english.correct-an-english-account-and-say-what-was-done-to-put-it-right", "用英语如实更正自己的说法并交待补救行动", "40-15", "book", "更正并说明补救", "I said I'd ~sent the file~.", "I hadn't. I'll ~send it now~.", "Not sent yet. Send it now.", "Sent yesterday.", "如实改正原说法，说明接下来会补做的动作。"],
    ["english.fj6b-wish-p45", "区分同伴的猜测和本人的回答", "40-16", "people", "记录 Jo 的偏好", "I think Jo likes ~dancing~.", "Jo says, \"I prefer ~singing~.\"", "Jo prefers singing.", "Jo prefers dancing.", "本人直接说出的偏好优先于同伴猜测。"],
    ["english.jieli6a-separate-chant-questions-from-the-answer", "把英语歌谣里猜测的动作与最终回答分开", "40-17", "chat", "听清最后回答的动作", "Are you ~jumping~?", "No, I'm ~clapping~.", "Clapping", "Jumping", "问句中的动作只是猜测，最终回答用现在进行时。"],
    ["english.pep-six-upper-original-phone-confirmation", "区别电话里提出的办法和双方确认的安排", "40-18", "clock", "电话里确认的会面时刻", "Could we meet at ~four~?", "~Five~ works better. See you at five!", "Five o'clock", "Four o'clock", "最后复述的时刻才是约定。"],
    ["english.she54-six-upper-distinct-survey-concession", "在英语校园调查中根据回答里的修正信息记录同伴习惯", "40-19", "road", "校园调查，最终的频率", "Do you walk ~every day~?", "Only ~twice a week~ now.", "Twice a week.", "Every day.", "only 限定当前频率，不能沿用问题里的猜测。"],
    ["english.fltrp-seven-upper-distinct-future-followup", "用英语 will 区分确认计划与追问细节", "40-20", "clock", "计划已定，追问日期", "Will you visit us?", "Yes, ~I will~.", "When will you come?", "Will you visit us?", "已经确认会来，下一步问什么时候。"],
    ["english.fltrp-seven-upper-distinct-helper-followup", "根据英语动物搭档访谈笔记补问尚缺的一项信息", "40-21", "animal", "补问记录缺的字段", "My dog is three years old.", "My notes lack its ~name~.", "What's its name?", "How old is it?", "已有年龄记录，只需补问名字。"],
    ["english.fltrp-wusi-seven-lower-distinct-clarification", "用英语区分请求重复、解释词义与核对理解", "40-22", "book", "请对方解释生词", "The place was ~crowded~.", "I heard the word, but don't know it.", "What does crowded mean?", "Could you speak louder?", "听清声音但不懂词义时，要请求解释。"],
    ["english.pep-seven-upper-distinct-farm-plans", "根据同伴追问补全英语农场设计说明", "40-23", "plant", "补全农场设计说明", "Where will the trees go?", "~Along the north side~.", "Trees on the north side.", "No trees planned.", "同伴追问位置，回答应补在种植区域栏。"],
    ["english.she54-seven-upper-distinct-film-decision", "跟踪英语选片对话从最初提议到双方最后同意的片名", "40-24", "screen", "最后同意的片名", "Shall we watch ~Lake Day~?", "~Red Kite~ instead? Yes, let's!", "Red Kite", "Lake Day", "读到双方同意的一轮再登记，片名为本题虚构。"],
    ["english.spell-name-and-check-confusable-letter-sequence", "逐字母确认英语姓名的拼写并明确改动位置", "40-25", "chat", "逐字母改正姓名", "Is that ~M A Y~?", "~M A E~, with an E at the end.", "Mae, final E.", "May, final Y.", "保留前两个字母，指出末位从 Y 改成 E。"],
    ["english.yilin-seven-upper-distinct-outing-dialogue", "从英语出游讨论分清提出建议和最终同意的计划", "40-26", "map", "出游最后决定", "We could go to the ~park~.", "We agreed on the ~lake~.", "The lake.", "The park.", "could 提出一种可能，agreed on 给出最后方案。"],
    ["english.kepu8-lower-choose-a-reading-strategy-by-question", "按阅读疑问选择英文预测或澄清策略", "40-27", "book", "这一步要澄清什么", "I can't tell who ~they~ refers to.", "~Look back~ at the names.", "Check the previous line.", "Guess the ending.", "疑问是代词指谁，回看已出现的人名更合适。"],
    ["english.ljpep-eight-upper-distinct-interview-shift", "核对英语多轮爱好访谈里每个追问需要补充的信息", "40-28", "sport", "采访还缺频率", "I play tennis ~at school~.", "We know where. Ask ~how often~.", "How often do you play?", "Where do you play?", "先划掉已经补齐的地点，再问频率。"],
    ["english.pep-eight-lower-distinct-greeting-surprise", "从英文跨文化问候对话听出误解怎样得到澄清", "40-29", "chat", "这次问候有没有发出邀请", "Was that an invitation to lunch?", "No, ~just a greeting~ here.", "A greeting this time.", "A lunch invitation.", "保留这次对话的适用情境，不能推到所有问候。"],
    ["english.yl-eight-tell-an-offer-from-an-accepted-arrangement", "从天气电话对话辨别提议和已接受的帮助", "40-30", "sun", "确认对方接受的帮助", "Shall I bring an ~umbrella~?", "~Yes~, please. It's raining.", "Bring an umbrella.", "No help wanted.", "从直接回应判断这项提议是否被接受。"],
    ["english.bnu-nine-upper-diagnose-an-overtime-speech-before-changing-volume", "按英文演讲反馈区分超时、听不清和缺少目光交流的改法", "40-31", "people", "发言听不清如何修改", "You finished ~on time~.", "But we ~couldn't hear~ the end.", "Speak up at the end.", "Make the talk shorter.", "时间符合要求，反馈指向最后一段的可听度。"],
    ["english.oral-correction-and-check-intonation", "口头澄清时突出更正项并追问待确认项", "40-32", "clock", "改时间，确认地点", "Not ~three~. Meet at ~four~.", "Is it still ~Room Two~?", "Four. Check the room.", "Three in Room Two.", "时刻已经更正，教室仍在等待答复。"],
    ["english.shanghai-wusi-nine-upper-distinct-scope-talk", "追踪英文小组讨论中最终保留和删去的内容", "40-33", "book", "小组讨论的定稿", "Let's add a ~map and a photo~.", "~Keep the map~. Drop the photo.", "Map only.", "Map and photo.", "keep 和 drop 指向相反处理结果，定稿只留下地图。"]
  ].forEach(install);
  [
    ["english.ask-about-food-and-answer-for-yourself", "围绕同一道菜轮流询问和回答喜好", "41-0", "meal", "问同一道菜/回答", "Do you ~like~ this soup?", "Yes, ~I do~.", "Do you like it?", "Yes, I do.", "换人问答仍围绕 soup，回答与助动词 do 呼应。"],
    ["english.beijing-three-lower-give-a-place-based-season-reason", "用英语说喜欢的季节时补上地点和在那里能做的事", "41-1", "map", "喜欢的季节/地点与活动", "I like ~spring~ best.", "I fly kites ~in the park~.", "Spring", "Kites in the park", "补充做什么和在哪里，才把季节偏好讲具体。"],
    ["english.beijing-three-lower-hear-reasons-for-opposite-weather-likes", "从同一天气下不同的英语活动愿望听懂相反的喜好", "41-2", "sun", "Jo 的愿望/May 的愿望", "~Jo~ wants to play in the snow.", "~May~ wants to stay indoors.", "Play outside", "Stay inside", "同样的天气可以对应不同愿望，先听准人名。"],
    ["english.beijing-three-lower-write-can-and-like-from-two-clues", "给英文冬日小记分开填写可以做的事和喜欢做的事", "41-3", "night", "有条件做/更喜欢做", "I ~can~ ski in winter.", "I ~prefer~ reading by the fire.", "Ski", "Read", "能做一件事不等于最想做它。"],
    ["english.beijing-three-upper-pair-a-colour-preference-with-the-speakers-example", "给喜欢的颜色配上说话人举的物品", "41-4", "book", "最喜欢的颜色/举出的物品", "I like ~green~ best.", "Look at my green ~bag~.", "Green", "A bag", "物品为偏好提供例子，分栏时保留颜色和实物。"],
    ["english.distinguish-having-a-pet-or-object-from-liking-it", "在英语调查中分清拥有和喜欢", "41-5", "sport", "已经拥有/更喜欢", "I ~have~ a football.", "I ~like~ tennis more.", "A football", "Tennis", "have 表拥有，like 表喜欢，不能从拥有推断最爱。"],
    ["english.likes-preference-turn-and-record", "询问和记录不同人的英语喜好", "41-6", "meal", "Lee/Bo", "~Lee~ likes rice.", "~Bo~ likes noodles.", "Rice", "Noodles", "两人面对相同食物问题，记录时不能对调。"],
    ["english.pep-three-lower-distinct-plate-choice", "在英文食物喜好短句中找出说到的两类食物", "41-7", "meal", "第一类/第二类", "First, I like ~fruit~, such as pears.", "I also like ~fish~.", "Fruit", "Fish", "pears 是水果的一个例子，鱼才是提到的另一类。"],
    ["english.pep-three-upper-two-lists", "把英语动物的类别和个人喜欢分成两套记录", "41-8", "duck", "动物类别/个人喜好", "A duck is ~a bird~.", "I like ~rabbits~ best.", "Bird", "Rabbit", "分类和个人喜好可以在同一段材料中出现。"],
    ["english.separate-dislike-from-the-next-food", "辨认早餐对话里不喜欢和喜欢的食物", "41-9", "meal", "早餐不喜欢/早餐喜欢", "I ~don't like~ cold milk.", "I ~love~ warm porridge.", "Cold milk", "Warm porridge", "听清否定，分开记录两个不同的食物。"],
    ["english.state-an-animal-preference", "用英语介绍自己喜欢的动物", "41-10", "animal", "喜欢的动物/喜欢的原因", "I ~like cats~.", "They are ~playful~.", "Cats", "Playful", "第一句介绍喜欢的对象，第二句写出特点。"],
    ["english.pep-four-upper-original-trait-evidence", "用经常做的事解释为什么喜欢这位朋友", "41-11", "people", "朋友的做法/我的看法", "Jo ~often waits for me~.", "I like Jo because she's ~kind~.", "Waits for me", "Kind", "常见行为给人物评价提供具体支撑。"],
    ["english.separate-timetable-facts-from-favourite-subjects", "分清英文课表和个人喜欢的科目", "41-12", "book", "课表事实/最喜欢", "We ~have maths~ today.", "I ~love art~ most.", "Maths", "Art", "上了什么课不直接说明偏好。"],
    ["english.beijing-five-upper-favourite-versus-hard-for-me", "从英语同伴谈话分清最喜欢、觉得难和学得好", "41-13", "book", "最喜欢/擅长", "I ~love art~. It's hard.", "I'm ~good at maths~.", "Art", "Maths", "难度高仍然可以喜欢，也不能把擅长自动当成最爱。"],
    ["english.beijing-five-upper-support-a-favourite-festival-with-a-memory", "给最喜欢的节日配一件能支持理由的英文小事", "41-14", "people", "喜欢的节日/具体理由", "My favourite is the ~Spring Festival~.", "We ~make dumplings together~.", "Spring Festival", "Family cooking", "从共同做饺子的经历说明为什么期待这个节日。"],
    ["english.explain-a-book-preference", "说明更喜欢哪本英文读物及理由", "41-15", "book", "更想读/比较理由", "I prefer ~the river book~.", "It has ~clearer maps~.", "River book", "Better maps", "prefer 指向选择，比较级 clearer 给出理由。"],
    ["english.jieli5a-jobs-separate-a-liked-activity-from-a-skill-others-have-noticed", "从故事区分角色的兴趣和别人观察到的本领", "41-16", "people", "人物兴趣/旁人观察", "Jo says, \"I ~love dancing~.\"", "Lee says, \"Jo can ~draw well~.\"", "Dancing", "Drawing", "第一句来自本人，第二句是旁人观察到的本领。"],
    ["english.jieli5a-subject-keep-a-liked-class-apart-from-classes-listed-for-one-day", "从问答区分最喜欢的科目和某天列出的全部课程", "41-17", "book", "周一课程/最喜欢", "~On Monday~ I have art and PE.", "I ~like PE best~.", "Art and PE", "PE", "列完当天课程以后再找 best 限定的那一门。"],
    ["english.jieli5b-direct-best-preference-and-difficult-task", "区别 like ... best 选出的最爱与 difficult 描述的困难", "41-18", "book", "最喜欢/觉得难", "I like science ~best~.", "Writing is ~difficult~ for me.", "Science", "Writing", "最高偏好和难度属于两种判断。"],
    ["english.jieli5b-hobby-read-really-as-strength-of-liking-without-inventing-frequency", "用 really 看出喜欢程度，保持频率待查", "41-19", "sport", "喜爱程度/练习频率", "I ~really~ like skating.", "I ~didn't say how often~.", "Very much", "Not given", "really 加强喜爱程度，不能推出每天都练。"],
    ["english.jieli5b-season-separate-a-favourite-from-an-activity-available-in-another-season", "辨清最喜欢的季节和另一个季节里也会做的事", "41-20", "sun", "最爱的季节/冬天也会做的事", "~Summer~ is my favourite.", "I also ~run~ in winter.", "Summer", "Run", "在某个季节做活动不能直接说明它是最爱。"],
    ["english.pep-five-upper-original-favourite-day-reason", "按社团活动解释最喜欢哪一天", "41-21", "clock", "最喜欢哪天/当天安排", "I ~love Friday~ most.", "We have ~chess club~ then.", "Friday", "Chess club", "then 回指星期五，社团安排说明了理由。"],
    ["english.fj6b-class-p52", "从课堂活动推断未来喜欢的学科", "41-22", "plant", "现在的活动/将来可能喜欢", "I like ~watching plants grow~.", "I ~may enjoy biology~ later.", "Watch plants", "Maybe biology", "从活动推测学科偏好，保留 may 的语气。"],
    ["english.jieli6a-fill-an-animal-profile-using-good-at-plus-an-activity", "写英语动物简介时区分擅长的活动与喜欢的食物", "41-23", "animal", "擅长的事/喜欢的食物", "My cat ~climbs well~.", "It ~loves fish~.", "Climbing", "Fish", "动作本领和食物偏好属于简介中的不同栏目。"],
    ["english.separate-a-profile-hobby-from-a-dream", "从英文个人主页分清爱好和理想", "41-24", "work", "现在的爱好/未来理想", "I ~collect stamps~.", "I ~want to be a pilot~.", "Collect stamps", "Become a pilot", "从主页里的时间和意愿词区分当前和未来。"],
    ["english.fltrp-seven-lower-distinct-favourite-clue", "从英语饮食回忆中的比较与重复选择辨别最爱", "41-25", "meal", "比较后选择/再次选择", "I ~prefer pears~ to apples.", "I picked ~pears again~ today.", "Pears over apples", "Pears again", "偏好判断由直接比较和重复选择共同支持。"],
    ["english.pep-seven-lower-distinct-script-facts", "用英语参观文字稿核对喜欢的动物和理由", "41-26", "duck", "参观时最喜欢/理由", "I liked the ~ducks~ best.", "They ~swam in a line~.", "Ducks", "Swim in a line", "观察到的队形为喜欢这种动物提供具体理由。"],
    ["english.pep-seven-upper-distinct-object-activity", "用物品和动作的不同证据说明家人的爱好", "41-27", "people", "物品线索/行动线索", "Dad has a ~camera~.", "He often ~takes bird photos~.", "A camera", "Photographs birds", "物品是一条线索，经常拍鸟的行动能进一步说明爱好。"],
    ["english.she54-seven-upper-distinct-opinion-scope", "分清英语对话里喜欢单件设备和不满联动方式", "41-28", "screen", "设备本身/联动方式", "I ~love this lamp~.", "I ~dislike the automatic link~.", "Like the lamp", "Dislike the link", "喜欢设备与不满意联动可以同时成立。"],
    ["english.yilin-seven-upper-distinct-family-hobby", "在英文家庭爱好短文中识别共同参与和个人偏好", "41-29", "people", "一起参与/个人偏好", "We ~all cook~ on Sundays.", "I ~prefer gardening~.", "Cooking", "Gardening", "家人一起做的事不一定是每个人最喜欢的事。"],
    ["english.bnu-nine-upper-keep-a-music-dislike-tied-to-the-setting", "说明英语音乐偏好时保留具体场合和不喜欢的原因", "41-30", "chat", "阅读时喜欢/不喜欢的原因", "I like ~quiet music when I read~.", "~Loud beats distract~ me.", "Quiet music", "Lose focus", "保留阅读场合和分心原因，不能推成任何时候都讨厌音乐。"],
    ["english.fltrp-wusi-nine-distinct-activity-choice", "核对英文偏好短文中人物喜欢挑战的是哪一方面", "41-31", "sport", "享受的挑战/不感兴趣", "I ~love learning new moves~.", "I don't care about ~winning~.", "New moves", "Winning", "喜欢挑战自己的动作，不等于追求比赛名次。"],
    ["english.yilin-nine-upper-distinct-film-genre-versus-title", "区分英语观影交流中的片种偏好和具体片名", "41-32", "screen", "影片类型/示例片名", "I like ~comedies~ best.", "~Funny Rain~ is my pick today.", "Comedies", "Funny Rain", "喜剧是类别，课堂虚构片名属于今天选的一部作品。"]
  ].forEach(install);
  [
    ["english.use-peer-teach-back-to-check-english-understanding", "英语小组互教后，用复述核实彼此理解", "42-0", "1", "示范/复述/确认", "I showed Jo a ~fold~.", "~Jo~ explained it back.", "I ~checked~ the steps.", "I told Jo to stay quiet.", "互教时让同伴用自己的话说回去，才能知道哪里没讲清楚。"],
    ["english.yilin3-repair-only-the-unsupported-part-of-a-fruit-story-claim", "依据英语分镜只纠正复述中说错的一处", "42-1", "1", "第一幕/第二幕/第三幕", "Sam ~lost~ a cap.", "A girl ~found~ it.", "Sam ~thanked~ her.", "A boy found it.", "只改第二幕中的人物，其他两幕不用改写。"],
    ["english.respect-an-explicit-boundary-with-an-english-alternative", "用英语复述个人界限并提出可拒绝的替代方案", "42-2", "2", "界限/替代/选择", "Please ~don't~ post my photo.", "We could share a ~drawing~.", "You ~can say no~.", "You must say yes.", "提出替代方案时还要让对方能拒绝。"],
    ["english.retell-scenes-with-the-right-helper", "按场景复述谁先做事、谁来帮忙", "42-3", "0", "先行动/帮忙/结果", "~Jo~ took out the map.", "~Ben~ found the path.", "~Both~ reached the farm.", "Ben took out the map.", "保留最先行动的人与后来帮忙的人各自做的事。"],
    ["english.beijing-six-upper-retell-a-day-inside-a-longer-holiday", "用英文时间提示复述假期中一天的活动和感受", "42-4", "1", "早上/下午/感受", "We ~swam~ in the morning.", "We ~rested~ after lunch.", "It was ~relaxing~.", "We rested before breakfast.", "复述保留午饭后的时间线索和这一天的感受。"],
    ["english.summarize-how-a-hobby-helps", "用问题、关键行动和结果概括爱好故事", "42-5", "2", "困难/行动/结果", "My kite ~fell~.", "I ~changed~ the tail.", "It ~flew~ at last.", "It never flew.", "用行动后的结果收住故事，不要重复最初的困难。"],
    ["english.pep4-family-use-peer-recall-to-check-a-why-rules-help-presentation", "用同伴复述核对家庭约定介绍有没有讲清原因", "42-6", "1", "约定/原因/复核", "We ~take turns~ cooking.", "It gives Dad ~a rest~.", "Jo repeated ~why~.", "Dad wants more work.", "解释约定要保留分工的原因，让同伴能说出来。"],
    ["english.beijing-six-lower-find-where-a-speech-turns-to-the-future", "从英语毕业发言中找出由回忆转向展望的句子", "42-7", "2", "回忆/过渡/展望", "I ~remember~ our first day.", "~Now~ we are leaving.", "~Next year~ I'll visit.", "I visited last year.", "用时间词识别从回忆转向未来的变化。"],
    ["english.beijing-six-upper-retell-a-health-visit-in-time-order", "从英语问诊对话中按实际先后复述经历", "42-8", "0", "开始/随后/讲述", "~First~ I came home.", "~Then~ I felt tired.", "I ~told~ the nurse later.", "I felt tired before I got home.", "按本人说的时间顺序复述经历，不添加原因。"],
    ["english.beijing-six-upper-summarise-a-railways-before-and-after", "按通车前、通车和影响概括英文铁路短文", "42-9", "2", "通车前/通车/影响", "Trips ~took a day~.", "The ~railway opened~.", "Now it takes ~two hours~.", "Now it takes two days.", "把通车后的具体时长与过去的记录分开。"],
    ["english.organize-a-short-english-biography-by-dated-actions-and-results", "按人物、年份和成果组织英语人物小传", "42-10", "1", "人物/年份/成果", "Mia is ~an artist~.", "~In 2020~ she held a show.", "She ~won a prize~.", "She held the show in 2022.", "年份要与相应的展览事件对应，人物和成果保持不变。"],
    ["english.pep-six-upper-original-picture-sequence", "借助三张图卡复述一次游览", "42-11", "1", "图一/图二/图三", "We ~entered~ a park.", "We ~crossed a bridge~.", "We ~left by boat~.", "We crossed by plane.", "用三幅场景中的动作定位游览路线。"],
    ["english.story-resolve-conflict-from-two-perspectives", "从英语短篇复述双方的需要和解决冲突的办法", "42-12", "1", "甲需要/乙需要/协商办法", "I need ~quiet~.", "Jo needs to ~practise~.", "We chose ~separate rooms~.", "Jo needs silence too.", "分开说出双方的需要，才看得出为什么要协商。"],
    ["english.fltrp-seven-lower-distinct-profile-opinion", "用英语为旅行者简介选择身份与成就材料", "42-13", "2", "身份/路线/成果", "Lee is ~a traveller~.", "She crossed ~three hills~.", "She ~mapped the trail~.", "She discovered a new island.", "根据确有记录的路线和成果介绍旅行者。"],
    ["english.fltrp-seven-upper-distinct-summary-place", "在英文故事摘要中保留人物、地点与起止事件", "42-14", "0", "人物地点/开始/结束", "~Mo~ was at the ~lake~.", "He ~lost his bag~.", "He ~got it back~.", "Mo was in a city shop.", "用人物和地点定位故事，再讲清起点和结局。"],
    ["english.yilin-seven-lower-distinct-changed-size", "由英文童话梗概中的身体变化推断行动结果", "42-15", "1", "阻碍/变化/结果", "The door was ~too low~.", "The giant ~became small~.", "He could ~go through~.", "The giant grew taller.", "体形变小可以解释为什么后来能通过小门。"],
    ["english.distinguish-weather-readings-from-forecasts-and-design-uses-in-a-summary", "写英文摘要时分开实测量与数据应用", "42-16", "1", "量什么/记录/用途", "We measured the ~table~.", "It was ~two metres~ long.", "We ~planned a cover~.", "It was twenty metres long.", "实测长度和准备做什么是两类信息，数字和单位要一并复核。"],
    ["english.fltrp-eight-lower-distinct-speech-summary", "用英语演讲中的两类经历核查摘要是否全面", "42-17", "1", "校内/校外/收获", "I ~led a school club~.", "I ~helped at the library~.", "Both taught me to ~listen~.", "I only worked at school.", "摘要要同时覆盖校内和校外两种经历。"],
    ["english.fltrp-eight-upper-distinct-listening-story", "写英文和解故事时用复述对方需要表现理解", "42-18", "2", "听见/复述/确认", "I need ~more time~.", "You need ~another day~.", "~Is that right~?", "I won't listen.", "先说回自己理解的需要，再向对方核实。"],
    ["english.good-read-preserve-what-prevents-the-next-action-in-an-english-retelling", "用英文复述保留眼下目标和下一步受阻的原因", "42-19", "1", "眼下目标/受阻/下一步", "We ~want to print~.", "The printer ~has no paper~.", "We ~need to refill~ it.", "The printer is ready.", "缺纸是当前受阻的原因，不能把下一步写成已完成。"],
    ["english.keep-an-exact-book-quotation-separate-from-summary-and-opinion", "在英文读书日志中分栏登记引语、摘要和评价", "42-20", "2", "原话/摘要/感想", "Jo said, \"~Wait for me~.\"", "Jo ~asked us to wait~.", "It was ~a moving scene~.", "The story gives a waiting time.", "原话和摘要可互相核对，感想属于读者评价。"],
    ["english.kepu8-lower-irregular-win-and-write", "用 won 与 wrote 复述过去相连的事件", "42-21", "2", "起点/获奖/后来", "Sam ~joined~ a contest.", "Sam ~won~ a medal.", "Sam ~wrote~ a story later.", "Sam writes it every day.", "过去的两个动作分别用 won 和 wrote 保留事件顺序。"],
    ["english.kepu8-money-summarize-current-payment-scope-and-uncertain-future", "用英语分别复述当下使用范围和仍未知的未来情况", "42-22", "1", "现状/将来/待查", "~Two schools~ use it now.", "Its ~future is unknown~.", "We'll ~ask again~ in May.", "Every school will use it.", "两所学校的现状不能证明将来的普及范围。"],
    ["english.pep-eight-upper-distinct-holiday-companion", "用英文假期摘要的介词区分同伴和去处", "42-23", "0", "同伴/去处/活动", "I went ~with my sister~.", "We went ~to the farm~.", "We ~fed the ducks~.", "I went with my teacher.", "with 后说同伴，to 后说目的地。"],
    ["english.sh8-heritage-repair-one-unsupported-detail-in-an-otherwise-accurate-art-record", "校订英文艺术史摘要时，只改缺证的细节", "42-24", "2", "作品/年代/署名", "The card shows ~a bowl~.", "It dates to ~1900~.", "The maker is ~unknown~.", "It was made by Jo.", "展签没有署名，只删去无依据的作者信息。"],
    ["english.sh8-learn-by-doing-recap-a-speakers-event-prediction-separately-from-a-group-decision", "复述英语讨论时分开建议、个人预测和团队已定事项", "42-25", "1", "建议/猜想/决定", "We ~could~ meet outside.", "I ~think~ it may rain.", "We ~agreed~ to stay in.", "It is already raining.", "提议、预测和已经决定的事各有不同的语气标志。"],
    ["english.she54-eight-upper-distinct-group-success", "根据英文摘要的句法位置选对表达合作成果的词形", "42-26", "2", "任务/合作/成果", "We ~planned a show~.", "We ~worked together~.", "It was ~a success~.", "It was a succeed.", "冠词后需要名词 success，不能直接放动词 succeed。"],
    ["english.bnu-nine-upper-place-a-character-paragraph-inside-a-book-review", "在英文书评中区分情节梗概、焦点人物段和推荐理由", "42-27", "1", "剧情/人物/推荐", "A village ~lost its bridge~.", "~Ana~ built a raft.", "Read it ~for her courage~.", "Ben built the raft.", "推荐理由指向主人公的行动，保留正确人名。"],
    ["english.fltrp-wusi-nine-distinct-mixed-exchange", "概括英文交换经历时兼顾困难与归属感", "42-28", "2", "初到/帮助/感受", "I ~missed home~.", "My hosts ~included me~.", "I ~felt I belonged~.", "I never felt welcome.", "交换经历既有一开始的困难，也有后来的归属感。"],
    ["english.sflep-nine-upper-close-a-readiness-plan-by-restating-its-purpose", "用英文结句重述准备计划的共同目的", "42-29", "2", "看地图/查时间/共同目的", "We ~marked~ each stop.", "We ~checked~ the timetable.", "We aimed to ~arrive on time~.", "We wanted to miss the trip.", "结尾从两项准备中提炼共同目的。"],
    ["english.sflep-nine-upper-track-changes-of-place-through-a-personal-account", "用动作和地点变化还原英文亲历记叙的开端、发展和结局", "42-30", "1", "起点/路上/结局", "I ~left the hall~.", "I ~walked to the river~.", "I ~met Jo on the bridge~.", "I went straight home.", "人物移动到河边才和桥上的相遇衔接。"],
    ["english.yilin-nine-upper-distinct-film-review-order", "在英语影评中安排介绍、梗概和个人评论", "42-31", "2", "介绍/情节/评论", "It's ~a short film~.", "A boy ~finds a key~.", "I ~liked the ending~.", "The ending was never shown.", "前两句介绍片子和情节，最后保留个人评价。"]
  ].forEach(install);
  [
    ["english.pep-four-upper-original-delivery-work", "从送达的对象区分送件与载客两种工作", "43-0", "W", "Amy/Tao/work/road", "I ~deliver parcels~.", "I ~drive passengers~.", "Courier", "Taxi driver", "看送达的是包裹还是乘客，不能只看到开车。"],
    ["english.describe-how-two-jobs-help-make-the-same-item", "用英语说明两种职业怎样共同制作一件物品", "43-1", "W", "画图样/做木椅/book/work", "I ~draw~ the chair plan.", "I ~build~ the chair.", "Designer", "Carpenter", "同一件成品可以由两种职业协作完成。"],
    ["english.pep-four-lower-original-workers-or-food", "把农场工作和得到的食物分开说", "43-2", "W", "农场工作/农场产品/plant/meal", "We ~grow~ tomatoes.", "These are our ~tomatoes~.", "Grow food", "Tomatoes", "第一栏写动作，第二栏填得到的食物。"],
    ["english.pep-four-upper-original-workplace-word", "根据工作场所分清两种 worker 称呼", "43-3", "W", "甲地/乙地/work/plant", "I work ~in a factory~.", "I work ~on a farm~.", "Factory worker", "Farm worker", "worker 前面的场所词可以限制具体岗位。"],
    ["english.beijing-five-lower-answer-why-with-a-job-goal-or-a-role-model", "用英语谈理想职业时说清想做的事或想学习的榜样", "43-4", "W", "我的愿望/我的榜样/book/people", "I hope to ~write stories~.", "I admire my ~teacher~.", "Writer", "Teacher", "想做的工作和敬佩的人可以不同。"],
    ["english.jieli5a-jobs-present-a-future-role-as-one-option-supported-by-an-interest", "根据明确的兴趣举出一项可尝试的岗位方向", "43-5", "W", "Bo/May/plant/lens", "I love ~growing plants~.", "I love ~taking photos~.", "Gardener", "Photographer", "由兴趣提出可尝试的方向，不能当作唯一选择。"],
    ["english.jieli5a-jobs-use-a-workplace-and-a-job-title-in-the-correct-answer-slots", "给职业与工作地点的英文空格分别填合适内容", "43-6", "W", "工作名称/工作地点/work/meal", "My ~job~ is baking bread.", "I work ~at a bakery~.", "Baker", "Bakery", "baker 指人，bakery 指场所。"],
    ["english.jieli5a-jobs-verify-a-job-display-by-name-when-two-people-have-the-same-job", "同职业者一起出现时按人名核对实际工作", "43-7", "W", "Jo/Lee/people/book", "Jo teaches ~art~.", "Lee teaches ~maths~.", "Art teacher", "Maths teacher", "同为教师，需要用姓名和具体课程配对。"],
    ["english.fj6b-home-p38", "用工作内容验证职业猜测", "43-8", "W", "诊所/图书馆/animal/book", "I ~care for sick animals~.", "I ~lend books~.", "Vet", "Librarian", "职业推断要由具体服务支持。"],
    ["english.fj6b-home-p40", "把家庭成员与各自职业配对", "43-9", "W", "Mother/Father/map/meal", "Mum ~guides visitors~.", "Dad ~cooks meals~.", "Guide", "Cook", "分别读出家庭成员的工作动作再贴标签。"],
    ["english.fj6b-home-p64", "用职业名回答工作问题", "43-10", "W", "Kim 的工作/Sam 的工作/book/plant", "Kim ~writes novels~.", "Sam ~grows corn~.", "Writer", "Farmer", "用职业名回答工作问题，别只抄动作。"],
    ["english.fj6b-job-p41", "把劳动者和劳动成果相连", "43-11", "W", "农民/木工/plant/work", "I grow ~wheat~.", "I make ~tables~.", "Wheat", "Tables", "对应的是各自劳动得到的成果。"],
    ["english.fj6b-why-p43", "从爱好读到职业选择", "43-12", "W", "Ari/Sol/meal/sport", "I want to ~bake for others~.", "I want to ~coach a team~.", "Baker", "Coach", "从愿意长期做的活动走向职业选择。"],
    ["english.fj6b-why-p47", "给职业愿望补上个人理由", "43-13", "W", "护士愿望/教师愿望/people/book", "I like to ~care for people~.", "I enjoy ~explaining ideas~.", "Give care", "Explain ideas", "为愿望选能说明喜欢这份工作的理由。"],
    ["english.fj6b-wish-p44", "在职业词卡中选出理想工作", "43-14", "W", "Kai/Nia/map/plant", "Kai wants to ~fly planes~.", "Nia hopes to ~grow roses~.", "Pilot", "Gardener", "wants to 和 hopes to 都提示理想工作。"],
    ["english.jieli6a-complete-an-english-job-plan-with-a-shift-and-duties", "在英语职业短文中补齐工作时段和两项计划任务", "43-15", "W", "上午/下午/clock/work", "At ~nine~ I'll sort mail.", "At ~two this afternoon~ I'll deliver it.", "Sort mail", "Deliver mail", "把两个时段和两项计划分别写回值班表。"],
    ["english.jieli6a-identify-the-contribution-behind-each-job-in-a-caption", "给英语职业组图补写各自贡献，避免按职位高低评价", "43-16", "W", "作者/编辑/book/lens", "I ~write the draft~.", "I ~check the draft~.", "Write", "Review", "区分两种贡献，不能以岗位高低代替具体行动。"],
    ["english.jieli6a-support-a-dream-job-with-one-matching-skill", "用一句贴合工作的英语能力说明支持职业愿望", "43-17", "W", "导游/插画师/map/book", "I can ~explain routes~.", "I can ~draw scenes~.", "Route talks", "Drawing", "用贴合职业的具体能力支持愿望。"],
    ["english.yilin-6l-career-why", "用职业与想做的事解释人物理想", "43-18", "W", "Jo 的理想/Lee 的理想/animal/road", "Jo hopes to ~help pets~.", "Lee wants to ~drive buses~.", "Vet", "Bus driver", "用想做的事解释职业理想，暂时不当成现职。"],
    ["english.she54-seven-upper-distinct-jobs-contributions", "从英文职业描述中找出提供的具体服务", "43-19", "W", "图书室/咨询台/book/map", "We ~find books~ for pupils.", "We ~give directions~.", "Find books", "Give directions", "向谁提供什么服务是工作说明的关键信息。"],
    ["english.kepu8-lower-link-digital-tools-to-work-needs", "在英语职业项目中把线上活动和工作需要对应起来", "43-20", "W", "远程开会/分享设计/chat/screen", "We need to ~talk live~.", "We need to ~show the plan~.", "Video call", "Share a file", "分别按即时交流和传递作品两种用途选活动。"],
    ["english.sflep-eight-upper-job-character-and-worker-qualities", "写英语职业说明时把工作的特点和任职者的品质分开", "43-21", "W", "工作特点/个人品质/clock/people", "The work ~starts early~.", "Lee ~checks every detail~.", "Early hours", "Careful", "开工时间属于岗位安排，认真细致用人的行为来说明。"],
    ["english.she-eight-lower-distinct-art-course", "用英语课程介绍匹配学习目标和艺术工作者称谓", "43-22", "W", "绘画课/舞蹈课/book/sport", "Learn to ~paint portraits~.", "Learn to ~perform a dance~.", "Painter", "Dancer", "根据课程学习目标选择相应的从业者名称。"],
    ["english.turn-an-english-career-interest-and-barrier-into-a-first-trial", "从英语职业短文找兴趣、顾虑和可做的一次尝试", "43-23", "W", "感兴趣/可以试做/screen/chat", "I like ~news~ but feel shy.", "I'll ~interview one friend~ first.", "News", "One interview", "保留顾虑，用一次小采访作为试做。"],
    ["english.fltrp-wusi-nine-distinct-jobs-output", "根据英文作品或成果线索修正职业称谓", "43-24", "W", "作品甲/作品乙/lens/book", "Here are my ~photographs~.", "These are my ~poems~.", "Photographer", "Poet", "先看实际作品类型，再修正猜测。"],
    ["english.fltrp-wusi-nine-distinct-polar-roles", "在英文极地科考阅读中核对不同岗位对长期工作的支持", "43-25", "W", "极地岗位甲/极地岗位乙/meal/screen", "I ~prepare meals~ at the station.", "I ~keep radios working~.", "Cook", "Technician", "长期驻站离不开饮食和通信等不同工作支持。"],
    ["english.fltrp-wusi-nine-distinct-tools-to-job", "根据英文职业复习图辨认工具与工作任务的联系", "43-26", "W", "工具一/工具二/lens/map", "I use a camera ~to record birds~.", "I use maps ~to guide people~.", "Take photos", "Guide visitors", "把工具放回工作任务，不能单凭持有物品认定职业。"],
    ["english.sh9-leisure-match-a-studio-role-to-the-evidence-in-a-production-note", "按演播现场的实际动作辨认英语制作岗位", "43-27", "W", "机位/剪辑台/screen/work", "I ~film~ the presenter.", "I ~join~ the shots.", "Camera operator", "Editor", "一个岗位负责采集画面，另一个岗位组合镜头。"],
    ["english.shanghai-wusi-nine-upper-distinct-poster", "为英文职业海报挑选能够说明工作价值的实例", "43-28", "W", "邮递服务/图书服务/work/book", "A letter ~reached its reader~.", "A child ~found a story~.", "Mail arrived", "Book found", "用受益者得到的具体结果说明工作价值。"],
    ["english.shanghai-wusi-nine-upper-distinct-why-work", "用英文工作场景说明不同的人为什么工作", "43-29", "W", "Pat 的理由/Mo 的理由/people/meal", "Pat works ~to help others~.", "Mo works ~to earn a living~.", "Help others", "Earn money", "本例依据两人的原话，工作动机可以有多种。"],
    ["english.yilin-nine-upper-distinct-quality-to-consequence", "用英文职业描述中的后果解释工作要求", "43-30", "W", "地址写错/镜头不稳/work/screen", "The parcel ~went to the wrong house~.", "The picture ~shook~.", "Check addresses", "Steady camera", "由可能造成的后果反推工作要求。"]
  ].forEach(install);
  [
    ["english.gist-evidence-across-sentences", "从多句共同信息选择英文主旨", "44-0", "H", "日常行动", "We ~walk~ to school.", "We ~cycle~ home.", "Travelling without a car", "Our walk to school", "标题要兼顾去学校和回家两种交通方式。"],
    ["english.match-an-eating-texts-main-idea-with-the-paragraph-evidence", "读英文短文时配对分段主旨和直接细节", "44-1", "H", "种植段落", "Leave ~space~ between seeds.", "Keep each row ~straight~.", "Planning seed rows", "Harvest day", "种子间隔和行的方向共同说明如何规划种植排列。"],
    ["english.sh9-ideas-match-an-english-subheading-to-a-group-creativity-paragraph", "用段落中心策略配对英语创造力文章小标题", "44-2", "H", "创意活动", "Try a ~new angle~.", "Imagine a ~different ending~.", "Thinking in new ways", "One story ending", "两个例子共同说明怎样改变思考角度。"],
    ["english.hometown-paragraph-align-overview-and-details", "围绕家乡介绍的主句选出一致的地点和体验细节", "44-3", "H", "家乡", "The ~river~ runs past our school.", "We ~row~ there on Sundays.", "Life by our river", "My school building", "there 回指河边，地点和体验都围绕河。"],
    ["english.beijing-six-upper-find-the-right-safety-heading-to-get-help", "用英语安全页小标题查找拒绝与求助信息", "44-4", "H", "同伴提示页", "Say ~no~ to pressure.", "~Ask a trusted adult~ for help.", "Speaking up and getting help", "Keeping a secret", "拒绝和求助均要能从标题中找到。"],
    ["english.beijing-four-lower-sort-festival-poster-notes-by-their-question", "按英语节日海报的小标题分开食物、日期和活动", "44-5", "H", "节日海报", "~On 6 May~ we serve fruit.", "~After lunch~ we play games.", "Festival day programme", "Only the food", "食物、日期和活动都属于当天安排。"],
    ["english.beijing-six-lower-choose-the-source-heading-to-find-an-answer", "在英语科普短文中按问题挑选要读的小标题", "44-6", "H", "动物科普", "The owl has ~large eyes~.", "It can see in ~dim light~.", "How do owls see at night?", "What do owls eat?", "选能用眼睛和微光两条信息回答的问题。"],
    ["english.beijing-six-lower-link-different-ending-words-to-one-repeated-call", "从英语歌谣的反复倡议归纳两种行动的共同目标", "44-7", "H", "校园倡议", "~Reuse~ a clean bag.", "~Mend~ an old toy.", "Making things last", "Buying more bags", "重复利用和维修都能延长物品的使用时间。"],
    ["english.fltrp-wusi-six-lower-distinct-camp-headings", "为英文周末营地折页中的生活安排匹配问题标题", "44-8", "H", "周末营地", "We ~sleep~ in tents.", "~Breakfast~ is in the hall.", "How do we live at camp?", "Where is the bus stop?", "住宿和早餐共同构成营地生活安排。"],
    ["english.she54-six-upper-distinct-travel-post-theme", "根据英语旅行帖中的多项活动概括旅行主题", "44-9", "H", "旅行帖", "We ~climbed~ a hill.", "We ~walked~ by a lake.", "Exploring outdoors", "Just one climb", "在户外探索能涵盖登山和湖边散步。"],
    ["english.fltrp-seven-upper-distinct-broadcast-topic", "从英语节目开场的提问确定要讨论的问题", "44-10", "H", "节目开场", "Why do ~birds move~ each year?", "How do they ~find their way~?", "Bird journeys", "Bird colours", "两条开场问题都在追问鸟类迁移。"],
    ["english.fltrp-wusi-seven-lower-distinct-heading-scope", "按手机用户的目的为英语段落选择小标题", "44-11", "H", "手机指南", "Turn down the ~brightness~.", "Close ~unused apps~.", "Saving phone power", "Taking good photos", "两条建议都服务于节电目标。"],
    ["english.fltrp-wusi-seven-lower-distinct-listicle-future", "把英文未来烹饪设想写成有小标题与解释的清单短文", "44-12", "H", "未来厨房", "A timer could ~watch the soup~.", "A robot might ~mix the dough~.", "New kitchen helpers", "Cooking in the past", "两条例子都用设想语气介绍未来工具。"],
    ["english.she54-seven-upper-distinct-job-topic-sentence", "给英文职业介绍写能统领细节的主题句", "44-13", "H", "职业介绍", "A guide ~plans the route~.", "A guide ~explains each stop~.", "What a guide does", "Buying a map", "职业说明需要包括行前计划和现场讲解。"],
    ["english.she54-seven-upper-distinct-support-table", "按说明小标题分类细节并另列使用利弊", "44-14", "H", "工具说明", "A map ~helps us find places~.", "An old map ~can mislead~ us.", "Uses and limits of maps", "Maps never fail", "把好处和局限都放进概括，避免绝对判断。"],
    ["english.yilin-seven-lower-distinct-paragraph-match", "为英语工艺文章段落匹配能涵盖细节的小标题", "44-15", "H", "手工艺", "~Fold~ the square twice.", "~Open~ it to reveal a pattern.", "Making a paper pattern", "Buying square paper", "折叠和展开形成一项完整的制作活动。"],
    ["english.fltrp-eight-lower-distinct-seasonal-idea", "从英语节气短文概括生活作用与文化意义", "44-16", "H", "节气短文", "It helped farmers ~plan their work~.", "Today people also ~share stories~.", "Farm life and tradition", "Only a weather report", "生活安排和文化传承是两个不同方面。"],
    ["english.fltrp-wusi-eight-upper-distinct-headline-function", "为英文智能服装段落选择概括功能的小标题", "44-17", "H", "智能衣物", "The coat ~changes colour~.", "It ~lights up~ in the dark.", "What this coat can do", "Choosing a size", "概括衣服的两项功能，尺码没有提到。"],
    ["english.sflep-eight-upper-distinguish-podcast-focus-from-an-opening-hook", "从英语播客的开场话题和后续例子听出本期重点", "44-18", "H", "播客", "Today we explore ~city sounds~.", "Listen to the ~buses and bells~.", "Sounds in a city", "A guide to buses", "开场确定声音主题，后面的车声与钟声都是例子。"],
    ["english.sh8-wildlife-edit-a-blog-by-finding-the-information-under-the-heading-a-reader-will-use", "按英文读者问题检查博客小标题和图注的位置", "44-19", "H", "图文博客", "How can I ~reach the tower~?", "The photo ~shows the bus stop~.", "Getting to the tower", "A history of towers", "图注服务于读者的到达问题，应放在交通说明附近。"],
    ["english.sort-english-brochure-notes-under-cause-sign-or-action-headings", "按英文小标题分放原因、表现和行动", "44-20", "H", "环保提示", "~Heavy rain~ flooded the path.", "Now ~use the upper path~.", "What happened and what to do", "Today's lunch", "第一句含原因和表现，第二句给出行动。"],
    ["english.yilin-eight-lower-paragraph-job", "为英文志愿报道配段落主旨并改正错误细节", "44-21", "H", "志愿报道", "~Three pupils~ sorted books.", "They ~helped readers~ find them.", "Three pupils help readers", "Thirty pupils sell books", "同时核对人数、行动和服务对象，标题不能自行改数字。"],
    ["english.yilin-eight-upper-distinct-biography-outline", "用英文段意表把人物经历和贡献分层概括", "44-22", "H", "人物经历", "She ~studied design~ at school.", "She later ~made a town map~.", "From study to public service", "Her first lesson only", "先交代学习经历，再说后来完成的贡献。"],
    ["english.yilin-eight-upper-distinct-event-captions", "用英语图片说明和段落大意还原亲历事件的顺序", "44-23", "H", "游览图注", "~First~ we crossed a stream.", "~Then~ we reached a hill.", "From stream to hill", "From hill to stream", "读时间信号，把标题中的地点顺序对回图注。"],
    ["english.change-topic-clues", "从前后两种生活场景归纳英语主题词", "44-24", "H", "今昔生活", "We ~wrote letters~ years ago.", "We ~send messages~ now.", "How we stay in touch", "Letters only", "前后两种场景都在说如何联系。"],
    ["english.fltrp-nine-upper-distinct-youth-thread", "用英语青年寄语中的共同对象核对主旨", "44-25", "H", "青年寄语", "~Young people~, keep asking.", "~Young people~, share your ideas.", "Advice for young people", "Instructions for drivers", "反复出现的受众是核对标题的直接线索。"],
    ["english.fltrp-wusi-nine-distinct-advice-heading", "给英文建议短文的两个小标题各配一个行动例证", "44-26", "H", "学习建议", "~Prepare~ by listing questions.", "~Review~ by checking your notes.", "Before and after a lesson", "Only taking notes", "列问题属于准备，检查笔记属于复习。"],
    ["english.pep-nine-upper-distinct-heading-scope", "给英文体育说明段选择覆盖整段的小标题", "44-27", "H", "运动说明", "~Warm up~ before the game.", "~Cool down~ afterwards.", "Before and after the game", "The final score", "两个动作分处比赛前后，材料没有比分。"],
    ["english.she54-nine-lower-guidebook-cover", "按英语指南的共同主题选择页名与封面标题", "44-28", "H", "校园指南", "A page shows ~library hours~.", "Another lists ~club rooms~.", "A guide to our school", "The library timetable", "封面标题需要涵盖两个内页的共同主题。"],
    ["english.yilin-nine-upper-distinct-two-lives-theme", "用两段英文人物经历共同支持一个中心句", "44-29", "H", "人物故事", "Jo ~asked a friend~ for help.", "Lee ~learned from a partner~.", "Learning with others", "Working alone", "两次经历的人物虽不同，都借助了伙伴的帮助。"]
  ].forEach(install);
  [
    ["english.good-read-contrast-a-characters-spoken-claim-with-the-stage-direction", "把英语剧本中的口头承诺与舞台动作相互核对", "45-0", "pass", "Jo/Ben/履行约定了吗", "Jo: I'll give you ~the note~.", "[Ben ~takes the note~.]", "Promise kept.", "No note passed.", "第一句是口头承诺，第二处用接过纸条的动作核实。"],
    ["english.drama-track-audience-knowledge-and-character-knowledge", "按英语戏剧的场景分清观众和各角色知道什么", "45-1", "still", "Amy/Sam/谁知道盒子空了", "[Amy ~shows us~ an empty box.]", "Sam: ~What's inside~?", "Amy and the audience.", "Everyone in the play.", "观众看到了展示动作，Sam 的问话仍然保留疑问。"],
    ["english.read-short-play-speaker-stage-directions-and-cue", "从英语短剧片段分清角色台词、动作提示和接话信号", "45-2", "meet", "Lee/Kim/何时接话", "Lee: ~Your turn~, Kim.", "[Kim ~steps up~.] Kim: Hello!", "After Lee's cue.", "Before Lee begins.", "Your turn 是交接信号，方括号标出走位。"],
    ["english.fltrp4-switch-between-all-and-solo-lines", "在英文短剧中分清 All 齐说的台词和个人台词", "45-3", "both", "May/Ray/谁说最后一句", "May: Ready?", "~All~: We are ready!", "May and Ray.", "May alone.", "All 表示在场者一起说，不只是上一位。"],
    ["english.pep-three-lower-reading-silent-message", "给无声的关心动作配英语旁白", "45-4", "meet", "Bo/Jo/为动作配旁白", "Bo: I'm ~cold~.", "[Jo ~steps closer~ with a coat.]", "Jo brings Bo a coat.", "Jo takes Bo's coat away.", "旁白要与递来外套表示关心的动作一致。"],
    ["english.fltrp4-track-numbered-speakers-across-lines", "按英文短剧角色名后的编号找全同一角色的台词", "45-5", "solo", "Fox 1/Fox 2/按编号追踪角色", "~Fox 1~: A path!", "~Fox 1~: Follow me.", "Both lines are Fox 1's.", "Fox 2 speaks last.", "同类角色要连同编号一起读，不能按出场顺序猜。"],
    ["english.beijing-six-lower-turn-a-narrated-order-into-a-stage-line", "把英语旁白里的命令改成剧中人的台词", "45-6", "still", "Narrator/Mo/哪句能直接说出口", "Mo ~told Jo to wait~.", "Mo: ~Please wait~, Jo.", "Please wait, Jo.", "Mo told Jo to wait.", "把旁白中的转述变成对剧中人发出的请求。"],
    ["english.event-host-give-cue-and-hand-over-clearly", "用英语给活动出场提示并清楚交接给下一位", "45-7", "meet", "Pat/Lee/主持人交给谁", "Pat: ~Over to Lee~.", "[Lee ~steps forward~.]", "Lee goes next.", "Pat starts again.", "交接语点名下一位，与走到台前的提示一致。"],
    ["english.pep-six-upper-original-narrator-or-role", "根据剧本标记分清旁白与角色台词", "45-8", "still", "Narrator/Kit/谁说故事背景", "~Narrator~: It was winter.", "Kit: I need a scarf.", "Narrator", "Kit", "角色标记先于台词，背景说明属于旁白。"],
    ["english.pep-six-upper-original-reply-in-play", "用上一句台词判断角色如何接话", "45-9", "meet", "Sam/May/上一句要求什么", "Sam: ~Come here~, please.", "May: ~Here I am~.", "May comes closer.", "May walks away.", "上一句的请求提示下一位怎样回应。"],
    ["english.she54-six-lower-distinct-stage-memory", "区分英文剧本里当下的对白、回忆和舞台动作", "45-10", "still", "Bo/Tim/区分回忆与现时", "Bo: I ~used to~ live here.", "[Tim ~points~ at the door.]", "Tim points now.", "Bo moved in today.", "过去的生活来自台词，当前动作由舞台提示给出。"],
    ["english.she54-six-upper-distinct-drama-shift", "从英语戏剧中的台词与动作提示判断角色态度的变化", "45-11", "first", "Tia/Leo/态度怎样变化", "Tia: I ~won't~ join.", "[Tia ~joins~ Leo on stage.]", "Tia changes her mind.", "Tia stays away.", "把拒绝参加的台词同后来靠近同伴的动作比较。"],
    ["english.yilin-6l-costume-scene", "分辨短剧里的服装台词和表演提示", "45-12", "solo", "Lee/Jan/需要表演的动作", "Lee: I ~love this hat~.", "[Lee ~puts it on~.]", "Put on the hat.", "Say the words in brackets.", "括号内写演员做什么，不必把提示读出来。"],
    ["english.fltrp-eight-lower-distinct-plot-fields", "把英语剧本的场景信息与推动情节的动作分栏", "45-13", "pass", "Sue/Mia/推动情节的动作", "[A room ~at night~.]", "[Mia ~receives a letter~.]", "Receiving a letter.", "The time of day.", "场景说明给出时间地点，收到信才改变了局面。"],
    ["english.fltrp-eight-lower-distinct-stage-evidence", "根据英语剧本舞台提示推断人物进入场景时的状态", "45-14", "meet", "Ann/Jo/Jo 进场时的状态", "Ann: You're late.", "[Jo enters ~out of breath~.]", "Jo is breathless.", "Jo is asleep.", "从动作提示中的状态短语读取到场时的样子。"],
    ["english.sh8-learn-by-doing-turn-a-fairy-tale-thought-into-a-stage-cue-and-a-spoken-line", "把童话内心活动改成分得清台词和动作提示的剧本", "45-15", "solo", "Pip/Ned/内心想法怎样演", "Pip ~wonders~ if Ned is near.", "[Listens.] Pip: ~Is that Ned~?", "Listen, then speak.", "Read the stage direction.", "先用动作表现探听，再让角色说出心中疑问。"],
    ["english.she-eight-lower-distinct-character-evidence", "把英语小说里的台词和行动合起来评价朋友的性格", "45-16", "meet", "Li/Mo/哪一处支持友善", "Li: My bag is heavy.", "Mo: ~I'll help~. [Moves closer.]", "Mo offers to help.", "Mo refuses help.", "台词和靠近同伴的动作可以共同支持判断。"],
    ["english.she-eight-lower-distinct-drama-scene", "用英语剧本的场景提示和角色名辨认转场前后的提议", "45-17", "still", "Jo/Lee/第二场是谁提议", "~At home~. Jo: Let's draw.", "~In class~. Lee: Let's act.", "Lee suggests acting.", "Jo suggests acting.", "按地点、人物和动词一起定位转场后的提议。"],
    ["english.she54-eight-upper-distinct-conditional-promise", "读英语剧本时分清附条件的承诺与舞台上已发生的动作", "45-18", "pass", "Pat/Lee/已经发生了什么", "Pat: ~If it rains~, I'll stay.", "[Lee ~takes Pat's note~.]", "Lee takes a note.", "Pat has stayed in the rain.", "条件承诺未必已经兑现，实际交接有动作提示。"],
    ["english.yilin-eight-upper-distinct-campaign-script", "给英文环保音频的角色台词安排问题、行动与号召", "45-19", "both", "Ari/Bea/最后的共同号召", "Ari: Too much litter. ~Pick it up~!", "All: ~Join us~!", "Join the clean-up.", "Leave the litter.", "从问题到行动，再找 All 引出的共同号召。"],
    ["english.bnu-nine-upper-infer-a-tactic-from-a-play-aside", "用英文剧本中的意图提示解释角色为什么故意激将", "45-20", "still", "Mo/Jan/故意激将的目的", "[Mo wants Jan ~to try~.]", "Jan: I'll ~show you~ I can!", "To make Jan try.", "To stop Jan trying.", "从意图提示和对方回应核对激将的目的。"],
    ["english.bnu-nine-upper-preserve-a-discovery-across-scene-cuts", "改编英语短剧时在分场之间保留发现关键线索的时刻", "45-21", "still", "Mia/Leo/何时发现钥匙", "~Scene one~. Mia: It's gone.", "~Scene two~. Leo: I ~found it~!", "In scene two.", "Before scene one.", "丢失和找到处在不同的场次。"],
    ["english.fltrp-nine-upper-distinct-hero-script", "用英文短片旁白把本地人物的行动与受益者接起来", "45-22", "meet", "Ava/Kit/谁从行动中受益", "Ava ~built a ramp~.", "Kit: Now ~I can enter~.", "Kit can enter.", "Kit built the ramp.", "旁白说明行动者，台词指出受益者和变化。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-concealed", "对照英文戏剧的借口和舞台提示判断观众知道什么", "45-23", "still", "Kim/Lee/观众知道什么", "Kim: My hands are ~empty~.", "[Lee ~sees a key~ in Kim's hand.]", "Kim holds a key.", "Kim has nothing.", "舞台提示补充的信息能让观众识别人物的借口。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-invitation", "依据英文戏剧动作辨认收到请柬时的意外反应", "45-24", "pass", "Tao/May/哪种反应表示意外", "Tao: An invitation for you.", "[May ~gasps~ and takes it.]", "A sudden gasp.", "An ordinary wave.", "接到请柬时的倒吸一口气提供反应线索。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-loss", "借英文戏剧场景切换追踪物品最后出现的位置", "45-25", "pass", "Jo/Max/信最后在哪里", "At the gate, ~Jo holds~ a letter.", "At the bus, ~Max takes~ it.", "With Max at the bus.", "With Jo at the gate.", "按场次更新物品的位置和持有人。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-promise", "把英文戏剧角色的承诺和后来可能违反承诺的行为配对", "45-26", "pass", "Sue/Kim/检查是否违背承诺", "Sue: I'll ~keep this note~.", "[Sue ~hands it to Kim~.]", "Sue gives it away.", "Sue keeps it in her bag.", "交接动作和原本要自己保留的承诺出现出入。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-reward", "用英文戏剧中的独白解释角色为何改变决定", "45-27", "solo", "Lee/May/独白中改主意的原因", "Lee: I was going to leave.", "Lee: ~May needs me~. I'll stay.", "To help May.", "To catch a bus.", "独白先说明原计划，再交代留下的原因。"],
    ["english.track-a-stage-prop-by-its-actual-handover", "按英语剧本的舞台提示追踪道具从谁手里交到谁手里", "45-28", "pass", "Aki/Ben/道具交到谁手中", "[Aki ~holds~ a card.]", "[Ben ~takes it~ from Aki.]", "Ben has the card.", "Aki still has the card.", "追踪 takes 和 from 两边的人物，更新持有人。"]
  ].forEach(install);
  [
    ["english.cross-check-person-action-and-time-in-two-english-sources", "用两份英语人物资料核对身份、行动和时间", "46-0", "2", "给作家补上获奖年份", "Jo Lee is a ~writer~.", "Jo Lee ~won in 2021~.", "Writer, 2021", "Painter, 2021", "人物卡给身份，事件卡给行动和年份。"],
    ["english.sh9-appendix-test-a-focused-search-term-against-two-result-lists", "按英语查找目的比较关键词与两份模拟结果", "46-1", "1", "查询公园周日开门时刻", "Park ~history~. Built in 1980.", "Park hours · ~Sun 9 am~.", "Nine on Sunday", "1980", "把地点、日期和开放时间一起作为关键词。"],
    ["english.beijing-three-lower-limit-a-lunch-comparison-to-two-families", "对照两份英文午餐介绍时把差别说到具体家庭", "46-2", "2", "比较两家的午餐", "The ~Wu family~ has rice.", "The ~Li family~ has noodles.", "Wu rice, Li noodles", "Everyone eats rice", "材料各写一家，不能推出所有人的午餐。"],
    ["english.compare-place-descriptions-by-the-same-feature", "用同一字段比较两份英语城市介绍", "46-3", "2", "比较两个城市的桥数", "~Town A~ has two bridges.", "~Town B~ has five bridges.", "B has three more", "A has three more", "用同一字段相减，再核对比较方向。"],
    ["english.sflep-seven-lower-show-sportsmanship-in-a-report-through-verbs-and-a-quote", "在英文赛场短讯里让动作和当事人原话相互印证", "46-4", "2", "动作是否与采访吻合", "Kim ~passed the ball~ to Pat.", "Kim: I wanted to ~help Pat score~.", "They fit.", "Kim left the game.", "短讯给动作，采访给本人解释，二者可以相互核对。"],
    ["english.compare-two-morning-timetables", "对照两份英语晨间作息表找异同", "46-5", "2", "找出相同的晨间安排", "~Jo~ eats at seven, runs at eight.", "~Ben~ eats at seven, reads at eight.", "Breakfast at seven", "Both run at eight", "比较同一时间和动作，八点的活动有差别。"],
    ["english.yilin-eight-upper-distinct-shared-pressure", "对照两篇英文野生动物材料寻找共有和特有的困难", "46-6", "2", "判断两种动物的共同困难", "Owls lose ~trees~ and nesting holes.", "Bats lose ~trees~ and caves.", "Loss of trees", "Loss of caves", "两份都提到树木减少，洞穴只在第二份出现。"],
    ["english.share-complementary-english-clues-to-finish-a-joint-task", "合用伙伴手中不同的英语线索完成共同任务", "46-7", "2", "约定集合时地", "My card says ~at noon~.", "Your card says ~at the gate~.", "Noon at the gate", "Noon at the lake", "两人各有一部分信息，合起来才能完成任务。"],
    ["english.shopping-check-order-to-receipt-lines", "对照英语订单和收据找出错误条目并说明", "46-8", "2", "核对订单与收据上的杯数", "Order · ~two cups~ and one plate.", "Receipt · ~three cups~ and one plate.", "One extra cup", "One extra plate", "盘数相符，收据比订单多记了一个杯子。"],
    ["english.choose-an-english-travel-source-that-answers-the-current-question", "按英语旅行问题选择适用而且及时的资料", "46-9", "1", "找今年更新的列车时刻", "~Last year's~ leaflet says 10 am.", "~This year's~ timetable says 9 am.", "This year, 9 am", "This year, 10 am", "本题要查今年的信息，先选日期适用的资料。"],
    ["english.jieli5a-rev2-ask-for-an-evidence-check-when-a-story-has-opposing-claims", "为故事中的两种说法选择可判定的补充证据", "46-10", "0", "确定谁先过线", "Finish photo · ~Ray in front~.", "Ari has ~green shoes~.", "Ray came first", "Ari came first", "终点照片能核对谁先过线，鞋色不能。"],
    ["english.jieli5a-subject-read-two-valid-addition-statements-before-judging-the-story-claim", "对比两条数学句证据再判断故事人物的疑问", "46-11", "2", "两个人能否用不同算式得到十二", "Jo says ~six plus six~.", "Kim says ~three times four~.", "Both get twelve", "Only Jo does", "先分别算出结果，再回答两种表达能否相同。"],
    ["english.pep-five-upper-original-letters-compare", "对照两封来信找出谁提到了家务", "46-12", "0", "给提到家务的信件贴标签", "~Amy~ wrote, \"I wash dishes.\"", "Lee wrote, \"I read a book.\"", "Amy's letter", "Lee's letter", "给肯定证据贴签，直接使用提到洗碗的那封信。"],
    ["english.beijing-six-lower-map-a-day-on-a-poster-to-a-weekday", "对照英语宣传卡的日期和班级月历写活动日", "46-13", "2", "合并活动名称和星期", "Science fair · ~12 May~.", "Class calendar · ~12 May, Fri~.", "Fair on Friday", "Fair on Monday", "日期是两份材料的相同字段，借此把活动和星期接起来。"],
    ["english.build-a-park-card-from-dated-news-and-observed-evidence", "用有日期的英语公告和观察证据制作自然场所卡", "46-14", "2", "核对开放日和观察日", "~5 May~ · South path now open.", "~6 May~ · I saw ducks there.", "Open 5, seen 6", "Open 6, seen 5", "公告说明开放，次日才记录亲见的鸭子。地点卡保留两个日期。"],
    ["english.fltrp-wusi-seven-lower-distinct-search-recipe", "为英文食谱项目选择能核对菜名、配料与做法的资料", "46-15", "1", "查菜名、原料和做法", "Review · \"I ~loved~ the salad.\"", "~Pear salad~ · pears, nuts. Mix.", "Pear salad. Mix.", "Only a review", "食谱列出菜名、材料和动作，评论只表达喜好。"],
    ["english.yilin-seven-upper-distinct-budget-compare", "比较两份英文预算图时分清比例和实际数额", "46-16", "2", "比较买书的实际金额", "A · books ~25% of 80 yuan~.", "B · books ~20% of 120 yuan~.", "B spends more", "A spends more", "两份预算的总额不同，A 花 20 元，B 花 24 元。"],
    ["english.yilin-seven-upper-distinct-party-review", "检查英语联欢会日程与宣传页是否一致", "46-17", "2", "核查联欢会两份时间表", "Programme · the play at ~two~.", "Poster · the play at ~three~.", "Times differ", "Times match", "同一节目出现两个不同的时间，先标出冲突再查来源。"],
    ["english.yilin-seven-upper-distinct-sport-research", "给英文运动项目小调查选择能核实比赛经历的资料", "46-18", "1", "确认谁参加过比赛", "Pat ~plans~ to enter a race.", "Result sheet · ~Jo finished~ fifth.", "Jo took part", "Pat won", "已记录的完赛名次可以证明参加过，计划只说明意愿。"],
    ["english.compare-spending-reasons-and-what-each-plan-delays", "从两份英语收支记录比较理财取舍及影响", "46-19", "2", "谁将更多钱留下", "A got 20 yuan and ~spent 17~.", "B got 20 yuan and ~spent 12~.", "B kept more", "A kept more", "相同收入下比较支出，再算出结余分别为 3 元和 8 元。"],
    ["english.sh8-space-use-a-biography-quotation-to-support-commitment-without-dating-an-award-from-it", "按用途选英语人物引语并保留事件的独立日期来源", "46-20", "2", "保留原话和活动日期", "Lee: \"~It was hard~.\"", "Race log · Lee finished on ~9 May~.", "Hard, May 9", "Easy, May 9", "引语提供本人感受，日期需要回查独立记录。"],
    ["english.she-eight-lower-distinct-leaflet-news", "给英语主题折页选取可核对出处的同类新闻实例", "46-21", "2", "两则报道是否同属图书服务", "~Town News~ · free books in June.", "~School Post~ · book bus in May.", "Both about books", "Both in June", "保留各自出处，分清共同主题和并不相同的时间。"],
    ["english.adapt-two-environmental-texts-to-a-local-condition", "联系两份环保英语材料，为本地条件选择并调整做法", "46-22", "2", "把节水办法调整到当地", "Reuse collected ~rainwater~.", "Here we have ~little rain~.", "Adapt the idea", "Rain is plentiful", "做法有供水前提，本地降雨有限，不能直接照搬。"],
    ["english.bnu-nine-upper-trace-repeated-reports-to-one-source", "沿英语资料注明的出处判断两篇报道能否互相印证", "46-23", "2", "两份报道能否算两处独立来源", "News A ~quotes the school~.", "News B ~quotes News A~.", "One source chain", "Two witnesses", "第二篇转引第一篇，追溯到的是同一来源。"],
    ["english.compare-building-proposals-by-use-and-site-constraints", "按用途和场地条件比较两份英语建筑方案", "46-24", "2", "给窄场地选建筑方案", "Site width · ~six metres~.", "Plan A · ~five~. Plan B · ~eight~.", "A fits the width", "B fits the width", "在同一单位下核对宽度。仅凭宽度不能评价其他条件。"],
    ["english.compare-recollections-extract-shared-facts-and-check-disagreement", "比较不同英语回忆时找共同事实和可核实的分歧", "46-25", "2", "两个回忆同意哪一部分", "I saw a ~boat~ on Monday.", "I saw a ~boat~ on Tuesday.", "Both saw a boat", "Both say Monday", "共同事实是看到船，日期还需独立核对。"],
    ["english.explain-what-an-interactive-history-display-models-and-documents", "说明历史互动展示的史料来源与再现办法", "46-26", "2", "说明场景的材料和再现办法", "Source · a ~dated photograph~.", "Display · a ~paper model~.", "Model from photo", "Original building", "出处和再现方式分栏，模型并非历史建筑原物。"],
    ["english.selective-notes-citation-for-biography-or-artifact-report", "为英语传记或器物报告选记可回查的来源信息", "46-27", "0", "保留可回查的器物出处", "Museum ~card 23~ · Blue bowl.", "Someone mentioned ~a bowl~.", "Museum card 23", "No record needed", "机构和编号帮助查回具体记录。"],
    ["english.verify-a-heritage-designation-by-its-list-and-authority", "用英语核对遗产地身份、旅游评选及其来源", "46-28", "2", "区分遗产名录和游客投票", "~Register~ · Site A listed.", "~Travel poll~ · Site B popular.", "A listed, B popular", "B officially listed", "官方名单和游客喜好回答两个问题，不能只看票数。"]
  ].forEach(install);
  [
    ["english.explain-what-a-nature-thought-experiment-can-show", "读懂环保假想叙事提出的问题及其论证边界", "47-0", "E", "假想/问题/范围", "~Imagine~ no rain for a year.", "~How~ would we share water?", "It is ~a story~, not a forecast.", "Dry town", "假想用于提出问题，不能当作真实预测。"],
    ["english.subject-opinion-main-reason-and-example", "区分学科偏好陈述、支持理由与课堂例子", "47-1", "E", "偏好/理由/例子", "I ~love~ science.", "I can ~test my ideas~.", "~Yesterday~ I tested paper boats.", "Favourite subject", "具体的纸船试验为能够检验想法这个理由提供例子。"],
    ["english.fltrp-eight-upper-distinct-curiosity-chain", "在英语论证图表中对齐发明者的疑问和后续发现", "47-2", "E", "疑问/尝试/发现", "~Can~ we make it lighter?", "We ~tried~ a paper frame.", "It ~weighed less~.", "A new frame", "先找问题，再分别记录做了什么和看到了什么。"],
    ["english.jieli5a-subject-separate-a-reported-class-opinion-from-its-timetable", "区分对老师或课堂的评价与课表事实", "47-3", "E", "课表/老师评价/课堂感受", "Class ~starts at eight~.", "Mr Yu is ~patient~.", "I ~enjoy~ the games.", "Music class", "时间能查课表，人物评价和个人感受要标清对象。"],
    ["english.structure-a-short-english-talk-around-a-question-evidence-and-action", "围绕一个问题组织英语短讲的证据和结尾", "47-4", "E", "问题/记录/结论", "~Where~ can we read?", "The hall has ~ten free seats~.", "We ~could use~ the hall.", "Reading space", "空座记录能支持一个可行建议，不能说明只有这一种选择。"],
    ["english.she54-six-lower-distinct-speech-outline", "把英文环保演讲中的事例放回提纲主体", "47-5", "E", "开头/举例/号召", "~How much~ do we throw away?", "~For example~, we reuse bags.", "~Join us~ this week!", "Less waste", "主体用实例支撑办法，结尾邀请听众参与。"],
    ["english.compare-the-criteria-different-story-characters-use-to-judge-one-person", "用英文故事台词辨别不同人物评价同一对象的依据", "47-6", "E", "共同对象/甲的依据/乙的依据", "Both saw ~the old house~.", "Jo liked ~the wide rooms~.", "Bo disliked ~the dark stairs~.", "Two visitors", "评价同一对象的人可能关注不同的细节。"],
    ["english.complete-a-topic-outline-with-three-kinds-of-exercise-benefits", "从英文运动说明中提取开头、分类分论点和结尾", "47-7", "E", "开场/分类/结尾", "~Let's explore~ races.", "~Some~ are short, ~others~ long.", "~Choose~ one and try it.", "School races", "some 和 others 提示分类，前后分别承担引入和收束。"],
    ["english.fltrp-seven-lower-distinct-explorer-comment", "给英语旅行人物的评价匹配传记证据", "47-8", "E", "人物评价/传记事实/评价依据", "Lee was ~determined~.", "She ~tried four times~.", "She ~kept going~ after failure.", "A traveller", "次数属于记录，坚持是从反复行动中概括出的依据。"],
    ["english.fltrp-seven-lower-distinct-reason-tree", "为英文观点图匹配分论点和支撑细节", "47-9", "E", "主张/分论点/细节", "Our park ~needs care~.", "~One problem~ is litter.", "We counted ~six cans~.", "Park survey", "具体数量支持垃圾问题，分论点再支撑总体主张。"],
    ["english.fltrp-wusi-seven-lower-distinct-nomination-reason", "为英语人物推荐信选择能支持获奖理由的事实", "47-10", "E", "推荐/理由/事例", "I ~nominate~ Mo.", "Mo ~helps new pupils~.", "Mo ~showed Jo the library~.", "Award letter", "带新同学参观图书馆是可以核实的具体行动。"],
    ["english.fltrp-wusi-seven-upper-distinct-opinion-reasons", "为英文金钱观短文安排分论点和结论", "47-11", "E", "一方面/另一方面/结论", "~First~, save for later.", "~Also~, meet today's needs.", "~So~ plan for both.", "Money choices", "两个方面共同支撑兼顾当前和未来的结论。"],
    ["english.classify-a-speech-opening-hook-and-identify-the-call-to-action", "在英语演讲里辨认开头方式和行动邀请", "47-12", "E", "提问开头/说明/行动邀请", "~Have you ever~ felt lost?", "A map ~can help~.", "~Come and draw~ one with us.", "A school map", "提问让听众回想经历，末句邀请行动。"],
    ["english.fltrp-eight-lower-distinct-change-draft", "按英语改造自然写作框架分配背景、原理和展望", "47-13", "E", "背景/原理/展望", "The slope ~lost soil~.", "Roots ~help hold~ soil.", "We ~hope to see~ more green.", "Green hills", "区分已经观察到的情况、原理解释和希望发生的变化。"],
    ["english.quote-the-opposing-claim-fairly-and-answer-it-with-matching-evidence", "准确复述对方的一项理由，再用对应证据作答", "47-14", "E", "对方理由/我的证据/回答", "You said it ~costs less~.", "Both tickets ~cost five yuan~.", "The prices ~match today~.", "Ticket debate", "先准确复述对方关心的价格，再用同一天的票价回应。"],
    ["english.score-one-debate-behaviour-from-an-observable-turn-rather-than-side-preference", "按可见的辩论行为记录一项评价证据", "47-15", "E", "评价项目/行为记录/判断", "We checked ~listening~.", "Jo ~repeated Ben's reason~.", "Jo ~showed attention~.", "Debate notes", "评价倾听要记录看得见的复述行为，不能只凭印象。"],
    ["english.sh8-imagine-read-a-story-characters-analogy-without-upgrading-it-to-a-demonstration", "读科幻人物的类比时区分论证用途和实际演示", "47-16", "E", "类比/说明作用/未做的事", "Think of a ~folded map~.", "It ~helps explain~ the idea.", "We ~did not test~ a machine.", "A science fiction talk", "类比帮助理解构想，没有提供实际机器试验的证据。"],
    ["english.sh8-learn-by-doing-edit-a-two-minute-speech-by-assigning-each-example-to-its-claim", "用具体证据给两分钟英语演讲的论点排次序", "47-17", "E", "第一点/第二点/收束", "~First~, we saved ten sheets.", "~Next~, we reused five boxes.", "~Both~ actions cut waste.", "A short speech", "按顺序词放置两条证据，结尾回到共同目的。"],
    ["english.she54-eight-upper-distinct-age-slide", "用英文演讲页中的年龄分组判断概括是否覆盖所有例子", "47-18", "E", "较小组/较大组/共同结论", "~Ages seven to nine~ drew signs.", "~Teens~ wrote notes.", "~Both groups~ made messages.", "Age groups", "只有能同时容纳标志和文字的概括才覆盖两组。"],
    ["english.she54-eight-upper-distinct-opinion-outline", "按英语观点、理由和事例组织未来生活写作提纲", "47-19", "E", "观点/理由/设想实例", "Future homes ~may save energy~.", "Rooms could ~use daylight~.", "~For example~, roofs may open.", "Future homes", "设想中的例子用可能语气，不能登记成已经测得的效果。"],
    ["english.yilin-eight-lower-practice-tour-review", "为英文虚拟参观评价配上具体操作证据", "47-20", "E", "评价/操作/所得信息", "The tour was ~useful~.", "I ~turned~ the model.", "I ~saw the back~.", "Virtual tour", "转动模型看见背面，是支撑评价的具体操作和结果。"],
    ["english.fltrp-wusi-nine-distinct-essay-positions", "分辨英语正反论述中的两方观点和作者结论", "47-21", "E", "正方/反方/作者结论", "Some ~like the speed~.", "Others ~worry about cost~.", "~I would compare~ both.", "A new bus", "分别找支持和担心的理由，再定位作者本人选择。"],
    ["english.fltrp-wusi-nine-distinct-question-opening", "让英文正反观点作文的引题问句统领后面的两面论据", "47-22", "E", "引题/好处/顾虑", "~Should~ we work in groups?", "We ~share ideas~.", "We ~may lose time~.", "Group work", "引题应同时容纳两面观点，不能预先排除顾虑。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-public-sport", "在英文体育介绍中给大众参与观点匹配事例", "47-23", "E", "主张/参与者/活动事例", "Sports ~can include everyone~.", "Our ~whole class~ joined.", "We ~walked together~.", "Sport for all", "全班共同参与的实际活动可以支撑大众参与这一点。"],
    ["english.sflep-nine-upper-separate-a-payment-process-from-its-trade-offs", "把英文支付说明中“怎样运作”和“利弊如何”分到两个并列部分", "47-24", "E", "运作方式/便利/局限", "Users ~tap a card~.", "It ~saves time~.", "Some shops ~do not accept it~.", "Card payment", "先讲怎样操作，再从时间和适用场所讨论利弊。"],
    ["english.sh9-better-me-keep-two-possible-contributors-distinct-in-an-english-explanation", "分辨英文解释里并列的影响因素和作者结论", "47-25", "E", "因素一/因素二/结论", "~Light~ affects the picture.", "~Distance~ matters too.", "~Check both~ before a photo.", "A clear picture", "两项并列因素都影响效果，结论要兼顾二者。"],
    ["english.trace-a-short-written-argument-from-claim-to-evidence", "在英语短议论中找出主张、理由和证据之间的联系", "47-26", "E", "建议/理由/测量记录", "We ~should add~ a bench.", "Some pupils ~need a rest~.", "~Six~ stood for ten minutes.", "A school bench", "最后一条记录为需求提供线索，建议仍可进一步征求意见。"],
    ["english.yilin-nine-upper-distinct-art-argument-scope", "按英文艺术短文的分论点归类例证", "47-27", "E", "颜色/线条/整体感受", "The ~blue~ is deep.", "~Curves~ cross the page.", "The picture ~feels calm~.", "An art note", "把可见的色彩和线条分别记录，最后再说整体感受。"],
    ["english.yilin-nine-upper-distinct-masterpiece-evidence", "用人物行动与结果论证英文短篇里愿望是否实现", "47-28", "E", "愿望/行动/结果", "Ana ~wanted to perform~.", "She ~practised daily~.", "She ~sang on stage~.", "A wish comes true", "练习是行动，真正上台的结果才说明愿望实现。"]
  ].forEach(install);
  [
    ["english.she54-nine-lower-purpose-outcome", "分清英语中的计划目的和实际造成的结果", "48-0", "P", "原计划/实际结果/clock", "I ran ~to catch the bus~.", "But I ~missed it~.", "Catch the bus", "Missed the bus", "目的说明想赶上车，实际结果由转折后的过去式给出。"],
    ["english.match-a-plant-choice-with-a-reason", "用英语把想种的植物和理由连起来", "48-1", "P", "想种什么/选择理由/plant", "I want to grow ~mint~.", "I like its ~fresh smell~.", "Mint", "It smells fresh.", "选择植物和说明理由分别回答 what 和 why。"],
    ["english.jieli5b-review-answer-a-why-question-with-the-characters-stated-reason", "用人物明说的理由回答 why 问题", "48-2", "P", "人物行动/明说的原因/chat", "Jo ~left early~.", "Jo said, \"~My train is due~.\"", "Left early", "A train was due.", "回答原因时优先采用本人直接说明的理由。"],
    ["english.pep-five-upper-original-work-or-play", "看活动目的区分学习任务和休闲", "48-3", "P", "学习任务/休闲目的/book", "I read ~to finish my report~.", "I read ~for fun~ on Sundays.", "Finish a report", "Enjoy a story", "同样的阅读动作可能有不同目的。"],
    ["english.pep5b11-chores2-p7", "用临时变化回答今天为何代做家务", "48-4", "P", "今天代做/临时变化/people", "I'm ~washing up for Dad~.", "He's ~working late today~.", "Wash the dishes", "Dad works late.", "今天的临时安排要有当天的原因支持。"],
    ["english.fj6b-party-p57", "找出送别活动的目的", "48-5", "P", "送别活动/举办目的/people", "We made ~a photo card~.", "We wanted to ~thank our teacher~.", "Make a card", "Thank our teacher", "做卡片是活动，感谢老师是用意。"],
    ["english.fltrp-wusi-six-lower-distinct-animal-deed", "从英文动物事迹中找出人们纪念它的具体原因", "48-6", "P", "纪念方式/纪念原因/animal", "They ~put up a sign~ for the dog.", "It ~found a lost boy~.", "A sign", "The dog found a boy.", "回答为何纪念，应选动物完成的具体行动。"],
    ["english.pep-six-upper-original-message-purpose", "用 to 说明一项太空工作的目的", "48-7", "P", "任务/目的/lens", "We ~sent a camera~.", "We hoped ~to map the moon~.", "Send a camera", "To map the moon", "用 to 加原形概括工作预定的目标。"],
    ["english.pep-six-upper-original-reason-to-visit", "用一条景物细节解释为什么想去某地", "48-8", "P", "想去哪里/吸引人的景物/map", "I want to ~visit Hill Bay~.", "Its beach has ~red sand~.", "Hill Bay", "Red sand on the beach", "用材料明示的景物细节解释愿望。"],
    ["english.fltrp-wusi-seven-lower-distinct-combine-purpose", "把英文出行记录中的动作和目的合写成一句", "48-9", "P", "出行动作/动作目的/road", "We ~walked to the bridge~.", "We went there ~to see the race~.", "We walked there", "to see the race", "同一执行者时可以把目的短语接到动作句末。"],
    ["english.she54-seven-upper-distinct-new-things-why", "围绕尝试新事物的英文主题问句说出动机", "48-10", "P", "新尝试/动机/sport", "I'm ~trying tennis~.", "I want to ~meet new friends~.", "Try tennis", "Meet new friends", "动作和动机分开，目的要回答为什么尝试。"],
    ["english.fltrp-eight-upper-distinct-negative-purpose", "用 so as not to 在英语规则故事中说明想避免的事", "48-11", "P", "采取的做法/想避免的事/night", "They ~spoke softly~.", "They did so ~as not to wake Jo~.", "Speak softly", "Avoid waking Jo", "so as not to 指向想避免的行为。"],
    ["english.kepu8-lower-meal-and-memory", "从共享餐食英语短文提炼难忘的原因", "48-12", "P", "难忘的事/具体原因/meal", "I ~remember that supper~.", "~Everyone shared~ a dish.", "A shared supper", "We all shared food.", "从共同参与的具体情景提炼难忘的原因。"],
    ["english.sflep-eight-lower-follow-up-on-a-study-tip-that-stopped-working", "在英语短剧中追问学习办法为何只管用了一阵", "48-13", "P", "暂时效果/后来受阻/book", "The cards ~helped for one week~.", "Then I ~stopped reviewing~.", "One week of help", "No more review", "追问方法为什么没持续奏效，要看后来改变的行动。"],
    ["english.sh8-appendix-answer-why-and-punctuate-a-fronted-reason", "直接回答 why 并校订句首原因从句", "48-14", "P", "直接答句/完整句/road", "Why walk? ~Because it's close~.", "~Because it's close~, we walk.", "Because it's close.", "We walk because it's close.", "对话可以直接用 because 回答，完整句要接上主句。"],
    ["english.sh8-heritage-separate-access-and-care-in-an-english-project-plan", "用英语分别说明让人接触艺术和保护作品的目标", "48-15", "P", "接触艺术/保护作品/museum", "Copies help ~more people see art~.", "Cases ~keep dust away~.", "Wider access", "Keep dust off", "复制品扩大接触范围，展柜承担保护作用。"],
    ["english.she-eight-lower-distinct-charity-purpose", "用英语目的从句说明义卖准备工作要帮助谁", "48-16", "P", "准备义卖/帮助对象/people", "We ~priced donated books~.", "We hope ~younger pupils can read~.", "Set book prices", "Help younger readers", "从目的从句找到预期受益者。"],
    ["english.yilin-eight-lower-practice-day-purpose", "读英文志愿者纪念日介绍时分开日期和设立目的", "48-17", "P", "时间/设立目的/clock", "Our school's event is ~on 4 May~.", "It aims ~to thank volunteers~.", "May 4", "Thank volunteers", "这是课堂拟设的校内活动。日期和设立目的分栏记录。"],
    ["english.yilin-eight-upper-distinct-school-feature", "给英语学校博客里的特色活动补出学习目的", "48-18", "P", "博客活动/学习目的/plant", "We ~kept a garden diary~.", "We did it ~to track growth~.", "Write a diary", "Track plant growth", "to 后面说明记录是为了追踪变化。"],
    ["english.yilin-eight-upper-distinct-unusual-school", "用英语从办学环境找出特殊上学方式的原因", "48-19", "P", "特殊上学方式/当地条件/map", "We ~go to school by boat~.", "There is ~no bridge~ here.", "Travel by boat", "There is no bridge.", "用当地通行条件解释为什么要乘船。"],
    ["english.fltrp-nine-upper-distinct-purpose-history", "用英语目的从句说明记录地方历史的用意", "48-20", "P", "本地记录/未来用途/book", "We ~record old stories~.", "We do it ~so that children can hear them~.", "Collect stories", "Let children hear them", "行动者和受益者不同，可以用 so that 引出完整目的从句。"],
    ["english.fltrp-wusi-nine-distinct-climb-reason", "用英语原因从句连接团队遇到的阻碍与任务调整", "48-21", "P", "遇到的阻碍/任务调整/work", "Our printer ~stopped working~.", "So we ~drew the signs by hand~.", "A broken printer", "Make signs by hand", "用 because 引出原因时，主句交代调整后的做法。"],
    ["english.fltrp-wusi-nine-distinct-goal-actor", "按目标动作的执行者选择英语目的短语或从句", "48-22", "P", "同一人执行/另有人行动/people", "I left early ~to get a seat~.", "I spoke up ~so Jo could hear~.", "To get a seat", "So Jo could hear", "主语改变时要说清目的从句中的行动者。"],
    ["english.fltrp-wusi-nine-distinct-winter-city", "用英语说明城市怎样把冬季气候转化为旅游资源", "48-23", "P", "冬季条件/旅游活动/night", "The town has ~long snowy winters~.", "It hosts ~a snow art festival~.", "A snowy winter", "A snow festival", "从当地气候转到可以开展的活动。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-origins", "为英文赛事起源段概括最初目的", "48-24", "P", "赛事起点/最初用意/sport", "Our race ~began in 2012~.", "It began ~to bring families together~.", "It began in 2012.", "To bring families together", "创办日期说明何时开始，初衷要找目的短语。"],
    ["english.sh9-love-explain-what-makes-a-gift-special-with-evidence-of-the-recipient-s-needs", "用收礼者的需要解释一件礼物为何特别", "48-25", "P", "收礼者需要/礼物的作用/book", "Mia ~often loses her place~.", "The bookmark ~marks her page~.", "Find the page again", "The gift marks her page.", "用书签功能回应读者的实际需要，说明礼物为何合适。"],
    ["english.shanghai-wusi-nine-upper-distinct-proposal", "为英文校舍提案把空间需求和设计理由配成一组", "48-26", "P", "空间需求/设计办法/work", "We ~need room for art~.", "~Folding tables~ free up space.", "More working space", "Tables that fold", "先核需求，再看提案中的设计怎样解决它。"],
    ["english.yilin-nine-upper-distinct-film-clause-self-check", "按影评表达意图区分英语目的与程度结果从句", "48-27", "P", "观看目的/程度结果/screen", "I sat near ~so that I could see~.", "It was ~so funny that I laughed~.", "To see clearly", "It made me laugh.", "so that 在这里表目的，so 加形容词再接 that 写实际结果。"]
  ].forEach(install);
  return labs;
})();
