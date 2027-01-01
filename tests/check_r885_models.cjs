// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const source=own('handoff/R885/capture.js')+'\n'+[862,863,864].map(v=>own('handoff/R'+v+'/topics.js')).join('\n')+'\n'+own('handoff/R885/restore.js')+'\n';
const group=vm.runInContext(script+source+['history','world','science','remaining','timetable','topics'].map(f=>own('handoff/R885/'+f+'.js')).join('\n')+'\n;[history885Labs,world885Labs,science885Labs,remaining885Labs,timetable885Labs,labs885];',ctx);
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

const [history,world,science,remaining,week,math]=group;
const result=(e,...v)=>e.view(v,true).slice(1).join(' ');
assert(vm.runInContext('projectLabKit===originalProjectKit885',ctx));
for(const e of Object.values(week)){
 const v=e.controls.map(c=>c.start);
 assert(/data-(tap|control)/.test(e.view(v,false)[0]),e.model);
 for(const [j,c] of e.controls.entries()){
  const values=c.labels?c.labels.map((_,i)=>i):Array.from({length:1+(c.max-c.min)/c.step},(_,i)=>c.min+c.step*i);
  const drawings=new Set(values.map(x=>e.view(v.map((n,i)=>j===i?x:n),false)[0]));
  assert.equal(drawings.size,values.length,e.model+' '+c.name);
 }
}
assert.match(result(history['history.inca-andean-road-network-and-quipu-records'],1,83),/山地梯田.*揭开 83%/);
const mill=history['history.textile-machinery-and-changing-production-bottlenecks'];
for(let a=1;a<=8;a++)for(let b=1;b<=8;b++){
 const line=result(mill,a,b);
 assert(line.includes('实际 '+Math.min(a,b)+' 组'),line);
 if(a!==b)assert(line.includes(a>b?'织布是瓶颈':'供纱不足'),line);
}
const years=history['history.use-labelled-qin-han-years-to-test-intervals-on-a-schematic-timeline'];
for(const mode of [0,1]){
 assert.match(result(years,2,201,mode),/下尺指向 前1 年/);
 assert.match(result(years,2,202,mode),/下尺指向 1 年.*64、162、159 年/);
}
assert.match(result(world['geography.r845.016'],1,2),/京广与陇海.*郑州/);
assert.match(result(world['geography.r854.006'],0,0,1),/热源与出露通道都具备/);
assert.match(result(world['geography.r854.006'],0,1,1),/裂隙中断/);
const day=science['science.r862.019'];
for(const lat of [-80,-70,70,80])for(const season of [0,1,2]){
 const hours=season===1?12:(lat>0)===(season===0)?24:0;
 for(const t of [0,12,23])assert(result(day,lat,season,t).includes('白昼约 '+hours+' 小时'));
}
const glass=science['science.r843.006'];
for(let i=5;i<=45;i+=5){
 const rad=Math.PI/180,r=Math.asin(4*Math.sin(i*rad)/3);
 const path=result(glass,i,1);
 assert(path.includes('折射角约 '+Number((r/rad).toFixed(1))+'°'),path);
 assert(path.includes('实际深度的 '+Number((100*Math.tan(i*rad)/Math.tan(r)).toFixed(1))+'%'),path);
}
assert.match(result(science['science.r863.020'],60,3),/空腔体积约 20 立方厘米/);
assert.match(result(science['science.r863.020'],100,2),/超过实心上限/);
const xy=remaining['math.interpret-elimination-identity-versus-contradiction'];
for(const d of [-2,-1,0,1,2])assert.match(result(xy,d,1),d?/平行 · 无解/:/重合 · 无穷多解/);
const tissue=remaining['biology.north-r358-edge-and-inside'];
for(const zoom of [0,1]){
 assert.match(result(tissue,58,0,zoom),/取样点在核内/);
 assert.match(result(tissue,58,1,zoom),/取样点在细胞外/);
}
const schedule=n=>Object.values(week).find(x=>x.model==='timetable885-'+n);
for(let t=15;t<=18;t++)assert(result(schedule(37),t,1).startsWith('We read from '+(t-12)+' to '+(t-11)+' every Friday.'));
for(let t=16;t<=21;t++)for(const town of [0,1]){
 const h=t-2*town;
 assert(result(schedule(49),t,town).includes(h>=16&&h<19?'正在开放':'未开放'));
}
assert.match(result(schedule(8),11,1),/swim at 11 on Sunday morning/);
assert.match(result(schedule(42),1,20),/English starts at 10:00/);
const skyWatch=science['science.r882.046'];
for(let n=1;n<=5;n++){
 const [before,after]=[0,1].map(k=>skyWatch.view([n,k],false));
 assert.notEqual(before[0],after[0]);
 assert.equal(before[1].includes('蓝点偏左下'),n===4);
 assert.equal(after[1].includes('蓝点偏右上'),n===4);
}
for(let n=0;n<=6;n++)for(let i=0;i<3;i++){
 assert.equal(result(science['science.r882.007'],n,i).includes('方向和距离都对上了'),n===2+2*i);
}
const rope=math['math.r885.002'];
assert.match(result(rope,7,0),/围不出面积/);
assert.match(result(rope,8,0),/少 2 格/);
const hand=math['math.r885.028'];
for(let n=12;n<=18;n++)if(n!==15)assert(result(hand,n,1).includes('跨了 '+(n+15)+' 厘米'));
const zero=math['math.r885.071'];
assert.match(result(zero,0,0),/横坐标为 0 时没有对应点/);
for(let angle=40;angle<=140;angle+=5){
 const feedback=result(math['math.r885.076'],angle,1);
 assert(feedback.includes('顶角所对弧为 '+2*angle+'°'),feedback);
 assert.equal(feedback.includes('整周减去'),angle>90,feedback);
}
