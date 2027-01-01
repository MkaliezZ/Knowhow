// node tests/check_r877_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('geography.xinjiang-relief-bands');await change(50,0);await push('立体剖切');await push('从北出发');await shot(lab,'xinjiang-slice');
  await visit('geography.loess-map-valley-road');await change(45,0);await change(51,1);await push('河道');await shot(lab,'loess-valley');
  await visit('geography.northeast-framing-ranges');await change(45,0);await change(30,1);await push('松花江');await shot(lab,'northeast-frame');
  await visit('geography.taiwan-relief-rainfall-and-western-settlement-pattern');await change(62,0);await change(58,1);await push('风向假设');await shot(lab,'island-wind');
  await visit('geography.australian-relief-zones');await change(62,0);await push('设色与剖面');await push('从西出发');await shot(lab,'australia-relief');
  await visit('geography.china-three-elevation-steps-profile-and-river-direction');await change(36,0);await push('立体剖切');await push('从东出发');await shot(lab,'east-west-step');
  await visit('geography.north-south-india-relief');await change(55,0);await push('设色与剖面');await push('从北出发');await shot(lab,'indian-relief');
  await visit('geography.sichuan-profile');await change(78,0);await push('立体剖切');await push('从西出发');await shot(lab,'basin-transect');
  await visit('geography.gded7-upper-legend');await change(50,0);await push('显示站名');await push('近看');await shot(lab,'legend-station');
  await visit('geography.legend-symbol-matching');await change(75,0);await push('原线型');await push('近看');await shot(lab,'river-transport');
  await visit('geography.beijing-zones');await change(48,0);await push('规划图');await push('区域与点');await shot(lab,'beijing-zones');
  await visit('geography.point-line-key');await change(44,0);await push('经中心');await push('叠加省界');await shot(lab,'capital-boundary');
  await visit('geography.gded8-upper-route');await change(65,0);await push('回看');await change(40,1);await shot(lab,'province-route');
  await visit('geography.separate-transfer-water-intake-from-distribution-in-a-basin-map');await change(50,0);await push('北城');await push('叠加配水');await shot(lab,'transfer-route');
  await visit('geography.label-a-water-transfer-line-with-its-map-status-and-edition-date');await change(75,0);await push('南城');await push('运行表');await shot(lab,'diversion-phase');
  await visit('geography.rail-plan-stage');await change(265,0);await push('次期');await push('含在建');await shot(lab,'operating-rail');
  await visit('geography.metal-symbols');await change(56,0);await push('全部');await change(38,1);await shot(lab,'minerals-factory');
  await visit('geography.read-perennial-and-intermittent-water-symbols-without-inferring-todays-flow');await change(9,0);await push('乙');await push('全年');await shot(lab,'seasonal-waters');
  await visit('geography.rail-sights-itinerary');await change(48,0);await push('向拉萨');await push('模拟停靠表');await shot(lab,'plateau-stops');
  await visit('geography.gded7-upper-rail');await change(8,0);await change(3,1);await push('运行记录');await shot(lab,'rail-border-time');
  await visit('geography.interior-gateway');await change(30,0);await push('北口岸');await push('运行记录');await shot(lab,'interior-track');
  await visit('geography.russia-resource-railways-and-distance-cost');await change(57,0);await push('南侧线');await push('冬季');await change(60,1);await shot(lab,'winter-rail');
  await visit('geography.harbour-functions');await change(64,0);await push('香港');await push('业务记录');await shot(lab,'harbor-services');
  await visit('geography.west-asia-oil-field-port-and-shipping-gateway');await change(72,0);await push('南田');await push('加管线记录');await shot(lab,'oil-network');
  await visit('geography.delta-tech-supply');await change(60,0);await change(3,1);await push('项目记录');await shot(lab,'delta-link');
  await visit('geography.island-economy');await change(78,0);await push('市场一');await push('全程');await shot(lab,'supply-trace');
  await visit('geography.strait-neighbours');await change(90,0);await push('向南');await shot(lab,'coast-bearing');
  await visit('geography.river-city-country-table');await change(54,0);await push('跨界示意');await push('城市与国界');await shot(lab,'river-crossings');
  await visit('geography.province-county-town');await change(1,0);await change(70,1);await shot(lab,'district-zoom');
  await visit('geography.gded7-upper-gradient');await change(35,0);await change(750,1);await shot(lab,'temperature-lines');
  await visit('geography.xiang8-upper-rainfall-distance');await change(72,0);await push('加水汽假说');await shot(lab,'rainfall-lines');
  await visit('geography.northwest-aridity-transect-and-vegetation-sequence');await change(65,0);await push('引水绿洲');await shot(lab,'arid-transect');
  await visit('geography.park-habitats');await change(1,0);await push('东北虎豹');await push('保护对象');await shot(lab,'park-seasons');
  await visit('geography.gded8-upper-coast');await change(70,0);await change(4,1);await push('水鸟记录');await shot(lab,'wetland-flow');
  await visit('geography.mississippi-upstream-land-use-and-downstream-water-evidence');await change(69,0);await change(3,1);await change(2,2);await push('另有 3 g/s');await shot(lab,'tributary-load');
  await visit('geography.gded8-upper-belt');await change(4,0);await push('华北');await push('覆盖率');await shot(lab,'forest-indicators');
  await visit('geography.xiang8-upper-oil-end-uses');await change(6,0);await change(4,1);await push('合成纤维');await shot(lab,'fuel-material');
  await visit('geography.gded7-upper-chain');await change(65,0);await push('交换分工');await push('图纸流');await shot(lab,'product-network');
  await visit('geography.xiang8-upper-natural-endowments');await change(46,0);await push('铁矿炼钢');await push('倒查来源');await shot(lab,'material-source');
  await visit('chemistry.audit-pure-substance-and-element-count-branches-in-a-classification-tree');await push('B');await push('氧气与臭氧');await shot(lab,'chem-sample-branch');
  await visit('chemistry.element-compound-classification');await push('两者混合');await change(65,0);await shot(lab,'carbon-mixes');
  await visit('chemistry.classify-oxides-by-purity-two-elements-and-oxygen');await push('丙');await push('混合反例');await shot(lab,'oxygen-checks');
  await visit('chemistry.methane-mixture-name');await change(3,0);await push('氢原子');await shot(lab,'methane-sample');
  await visit('chemistry.salt-formula-vs-source');await change(12,0);await push('80 克');await shot(lab,'limestone-share');
  await visit('chemistry.recognize-a-chemical-salt-by-its-ion-pair-and-distinguish-it-from-food-salt');await push('碳酸根');await push('钠离子');await shot(lab,'ionic-balance');
  await visit('chemistry.beijing9-lower-alkali-name');await change(92,0);await push('组成');await shot(lab,'soda-label');
  await visit('chemistry.beijing9-lower-marine');await change(64,0);await push('钠盐');await shot(lab,'seawater-lens');
  await visit('chemistry.ph-relative-neutral');await change(9,0);await push('甲8 乙11 丙5');await shot(lab,'ph-marker');
  await visit('chemistry.alkaline-dilution-curve');await change(6,0);await push('靠近 7');await shot(lab,'ph-approach');
  await visit('chemistry.beijing9-lower-ph-resolution');await change(6.8,0);await push('四舍五入');await shot(lab,'ph-rounding');
  await visit('chemistry.design-a-soil-acidity-and-growth-comparison-with-replicates-and-nutrient-controls');await change(4,0);await push('分区图');await push('不同');await shot(lab,'soil-samples');
  await visit('chemistry.distinguish-phase-change-from-decomposition-in-water-records');await change(100,0);await push('分解');await shot(lab,'particle-recombination');
  await visit('chemistry.hujiao-nine-upper-folio-109');await change(15,0);await shot(lab,'droplet-particles');
  await visit('chemistry.hujiao-nine-upper-folio-44');await change(24,0);await shot(lab,'liquid-oxygen');
  await visit('chemistry.beijing-nine-upper-bj-ice');await change(72,0);await push('结构');await shot(lab,'dry-ice-spacing');
  await visit('chemistry.hujiao-nine-upper-folio-142');await change(42,0);await shot(lab,'sublimation-mass');
  await visit('chemistry.beijing-nine-upper-bj-cool');await change(47,0);await push('气态');await shot(lab,'rink-heat');
  await visit('chemistry.hujiao-nine-upper-folio-58');await change(4,0);await push('融水');await shot(lab,'water-inventory');
  await visit('chemistry.beijing9-lower-bubbles');await change(8,0);await shot(lab,'soda-gas');
  await visit('chemistry.reaction-evidence-differentiate');await push('新物质 X');await push('组成报告');await shot(lab,'bubble-origin');
  await visit('chemistry.beijing-nine-upper-bj-flow');await change(70,0);await push('乙 · 重组');await shot(lab,'process-particles');
  await visit('chemistry.hujiao-nine-upper-folio-164');await push('形成碳酸');await push('之后');await shot(lab,'carbon-dioxide-stages');
  await visit('chemistry.hujiao-nine-upper-folio-17');await push('铁生锈');await change(8,0);await shot(lab,'matter-identity');
  await visit('chemistry.separate-an-observation-line-from-a-product-identity-in-a-metal-record');await change(70,0);await push('报告 Q');await shot(lab,'color-sampling');
  await visit('chemistry.use-unchanged-identity-to-classify-an-irreversible-change-of-shape');await change(28,0);await push('玻璃');await push('乙');await shot(lab,'shard-test');
  await visit('chemistry.hujiao-nine-upper-folio-11');await change(3,0);await change(500,1);await push('丙');await shot(lab,'fiber-window');
  await visit('chemistry.hujiao-nine-upper-folio-181');await change(7,0);await change(6,1);await push('丙');await shot(lab,'rail-wear');
  await visit('chemistry.hujiao-nine-upper-folio-189');await push('乙');await change(75,0);await shot(lab,'thin-wire');
  await visit('chemistry.keep-observed-metal-properties-and-reference-ratios-separate');await change(75,0);await push('铜');await shot(lab,'density-reference');
  await visit('chemistry.compare-tabulated-boiling-points-under-matching-pressure');await change(98,0);await push('只核压强');await shot(lab,'boiling-evidence');
  await visit('chemistry.hujiao-nine-upper-folio-179');await change(610,0);await push('相同');await shot(lab,'alloy-window');
  await visit('chemistry.hujiao-nine-upper-folio-187');await change(7,0);await push('报损');await shot(lab,'loss-lifespan');
  await visit('chemistry.hujiao-nine-upper-folio-113');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(4).click();await active.locator('.project-tools button').nth(7).click();await shot(lab,'variable-pairs');
  await visit('chemistry.hujiao-nine-upper-folio-134');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(6).click();await shot(lab,'temperature-conditions');
  await visit('chemistry.hujiao-nine-upper-folio-38');await change(45,0);await push('250 mL');await shot(lab,'volume-base');
  await visit('chemistry.separate-distillation');await change(82,0);await push('分离原理');await shot(lab,'solvent-route');
  await visit('chemistry.evaluate-a-model-water-filter-by-paired-inlet-and-outlet-measurements');await push('乙 24');await push('延时');await shot(lab,'flow-records');
  await visit('chemistry.hujiao-nine-upper-folio-67');await push('新旧工艺');await change(1,0);await shot(lab,'water-per-item');
  await visit('chemistry.hujiao-nine-upper-folio-69');await push('两项都降');await push('处理后');await shot(lab,'water-targets');
  await visit('chemistry.beijing-nine-upper-bj-classaction');await change(120,0);await push('每周平均');await shot(lab,'cup-weekly');
  await visit('chemistry.map-chemistry-goals-to-evidence');await change(160,0);await push('塑料用量');await shot(lab,'annual-usage');
  await visit('chemistry.hujiao-nine-upper-folio-137');await change(30,0);await push('排放年表');await shot(lab,'index-decrease');
  await visit('chemistry.read-share-changes-in-a-multi-year-energy-chart');await change(130,0);await push('用量');await shot(lab,'total-share');
  await visit('chemistry.compare-same-month-air-pollutant-records-before-attributing-an-emission-change');await change(8,0);await push('同月');await shot(lab,'match-month');
  await visit('chemistry.compare-fuels-by-useful-energy-not-equal-fuel-mass-alone');await change(4,0);await push('供热 100');await shot(lab,'equal-service');
  await visit('arts.r877.004');await change(3,0);await change(4,1);await shot(lab,'paper-rosette');
  await visit('arts.r877.006');await change(2,0);await push('展开');await shot(lab,'folded-wings');
  await visit('arts.r877.008');await push('剖面');await push('分五组');await shot(lab,'fruit-open');
  await visit('arts.r877.010');await change(4,0);await shot(lab,'puppet-elbow');
  await visit('arts.r877.011');await change(3,0);await change(-2,1);await shot(lab,'ribbon-direction');
  await visit('arts.r877.014');await change(-2,0);await shot(lab,'rocking-doll');
  await visit('arts.r877.016');await change(4,0);await push('到中心');await shot(lab,'corners-meet');
  await visit('arts.r877.019');await change(4,0);await change(3,1);await shot(lab,'feather-detail');
  await visit('arts.r877.021');await push('遮远景');await push('冬景');await push('短袖');await shot(lab,'weather-figures');
  await visit('arts.r877.022');await change(4,0);await change(5,1);await shot(lab,'comic-pause');
  await visit('arts.r877.024');await change(4,0);await shot(lab,'popup-tree');
  await visit('arts.r877.026');await change(4,0);await push('加书本');await shot(lab,'story-gift');
  await visit('arts.r877.027');await change(9,0);await shot(lab,'rim-pattern');
  await visit('arts.r877.029');await push('每三件');await change(3,0);await shot(lab,'vase-spacing');
  await visit('arts.r877.031');await push('都看');await change(14,0);await shot(lab,'foreground-repeat');
  await visit('arts.r877.032');await change(6,0);await change(3,1);await shot(lab,'vessel-panels');
  await visit('arts.r877.033');await change(2,0);await push('淡墨');await shot(lab,'fish-whitespace');
  await visit('arts.r877.034');await change(3,0);await push('跟随身体');await shot(lab,'fish-joint');
  await visit('arts.r877.035');await change(4,0);await shot(lab,'branch-frame');
  await visit('arts.r877.037');await change(1,0);await change(7,1);await shot(lab,'tube-animal');
  await visit('arts.r877.039');await push('小片');await change(3,0);await shot(lab,'brush-marks');
  await visit('arts.r877.040');await change(210,0);await shot(lab,'cone-cap');
  await visit('arts.r877.041');await change(2,0);await change(4,1);await shot(lab,'trace-light');
  await visit('arts.r877.044');await change(3,0);await change(4,1);await shot(lab,'branch-rhythm');
  await visit('arts.r877.045');await push('长卷');await change(3,0);await shot(lab,'scroll-framing');
  await visit('arts.r877.046');await change(4,0);await change(6,1);await push('收拢');await shot(lab,'pop-up-fold');
  await visit('arts.r877.047');await change(6,0);await shot(lab,'strip-loop');
  await visit('arts.r877.048');await push('花瓶');await push('斑点');await change(4,0);await shot(lab,'vase-texture');
  await visit('arts.r877.049');await change(4,0);await change(7,1);await shot(lab,'kite-symmetry');
  await visit('arts.r877.050');await change(5,0);await change(6,1);await shot(lab,'puppet-sleeve');
  await visit('arts.r877.052');await change(8,0);await change(4,1);await shot(lab,'emblem-space');
  await visit('arts.r877.053');await change(3,0);await change(2,1);await shot(lab,'shelf-crossing');
  await visit('arts.r877.054');await change(4,0);await shot(lab,'turning-sculpture');
  await visit('arts.r877.055');await change(2,0);await shot(lab,'leaf-brush');
  await visit('arts.r877.056');await push('冷暖对比');await change(114,0);await shot(lab,'gray-context');
  await visit('arts.r877.057');await change(3,0);await shot(lab,'camera-near');
  await visit('arts.r877.058');await change(5,0);await change(3,1);await push('剖面');await shot(lab,'relief-levels');
  await visit('arts.r877.059');await change(3,0);await change(10,1);await shot(lab,'fan-chord');
  await visit('arts.r877.060');await change(-1,0);await change(4,1);await shot(lab,'corner-sills');
  await visit('arts.r877.061');await change(3,0);await change(2,1);await shot(lab,'group-portrait');
  await visit('arts.r877.062');await change(3,0);await change(2,1);await shot(lab,'courtyard-depth');
  await visit('arts.r877.063');await push('一只反向');await change(8,0);await shot(lab,'turning-motif');
  await visit('arts.r877.064');await change(4,0);await push('刮痕');await shot(lab,'scratch-ground');
  await visit('arts.r877.065');await change(4,0);await shot(lab,'screen-depth');
  await visit('arts.r877.066');await change(4,0);await change(5,1);await shot(lab,'costume-hat');
  await visit('arts.r877.067');await change(2,0);await change(7,1);await shot(lab,'market-frame');
  await visit('arts.r877.068');await change(4,0);await shot(lab,'arm-view');
  await visit('arts.r877.069');await change(4,0);await push('内角');await shot(lab,'sleeve-pleats');
  await visit('arts.r877.070');await change(4,0);await push('预留空缝');await shot(lab,'banner-seam');
  await visit('arts.r877.071');await change(4,0);await shot(lab,'invite-bands');
  await visit('arts.r877.072');await change(6,0);await change(3,1);await shot(lab,'horizon-view');
  await visit('arts.r877.073');await change(4,0);await change(10,1);await shot(lab,'three-tone');
  await visit('arts.r877.074');await change(5,0);await shot(lab,'cut-plane');
  await visit('arts.r877.075');await push('晚霞');await push('标出透空');await shot(lab,'garden-rock');
  await visit('arts.r877.076');await change(-2,0);await push('显示');await shot(lab,'rock-hatches');
  await visit('arts.r877.077');await change(4,0);await change(3,1);await shot(lab,'book-gutter');
  await visit('arts.r877.078');await change(4,0);await push('侧面');await shot(lab,'pile-loop');
  await visit('arts.r877.079');await change(10,0);await change(2,1);await shot(lab,'light-seam');
  await visit('arts.r877.080');await change(4,0);await shot(lab,'color-chroma');
  await visit('arts.r877.081');await change(3,0);await change(-1,1);await shot(lab,'scarf-fold');
  await visit('arts.r877.082');await change(5,0);await change(3,1);await shot(lab,'drawer-sweep');
  await visit('arts.r877.083');await change(5,0);await push('向左');await shot(lab,'flight-room');
  await visit('arts.r877.084');await change(5,0);await change(3,1);await shot(lab,'layered-scene');
  await visit('arts.r877.085');await change(5,0);await push('无滑动滚动');await shot(lab,'wheel-roll');
  await visit('arts.r877.086');await change(6,0);await change(8,1);await shot(lab,'between-frames');
  await visit('arts.r877.087');await change(4,0);await change(3,1);await push('显示');await shot(lab,'vanishing-points');
  await visit('arts.r877.088');await change(11,0);await push('加交叉');await shot(lab,'cross-hatch');
  await visit('arts.r877.089');await change(4,0);await push('打开');await shot(lab,'sphere-light');
  await visit('arts.r877.090');await change(3,0);await change(5,1);await shot(lab,'shape-balance');
  await visit('arts.r877.091');await change(5,0);await change(7,1);await shot(lab,'cast-shadow');
  await visit('arts.r877.092');await change(3,0);await shot(lab,'stair-return');
  await visit('arts.r877.093');await push('增加');await change(2,0);await shot(lab,'roof-eaves');
  // Capture one reading, operate the original model, and verify that a
  // moving divider and a single viewport expose the two different states.
  await visit('science.sundial-design-angle-and-test');await change(40);
  const compare=active.locator('details.obs-pair');
  const toggle=compare.locator('summary');
  const swatch=compare.locator('.obs-viewport');
  const diff=compare.locator('.obs-difference');
  const menu=name=>compare.getByRole('button',{name,exact:true}).click();
  await toggle.click();
  await compare.locator('.obs-frame svg').first().waitFor();
  await change(75);
  await diff.filter({hasText:'→'}).waitFor();
  const checkPair=async()=>{
    const values=await compare.locator('.obs-readings p').allTextContents();
    assert.match(values[0],/40° = 50°/);assert.match(values[1],/75° = 15°/);
    assert.equal(await compare.locator('[data-control],[data-tap]').count(),0);
  };
  await checkPair();
  await menu('放大两图');
  await compare.locator('.obs-loupe').filter({hasText:'1.5×'}).waitFor();
  const shifted=()=>compare.locator('.obs-frame').evaluateAll(frames=>frames.map(f=>f.style.transform));
  const position=await shifted();
  assert.equal(position[0],position[1]);
  await swatch.press('ArrowLeft');
  await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.notDeepEqual(await shifted(),position);
  await menu('全图');
  await compare.locator('.obs-loupe').filter({hasText:'1×'}).waitFor();
  if(narrow){
    await swatch.scrollIntoViewIfNeeded();
    const rect=await swatch.boundingBox(),cx=rect.x+rect.width/2,cy=rect.y+rect.height/2;
    const touchSession=await p.context().newCDPSession(p);
    const gesture=(type,d)=>touchSession.send('Input.dispatchTouchEvent',{type,touchPoints:d?
      [{x:cx-d,y:cy,id:1},{x:cx+d,y:cy,id:2}]:[]});
    await gesture('touchStart',45);
    for(const d of [50,56,64,73])await gesture('touchMove',d);
    await gesture('touchEnd',0);
    await touchSession.detach();
    await p.waitForFunction(()=>parseFloat(document.querySelector('.obs-loupe').textContent)>1.15);
    const zoomed=await shifted();
    assert.equal(zoomed[0],zoomed[1]);
    await menu('全图');
    await compare.locator('.obs-loupe').filter({hasText:'1×'}).waitFor();
  }
  const handle=compare.locator('.obs-divider'),range=compare.locator('.obs-range');
  await handle.scrollIntoViewIfNeeded();
  const bounds=await swatch.boundingBox(),line=await handle.boundingBox();
  const x=line.x+line.width/2,y=line.y+line.height/2,dest=bounds.x+bounds.width*.38;
  if(narrow){
    const cdp=await p.context().newCDPSession(p);
    const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
    await touch('touchStart',[{x,y}]);
    await touch('touchMove',[{x:dest,y}]);
    await touch('touchEnd',[]);
    await cdp.detach();
  }else{
    await p.mouse.move(x,y);await p.mouse.down();
    await p.mouse.move(dest,y,{steps:5});await p.mouse.up();
  }
  const mark=Number(await range.inputValue());
  assert(Math.abs(mark-38)<=1,'Divider position '+mark);
  await range.press('ArrowRight');
  assert.equal(Number(await range.inputValue()),mark+1);
  await checkPair();
  await shot('details.obs-pair[open]','latitude-curtain');
  await menu('并排查看');
  assert.equal(await range.isVisible(),false);
  await checkPair();
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const halves=await compare.locator('.obs-frame').evaluateAll(nodes=>nodes.map(n=>{
    const {x,y,width,height}=n.parentNode.getBoundingClientRect();
    return {x,y,width,height};
  }));
  assert(halves[0].width>120&&halves[0].height>65);
  assert(Math.abs(halves[0].height-halves[1].height)<2);
  assert(Math.abs(halves[0].width-halves[1].width)<2);
  assert(narrow?halves[1].y>halves[0].y:halves[1].x>halves[0].x);
  await shot('details.obs-pair[open]','latitude-pair');
  await menu('拖动对照');
  await menu('恢复甲图');
  assert.equal(await active.locator('.project-tools input').first().inputValue(),'40');
  await toggle.click();await change(63);await toggle.click();
  await diff.filter({hasText:'63'}).waitFor();
  await menu('更新甲图');await change(72);
  await diff.filter({hasText:'72'}).waitFor();
  assert.match(await diff.textContent(),/63.*72/);
  await active.locator('.topic-head button').first().click();
  assert.equal(await compare.locator('.obs-frame').count(),0);
  // A locally compiled investigation and the checked API use the same
  // bounded renderer. Switching conditions must not discard a pinned view.
  await visit('science.read-compression-and-extension-in-a-simply-supported-beam');
  const coach=p.locator('.scene-coach'),book=coach.locator('.investigation-view');
  await coach.locator('summary').first().click();
  await coach.getByText('离线编排对照').click();
  await coach.getByText('记下第 1 组').click();
  await book.locator('input').first().press('Home');
  await coach.getByText('记下第 2 组').click();
  await coach.getByText('预览活动').click();
  await book.locator('.obs-pair summary').click();
  const previous=book.locator('.obs-readings p').first();
  const ref=await previous.textContent();
  await coach.locator('.investigation-tabs button').last().click();
  await book.locator('.obs-pair[open] .obs-difference').filter({hasText:'→'}).waitFor();
  assert.equal(await previous.textContent(),ref);
  assert.equal(await book.locator('input').first().inputValue(),'0');
  await book.getByRole('button',{name:'恢复甲图'}).click();
  assert.equal(await book.locator('input').first().inputValue(),'28');
  await coach.locator('.investigation-tabs button').first().click();
  await book.locator('.obs-pair[open] .obs-difference').filter({hasText:'两组参数相同'}).waitFor();
  await visit('geography.r848.018');
  await toggle.click();
  await diff.waitFor();
  await change(8);
  await diff.filter({hasText:'→'}).waitFor();
  await menu('恢复甲图');
  assert.equal(await active.locator('input').first().inputValue(),'7');

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics877){
      const cls='.terra877',key=topic877Key;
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
    return {geography:Object.keys(geography877Labs).length,chemistry:Object.keys(chemistry877Labs).length,newLessons:topics877.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R877',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
