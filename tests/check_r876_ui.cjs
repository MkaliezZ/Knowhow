// node tests/check_r876_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('physics.jiaoke8-upper-spectrum');await change(288,0);await change(5,1);await push('加密近似');await push('白光');await shot(lab,'prism-bench');
  await visit('physics.use-a-fixed-retina-screen-model-to-distinguish-front-and-back-focus-and-counteract-it-with-a-lens');await change(6.25,0);await change(-1.25,1);await push('另看原焦点');await shot(lab,'retina-correction');
  await visit('physics.compare-the-intermediate-images-in-a-microscope-and-a-refracting-telescope');await push('近处小样');await change(7,0);await push('穿过目镜');await shot(lab,'lens-instrument');
  await visit('physics.compose-objective-and-eyepiece-magnification-in-a-microscope');await change(20,0);await change(15,1);await push('纤维');await shot(lab,'two-stage-magnification');
  await visit('physics.choose-convex-or-concave-mirror-by-viewing-field-or-outgoing-beam');await push('凸面');await change(80,0);await change(30,1);await push('眼睛观察');await shot(lab,'mirror-field');
  await visit('physics.sk8u-curved-mirror');await push('凸面');await change(68,0);await change(38,1);await push('显示虚焦点');await shot(lab,'curved-focus');
  await visit('physics.jiaoke8-upper-recombine');await change(300,0);await change(3,1);await push('重新汇合');await push('白光');await shot(lab,'light-reunion');
  await visit('physics.jiaoke8-upper-show');await change(20,0);await change(26,1);await push('全开');await change(-4,2);await shot(lab,'stage-mixer');
  await visit('physics.predict-the-color-in-overlapping-regions-of-red-green-and-blue-light-on-a-white-screen');await change(4,0);await change(22,1);await push('全开');await change(0,2);await shot(lab,'spot-sample');
  await visit('physics.sk8u-colour-screen');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await change(6,0);await shot(lab,'subpixel-panel');
  await visit('physics.count-supporting-rope-segments-across-the-moving-boundary');await change(20,0);await push('丙');await push('承重段');await shot(lab,'supporting-strands');
  await visit('physics.suke9-upper-swing-energy');await change(55,0);await change(31,1);await push('标出对称点');await shot(lab,'swing-pair');
  await visit('physics.kinetic-potential-tradeoff');await change(4,0);await change(2,1);await change(73,2);await shot(lab,'mechanical-balance');
  await visit('physics.eight-lower-test-equal-height-states-by-summing-mechanical-energy');await change(0.9,0);await change(6,1);await change(1,2);await change(85,3);await shot(lab,'equal-level-pass');
  await visit('physics.ramp-push-distance');await change(5,0);await change(1.6,1);await change(55,2);await change(80,3);await shot(lab,'incline-work');
  await visit('physics.suke9-upper-bounce-loss');await change(1.7,0);await change(0.9,1);await change(83,2);await shot(lab,'rebound-heights');
  await visit('physics.account-for-initial-kinetic-energy-when-a-ball-rebounds-above-its-release-height');await change(2,0);await change(3,1);await change(35,2);await change(86,3);await shot(lab,'bounce-loss');
  await visit('physics.sand-depth-indicator');await change(300,0);await change(30,1);await change(4,2);await change(96,3);await shot(lab,'table-imprint');
  await visit('physics.compare-pulley-force-direction-and-travel-with-a-direct-pull-baseline');await change(28,0);await push('两股向下拉');await change(16,1);await shot(lab,'force-baseline');
  await visit('physics.distinguish-fixed-and-moving-pulleys-by-which-center-travels');await change(30,0);await push('加转向轮');await push('起点重影');await shot(lab,'moving-wheel');
  await visit('physics.trace-free-end-distance-from-moving-segments');await change(64,0);await push('乙');await change(32,1);await shot(lab,'rope-travel');
  await visit('physics.use-an-origin-line-and-axis-units-to-interpret-an-iu-plot');await change(4,0);await change(25,1);await push('变化负载');await shot(lab,'current-slope');
  await visit('physics.balance-branch-currents-at-splitting-and-merging-junctions');await change(130,0);await change(250,1);await push('汇合');await shot(lab,'merge-currents');
  await visit('physics.circuit-parallel-voltage');await change(4.5,0);await push('闭合');await change(45,1);await shot(lab,'branch-terminals');
  await visit('physics.distinguish-series-voltage-addition-from-equal-sharing');await change(6,0);await change(42,1);await push('乙段');await shot(lab,'uneven-potentials');
  await visit('physics.suke9-upper-slider-current');await change(5,0);await change(13,1);await change(40,2);await shot(lab,'series-load');
  await visit('physics.compare-resistive-heating-with-current-squared-and-a-controlled-duration');await change(15,0);await change(15,1);await push('串联');await shot(lab,'resistance-heat');
  await visit('physics.suke9-lower-square');await change(16,0);await change(25,1);await change(0.5,2);await shot(lab,'current-squared');
  await visit('physics.bound-a-safe-current-by-comparing-candidate-simple-circuit-resistances');await change(48,0);await change(6,1);await change(150,2);await shot(lab,'current-limit');
  await visit('physics.suke9-upper-control-review');await change(40,0);await change(32,1);await shot(lab,'control-voltage');
  await visit('physics.jiaoke8-upper-timbre');await change(38,0);await change(200,1);await push('20 ms');await shot(lab,'timbre-scan');
  await visit('physics.jiaoke8-upper-reflection');await change(24,0);await change(18,1);await change(45,2);await shot(lab,'echo-depth');
  await visit('physics.jiaoke8-upper-fork');await change(55,0);await push('振动');await push('起初接触');await shot(lab,'tuning-ball');
  await visit('physics.distinguish-the-presence-of-a-reflection-from-a-separately-heard-echo');await change(27,0);await change(125,1);await change(100,2);await shot(lab,'echo-threshold');
  await visit('physics.eight-upper-sound-track-a-propagating-disturbance-without-moving-all-medium');await change(8.2,0);await push('B');await shot(lab,'particle-wave');
  await visit('physics.suke9-lower-wave-product');await change(45,0);await change(3.5,1);await change(8,2);await shot(lab,'wave-track');
  await visit('physics.sk8u-wave-scales');await change(87,0);await change(6,1);await change(25,2);await shot(lab,'timebase-check');
  await visit('physics.sk8u-drum-loudness');await change(61,0);await push('重');await change(1,1);await shot(lab,'drum-displacement');
  await visit('science.sundial-design-angle-and-test');await change(40,0);await shot(lab,'dial-latitude');
  await visit('science.earth-curvature-hull-horizon-model');await change(128,0);await push('曲面');await push('无遮挡物');await shot(lab,'hull-curvature');
  await visit('science.wheel-tread-grip-comparison');await change(5,0);await push('两种轮面');await shot(lab,'tread-distance');
  await visit('science.air-release-direction-tethered-model');await change(63,0);await push('向右');await push('完整');await shot(lab,'balloon-track');
  await visit('science.compare-sliding-friction-after-changing-load-on-one-surface');await change(72,0);await push('加钩码');await shot(lab,'plank-load');
  await visit('science.light-level-falloff-same-sensor');await change(48,0);await push('三孔对齐');await push('朝向灯');await shot(lab,'aligned-light');
  await visit('science.interval-rain-depth-after-a-gauge-reset');await change(4,0);await push('上午清空');await shot(lab,'rain-carry');
  await visit('science.rainfall-gauge-level-surface');await change(59,0);await push('同时 20 分钟');await shot(lab,'rain-position');
  await visit('science.compare-weather-using-local-visible-signs');await push('云多');await push('正在落');await push('旗飘动');await shot(lab,'weather-frame');
  await visit('science.wind-direction-origin-vane');await change(5,0);await push('旗带');await shot(lab,'wind-bearing');
  await visit('science.junior-carbon-ledger');await change(125,0);await push('某区 540');await shot(lab,'emissions-balance');
  await visit('science.solid-thermal-expansion-evidence');await change(8,0);await push('升温');await shot(lab,'copper-ring');
  await visit('science.thermal-expansion-fit-gap');await change(3,0);await push('4 格');await shot(lab,'expansion-joint');
  await visit('science.thermal-radiation-through-gap');await change(70,0);await push('等距传感器');await shot(lab,'heat-panel');
  await visit('science.dissolving-speed-fair-comparison');await change(25,0);await push('都看颗粒');await shot(lab,'sugar-clock');
  await visit('science.inhaled-exhaled-gas-evidence');await push('二氧化碳');await push('0 到 5%');await shot(lab,'breath-bands');
  await visit('science.separate-scale-boundary-from-atom-conservation');await change(85,0);await push('开放');await shot(lab,'scale-atoms');
  await visit('science.ozone-depletion-versus-greenhouse-warming');await change(83,0);await push('地表红外');await push('被吸收');await shot(lab,'sky-absorption');
  await visit('science.junior-cover-runoff-comparison');await push('等坡');await push('泥沙');await shot(lab,'soil-collection');
  await visit('science.runoff-ground-cover-compare');await change(94,0);await push('200 毫升');await push('未收集');await shot(lab,'runoff-remainder');
  await visit('science.observe-goldfish-from-body-outline-to-fins');await push('侧鳍');await change(5,0);await shot(lab,'fish-observation');
  await visit('science.recognize-flower-petals-and-compare-visible-shapes');await push('花蕊');await push('乙花');await shot(lab,'flower-view');
  await visit('science.insect-body-traits-and-classification');await push('胸');await push('全图');await shot(lab,'insect-thorax');
  await visit('science.leaf-light-product-comparison');await push('遮光');await push('检测');await push('已排除干扰');await shot(lab,'starch-patch');
  await visit('science.junior-plant-respiration-dark');await change(21,0);await push('呼吸');await shot(lab,'seed-night');
  await visit('science.seed-germination-needs');await change(9,0);await push('第 6 天');await shot(lab,'sprout-count');
  await visit('science.plant-leaf-water-loss-record');await change(3,0);await push('仅枝叶');await shot(lab,'leaf-sleeve');
  await visit('science.match-sensory-organs-to-stimuli-and-signals');await change(78,0);await push('光');await shot(lab,'sensory-course');
  await visit('science.magnet-attraction-through-spacer');await change(69,0);await push('铁');await shot(lab,'board-magnet');
  await visit('science.common-metals-match-names-and-purposes');await change(82,0);await push('电线');await shot(lab,'wire-layers');
  await visit('science.connect-a-frame-and-document-tool-uses');await change(4,0);await push('放上');await shot(lab,'paper-pivot');
  await visit('science.sound-spreading-around-source');await change(6,0);await push('等距');await shot(lab,'sound-orbit');
  await visit('science.water-downhill-route');await change(6,0);await push('通畅');await shot(lab,'channel-slope');
  await visit('science.solar-model-size-and-spacing');await change(169,0);await push('仅示意大小');await shot(lab,'lunar-spacing');
  await visit('science.solar-system-small-bodies-and-meteor-evidence');await change(73,0);await push('进入大气');await shot(lab,'meteor-entry');
  await visit('science.satellite-use-and-space-mission-constraints');await change(69,0);await push('遥感');await shot(lab,'orbit-signal');
  await visit('science.identify-boat-parts-and-compare-types');await push('船头');await push('帆船');await shot(lab,'sail-parts');
  await visit('science.water-clear-versus-container-color');await change(76,0);await push('蓝色');await shot(lab,'liquid-color');
  await visit('civics.modernization-claim-needs-more-than-an-output-count');await change(4,0);await push('三区轮流');await change(3,1);await shot(lab,'service-reach');
  await visit('civics.needs-and-provision');await change(3,0);await change(1,1);await shot(lab,'village-library');
  await visit('civics.output-level-and-rank');await push('本地生产向外卖');await change(80,0);await shot(lab,'goods-border');
  await visit('civics.oversight-prevention');await change(4,0);await change(2,1);await shot(lab,'boxes-passage');
  await visit('civics.pair-a-travel-milestone-with-its-everyday-use');await change(4,0);await push('晚一站');await shot(lab,'train-delay');
  await visit('civics.people-first-needs');await change(4,0);await change(60,1);await push('大字');await push('推车人');await shot(lab,'civic-entry');
  await visit('civics.pep-eight-upper-interaction');await change(10,0);await push('在线时交谈');await shot(lab,'schools-live');
  await visit('civics.pep-eight-upper-online-service');await change(160,0);await change(6,1);await change(50,2);await shot(lab,'book-receipt');
  await visit('civics.pep-one-lower-each-generation');await change(3,0);await push('询问要不要坐下');await shot(lab,'picture-height');
  await visit('civics.pep54-9b-distribution-participation');await change(40,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await shot(lab,'share-table');
  await visit('civics.plan-a-heritage-route-around-observable-evidence');await push('馆藏图');await push('当代织品');await change(5,0);await shot(lab,'heritage-weave');
  await visit('civics.problem-and-system');await change(2,0);await change(3,1);await change(3,2);await shot(lab,'gate-queue');
  await visit('civics.protect-child-situation');await change(4,0);await change(3,1);await push('放大标识');await shot(lab,'shelf-access');
  await visit('civics.read-a-water-area-signage-map-by-its-provided-labels');await push('乙水池');await push('蓝色');await push('维持原记录');await shot(lab,'pool-legend');
  await visit('civics.recognize-accessible-information-in-a-public-service');await push('打开广播');await push('打开字幕');await push('仍是旧地点');await shot(lab,'news-captions');
  await visit('civics.recognize-new-courteous-speaking-as-learned-ability-from-an-observed-change');await change(4,0);await push('请让我取书。');await shot(lab,'speaking-turns');
  await visit('civics.role-metaphors');await push('已收集');await push('已转达');await change(2,0);await push('带头分类');await shot(lab,'civic-bridge');
  await visit('civics.role-model-transfer');await change(4,0);await push('根据记录调整');await push('打开过程');await shot(lab,'bridge-review');
  await visit('civics.separate-a-facility-observation-from-a-use-suggestion');await change(2,0);await push('绿线');await push('挪开海报');await shot(lab,'board-obstruction');
  await visit('civics.separate-participant-counts-from-cooperation-document-counts');await change(12,0);await change(4,1);await change(20,2);await push('参与单位');await shot(lab,'partners-papers');
  await visit('civics.supervision-levels');await push('地方监察委员会');await push('未连全国人大');await push('未连其常委会');await push('连产生它的机关');await push('连上一级监委');await shot(lab,'supervisory-lines');
  await visit('civics.trace-false-ad-effects-across-people');await change(4,0);await push('分给大家');await push('写六支');await shot(lab,'actual-pack');
  await visit('civics.uneven-development-readable-indicators');await change(6,0);await push('优先有夜间需要者');await push('查看需求');await shot(lab,'evening-counter');
  await visit('civics.water-all-neighbors');await push('开田边闸');await push('开草地闸');await change(100,0);await shot(lab,'water-gates');
  await visit('practice.r876.001');await change(4,0);await shot(lab,'disc-projection');
  await visit('practice.r876.009');await change(6,0);await shot(lab,'puppet-entry');
  await visit('practice.r876.014');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await change(6,0);await shot(lab,'paper-weaving');
  await visit('practice.r876.019');await change(3,0);await push('第三株旁');await shot(lab,'tree-location');
  await visit('practice.r876.024');await change(3,0);await change(5,1);await shot(lab,'paint-gap');
  await visit('practice.r876.025');await change(4,0);await shot(lab,'eave-length');
  await visit('practice.r876.031');await change(3,0);await change(7,1);await shot(lab,'checkout-placement');
  await visit('practice.r876.032');await change(3,0);await change(5,1);await shot(lab,'shift-overlap');
  await visit('practice.r876.037');await change(2,0);await change(1,1);await shot(lab,'bottle-log');
  await visit('practice.r876.046');await change(7,0);await push('四格');await shot(lab,'rope-rings');
  await visit('practice.r876.048');await push('两站都去');await change(5,0);await shot(lab,'trip-proof');
  await visit('practice.r876.051');await change(7,0);await push('两路都减半');await shot(lab,'signal-peaks');
  await visit('practice.r876.052');await change(3,0);await change(2,1);await shot(lab,'stack-contact');
  await visit('practice.r876.054');await change(4,0);await shot(lab,'roof-section');
  await visit('practice.r876.008');await change(2,0);await shot(lab,'group-photo');
  await visit('practice.r876.041');await change(4,0);await change(6,1);await shot(lab,'stock-split');
  await visit('practice.r876.057');await change(2,0);await change(3,1);await shot(lab,'sound-blocks');
  await visit('practice.r876.065');await change(3,0);await push('左端');await shot(lab,'hinge-path');
  await visit('practice.r876.069');await change(2,0);await shot(lab,'crossing-levels');
  await visit('practice.r876.073');await change(3,0);await push('二十格');await shot(lab,'wrap-overlap');
  await visit('practice.r876.077');await change(2,0);await push('裁取中央');await shot(lab,'frame-clip');
  await visit('practice.r876.083');await change(5,0);await change(2,1);await shot(lab,'mixed-origin');
  await visit('practice.r876.085');await change(4,0);await change(6,1);await shot(lab,'corner-sweep');
  await visit('practice.r876.086');await change(5,0);await change(2,1);await change(2,2);await shot(lab,'vehicle-tail');
  await visit('practice.r876.087');await change(5,0);await push('围成环');await shot(lab,'paper-links');
  await visit('practice.r876.089');await change(3,0);await change(2,1);await shot(lab,'album-gutter');
  const caption=()=>active.locator('.project-legends').textContent();
  await visit('physics.count-supporting-rope-segments-across-the-moving-boundary');
  await change(20);await push('丙');await push('承重段');
  assert.match(await caption(),/升高 20 cm，绳端下移 80 cm/);
  await active.locator('.h876-archive summary').click();
  await push('保留这一幅');
  await push('放大');await push('向右看');
  const view=active.locator('.h876-still svg');
  const bounds=(await view.getAttribute('viewBox')).split(' ').map(Number);
  assert.equal(bounds[2],180);assert(bounds[0]>90);
  await push('下一步');assert.match(await caption(),/升高 21 cm，绳端下移 84 cm/);
  await push('甲');await push('恢复这一组');
  assert.match(await caption(),/升高 20 cm，绳端下移 80 cm/);
  assert.deepEqual((await view.getAttribute('viewBox')).split(' ').map(Number),bounds);
  await visit('science.sundial-design-angle-and-test');
  await change(75);
  assert.match(await caption(),/75° = 15°/);
  await chooseDiagram(0,40);
  assert.match(await caption(),/40° = 50°/);
  await visit('science.junior-carbon-ledger');
  await chooseDiagram(0,540);
  assert.match(await caption(),/540 − 540 = 0 吨/);
  await chooseDiagram(0,125);
  assert.match(await caption(),/540 − 125 = 415 吨/);
  await visit('civics.problem-and-system');
  await change(0);await change(3,1);await change(2,2);
  assert.match(await caption(),/最多 9 人/);
  await change(2);
  assert.match(await caption(),/最多 3 人/);
  await visit('civics.recognize-accessible-information-in-a-public-service');
  await chooseDiagram(1,1);
  assert.match(await caption(),/有 2 人/);
  await push('仍是旧地点');
  assert.match(await caption(),/有 1 人/);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics876){
      const cls='.terra876',key=topic876Key;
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
    return {physics:Object.keys(physics876Labs).length,science:Object.keys(science876Labs).length,civics:Object.keys(civics876Labs).length,newLessons:topics876.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R876',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
