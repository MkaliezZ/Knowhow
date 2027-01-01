// node tests/check_r882_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('english.identify-a-paragraphs-purpose-when-all-paragraphs-share-one-topic');await change(2,0);await change(4,1);await push('标出线索');await shot(lab,'habit-scene');
  await visit('english.lujiao-pep-wusi-nine-whole-distinct-garden-letter');await change(1,0);await change(2,1);await push('标出线索');await shot(lab,'tower-scene');
  await visit('english.beijing-six-upper-match-a-bds-example-with-its-paragraph');await change(1,0);await change(4,1);await push('标出线索');await shot(lab,'beidou-scenes');
  await visit('english.beijing-five-upper-follow-the-switch-in-a-hobby-profile');await change(3,0);await change(2,1);await push('标出线索');await shot(lab,'hobby-switch');
  await visit('english.describe-travel-legs-in-english-with-on-foot-by-and-take');await change(2,0);await change(1,1);await push('先试排');await shot(lab,'travel-frames');
  await visit('english.jieli5a-weekend-identify-the-group-and-the-frequent-activity-from-a-story');await change(2,0);await change(2,1);await push('标出线索');await shot(lab,'twin-story');
  await visit('english.beijing-six-lower-pair-a-strength-with-an-example-from-the-same-branch');await change(1,0);await change(2,1);await push('标出线索');await shot(lab,'sports-report');
  await visit('english.jieli6b-wear-p17');await change(2,0);await change(4,1);await push('标出线索');await shot(lab,'spring-report');
  await visit('english.she54-six-lower-distinct-post-plan');await change(2,0);await change(3,1);await push('标出线索');await shot(lab,'festival-post');
  await visit('english.adapt-a-narrative-into-scenes-with-places-and-character-entrances');await change(3,0);await change(4,1);await push('标出线索');await shot(lab,'dog-at-gate');
  await visit('english.fltrp-seven-lower-distinct-colour-place');await change(1,0);await change(6,1);await push('标出线索');await shot(lab,'scene-colours');
  await visit('english.fltrp-seven-lower-distinct-wonder-poster');await change(2,0);await change(1,1);await push('标出线索');await shot(lab,'lake-poster');
  await visit('english.sflep-seven-lower-join-the-topic-and-main-idea-in-a-letter-opening');await change(1,0);await change(4,1);await push('先试排');await shot(lab,'cycle-paths');
  await visit('english.she54-seven-upper-distinct-design-details');await change(2,0);await change(3,1);await push('先试排');await shot(lab,'lamp-benefits');
  await visit('english.yilin-seven-lower-distinct-pet-portrait');await change(3,0);await change(2,1);await push('标出线索');await shot(lab,'cat-portrait');
  await visit('english.encyclopedia-question-groups');await change(1,0);await change(5,1);await push('标出线索');await shot(lab,'owl-notes');
  await visit('english.kepu8-money-choose-draft-detail-that-matches-a-saving-step');await change(3,0);await change(5,1);await push('标出线索');await shot(lab,'saving-week');
  await visit('english.sh8-comics-choose-an-animation-paragraph-heading-by-its-main-work');await change(2,0);await change(3,1);await push('标出线索');await shot(lab,'chapter-title');
  await visit('english.she-eight-lower-distinct-news-parts');await change(1,0);await change(4,1);await push('先试排');await shot(lab,'storm-report');
  await visit('english.she54-eight-upper-distinct-future-chart');await change(3,0);await change(1,1);await push('标出线索');await shot(lab,'future-trip');
  await visit('english.fltrp-nine-upper-distinct-conservation-proof');await change(1,0);await change(3,1);await push('标出线索');await shot(lab,'nest-boxes');
  await visit('english.fltrp-wusi-nine-distinct-talk-prompts');await change(2,0);await change(6,1);await push('标出线索');await shot(lab,'shadow-talk');
  await visit('english.popular-explanation-map-question-example-and-takeaway');await change(2,0);await change(3,1);await push('标出线索');await shot(lab,'seed-travel');
  await visit('english.shanghai-wusi-nine-upper-distinct-decision');await change(2,0);await change(1,1);await push('标出线索');await shot(lab,'penguin-scope');
  await visit('english.make-an-english-resource-saving-plan-with-checkable-actions');await change(2,0);await change(3,1);await push('标出线索');await shot(lab,'resource-plan');
  await visit('english.fltrp-wusi-eight-upper-distinct-ceremony-letter');await change(1,0);await change(2,1);await push('标出线索');await shot(lab,'ceremony-reply');
  await visit('english.write-a-formal-invitation-with-event-and-response-details');await change(3,0);await change(4,1);await push('标出线索');await shot(lab,'concert-reply');
  await visit('english.fltrp-wusi-seven-lower-distinct-speech-plan');await change(3,0);await change(6,1);await push('标出线索');await shot(lab,'tree-speech');
  await visit('english.sh9-love-disagree-politely-with-a-gift-criterion-and-offer-a-different-reason');await change(2,0);await change(1,1);await push('先试排');await shot(lab,'ride-cost');
  await visit('civics.class-role-learning');await change(4,0);await change(5,1);await push('借书同学');await shot(lab,'reader-duty');
  await visit('it.r861b.026');await change(5,0);await push('按实际时间');await shot(lab,'growth-period');
  await visit('geography.compare-map-coverage-and-detail-at-equal-paper-width');await change(8.5,0);await push('有');await shot(lab,'sheet-scale');
  await visit('geography.r848.010');await change(75,0);await change(70,1);await change(85,2);await shot(lab,'ridge-clearance');
  await visit('geography.draw-climate-dual-axis-from-monthly-series');await change(9,0);await push('乙站');await push('双轴');await shot(lab,'weather-records');
  await visit('geography.r848.018');await change(6,0);await push('乙站');await push('六月缺测');await shot(lab,'missing-june');
  await visit('geography.gded7-upper-season');await change(70,0);await change(40,1);await push('南半球');await shot(lab,'daylight-season');
  await visit('geography.gded7-upper-clock');await change(9.25,0);await change(9.5,1);await shot(lab,'two-breaks');
  await visit('geography.r848.004');await change(130,0);await push('旋转半圈');await shot(lab,'phase-turn');
  await visit('geography.r848.005');await change(-24,0);await change(18,1);await shot(lab,'full-moon-shadow');
  await visit('geography.r849.004');await change(18,0);await push('较紧实');await change(2,1);await shot(lab,'snow-density');
  await visit('geography.r849.009');await change(4,0);await push('干燥');await push('冻伤痕迹');await shot(lab,'frost-clues');
  await visit('geography.r849.014');await change(75,0);await push('形成海冰');await shot(lab,'ice-shelf');
  await visit('geography.r849.019');await change(61,0);await push('向海');await change(25,1);await shot(lab,'lake-lock');
  await visit('geography.r849.021');await change(-14,0);await change(7,1);await shot(lab,'cyclone-track');
  await visit('geography.r849.024');await change(55,0);await push('铁路桥下');await change(38,1);await shot(lab,'migration-path');
  await visit('history.r847.062');await change(4,0);await push('不同立场');await shot(lab,'bandung-sources');
  await visit('history.qin-unification-timeline');await change(2,0);await push('地域名称');await shot(lab,'qin-boundaries');
  await visit('history.r848.019');await change(1120,0);await push('突出辽');await shot(lab,'liao-jin');
  await visit('history.r847.001');await change(4,0);await change(76,1);await push('坑内');await shot(lab,'pit-layers');
  await visit('civics.focus-and-time');await change(48,0);await change(18,1);await change(12,2);await shot(lab,'time-on-task');
  await visit('civics.find-paper-parts');await change(68,0);await push('包装盒');await push('纸部件着色');await shot(lab,'paper-parts');
  await visit('civics.follow-water-scene');await change(64,0);await push('上北下南');await shot(lab,'river-homes');
  await visit('civics.state-electricity-estimate-assumptions');await change(15,0);await change(12,1);await change(3,2);await shot(lab,'electricity-count');
  await visit('arts.register-layers-and-troubleshoot-a-color-print');await change(9,0);await change(-5,1);await push('两色叠印');await shot(lab,'colour-offset');
  await visit('arts.plan-warm-and-cool-color-dominance-for-visual-intent');await change(135,0);await push('对照');await change(85,1);await shot(lab,'hue-contrast');
  await visit('arts.differentiate-one-point-and-two-point-cube-perspective');await change(36,0);await change(190,1);await push('加透视线');await shot(lab,'block-horizon');
  await visit('arts.construct-cylinder-ellipses-along-a-shared-perspective-axis');await change(25,0);await change(200,1);await push('加透视线');await shot(lab,'cylinder-camera');
  await visit('practice.r849.002');await change(30,0);await change(65,1);await push('面对来人');await shot(lab,'sign-direction');
  await visit('practice.r849.023');await change(5,0);await push('归并同类');await shot(lab,'uncategorized');
  await visit('practice.r849.019');await change(17,0);await push('开放询问');await shot(lab,'survey-wording');
  await visit('practice.r849.004');await change(-6,0);await change(7,1);await push('相同');await shot(lab,'crease-control');
  await visit('practice.r849.021');await change(80,0);await change(55,1);await shot(lab,'fold-sweep');
  await visit('practice.r849.011');await change(3,0);await push('展签内容');await change(2,1);await shot(lab,'display-evidence');
  await visit('it.limit-profile-details-to-the-sharing-purpose');await push('保留书评');await push('不留地址');await push('裁去边角');await shot(lab,'public-review');
  await visit('it.distinguish-an-account-identifier-from-a-display-name');await push('乙账号');await push('甲的画');await shot(lab,'artwork-author');
  await visit('it.coordinate-asynchronous-study-with-a-shared-note');await push('读第二段');await push('页下留言');await push('缺时间');await shot(lab,'later-comment');
  await visit('it.check-a-live-caption-against-the-original-speech');await push('春雨');await push('核实稿');await shot(lab,'transcript-review');
  await visit('it.curate-searchable-reusable-resources');await push('镇文化馆');await push('已记日期');await push('只有截图');await shot(lab,'source-archive');
  await visit('it.read-the-named-field-in-an-iot-data-response');await push('第3行');await push('等待提前');await shot(lab,'stop-table');
  await visit('it.turn-text-evidence-into-labeled-relations');await push('李晴');await push('制作');await push('人指向作品');await shot(lab,'maker-credit');
  await visit('it.aggregate-iot-readings-with-comparable-units-and-groups');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'select-stations');
  await visit('it.locate-the-decision-in-manual-or-automatic-control');await push('自动');await push('暗');await push('开');await shot(lab,'light-trigger');
  await visit('it.separate-ai-data-algorithm-compute');await push('补背面照');await push('背面');await shot(lab,'unseen-view');
  await visit('it.check-generated-reasoning-against-task-constraints');await change(8,0);await shot(lab,'single-counterexample');
  await visit('it.separate-the-web-from-other-internet-services');await change(74,0);await push('邮件客户端');await shot(lab,'mailbox-sync');
  await visit('it.trace-dependencies-in-a-smart-service');await change(30,0);await push('实时位置');await shot(lab,'stale-location');
  await visit('it.apply-a-css-rule-only-to-the-intended-elements');await push('.notice');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await active.locator('.project-tools button').nth(6).click();await active.locator('.project-tools button').nth(9).click();await active.locator('.project-tools button').nth(11).click();await active.locator('.project-tools button').nth(12).click();await shot(lab,'css-target');
  await visit('it.tell-search-rules-and-learning-apart');await push('分类表');await change(2,0);await shot(lab,'recommend-step');
  await visit('it.refine-a-generation-request-and-check-the-result');await push('第3行');await change(8,0);await shot(lab,'verse-length');
  await visit('it.compare-candidate-tree-splits-on-labeled-training-cases');await push('看颜色');await push('上支');await shot(lab,'classifier-split');
  await visit('it.distinguish-token-identifiers-from-contextual-meaning');await push('放下成见');await push('结合后文');await shot(lab,'word-sense');
  await visit('it.balance-exploration-and-use-of-a-learned-game-policy');await change(4,0);await push('尝试等待');await shot(lab,'try-waiting');
  await visit('science.r882.001');await change(3,0);await push('漏掉第一次');await shot(lab,'first-record');
  await visit('science.r882.002');await change(2,0);await push('大凸点');await shot(lab,'glove-touch');
  await visit('science.r882.003');await change(1,0);await push('右边');await shot(lab,'rabbit-ears');
  await visit('science.r882.004');await change(2,0);await push('同一只猫');await shot(lab,'resting-cat');
  await visit('science.r882.005');await push('上方');await push('前轴');await shot(lab,'wheel-pair');
  await visit('science.r882.006');await change(5,0);await change(6,1);await shot(lab,'compass-trace');
  await visit('science.r882.007');await change(4,0);await push('星星');await shot(lab,'east-boxes');
  await visit('science.r882.008');await change(3,0);await push('黄花');await push('一层层看');await shot(lab,'petal-cutaway');
  await visit('science.r882.009');await change(3,0);await push('较大');await shot(lab,'paper-microscope');
  await visit('science.r882.010');await push('内部');await push('打开');await push('有开口');await shot(lab,'card-in-box');
  await visit('science.r882.011');await change(2,0);await change(4,1);await push('后来');await shot(lab,'seedling-start');
  await visit('science.r882.012');await change(3,0);await push('洞边');await shot(lab,'below-grass');
  await visit('science.r882.013');await push('深色');await push('静置后');await shot(lab,'settled-liquid');
  await visit('science.r882.014');await change(2,0);await change(7,1);await shot(lab,'spring-ends');
  await visit('science.r882.015');await change(2,0);await change(3,1);await shot(lab,'rolling-window');
  await visit('science.r882.016');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'boat-labels');
  await visit('science.r882.017');await change(4,0);await push('花数最多');await shot(lab,'bloom-journal');
  await visit('science.r882.018');await push('夜晚');await push('两种都看');await shot(lab,'flower-day-night');
  await visit('science.r882.019');await push('收起长的');await shot(lab,'feeler-pairs');
  await visit('science.r882.020');await push('瓶');await push('陶器实例');await shot(lab,'clay-vessel');
  await visit('science.r882.021');await change(3,0);await change(3,1);await shot(lab,'beam-socket');
  await visit('science.r882.022');await change(4,0);await change(2,1);await shot(lab,'bridge-bearing');
  await visit('science.r882.023');await push('替换件');await push('两边复位');await change(4,0);await shot(lab,'bridge-deck');
  await visit('science.r882.024');await push('局部凹槽');await push('叠原轮廓');await shot(lab,'cut-profile');
  await visit('science.r882.025');await push('同样木块');await change(3,0);await shot(lab,'block-impact');
  await visit('science.r882.026');await change(4,0);await change(5,1);await shot(lab,'blade-sweep');
  await visit('science.r882.027');await push('连上杯底');await change(3,0);await shot(lab,'cup-motion');
  await visit('science.r882.028');await push('上端一边');await push('倒放');await shot(lab,'tube-alignment');
  await visit('science.r882.029');await push('开裂');await push('对照样板');await shot(lab,'tube-reuse');
  await visit('science.r882.030');await change(4,0);await push('乙鸟');await shot(lab,'winter-bird');
  await visit('science.r882.031');await push('左侧');await change(2,0);await shot(lab,'crater-shading');
  await visit('science.r882.032');await change(7,0);await push('第二条');await shot(lab,'shadow-divisions');
  await visit('science.r882.033');await change(3,0);await push('边缘');await shot(lab,'slide-grid-edge');
  await visit('science.r882.035');await push('加塞');await push('有空气');await push('反光');await shot(lab,'bottle-heat-loss');
  await visit('science.r882.036');await change(2,0);await push('两端');await shot(lab,'pinhole-rise');
  await visit('science.r882.037');await change(2,0);await shot(lab,'periscope-ray');
  await visit('science.r882.039');await change(3,0);await shot(lab,'slope-force-axis');
  await visit('science.r882.040');await push('能量去向');await push('树林');await shot(lab,'food-chain-transfer');
  await visit('science.r882.041');await change(65,0);await shot(lab,'generator-window');
  await visit('science.r882.042');await change(3,0);await change(8,1);await shot(lab,'sediment-budget');
  await visit('science.r882.043');await push('深海底');await shot(lab,'seabed-section');
  await visit('science.r882.044');await change(2,0);await change(3,1);await shot(lab,'shelf-clearance');
  await visit('science.r882.046');await change(4,0);await push('第二晚');await shot(lab,'sky-prediction');
  await visit('science.r882.047');await push('流线');await push('乙');await shot(lab,'wind-tunnel-parts');
  await visit('science.r882.049');await push('液泡');await shot(lab,'fruit-cell-juice');
  await visit('science.r882.050');await change(70,0);await shot(lab,'jointed-limb');
  await visit('science.r882.052');await change(4,0);await push('水轮');await shot(lab,'trace-waterwheel');
  await visit('science.r882.053');await change(5,0);await push('显示');await shot(lab,'radiant-sky');
  await visit('science.r882.054');await change(9,0);await push('丰水期');await shot(lab,'dujiangyan-split');
  await visit('science.r882.055');await change(3,0);await push('匀速下降');await shot(lab,'lift-at-speed');
  await visit('science.r882.057');await change(4,0);await push('小车停住');await shot(lab,'inertia-block');
  await visit('science.r882.059');await change(6,0);await change(3,1);await shot(lab,'wheel-footprint');
  await visit('science.r882.060');await change(4,0);await push('蔗糖');await shot(lab,'sugar-salt-curve');
  await visit('science.r882.062');await change(7,0);await push('60 牛');await shot(lab,'bridge-deadload');
  await visit('science.r882.064');await change(4,0);await push('加密');await shot(lab,'magnetic-window');
  await visit('science.r882.065');await change(46,0);await push('关节腔');await shot(lab,'joint-window');
  await visit('science.r882.066');await push('心室射血');await push('左侧');await shot(lab,'cardiac-gates');
  await visit('science.r882.067');await change(4,0);await shot(lab,'heart-beat-clock');
  await visit('science.r882.068');await change(5,0);await change(-2,1);await shot(lab,'energy-ledger');
  await visit('science.r882.070');await push('深色');await push('若干代后');await shot(lab,'bark-population');
  await visit('science.r882.071');await change(5,0);await change(3,1);await shot(lab,'canopy-budget');
  await visit('science.r882.073');await push('另加牛奶');await push('只看玉米');await shot(lab,'lunch-web');
  await visit('science.r882.074');await change(16,0);await change(12,1);await shot(lab,'two-transfers');
  await visit('science.r882.075');await change(5,0);await shot(lab,'grassland-peaks');
  await visit('science.r882.076');await change(4,0);await shot(lab,'protection-weighted');
  await visit('science.r882.077');await change(21,0);await change(7,1);await shot(lab,'annual-share');
  await visit('science.r882.078');await change(3,0);await change(9,1);await shot(lab,'shared-power');
  const storyID=await p.evaluate(()=>Object.keys(storyboard882Labs).find(id=>id.startsWith('english.')));
  await visit(storyID);
  const list=active.locator('.story-sort');
  const strips=()=>list.locator('.story-line').allTextContents();
  const order=active.locator('.project-tools input').nth(1);
  const before=await strips(),initial=await order.inputValue();
  const done=()=>p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('knowhow.study.v2')).done));
  const saved=await done();
  assert.equal(before.length,3);
  const first=list.locator('li').first();
  await first.locator('button[aria-label^=下移]').click();
  assert.deepEqual(await strips(),[before[1],before[0],before[2]]);
  const swapped=await order.inputValue();
  assert.notEqual(swapped,initial);
  await change(+initial,1);
  assert.deepEqual(await strips(),before);
  if(!narrow){
    await list.scrollIntoViewIfNeeded();
    const from=await first.locator('.story-grab').boundingBox();
    const target=await list.locator('li').nth(1).boundingBox();
    await p.mouse.move(from.x+12,from.y+15);await p.mouse.down();
    await p.mouse.move(from.x+12,target.y+target.height-6,{steps:12});
    await p.mouse.up();
    assert.deepEqual(await strips(),[before[1],before[0],before[2]]);
    assert.equal(await order.inputValue(),swapped);
  }
  await active.locator(':scope > .topic-head button').first().click();
  assert.deepEqual(await strips(),before);
  await push('标出线索');
  assert.equal(await list.locator('mark').count(),3);
  assert.equal(await done(),saved);
  // Open each earlier activity on demand. Resetting a child must not erase
  // or replace the currently displayed model or its measurements.
  const companionIDs=await p.evaluate(()=>Object.keys(cases882Labs));
  for(const id of companionIDs){
    await visit(id);
    const persistent=Number(['geography.r848.010','history.qin-unification-timeline','civics.follow-water-scene'].includes(id));
    const original=active.locator(':scope > .case-extension');
    const child=original.locator(':scope > .topic-lab');
    const name=await active.getAttribute('data-model');
    const snapshot=await stage.first().innerHTML();
    assert.equal(await child.count(),persistent,id);
    if(!persistent)await original.locator('summary').first().click();
    await child.waitFor({state:'visible'});
    assert.equal(await child.count(),1,id);
    const earlier=await child.locator('.topic-head strong').first().innerText();
    await child.locator('.topic-head button').first().click();
    assert.equal(await active.getAttribute('data-model'),name,id);
    assert.equal(await stage.first().innerHTML(),snapshot,id);
    assert.equal(await child.locator('.topic-head strong').first().innerText(),earlier,id);
    assert.equal(await child.locator('.case-extension').count(),0,id);
    await active.locator(':scope > .topic-head button').first().click();
    assert.equal(await active.getAttribute('data-model'),name,id);
    assert.equal(await child.count(),persistent,id);
  }
  // Local English speech is optional. A network voice must never be selected.
  await visit('english.pep-three-upper-tree-arrows');
  await p.evaluate(()=>{
    window.samples=[];
    window.voices=[{lang:'en-US',localService:false},{lang:'zh-CN',localService:true}];
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
      getVoices:()=>window.voices,cancel(){},speak(msg){
        window.samples.push([msg.text,msg.voice?.lang,msg.voice?.localService]);msg.onend();
      }
    }});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class {
      constructor(text){this.text=text}
    }});
  });
  await push('帮忙');await push('遮住字幕');
  assert.equal(await active.locator('.english880-quiet').count(),1);
  await push('听英文');
  assert.equal(await active.locator('.english880-quiet').count(),0);
  assert.deepEqual(await p.evaluate(()=>window.samples),[]);
  await p.evaluate(()=>window.voices.push({lang:'en-GB',localService:true}));
  await push('听英文');
  assert.deepEqual(await p.evaluate(()=>window.samples),[['I water the tree.','en-GB',true]]);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics882){
      const cls='.terra882',key=topic882Key;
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
    return {cases:Object.keys(cases882Labs).length,digital:Object.keys(digital882Labs).length,storyboards:Object.keys(storyboard882Labs).length,newLessons:topics882.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R882',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
