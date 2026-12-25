"""PEP Grade 3 selections, source identities and actual question pools (offline)."""
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import unittest
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
BOOK = '人教版 PEP（三年级起点·新教材）'
UP, DOWN = '三年级上册', '三年级下册'
ASSET = {
    UP: 'dd6173ba-579a-356e-900c-cb53e152229c.t/zh-CN/1787124944504',
    DOWN: '67432bc9-6583-48f2-9a4e-0ea769fda248.t/zh-CN/1771985216880',
}
ANSWERS = {
    (UP, 12): ('Ben', 'Coco、Pip'),
    (UP, 16): ('小禾的爷爷或外公', '右边'),
    (UP, 40): ('香蕉', '小青喜欢葡萄，小池喜欢苹果'),
    (UP, 55): ('粉色的小鸟', '红花、蓝鸟'),
    (UP, 64): ('六岁', 'Four. I’m seven.'),
    (DOWN, 17): ('It has a short tail.', 'It has short ears and a long tail.'),
    (DOWN, 28): ('Can I use your pencil, please?', 'Can I use your eraser, please?'),
    (DOWN, 32): ('Smell it.', '触感、味道'),
    (DOWN, 44): ('米饭和蔬菜', 'rice and soup'),
    (DOWN, 64): ('14', '16、12'),
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


class PepThree(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.reuse = read('handoff/R721/pep3.json')
        cls.new = read('handoff/R721/three.json')
        cls.topics, cls.bank, cls.links = {}, {}, set()
        for tag in ('english-primary', 'english-links', 'math', 'chinese'):
            data = read(f'content/subjects/{tag}.json')
            cls.topics.update((t['id'], t) for t in data['topics'])
            if tag == 'english-primary':
                cls.bank.update((q['id'], q) for q in data['questions'])
            cls.links.update(frozenset((r['prerequisite'], r['unlocks'])) for r in data['links'])
        cls.sections = {s['section']: set(s['questions'])
                        for s in read('content/standards/english.json')['en-comp-2025']}
        cls.pages = {s['section']: s for s in read('content/standards/english-inventory.json')
                     ['en-comp-2025']['items']}

    def check_placement(self, row, change):
        topic = self.topics[row['topic']]
        self.assertEqual((topic['subject'], topic['title'], topic['grade'], topic['band']),
                         ('英语', row['title'], 3, '小学'))
        self.assertEqual((row['grade'], row['topic_grade'], row['edition']), (3, 3, BOOK))
        old, e = change['original'], change['current']
        self.assertFalse(old.get('diagnostic_questions'))
        self.assertEqual(e['diagnostic_questions'], row['diagnostic_questions'])
        self.assertEqual((e['name'], e['volume'], e['grade'], e.get('band', topic['band']), e['unit']),
                         (BOOK, row['volume'], 3, '小学', row['unit']))
        for field, value in old.items():
            if field not in ('chapter', 'location'):
                self.assertEqual(e[field], value)
        self.assertIn(e['chapter'], (old['chapter'], old['chapter'] + f" · 第{row['printed']}页"))
        self.assertEqual(topic['editions'].count(e), 1)
        self.assertNotIn(old, topic['editions'])
        exact = [a for a in topic['editions'] if a['name'] == BOOK and a['volume'] == row['volume']
                 and a.get('chapter') == e['chapter'] and a.get('grade', topic['grade']) == 3]
        self.assertEqual({k for a in exact for k in a.get('diagnostic_questions', [])},
                         set(e['diagnostic_questions']))
        return e

    def check_source(self, row, e):
        vol, page = row['volume'], row['printed']
        url = urlsplit(e['reference'])
        if (vol, page) == (DOWN, 87):
            self.assertEqual((url.netloc, url.fragment), ('p.20190723.xyz', 'page=93'))
            self.assertTrue(url.path.endswith('.pdf'))
            self.assertEqual(e['reference'], row['reference'])
        else:
            self.assertIn(url.netloc, [f'r{i}-ndr.ykt.cbern.com.cn' for i in (1, 2, 3)])
            self.assertEqual(url.path, f'/edu_product/esp/assets/{ASSET[vol]}/transcode/image/{page + 5}.jpg')
        self.assertEqual(int(re.search(r'印刷第\s*(\d+)', e['location']).group(1)), page)
        self.assertRegex(row['sha256'], '^[0-9a-f]{64}$')

    def test_originals_and_applied_scopes(self):
        self.assertEqual(Counter(r['volume'] for r in self.reuse), {UP: 59, DOWN: 25})
        self.assertEqual(Counter(len(r['diagnostic_questions']) for r in self.reuse), {2: 83, 12: 1})
        self.assertEqual(len({k for r in self.reuse for k in r['diagnostic_questions']}), 132)
        labels, scans = set(), {}
        for r in self.reuse + self.new:
            with self.subTest(topic=r['topic'], chapter=r['chapter']):
                e = self.check_placement(r, r)
                for k in ('chapter', 'location', 'reference'):
                    self.assertEqual(e[k], r[k])
                self.check_source(r, e)
                key = r['volume'], r['printed']
                self.assertEqual(scans.setdefault(key, r['sha256']), r['sha256'])
                labels.add((r['topic'], r['volume'], r['chapter']))
                group = [self.bank[q] for q in r['diagnostic_questions']]
                self.assertEqual([q['transfer'] for q in group], [False, True] * (len(group) // 2))
                raw = json.dumps(group, sort_keys=True, ensure_ascii=False).encode()
                self.assertEqual(hashlib.sha256(raw).hexdigest(), r['questions_sha256'])
                for q in group:
                    self.assertEqual(q['topic'], r['topic'])
                    self.assertFalse(q.get('preview'))
                    if q.get('audio'):
                        self.assertGreater((ROOT / 'content/audio' / q['audio']).stat().st_size, 44)
                if 'donor' in r:
                    src = r['donor']
                    self.assertIn(src, self.topics[r['topic']]['editions'])
                    self.check_source(r, src)
                    self.assertEqual((src['name'], src['volume'], src['diagnostic_questions']),
                                     (BOOK, r['volume'], e['diagnostic_questions']))
                    self.assertTrue(r['guide'])
                    if len(group) == 12:
                        self.assertEqual(key, (UP, 91))
        self.assertEqual((len(labels), len(scans)), (94, 53))
        # The same page lists Unit 1 body parts and Unit 3 pets. No false equivalence.
        self.assertFalse(any(r['volume'] == UP and r['printed'] == 83 and 'Unit 3' in r['chapter']
                             for r in self.reuse))

    def test_previously_selectable_chapters(self):
        # These eight blank rows already had scored entries under the identical label.
        # They must not acquire an additional pool when a different label is repaired.
        protected = [
            (UP, "Unit 1 · A · Let's learn", 'follow-a-body-part-and-action-in-an-english-direction',
             'audio-in-context-1', 'audio-in-context-2'),
            (UP, 'Unit 1 · C · Project · 准备与材料', 'set-a-listening-target-before-a-short-english-task',
             'pep3-upper-prepare-a-listening-target-basic', 'pep3-upper-prepare-a-listening-target-transfer'),
            (UP, 'Unit 3 · C · Project · 动物图签', 'indefinite-article-first-sound',
             'pep3u-p035-basic', 'pep3u-p035-transfer'),
            (UP, 'Unit 5 · B · Start to read', 'colour-key-read-map-symbol', 'pep3u-p057-basic', 'q3'),
            (DOWN, "Unit 1 · B · Let's talk", 'thank-apology-response',
             'pep3-lower-polite-reply-to-help-basic', 'pep3l-p007-transfer'),
            (DOWN, 'Unit 6 · B · Read and write', 'price-versus-count-read-shop-card',
             'pep3l-p069-basic', 'pep3l-p069-transfer'),
            (DOWN, 'Unit 6 · C · Reading time', 'number-label-or-quantity-in-context',
             'pep3l-p072-basic', 'pep3l-p072-transfer'),
            (DOWN, '总复习 · 看集市海报找活动', 'notice-scan-action-details',
             'pep3l-p074-basic', 'pep3l-p074-transfer'),
        ]
        for volume, label, suffix, basic, transfer in protected:
            key = 'english.' + suffix
            entries = [e for e in self.topics[key]['editions'] if e['name'] == BOOK
                       and e['volume'] == volume and e.get('chapter') == label]
            ids = {q for e in entries for q in e.get('diagnostic_questions', [])}
            self.assertEqual(ids, {key + '.' + basic, key + '.' + transfer})

    def test_new_written_pairs(self):
        self.assertEqual(len(self.new), len(ANSWERS))
        self.assertEqual({(r['volume'], r['printed']) for r in self.new}, ANSWERS.keys())
        self.assertEqual(len({k for r in self.new for k in r['diagnostic_questions']}), 20)
        for r in self.new:
            key, topic, section = (r['volume'], r['printed']), r['topic'], r['section']
            with self.subTest(page=key):
                alias, = r['aliases']
                a = self.check_placement(r, alias)
                self.check_source(r, a)
                self.assertNotEqual(a['chapter'], r['chapter'])
                self.assertEqual(self.pages[section]['grade_range'], [3, 4])
                self.assertGreater(self.pages[section]['printed_page'], 0)
                self.assertTrue(r['evidence'] and r['follow_up'])
                for name, subjects in [('same', ('英语',)), ('cross', ('数学', '语文'))]:
                    peer = self.topics[r[name]]
                    self.assertIn(peer['subject'], subjects)
                    self.assertLessEqual(peer['grade'], 3)
                    self.assertIn(frozenset((topic, peer['id'])), self.links)
                for qid, answer in zip(r['diagnostic_questions'], ANSWERS[key], strict=True):
                    q = self.bank[qid]
                    self.assertIn(qid, self.sections[section])
                    self.assertTrue(q['textbook_only'] and q['hint'] and q['feedback'])
                    self.assertEqual(q['type'], 'choice')
                    self.assertFalse(q.get('audio'))
                    self.assertNotIn('听', q['prompt'])
                    self.assertEqual((len(q['options']), len(set(q['options']))), (3, 3))
                    self.assertEqual(q['options'][q['correct']], answer)


if __name__ == '__main__':
    unittest.main()
