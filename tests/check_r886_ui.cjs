// node tests/check_r886_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('civics.light-pollution-proposal');await change(145,0);await change(140,1);await push('夜间');await shot(lab,'night-light-spill');
  await visit('civics.negotiate-a-neighborly-use-of-space');await change(3,0);await push('靠前');await push('同处');await shot(lab,'courtyard-sharing');
  await visit('civics.locate-package-fields-by-question');await push('背面');await change(1,0);await push('彩泥');await shot(lab,'package-loupe');
  await visit('civics.sibling-same-choice');await change(3,0);await push('靠后');await push('另一天');await shot(lab,'shared-booking');
  await visit('civics.link-a-helpful-act-to-the-persons-stated-need-or-response');await push('不用了');await push('放回原处');await change(73,0);await shot(lab,'offer-of-water');
  await visit('civics.match-voluntary-help-to-a-stated-need-and-choice');await push('书架已满');await push('暂停送书');await change(91,0);await shot(lab,'book-donation');
  await visit('civics.ask-for-the-observed-example-behind-peers-different-feedback');await push('请对方说');await change(78,0);await push('展开');await shot(lab,'peer-example');
  await visit('civics.boundary-and-help');await push('请保持距离');await push('退后一步');await change(84,0);await shot(lab,'personal-distance');
  await visit('civics.pause-before-responding-to-an-unintentional-error');await push('听到同伴解释');await change(2,0);await push('展开');await shot(lab,'accidental-spill');
  await visit('civics.tie-a-public-proposal-to-interviews-with-affected-users');await push('具体困难');await change(4,0);await push('所选缺失');await shot(lab,'interview-need');
  await visit('civics.online-consultation-trace');await change(2,0);await push('已调出');await shot(lab,'proposal-followup');
  await visit('civics.self-respect-action-check');await change(79,0);await push('保留');await shot(lab,'action-evidence');
  await visit('civics.explain-how-a-technology-changed-a-task');await change(64,0);await push('改变');await push('右图');await shot(lab,'tool-curtain');
  await visit('civics.distinguish-an-invention-idea-a-prototype-and-an-observed-use-result');await change(4,0);await change(6,1);await push('调整后');await push('试用');await shot(lab,'prototype-capacity');
  await visit('civics.learning-to-coordinate');await change(38,0);await push('相同');await push('右图');await shot(lab,'conversation-review');
  await visit('civics.school-life-collective-change');await change(82,0);await push('已记录');await shot(lab,'support-trace');
  await visit('civics.authority-vs-system');await push('人民代表大会');await change(3,0);await push('核对');await shot(lab,'elected-institution');
  await visit('civics.trace-distinct-contributions-to-a-shared-history');await push('共同建设');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(8).click();await push('成果');await shot(lab,'joint-civic-project');
  await visit('civics.harmony-and-unison');await change(6,0);await push('偏后一格');await shot(lab,'ensemble-turns');
  await visit('civics.recognition-and-teamwork');await push('同伴');await change(66,0);await push('双向');await shot(lab,'two-way-cooperation');
  await visit('arts.match-a-pottery-fragment-by-edge-and-pattern');await push('放大接缝');await change(1,0);await shot(lab,'ceramic-seam');
  await visit('arts.leave-connected-bars-when-designing-a-paper-window');await push('断开');await push('提起纸框');await push('窗外');await shot(lab,'window-joints');
  await visit('arts.predict-the-reading-direction-of-a-seal-imprint');await push('朝右');await push('已盖印');await shot(lab,'seal-imprint');
  await visit('arts.r865.060');await change(3,0);await push('提起');await shot(lab,'stencil-bridges');
  await visit('arts.use-three-distances-and-painting-treatment-for-a-landscape');await push('深远');await push('浅设色');await shot(lab,'landscape-distances');
  await visit('arts.r865.009');await push('统一');await push('保留');await shot(lab,'zodiac-format');
  await visit('arts.r865.028');await push('小鱼');await push('蓝色');await push('隐藏');await shot(lab,'recurring-character');
  await visit('arts.r865.036');await push('分散');await push('分析');await shot(lab,'artwork-critique');
  await visit('arts.use-an-artwork-revision-log-to-persist-through-material-or-media-problems');await change(3,0);await change(4,1);await push('松开');await shot(lab,'model-support');
  await visit('arts.r865.011');await push('暗处');await push('眼睛和嘴');await shot(lab,'luminous-shell');
  await visit('arts.read-a-public-sign-by-its-shape-and-lines');await push('指路');await push('镜像');await shot(lab,'symbol-mirror');
  await visit('arts.compose-a-name-or-place-card-with-a-clear-layout');await push('标题突出');await push('留白深字');await push('远看');await shot(lab,'legible-card');
  await visit('arts.r877.086');await change(6,0);await change(8,1);await shot(lab,'inbetween-frames');
  await visit('arts.trace-a-facial-expression-to-changing-feature-shapes');await push('弯起');await push('张圆');await shot(lab,'facial-features');
  await visit('arts.compare-dance-and-drama-gestures-before-imitation');await change(3,0);await push('低位屈伸');await push('展开');await shot(lab,'dance-gesture');
  await visit('arts.distinguish-folk-art-by-material-process-and-occasion');await push('影偶');await push('换底并操演');await shot(lab,'shadow-puppet');
  await visit('english.pep-seven-upper-distinct-overnight');await change(2,0);await push('CBA');await push('我的时间线');await shot(lab,'overnight-sequence');
  await visit('english.travel-journal-event-order-and-personal-response');await change(3,0);await push('BAC');await push('查原始记录');await shot(lab,'travel-journal');
  await visit('english.follow-object-state-in-a-story');await change(2,0);await push('BCA');await push('我的时间线');await shot(lab,'object-sequence');
  await visit('english.sequence-plant-growth-on-an-english-timeline');await change(2,0);await push('CAB');await push('查原始记录');await shot(lab,'growth-journal');
  await visit('english.pep-three-upper-flipbook');await change(2,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(4).click();await active.locator('.project-tools button').nth(7).click();await shot(lab,'flipbook-palette');
  await visit('english.pep-five-upper-original-habit-vs-today');await change(0,0);await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await active.locator('.project-tools button').nth(7).click();await shot(lab,'habits-today');
  await visit('english.fltrp-seven-upper-distinct-duty-cost');await change(3,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(6).click();await shot(lab,'festival-duty');
  await visit('english.fltrp-eight-upper-distinct-poster-effects');await change(1,0);await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(6).click();await shot(lab,'disaster-poster');
  await visit('english.fj6b-tell-p31');await change(2,0);await push('What will you do?');await push('关键搭配');await shot(lab,'feelings-plans');
  await visit('english.fltrp-wusi-seven-lower-distinct-boarding-scale');await change(1,0);await push('通勤时长');await push('关键搭配');await shot(lab,'boarding-commute');
  await visit('english.fltrp-eight-upper-distinct-lane-plan');await change(2,0);await push('长远影响');await push('关键搭配');await shot(lab,'alley-solution');
  await visit('english.yilin-eight-lower-practice-notice-roles');await change(3,0);await push('组织者');await push('关键搭配');await shot(lab,'poster-roles');
  await visit('english.label-celestial-objects-by-english-name-and-class');await change(2,0);await change(2,1);await change(3,2);await change(1,3);await shot(lab,'celestial-matching');
  await visit('english.match-a-cultural-activity-to-its-stated-clue');await change(3,0);await change(3,1);await change(1,2);await change(2,3);await shot(lab,'cultural-matching');
  await visit('english.distinguish-global-ocean-from-named-regions-in-english');await change(2,0);await change(1,1);await change(3,2);await change(2,3);await shot(lab,'sea-labels');
  await visit('english.sflep-nine-upper-record-large-sounding-numbers-under-the-right-measurement');await change(1,0);await change(2,1);await change(1,2);await change(3,3);await shot(lab,'ocean-units');
  await visit('english.pep-three-lower-distinct-digit-count');await change(1,0);await push('room number');await push('整段报道');await shot(lab,'room-digits');
  await visit('english.money-choose-save-spend-cost-pay-roles');await change(2,0);await push('I saved the …');await push('选中一句');await shot(lab,'pen-payment');
  await visit('english.ljpep-eight-upper-distinct-measurement-label');await change(2,0);await push('below sea level');await push('整段报道');await shot(lab,'elevation-language');
  await visit('english.fltrp-wusi-nine-distinct-free-performance');await change(3,0);await push('reservation');await push('整段报道');await shot(lab,'trip-booking');
  await visit('english.beijing-three-upper-follow-who-a-dog-can-find');await change(75,0);await push('them');await push('his friends');await shot(lab,'helping-ben');
  await visit('english.she54-seven-upper-distinct-subplot-outline');await change(85,0);await push('主线任务');await push('find the boat');await shot(lab,'boat-goal');
  await visit('english.pep-nine-upper-distinct-design-analogy');await change(90,0);await push('解决方案');await push('folding fan');await shot(lab,'folding-fan');
  await visit('english.sh9-ideas-link-a-natural-image-to-a-philosophical-idea-in-english');await change(55,0);await push('family roots');await push('tree');await shot(lab,'nature-imagery');
  await visit('english.beijing-four-lower-keep-a-cheering-role-out-of-the-player-list');await change(70,0);await push('第二句');await push('cheers');await shot(lab,'meet-cheer');
  await visit('english.pep-four-upper-original-shared-load');await push('第二句');await change(76,0);await push('wash up');await shot(lab,'chores-together');
  await visit('english.fj6b-thanks-p25');await change(85,0);await push('第二句');await push('Gran');await shot(lab,'surprise-recipient');
  await visit('english.she54-six-lower-distinct-person-evidence');await push('第一句');await change(65,0);await push('圈出证据');await shot(lab,'portrait-details');
  await visit('english.fltrp-wusi-seven-upper-distinct-life-stages');await push('第二句');await change(75,0);await push('圈出证据');await shot(lab,'biography-phase');
  await visit('english.distinguish-reading-the-book-from-watching-its-film-in-a-conversation');await push('第一句');await change(80,0);await push('book');await shot(lab,'novel-film');
  await visit('english.job-duty-object');await push('第一句');await change(40,0);await push('圈出证据');await shot(lab,'occupation-clue');
  await visit('english.sh9-great-file-an-english-podcast-s-person-field-and-contribution-field-separately');await push('第二句');await change(80,0);await push('圈出证据');await shot(lab,'speaker-roles');
  await visit('english.beijing-six-lower-wait-for-the-landmark-before-turning');await change(75,0);await push('桥头');await shot(lab,'bridge-turn');
  await visit('english.yilin-eight-lower-until-return');await change(60,0);await push('开始');await shot(lab,'curtain-until');
  await visit('english.farm-observation-chart-keep-conditions');await push('Height');await change(10,0);await push('甲 · The observation periods differ.');await shot(lab,'growth-conditions');
  await visit('english.she54-eight-upper-distinct-compare-city-notes');await push('Route');await change(80,0);await push('甲 · A tower and walls are both landmarks.');await shot(lab,'landmark-route');
  await visit('biology.r886.001');await change(3,0);await push('菜豆子叶');await shot(lab,'seed-accounts');
  await visit('biology.r886.002');await change(3,0);await push('随标记');await shot(lab,'root-markers');
  await visit('biology.r886.004');await change(3,0);await push('访花昆虫');await shot(lab,'pollen-journey');
  await visit('biology.r886.006');await change(4,0);await push('水蒸气');await shot(lab,'pore-opening');
  await visit('biology.r886.011');await change(3,0);await push('淀粉');await shot(lab,'sugar-chain-route');
  await visit('biology.r886.012');await change(3,0);await push('油滴');await shot(lab,'droplet-surface');
  await visit('biology.r886.013');await change(2,0);await push('大小');await shot(lab,'protein-label');
  await visit('biology.r886.014');await change(3,0);await push('突出血管');await shot(lab,'villus-inside');
  await visit('biology.r886.015');await change(4,0);await push('与吸气比较');await shot(lab,'airway-cilia');
  await visit('biology.r886.017');await push('靠近');await push('呼出');await change(3,0);await shot(lab,'vocal-fold');
  await visit('biology.r886.018');await change(2,0);await push('载体特写');await shot(lab,'oxygen-carrier');
  await visit('biology.r886.019');await change(2,0);await push('氧');await shot(lab,'tissue-gap');
  await visit('biology.r886.020');await push('左心室');await push('射血');await shot(lab,'ventricle-wall');
  await visit('biology.r886.021');await push('心室射血');await push('同时看');await shot(lab,'paired-pumps');
  await visit('biology.r886.022');await change(3,0);await push('血流');await shot(lab,'vessel-networks');
  await visit('biology.r886.023');await change(4,0);await push('第 4 段');await shot(lab,'storage-timing');
  await visit('biology.r886.025');await change(17,0);await push('虹膜');await shot(lab,'pupil-layers');
  await visit('biology.r886.026');await push('纤维');await change(7,0);await shot(lab,'nerve-bundle');
  await visit('biology.r886.028');await change(2,0);await push('神经元');await shot(lab,'reflex-relay');
  await visit('biology.r886.029');await push('甲状腺');await change(5,0);await shot(lab,'gland-outlets');
  await visit('biology.r886.034');await change(6,0);await change(7,1);await shot(lab,'wetland-space');
  await visit('biology.r886.035');await change(3,0);await push('水陆');await shot(lab,'egret-habitats');
  await visit('biology.r886.037');await change(4,0);await push('透视');await shot(lab,'bamboo-network');
  await visit('biology.r886.048');await change(3,0);await push('叠加日志');await shot(lab,'field-camera');
  await visit('biology.r886.049');await push('茎');await push('机械组织');await shot(lab,'plant-wall-layers');
  await visit('biology.r886.051');await change(2,0);await push('细胞');await shot(lab,'spore-and-seed');
  await visit('biology.r886.052');await change(45,0);await push('两侧');await shot(lab,'body-section');
  await visit('biology.r886.055');await change(4,0);await push('换过外层');await shot(lab,'molting-space');
  await visit('biology.r886.058');await push('流线模型');await push('光滑');await change(3,0);await shot(lab,'water-drag-shape');
  await visit('biology.r886.059');await change(6,0);await push('展开长度');await shot(lab,'gill-sections');
  await visit('biology.r886.062');await push('同时');await change(2,0);await shot(lab,'frog-exchange');
  await visit('biology.r886.063');await change(3,0);await push('胸肌');await shot(lab,'wing-pull');
  await visit('biology.r886.064');await change(2,0);await change(3,1);await shot(lab,'hollow-bone-wall');
  await visit('biology.r886.065');await push('鲸');await change(3,0);await shot(lab,'whale-evidence');
  await visit('biology.r886.066');await change(9,0);await change(4,1);await shot(lab,'insect-bird-leaves');
  await visit('biology.r886.057');await change(4,0);await change(2,1);await shot(lab,'pollinator-visits');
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
  await visit('civics.light-pollution-proposal');
  assert.match(await read(),/房屋一侧重合 28 格，人行道重合 90 格/);
  await line(145,135,280,135);
  await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .topic-result')?.textContent.includes('房屋一侧重合 0 格'),null,{timeout:8000});
  await point(286,31);
  assert.match(await read(),/傍晚通行/);
  await visit('arts.match-a-pottery-fragment-by-edge-and-pattern');
  await push('放大接缝');await change(-2);
  assert.match(await read(),/纹样偏移 2 格/);
  await change(0);
  assert.match(await read(),/纹样都接上了/);
  await visit('english.label-celestial-objects-by-english-name-and-class');
  await change(2,1);await change(3,2);await change(1,3);await check();
  assert.match(await read(),/三条线都连接正确/);
  await visit('english.yilin-eight-lower-until-return');
  const text=()=>active.locator('.project-legends').first().innerText();
  assert.match(await text(),/尚未开始/);
  await point(78,94);
  assert.match(await text(),/8:00，到达开始时刻/);
  await push('遮住字幕');await push('显示字幕');
  await line(327,181,179,181);
  await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .project-legends')?.textContent.includes('7:30'),null,{timeout:8000});
  assert.equal(await savedProgress(),saved);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics886){
      const cls='.terra886',key=topic886Key;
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
    return {civics:Object.keys(civics886Labs).length,art:Object.keys(art886Labs).length,reading:Object.keys(reading886Labs).length,lessons:Object.keys(lessons886Labs).length,newLessons:topics886.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R886',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
