"""Build the offline nine-subject question bank from the same sources as the graph."""
import argparse
import csv
import hashlib
import io
import json
import os
from pathlib import Path
import tempfile
import re
import wave
from xml.etree import ElementTree as ET
import zipfile
from core_prompt_check import check_choice_key, check_templates, check_text_key

SUBJECTS = '语文 数学 英语 物理 化学 生物 历史 地理 道德与法治'.split()
TYPES = {'choice': '单选', 'number': '数值', 'text': '短答'}
SHEET = ['题号', '知识点编号', '主年级', '题型', '任务', '限教材选练', '题干',
         'A', 'B', 'C', 'D', '单位', '图注', '配图', '录音', '我的答案']
KEY = ['题号', '知识点编号', '知识点', '正确选项', '参考答案', '单位', '绝对误差上限',
       '区分大小写', '提示', '解析']


def safe(value):
    if isinstance(value, str) and value.lstrip().startswith(('=', '+', '@', '-')):
        return "'" + value
    return value


def figure_svg(fig):
    # Match drawFigure in ui/app.js. Labels use the baseline of the supplied point.
    w, h = fig['width'], fig['height']
    root = ET.Element('svg', xmlns='http://www.w3.org/2000/svg', width=str(w),
                      height=str(h), viewBox=f'0 0 {w} {h}')
    ET.SubElement(root, 'title').text = fig['caption']
    ET.SubElement(root, 'rect', width='100%', height='100%', fill='white')
    for m in fig['marks']:
        kind = m['type']
        if kind in ('line', 'rectangle'):
            x, y = m['from']
            u, v = m['to']
            style = {'stroke': '#004e61', 'stroke-width': '2', 'fill': 'none'}
            if kind == 'line':
                ET.SubElement(root, 'line', x1=str(x), y1=str(y), x2=str(u), y2=str(v), **style)
            else:
                ET.SubElement(root, 'rect', x=str(min(x, u)), y=str(min(y, v)),
                              width=str(abs(x-u)), height=str(abs(y-v)), **style)
        elif kind == 'dot':
            ET.SubElement(root, 'circle', cx=str(m['at'][0]), cy=str(m['at'][1]),
                          r='4', fill='#19252b')
        elif kind == 'label':
            ET.SubElement(root, 'text', x=str(m['at'][0]), y=str(m['at'][1]), fill='#19252b',
                          **{'font-size': '15', 'font-family': 'sans-serif',
                             'xml:space': 'preserve'}).text = m['text']
        else:
            raise ValueError(kind)
    return ET.tostring(root, encoding='utf-8')


def answer(item):
    kind = item['type']
    if kind == 'choice':
        opts, index = item['options'], item['correct']
        if not 0 <= index < len(opts) <= 4 or len(opts) < 2:
            raise ValueError(item['id'])
        return ['ABCD'[index], opts[index], '', '', '']
    if kind == 'number':
        return ['', item['value'], item['unit'], item['tolerance'], '']
    if kind == 'text' and item['accepted']:
        return ['', json.dumps(item['accepted'], ensure_ascii=False), '', '',
                '是' if item.get('case_sensitive') else '否']
    raise ValueError(item['id'])


def listening_scripts(content):
    scripts = {}
    for line in (content / 'audio/AUDIO-SOURCES.md').read_text('utf-8').splitlines():
        if line.startswith('| ') and '.wav' in line:
            _, source, text, _ = line.split('|')
        elif line.startswith('- ') and 'english-' in line and '.wav' in line:
            match = re.match(r'^- (\S+\.wav[)\x60])\s+(?:— )?(.+)$', line)
            if not match:
                raise ValueError(line)
            source, text = match.groups()
        else:
            continue
        names = set(re.findall(r'[\w.-]+\.wav', source))
        if len(names) != 1 or not text.strip():
            raise ValueError(line)
        name, = names
        if name in scripts and scripts[name] != text.strip():
            raise ValueError(f'Conflicting scripts: {name}')
        scripts[name] = text.strip()
    return scripts


