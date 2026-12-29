"""Build short reading notes for 17 existing science and computing comparisons."""
import argparse
from hashlib import sha256
from html import unescape
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
SOURCES = json.loads((HERE / 'sources.json').read_bytes())
# (clause, printed page in 2020, printed page in 2025)
CLAUSES = {
    '1.3': (34, 33), '1.4': (35, 33), '1.5': (35, 33), '1.6': (35, 33),
    '2.1': (36, 34), '2.3': (36, 34), '2.6': (37, 35), '2.8': (37, 35)
}
TOPICS = {
    'V016': ('2.3', '模拟器调试', '2025 年版的这条要求跨两页。先核对运行的版本，再按同一顺序操作，分别记录模拟器和手机的显示。'),
    'V020': ('1.6', '时间与存储量', '项目十二看操作次数，项目十三看存储量。记录数增加时，分别检查操作次数与同时使用的格数。'),
    'V021': ('1.5', '贪心选择', '项目七的情境是钱币支付。先说明每一步怎样选，再用另一种付法检验这一选择能否得到最少枚数。'),
    'V022': ('1.5', '分治', '项目八列出假币和兔子问题。迁移到排名题时，先说清每组留下了哪些候选，再比较两组结果。'),
    'V023': ('1.3', '秦九韶算法', '两版列举的经典算法有所不同，都提到项目三所用的秦九韶算法。对照每次乘加前后的值检查系数顺序。'),
    'V024': ('1.5', '动态规划', '项目九列出爬楼梯和购物篮。先说清表格的一项代表什么，再依据题中的落脚或限购条件选用旧结果。'),
    'V025': ('1.5', '回溯', '项目十用四皇后讲回溯。改用展板材料时，记录进入一个选择前的余量，回退后再和它比较。'),
    'V026': ('1.4', '二叉树遍历', '项目五涉及文件系统和表达式。先从题干找出上下级节点，再核对一个节点和两个子树的访问次序。'),
    'V027': ('2.8', '个人数据保护', '项目七的目录起页为 106。题中另设角色和导出规则，按角色逐项检查页面与文件中的可见信息。'),
    'V028': ('2.1', '移动服务', '项目一的目录起页为 2。对比预约流程时，把能够线上完成的步骤和仍需到场的步骤分别列出。'),
    'V029': ('2.6', '本地数据读写', '项目六的目录起页为 81。用题中的虚构图案验证读取结果，注意区分已有记录和默认返回值。')
}


def require(ok, detail):
    if not ok:
        raise ValueError(detail)


def link(label, name, page=None):
    url = SOURCES[name]['url']
    return dict(label=label, url=url + (f'#page={page}' if page else ''))


