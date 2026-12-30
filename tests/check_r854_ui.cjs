// node tests/check_r854_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('biology.cell-nucleus-function');
  const detail=find('.lesson-rule > .topic-lab .cell-plus');
  const first=await detail.locator('svg').first().innerHTML();
  const target=detail.getByRole('button',{name:'液泡',exact:true});
  if(narrow)await target.tap();else await target.click();
  assert.notEqual(first,await detail.locator('svg').first().innerHTML());
  await detail.getByRole('button',{name:'细胞核',exact:true}).click();
  await shot('.topic-lab[data-model="cellplus-nucleus"]','cell-cutaway');
  await visit('biology.pep7u-model-angle-occlusion');
  const rotated=find('.topic-lab[data-model="cellplus-depth"]');
  await rotated.getByRole('button',{name:'前半剖开',exact:true}).click();
  const axis=rotated.locator('input').first();
  await axis.press('Home');await axis.press('ArrowRight');
  assert.equal(await axis.inputValue(),'10');
  await axis.evaluate(el=>{el.value=140;el.dispatchEvent(new Event('input'))});
  await shot('.topic-lab[data-model="cellplus-depth"]','cell-rotation');
  await visit('biology.airway-section-scale');
  await shot('.topic-lab[data-model="cellplus-airway"]','airway');
  await visit('biology.ciliate-structures-track-feeding-and-water');
  await shot('.topic-lab[data-model="cellplus-vacuoles"]','ciliate');
  await visit('physics.trace-a-generator-current-through-rings-and-brushes');
  const rings=find('.topic-lab[data-model="phys-slip-rings"]');
  const contact=rings.getByRole('button',{name:'离开',exact:true}).first();
  if(narrow)await contact.tap();else await contact.click();
  assert.match(await rings.locator('.topic-result').innerText(),/没有电流/);
  await shot('.topic-lab[data-model="phys-slip-rings"]','brushes');
  await visit('physics.compass-local-north');
  await shot('.topic-lab[data-model="phys-needle-pair"]','compass');
  await visit('geography.r854.006');
  const onsen=find('.topic-lab[data-model="onsen-section"]');
  await onsen.getByRole('button',{name:'修建浴场'}).click();
  await shot('.topic-lab[data-model="onsen-section"]','hot-spring');
  await visit('geography.r854.003');
  const monsoon=find('.topic-lab[data-model="peninsular-winds"]');
  await monsoon.getByRole('button',{name:'水汽'}).click();
  await monsoon.locator('input').first().evaluate(el=>{el.value=7;el.dispatchEvent(new Event('input'))});
  await shot('.topic-lab[data-model="peninsular-winds"]','monsoon');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    const d=humanities.find(d=>d.name==='geography');
    for(const [n] of geoNewTopics){
      const id='geography.r854.'+String(n).padStart(3,'0'),t=d.more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule .geo854'),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {cells:Object.keys(cellPlusLabs).length,physics:Object.keys(physicsPlusLabs).length,graded};
  });
  assert.equal(verified.graded,30);
  assert.deepEqual(errors,[]);
  console.log('R854',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
