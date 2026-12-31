// node tests/check_r869_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('geography.coast-sea-sequence');await push('向南');await change(2,0);await push('省海对应');await shot(lab,'coast-sequence');
  await visit('geography.locate-the-americas-from-neighbouring-oceans');await change(4,0);await push('加入南北');await shot(lab,'ocean-sides');
  await visit('geography.energy-flow');await change(9,0);await change(6,1);await change(2,2);await shot(lab,'pipeline-limit');
  await visit('geography.chengyu-town-rural-links');await change(3,0);await change(6,1);await change(4,2);await shot(lab,'town-flow');
  await visit('geography.train-route-and-trade');await change(4,0);await push('连续');await change(4,1);await shot(lab,'train-freight');
  await visit('geography.gded8-upper-shrimp');await push('近海捕捞');await push('内地工厂');await push('城东店');await shot(lab,'coast-supply');
  await visit('geography.place-research-component-and-assembly-roles-on-a-cooperation-map');await push('天津');await change(3,0);await push('已签收');await shot(lab,'city-factory');
  await visit('geography.gded8-upper-textile');await change(6,0);await change(9,1);await shot(lab,'fibre-share');
  await visit('geography.xiang8-upper-coastal-pressure');await change(3,0);await change(9,1);await push('汇合后');await shot(lab,'stream-join');
  await visit('math.restore-template-from-intact-corners');await push('底和两角');await shot(lab,'restore-sheet');
  await visit('math.prove-congruence-by-sss-from-three-matched-lengths');await push('第三对');await shot(lab,'side-locks');
  await visit('math.measure-inaccessible-segment-by-constructed-congruent-copy');await push('BC');await shot(lab,'replace-edge');
  await visit('math.derive-hypotenuse-leg-congruence-from-pythagoras-and-sss');await change(7,0);await shot(lab,'board-leg');
  await visit('math.prove-a-parallelogram-with-equal-diagonals-is-a-rectangle-with-sss');await change(2,0);await shot(lab,'diagonal-shift');
  await visit('math.disprove-congruence-from-equal-angles-with-two-scales');await change(6,0);await shot(lab,'equal-perimeter');
  await visit('math.bnu-eight-lower-add');await push('叠看两图');await shot(lab,'common-hypotenuse');
  await visit('math.recover-equal-remainders-for-opposite-corner-triangles');await change(4,0);await shot(lab,'trim-equals');
  await visit('math.justify-auxiliary-parallel-for-included-angle');await change(65,0);await shot(lab,'parallel-slice');
  await visit('english.fltrp-wusi-eight-upper-distinct-profile-source');await change(1,0);await push('She trained in York.');await push('标出线索');await shot(lab,'artist-evidence');
  await visit('english.fltrp-nine-upper-distinct-growing-view');await change(2,0);await push('She shared her skill.');await push('标出线索');await shot(lab,'build-and-teach');
  await visit('english.yilin-nine-upper-distinct-biography-mindmap');await change(1,0);await push('All people can learn.');await push('标出线索');await shot(lab,'statement-work');
  await visit('english.borrow-learning-item-and-respond');await push('May I …?');await change(1,0);await push('递给对方');await shot(lab,'ask-ruler');
  await visit('english.jieli6b-way-p7');await push('Could you …?');await change(1,0);await push('递给对方');await shot(lab,'ask-hat');
  await visit('english.fltrp-eight-lower-distinct-colour-problem');await push('Could you …?');await change(1,0);await push('递给对方');await shot(lab,'ask-clip');
  await visit('english.make-an-english-shopping-plan-that-fits-needs-and-budget');await change(12,0);await push('Enough for two pens');await push('看依据');await shot(lab,'budget-pens');
  await visit('english.pep-six-upper-original-balance-after-plan');await change(8,0);await push('12 left');await push('看依据');await shot(lab,'subtract-case');
  await visit('english.kepu8-money-update-budget-cost-and-balance-after-replacing-one-entry');await change(5,0);await push('Spend 33, keep 17');await push('看依据');await shot(lab,'edit-expense');
  await visit('english.lujiao-pep-wusi-nine-whole-distinct-package');await change(5,0);await push('Pay 5 more');await push('看依据');await shot(lab,'second-breakfast');
  await visit('english.fltrp-wusi-seven-lower-distinct-along-or-through');await push('穿过内部');await change(85,0);await push('Along the outside');await shot(lab,'through-tunnel');
  await visit('english.fltrp-eight-upper-distinct-opposite-seat');await push('隔街相对');await change(100,0);await push('Across the road');await shot(lab,'street-opposite');
  await visit('english.jieli5b-room-reconstruct-a-text-map-by-checking-the-reference-after-a-preposition');await push('在旁边');await change(100,0);await push('Beside the table');await shot(lab,'beside-desk');
  await visit('english.fltrp-seven-upper-distinct-plant-label');await push('土下');await change(100,0);await push('Below the surface');await shot(lab,'root-below');
  await visit('english.link-an-english-headwaters-label-to-downstream-flow');await push('源头往下游');await change(80,0);await push('From the hills down');await shot(lab,'river-down');
  await visit('it.r869.001');await change(4,0);await push('继续一拍');await shot(lab,'media-continue');
  await visit('it.r869.002');await change(3,0);await push('发送录音副本');await shot(lab,'copy-share');
  await visit('it.r869.003');await change(1,0);await change(4,1);await shot(lab,'press-duration');
  await visit('it.r869.004');await change(2,0);await push('暂不接听');await shot(lab,'call-step');
  await visit('it.r869.005');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'select-photos');
  await visit('it.r869.006');await push('踢球');await push('加上物品');await shot(lab,'smile-context');
  await visit('it.r869.007');await change(7,0);await push('查看原通知');await shot(lab,'likes-date');
  await visit('it.r869.008');await push('已经预约');await push('取号');await shot(lab,'ticket-action');
  await visit('geography.align-economic-region-strengths-and-constraints-under-one-criterion');await push('资源储量');await change(8,0);await push('甲与乙');await shot(lab,'region-metric');
  await visit('geography.compare-equal-coverage-monitoring-to-local-stories-in-ecological-cooperation');await change(6,0);await push('另一站');await push('次年同期');await shot(lab,'repeat-station');
  await visit('geography.fushun-mine-landscape');await change(15,0);await change(6,1);await push('同期');await shot(lab,'old-quarry');
  await visit('geography.loess-orchard-benefits');await change(17,0);await change(5,1);await push('同期');await shot(lab,'orchard-pair');
  await visit('geography.sanjiangyuan-wetland-pasture-conservation-and-monitoring');await change(4,0);await change(3,1);await push('同雨量');await shot(lab,'grass-rain');
  await visit('geography.traffic-advice-review');await change(7,0);await change(4,1);await change(3,2);await shot(lab,'traffic-queue');
  await visit('geography.read-aquaculture-choices-on-two-qualitative-axes');await change(9,0);await change(16,1);await change(6,2);await shot(lab,'sea-capacity');
  await visit('geography.xiang8-upper-resource-city');await change(6,0);await change(8,1);await change(5,2);await shot(lab,'oil-change');
  await visit('math.derive-aas-congruence-by-computing-third-angle');await push('锁定夹边');await shot(lab,'included-lock');
  await visit('math.prove-opposite-sides-equal-in-a-parallelogram-using-a-diagonal-and-asa');await change(2,0);await shot(lab,'parallel-offset');
  await visit('math.prove-triangle-congruence-from-two-matching-sides-and-a-median-to-one-of-them');await push('传递夹角');await shot(lab,'pass-angle');
  await visit('math.bnu-eight-lower-parallel-test');await change(48,0);await shot(lab,'paired-names');
  await visit('math.derive-side-division-and-nested-whole-ratios-from-a-parallel-segment-inside-a-triangle');await change(3,0);await shot(lab,'length-share');
  await visit('math.infer-an-objects-height-from-simultaneous-shadows-on-a-common-level-plane');await change(45,0);await shot(lab,'parallel-rods');
  await visit('math.compose-and-invert-signed-dilations-that-share-a-center');await push('第二次');await shot(lab,'scale-twice');
  await visit('it.r869.009');await push('植物');await push('第一张');await shot(lab,'photo-index');
  await visit('it.r869.010');await change(2,0);await push('水平');await shot(lab,'pot-photo');
  await visit('it.r869.011');await change(6,0);await push('按着划');await shot(lab,'raindrop-ink');
  await visit('it.r869.013');await change(6,0);await change(9,1);await shot(lab,'gallery-hours');
  await visit('it.r869.014');await push('免费');await push('先预约');await shot(lab,'gallery-ticket');
  await visit('it.r869.015');await push('图码');await push('读图码');await shot(lab,'scan-route');
  await visit('geography.ageing-policy-horizons');await change(4,0);await change(10,1);await change(8,2);await shot(lab,'care-slots');
  await visit('geography.capital-institutions');await push('高校');await change(2,0);await push('活动');await shot(lab,'campus-record');
  await visit('geography.gded7-upper-talk');await change(3,0);await push('团队分工');await push('正式记录');await shot(lab,'space-record');
  await visit('geography.community-inquiry');await change(4,0);await push('受损登记');await change(2,1);await shot(lab,'impact-zone');
  await visit('geography.eruption-transport-impacts');await change(14,0);await change(3,1);await change(4,2);await shot(lab,'ash-flights');
  await visit('geography.gded8-upper-culture');await change(38,0);await change(4,1);await push('排水');await shot(lab,'roof-runoff');
  await visit('geography.village-location');await change(6,0);await push('合看');await shot(lab,'valley-record');
  await visit('geography.separate-observed-coast-surface-clues-from-proposed-use-on-a-shore-card');await change(3,0);await push('作业记录');await shot(lab,'coast-field');
  await visit('geography.xiang8-upper-habitat-climate-clues');await change(6,0);await change(4,1);await push('气候记录');await shot(lab,'habitat-compare');
  await visit('math.audit-a-similarity-height-report-from-raw-measurements-to-a-model');await push('记录二');await shot(lab,'height-report');
  await visit('math.intersection-height-of-crossed-segments');await change(10,0);await shot(lab,'rods-cross');
  await visit('math.place-a-pinhole-when-object-and-screen-are-fixed');await change(24,0);await shot(lab,'pinhole-height');
  await visit('math.polygon-corner-cut');await change(6,0);await shot(lab,'corner-copy');
  await visit('math.track-the-piece-count-and-total-boundary-length-of-a-snowflake-iteration');await push('换三边');await shot(lab,'edge-fractal');
  await visit('math.construct-angle-bisector-equal-arcs-intersection');await change(7,0);await shot(lab,'compass-pair');
  await visit('math.prove-isosceles-from-equal-interior-angles-and-match-opposite-sides');await change(5,0);await shot(lab,'equal-angles');
  await visit('math.bnu-eight-lower-centreline');await change(4,0);await shot(lab,'triple-foot');
  await visit('math.convert-bisector-ratio-to-area-and-altitude');await change(11,0);await shot(lab,'bisect-ratio');
  await visit('english.spending-plan-protect-needed-cost-and-reserve');await change(10,0);await push('8 available');await push('看依据');await shot(lab,'trip-budget');
  await visit('english.she-eight-lower-distinct-hidden-cost');await change(5,0);await push('Visitors pay for fruit');await push('看依据');await shot(lab,'free-fruit');
  await visit('english.yilin-seven-lower-distinct-retell-motion');await push('穿进通道');await change(65,0);await push('Through the gate');await shot(lab,'tunnel-gate');
  await visit('english.fltrp-seven-lower-distinct-food-route');await push('乙地到甲地');await change(45,0);await push('From B to A');await shot(lab,'food-route');
  await visit('english.yilin-seven-lower-distinct-direction-suffix');await push('正在去门口');await change(55,0);await push('Still on the way');await shot(lab,'gate-path');
  await visit('english.ljpep-eight-upper-distinct-summary-selection');await change(3,0);await push('盖第二格');await push('A patch helped it float.');await shot(lab,'story-clue');
  await visit('english.beijing-five-upper-keep-frequency-with-the-chore');await push('扫地');await change(6,0);await push('I sweep on some days.');await shot(lab,'chore-grid');
  await visit('english.yilin-6l-sleepy-class');await push('迟到');await change(5,0);await push('Today was different.');await shot(lab,'habit-today');
  await visit('english.she54-seven-upper-distinct-task-record');await change(1,0);await push('首次使用');await push('did you first use');await shot(lab,'past-experience');
  await visit('english.fltrp-wusi-eight-upper-distinct-already-position');await change(4,0);await push('尚未到');await push('yet');await shot(lab,'not-yet');
  await visit('english.infer-derived-word-by-root-prefix-and-local-evidence');await change(4,0);await push('再放一次');await push('replay');await shot(lab,'prefix-play');
  await visit('english.pep8-interpret-less-as-absence-in-an-adjective');await change(5,0);await push('完全无声');await push('soundless');await shot(lab,'suffix-less');
  await visit('it.r869.016');await change(4,0);await change(3,1);await shot(lab,'time-tally');
  await visit('it.r869.017');await change(2,0);await change(3,1);await shot(lab,'shift-clock');
  await visit('it.r869.018');await push('画上钟');await push('加上散步图');await shot(lab,'reminder-art');
  await visit('it.r869.019');await push('禁止拍照');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'venue-icon');
  await visit('it.r869.020');await push('班内展示');await push('全校展台');await shot(lab,'picture-audience');
  await visit('it.r869.021');await push('谈标题');await push('补充建议');await shot(lab,'critique-note');
  await visit('geography.two-regional-criteria');await push('湿润程度');await change(6,0);await change(3,1);await shot(lab,'divide-line');
  await visit('geography.global-bays');await change(5,0);await push('同年');await push('人口密度');await shot(lab,'bay-index');
  await visit('geography.yanan-cultural-route');await push('甲后乙');await push('中间段封闭');await change(14,0);await shot(lab,'tour-gates');
  await visit('geography.gded8-upper-register');await push('矿产');await change(6,0);await change(9,1);await shot(lab,'resource-period');
  await visit('geography.sichuan-culture');await change(2,0);await change(3,1);await push('完整索引');await shot(lab,'caption-link');
  await visit('geography.gded8-upper-plate');await change(4,0);await push('云南');await push('全称');await shot(lab,'plate-region');
  await visit('math.distinguish-two-bisector-loci-on-opposite-semicircles');await change(96,0);await shot(lab,'bisector-arc');
  await visit('math.bnu-seven-upper-copyangle');await change(5,0);await shot(lab,'compass-copy');
  await visit('math.use-equal-travel-distances-and-midpoint-legs-to-prove-equal-perpendicular-offsets');await change(4,0);await shot(lab,'midpoint-walk');
  await visit('math.identify-equal-segments-from-compass-marks');await change(110,0);await shot(lab,'compass-turn');
  await visit('math.segment-ray-line');await push('射线');await shot(lab,'ray-ends');
  await visit('math.bnu-seven-upper-ray');await push('无限延长');await shot(lab,'extend-side');
  await visit('math.bnu-eight-lower-underpass');await change(6,0);await shot(lab,'road-shortest');
  await visit('english.yilin-eight-lower-passive-frequency');await push('a sale');await change(4,0);await push('is held');await shot(lab,'sale-passive');
  await visit('english.sh8-appendix-present-passive-procedure-and-agent-credit');await push('the map');await change(4,0);await push('by Asha');await shot(lab,'map-checker');
  await visit('english.passive-focus-and-agent');await push('the boats');await change(2,0);await push('are painted');await shot(lab,'paint-boats');
  await visit('english.bj-three-lower-keep-now-apart-from-all-year');await change(2,0);await push('Both sunny now');await push('标记原文');await shot(lab,'two-cities');
  await visit('english.pep-four-upper-original-weather-update');await change(2,0);await push('Same time, new place');await push('标记原文');await shot(lab,'indoor-update');
  await visit('english.she54-six-lower-distinct-season-reply');await change(2,0);await push('A jacket this evening');await push('标记原文');await shot(lab,'evening-jacket');
  await visit('english.beijing-four-lower-compare-the-two-sounds-of-th-in-known-words');await change(1,0);await push('A · three');await push('音标');await shot(lab,'th-sounds');
  await visit('english.jieli5b-sign-check-the-oa-word-family-with-both-sound-and-spelling-evidence');await change(1,0);await push('A · boat');await push('拼写');await shot(lab,'vowel-boat');
  await visit('english.fltrp-seven-lower-distinct-vowel-key');await change(1,0);await push('A · train');await push('音标');await shot(lab,'train-sound');
  await visit('english.fj6b-tell-p19');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(7).click();await push('第二句已做过');await shot(lab,'task-diary');
  await visit('english.she54-seven-upper-distinct-neednt-advice');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(4).click();await push('不必打印，建议保存');await shot(lab,'modal-choice');
  await visit('english.punctuate-short-direct-speech-with-speaker-tag');await push('Sam');await change(2,0);await push('Sam saw a kite.');await shot(lab,'reply-source');
  await visit('it.r869.032');await change(4,0);await change(4,1);await shot(lab,'mask-window');
  await visit('it.r869.036');await push('小树');await push('图片');await shot(lab,'search-format');
  await visit('it.r869.037');await push('仅乙');await push('断开');await shot(lab,'copy-local');
  await visit('it.r869.040');await change(11,0);await push('星期');await shot(lab,'day-index');
  await visit('it.r869.043');await push('简化灰度');await push('写对类别');await shot(lab,'grey-caption');
  await visit('it.r869.044');await push('资料地址');await push('断开');await shot(lab,'address-text');
  await visit('it.r869.047');await change(14,0);await shot(lab,'half-cohort');
  await visit('it.r869.048');await change(4,0);await push('保留日期');await shot(lab,'missing-day');
  await visit('it.r869.050');await change(6,0);await push('隐藏“我们”');await shot(lab,'common-word');
  await visit('it.r869.051');await push('甲');await push('另有甲布展记录');await shot(lab,'group-proof');
  await visit('it.r869.052');await change(7,0);await push('园内车');await shot(lab,'path-option');
  await visit('it.r869.053');await change(2,0);await push('补成一排');await push('红色');await shot(lab,'next-square');
  await visit('geography.duku-altitude-route');await change(6,0);await push('独山子');await shot(lab,'dukuhigh');
  await visit('geography.tributary-restoration');await change(3,0);await change(8,1);await push('汇合后');await shot(lab,'branch-water');
  await visit('geography.loess-treatment');await change(7,0);await change(3,1);await push('治理后');await shot(lab,'slope-care');
  await visit('geography.new-territories-open-space');await change(3,0);await change(1,1);await push('同时保留绿地');await shot(lab,'public-site');
  await visit('geography.pep-seven-upper-village-name');await change(5,0);await push('土地调查');await shot(lab,'ferry-name');
  await visit('geography.gded8-upper-rape');await change(4,0);await change(2,1);await push('两站始花');await shot(lab,'solar-bloom');
  await visit('geography.gded8-upper-proverb');await change(5,0);await change(1,1);await push('播种');await shot(lab,'season-log');
  await visit('math.derive-equivalent-proportions-by-cross-products-and-test-new-denominators');await push('合起来');await shot(lab,'equation-sides');
  await visit('math.proportion-consistent-inversion');await change(2,0);await shot(lab,'equal-boxes');
  await visit('math.compare-midpoint-and-angle-bisector-tests');await change(3,0);await shot(lab,'off-segment');
  await visit('math.bnu-four-lower-border-repeat');await change(5,0);await shot(lab,'border-sticks');
  await visit('math.subtract-both-copies-of-each-shared-side-from-a-chain-perimeter');await change(5,0);await shot(lab,'joint-length');
  await visit('math.bnu-seven-upper-steps');await change(6,0);await shot(lab,'point-split');
  await visit('math.locate-both-golden-section-candidates-on-a-line-segment');await change(61.8,0);await shot(lab,'gold-length');
  await visit('english.pep-three-upper-fruit-choice');await change(2,0);await push('否认');await push('Likes oranges');await shot(lab,'fruit-reply');
  await visit('english.jieli5b-holiday-distinguish-did-not-visit-from-a-claim-the-place-does-not-exist');await change(2,0);await push('没说');await push('No visit');await shot(lab,'zoo-unknown');
  await visit('english.pep-seven-upper-distinct-corrected-guess');await change(2,0);await push('否认');await push('Goose here, duck in pond');await shot(lab,'pond-report');
  await visit('english.countable-food-quantity');await change(3,0);await push('many');await shot(lab,'count-fruit');
  await visit('english.fltrp-wusi-seven-upper-distinct-quantity-interview');await change(2,0);await push('enough');await shot(lab,'count-glass');
  await visit('english.beijing-three-lower-keep-a-pair-in-the-plural');await change(1,0);await push('are');await shot(lab,'socks-pair');
  await visit('english.apply-irregular-noun-plurals-from-context');await change(2,0);await push('mice');await shot(lab,'count-mice');
  await visit('english.state-a-calendar-date-with-on-the-ordinal-of-month');await change(22,0);await push('On the 22nd of May.');await push('序数');await shot(lab,'may-date');
  await visit('english.bj-three-lower-find-the-third-place-cutoff-in-a-weekend-poll');await change(3,0);await push('Running');await push('序数');await shot(lab,'top-three');
  await visit('english.match-athletics-rank-with-event-count-and-grade');await change(2,0);await push('Second.');await push('序数');await shot(lab,'race-rank');
  await visit('english.fltrp-wusi-seven-upper-distinct-timetable-future');await push('Class A');await push('肯定');await push('ends');await shot(lab,'class-ends');
  await visit('english.fltrp-seven-upper-distinct-partner-hobby');await push('Ada and Lin');await push('疑问');await push('enjoys');await shot(lab,'skating-group');
  await visit('english.past-progressive-background');await change(4,0);await push('They were cooking then.');await push('下行');await shot(lab,'kitchen-photo');
  await visit('english.ljpep-eight-upper-distinct-completion-boundary');await change(3,0);await push('She was in the middle of reading.');await push('上行');await shot(lab,'past-reading');
  await visit('english.pep-three-upper-family-branches');await push('Zoe');await push('第二句');await push("Zoe is Eli's cousin.");await shot(lab,'family-branch');
  await visit('english.jieli4-vocab-recognize-grandma-and-grandpa-by-following-two-family-links');await push('Mae');await push('第二句');await push("Mae is Eli's grandma.");await shot(lab,'family-mae');
  await visit('english.fltrp-wusi-six-upper-distinct-family-tree');await push('Roy');await push('第二句');await push("Roy is Kit's grandpa.");await shot(lab,'family-roy');
  await visit('it.r869.054');await change(3,0);await push('59 加 46');await shot(lab,'carry-path');
  await visit('it.r869.056');await change(5,0);await shot(lab,'grid-tally');
  await visit('it.r869.062');await change(6,0);await shot(lab,'stair-dots');
  await visit('english.yilin-seven-lower-distinct-home-poems');await push('全部看');await change(3,0);await push('Two acts of care');await shot(lab,'care-verse');
  await visit('english.sh8-help-explain-a-repeated-image-within-an-english-kindness-poem');await push('全部看');await change(1,0);await push('Kindness can travel.');await shot(lab,'seed-verse');
  await visit('english.sh9-food-compare-how-two-english-poems-show-not-merely-name-the-work-behind-food');await push('全部看');await change(2,0);await push('Both show work behind food.');await shot(lab,'work-verse');
  await visit('english.thank-apology-response');await push('致谢');await push("You're welcome.");await change(1,0);await shot(lab,'thanks-card');
  await visit('english.pep-four-lower-original-decline-and-ask');await push('餐桌');await push("Here's some water.");await change(1,0);await shot(lab,'meal-reply');
  await visit('english.pep-eight-lower-distinct-dinner-stages');await push('餐后');await push('Can I help clear the table?');await change(2,0);await shot(lab,'meal-clear');
  await visit('english.fltrp-seven-lower-distinct-time-monster');await push('两句');await change(2,0);await push('Waiting took a long time.');await shot(lab,'time-image');
  await visit('english.yilin-seven-lower-distinct-rock-shapes');await push('两句');await change(2,0);await push('A rock looks like an elephant.');await shot(lab,'rock-image');
  await visit('english.shanghai-wusi-nine-upper-distinct-restoration');await push('两句');await change(1,0);await push('Many parts must fit.');await shot(lab,'puzzle-image');
  await visit('it.r869.070');await push('右岸');await shot(lab,'bank-state');
  await visit('it.r869.071');await push('上下分离');await shot(lab,'junction-grade');
  await visit('it.r869.072');await change(4,0);await shot(lab,'matching-paths');
  await visit('it.r869.073');await change(6,0);await push('足球');await shot(lab,'list-filter');
  await visit('it.r869.074');await push('是三角形吗');await shot(lab,'card-test');
  await visit('it.r869.075');await change(7,0);await shot(lab,'counter-group');
  await visit('it.r869.076');await change(3,0);await push('灭');await shot(lab,'adjacent-eight');
  await visit('it.r869.077');await change(4,0);await push('横排三格');await shot(lab,'grid-evolve');
  await visit("english.beijing-four-lower-compare-the-two-sounds-of-th-in-known-words");
  await p.evaluate(()=>{
    const voices=[{lang:'en-US',localService:false}];
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
      getVoices(){return voices},
      speak(u){window.readWord=[u.voice.localService,u.voice.lang,u.rate,u.text];u.onend()},
      cancel(){},addVoice(){voices.push({lang:'en-GB',localService:true})}
    }});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text}}});
  });
  await push('读第一词');
  assert.match(await active.textContent(),/没有可用的本机英语语音/);
  assert.equal(await p.evaluate(()=>window.readWord),undefined);
  await p.evaluate(()=>speechSynthesis.addVoice());
  await push('遮住原文');
  assert.equal(await stage.locator('.dictation-line').isVisible(),false);
  await push('慢速');
  await push('读第二词');
  assert.deepEqual(await p.evaluate(()=>window.readWord),[true,'en-GB',.74,'this']);
  await push('显示原文');
  assert.equal(await stage.locator('.dictation-mask').isVisible(),false);
  await change(1,0);
  await check();
  assert.match(await active.textContent(),/three 和 thin/);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics869){
      const cls='.terra869',key=topic869Key;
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
    return {geography:Object.keys(atlas869Labs).length,math:Object.keys(maths869Labs).length,english:Object.keys(reading869Labs).length,newLessons:topics869.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R869',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
