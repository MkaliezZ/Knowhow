// node tests/check_r855_english.cjs
// Capture before mounting. Render every legal setting both before and after
// the hint, including every frame of the time slider and both subject counts.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const path=require('node:path');
const file=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8');
let count=0,total=0;
const source=file('handoff/R849/projects.js').split('  function lab(')[0]+'return {labs,lab:capture,range,choose,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,rect,dot,line,path,txt,place,repeat,tap,grip,chip,tree,person,card};}';
const seen=new Set(),samples=new Map();
function capture(id,title,model,prompt,ctrl,check,draw){
  assert(!seen.has(id),id);seen.add(id);count++;
  if(!samples.has(model))samples.set(model,(...args)=>draw(args,true));
  const row=[];
  const recur=i=>{
    if(i===ctrl.length){
      for(const reveal of [true,false]){
        const [svg,summary,more]=draw(row,reveal);
        const message=id+' '+JSON.stringify(row);
        assert(svg&&summary&&more,message);
        assert(!/NaN|Infinity|undefined|\[object Object\]/.test([svg,summary,more].join('')),message);
        for(const m of svg.matchAll(/data-tap="(\d+)" data-value="(-?[.\d]+)"/g)){
          const c=ctrl[m[1]],v=Number(m[2]);
          assert(c&& (c.labels?c.labels[v]!=null:v>=c.min&&v<=c.max),message+' tap '+m[0]);
        }
        for(const m of svg.matchAll(/font-size="([^"]+)"/g))if(Number(m[1])<10.75)small.add(model+' '+title+' '+(+m[1]).toFixed(1));
        total++;
      }
      return;
    }
    const c=ctrl[i],vals=c.labels?c.labels.map((_,j)=>j):Array.from({length:(c.max-c.min)/c.step+1},(_,j)=>c.min+j*c.step);
    for(const value of vals){row[i]=value;recur(i+1)}
  };
  recur(0);
}
const small=new Set();
vm.runInNewContext(source+file('handoff/R855/englishplus.js'),{capture});
assert.deepEqual([...small],[]);
assert.equal(count,209);
const sample=(name,...args)=>samples.get('en-'+name)(...args);
assert.match(sample('film',1,0,1,3)[1],/Did she walk yesterday/);
assert.match(sample('film',2,1,1,2)[1],/Do they ride bikes every day/);
assert.match(sample('verb-rail',2,2)[2],/Mia has driven a van/);
assert.match(sample('verb-rail',1,0)[2],/Mia drove a van/);
assert.match(sample('interview',2,1,0,3)[2],/No, they didn’t/);
assert.match(sample('matching',2,0,1)[1],/Ben is as tall as Mia/);
assert.match(sample('word-ending',3,3)[2],/studied/);
assert.match(sample('word-ending',2,2)[2],/stopped/);
console.log('R855 English',count,'tasks,',total,'rendered states');
