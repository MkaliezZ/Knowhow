"""Render the 24 reviewed pairs and a separate teacher key, entirely offline."""
from html import escape
from pathlib import Path
from runpy import run_path


HERE = Path(__file__).resolve().parent
BASE = run_path(str(HERE.parent / 'R745/build.py'))
STUDENT = run_path(str(HERE.parent / 'R745/student.py'))
read, sheet = BASE['read'], BASE['sheet']
from export_core_practice import figure_svg
from page_reference import pack_stem


STYLE = STUDENT['STYLE'] + """
.brand{display:flex;justify-content:space-between;align-items:center;gap:10px}
.brand a{color:inherit;letter-spacing:normal;font:600 16px/1.6 system-ui}
.meta strong{color:var(--leaf)}
svg{display:block;max-width:100%;height:auto;margin:14px auto}
.number{display:flex;gap:10px;align-items:center;margin-top:16px}
.number input{min-width:0;width:9em;font:inherit;padding:6px 10px;border-radius:6px;
  color:var(--ink);border:1px solid #92aaa0}
.number input:focus-visible{outline:3px solid #98611c;outline-offset:2px}
@media(max-width:600px){
  .filters{grid-template-columns:repeat(2,minmax(0,1fr))}
  .filters label:last-of-type{grid-column:auto}
  .filters label,select{min-width:0}
  select,button{padding-inline:6px}
  #print{grid-column:1/-1}
  h2{font-size:19px;gap:10px}
  .code{padding-right:10px}
  .number input{width:7em}
}
@media print{
  article{break-inside:avoid}
  fieldset,.writing{margin-top:4mm}
  .kind{padding-top:3mm}
  .choice{margin-top:1.5mm;padding:.6mm 0}
  .number input{border:0;border-bottom:1px solid;border-radius:0;appearance:textfield}
  svg{max-height:46mm;width:auto;margin:3mm auto}
}
"""

SCRIPT = """
const byId = id => document.getElementById(id);
const group = byId('group'), relation = byId('relation');
const cards = [...document.querySelectorAll('article')];
function filterCards() {
  let count = 0;
  for (const card of cards) {
    card.hidden = !!((group.value && group.value !== card.dataset.group)
                  || (relation.value && relation.value !== card.dataset.relation));
    if (!card.hidden) count++;
  }
  byId('count').textContent = '已选 ' + count + ' 组 · ' + (count * 2) + ' 题';
  byId('empty').hidden = count > 0;
  byId('print').disabled = byId('clear').disabled = count === 0;
}
function fromHash() {
  const [code, side] = location.hash.slice(1).split('-');
  group.value = cards.some(c => c.dataset.group === code) ? code : '';
  relation.value = group.value && ['same','cross'].includes(side) ? side : '';
  filterCards();
}
for (const selector of [group, relation]) selector.addEventListener('change', filterCards);
byId('reset').addEventListener('click', () => {
  group.value = relation.value = '';
  filterCards();
});
byId('clear').addEventListener('click', () => {
  for (const input of document.querySelectorAll('article:not([hidden]) input')) {
    if (input.type === 'radio') input.checked = false;
    else input.value = '';
  }
});
byId('print').addEventListener('click', () => window.print());
window.addEventListener('hashchange', fromHash);
fromHash();
"""


def exercise(code, index, question):
    if question['type'] == 'number':
        label = ('01　基础题', '02　迁移题')[index]
        html = (f'<fieldset><legend><span class="kind">{label}</span>{escape(question["prompt"])}</legend>'
                f'<label class="number">填数<input type="number" name="{code}-{index}" step="any" '
                f'inputmode="decimal"><span>{escape(question["unit"])}</span></label></fieldset>')
    else:
        html = STUDENT['_exercise'](code, index, question)
    if question.get('figure'):
        # Inline HTML already gives SVG its namespace. Keep the accessible title.
        svg = figure_svg(question['figure']).decode().replace(' xmlns="http://www.w3.org/2000/svg"', '', 1)
        html = html.replace('</legend>', '</legend>' + svg, 1)
    return html


def card(group, side, relation, direction, peer, pair):
    code = f'{group["id"]}-{side}'
    exercises = '\n'.join(exercise(code, i, q) for i, q in enumerate(pair))
    return f"""<article id="{code}" data-group="{group['id']}" data-relation="{side}">
<div class="identity"><b>Knowhow · R750</b><span>班级 __________　姓名 __________　日期 __________</span></div>
<h2><span class="code">{group['id']}</span>{relation}复习 · {escape(peer['subject'])}</h2>
<p class="meta"><strong>建议复习年级　{group['review_grade']} 年级</strong><span>{direction}</span>
<span>教材年级　{peer['grade']} 年级</span><span>知识点主年级　{peer['topic_grade']} 年级</span></p>
{exercises}
<div class="writing">我的思路<div></div><div></div></div>
</article>"""


