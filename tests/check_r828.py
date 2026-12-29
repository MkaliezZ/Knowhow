"""Cross-check the delivered R828 cards, exercises, standards and routes without the builder."""
from collections import Counter, defaultdict
from graphlib import TopologicalSorter
from hashlib import sha256
from io import BytesIO, TextIOWrapper
from pathlib import Path
from zipfile import ZipFile
import base64
import csv
import json
import wave

ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R828'
CONTENT = ROOT / 'content'
SUBJECTS = {'英语': ('english', 'en-comp-2025'), '数学': ('math', 'moe-math-2025')}
REVISED = (
    'math.ordinal-start-side-reference.q2',
    'math.write-small-nonzero-numbers-in-normalized-scientific-notation.q4',
    'math.select-an-equal-group-plan-by-testing-two-limits-on-table-fact-candidates.q2',
    'math.bnu-eight-lower-shrink.r340-p12-transfer',
    'english.jieli5b-plans-use-to-after-the-intended-action-under-going-to-learn.jieli-five-lower-r299-p56-basic',
)


def read(path):
    return json.loads(path.read_bytes())


def rows(archive, label):
    with TextIOWrapper(archive.open('核验/' + label + '.csv'), encoding='utf-8-sig', newline='') as src:
        yield from csv.DictReader(src, strict=True)


def verify_pair(q, item, clips):
    assert item['id'] == q['id'] and item['prompt'] == q['prompt']
    assert item['feedback'] == q['feedback'] and item.get('options') == q.get('options')
    if q['type'] == 'choice':
        k = q['correct']
        answer = chr(65 + k) + '．' + q['options'][k]
    elif q['type'] == 'number':
        val = q['value']
        answer = str(int(val) if int(val) == val else val) + q.get('unit', '')
    else:
        answer = ' 或 '.join(q['accepted'])
    assert item['answer'] == answer, q['id']
    assert item.get('audio') == q.get('audio')
    if q.get('audio'):
        clips.add(q['audio'])
    assert bool(q.get('figure')) == ('image' in item)
    if q.get('figure'):
        from export_core_practice import figure_svg
        assert item['caption'] == q['figure']['caption']
        assert base64.b64decode(item['image'].split(',')[1]) == figure_svg(q['figure'])


