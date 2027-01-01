// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['nature','math','topics'].map(f=>own('handoff/R889/'+f+'.js')).join('\n')+'\n;[nature889Labs,math889Labs,labs889];',ctx);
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

const [nature,math,topics]=group;
const text=(entry,...v)=>entry.view(v,true).slice(1).join(' ');
const check=(id,v,pattern)=>assert.match(text(nature[id],...v),pattern,id+' '+v);
check('physics.distinguish-a-segment-average-speed-from-a-speed-at-one-moment',[30,1],/5 m\/s/);
check('physics.jiaoke8-upper-average',[30,0],/0\.8 m\/s/);
check('physics.suke9-upper-storage-charge',[0,1,85],/85 J/);
check('physics.suke9-lower-power-route',[1,486],/14 万千瓦时/);
check('physics.trace-an-open-path-and-an-unwanted-bypass-in-a-low-voltage-circuit',[2,0],/绕过灯/);
check('physics.suke9-lower-network',[0,0],/甲站接入/);
check('physics.suke9-lower-network',[8,1],/乙站接入/);
check('physics.jiaoke8-upper-travel-time',[3,0],/90 万千米/);
check('physics.separate-the-audio-frequency-from-the-radio-carrier-frequency',[1,1],/250 m/);
check('physics.separate-the-audio-frequency-from-the-radio-carrier-frequency',[0,1],/1008000 Hz/);
check('biology.compare-the-effect-of-light-on-germination-within-each-listed-species',[1,0],/59 个百分点/);
check('biology.separate-late-germination-from-confirmed-seed-death-in-a-cohort',[1,0],/累计萌发 23 枚/);
check('science.sort-and-check-fossil-model-bones',[1,1,1],/粗细端未对齐/);
check('science.sort-and-check-fossil-model-bones',[1,2,1],/轮廓与关节对接/);
check('science.ant-body-model-and-senses',[1,1],/胸部长三对足/);
check('biology.suke-r354-beetle-spots-and-background',[0,1],/黑色圆斑/);
check('biology.r835.029',[3,0],/胰岛素/);
check('chemistry.test-base-classification-with-an-alkaline-salt-counterexample',[0,0],/碱性/);
check('chemistry.trace-an-element-to-only-possible-input-by-checking-other-sources',[0,0],/甲必含/);
check('chemistry.trace-an-element-to-only-possible-input-by-checking-other-sources',[0,1],/不能确定/);
check('chemistry.hujiao-nine-upper-folio-121',[4,1],/ = 3/);
check('science.instrument-design-plan-and-sketch',[10,0],/2 倍/);
check('science.r835.097',[4,1],/升温 2/);
const item0=math['math.account-for-transient-capacity-when-loading-and-unloading-order-varies'];
const item1=math['math.recognize-a-quadratic-equation-after-collecting-terms'];
const item2=math['math.determine-missing-coefficient-or-constant-for-a-perfect-square'];
const item3=math['math.order-factorization-by-common-factor-before-a-quadratic-pattern'];
const item4=math['math.factor-nested-differences-of-squares-and-retain-stopping-domain'];
const item7=math['math.factor-monic-quadratic-by-pairing-integer-sum-and-product'];
const item10=math['math.reverse-number-trick'];
const item12=math['math.follow-signed-calculation-loop-until-strict-cutoff'];
const item21=math['math.system-check-model-solution-against-original-constraints'];
const item22=math['math.equation-solution-feasibility-units-and-discrete-count'];
const item33=math['math.system-common-solution-verify-every-row'];
const item58=math['math.rebuild-proportion-from-products'];
const item59=math['math.decide-terminating-decimals-from-the-reduced-denominator'];
const item60=math['math.prime-sum-target'];
const item71=math['math.scale-cancels-in-area-share'];
const item72=math['math.separate-a-zero-category-from-an-unrecorded-day-before-counting-weather'];
const item74=math['math.separate-a-fixed-reference-threshold-from-a-sample-quantile'];
const item75=math['math.test-if-two-separate-counts-determine-a-joint-category'];
for(let n=12;n<=18;n++)for(let slot=0;slot<3;slot++)for(let order=0;order<2;order++){
 const loads=order?[12,17,13]:[12,8,13],report=text(item0,order,slot,n);
 assert.equal(report.includes('当前超出'),loads[slot]>n);
 assert.equal(report.includes('全程都能容纳'),loads.every(a=>a<=n));
}
for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)assert.equal(text(item1,u,v).includes('符合一元二次方程')&&!text(item1,u,v).includes('不符合'),u!==1&&v===0);
for(let i=1;i<=10;i++)for(let j=1;j<=10;j++){
 assert.equal(text(item7,i,j).includes('两项都吻合'),[i,j].sort((a,b)=>a-b).join(',')==='2,5');
}
for(const v of [-30,30])assert.match(text(item2,Number(v<0),Number(v<0),v),/两项都吻合/);
assert.match(text(item3,3,1),/已提取最大公因式/);
assert.match(text(item4,2,2),/乘积 −65|两个一次因式/);
assert.match(text(item10,6,0,2),/正好是 21/);
assert.match(text(item12,1,5,0),/1 → 5 → 13/);
assert.match(text(item12,1,5,1),/1 → 5。/);
for(const f of [item21,item22])assert.match(text(f,7.5,0),/等式成立。.*整数/);
for(let a=0;a<=8;a++)for(let c=0;c<=8;c++)assert.equal(item33.view([a,c],false)[0].includes('两式都成立'),a===4&&c===4);
for(let x=5;x<=16;x++)for(let y=4;y<=12;y++)assert.equal(text(item58,x,y,0).includes('组成比例'),6/x===y/12);
assert.match(text(item59,7,0,1),/40，能化成/);
assert.match(text(item59,7,1,1),/6，不能化成/);
assert.match(text(item60,13,0,3),/两项都满足/);
for(let n=1;n<=3;n++)assert(item71.view([12,n],false)[0].includes('占 15%'));
assert.match(text(item72,0,5),/最后一天还缺记录/);
assert.match(text(item74,49,1),/甲组以 48 分为界，49 分达到。乙组以 54 分为界，49 分未达到/);
for(let n=0;n<=4;n++)assert(text(item75,n,1).includes('大码蓝鞋 '+n+' 双，小码蓝鞋 '+(4-n)+' 双'));
const geo=n=>topics['geography.r889.'+String(n).padStart(3,'0')];
for(const k of [0,1]){
 for(let angle=10;angle<=35;angle+=.5)assert(text(geo(8),angle,k).includes('极圈纬度 '+(90-angle)+'°'));
 for(let col=1;col<=9;col++)assert(text(geo(17),col,k).includes('组成 '+(!k&&col>1&&col<9?2:1)+' 片'));
 for(let angle=0;angle<=180;angle+=5){
   const r=k?.72:1.52,expected=Math.sqrt(1+r*r-2*r*Math.cos(angle*Math.PI/180));
   assert(Math.abs(Number(text(geo(1),angle,k).match(/直线距离约 ([\d.]+)/)[1])-expected)<=.0051);
 }
 for(let area=150;area<=450;area+=50){
   const speed=Number(text(geo(23),area,k).match(/下游约 ([\d.]+)/)[1]);
   assert(Math.abs(speed-(k?450:900)/area)<=.0051);
 }
}
for(let depth=2;depth<=12;depth++)for(let opening=50;opening<=200;opening+=25){
 const note=text(geo(11),depth,opening);
 assert(note.includes('都是 '+depth+' 毫米'),note);
 const height=Number(note.match(/和 ([\d.]+) 厘米/)[1]);
 assert(Math.abs(height-depth*opening/200)<=.0051);
}
