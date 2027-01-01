// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['civicmore','reading','pages','topics'].map(f=>own('handoff/R888/'+f+'.js')).join('\n')+'\n;[civicMore888Labs,reading888Labs,pages888Labs,labs888];',ctx);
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

const [civic,reading,pages,topics]=group;
const result=(e,...v)=>e.view(v,true).slice(1).join(' ');
for(const id of ['civics.cliff-village-stages','civics.saihanba-restoration','civics.shenzhen-open-pilot']){
 const compare=civic[id];
 for(let s=0;s<=100;s++)for(const k of compare.controls[1].labels.keys()){
  const [svg,note]=compare.view([s,k],true);
  assert(note.includes('分屏位置 '+s+'%，仅表示画面范围'),note);
  assert(note.includes(compare.controls[1].labels[k]),note);
  const clip=svg.match(/<clipPath [^>]*>(.*?)<\/clipPath>/)[1];
  const w=Number(clip.match(/width="([^"]+)"/)[1]);
  assert(Math.abs(w/360-s/100)<.00001,clip);
 }
}
const order=reading['english.beijing-six-lower-number-fixed-panels-as-the-command-requires'];
for(let n=1;n<=6;n++)for(let at=1;at<=3;at++)assert.equal(result(order,n,at,1).includes('三步顺序正确'),n===3);
const dictionary=reading['english.jieli4-reference-go-to-an-alphabet-heading-before-comparing-word-spelling'];
assert.match(result(dictionary,1,2,1),/查到了。pear · 梨/);
const passive=pages['english.sh8-appendix-present-passive-procedure-and-agent-credit'];
assert.match(result(passive,1,4,0),/The map is checked by Asha/);
assert.doesNotMatch(result(passive,1,4,1),/对应正确/);
const sound=pages['english.beijing-four-lower-compare-the-two-sounds-of-th-in-known-words'];
assert.match(result(sound,0,0,1),/three 和 thin.*θ.*this.*ð/);
const story=pages['english.ljpep-eight-upper-distinct-summary-selection'];
assert.match(result(story,2,0,1),/对应正确/);
const place=pages['english.bnu-nine-upper-choose-where-or-which-by-the-gap-after-a-place'];
assert.match(result(place,1,2,2),/which we visited/);
const early=n=>topics['science.r888.'+String(n).padStart(3,'0')];
for(let n=1;n<=6;n++)for(let m=1;m<=6;m++){
  for(const zoom of [0,1]){
    const [svg,note]=early(23).view([n,m,zoom],true);
    assert.equal(note.includes('本次能分开'),n>=m);
    assert(svg.includes(n>=m?'两点可辨':'一个亮斑'));
  }
}
for(let n=1;n<=8;n++)for(let m=2;m<=7;m++){
  assert(result(early(21),n,m,1).includes(n<m?'当前灯亮':'当前灯灭'));
  assert(result(early(21),n,m,0).includes('先按图中的规则预测'));
}
for(let a=0;a<=60;a+=10)for(let force=2;force<=5;force++){
  const value=Number(result(early(20),a,force).match(/长度约 ([\d.]+)/)[1]);
  assert(Math.abs(value-force*Math.cos(Math.PI*a/180))<=0.051);
}
for(let angle=0;angle<360;angle+=30)for(const reverse of [0,1]){
  const label=early(49).view([angle,reverse],false)[1];
  const arm=Math.cos(Math.PI*angle/180);
  assert(label.includes(Math.abs(arm)<1e-9?'转动作用为零':arm>0||reverse?'顺时针':'逆时针'),label);
}
for(let step=0;step<=8;step++){
 const label=early(52).view([step],false)[1];
 assert(label.includes('扩张峰向右移动 '+36*step+' 个图示单位，红点向右移动 '+11*step+' 个图示单位'),label);
}
for(let decrease=0;decrease<=50;decrease+=5)for(let growth=0;growth<=100;growth+=5){
  const expected=(100-decrease)*(100+growth)/100;
  const note=result(early(65),decrease,growth);
  assert(note.includes(' = '+expected+'。'));
  assert(note.includes(expected===100?'正好抵消':expected>100?'高于基期':'低于基期'));
}
