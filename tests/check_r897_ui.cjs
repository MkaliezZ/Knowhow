// node tests/check_r897_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('science.r897.record-14');await push('叶片大小');await push('甲株');await shot(lab,'plant-group-switch');
  await visit('science.r897.record-18');await change(4,0);await push('覆盖落叶');await shot(lab,'paired-rain-slopes');
  await visit('science.r897.record-20');await push('松弛');await push('传递');await shot(lab,'cup-string-wave');
  await visit('science.r897.record-21');await change(3,0);await change(10,1);await shot(lab,'channel-share');
  await visit('science.r897.record-27');await change(3,0);await change(11,1);await shot(lab,'ruler-both-ends');
  await visit('science.r897.record-28');await change(14,0);await push('晴天');await shot(lab,'garden-trace');
  await visit('science.r897.record-29');await change(30,0);await push('每十分钟');await shot(lab,'feeding-interval');
  await visit('science.r897.record-30');await change(12,0);await push('甲鸟');await shot(lab,'winter-birds');
  await visit('science.r897.record-38');await change(12,0);await change(80,1);await shot(lab,'light-time-return');
  await visit('science.r897.record-44');await change(6,0);await change(4,1);await push('乙为甲两倍');await shot(lab,'silt-two-cups');
  await visit('science.r897.record-47');await change(2.4,0);await push('校准');await push('挂上');await shot(lab,'hook-pointer');
  await visit('science.r897.record-50');await change(3.5,0);await push('间距递增');await shot(lab,'cart-seconds');
  await visit('science.r897.record-54');await change(10,0);await push('接缝');await push('原样');await shot(lab,'gutter-gap');
  await visit('science.r897.record-55');await change(7,0);await push('降水');await shot(lab,'climate-both-axes');
  await visit('science.r897.record-56');await change(4,0);await push('水鸟');await shot(lab,'lake-three-groups');
  await visit('science.r897.010');await change(9,0);await push('缺一齿');await shot(lab,'zipper-tooth');
  await visit('english.pep-three-upper-plant-help');await change(0,0);await push('第一句');await change(60,1);await check();await shot(lab,'trees-shelter');
  await visit('english.pep-eight-upper-distinct-message-route');await change(0,0);await push('第一句');await change(70,1);await check();await shot(lab,'help-message-path');
  await visit('english.lujiao-pep-wusi-nine-whole-distinct-textile');await change(0,0);await push('第二句');await change(70,1);await check();await shot(lab,'silk-action');
  await visit('english.earth-space-english-rotate-versus-orbit');await push('太阳');await change(0,0);await push('看提示词');await change(40,1);await check();await shot(lab,'rotate-and-orbit');
  await visit('english.trace-an-english-design-analogy-by-a-shared-function');await push('Duck foot');await change(0,0);await push('标出线索');await change(70,1);await check();await shot(lab,'paddle-function');
  await visit('english.beijing-six-lower-explain-a-uniform-feature-by-its-use');await push('Zip');await change(1,0);await push('标出线索');await change(60,1);await check();await shot(lab,'uniform-pocket');
  await visit('english.pep-seven-lower-distinct-quiet-quite');await push('quite');await change(1,0);await push('标出线索');await push('找第四个');await check();await shot(lab,'quiet-quite-pair');
  await visit('english.shanghai-wusi-nine-upper-distinct-design');await push('Eaves');await change(0,0);await push('标出线索');await change(60,1);await check();await shot(lab,'eaves-rain');
  await visit('english.season-changes-keep-then-now-same-place');await change(0,0);await push('The same park looks different.');await push('右图');await push('并排');await check();await shot(lab,'park-then-now');
  await visit('english.pep-four-upper-original-season-change');await change(0,0);await push('Our outdoor games changed.');await push('右图');await push('并排');await check();await shot(lab,'outdoor-changes');
  await visit('english.contrast-height-then-and-now');await change(0,0);await push('I grew eight centimetres.');await push('右图');await change(128,1);await check();await shot(lab,'height-change-text');
  await visit('english.yilin-eight-lower-practice-past-now-body');await change(0,0);await push('Our street looks greener.');await push('右图');await push('并排');await check();await shot(lab,'town-tree-count');
  await visit('english.fltrp-wusi-six-lower-distinct-tradition-link');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await push('Both coats are made of wool.');await push('颜色');await check();await shot(lab,'coat-material');
  await visit('english.sflep-seven-upper-distinguish-the-final-gap-from-a-temperature-rise');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await push('Their final readings differ by 2°C.');await push('看升温');await check();await shot(lab,'end-and-rise');
  await visit('english.report-a-conservation-change-with-comparable-evidence');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await push('The areas differ, so totals alone can mislead.');await push('每平方千米');await check();await shot(lab,'bird-count-area');
  await visit('english.state-sameness-or-difference-with-the-matched-criterion');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await push('Same time, different distances.');await push('用时');await check();await shot(lab,'distance-time-pair');
  await visit('physics.infer-source-current-reversal-with-oppositely-wired-indicators');await push('反向');await push('反向双灯');await change(80,0);await shot(lab,'diode-pair-current');
  await visit('physics.follow-conventional-current-and-electron-motion-in-a-metallic-dc-path');await push('左正右负');await push('闭合');await change(45,0);await shot(lab,'electron-drift-pair');
  await visit('physics.suke9-upper-torch-function');await push('闭合');await push('器件轮廓');await change(75,0);await shot(lab,'torch-components');
  await visit('science.switch-bridge-open-gap');await push('闭合');await push('电路图');await change(85,0);await shot(lab,'contact-closed');
  await visit('physics.infer-static-charge-from-repulsion-with-a-known-test-object');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(4).click();await change(2,0);await push('偏转');await shot(lab,'charge-deflection');
  await visit('science.magnet-pole-interaction-and-maglev');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await change(4,0);await push('显示方向');await shot(lab,'pole-facing');
  await visit('science.separate-current-resistance-time-in-electric-heating');await change(0.8,0);await change(4,1);await change(15,2);await push('电流加倍');await shot(lab,'heating-double-current');
  await visit('physics.compare-complete-swing-times-before-extending-a-pendulum-observation');await change(3,0);await change(4.4,1);await change(60,2);await shot(lab,'pendulum-cycle-time');
  await visit('physics.test-elastic-limit-by-unloading');await push('卸载后');await push('丙');await change(75,0);await shot(lab,'unload-and-compare');
  await visit('physics.locate-the-center-of-gravity-of-a-uniform-symmetric-body');await change(30,0);await change(72,1);await shot(lab,'plate-balance-point');
  await visit('physics.suke8-lower-shape');await change(45,0);await change(350,1);await push('分解');await shot(lab,'cable-vertical-load');
  await visit('physics.estimate-satellite-link-delay-from-the-complete-signal-path');await change(36000,0);await change(36000,1);await change(75,2);await shot(lab,'satellite-link-delay');
  await visit('physics.jiaoke8-upper-return');await change(55,0);await change(6,1);await push('回波');await shot(lab,'echo-angle-time');
  await visit('science.reflect-light-route-mirrors');await change(67,0);await change(78,1);await shot(lab,'reflection-aim');
  await visit('science.nested-moon-earth-sun-path');await change(75,0);await push('以太阳为中心');await change(210,1);await shot(lab,'sun-earth-moon-paths');
  await visit('science.read-phase-change-records-with-heat-flow');await change(6,0);await push('持续吸热');await change(7,1);await shot(lab,'phase-time-plateau');
  await visit('science.r897.002');await change(3,0);await change(4,1);await shot(lab,'reef-shelter');
  await visit('science.r897.003');await change(20,0);await push('骨架');await shot(lab,'wing-bone-layer');
  await visit('science.r897.008');await change(7,0);await change(42,1);await shot(lab,'polar-star-trails');
  await visit('science.r897.014');await change(8,0);await push('较快');await shot(lab,'equator-trace');
  await visit('science.r897.017');await change(6,0);await change(0,1);await shot(lab,'totality-track');
  await visit('science.r897.022');await push('凹面');await change(26,0);await push('显示');await shot(lab,'curved-mirror-normals');
  await visit('science.r897.023');await change(4,0);await push('负');await push('显示');await shot(lab,'leaves-of-electroscope');
  await visit('science.r897.025');await push('离子溶液');await change(6,0);await shot(lab,'ion-cross-section');
  await visit('science.scale-view-angle-parallax-check');await change(6,0);await push('俯视');await change(3,1);await shot(lab,'thermometer-parallax');
  await visit('science.read-a-four-stroke-engine-as-an-energy-history');await change(24,0);await change(75,1);await shot(lab,'piston-and-valves');
  await visit('science.resting-water-surface-level');await change(25,0);await push('墙面水平线');await shot(lab,'tilted-liquid-line');
  await visit('science.warm-fluid-convection-tracer');await change(9,0);await push('左热右冷');await shot(lab,'convection-dye');
  await visit('biology.distinguish-a-seaweed-holdfast-from-a-root-using-the-illustrated-body-plan');await push('海带');await push('结构');await active.locator('.project-tools button').nth(9).click();await shot(lab,'kelp-and-fern');
  await visit('biology.mark-a-hidden-fern-organ-as-unobserved-when-the-photo-omits-its-location');await active.locator('.project-tools button').nth(2).click();await push('裁去下部');await active.locator('.project-tools button').nth(8).click();await shot(lab,'fern-crop');
  await visit('biology.flower-structure-reproduction-map');await push('胚珠');await push('打开剖面');await shot(lab,'flower-ovule-cut');
  await visit('biology.read-part-of-and-developed-from-links-in-a-flower-map');await push('胚珠');await push('发育');await shot(lab,'ovule-to-seed');
  await visit('science.r897.032');await push('带负电');await change(6,0);await shot(lab,'dust-in-field');
  await visit('science.r897.033');await change(4,0);await change(12,1);await shot(lab,'cooling-to-saturation');
  await visit('science.r897.035');await change(3,0);await push('右边');await shot(lab,'field-line-probe');
  await visit('science.r897.036');await change(3,0);await change(2,1);await shot(lab,'equal-volume-balls');
  await visit('science.r897.037');await push('滤液');await change(3,0);await push('肾单位');await shot(lab,'nephron-limits');
  await visit('science.r897.038');await push('昏暗');await push('有人');await push('都满足');await shot(lab,'corridor-light-logic');
  await visit('science.r897.039');await change(5,0);await change(3,1);await shot(lab,'robot-clearance');
  await visit('science.r897.040');await change(8,0);await change(2,1);await shot(lab,'optical-counter-log');
  await visit('science.stem-dye-channel-location');await push('茎');await change(7,0);await push('切面');await shot(lab,'stem-stain-view');
  await visit('science.leaf-arrangement-light-access');await change(7,0);await push('存在');await shot(lab,'leaf-light-overlap');
  await visit('science.trace-carbon-and-oxygen-in-a-school-ecosystem-diagram');await change(15,0);await change(9,1);await push('二氧化碳');await shot(lab,'carbon-path-arrow');
  await visit('biology.account-for-plant-water-input-output-and-change-in-stored-water');await change(80,0);await change(55,1);await push('净变化');await shot(lab,'water-balance-leaf');
  await visit('biology.systems-joint-transport');await push('骨骼肌');await push('氧');await change(7,0);await shot(lab,'organ-oxygen-route');
  await visit('science.breathing-model-moving-boundary');await change(3,0);await push('漏气');await shot(lab,'bell-model-leak');
  await visit('science.teeth-shape-cut-versus-crush');await push('薄刃');await change(4,0);await push('外形');await shot(lab,'tooth-surface');
  await visit('science.surface-fold-absorption-area-model');await change(5,0);await change(4,1);await push('铺开');await shot(lab,'intestine-unfolded');
  await visit('science.r897.041');await change(2,0);await push('弹性势能');await shot(lab,'pole-energy-shift');
  await visit('science.r897.042');await change(3,0);await change(6,1);await push('并联');await shot(lab,'coupled-power');
  await visit('science.r897.044');await change(160,0);await push('按持续时间');await shot(lab,'geological-scale');
  await visit('science.r897.045');await push('甲和乙');await push('调换');await shot(lab,'evolution-branch-flip');
  await visit('science.junior-chromosome-dna-gene');await change(7,0);await change(4,1);await push('DNA 和蛋白质');await shot(lab,'chromosome-segment-view');
  await visit('science.junior-drawing-evidence-from-slide');await push('加入气泡');await change(3,0);await push('同时标出细胞核');await push('整列');await shot(lab,'slide-bubble-check');
  await visit('science.silkworm-growth-molt-cocoon');await push('蚕');await push('第三');await push('相邻阶段');await shot(lab,'cocoon-and-pupa');
  await visit('science.preselect-grid-to-reduce-location-bias');await change(4,0);await change(3,1);await push('已取样');await shot(lab,'selected-quadrats');
  await visit('chemistry.metal-conductivity-purposes');await change(7,0);await push('有缺口');await push('截面');await shot(lab,'wire-cover-section');
  await visit('chemistry.beijing-nine-upper-bj-dissolve');await change(9,0);await push('少量反应');await push('组成');await shot(lab,'dissolved-carbon-count');
  await visit('chemistry.hujiao-nine-upper-folio-200');await change(17,0);await push('10 格');await shot(lab,'cylinder-scale-step');
  await visit('chemistry.compare-catalysed-and-uncatalysed-rate-with-matched-endpoints');await change(4,0);await change(6,1);await push('累计量');await shot(lab,'catalyst-matched-total');
  await visit('science.r897.049');await change(3,0);await change(35,1);await shot(lab,'light-below-water');
  await visit('science.r897.050');await push('经蝗虫');await push('保留');await shot(lab,'longest-feeding-route');
  await visit('science.r897.051');await change(4,0);await change(1,1);await shot(lab,'habitat-overlap');
  await visit('science.r897.056');await change(3,0);await change(60,1);await shot(lab,'source-and-filter');

  const recovered=await p.evaluate(()=>{
    const d=studyData.find(t=>t.name==='science');
    let lookups=0,answers=0;
    const get=q=>document.querySelector(q);
    const verify=(ok,s)=>{if(!ok)throw Error(s)};
    for(const [i,[parent,refs]] of pairs897.entries()){
      const task=recoveredKey897(i),item=d.more[task];
      for(const [n,scope] of refs){
        const key='science/moe-science-2025/'+n;
        history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',subject:'科学',q:key,grade:item.grade}));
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
        if(q.image)verify(quiz.querySelector('img')?.src.startsWith('data:image/svg+xml'),q.id);
        if(Number.isFinite(q.value)){
          const input=quiz.querySelector('.number-entry input');
          verify(input,q.id);
          input.value=String(q.value);input.dispatchEvent(new Event('input',{bubbles:true}));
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
  assert.deepEqual(recovered,{lookups:122,answers:148});

  const paths=await p.evaluate(async()=>{
    const courses=[...studyData,...humanities,...extendedCourses];
    const item=id=>{
      for(const d of courses)if(d.tasks[id]||d.more[id])return d.tasks[id]||d.more[id];
      throw Error(id);
    };
    const verify=id=>{
      const q=document.querySelector('.mini-quiz')?.dataset.question;
      if(!item(id).pair.some(row=>row.id===q))throw Error(id+' opened '+q);
      if(!document.querySelector('.lesson-rule .topic-lab .topic-result')?.textContent.trim())throw Error('No activity '+id);
      if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Layout '+id);
    };
    let count=0;
    for(const [key,,reason,a,b] of bridges897){
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course:key,example:a,step:0}));
      dispatchEvent(new PopStateEvent('popstate'));
      verify(a);
      for(const id of [b,a]){
        const links=[...document.querySelectorAll('.lesson-side .related-card')];
        const btn=links.find(el=>el.querySelector('span')?.textContent===reason);
        if(!btn||!btn.querySelector('small')?.textContent.includes('对照'))throw Error('Missing comparison '+id+' '+reason);
        btn.click();
        verify(id);count++;
      }
      if(count%32===0)await new Promise(done=>setTimeout(done,0));
    }
    return count;
  });
  assert.equal(paths,338);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics897){
      const cls='.terra897',key=topic897Key;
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
    return {scenes:Object.keys(scenes897Labs).length,spectrum:Object.keys(spectrum897Labs).length,recordlabs:Object.keys(recordLabs897).length,newLessons:topics897.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R897',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
