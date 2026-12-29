'use strict';

// NODE_PATH=/path/to/node_modules node tests/check_r833_labs.cjs [--all]
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const {JSDOM}=require('jsdom');
const read=p=>readFileSync(join(__dirname,'..',p),'utf8');
const {window}=new JSDOM('<!doctype html><html lang="zh"><body></body></html>',{runScripts:'outside-only'});
const {document}=window;
const titles=new Set(), labs=new Map(), factories=new Map();
for(const file of ['content/concepts','content/practice/concept-supplement','content/practice/grade-concepts',
  'handoff/R831/cards','handoff/R832/cards']) {
  const {cards,retired=[]}=JSON.parse(read(file+'.json'));
  for(const {subject,title} of cards) titles.add(subject+'/'+title);
  for(const name of retired) titles.delete(name);
}
for(const card of JSON.parse(read('content/standards/r833-math.json'))) {
  if(card.rule) titles.add('数学/'+card.title);
}
window.studyLabs={
  register(keys,build) {
    assert.equal(typeof build,'function');
    assert(keys.length);
    factories.set(keys[0],build);
    for(const key of keys) {
      assert(titles.has(key),'Unmatched card '+key);
      assert(!labs.has(key),'Duplicate lab '+key);
      labs.set(key,build);
    }
  }
};
window.eval(read('ui/math-labs.js'));
assert.equal(factories.size,7);
assert.equal(labs.size,12);
window.eval(read('ui/physics-labs.js'));
assert.equal(factories.size,13);
assert.equal(labs.size,30);

let tests=0;
const exhaustive=process.argv.includes('--all');
function check(key,build) {
  const root=build();
  document.body.replaceChildren(root);
  assert(root.matches('section.lab-widget'));
  for(const tag of ['h3','p']) assert(root.querySelector(tag)?.textContent.trim(),key);
  const inputs=[...root.querySelectorAll('label input[type=range]')];
  const output=root.querySelector('output[aria-live="polite"]');
  const svg=root.querySelector('svg[role=img]');
  assert(inputs.length && output?.textContent && svg?.children.length,key);
  assert.equal(root.querySelectorAll('input').length,inputs.length);
  assert.equal(root.querySelectorAll('[src], [href]').length,0);
  const initial=output.textContent;
  const [, , width,height]=svg.getAttribute('viewBox').split(' ').map(Number);
  function update(values,input=inputs[0]) {
    assert.equal(values.length,inputs.length,key);
    inputs.forEach((e,i)=>{
      e.value=values[i];
      assert.equal(e.valueAsNumber,values[i]);
      assert(e.validity.valid,key+' invalid step '+values[i]);
    });
    input.dispatchEvent(new window.Event('input',{bubbles:true}));
    const actual=output.textContent;
    const tag=key+' '+values.join(',');
    assert(actual&&svg.getAttribute('aria-label').includes(actual),tag);
    assert.doesNotMatch(svg.outerHTML,/NaN|Infinity|undefined|null/,tag);
    for(const e of svg.querySelectorAll('rect')) {
      assert(+e.getAttribute('height')>=0&&+e.getAttribute('width')>=0,tag);
    }
    for(const el of svg.querySelectorAll('text')) {
      const x=+el.getAttribute('x'), y=+el.getAttribute('y');
      assert(x>=0 && x<=width && y>=0 && y<=height,tag);
    }
    for(const el of inputs)assert.equal(+el.nextElementSibling.textContent,el.valueAsNumber,tag);
    if(key==='数学/二次函数的图像'&&values[0]!==0) {
      const [a,h,k]=values;
      const ys=Array.from({length:9},(_,i)=>a*(i-4-h)**2+k);
      assert(actual.includes('最小值为 '+Math.min(...ys)+'，最大值为 '+Math.max(...ys)+'。'),tag);
    }
    tests++;
    return actual;
  }
  const ranges=inputs.map(e=>[+e.min,+e.max,+e.step]);
  // Trigger every input separately so a missing event listener cannot pass.
  for(const [idx,input] of inputs.entries()) {
    const values=inputs.map(e=>e.valueAsNumber);
    values[idx]=values[idx]===+input.max?+input.min:+input.max;
    update(values,input);
  }
  function vary(values) {
    if(values.length===ranges.length) return void update(values);
    const [lo,hi,step]=ranges[values.length];
    const count=Math.round((hi-lo)/step);
    assert(count>0&&count<200,key);
    for(let n=0;n<=count;n+=exhaustive?1:count) vary([...values,Number((lo+n*step).toFixed(6))]);
  }
  vary([]);
  assert.equal(build().querySelector('output').textContent,initial,key+' leaked changes to the next instance');
  return update;
}
const checks=new Map();
for(const [key,build] of factories) checks.set(build,check(key,build));
function expect(name,params,re) {
  const render=checks.get(labs.get(name));
  assert(render,'Missing activity on '+name);
  assert.match(render(params),re,name);
}
expect('数学/分数的意义',[1,8],/8\/1 ＝ 16\/2/);
expect('数学/分数的基本性质',[4,3],/3\/4 ＝ 6\/8/);
expect('数学/周长与面积',[6],/36 平方厘米.*面积最大/);
expect('数学/按比分配',[3,2,6],/甲分得 18，乙分得 12/);
expect('数学/一元一次方程',[6,7,8],/x ＝ 1\/6/);
expect('数学/用方程解题',[3,4,19],/x ＝ 5/);
expect('数学/二次函数的图像',[0,-1,3],/水平直线.*都是 3/);
expect('数学/二次函数在限定范围内的最值',[-1,2,3],/最小值为 -33，最大值为 3/);
for(const angle of [90,270]) expect('数学/单位圆与三角函数值',[angle],/正切无定义/);
expect('数学/等差数列',[2,2,5],/＝ 30。/);
expect('数学/首尾配对求和',[8,0,9],/＝ 72。/);
expect('物理/杠杆平衡',[3,4,4,3],/120 N·cm.*120 N·cm。两边平衡/);
expect('科学/杠杆两边的平衡',[4,4,4,3],/左端先下沉/);
expect('物理/杠杆平衡',[3,2,4,3],/右端先下沉/);
expect('科学/电阻与欧姆定律',[0,8],/没有电流/);
expect('物理/电阻与欧姆定律',[6,12],/0.5 A/);
expect('科学/水的浮力',[600,1000],/上浮.*0.6 升/);
expect('物理/物体的浮沉条件',[1000,1000],/保持悬浮/);
expect('物理/排液与浮力',[1100,1000],/下沉/);
expect('物理/运动图像',[4,-2,3],/＝ -2 m\/s.*＝ 3 m。路程为 5 m/);
expect('物理/加速度与速度变化',[4,0,3],/＝ 12 m.*速度保持不变/);
expect('物理/匀变速直线运动的速度与位移',[0,-3,2],/＝ -6 m。路程为 6 m/);
expect('科学/能量转化与守恒',[2,6],/120 J.*80 J.*200 J/);
expect('物理/动能与势能',[1,10],/动能 ＝ 0 J/);
expect('物理/光的折射',[0,1,1.5],/折射角约 0°.*方向不变/);
expect('科学/光的折射',[40,1,1.5],/折射角约 25.374°.*靠近法线/);
expect('物理/全反射与临界角',[30,2,1],/达到临界角.*90°/);
expect('物理/全反射与临界角',[31,2,1],/发生全反射，反射角 31°/);
window.close();
console.log('R833 math and physics labs:',factories.size,'widgets,',labs.size,'card entries,',tests,'input checks');
