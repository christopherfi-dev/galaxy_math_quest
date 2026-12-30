"""Make the temporary room pictures: the three rooms of the ship and the place behind the wall.

    python3 -B paint.py ART_FOLDER

ART_FOLDER holds the station's room pictures (H1, H2, G3, J1, Fridge_closed, Earth) as webp files. Everything is drawn over them, so the light,
floor and lines match the station. They wait for painted ones.

The ship's orange trim is saved as grey, with a mask beside it (Cabin_trim and so on). The game paints the grey in the child's own colour.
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


def ship_base(second_door):
    """The Observatory's left doorway and floor. On the right, the same doorway again or the Launch Bay's plain wall. The blue trim turns orange."""
    im = art("H1")
    if second_door:
        im.paste(im.crop((0, 0, 452, 960)).transpose(Image.FLIP_LEFT_RIGHT), (1548, 0))
    else:
        im.paste(art("H2").crop((1500, 0, W, H)), (1500, 0))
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


def bend(im, seen, quad, shape):
    """Put a flat picture inside a doorway that leans away."""
    w, h = seen.size
    rows, want = [], []
    for (x, y), (u, v) in zip(quad, ((0, 0), (w, 0), (w, h), (0, h))):
        rows += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        want += [u, v]
    bent = seen.transform((W, H), Image.PERSPECTIVE, np.linalg.solve(np.array(rows, float), np.array(want, float)), Image.BICUBIC)
    mask = Image.new("L", (W, H))
    ImageDraw.Draw(mask).polygon(shape, fill=255)
    im.paste(bent, (0, 0), mask)


def through(im, room, right):
    """The next room, seen through the left or right doorway."""
    seen = room.crop((430, 40, 1570, 900)) if not right else room.crop((430, 40, 1570, 900))
    quad = ((152, 382), (327, 271), (327, 590), (152, 807))
    shape = ((152, 807), (152, 427), (167, 373), (293, 293), (327, 590))
    if right:
        flip = lambda ps: tuple((W - x, y) for x, y in ps)
        a, b, c, d = flip(quad)
        quad, shape = (b, a, d, c), flip(shape)
    bend(im, seen, quad, shape)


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
    bend(im, art("G3").crop((470, 90, 1290, 760)), quad, quad)
    return im


INK = "#1d2c44"
SHELL = f"""
<defs><linearGradient id="cream" x2="0" y2="1"><stop stop-color="#f6edd9"/><stop offset="1" stop-color="#d9cbb0"/></linearGradient></defs>
<!-- the old wall and window go. A curved cabin wall comes instead -->
<path d="M452 0H1550V398L1512 400H488L452 398Z" fill="url(#cream)"/>
<path d="M452 0H1550V46H452Z" fill="#c0643a" stroke="{INK}" stroke-width="5"/><path d="M470 23H1530" stroke="#ffe7a8" stroke-width="13" stroke-linecap="round"/>
<path d="M452 398V46M1550 398V46" stroke="{INK}" stroke-width="5"/>
<g stroke="#a99b82" stroke-width="3" fill="none"><path d="M452 380H620M1380 380H1550"/></g>
<g fill="#8d816b">{''.join(f'<circle cx="{x}" cy="{y}" r="4"/>' for x in (470, 600, 1400, 1532) for y in (64, 364))}</g>
"""
CABIN = f"""
<defs>
 <linearGradient id="desk" x2="0" y2="1"><stop stop-color="#5d7189"/><stop offset=".25" stop-color="#41546c"/><stop offset="1" stop-color="#24344b"/></linearGradient>
 <linearGradient id="top" x2="0" y2="1"><stop stop-color="#c9d5df"/><stop offset="1" stop-color="#8ba0b3"/></linearGradient>
 <linearGradient id="or" x2="0" y2="1"><stop stop-color="#e98345"/><stop offset="1" stop-color="#b4502a"/></linearGradient>
</defs>
{SHELL}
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

