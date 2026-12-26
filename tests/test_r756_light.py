"""Verify the offline V158 model against the bank diagram and all 315 slider states."""
from html import unescape
from itertools import product
import json
from pathlib import Path
import re
from runpy import run_path
import shutil
import subprocess
import unittest
from xml.etree import ElementTree as ET


ROOT = Path(__file__).resolve().parents[1]
HERE = ROOT / 'handoff/R756'


class PinholeR756(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = run_path(str(HERE / 'light.py'))['render']().decode('utf-8')
        cls.row, = [r for r in json.loads((HERE / 'alternates.json').read_bytes()) if r['id'] == 'V158']
        bank = json.loads((ROOT / 'content/subjects/science.json').read_bytes())
        cls.pair = [next(q for q in bank['questions'] if q['id'] == key) for key in cls.row['questions']]
        svg = ET.fromstring(re.search(r'<svg .*?</svg>', cls.page, re.S).group())
        cls.shapes = {s.get('id'): s.attrib for s in svg.iter() if s.get('id')}

    def test_bank_discussion_sources_and_print_modes(self):
        articles = [ET.fromstring(t) for t in re.findall(r'<article .*?</article>', self.page, re.S)]
        self.assertEqual(len(articles), 2)
        for article, q in zip(articles, self.pair, strict=True):
            self.assertEqual(article.get('data-question'), q['id'])
            self.assertEqual(article.findtext('p'), q['prompt'])
            details = article.find('details')
            self.assertNotIn('open', details.attrib)
            self.assertEqual(details.findtext('p'), q['options'][q['correct']] + '。' + q['feedback'])
        self.assertIn(self.pair[0]['figure']['caption'], self.page)
        self.assertIn('更低', self.pair[0]['options'][self.pair[0]['correct']])
        self.assertIn('相应图像消失', self.pair[1]['options'][self.pair[1]['correct']])
        self.assertEqual([unescape(s) for s in re.findall(r'href="([^"]+)"', self.page)],
                         ['index.html', self.row['reference'], self.row['standard_sources'][0]['url']])
        self.assertNotRegex(self.page, r'\bsrc=|@import|fetch\(|url\(')
        self.assertIn('@page{size:A4', self.page)
        self.assertIn('body[data-sheet="student"] :is(details,#rays,#projected,#cap,#result){display:none}', self.page)

    def check_ray(self, ray, obj, screen, start, end):
        x1, y1, x2, y2 = map(float, ray)
        self.assertEqual((x1, x2), (360 - 24 * obj, 360 + 24 * screen))
        self.assertEqual(y1, start)
        self.assertAlmostEqual(y2, end)
        # The line must intersect the aperture, and the endpoint must fit on the screen.
        self.assertAlmostEqual(y1 + (y2 - y1) * (360 - x1) / (x2 - x1), 196)
        self.assertTrue(36 < y2 < 356)

    def test_initial_svg_has_the_same_orientation_as_the_question(self):
        for key, start, end in [('topRay', 148, 244), ('bottomRay', 244, 148)]:
            self.check_ray([self.shapes[key][k] for k in ('x1', 'y1', 'x2', 'y2')], 8, 8, start, end)
        self.assertEqual(self.shapes['topImage']['cy'], '244')
        self.assertEqual(self.shapes['bottomImage']['cy'], '148')
        self.assertEqual(self.shapes['cap']['display'], 'none')

    @unittest.skipUnless(shutil.which('node'), 'Node needed to execute the offline controls')
    def test_actual_slider_geometry_shutter_prediction_reset_and_print(self):
        inputs = [ET.fromstring(t[:-1] + '/>').attrib for t in re.findall(r'<input [^>]+>', self.page)]
        limits = {e['id']: [int(e[k]) for k in ('min', 'max', 'value')] for e in inputs if e['type'] == 'range'}
        self.assertEqual(limits, {'height': [2, 6, 4], 'near': [6, 12, 8], 'far': [4, 12, 8]})
        # A minimal DOM runs the shipped JS, including event handlers, without a browser dependency.
        elements = {k: {} for k in re.findall(r'\bid="([^"]+)"', self.page)}
        elements.update(self.shapes)
        for field in inputs:
            elements[field['id']] = dict(field, defaultValue=field.get('value'), checked=False)
        script, = re.findall(r'<script>(.*?)</script>', self.page, re.S)
        harness = r"""
const answers = [{open:true},{open:false}], prints = [];
const inputs = Object.values(nodes).filter(e=>e.type);
for (const el of Object.values(nodes)) {
  el.setAttribute = (k,v)=>{el[k]=String(v)};
  el.addEventListener = (event,fn)=>{el[event]=fn};
}
const document = {body:{dataset:{}},getElementById:id=>nodes[id],
  querySelectorAll:key=>key==='details'?answers:inputs};
const window = {print:()=>prints.push(state())};
function state() {
  return [nodes.rays.display,nodes.projected.display,nodes.cap.display,
          ...answers.map(e=>e.open),nodes.description.textContent];
}
"""
        trials = r"""
const rays = [];
const coords = line=>[line.x1,line.y1,line.x2,line.y2].map(Number);
for(let h=2;h<=6;h++) for(let d=6;d<=12;d++) for(let s=4;s<=12;s++) {
  nodes.height.value=h; nodes.near.value=d; nodes.far.value=s; nodes.height.input();
  rays.push([coords(nodes.topRay),coords(nodes.bottomRay),Number(nodes.topImage.cy),Number(nodes.bottomImage.cy)]);
}
nodes.block.checked=true; nodes.block.input();
const stopped=[state(),coords(nodes.topRay),coords(nodes.bottomRay)];
nodes.predict.checked=true; nodes.predict.input();
const hidden=state();
nodes.student.onclick();
const restored=state();
nodes.reset.onclick();
const reset=state();
nodes.predict.checked=true; nodes.predict.input();
nodes.teacher.onclick();
console.log(JSON.stringify({rays,stopped,hidden,restored,reset,prints,after:state()}));
"""
        run = subprocess.run(['node'], input='const nodes=' + json.dumps(elements) + ';\n' + harness + script + trials,
                             text=True, capture_output=True, check=True, timeout=12)
        result = json.loads(run.stdout)
        cases = product(range(2, 7), range(6, 13), range(4, 13))
        for (height, obj, screen), (top, bottom, x, y) in zip(cases, result['rays'], strict=True):
            self.check_ray(top, obj, screen, 196 - 12 * height, x)
            self.check_ray(bottom, obj, screen, 196 + 12 * height, y)
            self.assertTrue(x > 196 > y)
            self.assertAlmostEqual((x - y) / (24 * height), screen / obj)
        state, top, bottom = result['stopped']
        self.assertEqual(state[:3], ['inline', 'none', 'inline'])
        self.assertEqual(top[2:], [360, 196])
        self.assertEqual(bottom[2:], [360, 196])
        self.assertIn('像消失', state[-1])
        self.assertEqual(result['hidden'], result['restored'])
        self.assertEqual(result['hidden'][:3], ['none', 'none', 'inline'])
        self.assertEqual(result['reset'][:3], ['inline', 'inline', 'none'])
        self.assertIn('物高 4 格，物体到孔 8 格，孔到屏 8 格', result['reset'][-1])
        student, teacher = result['prints']
        self.assertEqual(student[:5], ['none', 'none', 'none', False, False])
        self.assertNotRegex(student[-1], '下区|倒像|消失')
        self.assertEqual(teacher[:5], ['inline', 'inline', 'none', True, True])
        self.assertEqual(result['after'][:5], ['none', 'none', 'none', True, False])


if __name__ == '__main__':
    unittest.main()
