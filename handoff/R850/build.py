"""Rebuild the R850 desktop and offline reader extensions from the R849 edition."""
import argparse
import hashlib
from pathlib import Path
from runpy import run_path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE.parent/'R849'
SOURCE = BASE/'Knowhow-R849.zip'
PIN = '1593e3779dcde645cc4d189f9678688e85fcba478665f8647d42eebc5d458d81'
BUNDLE = HERE/'Knowhow-R850.zip'
UNITS = ('listening','pictures','history','physics','particles')


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def page(source, peaks):
    original = source.read('index.html')
    def replace(old, new):
        nonlocal original
        assert original.count(old)==1, old[:64]
        original = original.replace(old,new)
    styles = b'\n'.join((HERE/(u+'.css')).read_bytes() for u in UNITS)
    scripts = peaks+b'\n'.join((HERE/(u+'.js')).read_bytes() for u in UNITS)
    assert b'</script' not in scripts.lower() and b'</style' not in styles.lower()
    old = (BASE/'workshops.css').read_bytes()
    replace(old,old+b'\n'+styles)
    replace((BASE/'workshops.js').read_bytes(),scripts+b'\n'+(ROOT/'ui/workshops.js').read_bytes())
    replace((BASE/'study.js').read_bytes(),(ROOT/'ui/study.js').read_bytes())
    return original


def build(write):
    def save(file,data):
        if write:
            file.write_bytes(data)
        assert file.read_bytes()==data, file
    assert digest(SOURCE)==PIN
    with ZipFile(SOURCE) as source:
        peaks=run_path(str(HERE/'listening.py'))['script'](ROOT,source)
        save(HERE/'peaks.js',peaks)
        extra={'index.html':page(source,peaks),'核验/R850互动覆盖.csv':(HERE/'interaction-coverage.csv').read_bytes()}
        keys = source.namelist()+['核验/R850互动覆盖.csv']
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
    print('R850 verified',len(keys),'files,',BUNDLE.stat().st_size,'bytes')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true')
    build(parser.parse_args().write)
