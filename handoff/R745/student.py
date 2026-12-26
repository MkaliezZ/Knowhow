"""Build the standalone, ungraded R745 student worksheet."""
from html import escape


STYLE = """
:root{color-scheme:light;--ink:#172e2b;--leaf:#086451;--muted:#516761;--rule:#ccd9d3;--paper:#fff}
*{box-sizing:border-box}
[hidden]{display:none!important}
body{margin:0;background:#f2f5f1;color:var(--ink);font:17px/1.7 system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
header,main{max-width:880px;padding:0 20px;margin:0 auto}
h1,h2,h3,p,fieldset,legend{margin:0;padding:0}
header{padding-top:32px}
.brand,.code{font:700 14px/1.5 ui-monospace,monospace;letter-spacing:.08em;color:var(--leaf)}
h1{font-size:clamp(1.65rem,4vw,2.1rem);margin:6px 0 4px;line-height:1.4}
header p,.meta,output{font-size:15px;color:var(--muted)}
.filters{display:flex;align-items:end;gap:12px;flex-wrap:wrap;margin-top:20px}
.filters label{font-size:14px;color:var(--muted);flex:1 1 125px}
button,select{font:inherit;font-size:16px;color:var(--ink);background:white;border:1px solid #a6bcb2;
  border-radius:8px;min-height:44px;padding:0 14px;cursor:pointer}
button:focus-visible,select:focus-visible{outline:3px solid #98611c;outline-offset:3px}
select{display:block;width:100%;margin-top:4px}
#print{color:white;background:var(--leaf);border-color:var(--leaf);font-weight:650}
button:disabled{opacity:.5;cursor:default}
output{display:block;margin:16px 0 10px;font-variant-numeric:tabular-nums}
#empty{margin-top:20px;color:var(--muted)}
article{padding:24px 32px 30px;background:var(--paper);border:1px solid var(--rule);border-radius:12px;margin-bottom:20px}
h2{font-size:22px;line-height:1.4;display:flex;align-items:center;gap:14px}
.code{font-size:18px;border-right:1px solid var(--rule);padding-right:14px}
.meta{display:flex;gap:4px 20px;flex-wrap:wrap;margin:7px 0 0}
fieldset{border:0;min-inline-size:0;margin-top:22px}
legend{width:100%;font-weight:650;line-height:1.65;overflow-wrap:anywhere}
.kind{display:block;padding-top:16px;border-top:1px solid var(--rule);color:var(--leaf);font-size:15px;margin-bottom:6px}
.choice{display:flex;gap:10px;position:relative;align-items:baseline;margin-top:6px;padding:7px 10px;
  border:1px solid transparent;border-radius:7px;cursor:pointer;line-height:1.55}
.choice input{position:absolute;opacity:0}
.letter{flex:none;width:1.65em;line-height:1.55em;text-align:center;border:1px solid #99b3a9;
  border-radius:50%;font:600 .9em/1.55em system-ui;color:#254f46}
.choice input:checked+.letter{background:var(--leaf);border-color:var(--leaf);color:white}
.choice input:focus-visible+.letter{outline:3px solid #98611c;outline-offset:2px}
@media(hover:hover){.choice:hover{background:#f1f7f4}}
.writing,.identity{display:none}
@media(max-width:600px){
  header,main{padding-inline:12px}
  header{padding-top:18px}
  .filters{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .filters label:last-of-type{grid-column:1/-1}
  article{padding:18px 16px;margin-bottom:14px}
  .choice{padding:8px 0;gap:8px}
}
@page{size:A4;margin:16mm 17mm}
@media print{
  :root{--ink:#111;--leaf:#111;--muted:#333;--rule:#999}
  body{font-size:13pt;background:white}
  header,#empty{display:none}
  main,article{padding:0;margin:0;max-width:none;border:0}
  article:not([hidden])~article:not([hidden]){break-before:page}
  .identity{display:flex;justify-content:space-between;margin-bottom:7mm;font-size:11pt}
  .meta{font-size:11pt}
  h2{font-size:17pt}
  fieldset{break-inside:avoid;margin-top:7mm}
  .kind{font-size:12pt;padding-top:4mm}
  .choice{margin-top:2.5mm;padding:1mm 0;border:0}
  .choice input:checked+.letter{background:white;color:black;border:2px solid black}
  .writing{display:block;color:#555;font-size:11pt;margin-top:7mm}
  .writing div{height:10mm;border-bottom:1px solid #bbb}
}
"""


