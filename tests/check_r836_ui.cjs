// Verify the original science questions and their evidence in R836 and later readers.
'use strict';
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const arg = process.argv.slice(2).find(x=>!['--r844','--r845','--r846','--r847','--r848'].includes(x));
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

function expectOriginalReview(release) {
  const {clauses:added,review,sources} = JSON.parse(read('content/standards/r'+release+'.json'));
  for (const [ref,{section,printed,outcome,source}] of Object.entries(added)) {
    assert.ok(!clauses[ref],ref);
    const url = sources ? sources[source].url : _sources['stm-science'].url;
    const offset = source==='science-2022'?7:3;
    clauses[ref] = [section,url+'#page='+(printed+offset),outcome,[],null];
  }
  // R842 adds the original tasks already registered before R836. A new pair
  // on the same card cannot fill an original slot in either round.
  const roles = ['基础题','迁移题'];
  if (release===842) {
    const supplement = JSON.parse(read('content/practice/concept-supplement.json'));
    for (const [id,old] of Object.entries(bank.tasks)) {
      if (expected[id] || !old.refs.length) continue;
      const refs = old.refs.map(row=>[...row]);
      if (roles.every(role=>refs.some(([,r])=>r==='两题' || r===role))) continue;
      originals[id] = old;
      const checks = supplement.review[id]?.checks?.map(([label,url,,reason])=>[label,url,reason]);
      expected[id] = {ref:refs[0][0],role:refs[0][1],refs,checks};
    }
    assert.equal(Object.keys(originals).length,168+43);
  }
  const uncovered = new Map();
  for (const [id,task] of Object.entries(expected)) {
    if (!task.ref) continue;
    const refs = task.refs || [[task.ref,task.role]];
    originals[id].pair.forEach((q,i)=>{
      if (!refs.some(([,r])=>r==='两题'||r===roles[i])) uncovered.set(q.id,[id,roles[i]]);
    });
  }
  assert.deepEqual(Object.keys(review).sort(),[...uncovered.keys()].sort());
  const notes = new Map();
  for (const [qid,{topic,ref,reason,page,source}] of Object.entries(review)) {
    const [id,role] = uncovered.get(qid);
    assert.equal(topic,id,qid);
    assert.ok(reason.trim() && Number.isInteger(page) && page>0,qid);
    if (!notes.has(id)) notes.set(id,[]);
    const edition = sources ? sources[source].year+' 版' : '印刷';
    notes.get(id).push(role+(ref?'':'暂缓')+'（'+edition+'第'+page+'页）'+reason);
    if (!ref) continue;
    const task = expected[id];
    const refs = task.refs ??= [[task.ref,task.role]];
    const entry = refs.find(([code])=>code===ref);
    if (entry) {
      assert.ok(entry[1]==='仅任务' || entry[1]===roles[1-roles.indexOf(role)],qid);
      entry[1] = entry[1]==='仅任务'?role:'两题';
      if (entry[1]==='两题' && !clauses[ref][4]) clauses[ref][4] = id;
    } else refs.push([ref,role]);
    if (!clauses[ref][3].includes(id)) clauses[ref][3].push(id);
  }
  for (const [id,lines] of notes) {
    const task = expected[id];
    const refs = task.refs ??= [[task.ref,task.role]];
    task.role = refs[0][1];
    const direct = new Set(refs.map(([,r])=>r).filter(r=>r!=='仅任务'));
    task.status = direct.has('两题')?'同条直引两题':['仅条目','单题直引','分条直引'][direct.size];
    task.note = 'R'+release+' · '+lines.join(' ');
  }
}

function expectR841() {
  expectOriginalReview(841);
  const practice = JSON.parse(read('content/standards/r841-practice.json'));
  const authored = [];
  for (const [name,rows] of Object.entries(practice.subjects)) {
    rows.forEach((row,i)=>{
      const id = name+'.r841.'+String(i+1).padStart(3,'0');
      authored.push({...row,id,name});
      if (name!=='science') return;
      const {origin,grade,ref} = row;
      assert.equal(bank.tasks[origin].grade,grade,id);
      if (!clauses[ref]) {
        const {section,url,outcome} = practice.clauses[ref];
        clauses[ref] = [section,url,outcome,[],null];
      }
      const [,,,ids,selected] = clauses[ref];
      if (selected) ids.push(id);
      else ids.unshift(id);
    });
  }
  return authored;
}

