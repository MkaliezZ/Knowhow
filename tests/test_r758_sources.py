"""Check R758 source boundaries offline. R758_SOURCES optionally points to local captures."""
import csv
import hashlib
import json
import os
from pathlib import Path
import unittest

from r761_placements import before_r761


ROOT = Path(__file__).resolve().parents[1]
PACK = ROOT / 'handoff/R758'
DOI = '10.1111/gcb.17408'
IDS = ('V030', 'V031', 'V032', 'V033', 'V055', 'V133', 'V205')
CHEM = (
    (['V030'], '8b47999037813040d3057055ef1108f347a647bd71b1a7c43de0ab0c4b1eb0cf', 'window.print()'),
    (['V031', 'V032'], 'ad1ae8f270376610124b4e5170fc1dc53309803d69fe646605e9bfe5a99fe736', '共用'),
    (['V033'], '5cc10204c6dda1c5d6e500c82585e66f340fadb67ed39ed54f4b7f2404714105', '打印样式'),
)
ARTICLE = {
    'usgs.json': 'https://pubs.usgs.gov/pubs-services/publication/70256048',
    'usgs.html': 'https://pubs.usgs.gov/publication/70256048',
    'crossref.json': f'https://api.crossref.org/works/{DOI}',
    'jetzlab.html': 'https://jetzlab.yale.edu/publications',
    'bgc.html': 'https://bgc.yale.edu/publications',
    'oliver.html': 'https://www.oliverlab.org/publications.html',
}


def read(path):
    return json.loads((ROOT / path).read_bytes())


def selected_topics(subject, ids):
    """Read just the selected records from the indented catalog, without its question bank."""
    path = ROOT / f'content/subjects/{subject}.json'
    markers = {f'"id": "{key}",'.encode() for key in ids}
    rows = []
    with path.open('rb') as stream:
        for line in stream:
            if line.strip() == b'"topics": [':
                break
        for line in stream:
            if line.rstrip() == b'  ],':
                break
            if line.strip() in markers:
                record = [b'{', line]
                for field in stream:
                    if field.rstrip() in (b'    },', b'    }'):
                        break
                    record.append(field)
                rows.append(json.loads(b''.join(record) + b'}'))
    if {t['id'] for t in rows} == ids:
        return rows
    # A compact or reordered JSON file is also valid.
    return [t for t in read(path)['topics'] if t['id'] in ids]


