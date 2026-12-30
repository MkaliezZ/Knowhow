// Check the assembled runtime, including assignments, not just the JSON on disk.
// node tests/check_r849.cjs <unpacked-directory> [--write]
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'), dir=process.argv[2];
const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
let code='';
for(const match of read('index.html').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
  code+=(match[1]?read(match[1]):match[2])+'\n';
const hook='const model = studyModel(core,supplement,grades);';
assert.equal(code.split(hook).length,2);
const context=vm.createContext({window:{},URL,URLSearchParams,console});
try{
  vm.runInContext(code.replace(hook,hook+'window.capture={model,grades,workshops,studyR849,remapR849};return;'),context);
}catch(e){throw Error(e.message)}
const {model:m,grades,workshops:w,studyR849:data,remapR849}=context.window.capture;
const subjects=new Set(data.courses.map(c=>c.subject));
const banks='english-primary english-junior-grade7 english-junior-grade8 english-junior-grade9 math physics chemistry biology science history geography civics information-technology arts physical-education labor integrated-practice'.split(' ');
const source=new Map(), expected=new Set(), groups=new Map();
for(const name of banks){
  const bank=JSON.parse(fs.readFileSync(path.join(root,'content/subjects',name+'.json')));
  for(const t of bank.topics)if(t.grade>=1&&t.grade<=9) {
    assert(!source.has(t.id),t.id);
    source.set(t.id,t.subject);
    const c=m.byKey.get(m.owners.get(t.id)), e=m.examples.get(t.id);
    assert(c&&e&&c.examples.includes(e)&&e[1]>=1&&e[1]<=9&&c.subject===t.subject,t.id);
    assert(m.exercises(e).length>=2&&grades.lessons[t.id],t.id);
    if(subjects.has(t.subject))assert(c.details.some(d=>d.topic===t.id&&d.rule===t.explanation),t.id);
    else assert.equal(data.notes[t.id],t.explanation,t.id);
    const key=c.material?c.subject+'/仅资料':m.key(c);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(t.id);
  }
  for(const q of bank.questions)if(subjects.has(source.get(q.topic)))expected.add(q.id);
}
assert.equal(source.size,18192);
for(const [from,to,why,a,b] of data.links) {
  assert(source.has(a)&&source.has(b)&&why,a);
  assert(m.relations.get(m.owners.get(a)).some(x=>x.to===m.owners.get(b)&&x.start===a&&x.example===b),a);
}
let originals=0,audio=0,images=0,extra=0,themes=0;
for(const d of data.courses) {
  for(const [id,t] of Object.entries({...d.tasks,...d.more})){
    const e=m.examples.get(id);
    assert(e&&e[1]===t.grade&&m.owners.get(id)===t.card,id);
    const actual=m.exercises(e);
    themes+=Object.values(t.activities||{}).filter(a=>a.length===5).length;
    for(const [i,q] of t.pair.entries()) {
      assert(q.prompt&&q.answer&&q.feedback&&actual[i].id===q.id,q.id);
      if(id.includes('.r849.'))extra++;
      else {assert(expected.delete(q.id),q.id);originals++}
      if(q.audio){assert(fs.existsSync(path.join(dir,'audio',q.audio)),q.audio);audio++}
      if(q.image)images++;
    }
    for(const [code] of t.refs)assert(d.standards[code][3].includes(id),code);
  }
}
assert.equal(expected.size,0);
assert.equal(extra,54);
assert.equal(themes,125);
const geographic=context.window.humanities.find(d=>d.name==='geography');
for(let i=1;i<=26;i++){
  const id='geography.r849.'+String(i).padStart(3,'0'),t=geographic.more[id];
  assert(t&&t.pair.length===2&&t.readings.length&&geographic.standards[t.ref][3].includes(id),id);
  assert(m.examples.get(id)&&m.owners.get(id)===t.card,id);
}
for(const id of data.moved){
  const saved={last:{a:{example:id,step:0}},retry:{a:[{example:id,step:0}]}};
  remapR849(saved);remapR849(saved);
  assert.equal(saved.last.a.step,2);assert.equal(saved.retry.a[0].step,2);
  assert.equal(m.exercises(m.examples.get(id))[2].label,'独立自测');
}
for(const k of w.keys())assert(m.byKey.has(k),k);
for(const id of w.ids())assert(m.examples.has(id)&&m.examples.get(id)[1]<=9,id);
const bySubject={};
const version=w.media?'R850':'R849';
const includesMedia=id=>w.media?.(grades.lessons[id]);
const bound=id=>w.has(id)||includesMedia(id);
if(w.media){
  const ear=[],pictures=[];
  for(const [id,e] of m.examples)if(e[1]>=1&&e[1]<=9&&id.startsWith('english.')){
    for(const q of m.exercises(e)){
      if(q.audio)ear.push(q);
      if(q.image)pictures.push(q);
      if(q.audio||q.image)assert(includesMedia(id)&&w.questionMedia(q),q.id);
    }
  }
  assert.equal(ear.filter(q=>q.id).length,644);
  assert.equal(ear.filter(q=>!q.id).length,37);
  assert.equal(new Set(ear.filter(q=>q.id).map(q=>q.audio)).size,642);
  assert.equal(new Set(ear.map(q=>q.audio)).size,647);
  assert.equal(pictures.length,29);
  console.log('English with media',ear.length,pictures.length);
}
const table=[['学科','知识卡或资料','原库主任务','按要点接入','仅共享卡片教具','尚无内置教具']];
for(const k of [...groups.keys()].sort()){
  const ids=groups.get(k),subject=source.get(ids[0]);
  const specific=ids.filter(bound).length, shared=w.hasCard(k)?ids.length-specific:0;
  const row=[ids.length,specific,shared,ids.length-specific-shared];
  const sums=bySubject[subject]??=[0,0,0,0];
  row.forEach((v,i)=>sums[i]+=v);
  table.push([subject,k.slice(subject.length+1),...row]);
}
const report='\ufeff'+table.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n')+'\n';
const file=path.join(root,'handoff',version,'interaction-coverage.csv');
if(process.argv.includes('--write'))fs.writeFileSync(file,report);
assert(fs.readFileSync(file,'utf8')===report,'Regenerate interaction-coverage.csv with --write');
console.table(bySubject);
console.log({originals,extra,images,audio,themes,registered:w.ids().length,keys:w.keys().length,
  specific:Object.values(bySubject).reduce((n,r)=>n+r[1],0),
  shared:Object.values(bySubject).reduce((n,r)=>n+r[2],0),
  missing:Object.values(bySubject).reduce((n,r)=>n+r[3],0)});