async function check(browser) {
  const errors = [];
  const page = await browser.newPage({offline,viewport:{width:1280,height:880},reducedMotion:'reduce'});
  page.on('pageerror',err=>errors.push(err.message));
  await page.goto(url.href,{timeout:60000});
  const [isR837,isR838,isR839,isR841,isR842,isR843,isR844,isR845,isR846,isR847,isR848] = await page.evaluate(()=>[
    typeof registerR837==='function',typeof registerR838==='function',typeof registerR839==='function',
    typeof registerR841==='function',typeof registerR842==='function',typeof registerR843==='function',
    typeof registerR844==='function',typeof registerR845==='function',typeof registerR846==='function',typeof registerR847==='function',typeof registerR848==='function'
  ]);
  if (process.argv.includes('--r844')) assert.ok(isR844,'Expected R844 reader');
  if (process.argv.includes('--r846')) assert.ok(isR846 && isR845,'Expected R846 and earlier registrations');
  if (process.argv.includes('--r848')) assert.ok(isR848 && isR847,'Expected R848 and earlier registrations');
  if (process.argv.includes('--r847')) assert.ok(isR847 && isR846,'Expected R847 and earlier registrations');
  if (process.argv.includes('--r845')) assert.ok(isR845,'Expected R845 reader');
  assert.ok(!isR839 || (isR838 && isR837),'R839 reader lacks earlier registrations');
  if (isR837) expectR837();
  if (isR838) expectR838();
  if (isR839) expectR839();
  assert.ok(!isR841 || isR839,'R841 reader lacks R839 registration');
  const authored = isR841?expectR841():[];
  assert.ok(!isR842 || isR841,'R842 reader lacks R841 registration');
  if (isR842) expectOriginalReview(842);
  if (isR843) {
    expectOriginalReview(843);
    const practice = JSON.parse(read('content/standards/r843-practice.json'));
    for (const [name,rows] of Object.entries(practice)) rows.forEach((row,i)=>{
      const id=name+'.r843.'+String(i+1).padStart(3,'0');
      authored.push({...row,id,name});
      if (name==='science') clauses[row.ref][3].push(id);
    });
  }
  if (isR844) {
    assert.ok(isR843,'R844 reader lacks R843 registration');
    expectOriginalReview(844);
  }
  if (isR845) {
    assert.ok(isR844,'R845 reader lacks R844 registration');
    expectOriginalReview(845);
    // An existing task-only citation may stay, gain a question, or coexist
    // with a new reference. Only the selected original ID changes scope.
    const cases = {
      'science.food-nutrients-and-balanced-meals':[['r824/science-2022/0','基础题']],
      'science.aircraft-types-and-lift-principles':[['r824/stm-science/38','仅任务'],['science/moe-science-2025/183','迁移题']],
      'science.natural-resources-renewable-and-coal':[['r824/stm-science/22','基础题'],['science/moe-science-2025/158','迁移题']]
    };
    for (const [id,refs] of Object.entries(cases)) {
      assert.deepEqual(expected[id].refs,refs,id);
      assert.match(expected[id].note,/^R845 · /,id);
    }
  }
  if (isR846) expectOriginalReview(846);
  if (isR847) expectOriginalReview(847);
  if (isR848) expectOriginalReview(848);
  const pendingIds = Object.keys(_pending).filter(id=>!expected[id].ref);
  if (isR837) assert.equal(pendingIds.length,isR839?1:isR838?2:3);
  const counts = await page.evaluate(({originals,expected,clauses,extras,turns,authored,isR842})=>{
    const d = window.studyData.find(row=>row.name==='science');
    const find = sel=>document.querySelector(sel);
    function check(ok,label) {
      if (!ok) throw Error(label);
    }
    function equal(a,b,label) {
      check(JSON.stringify(a)===JSON.stringify(b),label);
    }
    function reference(q='',subject='科学') {
      history.replaceState(null,'','#'+new URLSearchParams({tab:'reference',subject,q}));
      dispatchEvent(new PopStateEvent('popstate'));
    }
    reference();
    const total = Object.keys(clauses).length;
    check(find('.match-count')?.textContent===total+' 条','Science clause count');
    equal(Object.keys(d.standards).sort(),Object.keys(clauses).sort(),'Science inventory');
    for (const [ref,clause] of Object.entries(clauses)) equal(d.standards[ref],clause,'Index '+ref);
    let extraRoutes=0;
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
      const round = expected[origin]?.note.match(/^R84[1-5] · /)?.[0].slice(0,4);
      if (round) {
        check(extra.note.includes(round),round+' origin note '+id);
        for (const [code,role] of expected[origin].refs)
          check(extra.note.includes(code+'（'+role+'）'),round+' origin role '+id);
      }
      if (isR842) {
        reference(ref);
        const entry = [...document.querySelectorAll('.source-row')].find(r=>r.querySelector('small').textContent===ref);
        const picker = entry?.querySelector('[aria-label="选取登记任务"]');
        check(picker && picker.value===(clauses[ref][4]||clauses[ref][3][0]),'R835 default '+ref);
        picker.value=id;
        picker.dispatchEvent(new Event('change',{bubbles:true}));
        check(picker.selectedOptions[0]?.textContent.includes(' · 新编两题 · 补充 · '+extra.title),'R835 selection '+id);
        entry.querySelector('.source-actions .study-primary').click();
        check(find('.mini-quiz')?.dataset.question===id+'.basic' &&
          find('.lesson-task .study-fold')?.textContent.includes(extra.note),'R835 route '+id);
        extraRoutes++;
      }
    }
    let questions=0, reverse=0, pending=0, authoredQuestions=0, otherQuestions=0;
    for (const {name,id,origin,grade,ref,rule,title,pair,why} of authored) {
      const subject = window.studyData.find(row=>row.name===name);
      const t = subject.more[id];
      check(t?.origin===origin && t.grade===grade && t.card===subject.tasks[origin]?.card &&
        t.status===(id.includes('.r843.')?'R843':'R841')+' 原创双题' && t.goal===why && subject.standards[ref][3].includes(id),'New pair '+id);
      equal(t.refs,[[ref,'新编两题']],'New pair role '+id);
      reference(id,subject.subject);
      find('.source-actions .study-primary').click();
      for (const [step,q] of pair.entries()) {
        if (step) document.querySelectorAll('.task-tabs button')[step].click();
        const qid = id+(step?'.transfer':'.basic');
        const quiz = find('.mini-quiz'), proof = find('.lesson-task .study-fold');
        check(quiz?.dataset.question===qid && find('.detail-rule')?.textContent.includes(rule) &&
          find('.action-list [aria-pressed=true]')?.textContent===title,'New lesson '+qid);
        check(proof?.textContent.includes(ref) && proof.textContent.includes('新编两题') &&
          proof.querySelector('a')?.getAttribute('href')===subject.tasks[origin].book[2],'New pair evidence '+qid);
        const choices = quiz.querySelectorAll('.option-row');
        check(quiz.querySelector('.question-text').textContent===q.prompt &&
          quiz.querySelector('.hint p')?.textContent===q.hint && choices.length===3 &&
          q.options.every((text,i)=>choices[i].textContent==='ABC'[i]+text),'New question '+qid);
        choices[q.answer].click();
        quiz.querySelector('.study-primary').click();
        const result = quiz.querySelector('.result.correct');
        check(result?.textContent.includes(q.feedback) &&
          result.textContent.includes('ABC'[q.answer]+' · '+q.options[q.answer]),'New answer '+qid);
        authoredQuestions++;
      }
    }
    for (const [id,old] of Object.entries(originals)) {
      const {ref,role,status,note,book=old.book,scope=old.scope,checks=[],previousLinks,comparison,rule,
        refs=ref?[[ref,role]]:[]} = expected[id];
      const t = d.tasks[id];
      check(t.card===old.card && t.grade===old.grade && t.status===status && t.note===note,'Task '+id);
      equal(t.refs,refs,'Roles '+id);
      equal(t.book,book,'Book '+id);
      check(t.scope===scope,'Book scope '+id);
      // Select each reviewed original through its clause, including transfer-only links.
      // Look up pending tasks by ID since they have no clause.
      for (const [code,scope] of refs.slice(1)) {
        reference(code);
        const entry = [...document.querySelectorAll('.source-row')].find(r=>r.querySelector('small').textContent===code);
        check(entry,'Additional registration '+code);
        const selector = entry.querySelector('[aria-label="选取登记任务"]');
        if (selector) {
          check(selector.value===(clauses[code][4]||clauses[code][3][0]),'Default '+code);
          selector.value=id;
          selector.dispatchEvent(new Event('change',{bubbles:true}));
          check(selector.selectedOptions[0]?.textContent.includes(' · '+scope+' · '+old.title),'Role '+code+' '+id);
        } else check(entry.textContent.includes(' · '+scope+' · '+old.title),'Single '+code+' '+id);
        entry.querySelector('.source-actions .study-primary').click();
        check(find('.mini-quiz')?.dataset.question===old.pair[scope==='迁移题'?1:0].id,'Additional route '+code+' '+id);
      }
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
        if (old.status==='未见直接登记') reverse++;
      } else pending++;
      row.querySelector('.source-actions .study-primary').click();
      const first = role==='迁移题'?1:0;
      for (const step of [first,1-first]) {
        if (step!==first) document.querySelectorAll('.task-tabs button')[step].click();
        const q = old.pair[step], quiz = find('.mini-quiz'), proof = find('.lesson-task .study-fold');
        check(quiz?.dataset.question===q.id && quiz.querySelector('.question-text')?.textContent===q.prompt &&
          find('.task-title')?.textContent===old.title,'Original question '+q.id);
        // The experiment directory is a separate comparison, not a clause.
        const links = [...proof.querySelectorAll('a')].filter(a=>!a.textContent.startsWith('实验目录对照 · '));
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
          } else check(links.length===1+refs.length+checks.length,'Unexpected evidence '+id);
        }
        if (previousLinks) {
          const index = 1+refs.length;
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
        for (const [index,[code,kind]] of refs.entries()) {
          const [section,link,outcome] = clauses[code];
          check(links[index+1].textContent===kind+' · '+section && links[index+1].getAttribute('href')===link &&
            proof.textContent.includes(code) && proof.textContent.includes(outcome),'Clause evidence '+id+' '+code);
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
        if (old.status==='未见直接登记') questions++;
        else otherQuestions++;
      }
    }
    return {questions,reverse,pending,total,authoredQuestions,otherQuestions,extraRoutes};
  },{originals,expected,clauses,extras,turns,authored,isR842});
  const newClauses = Object.keys(clauses).length-oldCount;
  assert.deepEqual(counts,{questions:336,reverse:168-pendingIds.length,
    pending:pendingIds.length,total:oldCount+newClauses,authoredQuestions:authored.length*2,
    otherQuestions:isR842?86:0,extraRoutes:isR842?Object.keys(extras).length:0});
  await page.setViewportSize({width:360,height:780});
  const pendingId = pendingIds.find(id=>id!==turns);
  const mobileIds = [Object.keys(expected).find(k=>expected[k].role==='迁移题'),pendingId];
  if (isR837) mobileIds.push(...Object.keys(transfers));
  if (isR838) mobileIds.push(directions,turns);
  if (isR841) mobileIds.push(Object.keys(expected).find(id=>expected[id].status==='分条直引'));
  if (isR842) mobileIds.push(Object.keys(expected).find(id=>expected[id].refs?.some(([code])=>code.startsWith('r842/'))));
  const mobileReview = new Map();
  for (const rev of isR848 ? [844,845,846,847,848] : isR847 ? [844,845,846,847] : isR846 ? [844,845,846] : isR845 ? [844,845] : isR844 ? [844] : []) {
    const {review} = JSON.parse(read('content/standards/r'+rev+'.json'));
    const cited = Object.entries(review).filter(([,row])=>row.ref);
    assert.equal(cited.length,({844:2,845:3,846:2,847:0,848:0})[rev]);
    for (const [qid,{topic}] of cited) {
      mobileReview.set(topic,qid);
      mobileIds.push(topic);
    }
  }
  for (const id of new Set(mobileIds.filter(Boolean))) {
    const qid = mobileReview.get(id) || originals[id].pair[1].id;
    await page.locator('.study-search').fill(qid);
    await page.locator('.source-actions .study-primary').first().click();
    assert.equal(await page.locator('.mini-quiz').getAttribute('data-question'),qid);
    if (id===turns && isR839) {
      const rule = page.locator('.lesson-rule > p').first();
      assert.ok(await rule.isVisible(),'Mobile gear rule');
      assert.equal(await rule.innerText(),expected[id].rule);
    }
    await page.locator('.lesson-task .study-fold:not([data-drill]) summary').click();
    const proof = await page.locator('.lesson-task .study-fold:not([data-drill])').innerText();
    assert.ok(proof.includes(id===turns && !isR839?'课标暂缓':expected[id].note),id);
    for (const [label] of expected[id].checks||[]) assert.ok(proof.includes(label),id);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id);
  }
  assert.deepEqual(errors,[]);
  console.log(isR848?'R848':isR847?'R847':isR846?'R846':isR845?'R845':isR844?'R844':isR843?'R843':isR842?'R842':isR841?'R841':isR839?'R839':isR838?'R838':isR837?'R837':'R836',offline?'offline':'hosted',counts,newClauses,'new clauses passed');
}

(async()=>{
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {await check(browser);}
  finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
