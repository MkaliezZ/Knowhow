// node tests/check_r871_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('biology.north-r358-activity-subject');await push('口腔上皮细胞');await push('细胞核');await change(5,0);await push('作用');await shot(lab,'open-nucleus');
  await visit('biology.pep7u-outline-label-purpose');await push('绿色叶肉细胞');await push('叶绿体');await change(5,0);await push('作用');await shot(lab,'leaf-window');
  await visit('biology.north-r358-hookes-cork');await change(3,0);await push('现代理解');await push('观察记录');await shot(lab,'cork-window');
  await visit('physics.choose-a-stage-colour-cue-that-preserves-the-required-figure-background-contrast');await push('绿光');await active.locator('.project-tools button').nth(6).click();await active.locator('.project-tools button').nth(9).click();await change(4,0);await shot(lab,'lamp-surface');
  await visit('physics.sk8u-optics-tree');await change(3.5,0);await push('凸透镜');await push('物距像距');await shot(lab,'ray-junction');
  await visit('physics.motion-sound-light');await change(6,0);await push('振动');await push('开');await push('光路');await shot(lab,'signal-observe');
  await visit('physics.suke8-lower-survey');await change(55,0);await change(16,1);await push('全长');await shot(lab,'span-measure');
  await visit('physics.suke9-lower-research');await change(1350,0);await change(5,1);await push('全程记录');await shot(lab,'orbit-delay');
  await visit('physics.suke9-upper-battery-history');await change(3,0);await push('应用记录');await push('闭合');await shot(lab,'series-cell');
  await visit('science.respiratory-organs-and-lung-model');await change(8,0);await push('下移过程');await push('气球');await shot(lab,'bottle-breath');
  await visit('science.r835.075');await change(5,0);await push('人体左肺');await push('吸气');await shot(lab,'airway-fork');
  await visit('biology.bnu-seven-lower-folio-138');await push('呼吸通路');await change(2,0);await push('图中证据');await shot(lab,'breath-route');
  await visit('biology.wet-mount-cover-and-artifacts');await change(2,0);await change(4,1);await push('标注');await shot(lab,'slide-focus');
  await visit('biology.pep7u-lab-goal-column');await change(3,0);await push('完整格');await shot(lab,'lens-square');
  await visit('biology.north-r358-tool-table');await change(35,0);await change(2,1);await push('读数');await shot(lab,'glass-level');
  await visit('math.reflect-one-destination-shortest-stop');await change(7,0);await shot(lab,'fold-road');
  await visit('math.bnu-eight-lower-shrink');await change(3,0);await shot(lab,'scale-exterior');
  await visit('math.bnu-eight-upper-surface');await push('5 与 6');await shot(lab,'unfold-box');
  await visit('math.bnu-six-lower-ribbon-side');await push('半扭转环');await shot(lab,'paper-sides');
  await visit('math.converse-swap-hypothesis-conclusion-test-counterexample');await push('检验 9');await shot(lab,'arrow-invert');
  await visit('math.link-counterexample-to-proof-goal');await push('各自角标');await shot(lab,'angle-sites');
  await visit('math.distinguish-regular-polygons-from-equal-side-only-or-equal-angle-only-shapes');await push('两者都有');await shot(lab,'regular-five');
  await visit('math.bnu-eight-upper-polynomial-check');await change(6,0);await shot(lab,'factor-dots');
  await visit('math.bnu-eight-upper-proposition-kind');await change(85,0);await shot(lab,'angle-test');
  await visit('english.capitalize-names-and-place-labels');await change(2,0);await push('大写');await push('看线索');await shot(lab,'capital-name');
  await visit('english.bj-three-lower-reset-tomorrow-for-each-dialogue');await push('Wed');await change(4,0);await push('画出间隔');await shot(lab,'days-tomorrow');
  await visit('english.sh9-family-infer-when-a-story-rule-starts-from-a-relative-time-clue');await push('9:54');await change(7,0);await push('画出间隔');await shot(lab,'open-minute');
  await visit('english.pep-three-lower-distinct-senses-action');await push('第一句');await push('feel');await push('Feel both pieces.');await shot(lab,'cloth-touch');
  await visit('english.fltrp-seven-upper-distinct-counter-offer');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await push('Keep red and cut the size.');await shot(lab,'flag-size');
  await visit('english.fltrp-seven-upper-distinct-disagree-kindly');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await push('Try our classroom.');await shot(lab,'party-hall');
  await visit('english.jieli5b-combined-food-fruit-grape-and-kind');await push('fruit');await change(2,0);await shot(lab,'fruit-branch');
  await visit('english.sh8-body-test-whether-a-nod-means-listening-or-agreement-using-the-next-turn');await push('Ben 点头');await change(3,0);await push('Ben wants to hear more.');await shot(lab,'nod-context');
  await visit('english.yilin-eight-upper-distinct-paper-imperative');await push('乙');await change(3,0);await push('Leave the last one blank.');await shot(lab,'leave-blank');
  await visit('arts.r871.001');await change(4,0);await push('大圆点');await shot(lab,'dot-fish');
  await visit('arts.r871.004');await change(4,0);await push('抬起');await shot(lab,'vein-stamp');
  await visit('arts.r871.007');await change(5,0);await push('掀开');await shot(lab,'flower-flap');
  await visit('arts.r871.010');await change(4,0);await push('分开看');await shot(lab,'paper-nose');
  await visit('arts.r871.013');await change(4,0);await push('顺着边走');await shot(lab,'scarf-border');
  await visit('arts.r871.002');await change(4,0);await push('蓝绿');await shot(lab,'clay-button');
  await visit('biology.jishao-r357-career-not-birth');await change(12,0);await push('亩产量');await change(8000,1);await shot(lab,'rice-plots');
  await visit('biology.north-r358-event-year');await change(1771,0);await push('1771 年记录');await shot(lab,'air-study');
  await visit('biology.materia-medica-biography');await change(3,0);await push('整理成果');await push('三项对照');await shot(lab,'herbal-files');
  await visit('english.beijing-five-lower-preserve-one-of-and-the-place-boundary-in-a-city-caption');await change(4,0);await push('加入对照');await push('Among the largest in town');await shot(lab,'town-parks');
  await visit('english.fltrp-nine-upper-distinct-paired-comparison');await change(4,0);await push('原句');await push('More waiting, less time left');await shot(lab,'wait-vs-time');
  await visit('english.yilin-seven-lower-distinct-exclamation-head');await push('程度');await push('How');await push('主语在前');await push('!');await shot(lab,'how-fast');
  await visit('english.pep-three-lower-distinct-board');await push('第二句');await change(2,0);await push('Canada');await shot(lab,'profile-origin');
  await visit('english.pep-five-upper-original-newcomer-help');await push('第二句');await change(1,0);await push('Skating');await shot(lab,'profile-goal');
  await visit('english.fltrp-eight-upper-distinct-self-map');await push('第二句');await change(1,0);await push('I can draw curls.');await shot(lab,'profile-skill');
  await visit('english.read-world-surface-share-and-keep-the-denominator');await push('全部地表图格');await change(71,0);await push('About 71 cells in 100');await shot(lab,'ocean-denominator');
  await visit('english.she-eight-lower-distinct-budget-share');await push('Budget · 200');await change(30,0);await push('60 yuan planned');await shot(lab,'charity-plan');
  await visit('english.she-eight-lower-distinct-survey-scope');await push('30 respondents');await change(20,0);await push('20% of respondents');await shot(lab,'survey-base');
  await visit('arts.r871.008');await change(4,0);await push('合上');await shot(lab,'kitten-tab');
  await visit('arts.r871.011');await change(4,0);await push('再多些');await shot(lab,'willow-dots');
  await visit('arts.r871.014');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await shot(lab,'greeting-fold');
  await visit('arts.r871.017');await change(2,0);await push('翻面');await shot(lab,'flip-tiles');
  await visit('arts.r871.020');await change(3,0);await push('中间高');await push('剪影');await shot(lab,'roof-profile');
  await visit('arts.r871.023');await change(4,0);await push('侧光');await shot(lab,'cloud-pulp');
  await visit('chemistry.beijing-nine-upper-bj-algebra');await push('左2 右3');await change(3,0);await change(2,1);await push('系数关系');await shot(lab,'atom-counts');
  await visit('chemistry.beijing-nine-upper-coefficient-audit');await change(4,0);await change(4,1);await change(2,2);await push('最简比');await shot(lab,'reduce-equation');
  await visit('chemistry.hujiao-nine-upper-folio-126');await change(6,0);await change(4,1);await push('逐种查');await shot(lab,'particle-missing');
  await visit('chemistry.explain-water-composition-from-product-identities-and-conditions-of-volume-inference');await change(15,0);await change(25,1);await push('已附');await push('体积');await shot(lab,'gas-recovery');
  await visit('chemistry.hujiao-nine-upper-folio-84');await change(3,0);await push('分解后');await push('原子');await shot(lab,'atoms-before');
  await visit('chemistry.hujiao-nine-upper-folio-85');await change(11,0);await change(6,1);await push('组装水分子');await shot(lab,'rebuild-water');
  await visit('chemistry.distinguish-a-chemist-measured-data-from-an-industrial-process-contribution');await push('侯德榜');await change(2,0);await push('联产产品');await push('按记录');await shot(lab,'scientist-hall');
  await visit('chemistry.hujiao-nine-upper-folio-7');await change(3,0);await push('论据');await push('按资料');await shot(lab,'archive-claim');
  await visit('chemistry.hujiao-nine-upper-folio-8');await change(2,0);await push('译介');await push('按资料');await shot(lab,'translation-role');
  await visit('chemistry.hujiao-nine-upper-folio-32');await push('铁表面');await change(4,0);await push('加成分报告');await push('解释');await shot(lab,'matter-notes');
  await visit('chemistry.read-the-scope-of-a-material-comparison-chart');await change(2,0);await push('耐热');await push('补回本行');await shot(lab,'material-row');
  await visit('chemistry.separate-lighting-device-materials-from-repeated-energy-inputs');await change(6,0);await push('正常供能');await push('储量变化');await shot(lab,'lamp-supply');
  await visit('math.sort-digits-subtract-iterate');await push('相减');await shot(lab,'digit-extremes');
  await visit('math.bnu-two-upper-clue-box');await change(6,0);await shot(lab,'number-clues');
  await visit('math.pep6b-finish-order');await push('合并');await shot(lab,'finish-order');
  await visit('math.same-boat-extra-load');await change(225,0);await shot(lab,'basket-load');
  await visit('math.prove-calendar-block-product-difference-from-row-and-column-steps');await change(7,0);await shot(lab,'grid-steps');
  await visit('math.divide-same-base-powers-by-cancelling-repeated-factors');await change(4,0);await shot(lab,'power-cancel');
  await visit('math.bnu-seven-upper-scale');await change(5,0);await shot(lab,'leading-digit');
  await visit('math.pep5a-below-one');await push('3.2÷3');await shot(lab,'share-quotient');
  await visit('math.fraction-sum-mixed-decimal-choose-exact-notation');await change(7,0);await shot(lab,'fraction-grid-add');
  await visit('math.pep5a-operation-sense');await change(7,0);await shot(lab,'pen-total');
  await visit('math.compare-two-variable-unit-yields-by-dividing-normalized-quantities');await change(6,0);await shot(lab,'area-density');
  await visit('math.sh54-3a-compare-pooled-demand-and-capacity');await change(35,0);await shot(lab,'coach-capacity');
  await visit('english.beijing-six-lower-write-a-scrapbook-caption-as-a-hope');await push('Paint a landscape');await change(3,0);await push('A painting');await shot(lab,'future-portrait');
  await visit('english.yilin-nine-upper-distinct-painter-profile-wrap');await change(2,0);await push('记录');await push('The dive looks lively.');await shot(lab,'bird-review');
  await visit('english.sflep-nine-lower-contrast-one-memory-with-an-old-habit');await push('过去');await change(7,0);await push('Once in May');await shot(lab,'past-habit');
  await visit('english.fltrp-eight-lower-distinct-suggestion-question');await push('How about');await push('make a map');await push('-ing');await shot(lab,'how-about');
  await visit('english.lujiao-pep-wusi-nine-whole-distinct-verdict');await change(2,0);await push('补救或决定');await push('We start at five.');await shot(lab,'stage-decision');
  await visit('english.yilin-eight-upper-distinct-wild-data');await change(2,0);await push('四月');await push('No trend can be confirmed.');await shot(lab,'bird-count');
  await visit('english.beijing-four-upper-find-which-help-worked');await push('放大字号');await change(1,0);await push('Larger print helped.');await shot(lab,'larger-print');
  await visit('english.sh9-ideas-choose-a-note-that-demonstrates-how-an-idea-solved-a-defined-problem');await push('开放还书箱');await change(1,0);await push('Seven books after closing');await shot(lab,'return-slot');
  await visit('english.yilin-eight-lower-enough-order');await change(6,0);await push('八人组');await push('enough');await shot(lab,'chair-limit');
  await visit('arts.r871.025');await push('海星');await push('转五分之一圈');await shot(lab,'star-turn');
  await visit('arts.r871.030');await change(1,0);await change(3,1);await push('陶塑');await shot(lab,'clay-figure');
  await visit('arts.r871.035');await change(3,0);await push('跟着扫帚');await shot(lab,'broom-hands');
  await visit('arts.r871.040');await change(2,0);await change(3,1);await shot(lab,'clay-offset');
  await visit('arts.r871.041');await change(5,0);await push('压凹纹');await shot(lab,'clay-carving');
  await visit('arts.r871.043');await change(8,0);await push('放在柱内');await push('显示');await shot(lab,'bars-flowers');
  await visit('english.bnu8l-turn-an-emoji-reading-question-into-a-checkable-text-target');await change(2,0);await push('How many, and why?');await push('有依据');await shot(lab,'book-marks');
  await visit('english.sh9-twain-distinguish-an-authors-verified-name-from-an-illustration-based-prediction');await change(2,0);await push('What did each person do?');await push('待核实');await shot(lab,'door-writer');
  await visit('english.art-label-identify-creator-work-and-form');await change(1,0);await push('读展签');await push('Artist: Bo Lin');await shot(lab,'artist-field');
  await visit('english.fltrp-wusi-eight-upper-distinct-material-role');await change(2,0);await push('读展签');await push('It acts as a bridge.');await shot(lab,'pencil-bridge');
  await visit('english.test-english-flashcards-by-retrieval-and-an-unseen-example');await change(2,0);await push('新例');await push('desk');await shot(lab,'desk-recall');
  await visit('english.kepu8-learner-keep-usage-cues-in-an-english-vocabulary-notebook');await change(2,0);await push('新例');await push('got used to sitting here');await shot(lab,'used-seat');
  await visit('arts.r871.044');await change(4,0);await push('内卷');await push('与左边对应');await shot(lab,'mask-axis');
  await visit('arts.r871.047');await change(2,0);await push('添尾');await shot(lab,'ink-bird');
  await visit('arts.r871.050');await change(3,0);await shot(lab,'travel-pod');
  await visit('science.r835.006');await change(4,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(5).click();await push('协调');await shot(lab,'action-frames');
  await visit('science.soil-air-pore-bubbles');await change(4,0);await change(3,1);await push('孔隙');await push('全部干孔');await shot(lab,'soil-air');
  await visit('science.soil-components-and-collection');await push('浸水记录');await change(2,0);await push('已附');await shot(lab,'soil-evidence');
  await visit('science.r841.006');await push('北斗');await change(90,0);await push('展开');await push('转过90°');await shot(lab,'sky-turn');
  await visit('science.capillary-water-wick');await change(5,0);await push('连续');await push('容易润湿');await change(4,1);await shot(lab,'wick-height');
  await visit('science.mechanical-support-shape');await change(5,0);await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await push('横截面');await shot(lab,'load-profiles');
  await visit('math.recover-a-baseline-period-average-from-a-combined-total-and-a-rate-change');await change(105,0);await shot(lab,'month-mean');
  await visit('math.bnu-two-lower-stack-ratio');await change(700,0);await shot(lab,'paper-stack');
  await visit('math.jj4a-bn-hundred-million');await change(80,0);await shot(lab,'million-step');
  await visit('math.pep6b-remaining-paper');await change(9,0);await shot(lab,'day-total');
  await visit('math.separate-fixed-and-share');await push('入库');await shot(lab,'supply-stock');
  await visit('math.system-mix-by-conserving-component-and-total-mass');await change(60,0);await shot(lab,'mass-shares');
  await visit('english.beijing-four-lower-read-a-stress-mark-and-a-sentence-arrow-separately');await push('降调例');await push('第一拍');await push('合上');await push('Same stressed syllable');await shot(lab,'pitch-end');
  await visit('english.answer-what-is-that-at-the-zoo');await change(4,0);await change(1,1);await push('在左');await push('that');await shot(lab,'distant-cat');
  await visit('english.beijing-six-upper-notice-unreleased-stops-across-words');await push('黑色书包');await change(2,0);await push('显示');await push('Link to b without an extra vowel.');await shot(lab,'black-bag');
  await visit('english.indefinite-compounds-reference-and-scope');await push('人');await push('某个');await push('kind');await shot(lab,'someone-kind');
  await visit('english.fl54-nine-recover-the-verb-behind-an-english-check');await push('看记录');await push("didn't");await push('they');await push('Yes, they did.');await shot(lab,'june-visit');
  await visit('english.kepu8-lower-classify-a-book-by-form');await change(2,0);await push('剧本');await push('Stage directions');await shot(lab,'stage-lines');
  await visit('english.yilin-seven-lower-distinct-nature-design');await push('webbed feet');await push('swim fins');await change(2,0);await push('Check the push in water.');await shot(lab,'swim-fins');
  await visit('english.shanghai-wusi-nine-upper-distinct-stamps');await push('wood');await push('build walls');await push('a square studio');await push('Artists use the studio.');await shot(lab,'wood-studio');
  await visit('english.pep-six-upper-original-report-speaker');await push('Bo and Kim');await push('are');await push('提问');await shot(lab,'be-switch');
  await visit('english.jieli5a-life-describe-two-simultaneous-local-activities-without-generalizing');await change(4,0);await push('At school');await push('此刻');await shot(lab,'actions-now');
  await visit('english.beijing-six-upper-mark-stress-for-a-correction');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await change(3,0);await shot(lab,'teacher-beat');
  await visit('english.yilin-seven-lower-distinct-novelist-interview');await change(2,0);await push('came');await shot(lab,'came-out');
  await visit('arts.r871.052');await change(4,0);await push('蓝');await shot(lab,'city-tone');
  await visit('arts.r871.054');await change(3,0);await push('表盘和指针');await shot(lab,'clock-walk');
  await visit('arts.r871.056');await push('两面都有');await push('从后面');await shot(lab,'two-faces');
  await visit('arts.r871.058');await change(4,0);await change(2,1);await shot(lab,'screen-shadow');
  await visit('arts.r871.064');await change(4,0);await push('波动');await shot(lab,'arch-water');
  await visit('arts.r871.068');await change(4,0);await change(3,1);await shot(lab,'stage-beam');
  await visit('science.pollution-identify-source-pathway-and-control');await push('风向右');await change(6,0);await change(3,1);await push('双点差值');await shot(lab,'wind-trace');
  await visit('science.r835.041');await push('氮元素');await push('动物取食');await change(4,0);await shot(lab,'food-nitrogen');
  await visit('biology.bnu-seven-lower-folio-142');await change(0,0);await change(3,1);await push('支气管');await shot(lab,'label-review');
  await visit('biology.bnu-seven-lower-folio-143');await push('观察计数');await push('观察表');await change(3,0);await push('附成果');await shot(lab,'task-output');
  await visit('biology.jishao-eight-upper-figure-number');await change(33,0);await push('图 5-3');await push('局部');await change(2,1);await shot(lab,'diagram-key');
  await visit('science.frame-shape-stability-and-load');await push('斜撑');await change(6,0);await push('并排');await shot(lab,'brace-test');
  await visit('math.sh54-2b-divide-before-adding-or-subtracting');await push('先除');await shot(lab,'divide-first');
  await visit('math.calculator-clear-check-estimate-input');await push('改正输入');await shot(lab,'key-entry');
  await visit('math.parentheses-fraction-sign');await push('括号减');await shot(lab,'adjust-brackets');
  await visit('math.recover-missing-factor-swap');await change(7,0);await shot(lab,'nine-columns');
  await visit('math.quantify-an-omitted-distributive-copy');await change(4,0);await shot(lab,'missed-term');
  await visit('math.subtract-fraction-bracket');await push('合计');await shot(lab,'rope-twelfths');
  await visit('math.pep2b-hundred-band');await change(534,0);await shot(lab,'paper-count');
  await visit('math.sample-days-estimate');await change(15,0);await shot(lab,'open-time-estimate');
  await visit('math.jj4a-bn-input-check');await push('20196');await shot(lab,'estimate-digits');
  await visit('math.pep5a-rounded-quotient');await change(3,0);await shot(lab,'repeat-round');
  await visit('math.width-ratio-rounding');await change(3,0);await shot(lab,'ratio-round');
  await visit('math.classify-a-historical-unit-by-the-quantity-measured');await push('秤');await shot(lab,'grain-tools');
  await visit('math.separate-current-and-cumulative-totals-in-two-round-branching');await change(3,0);await shot(lab,'invite-round');
  await visit('math.prove-minimum-notification-rounds-by-doubling-and-constructing-a-schedule');await change(4,0);await shot(lab,'message-rounds');
  await visit('math.locate-a-counterexample-in-a-peer-review-of-a-rhythm-timeline');await change(2,0);await shot(lab,'time-break');
  await visit('math.jj4a-choose-load');await change(21,0);await shot(lab,'last-trip');
  await visit('math.check-room-upgrades-by-preserving-beds-and-room-count');await change(2,0);await shot(lab,'room-swap');
  await visit('english.jieli5a-subject-read-on-and-from-to-with-their-proper-weekday-scope');await push('B');await change(2,0);await shot(lab,'schedule-span');
  await visit('english.height-then-now');await change(1,0);await push('was');await push('并列');await shot(lab,'height-past');
  await visit('english.fltrp-wusi-six-upper-distinct-number');await change(2,0);await push('have got');await push('显示');await shot(lab,'have-person');
  await visit('english.jieli5a-festival-identify-the-caller-and-the-referent-of-your-in-a-family-call');await push('Bo');await change(5,0);await push('Bo is on the phone.');await shot(lab,'caller-id');
  await visit('english.yilin-eight-upper-distinct-seasonal-pattern');await change(2,0);await push('动作');await push('拆句');await shot(lab,'scene-verbs');
  await visit('english.sflep-eight-upper-close-a-neighbourhood-speech-with-an-audience-action');await change(3,0);await push('号召');await push('Bring your own bag.');await shot(lab,'action-fold');
  await visit('english.fltrp-seven-upper-distinct-preference-order');await push('甲在前');await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'prefer-swim');
  await visit('english.luke4a-rebuild-weekday-spelling-before-the-shared-day-ending');await change(1,0);await push('看提示');await shot(lab,'crossword-day');
  await visit('english.fltrp-wusi-six-lower-distinct-context-wool');await push('wool');await change(2,0);await push('展开例句');await push('woollen');await shot(lab,'wool-clue');
  await visit('english.write-a-short-english-diary-with-a-decision-and-an-outcome');await change(2,0);await push('完整记录');await push('I chose to stay inside.');await shot(lab,'diary-film');
  await visit('english.she54-seven-lower-distinct-communication-channel');await change(2,0);await push('Text');await push('Send the spelling in writing.');await shot(lab,'message-channel');
  await visit('english.yilin-eight-upper-distinct-headline-cause');await change(2,0);await push('完整记录');await push('The fair moved indoors.');await shot(lab,'news-scope');
  await visit('english.pep-seven-lower-distinct-ing-spelling');await push('lie');await push('ie 换 y');await change(3,0);await shot(lab,'ending-ing');
  await visit('english.fltrp-seven-lower-distinct-double-title');await change(2,0);await push('令人愉快');await push('Taste and kindness');await shot(lab,'sweet-meaning');
  await visit('english.fltrp-nine-upper-distinct-degree-front');await push('还原');await change(2,0);await push('Keep were.');await shot(lab,'invert-order');
  await visit('english.jieli4-vocab-decide-whether-late-fits-the-listed-start-time');await change(15,0);await change(10,1);await change(20,2);await shot(lab,'team-late');
  await visit('english.starting-line-g2l-distinguish-teen-minute-words-from-tens-in-a-printed-time');await push('forty');await change(40,0);await shot(lab,'forty-minutes');
  await visit('english.place-a-completed-event-before-a-by-the-time-reference');await change(8,0);await change(14,1);await shot(lab,'train-before');
  await visit('english.beijing-three-lower-audit-five-vowel-word-baskets');await push('pot');await change(4,0);await push('对齐');await shot(lab,'picnic-vowels');
  await visit('english.jieli6a-follow-a-model-fall-or-rise-in-travel-questions');await push('询问地点');await push('下降');await push('看标记');await shot(lab,'travel-pitch');
  await visit('english.quantifier-some-any-offer');await change(4,0);await push('招待');await push('some');await shot(lab,'tea-level');
  await visit('english.read-an-english-fraction-and-mixed-number');await change(1,0);await change(4,1);await change(3,2);await shot(lab,'fraction-words');
  await visit('english.check-alternating-line-lengths-by-pronounced-syllables');await change(2,0);await change(5,1);await push('分音节');await shot(lab,'syllable-lines');
  await visit('english.choose-a-degree-adverb-that-matches-a-description');await change(1,0);await push('slightly');await shot(lab,'cold-degree');
  await visit('arts.r871.070');await change(75,0);await push('显示');await shot(lab,'circle-birds');
  await visit('arts.r871.074');await push('第三格');await push('圆徽章');await shot(lab,'close-up-panel');
  await visit('arts.r871.078');await change(5,0);await push('显示');await shot(lab,'tower-taper');
  await visit('arts.r871.082');await change(4,0);await shot(lab,'soft-watercolor');
  await visit('arts.r871.073');await change(4,0);await shot(lab,'river-frame');
  await visit('arts.r871.081');await change(3,0);await change(2,1);await push('空形');await shot(lab,'sky-shape');
  await visit('arts.r871.088');await change(4,0);await change(2,1);await push('显示');await shot(lab,'village-road');
  await visit('arts.r871.096');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'ribbon-path');
  await visit('arts.r871.100');await change(4,0);await push('沿南侧绕行');await shot(lab,'campus-crossing');
  await visit('arts.r871.067');await change(2,0);await push('四格');await shot(lab,'motif-zoom');
  await visit('arts.r871.090');await change(3,0);await push('重复局部');await shot(lab,'bookmark-motif');
  await visit('arts.r871.095');await change(6,0);await push('蝴蝶装');await shot(lab,'paper-binding');
  await visit('arts.r871.101');await change(3,0);await push('金字塔外棱');await shot(lab,'pyramid-lines');
  await visit('arts.r871.104');await change(6,0);await push('门柱在前');await shot(lab,'car-pillars');
  await visit('arts.r871.105');await change(6,0);await change(6,1);await shot(lab,'ball-wall');
  await visit('arts.r871.107');await push('庑殿上层');await push('斜看');await shot(lab,'roof-ridge');
  await visit('arts.r871.108');await change(5,0);await push('两者');await shot(lab,'arch-window');
  await visit('arts.r871.111');await change(6,0);await push('两层');await shot(lab,'relief-depth');
  await visit('arts.r871.109');await change(5,0);await push('开花');await shot(lab,'blossom-panels');
  await visit('arts.r871.110');await push('第三格');await push('去教室');await shot(lab,'shot-plan');
  await visit('arts.r871.112');await change(5,0);await change(3,1);await push('隐藏');await shot(lab,'flower-hole');
  for(const [id,choice,n] of [['arts.r871.067','四格',3],['arts.r871.090','重复局部',5]]){
    await visit(id);
    const first=await active.locator('.project-stage').innerHTML();
    await push(choice);
    await change(n);
    const adjusted=await stage.innerHTML();
    assert.notEqual(first,adjusted);
    await active.locator('.topic-head button').first().click();
    assert.equal(await stage.innerHTML(),first);
  }
  await visit("biology.north-r358-activity-subject");
  await push('口腔上皮细胞');
  await chooseDiagram(1,2);
  await push('作用');
  assert.match(await active.locator('.topic-result').textContent(),/细胞核.*含有遗传物质/);
  await change(3);
  await chooseDiagram(2,4);
  assert.match(await active.locator('.topic-result').textContent(),/细胞核.*4 级/);
  await push('绿色叶肉细胞');
  await chooseDiagram(1,5);
  assert.match(await active.locator('.topic-result').textContent(),/叶绿体.*光合作用/);
  await push('口腔上皮细胞');
  assert.match(await active.locator('.topic-result').textContent(),/此动物细胞没有该结构/);
  await visit("english.sflep-seven-lower-agree-with-one-influence-but-question-an-only-claim");
  await p.evaluate(()=>{
    const voices=[{lang:'en-US',localService:false}];
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
      getVoices(){return voices},
      speak(u){window.readWord=[u.voice.localService,u.voice.lang,u.rate,u.text];u.onend()},
      cancel(){},addVoice(){voices.push({lang:'en-GB',localService:true})}
    }});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text}}});
  });
  await push('读第一句');
  assert.match(await active.textContent(),/没有可用的本机英语语音/);
  assert.equal(await p.evaluate(()=>window.readWord),undefined);
  await p.evaluate(()=>speechSynthesis.addVoice());
  await push('遮住原文');
  assert.equal(await stage.locator('.dictation-line').isVisible(),false);
  await push('慢速');
  await push('读第二句');
  assert.deepEqual(await p.evaluate(()=>window.readWord),[true,'en-GB',.74,'But my teacher also helped me.']);
  await push('显示原文');
  assert.equal(await stage.locator('.dictation-mask').isVisible(),false);
  await check();
  assert.match(await active.textContent(),/反对的是 only/);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics871){
      const cls='.terra871',key=topic871Key;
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
    return {science:Object.keys(lab871Labs).length,math:Object.keys(maths871Labs).length,english:Object.keys(reading871Labs).length,newLessons:topics871.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R871',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
