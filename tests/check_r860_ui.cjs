// node tests/check_r860_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('geography.read-an-axial-tilt-angle-by-distinguishing-plane-from-normal');await push('右侧');await shot(lab,'tilt-orbit');
  await visit('geography.xiang8-upper-yellow-reach-dividers');await change(3);await shot(lab,'river-sections');
  await visit('geography.river-basin-divide');await push('东支');await push('判读线');await shot(lab,'rain-basin');
  await visit('geography.cover-erosion-comparison');await push('大雨');await push('有植被');await shot(lab,'hillside-cover');
  await visit('geography.pep-seven-upper-rock-and-fossil');await push('中期');await push('同类化石');await shot(lab,'rock-drift');
  await visit('geography.classify-rainfall-by-the-lifting-cause-in-a-weather-schematic');await shot(lab,'upslope');
  await push('冷暖相遇');await shot(lab,'weather-front');
  await visit('geography.find-same-month-overlap-between-the-warm-season-and-rainfall-on-an-east-coast-climate-chart');await change(8);await shot(lab,'rainfall-month');
  await visit('geography.gded8-upper-terraces');await change(5);await shot(lab,'terraced-slope');
  await visit('math.bnu-eight-lower-changes');await change(3);await shot(lab,'multiply-negative');
  await visit('math.cutout-domain');await change(2.5);await shot(lab,'cut-corners');
  await visit('math.cancelled-hole-check');await change(3);await check();await shot(lab,'cancelled-hole');
  await visit('english.pep-three-upper-colour-focus');await chooseDiagram(0,1);await push('blue fish');await check();
  assert.match(await active.innerText(),/匹配/);await shot(lab,'fish-colour');
  await visit('english.kepu8-lower-coin-value-cents');await change(4);await check();
  assert.match(await stage.textContent(),/\$1[.]00/);await shot(lab,'stamp-price');
  await visit('english.match-festival-actions-to-captions');await chooseDiagram(1,0);await check();assert.match(await active.innerText(),/符合这幅图/);await shot(lab,'moon-caption');
  await visit('english.pep-seven-upper-distinct-overnight');await push('查原始记录');
  assert.match(await stage.textContent(),/Mon 22:00/);await chooseDiagram(2,0);
  assert.match(await stage.textContent(),/交换第二/);
  await visit('english.read-celsius-and-fahrenheit-labels-in-english');await change(20);await check();assert.match(await stage.textContent(),/68°F/);await shot(lab,'english-thermometer');
  await visit('english.beijing-six-lower-compare-speeds-in-the-right-direction');await change(3);await check();assert.match(await stage.textContent(),/same speed/);
  await visit('practice.r860.008');await change(1970);await shot(lab,'pavilion-year');
  await visit('practice.r860.036');await change(40);await shot(lab,'frame-shear');
  const before=await stage.innerHTML();await push('加定长对角杆');assert.notEqual(await stage.innerHTML(),before);await shot(lab,'braced-frame');
  await visit('practice.r860.048');await change(1.5);await shot(lab,'album-scale');
  await visit('practice.r860.055');await push('年份等距');await shot(lab,'spaced-years');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of practiceMoreTopics){
      const id=practice860Key(n),t=[...studyData,...extendedCourses].find(d=>d.more[id]).more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule .practice860'),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {geography:Object.keys(geoPlusLabs).length,math:Object.keys(numbersLabs).length,english:Object.keys(englishMoreLabs).length,newLessons:practiceMoreTopics.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R860',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
