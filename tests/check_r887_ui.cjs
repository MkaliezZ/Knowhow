// node tests/check_r887_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('civics.keep-online-survey-duration-apart-from-use');await change(1,0);await change(3,1);await shot(lab,'survey-overlap');
  await visit('civics.read-the-place-time-and-people-a-shared-rule-applies-to');await push('活动室');await push('上午');await shot(lab,'room-agreement');
  await visit('civics.describe-a-problem-to-a-suitable-helper');await push('没看懂借阅表');await push('请管理员讲登记');await push('讲清具体步骤');await shot(lab,'book-help');
  await visit('civics.describe-a-local-workers-service-from-evidence');await change(3,0);await push('通行观察');await shot(lab,'market-route');
  await visit('civics.varied-market-record');await change(3,0);await change(2,1);await change(0,2);await shot(lab,'basket-categories');
  await visit('civics.classify-farm-products-by-what-is-grown-or-raised');await push('池塘养鱼');await push('渔业');await push('盖好');await shot(lab,'fish-pond-sort');
  await visit('civics.organize-unresolved-purchase-record');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'purchase-notes');
  await visit('civics.write-an-honest-review-when-praise-earns-a-reward');await push('到货外观');await push('仅述所见');await push('好评有奖');await shot(lab,'parcel-observation');
  await visit('civics.long-march-timeline');await change(1,0);await push('1935.01');await shot(lab,'march-months');
  await visit('civics.read-the-territorial-scope-of-a-historical-treaty');await push('香港岛');await push('叠加记录');await shot(lab,'island-extent');
  await visit('civics.distinguish-restored-un-representation-from-new-membership');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await change(3,0);await shot(lab,'representation-note');
  await visit('civics.quote-and-interpretation');await push('我的护绿例子');await push('个人理解');await shot(lab,'evidence-retold');
  await visit('civics.civic-unit-reading-map');await push('机关职责');await change(3,0);await push('查来源');await shot(lab,'civic-register');
  await visit('civics.match-a-constitutional-protection-to-the-affected-person-or-property');await push('个人物品');await change(2,0);await push('查来源');await shot(lab,'protected-object');
  await visit('civics.global-classroom-direct-ripple');await change(6,0);await change(2,1);await shot(lab,'cabinet-loss');
  await visit('civics.visited-or-seen-photo');await push('湖畔');await change(4,0);await shot(lab,'landscape-source');
  await visit('english.try-two-english-practice-methods-with-matched-checks');await push('材料二');await push('Swap methods and test again.');await push('圈关键词');await shot(lab,'method-comparison');
  await visit('english.kepu8-lower-distinguish-online-skill-from-project-role');await push('材料二');await push('Compare my draft and revision.');await push('圈关键词');await shot(lab,'writing-revision');
  await visit('english.festival-name-and-activity-english-card');await push('活动');await change(2,0);await push('标明依据');await shot(lab,'festival-caption');
  await visit('english.ljpep-eight-upper-distinct-symbol-context');await push('场馆');await change(1,0);await push('标明依据');await shot(lab,'cultural-symbol');
  await visit('english.fltrp-eight-lower-distinct-team-conflict');await push('Bo');await push('Bo asks for a later start.');await push('换位');await shot(lab,'club-start-time');
  await visit('english.keep-names-with-speakers-in-a-first-meeting');await push('Amy');await push('Leo speaks first.');await push('换位');await shot(lab,'speaker-order');
  await visit('english.separate-music-reactions-from-listening-contexts');await push('Bo');await push('Bo listens when reading.');await push('换位');await shot(lab,'listener-scene');
  await visit('english.sh9-better-me-file-a-callers-observation-apart-from-a-presenters-suggestion');await push('Host');await push('The host suggests a check.');await push('换位');await shot(lab,'caller-advice');
  await visit('english.separate-a-space-observation-from-an-unsupported-inference');await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(7).click();await active.locator('.project-tools button').nth(9).click();await push('标出线索');await shot(lab,'space-claims');
  await visit('english.pep-seven-lower-distinct-public-secret');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(6).click();await active.locator('.project-tools button').nth(9).click();await push('标出线索');await shot(lab,'story-sources');
  await visit('english.yilin-eight-upper-distinct-ocean-podcast');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(10).click();await push('标出线索');await shot(lab,'ocean-claims');
  await visit('english.fltrp-eight-upper-distinct-opinion-example');await change(2,0);await push('I followed up my question.');await push('标记重点');await shot(lab,'curiosity-followup');
  await visit('english.choose-a-space-tool-for-a-question-in-english');await change(55,0);await push('标出路径');await push('Use a rover on the surface.');await shot(lab,'rover-route');
  await visit('english.fltrp-wusi-eight-upper-distinct-product-status');await change(80,0);await push('希望');await push('Better text is a hope.');await shot(lab,'blog-expectation');
  await visit('english.beijing-five-upper-separate-a-map-clue-from-its-location');await push('Site A');await push('Looks like');await change(65,0);await push('Site A is marked in Asia.');await shot(lab,'outline-analogy');
  await visit('english.she54-seven-lower-distinct-visible-wildlife');await push('B');await push('Visible');await change(75,0);await push('The animal has white fur.');await shot(lab,'fur-lens');
  await visit('english.performance-advert-price');await push('Night');await push('Student');await change(5,0);await push('A student pays five at night.');await shot(lab,'theatre-payment');
  await visit('english.jieli4-numbers-keep-ages-and-tally-counts-in-their-own-survey-columns');await push('Tom');await push('Age');await change(10,0);await push('Tom is ten years old.');await shot(lab,'roster-age');
  await visit('english.she54-nine-lower-class-score');await push('Band B');await push('Advice');await change(2,0);await push('A mean of six fits Band B.');await shot(lab,'survey-advice');
  await visit('english.sflep-eight-lower-repair-the-exact-boundary-in-a-green-habits-survey');await push('10–12');await change(1,0);await push('圈出问题');await change(10,1);await shot(lab,'survey-boundary');
  await visit('arts.r887.001');await change(4,0);await push('倒着翻');await shot(lab,'paper-boat-sequence');
  await visit('arts.r887.002');await change(4,0);await push('留斜口');await shot(lab,'bookmark-pocket');
  await visit('arts.r887.004');await change(5,0);await push('绳子能滑');await shot(lab,'drawstring-gap');
  await visit('arts.r887.006');await change(4,0);await push('演示过程');await shot(lab,'rocking-bird');
  await visit('arts.r887.008');await change(4,0);await change(2,1);await shot(lab,'ink-gap');
  await visit('arts.r887.009');await change(65,0);await push('雕塑');await shot(lab,'sculpture-turn');
  await visit('arts.r887.010');await change(2,0);await push('器壁截面');await shot(lab,'vessel-section');
  await visit('arts.r887.011');await change(5,0);await change(4,1);await change(105,2);await shot(lab,'wheel-contour');
  await visit('arts.r887.013');await change(3,0);await push('活字');await push('试着取出');await shot(lab,'movable-type');
  await visit('arts.r887.014');await change(6,0);await push('只看正面');await shot(lab,'folded-cover');
  await visit('arts.r887.015');await change(2,0);await push('纸面和骨架');await shot(lab,'kite-alignment');
  await visit('arts.r887.025');await change(70,0);await push('重檐歇山');await shot(lab,'double-eave-turn');
  await visit('arts.r887.018');await change(2,0);await push('向南');await shot(lab,'camera-bearing');
  await visit('arts.r887.019');await change(2,0);await push('蓝底红花');await push('标出部位');await shot(lab,'textile-sampling');
  await visit('arts.r887.021');await change(3,0);await push('较紧');await shot(lab,'tie-dye-band');
  await visit('arts.r887.023');await change(7,0);await push('显示');await shot(lab,'stage-focus');
  await visit('arts.r887.017');await change(4,0);await push('交替剪辑');await shot(lab,'parallel-editing');
  await visit('arts.r887.024');await change(4,0);await push('8 号');await shot(lab,'door-cut');
  await visit('arts.r887.026');await change(2,0);await push('去书房');await shot(lab,'film-fork');
  await visit('arts.r887.028');await change(6,0);await push('确认免费借用');await shot(lab,'rehearsal-tokens');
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
  await visit('civics.keep-online-survey-duration-apart-from-use');
  assert.match(await read(),/重叠 0 分钟，实际覆盖 35 分钟/);
  await line(213,107,171,107);
  await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .topic-result')?.textContent.includes('重叠 10 分钟，实际覆盖 25 分钟'),null,{timeout:8000});
  await visit('civics.long-march-timeline');
  assert.match(await read(),/相差 3 个月份刻度/);
  await change(4);
  assert.match(await read(),/相差 0 个月份刻度/);
  await visit('english.fltrp-eight-lower-distinct-team-conflict');
  await push('换位');await push('Bo');await push('Bo asks for a later start.');await check();
  assert.match(await read(),/摘记对应原意/);
  await visit('english.performance-advert-price');
  await push('Night');await push('Student');await change(5);
  assert.match(await read(),/正好/);
  assert.equal(await savedProgress(),saved);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics887){
      const cls='.terra887',key=topic887Key;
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
    return {civicmore:Object.keys(civicMore887Labs).length,reading:Object.keys(reading887Labs).length,lessons:Object.keys(lessons887Labs).length,newLessons:topics887.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R887',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
