// node tests/check_r898_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('math.r898.record-02');await change(9,0);await change(5,1);await shot(lab,'hundreds-of-millions');
  await visit('math.r898.record-03');await change(15,0);await change(4,1);await shot(lab,'ten-millions-exchange');
  await visit('math.r898.record-11');await change(7,0);await change(3,1);await shot(lab,'bag-fraction-quarters');
  await visit('math.r898.record-21');await change(4,0);await change(3,1);await push('面积');await shot(lab,'four-area-terms');
  await visit('math.r898.record-23');await change(20,0);await push('0.6 毫米');await shot(lab,'thickness-by-stacking');
  await visit('math.r898.record-26');await push('桥边路');await push('回程');await push('第二段');await shot(lab,'reversed-journey');
  await visit('math.r898.record-27');await change(60,0);await change(7,1);await shot(lab,'two-stores-bearing');
  await visit('math.r898.record-29');await change(4,0);await change(2,1);await push('立体');await shot(lab,'hidden-column-count');
  await visit('math.r898.record-30');await change(9,0);await push('按厘米分层');await shot(lab,'cylinder-for-each-cm');
  await visit('math.r898.record-31');await change(6,0);await change(4,1);await push('0.01 千克');await shot(lab,'decimal-pack-grid');
  await visit('math.r898.record-46');await change(5,0);await change(2,1);await push('两条对角线');await shot(lab,'calendar-cross-pair');
  await visit('math.r898.record-51');await change(6,0);await push('逐个汇总');await shot(lab,'count-point-pairs');
  await visit('math.r898.record-61');await change(25,0);await push('剪切和折叠');await shot(lab,'five-fold-edges');
  await visit('math.r898.record-62');await change(90,0);await push('林');await push('翻转');await shot(lab,'cube-opposite-face');
  await visit('math.r898.record-63');await change(90,0);await push('秋');await push('正面');await shot(lab,'four-season-box');
  await visit('math.r898.record-64');await change(55,0);await push('都在上边');await shot(lab,'overlapping-flaps');
  await visit('math.r898.record-70');await change(45,0);await change(5,1);await shot(lab,'changed-day-mean');
  await visit('math.r898.record-91');await change(5,0);await change(2,1);await shot(lab,'solid-cube-layers');
  await visit('math.r898.record-135');await change(7,0);await push('4x＋5＝33');await shot(lab,'equation-candidate-bars');
  await visit('math.r898.record-162');await change(4.5,0);await push('全等三角形');await shot(lab,'bisector-equal-arcs');
  await visit('english.beijing-four-lower-connect-a-smart-place-to-a-device-and-what-it-does');await push('Lights');await push('The light helps people see.');await change(80,0);await shot(lab,'sensor-lights-on');
  await visit('english.pep-four-upper-original-overlap');await push('Swim');await push('They both enjoy swimming.');await push('共有');await shot(lab,'shared-swimming');
  await visit('english.sflep-nine-lower-compare-arts-survey-shares-without-confusing-counts');await push('百分比');await push('A');await push('Group A has the highest share.');await change(5,0);await shot(lab,'art-survey-shares');
  await visit('english.pep5b11-now-p58');await change(2,0);await push('保留原文');await push('标出线索');await change(5,1);await shot(lab,'kitten-pronoun');
  await visit('english.jieli5b-review-qualify-a-map-no-by-the-visible-crop-versus-a-complete-map');await push('第二条');await change(2,0);await change(3,1);await push('破损 B');await shot(lab,'cropped-map-edge');
  await visit('english.sflep-seven-upper-date-a-postcard-event-from-the-writing-day');await push('记录');await push('I swam on 14 July. I sail on 16 July.');await push('预览回信');await change(16,0);await shot(lab,'yesterday-on-card');
  await visit('english.yilin-seven-lower-distinct-club-calendar');await push('记录');await push('Join me for art on Saturday.');await push('对照资料');await change(9,0);await shot(lab,'club-age-requirements');
  await visit('english.fltrp-seven-lower-distinct-animal-card');await push('Echo');await push('The case helps us study echoes.');await change(80,0);await shot(lab,'bat-echo-purpose');
  await visit('arts.r898.002');await change(158,0);await push('长条');await shot(lab,'paper-coil-shell');
  await visit('arts.r898.003');await change(4,0);await push('添上树');await shot(lab,'ridge-from-prints');
  await visit('arts.r898.005');await change(216,0);await push('宽');await shot(lab,'include-the-sapling');
  await visit('arts.r898.008');await change(5,0);await push('近处');await shot(lab,'ink-ripples');
  await visit('arts.r898.006');await change(105,0);await push('脸的对面');await shot(lab,'turning-paper-figure');
  await visit('arts.r898.009');await push('左低右高');await push('拼片');await shot(lab,'diagonal-house');
  await visit('arts.r898.011');await change(87,0);await push('分成两片');await shot(lab,'moving-paper-rabbit');
  await visit('arts.r898.012');await change(16,0);await push('衣袖');await shot(lab,'sleeve-layer');
  await visit('physics.r835.001');await push('并联');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'switch-branch-state');
  await visit('physics.r835.005');await change(12,0);await push('跨甲');await change(18,1);await shot(lab,'divided-voltage-ratio');
  await visit('physics.r835.006');await change(20,0);await push('跨乙');await shot(lab,'sliding-resistor-meters');
  await visit('physics.r835.008');await change(2.5,0);await change(4,1);await push('端面');await shot(lab,'wire-pulled-section');
  await visit('science.r835.036');await change(65,0);await change(1000,1);await push('斜壁');await shot(lab,'slanted-tank-depth');
  await visit('science.r835.037');await change(1.6,0);await change(4,1);await change(65,2);await shot(lab,'throat-static-pressure');
  await visit('science.r863.021');await change(4,0);await push('密度');await shot(lab,'water-density-peak');
  await visit('science.r863.040');await change(5,0);await push('1.2 kg/L');await push('浮力');await shot(lab,'displaced-fluid-weight');
  await visit('physics.r843.004');await change(7,0);await change(30,1);await shot(lab,'water-powered-pestle');
  await visit('science.r835.007');await push('加入');await change(115,0);await change(14,1);await shot(lab,'extra-idler-wheel');
  await visit('science.r863.067');await change(18,0);await push('向左');await shot(lab,'pendulum-return-path');
  await visit('science.r863.069');await change(135,0);await change(4,1);await shot(lab,'satellite-energy-share');
  await visit('arts.r898.016');await change(240,0);await push('三角纹');await shot(lab,'pottery-band');
  await visit('arts.r898.020');await change(20,0);await push('回头游');await shot(lab,'ink-fish-motion');
  await visit('arts.r898.021');await change(9,0);await push('交叉');await shot(lab,'woven-chassis');
  await visit('arts.r898.023');await change(2,0);await push('深海蓝');await shot(lab,'night-harbour-shapes');
  await visit('arts.r898.024');await change(68,0);await push('熄灭');await shot(lab,'light-stroke-gap');
  await visit('arts.r898.027');await change(20,0);await change(50,1);await push('轴线');await shot(lab,'rowing-action-lines');
  await visit('arts.r898.030');await change(113,0);await push('海蓝');await shot(lab,'cutout-and-space');
  await visit('arts.r898.031');await change(20,0);await push('保留');await shot(lab,'museum-volumes');
  await visit('physics.eight-upper-sound-check-source-and-listener-positions-in-an-acoustic-reflection-diagram');await push('中心');await change(6,0);await change(74,1);await shot(lab,'reflected-sound-point');
  await visit('science.r863.004');await change(80,0);await push('原处收回波');await change(70,1);await shot(lab,'sound-echo-timer');
  await visit('science.r835.023');await push('发光');await push('畅通');await change(86,0);await shot(lab,'sign-return-path');
  await visit('science.r835.092');await change(10,0);await push('转过20°');await push('标线');await shot(lab,'sundial-mark-error');
  await visit('science.r841.005');await change(5,0);await push('时间顺序');await change(2,1);await shot(lab,'lunar-phase-sequence');
  await visit('science.r835.026');await change(4,0);await push('相邻行星');await push('绕日弧');await shot(lab,'planet-neighbour-order');
  await visit('science.r835-old.030');await change(23,0);await push('跟随地球');await push('最近四格');await shot(lab,'two-orbit-frames');
  await visit('science.r835-old.022');await push('冬至');await push('当地正午');await change(6,0);await shot(lab,'season-shadow-line');
  await visit('biology.pep7u-euglena-whole-parts');await change(2,0);await push('图例色');await push('显示');await change(2.5,1);await shot(lab,'euglena-individual');
  await visit('biology.bnu-seven-lower-folio-12');await push('选择性膜');await push('三角');await change(5,0);await push('切面');await shot(lab,'selective-membrane-cut');
  await visit('biology.r835.035');await push('白细胞');await push('1.5 倍');await change(92,0);await push('μm');await push('右缘参考');await shot(lab,'microscopic-length');
  await visit('biology.inverted-microscope-slide-motion');await change(3,0);await change(-2,1);await push('半周旋转');await push('网格');await shot(lab,'slide-inverted-target');
  await visit('arts.r898.035');await change(0,0);await push('组合');await shot(lab,'leaf-shared-contour');
  await visit('arts.r898.036');await change(234,0);await push('76 格');await push('拉开');await shot(lab,'jacket-badge-edge');
  await visit('arts.r898.038');await change(45,0);await push('朝西');await shot(lab,'camera-around-figure');
  await visit('arts.r898.044');await change(6,0);await push('叠合');await shot(lab,'old-street-register');
  await visit('biology.pep7u-label-endpoint-limit');await push('物镜');await push('斜筒示意');await push('核对功能');await change(2,0);await shot(lab,'angled-microscope');
  await visit('biology.connect-an-organ-and-a-cell-structure-when-reading-photosynthesis-evidence');await push('绿色叶肉');await change(4,0);await push('放大细胞');await push('绿色小体');await shot(lab,'mesophyll-detail');
  await visit('biology.north-r358-palisade-sponge');await push('海绵组织');await change(3,0);await push('组织');await push('间隙');await shot(lab,'leaf-tissue-gap');
  await visit('biology.north-r358-single-living-unit');await push('口沟与食物泡');await change(7,0);await push('局部放大');await change(2.5,1);await shot(lab,'paramecium-window');
  await visit('biology.north-r358-linked-paths');await push('水和无机盐');await push('纵切');await change(7,0);await push('目标通道');await shot(lab,'plant-channel-cut');
  await visit('biology.reproductive-diagram-view');await push('壁的局部');await change(2,0);await push('显示');await change(2,1);await shot(lab,'vessel-wall-focus');
  await visit('biology.suke-r356-leader-line-inset');await change(2,0);await change(6,1);await push('显示');await push('局部');await shot(lab,'stomach-position-map');
  await visit('biology.r835.023');await push('右心室');await change(5,0);await push('含氧变化');await push('通路');await shot(lab,'heart-chamber-path');
  await visit('arts.r898.045');await change(3,0);await push('阴影');await shot(lab,'petals-in-shade');
  await visit('arts.r898.046');await change(56,0);await push('包背装');await shot(lab,'folded-print-side');
  await visit('arts.r898.048');await push('上面浅');await push('保留');await shot(lab,'patchwork-illusion');
  await visit('arts.r898.051');await change(4,0);await push('短笔触');await shot(lab,'water-light-strokes');
  await visit('biology.r835.009');await push('水螅俯视');await change(60,0);await push('叠加镜像');await shot(lab,'animal-mirror-plane');
  await visit('biology.r835.019');await push('蛙');await change(3,0);await push('形态');await push('前一格');await shot(lab,'frog-transition');
  await visit('biology.r835.032');await push('穿过边界');await change(6,0);await push('放大观察');await shot(lab,'channel-wall-exchange');
  await visit('biology.r835.036');await push('脐带血流');await change(7,0);await push('方向');await shot(lab,'placenta-and-cord');
  await visit('chemistry.beijing-nine-upper-grid-direction');await push('同一列');await change(3,0);await change(4,1);await shot(lab,'periodic-column-read');
  await visit('chemistry.beijing-nine-upper-scattering-evidence');await change(3,0);await push('允许偏转');await change(78,1);await shot(lab,'deflected-tracks');
  await visit('chemistry.compare-successive-atomic-models-by-which-observations-each-can-explain');await push('包含电子');await push('发现电子');await change(3,0);await shot(lab,'atomic-model-evidence');
  await visit('chemistry.beijing9-lower-bracket');await push('Ca(OH)₂');await change(3,0);await push('分开核对');await shot(lab,'hydroxide-groups');
  await visit('chemistry.beijing9-lower-charge');await push('盐水');await change(4,0);await push('向左');await shot(lab,'ion-direction-pair');
  await visit('chemistry.beijing9-lower-ion-account');await change(3,0);await push('分开核对');await shot(lab,'neutralization-pairs');
  await visit('chemistry.distinguish-visible-spread-and-quantitative-concentration-in-a-diffusion-image-series');await change(3,0);await push('更亮');await change(55,1);await shot(lab,'diffusion-light-test');
  await visit('chemistry.convert-balanced-equation-particle-ratios-into-mass-ratios-before-scaling');await push('相对质量');await change(3,0);await push('逐份');await shot(lab,'molecular-mass-groups');
  await visit('chemistry.hujiao-nine-upper-folio-80');await push('28 mL');await change(17,0);await push('理论线');await shot(lab,'gas-volume-offset');
  await visit('chemistry.rebase-element-mass-fraction-after-accounting-for-water');await push('90 g 样本');await change(75,0);await push('扣除');await shot(lab,'oxygen-after-drying');
  await visit('chemistry.test-mass-conservation-with-a-closed-boundary-and-the-balance-resolution');await push('整套');await change(0.6,0);await push('扣外来水');await shot(lab,'balance-surface-water');
  await visit('chemistry.trace-iron-from-ore-to-metal-and-account-for-non-iron-mass');await change(130,0);await change(70,1);await push('叠合');await shot(lab,'iron-mass-layers');

  const recovered=await p.evaluate(()=>{
    const d=studyData.find(t=>t.name==='math');
    let lookups=0,answers=0;
    const get=q=>document.querySelector(q);
    const verify=(ok,s)=>{if(!ok)throw Error(s)};
    for(const [i,[parent,refs]] of pairs898.entries()){
      const task=recoveredKey898(i),item=d.more[task];
      for(const [n,scope] of refs){
        const key='math/moe-math-2025/'+n;
        history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',subject:'数学',q:key,grade:item.grade}));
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
  assert.deepEqual(recovered,{lookups:232,answers:410});

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics898){
      const cls='.terra898',key=topic898Key;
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
    return {contrast:Object.keys(contrast898Labs).length,kinetic:Object.keys(kinetic898Labs).length,recordlabs:Object.keys(recordLabs898).length,newLessons:topics898.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R898',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
