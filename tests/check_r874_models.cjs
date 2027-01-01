// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['chemistry','science','practice','topics'].map(f=>own('handoff/R874/'+f+'.js')).join('\n')+'\n;[chemistry874Labs,science874Labs,practice874Labs,labs874];',ctx);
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

// Independent checkpoints at the boundaries pupils can test in these diagrams.
const sample=(bank,id,v)=>group[bank][id].view(v,true).slice(1).join(' ');
const extra=(n,v)=>Object.values(group[2]).find(e=>e.model.endsWith('-'+n)).view(v,true).slice(1).join(' ');
assert.match(sample(0,'chemistry.different-sensor-axes',[10,8,1,1]),/批次不同/);
assert.match(sample(0,'chemistry.beijing-nine-upper-bj-radiation',[1,5,3,1]),/5 条红外光路被吸收，3 条穿过/);
assert.match(sample(0,'chemistry.beijing9-lower-indigo',[3,7,2]),/质量分数 3\.5%/);
assert.match(sample(0,'chemistry.beijing9-lower-indigo',[4,7,1]),/质量分数 7%/);
const ship='science.earth-shape-evidence-and-model';
assert.match(sample(1,ship,[12,0]),/船底到帆顶/);
assert.match(sample(1,ship,[38,0]),/船体仍被海面挡住/);
assert.match(sample(1,'science.junior-single-cell-life-record',[28,0]),/食物进入个体/);
assert.match(extra(2,[2,3,3,1]),/显示牌停留在初值/);
assert.match(extra(10,[2,1,1]),/最早在第 2 步不同/);
assert.match(extra(25,[30,50,30]),/灯亮/);
assert.match(extra(25,[35,50,30]),/灯灭/);
assert.match(extra(25,[35,0,30]),/灯亮/);
assert.match(extra(32,[2,8,25,0]),/合成 6\.5/);
assert.match(extra(32,[2,8,25,1]),/合成 3\.5/);
assert.match(extra(33,[2,57,1]),/选中 乙/);
assert.match(extra(37,[16,12,20]),/两类并列/);
assert.match(extra(38,[4,15,2,0]),/绝对误差 3 分/);
for(const k of [0,1])for(let v=3;v<=9;v++)assert.equal(extra(41,[v,180,k]).includes('两端对齐'),v===6-k);
for(let width=2;width<=6;width++)for(let offset=0;offset<=8;offset++){
  assert.equal(extra(43,[offset,width,80]).includes('停在展台前'),width+offset>10);
}
assert.match(extra(48,[1,2,1,3]),/只剩 3 号/);
assert.match(sample(3,'labor.r874.008',[2,4]),/右边更高/);
assert.match(sample(3,'labor.r874.054',[3,9]),/实际移动 9 格/);
