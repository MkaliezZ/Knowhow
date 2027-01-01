// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['civics','atlas','reading','topics'].map(f=>own('handoff/R872/'+f+'.js')).join('\n')+'\n;[civics872Labs,atlas872Labs,reading872Labs,labs872];',ctx);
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

// Check observed outcomes independently of the drawing grid.
const read=(id,args)=>{
  const lab=group.find(g=>g[id])?.[id];assert(lab,id);
  return lab.view(args,true).slice(1).join(' ');
};
for(let x=0;x<=8;x++)for(let need=1;need<=6;need++)for(const side of [0,1]){
  const result=read('civics.life-aware-decision',[x,need,side,0]);
  assert.equal(result.includes('可以通过'),need<=(side?8-x:x),result);
}
assert.match(read('civics.global-classroom-flight-milestones',[2,2,1]),/火星车到达/);
assert.match(read('civics.explain-delay-feelings',[12,1,1,1]),/8 点 12 分.*班车晚点.*同伴/);
assert.match(read('geography.alishan-belts',[50,0]),/山腰，18℃/);
assert.match(read('geography.asia-commentary-link',[100,2]),/汇入内陆湖/);
assert.match(read('geography.explain-seasonal-storage-and-release-in-the-liangzhu-water-system',[3,1]),/来水多于放水，储量增加/);
assert.match(read('geography.mountain-strike',[90,1]),/纸面右方.*主线呈东西走向/);
assert.match(read('geography.gded7-upper-equator',[-25]),/共跨 39°/);
const water='english.sh9-ideas-use-context-and-direction-to-interpret-fill-displace-and-run-over';
for(let level=50;level<=100;level+=5)for(const stone of [0,1])for(const choice of [0,1,2]){
  const solution=stone?(level>70?2:1):0;
  const expected=stone?Math.min(level,70):level;
  const result=read(water,[level,stone,choice]);
  if(stone)assert(result.includes('剩水 '+expected+' mL'),result);
  assert.equal(result.includes('表达准确。'),solution===choice,result);
}
for(const pen of [0,1])for(const ruler of [0,1])for(const or of [0,1]){
  const result=read('english.and-or-choice-instructions',[pen,ruler,or]);
  assert.equal(result.includes('符合这份清单'),or?!!(pen||ruler):!!(pen&&ruler),result);
}
for(let i=0;i<4;i++){
  const result=read('english.sense-verbs-see-look-hear-listen-for-task',[Math.floor(i/2),i%2,3,i]);
  assert.match(result,/表达准确/);
}
assert.match(read('english.bnu-nine-upper-choose-where-or-which-by-the-gap-after-a-place',[1,2,2]),/拼对了.*which we visited/);
assert.match(read('pe.r872.007',[1,0]),/纵队.*前后/);
assert.match(read('pe.r872.007',[0,0]),/横队.*左右/);
assert.match(read('pe.r872.057',[2,0,1]),/已赛 6 场.*剩 2 人/);
assert.match(read('pe.r872.061',[2,-1]),/出球方向偏右/);
console.log('Space, dates, runoff, reading, displacement, formation and bracket checks passed.');
