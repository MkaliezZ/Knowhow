'use strict';
// With jsdom on NODE_PATH: node tests/check_r730_book.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const dir = path.resolve(__dirname,'../handoff/R730');
const staff = 'index.html', student = 'student/练习.html';
const pack = JSON.parse(execFileSync('python3.13',['-B','-c',`
import csv, io, json, zipfile
with zipfile.ZipFile('Knowhow-R730-math-9.zip') as z:
    def table(name, key):
        rows=csv.reader(io.TextIOWrapper(z.open('teacher/'+name+'.csv'),encoding='utf-8-sig'))
        next(rows)
        return {r[key]:r for r in rows}
    html={n:z.read(n).decode() for n in ('index.html','student/练习.html')}
    figures=[n for n in z.namelist() if n.endswith('.svg') and b'<svg' in z.read(n)]
    print(json.dumps(dict(html=html,figures=figures,guide=table('逐页对照',3),
                          answers=table('课堂答案',0),keys=table('题库答案',0)),ensure_ascii=False))
`],{cwd:dir,encoding:'utf8',maxBuffer:16*1024*1024}));
const [head,tail] = readFileSync(path.join(dir,'workbook.html.in'),'utf8').split('<!--data-->');
const volume = JSON.parse(readFileSync(path.join(dir,'volume.json'),'utf8'));
const opening = new Map([[1,'M9-0327'],[23,'M9-0612'],[60,'M9-0990'],[86,'M9-0994']]);

function extract(name) {
  const html = pack.html[name];
  assert(html.startsWith(head) && html.endsWith(tail),name+' template is stale');
  const raw = html.slice(head.length,-tail.length);
  assert(!raw.includes('<'));
  return JSON.parse(raw);
}

const teacher = extract(staff), pupil = extract(student);
const {rows,questions,solutions} = teacher;
assert(teacher.volume && pupil.volume);
assert.deepEqual(Object.keys(pupil).sort(),['questions','rows','volume']);
assert.deepEqual(pupil.questions,questions);
assert.equal(rows.length,177);
const fields = ['id','pick','grade','subject','title','edition','volume','unit','chapter',
                'printed','image','ordinal','kind','classroom','bank','supplement'];
assert.deepEqual(pupil.rows,rows.map(r=>Object.fromEntries(fields.map(k=>[k,r[k]]))));
const grouped = new Map(), topics = new Map(), ids = new Set(), bank = new Set();
for (const r of rows) {
  const spec = volume[r.ordinal], g = pack.guide[r.id];
  assert.deepEqual([r.image,r.printed,r.reference],[spec.image,String(spec.printed||''),spec.url]);
  assert.deepEqual([String(r.ordinal),r.printed,String(r.image),r.id,r.topic,r.title],g.slice(0,6));
  assert.deepEqual([r.reference,spec.sha256,...r.classroom,...r.bank,r.section],g.slice(7,14));
  // Chapter openers have no printed number. The selector still needs the
  // registered chapter and location strings, even if the displayed title differs.
  assert.equal(r.chapter,g[6]);
  const chapter = r.chapter.replace('章首页序 '+r.ordinal,'第'+r.ordinal+'页');
  const location = (r.printed || r.ordinal===1) ? r.location :
    '教材第 '+r.ordinal+' 页（国家平台第 '+r.image+' 图）。'+r.location.slice(r.location.indexOf('。')+1);
  assert.deepEqual(r.token,['page',9,r.edition,r.volume,r.unit,chapter,r.reference,location,
    r.bank.map(n=>pack.keys[n][1]).sort()]);
  if (!r.printed) assert.equal(r.id,opening.get(r.ordinal));
  if (!grouped.has(r.ordinal)) grouped.set(r.ordinal,[]);
  grouped.get(r.ordinal).push(r.id);
  if (topics.has(r.topic)) assert.deepEqual(r.classroom,topics.get(r.topic));
  topics.set(r.topic,r.classroom);
  r.classroom.forEach(n=>ids.add(n));
  r.bank.forEach(n=>bank.add(n));
}
assert.deepEqual([...grouped.keys()],Array.from({length:112},(_,i)=>i+1));
assert.deepEqual([topics.size,ids.size,bank.size],[165,330,354]);
assert.deepEqual(new Set(Object.keys(questions)),new Set([...ids,...bank]));
assert.deepEqual(new Set(Object.keys(questions)),new Set(Object.keys(solutions)));
assert.equal(pack.figures.length,60);
for (const q of Object.values(questions)) {
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit']);
}

