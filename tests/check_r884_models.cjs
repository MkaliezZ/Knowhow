// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['biology','chemistry','studio','topics'].map(f=>own('handoff/R884/'+f+'.js')).join('\n')+'\n;[biology884Labs,chemistry884Labs,studio884Labs,labs884];',ctx);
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

// Check changes in the diagrams separately from the output text.
const [bio,physical,studio,language]=group;
for(const [id,lesson] of Object.entries(studio)){
 const v=lesson.controls.map(c=>c.start);
 assert(/data-(tap|control)/.test(lesson.view(v,false)[0]),id);
 for(const [j,c] of lesson.controls.entries()){
  const vals=c.labels?c.labels.map((_,i)=>i):Array.from({length:Math.round((c.max-c.min)/c.step)+1},(_,i)=>c.min+i*c.step);
  const scenes=new Set(vals.map(x=>lesson.view(v.map((n,i)=>j===i?x:n),false)[0]));
  assert.equal(scenes.size,vals.length,id+' '+c.name);
 }
}
const result=(entry,...vals)=>entry.view(vals,true).slice(1).join(' ');
const example=n=>Object.values(studio).find(e=>e.model==='studio884-'+n);
const cell=bio['biology.cell-basic-plan-comparison'];
for(const z of [1,1.5,2,2.5,3,3.5,4]){
 assert.match(result(cell,0,4,z,1),/叶绿体与光合作用/);
 assert.match(result(cell,1,4,z,1),/该表皮通常没有可见的叶绿体/);
 assert.match(result(cell,2,3,z,1),/动物细胞没有细胞壁/);
 for(let i=0;i<3;i++)assert.match(result(cell,i,2,z,1),/细胞核内有主要的遗传信息/);
}
assert.match(result(bio['biology.urine-data-comparing-fluid-spots'],1,1,72),/重吸收.*小管返回血液/);
const cylinder=physical['physics.infer-where-immersion-ends-from-a-buoyancy-rise-and-plateau'];
for(const [i,g,unit] of [[0,4,1],[1,6,.2],[2,3,.4]])for(let depth=0;depth<=8;depth++){
 const line=result(cylinder,depth,i);
 assert(line.includes('浮力 '+Number((Math.min(g,depth)*unit).toFixed(2))+' N'),line);
 assert(line.includes(depth<g?'仍在增加':depth===g?'刚好完全浸没':'全浸后继续下移'),line);
}
const solution=physical['chemistry.concentration-fraction'];
assert.match(result(solution,8,80,0),/8 ÷ 80 × 100% ≈ 10%/);
assert.match(result(solution,8,80,1),/8 ÷ 72 × 100% ≈ 11.11%/);
for(const x of [16,16.5,17]){
 assert.equal(result(example(5),x,0).includes('判罚球点球'),x<=16.5);
 assert(!result(example(5),x,1).includes('判罚球点球'));
}
for(let n=1;n<=25;n++)assert.equal(result(example(41),n).includes('读数不同'),[15,16].includes(n));
for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){
 const v=Math.floor((6+2*k-2-i)/(1+j))+1;
 assert(result(example(42),i,j,k,100).includes('共 '+v*v+' 个'));
}
assert.match(result(example(44),6,1),/左组 1、2、3、5，右组 8、9、12/);
assert.match(result(example(56),2,1),/2 处匹配，实际合并 1 对/);
assert.match(result(example(59),1,0),/错过来电/);
assert.match(result(example(59),1,1),/听见了/);
assert.match(result(example(71),3,0),/进 0 个盒子/);
assert.match(result(example(71),2,0),/进 2 个盒子/);
assert.match(result(example(81),3,6),/30 cm，需多留约 6 cm/);
assert.match(result(example(84),12,1,1),/符合要求的有 0 件/);
assert.match(result(example(86),0,6),/有 6 格悬空/);
assert.match(result(example(86),1,6),/有 0 格悬空/);
assert.match(result(example(89),10,0),/都在开放时段/);
assert.match(result(example(89),10,1),/开放时间外/);
assert.match(result(example(106),30,0),/转回/);
assert.match(result(example(106),30,2),/继续偏离/);
assert.match(result(example(120),5,2),/0 个超过红线/);
assert.match(result(example(120),5,3),/1 个超过红线/);
for(let left=0;left<=9;left++)for(let right=0;right<=9;right++){
 const msg=result(example(121),left,right);
 assert(msg.includes(left===right?left?'直行':'停下':left>right?'向右偏':'向左偏'),msg);
}
assert.match(result(example(122),1,4),/不能立起/);
assert.match(result(example(122),6,8),/4.47 厘米/);
assert.match(result(example(136),15,3,0),/总宽 15 厘米/);
assert.match(result(example(136),15,3,1),/总宽 21 厘米/);
for(let n=1;n<=4;n++)for(let k=1;k<=5;k++)assert(result(example(144),n,k).includes(120*k+' J'));
assert.match(result(example(148),30,1),/23 人赞成，参与 40 人/);
assert.match(result(example(153),10,2),/命中 1 次/);
assert.match(result(example(160),16,2,1),/少 10 升/);
assert.match(result(language['english.r884.001'],1,0),/Hi, Ella!/);
assert.match(result(language['english.r884.001'],4,1),/Bye, Ella!/);
const zones=bio['biology.label-overlapping-protection-functions-without-adding-area-twice'];
for(let n=1;n<=8;n++)for(const h of [0,1]){
 const cells=Array.from({length:32},(_,j)=>[j%8<n,h?j%8<4:j%8>=4]);
 const common=cells.filter(([a,b])=>a&&b).length,total=cells.filter(([a,b])=>a||b).length;
 const review=result(zones,n,2,h);
 assert(review.includes('重合 '+common+' 块')&&review.includes('= '+total+' 块'),review);
}
for(const id of ['english.r884.019','english.r884.033']){
 const e=language[id],v=e.controls[0].start;
 assert.notEqual(e.view([v,0],false)[0],e.view([v,1],false)[0],id);
}
