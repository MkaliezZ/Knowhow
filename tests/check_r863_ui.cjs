// node tests/check_r863_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('chemistry.select-a-liquid-volume-measurement-by-meniscus-range-and-resolution');await change(16);await shot(lab,'volume-marks');
  await visit('chemistry.trace-carbon-and-oxygen-through-photosynthesis-respiration-and-combustion');await change(13,1);await shot(lab,'carbon-change');
  await visit('chemistry.beijing-nine-upper-bj-radiation');await chooseDiagram(0,1);await shot(lab,'surface-rays');
  await visit('chemistry.beijing9-lower-paired-axis');await push('晚一分钟');await shot(lab,'two-curves');
  await visit('chemistry.beijing9-lower-baking');await push('小苏打 NaHCO₃');await shot(lab,'soda-formula');
  await visit('chemistry.match-instrument-parts-to-their-functions-in-an-appendix');await push('功能');await shot(lab,'gear-table');
  await visit('math.perimeter-boundary');await change(4);await shot(lab,'frame-path');
  await visit('math.distinguish-surface-area-coverage-from-the-count-of-complete-tiles-that-fit');await push('看空格');await shot(lab,'tile-spaces');
  await visit('math.compose-flat-shapes-by-matching-a-full-shared-edge');await change(0);await shot(lab,'square-join');
  await visit('math.tangram-area-not-pieces');await push('帆');await shot(lab,'sail-share');
  await visit('math.pep6b-scale-edges');await change(3);await shot(lab,'plan-scale');
  await visit('math.pep4b-height');await change(-1);await shot(lab,'height-outside');
  await visit('math.pep5a-channel-section');await change(2);await shot(lab,'ditch-depth');
  await visit('english.match-a-household-tool-to-the-chore-listed-in-its-description');await chooseDiagram(1,0);await check();await shot(lab,'find-dishes');
  await visit('english.beijing-three-upper-follow-who-a-dog-can-find');await push('him');await shot(lab,'him-them');
  await visit('english.pep-four-upper-original-packing-check');await push('red coat');await shot(lab,'coat-owner');
  await visit('english.yilin-seven-lower-distinct-story-key');await chooseDiagram(0,1);await shot(lab,'cause-trace');
  await visit('english.starting-line-g2l-give-the-clock-answer-to-the-player-who-holds-that-role');await change(1);await check();await shot(lab,'turn-taking');
  await visit('english.sh54-six-respond-to-a-shared-proposal-or-request');await change(0);await push('第二句');await shot(lab,'swap-duties');
  await visit('english.pep-four-upper-original-family-job');await push('第一句');await shot(lab,'family-jobs');
  await visit('science.simple-circuit-closed');await push('闭合');await shot(lab,'loop-contact');
  await visit('science.compare-sound-records-on-common-scales');await push('含三次谐波');await shot(lab,'tone-shape');
  await visit('science.pulley-systems-and-force');await change(22);await shot(lab,'pulley-lift');
  await visit('science.air-thermal-expansion-and-wind');await change(15);await shot(lab,'gas-heating');
  await visit('science.compare-static-pressure-at-two-flow-sections');await change(0.7);await shot(lab,'flow-pressure');
  await visit('science.r863.001');await push('1 微米');await shot(lab,'micro-scale');
  await visit('science.r863.005');await change(9);await shot(lab,'litre-stack');
  await visit('science.r863.009');await push('无风');await shot(lab,'flag-base');
  await visit('science.r863.013');await push('2、4、6 米');await shot(lab,'photo-spacing');
  await visit('science.r863.017');await change(3);await shot(lab,'beam-mass');
  await visit('science.r863.021');await change(4);await shot(lab,'density-turn');
  await visit('science.r863.025');await change(14);await shot(lab,'ice-plateau');
  await visit('science.r863.029');await push('叠加水的标记');await shot(lab,'vapour-marks');
  await visit('science.motor-structure-and-speed');await change(4);await shot(lab,'motor-spin');
  await push('移走');await shot(lab,'motor-removed');
  await visit('english.earth-space-english-rotate-versus-orbit');await push('太阳');await change(0);await push('看提示词');await check();await shot(lab,'reply-orbit');
  await visit('english.answer-weather-for-the-current-scene');await push('傍晚窗外');await change(0);await check();await shot(lab,'reply-weather');
  await visit('science.flower-visitor-pollen-route');await push('另一株同种花');await push('接触柱头');await shot(lab,'pollen-flight');
  await visit('science.junior-cell-division-inventory');await change(3);await shot(lab,'division-count');
  await visit('science.junior-compare-animal-life-stages');await push('蛙');await push('第三');await shot(lab,'frog-stages');
  await visit('science.r863.036');await push('海陆之间');await shot(lab,'coast-water');
  await visit('science.r863.051');await push('装上');await shot(lab,'rigid-frame');
  await visit('science.r863.067');await change(24);await shot(lab,'swing-direction');
  await visit('science.r863.069');await change(30);await shot(lab,'ellipse-velocity');
  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics863){
      const cls='.terra863',key=topic863Key;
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
    return {science:Object.keys(discovery863Labs).length,math:Object.keys(maths863Labs).length,english:Object.keys(reading863Labs).length,chemistry:Object.keys(chemistry863Labs).length,newLessons:topics863.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R863',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
