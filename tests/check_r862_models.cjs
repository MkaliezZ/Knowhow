// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['physical','geometry','plants','chem','topics'].map(f=>own('handoff/R862/'+f+'.js')).join('\n')+'\n;[physical862Labs,geometry862Labs,plantsLabs,chem862Labs,labs862];',ctx);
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

const [phys,geometry,plants,chem,science]=group;
const text=(bank,id,v)=>bank[id].view(v,true).slice(1).join(' ');
const bio=(k,v)=>Object.values(plants).find(x=>x.model==='flora862-'+k).view(v,true).slice(1).join(' ');
assert.match(text(chem,'chemistry.solubility-limit',[100,40,36]),/136 g.*26\.47%/);
assert.match(text(science,'science.r862.001',[1,0]),/21÷6378.*0\.33%/);
assert.match(text(science,'science.r862.025',[3,0]),/缩短 42/);
assert.match(bio('14-10',[1,0]),/子房壁发育成果皮/);
assert.match(bio('14-10',[2,0]),/胚珠发育成种子/);
assert.match(bio('26-4',[2,5]),/净流入/);
assert.match(bio('26-4',[6,5]),/净流出/);
assert.match(bio('26-4',[5,5]),/平衡/);
assert.match(bio('1-4',[3]),/132 克.*96 克/);
assert.match(bio('1-19',[25]),/直接受光 25 格/);
assert.match(bio('75-0',[70,50]),/-20 克/);
assert.match(bio('16-2',[1,1]),/乙新增 1 种/);
assert.match(bio('7-18',[12,1]),/25%.*25%/);
assert.match(bio('102-0',[2,60,0]),/径流 21 格/);
console.log('R862 reference examples verified');
