// Offline history studio. All quantities belong to the local diagram. The
// three initial record fields are the source ID, title and concept note.
// All sketches are original classroom diagrams. Maps are schematic and do not define borders.
const history865Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,drag,grip,chip,tree,person,label}=projectLabKit('history-865');
  const ocean='#284956',sea='#87b8bf',wash='#edf1e9',forest='#186553',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#834227',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#ecd094',fog='#e3ded0',slate='#527281',snow='#fff9ea';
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
      const id='history.'+slug, [prompt,controls,draw,check='核对历史依据']=models[kind](...args);
      if(labs[id])throw Error('Duplicate history activity '+slug);
      lab(id,title,'history-865-'+kind+'-'+slug,'互动模型。'+prompt,controls,check,(state,show)=>{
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
  const table=(name,rows,cols,values,q,r,legend)=>['在'+name+'里交叉读数。依次锁定一行或一列，改变另一项，核对表注。'+legend,[C('行',rows,q),C('列',cols,r)],([a,b])=>[
    head(name)+repeat(cols.length,j=>tap(1,j,tag(165+117*j,61,cols[j],108,j===b?ocean:wash,j===b?paper:ink)))+repeat(rows.length,i=>tap(0,i,tag(56,108+47*i,rows[i],93,i===a?ocean:wash,i===a?paper:ink))+
      repeat(2,j=>tap(i===a?1:0,i===a?j:i,tag(165+117*j,108+47*i,values[i][j],107,i===a&&j===b?mint:i===a||j===b?peach:paper)))),
    rows[a]+' × '+cols[b]+' 为“'+values[a][b]+'”。同一行另一格“'+values[a][1-b]+'”，同一列另一格“'+values[1-a][b]+'”。']];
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
  const required=(name,titles,v)=>['模拟核查'+name+'的必要条件。点击每格切换已满足、缺失和未记录。只根据同一行判断，不做实际试验。',titles.map((s,i)=>C(s,['缺失','具备','未记录'],v[i])),s=>{
    const m=s.filter(x=>x===1).length,t=s.includes(0)?'缺条件':s.includes(2)?'证据不足':'条件齐备';
    return [head(name)+repeat(s.length,j=>{
      const x=360*(j+.5)/s.length;
      return line(x,102,180,155,s[j]===1?teal:fog,4)+tap(j,(s[j]+1)%3,tag(x,64,titles[j],320/s.length)+tag(x,100,['缺失','具备','未知'][s[j]],320/s.length,[peach,mint,fog][s[j]]));
    })+tag(180,162,t,158,ocean,paper),'已确认 '+m+' / '+s.length+' 项。'+(s.includes(0)?'必要条件缺失。':s.includes(2)?'未记录不等于不存在。':'所有列出的必要条件均已满足，进一步结论取决于模型。')];
  }];
  const clues=(name,rows,j=0)=>['对照'+name+'三张记录卡。分别按两列特征聚合，检查同一组成员是否随标准改变。点击任意一张卡作为参照。',[C('参照',rows.map(r=>r[0]),j),C('依据',['第一列','第二列'])],([k,h])=>{
    const keep=rows.map(r=>r[h+1]===rows[k][h+1]);
    return [head(name)+repeat(3,i=>{
      const y=64+48*i,r=rows[i];
      return tap(0,i,tag(56,y,r[0],94,i===k?ocean:paper,i===k?paper:ink))+
        repeat(2,j=>tap(1,j,tag(169+124*j,y,r[j+1],116,h===j?keep[i]?mint:peach:fog)));
    }),'按“'+rows[k][1+h]+'”归组，共 '+keep.filter(Boolean).length+' 个对象，分别是 '+rows.filter((_,i)=>keep[i]).map(r=>r[0]).join('、')+'。'];
  }];
  const records=(name,title,one,two,three,q=0)=>['对齐'+name+'的三个字段。选择需要引用的来源，切换完整记录和缺栏样本。标题下只保留必要的原始信息。',[C('字段',title,q),C('版本',['完整','缺一栏'])],([k,h])=>[
    head(name)+repeat(3,j=>tap(0,j,tag(82,65+48*j,title[j],140,k===j?ocean:fog,k===j?paper:ink)+tag(248,65+48*j,h&&j===k?'待补':[one,two,three][j],174,k===j?mint:paper))),
    '可核查 '+(3-h)+' 栏。'+title[k]+(h?'尚无记录，不能拿另一栏替代。':'对应“'+[one,two,three][k]+'”。')]];
  const assertion=(name,claim,one,other)=>['判断“'+claim+'”能否由图中记录支持。加入第二份资料，改变断言范围，检查反例对“全部”和“至少一个”的不同意义。',[C('材料',['仅甲','甲乙合看','仅乙']),C('范围',['全部','至少一个'])],([k,h])=>{
    const ok=k!==2,contra=k!==0;
    return [head(name+' · '+(h?'至少一个':'全部'))+repeat(2,i=>tap(0,i?(contra?0:1):(ok?2:1),tag(180,75+53*i,label(i)+' · '+(i?other:one),304,(i?contra:ok)?i?peach:mint:fog)))+
      words(180,176,'已查看 '+(k===1?2:1)+' 项',273),
      h?(ok?'存在一条支持记录，但不能据此推广到全部。':'缺乏符合条件的记录。'):(contra?'乙提供反例，全称断言不成立。':'单条正例不能支持“全部”。')];
  }];

  const year=y=>y<0?'前'+abs(y)+'年':y+'年';
  const serial=y=>y<0?y+1:y;
  const span=(a,b)=>abs(serial(b)-serial(a));
  const century=y=>(y<0?'公元前':'公元')+Math.ceil(abs(y)/100)+'世纪';
  const slip=(x,y,w,h,active=false)=>rect(x+2,y+2,w,h,'#d8ceb8',3)+rect(x,y,w,h,active?'#ffe9b4':'#fffdf2',3,active?ochre:'#d1ba8f',1.2)+rect(x+7,y+7,4,h-14,active?coral:sand,1);
  const seal=(x,y,s=.8)=>place(x,y,rect(-9,-9,18,18,'none',2,coral,2)+path('M-5 -4L0 -4V4H-4M4 -5V5M1 1H6','none',coral,2),s,8);
  const wall=(x,y,s=1,c=clay)=>place(x,y,rect(-22,-19,44,19,c,1)+repeat(5,j=>rect(-22+j*10,-24,5,6,c,1))+path('M-5 0V-8Q0 -17 5 -8V0Z',ink),s);
  const gateHouse=(x,y,s=1,c=clay)=>place(x,y,rect(-26,-5,52,5,slate,1)+rect(-21,-29,42,24,ivory,1)+repeat(4,i=>line(-21+i*14,-27,-21+i*14,-6,c,3))+
    path('M-33 -35Q-22 -31 -12 -45H12Q22 -31 33 -35L24 -26H-24Z',ocean)+line(-14,-45,14,-45,ochre,3)+rect(-8,-26,16,10,c,1),s);
  const sail=(x,y,s=1,c=clay)=>place(x,y,path('M-34 -10Q0 -4 34 -10L21 0H-22Z',earth)+line(-3,-45,-3,-7,ocean,2)+path('M-1 -43Q23 -28 18 -13L0 -15Z',c)+
    path('M-6 -38Q-25 -27 -21 -14L-5 -16Z',ivory,ochre,1)+line(-2,-29,14,-27,earth,1)+path('M-37 3Q-28 -1 -17 3T4 3T23 3T40 3','none',blue,2),s);
  const routeShape=(x,y,u,v,c=ocean,w=3,head=true)=>{
    const len=Math.hypot(u-x,v-y),f=Math.min(.3,11/len),dx=u-x,dy=v-y;
    return (head?arrow:line)(x+dx*f,y+dy*f,u-dx*f,v-dy*f,c,w);
  };
  const phase=(name,stages,facts,q=1)=>['沿'+name+'的图示顺序切换节点，再把相邻两条材料并排对照。节点等距，仅表示次序，不能用线长推算历时。',[R('阶段',1,stages.length,q+1,'项'),C('模式',['逐项查','对照前后'])],([n,k])=>{
    const m=n-1,L=stages.length,a=m===0?1:m-1,w=348/L,x=i=>6+(i+.5)*w;
    return [head(name)+line(x(0),68,x(L-1),68,slate,2)+repeat(L,i=>tap(0,i+1,tag(x(i),68,stages[i],w-4,i===m?ocean:k&&i===a?sand:paper,i===m?paper:ink)))+
      (k?repeat(2,j=>{const i=Math.min(a,m)+j;return slip(10+j*173,96,166,57,i===m)+words(96+j*173,118,stages[i],144,earth)+words(96+j*173,142,facts[i],146)}):
        slip(30,96,300,57,true)+words(180,129,facts[m],260)+seal(310,139,.62))+track(0,m,L-1),
      stages[m]+' · '+facts[m]+'。'+(k?'对照 '+stages[a]+' · '+facts[a]+'。':'第 '+n+' / '+L+' 项。')];
  }];
  const lineTime=(name,years,names,q=1)=>['点选事件，切换等距目录与按年比例刻度。再固定比较起点，对读两条记录间隔。活动按纪年差计算，跨公元前后没有零年。',[C('事件',names,q),C('刻度',['按年','等距']),C('对照',['从首项','取相邻项'])],([k,h,u])=>{
    const L=years.length,f=u?(k?k-1:1):0,s=years[0],len=span(s,years[L-1]),x=i=>38+284*(h?i/(L-1):span(s,years[i])/len),p=j=>6+(j+.5)*348/L;
    return [head(name+' · '+(h?'顺序':'年代比例'))+line(38,108,322,108,slate,2)+line(x(f),108,x(k),108,rose,5)+
      repeat(L,j=>tap(0,j,line(p(j),78,x(j),106,j===k?ochre:slate,1.5)+dot(x(j),108,j===k?7:4,j===k?coral:slate)+tag(p(j),63,year(years[j]),348/L-5,k===j?ocean:paper,k===j?paper:ink)))+
      words(180,142,names[k]+' · '+year(years[k]),312,earth)+choose(names,k,0),
      year(years[k])+' · '+names[k]+'，'+century(years[k])+'。与'+names[f]+'的年份相差 '+span(years[k],years[f])+' 年。'+(h?'相等距离只代表排序。':'刻度按年差分布。')];
  }];
  const concertina=(name,keys,rows,q=0)=>['翻查'+name+'的三页索引。对齐同一字段，比较相邻两页的异同；也可切换为完整档案，检查人、事、物是否属于同一条目。',[C('选页',rows.map(r=>r[0]),q),C('对照字段',keys),C('视图',['同栏对照','完整页'])],([n,k,h])=>{
    const m=(n+1)%3;
    return [head(name)+repeat(3,j=>tap(0,j,tag(64+j*116,58,rows[j][0],109,j===n?ocean:paper,j===n?paper:ink)))+
      (h?slip(19,82,321,105,true)+seal(316,169)+repeat(3,i=>tap(1,i,tag(93,103+i*32,keys[i],105,k===i?mint:paper)+words(221,108+i*32,rows[n][1+i],139))):
        repeat(2,j=>{const i=j?m:n;return tap(0,i,slip(10+j*173,85,166,99,!j)+words(95+j*173,110,rows[i][0],135,clay)+words(95+j*173,140,keys[k],137,slate,13)+words(95+j*173,168,rows[i][1+k],143))})),
      rows[n][0]+' · '+keys[k]+'为“'+rows[n][1+k]+'”。'+(h?'完整页含三个字段。':'对照 '+rows[m][0]+'为“'+rows[m][1+k]+'”。')];
  }];
  const originals=(title,body,types,query,extra,q=0)=>['把三件材料放进'+title+'的研究夹。点击纸面卡决定收入或移除，再切换研究问题。绿色表示当前可用的证据，未选项以虚线提示。',[...types.map((v,i)=>C(v,['移出','收入'],i===q?1:0)),C('研究问题',query)],([i,j,k,p])=>{
    const selected=[i,j,k],match=body[p],chosen=match.filter(r=>selected[r]),bad=selected.reduce((s,v,n)=>s+(v&&!match.includes(n)?1:0),0);
    return [head(title+' · '+query[p])+repeat(3,r=>{
      const x=10+115*r,ok=match.includes(r);
      return tap(r,1-selected[r],slip(x,52,109,78,!!selected[r])+words(x+56,80,types[r],87,ink)+words(x+56,111,selected[r]?ok?'可用':'待另证':'未选',82,selected[r]?ok?forest:rose:slate)+
        line(x+55,131,x+55,155,ok?forest:slate,2,selected[r]?'':'4 4'));
    })+tag(180,170,'已入夹 '+(i+j+k)+' 件 · 匹配 '+chosen.length+' 件',262,mint),
      '查“'+query[p]+'”，有 '+chosen.length+' 件直接相关，'+bad+' 件未能直接支持。'+extra[p]];
  }];
  const transcribed=(title,original,copy,extra)=>['切换原始记载和后出的转引。顺着来源线追溯，选择“载体”或“独立记载”汇总。另件资料仅在确有独立来源时才可并入。',[C('原始记载',['不展出','展出'],1),C('转引',['不展出','展出'],1),C('统计',['载体','独立来源'])],([a,b,k])=>[
    head(title)+arrow(143,98,216,98,slate,2)+repeat(2,i=>tap(i,1-[a,b][i],slip(15+i*193,57,130,82,!![a,b][i])+words(81+i*193,86,i?copy:original,107)+words(81+i*193,119,[a,b][i]?'展出':'收起',102,earth)))+
      words(180,79,'转引',60,slate,13)+tag(180,172,(k?'独立来源 '+Number(a||b):'展示载体 '+(a+b)),191,mint),
      '载体 '+(a+b)+' 件，可追溯至 '+Number(a||b)+' 条独立来源。'+(k?extra:'转引文字与原件不是两次独立观察。')]];
  const centuries=(a,b)=>['把两个年份分别置于公元前后。拖动数轴，观察前 1 年如何接到公元 1 年。按整年纪年相减，读出世纪和先后。',[R('甲年前',1,250,a,'年'),R('乙年数',1,250,b,'年'),C('乙纪年',['公元','公元前'])],([m,n,h])=>{
    const l=-m,r=h?-n:n,X=t=>24+(serial(t)+249)*312/499;
    return [head('公元纪年 · 不设零年')+line(24,101,336,101,ink,2)+line(180,83,180,120,clay,1,'4 2')+
      line(X(l),101,X(r),101,teal,6)+repeat(2,i=>{const v=i?r:l,x=X(v),y=i?141:60;
      return line(x,101,x,y,i?rose:blue,2)+dot(x,101,5,i?rose:blue)+tag(clamp(x,69,291),y,label(i)+' '+year(v),132,i?peach:sky)})+
      track(0,m-1,249,21,180,142)+track(1,n-1,249,195,180,142),
      '甲 '+century(l)+'，乙 '+century(r)+'。'+(l===r?'同年。':(l<r?'甲':'乙')+'早 '+span(l,r)+' 年。')+(h?'同为公元前，比数值大小要反向。':'跨纪年用两数之和减一。')];
  }];
  const siteCard=()=>['在概略方位图中选择遗址，核对今天的地点。切到周口店对照层，移动时间探针，比较教材所给的两个距今时段。图无疆界，不代表连续占居。',[C('遗址',['元谋','蓝田','郧县','周口店'],3),C('视图',['方位','周口店时段']),R('距今',0,80,26,'万年')],([q,k,n])=>{
    const sites=['元谋','蓝田','郧县','周口店'],loc=['云南','陕西','湖北','北京'],x=i=>325-3.6*i,info=n===3?'约在山顶洞人所标时间':n>=20&&n<=70?'位于北京人估计范围':'不在所标时间内';
    const dir=head('遗址方位示意 · 上北下南')+path('M91 136L156 65L224 93L252 46','none',sand,13)+
      [[84,143],[151,74],[204,113],[255,52]].map(([x,y],i)=>tap(0,i,pin(x,y,q===i?rose:teal)+tag(x,y+25,sites[i],83,q===i?peach:paper))).join('');
    return [k?head('周口店 · 距今万年')+line(36,126,325,126,slate,2)+line(x(70),126,x(20),126,teal,10)+dot(x(3),126,7,rose)+
      tag(157,69,'北京人约 70–20',171,mint)+tag(293,93,'约 3',88,peach)+line(x(n),91,x(n),147,ocean,2)+track(2,n,80):dir,
      sites[q]+'位于'+loc[q]+'。'+(k?'另查周口店，距今 '+n+' 万年，'+info+'。':'切换到周口店，试把游标移至距今 '+n+' 万年。')];
  }];
  const settlements=()=>['沿同一列比较两处聚落，把房屋剖面与作物遗存分别叠加。图形为建筑类型简图，不能概括整条流域的生活。',[C('房屋',['收起','展开'],1),C('作物',['收起','展开']),C('聚落',['河姆渡','半坡'])],([a,b,n])=>[
    split('河姆渡','半坡')+repeat(2,i=>tap(2,i,place(11+178*i,46,rect(0,66,160,57,i?sand:'#aad8c0',4)+
      (a?place(82,i?67:37,path('M-51 0L0 -34L51 0Z',ochre)+rect(-35,0,70,23,ivory,1,earth)+line(-37,23,37,23,earth,4)+
        (i?'':repeat(4,j=>line(-31+j*21,23,-31+j*21,46,earth,4)))):'')+
      (b?repeat(4,j=>i?dot(18+12*j,106,5,ochre):oval(18+12*j,106,3,7,ivory,clay)):''))+
      tag(90+i*178,183,i?'黄河流域':'长江下游',133,i===n?mint:paper))),
    (n?'半坡':'河姆渡')+' · '+(a?(n?'半地穴房址。':'干栏式建筑线索。'):'建筑层已收起。')+(b?(n?'粟等作物。':'稻作遗存。'):'作物层已收起。')]];
  const potEvidence=(name,q)=>['翻看两件示意陶器，切换器形、纹样与年代三条线索。计数相似处，再判断还要核对哪些背景。图样为几何重绘，不摹写实际器物。',[C('器形',['有别','相似'],1),C('纹样',['有别','相似'],q),C('年代',['缺记录','有重叠','不重叠'])],([a,b,k])=>{
    return [split('地点甲','地点乙')+repeat(2,i=>place(91+i*178,91,path(i&&!a?'M-30 -38H30L27 -24Q48 4 18 45H-18Q-48 4 -27 -24Z':'M-37 -38H37L33 -26Q75 6 31 45H-31Q-75 6 -33 -26Z','#d68f5c',earth,2)+
      oval(0,-38,i&&!a?30:37,6,earth)+repeat(5,j=>i&&!b?dot(-24+12*j,5,5,night):path('M'+(-31+j*12)+' 14l6 -17l6 17','none',night,3))+line(-31,-11,31,-11,earth,2)+line(-28,21,28,21,earth,2)))+
      tag(180,174,'形纹相似 '+(a+b)+' 项 · '+['年代未知','年代相交','年代错开'][k],294,mint),
      name+' · '+(a+b)+' 项相似。'+(k===0?'先核对年代。':k===1?'还要比较工艺和周边遗址，不能直接确认同属一地。':'年代不重叠，需另找传承或间接联系。')];
  }];
  const digPit=()=>['横移发掘点，再改变所在深度。切换原生层与后期开坑剖面，观察同样深度的遗物是否仍能按深浅直接排序。',[R('位置',1,9,6,'格'),R('深度',1,6,4,'格'),C('剖面',['原生层','后期开坑'],1)],([n,m,k])=>{
    const y=43+m*18,x=20+32*n,hit=k&&n>=5&&n<=7&&m<=5;
    return [head(hit?'位于回填范围':'位于原有堆积')+repeat(3,i=>rect(20,51+36*i,320,36,[sand,'#d39769','#996d45'][i],0))+
      (k?path('M165 51H260V140H165Z','#a87d65',earth,2):'')+frame(36,52,288,107,9,6,'#fffbde65')+
      line(x,47,x,153,ivory,2,'3 4')+place(x,y,path('M-11 5L-9 -6L13 -3L8 7Z',peach,earth,1.5))+
      track(0,n-1,8,52,178,256),
      '第 '+n+' 列、深度 '+m+' 格。'+(hit?'坑切入较早堆积，填土中的器物不能直接与同深原层并列。':'原层第 '+Math.ceil(m/2)+' 层，可与未受扰动的上下层比较。')];
  }];
  const canals=()=>['调节纸面来水量与内江可引入的流量上限。观察分流与多余来水的去向，核对水量守恒。份数仅为概念示例，不作真实工程参数。',[R('来水',1,12,9,'份'),R('内江通量',1,8,4,'份'),C('突出',['灌溉','分流'])],([m,n,k])=>{
    const u=Math.min(n,m),v=m-u;
    return [head('都江堰 · 分流原理示意')+rect(11,43,338,113,mint,6)+path('M21 97H134','none',blue,m*2.4)+
      path('M132 97Q169 66 224 66H310','none',teal,u*2.4)+(v?path('M132 97Q169 135 221 135H310','none',blue,v*2.4):'')+
      path('M141 99L174 88L174 111Z',sand,ochre)+repeat(4,i=>rect(300+i%2*22,45+22*(i>>1),20,20,'#acbe63',2))+
      tag(81,66,'来水 '+m,110)+tag(233,65,'内江 '+u,102,k?paper:ivory)+tag(233,132,'外江 '+v,102,k?ivory:paper)+track(0,m-1,11),
      m+' 份 = '+u+' 份引水 + '+v+' 份其余来水。'+(k?'注意分流后外江仍能承接其余水量。':'引水有利下游灌溉。')+'示意省略排沙及维护细节。'];
  }];
  const boundPi=()=>['在两条竖线间移动候选数。切换到约率、密率时，仅用右侧标记说明它们是否超出这一区间，不把比例尺延伸到图外。',[R('刻度',0,10,5,'格'),C('比较',['游标值','约率 22/7','密率 355/113'])],([n,k])=>{
    const vals=[3.1415926+n/1e8,22/7,355/113],x=55+25*n;
    return [head('祖冲之的上下界')+bar(55,84,250,1,1,mint,fog,26)+repeat(2,i=>line(55+i*250,76,55+i*250,122,earth,2)+words(59+i*242,145,['3.1415926','3.1415927'][i],114))+
      (k?arrow(309,96,346,96,rose,3):pin(x,97))+words(180,61,vals[k].toFixed(9),256)+track(0,n,10),
      (k?['','约率','密率'][k]+'约为 '+vals[k].toFixed(9)+'，略大于上界，属于近似表达。':'游标 '+vals[0].toFixed(8)+(n===0?'在下界。':n===10?'在上界。':'在开区间内。'))+'刻度 '+n+' / 10。'];
  }];
  const oneFactor=(name,factors,values,q)=>['甲列固定。点击乙列各行，在相同值与另一项记录之间切换。试着只保留一个差异，再判断对应的比较问题。纸面核验，不作真实操作。',factors.map((v,i)=>C(v,values[i],q[i])),v=>{
    const changed=factors.filter((f,i)=>v[i]);
    return [head(name+' · 左甲 右乙')+repeat(3,i=>{
      const y=63+47*i;
      return tag(58,y,factors[i],103,wash)+tag(167,y,values[i][0],94,ivory)+words(227,y+5,v[i]?'≠':'=',21,v[i]?rose:teal)+tap(i,1-v[i],tag(294,y,values[i][v[i]],105,v[i]?peach:mint));
    }),changed.length?'当前差异为'+changed.join('、')+'。'+(changed.length===1?'列出的三项中仅此因素不同。':'同时改变多项，不能把差异只归于一项。'):'三项记录相同，尚无可比较的差异。'];
  }];
  register([
    ["oracle-bones-limit","用甲骨文字判断史料能回答的问题","商代甲骨文字记下卜问及相关事项，可帮助研究当时的活动和观念。流传下来的片段覆盖有限。",'archive','殷墟卜辞','出土记录','地点背景','卜问文字','所问事项','完整日常'],
    ["early-human-sites-map","比较中国境内早期人类遗址的年代与位置","云南元谋、陕西蓝田、湖北郧县和北京周口店等地发现了早期人类遗存。把位置和估计年代一起整理，可以看到古人类在不同时段活动于多个地区。一个遗址留存几次活动的证据，不能据此判断两次之间一直有人在场。",'siteCard'],
    ["hemudu-banpo-adaptation","用作物和房屋比较河姆渡、半坡的生活环境","浙江河姆渡位于长江下游地区，稻作遗存和干栏式建筑线索能用来讨论湿润环境中的生产和居住。陕西半坡位于黄河流域，粟等作物遗存与半地穴房址提供另一种聚落生活的线索。对比两个地点不能把一种生活模式推广到整片流域。",'settlements'],
    ["yangshao-pottery-connection","用仰韶彩陶比较区域联系","仰韶文化彩陶常被用于讨论史前制陶技术、审美和区域联系。两处发现相似的器形或纹样，可以提示交流机会，也可能存在各自发展。判断文化联系时还要对照年代、制作特点和周围遗址。",'potEvidence','仰韶彩陶',1],
    ["ancestral-legends-source-limits","区分远古传说的文化记忆与可核实史实","炎黄及尧舜禹等传说在后世传播，承载共同记忆，也能提供研究线索。后来的文字记录与传说描述的年代有距离。考古可以调查当时聚落、环境和生活，若要确认具体人物与事件，还要找到可独立对应的证据。",'archive','远古传说','后世文本','共同记忆','聚落遗存','当时生活','确指某人'],
    ["niuheliang-ritual-site","从牛河梁祭祀设施判断共同礼仪的线索","位于辽宁朝阳大凌河流域的牛河梁遗址属于红山文化。部分遗存具有祭祀或墓葬用途。它们的集中分布和专门设施提供了群体礼仪、劳动组织方面的线索。研究场所活动要结合整体布局和出土位置。",'required','牛河梁布局解释',['设施用途','出土位置','集中分布'],[1,2,1]],
    ["archaeology-layer-context","根据地层与扰动辨认遗物的相对先后","同一地点的地层在没有翻动等干扰时，较低的堆积一般先形成。后期开坑可能切入更早地层，把较晚材料带到更深位置。记录遗物位于原有地层还是后来填土，能帮助判断年代和共存关系。",'digPit'],
    ["xia-shang-zhou-chronology","按证据建立夏、商、西周的更替顺序","夏、商、西周依次出现。研究夏商交替和周取代商时，可以对照传世文献、遗址年代与青铜器铭文。一个事件的相对先后通常比具体日期更容易确认。",'phase','早期王朝',['夏','商','西周'],['结合多类证据','殷墟属晚期','周取代商'],1],
    ["shang-zhou-ritual-status","从礼器使用说明商周社会等级","商周青铜礼器可用于祭祀和宴享等礼仪。在西周等时期，部分礼器的组合、数量与身份和使用场合有关。比较不同规格器物时，需要核对出土位置、组合和年代，再讨论等级差异。",'oneFactor','礼器组合',['场合','年代','礼器规格'],[['祭祀','宴享'],['同一时段','另一个时段'],['甲规格','乙规格']],[1,0,1]],
    ["dujiangyan-flow-and-irrigation","用地势和分水说明都江堰的作用","战国时期，秦国蜀郡守李冰主持兴建都江堰。渠首利用地势和水流分配来水，内江引水灌溉，超出部分可经相应设施回入外江，同时有助于排沙和防洪。工程效益还依赖历代日常维护。",'canals'],
    ["confucius-virtue-education","用仁、礼和教育理解孔子的主张","孔子生活于春秋后期，是儒家学派的创始人。他重视仁和礼，强调通过修养和道德示范改善关系及治理。他兴办私学，并根据学生的特点加以引导。理解思想主张时应结合相应的言行或记述。",'branches','孔子思想',['德礼','教育'],[['修养示范',1],['私学',2],['因材引导',2]]],
    ["laozi-change-and-governance","识别老子思想中的变化、节制与治理","与老子有关的道家思想重视顺应事物运行的规律，留意对立面在一定条件下转化。理解无为时，可着重辨认对强行干预和过度折腾的节制。可以用具体语境说明这两个方面。",'table','道家语境',['变化','治理'],['关注点','判断依据'],[['对立转化','条件有变'],['顺应节制','减少干预']],1,0,'不能从节制推导出一概不作为。'],
    ["hundred-schools-compare-proposals","把百家争鸣的主张放回社会问题中比较","春秋战国的大变动为不同学派讨论社会秩序、战争与治理提供了背景。儒家重视德礼，墨家提出兼爱、非攻等主张，道家重视顺应和节制，法家强调法令、制度和赏罚。比较时先确认材料在回答什么问题。",'concertina','诸子主张',['视角','代表主张','讨论对象'],[['儒家','道德','德礼','治理'],['墨家','关爱','兼爱非攻','社会冲突'],['法家','制度','法令赏罚','治理']]],
    ["early-calendar-observation-records","用天象与历法记录分辨观测和制度安排","夏商周时期，人们通过观测日月星辰、节候等现象，发展记录和安排时间的方法。一条天象记录可提供特定时点或观察线索，历法则按周期组织日常、生产和礼仪时间。研究时可对照器物文字与其他文献。",'archive','天象与历法','天象记录','观察时点','历法资料','时间安排','人人遵行'],
    ["bianque-and-medical-texts","区分扁鹊的医学记述和《黄帝内经》的文本价值","扁鹊是古代医家，相关文献记载可用于认识早期诊察经验与医者形象。《黄帝内经》汇集和整理了古代医学理论，其内容经过长期形成。两种材料提供的历史信息不同，需要核对成书背景。",'table','医学史材料',['扁鹊','黄帝内经'],['资料性质','直接线索'],[['人物记载','医家形象'],['理论汇集','知识整理']],0,1,'只讨论古代资料性质。'],
    ["early-poetry-social-source","从《诗经》与楚辞辨认早期文学和社会线索","《诗经》保存了先秦不同时期的诗歌，可以帮助了解礼仪、劳动和人际关系等社会面向。以屈原作品为代表的楚辞具有鲜明的表现方式，可用来理解当时的文学表达。文学呈现受体裁和作者选择影响，应与其他材料互证。",'table','先秦文学',['诗经','楚辞'],['关注','材料局限'],[['礼仪劳动','诗歌选材'],['文学表达','作者选择']],0,0,'文学作品需与其他材料互证。'],
    ["qin-fall-and-chuhan-transition","按政权变化辨认秦亡与楚汉相争","秦末多支力量起兵，刘邦军进入关中，秦朝灭亡。随后项羽与刘邦等展开楚汉之争，刘邦获胜后建立汉朝。政权在先后更替中经历了反秦与争天下两种阶段。",'phase','秦汉之际',['反秦','秦亡','楚汉相争','汉建立'],['多支力量起兵','刘邦军入关中','争夺天下','刘邦取得胜利'],2],
    ["han-official-confucian-learning","从官学和人才培养理解汉代儒学地位","汉武帝时期提高儒学在官方教育与治国中的地位，设太学，传授儒家经典。相关政策使学习经典成为部分人才培养的重要渠道，并影响官方制度和社会价值观。思想生活中仍存在其他来源和观点。",'archive','汉代官学','太学记录','官方教育','经学资料','人才培养','唯一观点'],
    ["eastern-han-recovery-and-local-power","把光武中兴放在东汉建立和恢复生产的脉络中","刘秀建立东汉，定都洛阳。东汉初政府通过调整赋役、整顿吏治、释放部分奴婢等举措恢复生产，社会趋于安定。地方豪强在经济和政治中仍有较强影响，可作为理解后续矛盾的线索。",'phase','东汉初恢复',['建立东汉','调整治理','生产恢复'],['刘秀定都洛阳','赋役与吏治','社会趋于安定']],
    ["eastern-han-court-crisis-and-turmoil","从朝廷权力和社会处境解释东汉衰落","东汉中后期，外戚与宦官相继掌握朝廷权力，政治冲突和地方矛盾加剧。黄巾起义发生于184年，冲击东汉统治。朝廷和地方为应对危机的行动也改变了中央与地方的力量对比。",'records','东汉中后期',['朝廷冲突','社会矛盾','起义节点'],'外戚宦官争权','地方矛盾加剧','184 年黄巾起义'],
    ["zhang-qian-mission-and-information","区分张骞出使的起初任务与扩大交流的影响","西汉汉武帝派张骞出使西域，初有联络大月氏以对抗匈奴的目的。出使带回对西域的见闻，促进后续使者、商旅和物资往来。比较初衷、直接收获和长期影响，有助于理解交通网络怎样发展。",'phase','张骞出使西域',['起初目的','带回见闻','后续影响'],['联络大月氏','增进西域认识','更多使者商旅往来']],
    ["han-western-regions-administration","按时序区分西汉西域都护府与东汉西域经营","西汉于公元前60年设置西域都护府，管理西域事务。东汉经营西域，班超发挥重要作用，后来设置西域长史府继续处理相关事务。机构设置和人员出使分别提供行政和交往的历史证据。",'table','西域事务',['西汉','东汉'],['机构或人物','证据类型'],[['西域都护府','行政设置'],['甘英出使','使节往来']],1,0,'出使目标不能替代实际抵达地点。'],
    ["han-medical-works-and-memory","区分张仲景的著作和华佗的行医记述","东汉末张仲景的著述反映诊疗经验的整理与积累。华佗的相关传记保存了对古代医者活动的描述。医学文本和人物记载可用来了解古代知识史。现代医疗的安全有效性需要现代证据。",'table','东汉末医家',['张仲景','华佗'],['材料','史料意义'],[['医学著述','知识整理'],['人物传记','医者活动']],0,0,'现代应用不由古代记载判定。'],
    ["han-buddhism-and-daoism-transmission","区分汉代佛教传入与道教形成的历史线索","两汉时期，佛教经多方往来逐步传入中国。东汉时期，本土道教组织逐步形成。研究宗教传播可利用文字、遗存和文化交流等线索，避免把不同信仰活动归于同一来源。",'table','汉代宗教',['佛教','道教'],['过程','时段'],[['逐步传入','两汉'],['本土形成','东汉']],0,0,'两种过程不能归于同一来源。'],
    ["xin-dynasty-transition-and-reform","用改革措施与社会反应解释西汉、东汉之间的过渡","西汉末土地兼并等问题突出。王莽建立新朝并推行币制、土地等方面的改革，实际推行遇到阻力。当时社会矛盾和灾害等因素交织，绿林、赤眉等起义推动新朝覆灭，后来刘秀建立东汉。",'phase','西汉到东汉',['西汉末','新朝','新朝覆灭','东汉'],['兼并等问题','改革遇到阻力','起义等因素','刘秀建立']],
    ["three-kingdoms-regional-development","比较三国各自发展生产与区域往来的历史证据","三国时期，魏重视恢复北方农业，蜀汉重视农业和蜀锦等手工业，吴的江南生产和水上往来有所发展。生产恢复与各地人口、资源、交通有关，比较要回到具体地区和时段。",'concertina','三国生产',['主要地区','生产线索','侧重点'],[['魏','北方','农业','恢复生产'],['蜀汉','西南','蜀锦','手工业'],['吴','江南','水上往来','区域联系']]],
    ["north-internal-migration-and-sources","从多类材料识别北方人群内迁与交往","东汉末年以来，匈奴、鲜卑、羯、氐、羌等部分人口以不同方式内迁。西晋、十六国时期北方政局变化促使人口继续流动和重新分布。研究群体交往，可结合迁徙、居住和生产材料，避免把各族在不同时期的行动写成一次迁徙。",'archive','分期内迁','人口资料','迁徙线索','居住遗迹','落脚地点','一次迁完'],
    ["eastern-jin-and-southern-dynasties","用都城与时段串起东晋和南朝","西晋灭亡后，司马睿于317年建立东晋，建都建康。420年以后，宋、齐、梁、陈先后在南方建立，合称南朝。北方同时经历另外的政权变化，因此用并行年表可避免把南朝和北朝当成依次先后。",'lineTime','东晋与南朝',[317,383,420],['东晋建立','淝水之战','南朝宋建立']],
    ["feishui-and-divided-order","从淝水之战前后说明南北政权互动","383年，前秦与东晋发生淝水之战，东晋取胜。前秦随后政局动荡，北方重新出现多个政权。学习这一史事重在比较前后政权关系，以及区分直接影响和后续具体演变。",'phase','淝水之战',['战前','383 年','战后'],['前秦与东晋对峙','东晋获胜','北方政局变化']],
    ["xiaowen-reform-and-cultural-exchange","用北魏改革与日常材料说明交往交融","北魏孝文帝推动迁都和改革，措施包括调整官制、规定在部分官场场合使用汉语、改用汉姓和推动通婚等。北方人口长期交往中，服饰、饮食和生活方式也发生多方向借鉴。制度规定和生活实践要用不同材料说明。",'table','北魏交往',['制度规定','生活实践'],['例证','查证'],[['官场用语','制度材料'],['服饰借鉴','实物图像']],0,1,'局部规定不等于生活已全部改变。'],
    ["zu-chongzhi-pi-bounds","把祖冲之的圆周率成果读成上下界","南朝数学家祖冲之把圆周率推算到3.1415926与3.1415927之间，后世记载有约率22/7和密率355/113。用上下界报告一个数与直接给近似值的表达不同，两者可以分别用于说明计算精度。",'boundPi'],
    ["jia-sixie-local-farming-choices","用条件判断《齐民要术》的农事经验适用范围","北朝贾思勰撰写《齐民要术》，系统记述农耕、畜养及农产品加工等经验。书中不少做法以地力、时序和作物习性为条件。研究时可以把它当作古代农业生产与技术传承的资料。",'required','齐民要术适用性',['地力条件','农事时序','作物习性'],[2,1,1]],
    ["wei-jin-calligraphy-painting-sources","用书画作品和摹本说明魏晋艺术传承","魏晋南北朝书法和绘画发展。王羲之以书法著称，顾恺之以人物画知名。许多早期作品借后世摹本或传承记录为人所知，研究时应分别记录作品传统、现存物年代与摹写方式。",'table','魏晋艺术',['王羲之','顾恺之'],['作品传统','现存材料'],[['书法','核摹写方式'],['人物画','核摹本年代']],1,1,'作品传统与现存物须分开登记。'],
    ["northern-cave-art-cross-cultural-evidence","比较云冈、龙门石窟中的艺术线索","云冈石窟位于今山西大同，龙门石窟位于今河南洛阳，均始建于北魏时期，此后有不同阶段的开凿。石窟艺术反映宗教传播、当地艺术传统和不同区域的文化交流。需要结合图像、位置与题记判断时代。",'table','石窟对照',['云冈','龙门'],['今地','始建'],[['山西大同','北魏'],['河南洛阳','北魏']],1,0,'始建年代不代表全部开凿阶段。'],
    ["era-and-century-chronology-without-year-zero","在公元纪年中比较跨公元前后的年代","公元纪年从公元前1年接到公元1年，中间没有公元0年。公元前数字大的年份更早。世纪每100年分组，公元1至100年为公元1世纪，公元前100年至前1年为公元前1世纪。",'centuries',60,40],
    ["historical-map-date-legend-boundaries","用年代与图例判断历史地图能说明什么","读历史地图时，图题确定时段和主题，图例区分政权范围、都城、道路等符号。需要避免把颜色范围当作现行行政区划，也要留意边界可能是根据材料概略复原的。比较地图时要使用可对应的年代和尺度。",'lineTime','郭子仪与地图',[697,781,820],['出生','卒年','图示年代'],2],
    ["qin-han-maritime-contacts-evidence","从海路记载辨认秦汉时期的海上活动","秦汉时期沿海居民开展海上活动，汉代文献中的海路和沿途地点提供了研究南海及更远地区往来的线索。器物来源与文献相互印证时，可以讨论海路联系。精确航向和每一站地点仍应根据具体材料判断。",'archive','海路活动','海路文献','沿途地名','器物出处','物品来源','完整航向'],
    ["wu-yizhou-voyage-record","用东吴航海记述理解跨海往来","《三国志》记载，230年孙权派卫温等人出海到达夷洲。教材以这一记录说明台湾与大陆的早期交往。研究具体航路时，可以结合传世文献的地名、可定位港口及其他相关证据。",'transcribed','东吴出海','三国志','现代转引','230 年出海记载的转引不增加独立来源。']
  ],{archive,siteCard,settlements,potEvidence,required,digPit,phase,oneFactor,canals,branches,table,concertina,records,lineTime,boundPi,centuries,transcribed});


  // Spatial diagrams have only the directions or nesting asserted in the
  // source. They do not assign a modern boundary to an earlier political unit.
  const statesMap=()=>['切换七个主要政权与其他小国标记，点选方位图上的国名。所有点只表示概略相对方向，不是都城坐标或边界。',[C('对象',['秦','韩','魏','赵','燕','齐','楚']),C('图例',['只列七雄','加小国示意'])],([k,a])=>{
    const pts=[[56,96],[122,114],[192,116],[149,64],[244,52],[290,95],[190,157]],names=['秦','韩','魏','赵','燕','齐','楚'];
    return [head('战国政权 · 概略方位')+path('M27 92Q83 119 104 75T211 98T319 83M18 148Q95 120 154 157T341 148','none',sea,3)+
      repeat(7,j=>tap(0,j,tag(...pts[j],names[j],51,j===k?ocean:paper,j===k?paper:ink)))+(a?pin(231,117,ochre)+pin(114,155,ochre):'')+
      words(180,190,a?'褐点仅表示还有其他政权':'显示七个主要政权',310),
      '选中'+names[k]+'。'+(a?'另加两枚示意符号，不用于统计当时总数。':'七雄只概括主要竞争者。')+'图上省略不代表不存在。'];
  }];
  const standardQin=()=>['以两地登记为例，切换书写规范、货币和计量。比较哪些记录现在能直接对读。符号与数值仅是纸面示例，不仿写秦代文字。',[C('公文',['各用标记','同一规范']),C('货币',['各用币名','同一种币']),C('计量',['单位不同','同一单位'])],([a,b,c])=>{
    const rows=[['政令符号','甲式','乙式'],['货币代号','甲币','乙币'],['数量标记','甲量','乙量']];
    return [head('两地原始账册 · 假设样张')+repeat(3,i=>{
      const row=rows[i],z=[a,b,c][i],y=65+i*47;
      return tap(i,1-z,tag(54,y,row[0],96,wash)+tag(168,y,row[1],88,ivory)+words(226,y+6,z?'＝':'≠',26,z?forest:clay)+tag(290,y,z?row[1]:row[2],97,z?mint:peach));
    }),'三项中口径相同 '+(a+b+c)+' 项。'+(a?'公文可按相同规范理解。':'公文仍需另作对照。')+(b&&c?'币名和计量均统一后更方便比价。':'比较单价还需对齐币名与计量。')];
  }];
  const annals=(q)=>['用同一组事件卡比较检索方式。选择事件后，切换按人物或按年归档，观察同一事件为何可见于多个篇章。演示归档逻辑，非原书篇目复刻。',[C('体例',['人物线索','年代线索'],q),C('事件',['反秦','楚汉相争','汉朝建立'],1)],([k,n])=>{
    const rows=k?['反秦时期','相争阶段','建立汉朝']:['刘邦事迹','项羽事迹'],m=k?[n]:n===2?[0]:[0,1];
    return [head(k?'按时间检索':'按人物检索')+choose(['反秦','楚汉相争','汉朝建立'],n,1,62)+repeat(rows.length,i=>{
      const x=(i+.5)*360/rows.length,hit=m.includes(i);
      return line(61+n*119,77,x,127,hit?teal:fog,hit?4:1)+tag(x,141,rows[i],320/rows.length,hit?mint:paper);
    })+words(180,183,'相关索引项 '+m.length+' 条',290),
      '检索到'+m.map(i=>rows[i]).join('、')+'。'+(k?'按年将一事置于对应阶段。':'同一事件可能牵涉多人，叙述详略随篇章侧重而异。')];
  }];
  const parallel=(name,a,b,f,g,q=0)=>['打开'+name+'中两个条件的材料，按问题切换解释层。比较单项依据和组合依据，避免把时间上相邻的两件事直接连成因果。',[C(a,['收起','纳入'],1),C(b,['收起','纳入'],q),C('读法',['材料本身','合并解释'])],([i,j,k])=>{
    const n=i+j;
    return [head(name)+repeat(2,r=>tap(r,1-[i,j][r],slip(9+r*174,49,166,75,!![i,j][r])+words(94+r*174,78,r?b:a,138,earth)+words(94+r*174,108,[i,j][r]?f[r]:'待补',139)+line(94+r*174,124,180,156,[i,j][r]?teal:fog,2)))+
      tag(180,168,k?n===2?g:'依据尚缺':'已选材料 '+n+' 份',296,k&&n===2?mint:wash),
      '当前 '+n+' 项。'+(i?f[0]+'。':'')+(j?f[1]+'。':'')+(k?n===2?g+'。还不能据此认定唯一原因。':'补看另一组材料。':'逐项保留来源。')];
  }];
  const canalTrunk=()=>['依次接通洛阳以北、以南的河段。选择起运点后观察可达范围，再加入漕运记录，区分连通条件与运输实绩。图按南北方向简化。',[C('北段',['断开','接通'],1),C('南段',['断开','接通']),C('材料',['运河图','加漕运记录'])],([a,b,k])=>{
    const c=a&&b;
    return [board()+repeat(3,i=>path('M12 '+(18+i*80)+'q60 17 104 1t122 0t114 2','none',sea,4))+
      repeat(2,i=>tap(i,1-[a,b][i],line(173,28+i*72,173,100+i*72,[a,b][i]?blue:fog,9)+tag(275,64+i*72,(i?'南':'北')+'段 '+([a,b][i]?'通':'缺'),126,[a,b][i]?mint:peach)))+
      repeat(3,i=>pin(173,28+i*72,i===1?clay:teal)+gateHouse(128,38+i*72,.58)+tag(61,29+i*72,['涿郡','洛阳','余杭'][i],82))+
      sail(173,c?48:b?124:183,.57)+tag(275,102,k?'货运凭证':'河道记录',117,wash),
      '由余杭向北，图中可到'+(c?'涿郡。':b?'洛阳。':'首个未接通河段。')+(k?'实际运送何物还要看货运记录的时地。':'图上通达性不等于实际运量。')];
  }];
  const routeCompare=(name,ends,rows,q,seaRoute=1)=>['在'+name+'的两张记录之间切换。沿箭头移动行程标记，比较出发地、目的地和所做的事。示意只表示方向，不提供实际航道、距离或中途站。',[C('记录',rows.map(r=>r[0]),q),R('路线进度',0,10,4,'格'),C('显示',['对象','事由'])],([n,j,h])=>{
    const [title,left,info]=rows[n],u=left?0:1,x=66+(left?j:10-j)*22.8,y=110-33*sin(j*18);
    const seaArt=rect(116,34,128,112,sky,0)+repeat(7,i=>path('M116 '+(40+i*16)+'q19 6 32 0t32 0t32 0t32 0','none',paper,1));
    return [head(name)+(seaRoute?seaArt:repeat(3,i=>peak(128+i*47,119,.64,sand)))+
      repeat(2,i=>gateHouse(66+i*228,129,.85)+tag(66+i*228,151,ends[i],115,i===u?mint:peach))+
      path('M66 110Q180 44 294 110','none',slate,2)+arrow(left?147:207,57,left?207:147,57,coral,3)+
      (seaRoute?sail(x,y,.62):person(x,y,earth,.79))+tag(180,184,h?info:title,265,mint),
      title+' · '+ends[u]+' → '+ends[1-u]+'。'+(h?info+'。':'点开事由核对目的。')+'行程标记 '+j+' / 10，不代表实际历时。'];
  }];
  const bridgeZhao=()=>['对比有小拱与填实后的剖面。升高示意水位，看高水位时哪些开口还能过水。剖面和刻度仅解释结构，不计算真实流量。',[C('小拱',['填实对照','保留'],1),R('示意水位',0,10,9,'格')],([a,n])=>{
    const y=151-n*7,open=y<99;
    return [head('赵州桥 · 敞肩石拱简图')+rect(9,42,342,116,sky,4)+rect(9,y,342,158-y,sea,1)+
      path('M9 150V82Q180 34 351 82V150H309Q287 75 180 75Q73 75 51 150Z','#c6a27b',earth,1.2)+
      path('M50 147Q75 72 180 72Q285 72 310 147','none',earth,5)+
      repeat(4,j=>{const x=[37,80,280,323][j],t=j===0||j===3?99:86;
        const z=clamp(t-y,0,24),dx=15*Math.sqrt(1-(z/24)**2),hole='M-15 0A15 24 0 0 1 15 0Z',wet='M-15 0A15 24 0 0 1 '+(-dx)+' '+(-z)+'H'+dx+'A15 24 0 0 1 15 0Z';
        return a?place(x,t,path(hole,sky)+(z?path(wet,sea):'')+path(hole,'none',earth,2)):''})+
      line(11,y,349,y,blue,2,'6 5')+track(1,n,10),
      '水位 '+n+' 格。'+(a?'主拱两侧小拱减轻桥体重量。'+(open?'高水位时可增加过水空间。':'当前主要看主拱。'):'填实是假设对照，取消了额外开口。')];
  }];
  const printer=(q)=>['切换整页雕版和活字版，调换两个字的位置，再决定是否重印同页。对比能复用的是整块版还是单字。字样只为示意。',[C('版式',['整页雕版','活字排版'],q),C('请求',['印原页','换字序']),C('显示',['原版','目标页'])],([a,b,c])=>{
    const syllables=['山','水','日','月','春','秋'],newPage=b&&c;
    return [split('原版样张',c?'目标页':'原版复查')+repeat(2,i=>{
      const cut=a&&!(i&&c);
      return rect(29+i*178,54,123,100,cut?sand:i&&c?ivory:earth,5)+repeat(6,j=>{
        const col=j%3,row=j>=3,x=53+i*178+38*col,y=79+45*row,ind=i&&newPage&&j<2?1-j:j;
        return (cut?rect(x-17,y-20,34,41,b&&j<2?coral:earth,3):'')+words(x,y+7,syllables[ind],32,i&&c?ink:ivory,21);
      });
    })+tag(180,177,b?a?'调换两个活字':'原整版不能直接印目标页':'原排版可继续用',254,mint),
      (a?'单字可拆开重排。':'整版可反复印同一页。')+(b?'目标把前两字调换。':'目标仍是原页。')+(c?'右边展示预期字序。':'切到目标页复核。')];
  }];
  const observatory=()=>['切换仪象台的三类功能，再改变示意水轮的转角，追踪哪项属于动力、哪项属于用途。图是功能关系简图，不代表实际齿轮传动比。',[C('使用',['观察天象','天象演示','计时']),R('水轮',0,360,60,'°',15)],([k,v])=>{
    const wheel=place(69,114,dot(0,0,40,'none',earth,4)+repeat(12,j=>place(0,0,line(0,0,0,-39,earth,2)+rect(-6,-44,12,10,j?clay:gold,2),1,30*j))+dot(0,0,7,ocean),1,v);
    return [head('水运仪象台 · 作用关系')+rect(14,137,112,28,sea,5)+wheel+arrow(119,114,182,114,ochre,3)+
      (k===2?wall(253,144,1.2)+gateHouse(253,116,1.3)+dot(254,76,8,orange):
       place(252,107,dot(0,0,49,'none',forest,3)+oval(0,0,21,49,'none',ochre,2)+oval(0,0,49,16,'none',clay,2)+
         (k?repeat(7,i=>dot(33*cos(i*50),31*sin(i*50),3,gold,earth)):line(-40,35,43,-37,slate,5)),1,k?v:0))+
      track(1,v,360),'转角 '+v+'°。水力带动机械装置。'+['观测用来取得天文资料。','模型演示天体运动。','计时和报时是另一用途。'][k]];
  }];
  const nestedCity=()=>['点击不同城域，逐层查看宫城、皇城和外部城区的包含关系。切换增建图例或后来的门名注记，比较空间变化与名称变化。仅作位置关系示意。',[C('层次',['城区','皇城','宫城'],2),C('图例',['增建区','地名注记'])],([k,h])=>[
    board()+tap(0,0,rect(18,12,209,128,k===0?sand:fog,2,earth,2))+tap(0,1,rect(62,26,120,103,k===1?sand:ivory,2,ochre,2))+
    tap(0,2,rect(87,38,69,76,k===2?peach:paper,2,clay,2))+line(122,11,122,189,rose,1,'5 4')+gateHouse(122,80,.8)+
    rect(8,141,229,47,h?fog:mint,2,forest,2)+wall(31,170,.56)+repeat(3,i=>tap(0,i,tag(290,31+44*i,['城区','皇城','宫城'][i],106,k===i?ocean:paper,k===i?paper:ink)))+
    tag(279,167,h?'广宁 → 广安':'明中期增建',140,mint),
    ['外部城区包括多种城市活动。','皇城内还有宫城。','宫城位于皇城内。'][k]+(h?'门名注记说明后来改称，不能当作门址移动。':'图例用于辨认营建时段。')]];
  const decisionDesk=(name,office,action,third,q)=>['沿文书流转图切换三个环节，隐藏其中一种署记，看能否核对起草、转达和最终决定的权限。仅表示本例职能关系，非完整官制。',[C('当前',['办理','裁决','后续'],q),C('依据',['齐全','去掉裁决记录'])],([k,h])=>{
    const texts=[office,'皇帝',third],steps=[action,'最终裁决','按文书处理'];
    return [head(name)+repeat(3,j=>{
      const x=64+116*j;
      return (j?arrow(x-65,104,x-50,104,slate):'')+tap(0,j,slip(x-48,49,96,102,k===j)+words(x,80,texts[j],79,earth)+words(x,110,h&&j===1?'缺件':steps[j],82)+(!h&&j===1?seal(x,135):''));
    })+words(180,183,h?'缺少最终裁决记录':'按职能核对',302),
      texts[k]+' · '+(h&&k===1?'原件缺失。':steps[k]+'。')+(h?'只看办理材料无法代替裁决文书。':'办理和最终决定分属不同权限。')];
  }];
  const exhibitSketch=title=>{
    const robe=(x,y,c=clay,pose=0,s=1)=>place(x,y,dot(0,-36,7,'#f4c39e',earth,1)+path('M-7 -37Q-4 -49 5 -42L8 -35L2 -38Z',ink)+
      dot(-3,-44,4,ink)+path('M-6 -28L7 -29L15 0L-17 0Z',c)+
      path(pose===1?'M-4 -23L-18 -37L-28 -29M4 -22L17 -15L25 -21':pose===2?'M-4 -21L-19 -14M6 -22L19 -13':'M-6 -22L-14 -12M6 -22L12 -12','none',c,6)+line(-8,-16,8,-16,sand,2),s);
    const drum=(x,y)=>place(x,y,rect(-12,-10,30,22,clay,3,earth)+oval(16,0,7,12,sand,earth)+oval(-10,0,7,12,ivory,earth)+line(-25,-18,-8,-4,earth,3));
    const desk=(x,y)=>place(x,y,rect(-32,-6,64,7,earth,2)+line(-26,0,-26,17,earth,4)+line(26,0,26,17,earth,4));
    const lantern=(x,y)=>line(x,y-17,x,y-8,earth,2)+oval(x,y,9,12,coral,earth)+line(x,y+10,x,y+15,ochre,2);
    const arts={
      '敦煌壁画':()=>robe(85,122,teal,1,1.25)+robe(164,121,clay,1,1.28)+drum(229,100)+robe(289,122,forest,1,1.2)+path('M38 78Q76 6 151 80T296 78','none',ochre,2),
      '司南复原资料':()=>path('M68 119L119 59H282L238 125Z',sand,earth,2)+repeat(6,j=>line(85+j*26,114,126+j*26,65,clay,.7))+
        oval(151,84,26,14,forest,earth,2)+path('M164 86L228 104L223 112L158 93Z',forest,earth,1.5)+oval(146,80,19,9,teal),
      '村庆题材':()=>house(84,120,1.5)+lantern(114,78)+robe(149,122,clay,2)+robe(199,118,teal,1)+lantern(239,78)+gateHouse(287,127,1.36),
      '夜宴图':()=>robe(69,121,plum)+desk(124,108)+oval(125,100,15,5,ivory,clay)+robe(178,122,teal,2)+desk(232,108)+oval(233,101,11,6,orange)+robe(285,123,clay),
      '校书图':()=>repeat(2,j=>place(88+j*132,100,path('M-19 30L20 -1M-20 0L19 30','none',earth,5)+line(-23,0,23,0,clay,6)+robe(0,-2,j?teal:clay,2,.89)+
        rect(14,-18,42,14,ivory,1,ochre)+repeat(4,t=>line(20+t*8,-15,20+t*8,-7,earth,1)))),
      '书画资料':()=>repeat(3,j=>place(41+100*j,50,rect(0,0,84,80,ivory,2,ochre)+repeat(5,i=>path('M'+(13+14*i)+' 12q-6 12 2 14t-2 19l4 16','none',ink,1+i%3)))),
      '击鼓说唱俑':()=>place(157,82,oval(5,18,25,24,'#bb794b',earth,1.5)+dot(2,-11,15,'#ca8755',earth,1)+
        path('M-10 -20Q0 -42 18 -19L26 -17L15 -13Z',earth)+path('M-7 -7Q0 2 10 -8','none',earth,2)+dot(-2,-13,2,earth)+dot(7,-13,2,earth)+
        path('M-16 8L-43 -3L-34 -22M15 7L28 23L43 14M-6 33L-32 42L-46 26M7 32L44 45L64 46','none','#b47749',12)+drum(31,17)+line(-35,-22,-7,2,earth,3)),
      '清代河工':()=>path('M28 94Q87 46 170 95T333 88','none',sea,31)+path('M27 71Q82 29 172 77T334 70','none',earth,5)+
        repeat(4,i=>person(75+66*i,115+10*sin(i*92),clay,.63))+repeat(8,i=>rect(179+15*i,125,14,6,sand,1,earth)),
      '姑苏繁华图':()=>repeat(5,i=>house(62+57*i,96,1.25,i%2?earth:ocean))+repeat(9,i=>person(53+30*i,124+6*sin(i*75),i%2?forest:clay,.55)),
      '仕女弈棋图':()=>robe(110,123,clay,2,1.25)+robe(241,124,plum,2,1.25)+desk(176,108)+rect(144,67,63,36,sand,1,earth)+
        frame(146,69,59,32,6,4,earth)+repeat(7,i=>dot(146+(i*3)%7*9.8,69+(i*7)%5*8,3.5,i%2?ink:paper,earth,.5)),
      '成就展':()=>repeat(3,j=>rect(44+90*j,59,74,47,wash,2,slate)+repeat(3,i=>rect(52+j*90+19*i,95-7*(1+i+j),12,7*(1+i+j),[clay,teal,ochre][i],2)))+repeat(5,j=>person(77+44*j,134,j%2?clay:forest,.66)),
      '壁画位置':()=>rect(130,98,99,29,earth,3)+robe(180,98,clay,0,1.04)+repeat(4,j=>robe(56+j%2*45+(j>1?188:0),130,forest,2,.82)+oval(68+j%2*45+(j>1?188:0),111,11,6,ochre))
    };
    return arts[title]?arts[title]():peak(76,107,.67,'#93aa95')+gateHouse(173,112,.94)+tree(268,119,.91)+person(213,121,clay,.65)+person(253,122,forest,.6)+path('M26 118Q119 105 201 126T337 117','none',sea,4);
  };
  const sourceLens=(title,visible,elsewhere,terms,q=0)=>['拖动观察窗分栏查看局部，切换研究问题和出处标记。原画的选择和取舍可能影响解读。这里用针对题材绘制的符号示意，不能当作原件。',[R('画面范围',1,3,q+1,'栏'),C('核对',[visible,elsewhere]),C('来源注记',['隐藏','保留'],1)],([n,k,h])=>[
      head(title+' · 教学示意')+slip(15,43,330,100)+exhibitSketch(title)+(n<3?rect(22+106*n,46,319-106*n,94,fog,1):'')+
      tag(180,153,h?terms:'出处待查',260,h?mint:fog)+track(0,n-1,2,30,184,300),
      '已展开 '+n+' / 3 栏。'+(k?'“'+elsewhere+'”不能由所述画面独立确认。':'“'+visible+'”可回到原图查验。')+(h?'保留来源性质。':'须补来源说明。')]];
  register([
    ["warring-states-map-and-competition","用战国列国地图比较竞争格局","战国并存的重要政权通常概括为齐、楚、燕、韩、赵、魏、秦七雄，仍有其他大小不一的政权。多张同区域、不同年代的图可显示合并、边界变化与主要竞争者变化。",'statesMap'],
    ["qin-standardization-transaction","用交易和政令说明秦的统一标准","秦朝在统一后推行统一文字、货币和度量衡等措施。书写规范有助于公文沟通，共同货币和计量规则有助于各地比较价格、交换物品和执行税赋。政策颁布与各地实际执行需要不同证据。",'standardQin'],
    ["shiji-biographies-and-evidence","用纪传体结构理解《史记》怎样组织历史","司马迁撰写《史记》，采用纪传体，叙述范围从远古传说时期延伸到汉武帝时。本纪有助于把握朝代及政权的时间结构，列传提供人物或群体的活动材料。研究同一事件时，多个篇章需要分别核对。",'annals',0],
    ["sui-grand-canal-links-and-grain","从水系和货运解释隋代大运河的作用","隋炀帝时期，在既有部分河道基础上开凿和疏通多段运河，以洛阳为中心，北达涿郡，南到余杭。河道连通多个水系，为南北运输、粮食转运与地区交换提供条件。工程的建设代价和长期使用效益需要分别考察。",'canalTrunk'],
    ["sui-collapse-costs-and-uprisings","用多类史料解释隋朝为何迅速灭亡","隋炀帝时多次发动战争，又大规模征用民力，社会负担加重。各地反抗兴起，隋的统治迅速崩溃。理解隋亡应考察政策实施的规模、民众处境和起义的扩展过程。",'parallel','隋末负担','战争征调','工程征役',['多次用兵','大规模征用民力'],'社会负担加重'],
    ["wu-zhou-and-tang-continuity","在唐代年表上定位武周和武则天的用人措施","武则天在唐代政治中掌权，690年称帝，改国号为周。705年恢复唐号。武则天时期重视选拔人才并继续发展科举制度。学习时可把国号变更、人物身份与制度的延续分别记录。",'records','武周资料',['时间','政治变化','经济记录'],'690 年','武则天称帝改周','社会经济继续发展',1],
    ["kaiyuan-prosperity-indicators","用可比指标解释开元时期经济和社会发展","唐玄宗开元年间，通过重用人才和整顿吏治等举措改善治理，经济与文化繁盛。比较农业产出、城市商业或登记人口，需要先核对统计的对象、地域和时段。一次庆典不能单独代表历史时期的普遍生活。",'oneFactor','开元前后对照',['时段','地区','统计单位'],[['前期','开元'],['同地','异地'],['户数','人数']],[1,1,0]],
    ["an-lushan-rebellion-turning-point","用前后材料解释安史之乱的政治与经济影响","唐玄宗后期，边地军政力量扩大，朝廷面临内部矛盾。755年安禄山等起兵，拉开安史之乱。动乱重创唐代的经济与社会秩序。唐朝继续存在，但地方节度使势力增长，中央控制受到长期影响。",'parallel','安史之乱前后','政治材料','地方记录',['边地军政力量扩大','部分藩镇自行掌财赋'],'中央与地方关系变化',1],
    ["tang-frontier-institutions-and-regional-contacts","对照地图和文书辨认唐代各区域交往与治理","唐代与北方突厥、回纥，东北渤海，西南南诏等存在不同形式的交往。唐在西域先后设置安西都护府、北庭都护府等机构。用地图定位后，应分别用册封文书、机构记录、人员往来材料认识各地区关系。",'concertina','唐代交往',['方向','关系','还需核对'],[['回纥','北方','交往','交往时段'],['渤海','东北','交往','册封文书'],['南诏','西南','交往','人员往来']]],
    ["xuanzang-route-and-records","用目的、路线和文字成果解释玄奘西行","唐代玄奘经陆路到天竺学习佛学，返唐后参与佛经翻译。《大唐西域记》记述所经地区及所闻，能用于研究当时部分亚洲地区的地理、风俗和交往。研究时要区分亲历观察与其他来源。",'records','大唐西域记',['内容讲述','记录成书','行程目标'],'玄奘','弟子记录','天竺学习佛学'],
    ["jianzhen-and-japanese-envoys","比较鉴真东渡与日本遣唐使的交流方向","唐代鉴真东渡日本，传授佛教戒律等知识。日本派遣唐使来唐学习制度、文化和技艺。把来访和东渡分别画在地图上，再核对它们在各地如何被使用，可以看清交流方式和方向。",'routeCompare','唐日交流',['唐朝','日本'],[['鉴真东渡',1,'传授佛教戒律等'],['遣唐使来华',0,'交流学习']],0],
    ["sui-zhaozhou-bridge-structure","用照片与年代解释赵州桥的建筑成就","隋代工匠李春主持建造赵州桥。桥以石拱跨越河道，主拱两端设小拱，有利于减轻桥体重量，也可使涨水时增加过水空间。认识其历史价值，需要把构造、建造时代和后续修缮的证据结合起来。",'bridgeZhao'],
    ["tang-woodblock-printing-evidence","从整页木版和印本判断唐代雕版印刷","唐代使用雕版印刷，可以用刻有一整页内容的印版重复印刷。同一块版能印许多份相同版面的文本。有明确题记的唐代印本为判断技术的使用年代提供实物证据。",'printer',0],
    ["tang-medical-knowledge-classification","比较孙思邈医书与官修本草的历史作用","唐代孙思邈的《千金方》等著述整理医学经验。唐朝还组织编纂《新修本草》，是由政府主持整理药物知识的典型例子。史料可用于认识知识如何编写、分类和流传。",'table','唐代医书',['千金方','官修本草'],['编纂线索','知识史'],[['孙思邈','医学经验'],['官方组织','药物整理']],1,0,'古代著述只用于知识史研究。'],
    ["tang-poetry-worlds-and-sources","比较李白、杜甫、白居易的作品怎样呈现社会经验","李白、杜甫、白居易等是唐诗代表诗人。创作经历、题材与表达可以帮助读者理解不同时段的社会经验。诗歌可提供时期、劳动、战乱或城市生活的线索。用来证明具体史事时，需要对照其他独立史料。",'parallel','唐诗与城市','诗歌描述','城市记录',['诗中有客商场景','另查商旅资料'],'可以讨论外地商人活动'],
    ["tang-arts-dunhuang-and-attribution","用地点和时代辨认隋唐书画与敦煌壁画","隋唐书法、绘画和石窟艺术均有发展。颜真卿、柳公权以书法知名，阎立本、吴道子等有绘画成就。敦煌莫高窟保存多时代壁画和造像，研究时须区分具体洞窟、题记与年代。",'sourceLens','敦煌壁画','乐舞场景','全唐风俗','先核对洞窟题记年代',1],
    ["wang-anshi-reform-goals-and-results","用目标与实际执行区分王安石变法的成效","北宋神宗时期，王安石推行变法，试图增加财政能力、改善治理并增强国力。举措涉及借贷、赋役等事务，实施结果在不同地区和群体中有差异，也引起争论。评价时应分别查政策设计、执行和影响。",'archive','王安石变法','政令内容','目标措施','地方记录','执行情况','全国全时效果'],
    ["tang-intellectual-debates-texts","对照韩愈与柳宗元的材料认识唐代思想争论","唐代佛教传播较广，也引发政治与思想层面的讨论。韩愈从儒学立场讨论社会秩序与佛教，柳宗元等人讨论自然、历史变化与社会问题。读到不同主张，应先辨认作者论证的具体问题，再联系历史语境。",'table','唐代思想主题',['韩愈','柳宗元'],['示例问题','材料角度'],[['佛教与社会','社会秩序'],['自然现象','自然解释']],0,0,'只对照所列篇章主题。'],
    ["chanyuan-treaty-and-border-markets","区分宋辽和议的条款与边境往来的证据","北宋与辽缔结澶渊之盟，北宋向辽交付岁币。和议之后双方保持较长时期的相对和平，并继续开展边境贸易。宋与西夏也有战争、议和和互市。条款、市场实况和居民生活应分别取证。",'archive','澶渊之盟','和议条款','岁币安排','边市记录','实际往来','各地长期繁荣'],
    ["yue-fei-resistance-and-song-jin-peace","用不同史事解释抗金与宋金和议","南宋初年岳飞等人抵抗金军并取得战果。南宋朝廷后来与金议和，双方形成较长期对峙。地方战事、朝廷决定和两方的关系变化需要用各自的时间、人员和文书结合说明。",'table','南宋与金',['抗金','和议'],['证据','研究问题'],[['战事记载','岳飞等战果'],['和议文书','约定内容']],1,1,'不同阶段分别取证。'],
    ["yuan-migration-diverse-communities","用迁徙、生产和制度资料认识元代各群体交往","元朝疆域内不同地域人群往来增多。一些人迁入其他地区并参与生产和文化生活，推动多方面交流。元代也存在按出身群体实行不同待遇的制度性差异。社会交流与社会地位应分别查证。",'parallel','元代交往','迁徙记录','生产资料',['不同人群往来','地方生产联系'],'从多方面看区域交往'],
    ["wen-tianxiang-history-and-memory","用元统一进程和作品理解文天祥的历史选择","文天祥在宋元更替中组织抗元，兵败被俘后拒绝降元。他的作品表达了个人志节和对时局的体验。可以同时研究元朝完成统一的历史进程和人物所处的具体处境。",'phase','文天祥的选择',['组织抗元','兵败被俘','拒绝降元'],['宋元更替背景','处境变化','个人政治选择']],
    ["song-yuan-maritime-goods-provenance","用宋元货物来源、沉船和港口文书复核贸易路线","宋元海外贸易活跃，广州、泉州等港口与多地往来。货物的生产地、装运地和出水地点可能不同。海路研究宜把装载实物与港口或船舶记录并置，区分可确认段落与待核实部分。",'originals','贸易路线',[[0],[1,2],[0,1,2]],['产地资料','港口文书','沉船位置'],['来源地','交通线索','综合核查'],['产地不等于中转地。','沉船点仅代表一处位置。','三者互证仍不代表完整航程。']],
    ["song-yuan-movable-type-and-blocks","比较毕昇活字与雕版印刷的复用方式","北宋毕昇发明活字印刷，沈括在《梦溪笔谈》中留下相关记述。活字可拆分并重新排成不同版面，雕版则往往保留整页版面反复印行。元代王祯等推进木活字应用。遇到不同印制需求，两类技术可以并用。",'printer',1],
    ["song-yuan-gunpowder-records-diffusion","用文献比较火药应用和传播的历史证据","唐宋时期文献记有火药及其应用，宋元时期相关技术得到进一步使用并向其他地区传播。讨论其历史影响要辨认文献年代、明确记述行为，并比较多个来源对传播的说明。",'archive','技术传播史','本地记载','已有应用','异地资料','当地出现','完整传播路线'],
    ["guo-shoujing-and-yuan-calendar","用测量记录理解郭守敬与授时历","元代郭守敬等改进观测仪器，组织天文测量并参与制订《授时历》。观测要有日期、地点和一致的记录方法。历法成果可以用后来观测与推算的吻合情况检查。",'records','授时历',['参与者','年长记录','比较对象'],'郭守敬等','365.2425 天','公历取值',1],
    ["song-neo-confucianism-texts-and-schooling","从注释文本与教育材料理解宋代理学","宋代理学是在儒学发展中形成的重要思想传统，程颢、程颐与朱熹是代表人物。朱熹对经典进行注释，后世教育科举也受其影响。研究思想内容需要读原著，研究社会影响还要查看教育和制度证据。",'archive','宋代理学','注释文本','思想主张','学校材料','教学实际','所有人认同'],
    ["song-ci-yuan-drama-and-audiences","用体裁和场景比较宋词、元曲及城市文化","宋词有依曲调形成的表达特点，苏轼、李清照、辛弃疾等是代表作者。元曲包括散曲、杂剧等形式，关汉卿以杂剧创作知名。作品、场地和演出记载可用于研究城市文化，文学情节仍需结合其他史料。",'table','宋词与元曲',['宋词','元曲'],['体裁线索','另核材料'],[['词作文本','生活背景'],['剧作文本','演出记录']],0,1,'体裁线索不能替代演出记录。'],
    ["song-yuan-science-books-and-evidence","从科学著述辨认观察、解释与改进的记录","沈括的《梦溪笔谈》记有天文、地理和技术等领域见闻。同一著作里的观察、转述和作者解释需要分别核对。对照仪器、书籍或工程实物，有助于了解科学知识在宋元时期如何积累。",'sourceLens','司南复原资料','模型外观','确切原材料','复原模型 · 保留推测语气',1],
    ["song-yuan-craft-workshops-and-products","用作坊、商品和分工证据认识宋元手工业","宋元时期纺织、制瓷和造船等手工业发展。生产工具、作坊遗迹和同地残次品帮助确定生产活动，外地发现的商品与运输账目帮助研究销售。生产发展与流通扩大可以相互推动。",'concertina','宋元手工业',['产品','生产依据','流通依据'],[['纺织','织物','织机','商贸记录'],['制瓷','瓷器','窑址','商品出处'],['造船','船舶','船厂','航运文书']]],
    ["zizhi-tongjian-chronology-and-source-selection","比较《资治通鉴》的编年结构与纪传体","司马光主持编纂《资治通鉴》，按年代编排历史事件。这种体例便于比较同一时期不同地区发生的事情。阅读时仍需关注史书取材、写作目的和事件年代。与《史记》并读时，可比较叙述顺序的不同。",'annals',1],
    ["song-yuan-painting-calligraphy-context","用作品场景和出处理解宋元书画的历史价值","宋元书法与绘画有多样成就。张择端《清明上河图》常用来观察北宋城市生活，元代赵孟頫等人在书画上有广泛影响。鉴定材料时要区分作者、作品所绘场景、后人的题跋和版本。",'sourceLens','宋元画作','画中场景','全国规模','画面取舍与出处'],
    ["sui-liuqiu-voyages-and-court-record","从《隋书》的流求记述追查早期跨海活动","隋炀帝时期曾三次派人前往流求，史书留下相关记述。新版教材用这些材料讨论当时大陆与台湾地区的早期交往。把出航记录和后来对地点、航线的考证分开，有助于读懂史料能回答的问题。",'transcribed','流求记载','隋书记述','后世示意图','若据相同史书绘成，图提供空间整理而非新增独立记录。'],
    ["su-song-water-driven-observation-instrument","从苏颂的水运仪象台区分天文观测与计时装置","北宋苏颂主持建造水运仪象台，以水力带动机械装置，把天文观测、演示和计时等功能结合起来。研究这项成果可以对照结构记述、图说、观测记录及复原材料。",'observatory'],
    ["ming-founding-and-beijing-capital","区分明朝建立、元朝退回北方和迁都北京","1368年朱元璋建立明朝，以应天府为都。同年明军占领元大都，元朝在中原的统治结束。明成祖时期，明朝迁都北京。建国、扩大统治范围和迁都应当在不同的时间节点上理解。",'phase','明初政局',['建立明朝','占领大都','迁都北京'],['1368 年应天府','同年元退出中原','明成祖时期']],
    ["ming-inner-cabinet-and-supervision","区分明代内阁辅政与厂卫监督","明成祖时逐渐形成内阁，由大学士协助处理政务，内阁有拟议的作用，最终决定权在皇帝。明朝还设置锦衣卫和东厂等机构，用于侦察、监督等事务。可以用文书分辨辅政、监察和皇帝裁决。",'decisionDesk','明代内阁','内阁','辅助拟议','执行机构',0],
    ["ming-nuerkan-frontier-administration","用地方记录辨认明代东北的奴儿干都司","明成祖时期，明朝在东北地区设置奴儿干都司，统辖当地有关卫所。碑刻、官员活动与制度记载可帮助说明治理设置。应区分行政机构的设置与一次出使的记载。",'records','奴儿干都司',['时期','所在区域','职能'],'明成祖时期','东北','统辖相关卫所'],
    ["ming-qi-jiguang-coastal-protection","从沿海史料解释戚继光抗倭保护的对象","明朝中后期，东南沿海受到倭寇侵扰。戚继光等参与抵抗，沿海侵扰逐步受到遏制。研究这类史事可用朝廷和地方记录说明冲突及其社会影响，也应把不同来源居民与侵扰活动的人员区分开。",'records','戚继光抗倭',['时段','地理范围','史事对象'],'明朝中后期','东南沿海','沿海居民与生产',1],
    ["ming-late-diplomacy-longqing-and-korea","区分隆庆和议与万历援朝的对象与影响","明隆庆年间，明廷与蒙古俺答汗达成和议，边境往来和互市得到发展。后来日本侵略朝鲜，明朝在万历年间派援军参与援朝。两项史事涉及不同地区、对象与国家间关系。",'table','明代对外交往',['隆庆和议','万历援朝'],['对象','事项'],[['俺答汗','和议互市'],['朝鲜','军事援助']],0,1,'区分往来记录与原因推测。'],
    ["ming-maritime-rules-and-macao-lease","用港口与管理记录理解明代海贸和澳门租住","明代海上管理政策随时期变化。隆庆年间允许商人由福建月港等受管口岸开展部分海外贸易。此前葡萄牙人取得在澳门的租住权。租住安排会涉及地方官府管理，并不能凭外国商人活动推定全部管理权变化。",'table','明代海上管理',['澳门','月港'],['当事对象','安排'],[['葡萄牙人','租住'],['出海商人','受管贸易']],0,0,'租住不能推定全部管理权转移。'],
    ["qing-tibet-religious-titles-and-administration","用不同文书辨认清朝治理西藏的制度","清朝册封达赖、班禅称号，派驻藏大臣参与管理西藏地方事务，后来还制定相关章程，规定部分地方事务和宗教事务的管理。不同制度有各自的设立时段和职责，应按材料分别解释。",'concertina','清朝治理西藏',['材料','对象','可查'],[['册封','册封文书','宗教领袖','称号'],['驻藏大臣','任命材料','官员','参与管理'],['章程','规定文本','地方事务','制度安排']]],
    ["qing-amur-and-nerchinsk-treaty","用时序区分雅克萨边境冲突与尼布楚议界","沙俄进入黑龙江流域，清廷在雅克萨采取反制。双方之后谈判，1689年签订《尼布楚条约》，划定相关边界。战争史事、谈判文献与条约规定可以相互帮助理解，但各自说明不同的历史问题。",'phase','清初议界',['雅克萨冲突','谈判','条约'],['边境交锋','讨论边界','1689 年尼布楚条约'],2],
    ["qing-frontier-range-maritime-records","按时点区分清代疆域图与岛屿治理文献","清前期边疆治理形成广阔疆域。读清代疆域图要结合绘制年份和陆海图例。新版教材还用地方记载、海图等材料说明钓鱼岛、南沙诸岛相关治理史事。海上地名、人员活动和行政管理需要对应证据。",'archive','清代时点','疆域图','某时段范围','岛屿文献','管理措施','今界原样'],
    ["qing-grand-council-decision-chain","用奏折处理流程理解清代军机处","雍正时期设军机处，后来成为处理重要军政事务的常设机构。军机大臣可参与议政、拟旨和处理奏折，重要决定仍由皇帝裁定，相关部门奉行。判断机构权力要关注它可以自行决定什么。",'decisionDesk','清代军机处','军机处','办理要务','承办机构',1],
    ["qing-literary-inquisition-and-book-control","从案件和目录区分文字狱与出版控制","清代一些作者因文字内容被指触犯统治而遭查办，形成文字狱。清廷还实施书籍审查，既组织编纂典籍，也曾对不合统治要求的作品查禁。研究文化控制可以对照案件记录、收书与禁毁目录。",'table','文字与出版',['文字狱','出版控制'],['资料','直接反映'],[['查办案件','具体遭遇'],['禁毁目录','书目范围']],0,1,'一项案件不能代表全部出版物。'],
    ["qing-canton-trade-scope-and-diplomacy","区分清代通商限制、广州十三行与马戛尔尼来华","清朝对海外通商的规定随时代改变。1757年以后，广州成为西洋商船来华贸易的指定口岸，相关贸易通过行商等渠道管理。1793年马戛尔尼使团来华，英国扩大通商等要求未获清廷同意。要区分指定口岸、贸易活动和外交往来。",'lineTime','清代通商与外交',[1757,1793],['指定口岸','使团来华']],
    ["ming-qing-merchant-guilds-and-market-networks","从账册与会馆判断晋商、徽商的经营联系","明清商品交换日益活跃，出现晋商、徽商等地域性商人群体。会馆、贸易账册和货物文书可以显示商人怎样依托乡里或业务联系在多地经营。籍贯和交易发生地并不必然相同。",'archive','地域商人','贸易账册','交易关系','会馆记录','同乡联系','全部商人规模'],
    ["xu-xiake-field-notes-and-landforms","从行程和观察材料理解《徐霞客游记》","徐霞客在明代长期旅行并记述经过地区的山川、地形、水文和地方社会。他的材料对喀斯特地貌等有细致观察。使用游记需要记录路线和日期，分清眼见、转述及后人整理。",'records','徐霞客游记',['时代','调查对象','记录类型'],'明代','山川地形水文','行程与见闻'],
    ["li-shizhen-bencao-classification-history","用《本草纲目》认识明代药物知识的整理","明代李时珍撰写《本草纲目》，汇辑、辨析和分类早期药物知识，并纳入辨认和观察材料。古医药著作可研究当时知识的积累与组织方式。判断现代医学用途需要相应当代证据。",'phase','本草知识整理',['汇辑','辨析','分类'],['早期资料','对读观察记录','编排知识条目']],
    ["ming-geometry-translation-and-proof-language","用版本和术语辨认《几何原本》的明代翻译","明代徐光启与利玛窦合作翻译《几何原本》的前六卷。这项工作将一些几何概念和演绎表达介绍给中文读者。可从对照底本、译名与不同版本研究如何交流科学知识。",'records','几何原本',['合译者甲','合译者乙','范围'],'徐光启','利玛窦','前六卷',2],
    ["song-yingxing-production-documentation","用《天工开物》辨认明代生产图说与工艺分工","宋应星的《天工开物》系统记录明代多种农业与手工业技艺，用文字和图画展示原料、器具及生产环节。结合不同版本、作坊遗迹与工具，可理解技术积累及生产组织。",'archive','天工开物','原书插图','器具形态','配套文字','分工环节','全国总产量'],
    ["ming-beijing-urban-axis-and-functions","用宫城、皇城与城市空间认识明代北京","明代北京城在元大都基础上改建。宫城、皇城及城内外其他空间有不同用途，主要建筑沿明确轴线布局。地理图与工程史料可以帮助辨认城市功能和建设的不同阶段。",'nestedCity'],
    ["ming-qing-intellectual-arguments-and-experience","比较明清思想家的问题意识和论证","王守仁提出心学主张，以知行关系讨论道德修养。明末清初黄宗羲等人讨论君主专制及治国问题，顾炎武、王夫之等也有各自论述。比较时应列出作者面对的问题、理由与时代条件。",'table','思想议题',['王守仁','黄宗羲'],['时段','问题'],[['明代','知行关系'],['明末清初','君主与治国']],0,1,'比较时须核作者和论证语境。'],
    ["ming-qing-novels-social-imagination","用作品背景辨认明清小说的叙事与社会线索","明清小说繁荣，《三国演义》《水浒传》《西游记》《红楼梦》等是代表作。通行教材将它们分别与罗贯中、施耐庵、吴承恩、曹雪芹联系。作品的叙述时代和创作方式各有差异。作品可提示历史记忆与社会影像，具体史事需要查独立文献。",'archive','明清小说','作品文本','叙事情境','相关史料','历史背景','每幕皆实录'],
    ["ming-qing-kunqu-peking-opera-and-performance","用剧本、声腔与演出记录辨认昆曲和京剧的发展","昆曲在明代发展，汤显祖创作《牡丹亭》等剧作。清代徽班等进京演出，不同声腔和表演传统交流，逐步形成京剧。剧本能说明故事与唱词，演出与声腔演化应结合剧场、演员及传播资料。",'table','戏曲资料',['昆曲','京剧'],['时间线索','资料'],[['明代发展','牡丹亭剧作'],['清代形成','演出记录']],0,1,'剧本不能独立证明每次演出情况。'],
    ["festival-origins-and-layers-of-tradition","把节日传说、早期记载和后续习俗分别放入时间线","节日习俗会在不同时期形成、融入其他活动并继续变化。端午纪念屈原等传说承载地方记忆和文化意义。最早可查的记述、传说所讲的时代与今天的实践需要分别记录。",'phase','习俗资料形成',['较早记载','后出材料','当代调查'],['仅证当时已有','辨认传说与增补','只及观测地点']],
    ["festival-dates-lunar-calendar-and-solar-terms","区分农历月日、节气和公历记录节日","春节、端午、中秋等按农历月日安排。清明既是传统节日，也与二十四节气中的清明相连；节气反映太阳周年运行的时序。在年表中应给每条材料标明使用的纪时规则。",'branches','节日依据',['农历月日','节气'],[['春节',1],['中秋节',1],['清明节',2]]],
    ["festival-local-history-research-and-sharing","用可复查的多地资料记录节日传承","观察节日可倡导比较家乡公开记录、地方志和经同意的访谈材料。记录时注明具体时段、地点，并区分亲历和转述。提出传承或变化的解释时，明确材料所涉及的群体及范围。",'review','节日比较',['注明各地记录年月','访谈须尊重意愿','核对相同习俗项目']],
    ["document-reading-claim-and-context","在文献史料中提取主张并保留话语背景","读文献史料，先查作者和成文背景，再定位人物、事件和核心说法。摘录应标明说话者、对象及条件，区分作者评论、亲历情况与转述。查独立材料有助于判断是否取得准确解释。",'review','文献语境',['作者与成文背景','原说法与具体对象','摘记注明出处']],
    ["event-elements-evidence-card","用史事要素卡区分起因、经过、结果和影响","一张史事要素卡可记录时间、地点、人物、原因、过程、结果及影响。不同材料未必包含全部要素。记录时给各要素配出处，区分可以直接确认的部分和需要解释、补证的部分。",'phase','史事要素',['起因','经过','结果','影响'],['发生条件','行动进程','直接结局','后续变化']],
    ["zhang-juzheng-reform-office-and-taxes","区分张居正改革中的官员考核与赋役调整","明万历初年，张居正主持改革。考成办法用于督促官员完成政务，一条鞭法等措施整理赋役征收。分析改革成效可分别查办理事项、地方赋税与财政变化，还要考虑执行范围和持续时间。",'table','张居正改革',['官员考核','赋役调整'],['对象','查核材料'],[['官员','考成记录'],['赋役','地方账册']],0,1,'对照执行证据，不用目标替代落实情况。'],
    ["eight-banners-households-and-state-organization","从编户与职责辨认八旗制度的组织特点","努尔哈赤在后金形成过程中建立和发展八旗组织。八旗不仅承担军事职能，也涉及编组人口、家庭管理和社会生活。观察旗籍与办事资料，可以理解这套组织怎样进入后金和清初社会。",'archive','八旗组织','旗籍','人口编组','军务档案','军事职责','只有军事用途']
  ],{statesMap,standardQin,annals,canalTrunk,parallel,records,oneFactor,concertina,routeCompare,bridgeZhao,printer,table,sourceLens,archive,phase,originals,transcribed,observatory,decisionDesk,lineTime,nestedCity,branches,review});

  const pair=(name,a,b,u,op='sum',p='甲',q='乙',k=0)=>['按'+name+'读两份记录。拖动条带的读数，切换统计边界或比较对象。均为纸面练习数据。',[R(p,0,a*2,a,u),R(q,0,b*2,b,u),C('突出显示',[p,q],k)],([m,n,t])=>{
    const z=[m,n],s=m+n,d=(m-n)*(t?-1:1),M=Math.max(1,m,n);
    return [head(name+' · '+u)+repeat(2,i=>words(54,71+i*60,[p,q][i],82)+bar(101,55+i*60,183,z[i],M,i===t?teal:slate,fog)+words(314,71+i*60,z[i],54))+track(t,z[t],2*(t?b:a)),
      '选中'+[p,q][t]+' '+z[t]+' '+u+'。'+(op==='net'?'按'+p+'减'+q+'，净变化 '+(m-n)+' '+u+'。':op==='sum'?'合计 '+s+' '+u+'。'+(s?'所选部分占 '+round(z[t]*100/s,2)+'%。':'总数为零，比例无定义。'):'选中项与另一项相差 '+abs(d)+' '+u+'。'+(d>0?'所选较高。':d<0?'所选较低。':'两项相等。'))];
  }];
  const series=(name,v,u,a=0,k=1)=>['逐点检查'+name+'的变化。选择比较起点与区间终点，注意保持坐标单位一致。示意折线只连接原始记录。',[R('终点序号',2,v.length,k+1,''),C('起点',['相邻前点','第一点'],a)],([n,s])=>{
    const b=n-1,f=s?0:b-1,hi=Math.max(...v),lo=Math.min(...v),X=i=>42+i*276/(v.length-1),Y=i=>135-74*(v[i]-lo)/(hi-lo);
    return [head(name+' · '+u+(s?' · 首点起':' · 相邻'))+frame(42,61,276,74,v.length-1,3)+repeat(v.length,i=>(i?line(X(i-1),Y(i-1),X(i),Y(i),i>f&&i<=b?rose:teal,3):'')+pin(X(i),Y(i),i===b?rose:blue)+words(X(i),Y(i)-13,v[i],62)+words(X(i),157,'#'+(i+1),62))+track(0,n-2,v.length-2),
      '第 '+(f+1)+' 至 '+n+' 点，'+v[f]+' → '+v[b]+'，净变化 '+round(v[b]-v[f])+' '+u+'。'];
  }];

  const ageRange=(name,a,b,q)=>['沿距今年代尺拖动考古游标，向右越接近今天。比较一个时间点与报告范围，再切换要核查的结论。数值只作约数。',[R('距今',b-500,a+500,q,'年',100),C('研究对象',['年代范围','确切起始'])],([n,k])=>{
    const X=x=>29+(a+500-x)*302/(a+1000-b),inside=n>=b&&n<=a;
    return [head(name)+line(29,93,331,93,fog,9)+line(X(a),93,X(b),93,teal,12)+repeat(2,i=>words(X(i?b:a),127,i?b:a,84))+pin(X(n),93)+
      tag(clamp(X(n),70,290),61,n+' 年前',132,wash)+track(0,n-b+500,a-b+1000),
      '距今约 '+n+' 年，'+(inside?'落在报告范围内。':'在报告范围之外。')+(k?'遗存年代不是整个现象的确切起始。':'不能据此为每一件器物确定年份。')];
  }];
  const cyclical=()=>['从题给甲子年出发，拖动年差。天干与地支各自依次循环，只有两环同时回到起点才重复同一干支。',[R('经过',0,120,24,'年'),C('视图',['干支环','相同组合'])],([n,k])=>{
    const letters=['甲乙丙丁戊己庚辛壬癸','子丑寅卯辰巳午未申酉戌亥'],key=letters[0][n%10]+letters[1][n%12];
    return [head((184+n)+' 年 · '+key+'年')+(k?line(40,101,320,101,slate,2)+repeat(3,i=>tap(0,i*60,tag(53+127*i,101,184+60*i,88,n===i*60?sand:paper)))+pin(53+254*n/120,133):
      repeat(2,i=>{const v=letters[i],x=94+172*i;return dot(x,98,51,ivory,ochre,1)+repeat(v.length,j=>{const a=360*j/v.length,u=x+50*sin(a),z=98-50*cos(a);return dot(u,z,11,n%v.length===j?coral:paper)+words(u,z+5,v[j],19,n%v.length===j?paper:ink,13)})+words(x,104,v[n%v.length],42,earth,21)}))+
      track(0,n,120),
      '184 年后 '+n+' 年为 '+key+'年。'+(n%60?'还差 '+(60-n%60)+' 年可到下一次甲子。':'干支组合相同，仍需其他年代线索定位。')];
  }];
  const regnalYear=()=>['给一位虚构君主排两套年号。移动改元位置，再选在位年次。对读同一年的在位次序和年号次序，假定即位当年起算。',[R('启用乙',2,9,5,'年'),R('在位第',1,10,5,'年')],([a,n])=>{
    const txt=i=>{const m=i<a?i:i-a+1;return (i<a?'甲':'乙')+(m===1?'元':m)};
    return [head('在位第 '+n+' 年 · '+txt(n)+'年')+repeat(10,i=>tap(1,i+1,tag(27+i*34,71,i+1,31,i+1===n?ocean:paper,i+1===n?paper:ink)+
      rect(11+i*34,101,32,36,i+1<a?sky:peach,4)+words(27+i*34,124,txt(i+1),31)))+track(0,a-2,7),
      '上栏按在位次序，乙元年在第 '+a+' 年。所选是'+txt(n)+'年，不能只见“元年”便认作即位。'];
  }];
  const cartoKeys=(name,keys,topics,q)=>['在图上点选图例或分层查看。点、范围和线条表达不同信息。图仅用于练符号，位置不对应实际政区，未画出的内容不能当作不存在。',[C('图例',keys,q),C('背景',['叠加','单层'])],([k,j])=>{
    const symbol=(i,art)=>tap(0,i,fade(i===k?1:j?0:.32,art));
    const boundary=path('M248 46L192 70L216 95L147 152','none',plum,3).replace('stroke-linejoin','stroke-dasharray="7 4" stroke-linejoin');
    const zone=path('M71 67L137 55L180 81L248 104L167 143L55 130Z',leaf,forest,2);
    const dots=repeat(3,i=>pin([68,145,261][i],[91,75,128][i],coral));
    const star=(x,y)=>place(x,y,path('M0 -15L4 -5H15L6 2L10 12L0 6L-10 12L-6 2L-15 -5H-4Z',coral,earth,1));
    const road=path('M53 106L123 86L183 105L260 90L312 104','none',earth,5);
    const tile=path('M96 104H124L128 114L119 132H102L93 114Z',sky,ocean,1.5)+oval(110,104,14,4,ivory,ocean,1.5);
    const bands=repeat(8,i=>line(92+i*17,60,54+i*17,139,green,4));
    const keysByName={
      '宋代经济分布':[dots,zone,tile+place(266,76,rect(-17,-11,34,22,peach,2,earth)+repeat(4,i=>line(-12+i*7,-11,-12+i*7,10,clay,1.4)))],
      '内迁分布图':[dots,bands,boundary],
      '西汉形势图':[dots,boundary,line(69,46,263,150,slate,3)],
      '武昌起义与响应':[star(172,111),zone,boundary],
      '印加道路示意':[dots,boundary,road],
      '历史区域图':[dots,road,boundary],
      '起义中心':[star(127,94),zone,boundary]
    };
    const signs=keysByName[name]||[dots,zone,boundary];
    return [head(name+' · 图例示意')+rect(20,43,320,111,'#f3ebd4',5)+path('M31 99Q97 29 153 107T332 83','none',sea,3)+
      [1,2,0].map(r=>symbol(r,signs[r])).join('')+choose(keys,k,0),keys[k]+' · '+topics[k]+'。'+(j?'只读选中图例。':'并列符号时仍须分别读取。')];
  }];
  const coastArc=()=>['沿海岸选择标记段，切换到内陆观察层，检查岸段记录能否说明内陆定居的范围。示意图不对应实际地图。',[R('岸段',1,7,4,'段'),C('图层',['岸段','内陆'])],([n,h])=>{
    const X=i=>193+34*sin(i*29),Y=i=>46+i*15;
    return [head('岸段标记 · 教学示意')+rect(12,43,336,115,sand,2)+path('M345 43H193'+repeat(8,i=>'L'+X(i)+' '+Y(i))+'H345Z',sea)+
      repeat(7,i=>tap(0,i+1,line(X(i),Y(i),X(i+1),Y(i+1),i===n-1?rose:earth,i===n-1?6:2)))+
      (h?tag(84,96,'内陆缺记录',122,ivory):tag(288,96,'第 '+n+' 段',102,ivory))+track(0,n-1,6),
      '岸段 '+n+' 有定居记录。'+(h?'内陆未标注，不能据此判断有或无定居。':'短线只代表岸段，不表示行政边界。')];
  }];
  const cropGlyph=()=>['照给定图例点亮农业活动底纹，并对照稻穗符号。再打开另一处同时有两类标记的谷地，对比能下的判断。均为课堂模拟图。',[C('谷地',['仅有斜纹','另有稻穗']),C('视图',['图例齐显','隐藏底纹'])],([a,b])=>[
    head('农业活动图 · 符号演示')+rect(26,45,307,104,mint,4)+path('M35 95Q113 42 172 109T326 106','none',sea,4)+
      (!b?repeat(14,i=>line(48+i*19,55,31+i*19,139,forest,2)):'')+
      (a?place(171,128,line(0,0,0,-65,earth,4)+repeat(8,i=>place(0,-21-6*i,oval(i%2?7:-7,0,5,10,gold,ochre),1,i%2?44:-44))):'')+
      choose(['谷地甲','谷地乙'],a,0),
      (a?'乙有稻穗记录，可以进一步查稻作。':'甲没有稻穗图标，不能推断一定没有稻作。')+(b?'此时底纹被主动隐藏。':'斜纹只表示有农业活动。')]];
  const squareMarket=(q)=>['在概略坊市图上选择起点和目的。切换交易时段，比较居住空间、集中市场和城内通道。示意不复原具体街坊。',[C('目的',['回住所','集中交易'],q),C('时段',['市开','市闭'])],([k,h])=>{
    return [head('唐长安 · 坊市分区示意')+repeat(6,i=>{
      const x=15+i%3*114,y=46+61*Math.floor(i/3);
      return tap(0,i===5?1:0,rect(x,y,99,47,i===5?peach:mint,3,slate)+
        (i===5?gateHouse(x+19,y+34,.52):house(x+20,y+36,.75))+words(x+65,y+29,i===5?'市':'坊',43));
    })+(k?line(117,69,117,100,ocean,3)+line(117,100,233,100,ocean,3)+arrow(233,100,233,130,h?rose:teal,3):arrow(117,69,83,69,ocean,3))+
      tag(180,178,k?h?'交易区 · 已闭':'集中交易区':'居住区',195,k&&h?peach:mint),
      (k?'从坊到市，按严格分区检查市场开放时间。':'居住区称为坊。')+(h?'目前标为闭市。':'目前标为开市。')];
  }];
  const worksIndex=(name,copies,fields,u,v)=>['分别按作品与实物载体两种口径清点目录。选中记录后比较编排单位，再切换是否重复登记同一作品。数字仅为课堂目录样例。',[C('凭证',['记录甲','记录乙']),C('合并',['载体分别列','同作归一'])],([n,k])=>[
    head(name)+repeat(2,i=>tap(0,i,slip(10+i*174,51,166,95,i===n)+words(92+i*174,75,copies[i],140)+
      repeat(fields[i],j=>rect(31+i*174+j*129/fields[i],87,Math.max(3,120/fields[i]-2),25,j%2?clay:teal,1))+words(94+i*174,136,fields[i]+u,139)))+
      tag(180,174,k?'同一作品 · 1 种':'分列两条记录',245,mint),
      '选中'+copies[n]+'，登记 '+fields[n]+u+'。'+(k?'同一作品不要重复计为两种。':v)]];
  const dualDeposit=()=>['移动同一片聚落中物品的分配比例。比较两户储藏和整个聚落的总量，再移除其他家庭资料，检查能否只凭一户重建全貌。数量均为假设。',[R('甲户',0,12,8,'份'),C('显示',['两户','仅甲'])],([n,k])=>[
    split('家庭甲','家庭乙')+repeat(2,i=>house(90+178*i,91,1.44)+(i&&k?tag(269,140,'未见记录',131,fog):repeat(i?12-n:n,j=>oval(45+178*i+30*(j%4),110+18*Math.floor(j/4),11,7,sand,earth))))+
      track(0,n,12),
    '甲有 '+n+' 份，'+(k?'乙未给资料，不能从单户判断整体差异。':'乙有 '+(12-n)+' 份，相差 '+abs(2*n-12)+' 份。')+'储藏差异本身还不能确定所有权制度。']];
  const circularMonth=()=>['转动节气指针。外圈为节气序次，内圈为示意月序，观察二十四个节气和十二个月怎样对应。只作数量配对，不换算具体日期和月长。',[R('节气序号',1,24,9,''),C('内圈',['月序','两项一组'])],([n,k])=>{
    const m=Math.ceil(n/2);
    return [board()+dot(107,99,82,ivory,ochre,1)+repeat(24,i=>tap(0,i+1,dot(107+81*sin(15*i),99-81*cos(15*i),7,i+1===n?rose:Math.floor(i/2)%2?sand:sea)))+
      repeat(12,i=>words(107+57*sin(30*i+7.5),104-57*cos(30*i+7.5),i+1,22,m===i+1?rose:ink,13))+words(107,105,k?'两项一组':m+' 月',72,earth)+
      tag(274,68,'节气序 '+n,139,mint)+tag(274,128,'月序 '+m,139,peach),
      '第 '+n+' 项在第 '+m+' 对。'+(k?'24 ÷ 12 = 2，两个计量层次不同。':'月序不能直接当节气序次。')];
  }];
  register([
    ["prehistoric-storage-access-and-stable-social-differences","用家庭储藏与聚落记录理解早期占有和社会分化","农业发展和定居使一些聚落能够储存更多物品。储存地点不一定就是所有权证据，应比较谁长期管理或支配储藏、贵重物品和公共设施。可用成组住所、墓葬、作坊等资料考察差异是否延续及如何形成。",'dualDeposit'],
    ["distinguish-song-urban-wazi-markets-from-goulan-performance-spaces","从摊贩和演出记录分清宋代瓦子与勾栏","宋代城市中的瓦子兼有娱乐和商业活动，其中专门供演出的场所称作勾栏。记录一个说书场所与记录整个市场有不同的观察范围。",'filter','瓦子中的场所',['勾栏','普通摊位','城外集市'],'属于本例瓦子',[0,1],'专供演出',[0],0],
    ["distinguish-a-sites-occupation-range-from-the-date-of-an-individual-artifact","区分遗址活动年代范围与单件遗物的具体年代","遗址的年代范围可综合多个地层与材料。若要给一件具体遗物定年，应查该件的出土层位和相应测年依据。",'ageRange','遗址所标年代',5300,4300,4700],
    ["disambiguate-a-sexagenary-year-with-a-dated-reference-and-a-time-window","用已知纪年和时间范围辨认重复出现的干支年","同一个干支组合每六十年再次出现。由已知对应年份向前、向后相差六十年列候选，再用实物年代范围、人物活动年代或其他记载筛选；范围内仍有两个候选时应保留不确定性。",'cyclical'],
    ["distinguish-a-rulers-first-year-from-the-first-year-of-an-era-name","区分君主在位元年与改用年号后的元年","王位纪年从君主即位起算，年号纪年从启用某个年号起算。同一君主可以使用多个年号，所以出现元年不一定意味着换了君主。换算时先查明哪一个元年，再判断年份的计数方向。",'regnalYear'],
    ["select-a-qing-reference-work-by-its-entries-excerpts-or-four-divisions","按字头、分类摘录和经史子集区分清代典籍的用途","《康熙字典》以字为查检对象。《古今图书集成》按主题分类汇集材料。《四库全书》按经、史、子、集分部收书。研究者先说明要查的是一个字、一个主题的摘引，还是某部著作及其分类，再记录所用版本。",'concertina','清代书目检索',['检索线索','整理方式','适用问题'],[['康熙字典','字头','逐字查检','字义'],['古今图书集成','类目','分类汇集','类目资料'],['四库全书','目录','经史子集','部类归属']]],
    ["bound-claims-about-festival-customs-from-a-dated-genre-painting","用有年代和地点的风俗画核对节日习俗","画面能呈现作者选择表现的活动。作者、时代和题材帮助确定其适用范围。讨论习俗怎样延续或变化，要在另一时期寻找同一类活动的独立材料，同时保留地域差异。",'sourceLens','村庆题材','选取的活动','全江南普及','明代江南题材 · 查题注'],
    ["separate-a-quoted-speaker-from-a-biographer-and-a-modern-gloss","分清史传引语的说话者、编撰者与现代注释者","史料中的话语可以由人物说出，经后人编撰的史书保存，再由教材作出解释。引用时要分别注明所述人物、记录此话的作品和现代释义来源。评价其可信度时，还可追查编撰者能够接触哪些早期材料。",'phase','史传引语',['说话者','编撰者','注释者'],['原叙述中的人','整理记载','现代解释']],
    ["distinguish-the-earliest-known-print-evidence-from-an-invention-date","区分现存早期印刷广告与广告实际起源时间","本页以现有实物介绍早期印刷广告。可靠断代可以说明某种商业做法当时已经出现；谁最先使用、是否普遍，需要不同地点与年代的材料继续检验。",'archive','早期广告','实物','现存样式','断代资料','已知时点','实际最早'],
    ["keep-the-degree-of-certainty-in-a-prehistoric-comparison-table","在古人类生活比较表中保留推测语气","从叙述转成表格时，格子短也要保留原有把握程度。用火的证据和获得火种方式的证据可以分栏填写。",'branches','比较材料语气',['可见','还需核实'],[['遗址位置',1],['可能用途',2],['推测活动',2]]],
    ["separate-the-warring-states-from-the-compilation-date-of-its-sources","给历史书同时标明记述时代和编订时代","后代编订的文本可以记述更早的历史。说明来源时，把时代字段落到相应对象上，再判断编者和事件的关系。",'records','历史书两种时间',['记述对象','编订时间','证据边界'],'较早史事','后出文本','须核查材料来源'],
    ["compare-legal-praise-and-enforcement-records-in-a-reform","把对变法的总体评价同实际执行记录分开","一段历史叙述中的评价可以提出可检验的主张。核验执行情况要看某些具体记录的对象、时间和处理经过。",'archive','商鞅变法','总体评价','赏罚分明','执行档案','具体做法','全部执行'],
    ["compare-mencius-and-xunzi-within-confucianism","从同一学派的内部比较孟子和荀子的治理主张","同属儒家并不保证每位作者使用相同的治理方案。阅读时先识别各文本重点，再比较他们回应的社会问题。",'table','儒家内部比较',['孟子','荀子'],['共同点','侧重点'],[['儒家','重民少盘剥'],['儒家','礼法并用']],0,1,'同一学派有不同问题意识。'],
    ["identify-channels-of-exchange-among-warring-states-schools","从写作与辩论痕迹判断学派之间的交流","同一时代出现多部著作可以说明思想活动活跃。若要证明两种观点相互影响，要寻找引用、回应、承接或反驳的具体证据。",'filter','思想回应',['引用并反驳','同时期著述','引语抄录'],'提到对方观点',[0,2],'回应其论证',[0],0],
    ["compare-song-yuan-trading-partner-counts-without-inferring-trade-value","用宋元贸易伙伴数区分交往范围与贸易金额","本页用“国家和地区”说明宋元海外贸易联系的范围，列宋朝五六十个、元朝超过140个；又另列商品种类和港口，指标单位各异。",'table','海外联系',['宋','元'],['国家和地区','金额'],[['约五六十','未给'],['超过 140','未给']],1,0,'约数和下限不支持确切相减。'],
    ["compare-tang-silla-exchange-evidence-by-people-goods-and-culture","用不同材料区分唐与新罗交往的内容和方向","“与新罗的交往”正文分别列使节留学、商贸、制度技术传入新罗，以及朝鲜半岛音乐传入唐朝宫廷和民间；材料研读引用遣使献方物与“颇知书记”等记载。引文没有交易总额或音乐传播的数值。",'routeCompare','唐代与新罗',['唐朝','新罗'],[['赴唐求学',0,'来唐学习'],['制度技术东传',1,'制度技术传入新罗']],0],
    ["han-xizai-banquet-copy-visible-scenes-and-motive-evidence","读《韩熙载夜宴图》摹本时区分场景与动机","教材将图版标为摹本局部。图画保留人物、乐器和聚会场景的表现。历史人物举行宴饮的具体缘由，需要同文献记述的时间和作者比较，并看记录能支持哪一步解释。",'sourceLens','夜宴图','画中宴饮','人物内心','摹本局部 · 查题注',1],
    ["western-xia-coin-and-command-token-evidence-roles","用西夏铜币和敕牌图区分交易与政务证据","原页一幅图的器物是西夏铜币，题注给出译读。另一件是用来传达信息的敕牌。两件器物都能说明文字使用，但器类和用途不同，各能支持的主张也不同。",'table','西夏文字实物',['铜币','敕牌'],['来源字段','用途线索'],[['钱文译读','交易'],['文字题注','政务']],0,1,'不同载体要分栏。'],
    ["tiangong-kaiwu-preface-and-editorial-order-as-evidence","结合《天工开物》序言解释谷物与金玉的卷次","书序说明为什么先写五谷、再写其他门类，最后安排金玉。目录顺序结合书序能反映作者的编写取舍。要比较特定时期各行各业的产量，还要查另有口径的资料。",'phase','天工开物卷次',['开篇','中间','末尾'],['五谷','其他生产门类','金玉']],
    ["check-actual-year-gaps-on-an-unscaled-historical-sequence","核对等距事件图中的实际年代间隔","第91页单元页把420、439、494年三个标点依次画在相近间距的位置，实际相邻年差不同。",'lineTime','同尺比较建政年份',[960,1038],['北宋建立','西夏建立']],
    ["identify-shared-modern-jurisdictions-without-merging-ancient-places","分别记录古地图地点和今地行政归属","第94页图旁将樊城、襄阳都标作今湖北襄阳，图中仍分别标了两个地点，并另外解释其他古今地名。",'table','今地归属',['樊城','襄阳'],['历史标点','今地'],[['甲点','湖北襄阳'],['乙点','湖北襄阳']],1,1,'两处旧地点不能因今地相同而合并。'],
    ["compare-founding-dates-by-the-event-used-as-a-milestone","按史料采用的建国事件解释两种年份","第95页正文分别写孙权222年称吴王、229年称帝，脚注6说明也有学者用称吴王为吴国建国标志。",'lineTime','孙权的两个政治节点',[222,229],['称吴王','称帝']],
    ["keep-households-and-people-distinct-in-migration-records","给内迁记录的户数和人数分别注明口径","第100页末段并列西晋关中人口和内迁各族所占比例，并以户数描述迁入汾河流域的另一人群。",'table','人口资料',['关中','汾河流域'],['记述','单位'],[['一百多万','人'],['数万','户']],0,1,'不混合人数与户数。'],
    ["read-overlapping-settlement-patterns-without-turning-them-into-borders","区分分布纹样相邻与政权边界","第101页内迁分布图分别用纹样标族群分布、虚线标政权部族界，课后另引文化认同材料。",'cartoKeys','内迁分布图',['地点','分布区域','示意界线'],['位置标记','纹样指族群分布','虚线区分范围'],1],
    ["compare-two-period-descriptions-of-jiangnan-on-matched-features","用共同观察项目比较两部史书里的江南","第106页课后活动1并列《史记·货殖列传》和《宋书》关于江南的描述，引导比较经济面貌。",'oneFactor','两书中的江南',['来源','地区','项目'],[['史记','宋书'],['江南','别处'],['经济','其他主题']],[1,0,1]],
    ["read-a-depicted-furnishing-as-evidence-of-use-with-copy-provenance","借图中坐具理解生活交流并注明摹本来源","第111页课后活动用箭头指出《北齐校书图》摹本局部中所见胡床，要求联系民族交往解释生活变化。",'sourceLens','校书图','胡床形态','普及比例','北齐校书图 · 摹本局部'],
    ["follow-the-direction-and-sample-limits-of-a-surname-table","沿表头辨认改姓方向及样例范围","第112页课后活动2将鲜卑姓与改为汉姓分成两组并列表，呈现改革的若干样例及讨论题。",'records','改姓对照',['原姓栏','改后栏','范围'],'拓跋','元','课本选例',1],
    ["huang-daopo-trace-learning-transmission-and-a-production-center","从黄道婆材料追踪技术学习、改进与传播","黄道婆人物材料写到她从海南崖州一带学得黎族地区的棉纺织技术，回松江乌泥泾后推广并改进工具。该处和正文共同说明松江后来成为棉纺织生产中心。",'phase','黄道婆技术传播',['崖州一带','返回松江','推广改进'],['学习棉纺织技术','乌泥泾','改进工具与传播']],
    ["song-street-scene-check-storefront-placement-with-text","用街市图和正文互证店铺的空间位置","原页《清明上河图》街市场景局部展示街道与临街店铺，邻页正文说明北宋大城市中店铺可在人员聚集、流动较多的地方开设。两类材料可以共同支持对经营空间的判断。",'parallel','店铺位置','街市局部','制度叙述',['可见临街店铺','人流处可开店'],'商铺可位于人员往来处',1],
    ["song-economy-map-read-city-points-crop-areas-and-product-symbols","按图例区分城市点、作物区与产品符号","《宋代经济分布图》用点状符号表示城市，用区域表示主要粮食作物产区，并另列产品符号。判断每类信息前要先确定图例所表示的对象。",'cartoKeys','宋代经济分布',['城市点','农作区','产品图标'],['城市位置','主要粮食作物产区','产品类别不能当作数量'],0],
    ["song-yuan-trade-goods-verify-export-and-import-from-the-port-perspective","以中国港口为参照判断货物进出口","原页概述中国以输出瓷器、茶叶和丝织品为主，较多进口香料等物品。贸易方向应先确定观察的港口或地区，再看货物是从那里离开还是到达。",'routeCompare','以中国港口为参照',['中国港口','海外港口'],[['输出货品',1,'瓷器、茶叶等'],['输入货品',0,'香料等']],1],
    ["song-nostalgic-ci-separate-authors-era-and-the-remembered-past","读怀古作品时分开作者时代与追忆年代","原页署名苏轼的《念奴娇·赤壁怀古》及其他选句是文学材料。读怀古作品时，应分清作者的生活时代与作品回望的更早时代，再按问题选择旁证。",'table','赤壁怀古',['作者','追忆'],['人物','时代'],[['苏轼','北宋'],['周瑜','东汉末']],1,1,'作者并非事件亲历者。'],
    ["song-yuan-artwork-detail-limit-whole-roll-inferences","从书画图注辨认局部并核对全卷结论","原页书画栏的黄庭坚《松风阁诗帖》、米芾《苕溪诗卷》和赵孟頫《秋郊饮马图》均标有局部。细节图可用于观察可见笔画、文字或形象；全卷结论需要核对更完整的记录。",'sourceLens','书画资料','所选局部','全卷细节','图注标明局部',0],
    ["use-labelled-qin-han-years-to-test-intervals-on-a-schematic-timeline","用秦汉年表标出的年份核对时间间隔","第51页单元导入列出西汉建立、张骞第一次出使西域、东汉建立、黄巾起义的年份，图上标记说明事件顺序。",'lineTime','公元前的次序',[-221,-209],['秦统一','秦末起义']],
    ["separate-a-han-roof-tile-inscription-from-proof-of-real-world-outcomes","把西汉瓦当题字的寓意与实际结果分开","第63页课首展示两块题有“汉并天下”和“与天久长”的西汉瓦当，区分建筑构件和文字寓意。",'archive','西汉瓦当','建筑构件','使用场合','吉语文字','寄托愿望','愿望已实现'],
    ["read-han-administrative-point-symbols-separately-from-borders-on-a-dated-map","按西汉形势图图例区分驻所符号和不同年代的边界线","第71页西汉形势图分别标注郡级驻所、当时政权边界和今国界，并给出若干古地名与今天位置的对照。",'cartoKeys','西汉形势图',['驻所','历史界','今界图例'],['点位不代表面积','结合图题看历史界','今日边线不代替旧界'],0],
    ["use-a-storyteller-figurine-for-visible-performance-evidence-without-recovering-a-script","从击鼓说唱俑辨认可见姿态和待核的演出内容","第77页课后活动以四川出土的东汉击鼓说唱俑为对象，要求查阅资料写解说词。",'sourceLens','击鼓说唱俑','姿态','说唱内容','东汉 · 四川出土',2],
    ["read-han-fu-and-yuefu-as-different-text-types-before-inferring-daily-life","从汉赋与乐府诗的题材区分文学证据的用途","第89页知识拓展介绍汉赋题材和写法，并区分乐府创建的歌辞与搜集整理的民间歌辞。",'table','汉代文学',['汉赋','乐府歌辞'],['资料','研究线索'],[['作品描写','叙事题材'],['创作及搜集','社会生活']],1,0,'不同题材不能直接代表全部社会。'],
    ["limit-a-river-work-claim-to-the-part-of-a-painting-actually-reproduced","给局部河工图标明画面范围与待核资料","教材使用清代河工图的局部图像和题注，把人物、场景同河道治理叙述放在同页。",'sourceLens','清代河工','所画河段','全部河程','工程图 · 局部',1],
    ["keep-food-and-market-crop-record-columns-separate-when-reading-local-products","用作物材料区分粮食记录和经济作物记录","原页从粮食与品种谈及茶叶、花卉等经济作物，提示了解明清农业不能只看粮作一栏。",'branches','作物栏',['粮食','经济作物'],[['粮作',1],['茶叶',2],['花卉',2]]],
    ["separate-looms-workshops-and-workers-before-comparing-craft-scale","区分织机、作坊与工人三种规模单位","教材列出手工业中心，并用机户拥有织机数和个别行业从业人数说明不同方面的规模。",'table','作坊记录',['甲','乙'],['数量','单位'],[['18','张织机'],['30','人']],0,1,'计量对象不同不能直接合计。'],
    ["read-the-suzhou-market-picture-as-a-local-view-not-a-sales-ledger","用城市画判断可见活动与账册缺项","教材收录《姑苏繁华图》局部，并以题注说明是乾隆时期苏州的景象。",'sourceLens','姑苏繁华图','画中商铺','营业总额','乾隆时期苏州 · 局部'],
    ["compare-cultivated-area-growth-over-specified-intervals-with-acres-kept-fixed","先对齐年份与耕地单位，再比较区间增量","原页耕地面积表列明单位和多个年份，课后反思要求用限定时段的变化讨论背景。",'series','模拟县志耕地',[240,270,320],'顷',0,2],
    ["distinguish-a-travel-diary-date-from-a-later-compilation-or-catalogue-date","分开登记游记观察、整理成书和新印本时间","教材以徐霞客旅行和长期写日记说明材料来源，指出后人整理形成所见书本。",'phase','游记流传',['旅行观察','后来整理','新版印刷'],['行程日记','编订成书','载体年代']],
    ["recognize-a-dated-place-name-change-without-inventing-a-moved-location","凭图注分开地名改称与地点迁移","教材的明清北京城图底部标明一处门名在清代改称，提醒读者把名称变化和位置变化分开。",'table','地点与更名',['旧图','新图'],['名字','位置'],[['北桥','原址'],['新桥','原址']],1,1,'更名不等于迁址。'],
    ["catalogue-a-ming-qing-novel-once-when-the-table-gives-an-explicit-other-title","用书目“又称”线索辨认同一作品的别名","教材在名著表的书名栏同时列出《三国志通俗演义》和其通行称呼，区别题名写法和作品记录。书目的别名说明只能解决作品识别问题。小说中的人物对话等细节，还要用独立史料核实。",'worksIndex','同作异名',['三国志通俗演义','三国演义'],[1,1],'条题名','核对又称说明。'],
    ["separate-performance-venue-images-from-repertoire-and-attendance-records","把戏台图片、演出节目与观众记录分栏","教材并列宫廷戏台图和茶园演剧图，分别呈现场所与表演场景，并用文字交代声腔发展。",'archive','演出资料','戏台图','场所形态','茶园场景','可见活动','完整观众数'],
    ["separate-titles-volumes-and-physical-books-when-comparing-compiled-collections","辨认卷、册和书种的记录口径","原页介绍大型典籍编纂时并列卷数、册数、字数和图书种类。卷是内容编次，册是装订单位。比较著作种类还要排除异名重录，读者范围则需借阅等其他记录。",'worksIndex','同书十卷',['十卷五册','十卷十册'],[5,10],'册','载体分册不同，不能推出原文增减。'],
    ["attach-the-date-place-and-source-card-to-a-festival-display-item","为节日展板逐项写明出处并标出暂缺字段","活动页将小组研究和班级成果交流分段安排，要求读多学科材料再做展示。",'review','节日展板',['每项图片标明出处','逐条记录时间地点','将暂缺字段标为待补']],
    ["early-pottery-bounds","把早期陶片可追溯的年代与制陶起始时刻分开","相关史事介绍仙人洞遗址陶片的测年以及目前已知早期陶器的范围。",'archive','仙人洞陶片','材料','陶片遗存','断代','早至约两万年前','制陶起始日'],
    ["overview-institution-shift","沿单元导读辨认制度安排与王室权威的变化","导读先写西周通过各级贵族维系统治，后写春秋战国周天子的权威变化。",'phase','王室权威',['西周','春秋','战国'],['借各级贵族治理','王室权威下降','诸侯竞争持续']],
    ["shang-labor-status","从商代劳动场所与人身处境辨认两类信息","相关史事把农田、作坊和贵族家中的劳动与奴隶缺乏人身自由并列介绍。",'branches','商代劳动',['地点','人身处境'],[['农田',1],['贵族家中',1],['缺乏自由',2]]],
    ["guoren-ancient-context","借课下注释辨认西周国人所指的范围","本页注释限定国人在西周和春秋时期的居住范围。",'records','课下注释',['时代','所居','通常身份'],'西周','国都','一般指平民'],
    ["guanzhong-appointment-evidence","把不计前嫌的评价落实到任用管仲的先后事实","相关史事把管仲早先辅佐的人和齐桓公后来对他的任用放在一起。",'phase','任用管仲',['原先','关系转折','后来'],['辅佐公子纠','旧有对立','齐桓公任用']],
    ["reformer-versus-policy","区分变法主持者的个人遭遇与新法存续","课后活动要求解释商鞅身后新法仍在施行的原因。",'table','商鞅与新法',['人物','制度'],['观察项','材料'],[['个人遭遇','人物记述'],['是否延续','后续施行']],1,1,'两种结局要分别核对。'],
    ["jixia-hall-functions","用稷下学宫的活动说明学术交流何以发生","知识拓展介绍齐国设立稷下学宫和不同学派在此讲学的情况。",'parallel','稷下学宫','场所材料','学派记录',['齐国设学宫','不同学派讲学'],'提供学术交流场所'],
    ["qin-title-authority","分辨秦代最高统治者称号和职权的证据","正文分别介绍皇帝称号、国家事务的集中决断及官员与皇帝的关系。",'archive','秦代皇帝','称号材料','最高称谓','职权记载','集中决断','所有决策细节'],
    ["qin-book-exceptions","依据保留书目修正对秦代书籍政策的概括","本页列出秦国史书以及医药、种植等类别的保留情形。",'assertion','保留类别','书目全部被毁','部分书籍被毁','医药等获保留'],
    ["jia-yi-argument-source","区分贾谊对秦政的解释与秦代政令原文","材料研读引贾谊《过秦论》，将赋敛、刑罚与民众处境联系起来。",'records','过秦论',['作者','时代','性质'],'贾谊','西汉','对秦政的解释',2],
    ["qin-participant-scope","从不同社会身份的记载判断秦末响应范围","知识拓展分别列出原六国旧贵族、秦吏、儒士与平民等参与者。",'branches','响应身份',['旧贵族','秦代官吏','一般民众'],[['六国旧贵族',1],['秦吏',2],['平民',3]]],
    ["cao-stage-historical-image","区分戏曲脸谱中的曹操与可考的历史人物","本课导语从根据小说创作的京剧谈起，引导比较舞台形象和历史人物。",'archive','舞台与历史','舞台资料','塑造形象','历史记载','史事线索','角色即本人'],
    ["poem-population-limit","区分《蒿里行》中的荒凉景象与人口统计","课后活动引曹操诗句，要求说明所描绘的景象及其背景。",'archive','诗中景象','诗歌内容','荒凉描写','作者资料','写作背景','人口统计值'],
    ["money-satire-stance","从《钱神论》的反语辨认作者批评的风气","材料研读将鲁褒对金钱力量的讥讽与西晋社会风气联系起来。",'records','钱神论',['作者','语气','社会议题'],'鲁褒','反语讥讽','金钱风气'],
    ["sixteen-kingdoms-grouping","读懂十六国这一合称的地域与时间口径","本页说明十六国包括北方主要政权和西南地区的成汉，叙述中用到先后。",'records','十六国口径',['主要区域','另含','时间'],'北方','西南成汉','先后出现'],
    ["jin-calligraphy-teaching","分辨书法发展的材料条件和教学传承","本页并述纸的作用、西晋书博士的教学和书法家对前人书体的继承。",'branches','书法发展',['材料','教育传承'],[['纸',1],['书博士教学',2],['继承前人书体',2]]],
    ["zu-chongzhi-stamp-dates","区分纪念邮票发行年代与科学家生活时代","课后活动介绍1955年发行的古代科学家纪念邮票，其中有祖冲之。",'table','科学家邮票',['祖冲之','纪念邮票'],['时代','对象'],[['南朝','人物生平'],['1955 年','发行载体']],0,0,'发行时间不能改作人物生活时代。'],
    ["tang-school-specialties","区分唐代学校的招生对象与培养方向","国子监下设各学，材料既介绍部分学校招收哪些学生，也介绍书学、律学、算学的专门培养任务。两类信息要分栏记录。",'branches','国子监资料',['招生','培养'],[['学生来源',1],['算学任务',2],['律学任务',2]]],
    ["changan-market-hours","从地点和时段识别长安坊市限制的变化","唐长安早期坊与市用途有别，开闭也有时限。判断限制是否松弛，要看交易发生在何处、何时。",'squareMarket',1],
    ["tang-chess-image","用仕女弈棋图区分画面与群体概括","弈棋图呈现了女性参与棋艺活动的场景。要讨论唐代不同地区女性的生活，还需合看文字和其他图像。",'sourceLens','仕女弈棋图','棋艺场景','女性参与率','局部活动与群体比例分读',2],
    ["tang-dance-tradition","给唐朝乐舞说明标明传说与图像出处","乐舞拓展页介绍梨园，配有敦煌莫高窟第220窟乐舞图。关于曲作者的说法带有传述性质，要保留这一限定。",'archive','唐代乐舞','洞窟题注','第 220 窟','文化记述','梨园材料','传说均实录'],
    ["tang-honors-recipients","给唐代尊号与册封称号找对人物","唐太宗受尊奉为天可汗，回纥首领骨力裴罗受封怀仁可汗。判断称号所指要看授予一方和接受一方。",'table','唐代称号',['唐太宗','骨力裴罗'],['称号','获得方式'],[['天可汗','尊奉'],['怀仁可汗','册封']],1,0,'尊称和册封分别登记。'],
    ["nanzhao-study-journeys","按出行目的区分南诏朝见与求学的去处","南诏史事中既有派人赴长安朝见的记载，也有派子弟到成都学习的记录。把人物、去处和目的同时写出，路线才能说明交往内容。",'table','南诏出行',['朝见','求学'],['出发地','目的地'],[['南诏','长安'],['南诏','成都']],0,1,'目的地与活动相对应。'],
    ["tang-poetry-exchange-directions","从唐诗中的学习者看交流方向","王建的诗把学习种植禾黍和洛阳人学习胡乐写在一起。分别确定谁学了什么，可以看出农业与音乐上的双向交流。",'table','学习方向',['种植','胡乐'],['题材','可查字段'],[['禾黍','学习者'],['音乐交流','洛阳人']],1,1,'先看谁在学习，再判断交流方向。'],
    ["tang-contacts-count-units","分开记录唐代交往对象数和遣使次数","大食遣使往来的记录按次计，唐朝对外交往范围按国家和地区计。数量相近或大小不同都不能替代计数单位。",'records','往来指标',['大食遣使','交往范围','比较限制'],'次数','国家和地区数','不能直接相加'],
    ["baijiaxing-order","分辨《百家姓》的编排缘由和人口分布","拓展材料介绍《百家姓》初编时期，又转述南宋学者对开头姓氏顺序的解释。读这段材料应区别编排依据、后人考证和人口统计。",'archive','百家姓','正文顺序','姓氏排列','后人解释','编排缘由','人口比例'],
    ["jin-inscription-scripts","从双文碑铭分辨书写文字和记述事件","大金得胜陀颂碑的图注指出碑文使用女真文和汉文。两种文字能记录同一史事，核读时应比较对应段落。",'table','双文碑铭',['文字甲','文字乙'],['文字','载体'],[['女真文','同一碑'],['汉文','同一碑']],1,0,'两种文字并不代表两件史事。'],
    ["jin-classics-translation","从译经所和译本追踪金朝的儒学传播","金设译经所，将儒家经典译成女真文字，同时整理典籍并兴办学校。机构、译本和办学记录能分别说明传播的不同环节。",'phase','典籍传播',['设置机构','翻译整理','学校传播'],['译经所','女真文字译本','兴办学校']],
    ["shen-kuo-calendar","辨认沈括十二气历对应的两种时间单位","天文学部分介绍北宋沈括的十二气历，说明它把全年二十四节气与十二个月统一安排。看历法时应把节气和月份分开标注。",'circularMonth'],
    ["zheng-return-envoys","给郑和第六次返航的使团数字标明口径","第六次远航返程的记载分别列出使团来自多少国家和地区、共有多少人。郑和碑所立时点又关联下一次远航。",'table','第六次返航',['16','1200 余'],['口径','精度'],[['国家和地区','本项所列'],['人数','约数']],1,0,'人数与来源地分别核对。'],
    ["ming-visits-both-ways","在明初往来中区分出使地和来访者安葬地","陈诚奉命出使中亚，浡泥国王和苏禄国王来华后病逝并安葬在中国。墓址、来访者所属国家与使臣目的地应分别标明。",'table','出使与安葬',['陈诚','来华国王'],['记录事项','地点'],[['出使','中亚'],['安葬','中国']],0,1,'出行目的地与安葬地分栏。'],
    ["donglin-couplet-duty","把东林书院对联与讲学主张合读","顾宪成撰联把读书与关心社会事务联系起来。结合书院讲学、针砭时弊的记述，能辨认这副对联所表达的士人责任。",'parallel','东林书院','对联资料','讲学记述',['读书与关心社会','个人主张线索'],'可对照主张与实践'],
    ["chengde-audiences","从接见记录说明承德避暑山庄的政务用途","清朝皇帝在承德避暑山庄避暑，也处理政务、接见外国使节与边疆各族首领。具体活动能帮助判断场所的多种用途。",'archive','承德避暑山庄','生活记载','避暑','接见资料','处理政务','仅供游赏']
  ],{dualDeposit,filter,ageRange,cyclical,regnalYear,concertina,sourceLens,phase,archive,branches,records,table,routeCompare,lineTime,cartoKeys,oneFactor,parallel,series,worksIndex,review,assertion,squareMarket,circularMonth});


  // Track source-dependent claims. A treaty, a proposal and evidence
  // of implementation are separate objects, even when dates coincide.
  const dossier=(name,docs,items,links,warning,q=0)=>['为'+name+'建立研究夹。展开或收起任一份材料，再点待查项目。连线只按当前材料的直接支持关系绘制。需要两份材料时同时保留。',[...docs.map((x,j)=>C(x,['未选','展开'],j===q?1:0)),C('查证',items)],([a,b,c,n])=>{
    const v=[a,b,c],need=links[n],complete=need.length&&need.every(i=>v[i]),x=j=>65+115*j;
    return [head(name)+repeat(3,j=>{
      const on=need.includes(j);
      return tap(j,1-v[j],slip(x(j)-54,45,106,55,!!v[j])+words(x(j)+2,70,docs[j],90)+words(x(j)+2,90,v[j]?'展出':'收起',82,earth,12))+
        (on?line(x(j),101,x(n),146,v[j]?forest:slate,v[j]?3:2,v[j]?'':'5 4'):'');
    })+choose(items,n,3,151)+words(180,190,complete?'可据已选材料查证':need.length?'还需补材料':'超出材料范围',314,complete?forest:earth),
      items[n]+' · '+(complete?'依据为'+need.map(j=>docs[j]).join('、')+'。':need.length?'还缺'+need.filter(j=>!v[j]).map(j=>docs[j]).join('、')+'。':'所列材料不足。')+warning];
  }];
  const causal=(name,distant,near,event,detail,q=0)=>['切换长期背景、直接线索和事件记录。展开不同时间尺度的连接，检查一条材料能否独自解释事件。箭头仅表示当前解释方向。',[C('背景',['暂隐','纳入'],1),C('直接线索',['暂隐','纳入'],q),C('重点',['长期','近期'])],([a,b,k])=>{
    return [head(name)+repeat(2,i=>{
      const v=i?b:a,y=71+i*79;
      return tap(i,1-v,slip(12,y-27,156,57,!!v)+words(91,y-5,i?'近期材料':'背景材料',132,earth,13)+words(91,y+17,v?i?near:distant:'点此展开',135)+
        arrow(170,y,221,107+(i?9:-9),v?k===i?clay:teal:slate,k===i?4:1.5));
    })+tag(282,107,event,121,mint)+words(279,166,'已选 '+(a+b)+' 项',134),
      (k?'直接线索 · '+near:'长期背景 · '+distant)+'。已选 '+(a+b)+' 组。'+(a&&b?detail:'单看一个层次不能完整解释。')];
  }];
  const modernLedger=(name,rows,labels,q=0)=>['翻查'+name+'样表。在册页上勾选字段，观察缺少记录时哪些问题会失去直接依据。仅核查字段作用，表中没有真实个人或企业资料。',[C('页签',rows.map(r=>r[0]),q),C('存档',['完整','缺一栏']),C('要查',labels)],([n,h,k])=>{
    const r=rows[n],ds=rows.length;
    return [head(name)+choose(rows.map(r=>r[0]),n,0,57)+slip(16,82,328,107)+
      repeat(3,i=>tap(2,i,tag(98,104+32*i,labels[i],117,i===k?ocean:wash,i===k?paper:ink)+tag(247,104+32*i,h&&i===k?'缺件':r[1+i],157,i===k?peach:paper))),
      '在“'+r[0]+'”第 '+(n+1)+' / '+ds+' 页查“'+labels[k]+'”。'+(h?'此栏缺件，其余两栏无法自动补足。':'对应“'+r[k+1]+'”。')];
  }];
  const clause=(name,items,subjects,controls,q)=>['按条审读'+name+'。选择一个事项，再从条文、实施材料和后续变化三个层次交叉核对。各层只解释对应的时间与内容。',[C('事项',items,q),C('来源',['条文摘要','实施证据','仅凭文本'])],([k,n])=>{
    return [head(name)+repeat(3,j=>tap(0,j,slip(10,49+47*j,119,40,k===j)+words(70,75+47*j,items[j],99)))+
      arrow(129,69+47*k,167,104,ochre,3)+slip(170,54,176,103,true)+words(257,84,['条文所列','还要核对','适用边界'][n],146,earth)+words(256,117,n===0?subjects[k]:n===1?controls[k]:'不能替代执行资料',149)+seal(323,139),
      items[k]+' · '+(n===0?'规定涉及'+subjects[k]+'。':n===1?'需要另查'+controls[k]+'。':'只能说明文字内容，不能直接推出执行情况与全部后果。')];
  }];
  const issuePress=(name,artifact,q)=>['把文本、印行和阅读证据分别归位。改变档案是否保留，再按问题查看这条传播链能追溯到哪一步。图示不估算读者人数。',[C('文本',['缺件','保留'],1),C('发行',['缺件','保留'],q),C('阅读',['缺件','保留']),C('研究',['主张','发行','接受'])],([a,b,c,k])=>{
    const sources=[artifact,'发行记录','读者笔记'],seen=[a,b,c],need=[[0],[1],[0,2]][k],miss=need.filter(i=>!seen[i]);
    return [head(name)+repeat(3,j=>{
      const x=63+117*j;
      return tap(j,1-seen[j],slip(x-47,48,94,86,!!seen[j])+
        repeat(4,r=>line(x-27,61+r*10,x+(r===3?7:30),61+r*10,seen[j]?clay:fog,2))+words(x+2,119,sources[j],79,earth)+
        (j?arrow(x-69,90,x-50,90,slate,2):''));
    })+choose(['主张','发行','接受'],k,3),
      '已保留 '+sum(seen)+' 份。'+(miss.length?'还缺'+miss.map(j=>sources[j]).join('、')+'。':'可以对照'+need.map(j=>sources[j]).join('、')+'。')+'读者个案不能代表全体接受。'];
  }];
  const movement=(name,dates,groups,cities,tasks,q)=>['拖动截止标记，逐步展开地点和参与者。按地点或行动重新分组，比较单地材料和多地材料的研究范围。这里只整理题中所列记录。',[R('截止',1,dates.length,q,'项'),C('图层',['地点','在地行动'])],([n,h])=>{
    const p=dates.length;
    return [head(name)+repeat(p,j=>{
      const y=61+95*j/(p-1),on=j<n;
      return tap(0,j+1,tag(54,y,dates[j],90,on?peach:fog)+tag(165,y,on?groups[j]:'待查',113,on?mint:fog)+tag(287,y,on?h?tasks[j]:cities[j]:'未到',118,on?paper:fog));
    })+track(0,n-1,p-1,36,184,288),
      dates[n-1]+' · '+cities[n-1]+'，'+groups[n-1]+(h?'开展'+tasks[n-1]:'的记录')+'。已见 '+new Set(cities.slice(0,n)).size+' 个地点。'];
  }];
  const stageBox=(name,A,B,targets,q=1)=>['将两个阶段的材料铺在同一页。固定研究问题，再翻到另一时段，观察叙述中的变化有无对应证据。虚线表示阶段对照，不直接表示因果。',[C('问题',targets,q),C('显示',['两期并列','只看甲期','只看乙期'])],([i,h])=>{
    return [head(name)+line(90,110,270,110,ochre,2,'6 4')+repeat(2,j=>{
      const v=j?B:A,vis=h===0||h===j+1;
      return tap(1,h===j+1?0:j+1,slip(11+j*183,55,153,93,vis)+words(89+j*183,81,v[0],127,earth)+words(89+j*183,118,vis?v[i+1]:'收起',131));
    })+choose(targets,i,0),targets[i]+' · '+(h===2?'':A[0]+'为“'+A[i+1]+'”。')+(h===1?'':B[0]+'为“'+B[i+1]+'”。')+(h?'还缺另一时期的对照。':'可对读两期。')];
  }];
  const testimony=(title,q)=>['切换目击、转述、整理三层，分别查看地点、时间和个人经历。选择公开展出时只保留匿名且已获同意的资料。此图不收集个人信息。',[C('记录',['亲历','转述','后期整理'],q),C('展示许可',['未确认','同意匿名展示']),C('隐私',['不留身份字段','附身份栏'])],([a,b,c])=>{
    return [head(title)+repeat(3,i=>tap(0,i,tag(62+i*118,67,['亲历','转述','整理'][i],108,a===i?ocean:paper,a===i?paper:ink)))+
      slip(24,97,312,80,true)+words(180,123,b?'同意匿名展示':'许可待查',280,earth)+words(180,157,c?'仍有身份栏':'不含身份栏',279),
      ['只陈述当事人见到的部分。','须追问消息出处。','注意整理者的取舍。'][a]+(!b?'尚未确认许可。':c?'许可范围为匿名，需移除身份字段。':'符合本例许可范围。')];
  }];
  register([
    ["opium-war-records-causation","用多条史料区分事件导火索和较长时期矛盾","英国寻求扩大在华贸易与影响，战前走私和贸易冲突持续积累。清政府查禁鸦片，英国将有关事态用作出兵借口。讨论战争原因时，按背景、借口和出兵决策分列证据，再用当时不同来源核对，避免只用事件顺序说明因果。",'causal','鸦片战争背景','扩大在华利益','借查禁鸦片出兵','出兵决策','背景、借口和决策需要不同材料。'],
    ["prewar-trade-and-opium-impact","用贸易和民生材料区分正常通商与鸦片走私","鸦片战争前，中英之间存在茶叶、丝织品等正常商品往来。英国商人通过向中国走私鸦片谋利。鸦片输入增加与白银外流、社会生活受损有关。理解贸易变化要比较不同货物、时期及记录范围。",'parallel','贸易与民生','贸易资料','家庭记述',['分列通商与走私','记录生活受影响'],'贸易与社会后果可对读'],
    ["supplementary-treaties-and-expanded-privileges","比较后续不平等条约怎样扩大外来特权","《南京条约》签订后，清政府又与英国订立《虎门条约》，美国和法国分别取得《望厦条约》《黄埔条约》等。列强获得领事裁判权等多种特权。鉴别各规定时要记录签约对象、外国所获权利及其适用范围。",'clause','后续不平等条约',['领事裁判','特权扩大','新订条约'],['司法权','外国权益','签约对象'],['具体案件','后续文书','履行资料'],0],
    ["early-semicolonial-transformation-indicators","用政治与经济证据解释近代社会性质变化的开端","鸦片战争与不平等条约使中国独立运用主权的能力受到损害，更多卷入资本主义世界市场。原有封建关系仍存在，社会性质开始发生变化。政治、经济等领域改变并不都在同一时点或同一地区同速完成。",'parallel','近代社会变化','政治证据','经济证据',['主权受到损害','更多卷入世界市场'],'社会性质开始发生变化',1],
    ["second-opium-war-motives-and-pretexts","区分第二次鸦片战争的扩张要求与出兵借口","英国、法国等列强谋求扩大在华已有权益。英国借亚罗号事件、法国借马神甫事件等发动侵略。1856年战争开始。借口、修约要求与战争持续后的结果应分别研究。",'causal','第二次鸦片战争','谋求扩大权益','亚罗号等借口','英法侵略','扩张要求与具体借口须分开。',1],
    ["taiping-land-program-and-economic-reform-texts","比较《天朝田亩制度》和《资政新篇》关注的问题","《天朝田亩制度》提出按一定办法分配土地等主张，反映部分农民对改变土地关系的要求。洪仁玕提出《资政新篇》，包含发展工商业等近代改革设想。文本存在说明有相应主张，是否实行需核对执行材料。",'table','太平天国文本',['天朝田亩制度','资政新篇'],['所提设想','证据性质'],[['土地分配','提出主张'],['发展工商业','改革设想']],0,0,'文本不等于实际全面执行。'],
    ["wei-yuan-geography-and-learning-arguments","区分魏源介绍外部世界与主张学习技术","魏源编撰《海国图志》，整理海外各地地理、历史等资料，也提出学习外国长处以应对侵略。应分别识别书中所引资料、作者提出的主张和后续实践。",'dossier','海国图志',['书中引文','作者主张','实践记录'],['海外资料','学习技术','后续成效'],[[0],[1],[2]],'提出主张与真正实行分读。'],
    ["macao-occupation-late-qing-documents","用分期文书理解葡萄牙逐步侵占澳门","葡萄牙人在明代取得在澳门的租住机会。近代葡萄牙借清朝面临战争与外交压力，逐步侵占澳门，并在1887年迫使清政府签订相关约章。梳理这一过程时，应按文书区分早期租住与晚清管辖状况的变化。",'phase','澳门地位变化',['明代','近代','1887 年'],['葡萄牙人租住','逐步侵占','迫签相关约章']],
    ["self-strengthening-military-and-civil-enterprises","比较洋务运动军事与民用工业的作用","十九世纪六十年代起，清朝部分官员主张学习西方技术以自强，创办江南机器制造总局、福州船政局等近代军事工业。后来又以求富为目标创设轮船招商局、开平矿务局等民用企业，为运输、原料和生产提供条件。",'concertina','洋务企业',['目标','类型','用途'],[['江南制造总局','自强','军事工业','军事制造'],['轮船招商局','求富','民用企业','运输'],['开平矿务局','求富','民用企业','原料供应']]],
    ["self-strengthening-achievements-and-limits","用产出与政策目标评价洋务运动的成效和局限","洋务运动促成了一些近代企业、学校和设施，也推动技术引入，但其改革集中于若干领域，未能实现使中国富强的目标。评价时需要分别检查机构产出、管理方式和整体处境，不能只用出现新机器或战败一个指标。",'parallel','洋务运动评价','企业资料','整体处境',['出现近代设施','富强目标尚未实现'],'具体产出与整体局限并存',1],
    ["zuo-zongtang-xinjiang-and-ili-return","区分收复新疆、伊犁交涉和新疆建省","十九世纪七十年代，左宗棠督办新疆事务，清军收复被阿古柏势力侵占的新疆大部分地区。俄国曾占据伊犁，清政府经交涉收回其大部分。1884年新疆建省，行政安排进入新阶段。几项史事的时间、对象和结果要分别说明。",'phase','晚清新疆',['收复','伊犁交涉','建省'],['收复大部分地区','外交交涉收回大部','行政建制变化']],
    ["shimonoseki-treaty-factory-and-territory","分类读取《马关条约》新增的权利和义务","1895年《马关条约》规定割让台湾全岛及其附属各岛屿、澎湖列岛、辽东半岛等，赔款和增开口岸，并允许日本在通商口岸设厂。后续辽东半岛事项另有变化。开放商品市场与外国设厂体现了不同方式的经济侵略。",'clause','马关条约',['割地','赔款','设厂'],['所列地域','赔款义务','通商口岸'],['后续交涉','支付档案','企业档案'],1],
    ["taiwan-resistance-after-shimonoseki","用地方材料认识1895年台湾人民反抗日本侵占","《马关条约》签订后，日本入侵并开始在台湾实行殖民统治。台湾人民开展反抗，刘永福等人参与保台。条约只提供相关约定，居民如何应对及殖民统治的影响需要地方材料说明。",'dossier','1895 年台湾',['条约文书','地方材料','人物记载'],['条文内容','地方反抗','保台活动'],[[0],[1],[1,2]],'条约规定与当地反抗并非同一层次。',1],
    ["late-qing-spheres-of-influence-and-open-door","辨认租借地、势力范围和“门户开放”的不同含义","《马关条约》签订后，列强争夺租借地和势力范围。美国后来提出“门户开放”，希望在华获得机会并分享有关权益。租借地、势力范围和以通商为名的利益诉求在材料中有不同含义。",'concertina','外来权益',['形式','关注','查证'],[['租借地','租借安排','指定地方','文书'],['势力范围','影响范围','区域权益','交涉材料'],['门户开放','美国主张','分享机会','外交文件']]],
    ["zhang-jian-industry-and-late-qing-capital","用企业资料认识张謇与近代民族工业","甲午战后，民族危机和经济条件变化推动部分人士兴办近代企业。张謇在南通创办大生纱厂，以实业救国为重要主张。研究企业发展要结合资本、生产、销售与竞争条件。",'modernLedger','大生纱厂',[['创设','南通','张謇','创办记载'],['经营','企业','营业活动','经营账册']],['地点或范围','研究项','凭证'],1],
    ["gongche-petition-and-reform-publication","用上书、学会和报刊理解维新思想传播","甲午战后，康有为、梁启超等谋求变法。公车上书、创办报刊、成立学会等活动推动维新主张传播。人物表达、刊物发行和政策采纳分属不同史料问题。",'issuePress','维新传播','报刊内容',1],
    ["eight-nation-invasion-and-civilian-records","用多地资料理解八国联军侵华和民众所受伤害","1900年八国联军发动侵华战争，先后侵占天津、北京等地。清军官兵和义和团等参与抵抗。入侵造成居民伤亡、财产损失和文物流散，研究影响时需要核对不同来源和范围。",'dossier','多地受害记录',['天津材料','北京材料','战争年表'],['天津遭遇','北京遭遇','分期比较'],[[0],[1],[0,1,2]],'1900 年两地的记录需分别注明来源。'],
    ["revolutionary-print-circulation-and-evidence","用报刊和小册子理解晚清革命思想的传播","晚清邹容写作《革命军》等宣传革命的作品。陈天华等人的文字也在社会上流传。作品说明作者如何提出政治主张，书刊再版、转载、引用或读者记录则能帮助研究影响范围。",'issuePress','革命思想传播','小册子',0],
    ["railway-protection-and-wuchang-background","用保路运动与各省响应解释武昌起义的背景","1911年，围绕清政府实行铁路国有政策，四川等地出现保路运动。10月10日，武昌起义爆发，随后多省响应。讨论两者关系应区分铁路利益争议、当时政局及后来扩展的史料。",'phase','武昌起义前后',['起义前','10 月 10 日','随后'],['四川等地保路运动','武昌起义','多省响应']],
    ["yuan-power-and-second-revolution","用政治时序解释袁世凯掌权与二次革命","清帝退位后，袁世凯就任临时大总统，权力逐步集中。1913年宋教仁遇刺，政局继续恶化。孙中山等反对袁氏专权，二次革命发生并失败。可用有关文件与时序厘清不同政治事件。",'phase','民初政局',['清帝退位','袁世凯掌权','1913 年','二次革命'],['政权更替','临时大总统','宋教仁遇刺','继续反抗']],
    ["xinhai-achievements-and-unfinished-goals","分层说明辛亥革命的历史贡献与未竟任务","辛亥革命推翻清王朝，结束中国延续两千多年的君主专制制度，开创了民主共和的制度尝试，推动思想解放。反帝反封建等历史任务未完全完成。评价时可分别列政体、观念和社会经济方面的证据。",'parallel','辛亥革命评价','制度转变','未竟任务',['结束君主专制','反帝反封建未完成'],'贡献与限度同时记录',1],
    ["twenty-one-demands-proposal-and-outcome","区分日本提出“二十一条”与交涉后的结果","1915年，日本借第一次世界大战之机向中国提出“二十一条”，企图扩大在华特权，其中包括涉及山东和中国东北部分地区的要求。日本发出最后通牒后，袁世凯政府接受大部分要求。研究时要把最初提出的条件、议定条款与后续落实分别核对。",'stageBox','1915 年交涉',['提出时','二十一条','日方要求'],['交涉后','接受大部分','结果材料'],['范围','性质']],
    ["beiyang-warlord-factions-and-regional-power","读分期地图解释北洋军阀分化和地方割据","袁世凯死后，北洋军阀分裂，出现直系、皖系、奉系等派系，其他地方也有具有自身势力范围的军阀。控制关系随冲突变化。理解割据应同时看中央名义、实际控制和地图所指年份。",'cartoKeys','北洋分化示例',['城市','控制范围','分期界线'],['具体位置','局部控制','要对照图题时间'],1],
    ["wartime-opportunity-and-national-industry","从市场变化解释一战期间民族工业的短暂发展","第一次世界大战期间，欧洲列强对中国市场的商品输出受到战事影响，为中国民族工业提供了一些市场机会。一些纺织和面粉企业发展加快。战争结束以后外部竞争恢复，加上国内局势不稳，发展条件发生变化。这一过程在行业和地区之间并不一致。",'causal','一战期间市场','国内市场条件','欧洲商品输出受阻','工业机会','局部短暂发展不能推演为长期持续。'],
    ["new-culture-democracy-science-and-vernacular","分辨民主、科学和文学革新在新文化运动中的作用","新文化运动倡导民主与科学。胡适等讨论文学改良，鲁迅以白话小说等作品反思一些旧观念和社会现象。白话写作改变了部分作品的表达方式，思想影响还需从阅读与讨论记录了解。",'branches','新文化运动',['思想倡导','文学革新'],[['民主',1],['科学',1],['白话文学',2]]],
    ["paris-peace-conference-shandong-question","用巴黎和会材料解释五四运动的直接背景","第一次世界大战结束后，中国以战胜国身份参加1919年巴黎和会，要求收回德国在山东的权益等。列强拟将这些权益转交日本。消息传回国内，引发广泛抗议。",'dossier','五四运动与巴黎和会',['和会资料','学生记录','外交记载'],['山东权益','抗议活动','拒绝签字'],[[0],[1],[2]],'外交决定要查代表团记录。'],
    ["may-fourth-spread-and-social-participation","用城市和参与者变化梳理五四运动的扩大","1919年5月4日北京学生举行爱国示威。6月5日起，上海工人罢工和商人罢市相继开展。运动得到多地声援，学生继续参与，6月后运动中心由北京转到上海。中国代表最终没有在对德和约上签字。",'movement','1919 年参与扩大',['5 月 4 日','6 月 5 日起','此后'],['学生','工人','商人'],['北京','上海','上海'],['爱国示威','罢工','罢市'],2],
    ["marxist-publication-study-and-labor-contact","用译本、研究团体和办学记录追踪马克思主义的早期传播","俄国十月革命后，一些中国知识分子关注马克思主义。李大钊发表介绍文章，各地陆续建立研究团体，陈望道翻译的《共产党宣言》中文全译本于1920年出版。一些人还通过工人学校与工人群体接触，传播途径逐渐拓宽。",'issuePress','早期理论传播','早期译文',1],
    ["second-party-congress-program-levels","用中共二大纲领区分近期目标与长期目标","1922年中共二大在上海召开，在明确最终目标的同时提出当时反帝反封建的民主革命纲领。解读文件时要对应目标的时间层次和所针对的现实问题。",'table','中共二大',['近期','长期'],['层次','任务性质'],[['当时纲领','民主革命'],['最终目标','长远方向']],0,1,'1922 年上海会议文件须分层理解。'],
    ["northern-expedition-and-workers-peasants","用地图与社会记录解释北伐进展和国民革命动员","1926年国民革命军开始北伐，目标之一是推翻北洋军阀统治。湖北、湖南等地出现重要战事，工农运动随局势发展，在一些地区提供支援，并提出自身诉求。战局和社会参与应用不同来源比较。",'parallel','北伐与社会动员','分期地图','群众材料',['湖南湖北战事','工农运动与支援'],'军队进展与社会动员结合考察'],
    ["rural-revolution-and-base-governance","从土地、地方政权和组织发展解释农村革命根据地","在一些农村根据地，中国共产党领导开展土地革命、组织群众并建立地方政权。根据地经验逐步扩展，形成农村包围城市道路的认识。1931年中华苏维埃共和国临时中央政府在江西瑞金成立，与单一地区根据地的起点属不同阶段。",'dossier','农村根据地',['土地记录','政权文书','组织材料'],['土地变化','地方政权','群众动员'],[[0],[1],[2]],'不同地区经验要保留各自范围。'],
    ["zunyi-meeting-and-revolutionary-turn","用遵义会议前后证据说明历史转折的含义","1935年1月，中共中央在贵州遵义召开会议，对此前军事和组织上的问题作出调整。会议过程中毛泽东被增选为中央政治局常委，领导格局此后继续调整。遵义会议是中国共产党和红军发展中的重要转折。",'stageBox','1935 年遵义会议',['会议前','原有问题','此前记录'],['会议后','领导格局调整','后续材料'],['组织情况','所需证据'],0],
    ["second-kmt-ccp-cooperation-and-united-front","结合政党文件识别第二次国共合作正式形成","1937年全面抗战开始后，工农红军主力与南方红军游击队分别改编为八路军、新四军。9月国民党中央通讯社公布中共中央的国共合作宣言，蒋介石随后发表谈话承认合作。抗日民族统一战线正式形成。",'dossier','1937 年合作',['改编记录','合作宣言','承认合作谈话'],['部队称谓','宣言公布','正式形成'],[[0],[1],[1,2]],'组织改编不同于公开确认。'],
    ["songhu-battle-and-wartime-relocation","用淞沪会战与内迁记录解释战局对社会的影响","1937年淞沪会战在上海及邻近地区展开，中国军队在较长时间内抵抗日军，打破其速胜企图。随战局变化，一些工厂、学校和人员向内地迁移。军事变化与生产、教育得以延续应分别查证。",'dossier','战时学校内迁',['战局资料','迁移名册','复课记录'],['战时处境','内迁人员','迁后复课'],[[0],[1],[1,2]],'到达新址不能替代实际教学记录。',1],
    ["behind-enemy-lines-bases-and-battle-evidence","用根据地与战事材料识别敌后战场的形成","八路军、新四军等在日军占领区后方开展抗战，动员群众并建立抗日根据地。1940年八路军发起百团大战。战事材料可以说明军事抵抗，村庄、行政和救护记录还可以说明根据地怎样维持和扩大参与。",'archive','敌后战场','地方资料','根据地活动','战事记录','百团大战','全局唯一因素'],
    ["communist-leadership-protracted-war-and-united-front","用主张与实践解释中国共产党在全民族抗战中的作用","中国共产党推动建立并维护抗日民族统一战线。1938年毛泽东发表《论持久战》，分析抗战的长期性与取胜的条件。党领导敌后抗战，同时主张团结抗日。解释其中流砥柱作用，要把倡议、战略论述和持续实践一一落实到史料。",'parallel','全民族抗战','团结主张','抗战活动',['推动统一战线','实践支援材料'],'并看主张与抗战实践',1],
    ["base-areas-democracy-production-and-civilian-support","用抗日根据地政务与生产记录理解抗战基础","中国共产党在部分抗日根据地推行民主政权建设，用“三三制”等安排团结不同社会力量，实行减租减息并开展生产，以缓解困难和支持抗战。政策文件、选举名单和生产记录各能说明不同方面。",'dossier','抗日根据地',['政策文件','选举名单','生产记录'],['制度规定','人员组成','生产情况'],[[0],[1],[2]],'规定与实际组织需互证。'],
    ["defensive-period-and-student-peace-movement","并读战局与学生运动材料，认识内战中的防御和社会反应","全面内战开始后，解放区军民进行自卫反击，国民党军的全面进攻和重点进攻先后受挫。国民党统治区内，一些学生开展反饥饿、反内战等行动，反映战争与经济困难下的社会压力。",'parallel','内战社会资料','战局材料','学生运动',['全面与重点进攻受挫','反饥饿反内战'],'战局与社会反应可并读'],
    ["local-revolutionary-history-project-and-interviews","把本地革命历史线索整理成可核查的调查","活动可从本地可查地点、事件或展品提出问题，利用公开档案、地图、展馆说明和经同意的访谈建立材料记录。访谈保留说话者的见闻范围，展出时保护个人信息；存在不同记忆时可以注明差异并继续核实。",'testimony','本地历史调查',0],
    ["historical-person-assessment-and-context","用多时期证据在当时处境中评价历史人物","评价历史人物要了解其时代环境、可选行动和所在阶段，将能核实的行动与后人的褒贬分别列出。对同一人物的不同阶段可以作有依据的分项评价，并考察当事人之外所受影响。",'review','人物评价',['标明当时的可选行动','分阶段核对真实行动','把后人评价单列']],
    ["historical-image-content-production-and-use","从历史图像中区分画面线索与图像制作目的","先读原题注、作者和成像或制作时间，辨认图中人物、物件、构图和文字。据此可分析图像如何表现某个事件。报刊照片、政策宣传画与后人复绘的图像有不同用途，画面之外的社会影响要再找资料核对。",'sourceLens','图像制作目的','画面构图','制作者全部意图','作品题注与成像时间'],
    ["historical-film-scenes-and-corroboration","用档案核对历史题材影视中的叙事与细节","重大历史题材作品能帮助建立问题和时间框架，其中也可能有为叙事而合并的人物、压缩的时间、创作的对白或演绎的场景。观看后可把可查的时间地点和待核的台词分别列出，核对档案、可靠史学著作和作品说明。",'dossier','历史影视核查',['作品说明','当时档案','研究资料'],['角色合并','时地核查','每句对白皆实录'],[[0],[1,2],[]],'虚构对白不能当原始记录。'],
    ["liberation-war-victory-and-evidence-for-causes","综合战局、民众参与和政治经济材料解释解放战争胜利","解释人民解放战争的胜利，可以同时考察土地改革与农民支前、国民党统治区经济困难与社会反对内战、战争各阶段的决策和形势变化。支前记录、物价和生活资料、战事时序各能回答不同问题，需结合使用。",'dossier','解放战争胜利',['支前资料','经济记录','战事年表'],['群众参与','经济困境','综合解释'],[[0],[1],[0,1,2]],'单项依据只能解释一个方面。'],
    ["mainland-unification-and-peaceful-liberation-of-tibet","用地图与协定解释祖国大陆统一进程和西藏和平解放","新中国成立后，祖国大陆的统一仍在推进。1951年，中央人民政府与西藏地方政府代表就和平解放西藏达成协议。西藏和平解放标志祖国大陆实现统一。学习时应核对协定内容、签署时间和后来实施的记录。",'dossier','西藏和平解放',['1951 年协议','签订记录','时期地图'],['约定内容','缔结过程','空间背景'],[[0],[0,1],[2]],'地图本身没有缔约细节。'],
    ["early-republic-marriage-law-and-equal-rights","从首部婚姻法辨认法律权利与社会实践的关系","1950年新中国第一部婚姻法施行，确立婚姻自由、一夫一妻和男女权利平等，保护妇女和子女合法权益。历史学习可用法条、当时宣传资料和具体案件了解改变如何落实。",'clause','1950 年婚姻法',['婚姻','权利','家庭保护'],['婚姻自由','男女平等','妇女和子女权益'],['婚姻登记资料','个案记录','执行材料'],1],
    ["korean-war-public-support-and-historical-effects","辨认志愿军事迹、国内支援与抗美援朝的历史作用","抗美援朝期间，中国人民志愿军在艰苦条件下作战，黄继光、邱少云、杨根思等成为教材记述的英模人物。国内还有医疗、运输和物资支援。战争及停战关系到新中国安全、国内建设的外部环境和国际地位，相关判断需核对不同材料。",'table','抗美援朝资料',['志愿军','国内支持'],['场景','依据'],[['前线','英模事迹'],['后方','物资运输记录']],0,1,'区分前线事迹和国内支援。'],
    ["agriculture-and-handicrafts-cooperative-organization","比较农业和手工业合作化的对象及组织形式","土地改革后，农业生产以农户经营为主。20世纪50年代，农业合作化逐步发展，各类生产互助与合作组织先后出现。手工业者也陆续参加手工业生产合作社。分析变化应查参加者、生产资料及经营规则。",'table','农业与手工业合作',['农业','手工业'],['主要对象','所查档案'],[['农户','农业合作社'],['手工业者','手工业合作社']],1,1,'按行业和组织性质选资料。'],
    ["capitalist-business-transformation-and-compensation","用企业账册区分公私合营、赎买与其他改造方式","在资本主义工商业社会主义改造中，国家逐步推行公私合营，并采用赎买政策。企业章程、投资和财务记录可说明经营安排及改造进程。到1956年底，三大改造基本完成，社会主义基本制度在我国建立起来。",'modernLedger','工商业改造',[['企业章程','经营安排','公私合营','章程文本'],['财务记录','账目资料','赎买方式','财务凭证']],['范围','问题','依据']],
    ["independent-foreign-policy-and-early-recognition","辨认新中国独立自主外交方针及早期建交","新中国实行独立自主的和平外交政策，在平等、互利和互相尊重主权等基础上发展对外关系。新中国相关方针常用“另起炉灶”“打扫干净屋子再请客”和“一边倒”概括。它们分别涉及重建外交关系、清除旧特权及当时的国际立场。苏联首先承认并与中华人民共和国建交，此后其他国家陆续建交。分析时应分别查政策文件和双边外交文书。",'archive','早期外交','政策文件','独立自主','建交公报','具体关系','所有外交结果'],
    ["reclaiming-sovereign-control-of-customs-and-post","用海关与邮政资料理解清除旧特权的过程","新中国成立后，陆续改变旧中国部分海关、邮务等机构受外来势力控制的状况。有关接管、机构用人和业务文书反映主权如何在运行中得到落实。读材料时要注明具体机构和完成时间。",'dossier','机构接管',['接管文件','任用材料','业务文书'],['接管安排','人员变化','运行情况'],[[0],[1],[1,2]],'主权恢复的运行证据需要连续材料。'],
    ["geneva-conference-agenda-and-peace-outcome","用日内瓦会议资料区分议程与实际成果","1954年新中国参加日内瓦会议，讨论朝鲜问题和恢复印度支那和平等事项。朝鲜问题未在会上达成协议，会议推动印度支那停止敌对行动。可通过议程、交涉记录和最后文件区分参与和成果。",'stageBox','1954 年日内瓦',['议程','朝鲜问题','印度支那问题'],['结果','未达协议','推动停止敌对行动'],['朝鲜','印度支那']],
    ["bandung-conference-and-common-ground","用亚非会议发言与联合公报理解求同存异","1955年，亚洲、非洲国家代表在印度尼西亚万隆举行会议。面对各国制度和意见差别，中国代表团提出求同存异，推动围绕反对殖民主义、维护和平和发展合作等共同关切形成共识。",'parallel','1955 年万隆会议','发言记录','联合公报',['提出求同存异','保留共同关切'],'辨认发言与共同文件',1],
    ["eighth-party-congress-social-needs-and-production","用中共八大文件辨认制度建立后建设任务的变化","1956年中共八大召开。大会分析社会主义制度基本建立后国内社会的主要矛盾，强调经济文化的发展水平仍难满足人民日益增长的需要，提出集中力量发展生产力。理解判断应结合当时的社会需求和实际生产条件。",'parallel','中共八大与需求','入学需求','学校供给',['求学人数','可用学额'],'同地同期可对照需求差距']
  ],{causal,parallel,clause,table,dossier,phase,concertina,modernLedger,issuePress,stageBox,cartoKeys,branches,movement,archive,testimony,review,sourceLens});


  const benchmark=(name,unit,q)=>['用课堂模拟数据比较计划、内部报表和可核凭证。调节两条读数，观察“声称完成”与“据凭证完成”在什么条件下不同。均非实际历史统计。',[R('报表',0,150,120,unit,5),R('核验',0,150,75,unit,5),C('显示',['计划与报表','全部材料'],q)],([a,b,k])=>[
    head(name+' · 教学量表')+line(205,43,205,157,rose,1,'4 3')+repeat(3,i=>{
      const y=58+i*40,v=[100,a,b][i],h=i===2&&!k;
      return words(46,y+5,['计划','报表','核验'][i],68)+bar(82,y-10,184,h?0:v,150,[slate,teal,orange][i],fog,19)+words(310,y+5,h?'收起':v+unit,75);
    })+track(1,b,150),'计划 100'+unit+'，报表 '+a+unit+'。'+(k?'凭证 '+b+unit+'，比报表相差 '+abs(b-a)+unit+'，'+(b>=100?'核验达到本例目标。':'核验未达到本例目标。'):'假设核验 '+b+unit+'，先展开凭证再判断。')]];
  const arithmeticLine=()=>['拖动两笔原始记录之间的游标，显示或隐藏等距连线。折线上可估算的位置与有原始表格支持的年份要分别标注。示例不是史实统计。',[R('距起年',0,10,4,'年'),C('连线',['关闭','连线估读'],1)],([n,k])=>{
    const x=40+28*n;
    return [head('仅有两个实测年份')+frame(40,58,280,86,10,3)+(k?line(40,144,320,58,slate,3,'5 3'):'')+
      pin(40,144,teal)+pin(320,58,teal)+line(x,47,x,153,rose,1)+(k?dot(x,144-8.6*n,6,rose):'')+
      tag(102,71,'起值 20',99,ivory)+tag(277,135,'末值 40',102,ivory)+track(0,n,10),
      '距起年 '+n+' 年，'+(n===0||n===10?'原表记录为 '+(20+2*n)+'。':k?'直线估读为 '+(20+2*n)+'，没有该年的原始记录。':'缺少实测记录，不填零。')];
  }];
  const panelsDates=(name,dates,items,q)=>['把不同精度的日期放入档案格，切换年、月和所给的完整记录。比较哪些事项只凭年份不能排序。按原题精度显示，不替缺失的月日补值。',[C('精度',['年份','到月','所给全部'],q),C('事项',items)],([n,k])=>{
    const fields=dates.map(d=>d.split('/').slice(0,n+1).join('/')),same=fields.filter(x=>x===fields[k]).length;
    return [head(name)+repeat(items.length,i=>tap(1,i,tag(92,65+i*48,fields[i],158,k===i?ocean:paper,k===i?paper:ink)+tag(263,65+i*48,items[i],167,k===i?mint:ivory))),
      items[k]+' · '+fields[k]+'。同一表记有 '+same+' 条。'+(same>1?'凭当前精度不可分先后。':'仍须保留原材料给出的时间精度。')];
  }];
  const villages=()=>['把三份村庄示例材料分开查。用识别、措施和后续三层记录核对对象与行动是否相符。仅展示虚拟地区与统计字段。',[C('区域',['村甲','村乙']),C('处理',['通行改善','供水改善']),C('成效',['缺件','有前后资料'])],([i,j,h])=>{
    return [head('项目档案 · '+(i?'乙村':'甲村'))+house(47,130,1.28)+house(99,113,1.24)+tree(20,107,.81)+
      (i?path('M124 51Q145 96 125 145','none',blue,5):path('M113 145L139 53','none',clay,5))+
      tag(239,69,i?'供水记录':'通行记录',162,peach)+tag(239,113,j?'供水项目':'道路项目',162,j===i?mint:fog)+tag(180,175,h?'有前后资料':'成效缺证',240,h?mint:peach),
      '当前'+(i?'乙村':'甲村')+'。'+(i===j?'措施与已列问题对应。':'本项措施没有直接回应已列问题。')+(h?'可对读前后记录，未给出实际效果数。':'仅有行动不能说明结果。')];
  }];
  const stations=(q)=>['沿示例交通线比较建设阶段。切换车辆照片、分期线路图和运营记录，检查哪些证据能说明路网扩大及线路实际使用。站位纯属教学样例。',[C('时期',['早期','后期']),C('来源',['线路图','车辆图片','运营记录'],q)],([n,k])=>{
    const pts=[[47,62],[146,72],[306,51],[75,138],[185,116],[299,142]],paths=[[0,1],[1,4],[4,3],[1,2],[4,5]];
    const train=place(182,96,rect(-94,-25,188,46,ivory,12,ocean,2)+repeat(6,i=>rect(-81+i*28,-17,20,12,blue,3))+line(-92,6,92,6,coral,5)+repeat(4,i=>dot(-76+i*50,24,6,ocean)),1.3);
    return [head('铁路资料 · 图示假设')+(k===1?train:repeat(n?5:3,j=>{const [a,b]=paths[j];return line(...pts[a],...pts[b],k===2&&j>=3?fog:j<3?slate:teal,5)})+
      repeat(6,j=>!n&&[2,5].includes(j)?'':pin(...pts[j],clay)))+tag(180,177,['图示连接 '+(n?5:3)+' 段','仅见车辆','有运营记录 3 段'][k],245,mint),
      (n?'后期':'早期')+' · '+['比较两期可看分布差异，线段不代表实际里程。','可确认车辆外观，不能推断路网。','有记录的三段可核查运营，其他线路不作推断。'][k]];
  }];
  register([
    ["great-leap-and-communes-claims-versus-evidence","对照计划、报表和生活证据理解1958年建设失误","1958年起开展“大跃进”和人民公社化运动。经济建设中出现脱离实际的高指标等问题，农村组织调整也出现超越实际条件的做法。随后国民经济发生严重困难。研究政策影响需对照公布目标、实际产出和居民生活材料。",'benchmark','目标与实际','格',0],
    ["early-four-modernizations-goals-and-evidence","用1964年政府工作报告辨认四个现代化的阶段性目标","1964年12月，周恩来在第三届全国人大第一次会议的政府工作报告中提出建设现代农业、现代工业、现代国防和现代科学技术的目标。规划提出与各领域长期建设应按时期和实际成果分别说明。",'records','1964 年工作报告',['时间','文件','性质'],'1964 年 12 月','政府工作报告','现代化建设目标'],
    ["daqing-oil-and-industrial-supply-networks","用大庆油田和行业资料判断工业体系的形成","20世纪60年代，中国开发大庆、胜利、大港等油田，到1965年实现原油和石油产品自给。电子、原子能等新兴工业也有所发展。研究工业体系应既看原料和能源，又看制造、运输等部门及其相互联系。",'parallel','工业体系','油田资料','行业记录',['大庆等油田开发','1965 年石油自给'],'单一行业与整体体系分层解释'],
    ["life-science-breakthroughs-and-validation-stages","比较生命科学发现、成果确认与推广应用的史料","1965年中国科研人员取得人工合成结晶牛胰岛素成果。20世纪70年代初，科研人员取得青蒿素研究进展，也育成可用于生产的杂交水稻。科研发现、结果获确认和实际应用可能发生在不同时间，须用各自领域的材料核实。",'dossier','科研成果资料',['发现材料','确认文件','地区产量表'],['成果出现','确认时点','推广后产量'],[[0],[1],[2]],'成果确认和地区产量分别登记。'],
    ["literature-art-and-cultural-records-of-construction","用文艺作品与演出记录辨认建设时期的文化表达","社会主义建设时期，中国的文学、舞台艺术、音乐和电影等出现多类作品，例如小说《创业史》和音乐舞蹈史诗《东方红》。作品能提供创作者表达时代经验的角度，演出、发表与观众阅读材料可帮助研究其传播与接受。",'archive','建设时期文艺','作品题录','题材体裁','演出记录','演出情况','全体接受'],
    ["early-defense-modernization-and-service-organization","用组织与装备记录理解新中国国防现代化起步","新中国成立前后，人民解放军海军、空军建设逐步展开，1966年组建专门的导弹部队。我国还逐渐发展国防科研和工业。研究国防现代化起步，可以分别用组织文书、公开的装备交接记录和工业统计确认阶段性变化。",'table','国防史资料',['组织沿革','装备图片'],['查证','限度'],[['建制节点','非效果'],['所示外形','非全部情况']],0,0,'仅用公开史料辨认资料性质。'],
    ["china-un-representation-resolution-2758","用联合国大会2758号决议辨认中国代表权恢复","1971年10月25日，第26届联合国大会通过第2758号决议，恢复中华人民共和国在联合国的合法权利，承认中华人民共和国政府代表为中国在联合国的唯一合法代表。研究时应区分组织创立、恢复代表权和与个别国家建交。",'lineTime','联合国与中国代表权',[1945,1971],['联合国成立','合法权利恢复']],
    ["sino-japanese-normalization-and-diplomatic-network","用中日联合声明与多国外交记录解释1970年代建交新局面","1972年9月，中华人民共和国政府和日本国政府发表联合声明，中日邦交实现正常化。20世纪70年代，中国同更多国家建立外交关系。单份声明可证明一对国家关系的变化，整体外交网络要用各国、多年材料核验。",'lineTime','七十年代外交',[1971,1972],['联合国决议','中日联合声明']],
    ["fiscal-unification-price-stabilization-and-recovery","用早期财政和价格资料判断国民经济恢复的条件","1950年中央人民政府政务院作出统一国家财政经济工作的决定，以控制通货膨胀、稳定物价并改善财政收支。财政文件反映政策，连续物价、实物供应和生产资料则有助于了解变化和国民经济恢复。",'dossier','1950 年财经',['决定原文','物价记录','财政资料'],['政策目标','价格变化','收支情况'],[[0],[1],[2]],'政策文件与实际指标不可互换。'],
    ["truth-criterion-discussion-and-evidence","从1978年关于真理标准的讨论理解思想解放","1978年围绕实践是否是检验真理的唯一标准展开讨论，促进了思想解放。理解这场讨论，要从当时发表的文章、讨论记录及其后决策分别查证，避免把思想讨论直接等同于政策实施。",'archive','1978 年讨论','讨论文章','观点内容','传播记录','讨论范围','所有人态度'],
    ["historical-rectification-and-1981-resolution","用个案复查与历史决议说明拨乱反正","改革开放起步前后，国家逐步复查和纠正一些过去的冤假错案，恢复正常秩序。1981年中共十一届六中全会通过关于建国以来若干历史问题的决议，对相关历史问题作出总结。个案材料与总结性文件各有用途。",'stageBox','拨乱反正',['个案材料','复查记录','具体案件'],['1981 年决议','历史评价','总体问题'],['性质','范围']],
    ["household-responsibility-system-and-collective-land","从小岗村合同理解家庭联产承包责任制","1978年前后，安徽凤阳小岗村等地探索把生产责任落实到农户。20世纪80年代初，家庭联产承包责任制逐步推广。土地仍为集体所有，农户按承包安排生产经营并承担相应责任。随着农村改革推进，乡镇企业也为农村就业和经营提供了新渠道。",'table','责任制资料',['小岗村契约','中央文件'],['层次','问题'],[['村庄','具体探索'],['政策','推广安排']],0,0,'单个村庄不代表各地同步。'],
    ["twelfth-party-congress-and-early-moderate-prosperity-goal","用中共十二大文件解释建设中国特色和小康目标的提出","1982年中共十二大召开，提出建设有中国特色的社会主义，并安排到20世纪末的经济建设目标，使城乡人民生活水平达到小康。政策目标和后续不同时期实际达到的水平，可以用不同文献与数据来核验。",'table','小康目标',['十二大文件','家庭账本'],['性质','可查'],[['1982 年目标','政策内容'],['生活记录','具体收支']],0,1,'目标和实际变化分开查证。'],
    ["constitution-1982-and-grassroots-self-governance","分辨1982年宪法和基层群众自治材料的层次","1982年五届全国人大五次会议通过新宪法。改革开放时期，城乡基层群众自治制度逐步发展，居民委员会和村民委员会各有相应职责。制度文本与地方议事、选举资料分属规则和实践。",'dossier','法律与自治',['1982 年宪法','社区记录','地方档案'],['法律规定','在地实践','多地情况'],[[0],[1],[1,2]],'规定与实践不等同。'],
    ["socialist-cultural-development-and-education-reform","用校园与社区记录理解精神文明和教育发展","改革开放时期开展精神文明建设和群众活动，也推进教育体制改革。1980年代有关教育的制度文件与学校、社区档案，可以分别反映目标和实施对象。学校数量和可及性要按具体地点及统计口径核对。",'dossier','教育与社区',['学校档案','社区材料','参加记录'],['校园活动','社区建设','实际参加'],[[0],[1],[2]],'开展数量不等于所有效果。'],
    ["defense-construction-reorientation-and-1985-reduction","用国防建设文件理解1980年代军队建设转向","改革开放时期，国防和军队建设适应国家现代化需要。1985年作出人民解放军减少员额一百万的决定，随后进行组织体制调整。须区分决定日期与不同单位实际变化，并用分期公开资料核验。",'archive','组织调整','方案文件','公布时间','公开沿革','完成记录','全局同日'],
    ["primary-stage-and-basic-line-of-1987","由中共十三大文件理解社会主义初级阶段和基本路线","1987年中共十三大召开，阐述社会主义初级阶段理论，明确党的基本路线，强调以经济建设为中心，坚持四项基本原则，坚持改革开放。理解基本路线时，要结合当时需要解决的发展问题。",'lineTime','党代会时序',[1982,1987,2002],['十二大','十三大','十六大'],1],
    ["three-step-development-strategy-and-stage-indicators","用阶段目标与指标核查“三步走”发展战略","1987年中共十三大提出分阶段推进现代化的“三步走”发展战略。前期目标涉及解决温饱，其后提高生活水平、达到小康，远期指向基本实现现代化。各阶段指标的时间、范围和实际变化应分别辨认。",'phase','三步走战略',['前期','其后','远期'],['解决温饱','达到小康','基本实现现代化']],
    ["southern-talks-and-the-pace-of-reform","用1992年南方谈话解释继续推进改革的历史作用","1992年邓小平在南方谈话中回答改革开放和现代化建设面临的一些问题，推动解放思想和改革开放。谈话中的主要判断、当年中共十四大作出的决定和日后措施，应分时段追踪。",'stageBox','1992 年南方谈话',['谈话记录','回答问题','原有主张'],['后续材料','改革推进','实际变化'],['研究事项','材料用途']],
    ["wto-accession-decision-entry-and-trade-evidence","用加入世界贸易组织文件区分批准与正式成为成员","2001年11月，世界贸易组织部长级会议批准中国加入。12月11日，中国正式成为成员，并按照加入文件承担相应承诺、享有成员权利。贸易指标的变化还应考虑产业、全球需求和国内政策等条件。",'panelsDates','世界贸易组织',['1995','2001/11','2001/12/11'],['组织正式成立','批准中国加入','中国正式加入'],0],
    ["regional-development-and-science-strategy-at-century-turn","比较科教兴国与西部大开发的目标和政策证据","20世纪90年代中国提出科教兴国战略。世纪之交推进西部大开发，涉及基础设施、生态和区域发展。科技教育与地区发展有交叉，仍需用不同政策和执行材料判断主要目标。",'table','发展战略',['科教兴国','西部大开发'],['方向','核验'],[['科技教育','科教档案'],['区域发展','区域项目']],1,0,'目标不同，对应指标也应不同。'],
    ["initial-moderate-prosperity-and-living-indicators","用居民生活指标解释20世纪末总体达到小康","到20世纪末，中国人民生活总体上达到小康水平。历史判断涉及收入、消费和生活条件等多项指标。总体水平可以与地区或家庭差异并存，需保留年份、统计定义和地区范围。",'oneFactor','居民生活比较',['时期','地区','口径'],[['较早','世纪末'],['全国','单一地区'],['总体','个人']],[1,0,1]],
    ["cross-strait-contact-and-early-negotiating-institutions","从探亲、交流到协商辨认海峡两岸往来的扩大","1987年台湾方面开放台湾居民赴大陆探亲，人员往来增加。1992年海协会和海基会就各自口头表述海峡两岸均坚持一个中国原则达成共识。1993年举行汪辜会谈。要分辨民间交流和机构协商的不同内容。",'dossier','两岸探亲',['政策文件','个人回忆','本人票据'],['开放时间','个人经历','行程日期'],[[0],[1],[1,2]],'只使用本人同意公开的记录。'],
    ["defense-policy-and-public-modernization-evidence-in-the-1990s","区分1990年代国防建设目标与公开可核验的成效","20世纪90年代，中国推动国防和军队建设现代化。1993年制定新时期军事战略方针，重视适应高技术条件下的安全形势，推进人才、科技和组织建设。研究应按公开政策、机构教育活动和可查历史成果分开判断，避免由装备照片推论全部能力。",'archive','九十年代国防史','公开方向','建设目标','公开记录','具体进展','所有目标兑现'],
    ["shanghai-cooperation-organization-and-multilateral-participation","用多边文件辨认世纪之交的不同外交平台","中国在20世纪90年代和21世纪初积极参与多边外交。2001年上海合作组织成立。中国参与联合国维和也体现另一种国际合作方式。通过创设文件、成员名单和参与记录可分辨平台职责。",'dossier','多边机构',['创设文件','成员名录','参与记录'],['职责','参与方','具体活动'],[[0],[1],[2]],'比较上海合作组织等须分别查证。'],
    ["sixteenth-congress-and-three-represents","定位“三个代表”重要思想确立为指导思想的历史节点","2002年中共十六大召开，确立“三个代表”重要思想为党的指导思想并写入党章。它涉及先进生产力、先进文化和最广大人民的根本利益。理解相关内容可对照当时报告和党章。",'panelsDates','十六大与党章',['2002','2002'],['十六大召开','重要思想写入党章'],2],
    ["comprehensive-moderate-prosperity-goals-of-2002","区分总体达到小康和全面建设小康社会的新目标","2002年中共十六大提出全面建设小康社会。目标涉及经济发展、人民生活及教育文化等多个领域，考虑各地区与人群的情况。与先前总体达到小康相比，全面建设是进一步的发展任务。",'stageBox','小康表述',['20 世纪末','总体达到','状况判断'],['2002 年','全面建设','提出目标'],['措辞','性质'],0],
    ["public-peacekeeping-escort-and-international-cooperation","用公开史料比较护航、维和与对外合作","进入21世纪，中国参与联合国维和、国际救援和海上护航等。2008年中国海军开始在亚丁湾、索马里海域执行护航任务。不同活动的授权和任务应以公开文件为准。",'concertina','国际合作',['类别','核验字段','来源'],[['维和','合作','参与方','联合国资料'],['救援','支援','受援事项','公开记录'],['护航','合作','任务性质','公开资料']]],
    ["balanced-diplomacy-and-participation-in-world-forums","从周边、发展中国家和全球论坛辨认新世纪外交合作","进入21世纪，中国继续发展周边、主要国家和发展中国家关系，参与中非合作论坛、二十国集团等多边合作。会议议题、成员构成与随后实践所需的证据不同。",'table','外交平台',['中非合作论坛','二十国集团'],['性质','核验'],[['中非合作','成员文件'],['多边平台','会议材料']],0,0,'以当时的公开文件为准。'],
    ["early-century-defense-reform-and-public-contribution","区分新世纪国防建设方向与公共任务记录","21世纪初中国推进国防和军队建设，重视适应信息化及国际环境变化。2003至2005年实施又一次精简整编。公开的国防文件、参加国际事务和支援救灾纪录，分别体现建设理念和任务实践。",'archive','公开任务','方向性文件','总体目标','参与记录','公开任务','全部成效'],
    ["five-sphere-integrated-plan-and-development-evidence","比较“五位一体”总体布局的不同建设领域","中共十八大提出统筹推进经济建设、政治建设、文化建设、社会建设和生态文明建设的总体布局。各领域相互关联，也有不同的实施指标，研究时不能用同一项统计替代全部。",'branches','建设领域举例',['文化','社会','生态'],[['文化馆',1],['社区服务',2],['湿地保护',3]]],
    ["four-comprehensives-and-sequenced-reform-decisions","在分期文件中辨认“四个全面”战略布局","党的十八大以后，围绕全面建成小康社会，中央先后推进全面深化改革、全面依法治国和全面从严治党，形成“四个全面”战略布局。2013年和2014年的相关中央全会文件，可用于核对不同任务的安排。",'lineTime','相关全会文件',[2013,2014],['全面深化改革','全面依法治国']],
    ["targeted-poverty-alleviation-measures-and-local-evidence","用地方记录解释精准扶贫如何区分对象和措施","精准扶贫强调识别具体对象及不同的致贫原因，再采取与当地和家庭情况相适应的措施。21世纪10年代相关做法进入脱贫攻坚实践。应查对象认定、实施记录和效果资料，分别说明服务范围和实际变化。",'villages'],
    ["overall-national-security-policy-and-2015-law","用不同领域史料理解总体国家安全观及制度建设","新时代提出总体国家安全观，关注政治、经济、社会、生态等多个领域。2015年国家安全法通过，规定4月15日为全民国家安全教育日。研究制度及其作用要区分观念、法律和实施资料。",'branches','领域资料',['经济','社会','生态'],[['经济运行',1],['社区服务',2],['生态环境',3]]],
    ["defense-organization-reform-in-the-new-era","从公开建制与政策材料理解新时代国防组织调整","新时代国防和军队建设开展重大改革，涉及领导指挥和组织体系等方面。2016年成立五大战区，是公开史料中的一个建制节点。组织设立日期可查公开文件，实际职能及工作另查公开记录。",'archive','组织改革','发布文件','公开建制','历史沿革','发展节点','全部实际成效'],
    ["shared-future-concept-and-international-documents","用讲话和国际文件区分国际合作理念与共同文本","2013年中国在外交场合阐述推动构建人类命运共同体理念。理解这一理念，可以查当时面对的共同挑战，以及外交讲话和国际组织文件各自如何表述。同一措辞出现需要结合文件主体和用途判断。",'table','理念与共同文本',['讲话','国际文件'],['主体','核查'],[['发言方','所提理念'],['共同文本','列明内容']],0,0,'发言内容不必然是共同承诺。'],
    ["belt-road-initiative-and-project-lifecycle","从倡议、合作文件和工程记录辨认“一带一路”的进程","2013年中国提出共建丝绸之路经济带和21世纪海上丝绸之路倡议。此后有多类合作和建设项目。理解跨区域项目需要分辨倡议范围、参与方、工程进度和实际运行资料。",'phase','一带一路材料',['2013 年','合作文件','项目记录'],['提出倡议','具体约定','核实进度']],
    ["major-country-diplomacy-and-multilateral-case-analysis","按合作平台与实效证据辨认新时代大国外交","新时代中国开展多方面外交活动，包括双边交往和参与多边协作。2017年举行首届“一带一路”国际合作高峰论坛，其他国际会议则有各自成员和议题。研究交流的作用需区分会议参与和实际合作效果。",'dossier','外交合作',['会晤记录','合作文本','完成资料'],['参与方','所列承诺','实际成效'],[[0],[1],[2]],'按项目范围判断。'],
    ["shared-national-community-and-regional-evidence","用共同历史与地区交流证据理解中华民族共同体","中华民族共同体的形成可以从长期交往交流交融观察。新时代相关制度和实践可用跨地区交流、公共服务及文化传承资料说明。不同地区、群体和时代的证据应分别注明，以避免用一个事例概括全部。",'parallel','长期交往','地方材料','跨地资料',['地区接触','多地交流联系'],'长期交往需跨地分期取证'],
    ["new-era-science-transport-and-public-service-achievements","按领域比较新时代科技、交通与民生成就","新时代有多种科技和建设进展。2020年嫦娥五号带回月球样品，后续还展开火星探测和空间站建设等。高铁和公共服务也有各自的建设与运行记录。综合分析要按项目与领域比较证据。",'stations',0],
    ["everyday-life-historical-inquiry-and-ethical-sampling","用访谈与实物开展社会生活变迁调查","以交通、教育、购物等日常生活的变化为主题，可以访谈不同年龄居民，参考公开数据、票据和老照片。记录取得材料的时间、对象和使用许可，预先设计可比较的提问和样本。",'testimony','生活变迁访谈',2],
    ["everyday-change-comparison-and-study-presentation","把社会生活调查整理成可复核的展报","展示生活变迁前，需对齐两个时期的地点和指标，分别注明口述、影像与统计来源。可以呈现总体变化及个例差异，从交通、居住、教育等不同主题解释，而不将一张照片作为整个时期的统计。",'oneFactor','生活变迁展报',['材料年代','地区','计数范围'],[['前期','后期'],['同一地区','另一区域'],['同类家庭','范围扩大']],[1,1,0]],
    ["trace-historical-developments-across-periods","用跨时期材料检验历史事项的纵向联系","建立纵向联系要先限定研究对象，再选不同时期有关史事。可比较政策对象、实际做法和社会条件，在变化项之外保留延续内容。先后发生是线索，还须以文献或实施材料说明联系。",'stageBox','纵向联系示例',['早期','交通票据','出行方式'],['后来','电子凭据','出行方式'],['资料','问题'],1],
    ["interpret-historical-statistics-with-units-and-context","从图表口径、趋势及史实解释历史统计","读历史统计图表需要先看标题、年份、地区、分母与单位，并识别图例和坐标。读出的趋势本身可作为事实线索，联系某项政策须再查时间和其他影响因素。数据缺失或口径改变应注明。",'arithmeticLine'],
    ["build-historical-chronologies-with-parallel-strands","制作有主题、时段和来源的历史年表","制作年表应先选择主题和起止范围，核对每件史事的日期、出处和意义。一段变化可以用起止区间表示；不同主题可以并排记录，以便辨认同一时段中的并行与联系。日期仅能确定到年时不应擅补月份。",'review','历史年表',['明确起止和主题','逐条核对日期出处','保留同年并行史事']]
  ],{benchmark,records,parallel,dossier,archive,table,lineTime,stageBox,phase,panelsDates,oneFactor,concertina,branches,villages,stations,testimony,arithmeticLine,review});


  const exchangeUnits=(name,units,rate,q)=>['在'+name+'两笔记录中统一数量单位，再查交换依据。换算只适用于给出对应关系且统计范围一致的样表。',[R('甲',1,10,3,units[0]),R('乙',1,50,24,units[1]),C('换算材料',['缺失','有对应关系'],q)],([a,b,k])=>{
    const ok=k&&rate,m=a*rate;
    return [head(name)+repeat(2,j=>slip(18+169*j,49,152,94,!!ok)+words(95+169*j,76,label(j)+'记录',118,earth)+words(95+169*j,106,(j?b:a)+units[j],109)+
      words(95+169*j,131,j?'原单位':ok?m+units[1]:'缺换算',116,slate,13))+track(0,a-1,9,31,177,133)+track(1,b-1,49,196,177,133),
      a+units[0]+'与'+b+units[1]+'。'+(ok?'一'+units[0]+'为 '+rate+units[1]+'，统一后甲减乙为 '+(m-b)+units[1]+'。':k?'本题仍未列历史折算关系，不可自行设定比价。':'未取得换算依据，不直接相除。')];
  }];
  const anniversary=(name,yr,n,q)=>['从纪念活动倒推事件年份，再沿相反方向复核。调节后为假设演算，恢复题面才可用于原材料。按整周年计算。',[R('纪念年',yr-5,yr+5,yr,'年'),R('周年',1,n+10,n,'周年'),C('方向',['倒推','复查'],q)],([a,b,k])=>{
    const z=a-b;
    return [head(name+' · '+(yr===a&&b===n?'原条件':'假设变式'))+
      tag(63,92,z+' 年',104,mint)+tag(297,92,a+' 年',104,peach)+arrow(k?117:243,92,k?243:117,92,teal,4)+words(180,72,b+' 年',110)+
      words(180,141,k?z+' + '+b+' = '+a:a+' − '+b+' = '+z,309)+track(1,b-1,n+9),
      (k?'从事件年 '+z+' 顺推，纪念年为 '+a+'。':'纪念年 '+a+' 减去 '+b+' 周年，起点 '+z+' 年。')+(yr===a&&b===n?'符合原题。':'当前仅作变式。')];
  }];
  const coastSigns=()=>['按模拟开放图的图例切换统计对象。分别点亮星号、城市圆点、区域框，判断可以相加的是哪类符号。图中位置没有实际地理含义。',[C('图例',['经济特区','开放城市','开放区']),C('范围',['选中类','各类叠加'],1)],([k,n])=>{
    const markers=[2,5,3],on=i=>n||k===i;
    return [head('沿海开放图 · 图例示例')+path('M232 42Q248 66 194 105T140 160H340V42Z',sky)+
      (on(2)?repeat(3,i=>tap(0,2,rect(22+44*i,46+34*i,132,32,k===2?mint:'none',4,forest,2))):'')+
      (on(1)?repeat(5,i=>tap(0,1,dot(57+41*i,59+21*i,7,k===1?rose:slate,paper,1))):'')+
      (on(0)?repeat(2,i=>tap(0,0,place(188-77*i,59+i*81,path('M0 -13L4 -4H14L6 2L9 12L0 6L-9 12L-6 2L-14 -4H-4Z',k===0?coral:clay)))):'')+
      choose(['星号','圆点','区域框'],k,0),
      ['经济特区','开放城市','开放区'][k]+'对应 '+markers[k]+' 个符号。'+(n?'按类别分列，不把十个符号都叫城市。':'只显示选中图例。')];
  }];
  const planDouble=()=>['将目标柱拖到不同的翻番次数，再调整中途读数。保留 2005 年为基年，2015 年为目标年。数据来自题中的虚构纲要。',[R('翻番',0,2,1,'次'),R('2010 年',20,160,70,'万吨',5),C('对照',['中途与基年','中途与目标'],1)],([m,a,h])=>{
    const goal=48*2**m;
    return [head('模拟纲要 · 单位 万吨')+repeat(3,i=>{
      const v=[48,a,goal][i],y=143-.45*v,c=i===1?teal:i===(h?2:0)?orange:fog;
      return rect(42+i*108,y,58,143-y,c,3)+words(71+i*108,y-8,v,83)+words(71+i*108,161,['2005 基年','2010 记录','2015 目标'][i],96,ink,13);
    })+track(1,a-20,140,31,185,298),
      '2015 年目标 '+48+' × '+(2**m)+' = '+goal+' 万吨。中途比'+(h?'目标':'基年')+'高低差为 '+(a-(h?goal:48))+' 万吨。'];
  }];
  const rollBook=()=>['把同一批记录分别按年份、事项登记。增减一件同年材料，检查是否还保留了每一件史事。图中代号只说明记录数。',[R('1978 年',1,4,2,'件'),R('1980 年',1,3,1,'件'),C('登记',['按年分组','一事一行'])],([a,b,h])=>[
    head(h?'两组分别逐事登记':'相同年份折叠')+repeat(2,i=>{
      const m=i?b:a;
      return tag(87+i*182,57,i?'1980':'1978',153,mint)+repeat(h?m:1,j=>tag(87+i*182,86+28*j,h?'事项 '+label(j):m+' 件',146,ivory));
    }),'共两个年份、'+(a+b)+' 件。'+(h?'一事一行要 '+(a+b)+' 行。':'只列年份时每栏保留各自事项。')]];
  const marks=(q)=>['对照两地的区旗图案线索。切换图形局部和成立日期材料。示意只拆分识别要素，不表现正式旗徽或比例。',[C('图案',['紫荆花','莲花和桥'],q),C('依据',['仅图案','附成立记录'])],([k,h])=>[
    split('图案要素示意','历史材料')+rect(25,57,131,90,k?forest:rose,5)+
      (k?repeat(5,i=>place(90,102,oval(0,-14,7,18,ivory),1,-64+i*32))+path('M47 119Q90 92 133 119 M45 126Q65 119 83 126T122 126','none',ivory,3):
        repeat(5,i=>place(90,103,oval(0,-17,9,20,ivory),1,72*i)))+
      tag(269,84,k?'澳门':'香港',125,mint)+tag(269,123,h?k?'1999 年':'1997 年':'时间待查',132,peach)+
      words(180,176,h?'图案与成立记录交叉核对':'图形本身不标明成立年份',319),
      k?'莲花、桥与水提示澳门。'+(h?'成立记录在 1999 年。':'另查成立记录。'):'紫荆花提示香港。'+(h?'成立记录在 1997 年。':'另查成立记录。')]];
  register([
    ["early-cpc-evidence-and-founding-spirit-formulation","用早期建党史料理解伟大建党精神的历史依据","中共早期组织开展理论传播和工人工作，1921年召开中国共产党第一次全国代表大会。中国共产党成立一百周年时，对伟大建党精神作了集中概括，涉及理想和信念、使命担当、勇于面对困难以及对党和人民的责任。可用具体言行说明这些内涵，并区分早期史事和后来的概括。",'dossier','早期组织工作',['工人材料','理论译文','后出概括'],['早期活动','理论传播','后来概括'],[[0],[1],[2]],'不要把后出的概括当作当时逐字记载。'],
    ["wartime-resistance-spirit-and-evidence-of-civilian-support","用战时家庭与救护记录解释抗战精神的具体体现","十四年抗战期间，前线和后方的军民采取多种方式共同抗击侵略。战时家书、学校和医院的档案、地方互助记录能展现个人和群体在困难中的选择。理解抗战精神，要说明证据所见的具体行动及记录的范围。",'archive','战时日志','互助日记','多户接济','地方资料','所处背景','每户经历'],
    ["historical-short-play-sourced-scenes-and-invented-dialogue","编写带有史料说明的历史短剧场景","编写历史人物短剧可先做时间地点和人物卡，用史料追溯关键行动。连贯舞台所需的对话、旁白或场景可以创作，但应注明是改编，另附支持真实历史段落的来源。复演前可让同学对照材料查时序和称谓。",'dossier','史剧转场',['年表','地点资料','改编说明'],['人物时点','转场可行','创作部分'],[[0],[0,1],[2]],'创作对白须分开标注。'],
    ["republican-era-newspapers-circulation-and-everyday-reading","用民国报刊的订阅、广告与传阅材料认识日常生活变化","晚清创刊的《申报》等报纸在民国时期继续发行。报道和广告保存关于交通、购物、教育和社会生活的线索。发行份数和实际阅报人数可能不同，当时的广告也需要营业、读者或家庭资料核实。",'issuePress','新闻报附刊','附刊广告',1],
    ["check-silver-dollar-and-tael-units-before-comparing-treaty-indemnities","比较近代条约赔款前先核对银元与银两口径","银元是铸币计数，银两涉及银的重量及计量标准。还要分清本金、利息和已付额，找到适用的同期折算依据后方可作数量比较。",'exchangeUnits','赔款口径',['万银元','万两白银'],0,0],
    ["read-a-shared-year-cell-without-inventing-within-year-event-order","读懂年表共用的年份栏，保留同年事件先后待查","一格年份可对应几行事件。仅有年份足以判断它们是否同年；比较这一年内部的先后，还需更细的时间记录或能说明先后的材料。",'panelsDates','同年大事',['2016','2016'],['杭州峰会','英国脱欧公投'],0],
    ["label-and-source-relations-in-an-interdisciplinary-history-concept-map","给历史知识图谱的连线写明关系和出处","连线应能够读成一句有明确意义的话，例如某人在某年到过某地，或某作品后来纪念了某事。给这句话附上能支持它的文献、图录或访谈记录，并核查时间与记录者身份。两个名称在一张展板上同时出现，只能先说明它们被放在一起展示。",'records','图谱关系',['起点','连线含义','终点'],'后出画作','表现当年会议','早年会议'],
    ["keep-parallel-events-in-separate-columns-when-compiling-a-historical-timeline","编分栏年表时保留同年并行事件和日期精度","年表可以将政治、经济、文化等领域分列。只知同年时，可在同一行并列并保留原材料的日期精度；有可核实的月份或日子，再细分先后。并列只表明同属一个时间段。",'rollBook'],
    ["trace-the-1975-rectification-from-railways-to-industry-and-limit-the-output-claim","把1975年整顿的推进顺序与年度产值证据对应起来","组织措施给出整顿的推进过程，年度总产值的增长率说明特定年份的整体结果。单个百分数没有分行业数据，不能单独算出铁路或钢铁各自的贡献。",'phase','1975 年整顿资料',['铁路','钢铁等工业','年度汇总'],['先行整顿','随后推进','总量不含分项贡献']],
    ["separate-a-late-qing-forecast-from-later-corroborating-events","分开晚清当时的判断和后来印证它的史事","当时对未来的判断记录了说话人的认识。后来事件可用于比较其预判，核对原因还需要同时期的其他文书、统计或直接观察。",'lineTime','判断与后事',[1867,1911],['当时推测','后来史事']],
    ["verify-railway-opening-and-local-use-from-different-records","用图注、通车记录和运营材料解释青藏铁路","页首并列有青藏铁路全线通车的日期，和列车驶出昆仑山隧道的照片。题组区分具体地点、工程里程碑与后来使用情况。",'dossier','青藏铁路',['隧道照片','通车文字','运营记录'],['具体地点','全线通车','后来使用'],[[0],[1],[2]],'地点题注和全线日期分别登记。'],
    ["compare-family-transport-changes-with-representative-period-records","把家庭交通照片与同口径用车资料配合读","第100页“相关史事”并列自行车和汽车的生活照片，并介绍交通与消费变化。题组用模拟家庭凭据和同口径统计厘清照片和总体证据。",'oneFactor','家庭交通变化',['时间','地区','对象'],[['前期','后期'],['同地','异地'],['家庭','单位车辆']],[1,1,0]],
    ["test-public-cultural-opening-with-access-and-use-records","区分公共文化场所免费开放和实际使用","第103页在“知识拓展”叙述公共文化设施免费开放，并配乡村书屋照片。题组用乡镇开放表、借阅记录等课堂材料核对实施范围。",'dossier','文化站开放',['公告','使用记录','阅读照片'],['免费起点','实际人数','个别场景'],[[0],[1],[2]],'开放时点优先查原公告。'],
    ["eight-lower-keep-free-trade-agreements-and-designated-pilot-zones-in-separate-counts","用统计字段区分对外自贸协定、试验区及方案印发","第132页相关史事分列上海试验区挂牌、海南总体方案印发及截至2024年的协定与试验区数量。题面仍将制度文件、设立地点及数量的统计对象分栏。",'branches','开放事项',['签署','设立','印发'],[['自贸协定',1],['试验区',2],['方案',3]]],
    ["eight-lower-separate-visible-logo-features-from-publisher-interpretation-and-outcome","区分公共标识的可见元素、发布说明与实际使用效果","第134页知识拓展在健康中国行动标识旁给出构成元素和颜色的说明。题面将图样观察、材料载明的象征义及课后另给使用记录区分开。",'archive','公共标识','图样','颜色形状','发布说明','象征意义','使用效果'],
    ["eight-lower-distinguish-dated-high-speed-rail-coverage-from-a-train-photo","用线路图和动车照片说明铁路分布与车辆实例的不同证据","第136页同时给出截至2024年12月的中国高速铁路分布图和行驶中的复兴号照片。习题让学生确定哪一种材料能回答车辆身份、网络分布或实际运营的问题。",'stations',1],
    ["eight-lower-give-a-heritage-list-count-its-date-and-enrolment-category","引用遗产名录数量时标明统计日期和名录类别","第138页文化建设段落以「截至2025年7月」限定所报世界遗产项数。练习以模拟档案区别列入世界遗产名录、地方登记与申报等证据。",'records','世界遗产教材资料',['统计截止','统计范围','原列项目数'],'2025 年 7 月','全国世界遗产','60 项',0],
    ["eight-lower-distinguish-a-dated-report-quotation-from-textbook-questions-and-notes","为教材所引有日期的报告分清引文、编者提问与读者概括","第140页把所引报告文字、署名和日期、接续的编者提问分开排版，另有课后活动。题目提供原创模拟选段，练习给每种话语另标身份。",'branches','材料署名',['报告','编者','读者'],[['带日期引文',1],['框后提问',2],['学习摘述',3]]],
    ["eight-lower-keep-a-place-renaming-date-separate-from-the-date-of-a-photograph","把旧地名的更名日期与同地点照片的拍摄时间分开","第141页的三张阿土勒尔村照片在正文说明中叙述前两张的拍摄年份，页脚则说明同一村庄于2021年更名。题组据图说与脚注分别建档。",'lineTime','阿土勒尔村材料',[2013,2021],['照片拍摄','更名注记']],
    ["eight-lower-match-school-inquiry-questions-to-period-appropriate-record-types","按教育调查的具体问题匹配学校档案和亲历材料","第142页从教育发展等主题出发列出调查对象、调查形式和问题提纲。题组给模拟校史档案，用可追溯材料分别核对开设、使用和学生经历。",'dossier','阅览室记录',['开放公告','借阅记录','学生回忆'],['首次开放','实际使用','个人经历'],[[0],[1],[2]],'个体首次到访不是开放日期。'],
    ["eight-lower-normalize-historical-record-units-using-a-documented-period-factor","比较历史记录时先换算异名单位并核对统计范围","第144页学史方法要求按标题和行列提取数值，古代或外国数值必要时查资料换算。习题明确给出纸面旧账的换算规则，不引申为现实价格或所有时期的通用单位。",'exchangeUnits','同种纸张',['包','张'],10,1],
    ["read-a-business-license-for-registered-status-before-checking-actual-business","用营业执照读登记事实，再查是否实际经营","第59页照片的图注交代工商行政管理机关颁发个体工商业营业执照，正文还并列不同经济形式。",'panelsDates','执照与经营',['1986/05','1986/08'],['核准登记','留存首张收款单'],1],
    ["separate-a-reform-decision-problem-statement-from-observed-efficiency-results","给改革文件中的问题诊断和实施结果各留一栏","第63页引用当时经济体制改革文件，列出企业效益、损失浪费及新技术变化等判断。",'stageBox','设备利用文件',['现状','设备闲置','问题诊断'],['以后','提高利用率','目标安排'],['内容','性质'],1],
    ["read-two-legend-layers-without-merging-a-port-symbol-into-an-open-zone","在开放示意图上分别登记城市点和区域标签","第64页图例用不同标记呈现经济特区、沿海开放城市和沿海经济开放区，并给出对应时段。",'coastSigns'],
    ["read-a-civic-campaign-illustration-without-inferring-its-audience-or-participation","区分倡议示意图可以支持的内容和实际参与","第65页以“五讲四美三热爱”示意图呈现宣传内容，旁边另有代表人物的具体经历。",'archive','公益海报','画面','所示动作','倡议文字','列明要求','真实参与率'],
    ["separate-a-school-commemorative-calendar-from-enrollment-and-local-delivery-records","把教师节、改革文件和地方入学记录分别编目","第69页知识拓展同列教师节、教育体制改革文件及义务教育实施的叙述。",'dossier','教育资料',['节目单','改革意见','新生名册'],['教师节活动','改革方向','地方入学'],[[0],[1],[2]],'按问题选同一时期记录。'],
    ["check-a-supply-base-and-market-arrival-with-separate-evidence-in-reform-history","用生产基地和到货记录分别核查副食品供应","第71页相关史事列出不同类别副食品生产基地，并概括后来的产销变化。",'dossier','副食品供应',['基地验收','市场收货','店内价签'],['建成基地','实际到货','挂牌价格'],[[0],[1],[2]],'基地建成证据不说明到货数。'],
    ["classify-pudong-construction-evidence-by-stated-function-before-adding-site-counts","按材料所示功能读浦东建设项目并处理多类记录","第72页相关史事并列金融贸易、保税、加工、科技园区和机场等不同建设项目。",'branches','浦东项目',['金融','制造','交通'],[['资金结算',1],['部件加工',2],['航班起降',3]]],
    ["interpret-a-historical-doubling-target-with-its-baseline-and-target-year","用基期和目标年份读发展文献中的翻番","第77页的材料研读把目标年段与2000年基期联系，使用比较口径明确的总量目标。",'planDouble'],
    ["link-international-and-national-agenda-documents-while-requiring-local-evidence-of-implementation","用发布方和日期区分国际议程、国家响应与地方实践","第79页相关史事先列1992年国际环境与发展大会文件，再列中国1994年的国家层面议程。",'lineTime','模拟议程层级',[2002,2003,2005],['国际计划','国家响应','市级试行']],
    ["compare-cultural-award-tallies-after-aligning-their-changing-category-lists","比较不同时期的文化评选数量前先核类别是否相同","第83页指出“五个一工程”名称不变，而1995年度起有新增评选类别。",'filter','模拟文化奖',['小说','戏曲','电影'],'早期参评',[0,1],'后期参评',[1,2],0],
    ["distinguish-a-charity-emblem-and-program-launch-from-school-return-results","用公益项目档案分别核查发起、募资与重返校园","第84页介绍希望工程的发起机构、募资和帮助失学儿童重返校园的目标，并配有项目标识。",'dossier','模拟助学项目',['开办通知','募款报表','入学档案'],['发起机构','捐助单位','重返校园'],[[0],[1],[2]],'发起与捐助两类身份不必一致。'],
    ["consultation-quote-evidence","把政协会议发言与会议成果分别取证","课后活动把会议开幕讲话与筹备工作并列。讲话可说明发言人的认识，通过文件的记录更适合核对会议成果。",'archive','政协会议','开幕发言','当时表达','会议文件','议定成果','所有人感受'],
    ["armistice-caption","从签字照片的图注定位停战史事","停战协定照片和正文可以配合使用。图注帮助判断照片拍摄的场合，正文补充时间、地点与意义。",'records','停战签字照片',['图注对象','年份','史事'],'签字现场','1953 年','朝鲜停战协定'],
    ["epic-archive-catalog","将民族史诗整理成果与作品流传年代分开","教材列举《格萨尔王传》《江格尔》《玛纳斯》的整理出版。档案需区分作品所属民族、流传经历和出版记录。",'concertina','民族史诗',['相关民族','时间应查','文本来源'],[['格萨尔王传','藏族','流传与整理','核查版本'],['江格尔','蒙古族','流传与整理','核查版本'],['玛纳斯','柯尔克孜族','流传与整理','核查版本']]],
    ["commemoration-reform-years","区分改革开放的起点和四十周年纪念现场","纪念活动图注中的日期指庆祝活动。追溯改革开放起点时，需要把纪念年份与周年数分别记录。",'anniversary','改革开放',2018,40,0],
    ["turn-century-milestones","把世纪之交的民生节点与国际组织事项分别编目","1999、2000和2001年的记录分属不同主题。总体生活水平的变化和参加国际组织不能用同一种指标说明。",'lineTime','世纪之交',[1999,2000,2001],['澳门回归','总体小康','加入世贸']],
    ["regional-symbol-caption","从港澳区旗和区徽的图案及外圈辨认图注","香港区旗以紫荆花为中心图案，澳门区旗有莲花、大桥和海水。区徽也有相应图案，还应检查圆形外圈与文字。区旗图案可辅助识别地区。判断制度实践的时间还要查相应的政权交接和特别行政区成立记录。",'marks',1],
    ["national-anniversary-dating","由庆典周年数反查事件纪年","第14课导入材料标明1999年10月1日及新中国成立50周年。编写展签时，庆典时间和所纪念事件的日期应分开。",'anniversary','10 月 1 日',1999,50,1],
    ["brics-name-record","按史料年代核对合作名称的英文缩写","本页追溯早期名称变化，先介绍BRIC，再介绍加入南非后出现的BRICS。早期英文缩写不能代替其他年份的成员记录。名称变化提供查找线索。判断合作范围和成果，应分别核对与会名单、共同文件和落实记录。",'stageBox','历史缩写',['早期','BRIC','四国'],['南非加入后','BRICS','当时五国'],['缩写','当时范围'],0],
    ["poverty-visit-caption","按图注区别村庄座谈与大会报告两种场景","第19课首页列出十八洞村座谈和中共十九大报告两类图像。判断场景需要核对拍摄地点、参与者与活动名称。",'records','十八洞村材料',['时间','地点','事项'],'2013 年 11 月','湖南十八洞村','村庄考察'],
    ["parade-country-participant","区分国际交流活动中的国家数与参加人数","第21课开篇的庆典材料给出参加者来自多少个国家和参加者共多少人。人数与国家数不在同一层级。",'table','交流活动',['96','300'],['计量对象','单位'],[['国家','个'],['外国友人','人']],0,0,'人数不能从国家数推算。'],
    ["space-milestones-verb","用事件动词区分航天发射与导航服务开通","2020年7月栏同时记载天问一号发射和北斗三号全球卫星导航系统正式开通。两项都涉及航天，却不是同一种进展。",'table','2020 年 7 月',['天问一号','北斗三号'],['事项','时间'],[['发射','7 月'],['正式开通','7 月']],1,0,'保留原文动词。'],
    ["winter-event-month-span","用月份范围给同年体育与会议史事排序","年表把2022年冬季奥运会和冬季残奥会合记在2至3月，另列10月中共二十大。月份范围能确定与10月的先后。",'panelsDates','同年资料',['2022/02–03','2022/10'],['赛事','会议'],0],
    ["centenary-source-types","区分百年庆典献词、讲话和历史决议","一页中并列青少年献词、庆典讲话和后来会议通过的决议。整理时应保留各自的表达主体、日期和材料类型。",'dossier','百年庆典',['代表献词','讲话材料','历史决议'],['青少年感受','发言内容','文件评价'],[[0],[1],[2]],'区分文本作者和形成场合。'],
    ["exhibition-vs-outcome","分清成就展照片能说明的事实和需另查的指标","第23课配有主题成就展与纪念馆图像。照片可以帮助定位场景，具体成就的规模及变化还要查相应记录。",'sourceLens','成就展','展览场景','全部成效','题注与展名',1],
    ["china-modern-ledger-time-scale","在第一单元时间轴上分清开战和订约","单元开篇把战争爆发、条约签订和金田起义分别标在三个年份。",'lineTime','开战与订约',[1840,1842],['鸦片战争','南京条约']],
    ["china-modern-ledger-period","用一条因果链概括近代社会转变的背景","单元导语将开拓市场的需求与侵略扩张和不平等条约相联系。",'causal','扩张背景','工业发展','扩大商品销路','海外需求','商业利益与直接借口应分列。'],
    ["china-modern-ledger-poster","区分揭帖中的说法与干旱的成因","义和团揭帖把旱情归咎于教堂，反映发布者的想法和认识局限。",'archive','揭帖归因','揭帖原文','当时说法','气象记录','旱情记录','教堂致旱'],
    ["china-modern-ledger-rumour","分辨影响决策的传言与已核实事件","清廷得到的消息中有谎报，研究决策要区分消息内容与事件本身。",'archive','宫廷误报','宫廷记录','收到消息','后来核查','消息有误','传言属实'],
    ["china-modern-ledger-republic-line","按年份区分革命团体成立和共和国建立","第三单元年表将同盟会成立与政府成立标在相隔数年的两处。",'lineTime','革命团体与政府',[1905,1912],['同盟会','南京临时政府']],
    ["china-modern-ledger-legacy","分别寻找辛亥革命成果和局限的证据","单元导语既概括君主专制制度的结束又指出革命成果受到影响。",'parallel','辛亥革命','制度材料','社会资料',['君主专制结束','仍有未竟任务'],'制度贡献与局限分开说明'],
    ["china-modern-ledger-elective","从选举和土地条款辨别民权与民生","三民主义说明中，总统和议员的产生方式与地价问题分属不同主张。",'branches','纲领分类',['民权','民生'],[['总统选举',1],['议员选举',1],['土地主张',2]]],
    ["china-modern-ledger-province-map","按点状和面状图例读各省响应","武昌起义后形势图分别标出起义地点和宣布独立的省份。",'cartoKeys','武昌起义与响应',['起义地点','响应底色','界线'],['定位起点','响应区域','图例代表范围'],1],
    ["china-modern-ledger-salutation","从称谓改革看平等观念和执行差异","社会改革的说明列举了对日常称谓的倡导，另有关于执行情况的限定。",'archive','称谓改革','倡议文本','平等观念','地方记录','当地用法','全国同时改用'],
    ["china-modern-ledger-magazine","将杂志创刊记录放入时代坐标","第四单元导入页列出青年杂志创刊的地点和年份并标记五四运动。",'records','青年杂志',['年份','地点','事件'],'1915 年','上海','创刊'],
    ["china-modern-ledger-campus","用聘任记录和刊物内容分别说明学术风气","蔡元培延聘学者的史事和新青年所刊文章为研究思想交流提供两种材料。",'archive','大学资料','聘书','受聘人员','刊物文章','学术观点','全部课堂实况'],
    ["china-modern-ledger-foundation","按问题分类建党条件的史料","课后表格提示从思想传播、阶级力量和组织准备三方面整理材料。",'branches','建党条件',['思想','组织','群众'],[['理论翻译',1],['组织建立',2],['工人工作',3]]],
    ["china-modern-ledger-parties","区分决定合作和正式建立合作的年份","第五单元开篇把中共三大与国民党一大列在前后相邻的年份。",'lineTime','第一次国共合作',[1923,1924],['决定合作','正式建立']],
    ["china-modern-ledger-dated-counts","给各省农民协会会员数补上统计时点","资料列出湖南、湖北和江西的农民协会会员人数，各地统计月份并不相同。",'pair','异时点农会会员数',20,30,'万人','delta','鄂1926年11月','赣1927年2月'],
    ["china-modern-ledger-fair-trade","从生活细节读早期纪律要求的演变","知识拓展列举了归还借物、公平买卖等要求，还记述条目后来的增补。",'branches','纪律实例',['借物归还','交易公平'],[['还水桶',1],['按价交易',2],['归还农具',1]]],
    ["china-modern-ledger-landscape","用雪山草地的自然条件解释长途跋涉之难","长征叙述中出现高山和沼泽草地，地形资料可帮助理解行程的艰难。",'parallel','跋涉条件','沼泽地','雪山',['草地泥泞','高寒积雪'],'不同地形都增添困难'],
    ["china-modern-ledger-starts","按事件区分局部抗战与全民族抗战的开端","单元年表将九一八事变和七七事变列在不同年份，并标明阶段变化。",'lineTime','不同抗战阶段',[1931,1937,1945],['局部抗战','全民族抗战','抗战胜利']],
    ["china-modern-ledger-end","选准年表起点再解释两种抗战时长","单元导语概述十四年抗战并指出一九四五年的胜利，适合与前页年表联读。",'lineTime','同一终点的时长',[1931,1937,1945],['局部起点','全面起点','胜利'],2],
    ["china-modern-ledger-calendar","从台历形纪念碑辨认被纪念的日期","沈阳的台历形纪念碑用特别醒目的日期和文字提示九一八事变。",'records','沈阳纪念碑',['纪念日期','对应史事','建碑时间'],'1931 年 9 月 18 日','九一八事变','须另查'],
    ["china-modern-ledger-caption","用前线合影的图注限制时间与人物判断","山西抗日前线的照片图注列出人物姓名、地点以及拍摄的年份和季节。",'records','前线合影题注',['给定时段','地点','具体日'],'1937 年秋','山西','原注未列'],
    ["china-modern-ledger-legend","读历史区域图时分辨分界线和省级界","一九三七至一九四〇年的形势图中两种边界在图例里分别列出。",'cartoKeys','历史区域图',['政区点','根据地界','省级界'],['点位','根据地区域的分界','核对省级界图例'],2],
    ["china-modern-ledger-press","给报纸引文标注刊期和评价者","材料注明刊物为新华日报，另列谈话题名及一九四〇年的刊载日期。",'records','报纸资料卡',['报刊','日期','评价者'],'新华日报','1940 年 10 月 11 日','另查署名'],
    ["china-modern-ledger-documents","按文件落款与谈话日期排列材料","材料研读引用一九四六年夏季的两则文献，分别标出七月和八月的日期。",'panelsDates','文件与谈话',['1946/07/20','1946/08/06'],['材料甲','材料乙'],0],
    ["china-modern-ledger-boundary","用照片和文字分别核查土改宣传与分地","书页将宣传土地法大纲和农民在地里插界标的照片放在一起。",'table','土改图注',['宣传照片','插界标照片'],['动作','证据'],[['讲解大纲','宣传'],['田地插标','当地分地']],0,1,'区分告知政策和在地实际。'],
    ["china-modern-ledger-old-province","用制图年代解释旧省名与今图的差别","书页历史图保留热河、绥远等旧有政区名称，并在图例中区分省级界。",'oneFactor','旧图与今图',['制图年代','地域','主题'],[['历史时期','今天'],['同一区域','不同区域'],['政区','其他主题']],[1,0,0]],
    ["china-modern-ledger-paired-names","用括注辨识北平与北京等城市旧称","历史图在北平和郑县等名称旁加注今名，便于读者与现行地名对应。",'records','地名括注',['历史名','今名','图例含义'],'北平','北京','古今名称对照'],
    ["china-modern-ledger-song-title","从两版歌名追溯作品形成与更名","知识拓展介绍曹火星创作歌曲的缘起及一九五〇年歌名增加一个字的经过。",'stageBox','作品更名资料',['早期题名','原题','创作资料'],['1950 年','增加一字','更名记述'],['题名变化','所据资料'],0],
    ["china-modern-ledger-red-boat","给南湖红船题材的展品标出史事与载体","活动课以嘉兴南湖的红船引入红色文化探究，配有中共一大题材作品。",'table','南湖红船题材',['史事','载体'],['核查项','对应'],[['1921 年','中共一大'],['作品资料','查制作年代']],0,1,'表现对象和载体分开登记。']
  ],{dossier,archive,issuePress,exchangeUnits,panelsDates,records,rollBook,phase,lineTime,oneFactor,branches,stations,stageBox,coastSigns,planDouble,filter,concertina,anniversary,marks,table,sourceLens,causal,parallel,cartoKeys,pair});


  const clayTablet=()=>['滑动观察窗，分开看泥版的书写载体、符号痕迹和记事内容。几何刻痕仅为示意，不能作为古文字释读。',[R('观察栏',1,3,1,'栏'),C('补充依据',['无译注','有译注示例'])],([n,k])=>{
    const lens=31+65*(n-1);
    return [head('泥版 · 载体和内容')+rect(20,46,220,111,'#b68355',17,earth)+rect(24,44,211,106,'#e5bc89',15)+
      repeat(48,i=>place(42+16*(i%12),57+22*Math.floor(i/12),path('M-6 -5H4L0 7Z',i%12<4*n&&i%12>=4*(n-1)?earth:clay),.92,(i%3)*38))+
      rect(lens,51,65,92,'none',4,teal,3)+tag(295,76,['载体','符号','内容'][n-1],104,wash)+tag(295,121,k?'附译注':'缺译注',104,k?mint:peach)+track(0,n-1,2),
      '观察第 '+n+' 栏。'+['泥版是书写材料。','可研究楔形刻痕。',k?'译注示例若标为交易记录，才能进一步查内容。':'要另查可靠释读。'][n-1]+(k?'文字释读和载体断代分列。':'图形本身不等于完整译文。')];
  }];
  const franchise=()=>['把古典雅典的示例居民卡投入参政资格筛选。切换只看在场居民和核对公民身份，比较人数差别。图示不是实际人口比例。',[C('图层',['全体示意','议事资格']),R('男性公民',1,5,3,'名'),C('聚焦',['公民资格','排除对象'])],([k,n,h])=>{
    const names=['成年男性公民','妇女','外邦人','奴隶'];
    return [head('雅典公民大会 · 资格示例')+repeat(4,i=>{
      const m=i?2:n,x=52+i*85,selected=h?i>0:i===0;
      return fade(k&&i ? .35 : 1,rect(x-39,49,79,76,selected?mint:fog,5)+repeat(m,j=>person(x-24+12*j,107,i?slate:clay,.65)))+
        words(x,145,names[i],82,selected?earth:slate,13);
    })+track(1,n-1,4),
      (k?'本例具备议事资格 '+n+' 名。':'示意居民共 '+(n+6)+' 名。')+(h?'还要注意有 6 名不具备同等权利。':'只有成年男性公民被列入本例议事群体。')];
  }];
  const manor=()=>['在庄园示意图中点选领主自营地、农户份地或法庭。切换财产、劳役与司法记录，核对每类问题需要的材料。地块面积不代表实际比例。',[C('地点',['自营地','农户份地','法庭']),C('记录',['土地清册','劳役记录','法庭档案'])],([k,n])=>{
    const themes=['土地分布','劳动义务','案件处理'];
    return [head('西欧庄园 · 空间关系')+rect(10,42,340,118,mint,8)+path('M100 45Q107 110 231 112L320 131','none',sand,10)+
      tap(0,0,rect(22,54,102,82,k===0?sand:leaf,3)+repeat(6,i=>line(30+i*16,64,44+i*16,129,forest,1)))+
      tap(0,1,repeat(4,j=>rect(141+51*(j%2),49+47*(j>>1),44,41,k===1?sand:leaf,2,forest,1))+house(213,83,.8))+
      tap(0,2,rect(261,57,75,85,k===2?sand:fog,4)+wall(299,105,1.2)+gateHouse(299,80,.68))+
      choose(['自营地','农户份地','法庭'],k,0),
      ['自营地','农户份地','法庭'][k]+' · 所选材料直接涉及'+themes[n]+'。'+(k===2?n===2?'可追查案件内容。':'若查案件需再看法庭档案。':n===2?'不能把单件判决当作全庄地册。':'要核实地块和当事人。')];
  }];
  const precolumbian=(q)=>['切换湖区与高山的环境剖面，选择水道、梯田和交通线索。点开工程图层，对照地形怎样影响利用方式。示意仅取一处局部。',[C('地区',['墨西哥盆地','安第斯'],q),C('图层',['地形','工程']),C('查证',['生产条件','互相联络'])],([k,n,h])=>{
    const lake=rect(11,104,338,57,sea,2)+repeat(4,i=>rect(32+79*i,92,54,50,n?leaf:sea,2)+(n?repeat(5,j=>line(37+i*79+9*j,98,44+i*79+9*j,137,forest,2)):''));
    const mountains=path('M14 160L164 48L245 103L292 66L346 160Z',slate)+
      (n?repeat(5,i=>path('M'+(33+i*24)+' '+(148-i*17)+'h75v13h-92Z',leaf,forest,1.6))+
        path('M254 163L337 143L252 117L290 91','none',gold,4)+house(304,93,.61):'');
    return [head(k?'印加 · 山地':'阿兹特克 · 湖区')+(k?mountains:lake)+choose(['地形','工程标记'],n,1),
      (k?'安第斯山地。':'湖区地形。')+(n?k?h?'道路可以提供聚落联络线索。':'梯田是坡地利用线索。':h?'渠系是水路分布线索。':'高畦与水道并存。':'工程层尚未展开。')+(h?'交通证据还需查实际通行记录。':'仅凭布置无法确定粮食产量。')];
  }];
  const westward=()=>['沿西行箭头推进航次。对照航海者的设想与今天定位的实际到达地区。左为西，右为东，示意不提供精确航线。',[R('西行进度',0,10,6,'格'),C('资料',['航行设想','地点核对'])],([n,h])=>{
    const x=284-21*n,y=115-15*sin(n*18);
    return [head('1492 年 · 向西横渡大西洋')+rect(12,43,336,118,sky,4)+path('M266 43H348V159L304 132L317 95L278 88Z',leaf)+
      repeat(5,i=>oval(43+i*8,109+12*sin(i*50),7,5,forest))+line(76,117,284,117,slate,1,'4 4')+arrow(272,63,125,63,clay,3)+
      sail(x,y,.72)+tag(92,145,h?'加勒比海岛屿':'设想抵达亚洲',137,h?mint:peach)+track(0,n,10),
      '航图进度 '+n+' / 10。'+(h?'核对后定位在加勒比海岛屿。':'航行愿望及当事人理解不能代替地理定位。')+'进度格不等于航行天数。'];
  }];
  const textile=()=>['给纺纱和织造两道工序设定单位时间通过能力。按每件耗用一份上游材料计算，比较哪一步限制持续产出。只演示工序依赖，非历史产量。',[R('纺纱',1,12,4,'份'),R('织造',1,12,9,'件'),C('关注',['成品','等待'])],([a,b,k])=>{
    const n=Math.min(a,b);
    return [head('棉纺织 · 同一时段')+repeat(2,j=>{
      const x=95+170*j,v=j?b:a;
      return tag(x,60,j?'织造 '+v:'纺纱 '+v,135,j?peach:mint)+
        repeat(12,i=>j?rect(x-55+20*(i%6),87+25*(i>>1),16,20,i<n?teal:i<v?gold:fog,2):oval(x-46+19*(i%6),97+25*(i>>1),7,10,i<n?teal:i<v?sand:fog));
    })+arrow(157,110,199,110,clay,3)+track(0,a-1,11,31,178,134)+track(1,b-1,11,197,178,134),
      (k?'织造余量 '+(b-n)+'，纱余量 '+(a-n)+'。':'每时段最多完成 '+n+' 件。')+(a<b?'织造等纱，上游不足。':a===b?'工序能力匹配。':'织造能力限制总产出。')];
  }];
  const charterVote=()=>['比较按等级计票和按人计票。改变第三等级赞成者，再切换计票方式。三个等级的席位数及票数均为虚构小样本，演示争议的计算逻辑。',[R('第三等级赞成',0,6,5,'票'),C('单位',['按等级','按人'])],([n,k])=>{
    const yes=k?n+1:Number(n>3),whole=k?10:3;
    return [head('三级会议 · 模拟表决')+repeat(3,i=>{
      const v=[0,1,n][i],m=i===2?6:2,y=58+42*i;
      return words(57,y+5,['教士','贵族','第三等级'][i],90)+repeat(m,j=>dot(127+20*j,y,8,j<v?teal:fog))+
        tag(298,y,k?v+' / '+m:v>m/2?'赞成':v===m/2?'平票':'反对',90,v>m/2?mint:paper);
    })+track(0,n,6),'按'+(k?'个人':'等级内过半才计赞成')+'，赞成 '+yes+' / '+whole+'。'+(yes>whole/2?'超过半数。':'未超过半数。')+'并非实际投票还原。'];
  }];
  register([
    ["postwar-un-collective","从组织职能区分联合国与区域合作","1945年《联合国宪章》生效，联合国正式成立。其成员来自各地区，宗旨包括维护国际和平与安全、促进国际合作。辨认某个组织时要对照创设文件、成员和职能。",'modernLedger','国际组织比较',[['联合国','1945 年','跨地区成员','维护国际和平'],['区域合作','按组织核对','限定区域','按章程核对']],['成立时间','成员范围','职能']],
    ["japan-meiji-institution","从改革措施解释明治维新的现代化取向","明治维新推动日本在政治、教育和产业方面改革。判断改革需要看制度与实际措施。",'branches','明治改革',['教育','地方行政','工业'],[['学校',1],['重组地方',2],['示范工厂',3]]],
    ["renaissance-humanism-reading","从具体作品线索理解文艺复兴的人文关怀","文艺复兴中的人文主义倾向关注人的经验、能力和价值，也常以古典文化为思想资源。",'archive','人文关怀','作品场景','个人经验','创作背景','所处语境','所有人感受'],
    ["human-origins-africa-and-branching-evidence","用化石和迁徙证据理解非洲起源与人类分支","大量早期人族化石发现于非洲，现代人也在非洲演化，随后人群扩散到其他地区。化石、石器和遗传资料回答的问题各有侧重。“露西”是南方古猿化石个体，可提供早期人族身体特征的线索。",'parallel','现代人扩散','非洲化石','异地资料',['早期人族记录','其他地区遗存'],'需比较地点与年代'],
    ["foraging-stone-tools-and-subsistence-evidence","用工具、遗骨和环境重建采集狩猎生活","旧石器时代人群主要以采集、狩猎等方式获取食物，使用打制石器，也使用骨、木等材料。石器形态、使用磨损和同层遗存可以帮助判断活动，木制品等易腐材料保存较少。",'dossier','旧石器生活',['打制石器','动物遗骨','环境材料'],['工具样式','资源利用','生活重建'],[[0],[1],[0,1,2]],'不能由一件工具推论全部活动。'],
    ["independent-farming-centers-and-food-production","用多地动植物遗存解释食物生产的转变","进入新石器时代后，一些地区开始栽培作物与驯养动物，磨制工具及陶器逐渐普及。西亚、中国与美洲一些地区各有较早的农业发展线索。遗存出现的年代、是野生还是栽培、是否经过交流需分别核对。",'table','新石器转变',['作物遗存','动物遗存'],['研究问题','对照'],[['栽培线索','分期地点'],['驯养线索','分期地点']],0,0,'各地变化不同步。'],
    ["surplus-social-stratification-and-early-states","用剩余产品、社会分化与公共管理证据认识早期国家","农业和畜牧业发展后，一些社会出现剩余产品、分工和财富差异。部分地区逐步出现阶级和早期国家，并有奴隶制。判断国家形成要综合权力组织、公共管理或文字等证据，不能凭一件贵重物品给所有地区套同一年。",'parallel','早期国家','聚落资料','管理设施',['剩余产品与分化','公共事务组织'],'需多类材料讨论治理'],
    ["radiocarbon-dating-material-and-date-interval","辨认碳十四测年适用对象与遗址年代之间的关系","考古可用碳十四测年给木炭、种子等曾属于生物的样品估计年代。所测通常是样品停止吸收碳后的时间。研究建筑或活动要另查样品与地层的关系，报告年代区间及误差。",'phase','旧梁木的年代',['木材形成','首次使用','再利用'],['样品年代线索','建筑活动待核','距采伐可能更晚'],0],
    ["old-babylon-unification-and-kingdom-administration","区分古巴比伦王国扩张和更早的城市国家","古巴比伦王国是较晚出现的政权之一。公元前18世纪，汉谟拉比通过征服和治理，建立覆盖两河流域中下游许多地区的王国。较早的城市国家有各自的统治范围和发展年代。",'stageBox','两河流域政权',['较早','城市国家','分立政权'],['较晚','古巴比伦','王国扩张'],['对象','政治变化'],0],
    ["hammurabi-conditional-laws-and-status","读《汉谟拉比法典》的条件与结果，辨认身份差异","古巴比伦《汉谟拉比法典》以楔形文字刻写。许多条文先写具体条件，再列处理办法。某些条文因当事人身份而规定不同后果，反映古代社会等级。条文材料可证明规定，执行情况还要查其他记录。",'oneFactor','法典条款比较',['身份','行为','条款语境'],[['身份甲','身份乙'],['同类行为','另一行为'],['同一问题','另一问题']],[1,1,0]],
    ["cuneiform-administration-and-sexagesimal-inheritance","从泥版内容分辨楔形文字、计算记录及文化传承","两河流域居民曾把楔形文字刻写在泥版等材料上，留下交易、管理、文学及计算文献。《吉尔伽美什史诗》等作品也以泥版等材料留存。当地发展出以六十为基础的计数方法，现代计时中仍可见以六十进位的做法。判断一种记录的用途须读内容和出土背景。",'clayTablet'],
    ["egyptian-unification-and-later-external-rule","用分期年表定位古埃及统一、王朝和外来统治","约公元前3100年，埃及出现统一国家。古埃及历史有古王国、中王国和新王国等阶段，经历扩张、分裂和外来势力统治。年表使用不同地方留下的年代证据，不能把数千年的历史写成一任统治者的活动。",'phase','古埃及分期',['统一','古王国','新王国','后期'],['约前 3100 年','较早阶段','相隔多个时期','外来统治材料另查'],1],
    ["egyptian-hieroglyphs-calendars-and-cultural-evidence","用铭刻、纸草和历法认识古埃及文化成就","古埃及象形文字用于碑铭和文献，纸草也是重要书写材料。历法和几何知识服务于农业、计时和测量等活动。不同文献载体和知识用途需从文字、器物及其出土背景判断。",'dossier','古埃及文化',['碑铭','纸草文献','历法记录'],['文字线索','书写载体','时间安排'],[[0,1],[1],[2]],'区分载体和记事内容。'],
    ["varna-prescriptions-and-social-practice","读四种姓规范与其他材料辨认等级关系","古代印度社会发展中出现种姓等级观念，文献常描述婆罗门、刹帝利、吠舍、首陀罗四类，还存在被排斥在这一分类之外的人。制度规范体现身份和职业差异。不同地区、时期如何实施需用具体记录研究。",'archive','古印度等级','规范文献','等级观念','生活记载','个案情况','全部实际'],
    ["buddhism-origins-ashoka-and-regional-transmission","区分佛教兴起、孔雀王朝传播和后来的跨地区流传","佛教在公元前6世纪前后的古代印度兴起，乔达摩·悉达多被尊为释迦牟尼。孔雀王朝阿育王时期的铭刻提供佛教传播的历史线索。佛教后来传播到南亚、东南亚和东亚等地，各地路线与时间有别。",'phase','佛教传播',['古印度','孔雀王朝','两汉之际','魏晋南北朝'],['佛教兴起','传播活动','传入中国','进一步传播']],
    ["athenian-citizenship-and-participation-limits","用权利资格和议事资料理解雅典民主及其局限","古典时期雅典的成年男性公民可参与公民大会等公共政治，伯里克利时期民主进一步发展。妇女、外邦人和奴隶不具有同等政治参与权。只看参与方式容易忽略谁被算作公民。",'franchise'],
    ["athens-sparta-and-political-diversity","比较雅典与斯巴达的治理特点和社会结构","雅典与斯巴达都属于古希腊城邦，但政治和社会结构不同。雅典以公民大会等参与制度著称；斯巴达有国王和长老会议等治理安排，重视军事训练。需比较各自成员、职责和适用时代。",'table','古希腊城邦',['雅典','斯巴达'],['治理线索','成员或特点'],[['公民大会','男性公民'],['长老会议','重军事训练']],1,0,'同属城邦不等于政体相同。'],
    ["alexander-empire-and-hellenistic-cultural-exchange","用分期地图说明亚历山大帝国与文化交流","公元前4世纪，马其顿国王亚历山大征服波斯等地，建立跨越欧亚非的帝国。其死后帝国很快分裂。希腊与西亚、埃及等地区的文化交流仍可见于城市、艺术和文献材料。征服与交流及其影响可分别分析。",'dossier','亚历山大帝国',['分期地图','城市材料','文化遗存'],['范围变化','城市接触','文化交流'],[[0],[1],[1,2]],'军事扩张不能单独证明文化接受。'],
    ["greek-epics-history-and-natural-inquiry","比较古希腊史诗、史学著作和探究性知识的用途","《荷马史诗》反映希腊文学传统。希罗多德、修昔底德等撰写有关过去事件的著作。古希腊在哲学、科学与艺术等领域也有成就，例如亚里士多德的多领域研究和欧几里得几何著作。应按作品体裁和形成时期取证。",'concertina','希腊资料',['性质','用途','局限'],[['荷马史诗','史诗','文学传统','非逐日实录'],['史学著作','记述','历史事件','须查来源'],['探究记录','研究','知识形成','核对论证']]],
    ["twelve-tables-and-public-legal-rules","用《十二铜表法》理解法条公开与规则保护的边界","罗马共和国早期编订《十二铜表法》，涉及财产、诉讼与家庭等事项。公开规则有利于减少少数人随意解释的空间，但这些法律仍体现古代社会局限。它与帝国后期的法典汇编不是同一部文献。",'archive','十二铜表法','公布文字','成文规则','诉讼记载','具体案件','人人平等'],
    ["caesar-augustus-and-transition-to-empire","区分凯撒掌权、屋大维统治和罗马帝国开端","公元前1世纪，凯撒在政治冲突中取得独裁权力，后来遇刺。屋大维此后取得主要权力，公元前27年获奥古斯都称号，通常以此标志罗马帝国建立。政治制度变化有过程，不能只看称号存续。",'phase','罗马政局',['凯撒掌权','其后','屋大维'],['取得独裁权力','政治斗争延续','罗马帝国开端']],
    ["roman-infrastructure-calendar-and-classical-inheritance","用实物和文献识别古罗马文化成就","罗马在建筑和工程方面留下道路、桥梁和公共建筑。罗马历法经历改革，儒略历是重要节点。拉丁文著作和法律传统也有广泛影响。读图或文献时应按工程用途、成文时间和后来的传播分别判断。",'dossier','古罗马工程',['道路遗迹','桥梁构造','文献记载'],['道路位置','跨越结构','文字说明'],[[0],[1],[2]],'现存结构还需核准修缮年代。'],
    ["early-christianity-and-roman-religious-policy","用不同时期材料辨认基督教兴起和罗马政策变化","公元1世纪，基督教在罗马帝国统治下的巴勒斯坦兴起，后传播到地中海各地。罗马统治者曾迫害基督徒，4世纪的宗教政策发生重大变化，基督教后来成为帝国国教。宗教传播与国家政策应分别取证。",'archive','基督教传播','宗教活动','传播线索','帝国法令','政策节点','所有人信仰'],
    ["charlemagne-coronation-and-verdun-partition","用800年和843年材料区分查理加冕与帝国分割","800年教皇为查理加冕。查理死后，继承者的冲突最终促成843年《凡尔登条约》分割帝国。分割后的政治区是后来欧洲若干国家发展的一部分历史背景，不能直接等同于今日国界。",'lineTime','查理帝国',[800,843],['加冕','凡尔登条约']],
    ["medieval-manor-tenures-labor-and-court","用庄园土地、劳役和法庭档案理解乡村生活","中古西欧一些庄园包括领主自营地和农户份地。部分农户需要缴租或提供劳役，身份和义务因地而异。庄园法庭按当地规则处理各种事项，法庭记录有助看到纠纷与实际执行状况。",'manor'],
    ["western-medieval-towns-charters-and-limited-autonomy","从城市位置和特许状理解西欧城市兴起与自治","约10世纪起，商业和手工业推动西欧许多城市复兴或兴起。部分城市通过协商、赎买或斗争获得特许状，取得程度不一的自治权。应读具体条文判断事务范围及仍有的外部约束。",'dossier','城市自治',['区位图','商业记录','特许状'],['地理条件','商业活动','自治权利'],[[0],[1],[2]],'地理位置不能直接证明权利。'],
    ["medieval-universities-corporate-autonomy-and-scholarship","从大学章程与课表理解中古欧洲大学兴起","中古西欧的城市和文化活动发展，博洛尼亚、巴黎等地逐渐形成大学。法律、医学、神学等课程各有背景，教师与学生团体获得一定自治或特权。应查章程和学校实际资料，区分规则与教学。",'table','中古大学',['章程','课表'],['关注','问题'],[['组织规定','管理制度'],['课程项目','教学安排']],1,1,'章程与实际授课情况分开核。'],
    ["justinian-compilation-and-reception-of-roman-law","区分查士丁尼法典汇编及其后来的传播","6世纪查士丁尼主持罗马法汇编。《查士丁尼法典》整理皇帝法令，相关汇编还包含法学著作选编、教材和后来法令。后世法律教育和立法的接受情况，要看引用、抄本和制度证据。",'concertina','罗马法汇编',['汇编内容','使用线索','性质'],[['查士丁尼法典','皇帝法令','查法令','整理'],['法学汇纂','法学著作','查论述','选编'],['法理概要','简明教材','初学者','教学']]],
    ["taika-reform-territorial-administration-and-tax","用大化改新的土地、行政与赋役材料认识制度改革","7世纪中叶，日本开始大化改新。改革参考中国制度经验，调整中央和地方治理、土地管理和赋役安排。研究后续实施须区分规定文本的形成与各地实际执行。",'branches','大化改新',['土地','行政','赋役'],[['土地规则',1],['地方管理',2],['负担规定',3]]],
    ["warrior-groups-and-kamakura-shogunate","用土地关系和职权记录辨认武士集团与幕府","日本地方豪族和大土地占有者逐渐组织武士力量。12世纪末，源赖朝建立镰仓幕府。天皇仍存在，幕府掌握重要政治军事权力。理解此变化需区分头衔、机构与实际管辖。",'parallel','武士与幕府','土地资料','职权记录',['地方土地关系','实际政治权力'],'经济基础与职权分开考察'],
    ["tang-japan-envoys-and-cultural-adaptation","用人员、书籍和建筑追踪唐代中日交流","隋唐时期日本派使节和留学生来中国，晁衡是其中一个人物。中国僧人鉴真赴日传播佛教、文化等。对照书信、题记、器物和建筑可理解交流是多方向、跨时段的过程。",'parallel','唐日建筑交流','学习记载','建筑材料',['借鉴建筑形式','使用当地材料'],'传播与本地改造并存',1],
    ["arab-empire-expansion-and-regional-government","用分期地图辨认阿拉伯帝国扩张与治理变化","阿拉伯半岛政治整合之后，阿拉伯帝国在7至8世纪向外扩张，曾跨亚、非、欧多个地区。不同王朝的管理中心和统治范围发生变化。要根据时点、有来源的地图和地方材料识别政治关系。",'cartoKeys','阿拉伯帝国分期',['城市','区域','时段范围'],['据图例定位','分期核实范围','后期变化须另图'],1],
    ["baghdad-translation-and-scholarly-creation","从巴格达译本与著作理解阿拉伯文化交流和创新","阿拔斯时期的巴格达成为重要文化中心，翻译和学术活动发展。学者转译多地典籍，也在医学、数学等方面形成新著作。伊本·西那的《医典》可作为研究医学文献在后来不同地区流传的例子。",'dossier','巴格达学术',['外来文本','翻译记录','本地著述'],['知识来源','翻译传播','本地创新'],[[0],[1],[0,2]],'译本和创新要分别查。'],
    ["arabic-numerals-and-papermaking-as-exchange-cases","用数字和纸张案例区分起源、传播和本地采用","印度形成的数字记数传统经阿拉伯语世界等传播到欧洲，今天常用“阿拉伯数字”称这种数字。纸和造纸技术也在较长时期经多地传播。名称、技术起源和中转传播属于不同问题。",'phase','记数传统传播',['印度','阿拉伯语世界','欧洲'],['形成记数传统','传播与使用','后来采用']],
    ["maya-city-states-writing-calendars-and-counting","从碑铭、建筑和数字记录理解玛雅文明成就","玛雅文明主要分布在中部美洲一些地区，并形成多个城邦。碑铭和遗址见证其文字、建筑和历法。玛雅形成以二十为基础的记数方式，并运用表示零的符号。制度与成就要按地区、年代和材料用途分别说明。",'dossier','玛雅文明',['纪时碑铭','建筑遗迹','数字记录'],['历法','建造形式','二十进制'],[[0],[1],[2]],'不要把多个城邦当单一国家。'],
    ["aztec-lake-capital-and-chinampa-agriculture","用湖区城市和农田遗迹解释阿兹特克的地方适应","阿兹特克人在墨西哥盆地发展国家，以特诺奇蒂特兰为都城。湖区高畦农田和渠系体现对当地水域的利用。需区分建成布局、地点、耕种活动及粮食分配的证据。",'precolumbian',0],
    ["inca-andean-road-network-and-quipu-records","用安第斯道路、梯田和结绳资料认识印加治理","印加文明主要分布于安第斯地区。道路把多个高地聚落联系起来，梯田帮助山地耕作。结绳记录可反映计数和治理实践的部分信息，但必须交代出处与可解释范围。",'precolumbian',1],
    ["greek-public-buildings-athletics-and-visual-culture","从神庙、雕塑与竞赛资料认识古希腊公共文化","古希腊人修建神庙等公共建筑，例如雅典卫城的帕特农神庙。雕塑与陶器常表现人物和竞技活动。奥林匹亚等地的竞赛联系了多个希腊城邦。图像中的动作可以提供线索，竞赛规则和参与范围另需文献。",'dossier','希腊公共文化',['建筑遗址','雕塑','竞赛资料'],['神庙空间','形象题材','赛事记载'],[[0],[1],[2]],'不同材料指向不同活动。'],
    ["western-european-commercial-farming-and-leasehold","用地租合同与销售账目辨认西欧商品化农业","中世纪晚期一些西欧地区农业生产扩大，土地关系变化。租地经营者以租金取得经营权，可雇工并把部分农产品投放市场。合同和账簿比单一农具更能说明生产关系变化，转变在各地区并不同步。",'parallel','商品农业','土地合同','销售账目',['租地经营','产品进入市场'],'可考察经营与商品化程度'],
    ["commercial-wealth-and-emerging-urban-social-groups","用身份与收入来源的变化理解西欧新兴社会群体","商业、租地经营与手工工场扩大，使富裕经营者、商人和工场主的社会作用增强。部分人增加投资并提出经济或政治诉求，同一城镇仍有不同财产和身份状况。",'branches','收入与身份',['租地经营','商业','工场经营'],[['农业经营者',1],['商品商人',2],['工场主',3]]],
    ["renaissance-works-and-regional-spread","用意大利与英格兰作品的出处解释文艺复兴的扩展","意大利的但丁、达·芬奇等以诗歌或绘画表达与人文主义有关的关注。运动传播到欧洲其他地区，英格兰莎士比亚的戏剧反映另一种表达。作品的时代、体裁、出品地点和传播记录可互相验证。",'concertina','人文主义作品',['地区','体裁','核查'],[['但丁','意大利','诗歌','作品年代'],['达·芬奇','意大利','绘画','创作背景'],['莎士比亚','英格兰','戏剧','剧本版本']]],
    ["movable-type-and-renaissance-reading-publics","用印本和发行材料理解印刷与阅读范围扩大","15世纪中期古登堡等使欧洲的金属活字印刷得到发展。一种书可较快地制成多份并跨地发行。查版次、售价、藏书和读者记录才能说明谁读到什么；可复制和可阅读是两个问题。",'issuePress','欧洲印本流通','印本文字',1],
    ["new-ocean-routes-demand-support-and-technology","区分新航路开辟的商业动机、资助与技术条件","欧洲市场对亚洲商品及贵金属的需求、贸易通道与价格压力，推动寻找新通道。王室赞助给部分船队提供组织保障，适航船型、罗盘、海图和航海经验降低远航困难。",'branches','新航路条件',['动机','资助','技术'],[['商品需求',1],['王室支持',2],['航海条件',3]]],
    ["columbus-caribbean-landing-and-existing-societies","区分哥伦布向西航行的目的与1492年的实际到达地","哥伦布在西班牙王室支持下向西横渡大西洋，1492年抵达加勒比海岛屿。其目标与他对到达地的认识都涉及亚洲，但当地早已有居民、社会和历史。",'westward'],
    ["columbian-exchange-and-uneven-oceanic-integration","给跨大西洋传播标方向并区分不同群体所受影响","新航路促进海洋与大陆间的持续联系，贸易与物种传播增加。例如玉米、马铃薯由美洲传往其他地区，马由欧洲人引入美洲的一些地区。同一联系也带来疾病冲击、暴力掠夺与强迫迁移。",'routeCompare','大西洋两岸',['美洲','欧洲'],[['玉米等东传',1,'作物向东传播'],['马向西传入',0,'由欧洲人引入']],0],
    ["iberian-colonial-ports-mines-and-forced-labor","按港口、矿场和种植园比较葡萄牙与西班牙的早期殖民","葡萄牙在亚非航线上控制一些港口，也在巴西发展殖民地。西班牙在美洲建立大范围殖民统治，以矿业等获取财富。两者的活动既有贸易，也有暴力征服、强制劳役和剥夺。",'table','殖民活动',['葡萄牙','西班牙'],['案例','资料'],[['亚非港口','港口记录'],['美洲银矿','生产账册']],1,1,'案例不能穷尽所有殖民活动。'],
    ["chartered-companies-and-colonial-public-private-power","用特许文件辨认殖民公司的商业与治理权力","英国、荷兰等设立受特许保护的海外贸易公司。公司以投资和贸易牟利，并在部分地区借授权行使垄断、缔约或管理据点等权力。不同公司有不同章程，实际作用还需查当地记录。",'archive','特许公司','特许文本','授权内容','在地记录','实施行为','全部治理权'],
    ["colonial-population-decline-and-asymmetric-consequences","读有口径的人口变化资料，比较殖民对不同地区的影响","美洲一些地区殖民初期原住民人口严重下降，战争、强迫劳动和疾病等共同造成损失，地区程度不同。非洲蒙受奴隶贸易造成的人口流失，欧洲部分经营者从掠夺和贸易中积累财富。",'oneFactor','人口变化口径',['地区','统计时期','人群范围'],[['甲地','乙地'],['同期','异期'],['同一群体','不同群体']],[1,1,0]],
    ["glorious-revolution-succession-and-political-settlement","把1688年王位更替与1689年的制度安排分开","1688年议会政治力量邀请威廉，詹姆士二世出走。威廉与玛丽随后共同即位，议会通过制度文件限制王权。称谓和事件的暴力程度应注明所考察的时段和地区。",'lineTime','英国政局',[1688,1689],['王位更替','权利法案']],
    ["british-colonial-tax-policy-and-collective-resistance","用税法与集体抵制证据认识北美殖民冲突的起因","英国在七年战争后强化对北美殖民地的财政和商业控制。印花税和1773年茶叶争端引起反对，部分殖民地通过抵制和会议协调行动。应区分具体税项、反对理由及事件的先后。",'causal','北美殖民冲突','财政商业控制','税法与抵制','冲突加深','要结合殖民地反应核实过程。',1],
    ["lexington-continental-army-and-washington","把莱克星顿冲突与大陆军组建区分为开战和组织阶段","1775年莱克星顿等地的交火标志北美独立战争开始。同年第二届大陆会议决定组织大陆军，并任命华盛顿为总司令。战事发生与跨殖民地军事组织形成是两件事。",'phase','1775 年',['莱克星顿','随后','组织发展'],['发生交火','大陆会议决定','组建大陆军']],
    ["declaration-of-independence-claims-and-exclusions","分别阅读《独立宣言》的建国主张、政治原则和实际适用","1776年大陆会议通过《独立宣言》，宣布十三个殖民地脱离英国。文献表达平等和权利等原则，但奴隶制继续存在，妇女和许多原住民未享有平等政治权利。",'dossier','独立宣言',['宣言文本','政治资料','群体经历'],['宣布独立','政治原则','实际适用'],[[0],[0],[1,2]],'1776 年主张不等于所有人已享有。'],
    ["french-old-regime-privileges-and-fiscal-crisis","用等级与财政证据解释法国旧制度的危机","18世纪法国旧制度下，教士、贵族和第三等级分别构成三个等级。特权与负担分配不均，国王政府债务和财政压力上升。财政困难促使王室寻求解决，等级制度和权力争议使问题加深。",'parallel','法国旧制度','等级资料','财政记录',['身份与特权','各项税收负担'],'可对照不同等级的税负'],
    ["enlightenment-political-ideas-and-circulation","用启蒙著作区分论证主张、传播和政治影响","启蒙思想家以理性批评特权和专制，讨论权利、法治和权力安排，不同作者的论证有别。作品出版与读者传播为理解其影响提供不同层次的材料。",'issuePress','启蒙思想','著作原文',1],
    ["estates-general-national-assembly-and-bastille","按代表表决争议和民众行动区分1789年法国革命的开端","因财政困难，路易十六于1789年召集三级会议。第三等级围绕代表与表决方式争取权利，其代表推动成立国民议会。巴黎民众于7月14日攻占巴士底狱，标志革命公开爆发。",'charterVote'],
    ["textile-machinery-and-changing-production-bottlenecks","按工序解释英国棉纺织技术的连续革新","市场扩大推动纺织生产革新。珍妮纺纱机等提高纺纱能力，水力纺纱、骡机和动力织机等又改变不同工序的产出与安排。产业变革来自多项技术和组织变化。",'textile'],
    ["early-socialist-proposals-and-machine-breaking","区分早期社会主义构想与工人针对直接处境的抗争","早期社会主义者批评工业社会的不平等，提出合作或公有等不同设想。一些工人面对失业和收入恶化，曾破坏机器或开展罢工。政治设想、抗争形式和对困难原因的分析应分别阅读。",'table','构想与抗争',['社会主义构想','工人行动'],['重点','证据'],[['社会设想','论述'],['劳动处境','诉求记录']],0,0,'分清构想与实际行动。'],
    ["lyon-chartism-silesia-and-changing-worker-demands","比较里昂、英国宪章运动和西里西亚织工的诉求与组织","法国里昂工人起义、英国宪章运动、德意志地区西里西亚织工起义显示早期工人运动活跃。有的行动直接针对劳动与工资，有的经请愿寻求政治权利。可用当事人材料比较诉求和手段。",'concertina','近代工人运动',['地区','形式','比较项'],[['里昂','法国','起义','劳动诉求'],['宪章运动','英国','请愿等','政治权利'],['西里西亚','德意志','织工起义','劳动诉求']]],
    ["marx-engels-research-and-communist-league","用调查著作、交往与组织文献解释马克思恩格斯的合作","马克思与恩格斯研究社会制度与劳动状况，并参与政治活动。恩格斯考察英国工人生活；二人合作参与共产主义者同盟，并受同盟委托起草纲领。不同类型史料能说明各自的活动。",'dossier','马克思恩格斯',['调查著作','交往材料','组织文献'],['劳动状况','合作经历','组织活动'],[[0],[1],[2]],'按问题查多种来源。'],
    ["first-international-1864-formation-and-cross-border-support","从成立大会与跨国文件辨认第一国际的组织方式","1864年多国工人代表在伦敦召开会议，成立国际工人协会，即第一国际。相关组织支持跨国联系、声援和改善劳动条件等诉求。马克思参与起草重要文件。",'records','第一国际',['年份','地点','组织'],'1864 年','伦敦','国际工人协会'],
    ["paris-commune-war-election-and-suppression-chronology","按3月与5月的证据区分巴黎公社形成、选举和失败","普法战争中法国战败，政局动荡。1871年3月18日巴黎发生起义，3月26日举行公社选举，3月28日巴黎公社宣告成立。5月下旬受到镇压，5月28日失败。不同日期可分别指起义、选举或宣告。",'panelsDates','巴黎公社',['1871/03','1871/03','1871/05'],['起义','公社选举','失败'],1],
    ["paris-commune-policies-practice-and-historical-assessment","用法令、实施档案和同时代论著分析巴黎公社","巴黎公社颁布涉及公共机关、劳动和教育等领域的一系列措施，部分施行有限。教材将它作为建立无产阶级政权的早期尝试；可辨认具体法令、落实范围，以及马克思等对公社的分析。",'dossier','巴黎公社',['法令','执行档案','同时代论著'],['政策措施','施行程度','时人评价'],[[0],[1],[2]],'评价性文字不能代替执行档案。'],
    ["internationale-lyrics-music-and-early-publication","用可追溯的谱本区分《国际歌》作词、谱曲与传播","巴黎公社失败后，欧仁·鲍狄埃于1871年创作《国际歌》歌词。皮埃尔·狄盖特于1888年谱曲。研究时分开歌词、曲谱和演唱的时间，注明资料版本。",'lineTime','作品署名年代',[1871,1888],['鲍狄埃作词','狄盖特谱曲']],
    ["internationale-reception-in-china-and-source-exhibit","用翻译、会议和演唱资料展示《国际歌》在中国的传播","《国际歌》后来经翻译、出版和演唱在中国传播。1923年中共三大闭幕时代表集体唱《国际歌》。课堂展览可用有时间地点的译本、会议史料和演唱记录辨认传播与使用，注明年代和版本。",'dossier','作品传播资料',['译本题记','出版日期','1923 会议记录'],['译文年代','出版节点','会议使用'],[[0],[1],[2]],'只以题记和会议材料核验使用范围。'],
    ["history-horizontal-connections-from-synchronized-evidence","把不同地区同一时段的事件放在一张可核对的联系表中","建立横向联系时先限定共同时间范围，把不同地区或主题并列。发生时间相近只提示问题。若主张直接传播或影响，须寻找航线、通信、译本、人员或商品记录等证据，再检查方向与时间。",'oneFactor','跨地同期比较',['地区','时期','生产方式'],[['甲地','乙地'],['同期','异期'],['同一类型','不同类型']],[1,1,0]],
    ["historical-classic-reading-manifesto-context-terms-and-impact","从出版背景、术语和读者记录研读《共产党宣言》","读这类历史经典应核对作者、年代、原文或译本。结合工业化和19世纪工人运动理解术语及论证，再用译本、评论与实践材料核验不同地点的接受和影响。",'issuePress','经典译本传播','版本内容',1]
  ],{modernLedger,branches,archive,parallel,dossier,table,phase,stageBox,oneFactor,clayTablet,franchise,concertina,lineTime,manor,cartoKeys,precolumbian,issuePress,westward,routeCompare,causal,charterVote,textile,records,panelsDates});


  const andes=()=>['在南美方向图中切换人物，再按记录往前或回退。三角形仅标山地，箭头表示行动关联地区，不表示具体行军线路或现代边境。',[C('人物',['玻利瓦尔','圣马丁'],1),R('记录位置',1,3,2,'项')],([k,n])=>{
    const marks=k?[[147,119],[87,131],[67,81]]:[[125,57],[158,52],[194,57]],events=k?['南部起点','跨安第斯入智利','参与秘鲁独立']:['北部活动','北部独立行动','联系北部地区'];
    const shape=path('M47 56L82 32L155 34L212 70L190 96L175 108L109 163L79 148L72 107L56 84Z','#bed4a0',forest,1.5);
    return [board(wash)+shape+repeat(6,j=>peak(80+6*j,78+14*j,.24,earth))+
      (k?repeat(2,j=>routeShape(...marks[j],...marks[j+1],j<n-1?coral:slate,j<n-1?4:2)):oval(139,53,44,15,'none',coral,3))+
      repeat(3,j=>tap(1,j+1,pin(...marks[j],n-1===j?rose:forest)))+tag(274,39,k?'圣马丁':'玻利瓦尔',140,ocean,paper)+
      tag(275,87,events[n-1],149,ivory)+words(269,132,k?'西侧山脉标记':'只标活动区域',157)+track(1,n-1,2),
      '第 '+n+' 项 · '+events[n-1]+'。'+(k?'跨山地与参与秘鲁独立分别标记。':'三个点仅用于识别相对方位，不细分实际先后。')];
  }];
  const gridPower=()=>['查看一份模拟城镇的电力档案，依次补入电站、线路及住户记录，核对售出一盏灯是否等于家庭已有照明服务。仅讨论历史系统。',[C('电站',['资料缺失','有运行记录'],1),C('线路',['资料缺失','有接线记录']),C('用户',['资料缺失','有用电记录'])],v=>{
    const all=v.every(Boolean),x=[55,180,304];
    return [head('电灯的推广 · 三层材料')+line(51,93,306,93,v[1]?teal:slate,3,'7 4')+
      tap(0,1-v[0],rect(24,64,64,63,v[0]?peach:fog,4,clay)+dot(56,95,20,ivory,earth)+repeat(6,i=>place(56,95,line(0,0,0,15,clay,3),1,60*i)))+
      tap(1,1-v[1],path('M159 129L180 56L202 129M157 75H202M153 93H207','none',v[1]?ocean:slate,4))+
      tap(2,1-v[2],house(303,127,2,v[2]?clay:slate)+dot(303,91,12,all?gold:ivory,ochre))+
      repeat(3,i=>tap(i,1-v[i],tag(x[i],162,['电站','线路','用户'][i]+(v[i]?' ✓':' ○'),100,v[i]?mint:paper))),
      '已核 '+sum(v)+' 份。'+(all?'三类资料可相互印证，普及程度还需住户总数。':'还缺'+['电站','线路','用户'].filter((_,i)=>!v[i]).join('、')+'资料。')+'图标亮起只表示证据齐备。'];
  }];
  const assemblyDesk=()=>['比较三道工序连续生产和逐件从头做完的用时。调节装配工位的时间和件数，观察可互换零件减少等待的条件。无故障、固定工时的课堂模型。',[R('工位二用时',1,6,3,'格'),R('件数',1,5,3,'件'),C('组织',['流水','逐件'])],([n,m,h])=>{
    const t=[2,n,2],period=h?n+4:Math.max(...t),total=n+4+(m-1)*period;
    return [head('装配节拍 · 共 '+total+' 格')+repeat(3,i=>{
      const y=53+i*35;
      return words(36,y+16,'工位 '+(i+1),57)+repeat(m,j=>rect(76+(j*period+[0,2,2+n][i])*5.4,y,t[i]*5.4-1,22,[ocean,orange,teal,plum,ochre][j],2));
    })+track(0,n-1,5,27,177,141)+track(1,m-1,4,191,177,141),
      '首件 '+(4+n)+' 格，之后每 '+period+' 格完成一件。共 '+total+' 格，较逐件完成少 '+(m*(n+4)-total)+' 格。颜色区分不同工件。'];
  }];
  const sectorShare=()=>['把一个行业的 100 格产出分到甲、乙与其他企业。合并两家企业后核对份额，检查“合并”和“控制市场”需要怎样的不同证据。份额为虚构示例。',[R('甲',1,50,24,'%'),R('乙',1,50,18,'%'),C('主体',['分列','合并'])],([a,b,h])=>[
    head('同一产品 · 同一时期 · 同一地区')+repeat(100,i=>rect(24+i%20*16,49+18*Math.floor(i/20),14,16,i<a?teal:i<a+b?h?teal:orange:fog,2))+
      words(180,155,h?'合并 '+(a+b)+'%':'甲 '+a+'% · 乙 '+b+'%',299)+track(0,a-1,49,29,180,142)+track(1,b-1,49,191,180,142),
      (h?'新主体占 '+(a+b)+'%。':'甲和乙分别占 '+a+'%、'+b+'%。')+'其余 '+(100-a-b)+'%。实际市场控制力还需查经营资料。']];
  const albumArt=()=>['切换两张原创花卉小稿，挪动观察框并查看配色。只训练如何比较构图与画面特征，示图不是馆藏作品，不能据此给原作定年。',[C('示例',['甲图','乙图']),R('观察框',1,3,2,'区'),C('颜色',['画面','提取色块'])],([k,n,h])=>{
    const c=k?['#826944','#946944','#dfac42','#639774']:['#a6582c','#c98436','#e8c335','#5f7852'];
    const bloom=(x,y,i)=>line(x,y,178,124,c[3],3)+place(x,y,repeat(12,j=>place(0,0,oval(0,-14,5,10,c[(i%2)+1]),1,j*30))+dot(0,0,10,c[0]));
    return [board(k?'#f8e8b8':'#f7e4c6')+rect(0,143,360,57,k?'#a7c3bf':'#efd695',0)+
      (h?repeat(4,i=>rect(32+i*77,47,65,90,c[i],6)):bloom(127,62+k*13,0)+bloom(173+k*30,40,1)+bloom(209,96-k*21,2)+bloom(164,88,3)+path('M143 110H211Q233 164 177 166Q119 163 143 110Z',ivory,clay,2))+
      rect(24+104*(n-1),12,104,152,'none',7,rose,2)+track(1,n-1,2),
      (k?'乙图':'甲图')+'第 '+n+' 区。'+(h?'当前可比较示意色块。':'画面提供构图、位置线索。')+'核实具体馆藏还需编号、年代和尺寸。'];
  }];
  const calendar1917=()=>['对齐两种历法中指向同一天的日期，拖动上下同步刻度。仅限 1917 年此处日期前后七天，不能将差数作为所有年代的通用换算。',[R('相对时点',-7,7,0,'日'),C('读法',['俄历','公历'])],([n,k])=>{
    const old=25+n,newDay=7+n,md=[old<32?'10 月 '+old+' 日':'11 月 1 日',newDay?'11 月 '+newDay+' 日':'10 月 31 日'];
    return [head('1917 年 · 同日对照')+repeat(2,i=>tag(72,74+i*55,i?'公历':'俄历',96,i===k?ocean:paper,i===k?paper:ink)+
      line(129,74+55*i,333,74+55*i,slate,2)+repeat(15,j=>dot(129+j*14.5,74+i*55,j===7+n?6:2,j===7+n?rose:teal))+
      words(229,60+i*55,md[i],184,i===k?earth:ink))+
      line(129+(n+7)*14.5,79,129+(n+7)*14.5,123,rose,1,'4 4')+track(0,n+7,14),
      (k?'公历 ':'俄历 ')+md[k]+' 对应 '+(k?'俄历 ':'公历 ')+md[1-k]+'。'+(n?'回到 0 查看十月革命记录。':'两个日期指向同一历史时点。')];
  }];
  const chainEconomy=()=>['考察三地分工的示例生产链。调整中间环节的到货能力，再切换库存缓冲。计算当期完成量和短缺量。示意不代表具体公司的数据。',[R('当期到货',0,12,7,'份'),R('上期库存',0,8,2,'份'),C('库存',['不调用','可调用'],1)],([n,a,k])=>{
    const stock=a*k,m=Math.min(10,n+stock),use=Math.max(0,m-n);
    return [head('跨国分工 · 本期需要 10 份')+repeat(3,i=>{
      const x=63+i*117;
      return tag(x,63,['甲地供货','乙地备料','丙地交付'][i],108,wash)+repeat([n,stock,m][i],j=>rect(x-37+j%4*20,84+20*(j>>2),16,16,[teal,orange,blue][i],2))+
        (i<2?arrow(x+43,107,x+70,107,slate,2):'');
    })+track(0,n,12,27,177,141)+track(1,a,8,192,177,141),
      '到货 '+n+'，原有库存 '+a+'，调用 '+use+'。本期完成 '+m+'，差 '+(10-m)+' 份。上游变化可以传到下游。'];
  }];
  register([
    ["latin-american-colonial-hierarchy-and-independence-conditions","用统治结构和跨大西洋时局解释拉丁美洲独立运动的兴起","西班牙等国的殖民统治形成政治和经济上的不平等。本地出生的欧洲后裔、原住民、被奴役者等群体处境与目标各有差异。北美和法国革命提供思想参照，19世纪初西班牙政局危机使一些殖民地的独立行动加快。",'causal','拉丁美洲独立','殖民统治不平等','跨洋局势变化','独立运动','各地发动过程需另查。'],
    ["bolivar-and-san-martin-northern-and-southern-campaigns","用地点与次序区分玻利瓦尔和圣马丁的独立行动","玻利瓦尔在南美北部推动独立，圣马丁从南部经安第斯山到达智利，并参与秘鲁独立进程。两条线索都与反对西班牙殖民统治有关，在研究中可按时间、地点和行动者并列。",'andes'],
    ["latin-american-independence-and-political-economic-continuities","比较拉丁美洲独立后的主权变化和延续的社会经济结构","19世纪初拉丁美洲各地区取得独立的日期和路径不同。殖民政府退出带来主权和国家建制变化，土地集中、等级和对外经济依赖等问题在一些地区延续。部分新国家还经历了合并与分立。",'stageBox','拉美独立前后',['殖民时期','殖民统治','旧有结构'],['独立以后','取得主权','延续情况待核'],['政治地位','社会经济']],
    ["indian-rebellion-1857-grievances-and-regional-participation","用多方材料解释1857年印度民族大起义为何扩大","英国东印度公司扩张控制，引起部分地区的土地治理、税负和传统权利争议。1857年印度士兵反抗后，部分城市和地方势力相继行动。章西女王拉克希米·芭伊是代表人物之一，应区分各地参与动机与作用。",'parallel','1857 年印度','土地税负','传统权利',['不同地区负担','原有权益争议'],'解释起义扩大需并读多方处境'],
    ["india-government-transfer-1858-and-colonial-continuity","区分1858年英国接管印度与印度民族独立","英国镇压起义，1858年通过立法并由英国王室接管东印度公司在印度的治理。治理的直接主体改变，殖民统治仍延续；英国王室接管与20世纪印度独立是不同历史节点。",'phase','1858 年接管',['此前','1858 年','接管后'],['东印度公司治理','英王室接管','殖民统治延续']],
    ["peter-one-state-led-reform-and-serfdom-continuity","比较彼得一世的改革项目和仍延续的农奴制","17世纪末至18世纪初，彼得一世引进部分西欧技术和制度经验，改革军队、行政并发展工场与海上联系。相关措施强化国家动员能力，但农奴制和沙皇统治仍延续。",'table','彼得一世时期',['变化','延续'],['制度','查证'],[['行政等改革','改革文件'],['农奴制','乡村材料']],1,0,'新技术和旧关系可以并存。'],
    ["crimean-war-fiscal-military-pressure-and-russian-reform","从战争、运输和制度材料解释俄国1861年改革的背景","19世纪中叶，俄国在克里米亚战争中失利，暴露交通供应、军工和国家组织的不足。农奴制下的劳动和流动限制也影响生产。改革缘起可用战争与国内社会材料共同解释。",'parallel','1861 年改革背景','战事记录','交通资料',['克里米亚战争失利','运输供应不足'],'需联系社会制度进一步分析'],
    ["russian-emancipation-effects-and-reform-limits","按劳动市场与乡村负担评价俄国农奴制改革的后果","改革为一部分农民进入劳动力市场创造条件，推动俄国资本主义发展。土地配置和赎买义务使许多农民仍面临负担，沙皇制度延续。不同指标会显示变化不同步。",'parallel','农奴制改革影响','劳动市场','乡村生活',['部分农民外出就业','仍须承担负担'],'变化与局限并存',1],
    ["us-sectional-slavery-and-western-expansion-dispute","用人口、生产与政治文件解释美国内战前的奴隶制争端","美国北部工业增长，南部部分地区依靠奴隶劳动和种植园出口。西部扩张引发新领地是否允许奴隶制的争论。地区差别与权利冲突应由人口、经济和政治文本交叉核查。",'table','美国内战前',['北部','南部部分地区'],['生产','材料'],[['工业增长','企业资料'],['种植园','奴隶劳动记录']],1,1,'地区概括不能替代具体档案。'],
    ["homestead-act-1862-land-claims-and-competing-interests","从《宅地法》条文辨认申请资格、取得土地的条件及影响","1862年通过的《宅地法》给符合条件的申请者在联邦划定范围内申请土地的途径，但通常须满足居住和耕作等条件。向西部的扩张也涉及原住民土地权益受损。",'phase','宅地法条件',['登记申请','居住耕作','取得土地'],['先查资格','履行相关条件','查地契等记录']],
    ["meiji-restoration-overthrow-and-new-government","区分倒幕、天皇政府形成及明治改革的开始","外来压力和幕府内部矛盾推动政治冲突。1867—1868年前后，幕府统治结束，拥护天皇的新政府建立。其后推动各方面改革，政权更替与政策具体实施是不同阶段。",'phase','日本政局变化',['内外压力','倒幕','新政府','改革'],['幕府面临危机','政治权力改变','天皇政府形成','明治时期措施']],
    ["meiji-prefectures-and-land-tax-reform","从废藩置县与地税资料辨认明治国家建设的不同措施","1871年明治政府废藩置县，加强中央对地方的控制。其后的地税改革涉及确认土地权属、评定地价及以货币纳税。行政设置的变化和财政来源的变化可分别检验。",'table','明治政策',['废藩置县','地税改革'],['涉及','要查'],[['地方行政','区划文书'],['税收规则','税制条文']],1,0,'两者分别解决不同问题。'],
    ["meiji-study-mission-education-and-industrial-policy","用考察、办学与企业记录理解明治时期的工业和教育建设","明治政府推动教育发展与产业建设，派岩仓使节团等考察欧美，兴办示范企业，聘用技术人员并推动学习。一国采用国外经验时可能按本地条件调整，应核查各项实施的材料。",'dossier','工业和教育',['出访资料','学校记录','企业档案'],['海外考察','办学情况','工业建设'],[[0],[1],[2]],'考察后是否引入还需另查。'],
    ["meiji-constitution-and-limits-on-political-participation","依据1889年宪法和选举资料认识明治政体的变化与限制","1889年日本颁布《大日本帝国宪法》，帝国议会在1890年召开。天皇拥有广泛权力；当时众议院选举权受性别和纳税等条件限制。不能从议会或宪法存在直接推知普遍选举。",'lineTime','议会与权利',[1889,1890],['宪法颁布','帝国议会']],
    ["faraday-induction-and-electrical-engineering-sequence","把电磁感应发现与发电设备的后续应用放在分段时间轴上","法拉第于1831年用实验研究电磁感应。相关原理后来被用于改进发电机，19世纪后期电力技术逐步扩展。实验成功、机器制成及社会应用各有不同的证据与时间。",'phase','电磁感应的应用',['1831 年','随后','19 世纪后期'],['法拉第研究','发电机改进','电力技术扩展']],
    ["electric-lighting-networks-and-edison-pearl-street","由灯具、电站和线路辨认电照明推广所需的系统","爱迪生及其团队改进实用电灯并建设供电系统。纽约珍珠街电站1882年开始向附近地区供电。用户接入取决于发电、线路、计量、费用等条件，各地与各人群采用速度不同。",'gridPower'],
    ["moving-assembly-line-and-standardized-mass-production","用工位、可互换零件和产出研究流水线生产","20世纪初，福特等企业在汽车制造中将标准零件、工序分解与移动装配结合。可批量生产，也调整工人的任务、节奏和工作体验。产量和劳动条件需分别核对。",'assemblyDesk'],
    ["second-industrial-revolution-and-market-concentration","用行业份额和企业文件辨认企业集中与垄断的形成","第二次工业革命中，一些行业投资和生产规模扩大，企业有时通过合并或协议集中经营。在石油等行业，部分组织获得很强市场控制力。判断集中需按时间、产品与地区核对份额和经营资料。",'sectorShare'],
    ["mass-education-supply-and-attendance-gaps","用设校法令、经费和到校记录认识大众教育的扩展","为满足社会需要，19世纪部分工业化国家逐步扩大初等教育，建立更多学校并调整入学义务。地方经费、家庭条件和劳动安排影响就学，设校数字只能说明部分变化。",'dossier','大众教育',['设校法规','经费账册','到校记录'],['制度要求','资金投入','实际到校'],[[0],[1],[2]],'法律义务不等于入学比例。'],
    ["industrial-city-housing-sanitation-and-public-health","用住房、供水和公共卫生档案辨认城市治理的变化","城市增长快时，部分地区住房拥挤、垃圾和污水处理不足。供水、排水和公共卫生治理随后在多地发展，建设和改善程度依地点、年代与群体不同。",'parallel','城市卫生史','住房档案','公共设施',['部分住房拥挤','供水与处理记录'],'城市生活要结合公共服务考察'],
    ["industrial-pollution-evidence-and-unequal-exposure","用排放、居住和观测线索研究工业污染及其分布","燃煤工厂与家庭取暖都可能增加城市烟尘，工业排放也可影响河流。不同地点的影响受风向、水流、工厂分布与居住位置等条件影响，不能凭黑烟照片直接推算每人的暴露。",'dossier','城市烟尘',['工业记录','住宅资料','观测记录'],['工厂分布','居民取暖','污染分布'],[[0],[1],[2]],'分布重合不等于唯一原因。'],
    ["balzac-human-comedy-social-world-and-literary-evidence","用《人间喜剧》的情节与版本资料理解巴尔扎克怎样描写社会","巴尔扎克的《人间喜剧》由多部相互关联的作品构成，描写19世纪法国社会里的财富、身份及人际关系。小说可帮助理解时代观念和生活经验，不能直接把人物当作真实人口名册。",'archive','巴尔扎克小说','文本','财富与身份描写','版本资料','出版线索','全国收入统计'],
    ["beethoven-ninth-symphony-choral-finale-and-reception","用谱本和首演资料理解贝多芬第九交响曲的音乐与传播","贝多芬的第九交响曲于1824年在维也纳首演，终乐章运用独唱与合唱，并采用席勒《欢乐颂》的部分文字。用谱本、节目单和评论可分别研究音乐构思、演出与传播。",'dossier','首演资料',['版本题录','演出档案','同期报道'],['作品版本','首演日期','维也纳地点'],[[0],[1],[1,2]],'1824 年首演需按当时资料核对。'],
    ["van-gogh-sunflowers-series-and-image-context","从版本与作者记录理解梵高《向日葵》的视觉表达","梵高在法国阿尔勒于1888—1889年创作多幅以瓶中向日葵为题材的作品。可比较色彩、构图和对象变化，并核对作品目录、书信和馆藏记录。相同标题可能对应不同画作。",'albumArt'],
    ["verdun-1916-attrition-and-frontline-evidence","从凡尔登战役的持续时间、阵地与损失读出一战消耗战特征","1916年凡尔登战役发生在西线，法德双方承担巨大伤亡。较长的战斗时间和有限的战线变化可与高伤亡并存。阅读伤亡资料需看统计是死亡、总伤亡还是其他口径。",'parallel','1916 年凡尔登','阵地材料','伤亡记载',['阵地变化有限','双方损失巨大'],'对读长期消耗特征',1],
    ["wwi-global-theaters-and-changing-belligerents","用多张战场与参战图解释战争如何超出欧洲","战争涉及欧洲多条战线，也波及亚洲、非洲和海上。1917年美国参战，俄国随后退出战争。不同国家、殖民地居民与劳工有不同形式的参与。",'dossier','战争范围',['欧洲记录','东亚材料','非洲记录'],['欧洲时点','东亚史实','超出欧洲'],[[0],[1],[0,1,2]],'跨地区覆盖需要核准当地资料。'],
    ["russian-february-revolution-and-dual-power","用战争、生活危机与政治材料区分二月革命前后的俄国政权","第一次世界大战加剧俄国物资和社会危机。1917年二月革命推翻沙皇统治，随后成立临时政府，工人和士兵代表苏维埃等仍有影响。两类机构及其依据要按实际行动分开。",'phase','俄国政权变化',['大战背景','二月革命','其后'],['社会危机加深','沙皇统治结束','临时政府出现']],
    ["october-revolution-dual-calendar-and-new-government","用俄历与公历对照梳理十月革命及政权更替","1917年俄历10月25日即公历11月7日，彼得格勒革命行动进入关键阶段，临时政府被推翻。随后成立人民委员会，列宁担任主席。史料标题使用不同历法时，应先换算再比较。",'calendar1917'],
    ["soviet-peace-and-land-decrees-versus-implementation","区分十月革命后的和平土地文件与后续条约或地方措施","革命后通过和平、土地等方面的文件，回应结束战争和土地变革的诉求。俄国在1918年签署布列斯特和约，退出大战。土地重分配的施行要核对地方记录，不能将法令日期用于所有地方。",'table','十月革命后',['和平问题','土地问题'],['主张','后续核验'],[['结束战争','和约记录'],['土地变革','地方措施']],0,0,'法令与后续落实记录分开。'],
    ["versailles-terms-and-shandong-sovereignty-dispute","用和约条文分析对德限制与山东问题的不同性质","对德和约涉及领土、军备与赔款义务等。巴黎和会安排把德国在山东的相关权益交给日本，引起中国反对。可读条款与中国国内政治反应，区分国与国之间的敲定和各方接受。",'clause','对德和约',['领土安排','赔款','山东问题'],['地域变动','经济义务','在山东权益'],['地图档案','支付记录','外交交涉'],2],
    ["washington-conference-nine-power-treaty-and-asian-pacific-order","区分华盛顿会议的海军安排、对华议题及其局限","1921—1922年华盛顿会议讨论海军军备和亚太关系。《九国公约》有对华政策条款，中日另行缔结有关山东的条约。公开原则与既有特权、具体条约的执行仍需分别核对。",'dossier','华盛顿会议',['海军文件','九国公约','中日条约'],['海军安排','对华原则','山东事项'],[[0],[1],[2]],'不同议题须分别索引。'],
    ["soviet-agricultural-collectivization-and-rural-costs","用参加记录、征购和农户档案辨认农业集体化的影响","苏联在推进工业化时加快农业集体化，把大量农户纳入集体农庄等组织。许多地方伴随强制、征购和农村困难，一些地区遭遇严重饥荒。应从各地生产、粮食与人口记录分析过程及影响。",'dossier','苏联农业',['参加名册','征购档案','农户记录'],['集体化范围','征购数量','家庭影响'],[[0],[1],[2]],'名册不能单独说明生活变化。'],
    ["soviet-central-planning-and-institutional-tradeoffs","用计划分配和反馈材料综合评价苏联建设模式","苏联形成高度集中的计划体制。集中资源有利于某些重大项目迅速推进，也可能使部分行业和消费需求难以及时获得回应。可比较计划指令、地方反馈、产出和供应材料。",'benchmark','计划与反馈','份',1],
    ["interwar-national-movements-comparison-india-egypt-mexico","用诉求、行动者、手段和结果比较战间期亚非拉民族民主运动","印度、埃及和墨西哥的战间期行动都能用来研究民族权益和社会改革，但所处政治地位不同。印度的群众不合作、埃及争取独立以及墨西哥加强经济主权是不同路径，可以用同一表的各项证据比较。",'concertina','战间期运动',['主题','行动','比较范围'],[['印度','民族权益','不合作','当地处境'],['埃及','民族权益','争取独立','当地处境'],['墨西哥','经济主权','产业征收','当地处境']]],
    ["depression-financial-shocks-and-real-economy","区分1929年股市暴跌、银行危机和实体经济萧条","1929年美国经济衰退，股市暴跌；随后银行倒闭、贷款收缩，企业产量下降，失业增加。这些现象互有联系，也有不同起始时间。股价的一天变化不足以概括多年萧条。",'phase','经济危机资料',['1929 年','信贷变化','实体经济'],['股市暴跌','银行危机','产量下降失业增加']],
    ["new-deal-bank-holiday-and-deposit-insurance","从银行休业、检查与保险区分新政金融措施","罗斯福政府于1933年应对银行危机，实行暂时停业、检查后准许部分银行恢复营业；相关立法建立联邦存款保险等制度。应分清短期处置、长期保障及覆盖条件。",'phase','新政金融措施',['停业','检查','恢复营业'],['临时应对','核验条件','部分银行获准']],
    ["new-deal-public-works-relief-and-social-security","按对象和时间区分公共工程、紧急救济与社会保障","新政中政府以公共工程等方式提供就业，开展救济。1935年《社会保障法》对养老和失业等作了制度安排，初期覆盖有限。应分别查工程岗位、救济对象与保障资格。",'concertina','新政措施',['对象或目标','依据','再查'],[['公共工程','就业','项目文书','岗位记录'],['紧急救济','生活困难','救济安排','发放资料'],['社会保障','适用群体','立法条款','参保记录']]],
    ["munich-agreement-appeasement-and-czechoslovakia","用慕尼黑协定辨认领土让步、签约者和绥靖政策的后果","1938年德国、意大利、英国和法国在慕尼黑达成协定，要求捷克斯洛伐克让出苏台德地区。受直接影响的一方未参与这项签约。可以对照协定和后来德国扩张检验绥靖政策的结果。",'table','1938 年慕尼黑',['谈判签约','被迫让地'],['对象','性质'],[['德意英法','四方协定'],['捷克斯洛伐克','权益受损']],1,0,'签约者与承担后果者不同。'],
    ["poland-1939-and-european-war-outbreak","用宣战和入侵记录定位二战在欧洲全面爆发","1939年9月1日德国入侵波兰，英法于9月3日对德宣战。可把它作为欧洲大战全面爆发的节点，并列中国已在进行的抗日战争，避免将不同战场的起点混为一谈。",'panelsDates','1939 年欧洲',['1939/09/01','1939/09/03'],['德国入侵波兰','英法对德宣战'],1],
    ["wwii-1941-expansion-soviet-and-pacific-fronts","把1941年苏德战争爆发与太平洋战争扩大放入平行时间轴","1941年6月德国进攻苏联，苏德战争爆发；同年12月日本袭击珍珠港，美国对日宣战，太平洋战争迅速扩大。两节点都扩大了二战规模，但涉及不同地区。",'panelsDates','1941 年战事扩大',['1941/06','1941/12'],['苏德战争','太平洋战事扩大'],0],
    ["holocaust-and-corroborating-persecution-evidence","用不同来源材料理解纳粹大屠杀与民众受到的伤害","纳粹及其协作者系统性迫害和杀害欧洲犹太人，约六百万犹太人遇害。罗姆人、残障者等群体也遭纳粹迫害。应使用档案、遗址、证言和可靠研究交叉核查，注明不同统计所指的群体。",'parallel','大屠杀史料','幸存者证言','档案研究',['个人遭遇与记忆','制度与范围背景'],'以档案与亲历材料互证',1],
    ["postwar-japanese-growth-and-multiple-conditions","用分期材料解释日本战后恢复与高速增长","日本战后经历占领和改革，随后工业生产增长，1950年代中后期进入较快增长阶段。技术引进、投资、教育、市场及外部条件都发挥作用，不能从单项外来因素推定全部增长。",'stageBox','日本战后发展',['战后初期','占领和改革','恢复状况'],['后来','工业增长','连续产出'],['时代背景','查核资料']],
    ["postwar-welfare-social-insurance-and-evidence-of-coverage","用英国等案例认识战后社会保障制度的扩展","二战后，一些资本主义国家扩大社会保障。英国的战时报告提出动议，战后逐步实施国民保险等制度。各国的经费、资格、给付与服务方式不同，应按具体制度核对覆盖情况。",'dossier','社会保障史',['政策文件','参保资料','生活档案'],['适用资格','覆盖情况','生活变化'],[[0],[1],[2]],'英国等案例需核对具体时段。'],
    ["postwar-socialism-expansion-and-different-national-contexts","用时间、国别与政策材料认识社会主义从一国到多国","二战后，东欧等地建立社会主义政权，新中国成立并探索适合本国的建设道路。社会主义由一国实践走向多国实践，各国处于不同的经济、社会与国际环境，政策轨迹也不同。",'lineTime','战后节点',[1949,1950,1991],['新中国成立','中苏签约','苏联解体']],
    ["khrushchev-reform-and-soviet-planning-adjustment","用农业、企业和政治材料分析赫鲁晓夫改革的方向与限度","赫鲁晓夫时期，苏联在农业、工业管理等方面推动改革，并批评个人崇拜。改革冲击原有做法，但没有根本改变高度集中的计划体制。成绩与问题要按地区、行业和阶段考查。",'table','赫鲁晓夫时期',['农业','工业管理'],['资料','核验'],[['农业文件','农户记录'],['管理政策','企业档案']],0,0,'具体改革目标与效果分列。'],
    ["brezhnev-soviet-economic-reform-growth-and-stagnation","区分勃列日涅夫时期的行业调整、资源投入和后期停滞","勃列日涅夫时期曾调整企业管理和激励方式，工业尤其重工业和国防投入显著。经济增速后来放缓，部分消费和效率问题突出。应并读增长指标、支出结构与家庭生活材料。",'phase','勃列日涅夫时期',['企业调整','资源投入','后期状况'],['激励方式','重工业等领域','发展趋于停滞']],
    ["new-states-development-choices-and-economic-sovereignty","用不同国家案例比较独立后的治理与发展难题","战后许多亚非拉国家争取或巩固主权，同时探索经济发展。国家能够自行决定政策仍不保证产业和社会服务同步改善。可对照贸易、收入、教育和资源管理的历史材料。",'parallel','独立后发展','主权文件','社会服务',['政策决定权','教育等实际变化'],'主权与发展指标分别评价'],
    ["un-charter-1945-creation-and-postwar-purposes","把《联合国宪章》的签署、生效与联合国成立排在时间轴上","1945年各国代表在旧金山签署《联合国宪章》，同年10月24日宪章生效。联合国宗旨包括维护国际和平与安全、促进国际合作。行动须使用具体机关和文书说明。",'panelsDates','1945 年宪章',['1945/06/26','1945/10/24','1945/10/24'],['签署','生效','联合国成立'],2],
    ["un-general-assembly-security-council-and-peacekeeping-mandates","从决议署名辨认联大与安理会的不同职能","联合国大会由所有会员国参加，可以在权限范围内讨论和提出建议。安全理事会负有维护国际和平与安全的主要责任。研究维和应分开授权、任务内容、参与方和实际效果。",'table','联合国机构',['联合国大会','安全理事会'],['职能线索','查证'],[['讨论建议','联大文件'],['和平安全','安理会文件']],1,0,'查机关署名、编号和会议档案。'],
    ["global-value-chains-trade-interdependence-and-exposure","用跨国生产链解释经济全球化的联系与风险","经济全球化使生产、贸易和投资跨越国界，形成相互依赖。在跨国生产链中，零件、加工、物流与销售可能由不同地区完成。收益、就业和供应中断风险在各方之间并不均等。",'chainEconomy'],
    ["post-cold-war-multipolarity-and-different-types-of-influence","用多类指标解释冷战后世界多极化趋势","苏联解体后美苏两极对峙结束。国际影响力在不同领域可能由多个国家和区域组织发挥，世界多极化在曲折中发展。人口、经济、外交和参与国际组织是各不相同的线索。",'dossier','国际格局',['经济指标','外交活动','合作记录'],['经济变化','外交参与','综合趋势'],[[0],[1],[0,1,2]],'政策意图不能等同于已经实现。'],
    ["peace-development-and-shared-future-multilateral-evidence","用国际文件与项目区分和平发展理念和实际合作","在全球联系增强的背景下，和平、发展、合作、共赢是重要诉求。中国倡导构建人类命运共同体，共同应对全球性议题。历史探究可分别使用政策阐述、国际组织文件与实施记录。",'stageBox','和平发展合作',['倡议','提出理念','发言材料'],['项目','实际进程','项目记录'],['内容','资料']],
    ["cultural-diversity-global-exchange-and-local-choices","用作品流通和社区材料理解文化交流与文化多样性","全球交流使不同语言、艺术和生活习俗更容易传播。当地人可能选择、改编或保存不同文化表达。文化交流增加不等于各地成为同一种文化，实际变化需用多地材料核验。",'parallel','文化流通','作品记录','社区材料',['跨地传播','当地使用与改造'],'传播与多样性并存'],
    ["current-events-source-chain-and-historical-background","从原始材料追溯时事的时间、地点与历史背景","给时事作历史溯源时，先确认原始来源、日期、地点与各方说法。分开事件时间和报道时间，再找相关的历史节点和可证联系，标明资料不能回答的部分。",'records','旧照新用',['报道时间','原片时间','核验事项'],'报道当年','五年前','原始出处和地点'],
    ["write-short-historical-argument-with-source-and-limits","用问题、证据和解释写一段可查证的历史小论证","写历史说明时，应提出有明确时空的问题，优先选择可查证来源。说明每条证据为何支持某项结论，同时交代其他解释与现有材料的范围。",'review','论证链条',['问题有明确时空','引文有可核对来源','说明支持范围和限制']],
    ["chinese-socialist-modernization-in-comparative-world-history","用中国建设实践理解世界社会主义道路的多样性","中国在社会主义建设中形成自己的制度与发展道路。改革开放以来，逐步探索社会主义市场经济等制度安排，推进社会主义现代化。这一实践使世界社会主义建设的道路与发展经验更为多样。",'oneFactor','发展道路比较',['国家','时段','指标'],[['国家甲','国家乙'],['同期','另一时期'],['同口径','另一个项目']],[1,0,1]],
    ["un-2006-counter-terrorism-strategy-and-multilateral-governance","从联大文件理解国际反恐合作的治理层次","联合国大会2006年通过全球反恐战略。它体现多边合作、能力建设和保护权利等共同议题。应分开国际决议、各参与方措施和已有评估，避免以国籍、族群或宗教对个人贴标签。",'dossier','2006 年联大文件',['决议原文','各国文件','落实资料'],['共同框架','国家政策','实际行动'],[[0],[1],[2]],'共同文件不足以证明一切行动已经完成。'],
    ["tolstoy-war-and-peace-setting-publication-and-social-evidence","区分《战争与和平》的故事年代、写作时代和史料用途","列夫·托尔斯泰的《战争与和平》在十九世纪六十年代创作和问世，描写的主要事件在十九世纪初，包括1812年前后的俄国社会。小说人物的生活可以启发对家庭、身份和阶层的提问；实际制度与生活范围要再查同期史料。",'stageBox','战争与和平',['书中时代','19 世纪初','1812 年前后'],['作品问世','19 世纪 60 年代','创作背景'],['时代','材料层次'],0],
    ["cuban-revolution-1959-government-change-and-later-direction","把古巴政权更替、发展道路与后续国际危机分开","1959年初，巴蒂斯塔政权瓦解，卡斯特罗等领导的革命取得胜利，并形成新政权。革命后的政策及走向社会主义发生在随后的历史进程中。1962年古巴导弹危机属于后来的国际冲突，应与革命胜利分别定位。",'lineTime','古巴时序',[1959,1962],['革命胜利','国际危机']],
    ["league-of-nations-and-un-collective-security-comparison","对照国联与联合国如何议事并组织国际合作","国际联盟和联合国在两次世界大战后的不同时期开启。可以对照《国际联盟盟约》和《联合国宪章》中的机构、表决与安全职责，再核查一次行动如何获准和落实。目标相近时也要研究历史成员范围和决策程序。",'table','战后组织',['国际联盟','联合国'],['成立背景','依据'],[['一战后','国际联盟盟约'],['二战后','联合国宪章']],1,1,'另查决策程序与实际执行。'],
    ["indian-ocean-2004-tsunami-and-regional-warning-cooperation","用印度洋海啸后的区域合作理解国际社会治理","2004年印度洋海啸造成严重跨境灾害。此后，联合国教科文组织政府间海洋学委员会推动建立印度洋海啸预警与减灾合作。监测、区域通报、国家发布以及居民收到和理解信息是不同环节，可分别查看建立过程与实际覆盖情况。",'panelsDates','印度洋区域合作',['2005/03','2011/10','2013/03'],['临时服务','区域系统启动','正式交接'],1]
  ],{causal,andes,stageBox,parallel,phase,table,dossier,lineTime,gridPower,assemblyDesk,sectorShare,archive,albumArt,calendar1917,clause,benchmark,concertina,panelsDates,chainEconomy,records,review,oneFactor});


  const rates=(q)=>['把三类指标各自的基期设为 100，比较降幅与剩余指数。份额和范围均按题示例，不把价格、工资和消耗量折作相同实物。',[C('展示',['跌幅','剩余指数'],q),C('指标',['棉花消耗','棉布价格','局部工资'])],([h,k])=>{
    const values=[50,59,10],labels=['棉花消耗','棉布价格','局部工资'];
    return [head('同为指数 · 各自基准 100')+repeat(3,j=>{
      const d=h?100-values[j]:values[j],y=62+j*47;
      return tap(1,j,tag(58,y,labels[j],100,j===k?ocean:paper,j===k?paper:ink)+bar(117,y-10,155,d,100,h?teal:orange,fog,20)+words(311,y+5,j===0?'约 '+d:d,63));
    }),
      labels[k]+(k===0?'约':'')+(h?'剩余 '+(100-values[k])+' 个指数点。':'下降 '+values[k]+'%。')+'对应不同原量和统计范围，仅比较相对变化。'];
  }];
  const countGrid=(name,whole,part,unit,one,two,q)=>['在'+name+'中选择总数和计入的部分。移动计数线查看其余项，注意分母和对象是否仍与题目同范围。每个格子都代表一个计数单位。',[R(one,0,whole,part,unit),C('突出',[one,two],q)],([a,h])=>{
    const width=whole>60?19:13,row=Math.ceil(whole/width),w=312/width,z=104/row;
    return [head(name+' · '+whole+unit)+repeat(whole,j=>rect(24+w*(j%width),43+z*Math.floor(j/width),w-3,z-3,(h?j>=a:j<a)?h?orange:teal:fog,3))+track(0,a,whole),
      '总数 '+whole+unit+'。'+one+' '+a+unit+'，'+two+' '+(whole-a)+unit+'。选中部分占 '+fmt((h?whole-a:a)*100/whole)+'%。'];
  }];
  const webBase=()=>['对齐教材中的 2013 年历史数据。开关只决定分母是否有资料，再用条形图核对 6.18 亿占全球网民的比例。图示不表示今天的数量。',[C('分母',['全球网民','中国总人口']),C('显示',['原始数','百分比'])],([i,k])=>{
    const v=fmt(618/2730*100,1);
    return [head('2013 年 · 不同分母')+tag(82,67,'中国网民',128,mint)+tag(262,67,'6.18 亿',141,paper)+tag(82,110,i?'中国总人口':'全球网民',128,peach)+tag(262,110,i?'资料未列':'约 27.3 亿',141,paper)+
      bar(27,144,306,i?0:618,2730,teal,fog,15)+words(180,184,i?'无此分母':k?'约 '+v+'%':'6.18 ÷ 27.3',270),
      '当前'+(k?'求占比':'查原量')+'。'+(i?'分母没有提供，不能计算。':'分母为全球网民，约 '+v+'%。')];
  }];
  const layeredEdge=(name,a,b,placeTag,start)=>['打开同地的两个边界图层，再移动演示点。蓝色实线与褐色虚线所属时期不同，点位接触边线时只记边界。矩形为虚构比较区，非实际地图。',[C('图层',[a,b,'叠加'],2),R('东西位置',1,9,start,'格')],([i,n])=>{
    const x=22+n*31,relation=(m,v)=>n===m||n===v?'界上':n>m&&n<v?'界内':'界外';
    return [head(name)+frame(22,46,310,100,10,5,'#dbd6c6')+
      (i===1?'':rect(53,52,124,88,'none',2,blue,3)+tag(111,67,a,102,sky))+
      (i===0?'':path('M115 74H301V143H115Z','none',earth,3).replace('stroke-linejoin','stroke-dasharray="6 4" stroke-linejoin')+tag(236,129,b,110,peach))+
      tap(1,start,pin(x,99,rose))+track(1,n-1,8,53,177,248),
      placeTag+'第 '+n+' 格。'+(i===1?'':a+'为'+relation(1,5)+'。')+(i===0?'':b+'为'+relation(3,9)+'。')+'图层未表示两期间每一年。'];
  }];
  const mapLegend=(q)=>['数一数地图上的点和方块。单击图例只看一种符号，再核对两处的统计差。面积未给，点大小不编码人数。图为模拟记录。',[C('区域',['谷地','高地']),C('符号',q?['城市','驿站','叠加']:['城市点','区域标注'])],([k,t])=>{
    const vals=q?[[4,7],[5,1]]:[[6,0],[2,0]];
    const art=repeat(2,i=>{
      return tap(0,i,rect(17+i*169,52,156,105,i===k?ivory:fog,6,i===k?teal:slate,1.5)+
        repeat(2,j=>repeat(vals[i][j],r=>{
          const x=37+169*i+32*(r%4),y=(j?114:70)+20*Math.floor(r/4);
          return t===j||t===2?j||!q?dot(x,y,6,j?clay:ink):rect(x-6,y-6,12,12,ocean,1):'';
        }))+words(95+i*169,179,i?'高地':'谷地',128));
    });
    return [head(q?'方块城市 · 圆点驿站':'等大城市点 · 不表人口')+art,
      (k?'高地':'谷地')+'城市 '+vals[k][0]+' 处。'+(q?'驿站 '+vals[k][1]+' 处。':'只数所选城市点。')+(t===2?'当前叠加两类。':t===1?'暂隐城市。':'当前只显示城市。')+'两地城市标点相差 '+abs(vals[0][0]-vals[1][0])+' 处。'];
  }];
  const timeOverlap=(name,labels,A,B,q)=>['沿年尺平移第二条估计范围，观察橙色交集出现和消失。点状记录是已给年份，宽条表示仍未定年的区间。移动后的数据只是练习。',[R('第二项平移',-80,100,0,'年',5),C('观察',['重叠范围','相对先后'],q)],([m,k])=>{
    const lo=Math.min(A[0],B[0]-80),hi=Math.max(A[1],B[1]+100),X=v=>24+312*(v-lo)/(hi-lo),b=[B[0]+m,B[1]+m],
      first=Math.max(A[0],b[0]),end=Math.min(A[1],b[1]),over=first<=end;
    return [head(name+(m?' · 变式':' · 原始'))+
      (over?rect(X(first)-1,47,Math.max(3,X(end)-X(first)+2),105,peach,2):'')+repeat(2,i=>{
        const r=i?b:A,y=76+i*64;
        return words(180,y-13,labels[i]+' '+(r[0]===r[1]?r[0]:r.join('–'))+' 年',300)+line(X(r[0]),y,X(r[1]),y,i?teal:blue,8)+dot(X(r[0]),y,5,earth)+dot(X(r[1]),y,5,earth);
      })+track(0,m+80,180),
      '第二项 '+b[0]+(b[0]!==b[1]?'–'+b[1]:'')+' 年。'+(over?k?'范围重合，不能判定实际先后。':'交集 '+(first===end?first:first+'–'+end)+' 年，并不保证同时发生。':(A[1]<b[0]?labels[0]:labels[1])+'较早，两区间分离。')];
  }];
  const oneVillage=()=>['选择判决前后，再核对现有文件是否记载了个案。金额按给定庄园契约模拟，不能把条件条款当成交款事实。',[C('时点',['判决前','判决后']),C('凭证',['仅契约','另附模拟交款簿'])],([k,h])=>{
    const n=k?12:6;
    return [head('庄园契据 · 收费条件')+repeat(12,i=>dot(59+(i%6)*46,71+Math.floor(i/6)*40,16,i<n?gold:fog,i<n?ochre:slate)+
      (i<n?dot(59+i%6*46,71+Math.floor(i/6)*40,8,'none',earth,1):''))+tag(180,166,h?'假设账册 · 另列实付':'只有契约条文',265,h?mint:peach),
      '按'+(k?'判决后':'判决前')+'条款应交 '+n+' 便士。'+(h?'假如另有同一案件的交款簿，可追查实付金额。':'目前不能声称个案已交费。')];
  }];
  const stageBand=(name,keys,A,B,q)=>['锁定同一序号，比较两组示例记录。再切换为完整时期，看数值变化是局部现象还是连续趋势。两个阶段分别按原栏位读数。',[R('序号',1,A.length,1,'项'),C('显示',['对应点','全期'],q)],([n,h])=>{
    const y=v=>146-86*v/Math.max(...A,...B);
    return [head(name)+repeat(2,i=>repeat(A.length,j=>{
      const x=81+94*j+27*i,v=(i?B:A)[j];
      return fade(h||j===n-1?1:.32,tap(0,j+1,rect(x-11,y(v),22,146-y(v),i?orange:teal,2)+words(x,y(v)-8,v,31)));
    }))+repeat(3,j=>tap(0,j+1,tag(63+117*j,178,keys[j],109,n===j+1?mint:paper))),
      keys[n-1]+' · 绿 '+A[n-1]+'，橙 '+B[n-1]+'，相差 '+abs(A[n-1]-B[n-1])+'。'+(h?'三项的和从 '+sum(A)+' 到 '+sum(B)+'。':'可再展开完整记录。')];
  }];
  const marketLink=()=>['沿驼色商路移动商旅符号，展开政权范围。研究连接数和图上跨越的范围数，检查商路是否就是国界。绿色区域均属教学示意。',[R('进度',0,12,7,'格'),C('范围',['隐藏','展开'],1)],([n,h])=>{
    const x=33+24.5*n;
    return [head('商路与政权 · 模拟同年图')+repeat(3,i=>h?rect(19+i*108,52,103,91,mint,4,forest,2)+words(71+108*i,76,label(i)+'地',70):'')+
      line(33,118,327,118,earth,4)+repeat(4,i=>dot(33+98*i,118,5,ochre))+person(x,118,clay,.83)+track(0,n,12,33,173,294),
      '行至第 '+n+' 格。'+(h?'图示已进入 '+(1+Number(n>=4)+Number(n>=9))+' 个区域。跨过边界不意味着共属一国。':'暂未显示绿色范围，无法按图确认政权数。')];
  }];
  register([
    ["compare-akkadian-administrative-formats-and-measures-across-cities","从公文格式与度量衡辨认阿卡德跨城治理的证据","多个城市采用相同的书写或度量标准，有助于跨地区传送命令、核对物资。中央规定了标准和各地实际采用标准需要分别证明。",'oneFactor','阿卡德跨城核算',['城市','公文格式','度量标准'],[['甲城','乙城'],['同式','异式'],['统一','不同']],[1,0,1]],
    ["identify-the-referent-of-a-translated-historical-name-before-merging-records","用译名表核对历史专名所指的人、组织或文件","相同词语可能出现在机构名和文献名中。先对照中外文全称，核对所指对象，再把条目用于查资料。1942年的《联合国家宣言》记录反法西斯合作。1945年《联合国宪章》生效，联合国正式成立。名称相近不能把两者合并。",'lineTime','宣言与组织',[1942,1945],['联合国家宣言','联合国成立']],
    ["distinguish-modern-base-map-boundaries-from-historical-road-overlays","从印加道路图中分清现代底图和历史路线","同一张历史地图可以叠加不同年代的信息。读道路时应先查图例，再看制图说明。今天的国界可以定位古道遗址，不能直接充当古代政权边界、关卡或旅行手续的证据。",'cartoKeys','印加道路示意',['地点','现代界线','历史道路'],['地点须对照称名','现代底图不能代替旧界','路线需核图例年代'],2],
    ["distinguish-contemporaneity-from-a-documented-link-between-regions","从同时期的跨地区事件中检验能否建立历史联系","时间重合可作为比较的起点。若要证明两个地区确有联系，还需给出方向、媒介和时间相容的传播证据。材料只支持局部传递时，结论也限定在相应环节。",'parallel','两地航海记录','甲地','乙地',['仪器改良','开始远航'],'能确认时期相近，联系仍待查'],
    ["separate-environmental-publication-public-debate-and-recorded-policy-response","区分环境著作出版、公众讨论和政策落实三类历史证据","书刊资料能说明何时提出了什么问题，新闻和来信可反映特定公众的回应，法规、机构档案和执行记录则说明制度行动。要论证实际环境变化，还需独立观测并考虑其他因素。",'issuePress','环境著作','出版记录',1],
    ["distinguish-seasonal-calendar-correction-from-sexagesimal-time-notation","区分闰月调整季节与六十进位记录时间的用途","按月相记月份和按太阳周期安排季节可能逐渐产生差距。闰月调整历月与季节的关系，六十进位则描述数量如何分组和进位。两河流域按月相计月并用闰月调节季节差异。古埃及民用历以一年365天计，比较时应区分年长、月序和数量进位。",'table','两种古历',['两河流域','古埃及'],['安排','调整或补足'],[['按月相计月','有时置闰月'],['十二月各三十天','另加五天']],1,0,'六十进位是另一种计数规则。'],
    ["distinguish-a-manor-court-fee-rule-from-a-recorded-judgment","区分庄园法庭文书所列收费条件与实际判决","契据列出的金额说明规则会随办案阶段改变。确认某个佃户交了多少，需要同一案件的裁断、收款记录或对应账册。",'oneVillage'],
    ["keep-baselines-and-populations-separate-when-reading-industry-crisis-percentages","按各自基期和范围比较经济危机中的三组降幅","下降百分比以各项原水平为基准。原料用量、商品价格和局部工资即使同向变化，也不能直接换算成可排序的绝对数量。",'rates',0],
    ["trace-peter-technical-learning-from-visits-to-local-practice","从出访、聘请和办学记录追踪彼得一世时期的技术学习","出访记录能说明谁接触了外部经验，聘请记录能说明谁承担传授工作，学校和工场档案更适合核查技术是否持续用于本地。",'routeCompare','彼得一世时期',['西欧','俄国'],[['使节团西行',0,'赴西欧考察'],['专家东行',1,'技师等赴俄']],0,0],
    ["separate-industrial-population-counts-from-malthus-causal-claims","分清工业化人口统计与《人口原理》中的解释","人口数量可用于描写指定时段的变化。较强的因果判断还需要同期生产、工资、生活资料或就业等记录，并要解释其他因素。",'table','工业化人口',['人口统计','人口原理'],['资料','研究目标'],[['分年总数','人口变化'],['马尔萨斯论述','作者解释']],1,1,'论述和数字不能混记。'],
    ["distinguish-private-sanitation-and-public-service-in-industrial-cities","用1890年前后的材料区分私人卫生设施和公共服务","街景能展示拍摄范围所见。某些富裕家庭拥有一件设施，不能说明同城其他家庭具有同样条件，也不能代替公共服务使用数据。",'archive','城市生活','私人记录','某户设施','街景照片','局部所见','全城普及'],
    ["limit-global-trade-inferences-from-a-single-household-account","用一户购物记录说明全球化的联系和证据范围","同一家庭的购物记录可呈现某个生活案例里商品来源和可选择替代品。估计一地进口构成或不同群体消费，还需相应时期的多类可比记录。",'countGrid','节日礼物',39,25,'件','中国产','其他产地',1],
    ["keep-world-internet-user-shares-separate-from-country-penetration","为2013年网民历史图表标明不同的分母","占全球网民的比例以全球网民为分母。该国上网普及率则以该国相应人口为分母。跨国比较普及率时，还需让年份与人群定义一致。",'webBase'],
    ["read-coastal-marks-without-filling-the-inland-on-greek-map","沿岸标记和内陆范围","图例与原始数据决定可读的范围，不能拿印刷线宽推导历史面积。",'coastArc'],
    ["separate-athenian-eligibility-payment-and-attendance-records","出席津贴和实际参会","记录只有一次到会数和资格范围。没有总人口或津贴前后对照，不能推断参与率的制度因果。",'countGrid','参会与津贴',95,80,'人','已领款','余下签到者',0],
    ["separate-map-date-extent-and-change-when-reading-empire-legend","地图界线的年份与变化","同地跨期的语言材料有助于研究真实使用情况。地图可提供时间和空间背景。",'layeredEdge','城市所属','600 年','750 年','城市',7],
    ["distinguish-sculptures-pose-from-an-athletic-rulebook","雕塑表现与竞赛规则证据","雕塑照片支持姿态观察，规则文献用来确认竞赛怎样规定获胜。",'archive','石雕资料','姿态','身体前倾','手臂','前后位置','竞赛规则'],
    ["compare-greek-drama-source-material-and-civic-occasion","戏剧题材和公开演出场合","题材与公开演出场合是两个维度，合看剧本和节目记录能逐项说明。",'table','戏剧展示',['剧作提要','演出簿'],['信息种类','所查内容'],[['情节','商人归来'],['演出地点','城市广场']],1,0,'演出地点不是故事中地点。'],
    ["separate-roman-founding-symbol-from-dated-settlement-evidence","建城传说与遗址年代","制作证据可核艺术品本身的时代，所表现的故事并不能给它断代。",'archive','建城传说','故事','兄弟建城','考古层','前 700 年房屋','人物确证'],
    ["distinguish-arrival-from-appointed-envoy-in-roman-contact-records","到访记载与使者身份","姓名、日期和授权内容相符时，身份判断有了更直接的证据。",'records','港口簿',['对象','活动','职务'],'外地来客','带织物入城','未记'],
    ["read-roman-festival-days-without-inventing-public-expense","节庆天数与公共开支证据","相同口径的支出和总收入可用于计算费用占比，再判断不同年份的负担。",'pair','节庆天数',20,25,'天','delta','早期','后来'],
    ["nine-upper-separate-a-citizenship-claim-from-a-jury-finding-in-one-city-case","分别标注西蒙的身份主张、陪审认定和个案效力","两件材料可串起该织工的经历，不能把个案对全城或他城类推。",'phase','西蒙案',['当事人','陪审认定','适用范围'],['主张自由身份','支持其主张','限于此案']],
    ["nine-upper-read-a-medieval-town-dot-as-a-location-before-using-population-evidence","从主要城市点位图读分布，不用等大圆点排人口","回答必须分别使用地图点位和同表中的具体人口。",'mapLegend',0],
    ["nine-upper-compare-who-holds-teaching-decisions-in-bologna-and-paris","用相同管理问题对比博洛尼亚学生团体与巴黎教师团体","甲、乙都直接指向管理主体；讲义可另用于课程比较。",'table','大学管理',['博洛尼亚','巴黎'],['共同问题','管理群体'],[['学校管理','学生社团'],['学校管理','教师团体']],1,1,'同一维度才可对读。'],
    ["nine-upper-distinguish-henry-s-invitation-terms-from-actual-movement","从亨利三世邀请信区分许诺条件与师生实际到达","条件来自邀请信，到达证据来自入住簿。",'archive','大学邀请','邀请信','居留许诺','发出记录','曾经邀请','实际到达'],
    ["nine-upper-mark-later-historians-names-separately-from-eastern-roman-self-description","区分当时的罗马自称与后世使用的拜占庭名称","按资料各自年代和作者来源保留措辞，才能区分自称与史学命名。",'stageBox','同一政权称名',['当时','罗马人','自我认同'],['后来','拜占庭','研究称呼'],['称呼','使用语境'],0],
    ["nine-upper-choose-between-two-works-by-procopius-using-what-each-could-witness","对照普罗柯比两部著作，按问题选择材料并保留局限","两段的题目与信息由来不同，需要对相应证据逐条检查。",'table','普罗柯比',['公共叙事','秘史'],['侧重','优先查询'],[['事件顺序','时间安排'],['宫廷批评','作者立场']],0,1,'都需核对取舍。'],
    ["nine-upper-track-cross-regional-overlap-without-ordering-two-approximate-events","在跨区域历史年表上区分约略同世纪与可证的先后","一个世纪区间不能代替确切的事件日期。",'timeOverlap','同世纪记录',['甲地','乙地'],[801,900],[845,845],1],
    ["nine-upper-check-whether-a-students-foreign-learning-proposal-was-taken-up","先定位惠日等人的建议，再寻找实际采用的后续证据","建议与人员行动分开取证；没有后续实施的部分仍待查。",'archive','归国学生','日本书纪','所载建议','身份材料','提出者','实际采纳'],
    ["nine-upper-identify-what-a-latin-book-image-can-date-about-a-transmitted-work","用译本书影区别一种译文的存在与作品写成日期","刊印是这件译本的版本事件，原作和首次翻译不能据此定年。",'records','译本目录',['译本语言','刊行时间','原作日期'],'希腊文','1510 年','另查'],
    ["nine-upper-keep-merchant-route-certainty-distinct-from-political-border-categories","沿图例区分跨地区商路和同一时期的政治疆界","同一图可说明交通关联和政治空间不同，实际商品要另有记录。",'marketLink'],
    ["nine-upper-align-americas-region-label-dates-before-claiming-a-shared-snapshot","先按图例检查文明分布标签的年代再作同时性判断","蓝、绿可以先做同期比较；红区的长时段标签需要补证。",'filter','地图同年筛选',['城址点','港口标','定居底纹'],'标为 950 年',[0,1],'与港口直接对应',[1],0],
    ["pep9-early-civilization-preserve-approximate-time-in-two-era-notations","在早期文明时间线上保留约数和区分两类纪年","约8200年和公元前约4800年采用不同参考点；准确录入要保留各自的时间口径。",'table','约数录入',['甲','乙'],['纪年参考','原始值'],[['距今','约 6500 年'],['公元前','约 2500 年']],1,0,'两种参考点不能直接相减。'],
    ["pep9-early-civilization-keep-two-usefully-concurrent-regional-timelines","并列多个文明的时间线时，不用先后直接证明传播","两个时间范围重叠不等于有交流；来源、地点和往来文书可增加独立证据。",'table','两地印章',['甲地','乙地'],['最先所见','联系证据'],[['约前 900 年','待查'],['约前 700 年','待查']],0,0,'先后不能直接证明传播。'],
    ["pep9-early-civilization-link-a-fossil-claim-to-a-studied-bone","区分化石发现日期、标本年代与骨骼支持的结论","头骨展照不能取代有针对性的下肢或骨盆证据，发现日期也不是步态证据。",'records','骨骼化石',['发现日期','标本年代','首次展出'],'1998 年','距今约 40 万年','2015 年'],
    ["pep9-early-civilization-read-covered-regions-and-species-in-farming-map","区分早期农业图的区域底色、物种图标和未展示信息","相同底色只代表同类区域；大麦是否检出应核对图的选材和实际遗存记录。",'cropGlyph'],
    ["pep9-early-civilization-compare-dated-organic-intervals-with-overlap","用重叠与分离的有机遗存日期范围判断先后","第一范围结束后第二才开始，样品顺序明确。建筑活动仍需样品与地层或建筑事件的关联。",'timeOverlap','有机遗存断代',['木片','谷粒'],[620,680],[650,700],0],
    ["pep9-early-civilization-distinguish-a-royal-image-from-city-wide-accounts","辨认统治者图像反映的秩序和城市实际缴纳证据","一个图像与一处账目有不同作用；账簿必须按所记录的地区和项目理解。",'sourceLens','壁画位置','人物高下','实际上缴次数','画中呈现秩序',2],
    ["pep9-early-civilization-read-labelled-city-sites-without-inferring-network-volume","用图例核对古城位置并限制关于城市密度和往来的推论","图中地点选择规则不同，直接数点不足以代表古代城际联络；同口径地点与运输记录可相互印证。",'mapLegend',1],
    ["pep9-early-civilization-separate-law-code-and-transaction-frequency","分别使用法典条文和经济记录研究规范与实际发生频率","条文、账簿和执行记录各能回答不同问题；词条数量和整月活动量没有固定等式。",'archive','粮仓管理','法典','归还规定','交接簿','本月次数','历年全部'],
    ["pep9-early-civilization-test-an-ancient-calendar-adjustment-against-seasonal-observations","用连续观察核查古代历表的调整是否对准季节","连续记录支持在这套历表和时间范围内观察偏差变小，不能推出跨文明或全球通用。",'stageBand','偏差天数 · 绿调整前 橙调整后',['第一年','第二年','第三年'],[6,8,10],[2,3,4],1],
    ["pep9-early-civilization-read-two-egyptian-map-boundaries-as-date-layers","用古埃及地图两个疆界图层判断地区何时被画入","图中重叠的范围支持两时点判断，但无法据此证明两时点之间所有年份都不变。",'layeredEdge','绿洲定位','早期','晚期','绿洲',2],
    ["pep9-early-civilization-separate-pyramid-construction-date-from-later-ruler-title","给古埃及展签分别标明陵墓修建年代和称号的时代","后一时期的王碑可讨论该期称号。核早期自称需要同时段且身份来源明确的文本。",'table','陵墓与称号',['墓室','碑文'],['年代','核查'],[['约前 2400 年','修建'],['约前 1400 年','后出称号']],1,0,'后文不能直接代替早期称号。'],
    ["pep9-early-civilization-support-port-and-learning-center-claims-with-different-records","分开核对古代城市的贸易与知识中心功能","不同世纪的活动可以分别叙述。要支持同一时期两种功能并存，必须能匹配时代。",'table','古城功能',['货物记录','学者名册'],['所列','用途'],[['跨地成交','商业功能'],['外地讲学','知识交流']],0,1,'两项功能分别取证。'],
    ["pep9-early-civilization-compare-mixed-artistic-features-and-route-evidence","分别取证艺术风格融合和传播路线","相似和优先时间不能独立确定路线；中间节点材料及人员往来的记录可以检验所提路径。",'parallel','浮雕艺术传统','题材','装饰',['本地故事','邻区卷叶边饰'],'可讨论两种传统并用，路线待查',1]
  ],{oneFactor,lineTime,cartoKeys,parallel,coastArc,cropGlyph,issuePress,table,oneVillage,rates,routeCompare,archive,countGrid,webBase,layeredEdge,records,pair,phase,mapLegend,stageBox,timeOverlap,marketLink,filter,sourceLens,stageBand});


  const economyIndex=(q)=>['用第一期为基准，拖动后两期指数。切换两个不同的参照，看“比低谷增长”和“已高于最初水平”是否等价。指数只取课堂示例。',[R('第二期',10,100,q?65:64,'点'),R('第三期',10,150,q?100:80,'点'),C('读数',['第二比第一','第三比第二','第三比第一'],q?2:0)],([n,m,k])=>{
    const data=[100,n,m],i=k===1?1:0,j=k===0?1:2,d=data[j]-data[i];
    return [head(q?'工业恢复 · 战前 = 100':'工业产出 · 1929 年 = 100')+line(27,84,333,84,clay,2,'5 4')+
      repeat(3,t=>{
        const v=data[t],on=t===i||t===j;
        return rect(50+102*t,144-v*.6,54,v*.6,on?t===i?blue:teal:fog,4)+words(77+102*t,135-v*.6,v,62)+words(77+102*t,161,(q?['战前','低谷','后来']:['1929 年','1933 年','后期假设'])[t],90);
      })+track(0,n-10,90,24,182,140)+track(1,m-10,140,194,182,140),
      data[i]+' → '+data[j]+'。'+(d===0?'回到所选参照水平。':(d>0?'升幅':'降幅')+'为 '+abs(d)+' ÷ '+data[i]+' ≈ '+fmt(abs(d)*100/data[i])+'%。')+'分母始终取所选起点。'];
  }];
  const jointCounts=()=>['两组估计可能含同一批人。用方格说明重复计入的影响，拖动重叠格数。仅演示去重逻辑，不能用假设数字估算真实历史损失。',[R('重叠',0,6,3,'格'),C('资料',['范围未核','假定范围已核'])],([n,k])=>{
    const X=i=>30+21*i;
    return [head('统计范围 · 抽象格数')+repeat(8,i=>rect(X(i),60,18,26,blue,2))+repeat(6,i=>rect(X(i+8-n),105,18,26,orange,2))+
      repeat(n,j=>line(X(j+8-n)+9,85,X(j+8-n)+9,106,forest,3))+words(180,152,k?'示意重叠 '+n+' 格':'重叠程度尚未确定',280)+track(0,n,6),
      '假设重复 '+n+' 格，'+(k?'8 + 6 − '+n+' = '+(14-n)+' 格。':'口径未核，只能讨论可能重叠，不能据此合计。')];
  }];
  const nestedBody=()=>['在关系图中点选整体或一个机构。切换“组织隶属”和“成员构成”，比较全体会员国参加大会与联合国只设大会两种说法。示意省略其他机构。',[C('对象',['联合国','联合国大会','安全理事会'],1),C('依据',['组织关系','成员构成'])],([k,h])=>{
    return [board()+rect(18,14,324,135,ivory,9,k===0?clay:slate,2)+tap(0,0,tag(180,38,'联合国',180,k===0?ocean:mint,k===0?paper:ink))+
      repeat(2,i=>tap(0,i+1,rect(33+i*151,65,141,72,k===i+1?sand:fog,7)+words(103+i*151,92,i?'安全理事会':'联合国大会',125)+
        words(103+i*151,121,h?i?'部分会员国':'全体会员国':'主要机构之一',122,earth,13)))+
      choose(['组织关系','成员构成'],h,1),
      ['联合国是整体。','大会是其中一个机构。','安理会是另一主要机构。'][k]+(h?'参加大会的是全体会员国，安理会组成不同。':'示意图只画出两个机构。')];
  }];
  const emblemClues=()=>['把教材描述中的两组符号拆开观察，逐项核对范围和象征意义。左图只用经纬圆表示地图视角，右图只取枝叶，不重制徽记。',[C('重点',['地图视角','橄榄枝']),C('资料',['图形','补文字说明'])],([k,h])=>[
    split('地图视角','枝叶线索')+fade(k ? .48 : 1,dot(91,96,49,sky,ocean,2)+repeat(3,j=>dot(91,96,14+j*12,'none',blue,1))+
      repeat(10,j=>line(91,96,91+47*cos(36*j),96+47*sin(36*j),blue,1))+pin(91,96,coral))+
      fade(k?1:.48,place(275,93,line(-35,43,25,-42,forest,3)+repeat(8,j=>place(-31+6.5*j,34-9*j,oval(j%2?-9:10,-3,13,5,j%2?forest:leaf),1,j%2?27:-7))))+
      repeat(2,i=>tap(0,i,tag(91+178*i,173,h?i?'象征和平':'世界范围':i?'枝叶':'极地中心',138,k===i?ocean:paper,k===i?paper:ink))),
      (k?'橄榄枝 · ':'世界地图 · ')+(h?k?'用来象征和平。':'以北极为中心，表达世界范围。':'先核对观察到的特征，再查说明。')]];
  const netStudy=()=>['用抽象符号观察保障网的比喻。改变网覆盖的范围，再把标记从左移到右。位置和格数仅解释比喻中的覆盖与局限，不是实际制度门槛。',[R('覆盖格',1,10,7,'格'),R('位置',1,10,5,'格')],([n,m])=>{
    const x=33+(m-1)*32;
    return [head('漫画比喻 · 示意覆盖')+repeat(n,j=>path('M'+(17+32*j)+' 100q16 18 32 0M'+(17+32*j)+' 113q16 18 32 0','none',teal,2)+line(17+32*j,100,17+32*j,113,forest,2))+
      arrow(x,48,x,m<=n?70:107,slate,2)+dot(x,m<=n?91:136,12,m<=n?teal:clay)+track(1,m-1,9,33,178,288),
      '当前网覆盖 '+n+' 格，第 '+m+' 格'+(m<=n?'落在示意网内，突出托底作用。':'在网外，提示制度可能存在覆盖限制。')];
  }];
  const transferArrow=()=>['读档案所记援助方向。调整箭头，再切换资料层，核对提供方、接受方和证据限度。示意不代表地图或金额比例。',[C('箭头',['左往右','右往左'],1),C('材料',['端点','对照角色'])],([n,k])=>[
    head('战后经济联系 · 援助流向')+repeat(2,i=>slip(14+213*i,54,118,89,i===n)+words(73+213*i,90,i?'东欧各国':'苏联',104)+words(73+213*i,119,k?i?'受援方':'援助方':i===n?'起点':'终点',99,earth))+
      arrow(n?223:135,101,n?135:223,101,n?clay:teal,4)+choose(['左往右','右往左'],n,0),
      (k?'对照角色，':'读所选方向，')+(n?'与材料的援助方向相反。':'箭头由苏联指向东欧各国。')+'没有数量依据时不比较规模。']];
  const historicalBands=()=>['滑动选年，辨认哪些时段对应已知的在位区间。换到活动带，核对一段资料是全部位于期间、部分交叠还是完全在外。数字为教学时间尺。',[R('选年',1660,1750,1700,'年'),C('资料',['选定年份','前后十年'])],([v,k])=>{
    const start=1682,end=1725,L=v-10*k,H=v+10*k,x=i=>30+300*(i-1650)/110;
    return [head('彼得一世在位时间对读')+line(31,81,330,81,fog,4)+line(x(start),81,x(end),81,teal,9)+words(x(start),64,start,74)+words(x(end),64,end,74)+
      (k?line(x(L),122,x(H),122,clay,7):'')+pin(x(v),122)+words(180,154,k?L+'–'+H:v+' 年',258)+track(0,v-1660,90),
      v+' 年'+(k?'前后各十年':'')+'与 1682–1725 年相比，'+(L>end||H<start?'完全在外。':L>=start&&H<=end?'完全在内。':'部分交叠。')+'时段吻合本身不能证明个人作用。'];
  }];
  register([
    ["build-parallel-nineteenth-century-timelines-before-claiming-a-shared-cause","把同一世纪的不同地区事件分轨，再查有没有共同原因","第1页单元导读分别引出拉丁美洲、印度的反殖民历程，以及俄国、美国、日本的制度变化。",'oneFactor','同世纪分轨',['地区','时间','主题'],[['甲地','乙地'],['十九世纪','另一世纪'],['同一问题','不同问题']],[1,0,1]],
    ["separate-latin-american-commemorative-names-from-map-and-date-evidence","查清纪念性国名、地图位置和历史日期各由哪条史料证明","第3页有拉丁美洲独立运动形势图，人物栏另说明玻利维亚的名称与玻利瓦尔的纪念关系。",'dossier','玻利维亚名称',['人物栏','地图','年表'],['纪念关系','地理位置','事件年份'],[[0],[1],[2]],'地名所指与命名缘由分别核实。'],
    ["distinguish-uprising-centres-and-regions-with-the-map-legend","按图例区分历史起义中心、地区与国界","第4页印度民族大起义图分别标出起义中心、起义地区和国界，文字另述地区和参与群体。",'cartoKeys','起义中心',['中心标记','地区范围','国界示例'],['只指图中地点','不能由点推面积','边界另查图例'],0],
    ["compare-a-ruler-reign-with-period-bands-on-a-territorial-map","用疆域图的分期图例核对某位统治者的在位范围","第7页彼得一世人物栏给在位起止，疆域图按多个疆域扩张时期设色并标注改设首都。",'historicalBands'],
    ["attach-the-denominator-to-a-prewar-plantation-labour-share","给内战前种植园劳动力比例保留分母与时段","第10页相关史事称当时美国南方被奴役者中约六成在种植园劳动，正文另论南北经济结构。",'records','题文中的六成',['时段','分母','其中一类'],'美国内战前','南方被奴役者','种植园劳动者',1],
    ["use-a-historical-auction-advertisement-to-test-practice-not-public-opinion","用历史拍卖广告核对制度实践，另查社会意见","第11页配有拍卖被奴役者的广告，与同时存在的废奴主张及林肯事迹材料并列。",'archive','历史拍卖广告','广告文字','制度实践','反对材料','部分社会意见','全社会赞成'],
    ["separate-industrial-technical-dates-from-social-indicators-in-a-unit-overview","把工业革命的发明时间和社会变化指标分栏编年","第17页导读并列电气时代、工业国家社会结构、基础设施和大众教育等变化。",'dossier','工业化变化',['发明记录','设校文件','入学统计'],['设备年份','制度安排','到校趋势'],[[0],[1],[2]],'技术史和教育变化分开追踪。'],
    ["distinguish-an-inventors-patent-count-from-household-technology-adoption","给发明专利与家庭使用规模分别选历史证据","第19页人物扫描介绍爱迪生专利，正文另写电灯广泛使用以及汽车逐渐走进中等收入家庭。",'archive','发明与家庭','专利统计','数量记录','住户调查','家庭使用','推广唯一原因'],
    ["pinpoint-a-historical-observers-place-time-and-a-competing-urban-outcome","给工业城市观察资料标明地点、时段和所见的生活条件","第25页并列城镇卫生调查、街景图注和历史作者对工业成就与恶劣环境的评述。",'oneFactor','工业城镇观察',['时间','地点','条件'],[['1840 年代','后来'],['商业中心','全城样本'],['卫生情况','其他项目']],[0,1,1]],
    ["record-city-infrastructure-improvements-by-component-and-completion-stage","把照明、路面和排水的改造分别标阶段","第26页知识拓展依次说明街面、煤气照明、电灯、排水以及公共交通的先后改进。",'dossier','城市改造',['道路资料','照明记录','排水档案'],['路面工程','供灯时间','排水改造'],[[0],[1],[2]],'不同城市和不同工程分别编年。'],
    ["distinguish-musical-dedication-changes-from-listener-reception-records","区分音乐作品题署调整与同时代听众反应","第31页人物扫描叙述《英雄交响曲》形成过程中曾调整题署，旁边还配美术作品介绍。",'dossier','作品题署',['早期题署','修订版本','同期评论'],['原有署记','题署变化','听众反应'],[[0],[0,1],[2]],'制作时间与评论时间须分别登记。'],
    ["verify-public-debate-after-a-scientific-book-with-dated-responses","用出版后的同期评论核对科学著作曾引起什么讨论","第32页课后活动要求查阅资料研究《物种起源》出版后引起的讨论，并分别介绍文学、音乐和美术作品。",'issuePress','科学著作讨论','著作版本',0],
    ["separate-economic-criticism-from-political-warning-in-two-treaty-commentaries","比较两位当事人的条约评论，分清经济负担与政治预警","同页并列经济学家凯恩斯与条约缔结者劳合·乔治的评论，提供不同角度观察。",'table','和约评论',['凯恩斯','劳合·乔治'],['重点','判断方向'],[['赔款','经济负担'],['不公感受','报复风险']],0,0,'意见须保留发言人。'],
    ["match-soviet-industrial-claims-to-plans-dates-and-statistical-indicators","把工业化布局和两个计划的完成情况按阶段与指标分别记载","同页列工业化设想、建设启动、两个五年计划，以及总产值和企业数等不同指标。",'lineTime','工业计划节点',[1925,1926,1928,1937],['提出设想','启动建设','计划起点','两轮结束'],3],
    ["separate-industrial-project-evidence-from-household-agricultural-outcome-records","区分水电站建设图和农业制度结果各能证明什么","本页并置一五时期的工业项目图、施行农业集体化及其对农村的影响。",'table','工业与农业',['水电站照片','农户资料'],['题材','证据'],[['工程建设','所摄现场'],['集体农庄','参加情况']],1,1,'工业建设照片不代表农业成效。'],
    ["read-a-novel-publication-note-for-social-ideals-without-treating-fiction-as-a-survey","用作品出版与人物叙事辨认时代关注，并为社会事实另找证据","拓展栏通过作品发表和人物塑造引导学生关注不同时期的社会题材。",'archive','小说与题材','作品日期','发表时间','人物叙事','主题表达','真实生活全貌'],
    ["separate-a-global-downturn-period-from-claims-about-when-local-conditions-changed","把危机起点与各地影响和社会措施的实施日期分栏","单元导读给出世界性经济危机的开始时间，并提到不同国家的应对。",'lineTime','危机与地方资料',[1929,1930,1932],['危机发生','甲地工时','乙地援助']],
    ["separate-the-availability-of-consumer-goods-from-household-access-during-a-boom","区分繁荣时期新商品上市、进入部分家庭和家庭普及","本页将消费品进入家庭的现象和社会矛盾、文学批评并置。",'archive','家电资料','广告','商品上市','入户记录','社区使用','全国普及'],
    ["keep-the-population-and-measure-attached-to-depression-declines","核对经济大危机降幅的对象、指标、期间与分母","危机页同时给出美国和更大范围的工业、贸易与失业资料，其口径不同。",'economyIndex',0],
    ["match-a-new-deal-program-to-its-stated-mechanism-and-target-group","按行动和对象区分以工代赈、直接救济及社会保障资料","本页表格把各项目的调控方法与对象列为不同栏，也给出公共建设例子。",'branches','新政资料',['以工代赈','直接救济','社会保障'],[['工程工资',1],['援助物品',2],['社会保险',3]]],
    ["evaluate-a-three-r-caption-by-its-specified-effect-and-historical-evidence","用不同史料给救济、复兴和制度改革的主张分别作证","课后活动把救济、复兴和改革作为理解新政的三种目标，并给出当时的公共言辞。",'dossier','新政措施',['发放资料','产业统计','协商制度'],['救济','生产复兴','制度改革'],[[0],[1],[2]],'复兴趋势需跨年同口径。'],
    ["match-a-war-consequence-claim-to-civilian-records-and-bound-their-coverage","为战争社会后果找能核对地点和时期的民生材料","第72页第二项课后活动要求依据读物讨论战争给人类带来的灾难。本组使用虚构民生档案辨认证据涵盖范围。",'oneFactor','平民生活对照',['时间','地点','对象'],[['战前','战争期间'],['同一地','不同地区'],['平民','其他群体']],[1,1,0]],
    ["sort-postwar-sources-by-recovery-opposing-blocs-and-newly-independent-states","用二战后单元导读给不同社会变化建立材料索引","第73页第五单元导读同时提出美苏战后关系、部分国家经济恢复、苏联东欧建设及亚非拉民族解放。各主题需要自己的材料。",'concertina','战后档案索引',['主题','资料','范围'],[['国际关系','大国关系','外交资料','美苏'],['工业复苏','经济恢复','工业指数','特定国家'],['民族解放','独立','建政记录','亚非拉']]],
    ["read-ancient-proverbs-as-advice-not-a-survey","从古代谚语中分辨行为主张和生活实况","谚语可以反映人们提倡的价值观。要了解居民是否按这种主张生活，还要查具体的行为记录。",'archive','古代谚语','谚语','道德劝导','个案','具体行动','人人如此'],
    ["distinguish-an-epic-hero-from-urban-archaeological-evidence","分辨史诗中英雄的经历和古城遗址记录","《吉尔伽美什史诗》讲述与乌鲁克有关的英雄故事。史诗可以用于研究人们怎样表现英雄，古城的建筑年代则要另找证据。",'table','史诗与遗址',['史诗','古城遗址'],['对象','用途'],[['人物经历','文学表达'],['考古层','城市年代']],0,1,'文学叙事与遗址证据分读。'],
    ["nineteenth-parallel-themes","按问题分清民族独立与国内制度变革","单元导语并列殖民地反抗和俄、美、日资本主义发展两条线索。",'table','制度问题',['拉丁美洲','俄国'],['代表事项','层次'],[['摆脱殖民','民族独立'],['废除农奴制','国内变革']],1,1,'不把所有变化归到一种类型。'],
    ["postwar-order-scope","分清战后国际秩序的调整和各地社会变革","单元导语概括战后条约对国际关系的调整，同时写到殖民地人民的诉求。",'archive','战后秩序','条约','阶段安排','后来材料','新变化','永久稳定'],
    ["industrial-rivalry-sources","从经济需求辨认列强竞争中的不同目标","教材把市场、原料产地和投资场所列为欧洲列强争夺的经济利益。",'branches','经济利益',['市场','原料','投资'],[['销售成品',1],['购入棉花',2],['投资去处',3]]],
    ["diplomatic-voice-scope","由英德官员言论判断外交关切的证据限度","课后活动并列一战前英德两位官员的言论，要求结合背景解释两国矛盾。",'parallel','战前竞争','英方言论','德方言论',['关切国际地位','表达竞争关切'],'只及所引官员态度'],
    ["literary-portrayal-reception","区分小说写了什么和读者怎样接受作品","知识拓展介绍《母亲》和《钢铁是怎样炼成的》的人物形象与社会影响。",'issuePress','小说接受史','作品正文',0],
    ["mexico-constitution-issue","用土地、资源和工时条文辨认墨西哥改革议题","知识拓展把墨西哥土地集中的背景与1917年宪法涉及的资源、土地和工作时间规定相联系。",'clause','墨西哥 1917 年宪法',['土地','资源','工时'],['土地问题','资源权属','劳动时间'],['土地档案','管理记录','执行记录'],0],
    ["depression-common-shock","分开记录共同的经济危机和不同国家的应对","单元导语从1929年经济大危机写到各国的不同选择。",'stageBox','经济危机与应对',['共同背景','经济大危机','多国影响'],['美国措施','罗斯福新政','本国政策'],['事项','范围'],0],
    ["new-deal-three-aims","依据眼前困难和长期目标区分新政的三个方面","课后活动要求用史实说明复兴、救济和改革三个方面。",'branches','新政直接目标',['救济','复兴','改革'],[['紧急援助',1],['恢复生产',2],['制度调整',3]]],
    ["postwar-regional-paths","在同一时间轴并列战后各地区的发展问题","单元导语并述西欧经济恢复、社会主义建设和亚非拉国家的民族解放。",'table','同一时期分轨',['西欧','亚非多国'],['研究问题','资料'],[['工业恢复','生产记录'],['走向独立','建政文书']],1,0,'同一时期并行不等于共同原因。'],
    ["east-west-aid-direction","从受援地区与援助方辨认冷战中的经济联系","教材补充苏联加强对东欧经济援助的背景，并提及马歇尔计划。",'transferArrow'],
    ["western-recovery-benchmark","分清西欧工业恢复到战前水平与其后继续增长","教材先用战前水平说明五十年代初西欧工业恢复，随后介绍较长时期的繁荣。",'economyIndex',1],
    ["un-general-assembly-scope","用成员范围区分联合国大会与联合国整体","教材列出联合国的主要机构，并说明联合国大会由全体会员国组成。",'nestedBody'],
    ["separate-frankish-chain-from-byzantine-law","从同一条时间轴分出法兰克国家和拜占庭法制两条线索","第三单元导读在一条时间轴上标出法兰克王国建立、法典编纂和查理曼帝国分裂。按政权分组后再看日期，可以避免把相邻事件误连为同一政权的沿革。",'branches','政权分轨',['法兰克线索','拜占庭法制'],[['王国建立',1],['查理帝国分割',1],['查士丁尼法典',2]]],
    ["trace-medieval-city-university-time-lag","用世纪标记辨认西欧城市复兴与大学兴起的先后","导读时间轴先标西欧城市重新兴起，再标大学兴起。一个世纪的标记表示一段时期，不能据此断言两件事相隔某个确定的年数。",'phase','西欧城市与大学',['10 世纪起','12 世纪'],['城市渐兴','大学兴起'],1],
    ["distinguish-poetic-mourning-and-travel-account","用诗歌与行程资料分别研究唐代中日交往","课后活动用李白的悼诗引出晁衡。诗歌能反映诗人的思念与哀伤，确认来华缘由、行程和实际遭遇则需查阅人物传记与交往记录。",'archive','诗歌与行旅','诗中意象','作者情感','行程资料','实际地点','精确航路'],
    ["separate-near-modern-economic-cultural-starts","区分同一时期的生产变化与思想文化变化","单元时间轴在约14世纪这一处并列西欧经济变化与意大利文艺复兴的开端。两条线索的领域和地域范围不同，转述时要分别保留。",'table','十四世纪两条线索',['西欧生产','意大利文化'],['主题','类别'],[['生产变化','经济'],['文艺复兴','文化']],1,0,'保留约略时间与地区。'],
    ["avoid-double-counting-displaced-people","核对强迫迁移人数和人口损失估计是否重叠","本页分别提到被贩运到美洲的人数和非洲人口损失的估计。两个数字涉及的统计范围不同，汇总前必须核实一项是否已包含在另一项中，并保留估计语气。",'jointCounts'],
    ["match-constitutional-documents-to-polities","把国家、历史文件和要解释的制度问题逐行对齐","导读并列英国、美国和法国的政治变革。把文件填入比较表时，一方面要核对国家，另一方面要看文件内容能否说明具体的制度问题。",'table','制度问题',['英国','美国'],['文件','问题'],[['权利法案','限制王权'],['独立宣言','宣布独立']],0,0,'按研究问题核国家与具体文件。'],
    ["separate-song-composition-and-public-naming","从歌曲传播记录区分创作地点与后来得名的缘由","知识拓展交代《马赛曲》的创作、传唱和得名。创作地是斯特拉斯堡，后来广为人知的歌名与马赛人传唱有关。几个阶段的地点和参与者要分别标记。",'stageBox','创作与后来的得名',['创作','斯特拉斯堡','创作地点'],['后来','马赛人传唱','名称缘由'],['线索','用途'],0],
    ["war-order-strands","在战后初期大事中分出国际秩序与社会变革","单元导读从第一次世界大战谈到战后条约和各地的社会变革，可依问题分栏。",'branches','一战后资料',['国际秩序','社会变革'],[['凡尔赛条约',1],['国内改革',2],['国际会议',1]]],
    ["crisis-trigger","区分大战前的长期矛盾与直接导火索","列强间积累的矛盾构成背景，1914年的萨拉热窝事件则把危机推向转折。",'causal','第一次世界大战','列强矛盾积累','萨拉热窝事件','大战爆发','1882 年结盟与 1914 年事件在不同层次。',1],
    ["revolution-reach","为俄国国内变化与国际影响选用不同小标题","教材既讲革命后的国内措施，也讲十月革命对其他地区的影响。可按作用范围分组。",'branches','俄国革命',['国内措施','国际影响'],[['土地法令',1],['政府机构',1],['异地反响',2]]],
    ["treaty-system","读出一份和约与战后条约体系的包含关系","《凡尔赛条约》是对德和约。与其他战败国签订的一系列和约也属于凡尔赛体系。",'records','战后条约体系',['体系','对德和约','其他文件'],'凡尔赛体系','凡尔赛条约','与其他战败国和约'],
    ["social-support","把保障政策出现与战后扩展分别记年","美国在罗斯福新政期间已有社会保障立法，二战后多个国家继续发展社会保障制度。",'stageBox','保障政策分期',['美国新政','已有立法','政策出现'],['二战以后','多国发展','制度扩展'],['历史资料','变化性质']],
    ["welfare-image","读社会保障漫画时区分保障作用与制度限度","漫画用安全网的形象说明社会保障的托底作用。理解这一比喻还要看正文指出的局限。",'netStudy'],
    ["bandung-parties","从参与地区和共同问题辨认万隆会议的意义","1955年亚非会议在印度尼西亚万隆召开。共同面对的发展与独立问题使与会国家有合作基础。",'records','万隆会议',['时间','地区','共同关切'],'1955 年','亚洲和非洲','独立与发展',1],
    ["africa-map-date","从不同时期的非洲地图比较政治版图","比较非洲政治版图，应先确认地图表示的年代、图例与边界含义。",'oneFactor','非洲版图',['制图时期','空间范围','图例'],[['二战前','二战后'],['相同地区','不同区域'],['同一标准','不同含义']],[1,0,1]],
    ["modern-strands","把多极化、全球化和信息化分列为导读线索","第六单元把国际格局、经济联系和现代社会生活放在同一时期考察。不同变化应按问题分组。",'branches','同代线索',['多极化','全球化','信息化'],[['力量中心',1],['经济联系',2],['网络应用',3]]],
    ["un-emblem","从联合国徽记的地图和橄榄枝读出不同信息","联合国徽记中有以北极为中心的世界地图和橄榄枝。地图表达世界范围，橄榄枝象征和平。",'emblemClues'],
    ["wto-mandate","从国际议题辨认世界贸易组织的主要任务","教材将世界贸易组织的成立置于经济全球化背景下。辨别其职能可先看议题是否属于贸易规则。",'records','国际贸易机构',['成立','主要议题','机构'],'1995 年 1 月 1 日','全球贸易规则','世界贸易组织',1],
    ["peace-trend","用地区冲突的个案检查绝对化的和平判断","冷战结束后，世界总体形势和某些地区的冲突可以同时存在。概括时要写清地域和时间范围。",'assertion','冷战后各地','各地都没有冲突','一地和平','另一地冲突'],
    ["web-use","用生活场景解释信息时代所指的变化","20世纪90年代以来互联网逐渐普及，网络对学习、交流等活动的影响进入日常生活。",'filter','网络学习场景',['在线课堂','纸本课堂','网上购物'],'学习活动',[0,1],'互联网接入',[0,2],0],
    ["participation-evidence","用女性参政个案说明变化并限定概括范围","教材列举女性担任政治领导人的案例，也指出取得完全平等仍需努力。",'archive','参政案例','英国任职','有女性首相','制度记录','规则变化','完全平等'],
    ["local-memory","对照长辈记忆与地方记录研究环境变化","访谈可呈现亲历者的生活经验，地方统计记录可补充更长时间和更大范围的信息。",'testimony','环境记忆',0],
    ["year-overlap","用大事年表分开同年发生与同一事件","大事年表允许同一年列入不同地区、不同性质的事件。先找年份再逐项读出事件名称。",'panelsDates','1933 年两地',['1933','1933'],['德国总理变动','美国新政'],0],
    ["timeline-span","在续表上对齐国际组织成立与中国加入的年份","续表分别列出世界贸易组织成立和中国加入的年份。主体和动作不同，两行均应保留。",'lineTime','世贸组织年表',[1995,2001],['组织成立','中国加入']],
    ["translation-person","把译名对照表中的人名和作品名分开检索","译名表将人物、著作和史事分别列出。核对英文介绍时必须先看查找对象的类别。达尔文的《物种起源》可用于了解自然选择学说，研究当时读者如何回应则要另查评论、书信等材料。",'dossier','达尔文资料',['人名索引','物种起源','同时代评论'],['英文对应','作者论证','读者反应'],[[0],[1],[2]],'译名不能代替原著内容。'],
    ["lookup-organization","在译名续表中区分组织名称与会议名称","英文译名中的Organization、Union和Conference等词可辅助判断对象类别，具体历史含义还要核对中文名称。万隆会议体现亚非国家交流合作，欧盟的持续运作可用不同时期的机构文件和共同政策记录说明。",'table','译名与合作形式',['万隆会议','欧盟'],['类型','资料'],[['国际会议','最后公报'],['区域组织','不同时期文件']],0,0,'名称给出线索，要与具体文件对照。']
  ],{oneFactor,dossier,cartoKeys,historicalBands,records,archive,issuePress,table,lineTime,economyIndex,branches,concertina,parallel,clause,stageBox,transferArrow,nestedBody,phase,jointCounts,causal,netStudy,emblemClues,assertion,filter,testimony,panelsDates});

  return labs;
})();
