// node tests/check_r881_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('english.match-spoken-letter-names-to-written-symbols@english/en-comp-2025/620');await change(6,0);await push('第四格');await shot(lab,'letter-correction');
  await visit('english.first-sound-letter-not-letter-name@english/en-comp-2025/621');await change(3,0);await push('sun');await shot(lab,'initial-sounds');
  await visit('english.compare-vowel-letter-pairs-ee-oa-ou-in-known-words@english/en-comp-2025/622');await change(4,0);await push('两种 ou');await shot(lab,'paired-vowels');
  await visit('english.digraph-sh-ch-th@english/en-comp-2025/623');await change(3,0);await push('两种 th');await shot(lab,'voiced-initials');
  await visit('english.keep-each-consonant-in-common-starting-clusters@english/en-comp-2025/624');await change(2,0);await push('有无 s');await shot(lab,'neighboring-sounds');
  await visit('english.spoken-intonation-and-context-check-or-confirm@english/en-comp-2025/628');await push('没听清');await push('上扬');await shot(lab,'pitch-trace');
  await visit('english.use-dialogue-context-to-identify-indirect-intention@english/en-comp-2025/632');await push('提出改期');await push('确认是否能来');await shot(lab,'indirect-reply');
  await visit('english.listen-to-chores-dialogues-and-keep-the-time-frame@english/en-comp-2025/650');await change(3,0);await push('下午六点半');await shot(lab,'chore-clocks');
  await visit('english.incident-timeline-integrate-alert-and-observation-sources@english/en-comp-2025/656');await push('转述');await change(30,0);await shot(lab,'witness-time');
  await visit('english.leave-and-relay-an-english-phone-message-with-confirmed-fields@english/en-comp-2025/662');await change(4,0);await push('改时间');await shot(lab,'message-edit');
  await visit('english.irregular-verb-forms-in-three-positions@english/en-comp-2025/390');await push('has');await push('write');await shot(lab,'verb-position');
  await visit('english.greeting-versus-leave-taking@english/en-comp-2025/489');await push('放学');await push('明天见');await shot(lab,'school-greeting');
  await visit('english.picture-title-make-and-test-prediction@english/en-comp-2025/493');await push('翻一页');await push('借书');await push('归还');await shot(lab,'cover-prediction');
  await visit('english.tell-sharing-helping-and-listening-apart@english/en-comp-2025/599');await push('一起用');await push('We can share.');await shot(lab,'share-supplies');
  await visit('arts.register-layers-and-troubleshoot-a-color-print@arts.register-layers-and-troubleshoot-a-color-print.q1');await change(5,0);await change(-4,1);await push('两版');await shot(lab,'dual-register');
  await visit('arts.plan-warm-and-cool-color-dominance-for-visual-intent@arts.plan-warm-and-cool-color-dominance-for-visual-intent.q1');await push('冷蓝');await change(32,0);await shot(lab,'sun-hue');
  await visit('arts.compare-circular-s-shaped-and-triangular-compositions@arts.compare-circular-s-shaped-and-triangular-compositions.q1');await change(6,0);await push('曲折');await shot(lab,'eye-path');
  await visit('arts.differentiate-one-point-and-two-point-cube-perspective@arts.differentiate-one-point-and-two-point-cube-perspective.pep-art-p47-2c07b-basic');await push('朝向角部');await push('延长线');await change(16,0);await shot(lab,'vanishing-guides');
  await visit('arts.choose-print-matrices-and-check-layer-quality-before-export@arts.choose-print-matrices-and-check-layer-quality-before-export.q1');await change(4,0);await push('模拟印样');await shot(lab,'print-width');
  await visit('arts.evaluate-hue-lightness-and-chroma-in-separate-swatches@arts.evaluate-hue-lightness-and-chroma-in-separate-swatches.q1');await push('饱和度');await change(30,0);await shot(lab,'hsl-samples');
  await visit('arts.compare-compositions-by-path-weight-and-focal-changes@arts.compare-compositions-by-path-weight-and-focal-changes.r769-p19-basic');await change(6,0);await change(5,1);await push('展开');await shot(lab,'vase-position');
  await visit('arts.compare-compositions-by-path-weight-and-focal-changes@arts.compare-compositions-by-path-weight-and-focal-changes.q1');await change(7,0);await push('连中心');await shot(lab,'thumbnail-trio');
  await visit('arts.construct-cylinder-ellipses-along-a-shared-perspective-axis@arts.construct-cylinder-ellipses-along-a-shared-perspective-axis.q1');await change(35,0);await push('显示轴线');await shot(lab,'tube-tilt');
  await visit('biology.bnu-seven-lower-folio-83');await push('皮脂腺');await push('去向');await change(3,0);await shot(lab,'gland-route');
  await visit('science.distinguish-useful-power-from-efficiency-on-a-common-task');await change(4,0);await change(400,1);await change(3,2);await shot(lab,'lift-work');
  await visit('science.electric-lamp-energy-conversion');await push('LED');await change(100,0);await shot(lab,'lamp-outputs');
  await visit('science.motor-output-motion-energy');await push('闭合');await push('脱开');await change(4,0);await shot(lab,'shaft-marker');
  await visit('science.open-living-systems-at-several-levels');await push('池塘系统');await push('物质');await shot(lab,'system-edges');
  await visit('history.read-a-shared-year-cell-without-inventing-within-year-event-order');await push('到月');await push('英国脱欧公投');await shot(lab,'summit-dates');
  await visit('history.sixteenth-congress-and-three-represents');await push('完整日期');await push('通过党章修正案');await shot(lab,'congress-window');
  await visit('history.year-overlap');await push('完整日期');await push('德国总理任命');await shot(lab,'two-countries');
  await visit('geography.distinguish-a-hemisphere-lighting-snapshot-from-a-single-places-day-night-sequence');await change(9,0);await push('同地前后');await change(6,1);await shot(lab,'day-night-view');
  await visit('geography.identify-the-earths-thermal-belts-by-reading-tropics-and-polar-circles-as-boundaries');await change(66.5,0);await push('北半球夏至');await shot(lab,'climate-belts');
  await visit('geography.pep-seven-upper-orbital-control');await change(100,0);await push('保持方向');await shot(lab,'axis-direction');
  await visit('geography.gded7-upper-pendulum');await change(9,0);await change(60,1);await push('叠加解释');await shot(lab,'foucault-track');
  await visit('geography.gded7-upper-compare');await change(3,0);await push('乙');await push('新增乙地证据');await shot(lab,'planet-clues');
  await visit('geography.xiang8-upper-solar-term-season');await change(12,0);await push('春播');await shot(lab,'farm-calendar');
  await visit('geography.basin-and-plateau');await change(10,0);await push('全线');await shot(lab,'basin-line');
  await visit('geography.island-topography');await change(8,0);await push('全线');await shot(lab,'island-profile');
  await visit('geography.gorge-cliffs');await change(35,0);await change(70,1);await change(45,2);await shot(lab,'gorge-width');
  await visit('geography.loess-landforms');await change(5,0);await push('梁');await shot(lab,'loess-ridge');
  await visit('geography.compare-changbai-vegetation-with-altitude-and-slope-exposure');await change(68,0);await push('东南坡');await shot(lab,'forest-altitude');
  await visit('geography.distinguish-a-ridge-settlements-corridor-length-from-its-cross-slope-width');await change(3600,0);await push('横切山脊');await shot(lab,'ridge-village');
  await visit('geography.river-section-shape');await change(3.5,0);await change(8,1);await push('分解面积');await shot(lab,'stream-section');
  await visit('geography.compare-jing-wei-turbidity-at-matching-confluence-times');await change(4,0);await push('乙错后一期');await shot(lab,'matching-flow');
  await visit('geography.gded8-upper-inland');await change(83,0);await push('盆地一侧');await push('南支');await shot(lab,'inland-destination');
  await visit('geography.forest-and-river');await change(4,0);await push('坡面覆盖');await push('累计');await shot(lab,'soil-intercept');
  await visit('geography.read-terrace-bench-and-riser-against-the-original-slope');await change(72,0);await push('留埂');await shot(lab,'terrace-progress');
  await visit('geography.qinling-two-indicators');await change(530,0);await change(420,1);await shot(lab,'rainfall-limit');
  await visit('geography.rainforest-carbon-stock-versus-net-uptake');await change(6,0);await change(9,1);await change(6,2);await shot(lab,'rainforest-flows');
  await visit('geography.regionalization-purpose');await change(6,0);await push('年雨量');await shot(lab,'grid-themes');
  await visit('geography.estuary-side-chronology');await change(1999,0);await push('澳门');await shot(lab,'estuary-time');
  await visit('geography.xiang8-upper-route-crossing-relief');await change(64,0);await push('叠读');await push('下行线');await shot(lab,'journey-river');
  await visit('geography.road-pattern');await change(5,0);await change(3,1);await push('附同小时记录');await shot(lab,'road-density');
  await visit('geography.switch-world-bay-location-and-local-membership-maps-with-the-question');await change(2.5,0);await push('乙');await push('港城');await shot(lab,'bay-location');
  await visit('geography.resource-intensity');await change(122,0);await change(42,1);await shot(lab,'unit-water');
  await visit('geography.coastal-cleanup');await change(4,0);await change(18,1);await push('甲多一小时');await shot(lab,'beach-sampling');
  await visit('geography.interpret-opposite-directions-in-a-water-habits-questionnaire');await change(6,0);await push('发现滴漏');await shot(lab,'water-survey');
  await visit('geography.xiang8-upper-population-rates-dual-axes');await change(2020,0);await push('增长率');await shot(lab,'population-series');
  await visit('geography.gded7-upper-oceans');await change(15700,0);await push('9300 万');await push('差值');await shot(lab,'ocean-areas');
  await visit('geography.technology-farming');await change(5.5,0);await change(7,1);await shot(lab,'field-machine');
  await visit('geography.choose-city-pairs-to-assess-one-climate-factor-with-remaining-differences-noted');await change(1300,0);await push('同纬内陆');await shot(lab,'city-comparison');
  await visit('geography.pep-seven-upper-cooperation-label');await change(-20,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await shot(lab,'trade-regions');
  await visit('chemistry.beijing-nine-upper-bj-agreements');await change(2003,0);await push('协定年表');await shot(lab,'treaty-year');
  await visit('chemistry.beijing-nine-upper-bj-price');await change(46,0);await push('乙项目');await shot(lab,'capture-interval');
  await visit('chemistry.beijing9-lower-acid-map');await change(5,0);await push('字段齐全');await shot(lab,'output-fields');
  await visit('chemistry.cave-deposit-position');await change(100,0);await push('两端');await shot(lab,'cave-deposits');
  await visit('chemistry.hujiao-nine-upper-folio-74');await change(465,0);await push('清楚');await shot(lab,'two-material-tests');
  await visit('chemistry.separate-first-recorded-adoption-from-universal-replacement-in-a-material-timeline');await change(6,0);await push('净成本');await shot(lab,'bicycle-ledger');
  await visit('chemistry.r835.030');await change(80,0);await push('到氧气中');await shot(lab,'oxygen-follow');
  await visit('biology.first-aid-model-cpr-aed-bleeding-roles');await push('训练机');await push('演练目标');await shot(lab,'classroom-booth');
  await visit('biology.north-r358-labels-not-structures');await push('图 2-3a');await push('物镜');await shot(lab,'scope-callout');
  await visit('biology.pep7u-animal-poetry-voice');await change(75,0);await push('白鹭');await push('动作');await shot(lab,'bird-poem');
  await visit('biology.space-plant-aims');await change(4,0);await push('研究问题');await shot(lab,'orbit-leaves');
  await visit('biology.suke-r356-refusal-message');await push('明确拒绝');await push('态度词');await shot(lab,'poster-lines');
  await visit('science.air-flow-wind-indicator');await change(7,0);await push('短暂接触');await push('不偏');await shot(lab,'stimulus-duration');
  await visit('science.r835.014');await change(7,0);await push('红色');await shot(lab,'flag-wind');
  await visit('science.animal-behavior-function-and-acquisition');await change(87,0);await push('后期');await push('形成证据');await shot(lab,'obstacle-turn');
  await visit('science.capacity-scale-calibration-shape');await change(3,0);await push('30 毫升');await shot(lab,'cup-marks');
  await visit('science.eclipse-sun-earth-moon-alignment');await push('月球在中间');await change(8,0);await shot(lab,'eclipse-alignment');
  await visit('science.moon-phase-viewing-geometry');await change(125,0);await shot(lab,'lit-globe');
  await visit('science.r853.006');await change(20,0);await push('五月');await shot(lab,'sky-wheel');
  await visit('science.r835.004');await push('11至14时');await change(4,0);await shot(lab,'tide-bracket');
  await visit('science.fruit-structure-and-dispersal-models');await change(65,0);await push('同高');await shot(lab,'paired-release');
  await visit('science.microbes-roles-from-known-examples');await push('枯叶');await push('已给说明');await shot(lab,'sample-descriptions');
  await visit('science.read-compression-and-extension-in-a-simply-supported-beam');await change(67,0);await push('下排');await shot(lab,'beam-bend');
  await visit('science.r835.059');await change(64,0);await push('向左');await shot(lab,'model-sway');
  await visit('science.ocean-resources-and-sustainable-use');await change(2,0);await shot(lab,'renewable-clues');
  await visit('science.volcano-eruption-effects-and-benefits');await push('灰落后');await push('土地');await shot(lab,'ash-layers');
  await visit('science.r835.088');await change(3,0);await push('放大镜');await shot(lab,'rock-loupe');
  await visit('science.r835.077');await push('摊开比较');await push('乙');await shot(lab,'grain-share');
  await visit('science.soil-types-two-tests-combine');await push('细粒为主');await push('同样湿润');await shot(lab,'soil-clumps');
  await visit('science.sunlight-spectrum-and-color-mixing');await change(78,0);await push('三束色光');await shot(lab,'beam-blending');
  await visit('science.water-absorbs-versus-sits-on-top');await change(68,0);await push('纸和塑料片');await shot(lab,'droplet-test');
  await visit('it.r881.001');await change(4,0);await change(2,1);await push('继续');await shot(lab,'speaker-progress');
  await visit('it.r881.002');await change(5,0);await push('第二轮');await shot(lab,'quiz-rounds');
  await visit('it.r881.003');await change(1,0);await push('补入红字');await shot(lab,'caret-letter');
  await visit('it.r881.004');await push('后一排');await push('第二格');await shot(lab,'input-candidates');
  await visit('it.r881.005');await change(4,0);await push('暂停录');await shot(lab,'pause-recording');
  await visit('it.r881.006');await push('留一小口');await push('框里');await push('填入颜色');await shot(lab,'bucket-gap');
  await visit('it.r881.007');await push('班级群');await push('老师');await push('预览');await shot(lab,'reply-recipients');
  await visit('it.r881.008');await push('倒序');await change(2,0);await shot(lab,'boat-order');
  await visit('it.r881.009');await change(5,0);await push('周三至周五');await shot(lab,'open-days');
  await visit('it.r881.010');await change(3,0);await push('旋转模型');await shot(lab,'turn-exhibit');
  await visit('it.r881.011');await change(6,0);await push('看远处');await shot(lab,'break-between');
  await visit('it.r881.014');await change(3,0);await push('静音亮屏');await shot(lab,'screen-height');
  await visit('it.r881.016');await change(2,0);await push('再问一次');await shot(lab,'invitation-count');
  await visit('it.r881.017');await push('展示地点');await push('展示时间');await shot(lab,'shared-details');
  await visit('it.r881.018');await push('和猫同框');await push('小猫组');await shot(lab,'photo-groups');
  await visit('it.r881.020');await change(6,0);await change(4,1);await shot(lab,'sort-inbox');
  await visit('it.r881.021');await change(6,0);await push('宽框');await shot(lab,'image-box');
  await visit('it.r881.022');await change(3,0);await change(1,1);await push('合在一起');await shot(lab,'moving-exposure');
  await visit('it.r881.023');await change(2,0);await push('花朵');await shot(lab,'sticker-depth');
  await visit('it.r881.024');await change(4,0);await push('下方');await shot(lab,'subtitle-check');
  await visit('it.r881.025');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await shot(lab,'audio-gates');
  await visit('it.r881.026');await push('保留源样式');await push('深色卡');await shot(lab,'paste-colour');
  await visit('it.r881.027');await change(4,0);await shot(lab,'rating-split');
  await visit('it.r881.028');await change(4,0);await change(3,1);await push('同时准备');await shot(lab,'parallel-work');
  await visit('it.r881.029');await push('已放入');await push('未填写');await shot(lab,'booth-preview');
  await visit('it.r881.030');await push('未记录');await change(6,0);await shot(lab,'missing-temperature');
  await visit('it.r881.031');await change(12,0);await push('新表');await shot(lab,'price-index');
  await visit('it.r881.032');await change(2,0);await push('显示');await shot(lab,'locator-rotation');
  await visit('it.r881.033');await push('八格');await shot(lab,'pixel-wrap');
  await visit('it.r881.034');await push('紫');await push('看颜色');await shot(lab,'palette-lookup');
  await visit('it.r881.035');await push('竖向');await change(3,0);await shot(lab,'table-pivot');
  await visit('it.r881.036');await change(5,0);await push('补入记录');await shot(lab,'mid-reading');
  await visit('it.r881.037');await push('显示');await push('甲给乙');await shot(lab,'directed-messages');
  await visit('it.r881.038');await change(8,0);await push('缓行');await shot(lab,'slower-route');
  await visit('it.r881.039');await change(4,0);await change(3,1);await push('写回');await shot(lab,'write-back');
  await visit('it.r881.040');await change(2,0);await change(3,1);await shot(lab,'tied-scores');
  await visit('it.r881.041');await push('已报名');await push('蓝组');await shot(lab,'conditional-gates');
  await visit('it.r881.042');await change(4,0);await change(4,1);await shot(lab,'zero-index');
  await visit('it.r881.043');await change(3,0);await change(2,1);await shot(lab,'cutoff-sort');
  await visit('it.r881.044');await change(6,0);await push('有序内容');await shot(lab,'ranked-bin');
  await visit('it.r881.045');await change(8,0);await push('第三项');await shot(lab,'stored-third');
  await visit('it.r881.046');await change(3,0);await push('上一站');await shot(lab,'route-predecessor');
  await visit('it.r881.047');await change(6,0);await change(7,1);await shot(lab,'brightness-loss');
  await visit('it.r881.048');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await shot(lab,'negate-scope');
  await visit('it.r881.049');await change(2,0);await push('走满六格');await shot(lab,'stop-rule');
  await visit('it.r881.050');await change(2,0);await change(6,1);await shot(lab,'delay-clock');
  await visit('it.r881.051');await change(5,0);await push('进入后选层');await shot(lab,'lift-calls');
  await visit('it.r881.052');await change(3,0);await push('继续上行');await shot(lab,'lift-display');
  await visit('it.r881.053');await change(4,0);await change(6,1);await shot(lab,'exit-queue');
  await visit('it.r881.054');await push('找不到');await push('消息');await shot(lab,'page-response');
  await visit('it.r881.055');await push('隐藏');await push('方向');await shot(lab,'direction-fallback');
  await visit('it.r881.056');await push('先蓝后红');await change(23,0);await shot(lab,'colour-write');
  await visit('it.r881.057');await push('一和二');await shot(lab,'pair-presence');
  await visit('it.r881.058');await change(4,0);await change(2,1);await shot(lab,'roundtrip-wait');
  await visit('it.r881.059');await change(13,0);await push('100');await shot(lab,'meter-saturation');
  await visit('it.r881.060');await change(6,0);await change(2,1);await shot(lab,'station-overlap');
  await visit('it.r881.061');await change(4,0);await change(2,1);await shot(lab,'cars-en-route');
  await visit('it.r881.062');await change(3,0);await push('第五拍后退出');await shot(lab,'subscribe-start');
  await visit('it.r881.063');await change(5,0);await push('清零再计');await shot(lab,'counter-break');
  await visit('it.r881.064');await change(4,0);await shot(lab,'alert-mistakes');
  await visit('it.r881.065');await push('增加雨停');await change(3,0);await shot(lab,'word-next');
  await visit('it.r881.066');await change(5,0);await push('甲');await shot(lab,'nearest-tie');
  await visit('it.r881.067');await change(7,0);await change(2,1);await shot(lab,'next-token-tree');
  await visit('it.r881.068');await change(6,0);await push('对换');await push('原亮度');await shot(lab,'edge-gradient');
  await visit('it.r881.069');await change(5,0);await push('甲二乙一');await shot(lab,'caption-matching');
  await visit('it.r881.070');await change(11,0);await shot(lab,'mean-pull');
  await visit('it.r881.071');await push('圆形');await push('完成自己');await shot(lab,'finish-line-first');
  await visit('it.r881.072');await change(1,0);await push('十二分');await shot(lab,'route-reward');
  // Open each earlier activity on demand. Resetting a child must not erase
  // or replace the currently displayed model or its measurements.
  const companionIDs=await p.evaluate(()=>Object.keys(evidence881Labs));
  for(const id of companionIDs){
    await visit(id);
    const persistent=0;
    const original=active.locator(':scope > .case-extension');
    const child=original.locator(':scope > .topic-lab');
    const name=await active.getAttribute('data-model');
    const snapshot=await stage.first().innerHTML();
    assert.equal(await child.count(),persistent,id);
    await original.locator('summary').first().click();
    await child.waitFor({state:'visible'});
    assert.equal(await child.count(),1,id);
    if(await p.evaluate(k=>Object.hasOwn(restored881Labs,k),id)){
      const border=child.locator('rect[fill="none"][stroke-width="3"]');
      assert.equal(await border.count(),1,id);
      assert.match(await border.getAttribute('stroke'),/^#(?:ffcc60|a75b1c)$/);
      const x=await border.getAttribute('x');
      const range=child.locator('input[type=range]').first();
      await range.evaluate(node=>{node.value=node.max;node.dispatchEvent(new Event('input',{bubbles:true}));});
      assert.notEqual(await border.getAttribute('x'),x,id);
    }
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
    for(const [n] of topics881){
      const cls='.terra881',key=topic881Key;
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
    return {geography:Object.keys(geography881Labs).length,evidence:Object.keys(evidence881Labs).length,variants:Object.keys(variants881Labs).length,newLessons:topics881.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R881',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
