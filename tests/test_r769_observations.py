"""Check the R769 workbook's hourly estimates, source ledger and original web exercises."""
import csv
from html import escape
from io import StringIO
import json
from pathlib import Path
import re
import shutil
import subprocess
import unittest
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R769'
RAW = 'https://raw.githubusercontent.com/MkaliezZ/Knowhow/main/handoff/'


def table(raw):
    return list(csv.DictReader(StringIO(raw.decode('utf-8-sig'), newline='')))


class Observations(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with ZipFile(HERE / 'Knowhow-R769-handoff.zip') as archive:
            cls.html = archive.read('water.html').decode()
            cls.student = archive.read('student/index.html').decode()
            cls.points = table(archive.read('water.csv'))
            cls.ledger = table(archive.read('sources.csv'))
            cls.water = json.loads(archive.read('teacher/water.json'))
            reports = json.loads(archive.read('teacher/reports.json'))
            cls.originals = {r['id']: r for r in [*reports, cls.water]}
            cls.other = {r['id']: r for r in json.loads(archive.read('teacher/alternates.json'))}
            cls.pending = {r['id']: r for r in json.loads(archive.read('teacher/remaining.json'))}

    def test_two_dates_same_station(self):
        days = self.water['days']
        self.assertEqual([d['date'] for d in days], ['2002-06-11', '2002-06-25'])
        self.assertEqual(len(self.points), 50)
        self.assertEqual(list(self.points[0]), [
            '站号', '日期', '图上时刻（24为次日零时）', '溶解氧估读（mg/L）', '饱和度估读（%）', '图号', '印刷页', 'PDF页', '原图'])
        inline, = re.findall(r'const days=(\[.*?\]);', self.html)
        self.assertEqual(json.loads(inline), [d['points'] for d in days])
        figures = {s['printed']: s['url'] for s in self.water['sources']}
        for i, day in enumerate(days):
            rows = self.points[25 * i:25 * (i + 1)]
            for hour, (row, p) in enumerate(zip(rows, day['points'], strict=True)):
                self.assertEqual(p['hour'], hour)
                self.assertEqual(list(row.values()), [
                    '01391500', day['date'], str(hour), f"{p['mg_l']:.1f}", str(p['saturation']),
                    str(34 + i), str(175 + i), str(189 + i), figures[175 + i]])
        for href in ('index.html', 'index.html#V056', 'teacher/water.json', 'water.csv', self.water['reference']):
            self.assertIn(f'href="{href}"', self.html)
        for key in ('credit', 'comparison', 'reading'):
            self.assertIn(escape(self.water[key]), self.html)
        body = self.html.split('<tbody>')[1].split('</tbody>')[0]
        for station, tr in zip(self.water['stations'], re.findall('<tr>(.*?)</tr>', body), strict=True):
            self.assertIn(station['station'], tr)
            self.assertIn('、'.join(map(str, station['web_june_starts'])) + ' 日', tr)
            self.assertEqual(re.findall(r'href="([^"]+)"[^>]*>图 (\d+)</a>', tr),
                             [(figures[f['printed']], str(f['figure'])) for f in station['figures']])

    def test_ledger_preserves_registrations_and_review_links(self):
        old = table((HERE.parent / 'R768/sources.csv').read_bytes())
        self.assertEqual(len(self.ledger), 92)
        self.assertEqual(len({r['登记号'] for r in self.ledger}), 92)
        self.assertEqual(self.originals.keys(), {'V039', 'V040', 'V056'})
        self.assertEqual(self.other.keys(), {'V040', 'V056'})
        self.assertEqual(sum(bool(r['本轮复核文件']) for r in old), 45)
        for row, prev in zip(self.ledger, old, strict=True):
            code = prev['登记号']
            registered = self.pending[code]
            self.assertEqual(list(row.values())[:7], [registered[k] for k in (
                'id', 'subject', 'topic', 'edition', 'volume', 'status', 'reference')])
            filename = prev.pop('本轮复核文件')
            expected = RAW + 'R768/' + filename if filename else ''
            if filename:
                self.assertTrue((HERE.parent / 'R768' / filename).is_file(), filename)
            if code in self.originals:
                item = self.originals[code]
                self.assertFalse(filename)
                self.assertEqual((item['topic'], item['reference']), (row['知识点编号'], row['原登记链接']))
                expected = RAW + ('R769/water.json' if code == 'V056' else 'R769/reports.json')
                prev.update({'原始资料定位': item['sources'][0]['locator'], '原件入口': item['reference'],
                             '原始资料基础题': item['questions'][0], '原始资料迁移题': item['questions'][1]})
            if code in self.other:
                item = self.other[code]
                self.assertEqual(item['topic'], registered['topic'])
                self.assertNotEqual(item['reference'], registered['reference'])
                self.assertTrue(set(item['questions']).isdisjoint(self.originals[code]['questions']))
                prev.update({'另册来源': 'R769', '另册版本': item['name'], '另册册次': item['volume'],
                             '另册页码': '印刷第1页' if code == 'V040' else '印刷第175、176页',
                             '另册链接': ' '.join(s['url'] for s in item['sources']),
                             '基础题号': item['questions'][0], '迁移题号': item['questions'][1]})
            self.assertEqual(row, prev | {'复核资料链接': expected}, code)

    def test_original_pairs_and_answers(self):
        data = json.loads((ROOT / 'content/subjects/geography.json').read_bytes())
        bank = {q['id']: q for q in data['questions']}
        topics = {t['id']: t for t in data['topics']}
        cards = dict(re.findall(r'<details id="(V\d+)">(.*?)</details>', self.html, re.S))
        self.assertEqual(cards.keys(), self.originals.keys())
        self.assertEqual(self.html.count('class="answer"'), 6)
        for code, item in self.originals.items():
            card = cards[code]
            topic = topics[item['topic']]
            self.assertTrue(any(e.get('reference') == item['reference']
                                and e.get('diagnostic_questions') == item['questions'] for e in topic['editions']))
            if code != 'V056':
                for src in item['sources']:
                    self.assertIn(f'href="{escape(src["url"])}"', card)
                    self.assertIn(escape(src['locator']), card)
            answers = re.findall(r'<p>([^<]*)</p><ol type="A">(.*?)</ol><p class="answer">([^<]*)</p>', card)
            self.assertEqual(len(answers), 2)
            for i, (qid, (prompt, options, answer)) in enumerate(zip(item['questions'], answers, strict=True)):
                q = bank[qid]
                self.assertEqual((q['topic'], bool(q.get('transfer'))), (item['topic'], bool(i)))
                self.assertEqual(prompt, escape(q['prompt']))
                self.assertEqual(re.findall('<li>(.*?)</li>', options), list(map(escape, q['options'])))
                self.assertEqual(answer, chr(65 + q['correct']) + '　' + escape(q['feedback']))
                self.assertNotIn(escape(q['feedback']), self.student)

    def test_plot_controls(self):
        node = shutil.which('node')
        if not node or subprocess.run([node, '-e', "require.resolve('jsdom')"],
                                      cwd=ROOT, capture_output=True).returncode:
            self.skipTest('Optional jsdom interaction check')
        payload = {'html': self.html, 'days': [d['points'] for d in self.water['days']]}
        subprocess.run([node, '-e', DOM], input=json.dumps(payload), text=True, cwd=ROOT,
                       check=True, timeout=20)


DOM = r"""
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {html, days} = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));
const {window} = new JSDOM(html, {runScripts:'dangerously'});
const doc = window.document;
const el = id => doc.getElementById(id);
function check(h, sat) {
  const stamp = h === 24 ? '次日 00:00' : String(h).padStart(2, '0') + ':00';
  assert.equal(el('hour').value, String(h));
  assert.equal(el('time').textContent, stamp);
  assert.equal(el('hour').getAttribute('aria-valuetext'), stamp);
  assert.equal(el('mg').getAttribute('aria-pressed'), String(!sat));
  assert.equal(el('sat').getAttribute('aria-pressed'), String(sat));
  const curves = doc.querySelectorAll('#plot polyline');
  const markers = doc.querySelectorAll('#plot g');
  assert.equal(curves.length, 2);
  assert.equal(markers.length, 2);
  days.forEach((series,i) => {
    const p = series[h];
    const value = sat ? p.saturation + '%' : p.mg_l.toFixed(1) + ' mg/L';
    assert.equal(el(i ? 'j25' : 'j11').textContent, '约 ' + value);
    const coords = curves[i].getAttribute('points').split(' ');
    assert.equal(coords.length, 25);
    assert.equal(markers[i].getAttribute('transform'), 'translate(' + coords[h].replace(',', ' ') + ')');
  });
}
check(6, false);
for (const sat of [false, true]) {
  el(sat ? 'sat' : 'mg').click();
  for (const h of [18, 6, 12]) {
    doc.querySelector('[data-hour="'+h+'"]').click();
    check(h, sat);
  }
  for (let h=0; h<=24; h++) {
    el('hour').value = String(h);
    el('hour').dispatchEvent(new window.Event('input', {bubbles:true}));
    check(h, sat);
  }
}
el('mg').click();
check(24, false);
window.close();
"""


if __name__ == '__main__':
    unittest.main()
