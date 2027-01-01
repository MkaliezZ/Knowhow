// node tests/check_r892_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('science.junior-cell-parts-function');await push('植物表皮');await change(4,0);await push('同时标出细胞核');await push('边界剖面');await push('细胞膜');await shot(lab,'cell-wall-detail');
  await visit('science.plant-animal-cell-structure-and-model');await push('动物细胞');await change(3,0);await push('同时标出细胞核');await push('核内示意');await push('两种样本');await shot(lab,'inside-nucleus');
  await visit('science.r882.049');await push('液泡');await change(6,0);await push('有色示例');await shot(lab,'fruit-vacuole');
  await visit('biology.chloroplast-mitochondrion-energy-roles');await push('光合作用');await change(2,0);await push('有光');await change(96,1);await shot(lab,'organelle-window');
  await visit('biology.north-r358-root-hair-zone');await push('成熟区');await push('带根毛');await change(99,0);await shot(lab,'root-regions');
  await visit('biology.north-r358-root-to-leaf');await change(3,0);await push('水分');await shot(lab,'stem-to-leaf');
  await visit('biology.bnu-seven-lower-folio-36');await push('红细胞');await push('放大');await change(88,0);await shot(lab,'red-cell-section');
  await visit('biology.vessel-wall-lumen-capillary-exchange');await push('毛细血管');await push('流动');await change(3,0);await shot(lab,'capillary-flow');
  await visit('physics.suke9-upper-table-ohms');await change(4.2,0);await change(6,1);await change(15,2);await push('电压');await push('接通');await change(2.1,3);await shot(lab,'ohm-curves');
  await visit('physics.suke9-lower-pair-ui');await change(4,0);await change(0.45,1);await push('读功率');await shot(lab,'power-product');
  await visit('physics.suke9-upper-controlled-variable');await change(5,0);await change(0.42,1);await push('比电阻');await shot(lab,'dimmer-load');
  await visit('physics.suke9-lower-nameplate');await change(4,0);await push('实际');await push('原负载');await shot(lab,'nameplate-curve');
  await visit('physics.distinguish-simultaneous-switching-from-connection-topology');await push('并联');await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(7).click();await push('另一接法');await shot(lab,'paired-lamps');
  await visit('physics.identify-series-and-parallel-by-shared-endpoints-after-redrawing');await push('并联');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(7).click();await push('折叠');await shot(lab,'circuit-fold');
  await visit('physics.review-a-household-model-design-with-independent-control-and-fault-isolation');await push('并联');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(7).click();await push('甲内部');await shot(lab,'branch-open');
  await visit('physics.interpret-voltage-with-the-specified-terminal-pair');await push('A → C');await change(3,0);await shot(lab,'voltage-ends');
  await visit('english.beijing-three-lower-separate-weather-answers-and-advice');await push('行动');await change(1,0);await push('看提示词');await push('听接话');await shot(lab,'rain-advice');
  await visit('english.jieli5b-holiday-assign-the-visited-place-and-the-confirmed-food-to-the-same-travel-story');await push('尝过什么');await change(0,0);await push('看提示词');await push('分开听');await shot(lab,'travel-tasting');
  await visit('english.ljpep-eight-upper-distinct-interview-answer');await push('频率');await change(1,0);await push('看提示词');await push('听原句');await change(5,1);await shot(lab,'count-or-time');
  await visit('english.pep-three-upper-seen-liked');await push('偏好');await change(1,0);await push('看提示词');await push('分开听');await shot(lab,'bag-preference');
  await visit('english.beijing-five-lower-ask-for-a-job-description-after-hearing-its-name');await push('工作内容');await change(1,0);await push('看提示词');await push('分开听');await shot(lab,'work-details');
  await visit('english.pep5b11-chores-p8');await push('周日扫地');await change(1,0);await push('看提示词');await push('听原句');await shot(lab,'weekend-chores');
  await visit('english.yilin-seven-lower-distinct-home-type');await push('最喜欢的房间');await change(1,0);await push('看提示词');await push('听原句');await shot(lab,'favourite-room');
  await visit('english.pep-three-lower-distinct-robot-parts');await push('机器人缺手臂');await change(1,0);await push('看提示词');await push('听接话');await shot(lab,'robot-repair');
  await visit('english.suggest-a-snow-day-activity');await push('接受分工');await change(0,0);await push('看提示词');await push('听接话');await shot(lab,'snow-roles');
  await visit('english.jieli6b-serve-p32');await push('大小');await change(1,0);await push('看提示词');await push('分开听');await shot(lab,'counter-size');
  await visit('english.yilin-seven-upper-distinct-introduce-guest');await push('Lin 回应');await change(1,0);await push('看提示词');await push('听原句');await shot(lab,'meet-the-speaker');
  await visit('english.fltrp-nine-upper-distinct-little-amount');await push('还有一点');await change(1,0);await push('看提示词');await push('听原句');await shot(lab,'a-little-left');
  await visit('english.fltrp-eight-lower-distinct-explorer-result');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await push('The plan and the actual route differ.');await push('第二条线索');await shot(lab,'voyage-intent');
  await visit('english.fltrp-wusi-seven-upper-distinct-result-phrase');await push('后半句');await change(1,0);await push('The second fact was a result.');await push('连起来听');await shot(lab,'bus-delay-context');
  await visit('english.sflep-seven-upper-join-a-habit-to-a-time-or-a-reason');await push('前半句');await change(0,0);await push('When sets the occasion.');await push('连起来听');await shot(lab,'when-or-why');
  await visit('english.fltrp-eight-upper-distinct-concession-result');await push('前半句');await change(1,0);await push('We continued despite failure.');await push('连起来听');await shot(lab,'keep-trying');
  await visit('physics.r892.001');await change(3,0);await change(1,1);await shot(lab,'ruler-parallax');
  await visit('physics.r892.002');await change(3,0);await change(3,1);await shot(lab,'clock-lag');
  await visit('physics.r892.003');await change(2,0);await change(5,1);await push('各走 6 米');await shot(lab,'two-speed-journey');
  await visit('physics.r892.006');await change(5,0);await change(2,1);await shot(lab,'race-tracking');
  await visit('biology.microscope-field');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await change(1,0);await push('显示可辨细节');await shot(lab,'field-target');
  await visit('biology.north-r358-frame-limit');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await change(0,0);await push('显示可辨细节');await shot(lab,'field-centres');
  await visit('biology.bnu-seven-lower-folio-49');await change(7,0);await push('看含氧量');await change(3,1);await shot(lab,'venous-oxygen');
  await visit('biology.venous-valves-flow-and-backflow');await push('反向');await push('保留');await change(6,0);await shot(lab,'valve-pocket');
  await visit('physics.suke9-lower-kettle');await change(1440,0);await change(2,1);await change(1,2);await change(5,3);await change(90,4);await shot(lab,'heat-and-hold');
  await visit('physics.distinguish-electric-work-from-resistive-heating-in-a-motor');await change(90,0);await change(60,1);await change(25,2);await shot(lab,'motor-distribution');
  await visit('physics.suke9-upper-work-conditions');await change(25,0);await change(4,1);await push('竖直');await shot(lab,'push-direction');
  await visit('science.pulley-systems-and-force');await push('三段组');await change(16,0);await change(60,1);await push('看支承');await shot(lab,'pulley-distance');
  await visit('science.separate-current-direction-and-electromagnet-strength-controls');await push('反接');await change(10,0);await change(3,1);await shot(lab,'winding-reverse');
  await visit('chemistry.beijing9-lower-curve-point');await change(23,0);await push('上限');await change(37,1);await shot(lab,'solubility-sides');
  await visit('chemistry.beijing9-lower-saltpond');await change(50,0);await change(20,1);await change(20,2);await push('补水后');await shot(lab,'back-to-brine');
  await visit('chemistry.solubility-limit');await change(50,0);await change(20,1);await change(40,2);await push('拆开质量');await shot(lab,'saturated-at-limit');
  await visit('math.optimize-a-three-sided-enclosure-with-an-additional-width-limit');await change(8,0);await push('限定 x ≤ 6');await check();await shot(lab,'fence-limits');
  await visit('math.use-the-difference-of-two-rectangle-areas-to-explain-the-midpoint-maximum');await change(4,0);await push('40 米');await check();await shot(lab,'rope-difference');
  await visit('math.r885.040');await change(58,0);await change(3,1);await change(4,2);await check();await shot(lab,'odometer-hours');
  await visit('it.r861b.003');await change(8,0);await push('复制后拼合');await shot(lab,'flipped-steps');
  await visit('civics.childhood-curiosity');await change(2,0);await push('追问');await shot(lab,'window-drops');
  await visit('civics.show-what-a-new-observation-changed-in-an-old-explanation');await change(3,0);await push('两天不同');await shot(lab,'court-spots');
  await visit('civics.treat-an-imagined-story-and-an-evidence-question-as-different-kinds-of-discussion');await change(1,0);await push('谁画的');await shot(lab,'rainbow-window');
  await visit('civics.turn-a-big-curiosity-into-a-question-that-one-classroom-record-can-answer');await change(2,0);await push('哪个时点最短');await shot(lab,'shadow-notebook');
  await visit('physics.r892.007');await change(510,0);await change(1500,1);await change(11,2);await shot(lab,'sound-through-media');
  await visit('physics.r892.010');await change(15,0);await change(2,1);await push('能传热');await shot(lab,'ice-heat-flow');
  await visit('physics.r892.013');await change(3,0);await change(4,1);await shot(lab,'mirror-walkway');
  await visit('physics.r892.014');await change(40,0);await change(2,1);await shot(lab,'gnomon-noon');
  await visit('physics.r892.025');await change(180,0);await push('瓶盖');await shot(lab,'inverted-bottle');
  await visit('physics.r892.024');await change(4,0);await change(60,1);await shot(lab,'column-load');
  await visit('physics.r892.028');await change(120,0);await change(1.6,1);await shot(lab,'sink-and-lift');
  await visit('physics.r892.018');await change(2,0);await push('转为竖直');await shot(lab,'spring-offset');
  await visit('physics.r892.032');await change(7,0);await change(60,1);await shot(lab,'shaduf-weight');
  await visit('physics.r892.033');await change(4,0);await change(400,1);await shot(lab,'wheelbarrow-forces');
  await visit('physics.r892.034');await change(3,0);await push('两段');await shot(lab,'pulley-speed');
  await visit('physics.r892.038');await change(5,0);await push('依次错开');await shot(lab,'four-strokes-offset');
  await visit('physics.r892.047');await change(20,0);await change(3,1);await shot(lab,'current-shares');
  await visit('physics.r892.048');await change(1.25,0);await change(5,1);await push('甲 75% · 乙 60%');await shot(lab,'kettle-race');
  await visit('physics.r892.053');await change(2.4,0);await change(4,1);await shot(lab,'meter-ranges');
  await visit('physics.r892.057');await change(135,0);await push('乙');await push('揭开');await shot(lab,'hidden-poles');
  await visit('physics.r892.058');await change(60,0);await push('进入纸面');await shot(lab,'field-tangent');
  await visit('physics.r892.061');await change(11,0);await change(4,1);await shot(lab,'tuning-interval');
  await visit('physics.r892.063');await change(80,0);await change(50,1);await change(4,2);await check();await shot(lab,'solar-evening');
  await visit('physics.r892.064');await change(35,0);await change(20,1);await shot(lab,'generation-input');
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
  const point=async(x,y,value)=>{
    const u=await aim(x,y);
    assert.equal(await p.evaluate(({x,y})=>{
      const hit=document.elementFromPoint(x,y)?.closest('[data-tap]');
      return hit?.getAttribute('data-value');
    },u),String(value));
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
  await visit('biology.microscope-field');
  await change(0);await point(95,85,0);
  assert.match(await read(),/37 个，红框中心在内。只显示轮廓/);
  await point(95,85,1);await point(303,25,1);
  assert.match(await read(),/112 μm。中心在视野内 9 个/);
  await point(303,25,2);
  assert.match(await read(),/56 μm。中心在视野内 1 个/);
  await line(95.5,180,122,180);
  assert.match(await read(),/红框中心已出界/);
  await visit('math.r885.040');
  await point(303,95,4);await line(131,170,81,170);
  assert.match(await read(),/4 段各 24 千米，用时 2 小时/);
  await check();assert.match(await read(),/96 ÷ 2 ＝ 48/);
  await visit('it.r861b.003');
  await change(9);await point(101,77,1);
  assert.match(await read(),/每行 10 格，共 90 格/);
  await check();assert.match(await read(),/45 格/);
  assert.equal(await savedProgress(),saved);

  const paths=await p.evaluate(async()=>{
    const courses=[...studyData,...humanities,...extendedCourses];
    const item=id=>{
      for(const d of courses)if(d.tasks[id]||d.more[id])return d.tasks[id]||d.more[id];
      throw Error(id);
    };
    const verify=id=>{
      const q=document.querySelector('.mini-quiz')?.dataset.question;
      if(!item(id).pair.some(row=>row.id===q))throw Error(id+' opened '+q);
      if(!document.querySelector('.lesson-rule .topic-lab .topic-result')?.textContent.trim())throw Error('No activity '+id);
      if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Layout '+id);
    };
    let count=0;
    for(const [key,,reason,a,b] of comparisons892){
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course:key,example:a,step:0}));
      dispatchEvent(new PopStateEvent('popstate'));
      verify(a);
      for(const id of [b,a]){
        const links=[...document.querySelectorAll('.lesson-side .related-card')];
        const btn=links.find(el=>el.querySelector('span')?.textContent===reason);
        if(!btn||!btn.querySelector('small')?.textContent.includes('对照'))throw Error('Missing comparison '+id+' '+reason);
        btn.click();
        verify(id);count++;
      }
      if(count%32===0)await new Promise(done=>setTimeout(done,0));
    }
    return count;
  });
  assert.equal(paths,228);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics892){
      const cls='.terra892',key=topic892Key;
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
    return {lingua:Object.keys(lingua892Labs).length,inquiry:Object.keys(inquiry892Labs).length,focus:Object.keys(focus892Labs).length,newLessons:topics892.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R892',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
