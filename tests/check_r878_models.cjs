// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['physics','biology','cases','topics'].map(f=>own('handoff/R878/'+f+'.js')).join('\n')+'\n;[physics878Labs,biology878Labs,cases878Labs,labs878];',ctx);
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

// Recalculate physical quantities and compare them to the visible
// readings. Identify the lesson by its original id, not its order.
const crystal=v=>group[0]['physics.recognize-solidification-from-cooling-data-and-explain-heat-release-during-a-plateau'].view(v,true)[1];
const energy=v=>group[0]['physics.suke9-upper-specific-heat-unit'].view(v,true)[1];
const engine=v=>group[0]['physics.recognize-four-stroke-engine-phases-from-valves-and-piston-motion'].view(v,true)[1];
const balance=v=>group[0]['physics.infer-a-mass-bias-when-an-item-and-riders-swap-pans'].view(v,true)[1];
const frog=v=>group[1]['biology.compare-frog-front-and-hind-limb-forms-before-explaining-movement'].view(v,true)[1];
const lizard=v=>group[1]['biology.distinguish-neck-mobility-from-body-cover-water-retention'].view(v,true)[1];
const marsh=v=>group[1]['biology.ecosystem-types-and-resource-service'].view(v,true)[1];
const organs=v=>group[1]['biology.human-reproduction-organs-gamete-path'].view(v,true)[1];
const survey=v=>group[1]['biology.school-eco-plan'].view(v,true)[1];
const calendar=v=>group[2]['history.r848.026'].view(v,true)[1];
const congress=v=>group[2]['history.us-constitutional-branches-checks-and-political-limits'].view(v,true)[1];
const rights=v=>group[2]['civics.rights-duties-map'].view(v,true)[1];
const values=v=>group[2]['civics.r844.001'].view(v,true)[1];
const protection=v=>group[2]['civics.five-four-six-lower-six-fields'].view(v,true)[1];
const message=v=>group[2]['civics.r848.011'].view(v,true)[1];
const team=v=>group[2]['civics.r848.012'].view(v,true)[1];
assert.match(crystal([5,1,1]),/32 ℃，固液共存。放热中/);
assert.match(energy([6,2.5,0]),/63 kJ，即 63000 J/);
for(let i=0;i<4;i++)for(let j=1;j<36;j++){
 const text=engine([i*180+j*5,1]);
 assert(text.includes(['吸气阶段，进气门开，活塞下行','压缩阶段，两门关闭，活塞上行','做功阶段，两门关闭，活塞下行','排气阶段，排气门开，活塞上行'][i]),text);
}
for(let i=0;i<=20;i++){
 assert(balance([i,1]).includes('= '+(25-i/5)+' g'),balance([i,1]));
 assert(balance([i,0]).includes('= '+(25+i/5)+' g'),balance([i,0]));
}
assert.match(frog([83,2]),/蹼把后足.*83%/);
assert.match(lizard([20,1,0]),/鳞片.*水分/);
assert.match(organs([43,0]),/输卵管/);
for(let n=1;n<=99;n++){
 const text=marsh([n,1]);
 assert(text.includes((100-n)+'%'),text);
}
assert.match(survey([35,1]),/17.5 件.*少 12.5/);
for(let i=1;i<=24;i++)for(let p=0;p<4;p++){
 const text=calendar([i,p]);
 assert(text.includes('第 '+Math.ceil(i/2)+' 月'),text);
 assert.equal(text.includes('当天就是月首'),i%2===1);
}
for(let house=0;house<=12;house++)for(let senate=0;senate<=9;senate++){
 assert.equal(congress([1,house,senate]).includes('可以推翻否决'),house>=8&&senate>=6);
 assert.match(congress([0,house,senate]),/无须重议/);
}
for(let n=0;n<=100;n++)assert.equal(rights([3,n]).includes('两圈交集'),n>=45&&n<=55);
assert.match(values([4,0,1]),/富强.*国家/);
assert.match(protection([6,0]),/监护人.*家庭保护/);
assert.match(message([0,2,0]),/不能独立/);
assert.match(team([2,1,2]),/包含他希望尝试/);
const pe=(i,a)=>group[3]['pe.r878.'+String(i).padStart(3,'0')].view(a,true)[2];
assert.match(pe(5,[4,1]),/4 个朝着小旗/);
assert.match(pe(6,[2,5,1]),/第 5 格/);
assert.match(pe(8,[2,-1]),/向图右移 3 格/);
assert.match(pe(10,[1,4]),/途中/);
assert.match(pe(28,[3]),/剩余路程相等/);
assert.match(pe(36,[4,3]),/早了 1 格/);
assert.match(pe(48,[2,3,1]),/甲共 6 格，乙共 6 格/);
for(let n=1;n<=3;n++)assert.match(pe(53,[0,n]),/重合/);
for(let sec=7;sec<=11;sec++)for(let metres=2;metres<=5;metres++)
 assert(pe(56,[sec,metres]).includes('总分 '+(16-sec+metres*2)+' 分'));
assert.match(pe(63,[1,10]),/11 个月/);
assert.match(pe(64,[9,125]),/短段相同，长程乙领先/);
assert.match(pe(65,[2015,2022]),/七年.*冬奥/);
assert.match(pe(72,[5,1]),/11 场/);
for(let sites=1;sites<=4;sites++)for(let teams=1;teams<=4;teams++)
 assert(pe(73,[sites,teams]).includes('最少 '+Math.ceil(6/Math.min(sites,teams))+' 轮'),pe(73,[sites,teams]));
assert.match(pe(77,[1,1]),/完成拦网犯规/);
assert.match(pe(79,[0,0]),/重发球/);
assert.match(pe(79,[1,0]),/回合继续/);
assert.match(pe(82,[4,3]),/近 1 米.*失败/);
