// Offline civics models. All numbers belong to classroom examples.
const civics876Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('civics876');
  const navy='#274d68',red='#ae3f39',violet='#78599a',pale='#ecf4f2',rose='#ffe6db',milk='#fff5d8';
  const bg=(c=pale)=>b(0,0,360,200,c,0);
  const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const tag=(x,y,s,w=90,c=ink,n=14)=>t(x,y,safe(s),c,Math.min(n,w/Math.max(1,Array.from(String(s)).reduce((z,h)=>z+(/[^\x00-\x7f]/.test(h)?1:/[Wm@]/.test(h)?.94:.64),0))));
  const pill=(x,y,s,w=76,c=navy,z=paper)=>b(x-w/2,y-14,w,28,c,7)+tag(x,y+5,s,w-7,z,15);
  const tab=(i,a,x,y,k,option,w=79)=>tap(i,k,pill(x,y,option,w,k===a?navy:paper,k===a?paper:ink));
  const tabs=(i,a,options,y=21)=>{const w=350/options.length;return r(options.length,k=>tab(i,a,5+w*(k+.5),y,k,options[k],w-5))};
  const bar=(i,k,min,max,y=174,x=29,w=302)=>{
    const dx=w/(max-min);
    return l(x,y,x+w,y,'#bdd0d4',5)+l(x,y,x+dx*(k-min),y,teal,5)+grip(x+dx*(k-min),y,i,dx);
  };
  const total=a=>a.reduce((x,y)=>x+y,0),rnd=(n,k=2)=>Number(n.toFixed(k));
  const letter=i=>'甲乙丙丁戊己庚辛壬癸'[i]||String(i+1);
  const led=(x,y,on,size=16)=>at(x,y,d(0,0,17,on?gold:'#9caeb5',ink,2)+r(8,i=>on?at(0,0,l(0,22,0,28,ochre,2.4),1,i*45):'')+
    l(-8,19,8,19,navy,4)+l(-6,24,6,24,navy,3)+d(-6,-6,4,paper),size/16);
  const sw=(i,q,x,y,name,w=83)=>tap(i,1-q,b(x-w/2,y-19,w,38,q?jade:paper,9,q?jade:'#8bafac',1.6)+
    d(x-w/2+14,y,7,q?gold:sky,q?ochre:teal)+tag(x+9,y+5,name,w-30,q?paper:ink,14));
  const band=(x,y,z,w,name,c=jade)=>b(x,y,w,20,sky,4)+b(x,y,z*w,20,c,4)+tag(x+w/2,y+15,name,w-5,z>.68?paper:ink,13);
  const wire=(x,y,a,h,on)=>p('M'+x+' '+y+'H'+((x+a)/2)+'V'+h+'H'+a,'none',on?jade:'#9eb2b1',on?4:2);
  const arrow=(x,y,a,j=0,c=navy)=>at(x,y,l(0,0,a-5,0,c,2.7)+p('M'+a+' 0l-10-6v12Z',c),1,j);
  const names=(s)=>s.split('/');
  const ids=[
    "civics.modernization-claim-needs-more-than-an-output-count",
    "civics.modernization-survey",
    "civics.mutual-support-example",
    "civics.name-the-learning-gain-in-a-group-activity-without-using-the-ranking-as-proof",
    "civics.national-security-domains-and-law",
    "civics.needs-and-provision",
    "civics.needs-and-specific-help",
    "civics.new-year-good-wishes",
    "civics.occupational-worth",
    "civics.old-word-new-goal",
    "civics.one-country-two-systems-scope",
    "civics.output-level-and-rank",
    "civics.overall-task-and-layout",
    "civics.oversight-prevention",
    "civics.ownership-and-distribution",
    "civics.pair-a-travel-milestone-with-its-everyday-use",
    "civics.people-first-needs",
    "civics.pep-eight-upper-civic-values",
    "civics.pep-eight-upper-conduct",
    "civics.pep-eight-upper-consultation-meeting",
    "civics.pep-eight-upper-conviction",
    "civics.pep-eight-upper-creativity",
    "civics.pep-eight-upper-fairness-impact",
    "civics.pep-eight-upper-governance",
    "civics.pep-eight-upper-identity",
    "civics.pep-eight-upper-interaction",
    "civics.pep-eight-upper-interests",
    "civics.pep-eight-upper-online-service",
    "civics.pep-eight-upper-participation",
    "civics.pep-eight-upper-people",
    "civics.pep-eight-upper-routes",
    "civics.pep-eight-upper-settings",
    "civics.pep-eight-upper-sovereignty",
    "civics.pep-one-lower-each-generation",
    "civics.pep54-9b-distribution-participation",
    "civics.personal-strength-social-need",
    "civics.plan-a-heritage-route-around-observable-evidence",
    "civics.policy-and-accomplishment",
    "civics.political-system-rank",
    "civics.presidency-selection",
    "civics.problem-and-system",
    "civics.process-outcome-distinct",
    "civics.protect-child-situation",
    "civics.read-a-legislation-progress-list-by-the-action-word",
    "civics.read-a-water-area-signage-map-by-its-provided-labels",
    "civics.recognize-accessible-information-in-a-public-service",
    "civics.recognize-equal-respect-across-occupations",
    "civics.recognize-everyday-respect-without-ranking-people",
    "civics.recognize-new-courteous-speaking-as-learned-ability-from-an-observed-change",
    "civics.recognize-one-country-with-many-ethnic-groups",
    "civics.recognize-the-work-behind-a-lesson",
    "civics.record-a-proposal-and-a-class-agreement-as-different-steps",
    "civics.road-and-aim",
    "civics.role-metaphors",
    "civics.role-model-action",
    "civics.role-model-transfer",
    "civics.route-a-class-request-using-a-duty-chart",
    "civics.rule-board-game",
    "civics.rule-of-law-reading",
    "civics.rules-and-resolution",
    "civics.rules-in-context",
    "civics.safety-source",
    "civics.separate-a-country-name-from-its-system",
    "civics.separate-a-facility-observation-from-a-use-suggestion",
    "civics.separate-a-local-celebration-record-from-a-formal-recognition-record",
    "civics.separate-a-persons-right-from-their-role-in-a-shared-action",
    "civics.separate-ad-placement-from-promoted-item",
    "civics.separate-participant-counts-from-cooperation-document-counts",
    "civics.separate-the-focus-of-praise-and-correction",
    "civics.shared-human-welfare",
    "civics.spirit-core-pair",
    "civics.spirit-genealogy",
    "civics.spring-festival-shared",
    "civics.stage-and-change",
    "civics.supervision-levels",
    "civics.tea-customs-and-contact",
    "civics.teacher-day-date",
    "civics.teacher-guidance-vs-search",
    "civics.technology-for-people",
    "civics.test-a-stated-purpose-with-a-matching-outcome-indicator",
    "civics.trace-false-ad-effects-across-people",
    "civics.trace-trade-and-exchange-along-a-route",
    "civics.travel-note",
    "civics.turn-a-learning-setback-into-a-next-step",
    "civics.uneven-development-readable-indicators",
    "civics.use-an-ordinary-schedule-to-check-whether-a-planned-habit-was-recorded",
    "civics.virtue-based-judgment",
    "civics.volunteer-action-reflection",
    "civics.water-all-neighbors",
    "civics.whole-and-members",
    "civics.wish-or-achievement"
  ];
  const make=(n,key,title,guide,controls,view,verify='核对记录')=>{
    const id=ids[n-95];
    if(!id||labs[id])throw Error('Invalid civics assignment '+n);
    lab(id,title,'civics-876-'+key+'-'+n,guide,controls,verify,view);
  };
  const pick=(i,a,opts,y=25)=>tabs(i,a,opts,y);
  const two=(a,b)=>[a,b];
  const toggle=(k,s,a=0)=>C(k,names(s),a);
  const meet=(x,y,c=jade,z=1)=>person(x,y,c,z);
  const house=(x,y,c=ochre,z=1)=>at(x,y,b(-26,-31,52,31,ivory,2,navy)+p('M-32-31L-6-52H8L32-31Z',c,ink,1)+b(-6,-18,12,18,navy,1)+r(2,i=>b(-22+34*i,-24,10,13,sky,1,navy)),z);
  const books=(n,x,y,w=11)=>r(n,i=>at(x+w*i,y,b(0,-34+i%3*3,w-1,34-i%3*3,[ochre,jade,blue,violet][i%4],1)+l(2,-12,w-3,-12,ivory,2)));
  const book=(x,y,z=1,c=teal)=>at(x,y,b(-31,-24,62,47,c,4,navy,1)+p('M-27-20Q-11-25 0-17Q14-25 27-20V16Q12 12 0 20Q-12 12-27 16Z',ivory)+l(0,-17,0,20,ink,1.5)+r(3,i=>l(-22,-9+i*7,-5,-7+i*7,c,1.5)+l(6,-7+i*7,22,-9+i*7,c,1.5)),z);
  const road=(x,y,w)=>b(x,y,w,25,'#587180',4)+l(x+3,y+13,x+w-3,y+13,ivory,1.3,'8 5');
  const coach=(x,y,z=1,c=gold)=>at(x,y,b(-34,-37,68,33,c,6,navy)+r(4,i=>b(-29+i*15,-32,12,14,sky,2,ink))+r(2,i=>d(-21+42*i,-4,7,ink)+d(-21+42*i,-4,3,ivory)),z);
  const train=(x,y,z=1)=>at(x,y,p('M-48-27H18Q36-27 48-8V-2H-48Z',paper,navy,1.5)+p('M18-24H23L39-14H21Z',navy)+r(4,i=>b(-43+15*i,-23,12,10,blue,3))+l(-47,-8,42,-8,coral,3)+r(3,i=>d(-32+i*29,0,3,ink)),z);
  const speech=(x,y,w,text,col=paper,tint=ink)=>at(x,y,b(-w/2,-17,w,34,col,12,tint)+p('M-16 15L-20 28L-4 16',col,tint,1)+tag(0,5,text,w-14,tint,15));
  const memo=(x,y,w,h,c=ivory)=>at(x,y,b(0,0,w,h,c,6,navy)+r(2,i=>b(w*.3+i*.4*w-4,-4,8,12,navy,2)));
  const stamp=(x,y,s,h=0)=>at(x,y,b(-29,-15,58,30,ivory,3,red,2)+tag(0,6,s,50,red,16),1,h);
  const flag=(x,y,col=orange,z=1)=>at(x,y,l(0,-43,0,0,navy,2.5)+p('M1-42L32-32L1-23Z',col),z);
  const lamp=(x,y,on)=>at(x,y,d(0,0,10,on?gold:'#b7c7cc',ink,1.6)+d(-3,-3,3,ivory));
  const face=(x,y,k,c=gold)=>at(x,y,d(0,0,21,c,ink,1)+d(-7,-5,2.1,ink)+d(7,-5,2.1,ink)+p('M-10 6Q0 '+[19,6,-5][k]+' 10 6','none',ink,2));
  const pin=(x,y,n,c=navy)=>at(x,y,d(0,0,15,c,paper,1.5)+tag(0,5,n,27,paper,14));
  const stand=(x,y,s,w=100,c=jade)=>at(x,y,l(0,0,0,37,navy,4)+pill(0,0,s,w,c));
  const grass=(x,y,w,h=68)=>b(x,y,w,h,'#c0dfbc',5)+r(Math.floor(w/22),i=>at(x+9+i*22,y+14+17*(i%3),p('M-4-4L0 1L3-7','none',jade,1.2)));
  const rail=(x,y,w)=>r(Math.ceil(w/13),i=>b(x+13*i,y-3,5,17,ochre,1))+l(x,y,x+w,y,navy,2)+l(x,y+10,x+w,y+10,navy,2);
  const sign=(x,y,col,on)=>d(x,y,12,on?col:paper,navy,1.5);
  const arc=(x,y,value,cap,color,name,unit)=>{
    const f=(v,n)=>(v/100*1.5+.75)*Math.PI+n;
    const a=v=>42*Math.cos(f(v,0)),q=v=>42*Math.sin(f(v,0));
    return at(x,y,r(21,i=>d(a(i*5),q(i*5),4,i<=value/cap*20?color:'#cfdfde'))+
      l(0,0,a(value/cap*100)*.84,q(value/cap*100)*.84,ink,3)+d(0,0,7,color,ink,1.5)+
      tag(0,29,value+unit,78)+tag(0,61,name,108,navy,15));
  };
  make(95,'service-map','增设站点，谁得到了服务','三处街区共有十二户。每台设备能服务本街区四户。点甲、乙、丙区，依次试试只在甲区、在前两区或在三区轮流布点。拖动图上的滑杆增加设备，再用下方控件改变单台用电量。这里只比较题设指标。',[
    R('设备数',1,5,3,'台'),toggle('布点','都放甲区/甲乙轮流/三区轮流'),R('每台用电',1,4,2,'格')
  ],([n,z,w],show)=>{
    const sets=[0,0,0];for(let i=0;i<n;i++)sets[i%(z+1)]++;
    const covered=4*sets.filter(x=>x>0).length;
    return [bg()+r(3,i=>tap(1,i,at(7,9+i*47,b(0,0,198,44,sets[i]?mint:paper,5)+
      tag(24,27,letter(i)+'区',44)+r(4,j=>house(60+28*j,33,sets[i]?jade:ochre,.4))+tag(176,27,sets[i]+'台',40))))+
      arc(281,65,covered,12,jade,'获得服务',' 户')+bar(0,n,1,5,175,25,146)+tag(269,180,'耗电 '+n*w+' 格',140),
      '共 '+n+' 台，覆盖 '+covered+' 户，用电 '+(n*w)+' 格。重复覆盖的住户只记一次。',
      '看居民受益要查服务范围，评价资源消耗要查用电等资料。'+(covered<n*4?'本例存在重复布点。':'改变单台用电量再比较覆盖数。')];
  });
  make(96,'hours','把愿望写进营业牌之前','今天的阅读室开到 16 时。读一读来访者的体验和愿望。拖动到访时刻，再把期望的延时加到计划中。',[
    R('到访',12,20,17,'时'),R('希望延后',1,4,2,'小时'),toggle('显示','现行时段/另画期望')
  ],([v,h,k],show)=>{
    const x=t=>41+34*(t-12),open=v<16,future=v<16+h;
    return [bg()+b(10,8,340,76,milk,5)+meet(47,78,blue,1.1)+speech(197,38,241,k?'希望能开到 '+(16+h)+' 时':'现在下午四点关门')+
      r(9,i=>tap(0,i+12,tag(x(i+12),109,i+12,31)))+b(41,123,136,22,jade,1)+
      (k?b(177,123,h*34,22,gold,1):'')+l(x(v),111,x(v),153,red,3)+bar(0,v,12,20,177,41,272),
      v+' 时到访，现行时段'+(open?'还开放。':'已经关门。')+(k?'黄色是盼望增加的时段。':''),
      (future&&!open?'如果建议获采纳，这次能赶上。':'这次是否赶上不因建议改变。')+'希望延时是一位读者的愿望，还不能写成已实行或大家都赞成。'];
  });
  const dual=(n,key,title,ask,subjects,items,reason)=>{
    make(n,key,title,ask+' 切换上方的情境，把两张遮纸分别拉到左右边缘。只读一边时，哪一层意思会漏掉？',[
      C('材料',subjects),R('左页打开',0,100,100,'%',5),R('右页打开',0,100,15,'%',5)
    ],([k,a,h],show)=>{
      const row=items[k],both=a>=90&&h>=90;
      return [bg()+pick(0,k,subjects)+b(7,49,346,139,navy,8)+r(2,i=>{
        const v=i?h:a,c=i?blue:jade,x=17+i*166,width=160*(1-v/100),side=i?342-width:17+width;
        return b(x,61,160,115,ivory,5)+tag(x+80,87,v>=90?row[i*2]:'',134,c,16)+l(x+12,101,x+148,101,ochre,1.2)+
          (v>=90?tag(x+80,141,row[2*i+1],147,ink,15):tag(x+80,141,'…',62,ink,21))+
          b(i?342-width:x,61,width,115,c,5)+grip(side,i?82:148,i+1,i?1.6:-1.6);
      }),subjects[k]+'，'+(both?'两页都打开了。':'还有一面没读全。'),
        '从“'+row[0]+'”看'+row[1]+'，从“'+row[2]+'”看'+row[3]+'。'+reason[k]];
    },'合读两页');
  };
  dual(97,'two-sides','只看权利或只看义务，漏了什么','给同一情境保留两方面的事实。',['劳动者','学生'],[
    ['享有','获得报酬','承担','完成劳动任务'],['享有','接受教育','承担','完成学习任务']
  ],['不能用一方的记录消除另一方。','既要看到受教育的权利，也要看学习任务。']);
  const scene=(n,key,title,ask,names,episodes,outcomes)=>{
    make(n,key,title,ask+' 先选一段经历，点三个场景中的一个。试着调换中间环节，看最后的结论能不能从过程得到。',[
      C('经历',names),R('观察进度',1,3,2,'步'),toggle('中间环节','保留本段/换成另一段')
    ],([k,v,z],show)=>{
      const row=episodes[k],middle=episodes[k^z][1],bad=v>1&&z;
      return [bg()+pick(0,k,names)+r(3,i=>tap(1,i+1,at(62+118*i,98,b(-54,-45,108,104,i<v?i===1&&bad?rose:paper:'#d4e6e5',6,i===v-1?ochre:teal,1.6)+
        pin(-33,-26,i+1,i<v?jade:navy)+(i<v?i===0?book(6,-11,.59):i===1?meet(6,9,z?red:jade,.92):lamp(8,-9,!bad):'')+
        tag(0,39,i>=v?'…':i===1?middle:i===2&&bad?'重新判断':row[i],99))))+
        bar(1,v,1,3,180,62,236),
        '已看到第 '+v+' 步。'+(v>1?'中间记录是“'+middle+'”。':'还没看到具体做法。'),
        (bad?'中间一条换到了另一次经历。':'这段经历要查“'+row[1]+'”。')+outcomes[k]];
    },'追溯经过');
  };
  scene(98,'learn-together','一次参加有什么收获','对照两项小组活动，找出用来说明“学到了什么”的具体行动。',['采访','接力'],[
    ['提前列问题','听对方回答','练习倾听'],['商量顺序','核对交接','练习配合']
  ],['采访中认真听回答可以支持倾听方面的收获。','共同核对交接体现配合。']);
  make(99,'resources','水量和植被是否都保住了','拖动两支调节杆，分别改变本例用水量和保留的草地面积。点要核对的保护对象，看看哪个动作同它直接相关。',[
    R('用水',0,8,6,'格'),R('保留草地',0,8,5,'格'),toggle('对象','水资源/自然环境')
  ],([n,h,k],show)=>{
    return [bg()+tap(2,0,b(9,8,161,137,sky,7,k?paper:navy,2)+b(31,21,114,110,paper,4,navy)+
      b(37,29+n*12,102,96-12*n,blue,0)+r(9,i=>l(36,29+i*12,52,29+i*12,navy,1.4))+pill(91,72,'余水 '+(8-n)+' 格',98))+
      tap(2,1,b(189,8,162,137,milk,7,k?navy:paper,2)+r(8,i=>at(198+i%4*36,20+56*Math.floor(i/4),b(0,0,34,53,i<h?mint:'#c79570',4)+
        (i<h?tree(18,46,.78):''))))+bar(0,n,0,8,177,27,125)+bar(1,h,0,8,177,210,124),
      '用水 '+n+' 格。保留草地 '+h+' 格。两处可分别变化。',
      k?'保留植被直接对应图中的生态保护。水量记录还不能说明植被状态。':'节约用水直接联系水资源保护。还要分清具体保护对象和行动。'];
  });
  make(100,'access-gap','有了书屋，为什么还有借书困难','看三个村庄的两种借阅需要。分别改变有书屋和开通数字借阅的村数，点一处村庄查看它的条件。这里假定数字借阅依托书屋。',[
    R('已有书屋',1,3,3,'村'),R('能开通数字借阅',0,3,1,'村'),toggle('需要','就近借阅/数字借阅',1),R('查看村庄',1,3,2,'号')
  ],([a,h,k,n],show)=>{
    const ready=k?Math.min(a,h):a;
    return [bg()+r(3,i=>tap(3,i+1,at(60+120*i,0,b(-55,8,110,140,i===n-1?milk:paper,7,n===i+1?ochre:sky,1.8)+
      tag(0,32,letter(i)+'村',68)+house(0,87,i<a?jade:'#b1bdc9',.84)+
      (i<a?book(-19,105,.55):'')+(i<a&&i<h?b(4,91,32,24,blue,3)+b(7,94,26,15,sky,2):'')+
      tag(0,137,i<ready?'能满足':'待补充',99,i<ready?jade:red))))+
      bar(0,a,1,3,179,19,133)+bar(1,h,0,3,179,202,133),
      '现在 '+ready+' 个村能满足这项需要。'+letter(n-1)+'村'+(n<=ready?'能满足。':'还缺条件。'),
      '有书屋可以解决就近借阅问题。需求转到数字借阅后，还要检查每村是否开通。总数看不出所有村的实际差别。'];
  });
  make(101,'village','同一份预算，两种村庄需求','甲村的孩子缺书，乙村缺到镇上的交通。把两份项目分别放进村庄。是否都对上了困难？移动到新位置再观察。',[
    toggle('书屋','甲村/乙村'),toggle('班车','甲村/乙村'),R('回访进度',0,100,64,'%',2)
  ],([a,h,v],show)=>{
    return [bg(sky)+r(2,i=>at(91+i*178,0,b(-83,10,166,139,paper,6)+tag(0,35,i?'乙村 · 出行':'甲村 · 借书',143)+house(-34,93,i?blue:ochre,.9)+
       tap(0,1-i===a?i:1-i,a===i?book(40,77,.83):b(8,54,63,45,'none',6,teal,2))+road(-73,114,146)+
       (h===i?tap(1,1-i,coach(-47+.94*v,126,.74)):'')))+bar(2,v,0,100,180),
       '书屋在'+letter(a)+'村，班车在'+letter(h)+'村。'+(a===h?'项目集中在一处。':'两村各有一项。'),
       !a&&h?'项目对应题中的困难。是否实际改善，还要查借阅和通行记录。':'回到两个村的不同需要，不能只数项目数。'];
  });
  const festivalFish=(x,y,z=1)=>at(x,y,p('M-23 0Q-8-22 15-4L27-13V13L15 4Q-8 22-23 0Z',orange,red,1.6)+d(-12,-2,2.5,ink)+p('M-6-10Q2 0-6 10','none',ivory,2),z);
  const lantern=(x,y,z=1)=>at(x,y,l(0,-28,0,-17,ochre,3)+d(0,0,19,red,ochre,2)+r(2,i=>p('M0-18Q'+(i?18:-18)+' 0 0 18','none',gold,1.5))+r(3,i=>l(-4+4*i,19,-4+4*i,34,gold,2)),z);
  make(102,'new-year','饭桌和拜年，两句心愿','点人物或饭桌切换场景。左右拖动祝福纸条，试着把它放在合适的场景下。看看不同做法寄托的愿望。',[
    toggle('场景','年夜饭/向长辈拜年'),R('选纸条',1,2,2,'号')
  ],([k,v],show)=>{
    return [bg(milk)+r(2,i=>at(91+i*178,17,tap(0,i,b(-81,0,162,107,i===k?ivory:'#f7e6c4',7,i===k?red:ochre,2)+
      (i?meet(-28,94,jade,1.28)+meet(24,94,coral,1.75)+lantern(-48,28,.66):d(0,58,44,ochre)+d(0,58,34,paper,ink,1)+festivalFish(0,58,1.24)))))+
      r(2,i=>tap(1,i+1,pill(91+i*178,145,i?'平安健康':'年年有余',139,i+1===v?red:navy)))+bar(1,v,1,2,181,91,178),
      (k?'向长辈问好。':'年夜饭上有一道鱼。')+'选了第 '+v+' 句。',
      (k===v-1?'和本例的介绍相符。':'留意图中正在做什么。')+(k?'拜年送上平安健康的祝福。':'“鱼”和“余”读音相同，寄托年年有余的愿望。')+'各地各家习俗可以不同。'];
  });
  const chain=(n,key,title,prompt,labels,items,why)=>{
    make(n,key,title,prompt+' 拖动两条轨道中间的转接点，把同一件事的前后记录接起来。选好后点人物，看两条路径分别通向哪里。',[
      C('追踪',labels),R('转接位置',0,2,1,'档'),toggle('出口顺序','原位/互换')
    ],([k,h,z],show)=>{
      const y=i=>59+93*i,xm=178,end=i=>h===2?1-i:i,ok=h!==1&&end(k)===(k^z);
      return [bg()+r(2,i=>l(128,y(i),231,y(end(i)),h===1?'#b7cace':k===i?jade:'#93b6aa',k===i?6:2,h===1?'7 6':''))+
        r(2,i=>tap(0,i,at(66,y(i),b(-59,-40,118,80,k===i?mint:paper,6,navy)+meet(-32,7,i?blue:jade,.85)+
          tag(16,-8,labels[i],74,navy,14)+tag(0,28,items[i][0],108)))+
          tap(2,1-z,at(294,y(i),b(-59,-40,118,80,h!==1&&end(k)===i?milk:paper,7,ochre)+tag(0,-7,items[i^z][1],106)+tag(0,19,items[i^z][2],106))))+
        l(xm,42,xm,162,navy,1.9,'4 3')+grip(xm,42+h*60,1,60,true)+tag(xm,190,['直连','断开','交叉'][h],83),
        '从“'+items[k][0]+'”出发，'+(h===1?'转接点还没合上。':'接到“'+items[end(k)^z][1]+'”。'),
        (ok?'两端属于同一条记录。':'回到材料，核对终点的对象。')+why[k]];
    },'沿线检查');
  };
  chain(103,'profession','从岗位跟到受益人','跟踪一份劳动成果，观察它怎样回应生活需要。',['农民','教师'],[
    ['耕种','粮食','日常饮食'],['组织学习','学到本领','学生成长']
  ],['从田间劳动联系到人们的日常饮食。','从具体教学联系到学生学到的本领。']);
  dual(104,'word-history','同一个词，放回两个时期','把“小康”放回材料中的时代和语境。',['古代诗句','现代发展目标'],[
    ['用词出处','诗中的愿望','所盼的生活','安定生活'],['用词语境','发展目标','生活变化','改善生活']
  ],['古代愿望不能直接当作现代发展指标。','查现代语境下的目标还需相应的材料。']);
  const classify=(n,key,title,ask,targets,evidence,options,map,explain)=>{
    make(n,key,title,ask+' 点材料夹选一份资料，拖动中间的指针转向要查的栏目。展开依据，检查这一栏能否回答原来的问题。',[
      C('待查资料',options),R('指向栏目',1,2,1,'栏'),toggle('查看','只看栏目/展开依据')
    ],([v,h,z],show)=>{
      const y=i=>61+i*86,angle=h===1?-30:30,dest=map[v];
      return [bg()+r(2,i=>tap(0,i,memo(10,y(i)-31,118,62,i===v?milk:paper)+tag(69,y(i)+6,options[i],107,ink,15)))+
        r(2,i=>tap(1,i+1,at(283,y(i),b(-69,-36,138,72,i===h-1?mint:paper,7,navy)+tag(0,-6,targets[i],130,navy,15)+tag(0,19,z?evidence[i]:'···',126))))+
        at(153,104,l(-25,0,0,0,navy,3)+at(0,0,arrow(0,0,64,0,jade),1,angle))+
        l(153,61,153,147,navy,2)+grip(153,y(h-1),1,86,true),
        '资料“'+options[v]+'”，现在指向“'+targets[h-1]+'”。'+(z?'本栏可查“'+evidence[h-1]+'”。':''),
        (dest===h-1?'栏目相符。':'需要转到“'+targets[dest]+'”。')+explain[v]];
    },'回到材料');
  };
  classify(105,'basic-law','材料里写的是哪类事务','按教材引用的基本法材料区分说明对象。',['中央人民政府','香港特别行政区'],['有关外交事务','依法自治事务'],['依法自治事务','有关外交事务'],[1,0],
    ['只在基本法规定的范围内理解。','要把对象、事务和条文放在一起。']);
  make(106,'production','境内生产和对外贸易重合多少','在示意图上点一批商品，拖动它从生产地到使用地。对照境内生产和跨境交易的两道计数线。甲、乙、丙对应下方的三种货物，边界线两侧只是位置示意。',[
    toggle('货物','本地生产本地用/本地生产向外卖/从外地进口'),R('路线进度',0,100,65,'%',5)
  ],([v,h],show)=>{
    const start=v===2?302:46,stop=v===0?153:v===1?302:66,x=start+(stop-start)*h/100,trade=v===1?x>206:v===2&&x<206;
    return [bg()+b(10,12,196,142,mint,6)+b(206,12,144,142,sky,6)+l(206,12,206,155,navy,2,'4 3')+
      tag(77,37,'境内',105)+tag(279,37,'境外',105)+
      r(3,i=>tap(0,i,at(52+123*i,67,b(-27,-16,54,31,v===i?gold:paper,3,ink)+tag(0,5,letter(i),43))))+
      l(start,119,stop,119,teal,4,'5 5')+drag(1,coach(x,123,.77), (stop-start)/100)+bar(1,h,0,100,181),
      (v===2?'境外生产。':'境内生产。')+(trade?'已经跨过边界。':'本段还没有跨境。'),
      '统计范围和时期都要交代。'+['本批可说明境内生产，不涉及进出口。','本批既有境内生产记录，也可有出口记录。','进口记录不能直接当作境内生产。'][v]+'这里没有计算生产总值。'];
  });
  dual(107,'direction','两个提问的关键词','辨认材料在说奋斗目标还是建设领域。',['总任务','总体布局'],[
    ['提问','要实现什么','阅读重点','奋斗目标'],['提问','一起推进什么','阅读重点','建设领域']
  ],['先读总任务中的目标。','并列的领域说明布局。']);
  make(108,'corridor','清理一次后还会再堵吗','按日期回放走廊里的箱子。第一天移走旧箱子，之后每天送来一个。改动存放区容量，观察新箱会不会回到通道。这里只用方格比较两种做法。',[
    R('回放天数',0,5,3,'天'),R('存放区容量',0,4,1,'箱'),toggle('第一天','移走旧箱/只作提醒')
  ],([v,h,k],show)=>{
    const inbound=Math.max(0,v-1),old=v&&!k?0:2,obstruct=old+Math.max(0,inbound-h);
    const box=(x,y,c)=>b(x-16,y-16,32,32,c,2,navy)+l(x,y-15,x,y+15,milk,4);
    return [bg()+b(10,10,340,70,sky,6)+tag(62,50,'存放区',85)+r(4,i=>tap(1,i+1,b(124+55*i,23,43,43,i<h?mint:paper,3,teal)+
      (i<h&&i<inbound?box(145+55*i,44,ochre):'')))+
      b(10,93,340,62,ivory,6)+arrow(27,124,299,0,jade)+r(obstruct,i=>box(64+46*i,125,i<old?red:ochre))+
      bar(0,v,0,5,180),
      '通道中还剩 '+obstruct+' 箱，存放区已用 '+Math.min(h,inbound)+' 格。',
      '清理针对已出现的问题，安排固定位置有助于预防再次堆放。'+(inbound>h?'本例存放区已不够用。':'还要跟踪后续记录。')];
  });
  classify(109,'ownership','企业的两种说明','同一份企业简介里，查清问题在问什么。',['所有制','分配依据'],['产权记录','取得收益的依据'],['归谁所有','怎样取得收入'],[0,1],
    ['核对产权的记录。','查分配依据不能只报企业名称。']);
  make(110,'train-and-fix','车开到哪里，屏幕上又显示哪里','拖动列车沿铁路行驶，打开或关闭定位显示。让显示落后一站，比较运输和定位各自改变了什么。图中为模拟记录。',[
    R('列车位置',0,5,3,'站'),toggle('定位显示','当前站/晚一站/未连接')
  ],([v,h],show)=>{
    const x=i=>39+56*i,past=h===1?Math.max(0,v-1):v;
    return [bg(sky)+tap(1,(h+1)%3,b(13,8,334,70,navy,8)+l(39,46,319,46,paper,2)+
      r(6,i=>d(x(i),46,4,ivory)+tag(x(i),68,i,39,paper))+(h===2?tag(185,31,'暂无定位',157,paper):pin(x(past),33,past,red)))+
      rail(32,138,296)+r(6,i=>tap(0,i,b(x(i)-21,85,42,62,'transparent',1)+tag(x(i),115,i,33)))+
      drag(0,train(x(v),134,.76),56)+bar(0,v,0,5,181,39,280),
      '列车到了 '+v+' 号站。'+(h===2?'屏幕没有位置。':'定位屏显示 '+past+' 号站。'),
      '动车组承担运送，卫星导航帮助定位。'+(h?'显示没更新，也可能已经到站。':'两类信息要分开说明。')];
  });
  const gate=(x,y,h,w,c)=>at(x,y,b(0,-h,w,h,c,4,navy)+l(0,0,w,0,ink,3));
  make(111,'ramp','服务有没有解决眼前的困难','推车经过入口，看看能否连到平台。改用大字提示牌，观察不便之处有没有改变。斜线只表示路线相接。',[
    R('路径衔接高度',0,5,2,'格'),R('小车进度',0,100,80,'%',2),toggle('字牌','小字/大字'),toggle('使用者','推车人/需要大字的读者')
  ],([v,h,z,k],show)=>{
    const t=v===4?h:Math.min(h,66),x=37+2.7*t,y=150-12*v*Math.min(1,t/66),a=t>=66&&v===4?0:-Math.atan(v/15)*180/Math.PI;
    return [bg(sky)+gate(216,150,48,134,ivory)+p('M37 150L216 '+(150-v*12)+'V150Z','#99b8cb')+l(37,150,216,150-v*12,jade,3)+
      tap(2,1-z,b(214,13,135,47,ivory,4,navy)+tag(281,44,'阅读室',125,ink,z?24:13))+
      drag(1,at(x,y-3,b(-19,-25,39,18,navy,4)+r(2,i=>d(-12+i*24,-3,6,ochre,ink)),1,a),2.7)+
      grip(216,150-v*12,0,-12,true)+bar(1,h,0,100,181,37,270),
      '衔接处'+(v===4?'齐平。':'有 '+Math.abs(4-v)+' 格高差。')+'字牌为'+(z?'大字。':'小字。'),
      k?'读字有困难时要看字号和实际阅读反馈。改变路线连接不能放大文字。':'推车要看入口是否连通。图中只是按高度比较。'];
  });
  scene(112,'responsible','从完成的事说到价值','把对行为的评价建立在实际行动上。',['值日','还书'],[
    ['领到分工','按分工完成','负责'],['约好日期','按时归还','守信']
  ],['值日要查自己承担的那一部分。','守约要把承诺和归还时刻一起看。']);
  dual(113,'evidence','评价与处理分别查哪类材料','读同一件事，分别保留事实和相应依据。',['道德评价','规范处理'],[
    ['先核实','行为带来的影响','还要看','是非标准'],['先核实','行为事实','还要看','相关规范']
  ],['结合行为影响作评价。','仅凭他人的态度不能自行确定责任。']);
  make(114,'meeting','社区讨论缺少哪一步','点选会议环节，加入或移除一项记录。拖动纪要进度，看看遇到的困难和建议的理由有没有被写清楚。',[
    toggle('听取需要','未记录/已记录',1),toggle('说明依据','未记录/已记录'),toggle('商量行动','未记录/已记录',1),R('看到第几步',1,3,3,'步')
  ],([a,h,k,v],show)=>{
    const obs=[a,h,k],texts=['老人读字不便','对比两种字号','商量试用大字版'];
    return [bg()+r(3,i=>tap(i,1-obs[i],at(12+i*115,10,b(0,0,108,104,i<v?obs[i]?mint:rose:paper,7)+
      meet(54,69,[blue,jade,ochre][i],1.26)+tag(54,94,['询问','说明','商量'][i],93))))+
      r(3,i=>tap(3,i+1,pill(65+i*115,138,i>=v?'未翻到':obs[i]?texts[i]:'未记录',109,obs[i]?navy:red)))+
      bar(3,v,1,3,181,65,230),
      '已读到第 '+v+' 步。共有 '+total(obs.slice(0,v))+' 条记录。','先听实际困难，再解释建议的依据，最后商量怎么做。'+(total(obs)===3?'可以继续跟踪试用反馈。':'缺少记录时，不能替大家补写意见。')];
  });
  make(115,'queue','两张相同的排队照片','点一名同学，先只看检查时的照片，再翻到平时的记录，最后听本人解释。比较这三类证据。情境为虚构。',[
    toggle('同学','甲/乙'),R('资料层次',1,3,1,'层'),toggle('查看哪次','有人检查/平时')
  ],([k,h,q],show)=>{
    const leave=q&&h>=2;
    return [bg()+road(26,122,311)+stand(59,81,'等候',78)+r(5,i=>tap(0,+(i===4),at(109+51*i,129-(i===4&&leave?45:0),meet(0,0,i===4?ochre:i===1?blue:teal,1.12)+
      (i===1||i===4?pin(0,12,i===4?'乙':'甲',(i===4)===!!k?red:navy):''))))+
      speech(166,35,257,h<3?'本人理由尚待查':k?'我担心被处罚':'我想尊重先来的人')+
      bar(1,h,1,3,179,37,282),
      h===1?'只看到检查时两人都在队伍中。':(q?'平时有一次乙离开队列。':'这次两人都在排队。'),
      h<3?'只凭照片还不能确定内心怎么想。':(k?'乙的自述强调担心受罚。':'甲提到尊重其他人。')+'把自述和平时表现对照，避免凭一次表现给人下定论。'];
  });
  make(116,'ideas','五次试演，能产生几种点子','拖动试演进度，换一轮角色选择。点人物查看个人尝试，把旁边舞台上的重复方案去掉，再数不同想法。',[
    R('试演人数',1,5,4,'人'),toggle('选择记录','同一种/两种/三种',2),R('关注同学',1,5,3,'号')
  ],([n,h,k],show)=>{
    const q=Math.min(n,h+1),cols=[jade,ochre,violet],parts=['画图','解说','表演'];
    return [bg()+r(5,i=>tap(2,i+1,at(43+i*69,78,b(-30,-68,60,82,i===k-1?milk:paper,6,i===k-1?ochre:sky,2)+
      meet(0,-6,i<n?cols[i%(h+1)]:'#b7c8c6',1.14)+tag(0,10,i<n?parts[i%(h+1)]:'未试',52))))+
      r(q,i=>pill(70+i*110,129,parts[i],99,cols[i]))+bar(0,n,1,5,178),
      '第 '+k+' 位同学'+(k<=n?'尝试了'+parts[(k-1)%(h+1)]+'。':'还没试演。')+'已出现 '+q+' 种尝试。',
      '个人可以发展兴趣，集体可以获得多种想法。试演人数与不同方案数要分开统计。'];
  });
  make(117,'selection','谁能报名，哪些结果可复核','六位同学参加班级展示。改变报名范围，试着公开或收起示例标准。点击一位同学核对资格和成绩。图中排序只用于演示。',[
    R('接受报名到',1,6,4,'号'),R('点看同学',1,6,5,'号'),toggle('评选记录','只有结果/公开标准与成绩')
  ],([v,k,z],show)=>{
    const marks=[5,9,7,8,6,10],win=marks.indexOf(Math.max(...marks.slice(0,v)));
    return [bg()+r(6,i=>tap(1,i+1,at(33+i*59,33,b(-25,-22,50,126,i<v?paper:'#dae6e6',6,i===k-1?ochre:sky,2)+
      tag(0,4,i+1+' 号',44)+meet(0,58,i<v?jade:'#9da7a8')+tag(0,88,i>=v?'未报':z?marks[i]+' 分':'—',45))))+
      pill(180,149,'示例入选 · '+(win+1)+' 号',194)+bar(0,v,1,6,182,33,295),
      '第 '+k+' 号'+(k>v?'未进入报名范围。':'获得了参与机会。')+(z?'本例从报名者中选得分最高的一位。':'其他人只看到结果。'),
      '报名范围关系到个人参与机会。公开标准与记录让大家可以复核，有助于建立信任。能报名不保证入选。'];
  });
  make(118,'city','从手机里追踪一条请求','给平台接上线，送出预约或公共设施建议。把进度拖到回执，看看哪项记录能用来说明居民参与治理。图中为示例平台。',[
    toggle('发出','预约借书/建议加路灯'),toggle('去向','个人预约/意见办理'),R('进度',0,3,1,'格')
  ],([k,z,h])=>{
    const y=51+91*z,x=[76,143,204,294][h],ok=k===z;
    return [bg()+b(10,13,115,173,navy,13)+b(17,28,101,142,paper,8)+d(68,178,4,ivory)+
      r(2,i=>tap(0,i,pill(67,64+69*i,i?'建议加路灯':'预约借书',94,i===k?jade:sky,i===k?paper:ink)))+
      r(2,i=>l(125,99,244,51+91*i,i===z?jade:'#b4c6c7',i===z?5:2)+tap(1,i,memo(241,17+91*i,109,74,i===z?milk:paper)+
        tag(296,41+91*i,i?'意见办理':'个人预约',94)+tag(296,71+91*i,i===z&&h===3?(ok?i?'意见已收':'预约成功':'入口不符'):'等待',93,i===z?navy:teal)))+
      (h!==3?at(x,h===0?64+k*69:99+(y-99)*(x-125)/119,b(-14,-10,28,20,gold,3,navy)+p('M-14-10L0 0L14-10','none',navy,2)):'')+
      bar(2,h,0,3,176,151,68),
      (k?'路灯建议':'个人预约')+(h===3?ok?'送达。':'需要换入口。':'还没有回执。'),
      (k?'为改善公用设施提建议属于参与公共事务。':'预约借书是使用公共服务。')+'收到建议也不能证明路灯已经装好。'];
  });
  make(119,'role','同一个人，三段交往','移动小青，走进不同的地方。点一位交往对象，观察说话内容和身份标签怎样变化。',[
    R('所在地点',1,3,1,'处'),toggle('关注对象','爷爷/老师/店员')
  ],([v,k])=>{
    const i=v-1,x=60+i*120,roles=names('家庭成员/学生/顾客'),who=names('爷爷/老师/店员');
    return [bg()+r(3,j=>tap(1,j,at(60+j*120,9,b(-54,0,108,119,j===k?milk:paper,7,k===j?ochre:sky,2)+
      tag(0,22,names('家里/学校/书店')[j],90)+meet(0,78,[teal,violet,blue][j],1.1)+tag(0,106,who[j],92))))+
      l(x,132,60+120*k,128,red,2,'4 3')+pill(x,146,k===i?roles[i]:'找谁说话',108)+bar(0,v,1,3,180,60,240),
      i===k?names('我来帮您收报纸。/我交一下作业。/请问这本书多少钱？')[i]:'试试把人物移到'+who[k]+'面前。',
      '与'+who[k]+'在这个场合交往，以'+roles[k]+'的身份参与。身份随面对的对象和活动而变。'];
  });
  make(120,'time-overlap','两地都上线了，就算对话吗','甲班九点至十一点在线。拖动乙班两小时的在线时段，再选择语音对话或留言。观察交叠处和真正发生的交往。',[
    R('乙班上线',8,13,11,'时'),toggle('记录','留言稍后读/在线时交谈')
  ],([v,k])=>{
    const begin=Math.max(9,v),end=Math.min(11,v+2),overlap=Math.max(0,end-begin),x=n=>47+40*(n-8);
    return [bg()+r(8,i=>tag(x(8+i),27,8+i,36)+l(x(8+i),38,x(8+i),136,'#c7d4d7',1))+
      tag(22,65,'甲',32)+b(87,45,80,26,jade,5)+tag(22,129,'乙',32)+
      drag(0,b(x(v),109,80,26,blue,5),40)+
      (overlap?b(x(begin),71,40*overlap,38,gold,2)+tag((x(begin)+x(end))/2,95,k?'对话':'留言',40*overlap-3):'')+
      bar(0,v,8,13,170,47,200)+tap(1,1-k,pill(306,170,k?'交谈':'留言',88)),
      '同时在线 '+overlap+' 小时。'+(k?overlap?'两班当场问答。':'这次没有机会在线对话。':'乙班在下线后另找时间读留言，次日回复。'),
      (overlap&&k?'有同时在线及当场问答的证据。':'没有实时双向交流的证据。')+'判断是否实时，要看实际回应的时间。'];
  });
  dual(121,'interests','收入数字之外，展板缺了哪一面','阅读两种国家利益材料，分别找保障和着眼长远的例子。',['安全保障','发展需要'],[
    ['关注什么','生存条件','例如','维护领土完整'],['关注什么','发展条件','例如','经济建设与文化传承']
  ],['维护安全关系到国家生存与发展。','只列经济收入会漏掉其他领域的利益。']);
  make(122,'donation','转发多少次，书屋收到几箱','逐步运送一批书箱。点转发数模拟传播增加，点书屋模拟全部签收。对比两张记录各能支持什么结论。',[
    R('转发',0,240,120,'次',20),R('发出书箱',1,6,4,'箱'),R('运到并签收',0,100,50,'%',10)
  ],([n,z,h])=>{
    const done=Math.floor(z*h/100),x=i=>i<done?242+(i%3)*38:18+((i-done)%3)*38;
    return [bg()+tap(0,n<240?n?Math.min(240,2*n):20:0,at(78,35,pill(0,0,'转发 '+n+' 次',139,blue)))+
      r(12,i=>d(14+11.4*i,63,4,i<n/20?blue:'#c7d5d0'))+tap(2,100,house(284,76,coral,.76)+tag(284,24,'书屋',70,navy))+
      road(140,121,86)+coach(184,126,.91)+r(z,i=>at(x(i),88+35*Math.floor((i<done?i:i-done)/3),b(0,0,32,31,i<done?mint:milk,4,ochre)+tag(16,21,i+1,26)))+
      bar(2,h,0,100,177,29,182)+stamp(282,175,'收 '+done+' 箱',-4),
      n+' 次转发，发出 '+z+' 箱，其中有签收记录的 '+done+' 箱。不足一箱不计。',
      '转发数记录线上传播，签收单证明交接。还差 '+(z-done)+' 箱没有签收记录，不能用转发次数代替。'];
  });
  make(123,'index','为访客做索引，怎样留出复习时间','周末有六格时间，先留两格以上复习。剩下的时间里，试画、向访客试用并修改各需一格。改变分配，看看三件事能否兼顾。',[
    R('复习',0,6,4,'格'),R('计划实践',0,6,2,'格'),toggle('试用','自己检查/请访客找路')
  ],([v,k,z])=>{
    const usable=Math.min(k,6-v),stages=names('试画/试用/修改'),full=usable>=3&&z;
    return [bg()+r(6,i=>tap(0,i+1,at(32+59*i,34,b(-25,-23,50,46,i<v?navy:i<v+usable?jade:paper,4)+tag(0,5,i<v?'复习':i<v+usable?'实践':'空',46,i<v+usable?paper:ink))))+
      r(3,i=>tap(1,i+1,at(59+120*i,93,lamp(-32,0,i<usable)+tag(12,5,stages[i],57))))+
      bar(1,k,0,6,144,31,298)+tag(180,186,full?'访客已试用，按反馈改图':usable<2?'还没进入试用':'访客意见和修改都记下了吗',330),
      '实际实践 '+usable+' 格。'+(k>usable?'计划超出 '+(k-usable)+' 格。':'本周安排用时 '+(v+usable)+' 格。'),
      (v>=2?'预留了复习时间。':'预留复习时间不足。')+(usable?'试画能练习表达。':'还没动手。')+(full?'根据试用修改能回应访客需要。':'还要让访客试用并据此改图。')];
  });
  dual(124,'purpose','打开三幅生活照片的图注','翻看安稳生活的例子，把根本目的和日常生活的具体联系对照着读。',['晚年生活','社区球赛','科技体验'],[
    ['为了谁','人民','照片','安心养老'],['为了谁','人民','照片','安心锻炼'],['为了谁','人民','照片','安心参加体验']
  ],['养老画面是安定生活的例子。','球赛画面能帮助说明安全与日常生活有关。','体验活动也联系到普通人的生活。'].map(x=>'维护国家安全的根本目的是维护人民安全。'+x));
  make(125,'source-seat','摄像机看见的，我都做过吗','剧场和集市各有两段记录。拖动相机切换镜头，点人物换到自己参加的活动。给采访笔记标出亲身经历和观看所得。',[
    R('短片镜头',1,2,1,'段'),toggle('亲自参与','剧场引座/集市整理摊位'),toggle('准备介绍','剧场的事/集市的事')
  ],([n,k,z])=>{
    const v=n-1,a=names('后台排练/摊主进货')[v],f=k===z,c=v===z,m=names('引座/整理摊位')[k];
    return [bg()+tabs(2,z,['剧场笔记','集市笔记'])+
      b(10,45,168,102,navy,7)+b(20,54,148,65,sky,3)+
      (v?house(64,111,coral,.9)+books(4,101,111):meet(73,106,blue)+meet(117,106,jade)+r(2,i=>b(22+133*i,55,11,61,red,3)))+
      tag(94,139,a,142,paper)+bar(0,n,1,2,176,34,120)+
      r(2,i=>tap(1,i,at(270,80+i*73,b(-79,-31,158,62,k===i?mint:paper,5,teal)+meet(-53,23,ochre)+tag(18,4,i?'整理摊位':'引座',103)))),
      '亲自参加了'+m+'，短片介绍了'+a+'。',
      (f?'可以把'+m+'记作亲历。':'本次没有该地的亲历记录。')+(c?'关于'+a+'，要标明来自短片。':'当前镜头属于另一场活动。')];
  });
  classify(126,'agreements','借来的相机也按场次轮换吗','同一个人可以有两种身份。按眼下的活动找适用的约定。',['球场使用约定','摄影社借用约定'],['每队半小时','器材当天归还'],['还相机','下一队上场'],[1,0],['相机借用要看摄影社的约定。','换队时间要看球场轮用规则。']);
  make(127,'concept-map','哪句话在谈范围','这是一张虚构示意图。拖动探针横穿两个抽象区域，切换到事务卡。观察空间位置和自主决定分别回答哪个问题。',[
    R('探针横坐标',0,10,3,'格'),toggle('观察内容','空间位置/自主处理事务'),toggle('关注区域','甲/乙')
  ],([n,k,z])=>{
    const x=30+n*30,i=n===5?'边界线上':n<5?'甲区':'乙区';
    return [bg()+tabs(1,k,['看空间','看事务'])+
      r(2,j=>tap(2,j,b(12+j*168,47,168,94,j===z?mint:sky,3)+tag(96+168*j,77,letter(j)+'区',95,navy,17)+
        (k?pill(96+168*j,112,j===z?'自主决定':'…',115,j===z?jade:blue):house(96+168*j,130,j?red:teal,.72))))+
      l(180,47,180,141,navy,2,'5 4')+l(x,49,x,166,red,2)+d(x,137,5,red)+bar(0,n,0,10),
      '探针落在'+i+'。'+(k?'事务卡讨论'+letter(z)+'方能否独立自主处理事务。':'两种底色示意两个空间范围。'),
      (k?'独立自主处理内外事务的最高权力指国家主权。':'领土讲的是国家行使主权的空间范围。')+'移动探针只改变观察位置。'];
  });
  make(128,'picture-book','把画册放到哪里，弟弟也能看见','爷爷想歇一歇，弟弟想看画册。点长椅回应爷爷，向下拖动画册到两人视线重合的高度。图中彩带表示本例能看清的范围。',[
    R('画册向下',0,6,1,'格'),toggle('回应爷爷','继续走/询问要不要坐下')
  ],([n,k])=>{
    const y=39+19*n,ok=n===3||n===4;
    return [bg()+grass(8,146,344,43)+tap(1,1-k,b(16,110,86,12,ochre,3)+r(2,i=>b(22+i*66,120,8,29,navy,2))+
      meet(k?56:110,k?111:149,jade,k?1.45:2)+speech(72,33,128,k?'坐会儿吗？':'想歇一歇'))+
      b(155,39,141,77,'#c4dfeb',2)+b(183,96,134,58,'#f3d69d',2)+b(183,96,113,20,'#85c7a4',2)+
      meet(159,161,violet,2.28)+meet(307,161,blue,1.23)+l(158,72,232,y,navy,1.6,'4 3')+l(307,112,232,y,red,1.6,'4 3')+
      drag(0,book(232,y,.84,ok?jade:ochre),19,true)+l(337,39,337,153,navy,2)+grip(337,y,0,19,true),
      (k?'先问过爷爷。':'爷爷还想休息。')+(ok?'画册在两人都能看清的范围。':n<3?'对弟弟来说有点高。':'对姐姐来说有点低。'),
      '留意每个人说的需要。可以先询问是否愿意坐下，再把画册放到两人都方便看的地方。'];
  });
  make(129,'round-table','份额多，能说明一起商量过吗','拖动示例份额，乙方份额随之调整。点圆桌旁的席位，分别记下谁有参加协商的记录。比较图表和会议纪要能支持的判断。',[
    R('甲方份额',10,90,70,'%',10),toggle('甲方记录','缺/有',1),toggle('乙方记录','缺/有')
  ],([v,a,h])=>{
    return [bg()+tag(90,31,'某项经济指标',145)+r(10,i=>b(24+14*i,63,12,42,i<v/10?blue:ochre,2))+
      tag(90,139,'甲 '+v+'% · 乙 '+(100-v)+'%',163)+bar(0,v,10,90,174,25,132)+
      d(266,100,52,'#e5d6b2',navy,2)+memo(236,77,60,46,paper)+tag(266,105,'纪要',56)+
      r(2,i=>tap(i+1,1-[a,h][i],pill(266,28+i*143,letter(i)+([a,h][i]?'有发言记录':'缺记录'),132,[a,h][i]?jade:navy))),
      '甲占 '+v+'%，纪要中有 '+(a+h)+' 方发言记录。',
      (a&&h?'纪要能支持双方都参与了协商。':'仅凭这些材料，还不能确认双方都发言。')+'份额说明某一指标的分布，参与机制要查协商安排和过程记录。'];
  });
  chain(130,'talent','从一项专长走到真实需求','社区缺少清楚的路线图，来访者也希望听懂展品故事。先听需求，再选能发挥所长的任务。',['善画图','会讲解'],[
    ['绘制图形','需要指路','画路线图'],['清楚表达','想听故事','讲展品来历']
  ],['画图前可以请访客标出最容易迷路的地方。','可先了解听众不理解的地方，再准备讲解。']);
  make(131,'pattern','停靠两处，能追到老纹样吗','查找老纹样在今天的用品中怎样变化。打开旧样本和新织品的来源，试试闭馆后用带出处的馆藏图替代。拖动观察线核对同一段纹样。',[
    toggle('旧样本','未选/展品/馆藏图',1),toggle('今天的用品','只看工具/当代织品'),R('观察段',1,7,4,'段')
  ],([k,z,v])=>{
    const weave=(x,y,h)=>at(x,y,p('M-14 0L0-15 14 0 0 15Z',h?milk:navy,h?red:jade,1.4)+d(0,0,h?6:4,h?red:paper));
    return [bg()+r(2,i=>tap(i,i?1-z:(k+1)%3,at(8,10+77*i,b(0,0,344,67,ivory,6)+tag(50,39,i?z?'当代织品':'只看工具':names('未选/旧展品/馆藏图')[k],93)+
      ((i?z:k)?b(102,9,233,49,i?rose:'#b2c8c5',2)+r(7,j=>weave(122+32*j,34,i)):tag(207,39,i?'只有织机尺寸':'尚无旧纹样',189)))))+
      b(114+(v-1)*32,14,32,137,'none',2,ochre,2)+bar(2,v,1,7,176,130,192),
      (k&&z?'第 '+v+' 段都能看到菱形，配色和中心圆有变化。':'要同时取得旧样本和今天的织品。'),
      (k===2?'闭馆后有出处的馆藏图能保留比较对象。':'要核对来源和年代。')+'相似只能提示联系，要确认沿用关系还需要设计说明等材料。'];
  });
  make(132,'progress','给湿地修复展板加上时间','本镇提出恢复三处湿地，每个验收日完成一处，蓝色表示完成修复并验收。拖动到各次验收日，点图查记录，比较规划与成果。',[
    R('已到验收日',0,3,1,'次'),toggle('查看','方向与计划/验收记录')
  ],([n,k])=>[bg()+tabs(1,k,['方向与计划','验收记录'])+
    grass(10,48,340,84)+r(3,i=>tap(0,i+1,at(63+i*117,90,p('M-42 5Q-53-25-12-28Q20-30 37-11Q55 17 20 24Q-36 32-42 5Z',!k?ivory:i<n?blue:'#8b6e43',navy,1.4)+tag(0,4,!k?'拟修复':i<n?'已验收':'待验收',72,k?paper:ink))))+
    tag(180,155,k?'验收单 · '+n+' 处':'坚持绿色发展 · 计划修复三处',318)+bar(0,n,0,3,181),
    (k?'已见 '+n+' 份验收单。':'规划中的数量为三处。'),
    '坚持的方向可以写进方略栏。成果要有实施记录，到这里能写完成修复 '+n+' 处。']);
  make(133,'system','打开制度名称，核对它的地位','用书签选一个制度，再把两个栏目依次移到窗口前。打开说明页，核对和“根本”“基本”两个词相连的制度名称。',[
    R('书签',1,4,1,'页'),toggle('目录','根本政治制度/基本政治制度'),toggle('说明页','合上/打开')
  ],([n,k,z])=>{
    const v=['人民代表大会制度','中国共产党领导的多党合作和政治协商制度','民族区域自治制度','基层群众自治制度'][n-1];
    return [bg()+tabs(1,k,['根本政治制度','基本政治制度'])+memo(10,51,340,92,ivory)+
      tag(180,80,v,313,navy,16)+l(31,96,329,96,ochre,1.5)+tap(2,1-z,
        pill(180,120,z?n===1?'根本政治制度':'基本政治制度':'展开说明',171,z?jade:navy))+
      bar(0,n,1,4,175,47,266),
      '第 '+n+' 张书签，对照栏目“'+(k?'基本':'根本')+'政治制度”。',
      ((n===1)===!k?'栏目吻合。':'还需调整栏目。')+v+'是我国的'+(n===1?'根本政治制度。':'一项基本政治制度。')];
  });
  classify(134,'elect','两则报道里的主语','在报道中查清谁选举、谁依法履职。',['全国人民代表大会','国家主席'],['选举国家主席','根据决定公布法律'],['公布法律','选举国家主席'],[1,0],['报道写的是国家主席依法履职。','宪法规定国家主席由全国人民代表大会选举。']);
  make(135,'school-gate','校门前为什么排起长队','模拟两班各六人出门。每格时间通过三人。拖动另一班出发时间，再试着增加通行能力。逐步看队伍怎样变化。',[
    R('乙晚出发',0,4,0,'格'),R('每格通过',2,6,3,'人'),R('观察到',1,8,2,'格')
  ],([z,v,n])=>{
    let q=0,peak=0;const wait=[];
    for(let i=0;i<8;i++){q=Math.max(0,q+(i?0:6)+(i===z?6:0)-v);peak=Math.max(peak,q);wait.push(q)}
    const line=wait[n-1];
    return [bg()+tag(82,25,'每格末排队人数',159)+tag(263,25,'本格剩 '+line+' 人',152)+
      r(8,i=>tap(2,i+1,b(11+21*i,43,19,104,i===n-1?milk:paper,2)+b(12+21*i,147-wait[i]*9,17,wait[i]*9,i===n-1?ochre:jade,2)+tag(21+21*i,55,wait[i],19,navy,12)))+
      road(193,130,159)+r(2,i=>b(321,42+i*84,10,39,navy,3))+
      r(line,i=>meet(300-23*(i%5),85+42*Math.floor(i/5),i%2?teal:blue,.85))+
      bar(2,n,1,8,179,24,148)+tag(269,184,'排队峰值 '+peak+' 人',156),
      '第 '+n+' 格末有 '+line+' 人等待。本轮八格中排队最多 '+peak+' 人。',
      '先找出排队点，再一起考虑到达时刻和通行能力。'+(!z?'同时到达会叠加需求。':z*v>=6?'乙班到达前，甲班已经通过。':'乙班到达时，甲班还有人在等。')];
  });
  make(136,'review','获奖名单里看不到的变化','回放采访小组的剪辑记录。点作品查看反馈后的版本，再切换获奖名单。留意哪一项证据能说明根据反馈改进。',[
    R('作品版本',1,3,1,'版'),toggle('反馈处理','原样再交/按意见修改',1),toggle('结果','未获奖/获奖')
  ],([n,k,z])=>{
    const v=k?n:1;
    return [bg()+b(12,13,217,134,navy,6)+b(21,26,199,98,sky,4)+meet(76,117,teal,1.65)+meet(160,117,v>1?blue:'#aec3bc',1.5)+
      (v>1?d(119,75,11,ink)+l(112,83,101,97,ink,5):'')+(v>2?pill(121,107,'欢迎来访',105):'')+
      r(3,i=>tap(0,i+1,b(31+i*62,134,55,6,i<n?gold:paper,2)))+
      tap(2,1-z,memo(240,18,109,122,ivory)+tag(294,44,'结果',97)+stamp(294,77,z?'获奖':'未获奖',-5)+tag(294,124,'第 '+n+' 版',96))+
      bar(0,n,1,3,177,33,176)+tag(289,181,['缺声缺字幕','已补声音','再添字幕'][v-1],120),
      '评语要求补访谈声音和字幕。当前'+['两项都缺。','已补录声音。','有声音和字幕。'][v-1],
      '是否得奖属于活动结果。'+(v>1?'可以从前后版本找到改进证据。':'还看不出作品根据反馈改动。')];
  });
  make(137,'shelf','把需要的书放到够得到的地方','图中绿色区域是这位小朋友站好后能直接取到的范围。拖动书架上的书，或点书的位置，再换成只加提示牌。两种办法改变了什么？',[
    R('放在',1,5,5,'层'),R('能取到',1,4,3,'层'),toggle('标识','原标识/放大标识')
  ],([n,h,k])=>{
    const y=i=>181-i*30;
    return [bg()+b(24,17,157,164,ochre,5)+b(33,24,139,152,milk,3)+b(34,y(h)-13,137,h*30,mint,1)+
      r(5,i=>tap(0,i+1,b(34,y(i+1)-12,137,29,'#ffffff06',1)+l(27,y(i+1)+14,176,y(i+1)+14,ochre,4)+tag(52,y(i+1)+5,i+1,26)))+
      drag(0,book(115,y(n),.58,n>h?red:jade),-30,true)+l(181,y(h)-13,309,y(h)-13,teal,2,'4 3')+
      grip(195,y(n),0,-30,true)+meet(292,176,blue,.72+h*.4)+tap(2,1-k,pill(284,24,k?'儿童图书':'书',k?129:54)),
      '第 '+n+' 层的书，'+(n<=h?'伸手能取到。':'还够不到。'),
      (k?'大字更醒目，但书架高度没有改变。':'先分清找不到和够不到。')+'图中可把常用书放到第 '+h+' 层或更低处。'];
  });
  make(138,'gazette','三条目录，几件新制定','档案里同一文件可以出现多次。点时间轴逐条读，切换文件与动作两种标记。试试只把制定留在目录中。文件名为虚构。',[
    R('读到第',1,3,2,'条'),toggle('标记','文件/动作'),toggle('筛选','所有记录/只看制定')
  ],([n,k,z])=>{
    const records=names('修改甲法/制定乙法/公布甲法修订文本'),idx=[0,1,2].filter(i=>i<n&&(!z||i===1));
    return [bg()+tabs(1,k,['按文件','按动作'])+
      r(3,i=>tap(0,i+1,at(61+119*i,96,memo(-54,-42,108,81,i>=n?'#dae4e4':idx.includes(i)?ivory:sky)+
        tag(0,-11,i<n?records[i]:'…',102)+tag(0,21,idx.includes(i)?k?names('修改/制定/公布')[i]:i===1?'乙法':'甲法':'—',91,i===1?jade:navy,16))))+
      bar(0,n,1,3,170,32,165)+tap(2,1-z,pill(285,170,'留 '+idx.length+' 条',118)),
      '看过 '+n+' 条，筛选后保留 '+idx.length+' 条。',
      (n===1?'这一条只写了修改。':'目录中的新制定只有乙法。')+'先看动作，再对文件。公布修订文本不另算一次制定。'];
  });
  make(139,'park','水池换了颜色，资料也多了吗','点园区里的地点，换两种图例。试着补入一份场所说明，再核对哪些信息发生了改变。按图例和文字判断资料是否齐全。',[
    toggle('地点','甲场馆/乙水池',1),toggle('水池图例','灰色/蓝色'),toggle('假设新资料','维持原记录/收到管理说明')
  ],([k,z,h])=>{
    const full=!k||h;
    return [bg()+grass(11,9,207,182)+road(11,88,206)+
      tap(0,0,house(86,76,red,1.1)+pin(36,35,'甲',!k?red:navy))+
      tap(0,1,at(140,152,p('M-65 0Q-62-29-3-31Q63-33 62 0Q71 30 5 32Q-77 30-65 0Z',z?blue:'#9ea9a5',paper,3)+
        r(3,i=>p('M-20 '+(i*11-12)+'q10-5 20 0t20 0','none',ivory,1.6)))+pin(38,158,'乙',k?red:navy))+
      memo(227,19,125,109,paper)+tag(289,48,k?'乙 · 景观水池':'甲 · 场馆',112)+tag(289,80,full?'说明已收':'资料待核',108,full?jade:red)+
      tap(2,1-h,pill(289,155,h?'撤下新资料':'试补管理说明',126)),
      (z?'水池是蓝色。':'水池是灰色。')+(k?h?'现假设已取得文字说明。':'原图缺使用说明。':'甲点原有资料齐全。'),
      '图例颜色只改变表示方式。管理要求要读场所说明，缺资料时保留待核标记，不据图推断是否允许某项活动。'];
  });
  make(140,'message','临时换地点，谁收到通知','活动改到二楼。点广播或字幕打开相应频道，观察两名居民能接收的消息。试着只开一条，再把两条都接上。',[
    toggle('广播','关闭广播/打开广播',1),toggle('字幕','关闭字幕/打开字幕'),toggle('字幕内容','与广播相同/仍是旧地点')
  ],([a,v,k])=>{
    const words=k?'一楼':'二楼';
    return [bg()+tap(0,1-a,at(82,44,b(-65,-34,130,69,ivory,6)+p('M-41-6H-29L-13-18V18L-29 6H-41Z',navy)+
      (a?r(3,i=>p('M'+(-7+i*7)+' -14q12 14 0 28','none',jade,2)):'')+tag(37,5,a?'二楼':'关',54)))+
      tap(1,1-v,at(277,44,b(-63,-34,126,69,navy,6)+tag(0,7,v?'改到'+words:'字幕关',114,paper,19)))+
      r(2,i=>at(82+195*i,107,l(0,-28,0,5,(i?v:a)?jade:navy,3,(i?v:a)?'':'4 3')+meet(-51,50,blue,1.05)+
        pill(20,27,i?v?words:'未收到':a?'二楼':'未收到',89,(i?v:a)?jade:navy)+tag(0,79,i?'主要看文字':'主要听声音',143))),
      '收到正确地点的有 '+(a+v*(1-k))+' 人。'+(v&&k?'字幕还没更新。':''),
      '广播能传达给听得清的人。字幕或手语可以补充视觉信息，还要核对各渠道里的时间和地点一致。'];
  });
  chain(141,'workers','沿着劳动找到它帮到的人','劳动节的展品要连起日常工作和看得见的帮助。',['清洁员','图书员'],[
    ['清扫街道','路面干净','方便行人'],['整理书架','图书归位','方便读者']
  ],['可以从路面清扫前后的情况来说明。','采访借阅者，了解图书归位带来的方便。']);
  make(142,'visibility','关掉舞台灯，贡献跟着消失吗','把镜头对准舞台或日常岗位，点工作记录回放整理前后的情形。看看站在台上和帮助他人各能从哪里看出。',[
    toggle('人物','环卫工/店员'),toggle('取景','只看舞台/工作现场',1),R('整理进度',0,5,2,'处')
  ],([k,z,v])=>{
    const x=i=>113+i*48;
    return [bg()+tabs(0,k,['环卫工','店员'])+(z?meet(40,140,blue,1.62)+
      (k?b(82,54,256,71,milk,5)+l(82,124,338,124,ochre,5)+r(5,i=>tap(2,i+1,b(x(i)-13,i<v?83:127,26,39,i%2?jade:orange,4,ink))) :
      road(80,95,265)+r(5,i=>tap(2,i+1,d(x(i),107,12,i<v?mint:gold)+(i<v?p('M'+(x(i)-6)+' 107l4 4 7-9','none',jade,2):l(x(i)-5,107,x(i)+5,107,ochre,2))))) :
      b(9,48,342,101,navy,6)+p('M160 52L79 139H266L200 52Z',milk)+tag(176,120,'没有上台资料',152))+
      bar(2,v,0,5,178),
      '记录显示，已整理 '+v+' 处。'+(z?k?'商品逐步归位。':'道路逐步清理。':'镜头只拍到空舞台。'),
      '了解'+(k?'店员整理货架怎样方便顾客选购':'环卫工清扫道路怎样方便大家通行')+'，能说明劳动价值。是否出名和有没有上台都不直接说明贡献。'];
  });
  make(143,'turns','第二个人从哪一刻开口','左边的同学用四格时间说完。拖动回应的时刻，切换两种回应的话，比较抢话与听完再回应。',[
    R('回应开始',0,5,2,'格'),toggle('回应','让开！/请让我取书。')
  ],([v,k])=>{
    const msg=k?'请让我取书。':'让开！',h=Math.max(0,Math.min(3,4-v));
    return [bg()+meet(32,71,blue,1.17)+speech(173,32,208,'我先把这些书摆好。')+b(29,76,148,21,jade,4)+
      drag(0,b(29+37*v,101,111,21,blue,4),37)+b(29+37*v,76,37*h,46,orange,2)+l(177,66,177,131,red,2,'4 2')+
      meet(334,164,coral,1.14)+speech(227,150,149,msg)+bar(0,v,0,5,181,29,185),
      h?'两人有 '+h+' 格时间同时说话。':'先听完，再开口。',
      (h?'把回应移到红线或更晚，试着先听完。':'现在能看出先后顺序。')+(k?'“取书”还说清了需要。':'对方还不知道为什么要让开。')];
  });
  make(144,'families','展板上的五十六个位置','每格代表一个民族。点一张节日介绍卡，移动放大镜观察其中一格，再缩小看看这些卡属于哪个整体。格号仅供课堂定位。',[
    R('选格',1,56,1,'号'),toggle('镜头','全景/放大')
  ],([v,k])=>{
    const label=names('壮族/蒙古族/汉族')[v-1]||'第 '+v+' 格';
    return [bg()+b(6,9,201,181,navy,6)+r(56,i=>tap(0,i+1,at(22+24*(i%8),28+24*Math.floor(i/8),d(0,0,10,i===v-1?gold:i<3?coral:mint)+
      (i<3?tag(0,4,i+1,18,ink,12):d(0,0,3,jade)))))+
      tap(1,1-k,d(281,84,61,ivory,teal,5)+l(315,134,342,167,teal,10)+tag(281,76,k?label:'五十六个民族',104,navy,16)+tag(281,103,k?'同在中国':'中华民族',104))+
      tag(271,176,k?'点镜头缩小':'点镜头放大',113),
      '当前选中'+label+'。前三格示例标出了民族名称。',
      '我国是统一的多民族国家。这里数的是民族，不是国家。同一国家里，各民族可以有不同的节日和习俗。'];
  });
  make(145,'teacher-day','下课以后，老师还在做什么','沿着时间线看老师的一天。再把午间十分钟的答疑分给三人，试着让每个人都能提问，并给老师留出休息时间。',[
    R('时间线',1,4,2,'格'),R('每人答疑',1,6,4,'分'),R('留出休息',0,7,2,'分')
  ],([n,v,h])=>{
    const list=names('备课/上课/答疑/批改'),cnt=Math.min(3,Math.floor((10-h)/v));
    return [bg()+r(4,i=>tap(0,i+1,at(47+89*i,26,pill(0,0,list[i],82,i===n-1?jade:navy))))+
      book(48,92,1.05)+meet(110,126,jade,1.5)+r(3,i=>meet(200+59*i,127,i<cnt?blue:'#9aa9b2',1.18))+
      r(10,i=>b(13+i*34,136,29,21,i>=10-h?gold:i<v*cnt?[teal,blue,violet][Math.floor(i/v)]:paper,3))+
      bar(0,n,1,4,180,32,139)+tag(267,185,'能答 '+cnt+' 人',150),
      '现在是'+list[n-1]+'。午间每人 '+v+' 分钟，预留休息 '+h+' 分钟，能完整安排 '+cnt+' 人。',
      '备课、批改和个别答疑都在课堂以外。'+(cnt===3&&h?'本例兼顾了提问和休息。':'可以缩短轮次或另约时间，兼顾老师和等候的同学。')];
  });
  make(146,'vote','把哪句话印到全班通知里','读书角小组提出每天换书。全班讨论后定为周五。拖动进度，选择写在通知上的词句，看看记录是否支持发布。',[
    R('议事进度',1,3,1,'步'),toggle('通知内容','每天换书/周五换书/还在征集意见')
  ],([n,k])=>{
    const text=names('每天换书/周五换书/还在征集意见'),ok=k===(n===3?1:2);
    return [bg()+r(3,i=>tap(0,i+1,pill(62+118*i,28,names('小组建议/征求意见/共同商定')[i],111,i<n?jade:navy)))+
      memo(12,59,158,89,milk)+tag(91,87,'会议记录',144)+tag(91,119,n===3?'商定周五换书':'建议每天换书',142)+
      tap(1,(k+1)%3,memo(188,59,160,89,paper)+tag(268,87,'通知草稿',142)+tag(268,119,text[k],145))+
      bar(0,n,1,3,174,46,268),
      '读到第 '+n+' 步，草稿写着“'+text[k]+'”。',
      (ok?'草稿有依据。':'还要修改。')+(n===3?'应采用共同商定的周五换书。':'目前只有建议，还在征集意见。')];
  });
  dual(147,'road','愿景和前进道路','用两个提问整理材料，分清希望到达的状态和怎样前进。',['国家发展','校园阅读举例'],[
    ['目标','社会主义现代化强国','道路','中国特色社会主义道路'],['目标','更多同学爱读书','做法','办好班级读书角']
  ],['“美丽”等词说明要建成什么样的国家。','第二例只用来帮助区分目标和行动。']);
  make(148,'bridge','一条建议怎样走过服务桥梁','居民提出路口需要照明。把桥的两段接通，拉动进度条。再点示范岗，比较转达诉求和带头行动。',[
    toggle('收集意见','未收集/已收集',1),toggle('转达意见','未转达/已转达'),R('传递进度',0,2,2,'站'),toggle('示范岗','未示范/带头分类')
  ],([a,h,n,z])=>{
    const v=Math.min(n,a?1+h:0),x=i=>45+i*135;
    return [bg()+b(8,85,344,43,sky,6)+r(3,i=>at(x(i),70,tag(0,-44,names('居民/基层党组织/有关单位')[i],115)+b(-10,0,20,57,ochre,2)))+
      r(2,i=>tap(i,1-[a,h][i],b(x(i),65,135,20,[a,h][i]?jade:paper,3,teal)+tag(x(i)+68,80,i?'转达':'收集',71,[a,h][i]?paper:ink)))+
      at(x(v),49,b(-20,-11,40,22,gold,3,navy)+p('M-20-10L0 2L20-10','none',navy,2))+
      tap(3,1-z,meet(39,187,z?jade:blue,1.15)+pill(118,166,z?'带头分类':'点开示范岗',112))+
      bar(2,n,0,2,165,209,118),
      '诉求留在'+names('居民这里/基层党组织/有关单位')[v]+'。'+(z?'另有党员带头分类的记录。':''),
      '桥梁比喻收集、转达诉求。'+(v===2?'送达不等于问题已经解决。':'留意哪一步还未完成。')+'个人带头做给大家看体现示范作用。'];
  });
  scene(149,'examples','榜样怎样带动我的行动','选择一项值得学习的品质，换成自己在班里能做的事。',['热心助人','爱护图书'],[
    ['同伴遇困难','先问需要','给合适帮助'],['图书角易乱','轮流整理','用后归位']
  ],['先问清对方的需要，再提供具体帮助。','从日常整理和轮值能学到爱护图书的办法。']);
  make(150,'persistence','连续试了四次，怎样看出钻研','小组做纸桥，初次只能托两枚垫片。回放重试、调整结构和记录承重的过程。数据为教学示例，反复测试不一定每次都有提高。',[
    R('试验',1,4,1,'次'),toggle('方法','同样搭法/根据记录调整',1),toggle('资料','只看最后/打开过程',1)
  ],([v,k,h])=>{
    const vals=k?[2,2,4,5]:[2,2,2,2],m=vals[v-1];
    return [bg()+b(14,97,35,47,ochre,4)+b(186,97,35,47,ochre,4)+b(28,90,172,8,ivory,2,navy)+
      (k&&v>1?r(3,i=>p('M'+(48+46*i)+' 91l23 '+(v===2?9:20)+' 23-'+(v===2?9:20),'none',teal,v===4?4:2)):'')+
      r(m,i=>b(94,79-i*11,48,10,navy,3))+r(4,i=>tap(0,i+1,b(236+i*29,25,22,115,ivory,3)+
        ((h&&i<v)||i===v-1?b(236+i*29,140-vals[i]*19,22,vals[i]*19,jade,3):'')+tag(247+i*29,160,i+1,24)))+
      bar(0,v,1,4,176,29,172),
      '第 '+v+' 次托住 '+m+' 枚。'+(h?'已展开过程。':'只读这次结果。'),
      '要说明钻研，得看遇到哪种困难、怎样改进、是否继续验证。'+(k&&v>1?'第二次没有提高，接下来的行动值得记录。':'还缺少据此调整方法的经过。')];
  });
  make(151,'printing','改一个年份，要找哪几个组','展板年份待核。点各组按钮试排接力顺序，拖动进度检验谁能接手上一步的成果。',[
    toggle('首站','审核/制作/布置',1),toggle('第二站','找审核组/找制作组/找布置组'),R('送到',0,3,2,'站')
  ],([a,h,v])=>{
    const list=names('审核/制作/布置'),seq=[a,h,2];let ok=0;
    while(ok<v&&ok===seq[ok])ok++;
    return [bg()+r(3,i=>tap(i<2?i:2,i<2?(seq[i]+1)%3:3,at(62+118*i,64,
      memo(-52,-45,104,101,i<ok?mint:i<v?rose:paper)+tag(0,-14,list[seq[i]]+'组',95)+
      tag(0,16,names('核对年份/按稿印制/挂展板')[seq[i]],94))))+
      r(2,i=>arrow(112+118*i,105,21,0,navy))+pill(180,141,names('待核原稿/核准稿/印好展板/展示完成')[ok],152)+bar(2,v,0,3,177),
      '送到第 '+v+' 站，实际完成 '+ok+' 步。',
      '先由审核组核实年份，再请制作组用核准稿重印，最后交给布置组。'+(ok<v?'检查第 '+(ok+1)+' 站的分工。':'已经走过的环节相符。')];
  });
  make(152,'next-square','约好的那一格怎样走','班级约定午读轻轻翻书，彩笔用后归还。点一张行动卡，在棋盘上试走一步，核对是否符合“守约进一格”。',[
    R('起点',1,5,2,'格'),toggle('行动','轻轻翻书/用后还笔/大声念书/忘了还笔'),toggle('试走','留在原地/前进一格')
  ],([v,k,z])=>[bg()+r(4,i=>tab(1,k,48+88*i,27,i,names('轻轻翻书/用后还笔/大声念书/忘了还笔')[i],84))+
    r(6,i=>b(8+58*i,83,53,60,i===v-1?milk:mint,6,navy)+tag(34+58*i,132,i+1,42))+
    meet(34+58*(v-1+z),114,red,1.15)+bar(0,v,1,5,175,34,232)+tap(2,1-z,pill(318,175,z?'退回':'试走',68)),
    '从第 '+v+' 格走到第 '+(v+z)+' 格。',
    ((k<2)===!!z?'走法符合约定。':'需要重走。')+(k<2?'做到了约好的事，可进一格。':'这张卡没有做到约定，应留在原地。')]);
  dual(153,'guidance','把指导思想与实践材料放在一起','给全面依法治国展板补一份具体行动。区分方向性表述和实践记录。',['社区普法','校园学法'],[
    ['指导思想','习近平法治思想','具体活动','开展普法讲座'],['指导思想','习近平法治思想','具体活动','阅读宪法条文']
  ],['讲座记录可以说明具体做了什么。','主题和现场记录分别说明学什么、怎样学。']);
  make(154,'before-after','同一场活动，规则什么时候起作用','按顺序查看通知、争议与调解。试着拿走事前通知或事后协调记录，判断能用哪些材料说明规则的作用。',[
    R('读到',1,3,2,'步'),toggle('通知','缺少通知/已作提示',1),toggle('调解记录','记录缺失/调解达成一致',1)
  ],([v,a,h])=>{
    const list=[a?'说明场次':'记录缺失','两组争时段',h?'协商改期':'记录缺失'];
    return [bg()+r(3,i=>tap(0,i+1,at(62+118*i,91,memo(-52,-70,104,135,i<v?paper:sky)+
      tag(0,-42,names('事前/出现争议/事后')[i],95)+
      (i<v?i===1?meet(-22,18,jade,.89)+meet(22,18,blue,.89):led(0,-3,i?h:a,12):'')+
      tag(0,48,i<v?list[i]:'…',97))))+bar(0,v,1,3,175,62,236),
      '这一页显示“'+list[v-1]+'”。',
      (a?'事前告知有助于指引行为。':'未见事前告知记录。')+(v===3&&h?'争议后达成一致体现调解作用。':'还不能确认事后怎样协调。')];
  });
  make(155,'quiet','从操场到阅览室，音量怎样变','点场景，再拖动音量。图中声波只示意声音可能被谁听见。比较读书与接力时不同的活动需要。',[
    toggle('地点','操场/阅览室'),R('示意音量',0,4,3,'格')
  ],([k,v])=>[bg()+tabs(0,k,['操场接力','阅览室'])+(k?b(10,58,340,92,milk,6):grass(10,58,340,92))+
    meet(47,134,coral,1.6)+r(v,i=>at(58,89,p('M'+(21+i*57)+'-28q28 28 0 56','none',blue,3)))+
    r(3,i=>at(154+78*i,119,(k?book(0,0,.73):flag(-6,10,orange,.87))+sign(0,-47,blue,v>=i+2)))+
    bar(1,v,0,4,176),
    '示例中有 '+Math.max(0,v-1)+' 处亮起蓝色提示。',
    (k?'读者需要专心，交流要轻声。':'接力时可以在允许的区域为队员加油。')+'同样的声音，放到不同场所要看活动需要和现场约定。']);
  classify(156,'reminders','提醒从哪里来，要用在哪里','奶奶在家提醒我购物时看包装说明。给同一张卡片找两个索引。',['提醒来源','适用场景'],['奶奶在家说','购物时查看'],['看商品说明','奶奶告诉我'],[1,0],['商品说明适合放在购物栏。','奶奶是提醒的来源，说话地点也可以一并记录。']);
  dual(157,'profile','给介绍卡的两句话填小标题','打开资料卡，看看国名和国家性质各回答哪个问题。',['先读国名','先读性质'],[
    ['我国全称','中华人民共和国','国家性质','社会主义国家'],['国家性质','社会主义国家','我国全称','中华人民共和国']
  ],['国名回答叫什么，国家性质说明是什么性质的国家。','同一条介绍换个顺序，两个问题仍然不同。']);
  make(158,'stop-board','站牌被挡住的到底是哪一行','上下拖动海报，试着找出需要的班车。点站牌边的记录栏，用观察到的情况检查自己的建议。',[
    R('海报位置',0,4,2,'格'),toggle('查找','蓝线/绿线/红线',1),toggle('建议','挪开海报/把字印大')
  ],([v,k,z])=>{
    const y=31+36*v,hide=v===k+1;
    return [bg()+b(16,8,196,180,navy,6)+r(3,i=>tap(1,i,b(22,50+36*i,184,34,i===k?milk:paper,4)+
      d(41,67+36*i,9,[blue,jade,red][i])+tag(126,73+36*i,v===i+1?'':['蓝线 · 东门','绿线 · 西门','红线 · 北门'][i],144,ink,z?20:14)))+
      drag(0,at(114,y,b(-89,-17,178,34,orange,3,ochre)+tag(0,5,'海报',120,ink,16)),36,true)+
      l(225,31,225,175,teal,2)+grip(225,y,0,36,true)+tap(2,1-z,memo(246,34,105,119,paper)+tag(298,67,'记录',94)+tag(298,99,hide?'被遮挡':'能读到',93)+tag(298,131,z?'印大':'挪开',89)),
      '目前找的是'+names('蓝线/绿线/红线')[k]+'，'+(hide?'这一行被海报遮住。':'这一行能读到。'),
      (v>=1&&v<=3?'站牌有一行被挡，建议联系管理人员移开海报。':'此时没有一行被海报挡住。')+'观察卡先写看见什么，再写建议。'];
  });
  classify(159,'resolution','活动报道能证明正式表决吗','选择一份材料，核对它能直接证明的事。',['活动报道','机构文书'],['举办民俗展','表决与决议内容'],['展览节目单','正式决议记录'],[0,1],['节目单说明活动安排，不能据此推断有正式表决。','要核对机构、时间和决议的内容。']);
  make(160,'stand-return','预约和归还分开记','音乐教室有六个谱架。本班使用后，拖动下方滑杆把谱架放回原位。轮到下一班的时候，清点还有几个没归位。',[
    toggle('预约记录','未查看/已预约',1),R('借用',1,6,5,'个'),R('归还比例',0,100,40,'%',10)
  ],([k,n,v])=>{
    const back=Math.floor(n*v/100),miss=n-back;
    const rack=(x,y)=>at(x,y,b(-17,-39,34,22,navy,3)+l(0,-17,0,0,navy,3)+l(-11,0,11,0,navy,3)+r(2,i=>l(-10,-32+i*7,10,-32+i*7,paper,1.6)));
    return [bg()+tap(0,1-k,pill(80,30,k?'预约已确认':'查预约',144))+tag(255,35,'原位 '+(6-miss)+' 个',172)+
      b(14,50,332,50,mint,6)+b(14,105,332,49,milk,6)+r(6,i=>rack(42+55*i,i<miss?149:95))+bar(2,v,0,100,177),
      '借用 '+n+' 个，完整归还 '+back+' 个。'+(k?'可核对预约。':'还没查预约。'),
      '预约关乎按约使用的机会，归位关乎履行责任。'+(miss?'还要把 '+miss+' 个放回去。':'所有谱架都回到了原位。')];
  });
  make(161,'ad-channel','换一张海报，哪一栏跟着变','点广告换商品，拖动展台从公交车经过车站到报纸。比较“在哪里看到”和“推广什么”。',[
    R('看广告的地方',1,3,1,'处'),toggle('商品','书包/球鞋')
  ],([v,k])=>{
    const ad=(x,y)=>at(x,y,b(-34,-20,68,40,milk,3,navy)+(k?p('M-23-11L-10-7L18 1Q29 4 20 11H-23Z',blue,navy):b(-10,-13,20,26,orange,5,red)+b(-7,-1,14,10,ivory,3)));
    return [bg()+r(3,i=>tap(0,i+1,at(60+120*i,96,(i===0?coach(0,27,1.5):i===1?b(-5,-49,10,81,navy)+b(-45,-48,90,58,blue):memo(-47,-51,94,82,ivory))+
      tag(0,56,names('公交车身/车站灯箱/报纸')[i],100))))+tap(1,1-k,ad(60+120*(v-1),78))+
      bar(0,v,1,3,177,60,240),
      '记录地点或载体为'+names('公交车身/车站灯箱/报纸')[v-1]+'，宣传的是'+(k?'球鞋。':'书包。'),
      '同一种商品可以出现在不同载体上。同一载体也能换广告。记录时分开写两栏。'];
  });
  make(162,'units','共签几份，来了几家','交流活动有学校、科技馆和合作文件。点图中对象改变示例数量，再切换统计单位。把签署文件的份数与参加机构数分别记下来。',[
    R('学校',1,12,12,'所'),R('科技馆',1,4,4,'家'),R('合作文件',1,20,20,'份'),toggle('统计','参与单位/文件')
  ],([a,h,v,z])=>{
    const set=[a,h,v];
    return [bg()+r(3,i=>tap(i,set[i]%[12,4,20][i]+1,at(8+i*117,11,b(0,0,110,118,(i===2)===!!z?milk:paper,4)+
      tag(55,24,names('学校/科技馆/文件')[i]+' '+set[i],101)+r(set[i],j=>i===2?
        b(9+19*(j%5),34+20*Math.floor(j/5),15,16,sky,2,navy):house(18+25*(j%4),58+25*Math.floor(j/4),i?blue:jade,.35)))))+
      tap(3,1-z,pill(180,166,z?'合作文件 '+v+' 份':'参与单位 '+(a+h)+' 家',218)),
      a+' 所学校，'+h+' 家科技馆，共 '+(a+h)+' 家单位，签署 '+v+' 份文件。',
      '在本例中先把机构数相加。'+(a+h===v?'两数恰巧相等，单位仍不同。':'同一家机构可能签署多份文件，文件数量不能代替机构数量。')];
  });
  make(163,'labels','保留优点，试试能否看清标签','老师肯定图书分得细，也提醒标签太小。拖动读者距离，试着改标签大小或把三类书混放。看看两条意见能否都得到回应。',[
    R('示意距离',1,4,3,'格'),R('字级',1,4,2,'级'),toggle('分类','三类分开/混在一起')
  ],([v,k,z])=>{
    const ok=k>=v;
    return [bg()+r(3,i=>at(61+i*119,19,b(-53,0,106,95,ivory,4,ochre)+r(5,j=>b(-43+18*j,9+j%3*4,15,43-j%3*4,[blue,jade,red][z?(i+j)%3:i],2))+
      tag(0,82,ok?z?'混放':names('故事/科学/历史')[i]:'···',95,ink,8+4*k)))+
      road(31,145,302)+meet(34+97*(v-1),158,navy,.8)+bar(0,v,1,4,182,34,291),
      '示例规则是字级达到距离格数才看清。现在'+(ok?'能看清。':'看不清。')+(z?'书已混放。':'书仍分类。'),
      (ok&&!z?'保留了分类，也改进了可读性。':'保留分类，选择足以看清的字号再试。')+'提醒要改的地方，和已经做到的长处可以同时记录。'];
  });
  make(164,'reading','让不同需要的读者都读到故事','小组学会了排版和录音。点书本打开普通版、大字版和音频版。读一读三个读者的需求，观察实际能服务到谁。',[
    toggle('普通版','未做普通版/提供普通版',1),toggle('大字版','未做大字版/提供大字版'),toggle('音频版','未做音频/提供音频')
  ],(states)=>{
    const ok=[states[0]||states[1],states[1],states[2]];
    return [bg()+r(3,i=>tap(i,1-states[i],at(60+120*i,50,b(-53,-39,106,77,states[i]?mint:paper,6,teal)+
      (i===2?r(7,j=>l(-31+10*j,-[3,11,17,8][j%4]-10,-31+10*j,[3,11,17,8][j%4]-10,navy,4)):book(0,-11,i?.83:.55))+
      tag(0,29,names('普通版/大字版/音频版')[i],93))))+
      r(3,i=>at(60+120*i,130,face(0,0,ok[i]?0:1,ok[i]?gold:sky)+tag(0,46,names('读文字/需大字/需听读')[i],100)))+
      r(3,i=>l(60+120*i,90,60+120*i,107,ok[i]?jade:navy,2)),
      '按图中三种需求，有 '+total(ok)+' 人得到合适版本。读文字的同学也能读大字版。',
      '学到本领是个人收获。把本领用来制作不同形式的作品，能让更多人共享阅读机会。'];
  });
  classify(165,'spirit','同一个设计，两处细节','先读设计师的动机，再看他试了哪些新方法。把支持不同判断的原句留下来。',['民族精神的核心','时代精神的核心'],['爱国主义','改革创新'],['多次尝试新方案','心系祖国家乡'],[1,0],['要说明创新，重点读他具体怎样尝试新方法。','从心系祖国的动机可以看出爱国情感。']);
  make(166,'lineage','从不同时期回看共同源头','点开两段资料，观察共同源头与各自的时代。把放大镜移到具体事迹时，留意两段材料能否互换。',[
    toggle('事迹','长征/脱贫攻坚'),R('读到',1,3,2,'层')
  ],([n,h])=>{
    return [bg()+r(2,i=>wire(168,43,93+i*174,85,i===n))+tap(1,1,pill(180,28,'伟大建党精神',180,jade))+
      r(2,i=>tap(0,i,at(93+174*i,82,b(-82,-13,164,73,i===n?milk:paper,7,navy)+
      tag(0,11,h>=2?i?'脱贫攻坚精神':'长征精神':'···',151)+tag(0,41,h===3?i?'新时代':'新民主主义革命时期':'…',150))))+
      bar(1,h,1,3,174),
      '当前追踪'+(n?'脱贫攻坚精神。':'长征精神。')+names('只展开共同源头。/已展开精神名称。/已展开时代背景。')[h-1],
      '伟大建党精神是中国共产党人的精神之源。两种精神同属精神谱系，出现的时期和具体事迹各有特点。'];
  });
  make(167,'festival','两地照片里的同一个节日','点亮楼上的祝福，或给拜年照片翻开说明。比较哪条证据能说清节日，哪些情况还要再了解。',[
    toggle('甲地说明','未见题注/春节拜年',1),toggle('乙地灯牌','只见灯饰/春节快乐')
  ],([a,h])=>[bg(milk)+tap(0,1-a,b(8,8,166,181,ivory,8)+meet(63,130,jade,1.44)+meet(119,130,blue,1.68)+lantern(57,44,.79)+
      tag(91,168,a?'春节拜年':'亲友见面',145))+
      tap(1,1-h,b(183,8,169,181,navy,8)+r(4,i=>r(5,j=>b(198+j*30,21+i*26,20,19,h?gold:sky,2)))+
        (h?pill(268,78,'春节快乐',143,red):'')+tag(268,168,h?'亮灯送祝福':'楼上亮灯',151,paper)),
      '能明确认出春节的材料有 '+(a+h)+' 份。',
      '拜年和灯光祝福能以不同方式表达对同一节日的祝愿。只凭一张照片，不能推断当地人人都这样过节。']);
  dual(168,'development','两种判断能否互相替代','翻开两个层次的材料，判断哪句话能由技术进步或主要矛盾变化推出。',['主要矛盾变化','一项技术突破'],[
    ['发生变化','社会主要矛盾','基本国情','仍处于初级阶段'],['局部进展','技术取得突破','所处阶段','不能据此推翻']
  ],['要分别理解主要矛盾的变化和我国仍处于并将长期处于社会主义初级阶段的基本国情。','一项技术的新成果只说明这一领域有进展。']);
  make(169,'lines','补全两条负责关系','选国家或地方监察委员会。点右方机关接通或断开连线。切换层级时保留连线，对照宪法第一百二十六条检查对象。',[
    toggle('层级','国家监察委员会/地方监察委员会'),toggle('第一线','未连全国人大/连全国人大',1),toggle('第二线','未连其常委会/连其常委会'),toggle('第三线','未连产生它的机关/连产生它的机关'),toggle('第四线','未连上一级监委/连上一级监委')
  ],([k,...links])=>{
    const rows=['全国人民代表大会','全国人大常委会','产生它的国家权力机关','上一级监察委员会'];
    const right=links.filter((v,i)=>v&&Math.floor(i/2)===k).length;
    return [bg()+r(4,j=>{const i=[0,3,1,2][j];return links[i]?'':l(127,100,188,25+50*i,'#9aafb4',2,'4 3')})+r(4,i=>links[i]?l(127,100,188,25+50*i,jade,3):'')+
      tap(0,1-k,pill(71,101,k?'地方监委':'国家监委',125))+r(4,i=>tap(i+1,1-links[i],pill(268,25+50*i,rows[i],171,links[i]?jade:paper,links[i]?paper:ink))),
      '已连 '+total(links)+' 个对象，当前选择'+(k?'地方':'国家')+'监察委员会。',
      (right===2&&total(links)===2?'两条关系齐全。':'有遗漏或多连。')+(k?'地方各级监察委员会对产生它的国家权力机关和上一级监察委员会负责。':'国家监察委员会对全国人民代表大会和全国人民代表大会常务委员会负责。')];
  });
  make(170,'tea','沿着时间和地点追茶礼','左侧是祖母旧笔记。拖动右侧资料的年代，再点地图换地点。看两条记录更适合研究代际传承，还是地区间交流。',[
    R('资料年代',0,2,2,'档'),toggle('资料地点','本地/异地'),toggle('交流凭据','只有相似茶具/有传授笔记')
  ],([n,k,z])=>{
    const cup=(x,y)=>at(x,y,p('M-17-12H17L11 11H-11Z',ivory,ochre,2)+b(-12,-9,24,6,ochre,2)+l(-22,15,22,15,navy,2));
    return [bg()+grass(12,22,335,109)+p('M20 96Q146 62 192 105T333 70','none',blue,8)+cup(55,63)+tag(55,46,'旧笔记',82)+
      (z?arrow(86,73,k?175:64,0,jade):'')+tap(1,1-k,cup(182+107*k,75)+tag(182+107*k,48,k?'异地':'本地',81))+
      tag(187,154,names('同代记录/下一代/孙女记录')[n],156)+bar(0,n,0,2,181),
      '第二份资料来自'+(k?'异地。':'本地。')+(z?'有茶礼传授经过。':'只见相似茶具。'),
      (!z?'仅凭器物相似，不能确定传承或传播路径。':(n?'跨代传授能说明代际传承。':'同代记录不能证明跨代。')+(k?'跨地传授还能说明地区间传播。':'本地笔记还缺地区间传播的证据。'))];
  });
  make(171,'calendar','把节日卡放到日历上','拖动日历下方的滑杆，点月份切换六月和九月。选一张卡送给老师或小朋友，观察对象和日子是否都对上了。',[
    toggle('月份','六月/九月',1),R('日期',1,30,6,'日'),toggle('卡片','感谢老师/祝小朋友快乐')
  ],([k,v,z])=>{
    const ok=v===(z?1:10)&&k!==z;
    return [bg()+r(2,i=>tab(0,k,58+i*103,24,i,i?'九月':'六月',98))+
      r(30,i=>tap(1,i+1,at(25+34*(i%6),64+24*Math.floor(i/6),b(-16,-11,32,23,v===i+1?navy:paper,4)+tag(0,5,i+1,28,v===i+1?paper:ink))))+
      tap(2,1-z,memo(224,16,126,109,milk)+tag(287,48,z?'儿童节':'教师节',111)+tag(287,75,z?'祝小朋友快乐':'感谢老师',112)+tag(287,104,(k?9:6)+' 月 '+v+' 日',111))+
      bar(1,v,1,30,184,24,305),
      (k?9:6)+' 月 '+v+' 日，'+(z?'给小朋友的祝福。':'感谢老师的卡片。'),
      (ok?'日期和对象都对上了。':'再看卡片是写给谁的。')+'教师节在九月十日，儿童节在六月一日。上图按日序排，不表示星期。'];
  });
  make(172,'advice','带哪一页草稿去请教','一份计算把 2 米写成 2 厘米，后面的结果也跟着错了。把解题过程展开交给老师，再核对能得到哪一步的提示。',[
    R('交出草稿',0,2,0,'行'),toggle('查询方式','读资料/老师看草稿'),toggle('换算','保留原稿/改正换算')
  ],([v,k,z])=>{
    return [bg()+memo(11,16,170,129,ivory)+tag(96,49,'把 2 米平分为两段',157)+
      tag(96,88,v?'2 米 = '+(z?200:2)+' 厘米':'…',155)+tag(96,123,v===2?'每段 '+(z?100:1)+' 厘米':'…',140)+
      tap(1,1-k,b(193,16,155,129,mint,8)+(k?meet(270,86,jade,1.33):book(270,57,.9))+tag(270,120,k?v?z?'单位已统一':'先查第一行':'请带上算式':'1 米 = 100 厘米',143))+
      bar(0,v,0,2,175),
      (k?'老师看到 '+v+' 行草稿。':'资料列出通用换算关系。'),
      '把自己的步骤和疑问一起带去，才能针对卡住的一步求助。'+(z?'改过第一行后，还要重算后面的结果。':'第一行漏掉了米到厘米的换算。')];
  });
  make(173,'harvest','同一块田，工具改变了什么','拖动经过时间，换一台效率不同的示例机械。点农田和服务站，分辨哪一条记录支持农业生产效率或公共服务便利。数值只作演示。',[
    R('经过',0,8,3,'格'),R('每格效率',1,5,3,'行'),toggle('记录','田里收割/车站查班次')
  ],([v,q,z])=>{
    const done=Math.min(20,v*q);
    return [bg()+tap(2,0,at(12,15,b(0,0,215,145,ivory,5,z?paper:jade,3)+r(20,i=>at(15+9.8*i,12,
      b(-3,0,7,91,i<done?'#d3bf98':jade,2)+r(i<done?0:5,j=>d(0,8+j*17,3.4,gold,ochre,1))))+tag(107,130,'已收 '+done+' 行',194)))+
      tap(2,1,at(240,15,b(0,0,108,145,z?mint:paper,6,z?jade:paper,3)+coach(54,69,1.12)+tag(54,99,'公交查询',100)+tag(54,126,z?'显示班次':'点击查看',95)))+
      bar(0,v,0,8,180,28,303),
      (z?'选择了在车站查看公交班次。':'田里还剩 '+(20-done)+' 行。'),
      (z?'公交站能查询班次，说明公共服务更便利。':'收完这块田需要 '+Math.ceil(20/q)+' 格时间。改变机械效率，主要影响生产用时。')];
  });
  make(174,'measure','两次办理真的更快了吗','用同一项服务的两次示例记录作比较。改动等待时间，再让第二次只从窗口开始计时。看看图上少掉的时间去了哪里。',[
    R('后来等待',0,18,9,'分'),toggle('第二次计时','全程记录/只记窗口'),toggle('服务','同一事项/换一事项')
  ],([v,k,z])=>{
    const q=k?0:v;
    return [bg()+tabs(2,z,['同一事项','换一事项'])+r(2,i=>at(16,66+52*i,tag(30,15,i?'改进后':'原先',61)+
      b(70,0,11*(i?q:12),24,teal,3)+b(70+11*(i?q:12),0,44,24,ochre,3)+tag(163,43,'计 '+((i?q:12)+4)+' 分钟',159)))+
      bar(0,v,0,18,181,28,160)+tap(1,1-k,pill(276,181,k?'只记窗口':'统计等待',129)),
      '原先等 12 分钟，后来等 '+v+' 分钟。窗口均为 4 分钟。'+(k?'第二条图只画了窗口。':''),
      (k||z?'先统一事项和计时起点再比较。':'同口径样本显示全程'+(v===12?'用时相同。':v<12?'减少 '+(12-v)+' 分钟。':'增加 '+(v-12)+' 分钟。'))+'个别样本不能代替所有人的情况。'];
  });
  make(175,'promise','六个人分一盒笔','海报写六支，六人各需一支。拖动盒里的实际数量，点开包装逐人分发。试着把海报也改成真实数量。',[
    R('盒中实有',1,8,4,'支'),toggle('打开盒子','未打开/分给大家',1),toggle('宣传','写六支/按实标注')
  ],([v,k,z])=>{
    const adv=z?v:6,need=Math.max(0,6-v);
    return [bg()+tap(2,1-z,memo(9,12,103,70,milk)+tag(60,39,'海报',93)+tag(60,68,adv+' 支',82,red,18))+
      tap(1,1-k,at(133,17,b(0,0,213,59,navy,5)+(k?r(v,i=>at(14+i*26,9,b(0,0,8,36,gold,1)+p('M0 36L4 44L8 36Z',milk))):tag(107,34,'点击开盒',156,paper))))+
      r(6,i=>at(30+i*60,141,meet(0,0,blue,1.08)+sign(17,1,jade,k&&i<v)))+bar(0,v,1,8,178),
      (k?'发给 '+Math.min(6,v)+' 人，缺 '+need+' 支，多 '+Math.max(0,v-6)+' 支。':'还未开盒，先读海报。'),
      (adv===v?'标注和实际相符。':'宣传和实际不符，可能误导购买并影响信誉。')+(need?'按实际数量，这一盒不够六人分。':'按实际数量，每人都能领到一支。')];
  });
  classify(176,'exchange','古道上的货物和技艺','看档案写的是运送物品，还是有人传授和学习做法。',['货物往来','文化交流'],['运货清单','传授技艺的笔记'],['学会外地织法','茶叶运到集市'],[1,0],['另一地的织法传到村里，有学习过程的记录。','清单能说明运输物品，还不能单独证明学会了技艺。']);
  make(177,'street','人行横道在学校哪一边','简图上北下南。点站牌或人行横道，左右拖动校门的位置，再把图上的相对位置写进说明。',[
    R('校门格',1,7,3,'格'),toggle('出行','步行/乘车')
  ],([v,k])=>{
    const x=28+38*v,f=k?6:2;
    return [bg()+grass(8,12,344,80)+road(9,98,342)+l(30,13,30,62,ink,2)+arrow(30,39,24,-90)+tag(30,82,'北',32)+
      drag(0,house(x,87,coral,1.18),38)+tap(1,0,r(6,i=>b(89,95+5*i,30,3,paper,0))+tag(104,148,'人行横道',120,k?ink:jade))+
      tap(1,1,coach(256,120,.78)+tag(256,148,'车站',90,k?jade:ink))+
      bar(0,v,1,7,180,66,228),
      (k?'车站':'人行横道')+'位于校门'+(v===f?'正南方。':f<v?'西南侧。':'东南侧。'),
      '给位置配图，要写清参照物和方向。'+(k?'乘车一栏可画车站和候车。':'步行一栏可画学校附近的人行横道。')];
  });
  make(178,'self-check','这次练哪一步','小乔能按图找零件，但常把接口接松。沿着装配图找出停住的一步。换一种练习方法，再看哪一步有了变化。',[
    R('装配进度',1,3,2,'步'),toggle('准备','照旧/多练找件/练接口对齐')
  ],([v,k])=>{
    const y=k===2?90:120,x=256-66*(v-1),done=k===2&&v===3;
    return [bg()+tabs(1,k,['照旧','多练找件','练接口对齐'])+
      b(31,65,95,50,jade,5)+b(120,79,49,22,ochre,2)+l(129,90,326,90,navy,1,'4 3')+
      drag(0,at(x,y,p('M0-26H97V26H0V12H44V-12H0Z',blue,navy,2)),-66)+
      bar(0,v,1,3,178),
      '已找到合适的零件，'+(v<3?'正在对接。':done?'接口吻合。':'接口偏离。'),
      '先写长处，再指出卡住的具体步骤。'+(done?'针对接口的练习有了效果。':'若总是接不牢，可以练习对齐再连接。')];
  });
  make(179,'mobile-office','窗口来了八次，能办成几件','居民反映工作日白天不便到场。假设八次服务各有一位居民要来，其中六人只在傍晚有空，另外两人只在白天有空。调换时段后核对匹配的机会数。',[
    R('改到傍晚',0,8,0,'次'),toggle('安排顺序','优先有夜间需要者/倒过来安排'),toggle('资料','只看次数/查看需求',1)
  ],([v,k,z])=>{
    const night=i=>(k?7-i:i)<v,ok=i=>night(i)===(i<6),count=Array.from({length:8},(_,i)=>ok(i)).filter(Boolean).length;
    return [bg()+tag(45,38,'有空',72)+tag(45,95,'时段',72)+tag(45,139,'相合',72)+
      r(8,i=>tap(0,k?8-i:i+1,at(99+33*i,35,pin(0,0,z?i<6?'晚':'日':'?',z&&i<6?navy:ochre)+
      pin(0,55,night(i)?'晚':'日',night(i)?navy:ochre)+lamp(0,99,z&&ok(i)))))+bar(0,v,0,8,176),
      '总共设点八次。'+(z?'按本例，时间匹配 '+count+' 次。':'目前只有时段资料。'),
      '先听居民说实际困难，再核对调整记录。即使时间匹配，还要查受理或办结记录，才能说明办成几件。'];
  });
  make(180,'checklist','空白是没做，还是没记','点四天中的某一天，切换已完成、明确未完成和未记录。拖动核对进度，分别清点能确认和不能确认的天数。',[
    R('读到第',1,4,4,'天'),...Array.from({length:4},(_,i)=>toggle('第'+(i+1)+'天','未记录/已完成/明确未完成',i===3?0:1))
  ],([v,...states])=>{
    const count=q=>states.slice(0,v).filter(x=>x===q).length;
    return [bg()+r(4,i=>tap(i+1,(states[i]+1)%3,at(47+89*i,81,memo(-40,-60,80,115,i>=v?sky:paper)+
      tag(0,-31,'第 '+(i+1)+' 天',74)+tag(0,10,i>=v?'·':['？','✓','×'][states[i]],66,[navy,jade,red][states[i]],30)+
      tag(0,42,i>=v?'…':names('未记录/已完成/未完成')[states[i]],76))))+
      bar(0,v,1,4,174,47,267),
      '已读 '+v+' 天。完成 '+count(1)+' 天，明确未完成 '+count(2)+' 天，未记录 '+count(0)+' 天。',
      count(0)?'未记录的日子不能直接认定做完了，也不能认定没做。':'已读部分每天都有明确记录，按记录清点。'];
  });
  make(181,'score','照顾同伴和如实记录能兼顾吗','朋友希望给自己班多记一分。按比赛记录校对比分，再点下方按钮选择帮助。看看公正和关爱怎样同时体现。',[
    R('甲班登记',2,6,5,'分'),toggle('帮助','暂无/帮助整理错题')
  ],([v,k])=>[bg()+b(15,12,330,95,navy,8)+r(2,i=>at(90+180*i,55,tag(0,-18,letter(i)+'班',86,paper)+
      tag(0,34,i?5:v,104,i?paper:gold,43)))+tag(180,74,'∶',65,paper,30)+
      r(2,i=>tag(90+180*i,131,'原记录 '+(i?5:4)+' 分',163))+
      bar(0,v,2,6,175,29,152)+tap(1,1-k,pill(275,173,k?'帮忙整理错题':'选择帮助',142)),
      '甲班登记与原记录相差 '+Math.abs(v-4)+' 分。'+(k?'另约时间帮助整理错题。':''),
      (v===4?'如实记录，标准一致。':'应先按共同标准把甲班登记改回四分。')+'愿意帮助同伴可以另想办法，无须改动成绩。']);
  scene(182,'volunteer','复盘一次志愿活动','说清自己感到高兴之外，找证据说明服务效果或学到的合作方法。',['读报','整理图书'],[
    ['为老人读报','询问听众感受','知道是否听清'],['共同整理','分区后互相查','练习了协作']
  ],['本人的心情不能代替听众的反馈。','互相核对是具体合作行为，能给自评提供依据。']);
  make(183,'water','小水滴流向哪里','点水闸打开通往秧苗或牛的水路，再拖动水滴，看哪些生命和水有联系。图里只跟踪去向，不比较需水量。',[
    toggle('田边水闸','关田边闸/开田边闸',1),toggle('草地水闸','关草地闸/开草地闸'),R('水滴进度',0,100,60,'%',5)
  ],([a,h,n])=>{
    const droplet=(x,y)=>at(x,y,p('M0-11Q-11 0-7 6Q0 14 7 6Q11 0 0-11Z',blue,navy,1));
    const cow=at(287,113,b(-31,-23,59,28,ivory,7,ochre)+r(2,i=>l(-20+i*37,3,-20+i*37,15,ochre,6))+d(-28,-15,13,milk,ink)+d(-31,-18,2,ink)+d(4,-14,8,ochre)+l(-36,-24,-42,-32,ink,2));
    return [bg()+grass(19,75,322,77)+d(180,38,31,blue)+tag(180,43,'水源',60,paper)+
      r(2,i=>{
        const open=i?h:a,s=i?1:-1,t=Math.min(open?100:26,n)/100;
        return tap(i,1-open,l(180+s*25,50,180+s*106,90,open?blue:'#8da3a8',7)+
          l(180+s*47,50,180+s*47,79,open?teal:red,6)+droplet(180+s*(25+81*t),50+40*t)+
          tag(180+s*109,37,i?'牛饮水':'秧苗吸水',106));
      })+
      r(3,i=>at(43+32*i,128,p('M0 0V-32M0-6Q-20-19-12-22M0-16Q4-35 14-28','none',jade,3)))+cow+
      bar(2,n,0,100,178),
      '开了 '+(a+h)+' 道闸，水滴已到达 '+(n===100?a+h:0)+' 处。',
      '秧苗的根吸收水，牛也要饮水。爱护同一处水源，能帮助不同的生命。'];
  });
  dual(184,'family','把大家庭比喻读完整','选择比喻中的对应关系，再看共同需要和具体需要怎样并存。',['对应关系','生活需要'],[
    ['大家庭','中华民族','家庭成员','各民族'],['共同需要','安定生活','具体需要','尊重不同习俗']
  ],['各民族共同组成中华民族。','重视大家共同的需要，也可以照顾不同成员的具体需要。']);
  make(185,'interview','让采访里的愿望回到时间线上','先看球场建成时的采访，再拖到遮阳棚施工和建成的日期。切换采访时间，看看同一句话能不能沿用。',[
    R('现场进度',0,2,0,'步'),toggle('记录日期','第一次采访/最后一次采访')
  ],([v,k])=>[bg()+grass(10,51,340,101)+b(31,70,153,65,teal,3,paper,2)+l(108,70,108,135,paper,2)+d(108,103,15,'none',paper,2)+
    meet(261,141,navy,1.21)+meet(301,141,orange,1.33)+speech(232,27,219,k?'遮阳棚也建好了。':'还盼着能遮阳。')+
    (v?r(2,i=>l(203+128*i,72,203+128*i,145,ochre,4)):'')+(v===2?p('M190 79L216 59H319L342 79Z',red,ochre):'')+
    bar(0,v,0,2,178),
    '现场为'+names('球场已建成/遮阳棚施工中/遮阳棚已建成')[v]+'。'+(k?'读最后一次采访。':'读第一次采访。'),
    '第一次采访时能确认球场建好了，遮阳棚还是新期待。'+(v===2?'后来实现了，需要加上日期。':'后来的记录不能倒填成当时就有的成果。')]);
  return labs;
})();
