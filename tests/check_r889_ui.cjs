// node tests/check_r889_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('physics.suke9-lower-network');await change(1,0);await push('甲站');await shot(lab,'mobile-handover');
  await visit('physics.separate-the-audio-frequency-from-the-radio-carrier-frequency');await push('广播乙');await push('载波');await shot(lab,'broadcast-carrier');
  await visit('physics.trace-an-open-path-and-an-unwanted-bypass-in-a-low-voltage-circuit');await push('旁路');await push('接触');await shot(lab,'lamp-bypass');
  await visit('physics.suke9-upper-storage-charge');await push('放电');await push('去向');await change(80,0);await shot(lab,'battery-direction');
  await visit('physics.distinguish-a-segment-average-speed-from-a-speed-at-one-moment');await change(30,0);await push('后半时段');await shot(lab,'speed-segment');
  await visit('physics.jiaoke8-upper-travel-time');await change(3,0);await push('水');await shot(lab,'light-path-compare');
  await visit('physics.compare-energy-pathways-in-a-model-water-turbine-or-generator');await push('水轮');await push('转换');await change(80,0);await shot(lab,'waterwheel-transfer');
  await visit('physics.suke9-lower-power-route');await push('乙地接收');await change(486,0);await shot(lab,'grid-readings');
  await visit('science.sort-and-check-fossil-model-bones');await active.locator('.project-tools button').nth(1).click();await push('对齐');await active.locator('.project-tools button').nth(6).click();await shot(lab,'fossil-fit');
  await visit('science.ant-body-model-and-senses');await push('胸');await push('装上三对足');await shot(lab,'ant-thorax');
  await visit('biology.suke-r354-beetle-spots-and-background');await push('瓢虫甲');await push('色斑颜色');await shot(lab,'ladybird-spots');
  await visit('science.r841.007');await push('猛犸象示意');await push('长牙弯曲');await shot(lab,'tusk-curves');
  await visit('biology.r835.029');await change(2,0);await push('局部');await shot(lab,'hormone-map');
  await visit('science.lungs-to-blood-to-tissues-route');await change(4,0);await push('局部');await shot(lab,'oxygen-journey');
  await visit('science.junior-reflex-signal-path');await change(3,0);await push('局部');await shot(lab,'neural-direction');
  await visit('biology.suke-r356-two-nestlings');await push('雏鸽');await push('出壳时');await shot(lab,'hatchling-contrast');
  await visit('biology.separate-late-germination-from-confirmed-seed-death-in-a-cohort');await push('第二年');await push('已萌发');await shot(lab,'sprouting-ledger');
  await visit('science.r835.097');await change(4,0);await push('浅色');await shot(lab,'collector-test');
  await visit('science.r835.027');await change(15,0);await push('视运动');await shot(lab,'apparent-sun-track');
  await visit('science.instrument-design-plan-and-sketch');await change(10,0);await push('验证');await shot(lab,'design-length');
  await visit('chemistry.test-base-classification-with-an-alkaline-salt-counterexample');await push('Na₂CO₃');await push('水中记录');await shot(lab,'carbonate-record');
  await visit('science.r835.104');await push('记录乙');await push('来源');await shot(lab,'surface-residue');
  await visit('chemistry.hujiao-nine-upper-folio-45');await push('O · H₂O');await push('乙含 C、O');await shot(lab,'product-elements');
  await visit('biology.light-comparison-material');await push('无光');await push('有');await shot(lab,'illumination-pair');
  await visit('math.account-for-transient-capacity-when-loading-and-unloading-order-varies');await push('先装再卸');await push('中途');await change(14,0);await shot(lab,'freight-peak');
  await visit('math.follow-signed-calculation-loop-until-strict-cutoff');await change(1,0);await change(5,1);await push('大于');await shot(lab,'loop-threshold');
  await visit('math.reverse-number-trick');await change(6,0);await push('倒推');await change(2,1);await shot(lab,'number-inverse');
  await visit('math.calculator-clear-check-estimate-input');await push('改正输入');await change(8000,0);await push('按等号');await shot(lab,'calculator-check');
  await visit('math.recognize-a-quadratic-equation-after-collecting-terms');await change(1,0);await change(0,1);await shot(lab,'quadratic-cancel');
  await visit('math.determine-missing-coefficient-or-constant-for-a-perfect-square');await push('减 5');await push('负五');await change(-30,0);await shot(lab,'signed-square-parts');
  await visit('math.factor-nested-differences-of-squares-and-retain-stopping-domain');await change(2,0);await change(4,1);await shot(lab,'factor-twice');
  await visit('math.factor-monic-quadratic-by-pairing-integer-sum-and-product');await change(2,0);await change(5,1);await shot(lab,'sum-product-tiles');
  await visit('math.system-common-solution-verify-every-row');await change(4,0);await change(4,1);await shot(lab,'pair-intersection');
  await visit('math.system-check-model-solution-against-original-constraints');await change(7.5,0);await push('箱数');await shot(lab,'whole-boxes');
  await visit('math.bnu-eight-lower-fraction-review');await push('a(a＋1)');await change(3,0);await shot(lab,'factor-cancel');
  await visit('math.trace-a-function-defined-by-rational-and-irrational-inputs');await change(4,0);await push('给有理数加连线');await shot(lab,'function-exits');
  await visit('math.compare-item-prices-across-shops-before-adding-when-split-purchases-are-allowed');await change(2,0);await push('标总价');await push('可分店');await push('本和笔');await shot(lab,'shop-matrix');
  await visit('math.compare-two-item-shopping-bundles-under-an-exact-budget');await change(9,0);await push('笔袋');await push('0 元');await shot(lab,'glue-budget');
  await visit('math.pep3a-factor-table');await change(50,0);await change(6,1);await push('乙');await push('积');await shot(lab,'carton-products');
  await visit('math.optimize-a-digit-card-number-under-a-rounded-target');await change(100,0);await push('约 8 万');await push('只看符合');await push('最大');await shot(lab,'rounding-cards');
  await visit('math.twin-clock-angle-type');await change(2,0);await change(0,1);await push('后半天');await shot(lab,'dial-comparison');
  await visit('math.distinguish-a-fixed-day-of-month-from-a-fixed-number-of-days-between-events');await change(30,0);await change(1,1);await push('平年 2 月');await shot(lab,'calendar-intervals');
  await visit('math.pep2b-progress-check');await change(1,0);await change(1,1);await push('周五');await push('看记录');await shot(lab,'running-notes');
  await visit('math.round-decimal-quotient-for-purpose');await change(854,0);await change(5200,1);await push('全部装下');await shot(lab,'bottle-rounding');
  await visit('math.distinguish-a-recorded-pythagorean-example-from-a-general-proposition-and-proof');await change(3,0);await change(4,1);await push('拼图推理');await shot(lab,'proof-square');
  await visit('math.bnu-eight-upper-proof-review');await change(75,0);await push('给出平行');await shot(lab,'corresponding-angles');
  await visit('math.scale-cancels-in-area-share');await change(12,0);await change(3,1);await shot(lab,'campus-scale');
  await visit('math.rebuild-proportion-from-products');await change(12,0);await change(6,1);await push('原位置');await shot(lab,'proportion-panels');
  await visit('math.separate-a-zero-category-from-an-unrecorded-day-before-counting-weather');await push('漏记');await change(5,0);await shot(lab,'missing-weather');
  await visit('math.compare-estimates-from-consistent-units-and-windows');await change(95,0);await push('当天');await push('同一班');await shot(lab,'water-period');
  await visit('math.separate-a-fixed-reference-threshold-from-a-sample-quantile');await change(49,0);await push('各组中位数');await shot(lab,'median-threshold');
  await visit('math.test-if-two-separate-counts-determine-a-joint-category');await change(3,0);await push('打开交叉表');await shot(lab,'shoe-cross-table');
  await visit('geography.r889.001');await change(60,0);await push('火星');await shot(lab,'planet-separation');
  await visit('geography.r889.008');await change(23.5,0);await push('北半球夏至');await shot(lab,'axial-limits');
  await visit('geography.r889.003');await change(9,0);await change(55,1);await shot(lab,'rotation-parallels');
  await visit('geography.r889.007');await change(35,0);await change(15,1);await shot(lab,'beam-footprint');
  await visit('geography.r889.009');await change(2,0);await push('三线连缀');await shot(lab,'seabed-transects');
  await visit('geography.r889.010');await change(260,0);await change(350,1);await push('100 米');await shot(lab,'altitude-bands');
  await visit('geography.r889.011');await change(8,0);await change(150,1);await shot(lab,'rainfall-opening');
  await visit('geography.r889.012');await change(6,0);await change(3,1);await shot(lab,'infiltration-layers');
  await visit('geography.r889.013');await change(2,0);await change(1,1);await push('合并覆盖');await shot(lab,'canopy-union');
  await visit('geography.r889.014');await change(5,0);await push('两个月');await shot(lab,'bloom-relay');
  await visit('geography.r889.015');await change(4,0);await push('绕好望角');await push('运河段');await shot(lab,'gulf-detour');
  await visit('geography.r889.017');await change(5,0);await push('保留一格林带');await shot(lab,'forest-passage');
  await visit('geography.r889.020');await change(1750,0);await push('共用刻度');await shot(lab,'peak-scale');
  await visit('geography.r889.021');await change(4,0);await push('剖面');await shot(lab,'levee-crossing');
  await visit('geography.r889.023');await change(150,0);await push('分出一半');await shot(lab,'flow-diversion');
  await visit('geography.r889.022');await change(4,0);await change(3,1);await shot(lab,'sediment-second');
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
  await visit('physics.suke9-lower-network');
  assert.match(await read(),/甲手机由甲站接入/);
  await line(76,112,223,112);
  await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .topic-result')?.textContent.includes('甲手机由乙站接入'),null,{timeout:8000});
  await point(260,88);
  assert.match(await read(),/当前查看乙站/);
  await visit('science.sort-and-check-fossil-model-bones');
  await push('方向相反');
  assert.match(await read(),/粗细端未对齐/);
  await push('对齐');
  await check();
  assert.match(await read(),/连接关系/);
  await check();
  assert.match(await read(),/轮廓与关节对接/);
  await visit('math.account-for-transient-capacity-when-loading-and-unloading-order-varies');
  assert.match(await read(),/全程都能容纳/);
  await push('先装再卸');
  assert.match(await read(),/当前超出 3 箱/);
  await change(17);
  assert.match(await read(),/全程都能容纳/);
  await visit('math.follow-signed-calculation-loop-until-strict-cutoff');
  assert.match(await read(),/1 → 5 → 13/);
  await push('大于或等于');
  assert.match(await read(),/第 1 轮停止/);
  assert.equal(await savedProgress(),saved);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics889){
      const cls='.terra889',key=topic889Key;
      const id=key(n),t=[...studyData,...humanities,...extendedCourses].find(d=>d.more[id]).more[id];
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
    return {nature:Object.keys(nature889Labs).length,math:Object.keys(math889Labs).length,newLessons:topics889.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R889',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
