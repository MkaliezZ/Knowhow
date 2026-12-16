"""Render the two original classroom stories with PyMuPDF and ffmpeg."""
from pathlib import Path
from math import sin, pi
import re
import subprocess
import pymupdf

root = Path(__file__).resolve().parents[1] / 'content'
cards = (root / 'practice/english-prep-listen-story-cards.svg').read_text(encoding='utf8')
sprites = re.findall(r'<g transform="translate\([^)]+\)"(.*?)</g>', cards, re.S)
assert len(sprites) == 8


def ease(t, start, end):
    p = min(1, max(0, (t - start) / (end - start)))
    return p*p*(3-2*p)


def draw(index, x, y, scale=1, angle=0):
    return (f'<g transform="translate({x} {y}) rotate({angle}) scale({scale}) translate(-100 -120)" '
            f'stroke="#302b32" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"'
            f'{sprites[index]}</g>')


def frame(cat, t):
    bg = '#f8edda' if cat else ('#e1eff9' if t < 6.6 else '#fff1d5')
    s = f'<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540"><rect width="960" height="540" fill="{bg}"/>'
    s += '<circle cx="814" cy="88" r="45" fill="#f6c763"/><path d="M0 350 Q450 300 960 350 V540H0Z" fill="#b0d5cb"/>'
    if cat:
        roll = ease(t, 1.93, 3.52)
        walk = ease(t, 3.65, 4.88)
        seek = ease(t, 7.35, 8.72)
        x = 133 + 275*walk + 213*seek
        s += draw(2, 782, 280, 1.82)
        s += draw(3, 273+501*roll, 416, .49, 915*roll)
        s += draw(0, x, 304-80*walk+116*seek-abs(sin(4*pi*(walk+seek)))*17,
                  1.28, 13*walk+12*seek+(sin(t*15)*6 if 5.96<t<6.68 else 0))
        s += draw(1, 430, 357, 1.45)
        if t > 9.4:
            s += '<path d="M815 382l14 -17 M824 402l23 -3 M821 425l15 12" stroke="#bd5727" stroke-width="6"/>'
    else:
        give = ease(t, 4.91, 6.55)
        s += draw(4, 217+(4*sin(35*t) if t<5.9 else 0), 312, 1.75)
        s += draw(5, 765, 296-10*sin(pi*give), 1.68)
        s += draw(7, 618, 350, 1.03)
        s += draw(6, 452-182*give, 354-9*give-113*sin(pi*give), 1.06-.21*give, -15*sin(pi*give))
        if t>7.38:
            s += '<path fill="#cf5742" d="M334 190 C275 149 327 128 334 153 C352 125 384 155 334 190Z"/>'
    with pymupdf.open(stream=(s+'</svg>').encode(), filetype='svg') as doc:
        return doc[0].get_pixmap(alpha=False).samples


if __name__ == '__main__':
    for slug, frames in [('cat-ball', 255), ('duck-scarf', 222)]:
        audio = root / f'audio/english-prep-listen-{slug}.wav'
        video = root / f'practice/english-prep-{slug}.mp4'
        cmd = ['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
               '-s', '960x540', '-r', '24', '-i', '-', '-i', str(audio), '-c:v', 'libx264',
               '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-movflags', '+faststart', str(video)]
        with subprocess.Popen(cmd, stdin=subprocess.PIPE) as proc:
            for i in range(frames):
                proc.stdin.write(frame(slug == 'cat-ball', i/24))
        if proc.returncode:
            raise SystemExit(proc.returncode)
