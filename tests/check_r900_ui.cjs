// node tests/check_r900_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('english.compare-building-proposals-by-use-and-site-constraints');await push('甲入选');await push('乙入选');await change(1,0);await push('圈出处');await change(6,1);await shot(lab,'site-and-building');
  await visit('english.yilin-seven-upper-distinct-budget-compare');await push('甲入选');await push('乙入选');await change(1,0);await push('圈出处');await change(120,1);await shot(lab,'budget-amounts');
  await visit('english.read-learning-tool-instruction');await change(2,0);await push('Use the ruler.');await push('标出指令');await change(80,1);await shot(lab,'follow-the-pencil');
  await visit('english.beijing-three-upper-follow-a-two-object-colouring-request');await change(2,0);await push('Red, then blue.');await push('标出指令');await push('再涂右边');await shot(lab,'colour-both-items');
  await visit('english.subject-opinion-main-reason-and-example');await shot(lab,'class-preference');
  await visit('english.jieli4-review2-keep-a-current-action-destination-and-invitation-in-order');await shot(lab,'moving-and-arriving');
  await visit('english.beijing-six-lower-tell-a-warning-about-wildlife-from-a-report');await shot(lab,'seen-and-possible');
  await visit('english.jieli4-watch-switch-my-to-a-name-when-a-new-speaker-reports-the-owner');await shot(lab,'speaker-and-owner');
  await visit('math.cylinder-net-surface');await change(74,0);await push('短边对接');await change(20,1);await shot(lab,'curling-cup-sheet');
  await visit('math.pep6b-rolling-edge');await change(100,0);await push('短边对接');await change(35,1);await shot(lab,'seam-on-cylinder');
  await visit('math.bnu-seven-upper-equal');await change(54,0);await push('长边对接');await change(-35,1);await shot(lab,'cylinder-tall-edge');
  await visit('math.bnu-eight-upper-turns');await change(2,0);await change(88,1);await change(30,2);await shot(lab,'helix-and-strip');
  await visit('math.jj4a-pa-fan-lines');await change(4,0);await change(64,1);await change(1,2);await push('斜拉');await shot(lab,'nonadjacent-vertices');
  await visit('math.jj4a-pa-polygon-sum');await change(4,0);await change(82,1);await change(3,2);await push('规则');await shot(lab,'seven-triangle-slices');
  await visit('math.derive-quadrilateral-angle-sum-by-accounting-for-partition-angles');await change(1,0);await change(72,1);await change(1,2);await push('斜拉');await shot(lab,'angle-pair-rejoin');
  await visit('math.bnu-seven-upper-pieces');await change(5,0);await change(88,1);await change(8,2);await push('规则');await shot(lab,'last-polygon-cut');
  await visit('labor.r900.003');await change(64,0);await change(26,1);await shot(lab,'fruit-gap-model');
  await visit('labor.r900.007');await change(18,0);await change(144,1);await change(88,2);await shot(lab,'shifted-box-lid');
  await visit('labor.r900.008');await change(3,0);await change(1,1);await shot(lab,'even-cup-levels');
  await visit('labor.r900.012');await change(20,0);await change(21,1);await change(18,2);await shot(lab,'two-shelf-clearance');
  await visit('labor.r900.018');await change(9,0);await change(240,1);await push('在上');await shot(lab,'woven-ring-crossings');
  await visit('labor.r900.026');await change(15,0);await change(9,1);await change(18,2);await shot(lab,'pottery-outline');
  await visit('labor.r900.027');await change(5,0);await change(4,1);await change(1,2);await shot(lab,'divider-allowance');
  await visit('labor.r900.029');await push('凸起');await change(8,0);await shot(lab,'relief-sign-layers');
  await visit('labor.r900.036');await change(22,0);await change(6,1);await push('围盒');await shot(lab,'flat-bag-opening');
  await visit('labor.r900.042');await change(4,0);await change(3,1);await shot(lab,'embroidery-grid-size');
  await visit('labor.r900.043');await change(5,0);await push('取下');await shot(lab,'sheared-frame-brace');
  await visit('labor.r900.045');await change(9.4,0);await change(0.4,1);await change(0.2,2);await shot(lab,'slot-side-offsets');
  await visit('labor.r900.021');await change(6,0);await change(3,1);await push('20 元');await shot(lab,'sale-change-box');
  await visit('labor.r900.023');await push('100 克成 80 克');await change(300,0);await change(90,1);await shot(lab,'yield-and-servings');
  await visit('labor.r900.048');await change(31,0);await change(12,1);await change(4,2);await shot(lab,'visitor-intervals');
  await visit('labor.r900.049');await change(3,0);await change(5,1);await change(13,2);await shot(lab,'return-check-queue');
  await visit('physics.circuit-parallel-voltage');await change(4,0);await push('闭合');await change(25,1);await push('乙');await shot(lab,'parallel-probe-voltage');
  await visit('physics.suke9-upper-parallel-account');await change(6,0);await change(25,1);await push('干路');await push('毫安');await shot(lab,'parallel-current-meter');
  await visit('physics.suke9-upper-control-review');await change(20,0);await change(45,1);await push('甲分压');await shot(lab,'series-drop-probe');
  await visit('physics.suke9-lower-controls');await change(80,0);await change(1.5,1);await change(20,2);await push('同条件');await push('产热');await shot(lab,'heat-and-temperature-rise');
  await visit('physics.suke9-upper-opposition');await change(5,0);await change(25,1);await change(5,2);await push('电阻轴');await shot(lab,'resistance-graph-check');
  await visit('science.choose-wire-materials-from-property-tests');await change(9,0);await push('乙');await push('绝缘外层');await push('断面');await shot(lab,'wire-layer-cutaway');
  await visit('science.circuit-hidden-pairs-by-testing');await change(5,0);await push('正常');await push('候选甲');await push('记录');await shot(lab,'hidden-terminal-log');
  await visit('science.systematic-circuit-fault-detection');await change(6,0);await push('正常');await push('候选乙');await push('本次');await shot(lab,'box-circuit-choices');
  await visit('math.cone-net-fan-arc-matches-base-circumference');await change(3,0);await change(4,1);await change(58,2);await push('立体示意');await push('母线');await shot(lab,'cone-paper-bending');
  await visit('math.derive-cone-slant-height-and-axial-section-area-from-radius-and-height');await change(8,0);await change(6,1);await change(100,2);await push('立体示意');await push('半径');await shot(lab,'axial-triangle-height');
  await visit('math.draw-cone-views-and-locate-the-projected-apex');await change(3,0);await change(4,1);await change(100,2);await push('俯视');await push('半径');await shot(lab,'apex-from-above');
  await visit('math.infer-a-cone-net-angle-from-the-base-to-slant-radius-ratio');await change(3,0);await change(0,1);await push('立体示意');await push('母线');await shot(lab,'third-circle-angle');
  await visit('math.compare-solids-formed-by-revolving-a-right-triangle-around-its-different-sides');await change(225,0);await push('长边');await push('俯视');await shot(lab,'triangle-around-leg');
  await visit('math.bnu-six-lower-turn-face');await change(165,0);await push('长边');await push('俯视');await shot(lab,'paper-flag-sweep');
  await visit('math.identify-radius-and-height-from-the-chosen-rotation-axis-of-a-rectangle');await change(360,0);await push('短边');await push('俯视');await shot(lab,'rotation-axis-choice');
  await visit('math.bnu-four-upper-cylinder-print');await change(7,0);await change(4,1);await change(0,2);await shot(lab,'circular-stamp-slice');
  await visit('math.cone-volume-equal-base-height-third-cylinder');await change(2,0);await change(50,1);await push('水位和水量');await shot(lab,'cone-half-capacity');
  await visit('math.pep6b-stacked-volume');await change(1,0);await change(100,1);await push('叠放');await shot(lab,'stacked-capacity');
  await visit('math.cylinder-cut-parallel-to-base-surface-change');await change(6,0);await change(6,1);await change(24,2);await shot(lab,'horizontal-cut-faces');
  await visit('math.unfold-only-the-exposed-surfaces-of-two-joined-cones');await push('展开图');await change(0,0);await push('共同底圆');await shot(lab,'joined-cone-sectors');
  await visit('science.r879.083');await change(12,0);await change(3,1);await change(25,2);await shot(lab,'standby-power-strip');
  await visit('science.r882.069');await change(8,0);await change(6,1);await push('传递之后');await shot(lab,'successive-efficiencies');
  await visit('physics.jiaoke8-upper-amplitude');await change(8,0);await change(4,1);await push('一个周期');await shot(lab,'fork-amplitude-view');
  await visit('physics.sk8u-wave-scales');await change(66,0);await change(6,1);await change(25,2);await push('同一时间尺');await shot(lab,'sound-time-scales');
  await visit('physics.sk8u-colour-screen');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await change(7,0);await push('分列');await shot(lab,'rgb-display-cells');
  await visit('physics.predict-the-color-in-overlapping-regions-of-red-green-and-blue-light-on-a-white-screen');await change(4,0);await change(40,1);await push('全开');await change(8,2);await shot(lab,'light-colour-mixing');
  await visit('physics.compare-shutter-durations-with-aperture-fixed-to-interpret-motion-blur');await change(150,0);await change(26,1);await change(87,2);await push('显示全程');await shot(lab,'moving-image-exposure');
  await visit('science.r864.059');await change(5,0);await change(56,1);await shot(lab,'pinhole-screen-scale');
  await visit('physics.jiaoke8-upper-micro');await change(25,0);await change(15,1);await push('纤维');await shot(lab,'microscope-fibre-window');
  await visit('physics.map-the-aperture-imaging-and-screen-roles-between-camera-and-eye-models');await push('接收面');await push('显示名称');await change(10,0);await shot(lab,'eye-camera-surfaces');
  await visit('physics.check-thermometer-range-bulb-placement-equilibration-and-eye-level-before-recording');await change(62,0);await push('居中');await push('100 ℃');await push('稳定');await push('允许的中心区');await shot(lab,'thermometer-position');
  await visit('physics.celsius-zero-crossing');await change(-7,0);await change(16,1);await push('从甲到乙');await push('显示');await shot(lab,'crossing-zero-scale');
  await visit('physics.diffusion-colour-front');await change(36,0);await change(4,1);await push('从中部');await push('分布');await shot(lab,'diffusion-from-centre');
  await visit('physics.separate-uniform-diffusion-pattern-from-stopped-particle-motion');await change(48,0);await change(4,1);await push('已均匀');await push('净交换');await shot(lab,'balanced-diffusion');
  await visit('physics.identify-the-density-maximum-in-water-cooling-data');await change(4,0);await push('密度');await push('标记最低体积');await shot(lab,'water-volume-minimum');
  await visit('physics.read-density-from-mass-versus-volume-slope-and-distinguish-an-empty-container-offset');await change(25,0);await change(1.2,1);await change(18,2);await push('扣除空杯');await shot(lab,'mass-graph-offset');
  await visit('science.r879.023');await change(4,0);await push('未归零');await push('放上');await shot(lab,'fixed-zero-offset');
  await visit('science.r879.025');await change(60,0);await push('50 克');await push('扣杯');await shot(lab,'tare-two-weighings');
  await visit('science.air-mass-measurement-with-scale');await change(4,0);await push('充气后');await push('显示前后差');await shot(lab,'inflation-and-weight');
  await visit('science.air-flow-wind-indicator');await change(7,0);await push('持续气流');await push('不偏');await shot(lab,'airflow-indicator');
  await visit('physics.calibrate-a-steelyard-with-zero-and-known-loads');await change(4,0);await push('加 2 N');await push('力矩');await shot(lab,'steelyard-reference-point');
  await visit('physics.eight-lower-check-rotation-signs-when-two-forces-share-a-side');await change(3,0);await push('向上');await push('力矩');await shot(lab,'same-side-lever');
  await visit('physics.suke9-upper-forearm-joint');await change(8,0);await change(4,1);await push('核对乘积');await shot(lab,'forearm-balance-point');
  await visit('physics.compare-full-immersion-buoyancy-by-fluid-to-solid-density-ratios-at-equal-weight');await push('1.5');await active.locator('.project-tools button').nth(5).click();await push('浮力');await shot(lab,'equal-weight-submersion');
  await visit('physics.infer-an-unknown-liquid-density-from-a-fully-immersed-reference-probe');await change(7,0);await push('浮力');await shot(lab,'immersed-probe-readings');
  await visit('physics.distinguish-fluid-bottom-pressure-from-the-container-load-on-its-support');await change(5,0);await change(3,1);await push('容器对桌面');await shot(lab,'pressure-below-vessel');
  await visit('physics.read-two-sided-membrane-pressure-and-find-a-null-height-ratio');await change(6,0);await change(5,1);await push('1.2');await push('等压要求');await shot(lab,'balanced-membrane-depths');
  await visit('physics.size-two-bearing-strips-from-a-pressure-limit-and-check-load-sharing');await change(6,0);await push('左占三分之二');await push('压强');await shot(lab,'two-feet-load');
  await visit('science.feedback-check-target-level-loop');await change(2,0);await change(8,1);await push('复测');await shot(lab,'level-feedback-round');
  await visit('science.frame-shape-stability-and-load');await push('斜撑');await change(5,0);await push('并排');await shot(lab,'braced-frame-comparison');
  await visit('science.r879.026');await change(3,0);await change(4,1);await push('推入');await push('尺寸');await shot(lab,'mortise-fit-depth');
  await visit('science.r864.018');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await change(3,0);await shot(lab,'opposite-sides-same-way');
  await visit('science.magnet-attraction-through-spacer');await change(74,0);await push('铁');await push('标起点');await shot(lab,'magnet-paper-gap');
  await visit('science.magnetic-chain-retention-after-removal');await change(76,0);await push('短暂保持');await push('标起点');await shot(lab,'magnet-clip-train');
  await visit('science.r864.017');await change(2,0);await push('稍后');await push('标起点');await shot(lab,'magnet-cart-start');
  await visit('science.r879.067');await change(4,0);await push('月面');await push('同看地面');await shot(lab,'luggage-on-moon');
  await visit('science.cloud-cover-tenths-estimate');await change(6,0);await push('分散');await push('标清差额');await shot(lab,'scattered-cloud-tenths');
  await visit('science.ephemeral-tide-repeat-record');await change(15,0);await push('码头周期');await push('原记录');await shot(lab,'tide-repeat-interval');
  await visit('science.pond-clouding-light-ecosystem-cause-check');await push('甲与乙');await push('水下');await push('水面与水下');await shot(lab,'daylight-under-pond');
  await visit('science.junior-cover-runoff-comparison');await push('等坡');await push('泥沙');await push('同轴');await shot(lab,'runoff-and-sediment');
  await visit('science.r862.028');await change(30,0);await change(40,1);await push('加直线');await shot(lab,'focus-station-depth');
  await visit('science.earth-interior-layers-model');await change(42,0);await push('减薄');await push('乙');await shot(lab,'globe-layer-depth');
  await visit('science.r862.058');await change(2300,0);await push('18℃');await push('等温线');await shot(lab,'slope-temperature-lines');
  await visit('science.r862.050');await change(27,0);await push('区段');await shot(lab,'atmospheric-temperature-bands');
  await visit('science.r862.021');await change(38,0);await change(0,1);await push('接触边界');await shot(lab,'annular-alignment');
  await visit('science.r862.022');await change(10,0);await change(20,1);await push('接触边界');await shot(lab,'lunar-umbra-overlap');
  await visit('science.r864.063');await change(3,0);await push('乙');await shot(lab,'east-first-sunrise');
  await visit('science.r879.062');await change(5,0);await push('统一时刻');await push('甲时刻');await shot(lab,'shared-clock-reference');
  await visit('science.r841.006');await push('北斗');await change(60,0);await push('展开');await push('转过90°');await shot(lab,'dipper-turn-guide');
  await visit('science.star-brightness-distance-and-constellations');await change(60,0);await change(4,1);await change(8,2);await push('接收的光');await shot(lab,'light-and-star-distance');
  await visit('science.r862.011');await change(4,0);await push('70');await push('无');await push('速度');await shot(lab,'galaxy-rate-pairs');
  await visit('science.r862.012');await push('丙');await change(2,0);await push('倍增后');await shot(lab,'galaxy-origin-shift');
  // Check the physical handles on the diagrams, including the narrow layout.
  await visit('math.cylinder-net-surface');
  const slider=i=>active.locator('input[type=range]').nth(i);
  await chooseDiagram(1,1);
  assert.equal(await active.getByRole('button',{name:'长边对接',exact:true}).getAttribute('aria-pressed'),'true');
  await chooseDiagram(0,0);
  assert.equal(await slider(0).inputValue(),'0');
  const scrub=async(idx,units)=>{
    const handle=stage.locator('[data-control="'+idx+'"]').first();
    await handle.scrollIntoViewIfNeeded();
    const plot=await stage.locator('svg').boundingBox(),box=await handle.boundingBox();
    const x=box.x+box.width/2,y=box.y+box.height/2;
    await p.mouse.move(x,y);
    await p.mouse.down();
    await p.mouse.move(x+units*plot.width/360,y,{steps:6});
    await p.mouse.up();
  };
  await scrub(0,88);
  assert.equal(await slider(0).inputValue(),'50');
  await chooseDiagram(0,100);
  assert.equal(await slider(0).inputValue(),'100');
  await check();
  assert.match(await active.innerText(),/底面周长 10 cm/);
  await visit('math.bnu-eight-upper-turns');
  await chooseDiagram(0,3);
  await chooseDiagram(1,100);
  assert.equal(await slider(0).inputValue(),'3');
  assert.equal(await slider(1).inputValue(),'100');
  await visit('math.jj4a-pa-polygon-sum');
  await chooseDiagram(0,3);
  assert.equal(await slider(0).inputValue(),'3');
  await chooseDiagram(2,5);
  assert.equal(await slider(2).inputValue(),'5');
  await chooseDiagram(0,4);
  assert.match(await stage.innerText(),/900°/);


  const recovered=await p.evaluate(()=>{
    const d=studyData.find(t=>t.name==='english');
    let lookups=0,answers=0;
    const get=q=>document.querySelector(q);
    const verify=(ok,s)=>{if(!ok)throw Error(s)};
    for(const [i,[parent,refs]] of pairs900.entries()){
      const task=englishPracticeKey899(pairs900,900,i),item=d.more[task];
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
  assert.deepEqual(recovered,{lookups:394,answers:592});
  await p.evaluate(()=>{
    const ids=pairs900.flatMap(([, ,pair],i)=>pair.map((q,j)=>({i,j,q}))).filter(({q})=>!q[2]);
    const source=studyData.find(d=>d.name==='english');
    const check=(ok,label)=>{if(!ok)throw Error(label)};
    for(const sensitive of [true,false]){
      const {i,j,q}=ids.find(({q})=>!!q[6]===sensitive&&q[3][0].match(/[A-Za-z]/)&&!q[3].includes(q[3][0].toUpperCase()));
      const task=englishPracticeKey899(pairs900,900,i),course=source.more[task].card;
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
    for(const [n] of topics900){
      const cls='.terra900',key=topic900Key;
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
    return {dialogue:Object.keys(dialogue900Labs).length,wave:Object.keys(wave900Labs).length,solids:Object.keys(solids900Labs).length,newLessons:topics900.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R900',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
