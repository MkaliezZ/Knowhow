// Offline civics studio. All quantities belong to the local diagram. The
// three initial record fields are the source ID, title and concept note.
// Use only synthetic classroom scenarios. Never collect personal information.
const civics866Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('civics-866');
  const ocean='#41496a',sea='#87b8bf',wash='#e9ecf6',forest='#186653',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#80442a',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#fed68a',fog='#e2e2ee',slate='#527281',snow='#f8f7fb';
  const PI=Math.PI,sin=a=>Math.sin(a*PI/180),cos=a=>Math.cos(a*PI/180),fmt=(v,d=2)=>+v.toFixed(d);
  const oval=(x,y,a,b,c,s='none',w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
  const fade=(opacity,a)=>'<g opacity="'+opacity+'">'+a+'</g>';
  const words=(x,y,t,w=320,c=ink,size=15)=>txt(x,y,t,c,Math.min(size,w/String(t).length));
  const tag=(x,y,t,w=98,bg=paper,c=ink)=>rect(x-w/2,y-14,w,28,bg,8)+words(x,y+5,t,w-9,c);
  const arrow=(x,y,u,v,c=ocean,w=2)=>line(x,y,u,v,c,w)+place(u,v,path('M1 0L-9 -5V5Z',c),1,Math.atan2(v-y,u-x)*180/PI);
  const track=(i,n,max,x=29,y=178,w=302)=>line(x,y,x+w,y,fog,6)+line(x,y,x+w*n/max,y,ocean,6)+grip(x+w*n/max,y,i,w/max);
  const split=(a,b)=>rect(0,0,360,200,fog,0)+rect(5,5,172,190,snow,11)+rect(183,5,172,190,snow,11)+tag(91,24,a,160,wash,ocean)+tag(269,24,b,160,mint,forest);
  const board=(c=snow)=>rect(0,0,360,200,c,0);
  const head=(t,c=snow)=>board(c)+tag(180,20,t,302,ocean,paper);
  const choose=(labels,k,i,y=178)=>repeat(labels.length,j=>{const w=343/labels.length;return tap(i,j,tag(8.5+(j+.5)*w,y,labels[j],w-6,k===j?ocean:paper,k===j?paper:ink))});
  const pin=(x,y,c=rose)=>dot(x,y,9,paper)+dot(x,y,6,c);
  const panel=(x,y,w,h,c=paper)=>rect(x+1,y+2,w,h,fog,7)+rect(x,y,w,h,c,7,'#b7d4d8',1);
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const sun=(x,y,s=1)=>place(x,y,dot(0,0,14,gold,orange,1)+repeat(12,i=>place(0,0,line(0,-19,0,-24,ochre,2),1,i*30)),s);
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const register=(table,models)=>{
    for(const [slug,title,note,kind,...args] of table){
      const id='civics.'+slug, [prompt,controls,draw,check='核对情境依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate civics activity '+slug);
      lab(id,title,'civics-866-'+kind+'-'+slug,'互动模型。'+prompt,controls,check,(state,show)=>{
        const [art,readout,explain='']=draw(state,show);
        return [art,readout,explain+note];
      });
    }
  };

  const G=10,abs=Math.abs,round=(x,d=3)=>Number(x.toFixed(d)),clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
  const sum=a=>a.reduce((s,v)=>s+v,0),ids=n=>Array.from({length:n},(_,i)=>i),rad=a=>a*PI/180;
  const green='#137856',violet='#4f4b9c',lilac='#e7e5fd',scarlet='#bf3d34',navy='#112f47',ice='#e9f7fb';
  const vector=(x,y,a,b,c=rose,w=3)=>Math.hypot(a,b)<.001?dot(x,y,w,c):arrow(x,y,x+a,y+b,c,w);
  const arrows=(x,y,u,v,c=ocean)=>arrow(x,y,u,v,c)+arrow(u,v,x,y,c);
  const deck=(y=140,x=17,w=326)=>line(x,y,x+w,y,slate,3)+repeat(Math.floor(w/14),i=>line(x+9+i*14,y+1,x+3+i*14,y+6,slate,1));
  const bar=(x,y,w,a,b,c=teal,d=gold,h=18)=>rect(x,y,w,h,d,4)+rect(x,y,w*a/b,h,c,4);

  const archive=(name,sa,a,sb,b,other,start=0)=>['重建'+name+'档案。点击左右来源开关，观察下方三条记录能否追溯。再逐条切换查询，找出即使资料齐全也无法核对的内容。',[C(sa,['收起','查阅'],start===1?0:1),C(sb,['收起','查阅'],start===1?1:0),C('查证',[a,b,other],start)],([i,j,k])=>{
    const open=[i,j,0],titles=[sa,sb],facts=[a,b,other];
    return [head(name+' · 来源 '+(i+j)+' / 2')+repeat(2,n=>tap(n,1-open[n],tag(95+170*n,58,titles[n]+(open[n]?' ✓':' ＋'),155,open[n]?mint:fog)))+repeat(3,n=>{
      const x=62+n*118;
      return line(n===1?265:95,73,x,126,n===2?fog:open[n]?teal:fog,n===k?4:2,n===2?'4 4':'')+
        tap(2,n,tag(x,138,facts[n],113,n===k?ocean:paper,n===k?paper:ink)+words(x,177,open[n]?'已关联':'待查',100,open[n]?forest:slate));
    }),'“'+facts[k]+'”'+(k===2?'超出这两份资料范围，应另查依据。':open[k]?'可追溯到'+titles[k]+'。':'尚无出处，请展开'+titles[k]+'。')+'当前可核对 '+(i+j)+' 项。'];
  }];
  const branches=(name,labels,items,p=0)=>['整理'+name+'的概念图。点击材料挂到对应分支。各项可独立改动，核对前先检查自己的依据。',items.map(([x],j)=>C(x,['待分',...labels],0)),v=>{
    const done=v.filter(Boolean).length,ok=v.filter((r,j)=>r===items[j][1]).length;
    return [head(name+' · '+done+' / '+v.length)+repeat(labels.length,i=>tag((i+.5)*360/labels.length,61,labels[i],325/labels.length,mint))+repeat(v.length,i=>{
      const x=60+i*120,r=v[i];
      return (r?line((r-.5)*360/labels.length,76,x,122,[blue,teal,orange][r-1],3):'')+tap(i,(r+1)%(labels.length+1),tag(x,136,items[i][0],112,sky)+words(x,174,r?labels[r-1]:'未挂接',108));
    }),'可验证的配对 '+ok+' 项。'+(done<items.length?'还差 '+(items.length-done)+' 项。':ok===done?'全部符合当前标准。':'复查'+items.filter((r,i)=>v[i]!==r[1]).map(r=>r[0]).join('、')+'。')];
  }];
  const table=(name,rows,cols,values,q,r,legend)=>['对读“'+name+'”。选中一个格，再让它和同一行或同一列的材料连起来。切换另一行或另一列，检查手上有哪些证据。'+legend,[C('行',rows,q),C('列',cols,r),C('对读',['同一行','同一列','只取一格'])],([a,b,mode])=>{
    const v=values[a][b],u=mode?values[1-a][b]:values[a][1-b],x=165+117*b,y=108+47*a;
    return [head(name)+tap(2,(mode+1)%3,tag(56,61,['↔ 横读','↕ 竖读','单格'][mode],93,sky))+
      repeat(cols.length,j=>tap(1,j,tag(165+117*j,61,cols[j],108,j===b?ocean:wash,j===b?paper:ink)))+
      repeat(rows.length,i=>tap(0,i,tag(56,108+47*i,rows[i],93,i===a?ocean:wash,i===a?paper:ink))+
        repeat(2,j=>tap(i===a?1:0,i===a?j:i,tag(165+117*j,108+47*i,values[i][j],107,i===a&&j===b?mint:mode===0&&i===a||mode===1&&j===b?peach:paper))))+
      (mode===2?'':mode?line(x,123,x,140,clay,3):line(219,y,228,y,clay,3))+
      words(180,191,mode===2?'只保留当前记录':mode?'固定“'+cols[b]+'”，纵向对比':'固定“'+rows[a]+'”，横向关联',319,slate,13),
      rows[a]+'的“'+cols[b]+'”是“'+v+'”。'+(mode===2?'只取一格，无法比较其余栏目。':mode?'同一栏里，'+rows[1-a]+'对应“'+u+'”。'+(u===v?'两行此栏相同。':'两行此栏不同。'):'同一行中，“'+cols[1-b]+'”是“'+u+'”。不要跨行拼接。')];
  }];
  const review=(name,steps)=>['整理'+name+'的自查记录。点击各项切换完成状态，追踪最先缺少的证据。可回退到任一步补充记录。',steps.map((s,i)=>C(s,['待完成','已留证'],i?0:1)),v=>[
    head(name+' · '+sum(v)+' / '+steps.length)+repeat(steps.length,i=>tap(i,1-v[i],tag(180,65+46*i,(i+1)+'  '+steps[i]+(v[i]?'  ✓':'  ○'),260,v[i]?mint:fog))),
    v.includes(0)?'最早缺项为“'+steps[v.indexOf(0)]+'”。还有 '+(steps.length-sum(v))+' 项。':'各环节都已标记。对照最初目标复核最终效果。']];
  const filter=(name,names,one,x,two,y,q=1)=>['点击条件卡片，保留满足所有已选条件的候选。灰色条表示被排除，先比较单条资料再求交集。',[C(one,['暂不采用','纳入'],q===2?0:1),C(two,['暂不采用','纳入'],q===0?0:1)],([i,j])=>{
    const good=names.map((_,k)=>(!i||x.includes(k))&&(!j||y.includes(k)));
    return [head(name+' · 余 '+good.filter(Boolean).length+' 项')+repeat(2,k=>tap(k,1-(k?j:i),tag(95+170*k,59,[one,two][k],159,(k?j:i)?mint:fog)))+repeat(names.length,k=>{
      const z=360*(k+.5)/names.length;
      return (i&&x.includes(k)?line(95,74,z,133,blue,2):'')+(j&&y.includes(k)?line(265,74,z,133,orange,2):'')+tag(z,146,names[k],328/names.length,good[k]?ocean:fog,good[k]?paper:ink);
    }),'仍可能的候选为 '+(names.filter((v,k)=>good[k]).join('、')||'无，需核查条件')+'。'+(good.filter(Boolean).length===1?'仅在本表候选内可区分。':'不能唯一确定。')];
  }];
  const checkList=(name,titles,v)=>['模拟核查'+name+'的必要条件。点击每格切换已满足、缺失和未记录。只根据同一行判断，不做实际试验。',titles.map((s,i)=>C(s,['缺失','具备','未记录'],v[i])),s=>{
    const m=s.filter(x=>x===1).length,t=s.includes(0)?'缺条件':s.includes(2)?'证据不足':'条件齐备';
    return [head(name)+repeat(s.length,j=>{
      const x=360*(j+.5)/s.length;
      return line(x,102,180,155,s[j]===1?teal:fog,4)+tap(j,(s[j]+1)%3,tag(x,64,titles[j],320/s.length)+tag(x,100,['缺失','具备','未知'][s[j]],320/s.length,[peach,mint,fog][s[j]]));
    })+tag(180,162,t,158,ocean,paper),'已确认 '+m+' / '+s.length+' 项。'+(s.includes(0)?'必要条件缺失。':s.includes(2)?'未记录不等于不存在。':'所有列出的必要条件均已满足，进一步结论取决于模型。')];
  }];
  const records=(name,title,one,two,three,q=0)=>['整理“'+name+'”中的三条记录。先确定要引用的项目，再点右栏找到对应的原始信息。模拟缺页时，判断这句话是否还有材料支撑。',[C('要查',title,q),C('引用',[one,two,three],1),C('缺页',['完整',...title])],([k,h,l])=>{
    const absent=l-1,values=[one,two,three],missing=k===absent;
    return [head(name+' · 现有 '+(l?2:3)+' 项')+
      line(137,65+48*k,186,65+48*h,missing||h===absent?slate:h===k?teal:orange,3,h===absent?'4 3':'')+
      repeat(3,j=>tap(0,j,tag(71,65+48*j,title[j],127,k===j?ocean:fog,k===j?paper:ink))+
        tap(1,j,tag(268,65+48*j,j===absent?'待补':values[j],163,h===j?h===k&&!missing?mint:peach:paper))),
      '查“'+title[k]+'”，拟引用“'+values[h]+'”。'+(missing?'目标栏缺失，需补查原始资料。':h===absent?'选中的内容在这份材料上已缺失。':h===k?'对应正确，保留同一栏的信息。':'这份材料对应的是“'+title[h]+'”，请换一条。')+(l?'模拟缺少“'+title[absent]+'”。':'三项齐备。')];
  }];
  const slip=(x,y,w,h,active=false)=>rect(x+2,y+2,w,h,'#d8ceb8',3)+rect(x,y,w,h,active?'#ffe9b4':'#fffdf2',3,active?ochre:'#d1ba8f',1.2)+rect(x+7,y+7,4,h-14,active?coral:sand,1);
  const oneFactor=(name,factors,values,q)=>['甲列固定。点击乙列各行，在相同值与另一项记录之间切换。试着只保留一个差异，再判断对应的比较问题。纸面核验，不作真实操作。',factors.map((v,i)=>C(v,values[i],q[i])),v=>{
    const changed=factors.filter((f,i)=>v[i]);
    return [head(name+' · 左甲 右乙')+repeat(3,i=>{
      const y=63+47*i;
      return tag(58,y,factors[i],103,wash)+tag(167,y,values[i][0],94,ivory)+words(227,y+5,v[i]?'≠':'=',21,v[i]?rose:teal)+tap(i,1-v[i],tag(294,y,values[i][v[i]],105,v[i]?peach:mint));
    }),changed.length?'当前差异为'+changed.join('、')+'。'+(changed.length===1?'列出的三项中仅此因素不同。':'同时改变多项，不能把差异只归于一项。'):'三项记录相同，尚无可比较的差异。'];
  }];


  // A response is conditional on what the other person actually said.
  // No conversation, name or personal history leaves this diagram.
  const avatar=(x,y,c,h=0,s=1)=>place(x,y,path('M-22 22Q-19 4 -10 3L10 3Q20 5 22 22Z',c)+
    dot(0,-6,16,'#f7c49a')+path('M-15 -4Q-23 -25 2 -24Q20 -24 16 -5L9 -13L0 -10L-9 -14Z',night)+
    dot(-6,-6,1.8,ink)+dot(6,-6,1.8,ink)+path(h===0?'M-6 0Q0 6 6 0':h===1?'M-5 2Q0 -2 5 2':'M-5 1H5','none',earth,1.6),s);
  const bubble=(x,y,t,w=196,r=0,c=paper)=>rect(x-w/2,y-17,w,34,c,11)+
    path('M'+(x+(r?1:-1)*(w/2-6))+' '+(y-6)+'l'+(r?18:-18)+' 8l'+(r?-18:18)+' 6Z',c)+words(x,y+5,t,w-15,ink,15);
  const talk=(title,scene,question,option)=>['在“'+title+'”里改写回应。点选谈话轮次，先核实对方的意思，再切换对方的答复，检查同一句建议什么时候合适。',[C('开场',['直接做主','先问清楚'],1),C('对方答复',['愿意','有别的想法','暂不想谈']),C('继续',['提出建议','听对方说'])],([a,b,k])=>{
    const saying=a?question:'就按我说的做',next=k?b===2?'先停一停':'我听你说':option;
    return [head(title)+avatar(42,70,teal,b,.86)+bubble(189,69,scene,223,0,mint)+avatar(318,115,plum,0,.87)+
      bubble(170,115,saying,219,1,sky)+arrow(79,139,79,157,teal,2)+tag(180,176,next,252,k||a&&!b?mint:peach),
      '先说“'+saying+'”，回应情境为'+['愿意','想法不同','暂不想谈'][b]+'。'+(k?b===2?'先尊重暂停。':'给对方继续补充的机会。':!a?'缺少核对，暂不替对方作主。':b?'原建议要先放一放。':'可以商量“'+option+'”。')];
  }];
  const together=(name,first,second,shared)=>['把双方各自做的事放进同一张记录。点人物切换参与状态，再交换叙述者，检查是否遗漏另一方的贡献。',[C('甲',['未记','记下'],1),C('乙',['未记','记下']),C('讲述者',['甲','乙'])],([a,b,k])=>[
    head(name)+repeat(2,i=>tap(i,1-[a,b][i],rect(13+i*171,44,162,95,[a,b][i]?i?sky:mint:fog,10)+
      avatar(94+i*171,73,i?plum:teal,i===k?0:2)+words(94+i*171,124,[a,b][i]?i?second:first:'未登记',145)))+
    arrow(94,140,161,160,teal,2)+arrow(265,140,199,160,plum,2)+tag(180,175,shared,246,a&&b?mint:ivory),
    label(k)+'讲述 · 已记 '+(a+b)+' 方。'+(a&&b?'我做了“'+(k?second:first)+'”，伙伴做了“'+(k?first:second)+'”，一起'+shared+'。':'仍需补记'+[a?'':'甲',b?'':'乙'].filter(Boolean).join('、')+'的具体行动。')]];
  const twoWay=(name,fact,feeling,request)=>['观察同一件事的三种表达。点击各条决定说出哪些内容。比较只给评价、说出事实及补上可商量请求的差别。',[C('事实',['收起','说明'],1),C('感受',['收起','说明']),C('请求',['收起','提出'])],v=>{
    const parts=[fact,feeling,request];
    return [head(name)+avatar(46,101,teal,v[1]?0:2,1.27)+repeat(3,i=>tap(i,1-v[i],bubble(205,62+i*48,v[i]?parts[i]:['添一件事','添一种感受','添一个请求'][i],236,0,v[i]?[sky,peach,mint][i]:fog))),
      '表达草稿 · '+(parts.filter((_,i)=>v[i]).join('。')||'还没有写')+'。'+(!v[0]?'先说明发生的具体事。':!v[1]?'可以补充个人感受。':!v[2]?'补上对方能回应的请求。':'三部分都已保留，接着听对方回应。')];
  }];
  const help=(name,note,ask,act)=>['对照“'+note+'”安排帮助。点选对方是否愿意，再改动提供的帮助和交接方式。选择不参加也要保留下次回应的空间。',[C('对方意愿',['未核对','同意','暂不需要']),C('帮助',['主动代办',ask]),C('交接',[act,'替他全部完成'])],([a,b,k])=>{
    const next=a===2?'暂不打扰':!a?'先征求同意':!b?'重新核对需要':k?'保留动手机会':act;
    return [head(name+(k?' · 全部代办':' · 保留参与'))+avatar(48,77,teal,2)+bubble(202,75,note,230,0,mint)+
      avatar(309,132,plum,a===1?0:2)+bubble(158,132,b?ask:'全交给我吧',225,1,sky)+tag(180,176,next,259,a===1&&b&&!k?mint:peach),
      '意愿'+['未核对','已同意','暂不需要'][a]+'，提出'+(b?ask:'主动代办')+'，计划'+(k?'全部代办':act)+'。下一步宜'+next+'。'];
  }];
  const stages=(name,steps)=>['移动场景进度，逐步检查一件事的前后衔接。再试着隐去其中一环，找出目前最先缺的记录。',[R('进度',1,3,2,'项'),C('缺项',['保留','第一项','第二项','第三项'])],([n,k])=>{
    const shown=steps.map((v,i)=>i<n&&k!==i+1),first=shown.indexOf(false);
    return [head(name)+line(52,107,306,107,fog,4)+repeat(3,i=>{
      const x=63+i*117,m=shown[i];
      return tap(0,i+1,dot(x,107,13,m?teal:slate)+words(x,112,i+1,19,paper)+line(x,94,x,78,m?teal:slate,2)+tag(x,64,m?steps[i]:k===i+1?'记录缺失':'待进入',111,m?mint:fog)+
        words(x,150,m?'已呈现':k===i+1?'待核':'未到',96,slate));
    })+track(0,n-1,2,63,181,234),
      '进度 '+n+' / 3，'+(first<0?'三项可以前后对照。':'最早待补为“'+steps[first]+'”。')+(k?'主动遮住了第 '+k+' 项。':'当前无主动遮挡。')];
  }];
  const mood=(name,event,thought,sense,way)=>['在同一件事上切换“看见的”“想到的”和“感受到的”。拖动情绪示意条，再比较暂停和沟通两种选择。刻度只表示角色的自述，不评判个人。',[C('线索',['事件','想法','感受']),R('情绪强度',1,5,3,'格'),C('接下来',['先暂停','再表达'])],([k,n,b])=>{
    const wordsA=[event,thought,sense];
    return [head(name+(b?' · 再表达':' · 先暂停'))+avatar(58,89,plum,n>3?1:2,1.44)+bubble(211,78,wordsA[k],215,0,[sky,peach,mint][k])+
      repeat(5,i=>tap(1,i+1,rect(122+35*i,115,28,17,i<n?n>3?orange:teal:fog,5)))+choose(['事件','想法','感受'],k,0),
      ['事实','想法','感受'][k]+' · '+wordsA[k]+'。角色自述 '+n+' 格。'+(b?'可以商量“'+way+'”，也允许暂时不说。':'先留时间平静，再确认是否愿意谈。')];
  }];
  const voice=(name,loc,q)=>['拖动说话范围，移动需要听见的人。比较是否覆盖对话对象，又是否打扰到边上正在做事的人。半径只代表示意范围，不能换算分贝。',[R('范围',1,8,q,'格'),R('对象距离',1,5,3,'格'),C('场景',[loc,'旁人离开'])],([n,m,k])=>{
    const reached=n>=m,disturb=n>=6&&!k;
    return [head(name)+repeat(n,j=>path('M'+(50+29*(j+1))+' 69q24 31 0 66','none',j>=5&&!k?orange:teal,2.4))+
      avatar(44,107,blue,0)+avatar(56+29*m,115,teal,reached?0:2)+(!k?avatar(245,81,plum,disturb?1:2):'')+line(26,149,328,149,slate,2)+track(0,n-1,7),
      '说话范围 '+n+' 格，听者距 '+m+' 格。'+(reached?'听者在范围内。':'可走近再说。')+(k?'当前无旁人标记。':disturb?'还会影响旁人。':'没有延伸到旁人。')];
  }];
  const wishes=(name,item,a,b)=>['把同一兴趣或需要放到中间，再分别翻开两位伙伴的偏好。切换两种偏好能否同时保留，观察共同活动还需要怎样的安排。',[C('甲的偏好',['隐藏','保留'],1),C('乙的偏好',['隐藏','保留']),C('商议',['只选一项','轮流分享'])],([m,n,k])=>[
    head(name)+tag(180,60,item,211,ivory)+repeat(2,i=>tap(i,1-[m,n][i],line(180,75,89+180*i,108,slate,2)+tag(89+180*i,119,[m,n][i]?i?b:a:'请听我说',156,[m,n][i]?mint:fog)))+
      choose(['只选一项','轮流分享'],k,2),
    '相同点“'+item+'”。已听到 '+(m+n)+' 种偏好。'+(k?'可以保留不同选择并轮流分享。':'共同决定前要听双方的理由。')]];
  register([
    ["perspective-taking-conflict","在小组分歧中重述对方的需要","同伴发生分歧时，可以先说明自己听到的具体需要，并让对方确认。了解分歧后再商量双方能做的调整。",'talk','小组分歧','桌面太挤','需要多点空间吗','一起移开空盒'],
    ["rules-rights-obligations","用校园情境解释行使权利与尊重他人","行使权利时要尊重他人的合法权益。表达不同意见可以通过适当方式进行，同时遵守适用的规则。",'voice','校园交流','同学在读书',6],
    ["invite-a-peer-through-a-shared-interest","用共同兴趣邀请新伙伴","先介绍自己的兴趣并听对方的想法，再约一件两个人都愿意做的事。",'talk','邀请新伙伴','你也喜欢画画','想一起画吗','可以轮流选主题'],
    ["compare-progress-and-learn-a-method","从具体变化和同伴的方法看进步","用两次真实表现看自己的变化，再找同伴一个可学的做法去练习。",'together','一起进步','示范归类','学会整理书桌','改进收纳'],
    ["listen-before-stating-a-different-preference","先听清伙伴的意思再表达自己的感受","用自己的话说出伙伴想做什么，再说明自己的感受或提出两人都能尝试的安排。",'twoWay','听完再表达','你说还没讲完','我有些着急','能轮流发言吗'],
    ["recognize-the-work-behind-a-lesson","用可见事实说明教师的工作并尊重差异","用备课、批改、个别答疑等具体工作来说明教师的付出，也给每一位同学平等表达的机会。",'table','两种课堂',['教师甲','教师乙'],['行动','可见作用'],[['示范','看清步骤'],['提问','鼓励表达']],0,0,'固定一个栏目再换一行。'],
    ["negotiate-a-neighborly-use-of-space","与邻居商量共享空间的时间和位置","相邻住户使用共同空间时，先听清各自的需要，再约定时间或改换地点，并照顾通行。",'talk','共享场地','楼下有人休息','改个时段方便吗','晚点去空地'],
    ["self-respect-and-specific-correction","区分具体批评和损害尊严的称呼","对事的批评指出具体任务中可修改的地方。接受有证据的意见和反对侮辱性称呼可以同时进行。",'branches','具体批评',['具体事','伤人称呼'],[['少标日期',1],['把人叫笨蛋',2],['图例缺字',1]]],
    ["boundary-and-help","辨认青春期的差异与个人交往边界","身体发育的时间有差异。交往中的亲疏、他人的起哄和事后保持沉默，都不能代替当事人的意愿。遇到越界可离开并向可信任的人求助。",'talk','个人边界','我不想公开谈','要换个话题吗','我们先聊学习'],
    ["choose-a-voice-volume-for-listeners-and-place","看场合和听的人调整音量","给全班讲故事，要让后排听清。和身旁的人说一句话，只要对方听见就好。换了地点，先看看附近有没有人在阅读或休息。",'voice','说话音量','安静阅览区',4],
    ["offer-support-after-checking-how-a-peer-feels","先问同伴需要什么，再选择关心的做法","低头、停下游戏等动作可以提醒我们去关心同伴。先听对方怎么说，再商量陪伴、帮忙或给对方一点安静时间。",'help','听取需要','我还没理清题意','要我一起读吗','让他自己试'],
    ["state-a-disagreement-with-a-reason-and-a-request","表达不同意见时说清事情、理由和请求","说明发生的事情、自己考虑到的影响和希望怎么做。听到回应后再商量，讨论才会围绕原来的问题。",'twoWay','不同意见','讨论时间不够','我担心说不完','能再留一分钟吗'],
    ["help-a-peer-learn-with-a-concrete-next-step","给同伴一个能自己尝试的具体办法","先问卡在哪里，再给一个可试的小提示。说明怎么检查，请对方动手并听听还有什么困难。",'help','给出办法','我总找不到书','要试试分类吗','由对方自己分'],
    ["classify-relationships-by-how-they-form","根据形成依据区分血缘、地缘和业缘关系","社会关系可以依据亲属、居住联系、行业或职业联系等形成。同一对人之间可以同时存在多种关系，判断时要说明依据。",'branches','关系网络',['血缘','地缘','业缘'],[['亲姐姐',1],['邻居',2],['同事',3]]],
    ["express-independence-and-a-bounded-request-for-support","在同一件事中说明想自己决定什么、希望得到什么支持","想自己处理问题，也可能希望得到理解或建议。可以先说明愿意自己负责的部分，再提出有范围的请求，并与对方商量怎样配合。",'twoWay','独立与支持','我想安排周末','我担心漏掉任务','能帮我核对时间吗'],
    ["answer-the-reason-in-a-public-issue-debate","在公共议题辩论中针对对方理由核验证据","先把对方的主张和依据复述准确，再检查依据能否支持结论。观众投票、证据质量与争点的实质结论需要分别说明。",'archive','辩论依据','原始发言','对方理由','同期记录','事实依据','说话者动机'],
    ["give-a-classmate-a-turn-before-evaluating-their-idea","先保障同学表达的机会再判断意见的依据","课堂讨论可以先为每位想发言的人安排机会，再按事情的要求核对每种方案的理由。遇到说得慢的同学，可以请他慢慢说明或先说关键一点。",'stages','表达与判断',['请对方发言','复述原意','查理由证据']],
    ["apply-the-same-rule-to-the-same-relevant-circumstances","在相同条件下核对同一规则并尊重参与者","本页从同等情况同等对待与人格尊严讲平等。",'oneFactor','参与者对照',['身份','行为','标准'],[['甲','乙'],['同一行为','另一行为'],['同一标准','另作标准']],[1,0,1]],
    ["explain-how-friends-help-each-other-through-shared-work","从共同经历的记录说明朋友怎样互相支持","第44页正文谈到友谊中的理解、帮助与共同志趣。阅读栏用为对方翻译、协助写作等细节说明互相支持。",'together','合编校刊','补写说明','核对图注','完成校刊'],
    ["distinguish-friendship-criteria-approaches-and-gains","分清交友记录里的标准、方式和收获","第46页记录框分交友的标准、方式、收获三栏，要求结合三种信息反思交友情况。",'branches','交友记录',['标准','方式','收获'],[['看重守信',1],['约着练球',2],['学会等待',3]]],
    ["praise-a-duty-action-and-name-who-it-helped","夸值日同学时说出做了什么、帮助了谁","第28页同伴用实际提醒和主动整理夸奖值日生，并邀请学生说出自己想夸的做法。",'together','共同值日','整理桌椅','清理通道','方便同学通行'],
    ["give-a-specific-kind-response-to-a-peers-design","评价同伴作品时说出看见的亮点和可改处","印刷第10页用征询设计意见等场景练习尊重的表达，随后联系重视意见与关注需要。",'twoWay','作品反馈','图上标了方向','我容易读懂','能再补个图例吗'],
    ["describe-a-shared-interest-and-a-different-preference","在同一个共同点下说清各自的不同","第49页把同班同学比作同一棵树上的不同叶片，活动先比共同特征再看各自差异。",'wishes','故事分享','喜欢故事','动物故事','探险故事'],
    ["check-another-skill-before-judging-a-classmates-ability","看到一项不熟悉时再找同伴的其他本领","第50页用同学不熟悉电脑查资料的对话，提示还可了解他在其他方面的长处。",'wishes','多看本领','都能帮助小组','会画示意图','会讲解'],
    ["keep-a-way-back-into-a-shared-activity-for-a-peer","给暂时离开活动的同伴留出回来的一步","第54页故事写到同伴暂时离队时有伙伴陪同，随后再回队。题目迁移到校内不涉及伤病的临时离开情境。",'help','暂离活动','我想休息一会儿','需要留个位置吗','回来再自己选'],
    ["give-a-book-sharing-reason-linked-to-a-peers-interest-without-pressuring-them","按同伴的兴趣给阅读分享附上一条具体理由","本页在说学习进步的快乐后，邀请学生分享阅读体验并说明推荐理由。",'talk','推荐图书','我喜欢看动物','想看看这本吗','这里画了候鸟迁徙'],
    ["ask-for-the-observed-example-behind-peers-different-feedback","听到不同同伴反馈时，请各自举一个具体例子","活动园邀请他人指出优势，并把得到的反馈与如何发挥、改进的行动联系。",'talk','同伴反馈','我觉得还能改','能举个例子吗','按例子再核对'],
    ["respond-to-a-peers-question-in-a-way-that-invites-another-turn","先接住同伴的疑问，再请他把想法说下去","课文讨论怕被笑而不问，并写学生在受到鼓励后愿意说出疑问。",'talk','接住疑问','我觉得有点奇怪','你想从哪里说起','可以指着图讲'],
    ["choose-a-neutral-question-that-can-collect-a-teacher-s-own-story","给老师故事卡选择不预设答案的采访问题","本页提供采访提纲，鼓励通过老师自己讲的故事认识其日常工作。",'talk','老师故事','想了解您的课堂','您印象最深的事呢','我先听您说'],
    ["record-one-shared-interest-and-a-real-difference-without-ranking-classmates","说出同学一个共同点和一个不同点，不给同学排高低","本页用同一棵树的叶片类比班级既有共同点也有个体差异。",'wishes','同伴特点','喜欢运动','擅长跑步','喜欢跳绳'],
    ["invite-a-quiet-classmate-without-labeling-them-or-assuming-a-motive","给暂时少说话的同学留下自愿参与的办法","本页设置朋友变得少言和同伴节奏不同等情境，要求考虑如何继续相处。",'help','自愿参与','我暂时不想说','能用便签吗','可以晚点交'],
    ["name-what-classmates-did-together-in-a-shared-experience","讲同学相伴的经历时写出彼此做过什么","本页从学习、活动和分享情境回顾同学相伴经历。",'together','同伴经历','提醒带书','分享读书笔记','交流故事'],
    ["choose-help-and-role-relief-when-a-group-member-needs-support","同伴一时难继续时留陪伴、补分工并保留参与机会","阅读页用群体中互助的故事引出为什么要支持一时遇到困难的同伴。",'help','保留参与','我想缓一缓','先帮你记下吗','回来再分工'],
    ["compare-a-school-learning-claim-with-a-specific-collective-learning-example","回应学习场所的看法时找一个实际的共同学习例子","本页列举不同学习场所的看法，邀请学生讨论在集体中获得的经验。",'together','学习场所','图书角找资料','当场一起讨论','查清同一个问题'],
    ["make-a-courteous-refusal-with-a-classroom-boundary","有礼貌地表达不愿答应的理由和能做的事","原页讨论与人打交道时礼貌和界限可以并存，原创题改为班级用品与同学作业。",'twoWay','礼貌拒绝','今天要先回家','我怕赶不上车','明天再一起做好吗'],
    ["recognize-the-repair-that-made-a-forgiving-response-possible","从一次小过失中分清谅解和补救","谅解同伴偶然的过失，可以让合作继续。已经造成的不便仍需要当事人想办法弥补。",'stages','小过失',['听取说明','表达谅解','一起补救']],
    ["apply-the-same-forgiveness-standard-when-roles-are-swapped","交换位置后用同一标准看待无心的过失","如果希望自己的偶然过失得到谅解，也可以想一想，遇到别人犯同样的错时，自己的要求是否一致。",'oneFactor','换位判断',['人员','过失','标准'],[['自己','同伴'],['无心碰倒','故意破坏'],['先复原','直接责备']],[1,0,1]],
    ["pep-eight-upper-civility","沿一次文明沟通解释社区秩序怎样改善","倾听带来可以共同执行的安排，体现沟通减少冲突。",'stages','社区沟通',['描述影响','协商时段','回访变化']],
    ["pep-eight-upper-ceremony","联系对象和场合说明公共礼仪传递的价值","接待来宾和表彰志愿者有不同目的，都能通过礼仪传递价值。",'voice','公共礼仪','旁人正交谈',5],
    ["pep-eight-upper-patriotism","在网络表达中把爱国情感转化为理性行动","有据表达并倾听异议，能把关心国家的情感落实为负责的交流。",'stages','网络表达',['核实出处','理性表达','不攻击个人']],
    ["cultural-interpretation-check","遇到文化差异时先核实表达的语境","文化交流中，相同动作或措辞在不同场合可能有不同含义。把自己的理解当作假设，向当事人礼貌求证。",'talk','文化语境','我们说法不同','你那边怎么理解','先核实再判断'],
    ["family-conversation-time","把对屏幕占用相处时间的不满说成共同建议","教材让同学回想电子产品影响家人交流的场景。说出自己希望一起做的事，也听听家人的安排，再商量一段专心相处的时间。",'twoWay','屏幕时间','吃饭时都看屏幕','我想和家人聊聊','能留段聊天时间吗'],
    ["online-respect-repair","为不友善的留言道歉并改成具体建议","教材用网络留言的故事讨论语言带来的感受。发现自己的话伤人时，先停止传播，向对方说明错在哪里，再把意见改成具体建议。",'twoWay','留言改写','我刚才用了重话','我很抱歉','能一起改标题吗'],
    ["communication-next-step","按交往中的困难选择倾听、表达或帮助","单元导语把倾听、表达、互助和守信放在同伴交往中。",'branches','交往困难',['倾听','表达','帮助'],[['没说完',1],['想说明需要',2],['愿意求助',3]]],
    ["message-key-details","核对传话时有没有漏掉关键意思","教材用传话筒游戏引导大家用心听清要传的话。",'records','传话记录',['对象','时间','地点'],'小组成员','周三午后','阅读角'],
    ["listener-encouragement","用说话人前后的表现说明倾听带来的鼓励","教材写同学认真听演讲，台上的人从紧张慢慢变得自信。",'stages','倾听反馈',['先说一半','伙伴认真听','愿意继续说']],
    ["quiet-class-help","找出日常小事怎样帮助集体建立友谊","阅读角写杨帆到校早，主动为班级开窗，还帮助值日同学。",'together','日常友谊','补带公用笔','开放借用盒','互相照顾'],
    ["peer-support-gain","从同伴的做法和后来的变化看互助收获","教材写同学分享学习窍门、提醒伙伴做事周全等例子。",'together','学会方法','示范做标记','按标记整理','找资料更快'],
    ["friendship-after-spat","不让昨天的小摩擦挡住今天的互助","情境讨论里，同学想起昨天吵过架，又看到对方眼下有困难。",'help','过去的摩擦','今天有个困难','需要我们一起找吗','让他自己决定'],
    ["respect-teacher-daily","把对老师的尊重放进平常的小事","图中同学主动问好、帮老师做事，也认真完成自己的学习任务。",'talk','日常尊重','老师早上好','方便听我说吗','稍后再请教'],
    ["animal-story-clue","用一条小动物的特点和一件相处的事介绍它","小朋友介绍喜欢的动物，还让大家根据尾巴的样子猜一猜。",'records','燕子观察',['外形','地点','相处'],'叉状的尾','屋檐下','远远看飞行'],
    ["honest-and-kind","给朋友说真话时也说出可以怎样改","画面里的小朋友谈到画上的颜色，还准备提一个建议。",'twoWay','友善建议','稿子少了日期','我怕读者弄错','能在开头加上吗'],
    ["ask-dream-first","在采访中请身边人自己说出梦想","课文把丰收、用上新能源等愿望放在一起，请大家试着采访。",'talk','梦想采访','想听你的故事','你最希望做什么','可以自己选话题'],
    ["contradiction-support","给青春期的矛盾感受选择合适的支持","遇到既想独立又希望得到帮助的困惑，可以安排自己先试的一步，也可以向信任的人说明需要的支持。",'help','青春期感受','我有点矛盾','需要先听你说吗','由你决定说多少'],
    ["appreciation-and-distance","区分欣赏同伴的事实和未经证实的猜测","欣赏同伴的才能不等于已经确定某种亲密关系。对人际交往中的猜测要保持克制，尊重双方意愿。",'archive','欣赏与猜测','作品','认真修改','课堂记录','主动答疑','内心想法'],
    ["dignity-reasoned-response","用有理有节的话表明自己的尊严不可受损","面对贬低时可以明确指出不当之处，表达自己希望受到怎样的对待。维护尊严不需要贬低别人。",'twoWay','尊重边界','你用了我不爱的外号','我不舒服','请叫我的名字'],
    ["civil-life-mutual-care","用平等尊重解释家庭成员间的相互关爱","阅读教材中的家庭关系材料，可以从相互帮助、尊重意愿和共同参与出发，说明良好家风怎样体现于日常生活。",'together','家庭照护','听家人需要','分担收拾','相互关心'],
    ["conflict-deescalation-message","用具体可行的行动写提醒同伴化解摩擦的短句","一次无心碰撞也可能引起争执。可以先停下争吵、核实经过，再通过道歉、协商或求助避免冲突升级。",'twoWay','化解摩擦','刚才两人抢着说','我没听清','一人讲完再换好吗'],
    ["new-demands-opportunities","从同伴对话中区分新要求和新机会","科目增多会带来学习安排的新要求，社团活动也能提供探索机会。同学对同一阶段的不同体验可以同时成立。",'branches','新起点',['新要求','新机会'],[['独立整理',1],['社团活动',2],['安排时间',1]]],
    ["support-networks-in-context","把家人老师与同伴的支持按场景记下来","成长离不开身边人的陪伴。整理一段回忆时，可以标出谁在什么场景提供何种支持，以及自己后来发生的变化。",'branches','支持网络',['家人','老师','同伴'],[['家庭陪伴',1],['课堂讲解',2],['伙伴提醒',3]]],
    ["meet-teachers-through-stories","用一段真实经历向新同学介绍老师","介绍老师时可以选取一次交往，写清老师的行动及影响。转述老师的话要分清讲述者与经历者。",'records','一次课堂经历',['处境','行动','变化'],'不敢发言','老师留时间','我讲完想法'],
    ["teaching-and-character","从同一课堂事例区分传授知识与引导品行","教师既会帮助学生掌握知识，也会在学习活动中引导学生养成良好品格。举例时要说明是哪项行动发挥了哪种作用。",'branches','课堂行动',['知识','品行'],[['看刻度',1],['如实记录',2],['核对单位',1]]],
    ["teacher-student-reciprocity","从师生互动中找出相互促进的两面","师生共同探讨问题时，学生可以获得新的理解，教师也能从学生的提问中改进教学。要分别找出双方的变化。",'together','师生相长','提出疑问','补充例子','理清题意'],
    ["friendship-through-change","用前后两件小事说明朋友怎样逐渐熟悉","共同学习和生活让人们有机会从陌生走向熟悉。描述友谊变化时，要提供前后可以比较的交往细节。",'stages','熟悉伙伴',['初次问好','合做任务','主动交流']],
    ["care-without-demand","关心朋友时分清愿意倾听与追问隐私","朋友暂时不愿讲述烦恼时，可以表达关心并给他时间。未经同意向他人转述私人信息可能让朋友更不自在。",'help','朋友的空间','有件事不想细说','只听你想说的吗','不追问细节'],
    ["friendship-with-principles","区分帮助朋友与迁就不当请求","珍惜友谊也需要坚持原则。面对不合适的请求，可以拒绝其中不妥的部分，同时提出真正有助于解决问题的办法。",'talk','不迁就','想抄现成答案','一起看看卡点吗','可以解释题意'],
    ["book-share","向同伴介绍自己喜欢读的一本书","分享读书的快乐，可以介绍书中吸引自己的内容，也可以想一想同伴喜欢了解什么。",'talk','说说一本书','我喜欢探险故事','要听简介吗','可以先看路线图'],
    ["welcome-questions","让同伴放心说出课堂疑问","有的问题看起来很简单，对提问的人却很重要。耐心听完、认真回应，可以让同伴更愿意继续发问。",'help','课堂疑问','我怕问错','先一起整理问题吗','你选择举手时间'],
    ["together-like-music","借合奏说明不同同伴怎样配合","一个个音符配合起来可以组成乐曲。班级里同学做不同的事，也需要听一听别人，按约定接好自己的部分。",'together','合奏配合','看统一提示','等同伴准备','同步进入'],
    ["pep-one-lower-play-tip","把游戏点子说给伙伴听并做给伙伴看","页下有孩子在格子旁说起新玩法。分清分享东西和分享点子，再试着把游戏动作讲清。",'stages','游戏分享',['说新玩法','做一次示范','邀请伙伴试']],
    ["school-life-shared-award","从班级奖状追到台前台后同学的付出","活动园用奖杯引出全班怎样取得荣誉。除了台前的同学，也可以找一找排练、准备和整理时有人做过哪些事。",'together','集体荣誉','台前讲解','幕后整理资料','完成班级展示'],
    ["school-life-collective-change","用同伴的一次帮助说明自己后来学会了什么","单元导语提到老师、同学和校园活动。说自己在集体里长大了，可以先讲谁做了什么，再讲自己后来能做什么。",'stages','一次帮助',['请教整理','观察示范','独立再做']],
    ["global-classroom-unseen-care","从一件习以为常的小事认出值得尊重的人","列出自己敬重的人时，可以沿着每天用到的物品想想，还有谁在大家看不见的时候付出了劳动。",'together','身边劳动','整理公用书','归还原位置','方便下一位'],
    ["global-classroom-kind-boundary","面对不合适的要求时既保持和气又表明界限","好脾气的故事提醒我们，愿意与人和睦相处，也可以把受到的困扰直接说出来。",'twoWay','和气拒绝','你让我替你署名','我不愿意','可以一起补做吗'],
    ["global-classroom-noticed-respect","从自己的被尊重经历中提取可以回赠他人的行动","先回想一次自己被同伴认真对待的经历，说出当时的感受，再想怎样给别人相似的机会。",'stages','回赠尊重',['别人耐心听','我感到安心','也让对方讲完']],
    ["global-classroom-quiet-correction","调整公开提醒方式给犯小错的同学留体面","看看故事里迟到的同学有怎样的心情。班级既要维护共同约定，也可以修改令人难堪的提醒方式。",'talk','私下提醒','我看到一处小错','能私下说吗','一起把它改好'],
    ["global-classroom-fable-pause","将宽容城的虚构景物对应到平息争执的做法","宽容城的景物各有寓意。把幻想中的景点换成普通教室里的一个动作，看看原有寓意还能不能看出来。",'stages','静心泉的作用',['暂停争论','慢慢平静','再听双方']],
    ["global-classroom-both-roles","交换犯错者与受影响者的位置理解原谅","每个人都可能有出错的时候。把同一件事从受到影响和正在道歉两边分别想一遍，看看原谅能起什么作用。",'oneFactor','原谅与换位',['视角','事情','补救'],[['犯错者','受影响者'],['同一小错','另一事件'],['愿意修补','未处理']],[1,0,1]],
    ["global-classroom-unheard-view","在多数人意见明确后给不同看法留下表达机会","班级中兴趣和观点有差别。遇到少数同学持不同看法时，可以检查讨论有没有认真听到他们的理由。",'talk','多数与少数','还有不同意见吗','愿意讲讲理由吗','再留一轮发言'],
    ["five-four-six-lower-fair-request","把噪声争议改写成兼顾双方的请求","广场上的健身活动与邻居的休息需要发生冲突，教材列出不同的解决想法。",'twoWay','噪声协商','晚上声音传过来','我难以休息','能提前练习吗'],
    ["return-a-school-greeting","听清谁在打招呼，再回应对方","别人叫的是你的名字。回答时，看看对面是谁，可以叫对方的名字或称呼，再问好。",'talk','早晨问好','老师先向我问好','是在和我说吗','林老师早'],
    ["choose-a-safe-way-to-express-upset","在不伤人的前提下表达不开心","先认出自己的感受，可以暂停、向信任的人诉说，或用适合自己的活动平复情绪。",'mood','说出不开心','轮到我时下课了','还想继续','我不开心','下次先给我时间'],
    ["name-an-emotion-and-choose-a-calming-step","辨认情绪并为对话选一个适当时机","先察觉身体和说话的变化，给自己平复的时间，再用不伤人的说法说明感受和事情经过。",'mood','对话时机','讨论被打断','他也许着急','我有点气','稍后再聊'],
    ["pause-before-responding-to-an-unintentional-error","先调节情绪再核实无心之失和有意行为","感受和行动可以分开。通过暂停、询问和事后回顾，可以练习在有压力时仍表达具体需要。",'mood','核实误会','水杯被碰倒','也许没看见','我有些烦','先问发生了什么'],
    ["setback-reappraisal-and-test","把一次挫折拆为情绪、事实和下一步尝试","情绪可以先缓和，再分析阻碍。对可改变的环节提出小调整，并依据下一次记录检验效果。",'mood','再试一步','这次没投中','可能方向偏了','感到失落','下次先看目标'],
    ["distinguish-an-emotional-trigger-from-the-need-behind-it","先描述触发情绪的事件，再核对背后的需要","同一件事可能让不同的人有不同感受。了解情绪时可以描述刚发生的事，听取当事人的说明，并把对需要的推测作为可以修正的问题。",'mood','事件与需要','我说话时被打断','希望被听完','有点委屈','轮流说'],
    ["choose-a-first-speaking-step-for-a-stated-hesitation","从具体顾虑选择一个能开始表达的办法","先想一想，自己卡在还没想好内容、对同伴不熟，还是担心受到评价。可以先写一句想说的话、与熟悉的同伴练习，或请主持人留一轮发言时间。",'help','开始表达','我担心忘词','写几个提示词吗','自己决定何时说'],
    ["check-an-uncertain-intent-before-responding-to-an-unwanted-result","遇到不快时区分已经发生的结果和未知意图","教材给出拥挤车厢同一件事的多种解释和回应，要求比较不同做法的后果。",'branches','结果和意图',['已知','待核'],[['杯子倒了',1],['他故意的',2],['桌上有水',1]]],
    ["separate-a-feeling-from-a-checkable-cause-in-a-learning-block","把着急的感受与能核对的卡点分别记录","活动页先识别遇到困难时的心态，再找原因、想办法。",'mood','任务卡点','最后两题没做完','时间不够了','有点着急','先找卡住的题'],
    ["study-pressure-task-evidence","把毕业季的担忧转成可调整的任务安排","面对集中复习，先区分尚未完成的具体任务和对结果的猜测。结合实际时间安排小目标，随后按完成情况调整。",'stages','毕业季任务',['写下担忧','拆成小任务','每周调整']],
    ["family-interview-feeling","在家人讲述中分清事情和当时的心情","教材请同学听听家人曾为自己操心的事和当时的心情。",'records','家庭故事',['事件','感受','来源'],'第一次转学','有些担心','家人讲述'],
    ["name-kind-of-joy","说清快乐来自进步、分享还是创造","小朋友讲了自己有进步、给大家讲故事和亲手做礼物的快乐。",'branches','快乐来源',['进步','分享','创造'],[['独立完成',1],['分给伙伴',2],['设计卡片',3]]],
    ["growth-mixed-feelings","在一段成长叙述中辨认两种并存的感受","青春期的变化既会带来期待，也会带来困惑。同一件事从不同角度看，可能引起不同的感受。",'wishes','并存的心情','面对新班级','期待认识朋友','担心不熟悉'],
    ["growth-change-records","区分成长记录中的身体变化与心理体验","成长日记可以同时写身体上的变化和内心的体验。描述时分清看得见的事实和自己对这些事情的感受。",'branches','成长记录',['身体','心理'],[['身高变化',1],['心里紧张',2],['期待独立',2]]],
    ["name-emotion-from-clues","把事件和由此产生的情绪分开描述","一句经历中可以同时包含发生的事情、身体表现和情绪。说清哪一部分是感受，有助于理解自己的反应。",'mood','区分事件与情绪','比赛失误','希望做好','有些懊恼','再练一次'],
    ["emotion-shift-context","沿事件顺序梳理短时间内的情绪变化","青春期的情绪可能随情境迅速变化。按时间把事情和感受配对，比给一个人贴固定标签更能说明变化。",'stages','心情变化',['等待时紧张','尝试后放松','结束后开心']],
    ["event-and-interpretation","比较同一事件下不同想法和情绪","外部事件会影响情绪，个人的理解和期待也会影响情绪。对比记录时应同时写清发生了什么和当事人怎样想。",'table','同一件事',['同学甲','同学乙'],['想法','心情'],[['有机会练习','期待'],['怕自己忘词','担心']],0,0,'固定一个栏目再换一行。'],
    ["express-without-blame","表达情绪时说清感受和可协商的请求","情绪表达会影响身边的人。可以描述具体事件、自己的感受和希望对方怎样配合，避免用指责代替沟通。",'twoWay','可商量的请求','玩具还未归还','我有些着急','能说个归还时间吗'],
    ["lasting-feeling-and-choice","从连续选择中辨认较稳定的情感","较稳定的情感会影响人们对事情的看法和选择。辨认责任感或归属感时，可以查看不同时间的连续行动。",'archive','稳定情感','本次记录','主动关心','连续日志','多次照顾','永久不变'],
    ["turn-frustration-into-adjustment","把挫折感转化为一次有针对性的调整","遇到挫折可以承认失落，找出能改进的部分，再尝试一种新做法并记录结果。",'mood','一次挫折','比赛没完成','时间用多了','感到遗憾','下次分段练习'],
    ["dignity-versus-applause","区分自我尊重和对外部掌声的依赖","尊重自己意味着珍视人格和价值。外界评价可以作为了解自己的参考，不能单凭是否获奖断定一个人有没有价值。",'table','自我尊重',['自己的行动','外部反馈'],['例子','来源'],[['持续努力','自己'],['观众鼓掌','别人']],0,0,'固定一个栏目再换一行。'],
    ["home-as-belonging","从牵挂和回应理解家的情感意义","家的意义可以从成员间的相互惦念和照顾中体会。表达感谢时，说明对方具体做了什么会让心意更清楚。",'together','家的牵挂','询问是否到家','报平安','让彼此安心'],
    ["optimism-with-action","从挫折后的连续行动辨认乐观向上","乐观向上可以表现为承认困难、看到改善可能并采取行动。分析人物时，需要找到材料中实际作过的努力。",'stages','挫折后的行动',['找到原因','修改方法','再次尝试']],
    ["pep-one-lower-first-moment","用一件入队时的事说出自己的心情","图中有系上红领巾、宣誓和第一次敬队礼的画面。试着从一个小动作讲自己那时的心情。",'records','入队故事',['事件','心情','原因'],'参加仪式','高兴','有了新责任']
  ],{talk,voice,together,twoWay,table,branches,help,archive,stages,oneFactor,wishes,records,mood});


  // Workload bars count sample items only. They do not score a person's effort.
  const joint=(title,job,unit,total)=>['在“'+job+'”分工图上拖动两人的承担量，再试着暂停甲的参与。每格一'+unit+'，蓝绿同时占用的格只算一次。',[R('甲承担',0,total,Math.floor(total*.7),unit),R('乙承担',0,total,Math.floor(total*.2),unit),C('交接',['共同承担','甲暂时缺席'])],([n,m,k])=>{
    const a=k?0:n,b=total-m,miss=Math.max(0,b-a),cross=Math.max(0,a-b),count=total-miss;
    return [head(title+' · '+job)+avatar(37,78,blue,k?2:0)+avatar(322,78,teal,0)+
      repeat(total,i=>{const x=68+i*225/total,w=222/total-2;return rect(x,58,w,42,fog,5)+(i<a?rect(x,58,w,20,blue,4):'')+(i>=b?rect(x,80,w,20,teal,4):'')})+
      tag(180,124,miss?'待接手 '+miss+unit:cross?'重复 '+cross+unit:'正好分完',194,miss||cross?peach:mint)+track(0,n,total,40,154,280)+track(1,m,total,40,184,280),
      '甲计划 '+n+unit+(k?'，现缺席':'')+'，乙承担 '+m+unit+'。覆盖 '+count+' / '+total+'。'+(miss?'还有 '+miss+unit+' 无人负责，需商量交接。':cross?'有 '+cross+unit+' 重叠，先核对分界。':'覆盖了本次分工，还应确认双方意愿与能力。')];
  }];
  const pledge=(name,promise,notify,repair)=>['查看“'+promise+'”这项约定。拖动实际完成时点，切换通知时间与补救记录。比较是否如约与是否妥善处理两个判断。',[R('完成时点',0,6,5,'格'),C('通知',['未通知','事前商量','到时后说明']),C('补救',['无记录',repair])],([n,k,j])=>{
    const x=39+n*47;
    return [head(name+(j?' · 已记补救':' · 暂无补救'))+tag(180,56,promise,248,mint)+line(39,110,321,110,slate,2)+repeat(7,i=>tap(0,i,dot(39+47*i,110,6,i===3?rose:fog)))+
      line(180,87,180,127,rose,2)+words(180,146,'原定时点',95,rose)+pin(x,111,n>3?orange:teal)+
      (k?tag(k===1?86:274,87,k===1?'先说明':'后说明',90,sky):'')+track(0,n,6,39,178,282),
      (n>3?'比约定晚 '+(n-3)+' 格。':n===3?'如期完成。':'提前 '+(3-n)+' 格完成。')+['未留说明。','事前商量“'+notify+'”。','原定时点后才说明。'][k]+(j?'有补救“'+repair+'”，仍要核查实际结果。':n>3?'应商量怎样降低对方的损失。':'无需凭空推断补救。')];
  }];
  const ledger=(name,thing,need,price,bulk,deal,limit)=>['比较单买与整包买“'+thing+'”。拖动已有数量和预算，对照缺口、总价和多买的数量。示例价格仅供本题计算。',[R('已有',0,need,0,'件'),R('预算',0,limit*2,limit,'元'),C('方案',['按需买','只买整包'])],([n,m,k])=>{
    const req=need-n,bags=Math.ceil(req/bulk),cost=k?bags*deal:req*price,qty=k?bags*bulk:req;
    return [head(name+' · 需要 '+need+' 件'+thing)+repeat(need+bulk-1,i=>{const span=313/(need+bulk-1);return rect(23+span*i,50,span-4,29,i<n?sea:i<qty+n?i<need?teal:orange:fog,5)})+
      tag(93,104,'单件 '+price+' 元',148,!k?mint:paper)+tag(265,104,bulk+' 件 '+deal+' 元',150,k?mint:paper)+
      words(180,149,'需付 '+cost+' 元 · '+(cost>m?'超出':'余下')+Math.abs(cost-m)+' 元',310,cost>m?rose:forest)+track(1,m,limit*2),
      '还需 '+req+' 件，'+(k?'买 '+bags+' 包':'单买 '+req+' 件')+'，共 '+cost+' 元。预算 '+m+' 元，'+(m<cost?'超支 '+(cost-m):'剩余 '+(m-cost))+' 元。'+(qty>req?'橙色多出 '+(qty-req)+' 件，先看有无用途。':'没有多买。')];
  }];
  const kinship=(title,a,b,aAct,bAct)=>['沿箭头追踪家庭关系，选择行动的发起者，再切换记录的行动。核对本图两条示例分别由谁向谁作出。',[C('行动方',[a,b]),C('行动',[aAct,bAct],1)],([i,j])=>[
    head(title)+avatar(60,83,teal,0,1.32)+avatar(298,83,plum,0,1.32)+arrow(i?249:109,84,i?109:249,84,i===j?teal:orange,4)+
    repeat(2,k=>tap(0,k,tag(61+237*k,133,[a,b][k],112,i===k?mint:fog)))+choose([aAct,bAct],j,1),
    [a,b][i]+' → '+[a,b][1-i]+'，所选行动为“'+[aAct,bAct][j]+'”。'+(i===j?'与示例方向相符。':'与这条记录的承担者不符，试反转箭头。')]];
  register([
    ["describe-a-problem-to-a-suitable-helper","找合适的人把需要的帮助说清楚","说明在哪里、遇到了什么，并向能处理此事的人求助，得到帮助后表示感谢。",'records','求助便条',['困难','对象','请求'],'不会看课表','班主任','请示范读当天安排'],
    ["budget-for-need-before-promotion","按需要和预算比较促销选项","先列需要的物品和预算，再比较总支出、已有物品及剩余物的用途。",'ledger','文具促销','本子',5,4,3,10,18],
    ["adapt-courtesy-to-a-public-setting","选择兼顾公共空间中他人的礼仪","公共场所里的声音、通道和位置会影响其他人，表达自己的需要时也要给别人留出空间。",'voice','公共空间','有人正安静阅读',7],
    ["care-for-life-and-everyday-work","从日常照护与劳动的实际作用说明生命价值","说明行动照顾了谁、改变了什么。比较不同分工的贡献，也要关注劳动者自身的休息与健康。",'table','照护与劳动',['照料者','清洁员'],['照顾对象','变化'],[['幼儿','有人陪伴'],['居民','通道整洁']],0,0,'固定一个栏目再换一行。'],
    ["match-a-childrens-day-activity-to-a-need","从儿童节活动看见孩子得到的关心","儿童节可以一起庆祝，也可以为别的孩子提供阅读、游戏或参加活动的机会。看清实际做了什么，才能说清帮到了什么。",'archive','儿童节','开放通知','可借图书','参与记录','一起游戏','所有人都到场'],
    ["agree-on-sharing-while-respecting-the-owners-choice","先问对方，商量怎样分享","分享可以是借用、一起看，或教给别人一个方法。物品的主人可以说明能否借出，双方再选都愿意的办法。",'talk','商量分享','这本书还在读','读完愿意交换看吗','我们约个时间'],
    ["offer-help-that-preserves-choice-and-dignity","提供帮助前询问意愿，保护对方的体面","留意需要并不等于知道该怎么帮。先问能否帮忙、希望怎样帮，听到拒绝就尊重决定。可以低声提出帮助，让当事人选择。",'help','体面地帮助','这段我看不清','要一起看大字版吗','让他自己选'],
    ["distinguish-helping-a-friend-from-covering-up-a-mistake","帮朋友承担和改正错误","友谊包含关心和诚实。先看请求会不会伤害别人或破坏约定，再想怎样陪朋友说明事实、承担责任和补救。",'talk','一起承担','记录漏了一项','一起向老师说明吗','各自补上漏项'],
    ["sustain-effort-by-adjusting-practice","遇到困难时调整练习方法并持续检验","坚持包括找出具体难点、练习薄弱步骤、适时求教。比较改变做法前后的结果，能检验努力是否让自己有了进步。",'stages','练习修正',['记录难处','改用分段练习','同任务复查']],
    ["check-a-product-using-the-display-sample","查看样品时兼顾自己的需要和其他顾客","购物时可以先说明要核实的功能或尺寸，分清可供试用的样品与待售商品。两者型号或规格不同时，应问清差异再作决定。",'talk','查看样品','别人也想试用','我试好就交给你行吗','我们按次序看'],
    ["match-a-practice-plan-to-an-observable-service-skill","用可观察练习验证服务前需要掌握的能力","本页把增强本领与承担社会服务联系起来，提供先学习再应用的学习目标。",'stages','服务前试练',['模拟引路','请同伴试走','修正指向']],
    ["choose-a-shared-decision-criterion-without-ranking-tastes","分清各自的喜好和需要共用的选择标准","教材用同伴围绕喜爱的游戏起争执的对话，邀请分辨兴趣差异与哪些问题需要讨论。",'wishes','共选读物','爱读书','童话','科普'],
    ["recognize-new-courteous-speaking-as-learned-ability-from-an-observed-change","用前后两次说话方式说明交往本领也能学","图文将计算、手工和交往方式并列，说明本领不限于课内知识。",'table','两次说法',['之前','练习后'],['说法','反馈'],[['赶快让开','对方困惑'],['请让我取书','听清需要']],0,0,'固定一个栏目再换一行。'],
    ["state-what-has-been-tried-and-the-exact-sticking-point-when-asking-for-help","请求帮助时先说已试过什么和卡在哪一步","本页在几种不同学习困难中邀请学生回想当时的应对。",'records','求助记录',['已尝试','卡点','请求'],'对过目录','找不到页码','请示范找一篇'],
    ["connect-a-teacher-s-help-to-the-next-step-a-child-could-take","把老师的帮助和之后自己能做到的一步连起来","本页邀请学生回想学习、生活中得到老师帮助的具体经历。",'together','帮助与成长','示范查字典','独立查新字','完成阅读'],
    ["link-a-reported-care-action-to-the-specific-need-it-met","把照顾者做的事与当时需要分别登记","活动园让学生从日常生活的具体行为认识照顾和支持，记录可从一个小片段起步。",'records','照护记录',['当时需要','谁在做','具体行动'],'雨天缺伞','家人','送来雨具'],
    ["pep-eight-upper-tact","让说话方式和举止都符合交往场合","转身、倾听和回应能让礼貌用语落实在举止上。",'voice','场合与举止','旁人正在听讲',6],
    ["pep-eight-upper-kindness","用双方回应说明陌生人之间的友善如何传递","致谢、再帮助别人有明确记录，动机和长期结果不能凭空补写。",'together','善意接力','指明方向','道谢并为人让路','方便彼此'],
    ["pep-eight-upper-aid","按实际困难区分物质帮助、精神关怀与道义支持","澄清误解是在道义上支持同伴，安慰则照顾他的情绪。",'branches','帮助的方向',['物质','关怀','道义'],[['补齐文具',1],['倾听安慰',2],['澄清误会',3]]],
    ["pep-eight-upper-consistency","用相同情形下的判断标准识别国际交往中的双重标准","仅因强弱改变同一要求的适用，就是这里要辨认的双重标准。",'oneFactor','同例同尺',['参与方','情形','标准'],[['甲方','乙方'],['同项义务','另一事项'],['相同','改变']],[1,0,1]],
    ["pep-eight-upper-public-duty","从驻守故事中分清环境困难和履职意义","具体事例才能把艰苦环境与长期履职的意义联系起来。",'records','驻守故事',['环境','行动','意义'],'交通不便','轮班值守','守护边境'],
    ["growth-self-and-help","在成长故事里说清自己能做的事和需要的帮助","单元扉页把认识自己、爱护自己和学会保护自己联系起来。遇到困难时，可以先说明已经做了什么，再说希望谁怎样帮忙。",'records','成长档案',['会做','尚需帮助','下一步'],'整理书包','安排时间','试列清单'],
    ["empathy-not-identical","把体验活动的感受和真实经历分开","教材邀请同学用体验活动体会家人的辛苦。分享时可以说出自己注意到的困难，也要承认短时间的感受不能代表别人的全部经历。",'archive','短时体验','活动记录','体验时长','自述','当时感受','他人全部经历'],
    ["accept-help-strength","说明有长处的人也会需要帮助","教材展示有同学因自己表现优秀就觉得用不着别人帮忙。",'help','互相学习','跑得快但不会画图','要我演示吗','请他自己练'],
    ["quote-and-interpretation","在交流中分清引用原话和自己的理解","活动园列出多句摘录，请学生选择其中一句谈理解。教材活动把发展理念与交流理解联系起来。解释教育、环境等主题时应标明出处，把自己的生活例子另列。",'branches','发言整理',['引用','我的理解'],[['逐字摘录',1],['推测心情',2],['解释原意',2]]],
    ["teacher-day-date","给教师节的祝福配上合适的日子","课文写出教师节的日期，图中有给老师送祝福的活动。",'table','节日祝福',['教师节','儿童节'],['日期','祝福对象'],[['9月10日','老师'],['6月1日','小朋友']],0,0,'固定一个栏目再换一行。'],
    ["neighbors-warm-memory","从身边人的一次帮助说出自己的感受","课文请大家分享理发师、快递员、邻居等身边人带来的温暖。",'mood','受到帮助','同学替我捡起书','被留意到','很温暖','说声谢谢'],
    ["positive-feeling-through-care","在互相关心的经历中看见双方感受","关心他人可以从询问需要开始。记录帮助过程时，既要看对方获得什么，也可以留意自己参与后的感受。",'together','互相关心','倾听后很安心','陪伴后很欣慰','度过难关'],
    ["personal-effort-public-service","从人物选择说明个人信心如何支持公共贡献","介绍奋斗故事时，要说清人物面对什么困难、相信什么、采取何种行动以及行动惠及了谁。",'stages','信心与贡献',['确认专长','主动试做','为大家服务']],
    ["people-first-needs","从使用者实际困难判断服务能否利民","理解利民思想可以从具体服务入手，先问谁有何困难，再看措施能否改善他们的生活。",'table','服务匹配',['入口有台阶','标识较小'],['使用困难','可改进'],[['推车通行','增设坡道'],['读字吃力','放大文字']],0,0,'固定一个栏目再换一行。'],
    ["classic-source-interpretation","用诗句中的对象说明诗人所关心的事","读经典时可以关注诗人为何叹息、为谁牵挂，用原作中的对象和语气说明理解，再思考今天能做的事。",'records','诗中牵挂',['对象','线索','当下联系'],'受冻的人','感叹寒冷','关注有需要者'],
    ["integrity-without-supervision","从无人监督时的选择理解内心准则","坚守准则要看是否在没有旁人提醒时仍约束自己的行为。判断前可以核对物品归属和自己有无使用许可。",'oneFactor','内心准则',['监督','物品','选择'],[['有人在','无人在'],['遗失物','赠品'],['交还','私留']],[1,0,1]],
    ["long-term-community-effort","以持续解决实际困难说明自强的社会意义","人物事迹的社会意义既要看本人怎样坚持，也要看长久的努力是否帮助他人解决了具体问题。",'stages','持续解决',['路线不清','持续改图','访客能找到']],
    ["friendship-mutual-willingness","从双方主动付出看友谊怎样发展","友谊能给人温暖，也需要彼此真诚地付出。记录一段友谊时，可寻找两个人分别主动关心对方的细节。",'together','友谊发展','主动邀请','分享新玩法','找到共同爱好'],
    ["new-friend-opening","给初次交往留下自愿回应的机会","主动表达善意可以打开交往的机会，也需要尊重对方是否接受。一次友善帮助不意味着对方必须立刻成为好友。",'talk','初次认识','刚转来还不熟','愿意一起玩吗','你想好再来找我'],
    ["safety-as-precondition","理解活动开始前必须满足的条件","开展活动既有想实现的目标，也有必须满足的安全条件。读活动通知时要保留这些前提，不能只转述时间和项目。",'checkList','活动前核查',['场地可用','有人负责','材料齐备'],[1,2,0]],
    ["personal-strength-social-need","在个人擅长的事和社会需要之间找联系","选择人生目标既可以思考自己的兴趣、能力，也可以了解周围人实际需要的帮助，寻找二者能结合的方向。",'table','专长与需要',['擅长画图','表达清楚'],['公共需要','能做什么'],[['指路','绘路线图'],['导览','讲解展品']],0,0,'固定一个栏目再换一行。'],
    ["individual-public-aspiration","联系时代需要理解人物选择的事业方向","阅读人物故事时，可先查当时社会需要什么，再看人物怎样运用自己的专长回应需要，避免只写抽象赞语。",'records','人物与时代',['时代需要','专长','事业'],'粮食生产','农业研究','投身农业'],
    ["teacher-memory","讲清老师帮助自己的一个难忘片段","和同学分享师生故事时，可以先说当时遇到的事情，再讲老师做了什么和自己的感受。",'records','师生片段',['困难','老师怎么做','后来'],'上台紧张','陪我排练','完成介绍'],
    ["quiet-help","从默默做的小事发现关心他人的行动","有些帮助很平常，也没有人当场表扬。留意事情的前后变化，可以看出这些行动给别人带来的方便。",'archive','默默关心','交接记录','补备雨具','借用记录','解决急需','人人知道'],
    ["help-with-respect","把帮助变成对方愿意接受的方式","关心别人时，可以先了解他真正需要什么，再和他商量怎样做。说话时也要照顾对方的感受。",'help','调整帮助','我想先自己试试','需要时再叫我好吗','只示范开头'],
    ["needs-and-provision","用生活实例同时说明需要变化与发展差距","解释社会主要矛盾时，既要关注人们对美好生活需要的变化，也要看发展中的不平衡和不充分体现在哪里。",'table','服务发展',['过去','现在'],['新需求','供给状况'],[['就近阅读','村里有书屋'],['数字借阅','部分未开放']],0,0,'固定一个栏目再换一行。'],
    ["varied-needs","从生活事例辨认需要的多样化","生活改善后，人们除了关注物品是否充足，还会关心公平、环境、公共参与等。不同诉求要按具体内容归类。",'branches','多样需要',['物质','文化','环境'],[['生活用品',1],['社区阅读',2],['洁净街道',3]]],
    ["pep-one-lower-need-clue","从伙伴说的话里听出他遇到的困难","图上有水彩笔没水、鞋带不会系等不同情形。先听清困难，再想谁能帮上一点忙。",'talk','倾听难处','我总找不到这一页','是页码不清吗','一起看看目录'],
    ["pep-one-lower-kindness-chain","认出得到帮助后又去帮助别人的人","雨中连环画先画大哥哥给孩子遮雨，又画孩子和同伴一起撑伞，关注帮助如何传下去。",'together','关爱接力','甲教乙认路','乙再帮丙指路','传递帮助'],
    ["school-life-empathy-limits","说清短时体验能帮助理解什么、还不能知道什么","活动园用日常动作引导学生体会照顾者曾遇到的不便，也提出如果持续时间更长会怎样。可以只读材料和同学的记录来讨论。",'archive','体验边界','体验日记','短时感受','访谈记录','个人讲述','所有人的感受'],
    ["five-four-six-lower-listen-reply","结合孩子说的难处辨认关爱的回应","亲子对话展示了成年人怎样陪孩子回顾问题并一起寻找改进办法。",'talk','回应难处','课间没人一起玩','想一起找伙伴吗','下课一起试试'],
    ["commitment-communicate","在无法兑现承诺时及时说明并补救","承诺遇到变化时，可以及时告知对方真实情况，说明受到的影响，并商议合理的弥补办法。",'pledge','约定变动','按时归还书','晚一点行吗','另借一本给对方'],
    ["apply-fairness-and-trust-to-a-shared-decision","用公正和诚信解释共同决定","公正要求对相同情形使用同一规则，诚信要求如实记录、按约定承担责任。",'checkList','共同决定',['规则公开','如实计票','按约执行'],[1,1,2]],
    ["correct-an-untrue-account-and-repair-its-effect","遇到说错或隐瞒的事实，主动说明并补救","先把自己知道的事实说清楚。已经说错时要告诉受影响的人哪句话要改，再想能怎样补救。",'stages','改正记录',['发现说错','如实告诉对方','补正原记录']],
    ["pair-a-service-task-with-the-specific-person-and-commitment","用任务单对应责任人、承诺和交接结果","本页生活观察表把活动、任务及个人承担的责任分列。",'records','任务交接',['责任人','承诺','交接'],'资料员','课前交图','对方确认收图'],
    ["arrange-a-personal-schedule-without-losing-a-shared-duty","在个人安排变更后及时处理共同任务的交接","本页用合理规划时间、个人事务和班级劳动并举说明不同层次的责任。",'pledge','共同任务','放学前交图','能换人交接吗','请同伴转交'],
    ["write-an-honest-review-when-praise-earns-a-reward","有奖励诱因时用亲见事实写有限评价","教材案例围绕好评换优惠讨论公共评价是否真实，并引出共同制定诚信公约。",'archive','评价范围','亲自试用','本次手感','奖励说明','有赠品','长期很耐用'],
    ["fivefour4-class-check-a-role-promise-against-time-and-service","用值勤时间与服务对象检查竞选承诺能否落实","纸面讲解匹配时间和服务范围，协作部分也被明确标出。",'checkList','值勤承诺',['时段有空','可到岗位','能服务对象'],[1,0,1]],
    ["pep-eight-upper-fidelity","对照说过的话和实际行动判断是否守信","履约要覆盖校对、反馈和时间，仅说看过仍不充分。",'pledge','守信核对','按约送材料','可以改时间吗','补送并确认'],
    ["pep-eight-upper-promise","把量力承诺与无法如约时的补救分开","主动沟通并努力补救能减少失约对共同工作的影响。",'pledge','量力安排','轮到我时值日','可否调班','与同伴换班补值'],
    ["pep-eight-upper-records","珍惜诚信记录时区分如实更正和掩盖差错","真实报告结果、标明解释依据，才能让他人复查。",'branches','记录处理',['主动更正','掩盖差错'],[['说明遗漏',1],['删除原记录',2],['留痕补注',1]]],
    ["pep-eight-upper-reciprocity","从他人尽责带来的便利推到自己能够承担的责任","各自负责不同一环，准确反馈有助于后续供应。",'together','尽责接力','管理员整理书架','借阅者原位还书','方便下次查找'],
    ["pep-eight-upper-discipline","以保护群众利益的细节解释纪律与信赖的联系","把维护群众利益的细节写出来，能说明良好作风怎样赢得信赖。",'stages','纪律与信赖',['遵守约定','保护群众利益','得到信任']],
    ["disclose-missing-detail","从明山宾卖牛看主动补充重要情况","故事里明山宾卖牛后想起有件事忘了告诉买主，赶回去说明。",'stages','明山宾卖牛',['想起遗漏','赶回告知','补充实情']],
    ["trust-story-evidence","用答应过的事和实际行动讲守信故事","活动园鼓励讲述或表演一个让人信任的守信故事。",'pledge','守信故事','按时赴约','能否改约','另约对方方便时'],
    ["missed-promise-impact","想到失信会给等候的人带来什么影响","教材写有同学因惦记节目而忘记承诺，请大家想想失信的后果。",'pledge','等候与影响','到点轮换','能否换班','安排人先接班'],
    ["self-promise-action","给自己许下的承诺配上能坚持的行动","教材用早起锻炼的例子讨论怎样对自己说话算数。",'pledge','给自己的承诺','准时收拾书桌','调整计划行吗','另定提醒'],
    ["values-action-check","从实际选择识别诚信与责任的体现","把价值词放回真实情境，留意行为人怎样面对承诺、困难和他人利益。",'branches','诚实与担当',['如实说明','承担后果'],[['告知漏项',1],['补齐遗漏',2],['如实报数',1]]],
    ["care-and-commitment","按行为细节辨认仁爱与诚信","仁爱可体现在体察和关心别人的需要，诚信可体现在如实说明、履行承诺。同一件事也可能同时体现多种理念。",'table','美德行动',['仁爱','诚信'],['情境','选择'],[['同伴有难','询问需要'],['答应还书','按期归还']],0,0,'固定一个栏目再换一行。'],
    ["civil-promises-evidence","把公开承诺的内容与后续事实逐项核对","阅读承诺故事时，先确认谁作了什么约定、约定有什么条件，再核对后续行动，体会诚实守信的重要性。",'table','公开核对',['借阅角','意见箱'],['公开承诺','后续事实'],[['每天开放','周三未开'],['每周答复','本周已回']],0,0,'固定一个栏目再换一行。'],
    ["school-life-honesty-messages","用生活中的诚信提醒核对自己发出的消息","活动园展示不同场所传递诚信要求的例子。读到诚信提醒，可以联系自己怎样介绍事情、转告消息和更正错误。",'checkList','发出消息前',['来源可靠','表述准确','更正已告知'],[1,2,0]],
    ["school-life-trust-restored","判断守信记录怎样逐步恢复同伴的信任","活动园用故事讨论失去诚信会带来什么后果。道歉之后，别人能否再次放心合作，还要看约定有没有被持续履行。",'stages','恢复信任',['说明失约','落实补救','连续履约']],
    ["global-classroom-keep-pledge","用兑现自己说过的话维护个人信誉","教材把信守承诺列为自我尊重的一种表现。先听清自己究竟答应了什么，再检查做到了哪一步。",'pledge','信誉记录','说好按时交稿','商量延期','补交并查收'],
    ["global-classroom-consult-then-act","用行动验证征求意见时的承诺","除了说出让人感到被尊重的话，听过意见后如何回应、是否愿意调整做法，也值得观察。",'pledge','意见征集','按约答复建议','说明延期理由','公布补充答复'],
    ["choose-safe-useful-housework","选择能帮助家人且适合自己做的家务","观察家里眼下需要什么，在安全和力所能及的范围内主动完成。",'filter','家务选择',['收拾玩具','收衣架','搬重柜'],'自己能做',[0,1],'家人要理衣物',[1],0],
    ["share-family-work-by-need-and-ability","根据家人的实际需要商量分担家务","分担家务时，应先留意家人最需要的帮助，考虑自己能做什么，再约好分工并落实。",'talk','家务分担','衣物还没整理','需要我收袜子吗','一起配好袜子'],
    ["use-a-family-story-to-explain-a-practice","用一件家事说明家风怎样传下去","用有出处的一件小事说明长辈怎样做、后来的人怎样学，区分家人的记忆与对所有家庭的推断。",'together','家风传递','长辈节约用水','孩子用后关水','节约资源'],
    ["family-role-and-dialogue","从双方需要安排家庭沟通和可承担的事务","先听对方的实际需要，再说明自身时间和能力，商定可落实的分担办法。",'talk','家庭商量','要做作业也要收拾','我写完再收可以吗','约好分担时间'],
    ["self-family-public-scope-in-classics","解释修齐治平中个人修养与家庭公共责任的层次","“修齐治平”把修养自身、处理家庭关系、关心国家与天下联系起来。解读时辨清所讲的层次和对应的实际行为。",'branches','从身边做起',['个人','家庭','公共'],[['修养自己',1],['分担家务',2],['服务集体',3]]],
    ["tell-a-family-story-from-a-specific-deed","用一件具体的事介绍家人","介绍时说清故事里的人和发生的事。两人相处时看到的小细节，就可以让听众认识这个人。",'records','家人介绍',['称呼','做的事','感受'],'姐姐','陪我读书','很耐心'],
    ["identify-care-in-an-everyday-family-action","从生活小事里发现家人的关心","家人的关心常藏在小事里。把动作和当时的需要连起来，就能解释为什么它是在照顾人。",'mood','日常关心','家人为我留灯','有人等我','温暖','回家先问好'],
    ["choose-a-kind-action-for-a-family-members-current-need","根据家人眼下的需要表达关心","想关心一个人，可以先听听他的想法。有时需要安静，有时需要陪伴；合适的小行动也能表达心意。",'help','家人需要','我想安静歇一会','要我轻声收拾吗','给家人空间'],
    ["follow-through-on-a-recurring-family-responsibility","为经常要做的家庭任务安排提醒和交接","开始愿意做只是第一步，还要记得何时做、做到什么程度。确实做不到时提前商量，回来后核对任务是否完成。",'pledge','家事提醒','晚饭后擦桌','能稍晚一点吗','请家人接手再补做'],
    ["ask-about-concerns-before-agreeing-on-a-family-plan","遇到家庭分歧时问清彼此的顾虑","先复述对方确实说过的话，再用一个开放问题核对自己的理解。得到答复后，才有依据商量时间、地点或分工。",'talk','互相体谅','晚回家让人担心','你担心路上安全吗','提前说明安排'],
    ["carry-a-family-value-into-a-new-setting","把家风中的做事准则用到新的共同生活情境","家人怎样守信、节俭或帮助别人，可以从日常小事看出来。换了场合，具体办法可以变，仍能从行动和结果辨认同一项准则。",'oneFactor','家风与集体',['地点','要求','行动'],[['家里','学校'],['爱整洁','守时'],['用后复位','随手丢']],[1,0,0]],
    ["recognize-continued-family-care-during-a-temporary-care-arrangement","从委托照护案例辨认父母持续履责的证据","活动园说明家长外出务工前征询孩子意见并委托祖辈照护，之后仍经常联系、了解生活和学习情况。 把事前征求孩子意见、落实日常照料与事后持续关心分别对应到案例记录。",'archive','委托照护','联系记录','持续问候','参与记录','关心学习','责任已转移'],
    ["connect-family-support-to-a-growth-opportunity","从一段经历说明家庭支持怎样帮助成长","第27页把家人的言行影响和为成长提供机会、条件并列，要求结合一段成长经历说明家庭的作用。",'stages','成长背景',['不会骑车','家人陪伴','逐步学会']],
    ["compare-two-directions-of-care-in-a-family-record","从双向记录看见家庭成员如何互相关爱","第29页“生活观察”用相连的两个心形分别记录家人给自己的关爱和自己给家人的关爱，再要求对照两栏。",'together','彼此照料','接我回家','为家人倒水','表达关心'],
    ["connect-a-family-maxim-to-a-repeated-household-practice","把家训提醒的美德对应到生活中的具体做法","第32页展示两段家训，要求从内容分析家庭美德。正文进一步说明家庭成员共同承担建设家庭的责任。",'table','家训与行动',['节俭','诚信'],['提醒','具体做法'],[['惜物','用完旧本'],['守诺','如约归还']],0,0,'固定一个栏目再换一行。'],
    ["keep-a-gratitude-story-on-shared-care-without-requesting-private-details","用公开日常事实表达对照顾者的感谢","原页从成长离不开早期照顾引出对生命的珍惜。题内只使用照顾者同意分享的虚构日常小事。",'twoWay','当面感谢','你常陪我上学','我很安心','谢谢你一直陪我'],
    ["organize-unresolved-purchase-record","把没有解决的购物问题按经过整理给家人","第一次沟通后仍有疑问，保留购买记录、第一次答复和未解决之处，再请家人帮忙商量下一步。",'records','购物经过',['购买','遇到问题','已做什么'],'新买文具','缺少配件','已保留凭证'],
    ["family-give-receive","把享受家庭照顾和自己尽责连起来","单元导语提醒家庭成员既享受温暖，也要承担责任。",'together','家庭与我','家人准备晚饭','我收拾碗筷','分担家事'],
    ["family-time-notes","按时段记录家人忙碌的具体事情","教材让同学留心父母从早到晚为工作和生活忙些什么。",'table','忙碌的一天',['早晨','傍晚'],['家人甲','家人乙'],[['准备早餐','整理房间'],['收拾餐桌','辅导学习']],0,0,'固定一个栏目再换一行。'],
    ["family-keep-contact","让不住在一起的亲人感受到关心","家庭任务袋提出怎样关心没有同住的姥姥、姥爷。",'talk','异地关心','最近见不到面','你什么时候方便','我们约好通话'],
    ["poem-care-response","从《游子吟》的细节想到对长辈的感激","阅读角借母亲临行前细细缝衣的情景，引导孩子体会长辈的心意。",'records','游子吟',['细节','体会','回应'],'临行细缝','长辈牵挂','表达感谢'],
    ["sibling-mutual-care","用两个方向的行动说明兄弟姐妹互相关心","教材请大家说说兄弟姐妹之间教本领、陪着玩等友爱小事。",'together','兄弟姐妹','哥哥陪读','妹妹递来书签','关照彼此'],
    ["distant-midautumn-care","用一声问候把中秋的团圆心愿带给远方家人","一家人在院里赏月，远方的姑姑也打来电话。",'talk','中秋问候','中秋不能见面','方便听我说几句吗','祝你中秋快乐'],
    ["chongyang-listen","过重阳时按长辈的心愿安排陪伴","课文介绍农历九月初九重阳节，也画出一家人赏菊、登高的情景。",'help','重阳陪伴','想在家歇一歇','愿意一起翻相册吗','由长辈选活动'],
    ["pass-virtue-forward","找出长辈做给孩子看、孩子又接着做的美德","单元导语提到中华美德可以一代一代传下去。",'together','言传身教','长辈先向人致谢','孩子也主动道谢','传递礼貌'],
    ["family-duty-direction","读家庭关系箭头区分抚养与赡养的方向","图示家庭责任时，要标明承担义务的人、关系对象和行为，尤其注意成年与未成年两个限定。",'kinship','家庭责任','父母','子女','抚养未成年子女','成年子女赡养父母'],
    ["family-tradition-transmission","从两代人的行动提炼传下来的家风","家风常藏在家人反复做的小事里。跨代比较时应找共同的做事原则，不必要求每一代使用相同的工具或形式。",'together','两代家风','长辈归还失物','孩子主动归还','践行诚实'],
    ["read-reserved-care","在含蓄的日常动作中体会亲情","有的家人用语言表达爱，有的通过默默安排生活表达牵挂。理解亲情时可以留心动作、情境和对方的说明。",'mood','含蓄的关心','家人默默备好雨具','想到我会淋雨','很感动','主动问候'],
    ["family-action-review","把营造和睦家庭的打算变为可协作的任务","安排家庭共同行动，可以先了解成员的需要和时间，商定分工，完成后听取反馈并调整。",'joint','家务协作','整理书架','层',6],
    ["family-conflict-viewpoints","把家庭分歧中的事实和双方顾虑分开整理","家人之间可能对同一件事有不同理解。讨论时先核对发生的事情，分别询问双方在意什么，再协商能做到的安排。",'records','家庭分歧',['事实','孩子顾虑','家人顾虑'],'周末有活动','错过练习','担心休息不足'],
    ["letter-and-commitment","从家书中的牵挂和抉择读出多重情感","私人书信可能同时表达对亲人的思念和对共同事业的责任感。解读时要让不同判断分别对应信中的细节。",'records','家书线索',['牵挂','抉择','情感'],'家人安好','坚守岗位','亲情与责任'],
    ["pep-one-lower-each-generation","从家里一老一小的不同需要选择关心","单元图里有坐在长椅上的老人、吹泡泡的大人和看花的孩子。想一想大家一起出门怎样互相关心。",'table','一老一小',['长辈','幼儿'],['需要','行动'],[['想聊天','陪伴倾听'],['想听故事','读绘本']],0,0,'固定一个栏目再换一行。'],
    ["pep-one-lower-family-tree","顺着家人图的连线辨认长辈","家人图把“我”和爸爸妈妈连起来，再往上能找到奶奶和姥爷。请沿着线说明是谁的长辈。顺着连线找到外婆后，还可以想想她为家里做了什么，问问她需要怎样的帮助。",'kinship','家人图','祖母','孙女','称对方孙女','称对方奶奶'],
    ["pep-one-lower-like-family","用共同爱好讲出自己像家人的地方","画里有人说自己认真像爷爷，有人说爱读书像爸爸。说像谁时要能找到一件相同的事。爱好相同的人可以互相学习，进步要看自己做事有什么变化。",'wishes','共同爱好','爱读书','历史故事','动物故事'],
    ["pep-one-lower-family-work","从家人的工作与陪伴中发现付出","上图画家人在不同岗位工作，下面画出行前的叮嘱和陪伴。找一找这些事为家人带来什么。",'archive','家人付出','工作记录','日常劳动','陪伴记录','共同阅读','全部心情'],
    ["pep-one-lower-missing-item","发现乱放东西给家人添的麻烦","画中孩子找不到橡皮，大人四处找袜子。人们忙着找东西，看看物品都放到了哪里。",'stages','整理物品',['随意放置','家人找寻','归位减少麻烦']],
    ["pep-one-lower-chores-change","发现分担家务前后家人的变化","孩子们交流倒垃圾、扫地、和家人一起收拾碗筷的经历。想一想自己接手一件小事后家里有什么变化。",'joint','分担前后','叠毛巾','条',8],
    ["five-four-six-lower-duty-roles","从行动对象判断义务的内容","不同家庭成员间的照顾和公共场所的行为都可用对象与行动来区分。",'kinship','义务方向','父母','子女','抚养未成年子女','成年子女赡养父母'],
    ["community-emergency-cooperation","在公共服务中区分主责与协助","参加公共服务时，各人可依据能力承担明确任务，约定信息传递方式，在必要时和负责机构协作。",'table','公共服务',['主责人员','志愿者'],['任务','权限'],[['组织办理','核验记录'],['协助引导','提供指引']],0,0,'固定一个栏目再换一行。'],
    ["choose-a-contribution-the-class-needs","从班级的实际需要选择分工","按班级共同任务找出还缺的工作，再承担自己能做的一部分。",'filter','班级岗位',['图书员','领读员','记录员'],'需要理书',[0],'有空参与',[0,2],0],
    ["share-a-material-with-a-fair-turn","商量共享材料的轮次与分工","先了解共同需要，再约定轮次或分工，让两个人都有使用材料和参与作品的机会。",'joint','共享材料','分批使用','张',8],
    ["use-complementary-roles-in-a-class-team","调整团队分工以补上共同任务的缺口","共同任务要有人完成每一个必要环节。分配工作时兼顾大家能做什么、还缺什么，再一起检查结果。",'joint','消除缺口','整理展板','块',9],
    ["choose-a-clean-shared-food-serving-routine","在集体活动中选择维护卫生的做法","公共卫生要兼顾自己和共同使用设施的人，可将清洁工具与接触食物、饮水的物品分开，并依约整理场地。",'checkList','卫生活动',['分类收放','场地复查','工具归还'],[1,1,2]],
    ["transparent-decision-before-announcing-result","按先公开规则、再听取意见的程序作集体决定","公开可使用的规则和汇总结果有助于监督。核对程序时可以保护个人投票等不必要公开的信息。",'stages','集体决定',['公开规则','听取意见','依规决定']],
    ["feedback-to-self-check","在不同评价中找到可核查的行为并调整分工","评价来自特定情境。询问评价所依据的行为，再用实际任务观察和改进，能够兼顾个人认识与集体分工。",'archive','任务评价','观察记录','写字清楚','分工需求','抄录文稿','只能抄写'],
    ["international-organization-and-common-action","从国际组织的宗旨和共同问题选择合作机制","处理跨境问题要区分国际组织的宗旨、成员协商与执行措施，检查各方是否共同承担可核查的行动。",'records','跨境合作',['共同问题','协商机制','合作行动'],'环境影响','对口组织协商','联合监测'],
    ["recognize-class-cooperation-from-specific-actions","用小组做过的事说明班级怎样合作","介绍一件班级活动时，可以讲谁做了什么、谁接着配合、怎样完成任务。即使遇到了困难，也能从这些行动中看见努力。",'together','合作记录','一组供图','二组写说明','完成展板'],
    ["carry-out-class-duty-as-a-service","值日时按职责服务和提醒","轮流值日是为了让大家有干净、有秩序的学习环境。值日生先做好自己的任务，需要同学配合时说明具体事情和理由。",'records','值日交接',['岗位','职责','提醒'],'图书角','整理书刊','请用完归位'],
    ["renegotiate-group-roles-after-a-role-conflict","两个同伴想做同一角色时再商量","先列清哪些任务需要人做。有人想做同一件事时，听清两人的想法，商量轮换、分段或其他岗位，再一起试做。",'talk','角色冲突','都想当讲解员','能不能轮班','一人负责一场'],
    ["connect-a-collective-role-to-shared-and-personal-gains","从集体分工记录看见集体收获与个人成长","第51页的来信写到黑板报主编安排征稿、编辑和版面，通过同学合作让内容更丰富，也让自己更愿意交流。",'together','个人与集体','完成采访','学会整理资料','编出班报'],
    ["match-different-contributions-to-one-shared-vision","用一项共同愿景检验集体中不同分工的作用","第53页“生活观察”给出明确分工、互相支持和共同制定班规的记录，正文指出共建集体先要确定共同愿景。",'together','共同愿景','一组植绿','一组养护','建设绿色校园'],
    ["record-member-views-before-comparing-collective-options","先记录成员的不同理由，再比较集体分歧的处理路径","第56页“启思导行”从回顾典型事例、分析原因、记录成员不同态度，到探讨多种路径和归纳办法。",'talk','不同意见','有人想办阅读会','为什么想办阅读会','把两种理由记下'],
    ["separate-assigned-duty-work-from-personal-requests","把值日分工和同伴随口托办的事分开","第26页并列为大家完成职责的行为和误把值日当成发号施令的情景，追问值日生应该做哪些事。",'branches','任务归属',['值日职责','临时托办'],[['擦黑板',1],['代送便条',2],['清扫分区',1]]],
    ["connect-a-shared-class-improvement-to-several-small-actions","从几个人的小行动找到班级共同变化","第30页用同学友爱、守约、卫生和努力说明个人平日的行动如何改变集体。",'joint','班级变化','整理课桌','张',10],
    ["offer-a-fitting-alternative-when-a-preferred-class-job-is-full","喜欢的岗位已满时，用自己的长处另找合适分工","第32页让学生面对想参加的队伍人数已满和另组缺人的情形，继续比较怎样为班级作贡献。",'filter','另找岗位',['主持','配音','绘图'],'尚有空位',[1,2],'善于朗读',[0,1],0],
    ["explain-one-school-motto-word-with-an-observable-action","用一件校园小事解释校训中的一个词","第56页在学校历史活动后设置校训栏，要求询问并理解校训含义。题面校训为模拟材料。",'records','校训实例',['校训词','事情','行动'],'互助','同桌不熟悉校园','陪同认路'],
    ["fivefour4-class-keep-one-experience-and-feeling-with-the-right-group","参加多个校园集体时，把感受和具体活动配对","只有推荐书的感受对应阅读服务；球场换位是另一项活动。",'table','不同集体',['班级','社团'],['活动','感受'],[['整理书架','有成就感'],['练习合唱','很快乐']],0,0,'固定一个栏目再换一行。'],
    ["match-a-students-observed-strength-to-a-specific-learning-role","按看得见的优势给小组分工找合适的角色","本页并列多种优点，提示按具体表现发现各自在学习中的优势。",'table','优势与岗位',['甲','乙'],['优势','任务'],[['绘图清楚','画示意图'],['叙述清楚','担任讲解']],0,0,'固定一个栏目再换一行。'],
    ["record-the-missing-evidence-and-assign-a-team-recheck-before-a-public-exhibit-claim","展览说明有缺项时先分工核对、再改公开说明","科技节阅读资料用团队分工和展示时的检查说明出问题后如何联合复核。",'stages','修正展览',['对照缺项','分工查证','更正说明']],
    ["combine-different-classmate-strengths-with-a-shared-handoff","用同学的不同长处安排能接得上的合作分工","本页通过不同同伴分工和相互学习的例子说明接纳差异。",'together','协作接力','同学甲整理资料','同学乙编排图文','完成展览'],
    ["identify-what-a-group-can-complete-by-combining-different-contributions","区分一个人已完成的部分和集体合成的成果","本页借不同音符形成乐曲，引导学生讨论个人与集体的关系。",'joint','拼合成果','完成拼图','片',10],
    ["pep-eight-upper-online-service","辨认网络公益中信息传播和线下协作的不同贡献","转发可以扩大动员范围，收书确认才能说明帮助已经送达。",'table','公益合作',['网络传播','线下合作'],['具体行动','贡献'],[['发布通知','帮助知晓'],['整理捐物','备好交接']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-creativity","分清自由选择对个人成长和集体创新的作用","画图技能对应个人发展，多种方案体现集体的创造活力。",'table','自主选择',['个人','集体'],['行动','变化'],[['按兴趣试演','学新角色'],['汇集方案','出现新点子']],0,0,'固定一个栏目再换一行。'],
    ["class-shared-life","把班集体的共同生活说成大家一起做的事","单元扉页介绍班集体中的学习和生活。回想一件事，说清大家怎样共同参与，怎样从中受益。",'together','班级生活','分发工具','整理场地','准备班会'],
    ["labor-fair-share","说明自己不参与会把共同的事情留给谁","菲菲想到地总要有人扫，开始思考小组里谁来做事。",'joint','缺席影响','值日清扫','区',6],
    ["shared-aim-and-cooperation","从不同群体的共同主张认识团结合作","本页以西安事变的和平解决和社会各界参与的材料说明团结。",'archive','团结合作','甲组提议','看护河岸','乙组意见','保护水源','全部意见相同'],
    ["grow-with-class","找出自己和班级一起进步的例子","小诗把班级和同学比作树和叶子、小河和水滴。",'together','一起进步','我练习讲解','同学补充资料','做好班级展览'],
    ["agency-analogy-limit","从校园分工的类比中找出还要查证的机关职责","学校各部门分工能帮助我们理解为什么需要不同机构。要知道某个国家机关具体负责什么，还应查相应职责资料，不能仅凭名称相似猜测。",'archive','类比边界','班级分工','校园职责','机关职能表','法定职责','机关完全一样'],
    ["law-poster-review","用分工清单复核法治手抄报的主题与材料","手抄报从主题选择到资料采集和版面合并，每个栏目应保留来源与核查人。分工表应能追溯资料来源、复核人和修改结果，方便共同完成准确的公共宣传。",'checkList','法治手抄报',['主题明确','分工到人','材料可查'],[1,0,2]],
    ["avoid-role-labels","用个人意愿和能力替代性别分工假设","同学各有所长，不能凭性别预先规定谁适合某项工作。岗位分配可以听取意愿并核对个人经验。",'oneFactor','分工依据',['人员','意愿','能力'],[['甲','乙'],['愿意','不愿意'],['有经验','待学习']],[1,0,0]],
    ["team-confidence-practice","从共同练习和明确分工中积累团队信心","比赛前可以根据成员特点明确分工，用共同练习检验配合。团队信心来自每个人知道自己能怎样参与。",'together','团队信心','按约练习','互相对动作','完成合练'],
    ["collective-innovation-record","从连续改进记录理解协作攻关的价值","一项技术进步往往凝结许多人的持续努力。阅读记录时可以追踪遇到的问题、团队的改进和复核结果。",'stages','协作改进',['发现问题','共同修改','再次验证']],
    ["duty-and-cooperation","从尽职和配合两个方面判断敬业乐群","敬业要求认真做好自己的工作，乐群要求与伙伴互相配合。一件集体任务可以从个人职责和协作过程两面来检验。",'checkList','敬业乐群',['岗位落实','配合他人','交接确认'],[1,2,0]],
    ["self-nomination-with-evidence","用岗位需要和真实事例写自荐理由","欣赏自己的长处时，可以从任务需要出发，选一项有事实依据的本领写进自荐信。自荐不必贬低其他人。",'records','岗位自荐',['岗位','需要','事例'],'讲解员','表达清楚','做过展板讲解'],
    ["belonging-and-contribution","分辨个人在集体中的贡献和团队共同成果","集体能为个人成长提供支持，成员也能通过承担任务为集体出力。要区分个人完成的部分和全组共同取得的结果。",'joint','个人贡献','班报供稿','篇',8],
    ["learning-together","从共同任务中找出自己和集体的成长","在学校里，我们既能为集体做事，也能在合作中学会新方法。讲集体生活可以把这两方面都说出来。",'together','集体成长','个人练习表达','小组核对内容','完成展示'],
    ["community-and-dream","从单元问题中区分共同体与共同愿景","共同体问题关注各民族如何交往、共同生活，共同愿景问题关注大家期待怎样的未来。整理材料可以从问题入手。",'table','集体愿景',['班级','社团'],['共同体','共同愿景'],[['班级同学','互助成长'],['社团伙伴','共同创作']],0,0,'固定一个栏目再换一行。'],
    ["regional-complement","从分工记录说明港澳与内地的优势互补","阅读区域合作案例时，可以分别列出各地提供的条件、合作方式和共同成果，避免把单方活动写成相互协作。",'records','区域协作',['港澳一方','内地一方','共同成果'],'提供专业服务','协作生产','合作完成项目'],
    ["pep-one-lower-joint-effect","从一个人做不到的地方看出合力的用处","几个孩子各拿一根彩色小棒，围在一起做游戏。读读图上用树木打比方的话。",'joint','合力补位','整理书架','层',8],
    ["pep-one-lower-study-mates","找到和伙伴一起学的好处","老师请同桌看看书上的图，说说图里有什么。两个伙伴一边看一边交流自己的发现。",'together','伙伴共学','示范读图','同伴提醒看图例','读懂地图'],
    ["pep-one-lower-shared-problem","说清合作前还差哪一步","下方的连环画里，小鹿看见树上的果子，猴子隔着河。先找各自遇到了什么困难。",'stages','合作准备',['约定目标','协商分工','确认交接']],
    ["pep-one-lower-team-result","把两个人做的事连成一个结果","上面有伙伴一起做值日的图，下面有猴子把果子递给小鹿的画面。看清两人的行动怎样接起来。",'together','合作成果','一人画图','一人涂色','完成海报'],
    ["pep-one-lower-service-photo","从画面说出少先队员为大家做的事","少先队员在校门口值勤，也有人在树苗旁劳动。看清地点、手边的东西和动作再介绍。",'records','少先队活动',['谁','做什么','服务谁'],'少先队员','整理书架','借阅的同学'],
    ["pep-one-lower-join-preparations","把入队前的学习内容和练习配起来","图中老师和大家商量入队准备，旁边画着学系红领巾、学唱队歌和学敬队礼三个场景。",'branches','入队练习',['佩戴','歌唱','礼仪'],[['系红领巾',1],['学队歌',2],['敬队礼',3]]],
    ["global-classroom-summit-symbol","比较会标图案和设计说明以核实合作寓意","教材请同学查找杭州峰会会标资料。一个图案看起来像什么、设计者为什么选它，需要分别从图形和设计说明中寻找依据。",'archive','会标寓意','图案','造型特征','设计说明','合作寓意','所有人理解'],
    ["route-a-class-request-using-a-duty-chart","根据分工表把问题送到能办理的小组","先把想解决的事说成一个动作，再看哪个小组负责这个动作。如果一件事需要两步，就按顺序联系相应的小组。",'table','问题分流',['场地组','资料组'],['负责事项','需处理'],[['场地安排','座位不够'],['材料印发','缺资料']],0,0,'固定一个栏目再换一行。']
  ],{records,ledger,voice,table,archive,talk,help,stages,wishes,together,branches,oneFactor,mood,checkList,pledge,filter,twoWay,kinship,joint});



  const growth=name=>['以示意总量 100 起步，依次改变两期增长率。虚线连接增长率，柱高表示按各自上期为基数得到的总量。观察两条变化方向是否一致。',[R('第一期',-10,12,6,'%'),R('第二期',-10,12,4,'%')],([a,b])=>{
    const prior=100+a,last=prior*(1+b/100),y=v=>110-2.7*v;
    return [head(name+' · 柱看总量 线看增长率')+line(18,156,342,156,slate,2)+repeat(3,i=>{const x=62+i*117,v=[100,prior,last][i];return rect(x-37,156-v*.65,74,v*.65,[sky,sea,mint][i],3)+words(x,150,fmt(v),70)+words(x,182,['起始','第一期','第二期'][i],88)})+
      line(179,y(a),296,y(b),rose,3,'6 4')+dot(179,y(a),5,rose)+dot(296,y(b),5,rose)+words(179,57,a+'%',95,rose)+words(296,57,b+'%',95,rose),
      '第一期总量 '+prior+'，第二期为 '+prior+' × (1 '+(b<0?'−':'+')+' '+abs(b)+'%) ≈ '+fmt(last)+'。增速'+(a===b?'不变':b>a?'上升':'回落')+'，总量'+(b===0?'不变。':b>0?'增加。':'减少。')];
  }];
  const supply=(name,item,unit,a,b,c,d)=>['固定甲地记录，调整乙地“'+item+'”的供给和需要。实色条表示供给，短竖线表示需要，拖动观察两地差距与各自缺口。数字仅为本图示例。',[R('乙供给',0,40,c,unit),R('乙需要',0,40,d,unit)],([n,m])=>[
    head(name+' · '+item)+repeat(2,i=>{const y=76+i*63,s=i?n:a,k=i?m:b;return tag(37,y,label(i),48,sky)+rect(76,y-11,220,22,fog,4)+rect(76,y-11,s*5.5,22,i?teal:blue,4)+
      line(76+k*5.5,y-19,76+k*5.5,y+19,rose,3)+words(322,y+5,s+'/'+k,48)+words(180,y+34,s<k?'缺 '+(k-s)+unit:'够用',187,s<k?rose:forest)})+
      words(180,195,'右侧数字为供给 / 需要',225,slate,12),
    '乙供给 '+n+unit+'，需要 '+m+unit+'。两地供给相差 '+abs(n-a)+unit+'，甲缺 '+Math.max(0,b-a)+unit+'，乙缺 '+Math.max(0,m-n)+unit+'。地区间的差别和各地内部的缺口要分开看。']];
  const queue=(name,placeName,id)=>['拖动当前放行的号码，移动“我”的位置。当前叫号者先使用'+placeName+'，后面的人要留在等候线后；已经过号应请工作人员确认。',[R('已叫到',1,6,2,'号'),R('我的号',1,6,id,'号'),C('我的位置',['等待区','办理区'])],([n,m,k])=>{
    const mine=n===m,old=n>m;
    return [head(name+' · 请 '+n+' 号上前')+rect(12,44,100,111,mint,8)+rect(133,44,215,111,sky,9)+line(123,48,123,151,orange,3,'6 4')+
      words(62,65,placeName,87,forest)+words(235,64,'线后等候',130,ocean)+
      repeat(6,i=>{const z=i+1,x=z===m?k?84:152+34*i:z===n?41:152+34*i,y=z===m?105:111;
        return z<n&&z!==m?'':tap(1,z,avatar(x,y,z===m?plum:teal,z===m&&k&&!mine?1:0,z===m?.8:.65)+words(x,144,z===m?'我'+z:z,34,z===m?plum:ink))})+track(0,n-1,5),
      '我持 '+m+' 号，已叫到 '+n+' 号，当前在'+(k?'办理区。':'等待区。')+(old?'已过号，请先在等待区向工作人员确认。':mine?'轮到我了，可上前。':k?'还未轮到，请退回线后，给正在办理的人留出空间。':'前面还有 '+(m-n)+' 个号码，继续等候。')];
  }];
  const scope=(name,site,publicItem,teamItem,privateItem)=>['在示例“'+site+'”中，第一项已获准公开，第二项只给指定协作人，第三项仅本人保留。切换资料、接收者和是否需要传递。全程只用占位卡，不发送任何信息。',[C('示例材料',[publicItem,teamItem,privateItem],1),C('阅读范围',['本人','指定协作人','所有人'],2),C('为此目的需要',['需要','不需要'])],([m,n,k])=>{
    const pass=n<=2-m,allowed=pass&&(!k||!n);
    return [head(name+(k?' · 无需传递':' · 有使用需要'))+repeat(3,i=>tap(1,2-i,oval(101,112,89-i*29,72-i*23,2-i===n?allowed?mint:peach:[wash,sky,paper][i],i===m?teal:slate,i===m?3:1)))+
      repeat(3,i=>tap(1,i,tag(105,[118,82,54][i],['本人','协作人','所有人'][i],i===0?54:74,i===n?ocean:paper,i===n?paper:ink)))+
      repeat(3,i=>tap(0,i,tag(269,65+48*i,[publicItem,teamItem,privateItem][i],154,i===m?allowed?mint:peach:paper))),
      [publicItem,teamItem,privateItem][m]+' · 绿色边界到'+['所有人','指定协作人','本人'][m]+'。目前选择'+['本人','指定协作人','所有人'][n]+'。'+(!pass?'超出授权，先缩小范围。':!allowed?'虽在授权内，但此事不需要传递。':n?'在给定范围内，仍只传必要部分。':'仅保留，没有传递。')+(k?'当前无需传递。':'当前有使用需要。')];
  }];
  const protection=(name,clue,who,how)=>['在虚构场景里选出安全的位置和可信的帮助者，试一试首次求助未得到回应怎么办。只作图示练习，不填入真实经历。',[C('处境',['仍有危险','已到安全处']),C('求助对象',['暂未联系',who,'另一位可信成人']),C('对方回应',['尚未回应','有人来帮助'])],([a,b,k])=>{
    const connected=!!k;
    return [head(name)+rect(12,49,133,104,peach,12)+rect(169,49,179,104,mint,12)+words(78,71,clue,121,earth)+
      words(255,72,'安全处',144,forest)+arrow(119,121,179,121,ocean,2)+tap(0,1-a,avatar(a?208:78,117,blue,a?2:1))+
      (b||k?tap(1,b===1?2:1,avatar(300,117,b===1?teal:b?plum:ocean,connected?0:2))+(a?line(231,117,275,117,connected?teal:slate,3,connected?'':'4 4'):''):'')+
      tag(180,177,!a?'优先避险并求助':!b&&!k?'联系可信成人':!k?'继续求助':how,297,connected&&a?mint:ivory),
      (a?'已到安全处。':'优先保护自己，就近求助。')+(b?'已向'+(b===1?who:'另一位可信成人')+'说明。'+(k?'已有回应，继续确认“'+how+'”。':'没有回应，可继续找其他可信成人。'):k?'有可信成人主动来帮助，可说明已知情况。':'尚未联系，不能推定有人知情。')];
  }];
  const due=(name,task,after,limit)=>['拖动活动用时，调整原约定上限。模拟课余总计 30 分钟，原本还计划“'+after+'”。比较及时停下和继续用时会挤掉多少安排。',[R(task,0,30,limit+5,'分钟'),R('约定上限',5,25,limit,'分钟',5),C('到点提醒',['未设置','已设置'])],([a,b,k])=>[
    head(name)+rect(30,73,300,43,mint,6)+rect(30,73,a*10,43,blue,6)+(a>b?rect(30+10*b,73,10*(a-b),43,orange,4):'')+
    line(30+b*10,64,30+b*10,128,rose,2)+words(30+b*10,60,k?'提醒':'上限',60,rose)+words(180,150,after+' 剩 '+(30-a)+' 分钟')+track(0,a,30),
    task+' '+a+' 分钟，上限 '+b+' 分钟。'+(a>b?'挤掉了 '+(a-b)+' 分钟。':a===b?'刚好到约定时点。':'尚有 '+(b-a)+' 分钟到约定时点。')+(k?'设置提醒后仍要核对是否真的停下。':'可以考虑设置停止提醒。')]];
  const border=(name,item)=>['拖动'+item+'到界内、界外或压线。分别试用没有写明压线、压线也算、压线不算这三种规则，观察什么时候必须补充约定。图中黑点代表判定位置。',[R('位置',0,10,5,'格'),C('压线',['未约定','算入','不算入'])],([n,k])=>{
    const x=35+n*29,t=n===5&&!k?'待商量':n<5||n===5&&k===1?'算入':'不算入';
    return [head(name)+rect(35,50,145,80,mint,0)+rect(180,50,145,80,peach,0)+line(180,45,180,143,ink,2)+words(88,73,'界内',92)+words(275,73,'界外',92)+
      dot(x,100,14,paper,teal,2)+dot(x,100,4,ink)+tag(180,147,t,108,t==='待商量'?peach:sky)+track(0,n,10,35,179,290),
      '判定点在'+(n===5?'线上':n<5?'界内':'界外')+'，压线'+['未约定','算入','不算入'][k]+'。本例'+t+'。'+(n===5&&!k?'先统一判法再继续。':'各组应使用相同标准。')];
  }];
  const trends=(name,unit,first,second,goal=0)=>['比较示例中两个等长观察期，拖动乙期记录，再切换乙期观察时长。先看总数，再看每期平均。数字仅供练习。',[R('乙合计',0,Math.max(first,second)*2,second,unit),C('乙时长',['一个周期','两个周期'])],([n,k])=>{
    const max=Math.max(first,second)*2,change=n/(1+k)-first;
    return [head(name)+repeat(2,i=>{const a=[first,n][i];return tag(52,72+48*i,i?'乙':'甲',55,wash)+rect(88,60+48*i,204,24,fog,4)+rect(88,60+48*i,204*a/max,24,i?teal:blue,4)+words(322,77+48*i,a+unit,50)})+
      (k?line(88+n*102/max,105,88+n*102/max,135,ink,2):'')+words(180,155,'每期差 '+(change>0?'+':'')+change+unit)+track(0,n,max),
      '甲每期 '+first+unit+'，乙 '+n+' ÷ '+(1+k)+' = '+n/(1+k)+unit+'。'+(change?'每期'+(change>0?'多':'少')+Math.abs(change)+unit+'。':'每期相同。')+(goal?change<0?'有减量，仍需核对其他条件。':'尚未见每期减量。':'不能据此说明全部原因。')];
  }];
  const axis=()=>['拖动示例柱图的纵轴起点，改变乙柱总量。比较露出柱高之比和实际总量之比。采用虚构数值，不代表真实年份。',[R('纵轴起点',0,55,50,'万亿元',5),R('乙总量',60,150,120,'万亿元',5)],([base,n])=>{
    const y=x=>144-94*(x-base)/(150-base);
    return [head('示意总量 · 万亿元')+line(60,44,60,144,ink,2)+line(60,144,311,144,ink,2)+words(32,149,base,50)+words(32,53,150,50)+repeat(2,i=>{const t=i?n:60,x=124+i*118;return rect(x-36,y(t),72,144-y(t),i?teal:blue,2)+words(x,y(t)-3,t,70)+words(x,161,i?'乙':'甲',50)})+track(0,base,55),
      '从 '+base+' 起，露出柱高比约 '+fmt((n-base)/(60-base))+'。实际乙是甲的 '+fmt(n/60)+' 倍。'+(base&&n!==60?'回到零起点复核。':'此时两种比值相同。')];
  }];
  const shares=(name,part,rest,rate,scopeNote)=>['选中图例，同步切换从部分看整体与从整体看部分。圆弧是'+scopeNote+'，比较更换分母后能否继续使用同一比例。',[C('关注部分',[part,rest]),C('统计总体',['原图总体','换成全体居民'])],([i,k])=>{
    const q=i?100-rate:rate;
    return [head(name)+dot(99,113,60,paper,fog,16)+fade(k?.25:1,path('M99 53A60 60 0 '+(+!!(q>50))+' 1 '+(99+60*sin(q*3.6))+' '+(113-60*cos(q*3.6)),'none',i?blue:teal,16))+
      words(99,120,k?'待查':fmt(q)+'%',93,ink,21)+repeat(2,j=>tap(0,j,tag(254,88+j*55,[part,rest][j],144,j===i?mint:paper))),
      [part,rest][i]+'。'+(k?'分母已变，原图的占比不能直接使用。':'占原图总体的 '+fmt(q)+'%，另一部分为 '+fmt(100-q)+'%。')+'图示范围为'+scopeNote+'。'];
  }];
  const labelsCompare=()=>['两个示意包装分别按毫升、升标注。改变乙的规格并切换对照栏，检查在什么条件下可以直接读出差值。',[R('乙规格',.5,1.5,1,'升',.25),C('对照',['原标签','都换成毫升'])],([n,k])=>[
    head('包装标签 · 净含量')+repeat(2,i=>{const x=100+i*160,v=i?n:.75;return rect(x-24,48,48,17,ocean,4)+rect(x-39,63,78,92,sky,10)+rect(x-36,151-v*55,72,v*55,sand,5)+tag(x,107,!i?'750 毫升':k?1000*n+' 毫升':n+' 升',103,paper)})+track(0,n-.5,1),
    '乙 '+n+' 升。'+(k?'换算成 '+1000*n+' 毫升，乙'+(n===.75?'与甲一样多。':'比甲'+(n>.75?'多':'少')+Math.abs(n*1000-750)+' 毫升。'):'先统一计量单位。')]];
  register([
    ["shared-space-rules","用共同使用的需要解释公共规则","公共空间由多人共同使用。适当约定能避免互相妨碍，并给每个人提供可预期的使用机会。",'queue','共享窗口','借书处',4],
    ["keep-or-renegotiate-a-promise","遇到变动时主动说明并重新约定","作出约定后要按约行动。确有变动时，尽早说明情况，和对方约好能做到的补救办法。",'pledge','变更说明','约定到场','可否换时段','重约并确认'],
    ["follow-a-published-procedure-in-class-decisions","从提议到表决执行共同规则","先收集意见、说明方案和决定办法，再按约定程序作出决定，并让不同意见有表达机会。",'stages','规则形成',['提出建议','按程序表决','共同执行']],
    ["match-public-safety-cases-to-protective-laws","按所保护的事情辨别常用法律","通行安全和消防安全由不同的法律规范。辨认时看谁在什么场景做什么、哪种安全需要保护。",'branches','保护事项',['通行安全','消防安全'],[['路口信号',1],['消防设施',2],['人行横道',1]]],
    ["public-courtesy-and-promises","在公共资源使用中同时遵守约定和公共规则","履约需要顾及约定对象，也要尊重共有设施的使用规则。条件变化时及时如实说明，并协商合规的替代方案。",'checkList','公共资源',['按约定时段','遵守场地要求','用后归还'],[1,0,2]],
    ["criminal-sanction-document-types","依据文书类型和用语区分罚款、罚金和预防途径","违法行为须按法律规定判断性质。行政处罚决定、法院刑事判决和学校教育措施属于不同类型，再从判决区分主刑和附加刑。",'branches','文书辨认',['行政处罚','刑事判决','教育预防'],[['行政罚款',1],['判处罚金',2],['校内提醒',3]]],
    ["recognize-a-queue-by-its-token-or-waiting-line","看号码和等候线找到自己的轮次","叫号时可以坐着等，按号码到窗口；排队接近柜台时，可在线后留出别人办事的空间。",'queue','看号等候','服务台',3],
    ["apply-a-shared-rule-even-without-supervision","在无人提醒时按共同约定行动","共同约定给每个使用者同样的机会，也依靠每个人自觉遵守。遇到确有困难，可以说明情况并按约定求助。",'oneFactor','自觉遵守',['提醒','约定','行动'],[['有提醒','无人提醒'],['用后归还','轮流用'],['归位','乱放']],[1,0,0]],
    ["protect-time-for-other-activities-when-using-screens","为屏幕活动约定停止时间并检查执行情况","把要做的事、使用的时段和停止的动作写清。过后看看原本被挤占的活动是否恢复，再和家人调整约定。",'due','屏幕约定','看屏幕','阅读',15],
    ["explain-whom-a-public-order-arrangement-protects","解释公共场所的秩序安排保护了谁","排队线、安静区和分时进入等安排服务于不同需要。判断一个办法是否合适，可以看它解决了谁遇到的哪一个具体问题。",'table','秩序与对象',['排队线','安静区'],['需要','保护对象'],[['依次办理','办事人'],['减少干扰','读者']],0,0,'固定一个栏目再换一行。'],
    ["tell-permission-duty-and-prohibition-from-a-rule","从规则文字区分可以、必须和禁止的行为","先看规则写给谁，再看用词的要求强度。一项允许的选择与人人必须履行的义务有不同的后果。",'branches','规则用语',['允许','义务','禁止'],[['可以借阅',1],['必须归还',2],['禁止涂画',3]]],
    ["student-club-charter-roles-and-amendments","区分社团宗旨、成员职责和更改章程的程序","章程要说明社团为什么成立、日常事务由谁负责、成员怎样参与和修订约定。成员应能从章程中查到分工与变更决定。",'records','社团章程',['宗旨','职责','修改'],'共同阅读','轮流管理书架','依章程表决'],
    ["distinguish-self-monitoring-from-external-reminders-under-the-same-rule","在同一条约定下分别辨认自我纠正和外部提醒","规则告诉我们可以或应当做什么。有人或设施发出提醒属于外在约束。没人提醒时，自己按已知规则检查并纠正行为是自我约束。一段经历可以先有提醒，之后又出现自我检查。",'branches','行为变化',['自我纠正','外部提醒'],[['主动复位',1],['同伴劝告',2],['看表自查',1]]],
    ["match-a-classroom-observation-to-the-time-and-place-of-a-rule","把看到的事和班级约定的时间、地点对准","第22页设置“班级放大镜”，让学生从班级场景找出遵守约定的地方，并观察还可改进的事。",'oneFactor','对照班约',['时间','地点','行动'],[['午间','放学'],['阅读区','操场'],['轻声','喧哗']],[0,1,1]],
    ["record-a-proposal-and-a-class-agreement-as-different-steps","把小组的提议和全班已经定下的约定分开","第23页学生先分别提出小组建议，再把共同商定的办法整理成班级学习约定。",'table','提议与约定',['小组','全班'],['状态','证据'],[['新建议','讨论稿'],['已定约定','表决记录']],0,0,'固定一个栏目再换一行。'],
    ["spot-an-unscored-case-while-testing-a-class-rule-card","试读班级规则卡，找出还没说明的情况","第24页以文明棋试用新规则，棋格已有若干结果，另设要大家讨论的未定结果。",'border','规则试读','标记'],
    ["keep-a-first-short-term-agreement-under-a-later-incentive","核对先约定的条件后处理更有利的新请求","分角色案例把原有预订与后来提出更有利条件的请求并列，要求解释为何持续履诺。",'pledge','预订与新请求','按原约定保留彩卡','先征得预订人同意','恢复预留再确认'],
    ["capture-reflection-at-a-fixed-time-and-check-the-same-change-later","记录约定的复盘时间和下一次可复查的改动","教材展示按周、饭后或完成学习后等规律反思时点，以及写记录或请别人分析的做法。",'records','班约复盘',['情况','改动','复查'],'周一交接慢','提前备好名单','下周一同一时间'],
    ["fivefour4-class-respect-the-agreed-action-and-reopen-a-material-change","已形成决定后来遇到新情况时，按共同办法调整","普通的新提议不会自动替代已经共同确认的安排；可以按同一程序再商量。",'stages','决定后变化',['提出新情况','按共同程序讨论','公布调整']],
    ["compare-two-public-behaviors-by-their-effect-on-other-users","按在场者受到的影响识别较能维护秩序的做法","本页用参观、乘坐交通工具等公共情景比较个人举动对秩序的影响。",'voice','在场者影响','他人在听讲解',7],
    ["check-whether-a-written-game-rule-covers-the-edge-case","按游戏卡核对边界情形是否已有统一判法","从游戏规则的明确书写出发，讨论遇到例外时的公平执行。",'border','游戏边界','判定点'],
    ["read-the-place-time-and-people-a-shared-rule-applies-to","从约定中找地点、时段和适用对象","本页列出学校、室内公共场所和参观等不同情境的规则。",'records','约定适用',['地点','时段','对象'],'阅读区','午间','进入阅读区者'],
    ["recognize-rule-follow-through-when-there-is-no-reminder","从前后记录辨认无人提醒时仍履行约定的行动","本页通过观赛、公共卫生和垃圾归类说明自觉遵守。",'oneFactor','无人提醒',['提醒','任务','结果'],[['已提醒','无人提醒'],['还书','交接'],['已归还','未归还']],[1,0,0]],
    ["revise-a-class-rule-so-a-mistake-can-be-corrected-with-dignity","修改班规时保留改正步骤并去掉公开羞辱","班规要解决实际问题，也要顾及当事人的尊严。检查规则里哪一步能帮助改正，哪一步只会让人难堪。",'checkList','修改班规',['有改正办法','保护尊严','可复查'],[1,0,1]],
    ["distinguish-forgiveness-from-permission-to-repeat-a-harmful-action","区分接受道歉与默许反复破坏约定","愿意谅解别人不等于同意对方继续做影响他人的事。可以明确提出停止要求，必要时请老师一起处理。",'table','道歉之后',['接受道歉','维护约定'],['行动','保留内容'],[['听取说明','善意沟通'],['商量补救','继续守约']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-amend","区分规则空缺、部分不适用与失去对象","只有截止时间不适应新情况，针对这项提出修改更合适。",'branches','规则变动',['需新订','局部改','可废止'],[['新设活动',1],['部分冲突',2],['对象消失',3]]],
    ["pep-eight-upper-rule-of-law","从共同遵守与权益保障理解法治的作用","两边都能陈述且意见有记录，为程序保障表达提供了具体证据。",'together','法治与权益','每人依规行动','机构依法保障','维护共同权益'],
    ["pep-eight-upper-conviction","从行为理由区分内心认同和仅怕受罚","结合本人说明与平时行动，比只看检查时的表现更能支持判断。",'table','同样的行动',['内心认同','只怕受罚'],['行为','理由'],[['排队','尊重等候者'],['排队','担心处罚']],0,0,'固定一个栏目再换一行。'],
    ["reflection-rule-practice","把自我提醒写成具体的学习约定","读个人修养记录时，留意作者怎样要求自己和检查行为。把抽象愿望写成遇到某种情形就能做的事。",'due','学习约定','自主阅读','休息',20],
    ["day-care-choice","把爱护自己的愿望写成每天能做到的约定","教材对话列举日常爱护自己的做法。把愿望写成一件具体的事，约定什么时候做，到了时间就能提醒自己。",'records','每日约定',['何时','做什么','如何查'],'下午放学','整理书包','对照清单'],
    ["rule-board-game","根据班级约定给游戏格子配上做法","课堂棋盘把实际行动和前进、后退连起来，提醒大家守约定。",'table','游戏安排',['轮候格','归位格'],['约定','行动'],[['轮流参与','等下一轮'],['用后放回','收好棋子']],0,0,'固定一个栏目再换一行。'],
    ["rule-initiative","把自觉守规则的想法改写成可观察的行动","自觉遵守约定可以从无人提醒时的行为看出来。写倡议时，可以说清场景、要做的动作和这样做给别人带来的方便。",'records','约定可观察',['地点','动作','核查'],'走廊','靠规定一侧走','观察通行'],
    ["case-responsibility-record","区分违法情境中的行为事实、规范和处理结果","整理案例时，先把发生的事情、所依据的规则和作出的处理分开，别把当事人的评价写成结论。",'records','案例三栏',['事实','规范','结果'],'违规停放','禁停规定','处理文书记载'],
    ["oversight-prevention","区分对已发现问题的处置和预防再发生的改进","监察工作材料中，个案处理、制度改进和教育提醒作用不同。要根据后续记录判断改进是否落实。",'table','处理与预防',['当前','后续'],['问题','措施'],[['通道堆物','及时清理'],['再次堆放','划定放置区']],0,0,'固定一个栏目再换一行。'],
    ["enforcement-records","用执法案例的证据链区分调查和处理决定","行政机关处理环境问题时，需要区分发现线索、调查核实和依法作出处理等阶段。仅凭一项事实不能推断处理结论。",'archive','执法过程','调查笔录','核实事实','决定文书','处理内容','未记载情节'],
    ["ethics-and-civil-code","从民法典事例理解法律规范和道德倡导的联系","课堂阅读民法典有关自愿紧急救助的规定时，保留行为性质和条文条件，再讨论其中体现的互助价值。",'records','互助与规范',['情境','条文核对','价值'],'自愿紧急救助','核对适用条件','互助'],
    ["law-role-reading","从生活场景找出规则维护的秩序和利益","理解法律在生活中的作用，可以先看材料中有哪些人、遇到什么问题，再分析相关规范维护了怎样的秩序与利益。",'queue','秩序保护','办理台',5],
    ["rules-and-resolution","按行动和结果分辨预先指引与事后调解","生活中的规范可以在事前为行为提供指引，发生分歧后也有解决争议的途径。读材料时要区分发生时间和作用。",'table','规则作用',['事前','事后'],['行动','作用'],[['说明约定','指引行为'],['依约调解','处理分歧']],0,0,'固定一个栏目再换一行。'],
    ["civil-code-encyclopedia","读懂社会生活百科全书这个比喻的范围","教材用百科全书比喻民法典涉及的生活场景广泛。理解比喻要说清共同点，也要防止把比喻理解成无所不包。",'branches','民事生活',['民事关系','另查规范'],[['买卖约定',1],['借用物品',1],['行政处罚',2]]],
    ["game-rule-meaning","辨认游戏约定并说明大家为什么要先听懂","游戏开始前先说好怎样轮流、怎样计分，遇到相同情况就按同一种办法处理，大家才能玩得明白。",'border','游戏约定','投点'],
    ["rule-and-effect","用活动前后变化说明共同规则的作用","说明规则的作用，可以说出原来有什么问题，大家按约定行动后又有什么不同。",'trends','轮候时插队','次',9,4,1],
    ["shared-square-survey","用公共秩序调查记录提出可检验的改进建议","调查广场活动中的秩序问题，既要记清争议发生的时段、地点和受影响的人，也要说明建议怎样回应问题以及如何回访。",'trends','插队现象复查','次',8,3,1],
    ["school-life-self-stop","在有吸引力的活动中按自己的约定及时停下","本页文字列举按时停止看节目、按计划锻炼等情境。判断自律时，先问约定的停止条件是什么，再看有没有人提醒和本人怎样做。",'due','到点停下','游戏','画画',10],
    ["school-life-consistent-alone","换了场所和熟人后仍按相同原则行事","活动文字对比学校与公园、熟悉的集体与外地餐馆，提示即使没有熟人监督，也要按照应有的要求行动。",'oneFactor','相同原则',['场所','对象','规则'],[['阅览室','食堂'],['陌生人','熟人'],['排队','插队']],[1,1,0]],
    ["school-life-shared-place","遇到公共场所的小麻烦时既守规矩又互相帮助","单元导语和车站图片提醒我们，公共场所里有很多人。每个人守规则、讲文明、互相帮助，都能给身边的人带来方便。",'talk','礼让与帮助','有人找不到队尾','需要我指一下吗','一起按顺序等'],
    ["global-classroom-repeated-exception","对反复破坏公共约定的行为提出有原则的补救","教材里的讨论让我们分辨哪些小过失可以谅解，哪些行为继续下去会影响更多人，需要明确制止并改正。",'stages','再次违反',['说明具体影响','坚持约定','商量如何补救']],
    ["global-classroom-local-pledge","把环境观察写成能回头核实的班级公约","小小环境观察员在公园看到小树的树皮受损，提出针对性的建议。制定公约时，可以加上一种检查建议有没有落实的办法。",'records','环境公约',['观察','约定','复查'],'纸屑散落','离开前整理','周五检查原处'],
    ["five-four-six-lower-common-basis","从治理依据辨认法治的含义","单元导读把宪法和法律作为治理依据，把维护公共秩序列为作用。",'branches','治理依据',['法治依据','个人偏好'],[['依法定职责',1],['凭好恶',2],['依程序处理',1]]],
    ["five-four-six-lower-rule-source","按制定者区分纪律道德与法律","课堂讨论比较不同规范，提示不能因为都要遵守就混为一类。",'branches','依据来源',['纪律','道德','法律'],[['校内守则',1],['社会公德',2],['国家立法',3]]],
    ["five-four-six-lower-treaty-order","在时间线上区分公约通过与签署","公约发展图列出多个年份，阅读时要分清联合国大会的行动和我国的行动。公约的通过与我国签署是不同事件。理解其意义还应联系在成长中受到关爱、表达想法和得到支持的具体情境。",'table','公约时间线',['1989年','1990年'],['行动方','行动'],[['联合国大会','通过'],['中国','签署']],0,0,'固定一个栏目再换一行。'],
    ["five-four-six-lower-media-roles","区分网络素养教育和平台服务约束","本页把学校的网络素养教育和网站平台应承担的责任分栏说明。",'table','网络责任',['学校','平台'],['对象','做法'],[['学生','素养教育'],['服务','落实保护']],0,0,'固定一个栏目再换一行。'],
    ["credible-adult-help","遇到持续不当对待时向可信成人求助","面临自己难以处理的持续威胁、欺负或羞辱时，可离开不安全场地并向家长、教师等可信成人说明经过。",'protection','持续困扰','不当对待','老师','安排保护'],
    ["recognize-traffic-signals-and-emergency-contact","根据交通信号和险情选择安全行动","过路先看交通信号和通行条件。需要紧急帮助时，按险情选择求助对象，清楚说明位置。",'checkList','通行条件',['信号允许','通道安全','看清路况'],[1,2,0]],
    ["respond-to-a-visible-hazard-in-a-shared-space","读懂公共设施旁的危险提示","看到设施损坏或提示危险时，先离开危险处，再向负责的成人说明位置。",'protection','设施提示','危险标记','管理人员','远离危险处'],
    ["report-a-public-facility-fault-precisely","按设施的用途和位置报告故障","先说明设施为谁提供什么服务，再报告具体位置和现象，使维护人员能找到问题。",'records','故障报告',['位置','设施','情况'],'阅读角','书架','隔板松动'],
    ["choose-help-without-adding-danger","发现险情时先保证安全再求助","发现险情要重视每个人的生命，先留在安全处、避开危险，再立即向能处置的人求助。",'protection','险情求助','险情','现场工作人员','安全等待帮助'],
    ["protect-personal-details-in-an-unfamiliar-contact","从陌生请求中识别不该提供的信息","遇到不熟悉的人或账号索要住址、联系方式等信息，先停止提供，向可信成人核实身份和用途。",'scope','陌生请求','信息展示','公开通知','小组草稿','个人资料'],
    ["decline-substance-pressure-and-get-help","面对烟酒或来历不明的物品作出拒绝和求助选择","是否参与一项活动可以由自己决定。遇到不明物品或他人持续施压，可去安全的地方找可信成年人帮助。",'protection','拒绝诱导','不明物品','家长','拒绝并远离'],
    ["seek-protection-despite-secrecy-request","在被要求保密时识别保护身体边界的求助方式","身体和私人空间应受到尊重。可以立即寻求保护、要求帮助继续下去，并选择适当的知悉范围。",'protection','保护边界','不适的要求','可信老师','继续获得保护'],
    ["differentiate-warning-and-legal-responsibility","从具体行为区分教育提醒和法律责任","不良行为应及时纠正。校内教育、违反行政管理规定和构成犯罪各有条件，责任须根据行为事实和法律规定判断。",'archive','行为与责任','校内记录','教育措施','处理文书','已认定事项','推测法律责任'],
    ["read-school-evacuation-map-for-an-assigned-route","按学校给定路线、集合点和指挥完成演练","校园演练图把所在点、获准路线和集合点连成可执行的指引。图的版本和现场通知要一致，并由学校教师组织实地演练。",'checkList','校内演练',['指定路线','集合点明确','听从指挥'],[1,1,2]],
    ["school-bullying-report-evidence","在校园欺凌情境中先提供保护，再区分观察和未经核实的说法","说明发生了什么、谁能及时帮助和哪些细节需另查。用适当渠道报告，避免二次传播伤害当事人的信息。",'protection','保护优先','同伴受欺负','老师','说明亲见事实'],
    ["match-a-child-protection-measure-to-the-setting-and-responsible-party","把未成年人保护措施与实施者和场景相配","家庭、学校、社会、网络、政府和司法保护可以相互配合。同一个孩子可能同时得到多方帮助，说明措施时要指出具体行动和场景。",'table','保护场景',['家庭','学校'],['行动者','措施'],[['监护人','日常照料'],['教师','校园保护']],0,0,'固定一个栏目再换一行。'],
    ["link-a-safety-rule-to-its-protective-purpose","说明安全规则保护谁并选择可行的替代行动","规则对应特定环境中的危险。先看警示的范围、对象和条件，再在允许的范围内选择能完成目的的做法。",'checkList','替代活动',['避开风险','不影响旁人','符合规则'],[2,1,0]],
    ["match-a-constitutional-protection-to-the-affected-person-or-property","先认清情境中的受保护对象，再连接条款","先查发生了什么、涉及谁，以及受影响的是公共财产、私人财产、人格尊严还是公共环境。再用课内所列条款的关键词配对。",'records','条文核对',['对象','情境','核对处'],'未成年人','校园活动','学校保护'],
    ["distinguish-the-seller-age-check-from-the-ban-on-sales-to-minors","从商店情境区分年龄核验与禁止销售","活动园列出零售经营者的提示标志、难以判明年龄时的核验及禁止向未成年人销售的规定，并配有代家长买酒的提问。 把核验的适用情形、谁负有核验责任以及已知顾客未成年时的处理分开。",'table','商店情境',['年龄不明','未成年人'],['需核对','行动'],[['年龄','按规定核验'],['禁售商品','不得销售']],0,0,'固定一个栏目再换一行。'],
    ["distinguish-a-right-to-report-from-the-duty-of-staff-observing-signs-of-harm","分清公众有权反映与特定工作人员应当报告","书页对照任何组织或个人有权反映，与密切接触未成年人的单位工作人员在工作中发现疑似侵害等情形应当立即报告。 按行为人身份、发现情境和规则用语，区分公众反映的权利与相关工作人员的报告义务。",'table','疑似侵害',['公众','特定工作人员'],['情境','规则'],[['发现情况','有权反映'],['工作中发现','应立即报告']],0,0,'固定一个栏目再换一行。'],
    ["remind-a-peer-by-naming-the-item-to-check","用一句具体的话提醒伙伴","操场旁的衣服挂在栏杆上，同伴直接提醒小明别忘拿衣服。图中还列出小提示和小清单。",'twoWay','提醒伙伴','现在走廊很挤','我担心碰撞','我们慢点走好吗'],
    ["ask-for-a-reminder-while-correcting-the-error-yourself","分清自己改正和请别人提醒","四幅图分别呈现提醒、及时改正、回想原因，以及孩子请妈妈监督。改正自己的行动与他人的提醒各有作用。",'oneFactor','提醒方式',['任务','提醒','行动'],[['排队','整理'],['自查','同伴提醒'],['纠正','未纠正']],[0,1,0]],
    ["evaluate-a-help-seeking-choice-by-safety-not-bravery-labels","按安全处境和求助行动评价人物选择","讨论自我保护案例时，先看当事人面临的处境，再看保护自身安全和寻求支持的行动。不宜仅凭有没有当场争辩或反抗判断一个人勇敢与否，更不能把遭受侵害归咎于当事人。纸面评价不能代替现实中的成年人保护和专业帮助。",'protection','处境与选择','遇到麻烦','现场老师','到安全处说明'],
    ["separate-the-focus-of-praise-and-correction","分清老师肯定的表现和提醒调整的行为","第39页的小奇案例把写作受到肯定和数学课写小说受到批评分列，正文要求关注表扬与批评的具体内容。",'table','老师的话',['肯定','提醒'],['观察','回应'],[['主动归位','继续保持'],['漏标日期','及时补上']],0,0,'固定一个栏目再换一行。'],
    ["fivefour4-class-give-an-actionable-reminder-and-offer-a-repair","用善意提醒说清可改的行为和当下补救","根据架号复位能帮助下一组找到物料，也为同学提供当场改正的机会。",'twoWay','善意提醒','通道放了书包','担心有人绊倒','请移到架上好吗'],
    ["daily-rule-and-interest","从生活提示中读出行为要求和受保护的对象","一条提示往往既约定大家怎样行动，也说明要照顾谁的需要。把这两部分分开读，就能用具体情境解释规则为什么重要。",'records','提示与对象',['提示','要求','保护对象'],'保持安静','轻声交流','自习同学'],
    ["protect-child-situation","从具体困难找出保护措施要解决的问题","阅读未成年人保护事例时，可以先问孩子在哪里、遇到了什么困难，再看谁采取了什么行动。帮助是否合适，要联系具体需要判断。",'table','需要与保护',['困难甲','困难乙'],['困难','措施'],[['上下不便','坡道'],['读字吃力','大字版']],0,0,'固定一个栏目再换一行。'],
    ["help-request-sequence","按时间顺序整理求助时要说明的事实","遇到需要帮助的事情，可以向可信成人说明发生时间、具体经过、已有记录和希望解决的问题。亲眼看见的事和听来的判断要分开说。",'stages','求助经过',['起初情境','发生的事','现在需要']],
    ["absence-peer-response","辨认不良行为并核实同伴压力中的夸大说法","面对逃课邀请可以明确拒绝。遇到同伴持续施压时，可以向信任的老师或家长求助，也不要把少数人的说法当成全班意见。",'archive','同伴说法','亲见记录','少数人提议','班级约定','行为要求','所有人赞同'],
    ["online-message-risk","核对陌生网络请求背后的真实信息来源","面对突如其来的网络请求，要留意身份和来源是否经过核实。不能因为头像熟悉或转发次数多就轻信消息。",'scope','网络求助','核实前','公开指南','指定核验材料','私人资料'],
    ["match-help","根据不懂和不会做选择求助办法","有的难处是没有听懂，有的是实际做起来不顺。选择请教、看示范或再练时，要对准自己的问题。",'talk','不懂与不会','这一步我不会做','能演示一次吗','我再试一遍'],
    ["safety-source","按生活场景整理从不同地方学到的提醒","日常提醒有不同来源和适用场合。做学习卡片时把谁在提醒、在哪里用得上写清楚，方便查找。",'table','不同提醒',['家里','学校'],['场景','提醒'],[['物品存放','摆放整齐'],['集体出行','跟随安排']],0,0,'固定一个栏目再换一行。'],
    ["global-classroom-map-frequency","辨认分布图可以回答的范围问题","教材的分布图用不同标记呈现灾害类型和所在区域。能从图中读到的位置和需要另查的次数应当分开。",'archive','图例与范围','图例','灾害类型','分布标记','所在区域','发生次数'],
    ["global-classroom-direct-ripple","从一份记录里区分直接损失和后续影响","同一次自然灾害可能既损坏物品，也会让一些日常活动难以照常开展。按先后联系整理资料，能看清不同方面的影响。",'stages','损失追踪',['事件发生','物品受损','使用中断']],
    ["five-four-six-lower-protection-map","把保护儿童的行动放回日常场景","导读列出家庭、学校和社会生活等场景，说明对未成年人特别关爱的范围。家庭、学校和社会都与儿童成长有关。根据具体困难选择可信的成年人或现场服务人员，并说明自己需要的帮助。",'table','关爱场景',['学校','公共场所'],['困难','向谁求助'],[['找不到教室','老师'],['与家人走散','服务台人员']],0,0,'固定一个栏目再换一行。'],
    ["identify-whose-access-a-child-protection-measure-supports","从保护措施中找出受帮助的孩子和具体需要","说清哪个孩子遇到了什么困难，谁能提供帮助，措施能让孩子继续参加什么活动。求助时可以先向可信任的成年人说明情况。",'records','保护与需要',['儿童','困难','支持'],'新入学儿童','不熟悉校园','带领认路'],
    ["credit-collaboration-contribution","在小组成果中如实记录每人的贡献","共同完成的工作可以记录谁负责了哪些内容。遇到贡献不均时，先核对分工与实际交付。",'joint','贡献记录','协作供稿','篇',8],
    ["explain-a-rule-by-its-shared-purpose","用共同需要解释为什么要排队","大家共同遵守的先后顺序可以减少争抢，使有限的场地或材料有序使用。",'queue','排队与需要','借阅台',4],
    ["respect-individual-growth-and-private-questions","识别身心变化的个体差异并选择合适的交流范围","生长节奏、希望独立和需要帮助等体验可能因人而异。保护隐私、向可信的人或适当专业人员求助，有助于照顾自己。",'scope','交流范围','成长交流','科普读物','小组讨论材料','私人感受'],
    ["civil-right-object-and-remedy","按受影响的对象区分人身权与财产权","同一事件可以分别影响个人隐私、肖像或财产。把每一项事实对应到具体权益，才能明确当事人请求解决的问题。",'branches','影响对象',['人身权益','财产权益'],[['人格尊严',1],['自行车损坏',2],['个人隐私',1]]],
    ["recognize-equal-respect-across-occupations","根据实际贡献平等看待不同职业","工作地点、收入和是否容易被看见都不说明人的高低。看看每个人承担的工作和带来的帮助，尊重他们的劳动和成果。",'table','工作贡献',['清洁员','图书员'],['工作','带来便利'],[['整理街道','环境整洁'],['整理书架','方便借阅']],0,0,'固定一个栏目再换一行。'],
    ["share-household-decisions-using-time-skills-and-preference","按时间、本领和意愿平等商量家庭分工","每位成员都可以提意见、学本领。讨论时先看谁有时间、谁会做、谁愿意学，再决定怎样搭配。",'checkList','家务协商',['时间允许','能胜任','尊重意愿'],[1,2,0]],
    ["check-opportunity-and-procedure-for-fairness","依据参与机会、公开标准与复核程序判断公平","先明确规则衡量什么，再比较处境相近者能否按同一标准参与。有需要时消除无关障碍，并让受影响者能核对决定的依据。",'checkList','公平程序',['参与机会','标准公开','可以复核'],[1,1,2]],
    ["recognize-accessible-information-in-a-public-service","从信息怎样传达辨认无障碍服务","手语增加了可用的信息渠道，让更多观众能了解节目内容。 文字提示和广播传达同一地点、时间，直接补上了原来缺少的信息渠道。",'table','无障碍沟通',['视觉传达','听觉传达'],['困难','安排'],[['听不清','字幕'],['看不清','语音提示']],0,0,'固定一个栏目再换一行。'],
    ["select-and-attribute-a-case-for-an-equality-board","筛选能说明平等的案例并把出处写进板报","本页主题板报活动要求搜集、筛选典型材料并组织成不同栏目。",'archive','平等板报','事例记录','同等机会','来源页','资料出处','人人都满意'],
    ["distinguish-a-small-mistake-from-harm-that-needs-a-clear-stop","按实际影响决定宽容时需不需要划清边界","两个教材案例比较对一般小错的包容和对伤害行为的清楚制止，并让学生解释处理依据。",'oneFactor','宽容边界',['事件','影响','补救'],[['无意碰到','故意推搡'],['一次','反复'],['道歉改正','仍不改正']],[0,1,1]],
    ["fivefour4-class-check-rotation-opportunity-separately-from-work-completed","用轮岗表核查是否人人有体验机会，以及岗位实际完成没有","不能用安排直接替代完成。已排的明天时段应保留，错过的人另约。",'joint','轮岗覆盖','轮岗登记','人',10],
    ["fivefour4-class-separate-shared-preparation-and-fair-competition","在一次班际活动中分清共同准备和公平竞争","协作过程和比赛结果分别有记录，祝贺对方不影响本班贡献的真实性。",'table','班际交流',['共同准备','公平竞赛'],['任务','原则'],[['整理场地','合作'],['独立比赛','遵守规则']],0,0,'固定一个栏目再换一行。'],
    ["respond-to-a-peer-request-with-the-same-rule-and-a-fair-alternative","遇到熟人想破例时用共同规则和替代办法回应","本页讨论无人监督、结伴参加等情形，强调面对请求仍按规则做。",'queue','熟人请求','登记处',5],
    ["pep-eight-upper-constraints","用限制前后的结果解释必要规则怎样保障自由","限制抢占时间的行为，同时保留表达内容的自由，回应了问题。",'trends','通道堵塞','次',7,2,1],
    ["pep-eight-upper-fairness-impact","区分公平对个人机会和共同关系的影响","个人可以参与和争执减少分别体现公平对个人与共同生活的价值。",'table','公平的影响',['个人','集体'],['做法','影响'],[['同等报名','获得机会'],['公开评选','增加信任']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-justice","用公共利益和是非标准识别正义行为","要求按约归还有利于保障共同使用，受欢迎程度不决定行为是否正当。",'checkList','正义行为',['尊重权益','符合规则','兼顾公共利益'],[1,0,1]],
    ["pep-eight-upper-dignity","判断扶助制度是否兼顾实际保障和人格尊严","让需要者能有尊严地使用服务，才能把扶助落实。",'checkList','扶助制度',['回应需要','保护隐私','尊重选择'],[1,0,0]],
    ["pep-eight-upper-adjudication","区分公正程序与只求满意结果的判断","听取双方体现程序要求，说明事实和规则体现结论有据。",'oneFactor','程序与结果',['规则','复核','结果'],[['提前公布','临时改'],['可复核','无复核'],['满意','不满意']],[0,0,1]],
    ["sibling-same-choice","两人看中同一件东西时平等协商","活动里的两个孩子都想要蓝色物品，需要商量怎样选择。",'talk','共同使用','两人都想看','能否轮流看','一人先看一会儿'],
    ["equal-chances-home","说明家务和兴趣活动的机会应当平等","观点讨论涉及只教女孩做家务、只让男孩参加足球队等情形。",'oneFactor','平等机会',['参与者','任务','机会'],[['甲','乙'],['家务','兴趣活动'],['都可报名','限制一人']],[1,0,0]],
    ["equality-implementation","把男女平等的原则与权益保障实例对应","妇女权益材料可分成原则依据、具体规定与执行情况三层，各层回答的问题不同。",'oneFactor','权益保障',['性别','资格','机会'],[['女','男'],['符合','需复查'],['平等参与','受限']],[1,0,1]],
    ["electoral-conditions","完整读取选举权和被选举权的资格条件","阅读有关选举的材料，核对国籍、年龄及依法被剥夺政治权利的例外，避免遗漏限定语。",'checkList','资格完整性',['中国国籍','满十八周岁','未被剥夺政治权利'],[1,1,2]],
    ["recognition-and-teamwork","把希望得到肯定转化为公平合作","想在同伴面前展现长处是可以理解的。既要给自己展示的机会，也要听取他人意见并承认他人的贡献。",'together','共同进步','展示我的长处','如实认可伙伴','完成共同任务'],
    ["coexistence-different-interests","找出不同需要可以共存的公共安排","和谐并不要求兴趣和意见完全相同。协商时先说清各方需求，再讨论怎样通过时间或空间安排减少相互妨碍。",'table','共用空间',['阅读者','交流者'],['需要','安排'],[['安静','静读区'],['讨论','交流区']],0,0,'固定一个栏目再换一行。'],
    ["virtue-based-judgment","面对两难选择时把美德和行动理由对应起来","判断一种做法是否合适，可以先看涉及哪些人，再说明某种美德为何支持所选行动。",'table','美德与理由',['关爱','诚信'],['行动','依据'],[['询问困难','回应需要'],['如实说明','尊重事实']],0,0,'固定一个栏目再换一行。'],
    ["competition-sharing-principle","从规则和合作记录判断竞争是否良性","良性竞争要求遵守共同规则、尊重对手，也允许分享经验、共同进步。评价比赛时先核对具体行为和约定。",'checkList','良性竞争',['共同规则','如实记录','相互尊重'],[1,0,2]],
    ["uniqueness-not-ranking","分清个体差异和高低评价","每个人有自己的特点和经历。观察到不同可以帮助我们相互理解，不能直接推出谁更有价值。",'branches','差异与评价',['可见差异','高低评判'],[['兴趣不同',1],['肯定更差',2],['步调不同',1]]],
    ["global-classroom-common-courtesy","从身份交换后的对话检验待人的标准是否平等","国王和医生的故事引导我们关注一件事，同样是来寻求帮助的人，会不会仅因身份不同就得到不同的礼遇？",'oneFactor','身份互换',['发言者','行为','标准'],[['我','他人'],['迟交','按时'],['可以补交','不许补']],[1,0,1]],
    ["global-classroom-shared-goal","从共同目标和保留的差异解释和而不同","读过有关和而不同的古语，可以在共同活动中找两个线索，大家一起做成了什么，还保留着哪些不同喜好。",'wishes','和而不同','共同办展','画展','摄影展'],
    ["five-four-six-lower-shared-special","看出共同保障与特别关照的联系","介绍基本权利时还列举儿童、老人等群体，适合对照共同和特别两层意思。",'table','共同与特别',['全体同学','视力不便'],['需要','安排'],[['阅读','配备图书'],['看清字','增设大字版']],0,0,'固定一个栏目再换一行。'],
    ["keep-restricted-material-out-of-public-display","按公开范围处理国家安全教育展的材料","保密义务和正式公开规定约束资料的使用。看过、转发过或改动封面与主管方允许公开是不同的事情。",'scope','展览材料','教育展','公开展页','限组审阅稿','未授权文件'],
    ["online-incident-privacy","在核验网络求助时控制未成年人隐私披露","消息真实性和个人信息的必要使用范围要分别判断。向能处理问题的人提供必要材料，对外说明时去除无关身份线索。",'scope','求助核查','保护儿童','公开求助渠道','协作核对单','个人身份信息'],
    ["apply-a-queue-boundary-to-protect-the-person-at-a-service-window","根据等候线判断谁能上前并保护正在办理者的隐私","轮到哪个人、窗口是否请他上前，要查告示和现场提示。队伍按顺序移动时，仍要守住等待界线，使他人的谈话和正在出示的信息不会被旁人轻易看听。",'queue','保护隐私','办理区',4],
    ["compare-two-help-offers-by-privacy-and-recipient-choice","比较帮助方案时同时核对隐私与接受者选择","教材用两种可供比较的捐助安排，讨论表达善意时要看接受者需要、个人信息与自愿选择。",'scope','帮助边界','支持方案','公开服务介绍','指定安排','个人隐私'],
    ["keep-a-help-request-out-of-unagreed-public-sharing","尊重求助人的意愿，区分协作所需信息和可公开信息","本页明确提出关心应以平等、隐私和受助者的意愿为前提。",'scope','协作范围','志愿服务','活动须知','内部分工','求助者身份'],
    ["distinguish-displayable-project-details-from-private-details-on-a-draft","给大家展示作品时区分作品内容和个人资料","原页提醒个人资料的披露范围影响日常生活，练习只用假设栏目，不填任何真实资料。",'scope','展示作品','班级展','已授权作品','内部评语','个人资料'],
    ["message-privacy","从信件和电子交流区分接收与公开的范围","能接收一封私信，不能据此推定对方同意向更多人披露其中的私人内容。",'scope','信件去向','邮件','公共通知','定向邮件','私人信件'],
    ["minimal-data-example","从个人信息处理情境核对目的与必要范围","读个人信息保护材料时，要能解释每个收集项目与处理目的有什么直接关系，并检查展示副本。",'scope','最小范围','活动组织','公开安排','内部任务单','无关私密信息'],
    ["portrait-forwarding-boundary","从照片的用途与接收者识别个人边界","同意拍照与愿意被改图、转发是不同的事。处理他人照片时，应考虑当事人意愿以及资料最终会到谁手中。",'scope','照片用途','图片展','授权展出照','限组参考照','未授权照片'],
    ["five-four-six-lower-public-scope","分清查验信息与公开信息的范围","阅读角提到证件和单据里的个人信息，提醒辨别需要核对和可以展示的内容。",'scope','查验与公开','核对资料','已公开说明','内部查验单','个人证件'],
    ["match-contract-fields-to-specified-promises-and-delivery","从示例合同核对谁交付、交什么和何时交付","合同的数量、质量、价款、交货和付款回答不同问题。比较约定与实际交付时，先选正确字段，再配同一批次的记录。",'records','交付约定',['谁交','交什么','何时交'],'供货一方','约定材料','周五前'],
    ["line-up-the-same-field-and-unit-in-product-label-comparisons","把同类商品标签的同一栏和单位对齐再比较","两个包装都要换成每整包的张数。乙共有 3 × 12 = 36 张，比较口径统一后才能决定。",'labelsCompare','包装'],
    ["preserve-display-condition-and-sample-boundaries-while-shopping","看懂可试样品的提示，保持货架可供后来者使用","工作人员可以说明有没有样品或演示办法。先问再试，能同时保留商品原状和他人的选择机会。",'checkList','查看样品',['允许试用','按要求取用','放回原位'],[1,1,0]],
    ["distinguish-ad-recognition-from-purchase","分清记住广告、了解用途和实际购买","看过广告后，记得名字、说出用途、买了商品各有不同的证据。不要把前一种反应当成后面的结果。",'stages','从看到到购买',['记住广告','核实用途','实际购买']],
    ["trace-false-ad-effects-across-people","沿着失实宣传找出不同人受到的影响","一条不实消息可能先改变顾客的选择，也可能影响认真说明情况的其他人。逐一核对每个人遇到了什么。",'table','失实宣传',['消费者','经营者'],['影响对象','可能影响'],[['购买判断','误购'],['信誉','失去信任']],0,0,'固定一个栏目再换一行。'],
    ["locate-package-fields-by-question","按想查的问题定位包装上的栏目","看包装时，先把问题转换成栏目名。谁生产、哪里生产、装了多少，分别要在不同位置找。",'table','包装栏目',['数量','联系生产者'],['问题','栏目'],[['装多少','净含量'],['谁生产','厂名']],0,0,'固定一个栏目再换一行。'],
    ["record-purchase-details-at-counter","离开柜台前核对实物和购物小票","把小票上的品名、件数和金额与实际拿到的物品对照，有疑问时当场请店员一起核实。",'oneFactor','购物核查',['名称','数量','价格'],[['文具盒','彩笔'],['两件','一件'],['每件5元','每件6元']],[0,1,0]],
    ["test-shopping-wish-without-peer-example","去掉同伴的购买经历再检查自己的理由","别人有了新东西，自己也容易心动。暂时不提同伴，看看还能不能说清现在有什么任务缺少合用的物品。",'oneFactor','购物理由',['他人','需要','预算'],[['已买','没买'],['确有需要','已有'],['满足','超出']],[1,0,0]],
    ["fair-shopping-review","用具体购物经历写公正的评价","教材把商店里的礼貌和网上评价放在一起。评价时写清自己真正经历的事情，分开商品本身、送达情况和个人喜好。",'records','消费评价',['物品','可见事实','评价'],'练习本','页数与标签相符','本次符合说明'],
    ["accept-no-alternative","购买愿望暂时无法满足时找一个可行的替代办法","教材对话展示家人和孩子看待购买要求的不同角度。先听清家人考虑的条件，再说自己为什么想要，有时可以换个办法实现愿望。",'ledger','购买替代','铅笔',4,2,3,5,6],
    ["demand-and-response","从商品供应变化找出生产者怎样了解需求","活动园用工厂与商店的对话呈现生产和销售方式变化。",'stages','生产者调查',['观察销量','收集意见','调整供应']],
    ["community-environment-habit-evaluation","用前后对照评估班级减量行动","评价节约行动，应比较条件尽量相近的记录，明确统计对象和时段。只看一次结果可能有偶然性。",'trends','用水减量调查','升',12,8,1],
    ["uneven-development-readable-indicators","读分组数据解释发展不平衡和需要日益多样","总量、不同群体的可及性与服务质量回答不同问题。比较具有共同口径的分组指标，才能看出哪些需求未得到充分满足。",'table','地区需求',['甲地','乙地'],['现有服务','新增需要'],[['有图书室','增设夜读'],['尚无书屋','就近借阅']],0,0,'固定一个栏目再换一行。'],
    ["compare-output-and-foreign-trade-as-different-indicators","从两个指标分别说明生产和对外贸易的变化","国内生产总值反映经济总体状况，进出口总额反映对外贸易规模。相同单位并不意味着指标相同，每幅图的每格大小也要单独核对。",'table','经济指标',['生产','对外贸易'],['指标','变化示例'],[['生产总值','增加'],['进出口额','下降']],0,0,'固定一个栏目再换一行。'],
    ["define-an-observation-unit-for-a-public-order-survey","把公共秩序调查的观察单位、时段和改进建议对应起来","公共秩序调查应记录观察对象、时间和在哪里算一次。报告先说明观察范围，再把建议和复查办法对应到实际发现。",'records','秩序调查',['观察单位','时段','建议'],'排队人数','放学后十分钟','增设引导标识'],
    ["read-juvenile-case-shares-with-the-correct-review-stage-and-population","限定未成年人检察图表的统计对象和分母","图表给出2024年检察机关受理审查起诉未成年人犯罪主要罪名分布，五类合计69.4%，其余类别合计30.6%。 在转述未成年人检察统计时保留年份、受理环节与人群边界，区分人数分布与全部儿童发生率。",'shares','起诉受理分布','五类合计','其余类别',69.4,'2024年受理审查起诉的未成年人犯罪主要罪名分布'],
    ["read-public-statistical-bars-with-their-axis-origin-and-unit","按坐标起点和单位核验公共统计柱图的总量比较","纵轴从非零数值开始时，露出的柱高只表示高于起点的部分。比较总量要回到同一单位下的实际读数，不能只比柱形看起来多高。说明经济发展成就时应标明指标、年份和单位。纵轴截短会放大柱形的视觉差异，示意数值不能当作真实年份的统计值。",'axis','总量'],
    ["limit-a-public-chart-claim-to-its-population-and-period","不把特定人群和年份的统计外推到所有人及未来","统计图回答的是指定对象在所列时段中的情况。图外地区、未列人群和未来变化需要另外的材料，已有结论也不能代替每个家庭的具体经历。可以据图说明所列时期农村贫困人口的变化。若要说明具体家庭生活怎样改变，还要查阅对应的家庭资料。",'records','图题边界',['年份','群体','不能推出'],'2012至2020年','中国农村贫困人口','所有人未来情况'],
    ["preserve-a-cooperation-figures-cutoff-unit-and-qualification","转述建设合作数据时保留截止日期、单位和约数","第29页的第一项探究材料把截至2024年9月的建设情况按铁路、公路、桥梁和港口区分，同时使用超过、近等限定。项目规模和实际收益要分别取证，了解各方需求才能说明合作的意义。",'records','合作数据',['时点','类别','限定'],'截至2024年9月','建设项目','保留约数与单位'],
    ["distinguish-a-positive-growth-slowdown-from-a-fall-in-total-output","区分增速回落和总量下降","第43页图纵轴标增长速度，2023和2024两个点分别是5.4%和5.0%，图线下降而数值仍为正。在基数为正时，较低的正增长率仍表示总量增加。评价发展还应结合其他指标。",'growth','增速与总量'],
    ["classify-joint-project-panels-by-type-and-reporting-window","把合作成果信息图拆成文件、参会、投资和贸易栏","第50页信息图分别列论坛参与及成果、累计合作文件、年度非金融直接投资额和进出口额。",'table','合作成果',['资金往来','商品交易'],['指标','单位类型'],[['投资额','金额'],['进出口额','金额']],0,0,'固定一个栏目再换一行。'],
    ["compare-waste-records-over-equal-periods","对齐垃圾调查的时长和计量单位","对照两个班的记录前，先检查谁被计入、记了几天、用什么单位。口径不一样时，先补资料再判断。",'trends','垃圾调查','千克',8,6,1],
    ["read-ethnic-distribution-count-with-its-scope","读懂分布统计数的对象和范围","读表时先找“数的是什么”，再找“在哪些地方都有记录”。符合分布条件的类别数和人口总数是两种不同的量。人口和分布范围不能用来决定谁更有发言权。共同活动中平等参与、相互了解有助于民族团结。",'archive','民族分布','图例','统计对象','图示范围','涉及地区','文化价值高低'],
    ["influence-multiple-dimensions","按不同维度读懂世界格局变化的证据","综合影响力可以从经济、科技、文化等方面观察。各项指标的单位和含义不同，说明世界多极化趋势需要多方面的长期资料。",'branches','影响维度',['经济','科技','文化'],[['订单数量',1],['科研报告',2],['艺术巡展',3]]],
    ["exchange-era-comparison","在跨时代交流资料中识别统计口径变化","留学与国际交流年表呈现不同阶段的变化。比较时要核对起止年份、涉及对象以及统计的是累计人数还是当年人数。累计交流人数反映一段时期的规模，个人规划还需核对当期机会、参与条件与自身目标。",'oneFactor','交流统计',['时期','范围','单位'],[['早期','近期'],['单地','多地'],['次数','人数']],[1,1,1]],
    ["delegate-statistics","读代表构成数据时核对类别和统计整体","描述人大代表构成时，先确认届次和代表总数，再核对不同类别是否可能交叉。",'records','代表构成',['类别','整体','计算'],'分组人数','本届代表总数','分组除以整体'],
    ["regional-autonomy-map","从行政区名称和人口资料分辨自治地方与民族分布","材料讲述不同民族共同生活劳动的情境。自治地方名称与当地实际人口构成要分开查证。",'archive','自治与分布','区划名称','自治地方','居民资料','多民族共居','只有一个民族'],
    ["output-level-and-rank","给经济成就中的不同指标标明对象和口径","比较经济成就时，要说明数据衡量什么、什么时期、属于总量还是平均量，不能把一项排名移给另一项。",'table','指标口径',['生产','贸易'],['对象','限定'],[['境内生产','一定时期'],['进出口额','贸易范围']],0,0,'固定一个栏目再换一行。'],
    ["global-classroom-join-sources","给国际组织介绍卡配上能核对的资料来源","准备国际组织介绍卡时，可使用组织公开资料和带日期的报道。遇到内容不同，先看两份资料各在回答什么问题。",'archive','组织资料','宗旨文件','成立目标','成员名单','参与方','未公开分工'],
    ["global-classroom-separate-scale","按人数与范围分别说明战争给人们带来的影响","阅读第二次世界大战带来伤害的资料，先看各项数据统计什么。波及多少地方与多少人卷入分别让我们了解影响的不同方面。",'table','战争影响',['人数','范围'],['统计内容','单位'],[['卷入人口','人'],['涉及区域','地区']],0,0,'固定一个栏目再换一行。'],
    ["separate-uneven-access-from-insufficient-capacity","从服务数据区分地区差距与供给不足","看地区差距，要用同一指标比较不同地区。看供给能否满足需要，要把供给量与需求量放在同一范围比较。两地供给相同也可能都不足，两地供给不同也未必能直接断定哪一地不足。",'supply','供需比较','服务名额','个',20,25,30,15]
  ],{queue,pledge,stages,branches,checkList,oneFactor,due,table,records,border,voice,together,archive,trends,talk,protection,scope,twoWay,joint,wishes,labelsCompare,ledger,shares,axis,growth,supply});


  const timeline=(name,a,b,total,pa,pb,da,db)=>['重新安排“'+a+'”和“'+b+'”。示例长度分别为 '+pa+' 和 '+pb+' 分钟。可用时间为 '+total+' 分钟，拖动两个截止时点再对调次序，找出超期的任务。',[C('先做',[a,b],1),R(a+'期限',0,total,da,'分钟'),R(b+'期限',0,total,db,'分钟')],([k,m,n])=>{
    const w=275/total,t=[pa+(k?pb:0),pb+(k?0:pa)],dead=[m,n],bad=t.map((v,i)=>Math.max(v-dead[i],0));
    return [head(name+' · 竖线为期限')+repeat(2,i=>{const y=82+i*69;return line(43,y,318,y,fog,22)+rect(43+(t[i]-[pa,pb][i])*w,y-10,[pa,pb][i]*w,20,bad[i]?orange:teal,5)+
      line(43+dead[i]*w,y-18,43+dead[i]*w,y+16,rose,2)+tap(0,i,words(180,y-22,[a,b][i]+' · 第 '+t[i]+' 分钟完成',300))})+words(43,189,'起点',55)+words(317,189,total+' 分',72),
      '先做'+[a,b][k]+'。'+[a,b].map((s,i)=>s+'限时 '+dead[i]+' 分，'+(bad[i]?'晚 '+bad[i]+' 分':'按时')).join('。')+'。'+(sum(bad)?'对调试试，仍超期时要商量调整。':'两项均赶上本次期限。')];
  }];
  const vote=(name,a,b,reason)=>['本班模拟两案表决，10 人每人投一票，过半数通过。拖动票数，切换征询与正式表决，查看少数意见是否有独立记录。',[R(a,0,10,7,'票'),C('环节',['征询','表决']),C('意见记录',['只记票数','另记理由'])],([n,k,j])=>{
    const x=n===5?'平票':n>5?a:b;
    return [head(name+(k?' · 表决':' · 征询'))+repeat(10,i=>tap(0,i+1,avatar(35+32*i,73,i<n?teal:plum,2,.57)))+
      tag(92,114,a+' '+n+' 票',157,mint)+tag(266,114,b+' '+(10-n)+' 票',157,wash)+
      words(180,151,j?'另记 · '+reason:'暂只保留票数',315,j?forest:slate)+track(0,n,10),
      a+' '+n+' 票，'+b+' '+(10-n)+' 票。'+(!k?'目前是征询，没有作出决定。':n===5?'未过半，按原程序再议。':x+'过半。')+(j?'已另记“'+reason+'”。':'票数不能说明具体理由。')];
  }];
  const relay=(name,a,b,c,d)=>['追踪“'+name+'”的记录链。逐项查阅各节点的凭据，切换不同凭据组合。后一环要另有证据，前一环的完成不能代替。',[C('起点',['未核',a],1),C('办理',['未核',b]),C('反馈',['未核',c]),C('效果',['未核',d])],v=>{
    const facts=[a,b,c,d],x=[84,275,275,84],y=[77,77,152,152];
    return [head(name+' · '+sum(v)+' / 4')+arrow(159,77,198,77)+arrow(275,96,275,130)+arrow(198,152,159,152)+
      repeat(4,i=>tap(i,1-v[i],tag(x[i],y[i],(v[i]?'✓ ':'○ ')+facts[i],143,v[i]?mint:fog)))+
      words(180,118,'证据链',96,slate,13),
      '已核对 '+(facts.filter((f,i)=>v[i]).join('、')||'零项')+'。'+(v.includes(0)?'最早待查“'+facts[v.indexOf(0)]+'”。'+(v[3]?'效果记录还要结合过程核对。':'尚不能确认效果。'):'本图四环均有记录，结论限于记录范围。')];
  }];
  const mapVisit=(name,places,tasks)=>['跟着示意图给任务找去处。点人物切换任务，点建筑规划路线，比较到达地点与服务项目。蓝线是示意路径，不表示实地距离。',[C('要做的事',tasks),C('目的地',places,1)],([m,k])=>{
    const x=61+119*k;
    return [head(name)+repeat(3,i=>tap(1,i,house(61+119*i,82,1.28,i===k?teal:clay)+tag(61+119*i,106,places[i],106,i===k?mint:ivory)))+
      line(61,138,299,138,fog,8)+repeat(3,i=>line(61+119*i,137,61+119*i,122,fog,6))+
      line(59,138,x,138,blue,4)+arrow(x,143,x,121,blue,3)+tap(0,(m+1)%3,avatar(47,171,teal,m===k?0:2,.87)+bubble(198,170,tasks[m],216,0,sky)),
      '计划'+tasks[m]+'，目前走到'+places[k]+'。这里可'+tasks[k]+'。'+(m===k?'与示意场所用途相符。':'在图上再找一处更合适的地点。')];
  }];
  const access=(name,placeName,need,feature)=>['在“'+placeName+'”入口设计中试用服务。切换来访者是否遇到“'+need+'”，再看开放时段与辅助设施能否共同满足本次需要。',[C('服务',['未开放','开放'],1),C('使用困难',['无',need],1),C('提供便利',['未提供',feature])],([a,b,k])=>{
    const can=a&&(!b||k);
    return [head(name)+rect(234,51,108,102,sky,8)+path('M230 59L287 38L345 59Z',ocean)+rect(264,96,49,57,a?teal:slate,4)+
      words(288,83,placeName,98)+words(288,126,a?'开':'闭',40,paper)+avatar(can?186:46,129,blue,can?0:1)+
      (can?arrow(211,133,251,133,teal):line(166,93,166,153,orange,5))+tap(2,1-k,tag(111,68,k?feature:'没有辅助安排',183,k?mint:fog))+
      tag(180,176,b?need:'本次无此困难',235,b?peach:mint),
      placeName+(a?'开放。':'尚未开放。')+(k?'已设置'+feature+'。':'尚未设置'+feature+'。')+(can?'这次可按图示使用，实际使用情况仍要查记录。':a?'当前困难没有解决。':'开放是前提。')];
  }];
  const observe=(name,loc,job,good,bad)=>['把“'+loc+'”的观察图切到同一范围，分别核查可用与待维护的项目。图标可切换状态。改变报告范围，看看能否代表更大的地点。',[R('可用',0,good+bad,good,'项'),C('报告范围',[loc,'整个地区'])],([a,k])=>{
    const n=good+bad;
    return [head(name+' · 拟报告'+(k?'整个地区':loc))+repeat(n,i=>{const x=360*(i+.5)/n,c=i<a?teal:clay;
      return tap(0,i+1===a?i:i+1,rect(x-23,79,46,33,c,5)+dot(x,94,9,paper)+words(x,99,i<a?'✓':'!',16,c)+words(x,137,job+(i+1),320/n))})+
      track(0,a,n),
      '共观察 '+n+' 项，'+a+' 项可用、'+(n-a)+' 项需核查。'+(k?'范围超出这次观察，不足以代表整个地区。':'仅限'+loc+'。')];
  }];
  const fit=(name,use,items,prices,max)=>['先试“'+use+'”是否合用，再调整预算。一项可以很便宜但不能满足需要。图中价格仅供示范。',[C('物品',items),R('预算',0,max,prices[1],'元')],([k,n])=>{
    const p=prices[k],ok=k>0;
    return [head(name+' · '+use)+repeat(3,i=>tap(0,i,tag(62+118*i,64,items[i],110,k===i?mint:paper)+
      words(62+118*i,109,prices[i]+' 元',94)+words(62+118*i,143,i?'合用':'不合用',113,i?forest:rose)))+track(1,n,max),
      items[k]+'要 '+p+' 元，预算 '+n+' 元。'+(!ok?'不能完成任务，价格低也不能代替。':n<p?'合用但差 '+(p-n)+' 元。':p>prices[1]?'合用且预算内，仍有价格更低的合用项。':'满足要求且在示例中花费较低。')];
  }];
  register([
    ["responsible-digital-citation","作业引用材料时区分引用和署名","学习中需要引用材料时，可以按要求指出原作者、出处和引用范围，并分清自己的分析在哪里。",'checkList','引用材料',['引用有标记','作者写明','出处可查'],[1,0,2]],
    ["respect-difference-language","把评价做法和给人贴标签区分开","反馈可描述自己看到的行为、其影响和需要调整的事项。笼统标签往往让原因更难说清。",'branches','评价范围',['具体行动','贴标签'],[['漏交一次',1],['总是懒惰',2],['图例清楚',1]]],
    ["admit-and-repair-a-mistake","说清自己的错误并补救","先如实说明自己做了什么，再采取能补救这件事的行动。",'stages','出错后',['说清错误','向对方道歉','补正记录']],
    ["connect-core-values-to-a-case","为具体行动找出对应的价值词","社会主义核心价值观包括诚信、友善等词。选词时要看事情里哪一个行动最有辨别力。",'branches','行动与价值',['诚信','友善','责任'],[['如实汇报',1],['耐心陪伴',2],['完成值勤',3]]],
    ["identify-persistence-in-a-recorded-action","从克服困难的连续行动识别自强","有困难时继续想办法和行动，才有根据说明一个人在自强。结果和口号都需要结合实际经过理解。",'relay','坚持练习','找到困难','开始尝试','根据结果调整','再次完成'],
    ["keep-attention-on-the-current-instruction","听清当下任务再动手","先听完当前要求，说清要做的第一步，需要时发问，再动手操作。",'records','行动前听清',['任务','对象','完成标记'],'分发材料','每个小组','组长确认'],
    ["document-whom-a-public-service-helped","用历史人物事迹中的具体行动解释服务宗旨","服务宗旨可以通过对群众需要的了解、采取的行动和实际效果来说明。行动档案和个人回忆回答不同问题。",'archive','服务宗旨','行动档案','采取的措施','群众回忆','实际感受','全体都满意'],
    ["virtue-from-conduct","依据行为理解传统美德与见贤思齐","读人物事例时，依据他做了什么、对谁产生作用辨认具体美德。把可学习的做法放到新情境并写出可观察行动。",'stages','见贤思齐',['读到守信','找到生活场景','按时赴约']],
    ["explain-how-a-technology-changed-a-task","用同一个生活任务比较技术带来的变化","先说人们都要完成哪件事，再找工具、做法和结果有什么变化。记录里能看出的是哪一方面，就解释哪一方面。",'oneFactor','技术变化',['任务','工具','用时'],[['查同一词','读整本书'],['纸质','电子'],['三分钟','一分钟']],[0,1,1]],
    ["distinguish-rural-contracting-from-special-economic-zones","用具体做法区别农村改革和对外开放试点","家庭联产承包责任制改变了农村生产经营安排。设置经济特区是对外开放的举措。两类材料都与改革开放有关，却回答不同的问题。",'table','改革开放',['农村改革','开放试点'],['举措','着眼处'],[['家庭承包','生产经营'],['设置特区','对外开放']],0,0,'固定一个栏目再换一行。'],
    ["defend-dignity-without-denigrating-others","区分对行为的批评和对人格的贬损","承认和改正具体错误可以与维护人格尊严同时进行。回应不当称呼时说清影响，并给对方留出纠正的机会。",'branches','批评边界',['评价行为','人格贬损'],[['时间写错',1],['骂人无用',2],['建议订正',1]]],
    ["trace-how-a-technology-changes-a-specific-task","用明确的任务和步骤解释科技应用的改变","说明技术影响时先确定任务，再比较前后步骤和结果。相同技术用在不同事务上，解决的困难可能各不相同。自助设备会改变办理步骤。比较前后流程，还应了解不熟悉设备的人如何获得帮助。",'relay','技术改变','确定查找任务','使用检索','核实内容','记录用时'],
    ["compare-old-and-new-products-on-the-same-everyday-task","按一个相同任务比较旧物和新产品的便利","印刷第37页的家人调查区分过去和现在使用的工业物品，并请同学根据实际需要想象可改进的产品。",'oneFactor','新旧比较',['任务','产品','结果'],[['看时间','记步'],['旧表','新表'],['能看清','难看清']],[0,1,1]],
    ["name-the-need-behind-a-teachers-specific-help","从老师的具体行动推知当时回应的需要","第43页的故事与两幅活动图分别写出教师留心学生处境、了解经过或提醒课间活动。题目使用另编对话。",'records','教师回应',['学生困难','行动','变化'],'不懂题意','分句讲解','能复述问题'],
    ["distinguish-a-school-reply-from-a-student-action-and-check","按学校回复区分试行、确认和学生行动","第60页将学生建议、校长回复和学生行动方案分开。情境只处理校内日常安排，不引入条文。",'branches','回复进度',['学校试行','正式确认','学生行动'],[['暂试一周',1],['决定保留',2],['登记情况',3]]],
    ["reorder-a-school-list-when-important-due-times-change","按重要程度和新期限重排少量任务","规划页在制订时间表后分别讨论一天之内和长期安排，强调用轻重缓急决定先后。",'timeline','新期限','交展板名单','做彩色边框',10,4,6,5,10],
    ["support-a-comment-on-a-kind-act-with-effect-without-guessing-motive","评价友善行为时先用已知效果再限定对动机的判断","针对同一项友善举动，教材并排呈现受益人感受与网友对动机的揣测，让读者拟自己的留言。",'archive','友善行为','现场观察','主动让座','当事人反馈','得到帮助','唯一动机'],
    ["fivefour4-class-connect-a-shared-experience-to-an-observed-class-change","从班级回忆中找出一件事和它带来的可见变化","帮助新同学的行动比装饰和日期更接近要核对的变化。",'records','班级回忆',['时间','事件','变化'],'开学第一周','共建图书角','课间可以借书'],
    ["name-the-learning-gain-in-a-group-activity-without-using-the-ranking-as-proof","用活动中的做法说清学了什么，不只看排名","课首用小组展示和词语活动说明在参与中也能学习。",'table','活动收获',['采访','接力'],['做法','学到的事'],[['提前列问题','倾听'],['核对交接','配合']],0,0,'固定一个栏目再换一行。'],
    ["explain-why-one-learning-method-fit-and-what-should-change-in-a-new-task","写方法卡时说明适用任务和换题后的调整","本页并列调查、查阅、整理和观察，要求把适合自己的方法写下来并运用。",'table','方法迁移',['了解意见','查证日期'],['方法','调整'],[['调查','调整对象'],['查阅','核对版本']],0,0,'固定一个栏目再换一行。'],
    ["connect-a-research-motivation-to-a-speakers-own-stated-reason-and-actions","按当事人的话和持续行动理解研究动机","本页用科学家所说的不同理由和持续行动说明好奇、责任以及研究过程中得到的收获。研究工作既有提出问题的创造性劳动，也需要长期整理和核对资料，介绍成果应尊重不同岗位。",'archive','研究动机','人物自述','本人理由','长期记录','持续研究','唯一动力'],
    ["link-a-public-minded-contribution-to-a-real-action-and-its-recipients","介绍服务大家的贡献时写清行动和受益者","本页活动邀请同学交流科学工作者对公共事业的具体贡献。",'records','服务介绍',['具体行动','受益者','变化'],'整理借阅卡','借书同学','查找更快'],
    ["match-a-student-s-considerate-action-to-a-specific-workload","找一项学生可做而且能减少老师返工的行动","本页把尊敬和体贴落实到写清作业、与同伴相处等学生可以承担的日常行动。",'checkList','交作业前',['标清页码','顺序正确','对照要求'],[1,0,2]],
    ["link-a-helpful-act-to-the-persons-stated-need-or-response","从助人对话说清行动接住了对方哪种需要","本页从身边普通的助人对话与反应介绍友善行动。",'help','回应需要','一个人拿不下','要我拿一部分吗','一起拿到桌边'],
    ["match-a-quiet-space-rule-to-an-observable-benefit","用可观察的结果说明低声规则照顾到谁","本页以阅读空间的安静规则讨论规则所保护的共同需要。",'voice','低声交流','读者安静看书',8],
    ["apply-a-shared-turn-rule-equally-in-a-simulated-public-service","用同一规则处理两人的轮候顺序","本页把生活规则同公平和有序联系，并以结账等情境说明作用。",'queue','美术角预约','美术角',3],
    ["translate-a-self-description-metaphor-into-one-checkable-action","把想成为怎样的人换成能试一次的行动","原页用比拟描述个人期望，并追问理想中的特点在日常意味着什么。",'records','小行动',['愿望','今天尝试','复核'],'成为守信的人','按约还书','查归还记录'],
    ["isolate-one-mistake-from-a-global-self-label-and-name-a-small-repair","从一件没做好的事找出可调整的做法","阅读角将课堂失误和家庭中的不耐烦放在成长情境里，要求针对发生的事认识自己。",'stages','改进做法',['漏带课本','前晚列清单','次日再检查']],
    ["compare-low-price-with-task-fit","比较低价和能否完成实际任务","节约时先看能否完成任务，再在满足要求的物品之间比较开支。单件便宜却不合用也会白花钱。",'fit','合用再省钱','收纳大图',['小袋','普通大袋','加饰大袋'],[3,5,8],10],
    ["pep-eight-upper-identity","用交往对象解释同一人的不同社会身份","同一个人可以在不同交往关系中承担多重身份。",'table','社会身份',['面对家人','面对老师'],['关系','行动'],[['家庭成员','分担家务'],['学生','参加学习']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-dimensions","区分社会化中的技能、规范和角色学习","通讯员与交稿职责配对，体现学习扮演社会角色。",'branches','社会化',['技能','规范','角色'],[['学会操作',1],['遵守约定',2],['成为组长',3]]],
    ["pep-eight-upper-prosocial","把关心社会落实为持续的亲社会行为","持续听取需要、调整行动，能让关心社会成为习惯。",'pledge','持续服务','周五整理阅读角','怎样交接','调班后补值'],
    ["pep-eight-upper-order","从各方配合的行动识别有序状态","名单传递与入场衔接直接关系比赛能否顺利进行。",'queue','有序配合','借还台',5],
    ["pep-eight-upper-exemplars","从身边榜样的实际行为提出可模仿的行动","具体行动支撑责任感的判断，也给出了可模仿的做法。",'together','从榜样学','同伴主动归位','我照着收拾','维护整洁'],
    ["pep-eight-upper-proceedings","按教材描述的审理任务辨认三类诉讼","甲的核心是民事纠纷，乙围绕犯罪事实和刑事追究。",'branches','诉讼任务',['民事','行政','刑事'],[['买卖纠纷',1],['审查行政行为',2],['刑事追究',3]]],
    ["pep-eight-upper-civic-values","把担当责任的行动与要维护的价值对应起来","复查减少不公，引导便利来宾，两种岗位都需要主动担责。",'table','责任与价值',['值日','归还'],['行动','价值'],[['完成分工','负责'],['按时还书','守信']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-autonomy","区分在规则内自主选择和要求随心所欲","共同限时照顾每个人的机会，也保留了选择内容的自主性。",'border','游戏中的自由','落点'],
    ["pep-eight-upper-tradition","从人物表态和随后行动解释精神传承","不同时期的实际选择共同指向尽责，能支持精神传承的判断。",'archive','精神传承','人物话语','本人志向','行动记录','后续践行','所有人的评价'],
    ["shared-problem-neighbors","从跨地区影响解释为什么需要共同行动","一些问题的来源和影响分布在不同地区，仅靠一方可能难以解决。合作方案应同时说明联系、责任和复查办法。",'together','跨区合作','上游减少污染','下游共同监测','保护同一河流'],
    ["common-values-in-practice","把国际倡议、共同价值和校园实践对应起来","资料表按时间和场合列出合作主张。辨认和平、公平等共同价值时，要说明具体做法如何体现对他人的尊重。",'table','共同价值',['和平','公平'],['合作方式','校园实践'],[['友好协商','商量分歧'],['平等参与','轮流发言']],0,0,'固定一个栏目再换一行。'],
    ["expanding-contact-circles","从交往圈变化辨认新增角色与责任","交往圈图从家庭、学校延伸到更广空间。接触对象增加时，一个人可能承担新的角色和相应任务。",'table','新角色',['班级','社区'],['身份','责任'],[['班干部','服务同学'],['志愿者','履行约定']],0,0,'固定一个栏目再换一行。'],
    ["youth-commitment-timeline","对照少年志向与后来的行动评价人物","人物表把早年的志向和后来的经历并列。评价担当时要说清具体行动怎样回应当初关心的问题。",'archive','志向与行动','早年记述','少年志向','工作记录','后来行动','全部心路'],
    ["personal-plan-public-need","把长远愿景与眼前的社会实践接起来","展望未来既要考虑个人兴趣和社会需要，也要安排今天能开始的任务。实践中的反馈还可以帮助调整长远设想。",'records','志向与实践',['愿景','眼前任务','核对'],'改善环境','参与社区调查','提交记录'],
    ["class-care-small-action","从想维护的班级环境找到自己能做的小事","教材对话讨论怎样维护班集体。发现公共角落的不便后，先说清影响，再选择力所能及、大家能检验的改进。",'records','班级环境',['目标','行动','变化'],'桌面整洁','用后收拾','物品归位'],
    ["decision-owner-check","给班级决定补上谁在什么时候做什么","班会形成决定后，还要让同学知道如何执行。把负责的人、要完成的事和约定的时间写在一起，方便日后核对。",'records','班级决定',['谁','何时','做什么'],'值日生','放学前','整理图书角'],
    ["care-ripple","从一次小事看自己的行为怎样影响关心自己的人","教材图文提醒同学，自己的状态会牵动家人和伙伴。读故事时，可以分别说出自己经历了什么，关心自己的人有什么反应。",'stages','我与家人',['忘记告知','家人等待','下次及时说']],
    ["effort-handover","找出接着前人工作继续努力的行动","课文用航天人的故事说明奋斗精神可以一代代传下去。",'together','接续行动','前人留下记录','后人接着核查','完善调查'],
    ["respect-and-practice","区分会做劳动和愿意主动劳动","单元导语既提出提高劳动能力，也提出养成劳动习惯。",'oneFactor','劳动意愿',['任务','技能','主动性'],[['扫地','擦桌'],['已会','待学习'],['主动','等提醒']],[0,0,1]],
    ["foresee-trouble","在行动前考虑会给别人添什么麻烦","教材写嘉嘉在菜地边放风筝踩坏菜苗，请同学换个角度想后果。",'access','通行考虑','通道','推车受阻','留出通行处'],
    ["exam-as-metaphor","结合谈话背景理解赶考的比喻","问题框记录1949年离开西柏坡前往北平前后的谈话，讨论怎样理解考个好成绩。",'records','赶考比喻',['背景','行程','含义'],'1949年','西柏坡到北平','面对新考验'],
    ["theory-and-activity-heading","区分理论名称和实践活动的表述","课文专栏介绍改革开放和社会主义现代化建设时期的理论成果。",'branches','理论与实践',['理论名称','实践行动'],[['邓小平理论',1],['兴办特区',2],['实行承包',2]]],
    ["helpful-person-interview","听到好人好事后追问一个具体做法","同学们询问志愿者怎样坚持服务，也分享家乡热心人的故事。",'talk','追问做法','有人主动帮助同学','具体帮了什么','能说一件事吗'],
    ["love-country-ordinary","把爱祖国的心意说成平常能做的行动","第四单元导语配有天安门的图片，写到对祖国长久的爱。",'stages','爱护家乡',['观察环境','从小事做起','检查是否整洁']],
    ["role-model-action","挑选和榜样的好品质一样的行动","图上有爱劳动的同学、乐于助人的哥哥和优秀班级。",'table','学习榜样',['守信','勤俭'],['榜样行动','我的行动'],[['按约办事','按时还书'],['爱惜材料','用完旧本']],0,0,'固定一个栏目再换一行。'],
    ["dignity-case-boundary","从行为描述区分批评意见与损害人格尊严","读人身自由和人格尊严材料时，辨明所评论的是具体行为，还是对人的侮辱。",'branches','人格尊严',['具体批评','损害人格'],[['说明差错',1],['辱骂同伴',2],['建议修改',1]]],
    ["flood-public-service","从防汛报道分清灾情描述和公共救援行动","阅读洪涝报道时，把天气过程、受影响群众和参与救助的公共力量分栏记录。",'branches','防汛报道',['灾情','救援'],[['降雨持续',1],['转移居民',2],['道路积水',1]]],
    ["honor-and-repair","让知耻表现为自我约束和主动补救","意识到一个行为不妥时，应及时停止，诚实面对后果并改正。知耻针对需要修正的行为，不必否定整个人。",'stages','主动修正',['认识错误','约束行为','及时补救']],
    ["self-respect-action-check","把提升自尊的愿望写成可复查的小行动","制订提升自尊的计划时，可以选定学习或生活中的具体场景，写清自己会怎样做、何时回顾。",'relay','行动自查','选一件小事','自己完成','诚实记录','下次复查'],
    ["confidence-before-challenge","把面对新任务的信心落在一次尝试上","自信能帮助人面对未知的挑战。选择有一定难度又能着手的任务，可以把对自身能力的肯定变成实际尝试。",'stages','新任务',['找到起点','试做一段','回看进步']],
    ["persistence-through-setbacks","用多次行动说明自强不是一时冲动","自强可以通过持续努力、面对困难和调整做法体现。评价一段经历既要看结果，也要看遇到障碍后怎样继续。",'relay','持续行动','第一次试做','针对难点练习','再次改进','稳定完成'],
    ["role-model-transfer","把榜样品质转化成自己能实践的选择","学习榜样可以从事迹中提炼一种品质，再在身边不同的任务里寻找体现相同品质的做法。",'table','学习品质',['互助','尽责'],['情境','行动'],[['同伴不便','询问需要'],['分工明确','按时完成']],0,0,'固定一个栏目再换一行。'],
    ["ideal-near-action","用眼前可行动的任务连接长远理想","远大理想能给学习指明方向。把个人志向与社会需要相联系，可以从积累相关知识、参加力所能及的服务开始。",'records','理想落地',['方向','当下','检验'],'擅长表达','试讲一个故事','请同伴反馈'],
    ["conduct-rule-direction","辨别行为规范要求做什么和不做什么","阅读规范时要看清适用对象和行为要求。应当与不得表示的方向不同，转述中遗漏否定词可能颠倒原意。",'branches','行为要求',['应当做','不得做'],[['排队等候',1],['随意插队',2],['按序办理',1]]],
    ["harm-and-response-record","区分行为造成的影响与材料列明的责任","案例表中的行为、危害和责任回答不同问题。记录影响时要说明谁或什么受到影响，责任栏则需要相应依据。",'archive','影响与责任','事实记录','造成的影响','处理材料','列明的责任','未认定责任'],
    ["self-restraint-before-choice","在图方便之前预想公共影响并改选做法","自律可以落实在做决定之前。先考虑行为对他人的影响，再选符合规则、能解决眼前需要的替代做法。",'access','公共通道','出入口','物品占道','移走堆物'],
    ["dream-or-immediate-task","区分未来愿景和当下可以完成的任务","梦想表达对未来美好生活的期望，当前任务说明今天能开始做什么。可以从愿望反推与它相连的行动。",'table','方向与任务',['长远','当下'],['内容','检验方式'],[['成为讲解员','长期积累'],['试讲一次','当天反馈']],0,0,'固定一个栏目再换一行。'],
    ["learning-beyond-classroom","从日常行动中找出学到的知识能力和品格","学习可以发生在课堂外。判断一项生活经历带来什么收获，应核对本人学到、练会或开始主动承担了什么。",'branches','行动收获',['知识','能力','品格'],[['了解地名',1],['学会观察',2],['坚持守信',3]]],
    ["three-context-self-portrait","从家庭学校和社区三个场景描绘自己的特点","同一个人在不同场景中会有不同角色。把每个场景中的行动和感受记录下来，可以从多方面认识自己。",'records','三个场景',['家庭','学校','社区'],'主动分担','认真听讲','参与服务'],
    ["respect-for-life-in-help","由关怀行动理解对生命的珍视","面对生活中的困难，人们愿意付出时间和精力照顾彼此。理解这种珍视，应结合具体行动和受助者的需要。",'help','珍视生命','有同学感到孤单','你想说说吗','听他自己说'],
    ["wellbeing-appeal-audience","让身心成长倡议写清对象行动与回顾方式","写倡议时可以从身边的实际需要出发，写清向谁发出邀请、建议做什么、如何了解大家的体验。",'records','成长倡议',['对象','行动','回顾'],'同学们','课间适当活动','周五看记录'],
    ["life-direction-attitude-value","区分人生方向做事态度和实际贡献","人生目标指明努力方向，人生态度体现在面对处境时的选择，人生价值可以从对他人与社会的贡献中理解。",'branches','人生选择',['方向','态度','贡献'],[['希望教书',1],['认真备课',2],['帮助学生',3]]],
    ["shared-life-contribution","从共同生活的一件小事看见自己的责任","许多人一起使用同一处地方时，自己的一句话、一个动作都可能影响别人。守约和互相帮助能让大家相处得更好。",'records','一件小事',['共同需要','我负责','检查项'],'教室整洁','擦黑板','是否擦净'],
    ["public-place-use","通过扮演不同角色认识公共场所的用途","公园、商场等地方为许多人提供服务。看人们来做什么、怎样使用这里，可以了解公共场所的特点。",'mapVisit','公共角色',['公园','图书馆','邮局'],['散步','借书','寄信']],
    ["rules-in-context","根据场所和活动选择对应的生活规则","在不同地方活动，要先想想大家正在做什么。合适的规则能帮助人们互不打扰，也能让活动顺利开展。",'table','场所规则',['阅览室','车站'],['活动','规则'],[['阅读','保持安静'],['乘车','按序排队']],0,0,'固定一个栏目再换一行。'],
    ["role-metaphors","把比喻所指的角色和实际作用配对","理解组织作用的比喻时，应找出它指向哪一层主体，结合把握方向、基层组织和个人带动等作用分别解释。",'table','比喻与角色',['基层组织','个人'],['材料写法','作用'],[['服务桥梁','转达诉求'],['带头行动','示范带动']],0,0,'固定一个栏目再换一行。'],
    ["everyday-public-commitment","把日常行动中的公共责任写具体","讲述青少年关心公共事务的表现，可以从身边可做的事出发，写出实际行动、服务对象与可以核对的结果。",'records','具体责任',['场合','身份','行动'],'公园','游客','将垃圾分类投放'],
    ["space-record-and-hope","区分航天任务已经取得的成果和未来设想","介绍航天发展时，可以按任务名称、实际成果和未来期待分栏，还要核对照片与文字记录对应的是哪次任务。",'archive','航天资料','任务记录','已取得成果','计划书','未来设想','设想已成真'],
    ["practice-and-theory","区分理论形成的实践背景与传播途径","解释一种理论产生的背景，要关注特定时代提出的现实问题。书籍的出版、翻译与读者反馈可以说明传播情况。",'archive','理论形成','时代资料','现实问题','发行记录','传播情况','全部读者想法'],
    ["pep-one-lower-school-audience","在节日演出中当好小观众","操场的舞台上有人唱歌跳舞，台下也有围观的伙伴。看看什么时候适合安静听，什么时候可以鼓掌。",'voice','节日演出','观众正在听',8],
    ["school-life-respond-to-apology","在无心过失中兼顾自己的感受和对方的补救","活动园把同伴相处中的小插曲放在一起讨论。面对无心的过失，可以说清受影响之处，听取解释并一起商量补救。",'mood','无心过失','同伴弄皱了我的画','对方不是故意的','有些难过','一起想办法修补'],
    ["school-life-carry-decision","把全班商量好的决定落到每个人的行动","班会上同学们围绕班级事务交流。形成共同决定后，还要分清自己负责哪一步，按约定参加行动。",'joint','决定落实','认领班务','项',8],
    ["global-classroom-everyday-duty","在人物交流中用日常细节理解坚守与责任","人物故事引发同学们对责任的思考。班级交流可以围绕日常坚持和互相关心提出问题，听清来宾自己的解释。",'talk','人物访谈','一直坚持很不容易','每天是怎样坚持的','能讲一个细节吗'],
    ["five-four-six-lower-response-columns","将成长故事里的行为与后续处理分栏","教材要求把故事中不同阶段的行为及相应处理列入表格，阅读时应辨明谁在行动。分阶段记录可以看清行为、后果和各方回应。发现欺负同伴的现象应尽早寻求帮助，不把早期不良行为当作无关紧要的小事。",'table','成长故事',['事例甲','事例乙'],['行为','后续'],[['失约','重新商量'],['犯错','主动补救']],0,0,'固定一个栏目再换一行。'],
    ["public-vote-common-good","在集体决策中记录少数意见","协商可先听不同意见，再按明确程序决定。即使最终方案只能选一个，记录不同的理由仍有价值。",'vote','少数意见','阅读会','游戏会','阅读会要留足讨论时间'],
    ["share-family-work-after-listening","根据家人需要协商力所能及的家务","家庭协作要考虑人的能力、固定日程和真实需要。问清再行动，能让家人知道任务已经由谁承担。",'talk','家事协商','家人要准备晚饭','我能摆碗筷吗','先确认需要几套'],
    ["public-health-notice-and-usable-services","根据公共卫生通知调整个人参与方式","公共卫生通知用于协调共同生活。读清日期、对象和具体要求，能在照顾健康的同时维持必要服务。",'records','参与方式',['通知','限制','调整'],'活动安排','人数有限','按通知分批参加'],
    ["distinguish-founding-from-representative-institutions","用1949和1954两类记录说明人民参与国家治理","开国大典、基层选举、第一届全国人民代表大会所见证的事项不同。不同材料能分别回答何时成立、怎样参与和如何形成制度。",'table','历史记录',['1949年','1954年'],['事件','说明'],[['开国大典','国家成立'],['一届人大','制度建立']],0,0,'固定一个栏目再换一行。'],
    ["law-making-leadership-and-public-input","按材料区分法治工作的领导、立法职权和公众参与","党的领导、依法立法与听取公众意见在同一项立法活动中承担不同作用。辨明相应主体和活动，才能解释相互关系。",'branches','立法活动',['领导','立法','参与'],[['党领导',1],['依法审议表决',2],['群众提意见',3]]],
    ["representative-channel-to-oversight","跟踪群众意见经代表进入审议和监督的过程","人大代表联系群众、提出建议，人民代表大会依法行使国家权力。追踪办理与监督记录可以观察不同环节。",'relay','代表联系','群众提出意见','代表转达','进入审议','跟踪落实'],
    ["consultation-versus-decision","区分政协协商建言与国家机关依法决定","政协可以组织调研、协商、提出建议。要判断建议是否成为正式决定，还须查有权机关的审议或发布记录。",'table','协商与决定',['政协','相关国家机关'],['作用','资料'],[['协商建言','建议记录'],['依法决定','正式决定']],0,0,'固定一个栏目再换一行。'],
    ["grassroots-public-records","辨认基层自治中的公开、参与和监督记录","公开议题、听取意见、依程序讨论决定、公布办理或支出记录分别服务于不同环节。要用相应资料核验居民能否了解和监督事项。",'relay','自治记录','信息公开','居民参与','回应意见','监督落实'],
    ["public-responsibility-from-records","以参与者的责任、行动和公共结果解释担当","梳理公共项目时，将共同目标、普通参与者的具体行动和可查结果连起来，用事实解释“天下兴亡、匹夫有责”的含义。",'records','公共担当',['分工','行动','结果'],'引导员','指明排队处','轮候有序'],
    ["turn-a-campus-observation-into-a-feasible-improvement","把校园里的具体问题变成能实行的改进","先记录地点、发生的事和受到影响的人。再分清学生可以做什么、哪一步需要和老师商量，试行后回到原处看是否有用。",'relay','校园改进','发现拥堵','建议分流','试行分流','复查通行'],
    ["trace-contributions-to-cooperative-results","从参与记录追踪国际合作项目的实际结果","参加会议、提供培训和实施项目分别反映不同阶段。要说明结果，需联系当地实际使用、受益者处境和明确的比较条件。",'archive','合作项目','会议名单','项目参与方','完工记录','项目交付','所有长期收益'],
    ["support-a-single-school-proposal-with-specific-evidence","区分模拟提案的案由、案据和可检验的方案","提出一个明确的问题，用可核查的调查记录支持判断。方案应写清谁可以怎样改进，以及如何判断是否解决了原问题。",'records','模拟提案',['案由','案据','方案'],'书架难找','查找用时记录','设标识后复测'],
    ["separate-a-facility-observation-from-a-use-suggestion","把公共设施的观察记录与文明使用建议分开","记录时写清地点和看到的情况，再根据受影响的使用需要提出可行办法。处理后的结果要在复查时确认。",'table','观察与建议',['通道','座椅'],['观察','建议'],[['有堆物','及时清理'],['缺板','报请检修']],0,0,'固定一个栏目再换一行。'],
    ["label-the-place-and-event-in-a-cultural-exchange-photo","用可核地点、活动和参与者为文化交流照片写图注","一张照片可以说明某地某次活动中的参与和交流。若范围需要扩大，还要核对其他场合和资料。",'records','照片说明',['地点','活动','参与者'],'展览馆','文化展示','来访师生'],
    ["distinguish-hearing-comments-from-the-documented-decision","从听证场景区分提出意见与最终决定","会议图文、意见记录和发布的方案分别说明有人参加、说过什么及最后作出什么决定。几种材料不能彼此代替。",'relay','听证记录','提出意见','记录理由','依法决定','公布结果'],
    ["separate-participant-counts-from-cooperation-document-counts","分开合作参与方的数量和合作文件的份数","同一个参与方可能涉及多份文件。整理材料时保留统计时点和各数对应的名词；除非有对应名单，不能假定一份文件恰好对应一个参与方。",'table','合作规模',['参与方','合作文件'],['计量单位','教材示例'],[['国家数','150多个'],['文件份数','200多份']],0,0,'截至2023年6月，数量不能逐一对应。'],
    ["use-online-consultation-records-to-distinguish-input-uptake-and-effect","从网络征求意见记录区分收到、采纳和实施效果","留言计数先说明渠道收到多少条。判断某项意见是否被采纳，要找办理答复、公布方案或修订说明。要讲实施效果，还需要实际实施和后续观察的材料。",'relay','网络建议','已收到','已采纳','付诸实施','复查效果'],
    ["match-an-accommodation-to-a-specific-participation-barrier","按实际参与障碍判断具体便利是否合适","本页讨论公共空间中的优先与关照如何帮助有不同需要的人参与。",'access','参与便利','阅览室','读字困难','大字版'],
    ["compare-a-service-benefit-and-a-volunteer-learning-outcome","分别核对服务对象得到的帮助和参与者学到的能力","本页列举志愿讲解、环境服务等活动，并分别讨论社会贡献与能力成长。",'table','两方收获',['服务对象','参与者'],['需要','收获'],[['查找资料','找到图书'],['练习表达','学会讲解']],0,0,'固定一个栏目再换一行。'],
    ["fivefour4-class-correct-an-election-notice-and-reach-earlier-readers","更正选举公告时，让已看到旧通知的人也收到新信息","同时列新时间和可确认地点，通知才可以独立使用。",'relay','更正公告','找到旧版本','发布新安排','通知原受众','确认收到'],
    ["fivefour4-class-ask-an-election-followup-that-tests-the-proposed-service","听完竞选介绍后，追问服务计划怎样应对具体困难","轮换和交接直接说明怎样让每组有机会使用有限图册。",'joint','图册轮换','安排时段','组',8],
    ["fivefour4-class-verify-a-committee-action-with-a-promise-and-a-follow-up","用承诺与实际记录监督班委，并给出可核查的后续反馈","公布较迟与后来完成可以同时成立，下一步只需核通知覆盖。",'relay','班委监督','查竞选承诺','查工作记录','提出反馈','再次核验'],
    ["keep-a-campus-observation-separate-from-student-and-teacher-viewpoints","用调查表分开校园观察、学生看法和老师看法","本页把校园改进调查分为发现的问题、学生看法和老师看法。",'records','调查表',['现场','学生看法','老师看法'],'入口排队','希望分时','建议试行'],
    ["distinguish-a-school-proposal-s-initial-reply-from-completion-and-follow-up","把建议、反馈、行动与复查写成不同栏","本页示范向学校提出建议、记录回复，并把学生可改善的问题写成行动方案。",'relay','建议追踪','提出建议','学校反馈','开始试行','复查结果'],
    ["preserve-ordinary-participants-equal-standing-when-inviting-guests","给不同身份的参与者同样的表达机会","邀请普通劳动者参加活动时，介绍姓名和工作，听取他们自己的意见，也要让他们参与和自己有关的讨论。",'vote','表达机会','海报展','故事会','不方便发言者可书面提交'],
    ["pep-eight-upper-socialization","用社会化解释从接受指导到独立参与的变化","老师、同学的支持和个人实践共同推动了社会化。",'stages','学会参与',['接受示范','跟随练习','独立服务']],
    ["pep-eight-upper-governance","区分网上办事与公众参与治理的渠道","前一次办自己的事项，后一次就共同环境提出改进意见。",'table','网络渠道',['办事','参与'],['目的','渠道'],[['预约服务','服务入口'],['表达建议','意见平台']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-settings","按活动范围找到约束参与者的具体规则","同一人参加的活动不同，眼前应遵循的具体约定也有区别。",'table','活动规则',['校园借阅','社区活动'],['参与者','查找依据'],[['借阅者','借阅规则'],['参加者','活动须知']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-consultation-meeting","从社区议事记录辨认听取需求与说明依据的不同作用","先倾听、再核对要求、最后商量行动，能把尊重与守规结合起来。",'table','社区议事',['听取需求','说明依据'],['做法','作用'],[['记录困难','了解问题'],['展示材料','解释理由']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-speech","把安全教育演讲中的案例、影响和行动建议连起来","个人行为和集体回顾都能围绕资源节约落实建议。",'records','安全教育',['案例','影响','建议'],'通道堆物','通行受阻','保持畅通'],
    ["cooperation-task-match","按参与方、合作领域与任务整理交往资料","国际交往表将参与方、合作领域和实际内容分列。用每方提供了什么解释合作怎样完成。",'records','交往资料',['参与方','领域','任务'],'两地学校','教育','共办读书会'],
    ["peace-by-conversation","从分歧记录中找出协商解决问题的步骤","和平解决分歧需要听取不同主张、核实争议事实并寻求共同接受的安排。用模拟讨论理解对话与协商的作用。",'stages','协商解决',['记录分歧','听取理由','找共同办法']],
    ["civilian-labor-images","根据历史照片及图注说明普通群众的参与","教材用两张图片记录群众活动和工人参加劳动的情景。",'archive','历史照片','图片内容','群众参与','图注','时间地点','全部人物想法'],
    ["voter-card-and-participation","由选民证与登记故事理解群众参与","材料讲述登记选民和人们看到自己名字时的心情。",'archive','选民登记','选民证','登记信息','故事','当时感受','实际投票内容'],
    ["draft-and-adoption","区分宪法草案讨论和正式通过的历史材料","页面介绍1954年宪法，配有收听草案广播、宣传与庆祝的图片。",'table','宪法材料',['草案阶段','正式通过'],['记录','可说明'],[['收听广播','了解草案'],['会议文件','依法通过']],0,0,'固定一个栏目再换一行。'],
    ["community-charter-evidence","从村民自治材料找出参与公共事务的方式","活动园展示村民自治章程与村民委员会选举资料。",'relay','村务参与','公开事项','村民讨论','形成决定','监督办理'],
    ["shared-protection-roles","把多人参与的保护行动按职责和先后排好","一件事常需要几方配合。可以用“谁发现、谁接收、谁处理、谁跟进”整理记录，看看哪个环节还有空缺。",'stages','多方保护',['发现需要','联系负责人','跟踪落实']],
    ["proposal-observation","用社会观察支持一项具体公共建议","从社会实践到提出建议，先交代观察到的困难，再写依据和可行的改进办法。",'records','公开建议',['观察','依据','行动'],'候车处拥挤','同时段人数记录','分时引导'],
    ["consultation-proposal","从建议用语识别参政议政的具体表现","读民主党派围绕发展议题提出的建议，分别圈出议题、提出者与建议内容。",'branches','建言用语',['调查','建议'],[['走访居民',1],['提出改进',2],['整理资料',1]]],
    ["cppcc-conference","从专题协商会议辨认人民政协的作用","专题协商会上，委员围绕特定问题交流意见。注意会议名称、人员身份和形成的成果。",'archive','专题协商','会议记录','听取意见','提案','建言内容','已依法决定'],
    ["light-pollution-proposal","把夜间照明困扰整理成可调查的民生建议","提出方案前，说明哪些地方、哪些时段、哪些人受到影响，并考虑夜间通行的需要。",'relay','夜间照明','记录困扰','核实地点','建议调整','夜间复查'],
    ["presidency-selection","从会议消息区分国家主席的选举和履职","阅读国家主席有关报道时，先核对谁举行选举，再看当选者随后依法履行什么职责。",'table','选举与履职',['选举','履职'],['主体','行动'],[['全国人大','选举主席'],['国家主席','依法履职']],0,0,'固定一个栏目再换一行。'],
    ["legislation-listening","从立法调研记录提取问题、依据和修改建议","代表走访听取意见，能了解规则实施中的实际困难。把问题和建议对应起来，便于进一步审议。",'records','立法调研',['问题','依据','建议'],'条文难理解','走访记录','修改表述'],
    ["plan-shared-memory","按对方兴趣安排可以共同参与的活动","设计增进情感的活动时，应了解参与者的兴趣和时间，安排能共同完成的事情，并留下交流感受的机会。",'talk','共同参与','对方喜欢画画','愿意一起设计吗','一人画一部分'],
    ["problem-and-system","用问题导向和系统观念分析同一个改进方案","读方法类材料，可把发现具体困难与统筹相关因素分别标记。两种分析角度能在同一方案中相互补充。",'table','方案视角',['问题导向','系统观念'],['关注','行动'],[['具体堵点','改进入口'],['整体影响','兼顾出口']],0,0,'固定一个栏目再换一行。'],
    ["class-democratic-process","分开记录班务讨论中的表达、协商与决定","班级民主管理需要给成员表达的机会，听清不同意见，再依约定办法作出决定，并说明后续怎么执行。",'relay','班务讨论','各自表达','交换意见','依规决定','公告安排'],
    ["online-consultation-trace","跟踪网络协商意见如何得到处理和反馈","网上协商可以汇集不同意见。判断意见有没有被吸收，还需查看整理、办理与反馈记录，分清建议和决定。",'relay','网上协商','提交意见','办理记录','回复理由','回访结果'],
    ["five-area-field-report","围绕一个建设领域整理地方调查和建议","地方调查要明确关注的领域和问题，分别记录采取的措施、能看到的变化及仍需改善之处，再给出有依据的建议。",'records','地方调查',['领域','实地资料','建议'],'公共文化','开放时段记录','试行错峰开放'],
    ["multiethnic-evidence","用多方参与的历史资料说明共同创造","分析各民族共同创造的事例，要看不同参与者如何贡献、彼此怎样配合，以及共同留下了什么成果。",'together','共同创造','一方提供材料','另一方贡献工艺','完成共同作品'],
    ["shared-development-opportunity","从交流安排辨认共同参与与共享成果","共同发展既涉及各方参与，也涉及成果能否惠及不同群体。交流活动应给参加者表达、学习和合作的机会。",'together','共同参与','一组分享经验','一组整理成果','共享学习资料'],
    ["forum-exchanges","分辨两岸民间交流的平台和参与成果","民间交流平台为不同参与者提供相遇机会。说明实际往来情况时，还需查阅共同参加的项目和后续合作成果。",'archive','两岸交流','日程表','交流平台','项目记录','合作成果','人人都参加'],
    ["school-life-equal-channels","为不方便当场发言的同学保留平等参与的办法","活动园列出提案、发表意见和表决。三种参与都可以有自己的渠道，讨论时还要听清别人提出的具体理由。",'access','平等表达','议事会','难以现场发言','书面提交'],
    ["global-classroom-repair-welcome","辨认给无心失误者重新参与机会的回应","从活动中的小插曲看别人怎样对待一次偶然的失误，想想什么回应能帮助伙伴消除尴尬、重新合作。",'talk','再次参与','我刚才不小心做错了','想再试一次吗','我们一起复查'],
    ["global-classroom-reciprocal-program","用双方共同商定的安排解释平等互利","教材介绍了平等相待、共同发展的主张。把它放在学校交流的小故事里，看看哪些细节能让人看见双方都参与、都有收获。",'together','平等互利','双方共同商定','各自提供支持','共享合作成果'],
    ["five-four-six-lower-advice-match","按争议事实匹配案例中的咨询答复","咨询记录涉及动物致损、车辆受损和网购质量问题，答复不能随意互换。网购商品质量问题和其他财产损害的处理线索不同。先核对订单、商品和实际问题，再选择商家或相应平台沟通。",'table','咨询材料',['网购质量','车辆受损'],['核对事实','对应资料'],[['商品问题','订单'],['车辆状况','现场记录']],0,0,'固定一个栏目再换一行。'],
    ["pep54-9b-proposal-stages","区分国际合作中的方案采纳、执行和实际影响","提案文本表明提出了什么，采纳记录表明形成了决定，交付清单说明做了什么。要判断实际效果，还需核对受益者和与目标相符的结果。",'relay','国际合作','方案采纳','执行安排','落实记录','影响调查'],
    ["tie-a-public-proposal-to-interviews-with-affected-users","让走访记录支撑一条具体建议","区分提出建议的人和受到影响的人。记录谁在什么情况下遇到了什么困难，再说明建议中的哪一项能减少这个困难。",'relay','开放时间','周三到访记录','核对时段','建议延时','复查使用'],
    ["separate-a-public-plan-from-reported-completion","区分公开计划和能够查到的完成情况","先辨认公示中的时间和动作。“拟开展”表明计划，“已完成”才报告结果。询问时可以指出所读的公示和想核实的具体事项。",'archive','公开计划','计划公告','预定目标','完成记录','实际进度','尚未公布事项'],
    ["cultural-heritage-community-care","从使用与保护两方面考虑社区文化活动","保护文化遗存和使用公共空间可以同时考虑。应了解管理规则、维护成本和各人使用需要。",'checkList','社区文化',['提供参与','保护场地','用后复查'],[1,2,0]],
    ["match-campus-space-to-task","按事情找到校园里的地点","校园里的不同场所有各自的用途，先说清要做的事，再看指示牌。",'mapVisit','校园指引',['图书室','操场','美术室'],['借故事书','跑步','上美术课']],
    ["compare-two-dated-views-of-home","用有时间和地点的记录认识家乡变化","选择同一地点、能分清时间的两份记录，指出画面中发生的具体变化。",'oneFactor','家乡变化',['地点','时间','观察事项'],[['村口','学校'],['去年','今年'],['道路','书屋']],[0,1,0]],
    ["keep-shared-access-usable","从通行者的实际需要维护公共设施","坡道和引导铺面的功能依赖实际可用的连续空间。替代路线应当对原使用者同样可用。",'access','通行与设施','步道','轮椅不便','无障碍通道'],
    ["volunteer-service-fit","依据服务对象的需要组织志愿活动和交接","社会服务从实际需求出发，事前确认工作范围，事后从使用者反馈判断服务是否解决问题。",'relay','志愿交接','确认需求','安排服务','交接记录','使用反馈'],
    ["record-the-condition-and-location-of-a-shared-object","记清公物的位置和实际状况","写下地点、物品和看见的状况，能帮助负责的人找到并检查。猜测是谁造成的，不能代替观察记录。",'records','公物登记',['地点','物品','状况'],'操场旁','长椅','缺少座板'],
    ["describe-a-local-workers-service-from-evidence","介绍家乡人的劳动及它给谁带来帮助","有些服务在人们到来前就做好了。把看到或问到的事如实记下来，再讲清它怎样帮到了别人。",'records','家乡劳动',['谁','做什么','帮助谁'],'图书员','整理图书','借阅者'],
    ["match-voluntary-help-to-a-stated-need-and-choice","根据对方的需要和意愿选择公益服务方式","先询问对方需要什么、愿意怎样接受。捐出了多少与对方是否实际用得上是两个问题，可用反馈和交接记录核对。",'help','公益服务','这份说明我看不清','需要大字说明吗','让他选择版本'],
    ["weigh-the-benefit-and-access-barrier-of-a-public-technology","从受益人和使用障碍改进公共服务技术","评价一项新技术，要分别记录谁能顺利完成任务、谁在哪一步遇到困难。保留辅助或其他办理方式后，可以用同一任务再检查改善情况。",'access','技术便利','服务点','不熟悉机器','人工窗口'],
    ["compare-partners-gains-in-a-joint-project","按各方目标分别检验国际合作项目的收益","互利需要说明各方的需要，并用对应的结果进行核对。只记录一方投入或项目规模，还不能判断合作各方的目标是否都已实现。",'table','合作收益',['甲方','乙方'],['目标','核对'],[['方便出行','通行记录'],['促进交流','交流记录']],0,0,'固定一个栏目再换一行。'],
    ["distinguish-a-public-place-from-a-shared-facility","区分公共场所和场所内供大家使用的设施","先想大家在哪个地方活动，再看里面有哪些物件能供大家使用，例如候车站里的座椅。",'table','场所与设施',['公园','车站'],['用途','设施'],[['游憩','长椅'],['候车','指示牌']],0,0,'固定一个栏目再换一行。'],
    ["match-a-volunteer-role-to-verified-eligibility-and-available-support","从正式说明核对志愿角色和自己能提供的支持","先找主办方公布的说明，查明项目需要什么、哪些参与方式适龄、何时交接以及谁负责回复。可以从能承担的角色开始，也可以根据缺失条件向组织者询问合适的替代任务。",'archive','志愿角色','岗位说明','任务要求','个人记录','实际能力','被正式录取'],
    ["separate-availability-and-actual-use-of-a-community-service","区分公共服务已经开设与居民实际获得服务","本页以流动图书车等例子讨论公共文化等服务的覆盖与参与条件。",'access','居民服务','社区书屋','工作时段冲突','夜间开放'],
    ["distinguish-what-a-public-facility-can-show-from-observed-courtesy","用现场记录区分公共设施与实际礼让行为","第38页探究栏将交通设施、规范及驾驶者礼让行为分别说明，配有车辆礼让行人的图及说明。",'archive','礼让观察','设施清单','爱心座位','现场记录','主动让座','人人让座'],
    ["keep-the-denominator-and-reported-period-when-sharing-a-civic-technology-result","转述公共服务统计时保留时间、范围和不同指标","课堂交流分别用不同方面的资料说明科技对公共生活的影响。设备数量与使用人次是不同指标，改进设施还需了解使用者的实际困难。",'table','服务统计',['硬件','使用'],['计量','需保留'],[['设备台数','地区'],['使用人次','时期']],0,0,'固定一个栏目再换一行。'],
    ["connect-a-shared-place-to-different-moments-of-growing-up","用同一公共场所的几件往事说明成长变化","本页以公共场所发生过的往事说明地方和个人成长的联系。",'table','公园经历',['以前','现在'],['活动','能力'],[['跟队参加','听从安排'],['组织活动','协调分工']],0,0,'固定一个栏目再换一行。'],
    ["match-a-shared-facility-s-feature-to-the-user-need-it-meets","把公共设施的一个特点与使用者的具体需要配起来","设施对话以可见特点说明休息、查阅等功能，并引出设施方便公众的作用。",'access','设施匹配','服务台','听不清广播','文字提示'],
    ["link-a-volunteer-job-to-a-checkable-benefit-in-a-team-record","用志愿服务记录核对岗位工作和受益项目","本页介绍志愿团队建图书室等服务，并请学生讨论将怎样参与。",'records','志愿岗位',['岗位','工作','受益项目'],'引导员','指引入场','社区展览'],
    ["pep-eight-upper-pathways","从社会变化中找出个人参与的新机会","能按时到场是条件带来的机会，掌握本领还要靠学习。",'stages','参与机会',['社区建书屋','招募志愿者','参加整理']],
    ["pep-eight-upper-contribution","从多年的多项付出说明个人选择怎样服务家乡","跨学期记录把持续付出与受益事项联系起来。",'relay','服务家乡','学期初了解','暑期服务','下学期跟进','对照受益情况'],
    ["culture-venue-match","依照想参加的活动选择文化场所","图书馆、科技馆和剧院等场所能满足不同的文化需要。",'mapVisit','文化场馆',['博物馆','图书馆','剧场'],['参观文物展','借故事书','看戏剧']],
    ["needs-and-specific-help","根据村庄面临的具体困难匹配帮扶措施","本页对照不同村庄的用水、就业等困难及解决办法。",'table','村庄困难',['甲村','乙村'],['实际问题','对策'],[['孩子借书难','设书屋'],['出行不便','改善交通']],0,0,'固定一个栏目再换一行。'],
    ["hometown-scenes-people","从家乡画里找出景物和生活在这里的人","第三单元导语画出草原、楼房、农家和各地的人们。",'records','家乡画',['景物','人物','活动'],'田野','农人','在田间劳动'],
    ["hometown-story-picture","给家乡画配一件自己经历的小事","课文把田野里家人的身影和小路上的脚印放在一起，还请大家画家乡、讲故事。",'records','我的家乡',['地点','人物','经历'],'河边步道','我和家人','傍晚散步'],
    ["hometown-collage","给家乡变化的小报选有用的图片和说明","同学把村里的阅读场所、学校运动场和生活习惯的变化放进剪贴报。",'archive','变化小报','现场照片','村阅览室','开放通知','启用时间','全村阅读量'],
    ["shared-work-change","把家乡的新面貌和人们一起做的事配对","书中讲到人们努力建设家园，山村换了模样。",'stages','家乡新绿',['一起植树','持续照料','树木成荫']],
    ["public-child-service-check","用儿童实际使用记录检查公共服务成效","一项公共服务从提出计划到真正方便儿童使用，中间还要经历建设、开放和实际使用。评价时要找与所问阶段一致的证据。",'archive','休息区','设施清单','已设置','使用记录','亲子使用','全部家庭满意'],
    ["care-for-facilities","从设施受损想到下一位使用者的困难","长椅、站牌有各自的用处。说明爱护设施的理由时，可以说清发生了什么，接下来谁会遇到不便。",'access','下一位使用者','阅读区','座椅破损','可用替代座椅'],
    ["volunteer-service","从志愿服务的分工看大家怎样一起帮忙","志愿服务常由许多人合作完成。弄清谁负责哪件事、服务对象得到什么，有助于理解团队的作用。",'together','服务分工','一组布置场地','一组引导入场','办好社区活动'],
    ["care-from-different-people","区分家庭学校和社区为儿童开展的活动","儿童的成长离不开许多人的关心。整理资料时，记清是谁组织了什么活动、活动面向谁。",'branches','儿童活动',['家庭','学校','社区'],[['亲子共读',1],['班级运动会',2],['街道儿童节',3]]],
    ["volunteer-action-reflection","在志愿服务复盘中区分履责行动和个人感受","对志愿服务的评价要有具体事情作依据。服务对象是否得到帮助、自己是否学会新方法，可以用不同的材料来说明。",'table','志愿复盘',['事实记录','个人感受'],['问题','回答'],[['完成什么','引导访客'],['感受如何','很有收获']],0,0,'固定一个栏目再换一行。'],
    ["public-service-excerpt","辨认服务宗旨和例证在节选中的作用","阅读阐述服务宗旨的节选时，可以圈出概括性语句，再看人物事例从哪个侧面把抽象主张讲具体。",'archive','服务宗旨','概括语句','主张','人物事例','具体行动','全部事例'],
    ["service-portrait-clues","从公益广告的群像找到可观察的服务行为","公益广告常把许多人的行为组合为一个形象。讲述身边人物时，要说明具体是谁、做了什么、帮助了谁。",'records','公益群像',['角色','动作','对象'],'志愿者','指路','访客'],
    ["global-classroom-public-project","分清防灾材料中的公共工程与维护责任","教材并列呈现防灾工程、技术成果和保护公共设施的要求。读材料时可以分清设施发挥什么作用、大家怎样爱护它。",'table','工程与维护',['工程','日常保护'],['内容','作用'],[['防洪设施','减轻影响'],['爱护设施','保持效用']],0,0,'固定一个栏目再换一行。'],
    ["connect-neighborhood-changes-to-daily-errands","从家门口的变化说出办事方便在哪里","先找原来办一件事要去哪里，再看附近多了什么。说明现在能少走哪段路，或者省去哪一步。家庭里的变化和村里、小区里的变化要分开讲。",'oneFactor','家附近办事',['地点','业务','用时'],[['街道','社区'],['同项服务','不同服务'],['三十分钟','十分钟']],[1,0,1]],
    ["scope-a-public-facility-survey","按调查范围报告公共设施的使用现状","先说明在什么地方查了哪几处设施，再写其中哪些能正常使用、哪些出了问题。报告影响时要想到实际使用者，未检查的地点另列为待查。",'observe','设施检查','公园北门','长椅',2,1],
    ["adjust-shared-space-use-to-preserve-others-access","行使自己的权利时给别人留出使用空间","说出各自要做的事和相互影响的环节。可以改变时段、位置或音量，再看看双方能否继续各自的活动。",'access','留出空间','活动区','物品占满','留出共用区域']
  ],{checkList,branches,stages,relay,records,archive,oneFactor,table,timeline,help,voice,queue,fit,pledge,together,border,access,talk,mapVisit,mood,joint,vote,observe});


  // The planner holds the amount of available time fixed. Moving a block
  // cannot silently consume a break or an existing commitment.
  const planner=(name,task,other,total,n,m,rest)=>['这段时间有 '+total+' 分钟，其中 '+rest+' 分钟预留给收尾或休息。拖动两项活动的时长，再模拟中途被占去 5 分钟，检查预留时间能否保住。',[R(task,0,total,n,'分钟'),R(other,0,total,m,'分钟'),C('临时变动',['无','占用5分钟'])],([a,b,k])=>{
    const free=total-rest-5*k,scale=310/(2*total+5+rest),xx=t=>25+t*scale;
    return [head(name+' · 总计 '+total+' 分钟')+
      tag(83,63,task+' '+a+' 分',146,sky)+tag(244,63,other+' '+b+' 分',157,mint)+
      rect(25,92,310,28,fog,5)+rect(25,92,a*scale,28,blue,3)+rect(xx(a),92,b*scale,28,teal,3)+rect(xx(a+b),92,rest*scale,28,plum,2)+
      (k?rect(xx(a+b+rest),92,5*scale,28,clay,2):'')+line(xx(total),83,xx(total),129,rose,3)+
      words(180,149,'紫色预留 '+rest+' 分 · 红线为结束时点',315)+track(0,a,total),
      '两项活动共 '+(a+b)+' 分，除去固定安排可用 '+free+' 分。'+(a+b>free?'超出 '+(a+b-free)+' 分，需缩短或另排活动。':'仍有 '+(free-a-b)+' 分空余。')+(k?'已计入临时占用。':'没有临时占用。')];
  }];
  const goalSteps=(name,action,unit,count,limit)=>['为“'+action+'”安排五个练习日。拖动每天计划量和实际可完成量，切换一天未练的情况。观察目标、完成量和下一步。此图不把多做当成唯一标准。',[R('每天计划',1,limit,count,unit),R('每天实际',0,limit,count-1,unit),C('记录',['五天都有','第三天未练'])],([n,m,k])=>{
    const actual=m*(5-k),done=m>=n?5-k:0;
    return [head(name+' · '+action)+repeat(5,i=>{const x=50+i*65,h=80*(k&&i===2?0:m)/limit;return rect(x-17,51,34,80,fog,6)+rect(x-17,131-h,34,h,m>=n?teal:blue,4)+
      words(x,151,'第'+(i+1)+'天',60,slate,13)})+line(23,131-80*n/limit,338,131-80*n/limit,rose,2,'5 3')+track(0,n-1,limit-1),
      '红线是每天 '+n+unit+'。五天计划 '+n*5+unit+'，实际 '+actual+unit+'，其中 '+done+' 天达到当日计划。'+(m<n?'可以把第一步缩小，保持观察。':k?'总量不能替代缺少练习的那一天。':'可以保持，若质量稳定再考虑增加。')];
  }];
  const week=(name,item,unit,qty)=>['按日核对“'+item+'”。点五日格切换当天是否完成，拖动每天数量。只累加已经记录的日期，不用满周乘法推断缺席日。',[...['一','二','三','四','五'].map((day,j)=>C('星期'+day,['未记','已记'],j===2?0:1)),R('每天记录量',1,Math.max(2,qty+2),qty,unit)],v=>{
    const n=v[5],days=sum(v.slice(0,5));
    return [head(name)+repeat(5,i=>tap(i,1-v[i],rect(19+66*i,49,58,68,v[i]?mint:fog,8)+
      words(48+66*i,71,'周'+['一','二','三','四','五'][i],52)+words(48+66*i,102,v[i]?n+unit:'—',52,v[i]?teal:slate)))+words(180,148,days+' × '+n+' = '+days*n+unit)+track(5,n-1,Math.max(2,qty+2)-1),
      item+'：已记录 '+days+' 天，共 '+days*n+unit+'。'+(days===5?'五个上学日都有记录。':'还有 '+(5-days)+' 天无记录，不能默认这些天也一样。')];
  }];
  const sample=(name,unit,time,complete)=>['两次都完成同一任务。甲用时和检查量固定，拖动乙的用时与已完成部分。只有双方完整达到同一要求，才进一步比较时间。',[R('乙用时',1,time*2,time-1,'分钟'),R('乙完成',0,complete,complete-1,unit)],([t,m])=>[
    head(name)+repeat(2,i=>{const y=65+59*i,n=i?m:complete,d=i?t:time;return tag(45,y,label(i),54,sky)+repeat(complete,j=>rect(87+j*178/complete,y-10,174/complete,20,j<n?teal:fog,4))+words(309,y+5,d+' 分',68)})+
    words(180,153,'两次要求均为 '+complete+unit)+track(0,t-1,time*2-1),
    '甲 '+time+' 分，乙 '+t+' 分且完成 '+m+' / '+complete+unit+'。'+(m!==complete?'乙还差 '+(complete-m)+unit+'，暂不能说同任务完成得更快。':t===time?'用时相同。':'乙用时'+(t<time?'少':'多')+abs(t-time)+' 分。')]];
  const pathPlan=(name,goal,a,b,limitA,limitB)=>['目的地“'+goal+'”保持不变。选择两条可行路径之一，再更改可用时间和第一条路的条件。每一段代表一种行动的示意用时。',[C('路径',[a,b]),R('可用时间',0,Math.max(limitA,limitB)+5,limitB,'分钟'),C('路径甲',['可用','暂停'])],([k,n,j])=>{
    const t=k?limitB:limitA,ok=k||!j;
    return [head(name+' · '+goal)+repeat(2,i=>{const y=60+76*i,c=i===k?i===0&&j?clay:teal:fog;return tap(0,i,path('M38 98Q85 '+y+' 113 '+y+'H245Q285 '+y+' 323 98','none',c,5)+
      tag(180,y,[a,b][i]+' · '+[limitA,limitB][i]+' 分',186,i===k?mint:wash))})+pin(38,98,teal)+pin(323,98,rose)+words(180,104,j?'甲暂停':'两条可选',151,j?rose:slate)+track(1,n,Math.max(limitA,limitB)+5),
      '拟走'+label(k)+'，需 '+t+' 分钟，可用 '+n+' 分钟。'+(!ok?'该路暂停，换一条路径试试。':t>n?'差 '+(t-n)+' 分，调整方式或另约。':'能容纳这一步。')+'目标仍是“'+goal+'”。'];
  }];
  const chronicle=(name,a,x,b,y,third)=>['移动观察时点，对照两项记录。实色节点表示到达该时点已经发生。再切换查证问题，分清先后顺序与额外推断。',[R('观察位置',0,2,1,'站'),C('要查的内容',[x,y,third])],([i,j])=>[
    head(name+' · 查'+[x,y,third][j])+line(42,102,309,102,fog,5)+line(42,102,42+i*133,102,teal,5)+pin(42+i*133,102,rose)+
      repeat(2,k=>tap(0,k+1,tag(110+k*146,62,[a,b][k],136,i>k?sky:fog)+line(175+k*133,78,175+k*133,120,ocean,2)+tag(110+k*146,141,[x,y][k],141,i>k?mint:fog)))+track(0,i,2,42,180,266),
      '到第 '+i+' 站，已看 '+i+' 项。查“'+[x,y,third][j]+'”时，'+(j===2?'仅有先后记录还不够，需另查依据。':i>j?'可定位在'+[a,b][j]+'。':'尚未到达相应记录。')]];
  const resource=(name,item,unit,first)=>['甲方案固定。调节乙方案用掉的“'+item+'”和提供的服务量，比较总消耗与每份平均消耗。假设服务质量相同，所有数字均为图示例子。',[R('乙消耗',1,40,first-2,unit),R('乙服务量',1,10,4,'份')],([n,m])=>{
    const x=n/m,y=first/5;
    return [head(name)+repeat(2,i=>{const a=i?n:first,b=i?m:5,h=65+i*54;return tag(43,h,label(i),50,sky)+rect(79,h-10,180,20,fog,5)+rect(79,h-10,4.5*a,20,i?teal:blue,5)+repeat(b-1,j=>line(79+4.5*a*(j+1)/b,h-10,79+4.5*a*(j+1)/b,h+10,paper,1.5))+words(302,h+5,b+' 份',75)})+
      words(180,154,'甲每份 '+fmt(y)+unit+' · 乙每份 '+fmt(x)+unit)+track(0,n-1,39),
      '甲 '+first+' ÷ 5 = '+fmt(y)+unit+'；乙 '+n+' ÷ '+m+' ≈ '+fmt(x)+unit+'。按每份服务看，乙消耗'+(x===y?'相同。':x<y?'更少。':'更多。')+(m!==5?'总服务量不同，不能只看总消耗。':'服务量相同。')];
  }];
  const reclaim=(name,thing,max)=>['原方案每次用 '+max+' 件'+thing+'。先决定少用多少件，再从用过的物品中分出可再次使用的部分。按物品去向检查总数。',[R('源头少用',0,max,2,'件'),R('希望再用',0,max,3,'件')],([n,m])=>{
    const used=max-n,reuse=Math.min(m,used),w=300/max;
    return [head(name)+repeat(max,i=>rect(30+w*i,62,w-4,48,i<n?fog:i<n+reuse?teal:clay,5))+
      repeat(3,i=>tag(62+118*i,137,['未用 '+n,'再用 '+reuse,'其余 '+(used-reuse)][i],106,[fog,mint,peach][i]))+track(0,n,max),
      '实际用 '+used+' 件，其中再用 '+reuse+' 件，其余 '+(used-reuse)+' 件另行分类。'+(m>used?'想再用 '+m+' 件，最多只有 '+used+' 件。':'少用的 '+n+' 件没有进入后续分类。')];
  }];
  const water=(name,loc)=>['看简化剖面。从山上到下游逐站观察，选一种上游变化，再追踪需要补查情况的位置。示意关系不预测真实污染量或具体水质。',[R('观察站',1,4,2,'站'),C('上游记录',['无异常记载','植被减少','发现污染线索'])],([n,k])=>{
    const x=[57,146,221,305],y=[93,119,137,151];
    return [head(name)+path('M0 48Q42 57 121 97T267 137H360V200H0Z','#bfd7b3')+
      path('M0 82Q70 88 153 124T360 154','none',k===2?clay:blue,10)+
      repeat(k===1?1:4,i=>tree(14+21*i,65+6*i,.55))+house(137,100,.9)+repeat(3,i=>rect(185+i*6,109+i*8,57,5,earth,2))+
      repeat(4,i=>tap(0,i+1,pin(x[i],y[i],n===i+1?rose:teal)+tag(50+i*86,178,loc[i],80,i===n-1?ocean:paper,i===n-1?paper:ink)))+
      tag(240,62,['观察沿线','留意保水条件','需沿程核实'][k],186,k?peach:sky),
      '第 '+n+' 站为'+loc[n-1]+'。'+(n===1?'这里是图中的上游起点。':'水从'+loc.slice(0,n-1).join('、')+'方向流来。')+['暂无异常记录，不能替代实地资料。','植被变化可能影响沿线保水条件。','核对沿线资料，不能只凭上游线索断定本站受影响。'][k]];
  }];
  const gasBudget=()=>['用两个方向相反的箭头看简化收支。上箭头代表示例排放，下箭头代表吸收。改变任意一项，比较净增加量。忽略图外其他过程。',[R('排放',0,10,8,'份'),R('吸收',0,10,5,'份')],([n,m])=>[
    head('空气中的变化 · 简化收支')+cloud(180,63,.95,sky)+house(44,156,1.19)+tree(304,155,1.07)+
    (n?arrow(89,149,89,149-9*n,clay,5):dot(89,149,4,clay))+(m?arrow(262,57,262,57+9*m,teal,5):dot(262,57,4,teal))+
    tag(180,113,n+' − '+m+' = '+(n-m),136,n>m?peach:mint)+track(0,n,10,22,179,136)+track(1,m,10,201,179,136),
    '排放 '+n+' 份，吸收 '+m+' 份，图中净变化 '+(n-m)+' 份。'+(n>m?'留下的量增加。':n===m?'在此模型中相抵。':'吸收多于排放。')]];
  const transfer=()=>['两地初始供水分别为 16 和 5 份，各需 10 份。调整从甲调给乙的水量，再改变乙通过节约减少的需求。示意忽略输送损失。',[R('调水',0,8,3,'份'),R('乙节约',0,5,1,'份')],([n,k])=>{
    const a=16-n,b=5+n,miss=Math.max(0,10-a)+Math.max(0,10-k-b);
    return [head('区域调水 · 红线为需求')+repeat(2,i=>{const t=i?b:a,x=68+i*226;return rect(x-30,53,60,96,sky,6)+rect(x-30,149-t*6,60,t*6,blue,4)+
      line(x-35,149-6*(10-i*k),x+35,149-6*(10-i*k),rose,3)+words(x,166,label(i)+' '+t+' 份',98)})+
      (n?arrow(114,98,245,98,teal,n+1):'')+words(180,75,'调 '+n+' 份',110)+words(180,132,'共缺 '+miss+' 份',121)+track(0,n,8,38,184,284),
      '甲剩 '+a+' 份，乙有 '+b+' 份、需 '+(10-k)+' 份，合计仍供水 21 份。'+(a<10?'甲已不能满足自身需要。':miss?'乙仍有缺口，可考虑节约和调整。':'本图两地需求均满足，仍需保护水源。')];
  }];
  register([
    ["prepare-materials-for-a-class","照课程需要检查学习用品","先核对下一节课的任务，再把需要的物品准备齐，能自己完成的自己做。",'checkList','课前准备',['课本','文具','课程材料'],[1,1,0]],
    ["choose-a-small-checkable-goal","把愿望定成自己能完成的小目标","小目标要说明自己打算做什么，还要能在约定的时间查看进展。",'goalSteps','一步步练','练习写字','个',3,7],
    ["plan-routine-backward-from-bedtime","按约定的作息安排活动","先给睡觉、起床等固定活动留出时间，再安排喜欢的事。",'planner','作息安排','整理','学习',30,10,15,5],
    ["try-and-improve-a-play-design","根据试用结果改一个小设计","先想办法、动手试，再用试用时看到的问题决定改哪里。",'relay','小设计','试用一次','记录不便','修改一处','再试一次'],
    ["finish-a-task-with-a-last-check","做完任务后核对有没有遗漏","列出需要完成的几件事，做完一项就核对一项，再交还材料。",'checkList','收尾检查',['数量正确','内容完整','交接无误'],[1,0,2]],
    ["wash-hands-before-handling-food","辨认吃东西前需要洗手的情形","摸过公共物品或做完活动后，吃东西前先清洁双手，进餐时也照顾同桌人的卫生。",'stages','用餐准备',['活动结束','清洁双手','再吃东西']],
    ["adjust-to-a-change-in-a-school-routine","校园安排改变时核清新的地点与顺序","遇到活动地点、时间或材料的变化，先找到可信的通知或老师的说明，再调整当天的准备。",'records','新安排',['地点','先做','再做'],'新教室','先到班级','依次入场'],
    ["turn-a-learning-setback-into-a-next-step","从学习受挫的原因选下次可试的办法","发现不足后，找出困难出在哪一步，选择一个能尝试的办法，并用下一次的表现看进展。",'table','学习难点',['读题','计算'],['卡点','可试办法'],[['漏看条件','圈关键字'],['算错一步','分步核对']],0,0,'固定一个栏目再换一行。'],
    ["adapt-a-routine-after-a-change","当环境改变时重新安排可行的办法","环境改变后，先了解新地点、新约定和可求助的人，再调整自己原来的做法。",'pathPlan','适应新环境','查到资料','去新书屋','查阅目录',15,8],
    ["reflect-on-adjustable-cause","用经历和原因决定下一次怎样调整","复盘先写发生了什么，再分清可以改变的条件。下一次用相同的观察办法检查改变是否有用。",'relay','回顾经历','记录经过','找原因','改一种做法','重看效果'],
    ["ask-before-interpreting-cultural-custom","在文化交流中核实习俗含义并商定共同安排","同一种动作在不同情境中可能有不同含义，同一文化内部也有差异。询问、自愿解释和协商可以减少误解。",'talk','文化交流','我不清楚这个习俗','你愿意介绍一下吗','商量共同安排'],
    ["career-planning-evidence-and-adjustment","根据职业职责、个人经验和反馈调整生涯计划","区分兴趣、能力证据和岗位要求，给出具体学习行动和复核时间，再依据资料更新计划。",'relay','生涯探索','了解职责','小型体验','收集反馈','修订计划'],
    ["dialogue-specific-feeling-and-request","用具体经历表达感受、复述对方意见并提出改进","把观察与猜测分开，用自己的话核对对方意见，提出下一次双方可以实行的改进安排。",'twoWay','复述与改进','你说等得太久','我也有些着急','可否下次提前通知'],
    ["stop-a-recess-game-and-prepare-for-class","课间游戏能开始，也能按时收尾","课间要留时间休息和做下节课的准备。游戏可以约好暂停的位置，下次再接着玩。",'planner','课间收尾','游戏','整理',10,6,2,2],
    ["fit-an-interest-activity-around-a-prior-commitment","给约好的事和自己喜欢的活动安排时间","先看看什么时候要完成已约好的事，再从剩下的时段挑喜欢的活动。时间撞上时可以换一场，也可以先商量改约。",'timeline','先后安排','按约还书','自由绘画',20,5,15,10,20],
    ["organize-personal-items-by-category-and-label","把自己的物品分类，按标签找回","想好每个盒子收什么，再把物品放入对应的位置。标签要写或画出里面这一类东西，让下次寻找的人有线索。",'branches','整理物品',['学习用品','玩具','衣物'],[['铅笔',1],['积木',2],['围巾',3]]],
    ["schedule-tasks-around-fixed-times-and-rest","围绕固定时段安排学习、活动和休息","先标出有固定时间的活动，再看两段时间之间容得下哪些事情。练习中途需要休息或出门需要路程时，也要算进去。",'planner','固定时段','学习','活动',30,12,10,5],
    ["improve-a-labor-skill-through-practice-and-checks","练一项劳动本领，按结果改进做法","观察别人做哪一步，自己再做一遍，并检查结果。把前后不同记下来，才知道自己学会了什么、还要练什么。",'sample','叠衣练习','件',8,5],
    ["manage-a-personal-arrangement-and-inform-family","把自己的事安排好，变动时主动告知家人","先按商量好的安排做。地点、时间发生变动时，主动告诉照顾自己的大人，确认新的安排。遇到自己处理不了的事可以求助。",'pledge','日常安排','约好回家时间','告知变动','再确认安排'],
    ["describe-a-personal-strength-with-an-example-and-a-limit","用具体经历认识自己的特点和可改进处","说明在什么任务中做了什么，从结果里找到特点。换了任务，可能会展现不同的长处；一次表现也不能决定一个人的全部能力。",'records','认识自己',['经历','特点','改进'],'做小组发言','勇于表达','留时间听别人'],
    ["check-independent-daily-tasks-against-a-family-record","对照自评和家人观察，判断一件事能否独立完成","两个人给出不同评价时，可以对同一件事、同一段时间逐次核对。记录中是否有人提醒或代做，会影响对自理程度的判断。",'oneFactor','独立完成',['任务','协助','结果'],[['整理书包','扫地'],['无人帮','有人帮'],['完整','漏项']],[0,1,0]],
    ["break-a-term-goal-into-weekly-actions","把学期目标分解成可检查的每周行动","先定学期要达到的表现，再依据现有时间列出阶段任务、行动和检查日期。遇到冲突时可调整安排，并保留对目标的检查。",'goalSteps','学期目标','每天阅读','页',4,8],
    ["apply-learning-to-a-community-need","从共同生活的需要选择学习任务并检验用途","从使用者遇到的问题出发，判断需要学什么、怎样练习，再用实际使用情况检验所学能否帮到别人。",'relay','学习用途','查共同需要','学画标记','试作路牌','检查能否看懂'],
    ["review-a-routine-from-health-records","从作息和日间状态记录中选择可检查的调整","把作息安排和白天状态放在一起观察，明确自己可调整的事项，持续记录变化。身体反复不适时可请家人、老师帮助联系专业人员。",'oneFactor','作息记录',['作息','记录时段','日间状态'],[['按时休息','很晚休息'],['上午','下午'],['精力充足','困倦']],[1,0,1]],
    ["link-near-term-milestones-to-a-life-goal","判断近期任务能为长远人生目标积累什么","从长远目标需要的经验、知识或能力出发，为近期任务定下可完成的成果。检验成果与目标的联系，再决定怎样继续。",'records','长远方向',['目标','近期任务','积累'],'善于表达','每周试讲一次','讲解经验'],
    ["find-common-ground-and-preserve-differences","辨认共同目标，说明哪些分歧仍可保留","共同目标不要求双方采取完全相同的方式。记录各方依据，在共同事务上形成安排，也可以保留各自不同的选择。",'wishes','求同存异','共同办展','照片展','手工作品展'],
    ["plan-a-heritage-route-around-observable-evidence","用实物和来源说明文化研学路线为何这样安排","从想验证的问题出发选择停靠点，列出每站可核对的实物、来源或观察线索，再说明两站之间怎样比较。",'table','研学停靠点',['博物馆','工艺馆'],['看什么','核对'],[['展品','说明卡'],['工具','工艺资料']],0,0,'固定一个栏目再换一行。'],
    ["distinguish-personal-actions-from-shared-class-goals","分清自己能做的小目标与需要全班合作的目标","个人能先做好自己的一步。班级共同的目标还需要其他同学参与，大家可以一起约定做法。",'branches','目标范围',['个人','共同'],[['整理书包',1],['合编班报',2],['个人练习',1]]],
    ["distinguish-a-new-habit-from-a-single-correction","从后来多次的行动看出习惯在改变","图上表扬孩子最近能够坚持把垃圾分类，另一个例子说明从上次踢球的经历中吸取教训。",'week','习惯记录','主动整理','次',1],
    ["distinguish-education-participation-from-learning-outcomes","用资料区分参加教育活动的人数和达到学习结果的人数","先看图注统计的是哪个时间段、什么人、什么行动。参加学习、完成学习和达到某一读写水平需要各自对应的记录。参加学习的人数反映教育活动的覆盖规模，学习成果需要另查评价记录。识字学习为更多人读懂通知、参与社会生活提供机会。",'archive','学习统计','签到表','参与人数','评价记录','达到目标人数','人人达到'],
    ["decide-when-a-classroom-problem-needs-help","先判断小困难能否自己处理","先看问题是否能用熟悉的办法处理。试过仍有困难，就把遇到的事和已经试过的办法说清楚，请能帮忙的人协助。",'checkList','自己试一试',['安全可做','知道方法','能力足够'],[1,1,2]],
    ["mark-household-task-completion-separately-from-the-plan","家务表写下计划，做完再标记","提示表先写做什么和哪天做。检查当天的结果后，再填完成情况。如果换日完成，把计划日和完成日记清。",'week','家务记录','收拾桌面','次',1],
    ["work-back-from-a-personal-learning-goal-to-a-checkable-near-term-step","从未来学习目标倒推近期可验证的行动","从自己希望能完成的作品或任务出发，找出一个眼下可以练习的组成部分。为它规定一个现实的时间和检查方式。若记录显示假设与实际不符，应保留新的证据并重新安排下一步。",'goalSteps','近期行动','读书摘记','条',2,5],
    ["compare-a-published-aid-condition-with-the-intended-participants","把支持机会的条件与其计划覆盖的人群相配","本页借助各学段的教育资助例子说明保障参与机会要核对受助条件和对象。",'records','支持机会',['资助对象','条件','核对'],'学段内学生','按项目要求','对照范围'],
    ["trace-a-long-term-heritage-duty-with-dated-records","按时间和职责记录解释长期遗产保护的贡献","樊锦诗参与莫高窟保护的材料列出到岗、长期工作和多类后续记录。",'archive','莫高窟保护','到岗记录','开始时间','工作资料','长期贡献','全由一人完成'],
    ["test-a-stated-purpose-with-a-matching-outcome-indicator","给条文目标配能检验的观察指标","文本能说明制度想支持的对象与方向。讨论实施效果时，把同范围、同单位且在明确时间窗采集的记录配给该目标。",'table','目标与指标',['方便阅读','增加机会'],['观察指标','范围'],[['开放时长','同一书屋'],['参与人数','同一时期']],0,0,'固定一个栏目再换一行。'],
    ["match-an-initiative-to-its-dated-forum-and-stated-problem","沿会议资料对照倡议日期、议题和目标","第31页阅读感悟为发展、安全和文明倡议分别列出年月、会议与所回应领域，后续材料在第32页。倡议表明共同努力的方向，实施需要多方参与，成效要用实际变化说明。",'branches','倡议领域',['发展','安全','文明'],[['发展合作',1],['安全协作',2],['文明交流',3]]],
    ["write-a-reflection-reminder-with-a-checkable-next-step","把反思写成下次看得见的提醒","印刷第27页以课堂反思的便签表现记录原因和下次改善提醒的用途。",'records','反思提醒',['漏项','提醒位置','行动'],'忘带本子','书包上','出门前核对'],
    ["explain-a-wish-with-purpose-and-timing-before-prioritizing","把想买的物品、用途和需要的时间分开写","印刷第78页的心愿卡把想买的东西和理由分栏，引导讨论不同需求在家庭安排中的优先程度。",'records','购物清单',['想买','用途','时间'],'新笔记本','记录课堂内容','旧本用完后'],
    ["sum-campus-time-only-for-days-shown-on-the-school-calendar","按实际到校日汇总在校时间","第57页下栏要求用一天、一周、一个月的校园生活时间作记录，数字留给学生按自己的情况填写。共同任务要核对成员能到校的日期，缺席日应提前协调并确认替换。",'week','实际在校','在校时间','小时',6],
    ["reduce-an-overlarge-habit-target-using-the-log-of-what-was-possible","用连续记录定位目标过大并缩小第一步","课文用多种未能坚持的具体案例邀请判断困难来自目标大小、兴趣还是缺少自我激励。",'goalSteps','缩小第一步','每日练字','行',6,8],
    ["fivefour4-class-link-an-emblem-detail-to-an-action-that-tests-the-goal","核对班徽所说的目标是否有班级行动来落实","同伴交流为小组成员实际进步提供了能参与核对的线索。",'archive','班徽目标','设计说明','互助目标','行动记录','同伴互助','目标都已实现'],
    ["connect-two-learning-places-to-what-each-actually-taught","把校内外两次学习各自的收获写具体","本页并列课堂以及日常观察、阅读、交往中的学习途径。",'table','学习收获',['校内','校外'],['场景','新本领'],[['课堂','学查资料'],['博物馆','读懂展签']],0,0,'固定一个栏目再换一行。'],
    ["sort-a-learning-log-into-preparation-actual-action-and-what-improved","把学习记录分别放进准备、实际做过和收获栏","活动页用不同栏目追踪一次在做中学到本领的经历。",'records','学习记录',['准备','实践','收获'],'列问题','访谈','学会追问'],
    ["choose-between-an-explanation-an-example-and-feedback-for-different-learning-needs","根据卡点选择说明、示范或检查的帮助","本页请学生为不懂的问题和不会做的事选择相应方法。",'branches','需要的帮助',['说明','示范','检查'],[['不懂含义',1],['不会操作',2],['不知对错',3]]],
    ["keep-a-preview-question-through-listening-and-a-later-self-check","把预习时的问题带到讨论，并留到复习自查","课首例子把课前疑问、课堂听说、课后温习放在学习流程中。",'relay','学习环节','预习留疑','带入讨论','整理答案','复习自查'],
    ["identify-a-task-interruption-in-a-timeline-before-changing-the-study-plan","在时间条上找任务被打断的地方再选调整方式","本页对照不同日常行为，邀请学生找出时间管理中的可改之处。",'planner','时间中断','阅读','练习',25,12,8,5],
    ["check-comparable-quality-before-crediting-a-faster-learning-routine","比较同样任务用时前，也核查结果是否完整","示例同时观察用时和完成质量，作为合理安排的效果记录。",'sample','同任务用时','项',10,6],
    ["convert-one-unmet-habit-into-an-action-with-a-checkable-follow-up","把还没做到的一项改成能回看完成情况的计划","活动页分列已做到、尚未做到与今后的计划，帮助学生跟踪改进。",'goalSteps','计划复查','整理书桌','分钟',4,8],
    ["repair-a-time-plan-after-a-delay-while-keeping-required-work-and-rest","计划被打断后，在保留必做和休息的前提下改排","单元末用几件不同事情的时间表评估主次、效率与休息。",'planner','保留必做项','必做任务','自选活动',30,15,10,5],
    ["pair-a-science-learning-source-with-a-small-thing-you-can-explain-afterward","选一条科学学习途径，并留下一项能自己解释的收获","本页列出科学课堂、科普阅读与细心观察等学习途径，鼓励打好基础。",'records','科学学习',['问题','途径','收获'],'日影怎样变','查阅图书','能说出变化'],
    ["count-visible-student-facing-time-without-equating-it-to-all-teacher-work","读多班时段表并区分可见时间与其他工作","活动页按任课表涂出老师同不同班学生相处的时段，并提醒关注表上看不到的工作。",'archive','任课记录','课表','课堂时间','备课记录','部分课外工作','全部工时'],
    ["adjust-a-help-plan-after-reading-the-recipients-feedback","根据求助人反馈修改帮助的时间和方式","本页从集中安排服务可能给受助者增负担，引出先问需求再改安排。",'talk','调整帮助','我现在没有空','什么时候方便','改到你方便时'],
    ["classify-a-safety-note-by-the-setting-it-actually-describes","把安全学习卡按居家、产品和户外情境分类","课文从家庭、食品和户外例子区分安全常识所属的生活场景。",'branches','学习卡场景',['居家','产品','户外'],[['家中物品',1],['包装提示',2],['游园标识',3]]],
    ["read-the-time-and-scope-of-an-incomplete-public-safety-summary","在媒体摘记上保留时间范围与不完全统计口径","本页相关资料明确标示媒体统计时间和不完全口径。诚实转述要保留资料的限制，发现同伴误解时应礼貌提醒并提供出处。",'checkList','摘记边界',['日期范围','统计对象','不完全限定'],[1,1,0]],
    ["distinguish-a-potential-warning-from-a-recorded-incident","给安全学习卡分清提示事项和已发生记录","本页从可能存在的消防安全隐患说明警示和预防意识。",'table','提示与记录',['提示','事实'],['作用','举例'],[['提醒','注意台阶'],['记载','有人绊倒']],0,0,'固定一个栏目再换一行。'],
    ["compare-two-matched-practice-records-before-claiming-progress","用相同的观察办法复核一次小进步","原页用故事引导既看见闪光点，也面对暂时没做好的地方，并用练习带来的具体变化理解进步。",'oneFactor','进步复核',['观察对象','记录方法','结果'],[['同项任务','不同任务'],['同一清单','不同清单'],['漏两项','漏一项']],[0,1,1]],
    ["use-an-ordinary-schedule-to-check-whether-a-planned-habit-was-recorded","按日期区分自己的日常安排与已经记录的行动","原页以生活习惯说明爱护自己。练习用虚构日程区分安排、完成和以后准备调整的记录。",'table','家务日期',['周一','周二'],['计划','记录'],[['擦桌','已完成'],['整理书架','未记录']],0,0,'固定一个栏目再换一行。'],
    ["keep-the-claim-separate-from-the-record-that-could-check-it","把一句自我说明和独立可核的安排分开","原页给出几个角色的自我说明，课堂改用校内借物的登记规则识别单方说法与记录。声称受托与已有登记不同。按约定核实后再交接，对熟人和陌生人采用相同规则。",'archive','自我说明','个人陈述','自己的说法','日程表','约定时点','实际全程表现'],
    ["choose-the-event-that-most-needs-reflection-for-a-given-purpose","按想改进的事情挑选最值得回看的经历","一天有很多经历。先问自己想改进什么，再选择和目标有关、能看清当时做法的片段。",'filter','回看经历',['演讲','记录','值日'],'有人反馈',[0,1],'与表达有关',[0],0],
    ["identify-what-screen-time-displaces","用前后两张时间表找出被观看挤掉的活动","查看新增加的观看时段和原安排重合在哪里，再找原活动有没有移到别的时间。",'due','观看时间','看节目','户外活动',10],
    ["choose-support-to-stop-digital-play","按游戏难以收尾的原因商量具体帮助","已经知道何时该停，却总在同一处做不到，可以说出困难，请同伴或家人一起试一种办法。",'talk','游戏收尾','玩的时候忘了时间','需要一起设提醒吗','提前约好结束'],
    ["pep-eight-upper-supports","从学习经历区分社会给予的物质支持和精神滋养","成长同时得到实际条件的支持和榜样的精神激励。",'branches','学习支持',['物质','精神'],[['图书',1],['同伴鼓励',2],['学习场地',1]]],
    ["pep-eight-upper-participation","用学习收获和公共价值回应是否参加社会实践的分歧","设计、试用标识把知识运用与便利读者结合起来。",'table','社会实践',['自我学习','公共价值'],['参与','收获'],[['当讲解员','学会表达'],['帮助找路','方便游客']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-study-law","用学习前后的变化评价法治教育活动","从单听一方变为比对材料，表明学会审慎地分析。",'oneFactor','教育活动',['任务','时间','表现'],[['同一情境','换题'],['活动前','活动后'],['不会辨别','能说明依据']],[0,1,1]],
    ["pep-eight-upper-education","组织国防教育中的人物故事与学习交流","分列作品内容与感受既保留出处，又能表达个人理解。",'records','人物交流',['人物','事迹','交流重点'],'守边人员','坚守岗位','责任与坚持'],
    ["pep-eight-upper-preparedness","用提前学习和审慎核实体现居安思危","在用途未明时先核实，既有警觉，也避免编造对方动机。",'stages','事前学习',['提前了解','审慎核实','按要求行动']],
    ["pep-eight-upper-security-education-participation","区分国家安全教育中的学习、协助和建言","听课获取认识，布置展台配合工作，提出改进属于建言。",'branches','安全教育',['学习','协助','建言'],[['阅读资料',1],['配合活动',2],['提改进意见',3]]],
    ["development-goals-continuity","对照两期发展目标找延续与新增内容","两组发展目标可以按主题配对。表述改变不一定意味着目标消失，目标写入文件也不等于已经实现。",'table','两期目标',['早期','后期'],['共同主题','新增内容'],[['教育机会','待查'],['教育机会','教学质量']],0,0,'示例仅演练如何对照。'],
    ["shared-goal-differentiated-duty","从共同目标与各方条件解释有区别的责任","气候治理材料同时谈到共同问题和不同条件。各方都要行动，具体分担可结合以往影响、现实需要与承担能力协商确定。",'oneFactor','协商分担',['目标','承担能力','现有影响'],[['共同减排','不同问题'],['较强','有限'],['较少','较多']],[0,1,1]],
    ["lifelong-relearning","从任务变化说明为什么需要持续学习","生活和工作中的新任务会带来重新学习的需要。持续学习既要更新知识，也要检查新办法能否真正使用。",'pathPlan','持续学习','掌握新任务','请教示范','看说明练习',15,10],
    ["process-outcome-distinct","分别评价活动结果与过程中获得的能力","成长回顾要兼顾过程和结果。未达到原先目标时，仍可依据实际经历判断自己有哪些进步、哪些问题尚未解决。",'table','活动复盘',['活动结果','过程能力'],['问题','证据'],[['是否办成','完成记录'],['学到什么','讲解练习']],0,0,'固定一个栏目再换一行。'],
    ["distance-contact-followup","给不同时间在线的伙伴留一条能接着做事的消息","教材介绍网络让相隔较远的人仍能联系。双方不必时时同时在线，把已经做的事和希望对方回应的内容写清，沟通也能继续。",'records','留言接力',['已完成','待处理','交接时点'],'整理图片','请补说明','周五前'],
    ["learning-resource-result","用自己能完成的事检验网络学习的收获","资料举例说明网络能帮助学习新本领。推荐一份资料时，说明它解决了哪一个问题，并说说自己已经能做到什么。",'sample','在线学习','独立练习项',10,4],
    ["screen-break-prompt","把使用时长和休息提醒写在同一张安排卡上","教材从观看环境和时间讨论电子产品的使用习惯。可以根据自己和家人商量的安排，明确开始、暂停和接下来的活动。",'due','休息提醒','网络学习','离屏休息',20],
    ["screen-shared-moment","在需要留意身边人和环境时先放下屏幕","教材图片把电子产品放进交谈、行走等生活场景。决定现在是否适合使用时，先看眼前有哪些需要专心回应的人和事。",'talk','留意身边','你在看屏幕','我有件事想说','能先放下屏幕吗'],
    ["screen-habit-review","用一周实际记录回看游戏安排有没有做到","教材中的同学回想游戏占用了哪些时间。把原定安排和实际记录放在一起，可以找出最需要改变的一天或一段时间。",'week','一周计划','按约游戏','分钟',15],
    ["child-effort-debate","用自己的成长经历回应儿童是否需要奋斗","教材组织讨论，思考家人提供的生活条件与自己努力的关系。",'archive','成长故事','初次尝试','遇到困难','练习记录','逐渐进步','一次全学会'],
    ["long-march-timeline","把长征开始与遵义会议放到跨年时间线上","课文记述1934年10月中央红军开始长征和1935年1月遵义会议。中央红军1934年10月开始长征，1935年1月召开遵义会议。把会议放在长征进程中，有助于理解其转折意义。",'chronicle','跨年时间线','1934年10月','长征开始','1935年1月','遵义会议','全部影响'],
    ["common-ground-discussion","用共同目标和不同意见解释求同存异","课文在万隆会议材料中介绍求同存异。",'wishes','共同目标','和平共处','途径甲','途径乙'],
    ["daily-change-cue","把照顾自己的小习惯和日常提醒连起来","画面里的小朋友根据天气变化准备衣服。",'week','日常提醒','主动整理','次',1],
    ["small-next-voice","遇到困难时给自己一句能接着做的鼓励","跑道上的小朋友心里有两个声音，一个想放弃，一个为自己加油。",'mood','自我鼓励','这次没做完','还能继续','有点沮丧','下次先做一小步'],
    ["raise-own-mark","做到一个目标后再给自己添一点挑战","小朋友已经能跳得很高，还想多练习再进步。",'goalSteps','新的挑战','读书页数','页',4,8],
    ["learn-by-trying","认出在课堂外学到本领的一次练习","图上的小朋友既读书，也参加活动，遇到不会的就多试几回。",'records','课外学习',['地点','练习','收获'],'家里','学叠衣服','能独立整理'],
    ["governance-scale","区分法治建设的整体目标和局部事例","单元导入从国家治理谈到人民生活。用身边的事情说明某一方面时，应标明事例范围。",'table','整体与局部',['整体','局部'],['关注','证据'],[['法治建设','制度材料'],['一个事项','办理记录']],0,0,'固定一个栏目再换一行。'],
    ["law-timeline-record","依时间和事件类型整理法治建设历程","阅读法治建设大事记，标明时间、会议或文件、主要内容。不同年份的记录不可随意互换。法治建设要把要求落实到规则和程序，评价效果还要看权利如何得到保障。",'records','法治年表',['年份','事件','内容'],'1954年','一届全国人大','通过宪法'],
    ["three-growth-qualities","用行动细节区分自尊自信和自强","维护自己的尊严、相信自己能够尝试、遇到困难坚持改进，分别可以体现自尊、自信和自强。判断时应抓住材料重心。",'branches','品格行动',['自尊','自信','自强'],[['珍视人格',1],['相信能试',2],['坚持改进',3]]],
    ["self-recognition-balance","把已有长处与仍需改进的表现写在一起","认可自己并不妨碍承认不足。用具体表现说明做得好的方面，再找一个适合自己的改进方向。",'records','个人观察',['长处','需改进','下一步'],'积极发言','易打断人','先听完再说'],
    ["confidence-vs-certainty","区别相信自己的能力和预言结果必胜","自信是对自身能力的积极肯定，并不表示已经知道结果。面对任务还应考虑准备情况和实际条件。",'branches','信心与预测',['对能力有信心','预言结果'],[['能练习',1],['一定获胜',2],['相信能尝试',1]]],
    ["successive-team-contribution","沿时间线辨认接续奋斗中的不同贡献","一项共同事业可以由不同阶段的参与者接力推进。说明接续奋斗时，要指出早期成果怎样成为后来工作的基础。",'chronicle','接续奋斗','早期','完成基础工作','后期','接着改进','个人全部贡献'],
    ["criminal-law-study-question","按学习问题确定需要查阅的材料类别","教材将犯罪的认定与刑罚问题放在刑法主题下讨论。进行课堂资料检索时，要把研究的问题与资料主题对应。",'table','查阅材料',['问题甲','问题乙'],['学习问题','查阅'],[['日期','年表'],['事件经过','史料记录']],0,0,'固定一个栏目再换一行。'],
    ["plan-action-resources","把初中生活的愿望写成有时间安排的计划","制定计划要看清目标、能支配的时间和可用资源。明确先做什么、何时完成，才便于开始和检查。",'planner','初中计划','预习','兴趣阅读',30,15,10,5],
    ["plan-follow-through","对照连续记录检查计划是否真正执行","计划中的次数只说明原来打算做什么。判断执行情况要核对每日记录，检查中断原因，安排下一步行动。",'week','计划落实','完成练习','项',2],
    ["feedback-listen-and-assess","先听懂评价再判断采纳哪一部分","对他人的评价可以先听完整，问清具体情境，再结合自己的表现作判断。重视意见也包括分辨是否适合自己。",'talk','听取评价','你说我讲得太快','哪一段需要慢一点','我下次试着停顿'],
    ["comparison-personal-baseline","把与他人比较转成自己的改进线索","比较时可以学习同伴的做法，也可以对照自己前后的表现。单个项目的差距不能代表一个人的全部价值。",'stages','从比较到改进',['留意他人方法','找到自己的卡点','试改一处']],
    ["acceptance-plus-improvement","从前后表态看接纳自己与改变自己的关系","接纳自己可以承认做得好的地方，也能面对暂时的不足。承认现状之后仍可选择改进办法。",'mood','接纳与改进','我还不擅长演讲','练习可以进步','有些紧张','先对伙伴试讲'],
    ["better-self-through-service","从服务记录中同时看他人的收获和自我成长","在服务他人的过程中，可以核对服务对象获得的帮助，也可以观察自己的能力和认识怎样变化。",'together','双向收获','服务者练习表达','访客找到路线','完成引导'],
    ["dream-as-motivation","从调整路径而保留方向看梦想的动力","梦想能够给人继续尝试的理由。遇到困难时，改变实现方法和放弃目标是不同的选择。",'pathPlan','路变方向不变','练习口头表达','参加小组练习','自己试讲',20,10],
    ["learning-bridge-to-aspiration","按梦想需要的能力挑选学习任务","学习能为梦想积累知识和能力。选任务时先想清楚将来要解决什么问题，再判断当前活动能锻炼什么本领。",'table','梦想与学习',['讲解员','设计师'],['需要','任务'],[['表达','练习试讲'],['观察','绘草图']],0,0,'固定一个栏目再换一行。'],
    ["dream-action-milestones","为追梦计划安排近期成果和复查时间","将梦想落实到今天，可以把较长的学习过程分成几个阶段，在各阶段安排一项成果和一次回顾。",'records','追梦计划',['近期目标','成果','复查'],'练口语','讲完一个故事','周末再听反馈'],
    ["teacher-guidance-vs-search","比较获取信息和获得针对性指导的区别","资料检索能提供多种解释，教师还可以通过追问发现学生的理解困难，给予相应反馈。比较帮助要具体到做了什么。",'table','获取与指导',['查阅','请教'],['对象','所得'],[['通用资料','一般知识'],['教师','针对性建议']],0,0,'固定一个栏目再换一行。'],
    ["adapting-to-teaching-style","为不同课堂风格选择相应的学习办法","不同老师有不同的表达和组织方式。可以先观察课堂要求，再选择适合的记录、提问或预习方法。",'table','课堂适应',['讨论课','示范课'],['特点','做法'],[['交流想法','准备问题'],['示范步骤','分步练习']],0,0,'固定一个栏目再换一行。'],
    ["learning-to-coordinate","从一次分歧中看见交往本领的进步","集体中的不同经历和意见提供了学习沟通的机会。可以比较自己前后怎样倾听、表达并参与协商。",'oneFactor','交往进步',['分歧','阶段','回应'],[['分工','时间'],['第一次','再一次'],['打断','先听完']],[0,1,1]],
    ["body-and-spirit-record","把日常安排中的身体照顾和精神体验分开记录","关心自己的生命可以从日常作息和精神生活两个方面观察。书写成长记录时，可为每方面各找一件具体的事。",'branches','生活记录',['身体照顾','精神体验'],[['安排休息',1],['欣赏画作',2],['户外散步',1]]],
    ["finite-time-priorities","从时间有限理解珍惜当下的安排","珍惜有限的时间可以体现在对今天的选择上。考虑哪些事情有意义、何时能做到，再给它们安排实际时段。",'planner','有限时间','读书','陪伴家人',30,15,12,5],
    ["training-instructions-scope","分清防护知识的学习材料和现场指导","学习防护知识要关注资料的提供者、适用对象和具体情境。学校培训通知与没有出处的经验摘录提供的信息不同。核对发布者、场景和适用对象，有疑问及时向活动负责人确认。",'archive','防护知识','学习卡','一般提示','现场通知','具体安排','所有场景相同'],
    ["whole-person-habits","从一周安排中检查动静和休息是否都有记录","爱护身体可以从回看自己的日常安排开始。核对时要将活动、学习和休息分别记录，避免只用其中一项概括全部生活。",'checkList','每周安排',['活动','安静学习','充分休息'],[1,1,0]],
    ["adaptation-after-setback","根据应对变化的过程理解积极适应","适应新环境可以观察一个人如何表达感受、寻找支持和继续参加活动。不能只根据一时心情给同学下结论。",'pathPlan','变动与适应','完成借阅','学校书屋','社区书屋',8,15],
    ["knowledge-experience-insight","把阅读所得与实际见闻联系起来","丰富精神世界既可以通过阅读学习，也可以通过生活实践拓展见识。记录时应指出新的见闻怎样改变自己的理解。",'records','读书与观察',['阅读','见闻','联系'],'书中说节约','看见废纸','收集可用纸张'],
    ["life-goal-compass","借航向和航线区分人生目标与实现路径","人生目标可以用航行的方向来比喻，具体路径则是为接近目标安排的选择。调整路径时，应回看是否仍然朝向原来的追求。",'pathPlan','航向与路径','提升讲解本领','同伴练习','个人排练',18,9],
    ["shared-human-welfare","从受益范围说明个人目标怎样回应共同福祉","追求个人成长时也可以思考更广的共同需要。讨论一项愿望的公共意义，要说明希望解决什么问题、谁可能受益。",'table','目标受益',['个人','大家'],['目标','作用'],[['学会制图','提高技能'],['绘校园图','方便新生']],0,0,'固定一个栏目再换一行。'],
    ["opportunity-and-complacency","用相反事例检查顺境必然带来进步的说法","有利条件能带来机会，也可能使人松懈。比较事例时应关注人怎样利用条件和调节自己的做法。",'archive','顺境与进步','条件记录','资源充足','学习记录','未持续练习','必然进步'],
    ["labor-model-to-action","选取劳模事迹为自己的劳动计划提供依据","分享劳动榜样故事，可以先核查人物事迹的出处，再指出值得学习的具体做法，为自己选择一项可实践的任务。",'records','劳动计划',['事迹','可学处','行动'],'长期坚守','认真负责','坚持按时值日'],
    ["own-learning-step","把主动学习写成一件自己能做的事","做学习的主人，可以从选一个小目标开始。试过以后，再看看自己有了什么进步。",'goalSteps','主动学习','课后提问','个',2,4],
    ["joyful-activity","说清游戏中的学习收获和快乐","参加班级游戏也能增长知识。说说学到了什么、为什么高兴，可以让别人听懂自己的快乐。",'records','游戏收获',['活动','学到','感受'],'拼图','观察形状','很快乐'],
    ["confidence-evidence","用一件做得好的事发现自己的长处","长处有很多种，可以是会讲故事、会动手，也可以是善于观察。说清做过的事，更容易发现自己的优势。",'records','认识长处',['做的事','结果','长处'],'整理书架','查找方便','善于分类'],
    ["name-the-difficulty","把遇到的学习困难说到具体一步","学习时觉得烦、想放弃，可以先找出自己被哪一步难住了。困难说得越清楚，越容易找到合适的帮助。",'records','困难定位',['任务','已完成','卡点'],'读地图','找到图例','方向不清'],
    ["persistence-record","用连续几次尝试说明学习中的坚持","学习遇到困难时，可以把大目标分成小步，给自己留下继续尝试的机会。坚持能从一次次行动中看出来。",'goalSteps','坚持练习','练习表达','次',3,6],
    ["seek-answers","从求学故事中学习主动请教","读求学故事时，注意人物遇到疑问后怎样寻找答案。我们也可以带着具体问题向懂得的人请教。",'help','主动请教','我还不会这一步','想看一次示范吗','示范后自己练'],
    ["lost-time","从作息记录找出挤掉计划的事情","记录每天做事的先后和用时，可以发现哪些事情拖得太长，影响了原本安排的学习或休息。",'due','作息挤占','游戏','整理',15],
    ["realistic-schedule","按可用时间安排每天必须做的事","把每天必须做的事情列出来，先估计各要多久，再看是否放得进现有时间，还可以根据实际情况调整。",'planner','必做任务','书包整理','兴趣阅读',20,8,8,4],
    ["technology-for-people","把科技进步同人们的生产生活连起来","了解科技进步，可以从一个行业入手，找一件工具带来的实际改变，再说说这种变化帮到了谁。",'table','技术用途',['生产','生活'],['技术','变化'],[['机械作业','节省人力'],['导航','查找路线']],0,0,'固定一个栏目再换一行。'],
    ["science-activity-choice","在科技活动中带着问题学习并分享收获","参加科技活动可以先想好问题，活动后再用图画或几句话记录自己的发现，让别人也能看懂。",'relay','科技活动','提出问题','查阅记录','说出收获','和同伴分享'],
    ["small-solution","用学到的知识改进身边的小问题","发现生活中不方便的地方，可以提出一个小办法，再看看用了以后是否有帮助。",'relay','身边改进','查找困难','运用知识','改造标签','再试查找'],
    ["shared-place-memory","沿成长时间线讲一处公共场所的意义","同一处公共场所会陪伴我们成长。回想小时候和现在分别在那里做过什么，可以说清它给生活带来的帮助。",'chronicle','图书馆与我','小时候','家人陪读','长大些','独立借书','所有人经历'],
    ["safety-reflection","在安全学习回顾中留下尚未弄清的问题","回顾安全主题学习时，可以分开写自己已经理解的内容和还需要请教的地方，听不明白时及时提出疑问。",'records','学习回顾',['主题','已知','还想问'],'校内演练','集合点','安排变化找谁'],
    ["common-action-alignment","区分统一部署与各地执行中的具体安排","理解统一部署时，要核对共同任务、总体要求以及执行中可调整的部分，分清方向一致与每个细节完全相同。",'table','统一与地方',['甲地','乙地'],['共同任务','具体安排'],[['文化服务','流动书屋'],['文化服务','固定场馆']],0,0,'示例只表示共同任务可以有不同做法。'],
    ["milestones-and-horizons","区分已经达到的里程碑和继续推进的目标","读发展阶段材料时，要辨别实现、继续建设、逐步推进等动词指向的进度，避免把各个阶段压缩成同一时刻。",'branches','发展阶段',['取得进展','仍在推进'],[['已经建成',1],['逐步建设',2],['继续推进',2]]],
    ["study-note-sources","把学习笔记写成有出处的摘录与思考","整理平台学习内容时，记下题名和来源，用清楚的标记区分原文、内容概括及自己的思考，方便同伴核查。摘录要能回查，概括与个人思考要明确区分。发现误引后应核对并及时订正。",'records','读书笔记',['出处','摘录要点','思考'],'展览说明','材料用途','能否重复使用'],
    ["plan-and-review","用目标、步骤与检查时点解释计划的作用","计划把目标与现实条件相连，写清先后步骤和检查时间，既便于协调行动，也方便发现偏差后及时调整。",'relay','计划作用','确定目标','安排步骤','到期核对','依据结果修订'],
    ["plans-time-axis","在规划时间轴上分开提出年份和目标年份","历史文件常在某一年提出面向未来的目标，制作年表需要同时保留文件形成时间、目标期限和任务内容。",'chronicle','规划时间线','提出年','形成文件','目标年','计划期限','达标证据'],
    ["stage-goal-comparison","以相同目标为参照比较战略安排","比较不同年代的发展安排，既要核对相同目标的预计时间，也要留意后来新增或提高的要求，不能只数阶段多少。",'oneFactor','规划比较',['目标','文件','期限'],[['同一目标','新增目标'],['早期','后期'],['相同','提前']],[0,1,1]],
    ["poem-and-handover","分开诗歌创作时间、传唱背景和拟人表达","理解七子之歌中的澳门形象，要区分诗歌创作的年代、后来歌曲传唱的背景以及作品把地方写作孩子的表达方式。作品中的拟人表达传达情感，回归时间和制度安排则需要查阅相应历史资料。",'branches','作品背景',['创作','传播','表达'],[['写诗时间',1],['后来传唱',2],['地方拟人',3]]],
    ["pep-one-lower-example-story","给榜样故事选一件能说明品质的事","图中孩子们围坐分享好少年的故事，有的谈爱劳动，有的谈勤奋学习。用事情把夸奖的话讲具体。",'archive','榜样介绍','事迹资料','做了什么','他人回忆','对谁有帮助','所有个人想法'],
    ["school-life-junior-influence","从钱学森的回忆中找出初中生活能带来的成长机会","钱学森回忆中学老师对他的影响。阅读这类成长故事时，既要说清别人提供的机会，也要想想自己可以如何利用新的学习环境。",'records','钱学森回忆',['时期','机会','我能做'],'中学阶段','受老师启发','主动请教'],
    ["school-life-self-question","把笼统的自责改成能回答的反思问题","阅读角和活动园谈到经常回看自己的言行。提出问题时，把“我总是做不好”换成指向某件具体事情的自问。",'records','具体反思',['事情','问题','可试办法'],'忘带课本','哪步漏查','出门看清单'],
    ["school-life-growth-evidence","用具体事例把认识自己和悦纳自己连起来","单元导语把认识自己、悦纳自己和保护自己放在一起。讲述成长时，可以用一次经历说清自己已经会什么，还想学什么。",'mood','悦纳自己','这次发言有停顿','我敢于尝试','有些紧张','继续练完整表达'],
    ["global-classroom-uneven-talents","用两件不同的事检验对自己的全盘否定","阅读同学只看见自己短处的故事，找找他漏掉的本领。接纳自己也可以从核对一句自我评价开始。",'archive','两件事','第一次记录','遇到困难','第二次记录','学会一项','什么都不行'],
    ["global-classroom-fact-lesson","从同一份经历中分辨复述经过与提炼经验","回想发生过的事是反思的起点。读一读大家说起的经历，找找哪一句还说出了自己从中学到的经验。",'table','经过与经验',['复述','提炼'],['问题','回答'],[['发生了什么','漏带书本'],['下次怎么做','按清单核对']],0,0,'固定一个栏目再换一行。'],
    ["global-classroom-check-direction","对照原定目标决定一项做法该保留还是改动","反思既能看到收获，也能检查自己做的事是否有助于原来的目标。先问清楚想改变什么，再选能说明变化的记录。",'sample','再查目标','任务项',8,4],
    ["global-classroom-past-next","从上次安排的结果推到下次作决定的条件","回看一件已经结束的事，可以把过去发现的原因带到现在的计划里，为以后类似场合预留调整办法。",'relay','决策复查','最初条件','执行方式','实际结果','下次条件'],
    ["global-classroom-reminder-design","给反思结果安排恰好用得上的提醒位置","记录反思结果的办法有很多。选择放在哪里、什么时候看，需要考虑自己下次作决定的时刻。",'records','提醒位置',['漏项','使用时机','提醒处'],'忘交作业','进教室时','作业袋上'],
    ["global-classroom-awareness-evidence","判断防灾学习卡是否交代了情境和理由","读图判断活动先要认清题设的处境。评价一份课堂作业时，检查同学有没有指出图里的条件和判断理由。",'checkList','防灾学习',['情境明确','行动说明','解释原因'],[1,1,0]],
    ["pep54-9b-timeline-causation","用交往时间线区分先后关系与因果解释","时间线能展示两件事发生的先后。若主张前一事件推动后一变化，还要寻找中间的决策、行动或传递过程，并检查其他原因。判断交流是否产生影响，可以追踪意见传递、共同决策与后续行动，并考虑其他原因。",'chronicle','时间与因果','先','参加交流','后','交到朋友','唯一原因'],
    ["observe-flowers-without-damaging-them","选择既能观察又能保护植物的做法","可以在合适位置看、画、记录，给植物留下生长所需的枝叶与空间。",'checkList','亲近植物',['观察清楚','不伤植物','遵守提示'],[1,1,0]],
    ["handle-waste-away-from-a-bin","暂存垃圾并送到合适的地方","身边没有垃圾桶时，先把产生的废弃物装好，找到合适的投放处再处理。",'stages','垃圾去向',['暂时保管','查看分类','送到合适处']],
    ["reuse-what-remains-before-taking-more","按实际需要取用并保留可再用的材料","节俭要看资源是否用得上，用多少取多少，还能用的部分留给下一次。",'reclaim','材料去向','纸张',10],
    ["compare-proposals-to-preserve-a-shared-environment","同时考虑环境保护和当地生活需要","判断方案要看它怎样减少环境损害，又怎样让当地居民持续使用、维护共同的生活环境。",'table','共同考虑',['环境','生活'],['关注','资料'],[['环境保护','污染记录'],['居民需要','走访意见']],0,0,'固定一个栏目再换一行。'],
    ["identify-shared-interest-in-cross-border-project","用共同利益和共同参与解释跨国合作","有些问题跨越国界，任何一方单独行动都难以兼顾所有影响。共同项目可从各方需要、投入、使用和后续效果来说明。",'together','跨国合作','一方记录变化','一方共享资料','共同保护环境'],
    ["environment-public-reporting","从环境线索区分公众报告、部门调查和绿色行动","公众可依现行生态环境法典向有职责的部门报告所见。生态问题需记录时间地点等事实，来源、责任和处理结果应结合调查。",'branches','环境保护',['公众反映','部门调查','日常行动'],[['说明线索',1],['核实情况',2],['减少浪费',3]]],
    ["national-security-domains-and-law","根据对象和法律依据区分安全领域与公民职责","国家安全涵盖多个领域。分析教材中的环境、资源等公共事例，要说明保护的对象和公民可依法承担的职责。",'table','保护对象',['资源','生态'],['对象','行动'],[['水资源','节约用水'],['自然环境','爱护植被']],0,0,'固定一个栏目再换一行。'],
    ["save-water-by-matching-use-to-need","找到浪费水的环节，选一个能改变的动作","洗东西时，要用水的步骤可以正常用。暂停搓洗时先关水，接水时选合适的量，遇到关不住的龙头向负责的人说明。",'trends','节约用水','升',9,6,1],
    ["assess-development-quality-with-comparable-indicators","用资源、产出和受益群体的可比指标解释发展质量","规模、效率、资源消耗和服务可达性反映不同侧面。先说明比较范围、时间和单位，再判断数据支持哪一方面的发展变化。",'resource','质量与效率','水','升',20],
    ["care-for-animals-by-their-needs-and-visit-rules","按动物的需要和参观规则选择照护方式","喜欢动物也要顾及它们的需要和相处规则。教材把定时定量照护小金鱼与忽视“请勿喂食”提示作对照；已有照护安排不能因为想多亲近就随意改变。观察时同时保护自己。",'checkList','参观照护',['尊重动物需要','遵守提示','不擅自喂食'],[1,0,2]],
    ["match-water-waste-and-pollution-to-different-actions","分清浪费用水与污染水体，再选择办法","减少没有用上的流水可减少浪费；不向水中丢垃圾、把污染现象告诉可信成年人是另一类保护行动。解决其中一个问题，不代表另一个已经消失。",'branches','护水问题',['浪费用水','污染水体'],[['长流不关',1],['向水中倒污物',2],['取用过量',1]]],
    ["distinguish-personal-water-actions-from-public-water-features","区分个人护水动作和公共护水设施","按需关水是个人用水行动；雨水花园、透水路面等在海绵城市示意图中属于公共空间的护水办法。儿童可提出观察和建议，设施建设维护须按相应管理安排进行；仅看示意图不能判定某地实际效果。",'table','个人与设施',['个人','公共工程'],['方式','作用'],[['关紧水龙头','减少浪费'],['污水处理','减少污染']],0,0,'固定一个栏目再换一行。'],
    ["classify-forest-benefits-from-products-and-shared-environment","分开记录林产品和林地对共同环境的作用","印刷第32页分开说明林业提供林产品与承担生态建设，还按环境区分淡水与海洋渔业。",'table','林地作用',['产品','环境'],['举例','受益'],[['木材','生产生活'],['涵养水源','共同环境']],0,0,'固定一个栏目再换一行。'],
    ["verify-recycling-by-matching-material-and-the-provided-label","把物品材料同给定回收标识逐项核对","印刷第105页用世博会座椅说明部分废弃材料可再利用，图卡并列常见材料与食物残余，要求核对适合的回收类别。",'branches','核对标识',['纸类','金属','玻璃'],[['干净纸盒',1],['空金属罐',2],['玻璃瓶',3]]],
    ["keep-the-same-service-and-stage-boundary-when-reading-carbon-records","在同样使用任务下核对碳排放记录覆盖了哪些环节","印刷第115页的阅读角以衣服为例，沿原料、制造、运输和洗涤列出不同阶段的资料。",'oneFactor','碳记录范围',['任务','环节','单位'],[['相同服务','不同服务'],['全过程','仅使用'],['统一单位','单位不同']],[0,1,0]],
    ["estimate-repeated-leftovers-with-conditions","写清零星浪费累积起来的估算条件","少量剩余反复出现，累积起来也不少。说总量时要分清亲自记录了几次、又假定了几次。",'week','零星浪费','每日剩余','份',2],
    ["track-discarded-bag-to-consequence","顺着废弃塑料袋的去向找出影响","从丢弃处往后追踪，记录袋子到了哪里，挡住了什么或给谁带来不便。没有看到的环节还要另查。",'stages','塑料袋去向',['随意丢弃','进入环境','影响动物']],
    ["sort-discards-by-originating-activity","按产生废弃物的活动判断它的来源","看废弃物来自哪种活动，要查它原先用在什么地方。丢到同一处或用同样材料做成的物品，来源也可能不同。",'branches','废弃物来源',['家庭','工厂','农田'],[['厨房果皮',1],['加工边料',2],['废农膜',3]]],
    ["tell-prevention-apart-from-later-sorting","区分少产生一件垃圾和分好已有的垃圾","少用一次用品发生在丢弃之前。把已有的废弃物按要求投放也有用，但要分清两个动作发生在哪一步。",'reclaim','减量与分类','纸杯',8],
    ["explain-why-sorting-before-mixing-matters","用回收要求解释为什么要在混放前分开","有的回收点只收干燥清洁的纸。先分开放能保护这项条件，事后再分不一定能恢复材料的原状。",'checkList','回收前核对',['符合标识','保持清洁','分类存放'],[1,1,0]],
    ["choose-second-use-by-remaining-feature","根据旧物保留的特点选择新用途","想给旧物找新用途，先检查还保留哪些有用的特点，再看新任务是否恰好需要这些特点。",'table','旧物再用',['纸盒','旧纸'],['特点','新用途'],[['结构完好','装文具'],['一面空白','打草稿']],0,0,'固定一个栏目再换一行。'],
    ["distinguish-carbon-release-from-reduced-uptake","把排放增加和吸收减少分开说明","用两组方向相反的箭头表示进入空气和从空气中被吸收的量。两种变化都可能让留下的量增多，原因却不同。",'gasBudget','碳收支'],
    ["connect-local-landscape-to-a-livelihood","用地形和生产画面说明当地怎样利用自然条件","观察一地怎样生产，先指出画面中的环境特点，再找与它相配的生产活动。一幅图只能举例，不能代替整个地区的情况。",'table','因地制宜',['平地','缓坡'],['条件','利用'],[['地势平坦','机械耕作'],['有坡度','梯田']],0,0,'固定一个栏目再换一行。'],
    ["quality-gain-versus-scale","用同等服务下的资源消耗判断发展质量","发展资料把创新应用与质量提升联系起来。判断资源利用是否改进，要把消耗量放在相同服务条件下比较。",'resource','服务与消耗','电','千瓦时',15],
    ["consumer-choice-effects","把购物前的需要和使用中的节约连在一起","单元扉页把购物、合理消费和节约联系起来。买前先查实际需要和手边已有的物品，买后再看是否真正用上。",'reclaim','购物与节约','材料',9],
    ["local-product-water","把家乡物产和当地的水土连起来","儿歌写水乡的鱼虾和莲藕，孩子们介绍身边的湖水怎样养育家人。",'table','水土与物产',['水田','草原'],['条件','物产'],[['水源充足','水稻'],['草场','畜产品']],0,0,'固定一个栏目再换一行。'],
    ["watch-neighbor-life","亲近自然时给正在活动的小动物留空间","单元开头画着孩子们在户外看鸟的场景。",'checkList','观察动物',['保持距离','不打扰','遵守规定'],[1,0,1]],
    ["water-all-neighbors","说出同一处水源给不同生命带来的帮助","小水滴经过田野和草原，秧苗、牛羊都和它有了联系。",'table','同一水源',['植物','动物'],['获取水','作用'],[['根系吸收','支持生长'],['饮水','维持生活']],0,0,'固定一个栏目再换一行。'],
    ["eco-institutions","把生态保护案例按立法、执行与成效分开","环境保护材料中，制定法律、执行治理措施、监测环境变化属于不同层面的事实。",'relay','生态保护','制定规范','依法执行','检查记录','观察成效'],
    ["moderation-resource-use","用实际需要和用量变化理解俭约","俭约要考虑真实需要，减少不必要的消耗。比较方案时还要看基本功能能否保留。",'reclaim','按需取用','纸张',9],
    ["reaction-vs-result","从相同结果下的不同回应看人生态度","同样一个结果可以引起不同评价。判断态度时，可以把共同事实单列，再比较每个人怎样解释结果、准备怎样行动。",'oneFactor','态度与回应',['结果','心情','行动'],[['未达目标','达到目标'],['有点失落','平静'],['再试','放弃']],[0,0,1]],
    ["water-transfer-purpose","用水资源分布解释跨区调水及其限度","水资源在地区间和季节间分布不均。调水工程可以调节地区间供需差异，受水地区也需要节约用水和保护水环境。",'transfer','调水'],
    ["saihanba-restoration","按时序说明塞罕坝植被变化与长期治理","分析塞罕坝由退化到恢复的过程，先排列历史记录和治理节点，再利用同一地区不同时期的资料判断恢复的表现。",'chronicle','塞罕坝','早期','植被退化','治理后','植被恢复','唯一成因'],
    ["linked-ecosystems","用流域上下游联系解释生态系统治理","山地、河流、森林等相互联系。讨论治理方案时，应说明一个区域的变化怎样影响其他区域，以及各处如何相互配合。",'water','流域联系',['山林','村庄','田地','下游']],
    ["low-carbon-use-log","用同口径废弃物记录检查低碳行动","绿色生活可以从物尽其用、减少一次性用品入手。评价行动时，先确定比较期和统计对象，核实浪费有没有减少。",'trends','同口径废物','千克',12,9,1],
    ["global-classroom-home-support","用生活所需条件检查另一颗星球能否直接替代家园","教材把地球上平常的生活放进更大的空间里看。比较不同星球时，要考虑哪些生存条件需要持续获得。",'checkList','生活条件',['空气','可用水','适宜温度'],[2,2,2]],
    ["global-classroom-terraces-water","顺着水的去向说明梯田生产与山林保护的联系","阅读森林、村寨、梯田和水系的关系图，沿着水的去向观察山上山下为什么需要共同照看环境。",'water','梯田水系',['山林','村寨','梯田','河流']],
    ["global-classroom-stocks-emissions","分辨同一种能源过度使用带来的两类问题","从开采和使用两个环节读教材中的能源材料。一个环节要问资源还剩多少，另一个环节要问使用会给环境带来什么影响。",'table','能源消耗',['资源','环境'],['问题','证据'],[['过度消耗','开采记录'],['污染','排放记录']],0,0,'固定一个栏目再换一行。'],
    ["global-classroom-linked-loss","从海湾污染故事追踪环境变化怎样影响共同生活","教材中的海湾案例提示我们，环境受到影响后，生活在附近的人也会面临困难。整理资料时要让每一步都有根据。",'water','海湾追踪',['上游','村庄','岸边','海湾']],
    ["global-classroom-purpose-effect","读环保材料时把行动目的与后来观察的效果分栏","阅读教材中有关环境保护的材料，留意句子是在说希望实现什么，还是在报告后来观察到的结果。",'table','目的与效果',['行动前','行动后'],['资料','含义'],[['计划书','减少垃圾'],['同口径统计','实际变化']],0,0,'固定一个栏目再换一行。'],
    ["global-classroom-clean-loop","分清改变用能来源与让物品重新进入循环","清洁能源和资源循环都能服务于可持续发展。分类时可以问，改变的是能源来源，还是材料使用后的去向。",'branches','绿色行动',['用能来源','循环利用'],[['改用太阳能',1],['旧物再造',2],['回收纸张',2]]],
    ["global-classroom-interacting-causes","分开解释自然条件和人为改变对同一现象的影响","教材案例把山林的变化和水土流失联系在一起。学习从对照材料里找线索，留意自然条件与人类活动可能同时起作用。",'oneFactor','环境变化',['自然条件','人为活动','现象'],[['雨量相近','降雨更多'],['植被不变','砍伐'],['减少','增多']],[0,1,1]],
    ["link-a-figure-to-the-recorded-deed","用事迹卡区分英烈和建设者的具体贡献","人物介绍要用与这个人相符的事迹作依据，先核对姓名、时代和实际贡献，再说明可学习的地方。",'records','人物事迹',['姓名','时代','贡献'],'对照姓名栏','核对年代','查具体行动'],
    ["compare-reform-evidence-with-modernization-goals","用时间和指标区分改革措施、成就与发展目标","改革开放有可查的起点和举措，发展成就要有特定时期的实际记录。未来目标可以指导行动，不能充作已达成的统计结果。",'branches','措施与成果',['改革措施','已有成就','发展目标'],[['启动试点',1],['项目建成',2],['规划期限',3]]],
    ["connect-a-shared-improvement-to-sustained-effort","用连续的行动说明共同生活怎样改善","时间顺序能帮助我们看见一次行动的作用，也能看见哪些事情要靠长期维护。把人们做过的事和最后发生的变化连起来。",'relay','改善生活','记录不便','提出改进','持续行动','对照变化'],
    ["read-what-an-industrial-first-actually-achieved","说明工业建设中的“第一”具体实现了什么","第一批产品试制成功，可以证明当时已经造出该产品。要说明产品普及、产量连续增长，还要查工厂和使用者后续的记录。",'archive','工业第一','试制记录','首批产品','生产档案','后续产量','全国普及'],
    ["connect-public-interests-to-shared-conditions","从共同依赖的生活条件解释国家利益与人民利益的联系","说明国家利益与人民利益的联系，可以从饮水、粮食等共同条件出发，追踪维护这些条件的措施怎样影响不同家庭。",'together','共同条件','维护公共设施','居民爱护使用','保障生活便利'],
    ["distinguish-invention-introduction-and-adoption","用发明、投产和使用记录解释创新的不同阶段","样机说明一种技术已实现，投产记录说明产品进入生产，持续使用和反馈说明它怎样被采用。三个阶段要用各自的证据说明。",'relay','创新阶段','发明设计','试制成功','开始生产','使用记录'],
    ["first-years-efforts","顺着起点和行动读懂建设时期的困难","第二单元导语先介绍新中国成立初期的条件，再写人们怎样开展建设。",'stages','建设起点',['面临困难','组织建设','取得进展']],
    ["old-word-new-goal","比较小康一词在古诗和发展目标中的意思","阅读角从古代诗句谈到后来提出的小康生活目标。",'table','小康含义',['古代诗句','发展目标'],['语境','关注'],[['诗中愿望','安定生活'],['现代发展','改善生活']],0,0,'固定一个栏目再换一行。'],
    ["policy-and-keepsake","区分取消农业税的记录和群众的纪念物","教材并列2006年的农业税变化和农民铸造的告别田赋鼎。",'archive','农业税变化','2006年资料','取消农业税','纪念鼎','群众纪念','每户收入'],
    ["cooperation-in-production","从产业合作事例识别不同地方怎样互补","活动园用长江三角洲的产业合作介绍不同地方的优势怎样结合。",'together','区域互补','一地提供技术','一地配套生产','完成产业协作'],
    ["examples-by-field","把不同建设事例放入对应的主题栏","本页分项举出机构改革、法治建设和对外开放的实例。",'branches','建设主题',['机构改革','法治','开放'],[['调整机构',1],['完善法律',2],['扩大交流',3]]],
    ["village-production-and-markets","从农田到销售追踪乡村产业中的不同变化","课文用智能灌溉、改善村庄环境和农村电商等例子说明乡村振兴。",'branches','乡村变化',['生产','环境','销售'],[['智能灌溉',1],['村庄整治',2],['农村电商',3]]],
    ["landscape-pair","给祖国的河流和草原照片配上合适的介绍","图文展示蜿蜒的黄河和开阔的草原，介绍祖国壮丽的河山。",'table','风景照片',['河流','草原'],['画面','说明'],[['水道','水流经过'],['草地','草场景观']],0,0,'固定一个栏目再换一行。'],
    ["visited-or-seen-photo","分享祖国风景时说清是去过还是看过照片","看图交流时，有同学拿出日月潭照片，说自己很想去看一看。",'branches','风景介绍',['亲身经历','间接了解'],[['自己去过',1],['照片所见',2],['听人介绍',2]]],
    ["achievement-in-use","从具体用处说说我国的新成就","图中既有高铁，也有一家人谈论我国空间站的情景。",'table','新成就',['高铁','空间站'],['领域','用途'],[['交通','运送旅客'],['航天','空间研究']],0,0,'固定一个栏目再换一行。'],
    ["public-achievement-and-feeling","从展品说明中分开建设成果和自豪感","阅读成就展时，可以先核实展品展示了怎样的成果，再说明这些成果为什么使参观者感到自豪。先说明成果解决了什么实际问题，再把变化与自己对家乡和国家的认识联系起来。",'branches','成果与感受',['客观成果','个人感受'],[['项目建成',1],['感到自豪',2],['设备投用',1]]],
    ["policy-and-accomplishment","将基本方略同相应的成就材料分栏","基本方略说明应当坚持怎样做，成就材料呈现已经发生的进展。两者可以围绕同一领域分别举例。",'table','方略与成就',['方向','进展'],['问题','资料'],[['坚持什么','方略表述'],['已经做成什么','成果记录']],0,0,'固定一个栏目再换一行。'],
    ["research-input-output","从研发投入与成果资料辨认创新进展","研发投入、研究人员数量反映创新所需条件，具体成果还要用完成记录说明。两类材料可以联系起来，不能互相替代。",'archive','创新进展','投入记录','研发投入','成果资料','实际成果','全部效益'],
    ["everyday-wellbeing","将日常生活的便利与民生改善联系起来","说明民生变化，先列举生活中具体变化，再说明谁在怎样的情境下受益。单一体验需要限定范围。",'access','服务便利','办事窗口','距离太远','社区服务点'],
    ["innovation-case-review","用科研设施的用途与贡献说明创新发展","介绍科技创新事例时，先确认设施解决什么研究问题，再看有什么可核查的成果，不能仅凭规模推断全部贡献。",'records','科研设施',['设施','用途','证据'],'观测设备','记录观测数据','研究报告'],
    ["development-concepts","围绕所解决的问题辨认新发展理念","发展理念可以从具体举措主要回应的问题来辨认，如发展动力、区域差距、资源保护、内外联动和成果共享。",'branches','发展理念',['创新','绿色','共享'],[['解决技术难题',1],['减少污染',2],['共享服务',3]]],
    ["sector-roadmap-cards","给不同领域的建设规划标注目标与期限","教育、科技等领域各有发展规划。整理资料时，先注明文件名称和领域，再把目标、时限、进展证据分开。",'records','建设规划',['文件','目标','期限'],'对照规划名称','核对任务内容','查目标年份'],
    ["global-classroom-voices-for-peace","分清儿童表达和平愿望的文字与纪念日记录","孩子们对安宁生活的期盼和国际和平日的材料放在同一页。前者可以读出愿望，后者可以核实日期与活动。",'archive','和平愿望','儿童表达','生活期盼','纪念日记录','活动日期','人人经历相同'],
    ["pair-a-travel-milestone-with-its-everyday-use","从发展时间线上找出改变出行的事","读时间线时先找要解决的出行问题，再看哪件事能帮上忙。动车组用于运送旅客，卫星导航可以帮助定位。最后沿线找到对应年份，避免把相邻两件事的年份调换。",'table','交通变化',['动车组','卫星导航'],['解决问题','作用'],[['出行','运送旅客'],['不知位置','帮助定位']],0,0,'固定一个栏目再换一行。'],
    ["match-an-imagined-task-to-a-documented-achievement","从科学幻想中找出现实技术已完成的任务","先把想象拆成几件可以核对的事，再看成果记录写明完成了哪一件。能抵达深海，不等于能在那里长期居住。表述时保留任务和条件。",'archive','幻想与现实','想象文字','提出的愿望','成果记录','抵达深海','可长期居住']
  ],{checkList,goalSteps,planner,relay,stages,records,table,pathPlan,talk,twoWay,timeline,branches,sample,pledge,oneFactor,wishes,week,archive,filter,due,chronicle,mood,together,help,reclaim,trends,resource,gasBudget,transfer,water,access});


  // The graph is read against the indicated textbook example. It is not
  // an eligibility calculator or a source of case-specific legal advice.
  // Direction of the supervision edges follows Constitution art. 126.
  // https://wb.flk.npc.gov.cn/xffl/PDF/c1c2617518b348f4977af282dfe30895.pdf#page=6
  const links=(name,subject,verb,target)=>['在“'+name+'”中先选一条教材关系，再调换箭头方向、改动连接词。核对谁在行动、作用于谁。只比较所选的一条，不能推出两方之间的全部关系。',[C('材料',subject.map((e,i)=>e+' · '+target[i])),C('方向',['左到右','右到左']),C('关系',verb,1)],([i,j,k])=>{
    const fit=i===k&&!j;
    return [head(name)+tap(1,1-j,arrow(j?255:105,103,j?105:255,103,fit?teal:orange,4)+tag(180,73,verb[k],166,fit?mint:peach))+
      tag(55,104,subject[i],100,sky)+tag(305,104,target[i],100,wash)+
      words(180,144,fit?'符合本条记录':'对照原条，再看方向和用词',322,fit?forest:earth)+choose(verb,k,2),
      '拟读为“'+(j?target[i]:subject[i])+' → '+verb[k]+' → '+(j?subject[i]:target[i])+'”。'+(fit?'三项相符。':'本条是“'+subject[i]+' → '+verb[i]+' → '+target[i]+'”。')];
  }];
  const authority=(name,office,task,second)=>['查一张虚构职责清单。清单要求'+office+'在条件齐备时办理“'+task+'”，未列“'+second+'”。切换办理事项、行为和依据，看看仅凭本图能认定到哪一步。',[C('事项',[task,second]),C('行为',['未办理','已办理']),C('依据',['有材料','未能查到'],1)],([i,j,k])=>{
    const verdict=k?'先补证据':i?j?'超出本清单':'不能要求办理':j?'完成清单要求':'需追问未办原因';
    return [head(name+(j?' · 已办':' · 未办'))+house(61,107,1.72,teal)+words(61,135,office,108)+arrow(112,93,148,93,slate)+
      repeat(2,q=>tap(0,q,tag(241,71+49*q,[task,second][q]+' · '+(k?'待查':q?'未列':'列入'),176,q===i?mint:fog)))+
      tag(180,174,verdict,274,k?ivory:!i&&j?mint:peach),
      office+' · '+[task,second][i]+(j?'已办理。':'没有办理。')+verdict+'。'+(k?'找不到资料不能直接认定没有权限。':'还应核查其他适用依据和真实流程。')];
  }];
  const constitution=(name,base,left,right)=>['展开“'+base+'”的两个示例分支。点选要查的具体事项，再切换来源，区分根本依据、具体规范和个人转述。图示为学习索引。',[C('参照事项',[left,right]),C('资料',[base,'对应具体规范','个人转述'],1)],([i,j])=>[
    head(name)+repeat(2,k=>line(180,77,93+174*k,118,k===i?teal:fog,k===i?5:2))+
    tap(1,0,tag(180,63,base,173,j?paper:mint))+
    repeat(2,k=>tap(0,k,tag(93+174*k,121,[left,right][k],148,k===i?sky:fog)))+
    choose(['根本依据','具体规范','个人转述'],j,1),
    '核对“'+[left,right][i]+'”。'+['根本依据看'+base+'，具体适用还要看相关条文。','对照对应的具体规范，还要看它与根本依据的关系。','个人转述不能代替规范原文。'][j]]];
  const citizen=(name)=>['切换课堂人物的国籍记录，再改变地点、年龄和活动。看哪条信息能确定是否属于中国公民。图中人物均为虚构，不录入身份资料。',[C('国籍',['中国国籍','非中国国籍','未给出'],2),C('生活场景',['国内学校','境外旅行']),C('年龄',['儿童','成年人'])],([a,b,c])=>[
    head(name)+avatar(64,106,blue,0,c?1.77:1.1)+repeat(3,i=>tap(i,[((a+1)%3),1-b,1-c][i],tag(228,62+42*i,[['中国国籍','非中国国籍','国籍待查'][a],b?'境外旅行':'国内学校',c?'成年人':'儿童'][i],195,i?sky:mint)))+
    words(180,187,['中国公民','不属于中国公民','资料不足'][a],230,a===2?earth:forest),
    (c?'成年人':'儿童')+'在'+(b?'境外旅行':'国内学校')+'。'+['有中国国籍，对应中国公民身份。','明确没有中国国籍。','未提供国籍，不能从年龄和地点推断。'][a]]];
  const dimension=(name,c1,c2,opts1,opts2,meaning)=>['同时用两个互不替代的维度定位。点击四格中的任一行或列，比较只改变一个条件时哪些标签仍然成立。例子均为课堂假设。',[C(c1,opts1),C(c2,opts2,1)],([i,j])=>[
    head(name)+repeat(2,k=>tap(0,k,tag(61,103+52*k,opts1[k],104,i===k?mint:fog))+tap(1,k,tag(176+115*k,57,opts2[k],103,j===k?sky:fog)))+
    repeat(4,k=>{const a=k>>1,b=k%2;return tap(a===i?1:0,a===i?b:a,tag(176+115*b,103+52*a,meaning[k],109,a===i&&b===j?ocean:paper,a===i&&b===j?paper:ink))}),
    c1+'是“'+opts1[i]+'”，'+c2+'是“'+opts2[j]+'”，在本图相交于“'+meaning[2*i+j]+'”。'+(i===j?'试着单独切换一项。':'只凭其中一项仍有两个候选。')]];
  const phrase=(name,scope,original,condition,extra)=>['处理教材转述卡。分别移去范围词和条件，再切到另一版结论，对照原句能不能支持加强后的说法。',[C('范围词',['保留','删去']),C('条件',['保留','删去']),C('改写',['原有语气','绝对化'])],([i,j,k])=>{
    const claim=(j?'':condition+'，')+(i?'':scope)+original;
    return [head(name)+tap(0,1-i,tag(75,64,scope,124,i?fog:mint))+tap(1,1-j,tag(238,64,condition,185,j?fog:mint))+
      arrow(180,84,180,102)+tap(2,1-k,tag(180,123,k?extra:claim,317,k||i||j?peach:sky))+
      words(180,174,!i&&!j&&!k?'保留原有范围':'与原句范围不同',262,k||i||j?rose:forest),
      '原来是“'+condition+'，'+scope+original+'”。'+(k?'“'+extra+'”强化了语气。':i||j?'删去后缺少'+[i?'范围词':'',j?'条件':''].filter(Boolean).join('和')+'。':'所列限定均保留。')];
  }];
  const legend=()=>['切换地形图、海深图和分区示意图，点色块定位。相同色块在不同图例中含义会变，不能从颜色推断人物特点。数值为示例分级。',[C('图例',['陆地高度','海洋深度','地区编号']),C('色块',['左','中','右'],1)],([a,b])=>{
    const names=[['不足200米','200至500米','超过500米'],['不足100米','100至300米','超过300米'],['甲区','乙区','丙区']][a],pal=[[mint,sand,clay],[sky,sea,blue],[peach,lime,sea]][a];
    return [head(['陆高示意','海深示意','分区示意'][a])+repeat(3,i=>tap(1,i,path('M'+(21+105*i)+' 45l103 0l9 51l-19 25l-95 0Z',pal[i],b===i?ink:paper,b===i?3:1)+
      tag(73+106*i,154,names[i],101,b===i?ocean:paper,b===i?paper:ink)))+pin(71+105*b,88,rose),
      '第 '+(b+1)+' 块表示'+['陆地高度','海洋深度','地区'][a]+'“'+names[b]+'”。只按当前图例解读。'];
  }];
  register([
    ["rights-procedure-evidence","区分正当诉求、证据和申诉渠道","遇有权益争议时，可以把事实与主张说清楚，留存有效材料，并使用对应的沟通或申诉渠道。",'records','反映问题',['诉求','依据','渠道'],'请求更正记录','原始交接单','受理窗口'],
    ["constitution-level-and-specific-laws","区分宪法规定的根本事项与普通法律的具体规定","宪法规定国家的根本制度、根本任务、公民基本权利义务等事项，具有最高法律效力。具体领域的法律依据宪法制定。",'constitution','根本事项','宪法','国家基本制度','具体行为规范'],
    ["citizen-status-and-rights-duties","区分公民身份、生活角色和依法承担的义务","一个人在家庭、学校和商店中的角色可以改变，公民身份有法律依据。行使公民权利时也须履行相应义务并尊重他人。",'branches','判断依据',['身份','生活角色','义务'],[['中国国籍',1],['学生',2],['依法纳税',3]]],
    ["constitution-as-legal-benchmark","用宪法的效力区分立法依据和具体规则","宪法规定国家根本制度与基本权利，其他法律法规须符合宪法。核查文件要辨清制定依据、文件层级与解决的具体问题。",'constitution','立法依据','宪法','民事生活','教育事务'],
    ["right-duty-and-legal-basis","用法律依据区分权利、法定义务与自愿帮助","可以同时享有权利和承担义务。识别某一行为的性质要看法律规定与具体情境，不能把受援者的感谢误当成强制条件。",'branches','依据与性质',['权利','义务','自愿帮助'],[['参与文化活动',1],['依法纳税',2],['主动指路',3]]],
    ["identify-state-organs-by-the-public-authority-they-exercise","按法定职权辨认国家机关","为公众服务的单位有许多种。判断是不是国家机关，要结合宪法和法律规定的身份与职权，不能仅凭机构名称、建筑外观或服务人数。",'mapVisit','参观路线',['区法院','图书馆','医院'],['了解审判工作','借阅图书','了解诊疗服务']],
    ["distinguish-legal-consultation-mediation-and-trial","按所需帮助区分法律咨询、调解与法院审判","想了解法律含义、希望第三方帮助自愿协商、依法请求法院裁判，是不同的需求。根据服务机构及其法定职能作出匹配。",'mapVisit','需要与服务',['咨询点','调解室','法院'],['了解法律含义','自愿调解','寻求裁判']],
    ["identify-peoples-congress-powers-in-records","用会议事项辨认人民代表大会行使的职权","听取和审议工作报告、依法选举国家机关人员、审查和批准预算，涉及不同的职权。判断时同时看机关、动作和事项。",'branches','显示职权',['监督','任免','决定'],[['审议工作报告',1],['依法选举',2],['批准预算',3]]],
    ["distinguish-law-adoption-and-promulgation","按会议公报和主席令区分法律通过与公布","读法律制定纪事时，分别记录有权机关审议通过的时间和国家主席根据决定公布法律的记录，两者共同说明法定过程。",'archive','通过与公布','会议公报','依法通过','主席令','公布法律','实施全部效果'],
    ["cmc-state-role-and-accountability","依据宪法区分中央军委的职权和中央军委主席的负责关系","宪法第九十三条规定中央军事委员会领导全国武装力量，第九十四条规定中央军事委员会主席对全国人民代表大会和全国人民代表大会常务委员会负责。标注关系时要区分主语和对象。",'links','宪法第九十三和九十四条',['中央军委','军委主席'],['领导','向其负责'],['全国武装力量','全国人大及其常委会']],
    ["trace-supervision-referral-before-judgment","区分监察调查、移送审查起诉与法院判决","监察机关依法调查职务违法和职务犯罪。移送检察机关审查起诉是程序中的一个环节，是否定罪应以相应法院裁判为据。",'branches','程序职责',['监察机关','检察机关','法院'],[['监察调查',1],['审查起诉',2],['依法裁判',3]]],
    ["distinguish-civic-self-report-from-demonstrated-understanding","区分宪法意识问卷中的自评和实际理解表现","自评回答的是受访者怎样看自己，情境题能检测他能否作出相应判断。有效答卷、漏答和答错应分别记录。",'archive','自评与理解','问卷自评','主观判断','情境作答','本次表现','全面掌握'],
    ["identify-a-basic-right-by-the-barrier-described","按事情中的具体困难辨认基本权利","材料写的是谁有机会应聘。休息时间和是否获得生活保障是另外两类事实。 甲得到面向老年人的生活支持，乙的困难是工作与休息安排。",'branches','生活事项',['劳动','休息','物质帮助'],[['应聘机会',1],['工时休假',2],['年老生活保障',3]]],
    ["distinguish-central-and-local-scope-of-state-agencies","按职权范围区分中央和地方国家机关","县人民政府是地方国家机关。判断这份安排适用哪里，应先看它的辖区和通知内容。 国务院是中央国家机关，省人民政府是地方国家机关。机关类别不能代替对职权地域范围的判断。",'table','机关层级',['国务院','省政府'],['层级','管辖范围'],[['中央','全国'],['地方','本省']],0,0,'固定一个栏目再换一行。'],
    ["compare-failing-a-statutory-duty-with-exceeding-an-authority","对照职责卡辨认不履职和越权","材料符合条件而无故不受理，是该做的事没有做。 同一次办事有两步，须分别核实依据。已有登记权不能推出另有设定收费的权限。",'authority','权限边界','示例窗口','材料登记','新设收费项目'],
    ["distinguish-adoption-signature-and-dated-participation-in-a-childrens-treaty","在儿童权利公约时间线上辨认不同事件","联合国大会通过公约和一个国家签署公约是两个事件，时间线上分别列出。 某年缔约国数具有明确的时点和含义，不能换作今天的数字或另一事件的投票数。",'chronicle','儿童权利公约','1989年','联合国大会通过','1990年','中国签署','当前缔约国数'],
    ["separate-a-persons-right-from-their-role-in-a-shared-action","分清自己的权利和共同活动中要履行的义务","一个人既享有权利，也在不同生活场合承担义务。借物、共同出行和学习情境应分别核对动作、对象和应遵守的规则。",'table','共同活动',['享有','履行'],['事项','具体表现'],[['参与机会','使用材料'],['约定责任','用后归位']],0,0,'固定一个栏目再换一行。'],
    ["compare-a-service-window-task-with-the-written-scope-of-the-request","用窗口办事项说明行政机关做了什么","窗口图、办事指南、受理单和办结结果说明各不相同。能办理某事项与某次申请已经获办结需要分别取证。",'records','窗口材料',['主体','办理事项','证据'],'行政机关','受理申请','受理记录'],
    ["use-the-constitution-tree-diagram-without-inferring-a-rank-between-branches","读懂宪法树图所表达的依据关系","树干和果实之间的比喻表达根本法与其他法律的联系。图上的高度、颜色和果实位置只用于示意，不能直接给各部法律排序。",'constitution','宪法树','宪法','受教育权相关规范','劳动权相关规范'],
    ["distinguish-coordinating-child-protection-from-carrying-out-a-departmental-task","区分未成年人保护工作中的协调和具体履职","相关链接摘出未成年人保护工作的协调、指导、督促职责以及有关部门各自履职的要求。 从一张事务记录中区分组织协调与具体经办，避免把协调机构写成所有事项的直接承办者。",'table','协调与经办',['协调方','相关部门'],['任务','材料'],[['统筹督促','协调记录'],['分工办理','服务记录']],0,0,'固定一个栏目再换一行。'],
    ["trace-how-explaining-schooling-rights-and-removing-a-concrete-barrier-support-return","从复学记录分清说明权利、解除困难与实际结果","阅读角依次交代家庭困难、教师校长说明受教育权、乡镇提供帮扶及当事人重返校园。 从复学叙事中梳理失学障碍、帮助行动与能够证明已经复学的事实。",'relay','复学记录','说明受教育权','查明困难','提供支持','实际复学'],
    ["distinguish-peoples-congress-plenary-and-standing-committee-documents","用会议名称和工作报告区分人大及其常委会","第69页写明全国人大常委会的常设机关地位和报告工作关系，并配全国人大会议审议常委会工作报告的图。",'links','全国人大与常委会',['全国人大常委会','全国人大'],['向其报告工作','审议其工作报告'],['全国人大','全国人大常委会']],
    ["match-civic-service-requests-to-official-mandate-descriptions","用分工说明把办事需求与政府部门职权配对","第77页列举办理号牌、申请专利、办理食品经营许可，并提示政府各部门按职权服务。题组使用虚构的职责目录比较办事需求。",'mapVisit','示例职责清单',['车管窗口','专利窗口','许可窗口'],['车辆登记','申请专利','办食品经营许可']],
    ["verify-administrative-power-list-and-case-action-records","分开检验行政职权依据和具体办理证据","第81页将权力清单、执法事例和部门联动信息并列，强调依法行政。题组在课堂例案中区分权限、流程和已经办理的证据。",'authority','依据与办理','登记窗口','登记','另行设定条件'],
    ["trace-public-service-request-reply-and-result-in-interaction-records","用政民互动材料追踪受理、反馈和办理结果","第82页“启思导行”要求阅读政民互动资料、分析政府履责并撰写短文。题组用合成记录练习区分接件、回复和结果。",'relay','政民互动','收到意见','正式受理','回复内容','核实结果'],
    ["classify-proceedings-by-parties-and-requests-in-classroom-cases","依据案件主体和诉求区分刑事、行政与民事诉讼","第95页“探究与分享”列举公诉、请求撤销行政处罚、个人与经营者之间的争议三类材料。题组只识别题设诉讼类型。",'branches','诉讼材料',['刑事','行政','民事'],[['提起公诉',1],['诉请撤销处罚',2],['买卖纠纷',3]]],
    ["read-procuratorial-independence-and-lawful-oversight-relations","在关系图中区分检察权独立、人大监督和上级领导","第98页列举检察机关依法独立行使检察权、人大监督和检察系统内部领导，并安排判断相应的课堂观点。",'links','检察工作',['上级检察院','国家权力机关'],['领导工作','依法监督'],['下级检察院','检察机关']],
    ["pep-eight-upper-overview","把维护国家利益、保障安全和个人责任连成主题图","参加教育活动是具体行动，其余是对主题意义或范围的说明。",'stages','主题联系',['共同利益','安全保障','个人承担责任']],
    ["document-and-diplomacy","从外交文书与照片辨认国家交往的记录","本页用建交文字和国书图片介绍新中国初期的外交。",'archive','国家交往','正式文书','文件内容','现场照片','活动场景','全部会议细节'],
    ["nationality-inference","检查关于公民身份的判断有没有遗漏关键条件","阅读有关公民身份的说法时，先圈出句子真正提供的条件。只说年龄、旅行地点或使用的语言，通常不足以判断一个人的国籍。",'citizen','公民条件'],
    ["limit-and-protect","从权力边界解释保障权利的作用","读治国安邦的总章程时，把机关能做什么与公民的权利怎样受保障连起来。",'authority','权力与保障','受理窗口','接收材料','额外收取费用'],
    ["power-procedure-route","把权限、程序和监督分列到办事流程","看公共事务办理示意图时，先问谁可以办理，再看按什么程序办理，最后查怎样接受监督。",'records','办事流程',['权限','程序','监督'],'查职责范围','查办理步骤','查监督渠道'],
    ["constitution-creative-source","辨认宪法宣传歌谣和条文原句","学习心得可以用歌谣表达，引用条文则需核实原句。两类表达应让读者容易区分。",'archive','原句出处','宪法正文','条文原句','宣传歌谣','学习改编','二者逐字相同'],
    ["education-and-culture","从同一人的不同活动辨认教育与文化权利","人物叙述中，接受学校教育与开展文学艺术创作是不同活动。应根据具体情节判断所体现的权利。",'table','同一个人',['在学校','在创作'],['活动','权利'],[['接受教育','受教育权'],['文学创作','文化权利']],0,0,'固定一个栏目再换一行。'],
    ["rights-to-obligations","从教材换栏辨认权利保障与义务要求","同一页先谈权利保障，再转到基本义务。阅读时通过小标题识别问题的变化。",'branches','保障与要求',['权利保障','义务要求'],[['依法保障',1],['应当遵守',2],['不得侵害',2]]],
    ["tax-duty-receipt","从凭证中辨认依法纳税与自愿捐助","把凭证上的项目、缴款主体和发生原因连起来读，区分依法缴税与公益捐助。",'archive','凭证类别','纳税凭证','依法纳税','捐赠记录','本次捐助','全部收入'],
    ["rights-duty-link","在共享服务情境中解释权利与义务相互联系","以共用阅览室为例，比较每个人使用资源的需要和共同遵守约定的作用。课堂约定用来作类比。",'together','共享服务','享有借阅便利','遵守借阅要求','维护共同使用'],
    ["mutual-support-example","用反例辨析权利义务可以分离的说法","讨论权利和义务的关系时，核对只强调一方的说法遗漏了什么。",'table','权利与义务',['劳动者','学生'],['享有','履行'],[['获得报酬','完成任务'],['接受教育','完成学习']],0,0,'固定一个栏目再换一行。'],
    ["labor-roles","在劳动关系材料中辨认享有权利和承担义务的同一主体","劳动者可以取得劳动报酬，也要完成约定的劳动任务。读材料时分别标出主体和行为。",'records','劳动关系',['主体','享有','履行'],'劳动者','获取劳动报酬','完成约定任务'],
    ["mediation-consent","辨别调解中第三方的作用和当事人的意愿","解读调解案例，标出谁在帮助双方沟通、谁决定是否接受解决方案。",'talk','自愿调解','双方还有不同想法','愿意一起商量吗','调解人协助沟通'],
    ["duty-source","用依据区分法定义务和自发善举","履行法定义务的依据是宪法和法律。对照材料时要查明要求的来源和适用对象。",'table','法定义务与善举',['纳税','指路'],['根据','性质'],[['法律规定','法定义务'],['主动帮忙','自愿善举']],0,0,'固定一个栏目再换一行。'],
    ["authority-vs-system","区分国家权力机关和组织国家权力的制度","人民代表大会是国家权力机关，人民代表大会制度是我国的根本政治制度。读题时核对问的是机关还是制度。",'table','机关与制度',['机关','制度'],['名称','地位'],[['人民代表大会','国家权力机关'],['人民代表大会制度','根本政治制度']],0,0,'固定一个栏目再换一行。'],
    ["congress-record-label","给人大履职简报标明议程、职权和出处","分组收集资料时，要核对会议主体、议程动词和原文出处，再判断对应职权。",'records','人大履职',['议程','职权','来源'],'审议工作报告','监督','会议公报'],
    ["public-claims-source","把国家机构材料中的背景说明和职权依据分开","同一篇资料可能既说明社会背景，也说明机构的法定职责。摘录时应注明每一部分能回答的问题。",'archive','机构资料','背景说明','活动缘起','宪法条文','职权依据','未记录流程'],
    ["supervision-levels","从层级和并列对象读监察机关的负责关系","国家监察委员会与地方各级监察委员会的负责对象有区别。读表时把中央和地方分行。",'table','监察负责关系',['国家监委','地方监委'],['对象一','对象二'],[['全国人大','全国人大常委会'],['产生它的权力机关','上一级监委']],0,0,'固定一个栏目再换一行。'],
    ["court-report-distinction","区分法院报告工作与依法独立审判","法院工作报告反映整体工作，具体案件的裁判要根据事实与法律依法作出。",'archive','法院工作','工作报告','整体工作','裁判文书','本案裁判','报告代替裁判'],
    ["inheritance-reading-qualifier","读继承材料时保留一般原则与适用条件","教材中的说明常把一般情形与带条件的情形分开叙述。转述时要保留一般、可以等词，避免将有条件的表述改成必然结论。",'phrase','继承材料','一般','应当均等','同一顺序继承人','任何情况都一定均等'],
    ["global-classroom-member-actions","分开记录中国在联合国的成员身份和参与事例","读中国与联合国的资料，既有长期的成员身份，也有在特定时间参加某项活动的记录。展览里的两栏需要不同证据。",'archive','联合国资料','成员记录','成员身份','活动记录','具体参与','每项议题都参与'],
    ["five-four-six-lower-reciprocal-actions","分开写享有的权利和应尽的义务","受教育和爱护公物都出现在校园生活中，二者说明的角度不同。",'table','生活权利义务',['学校','劳动'],['权利','义务'],[['接受教育','完成学习'],['获得报酬','完成任务']],0,0,'固定一个栏目再换一行。'],
    ["five-four-six-lower-law-purpose","由材料关键词分辨两类法律的任务","阅读角分别介绍涉及犯罪与刑罚的内容以及行政机关履行职责的要求。",'branches','法律任务',['犯罪与刑罚','行政履职'],[['刑罚规定',1],['机关权限',2],['犯罪认定',1]]],
    ["five-four-six-lower-core-hierarchy","从关系图读出宪法的根本地位","观察宪法和其他法律的关系图时，应该对照文字理解图中的位置。",'constitution','宪法地位','宪法','劳动相关法律','教育相关法律'],
    ["five-four-six-lower-pair-cases","对照权利与义务给事例找出处","对照材料中的宪法规定和生活事例，注意主体、行为和所涉事项。",'archive','事例出处','权利条文','享有什么','义务条文','应当履行什么','其他未列事项'],
    ["five-four-six-lower-role-match","区分随场合变化的角色与公民身份","活动园列举孩子、学生和顾客三种生活角色，转到机场对身份的辨认。",'citizen','角色与身份'],
    ["five-four-six-lower-test-claim","用反例检验判断公民身份的附加条件","说法辨析涉及年龄、居住地和国籍，需要找出哪些是额外添加的条件。",'citizen','额外条件'],
    ["five-four-six-lower-basic-right","从受影响的生活事项辨认基本权利","活动园把求职等情境放在一起，引导辨认受到影响的具体事项。",'table','生活困难',['求职','上学'],['受影响事项','对应权利'],[['就业机会','劳动权'],['入学机会','受教育权']],0,0,'固定一个栏目再换一行。'],
    ["five-four-six-lower-album-angle","用权利与义务两种视角讲同一件事","相册里的求学、工作等经历提示同一件事可以从不同角度讲述。",'table','两种视角',['劳动','教育'],['权利','义务'],[['获得报酬','完成任务'],['接受教育','完成学习']],0,0,'固定一个栏目再换一行。'],
    ["five-four-six-lower-territory-scale","从职权行使的范围辨认机关层级","教材从全国和所在区域两个范围解释中央国家机关与地方国家机关。教材用全国与所在区域区分机关层级。查阅宪法中的国家机构部分，可以核对机关名称和职权范围，不能只看办公地点。",'table','职权范围',['中央','地方'],['实例','地域'],[['国务院','全国'],['县政府','本县']],0,0,'固定一个栏目再换一行。'],
    ["five-four-six-lower-law-shelf","按要解决的问题查找专门法律","多部保护未成年人的法律并列出现，遇到不同阅读任务要先选取相关材料。",'branches','专门法律',['义务教育法','未成年人保护法'],[['义务教育入学',1],['网络保护',2],['家庭保护',2]]],
    ["five-four-six-lower-protect-guide","区分保障权利和规范行为的说法","单元导读同时提到权利的保障和行为的准则，阅读时可以分成两栏。",'branches','条文任务',['保障权利','规范行为'],[['保障参与',1],['要求守序',2],['不得侵害',2]]],
    ["five-four-six-lower-learning-evidence","以观点与事例的联系展示宪法学习收获","实践活动让学生回顾宣传与学习经历，情境思考还要求结合事例说明宪法地位。",'records','学习收获',['观点','例证','说明'],'宪法保障权利','受教育权','对照条文'],
    ["connect-a-constitution-day-activity-to-its-content","用活动内容说明宪法日学到了什么","活动地点能说明在哪里学习。要解释宪法的地位，需要找到对国家根本法的说明，再用自己的话转述。",'records','宪法日',['活动','内容','所得'],'阅读条文','公民基本权利','能找出相应条文'],
    ["distinguish-citizenship-from-school-roles","分清公民身份和校内角色的判断依据","判断一个人是否是中华人民共和国公民，依据是是否具有中华人民共和国国籍。就读学校、居住地点或担任的职务不能代替国籍信息。",'citizen','校内角色'],
    ["match-country-name-and-map-record","给地图配上正确的国名和活动日期","给中国地图制作说明卡，应区分国家全称、首都名称和具体纪念日。",'records','地图说明',['国名','首都','国庆日'],'中华人民共和国','北京','10月1日'],
    ["tell-party-national-and-young-pioneer-flags-apart","从标志和组织名称分清三面旗帜","党旗和队旗代表不同组织，国旗代表国家。先找旗上的图形，再把它和名称相配。",'branches','旗帜标志',['国旗','党旗','队旗'],[['五颗星',1],['镰刀锤头',2],['星与火炬',3]]],
    ["separate-a-country-name-from-its-system","区分国名和国家制度的说法","中华人民共和国是我国的全称。社会主义国家说明国家性质，两种说法回答的问题不同。",'table','名称与性质',['叫什么','什么性质'],['提问','答案'],[['国家全称','中华人民共和国'],['国家性质','社会主义国家']],0,0,'固定一个栏目再换一行。'],
    ["choose-rule-for-specific-right","按生活争议的对象找到相应法律和服务途径","不同法律调整不同类型的生活关系。交易凭据、商品说明和到货情况可以共同说明一次消费争议。",'records','生活争议',['事项','查阅','服务'],'买卖纠纷','相关民事法律','咨询服务'],
    ["separate-party-founding-from-earlier-organizations","用会议日期和任务区分建党与早期组织","思想传播、早期组织活动和政党成立是有关联的不同事件。1921年中共一大与1949年中华人民共和国成立应分别说明。",'chronicle','组织与成立','早期','开展组织活动','1921年','中共一大','全部后续历程'],
    ["separate-guiding-institution-and-specific-plan","从文件用语区分意识形态指导制度与具体计划","不同层次的文件回答不同问题。指导制度关乎长期遵循的原则，共同理想关乎长远追求，岗位与时间表安排具体行动。",'branches','文件内容',['制度','具体计划'],[['指导地位',1],['本次安排',2],['年度项目',2]]],
    ["place-new-era-documents-in-chronology","用文件年份解释新时代及指导思想的记载","党的十八大以来的新时代、2017年党的十九大和2018年宪法修改各有时间和文献依据。索引同一思想时应保留不同文件属性。",'chronicle','不同文件','2017年','党的十九大','2018年','宪法修改','后续实施成果'],
    ["modernization-claim-needs-more-than-an-output-count","按不同维度核查中国式现代化的案例说明","人口规模、共享发展成果、生态和社会服务等属于不同考察维度。判断受益范围要查实际覆盖情况，不能只看设备总数量。",'table','现代化案例',['发展成效','生态保护'],['关注','依据'],[['生活变化','服务记录'],['资源消耗','用量记录']],0,0,'固定一个栏目再换一行。'],
    ["one-country-two-systems-scope","从基本法材料区分国家事务和特别行政区自治事项","依据基本法条文，分别确定涉及何种事务、应由什么主体管理。区分中央负责事项和依法高度自治的权限。",'table','香港基本法',['中央人民政府','特别行政区'],['事项','依据'],[['有关外交事务','基本法'],['依法自治事务','基本法']],0,0,'固定一个栏目再换一行。'],
    ["ethnic-regional-autonomy-institutions","依据区域和机关区分民族区域自治与基层自治","民族自治地方的人民代表大会和人民政府是自治机关，依法行使自治权。村民委员会是基层群众性自治组织，两者的层级和职能不同。",'table','自治层级',['民族自治地方','村庄'],['组织','类型'],[['人大及政府','自治机关'],['村委会','基层群众自治']],0,0,'固定一个栏目再换一行。'],
    ["agency-mandate-and-check","按职责和授权判断机关行为与监督","先查机关的法定职责，再区分执行、监督与审判等职能。机关可依法履职，行使职权也受程序约束。",'authority','授权与监督','指定部门','登记材料','另设新收费'],
    ["reform-and-legal-basis","依据试点授权和后续立法解释法治对改革的保障","试点要核查授权的地区、事项和期限，推广经验时查相应立法程序。法治可划清试行范围并巩固成熟经验。",'relay','试点与立法','授权决定','依法试行','评估情况','后续立法'],
    ["founding-ideas-and-later-examples","用年代与史料区分建党事件、建党精神和后来实例","把创党时期的事件、对建党精神内涵的概括和后来不同时期的实践分别标注，再据日期和行动说明彼此联系。",'branches','事件与精神',['事件','概括','实践'],[['中共一大',1],['精神内涵',2],['后来行动',3]]],
    ["new-era-goals-and-results","区分新时代指导思想、已完成任务和分步目标","识读资料时分别核查理论文件、完成情况和带有日期的未来目标。不同类型的判断需要不同证据。",'branches','理论与任务',['指导思想','已完成','分步目标'],[['理论文件',1],['完成记录',2],['未来期限',3]]],
    ["modernization-layout-and-milestones","区分建设领域、战略安排和现代化阶段目标","把文字中的建设领域、实施安排、目标年份分别分类。结合中国式现代化的多方面特征，用相应指标解释具体实例。",'records','发展安排',['领域','步骤','目标时间'],'对照建设领域','核对实施阶段','查目标年份'],
    ["connect-national-day-with-its-commemoration","知道国庆日纪念什么","1949年10月1日，中华人民共和国成立。日历上的十月一日是国庆日，人们以多种方式庆祝。",'chronicle','国庆纪念','1949年10月1日','新中国成立','此后每年10月1日','国庆纪念','具体活动内容'],
    ["distinguish-restored-un-representation-from-new-membership","用联合国大会记录说明中国代表权的恢复","1971 年联合国大会通过第 2758 号决议，恢复中华人民共和国在联合国的合法权利。理解“恢复”需要查清原有席位和谁代表中国。",'archive','联合国席位','1971年资料','会议时间','2758号决议','恢复合法权利','首次加入'],
    ["match-the-hong-kong-and-macao-handover-records","用交接记录分清香港和澳门回归的时间","1997 年 7 月 1 日中国对香港恢复行使主权，1999 年 12 月 20 日中国对澳门恢复行使主权。按地区逐条核对，可以避免把两次交接写成同一件事。",'chronicle','回归记录','1997年7月1日','香港回归','1999年12月20日','澳门回归','具体生活变化'],
    ["distinguish-a-republican-institution-from-a-change-in-custom","用制度材料和生活材料解释辛亥革命带来的变化","清帝退位、中华民国临时政府成立，是制度变化的记录。握手礼等材料反映生活观念的变化。两类材料可以共同讲述历史，但证据指向各有不同。",'archive','辛亥革命','制度资料','政体变化','生活史料','日常变化','所有人同时改变'],
    ["classify-international-organizations-by-geography-and-purpose","沿地域范围和职能范围给国际组织分类","地域范围回答成员来自哪里，职能范围回答负责多少类事务。这两个维度独立。某一地区的组织可以协调多种事务，面向世界的组织也可以只负责一种事务。",'dimension','国际组织','地域','职能',['世界','区域'],['单领域','多领域'],['全球专项','全球综合','区域专项','区域综合']],
    ["law-protects-others-in-shared-spaces","从共同生活中的利益解释法律规则的作用","同一场所往往有多种正当需要。理解规则的作用时，要说明它允许怎样使用、保护了谁，以及落实后使用者的处境如何变化。",'queue','共同利益','服务处',5],
    ["identify-public-missions-from-evidence","依据公开记录区分人民军队承担的不同公共任务","公开材料中的人员、服务对象和实际行动共同说明任务性质。仅凭制服、合影或单位名称不能确定参与了哪项工作。",'table','军队公共任务',['抢险救援','维和'],['记录','作用'],[['灾区救援','帮助群众'],['维和行动','维护和平']],0,0,'固定一个栏目再换一行。'],
    ["classify-ownership-by-assets","用出资和产权资料分辨经济成分","所有制判断关注生产资料归属。核对产权、出资和控制资料，可以把所有制与企业规模、人员数量及服务对象分开。",'archive','企业性质','产权记录','生产资料归属','出资资料','出资情况','从人数定性质'],
    ["identify-income-by-its-basis","根据制度条件和取得依据区分按劳分配与按资本分配","在公有制经济中按劳动者提供劳动的数量和质量分配，是按劳分配。股息取决于资本份额。判断收入性质须说明具体条件与来源。",'table','分配依据',['公有制按劳','按资本'],['条件','依据'],[['公有制经济','劳动数量质量'],['股权收益','资本份额']],0,0,'固定一个栏目再换一行。'],
    ["distinguish-price-signals-and-public-coordination","在市场事件中分辨价格信号与政府的公共协调","价格变化影响经营者的进货与销售决定，公共部门可以履行道路保障等职责。比较行动主体和作用方式，就能解释它们如何共同影响供应。",'table','市场与协调',['市场','政府'],['记录','说明'],[['价格变化','供求信号'],['公共安排','公共协调']],0,0,'固定一个栏目再换一行。'],
    ["distinguish-political-coordination-and-legal-execution","依据办理记录区分政治领导、部门履职和公众反馈","一项共同事务可以包含党委统筹、有关部门依法履职和群众反馈。分别查找由谁以何种身份采取何种行动，以及落实结果。",'branches','行动主体',['党的领导','部门履职','公众反馈'],[['把握方向',1],['依法办理',2],['提出意见',3]]],
    ["trace-selection-composition-and-supervision-in-a-state-institution-diagram","沿关系图辨认组成、产生和监督","人大代表组成人民代表大会；审判不是这条连线表达的关系。 同级人民代表大会产生并监督本级政府。颠倒箭头会把两者的关系写反。",'links','人大关系',['人大代表','同级人大'],['组成','产生'],['人民代表大会','本级政府']],
    ["identify-the-basis-of-a-school-rule-and-a-legal-obligation","辨认校内纪律与法律规定各自从哪里查","学校纪律可查校内规则，法律判断需核查国家制定的相关规范。一次行为可能涉及多类要求，要分别说明来源和处理范围。",'archive','规范来源','学校守则','校内要求','法律条文','法定要求','个人全部表现'],
    ["read-presidential-election-flow-with-nomination-and-election-distinct","读选举程序图区分提名、正式候选人与选举","第74页“相关链接”以流程图显示国家主席、副主席的选举程序。题组读流程节点、参与主体与各阶段文件。",'stages','选举材料',['依法提名','确定正式候选人','依法选举']],
    ["distinguish-receiving-envoys-and-decision-based-treaty-acts","按外事记录辨别接见使节与依据决定批准协定","第76页列举国家主席的外事权和授予荣誉权。题组专练国事活动记录与以全国人大常委会决定为依据的条约活动。",'archive','外事活动','接见记录','接受使节','相关决定','批准协定依据','全部履职事项'],
    ["identify-supervision-objects-from-exercise-of-public-power","从是否行使公权力辨认监察对象","第90页“探究与分享”列举政府、司法和基层群众性自治组织中承担相关公务与管理职责的人员，要求查阅监察法。",'archive','公权力线索','职责说明','从事公务','工作记录','管理集体资金','仅凭地点判断'],
    ["classify-supervision-inquiry-and-disposition-actions-from-records","用动作记录区分监督、调查与处置","第91页“生活观察”并列督促登记流程、某公职人员接受调查及一项处理记录，要求辨认三类监察职责。",'branches','监察职责',['监督','调查','处置'],[['日常监督',1],['核查线索',2],['依法作出处置',3]]],
    ["separate-legal-department-classification-from-document-form","分开读法律部门和文件形式","法律部门回答一组规定涉及什么关系和事项，文件形式描述载体类型。做学习卡时分别登记，再按课堂材料核查对应关系。",'records','法律学习卡',['规范事项','法律部门','文件形式'],'民事关系','民法','法律'],
    ["record-a-planned-item-and-an-adopted-text-in-different-status-fields","分列立法计划和已经通过的条文","工作计划主要说明安排的事项。课堂要填写已通过文本时，另用对应的正式发布记录核查文名、时间和具体条款。",'archive','制定进度','立法计划','计划项目','通过记录','已通过条文','所有预期效果'],
    ["pep-eight-upper-interests","从生存与发展需要认识国家利益的范围","文化、经济和社会领域都与国家发展相连，多领域概括更完整。",'table','国家利益',['生存','发展'],['所需','例子'],[['安全保障','领土完整'],['发展条件','经济建设']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-sovereignty","辨认国家主权与领土分别回答什么问题","空间范围和独立自主的权力相互关联，概念侧重不同。",'table','主权与领土',['主权','领土'],['问题','关注'],[['自主决定','最高权力'],['哪些空间','地域范围']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-scope","区分根本利益的一致性与眼前安排的冲突","个人安排可能与共同任务暂时冲突，不能据此否定根本利益的一致性。",'oneFactor','眼前与根本',['长远目标','眼前安排','时间'],[['共同利益','不同目标'],['一致','暂有分歧'],['近期','长期']],[0,1,0]],
    ["pep-eight-upper-institutions","用三次历史事件分清制度形成的不同阶段","发端对应南昌起义，后两个节点分别是奠基和定型。",'stages','制度发展',['南昌起义发端','三湾改编奠基','古田会议定型']],
    ["pep-eight-upper-milestones","把国防现代化的阶段目标与已经发生的纪念活动分开","纪念活动不能代替阶段目标完成的证据，也不能扩大目标表述。",'archive','国防材料','纪念记录','活动情况','规划文件','阶段目标','目标已全部完成'],
    ["pep-eight-upper-principle","区分人民军队的领导原则和具体事例","合影证明活动情境，制度性结论还需要明确表述原则的材料。",'archive','原则与事例','制度材料','领导原则','活动合影','具体场景','全部制度依据'],
    ["pep-eight-upper-historical-security","从近代社会遭遇说明国家安定与民众生活的关系","具体遭遇说明生活需要安定条件，不能据此断定所有人经历相同。",'stages','近代生活',['国家动荡','影响日常','需要安定']],
    ["pep-eight-upper-people","区分国家安全的人民立场和生活场景中的表现","多样生活场景使人民立场具体化，单靠图片无法推断全面状况。",'table','安全与生活',['人民立场','生活表现'],['资料','说明'],[['原则表述','为了人民'],['日常事例','关乎生活']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-whole","把总体国家安全观中的多个领域与相互联系结合起来","总体既强调领域广泛，也强调变化和相互联系。",'together','安全领域','一方保护水资源','一方改善环境','维护共同生活'],
    ["constitution-day-evidence","为宪法学习活动选择能说明收获的材料","策划国家宪法日活动时，可以把学习主题、学生做了什么、最后学会了什么分别列出来。活动照片和学习成果回答的问题不同。",'archive','学习材料','签到记录','参加活动','作答记录','本次理解','全部熟练'],
    ["civic-unit-reading-map","按所问的事情把公民与国家的材料分类","阅读这一单元，可以把问题分成身份、权利和义务、国家机构职责三类。分类时看想问什么，同一人物的故事也能提出不同问题。",'branches','问题归类',['公民','国家'],[['身份条件',1],['国家机构',2],['个人义务',1]]],
    ["charter-before-constitution","沿建国年表分辨共同纲领与新中国第一部宪法","把文件、通过会议和时间配对，分清建国初期临时安排与后来正式制定宪法的阶段。",'chronicle','建国初期','1949年','共同纲领','1954年','第一部宪法','后续修订过程'],
    ["constitution-text-history","从宪法序言识别历史成果和发展任务","序言既回顾已经取得的成果，也说明今后的任务。依据时间和动词区分两类信息。",'branches','宪法序言',['历史成就','发展任务'],[['已经取得',1],['继续推进',2],['努力建设',2]]],
    ["constitutional-contents","用宪法目录区分公民权利与国家机构条目","目录能定位相关章节。统计词频之后，还要读条文所指的主体和内容。",'table','目录索引',['第二章','第三章'],['主题','条目举例'],[['权利义务','受教育权'],['国家机构','国务院']],0,0,'固定一个栏目再换一行。'],
    ["rights-guarantee-evidence","区分人权保障写入宪法与日常落实的证据","教材把修宪时间和国家机关的工作并列。记录时要区分规范变化与实践变化。",'archive','保障人权','修宪记录','写入宪法','工作记录','具体落实','全部效果'],
    ["oath-simulation","区分模拟宣誓的课堂角色与法定身份","模拟仪式让同学体会职责与承诺。课堂中扮演角色不能代替依法产生和任职的程序。",'oneFactor','模拟宣誓',['角色','情境','身份'],[['学生','教师'],['课堂模拟','现场参观'],['学生','公职人员']],[0,1,0]],
    ["institution-question-map","把国家制度材料按政治和经济问题归类","阅读第三单元目录，先判断材料讨论怎样参与公共事务，还是讨论生产资料归属与收入分配。",'branches','国家制度',['政治','经济'],[['组织权力',1],['生产资料归属',2],['收入分配',2]]],
    ["political-system-rank","在政治制度图中区分根本政治制度和基本政治制度","整理名称时，先标明人民代表大会制度的地位，再把其他基本政治制度列在相应栏目。",'table','政治制度',['根本','基本'],['实例','关注'],[['人民代表大会制度','组织国家权力'],['民族区域自治制度','民族自治']],0,0,'固定一个栏目再换一行。'],
    ["representative-timeline","用历史阶段区分制度探索和正式确立","把早期代表形式的探索与新中国人民代表大会制度确立的历史节点分别记录。",'chronicle','代表制度','较早时期','探索代表形式','1954年','制度确立','所有地区细节'],
    ["ownership-vs-distribution","区分企业产权、分配依据和就业贡献","企业材料可能同时列出出资者、岗位数和个人收入。分类前先确定问题在问哪个维度。",'branches','企业资料',['产权','分配','就业'],[['出资归属',1],['收益依据',2],['岗位数量',3]]],
    ["institutions-map","从机构关系图读出产生、负责与监督","读国家机构关系图要先确认箭头的含义。产生关系和监督关系有各自的方向。",'links','箭头与职能',['本级人大','同级政府'],['产生并监督','对其负责'],['同级政府','本级人大']],
    ["rule-of-law-reading","从法治建设材料分辨指导思想和具体行动","在全面依法治国主题中，指导思想说明实践遵循的方向，具体举措说明怎样落实。",'table','方向与行动',['指导思想','具体行动'],['查阅','作用'],[['理论文件','明确方向'],['实践材料','说明做法']],0,0,'固定一个栏目再换一行。'],
    ["reform-law-direction","用事件材料说明改革与法治的相互作用","阅读改革案例时，分别标出授权依据、试点措施、实践反馈和后续完善规则的材料。",'relay','改革与法治','明确授权','开展试点','汇集反馈','完善规则'],
    ["local-law-debate","用地方材料回应法治与发展关系的辩题","班级辩论要注明地方文件的适用范围、针对的现实问题及能核实的成效，比较不同观点使用的证据。",'archive','法治与发展','规则文件','制度安排','地方记录','实际变化','全是单一原因'],
    ["unit-history-questions","用问题串区分奋斗历程、精神和组织作用","单元导语可以拆成几类问题。时间线整理历程，人物选择解释精神，分工记录说明组织怎样协调。",'branches','组织作用',['历程','精神','作用'],[['历史阶段',1],['精神内涵',2],['组织带动',3]]],
    ["one-theme-many-stages","从不同历史阶段提取贯穿始终的主题","历史阶段可以各有眼前任务。概括百年奋斗的共同主题，需要核对这个说法能否解释多个时期的努力。",'archive','不同阶段','早期材料','早期目标','后期材料','接续行动','各阶段细节相同'],
    ["shenzhen-open-pilot","把深圳的开放试点和城市变化对应起来","研究深圳的变化，可以将特区设立的历史材料与同一地点不同时期的记录对读，区分政策起点和发展表现。",'chronicle','深圳发展','1980年','设置经济特区','后续','城市变化','唯一原因'],
    ["era-evidence-layers","区分新时代成就中的制度、物质与精神材料","同一主题下的资料能说明不同变化。规则文本可说明制度安排，设施记录反映物质条件，人物自述可呈现精神状态。",'branches','成就资料',['制度','物质','精神'],[['制度完善',1],['设施建成',2],['文化创作',3]]],
    ["stage-and-change","区分主要矛盾的变化和基本国情的判断","主要矛盾的表述发生变化，与社会主义初级阶段的基本国情仍然存在可以同时成立。读材料要分清判断对象。",'table','两类判断',['主要矛盾','基本国情'],['提问','核对'],[['矛盾变化','需要与发展'],['所处阶段','初级阶段']],0,0,'固定一个栏目再换一行。'],
    ["overall-task-and-layout","用问题类型分辨总任务与总体布局","总任务回答要实现什么，总体布局回答哪些领域共同推进。阅读长条目时可以借助关键词找出它所回答的问题。",'table','总任务与布局',['总任务','总体布局'],['问什么','侧重'],[['要实现什么','奋斗目标'],['共同推进什么','建设领域']],0,0,'固定一个栏目再换一行。'],
    ["new-journey-milestone","分开标注新征程的起点和下一阶段任务","单元开篇承接前一个百年奋斗目标的实现，再引出下一阶段的任务。读导语时要把已完成的目标和继续推进的任务分开。",'chronicle','发展阶段','前期','全面建成小康社会','新征程','推进现代化','未来已全部完成'],
    ["connected-markets","从企业往来解释国内循环与国际循环相互促进","以国内大循环为主体并不排除对外交流。分析实例时，要说明国内需求、国内生产同国际合作之间怎样产生联系。",'together','循环联动','国内企业组织生产','对外合作扩大市场','促进供需衔接'],
    ["whole-and-members","辨认大家庭比喻中的整体与成员关系","大家庭的比喻既能说明整体与成员之间的联系，也能说明不同成员之间的相互联系。理解时要把对应对象分清。",'table','大家庭比喻',['整体','成员'],['对应','关系'],[['中华民族','共同体'],['各民族','共同组成']],0,0,'固定一个栏目再换一行。'],
    ["strait-talks-record","按交流机构和时间整理两岸协商史事","整理教材所述一九九二年两岸协商材料时，要把机构名称、时间、表达方式和内容分别标注，避免与其他交流活动混用。",'records','两岸协商',['时间','机构甲','机构乙'],'1992年11月','海协会','海基会'],
    ["road-and-aim","分别回答向哪里去和沿什么道路前进","阅读目标与道路的论述时，可以用两种问题标注材料。目标说明想要达到的状态，道路说明实现目标所走的路径。",'table','目标与道路',['方向','道路'],['回答','内容'],[['向哪里去','发展目标'],['怎样前进','实现路径']],0,0,'固定一个栏目再换一行。'],
    ["global-classroom-regional-members","按成员来自哪里分辨区域性与世界性组织","国际组织可以按成员的地理范围分类。组织关注的问题、开会城市和成员范围分别说明不同的事情。",'dimension','组织范围','成员来源','事务',['世界各地','特定地区'],['多领域','专门领域'],['世界综合','世界专项','区域综合','区域专项']],
    ["global-classroom-un-roles","依据职责说明联合国内不同机构如何分工","教材把同一组织内的几种职责放在一起。选择介绍材料时，需要看清问题问的是审议、日常事务还是某一领域的合作。",'table','联合国分工',['大会','秘书处'],['职责','资料'],[['审议','会议记录'],['日常工作','事务记录']],0,0,'固定一个栏目再换一行。'],
    ["global-classroom-relief-legend","分清陆高海深图例与表示不同国家的颜色","世界地形图的图例把颜色与陆地高度、海洋深度相联系。介绍不同生活环境时，先确认读到的是哪一种地形信息。地形颜色说明高度或深度，不能据此判断当地人的能力和喜好。认识伙伴需要平等交流，倾听本人介绍。",'legend','地图图例'],
    ["five-four-six-lower-coordinate-cases","区分政府统筹与部门具体服务","材料一面说明政府协调保护工作，一面展示维护校园周边秩序等具体事务。",'table','统筹与服务',['政府统筹','部门办理'],['动作','记录'],[['组织协调','协调安排'],['具体服务','办理记录']],0,0,'固定一个栏目再换一行。'],
    ["pep54-9b-distribution-participation","从国际材料中分开识别力量分布和参与机制","份额图描述各方在特定指标上的相对位置。协商记录和议事规则说明谁参与了哪些决定。前者发生变化，并不能自动证明后者也变化。",'table','国际材料',['力量分布','参与机制'],['问题','依据'],[['各方影响','多项指标'],['如何参与','协商安排']],0,0,'固定一个栏目再换一行。']
  ],{records,constitution,branches,mapVisit,archive,links,table,authority,chronicle,relay,stages,citizen,together,talk,phrase,dimension,queue,oneFactor,legend});


  // Distinguish material, copying, and circulation. Throughput figures
  // describe tokens in the classroom model, not historical productivity.
  const printRoom=()=>['在纸张和印版间分配任务。每份需要一张纸。示例中一次手写动作写一张；印刷先用两次动作准备印版，之后一次示意动作印两张。比较纸少和时间少两种限制。',[R('备纸',1,10,8,'张'),R('可用动作',1,9,6,'次'),C('复制方法',['手写','制版印刷'],1)],([n,m,k])=>{
    const capacity=k?Math.max(0,m-2)*2:m,done=Math.min(n,capacity);
    return [head('传播工坊 · 纸张和复制')+slip(14,49,88,99,true)+
      (k?rect(30,64,58,66,earth,5)+repeat(3,i=>rect(41,75+17*i,36,9,sand,1)):line(44,105,77,61,ink,6)+path('M40 101L35 116L50 108Z',earth))+
      words(59,145,k?'印版':'笔',62,earth,12)+arrow(111,96,139,96,clay,3)+repeat(10,i=>{
        const x=149+i%5*39,y=48+Math.floor(i/5)*54;
        return tap(0,i+1,fade(i<n?1:.27,slip(x,y,31,43))+(i<done?repeat(3,j=>line(x+13,y+11+8*j,x+24,y+11+8*j,ocean,2)):''))})+track(1,m-1,8),
      '备纸 '+n+' 张，'+m+' 次动作最多复制 '+capacity+' 份，取较小值得 '+done+' 份。'+(done===n?'纸张已用尽。':k&&m<=2?'本轮还在准备印版。':'还有 '+(n-done)+' 张空白纸。')+'本图只演示两个环节，数值不是历史测量。'];
  }];
  const roofDesign=()=>['拖动屋脊，观察雨水在两侧坡面的排走方向。再切换环境与材料来源，判断仅凭房屋外形能否确定适用性。此图不用于建筑设计。',[R('屋脊抬高',0,6,4,'格'),C('当地记录',['多雨','降雨资料缺失']),C('本地材料',['已核实','待调查'])],([n,k,m])=>{
    const y=105-n*9;
    return [head('民居草图 · 资料与设计')+rect(95,109,171,54,m?fog:peach,3,earth,1)+
      repeat(2,i=>rect(109+i*113,119,25,23,sky,3,clay,1))+rect(165,123,31,40,earth,3)+line(35,164,330,164,leaf,3)+
      (k?'':repeat(12,i=>line(16+29*i,42+(i%3)*8,12+29*i,54+(i%3)*8,blue,1.8)))+
      path('M72 109L180 '+y+'L289 109Z',ivory,earth,2)+path('M72 109L180 '+y+'L289 109','none',clay,7)+
      (!k&&n?arrow(146,y+n*2-11,66,96,blue,3)+arrow(214,y+n*2-11,294,96,blue,3):'')+grip(180,y,0,-9,true)+track(0,n,6,30,185,300),
      '屋脊高出檐口 '+n+' 格。'+(k?'降雨情况待查，不能单靠外形作决定。':n?'蓝箭头标出两侧排水方向，提供了与多雨条件有关的理由。':'本剖面无坡度，需另核排水安排。')+(m?'材料依据缺失。':'已核对示例材料来源。')+'还需考虑生活习惯。'];
  }];
  const boatMeaning=()=>['拖动图示水位，点选舟、水或两者关系。再切换到古文比喻，看看每部分分别指什么。图示只用来说明比喻，不推算治理效果。',[R('图示水位',1,5,3,'格'),C('对象',['舟','水','承载关系']),C('视角',['实物','比喻'])],([n,k,j])=>{
    const y=155-n*9;
    return [head('舟与水 · 从图景到含义')+rect(0,y,360,200-y,k===1?sea:sky,0)+repeat(6,i=>path('M'+(60*i)+' '+y+'q15 -8 30 0t30 0','none',blue,k===1?4:2))+
      tap(1,0,place(93,y,path('M-67 -20Q0 -11 67 -20L49 6H-43Z',k===0?clay:earth)+line(0,-69,0,-18,ink,3)+path('M-4 -68L-41 -26H-4Z',sand)))+
      tap(1,1,tag(89,y+27,j?'民众':'水',109,k===1?ocean:paper,k===1?paper:ink))+
      tap(1,0,tag(254,67,j?'治理者':'舟',158,k===0?peach:paper))+tap(1,2,arrow(180,y+10,180,y-31,teal,k===2?5:2)+tag(266,119,j?'民众的重要性':'水承载舟',158,k===2?mint:paper)),
      '水位 '+n+' 格，关注“'+['舟','水','承载关系'][k]+'”。'+(j?['舟比作治理者。','水比作民众。','强调治理应当重视民众。'][k]:['舟随水位一起变化。','水在舟下。','水支撑舟。'][k])];
  }];
  const transport=(name,a,b,x,y)=>['切换观察地点与货物方向。拖动进度沿路线跟踪货物，观察同一笔交换为什么在两端会得到不同称呼。示意航线不代表真实海岸或距离。',[C('观察者',[a,b]),C('航向',[a+'出发',b+'出发']),R('航程',0,10,4,'格')],([p,d,t])=>{
    const u=78+20.4*(d?10-t:t),item=d?y:x;
    return [head(name+' · '+item)+rect(0,105,360,95,sky,0)+path('M0 70Q35 111 80 123L0 148ZM360 70Q328 100 281 127L360 164Z',leaf)+
      repeat(2,i=>tap(0,i,tag(57+246*i,61,[a,b][i],104,i===p?ocean:paper,i===p?paper:ink)))+
      tap(1,1-d,arrow(d?266:95,89,d?95:266,89,ocean,3))+
      place(u,131,path('M-34 -7H34L23 9H-23Z',night)+rect(-21,-19,13,12,clay,1)+rect(-6,-19,13,12,teal,1)+rect(9,-23,12,16,ivory,2))+
      repeat(7,i=>path('M'+(4+50*i)+' 148q11 -5 22 0t22 0','none',blue,1.4))+track(2,t,10),
      item+'从'+[a,b][d]+'运往'+[a,b][1-d]+'，示意进度 '+t+' / 10。站在'+[a,b][p]+'一边，这是'+(p===d?'出口':'进口')+'方向。'+(t===10?'图示航程结束。':'途中示意不能证明已经完成交付。')];
  }];
  const workshop=(name,s1,s2,s3,product)=>['追踪一件“'+product+'”背后的三个环节。选择隐藏的劳动，移动观察位置，再试着补回缺少的环节。图中只画本课涉及的主要步骤。',[R('观察位置',1,3,3,'站'),C('遗漏环节',['没有遗漏',s1,s2,s3],2)],([n,k])=>{
    const stages=[s1,s2,s3],complete=!k||n<k;
    return [head(name+' · '+product)+repeat(2,i=>arrow(92+121*i,93,142+121*i,93,i+2<=n&&(k===0||k>i+2)?teal:fog,4))+
      repeat(3,i=>{const x=60+120*i,active=i<n,miss=k===i+1;
        return tap(0,i+1,fade(active?1:.41,miss?dot(x,91,27,peach)+words(x,98,'?',32,earth,23):
          (i===0?path('M'+(x-23)+' 110L'+x+' 61L'+(x+23)+' 110Z',leaf):i===1?dot(x,91,24,sea)+dot(x,91,8,paper)+repeat(8,j=>place(x,91,rect(-5,-29,10,9,teal,2),1,45*j)):rect(x-25,70,50,43,sand,5)+line(x,70,x,113,clay,4)))+
          tag(x,140,miss?'缺一环':stages[i],111,active?miss?peach:mint:fog))})+track(0,n-1,2,60,180,240),
      '第 '+n+' 站“'+stages[n-1]+'”。'+(complete?'到这里的劳动记录可衔接。':'缺“'+stages[k-1]+'”，前后记录还接不上。')+(k&&n<k?'后面有待补的一环。':!k?'三项材料均在。':'')];
  }];
  const toolChange=(name,steps,mechanized)=>['滑动任务进度，再切换引入工具前后。观察被工具接手的具体动作与仍需由人负责的部分。仅比较图中三种任务。',[R('步骤',1,3,2,'项'),C('方式',['使用工具前','使用后'])],([n,k])=>{
    const t=k&&n===2;
    return [head(name)+repeat(3,i=>{const x=60+120*i;return tap(0,i+1,(i===1&&k?rect(x-24,54,48,38,ocean,6)+dot(x-10,73,4,paper)+dot(x+10,73,4,paper)+line(x,54,x,45,teal,3):avatar(x,75,teal,0))+
      tag(x,125,i===1&&k?mechanized:steps[i],112,i===n-1?mint:fog))})+track(0,n-1,2,60,175,240),
      '第 '+n+' 项，'+(t?'由工具承担“'+mechanized+'”。':'由人完成“'+steps[n-1]+'”。')+(k?'引入工具后仍需“'+steps[0]+'”和“'+steps[2]+'”。':'三项均以人工为主。')];
  }];
  const quality=(name,unit)=>['示例同一时长，原来生产 8'+unit+'，其中 7'+unit+'合格。拖动新方案的总产量和不合格量，同时看单位时间合格产量与合格率。',[R('总产量',1,12,10,unit),R('不合格记录',0,6,3,unit)],([n,bad])=>{
    const ok=n>=bad,q=n-bad;
    return [head(name+' · 绿为合格')+repeat(2,i=>{const y=71+51*i;return tag(41,y,i?'改进后':'原来',75,sky)+repeat(12,j=>rect(84+22*j,y-14,17,28,j>=(i?n:8)?fog:i&&!ok?plum:j<(i?q:7)?teal:clay,4))})+track(0,n-1,11),
      '总产量 '+n+unit+'，不合格记录 '+bad+unit+'。'+(ok?'合格 '+q+unit+'，合格率约 '+fmt(q*100/n)+'%。原合格率 87.5%。合格产量'+(q>7?'提高。':q===7?'持平。':'降低。'):'不合格数不能超过总产量，请先核查记录。')];
  }];
  const editorial=(name,motif,meaning,unsupported)=>['按住资料层的开关，比较“图中直接看到”和“根据说明理解”两栏，再核对延伸判断。示例只画观察线索，不临摹正式标志。',[C('图案',['收起','观察'],1),C('背景说明',['未查','已读']),C('要点',['图案','理解','延伸判断'])],([a,b,k])=>{
    return [head(name)+tap(0,1-a,rect(15,49,146,103,sky,10)+fade(a?1:.15,dot(88,84,28,paper,blue,2)+oval(88,84,13,28,'none',blue,1.4)+oval(88,84,28,11,'none',blue,1.4)+repeat(2,j=>repeat(6,i=>place(88,84,oval(0,39,4,7,leaf),1,(j?1:-1)*(9+13*i)))))+
      words(88,147,a?'观察线索':'未展开',113))+
      tap(1,1-b,tag(257,66,b?meaning:'说明待查',165,b?mint:fog))+
      tag(257,120,['看图案','读说明','再核实'][k],151,peach)+choose(['图案','理解','延伸判断'],k,2),
      [a?'图案中有'+motif+'。':'先展开图案。',a&&b?'结合说明可联想到'+meaning+'。':'要同时看图案和背景说明。','“'+unsupported+'”超出图案证据。'][k]+'已展开 '+(a+b)+' 层。'];
  }];
  register([
    ["recognize-one-country-with-many-ethnic-groups","区分民族名称与共同的国家身份","我国是统一的多民族国家。民族名称可以不同，同属中华民族、同属一个国家。",'table','国家与民族',['示例甲','示例乙'],['民族名称','国家身份'],[['汉族','中国公民'],['蒙古族','中国公民']],0,0,'这里只查图中两名中国公民的资料。'],
    ["match-a-festival-with-a-traditional-custom","把传统节日和有出处的习俗对应起来","先读节日和习俗的说明，找到能把它们联系起来的活动，不要求各地每个家庭过法相同。",'archive','节日习俗','节日介绍','端午','习俗记录','赛龙舟','家家做法相同'],
    ["trace-distinct-contributions-to-a-shared-history","用具体事例说明各民族的交流与共同贡献","共同历史可以用开发、守护、文化传播等有来往的具体材料说明。习俗不同的人同样可以共同贡献。",'together','文化交流','一方介绍手艺','另一方共同改进','传承工艺'],
    ["explain-a-custom-by-action-and-context","用地点、时间和活动说明传统习俗","介绍传统习俗时交代发生在哪里、什么时候、做什么，并区分不同地方的做法。",'records','习俗介绍',['地点','时间','活动'],'某河边村落','端午节','举行龙舟活动'],
    ["distinguish-writing-medium-and-reproduction","比较造纸与印刷对书面知识传播的不同作用","纸使记录与书写更便利，印刷使同一文本可以复制成多份。两个环节各需自己的实物、技术或使用记录。",'printRoom','纸与印刷'],
    ["document-cooperation-without-assigning-a-stereotype","用可核查的合作记录说明民族交往与互助","各民族共同生活、彼此交流、互帮互助有具体的人和事。一位参与者或一个家庭的习惯不能替代所有人的经历。",'archive','民族交往','分工记录','参与各方','成果资料','共同完成项目','各方贡献相同'],
    ["heritage-continuity-and-innovation","从事例区分文明的延续、创新和兼容","文化实践可以兼有多种特征。解释哪一特征有证据，要具体指出保留了什么、改进了什么或怎样容纳差异。",'branches','文化特征',['延续','创新','兼容'],[['保留传统工艺',1],['新设计',2],['融合不同风格',3]]],
    ["cultural-adaptation-and-audience","从作品和受众反馈判断文化传承中的新表达","区分原有内容、新载体和传播效果。应保留出处与原意，对新表达是否帮助理解要核对受众表现。",'archive','文化新表达','作品资料','新呈现方式','反馈记录','部分观众感受','所有人喜欢'],
    ["distinguish-cultural-practice-from-a-modern-achievement","用例子分别介绍传下来的文化和今天的新成就","介绍传统文化，可以讲清人们怎样把一种技艺传下来。介绍新的科技成就，可以讲清新工具或新方法能做什么。有些作品还会同时用到传统技艺和现代工具。",'table','传统与成就',['传统文化','新成就'],['举例','依据'],[['剪纸','传习记录'],['高铁','通车记录']],0,0,'固定一个栏目再换一行。'],
    ["connect-a-cultural-activity-to-what-participants-gained","从一次文化活动说出参加者得到的收获","图书馆、博物馆和社区活动室可供人们阅读、观看和交流。用具体的见闻和收获，才能说明生活中文化活动带来的变化。",'records','文化活动',['活动','参与','收获'],'民俗展','观察作品','学会说明用途'],
    ["learn-a-local-art-through-demonstration-practice-and-feedback","通过示范、自己练习和回访学习民间艺术","先征得传授者同意，再听看示范、记下关键处、亲手试做；拿不准时回到来源请教，把练熟的技法和不确定处说明白。",'relay','民间艺术','观察示范','亲手练习','回访请教','修改作品'],
    ["distinguish-a-victory-event-from-its-day-of-remembrance","区分一次历史事件的发生日和纪念日","宣布接受投降条件、签署投降书和举行纪念活动分别有相应日期。后来的纪念照片可以说明人们怎样纪念，历史事件本身的日期要从当时的记录核查。",'chronicle','史实与纪念','1937年','南京大屠杀','2014年','设立国家公祭日','当年现场全部细节'],
    ["distinguish-language-documentation-from-use","区分语言资料的保存与在实际交往中的使用","录音、编目和文字记录保存可回查的材料。听懂、交流、跨代学习是否发生，要根据实际使用机会和表现判断。",'archive','语言材料','档案','保存资料','交谈记录','实际使用','人人熟练'],
    ["test-a-housing-design-against-local-conditions","比较民居设计时用当地环境和材料说明理由","建筑形式可能受自然环境、可用材料和当地习惯一起影响。先辨认设计需要解决的问题，再说明相关证据。",'roofDesign','民居'],
    ["compare-cultural-program-proposals-under-shared-performance-conditions","用共同条件讨论不同文化来源的演出提案","班级可以先约定节目时长、同学的参与机会和排练时间，再按相同条件讨论候选节目。记录哪个方案为何适合本次活动，也给其他节目保留可行的展示机会。",'oneFactor','演出提案',['来源','时长','条件'],[['本地','外地'],['五分钟','十分钟'],['可行','需调整']],[1,0,0]],
    ["trace-trade-and-exchange-along-a-route","从往来记录区分物品交换和文化交流","同一条道路上，货物可以来回运送，人们也会在相处中学会对方的曲调或做法。两种交流都要找对应的记录。",'table','交流记录',['物品','文化'],['发生事项','证据'],[['交换货物','交易清单'],['学习技艺','传习记录']],0,0,'固定一个栏目再换一行。'],
    ["document-adaptation-in-cultural-exchange","用传入和改编两步说明文化上的相互借鉴","介绍文化交流，先查从哪里学来什么，再看本地的人怎样变化和发展它。两项贡献都值得写进介绍。",'chronicle','文化借鉴','传入阶段','学习外来技艺','本地发展','结合新材料','唯一来源'],
    ["pep-eight-upper-context","把一二九运动中的求学愿望放回民族危机背景","书桌寄托求学愿望，时代处境说明国家命运与个人学习相连。",'records','一二九运动',['背景','个人愿望','联系'],'民族危机','安心求学','国家命运影响生活'],
    ["holiday-transmission-route","把节日文化的来源地和今天的传播地分开","跨地区庆祝节日的材料既可说明文化传播，也容易被误读为起源证据。要区分当下活动的位置和历史来源。",'archive','传播地点','庆祝报道','今日活动地','历史资料','来源线索','活动地即发源地'],
    ["civilization-landmark-context","从地标图走向文明交流的证据","文化景观照片可以辨认建筑特点。若要说明一地借鉴另一地的设计，还需有接触、学习或改造的材料。",'archive','地标与交往','地标图','地标外观','交往记录','交流活动','所有历史联系'],
    ["perspective-check-reply","用对方的复述检验跨文化说明是否清楚","线上交往扩大视野，也可能出现背景知识不一致。说明本地习惯时留意对方如何理解，再补足必要背景。",'talk','说明与复述','我没听懂这个习俗','你理解成什么了','我换个例子说'],
    ["heritage-damage-evidence","从遗址和文物记录说明文化受到的损失","教材列出近代中国遭受的劫难，配有圆明园遗址图片。",'archive','文化损失','遗址照片','圆明园现状','历史资料','受损经过','仅据现状定原因'],
    ["meeting-and-symbols","按筹建新中国的会议资料辨认国家象征","本页介绍1949年9月的会议，活动园引导认识国旗、国歌和国徽。",'records','筹建资料',['时间','会议','国家象征'],'1949年9月','政协第一届全会','国旗相关决定'],
    ["song-as-period-source","从歌曲的内容和情绪认识时代生活","活动园提出听唱反映改革开放历程的歌曲，体会人们的精神面貌。",'archive','时代文化','作品主题','时代生活线索','听者描述','个人感受','准确经济数据'],
    ["exchanges-and-help","从具体事例区分两岸日常往来和互相帮助","课文列举直接通邮、通航、通商及两岸同胞相互帮助的例子。",'table','两岸交往',['往来','互助'],['事例','作用'],[['共同参访','增进了解'],['提供帮助','解决困难']],0,0,'固定一个栏目再换一行。'],
    ["holiday-two-stories","分清假期里学到的本领和节日里学到的习俗","第一单元导语画出了假期活动和过节的场景。",'branches','假期收获',['学会本领','节日习俗'],[['自己叠衣',1],['过节拜年',2],['学会整理',1]]],
    ["autumn-harvest-festival","用丰收的场景认出中国农民丰收节","书上介绍秋分日的中国农民丰收节，照片中有晒秋和庆丰收的活动。",'records','庆丰收',['日子','节日','活动'],'秋分日','中国农民丰收节','晒秋庆丰收'],
    ["remembrance-calendar","分清烈士纪念日的日期和纪念活动","课文介绍九月三十日的纪念活动，人们向人民英雄敬献花篮。",'records','烈士纪念',['日子','主题','活动'],'9月30日','烈士纪念日','敬献花篮'],
    ["living-hometown-tradition","找到家乡一直传下来的老手艺","课文从做糖画、做小吃、学唱地方戏说到家乡传统的延续。",'archive','老手艺','旧记录','早期手艺','当代访谈','今日传习','所有步骤不变'],
    ["new-year-good-wishes","从各地年俗里找出给家人的好祝愿","课文展示年夜饭上吃鱼、给长辈拜年、全家喝米花糖水等习俗。",'table','过年心愿',['年夜饭','拜年'],['做法','祝福'],[['吃鱼','年年有余'],['向长辈问好','平安健康']],0,0,'固定一个栏目再换一行。'],
    ["compare-new-year-generations","比较两代人怎样过年时问同一件事","课堂围绕过年展开交流，请大家问父母小时候怎样过年，再想今年的安排。",'oneFactor','两代人过节',['代际','节日','所问内容'],[['长辈','孩子'],['春节','中秋'],['怎样拜年','吃什么']],[1,0,0]],
    ["spring-festival-shared","从不同地方的庆祝活动认出同一个节日","图片里有互相拜年、舞狮和为中国新年点亮的灯光。",'table','同一节日',['甲地','乙地'],['活动示例','节日'],[['贴春联','春节'],['拜年','春节']],0,0,'固定一个栏目再换一行。'],
    ["solar-terms-at-home","从日历和家里人的话中找出传统节气","课文举二十四节气为例，请同学们在日常生活里发现中华优秀传统文化。",'archive','节气记录','日历','秋分标记','家人讲述','生活经验','各地安排相同'],
    ["quiet-tribute","在纪念场合用行动和话语表达敬意","画面中的孩子为先烈献上鲜花，还想说句心里话。",'voice','纪念场合','他人正在肃静纪念',5],
    ["heritage-and-practice","把传统文化的载体与其中的精神分开说","传统文化可通过工艺、故事和节庆等形式传承。介绍时既要交代具体载体，也要用相关做法说明其中的精神。",'table','载体与精神',['家训','工艺'],['载体','体现'],[['文字','诚信'],['作品','专注']],0,0,'固定一个栏目再换一行。'],
    ["solar-terms-seasonal-knowledge","从节气记录理解顺应自然的生活经验","二十四节气反映人们对一年中自然节律的认识。阅读节气资料时可联系当地物候，不能预设各地同日出现相同景象。",'records','节气生活',['节气','观察','经验'],'秋分','农事变化','结合当地情况安排'],
    ["boat-water-people","借舟与水的关系理解重视民众的道理","读以物喻理的材料，可以先理清两个事物的关系，再解释所比喻的人与事，最后联系公共事务理解民众的重要性。",'boatMeaning','舟水'],
    ["harmony-and-unison","从合奏理解和谐可以包含差异","不同声部相互配合可以组成和谐的音乐。体会和合理念时，应区分共同配合与要求所有人完全相同。",'together','和而不同','一方负责表达','一方协调节奏','共同配合'],
    ["classical-theme-new-form","让传统理念在新表达中保留原意","将传统故事改编为漫画或短剧，要核对原故事表达的道理，配上当代场景中符合这一道理的行动。",'oneFactor','传统新表达',['内容','表达方式','受众'],[['珍惜食物','改变含义'],['文字','图画'],['同一群体','其他群体']],[0,1,0]],
    ["spiritual-inheritance-actions","从跨代行动看精神怎样得到延续","思想和品质可以通过文字、讲述与后来者的实践延续。找传承证据时，需要把早先的主张和后来相应的行动对照。",'together','精神接续','长辈帮助邻里','下一代接着帮助','延续善意'],
    ["arts-and-inner-life","把文化活动体验写成具体的精神收获","参观展览、聆听音乐等活动可以丰富精神生活。分享体验时，写清哪一处内容引起了怎样的感受或思考。",'records','活动感受',['体验','感受','收获'],'欣赏手工艺','敬佩耐心','愿意专心练习'],
    ["spirit-genealogy","辨清精神谱系中的源头与不同时期的表现","精神谱系中既有共同源头，也有不同历史条件下形成的具体精神，排列材料时要交代产生背景及代表事迹。",'table','精神谱系',['源头','具体表现'],['追问','资料'],[['起源','建党时期材料'],['时代背景','人物事迹']],0,0,'固定一个栏目再换一行。'],
    ["national-flag-meaning","区分开国大典的史事和国旗图案的象征","阅读开国大典的图文材料时，应把发生的事件、图案的构成和象征的含义分别记录，避免把不同问题混在一起。",'branches','开国大典',['史事','图案','含义'],[['举行典礼',1],['五星排列',2],['象征团结',3]]],
    ["yanan-visit-timeline","分开记录延安历史活动和后来瞻仰的日期","同一地点可以承载不同时代的活动。阅读延安材料时，要将当年的历史经过、后来的瞻仰活动和自己的认识分别说明。",'chronicle','延安材料','历史时期','当年活动','后来','参观瞻仰','两次活动相同'],
    ["edition-archive","从不同版本的保存理解文化传承","同一作品可以有不同年代的印本。保存版本及其出版信息，可以为研究作品的流传、变化和文化记忆提供依据。",'archive','版本档案','早期印本','初期记录','后期印本','版本变化','全部读者意见'],
    ["tea-customs-and-contact","从茶俗材料区分代际传承与跨地交流","研究茶文化，家庭代际记录可以呈现习俗传承，茶路和异地生活材料能反映不同地区之间的交流。",'table','茶俗传承',['两代人','两地人'],['记录','说明'],[['长辈示范','代际传承'],['异地交流','跨地传播']],0,0,'固定一个栏目再换一行。'],
    ["sources-and-adaptation","从资料卡区分文化根基和交流借鉴","文化根基说明一种实践从哪些传统中生长，交流借鉴说明怎样参考其他地方的经验，两方面可以同时存在。",'archive','文化根基','传统记录','传承基础','交流资料','外来借鉴','唯一来源'],
    ["forms-of-contact","区分经济相互依存与文化相互借鉴","多地往来可能同时包含产品交换和习俗传播。分析时可顺着货物流向与技艺学习两条线索分别说明联系。",'table','两种联系',['经济','文化'],['行为','说明'],[['跨地供货','相互依存'],['学习技艺','相互借鉴']],0,0,'固定一个栏目再换一行。'],
    ["historical-interaction-exhibit","为长期交往选择跨时期的证据","解释长期交往与共同建设，需要在不同年代分别找到参与者、共同活动与结果，不能由单一纪念画面替代整个过程。",'chronicle','长期交往','较早时期','交往记录','较晚时期','后续交流','每年从未中断'],
    ["folklore-and-register","区别民间传说、传播线索与列入名录的记录","理解妈祖文化资料时，传说、传播过程和列入非遗名录是不同类型的信息。介绍时要保留原有材料的性质和来源。",'branches','妈祖文化',['传说','传播','名录'],[['民间故事',1],['各地活动',2],['列入记录',3]]],
    ["classical-ideal-and-life","借传统典籍中的生活理想讨论共同期盼","古代文献中的美好社会想象可以启发今天的讨论，但需分开愿景、现实状况和具体实践，注意材料的时代背景。",'wishes','生活期盼','安定生活','家庭和睦','邻里互助'],
    ["spirit-core-pair","用行动依据区分民族精神和时代精神的侧重点","课文分别概括民族精神和时代精神的核心。理解具体事迹时，既要辨认材料突出的品质，也要看到不同品质可以同时存在。",'table','精神侧重',['民族精神','时代精神'],['核心','事例侧重'],[['爱国主义','心系祖国'],['改革创新','开拓进取']],0,0,'固定一个栏目再换一行。'],
    ["school-life-greeting-context","介绍见面礼时保留材料说明的对象和场合","活动园并列几种见面礼的图文，有的说明还限定了关系的亲疏或迎送的场合。介绍一种礼仪时，要把这些条件一起说清楚。",'phrase','见面礼','特定场合','采用此礼','材料中的群体','所有人都这样'],
    ["school-life-voyage-evidence","用航海记录说明探索怎样改变人们对世界的认识","活动园给郑和与麦哲伦船队的航行标出不同时段，介绍航行拓展了人们对世界的认识。讲探索故事时要核对时间和完成活动的主体。",'chronicle','航海记录','1405至1433年','郑和下西洋','1519至1522年','麦哲伦船队环球航行','每个人都到终点'],
    ["global-classroom-emblem-reading","从徽记的可见图案出发说明对和平合作的理解","联合国旗帜上的徽记包含世界地图和橄榄枝。把画面中确实能指出来的内容，同由此联想到的共同愿望分开说。",'editorial','联合国徽记线索','世界地图与橄榄枝','和平合作','已实现世界和平'],
    ["global-classroom-shared-loss","用图书馆与海洋案例说明和平对文化和环境的意义","教材并列了一座图书馆遭到破坏和海洋遭受污染的记录。思考同一场课堂讨论为什么需要来自不同领域的材料。",'table','和平的意义',['文化','环境'],['受损案例','保护对象'],[['图书馆受损','文化资料'],['海洋污染','海洋环境']],0,0,'固定一个栏目再换一行。'],
    ["connect-an-everyday-good-to-work","用具体劳动说明生活用品从哪里来","一件用品从原料到成品要经过劳动。说清一种实际工作比只报价格更能说明怎样创造生活所需。",'workshop','日用品的来处','种棉花','纺纱织布','制作衣服','衬衫'],
    ["trace-different-workers-in-one-service","从一项服务辨认不同岗位的贡献","一件产品或服务常依靠多人协作，要说清岗位做了什么、它怎样帮助了最终使用者。",'together','岗位合作','驾驶员运送旅客','站务员引导乘客','保障出行'],
    ["practical-inquiry-and-work-ethic","用如实记录和协作改进说明实事求是与敬业","实事求是要求按实际记录判断，敬业乐群体现于负责地完成分工并与他人合作。对异常结果要复核后再下结论。",'relay','实事求是','如实登记','复核异常','同伴核验','协作改进'],
    ["trace-a-daily-item-to-its-natural-source","说清一种日用品用到了大自然的什么","观察产品怎样制成，例如棉花纺成线，再织成布。沿着这个过程，可以分别找到来自自然的原料和人的劳动。",'workshop','纸张原料','收集纤维','造纸','装订','练习本'],
    ["trace-an-everyday-product-to-its-agricultural-source","沿原料追到衣食用品背后的农业劳动","从日常用品往回找，分清原料怎样生产、后来怎样加工。商店和加工厂离最终产品很近，原料还要向前追。",'workshop','追溯农业','种小麦','磨成面粉','制作面条','面条'],
    ["trace-a-manufactured-good-through-design-production-and-checking","按工序说明工业产品怎样从设计走到可用","从使用者的需要开始，追踪零件怎样加工并配合。一道工序发生变化，后续工序需要知道变化并检验成品。",'workshop','工业产品','设计产品','加工组装','检验完成台灯','台灯'],
    ["trace-production-and-trade-across-countries","按产品流程分辨跨国生产分工和商品贸易","生产分工要看设计、零部件制造或组装等环节的地点。贸易要看商品的跨境交换。二者可以同时发生，也可以只出现其中之一。",'dimension','生产与贸易','生产地','跨境交换',['一地','多国'],['没有','有'],['单地生产','有贸易','跨国分工','分工与贸易']],
    ["ground-a-career-wish-in-an-example-of-service","用一项实际工作说明自己为什么向往一种职业","把职业名称换成一天中可能做的一件事，看看这件事能帮助谁，再说出自己向往它的理由。",'records','职业愿望',['职业','具体工作','向往原因'],'讲解员','为参观者讲解','喜欢分享知识'],
    ["separate-job-duties-entry-requirements-and-personal-views-in-interviews","把日常工作、入职条件和个人体验分开记录","日常工作写受访者实际承担什么。岗位条件写某岗位公布的门槛或需要的能力。从业体验写个人怎样看自己的工作。对照几份访谈时应沿用同样栏目，并标明回答所属的实际岗位。",'records','职业资料',['工作','入职条件','体验'],'图书整理','核对岗位说明','模拟分类'],
    ["compare-changed-job-tasks-and-review-responsibilities-after-tool-adoption","用前后任务记录辨认工具接手的环节和人工责任","同一个岗位包含多个步骤。工具可以承担其中部分重复工作。岗位仍需依照实际要求进行抽查、确认和说明。根据观察到的任务变化制订练习，比从一个工具上线直接推断整个职业的前景更可靠。",'toolChange','任务交接',['核对资料','人工登记','复查说明'],'工具登记'],
    ["recognize-everyday-respect-without-ranking-people","用身边人的具体行动理解人人应得到尊重","印刷第2页从人们习惯尊重有成就的人，引出开杂货店多年的普通劳动者与尊重自己。",'table','尊重劳动',['环卫工','售货员'],['具体工作','帮助'],[['清扫道路','行走方便'],['整理货架','便于选购']],0,0,'固定一个栏目再换一行。'],
    ["show-respect-by-reducing-unnecessary-work-in-a-shared-space","用一项具体举动减少劳动者的重复劳动","印刷第47页用整理餐桌、放好废物和礼貌回应三个具体情境说明感谢劳动者可以落实在行动中。",'trends','反复整理次数','次',7,3,1],
    ["trace-the-resource-and-work-behind-a-small-discard","用一件剩余物的资料追溯已投入的资源和劳动","印刷第88页从一瓶剩水的价格引出水资源、包装、运输和上架等上游投入，并请学生讨论粮食背后的劳动。",'workshop','剩余食物','种水稻','加工稻米','做成米饭','一碗饭'],
    ["fivefour4-class-keep-a-consistent-criterion-when-comparing-candidates","用事先说明的同一岗位标准比较候选记录","两人已有组织经历，公平比较剩余条件应给同样的说明机会。",'oneFactor','候选人比较',['人员','要求','证据'],[['甲','乙'],['按时','擅长绘图'],['有记录','无依据']],[1,0,0]],
    ["identify-the-missing-work-between-a-harvest-and-a-finished-staple","在收获到成品的顺序图中找出漏掉的劳动","农作物收获后，还需要处理才能成为生活中的食品。看前后两张卡上的原料发生了什么变化，可以发现被漏写的工序。",'workshop','面包来处','收获小麦','磨成面粉','制作面包','面包'],
    ["classify-farm-products-by-what-is-grown-or-raised","按直接生产的对象区分农业生产种类","先看记录里种的是什么、养的是什么，再分种植业、畜牧业、渔业等。销售地点和包装样式不能代替生产记录。",'branches','农业种类',['种植业','畜牧业','渔业'],[['种玉米',1],['养奶牛',2],['池塘养鱼',3]]],
    ["trace-an-industrial-object-beyond-the-shop-to-its-manufacturer","从身边物品的标记区分生产者和销售者","同一件物品上可能有不同单位的名字。查明谁制作、谁出售，要看名称前标注的身份和对应记录。",'archive','物品标记','包装标签','生产者','购物小票','销售者','全部原料来源'],
    ["identify-which-part-of-an-occupation-a-classroom-simulation-represents","区分课堂体验到的劳动和没有体验的部分","课堂体验可以让我们理解某个环节的难处。任务量、持续时间或环境条件发生变化，真实工作还可能有别的要求。",'archive','体验边界','课堂记录','亲手完成部分','工序资料','未做环节','全程亲手做过'],
    ["development-opportunity-conditions","把发展机遇和把握机遇的能力分开","从身边的工作、学习机会理解发展机遇。外部条件提供可能，能否产生实际成果还与自身准备和限制有关。",'table','机会与能力',['外部','自身'],['依据','说明'],[['招募通知','岗位机会'],['工作记录','已有能力']],0,0,'固定一个栏目再换一行。'],
    ["external-change-response","沿生产与运输环节分析外部变化带来的挑战","国际联系增多也会传递外部变化。沿原料、运输和交付找出受影响的环节，才能判断应对办法是否合适。",'workshop','供应变化','获得原料','制作产品','运输到店','商品'],
    ["occupational-worth","从具体劳动说明不同职业的社会价值","职业故事把岗位职责和人的生活需要联系起来。评价职业贡献可看劳动成果对谁有用，而不只看岗位是否显眼。",'table','职业价值',['农民','教师'],['劳动','贡献'],[['耕种','提供粮食'],['组织学习','帮助成长']],0,0,'固定一个栏目再换一行。'],
    ["future-path-verification","为毕业去向列出已知条件与待核问题","未来路径需要准备，也可能随着信息变化而调整。把已经证实的条件与尚待核实的问题分开，有助于作出适合自己的选择。",'records','毕业规划',['去向','已知','待核'],'继续学习','已读课程介绍','具体报名条件'],
    ["class-role-learning","分开记录岗位给班级的帮助和自己的成长","教材的岗位活动图展示同学承担不同任务。写岗位收获时，既可以写同学们得到了什么帮助，也可以写自己学会了什么。",'table','岗位成长',['班级','个人'],['记录','效果'],[['图书整理','查找便利'],['练习分类','学会归类']],0,0,'固定一个栏目再换一行。'],
    ["labor-day-experience","说清劳动节体验活动让人了解了什么","教材展示学校劳动节前后的农耕体验，邀请同学思考活动意义。",'records','劳动节',['活动','做过','了解'],'劳动体验','整理图书','分类需要耐心'],
    ["service-need-outcome","根据服务前后的变化说出劳动的价值","课文列出理发、导游、维修等岗位提供的服务。",'oneFactor','服务前后',['地点','时间','状态'],[['同一书架','其他书架'],['服务前','服务后'],['杂乱','整齐']],[0,1,1]],
    ["earning-and-giving","分清靠劳动取得收入与用收入帮助他人","阅读角介绍阿里木江用经营所得资助学生的故事。",'chronicle','劳动与助人','获得收入','劳动取酬','使用收入','自愿帮助','收入全部去向'],
    ["thanks-in-deeds","把体谅劳动者落实到减少额外麻烦的小事","教材提示用餐和丢弃废物时多替别人着想。",'trends','需重复收拾次数','次',6,2,1],
    ["labor-photo-caption","给劳动展示配上能看懂本领的说明","活动园邀请大家用照片、视频或图画展示劳动本领。",'records','劳动展示',['作品','用到本领','看得见处'],'分类书架','按标签排列','同类放一起'],
    ["labor-circle","按受益对象区分自理、帮忙和公益劳动","课文从自己的事、帮助他人和公益事务三个方面谈劳动。",'branches','受益对象',['自理','帮忙','公益'],[['整理自己书包',1],['帮家人擦桌',2],['社区志愿',3]]],
    ["science-and-production","把科研人员和产业工人的贡献分别讲清","阅读角并列介绍李四光和以王进喜为代表的大庆石油工人。",'together','科研生产','科研人员提出方案','工人落实工序','完成产品'],
    ["unseen-work","从每天得到的方便想到没见过的劳动者","小朋友早上收到鲜奶，想到送奶人起得很早，还想给对方留下问候。",'workshop','看不见的劳动','采摘水果','分装运输','上架销售','水果'],
    ["farm-tool-change","说出新农具怎样帮家乡人干活","小朋友介绍爸爸工作的现代化农场，提到了能自动插秧的机器。",'toolChange','插秧变化',['检查田地','人工插秧','检查结果'],'机械插秧'],
    ["effort-and-fruit","把一份劳动和它给大家带来的收获连起来","课文把播种、盖房和人们生活的变化连在一起。",'records','劳动收获',['谁','做了什么','便利'],'清洁人员','清理路面','通行顺畅'],
    ["strength-and-limits","根据任务要求选择能发挥长处的岗位","认识能力要把具体表现与任务要求相对照。发挥长处的同时，也要为暂不熟练的方面保留练习机会。",'filter','岗位适配',['讲解员','资料员','画图员'],'表达清楚',[0],'有空到场',[0,1],0],
    ["lifelong-dream-public-benefit","把早年见闻个人志向和社会需要连起来","读人物成长故事时，可以追问哪段经历让他注意到某种社会需要，后来他又怎样把这件事作为长期努力的方向。",'stages','成长志向',['早年见闻','留意社会需要','确定努力方向']],
    ["labor-and-daily-benefit","沿劳动过程找到生活中的具体便利","观察劳动怎样创造价值，可以从一件常用物品或一项服务出发，找出劳动者做过的事和大家因此获得的便利。",'workshop','生活便利','整理包裹','运输配送','交付确认','快递'],
    ["judge-contribution-not-title","根据受益者的变化说明岗位贡献","说明一个岗位的社会贡献，可以追问有什么问题、劳动者做过什么以及他人的生活因此发生了什么变化。只看头衔难以回答这些问题。",'table','岗位贡献',['导览员','管理员'],['受益人','变化'],[['访客','找到展馆'],['读者','借到图书']],0,0,'固定一个栏目再换一行。'],
    ["different-skills-shared-value","借各有专长理解不同劳动怎样互相补充","不同工作可以凭各自专长共同完成一件事。遇到用身体不同部分说明分工的比喻，可以从功能不同、彼此配合两点理解。",'together','各有所长','一人画图','一人讲解','完成介绍'],
    ["scientist-dedication","从人物的选择认识把所学用于家乡和祖国","读科学家求学和工作的故事时，可以留意他作了什么选择、把学到的本领用在了哪里，再联系身边的小事。",'stages','学成与贡献',['学习知识','选择服务方向','用于建设']],
    ["career-future-action","连接未来职业、行业需要和眼下的行动","畅想未来工作时，可以先说明想解决的社会问题，再确定岗位需要哪些本领，最后列出自己近期能够完成的学习任务。",'records','职业计划',['方向','行业需要','眼下行动'],'设计','观察与表达','练习画草图'],
    ["quality-productivity","用创新前后的效率和质量核实生产改进","解释技术创新怎样推动发展，要比较投入、产出与质量，并核实新方法在哪个环节发生作用，不能只看设备的新旧。",'quality','生产改进','件'],
    ["collective-contributions","从普通岗位的衔接理解共同力量","分析共同成果时，可以把各岗位的实际工作、彼此怎样衔接、谁从中受益列出来，看见不同劳动的贡献。",'workshop','岗位接力','采集资料','编辑校对','印刷交付','班级刊物'],
    ["pep-one-lower-spring-care","把一次劳动接成能坚持的小事","单元图里有人扶着树苗，有人往根边培土。想想小树栽好后自己还能做什么。",'week','坚持劳动','整理书架','次',1],
    ["global-classroom-trade-directions","结合商品来往方向解释国际贸易的双向联系","世界贸易组织的资料中有商品进入中国市场和从中国运出的两幅图。换成箭头图时，需要先决定从谁的角度观察。",'transport','商品方向','中国','国外','对外销售的货物','购入的货物']
  ],{table,archive,together,records,printRoom,branches,relay,chronicle,roofDesign,oneFactor,talk,voice,boatMeaning,wishes,phrase,editorial,workshop,dimension,toolChange,trends,filter,stages,quality,week,transport});


  const delivery=(name,item)=>['一张示例登记单上，需要 10 份'+item+'。逐段调整“已发出、已接收、已分到”三个累计量，先检查同一批记录能否衔接，再观察缺口。',[R('发出',0,12,10,'份'),R('接收',0,12,8,'份'),R('分到',0,12,6,'份')],([a,b,c])=>{
    const good=a>=b&&b>=c;
    return [head(name+' · 需 10 份'+item)+repeat(3,i=>{
      const y=65+47*i,n=[a,b,c][i],x=i===0||n<=[a,b][i-1];
      return tag(48,y,['发出','接收','分到'][i],74,sky)+repeat(12,j=>tap(i,j+1,rect(94+j*18,y-11,15,22,j<n?x?[blue,teal,leaf][i]:orange:fog,3)))+
        words(330,y+5,n,45);
    })+line(272,43,272,178,rose,2,'5 4'),
      '发出 '+a+'、接收 '+b+'、分到 '+c+'。'+(good?'途中 '+(a-b)+' 份，已收未分 '+(b-c)+' 份。'+(c<10?'距离需求还差 '+(10-c)+' 份。':'数量达到示例需求，还需核对对象。'):'后一阶段超过前一阶段，请核对批次或漏记。')];
  }];
  const meal=()=>['每个小圆代表一份。参考同一情境下三次的取用和剩余，调整下次先取多少，再看能否按需添取。图中数量只用于减少浪费的练习。',[R('每次取',1,5,3,'份'),R('每次剩',0,5,1,'份'),R('下次先取',1,5,3,'份')],([a,b,n])=>{
    const fit=a>=b,used=a-b;
    return [head('取用与剩余 · 三次记录')+repeat(4,i=>{const x=48+i*88,q=i===3?n:a;
      return oval(x,96,42,44,paper,sea,2)+repeat(q,j=>dot(x+19*sin(j*72),95-19*cos(j*72),9,fit&&j>=used?clay:sand))+
        words(x,163,i===3?'下次先取':'第'+(i+1)+'次',82)})+
      words(180,189,fit?'浅色为用到 · 深色为可能剩余':'检查原记录',315),
      '取 '+a+' 份、剩 '+b+' 份，下次计划 '+n+' 份。'+(!fit?'剩余超过取用量，先核查。':'按三次相同用量估计，每次实际用 '+used+' 份。'+(n>used?'按此量还可能剩 '+(n-used)+' 份。':n<used?'若仍需要，可以再添。':'与记录相合，仍以当时实际需要为准。'))];
  }];
  const versions=(name,item,oldV,newV)=>['示例通知在周五公布，新安排下周一生效。拖动观察日期，再切换引用的版本。看“已公布”和“适用于当天”是否同时成立。',[R('事项发生日',0,4,2,'格'),C('核对版本',[oldV,newV],1)],([t,k])=>{
    const days=['周四','周五','周六','周日','下周一'],valid=t>=4?1:0;
    return [head(name+' · '+item+' · 引用'+[oldV,newV][k])+line(37,102,323,102,fog,5)+repeat(5,i=>tap(0,i,dot(37+i*71.5,102,8,i===t?rose:i===4?teal:blue)+words(37+i*71.5,138,days[i],66)))+
      tag(106,63,'公布',81,sky)+tag(304,63,'生效',78,mint)+line(108,77,108,93,blue,2)+line(323,77,323,93,teal,2)+track(0,t,4,37,178,286),
      days[t]+'发生。'+(t===0?'此时新安排尚未公布。':valid?'新安排开始生效。':'已公布，尚未生效。')+'所选“'+[oldV,newV][k]+'”'+(valid===k?'与题设时段相符。':'不匹配当天，核查生效时间。')];
  }];
  const requestTime=()=>['从示例 14 时的在线申请开始，拖动确认所用分钟，再改变是否另到现场。两个指标独立核对。',[R('确认用时',0,90,20,'分钟',5),R('现场次数',0,3,0,'次')],([n,k])=>{
    const end=(14+Math.floor(n/60))+':'+String(n%60).padStart(2,'0');
    return [head('服务记录 · 两种计量')+tag(78,61,'14:00 申请',130,sky)+arrow(149,61,205,61,teal)+tag(275,61,end+' 确认',132,mint)+
      repeat(3,i=>tap(1,k===i+1?i:i+1,fade(i<k?1:.24,house(91+89*i,138,1.27,clay))))+words(180,155,'现场 '+k+' 次')+track(0,n,90),
      '14:00 到 '+end+'，相差 '+n+' 分钟。到场 '+k+' 次。'+(k?'现场记录需另计。':'没有到场也可能用去办理时间。')];
  }];
  const opportunities=(name,what)=>['甲周有 5 次机会，做到 4 次。改变乙周机会数与做到的次数，核对每次记录，再决定能否比较总数和占比。',[R('乙周机会',0,8,2,'次'),R('乙周做到',0,8,2,'次')],([n,k])=>{
    const valid=k<=n;
    return [head(name+' · '+what)+repeat(2,i=>{const y=78+54*i,t=i?n:5,d=i?k:4;return tag(48,y,i?'乙周':'甲周',75,sky)+repeat(8,j=>dot(104+27*j,y,10,j<t?j<d?teal:peach:j<d?rose:fog))+
      words(325,y+5,d+'/'+t,52)})+track(0,n,8),
      '甲周 4 / 5 = 80%。乙周 '+k+' / '+n+'。'+(!valid?'做到次数超过机会，需复核。':!n?'没有机会记录，比例无法计算。':'乙周约 '+fmt(k*100/n)+'%。'+(n===5?'机会相同，可同时比较次数。':'机会数不同，不能只看完成次数。'))];
  }];
  const issues=(name,all,subset,unit)=>['拖动总体数和其中一类记录数。小格代表一'+unit+'，逐项核对能否把“'+subset+'”和“'+all+'”互换。',[R(all,0,36,30,unit),R(subset,0,36,4,unit)],([n,k])=>{
    return [head(name)+repeat(36,i=>rect(24+i%9*20,51+Math.floor(i/9)*26,16,21,i<k?i<n?orange:rose:i<n?teal:fog,3))+
      tag(276,77,all+' '+n,135,mint)+tag(276,123,subset+' '+k,135,peach)+track(1,k,36),
      all+' '+n+unit+'，'+subset+' '+k+unit+'。'+(k>n?'子集不能大于总量。':!n?'没有样本，无法计算占比。':'其余 '+(n-k)+unit+'，该类在本批中约占 '+fmt(k*100/n)+'%。')];
  }];
  const mapPoints=(name,features)=>['在上北下南的示意图上切换参照物和观察对象。顺着箭头从参照物读向对象，再互换两者。只表示相对方位，不绘行政边界或比例尺。',[C('参照物',features,name==='山与河'?2:1),C('观察对象',features)],([a,b])=>{
    const x=[83,261,83],y=[78,78,144],dx=x[b]-x[a],dy=y[b]-y[a],len=Math.hypot(dx,dy)||1,dir=(dx>0?'东':dx<0?'西':'')+(dy>0?'南':dy<0?'北':'');
    return [head(name)+frame(29,45,292,136,8,4)+arrow(331,102,331,70,rose,2)+words(331,61,'北',32,rose)+
      (a===b?'':arrow(x[a]+dx/len*18,y[a]+dy/len*18,x[b]-dx/len*18,y[b]-dy/len*18,ocean,3))+
      repeat(3,i=>tap(1,i,pin(x[i],y[i],a===i?blue:b===i?rose:slate)+tag(x[i],y[i]+(i===2?24:-23),features[i],119,i===a?sky:i===b?peach:paper))),
      '以'+features[a]+'为参照，观察'+features[b]+'。'+(a===b?'两次选择同一位置。':'目标位于参照点的'+dir+'方向。')];
  }];
  const boundary=()=>['图中绿色、浅黄色为陆地，蓝色为海面。切换两组地点，再隐藏陆地界线提示。对照实际是否有共同陆地边界。以下均为虚构区域。',[C('地点组合',['甲与乙','甲与丙','乙与丙']),C('辅助线',['不显示','显示'],1)],([n,k])=>[
    head('相邻与相望 · 示意')+rect(0,41,360,159,sky,0)+path('M19 56Q64 44 121 57L109 109L133 153Q48 181 26 146Z',leaf)+
    path('M121 57Q217 53 204 128L188 148L133 153L109 109Z',sand)+path('M283 57Q342 43 338 100L324 146Q248 164 262 109Z',mint)+
    (k?path('M121 57L109 109L133 153','none',rose,3):'')+repeat(3,i=>tap(0,i,tag([66,165,302][i],110,label(i),53,[2,1,0][i]===n?paper:ocean,[2,1,0][i]===n?ink:paper)))+
    words(180,186,k?'红线标出共同陆地边界':'按陆地与海面位置判断',317),
    ['甲与乙有共同陆地边界。','甲与丙之间有海面。','乙与丙隔海相望。'][n]+(k?'红线用于核对。':'界线提示已隐藏。')]];
  const symbols=(name,item,area)=>['点图上的点标记、色块或编号，再切换图例和对照表。不同符号对应的地理对象和能核对的内容不同。图中均为虚构位置。',[C('符号',['点','色块','编号'],2),C('索引',['未查','查图例','查编号表'])],([n,k])=>{
    const ok=n===2?k===2:k===1;
    return [head(name)+rect(12,46,183,143,sky,6)+path('M22 59L126 52L176 104L122 164L31 177Z',lime)+tap(0,1,path('M25 63L98 65L77 118L32 121Z',peach,n===1?rose:clay,2))+
      tap(0,0,pin(137,105,n===0?rose:teal))+tap(0,2,dot(86,146,17,n===2?ocean:slate)+words(86,151,'③',26,paper))+
      repeat(3,j=>tap(1,j,tag(270,69+47*j,j===0?'先看地图':j===1?'点与色块':'③ 校园丙',145,k===j?mint:paper))),
      '选中'+['点','色块','编号③'][n]+'。'+(ok?'能核对为'+[item,area,'校园丙'][n]+'。':'需查'+(n===2?'编号对照表。':'对应图例。'))];
  }];
  const receipt=(name,product,price,claim)=>['打开模拟小票和当时的照片，锁定要核对的一件事。图中不用真实消费信息。请判断还缺哪种资料。',[C('票据',['收起','打开'],1),C('照片',['收起','打开']),C('待查',['交易金额','照片所见',claim])],([a,b,k])=>[
    head(name)+tap(0,1-a,slip(15,43,155,105,a)+words(95,69,a?'本次购买':'收起的小票',128)+words(95,104,a?product:'···',130)+words(95,132,a?price+' 元':'待查',130))+
    tap(1,1-b,rect(189,43,155,105,b?sky:fog,7)+fade(b?1:.18,rect(223,65,86,53,sand,7,clay,2)+path('M265 65L255 82L271 93L267 104','none',earth,3))+
      words(266,138,b?'表面有痕迹':'待查照片',125))+
    choose(['金额','所见','另行查证'],k,2),
    '已打开 '+(a+b)+' 份材料，'+(k===0?a?'小票记载 '+product+' '+price+' 元。':'金额需要查小票。':k===1?b?'照片只能说明当时可见的表面痕迹。':'请打开照片核对当时所见。':'“'+claim+'”不能由这两份材料单独认定。')]];
  const sourceCheck=(name,topic,original,retold,field)=>['把转述和公开原件对齐。先确定是否找到了原件，再点选需要核对的字段，比较照抄转述和保留原有范围。',[C('原件',['未找到','已找到']),C('转述版本',['收到的说法','按原件修订']),C('字段',['主题',field],1)],([a,b,k])=>{
    const one=k?original:topic,two=k?retold:topic;
    return [head(name)+tap(0,1-a,tag(68,73,'原有资料',110,a?mint:fog)+tag(232,73,a?one:'尚待核对',211,a?paper:fog))+
      tap(1,1-b,tag(68,124,'当前转述',110,b?mint:sky)+tag(232,124,b?a?one:'须先查原件':two,211,b&&a?mint:peach))+
      choose(['主题',field],k,2),
      (k?field:'主题')+' · '+(b?'修订版':'收到的说法')+'。'+(!a?'原件待查，不能确认。':b?'已按本栏原有范围修订。':one===two?'这一栏一致，再核另一栏。':'原资料为“'+one+'”，与“'+two+'”不同。')];
  }];
  const claimMap=(name,scene,a,b,c)=>['拆开一条观察记录。切换来源和转述语气，对照能直接看到的事实、他人所说和仍待核实的推测。',[C('来源',['直接观察','听人说','个人推测']),C('写法',['写成事实','保留来源'])],([i,j])=>{
    const messages=[a,b,c],pref=['观察到','受访者说','还要查证'];
    return [head(name)+avatar(44,82,teal)+bubble(194,79,scene,225,0,mint)+
      tag(180,131,(j?pref[i]+' · ':'')+messages[i],322,!j&&i?peach:paper)+choose(['观察','转述','推测'],i,0),
      (j?'保留来源':'未附来源')+'，记录“'+messages[i]+'”。'+(i===0?'限于本次观察。':!j?'若直接写成事实，会丢掉'+(i===1?'消息来源。':'不确定性。'):i===1?'保留说话来源，再另找记录核实。':'保留待查状态，不能直接下结论。')];
  }];
  register([
    ["revise-an-idea-using-observations","用观察记录检查一个想法","先提出可以观察的问题，保留真实记录，再看记录是否支持原来的判断。",'sample','找指定页','页',5,3],
    ["choose-a-responsible-online-response","有分歧时核消息、讲理由并保护他人","转发前要看来源和事实，发表不同意见时说清理由，照顾他人的隐私。",'talk','有分歧的消息','我听到两种说法','能一起看原通知吗','先不传个人信息'],
    ["compare-life-before-and-after-by-a-common-measure","用同类记录比较生活条件的变化","比较要说清时间、地点和同一方面的具体变化，从记录能说明的范围作结论。",'oneFactor','洗漱条件',['家庭','年份','设施'],[['同一家','其他家'],['过去','现在'],['取水较远','接通自来水']],[0,1,1]],
    ["disaster-help-follows-observed-needs","用现场需要和送达记录判断救助是否到位","救助中，需求、仓库发出、目的地接收和分配给人是不同阶段。逐项核对，才能发现遗漏和补充需求。",'delivery','救助核查','物资'],
    ["match-peoples-army-names-to-periods","按年代辨认人民军队称谓与服务记录","长征、抗日战争、解放战争中的队伍称谓和后来国际维和任务各有具体历史背景。标注年代和任务有助于准确叙述史实。",'chronicle','军队资料','1949年','中国人民解放军','1950年10月','中国人民志愿军','每人全部经历'],
    ["founding-state-evidence-and-scope","依据1949年材料解释国家成立的历史节点","用同期记录核对新中国成立的日期、宣告和国家层面变化。将后续建设及改革的成果归入各自阶段。",'chronicle','国家成立','1949年10月','开国大典','1954年','第一部宪法','全部制度细节'],
    ["choose-a-digital-viewing-function-for-a-specific-task","根据观看任务选择数字媒介的功能","先看内容已经保存、正在播放还是错过了，再看谁要观看和怎样查看细节。回看、暂停和投屏分别能解决不同的问题。",'branches','观看功能',['回看','暂停','投屏'],[['错过已保存节目',1],['看清细节',2],['多人共看',3]]],
    ["check-product-labels-against-a-specific-buying-need","把购买需要与商品标签上的信息逐项核对","明确所需的规格、用量、保存方式或使用条件，再看标签是否满足。醒目的宣传词不能替代适用条件。",'filter','购物标签',['红豆500克','红豆250克','绿豆500克'],'红豆',[0,1],'五百克',[0,2],0],
    ["prevent-food-waste-by-adjusting-portions-to-observed-need","根据实际食量和剩余记录调整下一次取餐","先找出食物在哪一步被多取或多备，再调整分量或准备数量。比较调整前后的剩余量，看看措施是否有效。",'meal','取餐'],
    ["plan-reciprocal-contributions-to-a-student-exchange","设计跨地区学生交流中共同制作、核对和反馈的环节","共同任务要给各方表达和作决定的机会。为作品保留核对来源、纠正误解和反馈修改的环节，可以看出交流如何发生。",'relay','共同制作','协商分工','汇集作品','跨组核对','反馈修订'],
    ["check-whether-a-registration-field-is-needed","按活动用途逐栏判断需要提供的信息","同一张表内的栏目不一定都与活动有关。先判断主办方用这项信息做什么，再与家长商量填写范围。",'scope','活动栏目','课堂表格','公开活动名称','分组所需信息','无关个人资料'],
    ["separate-witness-observation-from-inference","在事件记录中分清亲眼所见、转述和推测","按人和时间拆开经过。看见结果并不等于看见原因；记录他人说明时，标明信息来自谁，方便继续核对。把亲眼所见、他人转述和个人猜测分开，有助于公平了解情况，也能避免给同伴贴标签。",'claimMap','消息来源','课间看见操场有人','有人排队','有同学说是比赛','可能在排练'],
    ["tell-a-model-display-from-a-dated-technology-use-record","区别科技展品的模型和实际使用资料","模型适合展示结构或原理。研究某项技术何时用于某地，可查看标明时间、地点及用途的运行资料。复原模型的制作年份、历史设备的投入使用年份要分开标记。缺少运行记录时要公开说明资料缺口。",'archive','科技展品','模型','展示结构','使用记录','实际用途','所有性能达标'],
    ["ask-a-clear-question-with-relevant-facts-in-a-consultation","把求助里的已知经过整理成一个可核查的问题","咨询时应有条理地说明事实和不确定之处，再问怎样核对依据或下一步可以找谁了解。没有必要在公开的地方披露同学的隐私。",'records','求助问题',['已知','待查','请求'],'已提交材料','是否收到','请核对受理记录'],
    ["distinguish-a-guiding-status-statement-from-a-dated-visit-record","分开指导地位表述与一次具体考察的记录","同一页可以同时包含关于指导地位的陈述、文件记载和某次考察的事件记录。分类时看句子回答的是哪种问题；一次考察有自己的时间、地点和行动，不能代替说明指导地位的文字。",'table','表述与记录',['制度材料','考察材料'],['关注','证据'],[['指导地位','文件表述'],['市场走访','活动记载']],0,0,'固定一个栏目再换一行。'],
    ["choose-a-rule-version-by-its-effective-date","按施行日期核对规则版本与判断依据","同一事项的规则会随时间调整。比较各版的施行日，找到事项发生时已经生效的最新一版，再查该版的对象和条件。发布日期与施行日期可能不同。核对事项日期、适用范围和生效条款，向当事人说明判断理由。",'versions','新旧规则','社团借用','旧版','新版'],
    ["sort-premeeting-feedback-by-agenda-and-verify-its-basis","按议题整理会前意见并标出待查事实","先按会议通知中的议题分类。每条记录写清希望改变什么、为什么，再把引用的消息或估计标为已查或待查。涉及两项的意见可对应两个议题，并在记录里交代关联。",'records','会前意见',['议题','意见','待查'],'图书角开放','建议延时','放学后人数'],
    ["check-service-duration-and-in-person-visit-count-separately","分别核对办事用时和到场次数","办事用时来自明确的开始和完成时间，到场次数来自每次本人到场的记录。比较同一服务前后的记录，要让用时的起止含义一致，再分别核对两项，说明证据覆盖了哪个案例。",'requestTime','在线办理'],
    ["match-public-documents-and-interviews-to-research-questions","按调查问题配对公开资料和访谈记录","先写清调查问题。想查公开的通用安排，找发布方和适用日期明确的原文。想了解某一回怎样处理，可看经整理的访谈记录，再同当日记录核对。报告写明资料支持的时间、对象和范围。",'table','调查资料',['通常安排','一次经历'],['首查','再核'],[['原始通知','有效日期'],['访谈记录','当日资料']],0,0,'固定一个栏目再换一行。'],
    ["filter-online-reading-for-a-task-without-narrowing-to-one-view","做网络调查时筛掉无关信息并保留有依据的不同观点","与问题有关，比是不是赞成我的看法更重要。筛选可减少无关内容带来的干扰。对有依据的不同意见，保留出处，再依共同的问题核对。",'filter','网络调查',['有据赞同','有据反对','题外消息'],'与问题相关',[0,1],'有来源可查',[0,1,2],0],
    ["find-the-unsupported-stage-in-a-public-class-decision","从公开记录找出班级决定中缺少说明的一步","讨论记录可以显示提议和参与过程。正式公布的通过方案及生效日期才能补上最终决定。",'relay','班级决定','提议记录','讨论记录','正式方案','生效时间'],
    ["audit-public-legislative-comment-counts-and-time-windows","在立法征求意见表中分别核对人数、条数和时段","第70页用中国人大网的法律草案征求意见表并列草案名称、起止日期、参与人数和意见条数。题组围绕两类计数与同一草案的时窗。",'records','征求意见',['参加人数','建议条数','时段'],'示例36人','示例52条','核对征集期限'],
    ["recommend-a-law-for-an-environmental-problem-by-reading-its-purpose","按治理对象为生态文明栏选择资料","先认清条文涉及的对象、活动和适用条件，再写下文件出处和推荐理由。课本留出的栏目用于条文查读和分类。",'records','生态栏目',['治理对象','活动','出处'],'水环境','水体保护','相关规范原文'],
    ["read-a-legislation-progress-list-by-the-action-word","按行动记录区分制定与修改","先从原记录确定动作与文件对象，再把工作事项放入时间线。书名重复出现时，仍要分清两条记录是否说的是同一次工作。",'table','行动记录',['初次','之后'],['文件','动作'],[['同一文件','制定'],['同一文件','修改']],0,0,'固定一个栏目再换一行。'],
    ["separate-press-attendance-language-and-access-indicators","把新闻交流中的几个‘多’分成可核查指标","第33页经验栏用多个‘多’描述新闻采访变化，分别涉及记者或媒体数量、用中文提问者和可采访对象。媒体数量、参与人员和提问机会分别计数，公开交流应说明数据支持的结论。",'archive','发布会','媒体名册','参加媒体数','提问记录','提问次数','人人都能提问'],
    ["separate-a-local-celebration-record-from-a-formal-recognition-record","分别用活动记录与机构文书核对节庆交流","第34页并列伦敦春节活动、加利福尼亚州参议院的决议信息和巴黎市政厅广场的节庆装饰。",'table','节庆交流',['活动报道','机构文书'],['材料','可核'],[['伦敦春节','活动'],['加州决议','决议内容']],0,0,'固定一个栏目再换一行。'],
    ["verify-standards-participation-from-publisher-and-drafting-records","区分获奖消息、起草记录与标准发布状态","第48页探究栏从获奖故事引出参与国际标准制定，要求查阅资料确认参与的领域。获奖、参与起草和正式发布分别需要对应资料，判断合作角色要看实际参与环节。",'archive','标准进度','获奖公告','获得奖励','起草记录','参加起草','标准已经发布'],
    ["record-a-teaching-role-and-its-observable-effect","按交往场景、老师角色和可见影响填写师生记录","第38页给出交往场景、老师角色、对自己影响三列表，列举指导、组织、倾听和陪伴等角色。",'records','师生记录',['场景','老师角色','变化'],'讨论时','引导意见交流','更多同学发言'],
    ["match-an-online-service-to-an-observable-result","把在线服务的用途和完成标记对应起来","印刷第57页把线上购物、师生实时交流和远程操控等情境与用途配对。",'table','在线服务',['预约','查询'],['用途','完成标记'],[['预留时段','确认记录'],['了解进度','状态回显']],0,0,'固定一个栏目再换一行。'],
    ["recognize-a-promotional-placement-without-treating-it-as-verified-quality","从冠名和展示线索辨认推广并另核商品资料","印刷第63页以活动赠品、比赛冠名和影视商品出现示例隐含的推广方式，说明提高知名度是商业广告的一种目的。",'archive','推广线索','冠名记录','推广活动','商品标签','规格信息','所有人都适用'],
    ["report-a-classroom-gain-as-specific-feedback-to-a-teacher","把课堂收获说成老师能核对的一句话","第45页老师的话分别回应学生练习、答题和参与。题目让学生把感受换成课内可查看的反馈。",'records','课堂反馈',['学习内容','当堂任务','结果'],'查目录','找指定章节','独立找到'],
    ["match-a-school-history-date-to-the-event-shown","从校史记录把年份配给对应事件","第56页通过校史墙的有年份展项了解学校建校信息，再在班级介绍。尊重讲述者也要核查事实，暂时不能确认的内容应说明情况。",'sourceCheck','校史核对','新楼启用','2012年记录','2011年回忆','年份'],
    ["keep-campus-observations-and-each-groups-views-in-separate-columns","把校园调查的事实和两类看法分栏","第59页调查结果表把待改进的情况、同学的看法、老师的看法分别留栏。题中只判断材料应归入哪栏。",'records','校园走访',['观察','学生说法','教师说法'],'入口有队伍','等候较久','可试分流'],
    ["check-an-unconfirmed-school-announcement-before-sharing-it","把未经确认的校园消息写成可核对的提醒","课首把新生已发现的现象、从同学处听到的信息和个人期待放在同一组交流气泡中。",'claimMap','校园消息','观察到活动室正在布置','门口摆了展板','听说将办展览','也许下周开放'],
    ["respond-to-a-specific-critique-without-accepting-a-personal-label","核对针对做法的批评并指出人身标签","教材并列遇批评争辩、要求别人停止难听称呼等案例，讨论客观评价和合理维护。",'branches','评价核对',['行动提醒','人身标签'],[['日期漏写',1],['说人很笨',2],['图例未标',1]]],
    ["reconstruct-the-steps-before-claiming-a-partners-mistake-caused-a-setback","按经过核对自己负责的一步再判断原因","课文反思流程及课堂记录让学生先还原事情，再寻找自身的准备和配合是否影响结果。",'stages','责任核查',['还原经过','找到自己分工','另查原因']],
    ["compare-self-discipline-log-periods-using-the-same-number-of-opportunities","比较自律记录时把实践机会放到同一口径","原页通过两种标记叙述一个长期记录和反省的例子，适合延伸提示记录要可比较。",'opportunities','实践机会','图书复位'],
    ["fivefour4-class-match-a-service-goal-to-a-log-field","按班委服务内容设置能复核的记录栏","议题的跟进登记要同时给出内容和处理状态，才支持事实核查。",'records','班委服务',['时点','行动','反馈'],'周二','开放借阅角','借阅记录可查'],
    ["fivefour4-class-translate-two-different-reasons-into-a-shared-check","把不同的意见理由整理成两方案可共同核对的条件","同时核对离校与展示限制后，才有依据比较哪种安排两边都能实行。",'filter','安排筛选',['甲午间','乙放学','丙课堂'],'离校前',[0,2],'有展示场地',[0,1],0],
    ["fivefour4-class-post-decision-materials-with-stage-and-audience","把班务公开栏的预告、讨论记录和正式结果分阶段","公布确认日期和汇总可复查班级决策；与体现公开无关的私人细节无需公布。",'stages','班务公告',['会前预告','讨论记录','正式结果']],
    ["repeat-one-small-learning-step-after-feedback-and-compare-what-changed","收到提醒后重试一小步并核对哪里变好了","故事图用多次尝试和旁人的提醒体现坚持。",'relay','重试','发现卡点','听取提醒','重试一步','核对变化'],
    ["turn-a-big-curiosity-into-a-question-that-one-classroom-record-can-answer","把宽泛的好奇改成能用课堂记录回答的小问题","本页在学校与自然场景中鼓励提出问题，展示多种“问号”。",'records','课堂疑问',['问题','指标','记录'],'查书是否更快','同任务时间','两次计时'],
    ["compare-a-change-in-communication-under-a-shared-delivery-goal-and-condition","用同样的送达任务比较通信方式的变化","活动页从旧通信方式与常用新通信方式的对照说明科技对生活的改变。",'sample','通信送达','人',9,3],
    ["treat-an-imagined-story-and-an-evidence-question-as-different-kinds-of-discussion","读完想象故事后，另写一条能用资料检查的问题","课文用想象对话和科学解释相遇的情境，引导学生寻找可以查证的信息。",'records','想象与查证',['设想','问题','资料'],'深海居住','是否到过深海','探测记录'],
    ["fill-in-an-exhibit-card-with-a-name-a-use-and-a-verified-result","给科技展签分栏写名字、用途和一项有记录的贡献","活动用名称、用途、创新和贡献三栏整理科技介绍。",'records','科技展签',['名称','用途','记录'],'高速列车','运送旅客','通车资料'],
    ["read-a-team-record-to-distinguish-document-checking-observation-and-reasoning","从研究小组的任务记录辨不同贡献","本页并列科学家查阅资料、观察研究等不同工作，询问团队会怎样面对困难。",'together','研究合作','观察员记录变化','资料员核对来源','形成研究记录'],
    ["raise-a-checkable-disagreement-with-a-claim-without-attacking-the-speaker","发现资料不符时说出可核的疑点，并邀请共同复查","课文用研究人员从一处细节提出疑问的经历说明求实与质疑。",'talk','共同复核','两份资料年份不同','能一起查原件吗','我们对照日期'],
    ["state-how-you-learned-about-a-scientists-work-before-sharing-what-you-know","分享科学家工作时分清亲历、节目和书面资料","本页邀请同学说明是在哪里了解科学家的身影及其工作。",'branches','分享来源',['亲历','节目','书面'],[['自己参观',1],['观看访谈',2],['阅读传记',3]]],
    ["differentiate-purposeful-repeated-observation-from-simply-spending-a-long-time","用一组带同一观察项的连续记录说明专注","本页从童年观察故事归纳兴趣、专注和坚持的品质。",'week','连续观察','同一地点观察','次',1],
    ["ask-which-new-record-can-distinguish-two-accounts-of-the-same-observation","发现一种现象有两种解释时，找能分辨它们的记录","阅读资料从表面现象提出疑问，说明同一现象可能要靠进一步观察才能解释。",'oneFactor','蛙声记录',['地点','时段','时长'],[['同地','异地'],['中午','傍晚'],['十分钟','五分钟']],[0,1,1]],
    ["separate-verifiable-school-history-records-from-a-remembered-motto","给校史介绍卡保留资料出处并分开史实和校训含义","本页引导从校史墙等资料了解学校历史，并理解当前校训。将可核对的历史事件和个人感想分栏，发现转述有误时主动更正。",'archive','校史介绍','年表','发生时间','校训说明','寓意','全部师生想法'],
    ["describe-quiet-help-from-the-record-without-assigning-a-motive","用行动记录说明默默助人，不编造对方动机","本页用一则助人故事说明主动帮助与不求回报。",'archive','默默助人','现场记录','归还物品','使用者说法','解决困难','全部内心活动'],
    ["distinguish-who-issued-a-safety-record-from-what-it-covers","用发布者和对象分辨安全资料能说明的范围","本页介绍不同主体围绕未成年人成长做了哪些保障。",'records','安全资料',['发布者','对象','范围'],'学校','本校学生','当次活动'],
    ["read-which-travel-context-a-paper-reminder-covers-without-planning-a-route","用方式和情境为出行资料选择对应栏目","本页将不同出行方式及条件的安全信息放在一起比较。",'branches','出行资料',['步行','乘车','都有'],[['步行记录',1],['乘车登记',2],['两种并列',3]]],
    ["keep-a-transport-image-observation-apart-from-an-unverified-conclusion","区分出行示意图中看得见的信息和需另查的结论","本页要求从两幅出行情境图发现已呈现的线索，再讨论判断。",'archive','出行示意','图例','路线类别','点位','标注地点','实际通行状况'],
    ["read-a-water-area-signage-map-by-its-provided-labels","用说明图的文字区分水域标签和已知管理信息","本页将正规场所和不同环境的活动情境并放，引导辨认活动条件。",'table','场所与管理',['甲点','乙点'],['名称','信息'],[['场馆','资料已收'],['景观水池','说明未收']],0,0,'固定一个栏目再换一行。'],
    ["check-place-and-event-fields-in-a-fictional-information-card","核对纸面信息卡的地点和事项栏目是否齐全","本页要求信息表达具体，可提取明确地点、已知事项与缺失字段的阅读能力。",'checkList','信息卡核对',['地点明确','事项清楚','已知事实'],[1,0,1]],
    ["keep-a-safety-map-label-source-and-revision-date-together","用图例和更新日期核查展览平面图资料是否还需补证","本页要求在不同场所查阅相应的平面信息，先定位符号与信息来源。",'archive','展区变动','去年图','旧版位置','新海报','布置调整','现在所有位置'],
    ["write-a-feeling-note-with-a-situation-and-an-observable-effect","用一件事、一个感受及其影响写完整记录","活动园的情绪卡将感受、出现情境和影响分栏，用于认识日常情绪。",'records','个人记录',['事件','感受','影响'],'同伴帮忙','很感动','我也愿意帮助别人'],
    ["prepare-a-purpose-question-for-a-trusted-adult-about-an-extra-field","写明多出的栏目，请熟悉活动的大人帮忙核对","原页通过信息采集表讨论对栏目有疑问时请可信成人协助。题纸只列虚构的班级材料用途。",'talk','多出的栏目','这栏用途不清楚','请家人帮忙看看好吗','先问活动负责人'],
    ["accept-specific-corrections-without-agreeing-to-a-hurtful-label","接受有依据的修改意见并拒绝贬低性的称呼","同一句话里可能既有能核实的提醒，也有伤人的评价。检查提醒说的事，再说明希望对方怎样提意见。",'twoWay','接受与拒绝','你提醒我漏了一栏','被叫笨蛋很难过','请只说要改的地方'],
    ["distinguish-time-on-task-from-repeated-checks-in-a-work-record","从工作记录中分辨持续投入和反复核对","有的记录说明一次工作持续了很久，有的记录说明同一任务要反复检查。介绍劳动者的辛苦时，用看得见的细节说明。",'table','工作记录',['持续投入','反复核对'],['记录','说明'],[['起止时间','用时'],['检查遍数','次数']],0,0,'固定一个栏目再换一行。'],
    ["keep-online-survey-duration-apart-from-use","把上网调查中的用时和用途分栏填写","上网做什么和用了多久是两个问题。同一个人可以有几种用途，合计时间时要看活动有没有重叠。",'records','上网调查',['统计时间','用时','用途'],'示例周三','二十分钟','查阅资料'],
    ["separate-ad-placement-from-promoted-item","区分广告出现的地方和它推广的东西","记录一条广告时，先写在哪里看到，再写它希望人们关注什么。相同商品可以在不同地方出现。",'table','广告线索',['甲','乙'],['出现位置','推广对象'],[['赛场','饮料'],['杂志','文具']],0,0,'固定一个栏目再换一行。'],
    ["separate-interview-source-from-field-observation","区分调查中的现场发现和受访者解释","调查报告里要说清楚哪件事是自己观察到的，哪种解释来自受访者。解释是否适用于这一次，还可以继续查证。",'claimMap','田边观察','田边看到包装','有废包装','受访者说可能是风吹的','也可能来自别处'],
    ["distinguish-land-border-from-across-sea-on-map","依据图例区分陆地相邻和隔海相望","两地在图上看起来近，还要查中间是陆地边界还是海域。只凭名称挨得近不能判断两地接壤。",'boundary','边界'],
    ["pep-eight-upper-learning","从成长记录辨认社会交往中学来的本领","反复分工与倾听练习帮助她学会合作。",'chronicle','交往学习','早期','跟同伴学整理','后来','独立整理','每项都能完成'],
    ["pep-eight-upper-interaction","辨认远程传播和实时双向交往的不同证据","网络让异地交流成为可能，留言和回复的时间说明这次是异步交往。",'table','线上交流',['实时','异步'],['记录','证据'],[['同时对话','即时回应'],['留言','次日回复']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-morality-law","从依据区分道德倡议和法律规范","共同维护秩序的行为规范可以有不同来源和约束方式。",'archive','规范来源','倡议书','道德倡导','法律文本','法律规范','倡议即法律'],
    ["pep-eight-upper-conduct","区分对行为的道德评价和依据规范作出的处理","公众评价不能代替案例中有关部门依据条文作出的处理。",'table','评价与处理',['道德评价','规范处理'],['关注','依据'],[['行为影响','是非标准'],['责任','相关规范']],0,0,'固定一个栏目再换一行。'],
    ["pep-eight-upper-consultation","把争议中的诉求整理成基于事实的咨询问题","带着事实、争点和原文求教，能让讨论回到依据。",'records','咨询请求',['争议','证据','待问'],'商品缺件','订单与照片','如何核对处理'],
    ["pep-eight-upper-succession","从代际接续的事实理解长期履行公共职责","分别交代来源和人物，才能让代际传承有事实依据。",'chronicle','公共职责','上一代','参与值守','后一代','接力服务','全部任职年限'],
    ["civilian-experience-scope","用普通人的生活记录理解和平的价值","阅读战争时期的回忆与图片时，可从上学、居住和家庭联系受到的影响理解和平的意义。个人经历与整体统计各有范围。",'archive','和平生活','个人回忆','求学受到影响','历史照片','房屋受损','全国受影响人数'],
    ["message-claim-source","把网络消息声称的事与原发布者的通知对照","教材用生活故事提醒同学，网络信息未必都可靠。先弄清消息到底说了什么，再请可信的大人一起查对应的原通知。",'sourceCheck','网络消息','开放安排','本周三下午','每周三下午','适用时间'],
    ["varied-market-record","从菜篮记录看出食物种类多","教材通过超市和家庭餐桌介绍食物选择的丰富。种植、运输和销售让不同地方的食物来到餐桌。自己也可以承担择菜、摆碗筷等力所能及的任务。",'branches','菜篮分类',['粮食','蔬菜','水果'],[['大米',1],['白菜',2],['苹果',3]]],
    ["area-and-population-table","区分历史资料表中的人口栏和土地面积栏","教材用表格呈现解放战争初期的人口和土地面积等不同资料。人口、面积是不同方面的背景资料。理解历史发展还需结合人民支持、实际行动和后来发生的事件。",'table','背景资料',['人口','土地'],['计量对象','单位'],[['人数','人'],['面积','平方千米']],0,0,'固定一个栏目再换一行。'],
    ["check-facts-before-conclusion","用接近实际的记录检验自己的判断","课文用实事求是说明要了解实际情况，再探求其中的道理。实事求是要求从实际出发，了解事实并分析原因。发现反例时，先检查原来判断的适用范围。",'oneFactor','现场检验',['地点','时段','数量'],[['同一入口','另一处'],['同时段','不同时段'],['预估十人','实际八人']],[0,0,1]],
    ["satellite-firsts","读出东方红一号资料中首次成就的范围","图片和图注记述我国第一颗人造地球卫星东方红一号。",'sourceCheck','东方红一号','人造地球卫星','我国第一颗','世界第一颗','首次范围'],
    ["hosting-and-visits","区分国际盛会的举办地和参加者资料","页面并列2008年北京夏季奥运会与2010年上海世博会，并介绍交流活动。举办地点说明盛会在哪里举行，参与者和共同活动才有助于说明各国如何交流、相互学习。",'table','国际盛会',['2008年','2010年'],['地点','活动'],[['北京','夏季奥运会'],['上海','世界博览会']],0,0,'固定一个栏目再换一行。'],
    ["changes-and-continuities","听港澳居民讲述时分别记录变化与延续","活动园请学生从居民叙述中寻找回归后的变与不变。",'records','居民讲述',['来源','变化','延续'],'访谈记录','交通更加方便','仍保留原有习惯'],
    ["newspaper-source-card","给历史报纸中的公开文告制作资料卡","本页结合报纸图介绍1979年发表的《告台湾同胞书》。1979年发表的《告台湾同胞书》提出两岸交流的主张。了解交往进程时应把文告内容和随后实际发生的往来分别查证。",'records','史料卡',['名称','时间','性质'],'告台湾同胞书','1979年','公开文告'],
    ["wish-or-achievement","在采访记录中分清已经实现的愿望和新期待","活动园用社区球场等生活实例讨论哪些期待已经实现、哪些还是愿望。",'table','采访记录',['过去愿望','新期待'],['状态','示例'],[['已实现','通车'],['尚期待','增设站点']],0,0,'固定一个栏目再换一行。'],
    ["track-keep-going","看一周的实际记录说自己坚持了几天","记录表从周一排到周日，还有给自己评价的地方。",'week','坚持天数','练习记录','次',1],
    ["resolve-dispute-facts","把生活分歧改写成可以核查的请求","遇到分歧，可以先说清约定、发生的事情和希望核对的地方，再与可信成人一起寻找合适的帮助。",'talk','核对请求','等候次序有分歧','能看登记单吗','一起核对到达时间'],
    ["message-before-forward","在转述公共消息前核对来源与适用范围","对可能影响大家行动的消息，先看发布者、日期和涉及的地点。收到来历不明或截掉日期的截图，不要自行添上结论到处传播。",'sourceCheck','公共消息','活动通知','本校报名同学','全部市民','适用对象'],
    ["record-review-stage","根据审查记录分清审查范围与发现的问题","阅读备案审查事例时，分清涉及地区数、文件数、发现问题的条款和后续处理。",'issues','审查记录','已检查','问题材料','份'],
    ["heritage-conduct","从文物保护材料区分行为要求和责任依据","读保护文物的材料，应区分参观提示、法律条文和具体事件记录。它们能证明的事情各不相同。",'table','文物保护',['行为要求','责任依据'],['内容','作用'],[['不得刻画','规范行为'],['责任规定','核对依据']],0,0,'固定一个栏目再换一行。'],
    ["online-criticism-scope","从网络评论中区分作品评价与对个人的侵扰","讨论网络表达时，分开看对作品的具体意见、针对个人的侮辱和未经允许公开私人信息等行为。",'branches','评论边界',['作品评价','个人侵扰'],[['画面偏暗',1],['辱骂作者',2],['公开隐私',2]]],
    ["service-guide-check","核对政务办事指南的发布机关、地区和时效","教材以办理证件为例展示行政服务。整理指南时，应分清示例材料和当地现行公开说明。",'sourceCheck','办事指南','服务说明','本区本年度','各地长期','地区与有效期'],
    ["law-and-moral-comment","分开整理法律评价和道德评价的依据","分析公开案例时，区分裁判文书认定的事实、裁判结果与读者的价值判断。",'table','两类依据',['法律','道德'],['资料','问题'],[['规范条文','是否符合规定'],['行动影响','是否妥当']],0,0,'固定一个栏目再换一行。'],
    ["growth-source-choice","按提供者和依据选择成长知识来源","遇到青春期成长疑问时，可以借助学校提供的正规读物或请可信赖的成年人帮助解答，谨慎对待来历不明的信息。",'archive','成长知识','提供者说明','信息来源','课程资料','依据','传言一定正确'],
    ["encouragement-postcard","在鼓励卡中写出具体依据和可尝试的下一步","给伙伴鼓励时，可以回忆对方做成的一件事，再写一个能够继续尝试的小建议，让信心有所依托。",'records','鼓励卡',['事件','进步','下一步'],'主动试讲','开始敢表达','练习停顿'],
    ["property-case-source-check","把案例中的行为事实与评价依据分栏记录","讨论生活中的规则问题时，要先说清发生了什么，再查找与该行为相对应的依据。未经核实的猜测不能当成已有事实。",'records','案例记录',['行为','影响','评价依据'],'随手乱放','妨碍通行','场地规则'],
    ["case-comparison-limits","比较案例时找出影响结论的事实差别","两个案例的简短标题相近，不代表具体情节和后果相同。应把题中已给事实与依据逐项对照，保留还不能确定的地方。",'oneFactor','案例差别',['主体','行为','后果'],[['同一主体','其他主体'],['已交付','未交付'],['无损坏','有损坏']],[0,1,1]],
    ["middle-school-growth-themes","按成长主题为初中第一份记录选材","新阶段的成长可以从认识自己、学会学习和追寻梦想等角度观察。挑选事例时，要看材料中哪个行动最能支持主题。",'filter','成长选材',['首次发言','第一次值日','天气资料'],'亲身参与',[0,1],'重点讲表达',[0],0],
    ["habit-calendar-distinction","用真实日期记录规律生活中的完成情况","培养习惯可借助日历记录实际行动。计划参加、实际参加和临时调整需要分开填写，方便回顾执行情况。",'week','日期记录','按计划整理','次',1],
    ["life-stories-source-labels","给书中片段访谈和亲身经历标明来源","分享生命故事时，应说清哪些来自阅读，哪些是听别人讲述，哪些属于本人亲历。准确交代来源有助于尊重原讲述者。把阅读感受和亲身经历分开，再说明自己愿意做什么、能给谁带来帮助。",'branches','资料出处',['书中','访谈','亲身'],[['页码摘录',1],['受访者原话',2],['亲自所见',3]]],
    ["question-habits","用一周的记录检查自己怎样解决疑问","检查提问习惯时，可记下自己产生了什么问题、请教过谁、查过什么，以及哪些问题还没有解决。",'week','解决疑问','解决问题','个',2],
    ["achievement-card","给我国的科技成就配上用途和出处","介绍科技成就，可以挑一项自己听说过的新成果，说清名称、实际用途和消息来源，方便同学核对。",'records','科技成就',['名称','用途','来源'],'卫星导航','辅助定位','成果介绍'],
    ["reasonable-doubt","提出不同看法时说出依据并愿意核对","敢于质疑也要尊重别人。指出疑问对应的资料，再一起查对，比只说对方错了更有用。",'talk','复查观点','两条记录不一致','愿意对照原件吗','再看日期和范围'],
    ["travel-note","把步行上学的图文信息对应到出行情境","阅读出行材料时，应先辨认图中人物怎样出行，再把标志、地点和相应的说明文字联系起来。",'table','出行资料',['步行','乘车'],['图片','情境'],[['人行道','步行到校'],['车站','等车']],0,0,'固定一个栏目再换一行。'],
    ["swimming-material","分清水上活动资料里的场所名称和管理信息","整理游泳主题材料时，可以分别查找活动地点、活动时间、管理人员等文字。没有提供的情况留待核实。",'sourceCheck','场馆时间','游泳馆通知','去年开放时间','今年照旧','有效时间'],
    ["notice-or-event","在防火主题材料中区分温馨提示和事实记录","阅读校园防火主题材料，可以把平时的提醒与活动中实际看见的事情分开，写观察记录时要有事实依据。",'branches','防火材料',['提醒','记录'],[['请注意提示',1],['演练已完成',2],['活动有签到',2]]],
    ["help-message-details","核对求助情境里地点和事情是否说清","在课堂模拟对话中，听一听说话的人有没有讲清地点和事情，再找出哪一项还没有说明白。",'checkList','求助表达',['地点','事情','需要帮助'],[1,1,0]],
    ["visit-track-records","从走访记录还原居民需求与回应","把走访记事按访问对象、实际困难、商量的办法整理，才能看出交流是否围绕当地居民的具体生活。",'relay','走访记录','居民困难','记录原意','部门回应','再访确认'],
    ["oral-history-interview","核对网络留言、寻访记录与讲述人原意","网络留言可以启发访谈问题，不能替代当事人的经历。整理寻访结果要区分原话、转述和个人理解。",'archive','寻访依据','网络留言','访谈线索','讲述记录','当事人原意','全部人的经历'],
    ["era-unit-map","用时代、理论和成就三个问题组织单元资料","整理单元导语时，可以分别提问处在什么时期、用什么思想解释实践、取得了哪些成果，按问题归类。",'records','单元资料',['时代','理论','成就'],'关键事件','理论文件','成果记录'],
    ["ownership-and-distribution","从企业资料区分所有制与分配问题","讨论基本经济制度时，可分别追问生产资料归谁所有、收入怎样分配以及资源怎样配置，避免混淆不同层次。",'table','企业资料',['所有制','分配'],['关注','证据'],[['归谁所有','产权记录'],['如何取得','收益依据']],0,0,'固定一个栏目再换一行。'],
    ["cliff-village-stages","用出行和安置资料梳理山村生活变化的阶段","整理悬崖村的材料，要把原有出行困难、改造通道和后来搬迁安置分开，辨认不同措施回应的需要。",'chronicle','山村变化','先','钢梯替代藤梯','后','部分居民搬迁','全部村民搬迁'],
    ["modernization-survey","区分现代化调查中的愿望和现实体验","居民的回答可能描述眼前的便利，也可能表达对未来的期待。分类时要保留时间词和受访人范围。",'table','现代化调查',['当前','将来'],['原话示例','性质'],[['现在方便','实际体验'],['希望延长','未来愿望']],0,0,'固定一个栏目再换一行。'],
    ["long-term-effort","用多个时期的工作记录解释长期奋斗","阅读追梦人物小传时，可以按时间标出最初愿望、坚持做过的事和取得的进展，让长期奋斗有具体事实支持。",'chronicle','连续工作','早期','开始工作','后期','持续改进','每日全部安排'],
    ["global-classroom-turning-point","在一天的流水记录中优先挑出值得追问的转折","一天中的许多小事都能回顾。挑选反思材料时，可以先圈出一次出乎预料的变化，追问当时做了什么。",'records','关键转折',['原安排','转折','追问'],'参加活动','临时延期','为什么改变'],
    ["global-classroom-oracle-record","用不同来源的线索介绍殷墟的历史价值","读殷墟介绍时，分别找出地名、古代遗存和近代列入名录的日期。不同年代的线索帮助我们理解同一处遗产的价值。",'chronicle','殷墟资料','商代晚期','都城遗址','2006年','列入世界遗产名录','全部出土物年代'],
    ["global-classroom-curious-note","把科普参观的好奇心写成能够查证的问题","科技活动周能激发新的兴趣。把好奇写成能回去查资料、对记录的问题，可以让参观之后的学习继续下去。提出具体问题后，可以分配查阅、记录与复核任务，约定汇合时间和共同成果。",'records','参观问题',['展品','提问','依据'],'航天器','执行何种任务','任务记录'],
    ["global-classroom-name-index","利用编号对照表核对地图上排不下的名称","看世界的国家和地区图时，有些名称借助编号和图旁的对照表才能读清。引用资料时同时记下图名和对应位置。地图编号用于对照名称。介绍伙伴分享的习俗时，要核实地点并注明材料来自哪个家庭或社区。",'symbols','编号对照','校园位置','活动区'],
    ["five-four-six-lower-life-index","按生活事项为法律资料编索引","了解家人的工作和日常活动时，先把生活场景和法律名称对应起来。",'branches','法律索引',['教育','劳动','民事'],[['入学保障',1],['劳动报酬',2],['买卖合同',3]]],
    ["five-four-six-lower-shared-intro","从多部法律开头找共同依据","几部法律的开头都提及宪法，比较时要说明共同表述表达了什么关系。",'archive','共同依据','法律甲开头','宪法依据甲','法律乙开头','宪法依据乙','具体规定相同'],
    ["five-four-six-lower-document-use","从旅行记录读出身份证明的作用","旅行记录把出发前申领和途中使用证件放在一起，需要联系具体场景分析。出示证件核对身份与公开展示证件是不同情境。课堂演示可用虚构样卡，避免公开真实身份信息。",'scope','旅行证件','课堂示例','公共出行通知','指定查验材料','私人资料'],
    ["five-four-six-lower-scope-gap","依据职责卡区分缺少行动和超出范围","权力行使要有范围和程序，教材将不履行与超越职责范围的现象作对比。把事项同职责清单、办理记录对照，分清该做而未做和超出范围处理，说明应补查的依据。",'authority','职责边界','服务处','受理申请','新设收费'],
    ["five-four-six-lower-service-index","依据咨询材料的关键词编服务索引","三则材料分别谈食品、环境和招聘中的问题，答复涉及不同领域的部门。面对多种咨询记录，先区分消费、环境与就业问题。食品问题可按教材的咨询示例向负责食品安全监督管理的部门反映。",'branches','服务索引',['食品','环境','就业'],[['餐馆食品',1],['河道污染',2],['招聘限制',3]]],
    ["five-four-six-lower-proof-limit","按待证事实选择能说明它的材料","活动园列举发票、照片、目击者等线索，需要辨别每种材料能回答什么问题。凭证、照片与目击者陈述记录的事实不同。解决争议时可以先列出双方认可的事实，再补查发生时间和责任等问题。",'branches','待查事实',['发票','照片','目击陈述'],[['交易金额',1],['当时外观',2],['亲见经过',3]]],
    ["match-a-purchase-record-to-the-fact-it-can-show","区分购物凭据能说明的事实和还需核对的问题","观察票据或照片上实际写明、拍到的内容。购买时间和商品名称可以从票据查到，物品何时损坏、为何损坏还需要其他记录。",'receipt','购物凭据','文具盒',12,'损坏原因'],
    ["connect-wartime-records-with-a-historical-role","按史料区分抗战号召、人物事迹和胜利时间","共同抗战的记录呈现不同人物的贡献，组织号召、个人行动和胜利是不同类型的证据。",'branches','抗战资料',['组织号召','人物行动','胜利记录'],[['动员主张',1],['个人事迹',2],['胜利时间',3]]],
    ["locate-china-and-taiwan-using-map-legends","从地图的方位和图例辨认国土与省级区域","先读图名和图例，再辨认亚洲东部、太平洋西岸、中国疆域及台湾省的位置。",'mapPoints','示意方位',['中国','太平洋','南侧参照点']],
    ["distinguish-landscape-location-from-picture-style","用河流和山地的位置说明祖国风景","风景卡要给实际地点和景观特征，可以用地图核对山川位置，按看得到的依据作介绍。",'mapPoints','山与河',['青山','东侧参照点','清河']],
    ["read-artifacts-with-time-and-place","用实物的年代与地点解释早期中华文明","考古器物可提示所在聚落的生活与创造。保留时地、比较多个区域，能认识中华文明早期发展的多样性。",'archive','文物依据','发现地点','长江流域','遗存','炭化稻谷','所有人饮食'],
    ["early-construction-period-evidence","以分期和证据区分社会主义制度建设与科技成就","读建设时期资料要标明年份、对象与可以支持的结论。制度变化、建设活动和技术成果具有不同的直接证据。",'branches','两类成就',['制度建设','科技成果'],[['基本制度确立',1],['卫星发射',2],['科研进展',2]]],
    ["reform-achievements-data-scope","核对改革开放时间节点和生活变化的证据范围","区分起点事件、地方变迁及全国性结论。生活水平的比较需同口径、注明地域与时期，并给出与结论范围相称的材料。",'oneFactor','改革与生活',['地点','时间','观察项'],[['同一社区','其他地'],['早年','后来'],['同项服务','不同服务']],[0,1,0]],
    ["describe-a-home-landscape-from-an-observed-detail","用亲眼看到的特点介绍家乡景物","地点能让听的人知道去哪里看，具体特点能让人想象看到的样子。可以从水面的颜色、山坡的形状、树木的位置等选择一种来介绍。",'records','家乡景物',['地点','观察','特点'],'河边','水面','阳光下有波纹'],
    ["verify-where-a-local-product-was-produced","看产地记录辨认家乡物产","商店会卖来自许多地方的东西。调查家乡物产时，记清在哪儿看到商品，再查是在哪里种、养或做出来的。",'archive','物产产地','货架记录','销售地','标签','产地','都产于本地'],
    ["choose-a-learning-method-for-a-question","根据要弄明白的问题选学习方法","先把想知道的事问清楚。查一个词义可以用词典，想知道图书怎样归架可以观察或请教管理员，学会一个动作则需要自己试一试。",'table','学习方法',['词语','图书'],['要了解','办法'],[['词义','查词典'],['归架','请教管理员']],0,0,'固定一个栏目再换一行。'],
    ["relate-a-research-question-to-how-evidence-was-collected","从研究记录中找出问题、方法和证据","科学家会根据问题选择去现场看、做比较或查找以往记录。把做了什么和发现了什么说清楚，才知道结论有何依据。",'records','观察研究',['问题','方法','证据'],'树影怎样变','定时观察','连续记录'],
    ["keep-purchase-evidence-and-describe-a-problem-to-the-shop","用购买凭证和具体故障说明售后请求","订单或购物凭证能帮助对方核对交易。描述可观察的现象，保留有关记录，并与可信的成人商量怎样沟通。",'receipt','售后证据','水杯',18,'故障出现时间'],
    ["read-the-territorial-scope-of-a-historical-treaty","在旧地图上辨认近代条约涉及的具体地方","1842 年《南京条约》把香港岛割让给英国。展图要按条文注明的范围着色；此后香港地区的历史涉及其他条约和不同时间。",'records','条约资料',['时间','条约','所涉范围'],'1842年','南京条约','香港岛'],
    ["attribute-and-limit-youth-interview-records","区分青春访谈的原话、转述与样本范围","给原话加引号时应能回查原记录。概括须标明是整理者的转述，访谈汇总只能回答所访问对象实际谈到的问题。",'phrase','访谈范围','这次','提到此事','三位受访者','所有同龄人都如此'],
    ["separate-moot-court-claims-evidence-and-findings","在模拟庭审记录中区分当事人主张、证据和裁判结论","在课堂模拟中，分别登记谁提出了主张、提供了什么材料、哪些事实已经核对以及谁在何时作出评价。请求不能提前写成裁判结果。",'branches','模拟庭审',['当事人主张','证据材料','裁判结果'],[['提出请求',1],['提供票据',2],['裁判文书',3]]],
    ["distinguish-museum-labels-reproductions-and-inferences","在纪念馆参观记录中区分展签、历史材料与参观者推论","参观学习中应记录展品编号、时间、材料性质与出处。作者的解释、后来的复原和观察者的推论，都应与原始材料区分。",'branches','展览资料',['原始材料','展签','推论'],[['票据日期',1],['用途说明',2],['猜测使用频率',3]]],
    ["compare-historical-exchange-with-modern-global-production","用可比证据区分古代跨域贸易与现代生产分工","从物品、人员、技术形式和分工资料中找可比项目。某地出现外来器物可以提示交流，要论证跨地区生产链还须有各地承担环节的材料。",'table','跨域联系',['早期贸易','现代分工'],['资料','能说明'],[['外来器物','交流线索'],['异地工序','分工情况']],0,0,'固定一个栏目再换一行。'],
    ["read-a-child-protection-target-separately-from-progress-evidence","读儿童保护资料时区分工作目标与进展证据","规划写明想达到的目标。要了解儿童在具体情境中的变化，可再查相同范围的调查、活动前后记录或持续反馈。",'archive','儿童保护','规划文件','目标','调查记录','本次进展','所有目标达成'],
    ["distinguish-a-sales-invoice-from-a-tax-payment-record","分清消费发票能说明的交易事实","发票记录实际交易。赠品的价值和顾客的估计都不能替代这次交易的发票。 一张票能说明它所记载的交易。全年纳税情况和其他顾客是否取得发票都超出了它的范围。",'receipt','发票范围','笔记本',7,'全年纳税情况'],
    ["separate-the-date-of-a-constitution-from-the-date-a-commemoration-was-established","在年表里分开宪法颁布与国家宪法日的设立","宪法颁布、纪念日设立和沿用纪念日开展活动是不同事件。月日相同可以表达纪念联系，仍要核对各次事件的具体年份。",'chronicle','宪法大事','1982年','现行宪法公布','2014年','设立国家宪法日','当天活动安排'],
    ["match-a-receipt-or-record-to-the-fact-it-supports","用凭证核对一项具体事实","购物凭证可以反映交易的日期、金额等记录。照片和视频能记录特定时刻或特定角度可见的情况。将看得见的细节写清，再把缺少材料的环节留作核查。小票能帮助核对交易，商品现状与问题经过可另作记录。向商家反映时，应说明实际问题和希望怎样解决。",'receipt','核对凭据','书包',25,'物品何时受损'],
    ["read-public-cmc-command-records-separately-from-unit-activity-images","用公开命令与活动图注核对军委主席负责制的证据","第86页在“生活观察”并列一项公开命令的签署说明与配图，并写明中央军事委员会实行主席负责制。题组只检验签发主体和证据范围。",'archive','签署依据','命令原文','谁签署','活动图注','活动情况','所有职责依据'],
    ["match-a-transaction-record-to-its-specific-object-and-time","用交易记录核对具体财产事实","先按编号、对象和时刻对读记录，再写这些记录直接证明的事实。记录中的说明和同学的推测应分别标注。",'archive','交易事实','交易记录','记载金额','沟通记录','双方说法','误转全部原因'],
    ["leave-a-duty-record-open-when-the-first-hand-evidence-is-missing","没有看清先保留待核栏，再补齐值日记录","第27页的值日难题包含一位同学追问为何写下自己的名字。题目用虚构纸卡练习记录不确定性。",'claimMap','值日记录','桌上多了彩笔','有三支彩笔','有人说是同伴放的','可能是某人放的'],
    ["trace-how-two-students-improved-one-idea-together","从共同活动里找出两人互相补充的证据","第52页并列共同探究、玩耍、拼搏和分享的图，邀请学生用亲历的同伴活动说明相伴的收获。",'together','互补行动','一人查资料','一人校对文字','完成介绍'],
    ["show-what-a-new-observation-changed-in-an-old-explanation","把原来怎么想、新记录说什么和改了哪句分开","阅读资料把原来符合日常经验的理解、后来证据和认识变化连起来。",'records','认识变化',['原想法','新记录','调整'],'每天都开','周三闭馆','改为按日查看'],
    ["distinguish-an-invention-idea-a-prototype-and-an-observed-use-result","给小发明记录标明是设想、纸样还是已看见的效果","本页说明许多构想出自日常，材料也有以期待语气介绍尚待实现的帮助。",'relay','小发明','提出设想','做出纸样','实际试用','记录效果'],
    ["use-a-childhood-story-to-trace-a-question-and-later-evidence-without-inventing-a-missing-step","读成长资料时标出最初疑问和后来找到的证据","故事会资料将童年的发现、疑问和长大后进一步考察得到的解释连起来。",'stages','追问与证据',['童年发现','形成问题','后续考察']],
    ["limit-a-manufacturing-origin-claim-to-the-labelled-sample","依据产地标签说明样品的制造地点和证据范围","记录商品上的制造地时，要区分购买地点和制造地点。看到一件商品的标识，只能据此介绍这件样品。制造地只提供生产环节的线索，了解一件物品来到手中的过程还需尊重加工、运输、销售等岗位。",'sourceCheck','产地范围','制造地','本件样品产于甲地','所有产品都在甲地','样品范围'],
    ["recognize-social-proof-in-ads","识别用别人都在买来代替商品证据的说法","很多人买过可以说明受欢迎程度。要判断是否合用，还要核对和自己需要直接相关的特点。",'archive','商品证据','宣传语','推广说法','标签','具体规格','人人都需要'],
    ["distinguish-weather-anecdote-from-climate-record","区分一次炎热经历和长期气温记录","一段个人经历可以引出疑问。判断一个地方多年气温怎样变化，要找同一地区、同一季节、跨越多年的可比记录。",'oneFactor','气温变化',['地点','季节','时间'],[['同地','异地'],['同季','异季'],['今年','多年记录']],[0,1,1]],
    ["separate-island-landforms-from-regional-produce","分辨海岛介绍中的地形、气候和物产","一段地方介绍会同时写山地、气候和当地产品。做介绍卡时，要把地表形态、冷暖干湿和出产的东西分别归栏。",'branches','海岛资料',['地形','气候','物产'],[['山地',1],['冷暖干湿',2],['当地产品',3]]],
    ["pep-eight-upper-routes","区分亲身参与和借助作品了解社会","参与清理是亲身实践，其他内容来自影片。",'table','了解社会',['参与','借助作品'],['方式','来源'],[['亲自服务','自己经历'],['观看纪录片','作品信息']],0,0,'固定一个栏目再换一行。'],
    ["work-sample-competence","从学习活动中找出本领提升的证据","不同学习方式都可以帮助提升素养。描述收获时，应把参加的活动和自己能够独立完成的任务分开说明。",'sample','独立完成','项',10,4],
    ["growth-portfolio-evidence","为成长树上的每项收获配上证据","成长树可以整理知识、能力和人际交往等收获。给每个评价配上例子，也可对照同伴的具体反馈。",'archive','成长记录','作品','学会写作','伙伴反馈','乐于合作','全部能力'],
    ["consumer-log-change","用连续记录检验一项消费习惯的改变","教材的自我检查表请同学回看消费习惯。挑选一个想改的习惯，在前后相同长度的时段里记录同一件事，才能看出变化。",'trends','习惯复查','次',7,4,1],
    ["share-story-and-reflection","在主题队会中分清故事事实与个人感受","活动园展示同学讲建党故事、交流感受的队会发言。",'branches','队会分享',['故事事实','个人感受'],[['人物行动',1],['我很敬佩',2],['发生时间',1]]],
    ["interview-with-elders","围绕长辈亲历的变化设计采访问题","第三单元导语请长辈讲述改革开放以来自己经历的人和事。",'records','采访提纲',['对象','比较','追问'],'家中长辈','以前与现在','出行怎样变了'],
    ["open-city-legend","按图例分辨开放城市和开放地区","示意图用图例区分经济特区、沿海开放城市和沿海经济开放区等。",'symbols','开放地区','开放城市','开放区'],
    ["story-source-card","讲家乡故事时说清是从哪里听来的","伙伴们打听路名的来历、了解老树，也交流自己怎样搜集故事。",'records','家乡故事',['来源','内容','待查'],'长辈讲述','过去的街道','旧照片'],
    ["quotation-argument","辨析法治论述中的典故和现实证据","引用古语可以阐明观点。若要说明某项制度在今天产生的效果，还需具体事实。",'archive','法治材料','典故','所阐明的道理','实践记录','现实效果','典故证明效果'],
    ["civil-code-class-poster","在普法手抄报上区分原文案例与个人心得","法治宣传材料要标明资料来源，把规范原文、生活案例和个人体会分开。例子用于说明问题，不能冒充法律条文。",'branches','普法板报',['规范原文','案例','心得'],[['条文',1],['生活事例',2],['个人理解',3]]],
    ["motivation-in-research","从科学家的话中找出坚持研究的原因","一项研究可能需要很长时间。读人物的话时，注意他想弄明白什么、希望帮助谁，这些都可能成为坚持的动力。",'records','研究动机',['活动','感受','动力'],'逐步理解问题','每有发现都高兴','愿意继续研究'],
    ["childhood-curiosity","从小时候的一次发现找出想追问的问题","科学家小时候也会对身边的小事感到好奇。把自己看见的现象和心里的疑问分开，就有了继续学习的方向。",'records','童年发现',['看到','疑问','查证'],'树影变长','与时间有关吗','分时记录'],
    ["animal-story-question","给小动物故事中尚无证据的解释添一个问号","看到小动物的有趣表现，可以先提出几种可能，再想想故事里的哪些线索能帮助自己作出判断。",'claimMap','动物故事','观察小动物','它向树边走','伙伴说听到了声音','它可能在找食物'],
    ["spirit-aspect-distinction","给精神品质的不同侧面匹配行动证据","同一件事可以体现多种品质。解释担当、克服困难或服务群众时，要指出最能支持相应判断的细节。",'branches','行动体现',['担当','克服困难','服务群众'],[['主动承担',1],['坚持改进',2],['回应需要',3]]],
    ["era-marker-and-report","将新时代的起点与后来报告的表述分开","时间轴上要区分进入新时代所指的时期和后来文件作出历史方位判断的时间，避免把报道日期当作全部事件的起点。",'chronicle','时代与报告','2012年','党的十八大','2017年','党的十九大报告','两件事同年'],
    ["goods-circulation-map","沿设计、生产、销售和消费环节辨认经济联系","同一商品的不同环节可能分布在不同地方。按环节标出主体和地点，才能看清国内市场与国际市场的联系。",'relay','台灯旅程','国内设计','国内组装','海外销售','当地消费'],
    ["school-life-careful-report","让科学记录诚实保留没有看清的地方","单元导语介绍科学家不断探索的精神。做小观察时，自己看见什么就记什么，没有看清的可以留作下次要查的问题。",'claimMap','纸面观察','只短时看见物体','看见一个轮廓','同伴说为圆形','也许是球体'],
    ["global-classroom-patient-work","给科技成就补上研究者长期投入的证据","教材从天文观测和大飞机研制等成果谈到科研人员的长期奋斗。介绍一项成果时，成品和付出要分别找材料。研究成果背后有长期观察、整理、复核等劳动。学生也可以通过承担记录和校对任务体验劳动的意义。",'archive','科研投入','成果记录','取得进展','工作日记','长期观察复核','只凭成品知用时']
  ],{sample,talk,oneFactor,delivery,chronicle,branches,filter,meal,relay,scope,claimMap,archive,records,table,versions,requestTime,sourceCheck,stages,opportunities,together,week,checkList,twoWay,boundary,issues,symbols,authority,receipt,mapPoints,phrase,trends});

  return labs;
})();
