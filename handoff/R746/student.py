"""Offline R746 review sheets using the R745 worksheet and print layout."""
from html import escape
from pathlib import Path
import re
from runpy import run_path


BASE = run_path(str(Path(__file__).resolve().parents[1] / 'R745/student.py'))

STYLE = """
.filters label{flex-basis:128px}
.filters label:last-of-type{grid-column:auto}
.meta strong{color:var(--leaf);font-weight:650}
.positions{display:block;width:min(100%,350px);margin:14px auto;color:var(--leaf)}
.positions text{font-size:18px;text-anchor:middle;fill:currentColor}
.positions .desk{font-size:15px;fill:var(--muted)}
table{border-collapse:collapse;width:min(100%,520px);margin:14px auto;font-size:16px;
  text-align:center;font-variant-numeric:tabular-nums}
th,td{border:1px solid #a1b7ae;padding:6px}
thead th{background:#f1f7f4;color:var(--leaf)}
@media(max-width:600px){
  .filters{grid-template-columns:repeat(2,minmax(0,1fr))}
  .filters label,select{min-width:0}
  select,button{padding-inline:8px}
  table{font-size:15px}
  th,td{padding:5px 2px}
}
@media print{
  .positions{width:74mm;margin:2mm auto}
  table{width:126mm;font-size:11pt;margin:3mm auto}
  th,td{padding:1mm 2mm;border-color:#888}
  .choice{margin-top:1.8mm;padding:.7mm 0}
  fieldset,.writing{margin-top:5mm}
}
"""

POSITIONS = """
<svg class="positions" viewBox="0 0 340 144" role="img" aria-labelledby="position-title">
<title id="position-title">乒乓球在甲、乙、丙三处的位置示意</title>
<path d="M20 106 H320" stroke="#798d86" stroke-width="2"/>
<text class="desk" x="298" y="130">桌面</text>
<polyline points="48,36 180,106 285,54" fill="none" stroke="currentColor" stroke-width="2.5"/>
<g fill="currentColor"><circle cx="48" cy="36" r="5"/><circle cx="180" cy="106" r="5"/>
<circle cx="285" cy="54" r="5"/></g>
<text x="48" y="22">甲</text><text x="180" y="132">乙</text><text x="285" y="40">丙</text>
</svg>"""


def _table(prompt):
    # Derive the numbers and alignment descriptions from the actual question.
    rows = re.findall(r'([甲乙丙])离灯\s*(\d+)\s*厘米，([^，。]+)，读数\s*(\d+)', prompt)
    if [row[0] for row in rows] != list('甲乙丙'):
        raise ValueError('V190 的三次测光记录与表格不符')
    body = ''.join(f'<tr><th scope="row">{label}</th><td>{distance} 厘米</td>'
                   f'<td>{escape(position)}</td><td>{value}</td></tr>'
                   for label, distance, position, value in rows)
    heads = ''.join(f'<th scope="col">{s}</th>' for s in ('记录', '离灯距离', '小孔位置', '读数'))
    return f'<table aria-label="模拟测光记录"><thead><tr>{heads}</tr></thead><tbody>{body}</tbody></table>'


def _review(row):
    """Use the later of the topic grade and each grade covered by the book."""
    return max(row['grade'], row['topic_grade']), max(row['end_grade'], row['topic_grade'])


def _once(html, source, replacement):
    if html.count(source) != 1:
        raise ValueError(f'R746 学生页定位不唯一，无法插入 {source[:32]}')
    return html.replace(source, replacement, 1)


def _card(row, bank):
    code = row['id']
    lo, hi = _review(row)
    grade = str(lo) if lo == hi else f'{lo}–{hi}'
    card = _once(BASE['_card'](row, bank), '<b>Knowhow · R745</b>', '<b>Knowhow · R746</b>')
    card = _once(card, ' data-subject=', f' data-review="{lo}" data-review-end="{hi}" data-subject=')
    card = _once(card, '<span>每题单选</span>',
                 f'<strong>建议复习年级　{grade} 年级</strong><span>每题单选</span>')
    if code in ('V184', 'V190'):
        prompt = bank[row['questions'][0 if code == 'V184' else 1]]['prompt']
        if code == 'V184' and not all(t in prompt for t in ('甲在乙的左上方', '乙处碰到桌面', '丙在乙的右上方')):
            raise ValueError('V184 的点位与示意图不符')
        drawing = POSITIONS if code == 'V184' else _table(prompt)
        end = escape(prompt) + '</legend>'
        card = _once(card, end, end + drawing)
    return card


SCRIPT = """
const byId = id => document.getElementById(id);
const filters = Array.from(document.querySelectorAll('.filters select'));
const cards = Array.from(document.querySelectorAll('article'));
function filterCards() {
  let count = 0;
  const grade = +byId('grade').value, review = +byId('review').value;
  const subject = byId('subject').value, group = byId('group').value;
  for (const card of cards) {
    const d = card.dataset;
    card.hidden = !!((grade && (grade < +d.grade || grade > +d.end))
                  || (review && (review < +d.review || review > +d.reviewEnd))
                  || (subject && subject !== d.subject) || (group && group !== card.id));
    if (!card.hidden) count++;
  }
  byId('count').textContent = '已选 ' + count + ' 组 · ' + (2 * count) + ' 题';
  byId('empty').hidden = count !== 0;
  byId('print').disabled = count === 0;
}
for (const filter of filters) filter.addEventListener('change', filterCards);
byId('reset').addEventListener('click', () => {
  for (const filter of filters) filter.value = '';
  filterCards();
});
byId('print').addEventListener('click', () => window.print());
filterCards();
"""


def render(pages, bank) -> str:
    """Render the student HTML with all diagrams, controls and styling embedded."""
    rows = sorted(pages, key=lambda row: (row['grade'], row['subject'], row['id']))
    reviews = sorted({n for lo, hi in map(_review, rows) for n in range(lo, hi + 1)})
    selector = ('<label>建议复习年级<select id="review"><option value="">全部年级</option>'
                + BASE['_options'](reviews, ' 年级') + '</select></label>')
    # Retain the original standalone header, filter options, CSP and print rules.
    header, _ = BASE['render'](rows, bank).split('<main>', 1)
    header = _once(header.replace('R745', 'R746'), '</style>', STYLE + '</style>')
    header = _once(header, '<label>学科', selector + '\n<label>学科')
    cards = '\n'.join(_card(row, bank) for row in rows)
    return f'{header}<main>\n{cards}\n</main>\n<script>{SCRIPT}</script>\n</body>\n</html>'