def listening_index(archive, content, questions, topics, recordings):
    scripts = listening_scripts(content)
    notes = {}
    with (content / 'audio/english-listening-notes.csv').open(encoding='utf-8') as f:
        for name, digest, basis, text in list(csv.reader(f))[1:]:
            if (name not in recordings or name in notes or name in scripts or not text.strip()
                    or basis not in {'非语音提示音', '录音转写稿'}
                    or hashlib.sha256((content / 'audio' / name).read_bytes()).hexdigest() != digest):
                raise ValueError(f'Invalid or outdated listening note: {name}')
            notes[name] = basis, text
    used_notes = set()
    durations = {}
    rows = [['题号', '主年级', '知识点编号', '知识点', '任务', '录音路径（相对教师目录）',
             '时长（秒）', '文本依据', '原文、转写稿或声音说明', '题目解析']]
    for item in questions:
        name = item.get('audio')
        if not name:
            continue
        if name not in durations:
            with wave.open(str(content / 'audio' / name), 'rb') as wav:
                frames = wav.getnframes()
                pcm = wav.readframes(frames)
                if (wav.getnchannels() != 1 or wav.getsampwidth() != 2
                        or len(pcm) != 2 * frames or not pcm.strip(b'\0')):
                    raise ValueError(f'Invalid listening audio: {name}')
                durations[name] = round(frames / wav.getframerate(), 3)
        feedback = item['feedback']
        if name in scripts:
            basis, text = '录音来源文档', scripts[name]
        elif '录音原文：' in feedback:
            basis, text = '题目所附原文', feedback.split('录音原文：', 1)[1].strip()
        elif match := re.fullmatch(r'english-primary-fltrp3-upper-letter-([a-z])-(basic|transfer)\.wav', name):
            basis, text = '解析所列字母顺序', match[1].upper()
            if match[2] == 'transfer':
                second = re.search(r'第二个名称是 ([A-Z])。', feedback)
                if not second or item['options'][item['correct']] != f'{text} then {second[1]}':
                    raise ValueError(name)
                text += ' / ' + second[1]
            elif f'字母 {text} 的名称' not in feedback:
                raise ValueError(name)
        else:
            basis, text = notes[name]
            used_notes.add(name)
        key = item['topic']
        _, grade, title = topics[key]
        rows.append([item['id'], grade, key, title, '迁移' if item.get('transfer') else '基础',
                     '../student/' + recordings[name], durations[name], basis, text, feedback])
    if used_notes != notes.keys():
        raise ValueError('Unused listening notes')
    table(archive, 'teacher/英语听力.csv', [rows[0], *sorted(rows[1:], key=lambda r: (r[1], r[2], r[0]))])


def question_rows(item, grade, title, image, audio):
    check_choice_key(item)
    key = item['topic']
    opts = item.get('options', [])
    caption = item['figure']['caption'] if image else ''
    task = [item['id'], key, grade, TYPES[item['type']],
            '迁移' if item.get('transfer') else '基础',
            '是' if item.get('textbook_only') else '否', item['prompt'],
            *opts, *([''] * (4-len(opts))), item.get('unit', ''),
            caption, image, audio, '']
    solution = [item['id'], key, title, *answer(item), item['hint'], item['feedback']]
    return task, solution


def table(archive, path, rows):
    buf = io.StringIO(newline='')
    writer = csv.writer(buf)
    for row in rows:
        cells = [safe(cell) for cell in row]
        if any(len(str(cell).encode('utf-16-le')) > 65534 for cell in cells):
            raise ValueError(f'Oversized spreadsheet field in {row[0]}')
        writer.writerow(cells)
    archive.writestr(path, buf.getvalue().encode('utf-8-sig'))


