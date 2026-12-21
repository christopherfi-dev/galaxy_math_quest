"""Reuse the pinned game's Lucky Draw in the station and the isolated lesson.

The client is already verified by mechanics.preview.source. The art, four cards,
spin, flip, burst and gold flash are identical to the KIS 07 release. The host
owns the saved choice, the result controls and the choice to resume quietly.
"""
from pathlib import Path

def extract(text,start,end):
    pos=text.index(start)
    return text[pos:text.index(end,pos)]

def show_parts(html):
    show=extract(html,'function pvShow(', '/* PV-END */')
    return {
        'cards':extract(show,'fx.style.cssText = ', '    <div id="pvcard"'),
        'timing':extract(show,'const cards = [...fx.querySelectorAll', '  const end = () =>'),
        'motion':extract(show,'    cards.forEach((c, k) => { let x, y, ry','    if (flipped && !shown'),
    }

def draw_script(html):
    template=Path(__file__).with_name('draw.js').read_text()
    for key,part in show_parts(html).items():
        marker='/*'+key+'*/'
        assert template.count(marker)==1
        template=template.replace(marker,part)
    return template
