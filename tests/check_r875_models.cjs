// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['history','biology','civics','topics'].map(f=>own('handoff/R875/'+f+'.js')).join('\n')+'\n;[history875Labs,biology875Labs,civics875Labs,labs875];',ctx);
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

// A change to one factor must leave unrelated readings alone.
const sample=(bank,id,v)=>group[bank][id].view(v,true).slice(1).join(' ');
const civ=(n,v)=>Object.values(group[2]).find(e=>e.model.endsWith('-'+n)).view(v,true).slice(1).join(' ');
const calendar='history.distinguish-seasonal-calendar-correction-from-sexagesimal-time-notation';
for(const u of [50,59,60,61,64,70]){
 const text=sample(0,calendar,[3,1,u]);
 assert.match(text,/少 3 天/);
 if(u===64)assert.match(text,/1 大、余 4 小/);
}
assert.match(sample(0,'history.jin-inscription-scripts',[1,2,1]),/人名对人名/);
assert.match(sample(0,'history.household-responsibility-system-and-collective-land',[4,1,0]),/甲经营 4 块，乙 2 块/);
assert.match(sample(0,'history.space-milestones-verb',[1,4,0]),/导航服务开通/);
assert.match(sample(1,'biology.biotic-abiotic-factor-and-relevance',[120,1]),/4 束落入/);
assert.match(sample(1,'biology.north-r358-reserve-claim',[76,0]),/两片子叶/);
assert.match(sample(1,'biology.jishao-r357-travel-record',[65,0]),/1835 年/);
for(const scale of [1,2,3]){
  assert.match(sample(1,'biology.suke-r356-cell-organ-category',[scale,2]),/吞噬细胞归入细胞栏/);
}
for(const color of [0,1]){
 assert.match(sample(1,'biology.model-accuracy-and-beauty',[0,color]),/接头已经对齐/);
 assert.match(sample(1,'biology.model-accuracy-and-beauty',[3,color]),/没有对准胃入口/);
}
assert.match(civ(0,[4,0,0]),/高铁已经到站/);
assert.match(civ(2,[4,0,0,0]),/16 个点、8 格/);
assert.match(civ(2,[4,1,1,1]),/32 个点、8 格/);
assert.match(civ(8,[4,0,1]),/空白不等于没开/);
assert.match(civ(8,[4,0,0]),/周三未开/);
for(let seats=1;seats<=7;seats++)for(let n=1;n<=6;n++)for(let m=1;m<=6;m++){
 const out=civ(12,[seats,n,m]);
 assert.equal(out.includes('合计超过'),n+m>8);
 assert.equal(out.includes('两边都能坐下'),seats>=n&&8-seats>=m);
}
assert.match(civ(29,[100,0,1]),/暂不能判为新增/);
assert.match(civ(29,[100,1,1]),/新增了质量要求/);
assert.match(civ(45,[3,11,4]),/持续投入/);
assert.match(civ(65,[5,0,5]),/可阅读 4 人/);
assert.match(civ(65,[5,1,5]),/可阅读 5 人/);
assert.match(civ(73,[4,10,0]),/先换算/);
assert.match(civ(73,[4,10,1]),/还不到一袋/);
assert.match(civ(73,[5,10,1]),/达到了计划/);
assert.match(civ(85,[4,3,0,1]),/设备数量用台/);
assert.match(civ(93,[3,1,3]),/没有预约成功记录/);
assert.match(civ(93,[4,1,3]),/已获得对应确认/);
assert.match(sample(3,'it.r875.034',[2,0]),/发现反例/);
assert.match(sample(3,'it.r875.034',[3,1]),/发现反例/);
assert.match(sample(3,'it.r875.034',[3,2]),/各按相应条件判定/);
assert.match(sample(3,'it.r875.038',[9,1]),/甲路 11 分，乙路 7 分/);
