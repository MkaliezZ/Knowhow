"""Render the offline V047 teacher comparison using only four published scenarios."""

PAPER = 'https://acp.copernicus.org/articles/21/4471/2021/acp-21-4471-2021.pdf#page=10'
DOI = 'https://doi.org/10.5194/acp-21-4471-2021'
LICENSE = 'https://creativecommons.org/licenses/by/4.0/'
UNIT = 'μg/m³'
# The discussion below Fig. 9 on p. 4480 describes the response surfaces in Fig. 10.
# Keys are emission reductions (transport, power), both in percent.
VALUES = {(0, 0): 343, (0, 20): 327, (60, 0): 323, (60, 20): 300}


def _matrix():
    rows = []
    for power in (0, 20):
        cells = []
        for traffic in (0, 60):
            active = ' aria-current="true"' if not (traffic or power) else ''
            cells.append(f'<td data-t="{traffic}" data-p="{power}"{active}>{VALUES[traffic, power]}</td>')
        rows.append(f'<tr><th scope="row">电力 {power}%</th>{"".join(cells)}</tr>')
    return ''.join(rows)


def _comparison(fixed, label, question, pairs, scale):
    blocks = []
    for percent, start, end in pairs:
        before, after = VALUES[start], VALUES[end]
        delta = before - after
        active = ' current' if percent == 0 else ''
        blocks.append(f'''<div class="line{active}" data-fixed="{percent}">
<b>{label} {percent}%</b><span class="pair">{before} → {after}</span>
<div class="track" aria-hidden="true"><i class="solution" style="width:{100 * delta / scale:.2f}%"></i></div>
<strong><span class="guess">降多少？</span><span class="solution">降 {delta}</span></strong></div>''')
    return f'''<article data-axis="{fixed}"><h3>{question}</h3>{"".join(blocks)}</article>'''


