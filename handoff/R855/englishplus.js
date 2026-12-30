// Each activity has its own classroom example. It does not read quiz responses.
const englishPlusLabs=(()=>{
  const {labs,lab,choose:C,range:R,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,
    rect:b,dot:d,line:l,path:p,txt:t,place:at,repeat:r,tap,grip,chip,tree,person,card}=projectLabKit('english-plus');
  const fit=(x,y,text,width,color=ink,size=17)=>{
    const units=Array.from(text).reduce((sum,c)=>sum+(/[^\x00-\x7F]/.test(c)?1:/[mwMW%]/.test(c)?.91:/[ ilt'I.]/.test(c)?.34:.61),0);
    return t(x,y,text,color,Math.min(size,width/Math.max(1,units)));
  };
  const add=(id,title,model,question,controls,check,draw)=>{
    if(!id||labs[id])throw Error('English route '+id);
    lab(id,title,'en-'+model,question,controls,check,draw);
  };
  const tab=(items,on,slot,y=25)=>items.map((a,i)=>{
    const w=344/items.length,x=8+i*w,sel=i===on;
    return tap(slot,i,b(x+2,y-15,w-4,30,sel?ink:paper,9,sel?ink:'#c0dcd8')+
      fit(x+w/2,y+5,a,w-12,sel?ivory:ink,14));
  }).join('');
  const badge=(x,y,w,label,color=jade)=>b(x-w/2,y-12,w,24,color,12)+fit(x,y+5,label,w-10,paper,13);
  const mark=(x,y,good)=>d(x,y,10,good?jade:coral)+p(good?'M'+(x-5)+' '+y+'l3 3 6-7':'M'+(x-4)+' '+(y-4)+'l8 8m0-8-8 8','none',paper,2);
  const past=[
    "english.jieli5b-weekend-choose-a-base-verb-after-did-and-a-past-verb-after-the-answer-subject", // 0
    "english.choose-simple-past-and-present-for-the-same-persons-then-now-comparison", // 1
    "english.timeline-past", // 2
    "english.fltrp-eight-upper-distinct-past-detail", // 3
    "english.jieli5b-photo-complete-a-past-caption-when-the-subject-switches-from-i-to-we", // 4
    "english.jieli5b-photo-label-which-people-were-in-the-past-photo-before-describing-them", // 5
    "english.beijing-six-lower-date-the-action-when-the-past-form-looks-the-same", // 6
    "english.beijing-six-lower-report-the-action-after-the-guess", // 7
    "english.describe-a-past-scene-with-was-were-or-there-was-were", // 8
    "english.fj6b-past-p3", // 9
    "english.fj6b-past-p34", // 10
    "english.fj6b-past-p76", // 11
    "english.fltrp-wusi-six-lower-distinct-museum-past", // 12
    "english.fltrp-wusi-six-lower-distinct-park-report", // 13
    "english.fltrp-wusi-six-lower-distinct-rescue-recount", // 14
    "english.jieli6a-choose-a-complete-maze-path-after-can-or-a-past-time", // 15
    "english.jieli6a-choose-the-past-action-that-explains-a-story-clue", // 16
    "english.jieli6a-keep-both-actions-in-the-past-in-a-picture-trip-account", // 17
    "english.jieli6b-past-p56", // 18
    "english.jieli6b-past-p60", // 19
    "english.jieli6b-trip-p45", // 20
    "english.pep-six-upper-original-did-short-answer", // 21
    "english.pep-six-upper-original-past-event-verb", // 22
    "english.use-a-past-form-or-did-to-talk-about-completed-events", // 23
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/326", // 24
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/330", // 25
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/334", // 26
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/337", // 27
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/339", // 28
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/341", // 29
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/343", // 30
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/346", // 31
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/347", // 32
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/349", // 33
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/350", // 34
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/351", // 35
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/354", // 36
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/357", // 37
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/360", // 38
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/361", // 39
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/362", // 40
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/365", // 41
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/366", // 42
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/370", // 43
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/371", // 44
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/372", // 45
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/375", // 46
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/378", // 47
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/382", // 48
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/385", // 49
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/394", // 50
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/395", // 51
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/396", // 52
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/397", // 53
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/406", // 54
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/407", // 55
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/408", // 56
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/410", // 57
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/415", // 58
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/419", // 59
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/421", // 60
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/422", // 61
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/423", // 62
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/426", // 63
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/427", // 64
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/429", // 65
    "english.use-a-past-form-or-did-to-talk-about-completed-events@english/en-comp-2025/430", // 66
    "english.fltrp-seven-lower-distinct-did-answer", // 67
    "english.fltrp-seven-lower-distinct-dual-past", // 68
    "english.fltrp-seven-lower-distinct-past-be", // 69
    "english.fltrp-seven-lower-distinct-past-endings", // 70
    "english.fltrp-wusi-seven-upper-distinct-historical-past", // 71
    "english.past-tense-form-after-did-in-a-story", // 72
    "english.pep-seven-lower-distinct-irregular-verbs", // 73
    "english.pep-seven-lower-distinct-past-ending", // 74
    "english.pep-seven-lower-distinct-past-question", // 75
    "english.she54-seven-lower-distinct-diary-tense", // 76
    "english.yilin-seven-lower-distinct-be-or-did", // 77
    "english.yilin-seven-lower-distinct-camp-recount", // 78
    "english.yilin-seven-lower-distinct-novelist-interview", // 79
    "english.yilin-seven-lower-distinct-past-spelling", // 80
    "english.kepu8-lower-cost-and-choose-past", // 81
    "english.kepu8-lower-past-read-pronunciation", // 82
    "english.sh8-appendix-past-and-participle-irregular-table-columns", // 83
  ];
  const three=[
    "english.irregular-verb-forms-in-three-positions", // 0
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/325", // 1
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/327", // 2
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/328", // 3
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/329", // 4
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/331", // 5
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/332", // 6
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/333", // 7
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/335", // 8
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/340", // 9
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/342", // 10
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/344", // 11
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/345", // 12
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/352", // 13
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/353", // 14
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/355", // 15
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/358", // 16
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/359", // 17
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/363", // 18
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/364", // 19
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/367", // 20
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/368", // 21
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/369", // 22
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/373", // 23
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/374", // 24
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/376", // 25
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/377", // 26
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/379", // 27
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/381", // 28
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/384", // 29
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/386", // 30
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/388", // 31
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/391", // 32
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/392", // 33
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/393", // 34
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/398", // 35
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/399", // 36
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/400", // 37
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/402", // 38
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/403", // 39
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/404", // 40
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/405", // 41
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/413", // 42
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/414", // 43
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/416", // 44
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/417", // 45
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/418", // 46
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/424", // 47
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/425", // 48
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/356", // 49
    "english.irregular-verb-forms-in-three-positions@english/en-comp-2025/420", // 50
  ];
  const now=[
    "english.progressive-in-progress", // 0
    "english.use-present-progressive-for-a-confirmed-future-arrangement", // 1
    "english.yilin-seven-upper-distinct-continuous-order", // 2
    "english.jieli4-now-answer-animal-action-separately-from-size-or-appearance", // 3
    "english.jieli4-reference-separate-visible-objects-from-an-activity-in-a-picture-word-set", // 4
    "english.jieli4-revision-report-different-current-actions-for-groups-in-one-place", // 5
    "english.jieli4-revision-separate-what-a-character-wants-from-what-is-now-happening", // 6
    "english.pep-four-lower-original-farm-actor", // 7
    "english.pep-four-lower-original-usually-and-now", // 8
    "english.pep-four-upper-original-now-usually", // 9
    "english.ask-about-actions-in-a-travel-photo", // 10
    "english.habit-today-action-contrast", // 11
    "english.jieli5a-festival-answer-a-present-action-question-from-a-written-phone-transcript", // 12
    "english.jieli5a-life-describe-two-simultaneous-local-activities-without-generalizing", // 13
    "english.jieli5a-life-match-a-short-answer-to-the-subject-and-auxiliary-of-a-question", // 14
    "english.jieli5b-hobby-keep-a-stated-hobby-separate-from-the-task-happening-now", // 15
    "english.pep5b11-shift-p64", // 16
    "english.yilin-5u-tidy-visit", // 17
    "english.progressive-in-progress@english/en-comp-2025/475", // 18
    "english.habit-today-action-contrast@english/en-comp-2025/647", // 19
    "english.fltrp-wusi-six-lower-distinct-fashion-questions", // 20
    "english.fltrp-wusi-six-lower-distinct-time-signals", // 21
    "english.jieli6b-look-p27", // 22
    "english.now-or-time-to", // 23
    "english.she54-six-upper-distinct-phone-now", // 24
    "english.ask-and-confirm-which-action-is-happening-now", // 25
    "english.fltrp-seven-upper-distinct-current-denial", // 26
    "english.pep-seven-lower-distinct-action-form", // 27
    "english.yilin-seven-lower-distinct-home-photo", // 28
  ];
  const plan=[
    "english.future-plan-time-and-confirmed-conditions", // 0
    "english.jieli5b-plans-use-to-after-the-intended-action-under-going-to-learn", // 1
    "english.be-going-to-plans", // 2
    "english.fltrp-seven-upper-distinct-plan-reply", // 3
    "english.yilin-seven-lower-distinct-planned-future", // 4
    "english.fj6b-bye-p62", // 5
    "english.fj6b-gift-p24", // 6
    "english.fltrp-wusi-six-lower-distinct-correct-plan", // 7
    "english.fltrp-wusi-six-lower-distinct-future-order", // 8
    "english.fltrp-wusi-six-lower-distinct-holiday-intention", // 9
    "english.jieli6a-turn-an-accepted-weekend-idea-into-a-going-to-report", // 10
    "english.she54-six-upper-distinct-travel-plan-subject", // 11
    "english.use-will-questions-and-short-replies-to-confirm-a-plan", // 12
    "english.will-or-going-to-by-evidence-and-decision-time", // 13
    "english.fltrp-seven-upper-distinct-future-negation", // 14
    "english.fltrp-wusi-seven-upper-distinct-plan-or-forecast", // 15
    "english.fltrp-eight-lower-distinct-future-career", // 16
    "english.fltrp-eight-upper-distinct-future-class", // 17
    "english.match-a-future-scene-drawing-to-the-prediction-its-visible-details-support", // 18
    "english.fltrp-wusi-nine-distinct-future-clues", // 19
    "english.travel-statement-separates-arrangement-from-prediction", // 20
  ];
  const tense=[
    "english.jieli5b-review-select-three-distinct-time-cues-for-routine-a-past-exception-and-a-plan", // 0
    "english.choose-english-travel-tense-by-the-time-anchor", // 1
    "english.beijing-four-upper-farm-diary-frequency", // 2
    "english.beijing-five-lower-keep-a-past-sighting-apart-from-the-present-search", // 3
    "english.beijing-five-upper-separate-last-and-next-family-trips", // 4
    "english.jieli5a-rev2-contrast-an-action-in-progress-with-a-stated-future-plan", // 5
    "english.pep5b11-day-p31", // 6
    "english.yilin-5l-fridge-check", // 7
    "english.butterfly-position-change", // 8
    "english.fltrp-wusi-six-upper-distinct-lunch", // 9
    "english.height-then-now", // 10
    "english.jieli6a-keep-last-weeks-role-cards-apart-from-todays-update", // 11
    "english.jieli6b-gift-p51", // 12
    "english.pep-six-upper-original-last-weekend", // 13
    "english.distinguish-a-usual-celebration-from-this-years-plan", // 14
    "english.fltrp-wusi-seven-upper-distinct-mixed-tenses", // 15
    "english.keep-a-single-meal-entry-separate-from-a-usual-meal-in-english", // 16
    "english.yilin-seven-upper-distinct-school-day-mail", // 17
    "english.fltrp-nine-upper-distinct-plastic-past", // 18
  ];
  const compare=[
    "english.superlative-comparison-group", // 0
    "english.fltrp-seven-lower-distinct-river-comparison", // 1
    "english.kepu8-lower-choose-an-adverb-by-the-scale-of-comparison", // 2
    "english.fltrp-wusi-nine-distinct-even-more", // 3
    "english.beijing-five-lower-preserve-one-of-and-the-place-boundary-in-a-city-caption", // 4
    "english.comparison-adjective-than", // 5
    "english.fltrp-wusi-six-lower-distinct-ball-comparison", // 6
    "english.fltrp-wusi-six-lower-distinct-sports-range", // 7
    "english.fltrp-wusi-six-lower-distinct-sports-superlative", // 8
    "english.pep-six-lower-reading-weight-order", // 9
    "english.fltrp-seven-lower-distinct-adverb-degree", // 10
    "english.fltrp-seven-lower-distinct-equal-degree", // 11
    "english.fltrp-seven-lower-distinct-unequal-degree", // 12
    "english.fltrp-wusi-seven-upper-distinct-gradual-change", // 13
    "english.she54-seven-upper-distinct-film-comparison", // 14
    "english.comparison-as-as-matched-criterion", // 15
    "english.fltrp-wusi-eight-upper-distinct-compare-options", // 16
    "english.form-english-comparatives-and-superlatives-from-the-base-word", // 17
    "english.kepu8-lower-irregular-adverb-scale", // 18
    "english.kepu8-lower-twice-as-far", // 19
    "english.paired-comparatives-track-two-changes", // 20
    "english.pep-eight-upper-distinct-comparison-axis", // 21
    "english.pep-eight-upper-distinct-superlative-measure", // 22
    "english.yilin-eight-upper-distinct-adjective-degree", // 23
    "english.yilin-eight-upper-distinct-comparison-frame", // 24
    "english.yilin-eight-upper-distinct-friend-comparison", // 25
    "english.yilin-eight-upper-distinct-negative-equality", // 26
    "english.form-english-comparatives-and-superlatives-from-the-base-word@english/en-comp-2025/441", // 27
    "english.fltrp-nine-upper-distinct-paired-comparison", // 28
    "english.fltrp-nine-upper-distinct-scale-ratio", // 29
    "english.fltrp-wusi-nine-distinct-linked-change", // 30
    "english.sflep-nine-lower-bound-a-superlative-by-personal-experience", // 31
  ];

  // Supplied verb inventories, with new, short examples and a freely movable
  // position marker. Give homographs a single tile, while retaining all roles.
  const triads=`
drive drove driven|Mia|a van|开车
awake awoke awoken|The bells|the guests|唤醒
bear bore borne|The beams|a load|承受|承重用 borne，说某人出生常用 was born。
beat beat beaten|We|a strong team|战胜
become became become|The room|a studio|变成
bleed bled bled|My knee||流血
blow blew blown|The wind|the door shut|吹
break broke broken|I|a plate|打破
build built built|We|a hut|搭建
choose chose chosen|She|a seat|选择
cost cost cost|The trip|a lot|花费
deal dealt dealt|We|with delays|处理
dig dug dug|They|a pond|挖
fall fell fallen|A leaf|into the pond|落下
feed fed fed|We|the ducks|喂
fight fought fought|We|for the title|争夺
forget forgot forgotten|I|my keys|忘记
freeze froze frozen|The lake|over|结冰
grow grew grown|My plants|quickly|生长
hang hung hung|I|a poster|挂起|这里说的是悬挂物品。
hide hid hidden|I|a coin|藏起
hit hit hit|The ball|the post|击中
hold held held|The jar|six shells|容纳
lay laid laid|I|a mat down|放下|lay 后面有放下的物品 a mat。
lead led led|He|our group|带领
leave left left|We|the camp|离开
lend lent lent|He|me a hat|借给
lie lay lain|The cat|in the sun|躺|这里的 lie 是躺卧，lay 是它的过去式。
lose lost lost|I|my wallet|丢失
mean meant meant|A red flag|danger|表示
mistake mistook mistaken|I|a coat for a bag|认错
pay paid paid|We|the fee|付款
ride rode ridden|They|a horse|骑
ring rang rung|The bell|twice|响
rise rose risen|The river|a little|升高
send sent sent|I|a card|寄出
set set set|He|the alarm|设置
shake shook shaken|I|the box|摇动
shine shone shone|The sun|brightly|发光|这里说的是太阳发光。
shoot shot shot|They|a short film|拍摄
show showed shown|She|us a map|展示
shut shut shut|He|the gate|关上
spend spent spent|We|a day here|度过
spread spread spread|I|a rug out|铺开
steal stole stolen|The crow|a ring|偷走
stick stuck stuck|I|a label on it|粘贴
sweep swept swept|They|the yard|打扫
throw threw thrown|She|a ball|投掷
understand understood understood|I|the rules|理解
find found found|We|a clue|找到
take took taken|We|a photo|拍摄`.trim().split('\n');
  const pairs=`
begin began|the race|开始
bring brought|a kite|带来
buy bought|some rice|购买
catch caught|a ball|接住
come came|home|回家
cut cut|the paper|剪开
do did|the dishes|洗碗
draw drew|a tree|画
drink drank|some milk|喝
drive drove|to town|开车
eat ate|a pear|吃
feel felt|happy|感到
fly flew|a kite|放飞
get got|a prize|得到
give gave|a talk|演讲
go went|to the zoo|去
have had|a picnic|野餐
hear heard|a noise|听到
hurt hurt|my knee|弄伤
keep kept|a diary|记日记
know knew|the answer|知道
learn learned|a song|学会|learnt 也可以作过去式。
let let|the dog in|让
make made|a boat|制作
meet met|my team|见面
run ran|a mile|跑步
say said|hello|说
see saw|a rainbow|看见
sell sold|a bike|卖
sing sang|a song|唱
sit sat|by the fire|坐
sleep slept|well|睡觉
speak spoke|to a guest|交谈
stand stood|in line|站立
swim swam|in the sea|游泳
teach taught|a class|授课
tell told|a story|讲述
think thought|about it|思考
wake woke|up early|醒来
wear wore|a scarf|穿戴
win won|a race|赢得
write wrote|a note|书写`.trim().split('\n');
  function wordBench(id,row,isThree=true,start=1){
    const [forms,who,tail,gloss,note='']=row.split('|'),words=forms.split(' '),base=words[0];
    const have=/^(We|I|They|My plants|The bells|The beams)$/.test(who)?'have':'has';
    const captions=isThree?['可能发生','昨天的事','截至现在']:['Did 提问','昨天的事','否定记录'];
    const roles=isThree?['原形','过去式','过去分词']:['原形','过去式','原形'];
    const inventory=[...new Set(words)];
    const tiles=inventory.length===1?['同一拼写','需要变形']:inventory;
    const first=isThree?[who+' may',who,who+' '+have]:['Did you',who,who+' didn’t'];
    add(id,base+' · '+gloss+'，把词形送到句中','verb-rail',
      '点选上方语境，沿着连线试填。留意谁已经表示了过去时间。'+(inventory.length===1?'同形词也有不同的语法作用。':''),
      [C('语境',captions,start),C(inventory.length===1?'和原形比':'试填',tiles)],'校对词形',([stage,choice],shown)=>{
        const wanted=words[stage]||base,mono=inventory.length===1;
        const candidate=mono?(choice?'…':base):tiles[choice],ok=candidate===wanted;
        const cue=stage===1?'Yesterday':stage===2&&isThree?'So far':stage===0&&isThree?'Maybe':'Yesterday';
        const prefix=first[stage],end=stage===0&&!isThree?'?':'.';
        const rest=stage===0&&!isThree?tail.replace('my ','your '):tail;
        const line=word=>[prefix,word,rest].filter(Boolean).join(' ')+end;
        const clue=stage===1?'yesterday 指明过去时间，这里的肯定句直接用过去式。':
          isThree?(stage===2?have+' 与过去分词一起表示截至现在的情况。':'may 后用动词原形。'):
          (stage===0?'Did 在句首表示过去，主要动词用原形。':'didn’t 已表示过去和否定，后面用原形。');
        const mode=shown?(ok?jade:coral):blue;
        const x=8+(stage+.5)*344/3;
        const y=168,xx=8+(choice+.5)*344/tiles.length;
        const picture=b(0,0,360,200,'#edf5f2',0)+tab(captions,stage,0)+
          l(x,41,x,51,teal)+d(x,51,3,jade)+card(10,52,340,81)+
          badge(64,71,91,cue,blue)+fit(180,76,shown?roles[stage]:'试填',108,mode,14)+
          (shown?mark(323,71,ok):'')+
          fit(180,112,line(candidate),316,ink,20)+
          p('M'+xx+' 155 Q'+xx+' 144 180 141L180 130','none',mode,2)+d(180,130,4,mode)+
          tab(tiles,choice,1,y);
        return [picture,cue+' · '+gloss+'　'+line(candidate)+'（试填）',
          (ok?'对了。':'再核对。')+line(wanted)+' '+clue+' '+roles[stage]+'是 '+wanted+'。'+note];
      });
  }
  if(triads.length!==three.length||pairs.length!==42)throw Error('Verb inventory');
  triads.forEach((row,i)=>wordBench(three[i],row));
  pairs.forEach((row,i)=>wordBench(past[i+25],row.replace('|','|I|'),false,0));
  wordBench(past[6],'put put|I|my coat away|收起',false);
  wordBench(past[68],'learn learned|I|a poem|学习|learnt 也可以表示同一件过去的事。比较 put 的原形和过去式，拼写都为 put。',false);
  wordBench(past[11],'come came|I|back early|回来',false);
  wordBench(past[83],triads[9],true,2);

  // A film strip, with separate action and time controls. Scenes are constructed
  // from SVG parts so the still frames, plural subjects and props agree.
  const art={
    bike:['ride a bike','rides a bike','is riding a bike','rode a bike','骑车'],
    read:['read a book','reads a book','is reading a book','read a book','读书'],
    water:['water the plants','waters the plants','is watering the plants','watered the plants','浇水'],
    ball:['play football','plays football','is playing football','played football','踢球'],
    fly:['fly a kite','flies a kite','is flying a kite','flew a kite','放风筝'],
    run:['run','runs','is running','ran','跑步'],
    walk:['walk','walks','is walking','walked','步行'],
    photo:['take photos','takes photos','is taking photos','took photos','拍照'],
    eat:['eat an apple','eats an apple','is eating an apple','ate an apple','吃苹果'],
    draw:['draw a tree','draws a tree','is drawing a tree','drew a tree','画树'],
    sit:['sit by the lake','sits by the lake','is sitting by the lake','sat by the lake','坐在湖边'],
    wear:['wear a scarf','wears a scarf','is wearing a scarf','wore a scarf','戴围巾'],
    dance:['dance','dances','is dancing','danced','跳舞'],
    jump:['jump','jumps','is jumping','jumped','跳起']
  };
  function backdrop(warm=false){
    return b(0,0,360,200,warm?'#fee2bd':'#d8f2fc',0)+d(283,33,21,warm?'#f5a050':'#ffd06a')+
      [48,190,301].map((x,i)=>at(x,27+9*i,d(0,0,12,paper)+d(13,3,9,paper)+b(-18,1,45,11,paper,6),.7)).join('')+
      p('M0 72L39 31 58 44 102 24 135 64 190 40 227 62 270 36 312 70 360 44V110H0Z','#9fcaca')+
      p('M0 72Q69 60 110 74Q161 47 211 78Q260 66 360 60V130H0Z','#66a694')+
      p('M0 80Q114 73 196 83Q282 92 360 75V130H0Z','#8dd4dd')+
      r(18,i=>l(5+(67*i)%313,85+i*7%28,20+(67*i)%313,85+i*7%28,'#d7f4ed',1.5))+
      p('M0 101Q61 85 131 109Q280 102 360 88V154H0Z','#a2c97e')+
      p('M0 117Q177 110 360 119V156H0Z','#e8cd99')+l(0,139,360,139,ivory,2,'20 9')+
      [16,50,300,332,352].map((x,i)=>tree(x,111-i%2*7,1.1+i%3*.34)).join('')+
      r(17,i=>p('M'+(i*71%349)+' '+(101+i%5*2)+'l-3-4 4 3 2-6','none',jade,1.4));
  }
  const fruit=(x,y)=>at(x,y,d(-3,0,6,'#de5933')+d(3,0,6,'#d7403b')+l(0,-6,1,-11,ink)+p('M1-9Q7-17 10-10Q8-6 1-9',jade));
  function actor(x,y,action,phase,i=0,scale=1){
    const angle=phase*Math.PI/4,sw=Math.sin(angle),z=Math.cos(angle);
    const skin=i?'#c37549':'#eeaf78',coat=i?'#206797':'#c14d31';
    const bike=action==='bike',seated=action==='sit'||action==='read',active=['walk','run','ball','dance'].includes(action);
    const front=action==='run'||action==='ball'?17:10;
    let art='',extra='',arms=[],left=0,top=seated?6:bike?-4:action==='jump'?-22*Math.abs(sw):0;
    const limb=(a,b,c,e,f,g,color,width=5)=>p('M'+a+' '+b+'L'+c+' '+e+' '+f+' '+g,'none',color,width);
    if(bike){
      const wheel=(cx)=>d(cx,-14,14,'#e2eeea88',ink,3)+r(5,j=>at(cx,-14,l(0,-12,0,12,teal,1),1,phase*45+36*j));
      art+=wheel(-15)+wheel(24)+p('M-15-14L-4-34 6-14H-15M6-14L17-34H-4M24-14L14-44H20','none',jade,3)+
        l(-9,-35,0,-35,ink,4)+d(6,-14,5,paper,teal);
      arms=[[8,-45,18,-44],[8,-48,20,-44]];
    }else if(seated)art+=b(-21,-24,39,5,ochre)+l(-18,-22,-18,0,ink,4)+l(10,-22,10,0,ink,4);
    else if(action==='fly'){
      const kiteX=49+sw*10;
      arms=[[10,-32,20,-44],[-9,-32,-6,-24]];
      extra+=p('M20 -44Q52-58 '+kiteX+' -91','none',ink,1)+at(kiteX,-91,
        p('M0-13L12-1 0 18-12-1Z',gold,ink,1)+p('M0-13V18L12-1Z',coral)+l(-12,-1,12,-1,paper,1.2)+
        p('M0 18q9 5 5 13t7 7','none',coral,1.8),1,14*sw);
    }else if(action==='ball'){
      const bx=28+phase*2.4;
      extra+=at(bx,-9-Math.max(0,sw)*9,d(0,0,9,paper,ink,1.5)+p('M0-4L4-1 3 4-3 4-4-1Z',ink)+r(5,j=>at(0,0,l(0,-3,0,-9,ink,1),1,72*j)),1,phase*35);
    }else if(action==='photo'){
      arms=[[11,-46,15,-56],[1,-41,11,-54]];
      extra+=b(9,-62,20,13,ink,2)+d(21,-55,5,teal,paper)+b(11,-65,7,4,ink,2)+
        (phase%3===0?p('M32-56L40-61V-49Z',ivory):'');
    }else if(action==='read'){
      arms=[[8,-28,21,-34],[-4,-30,5,-35]];
      extra+=p('M-1-44L11-39 26-47 25-31 12-25 1-29Z',ivory,jade,2)+l(11,-38,12,-25,jade,1);
    }else if(action==='water'){
      arms=[[5,-36,15,-33],[11,-41,21,-34]];
      extra+=at(23,-31,b(-9,-6,18,14,blue,4)+p('M7 1L19-10 22-8 8 6Z',blue)+d(-4,-6,6,'none',blue,2),1,18)+
        r(4,j=>d(44+j*2,-32+(phase*3+j*5)%15,1.65,blue))+
        p('M39-12H62L58 0H43Z',ochre)+l(50,-13,50,-29,jade)+p('M50-20Q33-18 38-26Q45-27 50-20M50-20Q54-34 62-27Q62-21 50-20',jade);
    }else if(action==='eat'){
      arms=[[-6,-33,1,-26],[12,-40,15,-46+6*sw]];
      extra+=fruit(15,-47+sw*6);
    }else if(action==='draw'){
      arms=[[-8,-32,-4,-29],[10,-32,27,-42+8*sw]];
      extra+=l(28,0,44,-63,ochre,4)+l(52,0,44,-63,ochre,4)+b(26,-56,34,37,ivory,2,ochre,1.4)+
        tree(44,-24,.65)+l(19,-37+8*sw,34,-47+8*sw,ink,2);
    }else if(action==='dance'||action==='jump')arms=[[-16,-39,-20,-57+8*sw],[16,-43,19,-58-8*sw]];
    for(const side of [-1,1]){
      const foot=bike?[6+8*sw*side,-14+8*z*side]:seated?[18+side*4,-2]:[side*(active?sw*front:7),-2+Math.min(0,active?z*side*8:top)];
      const knee=bike?[11+8*sw*side,-23]:seated?[15,-21]:[foot[0]/2+(active?6:0),-15+top];
      art+=limb(0,top-26,...knee,...foot,side===1?ink:blue,6)+l(...foot,foot[0]+4,foot[1],ink,4);
    }
    art+=at(left,top,b(-9,-48,18,24,coat,7)+b(-6,-52,10,7,skin)+d(2,-58,11,skin)+
      p('M-9-54Q-16-72 3-71Q13-71 14-62L4-63-4-59-6-53Z',ink)+d(8,-58,1.45,ink)+
      (i?d(-9,-62,6,ink):p('M-9-65Q-1-79 12-65V-63H18V-61H-9Z',gold))+
      (action==='wear'?p('M-10-50H11V-43H2L-4-26-11-28-5-43H-10Z',gold):''));
    if(!arms.length)arms=[[-9,-34,active?sw*14:-8,-24],[9,-34,active?-sw*14:9,-23]];
    arms.forEach(([u,v,h,k],j)=>{art+=limb(j?5:-5,top-42,u,v,h,k,skin,4)+l(j?5:-5,top-42,u,v,coat,6)+d(h,k,2.8,skin)});
    return at(x,y,b(-24,-3,53,7,'#41462c28',6)+art+extra,scale);
  }
  const lower=s=>s==='I'?s:s.toLowerCase();
  const plural=s=>['We','They','You'].includes(s);
  const be=(s,past=false)=>past?(plural(s)?'were':'was'):plural(s)?'are':s==='I'?'am':'is';
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  const subj=['She','They','I'];
  const simple=(s,a)=>art[a][plural(s)||s==='I'?0:1];
  const moving=a=>art[a][2].slice(3);
  const actions=(s,a,n)=>actor(plural(s)?88+n*6:125+n*10,132,a,n,0,plural(s)?.9:1)+
    (plural(s)?actor(188+n*6,132,a,n,1,.95):'');
  const subtitle=(a,c)=>b(0,148,360,52,ink,0)+fit(180,169,a,338,paper,18)+fit(180,190,c,337,'#ffe0a3',14);
  const frameControl=()=>R('逐帧',0,8,3,'帧');
  const tenseRows=[
    ['Yesterday','昨天','过去'],['Every day','每天','习惯'],['Now','此刻','正在进行'],['Tomorrow','明天','计划']
  ];
  function pluralObjects(text,many){
    if(!many)return text;
    return text.replace('a bike','bikes').replace('a kite','kites').replace('a tree','trees').replace('a book','books').replace('a scarf','scarves');
  }
  function film(id,seq,times,title,question,first=0,ask=false,initial=0){
    const cues=times.map(k=>tenseRows[k][0]);
    const slots=times.map(k=>tenseRows[k][1]);
    const labels=['陈述','提问'];
    add(id,title,'film',question+' 拖动时间轴或点选时间词，再逐帧观察。',[
      R('时间轴',1,times.length,first+1),C('主语',subj,initial),C('表达',labels,+ask),frameControl()
    ],'查看时间线索',([k,h,q,n])=>{
      const idx=k-1,time=times[idx],when=tenseRows[time][0].toLowerCase(),a=seq[idx],s=subj[h];
      const [root,,,old,meaning]=art[a],vb=be(s),suffix=' '+when+(q?'?':'.');
      const prog=moving(a),regular=s==='She'?'does':'do';
      const pred=[old,simple(s,a),vb+' '+prog,vb+' going to '+root][time];
      const aux=['did',regular,vb,vb][time];
      const statement=s+' '+pred+suffix;
      const query=cap(aux)+' '+lower(s)+' '+[root,root,prog,'going to '+root][time]+suffix;
      const sentence=pluralObjects(q?query:statement,plural(s));
      const hint=[q?'Did + 主语 + 原形':'主语 + 过去式',q?cap(regular)+' + 主语 + 原形':'主语 + '+(s==='She'?'第三人称单数形式':'动词原形'),
        q?cap(vb)+' + 主语 + 动词-ing':'主语 + '+vb+' + 动词-ing',q?cap(vb)+' + 主语 + going to + 原形':'主语 + '+vb+' going to + 原形'][time];
      const step=284/(times.length-1);
      const rail=l(38,23,322,23,ink,2)+r(cues.length,j=>{
        const x=38+j*step;
        return tap(0,j+1,d(x,23,7,paper,jade,2)+b(x-34,31,68,22,idx===j?ink:paper,8)+fit(x,46,cues[j],62,idx===j?paper:jade,13));
      })+grip(38+idx*step,23,0,step);
      const illustration=backdrop(time===0)+actions(s,a,n)+rail+subtitle(sentence,hint);
      const read=a==='read'?' 这里 read 读 '+(time===0&&!q?'/red/':'/riːd/')+'。':'';
      return [illustration,slots[idx]+' · '+meaning+'　'+sentence,
        when+' 提示'+tenseRows[time][2]+'。'+hint+'。'+(q?'问句开头的 '+cap(aux)+' 与主语 '+s+'、时间线索配合。':'比较相邻画格，先判断时间，再选动词。')+read];
    });
  }
  const travel=[0,1,2,3],habit=[1,2],then=[0,1];
  [
    [past[0],['walk','bike'],then,'昨天是怎样出门的？','切换陈述与问句，看 did 和 rode 各在哪里。',0,true],
    [past[1],['walk','run'],then,'她以前和现在的运动','保持人物不变，比较过去的运动和每天的习惯。'],
    [past[2],['fly','run','read'],[0,1,2],'在日历上定位过去的事','找昨天的动作，改成提问，再切回陈述。'],
    [past[7],['dance','dance'],[2,0],'猜一猜，再报告动作','先看正在发生的动作，切到昨天，再替她转述。',0,true],
    [past[9],['walk','photo'],[0,2],'旅行相册中的两次记录','先问昨天是不是步行，再换成照片中正在做的事。',0,true],
    [past[12],['bike','walk'],then,'核实出行 · 骑车还是步行','昨天的骑行用哪一个过去式？用问句检查。',0,true],
    [past[15],['fly','fly'],then,'沿着助动词找原形','问句中的 did 和 can 都要搭配原形。对照放风筝的两个句式。',0,true],
    [past[18],['ball','run'],then,'活动记录 · 确认昨天的运动','先问同伴昨天的活动，再把答复记成陈述。',0,true],
    [past[22],['run','run'],then,'跑步成绩单上的动词','跑步动作相同，昨天和每天的表达哪里不同？'],
    [past[23],['eat','eat'],then,'把过去式问句还原为陈述','用同一件事比较 did 和 ate。',0,true],
    [past[72],['draw','draw'],then,'问画作 · did 后写什么','从画树的记录找到过去时间由谁表达。',0,true],
    [past[82],['read','read'],then,'同样写 read，该怎么读？','选 I，比较昨天和每天，再把昨天的句子改成问句。',0,false,2],
    [now[0],['bike','ball'],habit,'看画面说正在发生的事','观察足球与人物的位置，找出此刻的动作。',1],
    [now[9],['run','walk'],habit,'每天跑步，眼下呢？','在两个时间词间切换，观察动词和步幅的变化。',1],
    [now[11],['read','draw'],habit,'每天读书的人，正在做什么？','看清书和画板，选 now，再和 every day 比较。',1],
    [now[16],['run','ball'],habit,'球场边的日常记录','分开说每天的锻炼和眼前的活动。',1],
    [now[18],['sit','fly'],habit,'眼前的放风筝动作','看风筝的线连着谁，再说出正在进行的动作。',1],
    [now[19],['water','read'],habit,'养花日记 · 习惯与此刻','她每天给花浇水，图上此刻在做什么？',1],
    [now[8],['water','photo'],habit,'农场来信 · 照料与记录','区分每天的农活与当前记录农场的动作。',1],
    [now[20],['wear','wear'],habit,'围巾穿搭 · 如何提问','同一条围巾，问平时与现在穿戴的方式有什么不同？',1,true],
    [now[21],['wear','wear'],habit,'是平时戴，还是此刻戴？','围巾没有改变，找出让动词形式发生变化的时间词。'],
    [tense[0],['bike','walk','run','bike'],travel,'出行日志 · 四个时间点','分开昨天的例外、平日的习惯、眼下动作和明天的计划。'],
    [tense[1],['walk','bike','run'],[0,2,3],'转述行程 · 过去、现在、将来','沿着出行时间移动，把同行者的活动改成一句问话。'],
    [tense[2],['water','read'],habit,'农场日记 · 眼下在做什么','记录每天浇水和眼前读书的两幅图。'],
    [tense[4],['bike','walk'],[0,3],'全家出游 · 上次和下次','把全家的上一次出行和下一次打算分开说。',0,false,1],
    [tense[5],['photo','fly'],[2,3],'正在拍摄和下一步打算','她正在拍照，下一步打算做什么？'],
    [tense[6],['read','run'],[2,3],'假日活动 · 阅读和运动','哪些词告诉你动作还在计划中？'],
    [tense[9],['eat','eat'],[1,2],'午餐习惯与眼前所见','同样在吃苹果，时间词如何改变这里的动词？'],
    [tense[13],['ball','walk'],[1,0],'追问同伴 · 平日和过去','把每天和昨天的活动都改成问句。比较句首两个词。',0,true],
    [tense[14],['dance','fly'],[1,3],'庆祝活动 · 习惯和打算','比较每天跳舞和明天放风筝的两句回复。'],
    [tense[15],['walk','bike'],[0,3],'昨天和明天的追问','两次出行，何时用 Did？何时把 be 提到主语前？',0,true],
    [tense[16],['eat','eat'],[1,0],'吃过的与经常吃的','从 eat 和 ate 找出一次记录与日常习惯。',1,false,2],
    [tense[17],['run','photo'],[1,3],'活动邮件 · 每天和明天','区分平日和一次具体的校园活动安排。'],
    [plan[2],['read','fly'],[2,3],'说明已有打算','把眼下的阅读和明天的计划分开。',1],
    [plan[9],['draw','ball'],[2,3],'假日计划和主语配合','先选明天，把 She 换成 They，比较 be 的形式。',1],
    [plan[11],['walk','bike'],[2,3],'向同伴转述骑行计划','在 She、They 和 I 之间切换，找出谁在变化。',1],
  ].forEach(row=>film(...row));
  // Ask a partner. The film remains fixed while the proposed caption changes.
  const types=['动作已完成','正在做','计划做','将会做'];
  function interview(id,title,prompt,kind,a,b2,start=0,wrong=0){
    const humans=['Mia','Ben','Mia and Ben'];
    const pronouns=['she','he','they'];
    const plans=kind>1;
    add(id,title,'interview',prompt+' 换一位主角，或切换问题，比较简答。',[
      C('主角',humans,start),C('画面',[art[a][4],art[b2][4]]),C('问的是',[art[a][4],art[b2][4]],wrong),frameControl()
    ],'核对人物和动作',([h,view,item,n],shown)=>{
      const actual=view?b2:a,proposed=item?b2:a,ok=view===item,who=humans[h];
      const s=pronouns[h],vb=h===2?'are':'is',aux=['did',vb,vb,'will'][kind];
      const form=(action)=>[art[action][0],moving(action),'going to '+art[action][0],art[action][0]][kind];
      const question=pluralObjects(cap(aux)+' '+who+' '+form(proposed)+'?',h===2);
      const deny=aux==='will'?'won’t':aux+'n’t';
      const answer=(ok?'Yes, ':'No, ')+s+' '+(ok?aux:deny)+'.';
      const fact=(kind===0?art[actual][3]:aux+' '+form(actual));
      const sentence=pluralObjects(who+' '+fact+'.',h===2);
      const scene=backdrop(kind===0)+(h===2?actions('They',actual,n):actor(130+8*n,130,actual,n,h))+
        badge(66,22,113,who,blue)+badge(296,22,107,plans?'计划图 · 明天':kind===0?'昨天的照片':'实况 · 现在',jade)+
        tap(2,1-item,b(12,146,336,49,ink,10)+fit(180,166,question,326,paper,17)+
          fit(180,186,shown?answer:'点对话框换一个问题',318,gold,15))+(shown?mark(31,183,ok):'');
      return [scene,who+' · '+types[kind]+' · '+art[actual][4]+'。 '+question,
        answer+' '+sentence+' 用 '+s+' 指代 '+who+'。简答里的 '+(ok?aux:deny)+' 照应句首的 '+cap(aux)+'。'];
    });
  }
  [
    [past[21],'节日照片 · 谁真的跳舞了？','照片记录的是跳舞或拍照中的一项。',0,'dance','photo',2,1],
    [past[67],'运动会 · 听清问的是谁','昨天的照片里有一个人还是两个人？',0,'run','jump',2],
    [past[75],'过去的活动 · 短答接力','用昨天的记录核对问题，回答时保留正确的助动词。',0,'draw','read',0,1],
    [now[2],'动作确认 · 从陈述到提问','用照片中的主角和动作还原陈述，核对问句里 be 的位置。',1,'dance','draw'],
    [now[7],'农场 · 谁在照料植物？','给照片中的人配一句现在进行时问话。',1,'water','photo',1],
    [now[10],'旅行相册 · 谁正在拍照？','照片说明和游客的问题是否一致？',1,'photo','sit',2,1],
    [now[12],'电话里的动作 · 还在放风筝吗？','来电人说画面中的事正在进行。替接电话的人确认。',1,'fly','dance'],
    [now[14],'谁在跑 · 单人与双人的回答','先问 Mia，再问两人，比较句首和简答中的 be。',1,'run','walk'],
    [now[22],'对照照片 · 同一组人换了动作','只切换画面，问句不变，回答怎样改变？',1,'ball','run',2],
    [now[24],'电话现场 · 一人还是两人？','对着实况替电话另一端的人确认正在进行的事。',1,'water','read',2],
    [now[25],'此刻动作 · 他们在画画吗？','用提问确认参与者和动作内容。',1,'draw','read',2],
    [now[26],'纠正画面描述 · 用否定简答','换成画面里没有的动作，先否定再说明实际动作。',1,'fly','run',0,1],
    [now[27],'把 be 和动词的 -ing 形式配好','切换主角，找出变的是 be 还是 running。',1,'run','dance',1],
    [now[28],'家庭相册 · 核对这一刻','现在的动作能支持这句照片说明吗？',1,'bike','walk',2,1],
    [plan[3],'明天的安排 · 换人再确认','计划图展示当事人已经选定的一项活动。',2,'fly','walk',2],
    [plan[4],'哪些安排不在计划中？','一人换成两人，注意否定简答里的 be。',2,'draw','read',0,1],
    [plan[7],'营地明日活动 · 纠正猜测','按计划图核对提问，试试用否定简答纠正。',3,'run','ball',2,1],
    [plan[8],'明天的问句 · will 站在哪儿？','用同一条计划比较问句、简答与完整说明的词序。',3,'photo','fly',1],
    [plan[12],'核对计划 · Will 开头怎么答？','提问并核实计划图中选定的活动。',3,'bike','walk',2],
    [plan[14],'will 或 won’t · 后面用什么？','提一个与计划不符的问题，核对否定简答与肯定句。',3,'water','read',0,1],
  ].forEach(row=>interview(...row));

  function portraits(id,title,prompt,start=0,initial=0){
    const gr=['I','We','She','They'];
    add(id,title,'photo',prompt+' 点选相框改变人物组合，比较动词。',[
      C('人物',gr,start),C('照片',['去年','现在'],initial),C('场所',['湖边','公园','学校'])
    ],'核对说明',([a,y,k])=>{
      const s=gr[a],where=['by the lake','in the park','at school'][k],many=plural(s);
      const verb=be(s,!y),when=y?'now':'last year';
      const scene=backdrop(!y)+(k===1?r(4,i=>tree(i*98+16,117,2)):k===2?
        b(30,46,300,63,'#ed9c75')+p('M18 46L180 10 342 46Z',coral)+
        r(9,j=>b(42+j*32,60,18,29,sky,1,ivory,2)): '')+
        actor(many?132:180,137,'walk',0,0,y?1.17:.94)+(many?actor(211,137,'walk',0,1,y?1.12:.89):'')+
        tap(0,(a+1)%4,b(10,8,340,135,'transparent',5,paper,6)+badge(55,29,72,when,blue))+
        subtitle(s+' '+verb+' '+where+' '+when+'.',s+'  →  '+verb);
      return [scene,s+' '+verb+' '+where+' '+when+'.',
        when+(y?' 给出现在的情况。':' 指向过去。')+s+' 用 '+verb+'。同一时间的 '+(many?'She':'They')+' 用 '+be(many?'She':'They',!y)+'。'];
    });
  }
  [
    [past[4],'旧照图注 · 我还是我们？','先选 I，再切换到合影中的 We。'],
    [past[5],'从合影裁出一个人','请为两个人写图注，再切到单人照片。',3],
    [past[69],'旧照片 · was 和 were','提问或简答时，也要用与人物和时间相配的 be。',2],
    [past[24],'过去的状态 · 看主语换动词','比较单个人和两个人各用哪一个 be。',1],
    [tense[11],'照片配对 · 过去与现在','同一个人，在两个时刻的介绍有什么不同？',2]
  ].forEach(row=>portraits(...row));

  // Compare only within an explicit set. Scores stay strictly ordered
  // in the superlative cases. Equality and reversed comparisons are separate.
  const measures={
    peaks:['Hill A','Hill B','Hill C','higher','highest','m',100,'山峰海拔'],
    race:['Mia','Ben','Kai','faster','fastest','m',5,'相同时间的跑步距离'],
    film:['Film A','Film B','Film C','longer','longest','min',10,'影片时长'],
    high:['Amy','Ben','Leo','taller','tallest','cm',5,'身高',110],
    bags:['Bag A','Bag B','Bag C','heavier','heaviest','kg',1,'背包质量'],
    price:['Kite A','Kite B','Kite C','more expensive','most expensive','元',2,'风筝价格'],
    bats:['Bat A','Bat B','Bat C','longer','longest','cm',10,'球棒长度'],
    sport:['Mia','Ben','Lee','better','best','pt',1,'同一轮投篮得分'],
    trees:['Tree A','Tree B','Tree C','taller','tallest','m',1,'树高'],
    warm:['Room A','Room B','Room C','hotter','hottest','°C',2,'室温',12]
  };
  function compareArt(kind,i,y,len){
    const tone=[jade,blue,ochre][i];
    const surface=b(75,y-13,193,27,'#e2f0ea',7)+b(75,y-13,len,27,i===1?'#b1d4f0':i===2?'#ffda9f':'#99dcca',7);
    const end=75+len;
    const box=kind==='race'?person(end,y+12,tone,.62):
      kind==='trees'?tree(end,y+12,.65):
      kind==='bags'?b(end-11,y-9,22,22,tone,5)+p('M'+(end-5)+' '+(y-9)+'q5-8 10 0','none',ink,2)+l(end-7,y+3,end+7,y+3,paper):
      kind==='peaks'?at(end,y,p('M-15 10L0-12 15 10Z',tone)+p('M-7-2L0-12 7-2 1-5-3-3Z',paper)):
      kind==='price'?at(end,y,p('M0-13L10-4 0 12-10-4Z',tone)+l(-10,-4,10,-4,paper,1)):
      kind==='high'?person(end,y+13,tone,.71):
      kind==='sport'?at(end,y,d(0,0,11,orange,ink)+l(-11,0,11,0,ink,1.1)+p('M0-11Q-10 0 0 11Q10 0 0-11','none',ink,1.1)):
      kind==='film'?at(end,y,b(-15,-10,30,20,tone,2)+p('M-4-6L6 0-4 6Z',ivory)):
      kind==='warm'?l(end,y-9,end,y+6,coral,5)+d(end,y+6,6,coral):
      l(end-16,y+8,end,y-8,ochre,6);
    return surface+box;
  }
  function rank(i,kind,title,mode=0){
    const spec=measures[kind],names=spec.slice(0,3),[adj,top,unit,mul,axis,offset=0]=spec.slice(3);
    const action=kind==='race'||kind==='sport';
    const predicate=action?(kind==='race'?'runs':'plays'):'is';
    const controls=[C('比较范围',['前两项','全部三项'],mode),R('第二项刻度',4,8,6),C('交换数据',['保持','对调前两项'])];
    add(compare[i],title,'rank','按'+axis+'比较。只选两项时试着交换数据，再加入第三项。哪一个词随范围变化？',controls,
      '对照范围和词形',([all,k,swap])=>{
        const scores=swap?[k,3,9]:[3,k,9],count=all?3:2,hi=all?2:1-swap;
        const diff=(k-3)*mul;
        const sentence=all?names[hi]+' '+predicate+' the '+top+' of the three.':
          names[hi]+' '+predicate+' '+adj+' than '+names[swap]+'.';
        const label=all?'三项中 · the '+top:'高出 '+diff+' '+unit+' · '+adj+' than';
        const picture=b(0,0,360,200,'#f1f8f5',0)+tab(['前两项','全部三项'],all,0,21)+
          r(3,j=>{
            const y=55+35*j,v=offset+scores[j]*mul;
            return '<g opacity="'+(j<count?1:.25)+'">'+fit(38,y+5,names[j],65,ink,14)+
              compareArt(kind,j,y,18*scores[j])+fit(312,y+5,v+' '+unit,72,j===hi?jade:ink,15)+'</g>';
          })+subtitle(sentence,label);
        return [picture,axis+' · '+scores.slice(0,count).map((v,j)=>names[j]+' '+(offset+v*mul)+' '+unit).join('，'),
          sentence+' '+(all?'比较全部三项，最高的一项是 '+names[hi]+'。':'只比前两项，than 前写数值较高的一项。')+
          (kind==='sport'?' well 的比较级和最高级为 better、best。':kind==='bags'?' heavy 先把词尾 y 变成 i。':'')];
      });
  }
  [
    [0,'trees','树高 · 最高的一棵在哪一组？',1],[1,'peaks','山峰海拔和比较范围',1],
    [2,'race','定时跑 · faster 或 fastest'],[5,'bats','两支球棒怎样比？'],
    [6,'bats','把球棒放回 than 的正确一侧'],[7,'race','体育小测 · 比两人还是全组'],
    [8,'sport','同轮投篮 · 比较全组的表现',1],[9,'bags','称重后交换两个背包的数据'],
    [10,'race','动作比较 · 谁跑得更快？'],[14,'film','放映表 · 差几分钟？'],
    [16,'price','给两只风筝换价签'],[17,'bags','从 heavy 变到 heaviest',1],
    [18,'sport','从 well 到 better 与 best'],[21,'sport','同一项投篮表现应怎样比？'],
    [22,'trees','给三棵树排身高',1],[23,'warm','温度记录 · hot 的词尾有什么变化？'],
    [24,'peaks','山峰资料 · 重选比较范围'],[27,'price','多音节词的比较 · 风筝价格',1]
  ].forEach(row=>rank(...row));
  const match=(i,title,kind='height')=>{
    const personMode=kind==='height',equal=kind!=='ratio'&&kind!=='area',area=kind==='area';
    const labels=personMode?['Mia','Ben']:area?['Park A','Park B']:['Amy','Ben'];
    const unit=personMode?'cm':area?'km²':'m';
    add(compare[i],title,'matching',equal?'点选要放在句首的人。拖动滑块，让两根标尺等高，再让其中一根低一格。':
      '确定比较基准。先调一份的大小，再改变倍数，检查句首和 as 后各写谁。',
      [R('基准',1,4,2),R(equal?'第二项差值':'倍数',equal?-2:2,equal?2:4,equal?0:2),C('先看',labels)],
      '验证方向',([step,k,h])=>{
        const first=personMode?140+step*5:step*10;
        const vals=[first,equal?first+k*5:first*k];
        const length=equal?vals.map(v=>(v-115)*1.45):[21,21*k];
        const factor=['','','twice','three times','four times'][k],smaller=vals[h]<vals[1-h];
        const sent=equal?labels[h]+' is '+(k===0?'as tall as ':smaller?'not as tall as ':'taller than ')+labels[1-h]+'.':
          h?area?'Park B is '+factor+' as large as Park A.':'Ben runs '+factor+' as far as Amy.':
          area?'Park A covers '+first+' km².':'Amy runs '+first+' m.';
        const art=b(0,0,360,200,sky,0)+
          (equal?l(50,115-length[0],302,115-length[0],teal,1.5,'5 3'):'')+
          r(2,j=>{
            const x=96+168*j;
            return tap(2,j,b(x-62,115-length[j],124,length[j],j?'#88bde1':'#97d6bc',5,j===h?ink:paper,j===h?2:1)+
              (equal?person(x-37,114,j?blue:jade,length[j]/43):r(j?k:1,k=>l(x-60,115-k*21,x+60,115-k*21,paper,2)))+
              badge(x+12,104-length[j],82,vals[j]+' '+unit,j?blue:jade)+t(x,136,labels[j]));
          })+subtitle(sent,equal?'以 115 cm 为图中基线':'一份为 '+first+' '+unit+' · 共 '+k+' 份');
        return [art,vals.map((v,j)=>labels[j]+' '+v+' '+unit).join('，')+'。 '+sent,
          equal?(k===0?'身高相同，用 as tall as。':labels[k>0?1:0]+' is taller than '+labels[k>0?0:1]+'. 反过来用 not as tall as。'):
          '第一项是基准，第二项是它的 '+k+' 倍。'+first+' × '+k+' = '+vals[1]+' '+unit+'。'];
      });
  };
  [[11,'同样高 · as tall as'],[12,'把不及改写成更高'],[15,'同一指标下能说相等吗？'],[19,'路程与 twice as far as','ratio'],
    [25,'朋友身高的相同与不同'],[26,'从 not as tall as 还原高低'],[29,'保护地面积 · 一份是谁？','area']].forEach(row=>match(...row));

  const diary=(index,title,events,scene)=>{
    const steps=['上午','午后','傍晚'];
    add(past[index],title,'diary','按时间先后翻看三格日记。点选用词，再核对讲述过去的动作时哪个地方要变。',
      [C('时段',steps),C('词形',['原形','过去式']),C('连接',['单句','连到上一格'])],
      '检查时间是否一致',([n,tense,combine],show)=>{
        const [root,old,rest]=events[n];
        const verb=tense?old:root;
        const joined=n&&combine;
        const lead=joined?'We '+events[n-1][1]+' '+events[n-1][2]+' and ':'We ';
        const line=lead+verb+' '+rest+'.';
        const correct=lead+old+' '+rest+'.';
        const display=show?correct:line;
        const picture=backdrop(n===2)+actions('They',scene[n],2+n*2)+
          tab(steps,n,0,21)+subtitle(display,show?'Yesterday · '+root+' → '+old:'试填 · Yesterday');
        return [picture,'昨天 · '+steps[n]+'　'+line+'（试填）',
          (root===old?'拼写相同，过去式 read 读 /red/。':tense?'时间一致。':'再核对。')+correct+' '+root+' 在这里用 '+old+'。'+(joined?'and 前后两个动词都表示已完成的动作。':'三个画格都记录昨天，时间从上午推进到傍晚。')];
      });
  };
  const route=[['ride','rode','bikes'],['walk','walked','by the lake'],['take','took','photos']];
  const camp=[['run','ran','to camp'],['sit','sat','by the lake'],['eat','ate','apples']];
  const artDay=[['draw','drew','trees'],['take','took','photos'],['read','read','books']];
  [
    [10,'返乡日记 · 连起回家的三件事',[['walk','walked','home'],['eat','ate','apples'],['dance','danced','together']],['walk','eat','dance']],
    [16,'跟上向导后的两件事',[['walk','walked','with our guide'],['sit','sat','down'],['eat','ate','apples']],['walk','sit','eat']],
    [17,'骑行图记 · 用 and 串起动作',route,['bike','walk','photo']],
    [19,'昨天的一天 · 从上午到傍晚',artDay,['draw','photo','read']],
    [20,'游湖日记 · 连着写三格',route,['bike','walk','photo']],
    [71,'旧城参观 · 核对动作词尾',[['walk','walked','into town'],['play','played','football'],['dance','danced','in the park']],['walk','ball','dance']],
    [73,'露营经历中的不规则动词',camp,['run','sit','eat']],
    [76,'观察手记 · 画下、拍下、读到',artDay,['draw','photo','read']],
    [78,'营地回忆 · 保留同一个过去时间',camp,['run','sit','eat']]
  ].forEach(row=>diary(...row));

  const spellWords=[['walk','ed',0],['dance','d',1],['stop','ped',2],['study','ied',3],['play','ed',0]];
  const spellRules=['直接加 ed','只加 d','双写后加 ed','把 y 改 i 加 ed'];
  function spelling(index,title,start){
    add(past[index],title,'word-ending','点一个原形，观察最后两个字母。试装词尾，比较 stop、study 和 play。',
      [C('原形',spellWords.map(z=>z[0]),start),C('方法',spellRules)],'拼出正确的过去式',([i,k],show)=>{
        const [base,ending,good]=spellWords[i],last=base.slice(-1);
        const root=k===3?base.slice(0,-1):base,suffix=['ed','d',last+'ed','ied'][k];
        const answer=(good===3?base.slice(0,-1):base)+ending;
        const why=['walk 和 play 直接加 ed。play 的 y 前是元音字母 a。','dance 的末尾已经是 e。','stop 是重读闭音节，末尾是短元音加单个辅音字母 p。','study 的 y 前是辅音字母 d。'][good];
        const picture=b(0,0,360,200,'#ecf6f3',0)+tab(spellWords.map(z=>z[0]),i,0,22)+
          r(base.length,j=>at(180+(j-(base.length-1)/2)*32,72,
            b(-14,-18,28,36,j>=base.length-2?gold:paper,6)+t(0,7,base[j],ink,21)))+
          p('M180 94v9m-4-4 4 4 4-4','none',jade,2)+
          b(48,110,155,40,ivory,8)+b(207,110,101,40,jade,8)+
          t(193,137,root,ink,22,'end')+t(217,137,suffix,paper,22,'start')+
          fit(180,181,show?'核对 · '+answer:'试装 · '+root+suffix,256,ink,19)+(show?mark(300,174,good===k):'');
        return [picture,base+' · '+spellRules[k]+'　'+root+suffix+'（试装）',
          (k===good?'拼对了。':'再核对。')+base+' → '+answer+'。'+why+spellRules[good]+'。'];
      });
  }
  spelling(70,'字母拼装 · 停下时多一个 p 吗？',2);
  spelling(74,'字母拼装 · play 和 study 的 y',3);
  spelling(80,'字母拼装 · 加 d 还是加 ed？',1);

  function cluePair(id,title,prompt,entries){
    add(id,title,'two-cues',prompt+' 点选情境后选择说法，换一个线索再试。',[
      C('情境',entries.map(row=>row[0])),C('说法',entries.map(row=>row[1]))
    ],'核对证据',([i,j],show)=>{
      const [cue,correct,action,example,why]=entries[i],candidate=entries[j][1];
      const art=backdrop(i===0)+actor(180,137,action,4)+tab(entries.map(row=>row[0]),i,0,24)+
        badge(73,75,119,cue,blue)+subtitle(show?example:candidate,show?'合适的例句 · '+correct:'试选 · '+cue)+
        (show?mark(325,123,i===j):'');
      return [art,cue+' · '+candidate+'（试选）',(i===j?'和线索吻合。':'检查线索。')+example+' '+why];
    });
  }
  [
    [past[3],'经历和具体时间 · 两轮追问','同一次骑行，先问经历，再问具体时间。',[
      ['有过这样的经历','Have you ever…?','bike','Have you ever ridden a bike?','问截至现在的经历，用 have 和过去分词 ridden。'],
      ['上周六','When did you…?','bike','When did you ride? Last Saturday.','追问明确发生的时间，用 did 和原形 ride。']]],
    [past[77],'过去的状态与过去的动作','比较湖边的状态和当时的动作。',[
      ['问所在位置','Was she…?','sit','Was she by the lake?','地点说明用 be，把 was 提到句首。'],
      ['问做过的事','Did she…?','read','Did she read a book?','普通动词的过去时提问用 did，后面的 read 读 /riːd/。']]],
    [past[81],'两列查词卡 · cost 和 choose','哪一个动词的过去式拼写不变？',[
      ['花费五元','cost → cost','read','The book cost five yuan.','这里说买书花了多少钱，cost 的过去式拼写不变。'],
      ['选了一本书','choose → chose','read','She chose a book.','选择的过去式为 chose。']]],
    [now[1],'明天也能用进行时吗？','判断说话人是在描述眼前，还是在说明已经确认的约定。',[
      ['今晚已约好','约定','dance','She is dancing with Jo at six tonight.','已确认时间和伙伴，进行时可以表达安排。'],
      ['现在的录像','实况','dance','She is dancing now.','now 指向此刻正在发生的动作。']]],
    [now[4],'图片词卡 · 物品与活动','同一幅图可以给物品命名，也能描述动作。',[
      ['给物品命名','a kite','fly','It is a kite.','a kite 指物品。'],['正在做什么','flying a kite','fly','She is flying a kite.','flying a kite 指活动。']]],
    [now[6],'愿望和正在做的动作','想做的事一定正在发生吗？',[
      ['希望稍后去做','wants to','fly','She wants to fly a kite.','wants to 表示愿望，画面是她的设想。'],
      ['此刻发生','is reading','read','She is reading a book.','is reading 表示正在读。']]],
    [now[15],'兴趣和实况','把长期兴趣和眼下行为放在不同的图注中。',[
      ['兴趣档案','likes drawing','draw','She likes drawing.','likes 说明喜好。'],['此刻照片','is reading','read','She is reading.','be 加动词的 -ing 形式说明当前动作。']]],
    [now[23],'钟声响时 · 已经开始了吗？','时间表要求做的事，和正在做的事相同吗？',[
      ['课表提示','It’s time to…','run','It’s time to run.','到了跑步的时间，这幅图表示安排。'],
      ['实况观察','is running','run','She is running.','眼下已经在跑步。']]],
    [plan[1],'计划学会一项技能','分清表示打算和表示学习技能的两处 to。',[
      ['先表明打算','going to learn','bike','She is going to learn to ride a bike.','going to 后接 learn 的原形。'],
      ['说学习内容','learn to ride','bike','She will learn to ride a bike.','learn to 后接要学的技能。']]],
    [plan[13],'临时决定与已有计划','用决定作出的时间作线索。',[
      ['此刻刚决定','I’ll…','walk','I’ll walk home.','刚作决定常用 will。'],
      ['早已打算','I’m going to…','walk','I’m going to walk home.','原有打算可以用 be going to 表达。']]],
    [plan[15],'节日节目单和个人猜测','节目表和观众说的话，依据一样吗？',[
      ['节目单 16:00','scheduled','dance','The dance starts at four.','时间来自节目表。'],
      ['观众的推测','I think…','dance','I think the dance will be fun.','I think 引出个人预测。']]],
    [plan[20],'旅行安排与预测','对照已经订妥的活动和个人猜想。',[
      ['已约好明早骑行','arrangement','bike','She is cycling with Jo tomorrow.','有事先的约定作依据。'],
      ['还在猜测','prediction','bike','I think she will enjoy the ride.','体验如何仍属于预测。']]],
    [tense[7],'每日准备与眼前食物','先找 usually 或 now，再想是在说什么。',[
      ['平时准备','usually packs','eat','She usually packs milk for lunch.','习惯准备的饮料不等于现在吃的东西。'],
      ['眼前可见','is eating','eat','She is eating an apple now.','is eating 表示眼前发生的事。']]],
    [tense[12],'制作与赠送','礼物已经送出去了吗？',[
      ['此刻在做','is drawing','draw','She is drawing a tree now.','现在进行时表明制作正在进行。'],
      ['稍后打算','is going to give','draw','She is going to give the picture to Jo.','赠送是接下来的计划。']]]
  ].forEach(row=>cluePair(...row));
  return labs;
})();
