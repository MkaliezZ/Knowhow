// node tests/check_r895_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('chemistry.r895.record-01');await change(45,0);await push('原始记录');await push('甲表');await shot(lab,'solubility-reading');
  await visit('chemistry.r895.record-03');await change(4,0);await push('臭氧');await push('显示化学式');await shot(lab,'oxygen-six-cells');
  await visit('chemistry.r895.record-05');await change(7,0);await change(5,1);await push('两项合看');await shot(lab,'film-criteria');
  await visit('chemistry.r895.record-09');await change(135,0);await push('多一个电子');await shot(lab,'electron-shell-angle');
  await visit('chemistry.r895.record-11');await change(6,0);await push('完整');await shot(lab,'atom-repair');
  await visit('chemistry.r895.record-14');await change(5,0);await change(15,1);await push('5 个轻箱');await shot(lab,'crate-reuse');
  await visit('chemistry.r895.record-20');await change(3,0);await change(3,1);await change(150,2);await shot(lab,'acid-volume-pair');
  await visit('chemistry.r895.record-21');await change(80,0);await change(125,1);await push('每份');await shot(lab,'sodium-serving');
  await visit('english.implied-story-meaning-check-two-independent-clues');await change(2,0);await push('He may have walked in the rain.');await push('两格对读');await push('雨伞');await shot(lab,'rain-clues');
  await visit('english.fltrp-wusi-seven-lower-distinct-past-scene');await change(2,0);await push('I was riding when it fell.');await push('两格对读');await change(60,1);await shot(lab,'cycling-scene');
  await visit('english.beijing-six-upper-ask-for-a-distinguishing-clue-in-a-quiz');await change(2,0);await push("It's Jo with the ball.");await push('两格对读');await push('再看球');await shot(lab,'hat-and-ball');
  await visit('english.pep-three-upper-new-plants');await change(2,0);await push('The seeds grew into new plants.');await push('两格对读');await change(90,1);await shot(lab,'seed-story');
  await visit('english.jieli5a-fruit-explain-a-story-ending-with-actions-and-remaining-evidence');await change(2,0);await push('I kept the cap.');await push('两格对读');await push('still had');await shot(lab,'bag-or-cap');
  await visit('english.story-four-times');await change(2,0);await push('I arrived at 8 and left at 10.');await push('两格对读');await change(8,1);await shot(lab,'story-watch');
  await visit('english.fltrp-seven-lower-distinct-diary-legacy');await change(2,0);await push('His record helped others later.');await push('两格对读');await push('后来');await shot(lab,'traveller-notes');
  await visit('english.she54-seven-lower-distinct-repeat-image');await change(2,0);await push('Our harvest included friendship.');await push('两格对读');await push('交友');await shot(lab,'harvest-friends');
  await visit('english.explain-a-simile-by-its-shared-property');await change(2,0);await push('The comparison is about speed.');await push('两格对读');await change(70,1);await shot(lab,'simile-trace');
  await visit('english.she-eight-lower-distinct-narrator-knowledge');await change(2,0);await push('The guide knows more than I did.');await push('两格对读');await push('当时的我');await shot(lab,'narrative-guide');
  await visit('english.yilin-eight-upper-distinct-discovery-use');await change(2,0);await push('She observed a leaf and made a coat.');await push('两格对读');await change(80,1);await shot(lab,'leaf-to-coat');
  await visit('english.sh9-love-use-an-available-amount-and-a-stated-goal-to-explain-a-fictional-choice');await change(2,0);await push('I needed two more coins.');await push('两格对读');await change(8,1);await shot(lab,'story-coins');
  await visit('english.lujiao-pep-wusi-nine-whole-distinct-social-view');await change(2,0);await push("She says she's nervous.");await push('两格对读');await push('本人');await shot(lab,'feelings-at-dance');
  await visit('english.yilin-5u-friendly-pass');await change(2,0);await push('Her encouragement changed my mood.');await push('两格对读');await push('再试试');await shot(lab,'pass-encouragement');
  await visit('english.kepu8-lower-switch-feeling-adjectives-with-subject');await change(2,0);await push('The show excited me.');await push('两格对读');await push('演出');await shot(lab,'show-emotions');
  await visit('english.sh9-family-infer-a-poems-unspoken-message-from-specific-acts');await change(2,0);await push('The action may show care.');await push('两格对读');await change(60,1);await shot(lab,'evening-blanket');
  await visit('physics.sk8u-swing-period');await change(10,0);await change(16,1);await change(37,2);await shot(lab,'period-pass');
  await visit('physics.sk8u-ruler-edge');await change(0.62,0);await change(4.2,1);await push('右端');await shot(lab,'ruler-edge-zoom');
  await visit('science.same-size-picture-scale-clue');await change(32,0);await change(4,1);await push('计算值');await shot(lab,'photo-real-size');
  await visit('science.mass-balance-comparison');await change(1.5,0);await push('左物右码');await change(21,1);await shot(lab,'beam-counterweight');
  await visit('physics.jiaoke8-upper-displace');await change(40,0);await change(30,1);await change(65,2);await change(3,3);await shot(lab,'displacement-bubble');
  await visit('physics.bound-an-indirect-mass-estimate-using-a-given-density-interval');await change(0.032,0);await change(2550,1);await push('放大区间');await shot(lab,'density-bounds');
  await visit('physics.infer-gravity-per-kilogram-from-measurements');await change(3,0);await push('月面 1.6');await change(2,1);await shot(lab,'lunar-weight');
  await visit('physics.separate-gravity-from-descent');await push('最高点');await change(3,0);await change(0.8,1);await shot(lab,'upward-apex');
  await visit('physics.suke8-lower-vertical');await change(23,0);await push('两者');await push('竖直物边');await shot(lab,'slope-normal');
  await visit('physics.test-center-of-gravity-with-two-suspensions');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'suspension-crossing');
  await visit('science.control-mechanical-energy-trials-and-account-for-losses');await change(8,0);await change(64,1);await push('最高点');await shot(lab,'rebound-ledger');
  await visit('science.moving-object-evidence-of-energy');await change(3,0);await change(4,1);await change(3,2);await change(55,3);await shot(lab,'braking-ledger');
  await visit('civics.r895.001');await change(1,0);await push('宽一些');await shot(lab,'cover-my-book');
  await visit('civics.r895.002');await change(3,0);await change(2,1);await shot(lab,'schedule-bands');
  await visit('civics.r895.006');await change(3,0);await push('下一轮');await shot(lab,'next-turn-play');
  await visit('civics.r895.009');await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'family-overlap');
  await visit('physics.reason-about-elastic-potential-energy-only-from-recoverable-deformation');await change(-4,0);await push('保持');await push('回复力');await shot(lab,'spring-restoration');
  await visit('physics.identify-the-deformed-body-exerting-a-restoring-force');await change(5,0);await push('两者');await change(3,1);await shot(lab,'contact-net');
  await visit('physics.suke9-upper-wheel-axle-ratio');await change(15,0);await change(3,1);await change(270,2);await shot(lab,'axle-distance');
  await visit('chemistry.beijing9-lower-reason-map');await push('卸载');await change(8,0);await push('部分恢复');await shot(lab,'residual-extension');
  await visit('physics.infer-liquid-density-from-the-submerged-fraction-of-the-same-floating-object');await change(750,0);await change(1000,1);await push('平衡判断');await change(120,2);await shot(lab,'flotation-bath');
  await visit('science.compare-hydrostatic-pressure-using-controlled-depth');await change(20,0);await change(1000,1);await push('右');await shot(lab,'membrane-pressure');
  await visit('physics.predict-connected-liquid-levels-from-equal-pressure-reference');await change(2,0);await change(64,1);await shot(lab,'joined-columns');
  await visit('physics.predict-water-level-and-pressure-difference-in-a-lock-chamber-model');await push('高池');await change(10,0);await change(65,1);await shot(lab,'lock-water-level');
  await visit('physics.compare-induced-current-polarity-using-motion-and-field-reversal-in-a-generator-demo');await push('向右');await push('向纸外');await change(6,0);await shot(lab,'reverse-the-field');
  await visit('physics.suke9-lower-reverse-coil');await push('右端');await push('顺时针');await change(60,0);await shot(lab,'coil-opposite-end');
  await visit('physics.trace-a-relays-control-circuit-and-separate-switched-load-path');await push('闭合');await push('常开');await push('可用');await shot(lab,'relay-supply');
  await visit('physics.suke9-upper-wire-control');await change(7,0);await change(3,1);await push('乙（两倍电阻率）');await shot(lab,'wire-area-panel');
  await visit('biology.airway-classification-tree');await change(3,0);await push('食物');await push('突出当前通路');await shot(lab,'throat-path');
  await visit('biology.alveoli-structure-short-diffusion-path');await change(4,0);await push('薄');await push('全部');await push('二氧化碳');await shot(lab,'alveolar-boundary');
  await visit('biology.bnu-seven-lower-folio-66');await change(4,0);await push('看膈肌');await push('原位对照');await shot(lab,'diaphragm-line');
  await visit('biology.test-a-diaphragm-model-for-leaks-before-interpreting-lung-balloon-motion');await change(3,0);await push('密封');await push('原位对照');await shot(lab,'bottle-airway');
  await visit('biology.bnu-seven-lower-folio-54');await push('冠状动脉');await push('心腔');await active.locator('.project-tools button').nth(7).click();await shot(lab,'coronary-cutaway');
  await visit('biology.suke-r356-heart-and-lung-language');await change(3,0);await push('看含氧量');await push('交换放大');await shot(lab,'lung-exchange-route');
  await visit('biology.bnu-seven-lower-folio-88');await change(5,0);await push('分工');await push('局部标记');await shot(lab,'axon-closeup');
  await visit('biology.bnu-seven-lower-folio-118');await push('骨髓腔');await push('打开');await push('局部细节');await shot(lab,'bone-marrow-cutaway');
  await visit('civics.r895.015');await change(8,0);await change(2,1);await change(3,2);await shot(lab,'rain-garden-plan');
  await visit('civics.r895.023');await change(8,0);await push('漏记第三张');await shot(lab,'ballot-count');
  await visit('civics.r895.025');await push('饭团');await push('小番茄');await push('自带水');await change(8,0);await shot(lab,'lunch-cost');
  await visit('civics.r895.034');await push('接通');await push('可用');await push('上午');await shot(lab,'school-linkup');
  await visit('chemistry.beijing9-lower-concept-tree');await push('固体悬浮');await change(7,0);await push('下部');await shot(lab,'settling-sampler');
  await visit('chemistry.beijing-nine-upper-filter-branches');await change(20,0);await push('分离后');await push('13 nm');await shot(lab,'pore-cross-section');
  await visit('chemistry.beijing9-lower-gas');await change(1.5,0);await change(3,1);await change(8,2);await shot(lab,'gas-capacity');
  await visit('chemistry.hujiao-nine-upper-folio-195');await change(160,0);await change(40,1);await push('四分之一');await push('锌');await shot(lab,'brass-quarter');
  await visit('chemistry.trace-purity-factors-for-ore');await change(60,0);await change(50,1);await push('铁元素');await shot(lab,'ore-to-iron');
  await visit('chemistry.beijing9-lower-model-bound');await push('合金');await change(7,0);await change(10,1);await shot(lab,'brass-lattice');
  await visit('chemistry.beijing-nine-upper-membrane-share');await change(400,0);await change(21,1);await push('氮气及另 1% 其他气体');await push('氧气');await shot(lab,'air-volume-share');
  await visit('chemistry.beijing-nine-upper-gas-boiling-order');await change(-190,0);await push('氮分子');await shot(lab,'separate-boiling-points');
  await visit('civics.r895.037');await push('使用化名');await push('隐去座位');await push('保留');await shot(lab,'story-privacy');
  await visit('civics.r895.041');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await push('讲解故事');await shot(lab,'four-windows');
  await visit('civics.r895.042');await push('周四');await push('请核日期');await shot(lab,'date-and-respect');
  await visit('civics.r895.043');await change(4,0);await change(3,1);await push('先给未上台者');await shot(lab,'second-showcase');
  await visit('civics.r895.046');await change(6,0);await push('缺少观察');await push('填入数值');await shot(lab,'observed-or-blank');
  await visit('civics.r895.047');await change(6,0);await change(3,1);await shot(lab,'loan-kit-needs');
  await visit('civics.r895.051');await push('境外到国内');await change(4,0);await change(2,1);await shot(lab,'trade-arrow');
  await visit('civics.r895.052');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'shared-research');

  const recovered=await p.evaluate(()=>{
    const d=studyData.find(t=>t.name==='chemistry');
    let lookups=0,answers=0;
    const get=q=>document.querySelector(q);
    const verify=(ok,s)=>{if(!ok)throw Error(s)};
    for(const [i,[parent,n]] of pairs895.entries()){
      const task=recoveredKey895(i),item=d.more[task];
      {
        const key='chemistry/moe-chemistry-2025/'+n;
        history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',subject:'化学',q:key,grade:item.grade}));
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
        const extra=additional895.find(([j])=>j===i);
        if(extra){
          const [qid,prompt,options,answer,hint,feedback]=extra[1];
          const pane=get('.lesson-rule .record895-extra');
          verify(pane?.dataset.extra===qid&&pane.textContent.includes(prompt),qid);
          verify(pane.querySelector('summary').textContent.includes('高中教材')===qid.endsWith('.chem-req2-basic'),qid+' book');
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
  assert.deepEqual(recovered,{lookups:21,answers:42});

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
    for(const [key,,reason,a,b] of bridges895){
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
    for(const [n] of topics895){
      const cls='.terra895',key=topic895Key;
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
    return {narrative:Object.keys(narrative895Labs).length,field:Object.keys(field895Labs).length,recordlabs:Object.keys(recordLabs895).length,newLessons:topics895.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R895',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
