"""Rebuild a compact handoff from the page manifest and the two full exports."""
import argparse
import csv
import io
import json
from pathlib import Path, PurePosixPath
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
TABLES = ('routes/five-four/placements.csv', 'routes/five-four/steps.csv',
          'routes/five-four/general-review.csv', 'review/smartedu.csv', 'review/textbooks.csv')


def put(out, name, data):
    # Fixed timestamps keep rebuilds independent of checkout and export times.
    entry = ZipInfo(name)
    entry.create_system = 3
    entry.external_attr = 0o100644 << 16
    out.writestr(entry, data, compress_type=ZIP_DEFLATED)


def select_rows(source, name, wanted):
    with source.open(name) as stream:
        reader = csv.reader(io.TextIOWrapper(stream, encoding='utf-8-sig', newline=''))
        header = next(reader)
        selected = {}
        for row in reader:
            if row[0] not in wanted:
                continue
            if row[0] in selected or row[1] != wanted[row[0]]:
                raise ValueError(f'{name}: duplicate or mismatched question {row[0]}')
            selected[row[0]] = row
    missing = wanted.keys() - selected.keys()
    if missing:
        raise ValueError(f'{name}: missing {sorted(missing)}')
    return header, [selected[q] for q in wanted]


def build(directory, graph, practice, output):
    wanted = {}
    for page in json.loads((directory / 'pages.json').read_bytes()):
        for question in page['questions']:
            if wanted.setdefault(question, page['topic']) != page['topic']:
                raise ValueError(f'Conflicting topics for {question}')
    if not wanted:
        raise ValueError('Empty page manifest')
    with output.open('xb') as stream:
        try:
            with ZipFile(graph) as core, ZipFile(practice) as bank, ZipFile(stream, 'w') as out:
                write_bundle(directory, core, bank, out, wanted)
        except BaseException:
            stream.close()
            output.unlink(missing_ok=True)
            raise


def write_bundle(directory, core, bank, out, wanted):
    for path in sorted(directory.glob('*.json')) + [
            directory / 'README.md', directory / 'verify.py', ROOT / 'LICENSE', ROOT / 'NOTICE.md']:
        put(out, path.name, path.read_bytes())
    for name in TABLES:
        put(out, name, core.read(name))
    # Resolve subject filenames from the student question tables.
    subjects = {}
    for name in bank.namelist():
        if not (name.startswith('student/') and name.endswith('.csv') and name.count('/') == 1):
            continue
        with bank.open(name) as stream:
            reader = csv.reader(io.TextIOWrapper(stream, encoding='utf-8-sig', newline=''))
            header = next(reader)
            if header[:2] != ['题号', '知识点编号']:
                continue
            for row in reader:
                if row[0] in wanted:
                    if row[0] in subjects:
                        raise ValueError(f'Duplicate student question {row[0]}')
                    subjects[row[0]] = PurePosixPath(name).name
    if subjects.keys() != wanted.keys():
        raise ValueError(f'Missing student questions: {sorted(wanted.keys() - subjects.keys())}')
    media = set()
    for subject in sorted(set(subjects.values())):
        subset = {q: topic for q, topic in wanted.items() if subjects[q] == subject}
        for side in ('student', 'teacher'):
            name = f'{side}/{subject}'
            header, rows = select_rows(bank, name, subset)
            buffer = io.StringIO(newline='')
            writer = csv.writer(buffer)
            writer.writerow(header)
            writer.writerows(rows)
            put(out, name, buffer.getvalue().encode('utf-8-sig'))
            if side == 'student':
                for column in ('配图', '录音'):
                    i = header.index(column)
                    media.update(row[i] for row in rows if row[i])
    for relative in sorted(media):
        path = PurePosixPath(relative)
        if path.is_absolute() or '..' in path.parts or '\\' in relative:
            raise ValueError(f'Invalid media path {relative}')
        name = 'student/' + relative
        put(out, name, bank.read(name))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ('directory', 'graph', 'practice', 'output'):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    build(args.directory, args.graph, args.practice, args.output)
