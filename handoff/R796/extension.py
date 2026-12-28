"""Pair each unpaginated senior geography reading with a distinct earlier map or activity."""
from html import escape
from pathlib import Path

HERE = Path(__file__).resolve().parent

# The V record owns the two senior questions. The G record owns the book page.
LINKS = [
    (35, 42, '从广场到车站，先看纸质导游图能提供什么。下载地图后，哪些路线信息仍需联网更新？'),
    (36, 384, '把云的外形和高度分成两栏。要判断云在发展还是消散，还缺哪一时刻、哪个方向的观察？'),
    (37, 436, '在星图上分别圈出斗柄和斗口。比较季节时先对齐方位，估计北极星高度时再检查水平基准。'),
    (38, 1371, '在图上辨认台湾岛和台湾海峡。地图能说明相对位置，公告所述事件另查原文。记录发布机关、日期与发言方的表述。'),
    (39, 620, '先按利用对象区分海洋矿产与生物资源，再从试采报道中找持续时间。还缺什么才能评价长期供应能力？'),
    (40, 38, '先用等深线读出水深与坡度，再比较海山地形图和局部影像的覆盖范围。哪些结论需要两者共同支持？'),
    (41, 647, '按图例区分实测位置与预报位置，再读年度灾情综述。台风出现的时段与各地实际受灾时段能否直接等同？'),
    (42, 639, '叠读地形和灾害分布图，再读综述中的西南地区数据。起数、死亡失踪人数和直接经济损失的占比各用什么作分母？'),
    (43, 694, '先指明描述方位用的参照物，再与 V038 并读。分别查阅两份公告，记录各自的发布日期、所述事件的日期和发言方的表述。'),
    (44, 944, '先划出流域计划中可以分配的水量，再看全国年度统计。逐项注明总量、供水量和各类用水量的统计对象。'),
    (45, 73, '把书中的案例按建筑、学校和手册分组，再按原文的小标题给课堂资料排序。学校演练方案另看本校正式安排。'),
    (46, 477, '先给日报读数匹配空气质量等级，再把答问中的城市和时刻排成时间线。单站一次读数能说明区域过程吗？'),
    (47, 180, '从监测图例找出停产和未超标的区别，再给交通流量、企业运行和空气测站数据分别注明对象。'),
    (48, 599, '先核对两则地方个案的监测地点，再读全国通报。统计断面、湖库和参加营养状态评价的湖库要分开计数。'),
    (49, 586, '先读空气质量日历上的色块，再对照年度通报。比较区域平均浓度和重污染天数占比时，分别写出单位与范围。'),
    (50, 1143, '从北斗图片说出一种生活应用，再看原文列出的卫星系统。终端支持的系统与当前实际使用的信号有何区别？'),
    (51, 574, '先解释华北春季供水与作物需水的时间差，再排列降雨、土壤和水库记录。不同指标的异常会同时出现吗？'),
    (52, 354, '先按教材图例辨认云、陆地与海洋，再标出假彩色图的波段分配。同样的显示颜色，在两幅图中含义相同吗？'),
    (53, 936, '先列出比较湖泊面积应控制的时段条件。再读两期卫星影像，哪些证据足以说明积水范围变大，哪些还不足以说明水深？'),
    (54, 1092, '把地面照片和卫星影像分开，再沿原文图示追踪能量的来路。拍摄平台本身能决定传感器的类别吗？'),
    (56, 478, '先从日气温曲线辨认峰谷，再核对溶解氧的记录时刻。缺少凌晨的读数会影响哪一项判断？'),
    (57, 1090, '先按柱形图图例分清不同灾害的受灾面积，再核对虫群观察和田间样方。如何避免把出现范围当成损失面积？'),
    (58, 1383, '先给两张草场照片提出可核对的差别，再沿样带安排同尺度记录。怎样把样方中的出现频率与植被盖度分开？'),
    (59, 1442, '在底图找出剖面线的方向和两端，再用野外记录重画一条横断面。标明水平距离与相对高度所用的两个比例。'),
    (60, 279, '从校园模型选取有辨认作用的地物，再画定点素描。请在图上区分视点、观察方向、可见轮廓和推测原因。'),
    (61, 1014, '先从初中题中找出路况变化，再检查高三资料里的天气复查和简报分发记录。要确认谁收到新版简报，还缺什么？'),
]


