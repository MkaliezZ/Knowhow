// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['physics','maths','human','topics','itextra'].map(f=>own('handoff/R861/'+f+'.js')).join('\n')+'\n;[physics861Labs,maths861Labs,humanLabs,topics861Labs,itExtra861Labs];',ctx);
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
   assert(svg&&a&&b&&typeof b==='string',id);
   assert(!/(?:width|height|r)="-\d/.test(svg),id+' '+v);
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

const [phys,math,human,it]=group;
const shows=(bank,id,v)=>bank[id].view(v,true).slice(1).join(' ');
const biology=(key,v)=>Object.values(human).find(e=>e.model==='body861-'+key).view(v,true).slice(1).join(' ');
assert.match(shows(phys,'physics.sound-reflection-delay',[0.4,65,0]),/88\.4 m/);
assert.match(shows(phys,'physics.suke9-upper-table-ohms',[3,6,15,0]),/0\.5 A.*0\.2 A.*6 Ω/);
assert.match(shows(math,'math.triangle-rigidity-under-fixed-side-lengths-and-diagonal-bracing',[90]),/9\.43/);
assert.match(biology('2-9',[25,0]),/6毫克/);
assert.match(biology('2-28',[3,1]),/200 克.*和甲相同/);
assert.match(biology('2-26',[0,0]),/未测定/);
assert.match(biology('2-26',[1,0]),/痕量/);
assert.match(biology('2-26',[2,0]),/零值/);
assert.match(biology('3-5',[3,0]),/肺部交换.*肺静脉/);
assert.match(biology('49-2',[0]),/胰液沿导管进入小肠/);
assert.match(biology('49-2',[1]),/激素经体液运输/);
assert.match(shows(it,'it.r861.040',[2,0]),/256.*256/);
console.log('R861 reference examples verified');
