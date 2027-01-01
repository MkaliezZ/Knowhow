"""Rebuild the R880 desktop and offline reader extensions from the R879 edition."""
import argparse
import hashlib
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE.parent/'R879'
SOURCE = BASE/'Knowhow-R879.zip'
PIN = 'b2d121ef85ea5e214b5ce8b9b6ef5a662b40dfa6a6efcde37a0af1cc7581e3ec'
BUNDLE = HERE/'Knowhow-R880.zip'
UNITS = ('science','english','reasoning','topics')


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def page(source):
    original = source.read('index.html')
    def replace(old, new):
        nonlocal original
        assert original.count(old)==1, old[:64]
        original = original.replace(old,new)
    styles = b'\n'.join((HERE/(u+'.css')).read_bytes() for u in ('science','english'))
    scripts = b'\n'.join((HERE/(u+'.js')).read_bytes() for u in UNITS)
    assert b'</script' not in scripts.lower() and b'</style' not in styles.lower()
    old = (BASE/'chemistry.css').read_bytes()
    replace(old,old+b'\n'+styles)
    replace((BASE/'workshops.js').read_bytes(),scripts+b'\n'+(ROOT/'ui/workshops.js').read_bytes())
    replace((BASE/'study.js').read_bytes(),(ROOT/'ui/study.js').read_bytes())
    return original


def build(write,preview):
    def save(file,data):
        if write:
            file.write_bytes(data)
        assert file.read_bytes()==data, file
    assert digest(SOURCE)==PIN
    with ZipFile(SOURCE) as source:
        if preview:
            (preview/'index.html').write_bytes(page(source))
            (preview/'coach.py').write_bytes(source.read('coach.py'))
            return
        extra={'index.html':page(source),'核验/R880互动覆盖.csv':(HERE/'interaction-coverage.csv').read_bytes()}
        keys = source.namelist()+['核验/R880互动覆盖.csv']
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
    print('R880 verified',len(keys),'files,',BUNDLE.stat().st_size,'bytes')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    parser.add_argument('--preview',type=Path,help='Refresh index.html in a test copy of the extracted previous reader')
    args=parser.parse_args()
    build(args.write,args.preview)
