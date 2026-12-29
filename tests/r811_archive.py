"""Validate current fields before comparing the R744 and earlier workbooks."""
import csv
from hashlib import sha256
import json
from pathlib import Path


raw = (Path(__file__).resolve().parents[1] / 'handoff/R744/errata.json').read_bytes()
if sha256(raw.replace(b'\r\n', b'\n')).hexdigest() != 'ac30af9c63ec975c1674d3360664b92dc47f337656df2cbad2ca770bcfe141aa':
    raise ValueError('Unexpected change in published or corrected Q21216 wording')
ERRATUM = json.loads(raw)

# Only the named fields differed when these editions were published.
PREVIOUS_FIELDS = {
    'english.festival-feature-compare-one-shared-dimension.jijiao6-upper-p083-email-transfer': {
        'prompt': ('What should an exchange partner write if the Gregorian date of the Spring Festival varies across years?',
                   'A class calendar shows Spring Festival in January last year and in February this year. Both are on the first day of the first lunar month. Which sentence fits both years?'),
        'feedback': ('按日期、装饰与聚餐等同一维度读写，并限定当年信息。',
                     '今年的日历标明春节在二月，去年在一月。两次都为农历正月初一，不能把今年的公历月份推广到每年。'),
    },
    'english.jieli5b-plans-use-to-after-the-intended-action-under-going-to-learn.jieli-five-lower-r299-p56-basic': {
        'prompt': ('计划便签写“学习弹鼓”。选符合“I’m going to ___ this summer.” 的补语。',
                   '计划便签写“学习打鼓”。选符合“I’m going to ___ this summer.” 的补语。'),
    },
    'math.bnu-eight-lower-shrink.r340-p12-transfer': {
        'feedback': ('图示余角为360°−272°＝88°，实地对应转角也是88°。',
                     '第四个外角为360°−272°＝88°。按比例缩小不改变角度，实地对应转角也是88°。'),
    },
    'math.ordinal-start-side-reference.q2': {'unit': ('序号', '')},
}


def historical_question(question):
    changes = PREVIOUS_FIELDS.get(question['id'])
    if changes:
        if any(question[k] != current for k, (_, current) in changes.items()):
            raise ValueError('Unexpected correction for ' + question['id'])
        return {**question, **{k: old for k, (old, _) in changes.items()}}
    if question['id'] != ERRATUM['question']:
        return question
    fields = ('prompt', 'feedback')
    if any(question[k] != ERRATUM['corrected'][k] for k in fields):
        raise ValueError('Unexpected current Q21216 question or solution')
    return {**question, **{k: ERRATUM['published'][k] for k in fields}}


