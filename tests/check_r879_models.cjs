// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['math','chemistry','evidence','topics'].map(f=>own('handoff/R879/'+f+'.js')).join('\n')+'\n;[math879Labs,chemistry879Labs,evidence879Labs,labs879];',ctx);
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

// Independent checks of measurements, counterexamples and case boundaries.
const scale=v=>group[0]['math.bnu-seven-upper-measure'].view(v,true)[1];
const rays=v=>group[0]['math.adjacent-angle-add-subtract-check-inner-ray'].view(v,true)[1];
const tiles=v=>group[0]['math.bnu-four-lower-corner-pack'].view(v,true)[1];
const parallel=v=>group[0]['math.bnu-eight-upper-unique-parallel'].view(v,true)[1];
const foot=v=>group[0]['math.perpendicular-distance-from-point-to-line'].view(v,true)[1];
const square=v=>group[0]['math.certify-a-square-from-bisecting-equal-perpendicular-diagonals-and-test-missing-conditions'].view(v,true)[1];
const rhombus=v=>group[0]['math.construct-a-rhombus-from-two-full-diagonal-lengths-using-a-common-perpendicular-midpoint'].view(v,true)[1];
const triangle=v=>group[0]['math.enumerate-the-three-parallelogram-completions-for-unordered-noncollinear-points'].view(v,true)[1];
const center=v=>group[0]['math.use-the-sixty-degree-central-angle-in-a-rectangle'].view(v,true)[1];
const citrate=v=>group[1]['chemistry.beijing9-lower-citrate'].view(v,true)[1];
const ethanol=v=>group[1]['chemistry.ethanol-formula-hydrogen'].view(v,true)[1];
const level=v=>group[1]['chemistry.beijing-nine-upper-inventory-tags'].view(v,true)[1];
const scales=v=>group[1]['chemistry.hujiao-nine-upper-folio-197'].view(v,true)[1];
const carbon=v=>group[1]['chemistry.explain-carbon-neutrality-with-a-bounded-balance-of-emissions-and-removals'].view(v,true)[1];
const lattice=v=>group[1]['chemistry.separate-composition-structure-and-change-questions'].view(v,true)[1];
const rate=v=>group[1]['chemistry.beijing-nine-upper-demand-units'].view(v,true)[1];
const thickness=v=>group[1]['chemistry.compare-length-scales-after-converting-micrometers-and-nanometers'].view(v,true)[1];
const egg=v=>group[2]['science.oviparous-viviparous-and-egg-structure'].view(v,true)[1];
const gears=v=>group[2]['science.gear-mesh-direction-sequence'].view(v,true)[1];
const turn=v=>group[2]['science.gear-drive-speed-count-mesh'].view(v,true)[1];
const sun=v=>group[2]['science.solar-terms-and-seasonal-cycle'].view(v,true)[1];
const capacity=v=>group[2]['science.local-population-capacity-by-limiting-resource'].view(v,true)[1];
const integral=v=>group[2]['science.r853.008'].view(v,true)[1];
const atoms=v=>group[2]['science.rebuild-particle-groups-with-conserved-atoms'].view(v,true)[1];
const parachute=v=>group[2]['science.mars-environment-and-settlement-plan'].view(v,true)[1];
const library=v=>group[2]['practice.junior-responsibility'].view(v,true)[1];
const crowd=v=>group[2]['practice.junior-inquiry'].view(v,true)[1];
const survey=v=>group[2]['practice.inquiry-improvement'].view(v,true)[1];
const sign=v=>group[2]['practice.service-feedback'].view(v,true)[1];
const lid=v=>group[2]['practice.design-make'].view(v,true)[1];
const shelf=v=>group[2]['practice.career-context'].view(v,true)[1];
for(let angle=10;angle<=170;angle+=5)for(let side=0;side<2;side++)for(let ring=0;ring<2;ring++){
  const match=side!==ring,caption=scale([angle,side,ring]);
  assert(caption.includes('读 '+(match?angle:180-angle)+'°'),caption);
  assert.equal(caption.includes('零刻线正确'),match,caption);
}
assert.match(rays([130,100]),/外部.*30°/);
assert.match(tiles([5,1]),/360°.*一周/);
assert.match(parallel([0,6]),/候选重合/);
assert.match(foot([3,4]),/5 cm.*4 cm/);
for(let theta=45;theta<=135;theta+=5)for(let bd=8;bd<=16;bd++)for(let delta=0;delta<=2;delta++){
  const expect=delta?'不是平行四边形':bd===14?(theta===90?'正方形':'矩形'):(theta===90?'菱形':'平行四边形');
  const text=square([theta,bd,delta]);assert(text.endsWith(expect+'。'),text);
}
assert.match(rhombus([4,12,16]),/各边约 10 格/);
assert.match(triangle([2,1,1]),/三个不同位置/);
assert.match(center([60,5]),/AB ≈ 5.*AC = 2AB/);
for(let i=1;i<=4;i++)assert(citrate([i,2]).includes('氧原子有 '+(7*i)+' 个'));
for(let i=1;i<=5;i++)assert(ethanol([i,1]).includes('分别为 '+(6*i)+' 和 '+i+' 个'));
assert.match(level([16,0]),/偏大/);
assert.match(level([0,0]),/等高/);
assert.match(level([-16,0]),/偏小/);
for(let g=15;g<=30;g++)for(let k=0;k<2;k++){
  const delta=g-(20+5*k),caption=scales([g,k]);
  assert(caption.includes(delta===0?'两盘平衡':(delta>0?'样品':'砝码')+'重 '+Math.abs(delta)+' 克'),caption);
}
for(let i=0;i<=12;i++)assert(carbon([i,0]).includes('净排放 '+(9-i)+' 吨'),carbon([i,0]));
assert.match(lattice([19,1]),/层状排列.*四个不同方向/);
assert.match(rate([800,0]),/48 L\/h.*流量相同/);
assert.match(thickness([0.08,1]),/80 nm.*厚度匹配/);
assert.match(egg([88,3]),/胚盘/);
assert.match(gears([80,1,0]),/和输入轮相同/);
assert.match(gears([80,2,0]),/和输入轮相反/);
assert.match(turn([540,0,0]),/1620°.*4\.5 圈/);
assert.match(sun([6,55]),/17\.1 小时.*6\.9 小时/);
assert.match(capacity([40,3000]),/上限为 2250 人/);
assert.match(integral([1,3,8,4]),/8 \+ 8 = 16/);
assert.match(atoms([100,1]),/2 个 A 原子、6 个 B 原子.*形成 2 个 AB₂，余下 1 个 B₂/);
assert.match(parachute([7,1,1]),/0\.02 × 7 = 0\.14/);
assert.match(library([5,0]),/自行找到 10 次/);
assert.match(crowd([6,1]),/12 人、2 人/);
for(let i=1;i<=14;i++)assert.match(survey([i,15-i,1]),/甲数到 3 天，乙数到 3 天/);
for(let i=1;i<=5;i++)assert.match(sign([i,0]),/2 人直接到达/);
for(let mm=92;mm<=102;mm++)assert.equal(lid([mm,1]).includes('。达到这份图纸'),mm>=96&&mm<=98);
for(let i=0;i<3;i++)for(let j=1;j<=3;j++)assert.equal(shelf([i,j]).includes('可以模拟登记'),j===i+1);
const massCard=vm.runInContext('boundary879',ctx);
for(let g=0;g<=12;g++)for(let both=0;both<2;both++){
 const [svg,label]=massCard.draw([g,both]);
 assert(label.endsWith('绿色边框内共 '+(both?200:120-g)+' g。'),label);
 assert.equal([...svg.matchAll(/<circle [^>]*r="5.8" fill="(?:#006e61|#315f93)"/g)].length,12);
 assert.equal([...svg.matchAll(/<rect [^>]*stroke="#006e61" stroke-width="3"/g)].length,1);
 for(const dim of svg.matchAll(/ (?:width|height|rx|ry|r)="([^"]+)"/g))assert(Number.isFinite(Number(dim[1])),dim[0]);
}
const lessonKey=vm.runInContext('topic879Key',ctx);
const observe=(n,v)=>group[3][lessonKey(n)].view(v,true)[2];
assert.match(observe(1,[0,1,3,0]),/铁片和磁铁/);
assert.match(observe(16,[4,6]),/还差 2 格/);
assert.match(observe(23,[4,0,1]),/多 4 克/);
assert.match(observe(23,[4,1,1]),/零点偏差为零/);
assert.match(observe(25,[60,1]),/110 − 50 = 60 克/);
assert.match(observe(36,[3,2]),/6 次 ÷ 2 秒 = 3 赫兹/);
assert.match(observe(58,[2,0,0]),/0\.6 米/);
assert.match(observe(61,[6,1]),/600 米.*6 厘米/);
assert.match(observe(67,[5,0]),/质量 5 千克，重力约 49 牛/);
assert.match(observe(67,[5,1]),/质量 5 千克，重力约 8\.2 牛/);