SCRIPT = """
const byId = id => document.getElementById(id);
const cards = Array.from(document.querySelectorAll('article'));
const grade = byId('grade'), subject = byId('subject'), group = byId('group');
function filterCards() {
  let count = 0;
  for (const card of cards) {
    const data = card.dataset;
    card.hidden = !!((grade.value && (+grade.value < +data.grade || +grade.value > +data.end))
                  || (subject.value && subject.value !== data.subject)
                  || (group.value && group.value !== card.id));
    if (!card.hidden) count++;
  }
  byId('count').textContent = '已选 ' + count + ' 组 · ' + (2 * count) + ' 题';
  byId('empty').hidden = count !== 0;
  byId('print').disabled = count === 0;
}
for (const select of [grade, subject, group]) select.addEventListener('change', filterCards);
byId('reset').addEventListener('click', () => {
  grade.value = subject.value = group.value = '';
  filterCards();
});
byId('print').addEventListener('click', () => window.print());
filterCards();
"""


def _exercise(code, index, item):
    # Topic IDs, chapter descriptions and even some knowledge titles give away the task.
    # Only the student-facing question and its ordered choices enter this document.
    if item['type'] != 'choice' or bool(item.get('transfer')) != bool(index):
        raise ValueError(f'{code} 的题型或题序有误')
    labels = []
    for i, text in enumerate(item['options']):
        letter = chr(ord('A') + i)
        labels.append(f'<label class="choice"><input type="radio" name="{code}-{index}" value="{letter}">'
                      f'<span class="letter">{letter}</span><span>{escape(text)}</span></label>')
    kind = ('01　基础题', '02　迁移题')[index]
    return (f'<fieldset><legend><span class="kind">{kind}</span>{escape(item["prompt"])}</legend>'
            + ''.join(labels) + '</fieldset>')


def _card(row, bank):
    code, subject = escape(row['id']), escape(row['subject'])
    first, last = row['grade'], row['end_grade']
    span = str(first) if first == last else f'{first}–{last}'
    basic, transfer = row['questions']
    return f"""<article id="{code}" data-grade="{first}" data-end="{last}" data-subject="{subject}">
<div class="identity"><b>Knowhow · R745</b><span>班级 __________　姓名 __________　日期 __________</span></div>
<h2><span class="code">{code}</span>{subject}</h2>
<p class="meta"><span>教材年级　{span} 年级</span><span>知识点主年级　{row['topic_grade']} 年级</span><span>每题单选</span></p>
{_exercise(code, 0, bank[basic])}
{_exercise(code, 1, bank[transfer])}
<div class="writing">我的思路<div></div><div></div></div>
</article>"""


def _options(values, suffix=''):
    return ''.join(f'<option value="{escape(str(v))}">{escape(str(v))}{suffix}</option>' for v in values)


def render(pages, bank) -> str:
    """Return a self-contained worksheet. Grades refer to the book's full range."""
    rows = sorted(pages, key=lambda r: (r['grade'], r['subject'], r['id']))
    grades = sorted({n for r in rows for n in range(r['grade'], r['end_grade'] + 1)})
    subjects = sorted({r['subject'] for r in rows})
    groups = sorted(r['id'] for r in rows)
    cards = '\n'.join(_card(row, bank) for row in rows)
    return f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>分册练习 · 学生用 · Knowhow R745</title>
<style>{STYLE}</style>
</head>
<body>
<header>
<div class="brand">KNOWHOW　/　R745</div>
<h1>分册练习</h1>
<p>每题选一项。可在屏幕上点选，也可筛选后打印，每组一页。</p>
<div class="filters" role="group" aria-label="筛选与打印">
<label>教材年级<select id="grade"><option value="">全部年级</option>{_options(grades, ' 年级')}</select></label>
<label>学科<select id="subject"><option value="">全部学科</option>{_options(subjects)}</select></label>
<label>组号<select id="group"><option value="">全部组号</option>{_options(groups)}</select></label>
<button type="button" id="reset">清除筛选</button>
<button type="button" id="print">打印所选</button>
</div>
<output id="count" aria-live="polite"></output>
<p id="empty" hidden>没有符合条件的题组。请更换条件或清除筛选。</p>
</header>
<main>
{cards}
</main>
<script>{SCRIPT}</script>
</body>
</html>"""
