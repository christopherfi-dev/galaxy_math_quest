"""Make the two temporary room pictures: the inside of the ship and the place behind the wall.

    python3 -B paint.py ART_FOLDER

ART_FOLDER holds the station's room pictures (H1, H2, G3, Steam_pipe) as webp files. Both pictures are drawn over them, so the light,
floor and lines match the station. They wait for painted ones.
"""
import base64
import io
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ART, OUT = Path(sys.argv[1]), Path(__file__).resolve().parent / "pictures"
W, H = 2000, 1125


def art(name):
    return Image.open(ART / (name + ".webp")).convert("RGB")


def uri(im):
    b = io.BytesIO()
    im.save(b, "PNG")
    return "data:image/png;base64," + base64.b64encode(b.getvalue()).decode()


def cabin_base():
    """The Observatory's left doorway and floor, with the Launch Bay's plain right wall. The station's blue trim turns ship orange."""
    im = art("H1")
    right = art("H2").crop((1500, 0, W, H))
    im.paste(right, (1500, 0))
    a = np.asarray(im).astype(float) / 255
    mx, mn = a.max(2), a.min(2)
    d = mx - mn
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    hue = np.where(d == 0, 0, np.where(mx == r, (g - b) / np.where(d == 0, 1, d) % 6, np.where(mx == g, (b - r) / np.where(d == 0, 1, d) + 2, (r - g) / np.where(d == 0, 1, d) + 4))) * 60
    sat = np.where(mx == 0, 0, d / np.where(mx == 0, 1, mx))
    blue = np.clip((sat - .34) / .14, 0, 1) * ((hue > 195) & (hue < 235))
    lum = (.3 * r + .59 * g + .11 * b)[..., None]
    orange = np.clip(lum * np.array([1.95, 1.0, .55]) + np.array([.06, .02, .01]), 0, 1)
    a = a * (1 - blue[..., None]) + orange * blue[..., None]
    a *= np.array([1.02, .99, .93])
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8"))


def wall_base():
    im = art("G3")
    im.paste(im.crop((0, 0, 452, 960)).transpose(Image.FLIP_LEFT_RIGHT), (1548, 0))
    im.paste(art("J1").crop((770, 940, 1230, H)), (770, 940))
    a = np.asarray(im).astype(float) / 255
    lum = (a @ np.array([.3, .59, .11]))[..., None]
    a = lum * np.array([.50, .40, .34]) + a * .10
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8"))
    # Through the low door on the left: the Old Store, bent to the slope of the wall.
    quad = ((126, 402), (352, 316), (372, 640), (148, 868))
    seen = art("G3").crop((470, 90, 1290, 760))
    w, h = seen.size
    rows, want = [], []
    for (x, y), (u, v) in zip(quad, ((0, 0), (w, 0), (w, h), (0, h))):
        rows += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        want += [u, v]
    bent = seen.transform((W, H), Image.PERSPECTIVE, np.linalg.solve(np.array(rows, float), np.array(want, float)), Image.BICUBIC)
    mask = Image.new("L", (W, H))
    ImageDraw.Draw(mask).polygon(quad, fill=255)
    im.paste(bent, (0, 0), mask)
    return im


