// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['geography','physics','models','topics'].map(f=>own('handoff/R883/'+f+'.js')).join('\n')+'\n;[geography883Labs,physics883Labs,models883Labs,labs883];',ctx);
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

// Independent checks operate on the same strings and figures the reader displays.
const read=id=>{
 const entry=group.find(b=>Object.hasOwn(b,id))?.[id];assert(entry?.view,id);
 return (...v)=>entry.view(v,true).slice(1).join(' ');
};
const station=read('geography.gded7-upper-mountain');
for(let h=200;h<=5000;h+=100)for(const v of [-10,1,14,26,35]){
 const result=station(h,v);
 assert(result.includes('高差 '+(h-200)+' m'),result);
 assert(result.includes('测站约 '+((v*100-(h-200)*.6)/100)+' ℃'),result);
}
const water=read('geography.beijing-water-balance-row');
for(const x of [1,17.3,35.5])for(const y of [6,17.3,39.3])assert(water(x,y,0).includes('= '+(+((x-y).toFixed(1)))+'亿'));
const resistance=read('physics.distinguish-an-adjustment-range-from-rated-current');
for(let p=0;p<=100;p+=5)for(const label of [0,1])assert(resistance(p,label).includes('= '+(label?20:40)*p/100+' Ω'));
const pinhole=read('physics.jiaoke8-upper-pinhole');
for(let a=6;a<=14;a++)for(let b=6;b<=14;b++){
 const y=pinhole(a,b,0).match(/像高约 ([.\d]+) 格/);
 assert(y&&Math.abs(+y[1]-4.2*b/a)<.0051,pinhole(a,b,0));
}
const pump=read('physics.trace-check-valves-through-two-strokes-of-a-model-pump');
assert(pump(3,0,2).includes('回流'));assert(!pump(3,0,0).includes('出口关闭不严'));
const roll=read('physics.extrapolate-cart-resistance-with-matched-entry-speed');
assert(roll(3,0).includes('乙滑行 4.5 m'));assert(roll(4,0).includes('入口速度不同'));
const approach=read('math.perpendicular-motion-minimum-separation');
for(let stop=2;stop<=8;stop++){
 const ds=Array.from({length:stop*4+1},(_,n)=>Math.hypot(7-n/4,3-n/4));
 const min=Math.min(...ds),at=ds.indexOf(min)/4;
 for(let q=0;q<=32;q++){
   const s=approach(q/4,stop);
   assert(s.includes('内在 '+at+' s 最近，最短距离约 '+Number(min.toFixed(2))+' m'),s);
   assert.equal(s.includes('超出绿色记录区'),q>4*stop);
 }
}
const repair=read('math.recover-a-circular-arcs-radius-from-three-grid-points');
let ok=0;
for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let r=2;r<=5;r++){
 if(repair(x,y,r,1).includes('三点全部吻合')){assert.deepEqual([x,y,r],[1,-1,4]);ok++}
}
assert.equal(ok,1);
const blocks=read('math.bnu-four-lower-column-cross');
for(let h=0;h<=3;h++)for(let k=0;k<=3;k++){
 const s=blocks(h,k,1);
 assert(s.includes('共 '+(4+k+h)+' 块'),s);
 assert(s.includes('正面 1、'+Math.max(k,h)+'、1 层，右面 '+Math.max(1,k)+'、'+Math.max(1,h)+' 层'),s);
}
const triangles=read('math.pep5a-angle-fan');
for(let n=4;n<=10;n++){
 const s=triangles(n,n-3);assert(s.includes('内角和为 '+(n-2)*180+'°'),s);
}
const balance=read('math.linear-balance');
for(let left=0;left<=3;left++)for(let right=0;right<=3;right++)for(let q=0;q<=1;q++)
 assert.equal(balance(left,right,q).includes('原解已不能'),left!==right);
const books=read('english.r873.061');
for(let n=1;n<=4;n++)for(let k=0;k<=1;k++)assert(books(n,k).startsWith((n===1?'There is a book':'There are '+n+' books')+' on the '+(k?'table':'shelf')+'.'));
const prefer=read('english.fltrp-seven-upper-distinct-preference-order');
for(const k of [0,1]){
 assert(prefer(0,k).startsWith('I prefer apples to pears.'));
 assert(prefer(1,k).startsWith('I prefer pears to apples.'));
}
const paper=read('practice.r883.035'), survey=read('practice.r883.067');
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)assert(paper(a,b).includes('乙共用 '+(20+a+b)+' 张'),paper(a,b));
for(let n=1;n<=5;n++){
 const s=survey(n);
 assert(s.includes('只步行 '+(6-n)+' 人')&&s.includes('只打球 '+(5-n)+' 人')&&s.includes('两项都无 '+(n-1)+' 人'),s);
}
