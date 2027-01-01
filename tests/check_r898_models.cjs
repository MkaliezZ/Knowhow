// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['contrast','kinetic','records','recordlabs','topics'].map(f=>own('handoff/R898/'+f+'.js')).join('\n')+'\n;[contrast898Labs,kinetic898Labs,recordLabs898,labs898];',ctx);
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

// Probe rigid faces and shared edges, independently of the rendering order.
{
 const mathSource=fs.readFileSync('handoff/R898/recordlabs.js','utf8');
 const {faceNet,opposite}=vm.runInNewContext(fs.readFileSync('handoff/R849/projects.js','utf8').split('const projectLabs')[0]+fs.readFileSync('handoff/R898/records.js','utf8')+mathSource.replace('  return labs;','  return {faceNet,opposite};')+'\n;recordLabs898');
 const distance=(x,y)=>Math.hypot(...x.map((v,i)=>v-y[i]));
 const near=(a,b)=>distance(a,b)<1e-7;
 const hinges=[[0,1],[1,2],[2,3],[1,4],[1,5]];
 for(let angle=0;angle<=90;angle+=5)for(const flip of [false,true])for(const bad of [false,true]){
   const faces=faceNet(angle,flip,bad);
   const corners=[];
   for(const {pts} of faces)for(let j=0;j<4;j++){
     assert(Math.abs(distance(pts[j],pts[(j+1)%4])-1)<1e-7);
     assert(Math.abs(distance(pts[j],pts[(j+2)%4])-Math.SQRT2)<1e-7);
     if(!corners.some(v=>near(v,pts[j])))corners.push(pts[j]);
   }
   for(const [a,b] of (bad?[...hinges.slice(0,3),[0,4],[2,5]]:hinges)){
     assert.equal(faces[a].pts.filter(u=>faces[b].pts.some(v=>near(u,v))).length,2);
   }
   if(angle===90){
     assert.equal(near(faces[4].O,faces[5].O),bad);
     if(!bad){
       assert.equal(corners.length,8);
       for(const f of faces)assert(near(faces[opposite[f.i]].N,f.N.map(x=>-x)));
     }
   }
 }
}
// Check calculations and decisions independently of markup snapshots.
function example(id,values,pattern){
  const entry=group.find(g=>Object.hasOwn(g,id))[id];
  const [,observed,reason]=entry.view(values,true);
  assert.match(observed+' '+reason,pattern,id+' '+values);
}
example('math.r898.record-02',[9,5],/第 9 位.*100010000/);
example('math.r898.record-06',[5,0],/两数相等/);
example('math.r898.record-21',[3,2,0],/x²＋5x＋6/);
example('math.r898.record-37',[3.45,.55],/刚好达到上限/);
example('math.r898.record-61',[90,0],/剪开 7 条棱/);
example('math.r898.record-62',[90,1,1],/林.*雨.*相对/);
example('math.r898.record-64',[90,1],/两面重合/);
example('math.r898.record-91',[5,2],/50 块.*75 块.*125 块/);
example('math.r898.record-162',[3,0],/相切/);
example('math.r898.record-162',[4.5,1],/两个交点.*全等/);
example('science.r835.036',[65,1000,1],/6500 Pa/);
example('science.r835.037',[1.6,4,65],/0\.625 m\/s/);
example('science.r863.040',[5,1,1],/48 N/);
example('science.r863.069',[135,4],/1\.283.*0\.748/);
example('arts.r898.020',[20,1],/六条鱼.*一条朝左/);
example('arts.r898.031',[20,0],/圆顶上移 20 格，侧楼右移 20 格/);
example('english.pep5b11-now-p58',[2,0,1,5],/the white cat/);
example('science.r863.004',[80,1,70],/160 米.*1\.6 秒.*1\.12 秒/);
example('science.r835-old.030',[23,1,1],/23\/52 圈.*5\.75 圈/);
example('biology.bnu-seven-lower-folio-12',[0,2,5,1],/通过中.*5\/8.*切面/);
example('biology.pep7u-euglena-whole-parts',[2,0,0,2.5],/眼点.*2\.5 倍/);
example('arts.r898.035',[10,0],/留了一条缝/);
example('biology.north-r358-single-living-unit',[1,7,1,2.5],/口沟与食物泡.*局部倍率 2\.5/);
example('biology.r835.023',[1,5,1,1],/右心室出发.*左心室.*含氧较多/);
example('arts.r898.051',[4,1],/相邻短笔触.*第 4 级/);
example('biology.r835.009',[0,60,1],/两侧匹配/);
example('biology.r835.019',[2,3,0,0],/变态阶段.*鳃.*肺/);
example('chemistry.beijing-nine-upper-scattering-evidence',[3,1,78],/3 条明显偏转.*0\.15%/);
example('chemistry.beijing9-lower-bracket',[0,3,1],/6 组 OH.*各 6 个/);
example('chemistry.beijing9-lower-charge',[0,4,1],/电场向左.*正离子向负侧、负离子向正侧/);
example('chemistry.beijing9-lower-ion-account',[3,1],/3 对.*H⁺ 4 个、OH⁻ 2 个/);
example('chemistry.convert-balanced-equation-particle-ratios-into-mass-ratios-before-scaling',[1,3,1],/12∶96 = 1∶8/);
example('chemistry.hujiao-nine-upper-folio-80',[0,17,1],/28 mL.*17 mL.*＋3 mL/);
example('chemistry.rebase-element-mass-fraction-after-accounting-for-water',[0,75,1],/扣水 40\.5 g.*扣氧 36 g.*42\.42%/);
example('chemistry.test-mass-conservation-with-a-closed-boundary-and-the-balance-resolution',[0,0.6,1],/整套计 150 g.*差 0 g/);
example('chemistry.trace-iron-from-ore-to-metal-and-account-for-non-iron-mass',[130,70,1],/91 kg.*63\.7 kg/);
