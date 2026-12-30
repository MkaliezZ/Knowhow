// Verify the original science questions and their evidence in R836–R839 readers.
'use strict';
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const arg = process.argv[2];
if (!arg) throw Error('Pass an extracted index.html or the local server URL');
const url = /^https?:/i.test(arg) ? new URL(arg) : pathToFileURL(arg);
const offline = url.protocol==='file:';
const read = path=>readFileSync(join(__dirname,'..',path),'utf8');
const source = read('handoff/R833/study/science.js');
const bank = JSON.parse(source.slice(source.indexOf('{'),source.lastIndexOf('}')+1));
const {entries,_sources,_pending} = JSON.parse(read('content/standards/r836.json'));
const originals = Object.fromEntries(Object.entries(bank.tasks).filter(([,t])=>t.status==='未见直接登记'));
assert.equal(Object.keys(originals).length,168);

// Build the expected index independently, retaining the historical defaults.
const clauses = bank.standards;
const oldCount = Object.keys(clauses).length;
const extras = {};
for (const suffix of ['', '-legacy']) {
  const rows = JSON.parse(read('content/standards/r835-science'+suffix+'.json'));
  rows.forEach(({ref,origin},i)=>{
    const id = (suffix?'science.r835-old.':'science.r835.')+String(i+1).padStart(3,'0');
    extras[id] = {ref,origin};
    const clause = clauses[ref];
    if (suffix) clause[3].unshift(id);
    else clause[3].push(id);
  });
}
const expected = {};
for (const [ref,row] of Object.entries(entries)) {
  const link = _sources[row.source].url+'#page='+row.pdf_pages.split('–')[0];
  const clause = clauses[ref] ??= [row.section,link,row.outcome,[],null];
  assert.deepEqual(clause.slice(0,3),[row.section,link,row.outcome],ref);
  const remaining = new Set(row.questions);
  assert.equal(remaining.size,row.questions.length,ref);
  for (const id of row.topics) {
    assert.ok(originals[id] && !expected[id] && row.reasons[id],id);
    const steps = originals[id].pair.map(q=>remaining.delete(q.id));
    const direct = steps.filter(Boolean).length;
    const role = direct===2?'两题':direct===0?'仅任务':steps[0]?'基础题':'迁移题';
    expected[id] = {ref,role,status:['仅条目','单题直引','同条直引两题'][direct],note:'R836 · '+row.reasons[id]};
    clause[3].push(id);
    if (!clause[4] && direct===2) clause[4]=id;
  }
  assert.deepEqual([...remaining],[],'Non-bank question in '+ref);
}
for (const [id,reason] of Object.entries(_pending)) {
  assert.ok(originals[id] && !expected[id] && reason,id);
  expected[id] = {status:originals[id].status,note:'R836 暂缓 · '+reason};
}
assert.deepEqual(Object.keys(expected).sort(),Object.keys(originals).sort());
const added = Object.keys(clauses).length-oldCount;
assert.ok(added>0);

// Only these two transfer questions change the reverse index in R837.
const transfers = {
  'science.inhaled-exhaled-gas-evidence': ['science/moe-science-2025/243','z-pep-3a-gas-02'],
  'science.mars-environment-and-settlement-plan': ['science/moe-science-2025/247','z-pep-6b-mars-03']
};
function expectR837() {
  const review = JSON.parse(read('content/standards/r837.json'));
  assert.deepEqual(Object.keys(review).sort(),Object.keys(_pending).sort());
  assert.equal(Object.keys(review).length,5);
  for (const [id,{ref,question,reason}] of Object.entries(review)) {
    assert.ok(typeof reason==='string' && reason.trim(),id);
    if (transfers[id]) {
      const [code,suffix] = transfers[id];
      assert.equal(ref,code,id);
      assert.equal(question,id+'.'+suffix,id);
      assert.equal(question,originals[id].pair[1].id,id);
      expected[id] = {ref,role:'迁移题',status:'单题直引',note:'R837 · '+reason};
      clauses[ref][3].push(id);
    } else {
      assert.deepEqual([ref,question],['',''],id);
      expected[id] = {status:originals[id].status,note:'R837 暂缓 · '+reason};
    }
  }
}

