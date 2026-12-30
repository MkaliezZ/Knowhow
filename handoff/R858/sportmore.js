// Read-only sports diagrams for inspecting the supplied classroom records.
const sportMoreLabs = (() => {
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,pill,tap,drag,grip,chip,card}=projectLabKit('sportmore-lab');
  const add=(id,key,title,question,controls,view,check='展开观察依据')=>{
    if(labs[id])throw Error('Duplicate sports diagram '+id);
    lab(id,title,'spt-'+key,question,controls,check,(values,show)=>view(...values,show));
  };
  const fmt=(n,k=2)=>+n.toFixed(k),sign=n=>n>0?'+'+n:String(n);
  const band=(s,c=ink)=>pill(180,178,338,s,c);
  const label=(x,y,s,c=ink,size=14)=>t(x,y,s,c,Math.min(size,Math.max(10,186/(String(s).length||1))));
  const note=(x,y,s,c=ink)=>t(x,y,s,c,13);
  const panel=(x,y,w,h,c=paper)=>b(x,y,w,h,c,10,'#c8dfda',1);
  const tabs=(i,v,arr,y=177,span=336,x=180)=>arr.map((s,k)=>tap(i,k,chip(x+span*((k+.5)/arr.length-.5),y,span/arr.length-6,s,k===v))).join('');
  const rail=(i,v,lo,hi,y=172,left=50,w=260)=>{
    const unit=w/(hi-lo),u=left+(v-lo)*unit;
    return l(left,y,left+w,y,'#c2d9d4',5)+l(left,y,u,y,teal,5)+t(left-24,y+5,lo)+t(left+w+24,y+5,hi)+grip(u,y,i,unit);
  };
  const meter=(x,y,w,value,total,c=teal,h=16)=>b(x,y,w,h,'#e5efec',4)+b(x,y,Math.max(0,Math.min(1,value/total))*w,h,c,4);
  const labels=(a,x=267,y=44)=>a.map((s,i)=>label(x,y+i*39,s,i===a.length-1?jade:ink,15)).join('');
  const tag=(x,y,s,col=jade,w=100)=>pill(x,y,w,s,col);
  const rows=(names,k,i=0)=>tabs(i,k,names,175);
  const pairs=(n,fn)=>r(n,j=>at(180+((j+.5)/n-.5)*344,0,fn(j)));
  const wire=(pts,c=ink,w=2,dash='')=>'<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const arrow=(from,to,c=jade,dash='')=>wire([from,to],c,2.7,dash)+at(...to,p('M0 0L-10-5V5Z',c),1,Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI);
  const info=(title,s)=>t(180,28,title,ink,17)+t(180,139,s,jade,14);
  const warm='#f5d5a4',grass='#93cfac',pool='#9ed5e8',night='#133e50';
  const player=(x,y,name,c=blue)=>d(x,y+3,15,'#14334338')+d(x,y,15,c,paper,2)+t(x,y+5,name,paper,14);
  const ball=(x,y,w=9,c=gold)=>at(x,y,d(0,2,8,'#15333e28')+d(0,0,8,c,ink,1.4)+
    p('M-5 -6Q1 -2 -5 6M5 -6Q-1 -2 5 6','none',ochre,.95)+d(-2,-4,2,'#ffffffa0'),w/8);
  const zone=(x,y,c=jade)=>d(x,y,17,'#ffffff75',c,2)+d(x,y,10,'none',c,1.6)+d(x,y,4,c);
  const pin=(i,x,y,w,vertical=false)=>drag(i,d(x,y,20,'none',ochre,1.7)+d(x,y,23,'transparent'),w,vertical);
  const cone=(x,y)=>at(x,y,p('M-8 9L-3-10H3L8 9Z',orange,coral)+l(-4,0,4,0,paper,3)+l(-10,10,10,10,ink,2));
  const lock=(x,y)=>at(x,y,p('M-10 0V-10A10 10 0 0 1 10-10V0','none',ink,4)+b(-15,-4,30,23,gold,4,ink,2)+d(0,6,3,ink)+l(0,8,0,12,ink,2));
  const book=(x,y,c=jade)=>at(x,y,p('M0-16Q-10-26-34-21V19Q-11 14 0 23Q11 14 34 19V-21Q10-26 0-16Z',paper,c,2)+l(0,-15,0,22,c,2)+r(2,j=>r(4,i=>l(-27+34*j,-10+i*7,-8+34*j,-7+i*7,c,1.7))));
  const date=(x,y,n)=>at(x,y,b(-29,-24,58,51,paper,5,ink,2)+b(-29,-24,58,13,coral,3)+l(-16,-28,-16,-17,ink,4)+l(16,-28,16,-17,ink,4)+t(0,14,n,ink,17));
  const camera=(x,y)=>at(x,y,b(-34,-22,68,42,blue,5,ink,2)+d(0,-1,17,sky,ink,2)+d(0,-1,11,ink)+d(-5,-6,4,paper)+b(-23,-28,21,7,ink,2)+b(21,-16,8,6,gold,1));
  const noteCard=(x,y,c=blue)=>at(x,y,b(-24,-30,48,61,paper,5,c,2)+b(-13,-33,26,9,c,3)+r(4,i=>d(-14,-14+i*12,2.4,teal)+l(-6,-14+i*12,16,-14+i*12,c,2)));
  const monitor=(x,y)=>at(x,y,b(-41,-26,82,48,night,6)+b(-36,-21,72,38,grass,4)+l(0,-21,0,17,paper,2)+d(0,-3,11,'none',paper,2)+ball(-15,4,7)+l(0,22,0,30,ink,4)+l(-19,31,19,31,ink,4));
  const medal=(x,y)=>at(x,y,wire([[-19,-30],[0,8],[19,-30]],blue,11)+d(0,10,20,gold,ochre,2)+d(0,10,13,'none',ochre,1.5)+t(0,16,'1',ink,18));
  const wreath=(x,y)=>at(x,y,r(2,i=>at(0,0,p('M0 26Q-43 4-16-24','none',jade,2)+r(5,j=>at(-8-j*4+Math.max(j-2,0)*5,20-10*j,p('M0 0Q-17 1-17-13Q0-11 0 0Z',j%2?teal:jade))),1,i?180:0)));
  const flag=(x,y)=>at(x,y,l(-22,-31,-22,30,ink,3)+p('M-20-27Q-8-33 3-26T29-27V1Q11 7 0 1T-20 2Z',teal)+l(-31,30,-13,30,ink,3));
  const timer=(x,y,s)=>at(x,y,b(-9,-35,18,10,ink,3)+d(0,0,28,paper,ink,2.5)+r(12,i=>at(0,0,l(0,-25,0,-21,teal,1.7),1,i*30))+
    (s?t(0,5,s,ink,14):wire([[13,-11],[0,0],[0,-17]],coral,3)));
  const arrowBox=(x,y,key,c=blue)=>at(x,y,p('M-33-21H22L35 0L22 21H-33Z',c)+note(0,5,key,paper));
  const water=(x,y)=>at(x,y,b(-13,-29,26,8,blue,2)+p('M-12-21L-17-14V29H17V-14L12-21Z',sky,ink,1.5)+b(-15,-3,30,30,'#75c4d8',2)+p('M0-6Q-15 13 0 17Q15 13 0-6Z',paper));
  const fruit=(x,y)=>at(x,y,p('M0-15C-32-33-39 14-9 29Q0 25 9 29C39 14 32-33 0-15Z','#df7355',coral,2)+l(0,-15,-3,-30,jade,4)+p('M1-18Q3-37 24-29Q17-15 1-18Z',jade)+d(-13,-7,6,'#ffffff70'));
  const clock=(x,y)=>at(x,y,d(0,0,28,ivory,ink,2)+wire([[14,4],[0,0],[0,-18]],jade,4)+d(0,0,3,ink));
  const talk=(x,y,c=jade)=>at(x,y,p('M-31-23H31V14H1L-17 28L-15 14H-31Z',c)+r(3,i=>d(-13+13*i,-4,4,paper)));
  const map=(x,y)=>at(x,y,p('M-32-18L-12-28L12-17L32-28V19L12 29L-12 18L-32 29Z',mint,jade,2)+l(-12,-28,-12,18,jade,1)+l(12,-17,12,29,jade,1)+wire([[-25,14],[-9,-11],[6,9],[23,-14]],coral,2,'4 3'));
  const icons={book,date:(x,y)=>date(x,y,'日'),camera,note:noteCard,screen:monitor,medal,wreath,flag,watch:timer,clock,talk,water,fruit,lock,map,
    runner:(x,y)=>player(x,y,'员'),judge:(x,y)=>player(x,y,'裁',coral),ball:(x,y)=>ball(x,y,25),
    check:(x,y)=>at(x,y,d(0,0,26,jade)+wire([[-13,0],[-4,10],[15,-10]],paper,4)),
    wait:(x,y)=>at(x,y,d(0,0,26,gold,ink,2)+l(-6,-11,-6,11,ink,5)+l(6,-11,6,11,ink,5)),
    venue:(x,y)=>at(x,y,b(-40,-25,80,50,grass,10,ink,2)+d(0,0,12,'none',paper,2)+l(0,-25,0,25,paper,2)),
    money:(x,y)=>at(x,y,r(4,j=>b(-23,16-9*j,49,11,gold,5,ochre))+d(6,-8,22,ivory,ochre,2)+t(6,0,'¥',ochre,23)),
    ribbon:(x,y)=>at(x,y,wire([[-28,16],[-14,-21],[0,13],[14,-21],[28,16]],teal,7)+r(3,i=>d(-28+i*28,16,7,gold,ink,1.5))),
    key:(x,y)=>at(x,y,d(-12,-6,13,'none',ochre,5)+l(-1,2,24,24,ochre,6)+l(15,16,22,9,ochre,5)),
    news:(x,y)=>at(x,y,b(-33,-24,66,48,paper,3,ink,2)+b(-26,-17,51,6,blue,2)+b(-26,-5,17,22,orange,2)+r(3,j=>l(-3,j*8-3,25,j*8-3,ink,2))),
    school:(x,y)=>at(x,y,b(-26,-10,52,38,ivory,2,ink,2)+p('M-34-10L0-32L34-10Z',coral)+r(4,i=>b(-21+12*i,-4,7,10,blue,1))+b(-7,12,14,16,teal,2)),
    leaf:(x,y)=>at(x,y,p('M-21 21Q-35-20 26-27Q30 34-21 21Z',teal)+l(-28,29,14,-14,jade,3)),
    heart:(x,y)=>at(x,y,p('M0 25C-60-12-15-40 0-18C15-40 60-12 0 25Z',orange,coral,2)),
    question:(x,y)=>at(x,y,d(0,0,25,ivory,ochre,2)+t(0,10,'?',ochre,30))};
  const stages=(id,key,title,question,opts,art,summary,proof,start=0)=>add(id,key,title,question,[C('查看',opts,start)],(v,show)=>[
    art(v,show)+rows(opts,v),summary[v],typeof proof==='function'?proof(v):proof]);
  const timeline=(id,key,title,task,items,draw,why,start=1)=>add(id,key,title,task+' 拖动时间条，回看记录。',[R('记录点',1,items.length,start)],(v,show)=>[
    draw(v-1,show)+rail(0,v,1,items.length),items[v-1]+'。',typeof why==='function'?why(v-1):why]);
  // Two or three tagged primary records; tapping an image makes the
  // corresponding caption and its evidence scope available in text.
  const exhibit=(id,key,title,prompt,entries,why)=>{
    const captions=entries.map(e=>e[0]);
    stages(id,key,title,prompt,captions,v=>pairs(entries.length,i=>{
      const [name,ic,kind]=entries[i],w=entries.length===2?157:108;
      return tap(0,i,panel(-w/2,10,w,132,i===v?ivory:paper)+
        (i===v?b(-w/2,10,w,132,'none',10,ochre,2):'')+at(0,53,icons[ic](0,0),i===v?1.04:.85)+
        t(0,105,name,ink,14)+note(0,128,kind,i===v?ochre:jade));
    }),entries.map(e=>e[3]+'。'),why);
  };
  const tape=(x,y,v,arr,step=91)=>at(x,y,l(0,0,(arr.length-1)*step,0,ink,2.3)+arr.map(([a,s],i)=>d(i*step,0,7,i<=v?teal:paper,ink,1.3)+
    t(i*step,-18,a,ink,13)+note(i*step,27,s)).join(''));
  const court=(net=false)=>b(9,8,342,143,grass,9)+r(9,j=>b(12+37*j,9,18,139,'#ffffff1a',3))+b(26,20,308,118,'none',0,paper,2)+l(180,19,180,140,paper,2)+
    (net?b(177,9,6,140,ink,2)+l(27,80,334,80,paper,1.6):d(180,80,26,'none',paper,2));

  exhibit('pe.connect-wude-to-concrete-conduct-in-a-school-exhibition','attribution','课堂展板，谁留下了可查的行动？','点开三份展板材料，比较具体做法与投票名次。',[
    ['署名','camera','摄影来源','小芸注明照片由同伴拍摄，并按约定署名'],
    ['投票','medal','名次','排名第一，表格没有写怎样对待他人的意见'],
    ['订正','talk','听取反馈','乙听完建议后修正了错误的图注']],'尊重可以从履行署名约定和修正图注看出来。名次本身没有提供这些证据。');
  add('pe.distinguish-a-sport-exchange-from-its-sustained-adoption','continuity','一次交流能证明持续开课吗？','资料甲有连续三年校内记录，乙只有一场邀请赛。拖动年份，查看各自已有的记录。',[R('查到第几年',1,3,2)],n=>[
    r(2,i=>t(39,45+62*i,i?'乙地':'甲地')+r(3,j=>at(108+j*89,40+62*i,b(-39,-26,78,52,j>=n?sky:!i||!j?mint:paper,7,teal)+note(0,-5,'第 '+(j+1)+' 年')+note(0,16,j>=n?'未查看':!i?'课程':!j?'邀请赛':'缺记录'))))+
    rail(0,n,1,3),'已见甲地 '+n+' 年课程资料，乙地仅有一次邀请赛证据。','带日期与地点的连续课程记录支持持续开展。单次演出或邀请赛可说明发生过交流，不能推出当地每年开课。']);
  stages('pe.traditional-level-4-training-log','festival','同在春节舞龙，道具也相同吗？','对照两个地区的节庆材料。两组示意只标各自留存的道具颜色。',['甲地','乙地','并排'],
    k=>r(2,i=>panel(13,11+70*i,334,62,k===2||k===i?ivory:paper)+note(66,47+70*i,'甲乙'[i]+'地春节')+
      (k===2||k===i?r(9,j=>d(137+22*j,42+70*i+12*Math.sin(j),j?9:13,i?orange:teal,ink,1.1)):t(216,49+70*i,'未展开',ink))),
    ['甲地留存节庆展示。','乙地有相同节期的记录。','节期相同，道具记录不同。'],'可以说两地有共同节庆活动并保留地方差异。计划中的活动还要按实际完成、取消或提前结束分开记。');
  exhibit('pe.reconstruct-a-sport-timeline-with-rule-editions-and-results','era-score','得分差异是否来自规则变化？','准备两届同项目展签，先点开要核对的档案。',[
    ['赛果表','medal','比赛结果','当届正式成绩表可用于核对名次和得分'],
    ['版本表','book','当届计分','按举办届次核对评分和赛制版本'],
    ['新闻','news','待核说法','报道指出得分有差异，尚未说明计分方式是否相同']],'先将两届的项目和规则版本对齐。规则更新资料不能替代运动员的正式赛果。');
  exhibit('pe.support-a-sportsmanship-judgment-with-observed-actions','actions','奖牌之外，哪一项说明体育精神？','依次查看赛果、判罚记录和志愿岗位。',[
    ['成绩','medal','输赢','本轮失利，只有比分'],
    ['边线','flag','主动说明','队员主动承认自己触碰了边线'],
    ['赛后','note','共同整理','队员与同伴一起整理器材']],'主动报告和协助整理能说明公平与合作。要写长期互助，还须有不同日期的具体记录。');
  exhibit('pe.separate-equipment-performance-evidence-from-competition-eligibility','gear','同一件泳衣，三个不同问题','点开三个资料来源，判断它能回答性能、参赛许可还是取得机会。',[
    ['测试','watch','性能数据','测试报告只能说明规定条件下的阻力表现'],
    ['规则','book','比赛准入','该赛季对材料与厚度的规定用来核对参赛条件'],
    ['费用','money','取得机会','不同队伍为取得器材所需的费用，可用来讨论取得机会']],'性能更优不能推出允许参赛。还要核对比赛日期和适用规则。费用差异也不能单独证明性能差异。');
  timeline('pe.identify-a-national-flag-moment-at-a-school-sport-event','opening','开幕式里，旗子和起跑信号有什么不同？','把老师的通知放回开幕式时间线。',['开幕集合，还没有起跑口令','进入升旗环节，按学校共同礼仪参加','分组提示旗只指示队伍所在区域'],
    v=>panel(14,11,332,127,mint)+r(3,i=>at(66+i*114,65,i===1?noteCard(0,0):i===2?flag(0,0):player(0,0,'队'),v===i?1.15:.8)+t(66+i*114,119,['集合','升旗通知','分组'][i],v===i?ochre:ink)),
    '不同环节由教师通知确认。手里拿着接力棒或看见分组旗，不等于收到了起跑信号。');
  add('pe.read-and-exchange-roles-at-a-school-sports-event','reporters','谁在当小记者？','点选不同轮次，让采访者和回答者交换位置。箭头从提问者指向回答者。',[C('轮次',['第一轮','第二轮'])],v=>[
    panel(11,9,338,138,sky)+r(2,i=>player(67+i*226,66,i?'冬':'文',v===i?jade:blue)+t(67+i*226,112,v===i?'小记者':'参赛者'))+
      arrow([v?261:98,67],[v?98:261,67])+talk(180,40)+rows(['第一轮','第二轮'],v),
    v?'小冬提问，文文回答。':'文文提问，小冬回答。','按正在做的事区分角色。记者提问、追问，参赛者谈经历，解说员介绍过程。']);
  exhibit('pe.read-the-labels-of-a-traditional-wushu-exhibition','museum','把传统体育资料送到展柜','点选图签，看看哪一张说明了多年传承。',[
    ['拳术','ribbon','项目简介','记录一项传统拳术的名称与介绍'],
    ['师生','book','传承故事','师生多年一起学习和介绍本地传统体育'],
    ['今日','clock','活动安排','节目单只列今天的活动时间']],'持续学习与介绍的故事能说明传承。节目单里的时间只能核对当天活动。');
  stages('pe.preserve-a-traditional-game-while-adapting-participation','game-turn','场地变小，怎样保留轮流参与？','点击两张课堂图。两张图用相同的数字记录轮换顺序。',['圈形','座位版'],
    k=>panel(10,8,340,138,k?sky:mint)+r(4,i=>{
      const x=k?54+i*84:180+93*Math.cos(i*Math.PI/2),y=k?74:75+42*Math.sin(i*Math.PI/2);
      return (k?b(x-26,y-27,52,54,paper,6,teal):'')+player(x,y,i+1,i%2?jade:blue);
    })+note(180,141,'轮次 1 → 2 → 3 → 4'),
    ['圈内游戏依次轮换。','教室里改成座位传递，次序不变。'],'保留原游戏的轮流配合和起止信号，标明调整的场地方式和原玩法来源。');
  stages('pe.compare-ancient-and-modern-olympic-games-in-context','olympic-date','古代遗址能当作 1896 年赛场照片吗？','切换两个时代的展柜。建筑图是示意，不能替代现场照片。',['古代赛事','现代首届'],
    v=>panel(11,10,338,137,v?sky:ivory)+(v?b(32,30,121,91,grass,37,paper,3)+b(50,48,85,55,mint,26,paper,2):
      p('M25 46L88 15L151 46Z',ochre)+r(4,j=>b(33+30*j,49,18,61,warm,2,ochre))+l(27,116,151,116,ochre,7))+
      labels(v?['现代首届','1896 年','雅典']:['古代赛事','希腊','奥林匹亚'],253,45),
    ['古代赛事地点为希腊奥林匹亚。','1896 年首届现代奥运会在雅典举行。'],'照片图注必须对应具体年代、地点和来源。古代遗址可说明古代地点，不能直接标为雅典那场比赛的实况。');
  exhibit('pe.distinguish-a-sports-origin-story-from-a-dated-event','legend','传说卡可以填进赛事日期栏吗？','两张卡并排展出，点开看它们各自能证明什么。',[
    ['传说','talk','故事来源','开头写着“相传”，没有赛事日期'],
    ['地点和年代','book','赛事资料','卡面明确列出举办地与年代']],'展柜可以同时介绍故事和赛事记录。年代与地点来自可核查资料，传说要保留其性质。');
  exhibit('pe.interpret-olympic-symbols-in-their-historical-setting','olive','古代优胜者得到的是什么？','切换荣誉物品的资料卡。图画只帮助辨认类别。',[
    ['橄榄枝花冠','wreath','古代荣誉','古代奥运会用橄榄枝编成花冠授予优胜者'],
    ['奖牌示意','medal','其他时期','奖牌与橄榄枝花冠的形制和历史背景不同']],'两者都有表彰含义。介绍古代展品时保留橄榄枝花冠的材料、名称和年代。');
  add('pe.floor-acrobatics-level-2-officiating','finish-mark','整套完成，结束却在标记外','移动最后落脚的蓝点，再切换整套或片尾画面。绿框为本班规定标记区。',[R('落脚偏移',-5,5,4,'格'),C('画面',['整套','片尾'])],(n,k)=>[
    panel(13,10,334,134,warm)+b(105,20,150,115,mint,5,jade,2)+
      (k?'':wire([[33,37],[102,65],[180,65],[180+n*25,93]],ink,2,'4 4'))+
      player(180+n*25,93,'足')+pin(0,180+n*25,93,25)+rows(['整套','片尾'],k,1),
      '落点'+(Math.abs(n)>3?'超出标记区。':Math.abs(n)===3?'在边缘，需核本次用线规定。':'在标记区内。')+(k?'看不到前段。':'另查是否站稳。'),
      '完成数量、是否在区内、能否稳定结束是不同要求。只有片尾时不能补写整套连贯。']);
  add('pe.emerging-level-2-training-log','actual-roles','三个周末都算参加了吗？','虚拟轮滑记录。拖动闭馆次数，观察实际参加栏。关闭的周末不计作参加。',[R('闭馆次数',0,3,2)],n=>[
    pairs(3,i=>date(0,54,i+1)+tag(0,118,i<3-n?'已参加':'闭馆',i<3-n?jade:ochre,88))+rail(0,n,0,3),
    '实际参加 '+(3-n)+' 次。','参加按实际发生的时段登记。观看比赛要按场次去重，同一场回放两次仍是同一场。']);
  exhibit('pe.match-a-sports-contribution-to-its-evidence-and-era','volunteer','负责搭场地，查岗位表还是名次单？','给校史照片找一份能说明具体贡献的材料。',[
    ['名次单','medal','比赛名次','列出参赛者和成绩，不含志愿岗位'],
    ['岗位表','note','负责事项','列明志愿者、日期与场地布置任务']],'岗位表能支持组织工作，冠军归属要查看正式名次单。不同贡献不可相互替代。');
  exhibit('pe.compare-martial-arts-traditions-from-dated-sources','lineage','两份同名材料能追溯到起源吗？','切换节庆节目单和课堂录像，保留各自的时代和场合。',[
    ['旧节目单','book','当地节庆','可核实节目单所写日期的武术展示'],
    ['课堂录像','screen','当代教学','可核实当前课堂的同名活动']],'比较前后材料能描述场合与内容的变化。现代照片不能证明活动最初起源于何时。');
  exhibit('pe.distinguish-an-association-school-and-competition-in-a-sports-timeline','separate-dates','一个年份能填给另一件事吗？','三张题设资料各有不同的事件类型。点开查找教学证据。',[
    ['协会','date','1958 年','题设卡注明协会在这一年成立'],
    ['出访','map','1974 年','题设卡记录代表团出访'],
    ['开课','school','学校教学','课程记录说明进入学校教学的事项']],'出访年份不改变成立年份。核对开课要查教学记录，不能从设项或出访时间推算。');
  exhibit('pe.interpret-olympic-symbols-with-a-cited-caption','symbol-origin','正式说明和班级设计如何分栏？','图标只标资料类别。点选不同来源，核对哪一栏能解释正式标志。',[
    ['正式说明','book','整体含义','题中说明强调各洲联结与各地运动员相聚'],
    ['自创图形','ribbon','班级创作','五种颜色由本班为校运会自行设计']],'正式说明没有把每种颜色固定分派给某一洲。自创图形需要写明设计来源，不能借用正式标志的身份。');
  exhibit('pe.locate-an-olympic-milestone-by-edition-and-event','edition','同一位运动员，两张成绩卡能合一吗？','虚拟档案只标甲、乙两届。查看奖牌与个人最好成绩的出处。',[
    ['甲届','medal','奖牌名次','先按正式赛果表查清届次、小项与奖牌'],
    ['乙届','watch','个人最好','另一届的个人成绩只属于相应届次和小项']],'即使运动员相同，两条事实也要各附届次、具体项目和发布记录。宣传标题不能代替成绩表。');
  timeline('pe.explain-sports-diplomacy-through-a-verified-exchange-sequence','sports-contact','一场交流能解释全部后续结果吗？','按题给的 1971 年乒乓球交流材料整理事件先后。图上间隔不代表实际时长。',['参赛报道确认体育赛事','访问记录确认进一步接触','后续文件记载双方另有举措'],
    v=>panel(12,10,336,136,sky)+tape(71,104,v,[['参赛','报道'],['访问','记录'],['后续','文件']],109)+at(71+109*v,42,[ball(0,0,25),map(0,0),noteCard(0,0)][v],.8),
    '体育交往可以为进一步接触提供机会。时间上相继发生，不等于前一次活动单独决定了后续所有结果。');
  stages('pe.orienteering-level-4-officiating','course-trace','终点接近，打卡异常怎样复核？','两条原始轨迹来自同一张图。虚线表示设备记录有缺口，不能补猜。',['甲轨迹','乙轨迹','叠加'],
    k=>panel(12,13,336,131,'#d8ecda')+r(4,j=>l(41+j*92,19,41+j*92,139,paper,2))+
      (k===1?'':wire([[39,117],[118,43],[180,92]],blue,3)+wire([[180,92],[243,45]],blue,3,'4 4')+wire([[243,45],[316,99]],blue,3))+
      (k===0?'':wire([[39,117],[118,43],[159,70],[243,45],[316,99]],jade,3))+
      r(2,j=>zone(j?243:118,j?45:43))+player(39,117,'起')+player(316,99,'终',jade),
    ['甲有一处打卡记录异常。','乙有同场可对照的路线。','路段不同，不能依据到达时点补全卡点。'],'先查同场原始打卡、起终点和异常时刻，再由裁判依规定核查。比较路线需同图、同赛和同一时间口径。');
  exhibit('pe.distinguish-anti-doping-rules-from-drug-control-rules','scope','两张宣传页的服务对象相同吗？','点选资料页。这里只按题给的用途归档，不提供具体清单。',[
    ['比赛页','flag','赛事管理','参赛人员需向负责渠道核对当次规则和版本'],
    ['求助页','talk','公共教育','列出校园与可信成人的支持渠道']],'保留发布主体、有效时间和适用人群。旧赛事清单不回答不明物品能否使用的问题。');
  exhibit('pe.distinguish-live-coverage-and-news-retrieval-in-olympic-media-records','media-count','报道访问和现场入场能相加吗？','把三种记录翻回原来的渠道和计数单位。',[
    ['赛场','venue','入场统计','只有核验入场的记录能说明现场人数'],
    ['转播','screen','场外观看','在赛场外看实况属于观看转播'],
    ['网络','news','访问次数','查阅报道的访问次数可能来自同一个人']],'人数、访问次数和收看整场的情况各有口径，不能据此直接比较两届的完整观看人数。');
  exhibit('pe.distinguish-a-sports-history-illustration-from-a-documented-object','illustration','插画、展品与感受各写什么？','先辨认材料来源，再写图注。',[
    ['今人绘图','book','情境说明','今天绘制的图可以帮助理解古人的劳动情境'],
    ['藏品档案','note','实物资料','展品名称、来源和编号可核对是否有对应实物'],
    ['观后感','talk','个人感受','参观者觉得有趣，是他本人的感受']],'插画要保留示意性质。要说明出土实物的情况，应查展品档案。');
  exhibit('pe.distinguish-public-and-community-roles-in-a-traditional-sports-exchange','cohosts','城市交流办和社团分别做了什么？','同一项活动的记录可同时包含不同主办和承办角色。',[
    ['邀请函','note','协调邀请','城市交流办协调邀请'],
    ['课程表','school','承担教学','当地社团在同一活动中承担教学']],'把两条记录的活动名和日期对齐，有助于说明共同分工。社团常规课程不一定属于城市活动。');
  exhibit('pe.explain-a-sports-tradition-with-attributed-cultural-comparison','exchange','相同鼓点能证明交流吗？','比较共同特点、传播过程和本地改编三类说明。',[
    ['共同点','ribbon','表现形式','两地活动都有鼓点'],
    ['交流记录','map','传播线索','有日期和双方身份的交流档案可追溯来往'],
    ['班级版','school','本地改编','保留学习来源，另注本班改动的场地与规则']],'形式相似不能单独证明传播关系。要说明交流需可核的来往材料，改编也应注明。');
  exhibit('pe.lion-dance-level-4-explain-a-performance-revision-with-equal-criteria','local-lion','舞狮改编后怎样比较表达？','分别打开原资料和课堂展示记录。',[
    ['地方资料','camera','来源说明','保留地区、出处、原动作片段与时间'],
    ['课堂改编','school','合作与表达','改为地面版本后，仍按事先约定的合作和表达栏目记录']],'难度变化不妨碍用同一口径核对合作与表达，不能拿不同难度分数直接比较。');

  // All calendars, charts and personal statements below are fictional.
  // The models use no text inputs, personal records, diagnoses or targets.
  const desk=(bookX,dim=false)=>panel(11,8,338,140,dim?'#c7cdcb':sky)+b(22,15,316,87,warm,6,ochre)+
    book(bookX,57)+d(180,127,17,ink)+arrow([180,110],[bookX,88],blue,'4 4');
  add('pe.adjust-posture-to-the-task','desk','画册偏到一边了吗？','从上方看桌面。深色点是读者，拖动画册到正前方。',[R('书的位置',-4,4,-3,'格')],n=>[
    desk(180+n*24)+pin(0,180+n*24,57,24)+band(n?'画册偏'+(n<0?'左':'右')+' '+Math.abs(n)+' 格':'画册在正前方'),
    '箭头只表示画册相对读者的位置。','看图要同时留意视线和支撑。把画册放在容易看清的位置，座位不合适可告诉老师。']);
  stages('pe.protect-eyes-and-report-changes-in-vision','page-light','换一处光线，哪条记录还要告诉老师？','翻开阅读记录。纸面深浅是插图效果，不能用来检查视力。',['光线暗','换位置','仍模糊'],
    k=>desk(180,k===0)+(k===0?b(11,8,338,139,'#22333b66',7):k===2?talk(293,84):''),
    ['小读者说书页很暗。','换到光线合适、看清楚的位置。','读者仍说看不清黑板，需告诉老师和家人。'],'环境可以调整，反复看不清要请可信成人协助检查，不借他人的眼镜试用。');
  stages('pe.choose-clean-food-and-a-water-break','meal','点心桌上要核对什么？','点选自己的水杯和果子，再看午餐记录。',['水杯','果子','午餐'],
    i=>panel(12,9,336,138,ivory)+pairs(3,j=>at(0,72,(i===j?d(0,0,43,mint,jade,2):'')+
      (j===0?water(0,0):j===1?fruit(0,0):d(0,0,34,paper,ink,1)+d(0,-9,14,sky)+d(-12,13,10,teal)+d(12,13,9,orange)))+
      note(0,132,['个人水具','清洁状态','食物种类'][j])),
    ['先核对是不是自己的干净水具。','果子刚从袋里拿出，是否已清洁要另查。','一餐可以看有哪些不同种类的食物。'],'个人水具、洗净的果蔬与多样餐食各有对应记录。外包装不能代替清洁情况。');
  exhibit('pe.apply-hygiene-at-school-and-report-illness','hygiene','遇到不同情境，向谁说明？','点开两张学校生活图卡，比较饭前准备和参加展示前的个人感受。',[
    ['点心前','water','清洁双手','刚上完厕所，要吃点心，先洗手'],
    ['展示前','talk','告诉大人','有不舒服的情况，应向老师和家人说明']],'洗手、遮掩口鼻和报告不适是不同场景的要求。是否参加活动由负责的成人按学校安排确认。');
  add('pe.name-main-body-functions-and-where-a-baby-develops','organs','肺、心脏、胃，学习卡说了什么？','点选器官名称。图标只提示作用，不表示器官真实大小和位置。',[C('卡片',['肺','心脏','胃','子宫'])],k=>{
    const hint=['交换气体','输送血液','参与消化','出生前的发育场所'][k];
    return [panel(12,9,336,137,mint)+at(93,75,[p('M-7-9Q-40-15-40 26Q-26 37-7 20ZM7-9Q40-15 40 26Q26 37 7 20Z',orange)+
      wire([[0,-38],[0,-17],[-15,0]],ink,5)+l(0,-17,15,0,ink,5),icons.heart(0,0),
      p('M-8-33Q-9-10 9-16Q42-16 29 15Q22 35-3 23L-24 31L-30 19Q-17 12-17 0L-17-33Z',orange),
      book(0,0)][k])+t(242,63,['肺','心脏','胃','子宫'][k],ink,23)+t(242,100,hint,jade,14)+rows(['肺','心脏','胃','子宫'],k),
      '当前卡片的作用是“'+hint+'”。','肺参与气体交换，心脏推动血液循环，胃参与消化。宝宝出生前在子宫中发育。'];
  });
  add('pe.choose-and-review-a-small-change-in-an-everyday-habit','habit','“早点关游戏”怎样变成可核对的一步？','虚拟记录以约定的关机时刻为零。拖动实际关机标记，不需要填写自己的时间。',[R('实际与约定之差',-3,3,2,'格')],n=>[
    panel(10,10,340,134,sky)+l(45,81,315,81,ink,2)+r(7,i=>d(60+i*40,81,4,teal))+l(180,39,180,124,jade,2,'5 4')+
    t(180,28,'约定关机')+grip(180+40*n,81,0,40)+t(180,137,'实际关机',ink)+band(n===0?'刚好按约定完成':n<0?'比约定早 '+(-n)+' 格':'比约定晚 '+n+' 格'),
    '计划与实际记录放在同一时间线上。','约定关机时间和要做的事，晚上再看实际记录。写了计划不代表已经完成。']);
  stages('pe.read-a-drink-label-for-an-everyday-choice','drinks','看起来一样，标签也一样吗？','点选三份饮品标签。比较可读的配料、日期和来源。',['饮用水','含糖饮品','标签缺失'],
    k=>panel(12,8,336,140,sky)+at(82,77,water(0,0),1.75)+b(148,20,179,116,paper,7)+
      labels([['饮用水','含糖饮品','名称不清'][k],['配料 · 水','水、糖等','配料不清'][k],k===2?'来源待核':'来源可核'],238,45),
    ['饮用水的名称与来源可查。','另一份配料中列有糖。','已开封，配料、日期和来源都无法确认。'],'题中日常解渴比较先看饮用水。只凭外观无法确认来源，缺失标签要向可信成人说明。');
  exhibit('pe.avoid-smoke-and-ask-an-adult-for-a-smoke-free-space','smoke','等候区里的两种情况','打开两个故事，分清周围环境和同伴要求。',[
    ['等候区','venue','周围有烟','没有主动吸烟，也可能接触别人的烟雾'],
    ['组队时','talk','同伴施压','参加队伍不应以尝试吸烟为条件']],'可以拒绝同伴施压，离开有烟的地方，请老师或场地管理人员协助。');
  add('pe.balance-activity-rest-and-regular-meals','rest-schedule','早一点上场会挤掉什么？','模拟日程按格排列。早餐和休息是已排定的时段，左右拖动活动开始格。',[R('活动开始格',1,5,2)],v=>[
    panel(12,7,336,146,sky)+r(5,i=>b(27+i*62,28,58,47,i<2?mint:i===2?ivory:paper,6)+note(56+i*62,57,['早餐','早餐','休息','空','空'][i]))+
      l(56+(v-1)*62,80,56+(v-1)*62,135,ink,2,'4 4')+grip(56+(v-1)*62,108,0,62)+band(v<3?'与早餐冲突':v===3?'与休息冲突':'不挤占已列两项'),
    '这张图只检查同一时段是否排了两件事。','日程应同时考虑饮食、活动、休息与个人情况。不要照抄同伴的时长。']);
  exhibit('pe.recognize-growth-changes-and-respect-body-boundaries','own-space','身体变化与个人界限','点开两张匿名图卡。图卡不需要填入自己的身体信息。',[
    ['时间差异','date','尊重差异','同龄人的生长节奏也可能不同'],
    ['不愿接触','lock','个人界限','让人不舒服、还要求保密的接触，应向可信成人求助']],'尊重每个人的身体界限。可以拒绝、离开和求助，不能要求当事人在班里公开个人经历。');
  add('pe.test-a-habit-claim-with-a-private-daily-record','habit-log','一张照片能说明每天的习惯吗？','用匿名示例表逐日补齐“按约定作息”的观察。空白格不表示没做到。',[R('记录天数',1,7,3),C('主题',['作息','姿势'])],(n,k)=>[
    r(7,i=>b(16+47*i,26,44,80,i<n?mint:paper,6,teal)+note(38+47*i,51,'日'+(i+1))+t(38+47*i,88,i<n?(k?'见':'记'):'—',ink,16))+
      t(180,139,k?'按同一任务记录姿势':'核对实际与约定的时间',jade)+rail(0,n,1,7),
    '有记录 '+n+' 天，未记录 '+(7-n)+' 天。','比较习惯要用同一时段、同样任务与记录方式。单张姿势照片不支持专业判断，个人资料不需要公开。']);
  exhibit('pe.select-prevention-for-different-common-school-illnesses','school-notes','三张健康提示分别放在哪里？','点选每一条任务，保留与场景有关的信息。',[
    ['口腔','note','清洁提示','口腔清洁对应防蛀牙的主题'],
    ['咳嗽','talk','卫生提示','遮掩口鼻的提示与咳嗽情境相对应'],
    ['个人不适','lock','私下报告','负责的成人需要知道情况，班群不需要病情照片']],'依据提示对象分别处理，向老师私下说明需要的帮助，避免传播同伴隐私。');
  add('pe.weigh-routine-evidence-without-inferring-health-from-shape','daily-record','哪几天同时有两类记录？','模拟一周。蓝色为有饮食记录，绿色为有活动记录。空格只表示未登记。',[R('已收集天数',1,7,4)],n=>{
    const a=[1,1,0,1,1,1,1],z=[1,0,1,1,1,0,1],count=a.filter((v,i)=>i<n&&v&&z[i]).length;
    return [r(7,i=>note(97+i*38,28,i+1))+r(2,j=>note(42,65+j*43,j?'活动':'饮食')+
      r(7,i=>b(81+i*38,44+j*43,31,29,i<n&&[a,z][j][i]?j?teal:blue:paper,4,ink,1)))+
      note(180,141,'两项都有记录的天数 '+count)+rail(0,n,1,7),
      '观察窗口为 '+n+' 天，完整记录有 '+count+' 天。','判断安排是否稳定，应比较多日的真实记录。空格和一次课上的表现都不能代替连续证据。'];
  });
  stages('pe.check-a-day-of-meals-for-variety-and-regularity','meal-plan','同一种零食能说明三餐多样吗？','这是三份纸面计划，只比较种类与时段，图标不代表份量。',['重复','种类不同','赛程冲突'],
    k=>pairs(3,i=>panel(-51,12,102,131,i===1&&k===2?ivory:paper)+t(0,42,['早餐','午餐','晚餐'][i])+
      (k===2&&i===1?clock(0,85):k?at(0,78,fruit(-19,0)+water(18,0),.66):b(-22,58,44,48,warm,5,ochre))+
      note(0,131,k===2&&i===1?'时间重叠':k?'多种食物':'同一零食')),
    ['三餐只列了同一种零食。','计划展示了不同类别。','午餐时间与提前的赛程重叠。'],'多样性要看具体食物类别。赛程提前还要核对用餐时段，不用甜饮代替一餐。');
  exhibit('pe.respond-to-alcohol-or-unknown-substance-pressure','peer-pressure','“入队条件”和“提神糖”的话可信吗？','两张卡都保留了对方原话，点开查看还缺什么信息。',[
    ['入队要求','talk','不当条件','有人要求先尝酒才能加入队伍'],
    ['不明物品','question','来源不明','对方给了好听的名字，却没有可靠的成分和来源']],'称呼和同伴承诺不能证明物品可靠。可以明确拒绝，离开施压场景，请可信成人帮助。');
  const trend=(v,n,flagged=true)=>panel(12,7,336,141,sky)+r(5,i=>l(42,27+i*23,317,27+i*23,paper,1.6))+
    wire([[56,103],[136,92],[216,n],[296,68]],blue,2.5)+r(4,i=>d(56+i*80,[103,92,n,68][i],7,flagged&&i===2?gold:jade,ink,1.2))+
    (v?l(216,22,216,109,ochre,1.8,'4 4')+tag(216,129,'设备更换',ochre,112):note(180,132,'匿名序列 · 未标工具'));
  stages('pe.interpret-screening-and-growth-evidence-without-ranking-bodies','growth-series','第三条记录为什么跳变？','用虚拟趋势线观察记录。图上只有相对位置，没有体检数值。点开工具资料。',['原图','补工具栏'],
    k=>trend(k,31),['第三个点与前后不连贯。','这一条同时更换了工具。'],'工具变化是需要复核的条件，不能仅由跳变下结论。单次体重相同也不代表整体健康情况相同。');
  stages('pe.explain-how-vision-affects-different-school-tasks','near-and-far','说明卡和远处标志需要怎样的观察？','点选两个课堂任务。图上是任务的位置示意，不用于检查视力。',['读说明','认标志','合看'],
    v=>court()+player(51,90,'我')+(v!==1?at(117,89,book(0,0),.7):'')+(v?flag(307,65):'')+
      (v===1?arrow([77,88],[265,63],ink,'5 5'):v===0?arrow([71,90],[87,90],ink):''),
    ['题中同学能看清近处说明。','远处活动标志常读不清。','两个任务对距离的要求不同。'],'应分别保留任务、距离和可见情况。老师可协助调整材料，反复看不清还需由成人安排专业核实。');
  exhibit('pe.distinguish-health-screening-action-from-self-diagnosis','screening','“建议复查”是诊断结果吗？','打开两张不同来源的记录卡，区分筛查提示和后续核实。',[
    ['筛查单','note','建议复查','这是一条需要进一步核实的线索'],
    ['后续记录','lock','专业核实','个人结果由监护人与专业人员私下核对']],'筛查提示不能直接当成诊断，也不能忽略。班级中的卫生安排要另按学校要求核对。');
  stages('pe.distinguish-oxygen-transport-effort-and-infection-precautions','oxygen-flow','呼吸和循环为什么都出现在记录里？','按图标查看气体交换和运输。箭头只表示氧的去向，省略其他环节。',['交换','运输','合看'],
    k=>panel(12,8,336,139,sky)+pairs(3,i=>d(0,62,35,(k===2||i===1||i===2*k)?mint:paper,teal,1.2)+t(0,68,['空气','肺','身体'][i],ink,17)+
      note(0,126,['氧','气体交换','氧的利用'][i]))+(k!==1?arrow([104,62],[139,62],jade):'')+(k?arrow([220,62],[254,62],blue):''),
    ['肺参与气体交换。','血液把氧等物质运往身体各处。','呼吸与循环共同参与。'],'课后两种记录可一起描述身体反应。单次呼吸或脉搏变化不能单独作为健康结论。');
  exhibit('pe.check-vision-demand-for-a-role-with-current-evidence','job-distance','旧要求能直接用到今天吗？','模拟岗位资料页。点选不同任务，查资料时还要比对发布日期和适用范围。',[
    ['远标志','flag','辨认信号','需要核对距离和当下的任务条件'],
    ['近数码','watch','近处阅读','任务和观察距离与远处信号不同'],
    ['现行文件','note','版本核对','核对发布机构、有效日期和相应岗位']],'从真实工作要求和最新适用文件核实。旧表与个人印象都不能单独决定岗位适配。');
  add('pe.read-body-composition-as-relative-parts','parts','同样大小的圆，内部会相同吗？','两个虚拟模型的总量都为 100 份。深色只代表一种成分。拖动乙的比例，不代入个人数据。',[R('乙中深色部分',10,90,50,'份',5)],n=>{
    const pie=(x,v)=>{const a=v*Math.PI/50;return d(x,69,50,mint,jade,1.5)+
      p('M'+x+' 69V19A50 50 0 '+(v>50?1:0)+' 1 '+(x+50*Math.sin(a))+' '+(69-50*Math.cos(a))+'Z',blue);};
    return [pie(91,40)+pie(270,n)+t(91,143,'甲 40 份')+t(270,143,'乙 '+n+' 份')+rail(0,n,10,90),
      '两个总量相同，深色部分相差 '+Math.abs(n-40)+' 份。','分块面积表示成分占比。单次总量不能说明每种成分有多少，更不能据此给个人做健康评价。'];
  });
  stages('pe.audit-body-composition-claims-without-student-labeling','instrument','不同仪器的数据可以直接合并吗？','两份模拟记录只标观测条件，比较设备与个人隐私所需的处理。',['不同仪器','统一条件','匿名展示'],
    k=>r(2,j=>panel(23,13+j*69,314,60,j?mint:sky)+t(76,50+j*69,j?'第二周':'第一周')+
      t(180,50+j*69,j&&k===0?'设备乙':'设备甲')+(k===2?at(276,42+j*69,lock(0,0),.8):note(276,50+j*69,'虚拟记录'))),
    ['记录来自不同设备。','完成方法对齐后，还需检查时点和任务。','班级可按汇总结果讨论，保留隐私。'],'设备差异会影响比较。只按可比条件解释资料，不在班内公开可识别的体检细目。');
  exhibit('pe.use-age-appropriate-growth-screening-and-spine-health-support','age-scope','相同数字能直接套同一阈值吗？','模拟资料不含真实数值。点开两个年龄组和后续核实栏。',[
    ['甲组','date','适用年龄甲','记录只注明年龄组甲和一项数值'],
    ['乙组','date','适用年龄乙','另一年龄组恰好有相同数值'],
    ['后续','lock','私下核实','需要专业解释的条目由成人协助跟进']],'不同年龄的筛查要核对相应适用资料，不直接套用成人标准。一次观察不能作诊断。');

  // Paired statements in a supplied case. Select an utterance to see what
  // it says, who can verify it, and what cannot be inferred from it.
  const dialog=(id,key,title,question,events,why)=>{
    const acts=events.map(e=>e[0]);
    stages(id,key,title,question,acts,v=>events.map(([name,s],i)=>{
      const y=events.length===3?27+i*50:45+i*70,left=i%2===0,c=left?blue:jade;
      return tap(0,i,player(left?31:329,y,name[0],c)+b(left?58:20,y-18,282,37,v===i?ivory:paper,12,v===i?ochre:teal,v===i?2:1)+
        t(left?199:161,y+6,s,ink,15));
    }).join(''),events.map(e=>e[2]+'。'),why);
  };
  dialog('pe.describe-a-feeling-and-ask-for-a-small-next-step','ask-help','没听清口令，可以怎样说？','点开接力课上的三句话，听听同学怎样让老师知道自己需要什么。',[
    ['经过','刚才我没有听清接力口令。','先说刚才发生的事情'],['感受','我有一点着急。','用自己的话说出感受'],['请求','老师，能请您再说一遍吗？','让老师知道你需要怎样的帮助']],'同伴输了很失落时，可以先听一听，问他希望得到什么支持。');
  exhibit('pe.connect-body-signals-to-a-respectful-health-message','body-card','小静愿意分享哪些变化？','把小静运动后的匿名卡按内容拆开，看看哪些是她主动说的。',[
    ['呼吸','talk','比刚才快','她说呼吸比刚才快，这是运动前后的身体感受'],['心情','heart','很高兴','她也说了自己的感受，可以另记一栏'],['体检单','lock','个人资料','体检结果不在这次交流的内容里']],'同一张卡可以有身体变化和心情两栏。不必为了完成小组海报而公布个人资料。');
  stages('pe.use-a-speaking-observation-to-review-effort-with-a-teacher','sentence','听一句话中间有没有停顿','这是同一条路线上的两份文字记录。每格一个字，空隙表示记录中的停顿。',['连着说','中间停顿'],
    k=>panel(12,13,336,130,sky)+t(180,43,'今天我们一起走完这段路',ink,17)+
      r(11,j=>b(35+25*j+(k?Math.floor(j/3)*7:10),67,19,32,j%3===2&&k?ochre:jade,4))+
      note(180,129,k?'每说几个字就停下喘气':'能连续说完一句话'),
    ['第一条记录中能连着说完。','第二条记录中，说话显得更费力。'],'这是当时的主观感受。停顿次数不能换算成准确心率，也不能作健康诊断。');
  dialog('pe.separate-an-emotion-its-expression-and-its-effect','mood-proof','安静就一定是生气吗？','点开小西的记录，找出感受、外在表现和对参与的影响。',[
    ['心情','小西说“我有些失落”。','这是小西自己说出的心情'],['表现','他安静地坐了一会儿。','这条只写看到的表现'],['影响','他暂时没有加入讨论。','这一条补充了对当时参与的影响']],'没说话可能有许多原因。先尊重对方是否愿意交流，不替别人断定心情。');
  add('pe.adjust-activity-density-and-keep-a-real-weekly-record','ten-minutes','十分钟里，哪些时间真的在活动？','每格代表一分钟。拖动等待时长，再切换组员的自述，比较密度与用力感。',[R('等待',0,9,4,'分钟'),C('本人记录',['比较轻松','吃力且变形'])],(n,k)=>[
    panel(8,10,344,135)+t(180,40,'课堂片段共 10 分钟',ink,17)+r(10,j=>b(24+31.5*j,56,28,40,j<10-n?jade:warm,5)+t(38+31.5*j,82,j<10-n?'动':'等',j<10-n?paper:ink,13))+
    tag(91,121,'密度 '+(100-n*10)+'%',jade,137)+tag(267,121,k?'吃力且变形':'比较轻松',k?coral:blue,140)+rail(0,n,0,9),
    '在这段示意记录里，实际活动 '+(10-n)+' 分钟，占 '+(100-n*10)+'%。'+(k?'把动作变化和吃力情况告知老师。':'另记本人的感受。'),'密度是活动时间占比，用力程度要另看感受和动作质量。课外时长按真实日期和实际活动登记。']);
  dialog('pe.winter-water-level-3-safe-teamwork','cold-report','场地不同，报告要说清什么？','选择题中发生在冰上和泳道边的两份报告。',[
    ['冰上','老师，冰上区的护具松了。','已说明位置和装备变化，先暂停等教师核查'],['池边','泳道边有同伴一直咳嗽不适。','说明位置和看到的情况，请现场负责人处理']],'不要为了完成一圈而忽略变化。学生负责告知和按信号等候，器材及人员情况由现场负责人核实。');
  dialog('pe.emerging-level-3-safe-teamwork','setback','落后后，哪些决定需要重新确认？','区分定向比赛的情绪、边界与另一次轮滑事件。',[
    ['队员','我们落后了，我很着急。','先回应感受，不能用落后来更改路线规则'],['队长','图上的近路已经越出定向区。','核对规定范围，在许可任务内讨论调整'],['轮滑','轮滑区有人摔倒后持续疼痛。','暂停并报告地点和异常，不自行评定伤情']],'竞赛挫折和人员异常需要不同支持。恢复安排由老师或工作人员确认。');
  timeline('pe.use-an-enjoyable-movement-routine-to-observe-mood','mood-log','一次感觉放松，能代表每一次吗？','翻看喜欢走跑的同学自愿提供的虚构记录。',['周一课后，活动前紧张，结束时放松','周三课后，前后都觉得平静','周五课后，活动后仍然担忧'],
    k=>date(56,73,['周一','周三','周五'][k])+panel(106,14,240,128)+note(163,42,'活动前')+note(286,42,'活动后')+
      tag(163,83,['紧张','平静','担忧'][k],blue,82)+arrow([208,83],[238,83])+tag(286,83,['放松','平静','担忧'][k],jade,82)+note(225,129,'课后走跑 · 匿名记录'),
    '同一个人同一种活动也可能有不同感受。保留时段和其他影响，持续困扰影响生活时告诉可信成人，寻求支持。');
  const phase=(k,names)=>tape(64,76,k,[['开始前','静候'],['刚结束','结束时'],['稍后','休息后']],116)+r(3,j=>j===k?d(64+j*116,76,14,'none',ochre,3):'')+tag(180,25,names[k],jade,154);
  stages('pe.monitor-effort-and-stress-with-context-and-support','pulse-context','两份记录中的“运动后”是同一时点吗？','查看每张卡的采集位置，体温与感受也要核对当时的条件。',['刚结束','休息后','开始前'],
    k=>panel(10,8,340,138)+phase([1,2,0][k],['基线记录','记录甲','记录乙'])+note(180,132,'相同标记才是相同时点'),
    ['甲在刚结束时记录。','乙在休息后记录，和甲的时点不同。','开始前的数据可作为同一人的比较起点。'],'时点和方法都应写清。一次身体反应不能解释长期担忧，若影响生活应寻求可信成人及专业支持。');
  stages('pe.ball-level-4-safe-teamwork','match-replay','拥挤区域里的暂停和复核','切换现场、裁判视角和赛后记录，圆圈只示意位置。',['现场','裁判视角','赛后'],
    k=>court()+player(62,79,'裁',ink)+player(157,49,'甲')+player(190,60,'乙',coral)+player(146,81,'丙',coral)+player(271,100,'丁')+
      (k===1?p('M164 58L326 25V99L164 78Z','#18384670')+arrow([80,76],[133,64],ink,'4 4'):d(170,64,50,'none',ochre,2))+
      tag(184,129,['有人要求暂停','有位置被遮挡','核对时间与位置'][k],ink,165),
    ['频繁接触后有人求停，先停止并请老师关注当事人。','裁判视角受遮挡，不能用猜测补全。','核对录像、位置和双方说明，按共同规则复核。'],'输赢不能单独决定是否重计。身体保护优先，赛后复盘应保留不确定处。');
  stages('pe.observe-effort-and-share-roles-in-a-repeated-task','light-work','搬送和分类，谁的工作被漏记了？','回看轻用品整理分工。图中的箭头是物品流向。',['第一轮','轮换后','后半段'],
    k=>panel(9,11,342,130)+r(3,i=>b(55+37*i,60,30,30,[gold,sky,grass][i],6,ink,1.2))+arrow([167,75],[226,75])+r(3,i=>b(236,45+i*22,59,18,[gold,sky,grass][i],4))+
      note(106,34,(k?'乙':'甲')+'搬送')+note(265,34,(k?'甲':'乙')+'分类归位')+note(180,125,k===2?'有人报告吃力，动作开始变形':'轻用品整理 · 两个岗位'),
    ['同时登记搬送和归位。','轮换后要保留两次分工。','把感受和动作质量的变化一起反馈给老师。'],'谁完成了哪一项、何时轮换和遇到了什么困难都值得记录，不能只看负担大小。');
  exhibit('pe.recognize-suspected-fracture-and-rehearse-an-emergency-call','emergency-roles','演练时，谁负责传递信息？','纸面呼救分工图。只看题设中同伴倒下无反应且呼吸异常的情况。',[
    ['呼救','talk','寻求支援','题中需要立即呼救并请现场成人协助'],['联络','map','地点和异常','题设中的联络者拨打 120 并听从调度指导'],['协助','note','指定人员','题中另有人负责取 AED，避免无人响应']],'先明确谁已接到任务。骨折固定和心肺复苏等操作要在专业培训中用模型学习，本图仅核对分工。');
  exhibit('pe.gym-level-3-safe-teamwork','gym-roles','体操小组还有哪个岗位没确认？','逐项打开分工卡，找出开始前要向教师说明的情况。',[
    ['自己','talk','状态报告','有人不舒服或不清楚安排，应先提出来'],['同伴','note','记录等候','一人忘了分工，需要重新向教师核对'],['教师','judge','专业保护','学生未获许可，不能自行替代专业岗位']],'展示须服从教师确认。条件变化时停止原组合，说明变化并等待重新安排。');
  exhibit('pe.climbing-level-4-confirm-the-opening-check-and-a-withdrawal-procedure','climbing-notice','入口开放，本组路线也开放吗？','点开同一场馆的三条公告，比较适用对象。',[
    ['入口牌','venue','全馆开放','入口标志只说明场馆状态'],['班级安排','note','指导未到','本组指导条件尚未具备'],['路线公告','flag','现场暂停','最新公告明确暂停原定路线，纸卡已经过期']],'未确认时在规定区域等候，由现场负责人核对路线和进出分工。场馆开放不能代替本组许可。');
  stages('pe.record-pulse-under-matched-conditions-in-class','pre-post','同一场活动，找一对能比较的记录','点开模拟测量卡，观察活动前基准、刚结束和稍后记录的用途。',['活动前','刚结束','稍后'],
    k=>panel(8,8,344,143,sky)+phase(k,['活动前基准','比较点甲','比较点乙'])+note(180,133,'同一人 · 同一测量方法'),
    ['活动前记录是比较的起点。','和活动前对照，可以描述刚结束时的变化。','稍后记录反映另一个时段的情况。'],'做两次活动之间的比较，要对齐同一人的任务、测量方法及前后时点，保留实际间隔。');
  dialog('pe.compare-emotion-strategies-and-rejoin-a-team-safely','rejoin','暂停之后，怎样确认能否继续讨论？','选择失利后的不同交流片段，比较方法和实际效果。',[
    ['想静一静','现在我很生气，想先暂停。','当事人还没准备好讨论，先尊重他的表达'],['重新商量','我愿意听大家说刚才的配合了。','这一句提供了可以恢复讨论的线索'],['仍困扰','我一直很担心，已经影响上课。','暂停没有解决持续困扰，需要向可信成人求助']],'应看本人反馈和任务参与情况。一次有效的方法未必每次都有效。');
  stages('pe.compare-movement-and-mood-while-tracking-other-conditions','exam-day','同样是散步，当天还发生了什么？','使用两张虚构的同量表记录，点看第二天的背景。数字越大表示自述越轻松。',['第一天','第二天','补看背景'],
    k=>panel(12,10,336,138)+r(2,i=>note(58,54+47*i,i?'步行后':'步行前')+r(5,j=>d(110+40*j,48+47*i,14,j<2+(k?3:1)*i?teal:sky))+t(316,54+47*i,2+(k?3:1)*i))+
      note(180,133,k===2?'第二天刚结束一场考试':'匿名记录 · 同一量表'),
    ['当天轻松感由 2 变为 3。','另一天由 2 变为 5。','第二天还遇到考试结束，背景条件不同。'],'保留时段、日常压力和其他事件。可以描述变化大小，不能把两天的差异都归因于散步。');
  exhibit('pe.get-adult-or-emergency-help-with-a-clear-location','call-place','报告时，能让大人找到地点吗？','看题设中的两张位置卡，说说哪条记录适合哪位现场成人。',[
    ['活动区','venue','旁边有老师','可以立即告诉老师活动区有同学摔倒，仍在流血'],['岸边','map','落水求助','在安全地点向成人呼救并说明落水位置，不能自行下水']],'报告地点和看见的情况，尽快让负责的成人知道。');

  // Split two trial cards into the changed condition and the measured
  // quantity. The counterfactual switch is explicitly marked as simulated.
  const trials=(id,key,title,prompt,variable,unit,vals,condition,ok,issue)=>{
    add(id,key,title,prompt+' 切换模拟复测条件，拖动乙的读数。',[C(variable,[condition[1],condition[0]]),R('乙记录',vals[0],vals[1],vals[3],unit)],(s,n)=>{
      const a=vals[2],m=vals[1],delta=n-a;
      return [r(2,j=>panel(11,9+j*70,338,65,j&&!s?ivory:paper)+tag(43,40+70*j,j?'乙':'甲',j?blue:jade,43)+
        note(123,45+j*70,j&&!s?condition[1]:condition[0])+meter(180,31+j*70,96,j?n:a,m,j?blue:teal)+
        note(311,45+j*70,(j?n:a)+unit))+rail(1,n,vals[0],m),
        (delta?'乙的读数比甲'+(delta>0?'多':'少')+Math.abs(delta)+unit:'乙和甲的读数相同')+'。'+(s?ok:issue),
        '横条从零起算。'+(s?'本图只对齐了“'+variable+'”，其他条件仍需核实。':'“'+variable+'”发生变化，不能直接宣称进步或退步。')];
    });
  };
  trials('pe.compare-endurance-using-a-sustained-observation','pace-wind','同一节奏，换了场地还能直接比吗？','示意数据表示依照教师节奏持续完成的区段数。','风和场地','段',[1,8,5,7],['原场无风','异地强风'],'同时保留完成过程、用力感受与恢复记录。','强风和场地差异要记在成绩旁。');
  stages('pe.ball-level-2-safe-teamwork','loose-balls','换位前，球滚到了哪里？','切换同场与隔网图，寻找多出来的球，再看看新队员的位置。',['同场','隔网','新加入'],
    k=>court(k===1)+r(3,i=>player(77+97*i,69,i+1,i===2?blue:jade))+(k===1?ball(261,96)+ball(289,91)+d(275,94,29,'none',coral,2):
      arrow([88,92],[164,92],ink,'4 4')+ball(125,67))+tag(177,128,['按规定区域换位','站点出现两个球','接球轮次待确认'][k],ink,162),
    ['同场活动要核对规定的换位区域。','两个球滚入站点，先暂停并请教师确认场地。','向新队员说明共同规则和接球轮次。'],'换活动形式时重新核对空间、器材和轮换。清场与许可要由现场教师确认。');
  exhibit('pe.chinese-wrestling-level-2-technique','wrestling-cards','三张摔跤图卡各记录什么？','只读教师图卡标题，找出与失去平衡时的保护有关的一张。',[
    ['压肩','book','基本功','题卡把压肩列为基本功'],['退步','map','步法','退步写的是步法名称'],['倒地防护','judge','专门保护','这张卡说明失衡保护的学习目的']],'学过一个基本动作不能直接拼成比赛或防护展示，各环节须由专业教师确认。');
  stages('pe.identify-quick-force-in-a-single-effort','single-burst','一条高度线和一串次数分别说明什么？','翻看课堂的两张示意记录。标线只表示相对高度。',['一次取标','重复完成'],
    k=>panel(10,9,340,137,sky)+(k?r(6,j=>d(54+j*50,69,16,jade)+t(54+j*50,74,j+1,paper,14))+note(180,124,'逐次查看是否保持动作质量'):
      r(6,j=>l(67,25+16*j,115,25+16*j,blue,2))+l(118,41,264,41,coral,3)+icons.flag(267,60)+arrow([164,104],[164,46])+note(180,133,'一次动作达到的标线')),
    ['一次短时快速用力的效果可用所达标线描述。','重复次数和保持质量主要说明持续完成情况。'],'爆发性表现关注短时间内的快速用力，不能用重复次数替换一次动作的效果。');
  trials('pe.check-same-start-when-comparing-quick-effort','start-mark','助跑取得的标线能代替站定记录吗？','比较同一取标活动的一次结果。','起始方式','格',[1,10,6,8],['站定','有助跑'],'只记录一次取标所达标线。','乙多了助跑，不能证明站定发力提高。');
  add('pe.sprint-level-3-practice','sprint-parts','中段节奏藏在总时间的哪一段？','模拟三段等长短跑。调整乙的中段用时，看看总数如何变化。',[R('乙中段',3,8,4,'秒'),C('交接区',['保持原样','改了位置'])],(v,k)=>{
    const bar=(i,nums)=>{let x=66;return note(36,50+i*56,i?'乙':'甲')+nums.map((n,j)=>{const w=13*n;x+=w;return b(x-w,26+i*56,w-2,35,[sky,warm,grass][j],3)+t(x-w/2,49+i*56,n+'秒',ink,13);}).join('');};
    return [panel(10,8,340,140)+bar(0,[5,5,5])+bar(1,[5,v,5])+note(180,136,k?'交接区已改动':'起段 · 中段 · 末段')+rail(0,v,3,8),
      '甲 15 秒，乙 '+(10+v)+' 秒。乙中段'+(v===5?'与甲相同':v<5?'比甲用时少':'比甲用时多')+'。',k?'接力的交接区变了，不能把总用时变化全归给练习。':'先按相同路段比较。单个分段时间只能说明该段整体耗时，还要结合步点资料判断节奏。'];
  });
  stages('pe.rhythm-aerobics-level-3-officiating','exercise-criteria','换位停顿会抹去自然的表达吗？','同一组韵律操记录，切换观察项，读出三个独立的证据。',['节拍','流畅','表达'],
    k=>panel(9,8,342,141)+t(180,37,['节拍标记','换位连接','队形表现'][k],ink,16)+
      (k===2?r(4,i=>player(71+i*72,61+22*(i%2),i+1)):r(7,i=>d(48+i*44,79,k===1&&i===3?14:10,k===1&&i===3?coral:teal))+
      (k===1?l(177,72,177,86,paper,3)+l(183,72,183,86,paper,3):''))+note(180,131,['需与拍点记录核对','标记处有一次停顿','表情自然'][k]),
    ['节拍要按拍点证据单列。','换位时的停顿记入流畅性。','表情自然可以单独记为表达证据。'],'按公开标准分项评价。引用学校视频须先获许可，标明来源并保护学生隐私。');
  trials('pe.chinese-wrestling-level-3-practice','footwork-gap','标志变近后，步法更快了吗？','两张步法记录中，动作次数相同。','标记间距','秒',[3,12,9,7],['原间距','较短间距'],'还需查看协调、控制和是否按停令结束。','距离缩短会改变任务，不能单凭时间判断控制提高。');
  trials('pe.evaluate-a-quick-effort-against-a-common-start','burst-load','一次快推的距离能和哪个条件对应？','读两次课堂模拟器材的一次输出，刻度仅用于对照。','器材重量','格',[1,12,6,9],['同一重量','换了重量'],'可对照一次输出，不能用连续动作总时长代替。','快推器材重量改变，距离差不能直接归给爆发力。');
  add('pe.sprint-level-4-officiating','finish-frame','中段在前，终点还是他吗？','拖动同一段模拟录像。两名队员同组，圆心表示课堂复核标记，非正式判罚。',[R('画面',1,5,3),C('证据',['同一视角','仅显示时间'])],(v,k)=>{
    const ax=[91,151,205,249,290][v-1],bx=[72,135,193,251,300][v-1];
    return [b(10,9,340,139,'#b95e4b',9)+r(3,j=>l(13,25+53*j,347,25+53*j,paper,1.6))+l(298,15,298,140,paper,4)+
      (k?tag(160,51,'计时显示相同',night,164)+tag(160,104,'计时显示相同',night,164):
      player(ax,51,'甲',night)+player(bx,104,'乙',jade))+t(324,83,'终点',paper,13)+rail(0,v,1,5),
      k?'显示时间相同，单看显示值不能分出先后。':(v<4?'甲在前。':v===4?'乙的位置已略微靠前。':'这一帧乙已到终点，甲还未到。'),
      '将同场中段和终点连续画面按统一时间对齐，可见乙在后段超过甲。正式结果按裁判和适用规则复核。'];
  });
  trials('pe.changquan-level-4-practice','balance-support','两次停势，辅助程度一样吗？','示意录像以保持稳定的画面格数作观察记录。','辅助条件','格',[1,10,4,7],['原辅助','增加辅助'],'再看起止帧、地面和动作要求是否一致。','乙得到更多辅助，不能单凭停势证明个人控制进步。');
  add('pe.take-turns-and-adjust-effort-in-a-fitness-game','actual-turns','计划的第三次能记作完成吗？','核对课外登记，再切换游戏中搭档的轮换记录。',[C('第三次',['仅计划','实际完成']),C('岗位',['原分工','已轮换'])],(s,k)=>[
    pairs(3,i=>panel(-51,10,102,90)+date(0,46,(i===2&&!s?'待定':'30分'))+note(0,91,i===2&&!s?'计划':'实际'))+
    tag(96,128,k?'甲记录':'甲参与',blue,130)+tag(264,128,k?'乙参与':'乙记录',jade,130)+rows(['仅计划','实际完成'],s),
    '可核实 '+(2+s)+' 次，共 '+(60+s*30)+' 分钟。'+(k?'两人已交换岗位。':'还要按规则轮换。'),'未完成的计划单列。伙伴跟不上时请老师协助调整节奏，保障每个人的参与机会。']);
  stages('pe.choose-and-handoff-a-school-safety-role','roll-call','谁发现变化，谁登记到场？','切换演练岗位，看封闭信息怎样传给负责人。',['路线观察','集合登记','封闭报告'],
    k=>panel(10,8,340,141,sky)+wire([[42,100],[124,46],[208,46],[311,98]],jade,6,'7 5')+
      player(59,89,'观',k===1?ink:blue)+player(296,89,'记',k===1?blue:ink)+
      (k===2?b(148,24,36,43,coral,6)+l(154,45,178,45,paper,5):cone(165,45))+note(180,132,['看路线是否通行','按集合点名单登记','封闭信息交负责人'][k]),
    ['路线观察员留意路线变化。','集合登记员按实际到场情况记录。','原路线封闭，先报告并等负责人更新安排。'],'明确通知、接收和交接的角色。学生不擅自穿越封闭区域。');
  stages('pe.adapt-a-seasonal-growing-game-to-local-evidence','seasons','同一个节气，两地的种植卡一样吗？','查看两个虚拟地区的观察卡，再看课堂接力怎样保留生产过程。',['甲地','乙地','接力图'],
    k=>k===2?pairs(3,i=>at(0,62,[icons.leaf(0,0),water(0,0),fruit(0,0)][i])+note(0,126,['种植卡','养护卡','收获卡'][i])):
      panel(9,9,342,139,k?sky:ivory)+date(60,68,'同日')+at(179,73,icons.leaf(0,0),k?.5:1.2)+t(279,76,k?'较凉':'较暖',ink,18)+note(180,133,k?'仍在等待合适日期':'已进入本地种植期'),
    ['甲地的记录写着已经进入种植期。','乙地同一日较凉，种植日期不同。','课堂用轻便图卡模拟分工，不代替实际养护。'],'节气相同不代表当地温度和作物生长期相同。游戏顺序应结合本地观察和教师许可。');
  exhibit('pe.chinese-wrestling-level-2-practice','mat-queue','展示记录和轮候条件怎样分开？','逐项核对同样准备时间内的观察卡与下一组的位置。',[
    ['观察卡','note','肩部范围','记录教师规定条件下观察到的活动范围'],['垫区','venue','正在使用','前一组仍在使用指定垫区'],['轮候','wait','未到信号','下一组应按指定位置等待教师信号']],'可记录的只有同条件下的实际表现。等待期间没有展示，不能填写推测结果。');
  add('pe.orienteering-level-2-practice','star-checkpoints','星形定向为什么要多次回到中心？','按题中规则，每到一处都要返回。拖动行进记录，再查看漏返的对照片段。',[R('行程记录',0,6,3),C('路线',['逐次返回','漏返一次'])],(n,k)=>{
    const sites=[[180,86],[76,39],[290,52],[222,130]],steps=k?[0,1,2,0,3,0]:[0,1,0,2,0,3,0],names=['起点','树旁','门口','花坛'],v=Math.min(n,k?5:6),a=steps.slice(0,v+1);
    return [panel(10,7,340,143,mint)+wire([[28,116],[106,103],[138,12]],paper,13)+wire([[164,140],[242,79],[336,82]],paper,14)+
      (v?wire(a.map(j=>sites[j]),jade,4,'5 3'):'')+sites.map(([x,y],i)=>tag(x,y,names[i],steps[v]===i?coral:a.includes(i)?jade:ink,69)).join('')+
      rail(0,n,0,6),'已到 '+names[steps[v]]+'，已返回 '+a.filter((x,i)=>i&&x===0).length+' 次。'+(k&&v>=2?'从树旁直接去了门口，少一次返回。':'')+(v<n?'这段行程在第五步已结束。':''),
      '要按图核对地标、出发和返回顺序、所用时间与持续行进情况。少一次返回的路线不能只凭用时判优。'];
  });
  add('pe.traditional-level-2-training-log','watch-practice','三次合计够长，每一次也达到了吗？','按题中每次半小时的要求，拖动第一次的模拟记录。另查六场实看与两场预告。',[R('第一次',20,45,29,'分钟'),C('记录',['练习','观赏'])],(v,k)=>{
    const a=[v,31,40],ok=a.filter(x=>x>=30).length;
    return [panel(9,8,342,139)+(k?r(8,i=>at(54+84*(i%4),44+58*Math.floor(i/4),i<6?monitor(0,0):date(0,0,'预告'),.68)):
      a.map((n,i)=>note(43,42+i*40,'第'+(i+1)+'次')+meter(81,27+i*40,198,n,45,n<30?orange:jade)+note(313,42+i*40,n+'分')).join('')+l(213,15,213,138,ink,2))+rail(0,v,20,45),
      k?'实看 6 场，两张预告未观看。按题中 8 场核对还差 2 场。':'合计 '+(71+v)+' 分钟，逐次达到 30 分钟的有 '+ok+' 次。',
      '按题设分别核对每周每次实际练习与学期内实际观赏场次。合计或平均时长不能补齐单次记录。'];
  });
  stages('pe.sort-fitness-records-by-health-and-skill-components','fitness-types','同一场活动可以分到两类吗？','点开观察条目，看它落在哪本记录册。',['心肺耐力','反应','肌肉耐力','平衡'],
    k=>pairs(2,i=>panel(-79,10,158,133,i===k%2?ivory:paper)+note(0,36,i?'运动技能相关':'健康相关')+book(0,76,i?blue:jade)+
      (i===k%2?tag(0,124,['心肺耐力','反应','肌肉耐力','平衡'][k],ink,112):'')),
    ['关注持续活动能力。','关注接到信号后开始动作。','关注反复完成后能否维持动作。','关注转动时能否保持稳定。'],'依照教材的分类，健康相关与运动技能相关体能要按每项观察内容分别登记。');
  trials('pe.keep-fitness-measurements-comparable','finish-rule','停止计时的标记移到了哪里？','复测时比较同一段计时记录。','结束规则','秒',[1,15,7,9],['进入标线','完全越过'],'还应检查起点、测量方法和场地。','乙的停表条件更晚，应先按同一规则复核。');
  add('pe.adjust-endurance-session-using-sustained-effort-and-context','interruptions','连续活动中间的两处空白怎么算？','两次器材故障各占一格或多格。拖动第二处缺失区间，每格只表示相同时间长度。',[R('第二次缺失',1,4,2,'格')],n=>[
    panel(9,9,342,138)+t(180,36,'设备记录 · 总时段 12 格',ink,16)+r(12,i=>b(26+26*i,55,22,42,i===3||i>=7&&i<7+n?warm:blue,3)+t(37+26*i,82,i===3||i>=7&&i<7+n?'?':'✓',i===3||i>=7&&i<7+n?ink:paper,14))+note(180,129,'蓝色有记录 · 问号表示设备缺失')+rail(0,n,1,4),
    '有记录 '+(11-n)+' 格，停表缺失 '+(1+n)+' 格。','设备停表不等于人停止活动。单列缺失和已知停顿，不补猜。若出现不适要停止并报告。']);
  trials('pe.organize-an-inclusive-fitness-game-with-fair-roles','common-start','同一规则中出现两个起点，计分可靠吗？','记录员复核两个参与组的示例时间。','计时起点','秒',[4,18,12,10],['公开起点','另一标记'],'比较前仍要核对任务分组及实际参与条件。','计时员使用两个起点，需按公开规则复核受影响成绩。');
  timeline('pe.sequence-fitness-progression-and-individualize-checkpoints','recovery','下一周的计划能否照抄？','查看同一学生三周的匿名日志。',['第一周留下个人起点和实际完成记录','第二周报告过度疲劳','第三周再次报告过度疲劳'],
    k=>panel(9,9,342,136)+t(180,36,'个人记录 · 不作同伴排名',ink,15)+tape(66,88,k,[['第一周','个人起点'],['第二周','疲劳'],['第三周','疲劳']],114),
    '进阶要看个人基础和恢复情况。连续疲劳应先报告，由教师复核，不直接照抄别人的方案或原计划。');

  add('pe.floor-acrobatics-level-4-practice','link-break','动作幅度变大，整套就连贯了吗？','拖动录像记录格。线条高度仅表示该段动作幅度示意，橙点标出记录中的停顿。',[R('动作序号',1,6,4),C('条件',['原垫面','垫面和方向改变'])],(v,k)=>{
    const a=[83,73,83,43,66,82],x=43+(v-1)*53;
    return [panel(10,10,340,136)+b(x-19,22,38,97,k?sky:ivory,6)+l(26,113,334,113,ink,1.3)+wire(a.map((n,i)=>[43+i*53,n]),jade,3)+
      r(6,j=>d(43+j*53,a[j],j===3?9:6,j===3?coral:teal)+note(43+j*53,135,j+1))+d(x,a[v-1],15,'none',ochre,2)+rail(0,v,1,6),
      (v===4?'第四个动作幅度大，同时出现了停顿。':'本格没有标出停顿。')+(k?'另记场地与方向变化。':''),'按同一录像和允许条件定位最早失去稳定的衔接。单个幅度不能代表成套质量，条件改变后要重新核对。'];
  });
  stages('pe.speed-skating-level-4-practice','ice-split','三次平衡标记，来自同一段吗？','点选两张虚构档案。亮色标出各自的观察范围。',['弯段 B','完整路段','同弯复核'],
    k=>panel(10,8,340,139,sky)+b(47,28,266,80,'none',40,paper,21)+b(47,28,266,80,'none',40,k===1?blue:'#c2d9d9',12)+
      (k===1?'':p('M273 28A40 40 0 0 1 273 108','none',blue,12))+
      r(3,i=>d(...(k===1?[[61,40],[144,108],[286,30]]:[[295,35],[313,68],[295,101]])[i],6,gold,ink,1.3))+
      t(180,74,k===1?'全程':'弯段 B',ink,16)+note(180,139,k===2?'同范围再查控制与协作栏':'三处标记 · 模拟档案'),
    ['甲的三个标记都在弯段 B。','乙的三个标记统计的是完整路段。','改用同一弯段的记录，还应核对协作栏有无缺项。'],'弯道范围和赛道条件必须一致，局部表现也不能替代全程证据。');
  exhibit('pe.winter-water-level-4-safe-teamwork','cold-return','暂停后，哪条记录还没有更新？','阅读冰上项目的异常、场地和再次参与三栏。',[
    ['异常','talk','手冷麻','题中同伴报告手冷麻且影响控制，应暂停并告诉教师'],['场地','flag','室外取消','学校取消了原室外活动，不能按原计划继续'],['再次参加','wait','等待复核','本人情况与场地许可都需重新确认']],'停止、报告和等待复核同样是项目能力的一部分。后续由教师和专业人员安排。');
  exhibit('pe.winter-water-level-4-training-log','slalom-source','回转路线和个人计划，各查哪一页？','打开比赛录像、计划与实际恢复记录。',[
    ['回转录像','screen','同场分段','解释回转路线要看同场连续画面与赛道条件'],['周计划','date','计划三次','原计划只写了拟安排的次数'],['个人记录','note','完成两次','实际完成两次，末次报告明显疲劳']],'比赛资料帮助理解选择，不能把专业难度照搬到自己身上。保留疲劳记录并让教师复核计划。');
  stages('pe.chinese-wrestling-level-4-practice','wrestling-stops','多一个停点，还是同一项任务吗？','选择同一路线的两张展示记录。圆点表示规定停点。',['第一次','增加停点','核对人数'],
    k=>panel(9,11,342,133)+wire([[42,101],[131,45],[216,101],[314,45]],jade,5,'6 4')+
      [[42,101],[131,45],[216,101],[314,45]].map(([x,y],i)=>i===2&&!k?'':d(x,y,14,i===2?coral:blue,paper,2)).join('')+
      note(180,131,k===2?'场地允许人数已调整':k?'新增停点标成橙色':'原任务三个停点'),
    ['原任务只在三个指定位置观察控制。','第二次加了停点，任务要求发生变化。','已上报的展示人数还需按最新场地许可复核。'],'比较同一规定步法和停点的控制。分组、休息与恢复安排遵循教师要求。');
  stages('pe.roller-skating-level-4-practice','skate-lanes','轮滑总时间相近，路线和控制呢？','在两张示意路线及交接区特写之间切换。',['原路线','雨后改线','交接区'],
    k=>panel(9,8,342,140,k===1?sky:paper)+b(262,19,62,94,mint,5,jade,1.7)+wire(k===1?[[36,33],[88,64],[145,35],[196,77],[292,77]]:
      [[36,77],[88,35],[145,103],[196,42],[292,77]],blue,3,'5 4')+r(3,j=>cone(88+j*54,65))+
      (k===2?d(293,77,24,'none',coral,3)+player(293,77,'员'):zone(292,77))+note(180,134,['原许可路线','雨后另换许可路线','交接前控制不稳'][k]),
    ['原路线记录可作为后续同条件比较的依据。','时间相近也应保留雨后改线这一变化。','录像提示交接区前减速不稳定，不能只报告速度。'],'把时间、路线和控制分开记录。后续难度及是否展示先由老师核实。');
  add('pe.rope-skipping-level-4-practice','rope-flow','花样跳绳的错点集中在哪一半？','拖动后半段的错误数，再切换转接提示能否被后排听见。圆圈代表八个衔接。',[R('后半段错误',0,4,3,'处'),C('提示',['后排听清','后排未听清'])],(n,k)=>[
    panel(9,9,342,138)+note(99,41,'前半段')+note(261,41,'后半段')+l(180,22,180,105,ink,1.4)+r(8,i=>{
      const x=38+i*40+(i>3?4:0),err=i===2||i>3&&i<4+n;return d(x,76,15,err?coral:jade)+t(x,82,err?'×':'✓',paper,15);
    })+note(180,130,k?'后排未听清转接提示':'转接提示可听清')+rail(0,n,0,4),
    '前半段 1 处，后半段 '+n+' 处。'+(k?'另记教室提示条件的改变。':'错点仅表示连接未完成。'),
    '先对照完整动作谱，不能把所有错误都归于体能。题中已有疲劳，向老师反馈并复核休息和退出安排。']);
  dialog('pe.traditional-level-4-safe-teamwork','respect-opponent','落后可以改变共同约定吗？','根据对手、队友和组织者的记录复盘展示。',[
    ['对手','我们按共同公布的版本展示。','同一比赛要尊重公开条件及对手'],['队友','这轮明显疲劳，停势不稳了。','队员提出暂停时先回应，报告并保留实际情况'],['组织者','追分的新动作没有核准。','未核准动作不能临时加入']],'尊重对手也包括遵守许可范围。成绩和个人恢复分别核对，后续由教师安排。');
  stages('pe.emerging-level-4-training-log','race-splice','这段后程画面属于哪一场？','模拟剪辑台。试着替换末段标签，核对视频能否连起来解释。',['另一场剪辑','同场后段','个人日志'],
    k=>pairs(3,j=>panel(-50,10,100,130,k===0&&j===2?ivory:paper)+at(0,57,k===2?date(0,0,['一','二','三'][j]):monitor(0,0),.9)+
      note(0,108,k===2?['原场地','场地缩小','场地缩小'][j]:[ '甲场前段','甲场中段',k===0?'乙场短片':'甲场后段'][j])+note(0,129,k===2?'跳绳日志':'轮滑资料')),
    ['末段来自另一场，不能补成甲场后程。','三段场次对应，再查画面顺序和组别。','后两次场地缩小，个人连接情况要分开记。'],'赛事解释用同场材料。个人任务的实际次数、场地与恢复应单独记录。');
  stages('pe.match-current-local-air-advice-to-an-outdoor-session','bulletin','哪一条通知适用于今天的操场？','翻看虚构的通知与校园记录，核对发布地区、有效时段和学校安排。',['外地通知','本地通知','午后观察'],
    k=>panel(8,10,344,135,k===2?ivory:sky)+at(57,73,k===2?icons.school(0,0):map(0,0),1.1)+
      t(220,40,['其他地区','学校所在地','学校操场'][k],ink,16)+note(220,76,['当日 · 外地有效','当日 · 学校已暂停户外','下午 · 能见度好转'][k])+
      tag(220,115,['区域不符','暂停通知有效','未收到恢复通知'][k],ink,165),
    ['先看地区，不能只看外地提示的严重程度。','有效本地通知与学校当前措施都要核对。','观察时间晚于通知，不代表学校已恢复活动。'],'分清测量时间、预警有效期和实际地点。学校安排有变化要向教师确认。');
  stages('pe.recognize-sustained-activity-for-endurance','jump-pattern','都是跳绳，观察目标一样吗？','对照课堂时间格。每一格代表一段相同长度的时间。',['单次比高','持续活动'],
    k=>panel(8,9,344,137)+r(8,i=>b(29+i*38,36,34,65,k||i===0?mint:'#e6eeec',5)+(k||i===0?p('M'+(34+i*38)+' 88q12-'+(k?52:88)+' 24 0','none',jade,3):''))+
      note(180,129,k?'按教师节奏连续完成':'只比较一次的高度'),
    ['单次比高主要看这一次的结果。','按教师节奏持续完成更能体现持续活动能力。'],'判断心肺耐力的观察目标，先看实际持续方式，不能只看项目名称。');
  stages('pe.identify-strength-as-a-force-demand','force-response','观察的是克服阻力，还是听信号？','比较同一节课的两个任务图，箭头只表示方向。',['轻器材','听信号'],
    k=>panel(8,9,344,137)+(k?flag(90,67)+arrow([132,65],[218,65])+player(253,65,'员'):
      b(148,39,64,62,warm,6,ink,2)+arrow([80,53],[145,53])+arrow([280,85],[216,85],coral)+note(81,87,'推力')+note(275,53,'阻力'))+
      note(180,129,k?'收到信号后开始动作':'规定任务中的阻力'),
    ['观察的是能否控制地克服规定阻力。','任务改为听信号后开始，重点转向反应。'],'肌肉力量可以帮助克服阻力、保持姿势。器材和任务由老师安排。');
  dialog('pe.choose-a-class-exercise-for-a-specific-practice-goal','activity-interest','都选足球，理由也相同吗？','点选课堂活动单上的三句话，比较个人兴趣。',[
    ['小田','我喜欢向前奔跑的感觉。','小田把奔跑的感受作为选择理由'],['甲同学','我喜欢和队友一起配合。','足球活动中，甲更看重与人合作'],['乙同学','我喜欢自己带球向前。','同样选足球，乙关注带球体验']],'写清喜欢什么、想练什么，再和教师核对适合的选项。实际参加情况另记。');
  add('pe.medicine-ball-level-2-technique','soft-origin','球都向前，起点在哪里？','回看题中四段软球标注。线条只示意画面位置，不能据此还原动作。',[C('录像',['地面滚动','胸前推','低处前抛','上方前掷']),R('画面',0,4,1)],(k,v)=>{
    const points=[[[68,119],[120,119],[174,119],[227,119],[280,119]],[[68,69],[120,69],[174,73],[227,85],[280,103]],[[68,102],[120,65],[174,49],[227,60],[280,89]],[[68,34],[120,34],[174,45],[227,61],[280,89]]][k];
    return [panel(8,10,344,136,sky)+l(32,129,326,129,jade,4)+l(68,24,68,125,ink,1)+wire(points,blue,2,'5 4')+d(...points[0],12,'none',coral,2)+
      ball(...points[v],10)+note(263,31,['地面','胸前','身前低处','上方'][k]+'开始')+rail(1,v,0,4),
      ['甲片段沿地面滚动。','胸前向前推。','低处向前上方送出，对应前抛。','从头上方向前送出，对应前掷。'][k],
      '只看前进方向分不清动作。题中有人拾球时必须暂停，等教师确认场地和口令。'];
  });
  stages('pe.track-level-2-training-log','track-ledger','五场观赛可以都填跳远吗？','切换项目筛选，再查短跑课外练习记录应保留的字段。',['跳远','投掷','短跑练习'],
    k=>panel(10,10,340,135)+(k===2?pairs(3,i=>date(0,62,['日期','时长','内容'][i])+note(0,124,['哪一天','实际多久','哪个项目'][i])):
      r(5,j=>b(20+j*65,30,58,72,(j<3)===(k===0)?mint:ivory,8)+at(49+j*65,55,monitor(0,0),.53)+note(49+j*65,91,j<3?'跳远':'投掷'))+
      note(180,130,k?'投掷两场':'跳远三场')),
    ['按实际观看项目，跳远为三场。','两场投掷要单列，不能补入跳远。','短跑练习的日期、实际时长和内容要逐次保留。'],'跑、跳、投按项目分栏。观赛、实际练习和提出的计划分别核验。');
  exhibit('pe.winter-water-level-2-training-log','venue-log','泳池临时关闭，原计划怎样登记？','打开蛙泳学习档案，把真实练习与观赛分开。',[
    ['第三次','wait','场馆关闭','第三次只保留原计划和关闭原因，不能写已练习'],['观看卡','screen','项目待分','要从水冰活动总表中核实哪些确实是蛙泳'],['监管栏','judge','场馆人员','记录获准场地和实际监管情况']],'核对本项目实际日期、时长和观赛场次。其他冰雪项目记录不能补入蛙泳。');
  stages('pe.select-a-controlled-strength-activity-by-work-demand','control-quality','完成移动就一定保持稳定了吗？','观察课堂录像中的躯干标志线。虚线只代表教师给出的参照。',['原记录','换设置后'],
    k=>panel(9,9,342,137)+l(33,66,327,66,ink,1.2)+r(5,i=>at(54+63*i,66,l(-18,0,18,0,teal,7)+d(-18,0,5,ink)+d(18,0,5,ink),1,(k?[0,5,-18,24,-23]:[0,2,0,1,0])[i]))+
      note(180,125,k?'后段偏移明显':'五个时点相对稳定'),
    ['按照题中移动支撑目标，观察的是能否保持躯干稳定。','新设置下已经出现明显偏移，需要向老师反馈。'],'示意线不设合格角度。控制条件由教师确定，不把更难作为唯一目标。');
  stages('pe.ball-level-3-safe-teamwork','collision','小场赛暂停后，先核对哪件事？','复盘碰撞报告、传球争议与新角色，示意图不作裁判结果。',['碰撞报告','传球争议','轮换岗位'],
    k=>court()+player(k===0?161:103,67,'甲')+player(192,75,'乙',coral)+player(264,42,k===2?'记':'丙')+
      (k===0?d(176,72,39,'none',coral,2):arrow([120,57],[243,43],ink,'4 4')+ball(156,52))+tag(180,125,['同伴表示不适','按共同规则复核','记录员已轮换'][k],ink,155),
    ['先暂停并向老师报告同伴不适，计分不能优先。','传球有争议时按事先公开的规则复核。','核对新角色是否清楚轮换职责。'],'重新参与必须服从现场安排。双方都想继续也不能替代安全和规则核查。');
  stages('pe.chinese-wrestling-level-3-technique','wrestling-words','撤步和中心带应写在同一栏吗？','点开教师提供的字幕词，分别放入把位、步法和基本功栏。',['中心带','撤步','起桥'],
    k=>pairs(3,i=>panel(-51,10,102,132,i===k?ivory:paper)+t(0,39,['把位','步法','基本功'][i],ink,15)+
      (i===k?arrow([0,51],[0,82])+tag(0,111,['中心带','撤步','起桥'][i],jade,87):note(0,105,'—'))),
    ['中心带是把位名称。','撤步列在步法栏。','起桥列在基本功栏。'],'图卡只识别名称，不说明具体做法。只记录教师指定片段内的字幕，不把后续介绍补进原段。');
  exhibit('pe.review-resistance-work-for-control-and-appropriate-progression','resistance-audit','难度提高，哪些条件也变了？','查阅两次力量任务的观察栏，分别看是否受控和任务条件。',[
    ['第一次','check','按规定完成','记录说明在原要求下动作受控'],['第二次','wait','出现失控','提高难度后已不能按原标准完成，应反馈老师'],['对照组','note','支撑与幅度','另一组改变了支撑和动作幅度，须先对齐条件']],'记录规定任务、实际质量与恢复情况。完成更困难的设置不能替代动作质量证据。');
  add('pe.plan-a-muscle-endurance-check-with-valid-work-and-rest','valid-reps','总次数多了，合格次数也增加了吗？','每格表示一条动作记录。拖动乙的变形次数，再切换是否有额外休息。',[R('乙变形',0,5,3,'次'),C('乙记录',['多休息一次','与甲条件相同'])],(v,k)=>{
    const m=k?8:10;
    return [panel(10,9,340,139)+r(2,i=>note(35,48+49*i,i?'乙':'甲')+r(i?m:8,j=>b(56+j*26+(j>4&&i&&!k?12:0),27+i*49,21,30,j<(i?m-v:6)?jade:warm,4)))+
      (k?'':l(190,71,190,112,coral,3))+note(180,134,'绿为合格 · 浅黄为变形'+(k?'':' · 红线是休息'))+rail(0,v,0,5),
      '甲共 8 次，合格 6 次。乙共 '+m+' 次，合格 '+(m-v)+' 次。',k?'同一要求下，总次数不变时也可比较后半段的动作质量。':'乙额外休息过，不能单凭总数增加断定肌肉耐力提高。'];
  });
  add('pe.use-one-change-to-recheck-coordination','coordination-change','换球又换站位，能找出哪项起作用吗？','分别替换球和站位，对照第二排里改变的条件。',[C('球',['原球','换球'],1),C('站位',['原位','新位'],1)],(v,k)=>[
    panel(9,8,342,138)+r(2,i=>note(47,48+67*i,i?'复查':'原先')+l(92,42+i*67,312,42+i*67,teal,2)+ball(123,42+i*67,13,i&&v?sky:gold)+player(i&&k?288:209,42+i*67,'员'))+
    rows(['原球','换球'],v),'共改变 '+(k+v)+' 项。'+(v+k!==1?'无法单独检查某一项变化的作用。':k?'可专门检查站位改变。':'可专门检查换球影响。'),
    '定位是接球还是交叉步衔接出了问题，复查时保留其他条件，再看同一个观察指标。']);
  add('pe.changquan-level-4-technique','fist-chart','手法顺序正确，步法同步了吗？','图谱规定第三格手法与步法同时改变。拖动脚印对应的格子。',[R('步法位置',1,5,4,'格')],v=>[
    panel(10,10,340,136)+r(5,j=>b(81+j*51,20,46,98,j===2?ivory:mint,4)+note(104+j*51,136,j+1))+note(46,51,'手法')+note(46,99,'步法')+
    d(206,45,11,blue)+at(104+(v-1)*51,88,p('M-6 5Q-16-12-3-16Q9-18 7 0L4 7Z',jade)+d(-2,12,5,jade),1,-16)+rail(0,v,1,5),
    v===3?'两个标记落在同一格。':'步法比规定手法'+(v<3?'早':'晚')+Math.abs(v-3)+' 格。','圆点和脚印只表示图例给出的两类变化。分类后还要看同一拍是否配合，不擅自增加未获许可的动作。']);
  exhibit('pe.ice-hockey-level-4-separate-readiness-from-entry-to-an-ice-area','hockey-approval','陆地软球记录能代替上冰许可吗？','检查能力、装备和场地状态，找出缺少的确认。',[
    ['能力','ball','仅有陆地记录','陆地软球经验不能说明已具备相应滑行能力'],['装备','wait','装备松动','报告装备变化并等待现场人员核实'],['冰面','venue','他班使用中','场地、分组和许可仍需教师与场馆共同确认']],'当前资料不支持参加冰上比赛。课堂可以先看场地图等已获准的材料。');
  const puddle=(x,y)=>at(x,y,p('M-37 0Q-26-20 5-13Q41-23 43 0Q40 17 3 12Q-37 24-37 0Z',pool,blue,1.5)+l(-23,0,-8,0,paper,2)+l(0,5,28,5,paper,2));
  const shoe=(x,y)=>at(x,y,p('M-32-18H-8L7-4L27 1Q38 3 35 16H-32Z',sky,ink,2)+l(-32,10,32,10,blue,3)+
    p('M-8-4Q-27-24-16-25Q-9-25-8-4Q4-32 19-23Q19-15-8-4M-8-4Q-5-14 29-9','none',coral,2.5));
  Object.assign(icons,{puddle,shoe});
  exhibit('pe.check-space-and-clothing-before-active-play','before-play','追逐游戏前，发现了什么？','点点鞋子、场地和感受卡，找出要告诉老师的事情。',[
    ['鞋带','shoe','松开了','鞋带松了，先停下来告诉老师'],['场地','puddle','有积水','原来转弯的地方有积水，请老师重新安排'],['感受','talk','我不舒服','身体明显不舒服，要停下并告诉老师']],'先检查，再听老师的安排。不能因为伙伴已经出发就忽略这些变化。');
  stages('pe.follow-a-game-agreement-and-help-a-partner','finish-lines','两组说的终点是同一条线吗？','查看两组先前认定的终点，再看老师和大家一起确认的标记。',['甲组','乙组','一起确认'],
    k=>court()+l(225,21,225,136,k===1?paper:gold,5)+l(292,21,292,136,k===1?gold:paper,5)+
      arrow([52,79],[k===1?282:215,79],ink)+tag(k===1?290:225,47,k===2?'共同终点':'终点',ink,94),
    ['甲组指的是靠前的线。','乙组指的是靠后的线，双方规则还没有对齐。','老师在这段示例里重新指定了共同终点。'],'先暂停并核对规则。伙伴没听清口令时可以一起问老师，再按安排重新开始。');
  add('pe.carry-return-and-check-classroom-movement-equipment','return-basket','盒子换了位置，软球该放哪儿？','拖动图上的软球，再切换篮子的位置。认准圆形标签。',[R('软球位置',1,3,2,'格'),C('篮子',['原位置','左右交换'])],(v,k)=>{
    const x=180+106*(v-2);
    return [panel(8,9,344,139)+r(2,i=>at(74+212*i,103,p('M-45-29H45L36 29H-36Z',i===k?mint:sky,ink,2)+
      (i===k?d(0,0,15,'none',jade,3):b(-13,-13,26,26,'none',4,blue,3))))+
      arrow([x,50],[x,72])+ball(x,34,16)+pin(0,x,34,106)+band('先看标签，再核对路线'),
      v===2?'球还在中间，查看两个篮子的标签。':v===1+2*k?'球对准了圆形标签。':'球对准了方形标签，和软球的标记不符。',
      '按标记归位，不能只记左边或右边。前面有人时先等候，需要时请成人帮助。'];
  });
  stages('pe.test-which-play-equipment-fits-the-task-with-safe-materials','equipment-choice','哪件器材和课堂任务相符？','看室内近距离传球用具，再查出现偏移的滚动记录。',['软球','其他硬球','滚动偏移'],
    k=>panel(9,9,342,136)+(k===2?l(35,76,326,76,ink,1.5,'5 4')+wire([[35,76],[119,76],[219,63],[318,35]],teal,3)+ball(318,35,13):
      ball(101,65,33,k===0?gold:'#9aaabb')+t(235,73,k===0?'老师允许':'其他用途',ink,18))+note(180,129,k===2?'沿同一条线观察':'室内近距离传球'),
    ['在题中老师提供的选项里，软球符合这次任务。','这只硬球另有用途，不能随意更换。','先向老师说明球的形状、表面和滚动情况。'],'按具体任务核对器材状态和允许范围。偏移原因还要看场地等条件。');
  add('pe.distinguish-start-response-from-travel-speed','start-gap','谁先迈步，谁先到达？','两位同学都按绿牌向正确方向启动。拖动观察时点，找出第一步和终点。',[R('观察时刻',0,9,2,'格')],v=>{
    const g=(a,z)=>Math.max(0,Math.min(1,(v-a+.2)/(z-a+.2)));
    return [panel(10,9,340,139)+b(23,23,20,110,jade,5)+l(303,21,303,136,coral,3)+r(2,i=>{
      const y=47+i*56;return l(64,y,303,y,'#b6d9cc',6)+player(64+239*(i?g(3,7):g(1,9)),y,i?'乙':'甲',i?blue:jade);
    })+rail(0,v,0,9),(v===0?'绿牌出现。':v<3?'甲已开始动作，乙还没开始。':v<7?'两人都已开始动作。':v<9?'乙先到终点。':'两人都到达了终点。'),
    '模拟记录中甲第 1 格启动，乙第 3 格启动。乙第 7 格先到，甲第 9 格到。启动反应和后程表现要分开。'];
  });
  dialog('pe.distinguish-a-reported-sports-injury-from-a-classroom-observation','witness','哪件事是亲眼看见的？','按报告来源整理球场和接力活动的两份记录。',[
    ['看到','球场上同学摔倒，膝部有血。','这句话说明地点和看到的情况'],['听到','我听见他说“我膝盖疼”。','本人表达的感受可以按原话报告'],['未见','接力时只听说手腕疼。','没有看到碰撞经过，不能补写原因']],'及时把看到和听到的情况告诉现场成人。受伤程度和诊断交给专业人员。');
  exhibit('pe.distinguish-sports-equipment-risks-from-symptoms','visible-hazards','只看今天的气温够吗？','将课前可看到的情况按穿着、地面和空间分开看。',[
    ['衣鞋','shoe','鞋带松开','跑跳前发现鞋带松开，要先报告和处理'],['地面','puddle','仍有积水','气温合适也不能说明地面已经干燥'],['空间','venue','活动范围','还要看场地是否平整、有无足够空间']],'穿得够暖只回答了一个问题。把可提前发现的情况告诉教师，等现场安排。');
  exhibit('pe.choose-vision-screening-and-qualified-follow-up','vision-followup','筛查、日常安排和专业复查怎样区分？','点开三张不同用途的视力资料卡。',[
    ['筛查','note','提示异常','筛查提示需要跟进，不能据此自行配镜'],['日常安排','leaf','户外活动','题中长期近看屏幕挤占了户外活动，需向老师说明'],['后续复查','lock','专业判断','个人结果由监护人与专业人员私下核实']],'把日常习惯、筛查线索和专业矫正分开，不向同伴公开个人结果。');
  dialog('pe.respond-to-pain-or-heat-with-a-safe-stop-and-report','discomfort','什么时候应该把情况告诉老师？','区分两条本人报告和一条记录员的说明。',[
    ['脚痛','变向后脚很痛，走路也困难。','这是本人报告的异常，暂停并告诉老师'],['头晕','活动中突然头晕，很不舒服。','报告出现不适的时间与地点，寻求帮助'],['记录员','这轮活动已经暂停。','未完成的部分保留暂停原因']],'不凭同伴猜测判断伤病或能否继续，按老师和专业人员安排处理。');
  stages('pe.observe-a-place-and-adapt-a-school-outdoor-task','meadow','草地上，哪些位置需要重新核对？','切换天气与现场围栏记录，比较两次自然观察所见。',['第一次','雨后','观察区'],
    k=>panel(9,9,342,136,grass)+r(4,j=>cone(54+50*(j%2),48+52*Math.floor(j/2)))+(k?puddle(91,73):'')+
      b(194,26,133,79,'#edf1cf',4,ink,k===2?3:1)+at(263,64,icons.leaf(0,0),.85)+note(180,132,['围栏内为观察区','绕标处积水','围栏范围保持不变'][k]),
    ['记录第一次观察的地点和日期。','原绕标位置有积水，先请老师重新安排。','留在许可范围内，不能把观察区当作绕标区。'],'不同时段观察到的动物位置可以分别记录。天气不同不足以单独证明位置变化的原因。');
  add('pe.basketball-level-2-officiating','line-contact','黄线上的球和踩线的脚，有什么不同？','课堂规则是持球队员踩到黄线即停赛。拖动右脚印，球始终举在黄线上方。',[R('右脚位置',0,5,2,'格'),C('哨声',['尚未吹哨','此前已吹停'])],(v,k)=>{
    const x=175+v*15;
    return [court()+l(260,18,260,137,gold,8)+ball(260,43,13)+tag(118,45,'球举在线上方',ink,139)+
      r(2,j=>at(j?x:126,100,b(-11,-24,22,35,blue,10,paper,1.4)+b(-9,14,18,11,blue,3,paper,1.2)))+pin(0,x,99,15)+rows(['尚未吹哨','此前已吹停'],k,1),
      (v===5?'右脚印已经碰到黄线。':'双脚仍然在线内。')+(k?'录像里哨声更早。':v===5?'符合本题的停赛条件。':'球在上方不构成本题的踩线。'),
      '按题卡看持球队员脚的位置。如果哨声在先，后面的踩线不能解释先前吹停的原因。'];
  });
  stages('pe.track-level-2-safe-teamwork','track-turns','换项目后，原等候点还能用吗？','查看跑、跳、投三个场地图。圆点是原来的人员位置。',['跑步','跳跃','投抛'],
    k=>panel(10,8,340,140,mint)+(k===0?b(36,35,285,54,sky,6)+l(215,35,215,89,blue,3)+note(265,66,'缓停区'):
      k===1?b(171,25,154,75,warm,5)+tag(217,59,'落地区',ink,78):p('M40 65L313 21V106Z',warm)+note(193,70,'活动区'))+
      player(283,k===0?109:75,k===1?'员':'候',coral)+note(145,132,['重查缓停空间','落地区仍有人','原等候点在范围内'][k]),
    ['跑道的起止和缓停空间都要核对。','同学还在整理落地区，先等教师确认。','原等候点落进新范围，应暂停并报告。'],'轮换要等当前任务结束和交接许可。投放与拾取时段分开，不照搬上个项目的站位。');
  const surface=(kind=0)=>panel(9,9,342,139,kind===1?pool:sky)+r(5,i=>l(37+i*62,26,13+i*62,108,'#ffffff97',2));
  timeline('pe.speed-skating-level-2-technique','ice-motion','红牌前后，位置记录有什么变化？','课堂示意图只看动作名称与位置变化。',['站立，位置保持不变','行走，位置逐步变化','滑行，位置继续改变','得到红牌信号，在指定区停止'],
    v=>surface()+b(249,28,74,78,ivory,6,jade,1.3)+l(45,68,300,68,blue,2,'5 6')+player([53,113,197,282][v],68,'员')+
      b(31,22,21,22,v===3?coral:jade,3)+tag(180,125,['站立','行走','滑行','停止'][v],ink,100),
    '不同信号的含义要在活动前核实。图示只用于辨认阶段，实际冰面、护具与任务由专业教师确认。');
  stages('pe.speed-skating-level-2-officiating','ice-interval','前一人离开转向区了吗？','按课堂约定检查进入时间，再看录像材料能证明哪些路段。',['提前进入','前人离开','分段录像'],
    k=>surface()+b(47,27,266,78,'none',39,paper,20)+p('M274 27A39 39 0 0 1 274 105','none',gold,20)+
      (k===2?note(145,72,'直道 · 弯道分列'):player(k?211:299,k?105:95,'前')+player(282,30,'后',coral))+
      note(180,134,['两人都在转向区','前人已离开转向区','只记录实际看到的路段'][k]),
    ['题设要求前一人先离开，此时后者已经进入，应暂停核对。','已满足间隔这一项条件，仍要遵守现场信号。','两段录像需标明场次、路段和先后。'],'课堂简化规则只适用于本次活动，不能直接当作正式比赛判罚。');
  timeline('pe.alpine-ski-level-2-technique','snow-turn','走滑、转向和停止分别在哪一帧？','只读教练提供的课堂图示，标志不代表真实雪道。',['位置沿原方向变化','记录中的方向发生改变','最终停在指定区域'],
    v=>surface()+b(246,77,72,39,mint,6,jade,1.5)+wire([[51,39],[160,39],[204,96],[282,96]],blue,4,'5 5')+
      player(...[[90,39],[178,62],[282,96]][v],'员')+tag(160,128,['走滑','转向','停止'][v],ink,87),
    '识别动作名称要看目标。新增加的转向信号先由教练说明和确认，不能据图自行练习。');
  stages('pe.breaststroke-level-2-officiating','swim-proof','只看到触壁，能判定发令前发生了什么吗？','查看课堂泳道的记录窗口，灰色代表画面未提供。',['发令前','最后触壁','完整记录要求'],
    k=>surface(1)+r(2,i=>r(16,j=>b(21+20*j,33+i*66,18,7,j%2?coral:paper,2)))+l(319,41,319,98,ink,3)+
      (k===1?b(22,41,236,57,'#355063c9',3)+t(130,75,'前段不可见',paper,14)+player(303,69,'员'):k===0?player(87,68,'员')+tag(224,68,'尚未发令',ink,115):arrow([49,70],[300,70]))+
      note(180,135,['发令前已有队员进入路线','仅留触壁画面','发令 · 路线 · 完成信号'][k]),
    ['按本题课堂约定，记录提前进入的事实，交教师复核。','可记录最后触壁，无法据此判定起段。','完整复核需要起止信号和泳道过程。'],'课堂规程与正式赛事分开记。缺少画面的部分应保留未知。');
  exhibit('pe.winter-water-level-2-safe-teamwork','supervision','场馆、人员和信号，哪些还未确认？','对比题中两种场地与现场检查卡。',[
    ['结冰池塘','map','无人管理','题中的自然冰面无人监管，不能作为课堂练习场'],['泳池','venue','人员未确认','水浅不能代替教师和救生人员在场'],['现场要求','note','许可和信号','场地、人员、护具与信号都应由负责人核实']],'不要自行开展水上冰雪活动。课堂可以先使用图卡辨认场地条件。');
  dialog('pe.traditional-level-2-safe-teamwork','dragon-signals','约定好的拍点到了，还要按时开始吗？','从队员、道具和共同信号三个角度复盘。',[
    ['队员','我担心会摔，想先等等。','先尊重同伴感受，不催促上场'],['道具','老师，龙尾的固定点松了。','报告道具异常，不能按原拍点继续'],['信号','示范暂停，等老师确认。','全组遵守共同停止信号']],'礼仪也体现在倾听同伴和尊重边界。器材与参与安排交老师核实。');
  stages('pe.emerging-level-2-safe-teamwork','gate-change','入口换了，跳绳区和通道重叠吗？','查看原入口、新入口与另一组的轮滑报告。',['原入口','入口改动','护具报告'],
    k=>panel(9,8,342,139,mint)+b(41,26,145,83,warm,6,ochre,1.4)+note(114,57,'跳绳区')+arrow([k?270:90,120],[k?270:90,69],ink)+
      (k===2?tag(264,32,'护具松脱',coral,115):'')+note(180,138,k===2?'暂停并报告':k?'入口移到另一侧':'引导线进入跳绳区'),
    ['原入口通道进入跳绳区，要重新确认边界。','教师要求改入口，新范围需让全组知晓。','轮滑同伴报告护具松脱，应暂停并请老师处理。'],'换入口需重新检查相邻活动空间。发现器材异常不能等到终点再说。');
  stages('pe.dragon-boat-level-2-establish-the-launch-or-land-practice-decision','dragon-boat','水上活动取消后怎样保留合作目标？','按题中场馆通知选择记录页。船形仅表示原计划。',['装备问题','场馆中止','岸上图卡'],
    k=>k===2?panel(9,8,342,139,mint)+r(4,i=>player(61+79*i,64,i+1,i%2?jade:blue))+note(180,127,'教师安排的岸上合作模拟'):
      surface(1)+p('M46 65H312Q295 98 239 98H117Q65 98 46 65Z',ochre,ink,1.5)+
      r(4,j=>d(97+55*j,47,13,j===1&&!k?coral:jade,paper,1.5))+tag(180,126,k?'风浪变化 · 已中止':'装备不合身',ink,178),
    ['救生装备不合身，出发条件未满足。','场馆已经要求中止，按现场安排停止。','课堂可以改用获准的岸上模拟，保留协作目标。'],'开放、天气、专业救护和人员状态要由学校与场馆共同确认。图示不构成下水许可。');
  stages('pe.sport-sword-routine-level-2-identify-a-safe-performance-context','exhibition-area','观众和演示者的区域发生了什么？','点选传统剑术观摩记录。图中只有区域和角色。',['观察位置','人员移动','道具卡'],
    k=>k===2?panel(9,8,342,139)+book(91,69)+icons.wait(256,68)+note(180,130,'仅许可图卡 · 自带物品未获准'):
      panel(9,8,342,139)+b(30,21,186,88,mint,6)+b(231,21,99,88,sky,6)+player(96,64,'演')+player(k?183:283,64,'观',coral)+note(123,134,'演示区')+note(280,134,'观察区'),
    ['在指定位置观摩，尊重展示分工。','有人进入演示区，先暂停并通知老师。','图卡介绍不等于可以使用自带物件。'],'遵守现场分区、停止信号和道具许可。保留图卡或教师核准的非接触展示。');
  dialog('pe.recognize-unwanted-contact-and-report-privately','trusted-report','哪些话表示有人越过了界限？','只读虚构事件标签，无需填写自己的经历。点选情境查看支持渠道。',[
    ['言语','有人反复拿同伴的身体开玩笑。','带有性意味的嘲弄需要制止和报告，不参与传播'],['要求','有人要求私下接触，还要保密。','不适和不愿意都值得尊重，优先离开风险处'],['求助','我需要一位可信成人陪我。','可以向可信成人或学校保护渠道求助']],'所谓教学或保密不能成为越界理由。不要求学生独自调查，支持求助者并保护隐私。');
  add('pe.medicine-ball-level-3-officiating','throw-origin','第一次落地 4 米，为什么不记 5 米？','拖动测量起点。白线是题卡规定的零点，黄线只是等候线。选择要核对的球印。',[R('起点偏移',0,1,0,'米'),C('球印',['首次落地','滚动停止'])],(v,k)=>{
    const start=42+v*55,end=262+k*55;
    return [panel(9,9,342,138,grass)+l(42,22,42,131,paper,5)+l(97,22,97,131,gold,5)+r(6,j=>note(42+55*j,137,j+'米'))+
      l(start,93,end,93,ink,2.5)+l(end,81,end,104,ink,2)+d(262,58,14,'none',ink,2)+ball(317,58,12)+wire([[277,58],[302,58]],ink,2,'4 4')+
      grip(start,93,0,55)+tag(196,33,'读数 '+(4+k-v)+' 米',ink,110)+rows(['首次落地','滚动停止'],k,1),
      '当前读数 '+(4+k-v)+' 米。'+(v?'起点用了等候线。':'起点符合规定。')+(k?'量到了滚动后的球印。':'终点为首次落地。'),
      '按题设从白线到首次落地点是 4 米。换了零点后就算也读作 4 米，含义仍不同。实际丈量应等待教师许可。'];
  });
  dialog('pe.traditional-level-3-safe-teamwork','pause-permission','配对展示和舞龙，哪些情况要暂停？','阅读两条现场报告，打开教师的许可记录。',[
    ['配对','我的护具不合适。','即使搭档已经准备，也要先报告和等待检查'],['舞龙','转接失去平衡，有人手腕疼。','按停止信号暂停，由教师核查异常'],['许可','现在没有获准增加其他环节。','原定任务不能临时扩展']],'发生不适或控制减弱，先暂停并求助。是否继续由教师及现场专业人员判断。');
  stages('pe.interpret-flexibility-measurement-without-forcing-range','flexibility-evidence','读数变大，主动范围一定变大了吗？','回看题中两段录像及一次站位变化。画面只标记影响读数的条件。',['额外外力','站位改变','膝位不同'],
    k=>panel(8,8,344,140)+r(2,i=>note(48,42+i*47,i?'复查':'原先')+meter(92,26+i*47,213,i?8:6,10,i?ochre:teal,19))+
      note(180,128,['同伴施加外力','站位改变且躯干倾斜','膝部位置不同'][k]),
    ['额外外力改变了任务条件。','倾斜可能影响这次读数。','两次膝部位置不同，应在记录上注明。'],'横条只表示示意读数。不能把外力、疼痛或姿势变化当成主动进步，复核交由教师安排。');
  exhibit('pe.evaluate-a-health-claim-and-check-current-sport-rules','ad-source','宣传的保证需要哪些依据？','分别核对产品宣传、赛事规则和场所公告的出处。',[
    ['产品链接','news','成分不明','“保证提升”没有给出可复核的完整资料'],['赛事','note','适用规则','不明成分要经教师和赛事认可渠道核对'],['场所','venue','现行公告','宣传图需查适用地点、发布机构和有效日期']],'宣传语言不能替代证据。来源和适用对象不清时保留待核状态。');
  dialog('pe.use-a-school-reporting-path-for-harassment','confidential','同伴求助后，哪些信息需要保护？','仅使用虚构摘要。查看队聊、求助和校内支持三个环节。',[
    ['队聊','反复出现带有性意味的贬损留言。','不能因被称作玩笑而忽视，不在群中转发'],['求助','我担心报告后受到排斥。','认真倾听，询问对方希望获得的陪同和支持'],['校内支持','相关信息仅交给负责人员。','通过可信成人和学校保护渠道处理']],'优先保护人员安全和隐私。报告无需先向同学证明经历，也不要求学生自行调查。');
  exhibit('pe.choose-safe-action-in-a-school-emergency-or-water-incident','event-notice','同一份安排可以套用所有事件吗？','打开三份不同地点的题设记录，查谁正在组织响应。',[
    ['场馆通道','map','校方分流','通道拥挤，学校已组织分流，遵守现场通知'],['户外活动','news','当地通知','收到重污染天气通知，按当地和校方安排调整'],['岸边','talk','专业救护','报告具体地点并呼救，交由专业人员处理']],'依据当下地点、事件、有效通知和现场负责人安排核对。未确认信息不作行动依据。');
  timeline('pe.organize-a-cooperative-course-with-a-stopping-rule','challenge-pause','挑战暂停后还缺哪一次确认？','翻看班级耐力挑战的分工记录。',['事前列明停止条件和替代岗位','同伴不舒服并请求暂停','现场报告已登记，恢复条件还未确认'],
    k=>panel(9,9,342,138)+tape(63,73,k,[['计划','明确职责'],['求停','暂停报告'],['复核','等待确认']],117)+tag(180,127,['事前准备','出现异常','不可自行恢复'][k],k?coral:jade,146),
    '团队责任包括响应求停和保护同伴。把地点、变化和报告人交给负责人，暂停本身应如实保留。');
  add('pe.redesign-a-movement-task-after-reviewing-worker-and-use-needs','return-rate','总用时减半，归还道具更快了吗？','原流程 20 件用 8 分钟，试行 10 件用 4 分钟。拖动模拟试行件数，保持每件耗时。',[R('试行件数',5,25,10,'件',5)],v=>[
    panel(9,9,342,139)+r(2,i=>note(47,47+i*48,i?'试行':'原来')+meter(79,30+48*i,161,i?v:20,25,i?jade:blue,19)+note(296,46+i*48,(i?v:20)+'件 '+(i?v*.4:8)+'分'))+
      note(180,133,'每件用时 · 0.4 分钟')+rail(0,v,5,25),
    '原来 8 ÷ 20，试行 '+fmt(v*.4)+' ÷ '+v+'，都是每件 0.4 分钟。','实际试行只有 10 件且无错放，原有 20 件错放 2 件。还要用可比条件核对通道、准确率与岗位感受。']);
  stages('pe.use-approved-terrain-options-and-shared-safety-checks-in-endurance','terrain','路程相同，地形条件相同吗？','看校园示意图的平地、缓坡与现场异常记录。高度只为区分地形。',['平地','缓坡','异常记录'],
    k=>panel(9,8,342,137,sky)+p(k?'M17 103H115L244 43H342V115H17Z':'M17 103H342V115H17Z',grass)+
      wire(k?[[22,103],[115,103],[244,43],[333,43]]:[[22,103],[333,103]],jade,3)+player(48,82,'组')+
      (k===2?puddle(281,42)+tag(146,39,'北侧观察点',coral,126):flag(297,k?37:70))+
      note(180,136,['记录平地条件','坡度变化要单列','同伴头晕 · 路面湿滑'][k]),
    ['记录获准路线和小组情况。','同样路程也要分别记录缓坡与平地，不能只按到达顺序比较。','按题中停止条件暂停并报告地点、人员感受和路面变化。'],'示意图不按比例。场地关闭、疲劳和异常分别说明，不能绕开限制自行恢复。');
  dialog('pe.emerging-level-4-safe-teamwork','race-roles','比赛记录里，哪件事由谁处理？','复核班际赛的同伴报告、计时设备和沟通记录。',[
    ['同伴','有人脚痛，但不想对大家说。','保护隐私，暂停并向老师单独报告'],['计时','电子表失灵，只有参赛组自报。','保留故障，按公开办法复核计时'],['队员','丢盘后着急，后来说明了换位。','能确认的是情绪和沟通，不能读出负荷或成绩']],'安全、计时和沟通分别登记。比分和继续比赛的愿望不能替代身体状况与现场核实。');
  stages('pe.snorkelling-level-4-distinguish-surface-breathing-from-unsupported-diving','surface-air','图中的器材能说明什么？','陆地图卡，只看器材功能与场馆许可。蓝色是水体，白色是空气。',['呼吸管','面镜','许可栏'],
    k=>panel(10,10,340,137)+b(12,72,336,73,pool,7)+l(14,72,346,72,blue,2)+note(65,43,'空气')+note(65,119,'水体')+
      (k===0?p('M193 34V103Q193 125 163 112','none',ink,15)+p('M193 34V103Q193 125 163 112','none',ivory,8)+
      arrow([236,35],[207,35],jade)+note(275,41,'与空气相通'):k===1?b(142,77,144,50,ink,15)+r(2,i=>b(149+68*i,84,62,35,sky,9))+note(216,46,'用于观察'):tag(215,48,'许可与专业监督待核',ink,192)+icons.wait(215,110)),
    ['题中呼吸管依赖开口与水面空气相通，不能在深处供气。','面镜帮助观察，不能代替供气、浮力防护或监督。','器材清单齐全不能证明获准下水。'],'仅限纸面辨认。本题许可及专业监督尚未落实，保持课堂看图，不自行下水。');
  add('pe.snorkelling-level-4-reconcile-a-buddy-count-and-a-stop-signal','buddy-register','两张表都有四行，为什么还要复核？','纸面清点演练。点击一名同伴，对照名册与原始集合表。',[C('同伴',['甲','乙','丙','丁'],1)],v=>{
    const ids=['甲','乙','丙','丁'],groups=[[0,1,2,3],[0,1,1,3]],n=groups[1].filter(j=>j===v).length;
    return [panel(9,9,342,137)+groups.map((g,i)=>note(52,52+57*i,i?'集合表':'名册')+g.map((a,j)=>tap(0,a,player(114+65*j,47+57*i,ids[a],a===v?coral:blue))).join('')).join('')+rows(ids,v),
      ids[v]+'在集合表出现 '+n+' 次。'+(n===0?'本人到场尚未确认。':n===2?'存在重复记录。':'此姓名与名册对应。'),
      '乙重复、丙待核。立即报告教师和场馆专业人员，说明最后所见位置。其他人按指令集合，不自行寻找。'];
  });
  stages('pe.darts-level-4-use-a-throw-and-retrieve-signal-in-a-soft-target-lane','shared-lane','共用取回通道，计时器能代替口令吗？','只核对软质图卡活动的人员与信号。查看一次交接的三个阶段。',['仅停用','获准取回','仍有人'],
    k=>panel(8,9,344,137)+b(225,21,94,110,mint,6)+r(2,i=>zone(272,48+57*i)+note(77,53+57*i,i?'乙组':'甲组'))+
      b(119,24,61,105,sky,6)+player(k===0?102:k===1?148:233,76,'员',k===2?coral:blue)+tag(151,24,k===2?'仍停用':k?'取回口令':'等候',ink,99),
    ['只有停用信号，尚缺负责人确认和取回口令。','两组共用通道，应统一信号与取回时段。','目标区仍有人，即使计时结束也保持停用。'],'人员与信号都要核对，恢复条件由组织教师确认。图中没有任何实际投放操作。');
  exhibit('pe.request-a-safe-follow-up-when-a-boundary-report-stalls','followup-contact','求助之后，今天和下一次怎样安排支持？','只查看虚构的支持记录，不录入私人信息。',[
    ['今天','map','安全安排','当事人担心再次接触相关人员，先向可信成人说明当前风险并寻求陪同'],['信息','lock','仅交负责人','无需向小组公开求助细节，材料只交给负责人员'],['后续','date','联系人','和学校确认下一次活动的支持安排及可以联系的负责人']],'先支持求助者到安全处，尊重意愿并联系学校保护渠道。不能把报告等同于后续风险已经解除。');
  exhibit('pe.select-school-prevention-by-transmission-route-and-context','hygiene-context','两张班级提示卡，适用场景相同吗？','翻开学校资料中的教室、进餐和事件记录，区分提示用途。',[
    ['教室','school','通风条件','班级资料将通风和呼吸道防护提示放在换气不良的教室栏'],['进餐','fruit','手与食物','食物准备和进餐栏核对手部、饮食与饮水卫生'],['事件','lock','原因待核','题中的时间表只能说明先后，不能独自确定病因']],'出现不适按学校要求及时告知，保护个人信息。原因判断及后续处置由专业人员负责。');
  return labs;
})();
