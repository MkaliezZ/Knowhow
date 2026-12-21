"""Teacher guidance for the two registered pairs. Keep grade, edition and outcome distinct."""
import re

LEVELS = {
    '数学': ('第一学段', '第二学段', '第三学段', '第四学段'),
    '英语': ('预备级', '一级', '二级', '三级'),
}


EXTENSIONS = {
    '二级+ 表16 理解性技能 分节阅读': '为每节各写一个关键词，连起线索和解决办法。',
    '三级+ 表8 语篇类型 说理类文章': '先画出作者的主张，再找一句支持它的理由。',
    '三级+ 表12 语篇知识 说理类语篇': '给观点、理由、例证分别做标记，试着删去一条例证并说明影响。',
    '三级 九年级 表19 理解性技能 +1': '找出句间关系，试补一个连接词并解释依据。',
    '三级 九年级 表19 理解性技能 +2': '听一处重复或停顿，说说它怎样提示说话人的意思。',
    '三级 九年级 表19 理解性技能 +3': '遮住图片或图例再读文字，说明补回图像后多知道了什么。',
    '三级 九年级 表19 表达性技能 +1': '选择开场语，再依据对方的回答追问一次。',
    '三级 九年级 表19 表达性技能 +2': '用图和短句介绍同一对象，检查图文能否互相补充。',
    '三级 九年级 表19 表达性技能 +3': '指出一处证据不足的判断，说明还需要核实什么。',
}


def reference_level(subject, grade):
    if not 1 <= grade <= 9:
        raise ValueError(grade)
    return LEVELS[subject][min((grade - 1) // 2, 3)]


def edition_note(subject, grade, edition):
    if '五四' not in edition:
        return '按六三对照'
    if subject == '英语':
        return '五四教材，三至五年级覆盖六三学制三至六年级大部分内容，余下按学情在六至九年级安排。'
    if 3 <= grade <= 5:
        return '五四第二学段，主要参照六三第三学段目标，适当降低要求。'
    if 6 <= grade <= 7:
        return '五四第三学段，结合六三第三、四学段目标衔接。'
    return '五四教材，按本册进度选练。'


def english_use(grade, section):
    if section.startswith('附录 '):
        if section.startswith('附录 2 '):
            return '语音参考', '先听辨、模仿，再回到短语或句子。小学不要求认读音标。'
        if section.startswith('附录 3 '):
            return '词表参考', '结合已学语境辨认词义与用法，按册次选词，不据附录页指定掌握年级。'
        if section.startswith('附录 4 '):
            if '仅理解' in section:
                return '三级语法仅理解', '附录 4 的加号只要求理解。让学生在语境中辨认，不要求独立造句。'
            if '限定性关系从句' in section:
                return '关系从句辨认', '辨认 that、which、who 引导的限定性定语从句并理解句意。省略规则和造句可选做。'
            return '语法参考', '按本册例句理解形式与意义，附录条目单独不能确定教学年级。'
        if section.startswith('附录 5 '):
            return '案例参考', '按班级水平改编示例任务，观察学生如何完成，不据案例设统一达标线。'
        raise ValueError(section)
    level = section.split()[0].removesuffix('+')
    if level != reference_level('英语', grade):
        raise ValueError((grade, section))
    for name in re.findall(r'([一二三四五六七八九])年级', section):
        if name != '一二三四五六七八九'[grade - 1]:
            raise ValueError((grade, section))
    if level == '预备级':
        return '课堂观察', '以视听说为主，用观察记录表复看表现。课前两题不代替课堂观察。'
    if '+' in section:
        return '级别加号选学', '供学有余力的学生选做。' + EXTENSIONS[section]
    if '年级' in section:
        return '分年级技能', '按条目所列年级观察学生完成理解或表达任务的表现。'
    return '同级选练', '结合本册语境先做基础题，再换情境做迁移题。'


def usage(subject, grade, section, key, notes, wusi):
    if subject == '英语':
        return english_use(grade, section)
    band = reference_level(subject, grade)
    target = section.split()[0]
    if target == band:
        return '同段选练', '先用基础题核对方法，再让学生解释换情境后哪些条件改变了。'
    later = LEVELS[subject].index(target) > LEVELS[subject].index(band)
    label = '后段体验' if later else '前段复习'
    if wusi:
        label = '五四衔接'
    if not notes.get(key, '').strip():
        raise ValueError(f'Missing cross-stage guidance for {key}')
    return label, notes[key]


def stage_guide(rows, pages, standards, entries, notes):
    yield ['知识点编号', '知识点', '年级', '六三参考学段或级别', '教材学制说明', '同页用途', '同页教学建议',
           '选练用途', '选练教学建议', '条目比较', '版本', '册次', '教材位置', '教材原页',
           '同页基础题', '同页迁移题', '同页登记条目', '同页课标原文',
           '选练基础题', '选练迁移题', '选练条目', '选练课标原文', '学段或级别出处']
    for row, page, std in zip(rows, pages[1:], standards[1:], strict=True):
        subject, grade, key, title, _, route, basic, transfer = row[:8]
        if (key != page[0] or key != std[0] or page[-2:] != std[2:4]
                or not 1 <= page[3] <= grade or grade != page[2]):
            raise ValueError(f'Check placement and both registered questions for {key}')
        section = std[5]
        edition = page[6]
        url = entries[subject, section][2]
        start = 15 if subject == '数学' else 13
        use = [usage(subject, grade, s, key, notes, '五四' in edition) for s in (section, route)]
        comparison = '同条' if section == route else '分条查阅'
        if std[4] == '另用登记题组':
            use[0] = ('另用登记题组', '教材两题单独练习。查选练题号及其课标原文。')
            section, url, comparison = '', '', '教材题另查'
        if page[3] < grade:
            use[0] = ('低年级复习', f'按{page[3]}年级教材复习。' + use[0][1])
        yield [key, title, grade, reference_level(subject, grade), edition_note(subject, page[3], edition),
               *use[0], *use[1], comparison, edition, page[7], page[10],
               page[11], *page[-2:], section, url, basic, transfer, route, entries[subject, route][2],
               entries[subject, route][2].split('#')[0] + f'#page={start + 3}']
