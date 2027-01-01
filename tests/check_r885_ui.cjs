// node tests/check_r885_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('history.distinguish-a-sites-occupation-range-from-the-date-of-an-individual-artifact');await push('下层');await change(3,0);await change(8,1);await shot(lab,'stratum-limits');
  await visit('history.yangshao-pottery-connection');await push('折线');await change(3,0);await change(4,1);await shot(lab,'painted-vessels');
  await visit('history.pep9-early-civilization-compare-dated-organic-intervals-with-overlap');await change(3,0);await change(5,1);await push('时间范围');await shot(lab,'dating-intervals');
  await visit('history.aztec-lake-capital-and-chinampa-agriculture');await push('水渠');await change(81,0);await shot(lab,'chinampa-canals');
  await visit('history.inca-andean-road-network-and-quipu-records');await push('山地梯田');await change(83,0);await shot(lab,'andes-terraces');
  await visit('history.song-yuan-trade-goods-verify-export-and-import-from-the-port-perspective');await push('香料');await change(68,0);await push('中国港口');await shot(lab,'porcelain-cargo');
  await visit('history.jianzhen-and-japanese-envoys');await push('遣唐使');await change(86,0);await shot(lab,'kentoshi-voyage');
  await visit('history.song-navigation-compass-observation');await change(135,0);await push('阴云');await shot(lab,'compass-bearing');
  await visit('history.song-yuan-movable-type-and-blocks');await push('活字');await change(4,0);await push('水山');await shot(lab,'movable-glyphs');
  await visit('history.song-yingxing-production-documentation');await change(2,0);await change(2,1);await push('看线索');await shot(lab,'production-plate');
  await visit('history.textile-machinery-and-changing-production-bottlenecks');await change(7,0);await change(4,1);await shot(lab,'spinning-backlog');
  await visit('history.r848.056');await change(19,0);await change(4,1);await push('改进');await shot(lab,'mill-orders');
  await visit('history.keep-parallel-events-in-separate-columns-when-compiling-a-historical-timeline');await change(3,0);await change(6,1);await push('只知同年');await shot(lab,'parallel-chronicle');
  await visit('history.use-labelled-qin-han-years-to-test-intervals-on-a-schematic-timeline');await push('张骞初使');await change(202,0);await push('每年等宽');await shot(lab,'qin-han-ruler');
  await visit('history.china-modern-ledger-renaming');await push('定都天京');await push('现名对照');await shot(lab,'tianjing-name');
  await visit('history.recover-relative-change-from-a-historical-index-and-its-base-year');await push('后来 120');await change(145,0);await shot(lab,'index-rebase');
  await visit('history.han-xizai-banquet-copy-visible-scenes-and-motive-evidence');await change(2,0);await change(2,1);await push('查出处');await shot(lab,'banquet-detail');
  await visit('history.tang-dance-tradition');await change(1,0);await change(2.5,1);await push('看线索');await shot(lab,'tang-dance');
  await visit('history.regional-symbol-caption');await push('澳门');await change(2,0);await push('区徽');await shot(lab,'emblem-rim');
  await visit('history.r847.115');await change(40,0);await push('暖色');await change(4,1);await shot(lab,'sunflower-strokes');
  await visit('history.medieval-manor-tenures-labor-and-court');await push('承担劳役');await change(70,0);await shot(lab,'manor-service');
  await visit('history.chanyuan-treaty-and-border-markets');await push('互市');await change(3,0);await push('打开');await shot(lab,'treaty-markets');
  await visit('history.justinian-compilation-and-reception-of-roman-law');await push('教材');await change(3,0);await push('全体');await shot(lab,'justinian-corpus');
  await visit('history.china-modern-ledger-loss');await change(19,0);await change(9,1);await change(4,2);await shot(lab,'library-register');
  await visit('history.distinguish-an-inventors-patent-count-from-household-technology-adoption');await push('商品销售');await change(2,0);await push('已查');await shot(lab,'patent-households');
  await visit('history.paris-peace-conference-shandong-question');await push('抗议');await change(85,0);await push('开');await shot(lab,'peace-protests');
  await visit('history.faraday-induction-and-electrical-engineering-sequence');await push('发电设备');await change(68,0);await push('开');await shot(lab,'induction-adoption');
  await visit('history.china-modern-ledger-press');await push('刊期');await change(2,0);await push('展开');await shot(lab,'newspaper-citation');
  await visit('geography.r845.016');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'railway-intersections');
  await visit('geography.monsoon-seasonal-rain');await push('东南');await active.locator('.project-tools button').nth(8).click();await shot(lab,'monsoon-source');
  await visit('geography.r854.006');await push('地热较强');await push('通到地表');await push('修建浴场');await shot(lab,'geothermal-opening');
  await visit('geography.keep-a-local-clock-wrap-and-a-date-line-crossing-separate-in-a-calendar-record');await change(4,0);await push('未过午夜');await shot(lab,'date-line-crossing');
  await visit('geography.gded8-upper-supply');await change(9,0);await change(6,1);await change(2,2);await shot(lab,'water-delivery');
  await visit('geography.r848.029');await change(10,0);await change(8,1);await push('下一段');await shot(lab,'channel-sediment');
  await visit('geography.r848.030');await change(14,0);await change(5,1);await push('下一段');await shot(lab,'flood-diversion');
  await visit('geography.xiang8-upper-mine-renewal');await change(14,0);await change(6,1);await push('同期');await shot(lab,'mine-regrowth');
  await visit('civics.r848.012');await push('更想演示');await change(3,0);await push('安排演示');await shot(lab,'classroom-rehearsal');
  await visit('civics.people-first-needs');await change(2,0);await change(68,1);await push('小字');await push('推车人');await shot(lab,'path-clearance');
  await visit('civics.r845.009');await push('先问清楚');await push('有别的想法');await push('听对方说');await shot(lab,'household-choice');
  await visit('civics.r845.049');await push('圆瓣');await change(8,0);await push('贴窗透光');await shot(lab,'window-rosette');
  await visit('science.r862.019');await change(70,0);await push('北半球夏至');await change(0,1);await shot(lab,'midnight-sun-track');
  await visit('science.r862.018');await push('夏至');await change(40,0);await shot(lab,'solar-azimuth');
  await visit('science.r862.016');await push('大质量乙');await change(3,0);await shot(lab,'stellar-branches');
  await visit('science.r862.069');await change(97,0);await change(4,1);await shot(lab,'earth-outflow');
  await visit('science.r862.052');await push('中间逆温');await change(4,0);await shot(lab,'inversion-lid');
  await visit('science.r862.072');await change(25,0);await change(4,1);await shot(lab,'heat-island-profile');
  await visit('science.r862.056');await change(3,0);await push('中滴 3');await change(2,1);await shot(lab,'suspended-drops');
  await visit('science.r835.117');await change(4,0);await push('山脚');await shot(lab,'snowline-fall');
  await visit('science.r863.020');await change(60,0);await change(3,1);await check();await shot(lab,'hidden-cavity');
  await visit('science.r862.039');await change(3,0);await push('分开');await shot(lab,'split-surfaces');
  await visit('science.r864.077');await push('地下');await push('剖面');await shot(lab,'subsurface-cut');
  await visit('science.r864.055');await push('圆柱');await push('侧面');await shot(lab,'shadow-orientation');
  await visit('science.r843.006');await change(35,0);await push('反向延长');await shot(lab,'submerged-ray');
  await visit('science.distinguish-light-mixing-filtering-and-dispersion');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'overlapping-beams');
  await visit('science.r864.062');await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await shot(lab,'illuminated-paper');
  await visit('science.r835.013');await push('无色');await push('换到无色杯');await shot(lab,'tinted-cup');
  await visit('science.inclined-plane-tradeoff');await change(65,0);await change(70,1);await shot(lab,'ramp-travel');
  await visit('science.r835.103');await change(120,0);await change(5,1);await shot(lab,'crank-arc');
  await visit('science.r862.066');await change(102,0);await push('分片净作用');await shot(lab,'wing-pressure');
  await visit('science.r862.062');await change(4,0);await push('角度加倍');await push('重新校准');await shot(lab,'pointer-recalibrate');
  await visit('science.test-generator-current-with-closed-motion-controls');await change(-2,0);await push('闭合');await shot(lab,'induction-reversal');
  await visit('science.r863.058');await change(4,0);await push('亮时遮阳');await shot(lab,'twilight-relay');
  await visit('science.r863.080');await change(85,0);await change(75,1);await shot(lab,'battery-return');
  await visit('science.r863.076');await change(4,0);await change(30,1);await shot(lab,'standby-consumption');
  await visit('biology.north-r358-edge-and-inside');await change(58,0);await push('甲细胞');await push('加大倍率');await shot(lab,'epithelium-probe');
  await visit('science.r835.108');await change(3,0);await change(1,1);await push('跟着甲');await shot(lab,'microscope-reference');
  await visit('biology.north-r358-stem-views');await push('乙');await change(62,0);await push('横看');await shot(lab,'stem-section-plane');
  await visit('biology.north-r358-two-pipelines');await push('筛管');await change(76,0);await push('纵向追踪');await shot(lab,'stem-conduits');
  await visit('science.r835-old.018');await change(4,0);await push('糖');await shot(lab,'radish-sucrose');
  await visit('biology.underground-stem-origin');await push('块茎');await change(3,0);await change(82,1);await shot(lab,'tuber-supply');
  await visit('science.r862.048');await change(4,0);await change(4,1);await shot(lab,'leaf-reserve');
  await visit('biology.pep7u-cattail-toughness');await change(57,0);await push('纤维示意');await shot(lab,'tissue-flexion');
  await visit('science.birds-mammals-identifying-traits');await push('身体特征');await push('企鹅');await shot(lab,'bird-silhouette');
  await visit('science.r864.043');await push('贴身内层');await push('标出空隙');await shot(lab,'wing-plumage');
  await visit('science.r835.002');await push('锯齿');await push('尖');await push('分枝');await shot(lab,'leaf-serration');
  await visit('science.wildlife-protection-habitat-corridor');await change(3,0);await push('有遮蔽');await shot(lab,'grassland-gap');
  await visit('science.model-phase-changes-with-the-same-particles');await push('液态');await change(6,0);await shot(lab,'phase-frames');
  await visit('science.separate-water-and-oxygen-in-rust-evidence');await push('有水有氧');await push('缺口');await shot(lab,'exposed-metal');
  await visit('science.r835-old.029');await change(2.5,0);await push('0.8 与 5.5');await shot(lab,'sieve-selectivity');
  await visit('science.r863.052');await push('工字形');await push('转 90°');await shot(lab,'girder-rotation');
  await visit('it.share-a-learning-resource-with-access-and-purpose');await push('分享给同组');await push('同组可读');await push('附阅读任务');await shot(lab,'sharing-purpose');
  await visit('it.check-qr-readability-and-destination');await change(96,0);await push('可读取');await push('地址不符');await shot(lab,'scan-destination');
  await visit('it.check-local-maintenance-and-recovery-options');await push('缺恢复验收');await change(3,0);await shot(lab,'recovery-checklist');
  await visit('history.china-modern-ledger-peace');await change(3,0);await push('红军改编');await push('日期');await push('遮住该栏');await shot(lab,'xian-records');
  await visit('history.r846.015');await push('右组');await push('结果');await push('逐组对照');await change(70,0);await shot(lab,'reform-measures');
  await visit('history.northern-song-restrain-commanders');await push('军事');await change(78,0);await push('原位置');await shot(lab,'song-authorities');
  await visit('history.r848.057');await push('实际工时');await change(61,0);await push('并列');await shot(lab,'factory-hours');
  await visit('history.r847.044');await push('天朝田亩制度');await push('实施');await push('同一行');await shot(lab,'land-plans');
  await visit('geography.brazil-amazon-basin-and-coastal-urban-population');await push('东部沿海');await push('看环境');await shot(lab,'brazil-coast');
  await visit('geography.southern-terrain-span');await change(75,0);await push('地貌乙');await shot(lab,'southern-relief');
  await visit('geography.gded8-upper-ores');await push('铁矿石');await change(2,0);await push('展开说明');await shot(lab,'mineral-use');
  await visit('civics.r845.019');await push('中轴线');await push('延续');await push('同一列');await shot(lab,'heritage-records');
  await visit('math.bnu-eight-upper-isolate');await change(2,0);await change(1,1);await push('先孤立 x');await shot(lab,'isolate-first');
  await visit('math.describe-an-elimination-algorithm-with-a-stop-test');await change(2,0);await push('回代');await shot(lab,'eliminate-return');
  await visit('math.interpret-elimination-identity-versus-contradiction');await change(2,0);await push('消去两项');await shot(lab,'elimination-offset');
  await visit('math.substitute-entire-expression-into-other-equation');await change(-2,0);await change(2,1);await push('漏括号');await shot(lab,'substitution-signs');
  await visit('english.she54-six-lower-distinct-programme-slot');await push('Show');await push('Lab');await shot(lab,'campus-venue');
  await visit('english.bj-three-lower-turn-sunday-ticks-into-a-timed-plan');await change(10,0);await push('Swim');await shot(lab,'sunday-dial');
  await visit('english.jieli6a-check-a-shift-against-a-career-day-card');await push('C');await push('Afternoon');await shot(lab,'visitor-shift');
  await visit('english.pep-six-upper-original-orbit-timetable');await change(15,0);await push('B');await shot(lab,'orbital-schedule');
  await visit('english.free-time-weekly-routine');await change(17,0);await push('Friday');await shot(lab,'weekly-club');
  await visit('english.yilin-seven-upper-distinct-school-day');await push('After');await change(15,0);await shot(lab,'adjacent-period');
  await visit('english.she54-seven-upper-distinct-outing-promise');await change(12,0);await push('确认时间');await shot(lab,'shared-availability');
  await visit('english.lujiao-pep-wusi-nine-whole-distinct-arrangements');await change(3,0);await push('South');await shot(lab,'exhibition-gate');
  await visit('science.r882.046');await change(4,0);await push('第二晚');await shot(lab,'sky-scan-nights');
  await visit('science.r882.007');await change(4,0);await push('星星');await shot(lab,'marked-destination');
  await visit('math.r885.001');await change(3,0);await push('480 格');await shot(lab,'leaf-estimator');
  await visit('math.r885.002');await change(7,0);await push('尽量平分剩段');await shot(lab,'rope-closure');
  await visit('math.r885.028');await change(13,0);await push('手掌');await shot(lab,'span-junction');
  await visit('math.r885.008');await change(3,0);await change(7,1);await shot(lab,'swinging-frame');
  await visit('math.r885.005');await change(1,0);await change(2,1);await push('全看');await shot(lab,'knight-locations');
  await visit('math.r885.006');await change(4,0);await push('乙盒');await push('看全部');await shot(lab,'sample-box');
  await visit('math.r885.007');await change(3,0);await change(3,1);await push('未约定');await shot(lab,'dice-partition');
  await visit('math.r885.003');await change(11,0);await push('遮中间');await shot(lab,'missing-reading');
  await visit('math.r885.010');await change(135,0);await change(8,1);await shot(lab,'rotated-height');
  await visit('math.r885.022');await change(1,0);await push('盒子');await shot(lab,'box-lids');
  await visit('math.r885.027');await change(6,0);await push('拼正方形');await shot(lab,'tangram-gap');
  await visit('math.r885.009');await change(5,0);await push('看列');await push('四行');await shot(lab,'patterned-rows');
  await visit('math.r885.013');await change(8,0);await push('算筹');await shot(lab,'counting-rods');
  await visit('math.r885.020');await change(16,0);await push('换以后');await shot(lab,'cents-exchange');
  await visit('math.r885.024');await change(17,0);await push('6');await push('全部装箱');await shot(lab,'remainder-choice');
  await visit('math.r885.026');await change(3,0);await push('件');await shot(lab,'nested-packing');
  await visit('math.r885.029');await change(130,0);await change(61,1);await shot(lab,'pinwheel-arcs');
  await visit('math.r885.030');await change(2,0);await push('一条折边');await shot(lab,'fold-corner-cut');
  await visit('math.r885.033');await change(4,0);await push('22 格');await shot(lab,'rope-enclosure');
  await visit('math.r885.034');await change(2,0);await change(5,1);await shot(lab,'border-walk');
  await visit('math.r885.031');await change(8,0);await change(4,1);await push('拆捆');await shot(lab,'bundles-tens');
  await visit('math.r885.032');await change(30,0);await push('买了 6 件');await shot(lab,'shelf-condition');
  await visit('math.r885.035');await change(14,0);await change(5,1);await push('全给乙');await shot(lab,'remaining-ballots');
  await visit('math.r885.036');await push('体育在前');await push('按名称');await shot(lab,'align-categories');
  await visit('math.r885.041');await change(-3,0);await change(4,1);await shot(lab,'perpendicular-foot');
  await visit('math.r885.060');await change(2,0);await change(-1,1);await push('加两条直线');await shot(lab,'meeting-lines');
  await visit('math.r885.038');await change(3,0);await push('向左');await shot(lab,'turn-sequence');
  await visit('math.r885.058');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await shot(lab,'bearing-rays');
  await visit('math.r885.045');await change(7,0);await change(3,1);await shot(lab,'lampshade-rings');
  await visit('math.r885.046');await change(3,0);await push('80 cm²');await shot(lab,'displaced-space');
  await visit('math.r885.047');await change(11,0);await change(6,1);await shot(lab,'icon-ratio');
  await visit('math.r885.049');await change(3,0);await push('逆时针 90°');await push('旋转');await shot(lab,'move-then-turn');
  await visit('math.r885.050');await change(3.5,0);await push('整张票');await shot(lab,'discrete-tickets');
  await visit('math.r885.055');await change(16,0);await change(4,1);await change(3,2);await shot(lab,'discount-order');
  await visit('math.r885.056');await change(4,0);await change(3,1);await change(2,2);await shot(lab,'relief-hours');
  await visit('math.r885.057');await change(17,0);await push('3 分');await shot(lab,'score-lattice');
  await visit('math.r885.061');await change(6,0);await change(2,1);await shot(lab,'crossed-sliders');
  await visit('math.r885.062');await change(6,0);await push('扣去公共部分');await shot(lab,'semicircle-lunes');
  await visit('math.r885.064');await change(10,0);await push('加对角线');await shot(lab,'bisector-frame');
  await visit('math.r885.065');await change(35,0);await push('90°');await push('转直角');await shot(lab,'rotating-quadrants');
  await visit('math.r885.069');await change(1,0);await change(0,1);await shot(lab,'roots-meet');
  await visit('math.r885.071');await change(-1,0);await change(-3,1);await shot(lab,'reciprocal-level');
  await visit('math.r885.074');await change(5,0);await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await shot(lab,'annular-membership');
  await visit('math.r885.076');await change(115,0);await push('外心 O');await shot(lab,'angle-centres');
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
  await visit('history.textile-machinery-and-changing-production-bottlenecks');
  await change(7);await change(4,1);
  assert.match(await read(),/实际 4 组。织布是瓶颈/);
  await change(4);await change(7,1);
  assert.match(await read(),/实际 4 组。供纱不足/);
  await visit('science.r862.019');
  await push('北半球夏至');await change(70);await check();
  assert.match(await read(),/白昼约 24 小时/);
  await change(-70);await check();
  assert.match(await read(),/白昼约 0 小时/);
  await visit('biology.north-r358-edge-and-inside');
  await change(58);await push('加大倍率');await push('甲细胞');
  assert.match(await read(),/取样点在核内/);
  await push('乙细胞');
  assert.match(await read(),/取样点在细胞外/);
  await visit('english.bj-three-lower-turn-sunday-ticks-into-a-timed-plan');
  await point(35,97);
  const caption=()=>active.locator('.project-legends').first().innerText();
  assert.match(await caption(),/swim at 9/);
  await line(180,179,333,179);
  await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .project-legends')?.textContent.includes('swim at 11'),null,{timeout:8000});
  await push('遮住字幕');
  await push('显示字幕');
  await visit('english.free-time-weekly-routine');
  await chooseDiagram(0,18);
  await push('Friday');
  assert.match(await caption(),/from 6 to 7 every Friday/);
  assert.equal(await savedProgress(),saved);
  // The default can be a same-goal practice set outside the main task list.
  for(const [code,expected] of [
    ['information-technology/moe-information-technology-2025/118', 'it.choose-sampling-to-answer-a-real-world-question.q2'],
    ['information-technology/moe-information-technology-2025/151', 'it.evaluate-ai-assistance-with-human-corrections.q2'],
    ['information-technology/moe-information-technology-2025/157', 'it.evaluate-ai-assistance-with-human-corrections.q2'],
    ['information-technology/moe-information-technology-2025/171', 'it.evaluate-ai-assistance-with-human-corrections.q2'],
    ['arts/moe-arts-2025/386', 'arts.use-three-distances-and-painting-treatment-for-a-landscape.q1'],
    ['arts/moe-arts-2025/387', 'arts.use-three-distances-and-painting-treatment-for-a-landscape.q1'],
    ['physical-education/moe-pe-health-2025/103', 'pe.adjust-activity-density-and-keep-a-real-weekly-record.q2'],
    ['english/en-comp-2025/26', 'english.ask-repeat-specific-missing-detail.shanghai54-g6-lower-u6-ask-repeat-basic'],
    ['math/moe-math-2025/284', 'math.estimate-large-count-by-representative-units.q2'],
    ['science/moe-science-2025/43', 'science.low-grade-sketch-test-revise.z-2025-01']
  ]){
    await p.evaluate(q=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',q}));
      dispatchEvent(new PopStateEvent('popstate'));
    },code);
    const link=find('.source-actions .study-primary').first();
    if(narrow)await link.tap();else await link.click();
    assert.equal(await find('.mini-quiz').getAttribute('data-question'),expected,code);
    assert((await find('.lesson-task .study-fold').first().textContent()).includes(code),code);
    assert(await active.isVisible(),code);
  }

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics885){
      const cls='.terra885',key=topic885Key;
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
    return {history:Object.keys(history885Labs).length,world:Object.keys(world885Labs).length,science:Object.keys(science885Labs).length,remaining:Object.keys(remaining885Labs).length,timetable:Object.keys(timetable885Labs).length,newLessons:topics885.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R885',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
