"""Render science self-checks and their teacher index into an unpacked workbook."""
from html import escape
from pathlib import Path
from runpy import run_path
from string import Template


HERE = Path(__file__).resolve().parent
LEGACY = run_path(str(HERE.parent / 'R770/build.py'))
sheet, link, question = (LEGACY[k] for k in ('sheet', 'link', 'question'))
selections = run_path(str(HERE / 'science.py'))['selections']
GRADE = '〇一二三四五六七八九'
KINDS = {'same': '同点自测', 'linked': '关联练习'}
TITLES = dict(zip((f'V{i}' for i in range(147, 178)), (
    '生活中的金属', '天气变了', '纸牌和纸盒的设计', '磁铁的形状', '月亮观察记录',
    '观察一片叶子', '感觉器官', '池塘与树荫', '土壤里的线索', '水中的颗粒',
    '轮轴与绞盘', '针孔与光影', '影子学习计划', '动物分类卡', '人体里的两条路线',
    '花苗的生长', '轨道模型', '小车与木块', '阅读角的声音', '校园用水',
    '校园回收点', '铜线的原料', '卡纸和黏土', '水体在哪里', '成长的节奏',
    '空气成分卡', '发明与设计', '潜望镜学习计划', '海洋资源', '能源和装置', '航天任务卡',
), strict=True))


def tables(rows, bank):
    index = ['登记号 类型 登记年级 选题年级 知识点主年级 原知识点主年级 原知识点编号 原知识点 选题知识点编号 选题知识点 '
             '课标编号 课标条目 课标印刷页 课标原页 课标定位 课标书影SHA256 基础题号 迁移题号 选题说明 直接关联依据 '
             '关联教材 关联册次 教材印刷页 教材原页'.split()]
    answers = ['登记号 学科 年级 题型 题号 答案 选项内容 解析'.split()]
    for r in rows:
        book = r.get('book', {})
        index.append([r['id'], KINDS[r['kind']], r['original_grade'], r['grade'], r['topic_grade'],
                      r['original_topic_grade'], r['original_topic'], r['original_title'], r['topic'], r['title'],
                      r['standard'], r['section'], r['printed'], r['reference'], r['locator'], r['sha256'],
                      *r['questions'], r['reason'], r.get('link', {}).get('reason', ''),
                      *(book.get(k, '') for k in ('name', 'volume', 'printed', 'reference'))])
        for key in r['questions']:
            q = bank[key]
            answers.append([r['id'], r['subject'], r['grade'], '迁移' if q['transfer'] else '基础',
                            key, 'ABC'[q['correct']], q['options'][q['correct']], q['feedback']])
    return {'science.csv': sheet(index), 'teacher/science-answers.csv': sheet(answers)}


def guidance(row):
    clause = link(row['reference'], f"科学课标第 {row['printed']} 页")
    book = row.get('book')
    route = ''
    if book:
        label = f"{book['name']} · {book['volume']}第 {book['printed']} 页"
        route = (f"<p>原知识点（{row['original_topic_grade']} 年级）　{escape(row['original_title'])}</p>"
                 f"<p>直接关联　{escape(row['link']['reason'])}</p><p>教材对读　{link(book['reference'], label)}</p>")
    return (f"<aside><p>{clause}　{escape(row['locator'])}</p><p>{escape(row['section'])}</p>"
            f"<p>选题知识点（{row['topic_grade']} 年级）　{escape(row['title'])}</p>"
            f"{route}<p>{escape(row['reason'])}</p></aside>")


def workbook(template, rows, bank, teacher):
    cards = []
    for r in rows:
        code, grade, origin = r['id'], r['grade'], r['original_grade']
        banner = f'{code}　{GRADE[grade]}年级　·　{KINDS[r["kind"]]}'
        if grade != origin:
            banner += f'　原登记为{GRADE[origin]}年级'
        tasks = ''.join(question(bank[k], teacher) for k in r['questions'])
        notes = guidance(r) if teacher else ''
        if code == 'V151':
            notes += '<p>基础题中的两次月相观测相隔多日。</p>'
        elif code == 'V170':
            notes += '<p>基础题看水体示意图，迁移题按题干里的文字资料卡作答。</p>'
        writing = '' if teacher else ('<footer>姓名 ____________　班级 ____________　日期 ____________'
                                      '<p>写一写，你是根据什么作出判断的？</p><div></div><div></div></footer>')
        cards.append(f'<article id="{code}" data-grade="{grade}" data-original="{origin}" data-kind="{r["kind"]}">'
                     f'<header>{banner}</header><h2>{TITLES[code]}</h2>{notes}{tasks}{writing}</article>')
    nav = ('<a href="student/science.html">学生卷</a><a href="science.csv">选题与课标</a>'
           '<a href="teacher/science-answers.csv">答案表</a>') if teacher else ''
    intro = ('29 组按原知识点选题，2 组沿已有科学关联练习。课标页用于查学习要求，教材页另列。'
             '打印教师卷时会展开所选题的解析。' if teacher else
             '每组先做基础题，再试一试迁移题。可以选年级或搜索主题，打印时只保留筛选出来的练习。')
    actions = '<button id="score">核对所选</button><output id="result" aria-live="polite"></output>' if teacher else ''
    def options(key):
        return ''.join(f'<option value="{g}">{GRADE[g]}年级</option>' for g in sorted({r[key] for r in rows}))
    return template.substitute(role='教师卷' if teacher else '学生卷', nav=nav, intro=intro, actions=actions,
                               grades=options('grade'), originals=options('original_grade'), cards='\n'.join(cards),
                               checking=CHECKING if teacher else '', refresh='clearScore();' if teacher else '').encode()


CHECKING = """
function clearScore(){
  get('score').disabled=get('print').disabled;
  get('result').textContent='';
}
get('score').onclick=()=>{
  let right=0,wrong=0,blank=0;
  for(const f of document.querySelectorAll('article:not([hidden]) fieldset')){
    const selected=f.querySelector('input:checked');
    if(!selected)blank++;
    else if(selected.value===f.dataset.key)right++;
    else wrong++;
  }
  get('result').textContent='答对 '+right+' 题，答错 '+wrong+' 题，未答 '+blank+' 题';
};
document.addEventListener('change',event=>{if(event.target.type==='radio')clearScore()});
let folded=[];
window.addEventListener('beforeprint',()=>{
  folded=Array.from(document.querySelectorAll('article:not([hidden]) details:not([open])'));
  folded.forEach(item=>item.open=true);
});
window.addEventListener('afterprint',()=>folded.forEach(item=>item.open=false));
"""


def render(out: Path):
    rows, bank = selections()
    template = Template((HERE / 'science.html.in').read_text(encoding='utf-8'))
    files = tables(rows, bank)
    files['science.html'] = workbook(template, rows, bank, True)
    files['student/science.html'] = workbook(template, rows, bank, False)
    for name, payload in files.items():
        dest = out / name
        dest.parent.mkdir(exist_ok=True, parents=True)
        dest.write_bytes(payload)
