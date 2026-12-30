// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['geoplus','englishmore','practicemore','numbers'].map(f=>own('handoff/R860/'+f+'.js')).join('\n')+'\n;[geoPlusLabs,englishMoreLabs,practiceMoreLabs,numbersLabs];',ctx);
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

const [geo,english,act,num]=group;
const shows=(bank,id,v)=>bank[id].view(v,true).slice(1).join(' ');
assert.match(shows(geo,'geography.read-an-axial-tilt-angle-by-distinguishing-plane-from-normal',[0,23.5]),/23\.5°.*66\.5°/);
assert.match(shows(geo,'geography.xiang8-upper-yellow-reach-dividers',[0,3]),/桃花峪.*渤海/);
assert.match(shows(geo,'geography.river-basin-divide',[2,1]),/东侧.*山脊/);
assert.match(shows(act,'practice.r860.036',[40,0]),/实际横移 40 格/);
assert.match(shows(act,'practice.r860.036',[40,1]),/实际横移 0 格/);
assert.match(shows(act,'practice.r860.062',[200,2,1]),/乙约 2\.5 升/);
assert.match(shows(num,'math.cancelled-hole-check',[3]),/分式无定义.*另一边为 6/);
assert.match(shows(num,'math.cutout-domain',[2.5]),/总面积 25.*面积为 75/);
assert.match(shows(num,'math.bnu-eight-lower-changes',[3]),/12＞6/);
assert.match(shows(english,'english.match-festival-actions-to-captions',[1,1]),/mooncakes.*符合这幅图/);
assert.match(shows(english,'english.kepu8-lower-coin-value-cents',[4,1]),/100¢ = \$1\.00/);
assert.match(shows(english,'english.read-celsius-and-fahrenheit-labels-in-english',[20,1]),/68°F/);

for(const [id,entry] of Object.entries(english)){
 const {model,controls,view}=entry;
 if(!model.startsWith('read860-event-')||controls.length!==3)continue;
 // Every scrambled story can be put in exactly one chronological order.
 const outcomes=[];
 for(const start of [0,1,2])for(const flip of [0,1]){
  const [svg,,feedback]=view([start,flip,0],true);
  if(feedback.startsWith('时间线完整'))outcomes.push(svg);
  assert.match(view([start,flip,1],false)[0],/返回我的时间线/,id);
 }
 assert.equal(outcomes.length,1,id);
}
