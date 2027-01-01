// Each drawing gives the class a fresh example from the lesson's own practice notebook.
// Spoken examples are always in English and separate from trial answers.
const pages888Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 pages888');
  const {prop,back,sketch,frame,txt,caption,titleBar,tab,lines,shape,draw,box,round,pill,note,face,cloud,person,kid,group,clock,book,tree,dimension,grid,dial}=readingArt886;
  const grey='#a8c7c5',pink='#ffe0cc',rust='#a54a39',violet='#65498c',navy='#243d59';
  const clean=s=>s.replaceAll('~','');
  const focus=s=>s.split('~').filter((_,i)=>i%2).join(' … ')||clean(s);
  const add=(id,title,task,controls,view,button='核对英文用法',play=0)=>{
    if(labs[id])throw Error('Duplicate English example '+id);
    lab(id,title,'pages-888-'+id.slice(8),task,controls,button,(v,show)=>{
      const [svg,voice,summary,proof]=view(...v,show);
      return [svg,clean(voice)+'\n'+summary,proof];
    });
    if(!labs[id])return;
    // Bind playback to the requested control without changing the original tab order.
    const entry=labs[id];
    if(!play){englishPlayback880(entry,controls[0]);return;}
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const controls=root.querySelector('.pages888 .project-tools');
      controls.prepend(controls.children[play]);
    };
    englishPlayback880(entry,controls[play]);
    const bind=entry.run;
    entry.run=(root,result)=>{
      bind(root,result);
      const controls=root.querySelector('.pages888 .project-tools');
      controls.children[play].after(controls.firstElementChild);
    };
  };
  const card=(x,y,w,h,col=paper,stroke=grey)=>b(x,y,w,h,col,8,stroke,1.4);
  const action=(i,v,x,y,w,name,on,c=jade)=>tap(i,v,card(x-w/2,y-15,w,30,on?c:paper,on?c:grey)+txt(x,y+5,name,w-6,on?paper:ink,14));
  const photos={};
  const scene=key=>key.startsWith('~')?back.cool+photos[key.slice(1)]:sketch(key);
  const pictures=layout=>layout.split(' ').map(scene);

  const two=(n,a,z)=>n?[z,a]:[a,z];
  const rotate=at(26,0,prop.loop,.48);
  const badge=(x,y,text,c=navy,w=76)=>b(x-w/2,y-12,w,24,c,6)+txt(x,y+5,text,w-5,paper,13.6);
  const rail=(i,v,min,max,y,left=49,right=311)=>{
    const u=(right-left)/(max-min),x=left+(v-min)*u;
    return l(left,y,right,y,grey,4)+l(left,y,x,y,teal,5)+r(max-min+1,j=>
      tap(i,j+min,d(left+j*u,y,6,paper,teal,2)+d(left+j*u,y,14,'transparent')))+grip(x,y,i,u);
  };
  const trial=(i,index,items,show,answer,y=180)=>{
    const c=show?(index===answer?jade:rust):navy;
    return tap(i,1-index,card(6,y-17,348,34,c,c)+d(26,y,12,paper)+at(0,y,rotate)+
      txt(55,y+5,show?(index===answer?'相符':'再选'):'试选',30,paper,13)+
      r(2,k=>b(44+12*k,y+9,9,2,k===index?gold:'#80a4b6',1))+
      caption(txt(211,y+5,items[index],270,paper,15)));
  };
  const judge=(ok,why,expect='')=>(ok?'对应正确。':('再查线索。'+expect))+why;
  const picture=(a,z)=>at(-22,0,a,.78)+at(22,0,z,.78);
  const arrow=(x,y,c=jade)=>at(x,y,draw('M-11 0H10L4-6M10 0L4 6',c,3));
  const lighthouse=shape('M-13 19L-7-15H7L13 19Z')+box(-10,-18,20,9,gold,2)+shape('M-12-18L0-26 12-18Z',coral)+l(-9,1,9,1,coral,4);
  const handles=(on,people=false)=>box(-19,-13,38,28,'#dab083',3)+
    (on?draw('M-19-3H-28V8H-19M19-3H28V8H19',ink,3):'')+
    (people?person(-36,19,jade,.9)+person(36,19,blue,.9):'');
  const clip=draw('M13 1V-10Q13-23 1-23Q-10-23-10-10V14Q-10 24 0 24Q9 24 9 13V-8Q9-17 1-17Q-4-17-4-8V13',blue,3);
  const ox=(x,y,col)=>at(x,y,box(-19,-6,31,14,col,6)+r(2,i=>l(-14+i*21,6,-14+i*21,15,ink,3))+
    round(15,-9,9,col)+draw('M11-17Q4-16 5-24M17-17Q26-14 25-24')+d(18,-10,1.6,ink),.67);
  const race=(a,z,end=false)=>l(-42,0,43,0,paper,2)+ox(z,13,'#bd835e')+at(a,-13,prop.rabbit,.55)+(end?l(19,-26,19,24,coral,2):'');
  const tracks=r(4,i=>at(-26+17*i,i%2?9:-8,box(-4,-8,8,16,ink,4),.89,30));
  const jumpDistance=n=>l(-40,11,-40+33*n,11,blue,5)+at(-17,0,prop.jump,.73)+at(22,-8,note(n+' m'),.82)+r(5,i=>l(-40+16.5*i,6,-40+16.5*i,16,ink,1.5));
  Object.assign(photos,{
    piano:box(-35,-19,70,38,navy)+r(8,j=>b(-32+j*8,-16,7.1,32,paper,1))+
      r(7,j=>[2,6].includes(j)?'':b(-26+8*j,-17,5,20,ink,1)),
    skyMap:back.night+draw('M-27 12L-10-17 7 6 30-4',paper,1.8)+[[-27,12],[-10,-17],[7,6],[30,-4]].map(([x,y])=>at(x,y,prop.star,.33)).join(''),
    beacon:back.sea+lighthouse,carry:handles(true,true),add:handles(true),
    clip,fallen:at(0,2,prop.sign,.97,81),stand:at(-10,0,prop.sign)+at(11,9,clip,.47),
    lead:race(26,-23),pass:race(-2,7),finish:race(0,29,true),
    break:at(-19,0,clock(6),.84)+at(19,0,prop.cross,.7),
    tracks,jump2:jumpDistance(2),jump18:jumpDistance(1.8),jump22:jumpDistance(2.2),
    storm:at(-5,6,prop.home,1,-8)+r(3,j=>l(-43,-19+9*j,-23,-19+9*j,blue,3)),
    patch:prop.boat+box(-7,2,14,10,coral,2),worn:prop.boat+d(0,7,4,navy)+at(4,17,prop.water,.41)
  });
  // A movable index keeps the quoted source distinct from the proposed note.
  const profile=(id,title,number,names,story,goal,good,wrong,why,layout,k)=>{
    const steps=names.split('/'),name=steps.shift(),quote=story.split('/'),target=+number-1;
    const answer=(good.length+k)%2,opts=two(answer,good,wrong);
    add(id,title,'点图或拖黄点逐条听人物记录。试着只用一条证据支持下面的摘记，点摘记可改写。',[
      R('查阅第',1,3,1,'条'),C('记录',opts,k%2),C('标记',['先读','标出线索'])],
      (n,j,h,show)=>{
        const i=n-1,art=pictures(layout),correct=i===target;
        const svg=titleBar(name+'  ·  '+goal)+r(3,q=>{
          const x=62+118*q,col=i===q?(show?(correct?jade:rust):navy):blue;
          return tap(0,q+1,frame(x,66,art[q],q===i,.82)+badge(x,98,steps[q],col,104));
        })+rail(0,n,1,3,124,62,298)+tap(2,1-h,b(7,139,346,21,h?ivory:paper,6)+
          caption(txt(180,154,h?focus(quote[i]):clean(quote[i]),334,ink,14.2)))+trial(1,j,opts,show,answer);
        return [svg,quote[i],steps[i]+' · 试记 '+opts[j],judge(correct&&j===answer,why,'查第 '+number+' 条，'+good+' ')];
      },'核对记录来源');
  };
  const comic=(id,title,stages,heading,story,number,good,miss,why,layout,k)=>{
    const parts=stages.split('/'),words=story.split('/'),answer=(k+miss.length)%2,opts=two(answer,good,miss);
    add(id,title,'点图或拖黄点听每格原话。点上方标签盖住一格，观察哪些证据丢了，再点下方句子切换摘要。',[
      R('第',1,3,1,'格'),C('挡板',['拿开','盖第一格','盖第二格','盖第三格']),C('记录',opts,k%2)],
      (n,h,j,show)=>{
        const art=pictures(layout),covered=h===+number;
        const svg=titleBar(heading.replace('/',' · '))+r(3,q=>{
          const x=62+118*q,here=n===q+1,blank=h===q+1,mark=show&&q+1===+number;
          return tap(1,blank?0:q+1,badge(x,46,blank?'揭开 '+(q+1):parts[q],blank?rust:mark?jade:navy,108))+
            tap(blank?1:0,blank?0:q+1,frame(x,92,blank?back.light+prop.ask:art[q],here,.82)+
              (mark?d(x-34,73,8,teal)+t(x-34,77,'✓',paper,11):''));
        })+rail(0,n,1,3,139,62,298)+trial(2,j,opts,show,answer);
        const lost=h?'第 '+h+' 格的图被遮住。':'三格都可见。';
        return [svg,words[n-1],lost+' 读到第 '+n+' 格。试记 '+opts[j],judge(j===answer,why,'可选 '+good+' ')+
          (covered?'关键一格被遮住了。':'')+'证据在第 '+number+' 格。'+clean(words[+number-1])];
      },'核对关键画格');
  };
  profile('english.sh8-wildlife-build-an-english-biography-timeline-with-age-year-and-relative-date-fields',"给英语人物时间表分别标注年龄、年份和相对先后","2","Ari/2015/两年后/后来","Ari was ~ten in 2015~./She won ~two years later~./Her work was shown ~later~.","获奖年份","She won in 2017.","The show was in 2017.","获奖时间可从 2015 加两年得到。展览只知道更晚，没有确切年份。","child+@2015 medal+@2_yrs hall+ask",0);
  profile('english.fltrp-seven-lower-distinct-dream-depart',"区分英语传记中的旅行梦想和真正启程","3","Bo/心愿/准备/启程","He ~dreamed~ of sailing at ten./He ~bought a map~ at twelve./He ~set sail~ at fifteen.","真正出发","He left at fifteen.","He sailed at ten.","梦想和准备不能代替启程。set sail 标志真正出发。","idea+boat desk:map+money sea:sail",1);
  profile('english.fltrp-wusi-seven-upper-distinct-writer-timeline',"在英文作家经历中辨别持续创作和一次出版","3","Kim/起笔/持续创作/发表","Kim began ~in 2010~./She wrote ~for four years~./Her book ~came out in 2015~.","出版信息","It came out in 2015.","It took one year to write.","came out 说明出版，for four years 才是持续创作的时长。","pen+@2010 write+@4_yrs book+@2015",2);
  profile('english.fltrp-wusi-eight-upper-distinct-profile-source',"为英语艺术家简介匹配可核实的展览和教育资料","1","Lee/学校记录/展览海报/观众评语","Lee ~studied art~ in York./Her first ~show~ was in Bath./A visitor ~loved~ it.","学习地点","She trained in York.","She studied in Bath.","上学和办展是两个不同事实，应按学校记录写学习地点。","school+@York hall+@Bath talk+heart",3);
  profile('english.good-read-attach-writing-and-award-dates-to-the-right-book-report-claims',"在英语读书报告中把创作时间和获奖时间对应到不同事实","3","Sam/动笔/完成/获奖","Sam ~started~ in 2016./He ~finished~ in 2018./He ~won a prize~ in 2020.","获奖时间","The prize came in 2020.","The prize came in 2018.","完成作品和获奖不能合成同一年。won a prize 才是获奖线索。","pen+@2016 ok+@2018 medal+@2020",4);
  profile('english.yilin-eight-lower-practice-writer-timeline',"核对英语作家简介中的生卒年份与作品发表时间","2","May/生年/作品/卒年","May was ~born~ in 1930./Her first novel ~appeared~ in 1958./She ~died~ in 2001.","发表年份","It appeared in 1958.","It appeared in 2001.","识别 appeared，避免把生卒年份当成出版时间。","baby+@1930 book+@1958 @2001+tomb",5);
  profile('english.bnu-nine-upper-preserve-by-and-before-on-a-biography-line',"概括英文音乐家小传时保留 by、before 与 at 的年龄界限","1","Ray/截至/早于/当时","~By ten~ he could play the piano./He moved ~before twelve~./~At fifteen~ he gave a concert.","能力年龄上限","He could play by ten.","He first played at ten.","by ten 只给出最晚界限，不能知道准确起步年龄。before 和 at 的范围也不同。","~piano home+right stage:mic",6);
  profile('english.fltrp-nine-upper-distinct-growing-view',"在英文传记阅读图中用新材料解释认识为何加深","2","Jan/初读/新材料/评价","Jan ~built a boat~./She ~taught neighbours~ to build one./Her work was ~useful~.","认识如何加深","She shared her skill.","She worked alone.","新材料写到了传授手艺，因此认识超出她会造船这一点。","sea:boat room:teacher+boat happy+ok",7);
  profile('english.lujiao-pep-wusi-nine-whole-distinct-breakthrough',"给英文发明小传选出首次成功的时间证据","2","Ben/初试/突破/量产","His ~first test failed~./It ~first worked~ in May./He made ten more in June.","第一次成功","Success came in May.","June was the first success.","first worked 是首次成功的明确信号，批量制作发生在之后。","tool+cross tool+ok @June+@10",8);
  profile('english.lujiao-pep-wusi-nine-whole-distinct-impact',"用英文传记中的具体行动说明科学家的影响","3","Sue/观察/分享/影响","Sue ~mapped~ the night sky./She ~shared~ her chart./Children ~used it~ to find stars.","实际影响","Children used her chart.","Nobody used the chart.","分享是行动，孩子们用它找星星是具体结果。","~skyMap friends+map night:child+star",9);
  profile('english.lujiao-pep-wusi-nine-whole-distinct-milestones',"从英文航天员传记中找出目标、准备与入选节点","3","Tom/目标/训练/选拔","He ~hoped~ to fly into space./He ~trained~ for five years./He was ~chosen~ in 2019.","入选节点","He was selected in 2019.","He flew in 2019.","入选有明文证据。入选年份并不自动等于执行任务年份。","rocket+idea run+@5_yrs medal+@2019",10);
  profile('english.sh9-great-keep-a-later-honour-separate-from-the-person-s-earlier-achievement',"读英语人物图解时区分本人所做与后来纪念","2","Mia/本人工作/后来纪念/当代参观","Mia ~designed~ a park./The town ~named a path after her~./We ~visited~ it today.","纪念方式","A path bears her name.","She named her own path.","named after 明确被纪念者，实施命名的是小镇。","desk:map+tree park:sign+@Mia park:friends",11);
  profile('english.sh9-great-plan-a-profile-with-separate-background-achievement-and-opinion-fields',"把英语人物写作材料分为背景、成果和他人评价","3","Jo/背景/成果/他人评价","Jo ~grew up~ near the sea./She ~built~ a lighthouse./Sailors ~called it a great help~.","谁肯定了作品","The sailors praised it.","Jo praised herself.","评价由 sailors 作出，作品事实和人物背景要另外记录。","beach:girl ~beacon boat+talk",12);
  profile('english.sh9-great-sort-a-dated-biography-note-apart-from-the-episode-it-contextualises',"读英语人物故事时区分轶事正文与旁注的出版信息","3","Ann/故事开头/故事结尾/出版旁注","Ann ~lost~ her notes./A child ~found~ them./This story was ~printed~ in 1980.","旁注的年份","The story appeared in 1980.","Ann lost the notes in 1980.","旁注记录发表时间，故事发生的年份没有给出。","note+ask child+note printer+@1980",13);
  profile('english.sh9-great-use-an-action-and-its-social-effect-to-answer-an-opening-objective',"按英语开篇目标用行动和社会影响介绍人物","2","Pam/目标/行动/效果","Pam ~wanted~ a reading room./She ~collected books~./More children ~came to read~.","为目标做了什么","She gathered books.","She only talked about books.","目标、行动和影响要分开。收集图书才是人物采取的做法。","idea+book book*3 books:class",14);
  profile('english.sh9-great-write-an-english-profile-milestone-and-its-documented-continuing-impact',"在英语人物稿中标注里程碑和有依据的持续影响","3","Ed/起点/里程碑/后续","Ed ~began~ in 1995./A bridge ~opened~ in 2000./People ~still use it~ today.","持续的作用","The bridge is still used.","The bridge is closed.","opened 给出通桥节点，still use 说明作用延续到现在。","@1995+tool bridge+@2000 day:bridge+people",15);
  profile('english.sh9-ideas-build-a-poster-claim-from-a-sourced-person-problem-and-limited-effect',"按英语海报任务用可核资料连接人物、创意与影响","2","Bo/人物/创意/影响","Bo was a ~designer~./He ~put handles on both sides~./Two people could ~carry it~.","设计改变了什么","He added two handles.","He removed all handles.","海报的创意栏应写双侧手柄，后续两人合搬属于影响。","child+art ~add ~carry",16);
  profile('english.yilin-nine-upper-distinct-artist-profile-fields',"把英文作曲家资料分到学习经历、风格和作品栏","1","Lou/学习/风格/作品","Lou ~studied~ in Leeds./Her style was ~gentle~./She wrote a piece called ~Rain~.","学习经历","She studied in Leeds.","She wrote a book on Leeds.","学习地点、风格形容词和作品名称分别由不同记录支持。","school+@Leeds calm+heart rain:ink",17);
  profile('english.yilin-nine-upper-distinct-artist-two-roles',"为英文艺术家简介的双重身份各找一项作品依据","2","Amy/画作/文字/访谈","She ~painted~ a forest./She ~wrote a story~ about it./I ~enjoy both~, she said.","作家身份","She also wrote stories.","She only painted.","写故事直接支持文字创作者身份，不能单凭她画过森林来推断。","forest:art tree+write mic+happy",18);
  profile('english.yilin-nine-upper-distinct-author-impact',"从英文传记中区分作品的出版信息与读者影响","3","Pat/创作/出版/来信","Pat ~finished~ a story in May./It ~appeared~ in July./Readers ~began keeping diaries~.","对读者的影响","Readers began to write.","Readers published the book.","来信具体写到开始记日记。七月是作品发表的时间。","write+@May book+@July desk:pen+note",19);
  profile('english.yilin-nine-upper-distinct-biography-mindmap',"将英文传记中的信念和成果放入不同导图分支","1","Jay/信念/过程/成果","~Everyone can learn~, he said./He ~held classes~./Thirty people ~finished~.","人物信念","All people can learn.","Thirty is the limit.","直接引语陈述信念。三十人完成学习是成果，并没有规定人数上限。","talk+book room:teacher+class people+@30",20);
  comic('english.sh8-appendix-plot-separate-discovery-from-outcome',"把故事的转折与已经发生的结果分开","倒下/找到卡扣/站稳","模型/改变局面的动作","The stand fell./We ~found a clip~./It stood up at last.","2","The clip changed things.","Standing up was the cause.","找到卡扣是转折，模型站稳才是结果。","~fallen ~clip ~stand",21);
  comic('english.beijing-six-upper-explain-why-a-race-order-changed',"用英文生肖故事中的转折解释先后名次的变化","途中/冲刺/终点","赛跑/决定名次的证据","Hare was ~ahead~./Ox ran past Hare./Ox ~finished first~.","3","Ox won this race.","Hare won at the start.","本段是另编的动物赛跑。途中位置可能改变，要用终点记录判断名次。","~lead ~pass ~finish",22);
  comic('english.yilin-nine-lower-reading-robot-turn',"用英文故事的转折和故障细节解释人物决定","正常/故障/处理","浇水/作出决定的依据","The clock worked./It ~stopped at six~./Jo sent it for repair.","2","The clock stopped.","It never worked.","故障出现之后才有送修的决定，原先有正常工作的阶段。","plant+#5 ~break clock+tool",23);
  comic('english.beijing-five-upper-trace-who-helps-after-a-change',"从英文故事的转折看原来受帮助的人后来帮了谁","受助/遇到别人/回报","互助/谁后来帮了谁","Pat helped Bo./Bo saw Kim fall./~Bo helped Kim~ up.","3","Bo helped Kim.","Kim helped Pat.","第一格 Bo 获得帮助，最后一格他转为帮助别人的人。","@Pat+right+@Bo @Bo+sad @Bo+right+@Kim",24);
  comic('english.fj6b-plot-p73',"从最后一次请求读出结局变化","初次请求/再次请求/结局","请求/最后一次请求","I asked for a toy./I asked for ~a book instead~./I got a book.","2","The request changed.","The toy was delivered.","instead 提示最后改要了书，结局与新请求对应。","ask+doll ask+book book+ok",25);
  comic('english.keep-explicit-story-outcomes-separate-from-guesses-in-english',"用故事可见或明说的情节确认结果及未明信息","捡到/交还/离开","钥匙/材料明说的结果","Jo found a key./Jo ~gave it to the guard~./Jo left.","2","The guard got the key.","The owner got it back.","钥匙交给了门卫。材料没有说失主后来是否领回。","glass+key key+right+teacher road:child",26);
  comic('english.fltrp-wusi-seven-lower-distinct-calm-interval',"在英语风暴叙事中跟踪短暂停顿后的再次变化","起风/停顿/再起","风暴/证明风没有就此结束","Wind shook the roof./All was still./The wind ~rose again~.","3","The calm was brief.","The storm ended at once.","第二格只是短暂停顿，again 说明情况再度改变。","~storm home+calm rain:wind+home",27);
  comic('english.fltrp-eight-lower-distinct-turn-meaning',"用英语搭配区别事情出现转折与人们轮流行动","轮流/转折/完成","划船/形势发生转折","We ~took turns~ rowing./Things ~took a turn~ for the better./We reached the shore.","2","Things improved.","Everyone swapped seats.","take turns 表示轮流。take a turn for the better 表示情况转好。","sea:oar+friends sea:boat+up beach:boat",28);
  comic('english.fltrp-eight-upper-distinct-arc-peak',"在英语童话情节图上区分转折发现与后续行动","迷路/发现/行动","小径/发现的新线索","We lost the path./We ~saw fresh tracks~./We followed them.","2","Tracks were the clue.","Following came first.","发现脚印是转折，跟随脚印是后续行动。","forest:ask ~tracks forest:child",29);
  comic('english.fltrp-eight-upper-distinct-starting-over',"读英语运动故事时区分暂时退步与最终进展","初测/退步/提高","训练/最终进展","She jumped 2 metres./Then only 1.8./At last she ~jumped 2.2~.","3","She improved in the end.","She ended at 1.8 metres.","中间一次成绩暂时下降，最后一次高于初测。","~jump2 ~jump18 ~jump22",30);
  comic('english.good-read-check-an-english-causal-connector-against-the-story-chain',"沿情节图核对因果连接，并识别只有时间先后的句子","下雨/关闭/经过","场地/有因果词的记录","It rained hard./The court closed ~because of rain~./Then a bus passed.","2","Rain closed the court.","The passing bus closed it.","because of 明说关闭原因。then 只表示接下来发生什么。","rain:ball rain:shut road:bus",31);
  comic('english.ljpep-eight-upper-distinct-summary-selection',"给英语故事缩写保留转折动作和结局","破损/修补/结局","纸船/改变结果的动作","The paper boat leaked./We ~patched the hole~./It floated again.","2","A patch helped it float.","It sank for good.","缩写仍需保留堵住漏洞的转折动作和重新浮起来的结果。","~worn ~patch sea:boat",32);
  comic('english.she54-eight-upper-distinct-plot-peak',"用英文情节图区分冲突加深、关键转折和收束","冲突/和解/结束","排练/缓解冲突的关键","Both wanted the lead./They ~agreed to take turns~./Both performed.","2","They chose to share.","One actor went home.","轮流担任主角的决定缓和了冲突，最后两人都上了台。","angry*2 talk+loop stage:friends",33);
  comic('english.biography-select-turning-point-and-contribution-evidence',"从英语小传选出转折经历与可证实的贡献","受启发/改变方向/贡献","人物/可证实的贡献","She met a teacher./She began to study design./She ~built a reading desk~.","3","She made a desk.","She changed every school.","可以核实的是做出一张阅读桌，不能把可能的影响扩大到所有学校。","teacher+girl art+desk desk:book",34);
  comic('english.fltrp-nine-upper-distinct-instead-switch',"按英语 instead 的转折关系核对放弃与实际采取的行动","原计划/改主意/实际做法","周末/代替原计划的行动","We planned a race./It rained./We ~played chess instead~.","3","They played chess.","They held the race.","instead 把实际做法与原来计划区分开来。","run+note rain:cloud room:chess",35);
  comic('english.fltrp-nine-upper-distinct-turning-action',"把英语传承故事的转折和后续行动分格记录","困境/转折/延续","手艺/谁带来转机","Few knew the craft./~Gran showed us how~./We taught our friends.","2","Gran passed it on.","The craft was lost.","先有长辈传授带来的转折，后来才有朋友间的再次传播。","ask+cloth elder+cloth friends+cloth",36);
  comic('english.sh9-love-separate-a-story-s-theme-from-plot-and-support-two-readings-of-an-ending',"用纸面英语讲稿区分情节概要、主题和结尾的双重感受","故事/主题/感受","讲稿/最后的双重感受","Two friends parted./They stayed in touch./I felt ~sad but hopeful~.","3","Two feelings together.","Only sadness remained.","sad 和 hopeful 都描述讲述者的感受。只保留一项会丢掉结尾的反差。","friends+fork letter+heart sad+idea",37);
  // Spelling partitions show written chunks; they need not be syllable boundaries.
  const compass=(west)=>draw('M0-25V25M-30 0H30',blue,1.8)+at(0,0,shape('M-7 9L0 26 7 9Z',coral),1,west?90:0)+d(0,0,5,ink);
  Object.assign(photos,{
    cave:shape('M-36 17L-19-20 7-21 32 17Z','#82a3a0')+shape('M-20 16Q0-22 17 16Z',navy),
    legs:box(-30,-14,60,10,'#d2a277')+r(4,j=>l(-24+16*j,-4,-24+16*j,17,ink,4)),
    south:compass(false),west:compass(true),quiet:picture(prop.film,prop.cross),
    jar:prop.jar+at(0,4,prop.heart,.48)
  });
  const parts=(id,title,chunks,hints,a,z,good,miss,why,layout,k)=>{
    const rows=chunks.split('/').map(x=>x.split('+')),labels=hints.split('/'),answer=(good.length+k)%2;
    const opts=two(answer,good,miss),sample=clean(z).replace('___',good);
    add(id,title,'点图换词。拖动黄点，把拼写块合起来或拉开，观察哪一部分改变。点下方切换试填词。朗读使用完整的示范句。',[
      R('拉开',0,6,3,'格'),C('取词',labels),C('第二句',opts,k%2)],
      (n,i,j,show)=>{
        const art=pictures(layout),[first,last]=rows[i],solo=last==='∅',gap=6+10*n;
        const width=(226-gap)/2,root=solo?first:first.trim(),tail=last.trim();
        const svg=r(2,q=>tap(1,q,frame(90+180*q,31,art[q],q===i,.72)+badge(90+180*q,66,labels[q],i===q?jade:blue,140)))+
          tap(0,n?0:6,solo?caption(badge(180,98,first,teal,110)+r(2,q=>at(180+(q?1:-1)*(66+5*n),98,draw('M7-10H0V10H7',navy,2.4),1,q?180:0))):
            l(118,98,242,98,grey,4)+caption(badge(180-(gap+width)/2,98,root,teal,width)+badge(180+(gap+width)/2,98,tail,violet,width)))+
          rail(0,n,0,6,127)+caption(txt(180,156,i?clean(z):clean(a),337,ink,14.5))+
          trial(2,j,opts,show,answer);
        const split=solo?'这个词整体保留。':'按拼写比较 '+root+' 和 '+tail+'。';
        return [svg,i?sample:a,split+'第二句试选 '+opts[j]+'。',judge(j===answer,why,'第二句用 '+good+'。')+' '+sample];
      },'核对构词和句位',1);
  };
  parts('english.infer-derived-word-by-root-prefix-and-local-evidence',"把词根、前缀和当前语境合用来推测陌生词","play+∅/re+play","第一次播放/再放一次","Please ~play~ the clip.","I missed it. Please ___ it.","replay","replace","play 和 replay 有共同意义，re- 在这里指再一次。replace 是替换。","film film+loop",0);
  parts('english.infer-an-english-negative-prefix-from-base-and-context',"用词根和语境辨认 un-、in-、im- 表示的否定","im+patient/in+complete","不耐烦/没有写全","He's ~impatient~ with the delay.","Two pages are missing. It is ___.","incomplete","complete","im-、in- 在这两词里表示否定，类似 un- 在 unfair 中的作用。","clock+angry pages+ask",1);
  parts('english.yilin-seven-upper-distinct-occupation-suffix',"从英语词根和后缀辨认活动与从事者","paint+s/paint+er","做动作/从事者","She ~paints~ walls.","She's a ___.","painter","paints","a 后需要指人的名词。painter 指油漆工，也可以指画家。","wall+brush child+brush",2);
  parts('english.jieli5a-jobs-read-a-job-noun-apart-from-its-action-verb',"从岗位标牌区别 driver、writer 与 drives、writes","write+s/writ+er","描述工作/岗位名","He ~writes~ stories.","His job badge says “___”.","writer","writes","岗位名是 writer。同理开车用 drives，司机用 driver。","write+book identity+pen",3);
  parts('english.fltrp54-six-lower-discover-action-and-discovery-result',"用 discover 说发现的动作，用 discovery 指这次发现","discover+ed/discover+y","过去做的事/指这件事","They ~discovered~ a cave.","It was an exciting ___.","discovery","discovered","discovery 在冠词和形容词后作名词，discovered 在第一句作谓语。","mountain+glass ~cave",4);
  parts('english.sflep-seven-upper-unpack-number-plus-noun-ed-in-design-labels',"从英语设计标签里的数词和带 -ed 的名词读出物件特征","two +wheels/four-legg+ed","数量短语/模型的特征","The bike has ~two wheels~.","A ___ model has four legs.","four-legged","four-legs","four-legged 表示一件模型有四条腿，复合形容词不用 legs。","bike ~legs",5);
  parts('english.yilin-seven-lower-distinct-adjective-suffix',"借英文词表辨别以 ful 结尾的形容词和原名词","power+ful/power+∅","描述车/表示动力","It is a ~powerful~ car.","The car needs more ___.","power","powerful","power 本身是名词，powerful 描述性质。power 中的 er 在这里不表从事者。","road:car+speed car+idea",6);
  parts('english.kepu8-lower-contrast-tele-and-e-in-compounds',"通过英语前缀区分远距离活动与电子形式","tele+conference/e-+book","远程开会/电子读物","We joined a ~teleconference~.","I read an ___ on my phone.","e-book","teleconference","tele- 强调距离，e- 在这里说明电子形式。","screen+friends phone+book",7);
  parts('english.kepu8-lower-learning-noun-suffix',"利用 learner 的词尾辨认学习者","learn+s/learn+er","学习动作/学习者","Bo ~learns~ fast.","Bo is a fast ___.","learner","learns","learner 在 a fast 后指人，learns 是表示动作的动词形式。","boy+book boy+medal",8);
  parts('english.kepu8-lower-regional-direction-words',"用 southern 和 western 描述区域位置","south+ern/west+ern","南部/西部","This is the ~southern~ coast.","On the west side: the ___ coast.","western","southern","south 和 west 给出两个不同方向，-ern 在这两个词里构成形容词。","~south ~west",9);
  parts('english.pep8-interpret-less-as-absence-in-an-adjective',"从英语形容词词尾 -less 读出缺少的事物","sound+s/sound+less","声音仍在/完全无声","I hear quiet ~sounds~.","No sound at all. The film is ___.","soundless","noisy","-less 在此指没有。音量低和完全无声也要区分。","sound ~quiet",10);
  parts('english.sh8-help-rebuild-a-negative-adjective-with-a-prefix-and-preserve-the-qualified-meaning',"用上下文核对 un-、dis- 否定词及原句的时间限定","un+happy/dis+agree","刚才不开心/此刻意见不同","He was ~unhappy then~.","I don't agree ~now~. I ___ now.","disagree","agreed","dis- 在此否定 agree。now 限定当前，不替过去下结论。","sad angry+talk",11);
  parts('english.yilin-eight-upper-distinct-mean-meaning',"在英语字母词表查找 mean 和 meaningful 的不同用途","mean+s/mean+ingful","表示某种意义/有意义的","This mark ~means~ “stop”.","It was a ___ discussion.","meaningful","meanings","means 在第一句作动词。meaningful 描述讨论的性质。","sign+shut talk+idea",12);
  parts('english.yilin-eight-upper-distinct-pronunciation-family',"按英语词表核对 humour 与 humorous 的词形变化","humour+∅/humor+ous","幽默这一特质/描述故事","Her ~humour~ made me laugh.","She told a ___ story.","humorous","humourous","humour 变成 humorous 时词干拼作 humor，不能直接在 humour 后加 ous。","happy+talk book+happy",13);
  parts('english.yilin-eight-upper-distinct-related-forms',"利用英语词表对照 danger 和 dangerous 的词性功能","danger+s/danger+ous","几种危险/描述危险性","We listed the ~dangers~.","The path is ___.","dangerous","dangers","dangers 是复数名词，dangerous 用来说明这条路的性质。","note+question road:sign",14);
  parts('english.bnu-nine-upper-recognise-a-noun-and-a-verb-without-a-suffix-change',"从英语乐评的句法位置识别不加词缀的名动转换","drum+∅/drum+∅","一种乐器/演奏动作","I play the ~drum~.","We ___ together after class.","drum","a drum","词形不变。第一句 the 后指乐器，第二句主语 we 后需要动词。","drum drum+people",15);
  parts('english.sh9-food-interpret-able-and-ible-as-possibility-rather-than-a-completed-action',"用 -able 和 -ible 英文形容词辨认可做与已做","wash+ed/wash+able","已经洗过/可以洗","The coat was ~washed~ yesterday.","Label: safe to wash. It is ___.","washable","washed","-able 在这里表可以，washed 表发生过。类似地 edible 指可以吃。","coat+soap coat+water",16);
  const cap=s=>s.slice(0,1).toUpperCase()+s.slice(1);
  const voice=(id,title,key,verbs,situation,fill,good,wrong,why,layout,k)=>{
    const [actor,object]=key.split('/'),[active,passive]=verbs.split('/'),answer=(wrong.length+k)%2;
    const opts=two(answer,good,wrong),end=({they:'them',we:'us'})[actor]||actor;
    const lines=[cap(actor)+' '+active+' '+object+'.',cap(object)+' '+passive+' '+end+'.'];
    add(id,title,'先选想放到句首的对象，再拖动黄点，看施动者与承受者怎么换位。中途停下可比较两图。下方是另一条填空。',[
      C('句首',[actor,object]),R('换位进度',0,4,4,'格'),C('另一条记录',opts,k%2)],
      (i,n,j,show)=>{
        const art=pictures(layout),step=i?n:4-n,portion=step/4,swing=Math.sin(portion*Math.PI);
        const x=60+240*portion,dy=25*swing,from=n<2?1-i:i;
        const avatar=(q,x,y)=>tap(0,q,frame(x,y,art[q],q===i,.48)+b(x-51,y+13,102,18,q?blue:teal,5)+
          caption(txt(x,y+26,q?(from?cap(object):object):(from?end:cap(actor)),97,paper,13)));
        const svg=caption(txt(180,15,lines[from],341,ink,15))+
          (swing<.1?badge(180,63,from?passive:active,navy,120):l(61,65,299,65,grey,3,'4 4'))+
          avatar(0,x,65-dy)+avatar(1,360-x,65+dy)+rail(1,n,0,4,132)+
          caption(txt(180,153,clean(fill),337,ink,14.5))+trial(2,j,opts,show,answer);
        return [svg,lines[from],situation+' 上方示范从 '+(from?object:actor)+' 说起。试填 '+opts[j]+'。',judge(j===answer,why,'填空用 '+good+'。')+' '+clean(fill).replace('___',good).replace(' .','.')];
      },'核对句子角色',1);
  };
  voice('english.yilin-eight-lower-passive-frequency',"根据频次与过去时间选择英语被动形式","we/a sale","held/was held by","昨天办了一场义卖。","A sale ___ here ~every May~.","is held","was hold","经常举办用 is held，昨天那场用 was held。hold 的过去分词是 held。","class money+store",0);
  voice('english.shanghai-wusi-nine-upper-distinct-present-passive',"按英文手工步骤用一般现在时被动语态介绍风筝制作","we/the paper","attach/is attached by","这是制作风筝的固定步骤。","The paper ___ to the frame.","is attached","attaches it","纸是被固定的对象。把纸放到句首，用 is 和过去分词。","friends kite+paper",1);
  voice('english.fltrp-eight-lower-distinct-passive-negative',"根据英语时态表校对被动否定句中的助动词","they/the gate","will open/will be opened by","上面是原计划，下面是取消通知。","It ~will not~ ___ tomorrow.","be opened","is opened","will not 后接 be 和过去分词。","crowd gate",2);
  voice('english.fltrp-eight-lower-distinct-replacement',"根据 be replaced by 核对英语更新说明中的新旧对象","they/old lamps","will replace/will be replaced by","核对旧灯与新灯的先后。","___ will be replaced by new lamps.","Old lamps","New lamps","旧灯将被换掉，new lamps 表示替代者。","team lamp*2",3);
  voice('english.fltrp-eight-lower-distinct-scheduled-passive',"用英语将来时被动报告计划公布的事项","staff/the films","will show/will be shown by","换一种将来表达。","Films are ~going to~ ___ here.","be shown","be showed","show 的过去分词是 shown，to 后用 be。","teacher+identity film*2",4);
  voice('english.fltrp-eight-lower-distinct-vacancy-passive',"按英语招募海报中的人数和时间补全被动形式","coaches/six helpers","will train/will be trained by","招募六人，下周培训。","Six new helpers ___ ~next week~.","will be trained","were trained","helpers 是受训者，未来安排用 will be trained。","run+teacher child*6",5);
  voice('english.sh8-appendix-present-passive-procedure-and-agent-credit',"用一般现在时被动写流程并核对是否需注明施事","Asha/the map","checks/is checked by","流程中保留核图者姓名。","The map is checked ___ .","by Asha","by the map","by 后写核对人，其他无须点名的步骤可省略执行者。","girl+glass desk:map",6);
  voice('english.sh8-heritage-report-an-exhibition-using-past-and-future-passives-by-status',"根据展览日志分别写已完成和后续计划的被动句","we/the case","checked/was checked by","展柜昨天检查，展签明天改。","The labels ___ ~tomorrow~.","will be edited","were checked","展柜与展签分别有动作和日期，后一句要报告将来的修改。","team museum+box",7);
  voice('english.yilin-eight-lower-passive-questions',"用将来时被动问句核对环保展的时间和地点","we/films","will show/will be shown by","展映地点是礼堂。","___ will films be shown? In the hall.","Where","When","问地点用 Where。will 在 films 前，be shown 在后。","class hall+film",8);
  voice('english.yilin-eight-lower-two-objects',"双宾语句改为英语被动句后保留接收者","Tim/a map","sent/was sent by","再补充接收人 Nora。","___ was sent a map ~by Tim~.","Nora","Tim","改写后仍要保留接收者。Nora 收到地图，Tim 寄出。","boy+letter map",9);
  voice('english.bnu-nine-upper-distinguish-can-be-found-from-should-be-checked',"用含情态动词的英语被动句区分资料可查与应当核对","we/the map","can check/can be checked by","图可查。另有要求说应该核日期。","Advice: the date ___ checked.","should be","can be","should 表应该，can 表可以，后面都要保留被动结构中的 be。","people+glass paper+map",10);
  voice('english.future-passive-keep-scheduled-action-pending',"用一般将来时的被动语态说明尚待执行的安排","we/the set","will move/will be moved by","布景明天搬，今天未执行。","The set is going to ___ tomorrow.","be moved","moved","be going to 后接 be moved，表示将要被搬动。","friends stage:tree",11);
  voice('english.passive-focus-and-agent',"用被动结构把接受动作的对象放在句首","children/the boats","paint/are painted by","将船放到句首。","The boats ___ by children.","are painted","paint","boats 为复数并承受涂刷动作，用 are painted。","class+art boat*2",12);
  voice('english.passive-time-and-modal-separate-test-plan-and-capability',"用被动语态区分现行流程、试验结果和待执行任务","workers/cups","wash/are washed by","日常清洗，昨天测试，明天包装。","Cups were tested. Next they ___.","will be packed","are washing","清洗是常规，测试已做，包装还没有进行。","teacher+soap cup*2",13);
  voice('english.shanghai-wusi-nine-upper-distinct-focus',"按英文住房介绍的叙述重点选择主动或被动表达","residents/beans","grow/are grown by","第二句要突出居民的活动。","Residents ___ beans here.","grow","are grown by","以居民为主语，他们种豆，主动句符合表达重点。","town+people bean*3",14);
  voice('english.shanghai-wusi-nine-upper-distinct-future-passive',"用英文一般将来时的被动形式预告参访活动","a reporter/two pupils","will interview/will be interviewed by","学生是将接受采访的人。","Two pupils ___ ~tomorrow~.","will be interviewed","will interview a reporter","将来的动作由记者执行，句首的学生接受采访。","mic+girl friends",15);
  voice('english.she54-nine-lower-event-passive',"在英语被动问答中分清事件的时间与完成者","Ivo/the clock","repaired/was repaired by","修好了。现在要核对是谁修的。","Who repaired it? ___","Ivo did.","Yesterday.","时间回答 when，by 后的 Ivo 才能回答 who。","boy+tool #5",16);
  Object.assign(photos,{
    sink:back.sea+at(0,14,prop.boat,.9,24)+r(2,i=>l(-43,14+i*8,42,14+i*8,blue,4)),
    thin:dimension(-8,8,18)+box(-6,-19,12,26,teal),vowels:picture(prop.apple,prop.bread)
  });
  const sound=(id,title,ipa,question,a,z,good,miss,why,layout,k)=>{
    const words=[a,z],sounds=ipa.split('/'),answer=(k+good.length)%2,opts=two(answer,good,miss);
    add(id,title,'点一幅图单独听，点中间的双箭头连听两项。切换拼写和音标，再点下方选判断。本机口音和同形词读音可能不同，以本题标音为准。',[
      R('音标尺',0,2,0,'格'),C('选择',opts,k%2),C('对照',['拼写','音标'])],
      (n,j,h,show)=>{
        const art=pictures(layout),together=n===0,audio=together?words.join(/[.!?]$/.test(a)?' ':'. '):words[n-1];
        const svg=titleBar(question)+r(2,q=>{
          const on=n===q+1||together,x=88+184*q,side=q?'B':'A';
          const label=h?'/'+sounds[q]+'/':focus(words[q]);
          return tap(0,q+1,card(x-80,35,160,101,on?ivory:paper,on?ochre:grey)+frame(x,66,art[q],on,.69)+
            d(x-60,55,11,on?jade:blue)+t(x-60,59,side,paper,14)+
            caption(txt(x,108,clean(words[q]),150,ink,14.7)))+
            tap(2,1-h,caption(badge(x,123,label,h?violet:navy,80)));
        })+tap(0,0,d(180,67,17,navy,paper,2)+arrow(180,63,paper)+at(180,71,arrow(0,0,paper),1,180))+
          rail(0,n,0,2,149)+trial(1,j,opts,show,answer);
        return [svg,audio,(together?'连听 A 和 B':n===1?'听 A':'听 B')+'。当前判断 '+opts[j]+'。',judge(j===answer,why,'可选“'+good+'”。')];
      },'核对音与形');
  };
  sound('english.beijing-three-lower-carry-short-a-across-endings',"换掉末尾辅音后听读与 bag 中相同的短音 a","æ/æ","哪一个和 bag 的元音相同？","b~a~t","b~a~d","A 和 B 都相同","只有 A 相同","末音不同，bat、bad、bag 的中间都是短元音 /æ/。","night:bat sad+cross",0);
  sound('english.beijing-four-lower-compare-the-two-sounds-of-th-in-known-words',"给同样写 th 的熟词按实际读音找伙伴","θ/ð","thin 和哪一个词开头近？","~th~ree","~th~is","A · three","B · this","three 和 thin 的 th 都是 /θ/，this 开头是 /ð/。","@3 palm+right",1);
  sound('english.group-words-by-a-shared-er-ending',"借熟词读音判断新词能否归入同一词尾组","ə/ə","哪个词尾和 farmer 一样轻读？","teach~er~","sing~er~","两个都是","只有 B","示例中两个词的 er 都是轻读的词尾。","room:teacher stage:mic",2);
  sound('english.fltrp-wusi-six-upper-distinct-vowel-table',"在英文元音表中按音标查找关键词并辨别单双元音","eɪ/æ","哪个目标音是双元音？","m~a~ke","m~a~p","A · make","B · map","make 里的 /eɪ/ 是双元音，map 是单元音 /æ/。","tool day:map",3);
  sound('english.fltrp-seven-lower-reading-read-aloud',"朗读英语故事时按时间辨认 read 的读音","iː/e","哪一句中的 ea 与 red 的元音相同？","I r~ea~d daily.","I r~ea~d last night.","B · 过去的事","A · 日常习惯","过去式 read 读 /red/，原形 read 读 /riːd/。本机可能误读同形词。","day:book dusk:book",4);
  sound('english.sh9-appendix-compare-phonetic-symbols-by-position-using-a-reference-chart',"用纸面音标表找到同位辅音或元音的证据","θ/ð","两词的首音和元音分别相同吗？","~th~in","~th~is","首音不同，元音相同","首音相同，元音不同","首音分别是 /θ/ 和 /ð/，元音都是 /ɪ/。","~thin palm+book",5);
  sound('english.beijing-four-lower-compare-ng-at-the-end-of-a-word-and-inside-it',"按 ng 后面还有没有字母分组并核对熟词读音","ŋ/ŋ","哪一个写到 ng 就结束了？","si~ng~","si~ng~er","A · sing","B · singer","两词都有 /ŋ/，但 singer 的 ng 后面还有 er。","mic stage:child+mic",6);
  sound('english.beijing-four-upper-sort-a-and-e-sound-sets',"用 cake 和 me 两个熟词给元音读音分组","eɪ/iː","按元音给 cake 和 me 找伙伴。","gr~a~pe","th~e~se","cake 配 A，me 配 B","cake 配 B，me 配 A","grape 和 cake 的元音是 /eɪ/，these 和 me 是 /iː/。","berries people",7);
  sound('english.jieli5b-sign-check-the-oa-word-family-with-both-sound-and-spelling-evidence',"同时按书面目标音和 oa 拼写筛选例词","əʊ/əʊ","哪一个和 oat 同音组且也写 oa？","b~oa~t","n~o~te","A · boat","两个都写 oa","两词在示范口音里的元音相同，只有 boat 同时满足拼写要求。","sea:boat note+pen",8);
  sound('english.pep5b11-cl-p35',"从短诗中筛出指定拼读组合的词","bl/br","从两行中选出以 bl 起头的词。","~bl~ue","~br~ight","A · blue","B · bright","blue 的词首两个字母是 bl，bright 的是 br。","blue sky:sun",9);
  sound('english.pep5b11-gr-p16',"从相同的第二个辅音往前辨认词首组合","br/ɡr","哪一组从 g 音滑向 r 音？","~br~own","~gr~een","B · green","A · brown","两个词首都有 r，向前核对才能发现一个从 b 开始，一个从 g 开始。","brown tree",10);
  sound('english.pep5b11-ng-p50',"从词末听辨鼻音后是否还跟着辅音","ŋ/ŋk","哪个词尾鼻音后还有 /k/？","si~ng~","si~nk~","B · sink","A · sing","sink 的 nk 是 /ŋk/，sing 的 ng 是 /ŋ/。","girl+mic ~sink",11);
  sound('english.fj6b-sound-p69',"比较相同拼写开头的不同读法","w/h","哪一个开头和 how 一样？","~wh~en","~wh~o","B · who","A · when","本组口音中 when 是 /w/ 起头，who 是 /h/ 起头。","clock+ask child+ask",12);
  sound('english.fltrp-wusi-six-lower-distinct-consonant-key',"从英文发音表核对辅音音标与例词的起始音","tʃ/k","哪个词开头和 cheese 相同？","~ch~ild","~ch~orus","A · child","B · chorus","child 开头读 /tʃ/，chorus 开头读 /k/。","girl stage:class",13);
  sound('english.fltrp-seven-lower-distinct-vowel-key',"利用英语音标例词表找相同的元音","eɪ/e","哪一个词和 rain 的元音相同？","tr~ai~n","h~ea~d","A · train","B · head","train 和 rain 的元音都是 /eɪ/，head 的元音是 /e/。","train boy",14);
  sound('english.fltrp-seven-upper-distinct-vowel-map',"据音标为不同拼写的英语词找出同元音组","e/e","元音相同就一定拼写相同吗？","r~e~d","br~ea~d","同音，不同拼写","不同音，不同拼写","red 中 e 和 bread 中 ea 都读 /e/。","red bread",15);
  const modal=(id,title,types,where,a,z,good,miss,why,layout,k)=>{
    const correct=[...types].map(Number),places=where.split('/'),notes=[a,z];
    const labels=['要求或建议','可选','别做','事实或推测'],colors=[jade,blue,rust,violet],answer=(k+miss.length)%2;
    const opts=two(answer,good,miss);
    add(id,title,'点两张图听原话。点各自的标签切换用途，最后选择解释。“要求或建议”含请求，“别做”含禁止和劝阻。',[
      C('上行',labels),C('下行',labels,1),C('解释',opts,k%2),C('听读',['连读','第一句','第二句'])],
      (u,v,j,n,show)=>{
        const art=pictures(layout),chosen=[u,v];
        const svg=r(2,q=>{
          const y=42+79*q,choice=chosen[q],sound=n===q+1,ok=choice===correct[q],col=show?(ok?jade:rust):colors[choice];
          const status=[prop.ok,prop.fork,prop.cross,prop.glass][choice];
          return tap(3,sound?0:q+1,card(6,y-37,348,74,sound?ivory:paper,sound?ochre:grey)+
            frame(56,y,art[q],sound,.81)+badge(143,y-18,places[q],navy,72)+
            caption(txt(221,y+19,show?focus(notes[q]):clean(notes[q]),242,ink,14.6)))+
            tap(q,(choice+1)%4,b(193,y-32,150,29,col,8)+d(211,y-17,11,paper)+at(211,y-17,status,.36)+
              txt(273,y-12,labels[choice],105,paper,14));
        })+trial(2,j,opts,show,answer);
        const matched=chosen.every((x,i)=>correct[i]===x)&&j===answer;
        return [svg,n?notes[n-1]:notes.join(' '),places[0]+' · '+labels[u]+'。'+places[1]+' · '+labels[v]+'。'+opts[j],
          judge(matched,why,'上行是“'+labels[correct[0]]+'”，下行是“'+labels[correct[1]]+'”。'+good+'。')];
      },'核对两条信息',3);
  };
  Object.assign(photos,{lawn:back.park+at(0,2,prop.bread),noFood:picture(prop.bowl,prop.cross)});
  modal('english.fltrp-eight-lower-distinct-need-forms',"区分英语 need 作情态动词和普通动词时的否定结构","11","公告/同义改写","You ~needn't~ pay.","You ~don't need to~ pay.","两种都表示不必","第二句表示禁止","need 作情态动词可直接否定，作普通动词用 don't need to。","money+cross coin+cross",0);
  modal('english.listen-for-what-an-english-public-rule-requires-or-forbids',"听懂英语公共规则中必须做、不能做和允许做的事","02","大厅/展室","You ~must~ show a pass.","~Don't~ take photos.","大厅需要证件","展室可以拍照","must 表示要求，Don't 引出禁止行为。","identity+hall museum+camera",1);
  modal('english.class-rule-command-and-prohibition',"把英语校规分成要做、禁止做和可以做的事","01","走廊/操场","Please ~walk~ here.","You ~can~ run here.","可在操场跑","两处必须跑","走廊要求步行，操场可以跑。","room:go day:run",2);
  modal('english.advise-safe-actions-with-should-and-should-not',"用 should 与 shouldn’t 说明不同地点的安全做法","02","楼梯/书架旁","You ~should~ walk slowly.","You ~shouldn't~ push.","两条都是建议","两条都是过去经历","should 提出建议，shouldn't 劝阻。","stairs books:people",3);
  modal('english.fj6b-tell-p19',"读懂必须做的事和已经做过的事","03","清单/日记","You ~must~ return the key.","I ~returned~ it at six.","第二句已做过","第一句已完成","must 提出要求。日记里 returned 回顾已完成的动作。","note+key key+#6",4);
  modal('english.she54-six-lower-distinct-required-or-banned',"按场合把英文行为描述改成必须做或禁止做的规则","32","昨天/阅览室","We ~played~ music yesterday.","You ~mustn't~ play it here.","阅览室禁止播放","今天仍要播放","昨天的描述不能代替现在的规则，mustn't 表禁止。","radio+@Mon books:radio",5);
  modal('english.fltrp-wusi-seven-lower-distinct-choice-boundary',"读英语选课短文时保留可以选择和不能放弃的科目","12","选课/限制","You ~may~ drop one.","You ~mustn't~ drop both.","至少保留一门","可以两门都退","may 给出选择，both 落在禁止范围内。","note*2 note+minus",6);
  modal('english.fltrp-wusi-seven-lower-distinct-place-rule',"将英文活动地点的许可和禁止事项配成完整说明","12","草坪/展厅","You ~can~ eat on the lawn.","~No~ food in the hall.","吃东西只选草坪","展厅里也允许","同一动作在两处的要求不同。","~lawn ~noFood",7);
  modal('english.fltrp-wusi-seven-upper-distinct-chore-obligation',"在英语家务问答中判断必须做和不必做的事","01","餐桌/地板","You ~have to~ set the table.","You ~needn't~ sweep.","摆桌是要求","扫地是要求","have to 表示必须做，needn't 表示不必做。","desk:bowl room:brush",8);
  modal('english.pep-seven-lower-distinct-rule-force',"在英文校规笔记中区分允许携带和必须收好","10","进校/课上","You ~may~ bring a phone.","You ~must~ put it away.","带来可以，课上收好","课上可随时使用","许可带入和要求收好并不冲突。","school+phone phone+bag",9);
  modal('english.she54-seven-upper-distinct-neednt-advice',"用 needn’t 说明不必做的事并给出合适建议","10","材料/建议","You ~needn't~ print it.","You ~should~ save a copy.","不必打印，建议保存","严禁打印，必须保存","第一句没有禁止，第二句是建议。","printer laptop+note",10);
  modal('english.ljpep-eight-upper-distinct-optional-choice',"用英语情态动词区分明确建议、劝阻与可选办法","21","劝阻/选择","You ~shouldn't~ shout.","You ~could~ write a note.","可以选择留言","留言是硬性规定","could 提供可选办法，第一句在劝阻。","shout write+paper",11);
  modal('english.modal-verb-past-correspondence-and-no-participle',"用语境理解情态动词的过去对应并处理空缺分词","30","过去/现在","I ~could~ swim at six.","~Could~ you help me, please?","下行在请求帮助","下行在回忆往事","过去能做和现在礼貌地请人做要分开，此处请求归入要求或建议一栏。","pool+@6 ask+palm",12);
  modal('english.sh8-appendix-should-advice-question-and-negative-reply',"用 should 提问并核对简短否定回答","02","第一张/另一张","You ~should~ check this one.","You ~shouldn't~ edit that one.","Should I edit it? No.","Should I edit it? Yes.","问第二张时，简答 No, you shouldn't。核对与改动是两件事。","note+glass note+pen",13);
  modal('english.pep9-distinguish-an-impossible-guess-from-a-ban',"辨别英语中否定推测与禁止行为的差别","32","猜测/规定","It ~can't~ be Leo. He's away.","You ~can't~ enter this room.","上行否定推测","两句都禁止行动","人在别处是推测的依据，房间规则才限制行动。","boy+plane shut+no",14);
  modal('english.shanghai-wusi-nine-upper-distinct-obligation',"在英文招聘要求中辨认必须具备与可以选修的条件","01","岗位/选修","You ~have to~ draw well.","You ~can~ choose coding.","画图是要求","编程是要求","have to 说明必需条件，can choose 留给自己决定。","art+identity code+ask",15);
  const banana=shape('M-22-13Q-5 23 23-10Q11 36-22-2Z',gold)+l(-22,-13,-24,-19,ink,3);
  const goose=shape('M-31 2Q-12-7 4 1C8-4 4-20 12-24Q19-29 24-20V-13Q16-10 17 6C17 24-23 25-31 2Z',ivory)+
    shape('M24-19L35-16 24-13Z',orange)+d(18,-20,1.6,ink)+draw('M-20 7Q-14 16 4 7',ochre,2);
  const pingPong=box(-26,-17,32,29,'#c33d45',11)+l(6,2,19,15,ochre,7)+round(26,-15,7,paper);
  Object.assign(photos,{
    banana,melon:round(0,0,22,'#93bf71')+draw('M0-22Q-22 0 0 22M0-22Q22 0 0 22',jade,2),
    catRun:picture(prop.fast,prop.cat),catNap:at(-8,6,prop.cat,.85,-77)+t(19,-10,'z',blue,17)+t(30,-20,'z',blue,12),
    goose,pingPong,pantry:box(-18,-25,36,51,'#dbb580')+box(-16,-22,32,14,sky)+b(-10,-15,20,5,paper,1),
    blueT:shape('M-10-20L-27-10-19 1-15-2V21H15V-2L19 1 27-10 10-20Q0-5-10-20Z',blue),
    whiteBlue:shape('M-10-20L-27-10-19 1-15-2V21H15V-2L19 1 27-10 10-20Q0-5-10-20Z',blue)+r(3,j=>b(-15,-5+9*j,30,4,paper,0))
  });
  const report=(id,title,type,tag,a,z,good,wrong,why,layout,k)=>{
    const state=['没说','否认','确认'],[claim,tip]=tag.split('/'),answer=(a.length+k)%2,opts=two(answer,good,wrong);
    add(id,title,'题头是一条待查说法。拖动黄点，或点卡片逐行揭开材料。两条都读完后，判断说法是否成立，再点下方切换摘记。',[
      R('揭开',0,2,1,'行'),C('说法',state),C('记录',opts,k%2)],
      (n,u,j,show)=>{
        const pics=pictures(layout),notes=[a,z];
        const svg=titleBar('待查  ·  '+claim)+r(2,q=>{
          const y=59+53*q,visible=n>q||show;
          return tap(0,n>q?q:q+1,card(9,y-24,217,48,visible?paper:'#d7e7ec')+
            (visible?frame(44,y,pics[q],n===q+1,.55)+caption(lines(148,y,clean(notes[q]),147,ink,14)):
              r(3,s=>l(31,y-11+11*s,165-20*s,y-11+11*s,grey,5))+d(199,y,14,paper)+t(199,y+5,'＋',blue,15)));
        })+r(3,i=>action(1,i,298,50+37*i,104,state[i],u===i,show?(u===+type?jade:rust):navy))+
          rail(0,n,0,2,148)+trial(2,j,opts,show,answer);
        const say=show||n===2?a+' '+z:n?a:'Listen for the evidence.';
        return [svg,say,(n===2?tip:'还有 '+(2-n)+' 行未读。')+'试记 '+state[u]+' · '+opts[j],
          judge(u===+type&&j===answer,why,'该说法属于“'+state[+type]+'”，可选 '+good+'。')];
      },'核对原话和记录');
  };
  report('english.pep-three-upper-fruit-choice',"从否定答语后找出真正喜欢的水果","1","likes bananas/提问与喜好分开记录。","Do you like bananas?","~No~. I like oranges.","Likes oranges","Likes bananas","No 回答原问题，I like 后才是喜欢的水果。","~banana orange",0);
  report('english.pep-three-upper-correction',"从 No 后的英语说明改正亲属猜测","2","the man is her uncle/对照称呼。","Is he your brother?","No. He's ~my uncle~.","Her uncle","Her brother","先排除兄弟，再确认叔伯。","boy*2 elder+boy",1);
  report('english.jieli5a-fruit-keep-the-questioned-item-with-a-negative-and-replacement',"拒绝一个选项后，另记明确的新偏好","1","wants melon/看拒绝的是哪一种。","Would you like some melon?","~No~, thanks. I like pears.","Likes pears","Wants melon","拒绝的是甜瓜，明确喜欢的是梨。","~melon pear",2);
  report('english.jieli5a-life-keep-a-negative-action-answer-apart-from-the-actual-activity',"把否定答复与后来指出的实际活动分开","1","is drawing now/只记录当前活动。","Are you drawing?","~No~. I'm reading comics.","Reading comics","Drawing comics","漫画在这里是读的对象。","art book+talk",3);
  report('english.jieli5a-rev2-reconstruct-the-activity-question-behind-a-negative-correction',"从否定和更正还原问过的动作","2","they are writing/注意复数主语。","Are they singing?","No, ~they're writing~.","They are writing.","They are singing.","Are 引出的唱歌猜测被否定，实际是两人在写字。","mic*2 write*2",4);
  report('english.jieli5b-direct-no-before-a-noun-and-no-as-a-short-answer',"读懂 no + 名词的「没有」，再与简短否定回答区别","1","bought a box/一个 no 后有名词，一个独立作答。","There are ~no~ pens in the box.","Did you buy a box? ~No~.","No pens. No purchase.","Bought an empty box.","没有笔和没有买盒子分别由两处 no 说明。","box+cross money+cross",5);
  report('english.jieli5b-facility-keep-an-explicit-no-separate-from-the-named-alternative',"从“没有这一项、另有一项”分别填写学校设施","0","has a pool/别把空白当作否定。","There is ~no gym~.","We have a playground.","Pool unknown","No pool","提到了体育馆和操场，没有谈到游泳池。","hall+cross day:ball+people",6);
  report('english.jieli5b-holiday-distinguish-did-not-visit-from-a-claim-the-place-does-not-exist',"从没去过该处与该处不存在之间作出区分","0","the zoo is closed/分开记录行动和场所状态。","Have you been to the zoo?","No, ~never~.","No visit","No zoo","没去过不能说明场所停业或不存在。","gate+fox no+ask",7);
  report('english.pep5b11-now-p51',"用否定后的补充句纠正动作猜测","2","the cat is resting/检查动作。","Is the cat running?","No. It's ~sleeping~.","Asleep","Running","后一句把奔跑的猜测改为睡觉。","~catRun ~catNap",8);
  report('english.report-confirmed-and-negative-facts-with-statements',"用肯定与否定陈述说清事实","1","boys are at home now/要保留时间限制。","The boys ~aren't~ at home now.","They're at school.","At school now","Never at home","否认此刻在家不能扩大为从不在家。","home+no school+friends",9);
  report('english.fj6b-wish-p46',"否定一种职业后补充另一种","2","wants to be a cook/记录职业打算。","A doctor? No.","I ~want to be a cook~.","Plans to be a cook","Already a doctor","未来打算不能记成已经从事的工作。","vet+cross idea+bowl",10);
  report('english.jieli6a-correct-a-wrong-sports-guess-with-the-current-event',"用英语先否定猜错的体育项目，再说明实际项目","1","they play tennis/两种运动名称不同。","Do they play tennis?","~No~, they play table tennis.","They play table tennis.","He plays tennis.","使用 they，并按更正记为乒乓球。","tennis ~pingPong",11);
  report('english.jieli6a-distinguish-absence-from-inaccessibility-in-a-story',"从英语故事中区分“没有”和“有却够不到”","2","chalk in cupboard/分开两个地点。","There's no chalk ~in class~.","It's ~in the cupboard~, too high up.","Chalk out of reach","No chalk anywhere","柜中有，但位置太高。教室里没有不等于各处都没有。","room:box+cross ~pantry",12);
  report('english.jieli6b-look-p2',"用否定回答排除近似颜色","1","shirt is all blue/核对完整颜色。","Is the shirt all blue?","~No~. It's blue and white.","Two colours","Blue only","答话否定的是纯蓝，保留蓝白两色。","~blueT ~whiteBlue",13);
  report('english.pep-seven-upper-distinct-corrected-guess',"根据英语文字稿的否定回答修正实物记录","1","this is a duck/注意两处指向。","A duck? ~No~, it's a goose.","The duck is in the pond.","Goose here, duck in pond","Duck here, goose in pond","先改正眼前的动物，随后交代鸭子的位置。","~goose lake:duck",14);
  report('english.pep7-clubs-distinguish-contradicted-and-unstated-vlog-claims',"用视频稿证据区分说反了与没有提到的说法","0","Dad filmed it/到场和拍摄是两件事。","I rehearsed ~with friends~.","Dad came to watch.","Filming unknown","Dad filmed it","独自排练与原话冲突，是否拍摄没有交代。","stage:friends stage:elder",15);
  const ordinal=n=>n+([11,12,13].includes(n%100)?'th':({1:'st',2:'nd',3:'rd'})[n%10]||'th');
  const form=n=>{
    const units=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth'];
    return n<10?units[n]:n<=13?['tenth','eleventh','twelfth','thirteenth'][n-10]:
      n<20?['fourteenth','fifteenth','sixteenth','seventeenth','eighteenth','nineteenth'][n-14]:n===20?'twentieth':n===30?'thirtieth':({2:'twenty-',3:'thirty-',6:'sixty-'})[Math.floor(n/10)]+units[n%10];
  };
  const ordinalScene=(id,title,place,names,findIt,ask,good,wrong,why,layout,k)=>{
    const [first,index]=place.split(':').map(Number),items=names.split('/'),answer=(ask.length+k)%2;
    const opts=two(answer,good,wrong),votes=[12,10,8,5];
    add(id,title,'拖黄点或点画面定位目标。点数字切换序数形式，留意名称和位置的区别。最后点下方切换答案。',[
      R('标记',first,first+3,first,'位'),C('写法',opts,k%2),C('标记形式',['数字','序数'])],
      (n,j,h,show)=>{
        const pics=pictures(layout),current=n-first,spoken=form(n);
        const svg=titleBar(clean(findIt))+r(4,q=>{
          const x=49+87*q,on=q===current,num=first+q,correct=q===index-1,c=on?(show?(correct?jade:rust):navy):blue;
          return tap(0,num,frame(x,60,pics[q],on,.65)+
            (k===3?b(x-31,75,votes[q]*5,6,teal,2):'')+
            txt(x,95,items[q]+(k===3?' '+votes[q]+'票':''),77,c,13))+
            tap(2,1-h,badge(x,110,h?ordinal(num):String(num),c,67));
        })+rail(0,n,first,first+3,138)+caption(txt(180,160,ask,335,ink,14))+trial(1,j,opts,show,answer,181);
        const voice=clean(findIt)+' You marked the '+spoken+(k===0||k===8?' day.':k===2?' birthday.':' position.');
        return [svg,voice,'标记在 '+items[current]+'。'+ordinal(n)+' · '+spoken+'。试选 '+opts[j],
          judge(current===index-1&&j===answer,why,'核对 '+items[index-1]+' · '+good+'。')+' '+ordinal(first+index-1)+' · '+form(first+index-1)];
      },'核对位置与写法');
  };
  ordinalScene('english.state-a-calendar-date-with-on-the-ordinal-of-month',"用 on the 加序数词和月份说明具体日期","19:4","Run/Art/Rest/Trip","Find the ~trip~ in May.","When is it?","On the 22nd of May.","On the 22th of May.","日期用 on，22 的序数形式以 nd 结尾。","run art sleep road:bus",0);
  ordinalScene('english.read-race-positions-from-ordinals',"用英文序数词核对比赛名次","1:2","No. 4/No. 9/No. 2/No. 3","Find runner ~No. 9~.","No. 9 came ___.","second","ninth","号码是身份，名次按终点记录。","run+@4 run+@9 run+@2 run+@3",1);
  ordinalScene('english.read-and-write-higher-english-ordinals-in-birthdays-and-sequences',"读写较大序数词并说明生日次数或序位","64:3","64 岁/65 岁/66 岁/67 岁","Find the ~66th~ birthday.","It's her ___ birthday.","sixty-sixth","sixtieth-six","复合序数只改变最后一个数词。","cake cake+star cake+heart cake+balloons",2);
  ordinalScene('english.bj-three-lower-find-the-third-place-cutoff-in-a-weekend-poll',"用英语报告周末活动前三项时核对第三名","1:3","Art/Swim/Run/Read","Find the last of the ~top three~.","Which activity is third?","Running","Reading","前三项以第三名为止。","art pool run book",3);
  ordinalScene('english.pep5b11-date-p36',"读懂某月第几个星期日的节日表达","1:2","May 2/May 9/May 16/May 23","Find the ~second Sunday~ in May.","Which date is it here?","May 9","May 2","这里的一个格代表一个星期日，第二个星期日不一定是二号。","day:@2 day:@9 day:@16 day:@23",4);
  ordinalScene('english.pep5b11-ordinal-p39',"用序数词给一组校园活动排序","1:4","Welcome/Game/Lunch/Show","Find the show.","The show is the ___ event.","fourth","four","说排列位置用 fourth。","wave chess bowl stage:mic",5);
  ordinalScene('english.pep5b11-ordinal-p44',"按数量与次序选择数词形式","1:3","A/B/C/D","Four cards. Mark ~C~.","C is the ___ of four cards.","third","three","four 是总数，third 是 C 的位置。","apple bear cat duck",6);
  ordinalScene('english.pep5b11-ordinal-p78',"从词表末段分辨相近的序数词","12:2","A/B/C/D","Find number ~thirteen~.","It is the ___ item.","thirteenth","thirtieth","13 对应 thirteenth，30 对应 thirtieth。","@A @B @C @D",7);
  ordinalScene('english.proofread-numeral-suffixes-in-english-ordinal-labels',"核对英文序数数字标记的末尾字母","10:2","Oct 10/Oct 11/Oct 12/Oct 13","Find ~October 11~.","Write the ordinal form.","11th","11st","11、12、13 的序数缩写都用 th。","@10+leaf @11+leaf @12+leaf @13+leaf",8);
  ordinalScene('english.jieli6a-separate-announcement-order-from-running-rank',"区分英文播报提到选手的先后与实际赛跑名次","1:3","Jin/Bo/Lee/Mo","Lee was mentioned ~first~. Find Lee.","Where did Lee finish?","Third.","First.","播报先提人名，成绩表才记录实际名次。","boy boy+cap girl boy+shirt",9);
  ordinalScene('english.match-athletics-rank-with-event-count-and-grade',"在英语赛果中分清比赛名次、获奖项目数和年级","1:2","Bo/Ira/May/Tai","Ira: Grade 8, three prizes. Find Ira.","Which place did Ira take here?","Second.","Third.","名次看行列，三个奖项与八年级不能用作名次。","girl medal*3 boy+bag girl+cap",10);
  ordinalScene('english.pep-seven-upper-distinct-ordinal-ending',"按参考表核对复合英语序数词的末位变化","20:2","Art/Trip/Run/Rest","Find ~Trip~.","It's our ___ activity.","twenty-first","twentieth-one","21 只把末位 one 换成 first。","art lake:boat day:run room:bed",11);
  ordinalScene('english.written-ordinal-rank-and-sequence',"按英文序数词定位列表和事件的顺序","1:4","Pack/Go/Draw/Share","Find the step ~after Draw~.","Which step is fourth?","Share","Draw","画画之后是分享，按顺序数到第四格。","bag road:go art talk",12);
  ordinalScene('english.yilin-seven-lower-distinct-compound-ordinal',"按英文序数词表拼写整十与复合序数","30:3","A/B/C/D","Find ~C~.","C is the ___ item.","thirty-second","thirtieth-two","32 用 thirty-second，整十的序数才用 thirtieth。","@A+flower @B+tree @C+cloud @D+moon",13);
  ordinalScene('english.pep-nine-upper-distinct-relay-result-update',"用英文接力解说区分暂时领先和裁判确认的胜者","1:1","Red/Blue/Gold/Green","Blue led early. Find the ~final winner~.","The judges' list is above. Who won?","Red","Blue","按裁判最终记录定位。中途领先不代表终点名次。","red+relay blue+relay sun+relay tree+relay",14);
  const agreement=(id,title,verbs,names,info,gap,good,miss,why,layout,k)=>{
    const [stem,single]=verbs.split('/'),subjects=names.split('/'),answer=(k+gap.length)%2,opts=two(answer,good,miss);
    const types=['肯定','否定','疑问'];
    add(id,title,'点图片切换主语，再点句式。先听画面里的例句，找出哪个词跟着主语变化。下面的新句有自己的主语，点最下方试选。',[
      C('主语',subjects,1),C('句式',types),C('填空',opts,k%2)],
      (i,h,j,show)=>{
        const pics=pictures(layout),subj=subjects[i],aux=i?'do':'does';
        const pieces=h===2?[cap(aux),subj,stem]:[subj,h?aux+"n't":i?stem:single,h?stem:''];
        const sentence=pieces.filter(Boolean).join(' ')+' '+info+(h===2?'?':'.');
        const svg=r(2,q=>{
          const x=92+176*q;
          return tap(0,q,card(x-84,4,168,55,q===i?ivory:paper,q===i?ochre:grey)+frame(x-45,31,pics[q],i===q,.59)+
            txt(x+31,35,subjects[q],94,ink,14));
        })+r(3,q=>action(1,q,64+116*q,79,108,types[q],h===q))+
          tap(1,(h+1)%3,card(7,99,346,31,navy,navy)+badge(49,114,pieces[h===2?0:1],i?blue:teal,76)+
            caption(txt(219,119,sentence,251,paper,14)))+
          caption(txt(180,152,gap,335,ink,14))+trial(2,j,opts,show,answer);
        return [svg,sentence,'变化落在 '+pieces[h===2?0:1]+' 上。下方另句试填 '+opts[j]+'。',
          judge(j===answer,why,'用 '+good+'。')+' '+gap.replace('___',good)];
      },'核对另句的动词');
  };
  agreement('english.present-simple-third-person-habit-report',"用一般现在时第三人称单数报告日常习惯","read/reads","Mia/Mia and Jo","at home","Every night, Mia ___ a story.","reads","read","Mia 是第三人称单数，肯定句用 reads。","books:girl books:friends",0);
  agreement('english.fltrp-wusi-six-upper-distinct-routines',"在英文早晨作息中随主语选择一般现在时动词形式","walk/walks","Jo/Jo and Li","to school","Jo and Li ___ to school.","walk","walks","两个人一起步行，主语是复数。","day:child+school day:friends+school",1);
  agreement('english.fltrp-wusi-seven-upper-distinct-timetable-future',"用一般现在时说明英语活动日程里的起止时间","start/starts","Class A/Classes A and B","at ten","The class ___ at eleven.","ends","end","日程中的一节课作主语，起止都按第三人称单数。","class+@A class+@A_B",2);
  agreement('english.kepu8-lower-future-time-trigger',"在未来时间从句中选择一般现在时","arrive/arrives","Lee/Lee and Ana","at noon","I'll call when Lee ___ tomorrow.","arrives","will arrive","将来时间从句用一般现在时，Lee 后动词变形。","day:child+#12 day:friends+#12",3);
  agreement('english.match-like-doing-to-person-and-activity',"在说兴趣时按人称选 like 或 likes 并保留活动","like/likes","Lin/Lin and Tai","painting","I like painting. Lin ___ it too.","likes","like","主语换成 Lin，保留原来的活动。","girl+art friends+art",4);
  agreement('english.pep-four-upper-original-friend-s',"主语从 I 换成 my friend 时改写动作词","play/plays","May/May and Bo","chess","I play. My friend ___ too.","plays","play","单个朋友是第三人称单数。","boy+chess friends+chess",5);
  agreement('english.jieli5a-fruit-report-a-classmate-preference-with-matching-subject-and-verb',"将访谈的 I like 改为人名加 likes 并保留来源","like/likes","Ben/Ben and Max","swimming","Ben says, “I like it.” Ben ___ it.","likes","like","转述时主语从 I 换成 Ben。","pool+boy pool+friends",6);
  agreement('english.jieli5a-time-use-has-goes-and-gets-up-with-their-matching-daily-events',"用 has、goes to 和 gets up 表达不同的一日动作","get/gets","Ann/Ann and Li","up early","Ann ___ breakfast, then goes out.","has","have","依次是 gets up、has breakfast、goes out。","room:child+sun room:friends+sun",7);
  agreement('english.fltrp-seven-upper-distinct-does-base',"在英语一般现在时否定与问句中用助动词承接人称变化","run/runs","Al/Al and Bo","every day","Does Al ___ every day?","run","runs","does 已经体现人称，后面还原为 run。","run run*2",8);
  agreement('english.fltrp-seven-upper-distinct-partner-hobby',"把英语同伴爱好记录准确改写成第三人称","enjoy/enjoys","Ada/Ada and Lin","skating","Ada ___ skating with Lin.","enjoys","enjoy","with Lin 说明和谁一起，主语仍是 Ada。","winter:girl+skate winter:friends+skate",9);
  agreement('english.fltrp-seven-upper-distinct-third-ending',"根据词尾和主语写出英语动词第三人称单数","watch/watches","Lee/Lee and Jo","TV after school","Lee ___ the news at six.","watches","watchs","watch 在此用 -es。","room:boy+screen room:friends+screen",10);
  agreement('english.pep-seven-upper-distinct-does-reset',"把第三人称英语陈述改成问句和否定句","write/writes","Fay/Fay and Bo","at home","Fay doesn't ___ at school.","write","writes","否定句由 does 承担变化，write 用原形。","desk:girl+write desk:friends+write",11);
  agreement('english.present-simple-for-a-published-timetable',"用一般现在时转述已公布的未来日程","leave/leaves","Bus A/Buses A and B","at six","Bus A ___ at six tomorrow.","leaves","leave","按公布班次叙述，主语是单数。","road:bus+@A road:bus*2",12);
  agreement('english.yilin-seven-upper-distinct-hobby-subject',"给英语爱好表中单人和多人选配一般现在时动词","collect/collects","Jo/Jo and Ben","stamps","Both friends ___ stamps.","collect","collects","both friends 是复数。","boy+stamp friends+stamp",13);
  agreement('english.yilin-seven-upper-distinct-spelling-third',"看词尾前一个字母选择英语第三人称单数的拼写","study/studies","Mei/Mei and Jin","English","Mei ___ but her friend plays.","studies","studys","辅音字母加 y，变 y 为 i 加 es。play 中 y 前是元音字母。","desk:girl+english desk:friends+english",14);
  // Keep each verified sentence intact when presenting editable trials.
  const sandwich=shape('M-29 14L-23-14H24L29 14Z','#eabf82')+l(-24,3,24,3,'#5d9852',4)+l(-24,10,24,10,'#ce5038',3);
  const thunder=cloud(-3,-10,1.7)+shape('M0-11L-13 7H-3L-7 23 13 0H4L10-11Z',gold);
  const poster=(value)=>box(-31,-23,62,46,ivory)+at(-10,4,prop.tree,.57)+at(13,-7,value?prop.moon:prop.sun,.54);
  Object.assign(photos,{
    lunch:sandwich,thunder,similar:poster(false),distinct:poster(true),
    crowd10:r(10,i=>person(-30+15*(i%5),i<5?-1:25,i%2?blue:teal,.56)),
    pause:picture(prop.mic,prop.cross),sing:picture(prop.go,prop.mic),speech:picture(prop.mic,prop.sound),
    action:at(-16,4,prop.girl)+at(16,9,prop.book,.68),head:at(0,4,prop.girl,1.32)+at(0,-21,prop.ask,.45),
    gift:picture(prop.heart,prop.school),start:picture(prop.right,prop.flag),tidy:picture(prop.box,prop.book),
    pattern:picture(prop.glass,prop.pattern),mission:picture(prop.arrow,prop.open),sound:picture(prop.sound,prop.code),
    markA:picture(prop.idea,prop.letter),contact:picture(prop.phone,prop.right)
  });
  const gapScene=(id,title,kind,fragments,roles,hints,why,layout,k,sampleA,sampleB)=>{
    const terms=fragments.split('/'),labels=roles.split('/'),notes=hints.split('/'),samples=[sampleA,sampleB];
    const pieces=samples.map((s,j)=>s.split(terms[j]));
    if(pieces.some(p=>p.length!==2))throw Error(id+' sentence gap');
    const connectors=kind==='bridge'||kind==='clause',wordForm=kind==='inflect';
    const field={frame:'句式',inflect:'词形',bridge:'连接处',clause:'从句'}[kind];
    add(id,title,'点图选情境，拖黄点或点底部词块试拼。点中间的提示条查语义和结构。“听英文”始终朗读该图对应的示范句。',[
      C('情境',labels,k%2),R(field,0,2,0,'号'),C('支架',['先试拼','提示','看结构'],1)],
      (i,n,h,show)=>{
        const art=pictures(layout),[before,after]=pieces[i],right=i===n-1,pick=n?terms[n-1]:'____';
        const clue=[field+' · '+labels[i],notes[i],(before.trim().split(' ').at(-1)||'句首')+' → '+notes[i]+' → '+(after.trim().split(' ')[0]||'句末')][h];
        const color=show?right?jade:rust:navy;
        let svg=r(2,q=>{
          const on=q===i,x=91+178*q,col=on?teal:blue;
          if(connectors)return tap(0,q,card(x-83,3,166,68,on?ivory:paper,on?ochre:grey)+
            frame(x-36,37,art[q],on,.75)+txt(x+46,34,labels[q],72,col,14)+arrow(x+46,51,col));
          if(wordForm)return tap(0,q,frame(x,30,art[q],on,.7)+badge(x,61,labels[q],col,147)+
            d(x-61,25,11,col)+t(x-61,29,q?'B':'A',paper,12));
          return tap(0,q,card(x-83,3,166,70,on?mint:paper,col)+frame(x-40,36,art[q],on,.67)+
            b(x+3,14,75,45,col,7)+shape('M'+(x+6)+' 43l-8 6h12Z',col,col)+
            txt(x+40,41,labels[q],69,paper,13));
        });
        const x=91+178*i;
        if(connectors)svg+=l(64,76,296,76,grey,2)+d(x,76,4,jade);
        svg+=tap(2,(h+1)%3,card(7,79,346,27,[paper,ivory,mint][h])+txt(180,97,clue,331,ink,14))+
          tap(1,(n+1)%3,badge(36,124,show?'示范':'试拼',color,55)+
            caption(lines(206,121,show?samples[i]:before+pick+after,281,ink,14)))+
          rail(1,n,0,2,150,64,296)+r(2,q=>tap(1,q+1,caption(tab(91+178*q,181,169,terms[q],q===n-1,14))));
        const trial='图 '+(i+1)+'，'+labels[i]+'。'+(n?'试选 '+pick+'。':'选下方的词块试拼。');
        return [svg,samples[i],trial,judge(right,why,'图 '+(i+1)+' 用 '+terms[i]+'。')+' '+samples[i]];
      },'核对试拼');
  };
  gapScene('english.fltrp-eight-lower-distinct-known-as',"用 be known as 核对英语文化称谓与实体","bridge","as/for","地方称号/有名的事物","the City of Trees 是称号/its parks 是特色","known as 后面接称号，known for 后面接出名的原因。","town+tree park:tree",0,"It is known as the City of Trees.","It is known for its parks.");
  gapScene('english.fltrp-eight-upper-distinct-above-all',"用 above all 辨认英语寄语中最强调的一点","bridge","Above all/Also","首要提醒/再加一项","强调最重要的一点/补充并列信息","above all 有主次之分。also 添加另一条信息。","heart clock",1,"Above all, be kind.","Also, be on time.");
  gapScene('english.fltrp-seven-lower-distinct-proud-of',"用英语区分为谁自豪与以做某事为荣","bridge","of/to","自豪的对象/自豪的行动","my team 是名词短语/finish 是动作原形","proud of 后接名词或动名词，proud to 后接动词原形。","team+star flag+ok",2,"I am proud of my team.","I am proud to finish the task.");
  gapScene('english.fltrp-wusi-eight-upper-distinct-how-or-more',"在英语科技说明中区分 this way 与 what’s more 的段落作用","bridge","This way/What’s more","由做法推出/再说优点","说明这样做有什么后果/在前一个好处上追加信息","This way 回指做法。What’s more 在此补充另一项优点。","clock+ok coin+minus",3,"This way, we save time.","What’s more, it costs less.");
  gapScene('english.fltrp-wusi-eight-upper-distinct-question-link',"辨认英语 question 和 answer 引出话题时的介词搭配","bridge","about/to","问题话题/答案归属","rain 是话题/question 是答案对应的问题","a question about rain 是关于雨的问题，the answer to 是对某个问题的答案。","rain:ask ask+idea",4,"A question about rain","The answer to the question");
  gapScene('english.fltrp-wusi-six-lower-distinct-time-linker',"从英文注释辨认 before long 与 long before 的时间差别","bridge","Before long/long before","不久以后/公园开放以前","很快发生的下一件事/以公园开放为参照","Before long 写接下来很快发生的事。long before the park opened 说明修桥早得多。","park:gate day:bridge",5,"Before long, the park opened.","The bridge was built long before the park opened.");
  gapScene('english.frame-an-english-event-with-happen-in-or-hit-a-place',"用英语说明事情在哪里发生，或影响了哪个地方","bridge","happened in/hit","发生地点/影响对象","发生在某地/猛烈影响某地","happen 在这里不直接带地点宾语，要用 in。hit 可以直接接地名。","rain:town ~storm",6,"The storm happened in Maytown.","The storm hit Maytown.");
  gapScene('english.it-adjective-of-evaluates-person-for-evaluates-task',"区分 It is … of 与 for 在人物评价中的所指","bridge","of/for","评价人/评价难度","kind 在评人的品格/easy 在评事情的难度","It is kind of you 说明你很友善。It is easy for you 说明这对你来说容易。","palm+heart child+ok",7,"It is kind of you to help.","It is easy for you to help.");
  gapScene('english.jieli4-vocab-match-gym-and-playground-to-indoor-and-outdoor-school-sport-settings',"从校图标牌分清 gym 与 playground","bridge","in/on","室内活动/室外场地","gym 当作空间/playground 当作活动场地","例句用 in the gym 和 on the playground。其他语境中场地介词可能不同。","room:ball day:run",8,"We are in the gym.","We are on the playground.");
  gapScene('english.jieli4-vocab-read-next-as-coming-immediately-after-in-a-sequence',"区分 next 表示接下来和 next to 表示紧邻","bridge","Next/next to","下一步/紧邻","句首衔接动作/在名词前表示位置","Next 单独使用可以说明顺序。next to 后接参照物。","door child+door",9,"Next, close the door.","Stand next to the door.");
  gapScene('english.jieli5b-lex-choose-by-the-way-or-on-the-way-home-from-the-function-of-the-sentence',"用上下文区分 by the way 与 on the way home","bridge","By the way/on the way","插入新话题/路上相遇","谈话中顺便问候/往家走的途中","by the way 用于转移话题。on the way home 表示在回家路上。","talk+ask road:friends",10,"By the way, how is Jo?","I met Jo on the way home.");
  gapScene('english.jieli6b-tool-p9',"用 with 交代画图所用工具","bridge","a tree/with a pencil","画面内容/绘画工具","动词直接接所画对象/工具前加介词","draw a tree 画的是树。draw with a pencil 用铅笔画。","art+tree palm+pencil",11,"I draw a tree.","I draw with a pencil.");
  gapScene('english.kepu8-lower-agree-on-shared-plan',"从 agree on 识别共同确定的方案","bridge","on/with","共同定时间/支持同伴","a date 是共同选定的内容/Mia 是持有看法的人","agree on 引出共同确定的事项，agree with 可以引出认同的那个人。","note+ok girl+ok",12,"We agreed on a date.","We agreed with Mia.");
  gapScene('english.kepu8-lower-search-location-versus-object',"分清 search 的搜寻范围与目标","bridge","the garden/for a key","搜查范围/搜寻目标","哪里被搜查/寻找的物品是什么","search a place 说明搜查的范围，search for a thing 说明要找的东西。","park:glass glass+key",13,"We searched the garden.","We searched for a key.");
  gapScene('english.pep-four-lower-original-time-for-or-to',"区分 time for 后的活动名和 time to 后的动作","bridge","for/to","午餐时间/该吃饭了","lunch 是活动名称/eat 是动词原形","time for 后接名词，time to 后接动词原形。","#12+bowl rice+spoon",14,"It is time for lunch.","It is time to eat.");
  gapScene('english.pep-seven-lower-distinct-work-links',"看英语词表中的介词和副词辨别 work on、work out","bridge","work on/work out","改进动作/在体育馆锻炼","后接要练习的项目/结合健身场景理解","work on 后接正在改进的项目。在体育馆的语境里，work out 可指锻炼，与解出题目的 work out 不同。","day:jump room:run",15,"I work on my jump.","We work out in the gym.");
  gapScene('english.pep-seven-upper-distinct-like-similar',"用英语词表里的介词搭配描述相似和差异","bridge","similar to/different from","总体相似/找出差异","对比图中相同的树/留意树旁多出的鸟","similar to 表示相似，different from 表示有差别。两幅图很像，仍能指出不同的细节。","day:tree day:tree+bird",16,"My picture is similar to yours.","Yours is different from mine.");
  gapScene('english.pep-seven-upper-distinct-near-next',"识别以 next 开头的英语时间和位置短语","bridge","next/next to","下周/坐在旁边","week 是时间单位/me 是位置参照","next week 表示下周。next to me 表示紧挨着我。","note+bus chair*2",17,"We leave next week.","Sit next to me.");
  gapScene('english.sh9-great-choose-with-in-mind-or-in-addition-to-by-the-relation-between-two-facts',"按语意用 with…in mind 或 in addition to","bridge","With young readers in mind/In addition to words","考虑读者/增加形式","说明心里考虑谁/说明文字之外还增加了什么","with ... in mind 引出考虑的对象，in addition to 引出已有内容。","child+art note+art",18,"With young readers in mind, I used pictures.","In addition to words, I used pictures.");
  gapScene('english.time-for-noun-time-to-action',"用 It's time for 和 It's time to 说明接下来该做什么","bridge","for/to","晚餐/吃东西","后接名词 dinner/后接动词 eat","到吃晚餐的时候了可以用 time for dinner，也可以从动作说 time to eat。","dusk:rice dusk:spoon",19,"It’s time for dinner.","It’s time to eat.");
  gapScene('english.yilin-eight-lower-remind-pair',"用 remind 后的不同搭配区分提醒与唤起回忆","bridge","to/of","将要做的事/联想到家乡","后面是 bring/后面是 home","remind sb to do 提醒某人做事，remind sb of 使某人想起人或事物。","bell+ball mic+home",20,"Remind me to bring the ball.","This song reminds me of home.");
  gapScene('english.yilin-seven-lower-distinct-hand-made',"分辨英文工艺说明中的材料和制作方式","bridge","of/by","制作材料/制作方式","说明还能看出的材料/说明是手工做的","made of 指材料。made by hand 是手工制作。","desk:paper desk:palm",21,"It is made of paper.","It is made by hand.");
  gapScene('english.bnu-nine-upper-choose-where-or-which-by-the-gap-after-a-place',"地点名词后依据英语从句缺少的成分选择 where 或 which","clause","where/which","见面地点/参观对象","we met 已说明见面，缺地点/we visited 还缺参观对象","把 the park 还原回去。met in the park 需要地点，visited the park 直接接宾语。","park:friends park:girl",22,"This is the park where we met.","This is the park which we visited.");
  gapScene('english.beijing-six-lower-answer-a-nurse-with-the-symptom-asked-about',"在英语问诊角色卡上选对 I have 和 My … hurts","frame","I have a headache/My head hurts","从人说起/从头部说起","人加 have 和不适名称/部位作主语再说疼痛","I have 后面接名词短语。My head 作主语时，单数动词用 hurts。","girl+sad ~head",23,"I have a headache.","My head hurts.");
  gapScene('english.contrast-initial-and-postverb-it-in-evaluations',"比较 It is easy 与 I find it easy 中 it 的位置和作用","frame","It is/I find it","说明难度/个人判断","it 在句首/it 在 find 之后","两句话评价的都是读图。后一句还说明是谁这样看。","map+ok child+map",24,"It is easy to read the map.","I find it easy to read the map.");
  gapScene('english.distinguish-english-career-roles-with-want-to-be-from-actions-with-want-to',"区分 want to be 加职业与 want to 加动作的英语愿望表达","frame","be/draw","将来职业/想做的事","artist 是一种身份/picture 是创作的对象","want to 后接动词原形。表达身份要用 be，具体动作可以直接用 draw。","girl+art art+photo",25,"I want to be an artist.","I want to draw a picture.");
  gapScene('english.fltrp-eight-lower-distinct-afraid-reply',"辨别英语 I'm afraid 引出委婉坏消息与表示害怕的用法","frame","our trip has been cancelled/of thunder","委婉通知/真的害怕","后面交代一件坏消息/后面跟害怕的对象","I’m afraid 后可接完整的消息。afraid of 后的名词说出害怕什么。","bus+cross ~thunder",26,"I’m afraid our trip has been cancelled.","I’m afraid of thunder.");
  gapScene('english.fltrp-nine-upper-distinct-benefit-flow',"用 benefit 和 benefit from 分清英语环境说明中的受益方向","frame","benefits/benefit from","从项目讲/从受益者讲","项目提供好处/当地家庭得到好处","从项目到家庭，受益方向不变。家庭作主语时用 benefit from。","tree+home family+tree",27,"The project benefits local families.","Local families benefit from the project.");
  gapScene('english.fltrp-wusi-eight-upper-distinct-communication-partner',"为英语交际动词补上合适的对象和内容","frame","Tell/Say","先指听者/先说内容","紧接 Mia/先接 hello，再引出听者","tell sb sth 先交代告诉谁，say sth to sb 先交代说什么。","talk+girl girl+wave",28,"Tell Mia the news.","Say hello to Mia.");
  gapScene('english.fltrp-wusi-six-upper-distinct-sharing',"从英文 share 结构识别共同使用的物品和伙伴","frame","a desk/it with Mia","说物品/说伙伴","share 后先接物品/用 it 代桌子，再说明同伴","share sth 说明共用的东西。share sth with sb 还说明了和谁共用。","desk:people desk:girl+desk",29,"We share a desk.","I share it with Mia.");
  gapScene('english.good-read-trace-the-direction-of-an-adaptation-credit',"用 base 和 based on 找出英语改编说明的来源方向","frame","is the basis for/is based on","书的来源/戏剧的来源","从地方故事到书/从书到戏剧","basis 是名词，based on 说明依据。串起两句就是地方故事、书、戏剧。","town+book stage:book",30,"A tale is the basis for a book.","The play is based on the book.");
  gapScene('english.jieli4-vocab-distinguish-tell-as-an-action-and-story-as-the-content',"读 tell a story 时分清讲述动作和故事内容","frame","Tell a/A funny","要求讲述/描述故事","祈使句从动词开始/名词前加说明特点的词","tell a story 表示讲故事，a funny story 整体是名词短语。","talk+book happy+book",31,"Tell a story.","A funny story");
  gapScene('english.jieli5a-appendix-tell-sure-as-agreement-from-sure-as-certainty',"从回合位置区分 sure 表同意或确定","frame","Sure/I am sure","答应帮忙/表达确信","简短回应请求/后面接自己确定的内容","Sure 可独立作肯定回应。I am sure 后面说明确信的事情。","palm+ok @Tue+ok",32,"Sure, I can help.","I am sure it was Tuesday.");
  gapScene('english.jieli5a-jobs-distinguish-a-family-identity-answer-from-a-job-answer',"区分 Who 问人物身份与 What does … do 问职业","frame","Who/What","询问身份/询问工作","她是我的阿姨/她是一位作家","Who is that woman? 可以回答 She is my aunt. 这里 What does she do? 可回答 She is a writer.","family+girl girl+write",33,"Who is that woman?","What does she do?");
  gapScene('english.jieli5a-weekend-pick-go-swimming-or-go-to-the-cinema-from-the-purpose',"区分 go swimming 的活动与 go to the cinema 的目的地","frame","swimming/to the cinema","去游泳/去影院","go 后接运动的动名词/去某个场所要指出目的地","go swimming 用动名词表示活动。go to 后跟地点。","pool screen+film",34,"Let’s go swimming.","Let’s go to the cinema.");
  gapScene('english.jieli5b-combined-art-and-chinese-as-distinct-classes',"用 art 与 Chinese 分开标美术课和中文课","frame","It’s time for/We have","课程要开始/今天的日程","现在到了该上课的时间/说明今天有这门课","It’s time for 后接当前活动。We have ... today 说明当天有课，未必现在开始。","#9+art @Mon+book",35,"It’s time for Art.","We have Chinese today.");
  gapScene('english.jieli5b-lex-choose-learn-for-gaining-a-skill-and-know-for-information-already-held',"用 learn 表示正在获得知识，用 know 表示已经知道","frame","I’m learning to/I know how to","学游泳/已经会游","还在学习过程中/掌握了方法","learning to 做某事说明仍在学，know how to 指已经知道怎么做。","pool+ask pool+ok",36,"I’m learning to swim.","I know how to swim.");
  gapScene('english.jieli5b-lex-separate-a-printed-sign-from-the-rule-it-communicates',"用 sign 指标牌，用 rule 指标牌传达的规定","frame","a sign/The rule","看到的物品/要遵守的事","墙上出现的实体/标牌写的行为要求","sign 是标识，rule 是它传达的规定。","wall+sign no+sound",37,"There is a sign on the wall.","The rule is to keep quiet.");
  gapScene('english.jieli5b-lex-tell-a-letter-greeting-from-the-exclamation-oh-dear',"用位置与标点区分 Dear 称呼和 Oh dear 感叹","frame","Dear/Oh dear","写信开头/发现迟到","接收信人姓名/单独感叹","Dear 加姓名用于称呼。Oh dear! 独立表达惊讶、担心或懊恼。","letter+@Kim clock+sad",38,"Dear Kim,","Oh dear! I’m late.");
  gapScene('english.kepu8-lower-exclamation-verb-degree',"分清 how 感叹的程度与 what 引出的名词","frame","How/What","突出聪明/突出女孩","clever 后面直接接主语 she/a clever girl 是名词短语","How 加形容词，再接主语和动词。What 引出含形容词的名词短语。","idea+star girl+idea",39,"How clever she is!","What a clever girl!");
  gapScene('english.pep-starting-line-g2l-separate-a-lets-invitation-from-a-speakers-i-want-choice',"区分 Let’s 邀大家一起做和 I want to 说自己想做","frame","Let’s/I want to","邀请同行/个人意愿","和对方一起做/表达我想做的事","Let’s 加动词原形发出共同做事的建议。I want to 说出个人愿望。","friends+boat girl+boat",40,"Let’s draw a boat.","I want to draw a boat.");
  gapScene('english.pep-three-lower-distinct-eat-drink',"根据英文用餐动作区分吃的食物和喝的饮品","frame","Eat/Drink","鸡蛋/牛奶","吃东西/喝饮品","看宾语。鸡蛋用 eat，牛奶用 drink。","egg milk",41,"Eat an egg.","Drink some milk.");
  gapScene('english.separate-an-ongoing-interest-from-would-love-to-in-a-club-email',"在英文入社邮件里区分 I love doing 和 I’d love to do","frame","I love/I’d love to","平时爱好/这次意愿","drawing 是经常做的事/join 针对眼前的机会","love doing 可以表达爱好。I’d love to 在此表达对邀请的积极回应。","heart+art class+art",42,"I love drawing.","I’d love to join the art club.");
  gapScene('english.sh8-appendix-read-up-to-as-capacity-or-responsibility-by-its-complement',"按数量和人名理解 up to 的不同用法","frame","up to ten people/up to you","人数上限/决定权","数字说明最多容纳几人/人说明谁来决定","up to 加数量表示至多。be up to sb 表示由某人决定。","~crowd10 palm+fork",43,"The room holds up to ten people.","The choice is up to you.");
  gapScene('english.yilin-eight-lower-found-family',"用语境辨认 found 表示创立还是找到","frame","found a club/found my bag","打算创立/已经找到","plan to 之后是原形/发生在过去的寻找结果","found 可作创立的动词原形，也可作 find 的过去式。先检查前面的句式。","idea+people bag+glass",44,"They plan to found a club.","They found my bag.");
  gapScene('english.yilin-eight-upper-distinct-better-not',"核对英语建议结构中 had better 的否定词位置","frame","take/not take","应该带/不建议带","肯定形式后用动词原形/否定词放在动词原形前","had better 后不加 to。表示建议不要做时，用 had better not 加动词原形。","bag+ok bag+cross",45,"You’d better take it.","You’d better not take it.");
  gapScene('english.distinguish-an-experiencer-from-a-cause-in-ed-and-ing-adjectives',"按感受者和引发感受的一方选择 -ed 或 -ing 形容词","inflect","interesting/interested","说游戏/说自己","是什么引起兴趣/谁对它感兴趣","-ing 描述带来感受的事物，-ed 描述体验到感受的人。","chess+star boy+chess",46,"The game is interesting.","I am interested in the game.");
  gapScene('english.fltrp-eight-lower-distinct-cannot-help',"区别英语 can't help doing 和 help someone do 的含义","inflect","smiling/Mia carry books","忍不住/伸手帮忙","情不自禁地做某事/后面接被帮助的人和动作","can’t help doing 表示忍不住做，help sb do 是帮某人做。","happy girl+book",47,"I can’t help smiling.","I help Mia carry books.");
  gapScene('english.fltrp-seven-upper-distinct-root-family',"按英语句中位置区分 decide 和 decision","inflect","decide/make a decision","直接表达/使用名词","一个动词说明决定/需要用 make 搭配名词","decide 是动词，decision 是名词，常见表达是 make a decision。","fork+go fork+note",48,"We decide to leave.","We make a decision.");
  gapScene('english.fltrp-seven-upper-distinct-stop-purpose',"比较英语 stop doing 和 stop to do 所指的动作","inflect","taking/to take","停止拍摄/停下来拍摄","原来就在拍摄/走着走着停下拍照","stop doing 表示停止当前活动。stop to do 是停下原来的事去做另一件事。","camera+cross go+camera",49,"We stopped taking photos.","We stopped to take photos.");
  gapScene('english.fltrp-wusi-seven-upper-distinct-past-in-progress',"按英文叙述中的过去时刻选择 was 或 were 和进行中的动作","inflect","was/were","一人书写/多人歌唱","She 是第三人称单数/They 是复数主语","过去进行时用 was 或 were 加现在分词。先看主语的单复数。","girl+write stage:friends",50,"She was writing.","They were singing.");
  gapScene('english.fltrp-wusi-six-lower-distinct-cannot-help',"区分英语 can't help 后接动作和帮助别人的含义","inflect","laughing/him tidy up","忍不住笑/帮忙整理","不是有意为之/有人接受帮助","can’t help 后接动名词表示忍不住。help him 后接动词原形表示帮他做。","happy+talk ~tidy",51,"I can’t help laughing.","I help him tidy up.");
  gapScene('english.jieli6b-look-p29',"分清手持物与穿戴物的动词","inflect","holding/wearing","手里拿着/头上戴着","物品由手拿着/物品穿戴在身上","holding 强调手持，wearing 表示穿着或戴着的状态。","~action faceCap",52,"She is holding a book.","She is wearing a hat.");
  gapScene('english.kepu8-lower-poet-versus-playwright',"依作品类别区分 poet 和 playwright","inflect","poet/playwright","创作诗歌/创作戏剧","作品是 poem/作品是 play","先把作品词圈出来，poet 是诗人，playwright 是剧作家。","pen+paper stage:pen",53,"The poet wrote a poem.","The playwright wrote a play.");
  gapScene('english.kepu8-lower-translate-versus-translation',"分辨 translate 的动作与 translation 的成果","inflect","translate/translation","请求翻译/查看成果","Please 后接动作原形/my 后面接名词","translate 是动词，translation 是名词，在这里指已经译好的文字。","english+note pages+glass",54,"Please translate the note.","Read my translation.");
  gapScene('english.pep7-clubs-read-even-as-emphasis-within-an-ability-list',"读出 even 在英语能力列表突出哪一项","inflect","sing/skate","唱歌是惊喜/滑冰是惊喜","前面说了会跳舞/前面说了会游泳","even 后面是超出听者预期的那项能力，不能只看句子里的第一个动作。","stage:mic pool+skate",55,"I can dance and even sing.","I can swim and even skate.");
  gapScene('english.sh8-body-choose-ed-or-ing-for-a-person-by-checking-their-role-in-a-reaction',"按谁引发感受和谁体验感受选择 -ed 或 -ing","inflect","exciting/excited","消息/听众","消息引发兴奋/我们体验到兴奋","说明原因事物用 exciting，说明人的感受用 excited。","radio+star happy*2",56,"The news was exciting.","We were excited.");
  gapScene('english.she-eight-lower-distinct-invention-discovery',"用英语动词区分发现已有现象与创造新物品","inflect","discovered/invented","已有图案/新灯具","画里本来就有图案/以前没有这种灯","discover 强调发现原本存在的事物，invent 强调设计创造。","~pattern tool+lamp",57,"We discovered a pattern in the picture.","We invented a new lamp.");
  gapScene('english.yilin-eight-lower-effect-affect',"从环保单元词表分清 affect 和 effect 的句法位置","inflect","affect/an effect","影响工作/产生影响","can 后直接接动作/has 后面接一个名词短语","affect 是动词。an effect 是名词短语，后面可用 on 指出对象。","sound+desk sound+friends",58,"Noise can affect our work.","Noise has an effect on us.");
  gapScene('english.yilin-eight-lower-managed',"用 managed to 区别实际完成与仅仅尝试","inflect","tried/managed","尝试看/终于成功","不知道门有没有打开/已经把门打开了","try to 只说努力过，manage to 明确表示最后做到了。","door+ask open+ok",59,"I tried to open the door.","I managed to open the door.");
  gapScene('english.yilin-eight-lower-pairs-adverbs',"区分 polite 与 politely 在礼仪例句中的位置","inflect","polite/politely","修饰答复/修饰作答","reply 是名词/replied 是动词","polite 是形容词，放在名词 reply 前。politely 是副词，说明 replied 的方式。","letter+heart talk+heart",60,"He gave a polite reply.","He replied politely.");
  gapScene('english.yilin-eight-upper-distinct-as-possible',"在英语学习建议里区分尽可能常做和尽可能快做","inflect","often/soon","增加频率/缩短等待","争取多次练习/争取尽早回复","as often as possible 表示尽可能频繁。as soon as possible 表示尽快。","clock*3 letter+fast",61,"Practise as often as possible.","Reply as soon as possible.");
  gapScene('english.yilin-eight-upper-distinct-word-family-stress',"借英语词表区分 pronounce 与 pronunciation 的拼写和功能","inflect","pronounce/pronunciation","询问怎么读/核对读音","do you 后面需要动词原形/the 后面需要名词","pronounce 是动词，pronunciation 是名词，词干拼写也有变化。","ask+sound ~sound",62,"How do you pronounce it?","Check the pronunciation.");
  gapScene('english.yilin-seven-upper-distinct-length-last',"借英语节日词表辨认 last 作动词和限定词的用法","inflect","lasts/last","演出时长/最后一场","主语是单数的 show/the 和 show 之间修饰名词","lasts 是动词，说明持续时间。the last show 里的 last 是形容词。","stage:#1 stage:ticket",63,"The show lasts an hour.","We went to the last show.");
  return labs;
})();
