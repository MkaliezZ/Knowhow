"""Compact waveform envelopes for local playback. No browser fetch or ASR."""
from array import array
import csv
from hashlib import sha256
import io
import json
from pathlib import Path
import sys
import wave
from zipfile import ZipFile

LEVELS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'
BINS = 192


def profile(src):
    with wave.open(io.BytesIO(src), 'rb') as f:
        assert (f.getsampwidth(), f.getnchannels(), f.getcomptype()) == (2, 1, 'NONE')
        rate, size = f.getframerate(), f.getnframes()
        samples = array('h', f.readframes(size))
    if sys.byteorder != 'little':
        samples.byteswap()
    assert len(samples) == size and size >= BINS
    bins = []
    for i in range(BINS):
        row = samples[i*size//BINS:(i+1)*size//BINS]
        bins.append(max(abs(min(row)), abs(max(row))))
    peak = max(bins)
    assert peak > 0
    # Square root compression keeps quiet sounds visible. Cuts only suggest
    # quiet places to pause, and do not claim word or sentence alignment.
    levels = ''.join(LEVELS[round(63*(v/peak)**.5)] for v in bins)
    seconds = size/rate
    gaps, last = [], None
    for i, v in enumerate([*bins, peak]):
        if v < peak*.028:
            if last is None:
                last = i
        elif last is not None:
            if last and i < BINS and (i-last)*seconds/BINS >= .2:
                gaps.append((i-last, (i+last)//2))
            last = None
    cuts = [0, BINS]
    for _, k in sorted(gaps, reverse=True):
        if min(abs(k-b) for b in cuts)*seconds/BINS >= .65:
            cuts.append(k)
        if len(cuts) >= 6:
            break
    return [round(seconds*1000), levels, sorted(cuts)[1:-1]]


def script(root, source):
    if not isinstance(source, ZipFile):
        with ZipFile(source) as z:
            return script(root, z)
    folder = Path(root)/'content'/'audio'
    with (folder/'english-listening-notes.csv').open(encoding='utf-8-sig', newline='') as f:
        tones = {r['文件'] for r in csv.DictReader(f) if r['依据'] == '非语音提示音'}
    with io.TextIOWrapper(source.open('核验/R833录音.csv'), encoding='utf-8-sig', newline='') as f:
        refs = {r['离线文件']: r for r in csv.DictReader(f)}
    bank = {}
    for path in sorted(source.namelist()):
        if not path.startswith('audio/english-'):
            continue
        member = path[6:]
        key = str(Path(member).with_suffix('.wav'))
        original, packed = (folder/key).read_bytes(), source.read(path)
        if key == member:
            assert original == packed, key
        else:
            ref = refs[member]
            assert ref['原录音'] == key and sha256(original).hexdigest() == ref['原录音 SHA-256'], key
            assert sha256(packed).hexdigest() == ref['离线 SHA-256'], member
        assert key not in bank, key
        bank[key] = profile(original) + [int(key in tones)]
    assert bank
    return ('const listeningPeaks='+json.dumps(bank, separators=(',', ':'))+';\n').encode()
