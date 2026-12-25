"""Verify the R724 workbook and its grade boundaries using only the standard library."""
from collections import Counter
from pathlib import Path
import runpy
import sys

HERE = Path(__file__).resolve().parent
BASE = HERE.parent / 'R723'
SHARED = runpy.run_path(str(BASE / 'verify.py'))
check, rows, unique = (SHARED[k] for k in ('check', 'rows', 'unique'))
PACK = HERE / 'Knowhow-R724-handoff.zip'


def check_updates(z, pages, tasks, refs):
    review = unique(rows(z, 'teacher/选练核对'), 1585)
    sources = unique(rows(z, 'teacher/同页参照'), 32)
    check(sources.keys() == {g for g, p in pages.items() if p[18] == '无义教条目'}, 'Extension sources')
    check(Counter(pages[g][3] for g in review) == {'英语': 1568, '数学': 17}, 'Subjects')
    assigned = set()
    for group, line in review.items():
        p = pages[group]
        check(p[15] == '是' and line[1:6] == [p[3], p[2], p[14], p[18], p[19]], group)
        check(line[6].strip() and line[7].strip(), group)
        if group not in sources:
            check(p[18] == '同条登记' and int(p[14]) <= 9 and not any(line[8:]), group)
            continue
        alt = pages[line[8]]
        assigned.add(alt[0])
        check(alt[1] == '适龄练习' and alt[2:4] == p[2:4] and group in alt[7] and not p[19], group)
        check(line[9:] == [alt[13], alt[19], alt[16], alt[17]] and alt[19] in refs, group)
        check(all(tasks[q][1].startswith('R724-') for q in alt[16:18]), group)
        src = sources[group]
        check(src[1] == p[10] and src[2] and src[3] and (all(src[4:]) or not any(src[4:])), group)
        if src[4]:
            check(1 <= int(src[5]) <= int(p[2]) and src[-1] != src[-2], group)
    check(assigned == {g for g, p in pages.items() if p[1] == '适龄练习'}, 'Assigned lessons')
    check(sum(bool(r[4]) for r in sources.values()) == 22, 'Same-page references')
    check(pages['M0045'][8] == '107' and pages['M0047'][8] == '169', 'Printed page numbers')


def verify(pack=PACK):
    SHARED['verify'](pack, BASE / 'Knowhow-R723-grades-1-9.zip', revision='R724', root=HERE,
                     bridges=12, direct=7540, references=494, extra_check=check_updates)


if __name__ == '__main__':
    verify(Path(sys.argv[1]) if len(sys.argv) > 1 else PACK)