# Revisions to links used by the archived 1–9 review routes. Each pair
# has the strength and reason at R744 (486f723d), then the current values.
REVISIONS = {
    ('english.alphabet-match-upper-and-lower', 'english.first-sound-letter-not-letter-name'): (
        ('required', '先认识字母两种字形，才能把看到的字母与读词时的开头音对应。'),
        ('helpful', '知道 B 和 b 是同一个字母，便于从字母卡转到 bat 的拼读。听 map 和 milk 的开头是否相同，直接比较两个词的首音就能判断。')),
    (ERRATUM['from'], ERRATUM['to']): (
        ('helpful', ERRATUM['published']['reason']),
        ('helpful', ERRATUM['corrected']['reason'])),
    ('english.clock-calendar-preposition', 'english.polite-invitation-decline'): (
        ('helpful', '先能把 on 对应日期、at 对应时刻，再在接受邀请的回复中准确保留活动的日期和时间。'),
        ('helpful', '具体到某天上午可说 on Tuesday morning。问 Would Thursday work for you? 时，Thursday 是主语，前面不用 on。这句话在提议时间，还需对方确认。')),
    ('english.contextual-polite-request', 'english.could-subject-distinguish-request-from-permission'): (
        ('helpful', '会按场合发出礼貌请求后，可以进一步从问句主语区分谁需要行动。'),
        ('helpful', '借尺和关门都由听者行动，能借此看出 Could you 的请求对象。两题均未直接检验 Could I 询问许可。')),
    ('english.inferring-pronoun-reference', 'english.yilin-seven-upper-distinct-campus-email'): (
        ('helpful', '根据后续动作找出代词指向的对象。'),
        ('helpful', '从海报和张贴动作推断 them 的方法可用于校园邮件。长椅和树都是复数，须再按坐下这一用途排除树。')),
    ('english.obligation-prohibition-and-no-obligation-in-rules', 'english.fltrp-eight-lower-distinct-must-reply'): (
        ('helpful', '要说不必时使用 needn\'t 或 don\'t have to，保留允许做的可能。'),
        ('helpful', '带笔可选和文件可不打印都表示免除义务，允许照做。也可从 needn’t 的含义直接回答 Must I。')),
    ('english.obligation-prohibition-and-no-obligation-in-rules', 'english.fltrp-wusi-seven-lower-distinct-advice-force'): (
        ('helpful', '根据原文强度保留动作是否必须。'),
        ('helpful', '区分必须签到和自愿带笔，有助于看出标题是硬性要求、配图说明只是建议，还需读清课堂指令。')),
    ('english.present-habits', 'english.do-does-question-auxiliary'): (
        ('required', '先会识别陈述句中第三人称单数，再转换为疑问结构。'),
        ('helpful', '从 Leo rides 可迁移第三人称单数判断。Sam 用 does 后接 bring，选助动词只需认准主语和时态，无须先掌握习惯叙述。')),
    ('english.read-two-syllable-word-with-one-strong-beat', 'english.beijing-six-upper-mark-stress-for-a-correction'): (
        ('helpful', '先听出一个词里比较突出的音节，再听一句话里哪一个词最突出。'),
        ('helpful', '辨认 picture 和 again 的重音有助于标出双音节词的强弱。纠正听错的动物名称还须按语意重读 cat。')),
    ('english.short-vowel-decoding', 'english.indefinite-article-first-sound'): (
        ('helpful', '先读出 apple 和 bag 的第一个音，判断是不是元音，再把单词放进 a 或 an 后连读检查。'),
        ('helpful', '辨听短元音有助于关注实际读音，选冠词须听紧随其后的词的首音。old map 由 old 决定，和 map 的中间元音无关。')),
    ('math.circle-inscribed-angle-arc', 'math.circle-tangent-radius-perpendicular'): (
        ('helpful', '可以在同一构图中区分圆周处的不同直角条件。'),
        ('helpful', '直径所对圆周角与切点处的直角可作对照。作切线只需过圆上的点 P 作半径 OP 的垂线。')),
    ('math.circumference', 'math.circle-area-sector-rearrange'): (
        ('required', '知道圆周长怎样由直径求出，才能解释等扇形错位拼成的近似长方形以半个圆周长为底。'),
        ('required', '解释圆面积公式时，重排后的长边约为圆周长的一半，即 πr。代表题只问高和面积。补充题给出周长 36 厘米，长边约为 18 厘米。')),
    ('math.combine-like-terms-same-variables-and-exponents', 'math.recognize-a-quadratic-equation-after-collecting-terms'): (
        ('required', '只有按正确的幂次合并同类项，才能判断二次项是否留下。'),
        ('required', '把 (x＋2)²＝x²＋5 展开并合并同类项，x² 抵消后得到 4x＋4＝5。也可用平方差化简。方程的次数要看整理后的结果。')),
    ('math.convert-area-units', 'math.area-decomposition'): (
        ('helpful', '各块面积需要先统一单位，才能相加。'),
        ('helpful', '拼合各块前应统一面积单位，草地与缺角的边长都以米给出时，可直接相减两块的平方米数。')),
    ('math.cuboid-layered-volume', 'math.base-area-height'): (
        ('helpful', '把按层计数的思路倒过来，从总体积和一层大小求高度。'),
        ('required', '由体积 144 立方厘米和底面积 24 平方厘米反求高，必须逆用体积等于底面积乘高的关系，得到 6 厘米。')),
    ('math.percent-original-price', 'math.label-local-percent'): (
        ('helpful', '明确百分数的整体，是判断应该用哪个量乘百分数的第一步。'),
        ('required', '须先认出标签上的 80% 以填充物 200 克为整体，才能算出棉重 160 克。仅知整件衣服的质量无法确定这个结果。')),
    ('math.pythagoras-right', 'math.bnu-eight-upper-terms'): (
        ('helpful', '把勾股弦代进三边平方关系求差。'),
        ('required', '读出弦为斜边、勾为一条直角边后，还须用三边平方关系计算，股长为 √(13²−5²)＝12。')),
    ('math.radius-diameter', 'math.circle-area-sector-rearrange'): (
        ('required', '面积计算使用半径而非直径。'),
        ('required', '扇形拼图的高接近从圆心到圆周的距离。必须认出这段是半径，给出直径时先折半再代入面积式。')),
    ('math.triangle-area-origin', 'math.area-decomposition'): (
        ('helpful', '拆分图形后可以用底高求三角形面积。'),
        ('helpful', '拆出三角形且要算具体面积时要找对应的底和高。判断能否直接相加，只需看两块内部有无重叠。')),
}


