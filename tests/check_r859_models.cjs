// Run the bundled drawing functions with every discrete control combination.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['artsmore','timetable','learn','algebra'].map(f=>own('handoff/R859/'+f+'.js')).join('\n')+'\n;[artsMoreLabs,timetableLabs,learnLabs,algebraLabs];',ctx);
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


const [,english,practical,math]=group;
const scene=(key,values)=>Object.values(english).find(x=>x.model==='scene859-'+key).view(values,true);
assert.match(scene('date-3',[114])[0],/half past nine/);
assert.match(scene('date-31',[105])[0],/a quarter to nine/);
assert.match(scene('date-11',[4,0])[0],/Mon<.*日期相符/);
assert.match(scene('date-27',[29,1])[0],/invalid/);
assert.match(scene('date-37',[144])[0],/noon/);
assert.match(scene('week-12',[15,1])[1],/Just in time/);
assert.match(scene('week-12',[20,1])[1],/5 minutes late/);
assert.match(scene('week-16',[11])[0],/Available/);
assert.match(scene('week-16',[12])[0],/Busy/);
assert.match(scene('place-16',[0,0])[1],/in front/);
assert.match(scene('place-16',[0,1])[1],/behind/);
assert.match(math['math.bnu-four-lower-both-sides'].view([14,0],true)[1],/平衡/);
assert.equal(Object.keys(practical).length,36);
const raw=JSON.parse(own('content/subjects/math.json')).questions.find(row=>row.id==='math.recognize-a-quadratic-equation-after-collecting-terms.q1');
assert.equal(raw.options[raw.correct],'4x²−3x=7');
assert.equal(raw.feedback,own('handoff/R859/quadratic.txt').trim());
for(const f of ['content/concepts.json','content/practice/grade-concepts.json'])assert(own(f).includes(raw.feedback),f);
