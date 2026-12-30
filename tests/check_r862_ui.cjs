// node tests/check_r862_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('physics.telescope-evaluation-target');await push('改进镜头');await shot(lab,'scope-resolution');
  await visit('physics.sk8u-fridge-map');await change(5);await shot(lab,'heat-map');
  await visit('physics.align-the-spring-axis-with-the-force-being-measured');await change(30);await shot(lab,'force-angle');
  await visit('physics.distinguish-invisible-radiation-evidence-from-an-untested-dark-spot');await shot(lab,'spectrum-end');
  await visit('physics.suke8-lower-grain');await push('粒子类比');await shot(lab,'mixing-spaces');
  await visit('math.cylinder-height-position');await push('上面');await shot(lab,'cylinder-top');
  await visit('math.cone-pour-fair-test');await push('半径 3 高 9');await shot(lab,'cone-volume');
  await visit('math.bnu-six-upper-circle-strips');await change(24);await shot(lab,'rearrange-circle');
  await visit('math.derive-the-parallelogram-law-for-the-sum-of-squared-diagonal-lengths');await change(62);await shot(lab,'diagonals');
  await visit('math.track-opposite-segment-directions-in-a-four-side-rectangular-rebound');await change(35);await shot(lab,'bounce');
  await visit('biology.flower-structure-reproduction-map');await push('胚珠');await shot(lab,'flower-ovules');
  await visit('biology.flower-structure-reproduction-map');await push('外观');await shot(lab,'flower-outside');
  await visit('biology.north-r358-seed-and-wall');await push('胚珠');await shot(lab,'ovule-seed');
  await visit('biology.count-cotyledons-in-the-embryo-without-counting-endosperm');await push('玉米');await shot(lab,'corn-section');
  await visit('biology.root-tip-cell-regions-and-growth');await push('成熟区');await shot(lab,'root-hair');
  await visit('biology.germination-embryo-sequence');await change(4);await shot(lab,'seedling');
  await visit('biology.transpiration-upward-flow-and-cooling');await change(2);await shot(lab,'water-route');
  await visit('biology.north-r358-stored-energy');await push('有氧呼吸');await shot(lab,'respiration');
  await visit('biology.photosynthesis-canopy-light-tradeoff');await change(65);await shot(lab,'leaf-shade');
  await visit('chemistry.solubility-limit');await change(65,1);await shot(lab,'saturation');
  await visit('chemistry.distinguish-tabulated-solubility-from-a-curve-estimate');await change(30);await shot(lab,'solubility');
  await visit('chemistry.beijing9-lower-field');await change(20,1);await shot(lab,'salt-pan');
  await visit('chemistry.distinguish-dissolved-ions-from-retained-molecules');await push('一半');await shot(lab,'half-solution');
  await visit('science.r862.001');await push('正圆参照');await shot(lab,'earth-section');
  await visit('science.r862.013');await change(10);await shot(lab,'two-stars');
  await visit('science.r862.019');await change(58);await shot(lab,'summer-light');
  await visit('science.r862.025');await change(5);await shot(lab,'plates-push');
  await visit('science.r862.025');await push('张裂');await shot(lab,'plates-split');
  await visit('science.r862.031');await change(250);await shot(lab,'river-height');
  await visit('science.r862.037');await change(20);await shot(lab,'wind-sand');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics862){
      const cls='.terra862',key=topic862Key;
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
    return {physics:Object.keys(physical862Labs).length,math:Object.keys(geometry862Labs).length,biology:Object.keys(plantsLabs).length,chemistry:Object.keys(chem862Labs).length,newLessons:topics862.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R862',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
