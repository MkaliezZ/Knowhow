"""Render the standalone, offline R756 geography teacher activity."""
from fractions import Fraction
from html import escape
import json


SOURCE = 'https://www.epa.gov/sites/default/files/2021-03/documents/bird-ranges_td.pdf#page=4'
# Invented classroom observations. Each tuple means (records, observer-hours).
# A missing survey has no count and no hours. It is never a zero count.
SITES = (
    ('南区', 30, (20, 2), (20, 2)),
    ('中区', 40, (20, 2), (60, 6)),
    ('北区', 50, None, (20, 2)),
)


def _number(value):
    return f'{float(value):g}'


def _result(shared, rate, winter):
    rows = []
    for _, latitude, a, b in SITES:
        obs = (a, b)[winter]
        if obs is None or (shared and (a is None or b is None)):
            continue
        count, hours = obs
        rows.append((latitude, Fraction(count, hours if rate else 1)))
    total = sum(w for _, w in rows)
    mean = sum(lat * w for lat, w in rows) / total
    formula = ' ＋ '.join(f'{lat}×{_number(w)}' for lat, w in rows)
    return mean, f'（{formula}）÷ {_number(total)} ＝ {_number(mean)}°N'


def _observations():
    rows = []
    for name, lat, a, b in SITES:
        cells = []
        for obs in (a, b):
            if obs is None:
                cells.append('<td colspan="2" class="missing">未调查</td>')
            else:
                cells.append(f'<td>{obs[0]}</td><td>{obs[1]}</td>')
        rows.append(f'<tr><th scope="row">{escape(name)} <small>{lat}°N</small></th>{"".join(cells)}</tr>')
    return ''.join(rows)


def _scenarios():
    results = {}
    for shared, rate, note in (
        (0, 0, '乙冬多查了北区，中区投入的人时也更多。两个变化都要核查。'),
        (1, 0, '北区已从两季比较中排除。中区乙冬用了三倍人时，记录数也变成三倍。'),
        (0, 1, '每个已查区都是每人时 10 只次。乙冬仍多了北区，中区恰在南北两区的中点。'),
        (1, 1, '两季都只比南区和中区。每区每人时都是 10 只次，两个均值重合。'),
    ):
        (first, formula_a), (second, formula_b) = [_result(shared, rate, i) for i in range(2)]
        results[f'{shared}{rate}'] = dict(first=float(first), second=float(second),
                                        delta=float(second-first), formulaA=formula_a,
                                        formulaB=formula_b, note=note)
    return results


def render() -> bytes:
    results = _scenarios()
    keys = []
    for mode, result in results.items():
        area = '共同两区' if mode[0] == '1' else '各季全部'
        weights = '每人时记录' if mode[1] == '1' else '原记录数'
        keys.append(f'<tr data-mode="{mode}"><td>{area}</td><td>{weights}</td>'
                    f'<td>{_number(result["first"])}°N</td><td>{_number(result["second"])}°N</td></tr>')
    return (_HTML.replace('@@SOURCE@@', SOURCE).replace('@@TABLE@@', _observations())
            .replace('@@KEY@@', ''.join(keys))
            .replace('@@DATA@@', json.dumps(results, ensure_ascii=False, separators=(',', ':')))
            .encode('utf-8'))