class R758Sources(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.original = {r['id']: r for r in read('handoff/R754/remaining.json') if r['id'] in IDS}
        cls.supplement = read(PACK / 'supplement.json')
        cls.tide = read(PACK / 'tide.json')
        cls.practice, = [p for p in read('handoff/R753/alternates.json') if p['id'] == 'V205']

    def test_original_editions(self):
        self.assertCountEqual(self.original.keys(), IDS)
        self.assertEqual([self.original[k]['kind'] for k in IDS], ['web'] * 4 + ['index', 'partial', 'pending'])
        for subject in ('chemistry', 'geography', 'biology', 'science'):
            wanted = {k: r for k, r in self.original.items() if r['topic'].startswith(subject + '.')}
            topics = selected_topics(subject, {r['topic'] for r in wanted.values()})
            for code, row in wanted.items():
                with self.subTest(code=code):
                    topic, = [t for t in topics if t['id'] == row['topic']]
                    matches = [e for e in before_r761(code, topic) if e.get('reference') == row['reference']]
                    self.assertTrue(matches)
                    for book in matches:
                        self.assertEqual((book['name'], book['volume']), (row['edition'], row['volume']))
                        self.assertEqual(book['grade'], 11 if code == 'V133' else 12)
                    if code in ('V133', 'V205'):
                        self.assertFalse(any(e.get('diagnostic_questions') for e in matches))
                    if code == 'V205':
                        self.assertEqual(topic['grade'], 6)
                        alt, = [e for e in topic['editions'] if e.get('reference') == self.practice['reference']]
                        self.assertEqual(alt['diagnostic_questions'], self.practice['questions'])

    def test_chemistry_web_material_is_unpaginated(self):
        rows = self.supplement['chemistry']
        self.assertEqual(len(rows), 3)
        for row, (codes, digest, limit) in zip(rows, CHEM, strict=True):
            self.assertEqual((row['ids'], row['sha256']), (codes, digest))
            self.assertEqual((row['printed'], row['pdf']), (None, None))
            self.assertIn(limit, row['limit'])
            for key in codes:
                self.assertEqual(row['url'], self.original[key]['reference'])
        self.assertIn('CHM395', rows[0]['locator'])
        self.assertIn('Screencasts', rows[1]['locator'])
        self.assertNotEqual(self.original['V031']['topic'], self.original['V032']['topic'])
        sheet = rows[2]['print_stylesheet']
        self.assertEqual(sheet['url'], 'https://www.eia.gov/todayinenergy/styles/tie-print-styles.css')
        self.assertEqual(sheet['sha256'], 'c6d909c8af7e8eb3d500d05ffb36a33e133eff74e31dfed1d533f0abce3e4265')

    def test_article_metadata_cannot_locate_a_journal_page(self):
        article = self.supplement['geography']
        original = self.original['V055']
        self.assertEqual((article['id'], article['doi'], article['title']), ('V055', DOI, original['volume']))
        self.assertEqual(original['reference'], ARTICLE['usgs.html'] + '#abstract')
        self.assertFalse(article['official_page_seen'])
        self.assertEqual((article['printed'], article['pdf']), (None, None))
        self.assertIn('文章总页数', article['limit'])
        self.assertIn('未取得 Wiley 排版原件', article['reason'])
        proofs = article['checked']
        self.assertEqual([s['url'] for s in proofs], list(ARTICLE.values()))
        for proof in proofs:
            self.assertRegex(proof['sha256'], r'^[a-f0-9]{64}$')
            self.assertIsNone(proof.get('printed'))
        self.assertEqual(proofs[0]['sha256'], '389bac2f7237031b99866f78d375bc32d481a84a5138dcbc6af73c2fd5c32c0a')
        self.assertIn('共14页', proofs[0]['locator'])
        self.assertIn('缩略图', proofs[0]['locator'])
        self.assertIn('similarity-checking', proofs[2]['locator'])
        self.assertIn('不作开放存档依据', proofs[2]['locator'])

    def test_biology_print_and_text_index(self):
        row = self.supplement['biology']
        old = self.original['V133']
        body, copyright_page = old['sources'][:2]
        self.assertEqual((row['id'], row['title'], row['reference']), ('V133', old['volume'], old['reference']))
        self.assertEqual((row['printed'], row['pdf'], row['pages']), (82, 90, 131))
        self.assertEqual((body['printed'], body['pdf']), (82, 90))
        self.assertTrue(row['reference'].endswith('#page=90'))
        self.assertEqual(row['sha256'], body['sha256'])
        self.assertEqual(row['sha256'], copyright_page['sha256'])
        self.assertEqual(copyright_page['pdf'], 2)
        self.assertEqual(row['edition'], '浙江科学技术出版社，2021年1月第1版，2026年7月第11次印刷，ISBN 978-7-5341-8680-6')
        self.assertIn('图4-10', row['locator'])
        self.assertIn('图片中未被提取的文字', row['limit'])
        matches = row['matches_pdf']
        self.assertEqual(matches['抗体'], [81, 82, 90, 91, 92, 93, 94, 95, 96, 102])
        for word in ('单克隆', '单抗', '克隆抗体', '参照', '阴性', '阳性'):
            self.assertEqual(matches[word], [])

    def test_tide_images_and_exercise_keep_separate_sources(self):
        tide = self.tide
        original = self.original['V205']
        self.assertEqual(tide['id'], 'V205')
        for key in ('topic', 'edition', 'volume'):
            self.assertEqual(tide[key], original[key])
        self.assertEqual((tide['topic_grade'], tide['grade']), (6, 12))
        self.assertFalse(tide['counts_as_original'])
        self.assertEqual((tide['printed'], tide['pdf']), (None, None))
        older = read('handoff/R753/tide-sources.json')['original']
        self.assertEqual([s['web_image'] for s in tide['sources']], [59, 61, 62])
        for image in tide['sources']:
            url = f"https://www.dljs.net/uploads/allimg/rjxx1/{image['web_image']}.jpg"
            previous, = [r for r in older if r['url'] == url]
            self.assertEqual({k: image[k] for k in previous}, previous)
            self.assertEqual((image['printed'], image['pdf']), (None, None))
        graph, causes, photos = tide['sources']
        self.assertEqual(graph['url'], original['reference'])
        self.assertIn('图2.28', graph['locator'])
        self.assertIn('无测站', graph['observed'])
        self.assertIn('未列', causes['observed'])
        self.assertIn('图2.32', photos['locator'])
        self.assertIn('不能由两帧', photos['observed'])
        first_page, = [s for s in read('handoff/R748/tides.json')['sources'] if s['printed'] == 56]
        self.assertIn('图2.24', first_page['locator'])
        self.assertIn('不能移作图2.28', tide['reason'])
        self.assertIn('未访问下载', tide['additional'][1]['result'])
        self.assertNotIn('sha256', tide['additional'][1])
        with (PACK / 'review.csv').open(encoding='utf-8-sig', newline='') as f:
            row, = [r for r in csv.DictReader(f) if r['编号'] == 'V205']
        self.assertEqual((row['正文印刷页'], row['正文PDF页'], row['证据入口']), ('', '', graph['url']))
        self.assertEqual((row['练习印刷页'], row['练习入口']), ('255', self.practice['reference']))
        self.assertEqual([row['基础题号'], row['迁移题号']], self.practice['questions'])

    def test_two_different_standards_both_have_printed_page_12(self):
        high, primary = self.tide['standards']
        self.assertEqual((high['printed'], high['pdf']), (12, 15))
        self.assertEqual(high['url'], 'https://www.moe.gov.cn/srcsite/A26/s8001/200303/W020241017509264845510.pdf#page=15')
        self.assertEqual(high['sha256'], '1d3601f7894ab0c1860395c45a0b3e599f692de6765c4d853efd33cb75a36cf8')
        self.assertIn('高中地理课程标准（实验）', high['locator'])
        self.assertIn('观测对象为月相', high['scope'])
        self.assertEqual((primary['printed'], primary['pdf']), (12, None))
        proof, = self.practice['standard_sources']
        self.assertEqual({k: primary[k] for k in proof}, proof)
        self.assertIn('六年级练习不要求', primary['scope'])
        goals = read('content/standards/science.json')['moe-science-2025']
        goal, = [g for g in goals if g.get('stage_goal') == 'S3-P2']
        self.assertEqual(goal['section'], '第三学段 · 印刷第12页 · 学段目标：探究实践（2）')
        self.assertEqual(goal['reference'], primary['url'])
        self.assertIn(self.tide['topic'], goal['topics'])
        self.assertTrue(set(self.practice['questions']).issubset(goal['questions']))
        self.assertIn('均非地理教材原页', self.tide['boundary'])
        if os.environ.get('R758_SOURCES'):
            self.check_files(Path(os.environ['R758_SOURCES']))

    def check_files(self, folder):
        def check(name, proof):
            path = folder / name
            with path.open('rb') as f:
                self.assertEqual(hashlib.file_digest(f, 'sha256').hexdigest(), proof['sha256'], name)
            return path

        for row, marker in zip(self.supplement['chemistry'], (b'window.print()', b'Recycle Mass Balances: Screencasts',
                                                              b'styles/tie-print-styles.css'), strict=True):
            html = check(f"chem/{row['ids'][0]}.html", row)
            self.assertTrue(marker in html.read_bytes(), html.name)
        check('chem/V033-print.css', self.supplement['chemistry'][2]['print_stylesheet'])
        for name, proof in zip(ARTICLE, self.supplement['geography']['checked'], strict=True):
            check('gcb/' + name, proof)
        usgs = read((folder / 'gcb/usgs.json').resolve())
        self.assertEqual((usgs['doi'], usgs['productDescription']), (DOI, 'e17408, 14 p.'))
        self.assertCountEqual([s['url'] for s in usgs['links']],
                              [f'https://doi.org/{DOI}', 'https://pubs.usgs.gov/thumbnails/outside_thumb.jpg'])
        link, = read((folder / 'gcb/crossref.json').resolve())['message']['link']
        self.assertEqual(link['intended-application'], 'similarity-checking')
        check('tide/high.pdf', self.tide['standards'][0])
        check('tide/primary.webp', self.tide['standards'][1])
        archived = [r for r in self.tide['additional'] if 'sha256' in r]
        for name, proof in zip(('chapter.html', 'ia.json', 'ia2.json', 'wayback.json', 'wayback2.json'), archived, strict=True):
            check('tide/' + name, proof)
        # The biology review used the existing verified copy. Do not duplicate the 102 MB PDF.
        bio = self.supplement['biology']
        cache = folder.parent / 'review690/verified' / bio['sha256']
        if cache.is_file():
            check(cache.resolve(), bio)


if __name__ == '__main__':
    unittest.main()
