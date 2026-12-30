// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['history','maths','reading','topics'].map(f=>own('handoff/R865/'+f+'.js')).join('\n')+'\n;[history865Labs,maths865Labs,reading865Labs,labs865];',ctx);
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

// Exercise the subject rules independently of the generic drawing checks.
const [history,maths,english,arts]=group;
const scene=(bank,n,prefix=false)=>{
 const hit=Object.values(bank).filter(x=>prefix?x.model.startsWith(n):x.model===n);
 assert.equal(hit.length,1,n);
 return (v,reveal=false)=>hit[0].view(v,reveal);
};
const water=scene(history,'history-865-canals-dujian',true);
for(let n=1;n<=12;n++)for(let u=1;u<=8;u++){
 const split=water([n,u,1])[1].match(/^(\d+) 份 = (\d+) 份引水 \+ (\d+) 份其余来水/);
 assert(split);
 assert.equal(+split[1],n);
 assert.equal(+split[2],Math.min(n,u));
 assert.equal(+split[3],n-Math.min(n,u));
}
const arch=scene(history,'history-865-bridgeZhao-',true);
assert.match(arch([0,0])[1],/假设对照/);
assert.match(arch([1,10])[1],/过水空间/);
const vote=scene(history,'history-865-charterVote-',true);
assert.match(vote([6,1])[1],/7 \/ 10。超过半数/);
assert.match(vote([0,0])[1],/0 \/ 3。未超过半数/);
const mass=scene(maths,'h865-sector-smaller-whole',true);
for(let total=40;total<=120;total+=5)assert(mass([total])[1].includes('＝'+total*.4+' 千克'));
const scope=scene(english,'read865-6-6');
assert.match(scope([1,1,1],true)[2],/8 到 6 是降/);
const voices=scene(english,'read865-5-98');
assert.match(voices([1,0,1],true)[2],/句子定位正确。记录符合原话/);
assert.match(voices([0,1,1],true)[2],/第二句|第2句/);
const lookup=scene(english,'read865-11-45');
assert.match(lookup([1,0,1],true)[1],/Night · Student → \$5/);
const choice=scene(english,'read865-17-13');
for(const [state,count] of [[[0,0,2],3],[[1,0,2],2],[[0,1,2],2],[[1,1,2],1]])assert.match(choice(state)[1],new RegExp('筛后 '+count));
assert.match(choice([1,1,2],true)[2],/两项都满足/);
const groups=scene(english,'read865-49-0');
assert.match(groups([0,0,0])[1],/4 \/ 5/);
assert.match(groups([1,0,1])[1],/80%/);
assert.match(groups([1,1,1])[1],/60%/);
assert.match(scene(english,'read865-12-40')([1,2,0],true)[2],/依据找对了。便笺切题/);
assert.match(scene(english,'read865-10-38')([1,1,0],true)[1],/quite → to a degree/);
const flip=scene(arts,'digital-flip-axis');
for(let i=-3;i<=3;i++)assert.match(flip([1,i])[1],new RegExp('偏移 '+i+' 格'));
const book=scene(arts,'folded-folio-imposition');
assert.match(book([0,0])[1],/左封底右封面/);
assert.match(book([1,3])[1],/封底/);
