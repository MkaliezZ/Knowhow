// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['narrative','field','records','recordlabs','topics'].map(f=>own('handoff/R895/'+f+'.js')).join('\n')+'\n;[narrative895Labs,field895Labs,recordLabs895,labs895];',ctx);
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
example('chemistry.r895.record-01',[45,1,0],/41\.9 克.*39\.8 和 40\.2/);
example('chemistry.r895.record-03',[4,0,1],/1 种元素、2 种物质.*混合物/);
example('chemistry.r895.record-05',[7,5,0],/1 种.*材料为丙/);
example('chemistry.r895.record-09',[135,1],/9 个质子.*10 个电子.*−1/);
example('chemistry.r895.record-14',[5,15,1],/3 × 5 = 15/);
example('chemistry.r895.record-21',[80,125,1],/每百克共有 200 毫克钠.*共 250 毫克钠/);
example('english.implied-story-meaning-check-two-independent-clues',[2,1,1,1],/umbrella[\s\S]+may have walked in the rain/);
example('english.pep-three-upper-new-plants',[2,1,1,90],/left seeds[\s\S]+grew into new plants/);
example('english.yilin-5u-friendly-pass',[2,0,1,1],/Try again[\s\S]+encouragement changed my mood/);
example('physics.sk8u-swing-period',[10,16,37],/完整往返约 1\.6 s.*11 次同向经过只有 10 个间隔/);
example('physics.sk8u-ruler-edge',[0.62,4.2,1],/4\.20 − 0\.62 = 3\.58 cm/);
example('physics.infer-gravity-per-kilogram-from-measurements',[3,1,2],/1\.6 N\/kg.*4\.8 N.*3\.2 N/);
example('physics.separate-gravity-from-descent',[1,3,0.8],/最高点时速度 0.*重力 30 N/);
example('science.moving-object-evidence-of-energy',[3,4,3,55],/−13\.2 J.*24 J.*8 m/);
example('civics.r895.002',[3,2],/星期三第2节是劳动/);
example('civics.r895.009',[2,2],/周日上午大家都有空/);
example('physics.suke9-upper-wheel-axle-ratio',[15,3,270],/70\.686 cm.*14\.137 cm.*轮缘力为 6 N/);
example('physics.predict-connected-liquid-levels-from-equal-pressure-reference',[2,100],/左高 5(?:\.00?)? cm.*右高 5(?:\.00?)? cm/);
example('physics.predict-water-level-and-pressure-difference-in-a-lock-chamber-model',[2,10,65],/室内 23 cm.*7、5 cm/);
example('physics.suke9-lower-reverse-coil',[1,1,60],/左端所见顺时针.*右端.*逆时针，N 极/);
example('physics.trace-a-relays-control-circuit-and-separate-switched-load-path',[1,0,0],/常开触点闭合.*灯亮/);
example('biology.alveoli-structure-short-diffusion-path',[4,0,0,1],/共 8 个.*二氧化碳移入肺泡/);
example('biology.bnu-seven-lower-folio-88',[5,1,1],/轴突，向远端传导/);
example('biology.bnu-seven-lower-folio-118',[2,1,1],/骨髓腔.*打开.*骨干内部/);
example('civics.r895.015',[8,2,3],/渗下 2 滴.*暂留 3 滴.*流走 3 滴/);
example('civics.r895.023',[8,1],/相差 1 张.*甲 5 票，乙 2 票/);
example('chemistry.beijing-nine-upper-filter-branches',[20,1,1],/13 nm，能通过.*通过 2 种，截留 2 种/);
example('chemistry.trace-purity-factors-for-ore',[60,50,1],/读出铁 21 g.*铁占矿石 35%/);
example('chemistry.beijing-nine-upper-membrane-share',[400,21,1,0],/氧气 84 mL.*氮气 312 mL.*其他 4 mL/);
example('civics.r895.043',[4,3,0],/首场 3 人.*7 人.*1 人未参与/);
example('civics.r895.046',[6,0,1],/没有观察依据.*6 人.*零人和没有观察不同/);
example('civics.r895.051',[0,4,2],/意向 4 家.*订单 2 份.*国内一侧是进口/);
