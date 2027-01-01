// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['civics','art','reading','lessons','topics'].map(f=>own('handoff/R886/'+f+'.js')).join('\n')+'\n;[civics886Labs,art886Labs,reading886Labs,lessons886Labs,labs886];',ctx);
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

const [civic,art,reading,lessons,topics]=group;
const result=(e,...v)=>e.view(v,true).slice(1).join(' ');
const lamp=civic['civics.light-pollution-proposal'];
for(let x=50;x<=305;x+=5)for(let width=50;width<=200;width+=10){
 const footprint=Array.from({length:width},(_,i)=>x-width/2+i);
 const near=footprint.filter(j=>16<=j&&j<103).length;
 const path=footprint.filter(j=>125<=j&&j<330).length;
 const explanation=result(lamp,x,width,1);
 assert(explanation.includes('房屋一侧重合 '+near+' 格，人行道重合 '+path+' 格'),explanation);
}
const vase=art['arts.match-a-pottery-fragment-by-edge-and-pattern'];
for(let dx=-2;dx<=2;dx++)for(const zoom of [0,1]){
 const explanation=result(vase,zoom,dx);
 assert(explanation.includes(dx?'偏移 '+Math.abs(dx)+' 格':'纹样都接上了'),explanation);
}
const frames=art['arts.r877.086'];
for(let n=0;n<=8;n++)for(let hz=4;hz<=12;hz++){
 const explanation=result(frames,n,hz);
 assert(explanation.includes('共 '+(n+2)+' 张、'+(n+1)+' 段'),explanation);
 const elapsed=Number(explanation.match(/时刻相差约 ([\d.]+) 秒/)[1]);
 assert(Math.abs(elapsed-(n+1)/hz)<=.005000001,explanation);
}
const astro=reading['english.label-celestial-objects-by-english-name-and-class'];
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++){
 const shown=result(astro,2,a,b,c);
 assert.equal(shown.includes('三条线都连接正确'),a===2&&b===3&&c===1,shown);
}
const crossing=lessons['english.beijing-six-lower-wait-for-the-landmark-before-turning'];
assert.match(result(crossing,75,0),/在桥头转弯/);
assert.match(result(crossing,75,1),/提前转弯/);
const dawn=lessons['english.yilin-eight-lower-until-return'];
for(let n=0;n<=60;n+=5)assert.match(result(dawn,n,0),n<60?/演出尚未开始/:/8:00，到达开始时刻/);
assert.match(result(lessons['english.farm-observation-chart-keep-conditions'],1,10,0),/两数相差 2 厘米/);
// Check conserved volume, bounded storage and cross-section independently.
const biology=n=>topics['biology.r886.'+String(n).padStart(3,'0')];
for(let v=1;v<=4;v++)for(const mode of [0,1]){
 const note=result(biology(12),v,mode);
 assert(note.includes('个数变为 '+v**3+' 倍')&&note.includes('接触面积共变为 '+v+' 倍'),note);
}
for(let old=0;old<=10;old++)for(let incoming=1;incoming<=10;incoming++){
 const note=result(biology(34),old,incoming);
 let stored=old;
 for(let i=0;i<incoming&&stored<10;i++)stored++;
 assert(note.includes('本次留住 '+(stored-old)+' 份，最后共存 '+stored+' 份'),note);
}
for(let n=2;n<=8;n++)for(const layer of [0,1]){
 const note=result(biology(59),n,layer);
 assert(note.includes('共 '+(2*5*n)+' 格'),note);
}
for(let wall=1;wall<=6;wall++)for(let length=1;length<=4;length++){
 const note=result(biology(64),wall,length);
 assert(note.includes('段共用 '+(wall*(20-wall)*length)+' 份'),note);
}
