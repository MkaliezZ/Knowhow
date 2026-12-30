// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run');
const ctx=vm.createContext({});
const group=vm.runInContext(script+['civics','maths','reading','topics'].map(f=>own('handoff/R866/'+f+'.js')).join('\n')+'\n;[civics866Labs,maths866Labs,reading866Labs,labs866];',ctx);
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

const [civics,math,english,sports]=group;
const scene=(bank,model)=>Object.values(bank).find(x=>x.model===model).view;
const axis=scene(civics,'civics-866-axis-read-public-statistical-bars-with-their-axis-origin-and-unit');
assert.match(axis([0,150])[1],/2\.5 倍/);
assert.match(axis([55,150])[1],/比约 19。实际乙是甲的 2\.5 倍/);
const roof=scene(civics,'civics-866-roofDesign-test-a-housing-design-against-local-conditions');
assert.match(roof([0,0,0])[1],/无坡度/);
assert.match(roof([6,1,1])[1],/降雨情况待查.*材料依据缺失/);
const due=scene(civics,'civics-866-due-screen-break-prompt');
assert.match(due([30,25,1])[1],/挤掉了 5 分钟/);
assert.match(due([0,5,0])[1],/尚有 5 分钟/);
assert.match(scene(math,'j866-sampling-without-replacement')([1])[1],/2 号已经取走/);
assert.match(scene(math,'j866-compare-switching-after-informed-reveal')([2])[1],/首次选空.*奖品只能在余下/);
assert.match(scene(math,'j866-pep6a-pigeon-classes')([13])[1],/第 13 人必须与至少一位同月/);
assert.match(scene(math,'j866-audit-equal-draw-chances-when-list-rows-repeat-a-person')([0])[1],/个人机会也是两倍/);
assert.match(scene(english,'read866-20-9')([1,1,1])[1],/Mia and I became friends/);
assert.match(scene(english,'read866-23-5')([1,1,2])[1],/She was generous/);
assert.match(scene(english,'read866-30-0')([1,1,1])[1],/I get up at six. → What about you/);
assert.match(scene(english,'read866-31-0')([2,0,1],true)[2],/材料对应。判断合适/);
for (const entry of Object.values(english)){
  const {model,view}=entry;
  if(model.startsWith('read866-32-')){
    for(const q of [0,1]){
      const answers=[1,2].map(v=>view([q,v,2],true));
      assert.equal(answers.filter(a=>a[2].startsWith('问到了。')).length,1,model);
      assert.notEqual(answers[0][1].split(' → ')[1],answers[1][1].split(' → ')[1],model);
    }
  }
  if(model.startsWith('read866-33-')){
    const solutions=[];
    for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++)
      if(view([a,b,c,0],true)[2].startsWith('对应 3 / 3'))solutions.push([a,b,c]);
    assert.equal(solutions.length,1,model);
    assert.equal(new Set(solutions[0]).size,3,model);
  }
}
const degrees=scene(sports,'goal-aperture');
const angle=(x,y)=>Number(degrees([x,y])[1].match(/[\d.]+/)[0]);
for(let y=5;y<=12;y++)for(let x=0;x<=4;x++){
  assert.equal(angle(x,y),angle(-x,y));
  if(x)assert(angle(x,y)<angle(x-1,y));
}
assert(angle(0,5)>angle(0,12));
assert.match(scene(sports,'flight-contact')([6,1])[1],/两脚都离地/);
const clock=scene(sports,'volley-service-clock');
for(let t=0;t<=4;t++)for(let n=5;n<=14;n++)assert(clock([t,n])[1].endsWith('= '+(n-t)+' 秒'));
