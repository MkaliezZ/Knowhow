// All names, figures, notices and venues in these cases are fictional.
// The controls compare consequences and sources, without scoring a learner.
const civicCards=(()=>{
  const {lab,labs,range,choose,ink,blue,teal,sky,mint,jade,gold,orange,ivory,ochre,paper,
    rect,dot,line,path,txt,place,pill,chip,repeat,tap,grip,tree,person,card}=projectLabKit('civic-lab');
  const cards={},red='#ad4938',light='#e2efec',night='#153950';
  const citizen=(x,y,i=0,s=1)=>person(x,y,[jade,blue,ochre,red][i%4],s);
  const title=(a,b)=>rect(7,6,346,32,night,9)+txt(20,27,a,paper,14,'start')+txt(339,27,b,gold,13,'end');
  const check=(x,y,on)=>rect(x-9,y-9,18,18,on?jade:paper,5,jade,1.5)+(on?path('M'+(x-5)+' '+y+'l4 4 7-9','none',paper,2):'');
  function scene(model,names,heading,question,controls,button,render){
    lab(model,heading,model,question,controls,button,render);
    for(const name of names.split('|')){
      const key=name.includes('/')?name:'道德与法治/'+name;
      if(cards[key])throw Error('Duplicate case '+key);
      cards[key]=labs[model];
    }
  }
  scene('time-plan','自我管理与反馈|信息科技/设备使用与日常安排','试排放学后的 60 分钟',
    '拖动时间条安排阅读和屏幕活动，给收拾书包留出 10 分钟。打开实际记录，检查计划还装得下吗？',
    [range('阅读',10,55,25,'分',5),range('屏幕活动',0,45,20,'分',5),choose('收拾用时',['原计划','实际多用 10 分钟'])],'定位需要调整的环节',([read,screen,m])=>{
      const sum=read+screen+10+10*m,used=[read,screen,10+10*m],bar=(i,y)=>{
        const offset=i?used.slice(0,i).reduce((a,b)=>a+b,0):0;
        return rect(20+2.64*offset,y,2.64*used[i],19,[jade,blue,ochre][i],4);
      };
      const art=title('16:00 放学','17:00 前完成')+card(7,45,346,147)+
        repeat(3,i=>txt(60+i*113,70,['阅读','屏幕','收拾'][i]+' '+used[i]+'′',[jade,blue,ochre][i],14))+
        rect(20,90,316.8,19,light,5)+repeat(3,i=>bar(i,90))+line(178.4,78,178.4,149,red,2,'4 4')+
        grip(20+read*2.64,99,0,2.64)+grip(20+(read+screen)*2.64,129,1,2.64)+
        txt(20,151,'16:00',ink,13,'start')+txt(178,164,'17:00',red,13)+txt(337,151,'18:00',ink,13,'end')+
        txt(180,184,sum>60?'超出 '+(sum-60)+' 分钟':sum===60?'正好用满':'还余 '+(60-sum)+' 分钟',sum>60?red:jade);
      return [art,'三个环节合计 '+sum+' 分钟。'+(m?'收拾比原计划多用了 10 分钟。':'现在看的是原计划。'),
        sum>60?'至少要减少或改期 '+(sum-60)+' 分钟。先选一项可以推迟的活动，再检查结束时间。':'这组安排在时限内。切换计划和实际记录可以看出缓冲时间能否应对变化。'];
    });
  scene('public-note','公共信息的核实|事实与证据|信息科技/核实信息来源|信息科技/生成内容与核查','给群里的消息找原件',
    '有人转发“周六全馆闭馆”。点开不同来源，移动日期并选取区域，看消息在哪些条件下成立。',
    [choose('资料',['聊天截图','馆方通知','补充说明']),choose('区域',['阅览室','借还处']),choose('日期',['周六','周日'])],'重写一条能核实的消息',([k,r,d])=>{
      const notices=[['朋友转来的截图','周末闭馆，别跑空！','看不到发布时间和出处'],['图书馆 · 周五发布','周六阅览室检修','借还处仍按原时间开放'],['图书馆 · 周六更新','周日阅览室恢复开放','两处均按平日时间开放']];
      let art=title('周末开放情况','模拟资料')+repeat(3,i=>tap(0,i,chip(62+118*i,60,109,['转发','原通知','更新'][i],i===k)))+
        card(7,83,217,109)+txt(115,108,notices[k][0],blue,13)+line(23,117,208,117,light,2)+
        txt(115,142,notices[k][1],ink,16)+txt(115,169,notices[k][2],ink,13);
      const status=k===0||Number(k===2)!==d?'待核实':d||r?'开放':'检修';
      art+=rect(232,83,121,109,status==='开放'?mint:ivory,10)+txt(293,108,(d?'周日':'周六')+(r?'借还处':'阅览室'))+
        txt(293,150,status,status==='开放'?jade:ochre,22)+txt(293,177,'据当前资料',ink,12);
      return [art,notices[k].join('。')+'。'+(status==='待核实'?'当前资料还不足以确定所选时间和地点。':'当前资料支持这一判断。'),
        '周六阅览室检修，借还处开放。周日两处按平日时间开放。转述需要保留时间、区域和来源，转发次数无法补齐这些信息。'];
    });
  scene('meeting','公共决策与参与|规则的制定与执行|规则适用与公平','一张选票能代表谁？',
    '班级有 30 人。决定图书角的开放时段，要比较参与人数、支持人数和事先约定的规则。',
    [range('交回选票',10,30,18,'票'),range('其中赞成上限',0,30,12,'票'),choose('通过条件',['交票者过半','全班过半'])],'解释分母为什么重要',([v,n,all])=>{
      const yes=Math.min(n,v),den=all?30:v,need=Math.floor(den/2)+1;
      const art=title('图书角 · 午休开放提案','一人一票')+card(7,44,346,147)+
        repeat(30,i=>place(34+32*(i%10),65+31*Math.floor(i/10),
          tap(1,i+1,rect(-11,-12,22,25,i<yes?jade:i<v?sky:light,5)+txt(0,5,i<yes?'✓':i<v?'×':'–',i<yes?paper:ink,15))))+
        txt(180,157,'赞成 '+yes+'　反对 '+(v-yes)+'　未交 '+(30-v),ink)+
        txt(180,181,'达到 '+need+' 票才通过　'+(yes>=need?'已达到':'还缺 '+(need-yes)+' 票'),yes>=need?jade:ochre);
      return [art,'本次为 '+yes+' / '+den+'，约 '+(100*yes/den).toFixed(1)+'%。'+(n>v?'赞成数已限制在交回票数以内。':'')+'假定交回者只选赞成或反对。',
        '过半必须严格大于一半。比较这两种假设规则，留意同一组票能否得出不同结论。正式表决应预先约定程序，并给未参与者表达机会。'];
    });
  scene('public-access','公共需求与服务评价|公共目标与具体变化|社会数据的比较','图书车来了，谁还够不到服务？',
    '两处站点需要服务的人数不同。拖动分配点，把 100 个名额分给甲乙两地。切换总数和覆盖率。',
    [range('甲地名额',0,100,50,'人',5),choose('乙地需求',['40 人','80 人','120 人'],1),choose('比较',['实际服务人数','当地覆盖率'],1)],'检查谁还没有用上服务',([a,k,m])=>{
      const need=[120,40*(k+1)],supply=[a,100-a],served=need.map((v,i)=>Math.min(v,supply[i]));
      const gap=need.map((v,i)=>v-served[i]);
      const art=title('移动图书车','一人一个名额')+card(7,45,346,147)+
        repeat(2,i=>{
          const y=64+48*i,p=served[i]/need[i];
          return txt(20,y,(i?'乙':'甲')+'地 · 需 '+need[i]+' 人',ink,13,'start')+txt(337,y,
            (m?(p*100).toFixed(1)+'%':served[i]+' 人')+'　未覆盖 '+gap[i],ink,13,'end')+
            rect(20,y+8,318,13,light,6)+rect(20,y+8,(m?p:served[i]/100)*318,13,i?blue:jade,6);
        })+
        rect(20,157,318,13,blue,6)+rect(20,157,3.18*a,13,jade,6)+grip(20+3.18*a,163,0,3.18)+
        txt(180,187,'甲 '+a+'　乙 '+(100-a),ink,13);
      return [art,'实际服务 '+(served[0]+served[1])+' 人，未使用 '+(100-served[0]-served[1])+' 个名额。条长按'+(m?'各地需求人数':'100 人的共同刻度')+'比较。',
        gap.some((g,i)=>g===0&&supply[i]>need[i])?'一个站点还有名额，另一个站点有人没用上服务。先调走空余名额再比较。':'两地名额相同，覆盖率仍可能不同。应说明目标是减少未服务人数、缩小覆盖率差距，还是优先满足某类需要。'];
    });
  scene('budget','消费需要与预算|资源利用与环境影响','给班级读书角配齐 12 个文件夹',
    '拖动采购量，试着在预算内满足需要。比较全部新购和修复旧夹时的支出与新增材料。',
    [range('新购',0,12,7,'个'),range('修复',0,8,4,'个'),range('预算',24,72,48,'元',4)],'检查需求、成本和材料',([buy,fix,limit])=>{
      const total=buy+fix,cost=buy*6+fix*2,mass=buy*50+fix*5;
      const art=title('可修旧夹 8 个','需要 12 个')+card(7,46,346,145)+
        repeat(20,i=>place(28+34*(i%10),63+31*(i>=10?1:0),
          rect(-12,-6,24,18,i<buy?blue:i<total?jade:light,3,i<12?ink:light)+rect(-11,-9,10,5,i<buy?blue:i<total?jade:light,2)+
          (i<total?txt(0,7,i<buy?'新':'修',paper,11):'')))+
        txt(180,129,'新购 6 元 / 个　修复 2 元 / 个',ink,13)+rect(19,145,317,13,light,6)+
        rect(19,145,cost*3.6,13,cost>limit?red:teal,5)+line(19+limit*3.6,139,19+limit*3.6,165,ink,2)+
        txt(180,183,'支出 '+cost+' 元　预算 '+limit+' 元',ink,14);
      return [art,'可用 '+total+' 个。示例中每个新夹使用 50 克新材料，修复用 5 克，本次新增 '+mass+' 克。',
        total<12?'还缺 '+(12-total)+' 个。先达到相同的服务目标再比较。':cost>limit?'已经够用，但超预算 '+(cost-limit)+' 元。看看能否多修复、少买新夹。':total>12?'满足预算，但超出需要 '+(total-12)+' 个。减少多余数量，再比材料用量。':'满足数量和预算。还可以比较使用寿命和修复所需时间，材料重量只能说明一个方面。'];
    });
  scene('notice-privacy','个人信息与公开范围|信息科技/个人信息保护|信息科技/文件保护与接收权限','给失物招领单打码',
    '点选要显示的字段，再切换接收范围。目标是让失主知道去哪里认领，同时留一处细节给现场核对。',
    [choose('范围',['公开栏','值班老师']),choose('姓名',['遮住','显示'],1),choose('内页标记',['遮住','显示'],1),choose('领取点',['遮住','显示'],1)],'哪些信息可以少发？',([who,a,b,c])=>{
      const rows=[['姓名','小林',a],['内页','月亮贴纸',b],['地点','图书角值班台',c]];
      let art=title('招领 · 蓝色笔记本',who?'单独交接':'全校可见')+card(7,47,225,145)+
        rows.map(([label,text,state],i)=>tap(i+1,1-state,txt(22,79+44*i,label,ink,14,'start')+
          rect(71,59+44*i,118,29,state?mint:night,6)+txt(130,79+44*i,state?text:'••••',state?ink:paper)+check(211,73+44*i,state))).join('')+
        rect(240,47,112,145,sky,12)+rect(274,65,45,53,blue,6)+rect(281,72,30,14,paper,3)+
        repeat(who?1:4,j=>citizen(who?296:259+24*j,153,j,.75))+txt(296,179,who?'一位接收人':'所有路过者',ink,13);
      return [art,'图中资料均为虚构。当前可见 '+(a+b+c)+' 项，'+(c?'看得到领取地点。':'还不知道去哪里认领。'),
        !c?'先保留领取地点，否则失主还需要追问去哪里认领。':!who&&(a||b)?'公开栏保留物品类别和领取地点即可。姓名和独特标记可留给值班老师现场核实。':who?'即使单独交接，也应只给负责核验的人提供需要的字段。':'公开信息已能指路，独特细节留作核验。'];
    });
  // The marker moves through a sequence of observable actions. Reassigning
  // one part has consequences for the later steps and for each person's load.
  function shift(model,keys,where,steps,costs,people,limit,why){
    const owners=steps.map((s,i)=>choose(s,['未分',...people],i===1?0:i===2?2:1));
    scene(model,keys,where,'点每张任务单轮换负责人，拖动可用时间。先看每个人的负担，再检查哪些任务还没人接手。',
      [...owners,range('每人可用时间',5,30,limit,'分',5)],'找出要重新商量的地方',([a,b,c,t])=>{
        const assignment=[a,b,c],total=people.map((_,j)=>costs.reduce((sum,v,i)=>sum+(assignment[i]===j+1?v:0),0));
        const extra=total.findIndex(n=>n>t),empty=assignment.indexOf(0);
        const art=title('模拟分工表','各自用时单独累计')+repeat(3,i=>tap(i,(assignment[i]+1)%3,place(61+119*i,84,
          card(-54,-39,108,78)+txt(0,-17,steps[i])+txt(0,4,costs[i]+' 分',ochre,13)+
          pill(0,23,80,assignment[i]?people[assignment[i]-1]:'待认领',assignment[i]?assignment[i]===1?jade:blue:ochre))))+
          repeat(2,i=>txt(32,151+i*34,people[i],ink,13)+rect(62,140+i*34,226,12,paper,6)+
            rect(62,140+i*34,226*total[i]/45,12,total[i]>t?red:i?blue:jade,6)+line(62+226*t/45,136+i*34,62+226*t/45,157+i*34,ink,2)+
            txt(322,151+i*34,total[i]+' 分',ink,13));
        return [art,'按每人最多 '+t+' 分钟核对。'+(empty>=0?steps[empty]+' 还缺负责人。':'三项都有人负责。')+
          (extra<0?'':' '+people[extra]+' 还缺 '+(total[extra]-t)+' 分钟。'),
          (empty>=0?'先确认无人负责的环节。':extra>=0?'需要协商重新分担或调整时间。':'用时可行，再核实双方是否能按时交接。')+why];
      });
  }
  shift('reading-club','集体行动与分工|个人行动与责任|劳动/服务对象与完成标准','读书会开始前，谁来接下一棒？',
    ['清点图书','布置座位','复核清单'],[10,15,5],['小夏','小林'],15,'复核需要等清点完成，安排时间时还要考虑先后。');
  shift('home-work','家庭责任与分担','把家务放回一家人的时间表',['整理书架','折叠衣物','擦拭桌面'],[15,10,5],
    ['小满','家长'],20,'用时是一个参考，还要尊重每个人的能力、意愿和已有安排。');
  shift('school-paper','职业与分工|劳动/劳动过程与评价','一份小报怎样从原稿走向读者？',
    ['整理来稿','版面设计','校对清样'],[10,15,10],['编辑','美编'],20,'版面设计要拿到稿件，校对要看到清样。不同角色需要沟通交付内容。');

  // Trace the origin, purpose and scope of each item in a simulated archive.
  // A source can answer one question without answering the others.
  function archive(model,keys,heading,docs,questions,explain){
    scene(model,keys,heading,'在左边打开一份材料，再从下方选择想查的问题。对照发布者、记录对象和日期，看看材料能支持哪种判断。',
      [choose('材料',docs.map(r=>r[0])),choose('想查',questions.map(r=>r[0]))],'标出证据的边界',([i,j],show)=>{
        const [name,issuer,day,fact,note]=docs[i],[q,which,why]=questions[j];
        const art=title('资料夹 · 模拟材料','0'+(i+1)+' / 03')+
          repeat(3,k=>tap(0,k,chip(63,69+k*45,104,docs[k][0],k===i)))+
          card(124,46,229,146)+rect(135,58,5,31,jade,2)+txt(149,70,issuer,ink,14,'start')+txt(149,89,day,blue,12,'start')+
          line(137,99,338,99,light)+txt(238,124,fact,ink,14)+txt(238,148,note,ink,14)+
          txt(238,178,show?(i===which?'找到了直接依据':'还要查另一份'):'问题 · '+q,show&&i!==which?red:jade,13);
        return [art,issuer+'，'+day+'。'+fact+'，'+note+'。'+(show?'':'能直接回答“'+q+'”吗？'),
          (i===which?'可以。':'先查《'+docs[which][0]+'》。')+why+' '+explain];
      });
  }
  archive('governance','国家治理与制度','把制度安排、具体行动与效果分开',
    [['方案','社区议事记录','3 月 2 日','约定每月召开议事会','设置纸质和线上意见箱'],
      ['执行单','服务站值班记录','4 月 5 日','本周收集建议 18 条','已分类转交 15 条'],
      ['回访表','志愿小组','5 月 10 日','回访了 10 位提交人','其中 8 位收到答复']],
    [['约定怎样参与',0,'方案描述参与渠道。'],['转交了多少条',1,'执行记录中有实际转交的数量。'],['几人收到答复',2,'只能说明回访样本中的情况。']],
    '讨论制度、执行与实际结果时，要分别找相应材料。');
  archive('public-desk','公民与公共机构','一份意见递交以后，进度怎么查？',
    [['指南','服务中心办事指南','5 月 1 日','设施报修由窗口甲登记','活动建议由窗口乙登记'],
      ['回执','窗口甲','5 月 3 日','已收到设施报修单','查询编号 025'],
      ['公示','设施维护组','5 月 8 日','编号 025 已现场检查','更换零件的日期待定']],
    [['报修找谁',0,'按指南中列明的分工查找。'],['是否已接收',1,'回执证明已收到材料。'],['有无现场处理',2,'公示写明已检查，维修还需继续跟踪。']],
    '本例机构与办理步骤均为虚构。');
  archive('culture','文化传统与差异','一件传统图案怎样有了新用法？',
    [['展品卡','地方展馆','往年馆藏登记','旧布样有连续菱形纹','原来用于衣袖装饰'],
      ['设计稿','校园设计组','本学期 4 月','保留连续菱形纹','改用再生纸制作书签'],
      ['访谈','校展记录组','本学期 5 月','受访的 12 人中有 9 人','认出了相似的菱形纹']],
    [['原来用在哪里',0,'展品登记介绍原物用途。'],['新作改了什么',1,'设计稿记录了材料和用途的改变。'],['观众是否认出',2,'访谈只反映受访者的看法。']],
    '说清哪些形式保留下来，哪些用途发生变化，哪些结论还缺更广的证据。');

  function conversation(model,keys,heading,who,opening,choices,respond,plans,outcomes){
    scene(model,keys,heading,'先点一种回应，观察对方补充了什么。再选择下一步，看看最终约定是否回应了刚听到的需要。',
      [choose('回应',choices.map(v=>v[0])),choose('接着做',plans.map(v=>v[0]))],'回看这次沟通',([i,j])=>{
        const art=title(who+'和我','模拟对话')+
          citizen(26,81,1,.83)+rect(46,45,298,36,paper,11)+txt(195,68,opening,ink,14)+
          citizen(333,128,0,.83)+rect(12,89,298,36,mint,11)+txt(161,112,choices[i][1],ink,14)+
          citizen(26,176,1,.83)+rect(46,135,298,44,paper,11)+txt(195,162,respond[i],blue,14);
        return [art,'接下来，'+plans[j][1]+'。'+outcomes[j],
          choices[i][2]+' '+(i===1&&j===1?'双方已经交换信息，并有了可以检查的下一步。':i!==1&&j===1?'方案可以先试，最好再问问对方是否同意。':'还可以换一种行动，比较结果。')+'对话只是一种可能的回应。'];
      });
  }
  conversation('disagreement','对话与分歧','共用一张桌子，怎样安排时间？','同桌','我想趁午休练习朗读。',
    [['直接拒绝','不行，你去别的地方。','直接拒绝没有问清用途。'],['确认需要','你需要练多久？我想安静看书。','先确认需要，再表达自己的想法。'],['替人决定','你应该改成默读。','默读未必能替代朗读。']],
    ['那我还是没地方练。','我需要十分钟，之后可以安静。','可我想练习发音。'],
    [['同时开始','两人各做各的'],['分段试行','一起商定朗读十分钟再安静阅读'],['一直搁置','谁都先不使用']],
    ['可能仍会互相干扰。','时间有了边界，试过后还能调整。','需求仍未解决。']);
  conversation('care','回应他人的需要','帮忙之前先听对方怎么说','同学','我没看清黑板上的分工表。',
    [['代替完成','那我帮你选一个吧。','对方仍应有自己的选择。'],['询问方式','我读给你听还是一起走近看？','可以先问对方愿意接受哪种帮助。'],['轻轻带过','大家都看清了呀。','别人的情况不能替代本人的感受。']],
    ['我想先知道有哪些选项。','请把三个选项读给我听。','我离得远，还是看不见。'],
    [['直接代选','直接写下一个分工'],['提供选项','逐项读出并等对方选择'],['转告全班','向全班说他没看清']],
    ['他还没作出选择。','对方可以自行决定。','公开困难没有直接解决问题。']);
  conversation('feelings','情绪与表达|体育与健康/体育活动中的情绪调节','失误以后，怎样把感受说清楚？','队友','刚才我们两个跑到了同一个位置。',
    [['给人贴标签','你总是在捣乱。','概括成“总是”容易引发争论。'],['说出感受','我有点急。下次用什么信号？','说出感受和需要有助于找到具体办法。'],['保持沉默','算了，别提了。','短暂停顿后仍可找机会说清需要。']],
    ['我只是想补位。','我先举手，再向右移动。','我不知道你想往哪边走。'],
    [['照旧练习','下一轮沿用原安排'],['约定信号','走一遍约定的路线再练习'],['反复指责','只讨论是谁的错']],
    ['两个人仍可能跑到一起。','可以观察信号是否清楚。','下一轮的行动还不明确。']);
  conversation('promise','承诺与责任','赶不上原定时间，怎样补救？','组员','说好今天交海报，还能赶上吗？',
    [['随口保证','一定可以，不用问了。','把握不大时重复保证会让对方难以调整。'],['说明进度','还差两张图。能一起改计划吗？','说明缺口有利于共同补救。'],['推给别人','都怪别人没有提醒我。','先说自己可以承担的部分。']],
    ['我得知道何时能开始打印。','我能补一张，四点前一起核对。','时间还是没定下来。'],
    [['不作说明','等到截止时间再说'],['确认交接','约定分工与核对时间并告知接收人'],['单方延期','自己改成明天再交']],
    ['接收人缺少准备时间。','完成后仍要确认对方收到。','接收人可能无法按新时间安排。']);
  conversation('trusted-help','风险识别与求助','同伴发来一条让人不安的消息','朋友','有人反复给我发让我不舒服的消息。',
    [['自行猜测','他可能只是在开玩笑。','猜测动机不能替代确认感受。'],['听清需要','谢谢你告诉我。想让我陪你求助吗？','可以认真倾听，尊重同伴的感受。'],['公开讨论','要不发到群里问问大家？','公开转发可能扩大影响。']],
    ['可是我还是很担心。','好，我们一起找信任的老师。','我不想让全班都知道。'],
    [['随意转发','把消息发给全班'],['陪同求助','按同伴意愿陪他向可信任的大人说明'],['放着不管','不再关心对方是否需要帮助']],
    ['消息扩大了传播范围。','可以一起确认是否得到了支持。','对方的担忧可能仍在。']);
  return cards;
})();
