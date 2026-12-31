// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['atlas','maths','reading','topics'].map(f=>own('handoff/R869/'+f+'.js')).join('\n')+'\n;[atlas869Labs,maths869Labs,reading869Labs,labs869];',ctx);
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


// Verify conservation, weighted mixing and counting independently of the artwork.
const [geog,math,english,it]=group;
function read(scene,...v){return scene.view(v,true).slice(1).join(' ')}
const byName=name=>{const entry=Object.values(english).find(e=>e.model==='read869-'+name);assert(entry,name);return entry};
for(let supply=1;supply<=10;supply++)for(let capacity=1;capacity<=10;capacity++)for(let draw=0;draw<=4;draw++){
 const line=read(geog['geography.energy-flow'],supply,capacity,draw);
 const sent=Math.min(supply,capacity),stop=Math.min(sent,draw);
 assert(line.includes('发出 '+sent+' 份')&&line.includes('分走 '+stop+' 份')&&line.includes('终点收到 '+(sent-stop)+' 份'),line);
}
for(let a=0;a<=10;a++)for(let b=0;b<=10;b++){
 const line=read(geog['geography.tributary-restoration'],a,b,2);
 assert(line.includes('= '+((6*a+4*b)/10)+' 格'),line);
}
for(let n=1;n<=8;n++){
 const sticks=read(math['math.bnu-four-lower-border-repeat'],n);
 assert(sticks.includes((3*n+1)+' 根'),sticks);
 const triangles=read(math['math.bnu-seven-upper-steps'],n);
 assert(triangles.includes('＝'+(2+2*n)+'。'),triangles);
}
for(let n=2;n<=7;n++)assert(read(it['it.r869.062'],n).includes((n*(n+1)/2)+' 枚'));
assert.match(read(it['it.r869.054'],3,0),/105/);
assert.match(read(it['it.r869.054'],3,1),/74/);
assert.match(read(byName('74-13'),4,1,1),/延伸至此/);
assert.match(read(byName('74-13'),4,0,1),/已过图示终点/);
assert.match(read(byName('76-0'),1,4,0),/a sale was held by us/);
assert.match(read(byName('76-0'),0,0,0),/we held a sale/);
assert.match(read(byName('78-1'),1,1,1),/three 和 thin/);
assert.match(read(byName('81-7'),2,0,0),/没说/);
assert.match(read(byName('84-8'),11,0,1),/^11th/);
assert.match(read(byName('85-10'),0,0,0),/Lee watches TV/);
assert.match(read(byName('85-10'),0,2,0),/Does Lee watch TV/);
assert.match(read(byName('86-0'),3,0,0),/看书、铃响/);
assert.match(read(byName('87-7'),0,1,0),/找到了 Mae/);
assert.match(read(byName('87-0'),8,1,0),/找到了 Zoe/);
console.log('Transfer limits, river mixing, shapes, English evidence and counts checked.');
