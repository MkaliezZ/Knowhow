// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['geography','chemistry','topics'].map(f=>own('handoff/R877/'+f+'.js')).join('\n')+'\n;[geography877Labs,chemistry877Labs,labs877];',ctx);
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

// Check the displayed readings separately from the SVG state grid.
const value=(i,id,v)=>group[i][id].view(v,true)[1];
const geo=(name,v)=>value(0,'geography.'+name,v);
const chem=(name,v)=>value(1,'chemistry.'+name,v);
for(const v of [0,1])assert.match(geo('xinjiang-relief-bands',[50,v,0]),/从北向南.*天山/);
assert.match(geo('loess-map-valley-road',[45,51,1]),/21 个等距采样点有 2 个低点/);
assert.match(geo('northeast-framing-ranges',[45,30,1]),/松花江图层/);
assert.match(geo('interior-gateway',[30,0,1]),/实际通过北口岸/);
assert.match(geo('park-habitats',[1,1,1]),/东北虎、东北豹/);
assert.match(geo('park-habitats',[1,0,0]),/海南热带雨林/);
for(let q=1;q<=8;q++)for(let c=1;c<=5;c++)for(const include of [0,1]){
 const report=geo('mississippi-upstream-land-use-and-downstream-water-evidence',[69,q,c,include]);
 assert(report.includes('合计 '+(5+q*c+include*3)+' g/s'),report);
}
const water='distinguish-phase-change-from-decomposition-in-water-records';
assert.match(chem(water,[100,0]),/仍为 2 个 H₂O/);
assert.match(chem(water,[100,1]),/2 个 H₂ 和 1 个 O₂.*为 4 个、2 个/);
for(let n=1;n<20;n++)assert(chem('hujiao-nine-upper-folio-109',[n]).includes('20 − '+n+' = '+(20-n)+' 个'));
const cable='hujiao-nine-upper-folio-11';
for(let i=0;i<4;i++){
 assert.match(chem(cable,[3,500,i]),/有 丙。/);
 assert.match(chem(cable,[6,700,i]),/有 乙。/);
}
assert.match(chem('hujiao-nine-upper-folio-38',[45,0]),/250 − 205 = 45 mL.*18%/);
assert.match(chem('read-share-changes-in-a-multi-year-energy-chart',[130,0]),/39 份.*变化量为 -1。/);
assert.match(chem('read-share-changes-in-a-multi-year-energy-chart',[150,0]),/45 份.*变化量为 5。/);
const art=(n,v)=>group[2]['arts.r877.'+String(n).padStart(3,'0')].view(v,true)[2];
assert.match(art(14,[0]),/方底整条边贴桌，圆底只在下方一点接触/);
for(let n=-3;n<=3;n++)if(n)assert.match(art(14,[n]),/方底现在靠一角着桌/);
for(let n=5;n<=12;n++)assert(art(27,[n]).includes(n%2?'都是深色':'恰有 '+n/2+' 组'));
for(let n=60;n<=300;n+=30){
 const r=n/60;
 const row=art(40,[n]);
 assert(row.includes('直径约 '+(r*2)+' 格，帽高约 '+Number(Math.sqrt(36-r*r).toFixed(1))+' 格'),row);
}
assert.match(art(41,[2,4]),/第 2 至 6 格/);
assert.match(art(47,[6]),/两端相距约 0 格/);
for(let upper=2;upper<=8;upper++)for(let side=2;side<=8;side++){
 const line=art(49,[upper,side]);
 assert(line.includes('上段 '+upper+' 格，下段 '+(10-upper)+' 格'),line);
 assert(line.includes(side===6?'左右对称':'左右还相差 '+Math.abs(side-6)+' 格'),line);
}
for(let n=0;n<=6;n++)for(let v=1;v<=4;v++)
 assert(art(84,[n,v]).includes('相对位移 '+(n*(v-1))+' 单位'));
for(let n=0;n<=8;n++){
 assert(art(85,[n,1]).includes('转了 '+n*45+'°'));
 assert(art(86,[n,8]).includes('共 '+(n+2)+' 张、'+(n+1)+' 段'));
}
assert.match(art(87,[4,3,0]),/左点.*右点/);
assert.match(art(89,[6,0]),/交界退到轮廓处/);
assert.match(art(91,[5,7]),/地面影子伸出 5 格.*28.6%/);
assert.match(art(91,[8,4]),/地面影长 4 格，立板没有/);
assert.match(art(92,[3]),/高度却相差 2 级/);
