// node tests/check_r851_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  p.setDefaultTimeout(15000);
  await p.goto(url.href,{timeout:90000});
  assert.deepEqual(errors,[]);
  const find=s=>p.locator(s);
  const open=async(course,example='')=>p.evaluate(([course,example])=>{
    history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step:0}));
    dispatchEvent(new PopStateEvent('popstate'));
  },[course,example]);
  async function shot(selector,name){
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' overflows');
    if(capture)await find(selector).first().screenshot({path:path.join(capture,name+'.png')});
  }
  await open('生物/血液循环','biology.pulmonary-systemic-loops-trace');
  const bar=find('.life-lab input').first(),result=find('.life-lab + .topic-result');
  await bar.press('ArrowRight');
  assert.match(await result.innerText(),/肺动脉/);
  const oxygen=find('.life-lab .project-choices button').first();
  if(narrow)await oxygen.tap();else await oxygen.click();
  await shot('.topic-lab[data-model="heart-loop"]','blood-flow');
  const lung=find('.life-lab .project-stage [data-tap="0"][data-value="3"]').first();
  if(narrow)await lung.tap();else await lung.click();
  assert.match(await result.innerText(),/氧由肺泡/);
  await find('.life-lab .project-check+button').click();
  await bar.press('End');
  assert.match(await result.innerText(),/右心房/);
  await find('.life-log button').click();
  assert.equal(await bar.inputValue(),'3');
  await open('生物/肺通气与气体交换','biology.r851.003');
  const grip=find('.life-lab [data-control]').first();
  await grip.scrollIntoViewIfNeeded();
  const box=await grip.boundingBox();
  const x=box.x+box.width/2,y=box.y+box.height/2;
  if(narrow){
    const cdp=await p.context().newCDPSession(p);
    for(const [type,dy] of [['touchStart',0],['touchMove',30],['touchEnd',30]])
      await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:y+dy}]});
    await cdp.detach();
  }else{
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,y+35,{steps:8});await p.mouse.up();
  }
  assert.ok(Number(await bar.inputValue())>5,'diaphragm');
  assert.match(await result.innerText(),/刚才膈下移/);
  await bar.press('ArrowLeft');
  assert.match(await result.innerText(),/刚才膈上移/);
  await find('.life-lab .project-choices button').nth(1).click();
  assert.match(await result.innerText(),/氧从肺泡进入血液/);
  await open('数学/从不同方向观察');
  const number=find('.number-scene');
  const shared=number.locator('xpath=ancestor::details[1]').locator(':scope > summary').filter({hasText:'再看本课的共用教具'});
  if(await shared.count())await shared.click();
  const countBefore=await number.locator('output').first().innerText();
  const tile=number.locator('[data-move="!0"]');
  if(narrow)await tile.tap();else await tile.click();
  assert.notEqual(await number.locator('output').first().innerText(),countBefore);
  await shot('.number-scene','projection');
  await open('地理/公转与四季');
  const earth=find('.earth-scene'),daylight=await earth.locator('output').first().innerText();
  await earth.getByRole('button',{name:'换半球'}).click();
  assert.notEqual(await earth.locator('output').first().innerText(),daylight);
  await shot('.earth-scene','seasons');
  await open('英语/空间位置和参照物');
  const bag=find('.language-scene');
  const initial=await bag.locator(':scope>output').innerText();
  await bag.locator('input').first().press('End');
  assert.notEqual(await bag.locator(':scope>output').innerText(),initial);
  await bag.locator('input').first().blur();
  await shot('.language-scene','prepositions');
  await open('道德与法治/公共决策与参与');
  const meeting=find('.topic-lab[data-model="meeting"]');
  assert.match(await meeting.locator('.topic-result').innerText(),/12 \/ 18/);
  await meeting.locator('.project-choices button').last().click();
  assert.match(await meeting.locator('.topic-result').innerText(),/12 \/ 30/);
  await shot('.topic-lab[data-model="meeting"]','vote');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const courses=[...studyData,...humanities,...extendedCourses];
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let scenarios=0,variants=0,graded=0;
    const read=()=>Array.from(document.querySelectorAll('.life-lab .project-row'),row=>
      row.querySelector('input')?.valueAsNumber??Array.from(row.querySelectorAll('button')).findIndex(el=>el.getAttribute('aria-pressed')==='true'));
    const checkState=key=>{
      const stage=get('.life-lab .project-stage');
      check(stage.querySelector('svg')&&!/NaN|Infinity|undefined/.test(stage.innerHTML),'Drawing '+key);
      check(get('.life-lab + .topic-result').textContent.length>8,'Output '+key);
      check(document.documentElement.scrollWidth<=innerWidth+1,'Overflow '+key);
    };
    for(const [id,items] of languagePairs){
      const en=courses.find(c=>c.name==='english'),t=en.tasks[id]||en.more[id];
      const container=document.createElement('div');
      container.append(workshops.card(t.card,id));
      const button=container.querySelector('.language-check');
      const output=container.querySelector('.language-scene>output');
      button.click();check(output.textContent.includes('对不上'),id);
      const row=container.querySelector('.language-match');
      row.prepend(row.lastElementChild);button.click();
      check(output.textContent.includes('每行都对上了'),id);
      const flip=container.querySelector('.language-toolbar button');flip.click();
      check(container.querySelector('.language-aim').textContent===items[0][1],id);
      workshops.dispose(container);
    }
    const seen=new Set();
    for(const [key,{model}] of Object.entries(lifeCards)){
      if(seen.has(model))continue;
      seen.add(model);visit(key);
      const initial=JSON.stringify(read());
      const done=()=>JSON.stringify(JSON.parse(localStorage.getItem('knowhow.study.v2')).done);
      const saved=done();
      get('.life-lab .project-check+button').click();
      for(const row of document.querySelectorAll('.life-lab .project-row')){
        const range=row.querySelector('input');
        const variants=range?[range.max,range.min]:Array.from(row.querySelectorAll('button'));
        for(const value of variants){
          if(range){range.value=value;range.dispatchEvent(new Event('input'))}else value.click();
          get('.life-lab .project-check').click();
          checkState(key);scenarios++;
        }
      }
      get('.life-log button').click();check(initial===JSON.stringify(read()),'Restore '+key);
      get('.topic-head button').click();check(initial===JSON.stringify(read()),'Reset '+key);
      check(saved===done(),'Progress changed '+key);
    }
    for(const [id,{values,question,model}] of Object.entries(lifeStart)){
      const c=courses.find(c=>c.tasks[id]||c.more[id]),t=c.tasks[id]||c.more[id];
      visit(t.card,id);
      check(get('.life-lab').closest('.topic-lab').dataset.model===model,'Model '+id);
      check(JSON.stringify(read())===JSON.stringify(values),'Start '+id);
      check(get('.life-lab .project-question').textContent===question,'Prompt '+id);
      checkState(id);variants++;
      if(!id.includes('.r851.'))continue;
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    const civic=new Set();
    for(const [key,{model}] of Object.entries(civicCards)){
      if(civic.has(model))continue;
      civic.add(model); visit(key);
      const readout=get('.civic-lab + .topic-result');
      const before=readout.textContent;
      const current=get('.mini-quiz').dataset.question;
      for(const row of document.querySelectorAll('.civic-lab .project-row')){
        const input=row.querySelector('input');
        for(const value of input?[input.max,input.min]:row.querySelectorAll('button')){
          if(input){input.value=value;input.dispatchEvent(new Event('input'))}else value.click();
          get('.civic-lab .project-check').click();
          check(readout.textContent.length>8&&!/undefined|NaN|Infinity/.test(get('.civic-lab').innerHTML),'Civic activity '+key);
          check(document.documentElement.scrollWidth<=innerWidth+1,key);
        }
      }
      get('.civic-lab').closest('.topic-lab').querySelector('.topic-head button').click();
      check(get('.civic-lab + .topic-result').textContent===before&&get('.mini-quiz').dataset.question===current,'Reset '+key);
    }
    check(graded===40,'New questions');
    return {models:seen.size,civic:civic.size,english:languagePairs.size,scenarios,variants,graded};
  });
  assert.deepEqual(errors,[]);
  console.log('R851',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
