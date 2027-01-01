// Exercise every registered drawing. Use the full grid on small controls and boundary, start and midpoint combinations on large ones.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const own=f=>fs.readFileSync(f,'utf8');
const script=own('handoff/R849/projects.js').split('const projectLabs')[0].replace('labs[id]={title,model,run','labs[id]={title,model,prompt,controls,view,run')+'\n'+own('handoff/R851/language.js')+'\n'+own('handoff/R880/english.js')+'\n';
const ctx=vm.createContext({});
const group=vm.runInContext(script+own('handoff/R886/reading.js')+'\n'+['stats','quantity','topics'].map(f=>own('handoff/R891/'+f+'.js')).join('\n')+'\n;[stats891Labs,quantity891Labs,labs891];',ctx);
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

const bank=group[0];
const index={
  "g14": "math.bnu-five-lower-net-cut",
  "g15": "math.bnu-seven-upper-cuts",
  "g17": "math.pep3a-fold-overlap",
  "g18": "math.bnu-five-lower-sides-total",
  "g2": "math.bound-a-circle-area-with-full-and-boundary-grid-cells",
  "g21": "math.locate-a-point-light-from-two-object-shadow-rays",
  "g22": "math.select-the-covered-faces-of-a-solid-from-its-views-and-purpose",
  "g25": "math.bnu-seven-upper-corner",
  "g5": "math.pep6b-open-hat",
  "g7": "math.compute-a-triangular-tent-cover-from-sloping-width-and-selected-faces",
  "g8": "math.calculate-minor-and-major-circular-segment-areas-from-sector-minus-triangle",
  "g9": "math.tangram-area-not-pieces",
  "s1": "math.jj4a-pa-mean-change",
  "s16": "math.describe-histogram-location-gaps-and-tail-without-raw-values",
  "s17": "math.distinguish-group-midpoint-approximation-from-sampling-uncertainty",
  "s18": "math.recover-a-batch-success-count-from-cumulative-trial-records",
  "s19": "math.distinguish-known-failures-from-unreadable-trial-records",
  "s2": "math.bnu-eight-upper-mean-outlier",
  "s27": "math.update-both-margins-on-a-two-way-table-after-one-cell-count-changes",
  "s31": "math.count-events-separately",
  "s32": "math.five-multiple-card-count",
  "s34": "math.exhibit-distinct-middle-spreads-despite-equal-means-and-variances",
  "s37": "math.jj4a-pa-drop-extremes",
  "s39": "math.recompute-mean-and-variance-after-trimming-one-extreme-at-each-end",
  "s40": "math.remove-one-high-and-one-low-score-without-dropping-all-ties",
  "s41": "math.judges-trim-denominator",
  "s46": "math.complete-and-audit-a-two-stage-outcome-grid",
  "s50": "math.build-a-simple-inheritance-table-with-equal-parental-contributions",
  "s52": "math.paired-spinner-subdivision",
  "s53": "math.repeated-label-tie-allocation",
  "s55": "math.compare-win-shares-when-a-tied-round-is-replayed",
  "s63": "math.diagnose-marked-sample-bias-in-display",
  "s65": "math.pep6a-sport-query",
  "s71": "math.match-physical-measurement-records-by-id-before-analyzing-two-variables",
  "s74": "math.compare-average-fall-distance-as-an-inverse-indicator-of-reaction-speed",
  "s79": "math.bnu-two-upper-border-split",
  "s8": "math.keep-the-number-of-groups-and-comparison-rules-fixed",
  "s80": "math.hollow-dot-growth",
  "s81": "math.jj4a-corner-lights",
  "s91": "math.count-overlapping-qualifiers-once-in-an-event-union"
};
const readout=(k,v)=>bank[index[k]].view(v,true).slice(1).join('');
const check=(k,v,pattern)=>assert.match(readout(k,v),pattern,k+' '+v+' '+readout(k,v));
const byRole={labels:0,ranges:0,taps:0,grips:0};
const offShape=[],blank=[];
for(const [id,item]of [...Object.entries(bank),...Object.entries(group[1])]){
 const values=item.controls.map(s=>s.start),[shape]=item.view(values,false);
 assert.match(shape,/data-control|data-tap/);
 byRole.taps+=(shape.match(/data-tap=/g)||[]).length;
 byRole.grips+=(shape.match(/data-control=/g)||[]).length;
 for(const [i,s]of item.controls.entries()){
  byRole[s.labels?'labels':'ranges']++;
  const steps=s.labels?s.labels.map((_,k)=>k):[s.min,s.max,s.start];
  const pv=steps.map(v=>item.view(values.map((a,z)=>i===z?v:a),false));
  const variation=new Set(pv.map(([h])=>h.replace(/<text[^>]*>[^<]*<\/text>/g,'').replace(/data-[^=]+="[^"]+"/g,'')));
  if(variation.size<2)offShape.push([id,i]);
  const spoken=new Set(pv.map(([h,a,b])=>a+' '+b));
  if(spoken.size<2)blank.push([id,i]);
 }
}
console.log('Inputs and initial targets',byRole,'no non-text changes',offShape,'readout static at defaults',blank);
assert.deepEqual(offShape,[]);assert.deepEqual(blank,[]);
const cases=[
 ['g2',[1,0],/48 cm²/],['g2',[1,100],/68 cm²/],['g9',[1,1],/4÷16＝1\/4/],['g21',[1,0,4],/排除/],['g25',[3,2],/31/],['g22',[2,2],/40/],['g18',[2,1],/88/],['g17',[1,0],/重叠|两格/],['g8',[2,0],/11/],['g5',[1,0],/192/],['g7',[2,3],/15.84/],
 ['s1',[1,11],/5毫米/],['s2',[1,0],/9.6/],['s8',[2,2],/平方和 0/],['s17',[0,0],/920/],['s18',[2,18],/40%/],['s19',[0,0],/60%/],['s27',[1,1,1],/45/],['s31',[12,1],/35 人/],['s34',[3,0,1],/四分位距 0/],['s34',[3,0,2],/四分位距 6/],['s39',[2,4,0],/2.667/],['s40',[2,4,0],/9 分/],['s52',[2,4],/3\/16/],['s53',[2,2],/5\/9/],['s55',[1,2],/1\/2/],['s63',[1,5],/偏小/],['s65',[2,1],/差 5/],['s71',[1,1,1],/一对/],['s74',[1,2],/18 cm/],['s79',[2,4],/12/],['s80',[2,6],/20/],['s81',[2,9],/32/],['s91',[3,4,0],/7 张/]
];
for(const [k,v,p]of cases){
 const controls=bank[index[k]].controls;
 const all=controls.length===v.length&&controls.every((q,i)=>q.labels?q.labels[v[i]]:q.min<=v[i]&&v[i]<=q.max);
 assert(all,k);check(k,v,p);
}
let counter=0;
for(const [idx,value] of [1,4,16,4,2,1,2,2].entries()){
 check('g9',[idx,1],new RegExp('占 '+value+'÷16＝'));counter++;
}
for(const [k,n]of ['g14','g15'].map(k=>[k,7]))for(let j=1;j<=n;j++){
 const diagram=bank[index[k]].view([2,j],true)[0];
 assert.equal((diagram.match(/<circle /g)||[]).length,2);
 check(k,[2,j],new RegExp('7 条。第 '+j+' 号'));counter++;
}
for(const [k,expected]of Object.entries({s32:[3,2,5],s46:[3,2,1],s50:[2,2,3,2],s52:[12,4,3],s53:[4,1,5]})){
 const q=bank[index[k]];
 for(const [i,total]of expected.entries())for(let j=1;j<=q.controls[1].max;j++){
  const diagram=q.view([i,j],true)[0];
  assert(diagram.includes('>'+total+' 格<'),k+' '+i+' '+j);counter++;
 }
}
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){
 const raw=[1,9,10,0],n=raw.filter((v,i)=>i+1>=Math.min(a,b)&&i+1<=Math.max(a,b)).reduce((x,y)=>x+y,0);
 check('s16',[a,b],new RegExp('共 '+n+' 条，占 '+5*n+'%'));counter++;
}
for(let j=0;j<=12;j++){
 const yy=new Set();
 for(const [row,n]of [16,14,12].entries())for(let i=0;i<n;i++)yy.add((i+row*j)%35);
 check('s31',[j,1],new RegExp('当前 '+yy.size+' 人获评'));counter++;
}
for(const [key,values]of Object.entries({s37:[80,85,88,91,96],s39:[1,3,5,7,14],s40:[6,8,9,10,10],s41:[6,8,8,8,10]}))for(let k=0;k<5;k++)for(let adjustment=-3;adjustment<=3;adjustment++){
 const a=values.slice();
 a[k]=Math.max(0,Math.min(a[k]+adjustment,key==='s37'?100:key==='s39'?20:10));a.sort((x,y)=>x-y);
 const keep=a.slice(1,4),mean=keep.reduce((x,y)=>x+y,0)/3;
 const variance=keep.reduce((x,y)=>x+y*y,0)/3-mean**2;
 assert(readout(key,[2,k,adjustment]).includes('≈ '+Number(mean.toFixed(3))+' 分。'));
 assert(readout(key,[2,k,adjustment]).includes('方差约 '+Number(variance.toFixed(3))+' 分²。'));counter++;
}
console.log(cases.length,'specific reference points and',counter,'independent checks passed');
const detail=(i,id,v,rx)=>assert.match(group[i][id].view(v,true).slice(1).join(' '),rx,id);
detail(1,'math.degree-borrow-across-empty-minutes',[23,2],/27° 45′ 37″/);
detail(1,'math.combine-field-production-by-multiplying-each-area-by-its-own-yield-rate',[5,4,6],/50 ÷ 10 ＝ 5/);
detail(1,'math.sh54-2b-move-one-place-value-counter',[1,1],/351 − 10 ＋ 100 ＝ 441/);
detail(1,'math.bnu-seven-upper-calendar',[11,2],/3 ＋ 19 ＝ 22/);
detail(1,'math.common-water-mix-compare',[9,2],/这个配比相同/);
detail(1,'math.compare-mixture-by-sugar-water-ratio',[4,1],/比值 2\/9/);
detail(1,'math.bnu-eight-lower-tourist',[16,2],/两方案同价/);
detail(1,'math.compare-a-connecting-route-with-a-direct-route-between-the-same-places',[320,2],/620 ＋ 320 − 810 ＝ 130/);
detail(1,'math.sh54-1b-clock-hand-length',[65,2],/1 时 5 分/);
detail(2,'english.r891.002',[2,1],/A big red balloon/);
detail(2,'english.r891.004',[1,0,1],/On the bed\? Yes!/);
detail(2,'english.r891.034',[2,1],/没有超过允许的量/);
detail(2,'english.r891.034',[4,1],/仍有数量限制/);
detail(2,'english.r891.037',[7,1],/北京是 summer，悉尼是 winter/);
detail(2,'english.r891.046',[3,1],/不能说 all weekend/);
detail(2,'english.r891.048',[1,3],/There was only one hall\. There are three now/);
detail(2,'english.r891.067',[1,1],/the population of B/);
detail(2,'english.r891.075',[3,5],/共同时间为 2 小时/);
detail(2,'english.r891.078',[3,1],/She is reading the book/);
detail(2,'english.r891.078',[6,1],/She has finished the book/);
detail(2,'english.r891.080',[3,5,1],/资料不支持/);
detail(2,'english.r891.086',[1,2],/across the lake by Mia/);
detail(2,'english.r891.088',[1,2],/Will the maps be sent\? Yes, they will/);
detail(2,'english.r891.090',[3,0],/Each has a number/);
detail(2,'english.r891.091',[5,5],/Blue has caught up with Red/);
detail(2,'english.r891.091',[6,5],/Blue has passed Red/);
