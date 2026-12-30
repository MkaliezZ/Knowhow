// node tests/check_r856_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  const lab='.lesson-rule > .topic-lab',active=find(lab).first(),stage=active.locator('.project-stage');
  const push=async name=>{
    const option=active.getByRole('button',{name,exact:true});
    if(narrow)await option.tap();else await option.click();
  };
  const change=async(n,k=0)=>active.locator('input').nth(k).evaluate((bar,value)=>{
    bar.value=value;bar.dispatchEvent(new Event('input',{bubbles:true}));
  },n);
  const check=async()=>active.locator('.project-check').click();
  await visit('physics.convex-lens-image');
  const marker=stage.locator('[data-control="0"]');
  await marker.scrollIntoViewIfNeeded();
  const bounds=await marker.boundingBox(),x=bounds.x+bounds.width/2,y=bounds.y+bounds.height/2;
  if(narrow){
    const cdp=await p.context().newCDPSession(p);
    for(const [type,dx] of [['touchStart',0],['touchMove',28],['touchEnd',28]]){
      await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y}]});
    }
    await cdp.detach();
  }else{
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+35,y,{steps:5});await p.mouse.up();
  }
  assert(Number(await active.locator('input').first().inputValue())<18,'Dragging the object changes its distance.');
  await change(9);assert.match(await stage.textContent(),/倒立放大实像/);await shot(lab,'thin-lens');
  await change(6);assert.match(await stage.textContent(),/平行/);
  await change(4);assert.match(await stage.textContent(),/正立放大虚像/);await shot(lab,'virtual');
  await visit('physics.refraction-air-water');
  await push('同时看反射');assert.match(await stage.textContent(),/32.0|32°/);await shot(lab,'refraction');
  await push('水');await change(60);assert.match(await stage.textContent(),/全反射/);
  await visit('physics.jiaoke8-upper-pinhole');await change(6);await change(12,1);await shot(lab,'pinhole');
  await visit('physics.r835.017');await push('遮住上半');assert.match(await stage.textContent(),/完整/);await shot(lab,'aperture');
  await visit('physics.jiaoke8-upper-mirror-distance');await change(7);await shot(lab,'mirror-distance');
  await visit('chemistry.use-shell-diagrams-to-predict-which-electrons-change-when-an-ion-forms');
  await push('镁');await change(1);await check();await shot(lab,'magnesium');
  await visit('chemistry.check-reaction-identities-as-well-as-atom-balance');await push('AB');await change(2);await check();await shot(lab,'atom-balance');
  await visit('history.read-tang-plough-and-waterwheel-images-by-their-different-farm-tasks');await change(7);await shot(lab,'waterwheel');
  await visit('history.distinguish-a-cylinder-seal-from-its-unrolled-impression');await change(14);await shot(lab,'seal');
  await visit('geography.r856.003');await change(5);await shot(lab,'jingjiang');
  await visit('geography.r856.016');await change(5);await shot(lab,'pasture');
  await visit('geography.r856.020');await change(14);await shot(lab,'plateau');
  await visit('geography.r856.021');await shot(lab,'stone-house');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    const d=humanities.find(d=>d.name==='geography');
    for(const [n] of earthMoreTopics){
      const id='geography.r856.'+String(n).padStart(3,'0'),t=d.more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule .earth856'),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {physics:Object.keys(opticLabs).length,chemistry:Object.keys(chemPlusLabs).length,history:Object.keys(historyPlusLabs).length,geography:earthMoreTopics.length,graded};
  });
  assert.equal(verified.graded,verified.geography*2);
  assert.deepEqual(errors,[]);
  console.log('R856',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
