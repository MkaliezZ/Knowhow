"""Render the offline V022 teacher demonstration for the R755 workbook."""
import json


def moves(n, start=0, goal=2, via=1):
    """Yield disk number, source and target for each legal move."""
    if n:
        yield from moves(n - 1, start, via, goal)
        yield [n, start, goal]
        yield from moves(n - 1, via, goal, start)


def render():
    paths = {n: list(moves(n)) for n in (3, 4)}
    return PAGE.replace('@@paths@@', json.dumps(paths, separators=(',', ':'))).encode('utf-8')


PAGE = """<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>V022 汉诺塔 · 教师演示</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f1f6f7;color:#15394b;font:16px/1.6 system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
main{max-width:870px;margin:auto;padding:20px}
nav,.row{display:flex;gap:9px;flex-wrap:wrap;align-items:center;justify-content:space-between}
a,strong,summary{color:#00665e}nav{font-size:.94rem}a{text-underline-offset:.2em}
h1{margin:16px 0 4px;font-size:clamp(1.5rem,4vw,2rem);line-height:1.3}
p{margin:.4em 0}section,details{background:white;border:1px solid #c2d6dc;border-radius:12px;padding:18px;margin:15px 0}
button,select{color:inherit;font:inherit;border:1px solid #83a5af;border-radius:8px;background:white;padding:7px 12px;min-height:44px}
button,select,summary{cursor:pointer}button:disabled{cursor:default;opacity:.48}
button:enabled:hover{background:#e9f7f5}button:focus-visible,summary:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #b54e00;outline-offset:2px}
#play{background:#00665e;color:white;border-color:#00665e}#play:enabled:hover{background:#004943}
#rods,.phases{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px}
.rod{padding:7px 0 8px;display:flex;flex-direction:column;align-items:center;gap:4px;font-weight:bold}
.rod[aria-pressed=true]{box-shadow:inset 0 0 0 2px #00665e;background:#def3ee}
.stack{position:relative;width:95%;height:149px;border-bottom:6px solid #5b7680;display:flex;flex-direction:column-reverse;align-items:center}
.stack::before{content:"";width:7px;position:absolute;inset:4px auto 0;background:#9ab1b6;border-radius:4px 4px 0 0;left:calc(50% - 3.5px)}
.disk{position:relative;display:block;background:var(--paint);width:var(--size);color:white;border:1px solid #183d4e;border-radius:7px;margin-top:2px;line-height:27px;font-size:16px;font-weight:700}
.phases span{text-align:center;border-bottom:4px solid #d9e5e8;padding:5px 1px;font-size:.95rem}
.phases .active{color:#005f57;font-weight:bold;border-color:currentColor;background:#e6f6f2}
.phases .active:nth-child(2){background:#fff1de;color:#894000}
#notice{padding:10px 12px;border-left:4px solid #00665e;background:#eef7f6;margin:12px 0;font-weight:600}
.controls{justify-content:flex-start}.controls button{flex:1 0 auto}
small,.note{font-size:.9rem;color:#42606c;display:block;margin-top:10px}
summary{font-weight:700}#last{font-variant-numeric:tabular-nums}
@media(max-width:520px){
 main{padding:12px}section,details{padding:11px}.row,.phases,#rods{gap:5px}
 .controls{display:grid;grid-template-columns:1fr 1fr}.controls button{padding-inline:5px}
 .controls #bridge{grid-column:1/-1}.phases span{font-size:.83rem}
}
@page{size:A4;margin:16mm}
@media print{
 body,main{background:white;margin:0;padding:0;font-size:11pt}
 nav a,nav button,.controls,.help,#sizeLabel,summary{display:none}
 section,details{padding:10px;break-inside:avoid;border:1px solid #536b75}
 #rods,.phases{gap:12px}.rod,.disk,.stack::before,.phases .active{-webkit-print-color-adjust:exact;print-color-adjust:exact}
 .disk{background:white!important;color:black;border:2px solid #243e4a}
 h1{font-size:18pt}h1,p{margin:5pt 0}
}
</style>
<main>
<nav><a href="index.html">← 返回教师首页</a><strong>V022 · 教师演示与答案</strong><button id="print">打印</button></nav>
<h1>汉诺塔的中间一步</h1>
<p>把甲柱上的圆盘全部移到丙柱，乙柱可以暂放圆盘。每步只移一个顶盘，大盘不能压小盘。编号越大，盘越大。</p>
<section aria-label="汉诺塔操作区">
<div class="row">
<label id="sizeLabel">盘数 <select id="size"><option value="3">3 个盘</option><option value="4">4 个盘</option></select></label>
<strong id="count"></strong><span id="last"></span>
</div>
<div class="phases" id="phases">
<span>① 上层移到乙</span><span>② 移动底盘</span><span>③ 上层移到丙</span>
</div>
<div id="rods">
<button class="rod"><span class="stack"></span>甲柱</button>
<button class="rod"><span class="stack"></span>乙柱</button>
<button class="rod"><span class="stack"></span>丙柱</button>
</div>
<div id="notice" role="status" aria-live="polite"></div>
<div class="row controls">
<button id="play">自动演示</button><button id="next">下一步</button>
<button id="undo">退一步</button><button id="reset">复位</button>
<button id="bridge">跳到上层搬完</button>
</div>
<small class="help">手动操作时先选起点，再选终点。再点起点可取消。键盘按 1、2、3 选柱，Esc 取消选择或暂停。跳转会用示范步骤替换当前走法。</small>
</section>
<details id="guide"><summary>展开教师讲解与参考答案</summary>
<p><strong>三盘 · 基础</strong>　先把上面的两个盘从甲移到乙。此时丙柱为空，应把甲柱的 3 号盘移到丙柱，再把两个小盘从乙移到丙。分三段数，3＋1＋3＝7 步。</p>
<p><strong>四盘 · 迁移</strong>　两个搬三盘的子任务各用 7 步，都没搬第 4 个盘。中间还要把它从甲移到丙，合计 7＋1＋7＝15 步。请学生指出只算 14 步漏掉了哪次移动。</p>
<p>只搬一个盘时直接移动一次。每多一个盘，就要先腾空底盘，再移动底盘，最后把上层放回去。自由尝试可能走得更长。</p>
</details>
<p class="note">人教中图版高二《选择性必修1 数据与数据结构》印刷第131页，国家平台图138。汉诺塔拆分方法见该页。三盘、四盘的课堂任务另设，供高三选修模块1「算法初步」内容要求1.5复习。沪科教版选修册原页仍待核。</p>
</main>
<script id="data" type="application/json">@@paths@@</script>
<script>
'use strict';
const byId = id => document.getElementById(id);
const paths = JSON.parse(byId('data').textContent);
const rods = [...document.querySelectorAll('.rod')];
const names = '甲乙丙', paints = ['#2369a2','#00786b','#75508c','#aa4b12'];
let n, path, stacks, historySteps, selected = null, timer = null;
function stop(){
  clearInterval(timer);
  timer = null;
}
function render(message=''){
  const done = stacks[2].length === n, steps = historySteps.length;
  const standard = historySteps.every(([d,a,b],i) => {
    const action = path[i];
    return action && d === action[0] && a === action[1] && b === action[2];
  });
  const middle = Math.floor(path.length / 2);
  const phase = !standard || done ? -1 : steps < middle ? 0 : steps === middle ? 1 : 2;
  [...byId('phases').children].forEach((part,i) => part.classList.toggle('active', i === phase));
  byId('count').textContent = n+' 个盘 · 已走 '+steps+' 步';
  const last = historySteps[steps-1];
  byId('last').textContent = last ? last[0]+' 号盘　'+names[last[1]]+' → '+names[last[2]] : '目标为丙柱';
  rods.forEach((rod,i) => {
    rod.setAttribute('aria-pressed', String(i === selected));
    const label = stacks[i].length ? '从下到上为 '+stacks[i].join('、')+' 号盘' : '空柱';
    rod.setAttribute('aria-label', names[i]+'柱，'+label);
    const holder = rod.firstElementChild;
    holder.replaceChildren();
    stacks[i].forEach(d => {
      const disk = document.createElement('span');
      disk.className = 'disk';
      disk.textContent = d;
      disk.style.setProperty('--size', (97-17*(n-d))+'%');
      disk.style.setProperty('--paint', paints[d-1]);
      holder.appendChild(disk);
    });
  });
  byId('undo').disabled = !steps;
  byId('play').disabled = done || !standard;
  byId('play').textContent = timer === null ? '自动演示' : '暂停';
  byId('next').disabled = done || !standard;
  const hint = done ? '完成！圆盘已全部移到丙柱。试着把这次的步数分成三段。'
    : selected !== null ? '已选'+names[selected]+'柱，请选目标柱。'
    : !standard ? '当前是自由走法。可继续手动移动，退回示范路线或复位后再演示。'
    : phase === 1 ? '上层已经搬完。两个子任务之间，哪一个盘还没动过？'
    : phase === 2 ? '底盘已就位。把上面的 '+(n-1)+' 个盘从乙柱移到丙柱。'
    : '第一段先把上面的 '+(n-1)+' 个盘从甲柱移到乙柱。';
  byId('notice').textContent = message || hint;
}
function record(action){
  const [d,a,b] = action;
  stacks[a].pop();
  stacks[b].push(d);
  historySteps.push(action);
}
function reset(jump=false){
  stop(); selected = null;
  n = Number(byId('size').value);
  path = paths[n];
  stacks = [Array.from({length:n},(_,i)=>n-i), [], []];
  historySteps = [];
  if (jump) path.slice(0,Math.floor(path.length/2)).forEach(record);
  render();
}
function choose(i){
  stop();
  if (selected === null){
    if (!stacks[i].length) return render('这根柱子是空的，请选有盘的柱子。');
    selected = i;
  } else if (selected === i){
    selected = null;
  } else {
    const d = stacks[selected][stacks[selected].length-1];
    if (stacks[i].length && d > stacks[i][stacks[i].length-1])
      return render('大盘不能压小盘。起点仍选中，请换一个目标柱或取消。');
    record([d,selected,i]);
    selected = null;
  }
  render();
}
function advance(){
  selected = null;
  record(path[historySteps.length]);
  if (historySteps.length === Math.floor(path.length/2) || historySteps.length === path.length) stop();
  render();
}
rods.forEach((rod,i)=>rod.onclick = ()=>choose(i));
byId('size').onchange = ()=>reset();
byId('reset').onclick = ()=>reset();
byId('bridge').onclick = ()=>reset(true);
byId('next').onclick = ()=>{ stop(); advance(); };
byId('play').onclick = ()=>{
  selected = null;
  if (timer === null) timer = setInterval(advance, 1100);
  else stop();
  render();
};
byId('undo').onclick = ()=>{
  stop(); selected = null;
  const [d,a,b] = historySteps.pop();
  stacks[b].pop(); stacks[a].push(d);
  render();
};
document.addEventListener('keydown', e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
  if (e.key === 'Escape'){stop(); selected = null; render(); return;}
  if (e.target !== byId('size') && /^[123]$/.test(e.key)){
    e.preventDefault();
    const i = Number(e.key)-1;
    rods[i].focus(); choose(i);
  }
});
let previouslyOpen = null;
window.addEventListener('beforeprint', ()=>{
  stop(); render();
  if (previouslyOpen === null) previouslyOpen = byId('guide').open;
  byId('guide').open = true;
});
window.addEventListener('afterprint', ()=>{
  if (previouslyOpen !== null) byId('guide').open = previouslyOpen;
  previouslyOpen = null;
});
byId('print').onclick = ()=>window.print();
reset();
</script>
</html>"""
