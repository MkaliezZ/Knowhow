// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['human','maths','reading','topics'].map(f=>own('handoff/R867/'+f+'.js')).join('\n')+'\n;[human867Labs,maths867Labs,reading867Labs,labs867];',ctx);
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

const [human,math,english,labor]=group;
const scene=(bank,key)=>Object.values(bank).find(o=>o.model===key).view;
const scale=scene(human,'human-867-scaleMap-geography.map-scale');
assert(scale([.5,0])[1].includes('0.125 千米'));
assert(scale([8,2])[1].includes('= 8 千米'));
const solar=scene(human,'human-867-solarPoint-geography.r845.001');
assert.match(solar([0,0])[1],/12 小时.*12 小时/);
assert.match(solar([3,85])[1],/0 小时.*24 小时/);
assert.match(scene(human,'human-867-meridian-geography.r846.002')([180,180])[1],/较小夹角 0°/);
const relay=scene(human,'human-867-relayMoon-geography.r848.002');
assert.match(relay([0,40,0])[1],/月球挡住/);
assert.match(relay([114,106,1])[1],/可通过中继星联系/);
assert.match(scene(human,'human-867-horizon-geography.r847.005')([58,28])[1],/超过桅顶/);
const tunnel=scene(math,'k867-bnu-eight-upper-tunnel');
assert.match(tunnel([0])[1],/还差 1000 米/);
assert.match(tunnel([1000])[1],/车尾也到出口/);
assert.match(scene(math,'k867-track-full-kilometres-after-laps')([5])[1],/累计 1500 米/);
assert.match(scene(math,'k867-clock-hand-meaning-half-hour')([12])[1],/04:00/);
assert.match(scene(math,'k867-elapsed-across-midnight-use-next-date')([10])[1],/周二.*10 分钟/);
assert.match(scene(math,'k867-bnu-seven-upper-timezone')([7])[1],/周二 19:00/);
assert.match(scene(english,'read867-34-0')([1,2,1],true)[1],/set up the chairs.*new setup/);
assert.match(scene(english,'read867-35-7')([1,2,2],true)[1],/Mon 10 am → Closed.*Tue 10 am → Open/);
for(const {model,view} of Object.values(english)){
  if(model.startsWith('read867-38-')){
    const answers=new Set();
    let correct=0;
    for(let i=1;i<=6;i++){
      const result=view([i,3,1],true);
      answers.add(result[1]);if(result[2].includes('三个位置都合适'))correct++;
    }
    assert.equal(answers.size,6,model);
    assert.equal(correct,1,model);
  }
  if(model.startsWith('read867-42-')){
    let changes=0;
    for(let i=1;i<=3;i++){
      const check=j=>view([i,j,2],true)[1].split(' · ').slice(-1)[0];
      if(check(0)!==check(1))changes++;
    }
    assert.equal(changes,1,model);
  }
}
const crumbs=scene(labor,'crumb-fall');
assert.match(crumbs([0,0])[1],/桌面 3 片，地面 2 片/);
assert.match(crumbs([1,2])[1],/桌面 0 片，地面 0 片/);
assert.notEqual(crumbs([1,2])[1],crumbs([0,2])[1]);
assert.match(scene(labor,'covered-desk')([1,1])[1],/原来的位置也擦到了/);
const wall=scene(labor,'holder-section');
for(let i=1;i<=4;i++)assert(wall([i,5])[1].includes('内宽 '+(10-2*i)+' 厘米'));
