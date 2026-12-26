'use strict';
// NODE_PATH="$PWD/target/R727/main/check-ui/node_modules" node tests/check_r737_ui.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname, '../handoff/R737');
const teacher = 'index.html', student = 'student/练习.html';
const {files, assets, earlier} = JSON.parse(execFileSync('python3.13', ['-B', '-c', `
import json, zipfile
with zipfile.ZipFile('Knowhow-R737-handoff.zip') as z:
    files = {k:z.read(k).decode() for k in ('index.html','student/练习.html')}
    assets = [name for name in z.namelist() if z.getinfo(name).file_size]
earlier = {}
with zipfile.ZipFile('../R729/Knowhow-R729-handoff.zip') as z:
    for year in range(1,10):
        for subject in ('math','english'):
            raw = z.read(f'{subject}-{year}.html').split(b'<script id="data" type="application/json">')[1]
            for row in json.loads(raw.split(b'</script>')[0])['rows']:
                if row['status']=='备课参考':
                    earlier[row['id']] = [year,'数学' if subject=='math' else '英语',row['reference'],row['printed']]
print(json.dumps(dict(files=files,assets=assets,earlier=earlier), ensure_ascii=False))
`], {cwd, encoding:'utf8', maxBuffer:16*1024*1024}));

const data = name=>JSON.parse(readFileSync(path.join(cwd,name+'.json'),'utf8'));
const lessons = new Map(data('lessons').map(r=>[r.code,r]));
const tasks = data('tasks'), sources = data('sources');
const [head,tail] = readFileSync(path.join(cwd,'workbook.html.in'),'utf8').split('<!--data-->');
function payload(file) {
  const html = files[file];
  assert(html.startsWith(head) && html.endsWith(tail), file);
  const raw = html.slice(head.length,-tail.length);
  assert(!raw.includes('<'), file);
  return JSON.parse(raw);
}
const {rows,questions,solutions} = payload(teacher);
const publicRows = rows.map(({id,title,subject,year,volume,page,inferred,unit,note,pair,links,activity})=>
                            ({id,title,subject,year,volume,page,inferred,unit,note,pair,links,activity}));
