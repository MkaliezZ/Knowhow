// Run the bundled drawing functions with every discrete control combination.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['itplus','sportmore','mechanics','expand'].map(f=>own('handoff/R858/'+f+'.js')).join('\n')+'\n;[itPlusLabs,sportMoreLabs,mechanicsLabs,expandLabs];',ctx);
let total=0;

for(const g of group){
 let states=0;
 for(const [id,entry] of Object.entries(g)){
 const {title,model,controls,view}=entry;
 let variants=[[]];
 for(const s of controls)variants=variants.flatMap(v=>Array.from({length:s.labels?s.labels.length:Math.round((s.max-s.min)/s.step)+1},(_,i)=>v.concat(s.labels?i:s.min+s.step*i)));
 const scenes=new Set();
 for(const v of variants)for(const k of [false,true]){
   const [svg,a,b]=view(v,k);
   assert(svg&&a&&b&&typeof b==='string',id);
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


const [,sport,mech]=group;
const get=(type,n,v)=>Object.values(mech).find(e=>e.model==='mech-'+type+'-'+n).view(v,true);
const buoy=(i,v)=>get('buoyancy',i,v);
const lever=(i,v)=>get('lever',i,v);
const head=(i,v)=>get('liquid',i,v);
const press=(i,v)=>get('stress',i,v);
assert.match(buoy(0,[0,1])[1],/拉力 8 N，浮力 0 N/);
assert.match(buoy(0,[4,1])[1],/拉力 4 N，浮力 4 N/);
assert.equal(buoy(10,[4,2])[1],buoy(10,[8,2])[1]);
assert.match(buoy(26,[4,1,1])[2],/漏接.*2 N/);
assert.match(buoy(1,[7,1])[0],/下沉/);
assert.match(buoy(5,[6,1])[0],/刚好浸没/);
assert.match(buoy(8,[12])[2],/＝2 N/);
assert.match(buoy(9,[7])[2],/0.75 g/);
assert.match(lever(0,[4,3])[0],/平衡/);
assert.match(lever(15,[4,3,1])[0],/左端下沉/);
assert.match(lever(20,[0])[2],/力矩为零/);
assert.match(lever(20,[30])[2],/4 N/);
assert.match(lever(20,[90])[2],/2 N/);
assert.match(head(7,[6,5,2])[0],/等压/);
assert.match(head(10,[1,1,1])[2],/4 格/);
assert.match(press(0,[4,4])[2],/10000 Pa/);
assert.match(press(2,[105,2])[0],/100 N/);
assert.match(press(2,[105,2])[0],/向外推/);
// Inspect the drawing too. The green endpoint must lie on the actual applied
// force line, and the radius to it must be perpendicular to that line.
for(let angle=0;angle<=90;angle++){
 const svg=lever(20,[angle])[0];
 const at=svg.match(/translate\(228 121\) rotate\(([-.0-9e+]+)\)/);
 const foot=svg.match(/<circle cx="([^"]+)" cy="([^"]+)" r="4" fill="#006e61"/);
 assert(at&&foot,angle);
 const theta=Number(at[1])*Math.PI/180,dx=Math.cos(theta),dy=Math.sin(theta);
 const px=+foot[1],py=+foot[2];
 assert(Math.abs((px-228)*dy-(py-121)*dx)<1e-7,angle);
 assert(Math.abs((px-48)*dx+(py-121)*dy)<1e-7,angle);
 assert(Math.abs(Math.hypot(px-48,py-121)-180*Math.sin(angle*Math.PI/180))<1e-7,angle);
}
