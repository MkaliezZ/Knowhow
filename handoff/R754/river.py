"""Build the offline V056 classroom comparison from the reviewed estimates."""
from datetime import date
from html import escape
import json
from pathlib import Path
import re
from string import Template


def panel(rows, field, title, unit, ticks):
    """Mark only the two estimates. The printed intervals are not error bars."""
    low, high = ticks[0], ticks[-1]
    lines = []
    for row in rows:
        value = row[field]
        match = re.fullmatch(r'约 (\d+)' + re.escape(unit) + r'(，.*)?', value)
        if not match or not low <= int(match[1]) <= high:
            raise ValueError(f'Unexpected graph estimate: {value}')
        offset = (int(match[1]) - low) / (high - low)
        lines.append(f'<tr><th scope="row">{escape(row["time"])}</th><td>{escape(value)}'
                     f'<div class="scale" aria-hidden="true"><i style="left:{offset:.4%}"></i></div></td></tr>')
    labels = ''.join(f'<span>{x}</span>' for x in ticks)
    return (f'<table class="{field}"><caption>{title} <small>（{unit.strip()}）</small></caption>'
            f'<tbody>{"".join(lines)}</tbody><tfoot aria-hidden="true"><tr><td></td>'
            f'<td><div class="ticks">{labels}</div></td></tr></tfoot></table>')


def render():
    data = json.loads(Path(__file__).with_name('river.json').read_bytes())
    morning, evening, next_am, next_pm = data['readings']
    if (data['counts_as_original'] or
            [r['time'] for r in data['readings']] != ['06:00', '18:00'] * 2 or
            morning['date'] != evening['date'] or next_am['date'] != next_pm['date']):
        raise ValueError('Expected two pairs of comparison times from the separate report')
    first = date.fromisoformat(morning['date'])
    second = date.fromisoformat(next_am['date'])
    charts = (panel((morning, evening), 'concentration', '溶解氧浓度', ' mg/L', range(3, 19, 3))
              + panel((morning, evening), 'saturation', '溶解氧饱和度', '%', range(50, 201, 50)))
    discussion = ''
    for i, (label, item) in enumerate(zip(('怎样读单位', '能推断到哪一步'), data['items'], strict=True), 1):
        discussion += (f'<article><h3>{i}　{label}</h3><p>{escape(item["prompt"])}</p>'
                       f'<details id="key{i}"><summary>教师解答</summary>'
                       f'<p>{escape(item["answer"])}</p></details></article>')
    figure, overview, archive, index = data['sources']
    standard, = data['standard_sources']
    links = [
        (figure['url'], f"图 {data['figure']} · 印刷第 {data['printed']} 页（流域 PDF 第 {data['leaf']} 页）"),
        (overview['url'], f"监测概况 · 印刷第 {overview['printed']} 页"),
        (index['url'], '年报目录'),
        (data['original']['reference'], '原登记网页'),
        (archive['url'], '站点表存档'),
        (standard['url'], f"{data['section']} · 课标第 {standard['printed']} 页"),
    ]
    anchors = ''.join(f'<a href="{escape(url)}">{escape(text)}</a>' for url, text in links)
    return PAGE.substitute(
        station=escape(data['station']), name=escape(data['station_name']),
        date=f'{first.year} 年 {first.month} 月 {first.day} 日', charts=charts,
        next_date=f'{second.month} 月 {second.day} 日',
        am=escape(next_am['concentration']), pm=escape(next_pm['concentration']),
        questions=discussion, volume=escape(data['volume']), links=anchors,
        boundary=escape(data['boundary']), report=escape(data['report']),
    ).encode('utf-8')


