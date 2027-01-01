// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['geography','evidence','variants','topics'].map(f=>own('handoff/R881/'+f+'.js')).join('\n')+'\n;[geography881Labs,evidence881Labs,variants881Labs,labs881,restored881Labs];',ctx);
assert.equal(Object.keys(group[4]).length,4);
for(const id of Object.keys(group[4]))assert(Object.hasOwn(group[1],id));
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

// Independent checks on geometry, chronology and the output of linked controls.
const read=(index,id)=>v=>group[index][id].view(v,true).slice(1).join(' ');
const river=read(0,'geography.river-section-shape');
for(const depth of [0,.25,1.25,2,3.5,6])for(const width of [2,4,8,12])for(const parts of [0,1]){
 const value=river([depth,width,parts]);
 const area=Number(value.match(/过水面积 ([\d.]+) m²/)[1]);
 assert(Math.abs(area-(width+depth)*depth)<.00051,value);
}
assert.match(read(0,'geography.pep-seven-upper-orbital-control')([100,0]),/纬度约 -4°/);
assert.match(read(0,'geography.loess-landforms')([5,1]),/平顶 0 格/);
assert.match(read(1,'science.r835.088')([2,1]),/第 2 区。放大后/);
const cave=read(1,'chemistry.cave-deposit-position');
assert.match(cave([100,0]),/上下两端已经相接/);
for(const k of [1,2])assert(!cave([100,k]).includes('上下两端已经相接'));
const variants=group[2];
const variant=key=>read(2,Object.keys(variants).find(x=>x.startsWith(key)));
const power=variant('science.distinguish-useful-power');
const motor=variant('science.motor-output-motion');
const lamp=variant('science.electric-lamp-energy');
for(let t=2;t<=12;t++)for(let w=240;w<=480;w+=20){
 const s=power([t,w,3]);
 assert(s.includes('有用功率 '+Math.round(2400/t)/10+' W'));
 assert(s.includes('机械效率 '+Math.round(240000/w)/10+'%'));
}
for(let t=0;t<=10;t++)for(const on of [0,1])for(const free of [0,1]){
 const s=motor([on,free,t]);
 assert(s.includes('电机轴累计转动 '+48*on*t+'°，输出轴累计转动 '+48*on*t*(1-free)+'°'));
}
for(const [i,pct] of [5,20,35].entries())for(const w of [20,40,60,80,100])
 assert(lamp([i,w]).includes(w*pct/100+' J 加 '+w*(100-pct)/100+' J 等于 '+w+' J'));
for(const key of ['history.read-a-shared-year','history.sixteenth-congress','history.year-overlap']){
 const output=variant(key);
 for(const k of [0,1]){
   assert(output([0,k]).includes('先后待查'));
   assert.equal(output([1,k]).includes('先后待查'),key.includes('sixteenth'));
   assert(output([2,k]).includes(key.includes('sixteenth')?'在会期内':key.includes('shared')?'英国脱欧公投在前':'德国总理任命在前'));
 }
}
const gland=variant('biology.bnu-seven-lower-folio-83');
assert.match(gland([0,1,5]),/从汗孔到达体表/);
assert.match(gland([1,1,5]),/沿毛囊到达体表/);
assert.match(variant('english.digraph')([3,1]),/ð/);
assert.match(variant('english.listen-to-chores')([3,1]),/6:30/);
assert.match(variant('english.irregular-verb')([2,0]),/Jo has written a note/);
assert.match(variant('arts.construct-cylinder')([30,1]),/短长轴比约为 0.5/);
assert.match(variant('arts.register-layers')([0,0,1]),/十字重合/);
assert.match(variant('arts.register-layers')([2,0,1]),/两版错位/);
const it=key=>read(3,'it.r881.'+String(key).padStart(3,'0'));
assert.match(it(6)([0,0,1]),/两边都填上了黄色/);
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(const seq of [0,1]){
 const duration=(seq?a+b:Math.max(a,b))+2;
 assert(it(28)([a,b,seq]).includes('总用时 '+duration+' 格'));
}