def porthole(x, y, r):
    """A round window with the Earth outside."""
    earth = art("Earth")
    side = min(earth.size)
    seen = uri(earth.crop(((earth.width - side) // 2, 0, (earth.width + side) // 2, side)).resize((r * 2, r * 2)))
    return (f'<clipPath id="p{x}"><circle cx="{x}" cy="{y}" r="{r}"/></clipPath><circle cx="{x}" cy="{y}" r="{r + 24}" fill="#c4d0d9" stroke="{INK}" stroke-width="5"/>'
            f'<image href="{seen}" x="{x - r}" y="{y - r}" width="{r * 2}" height="{r * 2}" clip-path="url(#p{x})"/><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{INK}" stroke-width="5"/>'
            f'<path d="M{x - r * .6} {y - r * .2}A{r * .7} {r * .7} 0 0 1 {x} {y - r * .7}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>'
            + "".join(f'<circle cx="{x + (r + 12) * np.cos(a):.0f}" cy="{y + (r + 12) * np.sin(a):.0f}" r="4" fill="#6d8096"/>' for a in np.arange(0, 6.28, 6.28 / 8)))


# The kitchen. The tiles, the snack on the board and the child's mug are drawn by the game.
def kitchen():
    jar = lambda x, c, top: f'<path d="M{x} 128H{x + 46}V178Q{x + 46} 186 {x + 38} 186H{x + 8}Q{x} 186 {x} 178Z" fill="{c}" stroke="{INK}" stroke-width="4"/><path d="M{x - 3} 114H{x + 49}V130H{x - 3}Z" fill="{top}" stroke="{INK}" stroke-width="4"/><path d="M{x + 9} 138V172" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>'
    return f"""{SHELL}
<defs><linearGradient id="front" x2="0" y2="1"><stop stop-color="#eef2f4"/><stop offset="1" stop-color="#b9c6cf"/></linearGradient><linearGradient id="wood" x2="0" y2="1"><stop stop-color="#d79a5f"/><stop offset="1" stop-color="#a96c3d"/></linearGradient></defs>
{porthole(590, 206, 82)}
<path d="M744 186H1296L1306 202H734Z" fill="#c98a52" stroke="{INK}" stroke-width="4"/><path d="M734 202H1306V214H734Z" fill="#8a5a34" stroke="{INK}" stroke-width="4"/>
{''.join(jar(x, c, k) for x, c, k in ((770, '#d9534a', '#f3e2b8'), (836, '#f2c84b', '#7fa7c4'), (902, '#8cc06a', '#f3e2b8'), (1092, '#8f62d6', '#f3e2b8'), (1158, '#f6f0e0', '#d9534a'), (1224, '#e98db6', '#7fa7c4')))}
<path d="M722 392H1318L1342 452H698Z" fill="url(#wood)" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
<path d="M698 452H1342V578H698Z" fill="url(#front)" stroke="{INK}" stroke-width="5"/><path d="M698 466H1342" stroke="#e98345" stroke-width="10"/>
<path d="M698 578H1342V596H698Z" fill="#3b4a5e" stroke="{INK}" stroke-width="4"/>
{''.join(f'<rect x="{x}" y="484" width="140" height="82" rx="8" fill="#f8fafb" stroke="#7f93a4" stroke-width="4"/><path d="M{x + 48} 500H{x + 92}" stroke="#7f93a4" stroke-width="7" stroke-linecap="round"/>' for x in (716, 872, 1028, 1184))}
<ellipse cx="1455" cy="536" rx="86" ry="14" fill="#0b1828" opacity=".35"/><image href="{uri(Image.open(ART / 'Fridge_closed.webp').convert('RGBA'))}" x="1372" y="122" width="166" height="414"/>
"""


# The bedroom. Blankets, the toy, the poster, the rug and the lamp's light are drawn by the game.
def bedroom():
    post = lambda x: f'<path d="M{x} 74H{x + 24}V590H{x}Z" fill="#c4d0d9" stroke="{INK}" stroke-width="5"/><path d="M{x + 7} 84V580" stroke="#fff" stroke-width="4" opacity=".7"/><circle cx="{x + 12}" cy="70" r="15" fill="#e98345" stroke="{INK}" stroke-width="5"/>'
    bunk = lambda y: f'<path d="M560 {y}H1130V{y + 44}H560Z" fill="#8ba0b3" stroke="{INK}" stroke-width="5"/><path d="M560 {y + 12}H1130" stroke="#e98345" stroke-width="10"/>'
    return f"""{SHELL}
<defs><linearGradient id="dark" x2="0" y2="1"><stop stop-color="#54677c"/><stop offset="1" stop-color="#24344b"/></linearGradient></defs>
<path d="M566 96H1124V570H566Z" fill="url(#dark)" stroke="{INK}" stroke-width="5"/><path d="M566 300H1124" stroke="{INK}" stroke-width="5"/>
<path d="M566 540H1124V600H566Z" fill="#101c2e"/>
{bunk(262)}{bunk(500)}{post(542)}{post(1124)}
<g stroke="{INK}" stroke-width="22" stroke-linecap="round"><path d="M1046 176V584M1104 176V584M1046 236H1104M1046 306H1104M1046 376H1104M1046 446H1104M1046 516H1104"/></g>
<g stroke="#dfe6ee" stroke-width="13" stroke-linecap="round"><path d="M1046 176V584M1104 176V584M1046 236H1104M1046 306H1104M1046 376H1104M1046 446H1104M1046 516H1104"/></g>
<ellipse cx="1257" cy="566" rx="74" ry="12" fill="#0b1828" opacity=".35"/><path d="M1190 438H1324V562H1190Z" fill="#d79a5f" stroke="{INK}" stroke-width="5"/><path d="M1180 424H1334V442H1180Z" fill="#c98a52" stroke="{INK}" stroke-width="5"/><path d="M1204 456H1310V500H1204ZM1204 508H1310V550H1204Z" fill="#c58348" stroke="{INK}" stroke-width="4"/><circle cx="1257" cy="478" r="7" fill="#ffe27a" stroke="{INK}" stroke-width="3"/><circle cx="1257" cy="529" r="7" fill="#ffe27a" stroke="{INK}" stroke-width="3"/>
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


def shoot(base, extra):
    with tempfile.TemporaryDirectory() as tmp:
        page, shot = Path(tmp) / "page.html", Path(tmp) / "shot.png"
        page.write_text(f'<meta charset="utf-8"><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><image href="{uri(base)}" width="{W}" height="{H}"/>{extra}</svg>')
        subprocess.run(["node", "-e", SHOOT, str(page), str(shot)], check=True)
        return Image.open(shot).convert("RGB")


def save(im, name, **how):
    OUT.mkdir(exist_ok=True)
    im.save(OUT / (name + ".webp"), method=6, **how)
    print(name, (OUT / (name + ".webp")).stat().st_size)


NOT_PAINT = [(452, 50, 540, 396), (380, 610, 1548, 955), (160, 600, 400, 870)]
RIGHT = (1600, 600, 1840, 870)
MORE = {"Cabin": [RIGHT, (1390, 100, 1560, 392), (640, 392, 1360, 470)], "Kitchen": [RIGHT, (560, 60, 1340, 392), (1373, 122, 1537, 536)], "Bedroom": [(1172, 418, 1342, 570)]}


def unpaint(im, name):
    """The orange trim as grey, and where it is."""
    a = np.asarray(im).astype(float) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(2), a.min(2)
    d = np.where(mx == mn, 1, mx - mn)
    hue, sat = np.where(mx == r, (g - b) / d, 9) * 60, (mx - mn) / np.where(mx == 0, 1, mx)
    where = np.clip((sat - .3) / .16, 0, 1) * (hue > 5) * (hue < 32)
    # Rust on the floor isn't paint, and nor are wood, jars, buttons and the fridge.
    for x, y, x2, y2 in NOT_PAINT + MORE[name]:
        where[y:y2, x:x2] = 0
    if name == "Kitchen":
        top = Image.new("L", im.size)
        ImageDraw.Draw(top).polygon(((718, 388), (1322, 388), (1346, 455), (694, 455)), fill=255)
        where[np.asarray(top) > 0] = 0
    grey = np.clip(r / .93, 0, 1)[..., None]
    out = a * (1 - where[..., None]) + grey * where[..., None]
    return Image.fromarray((out * 255).astype("uint8")), Image.fromarray((where * 255).astype("uint8"))


rooms = {"Cabin": shoot(ship_base(True), CABIN), "Kitchen": shoot(ship_base(True), kitchen()), "Bedroom": shoot(ship_base(False), bedroom())}
plain = {k: v.copy() for k, v in rooms.items()}
through(rooms["Cabin"], plain["Kitchen"], True)
through(rooms["Kitchen"], plain["Cabin"], False)
through(rooms["Kitchen"], plain["Bedroom"], True)
through(rooms["Bedroom"], plain["Kitchen"], False)
for name, im in rooms.items():
    grey, trim = unpaint(im, name)
    save(grey, name, quality=84)
    white = Image.new("RGBA", (W // 2, H // 2), (255, 255, 255, 0))
    white.putalpha(trim.resize((W // 2, H // 2), Image.LANCZOS))
    save(white, name + "_trim", quality=70)
save(shoot(wall_base(), WALL), "Behind_wall", quality=84)