PAGE = Template("""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>清晨和傍晚的溶解氧 · V056 另册对读 · Knowhow R754</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f1f6f7;color:#15394b;font:16px/1.65 system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
main{max-width:960px;margin:auto;padding:18px 24px 36px}
nav,.tools,.sources{display:flex;align-items:center;flex-wrap:wrap;gap:8px 18px}
nav{justify-content:space-between}.tools{gap:8px}
button,summary{cursor:pointer;font:inherit;color:#00655f}
button{padding:8px 12px;background:white;border:1px solid #84a5a7;border-radius:7px}
button:hover,summary:hover{background:#d6ece9}
button:focus-visible,summary:focus-visible,a:focus-visible{outline:3px solid #b34b03;outline-offset:3px}
a{color:#00655f;text-underline-offset:4px}header{margin:20px 0}
p{margin:6px 0}h1,h2,h3{line-height:1.35;margin:8px 0}
h1{font-size:clamp(1.65rem,4vw,2.1rem)}h2{font-size:1.22rem}h3{font-size:1.06rem}
header b,h3,summary{color:#00655f;font-weight:650}
section{margin:14px 0;border:1px solid #c5d7d8;border-radius:12px;background:white;padding:14px 20px}
.note,footer{color:#3c5766;font-size:.93rem}footer{overflow-wrap:anywhere}
.charts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:14px 0}
table{width:100%;border:1px solid #c5d7d8;border-radius:8px;border-spacing:0;font-variant-numeric:tabular-nums}
caption{padding-bottom:6px;font-weight:650;text-align:left;color:#00655f}
.saturation caption{color:#864300}small{font-weight:500}
th,td{padding:9px 12px 7px;text-align:left}th{vertical-align:top;width:4.6em;color:#3c5766}
td{padding-left:0}tbody tr+tr>*{border-top:1px solid #dfebec}
.scale,.ticks{margin:0 12px}.scale{position:relative;border-top:2px solid #829ca7;margin-top:10px;margin-bottom:5px}
i{position:absolute;top:-1px;width:12px;height:12px;border:4px solid #00655f;
  border-radius:50%;transform:translate(-50%,-50%)}
.saturation i{border-radius:0;border-color:#964900;transform:translate(-50%,-50%) rotate(45deg)}
.ticks{display:flex;justify-content:space-between;color:#3c5766;font-size:.82rem}
.ticks span{width:0;display:flex;justify-content:center}
tfoot td{padding-top:0}aside{padding:8px 12px;border-left:3px solid #397e78;background:#f0f7f6}
article+article{margin-top:10px;padding-top:6px;border-top:1px solid #d4e2e3}
summary{width:fit-content;padding:8px 8px 8px 0}
details p{margin:0;padding:10px 14px;background:#edf6f4;border-left:3px solid #397e78}
.sources{margin:8px 0}
@media(max-width:780px){.charts{grid-template-columns:1fr}}
@media(max-width:540px){
main{padding:12px 10px 24px}section{padding:12px}nav{gap:12px}.tools{width:100%}
button{flex:auto;padding:8px 4px;font-size:.93rem}th{width:4em;padding:8px 6px}td{font-size:.93rem}
}
@page{size:A4;margin:13mm}
@media print{
nav,summary,details:not([open]){display:none}
body{font-size:10.5pt;line-height:1.45;color:#111;background:white}
main,header{max-width:none;padding:0;margin:0}
h1{font-size:17pt}h2{font-size:12pt}h3{font-size:11pt}
h1,h2,h3,p{margin:3pt 0}section{padding:6pt 9pt;margin:7pt 0}
.charts{grid-template-columns:1fr 1fr;gap:12pt;margin:6pt 0}
th,td,aside,details p{padding:4pt}td{padding-left:0}
details[open] p:before{content:"教师解答　";font-weight:bold}
section,article,footer{break-inside:avoid}
footer,.note{font-size:9pt}.sources{gap:3pt 10pt}a{color:inherit}
}
</style></head>
<body><main>
<nav><a href="index.html">返回教师页</a>
<div class="tools"><button id="toggle" aria-controls="key1 key2" hidden>显示全部解答</button>
<button id="print" hidden>打印当前页</button></div></nav>
<header><b>V056 另册对读　·　高中地理　·　R754</b>
<h1>清晨和傍晚的溶解氧</h1>
<p>测站 $station　$name</p></header>
<section aria-labelledby="read"><h2 id="read">$date · 两个时刻</h2>
<p class="note">同一时刻，分别读每升水中的溶解氧质量和相对饱和值的百分比。两图刻度不同，点位只表示估读值。</p>
<div class="charts">$charts</div>
<aside><strong>$next_date · 再看浓度</strong>　06:00 $am，18:00 $pm。</aside>
<p class="note">图中只选两个时刻，不能据此复原全天曲线或确定峰值时刻。</p></section>
<section aria-labelledby="discuss"><h2 id="discuss">课堂讨论</h2>
$questions</section>
<footer><strong>美国地质调查局 · $volume</strong><br>$report
<div class="sources">$links</div>
<p>$boundary</p>
<p>本页供课堂对读，讨论题不计入题库。图表和解答可离线使用，查看来源链接需联网。</p></footer>
</main><script>
const keys=Array.from(document.querySelectorAll('details'));
const toggle=document.getElementById('toggle'), printPage=document.getElementById('print');
const allOpen=()=>keys.every(key=>key.open);
function sync(){toggle.textContent=allOpen()?'收起全部解答':'显示全部解答'}
for(const key of keys) key.addEventListener('toggle',sync);
toggle.onclick=()=>{const open=!allOpen(); for(const key of keys) key.open=open; sync()};
printPage.onclick=()=>window.print();
sync();toggle.hidden=printPage.hidden=false;
</script></body></html>
""")