def render() -> bytes:
    base, traffic, power, both = (VALUES[k] for k in ((0, 0), (60, 0), (0, 20), (60, 20)))
    t, p, joint = base - traffic, base - power, base - both
    total = t + p
    gap = joint - total
    scale = max(t, p, power - both, traffic - both)
    rows = _comparison('power', '电力', '电力减排不变，交通减排从 0% 调到 60%',
                       [(0, (0, 0), (60, 0)), (20, (0, 20), (60, 20))], scale)
    cols = _comparison('traffic', '交通', '交通减排不变，电力减排从 0% 调到 20%',
                       [(0, (0, 0), (0, 20)), (60, (60, 0), (60, 20))], scale)
    return ('''<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>减排效果能直接相加吗？ · 高三地理 V047</title>
<style>
*{box-sizing:border-box}
:root{--ink:#153644;--teal:#086959;--muted:#46606b;--rule:#c7d9d8;--light:#e4f4ef}
body{margin:0;background:#f3f6f4;color:var(--ink);font:16px/1.55 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;font-variant-numeric:tabular-nums}
main{max-width:1000px;margin:auto;padding:18px 26px 28px}
nav,header,.bar,.controls,.line,.actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
nav,.bar,header{justify-content:space-between}
nav{border-bottom:1px solid var(--rule);padding-bottom:14px}
a{color:var(--teal);text-underline-offset:3px}
nav a,button,label{font:inherit;font-size:.91rem;font-weight:650}
button,label{border:1px solid #88a7a8;border-radius:7px;color:var(--ink);background:white;padding:8px 14px;cursor:pointer}
button:hover,label:hover{background:var(--light)}
button:focus-visible,a:focus-visible,input:focus-visible+label{outline:3px solid #bc7205;outline-offset:3px}
button.primary,input:checked+label{background:var(--teal);border-color:var(--teal);color:white}
header{padding:21px 0 17px}
h1,h2,h3,p{margin:0}
h1{font-size:clamp(1.65rem,4vw,2.15rem);line-height:1.28;margin-top:5px;letter-spacing:.01em}
h2{font-size:1.18rem}
h3{font-size:1rem;margin:14px 0 7px}
.tag{color:var(--teal);font-size:.87rem;font-weight:700;letter-spacing:.06em}
.date{font-weight:650}
.muted,footer,.note{color:var(--muted);font-size:.91rem}
section{padding:19px 22px;margin:0 0 14px;border:1px solid var(--rule);background:white;border-radius:13px;break-inside:avoid}
.n{display:inline-block;margin-right:10px;color:var(--teal);font-weight:750;font-size:.92rem;vertical-align:2px}
.grid{display:grid;grid-template-columns:1fr 1.1fr;gap:24px;margin:14px 0}
.inputs{display:grid;gap:10px}
fieldset{margin:0;padding:0;border:0;min-width:0}
legend{float:left;font-weight:600;line-height:42px;padding:0 14px 0 0}
.controls{gap:7px;flex-wrap:nowrap}
.controls input{position:absolute;width:1px;height:1px;opacity:0}
label{flex:1;text-align:center;min-width:48px}
output{background:#103c49;color:white;border-radius:9px;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:9px 14px}
output b{font-size:2.15rem;font-weight:700;line-height:1.2}
output small{display:block;color:#cde6e4}
table{border-spacing:4px;margin:-4px;width:calc(100% + 8px);table-layout:fixed;text-align:center}
th{font-size:.9rem;color:var(--muted);font-weight:650}
td{font-size:1.48rem;font-weight:650;background:#edf2f3;border-radius:7px;padding:5px 2px}
td[aria-current]{background:var(--light);color:var(--teal);box-shadow:inset 0 0 0 2px var(--teal)}
.line{display:grid;grid-template-columns:88px 128px 1fr 77px;padding:8px 13px;border-radius:7px;margin-top:4px;background:#f5f7f8}
.current{background:var(--light);box-shadow:inset 4px 0 var(--teal)}
.line strong{text-align:right;color:var(--teal)}
.track{height:12px;background:#dae6e7;border-radius:3px}
.track i{height:100%;background:#398e84;border-radius:3px}
.current .track i{background:var(--teal)}
.guess{font-size:.9rem;color:var(--muted)}
.bar+p,h2+p{margin-top:8px}
.solution{display:none}
.revealed .solution{display:revert}
.revealed .track i{display:block}
.revealed .guess{display:none}
.math{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.math p{background:#f2f5f5;padding:10px 14px;border-radius:8px}
.math b{display:block;font-size:1.15rem;margin-top:2px}
.conclusion{padding:10px 14px;border-left:4px solid #b05629;background:#fff4ea;color:#713719}
.note{margin-top:11px}
footer{padding:0 4px;font-size:.82rem;overflow-wrap:anywhere}
footer p+p{margin-top:6px}
@media(max-width:720px){
 main{padding:12px 14px 22px}
 .grid,.math{grid-template-columns:1fr;gap:13px}
 section{padding:14px}
 .line{grid-template-columns:1fr auto auto;gap:7px;padding:8px 10px;font-size:.92rem}
 .line strong{min-width:62px}
 .track{grid-row:2;grid-column:1/-1;height:8px}
 h2{font-size:1.09rem}
 header{padding:16px 0}
 button{padding:8px 10px}
 td{font-size:1.25rem}
 .actions{gap:6px}
}
@page{size:A4;margin:12mm}
@media print{
 body{background:white;color:#111;font-size:10pt;line-height:1.36}
 main{padding:0;max-width:none}
 nav,button,.inputs,.guess,.interactive{display:none!important}
 .solution{display:revert!important}
 section{padding:10pt;margin:0 0 8pt;border-radius:0}
 header{padding:0 0 11pt}
 h1{font-size:19pt}h2{font-size:12pt}h3{font-size:10.5pt;margin:7pt 0 4pt}
 .muted,.note,.tag,.n,th{font-size:9pt}
 .grid{display:block;margin:8pt auto;max-width:124mm}
 td,td[aria-current]{border:1px solid #777;border-radius:0;font-size:12pt;padding:3pt;box-shadow:none}
 .line,.line.current{display:grid;grid-template-columns:24mm 34mm 1fr 20mm;font-size:10pt;padding:4pt 8pt;box-shadow:none;border-bottom:1px solid #aaa}
 .track{grid-row:auto;grid-column:auto;height:6pt}
 .track i{display:block!important;border-bottom:5pt solid #345}
 .math{grid-template-columns:1fr 1fr;gap:6pt;margin:6pt 0}
 .math p,.conclusion{padding:5pt 7pt}
 .math b{font-size:11pt}
 footer{font-size:8.5pt}
 a{color:inherit;text-decoration:none}
}
</style></head>
<body><main>
<nav><a href="index.html">← 返回教师页</a><div class="actions">
<button id="reset">重置</button><button id="print">打印含答案</button></div></nav>
<header><div><p class="tag">高三地理 · V047 · 课堂对读</p>
<h1>减排效果能直接相加吗？</h1></div>
<div><p class="date">北京 · 2014 年 10 月 24 日</p>
<p class="muted">PM₂.₅ 日均浓度 · 模型模拟</p></div></header>
<section><div class="bar"><h2><span class="n">01</span>选两项减排比例</h2>
<p class="muted">浓度和降幅的单位均为 μg/m³</p></div>
<p>比例指各部门相对基准的排放削减幅度。0% 表示维持原排放量。</p>
<div class="grid"><div class="inputs">
<fieldset><legend>交通减排</legend><div class="controls">
<input type="radio" name="traffic" id="t0" value="0" checked><label for="t0">0%</label>
<input type="radio" name="traffic" id="t60" value="60"><label for="t60">60%</label></div></fieldset>
<fieldset><legend>电力减排</legend><div class="controls">
<input type="radio" name="power" id="p0" value="0" checked><label for="p0">0%</label>
<input type="radio" name="power" id="p20" value="20"><label for="p20">20%</label></div></fieldset>
<output aria-live="polite" aria-atomic="true"><span>模拟日均浓度<small id="scenario"></small></span>
<span><b id="value">''' + str(base) + '''</b> μg/m³</span></output></div>
<table aria-label="四种情景下北京 PM₂.₅ 模拟日均浓度，单位为微克每立方米">
<thead><tr><th scope="col">减排比例</th><th scope="col">交通 0%</th><th scope="col">交通 60%</th></tr></thead>
<tbody>''' + _matrix() + '''</tbody></table></div>
<p class="muted">横读一行，固定电力减排比例。竖读一列，固定交通减排比例。</p></section>
<section><div class="bar"><h2><span class="n">02</span>只改变一项，算出降幅</h2>
<button class="primary" id="reveal" aria-expanded="false" aria-controls="changes explanation">显示解答</button></div>
<p>先用变化前的浓度减去变化后的浓度。另一项的取值改变时，这个差会变吗？</p>
<p class="muted interactive">下方标记的两行分别按当前电力、交通设置选出，条长表示降幅。</p>
<div id="changes">''' + rows + cols + '''</div></section>
<section><h2><span class="n">03</span>核对两项同时减排的结果</h2>
<p>把两项单独实施时的降幅相加，推算出的浓度和联合情景的模拟值相差多少？</p>
''' + f'''<div class="solution" id="explanation">
<div class="math"><p>单独降幅相加<b>{t} ＋ {p} ＝ {total}</b>推算浓度 {base} − {total} ＝ {base-total}</p>
<p>联合情景的模拟降幅<b>{base} − {both} ＝ {joint}</b>模拟浓度 {both}</p></div>
<p class="conclusion"><strong>联合情景比简单相加多降 {gap} {UNIT}。</strong>
电力减排从 0% 换成 20% 后，同样的交通减排使浓度下降 {power-both}，比原来下降 {t} 多 {gap}。
反过来看，电力减排带来的降幅也从 {p} 增至 {traffic-both}。这是同一个差，只计一次。</p></div>
<p class="note">仅比较论文给出的四个模拟情景。没有站点实测值，不能据此推断其他日期或其他减排比例的结果。V047 原登记是 2020 年的京津冀及周边地区报道，与这里的模拟分开阅读。</p></section>
<footer><p>来源 · Tabish Umar Ansari、Oliver Wild、Edmund Ryan、Ying Chen、Jie Li、Zifa Wang（2021）。
<cite lang="en">Temporally resolved sectoral and regional contributions to air pollution in Beijing: informing short-term emission controls</cite>。
<a href="{PAPER}">Atmospheric Chemistry and Physics，21，印刷第 4480 页（PDF 第 10 页）</a>。
图 9 下方正文对图 10 的讨论。<a href="{DOI}">doi.org/10.5194/acp-21-4471-2021</a></p>
<p>原文 © 作者 2021 · <a href="{LICENSE}">CC BY 4.0</a>。本页选取四个数值，重新制表并添加中文问题和计算。互动与打印可离线使用，访问文献或许可链接需联网。</p></footer>
''' + '''</main><script>
const byId = id => document.getElementById(id);
const inputs = [...document.querySelectorAll('input[type=radio]')];
const cells = [...document.querySelectorAll('td')];
const lines = [...document.querySelectorAll('.line')];
function update() {
  const chosen = Object.fromEntries(inputs.filter(el => el.checked).map(el => [el.name, el.value]));
  for (const cell of cells) {
    if (cell.dataset.t === chosen.traffic && cell.dataset.p === chosen.power) {
      cell.setAttribute('aria-current', 'true');
      byId('value').textContent = cell.textContent;
    } else {
      cell.removeAttribute('aria-current');
    }
  }
  byId('scenario').textContent = '交通 ' + chosen.traffic + '% · 电力 ' + chosen.power + '%';
  for (const line of lines) {
    const axis = line.closest('article').dataset.axis;
    line.classList.toggle('current', line.dataset.fixed === chosen[axis]);
  }
}
function reveal(open) {
  document.body.classList.toggle('revealed', open);
  byId('reveal').textContent = open ? '收起解答' : '显示解答';
  byId('reveal').setAttribute('aria-expanded', String(open));
}
inputs.forEach(el => el.addEventListener('change', update));
byId('reveal').onclick = () => reveal(!document.body.classList.contains('revealed'));
byId('print').onclick = () => window.print();
byId('reset').onclick = () => {
  inputs.forEach(el => {el.checked = el.defaultChecked;});
  reveal(false);
  update();
};
update();
</script></body></html>
''').encode('utf-8')
