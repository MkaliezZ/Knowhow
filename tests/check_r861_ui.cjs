// node tests/check_r861_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('physics.align-timing-events-with-distance-markers-when-measuring-average-cart-speed');await push('车尾到 B');await shot(lab,'cart-time');
  await visit('physics.suke8-lower-vertical');await change(20);await push('两者');await shot(lab,'plumb-line');
  await visit('physics.sk8u-flat-interval');await change(7);await push('持续放热');await shot(lab,'freeze-plateau');
  await visit('physics.suke9-upper-torch-function');await push('闭合');await shot(lab,'flashlight-on');
  await push('电路图');await shot(lab,'flashlight-wiring');
  await visit('physics.suke9-upper-table-ohms');await change(3);await change(15,2);await shot(lab,'voltage-ratio');
  await visit('physics.calibrate-a-floating-hydrometer-and-read-the-liquid-surface');await shot(lab,'hydrometer');
  await visit('physics.sound-reflection-delay');await change(0.4);await shot(lab,'echo-path');
  await visit('math.triangle-rigidity-under-fixed-side-lengths-and-diagonal-bracing');await change(65);await shot(lab,'fixed-lengths');
  await visit('math.transfer-a-length-equality-from-congruent-right-isosceles-pairs-into-a-square-sum-proof');await change(5);await shot(lab,'rotate-squares');
  await visit('math.bnu-eight-lower-indirect');await change(18);await shot(lab,'midsegment');
  await visit('math.compare-inscribed-viewing-angles-on-the-same-side-of-a-fixed-chord');await change(235);await shot(lab,'chord-angle');
  await visit('math.derive-line-circle-position-from-perpendicular-distance-and-radius');await change(4);await shot(lab,'circle-line');
  await visit('biology.bnu-seven-lower-folio-40');await chooseDiagram(0,3);assert.match(await active.innerText(),/肺部交换/);await shot(lab,'blood-loop');
  await visit('biology.venous-valves-flow-and-backflow');await push('反向');assert.match(await active.innerText(),/合拢/);await shot(lab,'vein-valve');
  await visit('biology.bnu-seven-lower-folio-36');await shot(lab,'blood-disc');
  await visit('biology.bnu-seven-lower-folio-68');await change(1);assert.match(await stage.textContent(),/略低/);await shot(lab,'breath-in');
  await visit('biology.eye-model-adjustable-focus-plan');await push('凹透镜');assert.match(await stage.textContent(),/膜上/);await shot(lab,'focus-plane');
  await visit('biology.bnu-seven-lower-folio-130');await change(90);await shot(lab,'elbow-motion');
  await visit('biology.bnu-seven-lower-folio-11');await shot(lab,'digestive-path');
  await visit('biology.pep7u-parallel-organ-levels');await chooseDiagram(0,2);await shot(lab,'levels-heart');
  await visit('biology.food-groups-versus-items');await change(4);await shot(lab,'food-groups');
  await visit('it.r861.010');await change(10);await shot(lab,'cart-parts');
  await visit('it.r861.040');await push('16 × 16');await shot(lab,'moon-samples');
  await visit('it.r861.041');await change(198);await change(55,1);await shot(lab,'colour-channels');
  await visit('it.r861b.003');await push('倒转拼合');await shot(lab,'sum-by-pairs');
  await visit('it.r861b.051');await push('缺测');await shot(lab,'sensor-gap');
  await visit('it.r861b.063');await change(8);await shot(lab,'queue-share');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [rows,key,cls] of [[topics861,topic861Key,'.ict861'],[itExtra861Topics,itExtra861Key,'.ite861']])for(const [n] of rows){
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
    return {physics:Object.keys(physics861Labs).length,math:Object.keys(maths861Labs).length,biology:Object.keys(humanLabs).length,newLessons:topics861.length+itExtra861Topics.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R861',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
