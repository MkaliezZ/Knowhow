// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['human','math','topics'].map(f=>own('handoff/R890/'+f+'.js')).join('\n')+'\n;[human890Labs,math890Labs,labs890];',ctx);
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

const [bank,math,lessons]=group;
const readout=(id,v)=>bank[id].view(v,true).slice(1).join(' ');
const check=(k,v,pattern)=>assert.match(readout(k,v),pattern,k+' '+v+' '+readout(k,v));
for (const [k,v,p] of [
 ['geography.gded8-upper-winter',[0,0,0],/低30 ℃/],['geography.gded8-upper-winter',[0,1,0],/低4 ℃/],['geography.pep-seven-upper-heat-response',[1,0,0],/高12 ℃/],['geography.pep-seven-upper-heat-response',[1,1,0],/高4 ℃/],
 ['geography.northeast-china-mountain-river-plain-and-farming-layout',[2,2],/本层入选 丙/],['geography.explain-raised-field-and-water-channel-functions-in-lowlands',[4,1],/已达到垛面/],['geography.explain-raised-field-and-water-channel-functions-in-lowlands',[6,0],/高于垛面/],
 ['geography.r848.022',[2,8],/24 份/],['geography.r848.046',[-40,0],/310 mm/],['geography.r847.045',[4,0],/余 1 格/],
 ['history.silk-road-two-way',[1,0],/向东传入/],['history.silk-road-two-way',[0,1],/缺少/],['history.wto-accession-decision-entry-and-trade-evidence',[1,2],/中国正式加入在后/],['history.wto-accession-decision-entry-and-trade-evidence',[1,0],/中国正式加入同一时段/],
 ['history.paris-commune-war-election-and-suppression-chronology',[1,2],/起义同一时段/],['history.un-charter-1945-creation-and-postwar-purposes',[0,2],/生效在后/],['history.un-charter-1945-creation-and-postwar-purposes',[1,2],/联合国成立同一时段/],
 ['civics.pep-eight-upper-adjudication',[0,0,1],/不满意不直接证明不公/],['civics.record-purchase-details-at-counter',[0,0,0],/10 元/],['civics.check-facts-before-conclusion',[0,0,1],/少 2 人/],
 ['practice.r876.075',[1,4,0],/相差 0.3。显示相同/],['practice.r876.075',[4,5,0],/能够区分/],['practice.r876.081',[1,0],/四种组合/],
 ['it.r875.071',[0,1],/保持不变/],['it.r875.071',[2,2],/4 对/],['practice.r868.022',[1,2],/与1号同组/],
 ['pe.lion-dance-level-4-explain-a-performance-revision-with-equal-criteria',[1,4,0],/相同/],['pe.compare-movement-and-mood-while-tracking-other-conditions',[1,1],/第二天还刚结束考试/],['pe.take-turns-and-adjust-effort-in-a-fitness-game',[1,1],/90 分钟/],
 ['arts.capture-consented-observation-with-time-and-source-notes',[0,1],/超出许可/],['labor.revise-a-three-meal-menu-against-a-family-brief',[0,1],/不吃的蛋/],['labor.revise-a-three-meal-menu-against-a-family-brief',[1,0],/超出 5/],['it.choose-a-medium-that-preserves-the-observation',[1,0,0],/不足以看连续动作/]
])check(k,v,p);
const byRole={labels:0,ranges:0,taps:0,grips:0};
const offShape=[],blank=[];
for(const [id,item]of Object.entries({...bank,...math})){
 const values=item.controls.map(s=>s.start),[shape]=item.view(values,false);
 assert.match(shape,/data-control|data-tap/);
 byRole.taps+=(shape.match(/data-tap=/g)||[]).length;
 byRole.grips+=(shape.match(/data-control=/g)||[]).length;
 for(const [i,s]of item.controls.entries()){
  byRole[s.labels?'labels':'ranges']++;
  const steps=s.labels?s.labels.map((_,k)=>k):[s.min,s.max,s.start];
  const pv=steps.map(v=>item.view(values.map((a,z)=>i===z?v:a),false));
  const variation=new Set(pv.map(([h])=>h.replace(/<text[^>]*>[^<]*<\/text>/g,'').replace(/data-[^=]+="[^"]+"/g,'')));
  if(variation.size<2)offShape.push([id,i]);
  const spoken=new Set(pv.map(([h,a,b])=>a+' '+b));
  if(spoken.size<2)blank.push([id,i]);
 }
}
assert.equal(byRole.ranges+byRole.labels,864);
assert.deepEqual(offShape,[]);assert.deepEqual(blank,[]);
const label=(entry,...v)=>entry.view(v,true).slice(1).join(' ');
for(let left=0;left<=6;left++)for(let right=7;right<=27;right+=5){
  const output=label(math['math.equation-meaning-and-verification-by-substitution'],left,right);
  assert.equal(output.includes('是方程的解'),left*5+2===right);
}
for(let a=1;a<=5;a++)for(let n=1;n<=50;n++){
  const value=(100*a+n)*(100*a+100-n);
  assert(math['math.align-four-tail-digits-in-a-complementary-product'].view([a,n,4],false)[0].includes('实际积'));
  assert.equal(value,a*(a+1)*10000+n*(100-n));
  assert(label(math['math.align-four-tail-digits-in-a-complementary-product'],a,n,4).includes('尾积写成 '+String(value).slice(-4)));
  assert(label(math['math.align-four-tail-digits-in-a-complementary-product'],a,n,3).includes('两排差 '+a*(a+1)*9000));
}
for(let n=1;n<=9;n++)for(let h=0;h<=1;h++){
  const a=label(math['math.apply-product-formulas-for-near-round-number-arithmetic'],n,1,h,0);
  assert(a.includes('＝ '+(100-n)*(h?100-n:100+n)+'。'));
  assert(label(math['math.bnu-eight-lower-diff'],n,1,h,0).includes(h?'同号':'交叉项和为 0'));
}
for(let a=12;a<=72;a+=12)for(let n=84;n<=132;n+=12){
  assert.equal(label(math['math.locate-concentric-boundaries-that-divide-a-disk-into-equal-areas'],a,n,0).includes('三区面积相同'),a===48&&n===96);
  assert(!label(math['math.locate-concentric-boundaries-that-divide-a-disk-into-equal-areas'],a,n,1).includes('三区面积相同'));
}
for(let n=0;n<4;n++)for(let k=0;k<3;k++)assert(label(math['math.nested-arithmetic-square-root'],n,k).includes('得到 '+(n+2)**(4>>k)+'。'));
for(let x=-2;x<=6;x++)assert(label(math['math.bnu-eight-lower-clear'],1,x).includes(x===1?'不可代入':x===2?'代入成立':'不相等'));
for(let q=180;q<=250;q+=10)for(let cut=0;cut<=6;cut++){
  const best=Math.max(...Array.from({length:7},(_,h)=>h).filter(h=>(7-h)*(30+10*h)>=q));
  assert.equal(label(math['math.choose-higher-volume-from-equal-profit-roots'],cut,q).includes('当前销量最大'),cut===best);
}
for(let m=1;m<=9;m++)for(let n=1;n<=9;n++)assert(label(math['math.bnu-seven-upper-swap'],m,n,1,4).includes('实际差 '+String(99*(m-n)).replace('-','−')));
const pe=n=>lessons['pe.r890.'+String(n).padStart(3,'0')];
for(let n=0;n<=5;n++)for(let k=0;k<2;k++){
  const count=k?0:79*20*n/Math.hypot(237,20*n)<=18?2:1;
  assert(label(pe(34),n,k).includes('被挡 '+count+' 条'));
}
for(let n=1;n<=8;n++)for(let v=4;v<=6;v++)assert(label(pe(47),n,v).includes(n===v?'需要更细回放':n<v?'图中是截击':'不属于截击'));
for(let n=4;n<=8;n++)for(const k of [0,1]){
  const [pic,note]=pe(48).view([n,k],true);
  assert.equal((pic.match(/空签/g)||[]).length,8-n);
  assert(note.includes((n-4)+' 场实赛、'+(8-n)+' 对轮空'));
}
