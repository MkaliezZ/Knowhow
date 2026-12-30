// Run the bundled drawing functions with every discrete control combination.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['artsplus','sportplus','laborplus','primarymore'].map(f=>own('handoff/R857/'+f+'.js')).join('\n')+'\n;[artsPlusLabs,sportPlusLabs,laborPlusLabs,primaryMoreLabs];',ctx);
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

const lab=(bank,key)=>Object.values(bank).find(v=>v.model===key);
const [,sport,labor,primary]=group;
const reply=(key,v)=>lab(labor,'labor-'+key).view(v,true)[2];
assert.match(reply('batch',[10,0]),/都能对上/);
assert.match(reply('batch',[10,1]),/批号不同/);
assert.match(reply('axle',[3,1]),/允许轴穿过/);
assert.match(reply('axle',[3,0]),/轴比右孔粗/);
assert.match(reply('cost',[4,0]),/同样快/);
assert.match(reply('cost',[6,1]),/同样快/);
assert.match(reply('rates',[30,1]),/两段相同/);
assert.match(reply('rates',[40,1]),/低于/);
assert.match(reply('weave',[0,1,0,1]),/一致/);
assert.match(reply('remnant',[1]),/可另用/);
assert.match(reply('schedule',[3,6]),/赶上/);
assert.match(reply('reach',[7,0]),/至少要 8 格/);
assert.match(lab(sport,'sp-pass-window').view([0],false)[1],/分开/);
assert.match(lab(sport,'sp-pass-window').view([-4],false)[1],/穿过/);
assert.match(lab(primary,'least-common-partition').view([0,12],true)[2],/最小公分母/);
assert.match(lab(primary,'relief-print-reflection').view([1,0],true)[2],/符合目标/);