const turns = 'science.gear-drive-speed-count-mesh';
const directions = 'science.gear-mesh-direction-sequence';
// This original has an older evidence panel. The newer comparison pages
// must follow the R830 exercise, R829 review and earlier comparison links.
function previousTurnEvidence() {
  const supplement = JSON.parse(read('content/practice/concept-supplement.json'));
  const audit = JSON.parse(read('content/standards/r829.json'));
  const {slug} = JSON.parse(read('content/standards/r830.json')).review[turns];
  const links = audit.review[turns].checks.map(name=>{
    const [key,,page] = audit._checks[name];
    const source = audit._sources[key] || supplement.originals[key];
    return source.url+(page?'#page='+page:'');
  });
  const [key,section,,pages] = supplement.review[turns].comparison;
  return {
    rule:audit.review[turns].rule,
    comparison:[section,supplement.originals[key].url+'#page='+pages.split('–')[0]],
    previousLinks:['review-r830.html#'+slug,...links,...supplement.review[turns].checks.map(row=>row[1])]
  };
}

function expectR838() {
  const {sources,clause,review} = JSON.parse(read('content/standards/r838.json'));
  const pageUrl = (key,page)=>sources[key].url+'#page='+page;
  assert.deepEqual(Object.keys(review).sort(),Object.keys(_pending).filter(id=>!expected[id].ref).sort());
  assert.deepEqual([clause.ref,clause.source,clause.printed,clause.page],['r838/stm-science/1','stm-science',115,118]);
  assert.ok(!clauses[clause.ref]);
  clauses[clause.ref] = [clause.section,pageUrl(clause.source,clause.page),clause.outcome,[directions],null];
  for (const [id,{ref,questions,reason,book,checks}] of Object.entries(review)) {
    assert.deepEqual(questions,[],id);
    assert.equal(ref,id===directions?clause.ref:'',id);
    assert.ok(reason.trim() && checks.length,id);
    const task = expected[id];
    task.checks = checks.map(([key,page,label,why])=>[label,pageUrl(key,page),why]);
    task.note = (ref?'R838 · ':'R838 暂缓 · ')+reason;
    if (id===directions) {
      const [key,page,label,location] = book;
      assert.ok(task.checks.some(([,url])=>url===originals[id].book[2]),'Previous textbook '+id);
      Object.assign(task,{ref,role:'仅任务',status:'仅条目',book:[label,location,pageUrl(key,page)],
        scope:'同年级教材活动对照'});
    } else assert.equal(book,undefined,id);
    if (id===turns) Object.assign(task,previousTurnEvidence());
  }
  assert.equal(Object.keys(clauses).length,602);
}

function expectR839() {
  const {sources,review} = JSON.parse(read('content/standards/r839.json'));
  const code = 'r838/stm-science/1';
  assert.deepEqual(Object.keys(review).sort(),[turns,'science.locate-and-check-a-seat-by-row-and-number']);
  assert.deepEqual(clauses[code].slice(3),[[directions],null]);
  for (const [id,{ref,questions,reason,checks,book}] of Object.entries(review)) {
    const task = expected[id];
    assert.ok(!task.ref && reason.trim() && checks.length,id);
    assert.deepEqual(questions,[],id);
    assert.equal(book,undefined,id);
    assert.equal(ref,id===turns?code:'',id);
    task.note = (ref?'R839 · ':'R839 暂缓 · ')+reason;
    for (const [key,page,label,why] of checks)
      task.checks.push([label,sources[key].url+'#page='+page,why]);
    if (ref) {
      Object.assign(task,{ref,role:'仅任务',status:'仅条目'});
      clauses[ref][3].push(id);
    }
  }
}

