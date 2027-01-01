// Check the assembled runtime, including assignments, not just the JSON on disk.
// node tests/check_r900_grades.cjs <unpacked-directory> [--write]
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
vm.runInContext(code.replace(hook,hook+`window.capture={model,grades,workshops,practiceLinks865,
  courses:[...window.studyData,...window.humanities,...window.extendedCourses]};return;`),context);
const {model:m,grades,workshops:w,courses}=context.window.capture;
const banks='english-primary english-junior-grade7 english-junior-grade8 english-junior-grade9 math physics chemistry biology science history geography civics information-technology arts physical-education labor integrated-practice'.split(' ');
const source=new Map();
for(const name of banks){
  const bank=JSON.parse(fs.readFileSync(path.join(root,'content/subjects',name+'.json')));
  for(const t of bank.topics)if(t.grade>=1&&t.grade<=9) {
    assert(!source.has(t.id),t.id);
    source.set(t.id,t.subject);
  }
}

const includesMedia=id=>w.media?.(grades.lessons[id]);
const bound=id=>w.has(id)||includesMedia(id)||w.paired?.(id);

const variants=context.window.capture.practiceLinks865(courses,m,grades,w);
const probeId='sample@exercise';
const sample={title:'主题',goal:'展示范围'};
const probe=(other={},focused=true,alternate=false,grade=3)=>{
  const assignments={examples:new Map([['sample',['sample',3]],[probeId,[probeId,grade]]])};
  const workshop={has:id=>id==='sample'||alternate,focused:id=>focused,media:()=>false,paired:()=>false};
  return context.window.capture.practiceLinks865([{tasks:{sample},more:{[probeId]:{...sample,title:'主题 · 加练 2',...other}}}],assignments,{lessons:{}},workshop).get(probeId);
};
assert.equal(probe(),'sample');
assert.equal(probe({title:'其他'}),undefined);
assert.equal(probe({goal:'其他'}),undefined);
assert.equal(probe({},false),undefined);
assert.equal(probe({},true,true),undefined);
assert.equal(probe({},true,false,4),undefined);

// Use the grade displayed by the study reader. A book can target a different
// grade from a standards clause. Count practice variants separately even when
// the questions differ. A shared title alone is insufficient to group them.
const rows=new Map(),seen=new Set(),areas=new Set(source.values());
const table=[['学科','学习页年级','原库主任务','原库按任务或题目接入','原库仅共用','补充入口','补充按任务或题目接入','补充未单独接入','同目标另组练习','另组按任务或题目接入','另组未单独接入','其中可打开同目标教具']];
const empty=()=>Array(10).fill(0);
const sums=empty();
for(const d of courses){
  if(!areas.has(d.subject))continue;
  const tasks={...d.tasks,...d.more};
  for(const [id,lesson] of Object.entries(tasks)){
    const e=m.examples.get(id);
    if(!e||e[1]<1||e[1]>9)continue;
    assert(!seen.has(id)&&m.owners.has(id),id);
    seen.add(id);
    const grade=e[1];
    assert(grades.lessons[id]&&lesson.title&&Number.isInteger(grade),id);
    const key=d.subject+'|'+grade;
    if(!rows.has(key))rows.set(key,empty());
    const original=source.has(id);
    const variant=!original&&id.includes('@');
    if(original)assert.equal(source.get(id),d.subject,id);
    if(variant){
      const base=id.split('@')[0],peer=tasks[base];
      assert(peer&&m.examples.has(base),id);
      assert.equal(lesson.title.replace(/ · 加练 \d+$/,''),peer.title,id);
      assert.equal(lesson.goal,peer.goal,id);
      assert.equal(grade,m.examples.get(base)[1],id);
    }
    if(variants.has(id)){
      assert(variant&&!bound(id),id);
      assert.equal(variants.get(id),id.split('@')[0],id);
      assert(w.has(variants.get(id))&&w.focused(variants.get(id)),id);
      rows.get(key)[9]++;
    }
    // A media clip or a generic card is insufficient. Every task must point
    // at its own foreground activity or an exact same-goal practice link.
    const activity=variants.get(id)||id;
    assert(w.focused(activity)&&w.has(activity),id+' missing focused activity');
    const offset=original?0:variant?6:3;
    const row=rows.get(key);
    row[offset]++;
    row[offset+(bound(id)?1:2)]++;
  }
}
for(const id of source.keys())assert(seen.has(id),id);
for(const key of [...rows.keys()].sort()){
  const values=rows.get(key);
  for(const i of [0,3,6])assert.equal(values[i],values[i+1]+values[i+2],key);
  table.push([...key.split('|'),...values]);
  values.forEach((value,i)=>sums[i]+=value);
}
assert.equal(sums[9],variants.size);
assert.equal(sums[2]+sums[5],0);
assert.equal(sums[9],sums[8]);assert.equal(sums[7],306);assert.equal(sums[6],2241);
assert.equal(areas.size,14);
assert.equal(sums[0],18192);
assert.equal(sums[0]+sums[3]+sums[6],seen.size);
const out=path.join(root,'handoff',w.version,'grade-coverage.csv');
const csv='\ufeff'+table.map(row=>row.join(',')).join('\n')+'\n';
if(process.argv.includes('--write'))fs.writeFileSync(out,csv);
else assert.equal(fs.readFileSync(out,'utf8'),csv);
console.log(w.version,rows.size,'grade-subject pairs');
console.log('source, supplement, practice variants [total, targeted, other] and same-goal links',sums.join(','));
if(process.argv.includes('--check-pages')){
  const lessons={};
  for(const d of courses)for(const [key,lesson] of Object.entries({...d.tasks,...d.more})){
    if(seen.has(key)&&/^(labor)\./.test(key))lessons[key]=[m.examples.get(key)[1],lesson.book?.[2],lesson.readings?.map(row=>row[1])];
  }
  const summary=require('node:child_process').execFileSync(process.env.PYTHON||'python3',
    [path.join(root,'tests/check_r900_catalog.py'),'--lessons'],
    {input:JSON.stringify(lessons),encoding:'utf8'});
  console.log(summary.trim());
}
