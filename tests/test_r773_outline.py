"""V055 教师用图。可选 R773_EVIDENCE 原件回放及 NODE_PATH 下的 jsdom。"""
from hashlib import sha256
import json
import os
from pathlib import Path
import shutil
import struct
import subprocess
import unittest


BASE = Path(__file__).resolve().parents[1] / "handoff/R773"
DATA = json.loads((BASE / "outline.json").read_text(encoding="utf-8"))
PAGE = (BASE / "outline.html.in").read_text(encoding="utf-8")
EVIDENCE = os.getenv("R773_EVIDENCE")


class Outline(unittest.TestCase):
    def test_source_and_extent(self):
        layer = json.loads((BASE / "survey.json").read_text(encoding="utf-8"))["layers"][0]
        self.assertEqual(DATA["source"] + ".v1", "https://doi.org/" + layer["doi"])
        shp = next(f for f in layer["files"] if f["file"] == DATA["file"] == "SpeciesGeography.shp")
        self.assertEqual(DATA["sha256"], shp["sha256"])
        self.assertEqual((DATA["records"], DATA["nulls"], DATA["shared_frame"]), (1919, 8, 490))
        self.assertEqual(DATA["bounds"], [16.460, -34.842, 32.893, -22.132])
        self.assertEqual(DATA["latitude"], -26.5)
        expected = [(1048, 391, 445, 30.786), (1814, 99, 424, 32.113)]
        for row, values in zip(DATA["lines"], expected, strict=True):
            self.assertEqual(tuple(row[k] for k in ("number", "count", "vertices", "crossing")), values)
            ids, xs, ys = zip(*row["samples"])
            self.assertEqual(list(ids), sorted(set(ids)))
            self.assertEqual((ids[0], ids[-1]), (1, row["vertices"]))
            self.assertLess(len(ids), row["vertices"] // 4)
            self.assertEqual((xs[0], ys[0]), (xs[-1], ys[-1]))
            self.assertEqual([min(xs), min(ys), max(xs), max(ys)], DATA["bounds"])
            self.assertTrue(set(row["segment"]) <= set(ids))
        self.assertEqual(PAGE.count("__OUTLINE__"), 1)
        self.assertIn("不是时间序列", PAGE)
        self.assertIn('href="index.html#V055"', PAGE)

    @unittest.skipUnless(EVIDENCE, "设置 R773_EVIDENCE 复核原始 SHP 文件")
    def test_original_coordinates(self):
        raw = (Path(EVIDENCE) / "main" / DATA["file"]).read_bytes()
        self.assertEqual(sha256(raw).hexdigest(), DATA["sha256"])
        records, offset = [], 100
        while offset < len(raw):
            number, length = struct.unpack_from(">2I", raw, offset)
            self.assertEqual(number, len(records) + 1)
            start = offset + 8
            offset = start + length * 2
            records.append(raw[start:offset])
        self.assertEqual((offset, len(records)), (len(raw), DATA["records"]))
        self.assertEqual(records.count(bytes(4)), DATA["nulls"])
        shapes = [records[line["number"] - 1] for line in DATA["lines"]]
        self.assertEqual(shapes[0][4:36], shapes[1][4:36])
        self.assertNotEqual(*shapes)
        self.assertEqual(sum(r[4:36] == shapes[0][4:36] for r in records), DATA["shared_frame"])
        for r, line in zip(shapes, DATA["lines"]):
            self.assertEqual(records.count(r), line["count"])
            self.assertEqual(struct.unpack_from("<I", r)[0], 5)
            self.assertEqual(struct.unpack_from("<3I", r, 36), (1, line["vertices"], 0))
            self.assertEqual([round(v, 3) for v in struct.unpack_from("<4d", r, 4)], DATA["bounds"])
            points = list(struct.iter_unpack("<2d", r[48:]))
            self.assertEqual(len(points), line["vertices"])
            for j, x, y in line["samples"]:
                self.assertEqual([round(v, 3) for v in points[j - 1]], [x, y])
            west, south, east, north = DATA["focus"]
            for x, y in points[397:-19]:
                self.assertTrue(west < x < east and south < y < north)
            lat = DATA["latitude"]
            crossings = [(x + (u - x) * (lat - y) / (v - y), k)
                         for k, ((x, y), (u, v)) in enumerate(zip(points, points[1:]), 1)
                         if min(y, v) < lat < max(y, v)]
            lon, k = max(crossings)
            self.assertEqual([k, k + 1], line["segment"])
            self.assertEqual(round(lon, 3), line["crossing"])
        a, b = (list(struct.iter_unpack("<2d", r[48:])) for r in shapes)
        self.assertEqual(a[:397], b[:397])
        self.assertEqual(a[-19:], b[-19:])
        self.assertFalse(set(a[397:-19]) & set(b[397:-19]))

    @unittest.skipUnless(shutil.which("node") and os.getenv("NODE_PATH"), "可设 NODE_PATH 运行 jsdom")
    def test_controls(self):
        script = r"""
const assert=require('node:assert/strict'), {JSDOM}=require('jsdom');
const dom=new JSDOM(require('node:fs').readFileSync(0,'utf8'),{runScripts:'dangerously'});
const doc=dom.window.document, all=s=>[...doc.querySelectorAll(s)];
function check(view, ids) {
  doc.querySelector('[data-view="'+view+'"]').click();
  assert.deepEqual(all('[aria-pressed=true]').map(x=>x.dataset.view),[view]);
  assert.deepEqual(all('path[data-record]').map(x=>+x.dataset.record),ids);
  assert(!doc.querySelector('svg').innerHTML.match(/NaN|undefined|Infinity/));
}
assert.equal(all('path[data-record]').length,2);
check('a',[1048]);check('b',[1814]);check('detail',[1048,1814]);
assert.deepEqual(all('circle').map(x=>x.getAttribute('cy')).length,2);
assert.equal(all('circle')[0].getAttribute('cy'),all('circle')[1].getAttribute('cy'));
assert.equal(new Set(all('circle').map(x=>x.getAttribute('cx'))).size,2);
const toggle=doc.querySelector('#box');
toggle.click();assert.equal(all('#bounds').length,0);
check('both',[1048,1814]);assert.equal(all('circle').length,0);
toggle.click();assert.equal(all('#bounds').length,1);
let prints=0;dom.window.print=()=>prints++;doc.querySelector('#print').click();
assert.equal(prints,1);dom.window.close();
"""
        subprocess.run(["node", "-e", script], check=True, input=PAGE.replace(
            "__OUTLINE__", json.dumps(DATA)), text=True, timeout=20)


if __name__ == "__main__":
    unittest.main()
