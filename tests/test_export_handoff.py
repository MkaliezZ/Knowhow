import csv
import io
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

from export_handoff import TABLES, build


class HandoffExport(unittest.TestCase):
    def setUp(self):
        temporary = TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.directory = Path(temporary.name)
        self.output = self.directory / 'result.zip'
        self.graph = self.directory / 'graph.zip'
        self.practice = self.directory / 'practice.zip'
        self.pages = self.directory / 'pages.json'
        for name in ['README.md', 'verify.py']:
            (self.directory / name).write_text('test')
        self.pages.write_text(json.dumps([{'topic': 't', 'questions': ['b', 'a']}] * 2))
        with ZipFile(self.graph, 'w') as graph:
            for name in TABLES:
                graph.writestr(name, 'test')
        with ZipFile(self.practice, 'w') as bank:
            bank.writestr('student/数学.csv', '题号,知识点编号,配图,录音\na,t,f.svg,\nb,t,f.svg,b.wav\nc,t,,c.wav\n')
            bank.writestr('teacher/数学.csv', '题号,知识点编号,解析\na,t,A\nb,t,B\nc,t,C\n')
            for name in ('f.svg', 'b.wav', 'c.wav'):
                bank.writestr('student/' + name, name)

    def export(self):
        build(self.directory, self.graph, self.practice, self.output)

    def test_order_deduplication_media_and_rebuild(self):
        self.export()
        data = self.output.read_bytes()
        with ZipFile(self.output) as bundle:
            for side in ('student', 'teacher'):
                text = bundle.read(side + '/数学.csv').decode('utf-8-sig')
                self.assertEqual([r[0] for r in csv.reader(io.StringIO(text))], ['题号', 'b', 'a'])
            self.assertEqual(bundle.namelist().count('student/f.svg'), 1)
            self.assertEqual(bundle.read('student/b.wav'), b'b.wav')
            self.assertNotIn('student/c.wav', bundle.namelist())
        with self.assertRaises(FileExistsError):
            self.export()
        self.assertEqual(self.output.read_bytes(), data)
        self.output.unlink()
        self.export()
        self.assertEqual(self.output.read_bytes(), data)

    def test_mismatched_or_missing_questions_leave_no_bundle(self):
        for topic, ids in [('other', ['a']), ('t', ['missing'])]:
            self.pages.write_text(json.dumps([{'topic': topic, 'questions': ids}]))
            with self.assertRaises(ValueError):
                self.export()
            self.assertFalse(self.output.exists())
