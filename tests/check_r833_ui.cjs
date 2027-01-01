// Exercise the same navigation and marking logic in Chrome, with and without a server.
'use strict';
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const arg = process.argv.slice(2).find(x=>!['--r844','--r845','--r846','--r847','--r848'].includes(x));
if (!arg) throw Error('Pass an extracted index.html or a local server URL');
const url = arg.startsWith('http') ? new URL(arg) : pathToFileURL(arg);
const hosted = url.protocol !== 'file:';

async function check(browser, width) {
  const mobile = width < 600;
  const context = await browser.newContext({
    viewport:{width,height:mobile?780:970}, offline:!hosted, isMobile:mobile, hasTouch:mobile, reducedMotion:'reduce'
  });
  try {
    const page = await context.newPage();
    const errors = [];
    page.setDefaultTimeout(14000);
    page.on('pageerror', e=>errors.push(e.message));
    page.on('request', req=>{
      if (/^https?:/.test(req.url()) && (!hosted || new URL(req.url()).origin!==url.origin)) errors.push(req.url());
    });
    await page.goto(url.href, {timeout:40000});
    const {reviewed,isR838,isR839,isR841,isR842,isR843,isR844,isR845,isR846,isR847,isR848,partial} = await page.evaluate(()=>({
      reviewed:typeof registerR836==='function',isR838:typeof registerR838==='function',
      isR839:typeof registerR839==='function',isR841:typeof registerR841==='function',
      isR842:typeof registerR842==='function',isR843:typeof registerR843==='function',
      isR844:typeof registerR844==='function',isR845:typeof registerR845==='function',isR846:typeof registerR846==='function',isR847:typeof registerR847==='function',isR848:typeof registerR848==='function',
      partial:studyData.flatMap(d=>Object.values(d.standards)).filter(row=>!row[4]).length
    }));
    const extended = await page.evaluate(()=>{
      const extra=window.extendedCourses||[];
      const clauses=extra.flatMap(d=>Object.values(d.standards));
      return {clauses:clauses.length,partial:clauses.filter(row=>!row[4]).length,
        tasks:extra.flatMap(d=>Object.keys(d.tasks)).length,
        more:extra.flatMap(d=>Object.keys(d.more)).length+
          (typeof primaryMoreTopics==='undefined'?0:primaryMoreTopics.filter(row=>row[0]===25).length)+
          (typeof earthMoreTopics==='undefined'?0:earthMoreTopics.length)+
          (typeof deepTopics==='undefined'?0:deepTopics.length)+
          (typeof geoNewTopics==='undefined'?0:geoNewTopics.length)+
          (typeof inquiries==='undefined'?0:inquiries.length)+
          (typeof topics862==='undefined'?0:topics862.length)+
          (typeof topics863==='undefined'?0:topics863.length)+
          (typeof topics864==='undefined'?0:topics864.length)+
          (typeof topics873==='undefined'?0:topics873.length)+
          (typeof topics879==='undefined'?0:topics879.length)+
          (typeof topics882==='undefined'?0:topics882.length)+
          (typeof topics884==='undefined'?0:topics884.length)+
          (typeof topics885==='undefined'?0:topics885.length)+
          (typeof topics886==='undefined'?0:topics886.length)+
          (typeof topics888==='undefined'?0:topics888.length)+
          (typeof topics889==='undefined'?0:topics889.length)+
          (typeof topics891==='undefined'?0:topics891.length)+
          (typeof topics892==='undefined'?0:topics892.length)+
          (typeof topics893==='undefined'?0:topics893.length)+
          (typeof topics894==='undefined'?0:topics894.length)+
          (typeof topics895==='undefined'?0:topics895.length)+
          (typeof topics896==='undefined'?0:topics896.length)+
          // Extended courses, including the R898 art additions, are already counted via d.more above.
          (typeof topics897==='undefined'?0:topics897.length)+
          (typeof pairs901==='undefined'?0:pairs901.length)+
          (typeof pairs900==='undefined'?0:pairs900.length)+
          (typeof pairs899==='undefined'?0:pairs899.length)+
          (typeof recordLabs898==='undefined'?0:pairs898.length)+
          (typeof recordLabs897==='undefined'?0:pairs897.length)+
          (typeof recordLabs896==='undefined'?0:pairs896.length)+
          (typeof recordLabs895==='undefined'?0:Object.keys(recordLabs895).length)+
          (typeof recordLabs894==='undefined'?0:Object.keys(recordLabs894).length)+
          (typeof sciencePoints==='undefined'?0:sciencePoints.length)+
          (typeof lifeLessons==='undefined'?0:lifeLessons.length)+
          (typeof studyR849==='undefined'?0:Object.values(studyR849.lessons).flat().length)};
    });
    const additional = await page.evaluate(()=>window.humanities?.length===3);
    if (process.argv.includes('--r844')) assert.ok(isR844,'Expected R844 reader');
    if (process.argv.includes('--r846')) assert.ok(isR846 && isR845,'Expected R846 and earlier registrations');
    if (process.argv.includes('--r848')) assert.ok(isR848 && isR847,'Expected R848 and earlier registrations');
    if (process.argv.includes('--r847')) assert.ok(isR847 && isR846,'Expected R847 and earlier registrations');
    if (process.argv.includes('--r845')) assert.ok(isR845,'Expected R845 reader');
    if (isR845) assert.ok(isR844,'R845 reader lacks R844 registration');
    if (isR844) assert.ok(isR843 && additional,'R844 reader lacks R843 or humanities');
    const practice = isR841 ? require('../content/standards/r841-practice.json') : null;
    const extraClauses = (isR841 ? Object.keys(require('../content/standards/r841.json').clauses).length+
      Object.keys(practice.clauses).length : 0) +
      (isR842 ? Object.keys(require('../content/standards/r842.json').clauses).length : 0) +
      (isR843 ? Object.keys(require('../content/standards/r843.json').clauses).length : 0) +
      (isR844 ? Object.keys(require('../content/standards/r844.json').clauses).length : 0) +
      (isR845 ? Object.keys(require('../content/standards/r845.json').clauses).length : 0) +
      (isR846 ? Object.keys(require('../content/standards/r846.json').clauses).length : 0) +
      (isR847 ? Object.keys(require('../content/standards/r847.json').clauses).length : 0) +
      (isR848 ? Object.keys(require('../content/standards/r848.json').clauses).length : 0);
    const newPairs = isR843 ? Object.values(require('../content/standards/r843-practice.json')).flat().length : 0;
    const humanitiesPairs = (isR848 ? [844,845,846,847,848] : isR847 ? [844,845,846,847] : isR846 ? [844,845,846] : isR845 ? [844,845] : isR844 ? [844] : [])
      .flatMap(rev=>Object.values(require('../content/standards/r'+rev+'-humanities.json')))
      .reduce((n,subject)=>n+subject.practice.length,0);
    if (!isR841) assert.equal(partial,isR838?37:reviewed?36:31);
    const find = s=>page.locator(s);
    const tab = async name=>{
      if (!await find('.rail-body').isVisible()) await find('.mobile-menu').click();
      await find('[data-tab="'+name+'"]').click();
    };
    async function fits(label) {
      const overflow = await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      assert.ok(overflow<=1,label+' overflow '+overflow);
      assert.deepEqual(errors,[],label);
    }
    const course = async (key,id='',step=0)=>{
      await page.evaluate(({key,id,step})=>{
        history.pushState(null,'','#'+new URLSearchParams({tab:'catalog',course:key,example:id,step}));
        dispatchEvent(new PopStateEvent('popstate'));
      },{key,id,step});
    };
    assert.deepEqual(await find('.subject-tile strong').allTextContents(), ['英语','数学','物理','化学','生物','科学']);
    assert.equal(await find('.quick-demo button').count(),6);
    await fits('home');
    await find('.quick-demo [data-subject=英语]').click();
    // A dedicated activity may now precede the original English demonstration.
    const sharedEnglish=find('.lesson-rule .shared-workshop > summary');
    if(await sharedEnglish.count()) {
      assert.ok(await find('.lesson-rule > .topic-lab').count());
      await sharedEnglish.click();
    }
    const upgraded=await find('.language-scene').count();
    if(upgraded){
      const scene=find('.language-scene');
      await scene.getByRole('button',{name:'问地点'}).click();
      await scene.getByRole('button',{name:'盖住改写句'}).click();
      assert.equal(await scene.locator('.language-covered').count(),2);
      await scene.getByRole('button',{name:'揭开下一块'}).click();
      assert.equal(await scene.locator('.language-covered').count(),1);
      await scene.getByRole('button',{name:'揭开下一块'}).click();
      assert.match(await scene.locator('.language-sentence').last().innerText(),/tickets are/);
      await find('.language-extra summary').click();
    }
    const classic=upgraded?find('.language-extra .lab-widget'):find('.lab-widget');
    const words=classic.locator('div button');
    for (const index of [1,2,0]) await words.nth(index).click();
    assert.match(await classic.locator('output').innerText(),/答对了/);
    await tab('home');
    await find('.quick-demo [data-subject=数学]').click();
    const sharedGraph=find('.lesson-rule summary').filter({hasText:'再看本课的共用教具'});
    if(await sharedGraph.count())await sharedGraph.click();
    const out = find('.lab-widget output');
    const initial = await out.textContent();
    await find('.lab-widget input').nth(1).press('Home');
    assert.notEqual(initial,await out.textContent());
    await fits('graph');
    await tab('catalog');
    const query=find('.study-search');
    for (const term of ['定语从句','韦达定理','开普勒第三定律','勒夏特列原理']) {
      await query.fill(term);
      await find('.study-card').filter({hasText:term}).first().locator('.open-card').click();
      assert.ok((await find('.detail-rule').allTextContents()).some(t=>t.includes(term)),term);
      await tab('catalog');
    }
    await find('[aria-label="学段"]').selectOption('互动');
    assert.ok(await find('.study-card').count()>0);
    assert.equal(await find('.study-card .demo-mark').count(),await find('.study-card').count());
    await tab('reference');
    const mode = find('[aria-label="资料类型"]');
    const search = find('.study-search');
    const count = ()=>find('.match-count').innerText();
    assert.equal(await count(),((isR838?3551:reviewed?3550:3515)+extraClauses+extended.clauses+(additional?561:0))+' 条');
    await search.fill('english.regular-plural-word-endings.q2');
    await find('.source-actions .study-primary').first().click();
    assert.equal(await find('.mini-quiz').getAttribute('data-question'),'english.regular-plural-word-endings.q2');
    await tab('reference');
    await search.fill('english/en-comp-2025/0');
    await find('[aria-label="选取登记任务"]').first().selectOption('english.food-offer-polite-choice');
    await find('.source-actions .study-primary').first().click();
    assert.equal(await find('.mini-quiz').getAttribute('data-question'),'english.food-offer-polite-choice.q3');
    await tab('reference');
    await mode.selectOption('部分');
    assert.equal(await count(),(partial+extended.partial)+' 条');
    await find('.source-actions .study-primary').first().click();
    assert.match(await find('.lesson-task .study-fold:not([data-drill])').textContent(),/直引|仅条目/);
    await tab('reference');
    await mode.selectOption('任务');
    assert.equal(await count(),((additional?23293:19594)+extended.tasks)+' 条');
    if (isR841) {
      await mode.selectOption('补充');
      assert.equal(await count(),(949+newPairs+Object.values(practice.subjects).flat().length+(additional?17:0)+humanitiesPairs+extended.more)+' 条');
    }
    await mode.selectOption('资料');
    await find('.source-actions .study-primary').first().click();
    assert.match(await find('.lesson-rule .study-tag').innerText(),/资料任务/);
    assert.ok(await find('.mini-quiz').isVisible());
    await tab('reference');
    await search.fill('english/en-comp-2025/431');
    assert.equal(await count(),'1 条');
    const pair = await page.evaluate(()=>{
      const d=studyData.find(d=>d.name==='english');
      const id=d.standards['english/en-comp-2025/431'][4];
      const q=d.more[id]||d.tasks[id];
      return [q.pair[0].id,q.origin||id];
    });
    await find('.source-actions .study-primary').click();
    assert.equal(await find('.mini-quiz').getAttribute('data-question'),pair[0]);
    await find('.lesson-task .study-fold:not([data-drill]) summary').click();
    assert.match(await find('.lesson-task .study-fold:not([data-drill])').innerText(),/english\/en-comp-2025\/431/);
    await fits('clause');
    if(hosted) {
      await page.getByText('查看原任务与诊断练习',{exact:true}).click();
      await find('#library').waitFor({state:'visible'});
      assert.equal(await page.evaluate(()=>new URLSearchParams(location.hash.slice(1)).get('topic')),pair[1]);
      await tab('home');
    }
    const [number,audio,observation,extra,group,diagram] = await page.evaluate(()=>{
      function locate(name,condition,src='tasks') {
        const pool=studyData.find(d=>d.name===name)[src];
        for (const [id,t] of Object.entries(pool)) {
          const step=t.pair.findIndex(q=>t.card&&condition(q,t));
          if (step>=0) return [t.card,id,step,t.pair[step]];
        }
      }
      const examples=Object.values(studyData.find(d=>d.name==='english').tasks);
      const card='英语/细节定位和对象核对';
      const entry=examples.find(t=>t.card===card);
      return [locate('math',q=>q.value===0&&q.tolerance<1),locate('english',q=>q.audio&&
        (typeof offlineClips==='undefined'||offlineClips.has(q.audio))),
        locate('english',(_,t)=>t.status==='课堂观察'),locate('english',()=>true,'more'),
        [card,entry.title],locate('math',q=>q.image)];
    });
    await course(...number);
    const input=find('.number-entry input'),submit=find('.mini-quiz .study-primary');
    await input.fill('abc');
    assert.equal(await submit.isDisabled(),true);
    await input.fill('1');
    await input.press('Enter');
    assert.ok(await find('.result.incorrect').isVisible());
    await tab('review');
    await find('.open-card').first().click();
    assert.equal(await find('.mini-quiz').getAttribute('data-question'),number[3].id);
    await input.fill('０');
    await submit.click();
    assert.ok(await find('.result.correct').isVisible());
    await tab('review');
    assert.equal(await find('.study-card').count(),0);
    await course(...audio);
    const media=find('audio').first();
    const src=await media.getAttribute('src');
    assert.ok(src.endsWith(hosted?'.wav':'.mp3'),src);
    await media.evaluate(el=>new Promise((resolve,reject)=>{
      el.onloadedmetadata=()=>el.duration>0?resolve():reject(Error('silent'));
      el.onerror=()=>reject(Error(el.src));
      el.load();
    }));
    await course(...observation);
    assert.match(await find('.mini-quiz small').first().innerText(),/不计分/);
    await submit.click();
    assert.equal(await find('.result.correct,.result.incorrect').count(),0);
    for(const id of ['science.eclipse-sun-earth-moon-alignment','science.food-nutrients-and-balanced-meals',
      'science.shadow-blocking-path-start','science.gear-drive-speed-count-mesh']) {
      const item=await page.evaluate(id=>studyData.find(d=>d.subject==='科学').tasks[id],id);
      await course(item.card,id,1);
      assert.equal(await find('.mini-quiz').getAttribute('data-question'),item.pair[1].id);
      if(id.includes('shadow')) assert.match(await find('.lesson-rule .study-tag').innerText(),/4 年级/);
      if(id.includes('gear')) {
        const evidence=await find('.lesson-task .study-fold:not([data-drill])').textContent();
        if(isR839) {
          assert.deepEqual(item.refs,[['r838/stm-science/1','仅任务']]);
          assert.match(evidence,/仅任务 · 第三学段.*r838\/stm-science\/1/);
          assert.doesNotMatch(evidence,/课标暂缓|暂缓原因/);
        } else assert.match(evidence,/暂缓/);
      }
    }
    const retryId='english.pep-selective-one-distinct-supplementary';
    await course('英语/关系从句',retryId,1);
    await find('.lesson-buttons .subtle').first().click();
    await tab('review');
    await find('[aria-label="例题年级"]').selectOption('9');
    assert.equal(await find('.study-card').count(),0);
    await find('[aria-label="例题年级"]').selectOption('11');
    assert.equal(await find('.study-card').count(),1);
    await find('.open-card').click();
    assert.equal(await find('.task-tabs [aria-pressed=true]').textContent(),'迁移题');
    await find('.lesson-buttons .subtle').first().click();
    // Repeated errors must not trap the learner on the first two questions.
    const picks=await page.evaluate(()=>Object.entries(studyData.find(d=>d.name==='english').tasks)
      .filter(([,t])=>t.card==='英语/关系从句'&&t.pair[0].options&&t.status!=='课堂观察')
      .slice(0,3).map(([id,t])=>[id,t.pair[0].id,t.pair[0].answer[0]==='A'?1:0]));
    assert.equal(picks.length,3);
    for(const [id] of picks) {
      await course('英语/关系从句',id);
      await find('.lesson-buttons .subtle').first().click();
    }
    await tab('review');
    await find('.open-card').first().click();
    for (const [,qid,wrong] of picks.reverse()) {
      assert.equal(await find('.mini-quiz').getAttribute('data-question'),qid);
      await find('.option-row').nth(wrong).click();
      await submit.click();
      await find('.result.incorrect').waitFor({state:'visible'});
      await submit.click();
    }
    await course(...diagram);
    await find('.mini-quiz img').evaluate(img=>img.decode());
    await fits('diagram');
    await course(group[0]);
    await find('.task-picker input').fill(group[1]);
    await find('.task-picker button').click();
    assert.equal(await find('.task-title').first().innerText(),group[1]);
    await course(...extra);
    assert.equal(await find('.mini-quiz').getAttribute('data-question'),extra[3].id);
    await fits('secondary pair');

    const results = await page.evaluate(full=>{
      function visit(course,example,step=0) {
        history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,example,step}));
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
      const widgets=studyLabs.keys();
      for(const k of widgets) {
        visit(k,'');
        const box=document.querySelector('.lab-widget,.lens-demo,.topic-lab[data-model=circuit],.topic-lab[data-model=cell]');
        if(!box||!box.querySelector('output')?.textContent||document.documentElement.scrollWidth>innerWidth+1)
          throw Error('Missing or overflowing widget '+k);
      }
      let details=0;
      if (full) for (const d of studyData) for(const detail of d.details) {
        const id=detail.topic, t=d.tasks[id]||d.more[id];
        visit(t.card,id);
        const active=document.querySelector('.action-list [aria-pressed="true"]');
        if(active?.textContent!==detail.title||!document.querySelector('.detail-rule')?.textContent.includes(detail.rule)||
          document.querySelector('.mini-quiz')?.dataset.question!==t.pair[0].id) throw Error('Unreachable detail '+id);
        details++;
      }
      let n=0;
      for(const d of studyData) for(const c of d.cards) {
        if(!full&&n>=30) break;
        const t=d.tasks[c.primary]||d.more[c.primary];
        const key=d.subject+'/'+c.title;
        for(const [step,q] of t.pair.entries()) {
          visit(key,c.primary,step);
          const el=document.querySelector('.mini-quiz');
          if(el?.dataset.question!==q.id||el.querySelector('.question-text').textContent!==q.prompt)
            throw Error('Wrong question '+c.primary);
          if(document.querySelector('.lesson-rule h2').textContent!==c.title) throw Error('Wrong title '+key);
          if(!document.querySelector('.lesson-task .study-fold').textContent.includes(q.id)) throw Error('Missing proof '+q.id);
          if(!step && document.querySelectorAll('button.related-card').length>4) throw Error('Too many links '+key);
          if(q.options) el.querySelectorAll('.option-row')[q.answer.charCodeAt(0)-65].click();
          if(Number.isFinite(q.value)) {
            const input=el.querySelector('.number-entry input');
            input.value=String(q.value);
            input.dispatchEvent(new Event('input'));
          }
          el.querySelector('.study-primary').click();
          const result=el.querySelector('.result');
          if(!result.textContent.includes(q.answer)||result.classList.contains('incorrect')) throw Error('Marking '+q.id);
          n++;
        }
      }
      return [widgets.length,n,details];
    },mobile&&!hosted);
    assert.ok(results[0]>=65);
    if(mobile&&!hosted) assert.ok(results[1]>=1400);
    await fits('completed');
    console.log('R833',hosted?'hosted':'offline',width,'widgets',results[0],'primary answers',results[1],'details',results[2]);
  } finally {await context.close();}
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {for(const width of [1350,360]) await check(browser,width);}
  finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
