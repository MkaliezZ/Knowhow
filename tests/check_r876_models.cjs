// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['physics','science','civics','topics'].map(f=>own('handoff/R876/'+f+'.js')).join('\n')+'\n;[physics876Labs,science876Labs,civics876Labs,labs876];',ctx);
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

// Independent anchors for the lesson quantities and for counterfactual cases.
const sample=(bank,id,v)=>group[bank][id].view(v,true).slice(1).join(' ');
const civ=(n,v)=>Object.values(group[2]).find(e=>e.model.endsWith('-'+n)).view(v,true).slice(1).join(' ');
const eye='physics.use-a-fixed-retina-screen-model-to-distinguish-front-and-back-focus-and-counteract-it-with-a-lens';
assert.match(sample(0,eye,[6.25,0,1]),/交点距镜 16 cm，在屏前/);
assert.match(sample(0,eye,[6.25,-1.25,1]),/交点距镜 20 cm，正好落屏/);
assert.match(sample(0,eye,[4,1,0]),/交点距镜 20 cm，正好落屏/);
for(let h=1;h<=40;h++){
 const cable=sample(0,'physics.count-supporting-rope-segments-across-the-moving-boundary',[h,2,1]);
 assert(cable.includes('升高 '+h+' cm，绳端下移 '+(4*h)+' cm')&&cable.includes('拉力 12 N'));
}
assert.match(sample(0,'physics.use-an-origin-line-and-axis-units-to-interpret-an-iu-plot',[4,25,1]),/甲为 25 Ω，乙为 22 Ω/);
assert.match(sample(0,'physics.compare-resistive-heating-with-current-squared-and-a-controlled-duration',[15,15,0]),/13.5 J 与 20.25 J/);
assert.match(sample(0,'physics.jiaoke8-upper-timbre',[38,200,0]),/周期 5 ms.*4 个周期/);
assert.match(sample(0,'physics.jiaoke8-upper-reflection',[24,18,45]),/回波 24 ms.*回波 60 ms/);
assert.match(sample(1,'science.wheel-tread-grip-comparison',[5,0]),/甲前进 28 厘米，乙前进 4 厘米/);
const hull='science.earth-curvature-hull-horizon-model';
assert.match(sample(1,hull,[128,0,0]),/船身下部先消失/);
assert.match(sample(1,hull,[160,1,0]),/整体看起来变小/);
assert.match(sample(1,'science.junior-carbon-ledger',[125,1]),/540 − 125 = 415 吨/);
for(let lat=10;lat<=75;lat++){
 assert(sample(1,'science.sundial-design-angle-and-test',[lat]).includes('90° − '+lat+'° = '+(90-lat)+'°'));
}
assert.match(civ(95,[3,0,2]),/覆盖 4 户，用电 6 格/);
assert.match(civ(95,[3,2,2]),/覆盖 12 户，用电 6 格/);
for(let n=0;n<=240;n+=20)assert.match(civ(122,[n,6,50]),/签收记录的 3 箱/);
assert.match(civ(120,[10,1]),/同时在线 1 小时.*当场问答/);
assert.match(civ(120,[11,1]),/同时在线 0 小时.*没有机会/);
assert.match(civ(135,[0,3,2]),/排队最多 9 人/);
assert.match(civ(135,[2,3,2]),/排队最多 3 人/);
for(const a of [0,1])for(const b of [0,1])for(const c of [0,1]){
 assert(civ(140,[a,b,c]).includes('正确地点的有 '+(a+b*(1-c))+' 人'));
}
assert.match(civ(162,[12,4,20,1]),/共 16 家单位，签署 20 份文件/);
for(let bits=0;bits<16;bits++)for(const local of [0,1]){
 const v=Array.from({length:4},(_,i)=>bits>>i&1);
 assert.equal(civ(169,[local,...v]).includes('关系齐全'),bits===(local?12:3));
}
assert.match(civ(179,[6,0,1]),/时间匹配 8 次/);
assert.match(civ(180,[4,1,1,1,0]),/完成 3 天，明确未完成 0 天，未记录 1 天/);
assert.match(sample(3,'practice.r876.001',[6]),/纸片仍然是原来那张/);
assert.match(sample(3,'practice.r876.031',[3,7]),/最远 2 格/);
assert.match(sample(3,'practice.r876.054',[3]),/多 1 格/);
assert.match(group[1]['science.sundial-design-angle-and-test'].view([75],false)[0],/回到北京/);
