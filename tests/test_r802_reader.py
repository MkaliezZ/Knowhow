"""Verify the workbook, the live index, grade filters, sources and all shared answers."""
from collections import Counter
import csv
import io
import json
from pathlib import Path
from runpy import run_path
import shutil
import subprocess
import unittest
from zipfile import ZipFile

from test_r797_reader import DOM, SIDES, embedded

ROOT = Path(__file__).resolve().parents[1]
H = ROOT / 'handoff/R802'
READER = run_path(str(H / 'offline.py'))
AUDIT = READER['CHECK']
BUILD = AUDIT['B']


def table(data):
    return list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'))))


class Readings(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(READER['PACK']) as archive:
            cls.files = {k: archive.read(k) for k in archive.namelist()}
            if len(cls.files) != len(archive.namelist()):
                raise ValueError('Duplicate files')
        cls.teachers, cls.students = (embedded(cls.files[k].decode())['rows']
                                      for k in ('teacher.html', 'index.html'))

    def test_rebuild(self):
        for path, data in BUILD['artifacts']().items():
            self.assertEqual(path.read_bytes(), data)
        self.assertEqual(self.files, READER['documents']())
        for name in ('standards.csv', 'review.csv', 'readings.csv'):
            self.assertEqual(self.files[name], (H.parent / 'R797' / name).read_bytes())
        self.assertEqual(self.files['teacher/sources.csv'], (H / 'sources.csv').read_bytes())

    def test_practice_sources(self):
        index = json.loads(BUILD['INDEX'].read_bytes())
        pairs = {p['id']: (key, p) for key, group in index.items() for p in group}
        self.assertEqual((len(index), len(pairs)), (70, 76))
        topics = {}
        for stem in AUDIT['V']['STEMS'].values():
            data = json.loads((ROOT / 'content/subjects' / (stem + '.json')).read_bytes())
            topics.update((t['id'], t) for t in data['topics'] if t['id'] in index)
        self.assertEqual(topics.keys(), index.keys())
        source_rows = table(self.files['readings.csv'])
        codes = set()
        for r in source_rows:
            code = r['登记号']
            codes.add(code)
            tid, pair = pairs[code]
            original = r['材料'] == '原登记'
            side = pair['registered' if original else 'parallel']
            self.assertEqual(tid, r['知识点编号'])
            self.assertEqual((side['index'], side['url']), (int(r['原登记索引']), r['阅读入口']))
            self.assertEqual(side['previous'], topics[tid]['editions'][side['index']])
            if original:
                self.assertFalse(r['另册印刷页'] or r['另册PDF文件页'])
                self.assertFalse('printed' in side or 'pdf' in side)
            else:
                self.assertEqual(side['locator'], r['位置'])
                self.assertTrue(r['另册印刷页'] or code == 'V086')
        self.assertEqual(codes, set(pairs))
        self.assertEqual(len(source_rows), 152)

    def test_roles_and_links(self):
        self.assertNotRegex(self.files['index.html'].decode(),
                            r'teacher[./]|"(correct|note|standards|feedback|answer|guide)"\s*:')
        self.assertEqual(Counter(r['method'] for r in self.students),
                         {'网页锚点': 39, '原文检索': 24, '出版社目录': 10, '通稿对照': 1, '词条编号': 1, '观测记录': 1})
        activities = set()
        proof = ''.join(self.files['teacher/' + stem + '.json'].decode() for stem in READER['EXTRA'])
        answers = table(self.files['teacher/answers.csv'])
        qs = {}
        for student, teacher in zip(self.students, self.teachers, strict=True):
            self.assertEqual(student['id'], teacher['id'])
            for side in SIDES:
                for field in ('position', 'grade', 'url', 'title'):
                    self.assertEqual(teacher[side][field], student[side][field])
                for public, signed in zip(student[side]['questions'], teacher[side]['questions'], strict=True):
                    self.assertEqual(public, {k: signed[k] for k in public})
                    qs[signed['id']] = signed
            if 'activity' in student:
                activities.add(student['id'])
                self.assertIn('guide', teacher['activity'])
                self.assertEqual(student['activity']['links'], teacher['activity']['links'])
                for title, link in student['activity']['links']:
                    self.assertTrue(title)
                    self.assertIn(link.split('#')[0], proof)
        self.assertEqual(activities, {'V030', 'V046', 'V047', 'V051', 'V053'})
        self.assertEqual(len(qs), 288)
        self.assertEqual(len(answers), len(qs))
        for answer in answers:
            code, value, feedback = answer.values()
            self.assertEqual((value, feedback), (chr(65 + qs[code]['correct']), qs[code]['feedback']))

    def test_targets(self):
        check = AUDIT['check_target']
        doc = '<A NAME="202">Chapter</A><p>Rain and snow</p><script>not a reading</script>'.encode()
        self.assertEqual(check('V066', 'https://example.org/#202', doc), '锚点')
        self.assertEqual(check('V035', 'https://example.org/#:~:text=Rain%20and', doc), '文字')
        for key in ['#20', '#:~:text=not%20a%20reading', '#:~:text=', '#rain']:
            with self.assertRaises(ValueError):
                check('V066', 'https://example.org/' + key, doc)
        with self.assertRaises(ValueError):
            check('V143', '', b'{"termId":"556411"}')

    def test_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"], cwd=H, capture_output=True).returncode:
            self.skipTest('Install jsdom to test the offline reader')
        payload = {name: self.files[name].decode() for name in ('index.html', 'teacher.html', 'reader.js')}
        # Reuse all earlier question, shared-state, scoring and role checks.
        script = DOM.replace("'standards.csv']:[]", "'standards.csv','teacher/atlas.md','teacher/air.md','teacher/chemistry.md']:[]")
        script = script.replace("  current('V053');", "  current('V053');\n" + FILTERS, 1)
        self.assertIn(FILTERS, script)
        subprocess.run([node, '-e', script], input=json.dumps(payload, ensure_ascii=False),
                       cwd=H, text=True, timeout=85, check=True)


FILTERS = r"""
  const only=condition=>rows.filter(condition).map(r=>r.id);
  const years=all('#year option').slice(1).map(o=>Number(o.value));
  assert.deepEqual(years,[6,8,10,11,12]);
  for (const method of new Set(rows.map(r=>r.method))){
    change('method',method);
    for(const n of years){
      change('year',String(n));
      const eligible=g=>Array.isArray(g) ? g[0]<=n&&n<=g[1] : n===g;
      assert.deepEqual(visible(),only(r=>r.method===method&&(eligible(r.registered.grade)||eligible(r.parallel.grade))));
    }
    change('year','');
  }
  change('method','出版社目录');change('year','11');
  assert.ok(visible().includes('V020'));
  change('search','空间复杂度');current('V020');
  w.location.hash='V053';w.dispatchEvent(new w.Event('hashchange'));current('V053');
  assert.deepEqual(visible(),ids);
  for(const id of ['V030','V046','V047','V051','V053']){
    pick(id);
    const r=rows.find(x=>x.id===id);
    assert.equal(all('.activity-guide').length,Number(teacher));
    assert.deepEqual(all('.activity a').map(a=>[a.textContent,a.href]),r.activity.links);
  }
  pick('V046');
  const expanded=()=>[...el('registered').querySelectorAll('details')].map(el=>el.open);
  for (const flags of teacher ? [[true,false],[false,true],[true,true],[false,false]] : [[true],[false]]) {
    el('registered').querySelectorAll('details').forEach((e,i)=>{e.open=flags[i]});
    el('clear').click();
    assert.deepEqual(expanded(),flags);
  }
  change('method','通稿对照');change('year','6');
  assert.ok(el('empty').hidden===false);
  el('showAll').click();assert.deepEqual(visible(),ids);
  pick('V053');
"""


if __name__ == '__main__':
    unittest.main()
