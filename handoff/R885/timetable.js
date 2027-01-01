// Original schedule examples. All names and times are fictional.
// The English line is also available without a speech engine.
const timetable885Labs=(()=>{
  const {labs,lab,range:R,choose:C,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,rect:b,dot:d,line:l,
    path:p,txt:t,place:at,repeat:r,tap,drag,grip,person,tree,card}=projectLabKit('english880 timetable885');
  const items={
 "0": [
  "english.she54-six-lower-distinct-programme-slot",
  "从英文活动周日程中同时核对时段和场地"
 ],
 "1": [
  "english.yilin-seven-upper-distinct-open-day",
  "在英语校园开放日表中按时间和地点找到活动"
 ],
 "2": [
  "english.shanghai6-programme-date-window",
  "从英文节目单区分日期范围和开场时刻"
 ],
 "4": [
  "english.lujiao-pep-wusi-nine-whole-distinct-entries",
  "从英语运动会日程提取报名项目与选拔时间"
 ],
 "6": [
  "english.beijing-three-lower-tell-a-special-visit-from-a-weekly-slot",
  "区分英文周表的固定栏目和 this week 才写明的访客"
 ],
 "7": [
  "english.bj-three-lower-find-two-clubs-sharing-a-start-time",
  "从英文课后班表找出不同活动共用的开始时刻"
 ],
 "8": [
  "english.bj-three-lower-turn-sunday-ticks-into-a-timed-plan",
  "把英语活动勾选表改写成有时刻的周日计划"
 ],
 "9": [
  "english.beijing-four-lower-read-room-floor-and-meeting-time-on-one-poster",
  "从英语社团海报分开读取楼层、房间号与活动时段"
 ],
 "10": [
  "english.combine-days-for-one-activity-in-a-weekly-share",
  "合并英语周计划中同一人做同一活动的两天"
 ],
 "11": [
  "english.pep-four-lower-original-after-class-card",
  "对照放学后的两个时刻选活动"
 ],
 "17": [
  "english.beijing-five-upper-put-the-late-mentioned-start-first",
  "把英语一日游计划末尾补说的出发时间放回时间表"
 ],
 "19": [
  "english.confirm-a-meeting-by-phone",
  "在电话中确认最后约定的时间和地点"
 ],
 "20": [
  "english.pep-five-upper-original-change-only-one",
  "天气变化时找出被改动的那一项行程"
 ],
 "22": [
  "english.pep-five-upper-original-tea-time-place",
  "按时间和地点复述茶的交流记录"
 ],
 "23": [
  "english.pep5b11-am-p2",
  "核对作息表里同一个动作的不同时间"
 ],
 "25": [
  "english.pep5b11-month-p23",
  "从跨月假期中分出单日活动"
 ],
 "26": [
  "english.pep5b11-plan-p66",
  "从营地日程中分开未来活动与行为要求"
 ],
 "27": [
  "english.pep5b11-story-p11",
  "顺着一周的忙碌安排找被遗忘的约定"
 ],
 "29": [
  "english.turn-weekend-notes-into-a-plan",
  "把周末便签写成按时段排列的计划"
 ],
 "30": [
  "english.work-and-play-plan-priorities-and-backup",
  "用英语计划卡保留必须完成的任务并安排替代活动"
 ],
 "31": [
  "english.jieli6a-check-a-shift-against-a-career-day-card",
  "读职业体验卡时同时核对地点、任务和时段"
 ],
 "32": [
  "english.jieli6b-past-p43",
  "从节后问句判断要报告的时段"
 ],
 "33": [
  "english.jieli6b-route-p38",
  "区分白天游览和晚上用餐的计划"
 ],
 "34": [
  "english.pep-six-upper-original-orbit-timetable",
  "从航天员日程定位某一时刻的工作"
 ],
 "36": [
  "english.fltrp-wusi-seven-upper-distinct-arts-guide",
  "从英文演出指南核对节目时段和票种"
 ],
 "37": [
  "english.free-time-weekly-routine",
  "在英语课余活动介绍中保留固定时段"
 ],
 "38": [
  "english.pep-seven-lower-distinct-broadcast-fields",
  "把英语天气表转换为有时间和地点的现场播报"
 ],
 "39": [
  "english.she54-seven-upper-distinct-outing-promise",
  "在户外活动对话中区分提议、承诺和未解决的时间冲突"
 ],
 "42": [
  "english.yilin-seven-upper-distinct-school-day",
  "从英语作息表定位紧邻某活动的前后安排"
 ],
 "43": [
  "english.fltrp-wusi-eight-upper-distinct-time-option",
  "从英语活动建议段中摘出时段和相应的活动"
 ],
 "44": [
  "english.sh8-learn-by-doing-keep-the-week-date-range-and-a-single-event-slot-findable-in-a-notice",
  "用短句分别标明英语周总日期和某一活动时段"
 ],
 "47": [
  "english.fltrp-wusi-nine-distinct-task-ranking",
  "读英文作业计划单时区分难度、耗时和执行次序"
 ],
 "48": [
  "english.lujiao-pep-wusi-nine-whole-distinct-arrangements",
  "从英文观展电话文字稿还原约定的时间和地点"
 ],
 "49": [
  "english.lujiao-pep-wusi-nine-whole-distinct-water",
  "比较英文节庆记录中相同的做法与不同的时段"
 ]
};
  const add=(i,text,ctrl,fn)=>{
    const [id,title]=items[i];
    lab(id,title,'timetable885-'+i,text,ctrl,'核对时间和表达',([a,k],show)=>{
      const [art,voice,why]=fn(a,k,show);
      return [art,voice+'\n'+text,why];
    });
    englishPlayback880(labs[id],ctrl[0]);
  };
  const dark='#133c51',sand='#ffdf9e',fog='#ebf1f4',plum='#6c4577',slate='#98b6c2',brown='#936842',pink='#f6c1ad';
  const bg=(c=fog)=>b(0,0,360,200,c,0);
  const fit=(x,y,s,w=92,c=ink,h=16)=>t(x,y,s,c,Math.min(h,w/[...String(s)].reduce((z,k)=>z+(/[^\x00-\x7f]/.test(k)?1.06:k===' '?.37:.66),0)));
  const tag=(x,y,s,w=96,c=paper,g=ink)=>b(x-w/2,y-14,w,28,c,7)+fit(x,y+5,s,w-8,g);
  const opts=(i,a,arr,y=179,x=7,w=346)=>arr.map((s,j)=>tap(i,j,tag(x+(j+.5)*w/arr.length,y,s,w/arr.length-4,j===a?gold:paper))).join('');
  const rail=(i,n,u,v,x=25,y=179,w=310)=>l(x,y,x+w,y,slate,5)+l(x,y,x+w*(n-u)/(v-u),y,teal,5)+grip(x+w*(n-u)/(v-u),y,i,w/(v-u));
  const time=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
  const axis=(x,y,z,a)=>[x+z*Math.sin(a*Math.PI/180),y-z*Math.cos(a*Math.PI/180)];
  const dial=(x,y,m,c=blue,z=40)=>at(x,y,d(0,0,z,paper,c,3)+r(12,i=>l(...axis(0,0,z-6,i*30),...axis(0,0,z-3,i*30),ink,1.6))+
    l(0,0,...axis(0,0,z*.58,m*.5),ink,4)+l(0,0,...axis(0,0,z*.77,(m%60)*6),c,2)+d(0,0,3,ink));
  const sun=(x,y,z=1)=>at(x,y,d(0,0,15,gold)+r(8,i=>l(...axis(0,0,21,i*45),...axis(0,0,26,i*45),orange,3)),z);
  const moon=(x,y)=>d(x,y,23,gold)+d(x+9,y-6,20,dark);
  const rain=(x,y)=>at(x,y,d(-15,0,12,slate)+d(0,-7,14,slate)+d(15,0,12,slate)+b(-19,-1,38,13,slate)+r(4,j=>l(-14+j*11,17,-20+j*11,28,blue,3)));
  const building=(x,y,name,selected=false)=>at(x,y,b(-45,-21,90,55,selected?mint:paper,2,ink,1.4)+p('M-52 -22L0 -45L52 -22Z',selected?orange:slate)+
    r(4,j=>b(-34+19*j,-13,12,16,blue,2))+fit(0,25,name,83));
  const cup=(x,y,c=paper)=>at(x,y,d(24,0,12,'none',c,5)+b(-24,-15,48,38,c,10)+b(-23,-15,46,8,brown)+l(-28,26,29,26,blue,3));
  const arrow=(x,y,u,v,c=ink)=>l(x,y,u,v,c,2)+at(u,v,p('M0 0L-10 -5L-10 5Z',c),1,Math.atan2(v-y,u-x)*180/Math.PI);
  add(0,'点活动周的钟面，再点场馆。听当前活动的介绍，试着把每场活动放回正确地点。',[C('活动',['Play','Games','Show']),C('场馆',['Hall','Field','Lab'])],(a,k)=>{
    const events=['Play','Games','Show'],places=['Hall','Field','Lab'],times=[540,615,810];
    return [bg()+r(3,j=>tap(0,j,at(61+j*119,48,dial(0,0,times[j],a===j?coral:blue,28)+tag(0,44,events[j]+' '+time(times[j]),113,a===j?gold:paper))))+
      r(3,j=>tap(1,j,at(61+j*119,152,j===1?b(-50,-30,100,60,mint,3,teal,1.5)+l(0,-30,0,30,paper,2)+fit(0,15,'Field'):building(0,0,places[j],j===k))))+
      person(37+k*119,190,plum,.68),events[a]+' at '+time(times[a])+'. Go to the '+places[a].toLowerCase()+'.',a===k?'时刻与地点相符。':'按所听到的地点移动小人，再核对时刻。'];
  });
  add(1,'来参加开放日。点学校一层或二层的房间，再切换参观时刻，观察同一间教室会举行什么活动。',[C('参观时刻',['9:00','10:30']),C('房间',['Room 1','Room 2','Room 3'])],(a,k)=>{
    const e=[['Art','Reading','Robotics'],['Drama','Maths','Science']][a];
    return [bg()+dial(60,73,a?630:540)+p('M122 47L225 8L337 47Z',orange)+b(132,47,194,106,paper,1)+
      r(3,j=>tap(1,j,at([179,276,229][j],j===2?72:125,b(j===2?-92:-45,-23,j===2?184:90,46,j===k?gold:sky)+
        fit(0,-4,'Room '+(j+1),83)+fit(0,16,e[j],84,blue))))+opts(0,a,['9:00','10:30']),
      e[k]+' is in Room '+(k+1)+' at '+(a?'10:30.':'9:00.'),'时间不变时可以按房间找活动。同一房间的安排也会随着时段变化。'];
  });
  add(2,'节目在五月十日到十二日演出。点日期看是否在演期内，再移动指针读每天的开场时刻。',[R('5 月',9,13,11,'日'),R('开场',14,18,16,'时')],(a,k)=>{
    const ok=a>=10&&a<=12;
    return [bg()+tag(180,22,'May 10–12',217,dark,paper)+r(5,j=>tap(0,j+9,tag(42+69*j,62,j+9,62,a===j+9?gold:j&&j<4?mint:paper)))+
      dial(69,127,k*60,ok?teal:slate,33)+tag(226,124,ok?'Show starts at '+(k-12)+' pm':'No show',207,ok?mint:pink)+rail(1,k,14,18),
      ok?'The show opens at '+(k-12)+' p.m. on May '+a+'.':'There is no show on May '+a+'.','横线连接的是日期范围。开场时刻用 at 引出，具体某一天用 on。'];
  });
  add(4,'点跑道上的报名项目，再翻到选拔栏。区别报名截止日与选拔时刻，读出项目。',[C('项目',['100 m','Relay','Long jump']),C('查看',['Entries','Trials'])],(a,k)=>{
    const names=['100 m','Relay','Long jump'];
    return [bg()+b(8,9,344,142,'#a8523e')+r(3,i=>tap(0,i,at(0,34+i*46,l(14,21,346,21,paper,1)+
      tag(86,0,names[i],128,a===i?gold:paper)+person(175+(k?26:0),19,blue,.82)+fit(275,6,k?['9:00','9:40','10:20'][i]:'May '+(4+i),115,paper))))+
      opts(1,k,['Entries','Trials']),k?names[a]+' trials start at '+time(540+40*a)+'.':'Enter the '+names[a]+' event by May '+(4+a)+'.','by 指最迟报名时间，trials 栏给选拔的开始时间。'];
  });
  add(6,'把周表翻到这一周。找出每周都上的课和只来一次的客人。点空白处，查看下周记录有没有写访客。',[C('周次',['Last week','This week','Next week'],1),C('查看',['固定课','来访者'])],(a,k)=>{
    return [bg()+r(3,i=>tap(0,i,at(61+119*i,78,b(-55,-65,110,133,i===a?ivory:paper,8,i===a?ochre:slate)+
      tag(0,-44,['Last week','This week','Next week'][i],105,a===i?gold:sky)+fit(0,-8,'Fri · Art',92,k?ink:jade)+
      (i===1?person(-20,46,orange)+fit(12,29,'Jo',41):fit(0,33,'—',90,slate)))))+
      opts(1,k,['Art class','Visitor']),k?(a===1?'Jo is visiting this week.':'No guest is listed here.'):'We have art every Friday.','课程每周重复。访客只出现在本周，其他周没有写，不能凭空补上。'];
  });
  add(7,'拖动下面的放学时钟，找同一时间开始的两项活动。修改舞蹈班时间后再核对一次。',[R('16 时之后',0,45,15,'分',15),C('舞蹈班',['4:15','4:30'])],(a,k)=>{
    const times=[0,15,15+15*k,30],names=['Art','Chess','Dance','Drama'],here=names.filter((n,j)=>times[j]===a);
    return [bg()+dial(65,80,a+960)+tag(65,143,time(240+a),105)+r(4,j=>at(0,25+j*36,fit(170,5,names[j],83)+l(225,0,331,0,slate)+
      tap(0,times[j],d(225+times[j]*2.3,0,12,times[j]===a?orange:blue))))+rail(0,a,0,45),
      here.length?here.join(' and ')+(here.length===1?' starts at ':' start at ')+time(240+a)+'.':'No class starts at '+time(240+a)+'.','同一列的点是同一个开始时刻。'+(k?'Dance 和 Drama':'Chess 和 Dance')+'同一时间开始。'];
  });
  add(8,'把有勾的周日活动放到钟面上。拖动下方黄色游标，检查英语句子里怎样补出具体时刻。',[R('周日上午',7,11,9,'点'),C('选择',['Ride','Swim','Read'])],(a,k)=>{
    return [bg()+card(14,11,163,139)+tag(95,33,'Sunday',146,mint)+r(3,i=>tap(1,i,at(35,64+i*33,b(-10,-10,20,20,k===i?gold:sky)+t(0,6,k===i?'✓':'')+fit(76,6,['Ride','Swim','Read'][i],103))))+
      dial(265,78,a*60,teal,57)+d(...axis(265,78,33,a*30),5,orange)+rail(0,a,7,11),
      "I'll "+['ride my bike','swim','read a book'][k]+' at '+a+' on Sunday morning.','勾选说明要做什么。用 at 补入时刻，用 on Sunday morning 说明哪天。'];
  });
  add(9,'门牌上的 305、三楼和 3:05 看起来很像。点选楼层，再看海报上的钟点在建筑里能不能找到。',[C('路线',['Floor 1','Floor 2','Floor 3']),C('海报',['Art','Dance'])],(a,k)=>{
    const room=k?205:305,floor=k?2:3,min=k?245:185;
    return [bg()+r(3,i=>tap(0,i,at(21,126-i*48,b(0,-19,153,40,a===i?gold:paper)+fit(46,5,'Floor '+(i+1),83)+
      tag(118,0,105+100*i,56,floor===i+1?mint:sky))))+dial(264,66,min)+tag(264,133,'Room '+room+' · '+time(min),160)+opts(1,k,['Art','Dance']),
      'Meet in Room '+room+' at '+time(min)+'.',floor===a+1?'到对楼层了。Room 后跟门牌号，at 引出时间。':'再按房间号找相应楼层，不要按钟面找。'];
  });
  add(10,'帮 Mia 合并两天相同的活动。点同伴，看看同一项活动落在哪两天。',[C('人物',['Mia','Dan']),C('活动',['Run','Read'])],(a,k)=>{
    const days=['Monday','Tuesday','Wednesday','Thursday','Friday'],pair=[[[0,3],[1,4]],[[2,3],[0,4]]][a][k];
    return [bg()+tag(181,25,(a?'Dan':'Mia')+' · '+(k?'Read':'Run'),239)+l(47+66*pair[0],63,47+66*pair[1],63,teal,3)+
      r(5,i=>at(47+i*66,63,d(0,0,9,pair.includes(i)?teal:slate)+tag(0,38,days[i].slice(0,3),59,pair.includes(i)?gold:paper)))+
      opts(0,a,['Mia','Dan'],149)+opts(1,k,['Run','Read'],182),
      (a?'Dan':'Mia')+(k?' reads on ':' runs on ')+days[pair[0]]+' and '+days[pair[1]]+'.','用 and 连接两个星期名。合并前，先核实是同一人做同一件事。'];
  });
  add(11,'放学后先去哪里？点一个钟面，再改第二项的开始时间，比较 two o’clock 和 half past two 的区别。',[C('查看',['第一项','第二项']),C('第二项开始',['2:30','3:00'])],(a,k)=>{
    const m=k?180:150;
    return [bg()+r(2,i=>tap(0,i,at(91+178*i,66,dial(0,0,i?m:120,a===i?orange:blue,51)+tag(0,75,i?'Table tennis':'Reading',153,a===i?gold:paper))))+opts(1,k,['2:30','3:00']),
      a?'I play table tennis at '+(k?"three o'clock.":'half past two.'):"I read at two o'clock.",'两项活动相隔 '+(m-120)+' 分钟。看分针是否指向 6，再看时针的位置。'];
  });
  add(17,'讲解员把出发时间放到最后才说。点听每一句，再拖动小车到行程中的对应位置。',[C('听到第几句',['1','2','3'],2),R('路线位置',0,2,1)],(a,k)=>{
    const x=50+130*k;
    return [bg()+tree(90,65,1.3)+tree(254,66,1.5)+l(35,98,329,98,slate,5)+r(3,j=>tap(1,j,at(50+130*j,98,d(0,0,7,j===k?jade:slate)+
      tag(0,37,['8:00','10:00','12:00'][j],88,a===(j+2)%3?gold:paper))))+
      drag(1,at(x,77,b(-34,-26,68,34,orange)+r(3,i=>b(-28+20*i,-21,15,12,sky,2))+d(-20,9,8,ink)+d(21,9,8,ink)),130)+opts(0,a,['1','2','3']),
      ['We visit the park at ten.','Lunch is at twelve.','Remember, we leave at eight.'][a],k===(a+1)%3?'小车与句子时刻对应。':'按时刻先后安排，最后听到的出发信息要放在第一格。'];
  });
  const talk=(x,y,s,c,w=241)=>at(x,y,b(-w/2,-16,w,32,c,9)+fit(0,6,s,w-11)+p('M-30 14L-37 25L-16 14Z',c));
  add(19,'电话里先提议，后来改了时刻。逐轮点对话，找出两人最后确认的时间和地点。',[R('话轮',1,3,2),C('回应',['改时间','改地点'])],(a,k)=>{
    const reply=k?'At the gate, please.':'Can we meet at five?',end=k?'Four at the gate.':'Five at the library.',s=['Four at the library?',reply,end];
    return [bg()+r(3,i=>tap(0,i+1,talk(i===1?218:144,27+i*46,i<a?s[i]:'…',a===i+1?gold:i===1?mint:paper)))+opts(1,k,['Change time','Change place']),
      s[a-1],a<3?'前两句还在商量，继续听最后的确认。':'最后一句确认了'+(k?'图书馆改为校门，时间仍是四点。':'四点改为五点，地点仍是图书馆。')];
  });
  add(20,'给周六的行程换天气。找出哪一项改到了室内，哪些活动仍按原计划进行。',[C('天气',['Sunny','Rainy']),C('时段',['9 am','2 pm','5 pm'],1)],(a,k)=>{
    const event=['read in the library',a?'play chess indoors':'ride in the park','have dinner at home'][k],x=60+119*k;
    return [bg()+r(3,i=>tap(1,i,at(60+i*119,93,card(-52,-77,105,126)+(i===1?(a?rain(0,-39):sun(0,-39)):
      i===0?building(0,-25,'Library'):cup(0,-25,gold))+fit(0,27,['Read',a?'Chess':'Ride','Dinner'][i],89))))+
      d(x,151,6,orange)+opts(0,a,['Sunny','Rainy']),"At "+['nine','two','five'][k]+", I'll "+event+'.','天气只改变下午两点的安排。换前后两个时段，核实阅读和晚餐是否保持原样。'];
  });
  add(22,'根据茶会笔记，点时间或地点标记，再把两条线索放回同一句话。',[C('茶会记录',['上午','下午']),C('查看',['时间','地点','整句'],2)],(a,k)=>{
    const loc=a?'garden':'hall',when=a?'four':'ten';
    return [bg(a?mint:sky)+(a?tree(57,105,1.8):building(63,65,'Hall'))+cup(179,76)+
      tap(1,0,dial(291,62,a?960:600,k===0?orange:blue))+tap(1,1,tag(72,135,loc,123,k===1?gold:paper))+
      tag(268,135,'at '+when,125,k===0?gold:paper)+opts(0,a,['Morning','Afternoon']),
      [ 'at '+when,'in the '+loc,'We had tea in the '+loc+' at '+when+'.'][k],'in the '+loc+' 指地点，at '+when+' 指时刻，都要从同一场茶会提取。'];
  });
  add(23,'同样是起床，周末和上学日有什么不同？拖动右侧的周末时间。再换成早餐，两个钟分别向后半小时。',[R('周末起床',6,9,8,'点'),C('动作',['起床','早餐'])],(a,k)=>{
    const left=390+30*k,right=60*a+30*k;
    return [bg()+r(2,i=>at(90+i*180,91,dial(0,0,i?right:left,i?teal:blue,46)+tag(0,-66,i?'Sunday':'Monday',148)+fit(0,68,time(i?right:left))))+
      rail(0,a,6,9,210,183,120),'I '+(k?'eat breakfast':'get up')+' at '+time(left)+' on Monday and at '+time(right)+' on Sunday.',
      '固定动作再比两天。周末比上学日'+(right>=left?'晚 ':'早 ')+Math.abs(right-left)+' 分钟。'];
  });
  add(25,'假期从四月二十九日到五月三日。跨过月界移动日期，找到只有一天的演出，再换一天演出。',[R('日期位置',0,6,3),C('演出',['April 30','May 2'])],(a,k)=>{
    const day=['April 28','April 29','April 30','May 1','May 2','May 3','May 4'][a],hit=a===(k?4:2);
    return [bg()+tag(81,29,'April',140,mint)+tag(251,29,'May',179,sky)+b(59,61,244,49,mint,1)+
      r(7,i=>tap(0,i,tag(34+i*49,86,[28,29,30,1,2,3,4][i],43,a===i?gold:paper)))+l(156,14,156,115,coral,2,'4 3')+
      t(34+49*(k?4:2),144,'★',ochre,26)+rail(0,a,0,6,34,180,294),day+(hit?' is the day of the show.':a>=1&&a<=5?' is a holiday.':' is outside the break.'),'浅绿色覆盖五天，星号只标一天。节目日期变了，假期起止并没有改动。'];
  });
  add(26,'点营地地图上的场馆。把将要做的事和进入场馆时应遵守的规则分开说。',[C('场馆',['Library','Museum','Garden']),C('读法',['Plan','Rule'])],(a,k)=>{
    const acts=['read stories','see old maps','watch birds'],rules=['Please be quiet.','Do not touch the maps.','Stay on the path.'];
    return [bg(mint)+b(10,112,340,39,ivory)+r(3,j=>tap(0,j,j===2?tree(295,100,1.85):building(65+114*j,68,j?'Museum':'Library',a===j)))+
      person(48+114*a,140,k?coral:blue)+tag(86+91*a,136,k?'Rule':'Plan',66,k?pink:sky)+opts(1,k,['Plan','Rule']),
      k?rules[a]:"We'll "+acts[a]+'.',k?'提示动作边界，常用祈使句。':'will 后面的动作表示安排，要和规则区分。'];
  });
  add(27,'把日历翻到每一天，对比忙碌清单和原来的约定。移动约定的日期，找出漏记的那一项。',[R('翻到周几',1,5,3),C('和 Kim 见面',['Tuesday','Thursday'])],(a,k)=>{
    const list=['Run','Read','Study','Swim','Cook'],key=k?4:2,day=['Monday','Tuesday','Wednesday','Thursday','Friday'];
    return [bg()+r(5,i=>tap(0,i+1,at(42+i*69,73,b(-31,-59,62,119,i+1===a?ivory:paper)+tag(0,-38,day[i].slice(0,3),58,a===i+1?gold:sky)+
      fit(0,2,list[i],58)+(i+1===key?tag(0,38,'Kim?',56,pink):fit(0,41,'—',53,slate)))))+rail(0,a,1,5,42,173,276),
      (a===key?'I forgot to meet Kim on ':"I'm going to "+list[a-1].toLowerCase()+' on ')+day[a-1]+'.','原计划在 '+day[key-1]+' 见 Kim，忙碌清单里却只有 '+list[key-1].toLowerCase()+'。'];
  });
  add(29,'把周末便签放回上午、下午或晚上。先选择动作，再点时间格，检查两个线索能否组成计划。',[C('便签',['Cook','Draw','Walk']),C('时段',['Morning','Afternoon','Evening'])],(a,k)=>{
    return [bg(k===2?dark:sky)+r(3,j=>tap(1,j,at(62+j*118,48,(j===2?b(-39,-36,78,66,dark)+moon(-4,-2):sun(0,j?9:-7,j?.73:1))+
      fit(0,54,['Morning','Afternoon','Evening'][j],111,k===2?paper:ink))))+
      tap(0,(a+1)%3,tag(62+k*118,133,['Cook','Draw','Walk'][a],100,gold))+opts(0,a,['Cook','Draw','Walk']),
      "I'll "+['cook','draw','go for a walk'][a]+' on Saturday '+['morning','afternoon','evening'][k]+'.','周六的某个时段可以说 on Saturday 加时段词。时间格只说明时段，不擅自加具体钟点。'];
  });
  add(30,'把必须交的报告留在计划里。点天气改变课外安排，再把固定任务挪到另一个空档。',[C('天气',['Fair','Rain']),C('固定任务',['9:00','14:00'])],(a,k)=>{
    const play=a?'play chess':'fly my kite';
    return [bg()+r(2,i=>at(91+178*i,81,card(-79,-64,158,129)+tap(1,i,tag(0,-41,i?'14:00':'9:00',132,i===k?gold:sky))+
      (i===k?r(3,j=>l(-34,j*10-16,34,j*10-16,teal,3)):a?rain(0,-4):sun(0,2))+fit(0,49,i===k?'Report':play,134)))+opts(0,a,['Fair','Rain']),
      k?"I can "+play+" at nine. I must finish my report at two.":"I must finish my report at nine. Then I can "+play+'.','必须完成的是报告。天气影响的是另一项活动，先后要按钟点读。'];
  });
  add(31,'按职业体验证找场所。切换班次，看看场馆、时间和工作是否仍与当前证件对应。',[C('证件',['A','B','C']),C('班次',['Morning','Afternoon'])],(a,k)=>{
    const place=['Farm','Library','Museum'],work=['Feed animals','Sort books','Guide visitors'],m=480+30*a+300*k;
    return [bg()+at(16,9,card(0,0,206,140)+b(66,7,76,7,slate)+person(39,93,teal,1.35)+tag(135,47,place[a],118,mint)+fit(135,83,work[a],125)+
      fit(106,125,time(m)+' – '+time(m+60),176))+dial(291,78,m,blue,46)+opts(0,a,['Pass A','Pass B','Pass C']),
      work[a]+' at the '+place[a].toLowerCase()+' from '+time(m)+' to '+time(m+60)+'.','from 和 to 中间是这一班的起止时间。核对时间后，还要读出场馆和任务。'];
  });
  add(32,'节后采访的人问的是去年、平时还是明年？点时间带，再选回答，检查动作时态。',[C('时间',['Last year','Usually','Next year']),C('回答',['visited','visit','will visit'])],(a,k)=>{
    const pos=j=>58+122*j;
    return [bg()+arrow(25,91,339,91)+r(3,j=>tap(0,j,at(pos(j),91,tag(0,-51,['Last year','Usually','Next year'][j],108,j===a?gold:paper)+
      l(0,-32,0,-10,slate)+d(0,0,8,j===a?orange:blue))))+tag(pos(k),132,['visited','visit','will visit'][k],108,mint)+opts(1,k,['visited','visit','will visit']),
      ['Who did you visit last year?','Who do you usually visit at this time of year?','Who will you visit next year?'][a],
      a===k?'时态和问题相符。':'先找时间范围。去年用 visited，平时的习惯用 visit，明年用 will visit。'];
  });
  add(33,'把太阳移向地平线，再看夜晚的行程。比较白天参观的地点和晚上用餐的地点。',[R('当地时刻',9,21,14,'点'),C('路线',['A','B'])],(a,k)=>{
    const night=a>=18,name=(night?['Café','Hotel']:['Museum','Garden'])[k];
    return [bg(night?dark:sky)+(night?moon(265-(a-18)*53,46):sun(44+(a-9)*33,58-26*Math.sin((a-9)*Math.PI/9)))+
      b(0,112,360,46,mint,0)+(k&&!night?tree(84,146,1.8):building(80,107,name,true))+person(171,146,blue)+
      (night?cup(290,119,paper):tree(300,138,1.4))+tag(203,88,a+':00',91)+rail(0,a,9,21),
      night?'We have dinner at the '+name.toLowerCase()+' in the evening.':'We visit the '+name.toLowerCase()+' during the day.',
      '本行程 18 点开始晚间安排。during the day 和 in the evening 对应不同活动。'];
  });
  add(34,'沿空间站日程移动时针。每条色带的开头算入这一项，末端交给下一项。',[R('舱内时间',8,16,11,'点'),C('值班表',['A','B'])],(a,k)=>{
    const x=33+35*(a-8),q=a<10+k?0:a<14?1:2;
    return [bg(dark)+r(25,i=>d(10+i*71%340,11+i*37%88,1.2,paper))+at(100+10*(a-8),59,
      b(-89,-15,178,30,blue,1)+r(9,j=>l(-81+20*j,-15,-81+20*j,15,sky,1))+b(-13,-35,26,70,paper)+d(0,-10,8,ink)+d(0,12,8,[teal,orange,plum][q]),.93,-12)+
      tag(291,46,a+':00',95)+r(3,i=>{const n=[8,10+k,14,17],w=35*(n[i+1]-n[i]);return tap(0,n[i],tag(33+35*(n[i]-8)+w/2,128,['Check','Research','Exercise'][i],w-2,i===q?gold:sky))})+
      rail(0,a,8,16,33,176,280),'At '+time(a*60)+', the crew '+['checks the equipment.','does research.','exercises.'][q],
      '先确认值班表。研究时段从 '+(10+k)+' 点延续到 14 点前，14 点开始锻炼。'];
  });
  add(36,'点击票根切换学生票和普通票，移动到不同场次。对照开场时刻、票种和金额。金额只用于本例。',[C('场次',['Matinee','Evening']),C('票种',['Student','Standard'])],(a,k)=>{
    const m=a?1170:870,c=12+6*a+8*k;
    return [bg()+at(180,78,b(-161,-57,322,114,a?dark:ivory,11,slate,2)+l(32,-53,32,53,slate,2,'3 3')+
      dial(-98,0,m,blue,39)+tap(0,1-a,tag(-14,0,time(m),77,sky))+tap(1,1-k,tag(96,-22,k?'Standard':'Student',107,k?paper:gold))+
      fit(96,28,'£'+c,86,a?paper:ink,23))+opts(0,a,['Matinee','Evening']),
      'A '+(k?'standard':'student')+' ticket for the '+(a?'evening show':'matinee')+' costs '+c+' pounds.',
      '同一场次，学生票低 8 英镑。换演出时间也会影响票价，比较票种时先固定场次。'];
  });
  add(37,'移动社团开始的时间，再把日期换为另一天。根据记录读出每周固定的时段。',[R('放学后开始',15,18,16,'点'),C('星期',['Tuesday','Friday'])],(a,k)=>{
    return [bg()+tag(182,23,'Book club · Every week',304)+r(2,j=>at(14,72+56*j,tap(1,j,tag(53,0,j?'Friday':'Tuesday',101,j===k?gold:paper))+
      r(4,i=>tap(0,15+i,at(135+55*i,0,tag(0,0,15+i,48,sky)+
        (j===k&&i+15===a?b(-20,17,42,7,teal):''))))))+rail(0,a,15,18),
      'We read from '+(a-12)+' to '+(a-11)+' every '+(k?'Friday.':'Tuesday.'),'every 表示重复发生，from 和 to 标出一小时的两端。'];
  });
  add(38,'按时间和地点播报天气。拖动时间指针，再点地图西边或东边的观测点。这里只用虚构记录。',[R('播报时间',8,12,9,'点'),C('地点',['West Park','East Lake'])],(a,k)=>{
    const wet=k?a<11:a>=10;
    return [bg(mint)+p('M240 0Q170 60 244 80Q350 113 230 200H360V0Z',sky)+tree(55,76,1.5)+tree(135,89)+
      r(2,i=>tap(1,i,at(93+i*180,114,d(0,-18,9,k===i?coral:blue,paper,2)+tag(0,10,i?'East Lake':'West Park',146,k===i?gold:paper))))+
      at(93+180*k,50,wet?rain(0,0):sun(0,0))+tag(180,23,time(a*60),82)+rail(0,a,8,12),
      "It's "+(wet?'raining':'sunny')+' at '+(k?'East Lake':'West Park')+' at '+time(a*60)+'.','播报要把地点和时刻与对应天气放在一起。不同观测点的天气可能不同。'];
  });
  add(39,'把提议移到两人的空闲时段。再听同伴是否确认，看看时间合适和已经约好有什么区别。',[R('周六提议',9,14,11,'点'),C('同伴回应',['待确认','确认时间'])],(a,k)=>{
    const good=a>=11&&a<13,x=46+52*(a-9);
    return [bg()+r(6,j=>fit(46+52*j,24,(9+j)+':00',53))+b(20,35,208,31,teal)+b(124,83,208,31,blue)+
      fit(105,55,'Jo is free',124,paper)+fit(267,103,'Max is free',123,paper)+l(x,32,x,122,gold,4)+grip(x,74,0,52)+
      tag(180,143,k?good?'Agreed':'Still busy':'Suggestion',214,k&&good?mint:sand)+opts(1,k,['Ask','Reply']),
      !k?'Shall we meet at '+time(a*60)+'?':good?"Yes, I'll be there.":"Sorry, that doesn't work for us.",
      '两人都有空的整点是 11 点和 12 点。即使有空，也要等到同伴明确接受。'];
  });
  add(42,'把中间的课间固定住，点它前面或后面紧挨着的一项。改变间隔长度，观察下一节的起时。',[C('相邻方向',['Before','After']),R('课间时长',5,20,10,'分',5)],(a,k)=>{
    return [bg()+tag(180,25,'School day',238,dark,paper)+at(48,62,r(3,i=>i===1?b(110,0,k*2.4,44,slate,3):tap(0,i/2,b(i?110+k*2.4:0,0,110,44,i===a*2?gold:paper,3)+
      fit(i?165+2.4*k:55,28,i?'English':'Art',91)))+
      fit(55,76,'9:00',99)+fit(165+2.4*k,76,time(580+k),101))+rail(1,k,5,20),
      a?'English starts at '+time(580+k)+', right after the break.':'We have art just before the break.','第一节 9:40 结束。加上课间 '+k+' 分钟，再读下一节课的开始时间。'];
  });
  add(43,'根据可用时段挑活动。拖动空闲长度，再决定在课间还是放学后进行，听听推荐内容如何变化。',[R('空闲',5,30,15,'分',5),C('时段',['Short break','After school'])],(a,k)=>{
    const name=k?'play basketball':'take a short walk',need=k?20:10;
    return [bg()+r(6,i=>tap(0,5*(i+1),b(22+i*53,31,50,37,i*5<a?teal:paper)+t(47+i*53,55,5*(i+1),i*5<a?paper:ink)))+
      l(21+need*10.6,19,21+need*10.6,83,orange,3)+person(69,145,blue,1.25)+(k?d(98,123,13,orange)+l(116,88,164,88,coral,4):tree(121,145,1.3))+
      tag(256,117,need+' min needed',159)+opts(1,k,['Break','After school']),
      a>=need?'You could '+name+(k?' after school.':' during the break.'):'Try reading a page instead.',
      '橙线标出建议活动要用的时间。先找时段，再核实有没有足够的时间。'];
  });
  add(44,'英语周持续五天，讲故事只占一小时。点选日历移动活动，再切换观察范围。',[R('6 月',7,11,9,'日'),C('范围',['The week','One event'])],(a,k)=>{
    return [bg()+b(21,14,318,61,k?paper:mint)+fit(180,38,'English Week · June 7–11',280)+
      r(5,j=>tap(0,j+7,at(48+j*66,76,tag(0,0,7+j,53,7+j===a?gold:paper)+(j+7===a?l(0,15,0,40,teal,3):''))))+
      tag(180,131,'Story time · June '+a+' · 2–3 pm',301,k?mint:paper)+opts(1,k,['The week','One event']),
      k?'Story time is from two to three on June '+a+'.':'English Week runs from June 7 to June 11.','活动日应落在英语周以内，不能把一小时的活动时长套到整周。'];
  });
  add(47,'点作业卡核对难度和时长。切换执行顺序，看第一项是否必然是最难或最长的一项。',[C('任务',['Read','Review','Write']),C('顺序',['A','B'])],(a,k)=>{
    const jobs=['Read','Review','Write'],m=[30,10,20],difficulty=[1,3,2],order=k?[2,0,1]:[1,2,0];
    return [bg()+r(3,i=>{const j=order[i];return tap(0,j,at(10,29+i*52,tag(16,0,i+1,30,slate)+tag(85,0,jobs[j],93,j===a?gold:paper)+
      b(143,-11,3.4*m[j],22,teal)+fit(169,4,m[j],42,paper,13)+fit(293,6,'★'.repeat(difficulty[j]),86,ochre)))})+opts(1,k,['Plan A','Plan B']),
      jobs[a]+' for '+m[a]+' minutes. It is task number '+(order.indexOf(a)+1)+'.','星数表示难度，绿条表示分钟数，左侧序号表示执行顺序。复习时间最短，示例里却最难。'];
  });
  add(48,'按通话的先后边听边在场馆图上定位。最后一轮只改了入口，别把钟点一起改掉。',[R('通话轮次',1,3,2),C('改约',['North','South'])],(a,k)=>{
    const u=k?'south':'north',x=a===3?180:72,y=a===3?(k?140:38):88;
    return [bg(mint)+b(80,38,200,102,paper,5,ink,2)+tag(181,90,'Exhibition',154,sky)+
      r(3,i=>at([180,72,180][i],[38,88,140][i],tag(0,0,['North','West','South'][i],81,i===1?sky:i===2*k?gold:paper)))+
      person(x+39,y+2,coral,.87)+dial(314,55,a===1?510:540,blue,28)+rail(0,a,1,3),
      ['Meet at the west gate at eight thirty?','Can we make it nine?','Nine it is. See you at the '+u+' gate.'][a-1],
      '第二轮改为九点，末句接受时间并更换到'+(k?'南门。':'北门。')];
  });
  add(49,'两处都有纸灯展。拖动参观时刻，再看另一座城镇，分开比较活动内容和开放时间。',[R('参观时间',16,21,18,'点'),C('城镇',['Hill Town','Lake Town'])],(a,k)=>{
    const from=16+k*2,open=a>=from&&a<from+3;
    return [bg(dark)+r(5,j=>at(36+72*j,65,l(0,-65,0,-36,gold,1.5)+b(-18,-33,36,57,open?orange:slate,17)+b(-12,-27,24,45,open?gold:slate,11)+l(0,25,0,44,open?gold:slate,2)))+
      tag(180,137,(k?'Lake':'Hill')+' Town · '+time(60*from)+'–'+time(60*(from+3)),276)+rail(0,a,16,21),
      'Both towns have a lantern show. '+(k?'Lake':'Hill')+' Town opens its show at '+time(from*60)+'.',
      '都展出纸灯，开放时间不同。此刻该场'+(open?'正在开放。':'未开放。')];
  });
  return labs;
})();
