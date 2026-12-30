// node tests/check_r864_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('biology.dominant-heterozygote');await push('按表现');await shot(lab,'gene-grid');
  await visit('biology.representation-gamete-random-union-fair');await change(18);await shot(lab,'trait-draw');
  await visit('biology.suke-r354-short-mark-on-long-chain');await push('DNA');await shot(lab,'gene-window');
  await visit('biology.adaptation-selection-variation');await push('交换优势');await shot(lab,'survival-swap');
  await visit('biology.variation-distribution-and-environment-comparison');await change(2);await shot(lab,'trait-spread');
  await visit('biology.roundworm-annelid-arthropod-structural-key');await push('环节与刚毛');await shot(lab,'worm-segments');
  await visit('biology.bird-ventilation-and-gas-exchange');await push('气体交换');await shot(lab,'bird-lungs');
  await visit('biology.trace-the-central-vertebral-series-instead-of-counting-external-ridges');await change(10);await shot(lab,'fish-spine');
  await visit('biology.trace-the-central-vertebral-series-instead-of-counting-external-ridges');await push('体表');await push('胸鳍');await shot(lab,'fish-fins');
  await visit('biology.suke-r356-egg-shell-and-yolk');await push('胚盘');await shot(lab,'egg-disc');
  await visit('biology.frog-development-habitat-transition');await push('第三');await shot(lab,'tadpole-limbs');
  await visit('biology.compare-frog-front-and-hind-limb-forms-before-explaining-movement');await push('功能线索');await shot(lab,'frog-legs');
  await visit('biology.read-the-cap-gill-and-stalk-labels-on-a-known-shiitake-diagram');await push('下侧');await shot(lab,'mushroom-gills');
  await visit('biology.suke-r356-cocoon-and-pupa');await push('依据');await shot(lab,'cocoon-inside');
  await visit('biology.fossil-superposition-relative-timeline');await push('中段缺失');await shot(lab,'strata-gap');
  await visit('biology.evolution-tree-shared-node-versus-tip');await active.getByRole('button',{name:'翻转',exact:true}).first().click();await shot(lab,'evolution-turn');
  await visit('biology.homologous-structure-versus-analogous-function');await push('末端指骨');await shot(lab,'bone-match');
  await visit('biology.suke-r356-time-model-scaling');await change(35);await shot(lab,'earth-clock');
  await visit('biology.ecology-decomposer-recycling');await push('植物获取');await shot(lab,'carbon-food');
  await visit('biology.food-web-multi-path-indirect-effects');await active.getByRole('button',{name:'移去',exact:true}).first().click();await shot(lab,'food-paths');
  await visit('math.coordinate-translation-add-signed-components');await change(5);await change(-4,1);await shot(lab,'shift-xy');
  await visit('math.classify-transform-by-correspondence-and-orientation');await change(5);await shot(lab,'shift-flag');
  await visit('math.convert-a-bearing-to-an-angle-from-east');await change(62);await shot(lab,'lamp-bearing');
  await visit('math.reflect-polygon-coordinates-across-x-or-y-axis');await push('关于 x 轴');await shot(lab,'mirror-x');
  await visit('math.compose-reflections-in-perpendicular-axes-as-a-half-turn-about-their-intersection');await push('再翻 y 轴');await shot(lab,'double-mirror');
  await visit('math.track-direction-and-length-of-a-grid-segment-after-a-quarter-turn');await push('转 90°');await shot(lab,'quarter-turn');
  await visit('math.bnu-eight-lower-rotation');await change(120);await shot(lab,'triangle-turn');
  await visit('math.measure-the-straight-displacement-of-a-point-after-a-quarter-turn');await change(95);await shot(lab,'chord-arc');
  await visit('math.verify-a-shared-half-turn-center-from-all-paired-midpoints');await change(5);await shot(lab,'turn-centre');
  await visit('math.predict-whether-a-cutout-opens-into-one-hole-or-a-reflected-pair');await push('展开');await shot(lab,'paper-holes');
  await visit('math.mirror-pose-one-change');await change(-15);await shot(lab,'doll-reflect');
  await visit('science.r864.001');await change(4);await shot(lab,'drop-rotor');
  await visit('science.r864.003');await push('放上尺子');await shot(lab,'path-ruler');
  await visit('science.r864.005');await change(3);await shot(lab,'hidden-birds');
  await visit('science.r864.007');await push('面对你');await shot(lab,'left-hand');
  await visit('science.r864.009');await push('倒放');await shot(lab,'map-half');
  await visit('science.r864.011');await change(5);await shot(lab,'bark-lines');
  await visit('science.r864.015');await push('种数');await shot(lab,'garden-list');
  await visit('science.r864.017');await push('稍后');await shot(lab,'car-start');
  await visit('science.r864.019');await change(3);await shot(lab,'cargo-deck');
  await visit('science.r864.021');await push('打开');await shot(lab,'day-sky');
  await visit('science.r864.023');await change(6);await shot(lab,'snail-trace');
  await visit('english.beijing-six-upper-ask-for-a-distinguishing-clue-in-a-quiz');await change(2);await push('两格对读');await check();await shot(lab,'clue-caps');
  await visit('english.pep-four-upper-original-hat-joke');await chooseDiagram(0,2);await chooseDiagram(1,1);await check();await shot(lab,'snowman-story');
  await visit('english.fj6b-bye-p59');await push('两格对读');await shot(lab,'album-gift');
  await visit('english.fltrp-eight-lower-distinct-explorer-result');await push('第二条线索');await check();await shot(lab,'travel-plan');
  await visit('english.she54-six-upper-distinct-reading-plan-log');await chooseDiagram(0,0);await chooseDiagram(1,1);await chooseDiagram(2,1);await check();await shot(lab,'reading-goal');
  await visit('english.fltrp-wusi-seven-upper-distinct-result-phrase');await change(1);await chooseDiagram(2,0);await check();await shot(lab,'icy-road');
  await visit('english.sflep-nine-lower-distinguish-simultaneous-as-from-a-reason');await change(0);await check();await shot(lab,'while-link');
  await visit('science.r864.022');await active.getByRole('button',{name:'胸',exact:true}).nth(0).click();await active.getByRole('button',{name:'胸',exact:true}).nth(2).click();await shot(lab,'ant-legs');
  await visit('science.r864.028');await push('打开');await shot(lab,'hidden-wires');
  await visit('science.r864.035');await change(3);await shot(lab,'flower-hours');
  await visit('english.season-changes-keep-then-now-same-place');await push('右图');await chooseDiagram(1,0);await check();await shot(lab,'then-now');
  await visit('english.fj6b-look-p15');await chooseDiagram(0,1);await chooseDiagram(2,1);await check();await shot(lab,'mass-volume');
  await visit('english.sflep-seven-upper-distinguish-the-final-gap-from-a-temperature-rise');await chooseDiagram(1,0);await chooseDiagram(2,1);await check();await shot(lab,'reading-gap');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics864){
      const cls='.terra864',key=topic864Key;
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
    return {biology:Object.keys(biology864Labs).length,math:Object.keys(maths864Labs).length,english:Object.keys(reading864Labs).length,newLessons:topics864.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R864',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
