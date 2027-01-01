// Listen for the role of each word, compare scenes and rebuild short texts.
const reading888Labs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,paper,ivory,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,drag,grip}=projectLabKit('english880 reading888');
  const {prop,back,sketch,frame,txt,caption,titleBar,tab,lines,shape,draw,box,round,pill,note,face,cloud,person,kid,group,clock,book,tree,dimension,grid,dial}=readingArt886;
  const grey='#a8c7c5',pink='#ffe0cc',rust='#a54a39',violet='#65498c',navy='#243d59';
  const clean=s=>s.replaceAll('~','');
  const focus=s=>s.split('~').filter((_,i)=>i%2).join(' … ')||clean(s);
  const add=(id,title,task,controls,view,button='核对英文用法',play=0)=>{
    if(labs[id])throw Error('Duplicate English example '+id);
    lab(id,title,'reading-888-'+id.slice(8),task,controls,button,(v,show)=>{
      const [svg,voice,summary,proof]=view(...v,show);
      return [svg,clean(voice)+'\n'+summary,proof];
    });
    if(!labs[id])return;
    // Playback follows the highlighted step, even where previous editions
    // put the shuffle slider first. Keep that keyboard and test order.
    const entry=labs[id];
    if(!play){englishPlayback880(entry,controls[0]);return;}
    const run=entry.run;
    entry.run=(root,result)=>{
      run(root,result);
      const controls=root.querySelector('.reading888 .project-tools');
      controls.prepend(controls.children[play]);
    };
    englishPlayback880(entry,controls[play]);
    const bind=entry.run;
    entry.run=(root,result)=>{
      bind(root,result);
      const controls=root.querySelector('.reading888 .project-tools');
      controls.children[play].after(controls.firstElementChild);
    };
  };
  const card=(x,y,w,h,col=paper,stroke=grey)=>b(x,y,w,h,col,8,stroke,1.4);
  const action=(i,v,x,y,w,name,on,c=jade)=>tap(i,v,card(x-w/2,y-15,w,30,on?c:paper,on?c:grey)+txt(x,y+5,name,w-6,on?paper:ink,14));
  const photos={};
  const scene=key=>key.startsWith('~')?back.cool+photos[key.slice(1)]:sketch(key);
  const pictures=layout=>layout.split(' ').map(scene);
  const lever=(i,v,y)=>l(91,y,269,y,grey,4)+d(91,y,8,paper,jade,2)+d(269,y,8,paper,jade,2)+grip(91+178*v,y,i,178);

  const two=(n,v,w)=>n?[w,v]:[v,w];
  const page=(n,label)=>at(-22,0,note(n),.79)+at(20,0,label,.78);
  const figure=(left,right)=>at(-22,0,left,.79)+at(22,0,right,.79);
  const queue=r(4,j=>person(-33+22*j,19,[blue,orange,teal,jade][j],.94));
  const brush=at(0,0,box(-22,-3,44,7,teal,2)+r(5,j=>l(-20+j*3,-4,-20+j*3,-10,blue,2)),1,23);
  const swing=draw('M-20 24V-22H20V24M-12-22V6M12-22V6',ink,3)+box(-15,6,30,8,'#db5445');
  const curtains=draw('M-30 12L-15-5 2 2 14-18 30-12',blue,3)+at(30,-11,prop.up,.45,108);
  const fog=r(4,j=>l(-33+j*3,-13+j*9,36-j*5,-13+j*9,'#6e99a5',4));
  const roomBox=box(-18,-15,36,30,'#d9a673')+l(0,-14,0,14,paper,4);
  const arrow=(x,y)=>at(x,y,prop.right,.59);
  Object.assign(photos,{
    seats:at(-19,-6,prop.chair,.72,-24)+at(16,10,prop.chair,.72,12),arranged:r(3,j=>at(30*j-30,0,prop.chair,.68)),
    voice:r(9,j=>l(-32+8*j,-2-j%3*2,-32+8*j,2+j%3*2,jade,4)),
    queue,line:l(-37,6,30,6,blue,3)+at(32,-9,prop.pencil,.65),
    small:at(-8,7,prop.cat,.61)+dimension(-22,7,24),swift:at(-24,0,prop.fast,.67)+at(15,0,prop.cat,.87),
    stop:at(-21,0,prop.bus,.8)+at(21,0,prop.sign,.8),stopped:at(0,0,prop.bus,1.08)+l(35,-24,35,22,coral,4),
    scale:at(0,-9,prop.bag,.65)+at(0,11,prop.scale,.8),
    grown:at(-22,2,prop.seed,.8)+at(21,2,prop.sprout,.8),
    daily:r(4,j=>at(j*23-34,0,note(j+1),.46)),
    look:at(-12,0,prop.map)+at(18,-2,prop.glass,.88),
    noise:r(12,j=>l(-39+7*j,-7-j%4*6,-39+7*j,7+j%4*6,coral,3)),
    change:curtains,swing,arm:at(-10,0,prop.wave)+draw('M-36-12Q-42 0-32 16M13 13Q27 1 14-13',jade,3),
    metres:at(0,-6,prop.bridge,1.3)+dimension(-34,34,21),tenBridge:at(-12,0,prop.bridge,1.08)+at(25,0,note('10 m'),.72),
    fog,road:back.road+fog,toothbrush:brush,
    cave:shape('M-36 17L-19-20 7-21 32 17Z','#82a3a0')+shape('M-20 16Q0-22 17 16Z',navy),
    minutes:figure(dial(10),prop.ok),steps:r(3,j=>at(-30+j*30,0,note(j+1),.58)),lift:at(-12,8,roomBox,.93)+at(25,0,prop.up,.84),
    heavy:at(-13,5,roomBox)+at(25,0,prop.cross,.7),
    chairs:figure(prop.chair,prop.right),
    time:figure(clock(8),clock(9)),
    deliver:at(-31,0,note('Jo'),.63)+arrow(0,0)+at(31,0,roomBox,.62),
    get:at(-31,0,note('Mo'),.63)+at(0,0,prop.left,.59)+at(31,0,roomBox,.62)
  });
  // Two readings of the same word, or two related forms.
  // The audio always models the verified sentence. A trial can be changed
  // freely before opening the explanation, including while captions are hidden.
  const context=(id,title,mode,tag,a,z,g,m,why,layout,k)=>{
    const nouns=mode==='L',situations=tag.split('/'),source=[a,z],terms=[g,m],origin=(k+z.length)%2,options=two(origin,g,m);
    const read=j=>clean(source[j].replace('_',terms[j]));
    const controls=[C('语境',situations,k%2),R(nouns?'释义卡':'词语卡',1,2,1+Math.floor(k/2)%2),C('版面',['逐句','对读']),C('听读',['当前词句','示范句'])];
    const prompt=nouns?'点两幅场景，比较同一个词在句子里做什么。左右拖黄点配释义，点“对读”查另一处。':
      '点图选句，拖黄点试放一个词。打开“对读”，另一个词会填到另一句。切换“示范句”再听标准搭配。';
    add(id,title,prompt,controls,(i,n,both,audio,show)=>{
      const pics=pictures(layout),position=n-1,match=options[position]===terms[i];
      const atSlot=j=>options[j===i?position:1-position],on=j=>show||both||j===i;
      let svg=r(2,j=>{
        const x=91+j*178,hot=j===i,label=atSlot(j),col=hot?jade:blue;
        const raw=source[j].replace('_',on(j)?label:'___');
        const fragment=nouns?focus(source[j]):audio?terms[j]:label;
        return tap(0,j,card(x-85,4,170,130,hot?ivory:paper,hot?ochre:grey)+
          frame(x-40,37,pics[j],hot,.72)+txt(x+41,25,situations[j],76,col,14)+
          (audio&&hot?b(x+4,33,74,25,mint,5):'')+caption(txt(x+41,50,nouns?fragment:on(j)?fragment:'…',76,ink,14))+
          caption(lines(x,87,clean(raw),158,ink,13.4))+
          b(x-78,107,156,22,on(j)?(show?(match?mint:pink):hot?sky:'#eaf2ec'):'#e6ecec',6)+
          caption(txt(x,123,on(j)?(show?(match?'相符':'再试'):nouns?'试选':'试填')+' · '+label:'…',149,col,13)));
      });
      svg+=lever(1,position,149)+r(2,j=>tap(1,j+1,card(7+178*j,167,168,30,j===position?navy:paper,navy)+
        caption(txt(91+j*178,187,options[j],159,j===position?paper:ink,14))));
      const voice=audio||show?(both?read(0)+' '+read(1):read(i)):nouns?(focus(source[i]).toLowerCase()==='presents'?read(i):focus(source[i])):atSlot(i);
      const hint='图 '+(i+1)+' 的试选项为 '+atSlot(i)+'。'+(nouns?'比较它和周围词的搭配。':audio?'上面是示范句。对照图里的试填结果。':'切到“示范句”可以听完整的正确搭配。');
      return [svg,voice,hint,(match?'搭配正确。':'两张卡换个位置再看。')+why+' '+situations.map((s,j)=>s+' · '+terms[j]).join(' / ')];
    },'核对两处');
  };
  context('english.sh9-leisure-distinguish-a-phrasal-verb-from-its-compound-noun',"根据句中位置区分英语短语动词与复合名词","F","动作/名称","Please _ the chairs.","I like this new _.","set up","setup","动词短语接动作对象，this new 后面需要名词。","~seats ~arranged",0);
  context('english.kepu8-lower-poem-reading-word-form',"按诗歌阅读建议的句法位置选择词形","F","怎样读/声音特点","Read the poem _.","Use a _ voice.","softly","soft","一个词说明读的方式，另一个词描述声音。","room:book+talk ~voice",1);
  context('english.fltrp-seven-lower-reading-wave-in-context',"根据英语词条的词性给同一个词选义","L","词条一/词条二","~Watch~ the water.","My ~watch~ is new.","观察","手表","句首指令需要动词，my 后面对应物品。","lake:glass watch",2);
  context('english.match-a-familiar-english-word-to-its-role-in-a-short-turn',"从熟悉场景判断英语词语在短句中的作用","L","排队/线条","~Line~ up here.","Draw a straight ~line~.","排成队","线","up 和 line 搭成动作，straight 可以描述一条线。","~queue ~line",3);
  context('english.pep-three-lower-distinct-pet-description',"给英文宠物展示卡分别写外形和动作快慢","F","外形/动作","My cat is _.","It runs _.","small","quickly","is 后描述样子，runs 后说明跑的方式。","~small ~swift",4);
  context('english.beijing-five-lower-distinguish-plant-as-an-action-or-a-living-thing',"从菜园对话认出 plant 表示种植还是植物","L","菜园甲/菜园乙","We ~plant~ peas.","Water this ~plant~.","种植","植物","第一句的 plant 带种植对象，第二句由 this 限定。","day:pea+hole day:water+plant",5);
  context('english.jieli5b-combined-favourite-game-gift-and-a-merry-group',"分开写最爱、活动名称、礼物及节庆的欢快气氛","F","最爱项目/节庆气氛","My favourite activity is _.","What a _ festival!","dancing","joyful","喜爱的活动要用活动名，节庆气氛用形容词。礼物可用名词 gift。","stage:move day:lantern+happy",6);
  context('english.jieli5b-combined-idea-need-and-new-in-a-design-proposal',"用 idea 记提议，need 记所需，用 new 标新材料","F","提议/新材料","I have an _.","We need _ paper.","idea","new","idea 记录提议，need 表达需要，new 用在材料名前面。","idea paper+star",7);
  context('english.jieli5b-direct-busy-and-homework-in-a-routine-note',"用 busy 描写状态，用 homework 指老师布置的课业","F","我的状态/我的课业","I'm _ today.","I have some _.","busy","homework","busy 描述人的状态，homework 是所做的课业。","note+clock desk:write",8);
  context('english.jieli5b-lex-check-whether-farm-names-a-place-or-far-describes-its-distance',"用 far 描述距离，用 farm 命名地点","F","距离/地点","How _ is it?","It's a _.","far","farm","how far 询问距离，farm 是地点名称。","map+ask day:barn",9);
  context('english.jieli5b-route-read-a-compound-place-label-as-the-turn-landmark-not-as-an-action',"识别 bus stop 这类地点词和句中的动作词","L","地点栏/动作栏","Meet at the ~bus stop~.","The buses ~stop~ here.","公交车站","停靠","第一句是地点名，第二句说车在这里做什么。","~stop ~stopped",10);
  context('english.beijing-six-lower-choose-worry-or-worried-from-its-frame',"把英语词表中的 worry 与 worried 放回不同句式","F","动作/感受","Don't _ about it.","I'm _ about Kim.","worry","worried","助动词后用原形，be 后表达担心的状态。","sad+cross sad",11);
  context('english.place-names-and-demonyms-by-role',"在英文资料的地名栏和人物栏选用不同词形","F","地点/人物","She lives in _.","She is _.","Canada","Canadian","地点填国家名，介绍人的国籍用相应形式。","map+@Canada girl+@CA",12);
  context('english.fltrp-seven-lower-distinct-sense-link',"在英语感官系动词后选择表示性质的形容词","F","感官/动作","The soup smells _.","Pour it _.","sweet","slowly","smell 在此连接汤的性质，pour 是可由副词修饰的动作。","soup+sweet cup,0,0,1,-22+water,30,14,.47",13);
  context('english.fltrp-seven-lower-distinct-verb-index',"在英语词表末段根据词性标签识别动作词","F","动作词/名词","Can you _ this bag?","Check its _.","weigh","weight","词表 v. 对应称重动作，n. 对应重量。","~scale scale",14);
  context('english.fltrp-seven-upper-distinct-growth-pair',"用英语词表区分植物生长的过程名称与动作","F","动作/过程名称","The beans _ fast.","We record their _.","grow","growth","grow 说植物生长，growth 给过程命名。","~grown desk:note+leaf",15);
  context('english.pep-seven-lower-distinct-order-sense',"从英语词条的词性和位置辨认 order 的含义","L","点餐/查看","We ~order~ tea.","Check your ~order~.","点单","订单","第一处是具体动作，第二处有 your 修饰。","tea+talk note+tea",16);
  context('english.pep-seven-upper-distinct-everyday-spacing',"从英语例句判断 everyday 和 every day 的写法","F","日常物品/频率","It's an _ tool.","I use it _.","everyday","every day","合写时修饰名词，分写时表示每天。","tool ~daily",17);
  context('english.sflep-seven-upper-recognise-caring-as-a-trait-in-a-friend-profile',"在英语朋友介绍中辨认表示性格的 caring 和表示行动的 caring for","L","人物性格/人物行动","She is a ~caring~ friend.","She is ~caring for~ a bird.","体贴的","照顾","名词前描述性格，for 引出照顾的对象。","friends+heart bird+palm",18);
  context('english.fltrp-eight-lower-distinct-heading-back',"根据英语 head 的位置辨认方向动作与身体部位","L","路线/身体","We ~head~ north.","Cover your ~head~.","前往","头部","north 提示方向，your 后的 head 是身体部位。","map+up boy+cap",19);
  context('english.fltrp-eight-upper-distinct-doubt-roles',"在英语双义词条中按词性解释 doubt","L","第一处/第二处","I ~doubt~ his story.","I have a ~doubt~.","怀疑这个动作","一个疑问","第一句直接带宾语，第二句有冠词。","book+ask room:ask",20);
  context('english.fltrp-eight-upper-distinct-quick-forms',"按英语词表中 quick 和 quickly 的词性修饰不同对象","F","修饰名词/修饰动词","Take a _ look.","Look _ at the map.","quick","quickly","第一处的 look 是名词，第二处为动词。","glass+clock ~look",21);
  context('english.fltrp-wusi-eight-upper-distinct-art-noun-verb',"根据句中动作和搭配区分英语艺术活动与从业者","F","艺术活动/从业者","I like _.","I am a _.","painting","painter","一个给活动命名，一个表示从事这项工作的人。","art stage:girl+brush",22);
  context('english.kepu8-learner-read-a-theme-word-through-contrasting-textual-cues',"用句中对照辨别 notice 是注意到还是一份通知","L","看到标牌/提醒文本","Did you ~notice~ the sign?","Read the ~notice~.","注意到","通知","did 后跟动词原形，the 后指一份通知。","sign+glass note+book",23);
  context('english.kepu8-lower-ability-and-able',"按词性选用 ability 和 able","F","名词/形容词","She has the _ to lead.","She is _ to lead.","ability","able","has the 后面找名词，is 后使用 able。","child+star day:child+right",24);
  context('english.kepu8-lower-scare-and-scared',"依据 scare 与 scared 的词性辨明动作和感受","F","引发反应/自身感受","Loud sounds _ me.","I feel _.","scare","scared","动作由声响引发，feel 后面说明自己的感受。","~noise nervous",25);
  context('english.kepu8-lower-sudden-or-suddenly',"从 sudden 的形容词标记推断用法","F","名词前/修饰发生","There was a _ change.","It changed _.","sudden","suddenly","词表中的 adj. 表明 sudden 可以直接修饰名词。","~change shout+clock",26);
  context('english.kepu8-lower-swing-object-or-motion',"用句法线索区分 swing 的物件义和动作义","L","操场物件/动作指令","This ~swing~ is red.","~Swing~ your arms.","秋千","摆动","this 限定一个物件，指令中的 swing 带动作对象。","~swing ~arm",27);
  context('english.renai8l-disambiguate-a-third-person-verb-from-a-plural-noun-after-conversion',"按主语和词位区分 presents 的动词单三与复数名词","L","人物报道/礼物","Mo ~presents~ the news.","I opened two ~presents~.","播报","礼物","同样以 s 结尾，前者与单数主语配合，后者受 two 限定。","desk:mic+note room:wrapped*2",28);
  context('english.sflep-eight-upper-rewrite-a-repair-label-as-a-verb',"把英语社区服务单上的名词改作动词并补清动作对象","L","服务项目/行动安排","Our ~help~ matters.","We ~help~ new pupils.","帮助这件事","帮助某人","改为动作时还要说明帮助的对象。","palm+heart school+friends",29);
  context('english.sh8-appendix-select-direct-or-direction-by-adjective-or-noun-field',"按语境读 direct 和 direction 的词性","F","动词/名词","Please _ the visitors.","Which _ is east?","direct","direction","please 后接动作，which 后用名词说明询问对象。","road:child+sign map+right",30);
  context('english.sh8-body-choose-an-ion-noun-with-the-right-sentence-job-and-related-verb',"用句中功能核对英语动词和 -ion 名词","F","动作/结果名","We _ books.","See our _.","collect","collection","collect 带收集对象，collection 放在 our 后表示收藏。","paper+book books:book*3",31);
  context('english.sh8-heritage-use-a-measurement-compound-to-label-the-right-object',"把英文度量说明改成不改变尺寸的复合修饰语","F","单独说明/放在名前","The bridge is _ long.","It is a _ bridge.","ten metres","ten-metre","复合修饰语加连字符，单位用单数，长度仍是十米。","~metres ~tenBridge",32);
  context('english.she-eight-lower-distinct-converted-noun',"从英语冠词与助动词判断同形的动作词何时转为名词","L","第一次/第二次","Can I ~try~ it?","Give it a ~try~.","试一试","一次尝试","can 后用动词，a 后的同形词是名词。","palm+ask @1+ok",33);
  context('english.spell-a-derived-adjective-when-adding-a-suffix-changes-the-base',"从名词构成形容词时核对词干的拼写变化","F","名词/形容词","We had heavy _.","The road was _.","fog","foggy","fog 变 foggy 时双写 g，再加 y。","~fog ~road",34);
  context('english.word-compounds-and-same-form-conversion',"按组成与句法位置区别合成词和词类转换","L","构词一/构词二","I packed my ~toothbrush~.","I ~brush~ my teeth.","两个词合成名词","同形名词转作动作","tooth 与 brush 合成用具名。brush 也可直接表示刷的动作。","bag+brush ~toothbrush",35);
  context('english.yilin-eight-upper-distinct-weather-suffix',"根据天气名词的词尾构成带 y 的英文形容词","F","天气名/描述天气","We woke up to _.","It was a _ day.","rain","rainy","名词加 y 后可以在 day 前说明天气。","room:cloud+water rain:umbrella",36);
  context('english.fltrp-nine-upper-distinct-conversion',"比较英语相同拼写在不同句位的名词与动词用法","L","物件/行为","The ~water~ is cold.","Please ~water~ the tree.","水","浇水","看有无冠词以及后面是否带受事，拼写相同也能分清用法。","water+ice day:tree+water",37);
  context('english.fltrp-nine-upper-distinct-ending-class',"按英语后缀表给人物名词、性质名词与方式副词分类","F","人物/方式","Lee is a _.","Lee speaks _.","teacher","kindly","这里的 er 标人，ly 标说话方式。kindness 的 ness 表示性质名词。","room:teacher talk+heart",38);
  context('english.sh9-index-use-the-asterisk-in-a-unit-word-list-to-set-a-reading-goal',"按单元词表星标、词性和页码安排词条复习","L","词条甲/词条乙","★ ~guide~ · v. · p. 12","~guide~ · n. · p. 24","先复习带星的动词","随后查名词","本例约定星号优先。再按词性和各自页码回查。","book+star book+@24",39);
  context('english.sh9-love-classify-preposition-pairs-by-the-head-word-in-english',"按中心词把带介词的英语搭配归入形容词、动词或名词","L","搭配甲/搭配乙","I am ~proud of~ my team.","I ~look at~ the board.","形容词搭配","动词搭配","先找介词前的中心词，再判断词性。a photo of 以名词为中心。","class+proud room:glass+note",40);
  context('english.she54-nine-lower-route-vocabulary',"根据英语探险人物介绍中的语义和词位选词","F","身份/行动","Jo is an _.","Jo will _ the cave.","explorer","explore","an 后用人物名词，will 后用动词原形。","day:boy+map ~cave",41);
  context('english.yilin-nine-upper-distinct-ing-form-two-roles',"辨认英语句中表示活动和描述体验的两种 ing 形式","L","活动名称/描述感受","~Swimming~ is fun.","The walk was ~exciting~.","作主语的活动","令人兴奋的","前项给活动命名，后一项说明这次经历带来的感受。","sea:pool park:run+happy",42);
  context('english.question-word-to-infinitive-fit-the-missing-decision',"用疑问词加不定式简洁表达待查信息","F","地点问题/时间问题","I need to know _ meet. Which park?","We know _ meet. It's at six.","where to","when to","疑问词指向尚缺的信息，后面接 to 和动词原形。","park:ask #6",0);
  context('english.fltrp-wusi-seven-lower-distinct-purpose-link',"在英文交通设想中用不定式说明行动目的","L","出行目的/已有结果","We cycle ~to save time~.","We ~saved ten minutes~.","为了省时间","已省十分钟","不定式可以交代设想中的目的，具体节省量另看结果。","bike+clock ~minutes",1);
  context('english.choose-ing-or-to-after-a-junior-english-verb',"在英语初中常用动词后选择 -ing 或不定式","F","乐于做/打算做","We enjoy _ together.","We plan _ together.","reading","to read","enjoy 后用动名词，plan 后用不定式。","books:friends note+book",2);
  context('english.fltrp-wusi-six-upper-distinct-drama',"从英文社团海报提取喜好并用动词的 ing 形式回答","F","海报提问/报名行动","Do you enjoy _?","I hope _ in the club.","drawing","to draw","先用 drawing 回应喜好，再用 hope to 说期待。","art+ask room:art+friends",3);
  context('english.fltrp-wusi-six-lower-distinct-word-family',"在英文人物故事中区分行为、做事者与活动名词","F","做事的人/活动名称","He is a _.","He enjoys _.","runner","running","runner 表示做事者，running 表示活动，动作原形是 run。","day:boy day:run",4);
  context('english.fltrp-wusi-six-upper-distinct-by-method',"依据英文 by 后的动作说明完成一件事的方法","F","做事方法/做事目的","I learn by _ aloud.","I practise _ better.","reading","to read","by 后面接动作的 ing 形式说明方法，to read 说明目的。","book+sound book+up",5);
  context('english.use-ing-after-english-preference-verbs-in-activity-responses',"用动词 -ing 形式表达对活动的喜好与接受程度","F","喜欢的事/准备去做","I enjoy _ outside.","I'm ready _ outside.","playing","to play","enjoy 后接活动，ready 后的不定式说准备做什么。","park:ball bag+ball",6);
  context('english.fltrp-seven-lower-distinct-forward-ing',"判断英语期待短语里 to 后的动词形式","F","期待/愿望","I look forward to _ you.","I hope to _ you.","seeing","see","look forward to 中的 to 是介词，hope to 中的 to 引出动词原形。","friends+heart friends+idea",7);
  context('english.fltrp-wusi-seven-lower-distinct-without-action',"用英语 without doing 指明没有伴随发生的行为","F","没有做/目的是","She left without _.","She returned _ goodbye.","speaking","to say","without 后接没有伴随发生的行为，第二句表明返回的目的。","child+cross wave+talk",8);
  context('english.ing-activity-as-sentence-subject',"用动词 -ing 短语作主语描述一项活动","F","活动作主语/一般动作","_ books helps me relax.","I _ before bed.","Reading","read","动名词短语整体作主语，还要留意谓语 helps。","book+calm dusk:book+bed",9);
  context('english.yilin-seven-lower-distinct-remember-action',"区别英语 remember 后接待做和已做动作","F","记着去做/记得做过","Remember _ the gate tonight.","I remember _ it yesterday.","to close","closing","不定式指还要做的事，动名词指已有记忆的行为。","dusk:gate gate+loop",10);
  context('english.yilin-seven-lower-distinct-too-to',"理解英语 too 与不定式组合所隐含的行动限制","L","行动受限/可以做到","The box is ~too heavy to lift~.","It is ~light enough to lift~.","太重了搬不动","够轻能搬动","too 和不定式合起来说明限制，enough 表示条件足够。","~heavy ~lift",11);
  context('english.yilin-seven-lower-distinct-wh-infinitive',"用英语疑问词加动词不定式表达尚未解决的问题","F","询问方法/询问对象","Tell me _ do it. Show the steps.","Tell me _ do. Give me a task.","how to","what to","方法对应 how，缺少任务内容时可用 what。","~steps note+ask",12);
  context('english.fltrp-eight-upper-distinct-avoid-gerund',"用 avoid 后的动名词说明英语网络约定","F","避免/答应","Avoid _ private photos.","I promise not _ them.","sharing","to share","avoid 后跟动名词，promise 后接不定式，否定放在 to 前。","album+no talk+ok",13);
  context('english.fltrp-eight-upper-distinct-front-purpose',"调整英语目的不定式的位置并保留原行动者","L","目的在前/目的在后","~To practise~, I read aloud.","I read aloud ~to practise~.","先说明目的","先讲做法","两句的练习者和朗读者都是 I，目的的位置可以变化。","clock+book book+sound",14);
  context('english.fltrp-wusi-eight-upper-distinct-request-recast',"把英语直接请求改写为带宾语和不定式的叙述","F","直接请求/转述请求","Please _ the chairs.","May asked me _ the chairs.","move","to move","转述时保留 me 这个请求对象，在动作前加 to。","~chairs talk+chair",15);
  context('english.infinitive-purpose-versus-requested-action',"在英语爱好话题中分清不定式的目的与受要求的行动","L","受要求/自定目的","Pat asked me ~to sing~.","I joined ~to sing~.","接受请求的动作","入团目的","asked me 说明谁被要求，joined 后面的不定式说明为什么加入。","talk+mic stage:mic",16);
  context('english.kepu8-lower-begin-alternatives',"辨认 begin 后表示开始的两种形式","L","写法一/写法二","It began ~raining~.","It began ~to rain~.","动名词形式","不定式形式","本例 begin 后两种写法都可表达开始下雨。","rain:cloud rain:water",17);
  context('english.kepu8-lower-prepositional-to-study',"区分 get down to 中的介词和不定式标志","F","开始认真做/计划做","Let's get down to _ the note.","We plan to _ it now.","writing","write","get down to 中的 to 是介词，plan to 后接原形。","desk:write note+clock",18);
  context('english.kepu8-lower-question-word-to-infinitive',"按待解决的问题选择疑问词加不定式","F","找地点/选时间","Let's decide _ go. Which town?","Let's decide _ leave. Eight or nine?","where to","when to","先读后面给出的选项属于地点还是时间。","town+ask ~time",19);
  context('english.sflep-eight-upper-distinguish-by-and-after-with-ing',"用 by doing 与 after doing 分开说明做事方法和后续行动","L","方法/先后","I learn ~by drawing~.","I rest ~after drawing~.","通过画画","画画以后","介词不同，动名词短语回答的问题就不同。","idea+art art+calm",20);
  context('english.sflep-eight-upper-request-help-without-surrendering-a-preference',"用 would like 和 would rather 分别提出帮忙请求和说明自己更愿做的事","F","提出请求/自己的偏好","I'd like you _ here.","I'd rather _ outside.","to wait","wait","would like 后面可接对象和不定式，would rather 后用动词原形。","room:clock day:clock",21);
  context('english.sh8-appendix-choose-question-infinitive-or-purpose-infinitive',"区分疑问词加不定式与不定式表目的","L","待查问题/行动目的","We need to know ~where to sit~.","We came ~to see the play~.","坐在哪里","为了看戏","第一句需要确定位置，第二句说明前来的目的。","chair+ask stage:family",22);
  context('english.sh8-help-check-which-person-performs-the-infinitive-and-when-let-needs-no-to',"用英语不定式核对动作执行者及 let 后的动词形式","F","允许对方做/要求对方做","Let Jo _ first.","Ask Jo _ first.","speak","to speak","两句的行动者是 Jo，let 后接不带 to 的形式。","talk+ok ask+talk",23);
  context('english.sh8-help-use-a-purpose-infinitive-without-turning-an-intention-into-a-reported-effect',"用不定式说明目的并保留实际效果仍待观察","L","目的/结果状态","We left early ~to avoid crowds~.","~We don't know yet~ if it worked.","希望避开人群","效果有待观察","目的不自动保证结果，另看实际记录。","road:clock+class ask+clock",24);
  context('english.stop-object-from-doing-identify-prevented-outcome',"用 stop … from doing 指出受到阻止的动作","F","阻止的事/想要做的事","Rain stopped us from _.","We wanted _ outside.","playing","to play","from 是介词，后面列出受到阻止的活动。","rain:ball+cross day:ball+heart",25);
  context('english.yilin-eight-upper-distinct-infinitive-person',"判断英语不定式结构里谁接受要求并执行动作","L","谁去送/谁去拿","Mo asked ~Jo to deliver~ it.","Jo asked ~Mo to collect~ it.","Jo 执行","Mo 执行","ask 后的对象是后面动作的执行者。","~deliver ~get",26);
  context('english.bnu-nine-upper-distinguish-a-proposed-action-from-its-acceptance',"用 suggest 与 consider 接动词的 -ing 形式区分提出办法和考虑办法","L","提出办法/讨论办法","I ~suggest walking~.","We ~consider walking~.","提议步行","考虑步行","两个动词后面都可接 walking，是否采纳还需另看。","child+talk friends+idea",27);
  context('english.bnu-nine-upper-distinguish-an-infinitive-purpose-from-a-duty',"借助英语主句区分不定式说明做事目的和界定职责","L","出发理由/职责说明","I went there ~to help~ pupils.","My job is ~to help~ pupils.","为何前往","工作是什么","不定式形式相同，功能由前半句决定。","child+right+school school+palm",28);
  context('english.choose-bare-or-to-infinitive-after-object',"在使役、许可与请求后选择带或不带 to 的不定式","F","使某人做/请某人做","The joke made us _.","She asked us _ again.","laugh","to laugh","make 和 let 后接动作原形，ask 后通常保留 to。","friends+happy talk+happy",29);
  context('english.fltrp-nine-upper-distinct-success-action',"用英语 succeed in doing 核对已经取得的成果","F","已经做到/计划做到","We succeeded in _ the hill.","We plan _ it again.","climbing","to climb","succeed in doing 表示已经成功做到，plan 只说安排。","mountain+ok mountain+loop",30);
  context('english.fltrp-wusi-nine-distinct-failed-barrier',"读英语 stop…from 句式时核对否定的是阻碍还是行动","L","被阻止/未被阻止","Rain ~stopped us from~ playing.","Rain ~didn't stop us from~ playing.","雨阻止了活动","雨没有阻止活动","第二句的否定指向 stop，不能误成雨让我们停止活动。","rain:ball+cross rain:ball+ok",31);
  context('english.fltrp-wusi-nine-distinct-pointless-form',"用 no point in 说清英文引语认为无益的动作","F","无益的做法/建议行动","There's no point in _.","We need _ the facts.","arguing","to check","in 后用动名词指出无益的行为，替代行动另写。","angry+talk note+glass",32);
  context('english.fltrp-wusi-nine-distinct-stop-meaning',"按英语上下文区分停止原活动和停下来去做另一件事","F","停止原活动/停下做新事","The room fell silent. We stopped _.","We paused our walk and stopped _.","talking","to talk","安静下来表示不再说话，暂停走路是为了交谈。","room:talk+no road:friends+talk",33);
  context('english.infinitive-as-verb-object-versus-purpose-or-object-complement',"识别动词后的不定式作宾语及其实际行动者","L","自己决定/请别人做","I decided ~to lead~.","I asked ~Kim to lead~.","我来带队","Kim 来带队","decide 后动作由主语执行，ask 后由接受要求的人执行。","child+right @Kim+right",34);
  context('english.it-before-adjective-brings-the-action-later',"用形式主语 it 评价句末的不定式行动","L","先行主语/评价对象","~It~ is fun to draw.","It is fun ~to draw~.","占主语位置","被评价的活动","形式主语 it 占位，具体评价的是画画这项活动。","talk+art art+heart",35);
  context('english.sflep-nine-lower-replace-a-futile-action-after-no-use',"用 It’s no use doing 指出无效做法并用英语另提可检查的办法","F","无效做法/另试一种","It's no use _ the same error.","Try a test _ the cause.","repeating","to find","no use 后面接动名词，后句另提一项可检查的做法。","cross+loop note+glass",36);
  context('english.shanghai-wusi-nine-upper-distinct-packing',"按英文旅行问答中缺少的信息选用疑问词加不定式","F","去哪里/带什么","Help me choose _ go.","Help me choose _ pack.","where to","what to","旅行问答先辨明缺目的地还是打包物品。","map+ask bag+ask",37);
  const ring=round(0,0,17,'none')+d(0,0,15,'none',orange,5);
  const joined=at(-11,0,ring,.87)+at(11,0,ring,.87);
  const garden=colour=>r(3,j=>at(-27+27*j,0,colour?prop.flower:round(0,0,14,paper),.74));
  const thumb=box(-14,-19,28,38,paper)+l(0,-19,0,19,blue,1.5,'3 2');
  const flow=n=>r(3,j=>at(j*32-32,0,box(-14,-16,28,32,paper)+(j!==1||n?round(-6+6*j,7-15*(j%2),5,orange):'')));
  const paperPile=r(4,j=>box(-26+j,11-6*j,52,5,j%2?paper:sky,1));
  const fruit=at(0,5,prop.bowl,1.3)+at(0,-4,prop.berries,.85);
  const bowl=shape('M-26 0H26Q20 20 0 20Q-20 20-26 0Z','#76c7dc');
  const bottle=shape('M-7-24H7V-10L15-3V23H-15V-3L-7-10Z','#9de2dc')+
    draw('M-7 0V14M-7-17H7',paper,3)+l(-7,-23,7,-23,navy,4);
  Object.assign(photos,{
    glassPaper:figure(prop.paper,bottle),glassB:figure(bottle,note('B')),
    align:at(-12,0,thumb,.91)+at(22,0,prop.ok,.75),flowers:garden(false),colour:garden(true),
    ring,thread:at(-7,0,ring)+at(14,0,box(-21,-5,42,10,mint),1,-24),joined,
    smallCards:r(3,j=>at(-27+j*28,0,prop.letter,.38+j*.2)),tent:shape('M-37 15L-18-15H18L37 15Z',ivory)+draw('M-18-15L-3 15')+t(12,6,'Jo',jade,12),
    board:figure(prop.bus,prop.left),off:figure(prop.bus,prop.right),
    fold:thumb,inkTree:draw('M0 22V-16M0-5L-13-15M0 7L14-4',ink,3)+round(-14,-14,8,'none')+round(15,-4,9,'none')+round(0,-18,8,'none'),
    ending:r(5,j=>b(j*15-34,-9,10,18,j===4?orange:teal,2)),
    grapes:fruit,yoghurt:fruit+d(-4,-6,8,paper)+d(5,-7,7,paper),
    appleBowl:bowl+at(0,-5,prop.apple,.86),reuse:bowl+l(-22,3,22,3,blue,3),
    phrases:r(4,j=>l(-33,j*10-15,33-j%2*10,j*10-15,j===1?coral:grey,4)),
    notes:r(4,j=>l(-33,j*10-15,33-j%2*10,j*10-15,j%2?jade:blue,4)),
    folded:paperPile,parcel:roomBox+t(0,6,'B',ink,16),
    planned:flow(0),middle:flow(1),group:r(2,j=>at(j*36-18,0,roomBox+t(0,6,'B',ink,16),.75)),
    station:figure(prop.water,prop.wheel),
    cocoon:at(0,0,round(0,0,18,ivory)+r(5,i=>l(-13,-10+i*5,13,-7+i*5,'#caa269',1.6)),.98,-27),
    silk:r(6,i=>draw('M-33 '+(i*5-15)+'q18 9 31 0t32 0','#af8651',2)),
    weave:r(7,j=>l(-21+j*7,-22,-21+j*7,22,teal,4)+l(-24,-21+j*7,24,-21+j*7,orange,2))
  });
  const orderings=['ABC','ACB','BAC','BCA','CBA','CAB'].map(s=>[...s].map(x=>'ABC'.indexOf(x)));
  const stages=(id,title,type,tag,a,z,c,name,why,layout,k)=>{
    const fixed=type==='N',slot=j=>fixed?(j+2)%3:j;
    const labels=tag.split('/'),words=[a,z,c],offset=(a.length+z.length+k)%6;
    const controls=[R('排列',1,6,1+(1+k%5+6-offset)%6),R('回放到',1,3,1,'步'),C('提示',['看步骤','找衔接'])];
    add(id,title,fixed?'三幅图的位置固定。点两格间的交换键给原图换编号。拖黄点按步骤读指令，检查每句和同号图片能否对上。':'点相邻画格之间的交换键重新排列。拖下方黄点逐幅读，或播放检查前一步是否已经完成。',controls,
      (candidate,n,h,show)=>{
        const order=orderings[(candidate-1+offset)%6],here=n-1,scenes=pictures(layout),current=fixed?here:order[here];
        const first=order.findIndex((v,j)=>v!==j),x=j=>62+118*j;
        const change=i=>{
          const seq=order.slice(),left=slot(i),right=slot(i+1);
          [seq[left],seq[right]]=[seq[right],seq[left]];
          return 1+(6+orderings.findIndex(s=>s.join()===seq.join())-offset)%6;
        };
        let svg=titleBar(name)+r(3,j=>{
          const target=slot(j),q=order[target],step=fixed?q:j,on=step===here,hit=q===target;
          const col=show?(hit?jade:rust):on?jade:blue;
          return tap(1,step+1,txt(x(j),48,labels[target],105,col,14)+frame(x(j),90,scenes[fixed?target:q],on,.94)+
            d(x(j)-38,68,10,col)+t(x(j)-38,72,show&&!fixed?(hit?'✓':'×'):step+1,paper,12));
        });
        svg+=r(2,j=>tap(0,change(j),at(121+j*118,91,d(0,0,16,navy,paper,2)+
          draw('M-8-4H7L2-9M7 4H-8L-3 9',paper,2))))+
          l(62,145,298,145,grey,4)+l(62,145,x(here),145,teal,4)+
          r(3,j=>tap(1,j+1,d(x(j),145,7,paper,teal,2)))+grip(x(here),145,1,118)+
          tap(2,1-h,card(7,163,346,33,h?ivory:paper)+caption(txt(180,185,h?focus(words[current]):clean(words[current]),332,ink,15)));
        const hint=fixed?'第 '+n+' 步。图甲、乙、丙的当前编号依次是 '+[order[2]+1,order[0]+1,order[1]+1].join('、')+'。':'读到第 '+n+' 步，核对“'+labels[here]+'”以及前后顺序。';
        const proof=fixed?(first===-1?'三步顺序正确。':'再核对“'+labels[first]+'”的编号。')+why+' 从左到右是 3、1、2。':(first===-1?'三步顺序正确。':'先看第 '+(first+1)+' 格，想想 '+focus(words[first])+' 为什么要出现在这里。')+why+' '+words.map(clean).join(' ');
        return [svg,words[current],hint,proof];
      },'复核先后',1);
  };
  stages('english.follow-an-english-craft-card-and-check-operation-order',"对照纸艺英语卡理解工具、步骤和检验时点","O","工具/制作/检验","~Get~ a ruler.","~Fold~ along the line.","~Check~ the two edges.","Paper craft","先取工具，沿线折好以后才能比对纸边。","desk:ruler ~fold ~align",0);
  stages('english.pep-three-upper-paper-garden',"按英语纸花园制作步骤决定下一步","O","准备/制作/摆放","~Draw~ three flowers.","~Colour~ the flowers.","~Put them~ in the garden.","A paper garden","先有花形才能涂色，them 回指画好的花。","~flowers ~colour park:flower*3",1);
  stages('english.sflep-seven-upper-order-steps-by-what-each-step-produces',"给英语制作说明排步骤时对上前一步产物和后一步所指","O","起始/利用/完成","Make ~a paper ring~.","Put a strip through ~it~.","Close the ~new ring~.","A paper chain","it 指第一只纸环，穿过后闭合成第二只。","~ring ~thread ~joined",2);
  stages('english.jieli4-care-say-which-part-of-a-task-someone-can-or-cannot-do',"同一任务有几个步骤时，具体说明哪个步骤会或不会","O","会做/难点/求助","I ~can~ draw the stars.","I ~can't~ fold the card.","~Show me~ the fold, please.","Making a star card","先说明掌握了什么，再指出卡住的步骤，最后具体求助。","star+pencil fold+ask teacher+fold",3);
  stages('english.fl54-nine-adapt-a-reading-tip-to-a-classmates-constraints',"把英文短文中的一般建议改成同伴可采用的小步骤","O","目标/练习/检查","~Pick~ one short line.","~Say~ it twice.","~Compare~ it with the model.","Speak clearly","将笼统建议拆成能执行、能检查的步骤。","~phrases talk*2 note+ok",4);
  stages('english.fj6b-gift-p27',"把贺卡步骤和祝福分开","O","折纸/装饰/祝福","~Fold~ the paper in half.","~Draw~ a heart on the front.","~Best wishes~ to you!","A greeting card","前两条是具体动作，最后一条是写在卡上的祝福。","~fold desk:paper+heart desk:letter",5);
  stages('english.sh8-comics-sort-a-favourite-a-making-step-and-a-historical-note-in-a-unit-web',"在英语漫画构思图中区分喜好、制作步骤与历史线索","O","喜好/背景/制作","I ~like~ old ships.","I ~read about~ their history.","I ~draw~ a comic about one.","A comic plan","按构思图分出兴趣、查得的背景和创作行动。","boat+heart boat+book boat+art",6);
  stages('english.pep-three-lower-distinct-reuse-steps',"按英文旧物项目步骤区分收集、整理和改造","O","收集/整理/改造","~Collect~ used cards.","~Sort~ them by size.","~Turn~ them into tags.","Cards into tags","先有卡片可分，再把分好的材料改成标签。","letter*3 ~smallCards ticket*3",7);
  stages('english.beijing-four-lower-restore-a-missing-middle-in-illustrated-instructions',"根据英文步骤卡前后的物品变化补回中间一步","O","平面/中间/成品","Start with ~a flat sheet~.","~Fold it~ down the middle.","~Stand~ it like a tent.","A name tent","从平纸变成可站立的名牌，需要中间的折痕。","desk:paper ~fold ~tent",8);
  stages('english.beijing-four-upper-let-people-off-first',"从英语乘车提醒中分清先下后上和排队等候","O","到站/让行/上车","~Wait~ in line.","~Let people off~ first.","~Then~ get on.","At a bus stop","排队时先让车上乘客下来，再按顺序上车。","~queue ~off ~board",9);
  stages('english.follow-food-route-from-source-to-table',"把简短英语材料中的食物来源、制作和供应环节连起来","O","来源/制作/供应","Farmers ~grow wheat~.","Bakers ~make bread~.","Shops ~sell the loaves~.","From farm to shop","沿着原料、加工和出售三个角色追踪面包。","day:wheat desk:bread store+bread",10);
  stages('english.pep-four-lower-original-speak-turn',"读懂举手以后还要等什么","O","提出/等待/发言","~Raise~ your hand.","~Wait~ for your name.","~Then~ ask your question.","Class discussion","举手只是发出请求，还要等到被邀请发言。","room:wave room:clock room:ask",11);
  stages('english.turn-a-teacher-model-into-an-english-practice-plan',"把老师示范的英语目标排成可以执行的练习步骤","O","观察/模仿/复核","~Watch~ the teacher.","~Try~ the same movement.","~Check~ your recording.","Follow a model","先看示范，再模仿动作，最后依据记录检查。","teacher+move move+child video+ok",12);
  stages('english.jieli5a-fruit-read-numbered-action-cards-and-restore-a-missing-step',"按编号和动作依赖复原一份纸面制作流程","O","画线/折叠/展开","~1.~ Draw a line.","~2.~ Fold along it.","~3.~ Open the sheet.","Paper steps","沿线折叠依赖已有线条，打开纸才能查看折痕。","paper+pencil ~fold paper+open",13);
  stages('english.order-a-class-play-from-an-email',"按邮件提示排列排演步骤","O","读信/分角色/排演","~Read~ the script I sent.","~Choose~ your parts.","~Practise~ together.","An email from Jo","先收到并读懂剧本，再决定谁演什么，最后合练。","book+mail friends+ask stage:friends",14);
  stages('english.pep-five-upper-original-first-step',"从学校建议中找出第一步","O","第一步/申请/参加","~First~, choose a club.","~Next~, sign up.","~Finally~, go to a meeting.","A new school","顺序词说明报名和参加之前先做选择。","school+ask write room:friends",15);
  stages('english.beijing-six-lower-number-fixed-panels-as-the-command-requires',"按英语 Read and number 指令在原图位置回填步骤号","N","图乙/图丙/图甲","~1.~ Find a blank page.","~2.~ Sketch a tree.","~3.~ Colour the leaves.","Read and number","图甲已有颜色，图乙是白纸，图丙只有轮廓。填写编号时保留图名。","paper ~inkTree day:tree",16);
  stages('english.choose-a-checkable-practice-step-for-a-new-difficulty',"用英语为新困难提出一个可验证的练习步骤","O","困难/练习/检验","I ~miss~ final sounds.","I ~repeat~ five words slowly.","I ~record~ and listen again.","Listening practice","针对漏听词尾设计短练习，留下记录供复核。","~ending sound+@5 mic+loop",17);
  stages('english.fltrp54-six-lower-plan-interview-tasks-by-stage',"按英语提示把采访任务分到访前、访中和访后","O","访前/访中/访后","~Prepare~ questions.","~Take notes~ as Jo speaks.","~Check~ the report with Jo.","An interview","问题为采访作准备，现场笔记再支撑报道。","note+ask talk+pen note+ok",18);
  stages('english.she54-six-upper-distinct-ordered-instructions',"用简短英语指令和顺序词写清食谱步骤","O","开始/接着/最后","~First~, wash the grapes.","~Next~, put them in a bowl.","~Finally~, add yogurt.","Fruit and yogurt","them 回指葡萄，顺序词帮助还原操作。","berries+water ~grapes ~yoghurt",19);
  stages('english.sports-safety-instructions-match-people-and-sequence',"从运动任务卡找出开始、停止和等候的条件","O","开始/停止/等候","~On green~, walk.","~On red~, stop.","~Wait~ for the next green.","Colour commands","先核提示卡的信号和动作，再确认下一次开始的条件。","day:fresh+child day:red+palm clock+fresh",20);
  stages('english.water-saving-tip-track-first-use-to-second-use',"按 then 读出节水提示里同一份水的两次用途","O","初次用/收集/再利用","~Wash~ the apples in a bowl.","~Keep~ the water.","~Then~ water the plants.","Use water twice","then 后继续用的是盆中留下的同一份水。","~appleBowl ~reuse day:water+plant",21);
  stages('english.fltrp-seven-lower-distinct-blog-or-recipe',"在英语美食博客中分清个人体验和食谱步骤","O","体验/准备/上桌","I ~loved~ this salad.","~Mix~ the fruit gently.","~Serve~ it in cups.","Food blog","第一句交代个人感受，后两句才是食谱指令。","salad+heart apple+spoon salad+cup",22);
  stages('english.fltrp-seven-upper-distinct-task-split',"把英语学习建议中的大任务改成小步骤","O","缩小目标/分练/合练","~Choose~ one short paragraph.","~Practise~ each line.","~Read~ the whole paragraph.","A long text","用小段和单句降低一次的任务量，最后合起来检验。","~phrases ~notes book+sound",23);
  stages('english.fltrp-wusi-seven-upper-distinct-cartoon-roles',"按英文动画制作流程对齐工作人员和交付内容","O","编剧/画师/剪辑","The writer ~makes a script~.","Artists ~draw the scenes~.","An editor ~joins the shots~.","An animation team","前一步的产物会交给后一步，先剧本、后分镜、再剪辑。","desk:write desk:art desk:film",24);
  stages('english.match-process-stages-and-functions-in-a-visit-report',"从英语参观记核对处理环节、对象和作用","O","分类/处理/用途","~Sort~ the paper by colour.","~Press~ it into flat packs.","~Send~ them for reuse.","Visit to a centre","跟踪纸张从分拣到打包的变化，them 指纸包。","desk:colour ~folded road:van+loop",25);
  stages('english.procedure-sequence-dependencies',"用顺序信号和前置条件还原英文步骤","O","开始/继续/最后","~First~, find the map.","~Then~ mark your stop on it.","~Finally~, share the route.","Route planner","it 回指已经找到的地图，先标清站点才能分享路线。","desk:map map+flagPin friends+map",26);
  stages('english.she54-seven-upper-distinct-delivery-code',"读英文配送说明区分分拣标记和送达地点","O","标记/分拣/送达","~Mark~ the box with a B.","~Sort~ it into the B group.","~Deliver~ it to Hill Road.","A parcel trip","B 是分拣标记，最终地点必须另看送达地址。","~parcel ~group road:box+sign",27);
  stages('english.kepu8-money-infer-application-review-without-asserting-approval',"从英语动作线索判断申请到了哪一步","O","已完成/当前/等待","I ~sent~ the form.","I am ~waiting~ for a reply.","I ~may join~ next month.","Club application","提交申请只是已完成环节，仍须等待答复。","mail+ok clock+ask family+ask",28);
  stages('english.pep-eight-upper-distinct-set-aside-return',"借英文食谱里的 back 复原暂时取出再放回的顺序","O","暂取/处理/放回","~Take out~ the berries.","~Mix~ the yogurt.","~Put~ the berries ~back~.","Yogurt and berries","back 暗示浆果原来在里面，并且已被取出。","berries+bowl spoon+cup ~yoghurt",29);
  stages('english.sh8-comics-recover-a-missing-production-stage-from-input-and-output',"从动画流程前后所需成品核对漏掉的一步","O","分镜/中间/播放","~Plan~ the key frames.","~Draw~ the frames between.","~Play~ the full sequence.","Smooth motion","只有关键帧时，播放前还要补足中间画面。","~planned ~middle film",30);
  stages('english.sh8-comics-use-present-passive-and-name-the-agent-when-the-record-needs-it',"写常规制作步骤时按信息需要保留或省略 by 短语","O","定图/制作/署名","A ~design~ is chosen.","The poster ~is printed~.","It is ~signed by the artist~.","Printing a poster","常规制作可省略执行人，署名环节强调是谁签字。","desk:photo+ok printer desk:photo+pen",31);
  stages('english.she54-eight-upper-distinct-hot-water-sequence',"沿流程图用 before 和 after 说明水从处理到使用的顺序","O","处理前/处理/处理后","~Before~ treatment, collect water.","~Treat~ the collected water.","~After~ treatment, send it on.","Water route","before 和 after 以处理为共同参照，按时序定位前后步骤。","water+cup ~station water+right",32);
  stages('english.yilin-eight-lower-practice-meal-order',"按英语餐桌提示中的先后条件安排动作","O","就座/等候/开餐","~Take~ your seat.","~Wait~ for the host's signal.","~Then~ begin.","At this table","本例把主人示意作为开餐条件，按这张提示卡判断。","room:chair clock+wave desk:rice",33);
  stages('english.yilin-eight-upper-distinct-craft-image',"给英文手作图解核对动作与完成状态","O","打开/对折/确认","~Open~ the sheet.","~Fold~ it in half.","~Check~ the edges match.","Fold and check","区分执行折叠和已经对齐的完成状态。","paper ~fold ~align",34);
  stages('english.lujiao-pep-wusi-nine-whole-distinct-sorting-centre',"按英文参访文字稿追踪废品分类后的不同去向","O","分拣/纸类/玻璃","~Separate~ paper and glass.","~Paper~ goes to Room A.","~Glass~ goes to Room B.","Sorting centre","分拣之后两条去向平行，依照栏目区分对象，不要求先送纸。","~glassPaper paper+@A ~glassB",35);
  stages('english.track-sericulture-and-silk-weaving-in-an-english-process-note',"按英文资料区分养蚕观察与织丝步骤","O","观察/材料/织物","The log ~shows a cocoon~.","A sample card ~shows silk~.","The cloth ~has woven threads~.","At a silk exhibit","按展柜说明分出观察记录、材料样品和织成的物件。","~cocoon ~silk ~weave",36);
  const bookClip=draw('M14 1V-9Q14-22 2-22Q-9-22-9-9V13Q-9 24 0 24Q9 24 9 13V-8Q9-17 1-17Q-4-17-4-8V13',blue,3);
  const needle=at(0,0,l(0,-24,0,25,navy,2.8)+round(0,-17,3,paper)+draw('M0-17Q21-18 14-3T8 25',orange,1.8),1,41);
  const hazard=shape('M-24 16L0-21 24 16Z',gold)+l(0,-9,0,4,ink,3)+d(0,10,2,ink);
  const empty=box(-34,-4,68,8,paper)+b(-33,-3,4,6,teal,0);
  Object.assign(photos,{
    river:p('M-44 24Q8 6-36-23H-6Q38 4 0 24Z','#60b5ce')+at(22,9,prop.tree,.71),
    cause:figure(prop.cloud,prop.water),ahead:at(15,-3,prop.home,.75)+at(-16,4,prop.bike,.84),
    hardly:empty,rare:r(7,j=>b(-42+12*j,-5,10,12,j===4?orange:grey,2)),
    uk:page('UK',prop.colour),us:page('US',prop.colour),
    ukTown:page('UK',prop.town),usTown:page('US',prop.town),
    ukRubber:page('UK',prop.rubber),usRubber:page('US',prop.rubber),
    shake:at(0,-3,prop.home,.85,-10)+draw('M-42 20H-16L-7 12 7 24 17 17H42',rust,3),
    bat:at(-8,0,prop.relay,.8,5)+at(20,9,prop.ball,.62),
    swimmer:at(-15,0,prop.fish,.87)+at(22,0,hazard,.74),
    hazard,wall:at(-16,7,prop.wall,.77)+b(-29,-13,15,17,mint,1),bookClip,needle,
    scales:l(-24,-11,24,-11,navy,3)+l(0,-20,0,21,navy,3)+l(-11,21,11,21,navy,3)+
      r(2,j=>at(-23+46*j,3,shape('M-10 6L0-13 10 6Z',sky)+l(-10,6,10,6,teal,3)))
  });
  const lookup=(id,title,mode,tag,first,second,glossA,glossB,why,layout,k,speech)=>{
    const words=tag.split('/'),gloss=[glossA,glossB],notes=[first,second],examples=speech.split('|');
    const reverse=(k+second.length)%2;
    add(id,title,'点左页选线索。拖动书签找右页词条，点右图翻开释义或对照。听英文时留意例句里这个词的用法。',[
      C('检索',['线索甲','线索乙'],k%2),R('右页位置',1,2,1+(k%2)),C('小词典',['看词头','打开释义','对照线索'])],
      (i,n,h,show)=>{
        const j=(n-1)^reverse,ok=i===j,active=show?(ok?jade:rust):navy,open=show||h;
        const photos=pictures(layout);
        const out=card(5,8,350,183,navy,navy)+card(9,4,157,180,paper)+card(167,4,183,180,'#fff9ea')+
          r(6,q=>l(160,18+30*q,172,18+30*q,blue,3.6))+
          r(2,u=>{
            const y=46+83*u;
            return tap(0,u,card(15,y-36,141,72,u===i?mint:'#f2f7f8',u===i?jade:grey)+
              t(86,y-10,'线索'+'甲乙'[u],jade,14)+caption(lines(86,y+13,u===i&&(show||h===2)?focus(notes[u]):clean(notes[u]),131,ink,14)));
          })+
          tap(2,(h+1)%3,caption(txt(249,27,words[j],136,active,16))+frame(248,79,photos[j],true,1.04)+
            b(177,126,143,46,open?active:ivory,6)+caption(txt(248,154,open?gloss[j]:'点图翻开释义',138,open?paper:ink,14)))+
          l(334,46,334,137,grey,5)+r(2,q=>tap(1,1+q,d(334,46+q*91,8,paper,teal,2)))+grip(334,46+(n-1)*91,1,91,true);
        const summary='线索'+('甲乙'[i])+' 对应的词头是 '+words[j]+' 吗？'+(open?' 右页释义为 '+gloss[j]+'。':'');
        const proof=(ok?'查到了。':'再翻一条。')+words[i]+' · '+gloss[i]+'。'+why+' '+examples[i];
        return [out,examples[j],summary,proof];
      },'核对检索结果',1);
  };
  lookup('english.jieli4-reference-go-to-an-alphabet-heading-before-comparing-word-spelling',"查词先找首字母题头，再核完整拼写","D","bear/pear","B · ~bear~","P · ~pear~","熊","梨","先按首字母找到 B 或 P，查到后还要逐个核对字母。","forest:bear pear",0,"A brown bear lives in the forest.|I packed a pear for lunch.");
  lookup('english.resolve-a-word-sense-from-grammatical-role',"用句中位置和搭配核对同形词的词性与义项","D","cook · n./cook · v.","Our ~cook~ is Jo.","We ~cook~ at six.","厨师","做饭","拼写相同，our 后接人物，we 后接谓语。","room:elder+rice room:rice+#6",1,"Our cook is Jo.|We cook at six.");
  lookup('english.sh8-appendix-match-the-whole-phrase-meaning-between-nearby-unit-entries',"按固定表达的整体义查词组","D","look up/look after","~find~ a word","~care for~ a pet","查找","照顾","把短语整体查出，单看 look 分不出两种动作。","dictionary+glass dog+heart",2,"Look up this word in the dictionary.|Can you look after my dog?");
  lookup('english.fj6b-index-p78',"用第二个字母排定查词顺序","D","cap/cup","C · ~first~ entry","C · ~later~ entry","帽子，a 在前","杯子，u 在后","首字母同为 c 时，比较第二个字母的顺序。","cap tea",3,"My cap is blue.|My cup is green.");
  lookup('english.sh9-twain-read-a-biography-word-by-its-local-role-or-attribution',"按英文传记语境核角色词义与归属判断","D","coach · person/coach · bus","our ~team leader~","a ~road vehicle~","教练","长途客车","传记中指导队员的人和出行工具要靠前后搭配区分。","teacher+ball road:bus",4,"The coach leads our team.|We took a coach to York.");
  lookup('english.use-illustrated-dictionary-find-context-sense',"读配图词典条目后用上下文选出本句词义","D","bank · river/bank · money","by the ~water~","save ~money~","河岸","银行","看词典配图以后，回到句子找河水或金钱线索。","~river money+hall",5,"We sat on the river bank.|I saved my money in a bank.");
  lookup('english.pep-three-lower-reading-index-same-page',"英文词表中两个词指向同页时怎样选词","D","leaf · p.8/leave · p.8","a ~green~ part","~go away~","叶子","离开","本例两词印在同一页，仍要核对拼写和功能。","leaf home+right",6,"The leaf is green.|We leave at four.");
  lookup('english.jieli4-reference-keep-two-unit-occurrences-of-a-word-until-the-context-chooses-one',"遇到不同单元重复的一词，保留两个记录后再按场景取用","D","bat · animal/bat · sport","It ~flies~.","Hit the ~ball~.","蝙蝠","球棒","两个单元都保留 bat，再按飞行或击球的场景选取。","dusk:bat ~bat",7,"The bat flies at night.|I hit the ball with a bat.");
  lookup('english.beijing-five-lower-tell-search-words-from-a-later-choice-on-paper',"读英语纸面页面时分清检索词和结果中的具体选择","D","parks/Oak Park","~search~ term","one ~result~","检索词","具体选项","先用类别检索，再从结果中选一处具体公园。","map+glass park:sign",8,"Search for parks in town.|One result is Oak Park.");
  lookup('english.fj6b-word-p22',"按活动查找正确的英语短语","D","play chess/ride a bike","move a ~piece~","use ~pedals~","下棋","骑车","动作与名词成组，不能只看到活动名称就忽略动词。","chess bike",9,"We play chess on Friday.|Can you ride a bike?");
  lookup('english.fltrp-wusi-six-lower-distinct-look-out-for',"根据英文营地注释读出提醒留意的活动","D","watch out for/look forward to","~loose stones~","~camp day~","留意风险","期待到来","营地提示中要留心松石，活动预告中表达期待。","stone+ask tent+heart",10,"Watch out for loose stones.|I look forward to camp day.");
  lookup('english.organize-an-english-learning-notebook-by-language-use-and-example',"用词条栏目和例句整理英语学习笔记","D","light · n./light · adj.","Turn on the ~light~.","The bag is ~light~.","灯","轻的","按词性、义项和例句记录，回读时可核对名词与形容词。","dusk:lamp bag+leaf",11,"Turn on the light.|This bag is light.");
  lookup('english.fltrp-seven-upper-distinct-compound-entry',"在英语词表中按整体检索多词词条","D","take part in/take off","~join~ a race","a ~plane~ leaves","参加","起飞","把多词短语作为一个检索单位，留意 in 不能漏。","day:run sky:plane",12,"Will you take part in the race?|The plane will take off at noon.");
  lookup('english.fltrp-seven-upper-distinct-result-phrase',"在英语词表中查找由核心名词引出的连接短语","D","as a result of/in front of","~because of~","~ahead of~","由于","在前面","检索 result 和 front 相关搭配时，要查完整短语。","~cause ~ahead",13,"The game ended as a result of rain.|My bike is in front of the house.");
  lookup('english.pep-seven-lower-distinct-scarce-frequency',"从英语字母表核对 hardly 和 hardly ever 的含义","D","hardly/hardly ever","~almost not~","~almost never~","几乎不","几乎从不","ever 使整个短语明确指向频率。","~hardly ~rare",14,"I can hardly hear you.|We hardly ever watch television.");
  lookup('english.yilin-seven-lower-distinct-neighbour-nouns',"查英文字母词表区别邻居和邻里地区","D","neighbour/neighbourhood","a ~person~ nearby","the local ~area~","邻居","街区","前者指人，后者指居住区域。","home+child day:town",15,"My neighbour lives next door.|Our neighbourhood has two parks.");
  lookup('english.yilin-seven-lower-distinct-pet-verbs',"按英文动物词表选择描写动作和发声的词","D","hop/bark","a short ~jump~","a dog's ~sound~","跳跃","吠叫","配图动作看身体移动，声音词看发声者。","jump dog+sound",16,"The rabbit made a short hop.|Did you hear the dog bark?");
  lookup('english.yilin-seven-lower-distinct-place-gloss',"借英文单元词表区别首都与宫殿对应的地点层次","D","capital/palace","a ~city~","a royal ~building~","首都","宫殿","首都是城市层级，宫殿是建筑物。","town+star day:hall",17,"London is the capital of the United Kingdom.|The palace is an old royal building.");
  lookup('english.yilin-seven-lower-distinct-unit-entry',"按英文单元词表区分同一拼写的房间和学习动作","D","study · n./study · v.","in my ~study~","I ~study~ art.","书房","学习","前一处可作房间名称，后一处带有学习对象。","room:book+desk room:art",18,"My books are in the study.|I study art on Friday.");
  lookup('english.yilin-seven-upper-distinct-index-money',"查英语词表时核对相近货币名的字母与单位","D","pound/penny","~£1~","~1p~","一英镑","一便士","两词首字母相同，需要把金额符号和完整拼写一起核对。","coin+@£1 coin+@1p",19,"This coin is worth one pound.|That coin is worth one penny.");
  lookup('english.yilin-seven-upper-distinct-index-variant',"在英语字母词表核对英美拼写变体与共同含义","D","colour/color","~UK~ spelling","~US~ spelling","颜色，英式","颜色，美式","这两个变体表达相同含义，英式写法多一个 u。","~uk ~us",20,"In Britain, colour is often spelt C O L O U R.|In the United States, color is spelt C O L O R.");
  lookup('english.keep-british-and-american-spelling-consistent-in-a-text',"核对词义后按读者和文本约定选用英美拼写","D","centre/center","Use ~British~ style.","Use ~US~ style.","英式写法","美式写法","按任务约定全篇保持同一拼写体系。","~ukTown ~usTown",21,"Centre. C E N T R E.|Center. C E N T E R.");
  lookup('english.kepu8-lower-choose-disaster-word-from-defining-clue',"利用英语释义中的关键特征选择灾害名称","D","flood/earthquake","~water~ covers land","the ground ~shakes~","洪水","地震","抓住英文释义中的水覆盖陆地和地面震动两种不同特征。","rain:road+water ~shake",22,"The flood covered the fields.|The ground shook during an earthquake.");
  lookup('english.kepu8-lower-credit-for-reliability',"从英语词条读懂履约语境中的 credit","D","credit · trust/credit · praise","give ~time to pay~","~praise~ the team","信用赊购","肯定功劳","付款履约和表扬贡献对应不同义项。","money+clock star+class",23,"We bought the books on credit.|Give the team credit for their work.");
  lookup('english.sh8-appendix-select-refuse-remind-or-require-by-context',"按上下文核对近形条目 refuse、remind 与 require","D","refuse/require","say ~no~","say it is ~needed~","拒绝","要求","refuse 表示不接受，require 提出要求，另有 remind 表示提醒。","talk+cross note+ok",24,"I refuse to go.|They require a ticket.");
  lookup('english.yilin-eight-lower-check-prefix',"在英文词条中分清查看网页和借出图书","D","check out a site/check out a book","~web~ page","~library~ loan","查看网页","借出一本书","读完短语后还要看对象是网站还是图书。","screen+glass books:book",25,"Check out this site.|Check out a book from the library.");
  lookup('english.yilin-eight-lower-office-meaning',"从 patient 的相邻义项中区分人物和品质","D","patient · n./patient · adj.","a ~patient~ here","Be ~patient~.","病人","有耐心的","冠词和系动词可以帮忙选词性。","child+vet clock+calm",26,"A patient is waiting here.|Please be patient.");
  lookup('english.yilin-eight-upper-distinct-alphabetical-action',"从英语字母词表查找由基础词构成的固定表达","D","keep/keep in touch","~hold on to~ it","~stay connected~","保留","保持联系","从 keep 进入词表，继续读完整表达再下判断。","palm+letter friends+phone",27,"May I keep the card?|Let’s keep in touch.");
  lookup('english.yilin-eight-upper-distinct-danger-expression',"给英文野生动物词条区分面临危险与具有危险性","D","in danger/dangerous","~at risk~","~can cause~ harm","面临危险","具有危险性","辨清动物自己受到威胁，还是可能给别的对象带来威胁。","~swimmer ~hazard",28,"This fish is in danger.|A storm can be dangerous.");
  lookup('english.yilin-eight-upper-distinct-news-lexicon',"用英语事件词表辨认场景中的声音和动作","D","bang/wave","a loud ~noise~","~move~ a hand","砰的一声","挥手","本例前一个词记录声音，后一个词描述动作。","~noise wave",29,"I heard a loud bang.|I saw Jo wave.");
  lookup('english.yilin-eight-upper-distinct-us-school-word',"根据英语词表的变体标记区分校内英美用词","D","rubber/eraser","~UK~ school word","~US~ school word","英式，橡皮","美式，橡皮","词表中的地域标记要和学校用品场景一起看。","~ukRubber ~usRubber",30,"Can I borrow a rubber?|May I use your eraser?");
  lookup('english.fltrp-nine-upper-distinct-hero-entry',"在英语词典例句中区别公众英雄与个人榜样","D","public hero/my hero","a ~town~ award","~my~ role model","公众英雄","个人榜样","同一个 hero 的指代由评价者和语境确定。","stage:medal child+heart",31,"The town gave its hero an award.|To me, my dad is a hero.");
  lookup('english.lujiao-pep-wusi-nine-whole-distinct-site-words',"依据英文场所定义选用遗址和出生地等词","D","ruins/birthplace","~remains~ of walls","where Lee was ~born~","遗址残迹","出生地","遗留的墙体和出生事件分别指向场所的不同含义。","~wall baby+home",32,"These are the ruins of a wall.|This town is Lee’s birthplace.");
  lookup('english.sflep-nine-upper-infer-a-maker-term-from-a-spoken-demonstration',"从英语手作讲解前后的用途说明听出陌生词的意义","D","clip/thread","~hold~ sheets","~join~ with stitches","夹子","线","根据手作用途中固定纸张和缝合材料的不同动作推断。","~bookClip ~needle",33,"A clip holds my papers together.|The thread joins the pieces.");
  lookup('english.shanghai-wusi-nine-upper-distinct-mark',"根据英文民俗与校园语境判断同一词的不同含义","D","fair · n./fair · adj.","a spring ~fair~","a ~fair~ rule","集市","公平的","民俗活动的名称与校园规则的性质由句位区分。","day:store ~scales",34,"We went to the spring fair.|The rule is fair for everyone.");
  lookup('english.she54-nine-lower-exchange-word-context',"用英文释义把课余时间与国际交流活动分开归类","D","free time/exchange visit","~after~ homework","~partner school~","闲暇时间","校际交流访问","一个词条指可自由安排的时间，一个指与伙伴学校交流的活动。","chess+clock school*2",35,"I play chess in my free time.|We went on an exchange visit.");
  Object.assign(photos,{
    space:r(4,j=>at(-34+23*j,0,prop.bean,.58))+dimension(-32,-11,19),
    straight:r(4,j=>at(-34+23*j,-11,prop.bean,.55)+at(-34+23*j,10,prop.bean,.55)),
    angle:figure(prop.photo,at(0,0,prop.photo,.84,32)),
    alternate:at(-23,0,prop.book,.75)+at(19,0,prop.fork,.86),
    schoolRiver:at(-23,-4,prop.school,.76)+draw('M-40 21Q-20 12 6 14T34-19','#388faa',5),
    light:figure(prop.phone,prop.fade),apps:figure(prop.screen,prop.off),
    kitchen:figure(prop.tool,prop.bowl),
    before:figure(prop.coat,prop.shirt)
  });
  const headline=(id,title,type,tag,a,z,g,m,why,layout,k)=>{
    const clues=[a,z],correct=(k+z.length)%2,opts=two(correct,g,m);
    add(id,title,'点题头换标题，点画面遮住其中一条。只看一句时哪个标题说得通？展开全文后是否仍然合适？',[
      C('小标题',opts,k%2),C('阅读范围',['只看甲','只看乙','全文'],2),C('细节',['先读','标出依据'])],
      (j,part,h,show)=>{
        const on=i=>part===2||i===part,fit=j===correct,photos=pictures(layout);
        const svg=tap(0,1-j,b(5,5,350,32,show?fit?jade:rust:navy,8)+
          d(27,21,12,paper)+at(27,21,prop.loop,.47)+caption(txt(192,26,opts[j],301,paper,15)))+
          r(2,i=>{
            const x=91+i*178;
            const visible=on(i),col=visible?jade:blue;
            return tap(1,visible?1-i:2,card(x-84,42,168,116,visible?paper:'#e0e9ed',grey)+
              (visible?frame(x,79,photos[i],!!h,.83)+caption(lines(x,136,h||show?focus(clues[i]):clean(clues[i]),157,ink,13.5)):
                r(5,n=>l(x-65,68+16*n,x+65,68+16*n,'#b1c9cc',7))+d(x,106,20,paper)+t(x,112,'＋',blue,21))+
              d(x-65,59,12,col)+t(x-65,63,i?'乙':'甲',paper,12));
          })+['只看甲','只看乙','全文'].map((s,i)=>action(1,i,62+118*i,179,111,s,part===i)).join('');
        const words=clues.filter((_,i)=>on(i)).map(clean).join(' ');
        const proof=(fit?'标题概括了两条材料。':'再读两条。可用 '+g+'。')+why;
        return [svg,words,tag+' · 当前标题 '+opts[j]+'。'+(part===2?'对照甲乙两条。':'另一条被遮住了。'),proof];
      },'核对标题范围',1);
  };
  headline('english.gist-evidence-across-sentences',"从多句共同信息选择英文主旨","H","日常行动","We ~walk~ to school.","We ~cycle~ home.","Travelling without a car","Our walk to school","标题要兼顾去学校和回家两种交通方式。","day:child+school road:bike+home",0);
  headline('english.match-an-eating-texts-main-idea-with-the-paragraph-evidence',"读英文短文时配对分段主旨和直接细节","H","种植段落","Leave ~space~ between seeds.","Keep each row ~straight~.","Planning seed rows","Harvest day","种子间隔和行的方向共同说明如何规划种植排列。","~space ~straight",1);
  headline('english.sh9-ideas-match-an-english-subheading-to-a-group-creativity-paragraph',"用段落中心策略配对英语创造力文章小标题","H","创意活动","Try a ~new angle~.","Imagine a ~different ending~.","Thinking in new ways","One story ending","两个例子共同说明怎样改变思考角度。","~angle ~alternate",2);
  headline('english.hometown-paragraph-align-overview-and-details',"围绕家乡介绍的主句选出一致的地点和体验细节","H","家乡","The ~river~ runs past our school.","We ~row~ there on Sundays.","Life by our river","My school building","there 回指河边，地点和体验都围绕河。","~schoolRiver sea:boat+oar",3);
  headline('english.beijing-six-upper-find-the-right-safety-heading-to-get-help',"用英语安全页小标题查找拒绝与求助信息","H","同伴提示页","Say ~no~ to pressure.","~Ask a trusted adult~ for help.","Speaking up and getting help","Keeping a secret","拒绝和求助均要能从标题中找到。","talk+cross elder+ask",4);
  headline('english.beijing-four-lower-sort-festival-poster-notes-by-their-question',"按英语节日海报的小标题分开食物、日期和活动","H","节日海报","~On 6 May~ we serve fruit.","~After lunch~ we play games.","Festival day programme","Only the food","食物、日期和活动都属于当天安排。","apple+@6_May rice+chess",5);
  headline('english.beijing-six-lower-choose-the-source-heading-to-find-an-answer',"在英语科普短文中按问题挑选要读的小标题","H","动物科普","The owl has ~large eyes~.","It can see in ~dim light~.","How do owls see at night?","What do owls eat?","选能用眼睛和微光两条信息回答的问题。","day:owl dusk:owl",6);
  headline('english.beijing-six-lower-link-different-ending-words-to-one-repeated-call',"从英语歌谣的反复倡议归纳两种行动的共同目标","H","校园倡议","~Reuse~ a clean bag.","~Mend~ an old toy.","Making things last","Buying more bags","重复利用和维修都能延长物品的使用时间。","bag+loop doll+tool",7);
  headline('english.fltrp-wusi-six-lower-distinct-camp-headings',"为英文周末营地折页中的生活安排匹配问题标题","H","周末营地","We ~sleep~ in tents.","~Breakfast~ is in the hall.","How do we live at camp?","Where is the bus stop?","住宿和早餐共同构成营地生活安排。","dusk:tent hall+rice",8);
  headline('english.she54-six-upper-distinct-travel-post-theme',"根据英语旅行帖中的多项活动概括旅行主题","H","旅行帖","We ~climbed~ a hill.","We ~walked~ by a lake.","Exploring outdoors","Just one climb","在户外探索能涵盖登山和湖边散步。","day:mountain lake:child",9);
  headline('english.fltrp-seven-upper-distinct-broadcast-topic',"从英语节目开场的提问确定要讨论的问题","H","节目开场","Why do ~birds move~ each year?","How do they ~find their way~?","Bird journeys","Bird colours","两条开场问题都在追问鸟类迁移。","sky:bird*2 bird+map",10);
  headline('english.fltrp-wusi-seven-lower-distinct-heading-scope',"按手机用户的目的为英语段落选择小标题","H","手机指南","Turn down the ~brightness~.","Close ~unused apps~.","Saving phone power","Taking good photos","两条建议都服务于节电目标。","~light ~apps",11);
  headline('english.fltrp-wusi-seven-lower-distinct-listicle-future',"把英文未来烹饪设想写成有小标题与解释的清单短文","H","未来厨房","A timer could ~watch the soup~.","A robot might ~mix the dough~.","New kitchen helpers","Cooking in the past","两条例子都用设想语气介绍未来工具。","soup+clock ~kitchen",12);
  headline('english.she54-seven-upper-distinct-job-topic-sentence',"给英文职业介绍写能统领细节的主题句","H","职业介绍","A guide ~plans the route~.","A guide ~explains each stop~.","What a guide does","Buying a map","职业说明需要包括行前计划和现场讲解。","map+pen sign+talk",13);
  headline('english.she54-seven-upper-distinct-support-table',"按说明小标题分类细节并另列使用利弊","H","工具说明","A map ~helps us find places~.","An old map ~can mislead~ us.","Uses and limits of maps","Maps never fail","把好处和局限都放进概括，避免绝对判断。","map+flagPin map+ask",14);
  headline('english.yilin-seven-lower-distinct-paragraph-match',"为英语工艺文章段落匹配能涵盖细节的小标题","H","手工艺","~Fold~ the square twice.","~Open~ it to reveal a pattern.","Making a paper pattern","Buying square paper","折叠和展开形成一项完整的制作活动。","desk:fold desk:pattern",15);
  headline('english.fltrp-eight-lower-distinct-seasonal-idea',"从英语节气短文概括生活作用与文化意义","H","节气短文","It helped farmers ~plan their work~.","Today people also ~share stories~.","Farm life and tradition","Only a weather report","生活安排和文化传承是两个不同方面。","day:wheat+note room:family+book",16);
  headline('english.fltrp-wusi-eight-upper-distinct-headline-function',"为英文智能服装段落选择概括功能的小标题","H","智能衣物","The coat ~changes colour~.","It ~lights up~ in the dark.","What this coat can do","Choosing a size","概括衣服的两项功能，尺码没有提到。","~before dusk:shine,0,0,1.32+coat,0,0,.94",17);
  headline('english.sflep-eight-upper-distinguish-podcast-focus-from-an-opening-hook',"从英语播客的开场话题和后续例子听出本期重点","H","播客","Today we explore ~city sounds~.","Listen to the ~buses and bells~.","Sounds in a city","A guide to buses","开场确定声音主题，后面的车声与钟声都是例子。","town+sound bus+bell",18);
  headline('english.sh8-wildlife-edit-a-blog-by-finding-the-information-under-the-heading-a-reader-will-use',"按英文读者问题检查博客小标题和图注的位置","H","图文博客","How can I ~reach the tower~?","The photo ~shows the bus stop~.","Getting to the tower","A history of towers","图注服务于读者的到达问题，应放在交通说明附近。","tower+ask ~stop",19);
  headline('english.sort-english-brochure-notes-under-cause-sign-or-action-headings',"按英文小标题分放原因、表现和行动","H","环保提示","~Heavy rain~ flooded the path.","Now ~use the upper path~.","What happened and what to do","Today's lunch","第一句含原因和表现，第二句给出行动。","rain:water fork+up",20);
  headline('english.yilin-eight-lower-paragraph-job',"为英文志愿报道配段落主旨并改正错误细节","H","志愿报道","~Three pupils~ sorted books.","They ~helped readers~ find them.","Three pupils help readers","Thirty pupils sell books","同时核对人数、行动和服务对象，标题不能自行改数字。","family+book books:friends+right",21);
  headline('english.yilin-eight-upper-distinct-biography-outline',"用英文段意表把人物经历和贡献分层概括","H","人物经历","She ~studied design~ at school.","She later ~made a town map~.","From study to public service","Her first lesson only","先交代学习经历，再说后来完成的贡献。","room:art town+map",22);
  headline('english.yilin-eight-upper-distinct-event-captions',"用英语图片说明和段落大意还原亲历事件的顺序","H","游览图注","~First~ we crossed a stream.","~Then~ we reached a hill.","From stream to hill","From hill to stream","读时间信号，把标题中的地点顺序对回图注。","sea:bridge day:mountain",23);
  headline('english.change-topic-clues',"从前后两种生活场景归纳英语主题词","H","今昔生活","We ~wrote letters~ years ago.","We ~send messages~ now.","How we stay in touch","Letters only","前后两种场景都在说如何联系。","desk:letter desk:message",24);
  headline('english.fltrp-nine-upper-distinct-youth-thread',"用英语青年寄语中的共同对象核对主旨","H","青年寄语","~Young people~, keep asking.","~Young people~, share your ideas.","Advice for young people","Instructions for drivers","反复出现的受众是核对标题的直接线索。","child+ask family+idea",25);
  headline('english.fltrp-wusi-nine-distinct-advice-heading',"给英文建议短文的两个小标题各配一个行动例证","H","学习建议","~Prepare~ by listing questions.","~Review~ by checking your notes.","Before and after a lesson","Only taking notes","列问题属于准备，检查笔记属于复习。","note+ask note+ok",26);
  headline('english.pep-nine-upper-distinct-heading-scope',"给英文体育说明段选择覆盖整段的小标题","H","运动说明","~Warm up~ before the game.","~Cool down~ afterwards.","Before and after the game","The final score","两个动作分处比赛前后，材料没有比分。","day:move+ball day:child+clock",27);
  headline('english.she54-nine-lower-guidebook-cover',"按英语指南的共同主题选择页名与封面标题","H","校园指南","A page shows ~library hours~.","Another lists ~club rooms~.","A guide to our school","The library timetable","封面标题需要涵盖两个内页的共同主题。","books:clock school+door",28);
  headline('english.yilin-nine-upper-distinct-two-lives-theme',"用两段英文人物经历共同支持一个中心句","H","人物故事","Jo ~asked a friend~ for help.","Lee ~learned from a partner~.","Learning with others","Working alone","两次经历的人物虽不同，都借助了伙伴的帮助。","friends+ask friends+book",29);
  return labs;
})();
