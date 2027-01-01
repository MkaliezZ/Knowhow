// node tests/check_r883_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('geography.check-that-meridians-share-the-poles-while-longitude-is-measured-from-a-chosen-reference');await push('半球界');await change(30,0);await shot(lab,'globe-poles');
  await visit('geography.recognize-a-duplicate-endpoint-in-a-wrapped-longitude-record');await change(150,0);await change(-170,1);await shot(lab,'seam-degrees');
  await visit('geography.gded7-upper-zoom');await push('4 倍');await push('校园服务');await shot(lab,'school-zoom');
  await visit('geography.gded7-upper-height');await change(630,0);await push('起登点');await shot(lab,'elevation-origin');
  await visit('geography.mountain-knot-pattern');await push('东北—西南');await push('反向');await shot(lab,'ridge-orientation');
  await visit('geography.cover-erosion-comparison');await push('大雨');await push('植被');await push('无拦截');await shot(lab,'storm-runoff');
  await visit('geography.shared-river-coordination');await change(89,0);await change(46,1);await push('调整后');await shot(lab,'downstream-flow');
  await visit('geography.beijing-water-balance-row');await change(19.5,0);await change(34,1);await push('调整后');await shot(lab,'beijing-demand');
  await visit('geography.china-lakes-storage-connectivity-and-seasonal-area');await change(27,0);await change(13,1);await push('本期');await shot(lab,'seasonal-lake');
  await visit('geography.loess-water');await change(17,0);await change(22,1);await shot(lab,'irrigation-total');
  await visit('geography.match-population-pressure-claims-to-different-resource-and-service-indicators');await change(95,0);await change(630,1);await shot(lab,'water-population');
  await visit('geography.restored-mine');await change(82,0);await change(40,1);await shot(lab,'restored-land');
  await visit('geography.gded7-upper-mountain');await change(3500,0);await change(26,1);await shot(lab,'mountain-temperature');
  await visit('geography.asia-rainfall-ocean-distance-and-relief-transect');await push('东来');await push('充足');await change(67,0);await shot(lab,'rainfall-transect');
  await visit('geography.beijing-season-legend');await push('七月');await push('叠加');await change(5,0);await shot(lab,'capital-seasons');
  await visit('geography.forecast-tracks');await change(74,0);await push('叠加假设');await shot(lab,'forecast-assumption');
  await visit('geography.distinguish-foothill-and-river-irrigation-with-upstream-water-records');await push('山地融水');await change(45,0);await change(15,1);await shot(lab,'oasis-canal');
  await visit('geography.distinguish-a-continent-group-from-its-mainland-and-nearby-islands');await push('大陆与岛');await change(39,0);await shot(lab,'island-transect');
  await visit('geography.distinguish-yearly-precipitation-from-existing-ice-cover-in-polar-records');await push('降水');await push('南极');await shot(lab,'polar-snowfall');
  await visit('geography.pep-seven-upper-sea-trend');await change(2,0);await push('化石');await shot(lab,'drift-fossils');
  await visit('geography.gded7-upper-flight');await change(22,0);await change(6,1);await change(8,2);await shot(lab,'flight-zones');
  await visit('geography.gded7-upper-overlap');await change(17,0);await change(11,1);await shot(lab,'shared-hours');
  await visit('geography.bj-commute-chain');await push('可换乘');await change(63,0);await push('换线');await shot(lab,'rail-transfer');
  await visit('geography.pipeline-density-throughput');await change(7,0);await change(3,1);await shot(lab,'route-capacity');
  await visit('geography.bound-per-capita-land-comparisons-to-the-countries-actually-shown');await change(75,0);await push('去掉蓝项');await shot(lab,'sample-land');
  await visit('geography.gded8-upper-depot');await change(4,0);await change(1900,1);await shot(lab,'storey-footprint');
  await visit('geography.junior-climate-trend-baseline-and-spatial-coverage');await change(9,0);await change(8,1);await shot(lab,'climate-interval');
  await visit('geography.ethnic-count-share');await push('人数');await change(67,0);await shot(lab,'ethnic-shares');
  await visit('physics.jiaoke8-upper-normal');await change(43,0);await push('反射');await shot(lab,'mirror-incidence');
  await visit('physics.sk8u-reflection-pair');await change(32,0);await push('32°');await shot(lab,'angle-reading');
  await visit('physics.r835.016');await change(9,0);await change(4,1);await shot(lab,'mirror-translation');
  await visit('physics.sk8u-surface-bend');await change(48,0);await push('法线');await shot(lab,'underwater-ray');
  await visit('physics.suke9-upper-fixed-end');await change(65,0);await push('右端固定');await shot(lab,'rheostat-contact');
  await visit('physics.suke9-upper-climb-height');await change(4,0);await change(25,1);await shot(lab,'floor-intervals');
  await visit('physics.jiaoke8-upper-balloon');await change(4,0);await push('右帧放大');await shot(lab,'balloon-scale');
  await visit('physics.suke9-upper-model-evaluation');await change(7,0);await push('120 J');await shot(lab,'efficiency-speed');
  await visit('physics.distinguish-the-purposes-of-neutral-earth-and-metering-in-home-circuit-schematics');await push('计量');await push('乙户');await shot(lab,'house-meter');
  await visit('physics.trace-two-viewing-routes-for-one-point-on-a-submerged-object');await change(3,0);await push('合看');await shot(lab,'two-rays-eye');
  await visit('physics.align-source-lens-and-screen-centers-before-interpreting-a-missing-image');await change(7,0);await push('焦外 12 cm');await shot(lab,'focus-screen');
  await visit('physics.distinguish-repeated-mirror-images-from-multiple-independent-light-sources');await change(6,0);await change(2,1);await push('相对两面');await shot(lab,'opposing-mirrors');
  await visit('physics.jiaoke8-upper-idiom');await change(5,0);await push('水面倒影');await shot(lab,'shadow-and-image');
  await visit('physics.jiaoke8-upper-ultra');await change(3,0);await push('很弱');await shot(lab,'frequency-card');
  await visit('physics.subtract-departure-from-arrival-in-a-matching-railway-segment');await push('全段');await push('三站运行');await shot(lab,'station-departure');
  await visit('physics.suke8-lower-joint');await change(25,0);await push('24 + 16 N');await shot(lab,'cart-opposition');
  await visit('physics.read-a-small-container-deformation-through-a-narrow-liquid-column-and-a-matched-control');await change(40,0);await push('3 mm');await shot(lab,'liquid-column');
  await visit('physics.check-the-validity-of-a-friction-area-comparison');await push('丙');await push('与甲比');await shot(lab,'pressure-area');
  await visit('physics.eight-upper-sound-pick-a-ruler-test-to-isolate-the-vibrating-length');await change(12,0);await push('4 mm');await shot(lab,'vibrating-ruler');
  await visit('physics.lk54-9a-water-evidence');await change(3,0);await push('加同日测量');await shot(lab,'river-clarity');
  await visit('math.angle-bisector-both-interior-and-two-equal-angles');await change(50,0);await change(100,1);await check();await shot(lab,'bisector-interior');
  await visit('math.derive-the-angle-between-adjacent-angle-bisectors-from-their-total');await change(180,0);await change(65,1);await check();await shot(lab,'adjacent-bisectors');
  await visit('math.local-map-frame-origin-orientation-and-units');await change(-2,0);await change(3,1);await push('每格 2 km');await shot(lab,'map-axes');
  await visit('math.locate-a-missing-light-in-a-numbered-formation');await change(2,0);await change(4,1);await push('先排后列');await shot(lab,'seat-order');
  await visit('math.reconstruct-part-coordinates-from-dimension-offsets-and-arc-radius');await change(2,0);await change(1,1);await push('半径 2');await shot(lab,'bore-edge');
  await visit('math.check-if-a-sheet-can-balance-at-a-marked-point');await change(-2,0);await change(5,1);await change(1,2);await check();await shot(lab,'triangle-support');
  await visit('math.circle-tangent-radius-perpendicular');await change(50,0);await change(0,1);await check();await shot(lab,'tangent-rotation');
  await visit('math.locate-the-center-of-a-circular-paper-disk-with-two-right-angle-placements');await change(115,0);await change(90,1);await check();await shot(lab,'diameter-square');
  await visit('math.perpendicular-motion-minimum-separation');await change(5,0);await change(3,1);await check();await shot(lab,'nearest-cars');
  await visit('math.recognize-the-circle-as-an-exact-distance-locus');await change(4,0);await change(3,1);await change(5,2);await check();await shot(lab,'lattice-radius');
  await visit('math.recover-a-circular-arcs-radius-from-three-grid-points');await change(1,0);await change(-1,1);await change(4,2);await push('显示');await shot(lab,'repair-circle');
  await visit('math.bnu-three-upper-opposite-seats');await push('北');await push('原位');await shot(lab,'opposite-view');
  await visit('math.mug-handle-faces-observer');await push('东');await push('原位');await shot(lab,'cup-occlusion');
  await visit('math.recognize-object-view-front-top-side');await change(3,0);await change(1,1);await push('看高度');await shot(lab,'block-views');
  await visit('math.bnu-four-lower-column-cross');await change(2,0);await change(2,1);await push('看高度');await shot(lab,'tower-crosscheck');
  await visit('math.bnu-four-upper-binary-view');await change(3,0);await change(1,1);await change(2,2);await shot(lab,'block-slice');
  await visit('math.reconstruct-a-cube-layout-by-cross-checking-three-views');await change(2,0);await change(1,1);await push('看高度');await shot(lab,'reverse-stack');
  await visit('math.pep5a-view-footprint');await change(3,0);await change(2,1);await push('看高度');await shot(lab,'tower-total');
  await visit('math.project-a-cube-and-a-long-rectangular-block-with-correct-width');await change(3,0);await change(2,1);await change(2,2);await shot(lab,'raised-block');
  await visit('math.fraction-common-denominator');await change(4,0);await change(3,1);await check();await shot(lab,'common-parts');
  await visit('math.grouped-colour-fraction');await change(4,0);await change(3,1);await shot(lab,'grouped-parts');
  await visit('math.rounded-fraction-order-tie');await change(1,0);await push('精确值');await check();await shot(lab,'fraction-precision');
  await visit('math.fraction-division-inverse-multiplication-operator');await change(3,0);await change(4,1);await check();await shot(lab,'cup-division');
  await visit('math.pep6a-operation-map');await change(5,0);await change(3,1);await push('求占比');await shot(lab,'part-unknown');
  await visit('math.pep5a-angle-fan');await change(7,0);await change(4,1);await check();await shot(lab,'fan-angles');
  await visit('math.polygon-fan-count');await change(8,0);await change(5,1);await shot(lab,'polygon-fan');
  await visit('math.check-overdetermined-right-triangle-measurements-against-an-independent-reconstructed-ratio');await change(4,0);await change(3,1);await push('A');await change(5,2);await shot(lab,'measured-hypotenuse');
  await visit('math.pep9b-old-terms');await change(5,0);await change(4,1);await push('B');await shot(lab,'opposite-adjacent');
  await visit('math.solve-a-right-triangle-from-two-legs-with-tangent-and-pythagoras');await change(6,0);await change(4,1);await push('A');await shot(lab,'reference-angle');
  await visit('math.tile-convert-before-cover');await change(7,0);await change(6,1);await shot(lab,'tile-rows');
  await visit('math.linear-balance');await change(3,0);await change(3,1);await push('每盘的一半');await shot(lab,'bean-equation');
  await visit('math.slope-as-rate');await change(5,0);await change(-2,1);await change(1,2);await check();await shot(lab,'two-point-slope');
  await visit('physics.distinguish-an-adjustment-range-from-rated-current');await change(50,0);await push('20 Ω · 1 A');await shot(lab,'rheostat-rating');
  await visit('physics.trace-check-valves-through-two-strokes-of-a-model-pump');await change(3,0);await push('扩腔');await push('出口不严');await shot(lab,'piston-valves');
  await visit('physics.extrapolate-cart-resistance-with-matched-entry-speed');await change(3,0);await push('有阻力');await shot(lab,'coast-comparison');
  await visit('physics.jiaoke8-upper-pinhole');await change(6,0);await change(12,1);await push('竖直');await shot(lab,'pinhole-screen');
  await visit('english.she-eight-lower-distinct-climate-months');await change(12,0);await push('下月');await shot(lab,'wet-month');
  await visit('english.fltrp-seven-lower-distinct-equal-degree');await push('身高');await change(155,0);await shot(lab,'as-tall');
  await visit('english.yilin-eight-upper-distinct-friend-comparison');await push('臂展');await change(165,0);await shot(lab,'arm-reach');
  await visit('english.adverb-comparative-link-to-action-and-degree');await push('四秒后');await change(6,0);await shot(lab,'speed-adverbs');
  await visit('english.r873.018');await push('手里的一只');await change(4,0);await shot(lab,'apple-meaning');
  await visit('english.r873.020');await change(5,0);await change(3,1);await push('数量');await shot(lab,'square-dots');
  await visit('english.r873.035');await push('交换');await push('右杯');await shot(lab,'switch-cups');
  await visit('english.r873.058');await push('图书馆');await push('去图书馆');await shot(lab,'me-too-place');
  await visit('english.r873.061');await change(3,0);await push('书架');await shot(lab,'shelf-books');
  await visit('english.zero-and-first-conditional-choose-general-or-future-outcome');await push('雨天');await push('明天');await shot(lab,'weather-if');
  await visit('english.pep8-communicate-detect-a-condition-chain-that-skips-a-step');await push('雨天');await push('跳步');await shot(lab,'conditional-chain');
  await visit('english.pep8-communicate-move-an-if-clause-without-changing-what-it-controls');await push('雨天');await push('条件在后');await shot(lab,'if-order');
  await visit('english.sflep-nine-lower-keep-a-poems-imagined-condition-in-a-rewrite');await push('想象');await push('雨滴');await shot(lab,'imaginary-rain');
  await visit('english.sh54-six-respond-to-a-check-with-a-correction');await push('记录乙');await push('doesn’t it');await check();await shot(lab,'club-tag');
  await visit('english.fltrp-wusi-nine-distinct-wonder-tag');await push('记录乙');await push('wasn’t it');await shot(lab,'bridge-question');
  await visit('english.sflep-nine-upper-build-positive-tags-after-never-and-hardly');await push('记录乙');await push('does he');await check();await shot(lab,'never-tag');
  await visit('english.kepu8-lower-order-of-prefer');await push('running');await push('换位');await shot(lab,'prefer-choices');
  await visit('english.yilin-eight-lower-prefer-pattern');await push('drawing');await push('换位');await shot(lab,'parallel-prefer');
  await visit('english.landmark-turn-verify-destination-after-route-update');await push('新路线');await change(5,0);await shot(lab,'tree-turn');
  await visit('english.sport-timeline-evidence');await push('下午');await push('Sam');await shot(lab,'race-result');
  await visit('practice.r883.001');await change(4,0);await change(1,1);await shot(lab,'folding-bird');
  await visit('practice.r883.002');await change(4,0);await push('交换位置');await shot(lab,'door-symbol');
  await visit('practice.r883.006');await change(8,0);await shot(lab,'drying-cloth');
  await visit('practice.r883.008');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await shot(lab,'share-a-brush');
  await visit('practice.r883.009');await change(3,0);await shot(lab,'strip-overlap');
  await visit('practice.r883.013');await change(3,0);await push('两盏');await shot(lab,'twin-lamps');
  await visit('practice.r883.015');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(7).click();await shot(lab,'check-person');
  await visit('practice.r883.018');await change(5,0);await shot(lab,'chalk-gap');
  await visit('practice.r883.021');await change(7,0);await push('偏一点');await shot(lab,'disk-turn');
  await visit('practice.r883.023');await push('完成记录');await push('交换任务');await shot(lab,'class-memory');
  await visit('practice.r883.024');await change(4,0);await push('不同意');await shot(lab,'hear-all');
  await visit('practice.r883.025');await change(5,0);await push('黄花');await shot(lab,'bed-count');
  await visit('practice.r883.027');await change(4,0);await push('看不见');await push('记得位置');await shot(lab,'pencil-search');
  await visit('practice.r883.031');await change(2,0);await change(4,1);await shot(lab,'dumpling-margin');
  await visit('practice.r883.033');await change(4,0);await change(3,1);await shot(lab,'full-sheets');
  await visit('practice.r883.035');await change(3,0);await change(1,1);await shot(lab,'print-ledger');
  await visit('practice.r883.037');await change(3,0);await push('显示');await shot(lab,'rotate-sample');
  await visit('practice.r883.039');await change(3,0);await change(4,1);await shot(lab,'fair-receipt');
  await visit('practice.r883.041');await change(6,0);await change(3,1);await shot(lab,'coil-mouth');
  await visit('practice.r883.043');await change(7,0);await change(3,1);await shot(lab,'booth-gap');
  await visit('practice.r883.045');await change(6,0);await change(4,1);await push('至少五格');await shot(lab,'bookmark-depth');
  await visit('practice.r883.047');await change(9,0);await shot(lab,'local-bus');
  await visit('practice.r883.049');await change(2,0);await change(1,1);await shot(lab,'inspection-overlay');
  await visit('practice.r883.051');await change(2,0);await push('斜看');await shot(lab,'storage-walls');
  await visit('practice.r883.053');await change(1982,0);await push('发现时有多久');await shot(lab,'exhibit-ages');
  await visit('practice.r883.055');await push('循环转载');await shot(lab,'message-origins');
  await visit('practice.r883.057');await push('第一份');await push('修模板并重做');await shot(lab,'repair-master');
  await visit('practice.r883.059');await change(4,0);await change(6,1);await shot(lab,'hinge-sweep');
  await visit('practice.r883.061');await push('乙厅');await change(3,0);await push('校徽图案');await shot(lab,'exhibit-key');
  await visit('practice.r883.063');await push('采纳提议');await change(11,0);await shot(lab,'proposal-versions');
  await visit('practice.r883.065');await change(6,0);await shot(lab,'leaf-sacks');
  await visit('practice.r883.067');await change(3,0);await shot(lab,'project-overlap');
  await visit('practice.r883.071');await push('材料形成');await shot(lab,'event-document');
  await visit('practice.r883.073');await push('个人小份');await push('分两次');await change(2,0);await shot(lab,'meal-arrangement');
  await visit('practice.r883.074');await push('地点和现象');await push('标牌缺字');await shot(lab,'report-points');
  await visit('practice.r883.075');await change(9,0);await change(16,1);await shot(lab,'stall-costs');
  await visit('practice.r883.077');await change(5,0);await push('4 位');await shot(lab,'image-bits');
  await visit('practice.r883.078');await push('乙站');await push('目录');await shot(lab,'host-and-path');
  await visit('practice.r883.079');await change(4,0);await change(2,1);await change(10,2);await shot(lab,'light-strip');
  await visit('practice.r883.081');await change(2015,0);await shot(lab,'interval-note');
  await visit('practice.r883.082');await change(3,0);await push('腾空后换');await shot(lab,'stand-handover');
  await visit('practice.r883.083');await change(3,0);await push('两格');await shot(lab,'gate-lag');
  await visit('practice.r883.084');await push('转九十度');await change(7,0);await shot(lab,'print-orientation');
  await visit('practice.r883.085');await push('留一段桥');await change(3,0);await shot(lab,'island-bridge');
  await visit('practice.r883.087');await push('上端支路');await push('增加');await shot(lab,'branch-guide');
  await visit('practice.r883.089');await change(4,0);await push('最外张');await push('背面');await shot(lab,'fold-pages');
  await visit('practice.r883.090');await change(2,0);await shot(lab,'linked-scale');
  await visit('practice.r883.091');await change(1,0);await change(3,1);await shot(lab,'water-spread');
  const savedProgress=()=>p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('knowhow.study.v2'))?.done??{}));
  const saved=await savedProgress();
  await visit('math.bnu-four-lower-column-cross');
  const height=active.locator('.project-tools input').first();
  assert.equal(await height.inputValue(),'0');
  await chooseDiagram(0,1);
  assert.equal(await height.inputValue(),'1');
  await chooseDiagram(0,2);
  assert.match(await active.locator('.topic-result').first().innerText(),/正面 1、2、1 层，右面 2、2 层/);
  await height.press('ArrowRight');
  assert.equal(await height.inputValue(),'3');
  await active.locator('.topic-head button').first().click();
  assert.equal(await height.inputValue(),'0');
  await visit('english.fltrp-seven-upper-distinct-preference-order');
  await chooseDiagram(0,1);
  await chooseDiagram(1,1);
  assert.match(await active.locator('.project-legends').innerText(),/^I prefer pears to apples\./);
  await push('遮住字幕');
  assert.equal(await active.getByText('显示字幕',{exact:true}).count(),1);
  await push('显示字幕');
  assert.equal(await savedProgress(),saved);
  await visit('math.perpendicular-motion-minimum-separation');
  await change(5);await change(3,1);await check();
  assert.match(await active.locator('.topic-result').first().innerText(),/3 s 最近/);
  assert.equal(await savedProgress(),saved);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics883){
      const cls='.terra883',key=topic883Key;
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
    return {geography:Object.keys(geography883Labs).length,physics:Object.keys(physics883Labs).length,models:Object.keys(models883Labs).length,newLessons:topics883.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R883',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
