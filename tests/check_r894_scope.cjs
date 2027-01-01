// Check the assembled runtime, including registered references in the reader.
// node tests/check_r894_scope.cjs <unpacked-directory> [--write]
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
vm.runInContext(code.replace(hook,hook+`window.capture={model,grades,workshops,practiceLinks865,preferRegisteredPair885,
  courses:[...window.studyData,...window.humanities,...window.extendedCourses]};return;`),context);
const {model:m,grades,workshops:w,courses}=context.window.capture;
// Count each source register once. Lookups on an activity and direct scoring
// references are different properties and are reported separately.
const variants=context.window.capture.practiceLinks865(courses,m,grades,w);
// The original registry is kept for reproducibility. For the reviewed
// humanities questions and science workbook, R848 lists current matches
// and also records withdrawn matches as empty cells.
const python=process.env.PYTHON||'python3';
const revisions=new Map(JSON.parse(require('node:child_process').execFileSync(python,['-c',`
from pathlib import Path
import csv,json
out=[]
for f,key,val in [('corrections',4,8),('questions',3,6)]:
    with (Path('handoff/R848')/(f+'.csv')).open(encoding='utf-8-sig',newline='') as h:
        for row in list(csv.reader(h))[1:]:
            out.append([row[key],row[val]])
print(json.dumps(out))
`],{cwd:root,encoding:'utf8'})));
const catalog=new Map(),verified=new Set(),disagreement=[],different=[];
let supplemented=0;
const expected={english:692,math:358,physics:115,chemistry:87,biology:181,science:516,
  geography:98,history:183,civics:280,it:174,arts:548,pe:795,labor:76,
  activities:31,themes:125};
const summary=[],found=new Map(),unresolved=[];
const rows=[['register','reference','grade_1_to_9_tasks','targeted_activities','reverse_links','direct_question_links','example',
  'linked_practice','linked_practice_question_links','all_question_links','question_task_example','question_example','extra_default_with_own_activity']];
for(const d of courses){
  const tasks={...d.tasks,...d.more};
  for(const [ref,record] of Object.entries(d.standards||{})){
    const [domain,collection]=ref.split('/');
    if(/^r\d+$/.test(domain)||collection.includes('senior'))continue;
    const name=d.name==='practice'?collection:d.name;
    assert(Object.hasOwn(expected,name),ref);
    assert(collection.endsWith('-2025')||domain==='integrated-practice',ref);
    assert(!found.has(ref),ref);
    const ids=[...new Set(record[3])].filter(id=>{
      const grade=m.examples.get(id)?.[1];return grade>=1&&grade<=9;
    });
    const active=ids.filter(id=>w.has(id)&&w.focused(id));
    const reverse=active.filter(id=>tasks[id]?.refs?.some(edge=>edge[0]===ref));
    const exact=reverse.filter(id=>tasks[id].refs.some(([code,scope])=>code===ref&&['两题','基础题','迁移题'].includes(scope)));
    const example=exact[0]||reverse[0]||active[0];
    if(!active.length)unresolved.push(ref);
    else assert(m.owners.has(example)&&tasks[example]?.book,example);
    // Include the default selection shown by the reader even when it is
    // an alternate pair outside the source task list.
    const available=[...new Set([record[4],...ids].filter(Boolean))];
    const shared=available.filter(id=>variants.has(id));
    const scoped=id=>tasks[id]?.refs?.find(([code])=>code===ref)?.[1];
    const direct=id=>['两题','基础题','迁移题'].includes(scoped(id));
    const sharedDirect=shared.filter(direct);
    const questionId=id=>tasks[id].pair[scoped(id)==='迁移题'?1:0].id;
    const outside=available.filter(id=>!ids.includes(id)&&w.has(id)&&w.focused(id)&&direct(id));
    const registered=exact.concat(sharedDirect,outside);
    const order=context.window.capture.preferRegisteredPair885;
    const chosen=order(d,ref,[...available])[0];
    const originalDefault=available[0];
    if(registered.includes(originalDefault))assert.equal(chosen,originalDefault);
    for(const grade of new Set(available.map(id=>m.examples.get(id)?.[1]))){
      const subset=available.filter(id=>m.examples.get(id)?.[1]===grade);
      const selected=order(d,ref,[...subset])[0];
      if(subset.some(direct))assert(direct(selected),ref+' grade '+grade);
      else assert.equal(selected,subset[0]);
    }
    const first=registered.includes(chosen)?chosen:registered[0];
    const [file,series,pos]=ref.split('/');
    if(!catalog.has(file))catalog.set(file,JSON.parse(fs.readFileSync(path.join(root,'content','standards',file+'.json'),'utf8')));
    const rowSource=catalog.get(file)[series][+pos];
    const idsInSource=new Set(rowSource.questions);
    for(const id of registered){
      const scope=scoped(id);
      const current=tasks[id].pair;
      for(const [slot,q] of current.slice(0,2).entries()){
        if(slot===0&&scope==='迁移题'||slot===1&&scope==='基础题')continue;
        if(revisions.has(q.id)?!revisions.get(q.id).split(' ').includes(ref):!idsInSource.has(q.id))disagreement.push([ref,id,scope,q.id]);
        else verified.add(q.id);
      }
    }
    if(!exact.length&&registered.length)supplemented++;
    if(first&&!registered.includes(chosen))different.push([ref,chosen,first,questionId(first)]);
    const row=[name,ref,ids.length,active.length,reverse.length,exact.length,example,
      shared.length,sharedDirect.length,registered.length,first||'',first?questionId(first):'',outside.length];
    assert.equal(row.length,rows[0].length);
    rows.push(row);found.set(ref,row);
  }
}
for(const [name,target] of Object.entries(expected)){
 const group=[...found.values()].filter(row=>row[0]===name);
 assert.equal(group.length,target,name);
 const counts=[2,3,4,5,8,9].map(i=>group.filter(row=>row[i]>0).length);
 console.log(name,target,...counts);
 summary.push([name,target,...counts]);
}
console.log('verified',verified.size,'additional references',supplemented,'disagreement',disagreement.length,'defaults',different.length);
assert.deepEqual(disagreement,[]);
assert.deepEqual(different,[]);
assert.equal(rows.slice(1).filter(r=>r[9]>0).length,4134);
assert(rows.slice(1).every(r=>r[0]==='themes'||r[9]>0));
assert.deepEqual(unresolved,[]);
const csv=rows.map(row=>row.map(v=>JSON.stringify(v)).join(',')).join('\n')+'\n';
const outfile=path.join(root,'handoff','R894','register-coverage.csv');
if(process.argv.includes('--write'))fs.writeFileSync(outfile,csv);
else if(process.argv.includes('--check'))assert.equal(fs.readFileSync(outfile,'utf8'),csv);
console.log('R894 register entries',found.size,'without targeted activities',unresolved.length);
