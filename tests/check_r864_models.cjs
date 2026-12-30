// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['biology','maths','reading','topics'].map(f=>own('handoff/R864/'+f+'.js')).join('\n')+'\n;[biology864Labs,maths864Labs,reading864Labs,labs864];',ctx);
let total=0;

for(const g of group){
 let states=0;
 for(const [id,entry] of Object.entries(g)){
 const {title,model,controls,view}=entry;
 const grid=controls.map(s=>s.labels?s.labels.map((_,i)=>i):Array.from({length:Math.round((s.max-s.min)/s.step)+1},(_,j)=>s.min+j*s.step));
 const sample=grid.reduce((n,u)=>n*u.length,1)>320;
 let variants=[[]];
 for(const [j,vals] of grid.entries()){
   const s=controls[j];
   assert(vals.some(x=>Math.abs(x-s.start)<1e-7),id+' start');
   const pick=(!sample||s.labels)?vals:[...new Set([vals[0],vals.at(-1),s.start,vals[Math.floor(vals.length/2)]])];
   variants=variants.flatMap(v=>pick.map(k=>v.concat(k)));
 }
 const scenes=new Set();
 for(const v of variants)for(const k of [false,true]){
   const [svg,a,b]=view(v,k);
   assert(!/ (?:x|y|width|height|r|rx|ry|cx|cy)="#/.test(svg),id);
   assert(svg&&a&&b&&typeof b==='string',id);
   assert(!/(?:width|height|r|rx|ry)="-\d/.test(svg),id+' '+v);
   assert(!/NaN|Infinity|undefined|<script|<image|<iframe|<foreignObject|onload=/.test(svg+a+b),id);
   for(const x of svg.matchAll(/data-tap="(\d+)" data-value="([^"]+)"/g)){
     const s=controls[+x[1]],val=+x[2];
     assert(s&&(s.labels?Number.isInteger(val)&&s.labels[val]:s.min<=val&&s.max>=val),id+' '+x[1]+' '+val);
   }
   for(const x of svg.matchAll(/data-control="(\d+)" data-unit="([^"]+)"/g)){
     assert(controls[+x[1]]?.step&&Number(x[2]),id);
   }
   scenes.add(svg);
   states++;
 }
 assert(scenes.size>1,id);
 }
 console.log(Object.keys(g).length,'models',states,'states');total+=states;
}
console.log('total states',total);

// Match the observations to classroom examples, in addition to drawing checks.
const result=(id,...values)=>group.find(g=>g[id])[id].view(values,true).slice(1).join(' ');
assert.match(result('biology.dominant-heterozygote',1,2,0,1),/同表现共 2 格/);
assert.match(result('biology.bird-ventilation-and-gas-exchange',1,1),/气体交换主要发生在肺/);
assert.match(result('biology.trace-the-central-vertebral-series-instead-of-counting-external-ridges',1,1,10),/10°.*脊椎骨/);
assert.match(result('biology.suke-r356-egg-shell-and-yolk',3,0),/胚盘/);
assert.match(result('biology.suke-r356-cocoon-and-pupa',1,1),/茧由丝形成/);
assert.match(result('biology.fossil-superposition-relative-timeline',0,0),/底层最早/);
for(const u of [0,1])for(const v of [0,1]){
  assert.equal(result('biology.evolution-tree-shared-node-versus-tip',0,u,v),result('biology.evolution-tree-shared-node-versus-tip',0,0,0));
}
assert.match(result('biology.food-web-multi-path-indirect-effects',1,1,2),/4 种生物.*2 条记录/);
assert.match(result('math.reflect-polygon-coordinates-across-x-or-y-axis',0),/新点 .-3, -5./);
assert.match(result('math.bnu-eight-lower-rotation',120),/120°.*240°/);
assert.match(result('math.predict-whether-a-cutout-opens-into-one-hole-or-a-reflected-pair',2),/互为镜像/);
assert.match(result('science.r864.019',3),/货物总是六箱.*水平/);

// The selected explanation must remain valid when a learner inspects a
// different clue. Either order works for truly simultaneous actions.
for(const [id,e] of Object.entries(group[2])){
  const answer=v=>/^(有依据|图注与结论都符合|关系和解释都符合|记录与摘要都符合|两条依据和结论都符合)/.test(e.view(v,true)[2]);
  const unit=e.model.split('-')[1];
  const bits=[0,1],list=bits.flatMap(a=>bits.flatMap(b=>bits.map(c=>[a,b,c])));
  if(unit==='13'||unit==='2'){
    const ok=list.filter(([i,j,k])=>answer([i+1,j,k]));
    assert.equal(ok.length,4,id);
    assert.equal(new Set(ok.map(a=>a[1])).size,1,id);
  }else if(unit==='15'){
    for(const n of bits)assert.equal(list.filter(v=>answer(v.concat(n))).length,1,id);
    for(const v of list)assert.equal(answer(v.concat(0)),answer(v.concat(1)),id);
  }else if(unit==='16'){
    const n=list.filter(answer).length;
    assert.equal(n,e.view([0,0,0],false)[1].includes(' ∥ ')?4:2,id);
  }else if(unit==='18'){
    assert.equal(list.filter(answer).length,2,id);
    for(const [a,b] of list)assert.equal(answer([a,b,0]),answer([a,b,1]),id);
  }else if(unit==='19'){
    const ok=list.filter(answer);
    assert.equal(ok.length,1,id);
    assert.equal(ok[0][0],ok[0][1],id);
  }else throw Error(id);
}
