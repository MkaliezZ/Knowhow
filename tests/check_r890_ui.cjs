// node tests/check_r890_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('geography.explain-raised-field-and-water-channel-functions-in-lowlands');await change(2,0);await push('连通');await shot(lab,'raised-field');
  await visit('geography.northeast-china-mountain-river-plain-and-farming-layout');await push('丙');await push('叠加');await shot(lab,'field-overlay');
  await visit('geography.r848.022');await push('三条');await change(4,0);await shot(lab,'river-tributaries');
  await visit('geography.r847.045');await change(4,0);await push('新增占地');await shot(lab,'urban-footprint');
  await visit('geography.gded8-upper-winter');await push('同一时段');await push('第一组');await change(0,0);await shot(lab,'seasonal-spread');
  await visit('geography.pep-seven-upper-heat-response');await push('同一样品');await push('第一组');await change(0,0);await shot(lab,'sand-warming');
  await visit('geography.r848.046');await change(-40,0);await push('灌溉');await shot(lab,'land-transition');
  await visit('geography.r846.011');await push('企鹅');await push('分布');await shot(lab,'polar-setting');
  await visit('history.silk-road-two-way');await push('向东的物种');await push('两项都有');await shot(lab,'silk-directions');
  await visit('history.wto-accession-decision-entry-and-trade-evidence');await push('批准中国加入');await push('月');await shot(lab,'wto-sequence');
  await visit('history.paris-commune-war-election-and-suppression-chronology');await push('公社选举');await push('原资料');await shot(lab,'commune-events');
  await visit('history.un-charter-1945-creation-and-postwar-purposes');await push('签署');await push('原资料');await shot(lab,'charter-dates');
  await visit('civics.pep-eight-upper-adjudication');await push('提前公布');await push('可复核');await push('不满意');await shot(lab,'fair-procedure');
  await visit('practice.r868.022');await push('要添的东西');await push('走廊添凳');await shot(lab,'proposal-grid');
  await visit('pe.take-turns-and-adjust-effort-in-a-fitness-game');await push('实际完成');await push('已轮换');await shot(lab,'rotation-duties');
  await visit('practice.r876.081');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await shot(lab,'museum-timing');
  await visit('arts.separate-object-observation-from-a-museum-label-inference');await push('亲眼观察');await push('细节');await push('保留');await shot(lab,'pot-evidence');
  await visit('arts.capture-consented-observation-with-time-and-source-notes');await push('原声');await push('公开发布');await shot(lab,'recording-rights');
  await visit('pe.lion-dance-level-4-explain-a-performance-revision-with-equal-criteria');await push('表达呼应');await change(4,0);await push('保留出处');await shot(lab,'lion-rehearsal');
  await visit('it.choose-a-medium-that-preserves-the-observation');await push('展开过程');await push('照片');await push('兼容');await shot(lab,'media-choice');
  await visit('it.r875.071');await push('乙换伙伴');await push('甲');await shot(lab,'group-neighbours');
  await visit('practice.r876.075');await change(1,0);await change(5,1);await push('取整');await shot(lab,'rounded-scales');
  await visit('labor.revise-a-three-meal-menu-against-a-family-brief');await push('蛋饼');await push('豆腐面');await shot(lab,'meal-planning');
  await visit('pe.compare-movement-and-mood-while-tracking-other-conditions');await push('第二天');await push('已补看');await shot(lab,'activity-logbook');
  await visit('math.bnu-seven-upper-grid');await push('交换 8 和 3');await change(15,0);await shot(lab,'nine-sums');
  await visit('math.equation-meaning-and-verification-by-substitution');await change(3,0);await change(17,1);await shot(lab,'substitution-balance');
  await visit('math.linear-equation-one-variable-first-degree-after-simplify');await push('x²＋7x−5');await push('x²＋2');await shot(lab,'simplify-columns');
  await visit('math.bnu-seven-upper-degree');await change(-3,0);await change(5,1);await shot(lab,'degree-after-merge');
  await visit('math.quadratic-binomial-square-cross');await change(4,0);await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await push('右上');await shot(lab,'twin-products');
  await visit('math.bnu-eight-upper-conjugate');await change(3,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await push('左下');await shot(lab,'conjugate-grid');
  await visit('math.align-four-tail-digits-in-a-complementary-product');await change(2,0);await change(3,1);await change(4,2);await shot(lab,'tail-digits');
  await visit('math.factor-a-difference-of-squares-with-two-bracketed-bases');await change(6,0);await change(2,1);await push('两式相乘');await shot(lab,'polynomial-pair');
  await visit('math.bnu-seven-upper-border');await change(5,0);await push('补齐');await shot(lab,'square-frame-points');
  await visit('math.locate-concentric-boundaries-that-divide-a-disk-into-equal-areas');await change(48,0);await change(96,1);await push('按面积调节');await shot(lab,'equal-rings');
  await visit('math.compare-cuboid-surface-material-by-the-two-scale-factors-of-each-face');await change(3,0);await change(4,1);await change(2,2);await push('长宽');await shot(lab,'box-faces');
  await visit('math.normalize-contact-area-units-before-inverse-pressure-calculations');await change(40,0);await change(400,1);await shot(lab,'pressure-grid');
  await visit('math.use-every-number-once-without-brackets');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(6).click();await active.locator('.project-tools button').nth(8).click();await active.locator('.project-tools button').nth(12).click();await push('减');await shot(lab,'four-cards-check');
  await visit('math.pep4b-flow');await change(86,0);await push('左边有');await push('右边有');await shot(lab,'expression-branches');
  await visit('math.parentheses-fraction-sign');await change(3,0);await push('减一');await shot(lab,'deduct-parts');
  await visit('math.subtract-fraction-bracket');await change(4,0);await change(3,1);await push('两段相加');await shot(lab,'rope-cut-parts');
  await visit('math.fit-an-inverse-model-by-averaging-measured-products-and-checking-residuals');await push('第二条');await change(20,0);await shot(lab,'product-spread');
  await visit('math.polynomial-membership-variable-in-denominator-or-power');await push('1/(x＋2)');await change(-2,0);await shot(lab,'denominator-ticks');
  await visit('math.nested-arithmetic-square-root');await push('625');await push('再开一次');await shot(lab,'square-root-path');
  await visit('math.pep6b-power-table');await change(10,0);await change(0.5,1);await shot(lab,'base-charge');
  await visit('math.solve-quadrilateral-angles-from-a-shared-variable-and-check-convexity');await change(2,0);await push('第二角');await shot(lab,'angle-portions');
  await visit('math.choose-higher-volume-from-equal-profit-roots');await change(3,0);await change(240,1);await shot(lab,'sales-threshold');
  await visit('math.three-variable-add-subtract-eliminate-same-variable-twice');await change(1,0);await change(1,1);await shot(lab,'eliminate-twice');
  await visit('math.bnu-seven-upper-swap');await change(6,0);await change(2,1);await push('已对调');await change(4,2);await shot(lab,'swap-hundreds');
  await visit('pe.r890.001');await change(2,0);await change(4,1);await shot(lab,'elastic-heights');
  await visit('pe.r890.003');await push('面对面');await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'mirrored-hands');
  await visit('pe.r890.004');await change(4,0);await change(12,1);await shot(lab,'ruler-starting-point');
  await visit('pe.r890.005');await change(16,0);await change(19,1);await push('进步次数');await shot(lab,'score-improvement');
  await visit('pe.r890.007');await push('四人');await change(5,0);await push('重复首场');await shot(lab,'round-robin-fixtures');
  await visit('pe.r890.028');await change(2,0);await push('乙队');await shot(lab,'court-assignment');
  await visit('pe.r890.038');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'player-eligibility');
  await visit('pe.r890.048');await change(6,0);await push('从上排起');await shot(lab,'doubles-bye');
  await visit('pe.r890.034');await change(4,0);await push('有人防守');await shot(lab,'support-triangle');
  await visit('pe.r890.026');await change(2,0);await change(1,1);await shot(lab,'open-support');
  await visit('pe.r890.036');await change(3,0);await push('有人补位');await shot(lab,'cover-shift');
  await visit('pe.r890.041');await change(3,0);await push('转到另一边');await shot(lab,'switch-play');
  await visit('pe.r890.016');await change(8,0);await push('近网区');await shot(lab,'landing-band');
  await visit('pe.r890.037');await change(2,0);await push('对方底线');await shot(lab,'court-reverse');
  await visit('pe.r890.046');await change(2,0);await push('四号位');await push('球和人');await shot(lab,'ball-and-player');
  await visit('pe.r890.047');await change(3,0);await change(5,1);await shot(lab,'volley-timing');
  await visit('pe.r890.023');await change(3,0);await push('后来居上');await shot(lab,'relay-position');
  await visit('pe.r890.018');await change(4,0);await push('红队');await shot(lab,'tie-replay');
  await visit('pe.r890.022');await change(5,0);await change(7,1);await shot(lab,'score-components');
  await visit('pe.r890.019');await push('8 次');await change(6,0);await shot(lab,'hit-rate');
  const savedProgress=()=>p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('knowhow.study.v2'))?.done??{}));
  const saved=await savedProgress();
  const aim=async(x,y)=>{
    const picture=stage.first().locator('svg').first();
    await picture.scrollIntoViewIfNeeded();
    return picture.evaluate((node,[x,y])=>{
      const v=new DOMPoint(x,y).matrixTransform(node.getScreenCTM());
      return {x:v.x,y:v.y};
    },[x,y]);
  };
  const point=async(x,y)=>{
    const u=await aim(x,y);
    if(narrow)await p.touchscreen.tap(u.x,u.y);else await p.mouse.click(u.x,u.y);
  };
  const line=async(x,y,u,v)=>{
    const start=await aim(x,y),end=await aim(u,v);
    if(narrow){
      const session=await p.context().newCDPSession(p);
      for(const [type,touchPoints] of [['touchStart',[start]],['touchMove',[end]],['touchEnd',[]]]){
        await session.send('Input.dispatchTouchEvent',{type,touchPoints});
      }
      await session.detach();
    }else{
      await p.mouse.move(start.x,start.y);
      await p.mouse.down();
      await p.mouse.move(end.x,end.y,{steps:5});
      await p.mouse.up();
    }
  };
  const read=()=>active.locator('.topic-result').first().innerText();
  await visit('pe.r890.034');
  assert.match(await read(),/三人成三角形。当前直传线被挡 1 条/);
  await line(174,177,25,177);
  await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .topic-result')?.textContent.includes('直传线被挡 2 条'),null,{timeout:8000});
  await point(289,177);
  assert.match(await read(),/直传线被挡 0 条/);
  await visit('pe.r890.047');
  await change(5);await check();
  assert.match(await read(),/需要更细回放/);
  await check();await change(7);await check();
  assert.match(await read(),/不属于截击/);
  await visit('math.nested-arithmetic-square-root');
  await point(180,90);
  assert.match(await read(),/经过 1 次运算，得到 9/);
  await point(298,90);
  assert.match(await read(),/经过 2 次运算，得到 3/);
  await visit('math.equation-meaning-and-verification-by-substitution');
  await change(3);
  assert.match(await read(),/左右相等，是方程的解/);
  await change(27,1);assert.match(await read(),/左右不相等/);
  assert.equal(await savedProgress(),saved);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics890){
      const cls='.terra890',key=topic890Key;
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
    return {human:Object.keys(human890Labs).length,math:Object.keys(math890Labs).length,newLessons:topics890.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R890',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
