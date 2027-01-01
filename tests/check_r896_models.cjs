// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['source','horizon','records','recordlabs','topics'].map(f=>own('handoff/R896/'+f+'.js')).join('\n')+'\n;[source896Labs,horizon896Labs,recordLabs896,labs896];',ctx);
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
   for(const dim of svg.matchAll(/\s(?:r|rx|ry|width|height|x|y|cx|cy|x1|x2|y1|y2|stroke-width|font-size)="([^"]+)"/g)){
     assert(/^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?%?$/i.test(dim[1]),id+' '+v+' '+dim[0]);
   }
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

// Check calculations and decisions independently of markup snapshots.
function example(id,values,pattern){
  const entry=group.find(g=>Object.hasOwn(g,id))[id];
  const [,observed,reason]=entry.view(values,true);
  assert.match(observed+' '+reason,pattern,id+' '+values);
}
example('biology.r896.record-03',[2,7],/共同层级为属.*看到种.*已经分组/);
example('biology.r896.record-33',[25,15,1],/24%.*40%/);
example('biology.r896.record-37',[1,2],/鸟.*受精位置为体内/);
example('english.read-overlapping-wildlife-threat-counts-with-a-dated-source',[0,1,1,3],/two risk tags[\s\S]*3 birds/);
example('english.yilin-eight-upper-distinct-fraction-whole',[0,1,0,20],/Water makes up 20%[\s\S]*其余 40%/);
example('biology.fish-gill-current-gas-exchange',[70,0,1],/氧气从水进入血液/);
example('biology.human-structure-model-flow-validation',[1,1,6],/瓣叶合拢/);
example('biology.allele-one-from-each-parent-trace',[0,1,2],/子代 Mm/);
example('science.r896.008',[8,2],/甲还剩 6 滴，乙还剩 3 滴/);
example('science.r896.011',[4,1],/中点向右移 0 格.*缩短 8 格/);
example('physics.eight-lower-track-equal-turns-but-different-rim-travel-with-a-wheel-and-axle',[270,7,0],/32\.987 cm.*9\.425 cm/);
example('physics.check-whether-a-fiber-bundle-preserves-the-order-of-image-points',[1,2,90],/原位对应 2 \/ 4/);
example('science.r896.023',[5,4,9,1],/最多能回到 4 格.*不足以越过/);
example('physics.measure-coin-diameter-and-circumference-with-contact-or-rolling',[2.5,1],/路程 7\.854 cm/);
example('physics.reason-about-flow-speed-and-pressure-under-comparable-conditions',[1.5,3,60],/3\.278 kPa.*0\.667 m\/s/);
example('physics.identify-the-water-vapour-route-in-a-diagram-with-distinct-source-and-collected-water',[30,75,90],/收集 22\.5 g，逸出 7\.5 g/);
example('chemistry.iodine-basis-interval',[400,0],/0\.4 kg.*7\.2 至 13\.2 mg/);
example('science.r896.031',[30,3],/坑底阴影长约 5\.2 格/);
example('science.r896.040',[4,3],/转 4 圈，沿轴前进 12 格/);
