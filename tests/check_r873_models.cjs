// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['history','biology','reading','topics'].map(f=>own('handoff/R873/'+f+'.js')).join('\n')+'\n;[history873Labs,biology873Labs,reading873Labs,labs873];',ctx);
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

// Pairs of neighbouring states catch plausible-looking diagrams with stale answers.
const entries=Object.assign({},...group);
function result(id,v){
  const a=entries[id];
  assert(a,id);
  assert.equal(a.controls.length,v.length,id);
  a.controls.forEach((c,i)=>{assert(c.labels?c.labels[v[i]]:c.min<=v[i]&&v[i]<=c.max,id)});
  return a.view(v,true).slice(1).join(' ');
}
const bell='history.bianzhong-group-check',box='practice.junior-creation';
assert.match(result(bell,[2,13,1,1]),/合计已记 65 件/);
assert.match(result(bell,[2,13,0,1]),/合计已记 64 件/);
assert.match(result(box,[5,4,12,1]),/水平放不下/);
assert.match(result(box,[3,4,12,1]),/盖板可合/);
const rabbit='biology.separate-externally-visible-traits-from-labelled-internal-organs-in-a-rabbit-chart';
assert.match(result(rabbit,[1,0]),/未提供/);
assert.match(result(rabbit,[1,1]),/胸腔内的肺来自附加示意/);
const record='biology.separate-a-life-scene-caption-from-a-period-activity-record';
assert.match(result(record,[48]),/累计 2 条/);
assert.match(result(record,[49]),/累计 3 条/);
assert.match(result('biology.suke-r356-branches-not-ladder',[72,0]),/同时穿过三条分支/);
const trial=(name,v)=>result('english.'+name,v);
assert.match(trial('sports-ranking-apply-primary-and-secondary-rule-in-order',[10,10,1]),/1、1、3/);
assert.match(trial('sports-ranking-apply-primary-and-secondary-rule-in-order',[12,12,1]),/1、2、2/);
assert.match(trial('ask-and-report-height-with-unit',[1,150,1]),/Tim is 1.50 m tall/);
assert.match(trial('comparative-survey-report-preserve-group-base',[6,10,1,0]),/A 的比例更高/);
assert.match(trial('comparative-survey-report-preserve-group-base',[6,20,1,0]),/B 的比例更高/);
assert.match(trial('compare-training-progress-with-a-consistent-measure',[8,9,1]),/距离不同/);
assert.match(trial('compare-matched-community-views-by-location-and-date',[45,0,1]),/无法确定先后/);
assert.match(trial('read-celsius-and-minus-sign-in-an-english-weather-record',[0,-7]),/minus 7.*读数正确/);
assert.match(trial('map-scale-label-versus-unscaled-picture-in-english',[4,0,1]),/20 km/);
assert.match(trial('map-scale-label-versus-unscaled-picture-in-english',[4,1,1]),/Not to scale/);
const sensor='record-an-english-smart-device-trigger-and-observed-action';
assert.match(trial(sensor,[2,0,1,1]),/有信号但灯没有响应/);
assert.match(trial(sensor,[3,0,0,1]),/感应区外/);
assert.match(trial('write-and-review-an-english-experiment-report-by-evidence-stage',[2,3,1,2]),/3 处相符/);
assert.match(trial('hear-a-concern-and-offer-support-with-a-choice',[3,2,0]),/回应贴合目标/);
assert.match(trial('r873.013',[2,1,0]),/3 只/);
assert.match(trial('r873.057',[4,1]),/还在路上/);
assert.match(trial('r873.061',[4,1]),/four boats/);
assert.match(trial('r873.074',[3,8,1]),/eight o’clock/);
console.log('Bells, clearance, comparative anatomy, timed records, evidence, language and classroom observations passed.');