def check_edition(archive):
    grade = read(CONTENT / 'practice/grade-concepts.json')
    source = read(CONTENT / 'concepts.json')
    supplement = read(CONTENT / 'practice/concept-supplement.json')
    html = archive.read('index.html').decode()
    assert 'R828 · 离线版' in html and (ROOT / 'ui/concepts.js').read_text() in html
    data = html.rsplit('\nmountConcepts(', 1)[1].split(');\n  </script>')[0]
    assert json.loads('[' + data + ']') == [source, False, supplement, grade]
    cards = {c['subject'] + '/' + c['title']: c
             for c in source['cards'] + supplement['cards'] + grade['cards']}
    for name in grade['retired']:
        del cards[name]
    topics = {row['原编号']: row for row in rows(archive, '条目')}
    assert len(topics) == 43507
    direct = {x[0]: key for key, c in cards.items() for x in c['examples']}
    linked = source['linked'] | supplement['linked']
    assert direct.keys().isdisjoint(linked)
    shown = direct.keys() | linked.keys()
    counts = Counter(r['知识点'] for r in topics.values() if r['知识点'])
    assert counts == {k: c['count'] for k, c in cards.items()}
    assert all(topics[i]['知识点'] == c for i, c in direct.items())
    lesson = grade['lessons']
    by_id = {r['任务编号']: r for r in rows(archive, '英数题对')}
    assert len(by_id) == 9601 and lesson.keys() == shown & by_id.keys()
    assert {k for k, r in topics.items() if r['学科'] in SUBJECTS and 1 <= int(r['主年级']) <= 9} == by_id.keys()
    assert len(lesson) == 1012
    assert {r['原任务编号']: r['现知识点'] for r in rows(archive, '英数归类')} == grade['moves']
    assert len(grade['moves']) == 118
    with ZipFile(HERE.parent / 'R827/Knowhow-R827.zip') as prior:
        for r in rows(prior, '条目'):
            i = r['原编号']
            assert topics[i]['知识点'] == grade['moves'].get(i, r['知识点'])
            if i not in by_id:
                assert topics[i] == r
        for name in prior.namelist():
            if name not in {'index.html', '核验/关联.csv', '核验/条目.csv', '核验/分科.csv',
                            '核验/推荐关联.csv', '核验/自测.csv'}:
                assert prior.read(name) == archive.read(name), name

    edges, bank, books = {}, {}, {}
    for path in [CONTENT / 'curriculum.json', *sorted((CONTENT / 'subjects').glob('*.json'))]:
        d = read(path)
        edges.update({(r['prerequisite'], r['unlocks']): r['strength'] for r in d['links']})
        bank.update({q['id']: q for q in d['questions'] if q['topic'] in by_id and not q.get('preview')})
        books.update({t['id']: t for t in d['topics'] if t['id'] in by_id})
    # Pending sessions retain the exact revision shown at ca334fe9.
    history = read(CONTENT / 'question-history.json')
    old = {i: history[i] for i in REVISED}
    snapshot = json.dumps(old, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode()
    assert sha256(snapshot).hexdigest() == '12ed9d5116734c0074c97bdabae1050cd6615e16b1ae428aad84c7d5ae5e1a30'
    for i, (previous,) in old.items():
        changed = {k for k in previous.keys() | bank[i].keys() if previous.get(k) != bank[i].get(k)}
        assert changed and changed <= {'prompt', 'hint', 'feedback', 'unit'}, i
    for edge in rows(archive, '关联'):
        a, b = edge['起点'], edge['终点']
        assert edges.pop((a, b)) == edge['原强度']
        assert (topics[a]['知识点'], topics[b]['知识点']) == (edge['起点知识'], edge['终点知识'])
        assert [edge['目标基础题'], edge['目标迁移题']] == [topics[b][k] for k in ['基础题', '迁移题']]
    assert not edges
    standards = {s: read(CONTENT / 'standards' / (fn + '.json'))[key]
                 for s, (fn, key) in SUBJECTS.items()}
    audio, seen, quizzes, labels = set(), set(), set(), Counter()
    empty = {x[0] for c in source['cards'] for x in c['examples'] if x[0] in lesson and not x[4]}
    empty.update(k for k, x in source['linked'].items() if k in lesson and not x[4])
    quiz_table = {r['原任务编号']: r for r in rows(archive, '自测')}
    for tid, r in by_id.items():
        row = topics[tid]
        t = books[tid]
        s, g = t['subject'], t['grade']
        labels[s, g] += 1
        assert (r['学科'], int(r['主年级']), r['知识点']) == (s, g, row['知识点'])
        expected = '卡内' if tid in direct else '关联' if tid in linked else '分年级题包'
        assert expected == r['入口']
        pair = [row['基础题'], row['迁移题']]
        assert pair == [r['同页基础题'], r['同页迁移题']]
        assert all(bank[q]['topic'] == tid and bool(bank[q].get('transfer')) == bool(n)
                   for n, q in enumerate(pair))
        assert not seen.intersection(pair)
        seen.update(pair)
        assert any(e.get('grade') == g and e['name'] == r['版本'] and e['volume'] == r['册次']
                   and e['location'] == r['教材位置'] and e.get('reference') == r['教材原页']
                   and set(pair) <= set(e.get('diagnostic_questions', [])) for e in t['editions']), tid
        ref = r['登记文件/来源/从零起条号']
        assert ref == row['登记文件/来源/从零起条号']
        if s == '英语' and g <= 2:
            assert not ref and r['用途'] == row['课标匹配'] == '课堂观察'
        else:
            fn, name, n = ref.split('/')
            assert (fn, name) == SUBJECTS[s] and row['课标匹配'] == '同条直引两题'
            clause = standards[s][int(n)]
            assert clause['section'] == r['课标条目'] and tid in clause['topics']
            assert set(pair) <= set(clause['questions'])
        if tid not in lesson:
            continue
        x = lesson[tid]
        assert x['book'] == [r['版本'] + ' · ' + r['册次'], r['教材位置'], r['教材原页']]
        assert x['usage'] == r['用途'] and x['guidance'] and x['system']
        assert x['standard'][:2] == [r['课标条目'], r['课标页']] and x['standard'][3] == ref
        if ref:
            assert x['standard'][2] == t['goal'] and clause['outcome'].strip(), tid
        for q, item in zip(pair, x['pair'], strict=True):
            verify_pair(bank[q], item, audio)
        if quiz := x.get('quiz'):
            quizzes.add(tid)
            qr = quiz_table[tid]
            assert all(quiz[k].strip() and quiz[k] == qr[col] for k, col in
                       [('prompt', '自测题'), ('answer', '参考答案'), ('feedback', '解法')])
            if clip := quiz.get('audio'):
                sound = bank[r['自测录音来源题号']]
                assert sound['audio'] == clip and sound['topic'] == tid
                audio.add(clip)
    assert len(seen) == 19202 and len(labels) == 18
    assert len(empty) == 56 and empty <= quizzes and len(quizzes) == 58
    assert len(audio) == 114
    assert {'audio/' + name for name in audio} == {n for n in archive.namelist() if n.startswith('audio/')}
    for name in audio:
        raw = archive.read('audio/' + name)
        assert raw == (CONTENT / 'audio' / name).read_bytes()
        with wave.open(BytesIO(raw)) as wav:
            assert wav.getnframes() > 0
            assert len(wav.readframes(wav.getnframes())) == wav.getnframes() * wav.getnchannels() * wav.getsampwidth()
    routes = list(rows(archive, '推荐关联'))
    assert len(routes) == 552 and len(grade['links']) == 108
    actual = {(x, y, note, a, b) for x, y, note, a, b, _ in source['links'] + supplement['links'] + grade['links']}
    assert actual == {(r['起点'], r['终点'], r['说明'], r['依据起点'], r['依据终点']) for r in routes}
    reachable, degree, graph = set(), Counter(), defaultdict(set)
    for x, y, note, a, b in actual:
        assert a in shown and b in shown and note.strip()
        assert topics[a]['知识点'] == x and topics[b]['知识点'] == y
        assert int(topics[a]['主年级']) <= int(topics[b]['主年级'])
        degree.update((x, y))
        u, v = cards[x]['rule'], cards[y]['rule']
        assert u != v and v not in graph[u]
        graph[u].add(v)
        if 1 <= int(topics[a]['主年级']) <= int(topics[b]['主年级']) <= 9:
            reachable.update([x, y])
    list(TopologicalSorter(graph).static_order())
    covered = {topics[i]['知识点'] for i in lesson}
    assert not covered - reachable, covered - reachable
    assert max(degree.values()) <= 4
    print('R828 verified', len(by_id), 'tasks,', len(covered), 'subject cards,', len(lesson),
          'paired examples,', len(audio), 'audio files,', len(routes), 'recommendations')


if __name__ == '__main__':
    with ZipFile(HERE / 'Knowhow-R828.zip') as package:
        check_edition(package)
