// node tests/check_r901_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('english.use-an-english-shadow-story-to-plan-a-fair-comparison');await change(2,0);await push('光源 B');await push('Only the lamp position changed.');await change(5,1);await shot(lab,'shadow-story');
  await visit('english.she54-seven-upper-distinct-postcard-simile');await push('两句');await change(1,0);await push('A calm lake reflects the sky.');await change(80,1);await shot(lab,'postcard-scene');
  await visit('english.sflep-nine-upper-unpack-a-metaphorical-name-for-a-local-landmark');await push('两句');await change(2,0);await push('It connects many routes.');await change(5,1);await shot(lab,'landmark-nickname');
  await visit('english.jieli5b-sign-pair-a-matching-replacement-action-with-a-different-rule-in-the-same-set');await push('现场需要');await push('Use the return shelf.');await change(1,0);await push('看座位');await shot(lab,'alternative-action');
  await visit('english.beijing-three-upper-turn-you-have-into-a-puppets-own-reply');await change(2,0);await push('I');await push('标记人称');await push('大象');await shot(lab,'puppet-speaker-change');
  await visit('english.fj6b-plot-p71');await push('Wife');await change(2,0);await push('His wife wished for a new bowl.');await push('愿望');await shot(lab,'reported-wish-panel');
  await visit('english.pep-four-lower-original-decline-and-ask');await push('餐桌');await push("Here's some water.");await change(2,0);await push('要水');await shot(lab,'declined-soup');
  await visit('english.sflep-eight-lower-ask-for-approval-without-announcing-a-decision');await push('May I …?');await change(2,0);await push('递给对方');await push('只选周六');await shot(lab,'permission-for-saturday');
  await visit('english.kepu8-lower-keep-two-effects-of-one-event');await push('左到右');await push('文中给出');await change(2,0);await push('One event had two effects.');await change(80,1);await shot(lab,'pond-effects-branches');
  await visit('english.she54-seven-lower-distinct-tree-blog-purpose');await change(3,0);await push('翻开');await push('To encourage readers to act');await push('邀请你行动');await shot(lab,'blog-invitation-line');
  await visit('english.ljpep-eight-upper-distinct-encouragement');await push('展开');await change(2,0);await push('I felt that too. Shall we practise?');await push('同伴陪练');await shot(lab,'partner-reassurance');
  await visit('english.pep4-family-change-my-to-your-when-a-personal-rule-becomes-an-instruction');await change(2,0);await push('your');await push('标记人称');await push('同伴提醒');await shot(lab,'second-person-reminder');
  await visit('geography.gded8-upper-basin');await push('无出口');await push('印度洋');await change(90,0);await push('地形');await shot(lab,'closed-lake-trace');
  await visit('geography.asia-highlands-river-flow-outflow-and-inland-basins');await push('有出口');await push('北冰洋');await change(78,0);await push('纵剖面');await shot(lab,'river-profile-outlet');
  await visit('geography.xiang8-upper-parallel-valleys');await push('中支');await push('判读线');await change(54,0);await change(73,1);await shot(lab,'parallel-valley-raindrop');
  await visit('geography.river-basin-divide');await push('东支');await push('判读线');await change(82,0);await change(45,1);await shot(lab,'catchment-and-county');
  await visit('geography.yellow-river-sediment-source-transfer-and-lower-course');await push('大雨');await push('植被');await push('拦一半');await change(95,0);await change(1,1);await shot(lab,'sediment-travel-path');
  await visit('geography.loess-slope-gully-restoration-by-runoff-evidence');await push('大雨');await push('植被');await push('无拦截');await change(81,0);await change(5,1);await shot(lab,'loess-cover-budgets');
  await visit('geography.southern-china-rainfall-runoff-and-flood-safe-land-use');await change(20,0);await change(24,1);await push('外河顶托');await change(3,2);await change(2,3);await shot(lab,'backwater-storage');
  await visit('geography.explain-plateau-marsh-water-storage-from-inflow-evaporation-and-infiltration');await change(17,0);await change(12,1);await push('正常排泄');await change(3,2);await change(2,3);await shot(lab,'marsh-balance-section');
  await visit('geography.xiang8-upper-cropland-boundary');await change(1,0);await change(5,1);await push('单向坡');await change(8,2);await shot(lab,'cropland-reserved-strip');
  await visit('geography.china-mountain-plain-basin-and-local-land-suitability');await change(6,0);await change(6,1);await push('盆地');await push('有记录');await shot(lab,'basin-field-slices');
  await visit('geography.plate-boundary-evidence');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await change(3,0);await change(4,1);await push('跟随左侧');await shot(lab,'plate-labels-sides');
  await visit('geography.infer-approaching-or-separating-plate-motion-from-arrows-on-both-sides');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await change(1,0);await change(4,1);await push('固定参照');await shot(lab,'relative-plate-markers');
  await visit('geography.xiang8-upper-lake-birds');await change(42,0);await push('补观察');await change(46,1);await push('繁殖期');await shot(lab,'route-through-nesting-site');
  await visit('geography.gded8-upper-shipping');await change(10,0);await push('较缓');await change(62,1);await change(3,2);await shot(lab,'riverbed-shallow-reach');
  await visit('geography.assign-wet-and-dry-sides-of-a-mountain-from-the-incoming-moist-flow');await push('西来');await push('充足');await change(35,0);await change(11,1);await push('地形');await shot(lab,'moist-air-profile');
  await visit('geography.asia-rainfall-ocean-distance-and-relief-transect');await push('东来');await push('充足');await change(65,0);await change(10,1);await push('降水条件');await shot(lab,'coast-rainfall-slope');
  await visit('geography.separate-visible-satellite-cloud-facts-from-forecast-conclusions');await change(60,0);await push('仅记录');await change(55,1);await push('加地面记录');await shot(lab,'cloud-curtain-observations');
  await visit('geography.convert-a-cloud-photo-into-a-time-marked-weather-hypothesis-that-can-be-checked-later');await change(48,0);await push('叠加假设');await change(42,1);await push('第三次观测');await shot(lab,'third-cloud-observation');
  await visit('geography.identify-a-photo-viewpoint-before-extrapolating-from-the-visible-part-of-earth');await push('远眺');await change(20,0);await change(55,1);await change(10,2);await change(1,3);await shot(lab,'horizon-tangent-globe');
  await visit('geography.separate-orbital-order-from-drawn-spacing');await push('地球');await push('压缩外侧');await change(45,0);await change(80,1);await shot(lab,'orbital-angle-view');
  await visit('geography.gded7-upper-beltsmap');await push('赤道');await change(4,0);await push('东西相邻');await push('气候类型');await shot(lab,'equator-climate-legend');
  await visit('geography.compare-equatorial-and-neighbouring-tropical-climate-belts-on-two-legend-matched-distribution-maps');await push('赤道');await change(2,0);await push('南北相邻');await push('突出雨林和草原');await shot(lab,'tropical-adjacent-belts');
  await visit('geography.complete-a-polar-comparison-table-with-matched-spatial-categories');await push('冰层');await push('南极');await change(50,0);await push('旋转地图');await shot(lab,'south-polar-section');
  await visit('geography.arctic-antarctic-land-ocean-and-ice-map-comparison');await push('冰层');await push('北极');await change(50,0);await push('原位');await shot(lab,'north-polar-section');
  await visit('it.r901.001');await push('右屏');await change(3,0);await shot(lab,'remote-two-screens');
  await visit('it.r901.002');await push('单段循环');await change(6,0);await push('小鸟');await shot(lab,'story-loop-point');
  await visit('it.r901.003');await change(8,0);await push('放慢一半');await shot(lab,'playback-speed-race');
  await visit('it.r901.010');await change(5,0);await change(3,1);await shot(lab,'clap-on-timeline');
  await visit('it.r901.011');await push('录像');await change(4,0);await change(3,1);await shot(lab,'photo-versus-video');
  await visit('it.r901.012');await change(1,0);await change(4,1);await push('看擦完');await shot(lab,'round-eraser-preview');
  await visit('it.r901.016');await change(-2,0);await change(2,1);await push('有点担心');await shot(lab,'face-and-caption');
  await visit('it.r901.017');await push('已点亮');await change(5,0);await shot(lab,'favourite-state-count');
  await visit('it.r901.019');await push('右');await change(2,0);await shot(lab,'turn-then-move');
  await visit('it.r901.020');await change(3,0);await change(4,1);await shot(lab,'curtain-and-sensor');
  await visit('it.r901.021');await change(15,0);await change(5,1);await shot(lab,'timer-and-alarm');
  await visit('it.r901.024');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'empty-check-in');
  await visit('it.r901.032');await push('画展');await push('地点改到二楼');await change(1,0);await shot(lab,'correction-on-notice');
  await visit('it.r901.033');await change(5,0);await change(3,1);await push('跟着小卡');await shot(lab,'four-frame-mask');
  await visit('it.r901.034');await push('第二页');await change(3,0);await change(2,1);await shot(lab,'checks-across-pages');
  await visit('it.r901.036');await push('另存新图');await push('已经加帽子');await push('保存后');await shot(lab,'bird-file-copy');
  await visit('it.r901.041');await change(3,0);await change(5,1);await shot(lab,'album-overlap-seconds');
  await visit('it.r901.045');await push('先向右');await push('倒序再换向');await change(4,0);await shot(lab,'cart-reverse-route');
  await visit('it.r901.046');await change(5,0);await change(2,1);await shot(lab,'radar-axis-order');
  await visit('it.r901.048');await change(6,0);await change(3,1);await shot(lab,'weekly-collection-count');
  await visit('chemistry.beijing-nine-upper-demand-units');await change(750,0);await push('10 mL/s');await change(45,1);await shot(lab,'water-per-hour');
  await visit('chemistry.compare-length-scales-after-converting-micrometers-and-nanometers');await change(0.08,0);await push('80 nm');await change(2,1);await shot(lab,'microns-and-nanometres');
  await visit('chemistry.field-runoff-indicators');await change(2,0);await push('氮');await push('原观测点');await push('并读');await shot(lab,'river-nutrients-paired');
  await visit('chemistry.beijing9-lower-impact');await change(8.1,0);await push('找回记录');await change(4,1);await shot(lab,'coral-measurement-gap');
  await visit('chemistry.compare-photovoltaic-installations-by-matched-output-period-and-area');await change(6,0);await change(12,1);await push('同月');await push('附电表记录');await shot(lab,'roof-meter-window');
  await visit('chemistry.beijing-nine-upper-bj-policy');await change(6,0);await change(10,1);await push('另附替代记录');await push('假设每度减 0.4 kg');await shot(lab,'electricity-displacement');
  await visit('chemistry.interpret-school-air-sensor-data-with-colocation-time-and-pollutant-scope');await change(1,0);await push('同为 8 时');await change(3,1);await shot(lab,'sensor-reference-site');
  await visit('chemistry.match-a-marine-use-claim-to-evidence-with-compatible-time-and-site');await change(2,0);await push('7 月同面积');await change(6,1);await shot(lab,'bay-quadrat-bounds');
  await visit('chemistry.beijing-nine-upper-diagram-labels');await change(2,0);await push('B');await push('局部放大');await shot(lab,'apparatus-letter-detail');
  await visit('chemistry.beijing-nine-upper-inventory-tags');await change(15,0);await push('量筒');await change(45,1);await shot(lab,'meniscus-eye-line');
  await visit('chemistry.hujiao-nine-upper-folio-197');await change(28,0);await push('20＋5 g');await change(3,1);await shot(lab,'balance-rider-match');
  await visit('chemistry.different-sensor-axes');await change(10,0);await change(8,1);await push('打开');await push('同一组');await shot(lab,'gas-volume-time-pair');
  await visit('chemistry.beijing9-lower-alloy-point');await change(211,0);await push('合金');await change(2,1);await shot(lab,'alloy-melting-markers');
  await visit('chemistry.compare-tabulated-boiling-points-under-matching-pressure');await change(98,0);await push('同压纯水');await change(1,1);await shot(lab,'boiling-observation-pair');
  await visit('chemistry.ph-relative-neutral');await change(7,0);await push('甲5 乙8');await push('乙');await shot(lab,'room-temperature-ph');
  await visit('chemistry.separate-distillation');await change(68,0);await push('分离原理');await push('Cl⁻');await shot(lab,'salt-water-separation');
  await visit('chemistry.beijing-nine-upper-bj-flow');await change(82,0);await push('乙 · 重组');await push('之后');await shot(lab,'particle-spacing-regroup');
  await visit('chemistry.classify-pure-mixture');await change(4,0);await push('显示粒子');await change(20,1);await shot(lab,'mixed-gas-particle-view');
  await visit('chemistry.hujiao-nine-upper-folio-109');await change(12,0);await change(27,1);await shot(lab,'condensed-droplet-count');
  await visit('chemistry.hujiao-nine-upper-folio-61');await change(2,0);await push('成分');await change(23,1);await shot(lab,'aqueous-particle-pairs');
  await visit('chemistry.separate-composition-structure-and-change-questions');await change(32,0);await push('连接');await push('标近邻');await shot(lab,'carbon-neighbour-links');
  await visit('chemistry.select-a-material-theoretical-or-symbolic-model-for-a-chemistry-question');await change(45,0);await push('折线');await push('另附结构证据');await shot(lab,'formula-and-geometry');
  await visit('chemistry.beijing9-lower-oxide-elements');await push('氯化铁');await push('Cl');await change(3,0);await shot(lab,'iron-chlorine-oxygen');
  await visit('chemistry.hujiao-nine-upper-folio-96');await change(2,0);await push('加入 CaCO₃');await push('两种元素');await shot(lab,'oxide-condition-cards');
  await visit('chemistry.beijing9-lower-role');await change(5,0);await push('圆丝');await push('查看导线');await shot(lab,'metal-volume-profiles');
  await visit('chemistry.hujiao-nine-upper-folio-189');await push('丙');await change(72,0);await push('芯材');await shot(lab,'conductor-choice-data');
  await visit('chemistry.distinguish-performance-and-material-label-in-bridge');await push('吊杆');await change(5,0);await push('蓝色');await push('含同号档案');await shot(lab,'bridge-material-reference');
  await visit('chemistry.hujiao-nine-upper-folio-181');await change(6,0);await change(7,1);await push('乙');await shot(lab,'steel-dual-tests');
  await visit('chemistry.hujiao-nine-upper-folio-176');await change(4,0);await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await shot(lab,'material-replay-pair');
  await visit('chemistry.hujiao-nine-upper-folio-24');await change(3,0);await change(10,1);await push('同一铜片');await shot(lab,'copper-frame-match');
  await visit('chemistry.separate-a-fast-surface-change-from-longer-term-material-case-data');await change(3,0);await push('含内部检查');await push('相同');await shot(lab,'material-depth-review');
  await visit('chemistry.separate-a-metal-products-appearance-from-the-property-used-in-one-part');await change(4,0);await push('完整回放');await push('相同');await shot(lab,'clip-springback-motion');
  await visit('chemistry.beijing9-lower-alternative');await change(6,0);await push('有溶解');await change(6,1);await shot(lab,'dissolved-gas-evidence');
  await visit('chemistry.compare-carbon-dioxide-generation-evidence-by-source-gas-identity-and-conversion-boundary');await change(7,0);await push('合看两区');await push('未附');await shot(lab,'two-gas-zones');
  await visit('chemistry.distinguish-a-surface-rust-clue-from-a-final-corrosion-conclusion');await change(0,0);await change(3,1);await push('同处检出新氧化物');await shot(lab,'surface-spot-register');
  await visit('chemistry.distinguish-water-hardness-from-clarity-and-test-a-treatment-against-the-right-indicator');await change(3,0);await push('钙镁离子');await push('前后相同');await shot(lab,'clarity-and-hardness');
  await visit('chemistry.hujiao-nine-upper-folio-4');await change(3,0);await push('相同');await change(3,1);await shot(lab,'colour-clock-pair');
  await visit('chemistry.keep-viewing-colour-changes-separate-from-sample-changes-in-image-records');await change(9,0);await push('灰片蓝光');await push('显示');await shot(lab,'blue-lit-grey-card');
  await visit('chemistry.match-each-question-in-a-chemical-summary-to-the-record-that-can-answer-it');await change(4,0);await push('附毫米刻度');await push('附独立鉴别');await shot(lab,'photo-time-and-width');
  await visit('chemistry.verify-collected-oxygen-by-a-reference-observation-and-a-sampling-control');await change(2,0);await push('只有中部');await push('全表');await shot(lab,'oxygen-sample-height');
  // Check the terrestrial map, the viewing angle and the plate arrows directly on the diagram.
  const slider=i=>active.locator('input[type=range]').nth(i);
  const state=async(label)=>active.getByRole('button',{name:label,exact:true}).getAttribute('aria-pressed');
  await visit('geography.gded8-upper-basin');
  await push('有出口');
  await change(88);
  await chooseDiagram(0,0);
  assert.equal(await state('无出口'),'true');
  await chooseDiagram(0,1);
  assert.equal(await state('有出口'),'true');
  await visit('geography.plate-boundary-evidence');
  await chooseDiagram(0,1);
  assert.equal(await active.getByRole('button',{name:'向左',exact:true}).first().getAttribute('aria-pressed'),'true');
  await visit('geography.identify-a-photo-viewpoint-before-extrapolating-from-the-visible-part-of-earth');
  await change(0);
  {
    const handle=stage.locator('[data-control="1"]').first();
    await handle.scrollIntoViewIfNeeded();
    const width=(await stage.boundingBox()).width,box=await handle.boundingBox();
    const x=box.x+box.width/2,y=box.y+box.height/2;
    await p.mouse.move(x,y);
    await p.mouse.down();
    await p.mouse.move(x+width*36/360,y,{steps:6});
    await p.mouse.up();
    assert.equal(await slider(0).inputValue(),'40');
  }
  await visit('geography.arctic-antarctic-land-ocean-and-ice-map-comparison');
  await change(90);
  await chooseDiagram(1,1);
  assert.equal(await state('南极'),'true');

  const recovered=await p.evaluate(()=>{
    const d=studyData.find(t=>t.name==='english');
    let lookups=0,answers=0;
    const get=q=>document.querySelector(q);
    const verify=(ok,s)=>{if(!ok)throw Error(s)};
    for(const [i,[parent,refs]] of pairs901.entries()){
      const task=englishPracticeKey899(pairs901,901,i),item=d.more[task];
      for(const [n,scope] of refs){
        const key='english/en-comp-2025/'+n;
        history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',subject:'英语',q:key,grade:item.grade}));
        dispatchEvent(new PopStateEvent('popstate'));
        const row=[...document.querySelectorAll('.source-row')].find(el=>el.querySelector('small').textContent===key);
        verify(row,'Lookup '+key);
        const picker=row.querySelector('select');
        if(picker){
          verify(![...picker.options].some(o=>o.value===parent),key+' old pair');
          picker.value=task;
          verify(picker.value===task&&picker.selectedOptions[0].textContent.includes(scope),'Pick '+key);
          picker.dispatchEvent(new Event('change',{bubbles:true}));
        }
        row.querySelector('.study-primary').click();
        verify(get('.mini-quiz')?.dataset.question===item.pair[scope==='迁移题'?1:0].id,'First question '+key);
        verify(get('.lesson-rule .topic-lab .topic-result')?.textContent?.trim(),'Activity '+key);
        lookups++;
      }
      for(const [j,q]of item.pair.entries()){
        history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course:item.card,example:task,step:j}));
        dispatchEvent(new PopStateEvent('popstate'));
        const quiz=get('.mini-quiz');
        verify(quiz?.dataset.question===q.id,'Practice '+q.id);
        if(q.image){
          const panel=quiz.querySelector('.reading-frame');
          verify(panel?.querySelector('.reading-map img')?.src.startsWith('data:image/svg+xml'),q.id);
          const range=panel.querySelector('input'),read=()=>panel.querySelector('output').textContent;
          const start=read();
          range.value=range.max;
          range.dispatchEvent(new Event('input',{bubbles:true}));
          verify(read()!==start,'Figure unchanged '+q.id);
          panel.querySelector('button').click();
          verify(start===read(),'Figure reset '+q.id);
        }
        if(q.audio){
          const src=quiz.querySelector('audio')?.src;
          const file=location.protocol==='file:'&&offlineClips.has(q.audio)?q.audio.replace(/\.wav$/i,'.mp3'):q.audio;
          verify(src&&src.endsWith('/'+encodeURIComponent(file)),'Audio '+q.id);
        }
        if(q.shortForms){
          const input=quiz.querySelector('.word-entry input'),submit=quiz.querySelector('.study-primary');
          verify(input&&submit.disabled,q.id);
          input.value='  '+q.shortForms.at(-1).replaceAll("'",'’').replaceAll(' ','   ')+'  ';
          input.dispatchEvent(new Event('input',{bubbles:true}));
          verify(!submit.disabled,q.id+' blank');
        }else quiz.querySelectorAll('.option-row')[q.answer.charCodeAt(0)-65].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        verify(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.feedback),'Answer '+q.id);
        verify(document.documentElement.scrollWidth<=innerWidth+1,'View '+q.id);
        answers++;
      }
    }
    return {lookups,answers};
  });
  assert.deepEqual(recovered,{lookups:294,answers:504});
  await p.evaluate(()=>{
    const ids=pairs901.flatMap(([, ,pair],i)=>pair.map((q,j)=>({i,j,q}))).filter(({q})=>!q[2]);
    const source=studyData.find(d=>d.name==='english');
    const check=(ok,label)=>{if(!ok)throw Error(label)};
    for(const sensitive of [true,false]){
      const {i,j,q}=ids.find(({q})=>!!q[6]===sensitive&&q[3][0].match(/[A-Za-z]/)&&!q[3].includes(q[3][0].toUpperCase()));
      const task=englishPracticeKey899(pairs901,901,i),course=source.more[task].card;
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example:task,step:j}));
      dispatchEvent(new PopStateEvent('popstate'));
      const item=document.querySelector('.mini-quiz'),input=item.querySelector('.word-entry input');
      const go=item.querySelector('.study-primary');
      input.value='   ';input.dispatchEvent(new Event('input',{bubbles:true}));
      check(go.disabled,q[0]+' accepted a blank');
      input.value=q[3][0].toUpperCase();
      input.dispatchEvent(new Event('input',{bubbles:true}));
      input.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',isComposing:true}));
      check(!input.disabled,q[0]+' typed during composition');
      input.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));
      check(input.disabled&&item.querySelector('.result').classList.contains(sensitive?'incorrect':'correct'),q[0]+' case rule');
    }
  });

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics901){
      const cls='.terra901',key=topic901Key;
      const id=key(n),t=[...studyData,...humanities,...extendedCourses].find(d=>d.more[id]).more[id];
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
    return {evidenceplus:Object.keys(evidencePlus901Labs).length,force:Object.keys(force901Labs).length,land:Object.keys(land901Labs).length,newLessons:topics901.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R901',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
