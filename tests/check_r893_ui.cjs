// node tests/check_r893_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('physics.eight-upper-sound-distinguish-a-noise-display-from-an-intervention-that-reduces-the-noise');await push('加屏障');await push('监测');await push('有缝');await change(90,0);await shot(lab,'window-noise');
  await visit('science.insulation-sound-box-controlled');await change(62,0);await change(45,1);await push('相同');await push('同一条件');await shot(lab,'paired-sound-levels');
  await visit('science.r882.058');await change(5,0);await change(2,1);await shot(lab,'spread-of-energy');
  await visit('science.pitch-and-loudness-change');await change(200,0);await change(3,1);await push('含三次谐波');await push('10 ms');await shot(lab,'overtone-window');
  await visit('physics.sk8u-recorded-voice');await push('真空');await push('固体');await change(90,0);await push('接触');await shot(lab,'sound-channel');
  await visit('science.damped-vibration-source-localization');await change(315,0);await push('振动');await change(4,1);await push('对照前四分之一周');await shot(lab,'slow-vibration');
  await visit('science.r879.072');await change(25,0);await push('680 米');await change(1.4,1);await shot(lab,'speed-and-temperature');
  await visit('science.r879.048');await change(2,0);await push('来回');await shot(lab,'speaker-cutaway');
  await visit('physics.map-a-magnetic-field-with-a-compass-and-distinguish-a-diagram-from-physical-lines');await push('正上');await push('N');await push('显示');await shot(lab,'compass-around');
  await visit('physics.suke9-lower-field-evidence');await push('左端 N');await change(3,0);await shot(lab,'compass-point');
  await visit('science.magnet-poles-test');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await change(3,0);await shot(lab,'magnet-spacing');
  await visit('science.r864.071');await push('丙');await push('匝数');await shot(lab,'coil-controls');
  await visit('biology.north-r358-model-feedback');await push('胚珠');await push('发育');await change(2,0);await shot(lab,'fruit-origins');
  await visit('biology.north-r358-pollen-arrival');await change(4,0);await push('内部');await shot(lab,'style-section');
  await visit('science.r835.032');await push('右花');await push('昆虫');await change(7,0);await shot(lab,'pollination-pathway');
  await visit('biology.north-r358-seed-drawings');await push('玉米');await push('主要储藏');await push('局部分离');await shot(lab,'kernel-exploded');
  await visit('biology.classify-a-seed-from-the-fruit-boundary-before-opening-rather-than-its-later-exposure');await push('松');await push('看种子');await shot(lab,'exposed-seeds');
  await visit('biology.jishao-eight-upper-mixed-bud');await push('混合芽');await push('侧面');await change(2,0);await shot(lab,'bud-future');
  await visit('biology.north-r358-leaf-arrangement');await push('错开');await push('叠看');await shot(lab,'leaf-overlap');
  await visit('biology.north-r358-root-tip-map');await push('成熟区');await push('带根毛');await push('进一步变化');await shot(lab,'root-section');
  await visit('science.separate-nuclear-identity-and-electrons');await change(6,0);await change(8,1);await push('核内');await shot(lab,'carbon-nucleus');
  await visit('chemistry.compute-protons-neutrons-and-electrons-with-charge-consistent-particle-models');await change(2,0);await push('看核内');await shot(lab,'shell-check');
  await visit('chemistry.hujiao-nine-upper-folio-83');await change(6,0);await push('O₂');await push('拆看');await shot(lab,'particle-grouping');
  await visit('chemistry.pair-four-kinds-of-formula-statements-with-their-level-and-count-type');await push('P₂Q₃');await push('微观');await push('数量');await shot(lab,'formula-scale');
  await visit('english.beijing-five-lower-compare-two-seed-travel-captions-without-saying-all');await push('合读');await change(1,0);await push('一些种子');await shot(lab,'some-seeds');
  await visit('english.fltrp-wusi-six-upper-distinct-survey');await push('合读');await change(2,0);await push('受访同学');await change(7,1);await check();await shot(lab,'poll-denominator');
  await visit('english.distinguish-first-observed-growth-from-germination-time-in-english');await push('合读');await change(1,0);await push('首次发现');await change(60,1);await check();await shot(lab,'first-seen');
  await visit('english.sh9-family-ask-a-neutral-tradition-survey-question-and-report-only-the-interviewed-sample');await push('合读');await change(1,0);await push('受访家庭');await change(5,1);await shot(lab,'family-sample');
  await visit('english.pep-four-upper-original-draw-or-tell');await push('不采用甲');await push('采用乙');await change(1,0);await push('合读');await check();await shot(lab,'portrait-action');
  await visit('english.write-a-team-profile-with-a-verifiable-contribution');await push('采用甲');await push('不采用乙');await change(2,0);await push('合读');await shot(lab,'team-proof');
  await visit('english.sflep-eight-upper-match-two-admired-qualities-to-different-examples');await push('采用甲');await push('采用乙');await change(1,0);await push('合读');await shot(lab,'two-qualities');
  await visit('english.yilin-nine-lower-reading-award-order');await push('不采用甲');await push('采用乙');await change(2,0);await push('听乙');await shot(lab,'commendation-proof');
  await visit('english.add-a-first-day-detail-to-a-school-introduction');await push('第二条');await push('I met Jo on my first day.');await push('两条对读');await shot(lab,'day-one-journal');
  await visit('english.jieli5a-subject-share-a-study-tour-with-both-place-and-observed-action');await push('第一条');await push('We drew a bowl at the museum.');await push('留下选段');await shot(lab,'museum-sketch');
  await visit('english.sflep-seven-upper-separate-a-sports-benefit-from-a-goal');await push('第一条');await push('I feel more confident now.');await push('两条对读');await shot(lab,'sport-reflection');
  await visit('english.sh8-space-separate-a-narrators-initial-expectation-from-the-detail-that-revised-it');await push('第二条');await push('It was livelier than I expected.');await push('两条对读');await shot(lab,'revised-expectation');
  await visit('chemistry.r893.001');await change(7,0);await push('交错');await shot(lab,'gas-inventory');
  await visit('chemistry.r893.002');await change(15,0);await change(80,1);await shot(lab,'hourly-trace');
  await visit('chemistry.r893.004');await change(12,0);await push('按分子圈组');await shot(lab,'oxygen-regroup');
  await visit('chemistry.r893.006');await change(45,0);await push('夹带盐 0.5 克');await shot(lab,'salt-under-ice');
  await visit('chemistry.r893.008');await change(5,0);await change(6,1);await push('放大 1000 倍');await shot(lab,'charge-and-mass');
  await visit('chemistry.r893.009');await change(12,0);await push('从内层挪走一个');await shot(lab,'shell-misplacement');
  await visit('chemistry.r893.011');await change(11,0);await push('元素与离子符号');await shot(lab,'ten-electrons');
  await visit('chemistry.r893.012');await change(2,0);await push('SO₄²⁻');await change(3,1);await shot(lab,'charged-groups');
  await visit('chemistry.r893.013');await change(5,0);await push('第三周期');await shot(lab,'element-neighbours');
  await visit('chemistry.r893.014');await change(2,0);await push('相对原子质量');await shot(lab,'periodic-order');
  await visit('chemistry.r893.016');await change(48,0);await change(32,1);await push('按原子分组');await shot(lab,'mass-to-count');
  await visit('chemistry.r893.018');await change(6,0);await push('SO₄²⁻');await shot(lab,'group-valence');
  await visit('chemistry.hujiao-nine-upper-folio-54');await change(4,0);await push('O');await shot(lab,'count-per-formula');
  await visit('chemistry.beijing-nine-upper-group-index');await push('Al₂(SO₄)₃');await push('拆组');await push('氧');await shot(lab,'group-index');
  await visit('chemistry.carbohydrate-atom-ratio');await push('蔗糖');await push('相对质量');await shot(lab,'count-or-mass');
  await visit('chemistry.r835.003');await push('CH₃COOH');await change(7,0);await shot(lab,'symbol-case');
  await visit('chemistry.r893.019');await change(120,0);await push('在中间');await push('叠合');await shot(lab,'connectivity-rotation');
  await visit('chemistry.r893.020');await change(6,0);await change(180,1);await shot(lab,'mass-lock');
  await visit('chemistry.r893.021');await change(2,0);await push('三变二');await shot(lab,'molecular-counts');
  await visit('chemistry.r893.023');await change(280,0);await change(420,1);await push('百分数');await shot(lab,'parts-per-million');
  await visit('physics.suke9-lower-mic');await change(180,0);await push('正接');await shot(lab,'microphone-phase');
  await visit('biology.north-r358-inside-flower');await push('胚珠');await push('打开剖面');await shot(lab,'ovule-detail');
  await visit('biology.guard-cells-stoma-opening');await change(3,0);await push('单个气孔');await push('叶片甲');await shot(lab,'stomata-window');
  await visit('chemistry.use-shell-diagrams-to-predict-which-electrons-change-when-an-ion-forms');await push('镁');await change(2,0);await shot(lab,'ion-shells');
  await visit('chemistry.r893.028');await change(2,0);await change(2,1);await shot(lab,'metal-layers');
  await visit('chemistry.r893.029');await change(3,0);await change(4,1);await shot(lab,'rust-channels');
  await visit('chemistry.r893.031');await change(5,0);await change(6,1);await shot(lab,'polymer-route');
  await visit('chemistry.r893.032');await change(4,0);await change(90,1);await push('每轮补到 100 千克');await shot(lab,'recovery-loss');
  await visit('chemistry.r893.033');await change(20,0);await change(14,1);await shot(lab,'two-solutes');
  await visit('chemistry.r893.034');await change(5,0);await push('已溶于水');await shot(lab,'mobile-ions');
  await visit('chemistry.r893.035');await change(-8,0);await change(-6,1);await shot(lab,'freezing-order');
  await visit('chemistry.r893.036');await change(7,0);await push('200 克');await shot(lab,'solubility-scale');
  await visit('chemistry.r893.037');await change(10,0);await change(4,1);await shot(lab,'dissolved-capacity');
  await visit('chemistry.r893.038');await change(20,0);await change(20,1);await shot(lab,'crystal-window');
  await visit('chemistry.r893.039');await change(3,0);await change(50,1);await shot(lab,'repeated-dilution');
  await visit('chemistry.r893.042');await change(70,0);await change(8,1);await shot(lab,'salt-threshold');
  await visit('chemistry.r893.043');await change(6.2,0);await push('是否为酸雨');await shot(lab,'rain-threshold');
  await visit('chemistry.r893.044');await change(3,0);await change(6,1);await shot(lab,'match-hydroxide');
  await visit('chemistry.r893.047');await change(4,0);await push('只看可移动离子');await shot(lab,'neutral-solution');
  await visit('chemistry.r893.048');await change(4,0);await change(3,1);await shot(lab,'net-heat');
  await visit('chemistry.r893.050');await change(2,0);await push('展开');await shot(lab,'water-cages');
  await visit('chemistry.r893.053');await change(2,0);await change(4,1);await shot(lab,'crystal-surface');
  await visit('chemistry.r893.054');await change(65,0);await change(40,1);await shot(lab,'dissolve-interval');
  await visit('chemistry.r893.056');await change(50,0);await change(15,1);await shot(lab,'nutrient-paths');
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
  await visit('science.r879.048');
  await push('来回');await change(2);
  assert.match(await read(),/膜片位移 ＋1/);
  await line(101.5,176,258.5,176);
  assert.match(await read(),/第 6 格。膜片位移 −1，线圈位移 −1/);
  await point(65,80,1);
  assert.match(await read(),/第 6 格。膜片位移 ＋1/);
  await point(65,80,0);
  assert.match(await read(),/驱动电流 −1/);
  await visit('chemistry.r893.011');
  await change(11);await push('元素与离子符号');await check();
  assert.match(await read(),/Na⁺/);
  await change(10);await check();
  assert.match(await read(),/Ne/);
  await visit('english.fltrp-wusi-six-upper-distinct-survey');
  await push('合读');await change(2);await push('受访同学');await change(7,1);
  assert.match(await read(),/Most respondents chose blue/);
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
    for(const [key,,reason,a,b] of bridges893){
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
  assert.equal(paths,246);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics893){
      const cls='.terra893',key=topic893Key;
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
    return {evidence:Object.keys(evidence893Labs).length,mechanism:Object.keys(mechanism893Labs).length,newLessons:topics893.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R893',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
