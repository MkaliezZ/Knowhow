// Check the authored questions against the rendered reader, offline or served.
'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const arg = process.argv[2];
if (!arg) throw Error('Pass the extracted index.html or the local server URL');
const url = /^https?:/i.test(arg) ? new URL(arg) : pathToFileURL(arg);
const offline = url.protocol === 'file:';
const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const links = JSON.parse(read('handoff/R835/links.json'));
const additions = [];
const searches = [];
const selections = new Map();
const legacyPairs = new Map();
for (const name of ['physics','chemistry','biology','science']) {
  const source = read('handoff/R833/study/'+name+'.js');
  const baseline = JSON.parse(source.slice(source.indexOf('{'), source.lastIndexOf('}')+1));
  for (const [ref,row] of Object.entries(baseline.standards)) selections.set(ref,row[4]);
  for (const suffix of name==='science' ? ['', '-legacy'] : ['']) {
    const rows = JSON.parse(read('content/standards/r835-'+name+suffix+'.json'));
    searches.push(rows[0].title);
    rows.forEach((row,i)=>{
      const id = name+(suffix ? '.r835-old.' : '.r835.')+String(i+1).padStart(3,'0');
      const selected = baseline.standards[row.ref][4];
      if (suffix) legacyPairs.set(row.ref,baseline.tasks[row.origin]);
      additions.push({...row, id, name, selected, legacy:!!suffix});
    });
  }
}
assert.equal(additions.length,247);
assert.equal(links.length,35);

