// node tests/check_r875_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('biology.suke-r356-cell-organ-category');await change(2,0);await push('吞噬细胞');await shot(lab,'immune-scope');
  await visit('biology.defense-scale');await push('细胞');await change(72,0);await shot(lab,'spleen-trace');
  await visit('biology.model-accuracy-and-beauty');await change(3,0);await push('原色');await shot(lab,'stomach-connect');
  await visit('biology.suke-r356-birth-as-time-marker');await change(0,0);await shot(lab,'birth-marker');
  await visit('biology.emotion-and-event');await change(69,0);await push('接力赛');await push('事件');await shot(lab,'baton-review');
  await visit('biology.biotic-abiotic-factor-and-relevance');await change(120,0);await push('光照');await shot(lab,'canopy-brightness');
  await visit('biology.jishao-r354-organism-or-setting-changes');await change(70,0);await push('细长鸟喙');await shot(lab,'bird-beak-arrow');
  await visit('biology.compare-river-recovery-phases-with-a-matched-reach');await push('治理以后');await push('加同口径记录');await shot(lab,'river-visitors');
  await visit('biology.distinguish-rare-species-examples-and-types-of-conservation-in-a-concept-map');await push('迁地保护');await shot(lab,'dove-tree');
  await visit('biology.pep7u-occurrence-question-words');await push('乙地');await push('有多少');await shot(lab,'egret-counts');
  await visit('biology.separate-local-plant-distribution-abundance-and-use-records');await push('位置图');await push('老梨树');await shot(lab,'tree-census');
  await visit('biology.bnu-seven-lower-folio-141');await push('三个孔');await push('有照片');await shot(lab,'leaf-holes');
  await visit('biology.north-r358-proposal-data');await change(4,0);await push('记录色差');await shot(lab,'leaf-palette');
  await visit('biology.north-r358-plant-questions');await change(3,0);await push('碳氧平衡');await shot(lab,'plant-zoom');
  await visit('biology.north-r358-reserve-claim');await change(76,0);await push('在哪里');await shot(lab,'cotyledon-open');
  await visit('biology.pep7u-nodule-place-grammar');await push('根瘤');await push('里面的生物');await shot(lab,'root-nodules');
  await visit('biology.north-r354-questions-about-life');await change(7,0);await push('开花');await shot(lab,'lake-phenology');
  await visit('biology.pep8l-growth-factor-categories');await change(21,0);await push('风大');await shot(lab,'crown-tilt');
  await visit('biology.sort-biology-questions-by-form-function-and-environment-relationship');await push('外形');await push('鱼');await shot(lab,'fish-questions');
  await visit('biology.pep7u-breath-response-index');await change(3,0);await push('鲸');await shot(lab,'whale-breath');
  await visit('biology.jishao-r357-specimens-vs-people');await change(2,0);await push('显示说明');await shot(lab,'specimen-trace');
  await visit('biology.suke-r356-discovery-timeline');await push('地点');await push('显示');await shot(lab,'dig-sites');
  await visit('biology.pep8l-chengjiang-two-dates');await change(2,0);await push('澄江化石');await shot(lab,'chengjiang-layers');
  await visit('biology.jishao-r357-travel-record');await change(65,0);await push('考察簿');await shot(lab,'voyage-journal');
  await visit('biology.suke-r356-separate-evidence-types');await push('化石照片');await push('分列');await shot(lab,'fossil-or-molecule');
  await visit('biology.suke-r356-two-time-scales');await change(2,0);await push('今年育雏');await shot(lab,'chick-time');
  await visit('biology.suke-r356-mindmap-topic-home');await push('个体比较');await push('不同');await shot(lab,'flowers-variation');
  await visit('biology.plant-tissue-culture-origin-and-development-map');await change(3,0);await push('另列种子');await shot(lab,'seedling-trace');
  await visit('biology.highland-trait-evidence');await push('适应');await push('犏牛');await shot(lab,'plateau-breeds');
  await visit('biology.pep7u-porpoise-food-region');await push('分布');await push('江豚');await shot(lab,'porpoise-map');
  await visit('biology.separate-an-animal-caption-trait-from-its-reported-range');await change(2,0);await push('尾羽');await shot(lab,'plume-scale');
  await visit('biology.choose-a-direct-sighting-record-or-document-for-the-nature-question');await change(10,0);await push('池边白鹭');await shot(lab,'pond-decade');
  await visit('history.distinguish-seasonal-calendar-correction-from-sexagesimal-time-notation');await change(3,0);await push('补一个月');await change(64,1);await shot(lab,'intercalary-month');
  await visit('history.compare-song-yuan-trading-partner-counts-without-inferring-trade-value');await change(6,0);await change(4,1);await push('另附货值');await shot(lab,'sea-merchants');
  await visit('history.keep-households-and-people-distinct-in-migration-records');await change(4,0);await change(5,1);await push('另附齐全名册');await shot(lab,'households-move');
  await visit('history.separate-industrial-population-counts-from-malthus-causal-claims');await change(180,0);await change(130,1);await push('两表并列');await shot(lab,'industrial-index');
  await visit('history.separate-looms-workshops-and-workers-before-comparing-craft-scale');await change(3,0);await change(4,1);await push('附工人册');await shot(lab,'loom-register');
  await visit('history.zheng-return-envoys');await change(8,0);await push('另有余数');await push('第六次返航');await shot(lab,'envoy-journey');
  await visit('history.pep9-early-civilization-separate-pyramid-construction-date-from-later-ruler-title');await change(1800,0);await push('注明当时统治者');await push('假想碑铭时期');await shot(lab,'pyramid-dates');
  await visit('history.pep9-early-civilization-keep-two-usefully-concurrent-regional-timelines');await change(630,0);await change(18,1);await push('只有年代');await shot(lab,'parallel-cultures');
  await visit('history.iberian-colonial-ports-mines-and-forced-labor');await change(3,0);await push('葡萄牙 · 巴西');await push('另查社会代价');await shot(lab,'port-colonies');
  await visit('history.independent-farming-centers-and-food-production');await push('中国');await change(3,0);await push('另有路径资料');await shot(lab,'crop-sites');
  await visit('history.ming-maritime-rules-and-macao-lease');await change(2,0);await push('月港');await push('部分贸易许可');await shot(lab,'ming-ports');
  await visit('history.nanzhao-study-journeys');await push('成都');await change(3,0);await push('学习儒学');await shot(lab,'nanzhao-trip');
  await visit('history.china-modern-ledger-red-boat');await change(1981,0);await push('附创作说明');await push('作品');await shot(lab,'red-boat-dates');
  await visit('history.compare-greek-drama-source-material-and-civic-occasion');await change(2,0);await change(3,1);await push('附节庆比赛记录');await shot(lab,'theater-record');
  await visit('history.jin-inscription-scripts');await change(1,0);await change(2,1);await push('已查一处人名');await shot(lab,'paired-inscription');
  await visit('history.northern-cave-art-cross-cultural-evidence');await change(3,0);await push('另附出土地与时期');await push('大同在左');await shot(lab,'grotto-contours');
  await visit('history.wei-jin-calligraphy-painting-sources');await change(5,0);await change(7,1);await push('人物画轮廓');await shot(lab,'painting-alignment');
  await visit('history.western-xia-coin-and-command-token-evidence-roles');await change(3,0);await push('铜币');await push('另有用途说明');await shot(lab,'coin-permit');
  await visit('history.zu-chongzhi-stamp-dates');await change(2,0);await push('另有古代人物资料');await shot(lab,'stamp-dates');
  await visit('history.agriculture-and-handicrafts-cooperative-organization');await change(3,0);await push('手工业');await push('协作关系');await shot(lab,'production-coops');
  await visit('history.china-modern-ledger-boundary');await push('田间立界');await change(3,0);await push('全村面积');await shot(lab,'plot-register');
  await visit('history.household-responsibility-system-and-collective-land');await change(4,0);await push('分户经营');await push('小岗村探索');await shot(lab,'village-contract');
  await visit('history.khrushchev-reform-and-soviet-planning-adjustment');await change(7,0);await change(4,1);await push('总产');await shot(lab,'harvest-yield');
  await visit('history.separate-industrial-project-evidence-from-household-agricultural-outcome-records');await change(4,0);await push('同地同指标');await push('附农业表');await shot(lab,'dam-agriculture');
  await visit('history.postwar-regional-paths');await change(3,0);await change(2,1);await push('各一条');await shot(lab,'afterwar-axis');
  await visit('history.space-milestones-verb');await push('北斗三号');await change(4,0);await push('只见本月');await shot(lab,'orbit-verb');
  await visit('civics.achievement-in-use');await change(4,0);await push('出行');await push('节约路上时间');await shot(lab,'train-comparison');
  await visit('civics.area-and-population-table');await change(5,0);await push('乙地');await push('土地面积');await push('平方千米');await shot(lab,'area-people');
  await visit('civics.care-for-life-and-everyday-work');await push('陪伴孩子');await change(4,0);await push('居民');await shot(lab,'care-and-clean');
  await visit('civics.choose-second-use-by-remaining-feature');await push('纸盒');await push('条件改变');await change(4,0);await shot(lab,'reuse-carton');
  await visit('civics.civil-promises-evidence');await change(4,0);await push('每天开放');await push('未开放');await shot(lab,'opening-week');
  await visit('civics.class-role-learning');await change(4,0);await change(5,1);await push('借书同学');await shot(lab,'shelf-lookup');
  await visit('civics.classify-forest-benefits-from-products-and-shared-environment');await change(4,0);await change(6,1);await push('水的去向');await shot(lab,'grove-water');
  await visit('civics.coexistence-different-interests');await change(4,0);await change(4,1);await change(3,2);await shot(lab,'quiet-partition');
  await visit('civics.common-action-alignment');await push('甲地');await push('流动书屋');await change(4,0);await change(2,1);await shot(lab,'book-van');
  await visit('civics.common-values-in-practice');await change(2,0);await push('互相听完');await shot(lab,'speech-turns');
  await visit('civics.compare-a-service-benefit-and-a-volunteer-learning-outcome');await change(3,0);await change(3,1);await change(80,2);await push('访客');await shot(lab,'book-route');
  await visit('civics.compare-historical-exchange-with-modern-global-production');await push('分工记录');await change(3,0);await push('跨地分工');await shot(lab,'craft-route');
  await visit('civics.compare-proposals-to-preserve-a-shared-environment');await change(3,0);await change(8,1);await push('两项都有');await shot(lab,'project-effects');
  await visit('civics.connect-local-landscape-to-a-livelihood');await change(7,0);await push('分级');await change(62,1);await shot(lab,'field-slope');
  await visit('civics.development-goals-continuity');await change(100,0);await push('待查');await push('质量');await shot(lab,'paired-goals');
  await visit('civics.development-opportunity-conditions');await change(3,0);await change(4,1);await shot(lab,'job-readiness');
  await visit('civics.dignity-versus-applause');await change(5,0);await change(4,1);await shot(lab,'rehearsal-applause');
  await visit('civics.distinguish-central-and-local-scope-of-state-agencies');await change(2,0);await push('县政府');await push('甲县');await shot(lab,'provincial-scope');
  await visit('civics.distinguish-cultural-practice-from-a-modern-achievement');await push('剪纸');await change(95,0);await push('传习记录');await shot(lab,'paper-rail');
  await visit('civics.distinguish-forgiveness-from-permission-to-repeat-a-harmful-action');await push('听完并接受道歉');await push('约好补好后归还');await change(4,0);await shot(lab,'repair-promise');
  await visit('civics.distinguish-personal-water-actions-from-public-water-features');await change(2,0);await change(6,1);await shot(lab,'water-services');
  await visit('civics.distinguish-price-signals-and-public-coordination');await change(7,0);await change(4,1);await push('两条通道');await shot(lab,'local-market');
  await visit('civics.distinguish-time-on-task-from-repeated-checks-in-a-work-record');await change(3,0);await change(11,1);await change(4,2);await shot(lab,'time-checks');
  await visit('civics.event-and-interpretation');await push('乙');await push('保留');await change(75,0);await shot(lab,'stage-thoughts');
  await visit('civics.explain-whom-a-public-order-arrangement-protects');await change(2,0);await change(5,1);await push('读者');await shot(lab,'reading-zone');
  await visit('civics.family-time-notes');await change(18,0);await push('两人');await shot(lab,'family-dial');
  await visit('civics.five-four-six-lower-protection-map');await push('公共场所');await change(3,0);await push('我和家人走散了');await shot(lab,'helping-desk');
  await visit('civics.five-four-six-lower-reciprocal-actions');await push('接受教育');await change(135,0);await push('原来配对');await shot(lab,'flip-duty');
  await visit('civics.five-four-six-lower-shared-special');await change(5,0);await push('大字版');await change(5,1);await shot(lab,'large-print');
  await visit('civics.fivefour4-class-separate-shared-preparation-and-fair-competition');await change(8,0);await push('按各自赛道完成');await change(2,1);await shot(lab,'class-race');
  await visit('civics.global-classroom-fact-lesson');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await change(80,0);await push('打开明天清单');await shot(lab,'pack-checklist');
  await visit('civics.global-classroom-public-project');await change(5,0);await push('存在空段');await change(3,1);await shot(lab,'levee-continuity');
  await visit('civics.global-classroom-purpose-effect');await change(5,0);await change(10,1);await push('平均每天');await shot(lab,'waste-per-day');
  await visit('civics.global-classroom-separate-scale');await change(6,0);await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(2).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(6).click();await shot(lab,'count-regions');
  await visit('civics.global-classroom-shared-loss');await change(3,0);await push('海岸');await push('海洋环境');await shot(lab,'archive-shore');
  await visit('civics.governance-scale');await change(3,0);await change(2,1);await push('另有制度材料');await shot(lab,'record-window');
  await visit('civics.identify-income-by-its-basis');await change(4,0);await change(7,1);await push('按资本份额分配');await shot(lab,'labor-share');
  await visit('civics.keep-the-denominator-and-reported-period-when-sharing-a-civic-technology-result');await change(4,0);await change(3,1);await push('甲地');await push('使用人次');await shot(lab,'service-days');
  await visit('civics.landscape-pair');await change(35,0);await push('蜿蜒河道');await shot(lab,'landscape-crop');
  await visit('civics.local-product-water');await change(7,0);await push('水稻');await push('显示');await shot(lab,'rice-pasture');
  await visit('civics.locate-package-fields-by-question');await change(1,0);await push('装了多少');await push('完好');await shot(lab,'label-lookup');
  await visit('civics.match-a-students-observed-strength-to-a-specific-learning-role');await change(1,0);await change(2,1);await push('看试做');await shot(lab,'team-assign');
  await visit('civics.match-an-online-service-to-an-observable-result');await change(4,0);await push('提交预约');await change(3,1);await shot(lab,'booking-status');
  await visit('it.r875.003');await change(6,0);await change(5,1);await shot(lab,'camera-follow');
  await visit('it.r875.005');await change(4,0);await push('复制');await shot(lab,'clone-wheel');
  await visit('it.r875.010');await change(4,0);await push('下一张');await shot(lab,'hand-swipe');
  await visit('it.r875.013');await change(3,0);await change(6,1);await shot(lab,'edge-name');
  await visit('it.r875.015');await change(3,0);await push('不再保存');await push('重开文件');await shot(lab,'reopen-drawing');
  await visit('it.r875.017');await change(3,0);await push('拼合');await shot(lab,'bridge-stitch');
  await visit('it.r875.018');await change(3,0);await push('星星贴纸');await shot(lab,'sticker-paint');
  await visit('it.r875.029');await change(9,0);await change(4,1);await shot(lab,'twin-scores');
  await visit('it.r875.030');await push('按地点');await change(3,0);await shot(lab,'word-scope');
  await visit('it.r875.034');await push('1900');await push('完整规则');await shot(lab,'leap-year');
  await visit('it.r875.037');await change(6,0);await push('二和五');await shot(lab,'sequence-store');
  await visit('it.r875.038');await change(9,0);await push('比较全程');await shot(lab,'route-lookahead');
  await visit('it.r875.040');await change(3,0);await shot(lab,'switch-release');
  await visit('it.r875.042');await push('蓝色');await push('方形');await push('两项都看');await shot(lab,'double-sieve');
  await visit('it.r875.044');await change(5,0);await push('五时转动');await shot(lab,'infer-switch');
  await visit('it.r875.045');await change(4,0);await push('最后缩短');await change(3,1);await shot(lab,'step-cart');
  await visit('it.r875.046');await push('背面条纹');await push('两面都看');await push('待确认');await shot(lab,'object-reverse');
  await visit('it.r875.047');await active.locator('.project-tools button').nth(1).click();await push('五月');await active.locator('.project-tools button').nth(4).click();await shot(lab,'exhibit-comment');
  await visit('it.r875.051');await active.locator('.project-tools button').nth(0).click();await active.locator('.project-tools button').nth(3).click();await push('读者');await push('说明页');await shot(lab,'offline-handoff');
  await visit('it.r875.053');await change(10,0);await push('晚一站');await shot(lab,'delay-board');
  await visit('it.r875.054');await change(6,0);await change(2,1);await push('共享');await shot(lab,'compute-pool');
  await visit('it.r875.055');await change(5,0);await change(4,1);await shot(lab,'clip-joint');
  await visit('it.r875.056');await change(3,0);await push('中途移到乙台');await shot(lab,'trace-location');
  await visit('it.r875.057');await push('缺第二条');await push('按时刻');await shot(lab,'rows-by-time');
  await visit('it.r875.059');await change(2,0);await push('增加角度');await push('两次');await shot(lab,'turn-command');
  await visit('it.r875.061');await change(5,0);await push('按站点');await shot(lab,'station-weights');
  await visit('it.r875.062');await change(5,0);await push('两边都含');await shot(lab,'boundary-rule');
  await visit('it.r875.064');await push('两种材质');await push('第一组');await push('缺乙有盖');await shot(lab,'condition-pairs');
  await visit('it.r875.065');await active.locator('.project-tools button').nth(1).click();await active.locator('.project-tools button').nth(4).click();await shot(lab,'token-overlap');
  await visit('it.r875.067');await change(4,0);await push('比例');await shot(lab,'next-ratio');
  await visit('it.r875.068');await change(4,0);await push('只动船');await shot(lab,'word-shift');
  await visit('it.r875.070');await change(4,0);await push('乙图');await shot(lab,'image-word');
  await visit('it.r875.072');await change(6,0);await push('点击比例');await shot(lab,'exposure-rate');
  await visit('it.r875.074');await push('明天的新例');await push('照抄结果列');await push('雨');await shot(lab,'future-field');
  await visit('it.r875.075');await change(9,0);await push('全猜七');await shot(lab,'minority-error');
  await visit('it.r875.076');await push('第五格');await push('加上前帧');await shot(lab,'two-frames');
  const center=async el=>{
    await el.evaluate(s=>s.scrollIntoView({block:'center',behavior:'instant'}));
    await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
    return el.boundingBox();
  };
  await visit('biology.suke-r356-cell-organ-category');
  const art=active.locator('.biology875 .project-stage svg').first();
  await change(3);
  for(const [cx,cy,k] of [[97,52,0],[122,85,1],[301,70,3],[227,70,2]]){
    const b=await center(art),x=b.x+b.width*cx/360,y=b.y+b.height*cy/200;
    if(narrow)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
    assert.equal(await active.locator('.project-choices').first().locator('button').nth(k).getAttribute('aria-pressed'),'true');
  }
  await visit('biology.model-accuracy-and-beauty');
  await change(3);await push('新配色');
  assert.match(await active.locator('.topic-result').textContent(),/没有对准胃入口/);
  await change(0);assert.match(await active.locator('.topic-result').textContent(),/接头已经对齐/);
  await visit('civics.five-four-six-lower-shared-special');
  await change(5);await push('普通版');
  assert.match(await active.locator('.topic-result').textContent(),/可阅读 4 人/);
  const page=stage.locator('[data-tap="1"]').first();
  if(narrow)await page.tap();else await page.click();
  assert.match(await active.locator('.topic-result').textContent(),/可阅读 5 人/);
  await visit('civics.global-classroom-purpose-effect');
  await change(5);await change(10,1);await push('平均每天');await check();
  assert.match(await active.locator('.topic-result').textContent(),/达到了计划/);
  await visit('it.r875.034');await push('1900');await push('只查四');await check();
  assert.match(await active.locator('.topic-result').textContent(),/发现反例/);

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let graded=0;
    for(const [n] of topics875){
      const cls='.terra875',key=topic875Key;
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
    return {history:Object.keys(history875Labs).length,biology:Object.keys(biology875Labs).length,civics:Object.keys(civics875Labs).length,newLessons:topics875.length,graded};
  });
  assert.equal(verified.graded,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R875',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
