// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['evidence','mechanism','topics'].map(f=>own('handoff/R893/'+f+'.js')).join('\n')+'\n;[evidence893Labs,mechanism893Labs,labs893];',ctx);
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
example('english.fltrp-wusi-six-upper-distinct-survey',[2,2,1,7],/Most respondents chose blue/);
example('english.distinguish-first-observed-growth-from-germination-time-in-english',[2,1,0,60],/假设在 9:00/);
example('science.pitch-and-loudness-change',[200,3,1,0],/10 ms，甲 2 周期，乙 2 周期.*约 5 ms/);
example('science.r879.048',[6,0],/膜片位移 −1，线圈位移 −1，驱动电流 −1/);
example('biology.north-r358-seed-drawings',[1,2,1],/玉米粒.*胚乳.*子叶/);
example('science.separate-nuclear-identity-and-electrons',[6,8,0],/6 个质子、8 个中子、6 个电子。核子共 14，净电荷 0 e/);
example('chemistry.r893.004',[12,0],/氧气 3 个分子，臭氧 4 个分子.*18/);
example('chemistry.r893.009',[12,1],/1、8、3.*排布有误.*2、8、2/);
example('chemistry.r893.011',[11,1],/11 − 10 = \+1.*Na⁺/);
example('chemistry.r893.016',[48,32,1],/4∶2.*最简个数比为 2∶1/);
example('chemistry.r893.018',[6,1],/合计 -2.*匹配.*\+6/);
example('chemistry.beijing-nine-upper-group-index',[1,1,0],/O 每组 4 个，3 组合计 12 个/);
example('chemistry.carbohydrate-atom-ratio',[1,1],/2∶1.*1∶8/);
example('chemistry.r893.020',[6,180],/180 ÷ 30 = 6/);
example('chemistry.r893.023',[280,420,1],/0\.028%.*0\.042%.*\+50%.*\+0\.014 个百分点/);
example('chemistry.r893.032',[4,90,1],/65\.61 千克.*34\.39 千克/);
example('chemistry.r893.033',[20,14],/合计 120 克.*11\.67%.*16\.67%/);
example('chemistry.r893.034',[5,1],/各 8 个.*净移动方向相反/);
example('chemistry.r893.037',[10,4],/原有 10 份.*至少 6 份/);
example('chemistry.r893.038',[20,20],/收集 8 克.*只析出甲/);
example('chemistry.r893.039',[3,50],/2\.5 克.*3 轮约为 2\.5%/);
example('chemistry.r893.042',[60,8],/超过 60 克时开始析盐.*16\.67%/);
example('chemistry.r893.043',[6.2,1],/6\.2.*不低于.*显酸性/);
example('chemistry.r893.044',[3,6],/钙离子 3 个.*钠离子 1 个.*= 7/);
example('chemistry.r893.047',[4,1],/8 个离子.*4 个水分子/);
example('chemistry.r893.048',[4,3],/5 份热量释放.*净得 \+2 份热/);
example('chemistry.r893.053',[2,4],/= 572.*另计 72/);
example('chemistry.r893.054',[65,40],/37\.5 克.*超出 2\.5 克.*30 ℃ 至 60 ℃/);
example('chemistry.r893.056',[50,15],/100 − 50 − 15 = 35/);
