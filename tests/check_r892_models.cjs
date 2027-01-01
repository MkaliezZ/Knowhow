// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['lingua','inquiry','focus','topics'].map(f=>own('handoff/R892/'+f+'.js')).join('\n')+'\n;[lingua892Labs,inquiry892Labs,focus892Labs,labs892];',ctx);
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

// Independent reference cases for quantities, limits and opposing observations.
function expect(id,values,pattern){
  const entry=group.find(g=>Object.hasOwn(g,id))[id];
  const [,observed,reason]=entry.view(values,true);
  assert.match(observed+' '+reason,pattern,id+' '+values);
}
expect('english.beijing-three-lower-separate-weather-answers-and-advice',[0,1,0,0],/It's raining/);
expect('english.beijing-three-lower-separate-weather-answers-and-advice',[1,0,1,1],/Take an umbrella/);
expect('science.plant-animal-cell-structure-and-model',[1,3,1,2,1],/另一种样本.*右窗看核内/);
expect('biology.venous-valves-flow-and-backflow',[1,0,6],/瓣叶合拢，阻碍倒流/);
expect('biology.venous-valves-flow-and-backflow',[1,1,6],/已移除瓣膜/);
expect('physics.suke9-upper-table-ohms',[4.2,6,15,0,0,2.1],/甲 0\.7 A，乙 0\.28 A.*2\.1 V、0\.35 A/);
expect('physics.suke9-upper-table-ohms',[4.2,6,15,0,1,2.1],/甲 0 A，乙 0 A.*不能/);
expect('physics.suke9-lower-pair-ui',[4,0.45,0],/1\.8 W/);
expect('science.pulley-systems-and-force',[3,16,60,1],/20 N.*48 cm.*9\.6 J/);
expect('chemistry.beijing9-lower-saltpond',[50,20,20,2],/母液 68 g.*固体 2 g.*新增晶体 7\.2 g.*又溶 7\.2 g/);
expect('chemistry.solubility-limit',[50,20,40,1],/溶液质量 70 g.*刚好饱和.*未溶 0 g/);
expect('chemistry.solubility-limit',[50,25,40,1],/溶液质量 70 g.*未溶 5 g/);
for(const [lens,diameter,n] of [[0,224,37],[1,112,9],[2,56,1]]){
  expect('biology.microscope-field',[1,lens,0,1],new RegExp('直径 '+diameter+' μm。中心在视野内 '+n+' 个'));
}
expect('biology.microscope-field',[1,2,2,1],/红框中心已出界/);
expect('math.optimize-a-three-sided-enclosure-with-an-additional-width-limit',[7,1],/超出场地.*98 m².*最大面积 96 m²/);
expect('math.use-the-difference-of-two-rectangle-areas-to-explain-the-midpoint-maximum',[4,0],/多 16 平方米/);
expect('math.r885.040',[48,3,4],/96 ÷ 3 ＝ 32/);
expect('it.r861b.003',[9,1],/共 90 格.*45 格/);
expect('civics.turn-a-big-curiosity-into-a-question-that-one-classroom-record-can-answer',[2,1],/26 格.*最短/);
expect('physics.r892.003',[2,6,0],/16 米.*每秒 4 米/);
expect('physics.r892.003',[2,6,1],/12 米.*每秒 3 米/);
expect('physics.r892.018',[2,1],/0\.2 牛.*2\.2 牛.*读数差为 2 牛/);
expect('physics.r892.024',[4,60],/压差 40 千帕支持 4 米/);
expect('physics.r892.028',[120,1.6],/下沉.*1\.2 牛.*0\.6 牛/);
expect('physics.r892.033',[4,400],/160 牛.*240 牛/);
