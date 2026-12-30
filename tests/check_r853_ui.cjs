// node tests/check_r853_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  const handle=async(direction=1)=>{
    const grip=find('.field-lab [data-control]').first();
    await grip.scrollIntoViewIfNeeded();
    const box=await grip.boundingBox(),x=box.x+box.width/2,y=box.y+box.height/2;
    if(narrow){
      const cdp=await p.context().newCDPSession(p);
      for(const [type,dx] of [['touchStart',0],['touchMove',28],['touchEnd',28]])
        await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx*direction,y}]});
      await cdp.detach();
    }else{
      await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+46*direction,y,{steps:8});await p.mouse.up();
    }
  };
  await open('科学/结构强度与稳定性','science.stable-support-footprint-lean');
  await handle(-1);
  assert.ok(await find('.field-lab input').first().inputValue()<6);
  await open('科学/结构强度与稳定性','science.read-compression-and-extension-in-a-simply-supported-beam');
  const layer=find('.field-lab').getByRole('button',{name:'下层'});
  if(narrow)await layer.tap();else await layer.click();
  assert.match(await find('.field-lab > .project-stage').textContent(),/受拉/);
  await shot('.topic-lab[data-model="field-bridge-strain"]','beam');
  await open('科学/结构强度与稳定性','science.toy-restores-upright-from-a-rounded-weighted-base');
  await shot('.topic-lab[data-model="field-tumbler"]','tumbler');
  await open('生物/鱼的游泳与呼吸');
  await find('.organism-scene').getByRole('button',{name:'鳃区水流'}).click();
  await shot('.organism-scene','fish');
  await open('生物/血液的组成');
  await find('.organism-scene').getByRole('button',{name:'白细胞'}).click();
  await shot('.organism-scene','blood');
  const geo='geography.gded7-upper-clock',civ='civics.follow-water-scene';
  await open('地理/资料/'+geo,geo);
  const input=find('.lesson-rule .topic-lab input').first();
  const previous=await find('.lesson-rule .topic-result').first().innerText();
  await input.press('ArrowRight');await input.blur();
  assert.notEqual(previous,await find('.lesson-rule .topic-result').first().innerText());
  await shot('.lesson-rule .topic-lab','solar-noon');
  await open('道德与法治/资料/'+civ,civ);
  await shot('.topic-lab[data-model="forum-river"]','stream');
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
    for(const [id,{model}] of Object.entries(fieldLabs)){
      wrap.replaceChildren(workshops.create(id));
      const lab=wrap.querySelector('.field-lab');
      check(lab&&wrap.querySelector('.topic-result').textContent,'Activity '+id);
      if(seen.has(model))continue;
      seen.add(model);
      const first=lab.querySelector('.project-stage').innerHTML;
      const verify=()=>{
        const art=lab.querySelector('svg');
        check(art&& !/NaN|undefined|Infinity/.test(art.outerHTML),id);
        for(const el of art.querySelectorAll('rect,circle,ellipse')){
          for(const attr of ['width','height','r','rx','ry']){
            if(el.hasAttribute(attr))check(Number(el.getAttribute(attr))>=0,id+' '+el.outerHTML);
          }
        }
        check(wrap.querySelector('.topic-result').textContent.length>=6,'Output '+id);
        check(document.documentElement.scrollWidth<=innerWidth+1,'Width '+id);
      };
      verify();
      lab.querySelector('.project-check+button').click();
      for(const row of lab.querySelectorAll('.project-row')){
        const range=row.querySelector('input');
        for(const value of range?[range.max,range.min]:row.querySelectorAll('button')){
          if(range){range.value=value;range.dispatchEvent(new Event('input'))}else value.click();
          verify();lab.querySelector('.project-check').click();verify();scenarios++;
        }
      }
      lab.querySelector('.life-log button').click();
      check(wrap.querySelector('.project-stage').innerHTML===first,'Compare '+id);
      wrap.querySelector('.topic-head button').click();
      check(wrap.querySelector('.project-stage').innerHTML===first,'Reset '+id);
    }
    wrap.remove();check(initial===saved(),'Preview affected progress');
    const d=studyData.find(d=>d.name==='science');
    for(const [n] of inquiries){
      const id='science.r853.'+String(n).padStart(3,'0'),t=d.more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule .field-lab'),'Activity '+id);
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
  assert.equal(verified.graded,18);
  assert.ok(verified.models>=40);
  assert.deepEqual(errors,[]);
  console.log('R853',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
