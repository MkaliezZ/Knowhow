// Offline civics models. All numbers belong to classroom examples.
const civics875Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,tree,person,card}=projectLabKit('civics875');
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
    "civics.achievement-in-use",
    "civics.adapting-to-teaching-style",
    "civics.area-and-population-table",
    "civics.authority-vs-system",
    "civics.care-and-commitment",
    "civics.care-for-life-and-everyday-work",
    "civics.choose-a-learning-method-for-a-question",
    "civics.choose-second-use-by-remaining-feature",
    "civics.civil-promises-evidence",
    "civics.class-role-learning",
    "civics.classify-forest-benefits-from-products-and-shared-environment",
    "civics.classify-joint-project-panels-by-type-and-reporting-window",
    "civics.coexistence-different-interests",
    "civics.common-action-alignment",
    "civics.common-values-in-practice",
    "civics.community-and-dream",
    "civics.community-emergency-cooperation",
    "civics.compare-a-service-benefit-and-a-volunteer-learning-outcome",
    "civics.compare-historical-exchange-with-modern-global-production",
    "civics.compare-output-and-foreign-trade-as-different-indicators",
    "civics.compare-partners-gains-in-a-joint-project",
    "civics.compare-proposals-to-preserve-a-shared-environment",
    "civics.connect-a-family-maxim-to-a-repeated-household-practice",
    "civics.connect-a-shared-place-to-different-moments-of-growing-up",
    "civics.connect-local-landscape-to-a-livelihood",
    "civics.connect-two-learning-places-to-what-each-actually-taught",
    "civics.constitutional-contents",
    "civics.consultation-versus-decision",
    "civics.criminal-law-study-question",
    "civics.development-goals-continuity",
    "civics.development-opportunity-conditions",
    "civics.dignity-versus-applause",
    "civics.distinguish-a-guiding-status-statement-from-a-dated-visit-record",
    "civics.distinguish-a-potential-warning-from-a-recorded-incident",
    "civics.distinguish-a-public-place-from-a-shared-facility",
    "civics.distinguish-a-right-to-report-from-the-duty-of-staff-observing-signs-of-harm",
    "civics.distinguish-central-and-local-scope-of-state-agencies",
    "civics.distinguish-coordinating-child-protection-from-carrying-out-a-departmental-task",
    "civics.distinguish-cultural-practice-from-a-modern-achievement",
    "civics.distinguish-forgiveness-from-permission-to-repeat-a-harmful-action",
    "civics.distinguish-founding-from-representative-institutions",
    "civics.distinguish-personal-water-actions-from-public-water-features",
    "civics.distinguish-price-signals-and-public-coordination",
    "civics.distinguish-rural-contracting-from-special-economic-zones",
    "civics.distinguish-the-seller-age-check-from-the-ban-on-sales-to-minors",
    "civics.distinguish-time-on-task-from-repeated-checks-in-a-work-record",
    "civics.draft-and-adoption",
    "civics.dream-or-immediate-task",
    "civics.duty-source",
    "civics.education-and-culture",
    "civics.ethnic-regional-autonomy-institutions",
    "civics.event-and-interpretation",
    "civics.exchanges-and-help",
    "civics.expanding-contact-circles",
    "civics.explain-whom-a-public-order-arrangement-protects",
    "civics.explain-why-one-learning-method-fit-and-what-should-change-in-a-new-task",
    "civics.family-time-notes",
    "civics.five-four-six-lower-advice-match",
    "civics.five-four-six-lower-album-angle",
    "civics.five-four-six-lower-basic-right",
    "civics.five-four-six-lower-coordinate-cases",
    "civics.five-four-six-lower-media-roles",
    "civics.five-four-six-lower-protection-map",
    "civics.five-four-six-lower-reciprocal-actions",
    "civics.five-four-six-lower-response-columns",
    "civics.five-four-six-lower-shared-special",
    "civics.five-four-six-lower-territory-scale",
    "civics.five-four-six-lower-treaty-order",
    "civics.fivefour4-class-keep-one-experience-and-feeling-with-the-right-group",
    "civics.fivefour4-class-separate-shared-preparation-and-fair-competition",
    "civics.forms-of-contact",
    "civics.global-classroom-fact-lesson",
    "civics.global-classroom-public-project",
    "civics.global-classroom-purpose-effect",
    "civics.global-classroom-separate-scale",
    "civics.global-classroom-shared-loss",
    "civics.global-classroom-stocks-emissions",
    "civics.global-classroom-un-roles",
    "civics.governance-scale",
    "civics.heritage-and-practice",
    "civics.heritage-conduct",
    "civics.hosting-and-visits",
    "civics.identify-income-by-its-basis",
    "civics.identify-public-missions-from-evidence",
    "civics.judge-contribution-not-title",
    "civics.keep-the-denominator-and-reported-period-when-sharing-a-civic-technology-result",
    "civics.landscape-pair",
    "civics.law-and-moral-comment",
    "civics.learning-bridge-to-aspiration",
    "civics.local-product-water",
    "civics.locate-package-fields-by-question",
    "civics.match-a-child-protection-measure-to-the-setting-and-responsible-party",
    "civics.match-a-students-observed-strength-to-a-specific-learning-role",
    "civics.match-an-online-service-to-an-observable-result",
    "civics.match-public-documents-and-interviews-to-research-questions"
  ];
  const make=(n,key,title,guide,controls,view,verify='核对记录')=>{
    const id=ids[n];
    if(!id||labs[id])throw Error('Invalid civics assignment '+n);
    lab(id,title,'civics-875-'+key+'-'+n,guide,controls,verify,view);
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
  make(0,'journey','同一段路，能早到多久','拖时间轴，让两趟列车同时出发。比较它们各用几格到站。再切到空间站，给成果选一条能说清用途的说明。图中时间为假设。',[
    R('观察时刻',0,8,4,'格'),toggle('画面','出行/空间站'),toggle('说明','节约路上时间/提供空间研究条件/颜色很好看')
  ],([v,k,h],show)=>{
    const dx=n=>56+248*Math.min(1,v/n),a=(v*45-40)*Math.PI/180;
    const orbit=b(6,6,348,147,navy,8)+r(22,i=>d(21+i*49%316,16+i*43%126,i%4?.9:1.8,ivory))+
      d(181,81,42,blue,teal,2)+at(181,81,p('M-34-16Q-22-32-3-24L0-4L25 5L14 25H4L-5 4L-27 2Z',mint),1,10*v)+
      '<ellipse cx="181" cy="81" rx="111" ry="55" fill="none" stroke="#ddd" stroke-dasharray="4 4"/>'+
      tap(0,(v+1)%9,at(181+111*Math.cos(a),81+55*Math.sin(a),b(-41,-5,82,10,paper,4,ink)+b(-28,-13,15,26,gold,2,navy)+b(13,-13,15,26,gold,2,navy)+b(-6,-17,12,34,ivory,3,ink),.82,12));
    const scene=bg(sky)+r(2,i=>{const y=57+79*i,n=i?4:8;return rail(48,y,264)+flag(312,y,coral,.75)+tag(198,y-39,(i?'乙 · 高铁':'甲 · 原车')+' · '+n+' 格',150,ink,14)+
      drag(0,train(dx(n),y,.75),248/n)})+l(56,13,56,151,navy,1,'2 5');
    return [(k?orbit:scene)+bar(0,v,0,8,179,56,248),k?'观察空间站在轨道上的位置。这里的轨道和周期只作示意。':'第 '+v+' 格。'+(v<4?'都在路上。':v<8?'高铁已经到站，原车还在路上。':'两车都已到站。'),
      (k===h?'这条说明回答了用途。':'这条说明和画面没对上。')+(k?'空间站提供空间研究条件。':'同样的路程从 8 格减为 4 格，少用一半时间。')];
  },'核对用途');
  const lessonSteps=(n,key,title,context,rows)=>{
    const opts=rows.map(x=>x[0]),ways=rows.map(x=>x[2]);
    make(n,key,title,context+' 点情境牌选择要做的事，换一种做法，拖动进度走到结束，再看原来的问题解决了没有。',[
      C('情境',opts),C('尝试',ways,1),R('进度',0,3,2,'步')
    ],([v,k,h],show)=>{
      const [name,need,act,gain,why]=rows[v],ok=k===v,match=h===3&&ok;
      const x=60+75*h,y=h===3?(match?116:146):126;
      return [bg()+pick(0,v,opts,22)+r(3,i=>l(60+i*75,126,135+i*75,i===2?(ok?116:146):126,h>i?jade:'#9ab6b2',6))+
        r(4,i=>tap(2,i,d(60+i*75,i===3?(ok?116:146):126,9,i<=h?teal:paper,ink,1.5)))+
        tap(1,1-k,speech(110,60,144,ways[k]))+drag(2,meet(x,y,navy,.8),75)+
        pill(64,155,need,118)+pill(281,59,h===3?ok?gain:'还没解决':'目标',125,h===3&&!ok?red:jade)+bar(2,h,0,3,178,60,225),
        name+'，要解决的是“'+need+'”。'+(h===3?match?'在这次演练里已经做到。':'这次只做了“'+ways[k]+'”。':'正在试“'+ways[k]+'”。'),
        '用“'+act+'”争取做到“'+gain+'”。'+why];
    },'回看这一轮');
  };
  lessonSteps(1,'lesson','同一双手，两种上课方法','课堂风格变了，带去的准备能一样吗？',[
    ['讨论课','交流想法','准备一个问题','打开话题','也给同伴留回答时间。'],['示范课','学会步骤','跟着分步做','完成操作','每做一步对照一次动作。']
  ]);
  make(2,'units','数小人，还是量地块','点右上角的房子换一块地图。拖动方框，分别读出框内人口和面积。最后给正在写的栏目配单位。每格代表 1 平方千米，每个点代表 1 人。',[
    R('框住的列数',1,6,4,'列'),toggle('示意村庄','甲地/乙地'),toggle('栏目','人口/土地面积'),toggle('单位','人/平方千米')
  ],([h,k,z,u],show)=>{
    const a=[3,4,2,7,6,5],t=total(a.slice(0,h))*(1+k);
    return [bg()+r(6,i=>tap(0,i+1,b(13+i*44,38,44,100,i<h?mint:paper,1,teal)+l(13+i*44,88,57+i*44,88,teal,1)+r(a[i]*(k+1),j=>d(21+i*44+j%4*9,53+21*Math.floor(j/4)+(j>7?8:0),3.6,navy))))+
      tag(146,23,'每列 2 格 · 每个点 1 人',260)+l(13+h*44,31,13+h*44,145,ochre,3)+grip(13+44*h,91,0,44)+
      tap(1,1-k,house(319,76,k?teal:ochre,.81))+tag(319,98,k?'乙地':'甲地',66)+pill(319,126,(z?h*2:t)+(u?' 平方千米':' 人'),74,z===u?jade:red)+bar(0,h,1,6,172,57,220),
      '框内有 '+t+' 个点、'+(h*2)+' 格。当前填写“'+(z?'土地面积':'人口')+'”。',
      (z===u?'单位相符。':'这两个栏目量的是不同的东西。')+'人口为 '+t+' 人，面积为 '+h*2+' 平方千米。'];
  });
  const hall=(x,y,c=navy,z=1)=>at(x,y,p('M-49-46L0-70 49-46Z',c)+d(0,-54,6,gold)+b(-45,-44,90,6,c,0)+
    r(5,i=>b(-40+i*18,-38,8,31,ivory,0,c,1.5))+b(-45,-7,90,4,c,0)+b(-50,-3,100,5,c,1),z);
  make(3,'institution','会议地点和制度名称是一回事吗','从代表到大会，再查看制度说明。把取景框拉大，观察方框围住的是一个机关还是整套制度。给展签选择准确的名字。',[
    R('取景层次',0,2,1,'层'),toggle('展签','人大代表/人民代表大会/人民代表大会制度',2)
  ],([v,k],show)=>{
    const labels=['人大代表','人民代表大会','人民代表大会制度'];
    return [bg()+b(10,16,315,128,paper,8)+r(4,i=>meet(40+i*33,97,i?blue:jade,1.16))+hall(248,106,navy,.95)+
      arrow(154,80,42)+tag(90,129,'代表',60)+tag(253,129,'国家权力机关',122)+tag(155,31,'组织和运行的制度安排',266,navy,15)+
      b([19,188,10][v],[43,39,16][v],[42,119,315][v],[63,102,128][v],'none',4,ochre,3)+
      r(3,i=>tap(0,i,pin([40,276,308][i],[43,47,18][i],i+1,i===v?ochre:navy)))+bar(0,v,0,2,177,40,268),
      '框内对应'+['参加会议的代表','国家权力机关','包括机关在内的制度安排'][v]+'。选中的展签是“'+labels[k]+'”。',
      (k===v?'展签和取景层次相符。':'换到“'+labels[v]+'”。')+'人民代表大会是国家权力机关。人民代表大会制度是我国的根本政治制度。'];
  },'核对展签');
  const exchange=(n,key,title,question,setting,actors,events,actions,endings,why)=>{
    make(n,key,title,question+' 点两个人物换场景。选择回应，再拖动进度到最后，看原先的问题有没有得到解决。',[
      C('事情',events),C('采取的行动',actions,1),R('回放',0,4,2,'步')
    ],([a,k,h],show)=>{
      const last=h===4,ok=k===a,x=64+23*h,col=last?(ok?jade:red):navy;
      return [bg()+b(7,9,346,139,setting?sky:milk,7)+(setting?tree(318,123,1.28)+b(7,125,346,30,mint,4):b(9,123,342,31,'#c78c64',3))+
        r(2,i=>tap(0,i,at(i?263:61,115,meet(0,0,i?ochre:navy,1.36)+b(-24,-40,48,43,'transparent',1)+tag(0,29,actors[i],88,ink,15))))+
        speech(82,38,142,events[a],paper,ink)+speech(258,38,160,actions[k],paper,col)+
        drag(2,at(x+22,105,p('M-15-10H14V10H-15Z',ivory,ink,1)+p('M-14-9L0 1L12-9','none',ink,1.4)),23)+
        (last?face(178,66,ok?0:2,ok?gold:rose):'')+bar(2,h,0,4,178),
        events[a]+'，尝试“'+actions[k]+'”。'+(last?ok?endings[a]:'回应没有解决眼前的事。':'回放到第 '+h+' 步。'),
        events[a]+'时，'+actions[a]+'。'+why[a]];
    },'再看双方');
  };
  exchange(4,'virtue','同学正在等什么','帮助同伴和履行承诺，分别看哪件事？',0,['我','同伴'],['同伴有困难','答应还书'],['先问需要什么','按期归还'],['先弄清了需要。','借书约定兑现了。'],['关心他人要了解实际需要。','守信要看是否践行了承诺。']);
  make(5,'care','谁的生活有了变化','分别安排家人陪伴和通道清扫。试着只做其中一件，看看画面哪一边发生了变化。两处都完成以后，分别说说谁得到了帮助。',[
    toggle('陪伴','尚未到场/陪伴孩子'),R('通道清扫',0,6,2,'段'),toggle('观察','幼儿/居民')
  ],([k,h,z],show)=>{
    return [bg()+tap(0,1-k,b(6,8,160,140,milk,7,z?paper:jade,2)+house(86,81,ochre,1.14)+meet(71,115,blue,.78)+(k?meet(106,115,jade,1.33):'')+
      tag(86,140,k?'有了陪伴':'等待陪伴',133))+b(177,8,177,140,sky,7,z?jade:paper,2)+
      b(189,78,152,33,paper,4)+r(6,i=>tap(1,i+1,b(190+i*25,79,23,31,i<h?mint:ivory,2)+(i<h?'':at(201+i*25,95,p('M-7-3L4-8L8 4L-3 8Z',ochre)))))+
      drag(1,at(190+h*25,95,l(-16,-32,0,0,navy,3)+p('M-8 8L-4-2L4-2L9 8Z',orange)),25)+
      meet(276,70,navy,.94)+tag(264,139,'整洁 '+h+' 段',156)+bar(1,h,0,6,177,190,150)+pill(88,176,z?'看居民':'看幼儿',140),
      z?'通道还有 '+(6-h)+' 段待清扫。':'孩子'+(k?'有家人陪伴。':'还在等待家人。'),
      z?'清洁员的劳动能让居民使用的通道更整洁。':'家人的照护让孩子得到陪伴。看谁受益、哪里变了。'];
  });
  lessonSteps(6,'library','同一本书，两个问题','遇到生词，又想把书送回原位，先找谁或什么？',[
    ['读到生词','弄懂词义','查词典','读懂句子','向词典查这个词在句中的意思。'],['归还图书','确认架位','请教管理员','正确归架','馆内位置要看本馆的编号。']
  ]);
  make(7,'reuse','旧物还保留哪些用处','点开纸盒检查底部，翻转旧纸看背面。试放文具或者试写一行草稿。改变物品状况，看看原先的用处是否还合适。',[
    toggle('物品','纸盒/旧纸'),toggle('检查结果','还能利用/条件改变'),R('试用进度',0,4,2,'步')
  ],([k,z,h],show)=>{

    const box=b(83,87,155,61,'#bc8754',6,ink)+p('M83 87L113 48H263L238 87Z','#88532c',navy,1)+p('M238 87L263 48V107L238 148Z','#da9663',ink,1)+
      (z?b(138,119,49,30,pale,1)+l(135,116,189,115,ink,2,'3 4'):'')+
      drag(2,at(171,40+8*h+9*(z&&h===4),r(3,i=>b(-23+i*17,0,11,68,[coral,teal,gold][i],1,ink)+p('M'+(-23+i*17)+' 0l5-9 6 9Z',milk,ink,1))),13,true)+
      b(86,88,150,z?28:57,'#bc8754',1);
    const paperUse=b(70,18,218,132,ivory,6,navy)+r(5,i=>l(85,44+i*21,269,44+i*21,'#b6d4de',1.4))+(z?r(5,i=>p('M86 '+(39+i*21)+'q15-20 37 0t28 0t24-3t37 4t46-1','none',blue,2)):'')+
      r(h,i=>p('M'+(90+i*39)+' 78q9-20 18-5t22-2','none',red,2))+drag(2,at(91+h*39,77,p('M0 0L7-18L17-9Z',gold,ink,1)+p('M7-18L38-49L48-39L17-9Z',teal,navy,1)),39);
    return [bg()+tap(1,1-z,k?paperUse:box)+pill(180,19,k?(z?'背面已写满':'背面空白'):(z?'盒底破损':'盒底完好'),135,z?red:jade)+bar(2,h,0,4,179),
      k?(z?'旧纸两面都有字。':'背面还有空白。'):(z?'纸盒底部出现破洞。':'纸盒保持原有结构。'),
      (z?'直接再用不合适。':'现在可以再用。')+(k?'写草稿需要空白面。':'要放文具，就得先确认底部能承托。')];
  },'检验再用条件');
  const calendar=(x,y,n,h,c=ivory)=>memo(x-19,y-23,38,46,c)+tag(x,y-3,n,33,ink,13)+tag(x,y+16,h,35,navy,13);
  make(8,'promise','周三没开，本周答复了','用同一把时间尺，先按每天检查借阅角，再按每周检查意见箱。把周三的记录换成空白，分清没有做到和没有记录。',[
    R('核到星期',1,5,3,''),toggle('对照约定','每天开放/本周答复'),toggle('周三记录','未开放/缺记录/已开放')
  ],([v,k,z],show)=>{
    const labels=k?['收件','整理','讨论','已回','归档']:['开','开',['未开','待查','开'][z],'开','开'];
    return [bg()+pick(1,k,['借阅角 · 每天','意见箱 · 每周'])+r(5,i=>tap(0,i+1,calendar(40+i*70,89,'周'+'一二三四五'[i],i<v?labels[i]:'…',i>=v?paper:k&&i===3?mint:!k&&i===2&&z!==2?rose:milk)))+
      (k?l(22,133,338,133,jade,4):r(5,i=>l(22+i*70,133,58+i*70,133,navy,4)))+bar(0,v,1,5,171,40,280),
      k?'核到第 '+v+' 天，'+(v>=4?'看见一条答复。':'还没有见到答复。'):'已查看 '+v+' 天，开放 '+(v-Number(v>=3&&z!==2))+' 天。',
      k?v>=4?'周四已经答复。按周检查，无须每天都有答复。':'一周还没看完，继续查后面的记录。':v>=3&&z!==2?z?'周三情况待查，空白不等于没开。':'周三未开，未完全做到每天开放。':v<5?'已看过的日子符合约定。后面还需核对。':'这五个上课日每天都开放了。'];
  });
  make(9,'library-duty','整理之后能少翻几本','试着把图书移到按颜色标记的架位。点要找的书，再看同学需要翻查几本。把观察对象换成整理员，找出练习了什么。',[
    R('整理进度',0,6,3,'本'),R('要找第',1,6,4,'号'),toggle('视角','借书同学/整理同学')
  ],([v,n,k],show)=>{
    const raw=[5,2,4,1,6,3],left=raw.filter(q=>q>v),tries=n<=v?1:left.indexOf(n)+1;
    const spine=(x,y,i)=>tap(1,i,b(x-19,y,38,41,[jade,blue,ochre][Math.floor((i-1)/2)],3,i===n?gold:paper,i===n?4:1)+tag(x,y+25,i,29,paper,18));
    return [bg()+r(6,i=>{const x=45+i*54;return b(x-22,20,44,50,paper,3,teal)+tag(x,49,i+1,40)+
      (v>i?spine(x,25,i+1):'')+(i<left.length?spine(x,100,left[i]):'')})+
      b(15,70,330,9,'#99633e',2)+b(15,142,330,9,'#99633e',2)+bar(0,v,0,6,179,18,324),
      '上排已按号放好 '+v+' 本。下排从左起查。'+(k?'已做过 '+v+' 次分类归位。':'找到 '+n+' 号需查看 '+tries+' 本。'),
      k?'整理员在练习识别标记、按类别归位。':'架位明确能方便同学查找。这里假设知道书号，已经归位的书可以直接取。'];
  });
  make(10,'grove','林地里的两条线索','从林地里挑选观察证据。点掉树冠再补回来，给地面相同数量的雨滴，分开记录能看见的林产品与环境作用。只是课堂模型。',[
    R('林木格数',0,6,4,'格'),R('落雨',1,6,5,'格'),toggle('追踪','林产品/水的去向',1)
  ],([n,v,k],show)=>{
    const stored=Math.min(n,v);
    return [bg(sky)+b(6,90,348,70,'#c99964',6)+b(6,86,348,17,'#91bc6a',4)+
      r(6,i=>tap(0,i<n?i:i+1,b(9+58*i,49,51,107,'transparent',1)+
        (i<n?tree(34+58*i,95,1.14)+at(34+58*i,95,p('M-13 23L1 0L11 19M0 1V32','none',ochre,2)):'')+
        (k?(i<v?at(34+58*i,22,p('M0-14Q-16 9 0 9Q16 9 0-14Z',blue))+(i<n?d(34+58*i,141,10,sky,blue,1):arrow(12+58*i,87,41,0,blue)):''):
        i<n?b(16+i*58,125,35,19,ochre,7,ink)+d(44+i*58,134,8,ivory,ochre,2):'')))+bar(0,n,0,6,179),
      k?'每个有树的格子示意留住一滴。留下 '+stored+' 滴，沿表面流走 '+(v-stored)+' 滴。':'圆木图标表示可举例的林产品，不能据此估算木材产量。',
      k?'涵养水源是一种环境作用。真实情况还取决于土壤、降水和坡度。':'木材可以用于生产生活。换到水的去向看另一种作用。'];
  });
  const cash=(x,y,n,c)=>r(n,i=>at(x,y-i*6,b(-24,-7,48,8,c,3,paper)+l(-16,-5,-12,-5,paper,2)));
  make(11,'trades','都是金额，能放在一列里吗','两港之间一条线记录投资，一条记录进出口。改变箭头两端的数字，试着只保留一条记录。找出哪一类金额的说明会失去依据。',[
    R('投资额',1,10,5,'格'),R('进出口额',1,10,8,'格'),toggle('公开记录','两类都有/只给投资/只给贸易')
  ],([a,v,k],show)=>{
    const port=(x,s)=>b(x-48,11,96,122,mint,7)+house(x,86,ochre,1.12)+pill(x,116,s,80);
    return [bg(sky)+port(60,'甲港')+port(300,'乙港')+
      (k!==2?drag(0,l(108,45,239,45,jade,2+a)+p('M235 33L254 45L235 57Z',jade)+tag(180,27,'投资 '+a,126),11):tag(180,50,'投资待查',128))+
      (k!==1?drag(1,l(119,93,239,93,blue,2+v)+p('M125 81L106 93L125 105ZM235 81L254 93L235 105Z',blue)+tag(180,122,'贸易 '+v,126),11):tag(180,100,'贸易待查',128))+
      bar(0,a,1,10,170,22,135)+bar(1,v,1,10,170,202,135),
      (k===2?'未提供投资额。':'投资额 '+a+' 格。')+(k===1?'未提供贸易额。':'进出口额 '+v+' 格。'),
      '投资反映资金往来，进出口额反映商品交易。单位相同也不能把一种金额当作另一种。空白项不能写成零。'];
  });
  make(12,'reading-room','一间教室里既能讨论又能读书吗','拖动折叠隔板，改变静读区和讨论区的座位。人数变化后再试一次。两边都能坐下时，检查是否仍需约定说话的范围。',[
    R('静读区座位',1,7,3,'席'),R('读书',1,6,4,'人'),R('讨论',1,6,3,'人')
  ],([v,a,h],show)=>{
    const x=20+40*v,gap=Math.max(0,a-v),other=Math.max(0,h+v-8);
    return [bg()+b(20,8,320,145,sky,5)+b(20,8,v*40,145,milk,4)+
      r(8,i=>tap(0,Math.min(7,i+1),at(40+40*i,115,b(-16,-22,32,28,i<v?ochre:blue,4)+
        (i<v?i<a?meet(0,-27,jade,1)+book(0,-6,.45):'':i>=8-h?meet(0,-27,blue,1)+d(4,-77,9,paper,blue):''))))+
      l(x,15,x,149,ink,6)+grip(x,90,0,40)+pill(85,139,'静读 · '+v+' 席',125,ochre)+pill(277,139,'讨论 · '+(8-v)+' 席',125,blue)+bar(0,v,1,7,179,60,240),
      '静读区缺 '+gap+' 席，讨论区缺 '+other+' 席。',
      a+h>8?'合计超过 8 席，单靠移动隔板无法满足。可另找时段。':gap||other?'把有空位的一边让出几席，再检查两边。':'两边都能坐下，还要约定讨论音量和活动范围。'];
  },'检查两边');
  make(13,'mobile-library','书屋开到哪里去','甲地住户分散，乙地集中。拖动流动书屋的位置，再换成固定书屋。比较两地哪些住户进入服务范围。图中只考虑直线距离。',[
    toggle('地点','甲地/乙地'),toggle('方式','流动书屋/固定场馆'),R('停车位置',0,10,4,'格'),R('服务半径',1,4,2,'格')
  ],([k,z,h,w],show)=>{
    const a=k?[3,4,5,6,7]:[0,2,5,8,10],v=z?5:h,x=i=>36+i*28,ok=i=>Math.abs(i-v)<=w,count=a.filter(ok).length;
    return [bg()+b(x(Math.max(0,v-w))-13,11,28*(Math.min(10,v+w)-Math.max(0,v-w))+26,145,mint,9)+
      r(5,i=>tap(2,a[i],house(x(a[i]),54,ok(a[i])?jade:ochre,.59)+lamp(x(a[i]),72,ok(a[i]))))+
      road(12,132,336)+(z?house(176,137,blue,.9):drag(2,coach(x(h),139,.88),28))+bar(2,h,0,10,180,36,280),
      '共 5 户，当前有 '+count+' 户在范围内。'+(z?'固定场馆不随停车点移动。':'可移动书屋到另一站。'),
      '两地都在提供文化服务。住户分散时可以分站服务，集中时可以比较固定场馆的覆盖。只凭一站还不能评价全天效果。'];
  },'比较两地');
  make(14,'roundtable','四次发言机会','把四次发言分给两组。再让双方出现不同想法，点桌面切换处理办法。是否都能表达和是否友好商量，分别要看什么？',[
    R('甲发言',0,4,3,'次'),toggle('分歧时','互相听完/只听甲组/暂停协商')
  ],([v,k],show)=>{

    return [bg()+meet(46,89,navy,1.4)+meet(314,89,ochre,1.4)+tag(46,113,'甲组',59)+tag(314,113,'乙组',59)+
      tap(1,(k+1)%3,b(86,48,188,98,'#d7ac7c',38,navy,2)+pill(180,74,['商量办法','只听甲组','暂停协商'][k],135))+
      r(4,i=>tap(0,i+1,pin(119+41*i,115,i+1,i<v?navy:ochre)))+
      r(2,i=>speech(90+i*181,23,132,(i?4-v:v)+' 次发言',paper,i?ochre:navy))+bar(0,v,0,4,179),
      '甲 '+v+' 次，乙 '+(4-v)+' 次。'+(k===1&&v<4?'乙得到发言机会，意见却没有被听取。':'试换一种处理分歧的办法。'),
      (v===4||v===0?'有一方没有机会发言。':'双方都有发言机会。')+(k?'还没看到完整的友好协商。':'双方愿意互相聆听。')+'分配机会可用来讨论公平，友好协商可用来讨论和平。'];
  });
  make(15,'teams','哪些人一起完成这件事','小禾与两组同伴都有联系。换一份活动约定，点亮要参与的人。看两组共同需要和各自想做的事情。',[
    toggle('约定','互助学习/共同创作'),toggle('邀请','班级伙伴/两边伙伴/社团伙伴',1),R('活动进度',0,3,2,'步')
  ],([k,z,h],show)=>{
    const on=i=>z===1||z===i*2,present=on(k);
    return [bg()+r(2,i=>b(7+174*i,9,172,136,i===k?mint:paper,6)+tag(94+173*i,33,i?'社团':'班级',144)+
      tap(1,i*2,r(3,j=>meet(39+38*j+204*i,107,on(i)?[jade,blue,ochre][j]:'#9da7ab',1.13)))+
      (i===k&&h===3&&present?i?r(3,j=>b(215+36*j,114,34,21,[coral,jade,navy][j],5)):r(3,j=>book(36+43*j,124,.48)):'') )+
      tap(1,1,meet(180,94,red,1.33)+pill(180,122,'小禾',62,navy))+bar(2,h,0,3,178),
      '小禾参加两个集体。'+(present?h===3?'本组活动完成。':'这份约定的同伴已到。':'还没有邀请这项活动的同伴。'),
      k?'社团成员希望共同完成作品。':'班级同学约好互相学习、共同进步。'];
  });
  const workFlow=(n,key,title,ask,steps,workers,signs,why)=>{
    make(n,key,title,ask+' 切换两个岗位，点流程上的一站，再试试看省去这一环会缺什么。',[
      R('走到第几站',1,3,2,'站'),C('观察岗位',workers),toggle('这一站','完成/缺失')
    ],([q,k,z],show)=>{
      const now=q-1,personAt=steps[now][1],x=i=>61+119*i;
      return [bg()+r(3,i=>tap(0,i+1,b(x(i)-53,9,106,134,i===now?milk:paper,5,i===now?ochre:'#a7c8c0',2)+
        tag(x(i),34,steps[i][0],97)+meet(x(i)-23,98,steps[i][1]?navy:jade,1.1)+
        (steps[i][1]===k?d(x(i)-23,70,28,'none',gold,2.7):'')+
        lamp(x(i)+25,75,i<now||i===now&&!z)+pill(x(i),122,workers[steps[i][1]],95,steps[i][1]?navy:jade)))+
        r(2,i=>arrow(x(i)+49,77,21,0,i<now?jade:navy))+bar(0,q,1,3,177,61,238),
        steps[now][0]+'由'+workers[personAt]+'负责。'+(z?'缺少这一站，无法确认“'+steps[now][2]+'”。':'这一站可查“'+steps[now][2]+'”。'),
        workers[k]+'在图中负责'+steps.filter(x=>x[1]===k).map(x=>x[0]).join('、')+'。'+signs[k]+'。'+why];
    },'核对分工');
  };
  workFlow(16,'desk','从队尾到办理窗口','把服务流程走一遍。',
    [['现场引导',0,'指引牌'],['核验记录',1,'办理单'],['安排办理',1,'办结记录']],['志愿者','经办人员'],['协助找对窗口','承担正式办理职责'],'指路不能替代核验。');
  make(17,'guide','问路的人和带路的人','学生带访客去找书。点要去的书架，拖动路标，再让访客沿图走一遍。切到讲解者一边，看这次能记录哪一种收获。',[
    R('目标书架',1,3,2,'号'),R('标记指向',1,3,3,'号'),R('到达进度',0,100,75,'%',5),toggle('看谁','访客/讲解者')
  ],([q,v,h,k],show)=>{
    const x=i=>82+100*(i-1),a=h/100,here=35+(x(v)-35)*a;
    return [bg()+r(3,i=>tap(0,i+1,b(x(i+1)-41,8,82,56,'#a77655',6,q===i+1?gold:paper,3)+b(x(i+1)-36,14,72,43,paper,5)+books(6,x(i+1)-34,56)+pin(x(i+1),36,i+1,q===i+1?jade:navy)))+
      l(35,125,x(v),87,jade,3,'5 4')+grip(x(v),87,1,100)+meet(here,128-38*a,navy,1)+
      tag(172,150,'找 '+q+' 号书架 · 指向 '+v+' 号',307)+bar(2,h,0,100,179),
      k?'讲解者完成了一次路线说明。':h<100?'访客还在途中。':v===q?'访客找到了目标书架。':'访客到错架位了。',
      k?'可记录一次表达练习，并根据访客走到的位置改进说明。':'要看访客是否找到了书，不能只数做了几次讲解。'];
  });
  make(18,'trade-route','一件器物，还是一道工序','沿路线逐站打开材料。比较外来器物和有地点、顺序的生产记录，对照两条结论各需要什么材料。',[
    toggle('材料','出土器物/分工记录'),R('读到第几站',1,3,2,'处'),toggle('想说明','跨地交流/跨地分工',1)
  ],([k,h,z],show)=>{
    const labels=k?['设计图','部件生产','成品组装']:['器物来源','途中待查','发现地点'];
    return [bg(sky)+p('M5 62L59 17L120 49L213 9L312 59L355 25V153H5Z','#bbd7ba')+
      p('M155 16L175 76L142 161','none',blue,9)+r(2,i=>l(59+i*123,95,182+i*123,95,i<h-1?navy:paper,4,k?'':'6 6'))+
      r(3,i=>tap(1,i+1,at(57+i*123,95,pin(0,0,i+1,i<h?navy:teal)+pill(0,40,i<h?labels[i]:'待开',101,i<h?jade:navy)+
        (i>=h?'':k?i===0?book(0,-38,.74):i===1?b(-19,-54,38,31,ivory,4,ink)+d(0,-39,10,blue):coach(0,-20,.84):i===1?tag(0,-23,'？',65,red,22):p('M-9-55L-6-46Q-22-26-10-19H10Q22-26 6-46L9-55Z',ochre,ink,1)))))+bar(1,h,1,3,179,57,246),
      '已看到 '+labels.slice(0,h).join('、')+'。',h<3?'继续查看其他地点的记录。':k?(z?'异地设计、生产和组装是分工的具体证据。':'记录还可深入到各地承担的工序。'):(z?'不能仅凭器物推出各地如何分工。':'不同地点的线索可以支持跨地交流，具体路线待查。')];
  });
  const compareChanges=(n,key,title,question,metrics,unit,insight,base=[6,6],start=[8,4])=>{
    make(n,key,title,question+' 拖动每张图的右端。比较同一项的前后记录，再遮住其中一项，找出不能下的结论。图中为假设记录。',[
      R(metrics[0]+'后值',1,10,start[0],unit[0]),R(metrics[1]+'后值',1,10,start[1],unit[1]),C('可查材料',['两项都有','只看'+metrics[0],'只看'+metrics[1]])
    ],([u,v,k],show)=>{
      const a=[u,v],ok=i=>!k||k===i+1,info=i=>!ok(i)?'待查':a[i]===base[i]?'不变':a[i]>base[i]?'增加':'减少';
      return [bg()+r(2,i=>{
        const x=92+176*i,c=i?navy:jade,y=t=>138-9*t;
        return b(x-84,7,168,149,paper,7)+tag(x,31,metrics[i]+' · '+unit[i],147)+r(3,j=>l(x-65,48+45*j,x+65,48+45*j,'#d4e5e1',1))+
          (ok(i)?l(x-43,y(base[i]),x+43,y(a[i]),c,4)+d(x-43,y(base[i]),7,c)+grip(x+43,y(a[i]),i,-9,true)+
          pill(x,153,base[i]+' → '+a[i]+' · '+info(i),144,c):tag(x,102,'没有记录',135,ochre))+
          bar(i,a[i],1,10,184,x-59,118);
      }),metrics.map((m,i)=>m+' '+info(i)).join('，')+'。',insight+(k?'被遮住的那一项仍要补证。':'两项可分别说明，不能用一条曲线代替另一条。')];
    },'评估两项记录');
  };
  compareChanges(19,'output','生产增加，贸易一定增加吗','试着让两个指标的方向不同。',['生产总值','进出口额'],['亿元','亿元'],'生产和对外贸易反映不同方面。');
  compareChanges(20,'benefit','开通以后双方都受益吗','甲希望方便通行，乙想促进交流。',['通行人次','交流场次'],['百人次','场'],'核对合作目标时，两方有各自的依据。数量还不能说明全部质量。');
  compareChanges(21,'joint','改造后，两类需要怎么查','一边看环境保护，一边看居民的出行。两项数值降低在这个例子里都意味着改善。',['污染记录','绕行用时'],['次','分'],'还要确认观察时段相同，并询问居民实际感受。',[7,5],[4,8]);
  exchange(22,'home','家训里的两个提醒','试着把珍惜物品和遵守约定分别放进一天的生活。',0,['我','家人'],['本子未用完','说好准时到'],['用完旧本','照约定赴约'],['旧纸页用上了。','没有让家人等。'],['节俭体现在珍惜还能用的东西。','诚信体现在说到做到。']);
  workFlow(23,'park','再去一次公园','比较跟队参加和自己当组织者时要做的事。',
    [['确定地点',0,'场地安排'],['认领任务',1,'任务记录'],['协调分工',0,'调整记录']],['组织者','参加者'],['还要照顾全队的安排','按商量好的安排参加'],'同一个人前后可以承担不同角色。');
  make(24,'slope-use','同样宽的一块地，坡度不同怎么办','上下拖动坡顶，把平地改成缓坡。点田块切换整片和分级两种画法。让田边小车移动，观察车身方向或每级平台的宽度。这里只比较地形示意。',[
    R('两端高度差',0,8,5,'格'),toggle('田块','整片/分级'),R('走到',0,100,53,'%')
  ],([v,k,h],show)=>{
    const rise=v*12,x=35+2.82*h,theta=-Math.atan(rise/282)*180/Math.PI,n=Math.min(3,Math.floor(h/25));
    const field=k?r(4,i=>b(35+70.5*i,146-(i+1)*rise/4,70.5,21+(i+1)*rise/4,'#a97946',0)+l(35+i*70.5,146-(i+1)*rise/4,105+i*70.5,146-(i+1)*rise/4,jade,6)):
      p('M35 146L317 '+(146-rise)+'V167H35Z','#a97946')+l(35,146,317,146-rise,jade,6);
    return [bg(sky)+tap(1,1-k,field)+tag(109,27,'高差 '+v+' 格',158)+
      (k?r(4,i=>r(4,j=>at(43+i*70.5+j*17,142-(i+1)*rise/4,p('M-3-9L0 0L4-8','none',jade,2))))+
        l(35+70.5*n,146-rise*(n+1)/4,105+70.5*n,146-rise*(n+1)/4,gold,5):
        drag(2,at(x,140-rise*h/100,coach(0,0,.71),1,theta),2.82))+
      l(317,50,317,146,navy,1.5,'3 5')+grip(317,146-rise,0,-12,true)+bar(2,h,0,100,184,35,282),
      k?'图中分成四段，每级相差 '+rnd(v/4)+' 格。高亮的是第 '+(n+1)+' 段。':'整片地的方向与水平线约差 '+rnd(-theta,1)+'°。',
      v===0?'地势平坦，图中不必分级，可联系机械化耕作。':'缓坡可联系梯田。是否适合耕作还需查当地条件，图中没有模拟施工和驾驶。'];
  });
  lessonSteps(25,'museum','从课堂走到博物馆','找出校内学会的方法和参观时用上的本领。',[
    ['在课堂','学习查资料','试用检索词','找到资料','记录方法和来源。'],['到博物馆','理解展品','读展签','说出展品特点','把看到的物件和说明对应起来。']
  ]);
  const drawer=(n,key,title,ask,folders,marks,cards,places,notes)=>{
    make(n,key,title,ask+' 点上方的材料条，左右拖动材料到抽屉口，再打开抽屉里的索引。检查归入这一类的理由。',[
      C('查看',cards),R('送到第几格',1,2,1,'格'),toggle('抽屉','合上/打开')
    ],([k,q,h],show)=>{
      const right=places[k],j=q-1,x=i=>94+172*i,ok=right===j;
      return [bg()+pick(0,k,cards,20)+b(9,88,342,103,'#865d40',6)+r(2,i=>tap(1,i+1,
        b(x(i)-80,93,160,92,i===j&&h?ivory:'#cb9366',4,navy)+pill(x(i),113,folders[i],145,i?navy:jade)+
        (h&&j===i?tag(x(i),157,marks[i],143,ink,15):b(x(i)-22,150,44,10,milk,4,navy))))+
        l(94,63,266,63,teal,4)+drag(1,at(x(j),62,b(-74,-16,148,32,gold,4,navy)+tag(-7,5,cards[k],113)+tag(60,5,'↔',23)),172),
        cards[k]+'放在“'+folders[j]+'”前。'+(h?'这一格查的是“'+marks[j]+'”。':'可以打开索引检查。'),
        (ok?'放对了。':'这条材料应放到“'+folders[right]+'”。')+notes[k]];
    },'核对归档');
  };
  drawer(26,'chapters','宪法目录的两个入口','把权利和机构分开查。',['第二章','第三章'],['公民基本权利义务','国家机构'],['受教育权','国务院'],[0,1],['要查公民有哪些基本权利和义务。','这是国家机构的名称。']);
  const scroll=(n,key,title,question,points,labels,conclusions,why)=>{
    make(n,key,title,question+' 拖动进度条逐份打开材料。选择结论，核对到这一步已有的材料是否足够。',[
      R('打开到',1,points.length,1,'份'),C('想说明',labels,1)
    ],([v,q],show)=>{
      const w=300/(points.length-1),x=i=>30+i*w,idx=conclusions[q],state=v>idx;
      return [bg()+r(points.length,i=>tap(0,i+1,b(7+i*346/points.length,10,342/points.length-3,100,i===v-1?milk:paper,7,i===v-1?ochre:teal,1.5)+
        at(5+(i+.5)*346/points.length,0,tag(0,34,points[i][0],315/points.length,navy,15)+
          (i<v?tag(0,62,points[i][1],311/points.length)+tag(0,88,points[i][2],313/points.length,jade,15):stamp(0,72,'未开',-7)))))+
        r(points.length,i=>tap(0,i+1,pin(x(i),136,i+1,i<v?jade:navy)))+bar(0,v,1,points.length,176,30,300),
        '新看到“'+points[v-1][1]+' · '+points[v-1][2]+'”。想核对的是“'+labels[q]+'”。',
        (state?'第 '+(idx+1)+' 份提供了对应依据。':'当前还不能确定，继续打开后面的材料。')+why[q]];
    },'核对依据');
  };
  scroll(27,'consultation','建议书和决定书','政协的协商建言能代替有权机关作决定吗？',
    [['协商','政协会议','形成建议'],['办理','相关国家机关','依法决定']],['提出建议','正式决定'],[0,1],['建议书反映协商建言。','另查有权机关依法作出的决定。']);
  lessonSteps(28,'annals','哪一种资料回答得上','把活动介绍中的两个问题拆开。',[
    ['何时发生','核对日期','翻年表','定位时间','年表有助于确定先后。'],['怎样发生','弄清经过','查史料记录','整理过程','还要比对不同记录。']
  ]);
  make(29,'goals','两期目标中重复了什么','左右拖动后期目标卡，让两张卡的中线对齐。点上方两个项目逐项对照。切换早期材料的第二行，试一试还能不能断言哪项是新增的。',[
    R('重合程度',0,100,47,'%'),toggle('早期第二行','待查/明确未列入'),toggle('比对','机会/质量')
  ],([h,z,k],show)=>{
    const x=269-1.8*h,opts=['教育机会','教学质量'],u=i=>i?z?'未列入':'待查':'教育机会';
    return [bg()+pick(2,k,opts,21)+memo(11,50,157,45)+tag(89,79,'早期 · '+u(k),144)+
      l(89,95,x,111,h===100?jade:ochre,2.6,'3 3')+
      drag(0,at(x,132,b(-78,-20,157,40,sky,6,blue,1.5)+tag(0,6,'后期 · '+opts[k],144,navy,15)),-1.8)+
      (h===100?pill(263,86,!k?'延续':z?'新增':'证据不足',143,k&&!z?ochre:jade):'')+bar(0,h,0,100,179),
      '对齐进度 '+h+'%。'+(k?'质量一项，早期资料'+(z?'明确未列入。':'要补查。'):'机会一项，两期都能看到相同目标。'),
      k?z?'就这两份完整清单，可以说后一期新增了质量要求。':'原材料未查到不代表原来没有，暂不能判为新增。':'教育机会是两期之间延续的目标。'];
  });
  make(30,'vacancy','招募通知贴出以后','分别改变对外招募的名额和个人练习次数。想象招募要求出示三次讲解记录，看是没有机会、准备不够，还是两者均已具备。',[
    R('名额',0,5,2,'个'),R('练习次数',0,5,1,'次')
  ],([a,h],show)=>{
    return [bg()+memo(11,14,159,125)+memo(188,14,161,125,paper)+tag(90,42,'招募通知',136)+tag(269,42,'个人准备',137)+
      r(5,i=>tap(0,i+1,meet(32+i*29,104,i<a?blue:'#cbd3d6',1.03))+tap(1,i+1,b(201+i*28,58,24,47,i<h?jade:sky,3)+tag(213+i*28,86,i+1,21,i<h?paper:ink)))+
      l(283,54,283,111,red,2,'4 3')+tag(90,127,'有 '+a+' 个席位',132)+tag(269,127,'已完成 '+h+' 次',133)+
      bar(0,a,0,5,175,25,132)+bar(1,h,0,5,175,202,132),
      (a?'存在报名机会。':'本轮没有名额。')+(h>=3?'达到模拟练习要求。':'还差 '+(3-h)+' 次练习。'),
      '名额来自外部，准备程度看自己的记录。'+(a&&h>=3?'可以报名，是否入选还要看结果。':'两者不能相互代替。')];
  });
  make(31,'practice','掌声变了，练习记录会变吗','给演讲者增加练习次数，再单独改变观众反馈。比较屏幕上保留下来的练习和台下的掌声。',[
    R('练习',0,7,5,'次'),R('鼓掌人数',0,6,1,'人')
  ],([n,q],show)=>{
    return [bg()+b(8,12,342,84,milk,8)+meet(71,83,blue,1.4)+stand(140,52,'练习 '+n+' 次',82)+
      r(7,i=>tap(0,i+1,b(187+i*22,25,18,56,i<n?teal:paper,3)+tag(196+i*22,60,i+1,16,i<n?paper:ink)))+
      r(6,i=>tap(1,i+1,at(44+i*54,153,meet(0,0,i<q?navy:'#acb7be',1.1)+(i<q?l(-10,-12,0,-25,orange,5)+l(10,-12,0,-25,orange,5)+l(14,-33,22,-39,ochre,2):''))))+
      bar(1,q,0,6,181,44,270),
      '台下 '+q+' 人鼓掌。台上保有 '+n+' 次练习记录。','掌声是外部反应。可以珍惜鼓励，也可以从实际付出看自己的努力。'];
  });
  drawer(32,'sources','文件表述和一次走访','区分制度表述和现场记录。',['制度材料','考察材料'],['文件如何表述','做了哪些事'],['指导地位','市场走访'],[0,1],['重要表述要回到原文核对。','一项行动不能单独证明文件里的定位。']);
  drawer(33,'stairs','台阶旁的两张纸','看看两句话写在什么时候、为了什么。',['提醒牌','情况登记'],['提醒留意','发生过什么'],['注意台阶','曾有人绊倒'],[0,1],['提醒不等于事情已经发生。','记录要核实时间和地点。']);
  make(34,'amenity','公园里少了一张长椅','拖动图中长椅或指示牌，把它移走后看整处场所是否还在。换到另一地点，比较场所与其中一件设施。',[
    toggle('场所','公园/车站'),R('移开设施',0,100,25,'%'),toggle('描述','整个场所/其中一件')
  ],([k,h,z],show)=>{
    const y=97;
    return [bg(sky)+(k?road(9,128,340)+coach(91,136,1.44)+house(299,113,blue,1.7):grass(8,92,344)+tree(57,106,1.7)+tree(288,123,1.89)+meet(108,127,navy,1.15))+
      (h===100?tap(1,0,pill(182,60,'放回原处',114)):drag(1,at(185+1.08*h,y,k?stand(0,-36,'出口 →',89):b(-34,-11,68,12,ochre,2)+b(-32,-34,64,14,ochre,3)+l(-27,-24,-27,23,ink,4)+l(27,-24,27,23,ink,4)),1.08))+
      bar(1,h,0,100,179),
      (h===100?'设施暂时移走。':'试着把设施拖到最右端。')+'画面是'+(k?'候车的车站。':'游憩的公园。'),
      (z?k?'指示牌':'长椅':k?'车站':'公园')+(z?'是其中的设施。':'是公共场所。')+'把设施拿走，场所仍然存在。'];
  });
  const reader=(n,key,title,prompt,people,caseLabel,stages,why)=>{
    make(n,key,title,prompt+' 点身份换一位主角，拖到材料中不同位置。只保留动作开头，看看能否判断整句的意思。',[
      C('对象',people),R('打开材料',1,3,1,'段'),toggle('句子末尾','原句/和另一条交换')
    ],([a,h,z],show)=>{
      const parts=stages[a].slice(),source=stages[1-a];
      if(z)parts[2]=source[2];
      return [bg()+pick(0,a,people)+memo(12,52,336,104)+tag(180,76,caseLabel,316)+
        r(3,i=>tap(1,i+1,pill(70+i*110,113,i<h?parts[i]:'…',103,i>=h?'#728492':i===2&&show&&z?red:navy)))+
        l(22,144,338,144,teal,2)+grip(70+110*(h-1),144,1,110)+tag(180,186,'可见 '+h+' 段',180),
        people[a]+' · '+parts.slice(0,h).join('，')+(h<3?'……':'。'),
        (h<3?'先把条件和末尾一起读全。':z?'末尾来自另一条，不能直接接上。':'整句对应这条材料。')+why[a]];
    },'检查完整语句');
  };
  reader(35,'report','把身份和发现条件读全','按教材的两段材料辨认关键词。',['公众','相关单位工作人员'],'教材情境 · 发现疑似侵害',
    [['任何组织或个人','发现情况','有权反映'],['密切接触未成年人','工作中发现','应立即报告']],
    ['这里读的是公众有权反映。','这里指密切接触未成年人的单位工作人员在工作中发现的情形。']);
  const levels=(n,key,title,ask,locals,facts)=>{
    const options=['国务院',locals[0],locals[1]];
    make(n,key,title,ask+' 点击三块区域中的一块，再将观察范围从全国缩到省或县。看哪几块同时亮起。这里只示意包含关系。',[
      R('要查的层级',0,2,1,'级'),C('对照机关',options),toggle('所在位置','甲县/乙县')
    ],([v,k,z],show)=>{
      const area=['全国','本省','本县'];
      return [bg()+b(12,10,207,144,v?paper:mint,7,navy,2)+tag(111,33,'全国',128)+
        b(21,44,129,99,v===2?paper:mint,6,jade,2)+tag(85,65,'示意省',106)+
        r(2,i=>tap(2,i,b(27+i*61,76,55,59,v===2&&i===z?gold:v<=1?mint:sky,4,navy)+tag(54+i*61,113,i?'乙县':'甲县',49)))+
        b(158,44,53,99,v?paper:mint,5,teal)+tag(184,101,'外省',46)+
        r(3,i=>tap(1,i,pill(290,30+i*50,options[i],124,i===k?jade:navy)))+
        bar(0,v,0,2,177,35,163)+tag(288,182,'查'+area[v],128),
        '正在查'+area[v]+'，选中'+options[k]+'。'+(v===2?'本县在图中指'+(z?'乙县':'甲县')+'。':''),
        (v===k?'层级相符。':'选中的机关对应'+area[k]+'。')+facts];
    },'对照职权范围');
  };
  levels(36,'province','省里的决定覆盖哪里','从省政府和国务院的层级说起。',['省政府','县政府'],'省政府是地方政府，不能把一省范围写成全国。');
  workFlow(37,'coordination','谁负责统筹，谁负责经办','读一份关爱服务的模拟记录。',
    [['协调分工',0,'任务分配'],['办理服务',1,'服务清单'],['跟踪督促',0,'督促记录']],['协调方','经办部门'],['要检查落实情况','具体办理服务'],'岗位不同，留下的记录也不同。');
  make(38,'paper-train','传习和通车要分两条线看','点画面换到剪纸传习或高铁开通，移动进度。为看到的活动选择合适资料，观察哪一条说明能用。',[
    toggle('画面','剪纸/高铁'),R('展开进度',0,100,60,'%',5),toggle('附上','传习记录/通车记录')
  ],([k,h,v],show)=>{
    const rosette=(x,y,z)=>at(x,y,r(8,i=>at(0,0,p('M0 0Q-33-26 0-58Q33-26 0 0Z M0-18Q-13-31 0-40Q13-31 0-18Z',coral).replace('<path ','<path fill-rule="evenodd" '),1,i*45))+d(0,0,9,gold),z);
    return [bg()+tap(0,1-k,k?b(9,8,342,145,sky,7)+house(283,87,ochre,.95)+rail(15,112,325)+r(4,i=>tree(37+i*44,90,.95))+drag(1,train(61+2.37*h,110,.94),2.37):
      b(9,8,342,145,ivory,7)+rosette(180,80,1.07)+r(2,i=>rosette(180+(i?1:-1)*h*1.06,80,.84)))+bar(1,h,0,100,180),
      k?'画面演示列车行驶。什么时候开通还要查资料。':'花样慢慢分开，画面不能单独说明传授经过。',
      (k===v?'附的材料方向合适。':'应换到另一类资料。')+(k?'介绍新成就可核对线路和通车记录。':'介绍传统文化可查谁教谁学、怎样传承。')];
  });
  make(39,'agreement','一句对不起以后','同伴把借来的书损坏了。分别决定是否听取说明和是否商量补救，再把日历调到约定的那天。两种决定会带来哪些不同？',[
    toggle('回应','暂不回应/听完并接受道歉',1),toggle('补救约定','未商量/约好补好后归还'),R('第几天',1,5,2,'天')
  ],([a,k,h],show)=>{
    const restored=k&&h>=4;
    return [bg()+tap(0,1-a,speech(85,32,149,'对不起'))+tap(0,1-a,speech(267,32,165,a?'我听明白了':'……'))+
      meet(57,131,blue,1.38)+meet(302,131,jade,1.38)+tap(1,1-k,book(173,108,1.37)+
      (restored?stamp(187,100,'修补',-10):p('M190 78L179 94L203 100L174 114L190 139','none',red,3)))+
      bar(2,h,1,5,177,38,284)+tag(179,159,k?'约好第 4 天补好归还':'还没约定补救',245),
      (a?'已经接受道歉。':'还没有回应。')+(restored?'按约修补好了。':k?'已约好补救。':'书仍有破损。'),
      '愿意倾听是一种态度。'+(k?'约定补救能让问题继续得到处理。':'接受道歉也可以提出合理补救，守约要求仍在。')];
  });
  scroll(40,'early-history','两份纪念材料，哪一年','沿年代顺序核对事件。',
    [['1949 年','开国大典','新中国成立'],['1954 年','一届全国人大一次会议','制度正式确立']],['新中国成立','人大制度正式确立'],[0,1],
    ['开国大典对应 1949 年。','1954 年第一届全国人民代表大会第一次会议是另一件事。']);
  make(41,'water-service','水龙头和处理设施各改变什么','关小空放的水龙头，观察浪费的水量。再改变另一条污水管道接入处理设施的比例，比较两个指标。水流和数量均为假设。',[
    R('空放水量',0,6,5,'格'),R('进入处理设施',0,8,3,'格')
  ],([v,h],show)=>{
    return [bg()+b(11,9,153,147,paper,8)+b(175,9,175,147,sky,8)+
      p('M24 55H104V82','none',navy,13)+l(65,34,65,49,teal,6)+l(30,34,130,34,ochre,5)+grip(30+16*v,34,0,16)+
      r(v,i=>d(85+7*i,101+7*(i%2),3,blue))+tag(88,139,'空放 '+v+' 格',130)+
      house(266,72,teal,1.04)+r(8,i=>tap(1,i+1,b(186+19*i,86,16,21,i<h?jade:ochre,3)))+
      tag(260,139,'未接入 '+(8-h)+' 格',152)+bar(0,v,0,6,181,29,115)+bar(1,h,0,8,181,197,129),
      '水龙头空放 '+v+' 格。另有 8 格污水，接入 '+h+' 格。','关紧水龙头针对浪费。公共处理设施针对污染。接入量还不能证明处理效果。'];
  });
  make(42,'market','赶集时，哪个变化来自哪里','给集市里的摊主设定供给和需求。再点路口改变公共通道的开放情况。只看本例中模拟价格和通行条件怎样分别变化。',[
    R('商品份数',1,8,4,'份'),R('想买',1,8,6,'份'),toggle('公共安排','一条通道/两条通道')
  ],([a,h,k],show)=>{
    return [bg()+b(9,7,342,74,milk,6)+r(8,i=>tap(0,i+1,b(18+i*28,24,25,42,'#b68657',2)+(i<a?d(30+28*i,33,10,coral)+l(30+i*28,26,32+i*28,19,jade,3):'')))+
      tag(298,35,'模拟价格',100)+tag(298,61,a===h?'不动':a>h?'下行 ↓':'上行 ↑',96,red,17)+
      r(8,i=>tap(1,i+1,b(17+i*28,89,27,66,paper,3)+(i<h?meet(31+i*28,148,blue,1.07):'')))+
      tap(2,1-k,road(253,94,89)+(k?road(253,127,89):b(253,127,89,25,mint,4)))+
      bar(0,a,1,8,178,26,122)+bar(1,h,1,8,178,209,122),
      '想买 '+h+' 份，有 '+a+' 份。本例假定价格方向只看这两项。','价格反映供求信号。设置公共通道是另一类协调安排。实际价格还受其他条件影响。'];
  });
  drawer(43,'reform','把两条改革开放线索放回原处','看清发生在哪里、改变了什么。',['农村改革','对外开放'],['生产经营的变化','对外开放的试点'],['家庭承包','设置经济特区'],[0,1],['这是农村生产经营方式的变化。','这是对外开放的重要举措。']);
  reader(44,'shop','提示牌旁还有什么条件','按教材商店情境核对规则。',['年龄难判明','已知为未成年人'],'教材中的酒类零售情境',
    [['经营者','难判明年龄','按规定核验'],['经营者','已知未成年','不得销售']],['核验年龄是经营者的责任。','即使说代家长购买，也不能改变年龄事实。']);
  make(45,'inspection','做了多久，还是查了几遍','拖动工作记录的起止时间。点上方检查章调整核对遍数。保持用时不变，再试着增加检查次数。',[
    R('起始时刻',1,5,2,'分'),R('结束时刻',6,12,10,'分'),R('核对遍数',1,5,3,'遍')
  ],([a,h,v],show)=>{
    const x=i=>23+26*i;
    return [bg()+memo(10,11,340,141)+r(5,i=>tap(2,i+1,at(52+i*64,46,i<v?stamp(0,0,'第'+(i+1)+'遍',-6):b(-26,-15,52,30,paper,3,teal))))+
      r(13,i=>tap(i<6?0:1,i||1,l(x(i),113,x(i),125,navy,1.3)+tag(x(i),142,i,24)))+
      l(x(a),94,x(h),94,jade,8)+grip(x(a),94,0,26)+grip(x(h),94,1,26)+
      tag(180,184,'用时 '+(h-a)+' 分钟 · 复核 '+v+' 遍',318,navy,17),
      '第 '+a+' 分开始，到第 '+h+' 分结束。上面有 '+v+' 个章。','持续投入用时间说明，反复核对用次数说明。两种证据不能互相替代。'];
  });
  scroll(46,'draft','听到广播就算正式通过了吗','试着在不同阶段停下，给材料选一条能支持的结论。',
    [['讨论阶段','广播介绍草案','群众了解内容'],['正式表决','查阅会议文件','依法通过']],['了解草案','正式通过'],[0,1],
    ['当时听到的是草案内容。','要用正式会议记录核实通过情况。']);
  make(47,'tour','从一次试讲到长期愿望','点展柜里的三件展品选一个讲解主题。把准备、试讲、接收反馈分别排进日程。能用今天的记录证明什么？',[
    toggle('主题','展品来历/材料/制作方式'),R('今天的时间',0,6,3,'格'),R('准备占用',1,4,2,'格')
  ],([k,v,h],show)=>{
    const end=h+2,done=v>=end;
    return [bg()+r(3,i=>tap(0,i,b(10+114*i,8,109,87,i===k?milk:paper,7,i===k?ochre:sky)+at(65+114*i,59,
      i===0?book(0,-14,.74):i===1?d(0,-18,22,'#b67451',navy,2)+d(0,-21,9,milk):p('M-22-33L-13-26L-16 0H16L13-26L22-33Z',teal,navy,1.5))+
      tag(65+114*i,84,['来历','材料','制作方式'][i],100)))+
      r(6,i=>tap(1,i+1,b(10+i*57,108,54,43,i>=v?paper:i<h?mint:i<end?sky:milk,4,navy)+tag(37+i*57,135,i<h?'准备':i<end?'试讲':'反馈',49)))+
      bar(1,v,0,6,178,11,337),
      '今天用去 '+v+' 格时间。'+(v>end?'已有机会收集反馈。':done?'试讲完成，还没收集反馈。':'试讲还未完成。'),
      (done?'一次试讲是可以记录的具体行动。':'先为两格试讲留时间。')+'成为讲解员是长期愿望，还要反复学习和练习。'];
  });
  drawer(48,'duty','都做了好事，依据一样吗','给材料归档时要查清行动依据。',['法定义务','自愿善举'],['法律明确规定','主动提供帮助'],['依法纳税','主动为人指路'],[0,1],['按教材情境核对法定义务。','本例中是自愿帮助他人。']);
  const dayRole=(n,key,title,prompt,labels,roles,stories,results)=>{
    make(n,key,title,prompt+' 拖动同一位主角往返两处。点身份卡，再根据现场发生的事检验。',[
      R('人物位置',0,100,20,'%',5),C('当前身份',roles),toggle('记录','只看地点/展开行动')
    ],([v,k,h],show)=>{
      const j=v<36?0:v>64?1:-1,x=65+v*2.3;
      return [bg()+r(2,i=>tap(0,100*i,b(9+188*i,8,153,102,i?milk:sky,6)+tag(86+188*i,34,labels[i],141,navy,16)+
        (i?house(275,96,teal,.96):hall(87,96,navy,.74))))+road(9,109,342)+
        drag(0,meet(x,132,red,1.38),2.3)+r(2,i=>tap(1,i,pill(89+i*182,151,roles[i],160,i===k?jade:navy)))+
        bar(0,v,0,100,184,65,230),
        (j<0?'主角正在途中。':labels[j]+'。'+(h?stories[j]:'还未展示活动。')),
        j<0?'先走到一处活动地点。':!h?'只看地点，未必能确定当时在做什么。先展开行动。':(k===j?'行动和身份对应。':'这张身份卡更适合另一段经历。')+results[j]];
    },'核对当时的活动');
  };
  dayRole(49,'creator','同一个人的两个活动','当学生和进行文学创作，分别联系哪种权利？',['学校','家中书桌'],['学习者','创作者'],['在课堂中学习。','用业余时间写诗。'],['课堂学习联系受教育权。','文学创作联系文化权利。']);
  drawer(50,'autonomy','同叫自治，层级一样吗','核对教材中两类组织出现的范围。',['民族自治地方','村庄'],['本级人大和政府','村民委员会'],['自治机关','基层群众自治组织'],[0,1],['这里的自治机关是民族自治地方的人大和政府。','村民委员会是基层群众性自治组织。']);
  make(51,'thoughts','同一场演出，两种心情','点台下的两位同学，试着给他们交换心里的想法。场景没有变，还能从同一张舞台照片判断每个人的心情吗？',[
    toggle('听谁','甲/乙'),toggle('心里话','保留/互换'),R('幕布打开',0,100,60,'%')
  ],([k,z,v],show)=>{
    const worry=k!==z,width=151-1.5*v;
    return [bg()+b(17,8,326,108,navy,5)+d(180,49,28,milk)+b(18,95,324,20,'#bd8151',2)+
      drag(2,b(17,9,width,91,coral,3),-1.5)+drag(2,b(343-width,9,width,91,coral,3),1.5)+
      speech(179,48,178,worry?'怕自己忘词':'正好练习一次')+
      r(2,i=>tap(0,i,face(65+i*231,128,k===i?i!==z?2:0:1,i===k?gold:ivory)+tag(106+i*149,135,i?'乙':'甲',35)))+
      bar(2,v,0,100,179),
      '同一场演出，'+(k?'乙':'甲')+'想到'+(worry?'可能忘词。':'这次能练习。'),
      (worry?'这种想法可能带来担心。':'这种想法可能带来期待。')+'了解实际感受，还要听本人怎么说。'];
  });
  exchange(52,'visits','来往中有哪一种帮助','先看活动做了什么，再说这次交往有什么作用。',1,['来访者','伙伴'],['一起看展','需要帮助'],['介绍家乡','帮助解决困难'],['互相多了一点了解。','困难得到处理。'],['共同参访可以增进了解。','实际提供帮助体现互助。']);
  dayRole(53,'community','从班级走向社区','交往范围扩大以后多了什么职责？',['班级','社区服务站'],['班干部','社区志愿者'],['帮助同学收齐阅读材料。','按约定时间到岗。'],['在班级中为同学服务。','志愿者也需要履行服务约定。']);
  make(54,'order','排队线和安静区各帮了谁','点圆点移动等候线，再换到阅览区。移动等候线和讨论位置，比较通道是否被挡住、发言位置是否落在静读区。',[
    R('等候线位置',0,6,3,'格'),R('讨论地点',0,6,5,'格'),toggle('关注谁','排队人/读者')
  ],([v,h,k],show)=>{
    const x=i=>40+44*i;
    return [bg()+b(14,8,332,69,k?paper:sky,5)+b(14,85,332,64,k?milk:paper,5)+
      b(22,13,55,58,navy,3)+tag(50,48,'入口',46,paper)+b(283,13,56,58,teal,3)+tag(311,48,'窗口',48,paper)+
      r(7,i=>tap(0,i,d(x(i),63,5,ivory,ink,1)))+drag(0,l(x(v),15,x(v),72,red,3,'4 3')+meet(x(v),66,ochre,1),44)+
      b(195,89,146,56,mint,3)+book(304,133,.46)+tag(241,144,'静读区',75,ink,13)+
      drag(1,speech(x(h),103,65,'讨论',paper,red),44)+bar(0,v,0,6,177,20,137)+bar(1,h,0,6,177,203,137),
      k?h>=4?'讨论标记进入静读区。':'讨论标记在静读区外。':v===0||v===6?'等候线压在出入口或办理窗口上。':'等候线在两者之间。',
      k?'安静区减少对读者的干扰。':'等候线要方便依次办理，也要给出入和办理留位置。'];
  });
  lessonSteps(55,'research','换一个问题还用同一招吗','想知道大家的想法和想查清一个日期，用的材料一样吗？',[
    ['了解意见','问合适的人','调整调查对象','得到相关回答','说清楚询问了哪些人。'],['核对日期','查原始资料','核对资料版本','确认日期','要看来源与版本。']
  ]);
  make(56,'household','早晚各有哪些事','拖动时钟从早晨走到傍晚。试着只跟踪一位家人，再将两个人的活动合起来。能只看一个时刻就说清一天吗？',[
    R('时钟',6,20,7,'时'),toggle('观察','甲/乙/两人',2)
  ],([h,z],show)=>{
    const slot=h===6?0:h===7?1:h===18?2:h===19?3:-1,plans=[['准备早餐','收拾餐桌','整理餐桌','辅导学习'],['整理房间','收好衣物','清点碗筷','整理书桌']];
    return [bg(h<17?sky:milk)+d(83,83,62,paper,navy,3)+
      r(12,i=>at(83,83,l(0,-49,0,-57,navy,2.5),1,30*i))+at(83,83,l(0,0,0,-39,red,5),1,h*30)+
      l(83,83,83,32,navy,3)+d(83,83,5,gold,navy)+pill(83,160,h+' 时',72)+
      r(2,i=>tap(1,i,at(253,50+i*65,b(-94,-30,186,60,paper,7)+meet(-68,23,i?blue:jade,1.1)+tag(13,-7,i?'乙':'甲',114)+tag(13,16,z!==i&&z!==2?'未查看':slot<0?'没有记录':plans[i][slot],121,navy,15))))+
      bar(0,h,6,20,179),
      '查看 '+h+' 时的记录。'+(slot<0?'没有这时的材料，不能断言在休息。':'换一个时刻，比较两人的分工。'),
      '示意日记只记了 6、7、18、19 时。要说清家人的忙碌，需要分时段、分人物观察。'];
  });
  drawer(57,'case','咨询单的附件放错了吗','只按题设判断材料和问题是否相关。',['网购商品问题','车辆受损'],['核对商品与订单','核对现场与车辆'],['购物订单','车辆现场记录'],[0,1],['先查所购商品的情况。','这份现场记录指向车辆问题。']);
  reader(58,'roles','同一件事，从两边说','把题设中的权利与相应任务联系起来。',['劳动','教育'],'一段经历的两个侧面',
    [['参加劳动','获得报酬','完成劳动任务'],['到校学习','接受教育','完成学习任务']],['劳动报酬和承担劳动任务要分两方面表述。','受教育的权利与学习任务指向同一个学习情境。']);
  drawer(59,'rights','看哪一件事受到影响','先看故事里遇到的困难发生在什么活动上。',['劳动权','受教育权'],['参加劳动的机会','就学的机会'],['求职遇到困难','上学遇到困难'],[0,1],['这里要查求职事实。','这里要查就学事实。']);
  workFlow(60,'government','一项服务有两种记录','跟着一项公共服务从安排走到落实。',
    [['统筹安排',0,'工作部署'],['联系服务点',1,'经办安排'],['提供服务',1,'办理记录']],['政府统筹','有关部门'],['从整体上组织协调','落实具体服务'],'看到安排还不能证明服务已经办完。');
  reader(61,'digital','学校和平台分别做了什么','把题设放在学校课堂和网络平台两个场景里看。',['学校','平台'],'同一名同学使用网络',
    [['面向学生','课堂学习','素养教育'],['面向用户','提供服务','落实保护']],['学校在开展网络素养教育。','平台提供服务时也应承担相应的保护责任。']);
  make(62,'lost','到哪一个服务点去问','点地图换到学校或公共场所。根据具体困难，移动问路标记，选一条能把需要说清楚的话。场景中的名字和场所都是虚构的。',[
    toggle('地图','学校/公共场所'),R('问路标记',1,3,2,'号'),toggle('想说','我找不到教室/我和家人走散了')
  ],([k,v,z],show)=>{
    const a=k?['展柜','休息椅','服务台人员']:['教师','公告栏','球场'],answer=k?3:1;
    return [bg()+tap(0,1-k,pill(183,21,k?'活动展厅':'学校教学楼',276))+r(3,i=>tap(1,i+1,b(13+115*i,46,105,81,milk,5,i+1===v?jade:paper,2)+
      at(65+115*i,98,i+1===answer?meet(0,0,blue,1.1):!k&&i===2?d(0,-23,15,orange,navy,1):b(-24,-36,48,30,sky,4,navy))+
      tag(65+115*i,119,a[i],98)))+
      r(3,i=>l(65+i*115,128,65+i*115,160,navy,1.4,'3 4'))+bar(1,v,1,3,160,65,230)+tag(180,193,'选中 '+a[v-1],250),
      (k?'与家人走散了。':'找不到教室。')+'现在对着“'+a[v-1]+'”的标记。',v!==answer?'本幅图能提供帮助的对象在“'+a[answer-1]+'”处。':k===z?'对象和需要都说清了。':'对照情境改一改自己的话。'];
  });
  make(63,'sides','同一活动，两面的记录','拖动转轴，翻到记录牌的另一面。换一个活动后检查两面是否仍在说同一件事。',[
    toggle('活动','接受教育/参加劳动'),R('翻转',0,180,55,'°',5),toggle('背面','原来配对/两组互换')
  ],([k,v,h],show)=>{
    const side=v>90,a=['接受教育','获得报酬'],z=['完成学习任务','完成劳动任务'],wid=Math.abs(Math.cos(v*Math.PI/180)),text=side?z[k^h]:a[k];
    return [bg()+l(180,8,180,149,navy,2,'4 4')+tag(56,33,'享有',82)+tag(304,33,'承担',82)+
      tap(1,side?0:180,at(180,86,'<g transform="scale('+Math.max(.02,wid)+' 1)">'+b(-125,-46,250,92,side?sky:milk,8,side?blue:ochre,2)+
      (wid>.3?tag(0,-12,side?'任务面':'权利面',175)+tag(0,23,text,208,navy,19):'')+'</g>'))+bar(1,v,0,180,177),
      (wid<=.3?'记录牌侧面对着我们，继续翻动。':'看到了“'+text+'”。')+'两面都要查。',
      (h?'背面串到了另一组。':'前后说的是同一活动。')+'这组的两面分别是“'+a[k]+'”和“'+z[k]+'”。'];
  },'检查两面');
  exchange(64,'repair','下次可以改哪一步','从失约或犯错的经历里找出下一步。',0,['我','同伴'],['原时间来不了','碰坏了作品'],['重新商量时间','一起动手修补'],['双方明确了新时间。','作品得到修补。'],['还要及时说明变动并履行新约定。','补救要针对实际影响。']);
  make(65,'access','大家都拿到了书，都能读吗','先按人数发书，再点书页换成大字版。题中最后一位读者需要大字版。分别检查公共安排和额外帮助。字号只作情境示意。',[
    R('图书发到',0,5,5,'人'),toggle('最后一本','普通版/大字版'),R('查看第',1,5,5,'位')
  ],([h,k,n],show)=>{
    const large=n===5&&k,read=h-(h===5&&!k?1:0),x=i=>38+71*i;
    return [bg()+r(5,i=>tap(2,i+1,b(x(i)-32,7,64,83,n===i+1?milk:paper,4,n===i+1?ochre:sky)+meet(x(i),53,i===4?blue:jade,1)+
      (i<h?book(x(i),62,i===4&&k?.81:.52):tag(x(i),78,'待发',48))))+
      tap(1,1-k,b(12,98,336,58,ivory,5,navy)+tag(180,136,n>h?'还未拿到':'看，云从山那边来了。',318,navy,n>h?15:large?26:13))+
      bar(0,h,0,5,181),
      '拿到书 '+h+' 人，按题设可阅读 '+read+' 人。','给每个人配书是共同安排。'+(h===5&&k?'提供大字版回应了不同需要。':'再查最后一位读者拿到的版本，不能只数本数。')];
  });
  levels(66,'county','县里的职权范围有多大','把县和省分别放入全国示意图。',['省政府','县政府'],'本县范围内的事项不能直接推到全国。');
  scroll(67,'convention','通过和签署各是哪一件事','对照《儿童权利公约》的两条记录。',
    [['1989 年','联合国大会','通过'],['1990 年','中国','签署']],['公约通过','中国签署'],[0,1],
    ['通过公约和一国签署公约要分开。','年份、主体和动作要配在一起。']);
  dayRole(68,'belonging','两次愉快的集体经历','把感受和当时做的事情放在一起。',['班级阅读角','合唱社团'],['班级成员','社团成员'],['大家一起整理了书架。','和同伴一起练习合唱。'],['书架整齐让故事中的同学有成就感。','参加合唱让故事中的同学感到快乐。']);
  make(69,'event','比赛开始前后，能一起做什么','拖动时刻，从两班一起布置场地，走到正式比赛。各自调整跑道上的进度，再试试替另一班完成比赛是否符合本例约定。',[
    R('时刻',0,10,3,'格'),toggle('分工','按各自赛道完成/替另一班完成'),R('每格前进',1,3,2,'段')
  ],([v,h,k],show)=>{
    const start=v>=4,step=Math.min(12,Math.max(0,v-4)*k);
    return [bg()+b(10,31,340,100,'#b9563d',4)+r(3,i=>l(18,38+43*i,341,38+43*i,paper,1.5,'6 5'))+
      r(2,i=>meet(start?58+20*step:135+i*78,77+i*44,i&&(!start||!h)?navy:jade,.95))+
      (!start?r(v+1,i=>flag(30+i*89,85,gold,.54)):l(301,34,301,126,gold,4))+
      tag(175,21,start?'比赛 · 两班分别完成':'准备 · 两班整理场地',316)+tag(175,153,start?(h?'甲替乙上场':'各自上场'):'共同分工',216)+bar(0,v,0,10,181),
      start?'按本例规则，比赛时两班分别完成。':'赛前两班一起整理场地。',
      start?h?'另一班没有独立完成约定的任务。':'两班按共同规则比赛。':'赛前互相帮忙与赛中公平竞争可以同时做到。'];
  });
  reader(70,'sharing','两地之间传递的是什么','看实物和技艺分别怎样跨地区流动。',['生产协作','技艺交流'],'两地联系材料',
    [['甲地提供零件','乙地组装','经济相互依存'],['甲地演示技艺','乙地学习','文化相互借鉴']],['不同地方承担生产环节。','还可以查双方怎样学习对方的技艺。']);
  make(71,'bag','第二天还会漏带吗','先回放昨天发生的事。点物品，把明天需要的三件东西放进书包。试着拉上拉链，再打开清单检查。',[
    toggle('课本','桌上/包里'),toggle('练习簿','桌上/包里',1),toggle('笔袋','桌上/包里',1),R('拉链',0,100,15,'%'),toggle('核对','看昨天记录/打开明天清单')
  ],([a,h,k,z,mode],show)=>{
    const v=[a,h,k],labels=['课本','练习簿','笔袋'],missing=labels.filter((_,i)=>!v[i]);
    return [bg()+b(154,17,195,134,navy,21)+b(166,35,171,104,sky,8)+
      r(3,i=>tap(i,1-v[i],at(v[i]?252:79,52+i*34,pill(0,0,labels[i],114,i===1?ochre:jade))))+
      b(165,22,173,9,ivory,3)+b(165,22,1.73*z,9,gold,3)+grip(165+1.73*z,26,3,1.73)+
      tag(75,22,mode?'待核物品':'昨天漏带课本',135,navy,14)+bar(3,z,0,100,178),
      mode?'明天还缺 '+(missing.join('、')||'0 件')+'。':'昨天漏带课本，这是经过。点物品模拟重新整理。',
      (missing.length?'拉上拉链也不能补上漏掉的物品。':'物品已经齐全。')+'由经历提炼的方法是出门前按清单逐一核对。'];
  },'检查书包');
  make(72,'levee','建成以后还要维护吗','在剖面上移动水位线，比较有无阻挡的课堂模型。切换记录查看设施的连续情况，再把水位恢复到原处。示意图不用于判断实际灾害风险。',[
    R('水面高度',1,8,5,'格'),toggle('示意设施','连续/存在空段/没有设施'),R('观察位置',1,6,3,'段')
  ],([v,k,h],show)=>{
    const level=140-12*v,barrier=k===2||k===1&&h===3?0:6,pass=v>barrier;
    return [bg(sky)+b(8,139,344,21,'#915d39',3)+r(6,i=>tap(2,i+1,b(15+i*55,10,51,27,i+1===h?milk:paper,3,teal)+tag(40+i*55,29,k===2||k===1&&i===2?'空':i+1,45)))+
      drag(0,b(8,level,204,140-level,blue,1)+l(9,level,174,level,gold,2),-12,true)+grip(55,level,0,-12,true)+
      (barrier?p('M140 140L168 68H187L218 140Z','#7e7e78',ink,1.3):'')+house(283,137,ochre,.93)+
      (pass?'<g opacity=".75">'+b(211,level,141,140-level,blue,1)+'</g>':'')+bar(2,h,1,6,180),
      '第 '+h+' 段，水面 '+v+' 格，阻挡高度 '+barrier+' 格。'+(pass?'超过。':'未超过。'),
      '设施建成发挥作用，还要保持连续并做好日常维护。各段仅作独立比较，没有模拟真实水流。'];
  });
  make(73,'waste','计划减量，后来真的减少了吗','改变收集天数和袋数。把两期总量换成平均每天的袋数，再判断“每天少一袋”的计划有没有达到。设每袋一样大、参加人数相同。',[
    R('后来观察',1,6,4,'天'),R('后来收集',0,24,10,'袋'),toggle('口径','只比总量/平均每天')
  ],([days,q,k],show)=>{
    const per=q/days,before=k?3:9,after=k?per:q;
    const row=(i,n,h)=>at(14,12+82*i,b(0,0,332,75,paper,8)+tag(74,22,(i?'后来':'原先')+' · '+h+' 天',133)+
      r(n,j=>at(14+j%12*15,40+18*Math.floor(j/12),p('M-5-3L-2-6L-5-10H5L2-6L5-3V6H-5Z',i?jade:ochre)))+
      pill(259,44,rnd(i?after:before)+(k?' 袋/天':' 袋'),134,i?jade:navy));
    return [bg()+row(0,9,3)+row(1,q,days)+bar(1,q,0,24,184),
      '计划从每天 3 袋降到每天 2 袋以内。'+(k?'后期平均每天 '+rnd(per)+' 袋。':'两期总量为 9 袋和 '+q+' 袋。'),
      (days!==3&&!k?'天数不一样，先换算每天的袋数。':per<=2?'达到了计划。':per<3?'每天有所减少，但还不到一袋。':'没有实现减量。')+'计划书说明目的，效果还要查同口径记录。'];
  });
  make(74,'reach','涉及地方多，人数就更多吗','用四块区域练习读统计图，点区域加入或移出统计。改变甲区人数，再比较地区数与人数的变化。图中数据为练习设定，不能当作真实战争统计。',[
    R('甲区人数',1,8,6,'人'),...['甲区','乙区','丙区','丁区'].map((q,i)=>toggle(q,'未计入/计入',+(i<2)))
  ],([h,...v],show)=>{
    const a=[h,2,4,1],q=total(v.map((k,i)=>k*a[i]));
    return [bg()+r(4,i=>tap(i+1,1-v[i],at(10+i%2*111,8+74*Math.floor(i/2),b(0,0,106,70,v[i]?mint:paper,5,navy)+
      tag(16,40,letter(i),32)+r(a[i],j=>meet(39+j%4*18,33+29*Math.floor(j/4),v[i]?jade:'#a6b5c3',.6)))))+
      pill(294,49,total(v)+' 个地区',117)+pill(294,109,q+' 人',117,jade)+bar(0,h,1,8,179),
      '选中 '+total(v)+' 个地区，共 '+q+' 人。','地区数描述涉及范围，人数描述卷入的人口。只改变已选甲区的人数，不会同时改变地区数。'];
  });
  make(75,'loss','受损的东西能归成一类吗','移动时间窗，比较图书馆的馆藏和海岸的水面。点其中一栏，给展览选择相应的说明。图片是假想场景。',[
    R('记录进度',0,6,4,'格'),toggle('展板','图书馆/海岸'),toggle('说明','文化资料/海洋环境',1)
  ],([v,k,h],show)=>{
    return [bg()+tap(1,0,b(7,10,169,140,milk,6,k?paper:ochre,3)+hall(90,79,navy,.88)+books(12-2*v,27,132)+b(17,132,148,6,ochre))+
      tap(1,1,b(184,10,169,140,sky,6,k?ochre:paper,3)+d(313,38,18,gold)+b(189,79,159,66,blue,3)+
        r(6,i=>at(205+i%3*59,98+30*Math.floor(i/3),i<v?p('M-14-5Q-4-13 12-5Q24 6 1 10Q-19 14-14-5Z',ink):p('M-11 0Q0-6 12 0','none',paper,1.8))))+
      bar(0,v,0,6,178),
      k?'查看海面出现的污斑。':'查看架上的馆藏变化。',(k===h?'展签的方向正确。':'再看展签说的是哪一类影响。')+'图书馆资料受损影响文化传承，海洋污染危及自然环境。两方面都说明和平的重要。'];
  });
  compareChanges(76,'resources','能源消耗的两份记录','把开采和排放量分开看。',['资源开采','污染物排放'],['吨','千克'],'资源问题与环境问题要分别取证。图中数量没有固定换算关系。');
  drawer(77,'assembly','会议和日常工作','按教材中两份联合国材料的问题归档。',['大会','秘书处'],['审议事项','日常工作'],['审议记录','事务记录'],[0,1],['会议材料要核对审议主体。','日常事务材料要查经办主体。']);
  make(78,'scope','办好一件事就能说明整体吗','拖动观察框查看单项材料，扩大资料范围，再切换成只有一个事项的记录。观察框变大后能补上缺失的材料吗？',[
    R('中心格',1,5,3,'格'),R('两边各看',0,2,1,'格'),toggle('资料','只有一项/多份记录/另有制度材料')
  ],([v,h,k],show)=>{
    const x=i=>36+(i-1)*72,seen=i=>Math.abs(i-v)<=h&&((k>0)||i===3),n=total(Array.from({length:5},(_,i)=>+seen(i+1)));
    return [bg()+pill(180,27,k===2?'另有制度材料':'待查制度材料',241,k===2?jade:navy)+
      r(5,i=>tap(0,i+1,memo(x(i+1)-31,62,62,82,seen(i+1)?milk:paper)+tag(x(i+1),91,'事项'+(i+1),56)+tag(x(i+1),123,seen(i+1)?'可读':'···',53)))+
      drag(0,b(Math.max(3,x(v)-h*72-33),53,Math.min(357,x(v)+h*72+33)-Math.max(3,x(v)-h*72-33),99,'none',9,red,2),72)+bar(0,v,1,5,177,36,288),
      '当前可以查到 '+n+' 个具体事项。'+(k===2?'另有制度材料。':'还缺制度材料。'),
      '办理记录可以说明具体事项。论述法治建设的整体目标还要查制度材料，扩大观察框不能补出缺少的依据。'];
  });
  reader(79,'heritage','看得见的载体，读出来的精神','对照两种传统文化的材料。',['家训','工艺'],'先看载体，再读行动',
    [['文字','守诺还物','诚信'],['工艺作品','反复打磨','专注']],['守诺的故事说明家训强调的诚信。','打磨过程可以支持专注的判断。']);
  drawer(80,'heritage-rule','保护文物的规则分两步读','分开查行为要求和责任依据。',['行为要求','责任依据'],['什么行为不可做','责任要查哪一条'],['不得刻画','责任规定'],[0,1],['这是对行为的要求。','不能凭图片自行确定责任。']);
  scroll(81,'events','年、地点和名称要一起读','看两届不同的国际盛会。',
    [['2008 年','北京','夏季奥运会'],['2010 年','上海','世界博览会']],['北京夏季奥运会','上海世界博览会'],[0,1],['北京、2008 年和夏季奥运会是一组。','上海、2010 年和世界博览会是一组。']);
  make(82,'distribution','分配说明引用了哪一种依据','在两张题设材料中分别改变劳动记录和资本份额。给甲分配十个示意格，观察哪些条件会改变格数。规则仅为课堂比较。',[
    R('甲的有效劳动记录',1,9,3,'格'),R('甲的资本份额',1,9,7,'格'),toggle('材料','公有制按劳分配/按资本份额分配')
  ],([a,h,k],show)=>{
    const amt=k?h:a;
    return [bg()+r(2,i=>tap(2,i,pill(64,31+i*52,i?'资本份额':'劳动记录',113,i===k?jade:navy)+
      r(10,j=>b(134+j*21,13+i*52,18,36,j<(i?h:a)?jade:gold,2))))+
      r(10,i=>d(28+i*34,129,12,i<amt?jade:gold,ink,1))+tag(177,188,'示意分配 · 甲 '+amt+'，乙 '+(10-amt),276)+
      bar(0,a,1,9,155,26,128)+bar(1,h,1,9,155,204,128),
      '绿色表示甲。金色表示乙。'+(k?'依据是资本份额。':'题设把劳动数量和质量合成有效劳动记录。'),
      k?'本例按资本份额分配收益，不能用劳动记录替换。':'本例先说明是公有制经济中的按劳分配，再看劳动贡献。不能只看到金额就确定依据。'];
  });
  reader(83,'services','一张合影能说明执行了什么任务吗','分开核查地点、行动和服务对象。',['救援材料','维和材料'],'核对公开记录',
    [['在受灾地区','帮助受灾群众','抢险救援'],['参加维和行动','维护和平','维和任务']],['要有救援行动记录。','制服或合影本身不能证明具体任务。']);
  make(84,'outcome','服务工作带来了什么变化','点导览台或借阅台，拖动进度分别查看工作记录、使用者反馈。试着把后半页翻到背面，检查还能不能判断实际贡献。',[
    toggle('岗位','导览员/管理员'),R('服务进度',0,4,3,'步'),toggle('反馈','正面/背面')
  ],([k,v,z],show)=>{
    const x=49+v*59,seen=v===4&&!z;
    return [bg()+pick(0,k,['展馆门口','图书馆'])+b(12,58,334,74,k?milk:sky,7)+
      (k?books(6,255,110)+b(252,110,78,6,ochre,3):hall(285,116,navy,.92))+
      l(49,139,285,139,teal,3,'5 4')+drag(1,meet(x,140,red,1.2),59)+
      (v===4?tap(2,1-z,speech(136,81,167,z?'反馈未展示':k?'借到了这本书':'找到展馆了')):stand(154,72,k?'查书号':'指方向',109))+
      bar(1,v,0,4,178,49,236),
      '记录中的受益者是'+(k?'读者。':'访客。')+(seen?'已经查到反馈。':'还没有看到最后的反馈。'),
      seen?k?'从读者借到所需的书看管理员的贡献。':'从访客到达展馆看导览员的贡献。':'提供服务和使用者实际得到帮助需要分别看。'];
  });
  make(85,'machines','三台设备能服务十人次吗','点设备改变台数，移动日期条累加使用记录。切换地区后要重新核对数值。每台设备每天可以多次使用。',[
    R('甲地设备',1,5,3,'台'),R('统计天数',1,4,2,'天'),toggle('地点','甲地/乙地'),toggle('统计','设备/使用人次',1)
  ],([h,v,k,z],show)=>{
    const n=k?2:h,a=k?[1,2,1,3]:[2,3,1,2],q=n*total(a.slice(0,v));
    return [bg()+r(5,i=>tap(0,i+1,at(42+i*69,20,b(-26,-10,52,54,i<n?navy:paper,7)+b(-18,-3,36,27,i<n?sky:mint,3)+l(-9,34,9,34,i<n?gold:paper,4))))+
      r(4,i=>tap(1,i+1,calendar(55+i*83,105,'第'+(i+1)+'天',i<v?n*a[i]+'次':'…',i<v?milk:paper)))+
      tag(180,152,(k?'乙地':'甲地')+' · '+(z?v+' 天共 '+q+' 人次':n+' 台'),306)+bar(1,v,1,4,179,55,249),
      '本例每天每台的使用人次依次是 '+a.join('、')+'。设备为期内固定数。','设备数量用台，使用情况要写地区和时段。同一个人可多次使用，不能由人次直接推出人数。'];
  });
  make(86,'landscape','相机拍到哪一段风景','拖动取景框，把照片对准河道或草地，再检查图注依据。把框停在边界上，同一幅图里能否同时找到两种线索？',[
    R('取景位置',0,100,34,'%'),toggle('图注','蜿蜒河道/大片草地')
  ],([h,k],show)=>{
    const x=16+2.18*h,river=x<=118,field=x+106>=183;
    const scene=b(7,8,346,145,sky,6)+p('M7 73L80 34L200 73L265 41L353 78V153H7Z','#89bd91')+grass(7,74,346,79)+
      p('M111 60C-10 96 211 103 44 148','none',blue,23)+r(4,i=>tree(198+i*39,109+12*(i%2),.67));
    return [bg()+scene+drag(0,b(x,31,106,113,'#fff1',5,ivory,4)+b(x-2,29,110,117,'transparent',5,ochre,1.8),2.18)+bar(0,h,0,100,178),
      '先找水道的弯曲形状，再看绿色地面。'+(river&&field?'取景框横跨两边。':'取景框偏向一侧。'),
      (k?field:river)?'所选图注有对应的景物线索。实际照片的地点还要查原注。':'把取景框向'+(k?'右':'左')+'移动，找清楚的线索。'];
  });
  drawer(87,'judgment','同一件事，两种评价依据','分开整理规则依据和行为影响。',['法律评价','道德评价'],['核实是否符合规定','讨论行动是否妥当'],['具体规范条文','给他人带来的影响'],[0,1],['判断之前还需核对事实和适用范围。','可以结合具体影响讨论是否妥当。']);
  lessonSteps(88,'dream','这次练习服务哪个愿望','先想需要提高的能力，再选择能练到它的事情。',[
    ['想当讲解员','表达清楚','做一次试讲','得到听众反馈','根据反馈检查表达。'],['想学设计','观察形状','画一张草图','记下细节','看看画中还缺哪些结构。']
  ]);
  make(89,'produce','农田边和草场边能看见什么','拖动分界线，让两处景观分别出现在观察窗中。给观察点选择物产，再把水源或草场的线索遮住。仅凭物产能猜出确切地名吗？',[
    R('分界位置',0,10,4,'格'),toggle('介绍','水稻/畜产品'),toggle('现场资料','显示/收起')
  ],([v,k,h],show)=>{
    const field=v>5;
    return [bg()+b(10,11,340,142,sky,5)+d(306,37,17,gold)+
      r(10,i=>at(10+34*i,60,b(0,0,34,88,h?paper:i<v?'#92d5e5':'#8db975',0)+
        (h?'':i<v?r(2,j=>at(17,33+32*j,p('M-13-19L0 0L12-26M0 0V-26','none',jade,3)+d(0,-25,4,gold))):
          d(17,41,13,ivory,navy,1)+d(27,34,6,navy)+l(12,53,12,65,ink,2)+l(22,53,22,65,ink,2))))+
      b(180,53,34,100,'none',4,red,3)+tag(197,37,'观察点',93)+l(10+34*v,50,10+34*v,155,navy,2)+grip(10+34*v,91,0,34)+bar(0,v,0,10,179,15,330),
      h?'现场资料已收起。':'红框里看到'+(field?'水田和稻株。':'草地和羊。'),
      h?'只报物产还不能说明来源，需要水土或生产资料。':(field!==Boolean(k)?'和本例物产对应。':'再检查物产选择。')+(field?'本例水田有水源，联系水稻。':'本例有草场，联系畜牧业产品。')+'同类物产可以出自多地。'];
  });
  make(90,'wrapper','转一转包装，查到哪个栏目','拖动旋转条，让包装的正面、侧面和背面依次朝向自己。点放大镜切换标签的清晰程度，给提问者找最相关的一栏。包装与厂名均为虚构。',[
    R('旋转',0,2,1,'面'),toggle('提问','装了多少/谁生产的'),toggle('标签','完好/该面模糊')
  ],([v,k,z],show)=>{
    const labels=['山谷画纸','净含量 20 张','示例文具厂'],answer=k+1;
    return [bg()+tap(0,(v+1)%3,p('M86 43L128 17H291L249 43Z',milk,ochre,1.2)+p('M249 43L291 17V126L249 150Z','#bf9056',ochre,1)+
      b(86,43,163,107,[sky,milk,mint][v],2,navy)+b(103,73,129,47,paper,3)+tag(168,100,z?'······':labels[v],116))+
      tap(2,1-z,l(275,114,305,142,navy,8)+d(254,91,29,'#f8fff964',navy,3))+
      r(3,i=>tap(0,i,pin(47,38+47*i,i+1,i===v?jade:navy)))+bar(0,v,0,2,180),
      '现在是'+['正面','侧面','背面'][v]+'。'+(z?'这面字迹模糊。':'可见“'+labels[v]+'”。'),
      z?'字迹不清要再查，不能猜读。':v===answer?k?'厂名指向生产者。':'净含量回答装了多少。':'继续转到'+(k?'背面查厂名。':'侧面查净含量。')];
  });
  dayRole(91,'support','同一个孩子，哪些人在关心','看一份模拟生活记录中不同场景的照护者。',['学校','家中'],['老师','监护人'],['老师陪同寻找教室。','监护人照料日常起居。'],['记录呈现校园中的保护。','记录呈现家庭中的照护。']);
  make(92,'strengths','两人合作做一张导览图','把任务牌移到两位同学之间，改变分工。点开试做记录，检查安排是否用到了两人的长处。安排可以根据意愿和后续练习调整。',[
    R('绘图任务给',1,2,2,'号'),R('讲解任务给',1,2,1,'号'),toggle('记录','先分工/看试做',1)
  ],([v,q,z],show)=>{
    return [bg()+r(2,i=>at(90+i*180,61,meet(-47,16,i?blue:jade,1.1)+tag(23,-29,(i+1)+' 号同学',109)+
      tag(23,1,z?i?'叙述清楚':'图画清楚':'待查看',107)))+
      r(2,i=>at(0,101+i*54,l(90,0,270,0,teal,3)+r(2,j=>tap(i,j+1,b(40+j*180,-18,100,36,paper,4,teal)))+
        drag(i,pill(90+180*((i?q:v)-1),0,i?'讲解':'绘图',112,i?navy:jade),180))),
      '绘图交给 '+v+' 号，讲解交给 '+q+' 号。'+(v===q?'两项都交给了一人。':'两人各承担一项。'),
      z?v===1&&q===2?'这次分工用到了两人已展示的长处。':'结合这次试做，可试试 1 号画图、2 号讲解。':'先打开两份试做记录，不凭编号猜长处。'];
  });
  make(93,'reservation','查过空位就等于约好了吗','在模拟预约屏点一个时段。试着只查进度，再改为提交预约。拖动时间查看是否出现了对应的确认记录。不会实际提交信息。',[
    R('选择时段',1,4,2,'号'),toggle('操作','只查询/提交预约'),R('记录进度',0,3,2,'步')
  ],([v,k,h],show)=>{
    const ok=k&&v!==3&&h===3;
    return [bg()+b(16,10,328,143,navy,11)+b(26,21,308,121,paper,8)+
      r(4,i=>tap(0,i+1,b(36+74*i,32,65,63,i===2?rose:v===i+1?mint:sky,5,v===i+1?ochre:navy,v===i+1?3:1)+tag(68+74*i,56,i+1+' 号',61)+
        tag(68+74*i,81,i===2?'已满':ok&&v===i+1?'已约':'有空',58)))+
      tag(181,125,ok?'确认 · 第 '+v+' 时段':k&&h===3?'该时段已满':k?'等待回显':'状态查询',285,navy,16)+bar(2,h,0,3,179),
      '现在'+(k?'提交模拟预约。':'只查询时段。')+(ok?'已获得对应确认。':'没有预约成功记录。'),
      '查询能看到状态。只有完成预约并取得对应时段的确认记录，才有预约成功的依据。'];
  });
  drawer(94,'notice','一次访谈能概括平时安排吗','先看想知道的是通常安排还是一次经历。',['通常安排','一次经历'],['原始通知与有效期','当日材料和访谈'],['有效通知','当天访谈'],[0,1],['核实通知是否适用，留意临时变动。','一次经历不能自动代表每一天。']);
  return labs;
})();