def worksheet(groups, cards, forms):
    directions = '，'.join(text for kind, text in [('单选', '选择题每题选一项'), ('数值', '填数题只填数字')]
                          if kind in forms)
    options = STUDENT['_options'](g['id'] for g in groups if g['same'] or g['cross'])
    return f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>关联复习 · 学生用 · Knowhow R750</title>
<style>{STYLE}</style>
</head>
<body>
<header>
<div class="brand">KNOWHOW　/　R750<a href="index.html">← 返回主练</a></div>
<h1>关联复习</h1>
<p>按主练组号找题，再选同科或跨科。{directions}。打印时每组一页。</p>
<div class="filters" role="group" aria-label="筛选、作答与打印">
<label>主练组号<select id="group"><option value="">全部组号</option>{options}</select></label>
<label>关联<select id="relation"><option value="">全部关联</option>
<option value="same">同科</option><option value="cross">跨科</option></select></label>
<button type="button" id="reset">清除筛选</button>
<button type="button" id="clear">清空所选作答</button>
<button type="button" id="print">打印所选</button>
</div>
<output id="count" aria-live="polite"></output>
<p id="empty" hidden>这个组号没有所选的复习类型。请换一种关联或清除筛选。</p>
</header>
<main>
{cards}
</main>
<script>{SCRIPT}</script>
</body>
</html>"""


def documents(groups=None, *, edition='R750', group_count=14, question_count=48):
    if groups is None:
        groups = read(HERE / 'routes.json')
    ids = [qid for g in groups for side in ('same', 'cross') if g[side] for qid in g[side]['questions']]
    needed = set(ids)
    primary = {qid for g in groups for qid in g['questions']}
    if len(groups) != group_count or len(ids) != question_count or len(needed) != question_count or primary & needed:
        raise ValueError('Duplicate or missing R750 review questions')
    bank = {}
    for subject in sorted({pack_stem(key) for key in needed}):
        for q in read(BASE['ROOT'] / 'content' / 'subjects' / f'{subject}.json')['questions']:
            if q['id'] in needed:
                bank[q['id']] = q
    # Some older questions live in the shared curriculum rather than a subject pack.
    if needed - bank.keys():
        for q in read(BASE['ROOT'] / 'content' / 'curriculum.json')['questions']:
            if q['id'] in needed and q['id'] not in bank:
                bank[q['id']] = q
    if edition == 'R750':
        bank = run_path(str(HERE.parents[1] / 'tests/r761_placements.py'))['before_r792_bank'](bank)
    cards = []
    answers = ['组号 建议复习年级 关联 方向 学科 题型 作答形式 题号 题干 选项 答案 单位 绝对误差上限 讲解 图注 知识点编号 知识点 主年级 教材年级 版本 册次 章节 印刷页 资料链接 课标条目 课标原件'.split()]
    for g in groups:
        for side, relation in [('same', '同科'), ('cross', '跨科')]:
            peer = g[side]
            if not peer:
                continue
            pair = [bank[qid] for qid in peer['questions']]
            if ([q.get('transfer', False) for q in pair] != [False, True]
                    or any(q['topic'] != peer['topic'] or q['type'] not in ('choice', 'number') for q in pair)
                    or [q['id'] for q in pair if q.get('figure')] != peer['figures']):
                raise ValueError(f"Invalid R750 review pair for {g['id']} {side}")
            direction = '先学' if peer['link']['prerequisite'] == peer['topic'] else '后续'
            cards.append(card(g, side, relation, direction, peer, pair))
            for kind, q in zip(('基础', '迁移'), pair, strict=True):
                options = [f'{letter}. {text}' for letter, text in zip('ABCD', q.get('options', []))]
                choice = q['type'] == 'choice'
                key = options[q['correct']] if choice else f"{q['value']:g}"
                answers.append([g['id'], g['review_grade'], relation, direction, peer['subject'], kind,
                                '单选' if choice else '数值', q['id'], q['prompt'], '  '.join(options),
                                key, q.get('unit', ''), q.get('tolerance', ''), q['feedback'],
                                q.get('figure', {}).get('caption', ''), peer['topic'], peer['title'],
                                peer['topic_grade'], peer['grade'], peer['name'], peer['volume'],
                                peer['chapter'], peer['printed'], peer['reference'], peer['section'],
                                peer['standard_reference']])
    student = worksheet(groups, '\n'.join(cards), {r[6] for r in answers[1:]})
    return {'student/review.html': student.replace('R750', edition).encode(),
            'teacher/review-answers.csv': sheet(answers)}
