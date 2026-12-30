// node tests/check_r865_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('history.early-human-sites-map');await push('周口店');await change(42);await shot(lab,'early-site');
  await visit('history.archaeology-layer-context');await change(4);await change(5,1);await push('后期开坑');await shot(lab,'pit-slice');
  await visit('history.dujiangyan-flow-and-irrigation');await change(11);await change(4,1);await push('分流');await shot(lab,'dujiang-flow');
  await visit('history.zu-chongzhi-pi-bounds');await push('密率 355/113');await shot(lab,'pi-zoom');
  await visit('history.era-and-century-chronology-without-year-zero');await change(5);await change(7,1);await shot(lab,'between-years');
  await visit('history.jianzhen-and-japanese-envoys');await push('遣唐使来华');await change(7);await shot(lab,'envoy-route');
  await visit('history.sui-zhaozhou-bridge-structure');await push('保留');await change(8);await shot(lab,'bridge-flood');
  await visit('history.su-song-water-driven-observation-instrument');await push('计时');await change(120);await shot(lab,'clock-tower');
  await visit('history.select-a-qing-reference-work-by-its-entries-excerpts-or-four-divisions');await push('古今图书集成');await push('完整页');await shot(lab,'old-index');
  await visit('history.read-han-administrative-point-symbols-separately-from-borders-on-a-dated-map');await push('驻所');await shot(lab,'han-map');
  await visit('math.read-a-horizontal-bar-between-numbered-marks-by-its-small-intervals');await change(3);await shot(lab,'tick-steps');
  await visit('math.recover-one-missing-subgroup-bar-from-a-known-pair-total');await change(9);await shot(lab,'second-group');
  await visit('math.bnu-four-lower-compare-trend');await push('看变化');await shot(lab,'two-hours');
  await visit('math.reconcile-counts-and-percentages-across-two-charts');await change(30);await shot(lab,'walk-share');
  await visit('math.sector-smaller-whole');await change(55);await shot(lab,'paper-mass');
  await visit('math.merge-two-grouped-bar-tables-by-the-shared-category-labels');await push('按年份对齐');await shot(lab,'align-years');
  await visit('math.chart-purpose-change');await push('连接总量');await shot(lab,'add-books');
  await visit('math.distinguish-shooter-share-from-share-of-baskets');await change(6);await shot(lab,'goal-share');
  await visit('math.data-choose-bar-line-pie-by-question');await push('折线');await shot(lab,'trend-lines');
  await visit('math.fill-second-bin-from-total');await change(18);await shot(lab,'middle-score');
  await visit('math.rank-round-by-round-decimal-scores-using-running-totals');await push('次轮');await push('累计');await shot(lab,'rounds-total');
  await visit('english.pep-four-upper-original-overlap');await push('Swim');await push('They both enjoy swimming.');await check();await shot(lab,'two-friends');
  await visit('english.performance-advert-price');await push('Night');await push('Student');await push('A student pays five at night.');await check();await shot(lab,'student-fare');
  await visit('english.she-eight-lower-distinct-costume-description');await push('B');await push('Extra');await push('The blue striped suit has a hat.');await check();await shot(lab,'costume-grid');
  await visit('english.beijing-six-lower-align-a-performer-an-act-and-its-time');await push('第一句');await push('Ken · poem');await push('标关键词');await check();await shot(lab,'ceremony-notes');
  await visit('english.pep-three-lower-reading-always-exception');await push('记录二');await push('一次下降');await change(2);await shot(lab,'always-case');
  await visit('english.fltrp-wusi-six-upper-distinct-survey');await push('记录一');await push('受访同学');await change(1);await shot(lab,'class-scope');
  await visit('arts.r865.001');await push('曲线');await change(4);await shot(lab,'outline-wave');
  await visit('arts.r865.002');await change(5);await push('侧面');await shot(lab,'box-depth');
  await visit('arts.r865.003');await change(3);await push('标出空形');await shot(lab,'sky-gap');
  await visit('arts.r865.004');await change(3);await push('看间隔');await shot(lab,'still-spacing');
  await visit('arts.r865.005');await change(3);await push('按遮挡画');await shot(lab,'cup-contour');
  await visit('arts.r865.006');await push('连续带');await change(4);await shot(lab,'speckle-band');
  await visit('arts.r865.007');await push('右');await change(5);await shot(lab,'ink-side');
  await visit('arts.r865.008');await push('顺枝转向');await change(12);await shot(lab,'pine-clusters');
  await visit('arts.r865.009');await push('统一');await push('保留');await shot(lab,'animal-stamps');
  await visit('arts.r865.010');await push('绕心向外');await change(24);await shot(lab,'flower-spiral');
  await visit('arts.r865.011');await push('暗处');await push('眼睛和嘴');await shot(lab,'lamp-face');
  await visit('arts.r865.012');await push('左右翻转');await change(0);await shot(lab,'wing-mirror');
  await visit('arts.r865.013');await push('支路虚线');await change(4);await shot(lab,'guide-bend');
  await visit('arts.r865.014');await change(3);await push('右');await shot(lab,'stage-eye');
  await visit('arts.r865.015');await push('白色');await push('圆');await shot(lab,'seal-cut');
  await visit('arts.r865.016');await push('着色');await change(4);await shot(lab,'relief-paper');
  await visit('arts.r865.017');await change(3);await shot(lab,'flower-side');
  await visit('arts.r865.018');await change(5);await push('跟随正面');await shot(lab,'book-spread');
  await visit('arts.r865.019');await push('左右交换');await change(2);await shot(lab,'folio-flip');
  await visit('history.commemoration-reform-years');await change(2018);await change(40,1);await push('复查');await shot(lab,'anniversary-date');
  await visit('history.athenian-citizenship-and-participation-limits');await change(3);await push('议事资格');await push('排除对象');await shot(lab,'athens-seat');
  await visit('history.estates-general-national-assembly-and-bastille');await change(6);await push('按人');await shot(lab,'vote-basis');
  await visit('math.daylight-keep-city-date-and-clock-convention-consistent');await change(2);await shot(lab,'move-noon');
  await visit('math.jj4a-pa-mean-member');await change(36);await shot(lab,'mean-level');
  await visit('math.remove-one-high-and-one-low-score-without-dropping-all-ties');await push('再去一个最高');await shot(lab,'one-high');
  await visit('math.bnu-eight-upper-variance-units');await change(3);await shot(lab,'distance-mean');
  await visit('math.trace-variance-after-adding-observations-equal-to-the-mean');await change(2);await shot(lab,'spread-new');
  await visit('english.yilin-seven-lower-distinct-neighbour-speech');await push('下句');await change(2);await check();await shot(lab,'next-action');
  await visit('english.pep-four-lower-original-colour-size');await push('查第一条');await push('查第二条');await push('Shirt C');await check();await shot(lab,'shirt-criteria');
  await visit('english.sflep-nine-lower-compare-arts-survey-shares-without-confusing-counts');await push('百分比');await push('A');await push('Group A has the highest share.');await check();await shot(lab,'survey-shares');
  await visit('arts.r865.021');await push('右');await change(3);await push('显示');await shot(lab,'shade-cast');
  await visit('arts.r865.025');await change(11);await push('较宽');await shot(lab,'fan-pattern');
  await visit('arts.r865.030');await change(3);await change(4,1);await shot(lab,'roof-beams');
  await visit('arts.r865.031');await change(4);await push('沿四边转');await shot(lab,'ceiling-centre');
  await visit('arts.r865.033');await change(4);await shot(lab,'rock-ink');
  await visit('arts.r865.034');await change(2);await push('保留');await shot(lab,'distant-mist');
  await visit('arts.r865.035');await push('向右横移');await change(4);await shot(lab,'tower-shift');
  await visit('arts.r865.039');await change(3);await push('打散');await shot(lab,'orange-balance');
  await visit('arts.r865.041');await change(120);await change(60,1);await shot(lab,'wing-pose');
  await visit('arts.r865.046');await change(4);await push('连到底横');await shot(lab,'tree-glyph');
  await visit('arts.r865.048');await change(3);await push('较低');await shot(lab,'wall-sight');
  await visit('english.pep-seven-lower-distinct-quiet-quite');await push('quite');await change(1);await check();await shot(lab,'quiet-quite');
  await visit('english.fltrp-wusi-nine-distinct-used-purpose');await push('is used to cut');await change(1);await check();await shot(lab,'used-habit');
  await visit('arts.r865.050');await change(3);await push('保留');await shot(lab,'blue-porcelain');
  await visit('arts.r865.051');await change(2);await push('有门洞');await shot(lab,'moon-gate');
  await visit('arts.r865.061');await change(4);await change(70,1);await shot(lab,'swing-door');
  await visit('arts.r865.067');await change(4);await push('渐快');await shot(lab,'frame-spacing');
  await visit('arts.r865.072');await change(3);await push('叠加立柱');await shot(lab,'mural-view');
  const id='it.match-reading-tool-to-language-task@it.match-reading-tool-to-language-task.q1';
  const original=id.split('@')[0];
  await visit(id);
  const marker=find('.lesson-rule [data-practice-source]');
  assert.equal(await marker.getAttribute('data-practice-source'),original);
  const lesson=await p.evaluate(id=>{
    const course=extendedCourses.find(d=>d.more[id]||d.tasks[id]);
    return course.more[id]||course.tasks[id];
  },id);
  const progress=()=>p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('knowhow.study.v2')).done));
  const previous=await progress();
  assert.equal(await find('.mini-quiz').getAttribute('data-question'),lesson.pair[0].id);
  const option=active.locator('.project-choices button[aria-pressed=false]').first();
  if(await option.count()){
    const prev=await stage.innerHTML();
    if(narrow)await option.tap();else await option.click();
    assert.notEqual(prev,await stage.innerHTML());
  }
  await shot('.lesson-rule','same-goal');
  await active.locator('.topic-head button').click();
  assert.equal(await progress(),previous);
  assert.equal(await find('.mini-quiz').getAttribute('data-question'),lesson.pair[0].id);
  await visit(original);
  assert.equal(await marker.count(),0);
  await visit('english.pep-nine-upper-distinct-correction-effective-time');
  await p.evaluate(()=>{
    const browser=window;
    const voices=[{lang:'en-US',localService:false},{lang:'en-GB',localService:true}];
    browser.spoken=[];
    Object.defineProperty(browser,'speechSynthesis',{configurable:true,value:{
      getVoices:()=>voices,cancel(){},speak(u){browser.spoken.push([u.voice.localService,u.lang,u.rate,u.text]);}
    }});
    Object.defineProperty(browser,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(str){this.text=str}}});
  });
  await push('慢速');await push('遮住原文');
  assert.equal(await stage.locator('.dictation-line').first().isVisible(),false);
  assert.equal(await stage.locator('.dictation-mask').first().isVisible(),true);
  await push('读第二句');
  const sent=await p.evaluate(()=>window.spoken);
  assert.deepEqual(sent,[[true,'en-GB',.74,'Sorry, I mean six.']]);
  await shot(lab,'speech-replay');
  await p.evaluate(()=>{window.speechSynthesis.getVoices=()=>[{lang:'en-US',localService:false}]});
  await push('读第一句');
  assert.equal(await p.evaluate(()=>spoken.length),1);
  assert.match(await active.locator('.transcript-tools span').textContent(),/没有可用的本机英语语音/);
  await push('显示原文');await push('第二句');await push('Six');await check();
  assert.equal(await stage.locator('.dictation-line').first().isVisible(),true);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics865){
      const cls='.terra865',key=topic865Key;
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
    return {history:Object.keys(history865Labs).length,math:Object.keys(maths865Labs).length,english:Object.keys(reading865Labs).length,newLessons:topics865.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R865',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
