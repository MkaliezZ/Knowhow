// node tests/check_r899_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('english.beijing-five-lower-combine-every-day-except-with-a-tuesday-to-sunday-sign');await push('Mon 10 am');await change(2,0);await push('标出条件');await change(1,1);await shot(lab,'open-on-tuesday');
  await visit('english.read-shopping-offers-with-eligibility-and-final-payment');await push('Blue bag');await change(2,0);await push('标出条件');await change(60,1);await shot(lab,'bags-half-price');
  await visit('english.beijing-three-upper-keep-the-corrected-travel-count');await push('展开后续');await push('50 people');await push('画出重点');await change(50,0);await shot(lab,'corrected-passengers');
  await visit('english.beijing-three-upper-pair-a-colour-preference-with-the-speakers-example');await shot(lab,'colours-by-speaker');
  await visit('english.distinguish-weather-readings-from-forecasts-and-design-uses-in-a-summary');await change(2,0);await push('甲稿');await push('逐行对照');await change(20,1);await shot(lab,'two-metre-table');
  await visit('english.sh8-heritage-repair-one-unsupported-detail-in-an-otherwise-accurate-art-record');await change(3,0);await push('甲稿');await push('逐行对照');await push('作者');await shot(lab,'artwork-unknown-author');
  await visit('english.jieli6a-identify-the-contribution-behind-each-job-in-a-caption');await shot(lab,'jobs-and-contributions');
  await visit('english.shanghai-wusi-nine-upper-distinct-proposal');await push('设计办法');await change(2,0);await push('Tables that fold');await change(80,1);await shot(lab,'fold-away-surface');
  await visit('pe.r899.001');await push('活动环境');await push('赛龙舟');await shot(lab,'dragon-boat-classes');
  await visit('pe.r899.002');await change(2015,0);await push('2012 年');await shot(lab,'sport-arrival-dates');
  await visit('pe.r899.003');await change(7,0);await change(180,1);await change(4,2);await shot(lab,'marked-ball-replay');
  await visit('pe.r899.007');await change(1,0);await change(4,1);await shot(lab,'sail-and-oars');
  await visit('physics.choose-a-length-unit-for-the-scale-and-convert-before-comparing');await change(15,0);await change(20,1);await push('km');await push('数量级');await shot(lab,'road-and-ruler');
  await visit('physics.compare-microscopic-and-astronomical-scales-after-unit-conversion');await change(80,0);await change(0.5,1);await push('nm');await push('各自取景');await shot(lab,'nano-and-micro');
  await visit('physics.suke8-lower-axes');await change(-10,0);await change(7,1);await push('全轴');await shot(lab,'separate-axes');
  await visit('physics.separate-instrument-resolution-and-repeat-variation-from-a-correctable-procedure-error');await change(4,0);await change(3,1);await push('零刻度');await shot(lab,'ruler-zero-mark');
  await visit('science.read-temperature-scale');await change(7,0);await push('每格再平分');await push('同位置');await shot(lab,'thermometer-ticks');
  await visit('science.r835.003');await change(4,0);await push('逐渐变小');await push('等时间');await shot(lab,'clock-flow-steps');
  await visit('physics.compare-motor-model-performance-by-repeatable-motion');await change(9,0);await push('改进');await change(6,1);await push('叠上另一组');await shot(lab,'motor-repeat-test');
  await visit('physics.label-a-between-hour-air-temperature-from-a-line-segment-as-an-estimate');await change(35,0);await push('增加中点记录');await push('着色差值');await shot(lab,'measured-midpoint');
  await visit('pe.r899.011');await change(40,0);await change(45,1);await change(45,2);await shot(lab,'running-and-time');
  await visit('pe.r899.013');await change(2010,0);await push('夏季青奥会');await shot(lab,'sports-calendar-origins');
  await visit('pe.r899.017');await change(3,0);await push('合并名单');await shot(lab,'event-checkins');
  await visit('pe.r899.018');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await push('先问展区');await shot(lab,'volunteer-turns');
  await visit('english.pep-six-upper-original-picture-sequence');await change(2,0);await push('甲稿');await push('逐行对照');await change(60,1);await shot(lab,'route-in-pictures');
  await visit('english.yilin-6l-career-why');await push('Lee 的理想');await change(2,0);await push('双人展');await push('Lee 开车');await shot(lab,'jobs-and-wishes');
  await visit('english.she54-nine-lower-purpose-outcome');await push('实际结果');await change(2,0);await push('Missed the bus');await change(80,1);await shot(lab,'missed-the-bus');
  await visit('english.sflep-eight-lower-follow-up-on-a-study-tip-that-stopped-working');await push('后来受阻');await change(2,0);await push('No more review');await change(6,1);await shot(lab,'one-week-review');
  await visit('physics.suke8-lower-property');await push('磨砂');await change(140,0);await push('光线');await shot(lab,'transparent-screen');
  await visit('physics.suke8-lower-thermal');await change(8,0);await push('丙');await push('背面温度');await shot(lab,'heatproof-and-insulating');
  await visit('science.r835.090');await change(3,0);await change(2,1);await push('局部');await shot(lab,'lightweight-attraction');
  await visit('science.r835.101');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await push('乙');await shot(lab,'parallel-branch-control');
  await visit('pe.r899.024');await change(12,0);await change(192,1);await change(5,2);await shot(lab,'replay-alignment');
  await visit('pe.r899.025');await change(6,0);await push('乙转移给丙');await shot(lab,'pass-and-cut');
  await visit('pe.r899.026');await change(180,0);await change(144,1);await shot(lab,'court-framing');
  await visit('pe.r899.027');await change(34,0);await push('跟随');await shot(lab,'pass-after-a-cut');
  await visit('science.r835.113');await change(4,0);await push('无水');await push('冻结');await shot(lab,'frost-opening');
  await visit('science.follow-and-check-a-campus-treasure-route');await change(5,0);await change(4,1);await push('南北向');await shot(lab,'clue-by-clue');
  await visit('science.junior-grid-address');await change(100,0);await change(45,1);await push('半球界');await shot(lab,'earth-hemisphere');
  await visit('science.r835.030');await change(170,0);await change(-160,1);await push('较小差');await shot(lab,'across-the-antimeridian');
  await visit('pe.r899.029');await push('正式更正');await change(1,0);await shot(lab,'score-revision');
  await visit('pe.r899.030');await change(15,0);await change(17,1);await shot(lab,'race-comparisons');
  await visit('pe.r899.033');await change(3,0);await change(5,1);await push('视线提前一拍');await shot(lab,'beat-and-gaze');
  await visit('pe.r899.035');await change(8,0);await change(9,1);await shot(lab,'rank-and-points');
  await visit('science.shadow-observation');await change(40,0);await change(2,1);await push('右侧');await shot(lab,'shadow-altitude');
  await visit('science.r835.120');await change(15,0);await push('接通');await push('出水比较');await shot(lab,'shelf-flow-test');
  await visit('science.r835-old.021');await push('壤土');await push('暂留');await push('相同');await shot(lab,'soil-column-water');
  await visit('science.r843.004');await push('中间低');await change(700,0);await change(5,1);await shot(lab,'basin-height-range');
  await visit('chemistry.beijing9-lower-trace');await change(9,0);await push('合并镁');await shot(lab,'trace-magnesium');
  await visit('chemistry.hujiao-nine-upper-folio-173');await change(4,0);await push('校正');await shot(lab,'metal-symbol-labels');
  await visit('chemistry.distinguish-constituent-particles-from-elements-in-material-diagrams');await push('氯化钠晶体');await push('构成粒子');await push('右标记');await shot(lab,'lattice-and-elements');
  await visit('chemistry.distinguish-two-molecular-kinds-in-a-model-with-the-same-two-elements');await push('两类各四个');await push('下行');await shot(lab,'two-molecular-kinds');
  await visit('pe.r899.041');await change(65,0);await push('显示中线');await shot(lab,'spine-side-profile');
  await visit('pe.r899.042');await push('同灰度');await push('形状与组名');await shot(lab,'shape-and-team');
  await visit('pe.r899.043');await change(5,0);await push('上下对照');await shot(lab,'pulse-correspondence');
  await visit('pe.r899.046');await push('颗粒物浓度');await push('加地点时间');await shot(lab,'air-report-heading');
  await visit('chemistry.r835.001');await push('隔热柄');await change(190,0);await push('丙');await shot(lab,'handle-and-base');
  await visit('science.read-mass-ratios-from-balanced-formulas');await change(2,0);await change(32,1);await push('计算值');await shot(lab,'balanced-mass-units');
  await visit('chemistry.r835.007');await change(6,0);await change(9,1);await push('配对后');await push('剩余离子');await shot(lab,'ion-change-ledger');
  await visit('chemistry.water-history-evidence');await push('合成');await push('已鉴别');await push('氢');await shot(lab,'water-element-history');
  await visit('biology.flowering-plant-organ-levels');await push('种子');await push('主要功能');await change(1.75,0);await shot(lab,'flowering-plant-view');
  await visit('biology.harvest-organ-task');await push('马铃薯');await push('结构');await change(1.3,0);await shot(lab,'tuber-bud-window');
  await visit('biology.identify-a-modified-leaf-from-its-continuous-attachment-in-two-views');await push('看末端');await change(68,0);await push('剖面');await shot(lab,'leaf-pitcher-section');
  await visit('biology.co2-plants');await change(12,0);await change(4,1);await push('氧气');await push('净量');await shot(lab,'light-and-respiration');
  await visit('physics.jiaoke8-upper-unit-table');await change(12,0);await push('体积');await push('分一层');await shot(lab,'cube-unit-slice');
  await visit('physics.motion-sound-light');await change(5,0);await push('振动');await push('开');await push('光路');await shot(lab,'cart-light-track');
  await visit('physics.suke8-lower-analogy');await push('原子结构');await push('外围');await change(61,0);await shot(lab,'atomic-outer-marks');
  await visit('physics.suke8-lower-evidence');await push('叠加模型');await change(6,0);await change(85,1);await shot(lab,'particle-track-overlay');
  await visit('biology.north-r358-rings');await change(5,0);await change(9,1);await push('轮带');await shot(lab,'annual-band-pairs');
  await visit('biology.north-r358-roots-in-profile');await change(20,0);await change(15,1);await change(2,2);await push('根深');await change(11,3);await shot(lab,'root-depth-scale');
  await visit('biology.north-r358-root-rate');await change(8,0);await push('新生段');await shot(lab,'root-growth-strips');
  await visit('biology.plant-growth-direction');await change(4,0);await push('右侧');await push('上一记录');await shot(lab,'shoot-tip-positions');
  await visit('biology.plant-water-route-tracer-evidence');await change(4,0);await push('增加水面');await change(1.4,1);await shot(lab,'leaf-water-window');
  await visit('science.fruit-origin-follow-flower-part');await push('幼果');await push('胚珠');await change(67,0);await shot(lab,'ovule-seed-window');
  await visit('science.r835.022');await change(6,0);await push('存在');await push('阴影');await shot(lab,'leaf-shade-strips');
  await visit('science.r835.119');await change(16,0);await push('中断');await push('出水比较');await shot(lab,'irrigation-branches');
  await visit('biology.count-new-species-names-only-once-when-class-lists-merge');await change(1,0);await push('合并');await push('野兔');await shot(lab,'species-list-overlap');
  await visit('biology.distinguish-a-mapped-wildlife-range-from-the-number-of-individuals');await change(5,0);await change(4,1);await push('未记录格');await shot(lab,'wildlife-range-grid');
  await visit('biology.habitat-fragmentation-corridor-outcomes');await push('有廊道');await change(5,0);await push('经过点');await shot(lab,'corridor-crossing');
  await visit('biology.food-chain');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(5).click();await push('从起点指向终点');await change(65,0);await shot(lab,'grasshopper-to-frog');
  await visit('biology.jishao-r354-vegetation-not-the-clock');await push('高地');await push('中期');await push('同一时期');await shot(lab,'elevation-and-time');
  await visit('biology.separate-moss-occupied-plot-frequency-from-moss-surface-cover');await change(7,0);await change(3,1);await push('面积');await shot(lab,'moss-square-fractions');
  await visit('biology.slope-restoration');await push('草地');await change(80,0);await push('有叶');await push('泥沙');await shot(lab,'sediment-on-grass');
  await visit('biology.north-r358-forest-reservoir');await push('林地');await change(80,0);await push('有叶');await push('蓄水');await shot(lab,'woodland-rainfall');
  await visit('science.r835.102');await change(4,0);await push('密封');await push('原位大小');await shot(lab,'diaphragm-and-air');
  await visit('science.vital-capacity-record-interpreted');await change(42,0);await change(3,1);await push('计算值');await push('时间轴');await shot(lab,'breaths-per-minute');
  await visit('biology.bnu-seven-lower-folio-25');await change(175,0);await push('实际含量');await push('分份');await shot(lab,'protein-at-weight');
  await visit('biology.bnu-seven-lower-folio-102');await change(12,0);await push('40 人');await push('比例');await shot(lab,'survey-fraction-scale');
  const related=async(i,step)=>p.evaluate(([i,step])=>{
    const id=englishPracticeKey899(pairs899,899,i),d=studyData.find(d=>d.name==='english');
    history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course:d.more[id].card,example:id,step}));
    dispatchEvent(new PopStateEvent('popstate'));
  },[i,step]);
  await related(215,0);
  await find('.reading-strip input').first().press('End');
  assert.match(await find('.reading-closer').textContent(),/Pond.*16 ducks/);
  await shot('.mini-quiz','farm-reading-strip');
  await related(219,1);
  await find('.reading-strip input').first().press('End');
  assert.match(await find('.reading-closer').textContent(),/Drink.*\?/);
  await shot('.mini-quiz','lunch-missing-drink');
  await related(3,1);
  await find('.word-entry input').fill('cats');
  await shot('.mini-quiz','type-a-plural');
  await related(27,1);
  await find('.word-entry input').fill('thank you');
  await find('.word-entry input').press('Enter');
  assert.equal(await find('.mini-quiz .result.incorrect').count(),1);
  await shot('.mini-quiz','polite-thanks-case');





  const recovered=await p.evaluate(()=>{
    const d=studyData.find(t=>t.name==='english');
    let lookups=0,answers=0;
    const get=q=>document.querySelector(q);
    const verify=(ok,s)=>{if(!ok)throw Error(s)};
    for(const [i,[parent,refs]] of pairs899.entries()){
      const task=englishPracticeKey899(pairs899,899,i),item=d.more[task];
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
  assert.deepEqual(recovered,{lookups:374,answers:558});
  await p.evaluate(()=>{
    const ids=pairs899.flatMap(([, ,pair],i)=>pair.map((q,j)=>({i,j,q}))).filter(({q})=>!q[2]);
    const source=studyData.find(d=>d.name==='english');
    const check=(ok,label)=>{if(!ok)throw Error(label)};
    for(const sensitive of [true,false]){
      const {i,j,q}=ids.find(({q})=>!!q[6]===sensitive&&q[3][0].match(/[A-Za-z]/)&&!q[3].includes(q[3][0].toUpperCase()));
      const task=englishPracticeKey899(pairs899,899,i),course=source.more[task].card;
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
    for(const [n] of topics899){
      const cls='.terra899',key=topic899Key;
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
    return {meaning:Object.keys(meaning899Labs).length,motion:Object.keys(motion899Labs).length,newLessons:topics899.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R899',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