def build(content, path):
    files = [content / 'curriculum.json', *sorted((content / 'subjects').glob('*.json'))]
    topics = {}
    for file in files:
        for item in json.loads(file.read_bytes()).get('topics', []):
            if item['subject'] in SUBJECTS:
                if item['id'] in topics:
                    raise ValueError(item['id'])
                topics[item['id']] = (item['subject'], item['grade'], item['title'])
    by_subject = {s: [] for s in SUBJECTS}
    seen, covered = set(), set()
    for file in files:
        for item in json.loads(file.read_bytes()).get('questions', []):
            key = item['topic']
            if key not in topics or item.get('preview'):
                continue
            check_text_key(item)
            if item['id'] in seen or not item['feedback'].strip():
                raise ValueError(item['id'])
            seen.add(item['id'])
            covered.add(key)
            by_subject[topics[key][0]].append(item)
    if covered != topics.keys():
        raise ValueError('Topics without diagnostic questions')
    check_templates((q['topic'], q['id'], q['prompt'])
                    for group in by_subject.values() for q in group)
    recordings = {}
    figures = 0
    with zipfile.ZipFile(path, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=3) as archive:
        summary = [['学科', '知识点', '题数', '单选', '数值', '短答', '配图题', '录音题']]
        for subject, questions in by_subject.items():
            student, teacher = [SHEET], [KEY]
            for item in sorted(questions, key=lambda q: (topics[q['topic']][1], q['topic'],
                                                         q.get('transfer', False), q['id'])):
                key = item['topic']
                _, grade, title = topics[key]
                audio = image = ''
                if item.get('audio'):
                    name = item['audio']
                    if Path(name).name != name or not name.endswith('.wav'):
                        raise ValueError(name)
                    if name not in recordings:
                        recordings[name] = f'audio/{len(recordings)+1:05}.wav'
                        archive.write(content / 'audio' / name, 'student/' + recordings[name])
                    audio = recordings[name]
                if item.get('figure'):
                    figures += 1
                    image = f'figures/{figures:05}.svg'
                    archive.writestr('student/' + image, figure_svg(item['figure']))
                task, solution = question_rows(item, grade, title, image, audio)
                student.append(task)
                teacher.append(solution)
            table(archive, f'student/{subject}.csv', student)
            table(archive, f'teacher/{subject}.csv', teacher)
            summary.append([subject, len({q['topic'] for q in questions}), len(questions),
                            *(sum(q['type'] == k for q in questions) for k in TYPES),
                            sum(bool(q.get('figure')) for q in questions),
                            sum(bool(q.get('audio')) for q in questions)])
        listening_index(archive, content, by_subject['英语'], topics, recordings)
        table(archive, 'summary.csv', summary)
        archive.writestr('README.txt', (
            '请先解压。teacher/英语听力.csv 按题列录音和时长，文本依据区分来源文档、题附原文、字母顺序、录音转写稿和非语音提示音。转写稿由本地语音识别后校订，专名拼写以题目为先。解析不等同于原文。summary.csv 按学科统计，预览例题不计入。按文本导入 CSV，保留前导零、分数和日期写法。'
            '以公式符号开头的文字加英文单引号防止表格软件执行，阅读时略去。\n'
            '学生使用 student 文件夹。按主年级或九科图谱 topics.csv 的知识点编号筛选。'
            '按配图和录音列中的相对路径打开 SVG 和 WAV 文件。我的答案列留给学生填写。'
            '限教材选练列标记仅用于指定教材练习的题目。\n'
            '教师保留 teacher 文件夹，按题号查找提示和解析。单选列出字母与原文。'
            '数值题以绝对误差不超过表中上限为准。短答题的方括号列出可接受写法，另列大小写要求。'
            '题号用于关联资料，可能含知识点线索，正式测评前请另编序号。'
        ).encode('utf-8-sig'))
    with zipfile.ZipFile(path) as archive:
        bad = archive.testzip()
        if bad:
            raise ValueError(bad)
    print(len(topics), len(seen), figures, len(recordings))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('root', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(dir=args.output.parent) as directory:
        temp = Path(directory) / 'bank.zip'
        build(args.root / 'content', temp)
        os.replace(temp, args.output)
