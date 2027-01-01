// node tests/check_r872_ui.cjs <offline index.html or local service URL> [screenshot directory]
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=/^https?:/.test(process.argv[2])?new URL(process.argv[2]):pathToFileURL(process.argv[2]);

async function run(browser,width){
  const capture=width>1000&&process.argv[3],narrow=width<600;
  const p=await browser.newPage({offline:url.protocol==='file:',hasTouch:narrow,isMobile:narrow,
    reducedMotion:'reduce',viewport:{width,height:980},deviceScaleFactor:capture?1.5:1});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error'&&m.text().includes('<'))errors.push(m.text().slice(0,180))});
  p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==url.origin)errors.push(r.url())});
  p.setDefaultTimeout(45000);
  await p.goto(url.href,{timeout:90000});
  assert.deepEqual(errors,[]);
  const find=s=>p.locator(s);
  const open=async(course,example='')=>p.evaluate(([course,example])=>{
    history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step:0}));
    dispatchEvent(new PopStateEvent('popstate'));
  },[course,example]);
  async function shot(selector,name){
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' overflows');
    if(capture){
      await p.mouse.move(1,1);await p.evaluate(()=>document.activeElement.blur());
      await find(selector).first().screenshot({animations:'disabled',path:path.join(capture,name+'.png')});
    }
  }
  const visit=async id=>{
    const card=await p.evaluate(id=>{
      for(const d of [...studyData,...humanities,...extendedCourses]){
        const item=d.tasks[id]||d.more[id];
        if(item)return item.card||d.subject+'/资料/'+id;
      }
      throw Error('Unknown lesson '+id);
    },id);
    await open(card,id);
  };
  const lab='.lesson-rule > .topic-lab',active=find(lab).first(),stage=active.locator('.project-stage');
  const push=async name=>{
    const option=active.getByRole('button',{name,exact:true});
    if(narrow)await option.tap();else await option.click();
  };
  const change=async(n,k=0)=>active.locator('input').nth(k).evaluate((bar,value)=>{
    bar.value=value;bar.dispatchEvent(new Event('input',{bubbles:true}));
  },n);
  const check=async()=>active.locator('.project-check').click();
  const chooseDiagram=async(i,n)=>{
    const target=stage.locator('[data-tap="'+i+'"][data-value="'+n+'"]').first();
    if(narrow)await target.tap();else await target.click();
  };
  await visit('geography.alishan-belts');await change(50,0);await push('沿途观察');await shot(lab,'alishan-path');
  await visit('geography.asia-commentary-link');await change(85,0);await push('内流河');await shot(lab,'river-inland');
  await visit('geography.explain-seasonal-storage-and-release-in-the-liangzhu-water-system');await change(3,0);await push('入出过程');await shot(lab,'liangzhu-steps');
  await visit('geography.gded8-upper-roadlength');await change(70,0);await push('实地分段');await shot(lab,'hairpin-turns');
  await visit('geography.gded7-upper-seam');await change(60,0);await push('经线');await shot(lab,'spin-meridian');
  await visit('geography.mountain-strike');await change(90,0);await push('上到下');await shot(lab,'strike-north');
  await visit('geography.pearl-estuary-banks');await change(135,0);await shot(lab,'pearl-spin');
  await visit('geography.gded7-upper-equator');await change(-25,0);await shot(lab,'equator-sign');
  await visit('geography.xiang8-upper-yangtze-river-profile');await change(65,0);await push('看落差');await shot(lab,'height-river');
  await visit('geography.trace-a-cascade-along-a-river-instead-of-by-map-proximity');await change(60,0);await push('丙在支流');await shot(lab,'station-flow');
  await visit('geography.loess-river');await push('前后各一点');await shot(lab,'paired-gauges');
  await visit('geography.china-weather-and-geologic-hazard-cascade-mapping');await push('主沟上游');await push('沟谷来水');await shot(lab,'valley-after-rain');
  await visit('geography.ecosystem-indicator-bases');await push('草地样方');await change(9,0);await shot(lab,'grass-square');
  await visit('geography.gded7-upper-loss');await change(38,0);await push('相同');await shot(lab,'runoff-pair');
  await visit('geography.kubuqi-statistics');await change(4,0);await push('本年叠加');await shot(lab,'kubuqi-grid');
  await visit('geography.high-plateau-interior');await change(5,0);await shot(lab,'land-slice');
  await visit('geography.gded7-upper-social');await push('叠加');await change(10,0);await shot(lab,'density-rail');
  await visit('geography.humidity-versus-heat');await push('叠读');await push('乙地');await shot(lab,'overlap-zone');
  await visit('geography.regional-evidence-reclamation-turn');await change(3,0);await push('蓄水与候鸟');await shot(lab,'paddy-marsh');
  await visit('geography.gded7-upper-transform');await change(3,0);await shot(lab,'qiandeng-swipe');
  await visit('geography.gded8-upper-peak');await change(7,0);await push('四个月');await shot(lab,'stream-window');
  await visit('geography.gded8-upper-season');await change(7,0);await push('夏季');await shot(lab,'monsoon-part');
  await visit('geography.gded7-upper-climate');await change(16,0);await push('含强降雨');await shot(lab,'rainy-decade');
  await visit('geography.gded8-upper-nature');await change(6,0);await push('地形与水系');await shot(lab,'river-source-month');
  await visit('geography.city-services-coverage');await change(20,0);await push('东郊');await push('社区公园');await shot(lab,'local-reach');
  await visit('geography.desert-road-detour');await change(270,0);await shot(lab,'towns-distance');
  await visit('geography.gded8-upper-bend');await change(70,0);await push('河道与新线');await shot(lab,'shortcut-channel');
  await visit('geography.xiang8-upper-journey-stages');await change(20,0);await push('10:25');await shot(lab,'transfer-trains');
  await visit('geography.identify-usable-land-as-the-whole-in-a-land-use-composition');await push('可利用地');await shot(lab,'arable-total');
  await visit('geography.gded8-upper-imports');await change(72,0);await shot(lab,'sources-four');
  await visit('geography.sub-saharan-africa-export-mix-and-processing-value');await change(6,0);await push('产能与出货');await shot(lab,'export-price');
  await visit('geography.xiang8-upper-smart-factory');await change(45,0);await push('新单耗（%）');await shot(lab,'unit-twice');
  await visit('geography.xiang8-upper-compare-harvest-efficiency');await change(2.5,0);await shot(lab,'harvest-hours');
  await visit('geography.xiang8-upper-water-efficiency');await change(65,0);await push('面积和产量减半');await shot(lab,'land-water');
  await visit('geography.xiang8-upper-thermal-belt-location');await push('土壤与灌溉');await shot(lab,'crop-factors');
  await visit('geography.gded8-upper-regions');await push('叠加');await shot(lab,'field-grazing');
  await visit('english.sh9-ideas-use-context-and-direction-to-interpret-fill-displace-and-run-over');await change(85,0);await push('放入杯底');await push('句 3');await check();await shot(lab,'water-displace');
  await visit('english.fltrp-seven-lower-distinct-spicy-hot');await push('辣椒口感');await change(3,0);await push('句 2');await shot(lab,'hot-pepper');
  await visit('english.kepu8-lower-pound-money-or-mass');await push('秤面');await change(4,0);await push('句 2');await check();await shot(lab,'pounds-scale');
  await visit('english.jieli4-food-keep-an-unchanged-drink-with-its-new-temperature-word');await push('刚沏好');await change(3,0);await push('句 1');await shot(lab,'tea-temperature');
  await visit('english.and-or-choice-instructions');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await push('or');await shot(lab,'pack-ruler');
  await visit('english.compare-english-quantities-with-more-less-and-fewer');await push('饮料');await change(2,0);await push('增量');await push('句 3');await shot(lab,'fewer-cups');
  await visit('english.pep-seven-lower-distinct-too-much');await push('瓶子');await change(8,0);await push('句 2');await shot(lab,'many-bottles');
  await visit('english.jieli5b-lex-label-a-photo-that-shows-snow-without-counting-it-as-a-snowman');await push('雪人');await change(5,0);await push('句 2');await shot(lab,'snow-layer');
  await visit('english.beijing-four-lower-choose-wh-ph-or-ck-to-finish-known-words');await push('一只白鲸');await push('wh');await check();await shot(lab,'whale-cluster');
  await visit('english.beijing-four-upper-separate-final-er-from-er-inside');await push('词中有 er');await change(2,0);await check();await shot(lab,'fern-sister');
  await visit('english.jieli6b-sound-p6');await push('绵羊里的 sh');await push('sh');await shot(lab,'cheese-sheep');
  await visit('english.bnu-nine-upper-choose-where-or-which-by-the-gap-after-a-place');await push('参观对象');await change(2,0);await push('看结构');await check();await shot(lab,'visit-which');
  await visit('english.fltrp-wusi-seven-upper-distinct-money-perspective');await push('你有尺');await change(4,0);await push('句 2');await shot(lab,'ruler-lend');
  await visit('english.yilin-seven-upper-distinct-price-verbs');await push('书的价钱');await change(30,0);await push('句 3');await shot(lab,'paid-book');
  await visit('english.bnu-nine-upper-infer-budget-from-the-order-of-saving-actions');await push('购物后');await change(10,0);await change(18,1);await push('句 2');await shot(lab,'plan-receipts');
  await visit('english.lujiao-pep-wusi-nine-whole-distinct-borrow');await push('演出时借用');await change(5,0);await push('句 1');await shot(lab,'prop-hat');
  await visit('english.fltrp-eight-upper-distinct-block-entry');await push('风后倒树');await change(6,0);await push('句 2');await shot(lab,'blocked-street');
  await visit('english.fltrp-seven-upper-distinct-pick-context');await push('落地');await change(4,0);await push('句 2');await shot(lab,'fallen-apple');
  await visit('english.jieli4-vocab-distinguish-climb-from-get-down-in-a-model-scene');await push('梯顶');await change(2,0);await push('句 2');await shot(lab,'climb-rungs');
  await visit('english.jieli5b-direct-over-and-fence-in-a-paper-model-caption');await push('飞行路线');await change(7,0);await push('句 2');await shot(lab,'fence-flight');
  await visit('english.fj6b-body-p17');await push('圆圈乙');await push('My knee hurts.');await push('显示');await shot(lab,'joint-words');
  await visit('english.fltrp-wusi-six-lower-distinct-stripes-without');await change(3,0);await push('句 1');await shot(lab,'tail-scan');
  await visit('english.fltrp-wusi-six-lower-distinct-wear-or-put');await change(2,0);await push('句 1');await shot(lab,'coat-action');
  await visit('english.jieli4-vocab-match-football-and-basketball-to-their-different-sport-scenes');await push('弧线入筐');await change(8,0);await push('句 2');await shot(lab,'arc-toss');
  await visit('english.jieli5b-direct-yesterday-and-last-in-dated-and-final-position-uses');await change(13,0);await push('前七天');await push('句 2');await shot(lab,'relative-week');
  await visit('english.jieli4-vocab-identify-an-aunt-or-uncle-from-the-family-relationship');await push('妈妈一侧');await push('展开');await push('句 1');await shot(lab,'relatives-two');
  await visit('english.she54-seven-lower-distinct-polite-comparison');await push('三人');await push('Jo');await push('句 2');await shot(lab,'polite-range');
  await visit('english.she54-nine-lower-height-vocabulary');await push('山脚');await change(3,0);await push('句 2');await shot(lab,'hill-basis');
  await visit('english.pep5b11-meaning-p19');await push('落叶动作');await change(3,0);await push('句 1');await shot(lab,'leaf-season');
  await visit('english.sense-verbs-see-look-hear-listen-for-task');await push('眼睛');await push('主动关注');await change(3,0);await push('句 2');await shot(lab,'bird-intent');
  await visit('english.she54-nine-lower-ignored-message');await push('看向发言人');await change(2,0);await push('句 2');await shot(lab,'listening-lines');
  await visit('english.pep-seven-lower-distinct-times-contrast');await push('收藏');await change(4,0);await push('句 2');await shot(lab,'stamps-twice');
  await visit('english.fltrp-wusi-seven-lower-distinct-recipe-verb');await change(3,0);await push('打开');await push('句 3');await shot(lab,'orange-frames');
  await visit('english.yilin-seven-upper-distinct-turn-duty');await push('轮值擦黑板');await change(3,0);await push('句 1');await shot(lab,'clean-turns');
  await visit('english.fltrp-eight-upper-distinct-touch-idiom');await push('重新联络');await change(6,0);await push('句 1');await shot(lab,'contact-gap');
  await visit('english.yilin-eight-lower-count-down');await push('开始前');await change(4,0);await push('句 1');await shot(lab,'gate-count');
  await visit('civics.life-aware-decision');await change(6,0);await change(5,1);await push('左侧');await push('朝前');await shot(lab,'sign-passage');
  await visit('civics.explain-delay-feelings');await change(12,0);await push('班车晚点');await push('也问等候感受');await push('已听到说明');await shot(lab,'late-conversation');
  await visit('civics.global-classroom-rethink-delay');await change(3,0);await push('稍后才看到');await push('先问是否收到');await shot(lab,'reply-later');
  await visit('civics.use-polite-timing-with-a-teacher');await change(3,0);await change(4,1);await push('等一等');await shot(lab,'class-greeting');
  await visit('civics.airliner-project-evidence');await change(3,0);await change(4,1);await change(60,2);await push('试飞单');await shot(lab,'first-to-flight');
  await visit('civics.global-classroom-flight-milestones');await change(2,0);await push('舱外或远方');await push('打开任务说明');await shot(lab,'mars-log');
  await visit('civics.space-milestone-target');await change(2,0);await push('舱外或远方');await push('打开任务说明');await shot(lab,'mission-role');
  await visit('civics.document-event-tags');await change(2,0);await push('正式写入');await push('核对引用');await shot(lab,'records-adoption');
  await visit('civics.pep-eight-upper-exclusion');await change(5,0);await change(8,1);await push('外班');await push('另限本班');await shot(lab,'access-criteria');
  await visit('civics.coordination-and-roles');await change(3,0);await push('办理组');await push('还不能用');await push('附本次人数');await shot(lab,'service-step');
  await visit('civics.trace-how-facility-damage-blocks-other-users-tasks');await change(7,0);await change(4,1);await push('保持原状');await push('使用者');await shot(lab,'public-boxes');
  await visit('civics.future-life-description');await change(6,0);await push('同一地点');await push('实地记录');await push('附开放记录');await shot(lab,'service-changes');
  await visit('civics.sunny-second-plan');await change(2,0);await push('中午');await push('室内');await push('室内可用');await shot(lab,'shelter-slots');
  await visit('civics.fair-fun-check');await push('拍桌玩');await change(2,0);await push('改成无声游戏');await shot(lab,'quiet-distance');
  await visit('civics.use-one-shared-cue-to-coordinate-a-class-start');await change(3,0);await push('第2格');await push('都能看见');await shot(lab,'start-signal');
  await visit('civics.notice-readiness-in-everyday-actions');await change(3,0);await push('已听清要求');await push('带了书');await push('一起演');await shot(lab,'cast-prep');
  await visit('civics.separate-program-pleasure-from-learning');await change(3,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(7).click();await push('自己');await shot(lab,'puzzle-turn');
  await visit('civics.pep-one-lower-real-gains');await change(5,0);await push('我在拍');await push('三次后停一下');await shot(lab,'bounce-turn');
  await visit('civics.pep-one-lower-aim-step');await change(4,0);await change(3,1);await push('试着跳');await shot(lab,'jump-plan');
  await visit('civics.school-skills');await change(1,0);await change(4,1);await push('亲手练过');await push('同一项');await shot(lab,'two-efforts');
  await visit('civics.put-belongings-back-where-the-next-use-begins');await push('铅笔');await push('收纳处');await push('下次来找');await shot(lab,'put-back-pencil');
  await visit('civics.home-small-idea');await change(7,0);await change(5,1);await push('加门垫');await push('看原问题');await shot(lab,'mat-change');
  await visit('civics.match-a-shopping-place-to-a-specific-service-and-item');await change(2,0);await push('单张买');await push('看色样');await shot(lab,'print-choice');
  await visit('civics.global-classroom-landscapes');await change(2,0);await push('地表');await push('指定步道');await shot(lab,'feature-walk');
  await visit('civics.favorable-adverse-comparison');await change(5,0);await change(2,1);await change(3,2);await push('有完成记录');await shot(lab,'library-week');
  await visit('civics.drill-review-evidence');await change(4,0);await push('补齐标注');await change(3,1);await push('有核对记录');await shot(lab,'replay-marker');
  await visit('civics.five-four-six-lower-child-portrait');await change(4,0);await push('出现不同表现');await push('这些记录');await shot(lab,'growth-cases');
  await visit('civics.lesson-cycle');await change(5,0);await change(4,1);await change(2,2);await shot(lab,'question-path');
  await visit('civics.explain-revolutionary-life-from-a-museum-label');await change(2,0);await push('用途');await push('复查引文');await shot(lab,'exhibit-note');
  await visit('civics.global-classroom-memory-date');await change(2022,0);await change(25,1);await change(3,2);await push('纪念活动');await shot(lab,'memorial-steps');
  await visit('civics.different-generations-shared-hopes');await push('年轻人');await change(3,0);await push('并排比较');await push('帮助谁');await shot(lab,'two-generations');
  await visit('civics.school-memory-interview');await push('采访者旁注');await push('采访者');await push('今天');await push('这一次');await shot(lab,'memory-margin');
  await visit('civics.patient-observer');await change(4,0);await change(2,1);await push('保持位置');await shot(lab,'hold-place');
  await visit('civics.restate-two-class-discussion-ideas-before-naming-the-shared-work');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await change(2,0);await shot(lab,'partners-poster');
  await visit('civics.received-kindness');await push('阅读');await push('带我到相应桌旁');await push('右桌');await push('松一口气');await shot(lab,'help-route');
  await visit('civics.use-a-teacher-s-own-stated-reason-when-describing-a-meaningful-moment');await push('互相讲解');await push('打开');await push('互相帮助');await shot(lab,'teacher-voice');
  await visit('pe.r872.003');await change(7,0);await push('标出来');await shot(lab,'hoop-sun');
  await visit('pe.r872.005');await change(11,0);await push('看走过的位置');await shot(lab,'swing-repeat');
  await visit('pe.r872.004');await change(7,0);await push('依次抬');await shot(lab,'wave-dragon');
  await visit('pe.r872.001');await change(4,0);await change(5,1);await shot(lab,'elastic-feet');
  await visit('pe.r872.007');await push('右边');await push('横着排');await shot(lab,'formation-turn');
  await visit('pe.r872.008');await change(4,0);await change(2,1);await shot(lab,'stand-align');
  await visit('pe.r872.014');await change(3,0);await push('四路');await push('标出');await shot(lab,'route-leads');
  await visit('pe.r872.024');await push('朝下');await push('右手');await shot(lab,'facing-right');
  await visit('pe.r872.009');await change(4,0);await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await shot(lab,'stop-six');
  await visit('pe.r872.010');await change(7,0);await push('两侧');await shot(lab,'stride-arms');
  await visit('pe.r872.016');await change(6,0);await push('向前走');await shot(lab,'march-track');
  await visit('pe.r872.023');await change(3,0);await push('异侧');await shot(lab,'hand-knee');
  await visit('pe.r872.012');await change(4,0);await push('两腿之间');await shot(lab,'around-pass');
  await visit('pe.r872.013');await change(8,0);await change(5,1);await shot(lab,'wall-return');
  await visit('pe.r872.019');await change(7,0);await push('绕标折返');await shot(lab,'baton-round');
  await visit('pe.r872.020');await change(7,0);await change(3,1);await shot(lab,'curved-flag');
  await visit('pe.r872.027');await change(5,0);await change(4,1);await shot(lab,'exercise-circles');
  await visit('pe.r872.029');await change(5,0);await change(4,1);await shot(lab,'two-bounces');
  await visit('pe.r872.031');await change(6,0);await change(4,1);await shot(lab,'moving-hoop');
  await visit('pe.r872.032');await change(1,0);await change(3,1);await push('大球');await shot(lab,'goal-clearance');
  await visit('pe.r872.038');await change(5,0);await change(6,1);await shot(lab,'bounce-racket');
  await visit('pe.r872.040');await change(6,0);await push('在高处');await shot(lab,'offset-ball');
  await visit('pe.r872.041');await change(9,0);await push('长线');await shot(lab,'partner-marker');
  await visit('pe.r872.044');await change(5,0);await push('慢起落');await shot(lab,'wing-rhythm');
  await visit('pe.r872.045');await change(5,0);await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await shot(lab,'shared-line');
  await visit('pe.r872.046');await change(3,0);await change(17,1);await shot(lab,'jump-measures');
  await visit('pe.r872.051');await push('叠加');await push('宽边');await shot(lab,'court-perimeter');
  await visit('pe.r872.057');await change(2,0);await push('八人');await push('下方胜');await shot(lab,'bracket-progress');
  await visit('pe.r872.052');await change(5,0);await push('迎上');await shot(lab,'catch-timing');
  await visit('pe.r872.053');await change(5,0);await change(4,1);await shot(lab,'pass-lane');
  await visit('pe.r872.059');await change(5,0);await push('甲');await push('丁');await shot(lab,'doubles-order');
  await visit('pe.r872.061');await change(2,0);await change(-1,1);await shot(lab,'contact-tilt');
  await visit('pe.r872.065');await change(6,0);await push('红队防守者');await shot(lab,'outside-post');
  await visit('pe.r872.066');await change(3,0);await push('空中');await shot(lab,'boundary-air');
  await visit('pe.r872.075');await push('斜向下');await push('右端');await shot(lab,'flag-call');
  await visit('pe.r872.076');await change(5,0);await change(2,1);await shot(lab,'sideline-view');
  await visit('pe.r872.067');await change(5,0);await change(4,1);await shot(lab,'cover-spot');
  await visit('pe.r872.074');await change(2,0);await push('推到后场');await shot(lab,'net-drop');
  await visit('pe.r872.077');await push('丙');await push('二');await shot(lab,'guard-owner');
  await visit('pe.r872.078');await change(6,0);await push('同时看伙伴');await shot(lab,'track-passes');
  await visit('pe.r872.071');await change(5,0);await change(4,1);await shot(lab,'hit-shoulder');
  await visit('pe.r872.073');await change(4,0);await change(2,1);await shot(lab,'backcourt-arc');
  await visit('pe.r872.079');await change(6,0);await push('还原');await shot(lab,'return-ready');
  await visit('pe.r872.080');await change(6,0);await change(5,1);await push('合作次数');await shot(lab,'rally-points');
  await visit('english.and-or-choice-instructions');
  await chooseDiagram(1,1);
  assert.match(await active.locator('.topic-result').textContent(),/已装入 2 件/);
  await active.locator('.topic-head button').first().click();
  assert.match(await active.locator('.topic-result').textContent(),/已装入 1 件/);
  const water='english.sh9-ideas-use-context-and-direction-to-interpret-fill-displace-and-run-over';
  await visit(water);
  await change(70);
  await push('句 2');
  await check();
  assert.match(await active.locator('.topic-result').textContent(),/表达准确。排开水/);
  await change(85);
  await push('句 3');
  await check();
  assert.match(await active.locator('.topic-result').textContent(),/表达准确。水从边缘溢出/);
  assert.match(await stage.textContent(),/溢出 15 mL/);
  assert.equal(await find('.lesson-rule .shared-workshop').count(),1);
  await p.evaluate(()=>{
    const voices=[{lang:'en-US',localService:false}];
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
      getVoices(){return voices},
      speak(u){window.readWord=[u.voice.localService,u.voice.lang,u.rate,u.text];u.onend()},
      cancel(){},addVoice(){voices.push({lang:'en-GB',localService:true})}
    }});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text}}});
  });
  await push('读第一句');
  assert.match(await active.textContent(),/没有可用的本机英语语音/);
  assert.equal(await p.evaluate(()=>window.readWord),undefined);
  await p.evaluate(()=>speechSynthesis.addVoice());
  await push('遮住原文');
  assert.equal(await stage.locator('.dictation-line').isVisible(),false);
  await push('慢速');
  await push('读第二句');
  assert.deepEqual(await p.evaluate(()=>window.readWord),[true,'en-GB',.74,'The stone displaces water.']);
  await push('显示原文');
  assert.equal(await stage.locator('.dictation-mask').isVisible(),false);
  await check();

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics872){
      const cls='.terra872',key=topic872Key;
      const id=key(n),t=[...studyData,...extendedCourses].find(d=>d.more[id]).more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule '+cls),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {civics:Object.keys(civics872Labs).length,geography:Object.keys(atlas872Labs).length,english:Object.keys(reading872Labs).length,newLessons:topics872.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R872',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
