// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+['cases','digital','storyboards','topics'].map(f=>own('handoff/R882/'+f+'.js')).join('\n')+'\n;[cases882Labs,digital882Labs,storyboard882Labs,labs882];',ctx);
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

// Read the model outputs without using their calculation helpers.
const values=(i,id)=>v=>group[i][id].view(v,true).slice(1).join(' ');
const section=values(0,'geography.r848.010');
for(let h=40;h<=120;h++)for(const [near,far] of [[70,85],[69,81],[50,100],[100,50]]){
 const a=(h*7+270)/10-near,b=(h*3+630)/10-far;
 const s=section([h,near,far]);
 const numbers=[...s.matchAll(/净空 (-?[\d.]+) m/g)].map(m=>+m[1]);
 assert.equal(numbers.length,2,s);
 assert(Math.abs(numbers[0]-a)<1e-6&&Math.abs(numbers[1]-b)<1e-6,s);
 assert.equal(s.includes('两处均有净空'),a>0&&b>0,s);
 if(Math.min(a,b)===0)assert(s.includes('擦顶没有余量'),s);
}
assert.match(values(0,'geography.r848.018')([6,0,1]),/缺一月，不能用零度填补/);
assert.match(values(0,'history.r847.001')([4,76,1]),/比原层晚/);
assert.match(values(0,'arts.register-layers-and-troubleshoot-a-color-print')([9,-5,1]),/水平偏 9、竖直偏 -5 格/);
assert.match(values(0,'practice.r849.021')([80,55]),/带长不够/);
const branches=values(1,'it.compare-candidate-tree-splits-on-labeled-training-cases');
assert.match(branches([1,0]),/甲乙各 2 张/);
assert.match(branches([0,0]),/4 张都是甲/);
const duty=values(2,'civics.class-role-learning');
for(let k=0;k<=6;k++)for(let j=1;j<=6;j++){
 const inspected=j<=k?1:[5,2,4,1,6,3].filter(x=>x>k).indexOf(j)+1;
 assert(duty([k,j,0]).includes('需查看 '+inspected+' 本'));
 assert(duty([k,j,1]).includes('已完成 '+k+' 次归位'));
}
assert.match(values(2,'it.r861b.026')([5,1]),/约 200 人.*不能用图上斜率/);
const boards=Object.entries(group[2]).filter(([key])=>key.startsWith('english.'));
assert.equal(boards.length,66);
for(const [id,entry] of boards){
 const texts=new Set(),orders=new Set();let correct=0;
 for(let n=1;n<=6;n++){
   const phrase=[];
   for(let v=1;v<=3;v++){
     const render=h=>entry.view([v,n,h],true);
     const [svg,summary,why]=render(0);
     assert.notEqual(entry.view([v,n,1],false)[0],entry.view([v,n,0],false)[0],id);
     assert.equal(render(1)[1].split('\n')[0],summary.split('\n')[0],id);
     if(why.includes('对齐 3 / 3'))correct++;
     const s=summary.split('\n')[0];texts.add(s);phrase.push(s);
   }
   orders.add(phrase.join(' '));
 }
 assert.equal(texts.size,3,id);
 assert.equal(orders.size,6,id);
 assert.equal(correct,3,id);
}
const mirror=values(3,'science.r882.037'),bottle=values(3,'science.r882.035');
for(let k=-2;k<=2;k++)assert(mirror([k]).includes('偏转 '+10*k+'°'));
for(let k=0;k<8;k++){
 const v=[k&1,(k>>1)&1,k>>2];assert(bottle(v).includes('减慢 '+v.reduce((a,b)=>a+b)+' 条'));
}
const sediment=values(3,'science.r882.042'),shelf=values(3,'science.r882.044');
for(let a=1;a<10;a++)for(let z=1;z<10;z++){
 const v=sediment([a,z]);
 assert(v.includes(a===z?'存量不变':a>z?'新增的 '+(a-z)+' 份':'带走的原有泥沙，共 '+(z-a)+' 份'),v);
}
for(let a=1;a<=4;a++)for(let z=1;z<=4;z++)assert(shelf([a,z]).includes('还剩 '+(12-a-z)+' 格'));
const splitFlow=values(3,'science.r882.054');
for(let v=4;v<=12;v++)for(const season of [0,1]){
 const a=splitFlow([v,season]),m=[...a.matchAll(/(\d+) 份/g)].map(x=>+x[1]);
 assert.equal(m.length,2,a);assert.equal(m[0]+m[1],v*10,a);
 assert.equal(m[0],v*(season?4:6),a);
}
const span=group[3]['science.r882.062'],valve=values(3,'science.r882.066');
for(let position=0;position<=10;position++)for(const [k,load] of [30,60,0].entries()){
 const [art,,answer]=span.view([position,k],true);
 assert(answer.includes('两端合计 '+(90+load)+' 牛'),answer);
 const forces=Array.from(art.matchAll(/>([0-9]+) 牛<\/text>/g),m=>+m[1]);
 assert.deepEqual(forces,[45+load*(10-position)/10,45+load*position/10]);
}
for(const side of [0,1]){
 assert(valve([0,side]).includes('动脉瓣关闭'));
 assert(valve([1,side]).includes('房室瓣关闭'));
}
const transfer=values(3,'science.r882.074');
for(let a=10;a<=20;a++)for(let b=10;b<=20;b++){
 const s=transfer([a,b]);
 assert(s.includes('第一步得到 '+a*100+' 份')&&s.includes('最终为 '+a*b+' 份'),s);
 assert.equal(+s.match(/占起点 ([.\d]+)%/)[1],a*b/100);
}
