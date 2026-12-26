"""Build the self-contained R753 Quarry Bay teacher activity."""
from base64 import b64encode
import csv
from datetime import datetime, timedelta, timezone
from hashlib import sha256
from html import escape
from pathlib import Path
from string import Template


HERE = Path(__file__).resolve().parent
BASE = 'https://uhslc.soest.hawaii.edu/erddap/tabledap/global_hourly_rqds.csv?'
QUERY = 'time,sea_level,station_name,record_id&record_id=3292&time%3E=2023-06-01T00%3A00%3A00Z&time%3C='
FIRST = '&record_id=3292&time=2023-06-01T00%3A00%3A00Z'
SOURCES = (
    ('原表 13 条', BASE + QUERY + '2023-06-01T12%3A00%3A00Z',
     '603d4a675505500e9ea928b28dcbb250b67723cc1a48823c1d6985dbfc4e9528'),
    ('扩展 73 条', BASE + QUERY + '2023-06-04T00%3A00%3A00Z',
     'fa002cd50fc29808f9ccc312448cbac047da7169bd45d871a2e0d6cb5251947f'),
    ('站号和版本', BASE + 'time,station_name,record_id,uhslc_id,version' + FIRST,
     '75e00b924909633d350b9e1acf5acf8ec0a70ec16c780c1ed9eb9de35ccd8890'),
    ('水位基准', BASE + 'time,sea_level,station_name,record_id,uhslc_id,version,reference_datum' + FIRST,
     'f7319b66c44fa238232eb1361cf223b1409ce2ba7e78536319a72c5cb3bcaf40'),
)
LICENSE = 'https://uhslc.soest.hawaii.edu/erddap/info/global_hourly_rqds/index.html'
CITATION = 'https://uhslc.soest.hawaii.edu/datainfo/'


def readings(raw):
    """Check both published extracts before any values enter the HTML."""
    header, units, *rows = csv.reader(raw.decode().splitlines())
    if (header != ['time', 'sea_level', 'station_name', 'record_id']
            or units != ['UTC', 'millimeters', '', ''] or len(rows) != 73):
        raise ValueError('Expected 73 UTC observations in millimeters')
    for count, (_, _, digest) in zip((13, 73), SOURCES[:2]):
        if sha256(b''.join(raw.splitlines(keepends=True)[:count + 2])).hexdigest() != digest:
            raise ValueError(f'UHSLC checksum mismatch for {count} samples')
    start = datetime(2023, 6, 1, tzinfo=timezone.utc)
    hkt = timezone(timedelta(hours=8))
    result = []
    for i, (stamp, value, name, record) in enumerate(rows):
        time = start + timedelta(hours=i)
        if (stamp, name, record) != (time.strftime('%Y-%m-%dT%H:%M:%SZ'), 'Quarry Bay', '3292'):
            raise ValueError(f'Unexpected station or timestamp at hour {i}')
        result.append((time.strftime('%m/%d %H:%M'), time.astimezone(hkt).strftime('%m/%d %H:%M'), int(value)))
    return result


