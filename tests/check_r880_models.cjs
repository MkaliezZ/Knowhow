// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['science','english','reasoning','topics'].map(f=>own('handoff/R880/'+f+'.js')).join('\n')+'\n;[science880Labs,english880Labs,reasoning880Labs,labs880];',ctx);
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

// Check visible values against separate calculations, with boundary cases.
const spin=v=>group[0]['science.apparent-sky-motion-earth-rotation'].view(v,true)[1];
const moon=v=>group[0]['science.moon-reflected-light'].view(v,true)[1];
const rays=v=>group[0]['science.refraction-light-bending'].view(v,true)[1];
const air=v=>group[0]['science.apply-dry-air-volume-fractions'].view(v,true)[1];
const heat=v=>group[0]['science.boiling-temperature-and-state-change'].view(v,true)[1];
const door=v=>group[0]['science.paper-parts-layout-motion-clearance'].view(v,true)[1];
const tree=v=>group[1]['english.pep-three-upper-tree-arrows'].view(v,true)[1];
const fruit=v=>group[1]['english.beijing-five-lower-number-fixed-picture-slots-in-listening-order'].view(v,true)[1];
const record=v=>group[1]['english.read-a-life-cycle-sequence-from-an-english-caption'].view(v,true)[1];
const hill=v=>group[1]['english.yilin-seven-lower-distinct-documentary-check'].view(v,true)[1];
const median=v=>group[2]['math.median-ordered'].view(v,true)[1];
const labels=v=>group[2]['it.count-code-capacity-with-a-fixed-symbol-set'].view(v,true)[1];
const scan=v=>group[2]['it.encode-and-reconstruct-an-image-with-a-shared-scan-order'].view(v,true)[1];
const pages=v=>group[2]['it.benchmark-two-search-methods-fairly'].view(v,true)[1];
const light=v=>group[2]['it.turn-measurement-into-switch-by-threshold'].view(v,true)[1];
const logic=v=>group[2]['it.combine-switch-conditions-and-or-not'].view(v,true)[1];
const fan=v=>group[2]['it.test-controller-with-recorded-input-sequence'].view(v,true)[1];
const reader=v=>group[2]['it.choose-a-part-to-whole-display'].view(v,true)[1];
const lookup=v=>group[2]['it.narrow-an-ordered-search-after-each-comparison'].view(v,true)[1];
const sequence=v=>group[2]['it.advance-a-two-term-recurrence-without-losing-the-old-pair'].view(v,true)[1];
const bridges=v=>group[2]['it.test-a-one-stroke-route-by-connectedness-and-odd-ends'].view(v,true)[1];
const visitor=v=>group[2]['it.count-an-arrival-on-a-state-change'].view(v,true)[1];
const panel=v=>group[2]['it.apply-a-transition-rule-to-the-current-state'].view(v,true)[1];
const prefix=v=>group[2]['it.predict-a-next-token-from-context-specific-counts'].view(v,true)[1];
const temp=v=>group[2]['it.isolate-decoding-temperature-from-training-data-and-prompt'].view(v,true)[1];
const windowValue=v=>group[2]['it.trace-a-sliding-filter-to-extract-local-image-features'].view(v,true)[1];
const distance=v=>group[2]['it.compare-feature-vectors-under-one-similarity-measure'].view(v,true)[1];
const error=v=>group[2]['it.validate-a-linear-regression-on-new-numeric-records'].view(v,true)[1];
const rod=v=>group[2]['it.replay-top-disc-moves-and-check-the-next-destination'].view(v,true)[1];
const links=v=>group[2]['it.count-dense-connection-weights-by-adjacent-layer-shapes'].view(v,true)[1];
assert.match(spin([9,0]),/09:00.*白昼/);
for(const [v,f] of [[0,0],[60,25],[90,50],[120,75],[180,100],[270,50],[360,0]])
  assert(moon([v,0]).includes('约 '+f+'%'),moon([v,0]));
