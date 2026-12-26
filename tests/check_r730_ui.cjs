'use strict';
// Run with jsdom on NODE_PATH: node tests/check_r730_ui.cjs [R730|R731]
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const revision = process.argv[2] || 'R730';
assert(['R730','R731'].includes(revision),'Expected R730 or R731');
const expanded = revision==='R731';
const batch = path.resolve(__dirname,'../handoff',revision);
const teacher = 'index.html', student = 'student/练习.html';
const [head,tail] = readFileSync(path.join(batch,'workbook.html.in'),'utf8').split('<!--data-->');
const pack = JSON.parse(execFileSync('python3.13',['-B','-c',`
import csv, io, json, sys, zipfile
revision = sys.argv[1]
with zipfile.ZipFile('Knowhow-'+revision+'-handoff.zip') as z:
    def sheet(name, role='teacher'):
        rows = csv.reader(io.TextIOWrapper(z.open(role+'/'+name+'.csv'), encoding='utf-8-sig'))
        next(rows)
        return list(rows)
    media = []
    for name in z.namelist():
        if name.endswith(('.wav','.svg')):
            raw = z.read(name)
            if not (raw[:4]==b'RIFF' and raw[8:12]==b'WAVE' if name.endswith('.wav') else b'<svg' in raw):
                raise ValueError(name)
            media.append(name)
    html = {n:z.read(n).decode() for n in ('index.html','student/练习.html')}
    classroom = '课堂题' if revision=='R731' else '九年级课堂题'
    print(json.dumps(dict(html=html,media=media,answers={r[1]:r[2:] for r in sheet('课堂答案')},
          lessons={r[1]:r for r in sheet(classroom,'student')},
          notes={r[0]:r[6] for r in sheet('课标') if r[1]!='课标补练'},
          keys={r[0]:r for r in sheet('题库答案')},audio={r[0]:r[3] for r in sheet('听力原文')}),ensure_ascii=False))
`,revision],{cwd:batch,encoding:'utf8',maxBuffer:32*1024*1024}));

function extract(name) {
  const html = pack.html[name];
  assert(html.startsWith(head) && html.endsWith(tail),name+' does not match template');
  const json = html.slice(head.length,-tail.length);
  assert(!json.includes('<'),name+' includes unescaped markup');
  return JSON.parse(json);
}

const staff = extract(teacher), pupil = extract(student);
assert.equal(staff.rows.length,741);
assert.deepEqual(Object.keys(pupil).sort(),['questions','rows']);
assert.deepEqual(pupil.questions,staff.questions);
const classroomTotal = expanded?1482:388;
assert.equal(Object.keys(pupil.questions).length,1421+classroomTotal);
assert.equal(Object.keys(pack.lessons).length,classroomTotal);
assert.equal(Object.keys(pack.answers).length,classroomTotal);
for (const r of staff.rows) {
  assert.equal(r.classroom.length,expanded || r.grade===9 ? 2 : 0,r.id);
  for (const n of r.classroom) {
    const q=staff.questions[n];
    assert.deepEqual(pack.lessons[n],[r.id,n,r.subject,r.title,q.mode,q.prompt,''],n);
  }
  if (r.advice) assert.equal(pack.notes[r.id],r.note+' '+r.advice,r.id);
}
if (expanded) assert(staff.rows.some(r=>r.advice));
const publicFields = ['id','pick','grade','subject','title','edition','volume','unit','chapter','printed',
                      'kind','classroom','bank','supplement'];
assert.deepEqual(pupil.rows,staff.rows.map(r=>Object.fromEntries(publicFields.map(k=>[k,r[k]]))));
const media = new Set();
for (const [id,q] of Object.entries(pupil.questions)) {
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit'],id);
  for (const file of [q.audio,q.figure]) if (file) media.add('student/'+file);
}
assert.deepEqual(media,new Set(pack.media));
assert.equal(media.size,86+105);
assert.deepEqual(staff.rows.filter(r=>r.supplement.length).map(r=>r.id).sort(),['J0148','J0178']);
const rows = new Map(staff.rows.map(r=>[r.id,r]));

