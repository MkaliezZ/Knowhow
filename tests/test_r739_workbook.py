"""Offline workbook integrity and grade, route and topic checks for R739."""
from collections import Counter
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import unittest
from zipfile import ZipFile

from archive_placements import (SCIENCE_CORRECTION, SCIENCE_REFERENCES, before_r747_science,
                                current_tide_entry)
from export_core_practice import safe
from page_reference import has_page
from r761_placements import before_r767, before_r783, before_r788, before_r792, before_r792_bank


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R739'
ARCHIVE = HERE / 'Knowhow-R739-handoff.zip'


def source(name):
    return json.loads((HERE/(name + '.json')).read_bytes())


def rows(data):
    return list(csv.reader(io.StringIO(data.decode('utf-8-sig'))))[1:]


class VolumeReview(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.state = source('state')
        with ZipFile(ARCHIVE) as archive:
            cls.files = {n: archive.read(n) for n in archive.namelist()}
        head, tail = (HERE/'workbook.html.in').read_bytes().split(b'<!--data-->')

        def payload(name):
            buf = cls.files[name]
            if not (buf.startswith(head) and buf.endswith(tail)):
                raise ValueError(name)
            return json.loads(buf[len(head):-len(tail)])
        cls.student, cls.teacher = payload('student/练习.html'), payload('index.html')
        cls.pages, cls.solutions = cls.teacher['rows'], cls.teacher['solutions']
        cls.volumes = source('volumes')
        cls.registry = rows(cls.files['teacher/分册查证.csv'])
        wanted = {s['bankId'] for s in cls.solutions.values()}
        topics = {k for row in cls.pages for k in (row['topic'], *(p['key'] for p in row['paths']))}
        cls.bank, cls.topics, cls.edges = {}, {}, {}
        for path in [ROOT/'content/curriculum.json', *sorted((ROOT/'content/subjects').glob('*.json'))]:
            data = json.loads(path.read_bytes())
            cls.bank.update((q['id'], q) for q in data['questions'] if q['id'] in wanted)
            cls.topics.update((t['id'], t) for t in data['topics'] if t['id'] in topics)
            cls.edges.update(((e['prerequisite'], e['unlocks']), e) for e in data['links']
                             if e['prerequisite'] in topics and e['unlocks'] in topics)
        cls.bank = before_r792_bank(cls.bank)

    def test_manifest_and_embedded_evidence(self):
        self.assertEqual(self.state['sha256'], sha256(ARCHIVE.read_bytes()).hexdigest())
        self.assertEqual(json.loads(self.files['sha256.json']),
                         {n: sha256(b).hexdigest() for n, b in self.files.items() if n != 'sha256.json'})
        for name, data in self.files.items():
            if name.startswith('teacher/') and name.endswith('.json'):
                self.assertEqual(data, (HERE/Path(name).name).read_bytes())
        for f in ('roots', 'wheel'):
            self.assertEqual(self.files['student/figures/'+f+'.svg'], (HERE/'figures'/(f+'.svg')).read_bytes())
        self.assertEqual(self.files['使用说明.txt'], (HERE/'使用说明.txt').read_bytes())

    def test_student_separation_and_media(self):
        self.assertEqual(set(self.student), {'rows', 'questions'})
        self.assertEqual(self.student['questions'], self.teacher['questions'])
        self.assertEqual(len(self.bank), 1273)
        self.assertEqual(len(self.solutions), len(self.bank))
        self.assertEqual(len(self.student['rows']), 243)
        for public, teacher in zip(self.student['rows'], self.pages, strict=True):
            self.assertEqual(public, {k: v for k, v in teacher.items()
                                      if k not in {'topic', 'paths', 'source', 'section', 'outcome',
                                                   'location', 'reference', 'evidence'}})
        sheets = rows(self.files['student/题目.csv'])
        self.assertEqual(len(sheets), len(self.bank))
        counts = Counter()
        # The frozen workbook predates the distinction between the 2025
        # water statistics and their publication in 2026. Check both wordings.
        water, = [r for r in json.loads((HERE.parent/'R750/headings.json').read_bytes())
                  if r['id'] == 'V044']
        corrected = 'geography.china-water-resources-total-overlap-uses-and-seasonal-access.r227-water-basic'
        self.assertEqual(water['registered_pair'][0], corrected)
        self.assertIn(corrected, self.bank)
        self.assertEqual(self.bank[corrected]['prompt'], water['after'])
        for sheet in sheets:
            short, qid = sheet[:2]
            q, item = self.bank[qid], self.student['questions'][short]
            self.assertEqual(item['prompt'], water['before'] if qid == corrected else q['prompt'])
            self.assertEqual(item['options'], q.get('options', []))
            self.assertEqual(self.solutions[short]['bankId'], qid)
            self.assertEqual(self.solutions[short]['feedback'], q['feedback'])
            self.assertEqual(sheet[13:16], [safe(item[key]) for key in ('caption', 'figure', 'audio')])
            self.assertEqual(sheet[-1], '')
            for key in ('figure', 'audio'):
                if item[key]:
                    counts[key] += 1
                    self.assertTrue(self.files['student/'+item[key]])
            if q.get('audio'):
                self.assertEqual(self.files['student/'+item['audio']], (ROOT/'content/audio'/q['audio']).read_bytes())
        self.assertEqual(counts, {'figure': 39, 'audio': 6})

    def ids(self, key, pair):
        result = [self.solutions[short]['bankId'] for short in pair]
        self.assertEqual(len(result), 2)
        for mode, qid in enumerate(result):
            q = self.bank[qid]
            self.assertFalse(q.get('preview'))
            self.assertEqual(q['topic'], key)
            self.assertEqual(bool(q.get('transfer')), bool(mode))
        return result

    def test_volume_and_grade(self):
        expected = [(v['subject'], v['edition'], v['volume'], k) for v in self.volumes
                    for k in v['missing_practice_topic_ids']]
        self.assertEqual(len(self.volumes), 135)
        self.assertEqual(len(set(expected)), 243)
        self.assertEqual(len({k for _, _, _, k in expected}), 220)
        self.assertEqual(expected, [(r['subject'], r['edition'], r['volume'], r['topic']) for r in self.pages])
        self.assertEqual(Counter(r['note'] for r in self.pages), {'本章已有题': 93, '同知识点另选题': 150})
        self.assertEqual(Counter(r['subject'] for r in self.pages), self.state['subjects'])
        self.assertEqual(sum(r['grade'] > r['end'] for r in self.pages), 20)
        self.assertEqual(sum(r['grade'] < r['year'] for r in self.pages), 23)
        correction, = source('corrections')
        deferred = json.loads((HERE.parent/'R713/deferred.json').read_bytes())
        old = next(r for r in deferred
                   if r['topic'] == correction['topic'] and r['edition']['name'] == correction['edition'])
        proof = {r['reference']: r['sha256'] for r in old['checked']}
        for key, digest in [('reference', 'sha256'), ('original', 'original_sha256')]:
            self.assertEqual(proof[correction[key]], correction[digest])
        replacements = {r['id']: r for r in SCIENCE_REFERENCES}
        classic, = [r for r in json.loads((HERE.parent/'R777/classics.json').read_bytes()) if r['id'] == 'V086']
        for row in self.pages:
            k = row['topic']
            topic = self.topics[k]
            self.assertEqual(row['grade'], topic['grade'])
            pair = self.ids(k, row['pair'])
            if row['id'] in ('V014', 'V015', 'V205', 'V206'):
                topic = dict(topic, editions=before_r767(row['id'], topic))
            elif row['id'] in ('V178', 'V179', 'V184', 'V185', 'V190', 'V192', 'V193',
                               'V196', 'V197', 'V198', 'V202', 'V203'):
                # Undo R783's seven catalogue locators and R786's five platform locators.
                topic = dict(topic, editions=before_r783(topic))
            elif 'V147' <= row['id'] <= 'V177':
                topic = dict(topic, editions=before_r792(topic))
            elif row['subject'] == '思想政治':
                topic = dict(topic, editions=before_r788(topic))
            if row['id'] == 'V086':
                self.assertEqual((classic['topic'], classic['previous'], classic['previous_status']),
                                 (k, row['reference'], 404))
                location = dict(row, reference=classic['url'])
            elif row['id'] in replacements:
                fix = replacements[row['id']]
                self.assertEqual((fix['topic'], fix['before']['reference'], fix['before']['location']),
                                 (k, row['reference'], row['location']))
                self.assertEqual(topic['editions'][fix['index']], fix['after'])
                location = fix['after']
            elif row['id'] == 'V162':
                # R739 kept the locator but not the unit. Check both against R713.
                self.assertEqual(k, SCIENCE_CORRECTION['topic'])
                topic = before_r747_science(topic)
                original, = [r['edition'] for r in deferred if r['topic'] == k
                             and (r['edition']['name'], r['edition']['volume']) == (row['edition'], row['volume'])]
                self.assertEqual(topic['editions'].count(original), 1)
                self.assertEqual((topic['unit'], topic['section']), (original['unit'], original['location']))
                self.assertEqual((row['reference'], row['location']), (original['reference'], original['location']))
                location = original
            elif row['id'] == 'V205':
                self.assertEqual((row['reference'], row['location']),
                                 (correction['reference'], correction['location']))
                self.assertEqual(row['topic'], correction['topic'])
                self.assertTrue(row['reference'].endswith('/59.jpg'))
                self.assertIn('印刷页待核', row['location'])
                self.assertEqual(old['edition']['reference'], correction['original'])
                location = current_tide_entry(k, old['edition'])
                self.assertEqual((location['reference'], location['location']),
                                 (row['reference'], row['location']))
                self.assertEqual(topic['editions'].count(location), 1)
            elif row['id'] == 'V206':
                location = current_tide_entry(k, dict(row, name=row['edition']))
                self.assertEqual(location['reference'], row['reference'])
                self.assertIn('站号329，B段记录编号3292', location['location'])
            else:
                location = row
            eds = [e for e in topic['editions'] if (e['name'], e['volume']) == (row['edition'], row['volume'])
                   and (e.get('reference', ''), e.get('location', '')) == (location['reference'], location['location'])]
            self.assertTrue(eds, row['id'])
            self.assertTrue(any(e.get('grade_range', [e.get('grade', row['grade'])]*2)
                                == [row['year'], row['end']] for e in eds))
            if row['grade'] != row['year']:
                self.assertTrue(row['caution'])
            matches = [e for e in eds if e.get('diagnostic_questions') == pair]
            self.assertEqual(bool(matches), row['note'] == '本章已有题')
            self.assertFalse(any(has_page(e) for e in matches))

    def test_all_routes_and_new_links(self):
        new = source('links')
        self.assertEqual(len(new), 70)
        used = set()
        for row in self.pages:
            k = row['topic']
            for i, (peer, info) in enumerate(zip(row['links'], row['paths'], strict=True)):
                p = info['key']
                used.add(frozenset([p, k]))
                self.ids(p, peer['pair'])
                actual = self.topics[p]
                for field in ('grade', 'title', 'subject'):
                    self.assertEqual(actual[field], peer[field])
                self.assertLessEqual(peer['grade'], min(row['grade'], row['year']))
                self.assertEqual(peer['subject'] == row['subject'], i == 0)
                self.assertIn(info['first'], [self.edges[n]['reason'] for n in ((k, p), (p, k)) if n in self.edges])
        cross = 0
        for e in new:
            a, b = e['prerequisite'], e['unlocks']
            self.assertIn(frozenset([a, b]), used)
            self.assertEqual(self.edges[a, b], e)
            self.assertLessEqual(self.topics[a]['grade'], self.topics[b]['grade'])
            cross += self.topics[a]['subject'] != self.topics[b]['subject']
        self.assertEqual(cross, 56)
        self.assertEqual(len(rows(self.files['teacher/关联练习.csv'])), 486)

    def test_same_requirement_pairs(self):
        self.assertEqual(sum(bool(r['aligned']) for r in self.pages), 39)
        indices = {}
        sources = {r['source'] for r in self.pages}
        for path in sorted((ROOT/'content/standards').glob('*.json')):
            data = json.loads(path.read_bytes())
            if isinstance(data, dict):
                for source_id in sources.intersection(data):
                    for entry in data[source_id]:
                        if isinstance(entry, dict) and 'topics' in entry and 'section' in entry:
                            indices[source_id, entry['section']] = entry
        for row, record in zip(self.pages, self.registry, strict=True):
            ids = self.ids(row['topic'], row['aligned'] or row['pair'])
            section = row['section'].removeprefix('同知识点对照，所选两题未共同登记 · ')
            rule = indices[row['source'], section]
            self.assertIn(row['topic'], rule['topics'])
            self.assertTrue(set(ids).issubset(rule['questions']))
            self.assertEqual(row['outcome'], rule['outcome'])
            self.assertEqual(record[0], row['id'])
            self.assertEqual(record[14:16], row['pair'])
            self.assertEqual(record[19:21], ids)
            if row['aligned']:
                self.assertNotEqual(row['pair'], row['aligned'])
                self.assertTrue(row['section'].startswith('同知识点对照'))


if __name__ == '__main__':
    unittest.main()
