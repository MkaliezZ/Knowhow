'use strict';
// NODE_PATH="$PWD/target/R727/main/check-ui/node_modules" node tests/check_r738_ui.cjs
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const cwd = path.resolve(__dirname, '../handoff/R738');
const teacher = 'index.html', student = 'student/练习.html';
const {files, assets} = JSON.parse(execFileSync('python3.13', ['-B', '-c', `
import json, zipfile
with zipfile.ZipFile('Knowhow-R738-handoff.zip') as z:
    files = {k:z.read(k).decode() for k in ('index.html','student/练习.html')}
    assets = [name for name in z.namelist() if z.getinfo(name).file_size]
print(json.dumps(dict(files=files,assets=assets), ensure_ascii=False))
`], {cwd, encoding:'utf8', maxBuffer:16*1024*1024}));

const data = name=>JSON.parse(readFileSync(path.join(cwd,name+'.json'),'utf8'));
const tasks = data('tasks'), sources = data('sources'), state = data('state');
const [head,tail] = readFileSync(path.join(cwd,'workbook.html.in'),'utf8').split('<!--data-->');
const reviewFile = 'teacher/全年级复习.html';
assert(assets.includes(reviewFile) && assets.includes('teacher/全年级复习题号.csv'));
assert.match(head,/@media print\s*\{[^{}]*\.controls,details,audio[^{}]*\{display:none!important/);
assert.match(head,/@media print[^@]*\.question\{break-inside:avoid\}/);
assert.match(head,/@media print[^@]*\.modeLabel\{display:block\}/);
function payload(file) {
  const html = files[file];
  assert(html.startsWith(head) && html.endsWith(tail), file);
  const raw = html.slice(head.length,-tail.length);
  assert(!raw.includes('<'), file);
  return JSON.parse(raw);
}
const {rows,questions,solutions} = payload(teacher);
const publicRows = rows.map(({id,title,subject,year,edition,volume,page,unit,note,pair,links,activity})=>
                            ({id,title,subject,year,edition,volume,page,unit,note,pair,links,activity}));
assert.deepEqual(payload(student), {rows:publicRows,questions});
const ids = rows.map(r=>r.id);
assert.deepEqual(ids,['M','E'].flatMap((prefix,i)=>Array.from({length:i?7:226},
  (_,j)=>prefix+String(j+1).padStart(3,'0'))));
assert.deepEqual(new Set(ids),new Set(Object.keys(tasks)));
const byCode = new Map(rows.map(r=>[r.id,r]));
const destinations = new Map();
const used = new Set();
for (const q of Object.values(questions)) {
  assert.deepEqual(Object.keys(q).sort(),['audio','caption','figure','mode','options','prompt','type','unit']);
  for (const asset of [q.audio,q.figure].filter(Boolean)) {
    assert(!asset.includes('..') && assets.includes('student/'+asset),asset);
  }
}
for (const row of rows) {
  const task=tasks[row.id], source=sources[row.reference];
  assert.equal(row.year,9);
  assert.equal(row.subject,row.id.startsWith('M')?'数学':'英语');
  assert.equal(row.page,source.printed);
  assert(source.codes.includes(row.id));
  assert.deepEqual([row.topic,row.paths[1].key,row.activity,row.rubric],
                   [task.topic,task.peer,task.activity,task.rubric]);
  assert.equal(row.note,row.subject+' × '+row.links[1].subject);
  assert(Number.isInteger(row.page) && row.page>0);
  for (const key of ['activity','rubric','evidence','title','location','section','outcome']) {
    assert(row[key].trim(), row.id+' '+key);
  }
  for (const url of [row.reference,row.url]) assert.match(url,/^https?:\/\//);
  assert(row.paths.every(p=>p.first && !p.via && !p.second));
  assert.equal(row.links.length,2);
  assert.equal(row.links[0].subject,row.subject);
  assert.notEqual(row.links[1].subject,row.subject);
  assert.deepEqual(row.paths.map(p=>p.label),['同科','跨科']);
  assert(row.token[5].trim());
  assert.deepEqual(row.token,['page',9,row.edition,row.volume,row.unit,row.token[5],row.reference,
                              row.location,row.pair.map(id=>solutions[id].bankId).sort()]);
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
assert.equal(used.size,state.questions);
assert.equal(new Set(Object.values(questions).map(q=>q.figure).filter(Boolean)).size,state.images);

function review() {
  const html = execFileSync('python3.13',['-B','-c',`
import csv,io,json,sys,zipfile
with zipfile.ZipFile('Knowhow-R738-handoff.zip') as z:
    assert 'index.html' in z.namelist()
    html = z.read('teacher/全年级复习.html')
    raw = html.split(b'<script id="data" type="application/json">')[1].split(b'</script>')[0]
    records = json.loads(raw)['rows']
    with io.TextIOWrapper(z.open('teacher/全年级复习题号.csv'),encoding='utf-8-sig',newline='') as f:
        table = csv.DictReader(f)
        for row,entry in zip(records,table,strict=True):
            assert row.get('code','')==entry['选练组号'],row['key']
            for k,col in [('key','知识点编号'),('title','知识点'),('grade','年级'),('subject','学科'),
                          ('source','教材原页'),('location','教材位置'),('book','版本与册次'),
                          ('section','对应条目'),('standardUrl','课标原文')]:
                assert str(row[k]) == entry[col], (row['key'],col)
            assert row['ids']==[entry['同页基础题'],entry['同页迁移题']]
            route = row['route']
            assert entry['跨科路径']==('直接' if len(route)==1 else '先复习同科')
            for label,step in [('同科',row['same']),('中间',route[0] if len(route)==2 else None),('跨科',route[-1])]:
                values = [entry[label+s] for s in ('学科','年级','编号','知识点','关联理由','基础题','迁移题')]
                if step is None:
                    assert not any(values), row['key']
                else:
                    assert values==[step['subject'],str(step['grade']),step['key'],step['title'],step['reason'],*step['ids']],row['key']
    sys.stdout.buffer.write(html)
`],{cwd,encoding:'utf8',maxBuffer:128*1024*1024});

  const [head,tail]=readFileSync(path.join(cwd,'review.html.in'),'utf8').split('<!--data-->');
  assert(html.startsWith(head) && html.endsWith(tail));
  const raw=html.slice(head.length,-tail.length);
  assert(!raw.includes('<'));
  const {rows}=JSON.parse(raw);
  const direct=rows.filter(r=>r.route.length===1), via=rows.filter(r=>r.route.length===2);
  const shared=r=>r.route.length===2&&r.same.key===r.route[0].key;
  const prep=r=>r.section.startsWith('预备级 ');
  assert.equal(rows.length,9577);
  assert.equal(new Set(rows.map(r=>r.key)).size,rows.length);
  assert.deepEqual([direct.length,via.length],[state.direct_routes,state.via_routes]);
  assert.equal(rows.filter(r=>r.code).length,233);
  assert(rows.every(r=>r.grade!==9||r.route.length===1));
  for(const r of rows){
    assert.match(r.source,/^https?:\/\//);
    assert.match(r.standardUrl,/^https?:\/\//);
    assert(r.section && r.book && r.location);
    assert.equal(r.same.subject,r.subject);
    assert.notEqual(r.route.at(-1).subject,r.subject);
    if(r.route.length===2)assert.equal(r.route[0].subject,r.subject);
    assert.equal(new Set([r.key,...r.route.map(p=>p.key)]).size,1+r.route.length);
    if(shared(r))assert.deepEqual(r.same,r.route[0]);
    for(const p of [r,r.same,...r.route]){
      assert(p.title && p.key && p.grade>=1 && p.grade<=r.grade);
      assert(p===r || p.reason.trim());
      assert(p.ids.every(Boolean) && p.ids.length===2 && p.ids[0]!==p.ids[1]);
    }
  }

  // The JSON block is validated above. Insert its exact text without tokenizing
  // tens of megabytes as HTML in jsdom.
  const dom=new JSDOM(head+tail,{url:'file:///R738/teacher/全年级复习.html',runScripts:'outside-only'});
  const w=dom.window, doc=w.document, get=id=>doc.getElementById(id);
  const all=selector=>Array.from(doc.querySelectorAll(selector));
  const errors=[];
  w.addEventListener('error',e=>errors.push(e.error));
  get('data').textContent=raw;
  w.eval(doc.querySelector('script:not([type])').textContent);
  assert.equal(get('back').getAttribute('href'),'../index.html');
  assert.equal(get('csv').getAttribute('href'),'全年级复习题号.csv');
  assert.deepEqual(all('#grade option').map(n=>n.value),['','1','2','3','4','5','6','7','8','9']);
  assert.deepEqual(all('#subject option').map(n=>n.value).sort(),['','数学','英语']);
  const size=30;
  function input(id,value){
    const node=get(id);
    node.value=String(value);
    assert.equal(node.value,String(value));
    node.dispatchEvent(new w.Event(id==='search'?'input':'change'));
  }
  function checkList(items,start=0){
    assert.deepEqual(errors,[]);
    const pages=Math.ceil(items.length/size);
    assert.equal(get('count').textContent,'匹配 '+items.length+' / '+rows.length+' 个知识点');
    assert.equal(get('page').textContent,(items.length?start+1:0)+' / '+pages+' 页');
    assert.equal(get('prev').disabled,start===0);
    assert.equal(get('next').disabled,start+1>=pages);
    assert.deepEqual(all('#list button').map(n=>n.dataset.key),
                     items.slice(start*size,(start+1)*size).map(r=>r.key));
  }
  function matches(r,query){
    const values=[r.key,r.title,r.book,r.location,r.section,...r.ids,
      ...[r.same,...r.route].flatMap(p=>[p.key,p.title,...p.ids])];
    return values.some(value=>value.toLowerCase().includes(query.toLowerCase()));
  }
  function checkCard(r){
    assert.deepEqual(errors,[]);
    assert.deepEqual(all('#list button[aria-current=true]').map(b=>b.dataset.key),[r.key]);
    assert.equal(get('heading').textContent,r.title);
    assert.equal(doc.querySelector('#card .book').textContent,r.book);
    assert(get('card').textContent.includes(r.location));
    assert(get('card').textContent.includes(r.section));
    assert.equal(doc.querySelector('#card > h3').textContent.includes('课堂观察'),prep(r));
    assert.match(get('card').textContent,/启动 Knowhow 服务/);
    const paths=all('#card .source a').map(a=>a.getAttribute('href'));
    assert.deepEqual(paths.slice(-2),[r.source,r.standardUrl]);
    if(r.code){
      const card=byCode.get(r.code);
      assert.deepEqual([r.grade,r.subject,r.title,r.key,r.source,r.location,r.section,r.standardUrl,r.ids],
                       [9,card.subject,card.title,card.topic,card.reference,card.location,card.section,card.url,
                        card.pair.map(id=>solutions[id].bankId)]);
      assert.deepEqual(paths.slice(0,-2),[0,3].map(mode=>'../index.html#'+r.code+'/'+mode));
      destinations.set(r.code,paths.slice(0,2).map(href=>new URL(href,w.location).hash.slice(1)));
    }else assert.equal(paths.length,2);
    const peers=[r.same,...r.route.slice(shared(r)?1:0)];
    assert.deepEqual(all('#card section h3').map(n=>n.textContent),peers.map(p=>p.title));
    assert.deepEqual(all('#card .reason').map(n=>n.textContent),peers.map(p=>p.reason));
    const targets=[r,...peers];
    assert.deepEqual(all('#card code').map(n=>n.textContent),targets.flatMap(p=>p.ids));
    assert.deepEqual(all('#card .local').map(a=>{
      assert.equal(a.origin,'http://127.0.0.1:8799');
      return new URLSearchParams(a.hash.slice(1)).get('topic');
    }),targets.map(p=>p.key));
    assert.equal(get('card').textContent.includes('跨科第 1 步'),r.route.length===2);
    assert.equal(get('card').textContent.includes('跨科第 2 步'),r.route.length===2);
  }

  checkList(rows);
  checkCard(rows[0]);
  get('next').click();
  checkList(rows,1);
  checkCard(rows[size]);
  get('prev').click();
  checkList(rows);

  for(let g=1;g<=9;g++){
    input('grade',g);
    for(const subject of ['数学','英语']){
      input('subject',subject);
      const group=rows.filter(r=>r.grade===g&&r.subject===subject);
      checkList(group);checkCard(group[0]);
      if(g!==9)continue;
      input('route',2);checkList([]);
      assert.match(get('card').textContent,/没有匹配/);
      assert.equal(all('#card a, #card code').length,0);
      input('route',1);
      for(let i=0;i*size<group.length;i++){
        if(i)get('next').click();
        checkList(group,i);
        all('#list button').forEach((button,j)=>{
          const r=group[i*size+j];
          if(r.code){button.click();checkCard(r)}
        });
      }
      input('route','');
    }
  }
  assert.deepEqual(new Set(destinations.keys()),new Set(ids));
  get('reset').click();
  input('route',1);checkList(direct);
  input('route',2);checkList(via);
  for(const r of [via.find(shared),via.find(r=>!shared(r)),rows.find(r=>r.code)]){
    get('reset').click();
    input('grade',r.grade);input('subject',r.subject);input('route',r.route.length);
    for(const q of [r.ids[0],r.route.at(-1).ids[1],r.title]){
      input('search',' '+q.toUpperCase()+' ');
      const found=rows.filter(z=>z.subject===r.subject&&z.grade===r.grade&&
        z.route.length===r.route.length&&matches(z,q));
      checkList(found);checkCard(found[0]);
    }
    input('search',r.ids[0]);
    all('#list button').find(b=>b.dataset.key===r.key).click();
    checkCard(r);
  }
  get('reset').click();checkList(rows);checkCard(rows[0]);
  assert.deepEqual(errors,[]);
  w.close();
}

function exercise(file,batch) {
  const staff = file===teacher, base = 'file:///R738/'+file;
  const dom = new JSDOM(head+tail,{url:base, runScripts:'outside-only'});
  const w = dom.window, doc = w.document, get = id=>doc.getElementById(id);
  get('data').textContent = batch ? JSON.stringify({rows:batch,questions,solutions})
                                  : files[file].slice(head.length,-tail.length);
  const all = sel=>Array.from(doc.querySelectorAll(sel));
  const errors = [];
  let prints = 0;
  w.print = ()=>{prints++};
  w.addEventListener('error',e=>errors.push(e.error));
  w.HTMLMediaElement.prototype.pause = ()=>{};
  w.eval(doc.querySelector('script:not([type])').textContent);
  assert.equal(get('role').textContent,staff?'教师用书':'学生练习');
  assert.deepEqual(all('.top a').map(a=>a.getAttribute('href')),staff?[reviewFile]:[]);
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
    const page='第 '+r.page+' 页';
    assert.equal(doc.querySelector('#card .code').textContent,r.id+' · '+page);
    assert.equal(doc.querySelector('#card .marker').textContent,r.note);
    assert.equal(doc.querySelector('#card h2').textContent,shown.title);
    assert.equal(get('edition').textContent,[r.subject,r.edition,r.volume,r.unit].join(' · '));
    assert.equal(doc.querySelector('#card .modeLabel')?.textContent,['本页练习','同科复习','跨科复习'][mode]);
    assert.deepEqual(all('#card [aria-pressed=true]').map(b=>b.textContent),
                     [['本页练习','同科复习','跨科复习','跨科追问'][mode]]);
    assert.equal(all('#card .question').length,task?0:2);
    assert.equal(all('#task').length,task?1:0);
    if (task) {
      assert.equal(all('#task .line').length,5);
      assert.equal(doc.querySelector('#task .prompt').textContent,r.activity);
      if (staff) {
        const d=doc.querySelector('#task details');
        assert(!d.open);
        d.querySelector('summary').click();
        assert(d.open);
        assert.equal(d.querySelector('p').textContent,r.rubric);
        assert.match(d.textContent,/建议 2 分/);
        assert(d.textContent.includes(r.paths[1].first));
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
      if(q.figure) assert.equal(box.querySelector('img').alt,q.caption||'配图 '+id);
      if(q.caption) assert(box.textContent.includes(q.caption));
      if(q.unit) assert(box.textContent.includes('单位　'+q.unit));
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
    for(const text of [r.location,r.evidence,r.outcome,r.section,...r.paths.map(p=>p.first)]){
      assert(sources.textContent.includes(text),r.id);
    }
    assert.deepEqual(links.slice(0,3).map(a=>a.getAttribute('href')),
                     [r.reference,r.url,student+'#'+r.id+'/'+mode]);
    assert.equal(links.length,task?3:4);
    if (task) return;
    const local=links[3];
    assert.equal(local.origin,'http://127.0.0.1:8799');
    const params=new URLSearchParams(local.hash.slice(1));
    assert.equal(params.get('topic'),review?r.paths[mode-1].key:r.topic);
    if (review) assert(!params.has('pick'));
    else assert.deepEqual(JSON.parse(params.get('pick')),r.token);
  }

  // Hash changes rebuild the entire list. Exercise all 466 links in small
  // batches with the original script, in addition to the full-pack checks.
  if(batch){
    for(const r of batch){
      const [primary,task]=destinations.get(r.id);
      navigate(primary);card(r,0);
      navigate(task);card(r,3);
    }
    w.close();
    return;
  }
  const targets = Object.keys(state.by_subject).sort();
  assert.deepEqual(all('#target option').map(x=>x.value).sort(),['',...targets]);
  assert.deepEqual(all('#subject option').map(x=>x.value).sort(),['','数学','英语']);
  count(ids);
  for(const subject of ['数学','英语']){
    filter('subject',subject);
    for(const target of ['',...targets]){
      filter('target',target);
      count(rows.filter(r=>r.subject===subject&&(!target||r.links[1].subject===target)).map(r=>r.id));
    }
  }
  get('reset').click();
  for(const target of targets){
    filter('target',target);
    const matched=rows.filter(r=>r.links[1].subject===target);
    assert.equal(matched.length,state.by_subject[target]);
    count(matched.map(r=>r.id));
  }
  get('reset').click();
  const sample=rows.at(-1);
  filter('search',String(sample.page));
  count(rows.filter(r=>r.page===sample.page).map(r=>r.id));
  for(const text of [sample.activity,sample.links[1].title,questions[sample.pair[0]].prompt]){
    filter('search',text);
    assert(all('#list button').some(b=>b.dataset.code===sample.id));
  }
  filter('search','not-a-real-group-r738');
  count([]);
  assert.match(get('card').textContent,/没有匹配/);
  assert.equal(all('#card .question,#card a,#task').length,0);
  get('reset').click();
  count(ids);
  for(const r of [rows[0],sample]){
    for(const m of [0,1,2,3]){
      filter('search','not-a-real-group-r738');
      navigate(r.id+'/'+m);
      count(ids);card(r,m);
      all('#card .controls button').at(-1).click();
    }
  }
  assert.equal(prints,8);
  navigate('unknown/3');card(rows[0]);
  navigate(sample.id+'/4');card(sample);
  for(const r of rows){
    filter('search',' '+r.id.toLowerCase()+' ');
    count([r.id]);
    get('list').firstElementChild.click();
    card(r);
    for(const m of [1,2,3]){
      all('#card [aria-pressed]')[m].click();
      card(r,m);
    }
  }
  all('#card [aria-pressed]')[0].click();
  card(sample);
  assert.deepEqual(errors,[]);
  w.close();
}

review();
exercise(teacher);
exercise(student);
for(let i=0;i<rows.length;i+=12)exercise(teacher,rows.slice(i,i+12));
console.log('R738 offline UI OK — 233 groups, 466 review paths, '+used.size+
            ' questions, '+state.images+' figures, 9577 review records, teacher and student');
