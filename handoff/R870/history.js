// History source workshop. Each ID, title and concept summary comes from the
// course. Illustrative source arrangements are distinguished from historical
// dates and locations. All sketches are original, offline and schematic.
const history870Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,teal,mint,blue,sky,ochre,gold,orange,ivory,paper,
    rect,dot,line,path,txt,place,repeat,tap,grip,tree,person,label}=projectLabKit('history-870');
  const ocean='#55446a',sea='#87b8bf',wash='#f2ebf3',forest='#186753',leaf='#79bd89',lime='#d7e8a3',clay='#ba663e',earth='#80442a',
    plum='#665688',rose='#a73553',peach='#ffe2cc',night='#123448',sand='#fed68a',fog='#e9e4da',slate='#527281',snow='#faf8f2';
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
  const frame=(x,y,w,h,dx,dy,c='#b8d8dd')=>repeat(dx+1,i=>line(x+i*w/dx,y,x+i*w/dx,y+h,c,1))+repeat(dy+1,i=>line(x,y+i*h/dy,x+w,y+i*h/dy,c,1));
  const cloud=(x,y,s=1,c=paper)=>place(x,y,dot(-19,0,12,c)+dot(1,-8,17,c)+dot(23,0,12,c)+rect(-20,0,43,12,c),s);
  const house=(x,y,s=1,c=clay)=>place(x,y,rect(-13,-17,26,18,ivory,1,slate,1)+path('M-17 -17L0 -31L17 -17Z',c)+rect(-5,-11,9,12,ocean,1),s);
  const peak=(x,y,s=1,c=slate)=>place(x,y,path('M-55 0L-7 -58L4 -68L54 0Z',c)+path('M-20 -42L4 -68L24 -41L10 -49L5 -42L-7 -50Z',snow),s);
  const register=(table,models)=>{
    for(const [slug,title,note,kind,...args] of table){
      const id=slug, [prompt,controls,draw,check='对照知识要点']=models[kind](...args);
      if(labs[id])throw Error('Duplicate history activity '+slug);
      lab(id,title,'history-870-'+kind+'-'+slug,'史料研读。'+prompt,controls,check,(state,show)=>{
        const [art,readout,explain='']=draw(state,show);
        return [art,readout,explain+note];
      });
    }
  };

  const abs=Math.abs,clamp=(x,min,max)=>Math.max(min,Math.min(x,max));
  const sum=a=>a.reduce((s,v)=>s+v,0),ids=n=>Array.from({length:n},(_,i)=>i),rad=a=>a*PI/180;
  const navy='#3c324a',ice='#e9f7fb';
  const bar=(x,y,w,a,b,c=teal,d=gold,h=18)=>rect(x,y,w,h,d,4)+rect(x,y,w*a/b,h,c,4);

  const water='#abdce5',deep='#1d6b86',grass='#dfebc7',rock='#967357',amber='#e9ad61';
  const north=(x=333,y=28)=>place(x,y,dot(0,0,19,paper)+path('M0 -17L-6 2L0 -2L6 2Z',rose)+words(0,14,'北',18,ink,11));
  const waves=(x,y,s=1)=>place(x,y,repeat(2,i=>path('M-15 '+(i*6)+'q5 6 10 0t10 0t10 0','none',deep,1.5)),s);
  const ship=(x,y,s=1)=>place(x,y,path('M-20 -6H22L14 4H-11Z',ocean)+rect(-8,-14,16,8,ivory,1)+rect(4,-23,3,9,clay,1)+waves(0,6,.87),s);
  const city=(x,y,s=1)=>place(x,y,repeat(3,i=>rect(i*13-20,-20-i*5,12,20+i*5,[blue,teal,rock][i],1)+repeat(2+i,j=>rect(i*13-17,-8-j*6,6,3,ivory,0))),s);
  const fields=(x,y,s=1)=>place(x,y,rect(-25,-15,50,30,lime,3,forest)+repeat(5,i=>line(i*10-23,12,i*10-17,-12,teal,3)),s);
  const ridge=(x,y,s=1)=>place(x,y,peak(-18,0,.52,rock)+peak(14,0,.72,slate)+peak(32,0,.34,teal),s);
  const blockLabel=(i,n,k,x,y,s,w=80)=>tap(i,n,tag(x,y,s,w,k===n?navy:paper,k===n?paper:ink));



  const coral='#a34d38',sepia='#985d2d',copper='#933934',parchment='#f4ead1',sandstone='#ccb593',nightInk='#3b2c32';
  const scrollBox=(x,y,w,h)=>rect(x,y,w,h,ivory,3,rock,1)+repeat(2,i=>rect(x-4+i*w,y-4,8,h+8,rock,3));
  const focusTag=(x,y,w,t,active)=>tag(x,y,t,w,active?navy:paper,active?paper:ink);
  const temple=(x,y,s=1)=>place(x,y,path('M-37 -29L0 -46L37 -29Z',rock)+rect(-36,-30,72,5,sandstone,1)+
    repeat(5,i=>rect(-29+i*13,-25,7,21,ivory,1,rock,1))+rect(-37,-6,74,6,rock,1),s);
  const cityGate=(x,y,s=1)=>place(x,y,rect(-35,-18,70,19,rock,1)+repeat(6,i=>rect(-35+i*13,-23,7,7,rock,1))+
    gateHouse(0,-18,.71)+path('M-8 1V-7A8 8 0 0 1 8 -7V1Z',ivory),s);
  const archive=(name,sa,a,sb,b,other,start=0)=>['重建'+name+'档案。点击左右来源开关，观察下方三条记录能否追溯。再逐条切换查询，找出即使资料齐全也无法核对的内容。',[C(sa,['收起','查阅'],start===1?0:1),C(sb,['收起','查阅'],start===1?1:0),C('查证',[a,b,other],start)],([i,j,k])=>{
    const open=[i,j,0],titles=[sa,sb],facts=[a,b,other];
    return [head(name+' · 来源 '+(i+j)+' / 2')+repeat(2,n=>tap(n,1-open[n],tag(95+170*n,58,titles[n]+(open[n]?' ✓':' ＋'),155,open[n]?mint:fog)))+repeat(3,n=>{
      const x=62+n*118;
      return line(n===1?265:95,73,x,126,n===2?fog:open[n]?teal:fog,n===k?4:2,n===2?'4 4':'')+
        tap(2,n,tag(x,138,facts[n],113,n===k?ocean:paper,n===k?paper:ink)+words(x,177,open[n]?'已关联':'待查',100,open[n]?forest:slate));
    }),'“'+facts[k]+'”'+(k===2?'超出这两份资料范围，应另查依据。':open[k]?'可追溯到'+titles[k]+'。':'尚无出处，请展开'+titles[k]+'。')+'当前可核对 '+(i+j)+' 项。'];
  }];
  const year=y=>y<0?'前'+abs(y)+'年':y+'年';
  const serial=y=>y<0?+y+1:+y;
  const span=(a,b)=>abs(serial(b)-serial(a));
  const slip=(x,y,w,h,active=false)=>rect(x+2,y+2,w,h,'#d8ceb8',3)+rect(x,y,w,h,active?'#ffe9b4':'#fffdf2',3,active?ochre:'#d1ba8f',1.2)+rect(x+7,y+7,4,h-14,active?coral:sand,1);
  const seal=(x,y,s=.8)=>place(x,y,rect(-9,-9,18,18,'none',2,coral,2)+path('M-5 -4L0 -4V4H-4M4 -5V5M1 1H6','none',coral,2),s,8);
  const gateHouse=(x,y,s=1,c=clay)=>place(x,y,rect(-26,-5,52,5,slate,1)+rect(-21,-29,42,24,ivory,1)+repeat(4,i=>line(-21+i*14,-27,-21+i*14,-6,c,3))+
    path('M-33 -35Q-22 -31 -12 -45H12Q22 -31 33 -35L24 -26H-24Z',ocean)+line(-14,-45,14,-45,ochre,3)+rect(-8,-26,16,10,c,1),s);
  const causal=(name,distant,near,event,detail,q=0)=>['切换长期背景、直接线索和事件记录。展开不同时间尺度的连接，检查一条材料能否独自解释事件。箭头仅表示当前解释方向。',[C('背景',['暂隐','纳入'],1),C('直接线索',['暂隐','纳入'],q),C('重点',['长期','近期'])],([a,b,k])=>{
    return [head(name)+repeat(2,i=>{
      const v=i?b:a,y=71+i*79;
      return tap(i,1-v,slip(12,y-27,156,57,!!v)+words(91,y-5,i?'近期材料':'背景材料',132,earth,13)+words(91,y+17,v?i?near:distant:'点此展开',135)+
        arrow(170,y,221,107+(i?9:-9),v?k===i?clay:teal:slate,k===i?4:1.5));
    })+tag(282,107,event,121,mint)+words(279,166,'已选 '+(a+b)+' 项',134),
      (k?'直接线索 · '+near:'长期背景 · '+distant)+'。已选 '+(a+b)+' 组。'+(a&&b?detail:'单看一个层次不能完整解释。')];
  }];
  const movement=(name,dates,groups,cities,tasks,q)=>['拖动截止标记，逐步展开地点和参与者。按地点或行动重新分组，比较单地材料和多地材料的研究范围。这里只整理题中所列记录。',[R('截止',1,dates.length,q,'项'),C('图层',['地点','在地行动'])],([n,h])=>{
    const p=dates.length;
    return [head(name)+repeat(p,j=>{
      const y=61+95*j/(p-1),on=j<n;
      return tap(0,j+1,tag(54,y,dates[j],90,on?peach:fog)+tag(165,y,on?groups[j]:'待查',113,on?mint:fog)+tag(287,y,on?h?tasks[j]:cities[j]:'未到',118,on?paper:fog));
    })+track(0,n-1,p-1,36,184,288),
      dates[n-1]+' · '+cities[n-1]+'，'+groups[n-1]+(h?'开展'+tasks[n-1]:'的记录')+'。已见 '+new Set(cities.slice(0,n)).size+' 个地点。'];
  }];

  const alliances=()=>['先摆出周王室和诸侯的名义关系，再对读真实会盟中谁在召集。点击一张史料观察，检验只有名义关系时能否判断主持者。连线表示联系，不量化权力。',[R('材料次序',1,3,2,'项'),C('看哪层',['名义关系','会盟活动'])],([t,k])=>{
    const docs=['周平王东迁洛邑','春秋王室衰微','齐桓公等召集会盟'];
    return [head(docs[t-1],parchment)+cityGate(180,81,.82)+tag(180,97,'周王室',111)+
      (k?fade(t===3?1:.31,arrow(101,113,262,113,teal,4)+words(182,138,'召集会盟',115)):
        line(136,87,78,100,rock,3,'5 3')+line(224,87,282,100,rock,3,'5 3'))+
      repeat(2,j=>gateHouse(64+232*j,116,.81,j?slate:clay)+tag(64+232*j,138,j?'其他诸侯':'齐桓公',110))+
      track(0,t-1,2),
      '已读 '+t+' 项 · '+docs[t-1]+'。'+(k?t===3?'有会盟记录，强大诸侯争夺实际主导权。':'尚未查到本图会盟记录。':'诸侯尊奉周王室，实际力量需要再查。')];
  }];
  const kingdomsHan=()=>['追踪郡县和王国两条线。拖到七国之乱前后，检验能否把“削弱诸侯王权力”理解成王国全部消失。线条粗细只标当前研究对象。',[R('时期',1,3,2,'项'),C('核查',['郡县','王国'],1)],([t,k])=>{
    const stages=['汉初并行','前154年','平叛之后'],facts=[['郡县受朝廷管辖','不宜把诸侯王起兵写成郡县起兵','另查郡县行政材料'],['部分王国势力逐渐膨胀','削藩后吴王等发动七国之乱','朝廷进一步削弱诸侯王权力']];
    return [head(stages[t-1],parchment)+cityGate(67,103,.98)+tag(67,128,'朝廷',95)+
      repeat(2,i=>{
        const y=66+62*i;
        return line(111,90,232,y,k===i?teal:slate,k===i?4:1.5,i?'5 4':'')+
          tap(1,i,focusTag(290,y,114,i?'王国':'郡县',k===i));
      })+tag(178,116,t===2?'七国之乱':t===3?'削弱王权':'郡国并行',103,ivory)+track(0,t-1,2),
      stages[t-1]+' · '+(k?'王国':'郡县')+'。'+facts[k][t-1]+'。'];
  }];
  const songShift=()=>['核对金南下、北宋灭亡、南宋建立与后来定都。切换政权和都城两栏。图仅示意相对方位，不能把后来定都临安的日期推到南宋建立当时。',[R('时段',1,4,2,'项'),C('资料',['政权','都城'])],([t,k])=>{
    const events=['金建立后南下','1127年北宋灭亡','同年南宋建立','后来定都临安'],cities=['开封是北宋都城','开封与北宋相系','此项未给出后来定都日期','临安为南宋都城'];
    return [head(events[t-1],grass)+path('M0 115Q101 75 215 110T360 101','none',water,12)+cityGate(69,82,.84)+cityGate(288,118,.83)+
      tag(69,102,k?'开封':'北宋',111,t<3?mint:fog)+tag(288,139,k?'临安':'南宋',118,t>=(k?4:3)?mint:fog)+
      tag(172,64,'金',66)+fade(t<3?1:.34,arrow(138,65,102,74,clay,3))+track(0,t-1,3),
      events[t-1]+'。'+(k?cities[t-1]+'。':'北宋灭亡与赵构建立南宋同在 1127 年，属于两条记录。')];
  }];
  const nextYear=()=>['把“次年”标记挂到一个候选事件，再拖动参照年。查看该参照年之后一年是哪个年份，核对是否与教材的定都记录吻合。',[C('语句所接事件',['继承汗位','定国号','定都'],1),R('参照年',1260,1272,1270,'年')],([k,t])=>{
    const dates=[1260,1271,1272],x=v=>33+(v-1260)*23;
    return [head('元定都 · 前后照应',parchment)+repeat(3,i=>blockLabel(0,i,k,61+119*i,62,['1260 继位','1271 国号','1272 定都'][i],111))+
      line(33,109,332,109,slate,2)+repeat(14,i=>line(x(1260+i),103,x(1260+i),115,slate,1.5))+
      line(61+119*k,76,x(dates[k]),102,deep,2,'4 3')+arrow(x(t),109,x(t+1),109,clay,3)+
      tag(181,143,t+' 年的次年为 '+(t+1)+' 年',248,mint)+track(1,t-1260,12,33,180,276),
      '所选事件在 '+dates[k]+' 年，参照年设成 '+t+' 年。'+(t!==dates[k]?'先把参照刻度与所选事件对齐。':t+1===1272?'后一年与定都记录相符。':'次年为 '+(t+1)+' 年，和定都记录不符。')];
  }];
  const sitePhoto=()=>['移动取景框观察旧址，选择档案条目，核查照片能证明的是地点还是拍摄日期。建筑为示意剪影，不能当作真实旧址照片。',[R('观察位置',1,5,3,'格'),C('资料',['旧址图注','起义日期','底片档案']),C('核查',['空间','拍摄日'],1)],([t,k,h])=>{
    const x=26+(t-1)*52;
    return [head('南昌起义 · 旧址影像',sky)+rect(26,70,304,76,ivory,1,rock)+
      rect(21,63,314,8,clay,2)+repeat(10,i=>rect(39+29*i,79,17,21,slate,1)+rect(39+29*i,109,17,23,slate,1))+
      rect(154,69,54,77,peach,1)+rect(167,106,28,40,earth,1)+
      rect(x,48,96,109,'none',1,rose,3)+tag(180,96,['旧址信息','1927年8月1日','拍摄日待查'][k],151,h?navy:paper,h?paper:ink)+
      track(0,t-1,4,74,180,208),
      '第 '+t+' 格。'+(h?['图注只确认旧址，不给拍摄日。','起义日期不自动等于照片拍摄日。','可据底片登记或馆藏档案核查拍摄日，未查到前应保留未知。'][k]:
        ['图注明确为南昌起义总指挥部旧址。','起义时间不能独自确认拍摄地点。','查底片说明中是否保存地点线索。'][k])];
  }];
  const independent=()=>['在来源图上追查转载记录。改变同一底片的转载数量，再加入幸存者证言、埋葬档案等不同来源。示意图不展示暴力影像，记录数不能当成遇难人数。',[R('同底片转载',1,6,3,'份'),R('另查材料',0,3,2,'类'),C('计数',['材料份数','来源线索'])],([t,n,k])=>{
    const kinds=['幸存者证言','埋葬档案','战后审判'];
    return [head('南京大屠杀 · 多源核证',parchment)+
      repeat(t,j=>line(95,112,29+j*26,68,slate,1.5)+rect(18+j*26,45,22,25,paper,3,rock)+line(22+j*26,53,34+j*26,53,rock,2))+
      tag(95,109,'同一底片',121,k?mint:paper)+repeat(3,j=>tap(1,j+1,fade(j<n?1:.36,tag(269,61+j*33,kinds[j],153,k?mint:paper))))+
      words(180,157,k?'待核来源 '+(1+n)+' 组':'材料 '+(t+n)+' 份',208)+track(0,t-1,5),
      t+' 份转载与另查的 '+n+' 类材料。'+(k?'同一底片只算一组线索，还需核验各组来源是否独立。':'合计 '+(t+n)+' 份，同源转载不能算多重独立证据。')];
  }];
  const victory=()=>['对照 1945 年的文件日期和历史解释。选择一项要说明的内容，再给它配相应层次的史料。签字资料只回答其中一类问题，不能独自解释整场战争。',[R('时间节点',1,3,2,'项'),C('问题',['胜利原因','胜利节点','战后影响']),C('补充',['抗战协作记录','当期文件','战后外交材料'],1)],([t,i,j])=>{
    const dates=['8月15日','9月2日','9月3日'],names=['广播宣布','降书签署','胜利纪念日'],issues=['胜利原因','胜利节点','战后影响'],types=['各界抗战协作','当期文件','战后外交'];
    return [head('1945年 · '+dates[t-1]+' · '+names[t-1],parchment)+
      line(61+i*119,73,61+j*119,123,i===j?teal:rose,4)+repeat(3,n=>blockLabel(1,n,i,61+n*119,58,issues[n],111)+blockLabel(2,n,j,61+n*119,137,types[n],111))+
      track(0,t-1,2,61,179,238),
      dates[t-1]+' · '+names[t-1]+'。说明'+issues[i]+'，已配'+types[j]+'，'+(i===j?['还要对照多方力量与长期坚持。','应保留具体文件动词和日期。','需联系战后地位变化。'][i]:'此项材料更适合核实'+issues[j]+'。')];
  }];
  const handover=()=>['沿构想、谈判、交接三层证据移动。点选香港或澳门，看统一前提、地区安排和实际交接记录的关系。前两层只表示资料用途，不提前标作主权交接。',[R('档案层次',1,3,2,'层'),C('地点',['香港','澳门']),C('查证',['共同前提','交接日期'],1)],([t,n,k])=>{
    const names=['香港','澳门'],dates=['1997年7月1日','1999年12月20日'],layers=['构想','谈判文件','实际交接'];
    return [head('一个中国 · '+layers[t-1]+(k?' · 查日期':' · 查前提'),sky)+path('M5 38H354V93L300 102L246 69L204 116L123 101L93 77L36 106L0 91Z',grass)+
      tag(180,63,'国家主体坚持社会主义制度',248)+
      repeat(2,i=>{
        const x=268-176*i;
        return tap(1,i,city(x,117,.83)+tag(x,139,t===3&&k?dates[i]:names[i],163,i===n?ocean:paper,i===n?paper:ink));
      })+track(0,t-1,2),
      names[n]+' · '+layers[t-1]+'。'+(k?t===3?'实际交接 '+dates[n]+'。':t===2?'文件可载预定日期，另查现场交接记录。':'构想说明原则，不能替代交接日期。':'两地都以一个中国为前提，保持原有资本主义制度和生活方式长期不变。')];
  }];
  const constitutionCompare=()=>['把三份日本文献按用途归档。移动年份窗口，再点需要核实的主张。展开文献类别，分辨改革意向、天皇地位和主权归属。',[R('书目位置',1,3,2,'项'),C('待查',['改革意向','统揽统治权','主权在国民'],1),C('索引',['年代','文本类型'])],([t,k,h])=>{
    const dates=[1868,1889,1946],names=['五条誓文','帝国宪法','日本国宪法'],roles=['改革意向','天皇统揽统治权','天皇为象征、主权在国民'];
    return [head('纲领与宪法 · '+roles[k],parchment)+
      repeat(3,j=>{
        const x=62+j*118;
        return tap(0,j+1,slip(x-54,45,108,105,t===j+1)+words(x,72,h?j?'宪法':'纲领':dates[j]+' 年',90,earth)+
          words(x,101,names[j],92)+(k===j?seal(x+23,132,.65):''));
      })+track(0,t-1,2,62,180,236),
      dates[t-1]+' 年 · '+names[t-1]+'。'+(h?t===1?'改革纲领。':'宪法材料。':'按文献公布或提出的年份归档。')+'核对'+roles[k]+'，'+(k===t-1?'本项对应。':'需另查 '+dates[k]+' 年材料。')];
  }];
  const sovietFactors=()=>['把 1991 年底的文件归入“过程”，把历史问题归入“背景”。切换问题层次，再点击补充一项长期证据。不要把解体本身当成解体的原因。',[R('12月资料',1,3,2,'项'),C('背景',['经济困难','民族矛盾','共和国与中央矛盾']),C('问题',['事件过程','成因分析'])],([n,k,h])=>{
    const day=[8,21,25],act=['三国协议','阿拉木图宣言','戈尔巴乔夫辞职'],facts=['经济困难','民族矛盾','共和国与中央矛盾'];
    return [head(h?'长期问题与制度变化':'1991 年 12 月 · 部分记录',parchment)+
      repeat(3,i=>{
        const x=62+118*i;
        return tap(0,i+1,fade(h?.68:1,slip(x-54,44,108,69,i===n-1)+words(x,68,day[i]+' 日',79,earth)+words(x,96,act[i],98)));
      })+repeat(3,i=>blockLabel(1,i,k,62+118*i,137,facts[i],114))+track(0,n-1,2,62,179,236),
      '12 月 '+day[n-1]+' 日 · '+act[n-1]+'。背景资料为'+facts[k]+'。'+(h?'需要对照多重长期因素和从经济转入政治领域的改革。':'这些事件可排出先后，完整过程还需查联盟停止存在等记录。')];
  }];

  const succession=()=>['沿两次改朝换代移动分界，切换“结束”“开始”和“合看”。同一时间节点可以对应两个政权的记录，横向唯一区别是先后，不按年数比例。',[C('节点',['约前1600年','前1046年']),C('显示',['前朝结束','新朝建立','合看'],2)],([n,k])=>{
    const names=['夏','商','西周'],dates=['约前1600年','前1046年'];
    return [head('更替节点 · '+dates[n],parchment)+repeat(3,j=>{
      const x=64+116*j,visible=k===2?j===n||j===n+1:j===n+k;
      return fade(visible?1:.3,gateHouse(x,103,1.13)+tag(x,126,names[j],82,visible?navy:paper,visible?paper:ink));
    })+repeat(2,j=>tap(0,j,line(122+j*116,47,122+j*116,146,j===n?rose:slate,j===n?4:1)+dot(122+j*116,54,7,j===n?clay:slate)))+
      choose(['结束','建立','同一节点'],k,1),
      dates[n]+'，'+[names[n]+'结束。',names[n+1]+'建立。',names[n]+'结束，'+names[n+1]+'建立。两条记录共用一个日期。'][k]];
  }];
  const reform=(name,policies,groups,effects,q)=>['复原'+name+'的三条作用路径。拖动红线的起点，再点击下排对象，把图中的措施与受影响者连接起来。点对后可查看具体作用，连错可沿原位置改接。',[R('措施',1,3,q,'条'),C('对应对象',groups,q%3),C('图层',['独立连线','对照记录'])],([t,j,k])=>{
    const i=t-1,x=a=>61+a*119;
    return [head(name+' · 作用对象',parchment)+
      (k?repeat(3,a=>line(x(a),72,x(a),119,teal,2,'4 3')):'')+line(x(i),73,x(j),117,i===j?forest:copper,4)+
      repeat(3,a=>blockLabel(0,a+1,t,x(a),56,policies[a],113)+blockLabel(1,a,j,x(a),133,groups[a],113))+track(0,i,2,61,179,238),
      policies[i]+' → '+groups[j]+'。'+(i===j?effects[i]+'。':k?'据本图资料应核对'+groups[i]+'。':'两端不对应，重新核对材料。')+(k?'虚线标示材料支持的联系。':'当前只画出所选联系。')];
  }];
  const alignment=(title,a,b,c,d,common,limit)=>['把两组材料对照，切换“行动主体”和“结果”。尝试只保留共同线索，看看还缺哪项信息才能区分两组。',[C('观察',['逐组对照','只取共同点']),C('聚焦',['左组','右组']),C('栏目',['行动','结果'])],([k,n,h])=>{
    const names=[a,b],roles=[c,d];
    return [split(a,b)+repeat(2,i=>tap(1,i,fade(i===n?1:.72,slip(15+178*i,47,151,95,i===n)+
      words(93+178*i,78,k?'共同线索':h?'结果':'行动',124,earth)+words(93+178*i,111,k?common:roles[i][h],124))))+
      tag(180,168,k?common:roles[n][h],246,navy,paper),
      title+'。查'+names[n]+'的'+(h?'结果':'行动')+'。'+(k?'共同点为'+common+'。'+limit+'。':roles[n][h]+'。')];
  }];
  const recovery=(name,burden,q)=>['为解释'+name+'，把示例中的十份劳力分配到征调和田间。拖动征调量，再对照生产恢复材料。模型只说明资源分配方向，不能用来估算实际人口或粮食产量。',[R(burden,0,8,q,'份'),C('对照',['调节前','调节后'],1)],([a,k])=>{
    const n=k?a:6;
    return [head(name,grass)+cityGate(64,93,.81)+fields(296,79,1.16)+
      repeat(10,i=>person(33+33*i,144,i<n?rock:teal,.78))+line(17+33*n,109,17+33*n,150,rose,2)+
      tag(180,77,'田间 '+(10-n)+' 份',132)+track(0,a,8),
      '示意调节量 '+a+' 份。'+(k?'调节后田间有 '+(10-n)+' 份，相较原假设变化 '+(6-a)+' 份。':'原设征调 6 份，田间 4 份。')+'实际恢复还应查复耕与粮产材料。'];
  }];
  const crossing=(name,sites,actions,q)=>['沿'+name+'的资料节点追踪往来。按顺序标示线路，不按实地方位和距离。切换到证据层，再检查能否由到达推出设置管理机构。',[R('位置',1,3,q,'处'),C('查证',['路线','活动记录'])],([t,k])=>[
    head(name,water)+path('M0 35L67 40L108 116L65 161H0Z',grass,forest)+oval(301,94,46,49,grass,forest)+
      path('M55 99Q180 36 305 99','none',navy,2)+ship([55,180,305][t-1],t===2?66:98,.8)+
      repeat(3,i=>blockLabel(0,i+1,t,61+119*i,139,k?actions[i]:sites[i],113))+track(0,t-1,2,55,180,250),
    '第 '+t+' 处 · '+sites[t-1]+'。'+(k?actions[t-1]+'。航行记录可证实往来，行政管理另查职官制度。':'还要查活动目的和具体年代。')]];
  const twinSources=(name,items,dates,facts,q)=>['把两种来源放到同一资料桌上。选择被核查的事件，再换到另一份材料。切换图层比较材料线索与能证明的事项。插图仅作材料类别记号。',[C('材料',items,q),C('核对',facts),C('图层',['题名',dates.every(d=>/(?:年|月|日|代|时期|阶段|前|后)/.test(d))?'时间线索':'索引线索'])],([i,j,k])=>[
    head(name,parchment)+repeat(2,a=>{
      const x=90+180*a;
      return tap(0,a,scrollBox(x-66,47,132,78)+words(x,73,k?dates[a]:items[a],117,ink)+
        (i===a?seal(x+38,103):'')+line(x-44,91,x+22,91,rock)+line(x-44,106,x+22,106,rock));
    })+line(90+i*180,127,90+j*180,154,i===j?teal:rose,4)+choose(facts,j,1,171),
    (k?dates[i]:items[i])+'，核对'+facts[j]+'。'+(i===j?'来源与事件对应。':'应改查另一份材料，核实所选事项。')]];
  const conflictMap=(name,parties,places,events,q)=>['拖动阶段，查看'+name+'前后和相关地区。图中连线只表示历史联系，不推演行军方向或战斗细节。切换事实与后续影响层。',[R('阶段',1,3,q,'段'),C('显示',['地区','事件与影响'])],([n,h])=>{
    const p=i=>[[68,94],[173,64],[289,104]][i],i=n-1;
    return [board(grass)+path('M0 144Q120 101 165 127T360 123','none',water,19)+ridge(88,64,.68)+
      repeat(2,j=>line(...p(j),...p(j+1),j<i?copper:slate,j<i?3:1,'5 5'))+
      repeat(3,j=>tap(0,j+1,pin(...p(j),i===j?rose:slate)+focusTag(p(j)[0],p(j)[1]+27,113,places[j],i===j)))+
      tag(180,21,h?events[i]:name,260,navy,paper)+track(0,i,2),
      parties[i]+' · '+places[i]+'。'+(h?events[i]+'。':'第 '+n+' 段，变化与后续影响另查。')];
  }];
  register([
    ["history.dynasty-transition-card","识别朝代更替年表中同一节点的两面","约公元前2070年，禹建立夏朝。约公元前1600年，商汤灭夏建商。公元前1046年，周武王在牧野击败商军，建立西周。一次王朝更替同时标志前朝结束和新朝开始。",'succession','夏商周'],
    ["history.spring-autumn-king-hegemons","用王室能力与诸侯会盟理解春秋争霸","公元前770年周平王东迁洛邑，东周开始。春秋时期王室力量衰退，齐桓公等强大诸侯借尊奉周王室的名义召集会盟，争夺诸侯间的主导权。",'alliances','名义'],
    ["history.shang-yang-reform-mechanisms","根据受影响对象解释商鞅变法","公元前356年，商鞅在秦孝公支持下推行变法。奖励耕织鼓励增产，按军功授爵改变依靠出身获得地位的旧办法，推行县制加强国君对地方的控制。",'reform','商鞅变法',['奖励耕织','军功授爵','推行县制'],['农户','立功将士','地方官署'],['调动生产积极性','按军功改变爵位','强化国君对地方的控制'],1],
    ["history.r848.007","从春秋争霸到战国兼并","春秋时期，强国常以召集诸侯会盟来确立霸主地位。战国时期，列国争夺土地和人口，兼并战争加剧。公元前260年秦军在长平重创赵军，削弱了秦统一道路上的劲敌。",'alignment','争霸和兼并','春秋','战国',['召集会盟','争夺主导权'],['兼并战争','土地人口争夺'],'诸侯竞争','还要核对会盟与兼并'],
    ["history.qin-uprising-structural-trigger","区分秦末起义的长期压力和直接契机","秦朝沉重的赋税徭役和严酷的刑法激化了社会矛盾。公元前209年陈胜、吴广等戍卒途中遇雨误期，在大泽乡起义。各地纷纷响应，公元前207年秦朝灭亡。",'causal','大泽乡起义','赋役与严刑','遇雨误期','戍卒起义','误期解释起事契机，长期压力解释广泛响应',1],
    ["history.r847.017","秦亡后的楚汉之争","秦朝灭亡以后，项羽和刘邦为争夺统治权展开战争。刘邦重视用人和争取民心，最终获胜，于公元前202年建立西汉。倒秦与争夺天下是前后不同的阶段。",'alignment','秦亡前后','倒秦阶段','楚汉之争',['反抗秦朝','秦朝灭亡'],['争夺统治权','刘邦建立西汉'],'项羽与刘邦','共同出现的人物不能替代目标'],
    ["history.early-han-recovery-policies","用减轻民负解释西汉初年的休养生息","公元前202年刘邦建立西汉，定都长安。汉初让士兵退役务农，减轻赋役，使劳动力回到田间。汉文帝、汉景帝继续休养生息，经济恢复，史称文景之治。",'recovery','汉初休养生息','征调量',3],
    ["history.r848.012","汉初郡国并行与七国之乱","西汉初年，朝廷既设郡县，又分封诸侯王，形成郡国并行的局面。部分王国势力膨胀。汉景帝削藩后，吴王等于公元前154年发动七国之乱。朝廷平叛后进一步削弱诸侯王权力。",'kingdomsHan','关系'],
    ["history.r844.001","东汉建立与光武中兴","王莽建立新朝，西汉结束。公元25年，刘秀称帝，定都洛阳，史称东汉。光武帝刘秀减轻赋税、裁减冗员，生产和社会秩序逐步恢复，史称光武中兴。",'recovery','光武中兴','征调量',4],
    ["history.huangjin-name-date","分清黄巾起义名称的由来与爆发的社会背景","东汉末年政治腐败，灾荒和沉重的负担使民众生活困苦。184年张角等发动起义，起义者以黄巾裹头，黄巾起义由此得名。",'causal','黄巾起义','腐败灾荒重负','张角等发动','184年起义','名称来自黄巾裹头，原因还要看社会背景',0],
    ["history.r846.003","西域都护的设置","公元前60年，西汉设置西域都护，管理西域事务，标志着西域正式归属中央政权。张骞出使西域加强了双方联系，设置专门职务则体现了中央的直接管理。",'alignment','西域交往与管理','张骞出使','西域都护',['出使西域','加强交往'],['设置职官','管理西域'],'汉与西域的联系','直接管理还需行政证据'],
    ["history.r847.034","孙吴船队与夷洲交往","230年，孙权派卫温等率船队到达史书所记的夷洲。教材用这件事说明大陆与台湾的早期交往。《隋书》另有前往流求的记载。比较跨海活动，要分别核对时间、目的地和航线。",'crossing','孙吴船队',['孙吴','海上','夷洲'],['孙权派遣','船队航行','到达记载'],2],
    ["history.tang-tibet-evidence-events","分清《步辇图》所绘场景和唐蕃会盟碑所记事件","唐太宗时期，吐蕃赞普松赞干布派使求婚，641年文成公主入藏，推动唐蕃交流。唐穆宗时期双方会盟，唐蕃会盟碑记录了后来约定友好的史事。",'twinSources','唐蕃关系',['步辇图','会盟碑'],['唐太宗时期','唐穆宗时期'],['使者求婚','双方会盟'],0],
    ["history.guandu","官渡之战与北方局势","东汉末年军阀割据。200年曹操在官渡以少胜多击败袁绍，为统一北方奠定基础。此后北方局势逐步改变，曹操才有条件大举南下。",'conflictMap','官渡前后',['曹操袁绍','曹操与袁绍','曹操'],['北方','官渡','北方'],['军阀割据','200年曹操获胜','为统一北方奠定基础'],2],
    ["history.red-cliffs","赤壁之战与孙刘联盟","208年孙权、刘备联合抗曹，利用火攻击败曹军，阻止曹操迅速统一全国，为三国鼎立奠定基础。小说中的借东风情节属于文学演绎。",'conflictMap','赤壁前后',['曹操','孙刘联合','各方'],['北方','赤壁','长江流域'],['曹操南下','208年联合抗曹','为三国并立奠定基础'],3],
    ["history.r846.005","淝水之战与东晋局势","383年，前秦南下进攻东晋，东晋军队在淝水之战中以少胜多。战后前秦统治迅速瓦解，北方重新陷入分裂，东晋则得以继续维持统治。",'conflictMap','淝水之战',['前秦','东晋','南北政权'],['北方','淝水','南北方'],['前秦南下','383年东晋取胜','北方再分裂，东晋维持'],2]
  ],{succession,alliances,reform,alignment,causal,recovery,kingdomsHan,crossing,twinSources,conflictMap});


  const yearGap=(name,dates,events,meaning,q=1)=>['选取两份有日期的材料，拖动下方资料序号，核算相距年数，交叉核对事件与意义。横线按年份比例，相近年份可能挤在一起。间隔不代表因果关系。',[C('甲节点',events),R('乙资料序号',1,dates.length,q+1,'项'),C('跨度',['先后与间隔','对照说明'])],([a,t,k])=>{
    const b=t-1,lo=Math.min(...dates),hi=Math.max(...dates),x=i=>lo===hi?180:36+288*span(lo,dates[i])/span(lo,hi),earlier=+dates[a]<+dates[b],delta=span(dates[a],dates[b]);
    return [head(name,parchment)+line(36,102,324,102,rock,2)+
      repeat(dates.length,i=>line(x(i),95,x(i),109,rock,2))+line(x(a),102,x(b),102,teal,6)+
      repeat(2,j=>{const i=j?b:a,y=j?142:59;return line(x(i),102,x(i),j?128:73,j?clay:blue,2)+dot(x(i),102,6,j?clay:blue)+
        tag(180,y,label(j)+' · '+year(dates[i])+' · '+(k?meaning[i]:events[i]),309,j?peach:sky)})+
      track(1,b,dates.length-1,31,178,149)+words(264,184,delta?'相距 '+delta+' 年':'同一年度',142),
      events[a]+'（'+year(dates[a])+'）和'+events[b]+'（'+year(dates[b])+'）。'+(a===b?'选择了同一节点。':delta?(earlier?'甲在先':'乙在先')+'，相距 '+delta+' 年。':'同年还需比较月份或日期。')+
      (k?meaning[a]+'，'+meaning[b]+'。':'按同一纪年内的年份差求间隔。')];
  }];
  const snap=(name,dates,holders,states,q)=>['拖动档案窗口，切换到各期政治主体。再把参照时点锁定，比较两份记录的称谓与地位是否相同。节点按先后排列，不按间隔比例。',[R('查看第',1,dates.length,q,'项'),C('参照',dates),C('栏目',['主体','变化'],1)],([t,n,k])=>{
    const i=t-1,D=[n,i];
    return [split('参照 · '+dates[n],'当前 · '+dates[i])+repeat(2,j=>{const x=91+178*j,h=D[j];
      return gateHouse(x,102,1.11,j?clay:slate)+tag(x,124,k?states[h]:holders[h],157,j?mint:parchment)+seal(x+54,75,.66)})+
      track(0,i,dates.length-1,34,177,292),
      name+'。'+D.map(h=>dates[h]+' · '+(k?states[h]:holders[h])).join('，')+'。'+(n===i?'两侧同一时点。':holders[n]===holders[i]?'主体未变，具体政局可能变化。':'各期主体需分别标注。')];
  }];
  const kingdoms=q=>['选择年份，查看当时已成立的政权或政治称号。切换到都城视图，核对资料时点。按北方、西南与东南的相对位置表示，不画疆界。',[R('档案',1,q?3:4,2,'项'),C('核查',['政权','地点信息'])],([t,k])=>{
    const dates=q?[916,960,1038]:[220,221,222,229],p=q?[[204,56],[254,124],[78,94]]:[[180,57],[76,122],[286,127]],
      active=Math.min(t,3),z=q?['契丹政权','北宋','西夏']:['魏','蜀汉',t===3?'吴王':'吴'],places=q?['北方','开封','西北']:['洛阳','成都',t<4?'另查当时地点':'建业'];
    return [head(dates[t-1]+' 年 · '+(k?'地点':'政权记录'),grass)+path('M0 138Q80 63 169 98T360 81','none',water,16)+
      repeat(3,i=>{const [x,y]=p[i];return fade(i<active?1:.35,gateHouse(x,y+7,.62)+tag(x,y+26,i<active?k?places[i]:z[i]:'待后期',121))})+
      track(0,t-1,dates.length-1),
      dates[t-1]+' 年资料。'+(k?'可核地点 '+places.slice(0,active).join('、')+'。':'已见 '+z.slice(0,active).join('、')+'。')+(q?'契丹政权后来改称辽。':'称吴王与称帝迁都是不同节点。')];
  }];
  const successorLines=()=>['沿北魏分裂后的两支追踪直接承接。选择起点、展开后续变化。合流时先区分直接承接关系和后来统一。',[C('起点',['东魏','西魏']),R('阶段',0,3,1,'段')],([k,t])=>{
    const layers=[['东魏','西魏'],['北齐','北周']],p=(i,j)=>[125+i*103,59+82*j];
    return [board(parchment)+tag(43,100,'北魏',69)+repeat(2,j=>{
      const c=j===k?copper:slate;
      return line(70,100,...p(0,j),c)+line(...p(0,j),...p(1,j),c,3)+
        (t===3?line(...p(1,j),319,100,j?forest:slate,3):'')+repeat(2,i=>tap(0,j,fade(t>i?1:.33,focusTag(...p(i,j),76,layers[i][j],k===j))));
    })+(t===3?tag(318,100,'北周',74,mint):'')+words(180,22,['北魏','东西两支','分别承接','577 年合流'][t],245)+track(1,t,3),
      layers[0][k]+'一支。'+['北魏分裂前。','先分东魏和西魏。',layers[1][k]+'直接取代'+layers[0][k]+'。','北周灭北齐，北方重新统一。'][t]];
  }];
  const locationShift=(title,locations,period,clue,q)=>['对照两个时期的政治中心。移动时点，再切换地名和年代依据。图只显示所选两地的相对方位，古今地名要按对应记录核查。',[C('时期',period),C('标注',['地点','时点线索'])],([i,k])=>{
    const P=q?[[108,63],[252,132]]:[[184,61],[170,133]];
    return [board(grass)+north()+path('M0 104Q105 62 204 107T360 107','none',water,13)+
      (i?arrow(...P[0],...P[1],clay,3):'')+repeat(2,j=>tap(0,j,fade(j===i?1:.62,cityGate(...P[j],.73)+tag(P[j][0],P[j][1]+19,k?clue[j]:locations[j],149,j===i?navy:paper,j===i?paper:ink))))+
      words(180,186,title+' · '+period[i],325),
      period[i]+'，'+locations[i]+'。'+(k?clue[i]+'。':'地点应配合时期记录，不能只依据后来的地图。')];
  }];
  const fiveHouses=()=>['沿中原政权的先后顺序移动，再叠加同时期其他地区的记录。分区示意只表示并存关系，不表示每个地方政权都延续整个时期。',[R('中原次序',1,5,2,'项'),C('图层',['仅中原','同时期其他地区'],1)],([n,k])=>{
    const v=['后梁','后唐','后晋','后汉','后周'];
    return [head('907 年后 · 中原先后与各地并存')+repeat(5,i=>blockLabel(0,i+1,n,42+i*69,66,v[i],65))+
      fade(k?1:.19,rect(17,91,326,62,parchment,4)+repeat(3,j=>gateHouse(61+120*j,132,.72))+words(179,147,'南方各地和山西一带',253))+
      track(0,n-1,4,42,179,276),
      '中原第 '+n+' 项是'+v[n-1]+'。'+(k?'十国在这一时期先后出现，要与五代并行看。':'单看中原不能推出全国同时统一。')];
  }];
  const negotiation=(title,roles,actions,notes,q)=>['交换观察方，沿双向箭头检查实际关系。切换到“对读”，将双方行为放在一起，不能把单向记录解释成完全一致的理解。',[C('观察方',roles,q),C('记录',['此方','对读'])],([n,k])=>[
    head(title,parchment)+repeat(2,i=>{
      const x=55+i*250,y=i?129:69;
      return tap(0,i,gateHouse(x,105,1.18,n===i?clay:slate)+focusTag(x,139,98,roles[i],n===i))+
        fade(k||n===i?1:.18,arrow(i?248:112,y,i?112:248,y,i?deep:clay,3)+tag(180,y-18,actions[i],142));
    })+words(180,181,k?'两方记录并读':'仅突出一方',240),
    (k?roles.map((party,i)=>party+' · '+actions[i]).join('，'):roles[n]+' · '+actions[n])+'。从'+roles[n]+'看，'+notes[n]+'。']];
  const fiscal=()=>['设定十份公共收入。改变长期支出与新增军费，比较本期缺口与未发生新增支出时的账面差额。均为练习数值，不替代清代实际财政数字。',[R('原支出',6,12,11,'份'),R('新增支出',0,6,3,'份'),C('比较',['原账','合账'],1)],([a,b,k])=>{
    const n=a+k*b;
    return [head('支出与财政压力')+line(208,43,208,151,rose,2,'4 3')+
      repeat(18,i=>rect(24+i*18.5,66,15,36,i>=n?fog:i<a?sand:clay,3))+words(178,137,'十份收入 · 当前支出 '+n,295)+track(1,b,6),
      '原支出 '+a+'，新增 '+b+'。按'+(k?'合计':'原账')+'计算，收入减支出为 '+(10-n)+' 份。支出增加会加重已经存在的缺口。'];
  }];
  register([
    ["history.r847.035","王莽改制与两汉之间的新朝","公元9年王莽建立新朝，西汉结束。王莽改变土地和货币等制度，政令屡变，社会矛盾激化。新朝在起义中灭亡，25年刘秀建立东汉。",'snap','两汉之际',['9年','新朝时期','25年'],['新朝','新朝','东汉'],['王莽代汉','改土地货币制度','刘秀建立东汉'],2],
    ["history.three-kingdoms-overlap-map","用三国时间轴和都城识别魏蜀吴并立","220年曹丕称帝，魏都洛阳。221年刘备在成都称帝，史称蜀汉。孙权于222年称吴王，229年称帝并迁都建业。三国先后建立，随后长期并立。",'kingdoms',0],
    ["history.western-jin-unification-and-fragility","把西晋建立、统一与衰亡区分为三个阶段","266年司马炎取代魏，建立西晋。280年西晋灭吴，完成统一。八王之乱严重削弱国力，316年西晋灭亡，短暂的统一局面结束。",'yearGap','西晋三阶段',['266','280','316'],['建立','统一','灭亡'],['取代魏','灭吴','西晋结束'],1],
    ["history.eastern-jin-map-snapshot","给东晋形势图的都城信息标注有效时点","317年司马睿在建康重建晋政权，史称东晋。420年刘裕代晋建宋。此后宋、齐、梁、陈四朝相继统治南方，都以建康为都城，合称南朝。",'snap','建康与南朝',['317年','420年','此后'],['东晋','刘宋','南朝'],['建康重建晋政权','刘裕代晋','宋齐梁陈相继'],2],
    ["history.northern-wei-from-unification-to-luoyang","用北魏统一北方与迁都洛阳解释政治中心变化","北魏于439年统一北方，当时都城在平城，今山西大同。后来孝文帝迁都洛阳，政治中心进一步靠近中原腹地。迁都图要同时标出新旧都城。",'locationShift','北魏迁都',['平城','洛阳'],['统一北方时','迁都后'],['439年','孝文帝时期'],0],
    ["history.northern-successor-branches","沿北朝政权示意图分支确认直接承接关系","北魏分裂为东魏和西魏。东魏后来被北齐取代，西魏被北周取代。577年北周灭北齐，北方重新统一，为隋朝统一全国创造了条件。",'successorLines','北魏'],
    ["history.sui-foundation-unification-timeline","区分隋建国和隋统一全国","581年杨坚取代北周，建立隋朝，定都长安，南方还有陈朝。589年隋军灭陈，结束长期分裂，重新统一全国。",'yearGap','隋朝建立与统一',['581','589'],['隋建立','灭陈'],['取代北周','全国统一'],1],
    ["history.early-tang-founding-and-zhenguan","区分唐朝建立与贞观政策的历史阶段","618年李渊建立唐朝，定都长安。唐太宗李世民吸取隋亡教训，重视纳谏、任用贤才、减轻农民负担，贞观年间政治较为清明，经济逐步恢复。",'alignment','唐初两阶段','唐朝建立','贞观时期',['李渊建唐','定都长安'],['太宗重用贤才','经济恢复'],'唐朝前期','建国和治世有别'],
    ["history.r845.003","武则天与唐朝前期的发展","690年，武则天称帝，改国号为周。她重视选拔人才，发展科举，鼓励农业生产。705年唐朝国号恢复。她的统治处在贞观之治与开元盛世之间。",'snap','武则天与唐朝',['早期','690年','705年'],['唐','周','唐'],['贞观之治','武则天称帝','恢复唐国号'],2],
    ["history.tang-overview-turn","在唐朝概述里找出转折与结局","755年爆发的安史之乱使唐朝由盛转衰。此后藩镇割据，晚唐赋役沉重，农民起义冲击统治。907年唐朝灭亡，转折与亡国相隔一个多世纪。",'yearGap','唐朝由盛转衰',['755','875','907'],['安史之乱','黄巢起义','唐亡'],['转折','冲击统治','王朝结束'],2],
    ["history.r848.017","黄巢起义与唐末统治危机","晚唐宦官专权，藩镇割据加剧，朝廷对地方的控制减弱。沉重的赋役遇上连年灾荒，使许多农民陷入困境。875年黄巢参加并领导农民起义。起义军后来攻入长安，给唐朝统治以沉重打击。",'causal','唐末危机','藩镇割据','赋役和灾荒','黄巢起义','统治控制减弱与农民生活困苦共同作用',0],
    ["history.late-tang-to-five-dynasties-map","用并行年表理解唐亡与五代十国","907年朱温建立后梁，唐朝灭亡。中原先后经历后梁、后唐、后晋、后汉、后周，合称五代。与此同时南方各地和北方的山西地区先后出现十个割据政权。",'fiveHouses','五代'],
    ["history.liao-xixia-northern-song-coexistence","用并行年表和地图定位辽、西夏、北宋","916年耶律阿保机建立契丹政权，后来改称辽。1038年元昊称帝，建立西夏。辽居北方，西夏位于西北，二者曾同时与北宋并立。",'kingdoms',1],
    ["history.song-foundation-and-reunification-scope","区分北宋建立、局部统一与其他政权并立","960年赵匡胤发动陈桥兵变，建立宋朝，定都开封，史称北宋。宋初陆续消灭南方割据政权和北汉，结束五代十国的分裂局面，北方仍有辽等政权。",'snap','宋初的政治范围',['960年','宋初','此后'],['北宋','北宋','多个政权'],['北宋建立','结束五代十国','辽等政权仍存'],2],
    ["history.r848.025","宋夏和议与岁赐","西夏建立后与北宋多次交战，双方都承受沉重负担。1044年宋夏议和，元昊向宋称臣，宋每年给西夏钱物，称为岁赐。此后双方仍有战事，但关系相对稳定。",'negotiation','宋夏和议',['宋','西夏'],['岁赐钱物','元昊称臣'],['岁赐按年给付','称臣不等于政权消失'],0],
    ["history.jin-foundation-jingkang-and-southern-song","串起金建立、北宋灭亡与南宋形成","女真族建立金后南下，1127年金军掳走宋徽宗、宋钦宗，北宋灭亡。同年赵构建立南宋，后来定都临安。北宋的都城开封与南宋的临安要分期标注。",'songShift','两宋'],
    ["history.mongol-unification-yuan-and-southern-song","按时序区分蒙古统一、元建国与全国统一","1206年铁木真统一蒙古各部，建立蒙古政权。1271年忽必烈定国号为元。元军1276年攻占临安，1279年击败南宋残部，完成全国统一。",'yearGap','从蒙古到元',['1206','1271','1276','1279'],['蒙古政权','定国号','攻占临安','完成统一'],['统一蒙古各部','定国号为元','都城失守','南宋残部败亡'],3],
    ["history.yuan-capital-next-year","用“次年”定位元定都大都的年份","忽必烈于1260年继承汗位，1271年定国号为大元，次年即1272年定都大都，今北京。继承汗位、确定国号和确立都城是三个不同的政治步骤。",'nextYear','年份'],
    ["history.r845.008","明朝的建立与李自成攻入北京","1368年，朱元璋在应天府称帝，建立明朝。明末政治腐败，赋税负担沉重，又遇连年灾荒，农民起义兴起。1644年，李自成率军攻入北京，明朝灭亡。",'yearGap','明朝的始末',['1368','1644'],['称帝','攻入北京'],['朱元璋建明','李自成进京'],1],
    ["history.ming-code-revisions","为《大明律》区分着手制订和正式颁行","朱元璋在建立明朝之前已着手制订法律。明律参考唐律并多次修订，洪武三十年即1397年颁行定本。研究法律的沿革，可以对读各版条文，辨认继承和改动的内容。",'twinSources','明律版本',['修订记录','定本颁行'],['建明前着手','1397年'],['编纂过程','颁行定本'],1],
    ["history.r844.006","从后金建立到清军入关","1616年，努尔哈赤建立后金。1636年，皇太极改国号为大清。1644年，李自成率军攻入北京，明朝灭亡，同年清军入关，随后清朝迁都北京。",'snap','清初三阶段',['1616年','1636年','1644年'],['后金','清','清'],['努尔哈赤建国','皇太极改国号','清军入关'],2],
    ["history.r848.023","白莲教起义与清朝财政危机","清朝中期，部分地区土地兼并严重，失去生计的农民加入白莲教。1796年起义爆发，清政府长期用兵，军费开支加重了原有财政困难，进一步削弱国力。",'fiscal','财政'],
    ["history.zheng-he-voyages-routes-and-exchange","用路线和记录理解郑和下西洋的交往范围","1405至1433年，郑和多次率船队远航，经过东南亚和印度洋沿岸，最远到达非洲东海岸等地。各次停靠的港口要分别核对航行记录。",'crossing','郑和下西洋',['东南亚','印度洋','非洲东岸'],['船队经过','沿岸交往','抵达记录'],3],
    ["history.r847.019","雅克萨之战与《尼布楚条约》","康熙时期，清军在雅克萨反击沙俄侵略。1689年中俄双方经过谈判签订《尼布楚条约》，以条约形式划定两国东段边界。作战与议界先后相接。",'twinSources','雅克萨与议界',['战事记录','尼布楚条约'],['康熙时期','1689年'],['反击侵略','议定东段界线'],1],
    ["history.qing-overview-categories","按主题重排清代导读的三个节点","1689年，清朝与俄国签订《尼布楚条约》，议定两国东段边界。1757年，清廷规定西洋商船集中到广州通商。前者处理陆地边界问题，后者限制海上通商口岸。",'yearGap','清代对外关系',['1689','1757'],['议定边界','限口通商'],['陆地边界','海上贸易'],1],
    ["history.r848.024","马戛尔尼使团来华与清朝对外观念","1793年，英国使臣马戛尔尼在承德觐见乾隆皇帝。英方希望扩大对华贸易，清廷把使团来访纳入朝贡礼仪。双方对交往性质和目的理解不同，使团未能实现预期目标。",'negotiation','使团来华',['英方','清廷'],['扩大贸易','朝贡礼仪'],['意在扩大贸易','纳入传统礼仪'],1],
    ["history.zheng-chenggong-and-taiwan-recovery","区分荷兰侵占台湾和郑成功收复台湾的史事","明末荷兰殖民者侵占台湾。1661年郑成功率军渡海进攻荷军，1662年荷兰殖民者投降，郑成功收复台湾。渡海作战与完成收复分属两个年份。",'yearGap','渡海和收复台湾',['1661','1662'],['渡海','收复'],['郑成功率军渡海','荷兰殖民者投降'],1],
    ["history.qing-taiwan-unification-and-administration","按时序辨认清朝统一台湾、设府与建省","1683年清军进入台湾，清朝统一台湾。1684年清廷设置台湾府，隶属福建省。作为后续变化，1885年清政府决定在台湾建省。读某一年的行政区划图时，不能把设府时的隶属关系沿用到整个清代。",'snap','清代台湾治理',['1683年','1684年','1885年'],['清朝','台湾府','建省决定'],['统一台湾','隶属福建','决定建省'],2],
    ["history.qing-northwest-governance-and-yili","用不同地区与机构解释清朝巩固西北边疆","乾隆时期清廷平定大小和卓叛乱后，于1762年设置伊犁将军，统辖新疆地区的军政事务。平定叛乱与此后设官驻军分别解决恢复秩序和长期治理的问题。",'alignment','西北治理','平定叛乱','设置伊犁将军',['平定叛乱','恢复秩序'],['设置职官','军政管理'],'西北边疆','恢复秩序与长期治理各有任务'],
    ["history.r844.007","清朝册封与设置驻藏大臣","清朝中央政府先后册封达赖和班禅。1727年，清朝开始设置驻藏大臣，代表中央政府在西藏地方履行职责。册封和派驻官员体现了不同的治理措施。",'alignment','中央和西藏','册封','驻藏大臣',['册封达赖班禅','确认地位'],['1727年设官','代表中央驻地'],'治理措施','区分名号和派驻'],
    ["history.r847.021","土尔扈特部东归","1771年，渥巴锡率领蒙古族土尔扈特部从伏尔加河下游一带东归，历尽艰险回到祖国，受到清政府接待和安置。迁徙路线与到达后的安置分别反映行程和治理。",'movement','土尔扈特部东归',['1771年','抵达后'],['土尔扈特部','清政府'],['伏尔加河下游','祖国'],['启程东归','接待安置'],1]
  ],{snap,kingdoms,yearGap,locationShift,successorLines,alignment,causal,fiveHouses,negotiation,songShift,nextYear,twinSources,fiscal,crossing,movement});


  const empireCapital=()=>['点击城区、皇城、宫城三层，切换南北中轴线和城门位置。城域的相互包含按教材关系绘制，图形与城门间距不按实测比例。',[C('层次',['北京城','皇城','宫城'],1),C('叠加',['城门','中轴线'],1)],([k,h])=>[
    board(parchment)+tap(0,0,rect(18,19,196,165,k===0?sand:fog,2,earth,2))+tap(0,1,rect(52,42,126,107,k===1?sand:ivory,2,ochre,2))+
      tap(0,2,rect(74,56,82,76,k===2?sand:paper,2,clay,2))+gateHouse(115,106,.88)+
      repeat(3,i=>gateHouse(115,142+21*i,.44))+(h?arrow(115,188,115,13,rose,3):'')+
      north(318,30)+repeat(3,i=>blockLabel(0,i,k,286,73+39*i,['北京城','皇城','宫城'][i],119)),
    ['北京城包含皇城。','皇城位于城内，包含宫城。','紫禁城就是宫城。'][k]+(h?'沿南北中轴观察主要建筑。':'城域不能由单一城门代表。')]];
  register([
    ["history.r847.009","明成祖迁都与北京城的中轴布局","明成祖营建北京，1421年正式迁都。北京城以南北中轴线组织重要建筑，宫城即紫禁城，位于皇城内。城市空间反映了当时的礼制和皇权。",'empireCapital','城域']
  ],{empireCapital});


  const postRecord=(title,event,q)=>['把事件、记录形成和公开发表分开。设事件发生在某月第 3 日，调节整理材料和出版所需的天数。这是演示日期关系的虚构日历，不代表实际史事日期。',[R('整理',0,8,q,'日'),R('付印后等待',0,8,4,'日'),C('读取',['事件','记录','刊出'])],([a,b,k])=>{
    const v=[3,3+a,3+a+b],names=['事件','记录','刊出'];
    return [head(title,parchment)+frame(26,45,224,132,7,3)+repeat(21,i=>{
      const x=42+i%7*32,y=67+Math.floor(i/7)*44;
      return (v.includes(i+1)?dot(x,y,14,v[k]===i+1?navy:sand):'')+words(x,y+5,i+1,26,v[k]===i+1?paper:ink);
    })+repeat(3,i=>blockLabel(2,i,k,303,65+44*i,names[i],88)),
      event+'。示例'+names[k]+'在第 '+v[k]+' 日，距事件 '+(v[k]-3)+' 日。刊出比事件晚 '+(a+b)+' 日。材料中另有现场日期时，不能用刊期覆盖。'];
  }];
  const ports=()=>['把1842年《南京条约》的五处通商口岸按沿海相对次序展开，切换割地条款，再选名称核对。左为陆侧，右为海侧，地名间距与岸线不按比例。',[R('考察点',1,6,2,'处'),C('图层',['通商','领土','叠加'],2)],([t,h])=>{
    const names=['上海','宁波','福州','厦门','广州','香港岛'];
    return [board(water)+path('M0 0H241L232 42L210 75L207 118L143 157L0 174Z',grass,forest)+north()+
      repeat(6,i=>{
        const y=17+i*29,x=[239,230,211,206,162,180][i];
        return tap(0,i+1,tag(76,y,names[i],111,t===i+1?navy:paper,t===i+1?paper:ink)+line(133,y,x,y,slate,1)+
          fade(h===2||i===5&&h||!h&&i<5?1:.23,i===5?rect(x-8,y-8,16,16,clay,2):dot(x,y,8,deep,paper)));
      })+tag(272,121,'● 通商',88)+tag(266,157,'■ 割地',88)+track(0,t-1,5,41,186,278),
      names[t-1]+'属于'+(t===6?'割地条款。':'开辟通商口岸。')+['此层突出五处口岸。','此层突出领土主权受损。','圆形与方形必须分开读。'][h]];
  }];
  const agreement=(title,names,terms,scopes,q)=>['点击条约或措施，移动下方检索位置，查明各条涉及的权利。将范围相近的项目并排，核对是否来自同一项记录。只示意教材所列部分。',[C('查证',names,q),R('对照第',1,3,2,'项'),C('查看',['条文要点','涉及事项'])],([k,n,t])=>{
    const i=n-1;
    return [head(title,parchment)+repeat(3,j=>{
      const x=61+119*j;
      return tap(0,j,slip(x-55,46,109,96,j===k)+words(x,74,names[j],94,earth)+
        words(x,106,t?scopes[j]:terms[j],95)+(j===i?seal(x+27,126,.61):''));
    })+track(1,n-1,2,61,179,238),
      names[k]+' · '+(t?scopes[k]:terms[k])+'。'+(i===k?'当前核对同一项目。':'对照 '+names[i]+' · '+(t?scopes[i]:terms[i])+'。')+'条约中的不同权利应逐项注明。'];
  }];
  const layersSite=(name,site,artifact,era,q)=>['模拟在现场核对遗存。切换外观、历史记载和保管记录，划动分界查看示意的前后变化。插图不是原貌复原，不能据图统计真实数量。',[R('后期覆盖',0,8,q,'格'),C('依据',['仅外观','事件记录','保管记录'])],([n,k])=>[
    head(name,parchment)+line(20,139,343,139,rock,5)+repeat(8,i=>{
      const x=35+41*i;
      return i<n?rect(x-12,126-(i%3)*8,24,12+(i%3)*8,sandstone,2,rock):temple(x,135,.55);
    })+line(15+41*n,48,15+41*n,145,copper,3)+tag(175,63,['现场观察',era,artifact][k],241)+track(0,n,8,20,181,320),
    site+'。后期图显示 '+n+' 格。'+['现有外观只能提供现状线索。',era+'的记载有助核对事件与责任方。',artifact+'需另查来源、去向及登记。'][k]]];
  const riverBand=()=>['在南北方向的练习带中选择界标。打开两条界标之间的陆地范围，再对照条约年代。图中只画相对方位，未描摹边界或面积。',[R('从北向南',1,5,3,'带'),C('资料',['只看地形','1858 年条约'])],([t,k])=>[
    board(grass)+repeat(6,i=>ridge(35+i*57,72,.74))+
      fade(k?.68:.08,rect(0,76,360,50,amber,1))+path('M0 139Q57 113 138 133T344 130','none',deep,10)+
      tag(175,21,'外兴安岭',140)+tag(177,157,'黑龙江',129)+north()+pin(41,18+t*27)+grip(315,18+t*27,0,27,true),
    '观察带 '+t+'。'+(t<3?'北侧靠近外兴安岭。':t<4?'在山脉以南、黑龙江以北的示意带。':'靠近或越过黑龙江。')+(k?'《瑷珲条约》涉及这两处界标之间的大片领土。':'地形图本身不记录条约条款。')]];
  const riverCity=()=>['把事件与旧名对齐，再切换现名。横线表示路线联系，不是航行距离。检查名称改变后独立地点数是否改变。',[C('事件',['金田起义','攻占南京','定都天京']),C('注记',['历史名称','现名对照'])],([t,k])=>[
    head(t?'1853 年':'1851 年',grass)+
      path('M31 126Q90 162 182 113T333 66','none',water,19)+arrow(81,133,259,90,deep,3)+
      gateHouse(68,128)+cityGate(274,94)+pin(t?274:68,t?93:125)+
      tag(66,157,'广西金田',109)+tag(279,123,k?'今南京':t===2?'天京':'南京',131)+
      words(185,187,t===2?'天京与南京同城':'查起点与终点',265),
    ['1851 年金田起义。','1853 年攻占南京。','南京改称天京并定都。'][t]+(k?'按今名对照，两地共两个点。':'旧名变化不要另加一个点。')]];
  const branchRoads=(name,origin,places,goals,results,q)=>['从同一起点展开两支，切换目标和结果，再点选任一分支。箭头只表示两条历史线索，不能用长度估算路程或时间。',[C('查看',places,q),C('资料',['起点','发展方向','后续结果'],2)],([i,k])=>[
    head(name,parchment)+tag(68,101,origin,108,navy,paper)+repeat(2,j=>{
      const y=66+j*78;
      return arrow(124,101,190,y,j===i?clay:slate,j===i?4:2)+tap(0,j,slip(195,y-29,150,58,i===j)+
        words(272,y-6,places[j],132,earth)+words(272,y+17,k===2?results[j]:k===1?goals[j]:origin,130));
    }),(k?places[i]+' · '+(k===1?goals[i]:results[i]):origin+'的'+places[i]+'线索')+'。两支结论分别核对。']];
  const policyLife=(title,events,evidence,notes,q)=>['按公布、执行、后续分别查材料。拖动调查截止位置，切换到较早档案，检验当时是否已有足够记录支持后来的结论。',[R('资料截至',1,3,q,'段'),C('核对',events,1),C('显示',['材料种类','记录内容'])],([n,k,t])=>{
    const y=i=>61+41*i;
    return [head(title,parchment)+repeat(3,i=>blockLabel(1,i,k,68,y(i),events[i],115)+
      line(126,y(i),170,y(i),i<n?teal:slate,2,'5 3')+tap(0,i+1,tag(253,y(i),i<n?t?notes[i]:evidence[i]:'尚未展开',179,i<n?mint:fog)))+
      track(0,n-1,2,67,181,225),
      '已查 '+n+' 组，'+events[k]+'。'+(t?'查内容。':'查来源。')+(k>=n?'该组尚不可用。':(t?notes[k]:evidence[k])+'。')+'举措公布不等于各地都已实行。'];
  }];
  const losses=()=>['用示例藏书记录比较战前、现存和已核实散失三类数值。资料不全时，不把所有暂缺都列为已毁。格子代表册数，不表示真实损失量。',[R('战前清单',10,20,16,'册'),R('现藏',0,10,7,'册'),R('核实散失',0,10,4,'册')],([a,b,c])=>{
    const m=a-b-c;
    return [head('馆藏逐册核对',parchment)+repeat(20,i=>{
      const x=23+i%10*32,y=i<10?50:104;
      return rect(x,y,23,43,i>=a?fog:i<b?teal:i<b+c?clay:paper,2,slate)+line(x+5,y+4,x+5,y+38,ivory,1)+(i<a&&i>=b+c?words(x+13,y+26,'?',19):'');
    })+tag(180,174,m<0?'数据冲突':'暂缺去向 '+m+' 册',215,m<0?peach:paper),
      '战前 '+a+'，现藏 '+b+'，已核散失 '+c+'。'+(m<0?'合计超过战前数，检查重复。':'还有 '+m+' 册去向待核。')];
  }];
  register([
    ["history.lin-zexu-and-humen-public-ban","定位林则徐禁烟和虎门销烟的历史作用","1839年林则徐在虎门主持销毁收缴的鸦片，表明中国人民反抗鸦片侵略的决心。英国为打开中国市场，借口中国禁烟，于1840年发动鸦片战争。",'alignment','虎门禁烟和战争','中国禁烟','英国开战',['销毁鸦片','反抗侵略'],['借禁烟为口实','1840年开战'],'时间相近','需区分借口与扩大市场的目的'],
    ["history.first-opium-war-course-and-outcome","按战争、抗争与议约顺序定位第一次鸦片战争","1841年，广州三元里等地民众自发组织起来抗击英军。1842年，陈化成率军坚守吴淞炮台，战斗中牺牲。不同身份的人奋起抵抗，清政府战败后仍被迫签订《南京条约》。",'movement','第一次鸦片战争',['1841年','1842年','同年'],['民众','陈化成','清政府'],['三元里','吴淞','南京'],['抗英','坚守牺牲','被迫议约'],2],
    ["history.nanjing-treaty-and-scope-of-sovereignty","从《南京条约》条款说明主权受到的损害","1842年《南京条约》规定割让香港岛给英国，另开广州、福州、厦门、宁波、上海五处通商口岸。五口开放通商与割让领土的性质不同。",'ports','通商'],
    ["history.r847.041","五口通商后列强取得的额外特权","《南京条约》签订后，英国通过《虎门条约》等取得领事裁判权、片面最惠国待遇等特权。1844年，美、法又分别迫使清政府签订《望厦条约》《黄埔条约》，扩大了列强在华特权。",'agreement','额外特权',['英国','美国','法国'],['虎门条约','望厦条约','黄埔条约'],['领事裁判等','扩大在华特权','扩大在华特权'],0],
    ["history.r848.027","第二次鸦片战争的扩张要求与出兵借口","鸦片战争后，西方列强试图通过修约扩大在华特权，遭清政府拒绝。1856年，英国借“亚罗号事件”发动第二次鸦片战争。法国借“马神甫事件”参战。两国借用的事件不同，扩大权益的企图相近。",'alignment','扩张要求与借口','英国','法国',['亚罗号事件','发动战争'],['马神甫事件','参战'],'扩大权益','直接借口不同'],
    ["history.yuanmingyuan-destruction-and-material-evidence","用遗址和文献理解圆明园劫掠与焚毁","1856年至1860年，英法为进一步打开中国市场发动第二次鸦片战争。1860年英法联军侵入北京，劫掠并焚毁圆明园，造成严重的文化损失。",'layersSite','圆明园遗址','北京圆明园','流失文物','1860年',5],
    ["history.r847.043","《天津条约》和《北京条约》扩大通商","1858年，清政府被迫签订《天津条约》，增开通商口岸，允许外国公使进驻北京等。1860年，中英、中法《北京条约》确认相关条约有效，又增开天津为商埠。",'twinSources','扩大通商',['天津条约','北京条约'],['1858年','1860年'],['增开口岸等','又增开天津'],0],
    ["history.china-modern-ledger-renaming","用城名变更衔接金田起义和定都天京","1851年洪秀全在广西金田发动起义，建号太平天国。1853年太平军攻占南京，改称天京并在此定都。南京与天京指同一座城市。",'riverCity','金田天京'],
    ["history.r848.028","太平天国北伐和西征的不同结果","定都天京后，太平天国于1853年展开北伐和西征。北伐军一度逼近天津，后来失败。西征取得重要胜利，扩大了太平天国的控制范围，巩固了天京上游的形势。",'branchRoads','北伐和西征','天京',['北伐','西征'],['北向天津','向西推进'],['后失败','扩大控制范围'],0],
    ["history.taiping-tianjing-crisis-and-fall","把天京事变和太平天国失败区分为两个阶段","1856年，太平天国内部发生天京事变，领导力量遭到严重削弱，运动由盛转衰。此后又受到清军和外国势力的镇压，1864年天京陷落，太平天国运动失败。",'yearGap','太平天国',['1856','1864'],['天京事变','天京陷落'],['由盛转衰','运动失败'],1],
    ["history.r846.013","沙俄侵占中国北方领土","第二次鸦片战争前后，沙俄趁清政府陷入危机，强迫其签订一系列不平等条约。1858年中俄《瑷珲条约》使中国失去黑龙江以北、外兴安岭以南的大片领土。",'riverBand','领土'],
    ["history.distinguish-occupation-marking-from-later-treaty-scope-on-an-ili-map","分开伊犁历史地图的占领范围与后来交涉结果","1871年俄军占领伊犁。经过交涉，清政府于1881年与俄国签订条约，收回伊犁大部分地区。占领图描述的是当时的控制范围，后来的界线要看条约和附图。",'twinSources','伊犁交涉',['占领记录','条约附图'],['1871年','1881年'],['当时控制','交涉结果'],1],
    ["history.social-records-province-proposal","区分新疆建省建议与实际建置的史料","19世纪70年代，左宗棠率军收复被阿古柏侵占的新疆大部地区，并主张建省。1884年，清政府在新疆设立行省，加强了对西北边疆的治理。",'twinSources','新疆建省',['建省意见','建置记录'],['19世纪70年代','1884年'],['提出建议','正式设立'],0],
    ["history.sino-french-war-local-results-and-diplomacy","区分中法战争的地区战况与最后议约","1885年，冯子材等在镇南关击退法军。清政府随后仍与法国议和，在《中法新约》中承认法国与越南所订条约。边境战场的胜利没有阻止清政府在议约中让步。",'alignment','中法战争','镇南关战事','中法议约',['击退法军','局部胜利'],['清政府议和','议约让步'],'发生在1885年','战场结果不同于议约后果'],
    ["history.r847.045","从日本侵台到台湾军民抗日","1874年日军侵入台湾，经交涉撤兵。1895年《马关条约》强迫清政府割让台湾全岛及所有附属各岛屿等，台湾军民奋起抵抗，刘永福领导的黑旗军也参加了斗争。",'yearGap','日本侵台与抵抗',['1874','1895'],['侵台','割台抗争'],['交涉后撤军','军民奋起抵抗'],1],
    ["history.r847.047","葡萄牙在澳门的居留和殖民管治","明代葡萄牙人获准在澳门居留。鸦片战争后，葡萄牙逐步扩大侵占，1887年迫使清政府签订《中葡和好通商条约》，取得长期居住和管理澳门的特权。",'snap','澳门居留与管治',['明代','鸦片战争后','1887年'],['葡萄牙人','葡萄牙','葡萄牙'],['获准居留','逐步扩大侵占','取得管治特权'],3],
    ["history.jiawu-war-origins-and-chronology","用朝鲜局势和战争时序理解甲午中日战争","1894年日本借朝鲜局势出兵，发动甲午中日战争。清军在黄海、威海卫等处作战失利。1895年清政府被迫签订《马关条约》，割让台湾全岛及附属各岛屿、澎湖列岛等，民族危机加深。",'conflictMap','甲午战争',['日本','清军','清政府'],['朝鲜局势','黄海等地','马关'],['1894年开战','战事失利','1895年被迫签约'],2],
    ["history.r848.029","黄海海战与制海权的变化","1894年，北洋舰队与日本联合舰队在黄海激战，邓世昌指挥致远舰奋勇作战。战后李鸿章命北洋舰队退守威海卫，限制出海迎敌，日本由此获得海上行动的主动权。",'movement','黄海海战',['1894年','战后','其后'],['北洋舰队','李鸿章','日本'],['黄海','威海卫','海上'],['海上作战','命令退守','获得主动'],1],
    ["history.social-records-newspaper-dates","以旅顺史料区分事件发生日与报道刊载日","甲午中日战争期间，日军于1894年11月攻占旅顺，随后大肆屠杀居民。见闻发生、记者写稿和报纸刊出可能分属不同日期，复原事件经过应以报道中具体叙述的时间为准。",'postRecord','旅顺见闻与刊载','旅顺事件资料',3],
    ["history.self-strengthening-education-and-new-services","用学校、译书和运输电报辨认洋务运动的人才建设","1862年，清政府创办京师同文馆，最初以培养外语翻译人才为主，后来增设自然科学等课程。兴办新式学校为近代外交和洋务事业培养了人才。",'policyLife','京师同文馆',['创办','教学','课程发展'],['设立档案','课程材料','增设科目'],['1862年创办','培养翻译','自然科学等'],3],
    ["history.distinguish-kangs-first-reform-memorial-copy-from-the-joint-petition","用署名、年份和图注区分康有为两次上书","1888年，康有为第一次上书要求变法，未能上达。1895年《马关条约》签订后，康有为、梁启超等联合在京应试的举人发起公车上书，要求拒和、变法。两次活动的背景和参与范围不同。",'twinSources','康有为两次上书',['初次上书','公车上书'],['1888年','1895年'],['个人上书','联合举人'],1],
    ["history.social-records-reform-context","对照年表与单元导语解释维新变法的时代背景","1895年《马关条约》签订的消息传到北京，康有为、梁启超等组织举人上书，要求拒和、迁都、变法。此后维新派办报、组织学会，推动变法主张传播。",'causal','维新主张传播','民族危机加深','马关条约消息','联合上书','此后办报和兴办学会扩大了主张的传播',1],
    ["history.hundred-days-reform-measures-and-reversal","区分百日维新的颁布措施、执行与中断","1898年戊戌变法期间，光绪帝颁布兴办学堂等新政。戊戌政变使百日维新中断，京师大学堂得以保留。考察变法影响，要分别看法令、实施和后续变化。",'policyLife','百日维新',['颁布','执行','后续'],['新政诏令','办学记录','留存档案'],['提出兴办学堂','查实际办学','京师大学堂保留'],1],
    ["history.r846.015","戊戌政变与维新措施的命运","1898年，光绪帝颁布变法诏令。慈禧太后等发动政变，光绪帝遭到囚禁，谭嗣同等六人遇害。新政措施大多被废除，维新思想却继续产生影响。",'alignment','戊戌政变','制度措施','思想传播',['新政中断','大多废除'],['变法主张','继续产生影响'],'政变后的变化','制度和思想不能混为一谈'],
    ["history.trace-imperial-university-reopening-and-distinguish-its-successor-branches","用制度沿革和匾额区分大学堂复校、扩科与后续分支","京师大学堂在戊戌变法期间创办，1902年复校后逐渐增设学科。后来大学堂改名为北京大学，原有的师范馆则逐步发展为北京师范大学。",'branchRoads','京师大学堂沿革','大学堂',['学校改名','师范馆'],['复校与扩科','逐步发展'],['北京大学','北京师范大学'],1],
    ["history.late-qing-new-policies-and-constitutional-preparations","区分清末新政措施与预备立宪","1905年清政府在清末新政期间宣布废除科举，次年宣布预备立宪。科举停办改变了人才选拔途径，新式教育如何扩大还要观察学校和入学人数的变化。",'yearGap','清末制度变动',['1905','1906'],['废除科举','预备立宪'],['选拔途径变化','政治制度议题'],1],
    ["history.boxer-movement-social-context-and-limits","在历史语境中辨认义和团的反帝行动和局限","19世纪末列强侵略加剧，义和团以“扶清灭洋”为口号开展反帝斗争。1900年八国联军侵华，义和团和部分清军奋起抵抗。运动也有盲目排外等局限。",'alignment','义和团运动','反帝斗争','认识局限',['抵抗侵略','展现抗争'],['盲目排外','认识局限'],'同一运动','评价要同时看到两面'],
    ["history.china-modern-ledger-loss","用文献流失实例解释文化损失的统计边界","1900年八国联军侵占北京，大量珍贵文物和典籍遭到劫掠，《永乐大典》也有卷册在战乱中散失。现存失物清单可帮助核实具体卷册，全部损失还需结合战前藏书记录。",'losses','典籍'],
    ["history.boxer-protocol-powers-and-burdens","用《辛丑条约》说明赔款、使馆区及驻兵等限制","1901年签订的《辛丑条约》除巨额赔款外，还划定北京东交民巷使馆区，允许各国派兵驻守北京至山海关铁路沿线要地，严重损害中国主权。",'agreement','辛丑条约',['赔款','使馆区','驻兵'],['巨额赔款','东交民巷','沿线要地'],['财政','主权','军事'],1]
  ],{alignment,movement,ports,agreement,layersSite,twinSources,riverCity,branchRoads,yearGap,riverBand,snap,conflictMap,postRecord,policyLife,causal,losses});


  const promises=(title,exercise,events,q)=>['把诏令、誓词或公开文件与执行材料分开。按住时间轴查看资料能覆盖的阶段。已查文件只证明该项有文字依据，不自动证明社会效果。',[C('资料',['公布文书','地方记录','后续统计'],q),R('已查到',1,3,1,'层')],([n,t])=>{
    const facts=['文本表达','实施情况','实际影响'];
    return [head(title,parchment)+scrollBox(20,54,134,95)+words(87,82,exercise,118,earth)+seal(102,126)+
      repeat(3,i=>line(156,100,186,60+i*40,i<t?teal:slate,2,'5 4')+
        blockLabel(0,i,n,265,60+i*40,i<t?events[i]:'待核'+facts[i],162))+track(1,t-1,2),
      exercise+'。当前有 '+t+' 层材料，所查'+facts[n]+'需要'+events[n]+'。'+(n<t?'已展开该类依据。':'该类资料暂缺，不越过已有范围判断。')];
  }];
  const press=(title,types,uses,q)=>['将报刊档案、出版资料或读者记录按研究问题关联。移动检索光标到不同问题，选择当前能用的两份材料，核对缺少的环节。下图是资料类型示意，不是原刊。',[R('问题',1,3,q,'项'),C('扣除',types,2),C('状态',['暂扣','全有'])],([v,n,h])=>{
    const s=v-1;
    return [head(title,parchment)+repeat(3,i=>{
      const x=60+120*i;
      return tap(1,i,fade(i===n&&!h?.32:1,slip(x-49,47,99,81,s===i)+words(x,72,types[i],91,earth)+
        repeat(3,j=>line(x-30,84+j*11,x+27-j*4,84+j*11,slate,1.3))+(i===s?seal(x+27,110,.61):'')))+
        blockLabel(0,i+1,v,x,146,uses[i],112);
    })+track(0,s,2,60,182,240),
      (h?'资料齐备。':'暂扣'+types[n]+'。')+'研究'+uses[s]+'，优先查'+types[s]+'。'+(!h&&n===s?'证据缺失，其他记录不能补位。':'该项可以继续核查。')];
  }];
  const schedule=(title,dates,items,notes,q)=>['拖动资料截止时点，在同一年度或相邻年份中比较行动、声明与结果。点击另一事件，核对引用时点是否越过截止线。横向表示时序，不表示时间长度。',[R('档案截止',1,dates.length,q,'项'),C('引用',items,1),C('标签',['日期','事件'])],([n,k,h])=>{
    const L=dates.length,w=344/L,X=i=>8+w*(i+.5);
    return [head(title,parchment)+rect(9,51,w*n-2,62,mint,5)+line(8+w*n,42,8+w*n,117,copper,3)+
      repeat(L,i=>blockLabel(1,i,k,X(i),80,(h?items:dates)[i],w-7))+
      tag(180,137,dates[k]+' · '+(k<n?notes[k]:'尚未到此项'),314,k<n?paper:peach)+track(0,n-1,L-1,X(0),179,w*(L-1)),
      '截至 '+dates[n-1]+' 的'+items[n-1]+'。选中'+(h?items[k]:dates[k])+'，'+(k<n?notes[k]+'。':'在此之后，不能倒置前因后果。')];
  }];
  const newCulture=()=>['打开刊物的不同阶段，再切换学校活动。把刊名、创办地和参与机构单独核对。图中的连线表示传播渠道，不能用来推断实际发行量。',[C('档案',['创刊','改名后','校园联系']),C('一并显示',['刊名','传播渠道'])],([k,h])=>[
    head('新文化运动 · 刊物与校园',parchment)+slip(34,51,117,102,true)+words(94,78,k?'新青年':'青年杂志',93,earth,17)+
      repeat(4,i=>line(58,94+i*11,132-7*(i%2),94+i*11,rock,1.5))+
      fade(k===2?1:.25,arrow(154,104,225,104,teal,3)+gateHouse(277,110,1.23)+tag(277,137,'北京大学',122))+
      tag(178,179,h?['上海创办','刊物传播','校园与刊物'][k]:k?'新青年':'青年杂志',237,mint),
    ['1915 年陈独秀在上海创刊。','后改名《新青年》。','《新青年》与北京大学成为主要阵地。'][k]+(h?'渠道不能替代发行和阅读资料。':'核对刊名时应注明时期。')]];
  const translation=()=>['在陈望道译本的来源图上打开底本、参校本和出版记录。对照不同来源的作用，判断译本发行与实际读者的证据边界。',[C('日文底本',['暂隐','显示'],1),C('英文参校本',['暂隐','显示']),C('查看',['翻译','出版'])],([a,b,k])=>[
    head('译本来源与传播',parchment)+repeat(2,i=>{
      const y=66+75*i,show=i?b:a;
      return tap(i,1-show,fade(show?1:.3,tag(80,y,i?'英文参校本':'日文底本',130,ivory)+arrow(145,y,214,107,i?teal:rock,i?1.7:3)));
    })+scrollBox(216,58,115,95)+words(273,86,'中文全译本',101,earth)+words(274,122,k?'上海出版':'陈望道译',97)+
      words(177,182,k?'1920 年 8 月 · 出版记录':'两种文本承担不同作用',292),
    '已展开'+(a?'日文底本':'')+(a&&b?'、':'')+(b?'英文参校本':'')+(!a&&!b?'零份翻译资料':'')+'。'+(k?'出版提供阅读条件，不等于每位读者都已经阅读。':'区分翻译所据底本与对照参考。')]];
  const meetingMap=(name,dates,locations,acts,q)=>['将地点和时间置于同一张线索图。拖动进度或点击地点，切换“参与行动”和“回到上一站”以核对前后关系。示意图只表示材料次序，不表示距离。',[R('资料位置',1,3,q,'项'),C('查看',['当前','对照前项'])],([t,k])=>{
    const p=i=>[[54,119],[178,68],[303,119]][i],n=t-1;
    return [head(name,grass)+path('M0 72Q52 24 121 80T360 62','none',water,18)+
      repeat(2,i=>line(...p(i),...p(i+1),n>i?earth:slate,2,'5 5'))+
      repeat(3,i=>tap(0,i+1,gateHouse(...p(i),.55)+pin(...p(i),n===i?rose:k&&n-1===i?teal:slate)+tag(p(i)[0],p(i)[1]+23,locations[i],107)))+
      track(0,n,2,54,181,249),
      dates[n]+' · '+locations[n]+' · '+acts[n]+'。'+(k?n?'前一项为'+dates[n-1]+'，'+acts[n-1]+'。':'这是本图第一项。':'地点与日期须同时匹配。')];
  }];
  const calendarPair=(name,yearMonth,day1,day2,first,second)=>['锁定同一月份，在日历上移动截止日。颜色标出已经发生的两件事。切换到因果核查，判断是否把后来的决定倒推到较早的行动。',[R('截止日',1,28,day2,'日'),C('核查',['先后','因果'])],([v,k])=>[
    head(yearMonth+' · '+name,parchment)+repeat(28,i=>{
      const x=43+i%7*46,y=54+29*Math.floor(i/7),a=i+1;
      return tap(0,a,rect(x-20,y-13,40,26,[day1,day2].includes(a)?a<=v?a===day1?mint:sand:fog:paper,3,a===v?rose:ivory,a===v?3:1)+words(x,y+5,a,34));
    })+words(180,181,k?'先发生不等于证明原因':'两处相隔 '+(day2-day1)+' 日',268),
    '截至 '+v+' 日，'+(v<day1?'两项都在后来。':v<day2?'只见'+first+'。':first+'在先，'+second+'在后。')+(k?second+'不能倒推为'+first+'的起因。':'相距 '+(day2-day1)+' 日。')]];
  const railwayLinks=()=>['切换记录时点，观察保路运动、湖北新军调动和武汉地区防守变化。连线只为读史说明史料中的地区联系，不绘具体路线或兵力。',[R('阶段',1,3,2,'段'),C('图层',['地方记录','前后联系'])],([v,k])=>[
    head('1911 年 · 地区联系',grass)+path('M0 71Q120 141 196 94T360 136','none',water,18)+ridge(94,90)+gateHouse(276,91)+
      fade(v>1?1:.15,arrow(228,82,153,83,copper,3))+tag(90,123,'四川',114)+tag(269,122,'湖北',109)+
      tag(184,150,k?['保路斗争','调动记录','武汉地区变化'][v-1]:'地方活动',167,mint)+track(0,v-1,2,92,183,177),
    ['保路运动在四川斗争激烈。','清政府调部分湖北新军入川。','武汉地区防守受到影响。'][v-1]+(k?'时机是当时条件之一，不等于起义的全部原因。':'可核对两地相关材料。')]];
  const testimonySet=(title,kinds,proofs,conclusion,q)=>['将三种材料放到同一档案页。选择要研读的一份，拖动资料数量，比较单项线索和多方印证。这里仅展示资料类别，未模拟原件内容。',[C('查找',kinds,q),R('已展开',1,3,2,'组'),C('核对',['直接内容','综合判断'])],([k,n,h])=>[
    head(title,parchment)+repeat(3,i=>{
      const x=62+i*118;
      return tap(0,i,fade(i<n?1:.41,slip(x-54,43,108,78,k===i)+words(x+2,66,kinds[i],94,earth)+words(x+2,95,i<n?proofs[i]:'待查',94)))+
        line(x,123,180,141,i<n?teal:slate,2,'4 3');
    })+tag(180,145,h?n===3?'多方材料对照':'继续补查':k<n?proofs[k]:'所选材料未展开',236,mint)+track(1,n-1,2,47,182,266),
    '已展开 '+n+' 组，'+kinds[k]+'可核对'+proofs[k]+'。'+(h?n===3?conclusion+'。':'收起部分材料仅改变当前可读范围。':'区分直接记载与后来解释。')]];
  register([
    ["history.sun-yat-sen-and-early-revolutionary-societies","定位孙中山从早期探求到创立兴中会的历程","1894年孙中山在檀香山成立兴中会。1905年孙中山等在日本东京成立中国同盟会，联合多个革命团体，使资产阶级革命派有了全国性的统一组织。",'yearGap','革命组织',['1894','1905'],['兴中会','同盟会'],['檀香山成立','东京成立'],1],
    ["history.distinguish-an-editorial-an-indictment-and-a-judgment-in-the-subao-case","用《苏报》原刊和案件文书分别核查报刊主张与审判结果","1903年，上海《苏报》宣传革命思想，引发《苏报》案。原刊可查文章表达了哪些主张，1904年的判决文书可查案件结果，读者如何看待文章则要另找回应。",'press','苏报案',['原刊','判决文书','读者来信'],['刊登主张','案件结果','社会反响'],1],
    ["history.early-uprisings-and-huanghuagang-memory","按时空辨认武昌起义前的革命实践与社会反响","1911年4月，黄兴等在广州发动起义。部分牺牲者合葬于黄花岗，起义因此得名。这次行动虽未成功，革命者的事迹却广为传播，激励更多人投身革命。",'alignment','广州起义','行动结果','社会反响',['1911年4月','起义未成'],['革命者事迹传播','激励后来者'],'黄花岗','起义成败和社会影响分列'],
    ["history.r847.048","保路运动与武昌起义的时机","1911年，清政府宣布铁路干线国有并向外国银行团借款，引发保路运动。四川斗争激烈，清政府调部分湖北新军入川，削弱了武汉地区的防守，为武昌起义提供了时机。",'railwayLinks','保路'],
    ["history.revolution-timeline-1911","按时序分辨武昌起义与民国建立","1911年10月10日武昌起义爆发，各地相继响应。1912年1月1日中华民国临时政府在南京成立，2月12日清帝退位。",'schedule','起义与临时政府',['1911年10月','1912年1月','1912年2月'],['武昌起义','临时政府','清帝退位'],['各地响应','南京成立','清帝退位'],2],
    ["history.china-modern-ledger-oath","把宣誓就职与誓词中的职责分开解读","1912年1月1日，孙中山在南京宣誓就任中华民国临时大总统，临时政府成立。誓词表达维护共和等承诺。追查政府实际采取的措施，可以查阅此后颁布的法令和地方执行记录。",'promises','临时大总统誓词','维护共和',['誓词文本','地方执行','后续记录'],0],
    ["history.r844.013","《中华民国临时约法》与主权在民","1912年3月，孙中山以临时大总统身份公布《中华民国临时约法》。约法规定国家主权属于国民全体，确立民主共和的基本原则，用法律形式巩固辛亥革命的成果。",'promises','临时约法','主权在民',['约法条文','实施记录','社会调查'],0],
    ["history.r847.049","宋教仁遇刺与二次革命","1913年，主张通过议会政治限制袁世凯权力的宋教仁遇刺身亡。袁世凯镇压反对力量，孙中山、黄兴等发动反袁的二次革命，因力量悬殊等原因失败。",'causal','二次革命','袁世凯扩权','宋教仁遇刺','反袁斗争','1913年孙中山和黄兴等发动二次革命',1],
    ["history.r847.050","日本提出“二十一条”与袁世凯政府交涉","第一次世界大战期间，日本乘欧洲列强忙于战争，向袁世凯政府提出“二十一条”，企图扩大在华权益。1915年袁世凯政府接受了其中大部分要求。",'alignment','交涉记录','日本提出','袁政府接受',['扩大权益','提出要求'],['1915年接受','大部分要求'],'二十一条','提出和接受范围有别'],
    ["history.yuan-monarchy-and-national-protection","用帝制复辟与护国运动辨认共和制度受到的挑战","1915年底袁世凯宣布接受帝位，蔡锷等在云南起兵反对，护国战争爆发。随着各地反对力量扩大，袁世凯于1916年3月被迫取消帝制。",'schedule','帝制与护国',['1915年底','随后','1916年3月'],['接受帝位','护国运动','取消帝制'],['袁世凯','蔡锷等反对','共和斗争'],2],
    ["history.r847.051","孙中山发动护法运动","1917年北洋军阀控制的政府拒绝恢复《中华民国临时约法》和国会，孙中山南下广州，发动护法运动。它要维护民国的共和法制，后来因西南军阀排挤等原因受挫。",'causal','护法运动','共和法制受损','拒绝恢复约法国会','孙中山护法','维护共和法制，后受西南军阀排挤',1],
    ["history.new-culture-publications-and-university","从刊物与校园辨认新文化运动的兴起","1915年陈独秀在上海创办《青年杂志》，新文化运动兴起。刊物后来改名《新青年》，与北京大学一起成为运动的主要阵地，推动民主、科学和文学革新主张传播。",'newCulture','新文化'],
    ["history.r846.016","鲁迅与《狂人日记》","1918年，鲁迅在《新青年》发表白话小说《狂人日记》。作品借狂人的眼光揭露封建礼教对人的束缚，把文学形式的革新与思想批判结合起来。",'alignment','狂人日记','文学形式','思想内容',['白话小说','文学革新'],['礼教束缚','思想批判'],'同一作品','分开分析写法与批判对象'],
    ["history.may-fourth-significance-and-education-access","从社会参与和思想传播理解五四运动的意义","1919年五四运动中，学生、工人等群体广泛参与爱国斗争，推动了新思想的传播。五四运动是中国新民主主义革命的开端。",'testimonySet','五四运动',['学生记录','工人记录','出版资料'],['爱国示威','工人参与','思想传播'],'不同群体参与和思想传播可合看',0],
    ["history.china-modern-ledger-appeal","把学界的呼吁和后来的社会响应分开","1919年5月，北京学生因巴黎和会上的中国外交失败而示威，号召社会各界声援。6月，上海工人罢工、商人罢市，运动中心由北京转向上海，工人成为主力。",'movement','五四运动',['1919年5月','6月','6月'],['北京学生','上海工人','上海商人'],['北京','上海','上海'],['示威呼吁','罢工','罢市'],2],
    ["history.china-modern-ledger-study-group","将学说研究团体与早期组织分列","1920年，上海先后出现研读马克思主义的团体和共产党早期组织。读书、讨论有助于传播思想，建立政治组织还需明确的组织关系和共同的政治行动。",'alignment','研读与组织','研究团体','早期组织',['读书讨论','传播学说'],['组织关系','政治行动'],'1920年上海','研读不能单独证明建党'],
    ["history.r848.031","陈望道翻译《共产党宣言》与马克思主义传播","陈望道以日文版为底本，对照英文版翻译《共产党宣言》。1920年8月，中文全译本在上海出版，更多中国读者能够系统接触这部著作，为马克思主义在中国的传播创造了条件。",'translation','翻译'],
    ["history.early-communist-groups-and-first-congress","分辨中共早期组织与中共一大召开","各地共产党早期组织为建党作了准备。1921年7月，中共一大在上海开幕，最后阶段转到浙江嘉兴南湖举行，标志着中国共产党成立。",'meetingMap','建党过程',['会前','1921年7月','最后阶段'],['各地','上海','嘉兴南湖'],['早期组织准备','一大开幕','继续举行大会'],2],
    ["history.r847.052","中共二大与民主革命纲领","1922年，中共二大在上海召开，明确提出反帝反封建的民主革命纲领。争取民族独立、建立真正的民主共和国是当时的革命任务，实现共产主义是党的最高纲领。",'alignment','中共二大','当时任务','最高纲领',['反帝反封建','民族独立'],['长远目标','实现共产主义'],'纲领层次','当时任务和长远目标分开'],
    ["history.r847.053","京汉铁路工人大罢工与工人运动的挫折","1923年，京汉铁路工人为争取成立总工会等权利举行大罢工，遭到军阀血腥镇压。这次挫折使中国共产党进一步认识到团结其他革命力量的重要性。",'causal','京汉铁路罢工','工人争取权益','组织总工会','京汉铁路罢工','挫折促使进一步认识团结其他革命力量的重要性',1],
    ["history.first-kmt-ccp-cooperation-and-joint-program","用两次党代会定位第一次国共合作的形成","1923年中共三大决定共产党员以个人身份加入国民党。1924年中国国民党一大召开，标志第一次国共合作正式形成。两党合作推动国民革命，1926年北伐开始。",'yearGap','第一次国共合作',['1923','1924','1926'],['中共三大','国民党一大','北伐'],['确定合作方式','正式形成','北伐开始'],1],
    ["history.r846.018","黄埔军校与国民革命军骨干","1924年，孙中山在广州黄埔创办军校。黄埔军校把军事训练与政治教育结合起来，培养了大批军事和政治人才，其中不少人成为国民革命军的骨干。",'testimonySet','黄埔军校',['创办材料','课程档案','毕业去向'],['广州黄埔','政治与军事','人才培养'],'培养骨干还要核对实际任职',1],
    ["history.r848.033","四一二反革命政变与南京国民政府建立","1927年4月，蒋介石在上海发动四一二反革命政变，随后在南京建立国民政府。7月，汪精卫在武汉公开反共。国民革命失败后，武汉国民政府与南京国民政府合流。",'meetingMap','1927年政治变动',['4月','随后','7月'],['上海','南京','武汉'],['四一二政变','南京国民政府建立','汪精卫公开反共'],3],
    ["history.nanjing-government-constituency-and-territorial-claim","区分南京国民政府的政治性质与形式上的统一","1927年南京国民政府建立，维护大地主、大资产阶级的利益。1928年底张学良宣布东北易帜，全国在形式上实现统一。各地土地关系是否变化，还要看当地政策和执行。",'alignment','形式与实质','政治性质','统一范围',['政策取向','所代表利益'],['东北易帜','形式上统一'],'南京国民政府','土地关系要用地方执行材料'],
    ["history.china-modern-ledger-turning","给单元梗概中的转折安排恰当位置","1927年国民党右派先后发动反革命政变，第一次国共合作破裂，国民革命失败。面对镇压，中国共产党发动武装起义，在实践中逐步探索建立农村革命根据地的道路。",'causal','革命道路探索','国共合作破裂','国民革命失败','寻找新道路','结合起义和根据地资料分析后续探索',0],
    ["history.china-modern-ledger-site","区分纪念旧址照片与当年的现场影像","1927年8月1日，南昌起义爆发。总指挥部旧址帮助我们定位起义活动，研究旧址照片时，还要另查底片或档案记载的拍摄时间。",'sitePhoto','旧址'],
    ["history.nanchang-uprising-and-august-seven-conference","区分南昌起义与八七会议的日期及历史作用","1927年8月1日南昌起义爆发。8月7日中共中央在汉口召开紧急会议，确定土地革命和武装起义的方针。会议在起义之后召开，不能倒推为起义的起因。",'calendarPair','起义与会议','1927年8月',1,7,'南昌起义','八七会议'],
    ["history.autumn-harvest-sanwan-and-jinggangshan","从起义、三湾改编和会师分辨井冈山道路的起点","1927年秋收起义后，毛泽东率部转向农村，经过三湾改编，进军井冈山。1928年朱德、陈毅等率部前来会师。建立根据地既利用当地地形，也依靠组织建设和群众支持。",'meetingMap','井冈山道路',['1927年','起义后','1928年'],['湘赣边界','三湾','井冈山'],['秋收起义','三湾改编','会师'],2],
    ["history.gutian-conference-and-party-army-organization","用古田会议决议理解人民军队的组织建设","1929年红四军党的第九次代表大会在福建古田召开，确立思想建党、政治建军的原则，强调加强党对军队的领导和红军的思想政治教育。",'promises','古田会议','思想建党政治建军',['会议决议','执行材料','后续记录'],0],
    ["history.r848.034","瑞金与中华苏维埃共和国临时中央政府","1931年冬，中华苏维埃第一次全国代表大会在江西瑞金召开，宣布成立中华苏维埃共和国临时中央政府。农村革命根据地的发展，为中国共产党开展政权建设提供了条件。",'alignment','农村根据地与政府','条件','政权建设',['根据地发展','形成基础'],['瑞金会议','成立临时政府'],'1931年冬','根据地与政府机构分开'],
    ["history.fifth-encirclement-and-long-march-beginning","从根据地危机解释中央红军开始战略转移","第五次反“围剿”失利后，1934年10月中共中央和中央红军被迫离开中央革命根据地，开始战略转移。湘江战役的重大损失发生在长征途中，加深了当时的危机。",'schedule','长征前后的危机',['转移前','1934年10月','转移途中'],['反围剿失利','战略转移','湘江损失'],['导致危机','被迫转移','加深危机'],2],
    ["history.zunyi-meeting-and-revolutionary-turn@history/moe-junior-history-2025/90","用遵义会议前后证据说明历史转折的含义","1935年1月，遵义会议集中解决当时迫切的军事和组织问题，开始确立以毛泽东为主要代表的马克思主义正确路线在中共中央的领导地位。比较会前困境与会后指挥变化，可以理解这次转折。",'testimonySet','遵义会议',['会前材料','会议记录','会后资料'],['困境','组织与决策','指挥变化'],'联系前后才能说明转折',1],
    ["history.long-march-stages-branches-and-convergence","用分期地图区分中央红军到陕北及三大主力会师","1935年10月中央红军到达陕北，1936年10月红军三大主力在甘肃会师，长征胜利结束。后来的组歌能表现长征的艰辛，标注一支部队到达某地的日期还要查行军记录。",'twinSources','长征的两个时点',['中央红军到达','三大主力会师'],['1935年10月','1936年10月'],['陕北','甘肃'],0],
    ["history.date-the-event-the-writing-and-the-first-performance-of-a-commemorative-work","区分《长征组歌》所述经历、歌词创作与首演的年代","亲历长征的萧华在1964年创作歌词，《长征组歌》于1965年首演。作品带有亲历者的回忆和后来的艺术加工。核对首演可查节目单，考察当年行军则要结合行军记录。",'press','长征回忆与创作',['行军记录','创作档案','节目单'],['当年经历','1964年创作','1965年首演'],2],
    ["history.marco-polo-bridge-and-nationwide-resistance","比较七七事变与九一八事变标志的抗战阶段","1931年九一八事变后，中国人民开始局部抗战。1937年七七事变标志着全民族抗战开始。把两个阶段连起来看，抗战历时十四年。",'yearGap','抗战阶段',['1931','1937','1945'],['九一八','七七事变','抗战胜利'],['局部抗战','全民族抗战','胜利'],2],
    ["history.local-resistance-and-northeast-anti-japanese-united-army","用东北和上海的不同记录理解局部抗战","九一八事变后，东北各地军民组织义勇军等抵抗日军。1932年一二八事变爆发，十九路军等在上海抗击日军。局部抗战由此可见于不同地区。",'movement','局部抗战',['九一八后','1932年'],['东北军民','十九路军等'],['东北','上海'],['组织抵抗','一二八抗战'],1],
    ["history.december-ninth-movement-and-united-front-policy","用华北危机和一二九运动理解抗日救亡的扩大","1935年，日本加紧侵略华北。12月9日，北平学生举行示威，反对华北自治，要求停止内战、一致抗日，推动全国抗日救亡运动走向高潮。",'causal','一二九运动','华北危机','反对华北自治','学生示威','北平学生提出停止内战一致抗日',1],
    ["history.r845.010","东北抗联与长期游击斗争","九一八事变后，东北军民展开抵抗。1936年起，东北抗日武装陆续整编为东北抗日联军。杨靖宇等领导部队在艰苦的条件下开展游击斗争，长期牵制日军。",'snap','东北抗战',['九一八后','1936年起','此后'],['东北军民','东北抗联','杨靖宇等'],['开展抵抗','逐步整编','长期坚持'],2],
    ["history.xian-incident-and-peaceful-settlement","以西安事变的发生与和平解决理解合作转折","1936年12月12日张学良、杨虎城发动西安事变，要求停止内战、联共抗日。中国共产党主张和平解决，派周恩来等参加谈判，推动抗日民族统一战线初步形成。",'negotiation','西安事变',['张学良、杨虎城','中共'],['停止内战','和平解决'],['要求停止内战、联共抗日','主张和平解决，派周恩来等参加谈判'],0],
    ["history.china-modern-ledger-peace","把西安事变和平解决与合作正式形成分开","七七事变后，红军主力改编为国民革命军第八路军。1937年9月国民党公布中共中央提交的国共合作宣言，蒋介石随后发表谈话，标志第二次国共合作正式形成。",'schedule','合作进程',['1936年12月','七七事变后','1937年9月'],['西安事变','红军改编','公布宣言'],['和平解决','八路军','正式合作'],2],
    ["history.china-modern-ledger-song","分开卢沟桥歌曲的时代情感与桥梁位置","1937年七七事变发生在北平西南的卢沟桥一带。当时的抗战歌曲把卢沟桥同民族存亡联系起来，反映了人们的忧患与抗争。要了解桥梁和永定河的具体位置，可配合地图。",'twinSources','卢沟桥',['抗战歌曲题材','位置图'],['时代情感','地理定位'],['忧患与抗争','永定河位置'],1],
    ["history.nanjing-massacre-and-independent-evidence","用多来源史料认识南京大屠杀及其纪念","1937年12月13日日军攻陷南京后，对平民和放下武器的中国军人实施大规模屠杀，遇难者达30万人以上。幸存者证言、埋葬档案和战后审判材料可以相互印证。",'independent','档案'],
    ["history.r848.035","淞沪会战与日军速胜企图的破灭","1937年淞沪会战中，中国守军在上海及周边地区持续抵抗约三个月。11月上海失陷，但日军未能按预想迅速迫使中国屈服。会战体现了中国军民坚持抵抗的决心。",'alignment','淞沪会战','局部结果','全局影响',['上海周边抵抗','11月失陷'],['抵抗约三个月','破灭速胜企图'],'1937年','城市得失与战略影响分开'],
    ["history.r844.014","平型关大捷与八路军抗战","1937年9月，八路军第一一五师在山西平型关一带伏击日军，配合正面战场作战。这是全民族抗战以来中国军队取得的第一个大捷，打破了日军不可战胜的神话。",'testimonySet','平型关',['事件记录','地理材料','社会反响'],['1937年9月','山西平型关','打破神话'],'对照材料理解大捷的历史意义',0]
  ],{yearGap,press,alignment,railwayLinks,schedule,promises,causal,newCulture,testimonySet,movement,translation,meetingMap,sitePhoto,calendarPair,twinSources,snap,negotiation,independent});


  const quotePosition=(title,views,roles,cautions,q)=>['移动摘录框，切换“只看词组”和“保留说话人”。留意作者转述、批评和赞成的区别。这里使用内容摘要，不作逐字引文。',[R('索引',1,3,q,'段'),C('保留上下文',['词组','说话人和语气'],1)],([n,k])=>[
    head(title,parchment)+scrollBox(20,47,319,106)+repeat(3,i=>tap(0,i+1,
      rect(33,52+i*32,293,29,i+1===n?sand:ivory,3)+words(108,72+i*32,k?roles[i]:'省去上下文',132,k?earth:slate)+
      line(176,56+i*32,176,76+i*32,rock,1)+words(249,72+i*32,views[i],133)))+track(0,n-1,2),
    views[n-1]+'。'+(k?roles[n-1]+'，'+cautions[n-1]+'。':'词组出现不等于文章赞同它，补查说话人与语气。')]];
  const rollTrail=(title,stages,notes,q)=>['跟随示例人物甲和乙的记录，从入学到工作。改变所查姓名与档号的对应关系，再移到下一阶段。图中编号是假设索引，不增补当事人履历。',[R('追查',1,3,q,'段'),C('档号',['相同','同名异号']),C('依据',['名册','后续记录'],1)],([t,k,h])=>{
    const P=i=>[66+i*114,i===1?121:66];
    return [head(title)+repeat(2,i=>line(...P(i),...P(i+1),i<t-1?k?clay:teal:slate,3,k?'6 3':''))+
      repeat(3,i=>tap(0,i+1,fade(!h&&i?.42:1,tag(...P(i),stages[i],103,i===t-1?navy:paper,i===t-1?paper:ink)+
        words(P(i)[0],P(i)[1]+32,i&&k?'乙档号':'甲档号',84))))+track(0,t-1,2,66,183,228),
      '查'+stages[t-1]+'，'+(k?'有同名异号，不能接成一人。':'编号一致。')+(h?notes[t-1]+'。':'只有入学名册，不说明其后工作。')];
  }];
  const resistanceLinks=(title,agents,acts,q)=>['从不同记录中恢复共同历史背景。拖动已核的来源数量，切换单方与合看。连线表示证据对同一历史问题的支持，长短不比较贡献大小。',[R('展开',1,3,q,'路'),C('聚焦',agents),C('查看',['单方','合看'],1)],([t,n,k])=>{
    const p=i=>[[57,68],[302,68],[180,144]][i];
    return [head(title,parchment)+repeat(3,i=>line(...p(i),180,91,i<t&&(k||n===i)?teal:sandstone,i<t&&(k||n===i)?5:2))+
      repeat(3,i=>tap(1,i,fade(i<t?1:.46,focusTag(...p(i),108,agents[i],i===n))))+
      tag(180,90,k?t+' 路记录':'单方',99,ivory)+track(0,t-1,2),
      '展开 '+t+' 路，'+agents[n]+' · '+(n<t?acts[n]:'待查记录')+'。'+(k?'合看 '+acts.slice(0,t).join('、')+'。':'单方记录不能概括整体。')];
  }];
  const monthSpan=()=>['1938 年武汉会战的材料记作 6 月至 10 月。移动选区的首尾月，看月份名称数和月序差的区别。精确持续天数需要具体起止日。',[R('起月',1,12,6,'月'),R('止月',1,12,10,'月'),C('尺子',['所列月份','月序差'])],([a,b,k])=>{
    const valid=b>=a,X=i=>26+(i-1)*28;
    return [head('1938 年 · 月份与时距',parchment)+
      repeat(12,j=>tap(1,j+1,rect(X(j+1)-12,62,24,44,j+1>=a&&j+1<=b?mint:paper,3)+words(X(j+1),90,j+1,24)))+
      (valid&&k?line(X(a),119,X(b),119,deep,3)+repeat(b-a,i=>dot(X(a+i)+14,119,5,rose)):'')+
      words(180,149,valid?(k?'月序差 '+(b-a):'框内 '+(b-a+1)+' 个月份'):'先后颠倒',247)+track(0,a-1,11,26,180,308),
      '从 '+a+' 月到 '+b+' 月，'+(valid?k?'月序之差为 '+(b-a)+'。':'涉及 '+(b-a+1)+' 个月份。':'起月晚于止月。')+'不能直接断言全程经历了几个足月。'];
  }];
  const transportRole=()=>['模拟一组支援运输的出勤记录。司机、可用车辆和维修人员各有作用。改变可用车辆数和维修后恢复数，核对本期可出勤车数。数量是假设，不代表历史规模。',[R('司机',1,8,5,'名'),R('原可用车',1,5,3,'辆'),R('修复',0,3,1,'辆')],([d,n,m])=>{
    const can=Math.min(d,n+m);
    return [head('南侨机工 · 工种作用',parchment)+repeat(d,i=>person(42+i*40,81,i<can?teal:slate,.79))+
      repeat(n+m,i=>place(42+i*40,113,rect(-15,-12,21,14,i<n?blue:clay,2)+rect(6,-8,10,10,rock,2)+
      dot(-9,4,4,ink)+dot(10,4,4,ink)))+
      words(180,156,'蓝色原可用 · 棕色修复',240)+track(2,m,3),
      '司机 '+d+' 人，车辆 '+n+' + '+m+' = '+(n+m)+' 辆。按一车一司机，可同时出勤 '+can+' 辆。运输和维修分别留在工作记录中。'];
  }];
  const landRecords=(name,types,phases,q)=>['把同一片示例土地逐期对准权属记录。切换到“只看田块”，检查单靠地界或面积能否证明所有关系。图中格数不代表政策实际分配标准。',[C('材料时期',phases,q),C('图层',['只看田块','权属或制度记录'],1),R('查看地块',1,6,3,'号')],([k,h,t])=>[
    head(name,grass)+repeat(6,i=>tap(2,i+1,rect(32+i*50,50,46,76,i+1===t?sand:lime,3,rock,i+1===t?3:1)+
      repeat(3,j=>line(36+50*i+12*j,117,45+50*i+12*j,58,leaf,3))+words(54+i*50,99,i+1,35)))+
      tag(180,147,h?types[k]:'边界和面积',247)+track(2,t-1,5,54,182,250),
      phases[k]+'，第 '+t+' 号地。'+(h?'对照资料为'+types[k]+'。权属还需地方档案。':'田块位置不变，不表示制度一定未变。')]];
  const campaigns=()=>['把辽沈、淮海、平津战役的主要区域与时间联系。拖动到示例时段，查看前后与交叠。宽度不按天数，只标示部分历史先后和重叠。',[C('对照',['辽沈','淮海','平津']),R('查看',1,4,3,'段'),C('栏目',['名称','主要区域'])],([k,t,h])=>{
    const starts=[1,2,3],ends=[1,3,4],names=['辽沈','淮海','平津'],areas=['东北','徐州一带','华北'],at=i=>starts[i]<=t&&t<=ends[i];
    return [head('1948 年秋至 1949 年初')+repeat(3,i=>blockLabel(0,i,k,65,58+i*39,(h?areas:names)[i],110)+
      rect(130+(starts[i]-1)*54,47+i*39,(ends[i]-starts[i]+1)*54-4,23,i===k?clay:teal,3))+
      line(155+(t-1)*54,38,155+(t-1)*54,155,navy,3)+track(1,t-1,3,155,179,162),
      (h?areas[k]:names[k])+'。目前第 '+t+' 段涉及'+names.filter((x,i)=>at(i)).join('、')+'。淮海与平津有一段并行。不按条带长度推算实际持续天数。'];
  }];
  const entries=()=>['两类投稿按件登记。只显示抽象圆点，假设同类每人一件。调节两类都参与的人数后，比较总件数和去重人数。练习数值不代表史实。',[R('第一类',4,9,7,'件'),R('第二类',4,9,5,'件'),R('两类都投',0,4,2,'人')],([a,b,n])=>[
    head('征集清单 · 件与人')+repeat(2,i=>repeat(i?b:a,j=>dot(43+34*j,i?116:59,11,j<n?teal:i?amber:blue)))+
      repeat(n,j=>line(43+34*j,70,43+34*j,105,teal,2,'4 4'))+
      words(180,151,'作品 '+(a+b)+' 件 · 作者 '+(a+b-n)+' 人',264)+track(2,n,4),
      '两类 '+a+' 与 '+b+' 件，差 '+abs(a-b)+' 件。相同投稿人 '+n+' 人，去重后 '+(a+b-n)+' 人。真实情况还需作者索引。']];
  const autonomy=()=>['按教材所列几个自治区的设立时间整理资料。切换到制度文件层，看宪法记录为何不应当作又一个设立点。图中排列按时序，不表示边界。',[R('截止记录',1,5,3,'项'),C('资料',['设立记录','制度文件'])],([t,k])=>{
    const dates=['1947','1954','1955','1958.3','1958.10'],names=['内蒙古','宪法','新疆','广西','宁夏'];
    return [head('设立资料与制度文件')+repeat(5,i=>{
      const x=44+i*68;
      return tap(0,i+1,fade(i<t?1:.33,words(x,60,dates[i],65)+
        (i===1?slip(x-18,73,36,40,k===1):cityGate(x,113,.8,k?slate:clay))+
        words(x,140,names[i],62)));
    })+track(0,t-1,4,44,181,272),
      '截至 '+dates[t-1]+' 年。'+(k?t>=2?'1954 年宪法确认民族区域自治制度。':'尚未到本图宪法节点。':'本图已见 '+(t-(t>=2?1:0))+' 个设立记录。')+'仅凭设立时间不能推出实际服务水平。'];
  }];
  const powers=(title,names,actions,q)=>['在机构与活动图中切换观察方，核对表决、代表或决策之间的联系。点击节点看它在记录中的角色，再切换到条文或会议依据。',[C('节点',names,q),C('视角',['机构位置','所作活动'])],([n,k])=>[
    head(title,parchment)+repeat(3,i=>{
      const x=60+i*120;
      return (i<2?arrow(x+34,90,x+86,90,slate,2):'')+tap(0,i,fade(n===i?1:.73,(i?temple(x,109,.9):repeat(3,j=>person(x-18+18*j,107,teal,.76)))+
        focusTag(x,139,113,names[i],i===n)));
    })+words(180,179,k?actions[n]:'依节点顺次核对',308),
    names[n]+'，'+(k?actions[n]+'。':'查该节点与其他机构的关系。')+'连线表示阅读顺序，不等于行政隶属。']];
  const projectMilestones=(title,periods,goals,q)=>['沿项目档案从立项、建设走向投入使用。选择地图图例与核实层次。工程点和交通线是不同类型，数量不能直接相加。图中站位和线形是假设。',[R('查到阶段',1,3,q,'段'),C('图例',['交通线','项目点','叠加'],2),C('来源',['工程档案','产出记录'])],([t,k,h])=>[
    head(title,grass)+path('M0 52Q168 116 360 65','none',water,13)+
      (k!==1?repeat(3,i=>line(34+i*96,i%2?110:78,130+i*96,i%2?78:110,i<t?deep:slate,4,i<t?'':'4 4')):'')+
      (k?repeat(3,i=>fade(i<t?1:.34,city(92+i*94,104,.86)+pin(92+i*94,109,i<t?copper:slate))):'')+
      tag(180,145,periods[t-1]+' · '+(h?'产出':'工程'),232)+track(0,t-1,2),
    periods[t-1]+'。'+['图上线路只能说明交通联系。','项目点要结合图例查证。','分别核对线和点。'][k]+(h?t===3?goals[2]+'。':'产出材料还未展开。':goals[t-1]+'。')]];
  register([
    ["history.china-modern-ledger-argument","区分论著针对的观点和作者自己的主张","1938年毛泽东发表《论持久战》，批驳亡国论和速胜论，指出抗日战争是持久战，最后胜利属于中国。摘录论战文章时应保留提出观点的人及作者的回应。",'quotePosition','论持久战',['亡国论','速胜论','持久战'],['作者批驳','作者批驳','作者主张'],['不应认作赞同','不应认作赞同','还应联系最终胜利'],2],
    ["history.china-modern-ledger-education","从学校与职业记录读战时青年经历","1938年鲁迅艺术学院在延安创办，为抗战培养文艺人才。入学名册可查哪些青年曾来学习，了解他们后来怎样参与抗战，还要看毕业去向、作品和工作记录。",'rollTrail','鲁迅艺术学院',['入学','毕业','工作'],['入学名册可证求学','去向材料另核','工作记录可证参与'],2],
    ["history.anti-japanese-front-cooperation-and-society","用两战场与社会参与史料理解抗战的协作和困难","正面战场通过大规模会战抵抗日军，敌后战场依靠根据地开展游击战等斗争，牵制和打击日军。两者相互配合，1940年八路军发动的百团大战是敌后战场的重要战役。",'resistanceLinks','抗战协作',['正面战场','敌后战场','各界'],['大规模会战','根据地斗争','社会支援'],2],
    ["history.frontal-resistance-and-war-phases","给正面战场的主要会战和抗战阶段定位","1938年春，李宗仁指挥中国军队在台儿庄重创日军，取得全民族抗战以来中国正面战场的一次重大胜利。此后武汉会战等战事仍在继续。",'schedule','正面战场',['1938年春','随后','其后'],['台儿庄','武汉会战','相持阶段'],['正面战场胜利','继续抵抗','逐渐转入相持'],2],
    ["history.china-modern-ledger-duration","用月份检验武汉会战持续时间的表述","1938年6月至10月，中国军队在武汉外围广大地区抗击日军，消耗了日军力量。广州、武汉失陷后，日本迅速灭亡中国的企图破灭，抗战逐渐进入战略相持阶段。",'monthSpan','月份'],
    ["history.r845.013","百团大战与华北敌后战场","1940年，八路军总部在彭德怀等指挥下，在华北组织大规模攻势，重点破袭日军交通线、拔除据点。因参战部队达到一百多个团，史称百团大战。",'testimonySet','百团大战',['战役记录','地区资料','编制记录'],['1940年','华北敌后','参战规模'],'战役名称来自参战部队数量',2],
    ["history.r845.016","南侨机工与抗战运输","全民族抗战期间，许多海外华侨捐款捐物。1939年起，一批南洋华侨司机和修理工回国，参加滇缅公路等交通线上的物资运输和车辆维修，支援祖国抗战。",'transportRole','南侨机工'],
    ["history.china-the-eastern-theater-and-allied-cooperation","将中国战场放进世界反法西斯战争的多区域框架","中国长期抗击日本侵略，牵制大量日军。1942年中国等国签署《联合国家宣言》，世界反法西斯同盟正式形成。各国承担的作战任务和实际贡献可以用不同战场的战事记录说明。",'resistanceLinks','世界反法西斯战争',['中国战场','多国宣言','其他战场'],['长期抗战','1942年同盟','其他战事记录'],3],
    ["history.seventh-party-congress-and-guiding-thought","依据中共七大材料区分组织决定和抗战阶段","1945年中共七大在延安召开，制定党的政治路线，确立毛泽东思想为党的指导思想。同年9月2日日本正式签署投降书。大会决策与后来战争结束各有直接记录。",'twinSources','大会与战争阶段',['会议档案','投降书'],['1945年七大','同年9月2日'],['大会决策','正式签署'],0],
    ["history.r846.021","中共七大的政治报告和党章","1945年，中共七大在延安召开。毛泽东在《论联合政府》的政治报告中提出成立民主联合政府的主张。大会通过的党章则把毛泽东思想确立为党的指导思想。",'twinSources','中共七大文件',['政治报告','党章'],['会议期间','大会通过'],['联合政府主张','指导思想'],1],
    ["history.r848.037","1945年中国战场反攻与国际战局的配合","1945年，世界反法西斯战争欧洲战事结束。中国军民向日军发起反攻，苏联出兵中国东北，美国等国继续在太平洋战场打击日本。日本在多个战场面临压力，最终宣布投降。",'resistanceLinks','1945年多方配合',['中国军民','苏联','美等国'],['向日军反攻','出兵东北','太平洋作战'],3],
    ["history.antijapanese-victory-causes-and-significance","用多层证据说明抗战胜利的原因与影响","1945年8月15日，日本天皇广播宣布接受《波茨坦公告》。9月2日，日本正式签署降书。中国把9月3日定为中国人民抗日战争胜利纪念日。",'victory','目标'],
    ["history.r847.055","日本战败与台湾光复","《开罗宣言》明确台湾等应归还中国，《波茨坦公告》要求实施这一规定。1945年日本战败投降，10月25日在台北举行受降仪式，台湾光复。",'policyLife','台湾光复',['宣言','公告','仪式'],['开罗宣言','波茨坦公告','台北受降'],['归还台湾','要求履行','台湾光复'],3],
    ["history.china-modern-ledger-two-years","用年表分清重庆谈判和政治协商会议","1945年重庆谈判达成《双十协定》。1946年1月政治协商会议在重庆召开，讨论和平建国等问题。同年6月全面内战爆发，同一年度内的先后还要看月份。",'schedule','重庆与战后政局',['1945年','1946年1月','同年6月'],['重庆谈判','政协会议','全面内战'],['双十协定','和平建国议题','局势变化'],2],
    ["history.china-modern-ledger-editorial","把报纸社评中的到达消息与态度分开","1945年毛泽东赴重庆谈判，引起报刊关注。报道到达日期和地点是在陈述事件，社评表示欢迎则反映评论者对和平的期待。了解社会上不同群体的态度，需要对照多种报刊和来信。",'quotePosition','重庆报刊',['到达重庆','社评欢迎','社会各界'],['事件记录','评论者','待查群体'],['先核实时间地点','反映评论者态度','另查多方材料'],2],
    ["history.civil-war-outbreak-and-region-evidence","利用局部冲突与全面进攻材料定位全面内战爆发","抗战胜利后，一些地区已经发生军事冲突。1946年6月国民党军大举进攻中原解放区，标志全面内战爆发，人民解放军开始战略防御。",'snap','战后局势',['抗战胜利后','1946年6月','此后'],['局部地区','中原解放区','人民解放军'],['局部冲突','全面内战爆发','战略防御'],2],
    ["history.central-leadership-continues-during-northern-shaanxi-relocation","用延安撤离与陕北文件区分城市易手和工作连续","1947年国民党军重点进攻陕北，中共中央主动撤离延安，转战陕北，继续指挥全国解放战争。撤离报道说明驻地变化，随后发出的中央文件能说明指挥工作仍在进行。",'twinSources','延安与陕北',['撤离报道','中央文件'],['1947年','随后'],['驻地变化','工作连续'],0],
    ["history.r846.022","粉碎国民党军的重点进攻","全面进攻受挫后，国民党军于1947年重点进攻陕北和山东解放区。西北野战部队在陕北转战歼敌，华东野战军在山东取得孟良崮战役胜利。",'branchRoads','重点进攻','1947年',['陕北','山东'],['西北野战部队','华东野战军'],['陕北转战','孟良崮胜利'],1],
    ["history.dabie-mountains-and-strategic-offensive","用1947年史事辨认人民解放军转入战略进攻","1947年夏，刘伯承、邓小平率晋冀鲁豫野战军主力强渡黄河，挺进大别山，把战场引向国民党统治区，揭开人民解放军战略进攻的序幕。",'schedule','战略进攻',['1947年','当年夏','此后'],['重点进攻受挫','挺进大别山','三大战役'],['防御阶段','战略进攻序幕','后续战役'],2],
    ["history.liberated-area-land-reform-and-rural-support","用《中国土地法大纲》及地方资料解释解放区土地改革","1947年，中国共产党公布《中国土地法大纲》，提出废除封建性土地制度，实行耕者有其田。解放区广大农民分得土地，参军和支援前线的积极性提高。",'landRecords','解放区土地改革',['地方原权属','耕者有其田','分配情况'],['土改前','1947年大纲','地方实施'],1],
    ["history.r847.056","解放战争时期的学生运动","全面内战爆发后，国民党统治区物价飞涨，民生困难。1947年，学生掀起反饥饿、反内战、反迫害的运动，得到各界响应，形成配合人民解放战争的第二条战线。",'causal','学生运动','民生困难','物价飞涨','学生抗议','各界响应，配合人民解放战争',1],
    ["history.three-major-campaigns-and-peaceful-beiping","用区域与时间比较辽沈、淮海和平津战役","1948年秋至1949年初，辽沈战役主要在东北，淮海战役以徐州一带为中心，平津战役在华北展开。淮海与平津两场战役有一段时间同时进行。",'campaigns','三大战役'],
    ["history.yangtze-crossing-and-nanking-transition","把渡江战役、南京解放与新中国成立分别定位","三大战役后，人民解放军于1949年4月发起渡江战役，突破国民党军长江防线。4月23日南京解放，国民党在大陆的统治走向覆灭。",'schedule','南京与建国',['1949年4月','4月23日','10月1日'],['渡江战役','南京解放','新中国成立'],['战役发动','城市解放','国家成立'],2],
    ["history.second-plenum-and-democratic-revolution-victory","用七届二中全会和解放战争结果说明工作重心的转向","1949年3月，中共七届二中全会在河北西柏坡召开。随着全国胜利临近，会议提出党的工作重心由乡村转向城市，接管城市、恢复和发展生产成为重要任务。",'branchRoads','工作重心变化','西柏坡会议',['乡村','城市'],['原有重心','新的重心'],['原来以乡村为重','接管与生产'],1],
    ["history.first-pcc-and-common-program-building-state","用第一届人民政协会议和《共同纲领》解释建国准备","1949年9月中国人民政治协商会议第一届全体会议在北平召开，代行全国人民代表大会职权。会议通过的《共同纲领》起临时宪法的作用，为新中国成立作了准备。",'powers','建国准备',['政协','第一届会议','共同纲领'],['代行全国人大职权','1949年9月召开','起临时宪法作用'],2],
    ["history.founding-ceremony-public-announcement-and-symbols","从开国大典记录识别共和国成立的时间和象征","1949年9月，中国人民政治协商会议第一届全体会议决定以五星红旗为国旗。10月1日，开国大典在北京举行，毛泽东宣告中央人民政府成立并升起五星红旗。",'twinSources','开国大典',['政协决定','典礼记录'],['1949年9月','10月1日'],['确定国旗','宣告与升旗'],0],
    ["history.founding-significance-sovereignty-and-world-context","用国内外证据分层解释新中国成立的历史意义","1949年10月1日，中华人民共和国成立。中国实现了民族独立和人民解放，开启中国现代史。考察各国与新中国建立外交关系的过程，要逐国核对建交记录。",'alignment','国家的成立','国内变化','国际交往',['开国大典','民族独立'],['建交文书','逐国交往'],'同一历史时期','建交日期逐个查证'],
    ["history.national-song-submissions","在国歌征集资料中分清作品件数与投稿人数","田汉作词、聂耳作曲的《义勇军进行曲》表达了抗击侵略的决心。1949年筹建新中国时曾公开征集国歌，人民政协第一届全体会议决定以这首已有的歌曲为代国歌。",'entries','作品'],
    ["history.r847.057","新中国成立初期的婚姻制度改革","1950年，新中国颁布婚姻法，废除包办强迫等封建婚姻制度，实行婚姻自由、一夫一妻和男女权利平等等原则。新制度在各地的推行也需要宣传和具体案件的处理。",'policyLife','婚姻制度改革',['法律','宣传','落实'],['1950年法律','宣传资料','个案档案'],['婚姻自由','查地方宣传','核实具体处理'],1],
    ["history.r847.058","西藏和平解放与祖国大陆统一","1951年，中央人民政府和西藏地方政府代表在北京签订关于和平解放西藏办法的协议。西藏和平解放，祖国大陆获得统一，各族人民实现大团结。",'twinSources','西藏和平解放',['双方协议','地方记录'],['1951年','后续'],['签署内容','落实情况'],0],
    ["history.autonomous-regions-map-and-development-evidence","用分期地图和地方材料认识民族地区发展","内蒙古自治区于1947年成立。1954年宪法确认民族区域自治制度，1955年新疆维吾尔自治区成立。1958年广西、宁夏两个自治区先后成立，分别在3月和10月。",'autonomy','设立'],
    ["history.first-npc-and-constitution-of-1954","用一届全国人大和1954年宪法辨认人民代表大会制度","1954年第一届全国人民代表大会第一次会议通过《中华人民共和国宪法》。宪法规定国家的一切权力属于人民，人民通过全国和地方各级人民代表大会行使国家权力。",'powers','人大制度',['人民','各级人大','国家权力'],['一切权力属于人民','人民通过各级人大行使','宪法规定权力归属'],1],
    ["history.political-consultation-and-npc-institutional-distinction","用1954年前后文件比较人民政协职能的连续与变化","1949年，中国人民政治协商会议第一届全体会议代行全国人民代表大会职权。1954年一届全国人大召开后，代行职权结束，人民政协继续发挥政治协商等作用。",'alignment','政协职能','1949年','1954年后',['代行人大职权','参与建国准备'],['结束代行','继续政治协商'],'政协职能','连续性与变化分开'],
    ["history.r848.041","新中国第一次建交高潮与打破外交孤立","1949年10月，苏联首先同新中国建立外交关系。新中国成立后的第一年就同十几个国家建交，逐步打破一些国家试图孤立新中国的局面，为经济建设创造了有利的外部条件。",'testimonySet','初期外交',['苏联建交','逐国记录','外交汇总'],['1949年10月','建交日期','范围扩大'],'逐国建交有助打破孤立',0],
    ["history.korean-war-entry-and-armistice-timeline","用时间轴辨认抗美援朝的背景、出兵与停战","1950年6月朝鲜战争爆发。同年10月彭德怀率中国人民志愿军赴朝作战。1953年7月朝鲜停战协定签订。抗美援朝保卫了新中国安全，提高了中国的国际地位。",'schedule','抗美援朝',['1950年6月','1950年10月','1953年7月'],['朝鲜战争','志愿军赴朝','停战协定'],['战争爆发','赴朝作战','签订协定'],2],
    ["history.honour-event-dating","分别记录人物事迹和后来获得荣誉的年代","1950年，志愿军连长杨根思在抗美援朝战场坚守阵地，英勇牺牲。江苏档案信息网刊载的文章将他获追记特等功、追授特级战斗英雄称号的日期记为1952年5月9日。战斗记录和后来的表彰文书分别反映战士的行动和社会评价。",'twinSources','杨根思事迹',['战斗记录','表彰文书'],['1950年','1952年5月'],['事迹','追授称号'],0],
    ["history.r847.061","新中国参加日内瓦会议","1954年，周恩来率中国代表团出席日内瓦会议，讨论朝鲜问题和印度支那问题。中国为推动印度支那问题的和平解决发挥了积极作用，新中国外交影响扩大。",'branchRoads','日内瓦会议','1954年',['朝鲜问题','印度支那'],['讨论议题','和平解决'],['查会议记录','中方积极推动'],1],
    ["history.agrarian-reform-law-and-household-ownership","用1950年土地改革法与地方档案解释农村土地权属变化","1950年《中华人民共和国土地改革法》规定废除地主阶级封建剥削的土地所有制，实行农民的土地所有制。后来农民加入农业合作社，生产组织和土地权属又发生变化。",'landRecords','1950年土地改革',['原有土地制度','农民土地所有制','另查合作化记录'],['改革前','土地改革','合作化'],1],
    ["history.first-five-year-plan-projects-and-industrial-base","用一五计划的项目和产出证据说明工业化起步","1953至1957年实施的第一个五年计划优先发展重工业。长春第一汽车制造厂等项目建成投产，为我国工业化奠定了初步基础。",'projectMilestones','一五计划',['批准','建设','投产'],['核对重工业项目计划','比对一汽工程进度','核对长春一汽首批产品资料'],2],
    ["history.transition-period-industrialization-and-transformation","用过渡时期总路线区分工业化与生产关系改造","过渡时期总路线提出逐步实现社会主义工业化，并对农业、手工业和资本主义工商业进行社会主义改造。1956年底三大改造基本完成，社会主义基本制度在我国建立起来。",'alignment','过渡时期','工业化','三大改造',['发展工业','生产力量'],['所有制改造','生产关系'],'总路线','任务类别不同']
  ],{quotePosition,rollTrail,resistanceLinks,schedule,monthSpan,testimonySet,transportRole,twinSources,victory,policyLife,snap,branchRoads,landRecords,causal,campaigns,powers,alignment,entries,autonomy,projectMilestones});

  const doubleLedger=(title,units,headings,q)=>['改变两栏档案的读数，检查第一栏和后续记录能否直接相加。切换为按各自期初值计算的变化率。数字为练习假设，不能作为历史统计。',[R(headings[0],15,80,q,units[0]),R(headings[1],15,80,53,units[1]),C('对照',['原数','变化率'])],([a,b,k])=>{
    const st=[40,50],end=[a,b],rate=j=>fmt((end[j]-st[j])*100/st[j],1)+'%';
    return [head(title+' · 假设记录',parchment)+repeat(2,j=>{
      const x=91+178*j;
      return tag(x,60,headings[j],156,mint)+bar(x-72,86,144,st[j],80,slate,fog,10)+bar(x-72,103,144,end[j],80,end[j]<st[j]?clay:teal,fog,16)+
        words(x,141,k?rate(j):st[j]+' → '+end[j]+units[j],148);
    })+choose(['原数','变化率'],k,2),
      headings.map((t,j)=>t+' '+st[j]+units[j]+' 到 '+end[j]+units[j]+(k?'，变化 '+rate(j):'')).join('，')+'。'+(units[1]==='块'?'假设各块试验田等面积，用后期每块产量乘试验田数，合计 '+a*b+' 千克。历史作用还需查推广面积与实际产量。':'两栏单位不同，分别比较。共同变化也需对照各自原因。')];
  }];
  const reportGap=()=>['以某地计划 100 份物资为假设，分别调整上报数和核实数。比较“超额完成”和住户实际收到的差距。此处不还原任何地方的真实统计。',[R('报表',60,160,135,'份'),R('核实收到',30,140,80,'份'),C('比较基准',['计划','报表'])],([a,b,k])=>{
    const v=[100,a,b],top=k?a:100;
    return [head('1958 年资料核对 · 练习数',parchment)+repeat(3,i=>{
      const y=54+i*37;
      return words(41,y+12,['计划','报表','收到'][i],71)+bar(86,y,208,v[i],160,[slate,ochre,teal][i],fog,15)+words(324,y+12,v[i],48);
    })+line(86+top*1.3,40,86+top*1.3,155,rose,2,'4 4')+choose(['计划','报表'],k,2),
      '报表 '+a+' 份，相当于计划的 '+a+'%。收到 '+b+' 份，比'+(k?'报表':'计划')+(b===top?'无差额':b>top?'多 '+(b-top)+' 份':'少 '+(top-b)+' 份')+'。查流转环节和多地记录后再解释差距。'];
  }];
  const allocation=()=>['把练习中的 120 份收益分给两组。固定乙组 6 个工分，拖动甲组劳动量，观察平均分配与按工分分配对各组收益的影响。未计其他分配条件。',[R('甲组工分',2,10,9,'分'),C('分配',['两组均分','按工分'])],([n,k])=>{
    const a=k?120*n/(6+n):60,b=120-a;
    return [head('劳动量与所得 · 简化比较',grass)+repeat(2,i=>{
      const x=90+180*i,t=i?6:n;
      return repeat(t,j=>person(x-51+25.5*(j%5),72+33*Math.floor(j/5),i?clay:teal,.75))+
        words(x,127,label(i)+'组 · '+t+' 工分',135)+tag(x,146,fmt(i?b:a,1)+' 份',118);
    })+track(0,n-2,8),
      (k?'按工分':'均分')+'，甲每工分 '+fmt(a/n,2)+' 份，乙每工分 '+fmt(b/6,2)+' 份。'+(!k&&n!==6?'劳动量有差异，所得不变，容易削弱积极性。':'对比两种分配规则与劳动贡献的关系。')];
  }];
  const enrollment=(title,names,note,q)=>['用一个假设样本追踪范围。拖动两级人数，后一组只能从前一组产生。比较各层人数，注意图中的人形只是计数单位。',[R(names[1],4,20,q,'人'),R(names[2]+'练习人数',1,20,7,'人'),C('分母',names.slice(0,2))],([a,b,k])=>{
    const n=Math.min(a,b),t=k?a:20;
    return [head(title+' · 假设 20 人',parchment)+repeat(20,i=>person(41+i%10*31,78+42*Math.floor(i/10),i<n?teal:i<a?ochre:slate,1))+
      repeat(3,i=>tag(61+119*i,144,names[i]+' '+[20,a,n][i],113,[fog,gold,mint][i]))+choose(names.slice(0,2),k,2),
      names[2]+' '+n+' 人，占'+names[k]+' '+t+' 人的 '+fmt(100*n/t,1)+'%。'+note+'。'];
  }];
  register([
    ["history.r848.040","从互助组到农业生产合作社","农业合作化采取自愿互利、典型示范和逐步推广的办法，经历农业互助组、初级农业生产合作社和高级农业生产合作社三个阶段。1956年，农业合作化基本完成。",'schedule','农业合作化的推进',['初期','发展','1956年'],['农业互助组','初级社','高级社'],['劳力互助','初级农业合作','合作化基本完成'],2],
    ["history.eighth-party-congress-social-needs-and-production@history/moe-junior-history-2025/101","用中共八大文件辨认制度建立后建设任务的变化","1956年中共八大提出集中力量发展社会生产力，满足人民日益增长的经济文化需要。大会文件标明当时的任务，衡量成效还要比较此后的生产和生活资料。",'promises','中共八大与建设任务','发展生产力',['大会文件','生产记录','群众生活调查'],0],
    ["history.ten-major-relationships-and-early-construction-debates","读《论十大关系》等史料，识别早期建设探索的问题","1956年毛泽东在《论十大关系》中讨论怎样统筹重工业、轻工业和农业等关系，探索适合中国情况的建设道路。次年又专门论述正确处理人民内部矛盾的问题。",'twinSources','同一作者的两次论述',['《论十大关系》','次年论述'],['1956年','1957年'],['部门统筹','人民内部矛盾'],1],
    ["history.great-leap-and-communes-claims-versus-evidence@history/moe-junior-history-2025/102","对照计划、报表和生活证据理解1958年建设失误","1958年“大跃进”中出现脱离资源和生产能力的高指标，浮夸风盛行。计划目标、报表数字和居民实际得到的物资可能相差很大，判断影响范围要比较多地记录。",'reportGap','档'],
    ["history.r846.024","人民公社化运动中的平均主义","1958年农村人民公社化运动迅速展开。一些地方在分配中忽视劳动贡献的差别，平均主义严重，挫伤了农民生产积极性。分析这一教训要把组织规模和实际劳动收益联系起来。",'allocation','分'],
    ["history.construction-exemplars-collective-work-and-evidence","从先锋模范个案理解社会主义建设中的集体劳动","1960年王进喜率领钻井队参加大庆石油会战，因艰苦奋斗被称为“铁人”。个人事迹能说明带头作用，油田建设的全貌还要结合钻井队和其他工种的协作记录。",'resistanceLinks','大庆油田建设',['王进喜','钻井队','其他工种'],['模范带头','队伍劳动','协作支持'],2],
    ["history.economic-adjustment-after-severe-difficulties","用1961年前后资料辨认国民经济调整与恢复","面对严重经济困难，1961年开始实行调整、巩固、充实、提高的方针。考察恢复情况，可以分别比较历年粮食供应、工业产量等指标。",'doubleLedger','1961年后恢复情况',['吨','台'],['甲地粮食供应','乙地机器产量'],47],
    ["history.r847.063","四个现代化目标的提出","1964年底，周恩来在三届全国人大一次会议上作政府工作报告，提出把我国建设成为具有现代农业、现代工业、现代国防和现代科学技术的社会主义强国。",'promises','1964年底政府工作报告','四个现代化',['报告目标','各领域行动','建设成效'],0],
    ["history.cultural-revolution-timeline-and-social-effects@history/moe-junior-history-2025/106","用分时段档案辨认“文化大革命”的起止与社会损失","1966年至1976年的“文化大革命”给国家和人民造成严重损失，教育、生产等受到冲击。1975年的整顿使一些领域有所恢复，1976年10月粉碎“四人帮”才标志这场动乱结束。",'schedule','教育生产档案的时间边界',['1966年','1975年','1976年10月'],['全面发动','整顿','动乱结束'],['教育生产受冲击','部分领域有所恢复','粉碎“四人帮”'],2],
    ["history.r848.042","“文化大革命”中民主与法制受到破坏","1966年“文化大革命”全面发动后，许多地方发生打砸抢，一些党政机关受到冲击，干部和知识分子等遭到批斗。正常工作和社会秩序受到破坏，教训之一是必须维护民主与法制。",'testimonySet','民主法制遭到破坏',['机关档案','教育记录','当事回忆'],['机关受冲击','教学受影响','个人经历'],'结合时间与地域讨论社会秩序遭破坏的范围',1],
    ["history.r847.067","1977年恢复高考","1977年，我国恢复高等学校招生考试制度。工人、农民、知识青年和应届毕业生等符合条件者可以报名，通过考试择优录取，人才选拔和教育秩序逐步恢复。",'enrollment','1977年恢复高考',['符合条件','报考','录取'],'报名资格、报考和录取需要分别核实',16],
    ["history.r847.069","拨乱反正与平反冤假错案","十一届三中全会前后，党和国家着手纠正过去的错误，复查和平反冤假错案。1981年，中共十一届六中全会通过关于新中国成立以来党的若干历史问题的决议，标志着在指导思想上完成拨乱反正。",'policyLife','复查个案与历史决议',['着手纠正','个案平反','1981年'],['复查文件','案件档案','六中全会决议'],['全会前后','逐案复核','指导思想拨乱反正'],2],
    ["history.science-milestones-and-first-earth-satellite","辨认“两弹一星”史事与首颗人造地球卫星的证据","1964年我国第一颗原子弹爆炸成功，1966年首次导弹核武器试验成功。1970年4月第一颗人造地球卫星“东方红一号”发射成功，标志我国航天事业取得重要突破。",'yearGap','档案中的三个技术节点',['1964','1966','1970'],['原子弹','导弹试验','东方红一号'],['首颗原子弹','首次导弹核武器试验','首颗人造地球卫星'],2],
    ["history.r847.065","人工合成结晶牛胰岛素的科学意义","1965年，我国科研人员合作完成人工合成结晶牛胰岛素。人工合成具有生物活性的蛋白质是生命科学的重要成就。研究成果获得确认与实际生产推广属于不同环节。",'testimonySet','1965年生命科学成果',['科研记录','成果鉴定','生产档案'],['人工合成','生物活性','后续推广'],'成果鉴定和生产推广必须分别核实',1],
    ["history.r848.043","屠呦呦团队与青蒿素的抗疟贡献","1972年，屠呦呦带领的科研团队成功提取青蒿素，相关药物挽救了许多疟疾患者的生命。2015年屠呦呦获得诺贝尔生理学或医学奖。科研突破和国际表彰相隔四十多年。",'yearGap','科研成果与国际表彰',['1972','2015'],['青蒿素研究','获诺奖'],['团队研究进展','屠呦呦获国际表彰'],1],
    ["history.r848.044","袁隆平与杂交水稻对粮食供给的贡献","1973年，袁隆平的杂交水稻研究实现历史性突破。后来他和团队又不断推进高产水稻研究，为保障我国粮食安全和改善世界粮食供给作出贡献。",'doubleLedger','杂交水稻与供给',['千克','块'],['每块试验田产量','试验田数'],57]
  ],{schedule,promises,twinSources,reportGap,allocation,resistanceLinks,doubleLedger,testimonySet,enrollment,policyLife,yearGap});

  const qinghai=()=>['拖动工程时点，试着沿线路从一个站到另一个站。灰色虚线为本图尚未通车的区段。仅示意相对位置与连通关系。',[R('时期',1,2,1,'段'),C('出发',['西宁','格尔木','拉萨']),C('到达',['西宁','格尔木','拉萨'],2)],([t,a,b])=>{
    const points=[[298,60],[150,88],[88,143]],names=['西宁','格尔木','拉萨'],reach=a===b||t===2||Math.max(a,b)<2;
    return [head(t===1?'一期已通车':'2006年 · 全线通车',grass)+ridge(219,139,1.3)+ridge(97,71,.9)+repeat(2,i=>{
      const ok=i<t,travel=i>=Math.min(a,b)&&i<Math.max(a,b);
      return line(...points[i],...points[i+1],ok?travel?clay:slate:slate,ok?6:3,ok?'':'5 4')+(ok?line(...points[i],...points[i+1],paper,2,'2 6'):'');
    })+repeat(3,i=>{
      const [x,y]=points[i];
      return tap(2,i,pin(x,y,i===a?blue:i===b?clay:slate)+tag(x+(i===1?55:-40),y+(i===2?-22:23),names[i],74));
    })+track(0,t-1,1,97,179,166),
      names[a]+' → '+names[b]+'。'+(t===1?'西宁至格尔木已通。':'格尔木至拉萨段也已通。')+(a===b?'起终点相同。':reach?'可沿图中铁路抵达。':'这时尚不能沿本图铁路全程抵达。')];
  }];
  const cosmos=(name,dates,events,records,q,kind)=>['以地球为观察起点，移动任务位置，切换要查的记录。轨道、距离和各段长度只示意事件关系。根据任务档案判断所选记录出现的阶段。',[R('任务位置',1,events.length,q,'步'),C('查找记录',records,1)],([t,k])=>{
    const orbit=kind===0,moon=kind===1,n=t-1,
      points=orbit?[[201,54],[201,54]]:moon?[[104,81],[282,100],[103,120]]:[[109,83],[273,106]],
      [x,y]=points[n],target=moon?'月球':'火星',handover=moon&&n===2;
    let art=head(name,night)+repeat(37,i=>dot((53*i+13)%353,38+(i*17%114),i%2?.9:1.3,ivory))+
      dot(73,101,35,teal)+path('M41 94L55 78L71 89L86 82L83 96L69 98L63 116Z M86 112L105 101L92 125Z',lime)+words(72,153,'地球',82,paper,13);
    if(orbit){art+=oval(73,101,50,52,'none',sky,1)+line(119,78,189,54,sky,2,'2 5')+
      (t===2?repeat(3,i=>line(188,61,58+i*20,88+i*11,gold,2,'3 4')):'')+words(266,113,t===2?'系统开通':'组网卫星发射',150,ivory);}
    else art+=dot(304,100,24,moon?fog:clay)+dot(308,89,8,moon?sandstone:earth)+dot(295,109,5,moon?sandstone:earth)+
      words(304,151,target,75,ivory,13)+path('M100 85Q185 35 282 95','none',sky,2)+(moon?path('M282 105Q163 156 107 120','none',handover?gold:slate,2):'');
    art+=place(x,y,rect(-24,-6,48,12,blue,1,sky)+repeat(7,i=>line(-20+6.4*i,-5,-20+6.4*i,5,sky,1))+rect(-7,-10,14,20,gold,2)+dot(0,0,4,earth),.82,-20);
    return [art+tag(orbit?242:181,orbit?145:103,dates[n],126,navy,paper)+words(orbit?237:181,orbit?79:57,records[k],136,gold,13)+track(0,n,events.length-1),
      dates[n]+' · '+events[n]+'。核对'+records[k]+'，'+(k===n?'对应当前节点。':k<n?'要回查前面阶段。':'尚未到相关阶段。')];
  }];
  const coastal=(title,initial,focus)=>['拖动年份，点选地点。换图例比较不同开放安排。图中仅标教材举例，沿海城市只画 14 城中的 4 例。按沿海方位简化，不表示政策覆盖边界。',[R('查看至',1980,1990,initial,'年'),C('政策图层',['全部','经济特区','沿海开放城市','浦东开发']),C('查地点',['珠海','深圳','汕头','厦门','广州','上海','天津','大连','海南','浦东'],focus)],([t,k,n])=>{
    const names=['珠海','深圳','汕头','厦门','广州','上海','天津','大连','海南','浦东'],p=[[111,151],[139,146],[173,133],[194,119],[113,126],[220,87],[197,48],[256,44],[65,172],[232,93]],
      category=i=>i===9?3:i<4||i===8?1:2,when=i=>i===9?1990:i===8?1988:i<4?1980:1984,types=['全部','经济特区','沿海开放城市','浦东开发'],
      show=i=>t>=when(i)&&(!k||category(i)===k),hits=names.filter((_,i)=>show(i)).length;
    return [board(sky)+path('M0 0H301L265 51L241 34L227 53L199 46L198 59L221 69L233 94L200 103L202 121L169 142L137 150L112 157L61 160L50 136L0 144Z',grass)+oval(65,172,16,9,grass)+
      tag(85,24,t+' 年 · '+hits+' 处',144,navy,paper)+tag(81,66,names[n],104,paper)+
      line(81,80,...p[n],deep,1,'4 4')+repeat(10,i=>{
        const [x,y]=p[i];
        return tap(2,i,dot(x,y,12,'transparent')+(show(i)?category(i)===1?dot(x,y,6,clay,paper):rect(x-6,y-6,12,12,category(i)===2?blue:teal,2,paper):dot(x,y,4,slate))+
          (n===i?dot(x,y,10,'none',rose,2):''));
      })+tag(289,134,types[k],130)+track(0,t-1980,10,105,179,224),
      title+'。'+names[n]+' · '+when(n)+' 年'+types[category(n)]+'。'+(t<when(n)?'较查看年份晚。':show(n)?'已在当前图层。':'被当前图例筛去。')+'图上高亮 '+hits+' 处，仅计图示记录。'];
  }];
  register([
    ["history.r847.074","青藏铁路全线通车","青藏铁路西宁至格尔木段先通车，格尔木至拉萨段于2006年通车，全线贯通。铁路把拉萨接入全国铁路网，为人员来往和货物运输提供了新通道。",'qinghai','通车'],
    ["history.eight-lower-index-launch-opening-and-return-as-separate-civil-space-milestones","给航天与导航档案中的发射、开通、着陆和返回分别定年","2020年6月，北斗三号全球卫星导航系统最后一颗组网卫星发射成功。7月，系统正式开通，提供全球导航服务。发射入轨和系统开通是两个技术节点。",'cosmos','北斗三号',['2020年6月','2020年7月'],['最后一颗组网卫星发射','系统正式开通'],['发射记录','全球系统开通记录'],1,0],
    ["history.r847.086","嫦娥五号月球采样返回","2020年，嫦娥五号完成月球采样返回任务，我国首次实现地外天体采样返回。把月球样品带到地球，使科学家能在地面实验室进一步研究月球物质。",'cosmos','嫦娥五号',['2020年出发','2020年月面','2020年返回'],['飞向月球','月面采样','样品回到地球'],['发射','采样','地面研究样品'],2,1],
    ["history.r848.048","天问一号与我国首次火星探测任务","2020年7月，天问一号探测器发射升空。2021年5月，它的着陆巡视器在火星乌托邦平原着陆。一次星际探测包括从地球出发和到达目标天体等多个阶段。",'cosmos','天问一号',['2020年7月','2021年5月'],['发射升空','着陆巡视器着陆'],['发射记录','乌托邦平原着陆'],1,2],
    ["history.r844.016","恢复中华人民共和国在联合国的合法席位","1971年10月25日，第26届联合国大会通过第2758号决议，恢复中华人民共和国在联合国的一切权利，承认其政府的代表是中国在联合国的唯一合法代表。",'powers','恢复联合国合法席位',['第26届联大','2758号决议','中国代表权'],['1971年10月25日通过决议','恢复中华人民共和国一切权利','核对中国唯一合法代表'],1],
    ["history.r847.066","中日邦交正常化与和平友好条约","1972年，日本首相田中角荣访华，中日双方发表联合声明，实现邦交正常化。1978年，两国又签订《中日和平友好条约》，在条约中确认发展和平友好关系的原则。",'twinSources','中日双边文件',['联合声明','和平友好条约'],['1972年','1978年'],['邦交正常化','条约确认原则'],0],
    ["history.r847.078","亚太经合组织与上海合作组织","1991年中国加入亚太经合组织，参与区域经济合作。2001年，中国等六国在上海宣布成立上海合作组织，推动成员国在安全、经济等领域合作。加入现有机构和参与创建新机构是两种不同经历。",'alignment','两种合作经历','亚太经合组织','上海合作组织',['1991年加入','区域经济合作'],['2001年参与创建','多领域合作'],'区域合作','参与方式与成立时间各异'],
    ["history.read-diplomatic-speech-and-event-record-as-different-historical-evidence","用中非论坛会场与讲话核对不同层次的外交史实","2006年11月，中非合作论坛北京峰会举行。11月4日的讲话回顾了铁路、医疗等合作。会场照片的具体拍摄日要查会议日程，工程开通日则要查项目档案。",'testimonySet','2006年北京峰会影像',['会场照片','峰会日程','讲话档案'],['会场线索','会议日期','11月4日讲话'],'工程开通日需另找工程档案，照片日期亦需辨认场次',0],
    ["history.r847.077","中国参加联合国维和与海上护航","中国派出人员参加联合国维和行动，承担工程、医疗等任务。2008年起，中国海军赴亚丁湾、索马里海域执行护航任务，保护船舶航行安全。不同合作行动有各自的任务安排。",'alignment','维和与护航','联合国维和','海上护航',['工程医疗等','参与维和'],['2008年起赴相关海域','保护航行安全'],'国际合作','按具体任务核对'],
    ["history.r847.085","共建“一带一路”的提出与合作项目","2013年，中国先后提出共建丝绸之路经济带和21世纪海上丝绸之路的倡议。各方通过协商，推进基础设施联通、经贸往来等合作，项目进展需逐项核实。",'projectMilestones','丝路合作项目',['2013年倡议','各方协商','项目进展'],['提出陆海合作构想','查项目协议','查各项目的真实进展'],1],
    ["history.r847.068","真理标准问题的讨论与思想解放","1978年，《实践是检验真理的唯一标准》发表，引发全国性讨论。讨论强调从实践出发检验认识，推动思想解放，为中共十一届三中全会的召开作了思想准备。",'causal','1978年思想解放','思想解放要求','文章发表','全国讨论','讨论为十一届三中全会作思想准备。',1],
    ["history.third-plenum-1978-and-economic-center","用十一届三中全会文件定位改革开放的历史转折","1978年12月，中共十一届三中全会作出把党和国家工作中心转移到经济建设上来、实行改革开放的历史性决策。此后各项改革逐步展开。",'policyLife','十一届三中全会',['1978年12月','地方执行','实际成效'],['全会公报','地区改革档案','企业与家庭资料'],['工作中心转移与改革开放','核实各地改革举措','对照前后变化'],1],
    ["history.first-special-economic-zones-and-place-based-open-policy","辨认首批经济特区与对外开放试点的地点及作用","1980年，深圳、珠海、汕头、厦门四个经济特区相继设立，试行开放政策并探索经济管理办法。后来开放的沿海城市另有开放时间和政策。",'coastal','首批四地',1980,1],
    ["history.urban-reform-1984-and-coastal-opening-expansion","比较城市经济改革全面展开和沿海开放范围扩大","1984年我国进一步开放大连、天津、上海、广州等14个沿海港口城市，扩大了对外经济联系。沿海开放城市与此前设立的经济特区属于不同的开放安排。",'coastal','沿海开放城市',1984,7],
    ["history.hainan-pudong-and-deepening-of-opening","用海南和上海浦东案例识别扩大开放的新阶段","1988年我国设立海南省，建立海南经济特区。1990年作出开发开放上海浦东的决定，进一步发挥上海对长江流域经济发展的带动作用。",'coastal','海南与上海浦东',1988,9]
  ],{qinghai,cosmos,powers,twinSources,alignment,testimonySet,projectMilestones,causal,policyLife,coastal});

  const wages=()=>['模拟同一工厂档案。打开授权文件、当期工资表和上期工资表，逐步补齐前后依据。金额是假设，按同一班组、同一月份长度比较。',[R('工资表已查',0,2,1,'张'),R('当期工资',60,140,103,'元'),C('研究问题',['能否自主经营','工资有无变化'],1)],([n,a,k])=>[
    head('企业改革 · 同一班组资料',parchment)+repeat(3,i=>{
      const x=62+i*118;
      return tap(0,i,slip(x-53,43,106,85,k?i>0&&i<=n:i===0)+words(x,64,['授权文件','当期工资','上期工资'][i],92,earth)+
        words(x,92,i>n?'待查':['安排订单',a+' 元','100 元'][i],91)+(!i?seal(x+30,109,.48):i<=n?bar(x-42,103,84,i>1?100:a,140,teal,fog,11):''));
    })+tag(180,146,k?'工资表 '+n+' 张':'核实权限',196)+track(1,a-60,80),
    '练习设定当期 '+a+' 元。已查 '+n+' 张工资表。'+(!k?'文件明确允许安排订单。':n<2?'前后材料还不齐。':'比上期'+(a===100?'持平':(a<100?'少 ':'多 ')+abs(a-100)+' 元')+'。不能只用销售额替代工资。')]];
  const versions=(title,dates,sources,topics,meanings,q)=>['把两份文件按日期放在一起，翻阅原始出处、主题和制度含义三层索引。移动对读标记，核验选择的说明能否用相应时期的材料支持。内容为教材摘要。',[R('索引层',1,3,q,'层'),C('定位',sources,1),C('核对',topics)],([d,i,k])=>{
    const rows=[sources,topics,meanings],match=i===k;
    return [head(title,parchment)+repeat(2,j=>{
      const x=91+178*j;
      return tap(1,j,slip(x-78,44,156,107,j===i)+tag(x,64,dates[j],131,j===i?navy:fog,j===i?paper:earth)+
        words(x,101,rows[d-1][j],133,ink)+line(x-61,119,x+31,119,rock,1)+line(x-61,129,x+34,129,rock,1)+
        (j===k?seal(x+51,127,.72):''));
    })+track(0,d-1,2,75,180,210),
      dates[i]+' · '+rows[d-1][i]+'。要核实“'+topics[k]+'”，'+(match?'本材料对应。':dates[k]+'的'+sources[k]+'更直接。')+(d===3?'核查内容有助于区分相近说法。':'可翻至第 3 层看制度含义。')];
  }];
  const schoolFees=()=>['按年翻看义务教育政策，选择地区和费用。色块表示本组资料能核实的推广范围。同一学校有多项资助，应分别查条件。',[R('学年',2006,2008,2006,'年'),C('学生所在',['西部农村','其他农村','城市'],1),C('费用',['学杂费','教科书','寄宿补助'])],([t,n,k])=>{
    const places=['西部农村','其他农村','城市'],fees=['学杂费','教科书','寄宿补助'];
    return [head(t+' 年 · '+fees[k],grass)+repeat(3,i=>{
      const x=61+119*i,ok=!k&&i<=t-2006;
      return tap(1,i,rect(x-54,44,108,109,n===i?paper:fog,7,n===i?copper:'none',2)+
        (i===2?city(x,88,1.1):house(x-17,88,.74)+tree(x+15,89,.74))+
        words(x,110,places[i],92)+tag(x,134,k?'另查条件':ok?'已推广':'尚未覆盖',94,ok?mint:peach));
    })+track(0,t-2006,2,61,179,238),
      t+' 年 · '+places[n]+' · '+fees[k]+'。'+(k?'本表不能据免学杂费直接判定这项。':'此类学生从 '+(2006+n)+' 年进入该政策推广范围。')];
  }];
  const counties=()=>['核对练习档案里三县的脱贫人口、摘帽县数和工作队数。拖动汇总范围，再切换展示单位。各栏为虚拟示例，均按同一时段、同一标准。',[R('汇总范围',1,3,2,'县'),C('指标',['脱贫人口','摘帽县','驻村工作队']),C('单位',['基本单位','万为单位'])],([n,k,h])=>{
    const data=[[4200,9500,7300],[1,1,1],[12,24,16]],unit=['人','县','个队'][k],v=t=>h?fmt(t/10000,4)+'万'+unit:t+unit;
    return [head(['脱贫人口','摘帽县','驻村工作队'][k]+' · 同期样本',grass)+repeat(3,i=>{
      const x=61+119*i;
      return tap(0,i+1,fade(i<n?1:.42,house(x,80,.9)+tag(x,101,label(i)+'县',88)+words(x,129,v(data[k][i]),103)));
    })+tag(180,151,'合计 '+v(sum(data[k].slice(0,n))),215,mint)+track(0,n-1,2,61,181,238),
      '合并 '+n+' 县的同类记录，共 '+v(sum(data[k].slice(0,n)))+'。'+(h?'换为万作单位，数值除以 10000。':'注意各栏计数单位。')+'不能把县、队与人数相加。'];
  }];
  register([
    ["history.distinguish-enterprise-autonomy-from-worker-pay-by-linking-two-dated-records","区分企业能作决定和职工收入已有改变","1984年以后，以城市为重点的经济体制改革全面展开。扩大企业经营自主权，让企业能根据市场需求组织生产，并把职工收入与劳动贡献更紧密地联系起来。",'wages','班组'],
    ["history.socialist-market-economy-target-and-institutions","用1992和1993年文献区分市场经济体制目标与制度安排","1992年中共十四大提出建立社会主义市场经济体制的改革目标。1993年中共十四届三中全会对这一目标作出具体部署，此后相关制度逐步建立和完善。",'versions','市场经济体制改革',['1992年','1993年'],['十四大','十四届三中全会'],['目标','具体安排'],['提出体制改革目标','部署落实改革目标'],2],
    ["history.r847.073","邓小平南方谈话与改革方向","1992年，邓小平在南方谈话中强调发展，指出计划和市场都是经济手段，推动人们进一步解放思想。同年中共十四大明确提出建立社会主义市场经济体制的目标。",'twinSources','1992年改革文献',['南方谈话','十四大报告'],['1992年较早','1992年稍后'],['计划与市场','体制改革目标'],0],
    ["history.r847.079","中国加入世界贸易组织","经过长期谈判，2001年11月世界贸易组织部长级会议批准中国加入。12月11日，中国正式成为成员。加入世界贸易组织标志中国对外开放进入新阶段。",'schedule','加入世界贸易组织',['谈判期间','2001年11月','12月11日'],['谈判','批准','正式加入'],['开展谈判','部长级会议批准','成为正式成员'],2],
    ["history.r847.070","社会主义初级阶段和党的基本路线","1982年中共十二大提出建设有中国特色的社会主义。1987年中共十三大系统阐述社会主义初级阶段理论，明确以经济建设为中心，坚持四项基本原则，坚持改革开放的基本路线。",'versions','建设道路与基本路线',['1982年','1987年'],['十二大','十三大'],['中国特色社会主义','基本路线'],['提出建设方向','系统阐述初级阶段理论'],2],
    ["history.deng-xiaoping-theory-and-fifteenth-congress","用中共十五大文献定位邓小平理论成为指导思想","邓小平理论在改革开放和社会主义现代化建设实践中形成，围绕什么是社会主义、怎样建设社会主义等问题展开。1997年中共十五大把邓小平理论确立为党的指导思想。",'versions','理论形成与正式确立',['实践探索期','1997年'],['改革讲话','十五大文件'],['理论的形成','确立为指导思想'],['探索怎样建设社会主义','邓小平理论正式确立'],1],
    ["history.r845.014","“三个代表”重要思想与中共十六大","“三个代表”重要思想强调中国共产党要始终代表中国先进生产力的发展要求、中国先进文化的前进方向、中国最广大人民的根本利益。2002年，中共十六大把这一重要思想确立为党的指导思想。",'testimonySet','“三个代表”重要思想',['生产力','文化','人民利益'],['发展要求','前进方向','根本利益'],'2002年中共十六大将其确立为党的指导思想',2],
    ["history.seventeenth-congress-and-scientific-development","用中共十七大和十八大文献追踪科学发展观的制度时序","2007年中共十七大将科学发展观写入党章，2012年中共十八大将其确立为党的指导思想。考察全面协调可持续发展，除经济总量还要看民生、区域差异和资源环境。",'versions','科学发展观与党章',['2007年','2012年'],['十七大','十八大'],['写入党章','确立指导思想'],['制度文本出现','确立为党的指导思想'],2],
    ["history.nineteenth-congress-guiding-thought-and-social-contradiction","用中共十九大报告辨认新时代的阶段判断","2017年中共十九大指出，我国社会主要矛盾已经转化为人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾。与1956年的表述比较，要同时关注需要和发展条件的变化。",'versions','两次大会所提需要与发展',['1956年','2017年'],['八大文件','十九大报告'],['经济文化需要','美好生活需要'],['集中力量发展生产力','发展不平衡不充分'],2],
    ["history.eighteenth-congress-china-dream-and-centenary-goals","从2012年会议与后续讲话辨认中国梦和奋斗目标","2012年11月，中共十八大召开。同月，习近平在参观《复兴之路》展览时提出，实现中华民族伟大复兴是中华民族近代以来最伟大的梦想。",'twinSources','2012年11月的两份材料',['会议资料','展览讲话'],['本月较早','本月稍后'],['中共十八大','中国梦与复兴'],1],
    ["history.evaluate-century-historical-lessons-across-periods","用不同时期的具体选择说明历史经验","2021年中共十九届六中全会通过总结党的百年奋斗重大成就和历史经验的决议。新中国成立初期优先发展重工业，改革开放初期农村推行家庭联产承包责任制，分别回应工业基础薄弱和农民生产积极性等问题。",'alignment','联系实际的两项选择','新中国初期','改革开放初期',['优先发展重工业','回应工业薄弱'],['推行家庭联产承包','调动农民积极性'],'回应现实问题','2021年决议是后来总结'],
    ["history.r848.047","习近平新时代中国特色社会主义思想写入党章和宪法","2017年中共十九大把习近平新时代中国特色社会主义思想确立为党的指导思想并写入党章。2018年十三届全国人大一次会议通过宪法修正案，将这一思想载入宪法。两次会议修改的文件不同。",'versions','同一思想写入不同文件',['2017年','2018年'],['党的十九大','十三届人大一次会议'],['党章','宪法'],['确立指导思想并写入','通过宪法修正案'],1],
    ["history.r848.046","全面深化改革与全面推进依法治国的两次决定","2013年中共十八届三中全会对全面深化改革作出整体部署。2014年中共十八届四中全会专门研究全面推进依法治国，明确建设中国特色社会主义法治体系、建设社会主义法治国家的总目标。",'versions','两次全会决定',['2013年','2014年'],['十八届三中全会','十八届四中全会'],['全面深化改革','全面推进依法治国'],['改革整体部署','建设社会主义法治国家'],1],
    ["history.r847.080","1982年宪法与依法治国写入宪法","1982年，五届全国人大五次会议通过宪法。1997年中共十五大提出依法治国的基本方略。1999年，全国人大通过宪法修正案，将依法治国、建设社会主义法治国家写入宪法。",'yearGap','宪法与依法治国',['1982','1997','1999'],['宪法通过','基本方略提出','修正案通过'],['全国人大','中共十五大','全国人大修宪'],2],
    ["history.constitutional-events-calendar","分别标注国家宪法日、宣誓实施与誓词修订","2014年，全国人大常委会决定将12月4日设为国家宪法日。我国从2016年起实行宪法宣誓制度，2018年修订了宣誓誓词。这三个时间分别对应纪念日设立、制度实施和誓词修订。",'schedule','宪法日与宣誓制度',['2014年','2016年','2018年'],['纪念日','宣誓','誓词'],['设12月4日为国家宪法日','实行宣誓制度','修订誓词'],2],
    ["history.r847.082","民法典的编纂与施行","2020年，十三届全国人大三次会议通过《中华人民共和国民法典》，2021年1月1日起施行。民法典把民事法律规范系统编排，是新中国成立以来第一部以法典命名的法律。",'versions','民法典的两个日期',['2020年','2021年元旦'],['表决记录','施行日期条款'],['通过','施行'],['大会通过法典','法典开始施行'],1],
    ["history.r847.083","总体国家安全观与全民国家安全教育日","2014年，总体国家安全观提出，强调统筹发展和安全。2015年通过的国家安全法将每年4月15日定为全民国家安全教育日，以多种形式开展国家安全教育。",'versions','国家安全与教育日',['2014年','2015年'],['理念提出','国家安全法'],['总体国家安全观','国家安全教育日'],['统筹发展和安全','4月15日为教育日'],2],
    ["history.separate-healthcare-scheme-coverage-and-actual-use-in-period-records","用同一阶段资料区分农村医疗覆盖、参保与实际使用","2003年起，我国逐步开展新型农村合作医疗试点，通过个人缴费、集体扶持和政府资助筹集资金，分担农民医疗费用。参保人员中，只有实际办理报销者才计入报销人数。",'enrollment','新农合登记',['在册','参保','报销'],'同期同一参保者多次报销只算一人',17],
    ["history.agricultural-tax-abolition-and-public-service-expansion","用法令和农户记录理解取消农业税及农村公共服务变化","2005年12月，全国人大常委会决定废止农业税条例，决定自2006年1月1日起施行。全国取消农业税，减轻了农民负担，改变了长期向农民征收农业税的制度。",'policyLife','取消农业税',['2005年12月','2006年元旦','农户支出'],['废止决定','生效条款','同户前后账簿'],['废止农业税条例','正式施行','家庭负担变化'],2],
    ["history.date-the-rollout-of-compulsory-school-fee-relief-by-region-and-beneficiary","按年份、地区和受益对象还原义务教育减免费用的推广","2006年，西部地区农村义务教育学生首先免除学杂费，2007年推广到全国农村，2008年覆盖城乡。免费教科书和寄宿生生活补助另有相应政策条件。",'schoolFees','免学杂费'],
    ["history.r847.072","总体达到小康与全面建设小康社会","到20世纪末，我国人民生活总体达到小康水平，但发展仍不平衡。2002年中共十六大提出全面建设小康社会的奋斗目标，强调让发展成果惠及更广泛的人群。",'versions','小康的阶段判断',['20世纪末','2002年'],['生活水平资料','十六大报告'],['总体达到','全面建设'],['仍存在发展差异','提出覆盖更广目标'],3],
    ["history.first-centenary-goal-and-moderate-prosperity-milestones","给全面建成小康社会的阶段目标及宣告定年","2021年7月1日，中国宣布实现第一个百年奋斗目标，全面建成小康社会。脱贫成就是其中一个方面，还可结合教育、住房等领域的变化理解。",'testimonySet','2021年7月1日宣告',['脱贫统计','教育记录','住房资料'],['脱贫情况','受教育条件','居住条件'],'用多领域资料说明全面建成小康，保留各项实际发生日期',0],
    ["history.poverty-alleviation-outcome-and-threshold-interpretation","用脱贫统计的口径说明2020年底的攻坚结果","到2020年底，我国现行标准下农村贫困人口全部脱贫，贫困县全部摘帽。人口脱贫以人为单位，摘帽反映县的认定变化。统计时应分别列出人数和县数。",'counties','统计'],
    ["history.r848.045","科教兴国战略与经济增长的动力","1995年，中共中央确定实施科教兴国战略，强调经济建设要依靠科技进步和劳动者素质的提高。加强基础研究和发展教育，分别为技术进步和人才培养创造条件。",'resistanceLinks','科教兴国',['教育','基础研究','经济建设'],['提高劳动者素质','为技术进步创造条件','依靠科技和人才'],2],
    ["history.one-country-two-systems-proposal-and-negotiation","用早期文件区分“一国两制”构想与谈判方案","“一国两制”以一个中国为前提，国家主体坚持社会主义制度，香港、澳门保持原有资本主义制度和生活方式长期不变。中国分别于1997年7月1日和1999年12月20日对香港、澳门恢复行使主权。",'handover','交接'],
    ["history.r847.075","从两岸探亲到汪辜会谈","1987年，台湾当局调整政策，开放台湾居民赴大陆探亲。1993年，海协会与海基会负责人在新加坡举行汪辜会谈。在民间往来扩大的基础上，两岸协商取得进展。",'yearGap','两岸往来与协商',['1987','1993'],['开放探亲','汪辜会谈'],['民间往来扩大','新加坡协商'],1],
    ["history.distinguish-economic-agreement-policies-and-observed-local-uptake","用港澳经贸材料区分文件安排和实际使用","2003年，内地分别与香港、澳门签署更紧密经贸关系安排，为货物贸易、服务贸易等提供便利。协议列出适用条件，企业的申报记录能说明具体措施如何使用。",'testimonySet','港澳经贸安排',['2003年文本','企业申报','办理记录'],['便利措施','申请主体','具体使用'],'措施、申请与实际使用分别取证',1]
  ],{wages,versions,twinSources,schedule,testimonySet,alignment,yearGap,enrollment,policyLife,schoolFees,counties,resistanceLinks,handover});

  const bridge=()=>['把 2018 年大桥的开通与之后的客流分开核实。调节假设记录，在同月对同月和年对月中选择可比的范围。构图仅示意三地联系。',[R('后期月客流',25,95,68,'万人次'),C('前期资料',['建成照片','同月客流','全年客流'])],([n,k])=>{
    const p=[[290,98],[51,70],[51,135]],d=n-50;
    return [head('港珠澳大桥 · 练习数据',sky)+path('M0 44L92 44L106 80L74 131L94 151H0Z M360 54L254 58L241 116L360 145Z',grass)+
      repeat(2,i=>line(...p[i+1],120,98,slate,8))+line(120,98,290,98,slate,8)+line(120,98,290,98,paper,1,'4 4')+
      repeat(2,i=>rect(140+72*i,60,7,62,ocean,1)+line(110+72*i,94,143+72*i,62,ocean,2)+line(143+72*i,62,179+72*i,94,ocean,2))+
      repeat(3,i=>tag(...p[i],['香港','珠海','澳门'][i],78))+tag(183,147,['照片','同月','全年'][k]+'对比 · '+n+' 万人次',194,mint)+track(0,n-25,70),
      '前期材料为'+['建成照片，不能量化客流','同月 50 万人次，后期'+(d===0?'持平':(d<0?'减少':'增加')+abs(d)+' 万人次')+'，还需查其他影响','全年统计，不能与单月直接求增幅'][k]+'。后期样本 '+n+' 万人次。'];
  }];
  const champions=()=>['把 1981 年至 1986 年作为一段观察窗口。分别记录经过的年数、涉及的年份和本题世界大赛连冠次数。五次冠军来自不同赛事，图中不逐年分配比赛。',[R('起点后',0,5,5,'年'),C('计数',['间隔','含首尾','连冠记录'])],([n,k])=>{
    const ans=[n+' 年',n+1+' 个年份',n===5?'五连冠':'未展开中间赛事'][k];
    return [head('中国女排 · 不同计数口径',parchment)+repeat(6,i=>{
      const x=37+57*i;
      return (i<5?line(x,69,x+57,69,i<n&&k===0?copper:slate,4):'')+
        tap(0,i,dot(x,69,11,i<=n?teal:slate,paper,2)+words(x,100,1981+i,51));
    })+tag(180,137,ans,252,mint)+track(0,n,5,37,180,285),
      '1981 年至 '+(1981+n)+' 年。'+['相隔 '+ans+'。','共涉及 '+ans+'。','连冠次数须看比赛记录，'+ans+'。'][k]];
  }];
  const olympics=()=>['切换赛事档案和字段。选择“同年”检验，检查能否从两个不同系列的届次反推年份间隔。',[C('档案',['夏奥会','夏残奥会']),C('取值',['届次','举办年']),C('观察',['单项','两项比较'],1)],([i,k,h])=>{
    const series=['夏奥会','夏残奥会'],value=j=>k?'2008 年':'第 '+[29,13][j]+' 届';
    return [head('北京 · 两项系列赛事')+repeat(2,j=>tap(0,j,fade(i===j||h?1:.3,oval(91+j*178,78,73,36,j?teal:clay)+oval(91+j*178,78,63,28,'none',paper,2)+
      words(91+j*178,84,value(j),107,paper)+focusTag(91+j*178,137,141,series[j],j===i))))+choose(['届次','举办年'],k,1),
      series[i]+'，'+value(i)+'。'+(h?k?'两项赛事在同一年举行，夏奥会在先。':'系列各自编号，届次差无法表示相距年数。':'单项记录无法比较两项的举办先后。')];
  }];
  register([
    ["history.bay-infrastructure-source","把港珠澳大桥建成记录与交流效果分开取证","2018年港珠澳大桥开通，香港、珠海、澳门之间有了新的公路通道。建成照片能呈现桥梁面貌，分析跨区客流变化还要比较口径一致的历年通行记录。",'bridge','交流'],
    ["history.r847.088","中国女排与世界大赛五连冠","1981年，中国女排首次夺得世界杯冠军，随后在世锦赛、奥运会、世界杯等世界大赛中接连夺冠，到1986年实现五连冠。这段经历鼓舞了当时的社会公众。",'champions','时距'],
    ["history.parallel-sport-editions","区分同年体育赛事的届次和举办年份","2008年北京先后举办第29届夏季奥运会和第13届夏季残奥会。两项赛事各自累计届次，共用同一个举办年份。用届次推断举办顺序时，应先确定比较的是同一系列的赛事。",'olympics','编号']
  ],{bridge,champions,olympics});

  const romanRoles=()=>['按原始问题点选政务，再点击相应机构。对读“名义地位”与“实际决策”，检查只看到机构名称会漏掉什么。节点大小不表示权力大小。',[C('核实',['日常政务','决策权','形式最高','维护平民']),R('机构位置',1,4,2,'处'),C('图示',['独立研判','对照角色'])],([k,t,h])=>{
    const i=t-1,names=['执政官','元老院','公民大会','保民官'],roles=['日常政务','重要决策','形式最高','维护平民'],x=j=>49+87*j;
    return [head('罗马共和国 · 职权去向',parchment)+line(x(k),69,x(i),108,i===k?teal:rose,4)+
      repeat(4,j=>blockLabel(0,j,k,x(j),56,roles[j],83)+tap(1,j+1,
        (h?line(x(j),69,x(j),110,slate,1,'3 4'):'')+(j===0?person(x(j)-9,126,teal,.67)+person(x(j)+9,126,clay,.67):j===1?temple(x(j),124,.7):
         repeat(j===2?4:1,r=>person(x(j)+(j===2?14*r-21:0),125,r%2?teal:clay,.69)))+focusTag(x(j),142,82,names[j],j===i)))+track(1,i,3,49,177,261),
      roles[k]+' → '+names[i]+'。'+(k===i?'材料支持。':h?'查 '+names[k]+'，另核对 '+names[i]+' 所负责的 '+roles[i]+'。':'核对名义地位与实际角色，试着调整连线。')+(h?'虚线示意教材联系。':'可展开角色对照。')];
  }];
  const punic=()=>['分三段查看罗马与迦太基争夺西地中海的过程。点选地区，切换两个时点，对照岛屿归属与城市结局。图只表示相对位置，岛内区域不划界。',[R('档案时点',1,3,2,'段'),C('地点',['罗马','西西里岛','迦太基'],1)],([t,k])=>{
    const periods=['前264年 · 战争开始','第一次战争后','前146年 · 第三次战争结束'],names=['罗马','西西里岛','迦太基'],p=[[211,58],[233,128],[135,146]],
      facts=['在意大利半岛，参与三次战争。',t>1?'罗马在第一次战争后获得岛上部分地区。':'此时不能提前标注第一次战后的变动。',t===3?'第三次战争中迦太基被罗马灭亡。':'当时的北非强国，仍与罗马竞争。'];
    return [head(periods[t-1],sky)+path('M0 37H210L223 63L271 89L262 111L237 110L253 93L213 80L192 54L107 65L86 104L18 89Z',grass)+
      path('M0 133L107 140L139 125L169 137L175 160L256 170L360 138V200H0Z',grass)+path('M211 125L259 114L242 142Z',t>1?sand:grass,clay)+
      words(87,111,'西地中海',105,blue)+repeat(3,i=>{
        const [x,y]=p[i];
        return tap(1,i,pin(x,y,i===k?copper:slate)+focusTag(x+[65,70,-66][i],y,99,names[i],k===i));
      })+track(0,t-1,2),
      periods[t-1]+'。'+names[k]+'，'+facts[k]+'从战争起止年份相减得 118 年，这段时间内先后有三次战争。'];
  }];
  const titlesPower=()=>['把“称号保持”“称号改变”分别和“提名”“决定任命”搭配。对比两阶段，检查尊号记录能否直接证明实际权力。图为模拟档案，与屋大维实际纪年分列。',[C('后期称号',['沿用','新称号']),C('后期权限',['只能提名','决定任命'],1),C('证据',['称号记录','任命记录','合看'],2)],([a,b,k])=>{
    const rows=[['旧称号','只能提名'],[a?'新称号':'旧称号',b?'决定任命':'只能提名']];
    return [split('模拟早期','模拟后期')+repeat(2,i=>{
      const x=91+178*i;
      return (k===1?tag(x,70,'称号未查',122,fog):slip(x-70,50,140,47,!!(a&&i))+words(x,80,rows[i][0],116))+
        (k===0?tag(x,137,'权限未查',121,fog):temple(x,133,.68)+tag(x,155,rows[i][1],121,b&&i?mint:parchment));
    })+words(180,188,k===2?'两类记录对照':'已隐藏一类信息',261),
      '练习中后期为'+rows[1].join('，')+'。'+(k===0?'称号记录无法独自证明取得任命权的时间。':k===1?'任命记录可以说明权限变化，无法给称号定年。':a===b?'两项是否同时发生还要查具体日期。':'称号和权力变化并不同步。')];
  }];
  const romanSplit=()=>['移动时间窗，观察东西两条带何时分开，何时有一条终止。把记录点放在东部或西部，检查“灭亡”能否同时用于两边。仅示意政权延续，横向间距不按年数。',[R('时间窗',1,4,3,'处'),C('观察',['西部','东部'],1)],([t,k])=>{
    const dates=['前27年','395年','476年','476年以后'],x=48+(t-1)*89;
    return [head('罗马政权 · '+dates[t-1],parchment)+line(34,95,137,95,ocean,11)+
      repeat(2,i=>{
        const y=62+i*67,c=i===k?teal:slate;
        return tap(1,i,line(137,95,159,y,c,9)+line(159,y,i?321:226,y,c,9)+(i?arrow(313,y,341,y,c,6):line(226,y-10,226,y+10,copper,5))+
          focusTag(i?234:285,y+(i?-23:0),96,i?'东部':'西部',i===k));
      })+line(x,38,x,46,rose,2,'4 3')+line(x,125,x,159,rose,2,'4 3')+dot(x,158,4,rose)+track(0,t-1,3,48,180,267),
      dates[t-1]+' · '+(k?'东部':'西部')+'。'+(t===1?'进入帝国时代，还未分裂。':t===2?'东西分立，两部共存。':k?'东罗马帝国以君士坦丁堡为中心继续存在。':'西罗马帝国于 476 年灭亡。')];
  }];
  const territories=()=>['在简化的帝国范围内移动观察点 P，Q 固定。分别打开早期范围与 843 年分割线。检查同一底色和后期分区能否同时成立。仅演示图例与相对方位，不复原实际国界。',[R('观察点位置',1,9,2,'格'),C('显示',['早期范围','后期分区','两期叠合'],2)],([t,k])=>{
    const n=Math.floor((t-1)/3),x=44+(t-1)*34;
    return [head(k===0?'9 世纪初 · 共同底色':k===1?'843 年 · 分割线':'早期轮廓与后期分割线',sky)+
      path('M17 51H343V154H17Z',k===1?snow:grass,forest,3)+(k?line(129,51,129,154,copper,3,'6 5')+line(231,51,231,154,copper,3,'6 5')+
        repeat(3,i=>words(74+103*i,74,['西','中','东'][i],80)):'')+
      repeat(9,i=>tap(0,i+1,rect(27+i*34,83,34,46,'transparent')+dot(44+i*34,104,3,slate)))+
      pin(x,99)+words(x,124,'P',27,rose)+pin(282,117,blue)+words(282,142,'Q',27,blue)+track(0,t-1,8,44,178,272),
      'P 在第 '+t+' 格。'+(k!==1?'早期两点都在同一范围内。':'已隐藏早期底色。')+(k?'后期 P 在'+['西','中','东'][n]+'部，Q 在东部，'+(n===2?'位于同一分区。':'分属两区。'):'不能从底色读出后期分区。')];
  }];
  const mosaics=()=>['移动探查位置，从圆顶、装饰到手稿，分别查建成时间、用途变更和手稿传播。建筑与纹样是示意，不能用它们推定真实建筑每项装饰的年代。',[R('观察位置',1,3,2,'处'),C('资料',['建筑记录','装饰分期','抄本落款'])],([t,k])=>{
    const i=t-1,p=[[111,60],[136,118],[280,97]],facts=['建筑始建与后来用途要分开核查。','镶嵌画年代需直接核实装饰分期。','手稿可定位传抄，孤本不足以还原全部路线。'];
    return [head('拜占庭文化 · 证据定位',parchment)+
      rect(37,107,151,48,ivory,1,earth)+rect(64,87,97,68,sand,1,earth)+
      path('M61 87Q112 7 164 87Z',ocean,ink,2)+repeat(5,j=>rect(73+17*j,90,10,15,ocean,4))+
      repeat(16,j=>rect(89+13*(j%4),111+10*Math.floor(j/4),10,8,(j+j%3)%2?blue:ochre,1))+
      scrollBox(227,60,100,91)+repeat(4,j=>line(242,78+j*16,309,78+j*16,slate,1))+
      repeat(3,j=>tap(0,j+1,pin(...p[j],i===j?rose:slate)))+
      line(...p[i],180,155,rose,2,'4 4')+dot(...p[k],13,'none',teal,2)+track(0,t-1,2,80,178,200),
      ['圆顶','装饰','手稿'][i]+'与'+['建筑记录','装饰分期','抄本落款'][k]+'。'+(k===i?facts[i]:'选择更直接的资料，再核对相应年代。')];
  }];
  register([
    ["history.roman-republic-institutions-and-citizen-struggles","辨认罗马共和国的机构及平民争取权利","公元前509年左右，罗马建立共和国。两名执政官主持日常政务，元老院掌握重要决策权，公民大会在形式上是最高权力机关。平民经过斗争取得了设置保民官等权利。",'romanRoles','机构'],
    ["history.r848.050","布匿战争与罗马争夺西地中海霸权","公元前264年至前146年，罗马和北非的迦太基先后进行三次布匿战争，争夺西地中海霸权。罗马在第一次战争后获得西西里岛的部分地区，第三次战争中灭亡迦太基。",'punic','西地中海'],
    ["history.roman-expansion-slavery-and-spartacus-uprising","把罗马扩张、奴隶制和斯巴达克起义放回共和国晚期","罗马在扩张中掠获大量战俘，许多人沦为奴隶，在庄园、矿山等地劳动。公元前73年，斯巴达克等发动起义，给罗马共和国的统治造成沉重打击。",'causal','奴隶制与斯巴达克起义','共和国持续扩张','战俘沦为奴隶','前73年起义','将扩张、被奴役劳动与反抗放回同一历史背景。',1],
    ["history.compare-roman-title-ceremony-with-continuing-power","称号沿用与实际权力变化","公元前27年，罗马元老院授予屋大维“奥古斯都”称号。元老院等共和时期的机构继续存在，但军政大权集中在屋大维手中，罗马进入帝国时代。",'titlesPower','权力'],
    ["history.roman-division-western-fall-and-eastern-continuity","区分罗马帝国分裂、西罗马灭亡与东部政权延续","公元前27年屋大维确立元首制，罗马进入帝国时代。395年罗马帝国分为东西两部。476年西罗马帝国灭亡，以君士坦丁堡为中心的东罗马帝国继续存在。",'romanSplit','延续'],
    ["history.franks-kingdom-conversion-and-church-relationship","用克洛维与教会材料理解法兰克王国早期治理","481年，克洛维建立法兰克王国。他皈依基督教，承认教会在罗马帝国时期取得的一部分土地，获得教会支持。王权和教会的联系逐步加强。",'negotiation','法兰克王权与教会',['克洛维','教会'],['承认部分土地','支持王权'],['个人皈依也要结合土地和政治记录','不能用一则传记给全部教产定年'],0],
    ["history.r848.051","教皇国的形成与教会的世俗权力","中世纪西欧，罗马主教逐渐成为西方教会的最高首领，称为教皇。756年，法兰克国王献出土地，教皇成为教皇国的君主，除宗教事务外还直接治理领地。",'versions','教皇的宗教与世俗角色',['教皇地位形成','756年'],['教会材料','法兰克献地记录'],['宗教事务','领地治理'],['西方教会最高首领','直接治理领地'],3],
    ["history.nine-upper-keep-an-early-territory-fill-apart-from-a-division-line","分读查理曼帝国图中的早期面积和稍后的分割线","800年，教皇在罗马为查理加冕，他统治的王国史称查理曼帝国。843年，查理曼的三个孙子缔结《凡尔登条约》，将帝国分为西、中、东三部分。",'territories','范围'],
    ["history.byzantium-crises-1204-and-1453-timeline","用1204年和1453年材料区分拜占庭不同时期的危机","1204年，第四次十字军东征的军队攻占君士坦丁堡，拜占庭人后来收复都城。1453年，奥斯曼军队攻占君士坦丁堡，拜占庭帝国灭亡。",'schedule','两次失陷之间',['1204年','其后','1453年'],['十字军攻占','收复','奥斯曼攻占'],['君士坦丁堡失陷','都城被重新收复','拜占庭帝国灭亡'],2],
    ["history.byzantine-art-orthodoxy-and-classical-transmission","用镶嵌画、教堂与手稿辨认拜占庭文化传承","查士丁尼时期建成的圣索菲亚大教堂在1453年君士坦丁堡陷落后改作清真寺。建筑用途会随时代改变，古典文献的流传则可通过有年代、地点的抄本和引文追踪。",'mosaics','传承']
  ],{romanRoles,punic,causal,titlesPower,romanSplit,negotiation,versions,territories,schedule,mosaics});

  const sail=(x,y,s=1)=>place(x,y,path('M-16 -4H16L9 4H-9Z',earth,ink,1)+line(-2,-3,-2,-30,ink,1.8)+
    path('M-5 -28L-14 -8H-5Z M1 -26Q15 -15 13 -8H1Z',paper,ochre,1)+path('M-2 -31L7 -28L-2 -26Z',rose),s);
  const routePath=(pts,t,c=deep)=>repeat(pts.length-1,i=>line(...pts[i],...pts[i+1],i<t?c:slate,i<t?3:1.5,i<t?'':'3 4'));
  const westernPassage=()=>['沿 1492 年记录从西班牙向西航行。切换“所在区域”“当时认识”和“地名来历”，检查船实际所在的位置会不会随说法改变。图为方向示意，海岸线与距离已简化。',[R('航程',0,5,3,'段'),C('查证',['所在区域','当时认识','地名来历'])],([t,k])=>{
    const p=[[279,62],[245,81],[211,92],[168,97],[137,105],[100,104]],facts=['到达美洲加勒比海地区','哥伦布以为到了亚洲','美洲名称与亚美利哥有关'];
    return [head('1492 年 · 向西航行',sky)+path('M0 38H158L123 51L82 66L71 91L60 72L51 95L82 119L51 110L0 72Z M90 123L132 119L149 138L117 171L107 160Z',grass)+
      path('M312 37H360V159L315 154L298 120L260 114L275 83L322 75L303 49L285 70L269 66L278 53Z',grass)+
      repeat(4,i=>oval(78+i*11,97+5*sin(i*55),5,2,forest))+words(194,133,'大西洋',106,blue)+words(319,53,'西班牙',69)+
      routePath(p,t)+repeat(6,j=>tap(0,j,dot(...p[j],j===t?5:3,j<=t?clay:slate)))+sail(...p[t],.9)+
      tag(181,151,['实际区域','当时认识','地名线索'][k],153)+track(0,t,5),
      '已查看 '+t+' 段。'+(t===5?facts[k]+'。':'继续西行，核对终点的'+['实际区域','当时认识','地名来历'][k]+'。')+'同一航线上的三类结论需要分栏。'];
  }];
  const africaPassage=()=>['选择航海家后拖动路线，比较哪一段相近，哪一段需继续追踪。按教材标记航程所到区域，未画返航。阶段表示路线关系，不复原精确航迹。',[R('路线位置',0,6,4,'段'),C('核查',['迪亚士','达·伽马'],1),C('显示',['单线','两人对照'])],([t,k,h])=>{
    const p=[[94,58],[63,93],[111,110],[133,148],[160,155],[196,98],[267,74]],n=k?t:Math.min(4,t),texts=['葡萄牙出发','沿非洲西岸南下','非洲西岸','接近南端','好望角一带','绕过南端后北上','印度西海岸'];
    return [head('从大西洋到印度洋',sky)+path('M87 64L91 39H150L151 55L118 48L111 66Z M111 67L178 65L199 87L189 93L156 147L139 142L125 97L80 97L88 76Z M192 38H336L318 50L290 53L274 84L254 50L223 78L202 81Z',grass)+
      words(141,92,'非洲',83)+words(303,66,'印度',63)+words(258,138,'印度洋',94,blue)+routePath(p,n)+
      (h?repeat(4,j=>line(p[j][0]-5,p[j][1]+4,p[j+1][0]-5,p[j+1][1]+4,copper,2,'5 4')):'')+
      repeat(7,j=>tap(0,j,dot(...p[j],3,j<=n?deep:slate)))+sail(...p[n],.78)+tag(296,103,k?'达·伽马':'迪亚士',108)+track(0,t,6),
      ['迪亚士','达·伽马'][k]+'，查看第 '+t+' 段 · '+texts[n]+'。'+(k?t===6?'1498 年到达印度西海岸。':'向东继续可追踪到印度。':t>4?'教材所述目标止于南端附近，不能把另一航程也归给他。':'核对南端所到地区。')+(h?'橙色虚线为迪亚士所到区域示意。':'当前只突出所选航程。')];
  }];
  const voyage=()=>['把世界示意图从西班牙处展开，沿向西方向从右向左追踪船队。两端是同一出发地。切换队长或船队，观察哪条记录能延续至终点。海岸与航段高度概括。',[R('航程节点',0,6,3,'站'),C('观察',['全船队','麦哲伦','埃尔卡诺'])],([t,k])=>{
    const p=[[332,62],[278,110],[262,149],[179,104],[115,91],[49,148],[28,62]],
      stages=['1519 年西班牙启航','向南美洲航行','绕南美洲南端海峡','横渡太平洋','抵菲律宾一带','船队余部继续西航','1522 年返回西班牙'],n=k===1?Math.min(t,4):t;
    return [head('← 向西 · 两端均为西班牙',sky)+
      path('M0 42L34 42L26 59L10 69L30 94L43 138L55 121L61 95L50 77L70 92L110 79L142 58L163 38H0Z M123 114L154 124L143 145L113 146L106 134Z M225 38L271 41L260 75L237 81L266 94L291 112L263 145L246 106L249 89L211 62Z M325 39H360V103L337 72L329 61Z',grass)+
      words(177,75,'太平洋',86,blue)+routePath(p,n)+repeat(7,i=>tap(0,i,dot(...p[i],4,i<=n?copper:slate,paper)))+
      (k===1&&t>4?pin(...p[4]):sail(...p[n],.75))+tag(175,146,['全船队','麦哲伦','埃尔卡诺'][k],107)+track(0,t,6),
      stages[t]+'。'+(k===1?t>=4?'麦哲伦在菲律宾丧生，不能把返航也记在个人名下。':'麦哲伦率队出发。':k===2?t===6?'埃尔卡诺率余部返回出发地。':'核对由埃尔卡诺率领余部返抵的记录。':t===6?'历经约 3 年，船队完成首次环球航行。':'船队的连续记录与个人经历要分开。')];
  }];
  const portControl=()=>['翻看一座模拟港口的分期档案。核对海战记录、治理记录与地图图例，检查一次海战后能否立刻改变整个港区的归属。两期港口分布仅为材料判读练习。',[R('题设时期',1,3,2,'期'),C('材料',['海战记录','港口档案','同口径对读']),C('港口',['甲港','乙港','丙港'],1)],([t,k,n])=>{
    const p=[[63,115],[181,88],[289,113]],changed=[0,1,3][t-1],names=['甲港','乙港','丙港'];
    return [head('模拟港区 · 第 '+t+' 期',sky)+path('M0 38H360V98Q263 131 234 83T96 101L0 126Z',grass)+
      repeat(3,i=>{
        const [x,y]=p[i];
        return tap(2,i,city(x,y-10,.66)+pin(x,y,k?i<changed?blue:copper:slate)+focusTag(x,y+20,81,names[i],i===n));
      })+(k!==1?sail(122,146,.95)+sail(237,146,.82):'')+track(0,t-1,2),
      '第 '+t+' 期 · '+names[n]+'。'+(k?(n<changed?'蓝方管辖。':'棕方管辖。')+'三港中有 '+changed+' 个标为蓝方。':'海战记录不足以给港口确定治理方。')+(k===2?'对照各期档案，海战与治理变化分开记录。':'练习数字不对应真实港口。')];
  }];
  const crown=(x,y,s=1)=>place(x,y,path('M-19 -18L-9 -9L0 -24L10 -9L19 -18L15 -1H-15Z',gold,ochre,2)+dot(0,-10,3,rose)+line(-14,3,14,3,ochre,3),s);
  const union=()=>['在 1603 与 1707 年间切换史料，分别数王位承担者与议会。把王冠和议会两层分开看，检查“共戴一君”能否推出已有共同议会。',[R('档案',1,2,1,'期'),C('观察',['君主','议会','对读'],2)],([t,k])=>{
    const merged=t===2;
    return [head(merged?'1707 年 · 合并':'1603 年 · 共戴一君',parchment)+
      repeat(2,j=>{const x=76+208*j;
        return (k!==1?line(x,90,180,62,copper,2):'')+(k?line(x,111,merged?180:x,136,teal,3):'')+
          tag(x,101,j?'英格兰':'苏格兰',118);
      })+(k!==1?crown(180,68,1.18):'')+(k?merged?temple(180,151,.98):temple(76,151,.87)+temple(284,151,.87):'')+track(0,t-1,1,80,180,200),
      (merged?'1707 年。':'1603 年。')+['同一君主。','议会 '+(merged?1:2)+' 个。','一位君主，'+(merged?'一个共同议会。':'两个议会分别存在。')][k]+'两个年份相差 104 年。'];
  }];
  register([
    ["history.compare-first-arrival-and-geographical-naming","分开记录航行者到达的地区、当时认识和后来的命名","1492年哥伦布受西班牙王室资助向西航行，到达美洲加勒比海地区，却以为到了亚洲。美洲后来的名称源自亚美利哥，地名来历与航海者实际到达的时间要分开。",'westernPassage','方向'],
    ["history.r846.029","迪亚士和达·伽马的绕非航行","葡萄牙航海家迪亚士到达非洲南端的好望角一带。后来达·伽马沿非洲海岸南下，绕过好望角，横渡印度洋，于1498年到达印度西海岸。",'africaPassage','方向'],
    ["history.r845.019","麦哲伦船队完成人类首次环球航行","1519年，麦哲伦率船队从西班牙出发，绕过南美洲南端的海峡，横渡太平洋。他在菲律宾丧生后，船队余部继续西航，1522年由埃尔卡诺率领返回西班牙，完成首次环球航行。",'voyage','方向'],
    ["history.colonial-rivalry-and-changing-overseas-control","用分期地图和海权记录理解英、荷、法的殖民竞争","1588年，西班牙无敌舰队远征英国失败。此后英国又与荷兰、法国等展开长期竞争，到18世纪中期以后逐渐确立海上和殖民优势。一次海战的胜负只反映竞争中的一个阶段。",'portControl','港区'],
    ["history.separate-shared-crown-and-political-union","区分英格兰与苏格兰共戴一君和正式合并","1603年，苏格兰国王兼任英格兰国王，两地仍各有自己的议会。1707年，两个王国正式合并为大不列颠王国，建立共同议会。由一人兼任国王和合并国家相隔一个多世纪。",'union','王位']
  ],{westernPassage,africaPassage,voyage,portControl,union});

  const petition=(title,doc,yearLabel,act,after,q)=>['把国王行为与议会意见分开，模拟征税审批。切换规则文本与实施记录，检查得到文字保证能否直接推断以后没有争执。此图只讨论一个限制条件。',[C('议会',['未同意','已同意'],q),C('国王',['尚未征税','决定征税'],1),C('查看',['文件','实施材料'])],([p,r,k])=>{
    const okay=p||!r;
    return [head(title,parchment)+crown(65,78,1.2)+temple(289,88,1.05)+
      arrow(248,63,105,63,p?teal:slate,3)+tag(180,63,p?'已同意':'未同意',101,p?mint:fog)+
      tap(1,1-r,tag(66,109,r?'决定征税':'尚未征税',110,r?gold:paper))+
      tap(0,1-p,tag(289,109,'议会',110,p?mint:paper))+
      line(66,124,234,142,okay?teal:rose,3)+tag(180,145,k?after:doc,189,okay?mint:peach)+choose(['文件','实施材料'],k,2,181),
      yearLabel+'年 · '+act+'。模拟中议会'+(p?'已':'未')+'同意，国王'+(r?'决定征税，'+(okay?'符合这一条件。':'不符合这一条件。'):'尚未征税。')+(k?'核对 '+after+'。':'查 '+doc+'，文件文字不能代替后续行为证据。')];
  }];
  const causeSteps=(title,dates,events,connections,q)=>['拖动截止位置，再选择一条中间证据暂时收起。检查哪些环节仍能由相邻材料接续，哪些箭头只能暂作推测。箭头表示本课解释路径，不能排除其他因素。',[R('时间窗口',1,4,q,'项'),C('暂隐材料',['无',events[1],events[2]]),C('图层',['节点','原因与结果'])],([t,h,k])=>{
    const shown=i=>i<t&&(h===0||h!==i),x=i=>48+88*i,y=i=>76+(i%2)*52,links=[0,1,2].filter(i=>shown(i)&&shown(i+1));
    return [head(title,parchment)+repeat(3,i=>line(x(i),y(i),x(i+1),y(i+1),links.includes(i)?teal:slate,3,links.includes(i)?'':'4 4'))+
      repeat(4,i=>tap(0,i+1,words(x(i),y(i)-19,dates[i],79,earth,13)+tag(x(i),y(i),shown(i)?events[i]:'待查',83,shown(i)?k?mint:paper:fog)))+track(0,t-1,3,48,178,264),
      dates[t-1]+'，暂隐'+(h?events[h]:'无')+'。'+(k?links.length?links.map(i=>connections[i]).join('。')+'。':'没有已接续的相邻证据。':'材料能接续 '+links.length+' 处。')+'留空处需补查。'];
  }];
  const colonies=()=>['沿北美东部示意图选择战场，核对同一时点的年表与战局。把外交承认单独打开，避免把战事节点和条约日期当成一天。图中连线只标阅读次序。',[R('战局位置',1,3,2,'处'),C('记录',['战场','外交承认'])],([t,k])=>{
    const p=[[248,87],[143,65],[76,148]],names=['来克星顿','萨拉托加','约克镇'],dates=[1775,1777,1781],stats=['战争开始','战局转折','英军康华利部投降'],i=t-1;
    return [head(k?'1783 年 · 巴黎条约':'北美东部 · '+dates[i]+' 年',sky)+path('M0 38H268L247 62L281 96L213 97L171 113L134 125L127 161L89 153L71 195H0Z',grass)+
      repeat(3,j=>{const [x,y]=p[j];
        return tap(0,j+1,pin(x,y,j===i?rose:slate)+focusTag(x+(j===1?-73:j===2?4:31),y+(j===1?0:j===2?-23:-25),110,names[j],i===j));
      })+words(277,145,'大西洋',110,blue)+
      (k?arrow(...p[i],303,111,deep,2)+seal(310,115,.7):'')+track(0,t-1,2,71,181,210),
      dates[i]+' 年 · '+names[i]+'，'+stats[i]+'。'+(k?'英国承认美国独立晚 '+(1783-dates[i])+' 年，需另查条约。':'本图战事资料不能直接确认英国承认独立的时间。')];
  }];
  const rightScope=(title,clauses,extra,questions,notes,q)=>['把法律或宣言摘要与执行范围对照。选择研究问题，只查原文或同时调出资格和实践记录。看“可由本段支持”的范围如何改变。图中以教材概述代替文书原件。',[R('文书栏目',1,3,q,'条'),C('核实问题',questions,2),C('补查',['仅文书','加查实施'])],([t,n,h])=>{
    const i=t-1;
    return [head(title,parchment)+scrollBox(16,46,146,106)+repeat(3,j=>blockLabel(0,j+1,t,89,66+33*j,clauses[j],125))+
      arrow(167,100,201,100,h?teal:slate,3)+tag(272,65,questions[n],144)+
      (h?slip(204,86,136,63,true)+words(272,116,extra,119)+seal(317,130,.52):tag(272,119,'实施未查',144,fog))+
      track(0,i,2,49,180,262),
      '当前条目为'+clauses[i]+'。核实'+questions[n]+'，'+notes[n]+'。'+(h?'已补查'+extra+'，可进一步检验落实范围。':'原文不能证明全部居民都已享有权利。')];
  }];
  const estates=()=>['模拟一次表决。固定甲、乙两个等级各 5 人且均反对，丙等级全体赞成。拖动丙组人数，比较每等级一票和每人一票的结果。人数和投票为假设，非历史计票。',[R('丙组人数',3,15,12,'人'),C('计算',['按等级','按人数'])],([n,k])=>{
    const pos=k?n:1,neg=k?10:2;
    return [head('三级会议 · 表决规则',parchment)+repeat(3,i=>{
      const x=61+119*i,count=i===2?n:5;
      return repeat(count,j=>person(x-38+j%5*19,65+22*Math.floor(j/5),i===2?teal:clay,.53))+
        tag(x,130,label(i)+' · '+(k?count:1)+'票',100,i===2?mint:peach);
    })+bar(28,149,304,pos,pos+neg,teal,clay,10)+track(0,n-3,12),
      '丙组 '+n+' 人。'+(k?'按人':'按等级')+'计算，赞成 '+pos+' 票，反对 '+neg+' 票。'+(pos>neg?'赞成过半。':pos===neg?'票数相同。':'赞成未过半。')+'计算规则会影响代表人数能否转化为票数。'];
  }];
  const homestead=()=>['对照《宅地法》给出的用地条件。逐项看符合资格、交费申请、按要求居住耕种期满三类材料，判断当前证据最多支持哪种权利。不涉及具体办事指引。',[C('资格',['未核实','已核实'],1),C('申请交费',['未查','已查'],1),C('居住耕种',['未达规定年限','按要求期满'])],([a,b,c])=>{
    const v=[a,b,c],status=a&&b?c?'可获所有权':'可取得使用权':'条件材料待补';
    return [head('1862 年 · 使用与所有',grass)+fields(106,95,2.36)+house(85,78,1.03)+tree(117,90,.86)+
      tag(108,152,status,158,ivory)+repeat(3,i=>tap(i,1-v[i],tag(261,63+i*41,['符合资格','申请交费','居住耕种期满'][i]+(v[i]?' ✓':' ＋'),163,v[i]?mint:fog)))+
      words(180,187,'已核实 '+sum(v)+' 项条件',235),
      '核实 '+sum(v)+' 项，'+status+'。'+(!a?'先核对申请资格。':!b?'再查交费和申请记录。':c?'实际取得时间需查授予记录。':'刚申请时不能把使用写成所有。')];
  }];
  register([
    ["history.english-parliament-taxation-and-petition-of-right","从征税与拘禁争议理解英国王权和议会的冲突","1628年，英国议会向查理一世提出《权利请愿书》，反对未经议会同意征税和任意拘禁臣民。国王接受了请愿，后来在征税等问题上仍同议会发生冲突。",'petition','1628年权利争议','权利请愿书','1628','议会反对未经同意征税','后续征税争议',0],
    ["history.parliament-recall-1640-and-english-civil-wars","把财政压力、重开议会与英国内战放入因果链","1640年查理一世为筹集军费重新召集议会，议员要求限制王权，英国资产阶级革命开始。国王与议会的矛盾继续激化，1642年内战爆发，1649年查理一世被处死。",'causeSteps','王权与议会的冲突',['筹款时','1640年','议会重开','1642年'],['军费压力','重开议会','要求限权','内战爆发'],['军费压力促使国王重开议会','议会再次要求限制王权','矛盾激化后内战爆发'],4],
    ["history.r847.103","英国革命中的共和国、护国政体和王朝复辟","1649年，查理一世被处死，英国宣布成立共和国。1653年克伦威尔出任护国主，权力集中。1660年斯图亚特王朝复辟，国王与议会的矛盾并未因此消失。",'snap','英国政体变动',['1649年','1653年','1660年'],['共和国','护国主','斯图亚特王朝'],['宣布成立','权力集中','王朝复辟'],2],
    ["history.r845.020","英国光荣革命与王位更替","1688年，威廉应邀率军在英国登陆，詹姆士二世出逃。这场政变史称光荣革命。1689年，威廉和玛丽共同接受王位。同年，英国议会通过《权利法案》，限制王权，巩固议会地位。",'schedule','光荣革命与王位更替',['1688年','1689年','1689年'],['政局变化','共同受位','权利法案'],['威廉登陆与詹姆士二世出逃','威廉和玛丽接受王位','议会通过法案'],2],
    ["history.english-bill-of-rights-and-limited-monarchy","从1689年《权利法案》的条款理解君主立宪制初步建立","1689年英国议会通过《权利法案》，限制国王未经议会同意自行征税等权力，推动君主立宪制初步确立。议会选举自由与居民普遍拥有选举权是两个问题。",'petition','1689年权利法案','权利法案','1689','国王征税权受到议会限制','征税实施档案',1],
    ["history.r847.104","英国对北美殖民地征税与反抗","英国加强对北美殖民地的经济控制，开征印花税等。殖民地居民对缺乏议会代表却被征税感到不满，开展抵制英货等活动。1773年波士顿倾茶事件使矛盾进一步激化。",'causal','北美殖民地反抗','经济控制加强','无代表却被征税','抵制英货','1773年波士顿倾茶事件使矛盾进一步激化。',1],
    ["history.r846.030","来克星顿、萨拉托加与约克镇","1775年来克星顿的枪声揭开美国独立战争序幕。1777年萨拉托加大捷成为战争转折点。1781年英军康华利部在约克镇投降，北美战场的大规模战事基本结束。",'colonies','战局'],
    ["history.saratoga-alliance-yorktown-and-paris-treaty","区分萨拉托加转折、法美合作、约克镇战事与外交承认","1776年《独立宣言》宣布北美十三个殖民地独立。1777年萨拉托加大捷成为独立战争的转折点。1781年约克镇英军投降，1783年英国通过《巴黎条约》承认美国独立。",'schedule','北美独立与外交承认',['1776','1777','1781','1783'],['宣告独立','战局转折','约克镇','承认独立'],['发表独立宣言','萨拉托加大捷','英军康华利部投降','巴黎条约'],3],
    ["history.r848.054","美国建国文献中的平等主张与历史局限","1776年《独立宣言》宣称人人生而平等。1787年宪法制定时仍容许奴隶制存在，妇女、黑人和印第安人没有获得与白人男子平等的权利。考察建国原则还要看哪些群体能实际享有权利。",'rightScope','宣言原则与后续制度',['宣言平等主张','宪法制定','奴隶制存续'],'历史资格资料',['文本主张','奴隶制','实际权利'],['需查1776年宣言','1787年宪法仍容许奴隶制','多群体未享平等权利'],1],
    ["history.r847.105","美国从邦联走向联邦","独立战争后，美国早期邦联的中央权力有限，征税和协调各州贸易面临困难。1787年宪法确立联邦制，加强联邦政府的权力，同时让各州保留一定自治权。",'alignment','早期邦联与联邦制','早期邦联','1787年宪法',['中央权力有限','协调贸易困难'],['加强联邦权力','各州保留一定自治'],'地方权力存在','需比较联邦和州的权力配置'],
    ["history.r847.106","三级会议和攻占巴士底狱","1789年，法国因财政危机召开三级会议。第三等级不满原有表决方式，要求扩大政治权利。7月14日，巴黎民众攻占巴士底狱，法国大革命由此爆发。",'estates','表决'],
    ["history.r846.031","法国《人权宣言》与等级特权","1789年法国制宪议会通过《人权宣言》，主张人生来在权利上自由、平等，法律面前人人平等，保护私有财产。这些原则从法律上挑战了旧制度的等级特权。",'rightScope','1789年法国人权宣言',['权利自由平等','法律面前平等','保护私有财产'],'社会实施资料',['平等主张','财产权','特权消除'],['核对自由平等表述','核对私有财产保护','原则对等级特权构成挑战'],2],
    ["history.r844.010","法国大革命与共和政体的建立","1789年巴黎民众攻占巴士底狱，法国大革命爆发。同年通过《人权宣言》。1792年法国废除君主制，建立共和国。1804年拿破仑称帝，建立法兰西第一帝国。",'schedule','法国政体变动',['1789年7月','1789年','1792年','1804年'],['巴士底狱','宣言','共和国','第一帝国'],['大革命爆发','通过人权宣言','废除君主制','拿破仑称帝'],3],
    ["history.napoleonic-civil-code-and-imperial-power","区分拿破仑的民事法典、执政权和帝国建立","1804年法国颁布民法典，后来称《拿破仑法典》，确立民事权利平等、保护私有财产和契约自由等原则。判断居民能否参加选举，还要查另行规定的政治资格。",'rightScope','1804年法国民法典',['民事权利平等','保护私有财产','契约自由'],'政治资格材料',['产权','订立契约','选举权'],['可核对财产条款','可核对契约条款','须另查选举规定'],2],
    ["history.r847.107","拿破仑对外战争的双重影响","拿破仑战争把法国革命后的一些法律制度传播到其他地区，也给被占领地区带来掠夺和战争负担，引发反抗。1812年远征俄国受挫，1815年滑铁卢战败，拿破仑统治结束。",'alignment','拿破仑战争的影响','制度传播','战争负担',['一些法律传播','影响当地制度'],['占领与掠夺','引发反抗'],'战争影响各地','各地区的具体影响需各自查证'],
    ["history.haitian-revolution-emancipation-and-independence","区分海地革命中的反奴役斗争与建立国家","1791年，法属圣多明各的被奴役者发动起义，争取自由。废除奴隶制与摆脱法国殖民统治是相互联系的两个目标。1804年，海地宣布独立。",'yearGap','海地反奴役与国家独立',['1791','1804'],['被奴役者起义','海地独立'],['争取自由','摆脱殖民统治'],1],
    ["history.r848.060","林肯当选与美国内战爆发","1860年，主张限制奴隶制扩展的林肯当选美国总统。南方一些州相继宣布退出联邦并组成南部同盟。1861年4月，南方军队发动进攻，内战爆发，联邦统一受到严重威胁。",'causeSteps','美国内战爆发',['1860年','其后','其后','1861年4月'],['林肯当选','部分州退出','南部同盟','内战爆发'],['奴隶制扩展争议加剧','退出联邦后组成南部同盟','南方军队发动进攻'],3],
    ["history.r845.021","美国内战中的《宅地法》","1862年，林肯政府颁布《宅地法》，符合条件的申请人缴纳少量费用后可取得西部一块公共土地的使用权，按规定居住耕种达到年限后可获得所有权。这项措施争取了农民对联邦政府的支持。",'homestead','门槛'],
    ["history.civil-war-union-victory-and-constitutional-abolition","区分美国内战胜利、国家统一和宪法废奴三项结论","1865年，美国内战以北方获胜告终，国家统一得以维护。同年获批准的宪法第十三条修正案在全国范围内确立了废奴原则。",'archive','美国内战','投降协议','军事结局','第十三条修正案','法律废奴','普遍实际参与',1],
    ["history.meiji-modernization-and-regional-expansion-distinguished","分别评价明治维新的产业变化、政治局限与对外扩张","1868年起日本推行明治维新，废藩置县，推行殖产兴业、文明开化和征兵制，促进资本主义发展。近代工业扩张的同时，天皇仍掌握很大权力，民众政治参与受限。",'testimonySet','明治维新的影响',['工业记录','政治制度','对外关系'],['产业变化','参与限制','地区影响'],'工业发展、政治局限与对外扩张分别论证',2],
    ["history.separate-a-capital-city-renaming-date-from-government-relocation","在明治年表分开改名、政府迁址和开始改革","1868年，江户改名东京，日本开始明治维新。天皇移居和政府机构迁往东京是随后逐步进行的。地名、政治中心和各项改革的变化有各自的时间记录。",'schedule','1868年前后分栏',['1868年','1868年','其后'],['江户改名','改革开始','迁址'],['东京新地名','明治维新开始','机构逐步迁入'],1],
    ["history.order-meiji-programmes-and-constitutional-texts-by-function-and-period","把明治改革纲领与不同时期的宪法材料按用途和年份排列","1868年的《五条誓文》表达了明治政府的改革意向。1889年颁布的《大日本帝国宪法》规定天皇统揽统治权，1946年公布的《日本国宪法》则规定天皇是象征，主权属于国民。",'constitutionCompare','材料'],
    ["history.r847.110","日本开港、倒幕和明治政府建立","德川幕府限制对外交流。19世纪中期，美国军舰来航施压，日本被迫开放部分港口，民族危机加深。倒幕力量推翻幕府统治，明治政府从1868年起推行改革。",'causeSteps','开港与明治政府',['幕府时期','19世纪中期','其后','1868年'],['限制交流','被迫开港','倒幕','推行改革'],['军舰来航施压','民族危机加深与倒幕力量兴起','幕府统治被推翻后推行改革'],2]
  ],{petition,causeSteps,snap,schedule,causal,colonies,rightScope,alignment,estates,yearGap,homestead,archive,testimonySet,constitutionCompare});

  const steamTrain=(x,y,s=1)=>place(x,y,rect(-32,-19,62,17,ocean,4)+rect(-30,-34,21,19,teal,2)+rect(-26,-31,13,12,sky,1)+rect(-34,-36,28,5,clay,1)+
    rect(12,-36,9,20,ink,2)+rect(9,-36,15,6,clay,2)+repeat(3,i=>dot(i*20-21,-2,8,slate,ink,2)+dot(i*20-21,-2,4,ivory))+line(-22,-2,19,-2,ochre,2),s);
  const mill=(x,y,s=1)=>place(x,y,rect(-25,-19,50,18,ochre,1)+path('M-25 -19V-33L-5 -19V-33L12 -19V-33L25 -19Z',clay)+
    repeat(4,i=>rect(-20+i*11,-15,6,9,gold,1))+rect(-24,-49,7,17,rock,1),s);
  const steamUses=()=>['拖动年份，在图中核对纺织与铁路两个应用例。切换查看“首次有本组证据”和“各地普及”，判断一项技术记录能够支持多大的范围。',[R('追踪年份',1785,1825,1805,'年'),C('应用',['纺织生产','铁路运输'],1),C('判断',['有此应用','各地普及'])],([t,k,h])=>{
    const seen=!k||t===1825;
    return [head('蒸汽动力 · 截至 '+t+' 年',parchment)+tap(1,0,mill(87,104,1.2)+focusTag(87,131,145,'1785 · 纺织',k===0))+
      tap(1,1,fade(t===1825?1:.35,steamTrain(265,94,1.12)+line(209,104,321,104,ink,3))+focusTag(265,131,147,'1825 · 铁路',k===1))+
      words(180,160,h?'核查各地推广范围':'查特定技术用途',258)+track(0,t-1785,40),
      t+' 年位置，'+(k?'铁路运输':'纺织生产')+'。'+(seen?'图中相应记录已出现。':'距本组铁路记录还差 '+(1825-t)+' 年。')+(h?'需多地工厂或线路档案。':'个案只说明所列的应用。')];
  }];
  const freight=()=>['把同样重量的货物在同一对地点间转运，模拟铁路与水路的总耗时。水路固定在途 10 小时、装卸 2 小时。图标横坐标随耗时右移。只演示比较口径，图中数字不对应英国真实运价或班次。',[R('铁路在途',2,12,6,'时'),R('铁路装卸',1,8,3,'时'),C('记录',['只计在途','含装卸'],1)],([a,b,k])=>{
    const rail=a+k*b,river=10+k*2,gap=rail-river;
    return [head('1825年铁路史 · 同程比较',grass)+line(59,88,315,88,slate,5)+line(59,88,315,88,paper,2,'3 4')+
      path('M9 137Q107 94 192 134T350 117','none',water,21)+city(26,105,.78)+city(333,108,.84)+
      steamTrain(92+191*rail/20,81,.84)+ship(92+191*river/20,127,1)+tag(48,55,rail+' 时',73)+tag(87,143,river+' 时',78)+
      track(0,a-2,10),
      (k?'含装卸':'仅在途')+'。铁路 '+rail+' 小时，水路 '+river+' 小时。'+(gap===0?'两者持平。':'铁路比水路'+(gap<0?'少 ':'多 ')+abs(gap)+' 小时。')+'铁路装卸设为 '+b+' 小时。实际联系还需核对客货、运费和线路记录。'];
  }];
  const dye=()=>['翻看模拟染料样本、采购单和用料记录。逐月展开订单，观察出现一次、连续采购、两厂都采购三种说法需要哪些材料。色卡只示意样品，不代表真实配色。',[R('订单月份',1,4,2,'月'),C('织厂',['甲厂','乙厂']),C('查看',['样本','采购单','用料记录'],1)],([t,k,h])=>{
    const orders=[[1,1,1,1],[0,0,1,0]],used=[[0,1,1,1],[0,0,0,1]],v=h===1?orders:used,count=sum(v[k].slice(0,t));
    return [head('合成染料 · 模拟采购档案',parchment)+mill(45,114,.98)+repeat(4,i=>{
      const x=115+60*i,visible=i<t;
      return tap(0,i+1,fade(visible?1:.3,rect(x-26,50,52,79,paper,5)+words(x,74,(i+1)+'月',42)+
        (h===0?repeat(6,j=>line(x-15,87+j*6,x+15,87+j*6,j%2?plum:ocean,5)):v[k][i]?seal(x,99):words(x,106,'—',36))));
    })+words(180,151,label(k)+'厂 · '+['样本','采购','使用'][h],216)+track(0,t-1,3,115,180,180),
      label(k)+'厂，已查 '+t+' 个月。'+(h?['','有采购记录','有用料记录'][h]+count+' 个月。':'色样只能说明染料外观。')+'购买和使用时间需分开，不能据一厂推及全行业。'];
  }];
  const invention=()=>['对照内燃机在路上和空中的应用。“装有动力”和“可操纵飞行”各需相应证明。选择来源，看看能支持哪个层面的结论。示意图不复原历史实物构造。',[C('对象',['本茨的汽车','莱特兄弟的飞机']),C('来源',['动力记录','使用记录','普及调查'],1),C('比较',['聚焦','并排'],1)],([n,k,h])=>{
    const names=['内燃机汽车','有动力可操纵飞行'],facts=[['汽油内燃机','汽车应用','各地车辆调查'],['动力装置','1903 年飞行','各地航空调查']];
    return [head('交通工具 · 新动力',sky)+cloud(289,62,.58)+path('M0 90L139 85L233 138L360 124V200H0Z',grass)+
      tap(0,0,fade(!n||h?1:.28,line(13,123,166,123,rock,5)+dot(54,103,17,ivory,ink,3)+dot(129,109,12,ivory,ink,3)+
        path('M41 82H121L139 95H46Z',clay)+rect(46,63,39,21,ocean,3)+line(107,83,94,61,ink,3)+focusTag(87,145,148,'汽车',n===0)))+
      tap(0,1,fade(n||h?1:.28,line(218,81,320,85,ink,4)+repeat(2,i=>line(219,68+i*31,300,68+i*31,ochre,5))+
        repeat(4,i=>line(220+i*26,69,220+i*26,98,rock,2))+line(319,71,319,100,ocean,3)+focusTag(268,145,148,'飞机',n===1)))+
      words(180,183,facts[n][k],257),
      (h?'比较两项。':'当前一项。')+names[n]+' · '+facts[n][k]+'。'+['动力来源不足以说明使用效果。','本题记录给出这一应用。','单一器物或一次飞行无法代替地区调查。'][k]];
  }];
  const cityBath=()=>['在模拟街区给部分住户标出户内设备，另查公共浴室是否存在。调节住户记录，不要把公共设施的地址数换算成拥有户内设备的户数。练习户数无历史统计含义。',[R('户内有抽水马桶',0,12,3,'户'),C('公共浴室',['档案待查','查有 1 处'],1)],([n,k])=>[
    head('19世纪后期城市 · 练习街区',grass)+repeat(12,j=>{
      const x=31+j%4*51,y=70+40*Math.floor(j/4);
      return tap(0,j+1,house(x,y,.83,j<n?blue:clay)+(j<n?dot(x+11,y-5,6,blue,paper):''));
    })+line(215,43,215,158,slate,7)+tap(1,1-k,fade(k?1:.26,temple(285,101,1.3)+waves(284,114,.83))+tag(285,141,k?'公共浴室':'待查',116))+
      track(0,n,12),
    n+' 户有户内抽水马桶，占样本 '+fmt(n/12*100,1)+'%。'+(k?'另有一处公共浴室。':'公共浴室资料待查。')+'二者功能和计数单位不同。']];
  const dating=()=>['移动“写作年份”和文中所说“若干年前”，从作者的当时倒推。选择误用的版本日期作对照，检验重印年份对判断的干扰。除 1844—1845 年写作背景外，练习年份为假设。',[R('写作年份',1844,1854,1845,'年'),R('若干年前',5,75,35,'年',5),C('起算依据',['写作时','假设重印时'])],([t,a,k])=>{
    const base=k?1880:t,x=v=>26+309*(v-1769)/111;
    return [head('史料中的“现在”',parchment)+line(25,99,338,99,rock,2)+
      arrow(x(base),99,x(base-a),99,copper,3)+line(x(base),98,x(base),74,slate,2)+line(x(base-a),99,x(base-a),116,slate,2)+
      tag(Math.max(78,Math.min(282,x(base))),61,'起算 '+base+'年',150)+tag(Math.max(88,Math.min(272,x(base-a))),131,'倒推至 '+(base-a)+'年',173)+track(1,a-5,70),
      '写于 '+t+' 年。'+base+' 减 '+a+' 得 '+(base-a)+' 年。'+(k?'从假设重印年份起算偏晚 '+(base-t)+' 年。':'应以作者当时的“现在”为起点。')];
  }];
  const physicsHistory=()=>['将“地面下落”和“天体运行”两个研究对象放在同一页，切换故事、观察记录与 1687 年著作。箭头只表示引力指向，轨迹不作定量计算。',[R('观察点',1,7,3,'处'),C('资料',['故事插图','位置记录','1687年著作'],1)],([t,k])=>{
    const x=267+53*cos(t*45),y=94+38*sin(t*45),a=51+t*10;
    return [head('牛顿 · 同一套力学原理',parchment)+rect(10,41,162,101,grass,7)+rect(186,41,164,101,night,7)+tree(46,131,1.42)+dot(119,a,6,rose)+
      dot(267,94,17,teal)+oval(267,94,53,38,'none',sky)+dot(x,y,6,ivory)+
      (k===2?arrow(x,y,267+19*cos(t*45),94+16*sin(t*45),gold,2)+arrow(119,a+5,119,136,deep,2):k===1?
        repeat(t,j=>dot(267+53*cos(j*45),94+38*sin(j*45),3,gold)+dot(119,51+j*10,2,clay)):'')+
      words(180,157,['线索故事','分次观察','共同的解释'][k],276)+track(0,t-1,6),
      '第 '+t+' 个示意位置。'+['后人插图不能证明完整推理。','位置记录可用于检验解释，不能代替出版资料。','核对著作中的运动定律与万有引力定律，统一解释地面与天体运动。'][k]];
  }];
  register([
    ["history.distinguish-application-and-invention-dates","用时间轴的动词区分动力应用与机车试车","1785年瓦特改进的蒸汽机用于纺织生产。1825年英国蒸汽机车的运行体现蒸汽动力进入铁路运输。技术率先投入使用之后，各地普及的速度要看线路建设和通车资料。",'steamUses','应用'],
    ["history.steam-railways-and-market-integration","用客货、线路和运费证据解释蒸汽铁路改变区域联系","1825年，英国斯托克顿至达灵顿铁路开通，蒸汽机车用于铁路运输。此后线路逐步延伸，更多地区建立起客货联系。铁路网的发展可从分期线路图与运营记录中看出。",'freight','耗时'],
    ["history.industrial-chemistry-synthetic-dyes-and-new-materials","用染料样品和工厂档案理解近代化学技术怎样实现量产","1856年，英国人珀金发现可制成紫色染料的合成物，随后投入生产。合成染料进入纺织印染业，显示化学研究开始为工业提供新的原料和工艺。",'dye','采购'],
    ["history.r846.032","内燃机与汽车、飞机","第二次工业革命时期，内燃机的改进推动了交通工具的革新。本茨研制出使用汽油内燃机的汽车，莱特兄弟在1903年实现了有动力、可操纵的飞机飞行。",'invention','交通'],
    ["history.r848.062","工业城市的公共卫生服务与家庭设施","19世纪后期，一些工业城市改善了公共卫生条件，家庭设施的普及程度仍有差别。1890年伦敦已有部分富裕家庭安装抽水马桶，许多居民洗澡仍需到公共浴室。公共设施和户内设备解决的需求各有不同。",'cityBath','设施'],
    ["history.anchor-industrial-memoir-time-expressions","把工业革命史料中的“现在”放回作者写作年代","19世纪英国工业城市迅速发展。史料中的“现在”随作者写作时间而定，1844至1845年的见闻所说的现在指19世纪40年代中期。文中的“若干年前”也应从当时向前推算。",'dating','写作'],
    ["history.newton-principia-and-mathematical-explanation-of-motion","用1687年《自然哲学的数学原理》认识牛顿的科学贡献","1687年牛顿发表《自然哲学的数学原理》，系统阐述运动三定律和万有引力定律，以同一套力学原理解释地面物体与天体运动。苹果落地的故事只能说明研究线索。",'physicsHistory','力学'],
    ["history.darwin-origin-and-history-of-evolutionary-evidence","用《物种起源》与通信材料理解达尔文的科学史位置","1859年，达尔文出版《物种起源》，系统论述了自然选择在物种演化中的作用。早年观察笔记与正式著作可以展示科学解释逐步形成的过程。",'testimonySet','达尔文科学史',['早年笔记','通信','1859年著作'],['观察材料','讨论线索','自然选择'],'观察、观点形成和公开论述分别核实',1],
    ["history.sequence-curie-discovery-and-awards-as-different-records","从居里夫人的年代材料区分科学发现与奖项记录","1898年，居里夫妇等发现了钋和镭。1903年，居里夫人与丈夫及贝克勒尔共同获得诺贝尔物理学奖，1911年她又获得诺贝尔化学奖。发现与获奖有各自的时间。",'yearGap','居里夫人的发现与奖项',['1898','1903','1911'],['发现钋和镭','物理学奖','化学奖'],['研究成果','共同获奖','再次获奖'],2],
    ["history.separate-prize-fund-creation-first-award-and-later-prize-categories","在科学文化年表分清奖项设立、首届颁发与后来增设","诺贝尔遗嘱安排设立物理学、化学、生理学或医学、文学、和平等奖项，1901年首次颁奖。瑞典中央银行后来设立纪念诺贝尔的经济学奖，1969年首次颁发。",'schedule','奖项的设立与首次颁发',['遗嘱','1901年','1969年'],['设奖安排','首次颁发','经济学奖'],['原列五类奖项','首届颁奖','纪念性经济学奖首次颁发'],2]
  ],{steamUses,freight,dye,invention,cityBath,dating,physicsHistory,testimonySet,yearGap,schedule});

  const webReach=()=>['一组 15 户的模拟资料。先连接有接入条件的家庭，再调节其中实际使用的户数。网页之间有超链接，不代表所有居民都已接入。',[R('有接入条件',1,15,10,'户'),R('尝试使用',1,15,6,'户'),C('统计分母',['全部家庭','可接入家庭'])],([a,b,k])=>{
    const n=Math.min(a,b),base=k?a:15,p=i=>[166+i%5*41,59+36*Math.floor(i/5)];
    return [head('信息化 · 样本 15 户',sky)+repeat(3,i=>{
      const y=61+32*i;
      return (i<2?line(45,y,45,y+32,teal,3):'')+rect(22,y-10,53,20,paper,2,slate)+line(30,y,62,y,blue,2)+line(30,y+4,56,y+4,teal,1);
    })+line(76,91,118,91,teal,3)+repeat(a,i=>line(118,91,...p(i),i<n?teal:slate,1.4,i<n?'':'3 3'))+
      repeat(15,i=>tap(0,i+1,house(p(i)[0],p(i)[1]+10,.73,i<n?teal:i<a?clay:slate)))+
      tag(184,150,'使用 '+n+' / '+base+' 户',213,mint)+track(0,a-1,14),
      '可接入 '+a+' 户，设前 '+b+' 户尝试，实际使用 '+n+' 户。以'+(k?'可接入':'全部')+'家庭作分母，占 '+fmt(n*100/base,1)+'%。超链接只是信息之间的联系。'];
  }];
  const editions=()=>['把德文卷本按编目位置排开，点一本核实它的原稿、整理与出版经过。不要用第一卷的年份替全书统一定年。书脊只是图形符号。',[R('卷次',1,3,2,'卷'),C('栏目',['原稿','整理出版','出版时期'],1)],([t,k])=>{
    const msg=['马克思原稿',t===1?'马克思生前出版':'恩格斯整理出版',t===1?'1867 年':'马克思逝世后'][k];
    return [head('《资本论》 · 卷本编目',parchment)+line(15,149,341,149,earth,7)+repeat(3,i=>{
      const x=68+101*i;
      return tap(0,i+1,rect(x-32,44,64,101,i===t-1?ocean:teal,4)+rect(x-30,48,8,93,ink,3)+
        repeat(2,j=>line(x-18,57+72*j,x+26,57+72*j,gold,2))+words(x+4,98,'卷'+(i+1),50,paper,16));
    })+tag(183,175,msg,246,mint),
      '第 '+t+' 卷 · '+msg+'。核对卷号、作者和整理人后再登记日期。'];
  }];
  const hoursClaim=()=>['两厂档案均写“8 小时”。甲厂把休息时间包含在内，乙厂不包含。拖动休息时长，统一为分钟，对照在厂时长与实际工作时间。材料为虚拟练习。',[R('休息',0,120,45,'分',15),C('比较',['在厂时长','实工时间'],1)],([n,k])=>{
    const values=[480-k*n,480+(1-k)*n];
    return [head('八小时诉求 · 两份练习记录',parchment)+repeat(2,j=>{
      const y=58+j*47;
      return words(41,y+15,label(j)+'厂',65)+bar(79,y,194,values[j],600,j?teal:ocean,fog,20)+words(317,y+15,values[j]+' 分',69);
    })+words(180,152,k?'已扣除休息':'包含休息时段',265)+track(0,n,120),
      '休息 '+n+' 分钟。统一按'+(k?'实际工作':'在厂')+'计，甲 '+values[0]+' 分，乙 '+values[1]+' 分。'+(n?'相差 '+n+' 分钟。':'无休息时间，二者相同。')+'工人提出诉求与工厂实际执行分别核实。'];
  }];
  const verdun=()=>['在三张假设战线记录间移动。比较战线净变化与累计损失记录。线形只演示判读，不还原凡尔登实际阵地，不按图估算真实伤亡。',[R('资料时点',1,3,2,'段'),C('图层',['战线','损失记录','对照'],2)],([t,k])=>{
    const x=168+[0,12,6][t-1],trail=x=>'M'+x+' 35l-7 24 15 27 -14 26 12 19 -6 27';
    return [head('1916 年 · 凡尔登史料判读',grass)+
      (k!==1?path(trail(168),'none',slate,3)+path(trail(x),'none',rose,4)+tag(80,66,'西线',97):'')+
      (k?repeat(t,j=>slip(222+j*9,46+25*j,90,41,j===t-1)+words(267+j*9,69+25*j,'记录 '+(j+1),78)):'')+
      words(85,145,['初期','有限变化','仍在附近'][t-1],132)+track(0,t-1,2),
      '第 '+t+' 段。'+['灰线标初期，红线标当前。','已有 '+t+' 份损失资料，份数不能换算成人数。','并列位置与损失记录，战线变化有限不表示双方付出很小。'][k]];
  }];
  const conferenceCount=()=>['按教材两种统计范围试算。把四个自治领和印度分别切换为“含在原组内”或“另列”，观察表头变化怎样造成计数差异。中间状态只为练习，不另作史实。',[R('另列自治领',0,4,2,'个'),C('印度',['含在原组','另列'])],([n,k])=>{
    const total=27+n+k;
    return [head('1919年巴黎和会 · 统计注释',parchment)+repeat(27,i=>dot(30+i%9*21,59+35*Math.floor(i/9),7,teal))+
      line(221,44,221,140,rock,1,'4 3')+repeat(4,i=>tap(0,i+1,dot(246+26*i,62,9,i<n?clay:fog,clay)))+
      tap(1,1-k,tag(283,99,'印度',95,k?gold:fog))+words(280,136,total+' 个单位',123)+track(0,n,4),
      '27 ＋ '+n+' ＋ '+k+' ＝ '+total+'。'+(total===27||total===32?'对应教材记载的一种口径。':'仅是部分拆列的演算。')+'单位并未因拆分自动成为新的参会国家。'];
  }];
  const estateDebt=()=>['将法律赋予的人身自由与赎地账簿分栏。调整假设的赎地责任和已支付额，看债务余额能否用来否认人身地位的变化。无利息的简化数字只作练习。',[R('约定赎金',50,120,100,'单位'),R('已缴上限',0,120,45,'单位'),C('栏目',['人身地位','赎地负担'],1)],([a,b,k])=>{
    const paid=Math.min(a,b);
    return [split('1861 年改革','练习账簿')+person(61,114,teal,1.1)+person(119,114,clay,1.1)+fields(269,84,1.7)+
      tag(91,133,'法律上人身自由',156,k?paper:mint)+tag(268,133,'尚余 '+(a-paid),151,k?mint:paper)+bar(204,99,128,paid,a,teal,fog,11)+
      track(1,b,120),
      '约定 '+a+'，已缴上限 '+b+'，实际计 '+paid+'。'+(k?'账上剩余 '+(a-paid)+'，赎买仍需对照各户记录。':'农奴在法律上获得人身自由，可自主婚姻。')+'两种变化可以同时存在。'];
  }];
  const dependency=()=>['对比两份模拟农奴制法规。早期记录限制为 2 年、仅及甲类。试改后期时限与适用对象，看看哪些记录新增在范围内。图示不对应真实年份或现代法律。',[R('后期追索期限',2,6,5,'年'),C('对象',['甲类','甲和乙'],1),C('时期',['早期','后期'],1)],([t,k,h])=>{
    const n=h?t:2,r=h?k:0;
    return [head('制度沿革 · 对象与期限',parchment)+repeat(2,i=>words(36,76+53*i,label(i)+'类',58)+repeat(6,j=>{
      const x=90+44*j,y=69+i*53,active=i<=r&&j<n;
      return tap(0,Math.max(2,j+1),rect(x-19,y-20,38,40,active?i===0&&j<2?mint:sand:fog,4)+words(x,y+4,j+1,35));
    }))+track(0,t-2,4),
      '后期设 '+t+' 年，'+(k?'两类':'甲类')+'。'+(h?'当前后期':'当前早期')+'覆盖 '+n+' 年、'+(r+1)+' 类。'+(n>2||r?'黄色表示相对早期新增的约束。':'浅绿色是早期既有限制。')];
  }];
  register([
    ["history.web-1989-and-information-society-adoption","用万维网的发明与推广理解社会信息化","1989年，伯纳斯-李提出万维网的构想，用超链接把分散的信息连接起来。网络服务建立后，居民能否实际使用，还受到接入条件、设备和费用等因素的影响。",'webReach','信息'],
    ["history.communist-manifesto-1848-content-and-milestone","辨认1848年《共产党宣言》的主题和历史地位","工业革命推动工人阶级壮大，工人运动需要理论指导。1848年马克思、恩格斯发表《共产党宣言》，标志马克思主义诞生。它在各地怎样传播，可由译本、读者和工人活动追踪。",'policyLife','1848年共产党宣言',['发表','传播','影响'],['出版记录','译本与读者','工人活动'],['马克思和恩格斯发表','核对流传地区','追踪行动情况'],2],
    ["history.distinguish-first-volume-and-complete-edition","区分《资本论》第一卷出版与后续各卷整理出版","1867年，马克思的《资本论》第一卷德文版出版。马克思去世后，恩格斯根据他留下的手稿整理出版第二卷和第三卷。记录出版经过时应分清原稿作者和整理者。",'editions','编目'],
    ["history.trace-international-support-before-association","从跨国援助材料分辨组织成立前已有的联系","在正式组织成立之前，欧洲各国工人已通过跨国声援支持彼此的斗争。1864年，国际工人协会在伦敦成立，史称第一国际。工人运动由此有了协调跨国行动的组织。",'versions','跨国声援与正式组织',['1859年举例','1864年'],['支援记录','伦敦成立文件'],['跨国联系','第一国际'],['组织成立前已有声援','建立协调组织'],2],
    ["history.r844.012","巴黎公社的选举与政权实践","1871年3月18日巴黎工人举行武装起义。市民选举产生公社委员，3月28日巴黎公社宣告成立。公社管理城市事务，是工人阶级建立政权的一次尝试。同年5月公社失败。",'schedule','1871年巴黎公社',['3月18日','其后','3月28日','5月'],['工人起义','选举','宣告成立','失败'],['起义发生','产生公社委员','开始政权实践','公社失败'],3],
    ["history.eight-hour-demand-and-may-day-origin","用组织决议、工人行动与纪念时间区分八小时工作诉求的传播","1886年美国工人为争取每天工作八小时开展斗争。后来国际工人运动以五一纪念相关斗争。提出工时诉求、设立纪念日和各地真正实行八小时制，分别有自己的时间。",'hoursClaim','比较'],
    ["history.sarajevo-july-crisis-and-escalation-decisions","用1914年危机文件区分萨拉热窝事件、列强决策和战争爆发","列强争夺殖民地和势力范围是战争的深层背景。1914年6月28日奥匈帝国皇储在萨拉热窝遇刺。7月奥匈帝国对塞尔维亚宣战，列强相继参战，局部危机演变为世界大战。",'causeSteps','第一次世界大战爆发',['长期背景','6月28日','1914年7月','此后'],['列强争夺','皇储遇刺','奥匈宣战','列强参战'],['深层矛盾为危机提供背景','遇刺后各国决策推动危机升级','各国相继参战使范围扩大'],3],
    ["history.r844.018","凡尔登战役与一战的消耗战","1916年德法两军在法国凡尔登地区长期激战，双方伤亡惨重，战线推进有限。凡尔登战役集中体现了第一次世界大战西线阵地战和消耗战的残酷。",'verdun','前线'],
    ["history.war-role","从参战名单与华工记录识别不同参与方式","第一次世界大战期间，大批中国劳工赴欧洲，承担运输、维修等工作。中国于1917年对德国和奥匈帝国宣战。考察国家参战可查宣战文书，研究华工的经历还要结合名册和个人记录。",'archive','国家参战与华工','宣战文件','国家参战','华工名册','个人身份','所有人经历',1],
    ["history.wwi-armistice-and-multiple-human-costs","区分1918年停战、战后缔约以及战争给社会带来的损失","1918年11月11日，德国同协约国签署停战协定，第一次世界大战结束。1919年，战胜国与德国签订《凡尔赛条约》，对领土、军备和赔偿等作出安排。",'versions','一战的停战与缔约',['1918年11月11日','1919年'],['停战协定','凡尔赛条约'],['战争结束','战后安排'],['德国与协约国停战','对德领土军备赔偿安排'],2],
    ["history.paris-participants-count","用巴黎和会注释解释两种参会数量统计","1919年巴黎和会的参会数有27和32两种记法。题中后一份资料把英国四个自治领和印度另外单列，多计五个单位。比较国际会议规模，先看代表团按什么单位统计。",'conferenceCount','名单'],
    ["history.r847.118","《凡尔赛条约》中的对德限制和山东问题","1919年签订的《凡尔赛条约》对德国领土、军备和赔款等作出规定，还把德国在中国山东的权益转给日本。中国代表拒绝在条约上签字，体现了维护国家主权的立场。",'agreement','1919年凡尔赛条约',['德国领土','军备赔款','山东问题'],['领土规定','限制与赔偿','权益转给日本'],['领土安排','军事与经济','中国主权'],2],
    ["history.paris-peace-conference-and-versailles-system-scope","区分巴黎和会、对德和约与凡尔赛体系的范围","1919年巴黎和会后签订的《凡尔赛条约》主要针对德国，与其他和约一起构成凡尔赛体系。1921至1922年华盛顿会议调整列强在东亚和太平洋地区的关系，形成华盛顿体系。",'alignment','两个战后体系','凡尔赛体系','华盛顿体系',['巴黎和会','对德等多份和约'],['华盛顿会议','东亚和太平洋'],'战后安排','一份条约不能代替整个体系'],
    ["history.league-of-nations-peace-aims-and-enforcement-limits","从章程、成员和个案资料评价国际联盟的目标与局限","第一次世界大战后，国际联盟于1920年成立，提出通过集体安全维护和平。美国没有加入，成员国又难以一致采取有效行动，谴责侵略的决议常得不到落实。",'testimonySet','国际联盟与集体安全',['章程','成员记录','执行个案'],['维护和平','美国未加入','实际落实'],'决议通过后仍要检查成员是否采取了有效行动',2],
    ["history.r845.024","华盛顿会议与《九国公约》","1922年，华盛顿会议期间签订的《九国公约》声称尊重中国的主权和领土完整，同时确认列强在中国的门户开放、机会均等原则，列强在华特权并未因此消失。",'versions','九国公约的两项内容',['1922年','1922年'],['主权表述','门户开放'],['尊重主权','机会均等'],['公约的文字表述','列强在华特权仍存'],2],
    ["history.russian-emancipation-1861-status-land-and-redemption","把1861年俄国改革中的人身地位、用地与赎买条件分开","1861年亚历山大二世推行改革，农奴在法律上获得人身自由，可以自主婚姻。取得份地仍需承担赎金，因此人身依附的解除可以与长期的赎地债务并存。",'estateDebt','赎买'],
    ["history.track-changes-in-tracing-time-and-affected-households-in-serfdom-codes","读农奴制沿革时对齐追索时限与受约束者","俄国农奴被束缚在土地上，地主可依法追索逃亡农民。追索期限的延长、适用人群的扩大，都会加强这种依附。1861年农奴制改革宣布农奴获得人身自由。",'dependency','时限']
  ],{webReach,policyLife,editions,versions,schedule,hoursClaim,causeSteps,verdun,archive,conferenceCount,agreement,alignment,testimonySet,estateDebt,dependency});

  const revolutionDate=()=>['同一场革命在两种历法中落在不同月份。移动事件窗口，再切换历法和证据层次。不要把两个名称计成两场革命。月份按本课记录列示，不自行换算其他日期。',[C('历法',['俄历','公历']),C('关注',['革命发生','政权措施','海外反响']),R('查到证据',1,3,2,'组')],([k,n,t])=>{
    const names=['彼得格勒起义','苏维埃政权','国外资料'],needs=['起义记录','制度实践记录','多地报道及实际活动'];
    return [head('1917 年 · 同一场革命',parchment)+repeat(2,j=>tap(0,j,fade(k===j?1:.54,rect(12+103*j,48,95,90,paper,7)+rect(12+103*j,48,95,26,j?ocean:teal,5)+
      words(59+103*j,66,j?'公历':'俄历',79,paper)+words(59+103*j,114,j?'11 月':'10 月',78,ink,21))))+
      repeat(3,i=>blockLabel(1,i,n,287,60+39*i,i<t?names[i]:'待查',126))+
      track(2,t-1,2),
      (k?'公历 11 月':'俄历 10 月')+'，同一事件。已查 '+t+' 组，'+(n<t?'核对':'待补')+needs[n]+'。'+(n===2?'单份外国报道不能证明所有地区反应一致。':'发生与制度实践分开。')];
  }];
  const sovietUnion=()=>['在历史文件中逐项展开 1922 年成立时的构成。切换到 1917 年，检查后来的联盟名称与构成图能否挪用。连线是组成关系，位置不表示领土边界。',[C('年份',['1917年','1922年'],1),R('展开署名',1,4,2,'项'),C('依据',['成立时文件','后来名册'])],([h,t,k])=>{
    const parts=['俄罗斯联邦','乌克兰','白俄罗斯','外高加索联邦'];
    return [head(h?'1922 年 · 联盟成立':'1917 年 · 苏维埃政权',parchment)+
      repeat(4,i=>{
        const x=i<2?77:283,y=67+i%2*72;
        return line(x,y,180,103,h&&!k&&i<t?teal:rock,2,h&&!k&&i<t?'':'4 4')+
          tap(1,i+1,tag(x,y,i<t?parts[i]:'待展开',138,h&&!k&&i<t?mint:fog));
      })+tag(180,103,h?k?'核对年份':'苏联':'勿提前标注',132,ocean,paper)+track(1,t-1,3),
      '展开 '+t+' 项 1922 年记录。'+(h?'1922 年。':'1917 年，新政权先建立。')+(k?'后来成员名单不能代替成立材料。':h?'由成立时文件逐一查证。':'联盟成立文件在 5 年后，不能挪作此前政区证明。')];
  }];
  const grain=(x,y,s=1,c=ochre)=>place(x,y,path('M-7 -19L-5 -15Q-16 -5 -10 1H10Q16 -5 5 -15L7 -19Z',c,earth,1)+line(-6,-15,6,-15,ivory,2),s);
  const nepTax=()=>['以某农户扣除基本所需后的余粮为例，固定粮食税 3 袋。对读战时余粮收集与新经济政策。税额与数量是假设，只演示剩余粮食可否自行支配。',[R('余粮',3,16,9,'袋'),C('政策',['余粮收集','粮食税'],1),R('拟交换',0,13,4,'袋')],([n,k,m])=>{
    const paid=k?3:n,left=n-paid,sold=Math.min(m,left);
    return [head(k?'1921年新经济政策 · 样本':'战时办法 · 样本',grass)+
      repeat(n,i=>grain(32+42*(i%8),70+39*Math.floor(i/8),1.13,i<paid?ochre:i<paid+sold?blue:teal))+
      repeat(3,j=>tag(61+119*j,139,['交出 '+paid,'交换 '+sold,'自留 '+(left-sold)][j],104,[sand,sky,mint][j]))+track(0,n-3,13),
      '余粮 '+n+' 袋，交出 '+paid+' 袋，可支配 '+left+' 袋。拟交换 '+m+' 袋，在本模型下最多可实现 '+sold+' 袋。'+(k?'纳税后可在一定范围内交换。':'本例按全部余粮被收集计算。')];
  }];
  const wagesNEP=()=>['对比中小企业经营方式与工资制度。给两个工人设置相同计件单价 2 单位，并改变甲完成的合格件数。金额只作教学示例，不代表当时工厂实际工资。',[C('企业',['中小企业','其他企业']),R('甲完成',2,12,9,'件'),C('计薪',['按劳计酬','假设均分'])],([k,t,h])=>{
    const n=h?t+6:2*t,m=h?n:12;
    return [head(k?'经营权限仍需补查':'新经济政策 · 中小企业',grass)+mill(61,111,1.13)+repeat(2,i=>{
      const y=73+i*43;
      return person(131,y+7,i?teal:clay,.71)+bar(157,y-17,137,i?m:n,24,i?teal:clay,fog,21)+words(324,y-1,i?m:n,44);
    })+tag(182,143,h?'均分比较':'按劳计酬',155)+track(1,t-2,10),
      (k?'本条资料不能概括其他企业。':'资料允许私人经营中小企业。')+'甲 '+t+' 件，乙 6 件。'+(h?'对照均分':'按完成量计酬')+'，所得分别为 '+n+' 与 '+m+' 单位。'];
  }];
  const sectorPlan=(name,labels,q)=>['统一把每个行业自身的基期设为 100，拖动后期指标。切换目标、实际与基期三种参考。各行业口径不同，指数只可比较变化幅度。所有读数为假设。',[R(labels[0]+'后期',65,160,q,''),R(labels[1]+'后期',65,160,89,''),C('基准',['基期','计划目标'])],([n,m,h])=>{
    const ref=h?[130,120]:[100,100],v=[n,m];
    return [head(name+' · 练习指数',parchment)+repeat(2,i=>{
      const y=63+i*57;
      return words(50,y+9,labels[i],91)+bar(102,y-9,187,v[i],160,i?clay:teal,fog,21)+line(102+187*ref[i]/160,y-14,102+187*ref[i]/160,y+18,rose,3)+words(324,y+7,v[i],54);
    })+words(181,148,h?'红线 · 各行业目标':'红线 · 各自基期 100',275)+track(0,n-65,95),
      (h?'相比目标，':'以基期为准，')+labels.map((s,i)=>s+' '+ref[i]+' → '+v[i]+'，'+(v[i]===ref[i]?'持平':v[i]>ref[i]?'高 '+(v[i]-ref[i])+' 点':'低 '+(ref[i]-v[i])+' 点')).join('。')+'。一项变化不能说明其他行业。'];
  }];
  const unsold=()=>['假设 20 户各需 1 份生活用品。拖动物资产量和有支付能力的户数，看积压与需求未满足能否同时存在。价格固定，忽略其他市场因素。',[R('供给',5,20,17,'份'),R('买得起',0,20,12,'户'),C('看哪一侧',['生产','家庭'])],([s,d,k])=>{
    const dealt=Math.min(s,d),unsold=s-dealt,unmet=20-dealt;
    return [head('1929年经济危机 · 练习市场',parchment)+repeat(20,i=>{
      const x=36+32*i%320,y=59+36*Math.floor(i/10);
      return k?person(x,y+15,i<dealt?teal:i<d?ochre:slate,.8):rect(x-13,y-10,26,25,i<dealt?teal:i<s?clay:fog,4)+
        (i<s?line(x-11,y-3,x+11,y-3,ivory,2):'');
    })+tag(180,141,k?'未满足 '+unmet+' 户':'积压 '+unsold+' 份',214,k?sky:peach)+track(0,s-5,15),
      '产量 '+s+' 份，买得起 '+d+' 户，成交 '+dealt+' 份。'+(k?'需求尚未满足 '+unmet+' 户。':'未售出 '+unsold+' 份。')+(unsold&&unmet?'两者同时存在，过剩是相对有支付能力的需求而言。':'改变购买力，观察积压与需要。')];
  }];
  const channels=()=>['模拟两个经济体对美国市场与资金的依赖。在其他条件不变时，给美国进口与海外贷款各设一个缩减百分比，估算两地受影响的原有份额。基数和比例全是假设，两个渠道不直接相加。',[R('进口缩减',0,100,40,'%',5),R('贷款缩减',0,100,25,'%',5),C('经济体',['甲地','乙地'])],([a,b,k])=>{
    const dep=k?[20,70]:[70,20],loss=dep.map((v,i)=>fmt(v*(i?b:a)/100,2));
    return [head('危机传导 · 假设两条渠道',sky)+city(47,103,1.25)+city(319,103,1.25)+tag(47,130,'美国',78)+tag(319,130,label(k)+'地',79)+
      repeat(2,i=>{
        const y=75+45*i,v=i?b:a;
        return arrow(i?75:286,y,i?286:75,y,i?ocean:teal,2+dep[i]*(100-v)/1000)+
          tag(180,y,(i?'贷款':'商品')+' −'+loss[i]+'%',148);
      })+track(0,a,100),
      label(k)+'地对美国的出口依赖按 '+dep[0]+'% 计，贷款依赖按 '+dep[1]+'% 计。进口减 '+a+'%，出口总额相应少 '+loss[0]+'%。贷款减 '+b+'%，贷款总额少 '+loss[1]+'%。'];
  }];
  const recoveryCurve=()=>['根据“缓解后再度衰退”构造一组练习曲线。选择截止时间，比较产出和就业。每条线以各自初期为 100。示意读数不代表美国当年的真实统计。',[R('观察截至',1,4,3,'段'),C('指标',['产出','就业','同时'],2),C('依据',['数据','政策文件'])],([t,k,h])=>{
    const years=['危机期间','干预后','改善期','1937—1938年'],v=[[100,111,127,112],[100,105,117,104]],x=i=>47+i*89,y=z=>145-(z-100)*3.3;
    return [head('美国新政 · '+years[t-1],parchment)+frame(47,47,267,99,3,3)+
      repeat(2,i=>fade(k===2||k===i?1:.13,repeat(t,j=>(j?line(x(j-1),y(v[i][j-1]),x(j),y(v[i][j]),i?clay:teal,3):'')+
        tap(0,j+1,dot(x(j),y(v[i][j]),5,i?clay:teal,paper)))))+
      (h?tag(182,102,'整顿金融 · 提供就业',195,mint):words(180,162,'青色产出 · 棕色就业',212))+
      track(0,t-1,3,47,182,267),
      years[t-1]+'，'+[0,1].filter(i=>i===k||k===2).map(i=>['产出','就业'][i]+'指数 '+v[i][t-1]).join('，')+'。'+(h?'措施文件只说明政府干预，还需比较多期效果。':t===4?'末段回落，复苏并不连续。':'较短窗口不能说明此后一直向好。')];
  }];
  register([
    ["history.r846.033","俄国二月革命与临时政府","1917年俄国二月革命推翻沙皇专制统治，资产阶级临时政府成立。临时政府继续参加第一次世界大战，引起民众不满。随后十月革命推翻临时政府，建立苏维埃政权。",'snap','1917年政权变动',['二月革命前','二月革命后','十月革命后'],['沙皇专制','临时政府','苏维埃政权'],['专制统治','继续参战','推翻临时政府'],2],
    ["history.lenin-april-theses-and-competing-1917-choices","辨认列宁《四月提纲》中的政治主张与临时政府面临的选择","1917年二月革命后，俄国临时政府继续参加第一次世界大战。列宁在《四月提纲》中提出向社会主义革命过渡的主张。各地工人和士兵是否支持，还要查当时的组织决议和行动。",'archive','1917年政治主张','四月提纲','革命过渡主张','工兵决议','地方立场','全国一致意见',1],
    ["history.october-revolution-and-global-socialist-movement-context","按革命成功、制度实践及国际影响评价十月革命","1917年11月，列宁领导布尔什维克党发动彼得格勒武装起义，推翻临时政府，建立苏维埃政权。这次革命发生在俄历十月，开辟了社会主义革命和建设的新道路。",'revolutionDate','历法'],
    ["history.r847.117","十月革命后的和平法令与土地法令","十月革命后，苏维埃政权通过和平法令和土地法令，提出结束战争、废除地主土地所有制等主张。1918年，苏俄签订《布列斯特和约》，退出第一次世界大战。",'schedule','从法令到退出战争',['革命后','革命后','1918年'],['和平法令','土地法令','和约'],['提出结束战争','废除地主土地所有制','苏俄签约退出一战'],2],
    ["history.soviet-union-1922-formation-and-1917-distinction","区分十月革命建立新政权与1922年苏联成立","1917年十月革命后，俄国建立苏维埃政权。1922年，俄罗斯联邦、乌克兰、白俄罗斯和外高加索联邦共同组成苏维埃社会主义共和国联盟，简称苏联。",'sovietUnion','组成'],
    ["history.soviet-war-communism-nep-and-tax-in-kind","区分战时共产主义政策与1921年新经济政策","1921年苏俄开始实行新经济政策，用征收粮食税代替余粮收集制。农民纳税后可以自行支配剩余粮食，市场交换在一定范围内恢复，有助于调动生产积极性。",'nepTax','粮税'],
    ["history.r848.063","苏俄新经济政策下的中小企业与工资","苏俄国内战争逐渐平息后，经济恢复困难。1921年开始实行的新经济政策允许私人经营中小企业，实行按劳取酬的工资制度。这些措施为恢复生产和调动劳动积极性创造了条件。",'wagesNEP','工资'],
    ["history.soviet-five-year-plans-heavy-industry-and-comparable-output","用计划、实际产出和行业结构区分苏联工业化的成果与侧重","苏联从1928年开始实施第一个五年计划，优先发展钢铁、机械等重工业，力求迅速建立工业基础。工业实力明显增强，农业和轻工业的发展却相对滞后。",'sectorPlan','1928年后工业化',['重工业','轻工业'],143],
    ["history.distinguish-a-constitutional-milestone-from-implementation-and-evaluation-of-an-economic-model","区分1936年制度文本的里程碑、执行和效果资料","1936年苏联颁布新宪法，以法律形式确认了当时的社会制度。要了解指令性计划在生产中怎样运作，还要比较各部门计划、执行记录及较长时期的生活资料。",'policyLife','制度文本与计划落实',['1936年宪法','部门计划','长期效果'],['宪法文本','生产执行记录','生活资料'],['法律形式确认制度','各部门计划落实','多期生活变化'],2],
    ["history.production-purchase-gap","从生产与购买力的不同变化理解相对过剩","1929年从美国开始的经济大危机迅速波及资本主义世界。生产过剩是相对于有支付能力的需求而言。许多家庭仍有需要却无力购买，商品积压，企业减产，失业增加。",'unsold','相对过剩'],
    ["history.r847.119","经济大危机怎样从美国扩散到世界","1929年美国股市暴跌，银行和企业相继陷入困境，生产收缩、失业增加。美国减少进口和收回海外贷款，使依赖美国市场或资金的其他国家也受到冲击。",'channels','危机传导'],
    ["history.new-deal-effects-and-limits-with-comparable-indicators","综合产出、就业与制度材料评价罗斯福新政","经济大危机期间，美国罗斯福政府通过整顿金融、提供就业等措施加强国家干预，缓解了部分困难。1937至1938年再度衰退，表明复苏经历了反复。",'recoveryCurve','复苏'],
    ["history.nazi-rise-dictatorship-and-state-persecution","从经济危机、政治程序和排斥性法律认识纳粹政权形成","经济大危机造成大批工人失业，纳粹党趁机扩大势力。1933年，希特勒出任德国总理，随后通过《授权法》、取缔其他政党等手段建立法西斯独裁。",'causeSteps','德国法西斯独裁形成',['经济危机','1933年','随后','随后'],['失业增加','出任总理','授权法','独裁建立'],['纳粹党利用危机扩张','取得职位后进一步扩权','取缔其他政党等破坏民主'],3],
    ["history.r848.066","意大利与日本法西斯势力掌权的不同途径","1922年，墨索里尼领导的意大利法西斯党借向罗马进军夺取政权。日本法西斯势力则以军部为核心，1936年受军部控制的广田弘毅上台组阁，日本建立法西斯专政。",'alignment','意大利与日本比较','意大利','日本',['1922年向罗马进军','法西斯党夺权'],['1936年广田组阁','军部控制加强'],'法西斯掌权','组织核心和掌权途径有差异']
  ],{snap,archive,revolutionDate,schedule,sovietUnion,nepTax,wagesNEP,sectorPlan,policyLife,unsold,channels,recoveryCurve,causeSteps,alignment});

  const worldCanvas=()=>board(sky)+frame(7,42,346,112,8,4,'#bedde2')+
    path('M12 61L32 46L79 43L85 54L123 47L117 61L96 74L86 88L71 95L64 107L51 97L45 82L36 62Z M75 101L90 97L122 111L111 124L103 144L88 152L91 128L76 113Z M113 42L138 45L127 54L107 51Z',grass)+
    path('M149 73L161 57L175 51L180 42L199 49L227 43L249 47L276 40L327 51L313 61L329 67L298 74L285 93L272 91L265 99L243 88L235 99L225 83L208 88L202 79L193 73L187 81L180 71L166 72Z M152 79L191 77L201 89L211 96L197 114L188 133L177 133L170 114L148 108L144 94Z M281 120L302 112L318 125L310 137L300 133L278 138Z',grass)+
    path('M254 105L287 107L297 110L274 112Z M322 135L329 142L321 150L317 146Z',grass)+
    words(50,125,'太平洋',70,blue,12)+words(250,124,'印度洋',65,blue,12);
  const mapEpisodes=(title,names,dates,places,links,positions,q)=>['移动史料窗口，用同一幅区域示意图核对三组时间与地点。点选地图上的记录，再与另一张档案对读。点位仅提示大致方位，不表示控制范围和行动路线。',[R('记录',1,3,q,'项'),C('对照',places),C('图层',['时间地点','事件与地区'])],([t,k,h])=>{
    const n=t-1;
    return [worldCanvas()+tag(180,20,title,316,ocean,paper)+repeat(3,j=>{
      const p=positions[j];
      return tap(1,j,dot(...p,11,'transparent')+pin(...p,j===n?rose:j===k?blue:slate));
    })+dot(...positions[k],11,'none',blue,2)+
      line(...positions[n],99,154,rose,1.3,'3 3')+line(...positions[k],263,154,blue,1.3,'3 3')+
      tag(92,147,h?names[n]:dates[n],160,peach)+tag(268,147,places[k],158,sky,blue)+track(0,n,2),
      dates[n]+'，'+names[n]+' · '+places[n]+'。'+(h?links[n]+'。':'分区核对，不把各地压成同一起点。')+(k===n?'当前对照同一地区。':'另选 '+places[k]+'，对应 '+dates[k]+'。')];
  }];
  const worldSites=(q)=>mapEpisodes('1942年前后 · 三个战区',['中途岛海战','阿拉曼战役','斯大林格勒战役'],['1942年6月','1942年秋','1942夏—1943年2月'],['太平洋','北非','苏德战场'],['日军在太平洋的进攻势头受遏制','英军在埃及击败德意军队','战局发生重大转折'],[[338,81],[194,79],[211,62]],q);
  const witnesses=(title,groups,dates,items,joins,notes,q)=>['对照同一组档案的参加者。选一份记录查看在场者，再切换“只看共同者”，判断会议、签署与后续加入的名单能否直接互换。格子仅按教材所列各方标记。',[R('查第',1,3,q,'项'),C('对读',items),C('图层',['当项','两项共有'])],([v,k,h])=>{
    const n=v-1,w=230/groups.length,hit=(i,j)=>joins[i].includes(String(j+1)),kept=j=>hit(n,j)&&(!h||hit(k,j)),shown=groups.filter((_,j)=>kept(j));
    return [head(title,parchment)+repeat(groups.length,j=>words(112+w*(j+.5),54,groups[j],w-6))+
      repeat(3,i=>blockLabel(1,i,k,56,75+32*i,items[i],103)+tap(0,i+1,rect(112,61+32*i,230,28,n===i?mint:paper,4)+
        repeat(groups.length,j=>dot(112+w*(j+.5),75+32*i,8,hit(i,j)?n===i&&kept(j)?teal:slate:fog,paper,1))))+track(0,n,2),
      dates[n]+' · '+items[n]+'。和'+items[k]+'对照。'+(h?'共同的有':'本项有')+(shown.join('、')||'零项')+'。'+notes[n]+'。'];
  }];
  const europeanOperations=(q)=>['在三幅分期示意图之间滑动。比较西欧大陆、英国和欧洲东西两侧的战局。位置为概括关系，只画教材举例，线段不表示真实战线或路径。',[R('战况记录',1,3,q,'期'),C('观察区',['西欧大陆','英国','东侧'])],([v,k])=>{
    const labels=['1940年西欧','法国战败后','1944年6月'],events=[
      ['荷兰、比利时和法国先后失利','须另看英国战况','这组西欧记录不能解释东侧'],
      ['法国战败后西线仍有战事','英国军民坚持抵抗','须另查东侧记录'],
      ['盟军在法国诺曼底登陆','对照英国与欧洲大陆方位','德国在欧洲东西两面受夹击']
    ],targets=[[116,105],[56,66],[310,82]],j=v-1;
    return [head(labels[j],sky)+path('M0 150L49 122L98 123L81 93L130 77L157 54L348 41L360 163L256 145L228 152L176 137L200 156L166 152L151 135L70 161Z',grass)+
      path('M38 77L48 51L39 39L57 42L70 70L89 81L70 87L27 85Z',grass)+
      words(47,70,'英国',55)+words(121,143,'法国',73)+words(213,101,'德国',80)+words(300,122,'东侧',65)+
      repeat(3,i=>tap(1,i,dot(...targets[i],23,'transparent')+(i===k?dot(...targets[i],22,'none',rose,2):'')))+
      (v===1?pin(143,76)+pin(121,104):v===2?pin(82,68):pin(93,97)+arrow(127,93,179,93,teal,3)+arrow(304,88,247,92,teal,3))+
      track(0,j,2),
      labels[j]+' · '+['西欧大陆','英国','东侧'][k]+'。'+events[j][k]+'。'];
  }];
  const endings=()=>['分开看欧洲战事、亚洲太平洋战事与文件签署三栏。拖动到不同的史料时点，检查能否把“宣布”写作“已签署”。只按教材列出的关键节点核对。',[R('1945年记录',1,3,2,'项'),C('聚焦',['欧洲','亚太','签字文件'],1)],([t,k])=>{
    const dates=['5月','8月15日','9月2日'],titles=['德国投降','日本宣布','正式签署'];
    return [head('1945 年 · '+dates[t-1],parchment)+repeat(3,i=>{
      const y=60+i*39;
      return blockLabel(1,i,k,72,y,titles[i],125)+line(149,y,321,y,fog,10)+line(149,y,149+86*Math.min(i,t-1),y,i<t?teal:slate,7)+
        tap(0,i+1,dot(149+86*i,y,8,i<t?teal:slate,paper,2)+words(149+86*i,y+19,dates[i],69,ink,12));
    })+repeat(3,j=>line(149+86*(t-1),43+j*39,149+86*(t-1),65+j*39,rose,1,'4 4'))+track(0,t-1,2,149,180,172),
      '截至 '+dates[t-1]+'，核对'+titles[k]+'。'+(t<=k?'尚未到这一时间。':k===0?'欧洲战事已结束。':k===1?'8 月 15 日为宣布投降。':'正式签署投降书，第二次世界大战结束。')];
  }];
  const berlinAir=()=>['分别查 1948 年封锁前后和 1949 年解除时的记录。切换空运图层，判断哪些通路有证据。图示只表示补给方式，不表示实际航线或运量。',[R('阶段',1,3,2,'期'),C('图层',['陆路水路','加看空运'],1)],([t,k])=>{
    const closed=t===2,day=['封锁前','1948年封锁','1949年解除'][t-1];
    return [head(day,grass)+path('M18 130Q132 170 258 121T360 141','none',water,13)+line(58,102,274,102,rock,8)+line(58,102,274,102,paper,1,'5 4')+
      city(38,122,.94)+city(310,122,1)+tag(282,149,'柏林西部',115)+
      (closed?repeat(2,i=>line(148,89+39*i,170,111+39*i,rose,4)+line(148,111+39*i,170,89+39*i,rose,4)):'')+
      (k&&closed?path('M51 81Q157 12 298 80','none',blue,3)+path('M160 47L180 52L160 58L165 52Z',blue):tag(159,62,k?'查本期记录':'空运未展开',139))+
      track(0,t-1,2),
      day+'，'+(closed?'通往柏林西部的主要陆路和水路受阻。':'本图所示主要陆路水路不处在此次封锁中。')+(k?closed?'美英等通过空运维持供应。':'空运专题本图只记录封锁期间。':'只看地面通路不能说明全部补给。')];
  }];
  const berlinScale=()=>['在全国与城市两个示意范围间切换。拖动分期，检查柏林内部的分界能否代替德国全境的政治分界。方块只表分区层级，不描绘疆界。',[R('分期',1,4,2,'项'),C('地图',['德国范围','柏林放大'],1)],([t,k])=>{
    const dates=['战后初期','1949年','1961年','1989年'],n=t-1;
    return [head(dates[n]+' · 地图层级',parchment)+repeat(2,j=>{
      const x=17+199*j,west=['#b4dcd0','#71b2bc','#d9e07b'];
      return tap(1,j,fade(k===j?1:.64,rect(x,47,125,91,peach,4)+
        (j||!n?repeat(3,a=>rect(x,47+a*31,64,29,west[a],2)):rect(x,47,65,91,mint,2))+
        (!j?dot(x+95,78,7,rose,paper):n>=2?line(x+64,47,x+64,138,n===2?rose:slate,5,n===2?'':'7 16'):'')+
        focusTag(x+63,151,115,j?'城市':'全国',j===k)));
    })+line(119,77,212,48,slate,1,'4 4')+line(119,77,212,137,slate,1,'4 4')+track(0,n,3),
      dates[n]+' · '+(k?['柏林也由四国分区占领。','全国建国记录不能当作城内筑墙记录。','柏林墙修筑，范围限于城内及西柏林周边。','柏林墙开放，次年德国统一。'][n]:n?'1949 年两个德国先后成立，城市分区需看放大图。':'战后德国分区占领，红点标注柏林。')];
  }];
  register([
    ["history.axis-expansion-and-european-pacific-war-origins","串联德意日对外扩张并分析二战爆发的责任","1931年日本发动九一八事变，1935年意大利入侵埃塞俄比亚，1939年德国突袭波兰。三国在不同地区先后发动侵略，1940年又签订《德意日三国同盟条约》。",'schedule','多地侵略与结盟',['1931年','1935年','1939年','1940年'],['日本侵华','意侵埃塞','德袭波兰','三国同盟'],['日本发动九一八事变','意大利侵略埃塞俄比亚','德国突袭波兰','同盟条约签订时间更晚'],3],
    ["history.r845.022","意大利侵略埃塞俄比亚","1935年，意大利法西斯政权发动侵略埃塞俄比亚的战争，次年占领其首都亚的斯亚贝巴。埃塞俄比亚人民继续抵抗。这场侵略是二战全面爆发前法西斯扩张的重要事例。",'schedule','埃塞俄比亚抵抗',['1935年','1936年','此后'],['意军侵略','首都陷落','继续抵抗'],['侵略战争发动','亚的斯亚贝巴被占领','人民抵抗仍在持续'],2],
    ["history.r846.034","慕尼黑协定与绥靖政策","1938年，英、法、德、意四国首脑签订慕尼黑协定，牺牲捷克斯洛伐克的利益，同意德国占领苏台德区。英法以让步谋求避免战争，结果助长了德国的侵略野心。",'causal','1938年慕尼黑协定','英法谋求避战','同意德国占领苏台德区','助长侵略','牺牲捷克斯洛伐克的利益未能阻止战争。',1],
    ["history.japanese-expansion-from-mukden-to-full-scale-war","用分期地图串联日本侵华的阶段与世界大战的亚洲线索","1931年九一八事变是中国人民抗日战争的起点，1937年卢沟桥事变后全民族抗战开始。1941年太平洋战争爆发，战争范围进一步扩大。中国战场的抗战早已持续多年。",'mapEpisodes','亚洲战争的扩大',['九一八事变','卢沟桥事变','太平洋战争'],['1931年','1937年','1941年'],['中国东北','华北','太平洋地区'],['抗日战争起点','全民族抗战开始','战事继续扩大'],[[291,63],[275,70],[332,90]],2],
    ["history.r844.019","德国突袭波兰与第二次世界大战全面爆发","1939年9月1日德国突袭波兰，9月3日英国、法国对德国宣战，第二次世界大战全面爆发。在此之前，中国等国已在亚洲抗击法西斯侵略。",'schedule','1939年欧洲战事',['此前','9月1日','9月3日'],['亚洲抗战','德国侵波','英法宣战'],['亚洲已有反侵略斗争','德国突袭波兰','二战全面爆发'],2],
    ["history.r848.067","1940年德国进攻西欧与英国的抵抗","1940年，德军进攻西欧，荷兰、比利时先后投降，法国在数周内战败。随后德国猛烈轰炸英国，英国军民坚持抵抗。欧洲西线战事在法国战败后仍在继续。",'europeanOperations',2],
    ["history.r844.020","1941年苏德战争和太平洋战争爆发","1941年6月德国进攻苏联，苏德战争爆发。12月日本偷袭珍珠港，美国对日宣战，太平洋战争爆发，第二次世界大战进一步扩大。",'versions','1941年两个战区',['6月','12月'],['苏德战场','太平洋战场'],['德国进攻苏联','日本偷袭珍珠港'],['苏德战争爆发','美国对日宣战'],1],
    ["history.declaration-by-united-nations-1942-and-allied-cooperation","用1942年《联合国家宣言》辨认反法西斯联盟形成","1942年初，中、美、英、苏等26国签署《联合国家宣言》，承诺共同对敌、不单独与敌方媾和，标志着世界反法西斯联盟形成。各国参战方式有所不同。",'archive','联合国家宣言','1942年签署页','签署国名单','宣言条款','共同对敌','各国作战详情',0],
    ["history.r844.021","斯大林格勒战役的转折意义","1942年夏至1943年2月，苏军在斯大林格勒先顽强防御，后发动反攻，围歼大批德军。这场胜利改变了苏德战场的力量对比，成为第二次世界大战的转折点。",'worldSites',3],
    ["history.r846.035","中途岛海战与太平洋战局","1942年6月，美军在中途岛海战中重创日本海军的航母力量。日本在太平洋上的进攻势头受到遏制，这场海战成为太平洋战场的重要转折点。",'worldSites',1],
    ["history.r847.121","阿拉曼战役与北非战局的转折","1942年秋，英军在埃及阿拉曼地区击败德意军队，扭转北非战场局势。同年中途岛海战改变太平洋战局，斯大林格勒战役则在苏德战场展开。这些转折发生在不同战区。",'worldSites',2],
    ["history.cairo-conference-1943-and-allied-policy-on-japan","从开罗会议及公报读对日战争目标和领土安排","1943年中、美、英三国举行开罗会议。《开罗宣言》明确日本窃取的中国领土，如东北、台湾和澎湖列岛等，应归还中国。宣言提出战后安排，实际接收在日本战败后进行。",'archive','开罗会议','1943年会议记录','中美英与会','开罗宣言','归还领土安排','实际接收日期',1],
    ["history.r844.022","诺曼底登陆与欧洲第二战场","1944年6月6日，以美英军队为主的盟军在法国诺曼底登陆，开辟欧洲第二战场。德国在欧洲东西两面受到夹击，加速了纳粹德国的失败。",'europeanOperations',3],
    ["history.yalta-potsdam-conference-and-proclamation-distinguished","对照雅尔塔会议、波茨坦会议与《波茨坦公告》","1945年2月美、英、苏三国首脑在雅尔塔商议对德处置和战后安排。7月三国举行波茨坦会议，期间中、美、英发表《波茨坦公告》敦促日本投降，苏联随后加入公告。",'witnesses','1945年会议与公告',['美国','英国','苏联','中国'],['2月','7月','7月刊布时'],['雅尔塔','波茨坦会议','波茨坦公告'],['123','123','124'],['商议对德处置与战后安排','三国举行会议','敦促日本投降，苏联随后加入公告'],3],
    ["history.wwii-surrender-1945-europe-asia-and-legal-dates","并列德国和日本投降及世界大战结束的时间证据","1945年5月德国无条件投降，欧洲战事结束。8月15日日本宣布无条件投降，9月2日正式签署投降书，第二次世界大战结束。宣布投降与签署文件各有日期。",'endings','阶段'],
    ["history.truman-doctrine-and-1947-political-confrontation","从1947年讲话和援助对象辨认美国冷战政策的形成","1947年，美国总统杜鲁门向国会提出援助希腊和土耳其，体现了遏制政策。杜鲁门主义的出台是冷战开始的重要标志。",'archive','杜鲁门主义','1947年国会讲话','援助主张','后续拨款档案','实际拨付','欧洲各国态度',0],
    ["history.marshall-plan-reconstruction-and-cold-war-alignment","用项目档案辨认马歇尔计划的经济援助与政治背景","1947年美国提出马歇尔计划，次年开始向西欧提供资金和物资援助。计划帮助西欧恢复生产，也加强了美国对西欧的影响，是美国实施冷战政策的经济手段。",'policyLife','马歇尔计划与项目',['1947年','次年','后续'],['计划文件','拨款物资账','工厂记录'],['经济援助主张','向西欧提供援助','查项目恢复及政治背景'],2],
    ["history.r846.036","柏林危机与空运","二战后，柏林由美国、英国、法国和苏联分区占领。1948年苏联封锁通往柏林西部占领区的主要陆路和水路，美英等国通过空运维持供应。1949年封锁解除。",'berlinAir','通路'],
    ["history.german-occupation-berlin-crisis-and-two-german-states","把分区占领、柏林危机、德国分裂和柏林墙分开归位","二战后，美、英、法、苏分区占领德国，柏林也分区占领。1949年，德意志联邦共和国和德意志民主共和国先后成立。柏林市内的分界只涉及这座城市。",'berlinScale','范围'],
    ["history.nato-warsaw-pact-and-bipolar-alignment","对照1949年北约与1955年华约的成立及地区覆盖","1949年美国等国建立北大西洋公约组织。1955年苏联等国建立华沙条约组织。以美苏为首的两大军事集团相互对峙，标志着两极格局形成。",'yearGap','冷战军事集团',['1949','1955'],['北约成立','华约成立'],['美国等国','苏联等国'],1],
    ["history.bloc-members","分清战后社会主义国家分布与经互会成员范围","二战后，社会主义从一国发展到多国。1949年，苏联和一些东欧国家成立经济互助委员会，开展经济合作。各国走上社会主义道路的时间与参加这一组织的时间应分别考察。",'archive','制度与组织','国家历史资料','制度变化','成立时名单','经互会创始成员','所有国家都加入',0],
    ["history.eastern-europe-1989-and-distinct-transitions","用东欧几国材料比较1989年前后政权转型的进程","二战后德国分裂，柏林墙成为冷战对峙的象征。1989年柏林墙开放，1990年德国实现统一。边界通行条件改变在前，国家统一在后。东欧各国发生政治变化的方式和时间也各不相同。",'versions','开放通行与国家统一',['1989年','1990年'],['柏林墙记录','德国统一文件'],['通行变化','国家统一'],['柏林墙开放','德国实现统一'],2],
    ["history.two-turns","把东欧剧变与苏联解体列在两条时间线上","20世纪80年代末起，东欧多国的政治、经济制度发生根本变化。1991年底苏联解体，持续数十年的两极格局结束。东欧各国的转型和苏联的解体并非同一事件。",'versions','东欧与苏联的变化',['20世纪80年代末起','1991年底'],['东欧国家档案','苏联文件'],['多国转型','苏联解体'],['各自制度发生变化','两极格局结束'],2],
    ["history.gorbachev-reforms-and-soviet-dissolution-1991","用改革方向、共和国关系和文件解释苏联解体的过程","戈尔巴乔夫执政后，改革从经济领域延伸到政治领域，苏联原有政治体制发生重大变化。经济困难、民族矛盾和各共和国同联盟中央的矛盾交织，1991年底苏联解体。",'sovietFactors','过程']
  ],{schedule,causal,mapEpisodes,europeanOperations,versions,archive,worldSites,witnesses,endings,policyLife,berlinAir,berlinScale,yearGap,sovietFactors});

  const labor=()=>['把同一工厂前后两期同岗位的考勤记录放在一起。拖动实际工时，再选择法规或考勤材料。两个样本值仅用于练习，不还原墨西哥的历史统计。',[R('原班次',6,13,10,'小时'),R('后班次',6,13,8,'小时'),C('证据',['1917年宪法','工厂考勤'],1)],([a,b,k])=>{
    const delta=b-a;
    return [head('劳动权益 · 同厂练习记录',parchment)+repeat(2,j=>{
      const t=j?b:a,y=57+51*j;
      return words(39,y+16,j?'后期':'前期',61)+repeat(13,i=>rect(74+19*i,y,16,21,k?i<t?j?teal:clay:fog:fog,2));
    })+tag(180,147,k?a+' → '+b+' 小时':'设 '+a+' → '+b+' 小时，需查考勤',241,k?mint:paper)+track(1,b-6,7),
      '练习设定 '+a+' 与 '+b+' 小时。'+(k?'按同一考勤口径，后期'+(delta===0?'不变':(delta>0?'增加 ':'减少 ')+abs(delta)+' 小时')+'。个案只说明这家工厂。':'宪法涉及工时、工会和劳动保护，实际时长变化需补考勤。')];
  }];
  const africanYear=()=>['在三个资料年份之间移动。选择“单年”或“累计本图记录”，观察 1960 年的统计在两处如何使用。其他年份只列教材举例，空白不能解读为没有国家独立。',[R('观察年',1957,1962,1960,'年'),C('计算',['单年','累计本图记录'])],([t,k])=>{
    const sites=[1957,1960,1962],names=['加纳举例','当年 17 国','阿尔及利亚举例'],include=i=>k?sites[i]<=t:sites[i]===t,v=[1,17,1];
    return [head('非洲独立进程 · '+t+' 年',grass)+repeat(3,i=>{
      const x=[38,208,322][i];
      return tap(0,sites[i],fade(include(i)?1:.27,repeat(v[i],j=>dot(x+16*(j%6-(i===1?2.5:0)),i===1?62+19*Math.floor(j/6):88,7,i===1?clay:teal,paper))+
        words(x,131,sites[i],51)));
    })+tag(180,148,k?'只加图中记录':'仅查当年',176,mint)+track(0,t-1957,5,38,179,284),
      t+' 年。'+(k?'图中截至该年列有 '+sum(v.map((n,i)=>include(i)?n:0))+' 国的记录。':'本年记录为'+(names[sites.indexOf(t)]||'图中未列')+'。')+'不能据此推算整个非洲的累计总数。'];
  }];
  const canal=(q)=>['在水道示意图中移动船只，切换档案阶段。比较“可以航经此地”和“有权管理此地”两类证据。地图只提示连接的水域，曲线与进度不代表实际路线。',[R('船位',0,6,3,'段'),C('时期',q?['1977年','过渡期','1999年底']:['1952年','1953年','1956年'],1),C('核实',['通道位置','权利变化'])],([n,t,k])=>{
    const seas=q?['加勒比海','太平洋']:['地中海','红海'],changes=q?['巴美签订新条约，约定分阶段移交','过渡安排不能提前写作全部收回','巴拿马收回全部主权和管理权']:['埃及革命','埃及共和国成立','宣布苏伊士运河公司国有化'],
      p=[[178,51],[182,67],[182,84],[162,95],[162,111],[189,127],[189,149]];
    return [head((q?'巴拿马':'苏伊士')+'运河 · '+(q?['1977年','过渡期','1999年底']:['1952年','1953年','1956年'])[t],sky)+
      path('M0 45L128 65L236 57L360 67V148L223 128L156 137L0 115Z',grass)+
      repeat(6,i=>line(...p[i],...p[i+1],water,18))+tag(70,54,seas[0],117)+tag(291,139,seas[1],114)+
      (k?slip(221,70,116,48,true)+words(278,96,['记录一','记录二','记录三'][t],91)+seal(314,104,.57):'')+
      ship(...p[n],.81)+track(0,n,6),
      '船位 '+n+'，联系'+seas[0]+'和'+seas[1]+'。'+(k?changes[t]+'。':'第 '+(t+1)+' 期，单凭航道图无法判定管理权移交或国有化时间。')];
  }];
  const monetary=()=>['在货币关系图中逐段展开联系。先找成员货币与美元的比价安排，再找美元与黄金的联系。切换到“贸易影响”，判断能否直接从图中得出另一类结论。',[R('已查关系',1,2,1,'段'),C('观察',['成员货币','美元','黄金'],1),C('问题',['货币安排','贸易影响'])],([t,k,h])=>{
    const names=['成员货币','美元','黄金'],detail=['与美元维持相对固定的比价','位于这组货币关系中心','通过美元与其他成员货币间接联系'];
    return [head('1944年 · 布雷顿森林会议',parchment)+repeat(2,i=>line(65+i*115,78,180+i*115,78,t>i?teal:slate,4,t>i?'':'4 4'))+
      repeat(3,i=>{
        const x=65+115*i;
        return tap(1,i,fade(i<=t?1:.45,(i===2?repeat(3,j=>rect(x-25+16*j,74-j*5,19,23,gold,2,ochre)):dot(x,78,23,i?teal:slate,ivory,2)+
          words(x,84,i?'$':'币',34,paper,21))+focusTag(x,121,110,names[i],i===k)));
      })+words(181,155,h?'另查章程与谈判':'比价联系',251)+track(0,t-1,1,80,180,200),
      '已查 '+t+' 段。'+names[k]+'，'+(h?'贸易规则需查相关组织章程与谈判记录。':k>t?'此段联系尚未展开。':detail[k]+'。')];
  }];
  const organizationName=()=>['区分“历史名称”“按名册计成员”和“会议代表人数”。模拟后期有新增成员，每个成员派一至两人。人数只作练习，不代表任何年份的真实规模。',[R('假设新增',0,30,9,'个'),R('每成员代表',1,2,2,'人'),C('查看',['历史名称','名册','合影人数'],1)],([a,b,k])=>{
    const n=77+a;
    return [head('七十七国集团 · 名称沿用',parchment)+repeat(n,i=>{
      const x=23+i%18*18.4,y=48+Math.floor(i/18)*15;
      return dot(x,y,4.6,i<77?teal:clay)+(k===2&&b===2?dot(x+6,y+4,3,ocean):'');
    })+tag(181,145,['历史名称仍沿用',n+' 个成员',n*b+' 位代表'][k]+' · 每成员 '+b+' 人',278,mint)+track(0,a,30),
      '模拟增加 '+a+' 个成员，每个派 '+b+' 人。'+['名称源于 1964 年的 77 个发展中国家。','按练习名册查得 '+n+' 个成员。','代表 '+n*b+' 人，若不知每个成员的代表数就不能由合影倒推成员数。'][k]];
  }];
  const unionDepth=()=>['把煤钢合作、共同体机构和欧洲联盟三层资料叠加，比较时间、机构名称和合作阶段。圆形交叠仅表示研究内容扩展，面积不表示成员及领土。',[R('条约档案',1,3,2,'组'),C('待核',['煤钢共同体','欧洲共同体','欧洲联盟'],2)],([t,k])=>{
    const dates=[1951,1967,1993],labels=['煤钢签约','机构合并','联盟成立'];
    return [head('欧洲联合 · '+dates[t-1]+' 年',parchment)+repeat(3,i=>{
      const x=72+108*i;
      return tap(1,i,fade(i<t?1:.38,dot(x,89,53,[teal,blue,ocean][i],i===k?gold:paper,i===k?4:1)+words(x,85,dates[i],78,paper)+words(x,107,labels[i],87,paper)));
    })+track(0,t-1,2,72,177,216),
      dates[t-1]+' 年 · '+labels[t-1]+'。要查'+labels[k]+'，'+(k<t?'已在当前范围内，具体查 '+dates[k]+' 年材料。':'尚差 '+(dates[k]-dates[t-1])+' 年。')+'后来的欧盟名称不能用于所有早期阶段。'];
  }];
  const climateRecord=()=>['在假设城市资料中调整单日气温距平，或改变 30 年年平均距平的长期斜率。日值和年值是两组独立练习数据，不是实测资料。横向为年份，竖向比例按图层分别设置。',[R('某日距平',-10,10,-4,'℃'),R('每十年变化',-.5,.5,.2,'℃',.1),C('图层',['天气','长期气候'],1)],([d,m,k])=>{
    const v=i=>m*i/10+.16*sin(i*83),y=i=>101-32*v(i),x=i=>35+10*i;
    return [head('巴黎协定 · 2015年通过，2016年生效',sky)+frame(35,44,290,114,5,4)+line(35,101,325,101,slate,1,'5 4')+
      (k?repeat(29,i=>line(x(i),y(i),x(i+1),y(i+1),teal,2.7))+line(35,101,325,101-32*m*2.9,clay,2,'6 4')+
        tag(104,59,'日例 '+d+' ℃ · 另列',135):rect(150,Math.min(101,101-4*d),60,Math.max(.5,4*abs(d)),d>0?clay:blue,3)+tag(86,67,d+' ℃',88))+
      track(1,m+.5,1),
      '单日距平 '+d+' ℃，设每十年变化 '+fmt(m,1)+' ℃。'+(k?'橙线为设定趋势，年际会有波动。':'一天的冷热不能替代长期气候资料。')+'协定文件与各地观测记录分开核实。'];
  }];
  const educationGap=()=>['比较同地区、同年龄女性的城乡升学率。练习基期为城镇 80%、农村 60%，两期各组人数均按 100 人。拖动后期数值，判断两组提高时差距是否也会缩小。',[R('后期城镇',50,100,92,'%'),R('后期农村',40,100,78,'%'),C('观察',['升学率','城乡差距'],1)],([a,b,k])=>{
    const delta=abs(a-b),vals=[[80,60],[a,b]];
    return [head('1995年会议目标 · 假设两期',parchment)+repeat(2,i=>{
      const y=55+52*i,x=n=>88+n*2.18,[u,v]=vals[i];
      return words(45,y+14,i?'后期':'基期',68)+line(88,y+10,306,y+10,slate,2)+
        line(x(v),y+10,x(u),y+10,k?rose:teal,5)+dot(x(v),y+10,7,teal,paper)+dot(x(u),y+10,6,clay,paper)+
        words(181,y+33,k?'差 '+abs(u-v)+' 个百分点':'城镇 '+u+'% · 农村 '+v+'%',248);
    })+track(1,b-40,60),
      '后期城镇 '+a+'%，农村 '+b+'%。'+(k?'差 '+delta+' 个百分点，比基期'+(delta===20?'不变':(delta<20?'缩小 ':'扩大 ')+abs(delta-20)+' 个百分点')+'。':'变化分别为 '+(a-80)+' 与 '+(b-60)+' 个百分点。')+'会议目标要用分组证据检验。'];
  }];
  register([
    ["history.egyptian-wafd-1919-and-conditional-independence-1922","用华夫脱运动和英国声明解释埃及独立及保留事项","第一次世界大战后，扎格鲁尔等领导华夫脱运动，要求摆脱英国控制。1922年英国宣布承认埃及独立，但保留驻军等特权，埃及争取完整主权的斗争仍在继续。",'versions','独立的诉求与现实',['一战以后','1922年'],['华夫脱运动','英国声明'],['民族独立','保留事项'],['要求摆脱英国控制','承认独立但保留特权'],3],
    ["history.gandhi-1920-noncooperation-and-indian-mass-participation","用倡议、参与和暂停记录解释印度早期非暴力不合作运动","第一次世界大战后，甘地领导印度人民抵制英国商品、拒绝与殖民当局合作，争取民族自治。运动强调非暴力，1922年发生暴力事件后，甘地决定停止当时的运动。",'policyLife','印度非暴力不合作',['倡议','参与','1922年暂停'],['报刊主张','各地活动','停止决定'],['抵制英货与不合作','查具体地方材料','暴力事件后停止当轮'],2],
    ["history.r848.064","甘地的食盐进军与不服从运动","1930年，甘地带领追随者步行至海边制盐，公开抵制英国殖民政府的食盐专卖规定。食盐是日常必需品，这项行动把争取民族权利同普通人的生活联系起来。",'causal','1930年印度食盐进军','食盐为日常必需品','殖民政府专卖','步行至海边制盐','生活需要与争取民族权利联系起来。',1],
    ["history.read-the-scope-of-a-historical-rights-provision-without-assuming-universal-enforcement","读1917年墨西哥制度资料时注明对象并查是否落实","墨西哥1917年宪法规定劳动时间、组织工会和保护女工童工等内容。这些条款为维护劳动者权益提供了依据。考察工作时间是否缩短，可对照同一工厂前后的班次和考勤记录。",'labor','工时'],
    ["history.cardenas-agrarian-reform-and-oil-nationalization","把卡德纳斯的土地改革与石油国有化分背景、措施和影响比较","卡德纳斯执政期间推进土地改革，向农民分配土地。1938年又实行石油国有化，加强国家对石油资源的控制。各地农户是否分到土地，要查当地的分配名册。",'alignment','墨西哥两项改革','土地改革','石油国有化',['向农民分配土地','查当地分地名册'],['1938年国有化','国家加强控制'],'资源关系调整','一项实施档案不能证明另一项的落实'],
    ["history.r845.023","印度和巴基斯坦的分治","第二次世界大战后，印度独立运动高涨。1947年英国公布蒙巴顿方案，英属印度按宗教人口分布等因素分为印度和巴基斯坦两个自治领。分治伴随着大规模迁徙和冲突。",'testimonySet','1947年印巴分治',['蒙巴顿方案','自治领档案','迁徙材料'],['分治安排','两个自治领','人口迁徙'],'方案、分治落实与人口冲突后果需要分别考察',1],
    ["history.algerian-independence-and-decolonization-paths","用阿尔及利亚与其他非洲案例认识去殖民化路径差异","1954年，阿尔及利亚人民发动反对法国殖民统治的武装斗争。经过长期斗争和谈判，1962年双方签订《埃维昂协议》，同年阿尔及利亚正式独立。",'schedule','阿尔及利亚独立',['1954年','1962年','同年'],['斗争开始','协议','正式独立'],['反对法国殖民统治','埃维昂协议','正式独立需要独立记录'],2],
    ["history.africa-year-1960-independence-and-decolonization-sequences","用逐年独立记录理解“非洲年”及去殖民化进程","1960年有17个非洲国家取得独立，因而被称为“非洲年”。非洲各国摆脱殖民统治的时间并不相同，例如加纳1957年独立，阿尔及利亚1962年独立。",'africanYear','单年'],
    ["history.r847.122","埃及革命与苏伊士运河公司国有化","1952年，埃及自由军官组织发动革命，次年埃及共和国成立。1956年，纳赛尔宣布将苏伊士运河公司收归国有，体现埃及争取经济主权的努力。",'canal',0],
    ["history.r847.123","古巴革命和古巴导弹危机","1959年，卡斯特罗等领导的古巴革命取得胜利，古巴后来走上社会主义道路。1962年，美苏因苏联在古巴部署导弹发生严重对峙。革命胜利和导弹危机分别涉及国内政权变化与国际冲突。",'versions','古巴的两个节点',['1959年','1962年'],['国内政权资料','国际危机记录'],['革命胜利','导弹危机'],['国内政权发生变化','美苏发生严重对峙'],2],
    ["history.panama-canal-1977-treaties-and-1999-transfer","用条约及管理档案区分巴拿马运河签约、过渡和移交","1977年，巴拿马同美国签订新的运河条约，规定分阶段移交运河。经过过渡期，1999年底巴拿马收回运河的全部主权和管理权。",'canal',1],
    ["history.south-africa-rights-timeline","区分国家独立、废除种族隔离和普遍参与选举的进程","1991年，南非废除了支撑种族隔离制度的主要法律。1994年，南非举行首次各族平等参与的全国大选。废除歧视性法律和实现各族平等参选是不同的历史步骤。",'yearGap','取消隔离与平等参选',['1991','1994'],['主要法律废除','全国大选'],['废除歧视性法律','各族平等参选'],1],
    ["history.postwar-economic-influence","用货币与贸易安排辨认战后美国的经济影响","1944年布雷顿森林会议奠定战后以美元为中心的国际货币体系。美元与黄金挂钩，其他成员货币与美元维持相对固定的比价。判断一国对贸易规则的影响，还要另查机构章程和谈判记录。",'monetary','比价'],
    ["history.un-date","把联合国筹建和正式成立分阶段记年","第二次世界大战后期，盟国开始筹划新的国际组织。1945年6月各国代表在旧金山签署《联合国宪章》，10月24日宪章生效，联合国正式成立，维护国际和平与安全是其宗旨之一。",'schedule','联合国正式成立',['二战后期','1945年6月','10月24日'],['筹划','宪章签署','生效'],['规划国际组织','旧金山签署','宪章生效与组织成立'],2],
    ["history.western-european-coal-steel-eec-and-eu-stages","按条约的时间和合作范围理解战后欧洲联合","1951年法国、联邦德国等六国签约建立欧洲煤钢共同体，后来又组建欧洲经济共同体。1967年三个共同体的机构合并，欧洲共同体形成。1993年欧洲联盟成立，合作范围进一步扩大。",'unionDepth','档案'],
    ["history.group-name-headcount","区分七十七国集团的历史名称和后来成员数量","1964年，77个发展中国家在首届联合国贸易和发展会议期间发表联合宣言。此后成员增加，七十七国集团仍沿用原名。核实某一年的成员数，要查当年的正式名册。",'organizationName','成员'],
    ["history.wto-1995-and-multilateral-trade-rules","用马拉喀什协定定位世贸组织的建立与主要任务","1994年签署的《马拉喀什协定》为建立世界贸易组织奠定法律基础。1995年世贸组织正式运行，中国于2001年加入。成员按承诺实施贸易规则，各行业的开放时间可以不同。",'schedule','世界贸易组织',['1994年','1995年','2001年'],['签署协定','正式运行','中国加入'],['马拉喀什协定','组织开始运行','落实承诺需分行业核查'],2],
    ["history.declaration-members","用组织成立宣言与后续记录分别说明合作进程","2001年，中国、俄罗斯及中亚四国的元首在上海签署成立宣言，上海合作组织由此诞生。签署记录可以确认组织成立，具体合作项目是否完成还要核对项目成果和验收记录。",'archive','上海合作组织','2001年成立宣言','组织成立','项目验收','具体项目完成','各项目均已完成',0],
    ["history.bric-chronology","把金砖概念的提出与首次领导人会晤分开","2001年，经济学家提出金砖四国的概念，涉及巴西、俄罗斯、印度和中国。2009年，四国领导人首次正式会晤。经济研究中的称谓先出现，政府间的合作随后逐步展开。",'versions','金砖概念与会晤',['2001年','2009年'],['经济学家研究','领导人会晤文件'],['早期称谓','政府间合作'],['巴俄印中四国概念','四国领导人首次正式会晤'],1],
    ["history.g20-level-and-foundation","把二十国集团成立和领导人峰会启动分开记年","二十国集团于1999年成立，起初主要由成员的财政部长和中央银行行长召开会议。2008年，面对国际金融危机，二十国集团首次举行领导人峰会。",'yearGap','二十国集团的会议层次',['1999','2008'],['集团成立','领导人峰会'],['财长及央行行长会议','首次领导人峰会'],1],
    ["history.climate-cooperation-paris-agreement-and-observed-results","用气候协定和长期指标区分全球合作与地方天气","2015年通过的《巴黎协定》于2016年生效，各方共同应对全球气候变化。一个地方某天出现严寒或酷暑是天气现象，研究长期气候趋势需要多年连续、可比较的观测资料。",'climateRecord','指标'],
    ["history.distinguish-a-womens-conference-commitment-from-observed-changes-in-participation","用会议文件与参与记录分别检验妇女权利目标和实际变化","1995年，第四次世界妇女大会在北京举行，提高妇女受教育水平是会议关注的目标之一。考察教育机会怎样变化，可比较同一地区不同时期、同一年龄段女性的入学和升学情况。",'educationGap','机会']
  ],{versions,policyLife,causal,labor,alignment,testimonySet,schedule,africanYear,canal,yearGap,monetary,unionDepth,organizationName,archive,climateRecord,educationGap});

  return labs;
})();