function exercise(name,base) {
  const isTeacher = name===teacher;
  const html = pack.html[name];
  // Keep the complete embedded JSON but avoid re-tokenizing multi-megabyte text in jsdom.
  const offline = base.startsWith('file:');
  const dom = new JSDOM(head+tail,{url:base+name+'#M1136/classroom',runScripts:'outside-only'});
  const w = dom.window;
  const get = id=>w.document.getElementById(id);
  const all = selector=>[...w.document.querySelectorAll(selector)];
  const change = (id,value)=>{
    const el = get(id);
    el.value=value;
    assert.equal(el.value,value);
    el.dispatchEvent(new w.Event(id==='search'?'input':'change'));
  };
  const jump = fragment=>{
    // jsdom prohibits replaceState for opaque file origins. Reconfigure the
    // location to simulate opening a local fragment, then run the same handler.
    dom.reconfigure({url:base+name+'#'+fragment});
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  };
  const errors = [];
  let pauses=0, prints=0;
  w.addEventListener('error',e=>errors.push(e.error));
  w.HTMLMediaElement.prototype.pause = ()=>pauses++;
  w.matchMedia = ()=>({matches:true});
  w.print = ()=>prints++;
  get('data').textContent=html.slice(head.length,-tail.length);
  w.eval(all('script:not([type])')[0].textContent);
  assert.match(get('role').textContent,isTeacher?/教师版/:/学生版/);
  const checkCount = n=>{
    assert.equal(get('count').textContent,n+' 组');
    assert.equal(all('#list button').length,Math.min(8,n));
  };
  const checkCard = (id,mode,sheet=false)=>{
    assert.deepEqual(errors,[]);
    const row=rows.get(id);
    if (!offline) assert.equal(w.location.hash,'#'+id+'/'+mode);
    assert.equal(all('#card .code')[0].textContent,id+' / '+row.pick);
    assert.equal(all('#card h2')[0].textContent,row.title);
    assert.deepEqual(all('.controls button[aria-pressed=true]').map(b=>b.id),[mode]);
    assert.deepEqual(all('.controls button[aria-pressed]').map(b=>b.id),
      ['classroom','bank','supplement'].filter(key=>row[key].length));
    assert.equal(get('sheet').checked,sheet);
    const boxes=all('#card .question');
    assert.equal(boxes.length,row[mode].length);
    boxes.forEach((box,i)=>{
      const n=row[mode][i], q=staff.questions[n], solution=staff.solutions[n];
      assert.equal(box.querySelector('h3').textContent,[i+1,q.mode,n].join('　'));
      assert.equal(box.querySelectorAll('.line').length,q.type==='短答'?2:1);
      assert.equal(box.querySelector(':scope > p')?.textContent,sheet?undefined:q.prompt);
      assert.deepEqual([...box.querySelectorAll('li')].map(el=>el.textContent),sheet?[]:q.options);
      for (const [tag,file] of [['audio',q.audio],['img',q.figure]]) {
        const node=box.querySelector(tag);
        assert.equal(!!node,!sheet && !!file);
        if (!node) continue;
        assert.equal(decodeURI(node.src),base+'student/'+file);
        if (tag==='img') assert(node.alt);
        else assert(node.controls && node.preload==='none' && node.getAttribute('aria-label').includes(n));
      }
      const details=box.querySelector('details');
      assert.equal(!!details,isTeacher);
      if (isTeacher) {
        const [answer,feedback]=[...details.querySelectorAll('p')].map(p=>p.textContent);
        assert.deepEqual([answer,feedback],[solution.answer,solution.feedback]);
        if (mode==='classroom') assert.deepEqual([answer,feedback,row.focus],pack.answers[n]);
        else {
          const key=pack.keys[n];
          assert.equal(solution.bankId,key[1]);
          assert.equal(feedback,key[10]);
          if (key[4]) assert.equal(answer,key[4]+' · '+key[5]);
          if (q.audio) assert(details.textContent.includes(pack.audio[n]));
        }
      }
    });
    if (isTeacher) {
      const [practice,service]=all('#card .hidePrint a');
      assert.equal(practice.getAttribute('href'),student+'#'+id+'/'+mode);
      const params=new URLSearchParams(service.hash.slice(1));
      assert.equal(service.origin,'http://127.0.0.1:8799');
      assert.equal(params.get('topic'),row.topic);
      assert.deepEqual(JSON.parse(params.get('pick')),[ 'page',row.grade,row.edition,row.volume,row.unit,
        row.chapter,row.reference,row.location,row.bank.map(q=>staff.solutions[q].bankId).sort()]);
      const refs=all('#card > details a').map(a=>a.getAttribute('href'));
      assert(refs.includes(row.reference) && refs.includes(row.standardUrl));
      if (row.supplement.length) {
        assert(refs.includes(row.alternative[3]));
        assert(get('card').textContent.includes(row.alternative[0]));
      } else assert(!get('card').textContent.includes('另列课标补练'));
      assert.equal(all('#card .note').length,mode==='classroom'?1:0);
      assert.deepEqual(all('#card details .advice').map(p=>p.textContent),
        row.advice ? ['使用建议　'+row.advice] : []);
    } else {
      assert.equal(all('#card details,#card a,#card .note,#card .advice').length,0);
      assert.doesNotMatch(get('card').textContent,/录音原文|参考答案与解析|观察重点/);
    }
  };

  checkCard('M1136','classroom');
  assert.match(get('card').textContent,/章首图，无页脚/);
  assert.match(get('card').textContent,/国家平台图 8/);
  change('search','Ｍ１１３６ 章首页序1');
  checkCount(1);
  change('search','章首列车图 图8');
  checkCard('M1136','classroom');
  get('reset').click();
  checkCount(741);
  assert.equal(get('where').textContent,'1 / 93');
  assert(get('prev').disabled && !get('next').disabled);
  get('next').click();
  assert.equal(get('where').textContent,'2 / 93');
  checkCard(staff.rows[8].id,'classroom');
  get('prev').click();
  checkCard(staff.rows[0].id,'classroom');
  change('grade','9');
  checkCount(194);
  change('subject','数学');
  checkCount(126);
  change('unit','第二十八章 锐角三角函数');
  checkCount(37);
  change('search','三角比');
  const filtered=staff.rows.filter(r=>r.grade===9 && r.subject==='数学' && r.unit===get('unit').value &&
    (r.title.includes('三角比') || r.chapter.includes('三角比')));
  assert(filtered.length>=2);
  for (const row of filtered.slice(0,2)) assert(all('#list small').some(n=>n.textContent.startsWith(row.id)));
  all('#list button')[1].click();
  assert.equal(w.document.activeElement,get('card'));
  change('search','');
  change('subject','英语');
  assert.equal(get('unit').value,'');
  checkCount(68);
  change('grade','3');
  checkCount(27);
  assert.equal(!!get('classroom'),expanded);
  change('search','J9999');
  checkCount(0);
  assert(get('no') && get('prev').disabled && get('next').disabled);
  get('reset').click();
  for (const key of ['search','unit','grade','subject']) assert.equal(get(key).value,'');
  checkCount(741);
  if (expanded) {
    change('search','第94页');
    const expected=staff.rows.filter(r=>(r.printed.match(/[0-9]+/g)||[]).includes('94')).map(r=>r.id);
    assert(expected.includes('J0110'));
    checkCount(expected.length);
    assert.deepEqual(all('#list small').map(n=>n.textContent.split('　')[0]),expected.slice(0,8));
    for (const id of ['J0110','P0057','M0014','P0026','M0260','M0261']) {
      const r=rows.get(id);
      for (const query of [id.toLowerCase(),...r.classroom]) {
        change('search',query);
        checkCount(1);
        checkCard(id,'classroom');
      }
    }
    // One page can serve several original groups with separate classroom questions.
    change('search',rows.get('M0260').pick);
    checkCount(2);
    assert.deepEqual(all('#list small').map(n=>n.textContent.split('　')[0]).sort(),['M0260','M0261']);
    change('search','J0110 第94页');
    checkCard('J0110','classroom');
    change('search','J0110 第95页');
    checkCount(0);
    get('reset').click();
  }

  for (const code of ['J0148','J0178']) {
    const row=rows.get(code);
    jump(code+'/supplement');
    checkCard(code,'supplement');
    get('bank').click();
    checkCard(code,'bank');
    get('classroom').click();
    checkCard(code,'classroom');
    get('supplement').click();
    checkCard(code,'supplement');
    change('search',row.supplement[0].toLowerCase());
    checkCard(code,'supplement');
  }
  // A shared bank question must stay in both J0178 pools.
  const shared=rows.get('J0178');
  assert.deepEqual(shared.bank.filter(k=>shared.supplement.includes(k)),['QJ0397']);
  for (const hash of ['M1327/supplement','J0148/bank/extra','J0148/toString',
                       expanded?'P0026/supplement':'P0026/classroom','J9999/bank']) {
    jump(hash);
    assert(get('no') && !get('bank') && !get('print'),hash);
  }
  jump('P0026/bank');
  checkCard('P0026','bank');
  jump('M1327/bank');
  checkCard('M1327','bank');
  assert(all('.question img').length>0);
  change('search','NM1327B');
  checkCard('M1327','classroom');
  change('search','QM2923');
  checkCard('M1327','bank');
  if (isTeacher) {
    change('search',staff.solutions.QM2923.bankId);
    checkCard('M1327','bank');
  }

  jump('J0136/bank');
  checkCard('J0136','bank');
  assert.equal(all('.question audio').length,2);
  const before=pauses;
  get('print').click();
  get('sheet').click();
  checkCard('J0136','bank',true);
  assert.equal(pauses,before+2);
  assert.match(get('card').textContent,/题库练习 · 答题纸/);
  get('print').click();
  assert.equal(prints,2);
  get('classroom').click();
  checkCard('J0136','classroom',true);
  get('reset').click();
  assert(!get('sheet').checked);
  // jsdom does not render a physical printout. Check that the print rules
  // suppress teacher-only controls, notes and even manually expanded answers.
  const mediaRule=[...w.document.styleSheets[0].cssRules].find(s=>s.media?.mediaText==='print');
  const hidden=[...mediaRule.cssRules].filter(rule=>rule.style.display==='none' &&
    rule.style.getPropertyPriority('display')==='important').flatMap(rule=>rule.selectorText.split(',').map(s=>s.trim()));
  for (const selector of ['header','aside','.controls','details','.note','.hidePrint','audio']) {
    assert(hidden.includes(selector),'Visible on print: '+selector);
  }
  assert.deepEqual(errors,[]);
  if (offline) {
    for (const row of staff.rows) {
      jump(row.id+'/bank');
      checkCard(row.id,'bank');
      if (row.classroom.length) {
        get('classroom').click();
        checkCard(row.id,'classroom');
      }
    }
  }
  console.log(base+name+' · filters, deep links, modes, local media, answers, role separation and print controls OK');
  w.close();
}

// A non-opaque origin additionally exercises automatic URL updates. No
// network resources are loaded. Both runs use the very same archived HTML.
for (const base of ['https://book.invalid/'+revision+'/','file:///'+revision+'/']) {
  exercise(student,base);
  exercise(teacher,base);
}
