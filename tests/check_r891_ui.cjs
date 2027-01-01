// node tests/check_r891_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('math.bnu-five-lower-net-cut');await push('剪开接缝');await change(1,0);await shot(lab,'net-edge-match');
  await visit('math.tangram-area-not-pieces');await push('帆');await push('等面积线');await shot(lab,'tangram-sail');
  await visit('math.pep3a-fold-overlap');await push('移到下方');await push('下盖');await shot(lab,'net-lids');
  await visit('math.compute-a-triangular-tent-cover-from-sloping-width-and-selected-faces');await push('全部覆盖');await change(4,0);await shot(lab,'tent-slopes');
  await visit('math.locate-a-point-light-from-two-object-shadow-rays');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await change(4,0);await shot(lab,'shadow-source');
  await visit('math.bnu-eight-lower-parts');await push('中间角');await change(3,0);await shot(lab,'angle-side-match');
  await visit('math.bound-a-circle-area-with-full-and-boundary-grid-cells');await push('整圆');await change(60,0);await shot(lab,'circle-bounds');
  await visit('math.bnu-seven-upper-corner');await push('合计');await change(4,0);await shot(lab,'exposed-crate');
  await visit('math.describe-histogram-location-gaps-and-tail-without-raw-values');await change(2,0);await change(3,1);await shot(lab,'histogram-span');
  await visit('math.exhibit-distinct-middle-spreads-despite-equal-means-and-variances');await push('中位数');await push('原第7条');await push('等方差甲');await shot(lab,'equal-variance');
  await visit('math.recompute-mean-and-variance-after-trimming-one-extreme-at-each-end');await push('再去一个最高');await push('第3条');await change(2,0);await shot(lab,'score-cut');
  await visit('math.bnu-eight-upper-two-boxes');await push('同时看');await change(136,0);await shot(lab,'shared-scale');
  await visit('math.paired-spinner-subdivision');await push('同时满足');await change(4,0);await shot(lab,'spinner-pairs');
  await visit('math.remove-repeat-identities-from-a-without-replacement-outcome-grid');await push('排除重抽');await change(6,0);await shot(lab,'draw-diagonal');
  await visit('math.compare-win-shares-when-a-tied-round-is-replayed');await push('平局重来');await change(3,0);await shot(lab,'replay-odds');
  await visit('math.sector-label-swap');await push('交换红黄');await push('左上');await shot(lab,'sector-labels');
  await visit('math.pep1b-order');await change(4,0);await push('回来');await shot(lab,'boats-return');
  await visit('math.pep6a-joint-trip');await change(3,0);await push('两车');await shot(lab,'two-vans');
  await visit('math.split-an-unshared-and-a-shared-work-phase-before-dividing-by-combined-rates');await change(2,0);await change(3,1);await shot(lab,'joining-work');
  await visit('math.combine-field-production-by-multiplying-each-area-by-its-own-yield-rate');await change(5,0);await change(4,1);await change(6,2);await shot(lab,'shared-border');
  await visit('math.degree-borrow-across-empty-minutes');await change(23,0);await push('再借 1 分');await shot(lab,'borrow-degrees');
  await visit('math.sh54-2b-move-one-place-value-counter');await push('十位');await push('向左一栏');await shot(lab,'bead-exchange');
  await visit('math.bnu-seven-upper-calendar');await change(11,0);await push('左上右下');await shot(lab,'calendar-mirror');
  await visit('math.explain-all-three-checks-for-a-completed-four-by-four-grid');await push('小宫');await change(3,0);await push('中间两行互换');await shot(lab,'sudoku-scope');
  await visit('math.common-water-mix-compare');await change(9,0);await push('两杯都放大');await shot(lab,'matched-water');
  await visit('math.compare-mixture-by-sugar-water-ratio');await change(4,0);await push('糖与总量');await shot(lab,'blend-ratio');
  await visit('math.bnu-eight-lower-tourist');await change(16,0);await push('其余八折');await shot(lab,'group-fares');
  await visit('math.compare-a-connecting-route-with-a-direct-route-between-the-same-places');await change(320,0);await push('比差');await shot(lab,'stopover-difference');
  await visit('english.r891.002');await change(2,0);await push('红');await shot(lab,'balloon-directions');
  await visit('english.r891.004');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await push('揭开');await shot(lab,'gift-reveal');
  await visit('english.r891.008');await push('水面');await push('再介绍');await shot(lab,'on-the-bank');
  await visit('english.r891.010');await change(2,0);await push('完整短语');await push('风筝');await shot(lab,'action-objects');
  await visit('english.r891.013');await push('妈妈一边');await push('比我大');await shot(lab,'cousin-route');
  await visit('english.r891.018');await push('Max');await push('听自述');await shot(lab,'weekly-frequency');
  await visit('english.r891.023');await change(3,0);await push('表演');await shot(lab,'stage-masks');
  await visit('english.r891.026');await change(3,0);await push('Put it back.');await shot(lab,'chair-directions');
  await visit('english.r891.034');await change(2,0);await push('最多半杯');await shot(lab,'juice-reply');
  await visit('english.r891.037');await change(7,0);await push('悉尼');await shot(lab,'cities-calendar');
  await visit('english.r891.046');await change(3,0);await push('all weekend');await shot(lab,'weekend-span');
  await visit('english.r891.048');await change(1,0);await change(3,1);await shot(lab,'campus-rebuild');
  await visit('english.r891.055');await push('钟点');await push('What time');await change(4,0);await shot(lab,'club-schedule');
  await visit('english.r891.056');await change(3,0);await push('摊主');await shot(lab,'stall-roles');
  await visit('english.r891.061');await push('They');await push('追问动作');await shot(lab,'be-in-motion');
  await visit('english.r891.062');await change(4,0);await push('现场播报');await shot(lab,'english-rain');
  await visit('english.r891.067');await push('人口');await push('展开');await shot(lab,'that-reference');
  await visit('english.r891.068');await change(2,0);await push('三棵');await shot(lab,'tree-comparison');
  await visit('english.r891.075');await change(3,0);await change(5,1);await shot(lab,'overlapping-actions');
  await visit('english.r891.078');await change(3,0);await push('展开');await shot(lab,'contraction-context');
  await visit('english.r891.086');await push('Mia');await push('跨湖');await shot(lab,'note-route');
  await visit('english.r891.087');await change(3,0);await push('新式钟');await shot(lab,'design-production');
  await visit('english.r891.090');await change(3,0);await push('Each');await shot(lab,'each-player');
  await visit('english.r891.091');await change(5,0);await change(5,1);await shot(lab,'catch-up-race');
  const savedProgress=()=>p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('knowhow.study.v2'))?.done??{}));
  const saved=await savedProgress();
  const aim=async(x,y)=>{
    const picture=stage.first().locator('svg').first();
    await picture.evaluate(node=>new Promise(resolve=>{
      node.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
      requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()));
    }));
    return picture.evaluate((node,[x,y])=>{
      const v=new DOMPoint(x,y).matrixTransform(node.getScreenCTM());
      return {x:v.x,y:v.y};
    },[x,y]);
  };
  const point=async(x,y)=>{
    const u=await aim(x,y);
    assert.equal(await p.evaluate(({x,y})=>{
      const hit=document.elementFromPoint(x,y)?.closest('[data-tap]');
      return hit?.getAttribute('data-value');
    },u),'7');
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
  await visit('math.describe-histogram-location-gaps-and-tail-without-raw-values');
  const sliders=active.locator('input[type=range]');
  for(const side of [0,1]){
    await change(2,0);await change(2,1);
    assert.match(await read(),/9 条，占 45%/);
    const y=side===0?158:185;
    await line(144,y,214,y);
    await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .topic-result')?.textContent.includes('19 条，占 95%'),null,{timeout:8000});
    assert.deepEqual(await sliders.evaluateAll(ns=>ns.map(n=>+n.value)),side===0?[3,2]:[2,3]);
  }
  await visit('math.bnu-five-lower-net-cut');
  await push('剪开接缝');await point(48,57);
  assert.match(await read(),/第 7 号/);
  await visit('math.sh54-2b-move-one-place-value-counter');
  await push('向左一栏');await chooseDiagram(0,1);
  assert.match(await read(),/现在是 441/);
  await visit('english.r891.002');
  await change(1);await chooseDiagram(1,0);
  assert.match(await read(),/A small blue balloon/);
  await change(2);await chooseDiagram(1,1);
  assert.match(await read(),/A big red balloon/);
  await visit('english.r891.048');
  await change(1,0);await change(3,1);
  assert.match(await read(),/There was only one hall. There are three now/);
  assert.equal(await savedProgress(),saved);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0,observations=0;
    for(const [n] of topics891){
      const cls='.english880',key=topic891Key;
      const id=key(n),t=[...studyData,...extendedCourses].find(d=>d.more[id]).more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.grade<3?t.book[1]:t.ref),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule '+cls),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        if(t.grade<3){
          check(quiz.textContent.includes('课堂观察 · 不计分')&&quiz.querySelectorAll('.option-row').length===q.options.length,'Observation '+id);
          quiz.querySelector('.study-primary').click();
          const result=quiz.querySelector('.result');
          check(result&&result.textContent.includes('参考答案')&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
          observations++;
          continue;
        }
        const choice=q.answer.charCodeAt(0)-65;
        quiz.querySelectorAll('.option-row')[choice].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        graded++;
      }
    }
    return {stats:Object.keys(stats891Labs).length,quantity:Object.keys(quantity891Labs).length,newLessons:topics891.length,graded,observations};
  });
  assert.equal(verified.graded+verified.observations,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R891',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