def add_to(items):
    """Return the full index, preserving the earlier 2000 water-year links."""
    out = dict(items)
    for code, (clause, label, text) in TOPICS.items():
        old, new = CLAUSES[clause]
        links = [link(f'2020 年修订 · 课标第 {old} 页', 'it20.pdf', old+8),
                 link(f'2025 年修订 · 课标第 {new} 页', 'it25.pdf', new+3)]
        if clause == '2.3':
            links.append(link('2025 年修订 · 第 35 页续文', 'it25.pdf', 38))
        out[code] = dict(title=f'两版课标 {clause} · {label}', note=text, links=links)
    out['V052'] = dict(title='同一地点为什么变了颜色？',
        note='对齐阿尔及利亚两幅图左下的 5 千米比例尺，再找同一片植被。先核对近红外波段分给哪个显示通道，再判断颜色能说明什么。',
        links=[link('近红外显示为红色', 'V052-1.img'), link('近红外显示为绿色', 'V052-2.img')])
    out['V053'] = dict(title='图莱里湖 · 对齐两次观测',
        note='两幅图均以深蓝表示水。按相同地标对照湖盆中深蓝区域的范围。文章的发布日期、图片上传日期和卫星观测日期分别记录。',
        links=[link('2023 年 2 月 1 日 · Landsat 9', 'V053-1.img'),
               link('2023 年 4 月 30 日 · Landsat 8', 'V053-2.img')])
    out['V054'] = dict(title='先找能量从哪里来',
        note='沿箭头区分太阳照明和仪器发射的信号。比较湖岸位置前，还要检查两次观测的范围和遮挡。',
        links=[link('NASA Earthdata · 主动与被动遥感原图存档', 'V054-1.img')])
    earlier = items['V056']
    out['V056'] = dict(title='对照站号、单位与观测时刻',
        note='存档中 01405003 和 01400500 两行链接都指向后者。查 2003 水年年报，先在 01405003 站区分浓度与饱和度，再到 01400500 站看一天内的变化。两站不能拼成一条曲线。' + earlier['note'],
        links=[link('2003 水年 · 01405003 站第 268 页', 'raritan.pdf', 58),
               link('2003 水年 · 01400500 站第 247 页图 37', 'raritan.pdf', 37),
               *[dict(label='2000 水年 · '+r['label'], url=r['url']) for r in earlier['links']]])
    out['V059'] = dict(title='对比裁图和原刊的比例尺',
        note='网页谷地裁图左侧标高程，原刊图 1 下方另有 30 米水平比例尺。下方平面图和另一地点砾石剖面的比例尺各自独立。',
        links=[link('网页 · 谷地横剖面', 'juniper.jpg'), link('原刊第 672 页图 1', 'juniper.pdf', 2),
               link('网页 · 砾石剖面', 'doniford.jpg'), link('原刊第 121 页图 3', 'doniford.pdf', 7)])
    out['V060'] = dict(title='图 3a · 坡向与观察方向',
        note='网页素描对应原刊图 3a。图注给出西南向坡面，观察者的朝向仍需另查。图版未印页码，按相邻正文定位为原刊页序 206。另读 B7，比较图 3e 的名称和作者对证据的判断。',
        links=[link('网页 · 石带素描', 'rhinog.jpg'), link('原刊第 205 页 · B4', 'rhinog.pdf', 14),
               link('图 3a–f · PDF 第 15 页', 'rhinog.pdf', 15), link('原刊第 207 页 · 续文', 'rhinog.pdf', 16),
               link('原刊第 209 页 · B7', 'rhinog.pdf', 18)])
    require(set(out) - set(items) == set(TOPICS) | {'V052','V053','V054','V059','V060'}, '重复登记')
    require(len(out) == 27 and sum(len(v['links']) for v in out.values()) == 69, '补充定位数')
    # R818 adds other volumes to V020 and the publisher's diagram to V037.
    extra = json.loads((HERE.parent / 'R818/readings.json').read_bytes())
    a, b = extra['V020']
    out['V020']['title'] = '比较次数和存储量 · 课标与另册例子'
    out['V020']['note'] += '另读两册《数据与数据结构》。选择排序逐轮缩小范围。比较数组和累加器时，先查第一项是直接填入还是从零开始累加。'
    for item, name in [(a, '沪科教版'), (b, '人教中图版')]:
        for printed, pdf in zip(item['printed'], item['pdf']):
            out['V020']['links'].append(dict(label=f'另册 · {name}第 {printed} 页',
                                               url=item['url'].split('#')[0] + f'#page={pdf}'))
    out['V037'] = dict(title='同为 43°，先看从哪里量起',
        note='凉水约在北纬 47°，文中 43° 指天赤道在正南方的高度。第 7 图没有仰角刻度。迁移题另设北天极高出山脊 43°，再加山脊高出水平地平线的 5°，得到 48°。',
        links=[dict(label='《星河绕林海》第 7 图', url=extra['V037']['figure']['url'])])
    require(len(out) == 28 and sum(len(v['links']) for v in out.values()) == 73, 'R818 补充定位数')
    return out


def verify(folder):
    def read(name):
        return json.loads((HERE.parent / name).read_bytes())

    books = read('R806/electives.json')['books']
    for name, book in zip(('algorithm.html','mobile.html'), books):
        require(SOURCES[name]['url'] == book['publisher_pages'][0]['url'], name)
        if folder:
            text = (folder / name).read_text(encoding='utf-8')
            body = text.split('id="profile"')[1].split('</div>')[0].partition('>')[2]
            toc = ''.join(unescape(re.sub('<[^>]*>', '', body)).split())
            require(sha256(toc.encode()).hexdigest() == book['toc']['sha256'], name)
    for record in read('R770/imagery.json'):
        for n, src in enumerate(record['sources'][1:], 1):
            entry = SOURCES[f"{record['id']}-{n}.img"]
            require(all(entry[k] == src[k] for k in ('sha256','url')), record['id'])
    for row in read('R793/field.json')['figures']:
        if row['relation'] == 'embedded':
            for media, suffix in [('image', '.jpg'), ('paper', '.pdf')]:
                entry = SOURCES[row['id']+suffix]
                require(all(entry[k] == row[media][k] for k in ('sha256','url')), row['id'])
    registered = {r['id']:r['supplement'] for group in read('../content/textbooks/source-pairs.json').values()
                  for r in group if 'supplement' in r}
    new = {**TOPICS, **dict.fromkeys(['V037','V052','V053','V054','V056','V059','V060'])}
    before = {k:v for k,v in registered.items() if k not in new}
    before['V056'] = read('R813/observations.json')['supplements']['V056']
    require(add_to(before) == registered, '原件入口')
    if folder:
        for name, item in SOURCES.items():
            data = (folder / name).read_bytes()
            require(len(data) == item['bytes'] and sha256(data).hexdigest() == item['sha256'], name)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--originals', type=Path)
    verify(parser.parse_args().originals)
    print('R815 · 17 项补读，39 处新增定位，原有入口保留。')