_HTML = """<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>越冬鸟真的北移了吗？ · 高三地理 V055</title>
<style>
:root{--paper:#f6f5ed;--ink:#123934;--muted:#465f59;--pine:#116354;--gold:#a24c15;--line:#ccd8ce;--soft:#e6f1e9}
*{box-sizing:border-box}
body{margin:0;color:var(--ink);background:var(--paper);font:16px/1.65 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft Yahei",sans-serif;font-variant-numeric:tabular-nums}
main{max-width:1020px;margin:auto;padding:0 26px 28px}
a{color:var(--pine);text-underline-offset:3px}
nav,header,.actions,.flex{display:flex;align-items:center;justify-content:space-between;gap:10px}
nav{font-size:.88rem;padding:16px 0;border-bottom:1px solid var(--line)}
nav a{font-weight:700;text-decoration:none}
button,label{font:inherit;cursor:pointer;touch-action:manipulation}
button{border:1px solid #a8beb0;border-radius:9px;padding:8px 15px;color:var(--pine);background:white;font-weight:600}
button:hover,label:hover{border-color:var(--pine);box-shadow:0 1px 4px #174a331c}
button:focus-visible,a:focus-visible,input:focus-visible+span{outline:3px solid #cc7321;outline-offset:3px}
.primary{background:var(--pine);color:#fff;border-color:var(--pine)}
header{padding:24px 0 20px;position:relative}
h1,h2,p,figure{margin:0}
h1{font:700 clamp(1.65rem,4.5vw,2.5rem)/1.35 "Songti SC","STSong",serif;letter-spacing:.02em;margin:4px 0}
h2{font-size:1.06rem;line-height:1.5;margin-bottom:10px}
.eyebrow,.tag{font-size:.81rem;letter-spacing:.08em;color:var(--pine);font-weight:700}
header p,.note,figcaption,footer{font-size:.88rem;color:var(--muted)}
header svg{width:185px;flex-shrink:0}
.grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.07fr);gap:14px}
.card{min-width:0;border:1px solid var(--line);border-radius:18px;background:#fff;padding:20px}
.step{display:inline-block;margin-right:.5rem;color:var(--pine);font-size:.9em;font-weight:800}
table{border-collapse:collapse;width:100%;text-align:center;font-size:.92rem}
th,td{border-bottom:1px solid #dce5dd;padding:6px 3px}
thead{background:var(--soft)}
thead tr:nth-child(2){font-size:.84rem;color:var(--muted)}
th:first-child{text-align:left;padding-left:9px}
th small{font-size:.8rem;font-weight:500;color:var(--muted);margin-left:3px}
.missing{color:#86501b;background:#fdf2de;font-size:.86rem}
.note{margin-top:10px}
fieldset{margin:0;padding:0;border:0;min-width:0}
legend{padding:0;font-size:.92rem;font-weight:650}
fieldset+fieldset{margin-top:13px}
.pick{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#eef2ee;border-radius:12px;padding:4px;margin-top:5px}
.pick label{position:relative}
.pick input{position:absolute;width:1px;height:1px;opacity:0}
.pick span{display:block;text-align:center;border-radius:9px;font-weight:650;font-size:.93rem;padding:9px 0}
.pick input:checked+span{background:var(--pine);color:white}
.plot{margin:14px 0;padding:20px 24px;background:#103e38;color:#fff;border-color:#103e38}
.plot h2{margin:0;font-size:1.08rem}
.plot .flex-title{justify-content:space-between;margin:0}
.metric{color:#ffe4ad;font-weight:750;font-size:1.55rem;white-space:nowrap}
.plot figcaption,.plot .tag{color:#c4e1d5}
.plot figcaption{font-size:.85rem}
.axis,.row{display:grid;grid-template-columns:44px 1fr 67px;align-items:center;gap:13px}
.chart{margin:10px 0 7px}
.axis>div{display:flex;justify-content:space-between;color:#d8e8e3;font-size:.77rem}
.axis span{width:0;display:flex;justify-content:center;white-space:nowrap}
.row{font-size:.9rem;min-height:36px}
.row strong{text-align:right;font-size:1.04rem}
.rail{position:relative;height:24px;background:linear-gradient(#63847a,#63847a) center/100% 1px no-repeat}
.rail:before{content:"";position:absolute;inset:0 -1px 0 0;background:repeating-linear-gradient(90deg,#70998e 0 1px,transparent 1px 25%)}
.dot{position:absolute;background:#a9edc9;border:2px solid #103e38;box-shadow:0 0 0 1px #a9edc9;border-radius:50%;top:50%;width:15px;height:15px;transform:translate(-50%,-50%)}
.row.b .dot{background:#ffd68b;box-shadow:0 0 0 1px #ffd68b;border-radius:3px}
.calcs{display:grid;grid-template-columns:1fr 1fr;gap:8px;border-top:1px solid #50746b;padding-top:9px;font-size:.9rem}
.calcs div{min-width:0;overflow-wrap:anywhere}
#observation{margin-top:9px;font-size:.93rem;color:#ffe4ad}
.prompt{font-weight:600}
.choices{display:grid;gap:7px;margin-top:12px}
.choices label{padding:8px 11px;border:1px solid var(--line);display:flex;align-items:baseline;gap:9px;line-height:1.5;border-radius:10px;font-size:.92rem}
.choices label:has(:checked){background:var(--soft);border-color:var(--pine)}
input{accent-color:var(--pine)}
input:focus-visible{outline:2px solid #cc7321}
.choices input{margin:0;flex:none}
.feedback{font-size:.91rem;color:var(--gold);margin-top:8px}
.flex{justify-content:flex-start;flex-wrap:wrap;margin:8px 0 0;font-size:.9rem}
#hint{margin-top:10px;padding:10px 14px;border-radius:9px;font-size:.91rem;background:#fcf3df;color:#754010}
#answers{margin-top:12px;font-size:.9rem}
#answers p{margin-top:8px}
#answers table{font-size:.86rem}
#answers th{text-align:center}
#answers .selected{background:#fdf3db;font-weight:700}
footer{margin-top:18px;border-top:1px solid var(--line);padding:12px 2px 0;line-height:1.75}
[hidden]{display:none}
@media(max-width:780px){
  main{padding:0 16px 20px}.grid,.calcs{grid-template-columns:1fr}.card{padding:16px}
  header svg{width:115px}.plot{padding:16px 18px}.grid{gap:10px}.plot{margin:10px 0}
}
@media(max-width:520px){
  header svg{display:none}header{padding:18px 0}main{padding:0 11px 20px}
  nav{gap:4px;font-size:.82rem}.actions{gap:6px}button{padding:9px 10px}
  .card{padding:13px;border-radius:14px}
  .axis,.row{grid-template-columns:31px 1fr 53px;gap:13px}.row strong{font-size:.89rem}
  .plot .flex-title{flex-wrap:wrap;gap:0}.metric{font-size:1.22rem}
  .axis>div{font-size:.7rem}.calcs{font-size:.82rem;gap:4px}
  table,.pick span{font-size:.86rem}th small{display:block}
  #answers table{font-size:.79rem}#answers th{padding-left:3px}
}
@page{size:A4;margin:13mm}
@media print{
  *{print-color-adjust:exact;-webkit-print-color-adjust:exact;box-shadow:none!important}
  body{background:white;font-size:10pt;line-height:1.52}
  main{padding:0;max-width:none}nav,button,.controls,#feedback,#hint,.choices input,header svg{display:none!important}
  header{padding:0 0 9px}h1{font-size:19pt}h2,.plot h2{font-size:11pt;margin-bottom:6px}
  .grid{grid-template-columns:1fr 1fr;gap:8px}.card{padding:10px 12px;border-radius:9px;break-inside:avoid}
  header p,.note,.eyebrow,legend,.pick span,table,#answers,#answers table,.choices label,figcaption,.plot figcaption,
  .calcs,.row,.row strong,#observation,thead tr:nth-child(2),footer{font-size:9pt}
  .pick span{padding:4px 0}.pick{border:1px solid #ced9d0}fieldset+fieldset{margin-top:7px}
  th,td{padding:3px}th small{display:inline}
  .plot{margin:8px 0;background:#f4f8f5;border-color:#8ca297;color:var(--ink)}
  .plot figcaption,.axis>div,.plot .metric,#observation{color:var(--ink)}
  .rail{border-bottom:1px solid #577469;height:1px}.dot,.row.b .dot{border:2px solid #17372d}
  .metric{font-size:13pt}.row{min-height:25px}.calcs{grid-template-columns:1fr 1fr;padding:5px 0 0}
  .choices{gap:4px;margin-top:6px}.choices label{padding:4px 6px}
  .choices label:has(:checked){background:white;border-color:var(--line)}
  #answers[hidden]{display:block}
  #answers{margin-top:4px}.note,footer{margin-top:7px}footer{padding:5px 0;break-inside:avoid}
}
</style>
</head>
<body>
<main>
<nav><a href="index.html">← 返回目录</a><div class="actions">
<button type="button" id="reset">复位</button><button type="button" id="print" class="primary">打印含答案</button></div></nav>
<header>
<div><div class="eyebrow">高三地理 · V055　教师互动</div>
<h1>越冬鸟真的北移了吗？</h1>
<p>两季的课堂虚构记录。试着只改一项比较条件，看平均纬度怎样变化。</p></div>
<svg viewBox="0 0 220 108" aria-hidden="true">
<circle cx="153" cy="46" r="33" fill="#f5d69f"/>
<path fill="#b7cdbb" d="M0 89Q60 50 119 79T220 73V90H0"/>
<path fill="#6d9d8e" d="M15 91Q65 63 100 84Q148 103 212 67V91"/>
<path fill="none" stroke="#1c5f57" stroke-width="2" stroke-linecap="round" d="M11 91H214M75 97H135M155 98H187M100 103H143"/>
<path fill="#184c45" d="M38 23Q66 17 80 34Q91 22 118 30Q91 29 80 45Q70 27 38 23M93 52Q109 49 118 58Q126 51 143 54Q127 55 118 65Q110 56 93 52M11 47Q28 42 40 52Q47 48 58 49Q46 51 40 58Q29 49 11 47"/>
</svg>
</header>
<div class="grid">
<section class="card"><h2><span class="step">01</span>看清哪些地方查过</h2>
<table aria-label="甲乙两冬分区记录和观察人时">
<thead><tr><th rowspan="2" scope="col">样区</th><th colspan="2" scope="colgroup">甲冬</th><th colspan="2" scope="colgroup">乙冬</th></tr>
<tr><th scope="col">只次</th><th scope="col">人时</th><th scope="col">只次</th><th scope="col">人时</th></tr></thead>
<tbody>@@TABLE@@</tbody></table>
<p class="note">1 人观察 1 小时算 1 人时。只次是见鸟记录数，同一只鸟可能被多次记录。甲冬北区没有调查，不能填成零只次。</p>
</section>
<section class="card"><h2><span class="step">02</span>调整比较条件</h2>
<fieldset><legend>先选调查范围</legend><div class="pick">
<label><input type="radio" name="area" value="0" checked><span>各季全部</span></label>
<label><input type="radio" name="area" value="1"><span>共同两区</span></label></div></fieldset>
<fieldset><legend>再选每个样区的权重</legend><div class="pick">
<label><input type="radio" name="weight" value="0" checked><span>原记录数</span></label>
<label><input type="radio" name="weight" value="1"><span>每人时记录</span></label></div></fieldset>
<p class="note">共同两区为南区和中区。每人时记录＝只次 ÷ 人时，只作课堂简化比较。</p>
</section></div>
<figure class="card plot" aria-labelledby="chart-title">
<div class="flex flex-title">
<h2 id="chart-title">两冬的加权平均纬度</h2>
<strong id="delta" class="metric" aria-live="polite"></strong></div>
<figcaption>各区纬度乘以相应权重，求和后除以权重之和。越靠右，平均位置越偏北。</figcaption>
<div class="chart">
<div class="axis" aria-hidden="true"><i></i><div><span>30°N</span><span>35°N</span><span>40°N</span><span>45°N</span><span>50°N</span></div></div>
<div class="row"><span>甲冬</span><div class="rail" aria-hidden="true"><i id="dotA" class="dot"></i></div><strong id="latA"></strong></div>
<div class="row b"><span>乙冬</span><div class="rail" aria-hidden="true"><i id="dotB" class="dot"></i></div><strong id="latB"></strong></div>
</div>
<div class="calcs"><div id="calcA"></div><div id="calcB"></div></div>
<p id="observation"></p>
</figure>
<div class="grid">
<section class="card"><h2><span class="step">03</span>替调查小组写一句结论</h2>
<fieldset><legend class="prompt">只比共同两区，按每人时记录加权，能得到什么结论？</legend>
<div class="choices">
<label><input type="radio" name="claim" value="a"><span>A　甲冬北区没有鸟，乙冬肯定北移了。</span></label>
<label><input type="radio" name="claim" value="b"><span>B　共同两区的平均纬度相同，全区是否北移还要补证据。</span></label>
<label><input type="radio" name="claim" value="c"><span>C　两个平均值相同，足以排除气候变暖的影响。</span></label>
</div></fieldset>
<p id="feedback" class="feedback" role="status"></p></section>
<section class="card"><h2><span class="step">04</span>核对四种算法</h2>
<p class="note">先比较只改变调查范围的两行，再比较只改变权重的两行。</p>
<div class="flex controls"><button id="guide" aria-expanded="false" aria-controls="hint">答题提示</button>
<button id="reveal" class="primary" aria-expanded="false" aria-controls="answers">显示解答</button></div>
<p hidden id="hint">先排除甲冬未查的北区。乙冬中区的记录数和人时都变成三倍，每人时记录还有变化吗？</p>
<div hidden id="answers"><table aria-label="四种计算结果">
<thead><tr><th>范围</th><th>权重</th><th>甲冬</th><th>乙冬</th></tr></thead>
<tbody>@@KEY@@</tbody></table>
<p><b>选 B。</b>共同两区按每人时记录加权后，两冬都是 35°N。缺少甲冬北区资料，无法判断全区变化。还需多年可比记录，并核查冬温、食物和栖息地变化。</p></div></section>
</div>
<footer><b>资料与边界</b>　<a href="@@SOURCE@@" target="_blank" rel="noopener noreferrer">美国环保署《鸟类越冬分布》技术说明第 4 页</a>第 8、9 节讨论可比性和数据局限。这里的数字、三处样区及加权算法均为课堂另设，未复现原报告的统计模型。两季均值不代表个体迁移路径，也不足以确定长期趋势。</footer>
</main>
<script id="scenarios" type="application/json">@@DATA@@</script>
<script>
'use strict';
const $ = id => document.getElementById(id);
const data = JSON.parse($('scenarios').textContent);
function readChoice(name) {
  return document.querySelector('input[name="'+name+'"]:checked').value;
}
function update() {
  const mode = readChoice('area') + readChoice('weight');
  const r = data[mode];
  for (const [key,value] of [['A',r.first],['B',r.second]]) {
    $('lat'+key).textContent = value+'°N';
    $('dot'+key).style.left = (value-30)*5+'%';
    $('calc'+key).textContent = (key==='A'?'甲 ':'乙 ')+r['formula'+key];
  }
  $('delta').textContent = r.delta===0 ? '两冬相同' : '乙冬偏北 '+r.delta+'°';
  $('observation').textContent = r.note;
  document.querySelectorAll('tr[data-mode]').forEach(el=>el.classList.toggle('selected',el.dataset.mode===mode));
}
function panel(id,visible) {
  const guide = id==='guide';
  const box = guide?'hint':'answers';
  $(box).hidden = !visible;
  $(id).setAttribute('aria-expanded',String(visible));
  $(id).textContent = guide ? (visible?'收起提示':'答题提示') : (visible?'收起解答':'显示解答');
}
const prompts = {
  a:'甲冬北区没有调查。记录缺失，无法知道当时那里有没有鸟。',
  b:'判断正确。共同两区在这种算法下可比，但北区缺少甲冬记录。',
  c:'相同均值也可能掩盖内部变化。两季资料不足以排除气候因素。'
};
document.querySelectorAll('input').forEach(el=>el.addEventListener('change',()=>{
  if(el.name==='claim') $('feedback').textContent = prompts[el.value];
  else update();
}));
for(const id of ['guide','reveal']) {
  $(id).addEventListener('click',()=>panel(id,$(id).getAttribute('aria-expanded')!=='true'));
}
$('reset').addEventListener('click',()=>{
  document.querySelectorAll('input').forEach(el=>{el.checked=el.defaultChecked;});
  $('feedback').textContent='';
  panel('guide',false);
  panel('reveal',false);
  update();
});
$('print').addEventListener('click',()=>window.print());
update();
</script>
</body>
</html>"""
