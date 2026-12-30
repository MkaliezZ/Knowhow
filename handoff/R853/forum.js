// Each route is keyed to one R852 reading. The mini cases are independent,
// ungraded examples. No marked answers, learner data or network access.
const forumScenes = {};
const forumLabs = (() => {
  const {labs,lab,choose,range,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect,dot,line,path,txt,place,repeat,pill,tap,grip,person,tree,chip} = projectLabKit('forum-scene');
  const pairName=['甲','乙'], resultTag=['','A','B','C'];
  const styles={
    '证':['证据连线','这条资料能说明什么？','核对证据','evidence',blue,sky],
    '意':['意思辨析','哪句话说出了它的意思？','对照原意','reading',jade,mint],
    '配':['找准搭档','哪两张卡最搭配？','检查搭配','pairs','#774a82','#eee2f4'],
    '时':['前后记录','在这一步，应该怎样记录或行动？','检查先后','steps','#8e521b','#ffedcf'],
    '行':['试试做法','什么做法更能解决眼前的问题？','看看会怎样','action',jade,mint],
    '对':['换位对话','换作是你，准备怎么说？','听听回应','talk',blue,sky]
  };
  const ruleLine=(x,y,w,color)=>line(x,y,x+w,y,color,1.2,'3 4');
  const tick=(x,y,good)=>place(x,y,dot(0,0,10,good?jade:coral)+
    path(good?'M-4 0L-1 3L5-4':'M-3-3L3 3M-3 3L3-3','none',paper,2.1));
  const wrap=(x,y,s,c=ink,n=7,size=15)=>{
    if(s.length<=n)return txt(x,y+5,s,c,size);
    const k=Math.ceil(s.length/2)+('，。、'.includes(s[Math.ceil(s.length/2)])?1:0);
    return txt(x,y-4,s.slice(0,k),c,size)+txt(x,y+14,s.slice(k),c,size);
  };
  const pin=(x,y,col,letter)=>dot(x,y,11,col)+txt(x,y+4.5,letter,paper,13);
  const lens=(x,y,c)=>place(x,y,dot(0,0,6,'none',c,2)+line(4,4,10,10,c,3));
  const arrow=(x,y,u,v,c,dash='')=> {
    const h=(u-x)*.56;
    return '<path d="M'+x+' '+y+'C'+(x+h)+' '+y+' '+(u-h)+' '+v+' '+u+' '+v+
      '" fill="none" stroke="'+c+'" stroke-width="2.5" stroke-dasharray="'+dash+'"/>'+
      place(u,v,path('M0 0L-7-4V4Z',c));
  };
  const ruleCard=(x,y,w,h,fill,stroke='none',sw=1)=>rect(x+1,y+2,w,h,'#12282a17',8)+rect(x,y,w,h,fill,8,stroke,sw);
  const grid=()=>repeat(11,i=>line(0,10+i*18,360,10+i*18,'#b2d9d640',1))+
    repeat(20,i=>line(9+18*i,0,9+18*i,200,'#b2d9d640',1));
  // Independent choices for each starting card. A route may be removed or
  // reassigned without changing the other one. Only the learner's links show.
  function links(mode,left,right,key,active,picks,checked) {
    const [,,,group,c,pale]=styles[mode],isStep=group==='steps';
    let s=rect(0,0,360,200,'#f0f6f5',0)+grid();
    if(isStep)s+=line(26,48,26,150,c,2)+path('M20 98H32L26 105Z',c);
    for(const i of [0,1]) {
      const y=50+i*99,pick=picks[i],ok=pick===key[i],shade=checked?(ok?jade:coral):i===active?c:'#748e91';
      if(pick)s+=arrow(147,y,208,37+(pick-1)*63,shade,(checked&&!ok)||i!==active?'4 3':'');
      else s+=line(150,y,186,y,'#93abb2',2,'3 5')+dot(185,y,4,'#93abb2');
      const cap=isStep?'第'+(i+1)+'步':mode==='证'?'资料 '+pairName[i]:'卡片 '+pairName[i];
      const art=ruleCard(10,y-36,138,72,i===active?pale:paper,i===active?c:'#bdcfcd',i===active?2:1)+
        (mode==='证'?lens(25,y-20,c):pin(26,y-19,c,pairName[i]))+
        txt(80,y-15,cap,c,13)+ruleLine(18,y-8,120,'#729599')+
        wrap(79,y+13,left[i],ink,8,15)+
        (checked&&pick?tick(133,y-20,ok):pick?pin(133,y-19,c,resultTag[pick]):'');
      s+=tap(0,i,art);
    }
    right.forEach((v,j)=>{
      const y=37+j*63,on=picks[active]===j+1;
      s+=tap(active+1,on?0:j+1,ruleCard(209,y-27,142,54,on?c:paper,on?c:'#bfcecf')+
        dot(224,y,10,on?paper:pale)+txt(224,y+4.5,resultTag[j+1],c,13)+
        wrap(290,y,v,on?paper:ink,7,15));
    });
    return s;
  }
  function decision(mode,left,right,key,active,picks,checked) {
    const c=styles[mode][4],pale=styles[mode][5],talk=mode==='对',pick=picks[active];
    let s=rect(0,0,360,200,pale,0)+dot(136,60,21,'#ffe19c')+
      path('M0 124Q40 82 108 107Q137 116 206 92V200H0Z','#acdbbd')+
      path('M0 166Q96 139 207 160V200H0Z','#72b49f')+
      tree(23,165,.76)+(talk?person(130,178,blue,1.25):tree(142,177,1.05))+
      person(68,173,jade,1.44)+line(37,177,95,177,'#49826c',2);
    s+=ruleCard(9,52,150,60,paper,c,1.5)+path('M52 109L73 109L64 122Z',paper)+
      wrap(84,82,left[active],ink,8,16);
    for(const i of [0,1]){
      const x=9+79*i,on=i===active,n=picks[i];
      s+=tap(0,i,rect(x,9,72,36,on?c:paper,9,on?c:'#a6c4c6')+
        txt(x+22,32,pairName[i],on?paper:c,16)+
        (n&&checked?tick(x+50,27,n===key[i]):txt(x+50,32,n?resultTag[n]:'？',on?paper:c,15)));
    }
    if(pick)s+=arrow(158,83,186,37+(pick-1)*63,checked?(pick===key[active]?jade:coral):c);
    right.forEach((v,j)=>{
      const y=37+j*63,on=pick===j+1;
      s+=tap(active+1,on?0:j+1,ruleCard(187,y-27,164,54,on?c:paper,on?c:'#b4d2cc')+
        pin(205,y,on?ochre:c,resultTag[j+1])+wrap(278,y,v,on?paper:ink,7,15));
    });
    return s;
  }
  function pair(id,title,mode,a,x,b,y,z,why,order) {
    const [name,ask,check,model]=styles[mode],cases=[a,b],actions=[x,y,z];
    const perm=['012','021','102','120','201','210'][order].split('').map(Number);
    const choices=perm.map(i=>actions[i]),key=[perm.indexOf(0)+1,perm.indexOf(1)+1];
    const sim=mode==='对'||mode==='行';
    const menu=['未选',...choices.map((s,i)=>resultTag[i+1]+' · '+s)];
    const controls=[choose('正在看',pairName),...cases.map((s,i)=>choose(pairName[i]+' · '+s,menu))];
    lab(id,name+' · '+title,'forum-'+model,ask+' 先点甲或乙，再点右边的卡。两项都试一试。',controls,check,([active,...picks],shown)=>{
      const picture=(sim?decision:links)(mode,cases,choices,key,active,picks,shown);
      const summary='当前看'+pairName[active]+'。'+cases.map((s,i)=>pairName[i]+(picks[i]?'选了 '+resultTag[picks[i]]:'还没选')).join('，')+'。';
      const feedback=cases.map((s,i)=>{
        const n=picks[i],p=pairName[i];
        if(!n)return p+'还没选。';
        if(n===key[i])return p+'配得上。';
        if(n===key[1-i])return p+'再想想，这条更适合“'+cases[1-i]+'”。';
        return p+'再想想，“'+choices[n-1]+'”没有对准“'+s+'”。';
      }).join('');
      const done=picks.every((n,i)=>n===key[i]),any=picks.some(Boolean);
      return [picture,summary,done?'两项都合适。'+why:
        any?feedback+why:'选一个情境试试。'+why];
    });
    const open=labs[id].run;
    labs[id].run=(root,out)=>{
      open(root,out);
      const node=root.querySelector('.forum-scene');
      node.classList.add('forum-pair');
      const [focus,...answers]=node.querySelectorAll('.project-choices');
      // Show the active set of responses only, so both the scene and its
      // keyboard controls fit a small phone without repeating every option.
      const syncMenu=()=>answers.forEach((row,i)=>{
        const tab=focus.children[i],active=tab.getAttribute('aria-pressed')==='true';
        const selected=[...row.children].findIndex(b=>b.getAttribute('aria-pressed')==='true');
        row.parentElement.hidden=!active;
        row.children[0].textContent=selected?'清除选择':'未选';
        tab.textContent=pairName[i]+(selected?' · '+resultTag[selected]:'');
        tab.setAttribute('aria-label',pairName[i]+'，'+cases[i]+(selected?'，已选'+menu[selected]:'，还没选'));
      });
      node.addEventListener('click',syncMenu);
      syncMenu();
      answers.forEach((row,i)=>{
        row.addEventListener('click',ev=>{
          if(ev.target.closest('button')&&focus.children[i].getAttribute('aria-pressed')!=='true')focus.children[i].click();
        },true);
      });
    };
  }

  // Authored evidence, decisions and feedback for individual readings.
  pair("civics.airliner-project-evidence","区分大型客机的研制、首飞和投入运营","证","试飞员完成首飞","飞行试验有进展","首批旅客乘机抵达","已有载客服务","研发预算已收回","试飞验证飞机能完成这次飞行。要知道旅客何时真正用上它，还得看载客运营记录。",3);
  pair("civics.art-message-and-form","从作品形象解释形式如何服务主题","意","画中人物靠在一起","烘托相互依靠的主题","小树顶着风生长","表现不屈的精神","由此确定作画日期","人物靠近让人想到相互依靠。用迎风的小树比喻坚韧，是一种结合画面细节的解读。",5);
  pair("civics.artwork-and-event-date","给历史题材油画标明所画事件与作品类别","证","后来创作的起义油画","历史题材绘画","史料记南昌起义的年份","核对所画事件时间","确定每个笔触的含义","油画画的是历史事件，创作时间却可能晚很多。南昌起义的年份要查事件记录。",5);
  pair("civics.bay-area-planning","分开大湾区规划、地区协作和实际结果","证","规划写明拟建通道","湾区发展方向","通车后客流统计","实际使用情况","各方出资比例","看清“拟建”和“已通车”。要说明不同地区各负责哪一段，还需查项目分工表。",5);
  pair("civics.boat-image-meaning","从船的大小变化读出单元导语的比喻","意","回望红船","追溯出发的起点","再看巨轮","表现发展壮大","比较实际航速","从小船到巨轮，比喻一段从起步到壮大的历程。不能用图片推算真实船只的快慢。",1);
  pair("civics.borrow-good-method","看见别人有长处就去请教一种方法","行","同桌读书停顿好","想请他画停顿记号","伙伴收书很快","观察他怎样分类","让他一直替我做","学他人的长处，可以先请他演示一个动作，再自己试试。",2);
  pair("civics.calibrate-confidence-to-performance","用已有表现确定有根据的信心和下一步尝试","行","已能看稿介绍","确认读稿能力","准备脱稿讲解","先试讲再判断","保证临场不忘词","脱稿比读稿多了记住内容的要求。把第一次脱稿练习也记下来，判断就更有根据。",4);
  pair("civics.capital-landmark-purpose","把首都北京的一处地方和它的用处连起来","配","了解古建筑和馆藏","故宫博物院","缅怀人民英雄","人民英雄纪念碑","运动场","选一件想了解的事，再想想去哪里能看到相关的建筑、展品或纪念设施。",3);
  pair("civics.civic-poster-revision","把守法主题板报改成读者能照着做的提示","行","提醒读者借阅后归还","写清还书地点和期限","引用调查结果","写明资料来源","公布逾期者的姓名","引用要能找到原处，例子还要保护个人信息。再把“请爱护”改成读者能做的一个动作。",1);
  pair("civics.classical-line-to-action","由古语中的关键词找出现实启示","意","勤学里的勤","每天练一小段","善问里的问","把疑惑说具体","把句子抄十遍","把关键字放回原句，看懂它提醒的做法，再选今天真能做的一件事。",0);
  pair("civics.clothes-for-occasion","根据活动和天气说明衣着选择","行","天凉要到操场锻炼","备好保暖运动服","展示要穿班服","找齐班服","只挑最贵的衣服","活动不同，衣服的用处也不同。收拾前还要看看天气、问清活动的约定。",5);
  pair("civics.clue-not-promise","把看到的自然现象与对天气的猜想分开","证","我看见蚂蚁搬家","记下看到的事","我猜可能要下雨","留待天气核对","断定必有大雨","蚂蚁的行动可以记下来。再记后来的天气，才能对照这一次猜得准不准。",2);
  pair("civics.compare-a-past-choice-with-a-current-change-and-a-future-check","把以往的教训接到现在的改变和以后的检查","时","上回忘带画笔","今晚按清单收拾","已经试用清单","明早再看漏没漏","认定以后不会漏","从上次漏带的物品想出新做法，明早再对照清单，才知道办法管不管用。",0);
  pair("civics.compare-a-reply-with-the-original-question-before-closing-a-learning-inquiry","得到回答后对回原问题并保留未解决的部分","证","问影长何时变短","对照各时刻测量","问影子朝哪个方向","查找方位记录","查影子的故事","两个问题都谈影子。只收到影长记录，关于朝向的疑问仍要保留。",2);
  pair("civics.complete-a-classmates-contribution-with-a-different-needed-part","接着伙伴做过的一部分把事情做完整","行","卡片已有图缺字","写上祝福语","卡片有字缺图","补一幅小画","重做别人的部分","看清作品还缺哪一部分。接着伙伴已做好的部分来做，才合得成一件作品。",5);
  pair("civics.connect-a-middle-school-goal-to-a-checkable-near-term-milestone","给长期成长愿望设一个可检查的近期里程碑","时","目标是独立演讲","本周脱稿讲一分钟","要检查阶段成果","录音核对时长","等到毕业再说","“本周”和“一分钟”都能检查。达到后，可以把下周的目标改成讲清两个要点。",2);
  pair("civics.constitution-map","从根本法的地位读懂单元导图","配","国家根本制度","查宪法规定","本班值日安排","查班级值日表","查操场平面图","宪法是国家的根本法。班级哪天由谁值日，需看本班的具体安排。",5);
  pair("civics.conviction-in-context","结合人物所处困境解释信念与选择","证","断桥使送书困难","当时的处境","绕远仍按约送书","面对困难的选择","当事人亲口的理由","困难说明选择有多不容易。想解释动机，还要看当事人是怎样说明理由的。",5);
  pair("civics.coordination-and-roles","从公共事项报道提取统筹和落实的不同主体","配","牵头组排各方工期","协调进度","服务站办完登记","具体办理","确定发展方向","找到“谁做了什么”。安排各方进度与办理一笔具体业务，对应不同的工作。",0);
  pair("civics.court-open-day","区别法院开放日的普法活动与具体审判","证","同学参观法庭","开放日参与情况","法院作出裁判","行使审判职能","参观者都学会了","开放日可以学习司法知识。到场名单只说明谁参加，学习收获还要另查。",4);
  pair("civics.debate-growth-evidence","在成长辩论中把论据对应到判断标准","证","自己列好一周计划","支持自主安排","忘值日后主动补做","支持承担责任","证明身高变化","先说清用什么标准判断成长，再看举出的事例能否支持这个标准。",0);
  pair("civics.describe-a-shared-school-corner-by-what-people-can-do-there","介绍校园一角时用可见特点说明大家能做的事","配","布满书架的阅读角","选书共读","画着边线的球场","轮流打球","排队领午餐","书架和场地标线是你看得到的线索。再说一说大家在这里可以怎样一起活动。",0);
  pair("civics.different-generations-shared-hopes","从几代人的话语中找出共同愿望","意","长辈盼家乡通公路","希望摆脱出行难","我盼家乡添公交","希望有更多班次","说明两代经历相同","两代人盼的交通工具不同，共同的心愿都是让家乡出行更方便。",2);
  pair("civics.dimensions-of-significance","按讨论范围区分生活体验与国际影响","证","一家人通勤缩短","身边生活体验","两国学校合作展览","国际交流实例","全国平均变化","个别家庭的体验、国家统计和跨国合作案例适合回答不同范围的问题。",4);
  pair("civics.distinguish-a-shopping-label-sample-from-an-industry-conclusion","从商品标签提出问题并标明样本范围","证","一件外套的产地签","这件衣服在哪造","多地历年产量表","比较区域生产变化","确认每件成本","这件外套在哪里生产，标签可能写得很清楚。判断产业变化还需要多地、多年的记录。",1);
  pair("civics.distinguish-court-judgment-and-procuratorial-action","用起诉书和裁判文书区分检察权与审判权","配","检察院起诉书","记录公诉指控","法院判决书","记录审判结果","旁听者个人猜测","先读文书名称和出具机关。把公诉指控直接写成裁判结果，就混淆了这两步。",0);
  pair("civics.document-event-tags","按文件类型标明会议、提出和写入的关系","证","会上提出一项主张","查会议记录","正式文件载明主张","查定稿文本","只看后来回忆","同一主张可能先被提出，之后才写入文本。每一步都要分别记下时间、文件和动作。",1);
  pair("civics.dream-as-motor","看出梦想怎样让人想办法再试一次","行","想让纸飞机飞远","试改机头折法","想知道改后怎样","比比两次飞多远","只画漂亮花纹","有了想飞得更远的愿望，还要改一个地方、试着飞一飞，看看有没有进步。",1);
  pair("civics.drill-review-evidence","从演练复盘中分清预先考虑和事后调整","时","演练时看不清标记","交负责老师核查","标记已经改过","下次记录辨认情况","只数参加人数","演练前先约好要观察什么，演练后有人负责核实，下次再检查改动是否有用。",3);
  pair("civics.equal-access-records","比较相同条件下的机会与处理标准","证","只看录取人数","看出结果有差异","同条件申请对照表","核查是否同标准","直接断定原因","先对齐申请条件，再对照采用的标准。结果不同还可能有其他原因。",5);
  pair("civics.everyday-change-witness","从单元导语中的见证找到生活实例","证","奶奶上学要步行","我家过去的经历","我现在乘校车","我家当前的变化","全国出行比例","把同一个家庭在两段时间里的上学方式放在一起，就能清楚地介绍这一次变化。",3);
  pair("civics.everyday-convenience","说明科技给一件日常小事带来的方便","配","以前要跑远路问候","视频通话方便相见","以前借书排长队","自助借书节省等待","列出机器价格","把以前费力的地方找出来，再看新办法到底省了哪一步。",4);
  pair("civics.everyday-spirit-material","说出生活中物质和精神两方面的收获","对","家人备好文具","谢谢你备齐用品","家人耐心陪我练习","谢谢你听我试讲","只说物品价格","准备物品和用心陪伴都花了心思。说谢谢时，可以讲清它具体帮到了你什么。",2);
  pair("civics.explain-delay-feelings","在迟到情境中说清原因和双方的感受","对","路上堵车，我要迟到","堵车了，我正赶来","等了很久有些担心","你还好吗，我有点担心","你一定故意迟到","迟到的人可以说清缘由和预计时间，等候的人可以说出担心。双方都别急着猜对方的用意。",4);
  pair("civics.explain-how-different-jobs-complete-one-service","用互相衔接的工作解释一项日常服务","配","图书还没编目","查目录找不到书","图书还没上架","按架号取不到书","说明书已损坏","编目让人能查到书，摆上架才方便拿到书。少一步，下一位使用者就会遇到困难。",5);
  pair("civics.explain-revolutionary-life-from-a-museum-label","按展品说明讲清革命年代人们怎样共同生活","证","旧物附年代用途卡","查这件物品的用途","后来复原的居所","了解展陈如何还原","确认某天谁住过","说明卡、展厅复原和个人记录各有用途。还原生活情景时要把推想和确有记录的事分开。",2);
  pair("civics.explain-with-evidence","用观察到的现象解释故事里的疑问","证","故事说月亮跟着人","想象的说法","换地点记录月亮","可核对的观察","证明月亮会认人","故事可以帮助提出疑问。要解释看见的现象，还需要比较真实记录。",1);
  pair("civics.fair-fun-check","看看自己的快乐会不会让别人为难","行","伙伴都想轮流玩","排好顺序一起玩","同伴说不想再玩","尊重他先停下","只顾自己开心","快乐要顾到一起玩的人。对方说想停下时，就不能只按自己的心思继续玩。",0);
  pair("civics.favorable-adverse-comparison","区分环境提供的便利和本人作出的努力","证","学校免费借用场地","外在便利","小组每天练习","本人付出的努力","断定比赛胜负","环境是当时遇到的条件，解决办法是人作出的努力。只知道条件还猜不出结果。",0);
  pair("civics.five-four-six-lower-child-portrait","区分成长特点与对所有人的断言","行","对新工具很好奇","请老师介绍用途","不熟悉使用限制","先问清注意事项","认定孩子都不懂","同一个孩子既可能好奇，也可能缺少经验。先了解眼前的需要，再决定怎样支持他。",2);
  pair("civics.fivefour4-class-distinguish-a-meeting-agenda-from-a-proposal-for-choice","分别写清会议怎样进行和班会要比较的方案","配","先介绍再讨论","会议议程","建议增设图书角","待评的提案","已经通过的决定","议程交代怎样开会，提案才是等待大家比较的内容。讨论过的提案还可能继续修改。",1);
  pair("civics.future-life-description","把美好生活愿景转成可观察的生活场景","意","街区已开通公交","可以查验的现状","希望将来站点更近","对未来的期待","已落实的施工日期","说出谁在什么地方会方便一点。加上“希望”，就能把期待和今天已发生的事分开。",0);
  pair("civics.global-classroom-borrow-lessons","从别人的成败中选出自己能够验证的一条经验","行","同伴忘记标页码","我也查查引用页","重复分工耽误时间","我先确认任务分配","照搬他全部安排","先找同伴的困难与你的任务相同的地方，挑一个办法试试，再看有没有改善。",4);
  pair("civics.global-classroom-childhood-voices","将儿童生活照片和亲历者讲述分别用于对应问题","证","孩子讲述离家经历","了解个人感受","照片中的临时课堂","观察学习环境","了解每个孩子的想法","照片能补充生活环境，讲述能表达个人感受。人数统计无法说出每个孩子在想什么。",3);
  pair("civics.global-classroom-dignity-place","说明比赛名次为何不能决定谁配有体面的称呼","对","作品得分有高低","说明具体评价标准","同伴没得奖","仍用尊重的称呼","用名次取绰号","评分有比赛标准，称呼要顾及人的尊严。名次不同，每个人都应得到尊重。",1);
  pair("civics.global-classroom-flight-milestones","在飞天大事记里区分人亲自到达和探测器到达","配","无人探测器着陆","仪器到达地表","航天员登上月球","人员亲自到达","只有远程分析","写大事记时先找是谁到达了哪里。研究员参与分析无人探测资料，也是在合作，不能算作亲自抵达。",3);
  pair("civics.global-classroom-landscapes","为不同自然景观挑选能说明其特点的介绍","证","一幅沙丘的照片","介绍地表景观","当地步道标识","介绍游览要求","断定年降雨量","看景观要有自然特征的证据。给游客的行动提醒还应符合当地的保护要求。",3);
  pair("civics.global-classroom-memory-date","按事件和纪念活动的先后说明铭记历史的意义","时","原事件当年档案","核对事件时间","多年后纪念活动单","了解怎样纪念","两项必在同年","先发生事件，后来的人才会回顾它。纪念活动能帮助我们了解人们怎样珍惜和平。",1);
  pair("civics.global-classroom-plan-first","为想学的本领想好自己先做哪一步","行","刚翻到单元开头","选一个想学的问题","请教后懂了做法","自己再试一回","等别人帮我做完","先找出自己想学什么。得到帮助后，自己再试一次，看看还有哪里不会。",3);
  pair("civics.global-classroom-rethink-delay","遇到小摩擦时先为另一种可能留出余地","意","他到得比约定晚","可核对的情况","我猜他不重视","猜测对方想法","已证实迟到原因","晚到可能有多种原因。先说“我等得有点着急”，再问问发生了什么。",2);
  pair("civics.global-classroom-river-sites","比较早期文明标记和河流位置概括共同点","证","图中几处遗址沿河","说明所选点的位置","文字记有不同农具","比较生产方式","断言各地完全相同","地图能说明图中这些地点和河流的关系。比较生产方式还要找工具、作物等其他证据。",2);
  pair("civics.global-classroom-two-witnesses","按探究问题选择古代建筑或文字遗产","配","想看古代建筑形制","看金字塔遗存","想读古代社会规则","看石柱刻文","猜工匠个人心情","看建筑的形状和空间，可以观察遗存。想知道文字记下哪些规则，就要读刻文与释文。",1);
  pair("civics.global-classroom-voluntary-review","为自己主动回看一次经历提出可分析的问题","行","想弄清为何超时","对照每步用时","想回看分工是否清楚","翻看当时任务表","只看最后名次","先挑一个自己真想弄懂的问题。用时和分工是两种线索，能帮助检查不同环节。",4);
  pair("civics.global-classroom-wall-irrigation","从古代壁画和文字配对说明河水如何服务生产","证","壁画画出取水动作","观察灌溉做法","说明文字列出作物","核对种植种类","推算全年总产","壁画有助于识别取水动作。介绍河水怎样服务生产时，再用文字核对当地作物。",2);
  pair("civics.goal-and-distraction","用长期方向判断面对干扰时的取舍","行","明早需试讲","把练习排在前面","练完还有空闲","安排短时休息","任由娱乐占满时间","目标能帮助你安排先后。把要紧的练习留出时间，再合理休息，下一次还要检查效果。",3);
  pair("civics.growing-memory","用学本领的经过讲述自己的成长","时","刚学走路要扶着","家人在帮我","后来自己走几步","我有进步了","已经能跑比赛","说一说谁扶着你、你怎样一点点尝试。学会走几步是看得见的新变化。",2);
  pair("civics.help-reason-result","把愿意帮忙的原因和帮完后的感受分开","意","伙伴找不到借书处","我想带路的原因","帮完以后我很高兴","说出帮忙后的心情","所有人都需要带路","想帮忙的原因发生在行动前，帮完后的心情发生在行动后。两种话都可以说清楚。",1);
  pair("civics.holiday-checkpoint","放假中途看一看还有什么没做","时","假期刚开始","把事情分给每周","假期过了一半","查查哪些还没做","全等开学前再想","假期中间看一次，发现有没做完的事，还有时间重新安排。",4);
  pair("civics.home-small-idea","从家中遇到的不便提出可行的小点子","行","门边常有湿脚印","建议铺合适的垫子","雨伞常找不着","建议设固定伞架","只添墙面装饰","找到家里哪件事不方便，再想一个小改动，问问家人用起来有没有改善。",0);
  pair("civics.humanistic-spirit-in-stories","从故事情节说明作品传达的人文精神","证","跌倒后仍反复练","支持坚持不懈","主动选择陌生难题","支持勇于挑战","只凭书名下结论","把人物原本可以怎样做、实际怎样做写出来，读者就能理解你从哪里看出了这种精神。",0);
  pair("civics.identify-how-a-skill-was-learned","从经历中认出本领是怎样学会的","时","以前不会系鞋带","看家人慢慢示范","现在想确认学会了","自己系一遍","只说鞋带颜色","一件本领有学习的过程。别人示范给你看，再由你动手做，记下能独立完成哪一步。",4);
  pair("civics.identify-the-beneficiary-and-change-in-a-livelihood-case","从民生案例说清哪一群人的生活有了什么改善","证","小林上学省半小时","该生通学时间缩短","小梅搬进固定住所","该生居住更稳定","所有家庭情况相同","记下谁受益、什么发生变化和变化的时间。了解更大范围，还需要更多家庭的资料。",1);
  pair("civics.identify-who-benefits-from-a-shared-dream","从一个梦想里找出能一起受益的人","配","盼校门添低矮书架","个子小的孩子好取书","盼公园增加长椅","散步累了的人能坐下","只让设计者得奖","想想愿望实现后，哪一群人平时做事会方便一点。把受益的人和方便的事连起来。",4);
  pair("civics.introduce-a-campus-corner-with-location-and-shared-use","用位置和大家的活动介绍校园一角","配","同伴问花坛在哪里","操场东边的小路旁","同伴问能帮什么忙","和我一起记花期","只说我很喜欢","介绍校园一角时，给新同学一个容易找到的地标，再告诉他能来参加什么。",5);
  pair("civics.journey-number-words","用近和余保留长征材料中的数量范围","意","示例写十余座山","超过十座","示例写近十条河","接近十条","都改成正好十","例子只练习数量词。“余”保留超过的意思，“近”保留接近的意思。不能改成精确数。",5);
  pair("civics.keep-a-campus-workers-completed-work-useful","让校园工作人员做好的事继续有用","行","工友把走廊扫干净","纸屑放进垃圾桶","管理员排好图书","按标记归还图书","只写一句谢谢","亲手维护干净的走廊、整齐的书架，可以让别人的劳动成果继续帮到大家。",5);
  pair("civics.keep-different-peoples-feedback-attached-to-the-activity-they-observed","给不同人的评价补上各自看见的活动","配","父母看我在家收拾","记为家庭观察","同学看我课堂发言","记为课堂观察","当成所有人的评价","记住谁说的、当时在哪里、看到你做了什么。把场合换掉，评价的意思也可能改变。",0);
  pair("civics.keep-one-success-and-select-one-improvement-after-a-class-event","用同一份复盘材料找出该保留和该改的一项","时","分组轮流上场很顺","保留下次轮流安排","换场时没人提醒","增设换场提示员","取消全部准备","复盘可以同时留下两条记录。一条保留已经有效的做法，另一条说明下次由谁改哪一步。",1);
  pair("civics.learning-by-doing","在亲手做事的经历里找出学会的方法","时","第一次纸桥塌了","找出桥面哪里弯","换成折叠桥面","按原条件再试","只贴上新装饰","先找失败的地方，改一步再试。用同样的重量测试，才看得出桥面改动的影响。",3);
  pair("civics.lesson-cycle","把预习时的问题带到课堂再回看","时","预习时没看懂","记下想问的地方","上课听完解释","课后独立试一题","只记下上课时间","预习发现问题，上课带着问题听。课后再用一道新题看看自己是否真的明白。",0);
  pair("civics.life-aware-decision","在作决定前把他人的处境也考虑进去","行","展架占了通道","换到不挡路的位置","提议时不清楚需求","先问使用者感受","只考虑自己方便","方便自己也要顾到其他人的通行。先听使用者的需求，再比较方案可能带来的影响。",5);
  pair("civics.life-inquiry-questions","围绕生命的意义提出可以借经历回答的问题","对","想知道他怎样坚持","哪天最难，怎样做","想知道经历的意义","回想起来收获什么","替他说出唯一答案","让对方讲一个真实的选择，再请他自己说明这段经历对他的意义。",5);
  pair("civics.life-story-before-after","用个人经历讲清生活处境的前后变化","时","早年个人生活记录","了解早期处境","同一人多年后的记录","对照后来的生活","推断每户都一样","对照库尔班·吐鲁木不同时期的经历时，保留同一个人和可比较的生活细节。",2);
  pair("civics.limit-identifying-fields-in-a-public-demonstration-record","按公开用途保留展示所需字段","行","只需展示完成时间","用代号和时长","样例还含家庭住址","删去无关识别信息","公开全部原始记录","只展示演示任务需要的信息，优先用虚构样例。即使用了代号，也需检查其他字段能否认出人。",5);
  pair("civics.link-a-product-change-to-the-need-it-addresses","把产品的改动和它要解决的不便对应起来","行","提袋勒手","尝试加宽提带","箱子难以推动","比较加轮的效果","只换包装花纹","选择改动要对准原先的麻烦。再请真实使用者完成同样的任务，检查改进有没有帮助。",2);
  pair("civics.link-an-observed-device-use-to-a-specific-benefit-and-its-limits","把看得见的用品用法和它帮上的那件事写清","时","需要快速找到图书","试用检索机","查好自己的书","退出查询供人再用","长时间占住设备","检索可以帮人少花找书的时间。退出查询、让设备可用，也是在给下一位同学留方便。",2);
  pair("civics.listen-before-comfort","先听懂伙伴的委屈再安慰","对","同伴还没讲完","我听着，你慢慢说","同伴说想听办法","我们一起想一想","这有什么好难过","让同伴说完，问清他现在想要什么帮助。愿意听建议时，再一起想办法。",1);
  pair("civics.magazine-and-writer","区分刊物创办者和撰文者","配","查谁创办了杂志","核对办刊资料","查谁写了这篇文章","核对文章署名","把作者都当创办人","研究《新青年》时，创办资料和文章署名回答不同问题。同一个人也可能承担多个角色。",5);
  pair("civics.match-a-shopping-place-to-a-specific-service-and-item","读不同购物场所的特点，按商品和服务选择去处","行","要买布先看实物色样","确认能看色卡","要买书先读几页","确认能试读","只看商店名称","场所名称只是线索。还要问清楚那里有没有要买的东西、能不能提供需要的服务。",2);
  pair("civics.match-plastic-convenience-to-task","按具体用途解释塑料制品带来的方便","配","想看清塑料盒里的东西","选透明盒","想提着更轻松","比较同容量的重量","只看颜色流不流行","透明能帮助看清内容，轻便要在同样用途下比较重量。不同塑料制品的特点也会有差别。",5);
  pair("civics.media-task-choice","先说要解决的事，再选择合适的媒体","行","想看动作的细节","找可以暂停的视频","想核对字词意思","查电子词典","只选播放量高的","看动作需要能停下来反复看，查词义需要可靠的词条。先弄清任务，再选媒体功能。",3);
  pair("civics.memorial-and-song","分辨纪念碑文和歌曲各自提供的线索","配","读残历碑的日期","核对纪念的事件","理解作品的离乡之情","体会人物的感受","推算所有损失","残历碑的造型提示纪念的历史时间，文艺作品有助于体会离乡感受。两类线索可以互补。",1);
  pair("civics.mission-and-deeds","用不同时期人物的事迹解释共同追求","配","乡村教师长期送教","帮助求学不便的学生","农技员进村答疑","帮助种植户","仅列人物的头衔","按岗位、行动和受益对象比较事迹。具体工作不同，也能看到服务他人的共同追求。",1);
  pair("civics.music-outreach-plan","从音乐普及故事提取实现愿望的实际办法","行","听众不了解作品背景","演出前做简短介绍","想了解讲解有无帮助","请听众复述收获","只记录到场人数","先了解听众的困难，再设计介绍方式。活动结束后向听众了解收获，用来修改下一次计划。",4);
  pair("civics.national-day-many-voices","从不同庆祝方式中听出共同祝福","配","写下国庆祝福","可以送上祝福卡","想和伙伴一起庆祝","参加班级庆祝活动","只比谁礼物贵","写卡片、和伙伴一起庆祝，方式有许多种。想说的祝福可以是一样的。",2);
  pair("civics.next-generation-value","找出两代人接着做的同一件有意义的事","意","学成后归国工作","把本领用在祖国建设","我还在学校","今天学好一项本领","大家必须做同一工作","科学家用本领为祖国服务。小朋友也能从今天学会一件有用的事做起。",1);
  pair("civics.nickname-after-refusal","根据被称呼者的反馈及时停止冒犯","对","同伴明确不喜欢外号","对不起，我停用","不知道对方喜欢什么","希望我怎样称呼你","大家都这么叫你","对方已经表示不愿意，就要停止并道歉。过去用过的称呼不代表现在仍被接受。",1);
  pair("civics.notice-active-part","分清参加锻炼和为锻炼做准备","证","拿好了跳绳","做好准备","按约定跳完一组","完成了这次活动","已经赢了比赛","拿好器材是准备。有没有完成活动，要看大家约好的那件事有没有做完。",4);
  pair("civics.notice-readiness-in-everyday-actions","从做事的样子看出有没有准备好","证","听清要画什么","知道任务","拿好彩笔","备好工具","衣服最好看","先听清要做什么，再拿好要用的东西。每个人都能用自己的方式准备。",0);
  pair("civics.observe-and-share","用假期里的一个小发现讲收获","时","第一次看小虫","记下它在树哪里","又看了一会儿","说说它怎么动","编个没看到的动作","把开始看到的和后来发现的连起来，朋友就能听懂你的小发现。",3);
  pair("civics.ordinary-role-sustained-service","用持续尽责的细节写出平凡工作的意义","配","工友每天清理操场","同学活动更方便","门卫每天指引来客","来客容易找到地方","只夸岗位的名字","看看他每天做什么、帮了谁。常常做好的小事也能给很多人带来便利。",5);
  pair("civics.own-task-again","分清主动做一次和坚持自己做","意","看见花缺水主动帮忙","主动做了一次","每天自己整理书包","自己的事坚持做","两件都坚持了很多天","主动做一次值得肯定。每天做自己的事，可以再想想明天什么时候继续做。",0);
  pair("civics.ownership-timeline","把所有制结构的形成放回不同历史阶段","时","社会主义改造阶段","生产资料所有制改造","改革开放后","多种所有制经济发展","把两个阶段混在一起","先确定所说的历史阶段，再看材料讲的是改造的任务，还是后来所有制结构的发展。",4);
  pair("civics.pair-a-shared-benefit-with-what-the-user-owes","说清同一件事中自己能做什么、应当做什么","配","在阅览室用书","看完放回指定处","借球去操场活动","按时交还器材","谁先借就一直留着","按约定使用物品和维护物品可以同时做到。按时把东西放回去，下一位才有机会使用。",2);
  pair("civics.patient-observer","从观察故事中体会耐心和专注","证","盯着一只小虫","看出关注的对象","连续几天回来观察","看出持久的兴趣","猜测未来一定成名","先说观察的对象，再说他为观察做了哪些事。反复留心同一件小事，能看出耐心。",3);
  pair("civics.pep-eight-upper-biography","从人物经历串起社会条件、个人志向与实际贡献","时","立志服务乡村","确定努力方向","把图书送到村里","已开展具体服务","仅表示参加培训","立志是有了目标，培训是获得支持，送书才记录了实际服务。三条记录能连起来读。",5);
  pair("civics.pep-eight-upper-contexts","用不同历史时期的事迹说明共同的担当精神","证","记述甲地物资不足","交代具体困难","写两队都坚持完成任务","概括共同品质","证明背景完全一样","把不同年代各自面对的困难写清，再从行动中概括共同的担当。背景不必相同。",0);
  pair("civics.pep-eight-upper-domains","从一日活动辨认社会生活的不同场景","配","在球场练习运球","参加体育锻炼","在球场讨论开放时段","参与公共事务","只按地点判断活动","同一个球场既能用来锻炼，也能用来商量怎样开放。分类要看大家正在做什么。",3);
  pair("civics.pep-eight-upper-exclusion","据已公布条件指出无关身份限制并提出复核","行","新增与活动无关的限制","对照原有公告","同条件同学被排除","提出统一标准复核","只争取自己破例","先核对公告列出的条件与实际采用的条件。要求一致复核，能让同样情况的人都得到回应。",2);
  pair("civics.pep-eight-upper-public-life","用共享利益和共同维护解释社会生活的公共性","配","我在用阅览桌","离开时摆好桌椅","我管理阅览室","定期检查设施","让下一位独自处理","使用者珍惜物品，管理者检查和维护。具体分工不同，目标都是让下一位能照常使用。",2);
  pair("civics.pep-eight-upper-variety","从同一时点的多样选择与前后变化认识社会生活","意","今年有人写信有人通话","同一时期选择多样","过去写信如今常视频","联系方式前后变化","断定家人不再想联系","一家人想保持联系，同一时期也可以有写信、通话等多种选择。比较前后还要标明时间。",4);
  pair("civics.pep-one-lower-aim-step","给想学的本领找对练习","行","想学会跳绳","先练摇绳","想把床铺叠好","先把被子铺平","只说我一定行","想学哪件事，就找和它有关系的一小步。练过再说说哪里会了。",2);
  pair("civics.pep-one-lower-different-joy","说出不同过节方式中的快乐","意","过节和伙伴一起玩","开心有人陪","过节自己挑到喜欢的书","开心能读新故事","一定是因为得奖","快乐有很多种。一起玩能感到有人陪，读书也能找到自己的快乐。",2);
  pair("civics.pep-one-lower-growing-roles","说出参加队活动学到了什么","配","去科技展看新发明","认识新事物","帮同学整理书角","为集体出力","只看自己穿什么","看科技展能开眼界，帮大家做事能学会出一份力。参加活动后可以说说自己的收获。",3);
  pair("civics.pep-one-lower-learn-by-doing","把学到的好品质用在身边的小事上","行","学做爱劳动的孩子","今天整理桌面","学做懂感恩的孩子","今天说声谢谢","只夸别人做得好","今天做一件小事，就能把学到的好品质用起来。",0);
  pair("civics.pep-one-lower-now-for-later","把长大的心愿落在今天能做的事上","行","明天想放好风筝","今天先认清部件","明天想讲小故事","今天先读一遍","等明天再想","明天想做的事，今天就能先准备一点。想说故事，先把故事读熟。",3);
  pair("civics.pep-one-lower-ready-together","配合伙伴精神饱满地参加表演","行","同伴正在发言","先听他讲完","大家准备一起唱","看老师的手势","只抢着自己开始","听清伙伴的发言，看懂老师给全组的提示。大家一起做事才合拍。",4);
  pair("civics.pep-one-lower-real-gains","用已经做成的事说明自己的收获","意","我想学游泳","这是我的心愿","我会照顾小花了","这是已有的收获","两件都已学会","“我想”说的是心愿，“我会了”说的是已经学到的本领。",5);
  pair("civics.pep-one-lower-story-sharing","看懂一本书怎样让更多人听到故事","配","朋友想听故事","讲给他听","朋友想一起演","分好角色再演","把书藏起来","一本书可以一起读、讲给人听，还可以演一演。先问朋友喜欢哪一种。",2);
  pair("civics.pep-one-lower-useful-things","从物品帮过的忙说出怎样爱惜它","行","铅笔帮我写字","放回笔盒","书包装好课本","挂回原处","用完随手一扔","铅笔和书包天天帮忙。用完放好它们，下次再用也方便。",2);
  pair("civics.personal-space-requests","把同意限定在本人认可的具体范围内","对","同伴只答应一起看展","若想合影先问他","他已经拒绝合影","好，我们不拍了","看展就算同意合影","把答应的事情说具体。一起看展和同意合影是两件事，对方拒绝后应停止请求。",1);
  pair("civics.plant-dream-step","给一个未来的心愿配上今天能做的事","行","好奇星空里的星星","先读一本星空图画书","想当航天设计师","试着画飞船外形","只说长大再学","想得远，也能从眼前的小事开始。找一本书、画一幅画，都是可以试的一步。",5);
  pair("civics.put-belongings-back-where-the-next-use-begins","用完物品自己归位并检查","配","下次写字要用铅笔","放回笔袋","下次上学要用课本","放进书包","随手塞进抽屉","想一想下次先在哪里找。用完放回去，再看看桌上、地上有没有落下的东西。",2);
  pair("civics.read-youth-metaphors","从比喻读出对未来的期待和迷茫","意","青春像雾中的岔路","可能写前路迷茫","青春像初升的太阳","可能写朝气与希望","确定作者将来做什么","同一句话可以有不同感受。比喻提供了理解线索，不能据此断定说话者将来会怎样做。",1);
  pair("civics.received-kindness","在回忆中说清别人怎样帮我和我的感受","对","借到橡皮改完错字","谢你借橡皮，我放心了","有人指路帮我找到教室","谢谢你，我不用绕路了","只说我刚才很急","谢谢别人时说出他具体帮了什么忙，还可以补上你心里的感受。",4);
  pair("civics.recognize-and-care-for-national-symbols","区分国旗国徽并选择规范的使用方式","配","五星红旗","认出国旗","带齿轮谷穗的国徽图案","庄重展示国徽","拿来随意涂画","认准国旗和国徽，使用和展示时都要保持完整、庄重。",0);
  pair("civics.reduce-noise-at-its-source-in-a-shared-room","找出声音从哪里来，再让它轻一点","行","文具盒碰桌子响","轻轻放下文具盒","门总撞在门框上","扶着把手轻关门","让大家捂住耳朵","先找声音从哪里来，再把那个动作放轻。这样同一间屋子里的人都方便些。",3);
  pair("civics.remove-a-repeat-check-with-a-reliable-classroom-submission","把交作业时可自行检查的一步做清楚","行","作业常常没写姓名","交前检查署名","老师常要追问页码","按顺序标好页号","让老师再问一次","在提交之前把名字、页号等要求核对好，老师就能少花时间反复查问。",5);
  pair("civics.replace-an-unchecked-worry-with-an-action-that-can-produce-new-information","识别尚待核实的担心，再选一个能试的小步骤","行","担心讲不完一段稿","计时试讲看看","担心别人听不清","请后排同学试听","认定一定会失败","“担心”说的是预想。试讲一次，记录时间和听众的反馈，就有了新的判断依据。",2);
  pair("civics.replace-dismissive-replies-with-a-specific-respectful-response","把轻视别人的答话改成针对问题的回应","对","同桌不懂第一步","我换个例子讲第一步","现在没空详细解释","下课再一起看好吗","你怎么连这个都不会","同伴这一步还没理解，可以换个说法，也可以约个方便的时间。不要给他的能力下结论。",3);
  pair("civics.replace-hosting-surplus-with-responsive-service","用按需添餐表达待客的心意","对","客人刚到还没点菜","您想吃些什么","份量少了还想吃","我再给您添一点","一开始就摆满整桌","先听客人的需要，少量上桌，用完再添。用心招待可以同时照顾客人和减少剩饭。",3);
  pair("civics.respond-to-public-needs","按群众意见、政策回应和后续反馈整理材料","证","延长服务时间公告","看措施怎样回应需求","试行后的使用者回访","看措施效果如何","仅凭公告判定满意","从意见里找原来的不便，从公告看具体回应，再从回访核对改善程度。三份资料要对准同一问题。",2);
  pair("civics.restate-two-class-discussion-ideas-before-naming-the-shared-work","先说清两条意见，再找能一起做的事","对","小林想按颜色分书","你想让同色书放一起","小丽想按大小分书","你想让同样大小的靠近","先替大家宣布答案","先让两位伙伴都听见自己的意思。大家想把书角收拾好，可以一起试摆后决定怎样分。",4);
  pair("civics.reward-next-skill","给未来奖章配上一项看得见的练习","行","想给自己健身奖","下次按计划锻炼","想给自己思考奖","下次多想一种办法","只画一枚奖章","把奖章的名字变成一件别人也看得见的练习，做过再说说结果。",0);
  pair("civics.school-activity-value","用自己的经历回应校园活动有没有用","证","参加校报采访","学会追问具体细节","参加园艺记录","学会比较叶片变化","只写活动很好玩","具体说自己在活动里试了什么、后来会了什么，别人就能听懂你为什么觉得有用。",5);
  pair("civics.school-experience-long-term","用长期变化说明初中经历的影响","时","小组项目学着分工","记录当时的经历","以后合作总先分任务","记录延续的习惯","推断从未遇过困难","从当时的分工方法追踪到后来反复使用的习惯，才能看出这段经历的长期影响。",4);
  pair("civics.school-history-comparison","用校史实物与访谈相互印证办学变化","证","两张注明年份的校舍照","对照建筑外观","同期课表和教师访谈","了解教室怎样用","只凭外观判定上课次数","先核对是不是同一所学校、同一幢楼。外观变化查照片，使用频率还要对照课表和讲述。",0);
  pair("civics.school-life-kindness-opens","从小动作看出怎样为身边人提供恰好的便利","行","同伴双手都抱着书","帮忙扶门","同学书包没拉上","提醒他拉好","擅自翻看他的东西","找到对方此刻的不便，给恰好需要的帮助。可以先问一声，尊重他自己的选择。",4);
  pair("civics.school-life-reflection-occasion","在平常经历中找出值得回想的选择","行","展示成功想保留经验","回看哪次练习有用","活动延迟想找到原因","对照各环节用时","只看有没有得奖","成功和不顺利的经历都值得回顾。找到一个具体选择，想想下一次要继续还是调整。",2);
  pair("civics.school-life-value-opportunity","把珍惜自己的表现落实到认真准备和接纳不足","证","上台前多次计时练习","重视准备过程","同伴说重点还不清楚","获得修改线索","仅看穿着判断努力","珍惜展示机会可以从认真准备看出来。听到不足后，选一个地方再练，也是在照顾自己的成长。",0);
  pair("civics.school-memory-interview","分清受访者的初中回忆和采访者的发现","配","长辈说当年自己先问路","记录长辈原话","我准备试着画路线","记录自己的尝试","说同龄人都这样做","把长辈讲述的经历和自己的想法分开记录。借鉴他人的办法还需看自己学校的实际条件。",1);
  pair("civics.school-skills","从两次表现找出上学后新学的本领","时","过去要同伴帮忙查字","记录起初表现","现在可以独自查字","对照同一项本领","拿跑步成绩作比较","过去和现在都说查字这件事，才看得清进步在哪里。换成另一件事就难比较了。",4);
  pair("civics.science-goal","从身边的好奇心开始学科学","行","想看一天中影子怎样变","不同时刻记影长","想知道名称的由来","查阅资料核对","直接照搬猜想","观察可以记录眼前的变化。想知道名称的来历，还可以在可靠的资料里查找。",3);
  pair("civics.season-joy-detail","用一个季节里的自然变化讲自己的乐趣","配","蝌蚪在水里游","读春天这一段","大雁排队往南飞","读秋天这一段","认定两季完全一样","一件小发现就能讲季节的乐趣。说出自己什么时候、在哪里看到了什么。",3);
  pair("civics.self-image-metaphor","从想象中的自己找出平日可以练习的特点","意","想像小树一样成长","每天学一点本领","想像小灯一样照亮人","主动给同伴讲难题","要求真的变成物品","想象能帮你说出心愿，平时的一件小事能让别人看见你正在练习什么。",2);
  pair("civics.self-portrait-evidence","用具体经历检验对自己的概括","证","我在两次小组会做记录","了解这两次的表现","想检验是否一向细心","还要比较其他场合","断定我从不出错","两次经历只是一部分。要了解自己在不同场合是否都细心，还要看看其他具体表现。",1);
  pair("civics.separate-a-teacher-s-observed-action-from-a-possible-reason","把看到的老师举动和猜测的用意分开","意","老师问我有没有带伞","听见的问话","老师也许担心我淋雨","猜测问话的原因","确定老师心里怎么想","老师问了什么可以照实记录。“也许”给老师真正的用意留下了核对的余地。",5);
  pair("civics.separate-an-explanation-from-observation-in-science-history","在科学史材料里把提出解释与观察记载分开","证","当晚记录的天体位置","一项观察资料","猜想天体沿圆周移动","一种待检验的解释","只凭猜想宣布证实","天体位置可以反复核对，运动规律要接受观测检验。遇到不符的记录，还要检查原来的解释。",0);
  pair("civics.separate-program-pleasure-from-learning","把节目的趣味和学到的本领分开举例","意","看到有趣情节笑了","说明我看得开心","用节目教的方法做新题","提供迁移学习证据","以观看次数代替学会","节目有趣与学到本领可以同时发生。把看到的方法用到新任务上，是能检验的学习证据。",3);
  pair("civics.separate-replaying-an-event-from-reflecting-on-ones-decision","在回忆经过后追问自己当时为什么这样做","意","我先答应了两件事","回忆当时的经过","我没查时间才撞期","反思自己的决定","只评论别人做得慢","先说发生了什么，再回头想自己当时为什么这样决定。下次答应前，可以先查时间。",5);
  pair("civics.shopping-request-facts","遇到购物问题时把实际情况和希望的处理分开说","行","收到尺寸和约定不同","先列订单和实物尺寸","已确认尺寸不符","和家人商量换货请求","只说这家店不好","先把约定和实际差别写具体。想怎样处理是接下来的请求，要和家人一起商量。",3);
  pair("civics.show-the-step-a-peer-needs-to-repeat-a-shared-method","示范伙伴没看清的一个步骤","行","同桌问哪边先折","只示范先折的那边","同桌想试一试","让他自己折一遍","替他全做完","找到伙伴没看清的那一步。慢慢做给他看，再请他亲手试试。",0);
  pair("civics.space-milestone-target","分清无人飞行和航天员首次太空漫步","配","神舟一号","核对无人飞行任务","神舟七号","核对航天员出舱","标成首次载人飞行","神舟一号的无人飞行和神舟七号的航天员出舱是不同的任务。标注里程碑时要核对任务目标。",2);
  pair("civics.sunny-second-plan","活动遇到变化时找出还可以做的事","行","天气适合户外活动","按约定去公园","天气有变化不宜外出","商量改成室内阅读","忘了告诉伙伴","天气变了，还可以换个活动。先同伙伴商量好，让大家知道新的约定。",1);
  pair("civics.tell-a-before-practice-after-story-about-how-one-ability-grew","把原先不会、练过什么和现在会什么说完整","时","从前不会独立整理书架","跟着同伴练分类","练过后想看看进步","自己按类排一遍","只说我长高了","学会本领有一个过程。说清以前哪里不会、练过哪一步，再用自己完成的事说明进步。",2);
  pair("civics.test-a-small-design-against-an-everyday-need","用试用结果判断小设计有没有解决原来的不便","证","试用者说图案好看","得到外观评价","同任务前后找笔计时","比较取用是否方便","只问设计者喜欢吗","装饰效果可以问使用者喜不喜欢。要看能否更快找到笔，前后测试的任务和物品也应相同。",3);
  pair("civics.thank-a-teacher-for-specific-work","根据老师做的一件事表达感谢","对","老师课前做好字卡","谢谢字卡帮我认字","老师课后陪我练讲","谢谢您听我试讲","只说老师真忙","说一说老师课前做了什么、课后又帮了什么。讲清自己得到的帮助，感谢就更具体。",3);
  pair("civics.theory-outline-functions","按作用区分理论内容概括和方法概括","配","这一组在讲理论主张","归入主要内容","这一组讲如何认识问题","归入立场观点方法","仅按条目的长短分组","先读每组材料的功能说明。理论讲了什么和用什么方法理解问题，需要分别整理。",5);
  pair("civics.thrift-saying-action","把节俭格言用在家里和学校的一件小事上","行","想珍惜每粒粮食","按需要少量盛取","想让纸张物尽其用","用完空白的背面","把节俭两字写更大","珍惜粮食和充分用纸都能体现节俭。把格言放回家里和学校的具体做法中去。",5);
  pair("civics.trace-a-careless-error-to-a-specific-missed-step","根据发生的事找出疏漏在哪一步","行","看错题里一个字","读题时指着读","做完忘了再看一遍","留点时间检查","只说我很马虎","先找出漏了哪一步。读错字就在读题时多留心，忘了检查就在交前看一遍。",4);
  pair("civics.trace-a-personal-dream-to-an-experience","把一个人的梦想与促成它的经历连起来","时","第一次看见老师做实验","写下梦想从哪里来","长大想做科学家","写下我的愿望","当成已经完成的事","见到的一件事能种下梦想。说清楚最初的经历，再讲长大以后想做什么。",4);
  pair("civics.trace-how-facility-damage-blocks-other-users-tasks","由设施受损具体说明哪些人无法完成原来的事","配","路牌字迹损坏","初来者难找方向","公园长椅损坏","走累的人难坐下","只看维修花了多少钱","路牌原本帮人找方向，长椅让人休息。少了这些功能，具体受影响的人就找到了。",3);
  pair("civics.trace-public-places-in-a-day-story-by-shared-use","在一天的故事里按公共用途找出经过的场所","配","早上乘公交","多人共同乘车","下午到公共图书馆","大家能一起阅览","只看离家远不远","想想这处地方给哪些人用，大家在那里一起做什么。离家近远解释不了它的公共用途。",0);
  pair("civics.training-attendance-vs-mastery","区分了解急救常识参加培训与完成技能评估","证","培训签到记录","参加过培训","评估达到标准","对应技能通过评估","只看介绍就算学会","看过介绍、参加培训和通过评估分别需要相应记录。填写档案时要保留评估的具体范围。",3);
  pair("civics.transition-first-attempt","把初中生活的新期待落到第一项尝试","行","新学校有许多社团","先去了解一次活动","新班级还不熟悉","试着问候一位同学","一开始就全参加","从新发现里挑一件今天可以试的小事。第一次尝试后，再根据感受调整自己的安排。",3);
  pair("civics.translation-and-stamp","区分译本出版与纪念邮票发行","证","陈望道的中文全译本","了解中文阅读条件","后来发行的纪念邮票","了解后人怎样纪念","把邮票当翻译手稿","译本让中文读者有机会读到作品，邮票说明后人怎样纪念这件事。记日期时要分开写。",0);
  pair("civics.turn-a-teacher-interview-question-into-a-specific-story","把采访提纲里的问题接到一件真实工作","对","想知道任教年数","您教了多少年","想听一次难忘的课","那天发生了什么","我替您说一定很开心","问年数能得到一个数字。想听具体的工作故事，还可以追问那一天的人和事。",2);
  pair("civics.turn-a-venue-observation-into-an-actionable-visitor-instruction","把场馆里观察到的问题写成可执行的参观须知","行","展板前背包挡住文字","请勿把包靠在展板上","互动区入口有人逆行","请按入口箭头进场","只写请大家注意","把提示写到能照着做的程度。说明在哪里、要做什么，如果有例外，还要交代适用条件。",5);
  pair("civics.turn-an-observed-school-problem-into-a-supported-prevention-plan","按已知原因和可复查结果设计预防措施","行","有记录显示标牌被遮挡","清开遮挡后再观察","只知道同学常常走错","先查常在哪处走错","先公开出错者姓名","已核实的原因能支持对应的措施。原因还不明就先观察，用匿名计数复查问题有没有减少。",3);
  pair("civics.update-a-shared-facility-record-only-when-evidence-shows-the-function-returned","按最新观察区分设施已登记和功能已恢复","证","已收到报修回执","登记为已报修","复查发现能正常使用","更新为已恢复","提交时就写已修好","回执说明问题已经报上去。等到复查发现原来的功能能用了，才可以把记录改为已恢复。",4);
  pair("civics.use-a-teacher-s-own-stated-reason-when-describing-a-meaningful-moment","用老师亲口说的理由说明某个教学时刻的意义","意","老师说高兴你愿意倾诉","老师看重这份信任","老师说高兴你独立完成","老师看见我的进步","替老师说只看分数","原因尽量用老师自己的话来说明。把他说的“愿意告诉我”和“能自己做了”分别记下来。",5);
  pair("civics.use-one-shared-cue-to-coordinate-a-class-start","用大家看得懂的一个信号一起开始","行","卡片写着准备","大家等一等","卡片换成开始","全组一起开始","谁先想动谁先开始","同一个信号要让大家都明白。先准备，看到约好的开始信号再一起开始。",0);
  pair("civics.use-polite-timing-with-a-teacher","选在合适的时候向老师说话","对","老师正和同学说话","我等一等","老师转身示意我说","老师好，我想问个问题","打断别人先说完","老师忙着说话时可以等一等。得到回应后先问好，再说明自己想问什么。",3);
  pair("civics.virtue-book-recommendation","以可查的故事片段和理由推荐美德读物","配","推荐诚信主题的书","选出如约归还的情节","推荐互助主题的书","选出结伴渡过难关的情节","只报出封面颜色","推荐书时补上书名，再选一个能查到的情节。人物作出的选择，能帮助你说明推荐理由。",2);
  pair("civics.virtue-reading-to-practice","区分读过美德故事与在生活中落实美德","行","读到守信的道理","如约归还同伴的书","读到体谅的道理","让抱着东西的人先过","只把道理背下来","读过故事是一段学习经历。写自己怎样实践时，还要说出遇到的事和你作出的选择。",5);
  pair("civics.visitor-question","向科技工作者请教时追问具体经历","对","听说改进了水壶","是哪处设计方便倒水","听说已经在学校试用","同学试用后怎样说","只问获得几个奖","沿着介绍中的一件事追问做法和使用效果，才能知道研究怎样帮助大家的生活。",4);
  pair("civics.voice-and-comment","分辨亲历者的回答与采访者的评价","配","长征亲历者的回答","交代行动者的想法","斯诺对长征的评价","注明观察者的理解","两种话算同一人说的","引用前先标明谁在说话。亲历者讲自己的想法，采访者也可能写下自己的理解和评价。",3);
  pair("civics.work-recommendation","用作品中的具体片段说明推荐理由","配","作品简介列出人物","确认表现对象","片中两人互相扶持","说明怎样表现互助","只列播放量","推荐作品先说明作品名称和表现对象，再找一个能扣住主题的片段解释理由。",0);
  pair("civics.work-study-and-dignity","从不同奋斗经历中提取共同的成长启示","证","甲边工作边学习","记录甲的选择","乙另选时间继续读书","记录乙的选择","要求人人走同一路","每个人克服困难的路径可以不同。把经历分别写清，再概括他们都没有放弃学习的共同点。",5);
  pair("civics.world-time-links","分辨同一时刻发生的事情与真正的跨地互动","证","两地同一刻都在上课","仅见并列活动","伙伴收到提问并回信","能确认信息往来","推断两地总有合作","同时出现不一定有交流。用发问、收信和回复串起联系，再想想可以根据反馈调整什么。",1);
  pair("civics.write-a-specific-thank-you-for-a-school-staff-member-s-contribution","在感谢卡里写清某位校内工作人员的实际贡献","对","工友擦净走廊","谢谢您让走廊更整洁","图书员指引书架位置","谢谢您帮我找到书","只说今天真开心","先说清楚哪位工作人员做了什么，再添一句这件事给你带来的方便。",0);

  // The numerical cases use explicit sample data, never live statistics.
  const board=(headline)=>rect(0,0,360,200,'#edf6f3',0)+grid()+
    rect(0,0,360,33,ink,0)+txt(180,22,headline,paper,15);
  const fmt=n=>+n.toFixed(2);
  const meter=(x,y,w,amt,whole,color,h=15)=>rect(x,y,w,h,'#dae6e6',4)+rect(x,y,w*amt/whole,h,color,4);
  const rail=(i,lo,hi,v,x=41,y=171,w=278)=>{
    const u=w/(hi-lo),pos=x+u*(v-lo);
    return line(x,y,x+w,y,'#abc7c6',5)+line(x,y,pos,y,teal,5)+
      txt(x-19,y+5,lo,ink,13)+txt(x+w+19,y+5,hi,ink,13)+grip(pos,y,i,u);
  };
  const select=(i,j,k,x,y,w,s)=>tap(i,j,chip(x,y,w,s,j===k));

  lab('civics.age-rule-endpoints','活动报名前，年龄怎样算？','forum-age',
    '虚构社团只按活动当天的周岁分组。调年龄、换项目，检查边界。“已满”含本数，“未满”不含本数。',
    [range('当天周岁',6,15,10,'岁'),choose('项目',['绘画','模型'])],'核对报名条件',([n,k])=>{
      const lo=k?10:7,hi=k?14:10,fit=n>=lo&&n<hi;
      const image=board('报名表 · '+(k?'模型组':'绘画组')+' · 已满 '+lo+' 岁且未满 '+hi+' 岁')+
        repeat(10,i=>{
          const x=36+32*i,v=i+6,yes=v>=lo&&v<hi;
          return tap(0,v,rect(x-14,62,28,48,yes?mint:paper,6,v===n?ochre:'#c2d4d3',v===n?2.5:1)+
            txt(x,90,v,yes?jade:ink,15)+(v===n?path('M'+(x-7)+' 49h14l-7 9Z',ochre):''));
        })+txt(180,137,'绿色是可报年龄 · 橙框是 '+n+' 岁',ink,15)+rail(0,6,15,n);
      return [image,'当前 '+n+' 岁。对照上边界 '+hi+' 岁，能参加所选项目吗？',
        (fit?'符合。':n<lo?'还没到最低年龄。':'已达到或超过年龄上限。')+
        '这个项目收 '+lo+' 至 '+(hi-1)+' 周岁的成员。换项目时要换到对应的那一行。'];
    });

  lab('civics.calculate-attendance-time-using-the-recorded-day-count-and-keep-activities-distinct','这一个月在校多久？','forum-days',
    '示例日程每天在校 6 小时，上课 4 小时，集体活动 1 小时，午餐和休息 1 小时。拉动在校天数，点不同色块比较。',
    [range('实际在校天数',1,22,18,'天'),choose('统计范围',['全部在校时间','上课','集体活动','午餐和休息'])],'算一算',([n,k])=>{
      const hours=[6,4,1,1][k],name=['在校','上课','集体活动','午餐和休息'][k];
      return [board('一天里的 6 个小时')+repeat(6,i=>{
        const v=i<4?1:i-3,x=23+i*53,on=k===0||k===v;
        return tap(1,v,rect(x,50,48,43,on?[blue,blue,jade,ochre][v]:paper,6)+
          txt(x+24,77,['','课','活动','休息'][v],on?paper:ink,15));
      })+textDays()+rail(0,1,22,n),
        '一天'+name+' '+hours+' 小时。用实际在校的 '+n+' 天来算一算。',
        n+' × '+hours+' ＝ '+(n*hours)+' 小时。全部在校时间是 '+(6*n)+' 小时。安排小组活动还要问大家什么时候都方便。'];
      function textDays(){
        return repeat(22,i=>dot(33+14*i,116,5.5,i<n?teal:'#c6d8d7'))+
          txt(180,144,'记录了 '+n+' 天 · 每天'+name+' '+hours+' 小时',ink,15);
      }
    });

  lab('civics.choose-the-denominator-for-domestic-and-worldwide-rail-shares','同一段里程，两种占比','forum-shares',
    '这里用假设数值练习，单位都是万千米。国内高铁同时属于国内铁路和全球高铁。拖动同一分子，再点选比较范围。',
    [range('国内高铁',1,8,4,'万千米'),choose('问题',['国内构成','全球份额'])],'核对分母',([n,k])=>{
      const ds=[16,8],labels=['国内铁路','全球高铁'],den=ds[k];
      return [board('绿色为国内高铁 · '+n+' 万千米')+
        repeat(2,i=>{
          const y=i*49+44;
          return tap(1,i,rect(9,y-4,342,45,i===k?paper:'transparent',6,i===k?teal:'none')+
            txt(55,y+24,labels[i],ink,14)+
            repeat(ds[i],j=>rect(103+13*j,y+6,11,24,j<n?jade:'#b9cee1',2))+
            txt(331,y+24,ds[i],blue,15));
        })+rail(0,1,8,n),
        '选中了'+labels[k]+'，每小格代表 1 万千米。求'+(k?'全球份额':'国内构成')+'时，应把哪一行看作整体？',
        n+' ÷ '+den+' ＝ '+fmt(100*n/den)+'%。'+(k?'分母是全部高铁的世界总里程。':'分母含国内高铁和其他国内铁路。')+
        '同一段路放到不同整体中，占比也会不同。'];
    });

  lab('civics.compare-online-orders-with-deadline','看得见的到货日和总价','forum-orders',
    '甲店标价 32 元，另收 6 元运费，第 3 天送到。乙店 34 元包邮，第 5 天送到。按预计到货日检查，截止当天到也算及时。',
    [range('最晚到货日',2,7,4,'天'),range('总预算',30,42,35,'元')],'筛选可行订单',([day,budget],shown)=>{
      const due=[3,5],cost=[38,34],fit=i=>day>=due[i]&&budget>=cost[i];
      return [board('预计到货 · 截止第 '+day+' 天 · 预算 '+budget+' 元')+
        repeat(2,i=>{
          const y=61+51*i;
          return txt(46,y+5,pairName[i]+' '+cost[i]+' 元',ink,14)+
            repeat(7,j=>rect(82+34*j,y-16,30,32,j+1===due[i]?blue:j<day?mint:paper,4)+
              txt(97+34*j,y+5,j+1,j+1===due[i]?paper:ink,14))+
            (shown?tick(336,y,fit(i)):'');
        })+line(80+34*day,39,80+34*day,139,ochre,2,'4 4')+rail(0,2,7,day),
        '蓝格是送到的日期。甲共花 32 ＋ 6 ＝ 38 元，乙共花 34 元。两项条件要同时满足。',
        pairName.map((s,i)=>s+'店'+(fit(i)?'符合两项要求':[budget<cost[i]?'超出预算':'',day<due[i]?'送达太晚':''].filter(Boolean).join('且'))+'。').join('')+
        (fit(0)||fit(1)?'到货日期仍是预计值。':'可重新商量采购办法，不能漏算运费。')];
    });

  lab('civics.find-paper-parts','纸加工以后，哪儿还是纸？','forum-paper',
    '选本子或手提袋，看看它是怎样做成的。点一个部位，找出用纸做的地方。这里只看图里的样品。',
    [choose('样品',['线装本','布提手纸袋']),choose('选一处',['主体','连接处']),range('制作进度',1,3,3,'步')],'拆开看材料',([k,part,n])=>{
      const side=k?'布提手':'棉线',body=k?'袋身':'书页',done=n===3;
      let obj='';
      if(n===1)obj=repeat(3,i=>rect(144-i*8,51+i*6,94,72,paper,2,teal));
      if(n>1&&k)obj=path('M120 80H218L237 68H139Z','#dca95c',ochre)+
        path('M218 80L237 68V131L218 143Z','#c99542',ochre)+
        tap(1,0,rect(120,80,98,63,'#ffe0a1',2,part?ochre:jade,part?1:3)+txt(169,118,'纸袋',ink,16))+
        (done?path('M144 87C144 30 194 30 194 87','none',part?jade:blue,6):'');
      if(n>1&&!k)obj=rect(124,47,117,95,paper,4,blue)+
        rect(117,42,117,95,mint,4,part?teal:jade,part?1:3)+
        repeat(4,i=>line(152,71+i*12,218,71+i*12,teal,1.3))+
        (done?repeat(5,i=>line(111,56+i*17,131,56+i*17,part?jade:blue,5)):'');
      obj+=tap(1,0,rect(143,87,80,46,'transparent',1));
      if(done)obj+=tap(1,1,k?rect(135,40,69,46,'transparent',1):rect(95,41,46,96,'transparent',1));
      return [board((k?'纸袋':'本子')+' · '+['','备好纸张',k?'折出袋身':'对齐书页','装上'+side][n])+obj+
        select(1,0,part,63,104,88,body)+select(1,1,part,295,62,98,side)+rail(2,1,3,n),
        done?'想一想，'+(part?side:body)+'用的是什么材料？':'试着把进度拖到第 3 步，看看还要添上什么。',
        (part?side+'是另外加上的，材料是'+(k?'布':'棉线')+'。':body+'用的是纸。')+
        (k?'纸折好可以装东西，提手让人方便提。':'纸张可以写字，用线装好就能一页页翻。')];
    });

  lab('civics.five-four-six-lower-age-table','把事项放回原来的一行','forum-rows',
    '模拟社团的两张公告。校报组报名须满 10 岁，交流会发言须满 12 岁。点选事项，再试着给它配上年龄和材料来源。',
    [choose('要记录的事',['报名','发言']),choose('年龄条件',['已满 10 岁','已满 12 岁']),choose('根据',['报名公告','发言须知'])],
    '核对三栏',([a,b,c],shown)=>{
      const data=[['报名','发言'],['已满 10 岁','已满 12 岁'],['报名公告','发言须知']],pick=[a,b,c];
      return [board('虚构活动表 · 一行对应一件事')+repeat(3,i=>{
        const x=64+116*i;
        return txt(x,55,['事项','条件','来源'][i],blue,15)+repeat(2,j=>tap(i,j,
          rect(x-54,66+48*j,108,41,pick[i]===j?jade:paper,6)+
          txt(x,92+48*j,data[i][j],pick[i]===j?paper:ink,15)))+
          (shown?tick(x,177,pick[i]===a):'');
      }),data.map((arr,i)=>arr[pick[i]]).join(' · ')+'。三栏在同一行吗？',
        (a===b&&a===c?'对应正确。':'重新对照这一行。')+data[0][a]+'要'+data[1][a]+'，查'+data[2][a]+'。这里只判断活动条件，公民身份要看国籍。'];
    });

  lab('civics.focus-and-time','做同样的事，中间停了多久？','forum-focus',
    '两次都从 15 时 20 分开始。第一次整理卡片用 18 分钟。第二次也操作 18 分钟，中途停了一会儿。拖动橙色把手改变停顿时间。',
    [range('中途停顿',0,15,7,'分钟'),choose('第二次任务',['整理同一组卡片','整理另一组卡片'])],'能这样比较吗？',([pause,k])=>{
      const end=n=>'15 时 '+(38+n)+' 分';
      return [board('绿色是动手时间 · 橙色是中途停顿')+
        repeat(2,i=>{
          const y=58+55*i,gap=i*pause*7;
          return txt(47,y,pairName[i],ink,15)+rect(74,y-13,63,17,jade,2)+rect(137,y-13,gap,17,orange,1)+
            rect(137+gap,y-13,63,17,jade,2)+txt(75,y+23,'开始',ink,13)+
            txt(211+gap,y+23,end(i*pause),blue,13);
        })+rail(0,0,15,pause),
        '第一次到 '+end(0)+'，第二次到 '+end(pause)+'。'+(k?'两次整理了不同的卡片。':'两次卡片相同。'),
        '总用时相差 '+pause+' 分钟。'+(k?'卡片不同，不能据此判断同一任务中分心对用时的影响。':
          '这个例子固定了动手时间，停顿计入总用时。要判断平时的影响，还需多次对照。')];
    });

  lab('civics.global-classroom-land-share','给地球的百格图上色','forum-oceans',
    '整图代表地球表面，每格代表 1%。模型取海洋约 71%、陆地约 29%。点方格调整已涂的数量，试着涂出指定的部分。',
    [choose('想涂的部分',['海洋','陆地']),range('已涂格数',0,100,40,'格')],'核对面积',([k,n],shown)=>{
      const aim=k?29:71,name=k?'陆地':'海洋',color=k?jade:blue;
      return [board('100 个等面积方格 · 看面积占比')+
        repeat(100,i=>tap(1,i+1,rect(20+i%10*14.7,42+Math.floor(i/10)*14.7,13.6,13.6,i<n?color:paper,1)))+
        txt(255,73,name+'面积',ink,16)+txt(255,111,n+'%',color,29)+
        pill(255,152,137,shown?(n===aim?'正好':(n>aim?'少涂 ':'再涂 ')+Math.abs(aim-n)+' 格'):'剩下 '+(100-n)+' 格',color),
        '你为'+name+'涂了 '+n+' 格，剩下 '+(100-n)+' 格。'+(n===100?'可用滑块从零重试。':''),
        (n===aim?'符合模型。':'目标是 '+aim+' 格。')+'整图是地球表面积。这组比例不能用来推算海水体积，也不能说明可用淡水占多少。'];
    });

  lab('civics.pep54-9b-supply-buffer','哪一天开始缺料？','forum-buffer',
    '课堂模型假设每天用量固定，停供结束后的次日开工前恢复供给。橙色表示缺料，绿色表示用库存，蓝色表示供给恢复或不依赖这项原料。',
    [range('停供天数',1,10,6,'天'),range('库存可用',0,10,4,'天'),choose('观察环节',['依赖该原料','不使用该原料'])],
    '找出受影响的时间',([days,stock,free])=>{
      const loss=free?0:Math.max(0,days-stock);
      return [board('逐天看供应 · 第 1 天起暂停供给')+
        repeat(10,i=>{
          const x=24+31.5*i,color=free||i>=days?blue:i<stock?jade:orange;
          return txt(x+14,65,i+1,ink,14)+rect(x,76,28,39,color,5)+
            txt(x+14,101,free?'通':i>=days?'到':i<stock?'存':'缺',color===orange?ink:paper,14);
        })+line(22,124,22+days*31.5,124,ochre,3)+txt(180,145,'停供 '+days+' 天 · 库存 '+stock+' 天',ink,14)+
        rail(0,1,10,days),
        '第 '+(days+1)+' 天恢复供应。'+(free?'这个环节不用该原料。':'这个环节需要该原料。'),
        free?'只看这项原料的直接影响，不使用它的环节没有缺料天数。其他关联需要另查。':
        loss?'从第 '+(stock+1)+' 天起缺料。'+days+' − '+stock+' ＝ '+loss+' 天。若用量改变，需要重新估算。':
        '库存覆盖了整个停供期。恢复供给前还有 '+(stock-days)+' 天用量的余量。'];
    });

  lab('civics.read-four-development-graphs-without-ranking-unlike-raw-units','四张图，只对齐年份','forum-indices',
    '为练读图而编的五年数据，并非实际统计。每行独立缩放，纵轴均从 0 起。移动竖线对照同一年，再选择一项比较首年和当前年。',
    [range('第几年',1,5,4,'年'),choose('关注指标',['毕业生','专利授权','公路里程','财政收入'])],
    '检查比较依据',([year,k])=>{
      const data=[['毕业生','万人',[8,10,10,12,13]],['专利授权','项',[80,92,72,105,110]],
        ['公路里程','千米',[20,23,24,24,27]],['财政收入','亿元',[6,8,9,8,10]]];
      const [name,unit,arr]=data[k],n=arr[year-1],change=n-arr[0],pos=110+32*(year-1);
      return [board('第 '+year+' 年 · 各行单位和尺度不同')+
        repeat(4,i=>{
          const [label,u,v]=data[i],y=54+i*30;
          return tap(1,i,rect(8,y-15,344,29,i===k?paper:'transparent',5)+txt(50,y+4,label,i===k?jade:ink,14)+
            repeat(5,j=>{
              const h=v[j]*23/Math.max(...v);
              return rect(100+32*j,y+11-h,20,h,j===year-1?ochre:i===k?jade:'#7ba7b7',2);
            })+txt(300,y+4,v[year-1]+' '+u,ink,14));
        })+line(pos,37,pos,167,ochre,1.2,'2 3')+rail(0,1,5,year,110,177,128),
        name+'从第 1 年的 '+arr[0]+' '+unit+' 到第 '+year+' 年的 '+n+' '+unit+'。',
        (year===1?'当前就是首年。':name+'与首年相比'+(change?'变化 '+(change>0?'+':'')+change+' '+unit:'没有变化')+'。')+
        '单位不同，不能把四行原数相加或按柱高排名。同步变化也不能单独证明因果。'];
    });

  lab('civics.revise-wish-list-after-checking-supplies','清单上还能划去几样？','forum-supplies',
    '周五做海报要 6 张纸、4 支彩笔。先点一行，再数一数现有的物品。绿色已经有，虚框还缺，多出的放在右边。',
    [choose('查看',['纸张','彩笔']),range('已有纸张',0,8,7,'张'),range('已有彩笔',0,8,2,'支')],
    '更新采购清单',([k,s,p])=>{
      const numbers=[s,p],needs=[6,4],items=['纸','彩笔'],units=['张','支'];
      const gap=(i)=>Math.max(0,needs[i]-numbers[i]);
      return [board('周五用 · 先清点，再决定买什么')+repeat(2,i=>{
        const y=66+i*54;
        return tap(0,i,rect(8,y-25,344,50,k===i?paper:'transparent',7)+
          txt(49,y+5,items[i]+' × '+needs[i],ink,14)+repeat(8,j=>{
            const x=91+j*31.5,has=j<numbers[i],need=j<needs[i];
            return (need&&!has?'<rect x="'+x+'" y="'+(y-15)+'" width="24" height="31" rx="3" fill="none" stroke="'+ochre+'" stroke-dasharray="3 2"/>':'')+
              (has?(i?place(x+12,y,path('M-6 13V-8L0-17L6-8V13Z',need?jade:blue)+rect(-5,5,10,5,mint,1)):
                rect(x,y-14,23,30,need?mint:sky,1,need?jade:blue)+ruleLine(x+3,y-3,17,teal)):'');
          })+line(87+31.5*needs[i],y-20,87+31.5*needs[i],y+20,ochre,2));
      })+rail(k+1,0,8,numbers[k]),
        items[k]+'需要 '+needs[k]+units[k]+'，已有 '+numbers[k]+units[k]+'。超过需求的数量不能当成另一种物品。',
        items.map((v,i)=>v+(gap(i)?'还差 '+gap(i)+' '+units[i]:'够用，先划去')+'。').join('')+'周五前只需补齐缺口。'];
    });

  lab('civics.state-electricity-estimate-assumptions','用电量能直接换成排放量吗？','forum-energy',
    '甲乙都记录了一周，甲用 12 度，乙用 8 度。模型中的系数只用来练习，表示每度电按多少千克排放量估算。',
    [range('甲的换算系数',0.2,0.8,0.5,'千克/度',0.1),choose('乙的换算条件',['和甲相同','另用 0.7 千克/度'])],
    '检查估算条件',([a,k])=>{
      const b=k?.7:a,same=Math.abs(a-b)<.001,x=12*a,y=8*b;
      return [board('一周记录 · 单位为千克')+
        repeat(2,i=>{
          const n=i?y:x,p=61+51*i;
          return txt(22,p,pairName[i],blue,15)+txt(89,p,(i?'8':'12')+' 度 × '+(i?b:a),ink,14)+
            meter(136,p-13,144,n,10,i?blue:jade,16)+txt(318,p,fmt(n),ink,15);
        })+repeat(7,i=>txt(45+i*45,148,fmt(.2+i*.1),ink,13))+
        line(45,172,315,172,'#aec9c8',5)+grip(45+(a-.2)*450,172,0,450),
        '甲约 '+fmt(x)+' 千克，乙约 '+fmt(y)+' 千克。两次换算的假设'+(same?'相同。':'不同。'),
        same?'同一时段、同一系数，甲比乙多用 4 度，估算排放量多 '+fmt(x-y)+' 千克。':
        '用电量和换算系数同时变化，不能把排放量差异只归因于用电量。把乙也按 '+a+' 换算再比较。'];
    });

  lab('civics.waste-unused-portion','哪部分还能用却丢掉了？','forum-waste',
    '一包有 12 张完好的纸。做完海报后，剩下的纸都还能用。改变用量和剩余纸张的去向，看看哪一部分造成了浪费。',
    [range('实际用掉',0,12,6,'张',2),choose('剩余纸张',['全收好','收好一半','全丢弃'])],
    '分清剩余和浪费',([n,k])=>{
      const left=12-n,lost=k*left/2,keep=left-lost;
      return [board('蓝色已使用 · 绿色收好 · 橙色丢弃')+
        repeat(12,i=>{
          const x=39+i%6*48,y=44+Math.floor(i/6)*52,c=i<n?blue:i<n+keep?jade:ochre;
          return rect(x,y,36,45,c,3)+path('M'+(x+23)+' '+y+'v13h13Z','#ffffff64')+
            txt(x+18,y+32,i<n?'用':i<n+keep?'留':'丢',paper,15);
        })+rail(0,0,12,n),
        '用掉 '+n+' 张，剩下 '+left+' 张，其中收好了 '+keep+' 张。',
        '丢掉仍可用的纸共 '+left+' − '+keep+' ＝ '+lost+' 张。'+
        (lost?'下次先按需要取纸，剩下的收起来再用。':'这次没有丢掉可用的纸。')];
    });

  // Three different rules applied to the same exhibition. These are
  // fictional notices, not extracts from legal provisions.
  lab('civics.five-four-six-lower-modal-cards','公告里的一个词能换吗？','forum-wording',
    '这是一份模拟画展公告。换一条原句，再试着改写提示牌上的动词，比较参观者还可以怎样选择。',
    [choose('原句',['可选作品','须先登记','不能挪画']),choose('改写动词',['可以','必须','不得'],1)],
    '比较前后语气',([rule,v])=>{
      const words=['可以','必须','不得'],acts=['选一件作品欣赏','先在前台登记','移动展出的画'],kinds=['允许','要求','禁止'];
      const sentence=i=>words[i]+acts[rule];
      return [board('校园小画展 · 虚构公告')+
        rect(18,46,324,42,paper,7)+txt(54,72,'原句',ink,15)+txt(216,72,sentence(rule),blue,16)+
        repeat(3,i=>select(1,i,v,70+i*110,115,96,words[i]))+
        rect(18,142,324,43,ivory,7)+txt(54,169,'改写',ink,15)+txt(216,169,sentence(v),ochre,16),
        '改写后是“'+sentence(v)+'”。和原来的要求一样吗？',
        (v===rule?'意思保留了。':'从'+kinds[rule]+'改成了'+kinds[v]+'，意思变了。')+
        '原来“'+sentence(rule)+'”表示'+['可以选，也可以不选。','登记是要完成的一步。','这件事被明确禁止。'][rule]+
        '转述时要同时保留动词和具体事项。'];
    });

  lab('civics.five-four-six-lower-power-arrows','谁组成谁，谁监督谁？','forum-arrows',
    '对照关系图的文字说明。先挑一组，再点箭头调方向。组成从成员指向整体，监督从监督者指向被监督者。',
    [choose('关系',['组成','监督']),choose('箭头朝向',['向右','向左'])],'检查起点和终点',([k,rev])=>{
      const names=k?['同级人民政府','人民代表大会']:['人大代表','人民代表大会'];
      const rel=k?'监督':'组成',left=k?1:0;
      const hall=(x,y)=>place(x,y,path('M-28-13L0-28L28-13Z',blue)+
        repeat(4,j=>rect(j*13-22,-10,6,20,blue,1))+rect(-30,12,60,5,blue,1));
      const figure=(x,label,group)=>rect(x-65,51,130,100,paper,9)+
        (group?repeat(3,i=>person(x+(i-1)*26,109,i===1?jade:blue,.95)):hall(x,90))+
        txt(x,137,label,ink,15);
      const flip=rev?'M212 104H147M160 95L147 104L160 113':'M147 104H212M199 95L212 104L199 113';
      return [board('读图时把箭头念成一个动词')+figure(75,names[0],!k)+figure(285,names[1],false)+
        tap(1,1-rev,rect(142,51,76,100,'transparent')+txt(180,82,rel,ink,15)+
          path(flip,'none',ochre,3.5)+txt(180,134,'换方向',ochre,14))+
        txt(180,181,'先找起点，再看箭头指向哪里',jade,14),
        '你的图从'+names[rev]+'指向'+names[1-rev]+'，箭头表示“'+rel+'”。',
        (rev===left?'方向正确。':'把箭头换个方向试试。')+(k?'人民代表大会监督同级人民政府。监督还要看清是否对应同一级。':'人大代表组成人民代表大会。代表是成员，人民代表大会是整体。')];
    });

  lab('civics.five-four-six-lower-work-right','给转载记录做标记','forum-credits',
    '校园网站展示了一篇文章。试着补齐两份独立记录，再判断目前能核对到什么。这里练习资料分析，不作侵权判定。',
    [choose('网页上的作者姓名',['未见','已见'],1),choose('沟通记录',['未找到','只同意节选','同意全文展示']),choose('展示内容',['一段','全文'],1)],
    '核对展示范围',([named,perm,use])=>{
      const textUse=['一段','全文'][use],match=perm===use+1;
      const doc=(x,heading)=>ruleCard(x,44,155,110,paper)+rect(x,44,155,25,blue,5)+txt(x+77,61,heading,paper,14);
      return [board('网页记录和沟通记录 · 虚构示例')+doc(17,'展示网页')+doc(188,'沟通摘录')+
        tap(0,1-named,rect(23,75,143,31,named?mint:ivory,4)+txt(94,96,named?'作者 · 小田':'未见署名',ink,14))+
        tap(2,1-use,rect(23,112,143,32,sky,4)+txt(94,133,'已展示'+textUse,blue,15))+
        tap(1,(perm+1)%3,rect(194,75,143,69,perm?mint:ivory,5)+
          txt(265,103,['未找到','仅许可节选','许可展示全文'][perm],ink,15)+txt(265,130,'换一份记录',jade,13))+
        txt(180,182,'点两张记录卡，分别改变条件',ink,14),
        '网页'+(named?'已见':'未见')+'署名，展示'+textUse+'。署名能代替许可记录吗？',
        (named?'可核对作者署名。':'网页中尚未核对到署名。')+
        (!perm?'没找到许可记录，无法据此确认许可情况。':match?'展示方式和这条记录写明的范围相符，还要核对具体作品和条件。':
          perm===1?'仅同意节选不能说明已同意展示全文。':'记录写的是全文展示，节选方式是否涵盖还需核对具体约定。')+
        '两项证据不能互相替代。'];
    });

  lab('civics.follow-water-scene','沿着溪水往下看','forum-river',
    '从山间出发，上下拖动小圆点，看看溪水经过什么地方。点一处标记，说说你看到的景物。',
    [range('顺着水流往下看',1,3,2,'处'),choose('我看见',['两山间的溪水','水边的房屋','跨过水面的桥'])],
    '对照画面',([n,guess])=>{
      const pts=[[166,70],[234,116],[147,165]],labels=['两山间的溪水','水边的房屋','跨过水面的桥'];
      const house=(x,y,c)=>place(x,y,rect(-16,-7,32,22,ivory,1)+
        path('M-21-6L0-23L21-6Z',c)+rect(-6,2,11,13,ochre,1));
      return [rect(0,0,360,200,sky,0)+dot(279,22,15,gold)+
        path('M0 49L67 7L157 66L222 19L321 77L360 42V200H0Z','#8bbfb3')+
        path('M0 69Q70 28 169 76Q278 50 360 95V200H0Z','#b8db9f')+
        path('M152 58Q219 87 158 103T123 149Q158 174 99 200H187Q201 165 165 145T197 107Q246 87 167 58Z','#4da7d0')+
        house(240,114,'#ae5329')+house(281,92,'#ad6a36')+tree(315,126,1.1)+tree(75,116,1.36)+tree(38,158,.76)+
        rect(95,157,122,18,'#996340',2)+repeat(11,i=>rect(100+i*10.5,154,8,24,'#f3d39c',1))+
        repeat(3,i=>{
          const [x,y]=pts[i];
          return tap(0,i+1,dot(x,y,i===n-1?21:15,'#ffffff29',i===n-1?ochre:paper,i===n-1?3:2)+
            pin(x,y-21,i===n-1?ochre:blue,i+1));
        })+grip(...pts[n-1],0,47,true),
        '正看第 '+n+' 处，你选了“'+labels[guess]+'”。',
        (n===guess+1?'找到了。':'再看圆圈附近。')+'第 '+n+' 处有'+labels[n-1]+'。'+
        ['从这里能顺着水流往下找。','人们住在靠近溪水的地方。','桥把两边的路连起来。'][n-1]+'看不出来的事可以留着再问。'];
    });

  lab('civics.pep-one-lower-fold-clothes','叠好一件短袖上衣','forum-fold',
    '拖动小圆点，把叠衣服的每一步停下来看看。留意两只袖子往哪里收，再选下一步。',
    [range('图中的步骤',1,3,1,'步'),choose('接下来',['两边往中间折','上下对折','收进衣柜'])],
    '翻看下一步',([n,guess])=>{
      const shirt=(step)=>step===1?
        path('M-26-47L-11-50Q0-30 11-50L26-47L58-29L46-4L32-11V44H-32V-11L-46-4L-58-29Z',mint,jade,2)+
        line(-23,-39,-23,42,blue,1.7,'4 4')+line(23,-39,23,42,blue,1.7,'4 4')+
        path('M-65 9H-32L-41 3M-32 9L-41 15M65 9H32L41 3M32 9L41 15','none',ochre,2.5):
        step===2?rect(-26,-46,52,94,mint,4,jade,2)+line(0,-44,0,45,teal,1.5)+
        path('M-25-44L-1-15L-24-5M25-44L1-15L24-5',sky,blue,1.3)+line(-31,1,31,1,ochre,2,'3 3')+
        path('M38 40Q66 4 39-34L39-21M39-34L51-32','none',ochre,2.5):
        rect(-29,-22,58,49,sky,6,jade,2)+rect(-29,-27,58,48,mint,6,jade,2)+line(-23,15,23,15,teal,1);
      return [board(['','先把衣服铺平','两边已经收好','叠成小方块了'][n])+
        place(123,97,shirt(n),1.03)+repeat(3,i=>select(0,i+1,n,279,58+35*i,98,'第 '+(i+1)+' 步'))+
        rail(0,1,3,n),
        '第 '+n+' 步，看一看衣服的形状。接下来怎么做？',
        (guess===n-1?'对了。':'再看看图中的折线。')+
        ['先把两边往中间折，袖口也要收进来。','两边收好后，再把上下两部分折在一起。','叠好后，放回衣柜方便下次找。'][n-1]];
    });

  return labs;
})();
