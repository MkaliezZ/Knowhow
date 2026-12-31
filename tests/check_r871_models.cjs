// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['lab','maths','reading','topics'].map(f=>own('handoff/R871/'+f+'.js')).join('\n')+'\n;[lab871Labs,maths871Labs,reading871Labs,labs871];',ctx);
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


// Check calculated values at the boundaries independently of the drawings.
const [lab,math,english,arts]=group;
const read=(item,...v)=>item.view(v,true).slice(1).join(' ');
const byName=name=>{const entry=Object.values(english).find(e=>e.model==='read871-'+name);assert(entry,name);return entry};
for(let f=2;f<=5;f+=.5){
  const s=read(lab['physics.sk8u-optics-tree'],f,0,1);
  const dist=s.match(/右侧 ([\d.]+) cm/);
  assert(dist&&Math.abs(+dist[1]-9*f/(9-f))<.0051,s);
}
for(let length=20;length<=65;length+=5)for(let approach=0;approach<=30;approach+=2){
 const s=read(lab['physics.suke8-lower-survey'],length,approach,2);
 assert(s.includes('全长 '+(70+length+approach)+' m'),s);
}
for(let km=300;km<=1800;km+=150)for(let ms=0;ms<=8;ms++){
 const s=read(lab['physics.suke9-lower-research'],km,ms,2);
 assert.equal(s.includes('信号已到达'),ms*300>=km,s);
}
const cell=lab['biology.pep7u-outline-label-purpose'];
for(let zoom=1;zoom<=5;zoom++){
 assert.match(read(cell,1,5,zoom,1),/进行光合作用/);
 assert.match(read(cell,0,5,zoom,1),/此动物细胞没有/);
 assert.match(read(cell,0,2,zoom,1),/含有遗传物质/);
}
assert.match(read(lab['science.respiratory-organs-and-lung-model'],8,0,0),/空间增大.*气球胀大/);
assert.match(read(lab['chemistry.beijing-nine-upper-coefficient-audit'],4,4,2,2),/同除 2 得 2∶2∶1/);
for(let n=1;n<=4;n++)for(let after=0;after<2;after++){
 const s=read(lab['chemistry.hujiao-nine-upper-folio-84'],n,after,0);
 assert(s.includes('氢 '+n*4+' 个，氧 '+n*2+' 个'),s);
}
for(let h=1;h<=16;h++)for(let o=1;o<=8;o++){
 const line=read(lab['chemistry.hujiao-nine-upper-folio-85'],h,o,1),pairs=Math.min(Math.floor(h/2),o);
 assert(line.includes('组装 '+pairs+' 个水分子'),line);
}
for(let n=501;n<=599;n++)assert(read(math['math.pep2b-hundred-band'],n).includes('900−'+n+'＝'+(900-n)));
assert.match(read(math['math.recover-missing-factor-swap'],7),/7×9＝63/);
for(let n=1;n<=5;n++)assert(read(math['math.quantify-an-omitted-distributive-copy'],n).includes('还缺 '+(5-n)+' 份'));
assert.match(read(arts['arts.r871.058'],3,2),/纸片的 3 倍/);
assert.match(read(arts['arts.r871.077'],3,1),/中线对齐/);
assert.match(read(byName('121-4'),2,0,1),/Mina · Beijing/);
assert.match(read(byName('121-4'),2,1,1),/切换大小写/);
assert.match(read(byName('122-1'),0,3,1),/Tue → Wed.*时间对上/);
assert.match(read(byName('122-1'),1,4,1),/Wed → Thu.*时间对上/);
assert.match(read(byName('131-5'),0,30,1),/60 \/ 200/);
assert.match(read(byName('137-0'),0,0,0),/不符合第一句/);
assert.match(read(byName('137-0'),1,0,0),/试值 11 · 符合第一句/);
assert.match(read(byName('137-4'),0,0,0),/试值 42 · 符合第一句/);
assert.match(read(byName('139-1'),3,0,0),/达到要求/);
assert.match(read(byName('139-1'),3,1,0),/还差 4 格/);
assert.match(read(byName('144-1'),4,2,0,3),/选对了/);
assert.match(read(byName('144-1'),4,2,1,2),/选对了/);
assert.match(read(byName('167-0'),1,1),/trAin × mAp/);
assert.match(read(byName('175-0'),2,3,3),/lying/);
assert.match(read(byName('178-0'),15,10,20),/5 min early.*5 min late/);
assert.match(read(byName('178-0'),15,15,15),/on time.*on time/);
assert.match(read(byName('189-0'),15,15),/并不早于/);
assert.match(read(byName('190-0'),1,4,3),/one and three quarters/);
assert.match(read(byName('190-0'),1,4,4),/two/);
console.log('Optics, signal delay, structures, conservation, arithmetic, projections and English boundaries verified.');
