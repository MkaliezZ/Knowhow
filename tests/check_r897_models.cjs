// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['scenes','spectrum','records','recordlabs','topics'].map(f=>own('handoff/R897/'+f+'.js')).join('\n')+'\n;[scenes897Labs,spectrum897Labs,recordLabs897,labs897];',ctx);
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
example('science.r897.record-27',[3,11],/长度 8 cm/);
example('science.r897.record-38',[12,80],/单程约 40 ns，往返约 80 ns/);
example('science.r897.record-55',[7,1],/右轴读 90 mm/);
example('science.r897.record-56',[4,2],/水鸟为原来的 20%/);
example('english.earth-space-english-rotate-versus-orbit',[1,0,1,40],/It orbits the Sun/);
example('english.pep-seven-lower-distinct-quiet-quite',[1,1,1,0],/先 t 后 e/);
example('english.sflep-seven-upper-distinguish-the-final-gap-from-a-temperature-rise',[0,0,1,2],/25 − 20 = 5/);
example('science.separate-current-resistance-time-in-electric-heating',[.8,4,15,1],/38\.4 J.*153\.6 J/);
example('physics.locate-the-center-of-gravity-of-a-uniform-symmetric-body',[30,72],/55\.08%/);
example('physics.estimate-satellite-link-delay-from-the-complete-signal-path',[36000,36000,75],/总时间 0\.24 s/);
example('science.r897.017',[6,0],/本影内.*全食/);
example('science.r897.017',[6,7],/月影始终未经过/);
example('science.r897.036',[3,2],/27 个小球.*3 倍/);
example('science.r897.040',[8,2],/5 个.*2 次/);
example('science.junior-drawing-evidence-from-slide',[2,3,1,0],/气泡.*整列共 3 个/);
example('chemistry.beijing-nine-upper-bj-dissolve',[9,1,0],/8 个.*1 个.*9 个碳/);
example('chemistry.hujiao-nine-upper-folio-200',[17,1],/分度值 1 mL.*17 mL/);
example('science.r897.049',[3,35],/22 格光照.*乙达到下限/);
example('science.r897.050',[0,0],/4 种、3 条关系/);
example('science.r897.051',[4,1],/2 格.*6 格.*8 格/);
example('science.r897.056',[3,60],/截留 4\.2 份.*排出 2\.8 份/);
