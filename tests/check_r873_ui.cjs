// node tests/check_r873_ui.cjs <offline index.html or local service URL> [screenshot directory]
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
  await visit('history.ming-great-wall-network-and-construction');await change(3,0);await push('关隘与设施');await push('附明代修筑记录');await shot(lab,'frontier-pass');
  await visit('history.bianzhong-group-check');await push('下层');await change(13,0);await push('计入下层');await push('跨层合计');await shot(lab,'bell-layers');
  await visit('history.yixing-observations-and-calendar');await change(5,0);await change(5,1);await push('同一站');await push('同一时刻');await shot(lab,'calendar-station');
  await visit('history.separate-a-contemporary-political-speech-from-a-later-memorial');await push('建筑照片');await change(2,0);await push('后世纪念');await push('有日期栏');await shot(lab,'memorial-focus');
  await visit('history.decode-rod-numerals-by-alternating-position-and-preserving-a-gap');await change(6,0);await change(0,1);await change(3,2);await push('原顺序');await shot(lab,'counting-blank');
  await visit('practice.junior-creation');await change(5,0);await change(4,1);await change(12,2);await push('试着合盖');await shot(lab,'fit-tray');
  await visit('practice.design-idea');await change(5,0);await change(9,1);await push('标尺寸和用途');await push('右墙');await shot(lab,'shelf-clear');
  await visit('practice.inquiry-explanation');await change(4,0);await push('窗边较亮');await push('两盆不同');await push('报告差别');await shot(lab,'pots-report');
  await visit('biology.suke-r356-fossil-versus-restoration');await change(50,0);await shot(lab,'fossil-wipe');
  await visit('biology.separate-externally-visible-traits-from-labelled-internal-organs-in-a-rabbit-chart');await push('胸腔');await push('附内部示意');await shot(lab,'rabbit-chest');
  await visit('biology.suke-r356-branches-not-ladder');await change(72,0);await push('甲支');await shot(lab,'branch-axis');
  await visit('biology.distinguish-group-fur-appearance-from-what-a-single-hair-record-shows');await push('单根毛');await shot(lab,'polar-strand');
  await visit('biology.bnu-seven-lower-folio-126');await change(80,0);await push('同步缩放');await shot(lab,'fossil-track');
  await visit('biology.pep7u-dinosaur-reconstruction-limit');await push('描颈部');await shot(lab,'dinosaur-neck');
  await visit('biology.suke-r356-wellbeing-at-a-glance');await change(50,0);await shot(lab,'interval-frame');
  await visit('biology.separate-a-marine-habitat-from-echinoderm-body-evidence');await push('海星');await shot(lab,'seabed-catalog');
  await visit('biology.separate-a-life-scene-caption-from-a-period-activity-record');await change(49,0);await shot(lab,'fish-clock');
  await visit('english.adverb-comparative-link-to-action-and-degree');await change(9,0);await change(10,1);await push('一样快');await shot(lab,'runner-timing');
  await visit('english.ask-and-report-height-with-unit');await push('Tim');await change(150,0);await push('米');await shot(lab,'height-reading');
  await visit('english.simultaneous-city-daylight');await change(22,0);await change(5,1);await push('显示读数');await shot(lab,'twin-dials');
  await visit('english.r873.001');await push('mouth');await push('May');await shot(lab,'face-sticker');
  await visit('english.r873.021');await change(3,0);await push('后面');await push('俯视');await shot(lab,'cat-and-lamp');
  await visit('english.r873.034');await push('小鸟');await push('面条');await shot(lab,'pretend-cafe');
  await visit('english.r873.013');await push('同时符合');await push('blue');await push('cats');await shot(lab,'pets-and-color');
  await visit('english.r873.057');await change(5,0);await push('zoo');await shot(lab,'passing-zoo');
  await visit('english.r873.061');await change(4,0);await push('报具体数');await shot(lab,'count-boats');
  await visit('english.r873.074');await change(3,0);await change(9,1);await push('time');await shot(lab,'days-hours');
  await visit('english.animal-body-part-and-action');await push('2');await push('wing');await push('带词');await shot(lab,'hear-wings');
  await visit('english.follow-a-body-part-and-action-in-an-english-direction');await push('2');await push('ear');await push('带词');await shot(lab,'hear-finger');
  await visit('english.plant-photo-label-part');await push('3');await push('leaf');await push('带词');await shot(lab,'hear-roots');
  await visit('english.comparative-survey-report-preserve-group-base');await change(6,0);await change(10,1);await push('比例');await push('两组合看');await shot(lab,'hear-sample');
  await visit('english.count-each-group-versus-total-in-scene-description');await push('全场');await change(4,0);await push('第 2 句');await shot(lab,'hear-group');
  await visit('english.listen-to-revised-quantity-and-total-in-an-english-purchase');await change(4,0);await push('更正后');await push('结账');await shot(lab,'hear-juice');
  await visit('english.compare-a-in-ask-fast-and-father');await change(2,0);await push('ɑː');await push('看提示');await shot(lab,'hear-ask');
  await visit('english.hear-how-english-word-stress-marks-role-or-compound');await change(2,0);await push('重在后');await push('看提示');await shot(lab,'hear-stress');
  await visit('english.model-question-intonation-for-information-and-alternatives');await push('第 3 句');await change(68,0);await push('先升后降');await shot(lab,'hear-finish');
  await visit('english.match-a-floor-label-to-a-room-in-an-english-tour');await change(1,0);await push('左门');await push('二');await shot(lab,'hear-floors');
  await visit('english.paired-place-images-match-viewpoint-and-caption-time');await change(57,0);await push('同机位');await push('附日期');await shot(lab,'hear-street');
  await visit('english.landmark-turn-verify-destination-after-route-update');await change(7,0);await push('right');await push('新路线');await shot(lab,'hear-junction');
  await visit('english.nature-measurement-label-reference-and-units-in-english');await push('从山脚');await change(900,0);await push('标差');await shot(lab,'hear-base');
  await visit('english.superlative-scope-between-local-and-general');await push('两区合看');await change(9,0);await push('标树高');await shot(lab,'hear-trees');
  await visit('english.read-celsius-and-minus-sign-in-an-english-weather-record');await push('甲地');await change(-7,0);await shot(lab,'hear-degrees');
  await visit('english.pep-starting-line-g1-follow-classroom-action-and-show-object');await push('三');await push('举笔');await change(100,0);await shot(lab,'hear-mime');
  await visit('english.pep-starting-line-g1l-answer-a-where-question-with-the-given-position');await push('句二');await change(1,0);await push('看剖面');await shot(lab,'hear-inside');
  await visit('english.pep-starting-line-g2l-mark-a-name-at-the-crossing-of-favourite-season-and-activity');await push('fall');await push('run');await push('May');await shot(lab,'hear-table');
  await visit('english.animal-profile-choose-purpose-and-supported-fact');await change(2,0);await push('乙');await push('有依据');await shot(lab,'hear-folio');
  await visit('english.attribute-an-art-opinion-and-its-evidence-in-english');await push('Kit');await change(2,0);await push('连好其余');await shot(lab,'hear-wires');
  await visit('english.hear-a-concern-and-offer-support-with-a-choice');await change(3,0);await push('邀请合说');await push('比较回应');await shot(lab,'hear-reply');
  await visit('english.english-travel-update-record-endpoint-and-pending-detail');await change(3,0);await push('待查');await push('留存单');await shot(lab,'hear-memo');
  await visit('english.pep-starting-line-g2l-keep-garden-work-in-order-through-more-than-one-season');await change(3,0);await push('fall');await push('回看前后');await shot(lab,'hear-film');
  await visit('english.write-and-review-an-english-experiment-report-by-evidence-stage');await change(2,0);await active.locator('.project-tools button').nth(3).click();await active.locator('.project-tools button').nth(5).click();await active.locator('.project-tools button').nth(10).click();await shot(lab,'hear-sort');
  await visit('english.read-crosswalk-and-light-instructions-together');await change(4,0);await push('斑马线');await push('绿灯');await push('停稳');await shot(lab,'hear-light');
  await visit('english.record-an-english-smart-device-trigger-and-observed-action');await change(2,0);await push('接通');await push('响应');await push('显示路径');await shot(lab,'hear-sensor');
  await visit('english.sports-ranking-apply-primary-and-secondary-rule-in-order');await change(10,0);await change(10,1);await push('看名次');await shot(lab,'hear-ranking');
  await visit('biology.cell-shape-not-size');await change(70,0);await push('近圆形');await shot(lab,'round-scale');
  await visit('biology.jishao-r354-one-feature-two-explanations');await push('合并');await push('水鸟');await shot(lab,'water-bird-feet');
  await visit('biology.jishao-r354-glacier-photo-and-climate-record');await change(23,0);await push('同站年均温');await shot(lab,'glacier-chart');
  await visit('biology.suke-r356-swallow-nest-record');await change(24,0);await push('返回日志');await shot(lab,'eaves-return');
  await visit('biology.separate-habitat-types-and-ecosystem-service-records-when-comparing-forest-scenes');await change(25,0);await push('后附记录');await shot(lab,'wood-runoff');
  await visit('biology.object-and-supporting-diagram');await push('有遮挡');await shot(lab,'cocoon-grid');
  await visit('history.china-modern-ledger-river');await change(3,0);await push('合看');await push('图例齐全');await shot(lab,'border-streams');
  await visit('history.market-motive');await push('出口布匹');await change(4,0);await push('销售市场');await shot(lab,'cotton-route');
  await visit('history.qin-frontier-spatial-governance');await push('水运');await push('湘江与漓江');await push('亮出');await change(4,0);await shot(lab,'lingqu-path');
  await visit('practice.inquiry-evidence');await change(2,0);await change(4,1);await push('已到场');await push('附时间、单位与组别');await shot(lab,'field-obstruction');
  await visit('practice.project-preparation');await change(2,0);await change(3,1);await push('共用一台');await push('全程开放');await shot(lab,'group-queue');
  await visit('practice.inquiry-method');await change(4,0);await change(8,1);await push('补记使用数');await push('同一时刻');await shot(lab,'shared-timestamp');
  await visit('english.adverb-comparative-link-to-action-and-degree');
  await change(14);
  await change(12,1);
  await push('更快');
  await check();
  assert.match(await active.locator('.topic-result').textContent(),/判断正确。Jo runs faster/);
  await active.locator('.topic-head button').first().click();
  assert.match(await active.locator('.topic-result').textContent(),/已冲线 0/);
  await active.locator('.source-preview summary').click();
  const quiz=find('.lesson-task .mini-quiz');
  assert.equal(await quiz.locator('.ear-start').count(),1);
  await active.locator('.play-original').click();
  await p.waitForFunction(()=>document.querySelector('.lesson-task audio')?.currentTime>0);
  if(await quiz.locator('.ear-start').textContent()==='停止')await active.locator('.play-original').click();
  assert.equal(await quiz.locator('audio').evaluate(x=>x.paused),true);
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
  assert.deepEqual(await p.evaluate(()=>window.readWord),[true,'en-GB',.74,'Kim runs as fast as Jo.']);
  await push('显示原文');
  assert.equal(await stage.locator('.dictation-mask').isVisible(),false);
  await check();

  const verified=await p.evaluate(()=>{
    const check=(v,label)=>{if(!v)throw Error(label)};
    const get=s=>document.querySelector(s);
    const visit=(course,example='',step=0)=>{
      history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
      dispatchEvent(new PopStateEvent('popstate'));
    };
    let observations=0;
    for(const [n] of topics873){
      const cls='.terra873',key=topic873Key;
      const id=key(n),t=[...studyData,...extendedCourses].find(d=>d.more[id]).more[id];
      for(const [i,q] of t.pair.entries()){
        visit(t.card,id,i);
        const quiz=get('.mini-quiz');
        check(quiz.dataset.question===q.id&&get('.lesson-task .study-fold').textContent.includes(t.book[1]),'Lesson '+id);
        check(get('.detail-rule')&&get('.action-list [aria-pressed=true]').textContent===t.title,id);
        check(get('.lesson-rule '+cls),'Activity '+id);
        check(get('.lesson-rule .coach-compose'),'Controls '+id);
        check(quiz.textContent.includes('课堂观察 · 不计分')&&quiz.querySelectorAll('.option-row').length===q.options.length,'Observation '+id);

        quiz.querySelector('.study-primary').click();
        const result=quiz.querySelector('.result');
        check(result&&result.textContent.includes('参考答案')&&!result.classList.contains('incorrect')&&result.textContent.includes(q.answer)&&result.textContent.includes(q.feedback),q.id);
        observations++;
      }
    }
    return {historyAndPractice:Object.keys(history873Labs).length,biology:Object.keys(biology873Labs).length,english:Object.keys(reading873Labs).length,newLessons:topics873.length,observations};
  });
  assert.equal(verified.observations,verified.newLessons*2);
  assert.deepEqual(errors,[]);
  console.log('R873',url.protocol,width,verified);
  await p.close();
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{for(const w of [1280,360])await run(browser,w)}
  finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
