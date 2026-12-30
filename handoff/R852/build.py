"""Rebuild the R852 desktop and offline reader extensions from the R851 edition."""
import argparse
import hashlib
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE.parent/'R851'
SOURCE = BASE/'Knowhow-R851.zip'
PIN = '766fc800aa18afc2df45629d235ef9b7b88a8eca6f695fac63f0afbe4505bdb4'
BUNDLE = HERE/'Knowhow-R852.zip'
UNITS = ('forces','matter','sources','studio')


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def page(source):
    original = source.read('index.html')
    def replace(old, new):
        nonlocal original
        assert original.count(old)==1, old[:64]
        original = original.replace(old,new)
    styles = b'\n'.join((HERE/(u+'.css')).read_bytes() for u in UNITS)
    scripts = b'\n'.join((HERE/(u+'.js')).read_bytes() for u in (*UNITS,'nature','newpoints'))
    # Preserve the exact historical bytes before the R862 observation-window fix.
    scripts = scripts.replace(b"b(3,y0,100,55,'none',0,j===i?coral:", b"b(3,y0,100,55,'none',j===i?coral:")
    assert b'</script' not in scripts.lower() and b'</style' not in styles.lower()
    old = (BASE/'life.css').read_bytes()
    replace(old,old+b'\n'+styles)
    replace((BASE/'workshops.js').read_bytes(),scripts+b'\n'+(HERE/'workshops.js').read_bytes())
    replace((BASE/'study.js').read_bytes(),(HERE/'study.js').read_bytes())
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
            return
        extra={'index.html':page(source),'核验/R852互动覆盖.csv':(HERE/'interaction-coverage.csv').read_bytes()}
        keys = source.namelist()+['核验/R852互动覆盖.csv']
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
    print('R852 verified',len(keys),'files,',BUNDLE.stat().st_size,'bytes')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    parser.add_argument('--preview',type=Path,help='Refresh index.html in a test copy of the extracted previous reader')
    args=parser.parse_args()
    build(args.write,args.preview)