def chart(rows):
    """Draw each time window at the same vertical scale. The x axis is UTC."""
    last = len(rows) - 1
    step = 864 // last
    points = [(62 + i * step, 272 - level // 10) for i, (_, _, level) in enumerate(rows)]
    coords = ' '.join(f'{x},{y}' for x, y in points)
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 988 326" role="img" '
             f'aria-label="鲗鱼涌逐小时水位，跨度 {last} 小时，横轴为 UTC，纵轴为毫米" data-hours="{last}">']
    for level in range(0, 2501, 500):
        y = 272 - level // 10
        parts.append(f'<path d="M62 {y} H926" stroke="#c5d7d8"/><text x="50" y="{y+5}" text-anchor="end">{level}</text>')
    for i in range(0, last + 1, last // 6):
        x = points[i][0]
        date, clock = rows[i][0].split()
        parts.append(f'<path stroke="#c5d7d8" stroke-dasharray="4 4" d="M{x} 22 V272"/>'
                     f'<text x="{x}" y="296" text-anchor="middle">{date} {clock}</text>')
    parts.append(f'<polygon points="62,272 {coords} 926,272" fill="#128474" fill-opacity=".09"/>'
                 f'<polyline points="{coords}" fill="none" stroke="#056e68" stroke-width="3"/>')
    for i, (x, y) in enumerate(points):
        parts.append(f'<circle cx="{x}" cy="{y}" r="4" data-i="{i}"><title>'
                     f'{rows[i][0]} UTC · {rows[i][2]} 毫米</title></circle>')
    parts.append('</svg>')
    return ''.join(parts)


def render():
    raw = (HERE / 'tide.csv').read_bytes().replace(b'\r\n', b'\n')
    rows = readings(raw)
    table = ''.join(f'<tr><th scope="row">{i}</th><td>{utc}</td><td>{local}</td><td>{level}</td></tr>'
                    for i, (utc, local, level) in enumerate(rows))
    peaks = [i for i in range(1, len(rows)-1) if rows[i-1][2] < rows[i][2] > rows[i+1][2]]
    answer = ''
    for n, i in enumerate(peaks):
        gap = i - peaks[n-1] if n else '—'
        answer += (f'<tr><th scope="row">{rows[i][0]}</th><td>{rows[i][1]}</td>'
                   f'<td>{rows[i-1][2]} → <b>{rows[i][2]}</b> → {rows[i+1][2]}</td><td>{gap}</td></tr>')
    sources = ''.join(f'<li><a href="{escape(url)}">{label}</a> <code>{digest}</code></li>'
                      for label, url, digest in SOURCES)
    return PAGE.substitute(chart=chart(rows), short=chart(rows[:13]), answer=answer, table=table,
                           sources=sources, license=LICENSE, citation=CITATION,
                           data=b64encode(raw).decode('ascii')).encode('utf-8')


PAGE = Template("""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>鲗鱼涌的水位怎样变化？ · 教师页 · Knowhow R753</title>
<style>
*{box-sizing:border-box}
body{margin:0;color:#15394b;background:#f1f6f7;font:16px/1.65 system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
main{max-width:1080px;margin:auto;padding:20px 24px 44px}
nav,.tools,.step,.axis{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
a{color:#005c61;text-underline-offset:3px}
header{margin:24px 0 18px}
header b,summary{color:#006862}
h1{font-size:clamp(1.6rem,4vw,2.3rem);line-height:1.28;margin:5px 0}
p{margin:6px 0}h2{font-size:1.15rem;margin:12px 0 4px}
button,select{background:white;padding:7px 12px;border-radius:6px;border:1px solid #84a5a7;color:#15394b;font:inherit}
button,select,summary,input{cursor:pointer}
button:disabled{opacity:.45;cursor:default}
button:enabled:hover{background:#d6ece9}
:focus-visible{outline:3px solid #b34b03;outline-offset:2px}
input{accent-color:#006862}
.panel,details{background:#fff;border:1px solid #c5d7d8;border-radius:12px;margin-top:14px;padding:16px 20px}
summary{font-weight:bold;padding:2px 0}
.tools label{display:flex;gap:6px;align-items:center}
.tools input{width:20px;height:20px}
.axis,#span,footer{font-size:.92rem;color:#385465}
.axis{margin-top:16px}
.plot,.scroll{overflow-x:auto}
svg{width:100%;display:block;min-width:730px;cursor:crosshair}
svg text{font:15px system-ui;fill:#304f5c}
circle{fill:#056e68;stroke:white;stroke-width:1.3}
circle.high{fill:white;stroke:#9e3e00;stroke-width:3;r:7px}
circle.selected{fill:#f9bc56;stroke:#112e40;stroke-width:3;r:8px}
output{display:block;background:#e8f4f2;padding:12px;text-align:center;border-radius:8px;font-variant-numeric:tabular-nums}
.step{margin-top:12px;flex-wrap:nowrap}
.step input{min-width:50px;flex:1;height:32px}
.step button{white-space:nowrap}
ol{padding-left:1.5em;margin:5px 0}
table{width:100%;border-collapse:collapse;text-align:left;white-space:nowrap;font-variant-numeric:tabular-nums}
caption{text-align:left;margin:10px 0}
th,td{padding:6px 10px;border-bottom:1px solid #d9e6e6}
thead{background:#eff6f5}
#values{max-height:350px}
#values thead{position:sticky;top:0}
footer{margin-top:20px}
code{overflow-wrap:anywhere}
[hidden]{display:none!important}
@media(max-width:640px){
 main{padding:14px 10px}.panel,details{padding:12px}
 .axis,.tools{gap:4px}.step{gap:6px}.step button{padding:6px 8px}
}
@page{size:A4;margin:12mm}
@media print{
 body{background:white;color:black;font-size:10pt;line-height:1.38}
 .axis,#span{font-size:10pt;margin-top:6px}
 footer{font-size:9pt}output{padding:6px}p,caption{margin:4px 0}
 main{max-width:none;padding:0}header,footer{margin:0}
 h1{font-size:18pt}.panel,details{border:none;padding:0;margin:8px 0}
 nav,.tools,.step,.tip,#raw,#source{display:none!important}
 .scroll,.plot{overflow:visible}svg{min-width:0}
 .panel,#answers{break-inside:avoid}th,td{padding:3px 6px}
 a{color:inherit;text-decoration:none}
}
</style></head><body><main>
<nav><a href="index.html">← 返回教师首页</a><button id="print" type="button" hidden>打印教师页</button></nav>
<header><b>Knowhow R753　/　V206　/　六年级科学 · 教师页</b>
<h1>鲗鱼涌的水位怎样变化？</h1>
<p>香港鲗鱼涌站 Quarry Bay · 站号 329 · 记录编号 3292 · 版本 B</p>
<p>请学生找出水位同时高于前一小时和后一小时的整点，再比较相邻两个高点的间隔。</p></header>
<section class="panel">
<div class="tools" hidden>
<label>观测范围 <select id="range"><option value="72">扩展记录 · 73 条</option><option value="12">原表 · 前 13 条</option></select></label>
<label><input id="mark" type="checkbox">圈出局部高点</label></div>
<p id="span">2023 年 6 月 1 日 00:00 至 6 月 4 日 00:00 UTC，跨度 72 小时，共 73 条记录。</p>
<div class="axis"><b>水位（毫米）</b><span>横轴为 UTC（月/日 时分）</span></div>
<div class="plot">$chart<template id="short">$short</template></div>
<p class="tip" hidden>点按折线图或拖动滑块查看读数。小屏可左右滑动图表。香港时间为 UTC 加 8 小时。</p>
<output id="readout" for="hour" aria-live="polite">请展开逐小时记录表核对水位。</output>
<div class="step" hidden><button id="prev" type="button">上一小时</button>
<input type="range" id="hour" min="0" max="72" value="0" aria-label="从起点经过的小时数">
<button id="next" type="button">下一小时</button></div>
<noscript>交互功能需要启用脚本，完整折线图和逐小时表仍可查看。</noscript>
</section>
<h2>课堂追问</h2>
<ol><li>只看原表的 13 条记录，哪个整点的水位比前一小时和后一小时都高？报出三次读数。</li>
<li>再看扩展记录。相邻两个局部高点总是相隔同样长的时间吗？末次水位最高，为什么还不能圈？</li></ol>
<details id="answers"><summary>教师参考答案与判分依据</summary>
<p>原表中只有 6 月 1 日 11:00 UTC 符合。能说出 1600 &lt; 1680 且 1680 &gt; 1640，即说明了判断依据。</p>
<div class="scroll"><table><caption>完整 73 条记录中的 5 个局部高点 · 与当前筛选无关</caption>
<thead><tr><th>UTC</th><th>香港时间</th><th>前 → 本 → 后（毫米）</th><th>间隔（小时）</th></tr></thead>
<tbody>$answer</tbody></table></div>
<p>四个间隔并不相同。指出任意两个不同间隔并说明最后的 2440 毫米缺少后一小时的读数，即抓住两点依据。首个整点同样缺少前一小时的记录。</p>
<p>同一站连续观测能看出反复涨落。整点采样可能错过两次记录之间的最高水位，无法据此确定精确高潮时刻或预报下次高潮。</p>
</details>
<details id="raw"><summary>逐小时记录表 · 全部 73 条</summary>
<p><a download="tide.csv" href="data:text/csv;base64,$data">保存原始 CSV（UTC，毫米）</a></p>
<div id="values" class="scroll" tabindex="0"><table><thead><tr><th>经过小时</th><th>UTC</th><th>香港时间</th><th>水位（毫米）</th></tr></thead>
<tbody>$table</tbody></table></div></details>
<footer>
<p><b>资料边界</b>　原表 13 条包含在扩展记录中。本站相对水位以站点零点（station zero）为基准，和香港天文台印本的海图基准面之间尚未核实换算关系，不能直接相减。逐小时数据没有印刷页码，另册月极值与潮汐预报须分别查阅。</p>
<p><b>来源</b>　夏威夷大学海平面中心 JASL/UHSLC 研究质量逐小时资料。Caldwell, P. C., M. A. Merrifield &amp; P. R. Thompson (2015), Joint Archive for Sea Level, Version 5.5, NOAA NCEI.
<a href="https://doi.org/10.7289/V5V40S7W">DOI 10.7289/V5V40S7W</a> · <a href="$citation">引用说明</a></p>
<p><a href="$license">数据集许可</a>允许免费使用和再分发。资料可能有误，提供方不保证准确性、完整性或适用性，不作法律用途。仅供教学，不作航行或临水安全指引。</p>
<details id="source"><summary>联网复核原始查询与 SHA-256</summary><ol>$sources</ol></details>
</footer></main>
<script>
'use strict';
const byId = id => document.getElementById(id);
const hour = byId('hour'), range = byId('range'), mark = byId('mark');
const data = Array.from(document.querySelectorAll('#values tbody tr'), row =>
    Array.from(row.cells, c => c.textContent));
const graphs = {72: document.querySelector('svg'), 12: byId('short').content.querySelector('svg')};
const high = i => i > 0 && i < +range.value && +data[i-1][3] < +data[i][3] && +data[i][3] > +data[i+1][3];
let graph = graphs[72];
function show(value) {
    hour.value = value;
    const i = +hour.value, last = +range.value, row = data[i];
    byId('prev').disabled = i === 0;
    byId('next').disabled = i === last;
    for (const point of graph.querySelectorAll('circle')) {
        const n = +point.dataset.i;
        point.classList.toggle('selected', n === i);
        point.classList.toggle('high', mark.checked && high(n));
    }
    const verdict = !mark.checked ? '' : (i === 0 || i === last) ? ' · 所选范围缺一侧记录'
        : high(i) ? ' · 局部高点' : ' · 未同时高于前后读数';
    byId('readout').textContent = row[1] + ' UTC　/　香港 ' + row[2] + '　·　' + row[3] + ' 毫米' + verdict;
    hour.setAttribute('aria-valuetext', byId('readout').textContent);
    const plot = graph.parentElement;
    const x = (62 + 864 * i / last) * graph.clientWidth / 988;
    if (x < plot.scrollLeft || x > plot.scrollLeft + plot.clientWidth) {
        plot.scrollLeft = x - plot.clientWidth / 2;
    }
}
function setRange() {
    const last = +range.value;
    if (graph !== graphs[last]) {
        graph.replaceWith(graphs[last]);
        graph = graphs[last];
    }
    byId('span').textContent = '2023 年 6 月 1 日 00:00 至 ' +
        (last === 72 ? '6 月 4 日 00:00' : '6 月 1 日 12:00') +
        ' UTC，跨度 ' + last + ' 小时，共 ' + (last + 1) + ' 条记录。';
    hour.max = last;
    show(Math.min(+hour.value, last));
}
document.querySelector('.plot').onclick = event => {
    const box = graph.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * 988;
    show(Math.round((x - 62) * +range.value / 864));
};
hour.oninput = mark.onchange = () => show(hour.value);
range.onchange = setRange;
byId('prev').onclick = () => show(+hour.value - 1);
byId('next').onclick = () => show(+hour.value + 1);
const answers = byId('answers');
let wasOpen = false;
window.addEventListener('beforeprint', () => { wasOpen = answers.open; answers.open = true; });
window.addEventListener('afterprint', () => { answers.open = wasOpen; });
byId('print').onclick = () => window.print();
for (const el of document.querySelectorAll('.tools,.step,#print,.tip')) el.hidden = false;
setRange();
</script></body></html>
""")