function test(name) {
  const teaching = name===staff;
  const base = 'file:///R730/';
  const dom = new JSDOM(head+tail,{url:base+name+'#M9-0612/bank',runScripts:'outside-only'});
  const w = dom.window;
  const get = key=>w.document.getElementById(key);
  const all = selector=>[...w.document.querySelectorAll(selector)];
  const figures = new Set(), failures = [];
  let prints = 0;
  w.matchMedia = ()=>({matches:false});
  w.print = ()=>prints++;
  w.addEventListener('error',e=>failures.push(e.error));
  get('data').textContent = pack.html[name].slice(head.length,-tail.length);
  w.eval(all('script:not([type])')[0].textContent);
  assert.equal(all('h1')[0].textContent,'九年级数学 · 下册');
  assert(get('grade').parentElement.hidden && get('subject').parentElement.hidden);
  assert.match(get('role').textContent,teaching?/教师版/:/学生版/);
  const change = (key,value)=>{
    get(key).value=value;
    get(key).dispatchEvent(new w.Event(key==='search'?'input':'change'));
  };
  const search = (value,expected)=>{
    change('search',value);
    assert.deepEqual(failures,[]);
    assert.equal(get('count').textContent,expected.length+' 组',name+' · '+value);
    assert.deepEqual(all('#list small').map(b=>b.textContent.split('　')[0]),expected,value);
    assert.equal(!!get('no'),!expected.length);
  };
  const check = (r,mode,sheet=false)=>{
    assert.deepEqual(failures,[]);
    assert.equal(all('#card .code')[0].textContent,'页序 '+r.ordinal+' / '+r.id);
    assert.equal(all('#card h2')[0].textContent,r.title);
    assert.equal(all('#card .marker')[0].textContent,r.kind);
    assert.equal(get('sheet').checked,sheet);
    assert.deepEqual(all('.controls [aria-pressed=true]').map(b=>b.id),[mode]);
    assert(!get('supplement'));
    if (!r.printed) {
      assert.match(get('card').textContent,/章首图，无页脚/);
      assert(get('card').textContent.includes('国家平台图 '+r.image));
    }
    if (teaching) {
      const [learner,service]=all('#card .hidePrint a');
      assert.equal(learner.getAttribute('href'),student+'#'+r.id+'/'+mode);
      const args=new URLSearchParams(service.hash.slice(1));
      assert.equal(service.origin,'http://127.0.0.1:8799');
      assert.equal(args.get('topic'),r.topic);
      assert.deepEqual(JSON.parse(args.get('pick')),r.token);
      const refs=all('#card > details a').map(a=>a.getAttribute('href'));
      assert(refs.includes(r.reference) && refs.includes(r.standardUrl));
      if (mode==='classroom') assert(all('#card .note')[0].textContent.includes(r.focus));
    } else assert.equal(all('#card details,#card .note,#card a').length,0);
    const boxes=all('#card .question');
    assert.equal(boxes.length,2);
    boxes.forEach((box,i)=>{
      const n=r[mode][i], q=questions[n], sol=solutions[n];
      assert.equal(box.querySelector('h3').textContent,[i+1,i?'迁移':'基础',n].join('　'));
      assert.equal(box.querySelector(':scope > p')?.textContent,sheet?undefined:q.prompt);
      assert.deepEqual([...box.querySelectorAll('li')].map(el=>el.textContent),sheet?[]:q.options);
      assert.equal(box.querySelectorAll('.line').length,mode==='classroom'?2:1);
      const image=box.querySelector('img');
      assert.equal(!!image,!sheet && !!q.figure,n);
      if (image) {
        assert.equal(decodeURI(image.src),base+'student/'+q.figure);
        assert(image.alt);
        figures.add('student/'+q.figure);
      }
      if (!teaching) return;
      const [answer,feedback]=[...box.querySelectorAll('details p')].map(p=>p.textContent);
      assert.deepEqual([answer,feedback],[sol.answer,sol.feedback]);
      if (mode==='classroom') assert.deepEqual([n,r.topic,answer,feedback,r.focus],pack.answers[n]);
      else {
        assert.equal(sol.bankId,pack.keys[n][1]);
        assert.equal(feedback,pack.keys[n][10]);
      }
    });
  };

  check(rows.find(r=>r.id==='M9-0612'),'bank');
  get('reset').click();
  assert.equal(get('count').textContent,'177 组');
  assert.equal(get('where').textContent,'1 / 23');
  get('next').click();
  check(rows[8],'classroom');
  get('prev').click();
  check(rows[0],'classroom');
  for (const [ordinal,group] of grouped) {
    const spec=volume[ordinal];
    search('页序'+ordinal,group);
    search('图'+spec.image,group);
    if (opening.has(ordinal)) {
      assert.deepEqual(group,[opening.get(ordinal)]);
      search('第'+ordinal+'页',[]);
      search('页序'+ordinal+' 图'+spec.image,group);
      assert(!get('card').textContent.replace(/\s/g,'').includes('第'+ordinal+'页'));
    }
  }
  search('页序8 图8',[]);
  search('页序１１２',['M9-0999']);
  // A shared lesson ID may contain another valid placement's full code.
  // The code must select one page, while the lesson query must find both.
  search('NM9-0610A',['M9-0612','M9-0610']);
  all('#list button')[1].click();
  check(rows.find(r=>r.id==='M9-0610'),'classroom');
  let printed=0;
  for (const r of rows) {
    search(r.id.toLowerCase(),[r.id]);
    check(r,'classroom');
    get('print').click();
    printed++;
    get('bank').click();
    check(r,'bank');
    get('print').click();
    printed++;
    if (r.id==='M9-0612' || r.bank.some(n=>questions[n].figure)) {
      get('sheet').click();
      check(r,'bank',true);
      get('print').click();
      printed++;
      get('sheet').click();
    }
  }
  assert.equal(prints,printed);
  assert.deepEqual(figures,new Set(pack.figures));
  const printRule=[...w.document.styleSheets[0].cssRules].find(s=>s.media?.mediaText==='print');
  const hidden=[...printRule.cssRules].filter(r=>r.style.display==='none' &&
    r.style.getPropertyPriority('display')==='important').flatMap(r=>r.selectorText.split(',').map(s=>s.trim()));
  for (const selector of ['details','.note','.hidePrint','aside','.controls']) assert(hidden.includes(selector));
  assert.equal(all('article').length,1);
  assert.deepEqual(failures,[]);
  w.close();
  console.log(name+' · 112 page/image pairs, 4 unnumbered openers, 177 classroom and bank selectors, 60 figures and print OK');
}

test(student);
test(staff);
