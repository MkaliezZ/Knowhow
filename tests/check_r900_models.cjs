// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['dialogue','wave','solids','records','topics'].map(f=>own('handoff/R900/'+f+'.js')).join('\n')+'\n;[dialogue900Labs,wave900Labs,solids900Labs,labs900];',ctx);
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
example('math.cylinder-net-surface',[0,0,0],/相距约 24 cm.*筒高 10 cm，底面周长 24 cm/);
example('math.cylinder-net-surface',[50,0,45],/相距约 15\.28 cm.*240 cm²/);
example('math.pep6b-rolling-edge',[100,0,35],/蓝边已经重合.*筒高 10 cm，底面周长 24 cm/);
example('math.bnu-seven-upper-equal',[100,1,-35],/蓝边已经重合.*筒高 24 cm，底面周长 10 cm/);
example('math.bnu-eight-upper-turns',[2,50,-60],/已走 1 圈.*6 cm，上升 2\.5 cm.*6\.5 cm.*= 13 cm/);
example('math.bnu-eight-upper-turns',[3,100,0],/18 cm，上升 5 cm.*18\.68 cm/);
example('math.jj4a-pa-fan-lines',[4,64,1,1],/4 个三角形.*5 边形.*9 − 3 = 6/);
example('math.jj4a-pa-polygon-sum',[4,82,3,0],/5 个三角形.*900°/);
example('math.derive-quadrilateral-angle-sum-by-accounting-for-partition-angles',[1,72,1,1],/2 个三角形.*360°/);
example('math.bnu-seven-upper-pieces',[6,100,9,1],/7 个三角形.*6 \+ 1 = 7/);
example('labor.r900.003',[64,26],/间隙大于上果直径/);
example('labor.r900.018',[9,240,0],/奇数个交叉点.*最后和最初同样/);
example('labor.r900.021',[6,3,1],/找回的 17 元.*实际收入 3 元/);
example('labor.r900.023',[1,300,90],/成品 240 克.*2 整份，余 60 克/);
example('labor.r900.026',[15,9,18],/最大直径 15 厘米.*余量为 3 厘米/);
example('labor.r900.036',[22,6,1],/至少要宽 24 厘米.*少 4 厘米/);
example('labor.r900.041',[600,40,1],/甲每千克用 30 升，乙约 15 升/);
example('labor.r900.045',[9.4,0.4,0.2],/净宽 8\.8 毫米.*10\.6 毫米/);
example('labor.r900.048',[31,12,4],/末场 7 人.*60 分钟.*8 分钟/);
example('english.compare-building-proposals-by-use-and-site-constraints',[0,0,1,1,6],/A fits the width/);
example('english.yilin-seven-upper-distinct-budget-compare',[0,0,1,1,120],/B spends more/);
example('english.read-learning-tool-instruction',[2,0,1,80],/Use the ruler/);
example('physics.circuit-parallel-voltage',[4,1,25,1],/乙 25 Ω、0\.16 A，干路 0\.36 A/);
example('physics.suke9-upper-parallel-account',[6,25,2,1],/干路 0\.44 A.*440 mA/);
example('physics.suke9-upper-control-review',[20,45,0],/1\.85 V，乙 4\.15 V/);
example('physics.suke9-lower-controls',[80,1.5,20,0,1],/1800 J.*3600 J/);
example('math.cone-net-fan-arc-matches-base-circumference',[3,4,58,0,0],/299\.52°.*6π cm.*216°/);
example('math.derive-cone-slant-height-and-axial-section-area-from-radius-and-height',[8,6,100,0,2],/16π cm.*面积 48 cm².*10 cm/);
example('math.infer-a-cone-net-angle-from-the-base-to-slant-radius-ratio',[3,0,0,0],/9 cm.*6π cm.*120°/);
example('math.rotating-board-gap',[270,0,1],/3 cm.*14\.14 cm.*6 cm 的直径/);
example('math.compare-solids-formed-by-revolving-a-right-triangle-around-its-different-sides',[360,1,1],/距离始终为 8 cm.*高 6 cm/);
example('math.cone-volume-equal-base-height-third-cylinder',[2,50,1],/79\.37%.*共 30 cm³.*60 cm³/);
example('math.cylinder-cut-parallel-to-base-surface-change',[6,6,24],/距底 6 cm.*36π = 72π cm²/);
example('math.unfold-only-the-exposed-surfaces-of-two-joined-cones',[2,0,0],/2\.4 cm.*4\.8π cm/);
example('science.r879.083',[12,3,25],/7\.2 度.*2\.7 度/);
example('science.r882.069',[8,6,1],/总利用率 48%/);
example('physics.sk8u-wave-scales',[66,6,25,1],/甲 200 Hz.*240 Hz.*乙更高/);
example('physics.jiaoke8-upper-micro',[25,15,1],/25 × 15 = 375 倍/);
example('science.r864.059',[5,56],/物高 56，倒像高 70/);
example('physics.celsius-zero-crossing',[-7,16,0,0],/相差 23 ℃/);
example('physics.identify-the-density-maximum-in-water-cooling-data',[4,1,0],/4 ℃.*密度最大/);
example('science.r879.023',[4,0,1],/示数 14 g，比实际多 4 g/);
example('science.r879.025',[60,1,1],/杯 50 g.*110 g.*60 g/);

