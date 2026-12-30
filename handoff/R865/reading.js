// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading865Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading865');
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
  function install([id,title,key,type,tag,s1,s2,good,miss,why]){
    const [g,k]=key.split('-').map(Number),order=(good.length+g*3+k)%2,
      opts=order?[miss,good]:[good,miss],model='read865-'+key,notes=[s1,s2];
    if(g===6){
      const limit=type.split('/'),correct=Number(limit.pop()),choices=limit;
      lab(id,title,model,'点选记录看下划线，拖动下方的取景钮切换报道。判断报道能否从记录推出，再选出最要紧的限定。',[
        C('细读',['记录一','记录二','合读'],2),R('取景',1,2,1+k%2,'稿'),C('限定',choices,Math.floor(k/3)%2)
      ],'核对证据范围',([a,j,c],show)=>{
        const fits=j-1===order,chosen=c===correct,mark=show?(fits?jade:red):navy,x=j===1?58:302;
        const art=bg()+b(7,6,346,91,paper,10)+b(12,11,52,81,sky,8)+at(17,21,badge(tag),1.04)+
          fit(38,81,'NOTES',44,navy,11)+
          r(2,i=>tap(0,i,b(69,11+41*i,278,39,a===i?milk:pale,5,a===i?ochre:'none')+d(82,30+i*41,9,navy)+t(82,34+41*i,i+1,paper,12)+em(218,35+i*41,a===i||show,notes[i],244,16)))+
          p('M104 97L113 109H247L256 97',sky)+b(8,105,344,49,mark,9)+
          fit(180,135,safe(opts[j-1]),323,paper,17)+
          l(58,176,302,176,'#9ab6b5',4)+tap(1,1,fit(26,181,'A',24,ink)+d(58,176,8,paper,navy,2)+d(58,176,20,'transparent'))+
          tap(1,2,fit(334,181,'B',24,ink)+d(302,176,8,paper,navy,2)+d(302,176,20,'transparent'))+
          b(93,160,174,32,show?chosen?mint:'#ffdcd3':ivory,7)+fit(180,181,choices[c],161,ink,14)+grip(x,176,1,244);
        return [art,(a===2?notes.map(clean).join(' / '):clean(notes[a]))+' → '+opts[j-1],
          (fits?'报道有依据。':'这句超出了记录。')+(chosen?'限定选对了。':'再留意“'+choices[correct]+'”。')+why+' '+good];
      });
      return;
    }
    return next({id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes});
  }
  // Never select a network voice or ask the engine to choose a default.
  // The transcript and both ways of working with it also work without TTS.
  function localReplay(entry,lines){
    const draw=entry.run;
    entry.run=(root,result)=>{
      draw(root,result);
      const box=root.querySelector('.reading865'),holder=document.createElement('div');
      holder.className='transcript-tools';
      const status=document.createElement('span');
      status.setAttribute('role','status');
      status.textContent='只用设备上的英语语音，也可直接读文字。';
      function button(text,fn){
        const el=document.createElement('button');
        el.type='button';el.textContent=text;el.onclick=fn;holder.append(el);return el;
      }
      let slow=false,last=null;
      function listen(i){
        const synth=window.speechSynthesis;
        try{
          const voices=synth?.getVoices().filter(v=>v.localService===true&&/^en(?:[-_]|$)/i.test(v.lang))||[];
          const voice=voices.find(v=>/^en[-_]US/i.test(v.lang))||voices[0];
          if(!voice||!window.SpeechSynthesisUtterance)throw Error('no local voice');
          const u=new SpeechSynthesisUtterance(clean(lines[i]));
          u.voice=voice;u.lang=voice.lang;u.rate=slow?.74:1;
          const name='第'+(i+1)+'句';
          u.onend=()=>{if(u===last)status.textContent=name+'已读完。'};
          u.onerror=()=>{if(u===last)status.textContent='本机朗读失败，可看文字核对。'};
          last=u;
          synth.cancel();status.textContent='本机朗读'+name+(slow?' · 慢速':' · 常速');
          synth.speak(u);
        }catch{status.textContent='没有可用的本机英语语音。请看文字，或安装离线语音后重试。'}
      }
      button('读第一句',()=>listen(0));button('读第二句',()=>listen(1));
      const speed=button('慢速',()=>{slow=!slow;speed.setAttribute('aria-pressed',String(slow));});
      speed.setAttribute('aria-pressed','false');
      const blind=button('遮住原文',()=>{
        const hidden=box.classList.toggle('hide-lines');
        blind.textContent=hidden?'显示原文':'遮住原文';blind.setAttribute('aria-pressed',String(hidden));
      });
      blind.setAttribute('aria-pressed','false');
      holder.append(status);box.querySelector('.project-stage').after(holder);
    };
  }
  function next(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===5){
      const [question,idx]=type.split('/'),right=Number(idx);
      lab(id,title,model,'按句听或读，点选能回答「'+question+'」的那一句，再点下方记事贴。点亮证据时，画线处能帮你核对。',[
        C('证据',['第一句','第二句'],k%2),C('记下',opts,Math.floor(k/3)%2),C('提示',['自己找','标关键词'])
      ],'对照原话',([a,j,hint],show)=>{
        const yes=a===right,ok=j===order,lineColour=show?yes?jade:red:navy;
        const art=bg('#edf4f5')+b(7,6,346,40,navy,8)+b(10,9,36,34,paper,7)+at(12,10,badge(tag),.81)+
          fit(199,32,question,286,paper,17)+
          r(2,i=>{
            const y=52+i*47,sel=a===i,x=i?30:9;
            return tap(0,i,b(x,y,322,41,sel?show?yes?mint:'#ffded5':milk:paper,10,sel?lineColour:'#bbcfd5',sel?2:1)+
              d(x+19,y+20,12,sel?lineColour:teal)+t(x+19,y+25,i+1,paper,14)+
              '<g class="dictation-line">'+em(x+176,y+26,show||hint,notes[i],279,16)+'</g>'+
              '<g class="dictation-mask" display="none">'+r(21,u=>{const a=4+Math.cos(u*4+i)*3.5;return l(x+96+8*u,y+20-a,x+96+8*u,y+20+a,navy,3);})+'</g>');
          })+l(180,140,91+178*j,154,lineColour,2)+
          r(2,i=>tap(1,i,b(6+177*i,152,171,41,j===i?show?ok?jade:red:navy:paper,8,navy)+fit(91+177*i,178,safe(opts[i]),161,j===i?paper:ink,16)));
        return [art,'第'+(a+1)+'句 → '+question+' · '+opts[j],(yes?'句子定位正确。':'直接线索在第'+(right+1)+'句。')+(ok?'记录符合原话。':'应记 '+good+'。')+why];
      });
      localReplay(labs[id],notes);
      return;
    }
    return extend(row);
  }
  const paleRed='#ffdfd2';
  function extend(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(type.startsWith('T')){
      const [nr,nc]=type.slice(1).split('').map(Number),[focus,...cols]=tag.split('/'),cells=notes.map(v=>v.split('/')),rows=cells.map(v=>v.shift());
      if(!cols[nc]||!cells[nr]?.[nc]||cells.some(x=>x.length!==cols.length))throw Error(key);
      lab(id,title,model,'请查「'+focus+'」。点左边行名和上面列名，让两条色带交叉，再选与交点相符的报告。',[
        C('行',rows,k%2),C('列',cols,Math.floor(k/2)%cols.length),C('报告',opts,Math.floor(k/5)%2)
      ],'核对图表',([a,j,v],show)=>{
        const pos=a===nr&&j===nc,pass=v===order,w=252/cols.length,cx=i=>100+(i+.5)*w;
        const art=bg('#e8f0f3')+b(5,4,350,31,navy,7)+fit(180,25,focus,332,paper,15)+
          b(6,39,90,36,sky,7)+p('M28 57H76M68 50L76 57L68 64M42 49V66L36 60M42 66L48 60','none',blue,2)+
          r(cols.length,i=>tap(1,i,b(101+i*w,39,w-2,36,j===i?jade:paper,6)+fit(cx(i),62,cols[i],w-9,j===i?paper:ink,15)))+
          r(2,i=>{
            const y=78+i*38;
            return tap(0,i,b(6,y,90,36,i===a?navy:paper,6)+fit(51,y+23,rows[i],81,i===a?paper:ink,15))+
            r(cols.length,h=>{
              const chosen=i===a&&h===j;
              const fill=chosen?(show?(pos?mint:paleRed):gold):i===a?sky:h===j?mint:paper;
              return tap(i===a?1:0,i===a?h:i,b(101+h*w,y,w-2,36,fill,6,chosen?show?(pos?jade:red):ochre:'none',2)+fit(cx(h),y+23,cells[i][h],w-9,ink,15));
            });
          })+tap(2,1-v,b(6,157,348,38,show?(pass?jade:red):paper,7,navy,1.1)+fit(180,181,safe(opts[v]),330,show?paper:navy,16));
        const coord=(i,j)=>rows[i]+' · '+cols[j]+' → '+cells[i][j];
        return [art,coord(a,j)+' ｜ '+opts[v],(pos?'已定位。':'请查 '+coord(nr,nc)+'。')+(pass?'报告正确。':'报告应为 '+good+'。')+why];
      });
      return;
    }
    if(type[0]==='F'||type[0]==='V'){
      const venn=type[0]==='V',right=Number(type[1]),[focus,head,tail]=tag.split('/'),words=s1.split('/'),marks=s2.split('/');
      if(words.length!==3||marks.length!==3||!marks[right])throw Error(key);
      lab(id,title,model,'查「'+focus+'」。'+(venn?'点选圆内的区域，检查中间交集包含什么。':'沿箭头追踪三个环节，逐一点开看图注。')+'再挑一个英文说法。',[
        C(venn?'区域':'环节',words,k%3),C('转述',opts,k%2)
      ],'对照图示',([j,v],show)=>{
        const pos=j===right,pass=v===order,colour=show?(pos?jade:red):blue;
        const art=bg('#f4f2eb')+b(6,5,348,30,navy,7)+fit(180,25,focus,330,paper,15)+
          (venn?ellipse(127,93,111,51,sky,blue)+ellipse(233,93,111,51,mint,jade)+p('M180 48Q64 93 180 138Q296 93 180 48Z','#ffe2a2',ochre):
            p('M113 88H135M127 81L135 88L127 95M225 88H244M236 81L244 88L236 95','none',teal,3))+
          fit(74,61,head,92,navy,13)+fit(286,61,tail,92,jade,13)+
          r(3,i=>{
            const x=71+i*109,on=j===i;
            return tap(0,i,b(x-45,71,90,36,on?colour:paper,10,on?ink:'#a9c6bf',1.4)+fit(x,94,words[i],82,on?paper:ink,15));
          })+l(71+109*j,109,180,126,colour,2.5)+
          b(39,123,282,30,ivory,8,ochre,1.2)+fit(180,143,marks[j],273,ink,14)+
          tap(1,1-v,b(6,158,348,37,show?(pass?jade:red):paper,7,navy)+fit(180,182,safe(opts[v]),331,show?paper:ink,16));
        return [art,words[j]+' · '+marks[j]+' → '+opts[v],(pos?'定位准确。':'再看 '+words[right]+'。')+(pass?'说法相符。':'应选 '+good+'。')+why];
      });
      return;
    }
    return more(row);
  }
  function more(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(type==='S'){
      const needs=tag.split('/'),people=s1.split('/'),data=[s2.split('/'),good.split('/')],masks=miss.split('').map(Number),valid=masks.indexOf(3);
      if(valid<0||masks.lastIndexOf(3)!==valid||people.length!==3||data.some(a=>a.length!==3)||needs.length!==2)throw Error(key);
      lab(id,title,model,'先从三项中选一个，再点上方两条英文条件，逐条筛选。看还有几项符合，检查你的选择能否同时通过。',[
        C('第一条',['先不查','查第一条'],0),C('第二条',['暂不查','查第二条'],0),C('选择',people,k%3)
      ],'核对两条限制',([a,j,v],show)=>{
        const active=show?3:a+2*j,ok=i=>(masks[i]&active)===active,remain=people.filter((_,i)=>ok(i)),pass=v===valid;
        const art=bg('#eef3ef')+
          r(2,h=>{const on=active&(1<<h),x=6+176*h;
            return tap(h,Number(![a,j][h]),b(x,5,172,40,on?jade:navy,8)+d(x+17,25,10,on?mint:paper)+
              t(x+17,30,on?'✓':h+1,ink,14)+fit(x+98,30,needs[h],136,paper,15));})+
          r(3,i=>{
            const x=6+117*i,yes=ok(i),chosen=v===i;
            return tap(2,i,b(x,51,113,109,yes?paper:'#f7e8e2',9,chosen?show?pass?jade:red:ochre:'#baccc5',chosen?2.5:1)+
              b(x+5,56,103,30,chosen?gold:sky,5)+fit(x+56,76,people[i],98,ink,16)+
              r(2,h=>{
                const y=90+h*33,on=active&(1<<h),match=masks[i]&(1<<h);
                return b(x+4,y,105,30,!on?pale:match?mint:'#ffd3c0',5)+fit(x+56,y+20,data[h][i],98,on&&!match?red:ink,15);
              }));
          })+b(6,166,348,29,paper,6)+
          r(3,i=>d(21+16*i,180,5,ok(i)?jade:'#cdaea5'))+
          fit(200,186,(active?'仍符合 ':'备选 ')+remain.join(' · '),275,ink,14);
        const missing=needs.filter((_,h)=>!(masks[v]&(1<<h)));
        return [art,'已选 '+people[v]+' ｜ '+data[0][v]+' · '+data[1][v]+' ｜ 筛后 '+remain.length+' 项',
          (pass?'两项都满足。':people[v]+' 不符合 '+missing.join(' 和 ')+'。')+'符合两项的是 '+people[valid]+'。'+why];
      });
      return;
    }
    if(type[0]==='P'){
      const [focus,...names]=tag.split('/'),counts=s1.split('/').map(Number),totals=s2.split('/').map(Number),right=Number(type[1]),correct=Number(type[2]),max=Math.max(...totals);
      if(totals.length!==3||names.length!==3||counts.some((n,i)=>n>totals[i]||n<0))throw Error(key);
      lab(id,title,model,'根据「'+focus+'」选读数方式，点中要报告的一行，再选图注。切换人数和比例时注意分母的变化。',[
        C('单位',['原数','百分比'],k%2),C('焦点',names,k%3),C('图注',opts,order===0?1:0)
      ],'检查统计口径',([a,j,v],show)=>{
        const yes=j===right,units=a===correct,pass=v===order,numbers=counts.map((x,i)=>a?(Math.round(1000*x/totals[i])/10)+'%':x+' / '+totals[i]);
        const art=bg(pale)+tap(0,1-a,b(6,5,348,32,navy,8)+fit(148,26,focus,270,paper,15)+b(284,8,64,26,ivory)+t(316,26,a?'%':'Count',navy,14))+
          r(3,i=>{
            const y=42+i*37,base=a?1:totals[i]/max,part=a?counts[i]/totals[i]:counts[i]/max;
            return tap(1,i,b(6,y,348,34,j===i?show?(yes?mint:paleRed):milk:paper,6,j===i?ochre:'none')+
              fit(52,y+22,names[i],83,ink,14)+b(98,y+8,176*base,18,'#d1dfdf',5)+b(98,y+8,176*part,18,j===i?teal:navy,4)+fit(314,y+22,numbers[i],72,ink,15));
          })+tap(2,1-v,b(6,156,348,38,show?(pass?jade:red):paper,7,navy)+fit(180,180,safe(opts[v]),329,show?paper:navy,16));
        return [art,names[j]+' · '+numbers[j]+' ｜ '+opts[v],(units?'单位选对了。':'改用'+(correct?'百分比':'原数')+'。')+(yes?'行定位正确。':'请再看 '+names[right]+'。')+(pass?'图注成立。':'图注应为 '+good+'。')+why];
      });
      return;
    }
    return extra(row);
  }
  function extra(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===12){
      const [task,icon]=tag.split('/'),right=Number(type);
      lab(id,title,model,'给留言板整理一条记录。点选上半页最切题的依据，再把下方黄钮拖到合适的便笺。目标是「'+task+'」。',[
        C('依据',['上句','下句'],Math.floor(k/4)%2),R('便笺',1,2,1+k%2,'号'),C('提示',['原文','划出关键词'])
      ],'核对留言',([i,n,u],show)=>{
        const j=n-1,yes=i===right,ok=j===order,hi=show?yes?jade:red:navy,lo=show?ok?jade:red:ochre;
        const art=bg('#f1eddf')+b(7,6,346,87,paper,9)+at(13,28,badge(icon),1)+
          r(2,h=>tap(0,h,b(60,10+41*h,287,38,h===i?show?yes?mint:paleRed:sky:paper,7,h===i?hi:'none',1.6)+
            em(203,35+h*41,hint(h),notes[h],272,16)))+
          p('M57 '+(32+i*41)+'H55V110H60','none',hi,2)+d(55,110,3,hi)+
          b(58,96,244,28,navy,8)+fit(180,115,task,225,paper,15)+
          r(2,h=>{const x=6+177*h,on=h===j;
            const line=opts[h].split(' '),split=line.reduce((idx,w,k)=>Math.abs(line.slice(0,k).join(' ').length-opts[h].length/2)<Math.abs(line.slice(0,idx).join(' ').length-opts[h].length/2)?k:idx,0);
            const words=opts[h].length>16?[line.slice(0,split).join(' '),line.slice(split).join(' ')]:[opts[h]];
            return tap(1,h+1,b(x,131,171,64,on?show?ok?mint:paleRed:milk:paper,7,on?lo:'#b3c1bf',on?2:1)+
              words.map((w,m)=>fit(x+85,words.length===1?172:162+m*21,safe(w),160,ink,15)).join(''));
          })+grip(91+177*j,133,1,177);
        function hint(h){return show||u&&i===h}
        return [art,clean(notes[i])+' → '+opts[j],(yes?'依据找对了。':'先读'+(right?'下句':'上句')+'。')+(ok?'便笺切题。':'请换成 '+good+'。')+why];
      });
      return;
    }
    return last(row);
  }
  function last(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,model}=row;
    if(type!=='L')throw Error(key);
    const [focus,first,second]=tag.split('/'),left=s1.split('/'),right=s2.split('/'),example=[good,miss],
      sw=(left[1].length+k)%2;
    if(left.length!==2||right.length!==2||!second)throw Error(key);
    const labels=sw?right.slice().reverse():right;
    lab(id,title,model,'把左右两组线索配成两对。点左侧切换例句，点右侧接线，或上下拖动黄钮交换两个接头。看两条连线能否同时解释。',[
      C('例句',left,k%2),R('调换接头',0,1,Math.floor(k/3)%2,'次'),C('提示',['不标记','标出线索'])
    ],'核对配对',([i,j,h],show)=>{
      const yes=j===sw,c=show?yes?jade:red:blue,idx=i^j;
      const art=bg('#eef3ee')+b(7,5,346,31,navy,8)+fit(180,26,focus,336,paper,16)+
        r(2,h=>{
          const y=66+h*56,z=66+(h^j)*56,line=h===i?c:'#a8bdbb';
          return p('M140 '+y+' C177 '+y+' 183 '+z+' 220 '+z,'none',line,h===i?4:2);
        })+
        r(2,h=>{
          const y=66+h*56;
          return tap(0,h,b(7,y-24,135,48,h===i?milk:paper,8,h===i?ochre:'#a2bcb8',1.5)+at(10,y-15,badge(h?second:first),.76)+fit(91,y+6,left[h],93,ink,16)+d(142,y,4,blue))+
            tap(1,h^i,b(219,y-24,134,48,h===idx?show?yes?mint:paleRed:sky:paper,8,h===idx?c:'#a2bcb8',1.5)+fit(286,y+6,labels[h],122,ink,16));
        })+grip(211,66+j*56,1,56,true)+b(6,152,348,43,paper,8)+em(180,179,h||show,example[i],333,16);
      return [art,left[i]+' → '+labels[idx]+' ｜ '+clean(example[i]),(yes?'两组都正确。':'调换两个接头试试。')+left[0]+' → '+right[0]+'，'+left[1]+' → '+right[1]+'。'+why];
    });
  }

  [
    ["english.trace-an-english-design-analogy-by-a-shared-function", "从英语设计叙述里核对借鉴的共同功能", "10-0", "L", "哪一对有相同作用？/duck/plant", "Duck foot/Leaf roof", "push water/block sun", "Like a paddle, it ~pushes water~.", "Like a hat, it ~shades~ us.", "设计从自然中借鉴共同功能，别只比外形。"],
    ["english.report-an-upcycled-objects-original-materials-parts-and-use", "用英语说明旧物作品的材料、部件和用途", "10-1", "F2", "旧罐做成的作品有什么用？/Old item/New use", "Tin/Base/Pen cup", "Old container/Bottom support/Holds pencils", "The tin now holds pencils.", "The pencils form the base.", "材料、部件和用途在图上依次标出。"],
    ["english.fltrp-nine-upper-distinct-tool-demo", "在英语工具介绍中分开操作顺序和最终用途", "10-2", "L", "操作步骤和最终用途/work/lens", "Turn a dial/Read print", "adjust focus/see letters", "First, turn it ~to focus~.", "Then use it ~to read small print~.", "调焦是操作，读清小字才是使用目的。"],
    ["english.ljpep-eight-upper-distinct-research-summary", "在英语气象职业摘要里分清收集的资料和资料的用途", "10-3", "L", "天气资料与用途/sun/page", "Rainfall/Forecast", "data collected/prediction", "We ~measure~ rainfall.", "We use data ~to predict~ the weather.", "measure 接记录的数据，predict 说明资料的用途。"],
    ["english.match-an-english-farm-method-to-its-specific-purpose", "从英语农场说明中匹配工具、方法与用途", "10-4", "F2", "这把农具最后起什么作用？/Tool/Goal", "Rake/Pull/Gather", "A hand tool/Move it toward you/Bring leaves together", "Use a rake to gather leaves.", "Use leaves to make a rake.", "动作 pull 和最终目的 gather 属于不同环节。"],
    ["english.beijing-five-lower-group-examples-under-their-main-uses", "读英语分点说明时把例子归回用途要点", "10-5", "L", "把两个例子归入用途/page/screen", "Notebook/Camera", "store words/save pictures", "Write down ~new words~.", "Take a ~photo~ of a tree.", "看例子实际保存的内容，匹配用途标题。"],
    ["english.pep-three-lower-distinct-tools-contrast", "读懂英文动物观察故事中能力差异和工具的作用", "10-6", "L", "工具补足哪种能力？/lens/book", "Lens/Step", "see detail/reach higher", "Small marks look ~larger~.", "I stand ~higher~ on it.", "放大观察和垫高位置是两种不同作用。"],
    ["english.classroom-item-description-kinds-and-useful-action", "根据任务区分书写、裁剪和收纳用具的英文称呼", "10-7", "F1", "找能裁纸的工具/Write/Store", "Pen/Scissors/Case", "Make marks/Cut paper/Hold tools", "Use scissors to cut paper.", "Use a pen to cut paper.", "按用途选名称，别用能写字的笔代替剪刀。"],
    ["english.pep-three-lower-distinct-tools-learn", "从英文学习任务中选出能完成任务的文具", "10-8", "L", "按学习任务挑文具/page/work", "Ruler/Eraser", "draw a line/remove marks", "I need a ~straight line~.", "I want this pencil mark ~gone~.", "直尺用于画直线，橡皮可以擦掉铅笔印。"],
    ["english.beijing-four-lower-connect-a-smart-place-to-a-device-and-what-it-does", "把智慧社区英语介绍里的地点、设施和作用连起来", "10-9", "F2", "社区灯的作用/Place/Use", "Entrance/Sensor/Lights", "At the gate/Detects movement/Lights the way", "The light helps people see.", "The entrance is the sensor.", "入口是地点，感应器是部件，照亮路面才是作用。"],
    ["english.distinguish-dialogue-story-and-notice-purpose", "从开头格式和语言辨认对话、故事和告示的用途", "10-10", "F1", "哪一类会公布闭馆时间？/Talk/Tale", "Dialogue/Notice/Story", "Two speakers/Library closed at four/Once upon a time", "A notice gives the closing time.", "All stories are notices.", "结合开头样式与内容确定用途。"],
    ["english.jieli4-watch-match-an-invention-label-to-the-evidence-given-by-the-display", "在英语展签里根据已给用途核对发明名称", "10-11", "L", "按展签认发明/clock/map", "Clock/Compass", "tell time/find direction", "It shows ~hours and minutes~.", "Its needle shows ~north~.", "两样展品都有指针，用途词才能区分。"],
    ["english.match-a-clothing-design-to-a-user-need", "从英语服装要求判断设计能否解决使用问题", "10-12", "L", "设计解决什么问题？/work/night", "Hood/Reflector", "cover head/be seen", "It keeps rain off ~my head~.", "It shines back ~light at night~.", "防雨帽和反光部件应分别对齐需求。"],
    ["english.pep-four-lower-original-farm-products", "分开介绍农场里有什么和能得到什么", "10-13", "L", "农场有哪些产出？/animal/plant", "Hens/Apple trees", "eggs/fruit", "The hens lay ~eggs~.", "We pick ~apples~ in autumn.", "左侧是农场里有的，右侧是能得到的。"],
    ["english.jieli5a-life-use-screen-content-to-tell-studying-online-from-watching-a-programme", "依据屏幕内容区分在线学习和看节目", "10-14", "L", "辨认屏幕上的活动/screen/screen", "A lesson/A show", "practise/watch a story", "I answer the teacher's ~questions~.", "I watch the next ~episode~.", "媒介相同，具体动作才能说明在学习还是看节目。"],
    ["english.jieli5b-direct-supermarket-and-post-office-by-the-service-requested", "按购买食品与寄送邮件定位 supermarket 或 post office", "10-15", "L", "按事务选择地点/meal/page", "Supermarket/Post office", "buy food/mail a letter", "I need to ~buy rice~.", "I need to ~send a letter~.", "事务对应地点，post office 作为整体理解。"],
    ["english.jieli5b-review-identify-a-question-first-before-reading-a-reordered-sentence", "从词序区分提问和陈述，再记录句子用途", "10-16", "L", "词序决定句子用途/chat/page", "Are you ...?/You are ...", "ask/tell", "~Are you~ busy?", "~You are~ busy.", "一般疑问句把 are 放在主语前，陈述句把主语放前面。"],
    ["english.listen-to-a-food-origin-and-keep-its-use-separate", "从英语食物介绍中分清产地与用途", "10-17", "L", "食物介绍的两栏/map/meal", "Grown in/Used for", "origin/purpose", "This rice is grown ~in town~.", "We use it ~for cakes~.", "in 后接产地，for 后面给出用途。"],
    ["english.beijing-six-lower-explain-a-uniform-feature-by-its-use", "用英语为校服设计中的一个细节说明用处", "10-18", "L", "校服的细节与用途/work/page", "Pocket/Zip", "hold a card/close a coat", "My card fits ~inside~.", "Pull it up to ~close~ the coat.", "从细节能完成的动作说明为什么这样设计。"],
    ["english.beijing-six-upper-choose-a-learning-tool-by-the-missing-step", "从英语学习工具介绍选出能解决眼前困难的功能", "10-19", "L", "哪项功能能帮上忙？/book/screen", "Dictionary/Replay", "check meaning/hear it again", "I don't know this word's ~meaning~.", "I missed ~the last sentence~.", "查词义和重新听是两种需求。"],
    ["english.beijing-six-upper-match-protective-clothing-to-a-work-need", "用英文职业服装介绍连接工作需要、衣物特点和作用", "10-20", "F2", "工作服上的口袋有什么用？/Need/Result", "Carry pens/Pocket/Keep handy", "A teacher's task/Stitched on the jacket/Pens within reach", "The pocket keeps pens handy.", "The pens hold the jacket.", "需要决定设计，衣服特点再对应使用效果。"],
    ["english.beijing-six-upper-tell-handing-down-from-repurposing", "从英文旧衣记录分清转给别人穿和改作新用途", "10-21", "L", "旧衣的两条去向/people/work", "Pass on/Make a bag", "wear again/new use", "My cousin ~wears~ the old coat.", "This shirt ~became a bag~.", "保留穿着用途和改变用途要分别记录。"],
    ["english.choose-a-space-tool-for-a-question-in-english", "从英文科普卡按任务选用望远镜、探测车或空间站", "10-22", "F1", "选能在地表移动的设备/Observe/Stay", "Telescope/Rover/Station", "See far objects/Move on the surface/Work in orbit", "Use a rover on the surface.", "Use a telescope to drive around.", "任务是移动探查。望远镜用于观测，空间站用于在轨工作。"],
    ["english.energy-use-to-purpose-complete-the-action", "用 use…to… 说明电力给设备带来的用途", "10-23", "L", "用 use ... to ... 说明功能/screen/sun", "Fan/Lamp", "move air/give light", "We use power ~to move air~.", "We use power ~to light the desk~.", "to 后面的动作说明用电实现的功能。"],
    ["english.fltrp-wusi-six-lower-distinct-town-compounds", "从英文城镇地点复习辨认复合地名和对应事务", "10-24", "L", "把复合地名作为整体/road/book", "Bus stop/Book shop", "catch a bus/buy a book", "We wait here ~for a bus~.", "They ~sell books~ here.", "末词 stop 和 shop 改变场所的用途。"],
    ["english.invention-explanation-problem-part-and-function", "从英语发明说明里连起原有问题、部件和作用", "10-25", "F1", "哪个部件解决了原问题？/Problem/Benefit", "Wet bag/Cover/Dry books", "Rain gets in/A sheet over the bag/Books stay dry", "A cover protects the books.", "The wet bag is the cover.", "中间是解决问题的部件，末端是效果。"],
    ["english.jieli6b-tool-p8", "没有尺子时辨认可替代的直边", "10-26", "L", "哪条边可以替代直尺？/book/meal", "Book edge/Plate rim", "straight/curved", "My book has a ~straight side~.", "My plate is ~round~.", "只用于辅助画直线，书边没有长度刻度。"],
    ["english.material-objects-adjective-properties-and-suitable-use", "用 made of 和材料特性词说明物件的部分及用途", "10-27", "L", "材料特点与部件/work/meal", "Glass lid/Cloth strap", "see inside/carry easily", "The lid is ~clear~ glass.", "A ~soft~ strap goes on my shoulder.", "made of 介绍材料，clear 和 soft 再说明为什么合用。"],
    ["english.pep-six-lower-reading-stage-sale", "从英文短剧的接话顺序判断交易双方和物品用途", "10-28", "L", "短剧中的角色和用途/work/chat", "Buyer/Seller", "needs ink/offers pens", "“My pen is ~out of ink~.”", "“These pens are ~for sale~.”", "从需要和提供商品的台词确定角色。"],
    ["english.pep-six-upper-original-source-use", "在能源话题中分清来源和使用场景", "10-29", "L", "能源来源和设备/sun/work", "Sunlight/Fan", "source/end use", "Power comes ~from the sun~.", "We use power ~to move air~.", "from 找来源，to 后面读使用的目的。"],
    ["english.animal-description-link-feature-to-a-supported-function", "从动物说明中核对特征和材料明确给出的作用", "10-30", "L", "动物特征与作用/duck/animal", "Webbed feet/Thick fur", "push water/keep warm", "These feet help it ~swim~.", "Its coat ~keeps heat in~.", "只用材料明确给出的作用，分别对准身体部位。"],
    ["english.explain-a-plant-function-from-an-observed-example", "用英语把植物结构、观察结果和具体作用连起来", "10-31", "F2", "根的作用有哪些观察支持？/Part/Role", "Roots/Water in/Uptake", "Underground part/Water enters/Take in water", "Roots take in water here.", "Leaves are the part shown here.", "图中对象是根，水进入的观察支持吸收作用。"],
    ["english.fltrp-seven-lower-distinct-animal-card", "给英语动物资料卡区分能力、环境和研究用途", "10-32", "F2", "动物资料卡 · 研究用途/Animal/Research", "Bat/Echo/Study sound", "Active at night/Uses returning sounds/Explore echoes", "The case helps us study echoes.", "Night is the research tool.", "先分清活动时段和利用回声的能力，再看研究目的。"],
    ["english.fltrp-seven-upper-distinct-plant-review", "区分英语植物反思中对自然和对人的作用", "10-33", "L", "对自然和对人的作用/animal/people", "Birds/Readers", "nest site/shade", "Birds ~nest~ in the branches.", "Children read ~in the shade~.", "同一棵树对两类对象可以起不同作用。"],
    ["english.fltrp-wusi-seven-lower-distinct-number-meaning", "在英语科技资料卡中辨认年份、比例和用途", "10-34", "T12", "资料 B · 用途/Year/Share/Use", "A/2018/30%/travel", "B/2020/50%/study", "B is used for study.", "B is used for fifty years.", "年份和比例是不同量，Use 单独标出用途。"],
    ["english.fltrp-wusi-seven-upper-distinct-object-caption", "给英文历史展签区分实物记录与用途推测", "10-35", "L", "展签上什么仍是推测？/lens/museum", "We found/May hold", "record/possible use", "We found a ~stone bowl~.", "It ~may~ have held grain.", "出土物有记录，用途说明里的 may 需要保留。"],
    ["english.fltrp-wusi-seven-upper-distinct-shared-dwelling", "在英文土楼介绍中区分公共空间与不同楼层的用途", "10-36", "T01", "这座土楼共用空间的用途/Level/Use", "Hall/ground/gather", "Bedroom/upper/sleep", "People meet in this hall.", "The hall is for sleeping.", "按题图报告这座建筑的用途，不能推及每座土楼。"],
    ["english.fltrp-wusi-seven-upper-distinct-special-feature", "从英文理想住宅范文说明特别设施如何解决生活需要", "10-37", "L", "根据住宅需求选设施/sun/work", "Skylight/Lift", "let light in/go upstairs", "The room needs ~more daylight~.", "I need to ~reach the top floor~.", "采光和竖向通行需要不同设施。"],
    ["english.pep-seven-lower-distinct-quiet-quite", "辨认英语近形词 quiet 与 quite 的字母顺序和用途", "10-38", "L", "检查 i 后面的字母/book/chat", "quiet/quite", "not noisy/to a degree", "Please be ~quiet~.", "It is ~quite~ cold.", "quiet 的结尾是 et，quite 是 te，第二词可以修饰 cold。"],
    ["english.plant-structure-claim-evidence", "把英语植物说明中的器官和作用用证据连起来", "10-39", "L", "把植物器官接到作用/plant/plant", "Roots/Stem", "take in water/carry water", "Water ~enters~ through roots.", "Water goes ~up the stem~.", "从进入与向上运输两种观察定位相应功能。"],
    ["english.she54-seven-upper-distinct-layer-diagrams", "对照两张英文分层图找出起相似作用的部分", "10-40", "L", "不同材料的同一作用/work/plant", "Raincoat/Roof tiles", "keep body dry/keep room dry", "The outer coat ~keeps rain off~.", "The top layer ~keeps rain out~.", "两层都起挡雨作用，但保护的对象不同。"],
    ["english.she54-seven-upper-distinct-smart-picture", "区分智能家居插图里的物件和待求证的功能", "10-41", "L", "哪些功能仍需确认？/screen/lens", "In the picture/A question", "what we see/what to test", "I see ~a screen~ on the wall.", "~Can~ it turn on the lights?", "问句提出待确认功能，仅凭图中屏幕无法断定。"],
    ["english.yilin-seven-lower-distinct-school-paper", "辨认英文自然主题校报的报头和栏目功能", "10-42", "L", "报头和栏目各做什么？/page/plant", "Masthead/Tree Watch", "name the paper/collect news", "~Nature News~ heads every issue.", "We add ~tree reports~ each week.", "报头标明整份报纸，栏目组织一类内容。"],
    ["english.yilin-seven-upper-distinct-design-purpose", "写英文服装设计说明时用功能解释选材", "10-43", "L", "根据衣服功能解释选材/work/work", "Wool/Mesh", "hold warmth/let air pass", "Choose it to ~keep warm~.", "Open spaces ~let air through~.", "功能性理由要对应具体材料特征。"],
    ["english.yilin-seven-upper-distinct-gift-money-writing", "组织英语压岁钱短文时分清来源、用途与管理方法", "10-44", "F1", "压岁钱记录 · 具体用途/From/Manage", "Family/Buy books/Keep a log", "Who gave it/What I spent it on/How I track it", "I used some to buy books.", "I used some to receive a gift.", "来源回答谁给的，用途回答花在哪里，记录是管理办法。"],
    ["english.yilin-seven-upper-distinct-room-purpose", "依据英语校园地点的用途选择目的地", "10-45", "L", "校园里应该去哪儿？/book/sport", "Library/Gym", "borrow books/play indoors", "I want to ~borrow a book~.", "We need ~an indoor court~.", "按空间能提供的服务选目的地。"],
    ["english.digital-pictures-match-visible-control-labels-to-a-specific-action", "从数字场景的按钮文字辨认可做的事", "10-46", "L", "按钮文字说明什么？/screen/screen", "Save/Preview", "keep a copy/look first", "I need to ~keep this draft~.", "I want to ~see the layout~ first.", "保存和预览执行不同动作，先读按钮动词。"],
    ["english.fltrp-eight-upper-distinct-ad-feature", "在英语创意广告中用工作方式解释产品用途", "10-47", "F2", "创意广告里的实际用途/Part/Goal", "Clip/Holds pages/Read freely", "A new clip/Keeps the book open/Hands free", "The clip frees your hands.", "The clip writes the book.", "从夹住书页的方式解释可以腾出双手的用途。"],
    ["english.fltrp-eight-upper-distinct-rethink-failure", "用英语区分失败后继续尝试和改换用途两种做法", "10-48", "L", "失败后走哪条路？/work/work", "Try again/Reuse", "same goal/new purpose", "I fixed it ~for the same task~.", "I made it ~into a vase~.", "修好后继续原任务和另作花瓶是不同策略。"],
    ["english.fltrp-wusi-eight-upper-distinct-product-status", "区分英语科技博客中作者试过、担心和期待的功能", "10-49", "F2", "未来期待哪一项？/Tried/Hope", "Voice input/Errors/Better text", "I tested it/I worry about mistakes/I hope it improves", "Better text is a hope.", "Perfect text is already here.", "试过、担心和期待分别有自己的动词标志。"],
    ["english.kepu8-money-match-shared-standard-and-physical-design-to-functions", "分别解释共同交换标准与钱币形制的实用功能", "10-50", "L", "共同标准和钱币形状/work/meal", "Shared unit/Round coin", "compare value/fit a holder", "One unit helps ~compare prices~.", "This shape ~fits the slot~.", "共同单位用于比较，形状在这个例子里关系到实物放置。"],
    ["english.kepu8-money-read-eligibility-use-and-return-timing-in-a-support-notice", "分开登记英文支持说明的资格、用途和归还时间", "10-51", "T01", "借用设备 · 用途/Who/Why/Return", "Laptop/pupils/study/Fri", "Camera/staff/film/Mon", "Pupils borrow it for study.", "Friday is the intended use.", "谁有资格、借来做什么、何时归还，分别读三列。"],
    ["english.sh8-help-report-fundraising-method-recorded-total-and-planned-use-as-separate-fields", "按英语访谈区分义卖做法、已筹金额和拟使用途", "10-52", "F2", "义卖款打算做什么？/How/Plan", "Book sale/$80/New trees", "Sold old books/Amount raised/Plan to buy trees", "They plan to buy trees.", "The trees earned eighty dollars.", "已筹金额和计划用途必须分开，计划仍要用 plan。"],
    ["english.sh8-space-read-a-daily-task-detail-as-a-response-to-its-own-condition", "把航天日常的动作分别对应它要解决的问题", "10-53", "L", "航天日常动作要解决什么？/work/meal", "Strap down/Use a pouch", "hold tools/contain food", "Loose tools ~float away~.", "The pouch ~keeps food inside~.", "动作要和被固定或收纳的对象一起读。"],
    ["english.she-eight-lower-distinct-ancient-invention", "给英语古代发明卡分列材料、直接用途与长期影响", "10-54", "F1", "展板 · 直接用途/Material/Impact", "Paper/Write/Share ideas", "A writing surface/Record a message/Spread knowledge", "People write on paper.", "Sharing ideas is the material.", "先说能直接做的动作，再解释更长远的影响。"],
    ["english.she-eight-lower-distinct-display-board", "给英语发明展板区分过去变化、当前用途与未来构想", "10-55", "F1", "现在已经能做什么？/Past/Future", "Got smaller/Save notes/May speak", "Size changed/Works today/Still an idea", "It saves notes now.", "It already speaks.", "时间词 now 与 may 标明功能是否已实现。"],
    ["english.yilin-eight-lower-practice-energy-explanation", "在英语绿色住宅说明中串联能源来源、转化和用途", "10-56", "F1", "绿色住宅 · 找到转化装置/Source/Use", "Sunlight/Panel/Light", "Energy input/Produces electricity/Lamp gives light", "The panel makes electricity.", "The lamp provides sunlight.", "光照、转化装置和灯的使用属于三个环节。"],
    ["english.yilin-eight-lower-practice-garden-design", "从英文园林说明中解释建筑细节如何影响所见景物", "10-57", "L", "园林细节怎样改变视野？/museum/plant", "Window/Screen", "frame a view/hide a path", "We see a tree ~inside a frame~.", "Part of the path ~disappears~.", "框景和遮挡从所见范围的变化判断。"],
    ["english.yilin-eight-lower-practice-parcel-scope", "用英语公益包裹说明核实 only 是否缩小了用途", "10-58", "L", "核对 only 的范围/page/work", "Only books/Books too", "books alone/other items", "Send ~only books~.", "Send toys and ~books too~.", "第一组排除玩具，第二组把书也包括在内。"],
    ["english.archaeology-description-compare-hypotheses-and-needed-evidence", "比较英语考古说明的两项用途推测及证据缺口", "10-59", "L", "用途推测和证据缺口/museum/lens", "May hold oil/May hold food", "oil traces/food remains", "~No oil test~ is recorded.", "~No food remains~ are reported.", "两条推测分别还缺对应证据，不能把未检验当成已证实。"],
    ["english.bnu-nine-upper-separate-sharing-from-buying-recycled", "根据英语购物建议分辨共享、延长使用和购买再生制品的不同作用", "10-60", "F1", "选择延长使用寿命的做法/Share/Buy", "Borrow/Repair/Recycled", "Use together/Make it last/Choose reused material", "Repair helps it last longer.", "Borrowing means buying new.", "共用、修理和选择再生材料的作用不同。"],
    ["english.explain-water-control-through-a-process-chain", "用英语沿分水路径解释水利设施的作用", "10-61", "F1", "分水路径的中间环节/Source/Goal", "River/Channel/Fields", "Water arrives/Divides the flow/Water for crops", "The channel directs water.", "The fields supply the river.", "按水流箭头看中间通道如何把来水引向田地。"],
    ["english.fltrp-nine-upper-distinct-money-values", "用英语消费情境说明金钱用途和无法只用价格衡量的价值", "10-62", "L", "价格与个人价值/work/people", "Price tag/Memory", "cost/meaning", "It ~cost~ two dollars.", "It ~reminds me of home~.", "价格可以比较开销，回忆说明物品的个人意义。"],
    ["english.fltrp-wusi-nine-distinct-course-fit", "按英文成长课程简介把课堂活动与希望提高的能力对应", "10-63", "L", "成长课程 · 活动与目标/people/page", "Team game/Diary", "cooperate/reflect", "Players must ~work together~.", "I ~look back~ on my day.", "课程活动与希望发展出的能力分开，将目标对回做法。"],
    ["english.fltrp-wusi-nine-distinct-used-purpose", "在英语设施介绍中区分用途和习惯于做某事", "10-64", "L", "同样的 used to 如何区分？/work/people", "is used to cut/is used to it", "purpose/habit", "This tool is used ~to cut~.", "I am ~used to it~ now.", "前者是工具被用来做什么，后者表示已经习惯。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-gadget", "根据英文用途说明选出能完成任务的发明", "10-65", "L", "按工作要求选工具/clock/lens", "Timer/Lens", "measure time/magnify", "How long did it ~take~?", "Make small print look ~bigger~.", "计时和放大都需对应明确的任务。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-orbit", "从英文卫星介绍判断用途与获得的信息是否匹配", "10-66", "L", "卫星资料提供哪类信息？/sun/map", "Weather/Navigation", "cloud cover/position", "This image shows ~clouds~.", "The receiver finds our ~location~.", "天气图像与定位服务提供的信息类型不同。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-space-benefit", "区分英语太空访谈中已经实现与仍有可能的用途", "10-67", "L", "已用与设想/screen/night", "We use/We might", "in service/possibility", "We ~use~ this camera today.", "We ~might~ build a bigger one.", "情态词影响能否把设想写成现有功能。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-specs", "从英语展会书面对话区分已展示功能与附赠物品", "10-68", "L", "展会里的功能和附赠品/screen/work", "Tracks time/Free case", "feature/extra item", "The watch ~records~ each lap.", "A case ~comes with it~.", "记录时间是功能，表盒是附赠的物品。"],
    ["english.pep-nine-upper-distinct-exhibit-user-function", "读英文展品问答区分服务对象与具体功能", "10-69", "L", "展品说明回答哪类问题？/people/clock", "For whom?/What for?", "users/purpose", "~Young readers~ use it.", "They use it ~to keep time~.", "第一个问题找人，第二个找用途。"],
    ["english.sflep-nine-lower-define-a-tool-by-class-and-function", "用类别名和 which 从句为英文工具词条写功能定义", "10-70", "L", "用 which 补工具定义/page/work", "A pen/A clip", "writes/holds papers", "A tool ~which writes~ in ink.", "A tool ~which holds~ pages together.", "先给类别名，再用 which 从句说明特有的功能。"],
    ["english.sh9-food-read-part-to-function-links-within-an-english-food-information-panel", "按英语信息图连起食物分类、示例与说明功能", "10-71", "F1", "食物信息图 · 找到实例/Class/Use", "Fruit/Apple/Example", "Broad group/One kind of fruit/Makes the class clear", "An apple illustrates fruit.", "Fruit is one kind of apple.", "类名范围较大，苹果是用来帮助说明的例子。"],
    ["english.sh9-ideas-respond-with-a-concrete-application-after-a-definition-question", "读清应用提问并用具体用途回答", "10-72", "L", "按提问目的选择回答/screen/clock", "What for?/When?", "to read/at noon", "I use the app ~to read~.", "I use the app ~at noon~.", "问用途给出动作，问时间给出时点。"],
    ["english.shanghai-wusi-nine-upper-distinct-design", "从英文古建筑段落提取部件设计与实际作用", "10-73", "L", "建筑部件的作用/museum/map", "Eaves/Gate", "shed rain/allow entry", "The roof edge ~sheds rain~.", "People ~enter~ through it.", "从部件名和具体动作搭配确定建筑功能。"],
    ["english.weigh-a-materials-useful-service-and-environmental-cost", "用英语比较材料提供的功能与处理负担", "10-74", "L", "材料的功能与处理负担/work/plant", "In use/After use", "protect/remove waste", "The wrap ~protects the glass~.", "We must ~deal with the waste~.", "包装有保护作用，使用后产生的处理任务属于另一阶段。"]
  ].forEach(install);
  [
    ["english.jieli4-review2-choose-a-home-caption-supported-by-the-action-drawn", "以虚拟图卡写居家活动图注，只报告图里有证据的事", "11-0", "T10", "Photo B · 可见动作/Action/Room", "Photo A/reads/study", "Photo B/cooks/kitchen", "Jo is cooking.", "Jo loves cooking.", "正在做饭是可见动作，“喜欢”还需本人说明。"],
    ["english.organize-learned-english-phrases-in-a-labelled-chart", "用有类别和层次的图表整理学过的英语表达", "11-1", "T01", "Greeting 下的正式表达/Informal/Formal", "Greeting/Hi/Good day", "Thanks/Ta/Thank you", "Good day is a greeting.", "Thank you is a greeting.", "先选问候类别，再从正式一栏取表达。"],
    ["english.beijing-six-upper-distinguish-a-family-plan-from-an-alarm", "分清英语消防图文中的日常准备和安全地点求助", "11-2", "T10", "图卡中哪一项属于求助？/Action/When", "Plan/check exits/daily", "Help/call for help/once safe", "The help card says to call.", "Check exits on the help card.", "这里只核对英文卡片分类，求助栏和日常准备栏用途不同。"],
    ["english.fltrp-eight-lower-distinct-seasonal-adaptation", "从英语自然规律图表匹配季节条件、做法和益处", "11-3", "T11", "Dry season · 益处/Action/Benefit", "Wet/store rain/save water", "Dry/use mulch/less loss", "Mulch helps limit water loss.", "Mulch stores rain in a tank.", "按季节同一行连读条件、动作和效果。"],
    ["english.shanghai-wusi-nine-upper-distinct-booklet", "按英文民俗电子册的栏目筛选图文材料", "11-4", "T11", "Crafts 栏目的配图/Text/Photo", "Food/recipe/soup", "Crafts/weaving/basket", "A basket illustrates weaving.", "Soup illustrates weaving.", "先看电子册栏目再选图，篮子和编织属于同栏。"],
    ["english.colour-key-read-map-symbol", "用英文图例理解题设中颜色符号的作用", "11-5", "T00", "图例 · 蓝色的意义/Means/Example", "Blue/water/lake", "Green/trees/park", "Blue stands for water here.", "Blue always means a park.", "本图蓝色表示水域，要按给出的图例解释。"],
    ["english.keep-usual-clothing-and-todays-outfit-in-separate-captions", "给日常穿着和当天照片分别配英文说明", "11-6", "T01", "今天照片里的上衣/Usually/Today", "Top/T-shirt/shirt", "Shoes/white/brown", "He has a shirt on today.", "He usually wears a shirt.", "Today 对应眼前照片，不能把今天的穿着换成日常习惯。"],
    ["english.pep7-clubs-copy-ad-fields-without-changing-their-owner-or-purpose", "核对招募卡表格中的地点、联系对象和时刻是否串栏", "11-7", "T11", "Music · 联系谁？/Place/Call/Time", "Film/Hall/Jo/4 pm", "Music/Room 2/Lee/3 pm", "Call Lee about music.", "Call Jo at three for music.", "同一行查齐地点、联系人和时间，避免把电影组联系人移过来。"],
    ["english.bj-three-lower-report-one-day-from-an-english-weather-week", "按城市和星期从英文周表选出当天的播报句", "11-8", "T10", "York · Monday/Mon/Tue", "Bath/sunny/foggy", "York/wet/dry", "York will be wet on Monday.", "York will be dry on Monday.", "先定城市，再落在星期一这一列。"],
    ["english.pep-three-lower-distinct-meal-plan", "在英文一日餐盘计划中把餐次、物品和介绍句对齐", "11-9", "T01", "Lunch · 饮品/Food/Drink", "Lunch/rice/milk", "Dinner/noodles/water", "I have milk for lunch.", "I have water for lunch.", "同一餐次一行，milk 才是午餐的饮品。"],
    ["english.read-a-parallel-daily-schedule-by-person-and-period", "在双人英语作息表中分别对准人物和晨晚时段", "11-10", "T11", "Jo · 晚间安排/Morning/Evening", "Sam/run/draw", "Jo/sing/read", "Jo reads in the evening.", "Sam reads in the morning.", "人物和时段都对齐，交点才是 read。"],
    ["english.jieli4-watch-search-a-possession-grid-for-an-item-or-item-pair", "在人物物品表里按所问条件查一位或多位持有人", "11-11", "T10", "除 May 外谁也有风筝？/Kite/Bat", "May/yes/no", "Bo/yes/yes", "Both have a kite.", "Only Bo has a kite.", "沿 Kite 一列继续检查第二人，不能在第一个 yes 就停下。"],
    ["english.pep-four-upper-original-overlap", "把两位朋友的共同爱好填进交叠圈", "11-12", "V1", "两人都爱什么？/Mia/Jo", "Dance/Swim/Paint", "Mia only/Both friends/Jo only", "They both enjoy swimming.", "They both love painting.", "交叠区表示共有，右侧单独区域只属于 Jo。"],
    ["english.pep-four-upper-original-survey-cell", "把英语家庭活动调查的勾记在正确一格", "11-13", "T01", "母亲是否读书？/Run/Read", "Mum/—/✓", "Dad/✓/—", "Mum reads.", "Dad reads.", "勾在 Mum 行、Read 列。短横在这张表代表未选。"],
    ["english.picture-caption-matching", "用图注里的动作和对象核对图文", "11-14", "T11", "图 B · 动作的对象/Action/Object", "A/wash/car", "B/water/flowers", "She waters flowers.", "She washes flowers.", "图 B 的 water 在动作列中作动词，和 flowers 配对。"],
    ["english.read-sports-results-with-event-and-team", "按运动项目和队名查英语成绩并核对更新", "11-15", "T11", "新版赛果 · Red 的跳高/Old/New", "Blue/105 cm/110 cm", "Red/110 cm/115 cm", "Red now has 115 cm.", "Red still has 110 cm.", "New 指向更新后的记录，不能沿用 Red 的旧值。"],
    ["english.trace-an-english-clothing-material-to-its-origin", "根据英语材料图解说明衣物原料来自哪里", "11-16", "F0", "围巾原料的来源/Source/Wear", "Sheep/Wool/Scarf", "Animal source/Fibre/Finished item", "The wool comes from sheep.", "The wool comes from a scarf.", "逆着加工顺序从围巾追到羊毛和来源动物。"],
    ["english.beijing-five-lower-cross-a-seller-column-with-the-right-stall-label", "按摊主列和项目行找准英语集市表里的一格", "11-17", "T01", "大集 · Ana 的价格/Ali/Ana", "Price/$2/$3", "Item/cups/toys", "Ana charges three dollars.", "Ali charges three dollars.", "这次人物在列头。先锁定 Ana，再和 Price 行相交。"],
    ["english.beijing-five-lower-pair-seed-travel-with-the-reason-it-works", "把英语种子旅行图中的传播方式和原因对上", "11-18", "T10", "哪种结构帮助随风传播？/Feature/Travel", "A/hooks/animals", "B/wings/wind", "Wings help seed B travel.", "Hooks carry B in the wind.", "B 的 wings 和 wind 在同一行，钩刺是另一例。"],
    ["english.beijing-five-upper-cycle-of-four-season-openings", "沿英语节气图的箭头读四季开始和农事线索", "11-19", "F1", "沿图查开春后的农事/Season/Benefit", "Spring/Sow/Grow", "Warmer days/Plant seeds/New shoots", "Sowing follows spring here.", "Sowing comes after growth.", "按题图从季节到农事再到生长结果，范围只限这幅图。"],
    ["english.beijing-five-upper-separate-a-map-clue-from-its-location", "分辨英语地图对话中的所在洲和轮廓联想", "11-20", "T00", "地图上的大洲标注/Label/Looks like", "Site A/Asia/a leaf", "Site B/Africa/a fan", "Site A is marked in Asia.", "Site A is on Leaf Island.", "Looks like 记录形状联想，Label 才给地理标注。"],
    ["english.jieli5a-food-enter-both-items-from-one-lunch-answer-in-the-right-row", "把一位同学所选的两项午餐写进同一人一行", "11-21", "T11", "Ali 的两项午餐/Main/Side", "Jo/soup/apple", "Ali/rice/peas", "Ali chose rice and peas.", "Ali chose rice and an apple.", "从 Ali 行连续读两格，别把 Jo 的配菜换进去。"],
    ["english.jieli5a-fruit-label-family-preferences-with-a-picture-key", "按家庭成员与图例写喜好，保留亲属说话视角", "11-22", "T01", "我姐姐喜欢什么？/Tea/Milk", "My sister/—/✓", "My uncle/✓/—", "My sister likes milk.", "My uncle likes milk.", "保留说话人的 my，按勾号确定饮品。"],
    ["english.jieli5a-life-report-one-shared-current-activity-and-leave-other-people-separate", "从家人活动表认出同一动作由哪两个人共享", "11-23", "T10", "和爸爸同样做饭的人/Cook/Draw", "Dad/yes/no", "Aunt/yes/yes", "Dad and my aunt both cook.", "They both draw.", "两人在 Cook 列都有 yes，Draw 只有一人。"],
    ["english.jieli5a-rev-check-a-club-members-name-day-and-choice-in-the-same-survey-row", "按报名者核对同一行的社团名和星期", "11-24", "T01", "Lea 报名的星期/Club/Day", "Lea/art/Fri", "Leo/music/Mon", "Lea does art on Friday.", "Lea does music on Monday.", "姓名只有末字母不同。锁定 Lea 后再横读。"],
    ["english.jieli5b-facility-check-the-label-and-the-map-legend-before-answering-yes", "根据图例与门牌共同核实学校是否有该设施", "11-25", "T11", "L 代表图书馆 · 门牌位置/Sign/Door", "Gym/G/1", "Library/L/3", "The library is at Door 3.", "The gym is at Door 3.", "用 L 的图例确认设施，再同一行找门牌号。"],
    ["english.jieli5b-hobby-correct-a-survey-cell-by-reading-the-name-row-and-hobby-column", "按姓名行和兴趣列核对调查表的勾选", "11-26", "T10", "Kim 勾选了画画吗？/Art/Chess", "Bo/—/✓", "Kim/✓/—", "Kim chose art.", "Bo chose art.", "交点的勾属于 Kim，不属于上一行的 Bo。"],
    ["english.jieli5b-sign-keep-a-here-prohibition-limited-to-the-zone-shown-by-the-sign", "用 here 和位置图例限定禁止牌的适用区域", "11-27", "T00", "here 所指区域 · 禁令/Sign/Area", "Here/no bikes/path", "There/no dogs/lawn", "No bikes on this path.", "No bikes anywhere in town.", "here 的限制只落在图例标明的这条路。"],
    ["english.pep-five-upper-original-forecast-cell", "按城市与日期交叉查找预报", "11-28", "T01", "Bath · 五月二日/May 1/May 2", "Bath/dry/rain", "Leeds/rain/wind", "Rain in Bath on May 2.", "Wind in Bath on May 2.", "同一天先核对城市，不能横跨到 Leeds。"],
    ["english.read-a-weekday-and-time-slot", "按星期和时刻交叉查找英语课表", "11-29", "T11", "Tuesday · 十点/9 am/10 am", "Mon/music/art", "Tue/maths/English", "English starts at ten on Tuesday.", "English starts at nine on Tuesday.", "时间在列头，Tuesday 是行名。"],
    ["english.tell-which-part-of-a-plant-an-english-food-text-uses", "按英语图文辨别食用或加工用到的植物部位", "11-30", "T10", "制糖所用部位/Part/Use", "Tea/leaf/drink", "Cane/stem/sugar", "The stem is used for sugar.", "The tea leaf is used for sugar.", "从用途找到 Cane 行，再向左追到部位。"],
    ["english.beijing-six-lower-follow-the-energy-source-in-a-picture-chain", "读英语能量图示时从用具追到图中标明的来源", "11-31", "F0", "图中灯的能源起点/Source/Device", "Sun/Panel/Lamp", "Light energy/Makes electricity/Uses electricity", "The chain begins with sunlight.", "The chain begins with the lamp.", "用具在末端，沿图反查源头才是太阳光。"],
    ["english.chores-frequency-key", "按图例写出做家务的频率", "11-32", "T01", "图例 · 每星每周一次/Who/Stars", "Wash up/Ana/★★★", "Sweep/Ben/★", "Ana washes up three times a week.", "Ana washes up three times a day.", "数三颗星并保留图例的每周单位。"],
    ["english.energy-picture-sort-natural-source-and-using-device", "把英语用能图里的自然来源和使用设备分开", "11-33", "F2", "图中哪个是用电设备？/Nature/Use", "Wind/Turbine/Fan", "Natural source/Generator turns/Uses electricity", "The fan uses electrical energy.", "The wind is an appliance.", "wind 是来源，fan 是装置，箭头表示图里的转换和使用。"],
    ["english.fj6b-bye-p67", "根据班级出游回忆检查照片说明", "11-34", "T11", "出游照 B · 做了什么？/Where/What", "A/park/swim", "B/hill/walk", "We walked on the hill.", "We swam on the hill.", "B 行的地点和动作要成对读出。"],
    ["english.fltrp-wusi-six-lower-distinct-plan-ticks", "读取英文一周行动计划中的任务列和星期行", "11-35", "T00", "每周计划 · 周一任务/Task/Where", "Mon/read/library", "Fri/play/field", "Read on Monday.", "Play on Monday.", "锁定 Mon 后看 Task，地点一列只补充在哪里做。"],
    ["english.fltrp-wusi-six-lower-distinct-rating-grid", "对照英文星级表判断同一运动的不同评价", "11-36", "T10", "哪位给足球评了三星？/Football/Tennis", "Jay/★★/★★★", "Kit/★★★/★", "Kit rates football higher.", "Jay rates football higher.", "同一运动沿一列比较，不能混用网球评分。"],
    ["english.jieli6b-plan-p23", "把调查表一行转述为完整行程", "11-37", "T11", "Lin 的目的地/How/Where", "May/bus/park", "Lin/train/lake", "Lin takes the train to the lake.", "Lin takes the bus to the lake.", "同一行把人名、交通方式和终点连成行程。"],
    ["english.pep-six-upper-original-scrapbook-dates", "让剪贴簿的图注与游览日期相符", "11-38", "T01", "照片 A · 拍摄日期/Site/Date", "A/fort/June 3", "B/lake/June 5", "We saw the fort on June 3.", "We saw the fort on June 5.", "用照片编号定位，日期要和对应地点配对。"],
    ["english.shanghai6-map-key-and-design-reason", "从英文社区图的标注分清设施位置和设计理由", "11-39", "T00", "公园的具体位置/Position/Why", "Park/by homes/access", "Shop/near gate/deliveries", "The park is by the homes.", "Access is the park's location.", "Position 说明在哪里，Why 解释设计原因。"],
    ["english.yilin-6u-poster-team", "根据海报草图和对话核实图文分工", "11-40", "T11", "海报 · 谁负责标题文字？/Picture/Title", "Draft/Bo/Jo", "Agreed/Jo/Bo", "Bo writes the agreed title.", "Jo writes the agreed title.", "先分清草图和确认分工，再找到标题栏。"],
    ["english.atlas-index-english-place-scope-and-aliases", "用层级与别名核对英文地图索引", "11-41", "T01", "City A 的别名/Area/Alias", "City A/East/Bay Town", "City B/West/Hill City", "Bay Town is another name for A.", "East is another name for A.", "Area 是上位区域，Alias 才是同一地点的别称。"],
    ["english.compare-proportion-and-order-in-a-deep-time-model", "用英语地球时间模型描述先后与比例", "11-42", "F1", "假设 10 格为整段 · 中点/Start/End", "0/5/10", "Earlier/Half the model/Later", "Five is halfway on this scale.", "Five comes after ten.", "这是题设的等分时间轴，不能直接把一格读成年份。"],
    ["english.fltrp-seven-upper-distinct-factory-voice", "将英文植物拟人短文中的工人和车间还原为图文信息", "11-43", "T01", "拟人图中的车间指哪里？/Story/Real part", "Workshop/kitchen/leaf", "Pipe/straw/stem", "The leaf is the workshop.", "The stem is the workshop.", "找比喻和真实部位在同一行的对应关系。"],
    ["english.pep-seven-lower-distinct-zoo-legend", "将英语动物园图例、分区和导览路线对齐", "11-44", "F1", "入口到湖边先经过哪区？/Gate/Lake", "Start/Birds/Water", "Enter here/Feather sign/Lake stop", "Pass the bird area first.", "Start at the lake.", "向右沿路线读，羽毛图标对应鸟区。"],
    ["english.performance-advert-price", "按场次和观众身份读取演出票价", "11-45", "T10", "晚场 · 学生票/Student/Adult", "Day/$3/$6", "Night/$5/$9", "A student pays five at night.", "A student pays nine at night.", "先辨别场次，再看观众身份。九元对应成人。"],
    ["english.read-an-english-food-text-by-keeping-a-diagram-example-and-its-group-apart", "按英文图例分清类名、例项与图外项目", "11-46", "T00", "图例里属于 Fruit 的例子/Shown/Outside", "Fruit/pear/apple", "Drink/water/milk", "Pear is shown under Fruit.", "Apple is pictured here.", "同一类里的词也要区分图中例项和图外补充。"],
    ["english.sflep-seven-lower-separate-a-sporting-response-from-the-final-score", "用英语赛事表分清临场应对、比赛结果和赞誉依据", "11-47", "T01", "为何称赞 Red？/Result/Praise", "Red/lost/teamwork", "Blue/won/speed", "Red was praised for teamwork.", "Red was praised for winning.", "比赛名次和称赞理由分列，失利一方也可因合作受到肯定。"],
    ["english.she54-seven-lower-distinct-visible-wildlife", "用英文动物照片说明区分看得见的特征和猜测", "11-48", "T10", "图 B · 有把握的特征/Visible/Guess", "A/long tail/afraid", "B/white fur/cold", "The animal has white fur.", "The animal must be cold.", "颜色可见，是否冷是推测。"],
    ["english.yilin-seven-lower-distinct-landscape-chart", "按英文景观导图区分水流信息与植被特征", "11-49", "T11", "Valley · 植被/Water/Plants", "Ridge/stream/grass", "Valley/river/trees", "Trees grow in the valley.", "Grass covers the valley.", "先对地貌分区，再查 Plants 一列。"],
    ["english.yilin-seven-upper-distinct-clothing-grid", "从英文服饰搭配表提取同一件衣物的颜色和特点", "11-50", "T01", "红外套的特点/Colour/Feature", "Coat/red/warm", "Shirt/blue/light", "The red coat is warm.", "The red coat is light.", "颜色和特点来自同一件衣服。"],
    ["english.bnu8l-trace-animal-message-source-carrier-and-receiver-in-an-english-diagram", "把英语动物信号材料按发出、传递和接收三个环节读成图", "11-51", "F1", "信号如何传到同伴？/Sender/Receiver", "Bird A/Sound/Bird B", "Calls/Sound travels/Hears the call", "Sound carries the signal.", "Bird B sends this call.", "中间环节表示传播，起点和终点分别是发出者和接收者。"],
    ["english.explain-a-local-water-system-with-flow-and-limits", "用英语图解地方输水系统的路径、作用与限制", "11-52", "F1", "水走哪段通道？/Source/Field", "Spring/Canal/Crop", "Water starts/Flow slows if blocked/Water for crops", "The canal carries spring water.", "Water starts at the crop.", "供水图从泉眼到田地，通道堵塞会影响这张图中的输送。"],
    ["english.fltrp-eight-upper-distinct-recovery-columns", "按英语人物图表区分恢复过程与如今的活动", "11-53", "T10", "现在日常做什么？/Activity/Aim", "Recovery/walk/rebuild", "Now/coach/teach", "She coaches now.", "She is still only learning to walk.", "恢复过程和当前活动位于不同时段。"],
    ["english.fltrp-wusi-eight-upper-distinct-precise-options", "依据英文图表说明补全成对的选择问句", "11-54", "T11", "Jo 的另一个备选项/Option A/Option B", "Ben/swim/skate", "Jo/read/draw", "Will Jo read or draw?", "Will Jo read or skate?", "同一行两个可选项用 or 相连，别借用另一人的选项。"],
    ["english.ljpep-eight-upper-distinct-family-checklist", "核对英文风雨经历表中两户家庭各自做过的事", "11-55", "T01", "风雨过后 Kim 一家做了什么？/Before/After", "Kim/packed/cleaned", "Liu/called/returned", "The Kims cleaned up afterwards.", "The Kims returned afterwards.", "锁定家庭和阶段，读 After 列。"],
    ["english.match-an-english-chart-type-to-its-communicative-purpose", "按英文图表名称和信息任务选用图表", "11-56", "T10", "呈现变化趋势用哪种图？/Chart/Purpose", "Shares/pie/parts", "Trend/line/change", "Use a line chart for a trend.", "Use a pie chart for this trend.", "本表把随时间变化分给折线图，把组成分给饼图。"],
    ["english.nature-visitor-description-match-feature-and-evidence", "用地图及说明卡写有依据的英语景观导览", "11-57", "T00", "沿哪一侧看峡谷？/Side/Feature", "Gorge/east/cliffs", "Lake/west/island", "Look east for the gorge.", "The gorge lies west of us.", "按当前图上的 east 说明方向，悬崖描述景观。"],
    ["english.pep-eight-upper-distinct-bee-map-branches", "从英文蜜蜂导图中分开生物作用与面临的问题", "11-58", "T11", "蜜蜂面临哪类问题？/Category/Example", "Role/benefit/pollination", "Risk/problem/less habitat", "Loss of habitat is a risk.", "Pollination is the listed risk.", "作用和问题分支不同。传粉归入作用。"],
    ["english.pep-eight-upper-distinct-forecast-comparison", "用英文预测表逐项核对两人看法是否相同", "11-59", "T01", "两人对 Bus 的预测一致吗？/Rail/Bus", "Tom/more/less", "An/less/less", "Both predict less bus travel.", "They agree on both forms.", "沿 Bus 比较，两人同为 less；Rail 一列的看法不同。"],
    ["english.pep-eight-upper-distinct-partners-habit-strength", "在英文同伴比较图中分清日常习惯和能力长处", "11-60", "T10", "Jo 的日常习惯/Habit/Skill", "Kim/runs/draws", "Jo/reads/swims", "Jo regularly reads.", "Jo regularly swims.", "Skill 只表明会做，Habit 才说明经常做。"],
    ["english.sh8-appendix-venn-compare-only-confirmed-shared-features", "用英语韦恩图核对明确共有的特征", "11-61", "V1", "两边都具有的特点/A/B", "Quiet/Fast/Tall", "A alone/Both A and B/B alone", "Both are fast.", "Both are tall.", "只把交集里的 Fast 用在 both 后面。"],
    ["english.sh8-wildlife-use-a-confirmed-image-key-before-reusing-an-animal-caption", "依据图签确认证据来自哪一个动物图例", "11-62", "T10", "图签 B · 证据来自哪幅图？/Animal/Sign", "A/fox/tracks", "B/owl/feather", "B shows the owl example.", "A shows the owl example.", "图签与对象同一行。再检查它的说明是否也一致。"],
    ["english.she-eight-lower-distinct-costume-description", "按英语演出服装图注同时核对颜色、花纹与配件", "11-63", "T12", "蓝色条纹服 · 配件/Colour/Print/Extra", "A/red/spots/belt", "B/blue/stripes/hat", "The blue striped suit has a hat.", "It has a belt and spots.", "三栏要同时匹配，红衣的腰带不能挪给蓝衣。"],
    ["english.she54-eight-upper-distinct-service-map", "用英文信息图配对数字设备、使用者与收到的信息", "11-64", "T11", "手表使用者收到什么？/User/Message", "Phone/Ben/a text", "Watch/Ana/a time alert", "Ana gets a time alert.", "Ben gets the watch alert.", "按设备同一行读出使用者和收到的信息。"],
    ["english.sports-preview-boundary", "从运动主题的图文线索提出可验证的预测", "11-65", "T01", "题图 · 要检验哪项预测？/Clue/Test", "Race/training/time", "Fans/noise/count", "Will the runner finish sooner?", "Will the runner become famous?", "可以比较跑步时间来检验速度预测，图里没有名气指标。"],
    ["english.yilin-eight-lower-practice-route-axis", "按英语出行表的目的和年代配对交通方式", "11-66", "T10", "较晚时期 · 上学方式/School/Trips", "1970/walk/bus", "2020/bike/train", "In 2020 they cycled to school.", "In 2020 they took a train to school.", "信息来自题设行程。年份相同还要选 School 列。"],
    ["english.apply-a-food-guidance-graphic-to-a-checkable-meal-plan", "用英语膳食图例核对类别、时间单位和餐单调整", "11-67", "T11", "菜单图例 · 水果的记录单位/Item/Unit", "Grain/rice/meal", "Fruit/pear/day", "Count the pears by day here.", "Count pears per meal here.", "这是记录规则，先找到类别，再看每餐还是每天。"],
    ["english.bnu-nine-upper-index-a-festival-plan-by-class-and-event", "从英文艺术节听记表的班级列和活动行定位片名与题材", "11-68", "T01", "戏剧行 · 乙班的片名/Class A/Class B", "Drama/The Gate/The Key", "Nature/Wild Isles/Rain", "Class B chose The Key for drama.", "Class B chose Rain for drama.", "乙班是一列，戏剧是一行。两者交点才是所需片名。"],
    ["english.fltrp-nine-upper-distinct-heritage-branches", "按英语图解区分历史展示方式与各自实例", "11-69", "T10", "展览的互动形式用什么？/Example/Topic", "Case/coin/trade", "Hands-on/model/homes", "Visitors can use a model.", "The coin is the hands-on example.", "陈列柜和动手区给了不同例项，不能只看历史主题。"],
    ["english.shanghai-wusi-nine-upper-distinct-buildings", "从英文建筑照片说明推断建筑能满足的需要", "11-70", "T11", "哪项需要与遮阳顶相配？/Feature/Need", "Entry/ramp/access", "Yard/canopy/shade", "The canopy can offer shade.", "The canopy provides a ramp.", "结构和可能用途要对应。图示支持 can 这样的有限推断。"],
    ["english.shanghai-wusi-nine-upper-distinct-growing", "用英文照片说明区分成长的表现与猜想", "11-71", "T10", "成长照片 B · 实际表现/Seen/Guess", "A/reads/brave", "B/ties shoes/proud", "The child ties shoes.", "The child must feel proud.", "自行系鞋带是有图注支持的动作，心情仍待确认。"],
    ["english.she54-nine-lower-sport-scene", "结合英文照片说明中的场地与动作辨认运动", "11-72", "T11", "球场照片 B · 动作/Place/Action", "A/pool/swim", "B/court/serve", "The player serves on a court.", "The player swims on a court.", "场地和动作相互印证，不能把泳池里的动作带到球场。"]
  ].forEach(install);
  [
    ["english.fltrp-eight-lower-distinct-advice-pair", "在英语邮件摘要中把困难与对应建议配成一组", "12-0", "0", "给遗忘物品的困难配建议/work", "I often ~forget my lunch~.", "My friend is late for school.", "Pack it the night before.", "Catch an earlier bus.", "只回应来信人的午餐问题，公交建议更适合另一件事。"],
    ["english.yilin-5u-neighbor-step", "从邻里来信追踪建议和双方的后续行动", "12-1", "1", "记录邻居已经采取的行动/people", "I suggested we ~share the gate~.", "The neighbours ~made a timetable~.", "They made a schedule.", "I offered an idea.", "建议是第一步。后续实际行动要保留执行者。"],
    ["english.follow-a-problem-suggestion-and-response-in-an-english-message", "在英语短文和回信中配对困难、建议与实际跟进", "12-2", "1", "找回信里的实际跟进/book", "“Try reading in pairs.”", "“We ~tried it on Monday~.”", "They gave it a try.", "They only got advice.", "tried 和具体日期表明建议已经实施。"],
    ["english.sh9-better-me-label-empathy-understanding-advice-and-closing-in-a-reply", "辨认英文回信中的同理、复述问题、建议和结尾", "12-3", "0", "找表示理解的开头/chat", "“That ~sounds hard~.”", "“Make a list. ~Best wishes~.”", "I see how hard it is.", "Write it down.", "复述感受能表达理解，命令式才是下一步建议。"],
    ["english.fltrp-wusi-seven-lower-distinct-modal-context", "用英语复习短文中的理由判断建议是否需要否定", "12-4", "0", "按理由决定是否加否定/book", "~Noise~ keeps me from reading.", "I have a pencil and paper.", "Don't play loud music.", "Play loud music.", "噪音干扰阅读，建议应减少噪音，所以加否定。"],
    ["english.pep-three-lower-distinct-animal-menu", "读英文动物餐桌故事时分清每个角色的饮食建议", "12-5", "1", "给兔子选故事中的食物/animal", "The cat says, “Fish for me!”", "The ~rabbit~ asks for ~leaves~.", "Offer it leaves.", "Give it fish.", "先找说话角色再匹配食物。这里按故事台词选择。"],
    ["english.beijing-five-lower-match-a-study-strategy-to-a-specific-difficulty", "用英语说明为哪种学习困难试了什么办法并核对效果", "12-6", "1", "找检验方法效果的记录/book", "I used cards for ~new words~.", "I ~recalled eight~ instead of four.", "Recall rose by four.", "I used word cards.", "使用卡片是方法，前后记住的数量才用来核对效果。"],
    ["english.follow-conditional-english-habit-advice-for-the-right-person", "听英语生活建议时保留适用人、条件和时段", "12-7", "0", "保留建议的对象和时段/clock", "~New pupils~ can ask ~at lunch~.", "Parents can email after school.", "Ask at lunch if new.", "All can ask any time.", "只对新同学说的午间安排不能推广给所有人。"],
    ["english.jieli5a-time-distinguish-the-obstacle-and-the-response-in-a-picture-story", "从图画故事分开角色的困难和后来采取的办法", "12-8", "1", "图画结尾用的办法/road", "Bo couldn't ~find the gate~.", "He ~followed the arrows~.", "Follow the signs.", "Get lost.", "迷路是困难，顺着箭头走是解决办法。"],
    ["english.pep-five-upper-original-advice-examples", "区分生活建议和举出的例子", "12-9", "0", "摘录一般建议/plant", "~Spend time outside~ each day.", "~For example~, walk in the park.", "Go outdoors daily.", "Only walk in parks.", "for example 引出做法之一，没有限制只能在公园。"],
    ["english.pep-five-upper-original-letter-place", "按来信中的地点找准需要解决的问题", "12-10", "1", "图书室来信该处理哪件事？/book", "It's cold in the hall.", "The ~library~ has ~no seats~ left.", "Add reading seats.", "Heat the hall.", "地点是题目条件，把建议留给图书室。"],
    ["english.pep-five-upper-original-offer-one-step", "针对同伴眼前的困难提出一项帮助", "12-11", "1", "回应现在遇到的困难/map", "I had a map yesterday.", "I ~can't find Room 2~ now.", "I'll show you the way.", "Buy a map next year.", "now 指眼前需要，可以提出带路。"],
    ["english.pep-five-upper-original-should-habit", "用 should 回应同伴关于生活习惯的提问", "12-12", "0", "用 should 回应习惯问题/night", "“I ~stay up late~. Any ideas?”", "“I have a blue clock.”", "You should go to bed earlier.", "You should buy a clock.", "针对晚睡提出作息建议。时钟颜色与困难无关。"],
    ["english.pep-five-upper-original-who-to-ask", "按学校建议判断什么时候向谁求助", "12-13", "0", "按校内通知选求助人和时间/people", "~At break~, ask the ~duty teacher~.", "The office opens at four.", "Teacher at break.", "Office at break.", "把同一条通知中的时间和对象一起写出。"],
    ["english.beijing-six-upper-separate-a-bike-incident-from-advice", "把英文骑行情境中的已发生事件和安全建议分开", "12-14", "1", "抄下骑行建议/road", "I ~rode~ along the path.", "“~Slow down~ at the gate.”", "Go slowly at the gate.", "I rode on the path.", "祈使句提出建议，过去时讲已经发生的事。"],
    ["english.energy-advice-less-after-an-action-keeps-the-same-object", "从 drive less 一类英语建议读出哪种行动变少", "12-15", "0", "什么行动应变少？/road", "“~Drive less~ for short trips.”", "“We can ~walk more~.”", "Less driving.", "Less walking.", "less 修饰 drive，第二句的 more 和 walk 相连。"],
    ["english.energy-discussion-tell-advice-from-a-possible-action", "听读英语用能讨论时分辨总体建议和可选做法", "12-16", "0", "找节能的总体建议/sun", "“Let's ~use less power~.”", "“We ~could~ switch off a lamp.”", "Save energy.", "Only change one lamp.", "could 说明可选做法，总目标是少用电。"],
    ["english.fj6b-care-p13", "在安慰后补足一个可行动的建议", "12-17", "1", "在安慰之后补一步行动/chat", "“It'll be OK.”", "“I ~can't start my letter~.”", "Write a greeting first.", "Don't worry.", "再次安慰还没有给出做法，先写称呼就能开始。"],
    ["english.fj6b-help-p10", "给搬东西的人提出帮助", "12-18", "0", "主动提出搬运帮助/work", "“These ~boxes are heavy~.”", "“The room is blue.”", "Shall I carry one?", "What colour is it?", "Shall I 主动提出可以实施的帮忙行动。"],
    ["english.fj6b-party-p58", "用英语向伙伴提出建议", "12-19", "1", "邀请同伴一起想办法/people", "“We are on the same team.”", "“We ~need a place to meet~.”", "Let's meet by the gate.", "I met Tom yesterday.", "Let's 加地点构成共同提议，过去经历不能解决碰面地点。"],
    ["english.fj6b-party-p63", "检查建议里是否有具体行动", "12-20", "0", "选能马上执行的步骤/book", "“Where can I ~write my plan~?”", "“Good planning matters.”", "List tasks on a page.", "Be a better planner.", "动作和落笔位置都具体，评价性口号还不好照做。"],
    ["english.jieli6a-record-two-suggestions-for-one-speakers-problem", "整理英语建议表时保留同一困难的多条对策", "12-21", "1", "同一困难有几种对策？/clock", "“I keep missing the bus.”", "“~Set an alarm or leave earlier~.”", "Two possible actions.", "One action only.", "or 连着设闹钟和早出门两个不同做法。"],
    ["english.jieli6a-separate-observation-from-a-sports-suggestion", "分清英语现场描述与体育活动建议", "12-22", "1", "找运动建议/sport", "“The court is ~empty~.”", "“~Why not~ play tennis?”", "Try tennis.", "The court is empty.", "第一句描述场地，Why not 提出建议。"],
    ["english.jieli6b-way-p10", "从学习建议中提取实际做法", "12-23", "0", "提取实际学习做法/book", "“~Read each word aloud~.”", "“This can improve your English.”", "Say the words aloud.", "Improve your English.", "读出每个词是具体动作，进步只是预期结果。"],
    ["english.pep-six-upper-original-class-meeting-note", "把班会主题和同伴建议分别记下", "12-24", "1", "记下同学提出的办法/plant", "Class topic · A greener school", "Mia said, “~Reuse our paper~.”", "Use paper again.", "A greener school.", "标题交代主题。署名发言提出用纸建议。"],
    ["english.pep-six-upper-original-feeling-or-advice", "把同伴说出的感受与收到的建议分开", "12-25", "0", "先记录本人感受/chat", "“I ~feel lonely~ after school.”", "“You could join our club.”", "Feeling lonely.", "Joining a club.", "feel 后是本人感受，could 给出伙伴建议。"],
    ["english.pep-six-upper-original-guide-useful-step", "给生活指南补上一条能照做的建议", "12-26", "1", "给生活指南补具体动作/map", "Plan your trip well.", "“I ~don't know which stop~.”", "Mark the stop on your map.", "Plan better.", "在地图上标站名有对象、有动作，照着就能做。"],
    ["english.pep-six-upper-original-signed-advice", "按署名评论给有具体需求的人选建议", "12-27", "0", "按署名给 Ray 回信/book", "~Ray~ · I ~lose my place~ in books.", "Kim · I forget the date.", "Use a bookmark.", "Set a date alert.", "书签回应读到哪里，提醒日期是给另一位留言者的建议。"],
    ["english.fltrp-seven-lower-distinct-problem-response", "在英语自然保护表中配对环境变化和对应行动", "12-28", "1", "按栖息地变化选保护行动/plant", "The town needs more signs.", "The pond has ~lost its reeds~.", "Restore pond plants.", "Paint road signs.", "要回应的是池塘植被减少，行动需直接指向该变化。"],
    ["english.fltrp-seven-lower-distinct-screen-plan", "给英语问题解决图匹配时间失控的迹象和改法", "12-29", "0", "处理用时超出计划/clock", "My ~ten-minute~ game took ~an hour~.", "I play with a friend.", "Set a ten-minute timer.", "Find a new teammate.", "对比计划和实际时长，提示结束时间更切题。"],
    ["english.fltrp-seven-lower-distinct-targeted-advice", "用英文给休闲建议补出切题的好处", "12-30", "1", "给散步建议配理由/road", "“You could walk in the park.”", "“I ~want some fresh air~.”", "It gets you outside.", "It helps you buy books.", "理由需指向诉求，公园散步提供户外时间。"],
    ["english.fltrp-seven-upper-distinct-advice-handoff", "从英语问答的追问中辨明建议的下一步", "12-31", "1", "接着该向谁确认？/chat", "“Try joining a team.”", "“Which one? ~Ask the coach~.”", "Talk to the coach.", "Ask every visitor.", "追问把宽泛建议落到下一位可以询问的人。"],
    ["english.fltrp-seven-upper-distinct-first-day-map", "把英语入学问题分成已有信息、待查问题和查找办法", "12-32", "1", "为入学待查项选来源/page", "“I know my room number.”", "“Where is it? ~Check the map~.”", "Use the school map.", "Find my room number.", "房间号已经知道，位置才是待解决的问题。"],
    ["english.read-a-balance-advice-text-by-testing-the-limit", "阅读休闲建议时核对主张适用的条件和限度", "12-33", "0", "保留休闲建议的条件/sun", "“~If it is dry~, try a picnic.”", "“I often have free time.”", "Picnic on a dry day.", "Picnic in any weather.", "if 从句给出天气条件，不能在转述中删去。"],
    ["english.respond-to-a-friendship-post-with-a-feasible-optional-step", "用英语回帖回应同伴的顾虑并提出一步可选行动", "12-34", "0", "回应担忧并留出选择/chat", "“I ~fear speaking to a crowd~.”", "“There is a school talk.”", "Try one friend first if you like.", "You must speak to all.", "从一个听众开始，if you like 保留对方选择。"],
    ["english.she54-seven-lower-distinct-needed-help", "按英文助人场景匹配对方需要和可行的行动", "12-35", "1", "按具体需要提供帮助/work", "“My bag is light.”", "“I ~can't reach the shelf~.”", "Can I get it for you?", "Let me carry your bag.", "帮助够到东西才对应困难，不要只看见 bag 就提搬包。"],
    ["english.she54-seven-lower-distinct-tree-advice", "把英文护树报告中的建议配回提出者和理由", "12-36", "0", "配回护树建议的提出者和理由/plant", "~Jo~ · Fence it to ~protect roots~.", "Ana · Add a name tag.", "Jo wants to guard roots.", "Ana wants to guard roots.", "署名和目的短语在同一条发言中。"],
    ["english.she54-seven-upper-distinct-first-attempt-plan", "按困难、办法和感受规划英文尝试故事", "12-37", "1", "找尝试后的感受/sport", "“I tried a smaller ball.”", "“~Afterwards~ I ~felt proud~.”", "I was proud.", "I changed the ball.", "先写尝试的办法，之后的感受用 felt 引出。"],
    ["english.she54-seven-upper-distinct-invention-outline", "用问题、灵感和办法概括英文发明故事", "12-38", "1", "分清灵感和最后办法/work", "Burrs gave her ~an idea~.", "She ~made a clip~ for loose cords.", "She built a clip.", "She noticed burrs.", "看到带钩的果实带来灵感，制成夹子才是解决方案。"],
    ["english.she54-seven-upper-distinct-review-ending", "用已有评价写影评结句并保留观影建议的适用对象", "12-39", "0", "给影评限定推荐对象/screen", "“~Fans of slow stories~ may like it.”", "“I saw it twice.”", "Try it if you like slow films.", "Everyone will love it.", "结尾建议保留原先的观众偏好和可能性。"],
    ["english.yilin-seven-lower-distinct-neighbour-speech", "为英文社区演讲补充有次序的行动建议", "12-40", "1", "社区行动的下一步/people", "“First list the jobs.”", "“~Then~ choose a team for each.”", "Assign the teams.", "List the jobs again.", "then 指向第二步，不能把第一步原样重做。"],
    ["english.check-if-a-friend-wants-listening-or-advice", "用英语先确认朋友需要倾听还是建议", "12-41", "0", "首先确认朋友的需要/chat", "“Can I ~talk about my day~?”", "“I have a plan for tomorrow.”", "Listen or offer ideas?", "Here's what you must do.", "朋友只提出想说话，可以先确认是否还希望得到建议。"],
    ["english.fltrp-eight-upper-distinct-advice-table", "把英文网络建议里的限制和准许对象同时填入表内", "12-42", "1", "记录获准使用的对象/screen", "The site is ~closed to visitors~.", "~Only members~ can post.", "Members only.", "Every visitor.", "closed to 限制访客，only 标明谁有发帖权限。"],
    ["english.fltrp-eight-upper-distinct-guide-pair", "在英语相处指南中使每条办法回应明确困难", "12-43", "0", "回应轮流发言的困难/people", "“We ~talk at the same time~.”", "“Our room is small.”", "Take turns speaking.", "Move to another room.", "问题涉及发言时序，轮流说话直接回应。"],
    ["english.fltrp-wusi-eight-upper-distinct-reasoned-reply", "在英语同伴回帖中把演讲困难、建议和理由对应起来", "12-44", "0", "给演讲问题配改进办法/chat", "“They ~can't hear~ my speech.”", "“I like my title.”", "Speak up and check the back row.", "Change the title.", "听不清要检查声音能否传到后排，标题不解决音量问题。"],
    ["english.kepu8-learner-reply-to-the-right-thread-with-a-checkable-first-step", "按英文留言板的问题回复，把第一步和核查办法说具体", "12-45", "1", "写出第一步和检查办法/book", "“I need to revise.”", "“I ~mix up~ these ~two words~.”", "Make two cards and test both.", "Try harder.", "制两张对照卡是第一步，再分别测试就能核查效果。"],
    ["english.ljpep-eight-upper-distinct-advice-turn", "区分英语模拟问诊中的情况陈述、求建议和给建议", "12-46", "1", "识别在询问建议的句子/chat", "“I feel tired.”", "“~What should I do~?”", "A request for advice.", "A report of a feeling.", "第一句陈述感受，问句才在征求建议。"],
    ["english.ljpep-eight-upper-distinct-opinion-advice", "区分英语倾诉对话里朋友的解释和建议", "12-47", "0", "找朋友作出的解释/chat", "“Maybe she ~missed your call~.”", "“You could send a note.”", "She may have missed it.", "Write a note.", "maybe 引出对原因的推想，could 建议接下来的行动。"],
    ["english.log-a-temporary-digital-service-failure-and-its-specific-workaround", "分清一次系统故障、备用做法和服务能力", "12-48", "1", "记录一次故障后的备用做法/screen", "The screen ~went blank~ once.", "We ~used the paper map~.", "Use a printed map.", "The service never works.", "一次黑屏只能说明本次故障。用纸图是这次采用的备用方案。"],
    ["english.pep-eight-lower-distinct-letter-cultural-benefit", "从英语来信的文化建议中找出作者解释的好处", "12-49", "1", "找文化建议带来的好处/people", "“Ask your host what to bring.”", "“~That helps avoid mistakes~.”", "Avoid a mix-up.", "Ask about a gift.", "that 回指建议，helps 后写出了预期好处。"],
    ["english.pep8-communicate-infer-the-reader-from-the-problem-in-the-opening", "从英文建议文开头写出的困难判断目标读者", "12-50", "0", "这篇指南写给哪类读者？/book", "“Do you ~lose track of new words~?”", "“Here are three tips.”", "Vocabulary learners.", "All sports fans.", "开头点出记词困难，能据此确定建议面对的读者。"],
    ["english.pep8-distinguish-a-request-for-advice-from-the-reply", "分清英语对话中谁在求建议、谁在回应", "12-51", "1", "谁在回应求助？/chat", "~Ben~ · How can I get there?", "~Sue~ · You could take a bus.", "Sue gives advice.", "Ben gives advice.", "Ben 问办法，Sue 用 could 回应。"],
    ["english.sflep-eight-upper-separate-heard-strategies-from-an-added-idea", "听英语建议时区分原话提到的办法和讨论时自己补充的主意", "12-52", "0", "找原话中的方法/book", "The ~speaker~ said, “~Read twice~.”", "My own idea is to draw a map.", "Read it twice.", "Make a map.", "只转述说话人给出的办法，自己的补充需另列。"],
    ["english.sh8-body-give-and-accept-specific-presentation-feedback-with-a-checkable-next-step", "用英语给出并回应一条可检查的演讲改进建议", "12-53", "1", "给演讲加可核查的目标/clock", "“My speech is too long.”", "“It must ~fit two minutes~.”", "Time it and cut to two minutes.", "Make it nicer.", "时限可以用计时结果复核。nicer 没有给出检查办法。"],
    ["english.sh8-learn-by-doing-select-and-revise-time-sensitive-advice-after-a-deadline-changes", "根据时间条件变化改写英语建议的对象和做法", "12-54", "0", "按变化后的时段改写/clock", "“~Now~ Jo is ~free at noon~.”", "“Jo used to be free at nine.”", "Ask Jo to come at noon.", "Ask Jo to come at nine.", "used to 属于过去，now 说明现有的安排。"],
    ["english.she-eight-lower-distinct-reply-diagnosis", "由英语匿名回帖的对象和建议反推原帖困扰", "12-55", "1", "从回帖反推可能的困难/clock", "“Hi, new classmate!”", "“~Set two alarms~ to wake in time.”", "Maybe they wake late.", "They dislike reading.", "从建议的直接用途倒推原困扰，仍用 maybe 保留不确定。"],
    ["english.she-eight-lower-distinct-suggestion-tone", "给英语求助帖写出尊重对方选择的具体建议", "12-56", "0", "尊重对方选择的建议/chat", "“I'm ~not ready for a big group~.”", "“They practise on Friday.”", "Try a pair if you want.", "Join the whole group now.", "两人练习符合目前限制，也让同伴自己决定。"],
    ["english.she54-eight-upper-distinct-complaint-detail", "向英语客服描述具体故障并配对针对性的建议", "12-57", "0", "向客服说明具体故障/screen", "“The ~print button does nothing~.”", "“I use it at school.”", "Check the print button.", "Change the school name.", "明确哪一个控件和什么现象，才便于提出针对性核查。"],
    ["english.she54-eight-upper-distinct-team-advice", "读英文求助卡把队内困难与具体合作建议配对", "12-58", "1", "处理队里分工重复/people", "“We have enough players.”", "“~Two people did the same job~.”", "List a name for each task.", "Add more players.", "重复劳动要把任务和负责人对应，新增队员不能直接解决。"],
    ["english.yilin-eight-upper-distinct-ocean-proposal", "用英语倡议书的受众和问题决定建议内容", "12-59", "1", "向读者发出合适的倡议/plant", "“To all pupils in this school.”", "“~Litter~ covers our ~playground~.”", "Use the playground bins.", "Redesign the entire town.", "建议要在受众能做的范围内，并指向操场垃圾。"],
    ["english.yilin-eight-upper-distinct-panda-measure", "从英语保护动物文章中分清生境压力和已采取的措施", "12-60", "1", "找已经实行的保护措施/animal", "The birds ~lost nesting places~.", "The team ~put up nest boxes~.", "Boxes were added.", "More trees were lost.", "第一句是生境压力，过去时 put up 对应已经落实的行动。"],
    ["english.yilin-eight-upper-distinct-school-proposal", "给英语校园建议信补齐问题、改动和预期作用", "12-61", "0", "补全改动和预期效果/book", "“It's ~hard to find books~.”", "“There are windows on both sides.”", "Add labels to help us search.", "Paint the windows.", "图书标签回应查找困难，to help 说明希望达到的效果。"],
    ["english.yilin-eight-upper-distinct-study-cause", "将英文学习建议与它针对的实际问题配对", "12-62", "1", "给易混近义词挑方法/book", "“I can spell both words.”", "“Their ~meanings confuse me~.”", "Compare two example sentences.", "Copy the spelling ten times.", "已经会拼，当前要通过例句对照词义。"],
    ["english.yilin-eight-upper-distinct-suggest-gerund", "把英语校园建议中的行动写成 suggest 后的正确形式", "12-63", "0", "给 suggest 补正确动词形式/page", "“I ~suggest~ ... a new sign.”", "“It's for the library.”", "putting up", "to put up", "这里 suggest 直接接动作，使用动名词 putting up。"],
    ["english.fltrp-wusi-nine-distinct-advice-tone", "给英文回信配上语气适当且针对具体问题的建议", "12-64", "0", "给紧张的同伴写得体建议/chat", "“I'm ~nervous about my talk~.”", "“Our class meets at ten.”", "Could you rehearse with me?", "Stop being silly.", "温和邀请排练，比评价对方更能回应困难。"],
    ["english.fltrp-wusi-nine-distinct-homework-pair", "用英语作业安排建议回应不同的计划困难", "12-65", "1", "安排作业的第一步/clock", "“I know what to do.”", "“I ~forget when it is due~.”", "Put dates on a calendar.", "Ask for another task.", "到期日才是遗忘的内容，日历能把任务和日期对齐。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-plastic", "给英文塑料材料说明区分问题段和解决办法段", "12-66", "1", "把文字放进解决办法段/plant", "“Plastic cups ~pile up~.”", "“~Bring a reusable cup~.”", "Take your own cup.", "Waste keeps growing.", "问题段说堆积，行动段写如何少用一次性杯子。"],
    ["english.pep-nine-upper-distinct-plan-deadlines", "把英文拖延建议写成带截止时间和奖励的行动表", "12-67", "0", "把期限和奖励写在一起/clock", "“~Finish by four~, ~then play~.”", "“I often put homework off.”", "Finish by four, then play.", "Play now, finish later.", "by 给出最晚时间，then 把奖励安排在完成之后。"],
    ["english.pep-nine-upper-distinct-reading-advice-adjustment", "根据英文学习者的困难调整原来的阅读建议", "12-68", "1", "按阅读困难调整原建议/book", "“Try a longer book.”", "“But ~even one page is hard~.”", "Start with a short paragraph.", "Read a longer book today.", "补充信息改变了难度要求，可先把阅读单位缩小。"],
    ["english.sh9-better-me-check-a-peer-suggestion-for-fit-and-keep-the-public-example-anonymous", "在匿名英语案例里检验建议与具体限制是否相符", "12-69", "1", "核对是否满足现实条件/clock", "“Try the club on Tuesday.”", "“I'm ~only free on Friday~.”", "Look for a Friday group.", "Keep the Tuesday plan.", "only 排除周二。方案要和实际可用时间一致。"],
    ["english.sh9-family-match-a-family-communication-tip-to-the-actual-barrier-in-the-case", "把英语沟通建议配给时机、没听懂或需求分歧", "12-70", "0", "解决没听懂的问题/chat", "“I ~didn't catch~ the last word.”", "“My friend is here.”", "Could you repeat it?", "Let's meet tomorrow.", "请对方重说可以直接补上刚才漏听的词。"],
    ["english.sh9-ideas-plan-an-english-article-with-distinct-problem-person-mechanism-and-influence", "把英语作文素材分到问题、人物、办法和影响四栏", "12-71", "1", "从素材中找解决后的影响/people", "“Li ~made a job list~.”", "“We ~finished earlier~ after that.”", "The team saved time.", "Li wrote a list.", "人物采取的做法与随后产生的影响分两栏。"],
    ["english.shanghai-wusi-nine-upper-distinct-cause-map", "用英文环保折页区分原因、影响及行动建议", "12-72", "1", "为折页选行动建议/plant", "“Litter in the stream harms fish.”", "“~Use the bins~ near the path.”", "Put waste in a bin.", "Fish are affected.", "受影响的鱼用于说明后果，祈使句才给出行动。"]
  ].forEach(install);
  [
    ["english.toy-exchange-choose-request-fit-condition", "按旧玩具交换卡的条件判断能否参加", "17-0", "S", "Clean toy/All parts", "Train/Kite/Doll", "clean/muddy/clean", "wheel lost/complete/complete", "123", "交换卡要求干净且零件齐全。缺轮子的车只符合第一条。"],
    ["english.luke4a-match-students-to-both-season-and-activity-in-a-class-poll", "用喜欢的季节和所选运动两项条件定位英语调查表中的姓名", "17-1", "S", "Likes spring/Plays tennis", "Jo/Ray/Li", "spring/winter/spring", "football/tennis/tennis", "123", "同时找春天和网球，不能只凭季节同名。"],
    ["english.pep-five-upper-original-visitor-condition", "按天气条件挑选给游客的提示", "17-2", "S", "Heavy rain/Indoors", "Museum/Hill walk/Bike tour", "rain OK/sun only/rain OK", "inside/outside/open air", "301", "找能在雨天参加且在室内的活动。"],
    ["english.animal-care-read-sign-and-observe-without-disturbance", "结合英语观察卡辨认动物需要并选择少干扰的观察方式", "17-3", "S", "Keep distance/Stay quiet", "Call/Watch/Approach", "far/far/close", "loud/quiet/quiet", "132", "动物休息时远观并保持安静，两项一起限制观察方式。"],
    ["english.she54-seven-upper-distinct-desk-plan", "从英文旅行桌面材料筛选符合个人兴趣的活动", "17-4", "S", "Local history/Under $8", "Fort/Old town/Zoo", "history/history/animals", "$10/$6/$7", "132", "两处都介绍历史，再用价格排除超出范围的一处。"],
    ["english.sh8-space-calibrate-likely-and-unlikely-to-the-stated-condition-in-a-mars-discussion", "按限定条件用英语表达有希望、不大可能和未获证实", "17-5", "S", "Space left/Confirmed", "Camp A/Camp B/Camp C", "full/2 places/1 place", "confirmed/unknown/confirmed", "213", "有名额和已证实需同时满足。unknown 仍要核实。"],
    ["english.fltrp-nine-upper-distinct-wish-rank", "按英语愿望清单筛选当前优先与暂缓目标", "17-6", "S", "Need now/Within $5", "Notebook/Ticket/Skates", "today/later/today", "$3/$2/$20", "321", "眼前需要且能负担的是笔记本。later 可以暂缓。"],
    ["english.choose-an-english-activity-with-a-small-speaking-role", "从感兴趣的英语活动中选一个自己能参加的角色", "17-7", "S", "I like art/Free after 4", "Singer/Designer/Artist", "music/art/art", "5 pm/3 pm/5 pm", "213", "兴趣匹配后还要看时间，三点开始的角色赶不上。"],
    ["english.menu-meal-label-and-choice", "按餐别和要求从简短英语菜单选菜", "17-8", "S", "Lunch/No meat", "Pork bun/Egg rice/Oats", "lunch/lunch/breakfast", "pork/egg only/no meat", "132", "本题按菜单所列配料和餐次筛选。"],
    ["english.beijing-four-lower-support-a-club-choice-with-interest-and-skill", "按爱好和本领两条理由给故事角色推荐英语社团", "17-9", "S", "Loves stories/Can draw", "Art book/Drama/Sport", "stories/stories/races", "drawing/acting/drawing", "312", "图画书组把故事与绘画两条理由放在一起。"],
    ["english.clothing-layers-match-weather-and-action-lexicon", "用英语区分保暖、防雨和遮阳衣物并按条件选择", "17-10", "S", "Warm/Rainproof", "Sweater/Sun hat/Coat", "warm/cool/warm", "not sealed/dry only/sealed", "103", "按图卡挑兼顾保暖和挡雨的衣物，遮阳帽不符合。"],
    ["english.facility-choose-by-service-and-opening", "结合设施的服务说明与开放时段选访客目的地", "17-11", "S", "Print a file/Open at 5 pm", "Library/Desk A/Office", "printing/maps/printing", "to 6 pm/to 7 pm/to 4 pm", "321", "先找打印服务，再看下午五时是否仍开放。"],
    ["english.jieli4-home-pick-a-dream-house-plan-that-fits-two-given-activities", "用两项实际活动需求核对理想房间的布置说明", "17-12", "S", "Read quietly/Draw at a desk", "Room A/Room B/Room C", "quiet/quiet/noisy", "no desk/desk/desk", "132", "把活动分别落到安静环境和书桌两项条件。"],
    ["english.pep-four-lower-original-colour-size", "按颜色和尺码同时筛选衣服", "17-13", "S", "Blue/Size M", "Shirt A/Shirt B/Shirt C", "blue/green/blue", "S/M/M", "123", "颜色和尺码都相同才入选。"],
    ["english.pep-four-lower-original-contest-budget", "按每人的预算挑选合唱比赛服装", "17-14", "S", "At most $12/Per person", "Vest/Coat/Set", "$10/$14/$11", "each/each/per pair", "321", "只拿每人报价直接比较，本题要求报价本身按人给出。"],
    ["english.pep-four-lower-original-event-clothes", "根据活动要求挑选衣服", "17-15", "S", "Sports day/White", "Boots/T-shirt/Shorts", "formal/sports/sports", "white/white/blue", "231", "看活动类型再选颜色，白色正装鞋仍不合适。"],
    ["english.pep-four-lower-original-place-rule-match", "按地点筛选农场参观和徒步规则", "17-16", "S", "Farm sign/For visitors", "Keep gate/Stay on path/Log time", "farm/trail/farm", "visitors/visitors/staff", "321", "地点先排除徒步牌，再排除只给工作人员的记录要求。"],
    ["english.beijing-five-upper-choose-the-landmark-by-a-distinctive-feature", "按英文导览卡的独有特征选择游客要找的景点", "17-17", "S", "Stone tower/River view", "Hill/Gate/Fort", "wood/stone/stone", "river/garden/river", "213", "石塔不是唯一线索，游客还要能望见河流。"],
    ["english.beijing-five-upper-compare-and-confirm-a-travel-choice", "比较英语行程用时后再核对一家人的最后选择", "17-18", "S", "Under 2 h/Family choice", "Bus/Rail/Taxi", "80 min/90 min/2 h", "no/yes/no", "130", "最终决定还要看家人确认。under 不含正好两小时。"],
    ["english.choose-a-feasible-greener-trip-from-an-english-travel-note", "按英语出行材料的时间和通行条件选择可行的低影响路线", "17-19", "S", "Open trail/Walk by noon", "Canal/Hill/Forest", "closed/open/open", "11 am/1 pm/noon", "213", "三条均为步行路线，by noon 包含正午，封闭路线不能用。"],
    ["english.community-proposal-separate-needs-and-options", "从两份英语意见提取需求并选择能兼顾的社区方案", "17-20", "S", "Quiet seats/Space to play", "Hall/Garden/Field", "quiet/quiet/loud", "no games/play area/games", "132", "安静座位和活动区域分别回应两人的需要。"],
    ["english.jieli5a-rev2-build-a-reunion-dinner-menu-that-meets-two-given-preferences", "核对两人明确的偏好与供应，再写共享菜单", "17-21", "S", "Both like it/Available", "Soup/Rice/Fruit", "both/Jo only/both", "in stock/in stock/sold out", "321", "先找共同喜好，再排除售罄的水果。"],
    ["english.jieli5a-weekend-compare-two-plans-against-the-same-personal-goal", "用明确偏好和时段限制评价周末安排", "17-22", "S", "Likes music/After 2 pm", "Art show/Concert/Choir", "art/music/music", "4 pm/3 pm/1 pm", "231", "兴趣和可用时间都吻合才推荐。"],
    ["english.match-club-interest-goal-and-participation", "依据兴趣、学习目标和参与条件选择英语社团", "17-23", "S", "Drama in English/Free Friday", "Club A/Club B/Club C", "acting/reading/acting", "Tue/Fri/Fri", "123", "用英语表演是学习目标，星期五才有空。"],
    ["english.pep5b11-rhythm-p70", "按歌曲主题筛选周末与季节词卡", "17-24", "S", "Weekend word/Season word", "Pair A/Pair B/Pair C", "Sunday/Monday/Saturday", "winter/spring/morning", "321", "同时选周末和季节两个词，morning 是时段。"],
    ["english.travel-option-tradeoff-time-cost-and-change", "按旅行者给定的条件比较路线的时长、费用和换乘", "17-25", "S", "At most 1 h/$5 or less", "Direct/1 change/2 changes", "70 min/50 min/55 min", "$3/$5/$6", "231", "条件允许一次换乘。先核对时间和价格，再报告换乘次数。"],
    ["english.yilin-5u-gift-clues", "用英语对话中的兴趣和用途挑选礼物", "17-26", "S", "For drawing/Easy to carry", "Easel/Pencil/Book", "draw/draw/read", "heavy/light/light", "132", "画画用且便携。画架虽合兴趣却偏重。"],
    ["english.jieli6b-buy-p55", "按不同收礼人的需求挑选帽子", "17-27", "S", "For Lee/Sun shade", "Wool cap/Visor/Sun hat", "Lee/Jo/Lee", "warm/shade/shade", "123", "先看收礼人，再按用途选能遮阳的帽子。"],
    ["english.jieli6b-person-p5", "用猜人游戏的回答缩小范围", "17-28", "S", "Has glasses/Short hair", "Ming/Pat/Ivy", "yes/no/yes", "short/short/long", "321", "每个肯定回答都删去不合的一人。"],
    ["english.jieli6b-visit-p22", "根据景点特征匹配出游愿望", "17-29", "S", "See birds/By a lake", "Tower/Jetty/Cave", "birds/birds/rocks", "hill/lake/lake", "132", "只按湖边会误入洞穴，只按观鸟会走到山上。"],
    ["english.jieli6b-way-p11", "根据任务选择合适的方法回答", "17-30", "S", "Check spelling/Offline", "Glossary/Website/Map", "words/words/roads", "print/online/print", "312", "纸质词汇表可以断网查拼写，也符合任务用途。"],
    ["english.pep-six-upper-original-reserve-check", "检查消费计划能否同时满足需要和留存目标", "17-31", "S", "Buy a pen/Keep $4 of $10", "Plan A/Plan B/Plan C", "pen/book/pen", "cost $7/cost $4/cost $6", "123", "最多花六元且需要买笔，花六元还能留下四元。"],
    ["english.pep-six-upper-original-wait-for-sale", "核对优惠时间是否赶得上实际需要", "17-32", "S", "On sale/Need it by Tue", "Shop A/Shop B/Shop C", "sale/sale/full price", "Wed/Tue/Mon", "132", "by Tue 包含周二，周三的优惠赶不上。"],
    ["english.team-preference-choice", "根据运动偏好和意愿选队", "17-33", "S", "Enjoys running/Wants to join", "Bo/Jay/May", "runs/swims/runs", "yes/yes/no", "321", "喜欢运动和愿意入队需要本人分别确认。"],
    ["english.fltrp-wusi-seven-upper-distinct-missing-word", "从英文情绪填空中筛选有区分力的上下文提示", "17-34", "S", "Nervous/Before a test", "I yawn/I tremble/I shake", "sleepy/anxious/anxious", "test/storm/test", "213", "情绪和场景都要具体。紧张线索还需和考试语境相配。"],
    ["english.museum-guide-compare-theme-place-and-a-supported-stop", "用主题、地理位置及展品证据确定英语导览停靠点", "17-35", "S", "Ships in history/East bank", "Fort/Harbour/West hall", "coins/old ship/old ship", "east/east/west", "231", "船的展品满足主题，河岸方向进一步定位。"],
    ["english.pep-seven-upper-distinct-monthly-party", "依英语生日月历筛选共同庆祝的同学", "17-36", "S", "May birthday/Same as Jo, 8th", "Lei/Lucy/Ana", "May/June/May", "8th/8th/18th", "321", "月和日缺一不可，六月八日只对上了日期数字。"],
    ["english.sflep-seven-lower-check-a-limit-by-testing-the-boundary-in-a-question", "用英语追问临界数值是否也符合要求", "17-37", "S", "At least 10/Under 12", "A/B/C", "9/10/12", "9/10/12", "231", "at least 包含十，under 不含十二。边界含义不同。"],
    ["english.she54-seven-lower-distinct-choir-evidence", "根据英文段落问题筛选能填入表格的支持细节", "17-38", "S", "Why walk?/Gives a reason", "Line A/Line B/Line C", "walk/cycle/walk", "at noon/to relax/to relax", "123", "表格问步行原因，应同时匹配动作和目的。"],
    ["english.shop-needs-directory", "按英文购物清单和店铺说明选去处", "17-39", "S", "Buy paper/Open Sunday", "Books/Toys/Market", "paper/games/paper", "Sun/Sun/Mon", "321", "出售纸张且周日营业。市场的开放日不合。"],
    ["english.yilin-seven-lower-distinct-gift-choice", "按英语礼品店对话中收礼人的爱好挑选手工艺品", "17-40", "S", "Loves birds/Handmade", "A print/A carving/A bowl", "bird/bird/fish", "machine/by hand/by hand", "132", "礼品要同时符合鸟的主题和手工制作。"],
    ["english.yilin-seven-lower-distinct-hometown-visit", "从英文城市导览中按访客兴趣选地点和体验", "17-41", "S", "Enjoys art/Try it there", "Gallery/Theatre/Studio", "art/plays/art", "look only/perform/paint", "123", "游客还想自己试一试，单看展品不够。"],
    ["english.yilin-seven-lower-distinct-notice-routing", "按求助内容选择英文社区公告中的对应服务", "17-42", "S", "Fix a bike/Near school", "Workshop/Club/Kiosk", "repairs/rides/repairs", "school/school/town hall", "321", "公告里的服务必须是维修，地点还要在学校附近。"],
    ["english.yilin-seven-lower-distinct-outdoor-choice", "按英语户外活动偏好筛选同时符合限制的方案", "17-43", "S", "Outdoors/No more than 2 h", "Walk/Film/Hike", "outside/inside/outside", "2 h/90 min/4 h", "321", "no more than 允许两小时，室内电影不符合地点要求。"],
    ["english.yilin-seven-lower-distinct-skill-notice", "在英语社区招募通知中用个人技能选择工作", "17-44", "S", "Can paint/Free Saturday", "Jo/Ian/Sue", "paints/paints/sings", "Fri/Sat/Sat", "132", "招募要用到绘画技能，还得在周六有空。"],
    ["english.yilin-seven-upper-distinct-dress-occasion", "用英文场合说明核对服装是否符合活动要求", "17-45", "S", "Formal/Dark colour", "Look A/Look B/Look C", "casual/formal/formal", "black/white/navy", "213", "正式和深色需要同时达到，深蓝符合两项。"],
    ["english.fltrp-eight-lower-distinct-fair-selection", "按英语回信中的建议先了解长处再分派角色", "17-46", "S", "Good speaker/Happy to host", "Tom/Fay/Lee", "strong/strong/new", "willing/unsure/willing", "312", "主持角色要看已知长处和本人意愿。unsure 仍未确定。"],
    ["english.hobby-advice-use-reader-constraint-and-own-experience", "按同伴的条件与自身经历推荐一项爱好", "17-47", "S", "Friend likes it/I have tried it", "Chess/Clay/Tennis", "yes/no/yes", "not yet/tried/tried", "123", "能结合自身体验推荐的项目还应符合朋友的兴趣。"],
    ["english.pep8-communicate-match-a-channel-to-the-cue-the-reader-needs", "依据对方需要的线索选择英语沟通方式", "17-48", "S", "Need gesture/Need voice", "Phone/Video/Text", "no/yes/no", "yes/yes/no", "230", "看口型和动作还要能听到声音，视频同时保留两种线索。"],
    ["english.sh8-help-match-an-expressed-need-to-an-accessible-volunteer-activity", "按对方明确提出的需求配对英语志愿活动", "17-49", "S", "Read aloud/At the library", "Books/Radio/Sorting", "read/read/sort", "library/studio/library", "312", "活动名称不够，要检查任务动作和工作地点。"],
    ["english.sh8-learn-by-doing-choose-an-english-week-task-for-both-participation-and-language-practice", "为英语周挑既愿参与又能练语言的课堂方案", "17-50", "S", "Willing group/Speak English", "Drama/Poster/Quiz", "yes/yes/no", "talk/draw/talk", "312", "英语周活动要有参与意愿并实际开口。"],
    ["english.yilin-eight-lower-online-reader", "用英文城市网页信息为不同访客选活动", "17-51", "S", "Visit museum/After 6 pm", "Science/Boat/Art", "museum/tour/museum", "4 pm/7 pm/7 pm", "123", "城市网页的开放时段限制了选择。"],
    ["english.yilin-eight-lower-practice-history-trip", "用英语历史导览的学习目的筛选参观理由", "17-52", "S", "Trade history/Real objects", "Shop/Port/Archive", "modern/trade/trade", "goods/coins/copies", "231", "学习贸易史并希望看实物。原有钱币满足这两个要求。"],
    ["english.yilin-eight-lower-practice-tour-combination", "按英语旅行套餐中的天数与体验组合筛选路线", "17-53", "S", "Three days/Try sailing", "Lake tour/Island trip/Road trip", "3 days/5 days/3 days", "sail/sail/walk", "321", "先按天数，再确认是否真的有帆船体验。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-relay", "在英文接力队文字对白中核对空缺位置与加入条件", "17-54", "S", "Leg two/Ready Friday", "Jo/Mae/Liu", "second/first/second", "Thu/Fri/Fri", "123", "接力队缺第二棒，还要求周五能参加。"],
    ["english.match-a-job-listing-to-evidence-and-availability", "把英语岗位要求与候选人的证据和时间配对", "17-55", "S", "Can translate/Free at noon", "Ray/Tina/Ben", "translates/draws/translates", "noon/noon/night", "321", "岗位技能要有依据，时间单独核查。"],
    ["english.place-clause-distinguishes-fixed-location-from-free-choice", "用 where 和 wherever 分清指定地点和任一符合条件的地点", "17-56", "S", "Has a seat/At Gate 2", "Desk A/Desk B/Desk C", "seat/seat/full", "Gate 1/Gate 2/Gate 2", "132", "where 指定二号门且要有座。若只说 wherever there is a seat，前两处都行。"],
    ["english.sh9-better-me-distinguish-an-advice-column-a-helpline-and-a-section-by-function", "按实际用途区分建议专栏、电话帮助与出版栏区", "17-57", "S", "Need advice/Talk live", "Column/Press/Helpline", "advice/publish/advice", "written/written/live", "103", "专栏也有建议，但需要实时交谈时应找电话帮助。"]
  ].forEach(install);
  [
    ["english.sflep-nine-lower-compare-arts-survey-shares-without-confusing-counts", "给英语艺术偏好调查写图注时分开比较组内比例与实际人数", "49-0", "P01", "Draw · 比例最高的一组/A/B/C", "4/6/5", "5/10/10", "Group A has the highest share.", "Group B has the highest share.", "4 人少于 6 人，但 4 除以 5 得 80%，大于 6 除以 10 的 60%。"],
    ["english.pep-four-lower-original-survey-total", "根据合唱队调查结果说明选同一套衣服的人数", "49-1", "P10", "Choir · 同选蓝衣人数/Red/Blue/Green", "3/6/1", "10/10/10", "Six singers chose blue.", "Ten singers chose blue.", "看蓝衣的原数。十是合唱队人数，不能全记在一个选项下。"],
    ["english.sflep-seven-upper-count-respondents-by-mostly-not-individual-answers", "读英语调查报告时分清按多数答案统计的人数和选项次数", "49-2", "P20", "10 人可多选 · 超过半数/Art/Chess/Run", "3/4/6", "10/10/10", "Six people chose running.", "Thirteen people took part.", "分母是同样的十人，多选票数相加得到十三次选择。"],
    ["english.she-eight-lower-distinct-group-report", "把英语穿衣偏好调查中的赞成与反对准确汇报为人数", "49-3", "P00", "Wear hats · 赞成人数/Yes/No/Blank", "7/4/1", "12/12/12", "Seven voted yes and four no.", "Eight voted yes and four no.", "未答一人不能记在赞成一栏，报告人数要保留缺答。"],
    ["english.jieli5a-weekend-aggregate-a-survey-without-losing-two-entries-for-one-person", "按周末调查表分别汇总活动次数和参与人数", "49-4", "T11", "周日活动 · 实际参与人数/Visits/People", "Sat/6/4", "Sun/8/5", "Five people came on Sunday.", "Eight people came on Sunday.", "一个人可以来多次。八次来访对应五人。"],
    ["english.pep-six-lower-reading-survey-double", "把英文周末调查里的多选记录写成人数报告", "49-5", "P10", "8 人可多选 · 读书人数/Walk/Read/Swim", "5/7/3", "8/8/8", "Seven of eight chose reading.", "Fifteen people were surveyed.", "多选结果各自除以八，不能把选项次数当人数。"],
    ["english.jieli4-numbers-keep-ages-and-tally-counts-in-their-own-survey-columns", "从年龄调查中对准人名并区分年龄和人数", "49-6", "T10", "Tom 的年龄/Age/Class size", "May/9/28", "Tom/10/29", "Tom is ten years old.", "Tom is twenty-nine.", "姓名行和 Age 相交处为年龄，29 是班级人数。"],
    ["english.pep-four-upper-original-season-poll", "把季节调查人数写进完整的英语句子", "49-7", "P20", "Season · 选冬天的人数/Spring/Summer/Winter", "8/5/7", "20/20/20", "Seven pupils chose winter.", "Twenty pupils chose winter.", "用 winter 那一行的原数作人数，别把总人数照抄进去。"],
    ["english.jieli5a-time-move-a-person-action-and-clock-time-from-interview-to-report", "从作息调查表把人名、动作和时间一起转成报道", "49-8", "T11", "Ana 晚上的活动/Time/Action", "Sam/6 pm/runs", "Ana/7 pm/reads", "Ana reads at seven.", "Ana runs at seven.", "同一行保留姓名、时间和动作。"],
    ["english.jieli5b-hobby-mark-which-information-is-first-hand-and-which-a-friend-reports", "给兴趣调查标明信息来自本人还是同伴", "49-9", "T00", "哪条爱好是自述？/Interest/Source", "I/dance/myself", "Mo/chess/partner", "I like dancing.", "I like chess.", "按来源分开自己的陈述和同伴提供的信息。"],
    ["english.jieli5b-weekend-count-survey-participants-once-when-an-activity-is-reported-twice", "同一同学活动被重复记录时只按一位来计", "49-10", "T01", "Bo 的两条记录算几人？/Entries/Pupils", "Bo/2/1", "Jay/1/1", "Bo counts as one pupil.", "Bo counts as two pupils.", "同一个人重复记录只增加条数，按人名去重后为一人。"],
    ["english.jieli6a-distinguish-unanswered-from-no-in-a-weekend-questionnaire", "转述英语周末问卷时保留未回答项", "49-11", "P20", "Survey · 未回答人数/Yes/No/Blank", "4/3/2", "9/9/9", "Two gave no answer.", "Five said no.", "九人中两人未填，不能把未填并到明确说 no 的三人。"],
    ["english.she54-six-lower-distinct-survey-layers", "区分英文问卷中的社区现状和理想条件", "49-12", "T01", "理想社区希望有什么？/Now/Wish", "Sport/gym/pool", "Study/room/library", "We would like a pool.", "We have a pool now.", "愿望用 would like，当前设施来自 Now 列。"],
    ["english.she54-six-upper-distinct-sports-survey-companion", "用英语追问运动伙伴并把答案记进调查表", "49-13", "T11", "Who plays with Lea？/Sport/Partner", "Kai/golf/Tim", "Lea/tennis/Fay", "Fay plays with Lea.", "Tim plays with Lea.", "追问 who，答案应写入对应人的同伴格。"],
    ["english.fltrp-seven-lower-distinct-survey-report", "区分英语班级调查报告的研究问题、结果与建议", "49-14", "F1", "报告中哪项是结果？/Question/Advice", "Who reads?/8 of 10/Add books", "Sets a question/Reports the count/Suggests action", "Eight reported reading.", "Adding books is the finding.", "调查问题、结果和建议分别占一个位置。人数属于结果。"],
    ["english.she54-seven-upper-distinct-quiz-tally", "给英文偏好问卷按选项字母分别计数", "49-15", "P00", "Option A · 得票人数/A/B/C", "5/3/4", "12/12/12", "Five picked A.", "Four picked A.", "按字母定位，不能按最高或最低柱的外形猜选项。"],
    ["english.use-club-survey-score-with-ties-and-choice", "用英语社团问卷解释得分、并列和实际选择", "49-16", "T11", "两项同分后实际选哪个？/Points/Joined", "Art/7/no", "Drama/7/yes", "Drama was the final choice.", "Both clubs were joined.", "并列分数只说明得分一样，实际参加看 Joined。"],
    ["english.bnu8l-distinguish-understanding-a-digital-sign-from-using-it", "核查英语统计句测量的是看懂图符还是自己使用", "49-17", "P00", "看得懂图符的人数/Read/Use/Design", "9/6/2", "10/10/10", "Nine can read the symbols.", "Nine use the symbols.", "Read、Use、Design 是不同调查问题，不能互换。"],
    ["english.design-a-neutral-english-questionnaire-with-a-clear-time-window", "写中性且可统计的英语调查问句", "49-18", "T11", "哪种问法可中立计数？/Question/Choices", "A/Love it?/yes only", "B/Use it?/yes or no", "Do you use it?", "You love it, right?", "询问是否使用并提供对称选项，避免暗示应该喜欢。"],
    ["english.kepu8-learner-report-subject-specific-study-methods-with-overlap", "按课程汇报学习方法调查并保留一个人可选多种方法", "49-19", "P10", "10 人可多选 · 英语做笔记/Art notes/Eng notes/Eng video", "3/8/7", "10/10/10", "Eight use notes for English.", "Fifteen study English.", "按课程和方法找对应记录，做笔记和看视频可以是同一个人。"],
    ["english.kepu8-money-count-diners-by-method-without-counting-dishes", "按英语表格的人名行计数，不把多道菜当多位用餐者", "49-20", "T11", "同桌两位一共多少人？/Dishes/Diners", "Mia/3/1", "Both/5/2", "Two diners chose five dishes.", "Five diners ordered food.", "按人名统计用餐人数，再把菜品合计单列。"],
    ["english.sflep-eight-upper-read-all-top-three-and-favourite-survey-rows", "按英语问卷每行的勾选规则区分用过、常用前三项和最喜欢的一项", "49-21", "F2", "哪一栏只能勾一项？/More/Less", "Used/Top three/Favourite", "Tick any used/Tick three/Tick one only", "Mark only one favourite.", "Mark three favourites.", "每个分区有自己的勾选上限，不能沿用上一栏规则。"],
    ["english.yilin-eight-lower-practice-reading-grid", "按英语阅读调查中的对象分清所读内容和阅读目的", "49-22", "T01", "读故事的目的是什么？/Read/Why", "Fay/stories/relax", "Bo/news/learn", "Fay reads stories to relax.", "Fay reads news to learn.", "保留人名，内容接 read，目的用 to relax。"],
    ["english.fltrp-wusi-nine-distinct-score-band", "按英语学习责任问卷的得分边界读取反馈", "49-23", "T11", "责任问卷 · 得 6 分/Points/Advice", "A/0 to 5/get help", "B/6 to 10/plan ahead", "Six fits the second band.", "Six is still in the first band.", "下界六已经包含在第二段，不能归入上限五的第一段。"],
    ["english.pep-nine-upper-distinct-sports-choice-count", "对照英文观赛意向表核查人数与项目数", "49-24", "P00", "10 人可多选 · 看球意向/Ball/Track/Dive", "6/5/3", "10/10/10", "Six plan to watch ball games.", "Fourteen viewers will attend.", "调查统计的是意向，项目选择总次数不能当作实际观赛人数。"],
    ["english.sh9-leisure-read-a-multiple-answer-survey-with-the-correct-time-question-and-denominator", "从英语休闲访谈区分多选活动和每周时长再汇报", "49-25", "T10", "Kai 每周活动总时长/Hours/Choices", "Ray/4/1", "Kai/5/3", "Kai spends five hours a week.", "Kai spends three hours a week.", "三是多选活动数，五才是周时长。"],
    ["english.she54-nine-lower-class-score", "把英文环保问卷的平均分正确放进反馈区间", "49-26", "T11", "环保问卷 · 4 分与 8 分的平均/Mean/Advice", "Band A/0 to 5/start", "Band B/6 to 10/keep up", "A mean of six fits Band B.", "The score is twelve in Band B.", "四加八再除以二，平均六分落在第二档。十二只是合计。"]
  ].forEach(install);
  [
    ["english.group-conversation-keep-proposal-and-agreement-separate", "从小组聚会对话区分提议、反对和最终约定", "5-0", "最终约哪天？/1", "clock", "Friday? ~No~, I'm busy.", "Let's meet on ~Sunday~. Agreed!", "Sunday", "Friday", "Friday 遭拒，Agreed 确认了第二个提议。"],
    ["english.she54-seven-upper-distinct-rarely-not-never", "借英文访谈中的记录分清极少发生和从未发生", "5-1", "还会去吗？/0", "road", "I ~hardly ever~ walk there now.", "I ~never~ go by bus.", "Very rarely on foot", "Never on foot", "hardly ever 仍允许极少几次。never 说的是公交。"],
    ["english.ljpep-eight-upper-distinct-repair-turn", "把英语和解对话中的道歉、解释与后续承诺分开", "5-2", "下一次会怎么做？/1", "chat", "~Sorry~ I was late. I missed the bus.", "~Next time~ I'll leave early.", "Leave early", "Miss the bus", "错过公交解释本次迟到，下一次的承诺在 I'll 后面。"],
    ["english.beijing-four-lower-split-a-puppet-symptom-and-a-quoted-suggestion", "把英语纸偶对话中的自述和对方的建议分栏记录", "5-3", "纸偶给了什么建议？/1", "people", "I ~feel~ a little lonely.", "~Why not~ join a team?", "Join a team", "Feel lonely", "I feel 是自述，Why not 引出对方的办法。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-art-view", "把英文博物馆对话中的观察和个人感受分开", "5-4", "亲眼看到了什么？/0", "museum", "I ~saw~ a blue vase at the museum.", "I ~felt~ excited in that room.", "A blue vase", "Excitement", "saw 接观察到的物品，felt 接感受。"],
    ["english.jieli5a-weekend-continue-a-weekend-interview-without-switching-its-topic", "把周末对话的追问接到已听清的活动", "5-5", "周末做过什么？/0", "road", "I ~rode a bike~ on Saturday.", "Really? ~Where~ did you ride?", "A bike ride", "A new place", "追问沿用 ride，想进一步问地点，活动已经明确。"],
    ["english.beijing-three-lower-record-a-breakfast-choice-not-the-full-menu", "听英语早餐对话时区分桌上有的和自己想要的", "5-6", "早餐桌上有什么？/1", "meal", "I'd ~like~ some bread.", "There ~is~ some rice on the table.", "Rice", "Bread", "想吃面包是愿望，there is 交代已有米饭。"],
    ["english.beijing-three-upper-separate-a-first-try-from-an-ability-claim", "在英语运动对话中分清已经会和愿意试", "5-7", "已经会哪项运动？/0", "sport", "I ~can~ swim.", "I'd ~like to try~ tennis.", "Swimming", "Tennis", "can 指已具备的能力，try 指愿意尝试。"],
    ["english.beijing-three-upper-switch-between-a-guest-and-the-host-family", "在英语做客对话中分清向谁介绍朋友和家人", "5-8", "朋友介绍给谁？/0", "people", "~Dad~, this is my friend Jo.", "Jo, this is ~my sister~.", "Dad", "My sister", "第一句开头呼唤 Dad，第二句是在向 Jo 介绍姐姐或妹妹。"],
    ["english.distinguish-a-group-origin-from-an-individual-introduction", "在结伴初次见面的英语对话中分清谁代表大家回答", "5-9", "谁代表大家回答？/1", "people", "~Tom~ asks, “Are you all ready?”", "~Mia~ says, “Yes, we are.”", "Mia", "Tom", "we 把其他成员包括在回答里，看清谁说了这句话。"],
    ["english.match-a-needed-toy-part-with-an-offered-replacement-in-dialogue", "从英语对话找出玩具缺少的部件和可代用的旧物", "5-10", "什么能代替缺件？/1", "work", "My toy car needs a ~wheel~.", "Try an ~old lid~ instead.", "An old lid", "A wheel", "wheel 是缺的零件，instead 把替代品引出来。"],
    ["english.pep-three-lower-distinct-food-stall", "在英文美食节对话里区分自我介绍和递让邀请", "5-11", "哪一句在递让食物？/1", "meal", "~I'm~ Alex from the food club.", "~Would you like~ a cake?", "An offer", "A name", "Would you like 面向听者发出邀请。第一句只介绍自己。"],
    ["english.pep-three-upper-art-plan", "把英语画画对话里的不同配色分给对应物体", "5-12", "船刷成什么颜色？/0", "map", "Paint the ~boat blue~.", "Make the ~sun yellow~.", "Blue", "Yellow", "boat 和 blue 配成一组，黄色属于太阳。"],
    ["english.yilin3-distinguish-the-shopper-from-the-recipient-in-a-colour-dialogue", "从英语购物对话区分开口购买的人和物品领取人", "5-13", "帽子给谁戴？/1", "work", "~I'll buy~ this hat, please.", "It's ~for my brother~.", "My brother", "The buyer", "for 指明接受者，说话人负责购买。"],
    ["english.beijing-four-lower-follow-here-as-a-doctor-changes-the-pointed-place", "按问诊英语对话中 here 的指向记录哪处疼", "5-14", "手指哪里就说哪里/0", "people", "I point to my ~knee~. It hurts here.", "My ~foot~ feels fine.", "Knee", "Foot", "here 随手势定位。fine 排除了脚。"],
    ["english.beijing-four-lower-tell-a-park-scene-from-a-standing-interest", "从公园英语对话区分眼前动作和一贯兴趣", "5-15", "平常喜欢什么？/1", "sport", "~Now~ I'm running in the park.", "I ~love~ skating.", "Skating", "Running", "now 交代眼前动作，love 直接说出兴趣。"],
    ["english.check-whether-a-suggested-day-was-actually-accepted", "在英文约时间的对话中区分提出、排除和答应的日子", "5-16", "确定哪天见面？/1", "clock", "Monday? I ~can't~ on Monday.", "Tuesday? ~Yes~, see you then.", "Tuesday", "Monday", "can't 排除周一，see you then 确认刚提到的周二。"],
    ["english.check-which-english-words-still-need-a-prompt", "比对两次认读或听辨记录，选择仍需提示的词再练", "5-17", "第二轮仍需提示的词/0", "book", "~Ship~ needed help both times.", "For ~shop~, I did it alone at last.", "Ship", "Shop", "both times 包括第二轮。at last 指后来已经能独立认出。"],
    ["english.jieli4-home-interpret-here-in-a-room-tour-from-the-current-stop", "从带访对话找出 here 当前指的房间", "5-18", "here 是哪个房间？/1", "road", "That ~was~ our music room.", "~Here~ we are in the art room.", "Art room", "Music room", "过去时指刚参观过的地方，here 随人移动到了美术室。"],
    ["english.pep-four-lower-original-shop-for-what", "从购物对话中找出要买的物品", "5-19", "客人想买什么？/0", "work", "I'd ~like~ a green scarf.", "We have green ~gloves~ too.", "A scarf", "Gloves", "商家还提供手套，顾客点名要围巾。"],
    ["english.pep-four-lower-original-visit-log", "从农场参观对话选出现在就能记录的事", "5-20", "今天能记下什么？/0", "animal", "I ~see~ two cows now.", "We ~may~ see sheep later.", "Two cows", "Some sheep", "see 和 now 指当前观察。may 与 later 表示之后有可能。"],
    ["english.pep4-community-find-the-place-referred-to-by-locative-there", "在英文社区对话中找出动作发生的 there 指哪里", "5-21", "there 指哪儿？/0", "map", "Look at the ~square~ by the bank.", "We often dance ~there~.", "The square", "The bank", "地点中心词是 square，by the bank 用于定位。"],
    ["english.reply-to-praise-after-a-race", "在英文比赛对话中分清称赞和致谢", "5-22", "哪句在称赞对方？/1", "sport", "~Thanks~ for coming.", "You ~played really well~!", "The second line", "The first line", "played really well 是对表现的肯定。Thanks 表示感谢。"],
    ["english.tell-price-from-money-handed-over", "在英文购物对话中区分标价与递出的钱数", "5-23", "顾客递了多少钱？/1", "work", "That comes to ~six dollars~.", "Here's ~ten dollars~.", "Ten dollars", "Six dollars", "comes to 是总价，Here’s 报出递出的钱。"],
    ["english.beijing-five-lower-distinguish-jobs-known-from-personal-interest", "从英语职业访谈分清知道的工作和本人感兴趣的工作", "5-24", "本人对什么职业有兴趣？/0", "work", "I'd ~love to be~ a pilot.", "My aunt is a ~nurse~.", "Pilot", "Nurse", "第一句才谈到个人理想。nurse 属于姑姨的职业信息。"],
    ["english.beijing-five-lower-tell-help-for-now-from-a-reminder-for-next-time", "接英语求助对话时分清眼下帮忙和下次预防", "5-25", "这次马上能做什么？/0", "book", "~Use my pencil~ for now.", "~Next time~, pack a spare one.", "Lend a pencil", "Pack a spare", "for now 区分眼下的帮助和下次的预防。"],
    ["english.beijing-five-upper-count-the-travellers-including-the-speaker", "从英语旅行对话分清同行的人与到当地才见的人", "5-26", "和谁一起出发？/1", "road", "We ~met~ Jo in Paris.", "I ~went with~ Ben.", "Ben", "Jo", "went with 说明同行，met 表示到达后相见。"],
    ["english.jieli5a-food-keep-a-dinner-answer-with-the-guest-and-dish-who-chose-it", "读一桌多人对话时按人名记录菜品选择", "5-27", "May 点了哪道菜？/1", "meal", "~Tim~ would like fish.", "~May~ wants soup.", "Soup", "Fish", "听人名再接 want 的宾语，别把同桌的选择记给 May。"],
    ["english.listen-for-natural-features-and-their-locations-in-a-park", "听懂英语公园介绍中有什么、在哪里及有多少", "5-28", "湖边有几棵树？/0", "plant", "There are ~three trees~ by the lake.", "~Two boats~ are on the water.", "Three", "Two", "three 跟 trees 和 by the lake，two 描述的是船。"],
    ["english.yilin-5u-club-motive", "从报名对话分开社团名称和参加理由", "5-29", "为什么要报名？/1", "work", "I'd like to join the ~art club~.", "~Because~ I love drawing.", "I love drawing", "The art club", "because 提供原因，第一句给出社团名称。"],
    ["english.yilin-5u-pool-reply", "根据泳池对话辨认迟来的认同", "5-30", "什么时候开始同意？/1", "sport", "At first I ~wasn't sure~.", "~Now~ I agree about the pool.", "Now", "At first", "从犹豫到认同有时间转换，now 是分界。"],
    ["english.beijing-six-lower-align-a-performer-an-act-and-its-time", "听英语典礼安排把人名、节目和时刻配成一行", "5-31", "九点是谁的节目？/0", "clock", "~Ken~ reads a poem at ~nine~.", "Mia speaks at ~ten~.", "Ken · poem", "Mia · speech", "姓名、节目和时间必须来自同一行安排。"],
    ["english.beijing-six-lower-distinguish-journey-time-from-stay-length", "在英语旅行对话中分开路上用时和当地停留时间", "5-32", "在当地待了多久？/0", "road", "We ~stayed~ there for five days.", "The ~trip there~ took two hours.", "Five days", "Two hours", "stay 交代停留，trip there 指去程。"],
    ["english.beijing-six-lower-identify-the-helper-in-do-you-want-me-to", "听懂 Do you want me to … 提供帮助时谁来做事", "5-33", "谁愿意拿包？/1", "work", "~My bag~ is heavy.", "Do you want ~me~ to carry it?", "The second speaker", "The first speaker", "me 由说第二句话的人说出，表示自己愿意帮忙。"],
    ["english.beijing-six-lower-match-solo-and-paired-names-to-activities", "听英语活动连线时分清单人姓名和两人一组的姓名", "5-34", "谁组成一对？/0", "people", "~Sam and Jo~ work together.", "~Ben~ works alone.", "Sam and Jo", "Sam and Ben", "and 把搭档连在一起，alone 单独列一人。"],
    ["english.beijing-six-lower-pair-age-and-description-with-separate-questions", "听英语人物介绍时分两栏记年龄与人物特点", "5-35", "描述性格的词/1", "people", "She is ~ten~.", "She is ~kind~ to everyone.", "Kind", "Ten", "ten 是年龄，kind 描述人物特点。"],
    ["english.beijing-six-lower-read-change-as-money-given-back-at-lunch", "从英语午餐结账对话找出 change 所问的找零", "5-36", "对话中的找零是多少？/1", "meal", "Lunch costs five. I give ten.", "Your ~change~ is five dollars.", "Five dollars", "Ten dollars", "change 指找零，十元减五元得五元。"],
    ["english.beijing-six-lower-trace-three-stages-of-birthday-gift-talk", "从英语生日选礼对话分清已备礼物、待选建议和最终选择", "5-37", "最后决定送什么？/1", "work", "I have a card. ~How about~ a hat?", "~Let's get~ the book. Yes!", "A book", "A hat", "已有的是卡片，帽子只是提议。最后对买书说了 Yes。"],
    ["english.beijing-six-upper-use-all-with-holiday-comments", "用三个人的英语暑假留言核对 all 能概括什么", "5-38", "哪些人都去了公园？/1", "plant", "~May and Bo~ went to the park.", "~Jo went too~. Only May swam.", "All three", "Only May", "第一句两人加第二句 Jo 正好三人。只有 May 是针对游泳说的。"],
    ["english.fj6b-feel-p11", "从探望对话找出仍在担心的事", "5-39", "仍在担心哪件事？/1", "book", "I feel ~better~ today.", "I'm ~still worried~ about the test.", "The test", "Feeling worse", "still worried 后接的 test 是还没放下的事。"],
    ["english.fj6b-feel-p16", "从家人询问听出身体感受", "5-40", "孩子此刻感觉怎样？/1", "chat", "Are you ~cold~?", "No, I'm just ~tired~.", "Tired", "Cold", "问题里的 cold 是猜测，回答明确纠正为 tired。"],
    ["english.fj6b-thanks-p28", "听出歌谣里礼物的赠送方向", "5-41", "礼物送给谁？/0", "work", "I ~gave a kite to Lee~.", "Lee ~thanked me~ for it.", "Lee", "The speaker", "give 后的 to Lee 指明礼物去向。"],
    ["english.fltrp-wusi-six-lower-distinct-shopping-now", "在英文购物对话中区分习惯、正在进行的事和当前需求", "5-42", "此刻需要什么？/1", "meal", "I usually buy tea. I'm looking.", "~Today I need~ milk.", "Milk", "Tea", "usually 表习惯，today 和 need 给出当下需求。"],
    ["english.jieli6a-count-distinct-london-place-labels-in-a-spoken-list", "按完整英文地名勾选听到的不同地点", "5-43", "完整站名是什么？/1", "map", "The train leaves ~North Park~.", "Get off at ~Park Street~.", "Park Street", "North Park", "下车听 get off at，两个地名虽然都有 Park，但组合不同。"],
    ["english.jieli6a-keep-the-plan-question-apart-from-the-feeling-question", "在英语关心对话中把感受问题和能否赴约的问题分开", "5-44", "哪句问能否赴约？/0", "chat", "~Can you still come~ at six?", "~How are you feeling~ now?", "The first line", "The second line", "come 和具体时间一起问能否出席。feeling 在问感受。"],
    ["english.jieli6b-buy-p31", "从野餐购物对话区分已有和待购食品", "5-45", "野餐还得买什么？/1", "meal", "We ~already have~ eggs.", "We ~still need~ apples.", "Apples", "Eggs", "already have 和 still need 把备好与欠缺分开。"],
    ["english.jieli6b-letter-p50", "从卡片对话辨认制卡目的", "5-46", "制卡的目的是什么？/0", "page", "It's ~to thank~ our teacher.", "I made it ~on Sunday~.", "Say thanks", "Mark Sunday", "不定式 to thank 说明目的。星期日是制作时间。"],
    ["english.jieli6b-look-p1", "从找人对话提取当下服饰", "5-47", "现在穿着什么？/0", "people", "She's ~wearing~ a red coat now.", "She ~usually wears~ a black one.", "A red coat", "A black coat", "找人看现在进行时，平时的衣服只作背景。"],
    ["english.listen-for-a-visit-place-action-and-reason", "听英语旅行对话时记录去处、活动和印象", "5-48", "旅行印象怎样？/1", "road", "I climbed a hill in ~Bath~.", "It was ~wonderful~.", "Wonderful", "Bath", "第二句评价经历，第一句交代地点和活动。"],
    ["english.match-a-lost-pet-to-a-description", "从寻宠对话提取外貌特征", "5-49", "寻找的猫长什么样？/0", "animal", "My cat has a ~white tail~.", "She sleeps in a ~black box~.", "A white tail", "A black tail", "颜色要紧跟正确名词，black 描述盒子。"],
    ["english.read-the-view-from-earth-or-space-in-an-english-caption", "听读英语说明时分清地面和太空看到的景物", "5-50", "太空视角看到什么？/1", "map", "On the ~ground~ I saw a street.", "From ~space~ I saw a blue planet.", "A blue planet", "A street", "先锁定 from space，再记下所见。"],
    ["english.record-an-english-oral-history-interview-with-source-and-permission", "在英语口述访谈中记录来源并核对使用许可", "5-51", "口述者允许做什么？/1", "chat", "~Jo~ told me a story.", "“You ~may quote~ me in class.”", "Quote in class", "Publish online", "may 给出许可，in class 限定使用场合。"],
    ["english.relay-a-stated-health-concern-and-confirmed-plan", "听英语对话转述感受和已经确认的安排", "5-52", "已经敲定的安排/1", "clock", "I'm ~excited~ about the trip.", "The bus is ~booked for eight~.", "Bus at eight", "Being excited", "booked 确认时间和交通，excited 只表达感受。"],
    ["english.she54-six-lower-distinct-festival-interview", "从同伴的英文节日访谈里区分两人共有和各自的经历", "5-53", "两人都做过什么？/1", "people", "I made a lantern ~and~ a cake.", "I made a ~lantern too~, but no cake.", "Make a lantern", "Make a cake", "too 和 but no 划出了两人经历的交集。"],
    ["english.she54-six-upper-distinct-missing-shopping-item", "根据英语备料对话找出还需购买的食品", "5-54", "还需购买什么？/0", "meal", "We ~need to buy~ carrots.", "There are ~enough~ potatoes.", "Carrots", "Potatoes", "need to buy 标出待购项，enough 表明已经足够。"],
    ["english.yilin-6l-summer-message", "从假期留言核对出发日和在外天数", "5-55", "要在外待多少天？/1", "clock", "We leave ~on the third~.", "We'll be away ~for six days~.", "Six days", "Three days", "on 引出出发日期，for 引出持续时间。"],
    ["english.yilin-6l-travel-reply", "听懂朋友是换了交通工具还是增加一段行程", "5-56", "火车是否取消？/0", "road", "~After the train~, take a bus.", "I'll meet you ~at the end~.", "No, both legs stay", "Yes, only the bus", "after 表示追加一段行程，火车仍在前面。"],
    ["english.fltrp-seven-upper-distinct-because-notes", "根据英语爱好访谈表中的问法分开原因与所学", "5-57", "学到了什么？/1", "plant", "I garden ~because~ it's relaxing.", "I've ~learnt to~ care for trees.", "Tree care", "Relaxation", "because 回答原因。learnt to 后面才是学到的技能。"],
    ["english.fltrp-seven-upper-distinct-dish-name", "用英文餐桌对话区分菜名引起的误会与实际食材", "5-58", "馅里实际有什么？/0", "meal", "The filling is ~red bean paste~.", "The name made me ~think of eggs~.", "Red beans", "Eggs", "filling 直接给出馅料，think of 是听菜名产生的联想。"],
    ["english.fltrp-seven-upper-distinct-note-in-story", "从英文故事里的一张留言辨认新的邀请", "5-59", "哪一句是新邀请？/1", "page", "~Thanks~ for last week's visit.", "~Would you come~ again on Friday?", "The second line", "The first line", "again 和 Friday 指向将来的拜访，上一句只是在致谢。"],
    ["english.fltrp-seven-upper-distinct-tact-script", "读家庭对话文字稿分清拒绝安排和嫌弃家人", "5-60", "拒绝的是哪件事？/1", "people", "I ~love spending time~ with you.", "I ~can't make~ dinner tonight.", "Dinner tonight", "All family visits", "拒绝的时间和活动都有边界。第一句还表达了亲近。"],
    ["english.pep-seven-lower-distinct-script-fix", "从英语校规对话中提取提醒后的正确行动", "5-61", "听到提醒要做什么？/0", "book", "Please ~put your phone away~.", "Oh, I thought I ~could use~ it.", "Put it away", "Use it", "please 引出现在的要求，thought 描述过去的理解。"],
    ["english.pep-seven-upper-distinct-owner-not-player", "按英语访谈中的更正区分物主和擅长者", "5-62", "球拍是谁的？/1", "sport", "Jo plays well. Is it ~Jo's~?", "No, it's ~Ben's~.", "Ben's", "Jo's", "擅长不等于拥有。No 后的所有格纠正物主。"],
    ["english.sflep-seven-lower-distinguish-a-prior-plan-from-an-offer-made-now", "从英语对话的决定时间分清原有计划和当场提议", "5-63", "哪件事是当场决定的？/0", "clock", "No seats? ~I'll stand~ then.", "I ~booked~ the train yesterday.", "Standing", "Booking the train", "then 承接现场情况，yesterday 表明订车票早已发生。"],
    ["english.she54-seven-lower-distinct-help-survey", "在英文互助访谈中分清提供帮助与接受帮助的人", "5-64", "谁帮助了谁？/0", "people", "~Lee helped Kim~ with maths.", "~Kim thanked Lee~ afterwards.", "Lee helped Kim", "Kim helped Lee", "两个句子的主语变了，感谢的方向与帮忙相反。"],
    ["english.she54-seven-upper-distinct-job-interview-impression", "在英文职业访谈中区分日常任务与个人感受", "5-65", "哪项是日常职责？/1", "work", "The work ~feels rewarding~.", "I ~check the stock~ each day.", "Checking stock", "Feeling rewarded", "each day 搭配实际工作动作，feels 表评价。"],
    ["english.she54-seven-upper-distinct-keeping-a-hobby", "在英文访谈中区分开始一项爱好与坚持下去的原因", "5-66", "坚持下去的原因/1", "sport", "I ~started~ because of a friend.", "I ~keep going~ for the challenge.", "The challenge", "A friend", "开始的契机和持续的动力分别跟着 started 和 keep going。"],
    ["english.symptom-and-feeling-keep-speaker-and-evidence", "转述英语对话时区分自述感受、他人观察和已确认信息", "5-67", "本人说的感受是什么？/0", "chat", "“~I'm nervous~,” says Fay.", "Jo ~thinks~ Fay looks calm.", "Nervous", "Calm", "Fay 自述紧张，Jo 只是觉得她看起来镇定。"],
    ["english.yilin-seven-lower-distinct-neighbour-plans", "从英文邻里周末对话区分日常习惯与即将实行的计划", "5-68", "这周末确定做什么？/1", "plant", "I ~usually~ read on Sundays.", "~This Sunday~ I'm planting trees.", "Plant trees", "Read", "指定日期和表示安排的进行时把计划从日常习惯中分出。"],
    ["english.yilin-seven-upper-distinct-festival-preference", "在英语节日对话中分清介绍的节日与最喜欢的节日", "5-69", "最喜欢的节日/1", "chat", "~Today I'll describe~ New Year.", "My ~favourite~ is the Moon Festival.", "Moon Festival", "New Year", "介绍对象与最爱可以不同，抓住 favourite。"],
    ["english.yilin-seven-upper-distinct-hobby-model", "从英文爱好访谈中区分榜样、原因和活动安排", "5-70", "谁是学习榜样？/0", "people", "I draw ~like my uncle~. He's my hero.", "I practise ~after school~.", "My uncle", "A schoolmate", "like 引出模仿对象。放学后是时间信息。"],
    ["english.bnu-eight-lower-reading-attention-channel", "从英文对话识别沟通工具带来的便利和干扰", "5-71", "哪一项造成干扰？/0", "screen", "~Alerts~ break my focus.", "Video calls ~help~ us talk.", "Alerts", "Video calls", "break my focus 指打断注意力，help 标记便利之处。"],
    ["english.fltrp-eight-lower-distinct-job-host", "根据英语职业访谈回答为主持人补出对应问题", "5-72", "主持人该追问什么？/1", "work", "We know ~where~ you work.", "“I ~repair bikes~ there.”", "What do you do?", "Where is it?", "repair bikes 在回答工作内容。地点已经知道了。"],
    ["english.fltrp-eight-upper-distinct-reluctant-yes", "读英语对话文字稿时分清勉强同意与主动期待", "5-73", "听出了什么态度？/1", "chat", "“Do come with us.”", "“~If I must~, I suppose.”", "Reluctant assent", "Eager interest", "if I must 和 I suppose 让同意显得勉强。"],
    ["english.fltrp-eight-upper-distinct-talk-example", "在英语访谈文字稿中把概括和随后的例子配对", "5-74", "举了哪一个具体例子？/0", "page", "~For example~, I run the book fair.", "I like ~helping out~ at school.", "The book fair", "Helping at school", "书展是具体活动，帮忙是在概括一类行为。"],
    ["english.hear-continuation-and-completion-in-choices-and-lists", "听辨英语列举和选择问句的接续与结束", "5-75", "最后选哪两种之一？/1", "meal", "We have ~tea, juice and milk~.", "Would you like ~tea or juice~?", "Tea or juice", "All three drinks", "and 列库存，or 把最后的问题缩到两个选项。"],
    ["english.kepu8-lower-keep-outcomes-with-their-households", "在英文风暴对话中分清不同家庭的情况", "5-76", "哪家停了电？/0", "night", "~The Li family~ lost power.", "~The Wus~ lost a roof tile.", "The Lis", "The Wus", "停电对应 lost power。两家在同一场风暴中的情况不同。"],
    ["english.kepu8-lower-repayment-note-from-dialogue", "从借款英语对话记录每月归还额", "5-77", "每月归还多少？/0", "clock", "I'll return ~twenty each month~.", "I borrowed ~a hundred~.", "Twenty", "A hundred", "each month 标出每期数目，borrowed 是借到的总额。"],
    ["english.ljpep-eight-upper-distinct-hobby-reason", "在英语爱好访谈里把活动、时段和意图分开记录", "5-78", "为什么画速写？/1", "plant", "I sketch birds ~at dawn~.", "It's ~to remember~ their shapes.", "Remember shapes", "At dawn", "to remember 引出意图，at dawn 是时段。"],
    ["english.ljpep-eight-upper-distinct-object-meaning", "从英语争执对话找出普通物品对当事人的特殊意义", "5-79", "物品为何重要？/1", "work", "It's an ~ordinary~ pencil.", "It was ~my grandfather's~.", "Family connection", "High price", "普通铅笔有特别的家庭来历，对话没把价值归于价钱。"],
    ["english.ljpep-eight-upper-distinct-shopping-goal", "在英语购物对话里区分能买得起和符合储蓄目标", "5-80", "买完能达到储蓄目标吗？/1", "work", "The bag leaves me ~four~ dollars.", "I want to ~save five~. That's short.", "No, a dollar short", "Yes, just enough", "剩余四元比目标五元少一元，买得起也可能影响储蓄目标。"],
    ["english.pep-eight-lower-distinct-activity-or-purpose", "从英文兴趣访谈辨认活动名称和参加目的", "5-81", "参加活动的目的/1", "book", "I'm in the ~book club~.", "I joined ~to meet other readers~.", "Meet readers", "The book club", "to meet 说明目的。club 只给出组织名称。"],
    ["english.pep-eight-lower-distinct-feelings-not-facts", "从英文同伴争执对话区分触发事件、情绪与后续行动", "5-82", "争执后做了什么？/1", "chat", "Ben took my pen. I ~felt cross~.", "~Then~ I asked for it back.", "Asked for it back", "Felt cross", "先是物品被拿走，再出现情绪，then 后才是后续行动。"],
    ["english.pep-eight-lower-distinct-repair-promise", "从英文和解对话中分开道歉、解释和以后承诺", "5-83", "以后怎样做？/0", "chat", "~I'll ask first~ next time.", "~Sorry~, I thought it was mine.", "Ask first", "Assume it's mine", "I'll 和 next time 表示承诺，thought 在解释先前的误会。"],
    ["english.pep-eight-upper-distinct-guide-to-cook", "根据英文听力文字稿的角色和动词识别话题切换", "5-84", "新话题转到什么？/1", "work", "The ~coach~ tells us to run.", "~Now the cook~ shows us how to bake.", "Baking", "Running", "人物从教练换成厨师，动作也从跑步换成烘焙。"],
    ["english.sh8-help-use-english-plan-phrases-with-the-confirmation-shown-in-the-conversation", "按对话中的确认信息把志愿计划与设想分开说", "5-85", "志愿计划已确认哪一项？/0", "book", "Our reading slot is ~confirmed~.", "We ~might~ also clean the park.", "Reading", "Park cleanup", "confirmed 给出确定事项。might 保留可能性。"],
    ["english.sh8-heritage-keep-a-present-craft-audience-distinct-from-a-possible-new-group", "从英语工艺访谈区分已在参加的群体和以后可能加入的人", "5-86", "谁已经参与？/0", "people", "~Parents are weaving~ with us.", "Teachers ~might join~ next term.", "Parents", "Teachers", "进行时表示已经参与，下一学期可能参加的是教师。"],
    ["english.she-eight-lower-distinct-second-opinion", "在英语选衣对话中辨认向同伴再次求证的说法", "5-87", "哪句在再次求证？/1", "work", "I ~like~ this jacket.", "The blue one, ~right~?", "The second line", "The first line", "句末 right 带问号，邀请同伴确认刚才的选择。"],
    ["english.yilin-eight-lower-address-turn", "在英语对话里分清怎样称呼与怎样问候", "5-88", "希望别人怎样称呼？/1", "chat", "~Good morning~!", "Please ~call me~ Alex.", "Alex", "Good morning", "call me 给出希望使用的称呼。第一句只是问候。"],
    ["english.yilin-eight-lower-change-collocation", "用英语城市访谈中的搭配区分吸引人才与赢得荣誉", "5-89", "城市吸引了什么？/0", "map", "The city ~attracts artists~.", "It ~wins awards~ for its parks.", "Artists", "Awards", "attracts 的宾语是人，wins 的宾语才是奖项。"],
    ["english.yilin-eight-upper-distinct-diy-match", "从英文手作对话匹配作品和所需活动", "5-90", "编篮子用哪个动作？/0", "work", "~Weave~ strips to make a basket.", "~Fold~ paper for the bird.", "Weave", "Fold", "动作与作品配对，编织对应篮子，折纸对应小鸟。"],
    ["english.yilin-eight-upper-distinct-talent-habit", "用英语学习对话区分天赋判断与实际练习行为", "5-91", "具体练习行为是什么？/1", "book", "“She's ~talented~,” they say.", "She ~writes a page~ each day.", "Writes a page", "Is talented", "writes 指可观察的行动。talented 是他人的评价。"],
    ["english.yilin-eight-upper-distinct-weather-preference", "在英语季节对话中区分当天状况和通常偏好", "5-92", "通常更喜欢什么季节？/0", "sun", "I ~prefer winter~.", "It's hot ~today~.", "Winter", "Summer", "prefer 直接表达偏好，today 只说当天状况。"],
    ["english.bnu-nine-upper-keep-a-viewers-history-apart-from-film-judgements", "听英文改编作品访谈时分栏记录接触原著的经历和影片褒贬", "5-93", "怎样评价改编电影？/1", "screen", "I ~read the book~ last year.", "I ~found the film slow~.", "It felt slow", "I read the book", "第二句是影评。第一句只是交代读原著的经历。"],
    ["english.fltrp-nine-upper-distinct-reuse-method", "根据英语访谈文字区分拆解再制和保留物体另作新用", "5-94", "怎样处理了这个瓶子？/1", "work", "Did you ~break it up~?", "No. I ~kept it whole~ as a vase.", "Reused it whole", "Took it apart", "No 否认拆解，kept it whole 表示保留整体改变用途。"],
    ["english.fltrp-wusi-nine-distinct-prediction-list", "在英文未来旅行访谈前区分交通、住宿和活动预测", "5-95", "预测将住在哪里？/0", "road", "We ~might stay~ in a floating hotel.", "We ~could travel~ by air taxi.", "Floating hotel", "Air taxi", "stay 搭配住宿地点。两句都是预测，交通不能填入住宿。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-spectators", "在英文观赛对话中分清本人和家人的选择", "5-96", "谁想看篮球赛？/0", "sport", "~I~ want to watch basketball.", "~My dad~ prefers tennis.", "The speaker", "The speaker's dad", "I 与父亲各有选择，先听主语再记项目。"],
    ["english.pep-nine-upper-distinct-admiration-motive", "在英文敬佩人物对话中把事实与个人志向分开", "5-97", "哪一项是个人志向？/1", "people", "My aunt ~teaches~ science.", "~I hope to~ teach too.", "Teach one day", "My aunt's job", "hope to 指未来愿望。第一句陈述现在的工作。"],
    ["english.pep-nine-upper-distinct-correction-effective-time", "从英文对话纠正语中确定最后确认的时间", "5-98", "更正后几点见面？/1", "clock", "Let's meet at ~five~.", "Sorry, ~I mean six~.", "Six", "Five", "I mean 标记修正，后一时刻替换原来的五点。"],
    ["english.sflep-nine-lower-distinguish-mother-tongue-from-bilingual-ability", "读英语访谈时分清母语占比与能使用两种语言的比例", "5-99", "会用两种语言的占比/0", "bars:60:35", "~Sixty percent~ use two languages.", "~Thirty-five percent~ grew up with A.", "60 percent", "35 percent", "use two 是使用能力，grew up with A 是成长语言背景。"],
    ["english.sflep-nine-lower-share-a-paper-by-depth-of-reading", "根据英语读报对话区分浏览标题和细读版面并安排分阅", "5-100", "想细读哪一版？/1", "book", "I'll ~skim~ the headlines.", "Pass me sports ~to read closely~.", "Sports", "Headlines", "skim 是浏览。to read closely 指出细读目的和版面。"],
    ["english.sh9-food-compare-a-diet-description-with-whats-on-one-meal-record", "把英文对话中的餐次记录与笼统自述对照", "5-101", "当天有没有吃早餐？/1", "meal", "“I ~always~ have breakfast.”", "“But ~today I skipped it~.”", "No", "Yes", "概括中说 always，具体到今天的记录给出了例外。"],
    ["english.she54-nine-lower-hobby-phrases", "从英语对话分清开始一项爱好与继续原有活动", "5-102", "新开始的是哪一项？/0", "sport", "I ~took up~ tennis in May.", "I ~still~ go swimming.", "Tennis", "Swimming", "took up 表明开始，still 说明原有活动还在继续。"],
    ["english.yilin-nine-upper-distinct-quiet-credit", "根据英文对话区分谦虚和缺少自信", "5-103", "哪一句承认自己能做到？/1", "chat", "“Your talk was excellent!”", "“Thanks. ~I can do it~ with practice.”", "The reply", "The praise", "回答承认自己能做到，同时提到练习。没有否定自己的能力。"]
  ].forEach(install);
  [
    ["english.read-an-animal-observation-card-with-a-time-limited-claim", "从动物观察卡提取昼夜活动并保留观测范围", "6-0", "这一晚/每天/0", "night", "An owl flew ~at night~.", "We watched for ~one night~.", "We saw it fly that night.", "It flies every night.", "at night 给出时段，one night 说明只观察了一晚。"],
    ["english.rule-applies-place-time-check", "根据英文规则的地点和时间判断它此时是否适用", "6-1", "只看时间/时间与地点/1", "clock", "~Hall~ · Keep quiet from ~2 to 3~.", "We are in the ~garden~ at two.", "The hall rule names no garden.", "The garden must be quiet at two.", "时间符合，但规则只写了 hall，花园规定仍待查。"],
    ["english.jieli5a-appendix-check-whether-all-includes-only-the-speakers-stated-group", "从说话人的小组判断 all 的实际范围", "6-2", "所有学生/这个小组/1", "people", "We are the ~red team~.", "~All of us~ have caps.", "Everyone on Red has a cap.", "Everyone at school has a cap.", "us 指说话人所在的红队。all 包含的成员由 us 决定。"],
    ["english.compare-school-accounts-by-shared-fields-and-scope", "按共同字段比较英文校园记录并保留适用范围", "6-3", "同一时段/全年/0", "bars:8:5", "~Monday~ · East had ~8~ readers.", "~Monday~ · West had ~5~ readers.", "East had more on Monday.", "East had more every day.", "同一天都统计阅读人数，8 大于 5，其他天没有记录。"],
    ["english.yilin-eight-upper-distinct-compare-reference", "从英语资料表的不同地区栏目辨认信息适用范围", "6-4", "南部/全境/0", "map", "~North~ · There is snow.", "~South~ · It is rainy.", "It is rainy in the south.", "It is rainy everywhere.", "栏目限制地区。北部的雪和南部的雨是两条记录。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-etiquette", "按英文餐桌礼仪文字稿判断建议适用于哪个场合", "6-5", "所有餐桌/此处的晚餐/1", "meal", "~At our host's dinner~, wait.", "Let the host sit ~first~.", "Wait at this dinner.", "Wait at every meal everywhere.", "这条建议写给这一次做客用餐的人。"],
    ["english.pep-three-lower-reading-always-exception", "用英语人数变化的例子检验 always", "6-6", "一直增加/一次下降/1", "bars:5:8:6", "Monday ~5~. Tuesday ~8~.", "Wednesday ~6~.", "The number fell after Tuesday.", "The number always went up.", "5 到 8 是升，8 到 6 是降。一次下降就足以否定 always。"],
    ["english.read-a-clock-description-with-a-shadow-evidence-limit", "从英语日晷说明读出影子证据和适用条件", "6-7", "有阳光时/全天候/0", "sun", "Use the dial ~in sunshine~.", "Read the ~shadow~ on it.", "Look for a shadow in sunlight.", "It works in every kind of weather.", "说明把读影子和有阳光的条件连在一起。"],
    ["english.yilin3-keep-one-pictured-animal-apart-from-the-group-on-a-card", "给英语动物卡分别写图中个体与一类动物的事实", "6-8", "这只/这一类都/0", "animal", "~This cat~ has a white tail.", "Cats are ~mammals~.", "This cat has a white tail.", "All cats have white tails.", "白尾巴属于被描述的个体。第二句才是类别信息。"],
    ["english.pep4-farm-reading-keep-some-when-reporting-how-farms-differ", "用 some 保留课文比较农场时的范围", "6-9", "每座农场/有些农场/1", "plant", "~Some~ farms grow rice.", "Others grow ~tea~.", "Some farms grow rice.", "All farms grow rice.", "保留 some。第二句也没有说种茶的农场还种什么。"],
    ["english.beijing-five-lower-compare-two-seed-travel-captions-without-saying-all", "比较英语种子旅行卡时保留 some 所说的范围", "6-10", "一些种子/所有种子/0", "plant", "~Some~ seeds float on water.", "~Some~ travel in the wind.", "Some seeds travel by wind.", "All seeds travel by wind.", "卡片介绍了不同途径，两处 some 都没有给出全部范围。"],
    ["english.beijing-five-lower-describe-only-visible-parts-in-a-plant-sketch", "用英语只介绍植物画里看得见的部分", "6-11", "推断根长/可见部分/1", "plant", "My sketch shows ~two leaves~.", "The roots are ~out of sight~.", "I can see two leaves.", "The plant has no roots.", "没画出根只说明看不见，不能由此断定没有根。"],
    ["english.jieli5a-life-distinguish-an-unshown-ending-from-an-observed-action", "从最后画格区分看到的动作与仍未证实的结局", "6-12", "动作片段/最终胜负/0", "sport", "~Last frame~ · Bo kicks the ball.", "It flies ~towards~ the goal.", "Bo kicks towards the goal.", "Bo wins the match.", "towards 只说明方向。是否进球、是否赢球还未知。"],
    ["english.jieli5b-hobby-avoid-turning-an-observed-routine-into-a-claimed-interest", "区分观察到的习惯和本人明确说出的兴趣", "6-13", "观察次数/本人说法/1", "book", "I see Lan ~read~ every day.", "Lan says, “~I love chess~.”", "Lan says she loves chess.", "Lan says she loves reading.", "你观察到的是阅读习惯。表达喜好的是本人说出的 love chess。"],
    ["english.beijing-six-lower-leave-an-age-unknown-when-only-class-is-given", "合读英语自述时分清同班能推知和不能推知的信息", "6-14", "所有爱好/共同班级/1", "people", "Mei · I'm in ~Class 3~. I swim.", "Lin · I'm in ~Class 3~ too.", "They are in the same class.", "They both swim.", "两份自述都明确说了班级，只有 Mei 提到游泳。"],
    ["english.beijing-six-upper-limit-a-smart-clothing-claim-to-some", "保留英文智能服装说明里 some 和 can 的范围", "6-15", "部分具备能力/全部持续发生/0", "work", "~Some~ smart coats ~can~ light up.", "Press the button to start.", "Some coats can light up.", "All smart coats shine all day.", "some 限制数量，can 说明能力，按下按钮才开始。"],
    ["english.beijing-six-upper-preserve-unknown-and-approximate-dates", "在英文人物年表里保留问号和 about 所表示的不同情况", "6-16", "确切年份/约数和未知/1", "clock", "Born · ~about~ 1900", "First show · ~?~", "The birth year is approximate.", "The first show was in 1900.", "about 加年份表示约数。问号单独列在首展一栏，表示年份未知。"],
    ["english.fltrp-wusi-six-lower-distinct-rare-individual", "读英文特殊动物报道时区分个体与种群", "6-17", "一只个体/种群全体/0", "animal", "Keepers saw ~one~ pale bear.", "~It~ climbed a tree.", "One pale bear climbed a tree.", "All bears there were pale.", "one 和 it 指同一只熊，其他熊的颜色没有被描述。"],
    ["english.fltrp-wusi-six-lower-distinct-trip-imagination", "在英文古城游记中辨认现存遗迹和想象还原", "6-18", "眼前遗存/想象复原/0", "museum", "I ~saw~ an old stone gate.", "I ~imagined~ bright flags.", "A stone gate was still there.", "Bright flags were still there.", "saw 引入亲眼所见，imagined 引入想象。"],
    ["english.fltrp-wusi-six-upper-distinct-survey", "用英文班级调查数据选出范围恰当的结论", "6-19", "全校/受访同学/1", "bars:8:2", "~10 in my class~ answered.", "~8~ chose blue. Two chose red.", "Most respondents chose blue.", "Most pupils at school chose blue.", "8 超过受访 10 人的一半。未调查全校。"],
    ["english.jieli6a-distinguish-a-young-animal-from-the-species-in-a-profile", "读英语动物短文时区分幼崽专属信息和常规介绍", "6-20", "所有年龄/仅幼崽/1", "animal", "~Cubs~ drink milk.", "Bears have fur.", "Bear cubs drink milk.", "Every adult bear drinks milk.", "第一句的主语是 cubs。换成年熊就改变了适用年龄。"],
    ["english.jieli6a-retain-some-in-an-animal-colour-caption", "用英语介绍动物颜色时保留 some 的范围", "6-21", "some/all/0", "animal", "~Some~ cats are black.", "Here is ~one~ black cat.", "Some cats are black.", "Every cat is black.", "一个例子可以支持 some，无法推出 every。"],
    ["english.jieli6a-tell-a-museum-display-from-an-imagined-ride", "用英语区分博物馆里看到的展品与想象中的体验", "6-22", "展馆所见/假想经历/0", "museum", "We ~saw~ a model ship.", "~Imagine~ sailing on it!", "We saw a model ship.", "We sailed on a real ship.", "第二句邀请读者想象。游记里明确看到的是模型。"],
    ["english.museum-note-pair-observation-and-label-evidence", "用英语区分自己观察到的特征与展签提供的说明", "6-23", "说明牌/目测/0", "lens", "I ~see~ a green bowl.", "The ~label~ says it is 200 years old.", "The label gives its age.", "I can see its age from the colour.", "绿色可以直接看到，年代来自展签。"],
    ["english.check-a-future-food-claim-against-evidence-and-limit", "用英语食物创新短文区分试验结果和推广预测", "6-24", "推广保证/试吃结果/1", "meal", "At a ~trial~, 7 of 10 liked it.", "It ~may~ sell well.", "Seven liked it in this trial.", "It will sell well in every shop.", "7 人是已测结果，may 提示销量仅是预测。"],
    ["english.collect-icebreaker-preferences-with-consent-and-evidence", "用英语确认可分享的共同点并写清同伴自述与观察", "6-25", "印象相似/双方确认/1", "chat", "I ~like maps~. I saw Jo draw.", "Jo says, “~I like maps~, too.”", "We both like maps.", "We both love drawing.", "两人明确说到喜欢地图。看到画画还不能确定喜好。"],
    ["english.describe-a-food-variation-with-origin-and-observation", "比较食物的不同做法时分清观察和起源依据", "6-26", "做法/起源/0", "meal", "~Here~ they steam these buns.", "~Next door~ they bake them.", "The cooking methods differ.", "Steamed buns were invented here.", "蒸和烤可以直接比较，发源地还需历史资料。"],
    ["english.explain-a-river-city-relationship-from-english-evidence", "用英语说明一条河流与城市的关系及其证据", "6-27", "位置关系/建城原因/0", "map", "Our map shows a ~river~.", "It runs ~through~ our town.", "The river crosses the town.", "The river made people build it.", "地图支持空间关系。建城动机要另外找材料。"],
    ["english.fltrp-seven-lower-distinct-fun-examples", "在英语说理段落中判断共同活动怎样支持交友观点", "6-28", "保证交友/提供机会/1", "people", "~At choir~ we work together.", "I ~met~ two new friends there.", "Choir can help us meet people.", "Everyone at choir makes friends.", "用个人经历说明共同活动提供相识的机会。"],
    ["english.fltrp-seven-lower-distinct-leisure-chart", "从英语休闲调查条形图中核对范围与排名", "6-29", "所有城市/本组排名/1", "bars:9:6:3", "~Club poll~ · Read 9, swim 6.", "Draw ~3~. One vote each.", "Reading leads in this poll.", "Reading leads in every city.", "9 高于 6 和 3。统计对象是参加这次投票的社团成员。"],
    ["english.fltrp-seven-lower-distinct-signature-dish", "用英语从餐馆介绍中找招牌菜的依据", "6-30", "菜单标注/价格高低/0", "meal", "~House special~ · Bean soup $4", "Fish $9 · Rice $2", "Bean soup is the house special.", "Fish is the house special.", "house special 直接标出招牌。最贵的鱼没有这个标记。"],
    ["english.fltrp-seven-lower-distinct-training-log", "给英文运动报道中的长期投入与比赛表现分别找依据", "6-31", "比赛成绩/训练经历/1", "sport", "She ~trained for six years~.", "She ~came second~ today.", "Six years show long practice.", "Second place shows six years.", "时长说明投入，名次说明今天的比赛表现。"],
    ["english.fltrp-seven-upper-distinct-first-morning", "用英语从开学准备图中分清眼前活动和人物猜想", "6-32", "眼前动作/未来计划/0", "book", "I ~see~ Kai packing books.", "~Maybe~ he will go to school.", "Kai is packing books.", "Kai is certainly off to school.", "图片中的装书动作有依据。maybe 后的去向仍是猜想。"],
    ["english.fltrp-seven-upper-distinct-new-evidence", "用英语区分动物博客中的资料发现与回到现场的观察", "6-33", "资料/现场/1", "lens", "A book ~says~ foxes live here.", "Back at the park I ~saw tracks~.", "I saw tracks in the park.", "I saw a fox in the park.", "书上说有狐狸，亲眼所见是足迹，足迹归属仍待核实。"],
    ["english.fltrp-wusi-seven-lower-distinct-smart-city-idea", "给英语智慧城市讨论区分原文例子和个人补充设想", "6-34", "原文实例/个人设想/0", "screen", "The ~article~ shows smart lights.", "~I'd add~ a robot bus.", "Smart lights are in the article.", "The article shows a robot bus.", "I'd add 引出个人补充，不能算到原文里。"],
    ["english.fltrp-wusi-seven-upper-distinct-fable-moral", "依据英文寓言结局判断哪条教训有行动支持", "6-35", "结局支持/无关口号/0", "book", "A bird ~freed~ a trapped mouse.", "Later the mouse ~helped~ the bird.", "Kindness can come back.", "Speed always wins.", "先救助，后得到帮助，两次行动共同支持回报的教训。"],
    ["english.fltrp-wusi-seven-upper-distinct-first-person-account", "读英文亲历者口述分清个人经历和集体状况", "6-36", "全体情况/个人经历/1", "chat", "“~I~ crossed the bridge on foot.”", "“~I~ got home at nine.”", "The speaker walked across.", "Everyone crossed on foot.", "第一人称只报告讲述者自己的经历。"],
    ["english.rebut-a-food-myth-with-the-texts-scope-and-qualification", "用英文材料的限定条件改写笼统的饮食说法", "6-37", "所有饭菜/这份做法/1", "meal", "~In our soup~, beans add flavour.", "We ~sometimes~ use less salt.", "We sometimes cut salt here.", "Every dish needs less salt.", "同时保留菜品和频率，不能推出所有菜都要少放盐。"],
    ["english.yilin-seven-upper-distinct-lifestyle-notes", "核对英语生活记录中的人物、习惯及频率限定", "6-38", "经常/每一天/0", "clock", "Ivy ~often~ walks to school.", "On Friday she ~took the bus~.", "Ivy often walks to school.", "Ivy walks to school every day.", "often 允许例外，周五乘公交就给出一个例外。"],
    ["english.accept-a-future-interview-inference-only-with-its-supported-scope", "从英语未来访谈推断观点时保留原话范围", "6-39", "可能/保证/0", "chat", "“~I think~ some cars ~may~ fly.”", "“It could take years.”", "The speaker sees a possibility.", "All cars will fly next year.", "I think 和 may 都留下余地，原话还把数量限在 some。"],
    ["english.bnu-eight-lower-reading-animal-signals", "依据英文动物行为描述给推断加上限制", "6-40", "确定原因/可能解释/1", "animal", "A cat ~ran~ as the bell rang.", "It ~may~ have been afraid.", "It may have been afraid.", "The bell certainly scared it.", "动作和铃声同时出现，害怕是可能的解释。"],
    ["english.bnu8l-explain-what-a-communication-example-proves-and-where-it-stops", "说明英语举例具体支持了什么及结论能推到哪里", "6-41", "每位乘客/这个例子/1", "road", "A new path saved ~me~ time.", "~My trip~ took ten minutes less.", "This path saved me ten minutes.", "It saves everyone ten minutes.", "事例支持这一次个人体验，其他人的路线和速度可能不同。"],
    ["english.bnu8l-test-a-language-learning-debate-claim-with-a-matching-translation-case", "用同一任务的试例核对英语辩论中的翻译主张", "6-42", "同一句测试/所有翻译/0", "screen", "~Same line~ · A missed “not”.", "B ~kept~ the negative.", "B kept the meaning of “not” here.", "B always translates perfectly.", "比较双方处理同一句否定词的结果，只能说明这一次。"],
    ["english.compare-money-forms-by-exchange-and-storage-constraint", "从英文资料比较直接交换和不同支付媒介的适用条件", "6-43", "条件相合/普遍通用/0", "work", "Jo ~wants rice~. I want her tea.", "I have rice. This shop takes ~cash~.", "Jo and I can swap rice for tea.", "Every shop accepts tea as cash.", "两人恰好互需才适合直接交换，商店收现金是另一条规则。"],
    ["english.distinguish-an-english-tradition-account-from-dated-evidence", "区分英语节俗来历传说与有日期的习俗记录", "6-44", "传说情节/有日期的记录/1", "book", "A ~legend~ tells of a magic lamp.", "A ~1920 diary~ mentions a parade.", "The diary records a parade.", "The diary proves the magic story.", "日记只记载游行，不能用它证明传说的情节。"],
    ["english.distinguish-first-observed-growth-from-germination-time-in-english", "用英语区分第一次记录到出芽和变化何时发生", "6-45", "首次发现/精确发生时间/0", "plant", "At ~8~ there was no shoot.", "At ~10~ I first saw a shoot.", "I first saw it at ten.", "It came up at exactly ten.", "两次观察之间有间隔。十点是第一次看见的时刻。"],
    ["english.fltrp-eight-lower-distinct-farewell-scene", "从英语告别演讲开场判断时机和回忆范围", "6-46", "毕业时回望/入学时计划/0", "chat", "~Today we graduate~.", "I recall ~our first school trip~.", "The speaker recalls a trip.", "The speaker predicts every trip.", "开头确定毕业时刻，回忆的范围是第一次学校旅行。"],
    ["english.fltrp-eight-lower-distinct-scientist-common", "从英文科学家简介中找出有资料支持的共同点", "6-47", "记载共同点/推测共同点/0", "book", "A studied birds ~outdoors~.", "B took notes ~in the field~.", "Both worked in the field.", "Both studied the same birds.", "outdoors 和 in the field 都支持实地工作，B 的研究对象尚不清楚。"],
    ["english.fltrp-eight-upper-distinct-crowd-reading", "读英语社交场景图时给不确定的感受留余地", "6-48", "确切内心/可能感受/1", "people", "A guest ~looks down~.", "Her hands are ~still~.", "She might be shy.", "She is certainly angry.", "姿态可以观察到。感受需要本人说明，用 might 留出其他解释。"],
    ["english.fltrp-eight-upper-distinct-paired-scenes", "比较英文灾害题材的两幅图并标出推测", "6-49", "可见变化/确定原因/0", "map", "~Before~ · We see a bridge.", "~After~ · Part is ~under water~.", "Water now covers part of it.", "A storm destroyed the bridge.", "图里能看到淹没，桥是否损坏及原因都需另查。"],
    ["english.fltrp-wusi-eight-upper-distinct-digital-audience", "区分英文数字展览说明中的记录保存与扩大观看范围", "6-50", "自动吸引访客/提供观看途径/1", "screen", "They ~saved scans~ of old art.", "Visitors ~can view~ them online.", "Online viewing is possible.", "All visitors now use the site.", "扫描留档，在线提供观看途径。使用人数要看访问记录。"],
    ["english.kepu8-learner-preserve-purpose-and-owner-in-an-al-adjective-phrase", "用 -al 形容词区分学习材料的用途、范围和内容", "6-51", "地理范围/用途/1", "book", "The ~national~ site has maps.", "It offers ~educational~ films.", "Educational describes a purpose.", "Educational means nationwide.", "educational 指用于教育，national 才表示国家范围或层级。"],
    ["english.kepu8-lower-limit-a-conclusion-about-computers", "从英语电脑发展资料中提炼有数据支持的结论", "6-52", "两台样机/所有新电脑/0", "screen", "A ran the ~same test~ in 8 s.", "B ran it in ~5 s~.", "B took three seconds less.", "Every new computer is faster.", "只比较相同测试的两条记录，8 减 5 等于 3。"],
    ["english.ljpep-eight-upper-distinct-cautious-words", "改写英语科普判断题时保留 some 与 may 的范围", "6-53", "部分且可能/全部且必然/0", "plant", "~Some~ plants ~may~ lose leaves.", "Cold is one possible cause.", "Some may lose leaves.", "All plants must lose leaves.", "some 限定对象，may 说明有这种可能性。"],
    ["english.ljpep-eight-upper-distinct-counterexample", "辨认英语沙漠说明中的反例究竟推翻了哪一种概括", "6-54", "几乎不下雨/一定炎热/1", "sun", "~Some deserts are cold~.", "They still get ~little rain~.", "Not all deserts are hot.", "All deserts get lots of rain.", "寒冷沙漠是对全部炎热的反例，少雨这一点没有被推翻。"],
    ["english.pep8-turn-a-brochure-research-question-into-a-supported-caption", "用英语资料卡回答研究问题并保留证据范围", "6-55", "这块样地/整个地区/0", "plant", "We counted trees in ~Plot 2~.", "Of 10 trees, ~6~ were pines.", "Six in Plot 2 were pines.", "Most trees in town were pines.", "分子和分母都来自第二块样地，不能换成全镇。"],
    ["english.renai8l-retain-place-and-speaker-qualifiers-in-an-english-cultural-summary", "复述英语文化材料时保留地区、人数和叙述者限定", "6-56", "全国/说话人的村子/1", "chat", "“~In my village~, ~some~ families", "make lanterns in winter.”", "Some local families make them.", "Every family in the country does.", "叙述者只谈本村的一些家庭，不能扩大到全国。"],
    ["english.sh8-body-compare-two-eye-contact-guidelines-without-merging-audiences-or-geographic-scopes", "对读英语礼仪材料时保留具体场景和限定词", "6-57", "这次拜访/所有地区/0", "work", "~In this home~, guests ~usually~", "leave shoes at the door.", "Guests here usually do this.", "All visitors everywhere must do it.", "in this home 限定场景，usually 留有例外。"],
    ["english.sh8-body-explain-a-visitor-s-explicit-reason-separately-from-a-staff-member-s-impression", "分别说明别人怎样理解表现与到访者确认的理由", "6-58", "旁人的解释/本人确认/1", "chat", "We ~thought~ he was bored.", "He ~said~, “I was tired.”", "He said he was tired.", "He said he was bored.", "thought 标出旁人的判断。本人确认的理由是疲倦。"],
    ["english.sh8-comics-compare-firsts-by-medium-region-and-film-length-scope", "比较动画史上的“第一”时，把地域、片长和制作方式的范围写全", "6-59", "省内长篇定格/全球所有形式/0", "screen", "The province’s first ~feature-length~", "~stop-motion~ film here.", "First stop-motion feature in this province.", "The world's first animated film.", "保留省内、长篇和定格三个条件。这里是虚构展签用语。"],
    ["english.sh8-imagine-attach-a-because-clause-to-the-belief-it-supports-rather-than-the-unconfirmed-event", "给因为句接上有来源的判断并保持事件证据范围", "6-60", "一段路况/整个城市/0", "road", "The ~route report~ says:", "Ice blocked ~Hill Road~.", "Hill Road closed because of ice.", "All roads closed because of ice.", "路况报告点名了 Hill Road，because of 后写该路段的原因。"],
    ["english.sh8-wildlife-pair-a-protection-achievement-claim-with-a-record-of-its-effect", "从保护行动和已有观测分辨哪条英语陈述有成果依据", "6-61", "行动数量/观测结果/1", "plant", "We ~built~ six nest boxes.", "We ~recorded~ birds in two.", "Birds used two of the boxes.", "All six had nesting birds.", "建成六个是行动记录，观察到鸟的只有两个。"],
    ["english.she54-eight-upper-distinct-evidence-bins", "把英文研究记录分配给对应的观点并判断证据限度", "6-62", "直接证明原因/记录同时变化/1", "bars:4:6", "~Same site~ · Trees grew taller.", "Bird counts ~rose from 4 to 6~.", "Both rose during this study.", "Tree height caused the rise.", "记录支持两项同时增加，其他因素没有排除。"],
    ["english.she54-eight-upper-distinct-opinion-plan", "为英语观点文安排理由和对应事例并检查结论范围", "6-63", "有时能帮助/保证人人受益/0", "book", "A ~reading pair~ shares ideas.", "~I~ learnt a word from my partner.", "A partner can help with words.", "Partners teach everyone every word.", "一个人学会一个词是例证，支持“有可能帮助”。"],
    ["english.yilin-eight-upper-distinct-narrator-time", "根据英文第一人称经历区分听见声音与后来确认的事实", "6-64", "先听后证实/当时看见/0", "night", "I ~heard~ a knock in the dark.", "~Later~ Jo said, “I knocked.”", "I heard it before Jo told me.", "I saw Jo knock in the dark.", "先听见声音，后来才由 Jo 的话确认，叙述者没说亲眼看见。"],
    ["english.yl-eight-limit-solar-term-claims-to-observed-years", "给英文节气调查结论保留地点和年份范围", "6-65", "每年全国/一地一年/1", "sun", "~Town A~ · Spring survey, ~2024~.", "Three families flew kites.", "Three did so here in 2024.", "All towns do so every spring.", "调查标出了地点和年份，不能推广到全国历年。"],
    ["english.classify-listening-claims-as-supported-contradicted-or-not-given", "从英语听力记录区分原话支持、反证和未提及", "6-66", "明确否定/没有提及/0", "chat", "“I came by bus, ~not by car~.”", "“I left at six.” ~No fare given~.", "The speaker ruled out a car.", "The speaker ruled out a fare.", "not by car 是反证。没谈票价不代表免费。"],
    ["english.distinguish-a-conservation-organization-from-a-risk-register", "在英语保护报告中区分行动来源和物种风险评估", "6-67", "行动记录/风险评估/0", "lens", "A ~club report~ lists 5 cleanups.", "No ~risk review~ is attached.", "The club reports five cleanups.", "The species is now out of danger.", "清理次数能核对，物种风险要另看评估。"],
    ["english.fltrp-nine-upper-distinct-cultural-evidence", "从英语出土物说明判断文化交流推论的范围", "6-68", "直接确定路线/提供交流线索/1", "museum", "Two sites had ~similar~ bowls.", "No travel record ~survives~.", "The bowls may suggest contact.", "They prove the exact trade route.", "相似器物提供交流线索，路线还要其他证据。"],
    ["english.fltrp-wusi-nine-distinct-belief-clues", "从英语受挫自述辨认暂时困难和固定自我评价", "6-69", "永久能力/这次表现/1", "sport", "“I missed ~today's~ shot.”", "“I'll ~practise~ again.”", "I missed one shot today.", "I can never play well.", "一次未中有时间边界，never 把它变成永久的结论。"],
    ["english.fltrp-wusi-nine-distinct-rock-evidence", "在英文遗址游记中辨别目击形态与用途推测", "6-70", "眼前形态/确定用途/0", "museum", "We ~saw~ a round pit.", "It ~might~ have held water.", "The pit was round.", "It certainly held water.", "round 是看到的形状。might have 表明用途只是推想。"],
    ["english.identify-a-museum-test-by-the-evidence-it-records", "按检验记录的证据类型解读英文藏品说明", "6-71", "材质检验/作者身份/0", "lens", "The lab ~identified silver~.", "The maker's name is ~missing~.", "The test identified silver.", "The test identified the maker.", "检验结果回答材质，不能补上缺失的署名。"],
    ["english.infer-a-presenters-stance-from-observable-details", "根据说话人的措辞判断态度并找到支持的细节", "6-72", "强烈反对/谨慎赞成/1", "chat", "“I ~like~ this plan, ~but~", "let's ~test~ it first.”", "The speaker favours a trial.", "The speaker rejects the plan.", "like 表示认可，but 后加入先试验的条件。"],
    ["english.interpret-an-english-dna-analogy-and-limit-a-trait-claim", "读英语 DNA 科普说明并限定性状推断", "6-73", "可能有影响/由一项决定/0", "book", "Genes ~can influence~ height.", "Other factors ~also~ matter.", "Genes can affect height.", "DNA alone fixes everyone's height.", "can 和 also 保留多种影响因素，alone 取消了第二句信息。"],
    ["english.keep-a-teenage-talk-claim-within-the-speakers-evidence", "从英语成长话题分清观察范围、建议与概括", "6-74", "所有人必须/个人建议/1", "people", "~In my group~, breaks helped.", "You ~could~ try a short break.", "The writer suggests a break.", "Everyone must take a break.", "小组观察引出 could 建议。没有足够依据把它改成命令。"],
    ["english.pep-nine-upper-distinct-concert-prediction", "从英文演出讨论区分已公布的消息与节目猜测", "6-75", "确定演出内容/已公布时间/1", "screen", "~Poster~ · Show starts at 7.", "“~Maybe~ there will be a dance.”", "Seven is the announced start.", "A dance is on the poster.", "时间来自海报，舞蹈只是讨论中的猜测。"],
    ["english.read-school-pathway-labels-with-local-scope", "从英语资料中识别学校类型、课程路径与适用地区", "6-76", "当地课程/全国必修/0", "book", "~Local arts schools~ offer drama.", "Students ~can choose~ it.", "Drama is an option there.", "All schools require drama.", "local 和 arts schools 限定学校，can choose 表明可选。"],
    ["english.see-an-action-in-progress-without-assuming-its-end", "从 see somebody doing 判断目击片段能证明什么", "6-77", "目击片段/全过程/0", "lens", "I ~saw Jo painting~ at noon.", "I ~left~ a minute later.", "Jo was painting when I saw her.", "I saw her finish the painting.", "saw Jo painting 指看到她正在画，不能断定也看到完成。"],
    ["english.separate-a-reported-accusation-from-a-confirmed-finding", "区分英语报道中的指控、审核和已证实的结论", "6-78", "结论已定/仍在审核/1", "page", "A team ~claims~ a rule was broken.", "The review is ~still open~.", "A claim is under review.", "The report proves a breach.", "claims 标出说法的来源，审核尚未结束。"],
    ["english.sflep-nine-lower-retain-a-news-reports-maximum-and-source", "英文新闻摘要中保留研究来源并区分 as much as 所示高值和平均值", "6-79", "所报高值/平均数/0", "bars:3:5:8", "~Lab notes~ · 3, 5 and 8 cm.", "Growth was ~as much as~ 8 cm.", "The lab reports a high of 8 cm.", "The mean growth was 8 cm.", "三条记录中 8 最大。取平均需要三项之和除以 3。"],
    ["english.sh9-appendix-apply-author-date-and-purpose-to-a-specific-website-claim", "按页面用途、署名和更新日期判断网页能证明什么", "6-80", "今天的开放状态/当次公告/1", "screen", "~Museum team~ · Visit notice", "~May 2023~ · East gate shut.", "The team reported a closure then.", "The gate is still shut today.", "有署名和时间的旧公告能证明当时发布的消息，今天需看更新。"],
    ["english.sh9-family-ask-a-neutral-tradition-survey-question-and-report-only-the-interviewed-sample", "提出中立的英语家庭传统问句并限定调研结论", "6-81", "受访家庭/全部家庭/0", "people", "“~What, if anything~, do you do?”", "~4 of 6~ families make soup.", "Four surveyed families do this.", "Every family makes soup.", "中立提问允许回答没有习惯。结论保留调查样本。"],
    ["english.sh9-family-infer-a-traditions-frequency-only-from-a-recurring-expression", "用英语重复频次线索归类传统并保留未注明情况", "6-82", "固定每年/只知一次/1", "clock", "“We had tea ~last year~.”", "No words like ~every year~.", "Tea last year is confirmed.", "Tea is an annual tradition.", "last year 只确认一次，重复频次未注明。"],
    ["english.sh9-food-revise-a-restaurant-recommendation-to-match-one-documented-visit", "根据一次就餐记录修订英文推荐及其范围", "6-83", "本人此次体验/所有顾客/0", "meal", "“~Yesterday~ I tried the noodles.”", "“~I liked~ them.”", "I enjoyed the noodles yesterday.", "Every diner will like them.", "推荐可以说明自己的感受，保留时间和说话人。"],
    ["english.sh9-food-separate-a-drink-labels-addition-claim-from-what-the-interviewer-actually-found", "按纸面模拟饮品采访区分标注与已核实的事实", "6-84", "独立检验/采访转述/1", "chat", "“The ~label~ says orange juice.”", "“We ~haven't checked~ it.”", "They report the label's words.", "They verified the contents.", "说话人只转述标签，第二句明确没有另行核实。"],
    ["english.sh9-great-keep-first-observation-and-later-use-in-different-evidence-stages", "读英语发现史时分别标初次观察和后续推广", "6-85", "初见日期/推广日期/1", "clock", "~1951~ · First noted in a diary.", "~1960~ · Widely used at school.", "Wide use is recorded in 1960.", "Wide use began in 1951.", "日记初次记载和大范围使用属于两个阶段。"],
    ["english.sh9-leisure-preserve-might-in-an-english-note-on-a-games-origins", "转述休闲史注释时保留时间不确定性和证据范围", "6-86", "大约年代/确切日期/0", "clock", "Photo note · ~around 1930~", "Children ~here~ played a game.", "Local play around 1930 is shown.", "The game began here in 1930.", "around 表示概数。一张照片也不能直接确定活动起源。"],
    ["english.sh9-leisure-turn-a-studio-narrative-into-an-interview-without-adding-private-feelings", "把演播故事改写成英文采访并保留说话视角与证据", "6-87", "采访者目睹/受访者讲述/1", "chat", "~Host~ · What did you hear?", "~Guest~ · I heard a bell.", "The guest reports a bell.", "The host heard the bell.", "直接引语中的 I 指受访者。改写时标出消息来源。"],
    ["english.sh9-love-distinguish-a-characters-belief-from-the-visible-event-that-prompted-it", "读英文故事时分开可见物件变化与人物自己的推想", "6-88", "可见变化/推测原因/0", "night", "The light ~went out~.", "“~Maybe~ the wind did it.”", "The light went out.", "The wind definitely did it.", "灯灭可以确认。maybe 提出的原因还需证实。"],
    ["english.sh9-twain-link-a-biographical-experience-to-a-fictional-setting-without-claiming-a-copy", "用英语传记说明创作素材来源并保留虚构界限", "6-89", "传记事实/小说全貌/0", "book", "The writer ~used her village~.", "She ~invented~ the hero.", "Her village inspired the story.", "The whole story is a true account.", "素材有现实来源，人物仍可以虚构。"],
    ["english.she54-nine-lower-speech-evidence", "用英语演讲的原句检验判断是否改变了范围", "6-90", "每个人/在场的一些人/1", "chat", "“~Some of us here~ came early.”", "“Thank you for helping.”", "Some people here arrived early.", "Everyone in town arrived early.", "保留 some、us 和 here，避免替换人数和地点。"],
    ["english.yilin-nine-upper-distinct-influence-not-fate", "在英语性格短文中识别举例与有限结论", "6-91", "一次助人表现/永远如此/0", "people", "Bo ~once~ helped a new pupil.", "He showed her the classroom.", "Bo was helpful that day.", "Bo always helps everyone.", "由具体事例评价当天的表现。always 和 everyone 超出事例。"]
  ].forEach(install);
  return labs;
})();