INK = "#1d2c44"
CABIN = f"""
<defs>
 <linearGradient id="cream" x2="0" y2="1"><stop stop-color="#f6edd9"/><stop offset="1" stop-color="#d9cbb0"/></linearGradient>
 <linearGradient id="desk" x2="0" y2="1"><stop stop-color="#5d7189"/><stop offset=".25" stop-color="#41546c"/><stop offset="1" stop-color="#24344b"/></linearGradient>
 <linearGradient id="top" x2="0" y2="1"><stop stop-color="#c9d5df"/><stop offset="1" stop-color="#8ba0b3"/></linearGradient>
 <linearGradient id="or" x2="0" y2="1"><stop stop-color="#e98345"/><stop offset="1" stop-color="#b4502a"/></linearGradient>
</defs>
<!-- the old wall and window go. A curved cabin wall comes instead -->
<path d="M452 0H1550V398L1512 400H488L452 398Z" fill="url(#cream)"/>
<path d="M452 0H1550V46H452Z" fill="#c0643a" stroke="{INK}" stroke-width="5"/><path d="M470 23H1530" stroke="#ffe7a8" stroke-width="13" stroke-linecap="round"/>
<path d="M452 398V46M1550 398V46" stroke="{INK}" stroke-width="5"/>
<g stroke="#a99b82" stroke-width="3" fill="none"><path d="M452 380H620M1380 380H1550"/></g>
<g fill="#8d816b">{''.join(f'<circle cx="{x}" cy="{y}" r="4"/>' for x in (470, 600, 1400, 1532) for y in (64, 364))}</g>
<!-- the desk under the windscreen -->
<path d="M620 420H1380L1408 556H592Z" fill="#0b1828" opacity=".32" transform="translate(0 14)"/>
<path d="M676 392H1324L1372 470H628Z" fill="url(#top)" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
<path d="M628 470H1372V538Q1372 550 1358 550H642Q628 550 628 538Z" fill="url(#desk)" stroke="{INK}" stroke-width="5"/>
<path d="M628 486H1372" stroke="url(#or)" stroke-width="12"/>
<g stroke="{INK}" stroke-width="4">
 <path d="M700 404H816L802 456H672Z" fill="#132a44"/><path d="M1184 404H1300L1328 456H1198Z" fill="#132a44"/>
 <path d="M842 404H1158L1170 456H830Z" fill="#5a6c80"/>
 {''.join(f'<ellipse cx="{x}" cy="430" rx="13" ry="9" fill="{c}"/>' for x, c in ((862, '#f2c14e'), (900, '#7fd6c3'), (938, '#e4e9ee'), (1062, '#e4e9ee'), (1100, '#7fd6c3'), (1138, '#f2c14e')))}
 <ellipse cx="1000" cy="428" rx="32" ry="19" fill="#ffd35e"/><ellipse cx="1000" cy="422" rx="25" ry="14" fill="#d7362f"/>
 {''.join(f'<rect x="{x}" y="505" width="50" height="26" rx="5" fill="#16263a"/>' for x in (660, 726, 1224, 1290))}
</g>
<path d="M706 438L738 418L766 436L794 416" stroke="#7fd6c3" stroke-width="4" fill="none"/><circle cx="1246" cy="430" r="15" fill="none" stroke="#7fd6c3" stroke-width="4"/><path d="M1246 430L1258 420" stroke="#7fd6c3" stroke-width="4"/>
<!-- two little shelves for treasures -->
<g stroke="{INK}" stroke-width="4" stroke-linejoin="round">{''.join(f'<path d="M1408 {y}H1540L1550 {y + 16}H1398Z" fill="#c98a52"/><path d="M1398 {y + 16}H1550V{y + 28}H1398Z" fill="#8a5a34"/><path d="M1418 {y + 28}V{y + 46}L1436 {y + 28}ZM1530 {y + 28}V{y + 46}L1512 {y + 28}Z" fill="#8ba0b3"/>' for y in (196, 336))}</g>
"""

STUD = "".join(
    f'<path d="M{x} 0V{h}" stroke="#2c1c12" stroke-width="58"/><path d="M{x} 0V{h}" stroke="#8a5f3a" stroke-width="48"/><path d="M{x - 14} 0V{h}M{x + 9} 0V{h}" stroke="#6d4829" stroke-width="4"/><path d="M{x + 21} 0V{h}" stroke="#a87a4e" stroke-width="5"/>'
    for x, h in ((520, 440), (800, 440), (1180, 440), (1480, 440)))
