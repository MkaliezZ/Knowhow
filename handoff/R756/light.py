"""Build the standalone V158 pinhole demonstration and printable discussion."""
from html import escape
import json
from pathlib import Path
from string import Template


HERE = Path(__file__).resolve().parent


def render() -> bytes:
    row, = [r for r in json.loads((HERE / 'alternates.json').read_bytes()) if r['id'] == 'V158']
    bank = json.loads((HERE.parents[1] / 'content/subjects/science.json').read_bytes())
    basic, transfer = [next(q for q in bank['questions'] if q['id'] == key) for key in row['questions']]
    if (row['topic'] != 'science.pinhole-inverted-light-path' or row['new']
            or (row['grade'], row['printed'], row['leaf']) != (5, 76, 81)
            or [basic['transfer'], transfer['transfer']] != [False, True]
            or any(q['topic'] != row['topic'] for q in (basic, transfer))):
        raise ValueError('Unexpected V158 source or question pair')
    questions = ''
    for n, (label, q) in enumerate(zip(('先看开孔时', '再把孔遮住'), (basic, transfer), strict=True), 1):
        questions += f"""<article data-question="{escape(q['id'])}">
<h3>{n}　{label}</h3><p>{escape(q['prompt'])}</p>
<details><summary>教师参考</summary><p>{escape(q['options'][q['correct']])}。{escape(q['feedback'])}</p></details>
<div class="lines" aria-hidden="true"></div></article>"""
    return PAGE.substitute(questions=questions, caption=escape(basic['figure']['caption']),
                           textbook=escape(row['reference']),
                           standard=escape(row['standard_sources'][0]['url'])).encode('utf-8')


