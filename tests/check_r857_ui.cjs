// node tests/check_r857_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('pe.football-level-3-technique');
  const marker=stage.locator('[data-control="0"]');
  await marker.scrollIntoViewIfNeeded();
  const bounds=await marker.boundingBox(),x=bounds.x+bounds.width/2,y=bounds.y+bounds.height/2;
  const dy=(await stage.boundingBox()).width*44/360;
  assert.match(await stage.textContent(),/穿过防守圈/);
  if(narrow){
    const cdp=await p.context().newCDPSession(p);
    for(const [type,delta] of [['touchStart',0],['touchMove',dy],['touchEnd',dy]])
      await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:y+delta}]});
    await cdp.detach();
  }else{
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,y+dy,{steps:5});await p.mouse.up();
  }
  assert.equal(await active.locator('input').first().inputValue(),'0');
  assert.match(await stage.textContent(),/两处防守圈分开/);
  await shot(lab,'passing-lane');
  await visit('pe.basketball-level-3-technique');await push('反弹');await shot(lab,'bounce-pass');
  await visit('arts.use-three-distances-and-painting-treatment-for-a-landscape');
  await push('浅设色');await shot(lab,'high-distance');
  await push('深远');await shot(lab,'deep-distance');
  await push('平远');await shot(lab,'level-distance');
  await visit('arts.choose-neighbor-and-complement-relationships-on-a-color-wheel');
  await active.locator('.project-choices').last().locator('button').nth(4).click();
  await shot(lab,'wheel-leaf');
  await visit('arts.compare-relative-size-and-parallel-perspective-in-a-scene');await shot(lab,'perspective');
  await visit('arts.plan-hand-drawn-or-object-animation-through-exposure-and-preview');await shot(lab,'frames');
  await visit('labor.assemble-and-check-a-model-against-a-drawing');
  await change(3);await push('大于轴径');await check();await shot(lab,'axle');
  await visit('labor.r857.019');await push('左');await change(1);await check();await shot(lab,'fish-print');
  await visit('labor.r857.007');await shot(lab,'loom');
  await visit('labor.r857.013');await shot(lab,'paper-flower');
  await visit('labor.r857.021');await shot(lab,'step-layers');
  await visit('math.r857.025');await change(12);await check();await shot(lab,'common-ruler');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of primaryMoreTopics){
      const id=primary857Key(n),t=[...studyData,...extendedCourses].find(d=>d.more[id]).more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule .primary857'),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {arts:Object.keys(artsPlusLabs).length,sport:Object.keys(sportPlusLabs).length,labor:Object.keys(laborPlusLabs).length,newLessons:primaryMoreTopics.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R857',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