WALL = f"""
<defs><radialGradient id="glow"><stop stop-color="#ffe9b0" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<linearGradient id="boards" x2="0" y2="1"><stop stop-color="#5b3c25"/><stop offset="1" stop-color="#3f2a1b"/></linearGradient>
<radialGradient id="edge" cx=".5" cy=".55" r=".75"><stop offset=".45" stop-color="#0b0705" stop-opacity="0"/><stop offset="1" stop-color="#0b0705" stop-opacity=".78"/></radialGradient></defs>
<path d="M452 0H1548V446H452Z" fill="url(#boards)"/>
<g stroke="#2a1a10" stroke-width="5">{''.join(f'<path d="M452 {y}H1548"/>' for y in (74, 148, 222, 296, 370))}<path d="M640 0V74M960 74V148M700 148V222M1340 148V222M1050 222V296M600 296V370M1300 296V370" stroke-width="4"/></g>
{STUD}
<path d="M452 440H1548" stroke="#1c120b" stroke-width="22"/><path d="M452 434H1548" stroke="#7a5233" stroke-width="10"/>
<g fill="none" stroke-linecap="round"><path d="M452 58H1548" stroke="#25160d" stroke-width="34"/><path d="M452 58H1548" stroke="#b06a3c" stroke-width="24"/><path d="M452 51H1548" stroke="#e0a06a" stroke-width="5"/>
 <path d="M1360 58V0" stroke="#25160d" stroke-width="34"/><path d="M1360 58V0" stroke="#b06a3c" stroke-width="24"/></g>
{''.join(f'<rect x="{x}" y="38" width="26" height="40" rx="5" fill="#8a4d29" stroke="#25160d" stroke-width="4"/>' for x in (610, 1030, 1420))}
<!-- a string of little lights -->
<path d="M452 120Q560 176 660 118T860 118T1070 118T1290 118T1548 112" fill="none" stroke="#1c120b" stroke-width="5"/>
{''.join(f'<circle cx="{x}" cy="{y}" r="44" fill="url(#glow)" opacity=".7"/><circle cx="{x}" cy="{y}" r="10" fill="{c}" stroke="#2a1a10" stroke-width="3"/>' for x, y, c in ((540, 158, '#ffd873'), (640, 138, '#ff9d7a'), (745, 100, '#9fe3d0'), (860, 128, '#ffd873'), (965, 156, '#ff9d7a'), (1075, 126, '#ffd873'), (1180, 98, '#9fe3d0'), (1290, 128, '#ffd873'), (1410, 150, '#ff9d7a')))}
<!-- the low door to the Old Store, open, with the store's light coming in -->
<path d="M126 402L352 316L372 640L148 868Z" fill="none" stroke="#1c120b" stroke-width="28" stroke-linejoin="round"/><path d="M126 402L352 316L372 640L148 868Z" fill="none" stroke="#8a5f3a" stroke-width="17" stroke-linejoin="round"/>
<path d="M352 316L446 330L452 664L372 640Z" fill="#6d4829" stroke="#1c120b" stroke-width="7" stroke-linejoin="round"/><path d="M374 342L430 350L434 482L382 476ZM383 500L435 508L439 640L391 626Z" fill="#5a3a20" stroke="#38230f" stroke-width="4" stroke-linejoin="round"/><circle cx="434" cy="494" r="8" fill="#e0b060" stroke="#1c120b" stroke-width="3"/>
<path d="M148 868L372 640L640 700L420 930Z" fill="#dfe9f2" opacity=".15"/>
<path d="M808 1125H1192L1130 800H870Z" fill="#ffdf9d" opacity=".12"/>
<rect width="2000" height="1125" fill="url(#edge)"/>
"""


SHOOT = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:%d,height:%d}});await p.goto('file://'+process.argv[1]);await p.waitForTimeout(400);await p.screenshot({path:process.argv[2]});await b.close()})()" % (W, H)


def draw(base, extra, name):
    with tempfile.TemporaryDirectory() as tmp:
        page, shot = Path(tmp) / "page.html", Path(tmp) / "shot.png"
        page.write_text(f'<meta charset="utf-8"><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><image href="{uri(base)}" width="{W}" height="{H}"/>{extra}</svg>')
        subprocess.run(["node", "-e", SHOOT, str(page), str(shot)], check=True)
        im = Image.open(shot).convert("RGB")
    OUT.mkdir(exist_ok=True)
    im.save(OUT / (name + ".webp"), quality=84, method=6)
    print(name, (OUT / (name + ".webp")).stat().st_size)


draw(cabin_base(), CABIN, "Cabin")
draw(wall_base(), WALL, "Behind_wall")
