'use strict';
// Run with jsdom on NODE_PATH. The companion check_r729_sessions.py exercises the real service.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const root = path.resolve(__dirname, '..');
const batch = path.join(root, 'handoff/R729');
const archive = path.join(batch, 'Knowhow-R729-handoff.zip');
const python = (script, ...args) => execFileSync('python3.13', ['-B', '-c', script, ...args],
  {cwd:root, encoding:'utf8', maxBuffer:32*1024*1024});
const sources = JSON.parse(readFileSync(path.join(batch,'sources.json'),'utf8'));
const cases = [
  ['math-6.html', 2, 'M6-0777', 'M6-0778'],
  ['english-7.html', 60, 'E7-10378', 'E7-10379', 'E7-10420'],
  ['english-9.html', 102, 'E9-11853'],
  ['english-6.html', 26, 'E6-7094', 'E6-7093', 'E6-7096'],
];
const codes = cases.flatMap(row => row.slice(2));
const {legacy, selections, details} = JSON.parse(python(`
import csv, io, json, sys, zipfile
sys.path.insert(0, 'tests')
from check_r729_sessions import ROOT, records, read, has_page
legacy, selections, details = {}, {}, {}
with zipfile.ZipFile('handoff/R726/Knowhow-R726-handoff.zip') as z:
    def rows(name):
        return list(csv.reader(io.StringIO(z.read('teacher/'+name+'.csv').decode('utf-8-sig'))))[1:]
    chosen = {r[0]:r for r in rows('题目出处')}
    for r in rows('原入口'):
        if r[14]!='校正栏目' and int(r[13])<=9:
            legacy[r[0]] = [r,chosen[r[0]]]
inputs, _ = records()
for code in sys.argv[1:]:
    selections[code] = inputs[code][:2]
keys = {entry['topic'] for mode,entry in selections.values()}
books = ROOT/'content/subjects'
for file in [ROOT/'content/curriculum.json',books/'math.json',*books.glob('english*.json')]:
    for t in read(file)['topics']:
        if t['id'] not in keys:
            continue
        detail = dict(topic=t,source=dict(label='课标',url='https://example.org/'),sample_questions=[],
                      practice_pages=[],practice_sections=[])
        for i,e in enumerate(t['editions']):
            e.setdefault('reference',None)
            if e.get('diagnostic_questions') and e.get('unit') and e.get('chapter'):
                detail['practice_pages' if has_page(e) else 'practice_sections'].append(i)
        details[t['id']] = detail
print(json.dumps(dict(legacy=legacy,selections=selections,details=details),ensure_ascii=False))
`, ...codes));