PAGE = Template("""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>小孔另一边 · V158 · Knowhow R756</title>
<style>
*{box-sizing:border-box}
:root{color:#173347;background:#edf3f5;font:16px/1.6 system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
main{max-width:1020px;margin:auto;padding:18px 24px 32px}
nav,.tools,.actions,.switches{display:flex;align-items:center;flex-wrap:wrap;gap:10px 14px}
nav,.actions{justify-content:space-between}
a,summary{color:#066962;text-underline-offset:4px}
button,input,summary,.switches label{cursor:pointer}
button{font:inherit;border:1px solid #7da6a5;background:white;color:#075f5d;padding:7px 14px;border-radius:8px}
button.primary{background:#095f5f;color:white;border-color:#095f5f}
button:hover{box-shadow:0 1px 6px #0e64634a}
:focus-visible{outline:3px solid #b45717;outline-offset:3px}
h1,h2,h3,p{margin:5px 0}
h1,h2,h3{line-height:1.35}h1{font-size:clamp(1.8rem,5vw,2.5rem)}h2{font-size:1.24rem}h3{font-size:1.06rem}
header{margin:20px 0 14px}header b,h3,summary,output{color:#07645e}
section{border-radius:15px;padding:16px 20px;background:white;margin-bottom:14px;border:1px solid #cadbdd}
.lab{display:grid;grid-template-columns:minmax(0,1fr) 238px;align-items:center;gap:12px 20px}
.lab>div{min-width:0}
svg{display:block;width:100%;height:auto;border-radius:12px;background:#f1f6fa}
svg text{font:600 22px system-ui,sans-serif;fill:#18374d;text-anchor:middle}
#topRay,#topDot,#topImage{stroke:#b74812}
#bottomRay,#bottomDot,#bottomImage{stroke:#006881}
#bottomRay{stroke-dasharray:9 5}
.ray{stroke-width:3.5;fill:none}
.dot{stroke-width:4;fill:white}
.controls label{display:block;padding:9px 0;font-weight:600}
output{float:right;font-variant-numeric:tabular-nums}
input{accent-color:#07645e}
input[type=range]{width:100%;height:22px;display:block;margin:6px 0}
input[type=checkbox]{width:19px;height:19px;vertical-align:middle;margin:0 6px 2px 0}
.switches label{padding:8px 0}
.actions,#result,.note{grid-column:1/-1}
#result{margin:0;border-left:4px solid #07645e;background:#e7f4f1;padding:9px 12px;font-weight:600}
.note,footer{font-size:.92rem;color:#405967}
article{margin-top:10px;border-top:1px solid #d6e2e5;padding-top:8px}
summary{width:fit-content;font-weight:600;padding:5px 0}
details p{border-left:3px solid #07645e;padding-left:12px}
.lines,.paper{display:none}
footer a{display:inline-block;margin-right:1.25em}
@media(max-width:790px){
.lab{grid-template-columns:1fr;gap:10px}
.controls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
.controls label{padding:0}
}
@media(max-width:540px){
main{padding:12px 10px 26px}section{padding:12px}
.tools{width:100%;gap:8px}button{padding:7px 10px;font-size:.93rem}.tools button{flex:1}
.controls{gap:10px}.controls label,.switches{font-size:.9rem}
output{float:none;display:block}.actions{gap:4px}
.actions button{padding:5px 8px}
}
@page{size:A4;margin:13mm}
@media print{
:root{background:white;color:#111;font:10.5pt/1.4 sans-serif}
main,header{padding:0;margin:0}h1{font-size:17pt}h2{font-size:13pt}h3{font-size:11pt}
section{border:none;margin:4pt 0;padding:0;break-inside:avoid}
.lab{display:block}svg{width:147mm;margin:0 auto}
nav,.actions,.controls,summary,details:not([open]),.web{display:none}
.paper{display:block}.note,footer{font-size:9pt}
article{padding:3pt 0;margin:3pt 0;break-inside:avoid}
details p::before{content:"教师参考　";font-weight:bold}
body[data-sheet="student"] :is(details,#rays,#projected,#cap,#result){display:none}
body[data-sheet="student"] .lines{display:block;height:14mm;border-bottom:1px solid #888}
body[data-sheet="student"] .lines::before{content:"";display:block;height:7mm;border-bottom:1px solid #888}
}
</style></head><body><main>
<nav><a href="index.html">返回教师页</a><div class="tools">
<button id="student">打印学生单</button><button class="primary" id="teacher">打印教师单</button></div></nav>
<header><b>五年级科学　/　V158 另册选练　/　R756</b>
<h1>小孔另一边</h1>
<p>光从物体的上端出发，穿过小孔后会落在哪里？</p></header>
<section class="lab" aria-label="可调节的小孔成像模型">
<div>
<svg id="scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 392" role="img" aria-labelledby="description">
<title id="description">发光物体、小孔和屏的位置示意</title>
<path d="M20 196H700" stroke="#7b93a4" stroke-width="2" stroke-dasharray="5 6"/>
<path d="M360 42V190 M360 202V350" stroke="#193f54" stroke-width="11"/>
<text x="360" y="28">小孔</text>
<g id="wall" transform="translate(552 0)">
<path d="M0 36V356" stroke="#527082" stroke-width="9"/>
<text y="28">屏</text><text x="37" y="119">上区</text><text x="37" y="292">下区</text>
</g>
<g id="rays"><line id="topRay" class="ray" x1="168" y1="148" x2="552" y2="244"/>
<line id="bottomRay" class="ray" x1="168" y1="244" x2="552" y2="148"/></g>
<g id="source" transform="translate(168 0)">
<text y="28">发光物体</text>
<path id="object" d="M0 244V148m-13 18 13-18 13 18" stroke="#17384e" stroke-width="6" fill="none"/>
<circle id="topDot" class="dot" cy="148" r="6"/><text id="xLabel" x="-25" y="155">X</text>
<circle id="bottomDot" class="dot" cy="244" r="6"/><text id="yLabel" x="-25" y="251">Y</text>
</g>
<g id="projected" transform="translate(552 0)">
<path id="image" d="M0 148V244m-13-18 13 18 13-18" stroke="#17384e" stroke-width="6" fill="none"/>
<circle id="topImage" class="dot" cy="244" r="6"/><text id="xPrime" x="-27" y="265">X′</text>
<circle id="bottomImage" class="dot" cy="148" r="6"/><text id="yPrime" x="-27" y="138">Y′</text>
</g>
<rect id="cap" x="348" y="179" width="24" height="34" rx="3" fill="#963510" display="none"/>
<text id="objectDistance" x="264" y="380">8 格</text>
<text id="screenDistance" x="456" y="380">8 格</text>
</svg></div>
<div class="controls">
<label>物体高度 <output id="heightValue" for="height">4 格</output>
<input id="height" type="range" min="2" max="6" value="4"></label>
<label>物体到孔 <output id="nearValue" for="near">8 格</output>
<input id="near" type="range" min="6" max="12" value="8"></label>
<label>小孔到屏 <output id="farValue" for="far">8 格</output>
<input id="far" type="range" min="4" max="12" value="8"></label>
</div>
<div class="actions"><div class="switches">
<label><input id="predict" type="checkbox">先猜一猜</label>
<label><input id="block" type="checkbox">挡住小孔</label></div>
<button id="reset">复原</button></div>
<p class="paper" id="settings"></p>
<p id="result" role="status">X 落在下区，Y 落在上区，成倒像。</p>
<p class="note">横虚线与孔等高。格是图上的相对长度，模型只追踪两条直线光路，忽略小孔宽度和亮度变化。
<span class="web">选“先猜一猜”可隐藏光路和像。每次只调一项，观察屏上的变化。</span></p>
</section>
<section><h2>师生讨论</h2><p class="note">$caption</p>
$questions
</section>
<footer>人教/鄂教版《科学》五年级上册 · 第 13 课《光的传播》拓展活动。按原有两题绘制示意图，图中距离为演示设定。
<br><a href="$textbook">教材第 76 页（PDF 第 81 页）</a>
<a href="$standard">科学课标第 36 页 · 第三学段 3.3⑤</a></footer>
</main>
<script>
'use strict';
const byId = id => document.getElementById(id);
const set = (id, attr, value) => byId(id).setAttribute(attr, value);
const text = (id, value) => { byId(id).textContent = value; };
function geometry(height, near, far) {
  const left = 360 - 24 * near, right = 360 + 24 * far;
  const half = 12 * height, projection = half * far / near;
  return {left, right, top:196-half, bottom:196+half, x:196+projection, y:196-projection};
}
function draw() {
  const values = ['height','near','far'].map(id => {
    const n = Number(byId(id).value);
    text(id+'Value', n+' 格');
    return n;
  });
  const [height, near, far] = values;
  const p = geometry(height, near, far);
  const sheet = document.body.dataset.sheet;
  const blocked = byId('block').checked && sheet !== 'student';
  const guess = sheet === 'student' || (!sheet && byId('predict').checked);
  set('wall','transform','translate('+p.right+' 0)');
  set('source','transform','translate('+p.left+' 0)');
  set('projected','transform','translate('+p.right+' 0)');
  set('object','d','M0 '+p.bottom+'V'+p.top+'m-13 18 13-18 13 18');
  set('image','d','M0 '+p.y+'V'+p.x+'m-11-10 11 10 11-10');
  for (const [id,start,end] of [['topRay',p.top,p.x],['bottomRay',p.bottom,p.y]]) {
    set(id,'x1',p.left); set(id,'y1',start);
    set(id,'x2',blocked ? 360 : p.right); set(id,'y2',blocked ? 196 : end);
  }
  for (const [dot,label,y,offset] of [['topDot','xLabel',p.top,7],['bottomDot','yLabel',p.bottom,7],
                              ['topImage','xPrime',p.x,21],['bottomImage','yPrime',p.y,-10]]) {
    set(dot,'cy',y); set(label,'y',y+offset);
  }
  set('rays','display',guess ? 'none' : 'inline');
  set('cap','display',blocked ? 'inline' : 'none');
  set('projected','display',blocked || guess ? 'none' : 'inline');
  set('objectDistance','x',(p.left+360)/2);
  set('screenDistance','x',(p.right+360)/2);
  text('objectDistance',near+' 格'); text('screenDistance',far+' 格');
  const size = far === near ? '与物体等高' : far > near ? '比物体高' : '比物体矮';
  const outcome = sheet === 'student' ? '请补画两条光路。'
    : guess ? '请先预测，再取消“先猜一猜”检查结果。'
    : blocked ? '小孔被挡住，经这个孔形成的像消失。'
    : 'X 对应下区的 X′，Y 对应上区的 Y′。屏上是倒像，像'+size+'。';
  const settings = '物高 '+height+' 格，物体到孔 '+near+' 格，孔到屏 '+far+' 格。';
  text('settings',settings+(sheet === 'student'
    ? '图中小孔打开，请补画两条光路，再讨论遮孔的情形。' : blocked ? '小孔已遮挡。' : '小孔打开。'));
  text('description',settings+(blocked ? '小孔已遮挡。' : '小孔打开。')+outcome);
  text('result',outcome);
}
for (const element of document.querySelectorAll('input')) element.addEventListener('input',draw);
byId('reset').onclick = () => {
  for (const element of document.querySelectorAll('input')) {
    if (element.type === 'range') element.value = element.defaultValue;
    else element.checked = false;
  }
  draw();
};
function printSheet(role) {
  const answers = Array.from(document.querySelectorAll('details'));
  const previous = answers.map(el => el.open);
  document.body.dataset.sheet = role;
  answers.forEach(el => { el.open = role === 'teacher'; });
  draw();
  try { window.print(); }
  finally {
    delete document.body.dataset.sheet;
    answers.forEach((el, i) => { el.open = previous[i]; });
    draw();
  }
}
byId('student').onclick = () => printSheet('student');
byId('teacher').onclick = () => printSheet('teacher');
draw();
</script></body></html>""")
