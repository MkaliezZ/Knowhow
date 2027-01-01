// Each exercise pairs its own short text with a hand-set scene.
// The sketches are shared with the illustrated English notebook in R886.
const reading887Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 reading887');
  const {prop,back,sketch,frames,frame,txt,caption,titleBar,tab,lines,shape,draw,box,round,pill,note,face,cloud,person,kid,group,clock,book,tree,dimension,grid,dial}=readingArt886;
  const grey='#a8c7c5',pink='#ffe0cc',rust='#a54a39',violet='#65498c',navy='#243d59',night='#294761';
  const clean=s=>s.replaceAll('~','');
  const cue=s=>s.split('~').filter((_,i)=>i%2).join(' … ')||s;
  const button=(j,k,x,y,w,s,active,c=jade)=>tap(j,k,b(x-w/2,y-16,w,32,active?c:paper,7,active?c:grey)+txt(x,y+5,s,w-8,active?paper:ink,14));
  const add=(id,title,task,controls,render,label='核对依据')=>{
    if(labs[id])throw Error('Duplicate '+id);
    lab(id,title,'reading-887-'+id.slice(8),task,controls,label,(v,show)=>{
      const [img,voice,summary,check]=render(...v,show);
      return [img,clean(voice)+'\n'+summary,check];
    });
    if(labs[id])englishPlayback880(labs[id],controls[0]);
  };
  const picture=(x,y,art,on,size=.84)=>frame(x,y,art,on,size);
  const noMark=(s,mark)=>mark?cue(s):clean(s);
  const page=(x,y,w,h,c=paper)=>b(x,y,w,h,c,8,grey,1.2);
  const seqs=['ABC','ACB','BAC','BCA','CAB','CBA'].map(s=>[...s].map(ch=>'ABC'.indexOf(ch)));
  const two=(k,left,right)=>k?[right,left]:[left,right];
  const tie=(m,n)=>m===n?'匹配。':'请再核对。';
  const link=(a,z,y1,y2,c=teal)=>draw('M'+a+' '+y1+'C'+a+' '+(y1+14)+' '+z+' '+(y2-14)+' '+z+' '+y2,c,3);
  // Local-only drafts. Nothing is put into the graded response or storage.
  const draft=(id,goal,mail=false)=>{
    const entry=labs[id];
    if(!entry)return;
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const node=(tag,s)=>{const el=document.createElement(tag);el.textContent=s;return el};
      const form=node('details',''),preview=node('p','');
      form.className='my-evidence';
      form.append(node('summary',mail?'试写一封回信':'写下我的证据与下一步'),node('p',goal+' · 离开本题或复位即清空。'));
      const update=()=>{
        const words=inputs.map(input=>input.value.trim());
        preview.textContent=words.every(Boolean)?words.join(mail?'\n':' '):'已填 '+words.filter(Boolean).length+' / 3 项';
      };
      const inputs=(mail?['称呼','正文','落款']:['完成的事','可核对的证据','下一步']).map((s,j)=>{
        const wrap=node('label',s),input=node('input','');
        input.autocomplete='off';input.maxLength=120;input.spellcheck=false;
        input.placeholder=(mail?['Dear …','Thank you for …','From …']:['I tried …','I can show …','Next time …'])[j];
        input.addEventListener('input',update);wrap.append(input);form.append(wrap);return input;
      });
      preview.setAttribute('aria-live','polite');
      const clear=node('button','清空草稿');
      clear.type='button';
      clear.onclick=()=>{inputs.forEach(input=>input.value='');update();inputs[0].focus()};
      form.append(preview,clear);update();root.querySelector('.reading887').append(form);
    };
  };
  // Evidence, learning actions and an independent three-line journal.
  const strip=(n,hit=-1,labels=[])=>r(n,j=>{
    const x=76*(j-(n-1)/2)/n;
    return b(x-30/n,-8,60/n,17,j===hit?gold:teal,2)+
      (labels[j]?txt(x,4,labels[j],56/n,j===hit?ink:paper,13):'');
  });
  const taskTree=(col)=>r(4,j=>{const x=j%2?31:-31,y=j<2?-17:17,color=col?[blue,orange,jade,violet][j]:jade;
    return l(0,0,x,y,color,2)+d(x,y,8,color);})+round(0,0,10,gold);
  const sampleLine=(values)=>r(values.length,j=>b(-41+j*82/values.length,-values[j]/2,60/values.length,values[j],values[j]===2?orange:teal,2));
  const pale='#fff5d6';
  const custom={
    missed:strip(3)+r(3,j=>at(-25+j*25,16,prop.cross,.38)),
    endings:strip(5)+r(5,j=>d(-30+j*15,16,4,orange)),
    names:at(-20,-5,note('Jo'),.82,-6)+at(20,4,note('Bo'),.82,6),
    ship:at(-23,0,prop.boat,.8)+at(22,0,r(7,i=>d(11*Math.cos(i*.9),11*Math.sin(i*.9),8,paper,ink))+round(0,1,10,pale)),
    eight:grid(8,0,8,4,18),five:grid(8,0,5,4,18),
    colourMap:taskTree(true),mind:taskTree(false),four:grid(4,0,4,2,22),
    tasklist:grid(3,0,2,3,21)+at(20,-1,prop.ask,.45),
    grouped:r(2,j=>at(0,13-26*j,strip(3,j),.89)),
    equal:r(2,j=>at(0,13-26*j,strip(4),.9)),
    pauses:sampleLine([13,36,27,2,21,36,2,26,14,2,36,28,2,20,39]),
    normal:sampleLine([14,36,21,34,12,21,32,23,8,25,32,17,29,19]),
    beat:sampleLine([10,18,38,17,10,20,38,21,10]),
    stress:strip(3,1),last:strip(4,3),first:strip(4,0),middle:strip(4,1),
    race:r(2,j=>b(-40,-15+20*j,80,10,'#cddedb')+b(-40,-15+20*j,44+j*31,10,j?jade:blue)),
    leaves:at(-21,6,prop.leaf,.64)+at(21,1,prop.leaf,1.1),
    words:at(0,-12,strip(4),.95)+at(-9,12,strip(3),.76),
    vs:r(2,j=>at(0,-12+24*j,strip(j?4:2),.94)),hours:at(-24,0,clock(8),.8)+at(24,0,clock(4),.8),
    chain:l(-26,0,26,0,jade,3)+r(3,j=>round(-26+j*26,0,8,[blue,gold,teal][j])),
    weather:at(-22,0,prop.clock,.67)+at(2,0,prop.flagPin,.68)+at(28,0,prop.cloud,.85),
    tinyText:r(3,j=>l(-17,-5+j*5,11-j*3,-5+j*5,blue,2)),
    sheetCount:grid(12,0,9,4,13),
    chart:at(0,-12,strip(4,3),.9)+at(0,12,strip(4,3),.9),
    scale:dimension(-37,37,12)+at(0,-8,prop.leaf,.91),
    scraps:at(-14,0,prop.fold)+at(14,0,prop.fold,.9,60),
    history:r(3,j=>at(-27+27*j,0,note([1998,2007,2020][j]),.56)),
    slate:at(-18,0,prop.book,.8)+at(19,-1,prop.ok,.82)
  };
  const images=raw=>raw.split(' ').map(key=>key.startsWith('~')?back.cool+custom[key.slice(1)]:sketch(key));
  const evidence=(id,title,best,goal,a,z,next,other,why,layout,k)=>{
    const src=[a,z],choices=two(k%2,next,other);
    const fields=[C('学习记录',['材料一','材料二'],1-Number(best)),C('下一步',choices,(k>>1)%2),C('查看',['原文','圈关键词'])];
    add(id,title,'点上面两张图，选能说明目标的材料。点下方计划条换一种做法，比较哪一步能接着核实。',fields,
      (i,u,h,show)=>{
        const pics=images(layout),fit=i===+best,move=u===k%2,pass=fit&&move,x=92+176*i;
        const out=titleBar(goal)+r(2,j=>{
          const x=92+176*j,y=73,here=i===j;
          return tap(0,j,page(x-84,34,168,88,here?show?(fit?mint:pink):'#fff2ce':paper)+
            picture(x,59,pics[j],here,.59)+d(x-67,52,10,here?jade:blue)+t(x-67,56,j+1,paper,12)+
            caption(lines(x,101,noMark(src[j],h||show),157,here?ink:blue,13)));
        })+link(x,67,121,145,show?fit?jade:coral:teal)+
          tap(1,1-u,page(7,136,346,57,show?(move?mint:pink):paper)+picture(52,164,pics[move?2:3],true,.63)+
            t(123,157,'Next',jade,14)+caption(txt(213,180,choices[u],260,ink,14))+at(327,152,prop.loop,.5));
        const hint='学习目标是 '+goal+'。试选的计划是 '+choices[u];
        const proof=(pass?'记录与计划都能帮助复查目标。':'材料 '+(+best+1)+' 的关键是 '+cue(src[+best])+'。下一步可用 '+next+' ')+why;
        return [out,clean(src[i])+' Next: '+choices[u],hint,proof];
      },'核对学习计划');
    draft(id,goal);
  };
  evidence('english.graduation-reflect-on-one-skill-and-evidence',"在毕业英语反思中写出一个进步、一条证据和下一步","1","Show progress in speaking","I ~bought~ a new book.","I gave a ~two-minute talk~ alone.","Record a three-minute talk.","Get a nicer cover.","个人口头表达的时长可用录音复查，购书经历不直接说明进步。","desk:book+money stage:mic+@2_min mic+@3_min book+heart",0);
  evidence('english.yilin-seven-upper-distinct-club-target',"给英语社团目标单区分活动计划与已有习惯","0","Plan a club activity","We ~will host~ a debate next week.","I ~often~ read on Sundays.","Check the debate date.","Count old books.","will 和 next week 对应计划，often 描述已有习惯。","room:friends+talk room:book+@Sun clock+@Date book*3",1);
  evidence('english.sh8-help-match-a-unit-objective-to-the-evidence-that-would-demonstrate-it',"把英语单元目标配到能说明已学会的任务证据","1","Give directions","I ~copied~ a place name.","A friend ~followed my directions~.","Test another route.","Collect new pencils.","听者能沿路到达给出了指路效果，可换新路线检验迁移。","desk:write road:child+sign road:fork pencil*3",2);
  evidence('english.yilin-nine-upper-distinct-self-assessment-action',"把英语学习自评中的薄弱项转成可核对的行动","0","Check final sounds","I ~missed three endings~.","I wrote a ~long paragraph~.","Record five word endings.","Write a longer story.","只记录词尾发音，重放时逐个核对。","~missed ~words ~endings note*2",3);
  evidence('english.self-assess-an-english-task-from-independent-performance',"用独立完成的英语任务作为自评依据","1","Read without help","I read ~after my teacher~.","I read a new page ~on my own~.","Read a fresh page alone.","Copy the same line.","独立表现用新材料复核。跟读还包含教师提示。","books:teacher+child books:child+book desk:book+star desk:paper*2",4);
  evidence('english.pep4-farm-project-show-which-explanation-meets-the-self-check',"对照自查目标选择能解释原因的分享句","0","Explain a reason","I walk ~because I live nearby~.","I walk ~at eight~.","Add a reason to another fact.","Give a second time.","because 后面的理由能解释行为，时间只补充发生时刻。","day:home+school road:child+#8 ask+@Why ~hours",5);
  evidence('english.choose-a-next-step-after-success-or-frustration-in-english',"英语练习受挫或有进步后选择能继续学习的一步","0","Try a missed item again","I ~mixed up~ two names.","I have ~two folders~.","Retell and check the names.","Buy a larger folder.","先定位混淆的项目，重述后对照原记录。","~names room:bag*2 note+ok blueBag",6);
  evidence('english.choose-practice-for-a-language-difficulty',"针对英语学习困难选择练习方法","1","Tell two sounds apart","My handwriting is ~small~.","I hear ~ship and sheep~ as one.","Sort six spoken words.","Trace bigger letters.","困难是听辨，可以记录六次选择再检查错在哪组音。","~tinyText ~ship ~grouped english+pen",7);
  evidence('english.prepare-a-question-and-recall-the-pattern-after-an-english-lesson',"把预习中的疑问带进课堂，复习时合书重建规律","1","Test a rule from memory","I ~copied~ a rule twice.","I ~closed the book~ and explained it.","Compare my rule with the text.","Copy it without thinking.","合书重建后还要和书上规则比，找出漏掉的条件。","desk:write+note books:talk+dictionary ~slate note+pen",8);
  evidence('english.transfer-a-familiar-experience-into-a-new-english-task',"用熟悉经历和已有英语完成一个新任务","0","Use old words in a new task","I used ~map words~ to guide Jo.","I ~counted~ my vocabulary cards.","Guide a friend to a new room.","Count the cards again.","把熟悉词语放到另一个实际指路任务里。","road:map+child desk:note*3 room:door+sign desk:note*3",9);
  evidence('english.beijing-six-lower-expand-a-summer-learning-list-into-a-checkable-plan',"把英语暑假学习清单扩写成可回顾的计划","0","Plan summer reading","I chose ~one story a week~.","I wrote ~Summer Fun~ as a title.","Log each story on Sunday.","Read whenever.","时间、阅读对象和记录可以逐周回查。","desk:book+@Week desk:@Summer+pen desk:note+@Sun book+ask",10);
  evidence('english.fj6b-count-p32',"按自评规则统计会说的词","1","Count words I can say alone","I ~recognised~ eight words.","I ~said five~ without a prompt.","Retest the five aloud.","Mark all eight as spoken.","认得和能独立说出是两种标准，按目标只计五个。","~eight ~five talk+@5 ~eight",11);
  evidence('english.fj6b-gift-p29',"自评能否说明节日安排","0","Describe festival plans","I said ~when and what~ we'd do.","I drew a ~red lantern~.","Retell the date and activity.","Colour another lantern.","要能说出节日安排，就检查时间和活动是否齐全。","dusk:lantern+clock desk:lantern+art clock+lantern art+lantern",12);
  evidence('english.fj6b-room-p56',"自查能否问清多间实验室的位置","1","Ask where rooms are","I ~named~ the two labs.","I asked, “~Where are the labs~?”","Ask about two more rooms.","List the rooms only.","复数地点要用 are，把另两间教室换进去再问。","school*2 school+ask room:ask+door note+desk",13);
  evidence('english.fj6b-trip-p8',"用具体经历完成假期自评","0","Review a holiday experience","I ~ordered lunch~ in English.","I had ~a good time~.","Recall the words I used.","Say it was fun again.","用具体场合和说过的话复核假期做到了什么。","desk:soup+talk happy room:talk+loop happy+talk",14);
  evidence('english.fltrp-wusi-six-lower-distinct-mind-map-use',"用英文自评记录判断思维导图帮助了哪一步","1","See how a mind map helped","I ~coloured~ all the branches.","I ~retold four points~ from it.","Retell and count missed points.","Use more colours.","能否找回内容可以用复述和漏点数检验。","~colourMap ~mind ~four ~colourMap",15);
  evidence('english.health-habit-plan-make-checkable-and-review',"用英语写出可回查的生活习惯目标和复盘记录","1","Check a daily habit","I ~want~ to be active.","I ~logged five walks~ this week.","Check my log each Friday.","Think about walking.","给出日期与次数，下一次能按相同规则复盘。","run+heart day:child+@5 note+@Fri idea+child",16);
  evidence('english.she54-six-upper-distinct-self-check-sentences',"用独立组句的结果判断英语自评表中的项目能否打勾","0","Make my own sentences","I ~made three new sentences~.","I ~repeated~ the teacher's words.","Use two new words alone.","Repeat the same model.","能独立换词造句才对应这一项。","note*3 room:teacher+talk english+@2 talk+loop",17);
  evidence('english.try-two-english-practice-methods-with-matched-checks',"用相近的材料试两种英语学法，检验哪种适合当前目标","1","Compare two ways to learn","I used cards with ~easy words~.","I tested ~two equal sets~ after a day.","Swap methods and test again.","Change every condition.","词组难度和间隔尽量相近，再交换练法复核。","note+happy ~equal loop+note ask+ask",18);
  evidence('english.yilin-6u-green-goals',"让校园节约目标对应到可核查的行动","0","Use less paper at school","I kept a ~count of used sheets~.","We painted a ~green sign~.","Compare sheets next week.","Choose a greener colour.","用纸张数与原来比较，避免只看宣传作品。","~sheetCount day:sign+grass note+@Week leaf+art",19);
  evidence('english.classroom-practice-choice',"用课堂困难解释英语练习方法的选择","0","Hear sentence endings","I often ~miss the last word~.","I can ~spell~ the first word.","Replay and note the last word.","Copy the first word.","困难、练法和检查对象都指向句尾。","~last ~first sound+loop ~first",20);
  evidence('english.fltrp-seven-lower-distinct-hobby-growth',"为英文兴趣发展反思选择学习与应用的连续证据","1","Show learning and use","I ~watched~ a drawing lesson.","I ~learnt shading and used it~.","Compare my two drawings.","Count video views.","从学到技能再到作品里的应用，形成连续证据。","video+art art+grey photo*2 video+glass",21);
  evidence('english.fltrp-seven-lower-distinct-nature-evaluation',"给英语自然学习反思区分描述、比较与保护建议","0","Compare two plants","One leaf is ~wider than~ the other.","We ~should protect~ the trees.","Compare the leaf lengths too.","Write another slogan.","than 表示比较，should 表示建议。另取共同指标再比较。","~leaves park:tree ~scale sign+tree",22);
  evidence('english.fltrp-seven-lower-distinct-sports-self-check',"为英文运动自评选择能体现个人改变的例证","1","Show a sports change","I ~like~ running.","I ~ran farther~ in the same time.","Repeat the timed run.","Pick a favourite sport.","固定时长后比较距离，才能核对个人改变。","run+heart ~race run+clock ball+heart",23);
  evidence('english.pep7-clubs-match-self-assessment-to-one-demonstrated-task',"用已完成的英语任务核对一条具体自评","1","Ask for a price","I ~read~ six price tags.","I asked “~How much~ is it?”","Ask about a new item.","Count the tags.","问价目标要有本人提出的问题，能看标签还不够。","ticket*6 ask+money money+talk ticket*3",24);
  evidence('english.she54-seven-upper-distinct-class-word-survey',"把同伴记词方法记入英文调查表并写出自己的尝试","0","Try a partner's method","Jo ~groups words by topic~.","Jo has ~a blue bag~.","Group six words and retest.","Buy a blue bag.","先注明同伴提供的方法，再做独立试用记录。","~grouped blueBag ~grouped blueBag+money",25);
  evidence('english.adjust-an-english-speaking-goal-using-recent-records',"根据最近的英语口语记录调整下一次练习目标","1","Reduce long pauses","My talk ~lasted a minute~.","I counted ~four long pauses~.","Recount after another minute.","Change the topic only.","用相同时长和同一停顿标准，前后结果才能比较。","mic+@1_min ~pauses clock+mic note+loop",26);
  evidence('english.bnu8l-match-a-language-learning-benefit-to-the-action-that-demonstrates-it',"给英语学习的三类收益各配能说明它的具体行动","0","Use English to find facts","I ~found the opening time~ online.","I decorated ~my notebook~.","Find and verify a second time.","Change the cover.","先知道要查的事实，再找到出处复核。","screen+clock desk:art+book screen+ok book+art",27);
  evidence('english.fltrp-eight-upper-distinct-evidence-review',"用英语任务样本核对灾害主题单元的不同学习目标","1","Summarise a storm report","I ~drew clouds~.","I ~reported time, place and impact~.","Check all three in a new report.","Draw larger clouds.","时间、地点与影响是复述报告时可以逐项检查的信息。","desk:art+cloud ~weather ~chain sky:cloud",28);
  evidence('english.fltrp-wusi-eight-upper-distinct-challenge-plan',"把英语提前完成任务后的拓展练习写成可检查计划","0","Extend a finished task","I ~finished the first dialogue~.","I ~sharpened~ a pencil.","Add and check two new turns.","Wait longer.","保留原任务情境，增加可核对的新对话轮次。","room:talk+ok desk:pencil talk*2 clock",29);
  evidence('english.fltrp-wusi-eight-upper-distinct-correction-list',"在英文写作错题表中给错误归类并复核改法","0","Check subject and verb","I wrote “~He walk~ to school.”","My page had ~one smudge~.","Try “He walks” and recheck.","Change the page colour.","检查一般现在时第三人称单数，订正后再读主语和谓语。","school+@walk paper+ink @walks+ok colour",30);
  evidence('english.fltrp-wusi-eight-upper-distinct-tech-practice-plan',"为英文听说读写目标选择可复查的数字练习计划","1","Set a listening target","I ~like~ English stories.","I ~missed two names~ in a clip.","Log names in two new clips.","Read more someday.","目标有听力材料、数量和具体要核对的内容。","book+heart video+ask video*2+note book+ask",31);
  evidence('english.identify-a-change-to-english-practice-and-check-it-in-a-matched-task',"用相近的英语任务检查一次练法调整是否有效","1","Check a method change","The new story was ~much easier~.","I did ~two similar tasks~ in five minutes.","Compare correct answers.","Compare book covers.","任务和时间相近后，正确数量可用于检查这次调整。","book+happy note*2+@5_min note+ok book*2",32);
  evidence('english.kepu8-learner-separate-learning-action-from-result-in-activity-log',"从英文活动记录分出做过的学习动作与实际学到的内容","0","Name what I learned","I can ~ask for a ticket~ now.","I ~attended~ three classes.","Ask for a different ticket.","Count the lessons.","参加活动是过程，能完成哪种语言任务说明具体收获。","ticket+ask school+@3 ticket+talk school+glass",33);
  evidence('english.kepu8-learner-turn-self-rating-into-a-small-observable-followup',"把英语自评转成可观察的下一步与核查标准","0","Improve my retelling","I ~left out the ending~.","I used ~a pen~.","Retell and check the ending.","Buy new ink.","下一步紧扣遗漏内容，核查时再看结尾有没有讲清。","~last desk:pen book+ok money+ink",34);
  evidence('english.kepu8-lower-audit-a-budget-self-rating',"为英文月度预算自评选取能核对的作品证据","1","Check a monthly budget","I collected ~shop names~.","I ~listed costs and totals~.","Recheck each total.","List more shops.","表格中的项目和合计可回查预算是否对得上。","day:store*2 note+money money+ok store+note",35);
  evidence('english.kepu8-lower-distinguish-online-action-and-its-gain',"从英语网络活动中找出能回答单元主问题的具体收获","0","Explain how we share news","I ~compared two ways~ to send it.","I ~opened a website~.","Give one example for each.","Count open tabs.","能说出具体传播方式和例子，才回应单元问题。","letter+mail screen letter+phone screen+glass",36);
  evidence('english.kepu8-lower-distinguish-online-skill-from-project-role',"在英文自评中分清个人写作成果和小组汇报贡献","1","Check my own writing","The team ~gave a talk~.","I ~drafted the last paragraph~.","Compare my draft and revision.","Count team slides.","用个人草稿核对写作成果，团队发言另记。","stage:family+mic desk:write note+pen video+@1",37);
  evidence('english.kepu8-lower-plan-a-checkable-improvement-in-questioning',"把英语阅读提问自评转成可核查的改进计划","0","Ask about a story's cause","I ~only asked when~ it happened.","I chose ~a long story~.","Add one why question.","Write the date again.","现有问题偏重时间，新增 why 后检查回答是否解释了原因。","ask+clock book*2 ask+@Why note+clock",38);
  evidence('english.kepu8-lower-prove-literature-skills',"用英语学习成果核对文学单元目标","1","Explain a character's choice","I ~named~ the main character.","I ~quoted a reason~ from the story.","Find one more supporting line.","Copy the title.","解释选择需要原文理由，人物姓名只完成识别。","child+note talk+@Why note+glass dictionary+pen",39);
  evidence('english.sh8-comics-choose-a-finished-example-that-tests-an-animation-goal',"用英文学习目标判断哪种成果能展示所学","0","Make a travel guide","I ~marked stops and directions~.","I bought ~a postcard~.","Ask a reader to follow it.","Collect more stamps.","读者能否按说明到达是检验导览作品的一种办法。","road:map+sign desk:stamp road:child+map stamp*3",40);
  evidence('english.sh8-heritage-choose-a-learning-example-that-shows-how-people-encounter-a-crafts-cultural-use',"给“传统艺术传播文化”的英语目标选择可查的学习实例","1","Explain a craft's meaning","I ~wrote the name~ of a craft.","I ~explained a pattern~ to a guest.","Check my example and meaning.","Copy the name again.","传播文化目标要结合具体图案说明含义。","pen+cut pattern+talk pattern+ok write",41);
  evidence('english.sh8-space-select-the-kind-of-source-needed-for-a-stated-space-unit-objective',"按英语航天学习任务选择适合的记录类型","1","Record a space timeline","I drew ~a round planet~.","I ~ordered events by year~.","Check the dates on my line.","Colour the planet.","时间轴要看事件与年份是否对应，不能只看外形图。","night:globe ~chain note+ok globe+art",42);
  evidence('english.yilin-eight-upper-distinct-project-review',"从英文手作反思中区分已完成能力和下一项练习","0","Name the next craft step","I can fold, but ~not join~ parts.","I like ~red paper~.","Join two pieces and check.","Name more colours.","已掌握折叠，下一步针对连接部件。","fold+ask red+paper ~scraps blue+red",43);
  evidence('english.fltrp-wusi-nine-distinct-self-audit',"把英语自主学习问卷中的习惯转为可检查的改善行动","0","Check independent review","I ~looked at answers first~.","My room was ~bright~.","Try first, then mark errors.","Choose a new lamp.","改变做题和看答案的先后，保留第一次的答题记录。","note+glass room:sun pen+ok lamp",44);
  evidence('english.fltrp-wusi-nine-distinct-study-log',"读英语词汇学习自查表时分开频次得分与计划完成情况","1","Check whether a plan was met","My habit score was ~four~.","I ~finished two of three tasks~.","Review the missed task.","Call the plan complete.","习惯频次得分和计划完成度分开，三项还有一项待查。","note+@4 ~tasklist ask+note ok",45);
  evidence('english.pep-nine-upper-distinct-strategy-followup',"从英文学习建议中选出能检验薄弱环节的做法","1","Practise stress in words","I ~remember~ all the letters.","I ~stress the wrong part~.","Mark stress and record again.","Copy all the letters.","要听重音位置，拼写练习不能直接检验它。","english ~stress mic+pen write",46);
  evidence('english.sh9-better-me-classify-the-main-bottleneck-from-a-short-english-description',"用英文行为细节判断遇到的是哪一种学习困难","0","Identify my reading problem","I ~skip words I don't know~.","My notebook ~has five pages~.","Mark and infer one new word.","Count all my pages.","根据遇到生词时的行为定位困难，下一次试着按上下文猜词。","~middle note+@5 glass+english note*3",47);
  evidence('english.sh9-food-match-a-unit-objective-to-the-type-of-evidence-it-needs',"给英语目标配餐馆体验或食物来历的合适证据","0","Describe a restaurant visit","I ~ordered soup and paid~.","I ~read about the origin~ of soup.","Recall the order and bill.","List ancient recipes.","用点餐和结账经历支持体验介绍，来历是另一项任务。","desk:soup+money desk:book+soup soup+@Bill roll+pen",48);
  evidence('english.sh9-great-link-early-learning-sources-to-their-own-subjects-and-a-later-public-work',"在英语人物阅读中配对学习来源与后来成果","1","Trace a writer's learning","She ~moved house~.","She ~learnt from Jo and wrote a play~.","Link the source to the play.","List street names.","把人物学习来源与后来作品配在一起。","road:van room:talk+write stage:friends+book road:sign",49);
  evidence('english.study-strategy-match-error-type-and-check-with-new-example',"从英语学习反馈辨认错因并选择针对性策略","1","Correct a misread question","I ~knew the words~.","I ~missed the word except~.","Circle the limiting word.","Write longer answers.","漏读限制词可能让选择方向相反，要把 except 圈出再作答。","english @except+ask @except+glass note*2",50);
  evidence('english.yilin-nine-upper-distinct-cut-back-stick-to',"从英语学习建议中分辨减少某事和坚持计划","0","Keep a practice plan","I ~read for ten minutes daily~.","I ~cut down on games~.","Check my reading log.","Count fewer games only.","减少游戏和坚持读书是两件事，读书目标要看自己的记录。","book+@10_min chess+minus book+note chess+minus",51);
  evidence('english.yilin-nine-upper-distinct-literary-self-check',"把英文文学单元的创作自评落实到剧本片段","0","Show a script I created","I ~wrote a scene with stage cues~.","I ~named~ an actor.","Check dialogue and stage cues.","Count the actors.","创作要看剧本片段里有无台词和舞台提示。","stage:write child+note stage:note+talk family",52);
  evidence('english.yilin-nine-upper-distinct-music-review-proof',"按音乐单元自评结果安排一次可检查的英语复练","1","Describe a listening experience","I ~like~ music.","I ~described the pace~ in English.","Record two descriptions.","Count my favourite songs.","英语复练关注能否具体描述听感，可重听自己的口头说明。","heart+sound ~beat mic+@2 heart+note",53);
  const blueBowl=prop.bowl+draw('M-14 4H14M-9 10H9',blue,2);
  Object.assign(custom,{
    autumn:fieldLeaves(),festival:at(-18,7,prop.lantern,.78)+at(17,-4,prop.lantern,.76),
    raceBoats:at(-16,-8,prop.boat,.77)+at(15,10,prop.boat,.78),
    buns:at(-16,0,prop.bread,.75)+at(18,2,prop.leaf,.8),blueBowl,
    point:at(-15,-7,prop.star,.7)+at(14,6,prop.flagPin,.81),
    stars:at(0,0,prop.star,.46)+r(3,j=>at(-27+j*27,-12,prop.star,.43)),
    dawn:at(-20,0,prop.lamp,.9)+at(22,0,prop.sun,.8),
    queue:r(4,i=>person(i*21-30,16,[blue,jade,orange,violet][i],.77)),
    string:r(3,i=>at(i*26-26,0,prop.coin,.87)),
    shipName:at(-20,0,prop.map,.9)+at(22,0,prop.ask,.7)
  });
  function fieldLeaves(){
    return at(-24,0,prop.wheat,.9)+at(8,5,prop.wheat,.8)+at(30,-9,prop.sun,.5);
  }
  const stampLabel=(x,y,s,c=jade)=>b(x-32,y-12,64,24,c,6)+txt(x,y+5,s,58,paper,13);
  const culture=(id,title,best,tag,first,second,g,other,why,layout,k)=>{
    const [focus,...heads]=tag.split('/'),read=[first,second],order=(k+g.length)%2,choices=two(order,g,other);
    add(id,title,'点图切换资料，查原话是谁说的，适用于什么地方或时间。左右拖黄点换图注，再核对范围。',
      [C('资料',heads,k%2),R('图注',1,2,2-order),C('查看',['原文','标明依据'])],(i,n,h,show)=>{
        const j=n-1,ok=j===order,fit=i===+best,mark=show||h,pics=images(layout),choice=choices[j];
        const out=titleBar(focus)+r(2,q=>{
          const x=92+176*q,on=q===i;
          return tap(0,q,page(x-84,34,168,94,on?(show?(fit?mint:pink):'#fff2ce'):paper)+
            picture(x-37,62,pics[q],on,.67)+stampLabel(x+41,60,heads[q],on?jade:blue)+
            caption(lines(x,107,noMark(read[q],mark&&on),157,ink,13.5)));
        })+l(85,145,275,145,grey,4)+r(2,m=>tap(1,m+1,d(85+190*m,145,8,paper,teal,2)+
          txt(44+272*m,150,m?'B':'A',48,ink,14)+b(15+251*m,129,79,32,'transparent')))+grip(85+j*190,145,1,190)+
          tap(1,2-j,b(7,162,346,34,show?(ok?jade:rust):navy,8)+caption(txt(180,184,choice,332,paper,15)));
        const summary='取自“'+heads[i]+'”。图注 '+(j?'B':'A')+' 是 '+choice;
        const check=(fit?'来源合适。':'核对“'+heads[+best]+'”的 '+cue(read[+best])+'。')+(ok?'图注的范围与原意相符。':'建议图注用 '+g+' ')+why;
        return [out,read[i],summary,check];
      },'复核这条图注');
  };
  const exchange=(id,title,best,tag,a,z,g,miss,why,layout,k)=>{
    const [aim,...names]=tag.split('/'),order=(k+g.length)%2,cards=two(order,g,miss),quotes=[a,z];
    add(id,title,'点画面查看两条原话。点中间的交换键换位，再确认名字和内容能否对上。点下方摘记可改写。',
      [C('线索来自',names,(k+1)%2),C('摘记',cards,(k>>1)%2),C('位置',['原位','换位'])],(i,n,side,show)=>{
        const pics=images(layout),ok=n===order,fit=i===+best;
        const out=titleBar(aim)+r(2,j=>{
          const pos=side^j,x=90+pos*180,on=i===j,col=j?blue:jade;
          const panelColor=on?show?fit?mint:pink:ivory:paper;
          return tap(0,j,page(x-84,34,168,119,panelColor)+
            b(x-82,36,164,4,col,3)+picture(x,70,pics[j],on,.71)+
            d(x-65,57,10,col)+t(x-65,61,j+1,paper,12)+stampLabel(x,97,names[j],col)+
            caption(lines(x,131,noMark(quotes[j],show&&on),156,ink,13.6)));
        })+tap(2,1-side,d(180,71,17,navy,paper,2)+draw('M170 67H190L185 62M190 75H170L175 80',paper,2.3))+
          tap(1,1-n,b(7,159,346,37,show?ok?jade:rust:navy,9)+at(30,177,prop.loop,.47)+
            caption(txt(192,183,cards[n],301,paper,15)));
        const speaker=names[i],summary='第 '+(i+1)+' 条来自 '+speaker+'。对照当前摘记 '+cards[n];
        const proof=(fit?'来源找对了。':'查 '+names[+best]+' 的原话。')+(ok?'摘记对应原意。':'先写成 '+g+' ')+why;
        return [out,quotes[i],summary,proof];
      },'核对来源和摘记');
  };
  culture('english.tradition-description-separate-story-and-practice',"用英语介绍传统时分清传说、当代做法和个人记录","1","今年亲眼看见的事/传说/日记","~A legend~ tells of a bird.","~This year~ I saw lanterns.","I saw lanterns this year.","I saw the bird in the legend.","传说中的情节与日记里亲眼所见分开写。","desk:book+bird dusk:lantern*2",0);
  culture('english.compare-menu-custom-by-evidence',"用两段英语饮食材料介绍一种习惯异同","1","哪条补上第二家的时间？/A 家/B 家","“We have soup ~at noon~.”","“We have soup ~at night~.”","Both have soup at different times.","Both have soup at noon.","两条记录要比较同一餐食和各自的时间。","day:soup+#12 dusk:soup",2);
  culture('english.festival-name-and-activity-english-card',"从英语节日卡认出端午的名称和典型活动","1","找端午节的活动/节名/活动","The ~Dragon Boat Festival~","Our town holds ~boat races~.","Our town races dragon boats.","The festival is a place name.","节名和活动分栏，活动限定在卡片里的小镇。","desk:@Festival+boat ~raceBoats",3);
  culture('english.compare-english-festival-customs-by-place',"按地点与来源比较英语节俗材料","0","按来源记录东村做法/东村/西村","The ~East~ diary shows a parade.","A ~West~ poster lists games.","The eastern diary records a parade.","The western poster records a parade.","位置和来源要同时对齐，不互换材料。","day:flag+crowd note+chess",5);
  culture('english.beijing-five-upper-limit-a-qingming-email-by-place',"读清明英文邮件时保留发信人和地域限定","1","清明邮件中哪一家出行？/同学/署名人","“My classmate stays home.”","“~My family here~ visits a hill.”","The writer's family visits a hill.","Everyone travels at Qingming.","my family here 限定个人家庭与地点。","room:home day:family+mountain",6);
  culture('english.beijing-five-upper-tell-purpose-from-custom-at-mid-autumn',"区分英文中秋问答里的节期、团聚意义和具体习俗","1","中秋材料中的团聚意义/节期/访谈","The festival falls ~in autumn~.","“It means ~being together~ to us.”","For them it means reunion.","Reunion is a calendar date.","访谈讲这家人的理解，节期只交代时间。","~autumn room:family",8);
  culture('english.jieli5a-rev2-introduce-a-family-tradition-with-its-source-and-limited-scope',"按采访来源介绍一户家庭的节日做法","0","按采访写一户人家的做法/采访/导览","“~At our home~, we make cakes.”","The town has ~a cake shop~.","This family makes cakes.","Every family runs a shop.","at our home 限定家庭，商店信息来自另一个来源。","room:cake day:store+cake",9);
  culture('english.yilin-5u-festival-pair',"把英语节日介绍里的食物和活动分别归栏","1","节日活动栏/食物/活动","We eat ~rice cakes~.","We ~watch a parade~.","We watch a parade.","Rice cakes are a parade.","活动需要动词，食品词单列。","desk:riceCake day:flag+family",11);
  culture('english.beijing-six-lower-distinguish-a-festival-custom-from-one-celebration',"在英语节日介绍中分开通常习俗和某一年的活动","0","只介绍今年增加的项目/今年/平常","~This year~ we held a race.","We ~usually~ light lanterns.","This year we held a race.","We hold the race every year.","this year 限定当次，不增加原文没有给的重复频次。","park:run dusk:lantern*2",12);
  culture('english.read-lantern-festival-date-customs-and-local-plans',"读元宵节英文材料并区分日期、习俗和活动安排","0","哪天开展班级灯谜会？/班级/介绍","~Our class~ will meet on Friday.","Riddles are a ~festival activity~.","Our class meets on Friday.","The festival is always on Friday.","班级安排不能替代节日本身的日期。","room:class+@Fri lantern+ask",14);
  culture('english.tell-an-english-country-name-from-a-person-s-stated-languages',"区分英语国名与个人实际使用的语言","1","本人实际使用哪种语言？/国家/自述","I ~live in Canada~.","I speak ~French at home~.","I use French at home.","All Canadians speak French at home.","语言习惯来自个人自述，国家名不足以推断每个人的语言。","map+@Canada room:talk+@FR",15);
  culture('english.compare-celebrations-with-a-shared-criterion',"从同一角度比较两种节日庆祝方式","0","按参加方式作比较/参与/食物","~Both~ fairs welcome families.","One sells ~sweet buns~.","Families can join both fairs.","Both fairs sell sweet buns.","比较维度限定为参与者，单独一种食物不代表两边都有。","day:family+store desk:bread+sweet",17);
  culture('english.fltrp-seven-lower-distinct-food-reflection',"根据英文反思表辨认食物承载的记忆和文化交流","1","哪条体现饮食文化交流？/回忆/分享","This pie ~reminds me of home~.","I ~taught a friend~ to make it.","I shared a recipe with a friend.","Every friend grew up eating it.","教朋友做食物是交流经历，想起家乡是个人记忆。","pie+home room:pie+friends",18);
  culture('english.fltrp-seven-upper-distinct-festival-map',"将英语节日介绍按伙伴、活动、食物和心情分类","0","把具体食物放进节庆笔记/餐桌/心情","We shared ~noodles~ with Jo.","I felt ~excited~ at the show.","Jo and I shared noodles.","Excited is a dish.","食物对应 noodles。Jo 是伙伴，excited 是感受。","desk:noodles stage:happy",20);
  culture('english.use-craft-description-with-symbolic-meaning-and-its-source',"介绍民间工艺图案时保留它的寓意、使用场合及来源","0","图案使用场合的来源/艺人/商店","The maker uses it ~at weddings~.","A shop calls it ~a flower~.","The maker uses it at weddings.","Every flower means a wedding.","限定提出说明的艺人和使用场合，不扩展到全部花纹。","ring+pattern flower+store",21);
  culture('english.yilin-seven-upper-distinct-festival-reason',"读懂英文节日访谈中行为背后的愿望","0","哪项说明节日行为背后的愿望？/访谈/画面","“We do this ~to wish for peace~.”","People ~carry lamps~.","They hope for peace.","The lamps always bring peace.","to wish for 引出愿望，画面只给出动作。","talk+heart dusk:lamp*2",23);
  culture('english.yilin-seven-upper-distinct-local-cuisine',"给英文地方饮食介绍选有地域和特色依据的材料","1","地方食物的具体特色/店名/厨师","This shop is called ~Blue Lake~.","“~Here~ we steam buns in leaves.”","Here buns are steamed in leaves.","All buns come from Blue Lake.","地名式店名无法说明食物发源地，做法来自厨师说明。","store+@Blue_Lake ~buns",24);
  culture('english.culture-comparison-scope-and-respectful-clarification',"比较当地英语礼仪材料时保留场合并用问题核实","1","核实拜访礼仪还要问什么？/主人/访客","“At dinner, ~wait for me~.”","“~Does that apply at lunch~?”","Ask if lunch follows the same rule.","All meals follow the same rule.","访客把未说明的午餐场合单独提问，不能当成已有答案。","dusk:rice+clock day:rice+ask",26);
  culture('english.explain-a-seasonal-practice-from-local-observations',"用英语说明节气实践及具体地点的观察依据","0","为节气日记写当地观察/观察/日历","~Here~ the first shoots appeared.","The calendar ~names a solar term~.","Shoots appeared at this site.","Every field changes on this date.","历法信息和当地观察需要分开，日记只写所见。","day:plant*2 leaf+note",27);
  culture('english.kepu8-lower-describe-a-craft-and-its-continuation',"结合英语文化单元主题区分展示传统与传承做法","1","哪一项体现传授技艺？/展览/课堂","The museum ~shows~ baskets.","A maker ~teaches weaving~ to us.","We learn to weave from a maker.","A display proves we can weave.","展示成品和教人制作涉及不同活动。","museum+basket room:teacher+basket",29);
  culture('english.kepu8-lower-distinguish-food-preference-from-shared-custom',"用英语讨论聚餐时区分个人口味和共同习俗","0","只写说话人的口味/自述/聚餐","“~I prefer~ mild food.”","Our group ~shares dishes~.","I like mild food better.","The group dislikes spicy food.","个人口味和共用菜肴的方式分开描述。","soup+heart desk:family+rice",30);
  culture('english.ljpep-eight-upper-distinct-symbol-context',"在英语文化表格里按场合判断同一符号传达的意思","1","同一符号在场馆里的意思/明信片/场馆","The star marks ~a memory~.","A star ~here~ marks a meeting spot.","Here a star marks where to meet.","Stars only mean memories.","场合变了，必须重读本图的图例和用途。","star+photo ~point",32);
  culture('english.pep-eight-lower-distinct-greeting-specific',"把英文问候习惯限定在对话中的具体人物和场合","1","问候发生在哪个具体场景？/计划/记录","They ~may~ meet next month.","Jo ~waved at Ben on the bus~.","Jo waved to Ben on the bus.","Everyone greets this way.","保留动作双方和公交车这个地点。","clock+ask road:bus+wave",33);
  culture('english.renai8l-place-a-cultural-poster-fact-by-what-it-describes-and-check-category',"给英语文化海报归类历史来处、可见特点和文化用途","1","文化海报 · 可见特征/来历/外观","This bowl was ~made locally~.","There are ~blue lines~ on it.","The bowl has blue lines.","Blue proves the bowl's origin.","本地制作来自文字说明，蓝色线条属于所见。","bowl+home ~blueBowl",35);
  culture('english.sflep-eight-upper-report-a-belief-without-predicting-an-outcome',"读英语民俗介绍时把人们相信的寓意与实际结果分开","0","哪一栏写人们相信的寓意？/访谈/结果","“We ~believe~ it brings luck.”","~No outcome~ was recorded.","They believe it brings luck.","Good luck was proven.","保留 believe 表明这是人们的看法。","star+talk note+ask",36);
  culture('english.yilin-eight-lower-practice-theme-year',"读英语环境日介绍时区别固定日期与年度主题","1","环境日项目 · 本年主题/日期/主题","~June 5~ is on the class card.","~This year~ our theme is water.","Water is this class's theme now.","Water is always the only theme.","按题中班级方案标明年份，不把项目主题写成固定内容。","@Jun_5 day:water",38);
  culture('english.yilin-eight-upper-distinct-school-routine',"从英语校园博客辨认课程安排、传统做法和所学技能","0","校园博客 · 学会的技能/作品/课表","I ~learnt to fold~ a paper fan.","Our class was ~on Wednesday~.","I can now fold a fan.","I learnt the date of every festival.","课程时间和学到的手艺来自两条记录。","paper+fan school+@Wed",39);
  culture('english.fltrp-wusi-nine-distinct-festival-effect',"从英语节庆文章中分开游客参与的活动和本地经营影响","1","当地经营受到什么影响？/游客/店主","Visitors ~watched a fair~.","A shop reported ~more sales~.","One shop reported higher sales.","Every local shop earned more.","个人观赏经历与一家店铺报告的经营变化不能互换。","day:crowd+store store+up+money",41);
  culture('english.limit-a-travel-writers-cultural-claim-to-its-local-source',"用地点和人物限定英语旅行写作中的文化概括","0","按地点和人群限定游记/现场/推想","~Two hosts here~ offered tea.","I ~wonder~ what others do.","Two hosts here offered tea.","All hosts always offer tea.","记录只覆盖此地遇到的两位主人。","friends+tea talk+ask",42);
  culture('english.lujiao-pep-wusi-nine-whole-distinct-kite-memory',"区分英文节庆访谈文字稿中的常规时间与个人经历","0","节庆活动通常什么时候办？/常规/去年","“We ~usually~ meet in spring.”","“~Last year~ I came in May.”","They usually meet in spring.","They always meet in May.","个人某次到访时间不能替代通常的活动时段。","park:flower+friends boy+@May",44);
  culture('english.lujiao-pep-wusi-nine-whole-distinct-season-chart',"用英语按季节整理节气、农事与习俗","1","节气记录 · 秋季农事/春天/秋天","Here we ~sow in spring~.","Here we ~harvest in autumn~.","Here crops are gathered in autumn.","All crops are sown in autumn.","按季节归位，保留题图的当地条件。","park:plant ~autumn",45);
  culture('english.shanghai-wusi-nine-upper-distinct-events',"按英文民俗短文比较举办时间和活动对象","1","秋季活动面向谁？/春季/秋季","The spring fair is ~for children~.","Autumn walks are ~for families~.","Families can join the autumn walk.","The spring fair is for all adults.","先对照时段和活动名称，再读 for 引出的对象。","park:child*2 day:family",47);
  culture('english.shanghai-wusi-nine-upper-distinct-exchange',"在英文节日交流中分清提问者和两地做法","1","谁在说第二地的做法？/甲地访客/乙地主人","“Do you make cakes ~here~?”","“~In our town~ we make soup.”","The host describes local soup.","The visitor confirms local cakes.","访客询问不算确认，介绍本地做法的是回答问题的主人。","cake+ask town+soup",48);
  exchange('english.yilin-5u-weekend-subject',"换了说话人以后追踪周末活动的主语","1","周日跑步的人/Jo/Lee","I ~read~ on Sundays.","I ~run~ on Sundays.","Lee runs on Sundays.","Jo runs on Sundays.","两句都有 I，第二句的 I 随发话人换成 Lee。","room:book+@Sun park:run+@Sun",0);
  exchange('english.track-speaker-and-addressee-in-a-greeting',"用英文问候里的称呼辨认说话人与接话人","0","谁先向谁打招呼？/May/Tom","Hello, ~Tom~!","Hi, ~May~!","May greets Tom first.","Tom greets May first.","第一句的人名是被叫到的人，发话人是 May。","day:wave+@Tom room:wave+@May",1);
  exchange('english.bj-three-lower-keep-a-picnic-order-for-an-absent-friend',"给野餐盒贴英文名签时分清说话人和代选的同伴","1","午餐盒的接收者/Jo/Kim","This box is ~mine~.","I chose ~that one for Bo~.","Kim picked that box for Bo.","Bo chose the box for Kim.","for 标记接收人，I 指负责代选的 Kim。","blueBag+box day:box+right+boy",2);
  exchange('english.starting-line-g2l-keep-two-different-ending-replies-with-their-speakers',"用对话气泡分清谁迟到、谁说自己赢了","0","谁声称自己赢了？/Ava/Bo","~I won~ the race!","Sorry, ~I'm late~.","Ava says she won.","Bo says he won.","两件事各有说话人。把自述写成“某人说”可保留来源。","park:trophy clock+run",3);
  exchange('english.fj6b-tell-p21',"区分歌谣里谁在说话","1","哪位在自述？/Host/Kay","Tell me ~your~ name.","~I'm Kay~. I like the rain.","Kay talks about herself.","The host says “I'm Kay”.","问话里的 your 指对方，回答中的 I 是 Kay。","mic+ask rain:girl",4);
  exchange('english.sh8-body-sort-a-gesture-its-intended-message-and-a-listeners-response',"用英语导图区分动作、说话人用意和听众反应","0","提醒者希望对方做什么？/Pat/Jo","~Please stop~ at the sign.","OK, I'm ~stopping~ now.","Pat asks Jo to stop.","Jo orders Pat to stop.","请求与执行处在前后两个话轮。","road:sign+palm road:child",5);
  exchange('english.sh9-better-me-recover-the-actor-and-writer-of-a-reported-problem',"按不同发帖人的视角核对谁做了事、谁在求助","1","谁还在求助？/Bo/Kai","I've ~fixed~ my bike.","~Can anyone help~ with mine?","Kai asks for help.","Bo asks for help.","署名区分已经完成的人和发出求助的人。","bike+tool bike+ask",6);
  exchange('english.keep-names-with-speakers-in-a-first-meeting',"按说话顺序给初次见面的同学配姓名","0","第一次发言中的姓名/Leo/Amy","~I'm Leo~. What's your name?","~Amy~. Nice to meet you.","Leo speaks first.","Amy speaks first.","I'm 是自报姓名。下一轮的单词回答才是 Amy。","boy+@Leo girl+@Amy",7);
  exchange('english.beijing-four-lower-track-we-on-opposite-ends-of-a-phone-call',"在家庭英语电话里辨清两端各自说的 we","1","电话另一端的 we/Sue/Jay","Mum and I are ~at home~.","Dad and I are ~at the station~.","Jay and Dad are at the station.","Sue and Mum are at the station.","第二端的 I 指 Jay，与 Dad 一起构成这一端的 we。","room:friends hall+friends",8);
  exchange('english.jieli4-food-infer-what-here-you-are-passes-from-the-speaker-and-previous-turn',"根据上一句和发话人理解同一句交接语递的是什么","0","谁在交接地图？/Lee/Ana","Your ~map~? Here you are.","Your ~pen~? Here you are.","Lee hands over a map.","Ana hands over a map.","相同交接语前的物品名决定递出的对象。","map+right pen+right",9);
  exchange('english.pep4-family-record-two-peoples-different-views-about-one-rule',"按说话人记录对同一条家庭规则的不同看法","1","谁觉得家规太早？/Dad/Ben","Nine is ~a good bedtime~.","It's ~too early~ for me.","Ben thinks nine is too early.","Dad wants a later bedtime.","评价词 too early 由第二位说话人给出。","dusk:bed+#9 dusk:#9+sad",10);
  exchange('english.jieli5a-festival-tell-a-greeting-turn-apart-from-a-question-and-its-answer',"在节日对话里分清问候与问活动的相邻话轮","1","谁在问节日活动？/Fay/Bo","~Happy New Year~!","Thanks. ~What will you do~?","Bo asks about plans.","Fay asks about plans.","问候在第一轮。第二轮从回应转向问活动。","~festival clock+ask",11);
  exchange('english.jieli5b-hobby-distinguish-a-request-to-join-from-a-request-to-help',"从 Can 的说话轮次区分请求一起做和请人帮助","0","谁想一起参加？/Jo/Mia","Can ~I join you~?","Can ~you help me~ first?","Jo wants to join Mia.","Mia wants to join Jo.","can 后的 I 和 you 指向不同的行动者。","family+ask palm+ask",12);
  exchange('english.jieli5b-plans-separate-an-after-school-plan-from-an-after-dinner-plan',"按发话人和时段分别登记放学及晚饭后的计划","1","晚饭后的安排/Ben/Ann","I play ~after school~.","I draw ~after dinner~.","Ann draws after dinner.","Ben draws after dinner.","换一轮时人名和时间都要跟过去。","school+ball desk:rice+art",13);
  exchange('english.jieli5b-school-keep-your-school-tied-to-the-person-being-interviewed',"访谈换对象后重新定位 your school","1","现在问谁的学校？/Host/Li","Thanks, May. ~Li~, your turn.","~My school~ has a garden.","Li's school has a garden.","May's school has a garden.","点名后回答者换成 Li，my school 也随之改变。","mic+right day:school+rose",14);
  exchange('english.jieli5b-season-keep-the-reason-with-the-speaker-who-gave-it',"把季节活动理由保留在原说话人名下","0","春天的偏好理由/Tom/Jan","I like spring ~for the flowers~.","I like winter ~for the snow~.","Tom likes spring for its flowers.","Jan likes spring for its flowers.","把季节和 for 后的理由一起放回原发言人名下。","day:flower winter:",15);
  exchange('english.jieli5b-story-reconstruct-who-asked-whom-to-act-in-a-written-dialogue',"从故事引号找出提出请求和收到请求的角色","0","谁请谁开门？/Jo/Max","~Max~, can you open the door?","~Sure~, Jo.","Jo asks Max to open it.","Max asks Jo to open it.","第一句呼唤接收请求的人，下一轮由 Max 答应。","door+ask room:open",16);
  exchange('english.jieli5b-weekend-keep-the-day-when-a-follow-up-changes-the-speaker',"接力访谈换发话人时保住前问所指的那一天","1","星期二参加活动的人/Host/Lee","Bo came ~on Tuesday~. And you?","I came ~that day too~.","Lee came on Tuesday too.","Lee came on Wednesday.","that day 与 too 保持前一问的星期二，人物已换。","@Tue+ask @Tue+ok",17);
  exchange('english.pep-five-upper-original-reminder-listener',"听称呼判断提醒说给谁","0","提醒说给谁听？/Mia/Tim","~Tim~, don't forget your bag.","Thanks, ~Mia~.","Mia reminds Tim.","Tim reminds Mia.","祈使句开头的称呼指接收提醒的人。","bag+talk bag+ok",18);
  exchange('english.pep-five-upper-original-turn-taking-jobs',"按对话轮次找出最后接下任务的人","1","最后谁接手值日？/Kai/May","Can you take ~my turn~?","Yes, ~I'll do it~.","May accepts the job.","Kai offers to take May's turn.","I'll do it 表明后一位发言者接受任务。","clock+ask palm+ok",19);
  exchange('english.yilin-5l-voice-labels',"按对白区分提问者和自述者","0","谁提问？/Kim/Fay","~Where~ did you grow up?","I grew up ~in Bath~.","Kim asks the question.","Fay asks the question.","问号与 where 标出提问者，第一人称经历来自答话人。","~shipName town+@Bath",20);
  exchange('english.attribute-an-online-review-to-its-writer-and-separate-it-from-the-page-rating',"在英文评论页分清页面总评分与署名者各自的经历","1","哪一条是署名个人经历？/Page/Jo","~Overall~ rating · four stars","~I waited~ half an hour.","Jo waited thirty minutes.","Jo rated it four stars.","页面总评分汇总多人信息，不能写成 Jo 的个人打分。","star*4 time30",21);
  exchange('english.jieli6b-serve-p35',"在分角色购物中判断下一句由谁说","0","谁应该接着报价？/Buyer/Seller","~How much~ is this cap?","Let me check the tag.","The seller should give the price.","The buyer should offer a receipt.","顾客发出问价，接着应由售货员提供价格。","cap+ask ticket+glass",22);
  exchange('english.attribute-a-vlog-line-to-a-speaker-using-place-and-activity-clues',"从英文旅行视频文字稿的地点与活动推断一句话是谁说的","1","谁在湖边？/Jo/Li","I am drawing ~in town~.","I am taking photos ~by the lake~.","Li is photographing the lake area.","Jo is taking photos by the lake.","地点和活动都要在同一条解说里找到。","town+art lake:camera",23);
  exchange('english.compare-a-health-practice-by-description-and-speaker',"按做法和发言者说明太极拳等健康活动","1","谁描述太极拳活动？/Ana/Jim","We walk in the morning.","I ~practise tai chi~ in the park.","Jim practises tai chi.","Ana practises tai chi.","按实际说出的活动登记，不能只凭地点相似。","park:child park:move",24);
  exchange('english.fltrp-wusi-seven-lower-distinct-final-voice',"从英文故事收尾区分叙述者的话、同伴发言和读后提问","0","哪句是叙述？/Story/Jo","Jo ~closed the window~.","“~I wonder~ what happens next.”","The narrator reports an action.","Jo reports a future event.","叙述者给出动作。引号内是 Jo 的疑问。","room:window ask+clock",25);
  exchange('english.separate-music-reactions-from-listening-contexts',"把两位听众的音乐感受与使用场景对应起来","0","谁说自己阅读时听音乐？/Ana/Bo","I listen ~while I read~.","I listen ~on my walks~.","Ana listens when reading.","Bo listens when reading.","两位都用 I，while 后的场景决定记录归属。","books:sound+book road:child+sound",26);
  exchange('english.sflep-seven-upper-identify-a-speaker-from-school-life-clues',"从英语校园谈话里的职责和经历判断说话人身份","1","哪位是在校教师？/Lin/Wu","I ~hand in~ my homework.","I ~teach~ this class.","Wu teaches the class.","Lin teaches the class.","在这段谈话中，授课动作直接说明职责。","paper+right room:teacher",27);
  exchange('english.she54-seven-lower-distinct-advice-by-speaker',"把英文报道中的护树建议和具体做法归到同一位受访者名下","1","谁建议给树立保护标志？/Kai/Lan","I ~looked at the roots~.","We ~should add a sign~ here.","Lan suggests a sign.","Kai suggests a sign.","should 提议来自 Lan，观察树根是另一人的行动。","tree+glass tree+sign",28);
  exchange('english.she54-seven-lower-distinct-courtroom-clues',"读英文庭审对白区分自报姓名和旁人提供的线索","0","谁自报姓名？/Rae/Kim","~My name is Rae~.","I ~saw Rae~ near the gate.","Rae gives her own name.","Kim introduces herself as Rae.","第一句自报姓名。第二句只说见过谁。","@Rae+girl day:girl+gate",29);
  exchange('english.fltrp-eight-lower-distinct-family-promise',"从英语家庭对话中分辨他人期待与本人承诺","1","谁作出了自己的承诺？/Dad/Leo","I ~hope~ you'll read more.","I ~will read~ every night.","Leo makes the promise.","Dad promises to read nightly.","希望别人读书与承诺自己读书分属不同发言。","book+idea dusk:book",30);
  exchange('english.fltrp-eight-lower-distinct-team-conflict',"从英语求助邮件中区分成员诉求和带队人的难处","0","组员的诉求/Bo/Lead","Can we ~start later~?","The hall is ~booked until noon~.","Bo asks for a later start.","The leader requests a new hall.","提问表达诉求，答话指出场地条件。","clock+ask day:hall+#12",31);
  exchange('english.fltrp-wusi-eight-upper-distinct-blogger-reply',"在英文智能家居网帖中追踪楼主与评论者的不同设备","1","评论者在用哪种设备？/Post/Reply","My ~lamp~ turns off at dawn.","My ~clock~ wakes me at six.","The reply describes a clock.","The reply describes a lamp.","两条帖子各自使用 my，先看它属于主帖还是评论。","~dawn room:#6+bell",32);
  exchange('english.kepu8-lower-attribute-reported-experiences-to-speakers',"用英文听记表把个人体验归还给相应讲述者","0","谁经历了下雨？/Eli/Kim","~I got wet~ in the rain.","I ~stayed inside~.","Eli got wet.","Kim got wet.","每位讲述者只报告自己的经历。","rain:child room:window+girl",33);
  exchange('english.kepu8-lower-compare-reasons-for-a-shared-favourite',"比较英语对话里喜欢同一人物的不同理由","1","谁因为勇气喜欢主角？/May/Tom","I like her ~kindness~.","I like her ~courage~.","Tom admires her courage.","May admires her courage.","人物相同但理由不同，courage 属于 Tom。","girl+heart girl+star",34);
  exchange('english.ljpep-eight-upper-distinct-interview-source',"将英语连续采访中的见闻分配给正确受访者","0","第一位受访者看到什么？/Lee/Ana","I saw ~a bridge~.","I saw ~a tower~.","Lee saw a bridge.","Lee saw a tower.","采访对象切换后，后一个 I 不再是 Lee。","sea:bridge day:tower",35);
  exchange('english.match-each-career-speaker-with-their-job-and-preparation-actions',"按说话人核对职业愿望与明确提出的准备行动","1","已经提出哪项准备行动？/Tom/Jan","I ~hope to be~ an artist.","I'll ~take a drawing class~.","Jan plans a drawing class.","Tom already took the class.","希望从事某职业和具体的准备计划分列记录。","idea+art desk:art+teacher",36);
  exchange('english.pep-eight-lower-distinct-benefit-direction',"在英语志愿服务交流中辨认双方分别获得的收获","0","志愿者从哪里得到收获？/Jo/Guest","I ~learnt to explain~ things.","Your tour ~helped me find art~.","Jo improved at explaining.","The guest learnt to guide Jo.","前一位说自己的讲解收获，后一位说得到帮助。","room:talk+mic museum+photo",37);
  exchange('english.pep8-keep-the-reported-reason-with-its-speaker',"将英语自述的情况和原因填回同一人名下","1","谁因早班车而早起？/May/Lee","I get up early ~to run~.","I rise early ~to catch the bus~.","Lee gets up early for the bus.","May gets up early for the bus.","行为相似时用原因区分，保留发言者名字。","day:run day:bus",38);
  exchange('english.sflep-eight-lower-separate-a-makers-own-reason-from-a-visitors-judgement',"在英文匠人小传中分清本人说的动机和旁人给的评价","0","匠人本人说的动机/Mei/Guest","I weave ~to remember home~.","Her work is ~beautiful~.","Mei weaves to remember home.","Mei says she is the best.","to remember 引出本人动机，beautiful 是旁人评价。","basket+home basket+heart",39);
  exchange('english.bnu-nine-upper-follow-a-poems-switch-from-they-to-i',"根据英语诗歌中 they 转向 I 的位置辨认说话人对财富的态度","1","哪种是第一人称的财富观？/Others/Writer","They count ~coins~.","I value ~time with friends~.","The writer values friendship.","The writer only counts coins.","主语从 they 转为 I，第二条才表达作者自己的看法。","~string room:friends+clock",40);
  exchange('english.fl54-nine-track-a-reply-across-the-greeting-and-signature',"用英文邮件的称呼与落款核对谁向谁求助","1","谁写信向谁求助？/开头/落款","~Dear Pat~, could you help me?","Best wishes, ~Kim~","Kim asks Pat for help.","Pat asks Kim for help.","称呼点明接收人，落款把正文中的 me 定位到 Kim。","letter+@Pat letter+@Kim",41);
  exchange('english.fltrp-nine-upper-distinct-work-view',"在英文作品介绍中分开作者对青年的看法和读者个人评价","0","原作者的观点/Writer/Reader","I ~trust young people~.","I ~liked the ending~.","The writer trusts young people.","The reader wrote the ending.","原作者对青年的观点和读者对作品的评价分开记。","note+class book+heart",42);
  exchange('english.fltrp-wusi-nine-distinct-inspiration',"读英文成就帖时分清被介绍者和受启发的留言者","1","谁从事迹受到启发？/Post/Lee","Bo ~built a model~.","That ~inspired me~ to try too.","Lee was inspired by Bo.","Lee built Bo's model.","评论负责表达感受，me 指留言者。","tool+wheel idea+tool",43);
  exchange('english.pep-nine-upper-distinct-survey-reasons',"从英文家庭调查文字稿给不同受访者配上理由","0","哪位因距离近而步行？/Mia/Rob","I walk ~because it's near~.","I walk ~to enjoy the view~.","Mia lives close by.","Rob says it is close by.","同样选择步行，第一位给出距离原因。","home+school lake:child",44);
  exchange('english.sh9-better-me-file-a-callers-observation-apart-from-a-presenters-suggestion',"用模拟电台文本分别登记来电者见闻和主持人建议","1","电台上谁在提出建议？/Caller/Host","I ~saw~ a queue at the hall.","You ~could check~ the timetable.","The host suggests a check.","The caller gives advice.","来电者描述见闻，主持人用 could 提议。","~queue clock+note",45);
  Object.assign(custom,{
    sweep:at(0,0,l(0,-23,0,9,ink,4)+shape('M-8 4H8L15 20H-15Z',gold)+r(3,q=>l(q*6-6,10,q*8-8,19,ochre,1.4)),1,27),
    spare:at(-23,0,prop.bowl,.69)+at(22,0,prop.money,.78),
    minutes:at(-19,0,dial(10),.84)+at(21,0,prop.minus,.66),hallStage:at(-25,0,prop.hall,.73)+at(18,0,prop.mic,.83),
    cycle:at(-23,0,note('2018'),.8)+at(22,0,note('2020'),.8),
    turtle:round(0,0,15,'#89bf78')+draw('M-10 9L10-10M-11-6L6 11',jade)+round(17,-4,7,mint)+d(19,-6,1.6,ink),
    plates:r(4,j=>at(-16+j%2*32,-12+24*Math.floor(j/2),prop.bowl,.57)),
    sharing:r(3,j=>at(-33+j*33,0,b(-14,-13,28,26,ivory,3,ochre)+round(-6,0,5,orange)+round(6,0,5,orange))),
    bench:box(-29,-12,58,15,'#d99a51')+box(-33,5,66,6,'#d99a51')+r(2,j=>l(-24+j*48,-4,-24+j*48,21,ink,4)),
    fan:round(0,0,20,sky)+r(4,j=>at(0,0,shape('M0 0Q-16-13-4-16Q5-16 0 0Z',teal),1,j*90)),
    splitNest:at(0,7,prop.basket,1.25)+r(2,j=>at(j*22-11,-9,prop.hen,.51)),
    lamp:at(0,0,prop.shine,1.37)+at(0,1,prop.lamp,1)
  });
  const message=(id,title,type,tag,mail,note,g,miss,why,layout,k)=>{
    const [who,task]=tag.split('/'),idx=(k+g.length)%2,replies=two(idx,g,miss),records=[mail,note];
    add(id,title,'点信纸和记录查证，点下方句子换一种回复。点邮票预览图文回信，也可以写自己的三行草稿。',
      [C('资料',['来信','记录'],k%2),C('回复',replies,(k>>1)%2),C('信纸',['对照资料','预览回信'])],(i,j,fold,show)=>{
        const ok=j===idx,photos=images(layout),line=replies[j];
        let out=b(6,6,348,188,paper,11,grey)+r(11,m=>l(17+m*30,12,32+m*30,12,m%2?blue:orange,4))+
          txt(138,37,who+' · '+task,248,jade,14)+tap(2,1-fold,at(316,36,prop.letter,.96,fold?-8:6)+b(288,14,56,43,'transparent'));
        if(fold){
          out+=tap(2,0,p('M9 63L180 125 351 63V152H9Z','#f3e2bd')+
            p('M9 152L180 85 351 152Z','#e5ba74')+picture(180,99,photos[ok?2:3],true,1.24));
        }else{
          out+=r(2,m=>{
            const y=71+m*47;
            return tap(0,m,page(13,y-21,334,43,m===i?ivory:'#f2f7f7')+picture(45,y,photos[m],m===i,.5)+
              caption(lines(210,y,clean(records[m]),256,ink,14)));
          });
        }
        out+=tap(1,1-j,b(11,151,338,39,show?(ok?jade:rust):navy,8)+caption(lines(180,170,line,324,paper,14)));
        return [out,fold?line:records[i],fold?'预览收件人为“'+who+'”。点信封返回原文。':'当前回信为 '+line,
          (ok?'这句话回应了来信。':'可改用 '+g+' ')+why];
      },'校对回信');
    draft(id,task,true);
  };
  const reason=(id,title,best,goal,a,z,g,other,why,layout,k)=>{
    const right=(k+g.length)%2,opts=two(right,g,other),src=[a,z];
    add(id,title,'沿左边拖动黄点挑一句支持判断的原文。点判断条换一种说法，再查图，看看哪一点真的有根据。',
      [R('选取的材料',1,2,1+(k%2)),C('判断',opts,(k>>1)%2),C('读法',['读两条','只看选句','标记重点'])],
      (n,j,mode,show)=>{
        const i=n-1,fit=i===+best,ok=j===right,selected=opts[j],photos=images(layout);
        const out=titleBar(goal)+l(23,61,23,117,grey,4)+r(2,m=>{
          const y=61+m*56,chosen=m===i,hidden=!chosen&&mode===1&&!show;
          return tap(0,m+1,b(43,y-26,311,52,chosen?show?fit?mint:pink:ivory:paper,8,chosen?ochre:grey)+
            (hidden?l(64,y,328,y,grey,3,'6 7'):picture(83,y,photos[m],chosen,.622)+
              caption(lines(235,y,noMark(src[m],(mode===2||show)&&chosen),226,ink,14)))+
            d(23,y,7,paper,teal,2));
        })+grip(23,61+i*56,0,56,true)+
          tap(1,1-j,b(6,149,348,46,show?(ok?jade:rust):navy,8)+picture(44,172,photos[ok?2:3],false,.54)+
            caption(lines(209,172,selected,266,paper,14)));
        const guide='第 '+n+' 条能支持下面这个判断吗？ '+selected;
        const proof=(fit?'原文找对了。':'从第 '+(+best+1)+' 条的 '+cue(src[+best])+' 入手。')+(ok?'判断有根据。':'试试 '+g+' ')+why;
        return [out,src[i],guide,proof];
      },'核对理由');
  };
  message('english.write-a-conditional-english-etiquette-reply-for-a-specific-host',"写针对特定主人和场合的英语礼仪回信","M","主人/回复野餐邀请","Could you bring a ~cup~ to our picnic?","Jo · Saturday · Hill Park","Thanks, Jo. I'll bring a cup.","Thanks for the dinner at home.","写出主人的名字，用野餐所需的杯子回应邀请。","cup+ask park:@Sat park:cup room:rice",1);
  message('english.shanghai6-email-switch-visitor',"辨认往来邮件中来访者和目的地的变化","M","笔友/确认下次来访方向","I ~visited you~ in York last May.","Next visit · I go to Sam in Bath.","I'll visit you in Bath.","You'll visit me in York again.","上次对方来约克，这次写信人要去巴斯。","road:van+@York map+@Bath right+@Bath left+@York",5);
  message('english.beijing-four-lower-choose-a-regular-job-for-a-helper-award',"从英语小帮手问答中摘出经常做的家务写在奖卡上","M","小帮手/把常做的家务写上奖卡","What do you ~often~ do at home?","I often ~sweep~. I cooked once.","You often sweep the floor.","You often cook dinner.","once 记录一次经历，奖卡要表扬经常做的事。","home+ask ~sweep ~sweep desk:rice",7);
  message('english.pep4-community-label-a-model-feature-as-planned-not-built',"把社区草图上的计划设施写成方案说明","M","社区邻居/说明计划中的设施","What is ~planned~ near the lake?","Map key · dotted garden = future","We plan a garden by the lake.","The garden is already open.","按图例把拟建和已经开放分开。","lake:ask map+flower lake:flower+clock park:open",9);
  message('english.beijing-five-upper-check-both-parts-of-a-sports-reply',"按英文留言的两个问题检查回帖有没有答全","M","同学/答复两个问题","~When~ and ~where~ is the sale?","Friday · gym","On Friday in the gym.","It's in the gym.","逐个对照疑问词，检查是否还缺日期。","clock+map @Fri+ball @Fri+hall room:ball",11);
  message('english.compare-english-menu-designs-by-reader-tasks-and-complete-information',"按读者任务评价英文菜单的内容和版式","M","菜单设计者/方便按预算点餐","Can I see the ~price~ of each dish?","Prices on a separate, unlabelled list.","Put each price by its dish.","Add a bigger title.","菜名和价格就近对应，才方便逐项查价。","~spare ticket*3 soup+money @Menu",13);
  message('english.use-time-and-purpose-to-summarize-an-astronauts-routine',"按时间和目的从英语航天日程写短讯","M","校报记者/写一条日程短讯","What is the ~ten o'clock~ test for?","10.00 · test camera · check focus","At ten we test the camera's focus.","At noon we launch the camera.","同时保留时间、测试对象和目的，不能自行加发射信息。","#10+ask camera+glass #10+camera #12+camera",17);
  message('english.pep-seven-upper-distinct-place-reply',"在英文回信中写清喜欢的校园地点及理由","M","新同学/介绍最喜欢的校园地点","Which place do you like ~and why~?","Our library · quiet reading corners","I love the library. It's quiet.","The library is on the left.","位置说明没有表达偏好和理由。","school+heart books:child books:heart books:left",19);
  message('english.fltrp-eight-lower-distinct-research-poster',"为英语发现海报补充研究成果的重要性","M","科学展观众/补充发现的重要性","We found a ~shorter path~. So what?","The walk now takes ten minutes less.","It saves walkers ten minutes.","We found a shorter path.","用节省的时间解释发现有什么用。","road:fork ~minutes clock+minus road:fork",27);
  message('english.fltrp-wusi-eight-upper-distinct-blog-continuation',"给英语科技评论添上衔接原帖的新信息","M","科技论坛作者/回应并补充测试条件","Your post says the lamp works ~indoors~.","We tried it outside in daylight.","We also tested it outdoors.","You tested the lamp indoors.","用 also 把新试验接到已有信息之后。","room:lamp day:lamp day:lamp+ok room:lamp",29);
  message('english.renai8l-separate-a-quoted-food-explanation-from-the-letter-writers-observation',"从英语家乡食物信件区分转述的来由和写信人的所见","M","美食专栏编辑/指出亲眼看到的部分","Grandma ~says~ it began long ago.","I ~watched~ them shape the cakes.","I saw the cakes being shaped.","I saw how the tradition began.","听来的由来要保留来源，亲见范围只及制作过程。","elder+talk desk:riceCake desk:palm+riceCake roll+ask",31);
  message('english.sh8-wildlife-relay-an-obligation-without-changing-an-optional-step-into-a-rule',"转述英语保护通知时保留义务强度和适用对象","M","参观者/保留对象和义务强度","~Visitors must~ stay on the path.","Notice · bird reserve","Visitors must keep to the path.","Visitors may use the path.","must 表示必须，改成 may 会丢失义务。","day:sign+child marsh:bird day:sign+ok day:sign+ask",33);
  message('english.adapt-a-real-event-for-reader-purpose-and-evidence',"按读者和用途改写同一英语事件并保留事实边界","M","校报编辑/报道报名事实","How many ~signed up~ for the trip?","30 names. Attendance not recorded.","Thirty pupils signed up.","All thirty went on the trip.","报名人数有记录，实际出行情况仍未知。","bag+ask note+@30 note+pen family+bus",37);
  message('english.fltrp-nine-upper-distinct-history-bookpage',"按英语班级历史册的对象类型选择引入语","M","班史册读者/引出一个地点","Which ~place~ changed our class?","The old hall became our first theatre.","This is where we first acted.","This is the pupil who acted first.","地点用 where 引入，人物才用 who。","school+ask ~hallStage stage:class child+@1",39);
  message('english.pep-nine-upper-distinct-sports-poster-time',"给英文赛事海报分别填写创办时间和举办周期","M","赛事编辑/填周期和创办时间","When did it ~start~? How often is it held?","First race · 2018. Every two years.","Since 2018, every two years.","Twice a year since 2018.","每两年一次和一年两次对应不同周期。","run+ask ~cycle ~cycle run*2",41);
  reason('english.sflep-eight-upper-use-could-not-agree-more-in-a-cultural-debate',"辨认并使用 I couldn’t agree more 表示强烈赞同的英语立场","1","判断说话人对新计划的态度","I haven't read the plan.","I ~couldn't agree more~ with it.","Full agreement.","Strong disagreement.","这里是已经赞同到不能再赞同的程度。","note+ask talk+ok ok+heart cross+angry",0);
  reason('english.pep5b11-cause-p17',"用季节活动补全偏好理由","0","解释为什么喜欢冬天","I can ~skate~ on the ice.","I swim outside every summer.","I love winter sports.","I love the summer heat.","滑冰对应冬季的活动。","snow:skate sea:pool snow:heart desert:sun",1);
  reason('english.sh9-leisure-explain-different-film-preferences-using-each-viewers-own-reason',"用各观众说出的理由解释英语材料里的电影偏好","1","解释 Kim 为什么爱看喜剧","Sam loves the music in films.","Kim says, \"Comedies ~make me laugh~.\"","Kim enjoys the jokes.","Kim loves the soundtrack.","理由和人名要来自同一位观众的发言。","film+sound film+happy stage:happy sound+drum",2);
  reason('english.beijing-four-lower-keep-two-groups-reasons-with-their-yes-and-no-votes',"把英语小组讨论里赞成和反对的理由配回各组","0","给支持延长午休的一组配理由","Yes. We'd have ~time to read~.","No. We'd go home later.","More time for books.","An earlier trip home.","赞成方说的是多出的阅读时间，反方担心回家晚。","room:book+clock dusk:home books:book day:home",3);
  reason('english.beijing-six-lower-read-opposing-questions-in-a-fable',"从英语寓言中带问号的两句辩论读出相反立场","1","寓言中反对独自出发的一方","Why wait for the slow turtle?","How can I ~leave a friend behind~?","We should wait for our friend.","I should go alone.","反问表达舍不得丢下朋友，含义是愿意等。","~turtle friends+ask friends+clock road:child",4);
  reason('english.yilin-seven-lower-distinct-day-out',"在英语出游对话中追问景点活动并给出理由","1","追问在湖边能否观鸟","The hill has a long path.","I want to ~see birds~ at the lake.","Can we watch birds there?","How high is the hill?","活动提问应顺着刚说出的兴趣。","day:fork lake:bird lake:bird+glass day:mountain+up",5);
  reason('english.meal-portion-choose-enough-without-waste',"阅读供应和人数信息选择适量份数并说明理由","0","按人数分配，刚好每人一份","~Six~ friends. ~Two~ pieces per box.","We have four empty plates.","Three boxes, one piece each.","Two boxes, one piece each.","每盒两块，六人各一块共需三盒。","child*6 ~plates ~sharing box*2",6);
  reason('english.weather-activity-reason-and-update',"根据英语天气信息调整活动并说明一条理由","1","依据天气为露天画展改地点","The hall is painted blue.","~Rain~ is likely this afternoon.","Let's move indoors to keep dry.","Let's stay outside for the sun.","预报提到可能下雨，室内可避雨。","hall+blue rain:cloud room:umbrella day:sun",7);
  reason('english.beijing-five-lower-join-two-views-of-a-city-with-their-evidence',"合读两段英语城市印象时保留每个人的看法和例子","0","把交通印象还给 May","May says, \"The ~trams~ are fast.\"","Ali says, \"The gardens are quiet.\"","May calls the trams fast.","May calls the gardens quiet.","分别记录两人举出的具体事物。","road:train+speed park:flower road:train+fast park:grass",8);
  reason('english.jieli5b-sign-separate-a-warning-explanation-from-the-requested-action',"分别摘记警示给出的理由与行动要求","0","给绕行要求找到原因","The bridge is ~closed for repairs~.","Use the east path.","The bridge is being fixed.","Everyone likes the east path.","第一条解释原因，第二条要求行动。","sea:bridge+tool road:right bridge+tool road:heart",9);
  reason('english.pep-five-upper-original-welcome-letter',"在欢迎信里给出与季节相符的理由","1","欢迎信中解释春季来访的好处","In December the lake freezes.","In April the trees ~bloom~.","Come in spring for the flowers.","Come in spring for the ice.","按来访季节选景物，花开对应本例的四月。","snow:ice day:blossoms park:flower snow:ice",10);
  reason('english.respect-picture-evidence',"用画面中的行动说明敬重的理由","0","用具体行动解释敬重队长的原因","Jo ~helps a new player~ practise.","Jo wears blue shoes.","Jo supports new players.","Jo wins every match.","帮助新队员是可见行动，鞋色无法证明输赢。","day:friends+ball shoes+blue day:child+ball medal",11);
  reason('english.fltrp-seven-lower-distinct-travel-reason',"用英语从旅行偏好中抽取例子和理由","1","解释为什么想坐火车旅行","I packed two shirts.","I like ~watching fields go by~.","I enjoy the view from a train.","The train is always cheapest.","记录的是沿途风景的吸引力，没有比较票价。","shirt*2 day:grassland day:train+grass train+money",12);
  reason('english.pep-seven-lower-distinct-such-examples',"用英语短语 such as 判断清单是否列尽所有例子","0","判断清单是否已经列尽","We grow herbs ~such as~ mint.","We grow only mint.","More herbs are possible.","Mint is the only herb.","such as 表示举例，不能据此推出只有一种。","plant+leaf day:leaf leaf+plus leaf+@1",14);
  reason('english.she54-seven-lower-distinct-honest-choice',"用英文选择问句讨论两种做法并给出理由","0","为骑车还是步行的选择提供理由","The walk takes ~only five minutes~.","The bell is new.","Let's walk. It's close.","Let's take a plane. It's far.","把具体步行时间和偏好连起来。","child+five bell home+school sky:plane",15);
  reason('english.she54-seven-upper-distinct-device-choice',"用设备的动作和触发条件解释个人偏好","1","解释为什么喜欢这盏自动灯","The lamp came in a brown box.","It ~lights up when I enter~.","I like the hands-free light.","I must find a switch each time.","进门是触发条件，自动亮起解释了方便之处。","lamp+box ~lamp lamp+child off",16);
  reason('english.yilin-seven-lower-distinct-compare-homes',"对照英文家庭资料表判断共有特点是否有依据","1","支持一家两人都爱骑车","Ari rides. No record for Mo.","Ari · ~cycling~. Mo · ~cycling~.","Both enjoy cycling.","Neither likes cycling.","要给两人都找到记录，空白不能当成否定。","day:bike+ask road:bike*2 road:friends+bike bike+cross",17);
  reason('english.yilin-seven-upper-distinct-clothing-colour',"在英语服装交流中对齐颜色偏好和选择理由","0","解释 Ava 为什么选蓝色外套","Ava says, \"Blue ~matches my bag~.\"","Bo says, \"Green is bright.\"","Ava likes the colour match.","Ava wants a brighter green.","颜色和理由来自同一处发言。","shirt+blueBag fresh+sun shirt+blueBag coat",18);
  reason('english.bnu-eight-lower-reading-language-benefit',"让英文外语学习理由与具体经历相互支持","1","说明为什么想多学一点英语","We ate lunch at school.","I wanted to ~talk to a visitor~.","I want to chat with visitors.","I only want a higher mark.","从具体交流经历回到学习目的。","school+rice friends+talk friends+mic note+up",19);
  reason('english.fltrp-eight-lower-distinct-discovery-revision',"读英语自然发现时追踪旧看法和新证据","1","挑出促使看法改变的新观察","I once thought the nest was empty.","Today I ~saw two chicks~ in it.","The nest is in use now.","The nest has always been empty.","把过去推测和今天观察按时间分开。","day:basket ~splitNest ~splitNest basket",20);
  reason('english.fltrp-eight-upper-distinct-debate-reason',"给英语辩论立场配上理由和实例","0","为增加长椅的主张提供实例","Five visitors ~stood for an hour~.","There are four red signs.","More seats could help visitors.","All visitors hate sitting.","站立时间为可能的需求提供线索，不能断言每个人的喜好。","day:class+#1 sign*4 ~bench chair+cross",21);
  reason('english.fltrp-eight-upper-distinct-device-rules',"写英语数字工具约定时说明适用场景和理由","1","给讨论课的设备约定补充理由","The new tablets are light.","Alerts ~interrupt our discussion~.","Mute alerts during group talks.","Never study with any device.","约定指向讨论时被打断的具体情境。","screen+leaf phone+sound off+talk no+screen",22);
  reason('english.fltrp-eight-upper-distinct-opinion-example',"用英语发问和追查的实例支撑好奇心观点","1","用一个例子表现持续好奇","I put the book on a shelf.","I asked ~why~ and ~checked two books~.","I followed up my question.","I stopped after asking.","提出问题以后继续查资料，才表现出追查。","books:book book*2+ask book+glass ask+cross",23);
  reason('english.justify-an-english-view-about-a-job-with-a-reading-detail',"用阅读里的具体细节支持对职业的英语评价","0","用细节说明导游很耐心","She ~explained it three times~.","She wore a green coat.","She took time to explain.","She refused all questions.","反复说明是支持评价的行为细节。","talk*3 coat teacher+talk ask+cross",24);
  reason('english.kepu8-lower-read-a-balanced-opinion-on-internet-use',"用英语表明网络使用立场并保留必要限制","0","表明支持上网并保留条件","Yes, ~if we set a time limit~.","No online work at any time.","I support it within a limit.","I support it with no limits.","条件部分决定支持到什么程度。","screen+clock screen+no screen+clock screen+plus",25);
  reason('english.pep-eight-upper-distinct-friendship-examples',"用英语论坛中的两种不同帮助解释同一个交友观点","1","用两种帮助说明朋友互相支持","Both friends wear caps.","Jo ~listens~. Max ~shares his notes~.","Friends help in different ways.","Both only lend money.","倾听和分享笔记是两种不同的帮助。","cap*2 sound+note note+friends money*2",26);
  reason('english.pep-eight-upper-distinct-future-claim-polarity',"核对英文未来预测的肯定、否定和说话人立场","0","找出反对所有车都会消失的预测","Lee says, \"Cars ~won't all~ vanish.\"","Mo says, \"All cars will vanish.\"","Lee expects some cars to remain.","Lee expects all cars to vanish.","否定作用于全部消失这个判断，不能漏掉 all。","road:car road:car+cross road:car*2 road:",27);
  reason('english.pep-eight-upper-distinct-quiet-holiday',"用英文假期评价修正只按行程多少作出的判断","1","修正行程少就一定无聊的判断","We saw one village.","I ~loved~ our quiet week there.","One stop can be enjoyable.","Few stops always mean boredom.","一个愉快的反例就能否定一定无聊。","day:town day:heart day:home+heart town+sad",28);
  reason('english.sh8-imagine-record-agree-disagree-and-unclear-from-a-characters-own-words',"按人物原话登记赞成、反对或态度未明","1","给尚未表态的人登记立场","Mo says, \"I'm against the idea.\"","Jo says, \"I ~need time to think~.\"","Jo has not decided yet.","Jo has rejected it.","还需考虑意味着态度未明。","idea+cross idea+clock ask+clock idea+cross",29);
  reason('english.she-eight-lower-distinct-author-challenge',"从英语时尚文章的反问和结尾读出作者对模仿的态度","0","判断作者是否鼓励照搬时尚","Why copy? ~Find your own style~.","The jacket has two pockets.","The writer values personal style.","The writer wants exact copies.","结尾给出的行动建议可以帮助判断反问的方向。","shirt+star coat art+shirt shirt*2",30);
  reason('english.she-eight-lower-distinct-detail-support',"用英语功能细节支撑对现代发明的评价","1","用功能解释电子词典的便利","Its case is silver.","It ~reads new words aloud~.","It helps me hear new words.","It never needs power.","发音功能可以支撑听读方面的评价。","steel+dictionary dictionary+sound english+sound lamp+cross",31);
  reason('english.she-eight-lower-distinct-main-example',"区分英语议论段的核心判断和文中确实举过的例子","1","找出作者实举的节能例子","Small daily choices matter.","~For example~, I turn off the fan.","The writer switches off a fan.","The writer buys solar panels.","区分总的判断、文中例子和自己想到的例子。","day:sun ~fan off+wind sun+money",32);
  reason('english.weigh-a-digital-choice-with-one-benefit-and-one-limit',"在初中英语讨论里综合数字工具的好处与使用限制","0","同时保留工具的用处和限制","Maps ~help~, but ~check the date~.","My phone is blue.","Use maps and check their dates.","Every map is up to date.","转折前给好处，转折后限定使用条件。","map+clock phone+blue map+note map+ok",33);
  reason('english.yilin-eight-lower-practice-attraction-reply',"从英语景点对话中找出喜好和不参加的具体理由","1","区分喜好与这次不参加的原因","Ben likes boat rides.","Ben ~has a class~ at that time.","Ben is busy then.","Ben dislikes boats.","一次时间冲突不能推翻已有偏好。","boat+heart room:teacher+clock school+clock boat+cross",34);
  reason('english.bnu-nine-upper-find-the-new-reason-after-not-only-in-a-swap-argument',"借 isn’t only 和次序词提取英文交换倡议中省钱以外的理由","0","找出交换旧物省钱以外的好处","It ~also cuts waste~.","We can spend less.","We throw less away.","We pay less for new things.","also 引出第二个独立理由。","bin+minus money+minus bin+minus money+minus",35);
  reason('english.bnu-nine-upper-justify-a-medium-by-the-evidence-readers-need',"依据受众需要核查的内容为英语报道选择媒介并说明理由","1","帮读者核对精确的路线转弯处","The park sounds peaceful.","Readers need ~each turn~ marked.","Add a route map.","Send only a sound clip of birds.","路线图能同时显示方位和转弯位置。","park:bird map+fork map+sign bird+sound",36);
  reason('english.news-channel-reason',"把英语对话里的信息渠道和选择理由配对","0","给选择广播的说话人匹配理由","I listen ~while washing dishes~.","I like a map I can zoom in on.","Radio leaves my hands free.","Radio lets me zoom in.","听广播能配合手上正在做的事。","bowl+radio map+glass radio+palm radio+glass",37);
  reason('english.sflep-nine-lower-identify-qualified-value-despite-a-cost',"从英语说明文的成本解释和保留措辞读出作者是否认为值得","1","找出对成本有所保留的肯定评价","The price is twenty pounds.","It's costly but ~may be worth it~.","It might be a good buy.","It is certainly a bargain.","may 保留不确定性，仅有价格不能推出作者态度。","@£20 money+ask money+ok money+heart",38);
  reason('english.sflep-nine-lower-recover-the-hosts-reason-for-selecting-an-escort',"从英语观演邀约中分清陪同任务和特意选择某人的理由","1","找出特意邀请 Jo 的原因","Please come with my sister.","I chose you ~because you know the play~.","Jo knows the play.","Jo must sell tickets.","陪同是任务，because 后说明为何选这个人。","friends+letter stage:book stage:child+book ticket+money",39);
  reason('english.sh9-twain-select-evidence-for-a-story-comment-or-an-influence-claim',"给英语故事评论与生平影响判断挑不同证据","0","为传记中的影响判断找依据","Her work ~inspired young artists~.","The story ends with a surprise.","Her work influenced artists.","Her life ended like the story.","影响判断需要后来的实际反应，小说结尾属于作品情节。","room:art+idea book+shout stage:child+art book+cross",41);
  reason('english.shanghai-wusi-nine-upper-distinct-connection',"辨认英文民俗议论中连接过去与团结社区的两条理由","0","概括习俗的两条理由","We ~remember~ and ~meet as a community~.","The fair lasts two days.","It keeps memories and unites people.","It only fills time.","合并纪念过去和今天聚在一起两条理由。","photo+friends day:store+@2 room:album+friends clock",42);
  reason('english.shanghai-wusi-nine-upper-distinct-main-claim',"从英文观点文中找出能统领多段的主张","1","找能统领读书交友两段的主张","My friend lent me a green book.","Books bring ~ideas and friends~.","Reading helps us learn and connect.","All good books are green.","总观点应同时包含获得想法和交到朋友。","book+fresh idea+friends books:friends book+fresh",43);
  const turbine=at(0,0,l(0,2,0,28,ink,3)+r(3,q=>at(0,0,shape('M0 0Q-7-12 0-26L3-10Z',paper),1,q*120))+d(0,0,4,orange));
  const horse=round(0,0,15,'#bb7749')+shape('M-9-10L-17-20-5-14M10-10L14-22 3-12','#bb7749')+
    box(-9,0,18,19,'#edba81',8)+d(-5,-2,2,ink)+d(5,-2,2,ink)+draw('M-2-14L12-12 8-18',ink,6);
  Object.assign(custom,{
    windmill:at(-27,-2,prop.wind,.67)+at(14,0,turbine,.89),
    horse,coffee:at(-24,0,prop.tea,.8)+at(23,0,prop.milk,.8),
    withKey:at(-8,1,prop.bag,1.16)+at(-7,12,prop.key,.5,-45),
    jin:at(-24,0,prop.boy,.8)+at(0,0,prop.right,.58)+at(25,0,prop.girl,.7),
    mei:at(-24,0,prop.boy,.7)+at(0,0,prop.right,.58)+at(25,0,prop.girl,.8)
  });
  const interview=(id,title,type,what,a,z,left,right,why,layout,k)=>{
    const fields=what.split('/'),questions=[left,right],answers=[a,z];
    const start=(k+left.length)%2,permutation=two(start,0,1);
    add(id,title,'点顶部标签选目标，再上下拖黄点挑一个问句。点左图听回答，比较问题和答句能否对上。',[
      C('想了解',fields,k%2),R('发出的问句',1,2,2-k%2),C('对话',['先提问','听到答复','圈出答句重点'])],
      (goal,n,h,show)=>{
        const pos=n-1,pick=permutation[pos],ok=goal===pick,reveal=show||h,art=images(layout);
        const answer=answers[pick],question=questions[pick],col=show?(ok?jade:rust):navy;
        const out=r(2,j=>button(0,j,92+j*176,21,168,fields[j],goal===j))+
          tap(2,h?0:1,picture(76,96,art[pick],true,1.23)+
            d(28,62,12,navy)+t(28,67,reveal?'!':'?',paper,15))+
          l(162,69,162,122,grey,5)+r(2,j=>{
            const y=69+53*j;
            return tap(1,j+1,b(182,y-23,170,46,j===pos?ivory:paper,8,j===pos?ochre:grey)+caption(lines(267,y,questions[permutation[j]],159,ink,13.5)));
          })+grip(162,69+pos*53,1,53,true)+
          tap(2,(h+1)%3,b(9,155,342,40,col,8)+p('M45 156L59 145 77 156Z',col)+
            (reveal?caption(txt(180,181,noMark(answer,h===2||show),318,paper,16)):txt(180,181,'点这里听答复',310,paper,15)));
        const hint='想问“'+fields[goal]+'”。'+(reveal?'留意回答中的 '+cue(answer)+'。':'先想一想，可能收到哪类回答？');
        const proof=(ok?'问句符合目标。':'现在问的是“'+fields[pick]+'”。')+'要问“'+fields[goal]+'”，用 '+questions[goal]+' '+clean(answers[goal])+' '+why;
        return [out,question+(h?' '+clean(answer):''),hint,proof];
      },'检查问答');
  };
  interview('english.wh-question-purpose',"根据想询问的信息选择疑问词","Q","人物/地点","~Ben~ is here.","We're ~at the gate~.","Who is here?","Where are you?","who 要人名，where 要地点。","day:boy day:gate",0);
  interview('english.she54-six-upper-distinct-quiz-back',"根据动物知识卡背面的答案补全英语疑问词","Q","食物/活动时间","It eats ~grass~.","It feeds ~at night~.","What does it eat?","When does it eat?","用动物卡背面的食物或时间检查疑问词。","day:grass dusk:grass",1);
  interview('english.fltrp-seven-upper-distinct-question-focus',"按英语特殊疑问词定位习惯活动中缺少的信息","Q","日常活动/活动地点","I ~read~ after school.","I read ~at home~.","What do you do after school?","Where do you read?","做什么和在哪里做对应两类空格。","books:book room:book",2);
  interview('english.choose-when-or-where-by-the-missing-time-or-place',"按动作需要补充的时间或地点选择 when 与 where","Q","动作时间/动作地点","~At noon~.","~In the hall~.","When do we meet?","Where do we meet?","同一个 meet 可以追问不同信息。","day:#12 day:hall",3);
  interview('english.starting-line-g2l-choose-weather-or-season-talk-from-the-type-of-square',"看棋盘是天气图还是季节图，再选问句","Q","天气图/季节图","It's ~windy~.","It's ~autumn~.","What's the weather like?","What season is it?","风况回答天气，季节名回答时令。","day:wind ~autumn",4);
  interview('english.starting-line-g2l-distinguish-checking-a-clock-from-asking-about-everyday-time',"分清问现在几点和问每天几点做一件事","Q","钟面现在/每天作息","It's ~eight~ now.","I get up ~at seven~.","What time is it?","What time do you get up?","现在的读数和每天做事的时间分开问。","#8 room:bed+#7",5);
  interview('english.yilin3-choose-open-fruit-question-or-item-confirmation',"按现有线索选择开放问水果或专问某一种","Q","水果名称/是否为梨","It's ~a pear~.","~Yes~, it is.","What fruit is it?","Is it a pear?","开放问题需要说出种类，猜测问题只需确认。","pear pear+ok",6);
  interview('english.jieli4-reference-ask-who-is-by-a-person-or-where-a-named-person-is',"同一幅位置图中按需要选择问人或问地点","Q","树下的人/人的位置","~Lily~.","~Under the tree~.","Who is under the tree?","Where is Lily?","同一幅图可以先定位人或先找位置。","park:girl day:tree+girl",7);
  interview('english.jieli4-watch-ask-for-the-available-time-source-before-asking-for-the-hour',"分别问谁有读时工具和现在几点","Q","手表主人/现在时刻","~Tim~ does.","It's ~half past six~.","Who has a watch?","What time is it now?","谁有手表和现在几点需要不同类型的回答。","boy+watch #6.30",8);
  interview('english.pep-four-lower-original-school-clock',"用 What time 询问学校活动的时间","Q","上课时刻/课程内容","~At nine~.","~Art~.","What time is the class?","What class is it?","What time 专门问时刻。","#9 art",9);
  interview('english.pep-four-upper-original-picture-questions',"按英语看图提问选答天气、穿着或动作","Q","画中衣着/画中动作","~A raincoat~.","She's ~running~.","What is she wearing in the rain?","What is she doing in the rain?","下雨是背景，wearing 和 doing 分别决定回答衣着或动作。","rain:coat rain:run",10);
  interview('english.pep4-community-answer-a-place-question-or-an-action-question',"分清英文看图问句要答地点还是活动","Q","他们在哪/他们在做什么","~In the park~.","They're ~flying a kite~.","Where are they?","What are they doing?","地点用介词短语，动作可以用进行时。","park:friends park:kite",11);
  interview('english.ask-about-a-found-item',"追问遗失物品和找回地点","Q","丢的物品/找回地点","My ~blue cap~.","~By the desk~.","What did you lose?","Where did you find it?","先确认物品，再问找回位置。","cap desk:desk+cap",12);
  interview('english.beijing-five-lower-add-a-different-use-after-what-else',"用 What else 追问并补充同一事物的新用途","Q","已知用途/其他用途","We ~carry books~ in it.","We can ~keep toys~ in it too.","What do you use it for?","What else can you use it for?","else 表示还想追问另一种用途，too 表示补充。","bag+book bag+doll",13);
  interview('english.jieli5a-fruit-choose-an-open-or-specific-preference-question',"按已知线索选择开放提问或确认一种水果","Q","开放猜测/确认苹果","It's ~an apple~.","~Yes~, it is an apple.","What fruit is in the bag?","Is there an apple in the bag?","不知道水果名时可开放提问，已有猜测可直接确认。","bag+apple apple+ok",14);
  interview('english.jieli5a-rev-match-where-when-and-what-questions-to-different-profile-evidence',"按 where、when 和 what 从人物简介找不同类型的回答","Q","出生地/出生时间","~In Xi'an~.","~In May~.","Where was Jo born?","When was Jo born?","两句都可以用 in，地点和时间由后面的词决定。","town+@Xi’an @May",15);
  interview('english.jieli5a-subject-follow-up-only-for-the-unanswered-part-of-a-class-interview',"用追问补足课程采访中还缺的字段","Q","上课教师/上课日","~Miss Lin~.","~On Tuesday~.","Who teaches music?","When is music class?","先看采访表的空栏，再决定补人名还是日期。","teacher+drum @Tue",16);
  interview('english.jieli5a-subject-match-a-when-or-what-question-to-the-answer-field',"反查课程信息时区分问时段和问课程名","Q","所在时段/该时段的课","~In the morning~.","We have ~maths~.","When do you have maths?","What do you have in the morning?","同一张课表可以从课程名或时段反查。","day:school room:@4×3",17);
  interview('english.jieli5a-subject-tell-today-apart-from-a-recurring-weekday',"区分问今天星期几和问每周哪天有课","Q","今天星期几/每周哪天上课","It's ~Monday~.","~On Fridays~.","What day is it today?","When do you have art each week?","today 指今天，每周安排可用星期复数。","@Mon @Fri+art",18);
  interview('english.jieli5b-facility-choose-one-missing-facility-question-after-reading-an-interview-card',"在已有校访记录中选一条能补齐缺项的问句","Q","访问日期/访问对象","~Last Friday~.","~The school team~.","When did you visit?","Who did you visit?","校访记录缺日期时不必再问已知的访问对象。","@Fri+left day:family",19);
  interview('english.jieli5b-holiday-answer-where-with-a-destination-and-did-with-a-confirmed-activity',"分别为 Where 与 Did 问句找相应证据","Q","游览地点/是否参观","~To the zoo~.","~Yes~, we did.","Where did you go?","Did you visit the zoo?","Where 要地点，Did 提出的是非问题。","park:bear bear+ok",20);
  interview('english.jieli5b-review-follow-a-where-question-up-with-an-action-question-when-the-place-is-known',"地点已有答案后用行动问句补齐旅行卡","Q","行程地点/当地活动","~At the lake~.","We ~took photos~.","Where did you stop?","What did you do there?","地点已知时用 there 回指，追问做了什么。","lake: lake:camera",21);
  interview('english.pep-five-upper-original-guide-which-place',"按导览问题分清问景物还是问地点","Q","能看见什么/在哪里","~An old bridge~.","~By the tower~.","What can we see here?","Where is the bridge?","景物名称与位置说明可以互相补充。","sea:bridge bridge+tower",22);
  interview('english.pep5b11-season-p12',"从最喜欢的季节追问个人理由","Q","最喜欢的季节/喜欢的理由","~Spring~.","~Because~ I can fly kites.","Which season do you like best?","Why do you like spring?","确认偏好后，用 why 接着问原因。","park:flower park:kite",23);
  interview('english.pep5b11-whose-p47',"分清询问物品主人和询问动物动作","Q","球的主人/小狗动作","It's ~Kim's~.","It is ~chasing a ball~.","Whose ball is it?","What is the dog doing?","Whose 问归属，动作答句含现在分词。","ball+@Kim dog+ball",24);
  interview('english.pep5b11-why-p20',"看答句的信息类型反推季节问句","Q","季节名称/季节天气","It's ~summer~.","It's ~hot and wet~.","Which season is it?","What's summer like here?","季节名和描述季节的形容词性质不同。","beach: day:sun+water",25);
  interview('english.pep5b11-why-p79',"按想获得的信息选常用问句","Q","姓名/年龄","I'm ~Max~.","I'm ~eleven~.","What's your name?","How old are you?","同为 I'm 开头，姓名和年龄分别对应不同问法。","boy+@Max cake+@11",26);
  interview('english.separate-owner-and-location-questions',"区分物品归谁和物品在哪里","Q","物品归谁/物品在哪","It's ~mine~.","~In the front pocket~.","Whose key is this?","Where is the key?","mine 表示归属，介词短语定位钥匙。","key+child ~withKey",27);
  interview('english.energy-project-question-match-source-or-process-answer',"为能源调查区分问来源和问发电过程的英语句子","Q","能源来源/发电过程","~From the wind~.","Wind ~turns a turbine~.","Where does the energy come from?","How does wind help make power?","来源指向风，过程要说出风带来的动作。","sky:wind ~windmill",28);
  interview('english.fj6b-visit-p65',"分开回答校园地点和参观回忆","Q","校园地点/参观回忆","~Behind the gym~.","We ~met the art teacher~.","Where is the studio?","What happened on your visit?","学校位置和参观经历有不同的时间背景。","school+ball room:teacher+art",29);
  interview('english.fltrp-wusi-six-lower-distinct-missing-detail',"给英文过去经历的答语补上相符的疑问词","Q","过去做什么/和谁一起","I ~painted a boat~.","~With my aunt~.","What did you do?","Who did you paint with?","同一次活动可以追问动作或同伴。","art+boat room:girl+elder",30);
  interview('english.fltrp-wusi-six-upper-distinct-followups',"根据日常英语采访的回答反推所问的频率和地点","Q","锻炼频率/锻炼地点","~Twice a week~.","~At the pool~.","How often do you swim?","Where do you swim?","频率用次数和周期共同说明。","pool+@2 sea:pool",31);
  interview('english.jieli6a-use-when-and-what-to-rebuild-a-past-trip',"围绕同一次旅行依次回答 When 和 What 问句","Q","旅行时间/旅行活动","~Last June~.","We ~rode horses~.","When did you go?","What did you do there?","when 找时间，what 配合 do 找活动。","@Jun+left ~horse",32);
  interview('english.jieli6b-plan-p26',"按目的地追问旅行项目","Q","目的地/游览项目","~To Hill Farm~.","I ~picked apples~.","Where did you go?","What did you do on the farm?","第二问沿用目的地，继续补项目。","day:barn day:ripe+basket",33);
  interview('english.jieli6b-role-p24',"从答句反推旅行对话的缺失问词","Q","出行方式/行程时长","~By train~.","~Two hours~.","How did you travel?","How long was the ride?","交通方式看 by，时长看时间单位。","road:train train+@2_h",34);
  interview('english.pair-weekend-destination-and-transport',"分别回答周末去了哪里和怎样到达","Q","周末去处/如何到达","~To the beach~.","~By bus~.","Where did you go on Sunday?","How did you get there?","去处和交通方式可以连续追问。","beach: road:bus",35);
  interview('english.sflep-seven-lower-turn-paired-survey-options-into-an-or-question',"把英语问卷的两个平行选项写进同一个选择问句","Q","两项选择/是否喝茶","~Milk~, please.","~No~, thanks.","Tea or milk?","Would you like tea?","用 or 并列两个选项，让被问者说出选择。","milk tea+cross",36);
  interview('english.yilin-seven-upper-distinct-hobby-frequency',"分辨英语爱好问答中问内容和问频率的句子","Q","爱好内容/练习频率","I ~draw cartoons~.","~Every evening~.","What do you do for fun?","How often do you draw?","前者要活动，后者要频率。","desk:art dusk:pencil",37);
  interview('english.yilin-seven-upper-distinct-how-measure',"从英语答句辨认 how far、how long 和 how often 的区别","Q","路程/所用时长","~Three kilometres~.","~Twenty minutes~.","How far is the walk?","How long does it take?","how far 看距离，how long 看时长。如果回答每周几次，就要用 how often。","road:child+@3km time20",38);
  interview('english.yilin-seven-upper-distinct-question-gap',"根据英语服饰对话的答句还原特殊疑问词","Q","衣服颜色/衣服尺码","~Dark blue~.","~Size M~.","What colour is the coat?","What size is the coat?","在 what 后换名词，让答句对准颜色或尺码。","shirt medium",39);
  interview('english.fltrp-wusi-eight-upper-distinct-answer-choice',"依据英文答语里的排除项反推原选择问句","Q","排除一个选项/询问是否乘火车","~Bus~, not rail.","~No~, I didn't.","Bus or rail?","Did you take the train?","否定一个选项又说出另一个，通常是在回答选择问句。","road:bus train+cross",40);
  interview('english.reference-content-versus-method',"区分英文检索提问中的信息与方法","Q","要检索的内容/检索方法","~Books on clouds~.","~By title~.","What are you looking for?","How are you searching?","用主题回答 what，用检索方式回答 how。","books:cloud book+glass",41);
  interview('english.english-wh-questions-distinguish-subject-from-object',"用英语问清动作执行者或对象","Q","动作执行者/动作对象","~Jin~ did.","He helped ~Mei~.","Who helped Mei?","Who did Jin help?","who 作主语直接接过去式，作宾语时用 did 加动词原形。","~jin ~mei",42);
  const ant=r(3,j=>d(j*6-6,0,3+j%2,ink))+r(3,j=>draw('M'+(j*6-7)+'-5l2 5-2 5',ink,1.2));
  const cupLevel=(depth)=>shape('M-19-20H19L16 22H-16Z',paper)+b(-14,20-depth,28,depth,'#6abfd9',2);
  const fence=r(5,j=>box(-36+16*j,-17,9,35,'#d29a64',1))+r(2,j=>box(-42,-11+j*15,84,6,pale,1));
  const traces=n=>r(n,j=>at(12*j-6*(n-1),j%2?6:-6,d(0,-2,5,ink)+d(0,5,3,ink),1,25));
  const skirt=h=>shape('M-10-20H10L20 '+h+'H-20Z',violet)+l(-10,-15,10,-15,paper,2);
  const vase=shape('M-11-19H11Q6-8 13 2T8 20H-8Q-19 9-13 2T-11-19Z',sky);
  Object.assign(custom,{
    river:draw('M-42-18C0-30-10 32 42 16',teal,5),scan:draw('M-42-18C0-30-10 32 42 16',ink,3)+r(3,j=>l(-44,-20+20*j,44,-20+20*j,grey,1,'3 3')),
    pockets:prop.coat+draw('M-11 4V11H-4V4M4 4V11H11V4',paper,2),
    ant:at(0,4,prop.leaf,1.25,30)+at(2,0,ant),shore:at(-20,0,prop.water,.65)+at(18,2,ant,1.3),
    empty:cupLevel(0)+at(30,-12,prop.ask,.51),trace:cupLevel(5),cup:cupLevel(5)+at(28,-6,prop.ok,.68),
    stone:shape('M-24 12L-10-12 12-18 24 12Z',gold),fence,
    catUp:at(-14,-5,prop.cat,.86)+at(18,0,prop.up,.86),
    tracks:traces(6),mud:traces(4)+at(28,-6,prop.ask,.52),
    vase:vase+draw('M-2-18L4-3-4 8 2 20',coral,3),signal:at(-19,0,prop.radio,.9)+at(21,-4,prop.sound,.79),
    lines:r(4,i=>draw('M-38 '+(-17+i*10)+'q22 13 39 0t35 0',ink,3)),
    watch40:dial(40),cell:box(-18,-12,36,24,teal)+box(18,-6,6,12,ink)+t(-9,5,'−',paper,16)+t(8,5,'+',paper,16),
    longSkirt:skirt(22),shortSkirt:skirt(3),
    pauses10:strip(10),chunk:strip(3),pauses2:strip(2),
    redEyes:round(-17,0,12,orange)+round(17,0,12,orange)+d(-17,0,5,ink)+d(17,0,5,ink),
    thick:l(-33,1,33,1,ink,12),sit:at(-12,0,prop.chair,.9)+at(12,-5,prop.elder,.82)
  });
  const record=(id,title,type,tag,a,z,c,name,why,layout,k)=>{
    const labels=tag.split('/'),phrases=[a,z,c],choices=['待分',...labels];
    const seq=seqs[[0,2,3,5,4,1][(a.length+k)%6]],inkBy=[navy,jade,violet,rust];
    const controls=seq.map((_,i)=>C('图 '+(i+1)+' 归到',choices));
    controls.push(C('听读',['读全文','标出线索','只读图 1','只读图 2','只读图 3']));
    add(id,title,'点右侧标签，逐条把材料归到合适的栏目。点图可以单独听这一句。再点一次回到全文。',controls,
      (m,n,o,h,show)=>{
        const assignments=[m,n,o],pics=images(layout),spot=h-2;
        const done=assignments.filter(Boolean).length,miss=seq.findIndex((num,j)=>assignments[j]!==num+1);
        let out=titleBar(name);
        out+=r(3,j=>{
          const y=60+j*54,k=seq[j],chosen=assignments[j],hit=chosen===k+1,selected=spot===j;
          const color=show?hit?jade:rust:inkBy[chosen];
          return tap(3,selected?0:j+2,page(6,y-25,348,50,selected?ivory:paper)+
            picture(42,y,pics[k],selected,.59)+
            caption(lines(164,y,noMark(phrases[k],h===1||show),172,ink,13.6)))+
            link(253,261,y,y,color)+tap(j,(chosen+1)%4,b(261,y-20,90,40,color,7)+
              txt(306,y+5,choices[chosen],84,paper,14));
        });
        const voice=spot>=0?phrases[seq[spot]]:seq.map(i=>phrases[i]).join(' ');
        const summary='已归入栏目 '+done+' / 3。'+(spot>=0?'当前听图 '+(spot+1)+'。':'按图从上到下读。');
        const proof=(miss<0?'三条都找到对应栏目。':'先查图 '+(miss+1)+' 的 '+cue(phrases[seq[miss]])+'，它对应“'+labels[seq[miss]]+'”。')+
          ' '+why+' 依次为 '+seq.map(j=>labels[j]).join('、')+'。';
        return [out,voice,summary,proof];
      },'核对材料来源');
  };
  record('english.separate-a-space-observation-from-an-unsupported-inference',"读英语太空资料时区分观察事实和仍待证实的推测","S","观察/推测/待查","The camera ~shows a line~.","It ~may~ be a river.","~Is there~ water?","Looking from space","相机拍到一道线，形成原因仍是推测，是否有水有待核查。","~scan ~river water+ask",0);
  record('english.yilin-nine-upper-distinct-composer-blog-attribution',"区分英语音乐博客中的作品事实和听者评价","S","作品资料/听感/推荐","The piece ~lasts two minutes~.","It ~sounds gentle to me~.","~Try~ it after class.","Music blog","时长可以核对，柔和是听感，最后一句是建议。","sound+@2_min calm+sound school+sound",1);
  record('english.renai8l-answer-a-knowledge-question-before-giving-a-cultural-opinion',"分别回答英语文化问答中的已知事实和评价","S","已知/评价/提问","The fair ~opens in May~.","It's the ~best~ event here.","~Who~ started it?","Culture quiz","月份可以查证，“最好”需要评价标准，创办人尚待回答。","day:store+@May star+heart child+ask",2);
  record('english.yilin-seven-upper-distinct-outfit-comment',"区分英文时装说明中的服饰事实和观众评价","S","款式/观众评价/猜测","The coat ~has two pockets~.","It ~looks great~ on Kim.","It ~might~ be expensive.","Fashion show","口袋可数，好看是评价，价格没有标出。","~pockets coat+heart coat+money",3);
  record('english.jieli5a-time-link-an-observation-to-a-story-characters-new-idea',"用所见证据解释图画故事里的办法从哪来","S","所见/办法/效果","Jo ~saw a floating leaf~.","Jo ~used a leaf as a boat~.","The ant ~reached the bank~.","An ant in the pond","漂浮的叶子启发了办法，蚂蚁上岸是结果。","sea:leaf ~ant ~shore",4);
  record('english.fj6b-letter-p60',"从离别短文区分事实和感受","S","离别事件/感受/愿望","Our ~train left~ at six.","I ~felt sad~.","I ~hope~ we meet again.","At the station","已发生的事件、个人感受和未来愿望要分开。","road:train+#6 sad friends+heart",5);
  record('english.fltrp-wusi-six-lower-distinct-town-clue',"从英文外出记录中的活动线索推断访问地点","S","活动记录/地点推断/待查","We ~borrowed three books~.","We were ~probably~ in a library.","~Which town~ was it in?","A day out","借书可以提示地点，无法只靠借书记录确定城镇。","book*3 books:ask town+ask",6);
  record('english.pep-six-lower-reading-shadow-reply',"在英文故事讨论中用观测记录检验角色的解释","S","人物解释/观察/修正","Ben ~thought~ the cup was empty.","I ~saw water~ at the bottom.","It ~wasn't empty~ after all.","The blue cup","底部有水的观察能直接反驳杯子空了的说法。","~empty ~trace ~cup",7);
  record('english.separate-event-facts-from-a-speakers-reaction',"从英语活动通知与日记区分事实和个人感受","S","通知/实际参加/日记感受","~Please meet~ at nine.","I ~arrived~ at nine.","I ~loved~ the trip.","A club trip","通知告诉我们约定，日记记下实际到场情况和感受。","room:note+#9 road:child+#9 heart+bus",8);
  record('english.compare-a-story-characters-public-claim-with-what-the-narration-shows',"从英文叙述区分人物的公开说法和亲眼所见","S","公开说法/亲见/追问","The guide ~said~ it was gold.","I ~saw~ a yellow stone.","~Was~ it really gold?","A yellow stone","颜色可见，成分仍须核实，保留导游说法的出处。","talk+coin ~stone coin+ask",9);
  record('english.first-person-witness-separate-observed-and-reported-events',"在第一人称英语经历中区分亲见事件与转述信息","S","我见到/他人转述/我推断","I ~saw~ a new fence.","Dad ~said~ Jo built it.","I ~guess~ it took days.","Our garden","看到围栏不等于亲眼看到建造过程。","~fence elder+talk tool+clock",10);
  record('english.fltrp-seven-upper-distinct-pigeon-start',"辨别英文动物日志中的观察动作和主观评语","S","观察动作/评语/计数","The cat ~jumped~.","It was ~brilliant~!","I counted ~three jumps~.","Animal log","动作和次数能回看检验，“精彩”取决于观察者。","~catUp star cat*3",11);
  record('english.fltrp-wusi-seven-upper-distinct-review-paragraph',"为英文书评写出有情节证据的评价","S","情节/评价/推荐","Sam ~shared his last apple~.","That was ~generous~.","~Read~ it with a friend.","Book review","把慷慨落到分出最后一个苹果这件事上。","friends+apple heart books:friends",12);
  record('english.pep-seven-lower-distinct-public-secret',"对照英语故事文字稿中的亲眼所见与公开说法","S","亲见/广播说法/疑问","I ~watched~ one boat land.","The radio ~reported~ two.","~Where~ was the other one?","Harbour story","看到一艘和听说两艘可以并存，还需要核对时间地点。","sea:boat radio+boat*2 boat+ask",13);
  record('english.yilin-seven-lower-distinct-community-research',"在英文社区文化调查中区分实地记录和总体推断","S","样本/总体推断/复核","~Four neighbours~ dance.","~Everyone~ here must dance.","Let's ~ask more people~.","Community traditions","四人的记录无法支撑全社区都会跳舞的结论。","day:crowd day:class talk+ask",14);
  record('english.explain-a-nature-discovery-with-observation-and-inference',"用英语区分自然发现中的直接观察与待证实解释","S","直接观察/解释/追查","There are ~tracks~ in the mud.","A fox ~may have~ passed.","Can we ~find a photo~?","Tracks near a pond","脚印提供线索，具体动物仍需其他证据。","~mud forest:fox+ask desk:photo",15);
  record('english.fltrp-eight-upper-distinct-carriage-view',"在英语第一人称抱怨中区分旁人举动和叙述者联想","S","旁人举动/我的联想/我的感受","Two boys ~laughed~.","I ~thought~ it was about me.","I ~felt hurt~.","On the bus","听到笑声无法确定针对谁，感受可以如实表达。","happy*2 idea+ask sad",16);
  record('english.fltrp-eight-upper-distinct-witness-shift',"在英文亲历叙事中找出叙述者由睡梦转向亲见的界线","S","梦中所见/醒来/醒后观察","I ~dreamed~ I could fly.","Then I ~woke up~.","I ~saw rain~ outside.","Morning story","woke up 是叙述由梦境转向醒后观察的界线。","sky:child room:bed rain:window",17);
  record('english.kepu8-learner-distinguish-a-narrators-lesson-from-documented-life-events',"区分英文故事里有叙述证据的事件和作者得出的个人启示","S","事件/后果/启示","I ~missed the train~.","I ~got home late~.","I ~learned~ to plan ahead.","A late train home","晚归属于事件后果，提前计划是本人学到的道理。","train+sad dusk:home note+clock",18);
  record('english.kepu8-lower-read-a-weather-story-from-the-narrators-position',"在英语亲历故事中区分亲眼见到的结果和推断的经过","S","看到的结果/推测经过/求证","The vase ~was broken~.","The ball ~might have~ hit it.","~Did anyone see~ it fall?","The broken vase","看到碎花瓶无法还原碰撞过程，需要询问当时在场的人。","~vase ball+ask friends+ask",19);
  record('english.kepu8-lower-reading-week-lessons',"在读书周报告中区分情节与启示","S","剧情/人物行动/我的启示","A boat ~gets lost~.","Pat ~sends a signal~.","I ~learned~ to ask for help.","Reading week","情节和行动属于书中内容，最后一句是读者自己的收获。","sea:boat+ask ~signal talk+ask",20);
  record('english.pep-eight-lower-distinct-interview-reaction',"在英文深海访谈里区分亲眼观察和听众反应","S","潜水员亲见/听众反应/听众提问","I ~saw a light~ below.","The class ~gasped~.","~What made~ the light?","Under the sea","把潜水员的亲见和现场听众的反应分开。","sea:shine room:shout lamp+ask",21);
  record('english.separate-observed-body-language-from-inferred-intent',"用英语区分观察到的身体语言和推断出的意图","S","动作/意图推断/向本人确认","Lee ~raised a hand~.","Lee ~may want~ to speak.","~Would you like~ a turn?","Classroom gestures","同一个手势可能有不同含义，向当事人确认。","room:wave room:talk mic+ask",22);
  record('english.sh8-heritage-attribute-look-feel-think-and-discover-to-distinct-evidence',"在英文赏画卡里给观察、感受、解释和资料发现各标依据","S","观察/感受与解读/资料","I ~see dark lines~.","I ~feel~ they suggest a storm.","The ~label~ says 1902.","Gallery card","线条能看见，风暴是个人感受引出的解释，年代出自展签。","~lines rain:cloud desk:@1902",23);
  record('english.sh8-imagine-match-an-opening-objective-to-either-a-fictional-future-or-an-english-opinion',"按科幻开篇目标区别作者构想与读者的英语观点","S","作者构想/读者意见/读者疑问","~Imagine~ a city in the sky.","~I love~ this opening.","~How~ does it stay up?","A new world","虚构设定属于故事，读者的意见和疑问属于反馈。","sky:town heart+book town+up+ask",24);
  record('english.sh8-imagine-rebuild-a-fictional-interview-by-keeping-each-witnesss-observation-and-inference-in-its-own-turn',"按英语访谈轮次还原角色亲见、转述和推测","S","亲见/转述/推测","I ~watched~ the show.","My friend ~said~ it sold out.","It ~may~ return next year.","After the show","看过演出不能直接证明售罄或下次的安排。","stage:mic talk+ticket note+ask",25);
  record('english.sh8-learn-by-doing-file-technical-facts-separately-from-the-goal-of-a-short-speech',"把英语演讲里的可核技术资料和讲者愿望分别登记","S","技术记录/讲者愿望/行动倡议","The test ~took 40 seconds~.","I ~hope~ it runs faster.","~Join~ our next trial.","School technology talk","只有实测时长可直接登记为这次测试的记录。","~watch40 speed+idea family+plus",26);
  record('english.she-eight-lower-distinct-vox-pop-judgement',"从英语街采文字中分开可查信息和个人艺术评价","S","地点资料/个人评价/建议","The wall ~is on King Street~.","It's ~beautiful~.","~Go and see~ it.","Street art interviews","把地址留作可查信息，审美和建议标明说话人。","day:wall day:art+heart day:wave+art",27);
  record('english.she54-eight-upper-distinct-curiosity-question',"从英语图片提出可核实的好奇问题并区分观察与猜想","S","图中物体/猜想/可核问题","I ~see six footprints~.","They ~might be~ new.","~When~ was the photo taken?","A curious picture","从图中数脚印，拍照时间可查记录，脚印新旧还需依据。","~tracks clock+ask photo+clock",28);
  record('english.she54-eight-upper-distinct-tech-opinion',"用可查证的英文记录区分技术报道中的事实和作者评价","S","测试条件/结果/作者评价","We used ~one battery~.","The light ~lasted three hours~.","That's ~impressive~.","A pocket light","条件和时长可复核，是否出色取决于比较对象。","~cell lamp+@3_h happy+star",29);
  record('english.weigh-fashion-explanations-with-evidence-and-setting',"用证据比较英语材料中的服饰变化解释","S","旧照片/新照片/原因假设","In ~1990~ skirts were long here.","~Today~ these skirts are short.","Cost ~may explain~ the change.","Then and now","两张照片支持样式对比，价格解释需要其他资料。","~longSkirt ~shortSkirt money+ask",30);
  record('english.yilin-eight-lower-practice-mountain-reaction',"从英语登山帖分清山景、攀登难度与个人感受","S","山景/难度线索/个人感受","I ~saw a lake~ below.","The trail ~rose 600 metres~.","I ~felt proud~.","Hill walk","景色、爬升记录和个人感受要分栏，爬升不能单独决定难度。","lake: mountain+@600m proud",31);
  record('english.yilin-eight-upper-distinct-ocean-podcast',"给英语海洋科普稿分开标注事实、问题和呼吁","S","调查事实/问题/呼吁","We ~found ten bags~.","~Where~ did they come from?","~Please take~ litter home.","Ocean notes","调查数目能核对，提问寻找来源，祈使句发出呼吁。","cool:bag*10 bag+ask bin+home",32);
  record('english.yilin-eight-upper-distinct-practice-report',"以英语练习前后的证据解释进步来自何种改变","S","练习前/改变的方法/练习后","~At first~ I paused ten times.","I ~practised in short chunks~.","~Later~ I paused only twice.","Speaking practice","前后记录支持停顿变少，尚不能排除其他影响。","~pauses10 ~chunk ~pauses2",33);
  record('english.art-description-separate-visual-feature-interpretation-and-attribution',"分开英语艺术介绍里的可见特征、读法和作者信息","S","可见特征/读者理解/作者信息","There are ~two red circles~.","I ~read them as~ eyes.","The card ~names Lin as artist~.","At the art fair","红圈是看得见的特征，眼睛是读法，作者姓名来自资料卡。","red*2 ~redEyes note+@Lin",34);
  record('english.bnu-nine-upper-separate-live-from-verified',"读英语快讯时分开判断更新速度和事实核查情况","S","速度/核查/待确认","Posted ~within a minute~.","The editor ~checked the date~.","Location ~still unknown~.","Breaking news","更新快和查证充分是两件事，地点仍然未知。","message+clock note+ok map+ask",35);
  record('english.fltrp-nine-upper-distinct-memory-source',"核对英文亲人传记中亲眼所见、照片与转述的来源","S","亲见/照片/转述","I ~saw~ Gran teach.","A ~photo shows~ her first class.","Dad ~says~ it was in June.","Gran's story","照片、亲见和家人口述分别记录，月份来自父亲。","room:elder+class photo+elder elder+@Jun",36);
  record('english.lujiao-pep-wusi-nine-whole-distinct-ride',"从英文乘车见闻中找出支撑乘客评价的细节","S","乘客行动/得到帮助/我的评价","Sam ~gave up his seat~.","An old man ~sat down~.","I ~found Sam kind~.","A bus ride","用让座和受助者坐下的细节支撑友善评价。","chair+boy ~sit heart+talk",37);
  record('english.pep9-revise-a-guess-when-a-label-is-found',"根据英文展签的新证据调整推测强度","S","最初猜测/新证据/调整判断","It ~might be~ clay.","The card ~lists wood~.","~Wood is more likely~ now.","Museum label","展签给出了更明确的材料信息，因此应调整原推断。","stone+ask note+log log+ok",38);
  record('english.read-a-calligraphy-demonstration-with-steps-tools-and-attribution',"从英文书法演示核对工具、动作、观察和审美判断","S","工具和动作/观察结果/审美判断","She ~pressed the brush~.","The line ~became wider~.","It ~looks lovely~.","Brush writing","毛笔的动作和线宽变化可以回看，漂亮是个人评价。","brush+ink ~thick art+heart",39);
  record('english.sflep-nine-lower-follow-up-a-news-retelling-with-marked-comment',"口头播报英语校园新闻后用有事实依据的一句评论表明看法","S","新闻事实/评论/建议","Our club ~lent 60 books~.","That's ~a good start~.","~Let's~ open on Fridays too.","School news","先报借阅记录，再表达观点，最后说出建议。","books:book+@60 ok+star school+@Fri",40);
  record('english.sh9-twain-test-a-character-inference-against-a-detail-from-the-same-scene',"用同一情节的直接证据核英语人物动机推断","S","行动/动机线索/动机推断","Jo ~ran to the gate~.","Jo ~called her dog's name~.","She ~may be looking~ for it.","Why did Jo run?","呼唤狗名比单纯跑步更能支持找狗的推断，仍需保留语气。","day:run+gate talk+dog dog+glass",41);
  record('english.yilin-nine-upper-distinct-plant-lesson',"在英文谈话中分开植物现象和说话人的人生联想","S","植物现象/人生联想/个人计划","The plant ~grew new leaves~.","It ~reminds me~ of fresh starts.","I ~will try~ drawing again.","New leaves","把长出新叶的观察与说话人想到的生活经验分开。","plant+leaf leaf+idea art+loop",42);
  return labs;
})();