for(let i=0;i<=75;i+=5){
 const label=rays([i,2]),angle=Number(label.match(/折射角约 ([\d.]+)/)[1]);
 const rad=Math.PI/180;
 assert(label.includes('反射角 '+i+'°')&&Math.abs(Math.sin(rad*angle)*1.333-Math.sin(rad*i))<0.003,label);
}
for(let v=100;v<=1000;v+=100)for(let j=0;j<3;j++){
 const result=air([v,j]);assert(result.includes('约 '+([78,21,1][j]*v/100)+' mL'),result);
}
assert.match(heat([0,105]),/约 80 ℃/);
assert.match(heat([52,105]),/约 100 ℃/);
assert.match(door([60,88]),/末位置分开.*扫过区已经穿过/);
assert.match(door([0,88]),/都没碰到/);
assert.match(tree([1]),/^I water the tree\./);
assert.match(tree([2]),/^The tree gives me apples\./);
assert.match(fruit([4,1]),/^apple, orange, pear, banana\./);
assert.match(record([4,1]),/^We have no record/);
assert.match(hill([99,1]),/above sea level/);
for(let t=0;t<=20;t++)for(const even of [false,true]){
 const values=[7,2,11,18,t,...even?[4]:[]].sort((a,b)=>a-b);
 const answer=even?(values[2]+values[3])/2:values[2];
 assert(median([t,+even]).includes('中位数是 '+answer+'。'));
}
for(let i=2;i<=10;i++)for(let j=1;j<=4;j++)assert(labels([i,j]).includes('= '+(i**j)+' 个。'));
for(let i=0;i<=9;i++)for(const j of [0,1])assert.match(scan([i,j,j]),/相差 0 格/);
assert.match(scan([0,0,1]),/相差 4 格/);
assert.match(pages([9,1]),/顺次 9 次，取中 2 次/);
assert.match(light([40,0]),/亮、灭、灭/);
assert.match(light([40,1]),/亮、亮、灭/);
for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let op=0;op<3;op++)
 assert(logic([i,j,op]).includes('当前输出为 '+[i*j,Math.max(i,j),1-i][op]));
assert.match(fan([6,2]),/第 2 帧/);
assert.match(reader([20,1]),/40 = 50%/);
assert.match(lookup([1,1,1]),/保留范围外/);
assert.match(sequence([4,0]),/保留 8 和 13/);
for(let i=0;i<4;i++)for(let j=0;j<4;j++)assert.equal(bridges([i,j,6]).includes('已走'),!i||i===1&&j%2===0);
assert.match(visitor([9,0]),/6 次读到 1.*2 次到达/);
assert.match(panel([1,2,0]),/详情/);
assert.match(prefix([0,10]),/60%/);
assert.match(temp([1,76]),/山/);
assert.match(windowValue([1,0,0]),/= -1/);
assert.match(distance([3,3,0]),/等距/);
assert.match(error([4,16]),/绝对误差 5 分/);
for(let i=0;i<3;i++)assert(rod([3,i]).includes('已执行 '+(3-i)+' 步'));
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=1;c<=5;c++)for(let bias=0;bias<2;bias++){
 const n=b*(a+c)+(b+c)*bias;
 assert(links([a,b,c,bias]).includes('合计 '+n+' 个'));
}
const foldTassel=v=>group[3]['labor.r880.028'].view(v,true)[2];
assert(foldTassel([5,1]).includes('1 格相连'));
const measureScoop=v=>group[3]['labor.r880.024'].view(v,true)[2];
assert(measureScoop([3,3]).includes('合计少了 3 格'));
const boardEdge=v=>group[3]['labor.r880.040'].view(v,true)[2];
assert(boardEdge([2,1]).includes('得到 22 格'));
const baseClearance=v=>group[3]['labor.r880.041'].view(v,true)[2];
assert(baseClearance([4,7]).includes('两边各留 0.5 厘米'));
const recordPress=v=>group[3]['labor.r880.042'].view(v,true)[2];
assert(recordPress([4,0]).includes('第 7 格'));
const responses=v=>group[3]['labor.r880.044'].view(v,true)[2];
assert(responses([7,2]).includes('5 份明确回答'));
