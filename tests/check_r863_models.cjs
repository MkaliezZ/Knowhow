// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['chemistry','maths','reading','discovery','topics'].map(f=>own('handoff/R863/'+f+'.js')).join('\n')+'\n;[chemistry863Labs,maths863Labs,reading863Labs,discovery863Labs,labs863];',ctx);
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

// Check the meaning of representative controls in addition to SVG validity.
const read=(id,...a)=>group.find(g=>g[id])[id].view(a,true).slice(1).join(' ');
assert.match(read('chemistry.beijing9-lower-paired-axis',2,0),/26 ℃.*pH 7.*可以配对/);
assert.match(read('chemistry.beijing9-lower-paired-axis',2,1),/第 3 分钟 pH 8.*错开/);
assert.match(read('chemistry.beijing9-lower-baking',1,2),/Na 2、H 2、C 2、O 6/);
assert.match(read('math.perimeter-boundary',4),/26厘米/);
assert.match(read('math.tangram-area-not-pieces',1),/4÷16＝1\/4/);
assert.match(read('science.simple-circuit-closed',0,0),/没有持续电流/);
assert.match(read('science.motor-structure-and-speed',1,0,4),/累计 200°/);
assert.match(read('science.motor-structure-and-speed',1,2,4),/累计 0°/);
assert.match(read('science.pulley-systems-and-force',3,22,60),/66 cm.*13.2 J/);
assert.match(read('science.r863.021',4),/密度最大/);
assert.match(read('science.r863.025',20),/已熔化 100%/);

// Every clue must admit exactly one successful pairing. Swapping twice must
// restore the diagram. The hint changes emphasis, never the correct answer.
for(const [id,e] of Object.entries(group[2])){
  const hits=v=>/^(配对成立|两项都符合|这句能接上)/.test(e.view(v,true)[2]);
  for(let i=0;i<2;i++){
    if(e.model.startsWith('read863-0-')){
      const ok=[0,1].flatMap(j=>[0,1].map(k=>hits([i,j,k])));
      assert.equal(ok.filter(Boolean).length,1,id);
    }else if(e.model.startsWith('read863-3-')){
      assert.notEqual(hits([0,i]),hits([1,i]),id);
      assert.equal(hits([0,0]),hits([0,1]),id);
    }else{
      assert.notEqual(hits([i,0,0]),hits([i,1,0]),id);
      assert.notEqual(hits([0,0,0]),hits([1,0,0]),id);
      assert.equal(hits([i,0,0]),hits([i,0,1]),id);
    }
  }
}
