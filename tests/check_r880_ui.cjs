// node tests/check_r880_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('english.family-before-after-routine-sequence');await push('after');await change(2,0);await shot(lab,'before-after');
  await visit('english.give-landmark-route-in-order');await push('park');await change(3,0);await shot(lab,'read-turn');
  await visit('english.plant-care-read-and-do-sequence');await push('Water them.');await change(2,0);await shot(lab,'plant-directions');
  await visit('math.median-ordered');await change(12,0);await push('六项');await shot(lab,'median-links');
  await visit('it.count-code-capacity-with-a-fixed-symbol-set');await change(3,0);await change(3,1);await shot(lab,'class-labels');
  await visit('it.encode-and-reconstruct-an-image-with-a-shared-scan-order');await change(4,0);await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await shot(lab,'pixel-scan');
  await visit('it.infer-a-period-from-a-time-ordered-log');await change(7,0);await push('蓝蓝白金');await push('揭开');await shot(lab,'signal-period');
  await visit('it.count-work-as-collection-grows');await change(10,0);await change(7,1);await shot(lab,'first-value');
  await visit('it.benchmark-two-search-methods-fairly');await change(9,0);await push('翻查次序');await shot(lab,'search-cost');
  await visit('it.identify-signal-in-rule-action-out');await push('右转');await change(2,0);await shot(lab,'cart-logic');
  await visit('it.separate-two-state-signal-from-measured-value');await push('开');await change(118,0);await shot(lab,'angle-switch');
  await visit('it.turn-measurement-into-switch-by-threshold');await change(40,0);await push('不超过 40');await shot(lab,'light-threshold');
  await visit('it.combine-switch-conditions-and-or-not');await push('A 开');await push('B 关');await push('或');await shot(lab,'gate-logic');
  await visit('it.test-controller-with-recorded-input-sequence');await change(5,0);await push('超过 28');await shot(lab,'fan-replay');
  await visit('it.protocol-encode-order-reassemble');await change(3,0);await push('三一二');await push('按编号');await shot(lab,'card-packets');
  await visit('it.encode-color-pixels-with-a-palette');await change(6,0);await push('8 色');await change(3,1);await shot(lab,'color-bits');
  await visit('it.filter-records-by-field-conditions');await change(6,0);await push('东');await shot(lab,'shelf-filter');
  await visit('it.sort-whole-records-and-average-a-range');await push('按气温');await push('周一');await shot(lab,'mean-rows');
  await visit('it.compare-multiple-scores-on-radar-axes');await push('收纳');await change(5,0);await shot(lab,'axis-radar');
  await visit('it.read-trend-on-a-time-axis');await change(4,0);await change(5,1);await shot(lab,'local-trend');
  await visit('it.choose-a-part-to-whole-display');await change(15,0);await push('40 人');await shot(lab,'share-area');
  await visit('it.narrow-an-ordered-search-after-each-comparison');await change(1,0);await change(2,1);await push('首尾对调');await shot(lab,'search-window');
  await visit('it.place-the-smallest-remaining-item-in-selection-sort');await change(1,0);await change(4,1);await shot(lab,'minimum-round');
  await visit('it.trace-a-neighbor-swap-pass-in-bubble-sort');await change(3,0);await push('交错');await shot(lab,'bubble-step');
  await visit('it.reassemble-ordered-ranges-after-bucket-sorting');await change(19,0);await push('拼接');await shot(lab,'bucket-merge');
  await visit('it.advance-a-two-term-recurrence-without-losing-the-old-pair');await change(4,0);await push('同时替换');await shot(lab,'update-order');
  await visit('it.test-a-one-stroke-route-by-connectedness-and-odd-ends');await push('加一条');await push('甲');await change(3,0);await shot(lab,'bridge-path');
  await visit('it.extend-a-shortest-route-through-reachable-predecessors');await change(7,0);await change(2,1);await push('看全程');await shot(lab,'path-sums');
  await visit('it.compute-grid-updates-from-one-saved-generation');await change(3,0);await change(7,1);await push('只读旧行');await shot(lab,'grid-step');
  await visit('it.map-a-measured-range-to-output-levels');await change(81,0);await push('首尾反接');await shot(lab,'light-range');
  await visit('it.count-an-arrival-on-a-state-change');await change(9,0);await push('中间再离开');await shot(lab,'rising-edge');
  await visit('it.apply-a-transition-rule-to-the-current-state');await push('详情');await change(4,0);await push('经过');await shot(lab,'touch-events');
  await visit('it.prioritize-a-stop-condition-in-a-simulation');await change(9,0);await change(2,1);await push('已选择');await shot(lab,'stop-model');
  await visit('it.adjust-a-model-parameter-using-labeled-training-errors');await change(5,0);await push('留出组');await shot(lab,'holdout-line');
  await visit('it.predict-a-next-token-from-context-specific-counts');await push('松');await change(10,0);await shot(lab,'next-card');
  await visit('it.combine-context-using-position-specific-attention-weights');await push('位置五');await change(6,0);await shot(lab,'attention-weights');
  await visit('it.isolate-decoding-temperature-from-training-data-and-prompt');await change(1.5,0);await change(82,1);await shot(lab,'sampling-temp');
  await visit('it.trace-a-sliding-filter-to-extract-local-image-features');await change(3,0);await push('−1，1');await push('亮暗变化');await shot(lab,'local-window');
  await visit('it.compare-feature-vectors-under-one-similarity-measure');await change(4,0);await change(5,1);await push('同一特征');await shot(lab,'feature-space');
  await visit('it.propagate-features-through-a-small-network');await change(3,0);await change(5,1);await push('上路');await shot(lab,'node-flow');
  await visit('it.build-labeled-class-references-and-check-ambiguous-assignments');await change(6,0);await push('8 和 10');await shot(lab,'class-centers');
  await visit('it.validate-a-linear-regression-on-new-numeric-records');await change(4,0);await change(16,1);await shot(lab,'regression-gap');
  await visit('it.replay-top-disc-moves-and-check-the-next-destination');await change(3,0);await push('甲到乙');await shot(lab,'disk-trace');
  await visit('it.retain-the-largest-value-seen-in-a-single-pass');await change(7,0);await change(2,1);await shot(lab,'max-record');
  await visit('it.enumerate-count-pairs-under-a-fixed-total');await change(4,0);await change(20,1);await shot(lab,'wheel-cases');
  await visit('it.count-dense-connection-weights-by-adjacent-layer-shapes');await change(3,0);await change(2,1);await change(4,2);await push('另计');await shot(lab,'layer-weights');
  await visit('science.apparent-sky-motion-earth-rotation');await change(9,0);await push('远处固定');await shot(lab,'rotating-ground');
  await visit('science.local-solar-time-and-beijing-standard-time');await change(12,0);await change(90,1);await shot(lab,'solar-clock');
  await visit('science.earth-axis-orbit-almost-parallel');await change(38,0);await push('固定方向');await shot(lab,'orbit-axis');
  await visit('science.seasonal-night-sky-direction-relative-sun');await change(62,0);await push('半年后对照');await shot(lab,'opposite-orbit');
  await visit('science.moon-reflected-light');await change(120,0);await push('太阳照明');await shot(lab,'lunar-light');
  await visit('science.mars-signal-delay-round-trip');await change(21,0);await change(12,1);await shot(lab,'mars-delay');
  await visit('science.planet-order-inner-outer-model');await change(6,0);await push('外侧');await shot(lab,'planet-order');
  await visit('science.rough-east-west-shadow-reference');await change(9,0);await push('指影子');await shot(lab,'shadow-heading');
  await visit('science.track-sun-position-through-day');await change(15,0);await push('晴朗');await shot(lab,'sun-diary');
  await visit('science.sky-view-safe-day-evening');await change(18,0);await push('晴朗');await shot(lab,'evening-sky');
  await visit('science.solar-collector-color-angle-reflector');await change(35,0);await push('深');await push('有');await shot(lab,'collector-angle');
  await visit('science.distinguish-projected-shadows-from-pinhole-images');await change(11,0);await push('开');await change(5,1);await shot(lab,'shadow-pinhole');
  await visit('science.pinhole-inverted-light-path');await change(8,0);await push('两端');await change(4,1);await shot(lab,'pinhole-path');
  await visit('science.shadow-size-vary-one-distance');await change(6,0);await change(2,1);await shot(lab,'point-shadow');
  await visit('science.light-passage-transparency');await change(90,0);await push('磨砂板');await shot(lab,'clear-screen');
  await visit('science.light-source-vs-reflection-test');await change(10,0);await push('独立灯');await shot(lab,'light-off');
  await visit('science.refraction-light-bending');await change(40,0);await push('两束');await shot(lab,'air-water-rays');
  await visit('science.cloud-cover-tenths-estimate');await change(6,0);await push('分散');await shot(lab,'cloud-tenths');
  await visit('science.cloud-movement-fixed-landmark');await change(13,0);await push('平移');await shot(lab,'cloud-motion');
  await visit('science.weather-time-location-record');await change(14,0);await push('山脚');await shot(lab,'site-readings');
  await visit('science.draw-and-check-climate-graphs');await change(7,0);await push('同图');await shot(lab,'monthly-climate');
  await visit('science.weather-temperature-range-observed');await change(16,0);await push('隔两小时');await shot(lab,'hourly-max');
  await visit('science.connected-water-cycle-route');await change(65,0);await push('地下');await shot(lab,'water-infiltration');
  await visit('science.water-stores-and-cross-boundary-cycle');await change(82,0);await push('地表');await shot(lab,'water-runoff');
  await visit('science.rain-snow-formation-and-flood-drought');await change(83,0);await push('冷层');await shot(lab,'rain-layer');
  await visit('science.layer-order-disturbance-check');await change(5,0);await push('整体倒转');await shot(lab,'layers-flip');
  await visit('science.running-water-erosion-and-landforms');await change(72,0);await change(3,1);await shot(lab,'erosion-trace');
  await visit('science.natural-diary-dated-observation');await change(6,0);await push('漏记一天');await shot(lab,'daily-object');
  await visit('science.season-from-several-local-records');await change(9,0);await push('多种线索');await shot(lab,'season-clues');
  await visit('science.ocean-land-distribution-estimate');await change(80,0);await push('乙');await shot(lab,'sea-sampling');
  await visit('science.volume-saltwater-freshwater-subsets');await change(18,0);await push('只看淡水');await shot(lab,'water-stock');
  await visit('science.air-thermal-expansion-flex-boundary');await change(3,0);await push('仅升温');await shot(lab,'moving-air');
  await visit('science.apply-dry-air-volume-fractions');await change(700,0);await push('氧气');await shot(lab,'air-fractions');
  await visit('science.compare-water-and-air-properties');await change(6,0);await change(8,1);await shot(lab,'vessel-width');
  await visit('science.boiling-temperature-and-state-change');await change(52,0);await change(105,1);await shot(lab,'boil-curve');
  await visit('science.freezing-point-and-volume-change');await change(58,0);await change(60,1);await shot(lab,'freezing-point');
  await visit('science.freezing-water-expands-space');await change(95,0);await change(70,1);await shot(lab,'ice-expansion');
  await visit('science.dew-and-frost-formation');await change(-5,0);await push('较多');await shot(lab,'dew-frost');
  await visit('science.evaporation-surface-wind');await change(70,0);await push('加风');await shot(lab,'drying-rate');
  await visit('science.dissolving-recovery-and-separation');await change(65,0);await change(4,1);await shot(lab,'salt-mass');
  await visit('science.solubility-limit-and-fair-test');await change(6,0);await change(4,1);await shot(lab,'dissolution-limit');
  await visit('science.liquid-oil-water-layering');await change(83,0);await push('油滴');await shot(lab,'settled-layers');
  await visit('science.select-water-cleanup-by-impurity-form');await change(3,0);await change(72,1);await shot(lab,'filter-grid');
  await visit('science.water-thermal-expansion-no-state-change');await change(33,0);await push('较细');await shot(lab,'thermal-level');
  await visit('science.building-model-task-design-and-test');await change(6,0);await change(4,1);await shot(lab,'base-load');
  await visit('science.check-balance-with-object-and-lines-of-action');await change(7,0);await change(3,1);await shot(lab,'paired-forces');
  await visit('science.engineering-prediction-check-model-limits');await change(5,0);await change(58,1);await shot(lab,'door-width');
  await visit('science.paper-parts-layout-motion-clearance');await change(60,0);await change(88,1);await shot(lab,'swinging-door');
  await visit('science.feedback-check-target-level-loop');await change(8,0);await change(3,1);await shot(lab,'feedback-loop');
  await visit('science.leak-rate-water-conservation-model');await change(8,0);await change(4,1);await shot(lab,'leak-volume');
  await visit('science.operation-throughput-bottleneck-queues');await change(6,0);await change(9,1);await shot(lab,'production-count');
  await visit('science.compare-sunlight-warming-of-black-and-white-paper-bags');await change(7,0);await push('同条件');await shot(lab,'bag-heating');
  await visit('science.solar-thermal-collector-water-path');await change(11,0);await change(150,1);await push('留空隙');await shot(lab,'water-collector');
  await visit('science.independent-groups-replication');await change(5,0);await change(2,1);await shot(lab,'shared-bias');
  await visit('science.design-criteria-vs-constraints');await change(4,0);await change(6,1);await push('丙');await shot(lab,'block-budget');
  await visit('science.use-object-access-different-users');await change(6,0);await push('小风');await push('放大字');await shot(lab,'reach-label');
  await visit('science.look-from-other-side-hidden-part');await change(2,0);await push('有窗');await shot(lab,'observation-face');
  await visit('science.circuit-hidden-pairs-by-testing');await change(6,0);await push('正常');await push('候选甲');await shot(lab,'hidden-path');
  await visit('science.choose-materials-for-parts-using-test-evidence');await change(7,0);await push('乙');await shot(lab,'sample-purpose');
  await visit('science.choose-wire-materials-from-property-tests');await change(8,0);await push('乙');await push('导电内芯');await shot(lab,'wire-choice');
  await visit('english.jieli5b-lex-use-river-and-sea-as-water-place-labels-selected-from-caption-evidence');await change(70,0);await push('水岸');await shot(lab,'river-viewfinder');
  await visit('english.she54-six-upper-distinct-photo-location-action');await push('两位同学');await push('做什么');await shot(lab,'school-reporter');
  await visit('english.beijing-four-upper-differentiate-a-plan-from-sharing');await change(75,0);await shot(lab,'bread-share');
  await visit('english.sh8-imagine-label-a-fictional-image-without-turning-it-into-a-real-sighting');await push('观察');await push('月亮');await shot(lab,'space-photo');
  await visit('english.beijing-three-lower-order-weather-scenes-by-two-sounds');await push('乙');await push('跑步与画画');await shot(lab,'clue-pair');
  await visit('english.adapt-model-sentence-to-changed-picture');await push('第三张');await push('颜色');await shot(lab,'sentence-slot');
  await visit('english.beijing-three-lower-read-a-rainbow-as-food-colours');await change(6,0);await push('弧线');await shot(lab,'rainbow-plate');
  await visit('english.beijing-three-upper-trace-an-uncle-through-a-parent');await push('本');await push('显示');await shot(lab,'family-brothers');
  await visit('english.colour-noun-label-correct-object');await push('中');await push('帽子与卡片');await shot(lab,'single-object');
  await visit('english.pep-three-upper-quiet');await change(3,0);await push('小猫');await shot(lab,'quiet-living');
  await visit('english.pep-three-upper-tree-arrows');await push('帮忙');await shot(lab,'tree-arrows');
  await visit('english.yilin3-follow-farm-they-after-the-question-shifts-to-a-new-group');await push('鸭子');await push('说全名');await shot(lab,'picture-reference');
  await visit('english.adapt-a-season-caption-to-temperature-and-scenery');await push('后页');await push('跨季');await shot(lab,'picture-weather');
  await visit('english.beijing-four-lower-match-a-dated-picture-diary-to-the-right-action-and-companion');await push('六月一日');await shot(lab,'diary-rain');
  await visit('english.beijing-four-upper-rebuild-a-help-sequence');await change(80,0);await push('一本书');await shot(lab,'paper-exchange');
  await visit('english.jieli4-revision-pick-the-drawing-detail-that-changes-what-it-looks-like');await change(2,0);await push('圆');await shot(lab,'sketch-detail');
  await visit('english.jieli4-vocab-read-cow-and-bamboo-as-an-animal-and-a-plant');await push('第二站');await push('竹林');await shot(lab,'pasture-tour');
  await visit('english.pep-four-upper-original-reveal');await change(85,0);await push('奔跑');await shot(lab,'story-reveal');
  await visit('english.pep4-family-read-the-same-english-reply-against-changing-story-panels');await push('书房');await push('原答语');await shot(lab,'scene-reply');
  await visit('english.street-map-match-mode-to-marked-space');await push('骑车');await change(55,0);await shot(lab,'street-lanes');
  await visit('english.beijing-five-lower-number-fixed-picture-slots-in-listening-order');await change(4,0);await push('水果');await shot(lab,'fruit-slots');
  await visit('english.jieli5a-festival-match-an-activity-caption-to-one-visible-prop-or-action');await push('右图');await push('相机');await shot(lab,'picture-actions');
  await visit('english.jieli5b-photo-keep-the-age-in-a-photo-tied-to-the-time-actually-given');await push('之后');await push('相隔两年');await shot(lab,'photo-years');
  await visit('english.jieli5b-weekend-distinguish-a-repeated-announcement-from-verified-story-events');await push('第一格');await push('球');await push('核对照片');await shot(lab,'reported-gift');
  await visit('english.pep-five-upper-original-album-columns');await push('罗伊');await push('合并');await shot(lab,'skill-traits');
  await visit('english.read-a-life-cycle-sequence-from-an-english-caption');await change(4,0);await push('观察记录');await shot(lab,'cycle-record');
  await visit('english.yilin-5l-festival-cards');await push('九月');await shot(lab,'month-letter');
  await visit('english.fltrp-wusi-six-lower-distinct-outdoor-collocations');await change(65,0);await push('准备帐篷');await shot(lab,'camping-clues');
  await visit('english.jieli6a-match-a-landmark-to-its-whole-english-caption');await push('悉尼');await push('完整图注');await shot(lab,'postcard-location');
  await visit('english.jieli6b-talk-p59');await change(74,0);await push('山坡');await shot(lab,'travel-verb');
  await visit('english.pep-six-upper-original-who-went-where');await push('帕特');await push('特写');await shot(lab,'travel-credit');
  await visit('english.she54-six-upper-distinct-animals-help');await change(80,0);await push('小马');await shot(lab,'animal-help');
  await visit('english.she54-six-upper-distinct-sports-report-action');await change(60,0);await push('赛跑');await shot(lab,'sports-frame');
  await visit('english.yilin-6l-picture-labels');await push('第二格');await push('桥边');await shot(lab,'waiting-place');
  await visit('english.fltrp-seven-upper-distinct-family-memory');await push('画面');await push('花园');await shot(lab,'photo-back');
  await visit('english.fltrp-seven-upper-distinct-photo-meaning');await push('回忆');await push('野餐');await shot(lab,'picture-memory');
  await visit('english.fltrp-wusi-seven-lower-distinct-route-title');await change(70,0);await push('画面');await shot(lab,'boat-arrival');
  await visit('english.fltrp-wusi-seven-upper-distinct-room-photo');await push('后方');await push('位置');await shot(lab,'room-angle');
  await visit('english.live-update-distinguish-current-view-from-earlier-clip');await push('回放');await push('显示');await shot(lab,'frame-time');
  await visit('english.pair-sound-action-and-image-cues-to-recall-english');await change(50,0);await push('展开');await shot(lab,'paper-fold');
  await visit('english.she54-seven-lower-distinct-scene-performers');await push('合唱');await push('焦点');await shot(lab,'stage-count');
  await visit('english.she54-seven-upper-distinct-film-quality');await change(80,0);await push('镜头');await shot(lab,'camera-push');
  await visit('english.she54-seven-upper-distinct-landscape-roles');await change(68,0);await push('山路到旅店');await shot(lab,'map-destination');
  await visit('english.yilin-seven-lower-distinct-documentary-check');await change(99,0);await push('海拔');await shot(lab,'summit-zoom');
  await visit('english.fltrp-eight-lower-distinct-camp-sharing');await change(85,0);await push('行李');await shot(lab,'team-picture');
  await visit('english.fltrp-eight-lower-distinct-nature-categories');await change(65,0);await push('风力发电');await shot(lab,'wind-hill');
  await visit('english.fltrp-eight-lower-distinct-seasonal-art');await push('麦田');await push('查注释');await shot(lab,'season-source');
  await visit('english.pep8-mark-a-feeling-in-a-photo-as-an-inference');await push('奖牌');await push('带推测');await shot(lab,'emotion-inference');
  await visit('english.sh8-comics-revise-a-caption-after-a-readers-specific-interpretation');await push('修订');await push('发言人');await shot(lab,'caption-revision');
  await visit('english.she-eight-lower-distinct-artwork-detail');await push('市场');await push('找细节');await shot(lab,'artwork-detail');
  await visit('english.she-eight-lower-distinct-style-clues');await push('星形');await push('能看见');await shot(lab,'style-opinion');
  await visit('english.she-eight-lower-distinct-title-prediction');await change(85,0);await shot(lab,'next-shot');
  await visit('english.yilin-eight-upper-distinct-documentary-record');await change(90,0);await push('每年春天');await shot(lab,'scene-period');
  await visit('english.bnu-nine-upper-test-an-advertised-sensation-against-what-is-shown');await change(95,0);await push('饮品');await push('标签');await shot(lab,'ad-facts');
  await visit('english.lujiao-pep-wusi-nine-whole-distinct-symbol-poster');await push('圆灯笼');await push('解释');await shot(lab,'poster-shape');
  await visit('english.sh9-family-select-a-matching-photo-caption-and-revise-a-feeling-sentence');await push('拼图');await push('图注');await shot(lab,'memoir-frame');
  await visit('english.sh9-great-pair-the-parts-of-an-explanatory-model-with-their-referents');await change(72,0);await push('两地');await shot(lab,'dot-transition');
  await visit('english.shanghai-wusi-nine-upper-distinct-image-source');await push('实景');await push('问时间');await shot(lab,'guide-evidence');
  await visit('english.she54-nine-lower-culture-preview');await push('学校');await push('报道');await shot(lab,'school-report');
  await visit('english.she54-nine-lower-illustrated-booklet');await push('第二步');await push('地图');await shot(lab,'booklet-plan');
  await visit('english.she54-nine-lower-weather-photo');await change(76,0);await push('街道');await shot(lab,'storm-evidence');
  await visit('english.yilin-nine-upper-distinct-art-video-feedback');await change(72,0);await push('远去的小船');await push('减弱');await shot(lab,'distant-boat');
  await visit('labor.r880.001');await push('底面');await active.locator('.project-tools button').nth(4).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(7).click();await shot(lab,'bowl-check');
  await visit('labor.r880.002');await change(2,0);await push('留着积木');await shot(lab,'cup-stack');
  await visit('labor.r880.003');await change(3,0);await push('长花边');await shot(lab,'sheet-center');
  await visit('labor.r880.004');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'sleeve-fold');
  await visit('labor.r880.005');await push('大图画本');await change(4,0);await shot(lab,'artbook-base');
  await visit('labor.r880.006');await change(4,0);await push('宽底杯');await shot(lab,'cup-circle');
  await visit('labor.r880.007');await change(2,0);await push('左右交换');await shot(lab,'pot-tracker');
  await visit('labor.r880.008');await change(4,0);await push('大');await shot(lab,'flower-space');
  await visit('labor.r880.009');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await change(4,0);await shot(lab,'floor-exit');
  await visit('labor.r880.010');await change(32,0);await push('窄尺');await shot(lab,'ruler-box');
  await visit('labor.r880.011');await change(4,0);await push('竖向');await shot(lab,'folded-corner');
  await visit('labor.r880.012');await change(3,0);await push('沥水后');await shot(lab,'drain-slot');
  await visit('labor.r880.013');await change(6,0);await push('合并同一条');await shot(lab,'fish-window');
  await visit('labor.r880.014');await change(3,0);await push('从侧面看');await shot(lab,'clay-rings');
  await visit('labor.r880.015');await change(3,0);await push('显示');await shot(lab,'weave-edge');
  await visit('labor.r880.016');await change(3,0);await push('书角');await shot(lab,'broom-handoff');
  await visit('labor.r880.017');await push('下段');await change(2,0);await shot(lab,'board-streak');
  await visit('labor.r880.018');await change(3,0);await push('透视');await shot(lab,'sock-search');
  await visit('labor.r880.019');await change(3,0);await change(5,1);await shot(lab,'book-divider');
  await visit('labor.r880.020');await change(2,0);await push('左边');await shot(lab,'parcel-padding');
  await visit('labor.r880.021');await change(10,0);await change(3,1);await shot(lab,'table-count');
  await visit('labor.r880.022');await change(3,0);await push('有松页');await shot(lab,'binding-check');
  await visit('labor.r880.023');await change(3,0);await change(5,1);await shot(lab,'guide-handoff');
  await visit('labor.r880.024');await change(5,0);await change(3,1);await shot(lab,'level-scoop');
  await visit('labor.r880.025');await push('侧视');await change(4,0);await shot(lab,'cut-thickness');
  await visit('labor.r880.026');await push('粥');await change(3,0);await shot(lab,'paired-scale');
  await visit('labor.r880.027');await change(3,0);await push('两排');await shot(lab,'garden-aisle');
  await visit('labor.r880.028');await change(6,0);await push('提起左端');await shot(lab,'paper-tassel');
  await visit('labor.r880.029');await push('五角星');await push('单色');await shot(lab,'mono-icon');
  await visit('labor.r880.030');await change(5,0);await push('许可区');await push('右侧');await shot(lab,'authorized-zone');
  await visit('labor.r880.031');await change(5,0);await change(4,1);await shot(lab,'shelf-swap');
  await visit('labor.r880.032');await change(2,0);await change(3,1);await shot(lab,'fan-controls');
  await visit('labor.r880.033');await change(3,0);await push('蓬松款');await shot(lab,'laundry-space');
  await visit('labor.r880.034');await change(3,0);await push('标出杆影');await shot(lab,'rod-shadow');
  await visit('labor.r880.035');await change(6,0);await change(4,1);await shot(lab,'kite-tether');
  await visit('labor.r880.036');await push('授权代领');await push('受托人');await shot(lab,'pickup-record');
  await visit('labor.r880.037');await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(7).click();await shot(lab,'service-posts');
  await visit('labor.r880.038');await change(6,0);await change(3,1);await shot(lab,'side-orders');
  await visit('labor.r880.039');await push('自动');await push('未分派');await shot(lab,'crop-roles');
  await visit('labor.r880.040');await change(2,0);await push('外周');await shot(lab,'board-outline');
  await visit('labor.r880.041');await change(4,0);await change(7,1);await shot(lab,'cup-clearance');
  await visit('labor.r880.042');await change(4,0);await push('新按下');await shot(lab,'buzzer-timing');
  await visit('labor.r880.043');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'receipt-clues');
  await visit('labor.r880.044');await change(7,0);await change(2,1);await shot(lab,'reply-count');
  await visit('labor.r880.045');await change(2,0);await change(2,1);await push('对合');await shot(lab,'luggage-fold');
  await visit('labor.r880.046');await change(6,0);await push('八份');await shot(lab,'handle-load');
  await visit('labor.r880.047');await change(3,0);await change(2,1);await shot(lab,'laundry-bag');
  await visit('labor.r880.048');await change(2,0);await push('厚饰板');await shot(lab,'title-view');
  await visit('labor.r880.049');await change(103,0);await change(128,1);await shot(lab,'meter-start');
  await visit('labor.r880.050');await change(4,0);await push('乙');await shot(lab,'trace-leader');
  await visit('labor.r880.051');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'table-attendance');
  await visit('labor.r880.052');await push('90°');await push('第五步对照');await shot(lab,'tile-closing');
  await visit('labor.r880.053');await push('先右后中');await push('背面');await change(2,0);await shot(lab,'thread-route');
  await visit('labor.r880.054');await change(2,0);await push('竖放');await shot(lab,'pocket-patch');
  await visit('labor.r880.055');await change(3,0);await push('朝右');await shot(lab,'bookend-foot');
  await visit('labor.r880.056');await change(3,0);await change(5,1);await shot(lab,'slot-match');
  await visit('labor.r880.057');await push('镜像');await change(2,0);await shot(lab,'desk-mirror');
  await visit('labor.r880.058');await change(7,0);await push('3 毫米');await shot(lab,'snap-position');
  await visit('labor.r880.059');await change(8,0);await push('只看平常日');await shot(lab,'outing-lunch');
  await visit('labor.r880.060');await push('乙后甲');await push('甲到乙');await shot(lab,'exhibit-exit');
  await visit('labor.r880.061');await change(5,0);await change(2,1);await shot(lab,'returning-visitors');
  await visit('labor.r880.062');await change(5,0);await change(2,1);await change(11,2);await shot(lab,'actual-inventory');
  await visit('labor.r880.063');await push('第二册');await change(2,0);await shot(lab,'book-copies');
  await visit('labor.r880.064');await change(4,0);await change(3,1);await shot(lab,'sign-at-distance');
  await visit('labor.r880.065');await push('甲乙都来');await change(4,0);await shot(lab,'return-pairs');
  // Open each earlier activity on demand. Resetting a child must not erase
  // or replace the currently displayed model or its measurements.
  const companionIDs=await p.evaluate(()=>Object.keys(reasoning880Labs));
  for(const id of companionIDs){
    await visit(id);
    const persistent=Number(id==='math.median-ordered'||id==='it.encode-and-reconstruct-an-image-with-a-shared-scan-order');
    const original=active.locator(':scope > .case-extension');
    const child=original.locator(':scope > .topic-lab');
    const name=await active.getAttribute('data-model');
    const snapshot=await stage.first().innerHTML();
    assert.equal(await child.count(),persistent,id);
    await original.locator('summary').first().click();
    await child.waitFor({state:'visible'});
    assert.equal(await child.count(),1,id);
    const earlier=await child.locator('.topic-head strong').first().innerText();
    await child.locator('.topic-head button').first().click();
    assert.equal(await active.getAttribute('data-model'),name,id);
    assert.equal(await stage.first().innerHTML(),snapshot,id);
    assert.equal(await child.locator('.topic-head strong').first().innerText(),earlier,id);
    assert.equal(await child.locator('.case-extension').count(),0,id);
    await active.locator(':scope > .topic-head button').first().click();
    assert.equal(await active.getAttribute('data-model'),name,id);
    assert.equal(await child.count(),persistent,id);
  }
  // Local English speech is optional. A network voice must never be selected.
  await visit('english.pep-three-upper-tree-arrows');
  await p.evaluate(()=>{
    window.samples=[];
    window.voices=[{lang:'en-US',localService:false},{lang:'zh-CN',localService:true}];
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
      getVoices:()=>window.voices,cancel(){},speak(msg){
        window.samples.push([msg.text,msg.voice?.lang,msg.voice?.localService]);msg.onend();
      }
    }});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class {
      constructor(text){this.text=text}
    }});
  });
  await push('帮忙');await push('遮住字幕');
  assert.equal(await active.locator('.english880-quiet').count(),1);
  await push('听英文');
  assert.equal(await active.locator('.english880-quiet').count(),0);
  assert.deepEqual(await p.evaluate(()=>window.samples),[]);
  await p.evaluate(()=>window.voices.push({lang:'en-GB',localService:true}));
  await push('听英文');
  assert.deepEqual(await p.evaluate(()=>window.samples),[['I water the tree.','en-GB',true]]);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics880){
      const cls='.terra880',key=topic880Key;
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
    return {science:Object.keys(science880Labs).length,english:Object.keys(english880Labs).length,reasoning:Object.keys(reasoning880Labs).length,newLessons:topics880.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R880',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
