// Offline integration and optional screenshot capture for the R850 activities.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=process.argv[2].startsWith('http')?new URL(process.argv[2]):pathToFileURL(process.argv[2]);
async function run(browser,width){
  const capture=width>1000&&process.argv[3];
  const p=await browser.newPage({offline:url.protocol==='file:',reducedMotion:'reduce',
    viewport:{width,height:960},deviceScaleFactor:capture?1.5:1});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==url.origin)errors.push(r.url())});
  p.setDefaultTimeout(30000);
  await p.goto(url.href,{timeout:90000});
  const find=s=>p.locator(s);
  const enter=async(id,question)=>p.evaluate(([id,qid])=>{
    const c=[...studyData,...humanities].find(c=>c.tasks[id]||c.more[id]),t=c.tasks[id]||c.more[id];
    const step=qid?t.pair.findIndex(q=>q.id===qid):0;
    if(step<0)throw Error(qid);
    history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course:t.card,example:id,step}));
    dispatchEvent(new PopStateEvent('popstate'));
    if(document.querySelector('.mini-quiz')?.dataset.question!==t.pair[step].id)throw Error('Question '+id);
  },[id,question]);
  async function shot(selector,name){
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' overflows');
    if(capture)await find(selector).first().screenshot({path:path.join(capture,name+'.png')});
  }
  assert.equal(await p.evaluate(()=>Object.keys(physicsScenes).length),45);
  const history='history.qin-unification-timeline';
  await enter(history);
  await shot('.topic-lab','timeline');
  await find('.hist-tools button').nth(1).click();
  assert.equal(await find('.hist-answers button').count(),3);
  await find('.hist-answers button').first().click();
  await find('.hist-tools button').nth(2).click();
  await find('.hist-answers button').nth(1).click();
  await enter('chemistry.conservation-count');
  const good=await p.evaluate(()=>{
    const selectors=document.querySelectorAll('.atom-term select');
    const valid=[];
    for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=1;c<=4;c++){
      selectors.forEach((s,i)=>{s.value=[a,b,c][i];s.dispatchEvent(new Event('change'))});
      if(!document.querySelector('.atom-slide input').disabled)valid.push([a,b,c]);
    }
    return valid;
  });
  assert.deepEqual(good,[[2,2,1],[4,4,2]]);
  for(const [i,n] of [2,2,1].entries())await find('.atom-term select').nth(i).selectOption(String(n));
  await find('.atom-slide input').press('End');
  assert.match(await find('.topic-result').innerText(),/O1 与 O2/);
  await shot('.topic-lab','particles');
  await enter('chemistry.r835.030');
  await find('.atom-trace button').nth(5).click();
  await find('.atom-slide input').press('End');
  assert.match(await find('.topic-result').innerText(),/O2 与 O4/);
  const audio=await p.evaluate(()=>{
    const d=studyData.find(c=>c.name==='english'),media=[];
    for(const [id,t] of Object.entries({...d.tasks,...d.more})){
      if(t.grade<1||t.grade>9)continue;
      for(const q of t.pair)if(q.audio||q.image)media.push([id,q.id,q.audio,!!q.image]);
    }
    return media;
  });
  assert.equal(audio.filter(q=>q[3]).length,29);
  assert.equal(audio.filter(q=>q[2]).length,644);
  for(const [id,qid,,pic] of audio){
    if(!pic)continue;
    await enter(id,qid);
    assert.equal(await find('.pic-lab').count(),1,qid);
    await find('.pic-reset').click();
  }
  const [id,qid]=audio.find(q=>q[1].endsWith('listen-map-02'));
  await enter(id,qid);
  await find('.ear-pieces button').nth(1).click();
  await find('.ear-speeds button').first().click();
  await find('.ear-start').click();
  await p.waitForFunction(()=>document.querySelector('audio')?.currentTime>0);
  await p.evaluate(()=>document.querySelector('audio').pause());
  await find('.ear-start').click();
  await shot('.ear-lab','listening');
  await shot('.pic-lab','picture');
  assert.equal(await find('.mini-quiz .result.correct,.mini-quiz .result.incorrect').count(),0);
  assert.deepEqual(errors,[]);
  console.log('R850',url.protocol,width,'timeline, 64 combinations, 29 figures and local audio verified');
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const width of [1280,360])await run(browser,width)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