assert.deepEqual(payload(student), {rows:publicRows,questions});
const ids = rows.map(r=>r.id);
assert.equal(rows.length,58);
assert.equal(new Set(ids).size,58);
assert.deepEqual(new Set(ids),new Set(Object.keys(earlier)));
const used = new Set();
for (const q of Object.values(questions)) {
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit']);
  for (const asset of [q.audio,q.figure].filter(Boolean)) {
    assert(!asset.includes('..') && assets.includes('student/'+asset),asset);
  }
}
for (const row of rows) {
  assert.deepEqual([row.year,row.subject,row.originalUrl,row.originalPage],earlier[row.id],row.id);
  const lesson=lessons.get(row.id), book=lesson.edition, task=tasks[row.id], source=sources[book.reference];
  assert.deepEqual([row.topic,row.section,row.location],[lesson.topic,lesson.section,book.location]);
  assert.deepEqual([row.page,row.inferred],[source.printed??source.sequence,source.printed===null]);
  assert.deepEqual([row.activity,row.rubric,row.activitySection],
                   [task.activity,task.rubric,task.activity_section]);
  assert(row.location.includes(task.evidence),row.id);
  assert(Number.isInteger(row.page) && row.page>0);
  assert.equal(typeof row.inferred,'boolean');
  for (const key of ['activity','rubric','evidence','title','location','section','activitySection','outcome']) {
    assert(row[key].trim(), row.id+' '+key);
  }
  for (const url of [row.reference,row.url,row.activityUrl,row.originalUrl]) assert.match(url,/^https:\/\//);
  assert.equal(row.links.length,2);
  assert.equal(row.links[0].subject,row.subject);
  assert.notEqual(row.links[1].subject,row.subject);
  assert.deepEqual(row.paths.map(p=>p.label),['同科','跨科']);
  assert.deepEqual(row.token,['page',row.year,book.name,book.volume,book.unit,book.chapter,book.reference,
                              book.location,[...book.diagnostic_questions].sort()]);
  assert.deepEqual([row.token[3],row.token[4],row.token[6],row.token[7]],
                   [row.volume,row.unit,row.reference,row.location]);
  for (const [i,target] of [row,...row.links].entries()) {
    assert.deepEqual(target.pair.map(id=>questions[id].mode),['基础','迁移']);
    const bankIds = target.pair.map(id=>solutions[id].bankId);
    if (i) {
      const route = row.paths[i-1];
      assert.deepEqual(Object.keys(target).sort(),['grade','pair','subject','title']);
      assert.deepEqual([target.grade,target.subject,target.title,bankIds],
                       [route.grade,route.subject,route.name,route.pair]);
      assert(target.grade<=row.year);
    } else {
      assert.deepEqual(bankIds.sort(),row.token[8]);
      for (const id of row.pair) assert(solutions[id].sections.includes(row.section),row.id);
    }
    for (const id of target.pair) used.add(id);
  }
}
assert.deepEqual(used,new Set(Object.keys(questions)));
assert.deepEqual(used,new Set(Object.keys(solutions)));

function exercise(file) {
  const staff = file===teacher, base = 'file:///R737/'+file;
  const dom = new JSDOM(files[file],{url:base, runScripts:'outside-only'});
  const w = dom.window, doc = w.document, get = id=>doc.getElementById(id);
  const all = sel=>Array.from(doc.querySelectorAll(sel));
  const errors = [];
  let prints = 0;
  w.print = ()=>{prints++};
  w.addEventListener('error',e=>errors.push(e.error));
  w.HTMLMediaElement.prototype.pause = ()=>{};
  w.eval(doc.querySelector('script:not([type])').textContent);
  assert.equal(get('role').textContent,staff?'教师用书':'学生练习');
  assert.deepEqual(all('#year option').map(x=>x.value),['','3','4','5','6','8','9']);
  assert.deepEqual(all('#subject option').map(x=>x.value).sort(),['','数学','英语']);
  assert(!get('english'));
  function filter(id,value) {
    get(id).value=value;
    assert.equal(get(id).value,value);
    get(id).dispatchEvent(new w.Event(id==='search'?'input':'change'));
  }
  function navigate(hash) {
    dom.reconfigure({url:base+'#'+hash});
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  }
  function count(expected) {
    assert.deepEqual(errors,[]);
    assert.equal(get('count').textContent,expected.length+' / '+rows.length+' 组');
    assert.deepEqual(all('#list button').map(b=>b.dataset.code),expected);
  }
  function card(r,mode=0) {
    assert.deepEqual(errors,[]);
    const review=mode===1||mode===2, task=mode===3, shown=review?r.links[mode-1]:r;
    assert.deepEqual(all('#list [aria-current=true]').map(b=>b.dataset.code),[r.id]);
    const page='第 '+r.page+' 页'+(r.inferred?'（推定）':'');
    assert.equal(doc.querySelector('#card .code').textContent,r.id+' · '+page);
    assert.equal(doc.querySelector('#card .marker').textContent,r.note);
    assert.equal(doc.querySelector('#card h2').textContent,shown.title);
    assert(get('edition').textContent.includes(r.volume));
    assert.deepEqual(all('#card [aria-pressed=true]').map(b=>b.textContent),
                     [['本页练习','同科复习','跨科复习','开放任务'][mode]]);
    assert.equal(all('#card .question').length,task?0:2);
    assert.equal(all('#task').length,task?1:0);
    if (task) {
      assert.equal(doc.querySelector('#task .prompt').textContent,r.activity);
      if (staff) {
        const d=doc.querySelector('#task details');
        assert(!d.open);
        d.querySelector('summary').click();
        assert(d.open);
        assert.equal(d.querySelector('p').textContent,r.rubric);
        assert.equal(d.querySelector('a').getAttribute('href'),r.activityUrl);
      }
    }
    all('#card .question').forEach((box,i)=>{
      const id=shown.pair[i], q=questions[id], s=solutions[id];
      assert.equal(box.querySelector('h3').textContent,q.mode+'　'+id);
      assert.equal(box.querySelector('p').textContent,q.prompt);
      assert.deepEqual(Array.from(box.querySelectorAll('li'),n=>n.textContent),q.options);
      for (const [tag,src] of [['audio',q.audio],['img',q.figure]]) {
        assert.equal(box.querySelector(tag)?.getAttribute('src'),src?(staff?'student/':'')+src:undefined);
      }
      if (staff) {
        const d=box.querySelector('details');
        assert(!d.open);
        d.querySelector('summary').click();
        assert(d.open);
        assert.deepEqual(Array.from(d.querySelectorAll('p'),n=>n.textContent).slice(0,2),[s.answer,s.feedback]);
        assert(d.textContent.includes(s.bankId));
        if (q.audio) assert(s.transcript && d.textContent.includes(s.transcript));
      }
    });
    if (!staff) {
      assert.equal(all('a,details').length,0);
      assert(!get('card').textContent.includes(r.rubric));
      assert.doesNotMatch(get('card').textContent,/查看答案与解析|查看评分依据|录音原文|本机按页练习/);
      return;
    }
    const sources=get('sources'), links=all('#sources a');
    assert(sources.textContent.includes(r.evidence) && sources.textContent.includes(r.location));
    assert.deepEqual(links.slice(0,5).map(a=>a.getAttribute('href')),
                     [r.reference,r.originalUrl,r.url,r.activityUrl,student+'#'+r.id+'/'+mode]);
    assert.equal(links.length,task?5:6);
    if (task) return;
    const local=links[5];
    assert.equal(local.origin,'http://127.0.0.1:8799');
    const params=new URLSearchParams(local.hash.slice(1));
    assert.equal(params.get('topic'),review?r.paths[mode-1].key:r.topic);
    if (review) assert(!params.has('pick'));
    else assert.deepEqual(JSON.parse(params.get('pick')),r.token);
  }
  count(ids);
  filter('subject','数学');
  count(['M5-0535','M6-0569']);
  filter('year','5');
  count(['M5-0535']);
  filter('search','84');
  count(['M5-0535']);
  filter('year','8');
  count([]);
  assert.match(get('card').textContent,/没有匹配/);
  assert.equal(all('#card .question,#card a,#task').length,0);
  get('reset').click();
  count(ids);
  filter('search','正比例');
  assert(all('#list button').some(b=>b.dataset.code==='M6-0569'));
  filter('search','  e3-3610  ');
  count(['E3-3610']);
  for (const r of rows.filter(r=>r.inferred)) {
    filter('search',r.id);count([r.id]);card(r);
  }
  navigate('E8-6804/3');count(ids);
  card(rows.find(r=>r.id==='E8-6804'),3);
  navigate('M6-0569/2');
  card(rows.find(r=>r.id==='M6-0569'),2);
  navigate('unknown/3');card(rows[0]);
  for (const [i,button] of all('#list button').entries()) {
    button.click();
    card(rows[i]);
    for (const m of [1,2,3]) {
      all('#card [aria-pressed]')[m].click();
      card(rows[i],m);
    }
  }
  all('#card .controls button').at(-1).click();
  assert.equal(prints,1);
  all('#card [aria-pressed]')[0].click();
  card(rows.at(-1));
  w.close();
}
exercise(teacher);
exercise(student);
console.log(`R737 offline UI OK — ${rows.length} groups, ${rows.length*2} review paths, ${used.size} questions, ${rows.length} activities, teacher and student`);
