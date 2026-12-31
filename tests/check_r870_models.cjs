// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['history','maths','reading','topics'].map(f=>own('handoff/R870/'+f+'.js')).join('\n')+'\n;[history870Labs,maths870Labs,reading870Labs,labs870];',ctx);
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


// Cross-check the numbers and conclusions students see against independent examples.
const [history,math,english,it]=group;
function read(scene,...v){return scene.view(v,true).slice(1).join(' ')}
const byName=name=>{const entry=Object.values(english).find(e=>e.model==='read870-'+name);assert(entry,name);return entry};
for(let produced=5;produced<=20;produced++)for(let buyers=0;buyers<=20;buyers++){
 const line=read(history['history.production-purchase-gap'],produced,buyers,0);
 assert(line.includes('成交 '+Math.min(produced,buyers)+' 份。未售出 '+Math.max(0,produced-buyers)+' 份'),line);
}
const africa=history['history.africa-year-1960-independence-and-decolonization-sequences'];
assert.match(read(africa,1960,0),/当年 17 国/);
assert.match(read(africa,1960,1),/列有 18 国/);
assert.match(read(history['history.war-role'],1,1,1),/华工名册/);
for(let n=1;n<=8;n++){
 const line=read(math['math.bnu-four-lower-repeated-letter'],n);
 assert(line.includes('总数是 '+3*n+'。'),line);
}
for(let n=0;n<=12;n++){
 const area=read(math['math.wall-area-adjust-openings'],n);
 assert(area.includes('剩下 '+(60-n)+' 平方米'),area);
}
for(let cents=10;cents<=500;cents+=10){
 const price=read(math['math.decimal-price-comparison-pair'],cents/100);
 assert(price.includes('合计 '+((1360-cents)/100)+' 元'),price);
}
assert.match(read(byName('94-8'),6,1,1),/亮点数量正确。回答正确/);
assert.match(read(byName('95-3'),1,3,0),/找教室/);
assert.match(read(byName('96-10'),2,0,1),/Only Pia/);
assert.match(read(byName('97-5'),1,2,0),/查 Festivals/);
assert.match(read(byName('98-4'),3,1,1),/look forward to 后可接 seeing/);
assert.match(read(byName('99-7'),4,1,0),/判断正确/);
assert.match(read(it['it.r870.082'],4),/错误标签占了多数/);
assert.match(read(it['it.r870.092'],2,0),/横向变化 30 次/);
for(let errors=0;errors<=10;errors++)for(let category=0;category<=1;category++){
 const line=read(it['it.r870.102'],errors,category);
 assert(line.includes('正确 '+(27-errors)+' / 30'),line);
}
console.log('Sales, independence records, prices, wall area, English evidence and classification checked.');
