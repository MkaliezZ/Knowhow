// node tests/check_r896_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('biology.r896.record-03');await push('属');await change(7,0);await shot(lab,'shared-taxon');
  await visit('biology.r896.record-21');await push('感受');await change(6,0);await shot(lab,'week-log-view');
  await visit('biology.r896.record-28');await push('胰岛');await push('胰岛素');await shot(lab,'gland-signal');
  await visit('biology.r896.record-32');await change(3,0);await push('叠放');await shot(lab,'time-evidence-line');
  await visit('biology.r896.record-33');await change(25,0);await change(15,1);await push('百分比');await shot(lab,'survey-denominators');
  await visit('biology.r896.record-35');await push('球场西');await push('加场地');await shot(lab,'campus-location');
  await visit('biology.r896.record-36');await push('早期移动');await push('示意放大');await shot(lab,'early-stage-path');
  await visit('biology.r896.record-37');await push('鸟');await push('两份对照');await shot(lab,'egg-record-pair');
  await visit('english.match-a-household-tool-to-the-chore-listed-in-its-description');await push('这台洗什么');await push('第一句');await push('dishes');await push('近处');await check();await shot(lab,'chores-near-far');
  await visit('english.read-overlapping-wildlife-threat-counts-with-a-dated-source');await push('两类重叠');await push('第二句');await push('3 birds');await change(3,0);await check();await shot(lab,'bird-risk-tags');
  await visit('english.beijing-four-upper-compare-utensil-descriptions');await push('fork');await push('第二句');await push('left');await push('左侧');await check();await shot(lab,'meal-left-right');
  await visit('english.read-a-countdown-against-a-deadline');await push('当前时间');await push('第一句');await push('2:45');await change(5,0);await check();await shot(lab,'countdown-clue');
  await visit('english.beijing-six-lower-distinguish-a-campaigns-purpose-from-the-action-proposed');await push('已有记录');await push('第二句');await push('30 cups reused');await change(5,0);await check();await shot(lab,'cup-reuse-text');
  await visit('english.fj6b-visit-p53');await push('12:00');await push('第二句');await push('Mr Wu');await push('正午');await check();await shot(lab,'visit-noon');
  await visit('english.sports-result-report-shared-place-and-respect');await push('赛后行为');await push('第二句');await push('helped a rival');await push('赛后');await check();await shot(lab,'swim-report');
  await visit('english.pair-neighbour-interview-place-duty-view-and-source');await push('Jo 的工作');await push('第一句');await push('teach');await push('看 Jo');await check();await shot(lab,'neighbour-interview');
  await visit('english.yilin-seven-lower-distinct-street-map');await push('银行对面');await push('第二句');await push('café');await push('图中 银行对面');await check();await shot(lab,'street-facing');
  await visit('english.fltrp-eight-lower-distinct-water-logic');await push('输水方式');await push('第二句');await push('underground');await change(70,0);await check();await shot(lab,'karez-flow');
  await visit('english.sh8-heritage-preserve-what-an-art-show-offers-and-what-has-actually-been-given');await push('已捐赠');await push('第二句');await push('two paintings');await push('已捐出');await check();await shot(lab,'donated-painting');
  await visit('english.yilin-eight-upper-distinct-fraction-whole');await push('water');await push('第二句');await push('20%');await change(20,0);await check();await shot(lab,'park-share');
  await visit('english.yilin-eight-upper-distinct-seasonal-coverage');await push('snow 覆盖');await push('第一句');await push('roof');await change(80,0);await check();await shot(lab,'snow-on-the-roof');
  await visit('english.fltrp-nine-upper-distinct-plastic-fate');await push('长期情况');await push('第二句');await push('may remain');await change(70,0);await check();await shot(lab,'plastic-over-time');
  await visit('english.lujiao-pep-wusi-nine-whole-distinct-pollution');await push('进入途径');await push('第二句');await push('drains');await change(50,0);await check();await shot(lab,'storm-drain-clue');
  await visit('english.read-english-compound-names-alongside-chemical-formulas');await push('carbon dioxide');await push('第二句');await push('CO₂');await push('二氧化碳');await check();await shot(lab,'molecule-name-match');
  await visit('biology.invertebrate-symmetry-body-plan-comparison');await push('涡虫背面');await change(0,0);await push('标出口的位置');await shot(lab,'planarian-mirror');
  await visit('biology.locust-structure-questions');await push('胸');await push('全部');await change(20,0);await shot(lab,'locust-leg-view');
  await visit('biology.fish-gill-current-gas-exchange');await change(70,0);await push('氧气');await push('贴近血管');await shot(lab,'gill-closeup');
  await visit('biology.use-both-eye-position-and-resting-side-to-read-a-flatfish-picture');await push('朝上的一侧');await change(15,0);await push('眼位');await shot(lab,'flatfish-eyes');
  await visit('biology.mammal-dentition-and-feeding-evidence');await push('狼');await push('犬齿');await push('分工');await shot(lab,'wolf-canines');
  await visit('biology.match-a-birds-wing-outline-and-tail-to-functions-in-a-labelled-diagram');await push('尾羽');await change(20,0);await change(100,1);await shot(lab,'tail-feather-turn');
  await visit('biology.bird-egg-shell-membranes-nutrient-positions');await push('胚盘');await push('作用');await push('剖面');await shot(lab,'egg-interior');
  await visit('biology.metamorphosis-complete-incomplete-stage-evidence');await change(3,0);await push('连续');await push('家蚕');await shot(lab,'paired-insect-stages');
  await visit('biology.bacterial-nucleoid-and-cell-structure');await push('酵母菌');await push('细胞核');await shot(lab,'yeast-boundary');
  await visit('biology.bnu-seven-lower-folio-77');await push('内层');await push('原图');await shot(lab,'kidney-inside');
  await visit('biology.model-part-boundary');await change(8,0);await push('底膜');await shot(lab,'lung-bell-model');
  await visit('biology.human-structure-model-flow-validation');await push('反向');await push('有瓣');await change(6,0);await shot(lab,'valve-backflow');
  await visit('biology.chromosome-dna-gene-nested-map');await change(6,0);await push('标记片段');await shot(lab,'chromosome-window');
  await visit('biology.allele-one-from-each-parent-trace');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await push('子代');await shot(lab,'parent-symbols');
  await visit('biology.graft-rootstock-scion-function-lineage');await push('接穗');await push('另有新梢记录');await shot(lab,'scion-source');
  await visit('biology.compare-body-temperature-with-environment-in-the-same-observation-windows');await change(4,0);await push('个体甲');await push('极差');await shot(lab,'temperature-trace');
  await visit('science.r896.001');await change(4,0);await push('侧面');await shot(lab,'block-side-view');
  await visit('science.r896.003');await change(8,0);await push('左边');await shot(lab,'cover-hinge');
  await visit('science.r896.005');await change(5,0);await push('朝外');await shot(lab,'roller-lint');
  await visit('science.r896.006');await change(2,0);await change(1,1);await shot(lab,'rotated-signpost');
  await visit('science.r896.008');await change(8,0);await change(2,1);await shot(lab,'drops-remaining');
  await visit('science.r896.009');await change(2,0);await change(3,1);await shot(lab,'river-reach');
  await visit('science.r896.011');await change(4,0);await push('两边一起');await shot(lab,'cushion-press');
  await visit('science.r896.012');await change(3,0);await change(5,1);await shot(lab,'boat-wave-height');
  await visit('biology.selection-pressure-changing-environment');await change(2,0);await change(3,1);await change(4,2);await push('交换优势');await shot(lab,'trait-ratio-change');
  await visit('biology.jishao-r357-survival-and-offspring');await change(7,0);await change(4,1);await change(3,2);await push('留下的后代');await shot(lab,'offspring-count');
  await visit('biology.ecobottle-time-series-and-failure-revision');await change(6,0);await push('乙');await change(4,1);await shot(lab,'bottle-baseline');
  await visit('biology.fossil-superposition-relative-timeline');await push('中层');await push('连续露出');await shot(lab,'fossil-position');
  await visit('physics.distinguish-orbit-and-no-attraction');await change(45,0);await push('运动方向');await change(65,1);await shot(lab,'orbital-vectors');
  await visit('physics.suke9-lower-moon');await change(60,0);await push('中继');await change(70,1);await shot(lab,'lunar-relay-path');
  await visit('physics.suke8-lower-starchart');await change(2,0);await change(-20,1);await push('叠加');await push('第二幅');await shot(lab,'star-alignment');
  await visit('physics.eight-lower-track-equal-turns-but-different-rim-travel-with-a-wheel-and-axle');await change(270,0);await change(7,1);await push('弧长');await shot(lab,'coaxial-arcs');
  await visit('physics.read-an-infrared-image-colour-as-a-code-for-a-reported-temperature');await change(4,0);await push('红外编码');await shot(lab,'heat-map-cell');
  await visit('physics.trace-light-from-a-source-via-a-nonluminous-object-to-the-eye-and-locate-an-obstruction');await push('发光');await push('畅通');await change(85,0);await shot(lab,'reflected-light-path');
  await visit('physics.distinguish-which-colours-are-transmitted-by-a-filter-and-reflected-by-a-surface');await push('滤片');await push('绿');await change(90,0);await shot(lab,'filter-and-screen');
  await visit('physics.check-whether-a-fiber-bundle-preserves-the-order-of-image-points');await push('首尾对调');await change(2,0);await change(90,1);await shot(lab,'fibre-order');
  await visit('science.r896.018');await push('发光二极管');await push('方向甲');await push('闭合');await shot(lab,'diode-polarity');
  await visit('science.r896.022');await change(3,0);await change(11,1);await shot(lab,'sag-and-span');
  await visit('science.r896.023');await change(5,0);await change(4,1);await change(9,2);await push('少一格');await shot(lab,'valley-height');
  await visit('science.r896.024');await push('太阳能板');await push('充足');await push('耗尽');await change(4,0);await shot(lab,'cart-two-sources');
  await visit('physics.eight-lower-read-two-way-flow-and-net-storage-in-pumped-hydro-diagrams');await change(6,0);await change(2,1);await push('抽向高处');await change(70,2);await shot(lab,'hydro-return');
  await visit('physics.convert-electricity-meter-revolutions-with-its-revolutions-per-kilowatt-hour-constant');await change(1200,0);await push('1600 次/kWh');await shot(lab,'meter-revolutions');
  await visit('physics.compare-covered-and-uncovered-water-loss-using-a-fair-condensation-and-return-model');await change(36,0);await change(80,1);await change(70,2);await shot(lab,'condensed-return');
  await visit('physics.identify-the-water-vapour-route-in-a-diagram-with-distinct-source-and-collected-water');await change(30,0);await change(75,1);await change(90,2);await shot(lab,'collected-vapour');
  await visit('physics.measure-coin-diameter-and-circumference-with-contact-or-rolling');await change(2.5,0);await change(1,1);await shot(lab,'coin-roll-distance');
  await visit('physics.read-a-concave-meniscus-at-eye-level-and-correctly-subtract-cylinder-positions');await change(0,0);await change(14,1);await shot(lab,'cylinder-eye-line');
  await visit('physics.reason-about-flow-speed-and-pressure-under-comparable-conditions');await change(1.5,0);await change(3,1);await change(60,2);await shot(lab,'flow-section-ratio');
  await visit('physics.use-a-noncombustion-model-to-test-how-gas-motion-drives-an-output');await change(40,0);await change(105,1);await shot(lab,'gas-piston-shift');
  await visit('science.r896.026');await change(3,0);await push('窄尖');await change(4,1);await shot(lab,'beak-width');
  await visit('science.r896.027');await change(4,0);await push('蓬松毛层');await shot(lab,'coat-insulation');
  await visit('science.r896.031');await change(30,0);await change(3,1);await shot(lab,'lunar-shadow-length');
  await visit('science.r896.032');await change(3,0);await change(2,1);await push('三盏');await shot(lab,'lamp-coverage');
  await visit('chemistry.close-an-atmospheric-carbon-ledger-at-a-declared-boundary');await change(6,0);await push('44 吨 CO₂ 入');await shot(lab,'atmosphere-balance');
  await visit('chemistry.hujiao-nine-upper-folio-167');await change(45,0);await push('再生来源');await shot(lab,'recycled-fraction');
  await visit('chemistry.iodine-basis-interval');await change(400,0);await push('18 至 33');await shot(lab,'iodine-label-range');
  await visit('chemistry.normalize-dissolved-gas-volume-to-one-water-volume-under-matching-reporting-conditions');await change(120,0);await push('可比');await shot(lab,'gas-volume-basis');
  await visit('science.r896.033');await change(4,0);await change(35,1);await shot(lab,'outer-wall-temperature');
  await visit('science.r896.034');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'paired-filters');
  await visit('science.r896.037');await change(7,0);await change(2,1);await change(4,2);await shot(lab,'rooftop-reserve');
  await visit('science.r896.040');await change(4,0);await change(3,1);await shot(lab,'screw-unfold');
  await visit('chemistry.ethanol-formula-hydrogen');await change(2,0);await push('OH');await shot(lab,'ethanol-hydrogen-count');
  await visit('chemistry.hujiao-nine-upper-folio-116');await change(2,0);await change(3,1);await push('O');await shot(lab,'oxide-symbol-counts');
  await visit('chemistry.nitrogen-label-ammonium');await push('尿素');await push('含铵根');await shot(lab,'ammonium-tag');
  await visit('chemistry.find-the-intersection-of-two-qualitative-colour-records');await push('U 与 V');await push('同时用');await shot(lab,'colour-card-overlap');
  await visit('science.r896.042');await push('再摆起');await change(6,0);await shot(lab,'pendulum-energy-pair');
  await visit('science.r896.045');await push('三格');await change(3,0);await shot(lab,'rainfall-periods');
  await visit('science.r896.046');await push('大陆');await change(31,0);await shot(lab,'crust-scale-window');
  await visit('science.r896.048');await change(3,0);await push('叠加');await shot(lab,'star-contrast');

  const recovered=await p.evaluate(()=>{
    const d=studyData.find(t=>t.name==='biology');
    let lookups=0,answers=0;
    const get=q=>document.querySelector(q);
    const verify=(ok,s)=>{if(!ok)throw Error(s)};
    for(const [i,[parent,refs]] of pairs896.entries()){
      const task=recoveredKey896(i),item=d.more[task];
      for(const [n,scope] of refs){
        const key='biology/moe-biology-2025/'+n;
        history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',subject:'生物',q:key,grade:item.grade}));
        dispatchEvent(new PopStateEvent('popstate'));
        const row=[...document.querySelectorAll('.source-row')].find(el=>el.querySelector('small').textContent===key);
        verify(row,'Lookup '+key);
        const picker=row.querySelector('select');
        if(picker){
          verify(![...picker.options].some(o=>o.value===parent),key+' old pair');
          picker.value=task;
          verify(picker.value===task&&picker.selectedOptions[0].textContent.includes(scope),'Pick '+key);
          picker.dispatchEvent(new Event('change',{bubbles:true}));
        }
        row.querySelector('.study-primary').click();
        verify(get('.mini-quiz')?.dataset.question===item.pair[scope==='迁移题'?1:0].id,'First question '+key);
        verify(get('.lesson-rule .topic-lab .topic-result')?.textContent?.trim(),'Activity '+key);
        for(const extra of additional896.filter(([j])=>j===i)){
          const [qid,prompt,options,answer,hint,feedback]=extra[1];
          const pane=[...document.querySelectorAll('.lesson-rule .record896-extra')].find(r=>r.dataset.extra===qid);
          verify(pane?.dataset.extra===qid&&pane.textContent.includes(prompt),qid);
          const quiz=get('.mini-quiz').outerHTML;
          pane.querySelector('summary').click();
          verify(pane.open,qid+' expand');
          const buttons=pane.querySelectorAll('button');
          verify(buttons.length===options.length,qid+' options');
          buttons[(answer+1)%buttons.length].click();
          verify(pane.querySelector('[role=status]').textContent.includes(hint),qid+' hint');
          buttons[answer].click();
          verify(pane.querySelector('[role=status]').textContent.includes(feedback),qid+' feedback');
          verify(get('.mini-quiz').outerHTML===quiz&&document.documentElement.scrollWidth<=innerWidth+1,qid+' separate');
        }
        lookups++;
      }
      for(const [j,q]of item.pair.entries()){
        history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course:item.card,example:task,step:j}));
        dispatchEvent(new PopStateEvent('popstate'));
        const quiz=get('.mini-quiz');
        verify(quiz?.dataset.question===q.id,'Practice '+q.id);
        if(Number.isFinite(q.value)){
          const input=quiz.querySelector('.number-entry input');
          verify(quiz.querySelector('img')?.src.startsWith('data:image/svg+xml')&&input,q.id);
          input.value=String(q.value);input.dispatchEvent(new Event('input',{bubbles:true}));
        }else quiz.querySelectorAll('.option-row')[q.answer.charCodeAt(0)-65].click();
        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        verify(result&&!result.classList.contains('incorrect')&&result.textContent.includes(q.feedback),'Answer '+q.id);
        verify(document.documentElement.scrollWidth<=innerWidth+1,'View '+q.id);
        answers++;
      }
    }
    return {lookups,answers};
  });
  assert.deepEqual(recovered,{lookups:76,answers:102});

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
    for(const [key,,reason,a,b] of bridges896){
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
  assert.equal(paths,340);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics896){
      const cls='.terra896',key=topic896Key;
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
    return {source:Object.keys(source896Labs).length,horizon:Object.keys(horizon896Labs).length,recordlabs:Object.keys(recordLabs896).length,newLessons:topics896.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R896',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
