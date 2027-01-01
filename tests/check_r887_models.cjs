// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['civicmore','reading','lessons','topics'].map(f=>own('handoff/R887/'+f+'.js')).join('\n')+'\n;[civicMore887Labs,reading887Labs,lessons887Labs,labs887];',ctx);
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

const [civic,reading,lessons,topics]=group;
const result=(e,...v)=>e.view(v,true).slice(1).join(' ');
const span=civic['civics.keep-online-survey-duration-apart-from-use'];
for(let a=0;a<=8;a++)for(let b=0;b<=9;b++){
 const occupied=new Set([a,a+1,a+2,a+3,b,b+1,b+2]);
 const note=result(span,a,b);
 assert(note.includes('重叠 '+(7-occupied.size)*5+' 分钟，实际覆盖 '+occupied.size*5+' 分钟'),note);
}
const events=civic['civics.long-march-timeline'];
for(let left=1;left<=4;left++)for(let right=0;right<=3;right++){
 const note=result(events,left,right);
 const delta=left-1-right;
 assert(note.includes('相差 '+Math.abs(delta)+' 个月份刻度'),note);
 assert(note.includes(delta<0?'早于':delta>0?'晚于':'同一项'),note);
}
const request=reading['english.fltrp-eight-lower-distinct-team-conflict'];
for(const swap of [0,1])assert.match(result(request,0,1,swap),/来源找对了。摘记对应原意/);
const observation=reading['english.separate-a-space-observation-from-an-unsupported-inference'];
for(let i=0;i<=3;i++)for(let j=0;j<=3;j++)for(let k=0;k<=3;k++)
 assert.equal(result(observation,i,j,k,1).includes('三条都找到对应栏目'),i===2&&j===3&&k===1);
const box=lessons['english.performance-advert-price'];
for(let n=0;n<=10;n++)assert.equal(result(box,1,0,n,1).includes('正好'),n===5);
const age=lessons['english.sflep-eight-lower-repair-the-exact-boundary-in-a-green-habits-survey'];
for(let n=6;n<=12;n++)assert(result(age,0,1,1,n).includes(n+' 岁属于 1 组'));
