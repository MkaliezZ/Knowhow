// node tests/check_r894_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('physics.r894.record-01');await change(10,0);await change(5,1);await push('叠放起点');await shot(lab,'plane-mirror-pair');
  await visit('physics.r894.record-03');await change(6,0);await change(2,1);await push('叠加初始像');await shot(lab,'ray-meeting');
  await visit('physics.r894.record-04');await change(45,0);await change(15,1);await push('扣除容器');await shot(lab,'two-weighings');
  await visit('physics.r894.record-09');await push('10 N');await change(6.2,0);await push('偏高 0.2 N');await shot(lab,'force-gauge-bias');
  await visit('physics.r894.record-07');await push('桔槔');await change(-15,0);await change(6,1);await shot(lab,'pivot-bucket');
  await visit('physics.r894.record-05');await change(5,0);await push('理想无阻力');await change(3,1);await shot(lab,'cart-horizon');
  await visit('physics.r894.record-08');await change(3,0);await change(5,1);await push('各占百分之百');await shot(lab,'engine-inputs');
  await visit('physics.r894.record-12');await change(20,0);await change(2,1);await push('每天');await shot(lab,'daily-usage');
  await visit('physics.jiaoke8-upper-platform');await change(5,0);await push('乘客');await change(4,1);await shot(lab,'platform-frame');
  await visit('science.prepared-micrograph-current-vs-independent-motion');await change(85,0);await push('乙另向上');await push('锁定刻痕');await shot(lab,'micro-drift');
  await visit('science.cloud-movement-fixed-landmark');await change(14,0);await push('原地展宽');await push('右缘');await shot(lab,'cloud-margin');
  await visit('physics.distinguish-geostationary-observation-from-a-circular-path-around-earth');await change(120,0);await push('随地面转动');await push('完整圆周');await shot(lab,'spinning-ground');
  await visit('science.motion-mark-track-shape');await push('滚动');await change(9,0);await push('边缘');await shot(lab,'rim-trace');
  await visit('physics.sk8u-snapshot-gap');await change(4,0);await push('中途折返');await push('连续');await shot(lab,'turn-back');
  await visit('science.r852.006');await change(5,0);await push('弯线');await push('完整路径');await shot(lab,'between-dots');
  await visit('science.r852.005');await change(4,0);await push('绕行');await change(80,1);await shot(lab,'distance-sum');
  await visit('english.pep-nine-upper-distinct-correction-effective-time');await push('第二句');await push('Six');await push('标关键词');await change(6,0);await push('放大图示');await shot(lab,'revised-clock');
  await visit('english.pep-three-upper-art-plan');await push('第一句');await push('Blue');await push('自己找');await change(80,0);await push('放大图示');await shot(lab,'boat-paint');
  await visit('english.yilin-eight-upper-distinct-suggest-gerund');await push('上句');await change(2,0);await push('划出关键词');await change(100,1);await push('放大图示');await shot(lab,'suggest-action');
  await visit('english.yilin-eight-upper-distinct-panda-measure');await push('下句');await change(2,0);await push('原文');await change(80,1);await shot(lab,'nest-box');
  await visit('physics.resolve-a-mechanical-stopwatch-reading-from-both-dials');await change(6,0);await change(23,1);await shot(lab,'dial-stopwatch');
  await visit('physics.infer-horizontal-motion-from-a-flattened-return-ramp');await change(25,0);await change(5,1);await shot(lab,'incline-return');
  await visit('physics.explain-inertia-with-frame-and-contact-change');await change(1.9,0);await push('车体');await shot(lab,'inertia-window');
  await visit('physics.infer-resultant-from-straight-train-stages');await change(5,0);await change(70,1);await shot(lab,'train-net-force');
  await visit('physics.trace-wall-contacts-in-pause');await push('手');await push('岩石');await push('接触放大');await shot(lab,'rock-contact');
  await visit('physics.suke8-lower-collinear');await push('同一板');await change(4,0);await push('对中心的力臂');await shot(lab,'offset-pulls');
  await visit('physics.isolate-the-point-of-application-by-matched-door-pushes');await change(0.8,0);await change(6,1);await change(30,2);await shot(lab,'hinge-moment');
  await visit('science.r879.066');await change(2,0);await push('右边');await change(35,1);await shot(lab,'ring-weight');
  await visit('science.air-release-direction-tethered-model');await change(70,0);await push('向左');await push('完整');await shot(lab,'balloon-rail');
  await visit('science.elastic-force-returns-on-contact');await change(4,0);await push('两者');await shot(lab,'net-stretch');
  await visit('science.push-pull-shape-recovery');await push('卸载后');await push('乙');await push('受力时形状');await shot(lab,'after-release');
  await visit('physics.suke8-lower-static');await change(8,0);await push('临界图线');await shot(lab,'static-limit');
  await visit('biology.bnu-seven-lower-folio-116');await change(75,0);await push('肌肉');await push('直角参照');await shot(lab,'forearm-flex');
  await visit('biology.bnu-seven-lower-folio-122');await change(20,0);await push('软骨');await push('局部细看');await shot(lab,'articular-surface');
  await visit('biology.connect-bird-chest-support-and-muscle-to-wing-motion-by-reading-two-diagrams');await change(25,0);await push('动力');await push('骨架');await shot(lab,'wing-drive');
  await visit('science.r882.050');await change(84,0);await push('连接处');await shot(lab,'arthropod-hinge');
  await visit('biology.bnu-seven-lower-folio-100');await change(2,0);await push('结构');await change(60,1);await shot(lab,'retina-window');
  await visit('biology.bnu-seven-lower-folio-101');await change(1,0);await push('凸透镜');await change(-1,1);await shot(lab,'focal-shift');
  await visit('biology.bnu-seven-lower-folio-108');await push('凸透镜');await change(30,0);await push('两条叠合');await shot(lab,'screen-rays');
  await visit('biology.bnu-seven-lower-folio-103');await push('骨传声');await change(3,0);await change(60,1);await shot(lab,'cochlear-route');
  await visit('biology.bnu-seven-lower-folio-10');await change(4,0);await push('看消化腺');await push('局部结构');await shot(lab,'gland-branch');
  await visit('biology.bnu-seven-lower-folio-64');await change(3,0);await push('食物');await push('双路对照');await shot(lab,'throat-paths');
  await visit('biology.digestive-absorption-villi');await change(5,0);await change(35,1);await push('展开边长');await shot(lab,'unfolded-edge');
  await visit('biology.locate-stomach-wall-tissues-by-their-position-relative-to-the-lumen');await change(3,0);await change(5,1);await push('显示');await shot(lab,'stomach-layers');
  await visit('history.r894.001');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'jiahu-case');
  await visit('history.r894.002');await change(7,0);await push('较宽水路');await shot(lab,'flood-passage');
  await visit('history.r894.004');await push('丰水 10 份');await change(5,0);await change(1,1);await shot(lab,'dujiangyan-gates');
  await visit('history.r894.008');await change(210,0);await push('连上');await shot(lab,'water-bellows');
  await visit('history.r894.013');await change(3,0);await change(2,1);await shot(lab,'double-season');
  await visit('history.r894.014');await change(3,0);await push('中间两舱相通');await shot(lab,'ship-bulkhead');
  await visit('history.r894.015');await change(3,0);await push('只收金属钱');await shot(lab,'paper-payment');
  await visit('history.r894.016');await push('宋代');await push('岸边');await shot(lab,'shuomen-port');
  await visit('biology.cell-model-structure-position-check');await push('叶肉');await push('叶绿体');await push('内部结构');await push('内部示意');await change(115,0);await shot(lab,'chloroplast-window');
  await visit('biology.north-r358-nucleus-and-whole');await push('动物细胞');await push('细胞核');await push('内部结构');await push('内部示意');await change(110,0);await shot(lab,'nucleus-detail');
  await visit('biology.north-r358-wall-and-membrane');await push('鳞片叶内表皮');await push('细胞壁');await push('外缘');await push('内部示意');await change(105,0);await shot(lab,'membrane-contrast');
  await visit('biology.form-vs-common');await push('神经细胞');await push('细胞核');await change(2,0);await active.locator('.project-tools button').nth(8).click();await shot(lab,'cell-outlines');
  await visit('biology.pep7u-muscle-caption-scale');await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(3).click();await shot(lab,'arm-zoom');
  await visit('biology.match-a-macro-leaf-organ-image-with-a-micrograph-of-its-tissue');await push('栅栏组织');await change(6,0);await push('细胞');await shot(lab,'leaf-tissues');
  await visit('biology.cell-differentiation-function-evidence');await push('细胞分化');await change(3,0);await push('标出细胞核');await change(2,1);await shot(lab,'replacement-grid');
  await visit('biology.pep7u-count-per-daughter');await change(3,0);await change(4,1);await push('标着丝粒');await push('左半分配组');await shot(lab,'centromere-count');
  await visit('history.r894.019');await change(8,0);await push('双方协议');await push('未同意');await shot(lab,'tariff-record');
  await visit('history.r894.021');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'nantong-street');
  await visit('history.r894.026');await push('师生已到');await active.locator('.project-tools button').nth(2).click();await push('展开');await shot(lab,'campus-relocation');
  await visit('history.r894.027');await change(4,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await shot(lab,'rally-map');
  await visit('history.r894.028');await push('大桥');await change(8,0);await change(10,1);await shot(lab,'wuhan-bridge');
  await visit('history.r894.029');await change(2,0);await change(4,1);await push('整理完成');await shot(lab,'book-editions');
  await visit('history.r894.032');await change(4,0);await change(1.5,1);await shot(lab,'growth-benchmark');
  await visit('history.r894.035');await change(7,0);await change(3,1);await push('多年后');await shot(lab,'school-followup');
  await visit('history.r894.037');await change(3,0);await change(2,1);await change(3,2);await shot(lab,'lever-arms');
  await visit('history.r894.041');await push('多水 · 8 份');await change(3,0);await shot(lab,'terrace-outlet');
  await visit('history.r894.043');await change(135,0);await change(10,1);await change(6,2);await shot(lab,'ship-heading');
  await visit('history.r894.045');await push('蒸汽动力');await push('接通');await push('丙地');await shot(lab,'mill-siting');
  await visit('history.r894.046');await change(135,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await shot(lab,'generator-branch');
  await visit('history.r894.048');await push('有轨电车');await change(36,0);await shot(lab,'tram-crop');
  await visit('history.r894.052');await change(5,0);await change(12,1);await shot(lab,'freight-and-tax');
  await visit('history.r894.054');await change(2,0);await change(3,1);await shot(lab,'water-supply-deductions');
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
  await visit('physics.r894.record-01');
  await change(8);await change(5,1);
  await line(92,98,59,98);
  assert.match(await read(),/距镜面 11 厘米.*相隔 22 厘米/);
  await visit('biology.cell-model-structure-position-check');
  await push('叶肉');await push('内部结构');await push('细胞核');await push('内部示意');
  await point(140,40,4);
  assert.match(await read(),/叶绿体.*光合作用/);
  await point(278,71,0);
  assert.match(await read(),/放大窗 轮廓/);
  await point(50,87,0);
  assert.match(await read(),/细胞核.*遗传信息/);
  await point(87,40,5);
  assert.match(await read(),/线粒体.*呼吸作用/);
  await push('叶绿体');await push('动物细胞');await check();
  assert.match(await read(),/动物细胞没有细胞壁和叶绿体/);
  await visit('english.pep-nine-upper-distinct-correction-effective-time');
  await push('第二句');await push('Six');await change(6);
  await push('放大图示');await check();
  assert.match(await read(),/six/i);
  assert.equal(await savedProgress(),saved);

  const recovered=await p.evaluate(()=>{
    const d=studyData.find(t=>t.name==='physics');
    let lookups=0,answers=0;
    const get=q=>document.querySelector(q);
    const verify=(ok,s)=>{if(!ok)throw Error(s)};
    for(const [i,[parent,codes,used,raw]] of pairs894.entries()){
      const task=used||recoveredKey894(i),item=d.more[task];
      for(const n of codes){
        const key='physics/moe-physics-2025/'+n;
        history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',subject:'物理',q:key,grade:item.grade}));
        dispatchEvent(new PopStateEvent('popstate'));
        const row=[...document.querySelectorAll('.source-row')].find(el=>el.querySelector('small').textContent===key);
        verify(row,'Lookup '+key);
        const picker=row.querySelector('select');
        if(picker){
          verify(![...picker.options].some(o=>o.value===parent),key+' old pair');
          picker.value=task;
          verify(picker.value===task&&picker.selectedOptions[0].textContent.includes('两题'),'Pick '+key);
          picker.dispatchEvent(new Event('change',{bubbles:true}));
        }
        row.querySelector('.study-primary').click();
        verify(get('.mini-quiz')?.dataset.question===item.pair[0].id,'First question '+key);
        verify(get('.lesson-rule .topic-lab .topic-result')?.textContent?.trim(),'Activity '+key);
        if(n===27||n===75){
          verify(item.card===(n===27?'物理/平面镜成像':'物理/透镜成像'),'Owner '+key);
          verify(item.book[1].includes(n===27?'103页':'122页'),'Textbook '+key);
        }
        lookups++;
      }
      for(const [j,q]of item.pair.entries()){
        history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course:item.card,example:task,step:j}));
        dispatchEvent(new PopStateEvent('popstate'));
        const quiz=get('.mini-quiz');
        verify(quiz?.dataset.question===q.id,'Practice '+q.id);
        quiz.querySelectorAll('.option-row')[q.answer.charCodeAt(0)-65].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        verify(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.feedback),'Answer '+q.id);
        verify(document.documentElement.scrollWidth<=innerWidth+1,'View '+q.id);
        answers++;
      }
    }
    return {lookups,answers};
  });
  assert.deepEqual(recovered,{lookups:15,answers:24});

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
    for(const [key,,reason,a,b] of bridges894){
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
  assert.equal(paths,368);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics894){
      const cls='.terra894',key=topic894Key;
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
    return {passage:Object.keys(passage894Labs).length,explorer:Object.keys(explorer894Labs).length,recordlabs:Object.keys(recordLabs894).length,newLessons:topics894.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R894',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
