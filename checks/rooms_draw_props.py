"""Draw small room pieces the game needs where no Gemini picture has them (painted rooms thread, 2 December 2026; the builder's 123).
Run from the repo root:  python3 -I checks/rooms_draw_props.py
Each is drawn in the rooms' style (a dark brown outline, flat fills, a soft shade) at the 2360-wide pictures' scale (1.18 px a unit),
supersampled 4x, and saved as a cut-out (webp and png) in docs/rooms/img. Its place in picture units is printed and goes in the room's
data. Nothing here carries numbers or words: the game writes those on the faces.  [Proposal: drawn by code, not Gemini. If Marc wants
them painted, one small Gemini sheet would replace them.]
  bike_chart   Common Room: a sheet pinned to the wall behind the bike, with two blank chart panels (J3's example)
  grow_light_off / grow_light_on   Greenhouse: a grow-light bar on two arms over the back-left bed (bed1), off and lit; the lit one
               carries its own soft glow cone onto the soil
  grow_timer   Greenhouse: a small timer box on the wall beside it, with a blank screen and one knob (J10)
  height_marks Sick Bay: four faint pencil marks on the height chart (no names: the close-up shows those)"""
from PIL import Image, ImageDraw, ImageFilter
D = 'docs/rooms/img/'; K = 4; U = 1.18 * K          # supersample; pixels per picture unit while drawing
OUT = (59, 42, 36, 255)                               # the rooms' outline colour

def canvas(box):
    x0, y0, x1, y1 = box; return Image.new('RGBA', (round((x1 - x0) * U), round((y1 - y0) * U)), (0, 0, 0, 0)), (lambda x, y: ((x - x0) * U, (y - y0) * U))

def save(im, name, box):
    im = im.resize((round(im.size[0] / K), round(im.size[1] / K)), Image.LANCZOS)
    im.save(D + name + '.png', optimize=True); im.save(D + name + '.webp', quality=90, method=6)
    print(f"{name}: box {box} (picture units), {im.size} px at 2360")

def rrect(d, P, a, b, r, fill, w=2.6):
    (x0, y0), (x1, y1) = P(*a), P(*b); d.rounded_rectangle([x0, y0, x1, y1], radius=r * U, fill=fill, outline=OUT, width=round(w * K))

# --- the bike chart: a cream sheet, pinned at its top, slightly curled at one corner; two blank chart panels side by side
B = [1384, 186, 1500, 292]; im, P = canvas(B); d = ImageDraw.Draw(im)
d.polygon([P(1390, 194), P(1494, 192), P(1495, 286), P(1388, 288)], fill=(245, 236, 214, 255), outline=OUT)
d.line([P(1390, 194), P(1494, 192), P(1495, 286), P(1388, 288), P(1390, 194)], fill=OUT, width=round(2.6 * K))
d.polygon([P(1495, 270), P(1495, 286), P(1480, 287)], fill=(222, 208, 178, 255))           # a curled corner
for xa in (1396, 1444):                                                                   # two panels the game draws its charts in
    rrect(d, P, (xa, 212), (xa + 44, 278), 2, (252, 248, 236, 255), 1.6)
d.ellipse([*P(1438, 188), *P(1446, 196)], fill=(214, 72, 52, 255), outline=OUT, width=round(1.4 * K))   # a red pin
save(im, 'bike_chart', B)
print("  faces: left [[1398,214],[1438,214],[1438,276],[1398,276]], right [[1446,214],[1486,214],[1486,276],[1446,276]]")

# --- the grow-light: a long lamp bar on two arms from the back wall, over the back part of bed1
G = [500, 236, 790, 336]
for lit in (False, True):
    im, P = canvas(G); d = ImageDraw.Draw(im)
    for ax in (548, 742):                                                                 # the arms, from wall plates
        rrect(d, P, (ax - 9, 242), (ax + 9, 258), 2, (150, 160, 168, 255), 1.8)
        d.rectangle([*P(ax - 3, 256), *P(ax + 3, 300)], fill=(120, 130, 138, 255), outline=OUT, width=round(1.6 * K))
    rrect(d, P, (520, 296), (770, 318), 6, (176, 186, 194, 255))                          # the lamp housing
    glass = (255, 150, 235, 255) if lit else (120, 110, 132, 255)
    rrect(d, P, (530, 312), (760, 324), 4, glass, 1.8)                                    # its glass strip, underneath
    if lit:
        g = Image.new('RGBA', im.size, (0, 0, 0, 0)); gd = ImageDraw.Draw(g)
        gd.rounded_rectangle([*P(526, 309), *P(764, 328)], radius=8 * U, fill=(255, 170, 240, 170)); g = g.filter(ImageFilter.GaussianBlur(6 * K))
        im = Image.alpha_composite(g, im)
    save(im, 'grow_light_' + ('on' if lit else 'off'), G)
# its glow on the soil: a separate soft layer the game shows under the cadet while the light is on
C = [470, 300, 800, 520]; im, P = canvas(C); d = ImageDraw.Draw(im)
d.polygon([P(532, 322), P(758, 322), P(800, 500), P(470, 500)], fill=(255, 150, 235, 70)); im = im.filter(ImageFilter.GaussianBlur(10 * K))
save(im, 'grow_light_glow', C)
# the timer box: a small grey box on the wall left of the bed, with a dark screen (the game writes the time) and one knob
T = [452, 300, 500, 372]; im, P = canvas(T); d = ImageDraw.Draw(im)
rrect(d, P, (456, 304), (496, 368), 4, (170, 178, 186, 255))
rrect(d, P, (462, 312), (490, 332), 2, (40, 52, 58, 255), 1.4)
d.ellipse([*P(468, 340), *P(482, 354)], fill=(214, 72, 52, 255), outline=OUT, width=round(1.6 * K))
save(im, 'grow_timer', T)
print("  timer screen face: [[463,313],[489,313],[489,331],[463,331]]")

# --- the height chart's crew marks: four faint pencil lines (the chart's ruler is at x 1196-1254)
H = [1192, 150, 1262, 260]; im, P = canvas(H); d = ImageDraw.Draw(im)
for y, w in ((168, 34), (186, 30), (204, 36), (230, 28)):
    d.line([P(1206, y), P(1206 + w, y - 1)], fill=(60, 60, 72, 175), width=round(2.0 * K))
save(im, 'height_marks', H)
