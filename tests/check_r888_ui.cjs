// node tests/check_r888_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('civics.saihanba-restoration');await change(50,0);await push('治理之后');await shot(lab,'saihanba-screen');
  await visit('civics.cliff-village-stages');await change(48,0);await push('部分搬迁');await shot(lab,'cliff-route');
  await visit('civics.shenzhen-open-pilot');await change(63,0);await push('后续变化');await shot(lab,'coastal-city');
  await visit('civics.solar-terms-seasonal-knowledge');await change(2,0);await push('较暖地区');await shot(lab,'season-journals');
  await visit('civics.space-record-and-hope');await change(50,0);await push('任务实录');await push('实际成果');await shot(lab,'space-log');
  await visit('civics.read-presidential-election-flow-with-nomination-and-election-distinct');await change(3,0);await push('第二项');await shot(lab,'ballot-steps');
  await visit('civics.constitution-text-history');await push('努力建设');await push('发展任务');await push('对照');await shot(lab,'preamble-notes');
  await visit('civics.pep-eight-upper-morality-law');await push('法律文本');await push('法定要求');await push('并排对读');await shot(lab,'rule-sources');
  await visit('civics.family-conflict-viewpoints');await push('家人久等');await push('担心等候');await push('带上说明');await shot(lab,'family-timeline');
  await visit('civics.match-a-transaction-record-to-its-specific-object-and-time');await push('乙单 14 时 12 元');await push('乙单沟通记录');await push('对方说明');await shot(lab,'transaction-notes');
  await visit('civics.sustain-effort-by-adjusting-practice');await change(2,0);await change(5,1);await push('注明方法');await shot(lab,'method-rounds');
  await visit('civics.peace-by-conversation');await push('双方提出方案');await push('试排新时间');await push('带上说明');await shot(lab,'time-agreement');
  await visit('english.jieli5b-lex-check-whether-farm-names-a-place-or-far-describes-its-distance');await push('距离');await change(1,0);await push('对读');await push('当前词句');await shot(lab,'far-farm');
  await visit('english.renai8l-disambiguate-a-third-person-verb-from-a-plural-noun-after-conversion');await push('礼物');await change(2,0);await push('对读');await push('示范句');await shot(lab,'presents-positions');
  await visit('english.fltrp-wusi-six-lower-distinct-word-family');await push('活动名称');await change(1,0);await push('对读');await push('示范句');await shot(lab,'agent-action');
  await visit('english.sh8-help-check-which-person-performs-the-infinitive-and-when-let-needs-no-to');await push('要求对方做');await change(2,0);await push('对读');await push('当前词句');await shot(lab,'request-permission');
  await visit('english.beijing-six-lower-number-fixed-panels-as-the-command-requires');await change(3,0);await change(2,1);await push('找衔接');await shot(lab,'tree-numbering');
  await visit('english.fltrp-seven-upper-distinct-task-split');await change(2,0);await change(2,1);await push('找衔接');await shot(lab,'study-steps');
  await visit('english.jieli4-reference-go-to-an-alphabet-heading-before-comparing-word-spelling');await push('线索乙');await change(2,0);await push('打开释义');await shot(lab,'pear-dictionary');
  await visit('english.sh8-appendix-select-refuse-remind-or-require-by-context');await push('线索甲');await change(2,0);await push('对照线索');await shot(lab,'refuse-lookup');
  await visit('english.ljpep-eight-upper-distinct-summary-selection');await change(2,0);await push('拿开');await push('A patch helped it float.');await shot(lab,'patched-boat');
  await visit('english.biography-select-turning-point-and-contribution-evidence');await change(2,0);await push('盖第一格');await push('She made a desk.');await shot(lab,'biography-desk');
  await visit('english.sh9-great-write-an-english-profile-milestone-and-its-documented-continuing-impact');await change(3,0);await push('The bridge is still used.');await push('标出线索');await shot(lab,'bridge-biography');
  await visit('english.fltrp-wusi-nine-distinct-advice-heading');await push('Before and after a lesson');await push('全文');await push('标出依据');await shot(lab,'before-after-advice');
  await visit('english.sh8-appendix-present-passive-procedure-and-agent-credit');await push('the map');await change(4,0);await push('by Asha');await shot(lab,'map-passive');
  await visit('english.bnu-nine-upper-recognise-a-noun-and-a-verb-without-a-suffix-change');await change(5,0);await push('演奏动作');await push('drum');await shot(lab,'drum-role');
  await visit('english.beijing-four-lower-compare-the-two-sounds-of-th-in-known-words');await change(0,0);await push('A · three');await push('音标');await shot(lab,'th-scale');
  await visit('english.beijing-three-lower-carry-short-a-across-endings');await change(2,0);await push('A 和 B 都相同');await push('音标');await shot(lab,'bag-sound');
  await visit('english.bj-three-lower-find-the-third-place-cutoff-in-a-weekend-poll');await change(3,0);await push('Running');await push('序数');await shot(lab,'running-cutoff');
  await visit('english.jieli6a-separate-announcement-order-from-running-rank');await change(1,0);await push('First.');await push('序数');await shot(lab,'race-broadcast');
  await visit('english.bnu-nine-upper-choose-where-or-which-by-the-gap-after-a-place');await push('参观对象');await change(2,0);await push('看结构');await shot(lab,'place-gap');
  await visit('english.jieli5b-lex-choose-learn-for-gaining-a-skill-and-know-for-information-already-held');await push('已经会游');await change(2,0);await push('看结构');await shot(lab,'swimming-stage');
  await visit('science.r888.024');await change(60,0);await push('带内');await shot(lab,'asteroid-belt');
  await visit('science.r888.023');await change(3,0);await change(4,1);await push('放大');await shot(lab,'resolve-dots');
  await visit('science.r888.016');await change(3,0);await change(135,1);await shot(lab,'shadow-compass');
  await visit('science.r888.015');await change(2,0);await push('与上弦相同');await shot(lab,'string-comparison');
  await visit('science.r888.007');await change(4,0);await push('底面');await shot(lab,'snail-foot');
  await visit('science.r888.011');await change(2,0);await push('姜');await shot(lab,'rhizome-bud');
  await visit('science.r888.012');await change(3,0);await push('一起动');await shot(lab,'oscillating-fan');
  await visit('science.r888.013');await change(1,0);await push('显示来源');await shot(lab,'seedling-album');
  await visit('science.r888.018');await change(4,0);await push('隔热');await change(6,1);await shot(lab,'insulation-ice');
  await visit('science.r888.020');await change(30,0);await change(4,1);await shot(lab,'ramp-pull');
  await visit('science.r888.017');await change(2,0);await push('随着水面');await shot(lab,'rust-mark');
  await visit('science.r888.021');await change(3,0);await change(5,1);await push('看动作');await shot(lab,'lamp-threshold');
  await visit('science.r888.001');await change(3,0);await change(4,1);await shot(lab,'coaster-margin');
  await visit('science.r888.004');await change(2,0);await change(3,1);await shot(lab,'partition-gap');
  await visit('science.r888.010');await change(2,0);await push('三角柱');await shot(lab,'folded-seam');
  await visit('science.r888.009');await change(4,0);await push('方片');await shot(lab,'restore-paper');
  await visit('science.r888.025');await change(2,0);await push('合并投影');await shot(lab,'layer-projection');
  await visit('science.r888.026');await change(5,0);await push('放射线');await shot(lab,'ruler-illusion');
  await visit('science.r888.027');await change(375,0);await push('千米');await shot(lab,'travel-sunlight');
  await visit('science.r888.028');await push('10万光年');await push('所占百分比');await shot(lab,'lightyear-span');
  await visit('science.r888.029');await change(3,0);await change(4,1);await shot(lab,'screen-angle');
  await visit('science.r888.030');await change(400,0);await change(2,1);await shot(lab,'radio-aperture');
  await visit('science.r888.032');await change(4,0);await push('金属箔');await shot(lab,'wire-sheet');
  await visit('science.r888.034');await change(3,0);await change(4,1);await shot(lab,'rust-gap');
  await visit('science.r888.031');await push('白色');await push('微溶');await shot(lab,'two-properties');
  await visit('science.r888.033');await push('铁铜零件');await change(3,0);await shot(lab,'alloy-pieces');
  await visit('science.r888.035');await change(2,0);await push('加石子');await shot(lab,'aggregate-cut');
  await visit('science.r888.036');await change(3,0);await change(4,1);await shot(lab,'fabric-criteria');
  await visit('science.r888.038');await push('味蕾');await shot(lab,'taste-window');
  await visit('science.r888.040');await change(55,0);await push('暖冷');await shot(lab,'cup-heat-scale');
  await visit('science.r888.039');await change(2,0);await change(5,1);await shot(lab,'pigment-overlap');
  await visit('science.r888.037');await change(4,0);await push('下降');await shot(lab,'greenhouse-traces');
  await visit('science.r888.041');await push('紫外线');await push('含荧光材料');await shot(lab,'glowing-star');
  await visit('science.r888.042');await change(5,0);await push('另有气泡');await shot(lab,'oxygen-dissolved');
  await visit('science.r888.044');await change(1.12,0);await push('乙');await shot(lab,'liquid-reference');
  await visit('science.r888.047');await push('难溶固体');await push('均为溶液');await shot(lab,'state-mark');
  await visit('science.r888.045');await change(6,0);await change(4,1);await shot(lab,'water-reuse');
  await visit('science.r888.050');await change(4,0);await change(6,1);await push('糖类');await shot(lab,'nutrient-mass');
  await visit('science.r888.046');await change(30,0);await shot(lab,'minor-fraction');
  await visit('science.r888.052');await change(5,0);await shot(lab,'pulse-trace');
  await visit('science.r888.048');await change(60,0);await shot(lab,'turn-moment');
  await visit('science.r888.049');await change(150,0);await push('半环换向');await shot(lab,'split-ring-coil');
  await visit('science.r888.051');await change(2,0);await push('显微局部');await shot(lab,'capillary-bridge');
  await visit('science.r888.043');await push('乙');await push('液体 B');await shot(lab,'stain-record');
  await visit('science.r888.053');await push('铵根');await push('碳酸根');await shot(lab,'salt-pairs');
  await visit('science.r888.054');await push('叠放');await push('碳酸钠');await shot(lab,'solution-labels');
  await visit('science.r888.055');await change(5,0);await push('体系');await shot(lab,'heat-boundary');
  await visit('science.r888.056');await change(3,0);await push('持续');await shot(lab,'bird-cycle');
  await visit('science.r888.057');await change(4,0);await push('二');await shot(lab,'nerve-fascicle');
  await visit('science.r888.058');await push('已形成联系');await push('铃声');await shot(lab,'learning-response');
  await visit('science.r888.059');await change(300,0);await push('肌肉');await shot(lab,'heat-sources');
  await visit('science.r888.060');await change(38,0);await push('存在');await shot(lab,'skin-heat-flow');
  await visit('science.r888.061');await push('农田');await push('合并');await shot(lab,'land-use-layers');
  await visit('science.r888.062');await push('食草昆虫');await change(2,0);await shot(lab,'bird-levels');
  await visit('science.r888.063');await change(3,0);await push('两处与空气');await shot(lab,'carbon-boundary');
  await visit('science.r888.064');await change(4,0);await push('较强');await shot(lab,'recovery-curve');
  await visit('science.r888.065');await change(30,0);await change(50,1);await shot(lab,'carbon-intensity');
  await visit('science.r888.066');await change(4,0);await push('都画');await shot(lab,'cloud-centre');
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
  await visit('civics.saihanba-restoration');
  assert.match(await read(),/分屏位置 50%/);
  await line(180,96,270,96);
  await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .topic-result')?.textContent.includes('分屏位置 75%'),null,{timeout:8000});
  await push('植被退化');
  assert.match(await read(),/早期资料描述植被退化/);
  await visit('english.beijing-six-lower-number-fixed-panels-as-the-command-requires');
  await change(3);await change(2,1);await push('找衔接');await check();
  assert.match(await read(),/三步顺序正确/);
  await visit('english.sh8-appendix-present-passive-procedure-and-agent-credit');
  await push('the map');await change(4);await push('by Asha');await check();
  assert.match(await read(),/对应正确/);
  assert.equal(await savedProgress(),saved);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics888){
      const cls='.terra888',key=topic888Key;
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
    return {civicmore:Object.keys(civicMore888Labs).length,reading:Object.keys(reading888Labs).length,pages:Object.keys(pages888Labs).length,newLessons:topics888.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R888',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
