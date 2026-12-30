// node tests/check_r866_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('civics.perspective-taking-conflict');await push('先问清楚');await push('有别的想法');await push('听对方说');await shot(lab,'hear-both');
  await visit('civics.choose-a-voice-volume-for-listeners-and-place');await change(6);await change(4,1);await shot(lab,'talk-volume');
  await visit('civics.listener-encouragement');await change(3);await push('第二项');await shot(lab,'encouragement');
  await visit('civics.choose-a-safe-way-to-express-upset');await push('感受');await change(4);await push('再表达');await shot(lab,'talk-feelings');
  await visit('civics.budget-for-need-before-promotion');await change(2);await change(23,1);await push('只买整包');await shot(lab,'pack-budget');
  await visit('civics.pair-a-service-task-with-the-specific-person-and-commitment');await active.getByLabel('要查').getByRole('button',{name:'交接'}).click();await push('对方确认收图');await active.getByLabel('缺页').getByRole('button',{name:'交接'}).click();await shot(lab,'handover-note');
  await visit('civics.global-classroom-consult-then-act');await change(5);await push('事前商量');await push('公布补充答复');await shot(lab,'class-promise');
  await visit('civics.check-whether-a-written-game-rule-covers-the-edge-case');await change(5);await push('算入');await shot(lab,'edge-rule');
  await visit('civics.pep-eight-upper-adjudication');await push('可复核');await push('不满意');await shot(lab,'fair-results');
  await visit('civics.trace-false-ad-effects-across-people');await push('消费者');await push('可能影响');await shot(lab,'ad-effect');
  await visit('civics.read-public-statistical-bars-with-their-axis-origin-and-unit');await change(55);await change(80,1);await shot(lab,'axis-choice');
  await visit('civics.distinguish-a-positive-growth-slowdown-from-a-fall-in-total-output');await change(10);await change(4,1);await shot(lab,'rate-fall');
  await visit('math.random-likelihood-equal-items-count-not-promised');await push('白色');await shot(lab,'card-chance');
  await visit('math.sampling-without-replacement');await push('留在手中');await shot(lab,'no-return');
  await visit('math.reason-about-the-next-independent-trial-after-a-run');await push('下次反面');await shot(lab,'coin-next');
  await visit('math.spinner-color-likelihood-by-total-angle');await push('两星合计');await shot(lab,'star-union');
  await visit('math.bnu-five-upper-die-fairness');await change(6);await shot(lab,'dice-gap');
  await visit('math.equal-chance-overlapping-events');await push('同时满足');await shot(lab,'two-events');
  await visit('math.tell-exactly-one-property-apart-from-at-least-one-property');await push('恰有一项');await shot(lab,'one-event');
  await visit('math.construct-a-branching-tree-with-stage-dependent-options');await push('查 3 号');await shot(lab,'branch-check');
  await visit('math.bnu-five-upper-draw-inference');await change(3);await shot(lab,'count-balls');
  await visit('math.grid-landing-by-area');await change(12);await shot(lab,'grid-chance');
  await visit('math.recover-an-unknown-stock-count-from-target-chance');await change(9);await shot(lab,'add-white');
  await visit('math.judge-a-turn-taking-rule-by-comparing-winning-outcome-shares');await change(4);await shot(lab,'cutoff-cards');
  await visit('math.attach-branch-weights-before-comparing-unequal-tree-leaves');await push('合并');await shot(lab,'coin-stop');
  await visit('math.update-symmetric-grid-region-odds-after-a-local-count-is-revealed');await push('B 区');await shot(lab,'four-stars');
  await visit('math.compare-switching-after-informed-reveal');await push('换到余门');await shot(lab,'door-swap');
  await visit('english.pep-three-upper-we-share');await push('补全');await push('标出线索');await change(1);await shot(lab,'pronoun-cats');
  await visit('english.jieli5b-facility-recover-the-exact-room-count-from-a-short-reply');await push('补全');await change(2);await check();await shot(lab,'old-sofa');
  await visit('english.try-two-english-practice-methods-with-matched-checks');await push('材料二');await push('Swap methods and test again.');await check();await shot(lab,'fair-compare');
  await visit('english.jieli5a-life-mark-not-observed-apart-from-a-confirmed-no-in-a-family-survey');await change(2);await change(3,1);await check();await shot(lab,'no-or-blank');
  await visit('english.jieli6a-report-a-finished-animal-help-action-without-claiming-a-result');await change(3);await change(1,1);await check();await shot(lab,'water-evidence');
  await visit('english.pep-four-upper-original-draw-or-tell');await push('采用甲');await push('不采用乙');await change(1);await shot(lab,'shared-credit');
  await visit('english.kepu8-lower-support-an-inferred-trait-with-an-action');await push('采用甲');await push('采用乙');await change(2);await shot(lab,'two-examples');
  await visit('english.season-paragraph-summary-cover-major-details');await push('标关键词');await change(2);await shot(lab,'season-plan');
  await visit('english.sh8-comics-read-what-a-tool-helps-do-without-changing-who-does-it');await push('标关键词');await change(2);await shot(lab,'story-order');
  await visit('civics.distinguish-a-school-proposal-s-initial-reply-from-completion-and-follow-up');await push('提出建议');await push('学校反馈');await push('开始试行');await shot(lab,'feedback-chart');
  await visit('civics.public-child-service-check');await push('全部家庭满意');await shot(lab,'service-proof');
  await visit('math.solve-three-pairwise-totals-by-counting-each-twice');await change(3);await shot(lab,'twice-total');
  await visit('math.count-unordered-point-pairs-by-adding-the-new-segments');await change(4);await shot(lab,'fifth-point');
  await visit('math.triangle-shared-apex-count');await push('ABC');await shot(lab,'whole-triangle');
  await visit('math.unlabeled-box-allocations');await change(2);await shot(lab,'box-swap');
  await visit('math.pep3a-either');await push('全部直达');await shot(lab,'bus-boat');
  await visit('math.list-two-type-combinations-with-a-fixed-total-and-one-change-per-row');await change(3);await shot(lab,'rabbit-table');
  await visit('english.jieli5a-rev2-introduce-a-family-tradition-with-its-source-and-limited-scope');await push('采访');await push('标明依据');await change(1);await shot(lab,'family-visit');
  await visit('pe.r866.001');await change(6);await push('反向');await shot(lab,'circle-neighbour');
  await visit('pe.r866.002');await change(3);await push('中间两排双格');await shot(lab,'hop-grid');
  await visit('pe.r866.003');await change(6);await push('叠起来看');await shot(lab,'shuttle-arc');
  await visit('pe.r866.004');await change(4);await push('看全程');await shot(lab,'race-paths');
  await visit('pe.r866.005');await change(5);await change(3,1);await shot(lab,'motion-frames');
  await visit('pe.r866.006');await change(2);await push('区内');await shot(lab,'baton-change');
  await visit('pe.r866.007');await push('面对面');await push('去你的左边');await shot(lab,'flag-direction');
  await visit('pe.r866.009');await change(3);await push('跳远');await shot(lab,'rank-unit');
  await visit('pe.r866.010');await push('隔网');await change(5);await shot(lab,'ball-border');
  await visit('pe.r866.011');await change(5);await push('雪道');await shot(lab,'snow-tracks');
  await visit('civics.turn-a-learning-setback-into-a-next-step');await push('计算');await push('可试办法');await shot(lab,'try-again');
  await visit('civics.screen-break-prompt');await change(24);await change(20,1);await push('已设置');await shot(lab,'rest-alarm');
  await visit('civics.science-activity-choice');await push('提出问题');await push('查阅记录');await push('说出收获');await shot(lab,'science-share');
  await visit('civics.track-discarded-bag-to-consequence');await change(3);await push('第二项');await shot(lab,'plastic-route');
  await visit('civics.distinguish-legal-consultation-mediation-and-trial');await push('自愿调解');await push('调解室');await shot(lab,'find-support');
  await visit('civics.five-four-six-lower-reciprocal-actions');await push('学校');await push('义务');await shot(lab,'school-duty');
  await visit('civics.pep-eight-upper-institutions');await change(3);await shot(lab,'three-dates');
  await visit('math.pep6a-pigeon-classes');await change(13);await shot(lab,'month-count');
  await visit('math.audit-equal-draw-chances-when-list-rows-repeat-a-person');await push('按人归并');await shot(lab,'merge-tickets');
  await visit('math.draw-trend-line-through-overall-pattern-not-every-dot');await push('贴近多数');await shot(lab,'trend-point');
  await visit('math.pep6a-sport-query');await push('判定不同');await shot(lab,'rope-rate');
  await visit('math.pep2b-neighbors');await change(1);await shot(lab,'number-before');
  await visit('math.pep1a-count-back');await push('一只上岸');await shot(lab,'one-leaves');
  await visit('math.bnu-four-upper-code-padding');await change(2);await shot(lab,'locker-digits');
  await visit('english.fltrp-eight-lower-distinct-team-conflict');await push('换位');await push('Bo');await shot(lab,'swap-people');
  await visit('english.jieli5a-subject-share-a-study-tour-with-both-place-and-observed-action');await push('We drew a bowl at the museum.');await check();await shot(lab,'visit-note');
  await visit('english.yilin-seven-lower-distinct-folk-viewing');await push('The maker folded paper.');await check();await shot(lab,'film-note');
  await visit('english.jieli5a-time-compose-a-daily-routine-note-and-ask-for-the-readers-schedule');await push('What about you?');await push('预览回信');await shot(lab,'write-reply');
  await visit('english.yilin-seven-lower-distinct-club-calendar');await push('记录');await push('Join me for art on Saturday.');await check();await shot(lab,'age-invite');
  await visit('pe.r866.013');await change(3);await push('跑');await shot(lab,'run-feet');
  await visit('pe.r866.015');await change(3);await push('交叉步');await shot(lab,'step-side');
  await visit('pe.r866.017');await change(-2);await push('左侧');await shot(lab,'moving-cart');
  await visit('pe.r866.019');await change(8);await push('离目标');await shot(lab,'throw-target');
  await visit('pe.r866.021');await change(10);await push('向前');await shot(lab,'ball-bounces');
  await visit('pe.r866.025');await change(-3);await change(6,1);await shot(lab,'goal-angle');
  await visit('pe.r866.027');await change(4);await change(2,1);await shot(lab,'defence-line');
  await visit('pe.r866.029');await change(5);await push('前方空当');await shot(lab,'space-pass');
  await visit('pe.r866.031');await change(7);await change(5,1);await shot(lab,'offside-mark');
  await visit('pe.r866.033');await push('单臂上举');await shot(lab,'free-kick');
  await visit('pe.r866.035');await change(74);await shot(lab,'ball-girth');
  await visit('pe.r866.037');await change(4);await push('低');await shot(lab,'low-pass');
  await visit('pe.r866.041');await change(5);await push('分区');await shot(lab,'zone-watch');
  await visit('pe.r866.043');await change(6);await shot(lab,'count-players');
  await visit('civics.test-a-housing-design-against-local-conditions');await change(5);await push('多雨');await push('已核实');await shot(lab,'roof-rain');
  await visit('civics.plan-reciprocal-contributions-to-a-student-exchange');await push('协商分工');await push('汇集作品');await push('跨组核对');await shot(lab,'joint-project');
  await visit('civics.attribute-and-limit-youth-interview-records');await push('绝对化');await shot(lab,'quote-scale');
  await visit('math.sports-team-points-and-tie-break-by-priority');await change(4);await shot(lab,'match-points');
  await visit('math.bnu-two-upper-border-split');await push('核对四角');await shot(lab,'corner-dots');
  await visit('math.count-distinct-pupils-from-two-overlapping-class-lists');await change(4);await shot(lab,'clubs-both');
  await visit('english.sflep-eight-upper-use-could-not-agree-more-in-a-cultural-debate');await change(2);await push('标记重点');await push('Full agreement.');await check();await shot(lab,'strong-yes');
  await visit('english.pep-seven-lower-distinct-such-examples');await change(1);await push('只看选句');await push('More herbs are possible.');await check();await shot(lab,'mint-example');
  await visit('pe.r866.045');await change(-2);await change(0,1);await shot(lab,'field-step');
  await visit('pe.r866.046');await change(3);await push('擦网后通过');await shot(lab,'ball-post');
  await visit('pe.r866.047');await change(2);await change(10,1);await shot(lab,'serve-watch');
  await visit('pe.r866.048');await change(-1);await push('向下');await shot(lab,'judge-flag');
  await visit('pe.r866.049');await push('右侧2号');await change(6);await shot(lab,'wing-set');
  await visit('pe.r866.051');await change(-1);await change(2,1);await shot(lab,'above-net');
  await visit('civics.water-transfer-purpose');await change(5);await change(3,1);await shot(lab,'transfer-water');
  await visit('civics.distinguish-writing-medium-and-reproduction');await change(9);await change(7,1);await push('制版印刷');await shot(lab,'print-steps');
  await visit('math.bnu-three-lower-beat-cycle');await change(18);await shot(lab,'repeat-four');
  await visit('math.express-a-wrapping-letter-shift-with-a-piecewise-rule');await change(5);await shot(lab,'after-letters');
  await visit('math.pep1b-equal-diff');await push('看相差');await shot(lab,'one-each');
  await visit('math.verify-complement-pattern-in-calculator-rows');await change(5);await shot(lab,'nines-total');
  await visit('math.pep1a-chase-leftover');await change(5);await shot(lab,'colour-pair');
  await visit('math.pep1a-sports-groups');await change(5);await shot(lab,'two-teams');
  await visit('english.wh-question-purpose');await push('地点');await change(2);await push('圈出答句重点');await check();await shot(lab,'ask-place');
  await visit('english.english-wh-questions-distinguish-subject-from-object');await push('动作对象');await change(1);await push('圈出答句重点');await shot(lab,'who-helped');
  await visit('english.separate-a-space-observation-from-an-unsupported-inference');await push('标出线索');await chooseDiagram(0,1);await chooseDiagram(0,2);await chooseDiagram(1,1);await chooseDiagram(1,2);await chooseDiagram(1,3);await chooseDiagram(2,1);await check();await shot(lab,'space-clues');
  await visit('english.sh9-twain-test-a-character-inference-against-a-detail-from-the-same-scene');await push('标出线索');await chooseDiagram(0,1);await chooseDiagram(1,1);await chooseDiagram(1,2);await shot(lab,'motive-notes');
  await visit('pe.r866.053');await change(7);await push('吊球');await shot(lab,'drop-flight');
  await visit('pe.r866.054');await change(2);await push('向右前');await shot(lab,'net-steps');
  await visit('pe.r866.055');await push('纵向中线');await change(1);await shot(lab,'court-half');
  await visit('pe.r866.056');await push('左后');await push('已回中央');await shot(lab,'return-centre');
  await visit('pe.r866.057');await change(8);await change(5,1);await shot(lab,'game-total');
  await visit('pe.r866.058');await change(-2);await change(85,1);await shot(lab,'centre-cover');
  await visit('pe.r866.059');await change(2);await push('双打');await shot(lab,'doubles-edge');
  await visit('pe.r866.060');await change(-1);await push('线内');await shot(lab,'line-view');
  await visit('pe.r866.061');await change(4);await push('赢分');await shot(lab,'chance-win');
  await visit('math.pep1b-steps');await push('第二次减');await shot(lab,'subtract-twice');
  await visit('math.tell-missing-part-and-removal-stories-with-one-subtraction');await change(6);await shot(lab,'nine-birds');
  await visit('math.sh54-2a-unmatched-segment');await push('多出部分');await shot(lab,'line-extra');
  await visit('math.mass-container-difference-net');await change(230);await shot(lab,'basket-tare');
  await visit('math.bnu-three-lower-balance-add');await change(8);await shot(lab,'scale-extra');
  await visit('math.sum-gap-equalize');await change(19);await shot(lab,'basket-gap');
  await visit('math.price-per-same-weight');await change(2.5);await shot(lab,'price-weight');
  await visit('math.bnu-seven-upper-levelgraph');await change(24.6);await shot(lab,'level-reads');
  await visit('pe.r866.062');await push('乙');await change(4);await shot(lab,'table-turns');
  await visit('pe.r866.063');await push('先交替再乙连得');await change(5);await shot(lab,'two-ahead');
  await visit('pe.r866.064');await change(3);await push('第三板');await shot(lab,'table-rally');
  await visit('pe.r866.065');await change(3);await push('下角');await shot(lab,'other-corner');
  await visit('pe.r866.066');await change(5);await push('一格');await shot(lab,'table-depth');
  await visit('pe.r866.067');await push('七局四胜');await change(6);await shot(lab,'table-games');
  await visit('pe.r866.068');await change(6);await push('标准四百米');await shot(lab,'track-lap');
  await visit('pe.r866.069');await push('800 米');await change(2);await shot(lab,'race-start');
  await visit('pe.r866.070');await change(7);await push('向前');await shot(lab,'finish-frame');
  await visit('pe.r866.071');await change(6);await push('18 秒');await shot(lab,'late-watch');
  await visit('pe.r866.072');await change(4);await push('不可用');await shot(lab,'three-watches');
  await visit('pe.r866.073');await change(33);await push('12 秒');await shot(lab,'tenth-mark');
  await visit('math.square-difference-factorization');await push('交叉项');await shot(lab,'cross-products');
  await visit('math.bnu-eight-upper-conjugate');await push('合并');await shot(lab,'root-product');
  await visit('math.bnu-seven-upper-border');await push('再补一行');await shot(lab,'expand-square');
  await visit('math.derive-difference-of-squares-by-rearranging-nonoverlapping-areas');await push('拼成长方形');await shot(lab,'rebuild-area');
  await visit('math.compare-successive-markups-with-equal-average-rates');await change(15);await shot(lab,'price-stages');
  await visit('pe.r866.074');await change(35);await push('40 分米');await shot(lab,'outer-print');
  await visit('pe.r866.075');await change(8);await push('四格处');await shot(lab,'throw-sector');
  await visit('pe.r866.076');await change(10);await change(9,1);await shot(lab,'field-places');
  await visit('pe.r866.077');await push('丈量读数');await push('有疑问');await shot(lab,'jump-log');
  await visit('english.graduation-reflect-on-one-skill-and-evidence');
  const draft=active.locator('.my-evidence'),fields=draft.locator('input');
  await draft.locator('summary').click();
  assert.equal(await fields.count(),3);
  for(const [i,v] of ['I gave a talk.','It lasted two minutes.','I will time the next one.'].entries())await fields.nth(i).fill(v);
  assert.match(await draft.textContent(),/time the next one/);
  await shot(lab,'my-evidence');
  await fields.first().fill('<b>Plain text</b>');
  assert.equal(await draft.locator('b').count(),0);
  assert.match(await draft.textContent(),/<b>Plain text/);
  await push('清空草稿');
  assert.equal(await fields.first().inputValue(),'');
  await fields.first().fill('Local draft only.');
  await active.locator('.topic-head button').click();
  assert.equal(await fields.first().inputValue(),'');
  assert.equal(await p.evaluate(()=>JSON.stringify(localStorage).includes('Local draft only.')),false);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics866){
      const cls='.terra866',key=topic866Key;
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
    return {civics:Object.keys(civics866Labs).length,math:Object.keys(maths866Labs).length,english:Object.keys(reading866Labs).length,newLessons:topics866.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R866',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
