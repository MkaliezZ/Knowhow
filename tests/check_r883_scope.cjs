// Check the assembled runtime, including registered references in the reader.
// node tests/check_r883_scope.cjs <unpacked-directory> [--write]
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
vm.runInContext(code.replace(hook,hook+`window.capture={model,grades,workshops,
  courses:[...window.studyData,...window.humanities,...window.extendedCourses]};return;`),context);
const {model:m,grades,workshops:w,courses}=context.window.capture;
// Count each source register once. Lookups on an activity and direct scoring
// references are different properties and are reported separately.
const expected={english:692,math:358,physics:115,chemistry:87,biology:181,science:516,
  geography:98,history:183,civics:280,it:174,arts:548,pe:795,labor:76,
  activities:31,themes:125};
const summary=[],found=new Map(),unresolved=[];
const rows=[['register','reference','grade_1_to_9_tasks','targeted_activities','reverse_links','direct_question_links','example']];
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
    const row=[name,ref,ids.length,active.length,reverse.length,exact.length,example];
    rows.push(row);found.set(ref,row);
  }
}
for(const [name,target] of Object.entries(expected)){
 const group=[...found.values()].filter(row=>row[0]===name);
 assert.equal(group.length,target,name);
 const counts=[2,3,4,5].map(i=>group.filter(row=>row[i]>0).length);
 console.log(name,target,...counts);
 summary.push([name,target,...counts]);
}
assert.deepEqual(unresolved,[]);
const csv=rows.map(row=>row.map(v=>JSON.stringify(v)).join(',')).join('\n')+'\n';
const outfile=path.join(root,'handoff','R883','register-coverage.csv');
if(process.argv.includes('--write'))fs.writeFileSync(outfile,csv);
else if(process.argv.includes('--check'))assert.equal(fs.readFileSync(outfile,'utf8'),csv);
console.log('R883 register entries',found.size,'without targeted activities',unresolved.length);