// The radius of the bent sheet is not generally the base radius of the finished cone.
const bend=vm.runInNewContext(script+own('handoff/R900/solids.js')
  .replace('  return labs;','  return conicSection;')+';solids900Labs');
let checked=0;
for(let r=1;r<=9;r++)for(let h=1;h<=14;h++){
  const l=Math.hypot(r,h);
  let prior=0;
  for(let p=0;p<=100;p+=2){
    const {alpha,beta,radius,height}=bend(r,l,p);
    assert(Math.abs(alpha*l-2*Math.PI*r)<1e-9);
    assert(Math.abs(beta*radius-2*Math.PI*r)<1e-9);
    assert(Math.abs(Math.hypot(radius,height)-l)<1e-9);
    assert(height>=prior);
    if(p===0)assert.equal(height,0);
    if(p===100)assert(Math.abs(height-h)<1e-9);
    prior=height;checked++;
  }
}
console.log('Cone developments',checked);
example('physics.calibrate-a-steelyard-with-zero-and-known-loads',[4,1,1],/逆时针 10、顺时针 8 N·格，左端下沉/);
example('physics.eight-lower-check-rotation-signs-when-two-forces-share-a-side',[3,1,1],/逆时针 12、顺时针 12 N·格，平衡/);
example('physics.suke9-upper-forearm-joint',[8,4,1],/所需拉力 15 N.*120 N·cm/);
example('physics.compare-full-immersion-buoyancy-by-fluid-to-solid-density-ratios-at-equal-weight',[1,2,0],/浮力 4\.8 N，示数 1\.2 N/);
example('physics.infer-an-unknown-liquid-density-from-a-fully-immersed-reference-probe',[7,0],/乙浮力 3 N.*0\.75 g/);
example('physics.distinguish-fluid-bottom-pressure-from-the-container-load-on-its-support',[5,3,1],/底部表压 5 kPa.*桌面 18 kPa/);
example('physics.read-two-sided-membrane-pressure-and-find-a-null-height-ratio',[6,5,2,1],/左减右 0 kPa。等压/);
example('physics.size-two-bearing-strips-from-a-pressure-limit-and-check-load-sharing',[6,1,1],/66\.67、右 33\.33 kPa。至少宽 8 cm/);
example('science.r879.026',[3,4,1,1],/触底后两肩有隙/);
example('science.r879.067',[4,1,0],/质量 4 kg，重力约 6\.53 N/);
example('science.r862.028',[30,40,1],/直线距离约 50 km/);
example('science.r862.058',[2300,0,0],/约 4\.2 ℃.*12 ℃ 在 1000 m/);
example('science.r862.021',[38,0,1],/日环食/);
example('science.r862.021',[55,0,1],/日全食/);
example('science.r862.022',[10,20,1],/月全食/);
example('science.r862.022',[50,0,1],/月偏食/);
example('science.r879.062',[5,1,0],/实际第 9 秒，乙早/);
example('science.r862.011',[4,1,0,0],/模拟速度 280/);