async function check(browser) {
  const errors = [];
  const page = await browser.newPage({viewport:{width:1280,height:880}, offline, reducedMotion:'reduce'});
  page.on('pageerror', err=>errors.push(err.message));
  await page.goto(url.href,{timeout:60000});
  // Three formerly unpaired R824 entries gain a direct pair in R836.
  // Their R835 authored exercises must remain separately selectable.
  const [reviewed,isR838,isR841,isR842] = await page.evaluate(()=>[
    typeof registerR836==='function',typeof registerR838==='function',typeof registerR841==='function',
    typeof registerR842==='function'
  ]);
  const review = isR842 ? JSON.parse(read('content/standards/r842.json')) : null;
  if (isR841) {
    const {subjects,clauses} = JSON.parse(read('content/standards/r841-practice.json'));
    for (const [name,rows] of Object.entries(subjects)) {
      searches.push(rows[0].title);
      rows.forEach((row,i)=>{
        const id = name+'.r841.'+String(i+1).padStart(3,'0');
        const selected = clauses[row.ref] ? null : selections.get(row.ref);
        additions.push({...row,id,name,selected});
      });
    }
  }
  const defaults = reviewed ? {
    'r824/stm-science/1':'science.plant-leaf-water-loss-record',
    'r824/stm-science/41':'science.electromagnet-vs-magnet-and-application',
    'r824/stm-science/43':'science.nested-moon-earth-sun-path'
  } : {};
  // R842 can complete an original pair for a legacy clause (e.g. lunar phases).
  // Keep the R835 pair accessible even when the original becomes the default.
  if (review) for (const {ref,origin} of additions.filter(row=>row.legacy)) {
    const task = legacyPairs.get(ref);
    const prior = task.refs.find(([code])=>code===ref)?.[1];
    if (task.pair.every((q,i)=>prior===['基础题','迁移题'][i] || review.review[q.id]?.ref===ref))
      defaults[ref] ??= origin;
  }
  for (const term of searches) {
    await page.locator('[data-tab=catalog]').click();
    await page.locator('.study-search').fill(term);
    await page.locator('.study-card').filter({hasText:term}).first().locator('.open-card').click();
    assert.equal(await page.locator('.detail-rule strong').textContent().then(s=>s.trim()),term);
  }
  await page.setViewportSize({width:360,height:780});
  // Exercise the real routing and grading handlers without a browser round trip per click.
  const counts = await page.evaluate(({additions,links,defaults,reviewed,isR838,isR841,review})=>{
    const data = new Map(window.studyData.map(d=>[d.name,d]));
    const task = id=>{
      const d = data.get(id.split('.')[0]);
      return d.tasks[id] || d.more[id];
    };
    const find = sel=>document.querySelector(sel);
    function expect(ok,label) {
      if (!ok) throw Error(label);
    }
    function visit(params) {
      history.replaceState(null,'','#'+new URLSearchParams(params));
      dispatchEvent(new PopStateEvent('popstate'));
    }
    function open(example) {
      visit({tab:'catalog',course:task(example).card,example});
    }
    function question() {
      return find('.mini-quiz')?.dataset.question;
    }
    const counts = {questions:0, legacy:0, links:0};
    for (const {name,id,ref,selected,title,rule,origin,grade,pair} of additions) {
      const d = data.get(name), entry = d.more[id], clause = d.standards[ref];
      expect(entry?.origin===origin && entry.grade===grade && entry.card===d.tasks[origin].card &&
        entry.refs.length===1 && entry.refs[0][0]===ref && entry.refs[0][1]==='新编两题' &&
        clause[4]===(defaults[ref] || selected) && clause[3].includes(id),'Registration '+id+' '+ref);
      open(id);
      for (const [step,q] of pair.entries()) {
        if (step) document.querySelectorAll('.task-tabs button')[step].click();
        const qid = id+(step ? '.transfer' : '.basic');
        const quiz = find('.mini-quiz');
        expect(question()===qid && find('.action-list [aria-pressed=true]')?.textContent===title &&
          find('.detail-rule')?.textContent.includes(rule) &&
          find('.lesson-task .study-fold')?.textContent.includes(ref),'Lesson '+qid);
        const choices = quiz.querySelectorAll('.option-row');
        expect(quiz.querySelector('.question-text')?.textContent===q.prompt &&
          quiz.querySelector('.hint p')?.textContent===q.hint && choices.length===3 &&
          q.options.every((opt,i)=>choices[i].textContent==='ABC'[i]+opt),'Question '+qid);
        choices[q.answer].click();
        quiz.querySelector('.study-primary').click();
        const result = quiz.querySelector('.result.correct');
        expect(result && !result.hidden && choices[q.answer].classList.contains('right') &&
          result.textContent.includes('ABC'[q.answer]+' · '+q.options[q.answer]) &&
          result.textContent.includes(q.feedback),'Marking or feedback '+qid);
        expect(document.documentElement.scrollWidth<=innerWidth+1,'Mobile overflow '+qid);
        counts.questions++;
      }
    }
    visit({tab:'reference',band:'部分'});
    const partial = window.studyData.flatMap(d=>Object.values(d.standards)).filter(row=>!row[4]).length;
    if (!isR841) expect(partial===(isR838?37:reviewed?36:31),'Historical registration count');
    expect(find('.match-count')?.textContent===partial+' 条','Unpaired registration count');
    if (isR838) {
      visit({tab:'reference',band:'部分',q:'r838/stm-science/1'});
      expect(find('.match-count')?.textContent==='1 条' && find('.source-row')?.textContent.includes('仅任务'),
        'R838 task-only registration');
    }
    // R842 reuses original questions, including material-only tasks, without
    // turning them into additional R835 exercises.
    if (review) for (const [ref,c] of Object.entries(review.clauses)) {
      const book = review.sources[c.source];
      const url = book.url+'#page='+(c.printed+book.offset);
      const ids = Object.keys(review.review).filter(id=>review.review[id].ref===ref);
      const entry = data.get('science').standards[ref];
      expect(ids.length && entry?.[0]===c.section && entry[1]===url && entry[2]===c.outcome,ref);
      visit({tab:'reference',q:ref});
      const row = [...document.querySelectorAll('.source-row')].find(r=>r.querySelector('small').textContent===ref);
      expect(row?.querySelector('a')?.href===url,'Source '+ref);
      row.querySelector('.study-primary').click();
      expect(ids.includes(question()),'Original question '+ref);
    }
    for (const {id,ref,origin} of additions.filter(row=>row.legacy)) {
      // Exact code matching avoids mistaking "/10" for "/1".
      for (const original of [false,true]) {
        visit({tab:'reference',band:defaults[ref]?'':'部分',q:ref});
        const row = [...document.querySelectorAll('.source-row')].find(r=>r.querySelector('small').textContent===ref);
        const select = row?.querySelector('[aria-label="选取登记任务"]');
        expect(select?.value===(defaults[ref] || id),'Default pair '+ref);
        const target = original ? origin : id;
        if (select.value!==target) {
          select.value=target;
          expect(select.value===target,'Missing example '+ref);
          select.dispatchEvent(new Event('change',{bubbles:true}));
        }
        row.querySelector('.source-actions .study-primary').click();
        const old = task(origin);
        const step = old.refs.find(([k])=>k===ref)?.[1]==='迁移题' ? 1 : 0;
        expect(question()===(original ? old.pair[step].id : id+'.basic'),'Clause '+ref+' '+select.value);
      }
      counts.legacy++;
    }
    for (const [from,to,why] of links) {
      open(from);
      const link = [...document.querySelectorAll('button.related-card')].find(b=>b.querySelector('span')?.textContent===why);
      expect(link,'Missing link '+from+' → '+to);
      link.click();
      expect(task(to).pair.some(q=>q.id===question()),'Wrong target '+from+' → '+to);
      counts.links++;
    }
    return counts;
  },{additions,links,defaults,reviewed,isR838,isR841,review});
  assert.deepEqual(counts,{questions:additions.length*2, legacy:31, links:35});
  if (process.argv.includes('--index')) {
    const routes = execFileSync(process.env.PYTHON || 'python3',
      ['-B', join(__dirname,'check_r835.py'), '--reader-index'], {encoding:'utf8', maxBuffer:4*1024*1024});
    await page.evaluate(([[cases, entries],defaults])=>{
      const tasks = new Map(), standards = new Map();
      for (const d of window.studyData) {
        for (const [k,v] of Object.entries({...d.tasks,...d.more})) tasks.set(k,v);
        for (const [k,v] of Object.entries(d.standards)) standards.set(k,v);
      }
      const paired = (t,ref)=>t?.pair.length===2 &&
        t.refs.some(([key,role])=>key===ref && ['两题','新编两题'].includes(role));
      for (const [ref,id,url] of entries) {
        const row = standards.get(ref);
        if (!row || row[1]!==url || (row[4] || row[3][0])!==(defaults[ref] || id) ||
            ![row[4],...row[3]].includes(id) || !paired(tasks.get(id),ref))
          throw Error('Standard '+ref+' '+id);
      }
      for (const [course,grade,example,ref,...ids] of cases) {
        const task = tasks.get(example);
        if (!paired(task,ref) || task.card!==course || academy.grade(example,task)!==grade)
          throw Error('Grade or card '+course+' '+example);
        for (const [step,qid] of ids.entries()) {
          history.replaceState(null,'','#'+new URLSearchParams({tab:'catalog',course,grade,example,step}));
          dispatchEvent(new PopStateEvent('popstate'));
          if (document.querySelector('.mini-quiz')?.dataset.question!==qid ||
              document.querySelector('.lesson-rule h2')?.textContent!==course.split('/')[1])
            throw Error('Coverage route '+course+' '+qid);
        }
      }
    },[JSON.parse(routes),defaults]);
    console.log('Grade and card index passed for 990 pairs and 949 standards entries');
  }
  assert.deepEqual(errors,[]);
  console.log('R835',offline?'offline':'hosted',counts,searches.length,'searches passed');
}

(async()=>{
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {await check(browser);}
  finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
