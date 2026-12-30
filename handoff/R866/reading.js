// Fictional classroom scenes. All numbers and clues stay independent of marked work.
const reading866Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('reading866');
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
    const [g,k]=key.split('-').map(Number),order=(g*3+k+good.length)%2,
      opts=order?[miss,good]:[good,miss],model='read866-'+key,notes=[s1,s2];
    if(g===20){
      if(!s2.includes('_'))throw Error(key);
      const original=s2.replace('_',type==='…'?'…':type),label=[type,good,miss];
      lab(id,title,model,'读上句，点下方两个标签或拖动黄钮追踪「'+type+'」的意思。切换到“补全”，检查代回后的人物、地点和动作是否合适。',[
        R('选择标签',1,2,1+k%2,'号'),C('下句',['保留原文','补全'],0),C('上句',['自己找','标出线索'],0)
      ],'核对回指',([j,u,h],show)=>{
        const i=j-1,pass=i===order,answer=opts[i],x=92+i*176,colour=show?(pass?jade:red):navy,
          restored=s2.replace('_',answer),sentence=s2.replace('_','~'+(u?answer:type)+'~');
        const art=bg('#edf2f0')+b(6,5,348,48,paper,10)+at(13,11,badge(tag),.91)+
          em(200,35,show||h,s1,287,17)+b(6,62,348,47,ivory,9,ochre,1.5)+
          em(180,92,true,sentence,328,18)+
          p('M180 109 Q180 126 '+x+' 133L'+x+' 152','none',colour,2.5)+
          b(13,125,334,4,'#9db9b7',2)+
          r(2,q=>tap(0,q+1,b(7+176*q,149,170,45,q===i?colour:paper,9,navy)+fit(92+176*q,178,safe(opts[q]),159,q===i?paper:ink,16)))+grip(x,127,0,176);
        return [art,clean(s1)+' ｜ '+(u?restored:original)+' → '+answer,(pass?'代入后意思相符。':'换一处指向再读。')+s2.replace('_',good)+' '+why];
      });
      return;
    }
    return next({id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes});
  }
  // A fresh, optional notebook for this activity only. No content is written
  // into the reader's answer log, study records, or online coach requests.
  function notebook(entry,goal,writing=false){
    const draw=entry.run;
    entry.run=(root,result)=>{
      draw(root,result);
      const note=document.createElement('details');
      note.className='my-evidence';
      const summary=document.createElement('summary');
      summary.textContent=writing?'动笔写一封短笺':'试写我的证据与下一步';
      const introduction=document.createElement('p');
      introduction.textContent=goal+' · 只供本次练习，复位或离开即清空。';
      note.append(summary,introduction);
      const preview=document.createElement('p');
      preview.setAttribute('aria-live','polite');
      const fields=(writing?['称呼','正文','落款']:['做过什么','有什么证据','下次怎么查']).map((label,i)=>{
        const wrap=document.createElement('label'),input=document.createElement('input');
        wrap.textContent=label;
        input.type='text';input.maxLength=90;input.placeholder=(writing?['Dear Jo,','Thanks for …','From Kim']:['I tried …','My work shows …','Next time I will …'])[i];
        input.autocomplete='off';input.spellcheck=false;
        input.addEventListener('input',refresh);
        wrap.append(input);note.append(wrap);
        return input;
      });
      const reset=document.createElement('button');
      reset.type='button';reset.textContent='清空草稿';
      reset.onclick=()=>{for(const field of fields)field.value='';refresh();fields[0].focus()};
      note.append(preview,reset);root.querySelector('.reading866').append(note);refresh();
      function refresh(){
        const words=fields.map(input=>input.value.trim()),count=words.filter(Boolean).length;
        preview.textContent=count===3?(writing?'再读一遍，是否回答了收件人的问题？ ':'读一读，能用证据核对第一句吗？ ')+words.join(' '):'已填 '+count+' / 3 项 · 自己核对意思。';
      }
    };
  }
  function next(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===21){
      const pick=Number(type),head=(k+1)%2;
      lab(id,title,model,'把与目标相关的证据贴进学习记录，再点底部选择能检查的后续做法。也可以在图下写一份自己的三行记录。',[
        C('证据',['材料一','材料二'],head),C('下一步',opts,Math.floor(k/2)%2),C('查看',['初读','圈关键词'])
      ],'复核学习记录',([i,v,h],show)=>{
        const yes=i===pick,ok=v===order;
        const art=bg('#f5efe0')+b(8,5,344,37,navy,8)+b(13,10,62,27,sky,7)+fit(44,29,'Goal',52,navy,15)+fit(212,29,tag,258,paper,16)+
          r(2,j=>{
            const on=i===j,y=49+j*42,col=on?show?yes?jade:red:ochre:navy;
            return tap(0,j,b(8,y,344,38,on?show?yes?mint:warm:ivory:paper,7,on?col:'#cad9d5',on?2:1)+
              b(18,y+8,23,22,on?col:sky,6)+fit(29,y+24,on?'✓':j+1,18,on?paper:ink,15)+em(196,y+24,show||h,notes[j],293,16));
          })+l(168,130,180,139,teal,2.3)+l(192,130,180,139,teal,2.3)+
          tap(1,1-v,b(8,144,344,49,show?ok?jade:red:paper,8,navy)+fit(43,175,'Next',50,show?paper:navy,14)+l(72,154,72,183,show?paper:teal,1.5)+fit(211,174,safe(opts[v]),264,show?paper:ink,15));
        return [art,tag+' · '+clean(notes[i])+' → '+opts[v],(yes?'证据与目标相关。':'再检查材料'+(pick+1)+'。')+(ok?'这一步可核对。':'试试 '+good+'。')+why];
      });
      notebook(labs[id],tag);
      return;
    }
    return walk(row);
  }
  function walk(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===22){
      const verdict=type.split('').map(Number),facts=[good,miss],labels=['能确认','有反证','待查'];
      if(verdict.length!==2||!verdict.every(x=>labels[x]))throw Error(key);
      lab(id,title,model,'先看记录，再选第一条或第二条说法。把黄钮拖到合适的栏目。归好这条后换一条，最后一起核对。',[
        C('待归类',['第一条','第二条'],k%2),R('第一条',1,3,1+k%3,'栏'),R('第二条',1,3,1+Math.floor(k/3)%3,'栏')
      ],'核对两条记录',([i,u,v],show)=>{
        const index=[u-1,v-1],x=j=>61+j*119,yes=j=>index[j]===verdict[j];
        const art=bg('#eef3f6')+b(7,5,346,62,paper,7)+at(13,17,badge(tag),1)+
          r(2,j=>em(201,28+j*27,show,notes[j],284,15))+
          r(2,j=>tap(0,j,b(7,72+j*34,346,31,i===j?navy:paper,7,i===j?navy:'#bfd0d6')+
            d(24,87+j*34,10,show?(yes(j)?jade:red):gold)+
            t(24,92+j*34,show?(yes(j)?'✓':'×'):j+1,show?paper:ink,14)+fit(194,93+j*34,safe(facts[j]),302,i===j?paper:ink,16)))+
          l(x(0),161,x(2),161,'#95acb7',4)+
          r(3,j=>{
            const on=index[i]===j;
            return tap(i+1,j+1,b(x(j)-54,171,108,26,on?show?(yes(i)?mint:warm):ivory:paper,6,on?ochre:'#b5cac7')+
              t(x(j),189,labels[j],ink,14)+d(x(j),161,6,navy));
          })+grip(x(index[i]),158,1+i,119);
        const line=(j,n)=>facts[j]+' · '+labels[n];
        return [art,line(0,index[0])+' ｜ '+line(1,index[1]),(index.every((_,j)=>yes(j))?'两条都归对了。':'核对记录中的原词。')+line(0,verdict[0])+'，'+line(1,verdict[1])+'。'+why];
      });
      return;
    }
    return studio(row);
  }
  function studio(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===23){
      const [focus,a,b0]=tag.split('/'),correct=Number(type);
      lab(id,title,model,'看「'+focus+'」。点选左侧两张记录，保留能支持判断的材料。拖动黄钮换一个评语，检查它和记录是否吻合。',[
        C('记录一',['不采用甲','采用甲'],k%2),C('记录二',['不采用乙','采用乙'],1-k%2),R('评语',1,2,1+Math.floor(k/2)%2,'号')
      ],'核对依据和评语',([m,n,j],show)=>{
        const mask=m+2*n,yes=mask===correct,ok=j===order+1;
        const art=bg('#edeadd')+b(7,5,346,32,navy,8)+fit(180,27,focus,329,paper,16)+
          r(2,h=>{
            const y=43+48*h,on=[m,n][h],pass=Boolean(on)===Boolean(correct&(1<<h));
            return tap(h,1-on,b(7,y,346,43,on?show?pass?mint:warm:milk:paper,7,show?pass?jade:red:on?ochre:'#bbc9c7',1.5)+at(11,y+6,badge(h?b0:a),.83)+
              em(183,y+27,show&&pass&&on,notes[h],267,16)+d(333,y+22,12,on?navy:sky)+t(333,y+27,on?'✓':h?'乙':'甲',on?paper:ink,14));
          })+p('M41 135V143H319V135','none',navy,1.4)+
          b(7,150,346,43,show?ok?jade:red:navy,8)+fit(180,177,safe(opts[j-1]),251,paper,16)+
          r(2,i=>tap(2,i+1,d(30+i*300,172,13,paper)+t(30+i*300,177,i?'B':'A',ink)))+
          grip(30+(j-1)*300,172,2,300);
        return [art,(['未选记录','甲','乙','甲与乙'][mask])+' → '+opts[j-1],(yes?'依据选得合适。':'需要'+['','甲','乙','甲与乙'][correct]+'作依据。')+(ok?'评语符合。':'评语应选 '+good+'。')+why];
      });
      return;
    }
    return extended(row);
  }
  const orders=[[0,1,2],[1,0,2],[1,2,0],[2,1,0],[2,0,1],[0,2,1]];
  const shuffled=(j,offset)=>orders[(j+offset)%6];
  function extended(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(type==='O'){
      const heads=tag.split('/'),parts=[s1,s2,good],start=1+k%5,offset=(s2.length+g+k)%6;
      if(heads.length!==3)throw Error(key);
      lab(id,title,model,'给「'+miss+'」排版。左边是提纲，点右侧上、下箭头交换相邻两条。也可拖动排列滑块，比较六种顺序。',[
        R('排列',1,6,(start+6-offset)%6+1,'号'),C('线索',['先试排','标关键词'])
      ],'检查段落结构',([v,h],show)=>{
        const seq=shuffled(v-1,offset),align=seq.filter((id,j)=>id===j).length;
        const title=show?'对应 '+align+' / 3':'提纲';
        const swap=(i,j)=>{
          const out=seq.slice();[out[i],out[j]]=[out[j],out[i]];
          return (6+orders.findIndex(x=>x.join()===out.join())-offset)%6+1;
        };
        const art=bg('#edf3ed')+b(6,5,348,37,navy,8)+fit(47,29,title,71,paper,14)+fit(215,29,miss,255,paper,16)+
          r(3,i=>{
            const y=47+50*i,id=seq[i],ok=i===id,col=show?ok?jade:red:navy;
            const btn=up=>{
              const cy=y+(i===1?up?11:34:22),s=up?-1:1;
              return tap(0,swap(i,i+s),b(317,cy-(i===1?11:21),35,i===1?22:42,sky,6)+
                p('M328 '+(cy-s*3)+'L334 '+(cy+s*3)+'L340 '+(cy-s*3),'none',navy,2.5));
            };
            return b(6,y,76,45,col,7)+fit(44,y+28,heads[i],67,paper,14)+b(85,y,228,45,show?ok?mint:warm:paper,7)+
              em(199,y+28,show||h,parts[id],217,16)+(i>0?btn(true):'')+(i<2?btn(false):'');
          });
        return [art,seq.map((j,i)=>heads[i]+' · '+clean(parts[j])).join(' / '),(align===3?'三处都对应。':'已对应 '+align+' 处。')+why+' '+parts.map(clean).join(' ')];
      });
      return;
    }
    return step(row);
  }
  function step(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===26){
      const [focus,labelA,labelB]=tag.split('/'),fields=[labelA,labelB],right=Number(type);
      lab(id,title,model,'给文化展板找依据。点选与「'+focus+'」对应的资料，把黄钮拖到合适的图注。留意资料中的地点、人物和时间限制。',[
        C('资料',fields,k%2),R('图注',1,2,1+Math.floor(k/3)%2,'号'),C('查看',['原文','标明依据'])
      ],'复核文化介绍',([i,j,h],show)=>{
        const yes=i===right,ok=j===order+1,mark=show?yes?jade:red:navy;
        const art=bg('#f3eadb')+b(8,5,344,32,'#604460',7)+fit(180,27,focus,324,paper,16)+
          r(2,z=>{
            const y=42+41*z;
            return tap(0,z,b(8,y,344,38,i===z?show?yes?mint:warm:ivory:paper,7,i===z?mark:'#b9cac7',i===z?2:1)+
              b(12,y+4,65,30,i===z?mark:sky,6)+fit(44,y+24,fields[z],59,i===z?paper:navy,13)+
              em(213,y+24,show||h&&z===i,notes[z],259,15));
          })+l(54,142,306,142,'#afc1c5',4)+
          r(2,z=>tap(1,z+1,d(54+252*z,142,9,paper,navy)+t(23+314*z,147,z?'B':'A',ink)))+
          b(8,160,344,35,show?ok?jade:red:paper,7,ink)+fit(180,183,safe(opts[j-1]),328,show?paper:ink,16)+grip(54+(j-1)*252,142,1,252);
        return [art,fields[i]+' · '+clean(notes[i])+' → '+opts[j-1],(yes?'材料定位正确。':'应查看“'+fields[right]+'”。')+(ok?'图注符合原文。':'图注应为 '+good+'。')+why];
      });
      return;
    }
    return following(row);
  }
  function following(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===27){
      const [task,...names]=tag.split('/'),right=Number(type);
      const coat=[blue,jade],shade=[sky,mint];
      if(names.length!==2||names[0]===names[1])throw Error(key);
      lab(id,title,model,'追踪「'+task+'」。点人物看对应的话轮，选出提供线索的人，再把留言与摘记对齐。切到换位时，跟着名字看气泡。',[
        C('线索来自',names,k%2),C('摘记',opts,Math.floor(k/2)%2),C('座位',['原位','换位'])
      ],'检查说话人',([i,j,h],show)=>{
        const yes=i===right,ok=j===order;
        const art=bg('#f3f0e7')+b(7,5,346,31,navy,8)+fit(180,26,task,326,paper,16)+
          r(2,q=>{
            const side=q^h,y=43+54*q,x=side?9:70,man=side?323:37,on=i===q,draw=show&&on?yes?jade:red:coat[q];
            return tap(0,q,b(x,y,281,48,on?shade[q]:paper,10,on?draw:'#b2c6c0',on?2.4:1.2)+
              p(side?'M290 '+(y+18)+'l10 6 -10 6':'M70 '+(y+18)+'l-10 6 10 6',on?shade[q]:paper,draw,1.3)+
              person(man,y+31,coat[q],.69)+fit(man,y+45,names[q],55,ink,13)+
              d(x+16,y+24,10,coat[q])+t(x+16,y+29,q+1,paper,13)+em(x+152,y+30,show||on,notes[q],244,16));
          })+tap(1,1-j,b(7,154,346,39,show?ok?jade:red:paper,8,navy)+fit(180,179,safe(opts[j]),330,show?paper:ink,16));
        return [art,names[i]+' · '+clean(notes[i])+' → '+opts[j],(yes?'线索来源正确。':'先看 '+names[right]+' 说的话。')+(ok?'摘记相符。':'改为 '+good+'。')+why];
      });
      return;
    }
    return chapter(row);
  }
  function chapter(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===28){
      const [task,icon]=tag.split('/'),right=Number(type);
      lab(id,title,model,'做一张「'+task+'」分享卡。点选一条亲历或材料，把上方记录与下方句子接起来，再选能从这条记录说清的内容。',[
        C('条目',['第一条','第二条'],k%2),C('写在卡片上',opts,Math.floor(k/2)%2),C('底稿',['两条对读','留下选段'])
      ],'检查分享卡',([i,j,c],show)=>{
        const yes=i===right,ok=j===order,src=show?yes?jade:red:navy;
        const art=bg('#e5efee')+b(7,5,346,188,paper,10)+b(11,9,338,38,src,8)+fit(151,34,task,263,paper,17)+
          b(302,11,39,34,paper,6)+at(306,13,badge(icon),.8)+
          r(2,h=>{
            const y=52+42*h;
            return tap(0,h,b(14,y,332,38,i===h?show?(yes?mint:warm):milk:pale,6,i===h?src:'#e2e9e5')+
              d(33,y+19,10,i===h?src:'#6b8783')+t(33,y+24,h+1,paper,14)+
              (c&&i!==h?l(70,y+20,304,y+20,'#bfcfce',2,'5 5'):em(193,y+25,c||show,notes[h],284,16)));
          })+p('M165 135H195L180 146Z',src)+
          tap(1,1-j,b(14,150,332,37,show?ok?jade:red:navy,7)+fit(180,174,safe(opts[j]),313,paper,16));
        return [art,clean(notes[i])+' → '+opts[j],(yes?'选段相关。':'再看第'+(right+1)+'条。')+(ok?'表达符合。':'可写 '+good+'。')+why];
      });
      notebook(labs[id],task);
      return;
    }
    return other(row);
  }
  function other(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===30){
      const [reader,job]=tag.split('/');
      lab(id,title,model,'编辑发给「'+reader+'」的消息。点右上角的标签查看来信和记录，在下方选择合适的句子。试试折起来预览，再回信。',[
        C('资料',['来信','记录'],k%2),C('选用的句子',opts,k%2),C('信纸',['对照资料','预览回信'])
      ],'校对回信',([i,j,v],show)=>{
        const ok=j===order,col=show?(ok?jade:red):navy;
        const art=bg('#dae9e8')+b(9,5,342,191,paper,9)+r(13,a=>l(18+a*25,11,31+a*25,11,a%2?blue:red,4))+
          fit(89,40,'To · '+reader,143,navy,16)+
          r(2,n=>tap(0,n,b(177+n*84,18,79,34,i===n?teal:pale,5)+t(217+n*84,41,n?'记录':'来信',i===n?paper:navy,15)))+
          (v? p('M18 62L180 125L342 62V184H18Z','#f4ead7')+p('M18 184L180 91L342 184Z','#ffefcd',ochre)+
            fit(180,86,job,249,ink,16)+d(180,113,15,col)+t(180,118,'✉',paper,18):
            b(17,58,326,48,pale,7)+em(180,88,show,notes[i],304,17)+fit(180,127,job,305,teal,15))+
          tap(1,1-j,b(14,137,332,51,col,7)+fit(180,168,safe(opts[j]),311,paper,17));
        return [art,clean(notes[i])+' → '+opts[j],(ok?'适合收件人。':'再查一下。可写 '+good+' ')+why];
      });
      notebook(labs[id],job,true);
      return;
    }
    return dialogue(row);
  }
  function dialogue(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===31){
      const right=+type;
      lab(id,title,model,'给「'+tag+'」找理由。移动上面的夹子选材料，再点下面的结论。切换到“只看选句”，读一遍，判断材料能否支持你的结论。',[
        R('选取的材料',1,2,1+k%2,'条'),C('判断',opts,Math.floor(k/3)%2),C('读法',['读两条','只看选句','标记重点'])
      ],'验证理由',([u,j,v],show)=>{
        const i=u-1,yes=right===i,ok=j===order,top=show?(yes?jade:red):navy,base=show?(ok?jade:red):jade;
        const art=bg('#e5edeb')+b(22,6,4,91,navy,2)+r(2,h=>{
          const y=5+h*48,pick=i===h;
          return tap(0,h+1,b(42,y,310,44,pick?paper:'#f7f6ef',9,pick?top:'#cddcda',pick?2:1)+
            (v===1&&!pick?l(67,y+22,326,y+22,'#b3c6c4',2,'4 4'):em(197,y+28,show||v===2,notes[h],292,16))+
            (!pick?d(24,y+22,8,paper,navy):p('M24 '+(y+12)+'L42 '+(y+22)+'L24 '+(y+32)+'Z',top)));
        })+grip(24,27+48*i,0,48,true)+l(180,98,180,145,top,3)+b(41,104,278,31,ivory,14,ochre)+
          fit(180,125,tag,260,ink,15)+tap(1,1-j,b(9,142,342,49,base,10)+fit(180,172,safe(opts[j]),320,paper,17));
        return [art,clean(notes[i])+' → '+opts[j],(yes?'材料对应。':'选第'+(right+1)+'条再看。')+(ok?'判断合适。':'可以说 '+good+' ')+why];
      });
      return;
    }
    return question(row);
  }
  function question(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g===32){
      const prompts=[good,miss],focus=tag.split('/');
      lab(id,title,model,'给采访对象提问。点上方两个标签改变想问的信息，拖动黄钮选择问句。打开答复，看看能不能问到想知道的事。',[
        C('想了解',focus,k%2),R('发出的问句',1,2,1+(k+1)%2,'句'),C('对话',['先提问','听到答复','圈出答句重点'])
      ],'检查问答',([q,v,h],show)=>{
        const u=v-1,n=u===order?0:1,ok=n===q,accent=show?ok?jade:red:navy;
        const art=bg('#e7eeee')+r(2,a=>tap(0,a,b(8+a*175,5,169,32,a===q?navy:paper,7)+fit(92+a*175,26,focus[a],153,a===q?paper:navy,15)))+
          r(2,a=>{
            const y=43+a*41;
            return tap(1,a+1,b(37,y,310,37,u===a?accent:paper,8)+fit(192,y+24,safe(opts[a]),293,u===a?paper:ink,16));
          })+l(20,61,20,102,teal,5)+grip(20,61+u*41,1,41,true)+
          person(330,189,teal,1.23)+b(8,137,287,54,ivory,10,ochre)+p('M293 153L313 163L293 171Z',ivory)+
          (h||show?em(151,170,h===2||show,notes[n],274,17):t(151,176,'···',ochre,36));
        return [art,opts[u]+' → '+(h||show?clean(notes[n]):'…'),(ok?'问到了。':'问到了「'+focus[n]+'」。')+'「'+focus[q]+'」 '+prompts[q]+' '+clean(notes[q])+' '+why];
      });
      return;
    }
    return record(row);
  }
  function record(row){
    const {id,title,key,type,tag,s1,s2,good,miss,why,g,k,order,opts,model,notes}=row;
    if(g!==33)throw Error(key);
    const labels=tag.split('/'),phrases=[s1,s2,good],seq=orders[(s1.length+k)%6],choices=['待分',...labels];
    const colour=[navy,jade,violet,'#9a4d2c'];
    lab(id,title,model,'整理「'+miss+'」的三条材料。逐次点右侧便签切换归类，或用下方各行按钮。读一遍每条的出处或语气，判断能从材料里知道什么。',[
      ...seq.map((x,i)=>C('第'+(i+1)+'条',choices,0)),C('提示',['读全文','标出线索'])
    ],'核查三条材料',(v,show)=>{
      const done=seq.filter((h,i)=>v[i]).length,score=seq.filter((h,i)=>v[i]===h+1).length;
      const art=bg('#e3edeb')+b(5,5,350,38,navy,8)+fit(139,30,miss,255,paper,16)+r(3,i=>d(283+i*25,24,8,show?v[i]===seq[i]+1?'#88edc3':'#ffb5a2':v[i]?gold:'#829cb0'))+
        r(3,i=>{
          const y=48+i*50,j=seq[i],a=v[i],col=show?(a===j+1?jade:red):colour[a];
          return b(5,y,350,46,paper,6)+b(8,y+5,4,36,col,2)+em(134,y+29,show||v[3],phrases[j],233,16)+
            tap(i,(a+1)%4,b(255,y+3,97,40,col,6)+fit(303,y+29,choices[a],89,paper,15));
        });
      return [art,'已归类 '+done+' / 3 · '+seq.map((x,i)=>choices[v[i]]).join(' · '),
        '对应 '+score+' / 3。按当前顺序应为 '+seq.map(j=>labels[j]).join('、')+'。'+why];
    });
  }

  [
    ["english.fltrp-nine-upper-distinct-parallel-omission", "在英语并列短语中补回后半句省略的共同动作", "20-0", "…", "meal", "I ~bought~ apples at noon.", "I bought apples and _ pears.", "bought", "ate", "并列的是两种购买对象。还原后第二个动作仍是 bought。"],
    ["english.yilin-seven-upper-distinct-campus-email", "在英文校园邮件中用上下文确定复数指代和用途", "20-1", "them", "book", "The ~maps~ are in my schoolbag.", "Use _ to find the hall.", "the maps", "the bags", "复数 maps 与找地点的用途一致，书包是装地图的地方。"],
    ["english.jieli5a-jobs-infer-the-full-job-question-behind-what-about-your-mother", "结合上一问还原 What about …? 省略的问题", "20-2", "What about you", "chat", "~Do you like swimming~? Yes.", "_?", "Do you like swimming", "Are you a swimmer", "What about you 承接上一问的喜好，未问职业或身份。"],
    ["english.she54-six-lower-distinct-pronoun-repair", "在英语人物故事中用代词减少重复并保持指向清楚", "20-3", "She", "people", "~Mia~ opened her umbrella.", "_ crossed the road.", "Mia", "The umbrella", "主语要能过马路。she 代替前文的人名。"],
    ["english.sh8-wildlife-resolve-the-same-narrators-i-and-the-next-generations-they", "读大象自述时核对第一人称和后辈代词各指谁", "20-4", "they", "animal", "I am an elephant with ~two calves~.", "Now _ walk beside me.", "the calves", "the adults", "I 是讲述者，they 另指身边的两只幼崽。"],
    ["english.jieli4-care-link-an-observed-condition-to-the-right-warning-and-referent", "把眼前提示、受到限制的动作和代词所指对上", "20-5", "it", "plant", "The sign says, “Save ~the grass~.”", "Please stay off _.", "the grass", "the sign", "限制的是踩草的动作。it 找回要保护的对象。"],
    ["english.pep-three-upper-narrator", "从英语小树自述读出 I 和 me 都指谁", "20-6", "me", "plant", "I am ~a little tree~ by the gate.", "Please water _.", "the little tree", "the gate", "I 和 me 是同一棵树，分别在句中作主语和宾语。"],
    ["english.pep-three-upper-same-age", "从问年龄后的 Me too 推出两个人同岁", "20-7", "Me too", "people", "Bo says, “I'm ~nine~.”", "Jo replies, “_.”", "I'm nine too", "I'm in Class 9", "回答承接年龄，不是班级编号。"],
    ["english.pep-three-upper-too", "从英文章节里的 too 找到另一种也有这个特点的动物", "20-8", "can too", "animal", "A duck ~can swim~.", "An otter _.", "can swim too", "can fly too", "too 找回前一句明确提到的共同能力。"],
    ["english.pep-three-upper-we-share", "从英语故事开头的两人问好读懂后面的 we", "20-9", "We", "people", "~Mia and I~ said hello.", "_ became friends.", "Mia and I", "Mia and Joe", "we 要包括说话人和一起打招呼的人。"],
    ["english.yilin3-resolve-the-item-handed-over-in-an-english-fruit-exchange", "从递交前的英语问答找回递出的物品", "20-10", "it", "page", "“May I have ~the note~?”", "“Here _ is.”", "the note", "the desk", "递交动作承接前一轮索要的物品。"],
    ["english.name-and-pronoun-follow-friend-dialogue", "在英语同伴介绍中追踪 she、he 和 they 的所指", "20-11", "They", "people", "~Ben and Lea~ are in my class.", "_ both play tennis.", "Ben and Lea", "Ben alone", "both 和复数 they 一起说明两个人。"],
    ["english.pep4-family-link-a-this-rule-reason-to-the-correct-earlier-action", "读两条理由时用 This rule 找回它对应的英文行动", "20-12", "This rule", "book", "~Return books on Friday~.", "_ keeps books available.", "Friday return", "Eating outside", "this rule 指整条归还规定。下句解释理由。"],
    ["english.restore-the-routine-behind-a-short-when-reply", "把简短的英语时刻答语补成对应作息的完整句子", "20-13", "…", "clock", "When ~do you get up~?", "_ at seven.", "I get up", "I go to bed", "在简短的时间回答前补回问题中的作息动作。"],
    ["english.beijing-five-lower-follow-also-to-the-second-job-of-the-same-part", "用英语说明中的 They also 补齐同一部位的另一项作用", "20-14", "They", "animal", "~Wings~ help a bird fly.", "_ also help it balance.", "Wings", "Birds", "also 添加同一部位的另一项作用，it 指鸟。"],
    ["english.beijing-five-upper-read-so-is-as-an-added-sport", "从 So is rugby 还原英文运动谈话里省去的共同特点", "20-15", "So is rugby", "sport", "Football ~is exciting~.", "_.", "Rugby is exciting too", "Rugby is boring", "so is 表示同样具有前面的特点。"],
    ["english.beijing-five-upper-reset-there-on-each-travel-stop", "沿英文多站旅行计划辨认每次 there 所指的停留地点", "20-16", "there", "map", "We leave Bath and ~stop in York~.", "We stay _ for a day.", "in York", "in Bath", "leave 表示离开，新的停留地点才是 there。"],
    ["english.jieli5a-appendix-recover-the-group-referred-to-by-their-before-a-noun", "根据上文找 their 所指的一组人", "20-17", "their", "people", "~The pupils~ left the hall.", "Now _ bags are outside.", "the pupils'", "the teachers'", "their 的复数拥有者在上一句作主语。"],
    ["english.jieli5a-food-identify-the-item-referred-to-by-some-more-in-a-story", "从上一轮尝过的菜找出 some more 指哪一项", "20-18", "some more", "meal", "I've just tried ~the soup~.", "May I have _?", "more soup", "more rice", "上轮品尝的汤给出了 more 修饰的对象。"],
    ["english.jieli5a-fruit-link-too-to-the-last-stated-preference", "把 too 接回上一句明确的水果偏好", "20-19", "too", "meal", "I ~like pears~. What about you?", "I like pears _.", "as well", "less", "too 表示同样喜欢，不能改成程度更低。"],
    ["english.jieli5a-rev2-follow-a-picture-reference-from-a-group-to-one-person", "在多人和单人图格中跟随问题的具体指称", "20-20", "he", "people", "~Bo~ is alone in the second frame.", "What is _ doing there?", "Bo", "the group", "问题指向第二幅单人场景，主语是单数。"],
    ["english.jieli5b-facility-recover-the-exact-room-count-from-a-short-reply", "从简答补回被问设施，并保留确切数量", "20-21", "…", "book", "How many ~labs~ are there?", "There are two _.", "labs", "buildings", "简答省略了名词，保留 two 并接上问题中的设施。"],
    ["english.jieli5b-review-treat-a-shared-upcoming-destination-as-a-group-plan-only-when-we-refers-to-it", "确认 We 所指的人，再登记共同目的地", "20-22", "We", "map", "~Jo and I~ left home early.", "_ went to the lake.", "Jo and I", "My parents", "先锁定 we 的两个人，再把湖登记成共同目的地。"],
    ["english.jieli5b-room-recover-which-furniture-a-description-pronoun-points-to", "从上一句找回 It 或 They 所指的家具", "20-23", "They", "work", "There are ~two chairs~ by a desk.", "_ are brown.", "The chairs", "The desk", "复数代词对应两把椅子。desk 是单数。"],
    ["english.jieli5b-route-recover-a-return-direction-from-the-stated-new-position", "先重新定位身在何处，再读 Go back 的返回指令", "20-24", "back", "road", "We left ~the hall~ for the gym.", "Go _ now.", "to the hall", "to the gym", "从礼堂走到体育馆以后，back 指向已经离开的地方。"],
    ["english.jieli5b-visit-keep-here-and-there-tied-to-the-right-city-in-a-phone-note", "随着说话人核对 here 与 there 指向哪座城", "20-25", "here", "map", "“I'm ~in Xi'an~. You're in Suzhou.”", "“It's sunny _.”", "in Xi'an", "in Suzhou", "here 以说话人的现在位置为参照。"],
    ["english.pep5b11-now-p58", "追踪动物问答中从一群到一只的切换", "20-26", "it", "animal", "Of six cats, ~one~ is white.", "Can you see _?", "the white cat", "all six cats", "one 把谈论范围从整群收窄到一只，it 继续指它。"],
    ["english.beijing-six-lower-find-the-listener-when-a-song-addresses-a-place", "读英语歌谣时借称呼找出 you 指向的景物", "20-27", "you", "night", "“~Moon~, can you see the town?”", "“I can see _.”", "the moon", "the town", "同一说话人向月亮呼唤，you 随称呼定位。"],
    ["english.beijing-six-lower-recover-a-group-after-those-with", "读英语说明文时找出 those with 指的哪一组", "20-28", "Those", "people", "Only ~visitors~ may enter today.", "_ with tickets may go first.", "Visitors", "Buildings", "those with 在已提到的人群里再加条件。"],
    ["english.beijing-six-upper-reset-the-group-after-a-new-name", "在英语暑假故事中追踪 they 前后指哪一组人", "20-29", "They", "road", "We met ~two guides~. We left first.", "_ stayed behind.", "The guides", "My friends and I", "we 已先离开，留下的是刚才见到的两位向导。"],
    ["english.fj6b-look-p5", "找到追问中的那一件", "20-30", "it", "work", "“May I try ~the blue hat~?”", "“Does _ fit?”", "the blue hat", "the red shirt", "追问仍然围绕刚才试戴的那一件。"],
    ["english.jieli6a-restore-the-letter-writer-in-a-now-table", "从英语信件署名认出动作表中第一人称对应的姓名", "20-31", "I", "page", "The letter ends “Yours, ~Sam~”.", "_ clean the desk each day.", "I, Sam,", "I, Ben,", "信件署名给出第一人称姓名。代入时仍然用第一人称动词。"],
    ["english.pep-six-upper-original-earth-or-moon", "给天体介绍补上明确的对象", "20-32", "It", "night", "Look at ~the moon~ above us.", "_ reflects sunlight.", "The moon", "The sun", "上文的观察对象是月球，下句谈它反射太阳光。"],
    ["english.pep-six-upper-original-travel-writer", "辨认旅行短文中第一人称指谁", "20-33", "I", "road", "~Lee~ tells the story of his trip.", "“_ took the train.”", "Lee", "The reader", "直接引语里的 I 指讲故事的 Lee，改写时换成姓名。"],
    ["english.distinguish-referential-it-from-time-weather-and-distance", "用替换检验区分回指事物与报告时间天气距离的 it", "20-34", "It is six", "clock", "~What time~ is it?", "_.", "The time is six", "The clock is six", "这里 it 用于报时，不能机械地把它当成上文的某件物品。"],
    ["english.fltrp-seven-lower-distinct-natural-voice", "用英语第一人称线索识别自然景观的自述", "20-35", "I", "map", "“I ~flow through a valley~.”", "“_ reach the sea.”", "I, the river,", "I, the mountain,", "flow 和 reach the sea 两个特征共同指向河流。"],
    ["english.fltrp-seven-upper-distinct-dodo-narrator", "从英文灭绝动物故事的第一人称辨认叙述者", "20-36", "I", "animal", "“I'm ~a dodo~ from long ago.”", "“_ lived on an island.”", "A dodo", "A modern visitor", "第一句直接交代叙述者，第二句沿用同一视角。"],
    ["english.fltrp-seven-upper-distinct-story-pronouns", "在英语兄弟故事中区分指代物品与人物的代词", "20-37", "it", "work", "Bo gave his brother ~a kite~.", "His brother flew _.", "the kite", "Bo", "fly 的宾语在这里是风筝。人物和物品要分开追。"],
    ["english.fltrp-wusi-seven-upper-distinct-furniture-comparison", "核对英文居室复习中比较对象与新旧家具指代", "20-38", "the old one", "work", "The new ~sofa~ is grey.", "I prefer _.", "the old sofa", "the old desk", "one 省去重复的家具名，old 和 new 是同类对比。"],
    ["english.inferring-pronoun-reference", "根据上下文确定代词指代", "20-39", "it", "book", "I put ~my book~ on the shelf.", "Later I read _.", "my book", "the shelf", "书架虽然更近，只有书能接在 read 后符合语境。"],
    ["english.animal-feature-purpose", "沿英文动物描述中的代词找到部位与用途", "20-40", "They", "animal", "An owl has ~strong claws~.", "_ help it catch food.", "Strong claws", "The owl", "they 指复数部位，下句的 it 才指猫头鹰。"],
    ["english.good-read-use-family-relations-to-disambiguate-a-character-reference", "用亲属关系核对英语梗概中的人物指代", "20-41", "She", "people", "Mina visited ~her aunt~. Mina left.", "_ stayed at home.", "The aunt", "Mina", "先分清人物关系，再用刚离开和留在家里两件事核对。"],
    ["english.kepu8-learner-revise-term-reference-to-fit-an-experience-chart", "按照英语经历图修正段落的学期指代和时间从句", "20-42", "That term", "book", "We met in ~the autumn term~.", "_ we started a club.", "In autumn", "In spring", "that term 回到相识的学期，不能自行挪到下一个学期。"],
    ["english.kepu8-lower-supply-the-missing-antecedent", "从英语空后的人称代词反推缺失的衔接句", "20-43", "They", "people", "~Two girls joined~ the team.", "_ carried the flag.", "The two girls", "The coach", "后面的 they 要有合适的复数先行对象。"],
    ["english.pep-eight-upper-distinct-holiday-followup-reference", "借英文假期追问中的 them 找回留宿对象", "20-44", "them", "people", "“I visited ~my cousins~ in July.”", "“Did you stay with _?”", "your cousins", "your teacher", "提问人换了，复述时 my cousins 变成 your cousins。"],
    ["english.pep8-communicate-trace-it-back-to-a-topic-not-a-nearby-object", "在建议文里用意义范围核对 it 指话题还是物品", "20-45", "it", "screen", "~Saving energy~ matters at home.", "We talked about _.", "saving energy", "the house", "it 回指句子讨论的主题，at home 只说明场合。"],
    ["english.she54-eight-upper-distinct-pronoun-viewpoint", "核对未来生活英语观点文中的代词是否始终指向同一群体", "20-46", "They", "people", "~Future pupils~ may use robots.", "_ may learn at home.", "Future pupils", "The teachers", "延续文章讨论的群体，may 仍保留预测的语气。"],
    ["english.yilin-eight-upper-distinct-reference-sentence", "借英语生态说明的代词和上下文确定同一环境对象", "20-47", "it", "plant", "The birds return to ~the wetland~.", "We must protect _.", "the wetland", "the birds", "复数 birds 与单数 it 不匹配，这里回指环境。"],
    ["english.yilin-eight-upper-distinct-school-switch", "读英文转学经历时对齐原校和现校的参照词", "20-48", "there", "book", "At ~my old school~, I ran daily.", "I had many friends _.", "at my old school", "at my new school", "旧校经历使用过去时，there 仍延续原来的参照地点。"],
    ["english.fltrp-nine-upper-distinct-letter-lens", "辨认英语传记内嵌家书中的称呼与第一人称", "20-49", "I", "page", "In a letter ~Ana~ wrote to her son,", "“_ missed you.”", "Ana", "her son", "引号框住家书内容，第一人称是写信的人。"],
    ["english.fltrp-nine-upper-distinct-performer-voice", "从英语艺术演讲的第一人称分清操作者和表演对象", "20-50", "I", "people", "~Bo~ describes a puppet show.", "“_ moved the puppet.”", "Bo", "The puppet", "移动木偶的是操作者，木偶是承受动作的对象。"],
    ["english.fltrp-wusi-nine-distinct-shared-change", "在英文附和句中补回 so 后省略的动作", "20-51", "So did I", "sport", "“I ~played tennis~ on Sunday.”", "“_.”", "I played tennis too", "I watched tennis", "did 承接过去发生的同一动作，主语换成回答者。"],
    ["english.shanghai-wusi-nine-upper-distinct-repetition", "改写英文节庆短文中重复的名词并保持指代清楚", "20-52", "They", "night", "~Lanterns~ lit the square.", "_ glowed until midnight.", "The lanterns", "The square", "复数主语用 they 省去再次说 lanterns，地点仍为单数。"],
    ["english.she54-nine-lower-voyage-reference", "沿着航海短文里的指代关系补全人物和行程笔记", "20-53", "he", "map", "~Captain Jo~ left port in May.", "In June _ reached the bay.", "Captain Jo", "the port", "按前后航程和动作执行者衔接船长姓名。"]
  ].forEach(install);
  [
    ["english.graduation-reflect-on-one-skill-and-evidence", "在毕业英语反思中写出一个进步、一条证据和下一步", "21-0", "1", "Show progress in speaking", "I ~bought~ a new book.", "I gave a ~two-minute talk~ alone.", "Record a three-minute talk.", "Get a nicer cover.", "个人口头表达的时长可用录音复查，购书经历不直接说明进步。"],
    ["english.yilin-seven-upper-distinct-club-target", "给英语社团目标单区分活动计划与已有习惯", "21-1", "0", "Plan a club activity", "We ~will host~ a debate next week.", "I ~often~ read on Sundays.", "Check the debate date.", "Count old books.", "will 和 next week 对应计划，often 描述已有习惯。"],
    ["english.sh8-help-match-a-unit-objective-to-the-evidence-that-would-demonstrate-it", "把英语单元目标配到能说明已学会的任务证据", "21-2", "1", "Give directions", "I ~copied~ a place name.", "A friend ~followed my directions~.", "Test another route.", "Collect new pencils.", "听者能沿路到达给出了指路效果，可换新路线检验迁移。"],
    ["english.yilin-nine-upper-distinct-self-assessment-action", "把英语学习自评中的薄弱项转成可核对的行动", "21-3", "0", "Check final sounds", "I ~missed three endings~.", "I wrote a ~long paragraph~.", "Record five word endings.", "Write a longer story.", "只记录词尾发音，重放时逐个核对。"],
    ["english.self-assess-an-english-task-from-independent-performance", "用独立完成的英语任务作为自评依据", "21-4", "1", "Read without help", "I read ~after my teacher~.", "I read a new page ~on my own~.", "Read a fresh page alone.", "Copy the same line.", "独立表现用新材料复核。跟读还包含教师提示。"],
    ["english.pep4-farm-project-show-which-explanation-meets-the-self-check", "对照自查目标选择能解释原因的分享句", "21-5", "0", "Explain a reason", "I walk ~because I live nearby~.", "I walk ~at eight~.", "Add a reason to another fact.", "Give a second time.", "because 后面的理由能解释行为，时间只补充发生时刻。"],
    ["english.choose-a-next-step-after-success-or-frustration-in-english", "英语练习受挫或有进步后选择能继续学习的一步", "21-6", "0", "Try a missed item again", "I ~mixed up~ two names.", "I have ~two folders~.", "Retell and check the names.", "Buy a larger folder.", "先定位混淆的项目，重述后对照原记录。"],
    ["english.choose-practice-for-a-language-difficulty", "针对英语学习困难选择练习方法", "21-7", "1", "Tell two sounds apart", "My handwriting is ~small~.", "I hear ~ship and sheep~ as one.", "Sort six spoken words.", "Trace bigger letters.", "困难是听辨，可以记录六次选择再检查错在哪组音。"],
    ["english.prepare-a-question-and-recall-the-pattern-after-an-english-lesson", "把预习中的疑问带进课堂，复习时合书重建规律", "21-8", "1", "Test a rule from memory", "I ~copied~ a rule twice.", "I ~closed the book~ and explained it.", "Compare my rule with the text.", "Copy it without thinking.", "合书重建后还要和书上规则比，找出漏掉的条件。"],
    ["english.transfer-a-familiar-experience-into-a-new-english-task", "用熟悉经历和已有英语完成一个新任务", "21-9", "0", "Use old words in a new task", "I used ~map words~ to guide Jo.", "I ~counted~ my vocabulary cards.", "Guide a friend to a new room.", "Count the cards again.", "把熟悉词语放到另一个实际指路任务里。"],
    ["english.beijing-six-lower-expand-a-summer-learning-list-into-a-checkable-plan", "把英语暑假学习清单扩写成可回顾的计划", "21-10", "0", "Plan summer reading", "I chose ~one story a week~.", "I wrote ~Summer Fun~ as a title.", "Log each story on Sunday.", "Read whenever.", "时间、阅读对象和记录可以逐周回查。"],
    ["english.fj6b-count-p32", "按自评规则统计会说的词", "21-11", "1", "Count words I can say alone", "I ~recognised~ eight words.", "I ~said five~ without a prompt.", "Retest the five aloud.", "Mark all eight as spoken.", "认得和能独立说出是两种标准，按目标只计五个。"],
    ["english.fj6b-gift-p29", "自评能否说明节日安排", "21-12", "0", "Describe festival plans", "I said ~when and what~ we'd do.", "I drew a ~red lantern~.", "Retell the date and activity.", "Colour another lantern.", "要能说出节日安排，就检查时间和活动是否齐全。"],
    ["english.fj6b-room-p56", "自查能否问清多间实验室的位置", "21-13", "1", "Ask where rooms are", "I ~named~ the two labs.", "I asked, “~Where are the labs~?”", "Ask about two more rooms.", "List the rooms only.", "复数地点要用 are，把另两间教室换进去再问。"],
    ["english.fj6b-trip-p8", "用具体经历完成假期自评", "21-14", "0", "Review a holiday experience", "I ~ordered lunch~ in English.", "I had ~a good time~.", "Recall the words I used.", "Say it was fun again.", "用具体场合和说过的话复核假期做到了什么。"],
    ["english.fltrp-wusi-six-lower-distinct-mind-map-use", "用英文自评记录判断思维导图帮助了哪一步", "21-15", "1", "See how a mind map helped", "I ~coloured~ all the branches.", "I ~retold four points~ from it.", "Retell and count missed points.", "Use more colours.", "能否找回内容可以用复述和漏点数检验。"],
    ["english.health-habit-plan-make-checkable-and-review", "用英语写出可回查的生活习惯目标和复盘记录", "21-16", "1", "Check a daily habit", "I ~want~ to be active.", "I ~logged five walks~ this week.", "Check my log each Friday.", "Think about walking.", "给出日期与次数，下一次能按相同规则复盘。"],
    ["english.she54-six-upper-distinct-self-check-sentences", "用独立组句的结果判断英语自评表中的项目能否打勾", "21-17", "0", "Make my own sentences", "I ~made three new sentences~.", "I ~repeated~ the teacher's words.", "Use two new words alone.", "Repeat the same model.", "能独立换词造句才对应这一项。"],
    ["english.try-two-english-practice-methods-with-matched-checks", "用相近的材料试两种英语学法，检验哪种适合当前目标", "21-18", "1", "Compare two ways to learn", "I used cards with ~easy words~.", "I tested ~two equal sets~ after a day.", "Swap methods and test again.", "Change every condition.", "词组难度和间隔尽量相近，再交换练法复核。"],
    ["english.yilin-6u-green-goals", "让校园节约目标对应到可核查的行动", "21-19", "0", "Use less paper at school", "I kept a ~count of used sheets~.", "We painted a ~green sign~.", "Compare sheets next week.", "Choose a greener colour.", "用纸张数与原来比较，避免只看宣传作品。"],
    ["english.classroom-practice-choice", "用课堂困难解释英语练习方法的选择", "21-20", "0", "Hear sentence endings", "I often ~miss the last word~.", "I can ~spell~ the first word.", "Replay and note the last word.", "Copy the first word.", "困难、练法和检查对象都指向句尾。"],
    ["english.fltrp-seven-lower-distinct-hobby-growth", "为英文兴趣发展反思选择学习与应用的连续证据", "21-21", "1", "Show learning and use", "I ~watched~ a drawing lesson.", "I ~learnt shading and used it~.", "Compare my two drawings.", "Count video views.", "从学到技能再到作品里的应用，形成连续证据。"],
    ["english.fltrp-seven-lower-distinct-nature-evaluation", "给英语自然学习反思区分描述、比较与保护建议", "21-22", "0", "Compare two plants", "One leaf is ~wider than~ the other.", "We ~should protect~ the trees.", "Compare the leaf lengths too.", "Write another slogan.", "than 表示比较，should 表示建议。另取共同指标再比较。"],
    ["english.fltrp-seven-lower-distinct-sports-self-check", "为英文运动自评选择能体现个人改变的例证", "21-23", "1", "Show a sports change", "I ~like~ running.", "I ~ran farther~ in the same time.", "Repeat the timed run.", "Pick a favourite sport.", "固定时长后比较距离，才能核对个人改变。"],
    ["english.pep7-clubs-match-self-assessment-to-one-demonstrated-task", "用已完成的英语任务核对一条具体自评", "21-24", "1", "Ask for a price", "I ~read~ six price tags.", "I asked “~How much~ is it?”", "Ask about a new item.", "Count the tags.", "问价目标要有本人提出的问题，能看标签还不够。"],
    ["english.she54-seven-upper-distinct-class-word-survey", "把同伴记词方法记入英文调查表并写出自己的尝试", "21-25", "0", "Try a partner's method", "Jo ~groups words by topic~.", "Jo has ~a blue bag~.", "Group six words and retest.", "Buy a blue bag.", "先注明同伴提供的方法，再做独立试用记录。"],
    ["english.adjust-an-english-speaking-goal-using-recent-records", "根据最近的英语口语记录调整下一次练习目标", "21-26", "1", "Reduce long pauses", "My talk ~lasted a minute~.", "I counted ~four long pauses~.", "Recount after another minute.", "Change the topic only.", "用相同时长和同一停顿标准，前后结果才能比较。"],
    ["english.bnu8l-match-a-language-learning-benefit-to-the-action-that-demonstrates-it", "给英语学习的三类收益各配能说明它的具体行动", "21-27", "0", "Use English to find facts", "I ~found the opening time~ online.", "I decorated ~my notebook~.", "Find and verify a second time.", "Change the cover.", "先知道要查的事实，再找到出处复核。"],
    ["english.fltrp-eight-upper-distinct-evidence-review", "用英语任务样本核对灾害主题单元的不同学习目标", "21-28", "1", "Summarise a storm report", "I ~drew clouds~.", "I ~reported time, place and impact~.", "Check all three in a new report.", "Draw larger clouds.", "时间、地点与影响是复述报告时可以逐项检查的信息。"],
    ["english.fltrp-wusi-eight-upper-distinct-challenge-plan", "把英语提前完成任务后的拓展练习写成可检查计划", "21-29", "0", "Extend a finished task", "I ~finished the first dialogue~.", "I ~sharpened~ a pencil.", "Add and check two new turns.", "Wait longer.", "保留原任务情境，增加可核对的新对话轮次。"],
    ["english.fltrp-wusi-eight-upper-distinct-correction-list", "在英文写作错题表中给错误归类并复核改法", "21-30", "0", "Check subject and verb", "I wrote “~He walk~ to school.”", "My page had ~one smudge~.", "Try “He walks” and recheck.", "Change the page colour.", "检查一般现在时第三人称单数，订正后再读主语和谓语。"],
    ["english.fltrp-wusi-eight-upper-distinct-tech-practice-plan", "为英文听说读写目标选择可复查的数字练习计划", "21-31", "1", "Set a listening target", "I ~like~ English stories.", "I ~missed two names~ in a clip.", "Log names in two new clips.", "Read more someday.", "目标有听力材料、数量和具体要核对的内容。"],
    ["english.identify-a-change-to-english-practice-and-check-it-in-a-matched-task", "用相近的英语任务检查一次练法调整是否有效", "21-32", "1", "Check a method change", "The new story was ~much easier~.", "I did ~two similar tasks~ in five minutes.", "Compare correct answers.", "Compare book covers.", "任务和时间相近后，正确数量可用于检查这次调整。"],
    ["english.kepu8-learner-separate-learning-action-from-result-in-activity-log", "从英文活动记录分出做过的学习动作与实际学到的内容", "21-33", "0", "Name what I learned", "I can ~ask for a ticket~ now.", "I ~attended~ three classes.", "Ask for a different ticket.", "Count the lessons.", "参加活动是过程，能完成哪种语言任务说明具体收获。"],
    ["english.kepu8-learner-turn-self-rating-into-a-small-observable-followup", "把英语自评转成可观察的下一步与核查标准", "21-34", "0", "Improve my retelling", "I ~left out the ending~.", "I used ~a pen~.", "Retell and check the ending.", "Buy new ink.", "下一步紧扣遗漏内容，核查时再看结尾有没有讲清。"],
    ["english.kepu8-lower-audit-a-budget-self-rating", "为英文月度预算自评选取能核对的作品证据", "21-35", "1", "Check a monthly budget", "I collected ~shop names~.", "I ~listed costs and totals~.", "Recheck each total.", "List more shops.", "表格中的项目和合计可回查预算是否对得上。"],
    ["english.kepu8-lower-distinguish-online-action-and-its-gain", "从英语网络活动中找出能回答单元主问题的具体收获", "21-36", "0", "Explain how we share news", "I ~compared two ways~ to send it.", "I ~opened a website~.", "Give one example for each.", "Count open tabs.", "能说出具体传播方式和例子，才回应单元问题。"],
    ["english.kepu8-lower-distinguish-online-skill-from-project-role", "在英文自评中分清个人写作成果和小组汇报贡献", "21-37", "1", "Check my own writing", "The team ~gave a talk~.", "I ~drafted the last paragraph~.", "Compare my draft and revision.", "Count team slides.", "用个人草稿核对写作成果，团队发言另记。"],
    ["english.kepu8-lower-plan-a-checkable-improvement-in-questioning", "把英语阅读提问自评转成可核查的改进计划", "21-38", "0", "Ask about a story's cause", "I ~only asked when~ it happened.", "I chose ~a long story~.", "Add one why question.", "Write the date again.", "现有问题偏重时间，新增 why 后检查回答是否解释了原因。"],
    ["english.kepu8-lower-prove-literature-skills", "用英语学习成果核对文学单元目标", "21-39", "1", "Explain a character's choice", "I ~named~ the main character.", "I ~quoted a reason~ from the story.", "Find one more supporting line.", "Copy the title.", "解释选择需要原文理由，人物姓名只完成识别。"],
    ["english.sh8-comics-choose-a-finished-example-that-tests-an-animation-goal", "用英文学习目标判断哪种成果能展示所学", "21-40", "0", "Make a travel guide", "I ~marked stops and directions~.", "I bought ~a postcard~.", "Ask a reader to follow it.", "Collect more stamps.", "读者能否按说明到达是检验导览作品的一种办法。"],
    ["english.sh8-heritage-choose-a-learning-example-that-shows-how-people-encounter-a-crafts-cultural-use", "给“传统艺术传播文化”的英语目标选择可查的学习实例", "21-41", "1", "Explain a craft's meaning", "I ~wrote the name~ of a craft.", "I ~explained a pattern~ to a guest.", "Check my example and meaning.", "Copy the name again.", "传播文化目标要结合具体图案说明含义。"],
    ["english.sh8-space-select-the-kind-of-source-needed-for-a-stated-space-unit-objective", "按英语航天学习任务选择适合的记录类型", "21-42", "1", "Record a space timeline", "I drew ~a round planet~.", "I ~ordered events by year~.", "Check the dates on my line.", "Colour the planet.", "时间轴要看事件与年份是否对应，不能只看外形图。"],
    ["english.yilin-eight-upper-distinct-project-review", "从英文手作反思中区分已完成能力和下一项练习", "21-43", "0", "Name the next craft step", "I can fold, but ~not join~ parts.", "I like ~red paper~.", "Join two pieces and check.", "Name more colours.", "已掌握折叠，下一步针对连接部件。"],
    ["english.fltrp-wusi-nine-distinct-self-audit", "把英语自主学习问卷中的习惯转为可检查的改善行动", "21-44", "0", "Check independent review", "I ~looked at answers first~.", "My room was ~bright~.", "Try first, then mark errors.", "Choose a new lamp.", "改变做题和看答案的先后，保留第一次的答题记录。"],
    ["english.fltrp-wusi-nine-distinct-study-log", "读英语词汇学习自查表时分开频次得分与计划完成情况", "21-45", "1", "Check whether a plan was met", "My habit score was ~four~.", "I ~finished two of three tasks~.", "Review the missed task.", "Call the plan complete.", "习惯频次得分和计划完成度分开，三项还有一项待查。"],
    ["english.pep-nine-upper-distinct-strategy-followup", "从英文学习建议中选出能检验薄弱环节的做法", "21-46", "1", "Practise stress in words", "I ~remember~ all the letters.", "I ~stress the wrong part~.", "Mark stress and record again.", "Copy all the letters.", "要听重音位置，拼写练习不能直接检验它。"],
    ["english.sh9-better-me-classify-the-main-bottleneck-from-a-short-english-description", "用英文行为细节判断遇到的是哪一种学习困难", "21-47", "0", "Identify my reading problem", "I ~skip words I don't know~.", "My notebook ~has five pages~.", "Mark and infer one new word.", "Count all my pages.", "根据遇到生词时的行为定位困难，下一次试着按上下文猜词。"],
    ["english.sh9-food-match-a-unit-objective-to-the-type-of-evidence-it-needs", "给英语目标配餐馆体验或食物来历的合适证据", "21-48", "0", "Describe a restaurant visit", "I ~ordered soup and paid~.", "I ~read about the origin~ of soup.", "Recall the order and bill.", "List ancient recipes.", "用点餐和结账经历支持体验介绍，来历是另一项任务。"],
    ["english.sh9-great-link-early-learning-sources-to-their-own-subjects-and-a-later-public-work", "在英语人物阅读中配对学习来源与后来成果", "21-49", "1", "Trace a writer's learning", "She ~moved house~.", "She ~learnt from Jo and wrote a play~.", "Link the source to the play.", "List street names.", "把人物学习来源与后来作品配在一起。"],
    ["english.study-strategy-match-error-type-and-check-with-new-example", "从英语学习反馈辨认错因并选择针对性策略", "21-50", "1", "Correct a misread question", "I ~knew the words~.", "I ~missed the word except~.", "Circle the limiting word.", "Write longer answers.", "漏读限制词可能让选择方向相反，要把 except 圈出再作答。"],
    ["english.yilin-nine-upper-distinct-cut-back-stick-to", "从英语学习建议中分辨减少某事和坚持计划", "21-51", "0", "Keep a practice plan", "I ~read for ten minutes daily~.", "I ~cut down on games~.", "Check my reading log.", "Count fewer games only.", "减少游戏和坚持读书是两件事，读书目标要看自己的记录。"],
    ["english.yilin-nine-upper-distinct-literary-self-check", "把英文文学单元的创作自评落实到剧本片段", "21-52", "0", "Show a script I created", "I ~wrote a scene with stage cues~.", "I ~named~ an actor.", "Check dialogue and stage cues.", "Count the actors.", "创作要看剧本片段里有无台词和舞台提示。"],
    ["english.yilin-nine-upper-distinct-music-review-proof", "按音乐单元自评结果安排一次可检查的英语复练", "21-53", "1", "Describe a listening experience", "I ~like~ music.", "I ~described the pace~ in English.", "Record two descriptions.", "Count my favourite songs.", "英语复练关注能否具体描述听感，可重听自己的口头说明。"]
  ].forEach(install);
  [
    ["english.make-a-short-english-note-from-relevant-keywords-and-a-remaining-question", "为英语读书笔记选关键词并保留一个待查问题", "22-0", "02", "book", "The book is about ~whales~.", "It gives ~no date~ for the trip.", "Whales are a keyword.", "The trip was in May.", "把 whales 写进关键词栏，具体月份暂时保留为问题。"],
    ["english.jieli5b-weekend-keep-an-unshown-next-event-open-in-a-story-record", "故事末尾提问时保留未给出的后续结果", "22-1", "20", "road", "Jo ~starts~ the race.", "The story ~ends~ there.", "Jo wins the race.", "Jo starts running.", "已经出发可以确认，结尾未交代输赢。"],
    ["english.sflep-nine-upper-keep-open-questions-open-when-writing-a-factual-description", "把英语古迹资料卡写成说明时保留尚未解开的疑问", "22-2", "02", "museum", "The wall is made of ~stone~.", "Its age is ~unknown~.", "It is a stone wall.", "It is 500 years old.", "材料与年代分开登记，不替问号补数字。"],
    ["english.yilin3-mark-not-asked-separately-from-no-in-animal-preference-survey", "在英语动物调查中区分明确不喜欢和尚未询问", "22-3", "12", "animal", "Ana says, “I ~don't like cats~.”", "~Jo wasn't asked~.", "Ana likes cats.", "Jo dislikes cats.", "明确不喜欢是一条反证，没有问过仍待查。"],
    ["english.she-eight-lower-distinct-event-marker", "按英语顺序标记为新闻事件补上缺失的中间步骤", "22-4", "20", "page", "~First~, the bell rang.", "~Finally~, the hall emptied.", "A guard opened a gate.", "People left the hall.", "有首尾标记仍不能推断中间具体是谁开了门。"],
    ["english.check-that-an-english-order-specifies-the-serving-unit", "从书面订单核对单位、份数和未确认的量", "22-5", "02", "meal", "Order: ~two boxes~ of pears.", "~Weight not given~.", "They ordered two boxes.", "Each box weighs 2 kg.", "箱数有单位，重量还需要另一项记录。"],
    ["english.bj-three-lower-read-here-and-a-weather-question-in-a-postcard", "读英文明信片时分清本地天气和对另一地的提问", "22-6", "20", "sun", "It's ~sunny here in York~.", "Is it sunny ~in Bath~ too?", "Bath is sunny.", "York is sunny.", "关于另一个城市的话是问题，不能直接当答案。"],
    ["english.yilin3-keep-a-possible-colour-choice-separate-from-a-confirmed-purchase", "找到英语购物材料中已经确认与仍可能的颜色选择", "22-7", "02", "work", "I ~bought~ a red cap.", "I ~may buy~ a blue one too.", "I bought a red cap.", "I will buy a blue cap.", "已买和可能再买对应不同确定程度。"],
    ["english.pep-four-lower-original-cleaning-help", "找出值日时还需要人做的工作", "22-8", "01", "book", "The board is ~clean~.", "We ~still need~ to sweep.", "The board is clean.", "The floor duty is finished.", "still need 说明扫地这项还没有完成。"],
    ["english.pep4-family-check-that-a-reminder-also-answers-the-location-question", "收到家中提醒后核对原来的地点问题有没有答上", "22-9", "20", "work", "“Where are my keys?”", "“~Don't forget~ your bag.”", "The keys are in the bag.", "There was a reminder.", "提醒带包没有回答原来的钥匙位置问题。"],
    ["english.pep4-farm-food-photo-distinguish-seeing-the-item-and-knowing-where-it-grew", "分清看见什么与还要查的食物来源", "22-10", "02", "meal", "I see ~three apples~.", "The label has ~no place name~.", "There are three apples.", "They were grown in town.", "数量可以观察，产地需要补查来源。"],
    ["english.pep4-farm-photo-log-record-seen-or-uncertain-separately", "把图中所见与尚未核实的动物分开登记", "22-11", "20", "animal", "A photo shows ~one fox~.", "The box marked owls is ~blank~.", "An owl was there too.", "A fox is in the photo.", "空白栏表示无记录，不表示已有猫头鹰证据。"],
    ["english.jieli5a-festival-choose-a-source-bound-question-for-an-unfamiliar-festival-card", "给不熟悉的节日卡选一个可由资料回答的问题", "22-12", "02", "night", "Our card names ~Lantern Night~.", "It lists ~March 3~ and no food.", "The card gives a date.", "People eat rice cakes.", "卡片能回答何时举办，食俗还得查别的资料。"],
    ["english.jieli5a-life-mark-not-observed-apart-from-a-confirmed-no-in-a-family-survey", "在活动调查中区别明确否定与没有观察记录", "22-13", "12", "sport", "Jo said, “I ~didn't run~.”", "For Lee we have ~no record~.", "Jo ran.", "Lee ran.", "第一句明确否认，第二人连观察记录都没有。"],
    ["english.jieli5b-photo-pick-the-caption-that-keeps-the-shooting-place-and-time-available", "为旧照加注应有的日期或地点，空缺时保留待查", "22-14", "02", "lens", "Album · ~Lake Park~", "Date · ~?~", "The place is Lake Park.", "It was taken in July.", "旧照只有地点标签，日期仍需核对。"],
    ["english.jieli5b-review-qualify-a-map-no-by-the-visible-crop-versus-a-complete-map", "区分完整地图中的未标与残缺地图的未知", "22-15", "12", "map", "Map A · ~complete, no star~.", "Map B · top edge ~torn off~.", "A shows a star.", "B had a star at the top.", "完整图没有星号可以确认，残图缺失区域保留未知。"],
    ["english.nature-survey-zero-versus-no-record", "从英语自然观察表区分观察到零与缺失记录", "22-16", "12", "animal", "Monday · ~zero birds seen~.", "Tuesday · ~no count made~.", "We saw birds on Monday.", "We saw none on Tuesday.", "零是观察所得。没有计数不能当作零。"],
    ["english.pep-five-upper-original-blank-is-unknown", "区分勾选表中的未做与未记录", "22-17", "21", "page", "Tue · ~blank~ means no entry.", "Wed · a cross means ~not done~.", "It was done on Tuesday.", "It was done on Wednesday.", "按表中图例区分空格和叉号，不能都算未完成。"],
    ["english.select-a-library-source-for-a-follow-up-english-reading-question", "围绕英语读物留下的问题寻找适合的补充读物", "22-18", "20", "book", "This story names a ~forest~.", "It ~doesn't tell~ how trees grow.", "The trees grow in one year.", "There is a forest.", "要查树木怎样生长，可以另找植物读物。"],
    ["english.travel-reading-form-a-question-about-missing-info", "根据英语导览记录提出需要补查的具体问题", "22-19", "02", "road", "The tour starts ~at nine~.", "The meeting point is ~missing~.", "We start at nine.", "We meet by the station.", "可以具体追问 Where shall we meet，不能自行补车站。"],
    ["english.jieli6a-leave-an-unknown-food-field-open-in-an-animal-observation", "按英语观察记录填写动物卡，给未知项留空", "22-20", "02", "animal", "A grey bird ~landed~.", "Its food was ~not recorded~.", "The bird was grey.", "The bird ate seeds.", "颜色和动作已知，食物仍应留空。"],
    ["english.jieli6a-report-a-finished-animal-help-action-without-claiming-a-result", "用英语报告已完成的动物帮扶行动和待确认的结果", "22-21", "20", "animal", "We ~put out water~ for birds.", "We left ~before they came~.", "They drank our water.", "We put water out.", "帮助行动已完成，动物是否使用还需另查。"],
    ["english.organize-an-english-visual-map-by-purpose-and-source", "用英语思维导图区分观察、结论和待查问题", "22-22", "02", "plant", "I ~saw a bud~ this morning.", "I wonder ~when it will open~.", "A bud was visible.", "It will open tomorrow.", "观察能支持有花蕾，具体开放时间还是问题。"],
    ["english.pep-six-upper-original-space-question", "分清太空探索中想知道的事和已经知道的事", "22-23", "20", "night", "We know the rover ~has wheels~.", "We wonder ~how far it will go~.", "It will travel ten miles.", "The rover has wheels.", "问题中的距离未给出，能确定的是车轮信息。"],
    ["english.fltrp-seven-upper-distinct-film-parts", "判断英语影评给了哪些信息又省略了什么", "22-24", "02", "screen", "The review says “~a funny film~”.", "No ~running time~ is listed.", "The reviewer found it funny.", "The film lasts two hours.", "对影片的评价可以归于评论者，片长没有写出。"],
    ["english.pep7-clubs-keep-skill-interest-and-unreported-fields-separate", "分别登记会做、想参加和尚未回答的信息", "22-25", "02", "sport", "Lee ~can swim~ and wants to join.", "The ~day~ box is blank.", "Lee wants to join.", "Lee is free on Friday.", "会游、想参加和哪天有空应分别登记。"],
    ["english.she54-seven-upper-distinct-feature-information-gap", "读英文人物特写判断哪些问题没有得到回答", "22-26", "20", "people", "The artist ~grew up in York~.", "Her birthplace is ~not given~.", "She was born in York.", "She grew up in York.", "成长地和出生地未必相同。"],
    ["english.write-an-english-meal-note-that-preserves-both-scope-and-missing-data", "把两列饮食记录写成保留缺失信息的英文留言", "22-27", "02", "meal", "Lunch · ~rice~", "Dinner · ~no entry~", "Rice is on the lunch list.", "There was no dinner.", "晚餐栏未填，不等于没有吃晚餐。"],
    ["english.yilin-seven-upper-distinct-documentary-question", "为英文节日纪录片提出需要观察的文化问题", "22-28", "20", "museum", "We saw ~lights in a parade~.", "The film gave ~no explanation~.", "They stood for good luck.", "The film showed lights.", "习俗寓意需另查，图像先提供现场线索。"],
    ["english.fltrp-eight-lower-reading-test-possibility", "用英语回应自然现象的猜想并指出还缺什么观察", "22-29", "02", "sun", "The shadow ~got shorter~.", "~No cloud notes~ were made.", "The shadow changed.", "The sky stayed clear.", "已有长度变化记录，要判断天空情况还需同时观察云量。"],
    ["english.kepu8-money-record-confirmed-possible-and-unstated-travel-fields", "按英语旅行表区分已定、待定和未提及的内容", "22-30", "20", "road", "Train · ~booked~. Bus · ~maybe~.", "No hotel is mentioned.", "They will take a bus.", "The train is booked.", "已定、可能、未提及要分别保留。这里的巴士仍待定。"],
    ["english.separate-a-familys-career-expectation-from-a-speakers-own-uncertainty", "从英语对话区分家人期待与本人还未确定的职业选择", "22-31", "02", "people", "Mum ~hopes~ I'll teach.", "I ~haven't decided~ on a job.", "Mum wants me to teach.", "I will become a teacher.", "家人的希望与个人未来选择分属不同主体。"],
    ["english.sh8-comics-move-an-answer-with-page-evidence-from-want-to-learned", "用可复核的原文回答把 KWL 表里的问题移到已学栏", "22-32", "02", "plant", "Question · What helps it float?", "The text says “~an air space~”.", "Air space helps it float.", "It can float for a year.", "原文已回答原因，可移入已学栏；持续时长仍空缺。"],
    ["english.sh8-help-extract-a-permission-emails-activity-fields-without-inventing-a-budget", "从英语申请信核对已交代的活动信息与空缺预算", "22-33", "20", "work", "Our letter requests ~a hall~.", "The ~budget~ field is empty.", "The event costs fifty pounds.", "The letter asks for a hall.", "申请对象明确，经费数额须另行确认。"],
    ["english.sh8-wildlife-read-conservation-category-trend-and-missing-evidence-as-separate-fields", "分开核对英文保护等级、变化方向与资料缺口", "22-34", "20", "animal", "Status · ~at risk~.", "Trend · ~no recent count~.", "The number has fallen.", "The card says “at risk”.", "风险描述与数量变化不是同一个字段，方向还需对比数据。"],
    ["english.she54-eight-upper-distinct-digital-impact", "从数字生活主题图提出能检验技术影响的英语问题", "22-35", "02", "screen", "The photo shows ~two tablets~.", "No test scores appear.", "There are two tablets.", "Tablets raised scores.", "由图可提出问题。要检验成绩变化仍需对照资料。"],
    ["english.she54-eight-upper-distinct-future-horizon", "读英文未来主题页时找准预测的起算时间并保留不确定性", "22-36", "02", "clock", "A report from ~2020~ says:", "“Travel ~may change~ in ten years.”", "The starting year is 2020.", "Travel will certainly change.", "从报告年份起算，may 保留预测的可能性。"],
    ["english.she54-eight-upper-distinct-hidden-water", "把节水英语演讲缩小到可调查的间接用水问题", "22-37", "20", "plant", "We ~counted six cotton shirts~.", "No water figures are given.", "Each shirt used ten litres.", "We counted six shirts.", "可以缩小为每件衣服生产用水多少，再查数据来源和口径。"],
    ["english.she54-eight-upper-distinct-water-opening", "从英文单元首页的干旱景象提出能用证据回答的用水问题", "22-38", "02", "sun", "The photo shows ~dry soil~.", "There is ~no water-use chart~.", "The soil looks dry.", "Farms used the most water.", "可见干旱景象不能确定哪个部门用水最多。"],
    ["english.state-a-nature-hypothesis-with-a-check-and-uncertainty", "用英语为自然现象提出可检验的解释并保留不确定性", "22-39", "02", "plant", "A leaf ~turned yellow~.", "~Maybe~ it lacked light.", "The colour changed.", "Low light caused it.", "观察支持颜色变化。原因可用条件对照继续检验。"],
    ["english.yilin-eight-lower-practice-future-risk", "用英语时间词和情态词保留环保预测的不确定性", "22-40", "20", "plant", "The note says ~by 2030~", "some parks ~might~ use less water.", "All parks will cut water use.", "A date is given.", "所说的结果仍是预测，some 和 might 都不能随意去掉。"],
    ["english.fltrp-wusi-nine-distinct-project-focus", "从英文项目日志提取宽泛选题怎样逐步收窄", "22-41", "02", "map", "From ~travel~ we moved to", "~bus trips to school~.", "The topic became narrower.", "Most pupils take a bus.", "选题收窄已经记录，调查结果尚未产生。"],
    ["english.fltrp-wusi-nine-distinct-voice-limit", "核对英语体育报道中家长期待与不确定的未来成绩", "22-42", "20", "sport", "His parents ~hope~ he wins.", "The final is ~next week~.", "He will win the final.", "His parents want him to win.", "家长期待可以转述，赛果尚待比赛结束。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-dispute", "概括英文史迹地点争议并指出缺少的证据", "22-43", "02", "museum", "Two towns ~claim~ the old site.", "A dated map is ~missing~.", "There are two claims.", "Town A is the right site.", "地点存在争议，结论应等待可以定位和定年的资料。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-event-card", "为英文体育赛事海报找到尚缺的资料", "22-44", "20", "sport", "Match · ~Friday at four~.", "Venue · ~to be confirmed~.", "The match is at our gym.", "The time is on the poster.", "地点写着待确认，先向主办方查证。"],
    ["english.read-an-expedition-diary-with-problems-responses-and-limits", "从英语探险日记梳理困难、应对、进度和未确定结果", "22-45", "02", "road", "We ~crossed the first stream~.", "The summit was ~still ahead~.", "We made some progress.", "We reached the top later.", "日记记录了阶段进展，后来的最终结果尚未记下。"],
    ["english.sh9-food-check-a-weekly-diary-for-missing-entries-before-reporting-a-pattern", "先核英文周记录中的空格，再报告可确认的规律", "22-46", "12", "book", "Mon · ~no reading~.", "Tue · ~blank~.", "I read on Monday.", "I read on Tuesday.", "周一为明确否定，周二为空白，不能把周二说成没有读书。"],
    ["english.shanghai-wusi-nine-upper-distinct-traditions", "用英文从节庆图像提出可核实的习俗问题", "22-47", "02", "night", "The picture shows ~red lanterns~.", "The ~year~ is unknown.", "Red lanterns appear.", "This happens every year.", "当次图像可以看见灯笼，频次还要查历年记录。"],
    ["english.track-which-partner-agreed-to-what-in-an-international-news-update", "用英语简讯分清跨国合作的参与方、共同约定和待议事项", "22-48", "20", "chat", "Teams A and B ~agreed to meet~.", "The date is ~under discussion~.", "They will meet in June.", "Both teams agreed to meet.", "共同约定是举行会面，月份仍在讨论。"],
    ["english.yilin-nine-lower-reading-possible-future", "保留英文未来生活设想中的不确定程度", "22-49", "02", "road", "The writer says, “Cars ~could fly~.”", "This is ~an idea~ for the future.", "The writer imagines flying cars.", "Cars will certainly fly.", "转述时保留 could，设想的真假仍待将来检验。"]
  ].forEach(install);
  [
    ["english.sh54-nine-match-a-craft-claim-to-specific-work-in-two-profiles", "比较两则英语人物短文中支持同一品质的不同做法", "23-0", "3", "两件事里的共同品质/people/book", "Jo ~guided~ a new pupil.", "Lee ~lent a book~ to a classmate.", "Both were helpful.", "Both ran a race.", "带路和借书虽是两种行动，都对同学有帮助。"],
    ["english.yilin-eight-upper-distinct-friend-poem", "用英语友情小诗中反复出现的行动概括人物品质", "23-1", "3", "反复出现的行动/chat/chat", "At lunch, you ~listened~ to me.", "After school, you ~listened~ again.", "A patient listener.", "A fast runner.", "两次都愿意倾听，反复的行为支持人物评价。"],
    ["english.shanghai6-life-dates-versus-event-date", "在英文人物展板上分清生卒年和事迹发生年", "23-2", "2", "哪条记录标出了事迹年份？/clock/book", "Her life · 1902 to 1987", "She ~opened a school in 1940~.", "She founded it in 1940.", "She founded it in 1902.", "生卒年只是生命的范围，开办学校要找明确的动作和日期。"],
    ["english.friend-hobby-quality-evidence", "用朋友的具体行动说明品质", "23-3", "1", "一位体贴的朋友/meal/people", "He ~saved me a seat~ at lunch.", "He is tall.", "He was thoughtful.", "He was careless.", "留座是考虑到朋友的具体举动，身高与评价无关。"],
    ["english.beijing-six-upper-tell-a-role-models-work-from-a-pupils-goal", "从英语榜样介绍区分人物贡献和学生自己的志向", "23-4", "1", "榜样已经做过的事/book/chat", "Mia ~made free books~ for children.", "I hope to do the same.", "Mia helped young readers.", "I have made the books.", "署名人物的行动与介绍者自己的志向要分开。"],
    ["english.pep-four-upper-original-draw-or-tell", "区分能画在肖像上的特征与要用事例说明的品质", "23-5", "2", "哪条证据能说明慷慨？/people/meal", "She wears a blue hat.", "She ~shared her only cake~.", "She was generous.", "Her hat proves kindness.", "外表可画进肖像，慷慨要由分享行动支持。"],
    ["english.jieli5b-holiday-explain-a-characters-kindness-with-a-seen-action-instead-of-a-label", "用人物具体做过的事解释互相分享的评价", "23-6", "3", "互相分享/work/book", "Bo ~gave Jo a pen~.", "Jo ~lent Bo a book~.", "They shared with each other.", "Only Jo shared.", "两件事中的给予者与接受者交换了位置。"],
    ["english.beijing-six-upper-support-a-tribute-with-a-dated-detail", "用带年份的英语传记细节说明一位人物的坚持", "23-7", "3", "从年份看坚持/clock/book", "In 2012 her first design ~failed~.", "In 2013 she ~tried again~.", "She kept trying.", "She gave up in 2012.", "一次失败之后还有带年份的新尝试，才体现坚持。"],
    ["english.trace-a-change-of-mind-in-a-short-chores-story", "从英语故事的前后行动说明家务态度怎样改变", "23-8", "3", "家务态度前后如何变化？/people/meal", "At first I ~refused to cook~.", "Later I ~offered to help~.", "I became more willing.", "I always refused.", "把先前拒绝和后来主动提出帮助放在一起看。"],
    ["english.yilin-6u-neighbour-story", "用邻里间的具体小事说明选写谁", "23-9", "2", "邻里互助的人物事例/road/people", "Ben lives nearby.", "May ~carried bags for a neighbour~.", "May helped a neighbour.", "Ben carried the bags.", "住得近只交代关系，人物事例需要实际帮忙动作。"],
    ["english.yilin-6u-race-finish", "找出比赛受阻后仍然完成的证据", "23-10", "3", "受阻后仍然完赛/sport/road", "His shoe ~came off~.", "He put it on and ~finished~.", "He continued after trouble.", "He left the race.", "同时保留意外和继续完成比赛的行为。"],
    ["english.festival-duty-profile-with-reader-needs", "给节日值守人物短文配上可核的事例", "23-11", "1", "节日值守的事例/clock/night", "Rui ~checked tickets on New Year’s Day~.", "The streets were bright.", "Rui was on duty.", "Rui was on holiday.", "日期与值守动作都在第一条里，街景无法证明谁在岗。"],
    ["english.fltrp-wusi-seven-lower-distinct-hero-title", "把英文人物报道标题里的两个时期分别配上事迹", "23-12", "3", "早年与后来的事迹/plant/book", "At twelve he ~planted trees~.", "Years later he ~wrote a guide~.", "First planting, then writing.", "He wrote before he planted.", "时间提示和动作不能对调。"],
    ["english.fltrp-wusi-seven-upper-distinct-legacy-example", "用英文人物晚年事迹解释一项评价", "23-13", "2", "晚年仍在学习/clock/book", "She grew up on a farm.", "At eighty she ~learnt to draw~.", "She kept learning.", "She stopped at school.", "具体年龄与学习行为共同支持晚年仍学习。"],
    ["english.pep-seven-lower-distinct-pet-reasons", "在英文动物介绍中用一件事支撑特点判断", "23-14", "1", "哪一件事说明动物警觉？/animal/plant", "The dog ~looked up at a faint tap~.", "The gate is green.", "It noticed a quiet sound.", "It slept through the sound.", "从轻声和马上抬头建立联系，只评价这次表现。"],
    ["english.she54-seven-lower-distinct-honest-action", "用英文对话中的实际选择解释诚实", "23-15", "2", "哪项选择体现诚实？/work/meal", "He wanted a snack.", "He ~gave back the extra change~.", "He acted honestly.", "He kept the extra money.", "主动退回多找的钱比个人愿望更能支持诚实。"],
    ["english.she54-seven-upper-distinct-scarce-chance", "根据人物前后行为解释机会显得难得时态度为何改变", "23-16", "3", "机会变化与态度/chat/clock", "“I ~won't go~,” Jo said at first.", "“~Last chance~? I'll go!”", "Jo changed her mind.", "Jo refused both times.", "把拒绝和得知最后机会后的选择进行对照。"],
    ["english.she54-seven-upper-distinct-strong-mind-evidence", "从英文行为证据判断面对挫折的态度", "23-17", "3", "面对挫折/sport/people", "His team ~lost~.", "He ~asked to practise again~.", "He was ready to try again.", "He refused to return.", "失利本身不能推出态度，还需要失利之后的行动。"],
    ["english.write-a-team-profile-with-a-verifiable-contribution", "写运动队简介时用一项可核行动说明团队表现", "23-18", "1", "团队如何协作？/sport/work", "Each runner ~passed the baton~.", "They wore blue.", "They worked together.", "Blue shirts won the race.", "队员之间的接棒动作能说明配合，衣服颜色不能说明胜因。"],
    ["english.yilin-seven-lower-distinct-pet-traits", "由英文宠物故事中的重复行为归纳特点", "23-19", "3", "宠物反复做了什么？/animal/clock", "On Monday it ~waited by the door~.", "On Tuesday it ~waited there again~.", "It waited on both days.", "It never leaves the door.", "两天的同类记录可并列总结，频率仍限于已观察的两天。"],
    ["english.conversation-attitude-change-compare-before-and-after-evidence", "比较对话前后证据判断说话者态度是否变化", "23-20", "3", "态度有没有改变？/chat/chat", "“I ~dislike~ the idea.”", "“I ~still dislike~ it.”", "The view stayed the same.", "The speaker now likes it.", "still 表示第二次表达仍然延续原来的态度。"],
    ["english.fltrp-eight-lower-distinct-exploration-reflection", "在英语探索单元反思中用证据说明探索所需的努力", "23-21", "3", "探索所需的努力/map/lens", "We ~checked three routes~.", "We ~repeated our measurements~.", "We put in effort.", "We guessed only once.", "比较路线和重复测量是两种能核对的努力。"],
    ["english.fltrp-eight-lower-distinct-modesty-detail", "从英语科学家传记中的言行判断谦逊品质", "23-22", "1", "哪条言行体现谦逊？/chat/lens", "“~My team deserves credit~,” she said.", "She kept a notebook.", "She shared the credit.", "She took all the credit.", "主动肯定团队贡献能支持评价，携带记录本与此无关。"],
    ["english.fltrp-eight-lower-distinct-team-credit", "在英语团队叙事中说明未到终点的成员有何贡献", "23-23", "1", "未到终点的人有什么贡献？/map/road", "Lee ~drew the route~ before leaving.", "The team wore boots.", "Lee helped the team navigate.", "Lee did nothing.", "给团队提供路线可以独立成为贡献，不以本人到达终点为条件。"],
    ["english.fltrp-eight-upper-distinct-support-to-voice", "从英文人物报道追踪受鼓励者怎样转而鼓励别人", "23-24", "3", "鼓励怎样传递？/people/chat", "A coach ~encouraged Fay~.", "Later ~Fay encouraged Jo~.", "Fay passed on the support.", "Fay received no help.", "同一人物从受到鼓励变成鼓励别人，要保留两次行动。"],
    ["english.kepu8-lower-profile-support-trait", "用故事细节支撑英语人物评语", "23-25", "2", "哪项能解释细心？/work/page", "He wore grey gloves.", "He ~checked every name twice~.", "He checked carefully.", "He ignored the list.", "every 和 twice 给出核对范围与频次。"],
    ["english.kepu8-lower-support-an-inferred-trait-with-an-action", "为英语人物内在特点寻找行为依据", "23-26", "2", "内在特点 · 勇于承认问题/people/chat", "She has curly hair.", "She ~admitted her mistake~.", "She owned up to an error.", "She hid her mistake.", "主动承认可以作行为依据，外貌不说明内在特点。"],
    ["english.kepu8-lower-turn-a-character-claim-into-a-reading-question", "围绕英语文学单元的人物特点提出有证据可查的问题", "23-27", "1", "关于勇气能追问什么？/chat/clock", "Jo ~spoke up despite feeling afraid~.", "It was Monday.", "What did Jo do despite fear?", "What colour was the sky?", "先提出能回到原文动作核实的问题。"],
    ["english.read-an-english-person-s-chronology-without-swapping-facts-and-judgements", "读写英语人物材料时分开可核的事迹和评价", "23-28", "2", "哪一条能当作可核事实？/chat/page", "I think she is amazing.", "She ~published a book in 2018~.", "A book came out in 2018.", "She is the greatest writer.", "评价带有说话人的判断，出版时间可由记录核对。"],
    ["english.sflep-eight-upper-match-two-admired-qualities-to-different-examples", "给英文榜样介绍中的两种品质各配一件有区别的事例", "23-29", "3", "分别说明耐心和诚实/people/work", "She ~explained it five times~.", "She ~returned a lost wallet~.", "Patient and honest.", "Patient and dishonest.", "反复解释用来支持耐心，归还钱包用来支持诚实。"],
    ["english.sflep-eight-upper-trim-biographical-details-to-preserve-a-contribution", "为英文人物简介删去枝节并按原段顺序保留关键贡献", "23-30", "3", "按原顺序保留两项贡献/plant/book", "First he ~built a garden~.", "Later he ~taught pupils~ there.", "Garden first, then teaching.", "Teaching came first.", "保留主要动作和时间标记，删去无关装饰。"],
    ["english.sh8-heritage-revise-a-craft-profile-using-the-category-that-is-missing", "对照英文自查表，补工艺人物文章真正缺少的一类证据", "23-31", "1", "缺少工艺步骤的具体依据/work/chat", "She ~joined six strips by hand~.", "People admire her work.", "Add the joining step.", "Add another compliment.", "动作、数量和方式能补齐制作过程，称赞仍是评价。"],
    ["english.she-eight-lower-distinct-friendship-evidence", "用英语从朋友的具体行动解释友谊中的支持", "23-32", "1", "朋友怎样提供支持？/people/sport", "Bo ~rehearsed with me~ before my talk.", "Bo likes tennis.", "Bo helped me prepare.", "Bo avoided my talk.", "具体的共同排练比无关爱好更能说明支持。"],
    ["english.she-eight-lower-distinct-friendship-recipe", "从英语访谈事例提炼友谊配方中的品质词", "23-33", "2", "用一个词概括友谊中的行为/meal/chat", "We met at lunch.", "He ~kept my secret~.", "Trustworthy.", "Unreliable.", "从保守秘密的行动提炼值得信赖这一特点。"],
    ["english.she-eight-lower-distinct-specific-action", "用英语可见动作代替笼统的友情故事评价", "23-34", "1", "把笼统评语换成动作/people/chat", "She ~waited with me~ in the rain.", "She is a good friend.", "She stayed by my side.", "She is just the best.", "可以观察的动作用来替换笼统的褒义评价。"],
    ["english.she-eight-lower-distinct-sustained-effort", "从英语发现故事中的反复尝试推断研究者的品质", "23-35", "3", "反复尝试体现什么？/lens/page", "The first drawing ~did not fit~.", "She ~revised it six times~.", "She persisted.", "She never revised it.", "先有困难，随后仍多次修改，这组证据支持坚持。"],
    ["english.she54-eight-upper-distinct-backstage-credit", "从英文演出结尾判断人物如何改变态度并认可幕后贡献", "23-36", "3", "对幕后人员的看法/screen/people", "At first he ~ignored the crew~.", "At the end he ~thanked the crew~.", "He recognised their work.", "He ignored them throughout.", "结尾的致谢与先前忽视形成对照。"],
    ["english.yilin-eight-upper-distinct-fable-action", "把英语寓言里朋友的承诺与危急时的行为对照", "23-37", "3", "承诺和实际行动/chat/road", "“I will ~stay with you~.”", "When trouble came, he ~ran away~.", "He broke his promise.", "He did as he promised.", "把说过的话放在危急时候的真实选择旁检查。"],
    ["english.yilin-eight-upper-distinct-friend-conversation", "从英文朋友对话中的原因和结果补全品质词", "23-38", "3", "人物的行动和结果/chat/people", "Jo ~explained the task slowly~.", "I ~understood it at last~.", "Her help made a difference.", "She refused to explain.", "行动说明做法，结果进一步说明这次帮助的影响。"],
    ["english.yilin-eight-upper-distinct-friend-criteria", "用英语把朋友的品质与体现品质的行为对应", "23-39", "2", "守时的证据/people/clock", "He smiles a lot.", "He ~arrived at the agreed time~.", "He was punctual.", "He arrived late.", "把实际到达时刻与约定时间联系起来才能评守时。"],
    ["english.compare-short-tributes-by-documented-action-and-public-impact", "比较英语致敬短文中的行动证据与影响", "23-40", "3", "行动与影响/book/people", "He ~opened a free reading room~.", "More neighbours ~began reading~ there.", "People used the new room.", "The room stayed empty.", "建成是行动，居民开始阅读是使用情况。"],
    ["english.fltrp-wusi-nine-distinct-talent-proof", "从英文网络留言中挑出显示解题者坚持的具体事实", "23-41", "1", "哪项留言体现解题坚持？/screen/chat", "“I ~tried four ways~ before it worked.”", "“It looks easy.”", "The writer kept trying.", "The writer made no attempt.", "四种办法提供了具体尝试的证据，评价容易没有说明尝试次数。"],
    ["english.sh9-great-organize-biography-slides-around-background-contribution-and-a-case-for-admiration", "用英语人物展示分开生平、成就和可举证的敬佩理由", "23-42", "2", "为敬佩理由找事迹/clock/plant", "She was born in 1970.", "She ~restored a village garden~.", "She improved a local space.", "Her birth year proves skill.", "生年是背景，恢复花园才是可说明贡献的事例。"],
    ["english.sh9-great-separate-a-factors-branch-from-a-contribution-branch", "在人物构思图分开成长因素、贡献和例子", "23-43", "1", "找影响人物成长的经历/people/book", "Her aunt ~taught her to draw~.", "She published a guide as an adult.", "Her aunt influenced her.", "The guide taught her aunt.", "家庭教学是成长经历，出版作品属于后来成果。"],
    ["english.sh9-twain-support-a-nuanced-character-approval-with-separate-story-actions", "用两个具体情节支持有分寸的英文人物评价", "23-44", "3", "两件事能支持多大的判断？/people/meal", "He ~held the door~ for a visitor.", "He ~shared lunch~ with a pupil.", "He was kind on both occasions.", "He never makes mistakes.", "两件善举支持有边界的评价，不能推出从不犯错。"],
    ["english.shanghai-wusi-nine-upper-distinct-craft", "比较英文工匠故事中体现精益求精的行为", "23-45", "3", "工匠怎样把作品做得更好？/work/lens", "She ~checked each edge~.", "She ~smoothed the rough ones~.", "She refined her work.", "She ignored the edges.", "既检查又处理发现的问题，能说明精细改进。"],
    ["english.shanghai-wusi-nine-upper-distinct-persistence", "根据英文传记中的挫折与后续行动解释坚持", "23-46", "3", "传记中的挫折和回应/page/book", "His first book was ~turned down~.", "He ~rewrote it and tried again~.", "He did not give up.", "He stopped writing.", "受挫后的再次尝试才是推断坚持的关键。"],
    ["english.write-a-short-profile-with-a-verifiable-quotation", "在人物介绍中准确引用并说明言行之间的联系", "23-47", "3", "所说与所做是否一致？/chat/plant", "“~I'll plant a tree~,” said May.", "May ~planted one~ the next day.", "May did what she said.", "May broke her word.", "原话中的计划与后来行动可以互相核对。"],
    ["english.yilin-nine-lower-reading-award-order", "区分英语人物传记里的首次成就与后来的表彰", "23-48", "3", "先取得的成就是什么？/work/clock", "In 1999 he ~finished his design~.", "In 2004 he won an award for it.", "The design came first.", "The award came first.", "1999 年的设计是先完成的成果，2004 年才得到表彰。"],
    ["english.yilin-nine-upper-distinct-influence-concrete-action", "从英文榜样介绍写到自己将采取的行动", "23-49", "2", "从榜样写到自己的下一步/people/book", "Jo gives free reading lessons.", "I ~will read with a younger pupil~.", "I plan to help a reader.", "I already run a school.", "人称变到 I，will 表明是自己准备实施的行动。"]
  ].forEach(install);
  [
    ["english.identify-a-paragraphs-purpose-when-all-paragraphs-share-one-topic", "给同一主题下的英文段落辨认定义、举例、解释和建议", "25-0", "O", "定义/举例/建议", "A habit is ~a regular action~.", "~For example~, I read daily.", "~Try~ ten minutes a day.", "A reading habit", "定义说明含义，例子把含义具体化，最后提出行动。"],
    ["english.season-paragraph-summary-cover-major-details", "为关于季节生活的短段落选择能涵盖主要细节的概括", "25-1", "O", "概括/活动/感受", "We ~enjoy winter outdoors~.", "We make ~snowmen~.", "I feel ~happy~ in the snow.", "Winter days", "能统领活动和心情的句子放在段首。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-garden-letter", "为英文游记中介绍历史和描述体验的段落选标题", "25-2", "O", "遗迹/历史/体验", "We ~visited a tower~.", "It ~once guarded~ the town.", "I ~loved the view~.", "A tower visit", "背景功能说明历史，第一人称感受说明这次体验。"],
    ["english.beijing-six-upper-match-a-bds-example-with-its-paragraph", "按英文北斗介绍的段落中心归放应用实例", "25-3", "O", "系统/出行/田间", "~BeiDou~ helps find positions.", "It helps ~drivers~ navigate.", "It guides ~farm machines~.", "BeiDou at work", "先说系统的定位用途，再按使用场景归放实例。"],
    ["english.yilin-seven-upper-distinct-routine-paragraph", "按英文生活方式短文的分段主题挑选相关例句", "25-4", "O", "饮食/睡眠/出行", "I have ~fruit~ for lunch.", "I ~go to bed~ at nine.", "I ~walk to school~.", "My routine", "不要因为三个句子都出现 I 就把它们放进同一栏目。"],
    ["english.beijing-five-upper-follow-the-switch-in-a-hobby-profile", "用英语段落里换了的主语划分爱好介绍", "25-5", "O", "我/哥哥/两人", "~I~ enjoy painting.", "~My brother~ plays chess.", "~We both~ like running.", "Our hobbies", "主语改变时检查爱好的主人是不是也变了。"],
    ["english.beijing-five-upper-give-a-show-and-tell-detail", "给英文才艺自述补上能展示爱好的细节", "25-6", "O", "才艺/练习/展示", "I can ~draw~.", "I ~practise~ every Sunday.", "I ~show~ my work at school.", "Drawing", "先点明才艺，再写经常怎样练和实际怎样展示。"],
    ["english.describe-travel-legs-in-english-with-on-foot-by-and-take", "用英语记录分段出行的 on foot、by 和 take", "25-7", "O", "步行/乘车/换乘", "~First~, we go on foot.", "~Then~ we travel by bus.", "~Finally~, we take a train.", "Our journey", "按先后记每一段，分清 on foot、by bus 和 take a train。"],
    ["english.jieli5a-weekend-identify-the-group-and-the-frequent-activity-from-a-story", "在双胞胎的故事型段落里追踪 they 指谁", "25-8", "O", "人物/共同行动/单人行动", "~The twins~ came home.", "~They~ opened the gate.", "~One twin~ ran inside.", "The twins", "they 前面先交代双胞胎，之后主语缩小到一个人。"],
    ["english.pep-five-upper-original-park-view-evidence", "用列出的景观说明公园景色多样", "25-9", "O", "总说/水景/山景", "The park has ~many views~.", "A ~lake~ shines in the sun.", "Green ~hills~ rise behind it.", "Park views", "总说应涵盖两种不同景物。it 回指湖泊。"],
    ["english.beijing-six-lower-pair-a-strength-with-an-example-from-the-same-branch", "用英语为擅长的领域补一个同类的具体活动", "25-10", "O", "擅长/例子/成果", "I'm ~good at sport~.", "~For instance~, I run.", "I ~won~ a school race.", "My strength", "具体项目要属于所说领域，比赛结果再说明表现。"],
    ["english.fltrp-wusi-six-upper-distinct-examples", "用英文举例短语补充理想学校的具体活动", "25-11", "O", "概括/实例/理由", "We need ~more clubs~.", "~For example~, a drama club.", "It would help us ~speak~.", "My ideal school", "举例词引出社团实例，末句再解释益处。"],
    ["english.fltrp-wusi-six-upper-distinct-letter-topics", "按英文自我介绍信的段落找到已经写出的信息", "25-12", "O", "姓名/家乡/兴趣", "~My name is~ Amy.", "I'm ~from Xi'an~.", "I ~love chess~.", "About me", "依次对应谁、来自哪里和喜欢什么。"],
    ["english.jieli6b-wear-p17", "组织家乡季节小报告", "25-13", "O", "季节/天气/活动", "It's ~spring~ in my town.", "The days are ~warm~.", "We ~fly kites~.", "My town in spring", "先点季节，描述天气后再写对应活动。"],
    ["english.she54-six-lower-distinct-post-plan", "用英语节日提纲检查帖子中的专名和经历", "25-14", "O", "专名/经历/感受", "It was the ~Spring Festival~.", "I ~made dumplings~.", "I felt ~proud~.", "A festival post", "节日名称首字母大写，再看有没有个人经历。"],
    ["english.adapt-a-narrative-into-scenes-with-places-and-character-entrances", "把英文故事改成写清地点、角色和动作的分场提纲", "25-15", "O", "地点/人物/动作", "~At the gate~", "~A boy and his dog~", "They ~waited~ for Jo.", "Scene one", "分场提纲分别回答在哪里、谁在场和做了什么。"],
    ["english.fltrp-seven-lower-distinct-balanced-paragraph", "把英文休闲短文写成活动、困扰和调整三部分", "25-16", "O", "活动/困难/调整", "I enjoy ~reading~.", "I ~stay up too late~.", "Now I ~stop at nine~.", "Reading at night", "第三句的时间调整是为解决第二句的困难。"],
    ["english.fltrp-seven-lower-distinct-colour-place", "按英文写景段落的颜色词归类同色景物", "25-17", "O", "绿色/蓝色/白色", "~Green~ leaves shine.", "The lake is ~blue~.", "~White~ clouds drift.", "Colours in the park", "按提纲的颜色归位，注意词语修饰的景物。"],
    ["english.fltrp-seven-lower-distinct-wonder-poster", "为英语自然奇观海报选能支撑特点的量化细节", "25-18", "O", "对象/特点/量化", "Here is ~Lake A~.", "The lake is ~deep~.", "It is ~80 m deep~.", "A model poster", "八十米是本题虚拟景观数据，说明深度时要保留单位。"],
    ["english.fltrp-wusi-seven-upper-distinct-entertainment-example", "用英文娱乐项目的具体例子解释类别", "25-19", "O", "类别/例项/解释", "We tried ~board games~.", "~Chess~ was one of them.", "We ~moved pieces~ on a board.", "Games", "先有上位类别，再选一个具体项目并交代玩法。"],
    ["english.sflep-seven-lower-join-the-topic-and-main-idea-in-a-letter-opening", "给写往未来的英文信拟出含话题和主张的段首句", "25-20", "O", "话题/主张/理由", "Think about ~future travel~.", "Cities ~should add bike paths~.", "~They could save space~.", "A letter to the future", "把话题和观点放在前面，理由支持建议。"],
    ["english.she54-seven-upper-distinct-design-details", "为智能家居帖子补写说明受益方式的支撑句", "25-21", "O", "设备/动作/益处", "I have a ~smart lamp~.", "It ~switches off~ at dawn.", "This ~saves power~.", "A smart home", "自动关闭是动作，节省用电才说明受益方式。"],
    ["english.yilin-seven-lower-distinct-hometown-frame", "按英文家乡范文的段落功能选择开头和收束", "25-22", "O", "引入/主体/收束", "~Welcome~ to my town.", "A river ~runs through it~.", "~Come and visit~ one day.", "Home town", "引入确定地点，描述后用邀请来收尾。"],
    ["english.yilin-seven-lower-distinct-pet-portrait", "组织英文宠物画像中的外貌、习惯和主人感受", "25-23", "O", "外貌/习惯/感受", "My cat has ~white feet~.", "She ~often naps~.", "I ~enjoy~ her company.", "My pet", "外形可以看见，习惯带频率，感受由主人表达。"],
    ["english.yilin-seven-upper-distinct-lifestyle-outline", "把英文生活说明中的列举和频率信息填回提纲", "25-24", "O", "项目/例子/频率", "I do ~housework~.", "I ~wash the dishes~.", "I do it ~every night~.", "Home duties", "家务是总类，洗碗是实例，每晚补上频率。"],
    ["english.encyclopedia-question-groups", "按问题焦点整理百科全书阅读提纲", "25-25", "O", "是什么/在哪里/吃什么", "An owl is ~a bird~.", "This one lives ~in a barn~.", "It eats ~mice~.", "Owl notes", "用三个问题分别定位类别、栖息地点和食物。"],
    ["english.fltrp-eight-lower-distinct-podcast-plan", "从英语成长播客提纲里区分人物介绍与结尾感言", "25-26", "O", "开场/介绍/感言", "~Welcome to~ our podcast.", "~Our guest~ is a painter.", "I ~learnt to be patient~.", "Growing up", "嘉宾是谁应放在介绍部分，自己的收获留在结尾。"],
    ["english.fltrp-wusi-eight-upper-distinct-tip-and-use", "给英文学习技巧短文补上解释和鼓励性结尾", "25-27", "O", "技巧/解释/鼓励", "~Group~ new words.", "This ~helps you recall~ them.", "~Give it a try~!", "Word study", "先说做法，再解释为什么有用，最后鼓励读者尝试。"],
    ["english.kepu8-lower-map-numbered-advice-to-its-purpose", "按英文网络建议的分段标志定位所需信息", "25-28", "O", "第一步/下一步/末步", "~First~, choose a topic.", "~Next~, find two sources.", "~Finally~, compare them.", "An online search", "first、next 和 finally 明确标出步骤。"],
    ["english.kepu8-lower-sort-online-notes-by-main-purpose", "按主要目的把英文网络活动笔记放回写作提纲", "25-29", "O", "查资料/交流/创作", "I ~looked up~ a word.", "I ~chatted~ with a friend.", "I ~made~ a poster.", "Online activities", "按使用目的分类，根据主要动作区分查询、交流和创作。"],
    ["english.kepu8-money-choose-draft-detail-that-matches-a-saving-step", "为英语储蓄计划提纲补与分步要点相符的个人行动细节", "25-30", "O", "目标/每周行动/复查", "I want ~a new book~.", "I ~save two yuan~ a week.", "I ~check my total~ on Friday.", "My saving plan", "目标写想得到什么，做法有金额和频率，再规定复查时间。"],
    ["english.plan-an-english-health-reflection-from-habit-records", "按记录组织英语生活习惯反思提纲", "25-31", "O", "记录/问题/办法", "I ~logged~ my bedtime.", "I slept ~later than planned~.", "I'll ~set a reminder~.", "A habit review", "先看实际记录，再找计划差距，最后提出办法。"],
    ["english.sh8-comics-choose-an-animation-paragraph-heading-by-its-main-work", "略读英文章节时，用段落主体排除只符合一个例子的段名", "25-32", "O", "章节概括/例一/例二", "Animals ~move in many ways~.", "Birds ~fly~.", "Fish ~swim~.", "Animal movement", "标题要覆盖飞和游两例，不能只用其中一个例子概括全章。"],
    ["english.sh8-comics-read-what-a-tool-helps-do-without-changing-who-does-it", "准确读出动画段落中工具帮助完成的事和实际做事的人", "25-33", "O", "操作者/工具/动作", "~Jo~ drew the pictures.", "She used ~a tablet~.", "She ~joined the frames~.", "Making an animation", "工具帮助创作，动作的执行者仍然是 Jo。"],
    ["english.she-eight-lower-distinct-linking-role", "按英语观点段落中补充、对照与结果的关系补连接语", "25-34", "O", "补充/对照/结果", "~Also~, buses are cheap.", "~But~ my stop is far away.", "~So~ I walk to the stop.", "Taking a bus", "连接词必须和补充、对照、结果的关系一一吻合。"],
    ["english.she-eight-lower-distinct-news-parts", "把英语新闻段落分成事件概况、造成的影响和后续帮助", "25-35", "O", "事件/影响/援助", "A storm ~hit the town~.", "The bridge ~closed~.", "Volunteers ~brought food~.", "Town news", "按发生了什么、造成何种影响、谁提供了帮助分段。"],
    ["english.she54-eight-upper-distinct-future-chart", "从英语科幻段落提取旅行方式并按未来生活主题分类", "25-36", "O", "年代/交通/日常", "It is ~the year 2200~.", "We travel by ~air taxi~.", "We ~study~ in a sky school.", "A future story", "提取交通方式时要保留虚构背景，学校属于日常生活。"],
    ["english.yilin-eight-lower-practice-city-link", "根据英语段落里的指示词补回城市介绍中的地点句", "25-37", "O", "地点/回指/活动", "Here is ~Green Park~.", "~It~ is near a lake.", "We ~ride bikes~ there.", "Our city", "先给出地点名，后面的 it 和 there 才有明确对象。"],
    ["english.yilin-eight-upper-distinct-winter-essay", "给英文季节短文按景象、活动和感受分段", "25-38", "O", "景象/活动/心情", "Leaves ~turn red~.", "We ~collect leaves~.", "I feel ~excited~.", "Autumn", "叶色描写景象，捡叶子是活动，excited 写感受。"],
    ["english.yl-eight-separate-a-season-view-from-a-season-activity", "给英文季节短文的景物、活动和感受分段", "25-39", "O", "景物/活动/感受", "The pond is ~icy~.", "We ~draw~ it from the path.", "I feel ~peaceful~.", "A winter morning", "观察对象、人物动作和作者感受各占一段。"],
    ["english.fltrp-nine-upper-distinct-conservation-proof", "给英语动物保护写作提纲补足成效证据", "25-40", "O", "问题/行动/结果", "Birds ~lacked shelter~.", "We ~put up nest boxes~.", "Two boxes ~were used~.", "A bird project", "采取行动与观察到实际使用分开，结果才能成为成效依据。"],
    ["english.fltrp-nine-upper-distinct-creative-method", "给英文历史传播短文补充与选定方法相符的例子", "25-41", "O", "主题/方法/实例", "We share ~local history~.", "We use ~interviews~.", "I ~asked my aunt~ about 1980.", "History project", "选定访谈方式，举例也要有人与人之间的问答。"],
    ["english.fltrp-wusi-nine-distinct-opinion-signals", "按英语议论段落的作用选用排序和结果提示语", "25-42", "O", "先后/补充/后果", "~First~, plan your time.", "~Also~, leave a short break.", "~As a result~, you may focus.", "Planning", "排序词组织理由，表示后果的短语引出可能结果。"],
    ["english.fltrp-wusi-nine-distinct-talk-prompts", "把英语自然现象演示提纲改成有次序的发言", "25-43", "O", "开始/观察/说明", "~First~, look at the shadow.", "~Then~, note its length.", "~Finally~, explain the change.", "A shadow talk", "按发言顺序把观察对象、记录和解释区分开。"],
    ["english.popular-explanation-map-question-example-and-takeaway", "用结构提纲核对英语科普短文的问题、例子和结论", "25-44", "O", "问题/例子/结论", "~How do~ seeds move?", "~Some~ float in water.", "Water ~can carry~ seeds.", "Seed travel", "例子只支持水可以传播某些种子，不能扩大成全部种子。"],
    ["english.shanghai-wusi-nine-upper-distinct-decision", "阅读英语科普段落时分开一般趋势与个体结论", "25-45", "O", "总体/个例/限定", "~Many~ birds can fly.", "~Penguins~ cannot fly.", "~Not every~ bird flies.", "A general trend", "趋势、个体反例和限定后的概括要依次对齐。"],
    ["english.shanghai-wusi-nine-upper-distinct-outline", "把英文游记压缩成保留关键动作的提纲短语", "25-46", "O", "出发/参观/返程", "~Left~ the hotel", "~Visited~ the old town", "~Returned~ by bus", "Trip outline", "提纲保留三个关键动作，比完整抄录原段更便于回顾。"],
    ["english.she54-nine-lower-outline-evidence", "把英语建议提纲中的概括句与具体事例对应起来", "25-47", "O", "建议/做法/检查", "~Review~ new words.", "~Make~ five word cards.", "~Test~ yourself tomorrow.", "A revision tip", "用卡片落实复习建议，再给出核查时间。"],
    ["english.yilin-nine-upper-distinct-essay-part-boundary", "按叙事任务划分英语散文的段落范围", "25-48", "O", "背景/事件/结尾", "~One evening~ in May", "I ~found a note~.", "I ~returned it~ at last.", "A short story", "按设置场景、推进事件和收束故事三个任务划分。"]
  ].forEach(install);
  [
    ["english.tradition-description-separate-story-and-practice", "用英语介绍传统时分清传说、当代做法和个人记录", "26-0", "1", "今年亲眼看见的事/传说/日记", "~A legend~ tells of a bird.", "~This year~ I saw lanterns.", "I saw lanterns this year.", "I saw the bird in the legend.", "传说中的情节与日记里亲眼所见分开写。"],
    ["english.sh8-body-source-a-traditional-gesture-presentation-by-separating-form-use-and-meaning", "为英语传统手势展示分别取证做法、场合和含义", "26-1", "0", "手势在当地活动中的含义/访谈/照片", "“We bow here ~to thank guests~.”", "The group ~bows~ at the gate.", "Here a bow expresses thanks.", "Everyone bows for the same reason.", "照片能看见动作，访谈才给出这个场合的含义。"],
    ["english.compare-menu-custom-by-evidence", "用两段英语饮食材料介绍一种习惯异同", "26-2", "1", "哪条补上第二家的时间？/A 家/B 家", "“We have soup ~at noon~.”", "“We have soup ~at night~.”", "Both have soup at different times.", "Both have soup at noon.", "两条记录要比较同一餐食和各自的时间。"],
    ["english.festival-name-and-activity-english-card", "从英语节日卡认出端午的名称和典型活动", "26-3", "1", "找端午节的活动/节名/活动", "The ~Dragon Boat Festival~", "Our town holds ~boat races~.", "Our town races dragon boats.", "The festival is a place name.", "节名和活动分栏，活动限定在卡片里的小镇。"],
    ["english.beijing-four-upper-spring-festival-object-and-wish", "在春节英语介绍里把看得见的物件和祝愿分开", "26-4", "0", "春节照片里能直接看见什么？/画面/祝语", "~Red paper~ is on the door.", "The words wish us ~good luck~.", "Red paper is on the door.", "The photo proves good luck.", "照片呈现红纸，祝愿要从文字和说明中读。"],
    ["english.compare-english-festival-customs-by-place", "按地点与来源比较英语节俗材料", "26-5", "0", "按来源记录东村做法/东村/西村", "The ~East~ diary shows a parade.", "A ~West~ poster lists games.", "The eastern diary records a parade.", "The western poster records a parade.", "位置和来源要同时对齐，不互换材料。"],
    ["english.beijing-five-upper-limit-a-qingming-email-by-place", "读清明英文邮件时保留发信人和地域限定", "26-6", "1", "清明邮件中哪一家出行？/同学/署名人", "“My classmate stays home.”", "“~My family here~ visits a hill.”", "The writer's family visits a hill.", "Everyone travels at Qingming.", "my family here 限定个人家庭与地点。"],
    ["english.beijing-five-upper-match-an-elders-wish-at-chongyang", "把重阳英文介绍中的长寿祝愿和关爱行动对应起来", "26-7", "0", "哪项是对长辈的实际关心？/行动/祝愿", "We ~visit our grandparents~.", "We wish them ~a long life~.", "We pay them a visit.", "We can promise long life.", "重阳卡片中，探望是行动，长寿是祝愿。"],
    ["english.beijing-five-upper-tell-purpose-from-custom-at-mid-autumn", "区分英文中秋问答里的节期、团聚意义和具体习俗", "26-8", "1", "中秋材料中的团聚意义/节期/访谈", "The festival falls ~in autumn~.", "“It means ~being together~ to us.”", "For them it means reunion.", "Reunion is a calendar date.", "访谈讲这家人的理解，节期只交代时间。"],
    ["english.jieli5a-rev2-introduce-a-family-tradition-with-its-source-and-limited-scope", "按采访来源介绍一户家庭的节日做法", "26-9", "0", "按采访写一户人家的做法/采访/导览", "“~At our home~, we make cakes.”", "The town has ~a cake shop~.", "This family makes cakes.", "Every family runs a shop.", "at our home 限定家庭，商店信息来自另一个来源。"],
    ["english.pep5b11-season-p21", "根据不同地点的季节描述避免误解", "26-10", "1", "在海边小镇怎样描述六月？/山村/海边镇", "“June is ~cool here~.”", "“Our coast is ~warm in June~.”", "The coast is warm in June here.", "Every place is warm in June.", "季节体验受地点限制，保持题中两地的差别。"],
    ["english.yilin-5u-festival-pair", "把英语节日介绍里的食物和活动分别归栏", "26-11", "1", "节日活动栏/食物/活动", "We eat ~rice cakes~.", "We ~watch a parade~.", "We watch a parade.", "Rice cakes are a parade.", "活动需要动词，食品词单列。"],
    ["english.beijing-six-lower-distinguish-a-festival-custom-from-one-celebration", "在英语节日介绍中分开通常习俗和某一年的活动", "26-12", "0", "只介绍今年增加的项目/今年/平常", "~This year~ we held a race.", "We ~usually~ light lanterns.", "This year we held a race.", "We hold the race every year.", "this year 限定当次，不增加原文没有给的重复频次。"],
    ["english.beijing-six-upper-link-a-window-decoration-with-a-wish", "分清英语生肖剪纸介绍里的节日、张贴位置和祝愿", "26-13", "1", "生肖剪纸贴在哪儿？/寓意/位置", "The rabbit stands for ~a wish~.", "We put it ~on the window~.", "The rabbit is on the window.", "The rabbit is on every door.", "位置从 on the window 读出。只指这张剪纸。"],
    ["english.read-lantern-festival-date-customs-and-local-plans", "读元宵节英文材料并区分日期、习俗和活动安排", "26-14", "0", "哪天开展班级灯谜会？/班级/介绍", "~Our class~ will meet on Friday.", "Riddles are a ~festival activity~.", "Our class meets on Friday.", "The festival is always on Friday.", "班级安排不能替代节日本身的日期。"],
    ["english.tell-an-english-country-name-from-a-person-s-stated-languages", "区分英语国名与个人实际使用的语言", "26-15", "1", "本人实际使用哪种语言？/国家/自述", "I ~live in Canada~.", "I speak ~French at home~.", "I use French at home.", "All Canadians speak French at home.", "语言习惯来自个人自述，国家名不足以推断每个人的语言。"],
    ["english.turn-sourced-country-details-into-labelled-english-notes-and-a-short-report", "用有来源的分类笔记介绍国家或城市", "26-16", "1", "城市地理栏引用哪种依据？/游记/地图", "I ~loved~ the lights.", "The ~map~ shows a river in town.", "A river crosses the town.", "The map shows how visitors feel.", "地图位置与旅行感受应放到不同栏目。"],
    ["english.compare-celebrations-with-a-shared-criterion", "从同一角度比较两种节日庆祝方式", "26-17", "0", "按参加方式作比较/参与/食物", "~Both~ fairs welcome families.", "One sells ~sweet buns~.", "Families can join both fairs.", "Both fairs sell sweet buns.", "比较维度限定为参与者，单独一种食物不代表两边都有。"],
    ["english.fltrp-seven-lower-distinct-food-reflection", "根据英文反思表辨认食物承载的记忆和文化交流", "26-18", "1", "哪条体现饮食文化交流？/回忆/分享", "This pie ~reminds me of home~.", "I ~taught a friend~ to make it.", "I shared a recipe with a friend.", "Every friend grew up eating it.", "教朋友做食物是交流经历，想起家乡是个人记忆。"],
    ["english.fltrp-seven-upper-distinct-dinner-intent", "从英文节日叙述里分清平日做饭的人和本次请客的人", "26-19", "1", "这一次由谁做饭？/平日/这次", "Dad ~usually~ cooks.", "~This time~ my aunt cooked for us.", "My aunt cooked this time.", "My aunt always cooks.", "平时和本次有时间边界，不能用一次经历改写惯例。"],
    ["english.fltrp-seven-upper-distinct-festival-map", "将英语节日介绍按伙伴、活动、食物和心情分类", "26-20", "0", "把具体食物放进节庆笔记/餐桌/心情", "We shared ~noodles~ with Jo.", "I felt ~excited~ at the show.", "Jo and I shared noodles.", "Excited is a dish.", "食物对应 noodles。Jo 是伙伴，excited 是感受。"],
    ["english.use-craft-description-with-symbolic-meaning-and-its-source", "介绍民间工艺图案时保留它的寓意、使用场合及来源", "26-21", "0", "图案使用场合的来源/艺人/商店", "The maker uses it ~at weddings~.", "A shop calls it ~a flower~.", "The maker uses it at weddings.", "Every flower means a wedding.", "限定提出说明的艺人和使用场合，不扩展到全部花纹。"],
    ["english.yilin-seven-lower-distinct-pattern-message", "从英文剪纸小故事辨认图案承载的祝愿", "26-22", "1", "剪纸寄托了什么？/所见/讲述", "The paper shows ~two birds~.", "Nan says, “I wish you ~joy~.”", "Nan hopes for joy.", "The birds guarantee joy.", "希望由讲述者说出，图案本身不保证结果。"],
    ["english.yilin-seven-upper-distinct-festival-reason", "读懂英文节日访谈中行为背后的愿望", "26-23", "0", "哪项说明节日行为背后的愿望？/访谈/画面", "“We do this ~to wish for peace~.”", "People ~carry lamps~.", "They hope for peace.", "The lamps always bring peace.", "to wish for 引出愿望，画面只给出动作。"],
    ["english.yilin-seven-upper-distinct-local-cuisine", "给英文地方饮食介绍选有地域和特色依据的材料", "26-24", "1", "地方食物的具体特色/店名/厨师", "This shop is called ~Blue Lake~.", "“~Here~ we steam buns in leaves.”", "Here buns are steamed in leaves.", "All buns come from Blue Lake.", "地名式店名无法说明食物发源地，做法来自厨师说明。"],
    ["english.build-an-english-festival-encyclopaedia-entry-from-sourced-fields", "按来源把英语节庆资料编成百科条目", "26-25", "0", "百科条目 · 活动时间/通知/回忆", "~This year's event~ starts at six.", "I went ~after dinner last year~.", "This year's start is six.", "It always begins after dinner.", "引用当年通知并标明年份范围。"],
    ["english.culture-comparison-scope-and-respectful-clarification", "比较当地英语礼仪材料时保留场合并用问题核实", "26-26", "1", "核实拜访礼仪还要问什么？/主人/访客", "“At dinner, ~wait for me~.”", "“~Does that apply at lunch~?”", "Ask if lunch follows the same rule.", "All meals follow the same rule.", "访客把未说明的午餐场合单独提问，不能当成已有答案。"],
    ["english.explain-a-seasonal-practice-from-local-observations", "用英语说明节气实践及具体地点的观察依据", "26-27", "0", "为节气日记写当地观察/观察/日历", "~Here~ the first shoots appeared.", "The calendar ~names a solar term~.", "Shoots appeared at this site.", "Every field changes on this date.", "历法信息和当地观察需要分开，日记只写所见。"],
    ["english.fltrp-eight-lower-distinct-season-view", "沿英语节气文章的视角分清个人回忆与群体现象", "26-28", "1", "从节气文章选个人回忆/概述/回忆", "~Some growers~ check their fields.", "“~I remember~ helping Grandpa.”", "The writer helped Grandpa.", "The whole town helped Grandpa.", "第一人称提示叙述者的个人经历。"],
    ["english.kepu8-lower-describe-a-craft-and-its-continuation", "结合英语文化单元主题区分展示传统与传承做法", "26-29", "1", "哪一项体现传授技艺？/展览/课堂", "The museum ~shows~ baskets.", "A maker ~teaches weaving~ to us.", "We learn to weave from a maker.", "A display proves we can weave.", "展示成品和教人制作涉及不同活动。"],
    ["english.kepu8-lower-distinguish-food-preference-from-shared-custom", "用英语讨论聚餐时区分个人口味和共同习俗", "26-30", "0", "只写说话人的口味/自述/聚餐", "“~I prefer~ mild food.”", "Our group ~shares dishes~.", "I like mild food better.", "The group dislikes spicy food.", "个人口味和共用菜肴的方式分开描述。"],
    ["english.ljpep-eight-upper-distinct-greeting-scope", "用英语把问候习惯限定在说话人描述的场合", "26-31", "0", "哪种问候限于这场活动？/开幕式/日常", "“We wave ~at this opening~.”", "“We chat ~at home~.”", "They wave at this event.", "They always wave everywhere.", "at this opening 指定场合，不能去掉。"],
    ["english.ljpep-eight-upper-distinct-symbol-context", "在英语文化表格里按场合判断同一符号传达的意思", "26-32", "1", "同一符号在场馆里的意思/明信片/场馆", "The star marks ~a memory~.", "A star ~here~ marks a meeting spot.", "Here a star marks where to meet.", "Stars only mean memories.", "场合变了，必须重读本图的图例和用途。"],
    ["english.pep-eight-lower-distinct-greeting-specific", "把英文问候习惯限定在对话中的具体人物和场合", "26-33", "1", "问候发生在哪个具体场景？/计划/记录", "They ~may~ meet next month.", "Jo ~waved at Ben on the bus~.", "Jo waved to Ben on the bus.", "Everyone greets this way.", "保留动作双方和公交车这个地点。"],
    ["english.pep-eight-lower-distinct-symbol-scope", "从英文文化比较表区分谐音解释与实际使用习惯", "26-34", "0", "哪条解释了发音联想？/说法/实际使用", "The words ~sound alike~ to him.", "He ~uses this sign~ at home.", "He hears a similar sound.", "Everyone uses the sign daily.", "谐音解释讲读音，实际使用记录讲具体行为。"],
    ["english.renai8l-place-a-cultural-poster-fact-by-what-it-describes-and-check-category", "给英语文化海报归类历史来处、可见特点和文化用途", "26-35", "1", "文化海报 · 可见特征/来历/外观", "This bowl was ~made locally~.", "There are ~blue lines~ on it.", "The bowl has blue lines.", "Blue proves the bowl's origin.", "本地制作来自文字说明，蓝色线条属于所见。"],
    ["english.sflep-eight-upper-report-a-belief-without-predicting-an-outcome", "读英语民俗介绍时把人们相信的寓意与实际结果分开", "26-36", "0", "哪一栏写人们相信的寓意？/访谈/结果", "“We ~believe~ it brings luck.”", "~No outcome~ was recorded.", "They believe it brings luck.", "Good luck was proven.", "保留 believe 表明这是人们的看法。"],
    ["english.she54-eight-upper-distinct-customs-in-common", "用英语分别概括两种民俗的共同参与方式和独有活动", "26-37", "1", "两场活动各自有什么特色？/共同点/差异", "Families ~join both~ events.", "One has ~boats~, the other ~kites~.", "Boats and kites distinguish them.", "Both events feature boats.", "共同参与方式不能替代每场独有项目。"],
    ["english.yilin-eight-lower-practice-theme-year", "读英语环境日介绍时区别固定日期与年度主题", "26-38", "1", "环境日项目 · 本年主题/日期/主题", "~June 5~ is on the class card.", "~This year~ our theme is water.", "Water is this class's theme now.", "Water is always the only theme.", "按题中班级方案标明年份，不把项目主题写成固定内容。"],
    ["english.yilin-eight-upper-distinct-school-routine", "从英语校园博客辨认课程安排、传统做法和所学技能", "26-39", "0", "校园博客 · 学会的技能/作品/课表", "I ~learnt to fold~ a paper fan.", "Our class was ~on Wednesday~.", "I can now fold a fan.", "I learnt the date of every festival.", "课程时间和学到的手艺来自两条记录。"],
    ["english.cultural-term-gloss-fit-reader-and-known-detail", "为不熟悉相关文化的读者用英语解释特定节庆名称或习俗", "26-40", "1", "怎样向新读者解释灯谜活动？/名称/做法", "The sign says ~Lantern Riddles~.", "We ~solve puzzles~ on lanterns.", "People solve puzzles on lanterns.", "Lantern Riddles is a place.", "只给专名可能不够，用具体动作补充解释。"],
    ["english.fltrp-wusi-nine-distinct-festival-effect", "从英语节庆文章中分开游客参与的活动和本地经营影响", "26-41", "1", "当地经营受到什么影响？/游客/店主", "Visitors ~watched a fair~.", "A shop reported ~more sales~.", "One shop reported higher sales.", "Every local shop earned more.", "个人观赏经历与一家店铺报告的经营变化不能互换。"],
    ["english.limit-a-travel-writers-cultural-claim-to-its-local-source", "用地点和人物限定英语旅行写作中的文化概括", "26-42", "0", "按地点和人群限定游记/现场/推想", "~Two hosts here~ offered tea.", "I ~wonder~ what others do.", "Two hosts here offered tea.", "All hosts always offer tea.", "记录只覆盖此地遇到的两位主人。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-custom", "区分英文民俗介绍中可见的习惯和寄托的愿望", "26-43", "1", "哪项是寄托的愿望？/可见/愿望", "She ~ties a red thread~.", "She ~hopes for peace~.", "She hopes for peace.", "The thread ensures peace.", "hope 表达期待。可见动作本身不能保证结果。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-kite-memory", "区分英文节庆访谈文字稿中的常规时间与个人经历", "26-44", "0", "节庆活动通常什么时候办？/常规/去年", "“We ~usually~ meet in spring.”", "“~Last year~ I came in May.”", "They usually meet in spring.", "They always meet in May.", "个人某次到访时间不能替代通常的活动时段。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-season-chart", "用英语按季节整理节气、农事与习俗", "26-45", "1", "节气记录 · 秋季农事/春天/秋天", "Here we ~sow in spring~.", "Here we ~harvest in autumn~.", "Here crops are gathered in autumn.", "All crops are sown in autumn.", "按季节归位，保留题图的当地条件。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-traditions", "把英语节庆文字稿里的地点、做法和纪念对象配对", "26-46", "0", "把地点和纪念对象配对/河畔/广场", "~By the river~ we honour our poet.", "In the square we ~thank teachers~.", "They honour a poet by the river.", "They honour the poet in the square.", "地点与对象从同一条叙述提取，避免串到另一场活动。"],
    ["english.shanghai-wusi-nine-upper-distinct-events", "按英文民俗短文比较举办时间和活动对象", "26-47", "1", "秋季活动面向谁？/春季/秋季", "The spring fair is ~for children~.", "Autumn walks are ~for families~.", "Families can join the autumn walk.", "The spring fair is for all adults.", "先对照时段和活动名称，再读 for 引出的对象。"],
    ["english.shanghai-wusi-nine-upper-distinct-exchange", "在英文节日交流中分清提问者和两地做法", "26-48", "1", "谁在说第二地的做法？/甲地访客/乙地主人", "“Do you make cakes ~here~?”", "“~In our town~ we make soup.”", "The host describes local soup.", "The visitor confirms local cakes.", "访客询问不算确认，介绍本地做法的是回答问题的主人。"]
  ].forEach(install);
  [
    ["english.yilin-5u-weekend-subject", "换了说话人以后追踪周末活动的主语", "27-0", "1", "周日跑步的人/Jo/Lee", "I ~read~ on Sundays.", "I ~run~ on Sundays.", "Lee runs on Sundays.", "Jo runs on Sundays.", "两句都有 I，第二句的 I 随发话人换成 Lee。"],
    ["english.track-speaker-and-addressee-in-a-greeting", "用英文问候里的称呼辨认说话人与接话人", "27-1", "0", "谁先向谁打招呼？/May/Tom", "Hello, ~Tom~!", "Hi, ~May~!", "May greets Tom first.", "Tom greets May first.", "第一句的人名是被叫到的人，发话人是 May。"],
    ["english.bj-three-lower-keep-a-picnic-order-for-an-absent-friend", "给野餐盒贴英文名签时分清说话人和代选的同伴", "27-2", "1", "午餐盒的接收者/Jo/Kim", "This box is ~mine~.", "I chose ~that one for Bo~.", "Kim picked that box for Bo.", "Bo chose the box for Kim.", "for 标记接收人，I 指负责代选的 Kim。"],
    ["english.starting-line-g2l-keep-two-different-ending-replies-with-their-speakers", "用对话气泡分清谁迟到、谁说自己赢了", "27-3", "0", "谁声称自己赢了？/Ava/Bo", "~I won~ the race!", "Sorry, ~I'm late~.", "Ava says she won.", "Bo says he won.", "两件事各有说话人。把自述写成“某人说”可保留来源。"],
    ["english.fj6b-tell-p21", "区分歌谣里谁在说话", "27-4", "1", "哪位在自述？/Host/Kay", "Tell me ~your~ name.", "~I'm Kay~. I like the rain.", "Kay talks about herself.", "The host says “I'm Kay”.", "问话里的 your 指对方，回答中的 I 是 Kay。"],
    ["english.sh8-body-sort-a-gesture-its-intended-message-and-a-listeners-response", "用英语导图区分动作、说话人用意和听众反应", "27-5", "0", "提醒者希望对方做什么？/Pat/Jo", "~Please stop~ at the sign.", "OK, I'm ~stopping~ now.", "Pat asks Jo to stop.", "Jo orders Pat to stop.", "请求与执行处在前后两个话轮。"],
    ["english.sh9-better-me-recover-the-actor-and-writer-of-a-reported-problem", "按不同发帖人的视角核对谁做了事、谁在求助", "27-6", "1", "谁还在求助？/Bo/Kai", "I've ~fixed~ my bike.", "~Can anyone help~ with mine?", "Kai asks for help.", "Bo asks for help.", "署名区分已经完成的人和发出求助的人。"],
    ["english.keep-names-with-speakers-in-a-first-meeting", "按说话顺序给初次见面的同学配姓名", "27-7", "0", "第一次发言中的姓名/Leo/Amy", "~I'm Leo~. What's your name?", "~Amy~. Nice to meet you.", "Leo speaks first.", "Amy speaks first.", "I'm 是自报姓名。下一轮的单词回答才是 Amy。"],
    ["english.beijing-four-lower-track-we-on-opposite-ends-of-a-phone-call", "在家庭英语电话里辨清两端各自说的 we", "27-8", "1", "电话另一端的 we/Sue/Jay", "Mum and I are ~at home~.", "Dad and I are ~at the station~.", "Jay and Dad are at the station.", "Sue and Mum are at the station.", "第二端的 I 指 Jay，与 Dad 一起构成这一端的 we。"],
    ["english.jieli4-food-infer-what-here-you-are-passes-from-the-speaker-and-previous-turn", "根据上一句和发话人理解同一句交接语递的是什么", "27-9", "0", "谁在交接地图？/Lee/Ana", "Your ~map~? Here you are.", "Your ~pen~? Here you are.", "Lee hands over a map.", "Ana hands over a map.", "相同交接语前的物品名决定递出的对象。"],
    ["english.pep4-family-record-two-peoples-different-views-about-one-rule", "按说话人记录对同一条家庭规则的不同看法", "27-10", "1", "谁觉得家规太早？/Dad/Ben", "Nine is ~a good bedtime~.", "It's ~too early~ for me.", "Ben thinks nine is too early.", "Dad wants a later bedtime.", "评价词 too early 由第二位说话人给出。"],
    ["english.jieli5a-festival-tell-a-greeting-turn-apart-from-a-question-and-its-answer", "在节日对话里分清问候与问活动的相邻话轮", "27-11", "1", "谁在问节日活动？/Fay/Bo", "~Happy New Year~!", "Thanks. ~What will you do~?", "Bo asks about plans.", "Fay asks about plans.", "问候在第一轮。第二轮从回应转向问活动。"],
    ["english.jieli5b-hobby-distinguish-a-request-to-join-from-a-request-to-help", "从 Can 的说话轮次区分请求一起做和请人帮助", "27-12", "0", "谁想一起参加？/Jo/Mia", "Can ~I join you~?", "Can ~you help me~ first?", "Jo wants to join Mia.", "Mia wants to join Jo.", "can 后的 I 和 you 指向不同的行动者。"],
    ["english.jieli5b-plans-separate-an-after-school-plan-from-an-after-dinner-plan", "按发话人和时段分别登记放学及晚饭后的计划", "27-13", "1", "晚饭后的安排/Ben/Ann", "I play ~after school~.", "I draw ~after dinner~.", "Ann draws after dinner.", "Ben draws after dinner.", "换一轮时人名和时间都要跟过去。"],
    ["english.jieli5b-school-keep-your-school-tied-to-the-person-being-interviewed", "访谈换对象后重新定位 your school", "27-14", "1", "现在问谁的学校？/Host/Li", "Thanks, May. ~Li~, your turn.", "~My school~ has a garden.", "Li's school has a garden.", "May's school has a garden.", "点名后回答者换成 Li，my school 也随之改变。"],
    ["english.jieli5b-season-keep-the-reason-with-the-speaker-who-gave-it", "把季节活动理由保留在原说话人名下", "27-15", "0", "春天的偏好理由/Tom/Jan", "I like spring ~for the flowers~.", "I like winter ~for the snow~.", "Tom likes spring for its flowers.", "Jan likes spring for its flowers.", "把季节和 for 后的理由一起放回原发言人名下。"],
    ["english.jieli5b-story-reconstruct-who-asked-whom-to-act-in-a-written-dialogue", "从故事引号找出提出请求和收到请求的角色", "27-16", "0", "谁请谁开门？/Jo/Max", "~Max~, can you open the door?", "~Sure~, Jo.", "Jo asks Max to open it.", "Max asks Jo to open it.", "第一句呼唤接收请求的人，下一轮由 Max 答应。"],
    ["english.jieli5b-weekend-keep-the-day-when-a-follow-up-changes-the-speaker", "接力访谈换发话人时保住前问所指的那一天", "27-17", "1", "星期二参加活动的人/Host/Lee", "Bo came ~on Tuesday~. And you?", "I came ~that day too~.", "Lee came on Tuesday too.", "Lee came on Wednesday.", "that day 与 too 保持前一问的星期二，人物已换。"],
    ["english.pep-five-upper-original-reminder-listener", "听称呼判断提醒说给谁", "27-18", "0", "提醒说给谁听？/Mia/Tim", "~Tim~, don't forget your bag.", "Thanks, ~Mia~.", "Mia reminds Tim.", "Tim reminds Mia.", "祈使句开头的称呼指接收提醒的人。"],
    ["english.pep-five-upper-original-turn-taking-jobs", "按对话轮次找出最后接下任务的人", "27-19", "1", "最后谁接手值日？/Kai/May", "Can you take ~my turn~?", "Yes, ~I'll do it~.", "May accepts the job.", "Kai offers to take May's turn.", "I'll do it 表明后一位发言者接受任务。"],
    ["english.yilin-5l-voice-labels", "按对白区分提问者和自述者", "27-20", "0", "谁提问？/Kim/Fay", "~Where~ did you grow up?", "I grew up ~in Bath~.", "Kim asks the question.", "Fay asks the question.", "问号与 where 标出提问者，第一人称经历来自答话人。"],
    ["english.attribute-an-online-review-to-its-writer-and-separate-it-from-the-page-rating", "在英文评论页分清页面总评分与署名者各自的经历", "27-21", "1", "哪一条是署名个人经历？/Page/Jo", "~Overall~ rating · four stars", "~I waited~ half an hour.", "Jo waited thirty minutes.", "Jo rated it four stars.", "页面总评分汇总多人信息，不能写成 Jo 的个人打分。"],
    ["english.jieli6b-serve-p35", "在分角色购物中判断下一句由谁说", "27-22", "0", "谁应该接着报价？/Buyer/Seller", "~How much~ is this cap?", "Let me check the tag.", "The seller should give the price.", "The buyer should offer a receipt.", "顾客发出问价，接着应由售货员提供价格。"],
    ["english.attribute-a-vlog-line-to-a-speaker-using-place-and-activity-clues", "从英文旅行视频文字稿的地点与活动推断一句话是谁说的", "27-23", "1", "谁在湖边？/Jo/Li", "I am drawing ~in town~.", "I am taking photos ~by the lake~.", "Li is photographing the lake area.", "Jo is taking photos by the lake.", "地点和活动都要在同一条解说里找到。"],
    ["english.compare-a-health-practice-by-description-and-speaker", "按做法和发言者说明太极拳等健康活动", "27-24", "1", "谁描述太极拳活动？/Ana/Jim", "We walk in the morning.", "I ~practise tai chi~ in the park.", "Jim practises tai chi.", "Ana practises tai chi.", "按实际说出的活动登记，不能只凭地点相似。"],
    ["english.fltrp-wusi-seven-lower-distinct-final-voice", "从英文故事收尾区分叙述者的话、同伴发言和读后提问", "27-25", "0", "哪句是叙述？/Story/Jo", "Jo ~closed the window~.", "“~I wonder~ what happens next.”", "The narrator reports an action.", "Jo reports a future event.", "叙述者给出动作。引号内是 Jo 的疑问。"],
    ["english.separate-music-reactions-from-listening-contexts", "把两位听众的音乐感受与使用场景对应起来", "27-26", "0", "谁说自己阅读时听音乐？/Ana/Bo", "I listen ~while I read~.", "I listen ~on my walks~.", "Ana listens when reading.", "Bo listens when reading.", "两位都用 I，while 后的场景决定记录归属。"],
    ["english.sflep-seven-upper-identify-a-speaker-from-school-life-clues", "从英语校园谈话里的职责和经历判断说话人身份", "27-27", "1", "哪位是在校教师？/Lin/Wu", "I ~hand in~ my homework.", "I ~teach~ this class.", "Wu teaches the class.", "Lin teaches the class.", "在这段谈话中，授课动作直接说明职责。"],
    ["english.she54-seven-lower-distinct-advice-by-speaker", "把英文报道中的护树建议和具体做法归到同一位受访者名下", "27-28", "1", "谁建议给树立保护标志？/Kai/Lan", "I ~looked at the roots~.", "We ~should add a sign~ here.", "Lan suggests a sign.", "Kai suggests a sign.", "should 提议来自 Lan，观察树根是另一人的行动。"],
    ["english.she54-seven-lower-distinct-courtroom-clues", "读英文庭审对白区分自报姓名和旁人提供的线索", "27-29", "0", "谁自报姓名？/Rae/Kim", "~My name is Rae~.", "I ~saw Rae~ near the gate.", "Rae gives her own name.", "Kim introduces herself as Rae.", "第一句自报姓名。第二句只说见过谁。"],
    ["english.fltrp-eight-lower-distinct-family-promise", "从英语家庭对话中分辨他人期待与本人承诺", "27-30", "1", "谁作出了自己的承诺？/Dad/Leo", "I ~hope~ you'll read more.", "I ~will read~ every night.", "Leo makes the promise.", "Dad promises to read nightly.", "希望别人读书与承诺自己读书分属不同发言。"],
    ["english.fltrp-eight-lower-distinct-team-conflict", "从英语求助邮件中区分成员诉求和带队人的难处", "27-31", "0", "组员的诉求/Bo/Lead", "Can we ~start later~?", "The hall is ~booked until noon~.", "Bo asks for a later start.", "The leader requests a new hall.", "提问表达诉求，答话指出场地条件。"],
    ["english.fltrp-wusi-eight-upper-distinct-blogger-reply", "在英文智能家居网帖中追踪楼主与评论者的不同设备", "27-32", "1", "评论者在用哪种设备？/Post/Reply", "My ~lamp~ turns off at dawn.", "My ~clock~ wakes me at six.", "The reply describes a clock.", "The reply describes a lamp.", "两条帖子各自使用 my，先看它属于主帖还是评论。"],
    ["english.kepu8-lower-attribute-reported-experiences-to-speakers", "用英文听记表把个人体验归还给相应讲述者", "27-33", "0", "谁经历了下雨？/Eli/Kim", "~I got wet~ in the rain.", "I ~stayed inside~.", "Eli got wet.", "Kim got wet.", "每位讲述者只报告自己的经历。"],
    ["english.kepu8-lower-compare-reasons-for-a-shared-favourite", "比较英语对话里喜欢同一人物的不同理由", "27-34", "1", "谁因为勇气喜欢主角？/May/Tom", "I like her ~kindness~.", "I like her ~courage~.", "Tom admires her courage.", "May admires her courage.", "人物相同但理由不同，courage 属于 Tom。"],
    ["english.ljpep-eight-upper-distinct-interview-source", "将英语连续采访中的见闻分配给正确受访者", "27-35", "0", "第一位受访者看到什么？/Lee/Ana", "I saw ~a bridge~.", "I saw ~a tower~.", "Lee saw a bridge.", "Lee saw a tower.", "采访对象切换后，后一个 I 不再是 Lee。"],
    ["english.match-each-career-speaker-with-their-job-and-preparation-actions", "按说话人核对职业愿望与明确提出的准备行动", "27-36", "1", "已经提出哪项准备行动？/Tom/Jan", "I ~hope to be~ an artist.", "I'll ~take a drawing class~.", "Jan plans a drawing class.", "Tom already took the class.", "希望从事某职业和具体的准备计划分列记录。"],
    ["english.pep-eight-lower-distinct-benefit-direction", "在英语志愿服务交流中辨认双方分别获得的收获", "27-37", "0", "志愿者从哪里得到收获？/Jo/Guest", "I ~learnt to explain~ things.", "Your tour ~helped me find art~.", "Jo improved at explaining.", "The guest learnt to guide Jo.", "前一位说自己的讲解收获，后一位说得到帮助。"],
    ["english.pep8-keep-the-reported-reason-with-its-speaker", "将英语自述的情况和原因填回同一人名下", "27-38", "1", "谁因早班车而早起？/May/Lee", "I get up early ~to run~.", "I rise early ~to catch the bus~.", "Lee gets up early for the bus.", "May gets up early for the bus.", "行为相似时用原因区分，保留发言者名字。"],
    ["english.sflep-eight-lower-separate-a-makers-own-reason-from-a-visitors-judgement", "在英文匠人小传中分清本人说的动机和旁人给的评价", "27-39", "0", "匠人本人说的动机/Mei/Guest", "I weave ~to remember home~.", "Her work is ~beautiful~.", "Mei weaves to remember home.", "Mei says she is the best.", "to remember 引出本人动机，beautiful 是旁人评价。"],
    ["english.bnu-nine-upper-follow-a-poems-switch-from-they-to-i", "根据英语诗歌中 they 转向 I 的位置辨认说话人对财富的态度", "27-40", "1", "哪种是第一人称的财富观？/Others/Writer", "They count ~coins~.", "I value ~time with friends~.", "The writer values friendship.", "The writer only counts coins.", "主语从 they 转为 I，第二条才表达作者自己的看法。"],
    ["english.fl54-nine-track-a-reply-across-the-greeting-and-signature", "用英文邮件的称呼与落款核对谁向谁求助", "27-41", "1", "谁写信向谁求助？/开头/落款", "~Dear Pat~, could you help me?", "Best wishes, ~Kim~", "Kim asks Pat for help.", "Pat asks Kim for help.", "称呼点明接收人，落款把正文中的 me 定位到 Kim。"],
    ["english.fltrp-nine-upper-distinct-work-view", "在英文作品介绍中分开作者对青年的看法和读者个人评价", "27-42", "0", "原作者的观点/Writer/Reader", "I ~trust young people~.", "I ~liked the ending~.", "The writer trusts young people.", "The reader wrote the ending.", "原作者对青年的观点和读者对作品的评价分开记。"],
    ["english.fltrp-wusi-nine-distinct-inspiration", "读英文成就帖时分清被介绍者和受启发的留言者", "27-43", "1", "谁从事迹受到启发？/Post/Lee", "Bo ~built a model~.", "That ~inspired me~ to try too.", "Lee was inspired by Bo.", "Lee built Bo's model.", "评论负责表达感受，me 指留言者。"],
    ["english.pep-nine-upper-distinct-survey-reasons", "从英文家庭调查文字稿给不同受访者配上理由", "27-44", "0", "哪位因距离近而步行？/Mia/Rob", "I walk ~because it's near~.", "I walk ~to enjoy the view~.", "Mia lives close by.", "Rob says it is close by.", "同样选择步行，第一位给出距离原因。"],
    ["english.sh9-better-me-file-a-callers-observation-apart-from-a-presenters-suggestion", "用模拟电台文本分别登记来电者见闻和主持人建议", "27-45", "1", "电台上谁在提出建议？/Caller/Host", "I ~saw~ a queue at the hall.", "You ~could check~ the timetable.", "The host suggests a check.", "The caller gives advice.", "来电者描述见闻，主持人用 could 提议。"]
  ].forEach(install);
  [
    ["english.she54-six-lower-distinct-distinctive-note", "从英文自我介绍中记下有例子支持的特长", "28-0", "1", "介绍一项特长/plant", "I ~like~ flowers.", "I ~grew twelve plants~ from seeds.", "I can grow plants.", "I can design every garden.", "用已做过的种植经历支持特长，表达范围不能超出例子。"],
    ["english.club-application-support-a-claim-with-specific-experience", "写简短英文入社介绍时用一项经历支持自己的能力", "28-1", "0", "申请加入绘画社/book", "I ~drew our class poster~.", "I want a new bag.", "I can help draw posters.", "I have never drawn before.", "选曾经完成的海报，说明入社后能做的事。"],
    ["english.add-a-first-day-detail-to-a-school-introduction", "给英文新生介绍补上入学第一天的具体经历", "28-2", "1", "开学第一天的经历/people", "My school is big.", "~On day one~ I met Jo at the gate.", "I met Jo on my first day.", "I met Jo every day.", "具体事件需要给出当日的动作，校园大小只说明背景。"],
    ["english.give-a-dated-festival-introduction", "介绍具体年份的中秋月份和团圆活动", "28-3", "0", "日记里的中秋月份和活动/night", "~This September~ we met for dinner.", "I like the moon.", "We met in September that year.", "It is always in September.", "这是一年的家庭记录，不能推出每年的公历月份都一样。"],
    ["english.fltrp-eight-upper-distinct-rule-purpose", "用英语讲守规则经历时说明目的与实际收获", "28-4", "0", "守规则的目的与收获/people", "We ~took turns~. Everyone spoke.", "Our chairs were blue.", "Taking turns gave us a voice.", "The chairs made us listen.", "轮流说话给每个人发言机会，椅子颜色不说明作用。"],
    ["english.pep-four-upper-original-booklet-view", "在朋友小书里从介绍个人切换到讲两人的共同活动", "28-5", "1", "从个人转到共同活动/sport", "~I~ love basketball.", "~We~ played together yesterday.", "We played together.", "I played on my own.", "写两人经历时主语变成 we，together 强调共同参与。"],
    ["english.locate-school-activities-on-a-map", "从英文校园介绍找到活动场所", "28-6", "1", "校园分享 · 活动场所/book", "There are two floors.", "We ~read in the library~.", "We read in the library.", "We read on the roof.", "用动作和场所一起定位，楼层数量不等于活动地点。"],
    ["english.retell-a-hobby-with-the-right-person", "从本人说爱好换成同伴介绍爱好", "28-7", "0", "向他人介绍同伴的爱好/people", "Jo says, “~I like chess~.”", "I like drawing.", "Jo likes chess.", "Jo likes drawing.", "把 Jo 原话里的 I 换成 Jo，动词也要改成 likes。"],
    ["english.jieli5a-rev-use-a-self-introduction-map-to-fill-fields-without-switching-them", "用自我介绍思维图归类水果、科目和周末活动", "28-8", "1", "思维图 · 周末做什么？/road", "I like pears and maths.", "I ~ride my bike on Saturdays~.", "On Saturdays I ride.", "Maths is a weekend trip.", "水果和学科不填在周末活动分支里。"],
    ["english.jieli5a-subject-share-a-study-tour-with-both-place-and-observed-action", "从研学记录挑地点和可核动作作口头分享", "28-9", "0", "研学地点和动作/museum", "We ~sketched a bowl at the museum~.", "Lunch was good.", "We drew a bowl at the museum.", "We made the bowl there.", "sketch 是画下展品，不等于亲手制作了展品。"],
    ["english.pep-five-upper-original-respect-nature", "用一次具体行动说明怎样爱护自然", "28-10", "1", "我怎样爱护自然？/plant", "The park looks nice.", "I ~picked up my litter~.", "I took my waste away.", "I cleaned the whole park.", "一次具体行动可以支持个人反思，不扩大做过的范围。"],
    ["english.recount-a-volunteer-experience-and-personal-learning", "用英语报告一次志愿活动和个人收获", "28-11", "1", "志愿服务中的收获/book", "Our club is near the hall.", "I ~read to children~ and learnt patience.", "Reading to them taught me patience.", "I built the hall.", "行动和个人收获在同一条记录中，地点不提供这项证据。"],
    ["english.fj6b-letter-p61", "把个人回忆写进班级纪念册", "28-12", "0", "班级纪念册 · 回忆/people", "We ~painted a mural last spring~.", "I want to go abroad.", "We made a mural together.", "We will paint next year.", "纪念册选已经发生的共同活动，时间保留过去。"],
    ["english.fltrp-wusi-six-upper-distinct-place-hope", "用英文人物陈述说明一处非典型学习场所带来的机会", "28-13", "0", "课堂之外的学习/meal", "I ~learnt fractions in the kitchen~.", "My class starts at eight.", "The kitchen was a place to learn.", "I learnt nothing outside class.", "厨房的学习经历说明日常场所也能带来机会。"],
    ["english.jieli6b-letter-p52", "从告别信中识别师生共同经历", "28-14", "1", "告别信 · 师生共同经历/people", "I often read alone.", "You ~helped us plant the first tree~.", "We planted a tree with you.", "I planted all the trees alone.", "you 和 us 出现在同一事件里，可以写进师生回忆。"],
    ["english.jieli6b-trip-p40", "从旅行邮件判断作者已去过的景点", "28-15", "0", "旅行邮件 · 到过哪里？/map", "I ~visited the fort~ yesterday.", "I ~hope to see~ the harbour.", "I went to the fort.", "I went to the harbour.", "visited 表示已去，hope to see 只是愿望。"],
    ["english.pep-six-upper-original-daily-choice", "用一项具体行动说明生活习惯", "28-16", "0", "一个能举例的生活习惯/clock", "I ~pack my bag every evening~.", "My bag is green.", "I pack my bag each night.", "I buy a new bag each night.", "反复的动作和频率共同说明习惯。"],
    ["english.pep-six-upper-original-impression-evidence", "找出旅行印象所依据的一件事", "28-17", "1", "旅行中为什么觉得当地人友好？/map", "The station was large.", "A stranger ~showed me the way~.", "Someone helped me find my way.", "I knew every street already.", "用陌生人指路这一件事说明个人印象。"],
    ["english.be-or-have-for-a-personal-feature", "在英语人物介绍中分别用 be 和 have 描述状态与所拥有的特征", "28-18", "0", "把状态和特征分开/people", "Jo ~is tall~ and ~has curly hair~.", "She likes reading.", "Jo is tall and has curly hair.", "Jo has tall and is curly hair.", "be 接描述状态的形容词，have 接拥有的特征。"],
    ["english.fltrp-seven-lower-distinct-travel-reflection", "给英语旅行反思补出见闻带来的新认识", "28-19", "1", "旅行带来的新认识/plant", "I own a camera.", "I ~saw rice fields~ for the first time.", "I learnt where rice grows.", "I learnt to grow every crop.", "从参观稻田到认识水稻生长地点，避免夸大掌握的技能。"],
    ["english.fltrp-seven-lower-reading-food-memory", "用具体回忆检验英语食物展示是否说清感受", "28-20", "1", "食物展 · 感受和回忆/meal", "These cakes are round.", "This cake ~reminds me of Grandma~.", "It brings back a family memory.", "It has no special meaning to me.", "形状只描写食物，第二条才连到个人回忆。"],
    ["english.fltrp-seven-upper-distinct-family-review", "用英语家庭行动实例支撑反思表中的相处经验", "28-21", "0", "家庭相处 · 合作事例/people", "We ~shared the washing-up~ after dinner.", "Our kitchen is small.", "We worked together after dinner.", "I did all the work myself.", "用分担家务说明合作，同一空间并不自动表示合作。"],
    ["english.fltrp-seven-upper-distinct-hobby-benefit", "给英文兴趣反思中的快乐、知识和友谊选出事例", "28-22", "1", "爱好带来的友谊/people", "I learnt two new words.", "I ~met a close friend at chess club~.", "Chess helped me make a friend.", "Only vocabulary improved.", "先确定友谊分支，再选择交朋友的事例。"],
    ["english.pep-seven-lower-distinct-trip-notes", "用英语旅行笔记区分做过的事、感受和收获", "28-23", "0", "旅行笔记 · 做了什么？/road", "I ~walked across a bridge~.", "I felt amazed.", "I crossed the bridge on foot.", "I flew above the bridge.", "第一条包含实际动作，第二条仅记录感受。"],
    ["english.pep7-clubs-distinguish-a-habit-form-from-a-modal-form", "在同一段英语介绍中分清习惯和能力的动词形式", "28-24", "1", "介绍能力而非习惯/sport", "I ~often~ watch tennis.", "I ~can~ play tennis.", "I can play tennis.", "I play every day.", "can 说明能力，材料只说经常观看，没给打球频率。"],
    ["english.separate-a-craft-invention-legend-from-dated-evidence", "在英语发明介绍中区分传说、馆藏年代和有证据的贡献", "28-25", "0", "展签里有记录的年份/museum", "The museum ~received it in 1950~.", "~Legend says~ a king made it.", "It entered the museum in 1950.", "It was invented in 1950.", "入藏年份有记录，与发明时间和传说中的作者分开。"],
    ["english.sflep-seven-upper-separate-a-sports-benefit-from-a-goal", "从英语运动自述筛出本人已感受到的收获", "28-26", "1", "本人已感到的运动收获/sport", "I ~hope to~ win next year.", "I ~feel more confident~ now.", "I feel more confident now.", "I won next year's race.", "用现在已能感到的收获，愿望还要留在未来。"],
    ["english.sflep-seven-upper-support-a-present-trait-with-a-past-example", "写英语朋友介绍时用现在的特点领起一次过去的事例", "28-27", "0", "用过去的事例写现在的朋友/people", "Jo ~helped me move last week~.", "Jo lives near a station.", "Jo is kind. She helped me move.", "Jo has never helped me.", "概括特点用现在时，具体上周事例用过去时。"],
    ["english.sort-animal-description-details-into-body-structure-and-ability", "把英文动物介绍中的身体构造与能力放进不同导图分支", "28-28", "1", "动物资料 · 能力分支/animal", "The duck ~has webbed feet~.", "The duck ~can swim~.", "It can swim.", "It can swim only at night.", "有蹼是身体构造，游泳才是能力。没有夜间限定。"],
    ["english.yilin-seven-lower-distinct-favourite-place", "用英语家庭活动记录拟写最喜欢的角落", "28-29", "0", "家庭最爱的角落/book", "We ~read together by the window~.", "The garden gate is red.", "By the window we read together.", "We read in the garden.", "地点和家庭共同活动在同一条里，可以用做推荐理由。"],
    ["english.yilin-seven-lower-distinct-folk-viewing", "为英文民间艺术短片选择有观看依据的分享内容", "28-30", "1", "只分享短片能看到的内容/screen", "I guess the craft is ancient.", "I ~watched a maker fold paper~.", "The maker folded paper.", "The film proved its exact age.", "镜头能支持制作动作，年代需要另找资料。"],
    ["english.yilin-seven-upper-distinct-campus-centre", "从英语梦想校园文章的分区描写中提取特色活动", "28-31", "0", "梦想校园 · 活动和区域/plant", "In my plan, we ~garden on the roof~.", "The classrooms are white.", "We could grow plants on the roof.", "We already have a rooftop farm.", "理想方案尚未实现，描述时保留 could。"],
    ["english.yilin-seven-upper-distinct-strong-subject", "在英语自我介绍里为擅长的学科选择事例", "28-32", "1", "自我介绍 · 擅长的学科/book", "My favourite colour is blue.", "I ~solved three maths puzzles~.", "I can solve some maths puzzles.", "I can solve all maths problems.", "用本人解决过的几道题支持合理范围的能力判断。"],
    ["english.fltrp-eight-lower-distinct-growth-example", "为英语成长关键词匹配具体经历", "28-33", "0", "成长关键词 · 独立/road", "I ~planned my first trip alone~.", "My town has a park.", "I planned a trip by myself.", "I relied on others for every step.", "alone 对应独立，具体行为是规划行程。"],
    ["english.fltrp-eight-upper-distinct-share-lesson", "从英语分享经历中分别提取感受和学到的道理", "28-34", "1", "分享后学到了什么？/people", "I felt pleased.", "I ~learnt to listen first~.", "I learnt to listen before speaking.", "I never need to listen.", "先区分感受和收获，learnt to 直接给出所学做法。"],
    ["english.kepu8-learner-transfer-a-reading-strategy-by-shared-obstacle", "联系个人经验时说清共同障碍和可迁移的解法", "28-35", "0", "同一困难能迁移哪种办法？/book", "A ~list helped me remember~ tasks.", "Our rooms have the same colour.", "A list might help with missed tasks.", "A list solves every problem.", "先确认障碍相同，再用 might 推荐试过的做法。"],
    ["english.pep-eight-lower-distinct-volunteer-experience-evidence", "从英文志愿对话判断哪些经历是本人做过的", "28-36", "0", "本人做过的志愿服务/people", "~I read~ stories at the club.", "~Jo carried~ the books.", "I read stories there.", "I carried the books.", "不同主语要分别登记，不能把同伴做的算给自己。"],
    ["english.sh8-imagine-write-a-spoiler-aware-story-poster-with-a-specific-reading-reason", "给英语科幻推荐海报选书情开场并以例子支持推荐", "28-37", "1", "科幻海报 · 用故事情节开场/night", "I liked this book a lot.", "Two children ~build a moon garden~.", "Imagine a garden on the moon.", "This is a gardening manual.", "用虚构情节吸引读者，推荐理由才有可以对应的内容。"],
    ["english.sh8-space-separate-a-narrators-initial-expectation-from-the-detail-that-revised-it", "从英语自述找出修正预想的具体经历", "28-38", "1", "什么经历改变了预想？/people", "I ~expected~ a silent room.", "We ~debated for an hour~ there.", "It was livelier than I expected.", "Everyone stayed silent.", "第一条写预想，第二条记录实际讨论，前后对照能看出改变。"],
    ["english.fltrp-wusi-nine-distinct-diary-legacy", "区分英文游记中的亲历困难和记录的后续价值", "28-39", "1", "旅行记录后来的用途/map", "The path was hard to follow.", "My notes ~helped the next group~.", "Others used my notes later.", "My notes caused the rough path.", "亲历的困难发生在先，记录帮助后来者是后续价值。"],
    ["english.fltrp-wusi-nine-distinct-visit-highlight", "给英文参赛游记的亮点补上亲历细节和推荐理由", "28-40", "0", "比赛游记 · 亲历亮点/sport", "I ~cheered beside the finish line~.", "I saw an advert last month.", "I was there to cheer at the finish.", "I won the race myself.", "现场加油不等于上场获胜，推荐理由可以写现场体验。"],
    ["english.sh9-family-plan-one-memorable-event-with-time-place-action-and-feeling-in-an-english-map", "按时地、所做活动和感受计划一段英语家庭回忆", "28-41", "1", "家庭回忆 · 时地和感受/meal", "Dad makes dumplings.", "~Last May~ we cooked ~at home~ happily.", "We enjoyed cooking at home in May.", "We cooked on a trip in June.", "检查时间、地点、活动、心情四项是否有据。"],
    ["english.sh9-family-use-an-anecdote-to-demonstrate-the-english-objective-about-receiving-care", "用一个具体片段回应“家人怎样表达关心”的英语目标", "28-42", "0", "家人怎样表达关心？/people", "My sister ~saved dinner for me~.", "My sister likes films.", "She kept a meal for me.", "She forgot about my dinner.", "用具体照顾行为回应主题。"],
    ["english.shanghai-wusi-nine-upper-distinct-journeys", "用英文说明一次旅行带来的具体收获", "28-43", "1", "旅行中的具体学习收获/map", "I bought a map.", "I ~learnt to read map symbols~.", "I can now use the map key.", "I became a map designer.", "拥有地图和会读图例是两件事，收获看实际学会了什么。"],
    ["english.yilin-nine-upper-distinct-profile-ending", "用具体经历收束英文人物介绍并提出启示", "28-44", "0", "人物经历留下的启示/work", "After a failed try, ~she started again~.", "She owned two pencils.", "I learnt to try again.", "I learnt to stop after failure.", "用受挫后重试这一事例支撑结尾反思。"],
    ["english.yilin-nine-upper-distinct-trigger-versus-training", "区分英文爱好故事里的兴趣起点与坚持过程", "28-45", "1", "爱好怎样坚持下来？/clock", "I ~first saw~ a race at six.", "I ~trained every Friday~ after that.", "I kept practising each week.", "I only saw the race once.", "兴趣起点用 first，持续过程看 every Friday。"]
  ].forEach(install);
  [
    ["english.jieli5a-time-compose-a-daily-routine-note-and-ask-for-the-readers-schedule", "写清自己的作息后用合适问句请读者回信", "30-0", "M", "笔友/邀请对方说自己的作息", "When do you ~get up~?", "I get up at six.", "What about you?", "What colour is it?", "回应同一个作息问题，给读者回信的机会。"],
    ["english.write-a-conditional-english-etiquette-reply-for-a-specific-host", "写针对特定主人和场合的英语礼仪回信", "30-1", "M", "主人/回复野餐邀请", "Could you bring a ~cup~ to our picnic?", "Jo · Saturday · Hill Park", "Thanks, Jo. I'll bring a cup.", "Thanks for the dinner at home.", "写出主人的名字，用野餐所需的杯子回应邀请。"],
    ["english.keep-parallel-actions-in-an-english-proposal", "用平行的英语动词结构写出可逐项执行的建议", "30-2", "O", "准备/练习/检验", "~Choose~ one short text.", "~Read~ it aloud twice.", "~Check~ the recording.", "Reading tips", "三步都用动词原形开头，先选文章再练读，最后回听。"],
    ["english.sflep-seven-lower-separate-the-meeting-point-from-the-destination-in-an-invitation", "在英文邀约中写清集合点及从那里出发的交通建议", "30-3", "O", "邀请/集合/交通", "~Join~ our walk on Sunday.", "~Meet~ at the west gate.", "~Take~ Bus 5 from there.", "Sunday walk", "there 回指刚约定的西门，集合以后才能从那里出发。"],
    ["english.write-a-thank-you-mention-a-specific-action", "写英语感谢短笺时说明对方的实际帮助", "30-4", "M", "同桌/感谢实际帮助", "Did the ~map~ help you?", "It showed a short way to school.", "Your map saved me time. Thanks!", "Thanks for the new bike!", "感谢语要说清对方提供的地图和它产生的作用。"],
    ["english.shanghai6-email-switch-visitor", "辨认往来邮件中来访者和目的地的变化", "30-5", "M", "笔友/确认下次来访方向", "I ~visited you~ in York last May.", "Next visit · I go to Sam in Bath.", "I'll visit you in Bath.", "You'll visit me in York again.", "上次对方来约克，这次写信人要去巴斯。"],
    ["english.pep-three-upper-exact-poster", "从好朋友英语海报找真正写出的行动词", "30-6", "M", "海报作者/引用行动词", "Which ~actions~ did you see?", "A good friend ~listens~ and ~shares~.", "I found listens and shares.", "I found kind and nice.", "从海报摘出两个动作，不能把自己想到的形容词当引文。"],
    ["english.beijing-four-lower-choose-a-regular-job-for-a-helper-award", "从英语小帮手问答中摘出经常做的家务写在奖卡上", "30-7", "M", "小帮手/把常做的家务写上奖卡", "What do you ~often~ do at home?", "I often ~sweep~. I cooked once.", "You often sweep the floor.", "You often cook dinner.", "once 记录一次经历，奖卡要表扬经常做的事。"],
    ["english.pep-four-upper-original-poster-lines", "给家庭海报配上职业和共同活动两行说明", "30-8", "M", "家人/补职业和共同活动", "What does Dad do? What do you do ~together~?", "Dad · nurse · we ride on Sundays", "Dad is a nurse. We ride together.", "Dad is nice. He works hard.", "用两句分别交代职业和一起做的活动。"],
    ["english.pep4-community-label-a-model-feature-as-planned-not-built", "把社区草图上的计划设施写成方案说明", "30-9", "M", "社区邻居/说明计划中的设施", "What is ~planned~ near the lake?", "Map key · dotted garden = future", "We plan a garden by the lake.", "The garden is already open.", "按图例把拟建和已经开放分开。"],
    ["english.personal-profile-information", "按对象选择个人简介中的信息", "30-10", "M", "合唱队/挑一项相关经历", "Can you tell us about your ~singing~?", "I sing in our school choir and play football.", "I sing in our school choir.", "I play football after class.", "两件事都出现在生活里，收件人关心唱歌。"],
    ["english.beijing-five-upper-check-both-parts-of-a-sports-reply", "按英文留言的两个问题检查回帖有没有答全", "30-11", "M", "同学/答复两个问题", "~When~ and ~where~ is the sale?", "Friday · gym", "On Friday in the gym.", "It's in the gym.", "逐个对照疑问词，检查是否还缺日期。"],
    ["english.pep-five-upper-original-party-note", "按筹备信中的日期给同伴写下一步提醒", "30-12", "M", "筹备组/提醒下一步", "Please ~send photos by 5 May~.", "Today · 3 May. Show · 9 May.", "Send photos by 5 May.", "Send photos on 9 May.", "提交截止日在展览日之前，提醒要保留截止时间。"],
    ["english.compare-english-menu-designs-by-reader-tasks-and-complete-information", "按读者任务评价英文菜单的内容和版式", "30-13", "M", "菜单设计者/方便按预算点餐", "Can I see the ~price~ of each dish?", "Prices on a separate, unlabelled list.", "Put each price by its dish.", "Add a bigger title.", "菜名和价格就近对应，才方便逐项查价。"],
    ["english.explain-a-marked-crossing-from-signals-and-waiting-conditions", "把道路图中的信号、等待位置和行动顺序写成英语提示", "30-14", "O", "停车线/信号/行动", "~Wait~ behind the line.", "~Watch~ for the green light.", "~Check~ both ways before crossing.", "At a crossing", "位置、信号和确认路况的顺序都要交代。"],
    ["english.make-an-english-resource-saving-plan-with-checkable-actions", "用英语写出按资源划分且能回查的节约计划", "30-15", "O", "节水/节电/复查", "~Close~ the tap after use.", "~Turn off~ unused lights.", "~Compare~ both bills monthly.", "Save at school", "先分资源列行动，再约定检查对象和时间。"],
    ["english.she54-six-lower-distinct-notice-repair", "按读者需要补齐英语活动通知的缺项", "30-16", "M", "参赛者/补上通知的集合地点", "The notice says Friday at 4. ~Where~?", "Meet · north gate · Friday at 4", "Meet at the north gate.", "Remember to come on Friday.", "时间已知，应补能让人找到队伍的地点。"],
    ["english.use-time-and-purpose-to-summarize-an-astronauts-routine", "按时间和目的从英语航天日程写短讯", "30-17", "M", "校报记者/写一条日程短讯", "What is the ~ten o'clock~ test for?", "10.00 · test camera · check focus", "At ten we test the camera's focus.", "At noon we launch the camera.", "同时保留时间、测试对象和目的，不能自行加发射信息。"],
    ["english.fltrp-seven-lower-distinct-local-audience", "根据英语写景文的叙述口吻判断适合的刊物", "30-18", "M", "学生编辑/判断适合的栏目", "Which page suits a ~personal~ account?", "I loved the way the mist touched my face.", "Try the travel diary page.", "Use the bus timetable.", "第一人称的感受适合游记，不能拿来查班次。"],
    ["english.pep-seven-upper-distinct-place-reply", "在英文回信中写清喜欢的校园地点及理由", "30-19", "M", "新同学/介绍最喜欢的校园地点", "Which place do you like ~and why~?", "Our library · quiet reading corners", "I love the library. It's quiet.", "The library is on the left.", "位置说明没有表达偏好和理由。"],
    ["english.pep7-clubs-repair-a-public-poster-with-a-usable-contact-field", "从读者角度补足英语招募海报的联系办法", "30-20", "M", "志愿者/说明怎样报名", "Your poster says join us. ~How~?", "Sign up · see Kim · Room 2", "See Kim in Room 2 to join.", "We need many new helpers.", "报名办法给出联系人和地点，方便读者行动。"],
    ["english.place-profile-align-access-activity-and-audience", "为特定读者写清英文地点介绍中的可达方式和可做活动", "30-21", "O", "地点/到达/活动", "~Visit~ Green Farm.", "~Take~ Bus 6 to the gate.", "~Try~ picking pears there.", "For new visitors", "给初访者写清目的地、可达方式和到达后能做的事。"],
    ["english.sflep-seven-upper-date-a-postcard-event-from-the-writing-day", "用英文明信片的书写日期还原昨天的经历和明天的计划", "30-22", "M", "笔友/按落款还原日期", "~Yesterday~ I swam. ~Tomorrow~ I'll sail.", "Postcard · 15 July", "I swam on 14 July. I sail on 16 July.", "I swam on 15 July. I sail on 17 July.", "明信片的书写日是计算前后日的起点。"],
    ["english.write-a-nature-protection-note-from-observed-evidence", "用现场记录和具体做法写自然保护说明", "30-23", "O", "观察/影响/行动", "We ~found~ bags by the lake.", "Birds ~may~ swallow bits.", "~Take~ your litter home.", "Keep the lake clean", "先报记录，再说可能的影响，最后给出可执行的做法。"],
    ["english.yilin-seven-lower-distinct-club-calendar", "按英文社区月历查找适龄活动并写邀请", "30-24", "M", "九岁朋友/邀请参加适龄活动", "What can we do ~at age nine~?", "Sat · art 8–10. Sun · film 12+.", "Join me for art on Saturday.", "Let's see the film on Sunday.", "同时核对年龄范围、活动和星期。"],
    ["english.book-report-separate-premise-evidence-and-reader-recommendation", "在英语读书报告中区分故事起点、阅读依据与推荐", "30-25", "O", "开篇/依据/推荐", "The tale ~opens~ at sea.", "On ~page ten~ Pat helps Jo.", "I ~recommend~ it to friends.", "A tale at sea", "开篇说起点，页码给阅读依据，推荐语表达读者判断。"],
    ["english.environmental-poster-action-and-check", "为英语校园环保海报补齐行动条件和可复查的效果指标", "30-26", "O", "场合/行动/复查", "~At lunch~ this week,", "~use~ a cup you can wash.", "~Count~ paper cups each day.", "Cut waste", "限定行动发生的时段，并记录可以比较的用量。"],
    ["english.fltrp-eight-lower-distinct-research-poster", "为英语发现海报补充研究成果的重要性", "30-27", "M", "科学展观众/补充发现的重要性", "We found a ~shorter path~. So what?", "The walk now takes ten minutes less.", "It saves walkers ten minutes.", "We found a shorter path.", "用节省的时间解释发现有什么用。"],
    ["english.fltrp-eight-lower-distinct-science-call", "根据英语征稿启事检查自然发现短文的缺项", "30-28", "M", "校刊编辑/补足发现地点", "Tell us ~where~ and what you found.", "Draft · I found a feather. Log · pond.", "I found it by the pond.", "I found a lovely feather.", "读征稿要求时逐项排查，形容词不能补地点。"],
    ["english.fltrp-wusi-eight-upper-distinct-blog-continuation", "给英语科技评论添上衔接原帖的新信息", "30-29", "M", "科技论坛作者/回应并补充测试条件", "Your post says the lamp works ~indoors~.", "We tried it outside in daylight.", "We also tested it outdoors.", "You tested the lamp indoors.", "用 also 把新试验接到已有信息之后。"],
    ["english.fltrp-wusi-eight-upper-distinct-ceremony-letter", "按照交际功能安排英文典礼邮件的回应、主体与结尾", "30-30", "O", "回应/正文/结尾", "~Thanks~ for inviting me.", "I can ~give a short talk~.", "~See you~ at the ceremony.", "Ceremony reply", "先回应邀请，再交代可承担的任务，最后结束邮件。"],
    ["english.renai8l-separate-a-quoted-food-explanation-from-the-letter-writers-observation", "从英语家乡食物信件区分转述的来由和写信人的所见", "30-31", "M", "美食专栏编辑/指出亲眼看到的部分", "Grandma ~says~ it began long ago.", "I ~watched~ them shape the cakes.", "I saw the cakes being shaped.", "I saw how the tradition began.", "听来的由来要保留来源，亲见范围只及制作过程。"],
    ["english.sh8-help-match-a-volunteer-poster-invitation-to-its-goal-task-and-sign-up-instruction", "用英语志愿海报说清服务目标、具体任务和报名方式", "30-32", "O", "目标/任务/报名", "~Help~ new pupils settle in.", "~Show~ them the library.", "~Sign up~ with Miss Yu.", "Welcome team", "目标交代为何服务，具体任务交代做什么，报名交代找谁。"],
    ["english.sh8-wildlife-relay-an-obligation-without-changing-an-optional-step-into-a-rule", "转述英语保护通知时保留义务强度和适用对象", "30-33", "M", "参观者/保留对象和义务强度", "~Visitors must~ stay on the path.", "Notice · bird reserve", "Visitors must keep to the path.", "Visitors may use the path.", "must 表示必须，改成 may 会丢失义务。"],
    ["english.volunteer-report-distinguish-direct-output-and-reported-impact", "写英语服务简报时区分直接完成量与反馈说明的影响", "30-34", "M", "志愿队/写清反馈的范围", "How many people ~said~ it helped?", "We gave out 50 maps. 8 users said thanks.", "We got thanks from eight users.", "All 50 users said it helped.", "发放量和反馈人数对应两种记录。"],
    ["english.write-a-formal-invitation-with-event-and-response-details", "写齐英语正式邀请函的事项与回执信息", "30-35", "O", "事项/时地/回执", "Please ~join~ our concert.", "~Hall A~, 3 May, 4 pm.", "Please ~reply~ by 1 May.", "Concert invitation", "回执期限应在活动之前，邀请还需写齐日期、地点和时间。"],
    ["english.yilin-eight-upper-distinct-how-to-email", "将英文制作说明改写成给朋友的有序邮件", "30-36", "O", "开头/制作/完成", "~First~, fold the paper.", "~Then~ draw a bird.", "~Finally~, colour it in.", "A card for a friend", "先后连接词和制作动作应互相吻合。"],
    ["english.adapt-a-real-event-for-reader-purpose-and-evidence", "按读者和用途改写同一英语事件并保留事实边界", "30-37", "M", "校报编辑/报道报名事实", "How many ~signed up~ for the trip?", "30 names. Attendance not recorded.", "Thirty pupils signed up.", "All thirty went on the trip.", "报名人数有记录，实际出行情况仍未知。"],
    ["english.bnu-nine-upper-caption-a-money-plan-with-one-explicit-whole", "为英语理财海报写明各栏百分比共同的总额与时间范围", "30-38", "M", "海报读者/补清百分比的基数", "What do the two ~shares~ refer to?", "May · total 80 yuan · books 25%", "Both use May's 80 yuan total.", "Both use my yearly income.", "理财海报各项份额应共用明确期间和总额。"],
    ["english.fltrp-nine-upper-distinct-history-bookpage", "按英语班级历史册的对象类型选择引入语", "30-39", "M", "班史册读者/引出一个地点", "Which ~place~ changed our class?", "The old hall became our first theatre.", "This is where we first acted.", "This is the pupil who acted first.", "地点用 where 引入，人物才用 who。"],
    ["english.fltrp-wusi-nine-distinct-entry-order", "按成就、方法和建议组织英文参赛稿", "30-40", "O", "成果/方法/建议", "We ~won~ the team cup.", "We ~trained~ in short rounds.", "~Try~ ten minutes a day.", "Our team story", "让参赛稿依次说明做到了什么、怎样练、读者可以怎样试。"],
    ["english.pep-nine-upper-distinct-sports-poster-time", "给英文赛事海报分别填写创办时间和举办周期", "30-41", "M", "赛事编辑/填周期和创办时间", "When did it ~start~? How often is it held?", "First race · 2018. Every two years.", "Since 2018, every two years.", "Twice a year since 2018.", "每两年一次和一年两次对应不同周期。"],
    ["english.shanghai-wusi-nine-upper-distinct-brochure", "按游客需要为英文旅行折页安排行动信息", "30-42", "O", "出发前/到达/游览", "~Book~ a ticket online.", "~Enter~ by the south gate.", "~Follow~ the river trail.", "River walk", "按游客实际操作的先后组织折页。"],
    ["english.yilin-nine-upper-distinct-support-before-solution", "在英语回信中先回应感受再提出可行帮助", "30-43", "O", "回应/帮助/约定", "I'm ~sorry~ you feel lost.", "I can ~walk with you~.", "Let's ~meet~ at the gate.", "A kind reply", "先接住对方的感受，再提出可实行且有具体约定的帮助。"]
  ].forEach(install);
  [
    ["english.sflep-eight-upper-use-could-not-agree-more-in-a-cultural-debate", "辨认并使用 I couldn’t agree more 表示强烈赞同的英语立场", "31-0", "1", "判断说话人对新计划的态度", "I haven't read the plan.", "I ~couldn't agree more~ with it.", "Full agreement.", "Strong disagreement.", "这里是已经赞同到不能再赞同的程度。"],
    ["english.pep5b11-cause-p17", "用季节活动补全偏好理由", "31-1", "0", "解释为什么喜欢冬天", "I can ~skate~ on the ice.", "I swim outside every summer.", "I love winter sports.", "I love the summer heat.", "滑冰对应冬季的活动。"],
    ["english.sh9-leisure-explain-different-film-preferences-using-each-viewers-own-reason", "用各观众说出的理由解释英语材料里的电影偏好", "31-2", "1", "解释 Kim 为什么爱看喜剧", "Sam loves the music in films.", "Kim says, \"Comedies ~make me laugh~.\"", "Kim enjoys the jokes.", "Kim loves the soundtrack.", "理由和人名要来自同一位观众的发言。"],
    ["english.beijing-four-lower-keep-two-groups-reasons-with-their-yes-and-no-votes", "把英语小组讨论里赞成和反对的理由配回各组", "31-3", "0", "给支持延长午休的一组配理由", "Yes. We'd have ~time to read~.", "No. We'd go home later.", "More time for books.", "An earlier trip home.", "赞成方说的是多出的阅读时间，反方担心回家晚。"],
    ["english.beijing-six-lower-read-opposing-questions-in-a-fable", "从英语寓言中带问号的两句辩论读出相反立场", "31-4", "1", "寓言中反对独自出发的一方", "Why wait for the slow turtle?", "How can I ~leave a friend behind~?", "We should wait for our friend.", "I should go alone.", "反问表达舍不得丢下朋友，含义是愿意等。"],
    ["english.yilin-seven-lower-distinct-day-out", "在英语出游对话中追问景点活动并给出理由", "31-5", "1", "追问在湖边能否观鸟", "The hill has a long path.", "I want to ~see birds~ at the lake.", "Can we watch birds there?", "How high is the hill?", "活动提问应顺着刚说出的兴趣。"],
    ["english.meal-portion-choose-enough-without-waste", "阅读供应和人数信息选择适量份数并说明理由", "31-6", "0", "按人数分配，刚好每人一份", "~Six~ friends. ~Two~ pieces per box.", "We have four empty plates.", "Three boxes, one piece each.", "Two boxes, one piece each.", "每盒两块，六人各一块共需三盒。"],
    ["english.weather-activity-reason-and-update", "根据英语天气信息调整活动并说明一条理由", "31-7", "1", "依据天气为露天画展改地点", "The hall is painted blue.", "~Rain~ is likely this afternoon.", "Let's move indoors to keep dry.", "Let's stay outside for the sun.", "预报提到可能下雨，室内可避雨。"],
    ["english.beijing-five-lower-join-two-views-of-a-city-with-their-evidence", "合读两段英语城市印象时保留每个人的看法和例子", "31-8", "0", "把交通印象还给 May", "May says, \"The ~trams~ are fast.\"", "Ali says, \"The gardens are quiet.\"", "May calls the trams fast.", "May calls the gardens quiet.", "分别记录两人举出的具体事物。"],
    ["english.jieli5b-sign-separate-a-warning-explanation-from-the-requested-action", "分别摘记警示给出的理由与行动要求", "31-9", "0", "给绕行要求找到原因", "The bridge is ~closed for repairs~.", "Use the east path.", "The bridge is being fixed.", "Everyone likes the east path.", "第一条解释原因，第二条要求行动。"],
    ["english.pep-five-upper-original-welcome-letter", "在欢迎信里给出与季节相符的理由", "31-10", "1", "欢迎信中解释春季来访的好处", "In December the lake freezes.", "In April the trees ~bloom~.", "Come in spring for the flowers.", "Come in spring for the ice.", "按来访季节选景物，花开对应本例的四月。"],
    ["english.respect-picture-evidence", "用画面中的行动说明敬重的理由", "31-11", "0", "用具体行动解释敬重队长的原因", "Jo ~helps a new player~ practise.", "Jo wears blue shoes.", "Jo supports new players.", "Jo wins every match.", "帮助新队员是可见行动，鞋色无法证明输赢。"],
    ["english.fltrp-seven-lower-distinct-travel-reason", "用英语从旅行偏好中抽取例子和理由", "31-12", "1", "解释为什么想坐火车旅行", "I packed two shirts.", "I like ~watching fields go by~.", "I enjoy the view from a train.", "The train is always cheapest.", "记录的是沿途风景的吸引力，没有比较票价。"],
    ["english.fltrp-wusi-seven-lower-distinct-speech-plan", "从英语校园发言稿中提取主张、理由和收束句", "31-13", "O", "主张/理由/收束", "We ~need~ more trees.", "They ~give~ us shade.", "~Let's~ plant one today.", "Speech for our school", "主张提出需求，树荫说明理由，最后号召行动。"],
    ["english.pep-seven-lower-distinct-such-examples", "用英语短语 such as 判断清单是否列尽所有例子", "31-14", "0", "判断清单是否已经列尽", "We grow herbs ~such as~ mint.", "We grow only mint.", "More herbs are possible.", "Mint is the only herb.", "such as 表示举例，不能据此推出只有一种。"],
    ["english.she54-seven-lower-distinct-honest-choice", "用英文选择问句讨论两种做法并给出理由", "31-15", "0", "为骑车还是步行的选择提供理由", "The walk takes ~only five minutes~.", "The bell is new.", "Let's walk. It's close.", "Let's take a plane. It's far.", "把具体步行时间和偏好连起来。"],
    ["english.she54-seven-upper-distinct-device-choice", "用设备的动作和触发条件解释个人偏好", "31-16", "1", "解释为什么喜欢这盏自动灯", "The lamp came in a brown box.", "It ~lights up when I enter~.", "I like the hands-free light.", "I must find a switch each time.", "进门是触发条件，自动亮起解释了方便之处。"],
    ["english.yilin-seven-lower-distinct-compare-homes", "对照英文家庭资料表判断共有特点是否有依据", "31-17", "1", "支持一家两人都爱骑车", "Ari rides. No record for Mo.", "Ari · ~cycling~. Mo · ~cycling~.", "Both enjoy cycling.", "Neither likes cycling.", "要给两人都找到记录，空白不能当成否定。"],
    ["english.yilin-seven-upper-distinct-clothing-colour", "在英语服装交流中对齐颜色偏好和选择理由", "31-18", "0", "解释 Ava 为什么选蓝色外套", "Ava says, \"Blue ~matches my bag~.\"", "Bo says, \"Green is bright.\"", "Ava likes the colour match.", "Ava wants a brighter green.", "颜色和理由来自同一处发言。"],
    ["english.bnu-eight-lower-reading-language-benefit", "让英文外语学习理由与具体经历相互支持", "31-19", "1", "说明为什么想多学一点英语", "We ate lunch at school.", "I wanted to ~talk to a visitor~.", "I want to chat with visitors.", "I only want a higher mark.", "从具体交流经历回到学习目的。"],
    ["english.fltrp-eight-lower-distinct-discovery-revision", "读英语自然发现时追踪旧看法和新证据", "31-20", "1", "挑出促使看法改变的新观察", "I once thought the nest was empty.", "Today I ~saw two chicks~ in it.", "The nest is in use now.", "The nest has always been empty.", "把过去推测和今天观察按时间分开。"],
    ["english.fltrp-eight-upper-distinct-debate-reason", "给英语辩论立场配上理由和实例", "31-21", "0", "为增加长椅的主张提供实例", "Five visitors ~stood for an hour~.", "There are four red signs.", "More seats could help visitors.", "All visitors hate sitting.", "站立时间为可能的需求提供线索，不能断言每个人的喜好。"],
    ["english.fltrp-eight-upper-distinct-device-rules", "写英语数字工具约定时说明适用场景和理由", "31-22", "1", "给讨论课的设备约定补充理由", "The new tablets are light.", "Alerts ~interrupt our discussion~.", "Mute alerts during group talks.", "Never study with any device.", "约定指向讨论时被打断的具体情境。"],
    ["english.fltrp-eight-upper-distinct-opinion-example", "用英语发问和追查的实例支撑好奇心观点", "31-23", "1", "用一个例子表现持续好奇", "I put the book on a shelf.", "I asked ~why~ and ~checked two books~.", "I followed up my question.", "I stopped after asking.", "提出问题以后继续查资料，才表现出追查。"],
    ["english.justify-an-english-view-about-a-job-with-a-reading-detail", "用阅读里的具体细节支持对职业的英语评价", "31-24", "0", "用细节说明导游很耐心", "She ~explained it three times~.", "She wore a green coat.", "She took time to explain.", "She refused all questions.", "反复说明是支持评价的行为细节。"],
    ["english.kepu8-lower-read-a-balanced-opinion-on-internet-use", "用英语表明网络使用立场并保留必要限制", "31-25", "0", "表明支持上网并保留条件", "Yes, ~if we set a time limit~.", "No online work at any time.", "I support it within a limit.", "I support it with no limits.", "条件部分决定支持到什么程度。"],
    ["english.pep-eight-upper-distinct-friendship-examples", "用英语论坛中的两种不同帮助解释同一个交友观点", "31-26", "1", "用两种帮助说明朋友互相支持", "Both friends wear caps.", "Jo ~listens~. Max ~shares his notes~.", "Friends help in different ways.", "Both only lend money.", "倾听和分享笔记是两种不同的帮助。"],
    ["english.pep-eight-upper-distinct-future-claim-polarity", "核对英文未来预测的肯定、否定和说话人立场", "31-27", "0", "找出反对所有车都会消失的预测", "Lee says, \"Cars ~won't all~ vanish.\"", "Mo says, \"All cars will vanish.\"", "Lee expects some cars to remain.", "Lee expects all cars to vanish.", "否定作用于全部消失这个判断，不能漏掉 all。"],
    ["english.pep-eight-upper-distinct-quiet-holiday", "用英文假期评价修正只按行程多少作出的判断", "31-28", "1", "修正行程少就一定无聊的判断", "We saw one village.", "I ~loved~ our quiet week there.", "One stop can be enjoyable.", "Few stops always mean boredom.", "一个愉快的反例就能否定一定无聊。"],
    ["english.sh8-imagine-record-agree-disagree-and-unclear-from-a-characters-own-words", "按人物原话登记赞成、反对或态度未明", "31-29", "1", "给尚未表态的人登记立场", "Mo says, \"I'm against the idea.\"", "Jo says, \"I ~need time to think~.\"", "Jo has not decided yet.", "Jo has rejected it.", "还需考虑意味着态度未明。"],
    ["english.she-eight-lower-distinct-author-challenge", "从英语时尚文章的反问和结尾读出作者对模仿的态度", "31-30", "0", "判断作者是否鼓励照搬时尚", "Why copy? ~Find your own style~.", "The jacket has two pockets.", "The writer values personal style.", "The writer wants exact copies.", "结尾给出的行动建议可以帮助判断反问的方向。"],
    ["english.she-eight-lower-distinct-detail-support", "用英语功能细节支撑对现代发明的评价", "31-31", "1", "用功能解释电子词典的便利", "Its case is silver.", "It ~reads new words aloud~.", "It helps me hear new words.", "It never needs power.", "发音功能可以支撑听读方面的评价。"],
    ["english.she-eight-lower-distinct-main-example", "区分英语议论段的核心判断和文中确实举过的例子", "31-32", "1", "找出作者实举的节能例子", "Small daily choices matter.", "~For example~, I turn off the fan.", "The writer switches off a fan.", "The writer buys solar panels.", "区分总的判断、文中例子和自己想到的例子。"],
    ["english.weigh-a-digital-choice-with-one-benefit-and-one-limit", "在初中英语讨论里综合数字工具的好处与使用限制", "31-33", "0", "同时保留工具的用处和限制", "Maps ~help~, but ~check the date~.", "My phone is blue.", "Use maps and check their dates.", "Every map is up to date.", "转折前给好处，转折后限定使用条件。"],
    ["english.yilin-eight-lower-practice-attraction-reply", "从英语景点对话中找出喜好和不参加的具体理由", "31-34", "1", "区分喜好与这次不参加的原因", "Ben likes boat rides.", "Ben ~has a class~ at that time.", "Ben is busy then.", "Ben dislikes boats.", "一次时间冲突不能推翻已有偏好。"],
    ["english.bnu-nine-upper-find-the-new-reason-after-not-only-in-a-swap-argument", "借 isn’t only 和次序词提取英文交换倡议中省钱以外的理由", "31-35", "0", "找出交换旧物省钱以外的好处", "It ~also cuts waste~.", "We can spend less.", "We throw less away.", "We pay less for new things.", "also 引出第二个独立理由。"],
    ["english.bnu-nine-upper-justify-a-medium-by-the-evidence-readers-need", "依据受众需要核查的内容为英语报道选择媒介并说明理由", "31-36", "1", "帮读者核对精确的路线转弯处", "The park sounds peaceful.", "Readers need ~each turn~ marked.", "Add a route map.", "Send only a sound clip of birds.", "路线图能同时显示方位和转弯位置。"],
    ["english.news-channel-reason", "把英语对话里的信息渠道和选择理由配对", "31-37", "0", "给选择广播的说话人匹配理由", "I listen ~while washing dishes~.", "I like a map I can zoom in on.", "Radio leaves my hands free.", "Radio lets me zoom in.", "听广播能配合手上正在做的事。"],
    ["english.sflep-nine-lower-identify-qualified-value-despite-a-cost", "从英语说明文的成本解释和保留措辞读出作者是否认为值得", "31-38", "1", "找出对成本有所保留的肯定评价", "The price is twenty pounds.", "It's costly but ~may be worth it~.", "It might be a good buy.", "It is certainly a bargain.", "may 保留不确定性，仅有价格不能推出作者态度。"],
    ["english.sflep-nine-lower-recover-the-hosts-reason-for-selecting-an-escort", "从英语观演邀约中分清陪同任务和特意选择某人的理由", "31-39", "1", "找出特意邀请 Jo 的原因", "Please come with my sister.", "I chose you ~because you know the play~.", "Jo knows the play.", "Jo must sell tickets.", "陪同是任务，because 后说明为何选这个人。"],
    ["english.sh9-love-disagree-politely-with-a-gift-criterion-and-offer-a-different-reason", "先承认合理意见，再用英语礼貌提出另一条判断理由", "31-40", "O", "承认/转折/建议", "You're ~right~ about the price.", "~But~ the ride is long.", "~Could~ we compare travel times?", "A polite reply", "先具体承认对方的理由，再补充时间角度，最后礼貌提议。"],
    ["english.sh9-twain-select-evidence-for-a-story-comment-or-an-influence-claim", "给英语故事评论与生平影响判断挑不同证据", "31-41", "0", "为传记中的影响判断找依据", "Her work ~inspired young artists~.", "The story ends with a surprise.", "Her work influenced artists.", "Her life ended like the story.", "影响判断需要后来的实际反应，小说结尾属于作品情节。"],
    ["english.shanghai-wusi-nine-upper-distinct-connection", "辨认英文民俗议论中连接过去与团结社区的两条理由", "31-42", "0", "概括习俗的两条理由", "We ~remember~ and ~meet as a community~.", "The fair lasts two days.", "It keeps memories and unites people.", "It only fills time.", "合并纪念过去和今天聚在一起两条理由。"],
    ["english.shanghai-wusi-nine-upper-distinct-main-claim", "从英文观点文中找出能统领多段的主张", "31-43", "1", "找能统领读书交友两段的主张", "My friend lent me a green book.", "Books bring ~ideas and friends~.", "Reading helps us learn and connect.", "All good books are green.", "总观点应同时包含获得想法和交到朋友。"]
  ].forEach(install);
  [
    ["english.wh-question-purpose", "根据想询问的信息选择疑问词", "32-0", "Q", "人物/地点", "~Ben~ is here.", "We're ~at the gate~.", "Who is here?", "Where are you?", "who 要人名，where 要地点。"],
    ["english.she54-six-upper-distinct-quiz-back", "根据动物知识卡背面的答案补全英语疑问词", "32-1", "Q", "食物/活动时间", "It eats ~grass~.", "It feeds ~at night~.", "What does it eat?", "When does it eat?", "用动物卡背面的食物或时间检查疑问词。"],
    ["english.fltrp-seven-upper-distinct-question-focus", "按英语特殊疑问词定位习惯活动中缺少的信息", "32-2", "Q", "日常活动/活动地点", "I ~read~ after school.", "I read ~at home~.", "What do you do after school?", "Where do you read?", "做什么和在哪里做对应两类空格。"],
    ["english.choose-when-or-where-by-the-missing-time-or-place", "按动作需要补充的时间或地点选择 when 与 where", "32-3", "Q", "动作时间/动作地点", "~At noon~.", "~In the hall~.", "When do we meet?", "Where do we meet?", "同一个 meet 可以追问不同信息。"],
    ["english.starting-line-g2l-choose-weather-or-season-talk-from-the-type-of-square", "看棋盘是天气图还是季节图，再选问句", "32-4", "Q", "天气图/季节图", "It's ~windy~.", "It's ~autumn~.", "What's the weather like?", "What season is it?", "风况回答天气，季节名回答时令。"],
    ["english.starting-line-g2l-distinguish-checking-a-clock-from-asking-about-everyday-time", "分清问现在几点和问每天几点做一件事", "32-5", "Q", "钟面现在/每天作息", "It's ~eight~ now.", "I get up ~at seven~.", "What time is it?", "What time do you get up?", "现在的读数和每天做事的时间分开问。"],
    ["english.yilin3-choose-open-fruit-question-or-item-confirmation", "按现有线索选择开放问水果或专问某一种", "32-6", "Q", "水果名称/是否为梨", "It's ~a pear~.", "~Yes~, it is.", "What fruit is it?", "Is it a pear?", "开放问题需要说出种类，猜测问题只需确认。"],
    ["english.jieli4-reference-ask-who-is-by-a-person-or-where-a-named-person-is", "同一幅位置图中按需要选择问人或问地点", "32-7", "Q", "树下的人/人的位置", "~Lily~.", "~Under the tree~.", "Who is under the tree?", "Where is Lily?", "同一幅图可以先定位人或先找位置。"],
    ["english.jieli4-watch-ask-for-the-available-time-source-before-asking-for-the-hour", "分别问谁有读时工具和现在几点", "32-8", "Q", "手表主人/现在时刻", "~Tim~ does.", "It's ~half past six~.", "Who has a watch?", "What time is it now?", "谁有手表和现在几点需要不同类型的回答。"],
    ["english.pep-four-lower-original-school-clock", "用 What time 询问学校活动的时间", "32-9", "Q", "上课时刻/课程内容", "~At nine~.", "~Art~.", "What time is the class?", "What class is it?", "What time 专门问时刻。"],
    ["english.pep-four-upper-original-picture-questions", "按英语看图提问选答天气、穿着或动作", "32-10", "Q", "画中衣着/画中动作", "~A raincoat~.", "She's ~running~.", "What is she wearing in the rain?", "What is she doing in the rain?", "下雨是背景，wearing 和 doing 分别决定回答衣着或动作。"],
    ["english.pep4-community-answer-a-place-question-or-an-action-question", "分清英文看图问句要答地点还是活动", "32-11", "Q", "他们在哪/他们在做什么", "~In the park~.", "They're ~flying a kite~.", "Where are they?", "What are they doing?", "地点用介词短语，动作可以用进行时。"],
    ["english.ask-about-a-found-item", "追问遗失物品和找回地点", "32-12", "Q", "丢的物品/找回地点", "My ~blue cap~.", "~By the desk~.", "What did you lose?", "Where did you find it?", "先确认物品，再问找回位置。"],
    ["english.beijing-five-lower-add-a-different-use-after-what-else", "用 What else 追问并补充同一事物的新用途", "32-13", "Q", "已知用途/其他用途", "We ~carry books~ in it.", "We can ~keep toys~ in it too.", "What do you use it for?", "What else can you use it for?", "else 表示还想追问另一种用途，too 表示补充。"],
    ["english.jieli5a-fruit-choose-an-open-or-specific-preference-question", "按已知线索选择开放提问或确认一种水果", "32-14", "Q", "开放猜测/确认苹果", "It's ~an apple~.", "~Yes~, it is an apple.", "What fruit is in the bag?", "Is there an apple in the bag?", "不知道水果名时可开放提问，已有猜测可直接确认。"],
    ["english.jieli5a-rev-match-where-when-and-what-questions-to-different-profile-evidence", "按 where、when 和 what 从人物简介找不同类型的回答", "32-15", "Q", "出生地/出生时间", "~In Xi'an~.", "~In May~.", "Where was Jo born?", "When was Jo born?", "两句都可以用 in，地点和时间由后面的词决定。"],
    ["english.jieli5a-subject-follow-up-only-for-the-unanswered-part-of-a-class-interview", "用追问补足课程采访中还缺的字段", "32-16", "Q", "上课教师/上课日", "~Miss Lin~.", "~On Tuesday~.", "Who teaches music?", "When is music class?", "先看采访表的空栏，再决定补人名还是日期。"],
    ["english.jieli5a-subject-match-a-when-or-what-question-to-the-answer-field", "反查课程信息时区分问时段和问课程名", "32-17", "Q", "所在时段/该时段的课", "~In the morning~.", "We have ~maths~.", "When do you have maths?", "What do you have in the morning?", "同一张课表可以从课程名或时段反查。"],
    ["english.jieli5a-subject-tell-today-apart-from-a-recurring-weekday", "区分问今天星期几和问每周哪天有课", "32-18", "Q", "今天星期几/每周哪天上课", "It's ~Monday~.", "~On Fridays~.", "What day is it today?", "When do you have art each week?", "today 指今天，每周安排可用星期复数。"],
    ["english.jieli5b-facility-choose-one-missing-facility-question-after-reading-an-interview-card", "在已有校访记录中选一条能补齐缺项的问句", "32-19", "Q", "访问日期/访问对象", "~Last Friday~.", "~The school team~.", "When did you visit?", "Who did you visit?", "校访记录缺日期时不必再问已知的访问对象。"],
    ["english.jieli5b-holiday-answer-where-with-a-destination-and-did-with-a-confirmed-activity", "分别为 Where 与 Did 问句找相应证据", "32-20", "Q", "游览地点/是否参观", "~To the zoo~.", "~Yes~, we did.", "Where did you go?", "Did you visit the zoo?", "Where 要地点，Did 提出的是非问题。"],
    ["english.jieli5b-review-follow-a-where-question-up-with-an-action-question-when-the-place-is-known", "地点已有答案后用行动问句补齐旅行卡", "32-21", "Q", "行程地点/当地活动", "~At the lake~.", "We ~took photos~.", "Where did you stop?", "What did you do there?", "地点已知时用 there 回指，追问做了什么。"],
    ["english.pep-five-upper-original-guide-which-place", "按导览问题分清问景物还是问地点", "32-22", "Q", "能看见什么/在哪里", "~An old bridge~.", "~By the tower~.", "What can we see here?", "Where is the bridge?", "景物名称与位置说明可以互相补充。"],
    ["english.pep5b11-season-p12", "从最喜欢的季节追问个人理由", "32-23", "Q", "最喜欢的季节/喜欢的理由", "~Spring~.", "~Because~ I can fly kites.", "Which season do you like best?", "Why do you like spring?", "确认偏好后，用 why 接着问原因。"],
    ["english.pep5b11-whose-p47", "分清询问物品主人和询问动物动作", "32-24", "Q", "球的主人/小狗动作", "It's ~Kim's~.", "It is ~chasing a ball~.", "Whose ball is it?", "What is the dog doing?", "Whose 问归属，动作答句含现在分词。"],
    ["english.pep5b11-why-p20", "看答句的信息类型反推季节问句", "32-25", "Q", "季节名称/季节天气", "It's ~summer~.", "It's ~hot and wet~.", "Which season is it?", "What's summer like here?", "季节名和描述季节的形容词性质不同。"],
    ["english.pep5b11-why-p79", "按想获得的信息选常用问句", "32-26", "Q", "姓名/年龄", "I'm ~Max~.", "I'm ~eleven~.", "What's your name?", "How old are you?", "同为 I'm 开头，姓名和年龄分别对应不同问法。"],
    ["english.separate-owner-and-location-questions", "区分物品归谁和物品在哪里", "32-27", "Q", "物品归谁/物品在哪", "It's ~mine~.", "~In the front pocket~.", "Whose key is this?", "Where is the key?", "mine 表示归属，介词短语定位钥匙。"],
    ["english.energy-project-question-match-source-or-process-answer", "为能源调查区分问来源和问发电过程的英语句子", "32-28", "Q", "能源来源/发电过程", "~From the wind~.", "Wind ~turns a turbine~.", "Where does the energy come from?", "How does wind help make power?", "来源指向风，过程要说出风带来的动作。"],
    ["english.fj6b-visit-p65", "分开回答校园地点和参观回忆", "32-29", "Q", "校园地点/参观回忆", "~Behind the gym~.", "We ~met the art teacher~.", "Where is the studio?", "What happened on your visit?", "学校位置和参观经历有不同的时间背景。"],
    ["english.fltrp-wusi-six-lower-distinct-missing-detail", "给英文过去经历的答语补上相符的疑问词", "32-30", "Q", "过去做什么/和谁一起", "I ~painted a boat~.", "~With my aunt~.", "What did you do?", "Who did you paint with?", "同一次活动可以追问动作或同伴。"],
    ["english.fltrp-wusi-six-upper-distinct-followups", "根据日常英语采访的回答反推所问的频率和地点", "32-31", "Q", "锻炼频率/锻炼地点", "~Twice a week~.", "~At the pool~.", "How often do you swim?", "Where do you swim?", "频率用次数和周期共同说明。"],
    ["english.jieli6a-use-when-and-what-to-rebuild-a-past-trip", "围绕同一次旅行依次回答 When 和 What 问句", "32-32", "Q", "旅行时间/旅行活动", "~Last June~.", "We ~rode horses~.", "When did you go?", "What did you do there?", "when 找时间，what 配合 do 找活动。"],
    ["english.jieli6b-plan-p26", "按目的地追问旅行项目", "32-33", "Q", "目的地/游览项目", "~To Hill Farm~.", "I ~picked apples~.", "Where did you go?", "What did you do on the farm?", "第二问沿用目的地，继续补项目。"],
    ["english.jieli6b-role-p24", "从答句反推旅行对话的缺失问词", "32-34", "Q", "出行方式/行程时长", "~By train~.", "~Two hours~.", "How did you travel?", "How long was the ride?", "交通方式看 by，时长看时间单位。"],
    ["english.pair-weekend-destination-and-transport", "分别回答周末去了哪里和怎样到达", "32-35", "Q", "周末去处/如何到达", "~To the beach~.", "~By bus~.", "Where did you go on Sunday?", "How did you get there?", "去处和交通方式可以连续追问。"],
    ["english.sflep-seven-lower-turn-paired-survey-options-into-an-or-question", "把英语问卷的两个平行选项写进同一个选择问句", "32-36", "Q", "两项选择/是否喝茶", "~Milk~, please.", "~No~, thanks.", "Tea or milk?", "Would you like tea?", "用 or 并列两个选项，让被问者说出选择。"],
    ["english.yilin-seven-upper-distinct-hobby-frequency", "分辨英语爱好问答中问内容和问频率的句子", "32-37", "Q", "爱好内容/练习频率", "I ~draw cartoons~.", "~Every evening~.", "What do you do for fun?", "How often do you draw?", "前者要活动，后者要频率。"],
    ["english.yilin-seven-upper-distinct-how-measure", "从英语答句辨认 how far、how long 和 how often 的区别", "32-38", "Q", "路程/所用时长", "~Three kilometres~.", "~Twenty minutes~.", "How far is the walk?", "How long does it take?", "how far 看距离，how long 看时长。如果回答每周几次，就要用 how often。"],
    ["english.yilin-seven-upper-distinct-question-gap", "根据英语服饰对话的答句还原特殊疑问词", "32-39", "Q", "衣服颜色/衣服尺码", "~Dark blue~.", "~Size M~.", "What colour is the coat?", "What size is the coat?", "在 what 后换名词，让答句对准颜色或尺码。"],
    ["english.fltrp-wusi-eight-upper-distinct-answer-choice", "依据英文答语里的排除项反推原选择问句", "32-40", "Q", "排除一个选项/询问是否乘火车", "~Bus~, not rail.", "~No~, I didn't.", "Bus or rail?", "Did you take the train?", "否定一个选项又说出另一个，通常是在回答选择问句。"],
    ["english.reference-content-versus-method", "区分英文检索提问中的信息与方法", "32-41", "Q", "要检索的内容/检索方法", "~Books on clouds~.", "~By title~.", "What are you looking for?", "How are you searching?", "用主题回答 what，用检索方式回答 how。"],
    ["english.english-wh-questions-distinguish-subject-from-object", "用英语问清动作执行者或对象", "32-42", "Q", "动作执行者/动作对象", "~Jin~ did.", "He helped ~Mei~.", "Who helped Mei?", "Who did Jin help?", "who 作主语直接接过去式，作宾语时用 did 加动词原形。"]
  ].forEach(install);
  [
    ["english.separate-a-space-observation-from-an-unsupported-inference", "读英语太空资料时区分观察事实和仍待证实的推测", "33-0", "S", "观察/推测/待查", "The camera ~shows a line~.", "It ~may~ be a river.", "~Is there~ water?", "Looking from space", "相机拍到一道线，形成原因仍是推测，是否有水有待核查。"],
    ["english.yilin-nine-upper-distinct-composer-blog-attribution", "区分英语音乐博客中的作品事实和听者评价", "33-1", "S", "作品资料/听感/推荐", "The piece ~lasts two minutes~.", "It ~sounds gentle to me~.", "~Try~ it after class.", "Music blog", "时长可以核对，柔和是听感，最后一句是建议。"],
    ["english.renai8l-answer-a-knowledge-question-before-giving-a-cultural-opinion", "分别回答英语文化问答中的已知事实和评价", "33-2", "S", "已知/评价/提问", "The fair ~opens in May~.", "It's the ~best~ event here.", "~Who~ started it?", "Culture quiz", "月份可以查证，“最好”需要评价标准，创办人尚待回答。"],
    ["english.yilin-seven-upper-distinct-outfit-comment", "区分英文时装说明中的服饰事实和观众评价", "33-3", "S", "款式/观众评价/猜测", "The coat ~has two pockets~.", "It ~looks great~ on Kim.", "It ~might~ be expensive.", "Fashion show", "口袋可数，好看是评价，价格没有标出。"],
    ["english.jieli5a-time-link-an-observation-to-a-story-characters-new-idea", "用所见证据解释图画故事里的办法从哪来", "33-4", "S", "所见/办法/效果", "Jo ~saw a floating leaf~.", "Jo ~used a leaf as a boat~.", "The ant ~reached the bank~.", "An ant in the pond", "漂浮的叶子启发了办法，蚂蚁上岸是结果。"],
    ["english.fj6b-letter-p60", "从离别短文区分事实和感受", "33-5", "S", "离别事件/感受/愿望", "Our ~train left~ at six.", "I ~felt sad~.", "I ~hope~ we meet again.", "At the station", "已发生的事件、个人感受和未来愿望要分开。"],
    ["english.fltrp-wusi-six-lower-distinct-town-clue", "从英文外出记录中的活动线索推断访问地点", "33-6", "S", "活动记录/地点推断/待查", "We ~borrowed three books~.", "We were ~probably~ in a library.", "~Which town~ was it in?", "A day out", "借书可以提示地点，无法只靠借书记录确定城镇。"],
    ["english.pep-six-lower-reading-shadow-reply", "在英文故事讨论中用观测记录检验角色的解释", "33-7", "S", "人物解释/观察/修正", "Ben ~thought~ the cup was empty.", "I ~saw water~ at the bottom.", "It ~wasn't empty~ after all.", "The blue cup", "底部有水的观察能直接反驳杯子空了的说法。"],
    ["english.separate-event-facts-from-a-speakers-reaction", "从英语活动通知与日记区分事实和个人感受", "33-8", "S", "通知/实际参加/日记感受", "~Please meet~ at nine.", "I ~arrived~ at nine.", "I ~loved~ the trip.", "A club trip", "通知告诉我们约定，日记记下实际到场情况和感受。"],
    ["english.compare-a-story-characters-public-claim-with-what-the-narration-shows", "从英文叙述区分人物的公开说法和亲眼所见", "33-9", "S", "公开说法/亲见/追问", "The guide ~said~ it was gold.", "I ~saw~ a yellow stone.", "~Was~ it really gold?", "A yellow stone", "颜色可见，成分仍须核实，保留导游说法的出处。"],
    ["english.first-person-witness-separate-observed-and-reported-events", "在第一人称英语经历中区分亲见事件与转述信息", "33-10", "S", "我见到/他人转述/我推断", "I ~saw~ a new fence.", "Dad ~said~ Jo built it.", "I ~guess~ it took days.", "Our garden", "看到围栏不等于亲眼看到建造过程。"],
    ["english.fltrp-seven-upper-distinct-pigeon-start", "辨别英文动物日志中的观察动作和主观评语", "33-11", "S", "观察动作/评语/计数", "The cat ~jumped~.", "It was ~brilliant~!", "I counted ~three jumps~.", "Animal log", "动作和次数能回看检验，“精彩”取决于观察者。"],
    ["english.fltrp-wusi-seven-upper-distinct-review-paragraph", "为英文书评写出有情节证据的评价", "33-12", "S", "情节/评价/推荐", "Sam ~shared his last apple~.", "That was ~generous~.", "~Read~ it with a friend.", "Book review", "把慷慨落到分出最后一个苹果这件事上。"],
    ["english.pep-seven-lower-distinct-public-secret", "对照英语故事文字稿中的亲眼所见与公开说法", "33-13", "S", "亲见/广播说法/疑问", "I ~watched~ one boat land.", "The radio ~reported~ two.", "~Where~ was the other one?", "Harbour story", "看到一艘和听说两艘可以并存，还需要核对时间地点。"],
    ["english.yilin-seven-lower-distinct-community-research", "在英文社区文化调查中区分实地记录和总体推断", "33-14", "S", "样本/总体推断/复核", "~Four neighbours~ dance.", "~Everyone~ here must dance.", "Let's ~ask more people~.", "Community traditions", "四人的记录无法支撑全社区都会跳舞的结论。"],
    ["english.explain-a-nature-discovery-with-observation-and-inference", "用英语区分自然发现中的直接观察与待证实解释", "33-15", "S", "直接观察/解释/追查", "There are ~tracks~ in the mud.", "A fox ~may have~ passed.", "Can we ~find a photo~?", "Tracks near a pond", "脚印提供线索，具体动物仍需其他证据。"],
    ["english.fltrp-eight-upper-distinct-carriage-view", "在英语第一人称抱怨中区分旁人举动和叙述者联想", "33-16", "S", "旁人举动/我的联想/我的感受", "Two boys ~laughed~.", "I ~thought~ it was about me.", "I ~felt hurt~.", "On the bus", "听到笑声无法确定针对谁，感受可以如实表达。"],
    ["english.fltrp-eight-upper-distinct-witness-shift", "在英文亲历叙事中找出叙述者由睡梦转向亲见的界线", "33-17", "S", "梦中所见/醒来/醒后观察", "I ~dreamed~ I could fly.", "Then I ~woke up~.", "I ~saw rain~ outside.", "Morning story", "woke up 是叙述由梦境转向醒后观察的界线。"],
    ["english.kepu8-learner-distinguish-a-narrators-lesson-from-documented-life-events", "区分英文故事里有叙述证据的事件和作者得出的个人启示", "33-18", "S", "事件/后果/启示", "I ~missed the train~.", "I ~got home late~.", "I ~learned~ to plan ahead.", "A late train home", "晚归属于事件后果，提前计划是本人学到的道理。"],
    ["english.kepu8-lower-read-a-weather-story-from-the-narrators-position", "在英语亲历故事中区分亲眼见到的结果和推断的经过", "33-19", "S", "看到的结果/推测经过/求证", "The vase ~was broken~.", "The ball ~might have~ hit it.", "~Did anyone see~ it fall?", "The broken vase", "看到碎花瓶无法还原碰撞过程，需要询问当时在场的人。"],
    ["english.kepu8-lower-reading-week-lessons", "在读书周报告中区分情节与启示", "33-20", "S", "剧情/人物行动/我的启示", "A boat ~gets lost~.", "Pat ~sends a signal~.", "I ~learned~ to ask for help.", "Reading week", "情节和行动属于书中内容，最后一句是读者自己的收获。"],
    ["english.pep-eight-lower-distinct-interview-reaction", "在英文深海访谈里区分亲眼观察和听众反应", "33-21", "S", "潜水员亲见/听众反应/听众提问", "I ~saw a light~ below.", "The class ~gasped~.", "~What made~ the light?", "Under the sea", "把潜水员的亲见和现场听众的反应分开。"],
    ["english.separate-observed-body-language-from-inferred-intent", "用英语区分观察到的身体语言和推断出的意图", "33-22", "S", "动作/意图推断/向本人确认", "Lee ~raised a hand~.", "Lee ~may want~ to speak.", "~Would you like~ a turn?", "Classroom gestures", "同一个手势可能有不同含义，向当事人确认。"],
    ["english.sh8-heritage-attribute-look-feel-think-and-discover-to-distinct-evidence", "在英文赏画卡里给观察、感受、解释和资料发现各标依据", "33-23", "S", "观察/感受与解读/资料", "I ~see dark lines~.", "I ~feel~ they suggest a storm.", "The ~label~ says 1902.", "Gallery card", "线条能看见，风暴是个人感受引出的解释，年代出自展签。"],
    ["english.sh8-imagine-match-an-opening-objective-to-either-a-fictional-future-or-an-english-opinion", "按科幻开篇目标区别作者构想与读者的英语观点", "33-24", "S", "作者构想/读者意见/读者疑问", "~Imagine~ a city in the sky.", "~I love~ this opening.", "~How~ does it stay up?", "A new world", "虚构设定属于故事，读者的意见和疑问属于反馈。"],
    ["english.sh8-imagine-rebuild-a-fictional-interview-by-keeping-each-witnesss-observation-and-inference-in-its-own-turn", "按英语访谈轮次还原角色亲见、转述和推测", "33-25", "S", "亲见/转述/推测", "I ~watched~ the show.", "My friend ~said~ it sold out.", "It ~may~ return next year.", "After the show", "看过演出不能直接证明售罄或下次的安排。"],
    ["english.sh8-learn-by-doing-file-technical-facts-separately-from-the-goal-of-a-short-speech", "把英语演讲里的可核技术资料和讲者愿望分别登记", "33-26", "S", "技术记录/讲者愿望/行动倡议", "The test ~took 40 seconds~.", "I ~hope~ it runs faster.", "~Join~ our next trial.", "School technology talk", "只有实测时长可直接登记为这次测试的记录。"],
    ["english.she-eight-lower-distinct-vox-pop-judgement", "从英语街采文字中分开可查信息和个人艺术评价", "33-27", "S", "地点资料/个人评价/建议", "The wall ~is on King Street~.", "It's ~beautiful~.", "~Go and see~ it.", "Street art interviews", "把地址留作可查信息，审美和建议标明说话人。"],
    ["english.she54-eight-upper-distinct-curiosity-question", "从英语图片提出可核实的好奇问题并区分观察与猜想", "33-28", "S", "图中物体/猜想/可核问题", "I ~see six footprints~.", "They ~might be~ new.", "~When~ was the photo taken?", "A curious picture", "从图中数脚印，拍照时间可查记录，脚印新旧还需依据。"],
    ["english.she54-eight-upper-distinct-tech-opinion", "用可查证的英文记录区分技术报道中的事实和作者评价", "33-29", "S", "测试条件/结果/作者评价", "We used ~one battery~.", "The light ~lasted three hours~.", "That's ~impressive~.", "A pocket light", "条件和时长可复核，是否出色取决于比较对象。"],
    ["english.weigh-fashion-explanations-with-evidence-and-setting", "用证据比较英语材料中的服饰变化解释", "33-30", "S", "旧照片/新照片/原因假设", "In ~1990~ skirts were long here.", "~Today~ these skirts are short.", "Cost ~may explain~ the change.", "Then and now", "两张照片支持样式对比，价格解释需要其他资料。"],
    ["english.yilin-eight-lower-practice-mountain-reaction", "从英语登山帖分清山景、攀登难度与个人感受", "33-31", "S", "山景/难度线索/个人感受", "I ~saw a lake~ below.", "The trail ~rose 600 metres~.", "I ~felt proud~.", "Hill walk", "景色、爬升记录和个人感受要分栏，爬升不能单独决定难度。"],
    ["english.yilin-eight-upper-distinct-ocean-podcast", "给英语海洋科普稿分开标注事实、问题和呼吁", "33-32", "S", "调查事实/问题/呼吁", "We ~found ten bags~.", "~Where~ did they come from?", "~Please take~ litter home.", "Ocean notes", "调查数目能核对，提问寻找来源，祈使句发出呼吁。"],
    ["english.yilin-eight-upper-distinct-practice-report", "以英语练习前后的证据解释进步来自何种改变", "33-33", "S", "练习前/改变的方法/练习后", "~At first~ I paused ten times.", "I ~practised in short chunks~.", "~Later~ I paused only twice.", "Speaking practice", "前后记录支持停顿变少，尚不能排除其他影响。"],
    ["english.art-description-separate-visual-feature-interpretation-and-attribution", "分开英语艺术介绍里的可见特征、读法和作者信息", "33-34", "S", "可见特征/读者理解/作者信息", "There are ~two red circles~.", "I ~read them as~ eyes.", "The card ~names Lin as artist~.", "At the art fair", "红圈是看得见的特征，眼睛是读法，作者姓名来自资料卡。"],
    ["english.bnu-nine-upper-separate-live-from-verified", "读英语快讯时分开判断更新速度和事实核查情况", "33-35", "S", "速度/核查/待确认", "Posted ~within a minute~.", "The editor ~checked the date~.", "Location ~still unknown~.", "Breaking news", "更新快和查证充分是两件事，地点仍然未知。"],
    ["english.fltrp-nine-upper-distinct-memory-source", "核对英文亲人传记中亲眼所见、照片与转述的来源", "33-36", "S", "亲见/照片/转述", "I ~saw~ Gran teach.", "A ~photo shows~ her first class.", "Dad ~says~ it was in June.", "Gran's story", "照片、亲见和家人口述分别记录，月份来自父亲。"],
    ["english.lujiao-pep-wusi-nine-whole-distinct-ride", "从英文乘车见闻中找出支撑乘客评价的细节", "33-37", "S", "乘客行动/得到帮助/我的评价", "Sam ~gave up his seat~.", "An old man ~sat down~.", "I ~found Sam kind~.", "A bus ride", "用让座和受助者坐下的细节支撑友善评价。"],
    ["english.pep9-revise-a-guess-when-a-label-is-found", "根据英文展签的新证据调整推测强度", "33-38", "S", "最初猜测/新证据/调整判断", "It ~might be~ clay.", "The card ~lists wood~.", "~Wood is more likely~ now.", "Museum label", "展签给出了更明确的材料信息，因此应调整原推断。"],
    ["english.read-a-calligraphy-demonstration-with-steps-tools-and-attribution", "从英文书法演示核对工具、动作、观察和审美判断", "33-39", "S", "工具和动作/观察结果/审美判断", "She ~pressed the brush~.", "The line ~became wider~.", "It ~looks lovely~.", "Brush writing", "毛笔的动作和线宽变化可以回看，漂亮是个人评价。"],
    ["english.sflep-nine-lower-follow-up-a-news-retelling-with-marked-comment", "口头播报英语校园新闻后用有事实依据的一句评论表明看法", "33-40", "S", "新闻事实/评论/建议", "Our club ~lent 60 books~.", "That's ~a good start~.", "~Let's~ open on Fridays too.", "School news", "先报借阅记录，再表达观点，最后说出建议。"],
    ["english.sh9-twain-test-a-character-inference-against-a-detail-from-the-same-scene", "用同一情节的直接证据核英语人物动机推断", "33-41", "S", "行动/动机线索/动机推断", "Jo ~ran to the gate~.", "Jo ~called her dog's name~.", "She ~may be looking~ for it.", "Why did Jo run?", "呼唤狗名比单纯跑步更能支持找狗的推断，仍需保留语气。"],
    ["english.yilin-nine-upper-distinct-plant-lesson", "在英文谈话中分开植物现象和说话人的人生联想", "33-42", "S", "植物现象/人生联想/个人计划", "The plant ~grew new leaves~.", "It ~reminds me~ of fresh starts.", "I ~will try~ drawing again.", "New leaves", "把长出新叶的观察与说话人想到的生活经验分开。"]
  ].forEach(install);
  return labs;
})();
