"""Rebuild the R859 desktop and offline reader extensions from the R858 edition."""
import argparse
import hashlib
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE.parent/'R858'
SOURCE = BASE/'Knowhow-R858.zip'
PIN = '18c395add457b74784f360198d8c90b3bc67537c2fc80a7b53d13775ec379159'
BUNDLE = HERE/'Knowhow-R859.zip'
UNITS = ('artsmore','algebra','timetable','learn')


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def correct_feedback(data, count):
    old = '第一式只含 x，整理后仍有 4x²；第二式有两个未知数，第三式平方项抵消。'.encode()
    assert data.count(old)==count
    return data.replace(old,(HERE/'quadratic.txt').read_bytes().strip())


def page(source):
    original = source.read('index.html')
    def replace(old, new):
        nonlocal original
        assert original.count(old)==1, old[:64]
        original = original.replace(old,new)
    styles = b'\n'.join((HERE/(u+'.css')).read_bytes() for u in ('artsmore','algebra','timetable'))
    scripts = b'\n'.join((HERE/(u+'.js')).read_bytes() for u in UNITS)
    assert b'</script' not in scripts.lower() and b'</style' not in styles.lower()
    old = (BASE/'mechanics.css').read_bytes()
    replace(old,old+b'\n'+styles)
    replace((BASE/'workshops.js').read_bytes(),scripts+b'\n'+(ROOT/'ui/workshops.js').read_bytes())
    replace((BASE/'study.js').read_bytes(),(ROOT/'ui/study.js').read_bytes())
    return correct_feedback(original,2)


def build(write,preview):
    def save(file,data):
        if write:
            file.write_bytes(data)
        assert file.read_bytes()==data, file
    assert digest(SOURCE)==PIN
    with ZipFile(SOURCE) as source:
        math = correct_feedback(source.read('study/math.js'),1)
        if preview:
            (preview/'study/math.js').write_bytes(math)
            (preview/'index.html').write_bytes(page(source))
            (preview/'coach.py').write_bytes(source.read('coach.py'))
            return
        extra={'study/math.js':math,'index.html':page(source),'核验/R859互动覆盖.csv':(HERE/'interaction-coverage.csv').read_bytes()}
        keys = source.namelist()+['核验/R859互动覆盖.csv']
        def body(key):
            return extra[key] if key in extra else source.read(key)
        if write:
            with ZipFile(BUNDLE,'w') as out:
                for key in keys:
                    out.writestr(ZipInfo(key,(2026,12,30,0,0,0)),body(key),compress_type=ZIP_DEFLATED,compresslevel=7)
        with ZipFile(BUNDLE) as final:
            assert final.namelist()==keys
            for key in keys:
                assert final.read(key)==body(key), key
    assert BUNDLE.stat().st_size<100*1024**2
    save(HERE/'SHA256SUMS.txt',f'{digest(BUNDLE)}  {BUNDLE.name}\n'.encode())
    print('R859 verified',len(keys),'files,',BUNDLE.stat().st_size,'bytes')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    parser.add_argument('--preview',type=Path,help='Refresh index.html in a test copy of the extracted previous reader')
    args=parser.parse_args()
    build(args.write,args.preview)
