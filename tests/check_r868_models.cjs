// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['other','maths','reading','topics'].map(f=>own('handoff/R868/'+f+'.js')).join('\n')+'\n;[other868Labs,maths868Labs,reading868Labs,labs868];',ctx);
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


// Check the quantities independently of layout.
const [supplements,math,english,practice]=group;
const read=(lab,...v)=>lab.view(v,true).slice(1).join(' ');
const byName=(bank,name)=>{const entry=Object.values(bank).find(e=>e.model==='read868-'+name);assert(entry,name);return entry};
for(const density of [800,1000,1150,1300]){
  for(const fraction of [25,50,75,100]){
    const expected=density*10*.002*fraction/100;
    const line=read(supplements['physics.buoyancy'],fraction,density);
    assert(line.includes('= '+Number(expected.toFixed(2))+' N'),line);
  }
}
assert.match(read(supplements['physics.displaced-volume'],50,20,60),/62 mL.*12 cm³/);
assert.match(read(supplements['physics.floating-load'],6,0,0),/90 kN.*9 m³/);
assert.match(read(supplements['physics.r835.005'],18,1,9),/甲 2 V，乙 4 V，合计 6 V/);
assert.match(read(supplements['chemistry.r835.007'],7,4,1),/4 对.*H⁺ 3 份，OH⁻ 0 份/);
assert.match(read(math['math.irregular-solid-volume-full-immersion-difference'],2),/92.*65.*27/);
assert.match(read(practice['practice.r868.001'],3,1),/纸片的 2 倍/);
assert.match(read(practice['practice.r868.002'],0,0),/连在一起/);
assert.doesNotMatch(read(practice['practice.r868.002'],5,0),/连在一起/);
assert.match(read(byName(english,'50-0'),2,2,1),/两处都对准/);
assert.doesNotMatch(read(byName(english,'50-0'),1,2,1),/两处都对准/);
assert.match(read(byName(english,'51-0'),1,1,2),/方向和内容一致/);
assert.match(read(byName(english,'52-23'),20,1,1),/时刻和回应相符/);
assert.match(read(byName(english,'53-1'),2,3,1),/三条都接好/);
assert.match(read(byName(english,'55-22'),25,1,1),/三十五分钟/);
