// node tests/check_r870_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('history.dynasty-transition-card');await push('前1046年');await push('合看');await shot(lab,'era-change');
  await visit('history.tang-tibet-evidence-events');await push('会盟碑');await push('双方会盟');await push('时间线索');await shot(lab,'envoys-record');
  await visit('history.r845.003');await change(2,0);await push('690年');await push('变化');await shot(lab,'ruler-shift');
  await visit('history.r844.006');await change(3,0);await push('1644年');await push('变化');await shot(lab,'reign-stages');
  await visit('history.lin-zexu-and-humen-public-ban');await push('只取共同点');await push('左组');await push('结果');await shot(lab,'action-pair');
  await visit('history.social-records-province-proposal');await push('建置记录');await push('正式设立');await push('时间线索');await shot(lab,'province-file');
  await visit('history.trace-imperial-university-reopening-and-distinguish-its-successor-branches');await push('师范馆');await push('后续结果');await shot(lab,'college-path');
  await visit('history.r847.049');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await push('近期');await shot(lab,'song-case');
  await visit('history.r847.053');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await push('长期');await shot(lab,'rail-strike');
  await visit('history.zunyi-meeting-and-revolutionary-turn@history/moe-junior-history-2025/90');await push('会后资料');await change(3,0);await push('综合判断');await shot(lab,'zunyi-source');
  await visit('history.r844.014');await push('地理材料');await change(2,0);await push('直接内容');await shot(lab,'pingxing-case');
  await visit('math.bnu-six-lower-slice-axis');await change(5,0);await shot(lab,'cut-height');
  await visit('math.abstract-point-straight-line-plane-from-measured-object');await push('俯视');await shot(lab,'trunk-plan');
  await visit('math.identify-parallel-edges-from-a-cuboid-corner');await push('高方向');await shot(lab,'block-edges');
  await visit('math.cylinder-sphere-flat-surface-test');await push('侧面');await shot(lab,'block-end');
  await visit('math.test-whether-unit-cubes-form-one-connected-model-by-following-shared-faces');await push('共一棱');await shot(lab,'touch-block');
  await visit('math.bnu-seven-upper-corner');await push('合计');await shot(lab,'wall-face');
  await visit('math.compare-packaging-material-mass-by-area-thickness-and-material-density');await change(2.5,0);await shot(lab,'board-depth');
  await visit('english.jieli5a-appendix-find-a-word-by-unit-and-keep-its-star-meaning');await push('下行');await change(3,0);await push('Unit 3, no star');await push('回看例句');await shot(lab,'dictionary-star');
  await visit('english.read-the-page-number-of-the-whole-phrase-in-a-glossary');await push('下行');await change(1,0);await push('Page 31');await push('回看例句');await shot(lab,'phrase-lookup');
  await visit('english.yilin-seven-upper-distinct-index-by-unit');await push('下行');await change(2,0);await push('Page 25');await push('回看例句');await shot(lab,'verb-lookup');
  await visit('english.kepu8-lower-respect-may-in-an-effect-chart');await push('左到右');await push('只是可能');await change(2,0);await push('They may cool the streets.');await shot(lab,'may-result');
  await visit('english.beijing-three-lower-follow-so-to-the-food-groups-purpose');await push('左到右');await push('文中给出');await change(2,0);await push('Water was for thirst.');await shot(lab,'thirst-result');
  await visit('english.fltrp-wusi-seven-upper-distinct-changing-weather');await push('左到右');await push('文中给出');await change(2,0);await push('Warm air led to melting.');await shot(lab,'warm-roof');
  await visit('english.art-material-message');await change(1,0);await push('翻开');await push('To encourage reuse');await shot(lab,'reuse-craft');
  await visit('english.fltrp-eight-lower-distinct-conversation-signals');await change(2,0);await push('翻开');await push('To introduce a story');await shot(lab,'story-intro');
  await visit('english.fltrp-wusi-nine-distinct-leaflet-hook');await change(2,0);await push('翻开');await push('To recruit learners');await shot(lab,'class-leaflet');
  await visit('it.r870.001');await change(4,0);await push('变速');await shot(lab,'fan-steps');
  await visit('it.r870.002');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'signal-panel');
  await visit('it.r870.003');await change(3,0);await change(4,1);await shot(lab,'car-ticks');
  await visit('it.r870.004');await change(5,0);await change(7,1);await change(4,2);await shot(lab,'loud-switch');
  await visit('it.r870.005');await change(5,0);await push('每三拍');await shot(lab,'sample-gap');
  await visit('it.r870.006');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(7).click();await shot(lab,'test-grid');
  await visit('it.r870.008');await change(6,0);await push('外转角');await shot(lab,'polygon-turn');
  await visit('it.r870.009');await push('加上观察者');await push('下一段完成');await shot(lab,'observer-track');
  await visit('it.r870.010');await change(2,0);await shot(lab,'tile-stack');
  await visit('history.china-modern-ledger-duration');await change(6,0);await change(10,1);await push('所列月份');await shot(lab,'months-span');
  await visit('history.central-leadership-continues-during-northern-shaanxi-relocation');await push('中央文件');await push('工作连续');await push('时间线索');await shot(lab,'departure-file');
  await visit('history.yangtze-crossing-and-nanking-transition');await change(3,0);await push('南京解放');await push('事件');await shot(lab,'yangtze-dates');
  await visit('history.r847.057');await change(3,0);await push('落实');await push('材料种类');await shot(lab,'law-rollout');
  await visit('math.principal-square-root');await change(9,0);await shot(lab,'squares-81');
  await visit('math.cube-root-bounds-with-negative-endpoints');await change(-3,0);await shot(lab,'cube-interval');
  await visit('math.derive-a-square-root-scale-ratio-by-cancelling-the-common-model-factor');await change(4,0);await shot(lab,'radius-factor');
  await visit('math.recover-lengths-from-area-when-dimensions-share-a-ratio-factor');await change(2.5,0);await shot(lab,'area-factor');
  await visit('math.bnu-eight-upper-gridtest');await push('合计');await shot(lab,'squared-grid');
  await visit('math.bnu-eight-upper-scale');await change(4,0);await shot(lab,'cubic-scale');
  await visit('math.cube-cavity-wall-from-volume');await change(8.5,0);await shot(lab,'hollow-width');
  await visit('english.count-a-small-collection-with-one-number-per-object');await change(12,0);await push('twelve');await push('显示');await shot(lab,'dozen-dots');
  await visit('english.pep-three-lower-distinct-count-categories');await change(6,0);await push('Three.');await push('显示');await shot(lab,'filter-dots');
  await visit('english.write-large-english-measurements-in-thousands-with-placeholders');await change(8,0);await push('8,000');await push('显示');await shot(lab,'thousand-dots');
  await visit('english.beijing-five-upper-encourage-after-a-missed-ball');await push('展开');await change(1,0);await push("That's OK. Want to try together?");await shot(lab,'missed-note');
  await visit('english.bnu-nine-upper-turn-a-stage-worry-into-a-rehearsal-offer');await push('展开');await change(3,0);await push('Want to practise two questions with me?');await shot(lab,'interview-help');
  await visit('english.pep-three-lower-distinct-poster-speech');await change(2,0);await push('paints');await push('标记人称');await shot(lab,'poster-voice');
  await visit('english.pep8-rebuild-first-person-answers-from-third-person-notes');await change(2,0);await push('my');await push('标记人称');await shot(lab,'speaker-change');
  await visit('it.r870.012');await push('这次先做什么');await push('检索在左');await shot(lab,'library-tree');
  await visit('it.r870.017');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await push('可以提前停');await shot(lab,'early-finish');
  await visit('it.r870.018');await change(3,0);await push('漏改文字');await shot(lab,'capacity-text');
  await visit('it.r870.022');await change(6,0);await change(4,1);await shot(lab,'stock-cycle');
  await visit('it.r870.025');await change(7,0);await change(4,1);await shot(lab,'asset-log');
  await visit('it.r870.029');await change(6,0);await push('每拍出发');await shot(lab,'stages-flow');
  await visit('history.r848.040');await change(3,0);await push('初级社');await push('日期');await shot(lab,'farm-coop');
  await visit('history.economic-adjustment-after-severe-difficulties');await change(47,0);await change(63,1);await push('变化率');await shot(lab,'rate-contrast');
  await visit('history.r847.086');await change(3,0);await push('地面研究样品');await shot(lab,'lunar-return');
  await visit('history.hainan-pudong-and-deepening-of-opening');await change(1990,0);await push('浦东开发');await push('浦东');await shot(lab,'opening-map');
  await visit('history.separate-healthcare-scheme-coverage-and-actual-use-in-period-records');await change(16,0);await change(8,1);await push('参保');await shot(lab,'care-register');
  await visit('history.parallel-sport-editions');await push('夏奥会');await push('举办年');await push('两项比较');await shot(lab,'games-edition');
  await visit('math.irrational-number-membership');await push('√2');await shot(lab,'ratio-class');
  await visit('math.bound-a-radical-sum-or-difference-using-directed-endpoint-arithmetic');await push('相加');await shot(lab,'roots-sum');
  await visit('math.bnu-eight-upper-loop');await push('相减化简');await shot(lab,'decimal-cycle');
  await visit('math.combine-radical-products-only-when-both-real-radicands-are-nonnegative');await change(3,0);await shot(lab,'root-panel');
  await visit('math.move-a-nonnegative-coefficient-into-a-single-square-root');await change(4,0);await shot(lab,'inside-square');
  await visit('math.multiply-explicit-coefficients-and-radicands-in-monomial-root-products');await push('合并');await shot(lab,'radical-pair');
  await visit('math.divide-a-sum-of-radical-terms-by-a-common-nonzero-radical');await push('两商相加');await shot(lab,'numerator-split');
  await visit('english.pep-seven-upper-distinct-first-item');await change(1,0);await push('现在');await push('is');await shot(lab,'there-nearest');
  await visit('english.future-there-will-be-count-with-conditions');await change(4,0);await push('将来');await push('will be');await shot(lab,'future-houses');
  await visit('english.fltrp-seven-upper-distinct-there-amount');await change(4,0);await push('现在');await push('Are');await shot(lab,'there-books');
  await visit('english.test-a-small-invention-compare-evidence-and-claim');await change(2,0);await push('有把手');await push('Two fewer fell in this test.');await shot(lab,'handle-trial');
  await visit('english.read-input-and-result-in-an-english-colour-trial');await change(2,0);await push('B 颜料');await push('Blue and yellow were used.');await shot(lab,'paint-mix');
  await visit('english.use-an-english-shadow-story-to-plan-a-fair-comparison');await change(2,0);await push('光源 B');await push('Only the lamp position changed.');await shot(lab,'lamp-trial');
  await visit('english.invention-brief-compare-prototypes-under-stated-constraints');await change(2,0);await push('薄壳');await push('Thin is lighter in this record.');await shot(lab,'case-trial');
  await visit('english.fltrp-eight-lower-distinct-appendix-route');await push('Verbs');await change(3,0);await push('went');await shot(lab,'reference-go');
  await visit('english.fltrp-nine-upper-distinct-listening-index');await push('Scripts');await change(3,0);await push('65');await shot(lab,'script-index');
  await visit('english.fltrp-wusi-eight-upper-distinct-separable-check');await change(2,0);await push('it 代替这本书');await push('标出词块');await shot(lab,'object-slot');
  await visit('english.bnu-nine-upper-test-an-eye-rhyme-against-a-different-spelling');await change(4,0);await push('尾音');await push('不能');await shot(lab,'rhyme-different');
  await visit('english.beijing-six-upper-hear-the-rhyme-across-are-air-ere');await change(4,0);await push('尾音');await push('按示例都相同');await shot(lab,'rhyme-hair');
  await visit('it.r870.033');await change(165,0);await shot(lab,'flip-bits');
  await visit('it.r870.036');await change(2,0);await push('资料.蓝园.示例');await shot(lab,'name-layer');
  await visit('it.r870.039');await change(3,0);await shot(lab,'arriving-part');
  await visit('it.r870.040');await change(5,0);await change(3,1);await shot(lab,'window-ack');
  await visit('history.roman-republic-institutions-and-citizen-struggles');await push('维护平民');await change(4,0);await push('对照角色');await shot(lab,'roman-power');
  await visit('history.r848.051');await change(3,0);await push('法兰克献地记录');await push('领地治理');await shot(lab,'territory-doc');
  await visit('history.r845.019');await change(5,0);await push('埃尔卡诺');await shot(lab,'voyage-crew');
  await visit('history.r845.020');await change(3,0);await push('共同受位');await push('事件');await shot(lab,'throne-file');
  await visit('history.r847.105');await push('逐组对照');await push('右组');await push('行动');await shot(lab,'confederation');
  await visit('history.haitian-revolution-emancipation-and-independence');await push('被奴役者起义');await change(2,0);await push('先后与间隔');await shot(lab,'haiti-steps');
  await visit('history.order-meiji-programmes-and-constitutional-texts-by-function-and-period');await change(3,0);await push('主权在国民');await push('文本类型');await shot(lab,'constitution-file');
  await visit('math.multiple-fill-digit');await change(5,0);await shot(lab,'digit-rule');
  await visit('math.rearrange-multiple-three');await change(4,0);await shot(lab,'reorder-number');
  await visit('math.common-multiple');await change(12,0);await shot(lab,'two-timers');
  await visit('math.common-multiples-bounded');await change(48,0);await shot(lab,'multiple-grid');
  await visit('math.square-tile-stock');await push('4 cm');await shot(lab,'square-pack');
  await visit('math.prime-composite-exhaust-factor-pairs');await push('19');await shot(lab,'prime-pair');
  await visit('math.bnu-five-upper-factor-window');await push('再查因数');await shot(lab,'card-sieve');
  await visit('english.pep-three-upper-friend-map');await push('同时看');await change(1,0);await push('Jo smiles and says hello.');await shot(lab,'join-actions');
  await visit('english.jieli5b-weekend-keep-two-recorded-actions-under-one-person-and-day');await push('同时看');await change(1,0);await push('Lee did both on Sunday.');await shot(lab,'same-day');
  await visit('english.yilin-seven-lower-distinct-home-saying');await push('B');await change(2,0);await push('Make time for a family meal.');await shot(lab,'home-story');
  await visit('english.pep8-communicate-build-a-new-question-from-a-specific-detail-heard');await push('合看');await change(2,0);await push('How did you join the tubes?');await shot(lab,'tube-followup');
  await visit('english.sh9-ideas-show-surprise-and-ask-a-follow-up-about-the-proposed-mechanism');await push('合看');await change(1,0);await push('Really? How does it work?');await shot(lab,'map-followup');
  await visit('english.match-a-rhyme-by-sound');await change(4,0);await push('尾音');await push('可以');await shot(lab,'rhyme-bed');
  await visit('english.yilin-seven-lower-distinct-end-rhyme');await change(4,0);await push('字母');await push('相同');await shot(lab,'rhyme-blue');
  await visit('it.r870.011');await push('投影能否看清');await shot(lab,'classroom-scope');
  await visit('it.r870.021');await change(8,0);await change(3,1);await shot(lab,'moving-goal');
  await visit('it.r870.026');await change(4,0);await push('出发后暂停');await shot(lab,'map-freeze');
  await visit('it.r870.031');await change(2,0);await shot(lab,'packet-count');
  await visit('it.r870.041');await push('乙到甲');await shot(lab,'path-access');
  await visit('it.r870.043');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await shot(lab,'short-code');
  await visit('it.r870.046');await push('两个词都有');await shot(lab,'phrase-search');
  await visit('it.r870.049');await push('字号');await push('24px');await push('加上');await shot(lab,'style-select');
  await visit('it.r870.051');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'loan-pair');
  await visit('history.war-role');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await push('个人身份');await shot(lab,'wartime-status');
  await visit('history.r846.033');await change(2,0);await push('二月革命后');await push('变化');await shot(lab,'february-papers');
  await visit('history.production-purchase-gap');await change(16,0);await change(10,1);await push('生产');await shot(lab,'demand-gap');
  await visit('history.r844.019');await change(3,0);await push('德国侵波');await push('事件');await shot(lab,'poland-1939');
  await visit('history.yalta-potsdam-conference-and-proclamation-distinguished');await change(2,0);await push('波茨坦会议');await push('两项共有');await shot(lab,'postwar-files');
  await visit('history.two-turns');await change(3,0);await push('苏联文件');await push('苏联解体');await shot(lab,'europe-1989');
  await visit('history.africa-year-1960-independence-and-decolonization-sequences');await change(1960,0);await push('累计本图记录');await shot(lab,'africa-1960');
  await visit('math.normalize-reversed-binomial-powers-before-factoring');await change(-2,0);await shot(lab,'swap-square');
  await visit('math.use-factorization-to-prove-integer-divisibility-without-enumeration');await change(3,0);await shot(lab,'integer-proof');
  await visit('math.bnu-eight-lower-priority');await change(-2.5,0);await shot(lab,'factor-pair');
  await visit('math.polynomial-membership-variable-in-denominator-or-power');await push('1/(x＋2)');await shot(lab,'denominator-x');
  await visit('math.stock-change-by-package-size');await push('收到 8 箱');await shot(lab,'box-stock');
  await visit('math.bnu-seven-upper-restore');await change(4,0);await shot(lab,'cancel-terms');
  await visit('english.recover-both-alternative-or-neither-from-paired-connectors');await push('不选甲');await push('不选乙');await push('No plan is ready.');await shot(lab,'both-plans');
  await visit('english.pep-five-upper-original-different-shared');await push('选甲');await push('选乙');await push('Both like art.');await shot(lab,'both-art');
  await visit('english.beijing-six-lower-interpret-both-sides-and-count-sheets');await push('选甲');await push('选乙');await push('Two pages on one sheet');await shot(lab,'both-sides');
  await visit('english.yilin-seven-upper-distinct-class-be');await change(3,0);await push('Are');await push('Yes, they are.');await shot(lab,'are-they');
  await visit('english.jieli5a-rev-form-a-do-question-for-the-player-who-will-answer');await change(3,0);await push('Do');await push('Yes, they do.');await shot(lab,'do-they');
  await visit('english.second-conditional-hypothesis');await push('成立');await push('顺着读');await push('假想情况');await push('would fly');await shot(lab,'if-i-flew');
  await visit('it.r870.055');await change(5,0);await change(4,1);await shot(lab,'two-scales');
  await visit('it.r870.059');await change(4,0);await change(3,1);await push('包括边线');await shot(lab,'border-rule');
  await visit('it.r870.063');await change(4,0);await shot(lab,'subscribers');
  await visit('it.r870.067');await change(6,0);await push('第二秒到达');await shot(lab,'clear-log');
  await visit('it.r870.071');await push('只排读数');await shot(lab,'sort-rows');
  await visit('it.r870.075');await change(4,0);await shot(lab,'count-streak');
  await visit('math.form-quotient-from-a-variable-count-or-rate-with-units');await change(11,0);await shot(lab,'card-boxes');
  await visit('math.bnu-four-lower-repeated-letter');await change(5,0);await shot(lab,'three-marks');
  await visit('math.reverse-number-trick');await push('顺算复核');await shot(lab,'reverse-input');
  await visit('math.wall-area-adjust-openings');await change(8,0);await shot(lab,'wall-openings');
  await visit('math.bnu-three-upper-decimal-unit');await change(18,0);await shot(lab,'toy-trip');
  await visit('math.decimal-price-comparison-pair');await change(3.1,0);await shot(lab,'pen-price');
  await visit('math.pep3b-decimal-price');await push('分');await shot(lab,'decimal-price');
  await visit('math.write-decimal-placeholders-from-spoken-tenths-hundredths-thousandths');await push('千分位');await shot(lab,'tenths-six');
  await visit('math.pep5a-harvest-factor');await change(8,0);await shot(lab,'ten-shares');
  await visit('english.pep4-community-distinguish-presenting-a-place-from-listing-its-contents');await change(5,0);await push('现在');await push('There are');await shot(lab,'time-and-number');
  await visit('english.read-an-archaeology-speech-separate-findings-from-explanations');await change(2,0);await push('B 区');await push('Seven pieces in B');await shot(lab,'dig-notes');
  await visit('english.sflep-nine-upper-check-whether-a-new-local-service-adds-to-or-replaces-an-old-one');await push('同时看');await change(2,0);await push('Both services run.');await shot(lab,'transit-add');
  await visit('english.fltrp-wusi-six-lower-distinct-retrace-item');await push('合看');await change(2,0);await push('What colour was the pen?');await shot(lab,'clue-follow');
  await visit('english.interpret-online-safety-notice-by-sender-and-sharing-scope');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await push('Share the approved date only.');await shot(lab,'forward-scope');
  await visit('english.pep-five-upper-original-team-other-role');await push('画海报');await push('两者');await active.locator('.project-tools button').nth(6).click();await push('Sam can help with posters.');await shot(lab,'team-talents');
  await visit('english.shanghai-wusi-nine-upper-distinct-relative');await change(2,0);await push('which');await push('连读');await shot(lab,'who-which');
  await visit('english.yilin-seven-upper-distinct-school-greetings');await push('Max');await push('上午');await push("I'm Max. Good morning, Ada.");await shot(lab,'welcome-max');
  await visit('english.she54-eight-upper-distinct-margin-note-purpose');await change(3,0);await push('Finding the way');await push('看全页');await shot(lab,'margin-ideas');
  await visit('english.she54-eight-upper-distinct-two-sided-record');await push('Rent');await change(1,0);await push('Easier trips but higher rents');await shot(lab,'rent-effects');
  await visit('english.match-a-future-scene-drawing-to-the-prediction-its-visible-details-support');await push('开通日');await active.locator('.project-tools button').nth(4).click();await active.locator('.project-tools button').nth(7).click();await push('A prediction with no fixed date');await shot(lab,'transport-forecast');
  await visit('english.jieli5a-time-contrast-a-regular-clock-time-with-an-explicit-one-day-change');await change(2,0);await push('起床');await push('Eight today');await shot(lab,'timetable-shift');
  await visit('english.anticipatory-it-before-adjective-and-infinitive');await push('线索');await change(3,0);await push('Drawing is easy for us.');await shot(lab,'drawing-it');
  await visit('english.sh8-appendix-one-ing-activity-versus-two-main-verb-agreement');await push('Drawing and skating');await push('上下互换');await push('Two hobbies → are');await shot(lab,'two-hobbies');
  await visit('english.yilin-seven-upper-distinct-mass-agreement');await push('Two cups of milk');await push('上下互换');await push('Count the cups.');await shot(lab,'milk-cups');
  await visit('english.beijing-six-lower-trace-two-index-words-back-to-one-lesson');await push('下行');await change(3,0);await push('trip');await push('回看例句');await shot(lab,'trail-index');
  await visit('it.r870.013');await push('西窗');await push('执行打开');await shot(lab,'curtain-signal');
  await visit('it.r870.058');await change(4,0);await push('空闲');await shot(lab,'bike-radius');
  await visit('it.r870.070');await change(2,0);await push('采样编号');await shot(lab,'sample-ids');
  await visit('it.r870.078');await change(4,0);await change(5,1);await shot(lab,'model-dials');
  await visit('it.r870.082');await change(4,0);await shot(lab,'label-noise');
  await visit('it.r870.084');await change(3,0);await shot(lab,'word-filter');
  await visit('it.r870.092');await push('棋盘');await push('横向');await shot(lab,'pattern-runs');
  await visit('it.r870.094');await change(6,0);await push('甲');await shot(lab,'noisy-arrow');
  await visit('it.r870.102');await change(4,0);await push('故事');await shot(lab,'library-counts');
  await visit("english.match-a-rhyme-by-sound");
  await p.evaluate(()=>{
    const voices=[{lang:'en-US',localService:false}];
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
      getVoices(){return voices},
      speak(u){window.readWord=[u.voice.localService,u.voice.lang,u.rate,u.text];u.onend()},
      cancel(){},addVoice(){voices.push({lang:'en-GB',localService:true})}
    }});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text}}});
  });
  await push('读第一词');
  assert.match(await active.textContent(),/没有可用的本机英语语音/);
  assert.equal(await p.evaluate(()=>window.readWord),undefined);
  await p.evaluate(()=>speechSynthesis.addVoice());
  await push('遮住原文');
  assert.equal(await stage.locator('.dictation-line').isVisible(),false);
  await push('慢速');
  await push('读第二词');
  assert.deepEqual(await p.evaluate(()=>window.readWord),[true,'en-GB',.74,'red']);
  await push('显示原文');
  assert.equal(await stage.locator('.dictation-mask').isVisible(),false);
  await change(4,0);
  await check();
  assert.match(await active.textContent(),/后面的元音和末音相同/);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics870){
      const cls='.terra870',key=topic870Key;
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
    return {history:Object.keys(history870Labs).length,math:Object.keys(maths870Labs).length,english:Object.keys(reading870Labs).length,newLessons:topics870.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R870',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