def pairings(v, groups):
    previous = HERE.parent
    table = v['table']
    topics, bank = v['catalog']()
    pending = {r['登记号']: r for r in table(previous / 'R792/remaining.csv') if r['学科'] == '地理'}
    review = {r['题组']: r for r in table(previous / 'R788/review.csv') if r['学科'] == '地理'}
    anchors = {r['id']: r for r in v['read'](previous / 'R788/anchors.json') if r['subject'] == '地理'}
    early = {g['id']: g for g in groups}
    if (len(LINKS) != len(pending) or {f'V{n:03}' for n, _, _ in LINKS} != pending.keys()
            or len(set(i for _, i, _ in LINKS)) != len(LINKS)):
        raise ValueError('高中地理待核清单与对读表不符')
    for n, i, prompt in LINKS:
        code = f'V{n:03}'
        book = early[f'G{i:04}']
        old, r, a = pending[code], review[code], anchors[code]
        topic = topics[old['知识点编号']]
        source = topic['editions'][a['index']]
        ids = [r['基础题'], r['迁移题']]
        if (a['counts_as_original_page'] or a['printed'] or a['pdf'] or a['grade'] != 12
                or not (r['知识点编号'] == a['topic'] == topic['id'])
                or not (source['reference'] == old['原登记链接'] == a['reference'] == r['配题原件'])
                or source['diagnostic_questions'] != ids or ids != a['questions']
                or [bool(bank[q].get('transfer')) for q in ids] != [False, True]
                or any(bank[q]['topic'] != topic['id'] for q in ids)
                or book['grade'] > 8 or book['reference'] == a['reference']):
            raise ValueError(f'{code} 的原网页或原题对有变动')
        yield book, a, prompt, [bank[q] for q in ids]


def link(url, label):
    return f'<a href="{escape(url, quote=True)}">{escape(label)}</a>'


def question(q, label, exercise):
    if q['type'] != 'choice':
        raise ValueError('选项题型变化 ' + q['id'])
    opts = ''.join(f'<li>{escape(s)}</li>' for s in q['options'])
    figure = exercise(q).get('figureHtml', '')
    return (f'<div class="task"><h3>{label}</h3><p>{escape(q["prompt"])}</p>{figure}'
            f'<ol type="A">{opts}</ol><details><summary>答案与解析</summary>'
            f'<p><b>{chr(65 + q["correct"])}</b>　{escape(q["feedback"])}</p></details></div>')


def documents(v, groups, base):
    rows = [['高三网页', '高三知识点', '原登记网页', '原文定位', '阅读入口', '基础题', '迁移题',
             '初中题组', '用书年级', '另册教材', '另册定位', '另册原页', '对读任务']]
    cards, menu = [], []
    for g, a, prompt, questions in pairings(v, groups):
        code, title = a['id'], a['title']
        rows.append([code, title, a['reference'], a['locator'], a['reader'], *a['questions'],
                     g['id'], g['grade'], g['volume'], g['page'], g['reference'], prompt])
        menu.append(link('#' + code, code))
        urls = [link(a['reference'], '原登记地址')]
        if a['reader'] != a['reference']:
            urls.append(link(a['reader'], '阅读沙丘课存档' if code == 'V058' else '定位原文或存档'))
        low = link('../teacher.html#' + g['id'], g['id'] + ' · ' + g['title'])
        book = link(g['reference'], '另册原页')
        exercise = ''.join(question(q, stage, base['exercise'])
                           for q, stage in zip(questions, ['基础题', '迁移题'], strict=True))
        cards.append(f"""<article id="{code}">
<a class="top" href="#list">回到目录 ↑</a><small>{code}　高三地理</small>
<h2>{escape(title)}</h2>
<p>{' · '.join(urls)}　{escape(a['locator'])}</p>
<div class="reading"><b>先读初中教材</b>　{low}
<p>{escape(g['volume'])}　{escape(g['page'])}　{book}</p></div>
<p class="prompt">{escape(prompt)}</p>
<div class="pair">{exercise}</div></article>""")
    template = (HERE / 'extension.html.in').read_text(encoding='utf-8')
    html = template.replace('@@links@@', ''.join(menu)).replace('@@cards@@', '\n'.join(cards))
    return {'extension.csv': base['sheet'](rows), 'extension.html': html.encode()}
