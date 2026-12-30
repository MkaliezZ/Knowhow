// node tests/check_r852_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  const openShared=async()=>{
    const entry=find('.lesson-rule summary').filter({hasText:'再看本课的共用教具'});
    if(await entry.count())await entry.click();
  };
  await open('物理/平面镜成像');
  await openShared();
  const mirror=find('.forces-scene');
  const short=mirror.getByRole('button',{name:'短镜'});
  if(narrow)await short.tap();else await short.click();
  assert.match(await mirror.locator('output').first().innerText(),/看不到/);
  await mirror.getByRole('button',{name:'长镜'}).click();
  assert.match(await mirror.locator('output').first().innerText(),/进入眼睛/);
  await shot('.forces-scene','mirror');
  await open('化学/元素周期律');
  await openShared();
  const periodic=find('.matter-scene');
  const bar=periodic.locator('input').first();
  await bar.press('Home');await bar.press('ArrowRight');await bar.press('ArrowRight');
  assert.match(await periodic.locator('output').first().innerText(),/锂/);
  await bar.blur();
  await shot('.matter-scene','atomic-shells');
  await open('生物/显微镜下的倒像');
  const lens=find('.topic-lab[data-model="slide-focus"]'),fields=lens.locator('input');
  // A task-specific model can precede this shared microscope.
  await openShared();
  await fields.nth(0).press('ArrowLeft');await fields.nth(0).press('ArrowLeft');
  await fields.nth(1).press('ArrowRight');await fields.nth(1).press('ArrowRight');
  const high=lens.getByRole('button',{name:'20×'});
  if(narrow)await high.tap();else await high.click();
  await fields.last().press('ArrowRight');await fields.last().blur();
  assert.match(await lens.locator('.topic-result').innerText(),/68 μm/);
  assert.match(await lens.locator('svg').first().textContent(),/星标在视野内.*清晰/);
  await shot('.topic-lab[data-model="slide-focus"]','microscope');
  await open('科学/位置与路线','science.r852.002');
  const book=find('.studio-lab [data-tap="0"][data-value="1"]');
  if(narrow)await book.tap();else await book.click();
  assert.match(await find('.studio-lab + .topic-result').innerText(),/书的左边/);
  await shot('.topic-lab[data-model="desk-position"]','reference');
  await open('历史/历史时间与证据范围');
  await openShared();
  await shot('.source-scene','archive');
  await open('科学/部件配合与运动空间','science.r852.014');
  const slide=find('.studio-lab [data-control="3"]');
  await slide.scrollIntoViewIfNeeded();
  const bounds=await slide.boundingBox();
  const x=bounds.x+bounds.width/2,y=bounds.y+bounds.height/2;
  if(narrow){
    const cdp=await p.context().newCDPSession(p);
    for(const [type,dx] of [['touchStart',0],['touchMove',24],['touchEnd',24]])
      await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y}]});
    await cdp.detach();
  }else{
    await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+35,y,{steps:8});await p.mouse.up();
  }
  assert.ok(Number(await find('.studio-lab input').last().inputValue())>0,'Offset');
  assert.match(await find('.studio-lab .project-stage').textContent(),/还不符合/);
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let scenarios=0,graded=0;
    const seen=new Set(),wrap=document.createElement('div');
    wrap.classList.add('study');
    document.body.append(wrap);
    const saved=()=>JSON.stringify(JSON.parse(localStorage.getItem('knowhow.study.v2')).done);
    const initial=saved();
    for(const [key,{model}] of Object.entries({...studioCards,...natureCards})){
      if(seen.has(model))continue;
      wrap.replaceChildren(workshops.card(key));
      const lab=wrap.querySelector('.studio-lab');
      if(!lab)continue;
      seen.add(model);
      const first=lab.querySelector('.project-stage').innerHTML;
      const verify=()=>{
        const art=lab.querySelector('svg');
        check(art&& !/NaN|undefined|Infinity/.test(art.outerHTML),key);
        for(const el of art.querySelectorAll('rect,circle,ellipse')){
          for(const attr of ['width','height','r','rx','ry']){
            if(el.hasAttribute(attr))check(Number(el.getAttribute(attr))>=0,key+' '+el.outerHTML);
          }
        }
        check(wrap.querySelector('.topic-result').textContent.length>=6,'Output '+key);
        check(document.documentElement.scrollWidth<=innerWidth+1,'Width '+key);
      };
      verify();
      for(const row of lab.querySelectorAll('.project-row')){
        const range=row.querySelector('input');
        for(const value of range?[range.max,range.min]:row.querySelectorAll('button')){
          if(range){range.value=value;range.dispatchEvent(new Event('input'))}else value.click();
          verify();lab.querySelector('.project-check').click();verify();scenarios++;
        }
      }
      wrap.querySelector('.topic-head button').click();
      check(wrap.querySelector('.project-stage').innerHTML===first,'Reset '+key);
    }
    wrap.remove();check(initial===saved(),'Preview affected progress');
    const d=studyData.find(d=>d.name==='science');
    for(const [code] of sciencePoints){
      const id='science.r852.'+code,t=d.more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule .topic-lab,.lesson-rule .lab-widget,.lesson-rule .lens-demo'),'Activity '+id);
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {models:seen.size,scenarios,graded};
  });
  assert.equal(verified.graded,30);
  assert.ok(verified.models>=34);
  assert.deepEqual(errors,[]);
  console.log('R852',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
