// node tests/check_r884_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('biology.cell-basic-plan-comparison');await push('叶肉');await push('叶绿体');await change(2.5,0);await push('局部');await shot(lab,'mesophyll-inside');
  await visit('biology.pep7u-frog-ginkgo-units');await push('动物细胞');await push('细胞核');await change(3,0);await push('局部');await shot(lab,'animal-nucleus');
  await visit('biology.r835.037');await push('重叠');await change(2,0);await push('适中');await shot(lab,'specimen-axial-focus');
  await visit('biology.north-r358-model-and-caption');await push('点描');await change(1.3,0);await push('相邻区域');await shot(lab,'cellular-stipple');
  await visit('biology.r835.011');await push('内表皮');await push('叶绿体');await change(3,0);await push('局部');await shot(lab,'epidermal-comparison');
  await visit('biology.identify-which-cell-traits-are-shared-at-the-right-level-of-a-diagram');await push('叶肉');await push('细胞核');await change(2,0);await push('整体');await shot(lab,'nucleated-region');
  await visit('biology.north-r358-one-cell-count');await push('放大单个');await change(4,0);await push('原图');await shot(lab,'count-infusoria');
  await visit('biology.north-r358-structure-level');await push('肌肉');await change(3,0);await push('功能');await shot(lab,'tissue-layers');
  await visit('biology.urine-data-comparing-fluid-spots');await push('重吸收');await push('葡萄糖');await change(72,0);await shot(lab,'renal-transport');
  await visit('biology.excretion-versus-egestion-body-routes');await push('皮肤');await change(82,0);await shot(lab,'waste-route');
  await visit('biology.r851.010');await change(115,0);await push('伸肘');await push('上一帧');await shot(lab,'elbow-direction');
  await visit('biology.abo-red-cell-matching-model');await push('AB');await push('B 类');await change(2.5,0);await shot(lab,'erythrocyte-markers');
  await visit('biology.identify-terminal-and-lateral-buds-by-position-on-the-same-shoot');await push('侧芽');await change(105,0);await push('局部');await shot(lab,'bud-angle');
  await visit('biology.vegetative-origin-root-stem-leaf');await push('块茎');await change(80,0);await push('局部');await shot(lab,'sprout-source');
  await visit('biology.r835.008');await change(17,0);await push('胚根突破');await shot(lab,'seed-germination');
  await visit('biology.r835.007');await change(13,0);await change(4,1);await push('植物');await shot(lab,'net-carbon-flow');
  await visit('biology.pair-greening-coverage-with-a-measured-ecosystem-function');await change(65,0);await push('出水读数');await push('乙坡');await shot(lab,'habitat-buffer');
  await visit('biology.food-web-multi-path-indirect-effects');await push('直接取食');await change(83,0);await push('完整食物网');await shot(lab,'alternate-food-path');
  await visit('biology.suke-r356-mean-and-observation');await change(2,0);await change(-2,1);await push('显示');await shot(lab,'biology-records');
  await visit('biology.biosphere-boundaries-and-connected-systems');await change(5,0);await change(8,1);await push('海岸');await shot(lab,'coast-limit');
  await visit('biology.separate-fossil-impressions-from-inferred-features-in-a-reconstruction');await push('羽痕');await change(66,0);await push('叠加推测');await shot(lab,'fossil-overlay');
  await visit('biology.human-apes-shared-ancestor-branching-evidence');await push('人类和大猩猩');await push('翻转');await change(82,0);await shot(lab,'ancestor-branches');
  await visit('biology.jishao-r357-geologic-scale');await change(46,0);await push('右侧');await push('24 小时');await shot(lab,'geologic-clock');
  await visit('biology.suke-r356-silk-and-sources');await change(78,0);await push('茧');await shot(lab,'silk-interior');
  await visit('physics.infer-where-immersion-ends-from-a-buoyancy-rise-and-plateau');await change(6,0);await push('示意柱');await shot(lab,'immersed-plateau');
  await visit('physics.infer-buoyant-force-from-two-spring-scale-readings');await change(70,0);await push('7.4 N 物块');await shot(lab,'scale-immersion');
  await visit('physics.suke8-lower-displaced');await change(5,0);await shot(lab,'displaced-layers');
  await visit('physics.r835.024');await change(3,0);await push('1025 kg/m³');await push('排水量');await shot(lab,'loaded-hull');
  await visit('physics.choose-a-pressure-control-when-both-force-and-area-change');await change(2.5,0);await push('1.5 倍');await shot(lab,'broadened-feet');
  await visit('physics.r843.003');await push('原子核');await change(7,0);await shot(lab,'atomic-cutaway');
  await visit('physics.r835.004');await push('正向一');await push('反向二');await push('正向三');await push('1.5 V');await shot(lab,'potential-steps');
  await visit('physics.r835.019');await push('红一');await push('绿二');await push('滤片串放');await shot(lab,'beam-filter');
  await visit('physics.r835.012');await change(45,0);await push('正向转动');await push('换向');await shot(lab,'coil-turn');
  await visit('physics.r835.021');await change(30,0);await change(12,1);await push('回波图');await shot(lab,'sound-return');
  await visit('physics.r835.020');await change(5,0);await change(4,1);await shot(lab,'sound-attenuation');
  await visit('physics.scalars-speed');await change(25,0);await change(45,1);await change(20,2);await push('60 m + 90 m');await shot(lab,'journey-pause');
  await visit('chemistry.hujiao-nine-upper-folio-37');await change(800,0);await push('氧气');await shot(lab,'gas-volume-grid');
  await visit('chemistry.hujiao-nine-upper-folio-42');await push('200 格');await push('氮和氧');await shot(lab,'split-percent-grid');
  await visit('chemistry.r835.005');await push('Al³⁺ 和 O²⁻');await change(2,0);await change(3,1);await shot(lab,'neutral-ion-count');
  await visit('chemistry.r835.006');await push('Al³⁺ 和 SO₄²⁻');await change(2,0);await change(3,1);await shot(lab,'polyatomic-group');
  await visit('chemistry.concentration-fraction');await change(8,0);await change(80,1);await push('溶液');await shot(lab,'mass-denominator');
  await visit('chemistry.beijing9-lower-invisible');await change(87,0);await push('均匀后');await shot(lab,'dissolved-visibility');
  await visit('chemistry.distinguish-dissolved-ions-from-retained-molecules');await push('正负离子');await push('一半');await shot(lab,'divided-sample');
  await visit('chemistry.filter-solid');await change(80,0);await push('粗沙与盐水');await shot(lab,'filter-residue');
  await visit('chemistry.distinguish-saturation-from-a-comparison-of-concentration-across-different-solutes');await push('乙');await change(160,0);await shot(lab,'dilute-saturation');
  await visit('chemistry.dissolution-temperature-baseline');await change(80,0);await push('另一示例');await shot(lab,'temperature-delta');
  await visit('chemistry.interpret-dissolution-heating-or-cooling-using-an-unmixed-control');await change(90,0);await push('空白下降');await shot(lab,'blank-drift');
  await visit('chemistry.r835.027');await push('有水有氧');await change(7,0);await push('局部缺口');await shot(lab,'rust-defect');
  await visit('chemistry.r835.015');await push('泡沫少浮渣多');await push('体积等条件相同');await push('浮渣');await shot(lab,'lather-record');
  await visit('chemistry.select-an-alloy-by-comparing-measured-properties-with-service-limits');await push('Q');await change(40,0);await shot(lab,'conductivity-bend');
  await visit('chemistry.product-property-task');await push('密封圈');await push('外力作用时');await shot(lab,'raincoat-shape');
  await visit('chemistry.beijing9-lower-fiber-label');await change(80,0);await push('100 g');await shot(lab,'fibre-remainder');
  await visit('chemistry.match-instrument-parts-to-their-functions-in-an-appendix');await push('量筒');await push('功能');await shot(lab,'vessel-purpose');
  await visit('pe.r866.068');await change(6,0);await push('弯道');await shot(lab,'track-curves');
  await visit('pe.r866.071');await change(136,0);await push('听声');await shot(lab,'start-signal-delay');
  await visit('pe.r872.080');await change(4,0);await push('比赛比分');await shot(lab,'rally-score');
  await visit('pe.r878.070');await change(16.5,0);await push('直接任意球类');await shot(lab,'penalty-area-line');
  await visit('it.r861b.007');await change(6,0);await change(7,1);await shot(lab,'loop-exit-state');
  await visit('it.r861b.010');await change(7,0);await push('逆序');await shot(lab,'adjacent-compare');
  await visit('it.r861b.020');await change(3,0);await push('乙');await shot(lab,'trace-first-error');
  await visit('it.r861b.029');await change(7,0);await push('每四格');await shot(lab,'packet-segments');
  await visit('it.r861b.032');await change(3,0);await push('在线并查看');await shot(lab,'mail-delivery');
  await visit('it.r861b.033');await push('浏览器');await change(2,0);await shot(lab,'browser-response');
  await visit('it.r861b.043');await push('设备乙');await push('上行线路');await shot(lab,'shared-uplink');
  await visit('it.r861b.045');await push('17');await push('移去 17');await shot(lab,'record-lookup');
  await visit('it.r861b.040');await change(7,0);await push('从顶向下');await shot(lab,'sensor-water-depth');
  await visit('it.r861b.041');await change(60,0);await push('竖立');await shot(lab,'device-axes');
  await visit('it.r861b.042');await change(2,0);await change(6,1);await shot(lab,'sensor-shade');
  await visit('practice.r859.029');await change(5,0);await change(2,1);await shot(lab,'sample-spike');
  await visit('it.r861b.059');await change(15,0);await check();await shot(lab,'digit-probe');
  await visit('it.r861b.060');await push('3×3');await push('2 格');await push('补一圈');await change(60,0);await shot(lab,'feature-window');
  await visit('it.r861b.062');await change(5,0);await change(1,1);await shot(lab,'center-update');
  await visit('it.r861b.067');await push('黑底');await push('反色');await shot(lab,'digit-polarity');
  await visit('it.distinguish-prompted-denoising-from-restoring-a-unique-original');await change(4,0);await push('并排');await shot(lab,'noisy-paths');
  await visit('it.evaluate-style-transfer-with-content-and-style-references');await push('圆形');await push('暖色格纹');await shot(lab,'shape-texture');
  await visit('it.test-temporal-continuity-in-generated-video');await push('跳位');await change(3,0);await shot(lab,'frame-jump');
  await visit('it.use-aligned-text-and-image-representations');await push('蓝色');await push('圆形');await push('在方块右边');await shot(lab,'scene-attributes');
  await visit('it.r861.011');await push('下午');await push('留言');await shot(lab,'saved-message');
  await visit('it.r861.002');await change(5,0);await push('看结果');await shot(lab,'input-calculator');
  await visit('it.r861.018');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await push('写清方向');await shot(lab,'meeting-gate');
  await visit('it.r861.027');await change(4,0);await active.locator('.project-tools button').nth(0).click();await push('去掉');await shot(lab,'cropped-address');
  await visit('labor.r858.008');await change(16,0);await push('只铺完整单元');await shot(lab,'pattern-hem');
  await visit('labor.r858.009');await change(4,0);await change(6,1);await shot(lab,'braid-length');
  await visit('labor.r858.010');await change(3,0);await change(5,1);await shot(lab,'stitch-spacing');
  await visit('labor.r858.013');await change(35,0);await change(90,1);await shot(lab,'book-angle');
  await visit('labor.r858.015');await change(14,0);await push('整体转向');await push('必须顺纹');await shot(lab,'grain-layout');
  await visit('labor.r858.016');await change(7,0);await change(6,1);await check();await shot(lab,'sampling-window');
  await visit('labor.r858.017');await push('横梁朝上');await change(6,0);await shot(lab,'printed-overhang');
  await visit('labor.r858.020');await change(8,0);await change(5,1);await change(7,2);await shot(lab,'production-limit');
  await visit('labor.r858.023');await change(10,0);await push('先乙后甲');await shot(lab,'visit-intervals');
  await visit('labor.r867.004');await change(5,0);await change(1,1);await shot(lab,'desk-free-space');
  await visit('labor.r874.038');await push('面对面');await push('导游的');await push('绿树');await shot(lab,'guide-direction');
  await visit('labor.r857.011');await change(4,0);await push('放到蒸架');await shot(lab,'steam-rack');
  await visit('labor.r857.013');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await change(4,0);await shot(lab,'connected-paper');
  await visit('practice.r859.003');await change(35,0);await push('低于圆心');await shot(lab,'roly-poly-torque');
  await visit('practice.r859.007');await change(2,0);await change(4,1);await shot(lab,'cup-interior');
  await visit('practice.r859.012');await change(3,0);await change(4,1);await shot(lab,'aperture-layers');
  await visit('practice.r859.017');await change(9,0);await push('135°');await shot(lab,'petal-cycle');
  await visit('practice.r859.030');await change(8,0);await change(3,1);await shot(lab,'differential-track');
  await visit('practice.r859.031');await change(7,0);await change(9,1);await shot(lab,'folded-roof');
  await visit('practice.r859.032');await change(3,0);await change(2,1);await shot(lab,'roadside-sampling');
  await visit('practice.r860.048');await change(135,0);await change(4,1);await push('显示');await shot(lab,'height-reference');
  await visit('practice.r860.031');await change(15,0);await change(3,1);await push('夹在柱间');await shot(lab,'frame-ends');
  await visit('practice.r860.024');await change(14,0);await change(7,1);await shot(lab,'hotspot-overlap');
  await visit('practice.r860.037');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await push('恰好一个开');await shot(lab,'indicator-logic');
  await visit('practice.r860.044');await change(3,0);await change(4,1);await shot(lab,'rope-effort');
  await visit('practice.r860.010');await change(24,0);await push('合并人数');await shot(lab,'pooled-poll');
  await visit('practice.r860.018');await change(26,0);await change(3,1);await push('含筐');await shot(lab,'basket-net');
  await visit('practice.r860.028');await change(22,0);await change(10,1);await push('长边');await shot(lab,'cylinder-join');
  await visit('practice.r860.039');await change(10,0);await change(1.5,1);await shot(lab,'landing-cluster');
  await visit('practice.r860.040');await change(80,0);await push('按比例多 2%');await shot(lab,'print-bias');
  await visit('english.r884.001');await change(4,0);await push('离开');await shot(lab,'greeting-doorway');
  await visit('english.r884.004');await change(3,0);await push('模仿');await shot(lab,'like-imitate');
  await visit('english.r884.007');await change(3,0);await push('人数');await shot(lab,'listen-number');
  await visit('english.r884.010');await change(3,0);await push('书');await shot(lab,'borrow-polite');
  await visit('english.r884.013');await change(4,0);await push('球');await shot(lab,'missing-wheel');
  await visit('english.r884.016');await change(4,0);await push('代词');await shot(lab,'plural-subjects');
  await visit('english.r884.019');await push('Jo');await push('平常');await shot(lab,'festival-window');
  await visit('english.r884.022');await change(3,0);await push('短裤');await shot(lab,'clothing-pairs');
  await visit('english.r884.025');await change(3,0);await push('杯子');await shot(lab,'joint-table');
  await visit('english.r884.028');await change(2,0);await push('担心');await shot(lab,'speaker-gaze');
  await visit('english.r884.031');await change(3,0);await push('四点半');await shot(lab,'arrival-check');
  await visit('english.r884.034');await push('画了画');await push('强调确实做了');await shot(lab,'emphatic-did');
  await visit('english.r884.037');await change(5,0);await push('湖边');await shot(lab,'bus-stop-route');
  await visit('english.r884.040');await push('时刻表');await push('换例子');await shot(lab,'timetable-transfer');
  await visit('english.r884.043');await change(3,0);await push('Sue');await shot(lab,'speaker-spotlight');
  await visit('english.r884.046');await push('自行车');await push('修旧的');await shot(lab,'receipt-options');
  await visit('english.r884.049');await change(3,0);await change(50,1);await shot(lab,'distance-heat');
  await visit('english.r884.052');await change(3,0);await push('有');await shot(lab,'repair-log');
  await visit('english.r884.058');await change(4,0);await push('回忆');await shot(lab,'story-weeks');
  await visit('english.r884.061');await change(2,0);await push('not always');await shot(lab,'frequency-limits');
  await visit('english.r884.064');await change(3,0);await push('农场');await shot(lab,'count-chickens');
  await visit('english.r884.067');await push('两人');await push('请他们说');await shot(lab,'invite-speaker');
  await visit('english.r884.069');await push('总漏转弯');await push('路线图');await push('新例子');await shot(lab,'error-rehearsal');
  await visit('english.r884.071');await change(5,0);await push('All the students');await shot(lab,'everyone-agreement');
  await visit('english.r884.073');await change(3,0);await push('三点');await push('需要查看');await shot(lab,'confirm-invitation');
  await visit('english.r884.075');await push('Lee');await push('机器人秀');await shot(lab,'watch-with');
  await visit('english.r884.077');await push('but 在中间');await push('比赛');await shot(lab,'contrast-link');
  await visit('english.r884.079');await change(4,0);await push('退开一点');await shot(lab,'rehearsal-distance');
  await visit('english.r884.081');await change(45,0);await push('持有书本');await shot(lab,'purchase-duration');
  await visit('english.r884.085');await push('嘉宾');await change(10,0);await shot(lab,'interview-source');
  await visit('english.r884.087');await push('培育花草');await push('绿色');await push('greenhouse');await shot(lab,'green-house-sign');
  await visit('english.r884.089');await change(1980,0);await push('周末活动');await shot(lab,'same-age-recall');
  await visit('english.r884.091');await push('写短日记');await push('具体举例');await shot(lab,'advice-examples');
  await visit('english.r884.093');await push('接听者');await push('放进句子');await push('Sam 打出');await shot(lab,'caller-listener');
  await visit('english.r884.095');await change(2,0);await push('关键词');await push('需要提示');await shot(lab,'retell-prompts');
  await visit('english.r884.097');await change(2,0);await push('共同改良');await shot(lab,'design-records');
  await visit('english.r884.099');await push('送到');await push('加时间');await push('尝试被动');await shot(lab,'passive-shift');
  await visit('english.r884.101');await push('丙');await push('开头');await shot(lab,'lunar-readings');
  await visit('english.r884.103');await change(3,0);await push('运动队');await shot(lab,'member-zoom');
  await visit('biology.label-overlapping-protection-functions-without-adding-area-twice');await change(6,0);await push('叠合核算');await push('靠东');await shot(lab,'wetland-overlap');
  await visit('biology.match-shelterbelt-service-claims-to-observable-indicators');await change(3,0);await push('对照记录');await push('较强风');await shot(lab,'shelterbelt-traps');
  await visit('biology.match-a-conservation-announcement-to-a-separate-outcome-record');await change(5,0);await push('岸线记录');await push('公顷');await shot(lab,'wetland-observations');
  await visit('biology.jishao-r354-shared-species-or-different-paths');await push('经过中间节点');await change(76,0);await push('完整食物网');await shot(lab,'trophic-counts');
  await visit('biology.jishao-r357-chapter-tree');await push('人类和黑猩猩');await push('翻转');await change(62,0);await shot(lab,'branching-check');
  await visit('biology.jishao-r357-common-ancestor');await push('人类和大猩猩');await push('原顺序');await change(78,0);await shot(lab,'branch-intersection');
  await visit('biology.pep8l-ancestor-tree-tips');await push('黑猩猩和大猩猩');await push('翻转');await change(57,0);await shot(lab,'tips-present');
  await visit('english.r884.033');await change(2,0);await push('颜色');await shot(lab,'lotus-followup');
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
  await visit('biology.cell-basic-plan-comparison');
  await point(55,96);
  assert.match(await read(),/细胞核内/);
  await point(48,61);
  assert.match(await read(),/叶绿体与光合作用/);
  await point(267,89);
  assert.equal(await active.getByRole('button',{name:'整体',exact:true}).getAttribute('aria-pressed'),'true');
  await point(267,89);
  await chooseDiagram(0,1);
  assert.match(await read(),/通常没有可见的叶绿体/);
  await visit('physics.infer-where-immersion-ends-from-a-buoyancy-rise-and-plateau');
  assert.match(await read(),/浮力 3 N/);
  await line(110,80,110,116);
  await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .topic-result')?.textContent.includes('下移 6 格'),null,{timeout:7000});
  assert.match(await read(),/浮力 4 N。全浸后/);
  await chooseDiagram(0,4);
  assert.match(await read(),/刚好完全浸没/);
  await active.locator('.topic-head button').first().click();
  assert.match(await read(),/下移 3 格/);
  await visit('chemistry.concentration-fraction');
  await change(8);await change(80,1);await push('溶液');
  assert.match(await read(),/8 ÷ 80 × 100% ≈ 10%/);
  await push('溶剂');
  assert.match(await read(),/8 ÷ 72 × 100% ≈ 11.11%/);
  await visit('it.r861b.059');
  await chooseDiagram(0,15);
  assert.match(await read(),/读数不同/);
  await chooseDiagram(0,14);
  assert.match(await read(),/读数相同/);
  await visit('practice.r859.030');
  await chooseDiagram(0,2);
  await chooseDiagram(1,6);
  assert.match(await read(),/向左偏/);
  await chooseDiagram(0,6);
  assert.match(await read(),/向前直行/);
  await visit('english.r884.001');
  await push('离开');
  await change(4);
  assert.match(await active.locator('.project-legends').first().innerText(),/Bye, Ella!/);
  await push('遮住字幕');
  assert.equal(await active.getByText('显示字幕',{exact:true}).count(),1);
  await push('显示字幕');
  assert.equal(await savedProgress(),saved);
  await visit('english.r884.085');
  await push('嘉宾');
  await line(132,118,227,118);
  await p.waitForFunction(()=>document.querySelector('.lesson-rule > .topic-lab .project-tools input')?.value==='10',null,{timeout:7000});
  assert.equal(await active.getByRole('button',{name:'嘉宾',exact:true}).getAttribute('aria-pressed'),'true');
  assert.equal(await savedProgress(),saved);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics884){
      const cls='.english880',key=topic884Key;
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
    return {biology:Object.keys(biology884Labs).length,experiments:Object.keys(chemistry884Labs).length,studio:Object.keys(studio884Labs).length,newLessons:topics884.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R884',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