function checkIndex(name, count, ...ids) {
  const html = python('import sys,zipfile\nwith zipfile.ZipFile(sys.argv[1]) as z: sys.stdout.buffer.write(z.read(sys.argv[2]))', archive,name);
  const [head, tail] = readFileSync(path.join(batch,'pages.html.in'),'utf8').split('<!--data-->');
  assert(html.startsWith(head) && html.endsWith(tail), name+' template mismatch');
  const text = html.slice(head.length, -tail.length);
  assert(!text.includes('<'), name+' contains unescaped data');
  const w = new JSDOM(head+tail, {url:'file:///R729/'+name+'#'+ids[0], runScripts:'outside-only'}).window;
  const get = id => w.document.getElementById(id);
  const all = selector => [...w.document.querySelectorAll(selector)];
  const input = (id,value) => {
    get(id).value = value;
    get(id).dispatchEvent(new w.Event(id==='query'?'input':'change'));
  };
  const results = () => all('article .head .topic').map(e=>e.textContent);
  const search = (text,id) => {
    input('query',text);
    assert.deepEqual(results(),id?[id]:[],text);
    assert.equal(get('empty').hidden,!!id);
    return all('article')[0];
  };
  w.HTMLElement.prototype.scrollIntoView = () => {};
  get('data').textContent = text;
  w.eval(all('script:not([type])')[0].textContent+'\nwindow.indexData={subject,grade,rows};');
  const {subject,grade,rows} = w.indexData;
  assert.deepEqual(results(),[ids[0]]);
  get('clear').click();
  for (const mode of ['page','section','checked','alternative']) {
    input('mode',mode);
    const matches = rows.filter(r=>mode==='checked'?r.kind:mode==='alternative'?r.alternatives:r.mode===mode);
    if (mode==='checked') assert.equal(matches.length,count,name);
    assert(get('count').textContent.startsWith('匹配 '+matches.length+' 条，'));
    assert.deepEqual(results(),Array.from(matches.slice(0,10),r=>r.id));
  }

  // Verify every old code on this index against both original and selected positions.
  const old = new Map();
  for (const r of rows) for (const [code,...fields] of r.alternatives || []) {
    const [a,b] = legacy[code];
    assert(!old.has(code),code);
    old.set(code,r.id);
    assert.deepEqual(fields,[a[14],a[5],a[6],a[8],a[9]],code);
    assert.deepEqual([r.topic,grade,r.edition,r.volume,r.unit,r.chapter,r.location,r.reference],
      [a[11],Number(a[2]),a[3],a[4],...b.slice(1,5)],code);
    assert.deepEqual([...r.basic,...r.transfer].sort(),b.slice(5,7).flatMap(q=>q.split('、')).sort(),code);
  }
  assert.deepEqual(new Set(old.keys()),new Set(Object.keys(legacy).filter(k=>
    legacy[k][0][1]===subject && Number(legacy[k][0][2])===grade)));
  const [code,target] = old.entries().next().value;
  assert(search(target,target).querySelector('.place details').open);
  input('mode','');
  assert(!search(target,target).querySelector('.place details').open);
  const panel = search(code.toLowerCase(),target).querySelector('.place details');
  assert(panel.open && panel.textContent.includes(code+' · '+legacy[code][0][14]));
  search('J9999');

  const picks = {};
  for (const id of ids) {
    const [mode,entry] = selections[id];
    input('mode',mode==='page'?'section':'page');
    search(id);
    input('mode',mode);
    const card = search(id,id);
    input('mode','checked');
    assert.deepEqual(results(),[id]);
    const tags = card.querySelector('.head').textContent;
    const place = card.querySelector('.place');
    assert.equal(place.querySelector('strong').textContent,sources[id].kind);
    const actions = [...card.querySelectorAll('.actions a')];
    const fixed = mode==='page';
    assert.equal(actions[0].textContent,fixed?'按此页练习':'按此栏练习');
    assert.equal(actions.length,entry.reference?3:2);
    if (entry.reference) {
      assert.equal(actions[1].textContent,fixed?'阅读原页':'查看资料');
      assert.equal(actions[1].getAttribute('href'),entry.reference);
    }
    if (!fixed) {
      assert.match(tags,/按栏目 · 无固定原页/);
      assert.doesNotMatch(tags,/印刷页|平台图/);
    }
    for (const s of sources[id].sources) if (s.url !== entry.reference) {
      const aux = [...place.querySelectorAll('a')].find(a=>a.getAttribute('href')===s.url);
      assert(aux && aux.textContent.includes(s.kind),s.url);
      if (s.printed) assert(aux.textContent.includes('第 '+s.printed+' 页'));
    }
    if (id==='E7-10378') {
      assert.match(tags,/印刷页 154/);
      assert.match(entry.reference,/ai2book\.com\/.*page_154_pid_110783\/page\.jpg/);
      search('第154页 '+id,id);
      search('图154 '+id);
    }
    if (id==='E9-11853') {
      assert.match(place.textContent,/同题书影 · 第 83 页/);
      assert.match(entry.reference,/#u5-s43$/);
      search('第83页 '+id);
    }
    if (id==='M6-0777') assert.match(entry.reference,/mathsisfun\.com\/numbers\/ratio-share/);
    if (id==='E6-7094') {
      assert.equal(entry.reference,'');
      assert.match(place.textContent,/原创拓展/);
    }
    picks[id] = actions[0].href;
  }
  if (grade===9) {
    const id = 'E9-10174';
    search(id);
    input('mode','page');
    const tags = search('第135页 A3 '+id,id).querySelector('.head').textContent;
    assert.match(tags,/印刷页 135/);
    assert.match(tags,/平台图 136/);
    search('图136 '+id,id);
    search('第136页 '+id);
    search('图135 '+id);
  }
  console.log(name, count+' checked, '+old.size+' legacy');
  w.close();
  return picks;
}
const links = Object.assign({}, ...cases.map(row=>checkIndex(...row)));

const app = readFileSync(path.join(root,'ui/app.js'),'utf8');
const documentHTML = readFileSync(path.join(root,'ui/index.html'),'utf8');
const base = '/api/learners/r729/diagnoses';
async function checkApp(id) {
  const url = new URL(links[id]);
  const [mode,entry] = selections[id];
  const info = details[entry.topic];
  const book = info.topic.editions[sources[id].index];
  const params = new URLSearchParams(url.hash.slice(1));
  assert.equal(url.origin,'http://127.0.0.1:8799');
  assert.equal(params.get('topic'),entry.topic);
  const token = JSON.parse(params.get('pick'));
  assert.deepEqual(token,[mode,entry.grade,entry.edition,entry.volume,entry.unit,entry.chapter,
    entry.reference,book.location,[...entry.diagnostic_questions].sort()]);
  const w = new JSDOM(documentHTML,{url:url.href,runScripts:'outside-only'}).window;
  const find = selector => w.document.querySelector(selector);
  const posts = [];
  w.localStorage.setItem('jenny-knowledge-learner','r729');
  w.HTMLCanvasElement.prototype.getContext = () => ({});
  // Network boundary only. Let the actual application parse the hash, choose the
  // placement, construct its request, render the question and submit the answer.
  const session = {id:'test',report:{answered:0,budget:2},names:{},next:{
    id:entry.diagnostic_questions[0],topic:entry.topic,prompt:'选择一项',options:['A','B']}};
  w.fetch = async (route, options) => {
    let data;
    if (options.method==='POST') {
      posts.push([route,JSON.parse(options.body)]);
      data = route===base ? session : {session,correction:{correct:true,feedback:'完成'}};
    } else if (route==='/api/topics/'+entry.topic) data = info;
    else if (route.startsWith('/api/topics/'+entry.topic+'/graph?')) data = {nodes:[info.topic],links:[]};
    else if (route.startsWith('/api/topics?')) data = {items:[],total:0};
    else if (route.startsWith('/api/facets?')) data = {unit:[],edition:[],volume:[]};
    else if (route==='/api/coverage') data = {subjects:{英语:1,数学:1},topics:1,diagnostic_questions:2,cross_subject_links:0};
    else throw Error('Unexpected API route '+route);
    return {ok:true,json:async()=>data};
  };
  const flush = async () => {
    await new Promise(setImmediate);
    assert(find('#notice').hidden,id+' '+find('#notice').textContent);
  };
  w.eval(app);
  await flush();
  const boxes = w.document.querySelectorAll('#detail .page-picker');
  assert.equal(boxes.length,1,id);
  const [volume,chapter] = boxes[0].querySelectorAll('select');
  assert.equal(volume.value,[entry.grade+' 年级',book.band || (entry.grade<=6?'小学':'初中'),
    entry.edition,entry.volume].join(' · '));
  assert.equal(chapter.selectedOptions[0].textContent,entry.chapter+' · '+book.location);
  assert.equal(find('.page-picker .meta a')?.getAttribute('href') || '',entry.reference);
  assert.equal(posts.length,0);
  find('.page-picker button.primary').click();
  await flush();
  assert(!find('#practice').hidden);
  const label = find('#quiz .meta').textContent;
  assert(label.includes(book.location));
  assert.equal(label.includes('未绑定固定教材页'),mode==='section');
  assert.equal(find('#quiz input[type=number]'),null);
  find('#quiz button.primary').click();
  await flush();
  assert.deepEqual(posts,[[base,{[mode]:entry,budget:2}]],id);
  find('#quiz .option input').click();
  find('#quiz form button.primary').click();
  await flush();
  assert.deepEqual(posts[1],[base+'/test/answer',{question:session.next.id,answer:'A',hint_used:false}]);
  assert.match(find('#quiz .feedback').textContent,/答对了/);

  // Preserve the topic and book. Even a one-field change must not cause a
  // silent fallback to a neighboring placement sharing a title or a question.
  for (const field of [0,7,8]) {
    const stale = token.slice();
    stale[field] = field===8 ? token[8].slice(1) : field===7 ? token[7]+' stale' : mode==='page'?'section':'page';
    params.set('pick',JSON.stringify(stale));
    url.hash = params.toString();
    w.history.replaceState(null,'',url.href);
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    await flush();
    assert(!find('#library').hidden);
    assert.match(find('#detail').textContent,/练习链接与当前教材记录不符/);
    assert.equal(find('.page-picker'),null);
    assert.equal(posts.length,2);
  }
  w.close();
}

(async () => {
  for (const id of codes) await checkApp(id);
  console.log(codes.length+' index links, practice selections, submissions and stale-link guards passed');
})().catch(e=>{console.error(e); process.exitCode=1;});
