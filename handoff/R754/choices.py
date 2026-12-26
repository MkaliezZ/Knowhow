"""Build the offline R754 teacher demonstration of greedy choices and tree traversals."""
from itertools import combinations
from json import dumps
from string import Template


ITEMS = (('甲', 3, 9), ('乙', 2, 8), ('丙', 4, 7), ('丁', 7, 16), ('戊', 6, 15))
TREES = (
    ('基础题', 'K', {'K': ('A', 'B'), 'A': ('C', 'D'), 'B': ('E', '')}),
    ('迁移题', 'T', {'T': ('M', 'N'), 'M': ('P', 'Q'), 'N': ('R', '')}),
)
ORDERS = ('先序', '中序', '后序')


def pack(items):
    return [''.join(x[0] for x in items), sum(x[1] for x in items), sum(x[2] for x in items)]


def cases():
    """The empty pack is one of the 32 subsets. Rules skip things that would not fit."""
    subsets = [pack(items) for n in range(len(ITEMS) + 1) for items in combinations(ITEMS, n)]
    result = {}
    for limit in (10, 8):
        allowed = [s for s in subsets if s[1] <= limit]
        best = max(s[2] for s in allowed)
        rules = []
        for key in (lambda x: x[1], lambda x: -x[2]):
            chosen = []
            left = limit
            for item in sorted(ITEMS, key=key):
                if item[1] <= left:
                    chosen.append(item)
                    left -= item[1]
            rules.append(pack(chosen))
        result[limit] = dict(rules=rules, count=len(allowed), winners=[s for s in allowed if s[2] == best])
    return subsets, result


def tree_views():
    views = []
    for label, root, original in TREES:
        for swap in (False, True):
            branches = dict(original)
            if swap:
                branches[root] = original[root][::-1]

            def walk(node, order):
                if not node:
                    return ''
                children = [walk(child, order) for child in branches.get(node, ('', ''))]
                children.insert(order, node)
                return ''.join(children)

            caption = label + (' · 交换后' if swap else ' · 原树')
            shapes = []
            points = {root: (160, 27)}
            for node in (root, *branches[root]):
                x, y = points[node]
                step = 78 if node == root else 38
                for child, dx in zip(branches[node], (-step, step)):
                    if child:
                        points[child] = x + dx, y + 65
                        shapes.append(f'<line x1="{x}" y1="{y}" x2="{x+dx}" y2="{y+65}"/>')
            for node, (x, y) in points.items():
                shapes.append(f'<g data-node="{node}" transform="translate({x} {y})">'
                              f'<circle r="19"/><text y="6">{node}</text><text x="24" y="-11"></text></g>')
            desc = '。'.join(f'{node} 的左、右孩子分别为 {left or "空"}、{right or "空"}'
                            for node, (left, right) in branches.items())
            svg = (f'<svg viewBox="0 0 320 185" role="img" aria-label="{caption}。{desc}">'
                   + ''.join(shapes) + '</svg>')
            views.append((caption, svg, [walk(root, order) for order in range(3)]))
    return views


def render():
    subsets, limits = cases()
    inputs = ''.join(f'<label><input type="checkbox" value="{name}"><b>{name}</b>'
                     f'<span>{weight} 千克</span><span>{value} <i>元</i></span></label>'
                     for name, weight, value in ITEMS)
    comparison = ''
    for limit, case in limits.items():
        unit = '元' if limit == 10 else '分'
        best, = case['winners']
        for title, chosen in zip(('最轻优先', '单件价值最高优先' if limit == 10 else '单件得分最高优先'), case['rules']):
            name, weight, value = chosen
            delta = best[2] - value
            result = f'少 {delta} {unit}' if delta else '本次最优'
            comparison += (f'<tr><td>{limit} 千克</td><td>{title}</td><td>{"→".join(name)}'
                           f'，{weight} 千克，{value} {unit}</td><td>{result}</td></tr>')
    views = tree_views()
    panels, records = '', ''
    for i, (caption, svg, orders) in enumerate(views):
        panels += (f'<figure data-view="{i}"' + (' hidden' if i >= 2 else '') + '>'
                   f'<figcaption>{caption}</figcaption>{svg}<output></output></figure>')
        records += (f'<tr><th scope="row">{caption}</th>' +
                    ''.join(f'<td>{" ".join(s)}</td>' for s in orders) + '</tr>')
    return PAGE.substitute(inputs=inputs, comparison=comparison, panels=panels, records=records,
                           data=dumps(dict(subsets=subsets, limits=limits, orders=[x[2] for x in views]),
                                      ensure_ascii=False, separators=(',', ':'))).encode('utf-8')


