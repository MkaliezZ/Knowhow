// node tests/check_r849_ui.cjs <extracted index.html or local service URL>
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
const target=process.argv[2],url=/^https?:/.test(target)?new URL(target):pathToFileURL(target);
const examples=['circuit','cell','power','ridge'].map(name=>JSON.parse(fs.readFileSync(
  path.join(url.protocol==='file:'?path.dirname(target):path.join(__dirname,'../handoff/R849'),'examples',name+'.json'))));
async function run(browser,width){
  const errors=[];
  const page=await browser.newPage({viewport:{width,height:830},offline:url.protocol==='file:',reducedMotion:'reduce'});
  page.on('pageerror',err=>errors.push(err.message));
  page.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==url.origin)errors.push(r.url())});
  await page.goto(url.href,{timeout:90000});
  assert.deepEqual(errors,[]);
  const counts=await page.evaluate(async examples=>{
    const check=(v,msg)=>{if(!v)throw Error(msg)};
    const courses=[...studyData,...humanities,...extendedCourses];
    const get=s=>document.querySelector(s);
    const task=id=>{
      for(const c of courses){
        const t=c.tasks[id]||c.more[id];
        if(t)return t;
      }
      throw Error('Unknown target '+id);
    };
    function visit(course,example='',step=0){
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
      const label=example||course;
      if(example)check(get('.mini-quiz')?.dataset.question===task(example).pair[step].id,'Pair '+label);
      check(document.documentElement.scrollWidth<=innerWidth+1,'Page width '+label);
    }
    function open(id,step=0){
      const owner=courses.find(c=>c.tasks[id]||c.more[id]);
      visit(task(id).card||owner.subject+'/资料/'+id,id,step);
    }
    const input=(el,n)=>{el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}))};
    const state=()=>JSON.parse(localStorage.getItem('knowhow.study.v2'));
    const stats={cards:0,points:0,pairs:0,examples:0};
    for(const doc of examples){
      check(doc.grade===task(doc.topic).grade,doc.topic);
      sceneCoach.valid(doc.scene,doc.scene.model);
      stats.examples++;
    }
    const bad=[{...examples[0].scene,settings:{voltage:5,resistance:0,closed:true}},
      {...examples[1].scene,settings:{kind:'animal',focus:'wall'}},
      {...examples[2].scene,title:'<img>'},
      {...examples[3].scene,extra:'test'}];
    for(const scene of bad){
      let accepted=false;
      try{sceneCoach.valid(scene,scene.model);accepted=true}catch{}
      check(!accepted,'Invalid '+scene.model);
    }
    // The reader disposes the previous diagram on navigation. Let Chrome
    // release detached nodes between batches on memory-constrained machines.
    const breathe=async n=>{
      if(n%100===0)await new Promise(resolve=>setTimeout(resolve,0));
    };
    for(const key of workshops.keys()){
      visit(key);
      const lab=get('.lab-widget,.lens-demo,.topic-lab');
      check(lab&&lab.querySelector('output')?.textContent,'Output '+key);
      const record=lab.querySelector('.experiment-log>button');
      if(record){
        const field=lab.querySelector('input[type=range],select');
        const before=field.value;
        record.click();
        if(field.type==='range')input(field,field.value===field.max?field.min:field.max);
        else input(field,field.options[field.selectedIndex?0:1].value);
        lab.querySelector('.experiment-reading button').click();
        check(field.value===before,'Restore '+key);
      }
      stats.cards++;
      await breathe(stats.cards);
    }
    for(const id of workshops.ids()){
      open(id);
      const lab=get('.lesson-rule .topic-lab');
      const out=lab?.querySelector('.topic-result');
      check(out?.textContent?.trim()&&get('.scene-coach'),'Missing model '+id);
      const before=JSON.stringify(state().done);
      const slider=lab.querySelector('input[type=range]');
      if(slider)input(slider,slider.value===slider.max?slider.min:slider.max);
      else lab.querySelector('button[aria-pressed=false],.lab-sequence button:not([disabled])')?.click();
      lab.querySelector('.project-check,.art-check')?.click();
      check(!/NaN|Infinity|undefined/.test(lab.innerHTML),'Bad content '+id);
      check(document.documentElement.scrollWidth<=innerWidth+1,'Overflow '+id);
      lab.querySelector('.topic-head button').click();
      check(JSON.stringify(state().done)===before,'Progress '+id);
      check(get('.mini-quiz')?.dataset.question===task(id).pair[0].id,'Reset '+id);
      stats.points++;
      await breathe(stats.points);
    }
    for(const d of extendedCourses){
      const id=Object.keys(d.tasks)[0];
      for(const step of [0,1])open(id,step);
      check(get('.detail-rule')&&get('.scene-coach')&&!get('.scene-coach .study-primary'),'Proof '+id);
      stats.pairs++;
    }
    open('geography.r848.010');
    const terrain=()=>get('.topic-lab[data-model=terrain] .topic-result').dataset.state;
    check(terrain()==='blocked','Ridge initial');
    input(get('.terrain-adjust input'),50);check(terrain()==='clear','Ridge change');
    open('physics.ohm-test-fixed-resistor');
    const reading=()=>get('.circuit-readings').textContent;
    check(reading().includes('0.000 A'),'Open circuit');
    get('.circuit-toggle').click();
    check(reading().includes('0.500 A'),'Closed circuit');
    get('[data-ohms="24"]').click();
    check(reading().includes('0.250 A'),'Changed resistance');
    open('biology.cell-nucleus-function');
    get('[data-cell-part="nucleus"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));
    check(get('.cell-lab[data-view=detail]'),'Open nucleus');
    input(get('.cell-zoom input'),40);
    get('.cell-back').click();get('[data-cell-mode=compare]').click();
    check(document.querySelectorAll('[data-cell-specimen]').length===2,'Cell comparison');
    get('[data-cell-mode=quiz]').click();
    check(get('.cell-lab[data-view=quiz]'),'Cell check');
    open('math.median-ordered');
    const rows=()=>[...document.querySelectorAll('.lab-sequence li')];
    for(let end=rows().length-1;end>0;end--)for(let i=0;i<end;i++)rows()[i].querySelectorAll('button')[1].click();
    get('.order-check').click();check(get('.lab-median'),'Median order');
    open('it.encode-and-reconstruct-an-image-with-a-shared-scan-order');
    check(document.querySelectorAll('.pixel-grid button').length===16,'Pixel coding');
    return stats;
  },examples);
  assert.deepEqual(errors,[]);
  console.log('R849',url.protocol,width,counts);
  await page.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const widths=[360,1280];
    if(process.argv.includes('--parallel'))await Promise.all(widths.map(w=>run(browser,w)));
    else for(const w of widths)await run(browser,w);
  }
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