def historical_edge(edge):
    key = edge['prerequisite'], edge['unlocks']
    if key not in REVISIONS:
        return edge
    published, current = REVISIONS[key]
    if (edge['strength'], edge['reason']) != current:
        raise ValueError(f'Unexpected correction to link {key}')
    return {**edge, 'strength': published[0], 'reason': published[1]}


# The R821 review records why these links were removed in R822. Reproduce the
# original reasons (revision f66b5c04) only when checking pre-R822 archives.
REMOVED = {
    ('math.elapsed-time-clock',
     'english.track-known-questions-and-evidence-in-an-english-project'):
        '读英语开放告示时，先分清开门和关门两个时刻，再求中间有多长时间。',
    ('science.sound-produced-by-vibration',
     'english.invention-explanation-problem-part-and-function'):
        '先从发声物体的振动找出声音来源，再用英文 instrument 给模型演示中实际用来演奏的器具标注功能。',
    ('english.write-a-greeting-card-fit-occasion-and-reader',
     'english.fj6b-party-p63'):
        '根据活动需要提出建议。',
    ('english.use-an-english-screen-rule-to-protect-personal-information',
     'math.check-file-fit-and-estimate-remaining-copy-time-from-reported-progress'):
        '读清电脑室规则规定的提交内容，才能按所需文件的大小检查空间并估计剩余复制时间。',
    ('english.comparison-adjective-than',
     'math.bnu-eight-lower-medians'):
        '英语比较句要先判断长度关系，借等腰三角形的轴对称性可纠正把等长说成更长的描述。',
    ('english.comparison-adjective-than',
     'math.bnu-eight-lower-rules'):
        '英文比较句中两个对象的先后要跟随不等号方向，尤其要区分同时平移和同时乘负数。',
}


def historical_edges(edges):
    review = Path(__file__).resolve().parents[1] / 'handoff/R821/relations.csv'
    with review.open(encoding='utf-8-sig', newline='') as file:
        removed = [(r['起点'], r['终点'], r['原强度']) for r in csv.DictReader(file) if r['本题用途'] == '存疑']
    if len(removed) != 6 or set(removed) != {(a, b, 'helpful') for a, b in REMOVED}:
        raise ValueError('Unexpected change in the R821 review')
    expected = set(REVISIONS)
    for edge in edges:
        a, b = edge['prerequisite'], edge['unlocks']
        if (a, b) in REMOVED or (b, a) in REMOVED:
            raise ValueError(f'Removed link reappeared: {a}, {b}')
        if (a, b) in REVISIONS:
            expected.remove((a, b))
        yield historical_edge(edge)
    if expected:
        raise ValueError(f'Changed link missing from current graph: {expected}')
    for (a, b), reason in REMOVED.items():
        yield {'prerequisite': a, 'unlocks': b, 'reason': reason, 'strength': 'helpful'}