PAGE = Template("""<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>试装背包与遍历二叉树 · 教师页 · Knowhow R754</title>
<style>
*{box-sizing:border-box}
body{margin:0;color:#15394b;background:#f1f6f7;font:16px/1.6 system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
main{max-width:980px;margin:auto;padding:20px 24px 36px}
nav,.bar,.boards,#items{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
nav{justify-content:space-between}a,h2,summary,header b{color:#00655f}a{text-underline-offset:4px}
h1,h2,h3{line-height:1.35;margin:8px 0}
h1{font-size:clamp(1.4rem,4vw,2.1rem)}h2{font-size:1.28rem}h3{font-size:1.04rem;margin-top:18px}
header{margin:18px 0}p{margin:6px 0}
section{background:white;padding:16px 20px;border:1px solid #c5d7d8;border-radius:12px;margin:14px 0}
button,select,#items label{background:white;border:1px solid #84a5a7;border-radius:7px;padding:7px 12px;color:inherit;font:inherit}
button,select,input,summary,#items label{cursor:pointer}button:disabled{opacity:.45;cursor:default}
button:enabled:hover,#items label:has(input:checked){background:#d6ece9}
:focus-visible{outline:3px solid #b34b03;outline-offset:2px}
.bar,#items,details{margin-top:12px}input{accent-color:#006862}
#items label{flex:auto;min-width:108px;text-align:center;padding:7px}
#items input{width:18px;height:18px;margin:0 7px 0 0;vertical-align:middle}
#items span{display:block}i{font-style:normal}summary{font-weight:bold}
output{display:block;padding:10px 12px;border-radius:7px;background:#e8f4f2;font-weight:600}
#pack{margin-top:12px}#pack.over{background:#fff0e0;color:#833800}
table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums;text-align:left}
th,td{padding:6px 10px;border-bottom:1px solid #d9e6e6}thead{background:#eff6f5}
.scroll{overflow:auto}details .scroll{max-height:330px}details thead{position:sticky;top:0}
.note{font-size:.92rem;color:#385465;margin-top:14px}
figure{margin:0;flex:1 1 275px;min-width:0;text-align:center}
figcaption{font-weight:600}svg{display:block;width:100%;max-width:380px;margin:auto}
svg line,svg circle{stroke:#45616a;stroke-width:2}svg circle{fill:white}
svg text{text-anchor:middle;fill:#173844;font-size:18px;font-weight:bold}
svg text:last-child{font-size:14px;fill:#804000}
.done circle{fill:#bee5dc}.here circle{stroke:#8c4400;stroke-width:4;fill:#ffe7b5}
#step{min-width:95px;flex:1;height:30px}[hidden]{display:none!important}
@media(max-width:600px){
 main{padding:12px 9px}section{padding:10px}.bar,#items{gap:6px}
 th,td{padding:5px 4px;font-size:14px}button,select{padding:7px 8px}
 #items label{min-width:77px}#answers td{font-size:13px}#answers th{width:22%}
}
@page{size:A4;margin:14mm}
@media print{
 body{color:black;background:white;font-size:11pt;line-height:1.45}
 main,section{max-width:none;margin:0;padding:0;border:none}nav,.bar,.tip,details{display:none}
 header{margin:0 0 10px}h1{font-size:18pt}h2{font-size:14pt}
 #trees{break-before:page;page-break-before:always}
 #items label{min-width:0}#items input,figure output,#status,svg text:last-child{display:none}
 .boards figure[hidden]{display:block!important}.boards{gap:4px}.boards figure{flex-basis:46%}
 .boards circle{fill:white;stroke:#45616a;stroke-width:2}svg{max-width:272px}
 th,td{padding:5px 6px}table,figure{break-inside:avoid}output{padding:5px;border:1px solid #abc}
}
</style></head><body><main>
<nav><a href="index.html">← 返回教师首页</a><button id="print">打印教师页</button></nav>
<header><b>Knowhow R754　/　高三信息科技选修 · 教师页</b>
<h1>试装背包与遍历二叉树</h1>
<p>先让学生独立作答，再投屏核对。下方含参考答案。</p></header>
<noscript>开启脚本可逐步演示。两张教师参考表仍可直接阅读。</noscript>
<section>
<h2>V021　最先选中的物品，一定要留下吗？</h2>
<p>每件最多装一次，不能拆分。按所选规则依次装入还放得下的物品，不再调换。目标是在限重内让总价值或总分最高。</p>
<div class="bar"><label>题目 <select id="capacity"><option value="10">基础题 · 限重 10 千克</option>
<option value="8">迁移题 · 限重 8 千克</option></select></label><button id="clear">清空背包</button></div>
<div id="items">$inputs</div>
<div class="bar"><button id="light">最轻优先</button><button id="high">单件价值最高优先</button>
<button id="best">试装最优组合</button></div>
<output id="pack" aria-live="polite"></output>
<p id="check"></p>
<details><summary>核对全部 32 种组合（含空包）</summary><div class="scroll">
<table><thead><tr><th>物品</th><th>重量</th><th id="metric">总价值</th><th>检验结果</th></tr></thead>
<tbody id="all"></tbody></table></div></details>
<h3>教师参考 · 两种规则的结果</h3>
<p>基础题检验最轻优先，迁移题检验单件得分最高优先。另外两行可用于课堂比较。</p>
<table><thead><tr><th>上限</th><th>规则</th><th>装入顺序和结果</th><th>与最优比较</th></tr></thead>
<tbody>$comparison</tbody></table>
<p>10 千克时，甲和丁共 25 元，比最轻优先多 1 元。8 千克时，乙和戊共 23 分，比单件得分最高优先多 7 分。找到一个更好的可行组合就能反驳“总是最优”。</p>
<h3>追问 · 比较时漏掉了哪一步？</h3>
<p>丁和戊合计 31 元，能推翻 10 千克题的结论吗？两件共 13 千克，已经超重。换成 8 千克题，甲和丙共 7 千克、16 分，虽然装得下，也只能与丁打平。</p>
<p class="note">沪科教版高二《选择性必修1 数据与数据结构》印刷第89页，图4-12。教材用二叉树列举方案。基础题沿用五件物品的重量、价值和上限，迁移题将价值换成相同数值的展品得分，另设 8 千克上限。两种贪心规则由题目给定。</p>
</section>
<section id="trees">
<h2>V026　交换两棵子树后，什么时候记录根？</h2>
<p>每次都先遍历左子树，再遍历右子树。先序先记根，中序在两棵子树之间记根，后序最后记根。每棵子树都按同一规则遍历。交换时只调换根的左右子树，各子树内部保持不变。</p>
<div class="bar"><label>题目 <select id="tree"><option value="0">基础题 · 根 K</option>
<option value="2">迁移题 · 根 T</option></select></label>
<label>遍历 <select id="order"><option value="0">先序</option><option value="1">中序</option>
<option value="2">后序</option></select></label><button id="reset">回到起点</button></div>
<div class="boards">$panels</div>
<div class="bar"><button id="prev">上一步</button><input id="step" type="range" min="0" max="6" value="0" aria-label="已记录的节点数"><button id="next">下一步</button></div>
<p id="status" aria-live="polite"></p>
<p class="tip">用滑块逐步比较。节点旁的数字表示第几步记录，粗圈标出本步刚记录的节点。</p>
<h3>教师参考 · 完整顺序</h3>
<table id="answers"><thead><tr><th>树形</th><th>先序</th><th>中序</th><th>后序</th></tr></thead>
<tbody>$records</tbody></table>
<p>基础题要求按先序遍历。先记 K，再完成 A 所在的子树，才轮到 B。迁移题在三种遍历中选一种，原记录最后是 T，说明使用后序。交换后 R N 整段移到前面，P 仍在 Q 前，T 仍在最后。</p>
<p class="note">沪科教版高二《选择性必修1 数据与数据结构》印刷第88页，图4-11。两棵树与交换任务均为另设。背包题对应高三选修模块1内容要求1.5，遍历题对应1.4。两页都出自选择性必修1，选修1《算法初步》的原页仍待核。</p>
</section></main>
<script id="data" type="application/json">$data</script>
<script>
'use strict';
const byId = id => document.getElementById(id);
const {subsets, limits, orders} = JSON.parse(byId('data').textContent);
const capacity = byId('capacity'), boxes = [...document.querySelectorAll('#items input')];
function weigh() {
  const names = boxes.filter(x => x.checked).map(x => x.value).join('');
  const [,weight,value] = subsets.find(s => s[0] === names);
  const limit = +capacity.value, highest = limits[limit].winners[0][2], unit = limit === 10 ? '元' : '分';
  const gap = limit - weight;
  const verdict = gap < 0 ? '超重 ' + (-gap) + ' 千克，不可行' :
    '剩余 ' + gap + ' 千克，' + (value === highest ? '已达最优' : '距最优还差 ' + (highest-value) + ' ' + unit);
  byId('pack').classList.toggle('over', gap < 0);
  byId('pack').textContent = limit + ' 千克上限 · ' + (names || '空包') + ' · ' + weight + ' 千克 · ' + value + ' ' + unit + ' · ' + verdict;
}
function choose(names) {
  boxes.forEach(box => { box.checked = names.includes(box.value); });
  weigh();
}
function compare() {
  const limit = +capacity.value, record = limits[limit], [best,weight,value] = record.winners[0];
  const unit = limit === 10 ? '元' : '分';
  document.querySelectorAll('#items i').forEach(x => { x.textContent = unit; });
  byId('high').textContent = limit === 10 ? '单件价值最高优先' : '单件得分最高优先';
  byId('metric').textContent = limit === 10 ? '总价值' : '总分';
  byId('check').textContent = '已核对 32 种组合，其中 ' + record.count + ' 种可行。最优组合为 ' +
    best + '，共 ' + weight + ' 千克，' + value + ' ' + unit + '。';
  byId('all').replaceChildren();
  for (const [name,w,v] of subsets) {
    const row = byId('all').insertRow();
    for (const cell of [name || '空包',w+' 千克',v+' '+unit,w > limit ? '超重' : v === value ? '最优' : '可行'])
      row.insertCell().textContent = cell;
  }
  choose(record.rules[limit === 10 ? 0 : 1][0]);
}
byId('clear').onclick = () => choose('');
byId('light').onclick = () => choose(limits[capacity.value].rules[0][0]);
byId('high').onclick = () => choose(limits[capacity.value].rules[1][0]);
byId('best').onclick = () => choose(limits[capacity.value].winners[0][0]);
capacity.onchange = compare;
boxes.forEach(box => { box.onchange = weigh; });
compare();

const tree = byId('tree'), order = byId('order'), step = byId('step');
function draw() {
  const start = +tree.value, n = +step.value;
  document.querySelectorAll('figure').forEach((figure,i) => {
    figure.hidden = i < start || i > start + 1;
    if (figure.hidden) return;
    const path = orders[i][+order.value].slice(0,n);
    figure.querySelector('output').textContent = path.split('').join(' → ') || '尚未记录';
    figure.querySelectorAll('g').forEach(g => {
      const pos = path.indexOf(g.dataset.node);
      g.classList.toggle('done', pos >= 0);
      g.classList.toggle('here', n > 0 && pos === n - 1);
      g.lastElementChild.textContent = pos < 0 ? '' : String(pos+1);
    });
  });
  byId('prev').disabled = n === 0;
  byId('next').disabled = n === 6;
  byId('status').textContent = order.selectedOptions[0].textContent + ' · 已记录 ' + n + ' / 6 个节点' +
    (n ? ' · 本步原树记 ' + orders[start][order.value][n-1] + '，交换后记 ' + orders[start+1][order.value][n-1] : '');
}
function seek(n) { step.value = n; draw(); }
byId('prev').onclick = () => seek(+step.value-1);
byId('next').onclick = () => seek(+step.value+1);
byId('reset').onclick = () => seek(0);
tree.onchange = () => { order.value = tree.value === '0' ? '0' : '2'; seek(0); };
order.onchange = () => seek(0);
step.oninput = draw;
draw();
byId('print').onclick = () => window.print();
</script></body></html>
""")
