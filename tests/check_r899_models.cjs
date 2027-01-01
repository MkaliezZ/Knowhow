// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['meaning','motion','records','topics'].map(f=>own('handoff/R899/'+f+'.js')).join('\n')+'\n;[meaning899Labs,motion899Labs,labs899];',ctx);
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
example('english.beijing-five-lower-combine-every-day-except-with-a-tuesday-to-sunday-sign',[1,2,2,1],/Mon 10 am → Closed .*Tue 10 am → Open/);
example('english.read-shopping-offers-with-eligibility-and-final-payment',[0,2,2,60],/60 ÷ 2 = 30/);
example('english.beijing-three-upper-keep-the-corrected-travel-count',[1,1,1,50],/50 people.*五行每行十人/);
example('english.distinguish-weather-readings-from-forecasts-and-design-uses-in-a-summary',[2,0,2,20],/20 dm = 2 m/);
example('english.sh8-heritage-repair-one-unsupported-detail-in-an-otherwise-accurate-art-record',[3,0,2,2],/作者不详/);
example('pe.r899.003',[7,180,4],/平均速率相同，平均转速更大/);
example('physics.choose-a-length-unit-for-the-scale-and-convert-before-comparing',[15,20,0,0],/0\.00002 km.*750000 倍/);
example('physics.compare-microscopic-and-astronomical-scales-after-unit-conversion',[80,0.5,0,1],/500 nm.*6\.25 倍/);
example('science.read-temperature-scale',[7,1,1],/0\.5 ℃.*14 格.*17 ℃/);
example('science.r835.003',[4,1,1],/增加 15 份.*累计 90 份/);
example('physics.compare-motor-model-performance-by-repeatable-motion',[9,1,6,1],/9 次有 9 次至少 6 转.*100%/);
example('physics.motion-sound-light',[6,1,1,2],/6 秒.*12 m.*铃铛振动/);
example('pe.r899.017',[3,1],/共 12 人次.*覆盖 9 人/);
example('science.r835.101',[1,1,0,0],/公共段断路.*甲电流 0 A/);
example('science.r835.030',[170,-160,0],/170°E.*160°W.*经度差 30°/);
example('physics.suke8-lower-thermal',[8,2,1],/背面升温 4\.8℃/);
example('pe.r899.027',[34,0],/34 格.*16 格/);
example('pe.r899.030',[15,17],/领先 2 秒.*快 1 秒/);
example('science.r835-old.021',[1,1,0],/壤土暂留 10 格/);
example('science.r843.004',[3,700,5],/起伏 816 米.*790 米/);
example('science.shadow-observation',[40,2,1],/水平影长约 2\.38 格/);
example('chemistry.beijing9-lower-trace',[9,1],/12 g.*9 g.*Mg 21 g/);
example('chemistry.distinguish-constituent-particles-from-elements-in-material-diagrams',[2,1,1],/钠离子与氯离子数比为 1∶1/);
example('pe.r899.043',[5,2],/5 次心搏各对应一次动脉搏动/);
example('chemistry.r835.007',[6,9,1,0],/已配 6 对.*OH⁻ 3 份/);
example('science.read-mass-ratios-from-balanced-formulas',[2,32,1],/氧气合计 64 份/);
example('biology.co2-plants',[12,4,1,1],/氧气净流出 8 份/);
example('biology.harvest-organ-task',[1,1,1.3],/块茎属于茎.*芽眼.*1\.3 倍/);
example('physics.jiaoke8-upper-unit-table',[12,1,1],/0\.001728 m³.*单层有 144 小格/);
example('physics.motion-sound-light',[5,1,1,2],/离起点 10 m.*光路层/);
example('biology.north-r358-rings',[5,9,0],/5 个整轮，10 条深浅带.*径向加粗 45 格/);
example('biology.north-r358-root-rate',[8,1],/增加 8、16 毫米/);
example('science.fruit-origin-follow-flower-part',[1,1,67],/追踪胚珠，对应发育中种子/);
example('science.r835.022',[6,0,1],/遮挡 6 格.*直接受光宽度 18 格/);
example('biology.habitat-fragmentation-corridor-outcomes',[1,5,1],/已到对侧/);
example('biology.food-chain',[1,2,0,65],/蝗虫 → 蛙.*符合记录/);
example('biology.separate-moss-occupied-plot-frequency-from-moss-surface-cover',[7,3,1],/5\.25 格，占 43\.75%/);
example('biology.slope-restoration',[1,80,0,1],/雨量 80 格，径流 44 格，滞留 36 格/);
example('science.vital-capacity-record-interpreted',[42,3,1,1],/42 次 ÷ 3 分钟 = 14 次/);
example('science.r835.102',[3,0,0],/空间增大，气体进入气球/);
example('biology.bnu-seven-lower-folio-102',[12,1,1],/分母 40 人，比例 30%/);
