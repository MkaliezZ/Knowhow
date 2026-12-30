
// Original language activities. Clock readings and dated events belong to the illustrated schedules.
const timetableLabs=(()=>{
  const week=[
    ['english.she54-six-lower-distinct-programme-slot','从英文活动周日程中同时核对时段和场地'], // 0
    ['english.yilin-seven-upper-distinct-open-day','在英语校园开放日表中按时间和地点找到活动'], // 1
    ['english.shanghai6-programme-date-window','从英文节目单区分日期范围和开场时刻'], // 2
    ['english.keep-place-and-time-on-one-event-notice','从同一张英文活动通知提取时间和地点'], // 3
    ['english.lujiao-pep-wusi-nine-whole-distinct-entries','从英语运动会日程提取报名项目与选拔时间'], // 4
    ['english.beijing-three-lower-read-a-shared-week-heading','读英文周表里横跨几天的一条活动标签'], // 5
    ['english.beijing-three-lower-tell-a-special-visit-from-a-weekly-slot','区分英文周表的固定栏目和 this week 才写明的访客'], // 6
    ['english.bj-three-lower-find-two-clubs-sharing-a-start-time','从英文课后班表找出不同活动共用的开始时刻'], // 7
    ['english.bj-three-lower-turn-sunday-ticks-into-a-timed-plan','把英语活动勾选表改写成有时刻的周日计划'], // 8
    ['english.beijing-four-lower-read-room-floor-and-meeting-time-on-one-poster','从英语社团海报分开读取楼层、房间号与活动时段'], // 9
    ['english.combine-days-for-one-activity-in-a-weekly-share','合并英语周计划中同一人做同一活动的两天'], // 10
    ['english.pep-four-lower-original-after-class-card','对照放学后的两个时刻选活动'], // 11
    ['english.pep-four-lower-original-missed-start','比较到达时间和开始时间判断是否迟到'], // 12
    ['english.pep-four-lower-original-weekend-plan-entry','写清周末计划的日期、钟点和活动'], // 13
    ['english.read-class-timetable-day-period-and-room','从英语课表对准星期、时段、科目和场所'], // 14
    ['english.read-weekday-school-attendance','从英文星期表判断哪天上学'], // 15
    ['english.weekend-suggest-common-time-window','从双方的英语周末安排找都能参加的一段时间'], // 16
    ['english.beijing-five-upper-put-the-late-mentioned-start-first','把英语一日游计划末尾补说的出发时间放回时间表'], // 17
    ['english.check-arrival-against-class-start','对照钟面和上课时间判断是否迟到'], // 18
    ['english.confirm-a-meeting-by-phone','在电话中确认最后约定的时间和地点'], // 19
    ['english.pep-five-upper-original-change-only-one','天气变化时找出被改动的那一项行程'], // 20
    ['english.pep-five-upper-original-chart-revise','保留固定任务并给休闲留出时间'], // 21
    ['english.pep-five-upper-original-tea-time-place','按时间和地点复述茶的交流记录'], // 22
    ['english.pep5b11-am-p2','核对作息表里同一个动作的不同时间'], // 23
    ['english.pep5b11-clock-p59','把动作描述放到指定的时间格'], // 24
    ['english.pep5b11-month-p23','从跨月假期中分出单日活动'], // 25
    ['english.pep5b11-plan-p66','从营地日程中分开未来活动与行为要求'], // 26
    ['english.pep5b11-story-p11','顺着一周的忙碌安排找被遗忘的约定'], // 27
    ['english.pep5b11-weekend-p32','合并两人的空闲时段安排周末活动'], // 28
    ['english.turn-weekend-notes-into-a-plan','把周末便签写成按时段排列的计划'], // 29
    ['english.work-and-play-plan-priorities-and-backup','用英语计划卡保留必须完成的任务并安排替代活动'], // 30
    ['english.jieli6a-check-a-shift-against-a-career-day-card','读职业体验卡时同时核对地点、任务和时段'], // 31
    ['english.jieli6b-past-p43','从节后问句判断要报告的时段'], // 32
    ['english.jieli6b-route-p38','区分白天游览和晚上用餐的计划'], // 33
    ['english.pep-six-upper-original-orbit-timetable','从航天员日程定位某一时刻的工作'], // 34
    ['english.fltrp-seven-upper-distinct-poster-when','在英文节日海报中补全时间、地点和活动理由'], // 35
    ['english.fltrp-wusi-seven-upper-distinct-arts-guide','从英文演出指南核对节目时段和票种'], // 36
    ['english.free-time-weekly-routine','在英语课余活动介绍中保留固定时段'], // 37
    ['english.pep-seven-lower-distinct-broadcast-fields','把英语天气表转换为有时间和地点的现场播报'], // 38
    ['english.she54-seven-upper-distinct-outing-promise','在户外活动对话中区分提议、承诺和未解决的时间冲突'], // 39
    ['english.yilin-seven-lower-distinct-itinerary-slot','从英文一日游时间表识别紧邻安排和可用空档'], // 40
    ['english.yilin-seven-upper-distinct-break-routine','在英语校园问答中区分课间活动和放学活动'], // 41
    ['english.yilin-seven-upper-distinct-school-day','从英语作息表定位紧邻某活动的前后安排'], // 42
    ['english.fltrp-wusi-eight-upper-distinct-time-option','从英语活动建议段中摘出时段和相应的活动'], // 43
    ['english.sh8-learn-by-doing-keep-the-week-date-range-and-a-single-event-slot-findable-in-a-notice','用短句分别标明英语周总日期和某一活动时段'], // 44
    ['english.bnu-nine-upper-write-a-programme-with-changeover-time','在英文节目册中用换场时间核对节目次序和下一项起时'], // 45
    ['english.budget-english-study-time-around-an-actual-deadline','给英语练习分配可用时段，预留检查和休息'], // 46
    ['english.fltrp-wusi-nine-distinct-task-ranking','读英文作业计划单时区分难度、耗时和执行次序'], // 47
    ['english.lujiao-pep-wusi-nine-whole-distinct-arrangements','从英文观展电话文字稿还原约定的时间和地点'], // 48
    ['english.lujiao-pep-wusi-nine-whole-distinct-water','比较英文节庆记录中相同的做法与不同的时段'], // 49
  ];
  const dates=[
    ['english.anchor-relative-trip-days-to-diary-date','用英语日记日期核对明天、后天和行程状态'], // 0
    ['english.read-an-english-calendar-with-solar-terms-and-festival-dates','从英语日历分开节气、节日和当年的公历日期'], // 1
    ['english.clock-time-with-schedule-use','从英语活动卡读出整点半点并安排先后'], // 2
    ['english.starting-line-g2l-check-short-and-long-clock-hands-before-the-english-reply','同时看长针和短针，再用一句英语报时'], // 3
    ['english.starting-line-g2l-match-a-replacement-clock-face-to-the-same-time','给换了外壳的钟贴上同一时刻的钟面'], // 4
    ['english.starting-line-g2l-read-the-hour-and-minute-words-in-their-own-places','分清钟点里的第一个数和分钟里的第二个数'], // 5
    ['english.starting-line-g2l-replace-the-old-reply-after-the-paper-clock-is-reset','纸钟拨到新时刻后，用现在的读数重答'], // 6
    ['english.starting-line-g2l-report-the-times-really-listed-on-a-printed-chant-card','按纸面歌谣记录已经出现的时间，留住跳过的格子'], // 7
    ['english.beijing-three-lower-separate-now-from-a-time-to-act','区分英语报时和听到时刻后该做的事'], // 8
    ['english.bj-three-lower-put-half-past-between-two-whole-hours','把 half past 的英文半点放在相邻两个整点之间'], // 9
    ['english.match-an-english-celebration-title-to-a-stated-country-and-date','按题设国家和日期读英语节庆标题'], // 10
    ['english.beijing-four-lower-read-a-holiday-on-the-first-monday-of-a-month','读懂英语节日卡中某月第一个星期一的日期'], // 11
    ['english.jieli4-time-preserve-the-minute-place-when-reading-a-digital-clock-in-english','读数字钟时把小时与分钟分开，保留分钟位'], // 12
    ['english.jieli4-vocab-recognize-breakfast-as-a-meal-label-rather-than-a-time','把早餐名称和钟点分开识别'], // 13
    ['english.jieli4b-match-time-now-and-routine-questions-to-different-clock-readings','在英语连续问答中分清现在的钟点和日常作息的时间'], // 14
    ['english.pep-four-lower-original-morning-cue','区分起床、出门和上课的提醒'], // 15
    ['english.beijing-five-lower-keep-an-exact-date-apart-from-a-month-end-visit','把英语旅行建议中的具体日期和月底时段分别记下'], // 16
    ['english.jieli5a-time-translate-a-24-hour-routine-entry-with-the-correct-am-or-pm','将作息表的 24 小时制准确转写成 a.m. 或 p.m.'], // 17
    ['english.pep5b11-calendar-p22','把节日名和月份放进同一条问答'], // 18
    ['english.pep5b11-calendar-p38','从两个五月活动中找到指定日期'], // 19
    ['english.pep5b11-clock-p33','从夜班记录读懂不寻常的休息时刻'], // 20
    ['english.pep5b11-clock-p5','用上下午标记消除英语时间表的歧义'], // 21
    ['english.pep5b11-date-p37','区分同一天的生日和节庆安排'], // 22
    ['english.pep5b11-date-p42','区分生日表中相近的两位数日号'], // 23
    ['english.pep5b11-finish-p4','从下课问答区分结束时间与返校时间'], // 24
    ['english.pep5b11-month-p25','用日历纠正上半年活动中的月份错误'], // 25
    ['english.pep5b11-month-p28','对照下半年校历辨认相邻的月份'], // 26
    ['english.pep5b11-month-p67','根据月份天数检查英文活动日期'], // 27
    ['english.report-a-birthday-date-and-usual-celebration-in-english','用英语分别介绍生日日期、参与者和通常的活动'], // 28
    ['english.beijing-six-lower-check-the-month-first-on-a-slash-date-card','按英语听选题给定的月日顺序核对斜线日期卡'], // 29
    ['english.jieli6b-sense-p65','根据日期任务区分月份与次序词'], // 30
    ['english.match-clock-times-to-quarter-expressions','在英语作息表中换读一刻和差一刻'], // 31
    ['english.read-four-digit-english-years-and-check-the-middle-zero','读写四位英文年份并识别中间的零'], // 32
    ['english.shanghai6-ago-and-calendar-year','分清英语介绍中的距今年数和事件年份'], // 33
    ['english.align-english-month-and-weekday-with-a-calendar-grid','按英文月名和星期名称核对日历里的日期'], // 34
    ['english.unambiguous-date-format-use-labeled-convention','按材料给定的格式消除英语简写日期歧义'], // 35
    ['english.yilin-seven-upper-distinct-preposition-time','按英文时间短语的精细程度区分日期、月份与时刻'], // 36
    ['english.read-an-english-clock-time-and-keep-the-part-of-day','读取英语时刻中的上午、下午和正午'], // 37
  ];
  const place=[
    ['english.school-tour-write-space-order-not-visit-time','按空间位置组织英语校园导览的段落'], // 0
    ['english.pep-three-lower-distinct-location-roles','读英文方位句时分清被找的物品和参照物'], // 1
    ['english.fltrp-eight-lower-distinct-east-position','按英语方位短语判断地点在区域内还是区域以东'], // 2
    ['english.distinguish-control-location-from-device-location-in-english','在英语技术说明中分清操作者、控制位置和设备所在位置'], // 3
    ['english.jieli5b-plans-match-a-character-to-the-intended-hiding-place-and-position-word','给不同角色保留物体参照与具体方位'], // 4
    ['english.beijing-four-lower-answer-a-class-question-without-giving-the-floor','回答校园英语问句时区分班号、楼层和相邻地点'], // 5
    ['english.fltrp-wusi-six-lower-distinct-photo-layout','用英文照片方位语依次介绍近旁和中间的人'], // 6
    ['english.answer-where-with-in-or-on','根据物品在里面还是在上面回答英文位置问题'], // 7
    ['english.read-animal-story-place-and-change','追踪英语故事角色前后所在的地方'], // 8
    ['english.toy-story-track-object-and-action','按英语小故事中的新线索更新物品所在位置'], // 9
    ['english.beijing-four-lower-separate-the-way-to-turn-from-the-side-of-the-shop','把英文问路中的转弯方向和到达后的店铺方位分开'], // 10
    ['english.beijing-four-lower-use-a-shelf-number-and-a-letter-to-find-a-book','用英语找书答复里的层数和字母一起定位'], // 11
    ['english.jieli4-reference-copy-a-multiword-location-entry-as-a-complete-chunk','抄位置词组时保留决定意思的全部小词'], // 12
    ['english.jieli4-reference-pick-the-floor-gloss-by-what-the-person-is-doing','结合完整句判断 floor 是楼层还是地板'], // 13
    ['english.jieli4-school-match-room-sign-and-position-in-a-model-school','把房间英语标牌和纸面模型上的实际位置对应'], // 14
    ['english.jieli4-school-seat-between-by-using-the-speaker-as-the-reference','按说话人和听话人的位置核 between 指谁'], // 15
    ['english.jieli4-school-track-a-front-behind-seat-relation-with-a-fixed-facing-arrow','按讲台方向用英语追踪座位前后关系'], // 16
    ['english.pep4-community-follow-containment-across-two-place-sentences','从两句英语材料串起活动地与更大的所在地点'], // 17
    ['english.update-a-location-after-moving-an-object','按移动后的摆放位置回答英文找物问题'], // 18
    ['english.jieli5a-appendix-keep-the-reference-place-of-far-away-explicit','使用 far away 时写清参照点'], // 19
    ['english.jieli5b-combined-live-and-near-in-a-pair-of-home-records','用 live 记录住处，用 near 标相对靠近的参照'], // 20
    ['english.jieli5b-room-distinguish-changing-a-location-from-changing-the-number','分别核对物件的位置变化和数量变化'], // 21
    ['english.jieli5b-route-distinguish-a-shop-exists-from-a-shop-is-currently-open','读清场所存在、所在位置和当前开放状态'], // 22
    ['english.fj6b-room-p50','从校园介绍中找到目标房间'], // 23
    ['english.fj6b-room-p54','给校园设施补写位置'], // 24
    ['english.fltrp-wusi-six-upper-distinct-front','在英文位置描述中区分房间前方与房间内部前部'], // 25
    ['english.follow-up-a-holiday-city-with-its-location','问过旅行目的地后再问城市方位'], // 26
    ['english.jieli6b-climate-p30','把方位和气候填进不同栏目'], // 27
    ['english.pep-six-upper-original-viewpoint-space','按观察位置还原同一地点的两种景象'], // 28
    ['english.read-nested-locations-on-place-cards','按范围读懂英语地名卡中的包含关系'], // 29
    ['english.yilin-6l-messy-room','依据物品方位核实房间主人的说法'], // 30
    ['english.apply-clockwise-cardinal-order-with-a-labelled-start','在印有指向标的英文地图上按顺时针顺序核对方位'], // 31
    ['english.pep-seven-lower-distinct-compass-weather','按英语天气词表的方位词选取地区报告'], // 32
    ['english.yilin-seven-lower-distinct-dream-home','在英语理想住宅短文中用楼层顺序连接空间和用途'], // 33
    ['english.yilin-seven-lower-distinct-house-tour','读英文看房对话按家居参照点定位物品'], // 34
    ['english.fltrp-eight-lower-distinct-underground-flow','用英语方位和流向词追踪坎儿井水路'], // 35
    ['english.kepu8-lower-verify-storm-route-and-compass-side','对照英文风暴记录判断路线顺序和海岸方位'], // 36
    ['english.sh8-imagine-label-a-fictional-map-by-distinguishing-a-place-a-marker-and-a-time-condition','在虚拟地图里区分地点名称、集合标记与时段限制'], // 37
    ['english.yilin-eight-lower-practice-space-functions','按英文章节的空间顺序匹配公益设施内各区的用途'], // 38
    ['english.sflep-nine-lower-clarify-what-to-copy-and-where-it-goes','用英语确认要复制的对象、目标位置和完成标志'], // 39
    ['english.sflep-nine-lower-reverse-a-heard-island-bearing','听英语岛屿方位时记住参照物并换方向复述'], // 40
    ['english.shanghai-wusi-nine-upper-distinct-architecture','从英文建筑亮点介绍看出布局与景观之间的关系'], // 41
    ['english.shanghai-wusi-nine-upper-distinct-chart','按英文宫殿介绍把颜色、屋顶和台阶的细节放回正确位置'], // 42
    ['english.she54-nine-lower-hotel-directions','在英语旅行对话中辨认方位与登记入住的短语'], // 43
    ['english.yilin-nine-lower-reading-place-route','把英文游记的方位、景观与体验配回同一地点'], // 44
  ];
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip,chip,tree,person,card}=projectLabKit('timetable859');
  const fit=(x,y,s,w=300,c=ink,size=16)=>t(x,y,s,c,Math.min(size,w/Math.max(1,Array.from(s).reduce((n,z)=>n+(/[^\x00-\x7f]/.test(z)?1:/[MW@]/.test(z)?.95:/[ iIl.,:]/.test(z)?.33:.64),0))));
  const bg=(c='#e8f1f1')=>b(0,0,360,200,c,0);
  const rail=(n,i,lo,hi,y=174,x=35,w=290)=>{
    const step=w/(hi-lo);
    return l(x,y,x+w,y,'#bacdca',5)+r(Math.min(13,hi-lo+1),j=>d(x+w*j/Math.min(12,hi-lo),y,3,teal))+grip(x+step*(n-lo),y,i,step)+t(x-24,y+4,lo,ink,12)+t(x+w+24,y+4,hi,ink,12);
  };
  const tabs=(i,n,a,y=176)=>a.map((s,j)=>tap(i,j,chip(12+(j+.5)*336/a.length,y,336/a.length-5,s,j===n))).join('');
  const add=(bank,i,ask,controls,show)=>{
    const [id,title]=bank[i];
    if(labs[id])throw Error('Duplicate English lesson '+id);
    lab(id,title,'scene859-'+(bank===week?'week':bank===dates?'date':'place')+'-'+i,ask,controls,'对照英语表达',(values,visible)=>show(...values,visible));
  };
  const pad=n=>('0'+n).slice(-2);
  function face(x,y,min,s=1,color=ink){
    const hours=min/60,ang=(hours%12)*30;
    return at(x,y,d(0,0,65,paper,color,3)+d(0,0,59,ivory)+r(60,j=>at(0,0,l(0,-59,0,j%5?-56:-53,j%5?'#a6b0ad':color,j%5?1:2),1,j*6))+
      r(12,j=>at(0,0,at(0,-43,t(0,4,j||12,color,12),1,-j*30),1,j*30))+
      at(0,0,l(0,3,0,-29,blue,6),1,ang)+at(0,0,l(0,7,0,-48,coral,3),1,min*6)+d(0,0,5,ink),s);
  }
  const short=m=>(Math.floor(m/60)%12||12)+':'+pad(m%60);
  const spoken=h=>['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven'][h%12];
  const readTime=m=>{
    const h=Math.floor(m/60),n=m%60,s=spoken(h);
    return !n?s+' o’clock':n===15?'a quarter past '+s:n===30?'half past '+s:n===45?'a quarter to '+spoken(h+1):s+' '+(n===5?'oh five':({10:'ten',20:'twenty',25:'twenty-five',35:'thirty-five',40:'forty',50:'fifty',55:'fifty-five'})[n]);
  };
  const clockPlans=[
    [2,8,30,'活动先后','Art at 8:00','Move the reading clock.','分针到 6 是半点。把第二项调得比第一项晚，再按先后介绍。'],
    [3,9,10,'看两根针','What time is it?','It is','短针随分针一起走。先读已经过的整点，再读分钟。'],
    [4,5,25,'给钟换外壳','Old clock · 5:25','New clock','外壳颜色不影响读数。两根针的位置都相同才是同一时刻。'],
    [5,6,50,'两个数字','Hour or minute?','Digital display','冒号前读小时，后面两位是分钟。'],
    [6,3,0,'拨动纸钟','First · 3:00','Now it is','拨动后按现在的指针回答，不能沿用第一次的读数。'],
    [7,2,0,'记录空格','Notes · 2, 3, 5','Check the list','给定记录跳过 four。没有出现的时刻应保留空格。'],
    [8,7,30,'钟点和动作','Pack at 7:30','Time to pack?','问几点和问该做什么需要不同的回答。'],
    [9,4,30,'两个整点之间','4:00 → 5:00','Find half past four.','half past 从前一个整点开始数。'],
    [12,8,5,'分钟的零','School clock','Write the digits.','五分写成 05，不能写成 50。'],
    [13,7,0,'早餐留言','Eggs and milk','Breakfast at','at 后接钟点，食物名称另列。'],
    [14,6,30,'现在与平时','Usually · 6:30','Now it is','通常的时间固定，now 这一栏随当前读数变化。'],
    [15,7,30,'早晨的提醒','6:30 / 7:30 / 8:00','Which reminder?','起床、出门、上课各有一个时刻，不能串行。'],
    [17,15,20,'下午的短写','24-hour → 12-hour','After school','13 点到 23 点的小时减 12，保留分钟并加 p.m.。'],
    [20,9,0,'夜班日记','After a night shift','Rest starts at','按记录读早晨休息的时间，不用自己的作息替换。'],
    [21,17,0,'同一个五点','Morning or evening?','Bus time','两个钟面可以完全相同，仍需核对 a.m. 和 p.m.。'],
    [24,11,30,'离校与返校','Class ends at 11:30','Return at','ends 与 return 指不同事件。返校安排要晚于下课。'],
    [31,8,45,'差一刻','Quarter past or to?','Check 15 and 45.','past 用当前整点。to 要读下一个整点。'],
    [37,12,0,'正午前后','Before or after noon?','12:00 = noon','正午可以直接说 noon。上午与下午用不同的标记。']
  ];
  for(const [i,h,m,label,context,cue,why] of clockPlans){
    const step=i===7?60:i===21?720:5,lo=i===7?2:i===21?0:i===24?12*12:Math.max(0,(h-1)*12),hi=i===7?5:i===21?1:i===24?14*12:Math.min(287,(h+2)*12);
    const start=i===7?2:i===21?1:i===24?13*12:h*12+m/5;
    add(dates,i,(step===5?'点钟面数字改变分钟，拖动时间轴跨过整点。':'拖动时间轴，对照两种报时。')+(i===4?'保持时间不变，换一个外壳。':'核对右侧的英文提示。'),
      [R(step===5?'从零点算起':'时间格',lo,hi,start,step===5?' 个5分':''),...(i===4?[C('外壳',['海蓝','松绿'])]:[])],(n,...other)=>{
        const min=i===21?300+720*n:step*n,hour=Math.floor(min/60),q=min%60,clock=short(min),period=min===720?'noon':min<720?'a.m.':'p.m.';
        const text=i===7?(n===4?'not recorded':'on the list'):i===8?(min===450?'Pack now.':min<450?'Too early.':'After 7:30.'):
          i===15?({390:'Get up.',450:'Leave home.',480:'Class begins.'}[min]||'No reminder.'):
          i===4?(min===325?'Same time':'Different time'):i===5||i===12?'h = '+hour+'   min = '+pad(q):i===2?min===480?'Same time':min>480?'Art comes first.':'Reading comes first.':
          [17,20,21,24,37].includes(i)?(min===720?'noon':clock+' '+period):readTime(min);
        const marks=step===5?r(12,j=>{
          const target=n-(n%12)+j;
          if(target<lo||target>hi)return '';
          return tap(0,target,at(88,79,at(0,-45,d(0,0,12,'transparent')),1,30*j));
        }):'';
        const dial=face(88,79,min,1,i===4&&other[0]?jade:blue)+marks;
        const end=v=>short(i===21?300+720*v:v*step);
        const ends=step===720?['a.m.','p.m.']:[end(lo),end(hi)];
        const line=l(56,174,304,174,teal,4)+t(27,179,ends[0],ink,13)+t(332,179,ends[1],ink,13)+
          grip(56+(n-lo)*248/(hi-lo),174,0,248/(hi-lo));
        return [bg()+dial+card(172,11,176,137)+fit(260,37,context,158,blue,15)+fit(260,65,cue,161,ink,14)+
          fit(260,99,pad(hour)+':'+pad(q),155,ink,26)+fit(260,132,text,163,jade,16)+line,
          label+'。蓝色短针指小时，橙色长针指分钟。'+clock+' '+period+'。',why+' '+(min===720?'It is noon.':'It is '+readTime(min)+'.')];
      });
  }
  const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const names='January February March April May June July August September October November December'.split(' ');
  const weekdays='Sun Mon Tue Wed Thu Fri Sat'.split(' ');
  const nth=n=>n+([11,12,13].includes(n%100)?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));
  const calendar=[
    [0,3,9,11,'Diary · Apr 9','Apr 10 · planned','Apr 11 · booked','明天是 10 日，后天是 11 日。planned 和 booked 的状态也不同。'],
    [1,3,4,5,'Sample calendar','Solar term · 4th','School fair · 5th','这张练习日历以两条记录区分节气和校园活动，日期不能沿用到别的年份。'],
    [10,6,16,18,'Country A · July','Flag Day · 16th','River Day · 18th','按虚构国家 A 的卡片匹配节庆标题与日期。'],
    [11,4,4,11,'First Monday','Library club','Next Monday','先定位月初，再在星期一这列从上向下找第一次出现的日期。'],
    [16,7,15,29,'Travel tips','Visit on Aug 15','Late August','on August 15 是确切一天。late August 是月末时段，29 日只是一个例子。'],
    [18,9,12,19,'In which month?','Reading Day','Sports Day','提问月份时用 in October。问具体日期时用 on 加日期。'],
    [19,4,6,26,'May poster','Drama · May 6','Science · May 26','只听到 May 还无法决定是哪项活动，继续听日号。'],
    [22,5,8,8,'Two invitations','Birthday · 10 a.m.','Fair · 3 p.m.','生日与游园会同一天，两个时刻能帮你分开两份邀请。'],
    [23,2,13,30,'Birthday list','Lee · 13th','Kim · 30th','thirteenth 是 13 日，thirtieth 是 30 日。两位数不要交换。'],
    [25,3,10,14,'Check the month','Trip · April 10','Play · April 14','这张校历是 April，不能写成 August。'],
    [26,8,3,10,'September','Lab · Sep 3','Game · Sep 10','September 在 August 之后、October 之前。日期和月份要一起抄。'],
    [27,1,28,29,'Does Feb 29 exist?','Feb 28','Feb 29?','这张平年日历中没有 2 月 29 日。换到闰年要重新核实。'],
    [28,10,7,14,'Birthday note','Mia · family','Leo · friends','日期、参与者与平时做的事分别说。Mia 家庭聚餐，Leo 与朋友画画。'],
    [29,2,5,15,'Month / Day','03/05 · train','03/15 · bus','表头规定月在前。03/05 在这张卡里是 March 5。'],
    [30,4,1,5,'Month or day?','May 1st','May 5th','May 是月份。first 表示第一天，fifth 表示第五天。'],
    [34,4,5,12,'Find Tuesday','May 5 · piano','May 12 · art','May 是月份，Tuesday 是星期。再核对第几周。'],
    [35,4,3,5,'03/05 · DD/MM','3 May','5 May','此处规定日/月，所以 03/05 指 5 月 3 日。改成月/日时会变为 3 月 5 日。'],
    [36,8,9,12,'In Sep · on Sep 9','9th · at 4:00','12th · at 5:00','月份、具体某日、时刻由粗到细，常分别用 in、on、at。']
  ];
  for(const [i,m,a,z,topic,left,right,why] of calendar){
    const start=new Date(Date.UTC(2026,m,1)).getUTCDay(),limit=new Date(Date.UTC(2026,m+1,0)).getUTCDate();
    add(dates,i,'点日历选择日期，再切换两条记录。活动为 2026 年练习情境。'+(i===27?'可用滑条检查未印在日历上的日期。':''),[R('日号',1,i===27?29:limit,a,'日'),C('记录',[left,right])],(n,k)=>{
      const matches=n===(k?z:a)&&n<=limit;
      const answer=i===28?(k?'Leo draws with friends.':'Mia eats with family.'):i===16&&k?'one example':'on the card';
      return [bg()+card(8,7,207,149)+b(9,8,205,26,blue,6)+t(111,26,names[m]+' 2026',paper,15)+
        r(7,j=>t(24+29*j,48,weekdays[j],j===0?coral:ink,11))+r(limit,j=>{
          const x=24+29*((start+j)%7),y=60+16*Math.floor((start+j)/7);
          return tap(0,j+1,b(x-13,y-8,26,16,n===j+1?gold:j+1===(k?z:a)?mint:paper,4)+t(x,y+4,j+1,ink,12));
        })+fit(285,30,topic,126,blue,14)+fit(285,67,months[m]+' '+nth(n),122,ink,18)+fit(285,98,n<=limit?weekdays[(n+start-1)%7]:'invalid',122,ink,16)+
        fit(285,132,n>limit?'不存在':matches?'日期相符':'再看日号',116,matches?jade:coral,14)+tabs(1,k,['记录一','记录二'],179),
        '正在核对 '+(k?right:left)+'。'+(n>limit?'日历没有这一天。':'选中 '+names[m]+' '+nth(n)+'。'),why+(matches?' '+answer:'')];
    });
  }
  for(const i of [32,33])add(dates,i,'以 2026 年为参照，拖动年份，比较事件发生的年份与距今年数。这里按年份差计算。',[R('年份',2001,2010,2006,'年')],n=>{
    const phrase=n===2010?'two thousand and ten':'two thousand and '+spoken(n-2000);
    return [bg()+t(180,35,phrase,blue,19)+l(29,87,330,87,ink,3)+r(26,j=>l(29+12*j,80,29+12*j,95,blue,1))+
      d(29+12*(n-2001),87,8,orange)+t(29+12*(n-2001),71,n,coral,14)+t(327,71,'2026')+t(180,131,2026-n+' years ago',jade,19)+rail(n,0,2001,2010,176,50,260),
      '事件发生在 '+n+' 年。',(i===32?'年份里的零也要保留。':'ago 表示往前推的年数。')+' 2026 − '+n+' = '+(2026-n)+'。'];
  });
  // The schedule and the question remain separate. A learner selects a row and
  // zooms one field without losing the other two fields of the same record.
  const agenda=[
    [0,'Which afternoon is art in Hall B?','Tue 10:00|Art|Hall B','Tue 15:00|Art|Hall A','Wed 15:00|Art|Hall B',2,'只有周三这一行同时满足下午、Art、Hall B。'],
    [1,'At 10:30 in the lab','09:00|Tour|Lab','10:30|Robots|Lab','10:30|Quiz|Room 2',1,'开放日先锁定 10:30，再看 Lab 对应的活动。'],
    [2,'When does the show start?','May 4–6|Festival|Town Hall','May 5|Show|7 p.m.','May 5|Doors open|6 p.m.',1,'节庆总共三天。入场时间和演出开始时间分别读。'],
    [3,'Where and when is the talk?','2:15 p.m.|Talk|Library','2:15 p.m.|Sale|Yard','3:15 p.m.|Tour|Library',0,'按 Talk 同一行说 at the library at 2:15 p.m.。'],
    [4,'Which trial is for the relay?','Mon 4:00|Sign up|All teams','Tue 4:00|Trial|Relay','Thu 4:00|Trial|High jump',1,'报名与选拔不同，接力的选拔是 Tuesday at four。'],
    [6,'Who is here just this week?','Every Tue|Stories|Mr Lin','Every Fri|Art|Ms Wu','This Fri|Art guest|Jo',2,'只把带有 this 的临时记录作为本周访客。'],
    [7,'What else starts with chess?','3:30|Chess|Room 6','3:45|Dance|Room 2','3:30|Drama|Hall',2,'Chess 和 Drama 都从 3:30 开始，地点不同。'],
    [8,'What will I do on Sunday at 10?','Sun 8:00|Read|Yes','Sun 10:00|Paint|Yes','Sun 10:00|Shop|No',1,'保留已勾选的活动。I will paint at ten on Sunday.'],
    [9,'Find the club time, not its room.','Floor|Third|3','Room|Chess|305','Time|Chess|3–4 p.m.',2,'楼层、房号和时段都出现 3。只有 Time 栏能说明何时参加。'],
    [10,'Which row can join the first?','Mon|Ava|Run','Tue|Max|Run','Thu|Ava|Run',2,'人物与活动相同。Ava runs on Mondays and Thursdays.'],
    [11,'At 4:20 after class','4:00|Paint|Room A','4:20|Read|Room B','5:00|Go home|Gate',1,'数清分钟位，不能把四点和四点二十分当成同一刻。'],
    [13,'On Saturday at nine','Sat 9:00|Hike|Hill','Sat 3:00|Read|Home','Sun 9:00|Row|Lake',0,'先看 Saturday，再保留 nine 和 hike。'],
    [14,'Where is PE on Friday morning?','Fri 9:00|PE|Gym','Fri 2 p.m.|PE|Field','Thu 9:00|PE|Field',0,'用星期、上午、科目三条线索定位场所。'],
    [15,'Which group has school days?','Mon–Fri|Lessons|School','Sat|Swimming|Pool','Sun|Lunch|Home',0,'示例表把周一到周五排为上课日。'],
    [17,'The last note says “Leave at 8.”','10:00|Museum|Stop 1','12:00|Lunch|Park','08:00|Leave|Gate',2,'补说得晚，事情发生得早。按行程把 Leave 排在最前。'],
    [19,'Where do they finally agree to meet?','Ask|2:00|South gate','Change|3:00|Cafe','Agreed|3:15|Cafe',2,'以双方最后确认的地点和时间为准。'],
    [20,'Which plan changed because of rain?','9:00|Lab|Lab','11:00|Park|Museum','1 p.m.|Lunch|Lunch',1,'中栏是原计划，右栏是雨天计划。只有十一点换了地点。'],
    [22,'Where was tea shared in 2018?','2016|Visit|Hill School','2018|Tea day|Lake School','2020|Tea day|Park School',1,'核对年份后保留同一行的地点，不把 2020 年的记录挪过来。'],
    [23,'When does Leo run on Sunday?','Mon|Run|7:00','Sun|Read|7:00','Sun|Run|8:20',2,'动作相同时还要分星期。Leo runs at 8:20 on Sunday.'],
    [24,'Put “feed the cat” in the right slot.','Morning|7:30|Feed cat','Noon|12:00|Eat lunch','Night|9:00|Read',0,'喂猫对应早晨七点半。'],
    [25,'Which is a one-day visit?','Dec–Jan|Holiday|Two months','Jan 4|Zoo|One day','Jan 6–9|Camp|Four days',1,'跨月的是整个假期。动物园出行只占 1 月 4 日。'],
    [26,'Which line tells a future activity?','Rule|Stay close|Always','Plan|We will hike|Friday','Rule|Keep quiet|In tents',1,'will hike 是活动计划，另两行说明行为要求。'],
    [27,'Check the promise missing from the list.','Mon 5|Class|Listed','Tue 4|Meet Jo|Missing','Wed 3|Shop|Listed',1,'回到周二四点补上 Meet Jo，其他行已有安排。'],
    [29,'Which note belongs first?','Sun|Evening|Write','Sun|Morning|Walk','Sun|Afternoon|Draw',1,'按 morning、afternoon、evening 排，不按便签顺序排。'],
    [30,'Rain starts at three. Keep the duty.','2 p.m.|Library|Must do','3 p.m.|Walk|Outdoors','3 p.m.|Draw|Indoors',2,'先保留两点的固定任务。三点用室内活动替换散步。'],
    [31,'Work at the museum after lunch','9:00|Museum|Sort cards','2 p.m.|Museum|Guide','2 p.m.|Park|Count trees',1,'工作地点与时段交叉后，任务是 Guide。'],
    [32,'What did you do after the holiday?','Before|Pack|Home','During|Swim|Sea','After|Share photos|Class',2,'after 限定的是假期结束以后的分享活动。'],
    [33,'Where will we eat in the evening?','Morning|Tour|Town','Afternoon|Walk|Bridge','Evening|Dinner|River cafe',2,'晚餐地点要和 evening、Dinner 这一行相符。'],
    [34,'What is the astronaut doing at 14:00?','08:00|Exercise|Cabin','14:00|Take photos|Window','16:00|Call Earth|Desk',1,'训练用日程里十四点拍照，十六点通话。'],
    [35,'Why meet at the hall on Friday?','Fri 3|Hall|Book swap','Fri 3|Gym|Sports','Sat 3|Hall|Film',0,'把时间、地点与活动目的放在一起，周五在大厅换书。'],
    [36,'A student ticket for the night show','Matinee|2 p.m.|Student','Evening|7 p.m.|Adult','Evening|7 p.m.|Student',2,'票种与场次必须同时相符。'],
    [37,'Which club meets every Wednesday?','Once|Wed 4|Chess','Weekly|Wed 4|Dance','Weekly|Fri 4|Chess',1,'every Wednesday 指每周三，不能只看时刻或某一次活动。'],
    [38,'Report the weather in Bay at noon.','Bay|9 a.m.|Foggy','Bay|Noon|Sunny','Hill|Noon|Windy',1,'It is sunny in Bay at noon. 保留地点、时刻和天气。'],
    [39,'Which plan still has a conflict?','Sat 9|Park|Suggested','Sat 9|Class|Promised','Sat 9|Park|Not settled',2,'同一时间已有承诺。公园提议尚未解决冲突。'],
    [41,'Which activity is during a break?','Break|10:20|Talk','After class|4:00|Read','After school|4:30|Run',0,'break 表示课间，不等于放学后的时间。'],
    [42,'What comes just after lunch?','12:00|Lunch|Cafe','12:30|Walk|Yard','13:00|Read|Class',1,'just after 指紧随其后的一项，不能越过 Walk。'],
    [43,'What is suggested for the evening?','Morning|Try a walk|Park','Noon|Try soup|Market','Evening|See lights|Bridge',2,'每条建议有自己的时间限定。'],
    [44,'When is the English Week play?','May 1–7|English Week|School','May 3|Play|3 p.m.','May 5|Quiz|2 p.m.',1,'整周日期和其中一场演出的时间要分别读。'],
    [47,'Which job is first on this plan?','Hard|30 min|Second','Easy|10 min|Third','Medium|20 min|First',2,'耗时、难度、执行顺序是三个字段，读 First 所在行。'],
    [48,'Which note confirms the gallery visit?','Maybe|10:00|Gate','Sorry|10:00|Closed','See you|11:00|Lobby',2,'电话最终确认的是十一点在大厅见。'],
    [49,'When does Town B light lanterns?','Town A|Lanterns|At noon','Town B|Lanterns|At night','Town B|Parade|At noon',1,'同样点灯，但第二地是在夜间。']
  ];
  for(const [i,cue,a,z,c,correct,why] of agenda){
    const rows=[a,z,c].map(v=>v.split('|'));
    add(week,i,cue+' 点选整行，再点其中一栏核对。',[C('记录',['A','B','C'],(correct+1)%3),C('放大',['左栏','中栏','右栏'],1)],(n,k,show)=>{
      const x=[91,193,296];
      return [bg()+fit(180,23,cue,330,blue,15)+r(3,j=>tap(0,j,b(10,34+j*36,340,32,n===j?mint:paper,6,n===j?jade:'#c9dad9',1.2)+
        d(27,50+j*36,11,n===j?jade:ink)+t(27,54+j*36,'ABC'[j],paper,12)+r(3,u=>(j===n?tap(1,u,b(x[u]-49,36+j*36,98,28,u===k?gold:'transparent',5)+fit(x[u],55+j*36,rows[j][u],94,ink,14)):fit(x[u],55+j*36,rows[j][u],94,ink,14)))))+
        b(10,150,340,40,show&&n!==correct?coral:blue,8)+fit(180,176,'ABC'[n]+'   ·   '+rows[n][k],311,paper,19),
        rows[n].join('  /  '),(n===correct?'这行符合条件。':'再看 '+('ABC'[correct])+' 行。')+why];
    });
  }
  for(const i of [12,18])add(week,i,'拖动到达时间，再改变开始时刻。听到 just in time 时，到达和开始相差几分钟？',[R('到达',0,30,18,'分'),C('开始',['8:10','8:15','8:25'],1)],(n,k)=>{
    const goal=[10,15,25][k],gap=n-goal;
    return [bg()+face(87,79,480+n,1)+face(272,79,480+goal,1,jade)+t(87,155,'Arrive · 8:'+pad(n),blue,14)+t(272,155,'Start · 8:'+pad(goal),jade,14)+rail(n,0,0,30,180),
      gap===0?'Just in time.':Math.abs(gap)+(Math.abs(gap)===1?' minute ':' minutes ')+(gap>0?'late.':'early.'),'到达在左，开始在右。8:'+pad(n)+(gap>0?' 晚于 ':gap<0?' 早于 ':' 正好是 ')+'8:'+pad(goal)+'。'];
  });
  for(const [i,first,last,who,a,z,other,u,v,text] of [
    [5,1,7,'Art week',1,5,'Book sale',3,7,'长条跨过的星期都含这项活动，不能只看文字落在哪一列。'],
    [16,9,15,'Mia · free',9,12,'Ray · free',11,14,'两个人都空闲才适合约见。'],
    [21,13,19,'Homework',13,15,'Duty',17,18,'排休闲时段时，要避开两项固定任务。'],
    [28,12,18,'Sam · free',12,16,'Jo · free',14,18,'重合的每一格都是可共同使用的时段。'],
    [40,8,14,'Museum',8,10,'Walk',11,13,'参观结束到步行开始之间才是两项活动之间的空档。'],
    [45,13,19,'Show A',13,15,'Show B',16,18,'第一场结束后留一小时换场，下一场从 16:00 开始。'],
    [46,14,20,'Review',16,17,'Break',18,19,'练习要避开预留的复查与休息时段。']
  ]){
    const free=i===16||i===28,between=i===40||i===45,days=i===5;
    add(week,i,days?'点每日格子，检查哪一天有两项活动。':'点选时间格，查看这一小时能否安排。每条色带的右边界是结束时刻。',[R(days?'星期':'开始时刻',first,last-1,first+2,days?'':'时')],n=>{
      const inA=n>=a&&n<z,inB=n>=u&&n<v,ok=free||days?inA&&inB:between?n>=z&&n<u:!inA&&!inB;
      const x=v=>22+(v-first)*52;
      return [bg()+r(6,j=>tap(0,j+first,b(x(j+first),9,51,151,j+first===n?gold:paper,4)+t(x(j+first)+25,29,days?weekdays[j+1]:pad(j+first)+':00',ink,13)))+
        [[who,a,z,blue],[other,u,v,jade]].map(([name,m,h,c],j)=>drag(0,b(x(m),46+j*50,x(h)-x(m)-2,31,c,6)+fit((x(h)+x(m))/2,67+j*50,name,(h-m)*52-7,paper,14),52)).join('')+
        grip(x(n)+25,146,0,52)+fit(180,187,days?weekdays[n]+' · '+(+inA+ +inB)+' activities':pad(n)+':00 – '+pad(n+1)+':00   '+(between?ok?'Gap':'Outside the gap':ok?'Available':'Busy'),300,ok?jade:coral),
        (inA?who:'—')+'  /  '+(inB?other:'—'),text+(ok?' 本格符合。':' 本格不符合。')];
    });
  }
  const boxDrawing=(k,x=118,y=100)=>at(x,y,b(-62,-21,124,64,'#ce934e',4,ochre)+l(-61,8,60,8,ochre,2)+l(0,-18,0,40,ochre,2)+
    b(-65,-30,130,16,ivory,3,ochre,2)+(k===0?b(-40,-10,80,45,'#ffe4ac',4,ochre):''));
  const relation=['in','on','under','beside'];
  for(const [i,thing,where,init,focus] of [
    [1,'pen','box',0,'先读要找的 pen，再看它和 box 的关系。'],
    [7,'ball','box',1,'in 在里面，on 在上面。'],
    [9,'key','box',3,'新线索说在箱内时，把旧位置更新为 in。'],
    [12,'toy','box',2,'抄写时要保留位置词、the 和参照物。'],
    [18,'book','box',1,'移动后只报告现在的位置。'],
    [21,'ball','box',2,'位置词说明在哪里，数字表示有几个。两项可以独立变化。'],
    [30,'pen','box',1,'核对主人说的 on the box 与实物位置是否相符。'],
    [34,'key','cabinet',3,'看房时先认准参照物 cabinet，再说明钥匙位置。'],
    [39,'card','box',0,'这里示意复制一张标签。原件仍在左上角，核对副本的位置。']
  ]){
    const icon=(x,y)=>at(x,y,thing==='ball'?d(0,0,12,orange,ink)+l(-8,-5,2,-9,ivory,2):thing==='key'?d(-7,0,7,gold,ink,2)+l(0,0,14,0,ink,4)+l(10,0,10,5,ink,3):
      thing==='pen'?p('M-15-4H12L18 0 12 4H-15Z',blue,ink)+l(-9,-4,-9,4,ivory,2):b(-13,-10,26,20,teal,2,ink)+l(-9,-4,8,-4,paper,2)+l(-9,2,4,2,paper,2));
    add(place,i,'点位置标签，移动 '+thing+'。读图时以 '+where+' 为参照。',[C('位置',relation,init),...(i===21?[C('个数',['one','two'])]:[])],(n,...rest)=>{
      const num=i===21&&rest[0]?2:1;
      const points=[[102,86],[102,35],[102,143],[199,83]], [x,y]=points[n];
      const clause=(num===2?'Two balls are ':'The '+thing+' is ')+relation[n]+' the '+where+'.';
      return [bg()+card(8,9,224,147)+boxDrawing(n,102,78)+r(4,j=>tap(0,j,d(...points[j],14,'#d1e4e867',teal)))+
        r(num,j=>icon(x+((j+.5)/num-.5)*56,y))+(i===39?icon(25,26):'')+fit(291,45,num===2?'Two balls':'The '+thing,106,ink,15)+
        fit(291,83,(num===2?'are ':'is ')+relation[n],110,blue,18)+fit(291,120,'the '+where+'.',114,ink,15)+tabs(0,n,relation),clause,focus+' '+clause];
    });
  }
  const storyMaps=[
    [0,'Gate','Garden','Library','From the gate to the library','写校园导览时，以走过的顺序组织段落。'],
    [3,'Operator','Panel','Robot','Who controls the robot?','Operator 是操作者，Panel 是控制位置，Robot 是设备。'],
    [4,'Ava','Table','Leo','Ava and Leo by the table','桌子作为共同参照物，两人的位置相反。'],
    [6,'Mia','Jo','Zoe','In the photo','先说中间人物，再说左右两人。'],
    [8,'Home','Park','Shop','First home, then the park, now the shop','更新当前地点，同时保留经过的地点。'],
    [15,'You','Sam','Me','Who is between us?','between you and me 要同时找说话人和听话人。'],
    [19,'Home','Cafe','School','How far is the school?','far away 要说明与哪个参照点相比。'],
    [20,'Park','Home','Lake','I live near the park.','live at 说明住处。near 说明与公园的相对位置。'],
    [22,'Park','Cafe','Hall','The cafe is closed today.','地点存在和今天开放是两个判断。'],
    [23,'Library','Lab','Gym','Where is the lab?','对照房间名和相邻位置。'],
    [24,'Pool','Yard','Hall','Describe the yard.','给出至少一个方位关系，避免只重复设施名。'],
    [28,'West bank','Lake','East bank','Look across the lake.','从另一岸回看要改变观察位置。'],
    [35,'Hill','Channel','Field','Water flows from the hill to the field.','from 表示来源，through 表示经过，to 表示去向。'],
    [36,'Sea','Coast','Town','The storm moved inland.','按材料中的时间顺序追踪海面、海岸和城镇。'],
    [38,'Desk','Books','Seats','From check-in to reading','咨询、借书、阅读分别在三个区域。'],
    [40,'Island A','Island B','Island C','Which islands lie east of A?','换作另一座岛为参照，东和西的说法也要换。'],
    [41,'Hall','Pond','Pavilion','A view across the pond','建筑隔水相望，结合中间的池塘说明视线。'],
    [44,'Bay','Village','Hill','My walk along the bay','把地点、景观与感受配在一起。']
  ];
  const descriptions={0:['Go in.','Walk past the flowers.','Read a book.'],3:['A person','A control point','A machine'],8:['First','Then','Now'],19:['800 m from school','600 m from school','800 m from home'],20:['near my home','I live here.','east of my home'],22:['Open today','Closed today','Open today'],28:['Looking east','In the middle','Looking west'],35:['from the hill','through a channel','to the field'],36:['At 7:00','At 8:00','At 9:00'],38:['Ask for help.','Borrow a book.','Read quietly.'],41:['Look east.','Water in the middle','Look west.'],44:['Boats · calm','Shops · lively','Trees · cool']};
  for(const [i,u,v,w,cue,why] of storyMaps){
    const row=[u,v,w],people=[4,6,15].includes(i);
    add(place,i,'点图中地点或人物，改变观察焦点。'+cue,[C('观察对象',row,1),C('参照',[u,w])],(n,k)=>{
      const ref=k?2:0,sel=row[n],base=row[ref],x=j=>i===19?[39,109,316][j]:64+j*116;
      const phrase=n===ref?'Reference point':people?sel+' is '+(n<ref?'left of ':'right of ')+base+'.':sel+' is '+(n<ref?'west of ':'east of ')+base+'.';
      const here=descriptions[i]?.[n]||(n===1?v+' is between '+u+' and '+w+'.':phrase);
      return [bg()+fit(180,23,cue,321,ink,15)+l(x(0),97,x(2),97,'#be9a6e',12)+r(3,j=>{
        const icon=people?person(0,4,[blue,orange,jade][j],1.32):/Water|Lake|Bay|Sea|Pond|Channel|Pool|Island/.test(row[j])?
          d(0,-19,26,sky,blue)+p('M-19 -19Q-9-25 0-19T19-19M-16-10Q-8-16 0-10T16-10','none',blue,2)+(/Island/.test(row[j])?tree(0,-4,.76):''):
          /Park|Hill|Yard|Garden/.test(row[j])?tree(0,2,1.25):b(-25,-34,50,35,ivory,3,ochre)+p('M-31 -33L0-54 31-33Z',j===n?coral:blue)+b(-7,-21,14,22,teal,1);
        return tap(0,j,at(x(j),91,d(0,-22,32,j===n?gold:paper,j===ref?jade:mint,j===ref?3:1)+icon+fit(0,32,row[j],i===19?60:107,ink,14)));
      })+fit(180,147,here,330,jade,15)+b(10,157,340,34,blue,7)+fit(180,180,phrase,321,paper,16),
      '绿色圈为参照，黄色为当前对象。'+(people?'用画面左右。':'图上左西右东。'),why+' '+here];
    });
  }
  const compass=[
    [2,'城镇边界',['North','East','South','West'],['in the north of','east of','in the south of','west of'],'区分边界内的北部、南部与边界外的东面、西面。'],
    [10,'路口转向',['straight','right','back','left'],['Go straight.','Turn right.','Go back.','Turn left.'],'从南边朝北走来。最后还要看店在行进方向的左侧还是右侧。'],
    [26,'旅行目的地',['Hill','Bay','Park','Lake'],['North','East','South','West'],'Where are you going? 问目的地。Where is it? 问方位。'],
    [27,'气候栏',['Hill','Bay','Valley','Lake'],['cool','dry','warm','wet'],'第一列填方位，第二列填题设气候。'],
    [31,'顺时针读图',['N','E','S','W'],['north','east','south','west'],'从北开始，顺时针经过 east、south，再到 west。'],
    [32,'分区天气',['North','East','South','West'],['snowy','sunny','rainy','cloudy'],'按方位选择地区，然后保留该区天气。'],
    [37,'集合点',['Square','Gate','Cafe','Pond'],['09:00','10:30','13:00','15:00'],'集合标记随时段变化，不能只凭一个地名找队伍。'],
    [43,'酒店前台',['Hotel','Bank','Pool','Cafe'],['Check in.','Go east.','Go south.','Go west.'],'Check in 指办理入住。go 加方位词表示移动。']
  ];
  for(const [i,topic,words,items,why] of compass){
    add(place,i,'点地图标记，切换观察地点。'+why,[C('标记',words),...(i===10?[C('路边',['左侧','右侧'])]:[])],(n,...v)=>{
      const dir=['north','east','south','west'][n],labels=[[104,35],[175,98],[104,159],[33,98]];
      const detail=i===10?['on your left','on your right'][v[0]]:items[n];
      const field=i===2?b(51,12,106,169,mint,13,jade,2):b(11,10,186,178,mint,13)+l(104,25,104,174,paper,16)+l(25,98,183,98,paper,16);
      return [bg()+field+at(104,98,p('M0 0V-34M-7 -25L0 -36 7-25','none',blue,4),1,90*n)+
        r(4,j=>at(...labels[j],tap(0,j,d(0,0,21,j===n?gold:paper,j===n?ochre:jade,1.5)+fit(0,4,words[j],37,ink,12))))+
        (i===10?at(104,98,at(v[0]?18:-18,-34,b(-8,-7,16,13,orange,2)+p('M-10-6L0-14 10-6Z',ochre)),1,90*n):'')+
        card(209,20,141,160)+fit(279,46,topic,128,jade,14)+fit(279,79,words[n],125,ink,18)+fit(279,110,i===10?items[n]:dir,128,blue,16)+fit(279,146,detail,127,ochre,15),
        '上北下南，左西右东。当前标记 '+words[n]+'。',why+' '+(i===10?items[n]+' The shop is '+detail+'.':i===2?'The spot is '+items[n]+' the town.':dir+' · '+detail)];
    });
  }
  const rooms=[
    [5,'班号与楼层',['Class 2','Lab','Class 3','Office','Class 1','Gym'],'Class 3 is next to the office.'],
    [11,'按层与字母找书',['1A','1B','2A','2B','3A','3B'],'Shelf 2B is on level two.'],
    [13,'floor 在说什么？',['a mat','a ball','a book','a pen','a hat','a bag'],'“On the floor” refers to the surface.'],
    [14,'给房间找标牌',['Kitchen','Hall','Bedroom','Study','Studio','Attic'],'The study is above the hall.'],
    [33,'我的家',['Cook','Eat','Read','Sleep','Paint','Play'],'I paint on the third floor.']
  ];
  for(const [i,title,words,why] of rooms){
    add(place,i,'点一个格子，试着一起说出楼层和位置。'+why,[C('楼层',['一层','二层','三层'],1),C('位置',['左边','右边'])],(n,k)=>{
      const label=words[2*n+k],floor=['first','second','third'][n];
      return [bg()+p('M12 36L114 5 216 36Z',orange)+b(18,36,193,148,ivory,3,ochre,2)+
        r(6,z=>at(68+94*(z%2),156-46*Math.floor(z/2),tap(Math.floor(z/2)===n?1:0,Math.floor(z/2)===n?z%2:Math.floor(z/2),b(-45,-20,90,41,z===2*n+k?gold:paper,4,ink)+fit(0,5,words[z],84,ink,14))))+
        card(220,12,130,173)+fit(285,43,title,118,blue,14)+fit(285,79,label,120,ink,17)+fit(285,111,floor+' floor',121,jade,16)+fit(285,147,k?'right':'left',120,ochre),
        i===13?'I found '+label+' on the floor.':'On the '+floor+' floor · '+label+'。',why+' '+(i===13?'前面有序数词时，floor 通常指楼层。':'按图先找楼层，再核对左右格。')];
    });
  }
  for(const [i,subject,room,building] of [[17,'Play','Hall','School'],[29,'Lake','Park','City']]){
    add(place,i,'点不同范围。对象在小范围里时，它同时还属于哪个更大范围？',[C('层级',[subject,room,building])],n=>[
      bg()+tap(0,2,b(12,10,336,142,n===2?gold:sky,12,blue,2)+t(180,35,building))+
      tap(0,1,b(72,45,216,98,n===1?gold:mint,10,jade,2)+t(180,70,room))+
      tap(0,0,b(118,81,124,48,n===0?gold:paper,10,ochre,2)+t(180,111,subject))+
      fit(180,181,n===0?subject+' → '+room:n===1?room+' → '+building:subject+' → '+building,330,blue,18),
      subject+' 在 '+room+' 这一层内。',i===17?'The play is in the school hall. 活动地点是礼堂，礼堂属于学校。':'The lake is in the park. The park is in the city. 湖也在这座城市里。']);
  }
  add(place,16,'点一排座位，再换讲台方向。哪些同学坐在 Jo 前面？',[C('座位',['A','B','C']),C('讲台',['上边','下边'])],(n,k)=>{
    const answer=n===1?'Jo':(n===0)!==!!k?'in front of Jo':'behind Jo';
    return [bg()+b(35,k?164:8,133,26,ink,6)+t(102,k?182:26,'Teacher',paper,14)+r(3,j=>tap(0,j,b(41,39+j*42,122,36,n===j?gold:paper,7,blue)+t(102,62+j*42,['A','B · Jo','C'][j])))+
      t(267,58,'Seat '+'ABC'[n])+fit(267,92,answer,153,jade)+t(267,135,k?'↓':'↑',blue,28),answer,'先看讲台所在的一端。换向后，同一排相对于 Jo 的前后会反过来。'];
  });
  add(place,25,'把人移到房间内的前部或房间外的前方。入口一侧是房间前端。',[C('位置',['外面','里面'])],n=>[
    bg()+b(39,13,282,107,ivory,4,ochre,3)+b(153,115,54,10,mint,1)+t(180,35,'Room')+t(266,108,'Entrance',ochre,13)+
    tap(0,1,b(99,53,162,40,n?mint:paper))+tap(0,0,b(99,126,162,40,n?paper:mint))+person(180,n?94:164,blue,1)+
    fit(180,188,n?'in the front of the room':'in front of the room',327,jade,17),'人物'+(n?'仍在房间里。':'已在房间外。'),'the 的有无会改变范围。in the front of 强调内部前端，in front of 表示在外面前方。']);
  add(place,42,'点选建筑的一部分，把颜色和材料描述放回示意图。',[C('部位',['Roof','Wall','Steps'])],n=>[
    bg()+p('M32 72Q94 73 135 22Q176 72 238 72Z',n===0?gold:'#d2b76e',ochre)+
    b(58,73,154,61,n===1?coral:'#c9785e',2)+b(117,85,36,49,ink,2)+
    r(3,j=>b(72-j*13,134+j*11,126+26*j,10,n===2?paper:'#dee4e6',1,blue))+
    r(3,j=>tap(0,j,chip(296,42+54*j,102,['Roof','Wall','Steps'][j],j===n)))+
    t(135,190,['a golden roof','red walls','stone steps'][n],ink,15),'当前看 '+['屋顶','墙面','台阶'][n]+'。','golden 修饰 roof，red 修饰 walls，stone 表示台阶的材料。图形是虚构建筑。']);
  return labs;
})();