async function check(browser) {
  const errors = [];
  const page = await browser.newPage({offline,viewport:{width:1280,height:880},reducedMotion:'reduce'});
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(url.href,{timeout:60000});
  const [isR837,isR838,isR839] = await page.evaluate(()=>[
    typeof registerR837==='function',typeof registerR838==='function',typeof registerR839==='function'
  ]);
  assert.ok(!isR839 || (isR838 && isR837),'R839 reader lacks earlier registrations');
  if (isR837) expectR837();
  if (isR838) expectR838();
  if (isR839) expectR839();
  const pendingIds = Object.keys(_pending).filter(id=>!expected[id].ref);
  if (isR837) assert.equal(pendingIds.length,isR839?1:isR838?2:3);
  const counts = await page.evaluate(({originals,expected,clauses,extras,turns})=>{
    const d = window.studyData.find(row=>row.name==='science');
    const find = sel=>document.querySelector(sel);
    function check(ok,label) {
      if (!ok) throw Error(label);
    }
    function equal(a,b,label) {
      check(JSON.stringify(a)===JSON.stringify(b),label);
    }
    function reference(q='') {
      history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',subject:'科学',q}));
      dispatchEvent(new PopStateEvent('popstate'));
    }
    reference();
    const total = Object.keys(clauses).length;
    check(find('.match-count')?.textContent===total+' 条','Science clause count');
    equal(Object.keys(d.standards).sort(),Object.keys(clauses).sort(),'Science inventory');
    for (const [ref,clause] of Object.entries(clauses)) equal(d.standards[ref],clause,'Index '+ref);
    for (const [id,{ref,origin}] of Object.entries(extras)) {
      const extra = d.more[id];
      check(extra?.origin===origin && extra.status==='R835 原创双题','R835 origin '+id);
      equal(extra.refs,[[ref,'新编两题']],'R835 role '+id);
      equal(extra.pair.map(q=>q.id),[id+'.basic',id+'.transfer'],'R835 pair '+id);
      if (expected[origin]?.ref)
        check(extra.note.includes('新编') && extra.note.includes(expected[origin].ref) &&
          !extra.note.includes('未见本任务的直接登记'),'Stale note '+id);
      if (expected[origin]?.note.startsWith('R837 · '))
        check(extra.note.includes('R837'),'R837 origin note '+id);
      if (expected[origin]?.note.startsWith('R839 · '))
        check(extra.note.includes('R839'),'R839 origin note '+id);
    }
    let questions=0, reverse=0, pending=0;
    for (const [id,old] of Object.entries(originals)) {
      const {ref,role,status,note,book=old.book,scope=old.scope,checks=[],previousLinks,comparison,rule} = expected[id];
      const t = d.tasks[id];
      check(t.card===old.card && t.grade===old.grade && t.status===status && t.note===note,'Task '+id);
      equal(t.refs,ref?[[ref,role]]:[],'Roles '+id);
      equal(t.book,book,'Book '+id);
      check(t.scope===scope,'Book scope '+id);
      // Select each reviewed original through its clause, including transfer-only links.
      // Look up pending tasks by ID since they have no clause.
      reference(ref||id);
      const row = [...document.querySelectorAll('.source-row')].find(r=>ref?
        r.querySelector('small').textContent===ref:r.querySelector('h3').textContent===old.title);
      check(row,'Missing reference '+(ref||id));
      if (ref) {
        const [section,link,outcome,ids,selected] = clauses[ref];
        check(row.querySelector('h3').textContent===section && row.querySelector('p').textContent===outcome &&
          row.querySelector('.source-actions a')?.getAttribute('href')===link,'Source '+ref);
        const picker = row.querySelector('[aria-label="选取登记任务"]');
        if (picker) {
          check(picker.value===(selected||ids[0]),'Default '+ref);
          picker.value=id;
          picker.dispatchEvent(new Event('change',{bubbles:true}));
          check(picker.selectedOptions[0]?.textContent.includes(' · '+role+' · '+old.title),'Option '+id);
        } else check(ids.length===1 && row.textContent.includes(' · '+role+' · '+old.title),'Single '+id);
        reverse++;
      } else pending++;
      row.querySelector('.source-actions .study-primary').click();
      const first = role==='迁移题'?1:0;
      for (const step of [first,1-first]) {
        if (step!==first) document.querySelectorAll('.task-tabs button')[step].click();
        const q = old.pair[step], quiz = find('.mini-quiz'), proof = find('.lesson-task .study-fold');
        check(quiz?.dataset.question===q.id && quiz.querySelector('.question-text')?.textContent===q.prompt &&
          find('.task-title')?.textContent===old.title,'Original question '+q.id);
        const links = proof.querySelectorAll('a');
        check(links[0]?.getAttribute('href')===book[2] &&
          proof.textContent.includes(old.pair.map(q=>q.id).join(' / ')),'Textbook and pair '+q.id);
        if (id===turns && !ref) {
          // R829 retains the detailed edition review and unregistered comparison links.
          check(!ref && links[0].textContent.includes('苏教版') && links[0].textContent.includes('第 44 页') &&
            proof.textContent.includes('课标暂缓') && links[1]?.textContent.includes('对照页（未登记）'),
            'R829 review '+id);
        } else {
          check(proof.textContent.includes(book[0]) && links[0].textContent===book[1] &&
            proof.textContent.includes(scope+' · '+status) && proof.textContent.includes(note),
            'Textbook evidence '+q.id);
          if (id===turns) {
            const cardRule = find('.lesson-rule > p');
            check(cardRule?.innerText===rule && cardRule.checkVisibility({visibilityProperty:true}),
              'R829 rule before answering '+q.id);
            check(!proof.textContent.includes('课标暂缓') && !proof.textContent.includes('暂缓原因') &&
              proof.textContent.includes(old.goal),'Stale gear evidence '+q.id);
          } else check(links.length===(ref?2:1)+checks.length,'Unexpected evidence '+id);
        }
        if (previousLinks) {
          const index = ref?2:1;
          check(links[index]?.textContent.includes('对照页（未登记）') &&
            links[index].textContent.includes(comparison[0]) && links[index].getAttribute('href')===comparison[1],
            'Unregistered comparison '+q.id);
          equal([...links].slice(index+1,links.length-checks.length).map(link=>link.getAttribute('href')),
            previousLinks,'Previous comparison pages '+q.id);
        }
        for (const [index,[label,url,why]] of checks.entries()) {
          const link = links[links.length-checks.length+index];
          check(link?.textContent===label && link.getAttribute('href')===url &&
            proof.textContent.includes(why),'Comparison '+index+' '+q.id);
        }
        if (ref) {
          const [section,link,outcome] = clauses[ref];
          check(links[1].textContent===role+' · '+section && links[1].getAttribute('href')===link &&
            proof.textContent.includes(ref) && proof.textContent.includes(outcome),'Clause evidence '+id);
        }
        if (q.options) {
          const choices = quiz.querySelectorAll('.option-row');
          check(choices.length===q.options.length && q.options.every((v,i)=>
            choices[i].textContent===String.fromCharCode(65+i)+v),'Options '+q.id);
          choices[q.answer.charCodeAt(0)-65].click();
        } else {
          const input = quiz.querySelector('.number-entry input');
          input.value=String(q.value);
          input.dispatchEvent(new Event('input'));
        }
        quiz.querySelector('.study-primary').click();
        const result = quiz.querySelector('.result.correct');
        check(result?.textContent.includes(q.answer) && result.textContent.includes(q.feedback),'Grading '+q.id);
        questions++;
      }
    }
    return {questions,reverse,pending,total};
  },{originals,expected,clauses,extras,turns});
  const newClauses = added+Number(isR838);
  assert.deepEqual(counts,{questions:336,reverse:168-pendingIds.length,
    pending:pendingIds.length,total:oldCount+newClauses});
  await page.setViewportSize({width:360,height:780});
  const pendingId = pendingIds.find(id=>id!==turns);
  const mobileIds = [Object.keys(expected).find(k=>expected[k].role==='迁移题'),pendingId];
  if (isR837) mobileIds.push(...Object.keys(transfers));
  if (isR838) mobileIds.push(directions,turns);
  for (const id of new Set(mobileIds.filter(Boolean))) {
    const q = originals[id].pair[1];
    await page.locator('.study-search').fill(q.id);
    await page.locator('.source-actions .study-primary').first().click();
    assert.equal(await page.locator('.mini-quiz').getAttribute('data-question'),q.id);
    if (id===turns && isR839) {
      const rule = page.locator('.lesson-rule > p').first();
      assert.ok(await rule.isVisible(),'Mobile gear rule');
      assert.equal(await rule.innerText(),expected[id].rule);
    }
    await page.locator('.lesson-task .study-fold summary').click();
    const proof = await page.locator('.lesson-task .study-fold').innerText();
    assert.ok(proof.includes(id===turns && !isR839?'课标暂缓':expected[id].note),id);
    for (const [label] of expected[id].checks||[]) assert.ok(proof.includes(label),id);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id);
  }
  assert.deepEqual(errors,[]);
  console.log(isR839?'R839':isR838?'R838':isR837?'R837':'R836',offline?'offline':'hosted',counts,newClauses,'new clauses passed');
}

(async()=>{
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {await check(browser);}
  finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
