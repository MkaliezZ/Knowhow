// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['passage','explorer','records','recordlabs','topics'].map(f=>own('handoff/R894/'+f+'.js')).join('\n')+'\n;[passage894Labs,explorer894Labs,recordLabs894,labs894];',ctx);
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

// Check calculations and decisions independently of markup snapshots.
function example(id,values,pattern){
  const entry=group.find(g=>Object.hasOwn(g,id))[id];
  const [,observed,reason]=entry.view(values,true);
  assert.match(observed+' '+reason,pattern,id+' '+values);
}
example('physics.r894.record-01',[10,6,1],/相隔 20 厘米.*像高仍是 6 厘米/);
example('physics.r894.record-02',[2,10,0],/115\.38 km\/h.*65 分钟/);
example('physics.r894.record-03',[6,2,1],/像距约 6 cm.*等大的实像/);
example('physics.r894.record-04',[45,15,1],/45 mL、45 g.*1 g\/mL/);
example('physics.r894.record-05',[5,1,3],/上方小车速度 0 m\/s.*下方小车速度 3 m\/s/);
example('physics.r894.record-07',[0,-15,6],/配重向上，水桶下降.*6∶4/);
example('physics.r894.record-08',[3,4,1],/各做有用功 3 MJ.*两台相等/);
example('physics.r894.record-09',[1,6.2,0],/待测力 6\.2 N，示值 6\.4 N，零点偏差 0\.2 N/);
example('physics.r894.record-11',[3,1,1],/观测时间不同.*1、0、−1/);
example('physics.r894.record-12',[20,2,1],/乙共用 40 度.*与甲相同/);
example('english.pep-nine-upper-distinct-correction-effective-time',[1,0,1,6],/Sorry, I mean six/);
example('english.pep-three-upper-art-plan',[0,1,0,80],/boat.*blue.*黄色属于太阳/);
example('english.yilin-eight-upper-distinct-suggest-gerund',[0,2,1,100],/I suggest putting up a new sign/);
example('physics.isolate-the-point-of-application-by-matched-door-pushes',[0.8,6,30],/力臂 0\.4 m.*2\.4 N·m/);
example('physics.suke8-lower-static',[5,1],/上限 10 N.*静摩擦力大小 5 N/);
example('biology.bnu-seven-lower-folio-122',[20,1,1],/软骨.*20°.*减小摩擦/);
example('biology.bnu-seven-lower-folio-100',[2,0,60],/视网膜.*60%.*视神经/);
example('history.r894.004',[1,5,1],/超过通水上限 1 份.*其他通道分担 5 份/);
example('history.r894.014',[3,1],/3 号舱进水.*3、4 号舱/);
example('history.r894.015',[3,1],/支付 10 枚.*还差 30 枚/);
example('biology.cell-model-structure-position-check',[0,4,2,1,115],/叶肉.*叶绿体.*定位成功.*光合作用/);
example('biology.north-r358-nucleus-and-whole',[3,0,2,1,110],/动物细胞.*细胞核.*定位成功.*遗传信息/);
example('biology.north-r358-wall-and-membrane',[3,4,2,1,120],/动物细胞.*未画.*没有细胞壁和叶绿体/);
example('biology.pep7u-count-per-daughter',[3,4,1,1],/左组 4 条.*每个 8 条/);
example('history.r894.028',[1,8,10],/换接共 35 分钟.*过桥共 28 分钟/);
example('history.r894.032',[4,1.5],/4 ÷ 1\.5 ≈ 2\.67.*尚未达到/);
example('history.r894.037',[3,2,3],/左 12，右 6/);
example('history.r894.043',[135,10,6],/135°.*6 格.*留 4 格/);
example('history.r894.052',[5,12],/税款 5 份.*运费 12 份.*增加1 份/);
example('history.r894.054',[2,3],/总量 10 份.*适用 8 份.*送达 5 份/);
