// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['evidenceplus','force','land','records','topics'].map(f=>own('handoff/R901/'+f+'.js')).join('\n')+'\n;[evidencePlus901Labs,force901Labs,land901Labs,labs901];',ctx);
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
example('english.use-an-english-shadow-story-to-plan-a-fair-comparison',[2,1,1,5],/Move only the lamp.*5 cm/);
example('english.she54-seven-upper-distinct-postcard-simile',[0,1,1,80],/The lake is like a mirror/);
example('english.jieli5b-sign-pair-a-matching-replacement-action-with-a-different-rule-in-the-same-set',[1,1,1,0],/书已在还书架，座位空了/);
example('english.kepu8-lower-keep-two-effects-of-one-event',[0,0,2,1,80],/It also flooded the path/);
example('geography.gded8-upper-basin',[0,1,90,0],/封闭湖泊.*属内流河/);
example('geography.gded8-upper-basin',[1,1,100,1],/已流到海洋.*印度洋，属外流河/);
example('geography.river-basin-divide',[2,1,82,45],/汇入东支，属于当前流域/);
example('geography.yellow-river-sediment-source-transfer-and-lower-course',[1,1,1,95,1],/入沟 8 − 沟口截留 4 = 下游收到 4 份，其中 3/);
example('geography.southern-china-rainfall-runoff-and-flood-safe-land-use',[20,24,1,3,2],/40 . 20 − 12 − 3 − 2 = 43/);
example('geography.explain-plateau-marsh-water-storage-from-inflow-evaporation-and-infiltration',[17,12,0,3,2],/40 . 17 − 12 − 3 − 2 = 40/);
example('geography.china-mountain-plain-basin-and-local-land-suitability',[6,6,1,1],/分 6 段，每段约 5 格。两侧高，中间低/);
example('geography.plate-boundary-evidence',[1,1,3,4,1],/39 格变为 59 格.*亚欧板块和印度洋板块/);
example('geography.infer-approaching-or-separating-plate-motion-from-arrows-on-both-sides',[0,1,1,4,0],/39 格变为 35 格/);
example('geography.xiang8-upper-lake-birds',[42,1,46,0],/范围内线段约 92 格/);
example('geography.gded8-upper-shipping',[10,0,62,3],/全程最浅 7 m。.*不符合/);
example('geography.separate-visible-satellite-cloud-facts-from-forecast-conclusions',[60,0,55,1],/10 时有云。10 时地面记录为无雨/);
example('geography.separate-visible-satellite-cloud-facts-from-forecast-conclusions',[0,0,42,1],/10 时有云。10 时地面记录为有雨/);
example('geography.convert-a-cloud-photo-into-a-time-marked-weather-hypothesis-that-can-be-checked-later',[48,1,42,2],/12 时有云。未叠加地面记录/);
example('geography.assign-wet-and-dry-sides-of-a-mountain-from-the-incoming-moist-flow',[0,0,35,11,0],/西坡迎风.*7[.]7 格/);
example('geography.identify-a-photo-viewpoint-before-extrapolating-from-the-visible-part-of-earth',[0,0,60,0,1],/可见球面约占 25%。标记位于可见区域/);
example('geography.identify-a-photo-viewpoint-before-extrapolating-from-the-visible-part-of-earth',[0,0,65,0,1],/可见球面约占 25%。球面挡住/);
example('geography.separate-orbital-order-from-drawn-spacing',[2,1,20,80],/第 3。内邻金星。外邻火星/);
example('geography.gded7-upper-beltsmap',[0,4,0,0],/热带雨林、热带草原、高原山地。空白格不计入/);
example('geography.compare-equatorial-and-neighbouring-tropical-climate-belts-on-two-legend-matched-distribution-maps',[0,2,1,1],/这一列雨林两侧均为草原/);
example('geography.complete-a-polar-comparison-table-with-matched-spatial-categories',[1,1,50,1],/南极附近。当前点为陆地。冰层覆盖该点/);
example('geography.arctic-antarctic-land-ocean-and-ice-map-comparison',[1,0,50,0],/北极附近。当前点为海洋。冰层覆盖该点/);
example('it.r901.001',[1,3],/只有右屏换到了小鱼/);
example('it.r901.003',[8,0],/原速已到结尾，慢放还在路上/);
example('it.r901.012',[1,4,1],/圆圈碰到了绿线/);
example('it.r901.021',[15,5],/倒数到零在 4 点 20 分。两只铃恰好同时响/);
example('it.r901.033',[5,3,1],/四格都挡住了这张卡/);
example('it.r901.036',[1,1,1],/另存后有两份文件，原图仍不戴帽子/);
example('it.r901.041',[3,5],/重叠 2 秒，合计 8 秒/);
example('it.r901.042',[8,2,2],/扣除留白后共 14 格/);
example('it.r901.046',[5,2],/左图.*区域更大/);
example('it.r901.048',[6,3],/新增 3 件，比上一周少。累计仍增加到 14 件/);
example('chemistry.beijing-nine-upper-bj-policy',[6,10,2,1],/电表 18 kWh。按假设减少 4 kg/);
example('chemistry.beijing-nine-upper-demand-units',[750,1,45],/45 秒，甲与乙相比，多 112[.]5 mL/);
example('chemistry.beijing9-lower-impact',[8.1,1,4],/差 −0[.]1，仍偏碱/);
example('chemistry.compare-length-scales-after-converting-micrometers-and-nanometers',[0.08,1,1],/80 nm。相差 0 nm。此时等厚/);
example('chemistry.beijing-nine-upper-inventory-tags',[15,0,45],/45 mL.*视点偏高，读数偏大/);
example('chemistry.hujiao-nine-upper-folio-197',[28,1,3],/25 ＋ 3 ＝ 28 g。平衡/);
example('chemistry.different-sensor-axes',[10,8,1,0],/8 mL 对应 pH 3[.]5。应定位到 6 mL/);
example('chemistry.beijing-nine-upper-bj-flow',[82,1,1],/H₂O 未变.*乙出现丙、丁/);
example('chemistry.separate-composition-structure-and-change-questions',[32,1,1],/石墨.*三个近邻.*金刚石.*四个近邻/);
example('chemistry.hujiao-nine-upper-folio-61',[2,1,23],/2 组正负离子.*混合物/);
example('chemistry.beijing9-lower-alternative',[6,0,6],/少 6 份.*保留溶解解释/);
example('chemistry.compare-carbon-dioxide-generation-evidence-by-source-gas-identity-and-conversion-boundary',[7,1,0],/29 mL.*仍 36 mL/);
example('chemistry.distinguish-a-surface-rust-clue-from-a-final-corrosion-conclusion',[0,3,1],/已对齐.*同处检出新氧化物/);
example('chemistry.distinguish-water-hardness-from-clarity-and-test-a-treatment-against-the-right-indicator',[3,1,1],/降低 75%.*硬度记录不变/);
example('chemistry.match-each-question-in-a-chemical-summary-to-the-record-that-can-answer-it',[4,1,1],/6 分钟，宽 3 mm.*首张可见在第 4 分钟/);
example('chemistry.verify-collected-oxygen-by-a-reference-observation-and-a-sampling-control',[2,0,1],/只有中部.*单个位置不能代表整个容器/);
