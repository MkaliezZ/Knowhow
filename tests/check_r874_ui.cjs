// node tests/check_r874_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('science.earth-shape-evidence-and-model');await change(38,0);await push('球面');await shot(lab,'sail-horizon');
  await visit('science.measure-earth-shape-by-shadows-and-orbits');await change(7.2,0);await shot(lab,'arc-mileage');
  await visit('science.astronomical-models-and-changing-evidence');await change(112,0);await push('椭圆轨道');await shot(lab,'orbit-centers');
  await visit('science.chinese-astronomy-discovery-and-instrument');await change(10,0);await push('次夜目标');await shot(lab,'sky-pulses');
  await visit('science.sun-and-moon-features');await change(3.5,0);await push('视角模型');await shot(lab,'disk-angle');
  await visit('science.flight-diagram-air-forces-identify');await change(3,0);await push('向左');await shot(lab,'aircraft-forces');
  await visit('science.moon-crater-model-limits');await change(64,0);await push('较高');await push('同种粉面');await shot(lab,'sand-impact');
  await visit('science.distinguish-forces-by-contact-and-deformation');await change(76,0);await push('杯子离桌');await shot(lab,'cup-contact');
  await visit('science.instrument-types-and-vibration-source');await change(70,0);await push('鼓');await shot(lab,'drum-pulse');
  await visit('science.static-separate-by-magnet');await change(64,0);await push('铁屑和铝片');await shot(lab,'sweep-iron');
  await visit('science.switch-materials-and-safe-design');await push('合上');await push('金属');await shot(lab,'circuit-breaks');
  await visit('science.thermal-radiation-no-medium');await change(83,0);await push('近真空');await push('照射');await shot(lab,'radiation-vacuum');
  await visit('science.track-valence-electrons-during-bonding');await change(80,0);await push('电子共享');await shot(lab,'electron-bond');
  await visit('science.burning-products-and-air-composition');await change(70,0);await push('氧气变化');await shot(lab,'belljar-observe');
  await visit('science.choose-separation-methods-by-properties');await change(3,0);await push('盐沙铁');await shot(lab,'salt-filter');
  await visit('science.separate-water-composition-from-physical-form');await change(60,0);await push('冰融化');await shot(lab,'ice-particles');
  await visit('science.earth-material-weathering');await change(81,0);await push('同一块');await shot(lab,'rock-cracks');
  await visit('science.junior-read-landscape-history');await change(660,0);await push('原位岩层');await shot(lab,'paired-valleys');
  await visit('science.junior-weather-window');await change(23,0);await push('夏季均温');await shot(lab,'season-samples');
  await visit('science.local-weather-effect-on-activity');await push('之后');await push('鸟飞起');await shot(lab,'weather-birds');
  await visit('science.model-and-engineering-use-from-records');await change(8,0);await push('分水口');await shot(lab,'branch-gate');
  await visit('science.read-energy-source-versus-device');await change(74,0);await push('水能');await push('原设备');await shot(lab,'wheel-drive');
  await visit('science.junior-single-cell-life-record');await change(28,0);await push('草履虫');await shot(lab,'paramecium-track');
  await visit('science.junior-digestion-and-absorption');await change(67,0);await push('食物去向');await shot(lab,'digestive-journey');
  await visit('science.junior-habitat-adaptation-observations');await change(87,0);await push('各 10 分钟');await shot(lab,'webbed-toes');
  await visit('science.junior-origin-versus-evolution');await change(3,0);await push('早期环境');await shot(lab,'strata-follow');
  await visit('science.population-community-and-ecosystem-boundaries');await push('生态系统');await push('仅东池');await shot(lab,'pond-edges');
  await visit('science.rare-animals-and-protection');await change(82,0);await push('保留通道');await shot(lab,'forest-link');
  await visit('science.junior-plant-reproduction-source');await change(84,0);await push('含来源');await shot(lab,'plant-origin');
  await visit('science.observe-campus-plants-and-check-their-signs');await push('放大');await push('甲');await shot(lab,'petal-lens');
  await visit('science.soil-as-home-with-observed-use');await change(86,0);await push('蚯蚓');await shot(lab,'soil-tunnel');
  await visit('science.soil-components-settling-observe');await change(75,0);await push('杯底');await shot(lab,'soil-cup');
  await visit('chemistry.beijing-nine-upper-bj-radiation');await push('地表红外');await change(5,0);await change(3,1);await push('示意大气发射');await shot(lab,'infrared-paths');
  await visit('chemistry.compare-photovoltaic-installations-by-matched-output-period-and-area');await change(5,0);await change(15,1);await push('同月');await push('附电表记录');await shot(lab,'panel-meter');
  await visit('chemistry.field-runoff-indicators');await change(2,0);await push('磷');await push('原观测点');await push('并读');await shot(lab,'river-nutrients');
  await visit('chemistry.pair-a-water-conservation-message-with-a-record-that-could-check-it');await change(500,0);await change(150,1);await push('另附人日数');await shot(lab,'water-audit');
  await visit('chemistry.compare-space-material-and-energy-designs-with-mission-specific-measurements');await change(6,0);await change(4,1);await change(4,2);await push('在轨短测');await shot(lab,'orbit-panels');
  await visit('chemistry.hujiao-nine-upper-folio-147');await change(2,0);await push('光能');await shot(lab,'fixed-carbon');
  await visit('chemistry.beijing-nine-upper-approximate-volume');await change(20.4,0);await push('0.1 mL');await push('另有读数截图');await shot(lab,'mark-precision');
  await visit('chemistry.different-sensor-axes');await change(15,0);await change(10,1);await push('打开');await push('同一组');await shot(lab,'sensor-axes');
  await visit('chemistry.beijing9-lower-element-list');await push('元素质量排序');await change(3,0);await push('展开');await shot(lab,'sea-elements');
  await visit('chemistry.distinguish-carbon-dioxide-identification-from-water-response-and-dilution');await push('指示色');await change(2,0);await push('保持不变');await shot(lab,'controls-paired');
  await visit('chemistry.hujiao-nine-upper-folio-151');await change(1,0);await push('C 在上');await push('瓶中');await shot(lab,'bottle-depth');
  await visit('chemistry.cabbage-colour-claim');await change(7,0);await push('紫');await push('同批');await shot(lab,'indicator-tint');
  await visit('chemistry.distinguish-apparatus-cleanliness-from-substance-purity');await change(4,0);await change(3,1);await push('整面');await shot(lab,'water-film');
  await visit('chemistry.classify-a-metal-product-from-composition-and-a-separate-property-card');await change(6,0);await change(3,1);await push('另有韧性');await shot(lab,'alloy-compare');
  await visit('chemistry.separate-a-fast-surface-change-from-longer-term-material-case-data');await change(4,0);await push('含内部检查');await push('相同');await shot(lab,'section-metal');
  await visit('chemistry.beijing9-lower-role');await change(5,0);await push('圆丝');await push('查看导线');await shot(lab,'wire-form');
  await visit('chemistry.classify-separate-product-parts-by-their-own-material-records');await change(5,0);await push('护片');await change(3,1);await shot(lab,'parts-explode');
  await visit('chemistry.hujiao-nine-upper-folio-114');await change(4,0);await push('附同号鉴别');await push('放大火焰');await shot(lab,'torch-lens');
  await visit('chemistry.hujiao-nine-upper-folio-174');await change(3,0);await change(4,1);await push('找回记录');await shot(lab,'metal-filter');
  await visit('chemistry.beijing9-lower-indigo');await change(3,0);await change(7,1);await push('总质量 200 g');await shot(lab,'indigo-fold');
  await visit('chemistry.beijing9-lower-resin-mark');await change(3,0);await push('乙');await push('对照表 B');await shot(lab,'plastic-codes');
  await visit('chemistry.trace-digestion-products-and-oxidation-as-different-fates-of-food-nutrients');await change(4,0);await change(4,1);await push('另看能量');await shot(lab,'nutrients-path');
  await visit('it.protocol-encode-order-reassemble@it.protocol-encode-order-reassemble.r71-missing-packet-transfer');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(7).click();await push('按编号');await shot(lab,'message-parts');
  await visit('it.encode-color-pixels-with-a-palette@it.encode-color-pixels-with-a-palette.q2');await change(9,0);await change(3,1);await push('斜纹');await change(6,2);await shot(lab,'pixel-banner');
  await visit('it.combine-switch-conditions-and-or-not@it.combine-switch-conditions-and-or-not.it6-guide-l07-basic');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await push('与');await push('标出差异');await shot(lab,'corner-light');
  await visit('it.identify-signal-in-rule-action-out@it.identify-signal-in-rule-action-out.q1');await change(5,0);await change(3,1);await change(3,2);await push('冻结在初值');await shot(lab,'counter-route');
  await visit('it.test-controller-with-recorded-input-sequence@it.test-controller-with-recorded-input-sequence.anhui6-upper-p033-basic');await change(2,0);await push('通过时放下');await push('对照记录');await shot(lab,'gate-playback');
  await visit('it.read-trend-on-a-time-axis@it.read-trend-on-a-time-axis.it8-l19-p090-basic');await change(23,0);await change(3,1);await push('一起看');await shot(lab,'trends-mean');
  await visit('it.compute-grid-updates-from-one-saved-generation@it.compute-grid-updates-from-one-saved-generation.q1');await change(2,0);await push('从左覆盖');await change(5,1);await shot(lab,'moving-bit');
  await visit('it.apply-a-transition-rule-to-the-current-state@it.apply-a-transition-rule-to-the-current-state.it6-guide-l21-basic');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await change(70,0);await push('与');await shot(lab,'cabin-inputs');
  await visit('it.apply-a-transition-rule-to-the-current-state@it.apply-a-transition-rule-to-the-current-state.it6-guide-l24-basic');await change(70,0);await change(40,1);await change(30,2);await shot(lab,'turn-indicator');
  await visit('it.prioritize-a-stop-condition-in-a-simulation@it.prioritize-a-stop-condition-in-a-simulation.q2');await change(5,0);await push('提前');await push('等新确认');await shot(lab,'restart-belt');
  await visit('it.adjust-a-model-parameter-using-labeled-training-errors@it.adjust-a-model-parameter-using-labeled-training-errors.q2');await change(6,0);await push('甲和乙');await push('看当前结果');await shot(lab,'sample-split');
  await visit('it.combine-context-using-position-specific-attention-weights@it.combine-context-using-position-specific-attention-weights.q1');await change(2,0);await change(8,1);await change(25,2);await push('原位');await shot(lab,'clue-weights');
  await visit('it.isolate-decoding-temperature-from-training-data-and-prompt@it.isolate-decoding-temperature-from-training-data-and-prompt.q1');await change(2,0);await change(57,1);await push('并排看温度 1');await shot(lab,'temp-sampling');
  await visit('it.trace-a-sliding-filter-to-extract-local-image-features@it.trace-a-sliding-filter-to-extract-local-image-features.q1');await change(3,0);await change(9,1);await push('右减左');await shot(lab,'gray-window');
  await visit('it.propagate-features-through-a-small-network@it.propagate-features-through-a-small-network.q1');await change(3,0);await change(4,1);await push('负数归零');await change(2,2);await shot(lab,'hinge-output');
  await visit('it.build-labeled-class-references-and-check-ambiguous-assignments@it.build-labeled-class-references-and-check-ambiguous-assignments.glossary-classification-basic');await change(18,0);await change(10,1);await change(20,2);await shot(lab,'button-distance');
  await visit('it.validate-a-linear-regression-on-new-numeric-records@it.validate-a-linear-regression-on-new-numeric-records.q1');await change(4,0);await change(18,1);await change(2,2);await push('两条');await shot(lab,'estimate-residual');
  await visit('pe.pause-name-a-feeling-and-reset-a-team-task@pe.pause-name-a-feeling-and-reset-a-team-task.sj3-8-transfer');await push('约好轮换');await push('乙来接');await push('第二轮');await change(3,0);await shot(lab,'relay-order');
  await visit('labor.read-a-craft-diagram-before-choosing-a-process@labor.read-a-craft-diagram-before-choosing-a-process.q1');await change(5,0);await change(150,1);await push('12 格');await shot(lab,'fold-bookmark');
  await visit('practice.primary-values@practice.primary-values.guide-2017-s36-basic');await change(7,0);await change(4,1);await change(90,2);await shot(lab,'cart-passage');
  await visit('practice.design-make@practice.design-make.guide-2017-s36-basic');await change(7,0);await change(9,1);await change(65,2);await push('开放');await shot(lab,'pocket-slot');
  await visit('practice.career-context@practice.career-context.guide-2017-s36-basic');await push('蓝色');await push('杯子');await push('圆点');await change(3,0);await shot(lab,'found-items');
  await visit('labor.r874.004');await change(8,0);await push('放平');await shot(lab,'pack-zip');
  await visit('labor.r874.008');await change(2,0);await change(4,1);await shot(lab,'paper-wings');
  await visit('labor.r874.018');await change(4,0);await push('宽条');await shot(lab,'paper-hull');
  await visit('labor.r874.019');await change(4,0);await push('尖');await shot(lab,'clay-ears');
  await visit('labor.r874.022');await change(4,0);await push('保留');await shot(lab,'layer-dots');
  await visit('labor.r874.029');await push('外侧左半');await push('合起正面');await shot(lab,'greeting-open');
  await visit('labor.r874.034');await change(50,0);await push('长');await shot(lab,'lantern-curve');
  await visit('labor.r874.046');await change(5,0);await change(3,1);await shot(lab,'garden-clock');
  await visit('labor.r874.049');await change(4,0);await push('幕上');await shot(lab,'fan-curtain');
  await visit('labor.r874.054');await change(3,0);await change(7,1);await shot(lab,'sliding-joint');
  await visit('labor.r874.058');await change(9,0);await push('二十格');await shot(lab,'cup-segments');
  await visit('labor.r874.062');await change(3,0);await push('横放');await shot(lab,'case-packing');
  await visit('labor.r874.069');await push('乙');await push('循环顺序');await push('不换');await shot(lab,'ribbon-cross');
  await visit('labor.r874.072');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await push('乙');await shot(lab,'dye-boundary');
  await visit('labor.r874.077');await change(75,0);await change(45,1);await change(5,2);await shot(lab,'lid-sweep');
  await visit('labor.r874.078');await change(4,0);await change(11,1);await shot(lab,'rounded-tray');
  await visit('labor.r874.082');await change(4,0);await push('上行顺路');await change(2,1);await shot(lab,'lift-stops');
  await visit('labor.r874.089');await change(6,0);await change(3,1);await shot(lab,'service-overlap');
  await visit('labor.r874.091');await change(20,0);await change(8,1);await shot(lab,'tilt-water');
  await visit('labor.r874.092');await change(5,0);await push('调转右鞋');await shot(lab,'pair-shoes');
  await visit('labor.r874.097');await change(2,0);await push('每个人');await shot(lab,'vote-stars');
  await visit('labor.r874.098');await change(3,0);await push('铺满');await shot(lab,'scale-board');
  await visit('labor.r874.099');await change(16,0);await change(6,1);await shot(lab,'kiosk-transfer');
  await visit('geography.r848.010');await shot(lab,'ridge-sightline');
  await visit('science.local-weather-effect-on-activity');
  const art=active.locator('.science874 .project-stage svg').first();
  await art.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
  for(const [step,count] of [[1,1],[0,5]]){
    const b=await art.boundingBox(),x=b.x+b.width*61/360,y=b.y+b.height*48/200;
    if(narrow)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
    assert.equal(await active.locator('.project-choices').first().locator('button').nth(step).getAttribute('aria-pressed'),'true');
    assert.ok((await art.textContent()).includes('10 分钟 · '+count+' 次'));
  }
  await visit('labor.read-a-craft-diagram-before-choosing-a-process@labor.read-a-craft-diagram-before-choosing-a-process.q1');
  await change(180,1);
  await check();assert.match(await active.locator('.topic-result').textContent(),/以左2 格/);
  if(!narrow){
    const f=stage.locator('svg').first();await f.scrollIntoViewIfNeeded();
    const b=await f.boundingBox(),x=b.x+b.width*174/360,y=b.y+b.height*82/200;
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+15*b.width/360,y,{steps:5});await p.mouse.up();
    assert.equal(await active.locator('input').first().inputValue(),'6');
  }else await change(6);
  await check();assert.match(await active.locator('.topic-result').textContent(),/两端对齐/);
  await visit('practice.primary-values@practice.primary-values.guide-2017-s36-basic');
  await change(7);await check();assert.match(await active.locator('.topic-result').textContent(),/至少还要让出 1 格/);
  await change(6);await check();assert.match(await active.locator('.topic-result').textContent(),/按图能通过/);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics874){
      const cls='.terra874',key=topic874Key;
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
    return {chemistry:Object.keys(chemistry874Labs).length,science:Object.keys(science874Labs).length,variants:Object.keys(practice874Labs).length,newLessons:topics874.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R874',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
