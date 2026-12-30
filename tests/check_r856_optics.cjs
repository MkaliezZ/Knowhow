// node tests/check_r856_optics.cjs
// Exercise endpoints, presets and all small choice sets without changing marks.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const path=require('node:path');
const file=n=>fs.readFileSync(path.resolve(__dirname,"..",n),'utf8');
let count=0,total=0;
const source=file('handoff/R849/projects.js').split('  function lab(')[0]+'return {labs,lab:capture,range,choose,ink,jade,teal,mint,blue,sky,ochre,gold,orange,coral,ivory,paper,rect,dot,line,path,txt,place,repeat,tap,drag,grip,chip,tree,person,card};}';
const seen=new Set(),samples=new Map();
function capture(id,title,model,prompt,ctrl,check,draw){
  assert(!seen.has(id),id);seen.add(id);count++;
  if(!samples.has(model))samples.set(model,(...args)=>draw(args,true));
  const row=[];
  for(const c of ctrl)assert(c.labels?c.labels[c.start]!=null:c.start>=c.min&&c.start<=c.max,title+JSON.stringify(c));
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
        for(const m of svg.matchAll(/font-size="([^"]+)"/g))if(Number(m[1])<10.2)small.add(model+' '+title+' '+(+m[1]).toFixed(1));
        total++;
      }
      return;
    }
    const c=ctrl[i],options=c.labels?c.labels.map((_,j)=>j):Array.from({length:(c.max-c.min)/c.step+1},(_,j)=>c.min+j*c.step);
    const vals=(options.length>6?[options[0],c.start,options.at(-1)]:options);for(const value of vals){row[i]=value;recur(i+1)}
  };
  recur(0);
}
const small=new Set();
vm.runInNewContext(source+file('handoff/R856/optics.js'),{capture});

assert.deepEqual([...small],[]);
assert.equal(count,130);
const sample=(key,...values)=>samples.get('optics-'+key)(...values)[1];
assert.match(sample('image',12,6,2,0),/倒立等大实像，像距 12 cm/);
assert.match(sample('image',9,6,2,0),/像距 18 cm，像高约 4 cm/);
assert.match(sample('image',6,6,2,0),/无有限像距/);
assert.match(sample('image',4,6,2,0),/正立放大虚像，虚像在镜前 12 cm/);
assert.match(sample('bend',0,1,1,0),/折射 0°/);
assert.match(sample('bend',45,0,1,0),/折射 32°/);
assert.match(sample('bend',45,0,1,1),/入射 32°.*折射 45°/);
assert.match(sample('bend',60,1,0,0),/全反射/);
assert.match(sample('reflected',6,2,0,7,2),/间隔 16 格.*移动 4 格/);
assert.match(sample('turn',30,12,0,0,0),/均为 42°/);
assert.match(sample('shadow',6,3,6),/影长约 6 格/);
assert.match(sample('pinhole',6,12,0,0),/像高约 8.4 格/);
console.log('R856 optics',count,'tasks,',total,'rendered states');
