"""Houses and trees for the flight down, cut out of the paintings: python3 -I fly.py OUT      (make.py runs it)
OUT holds voltara_meadow_lit.webp already. This adds voltara_fly.webp, all the cut-outs on one sheet, and fly.json, which says where each one is.
Every house comes twice, dark and with its windows lit: the same windows that light up behind the meadow."""
import json, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter

HERE = Path(__file__).resolve().parent; OUT = Path(sys.argv[1])
meadow, river = (Image.open(HERE / f'originals/{n}.jpg').convert('RGB') for n in ('V3-Landing-Meadow', 'V4-Sparkling-River'))
lit = Image.open(OUT / 'voltara_meadow_lit.webp').convert('RGBA').resize(meadow.size, Image.LANCZOS)

# Outlines. Houses: measured on the strip (0,330)-(1950,930) of V3 at four fifths of its size. They end flat, where the ground will be.
HOUSE = {
    'spire': [(248,330),(247,200),(249,165),(262,138),(281,124),(303,120),(319,121),(321,76),(325,76),(328,122),(345,135),(358,160),(363,194),(361,201),(362,330)],
    'hornl': [(148,335),(150,245),(157,222),(170,205),(172,178),(176,178),(179,201),(197,199),(208,202),(210,250),(210,335)],
    'hornr': [(406,318),(406,215),(415,208),(436,207),(438,188),(443,188),(446,210),(462,222),(472,245),(474,290),(476,335),(460,335),(448,330),(425,316)],
    'domel': [(162,352),(175,332),(205,317),(231,311),(232,295),(238,295),(240,311),(270,320),(290,335),(298,352),(292,361),(292,376),(173,376),(172,361)],
    'domer': [(331,352),(345,332),(370,317),(397,311),(425,316),(448,330),(462,350),(456,361),(455,392),(345,392),(341,361)],
    'bighorn': [(720,350),(722,300),(735,272),(755,256),(780,249),(812,248),(815,262),(814,350)],
    'pincer': [(849,350),(847,290),(848,235),(858,200),(875,178),(900,163),(908,165),(909,186),(913,172),(920,168),(935,185),(948,210),(952,240),(954,396),(912,396),(910,378),(895,363),(880,355),(862,351)],
    'hornthin': [(988,396),(988,262),(1003,258),(1022,265),(1040,285),(1050,310),(1053,396)],
    'bigdome': [(777,385),(790,366),(820,354),(845,350),(880,355),(905,370),(913,385),(909,396),(910,422),(787,422),(785,396)],
    'small': [(1092,346),(1097,335),(1110,325),(1111,290),(1116,290),(1117,309),(1122,309),(1123,325),(1135,335),(1141,350),(1138,357),(1138,402),(1097,402),(1096,357)],
    'lowdome': [(988,424),(1002,408),(1025,400),(1048,398),(1075,402),(1098,412),(1109,426),(1100,433),(1100,462),(992,462),(992,433)],
    'tower': [(1253,433),(1264,412),(1268,348),(1290,322),(1295,232),(1292,210),(1268,176),(1263,150),(1268,140),(1270,125),(1282,111),(1298,104),(1304,68),(1308,68),(1312,104),(1328,110),(1340,124),(1344,145),(1349,155),(1343,176),(1322,208),(1320,232),(1325,320),(1348,348),(1350,412),(1361,433)]}
# Trees: measured on the strips (0,280)-(760,1130) and (1980,280)-(2720,1130) of V4 at 1/1.52 of their size, and (1780,0)-(2600,1250) of V3 at 1/2.234.
TREE = {
    'tree1': (river, 0, 280, 1.52, [(237,68),(264,86),(272,106),(290,103),(308,107),(311,131),(324,136),(347,137),(344,160),(354,180),(347,204),(357,213),(377,213),(382,234),(390,250),(385,270),(390,295),(379,312),(350,320),(336,314),(326,336),(305,352),(285,347),(266,336),(246,338),(222,353),(201,374),(197,402),(197,440),(207,478),(226,498),(252,506),(236,514),(216,516),(226,528),(200,518),(180,508),(165,520),(150,513),(133,513),(148,490),(157,455),(159,420),(164,380),(174,346),(164,327),(140,327),(117,320),(99,320),(86,301),(74,287),(59,277),(46,263),(33,246),(33,224),(46,204),(61,193),(79,191),(77,174),(91,159),(101,144),(93,116),(110,113),(135,120),(144,99),(160,80),(180,86),(200,90),(215,78)]),
    'tree2': (river, 1980, 280, 1.52, [(253,62),(278,72),(292,68),(312,88),(330,80),(348,92),(354,114),(372,117),(396,112),(394,140),(410,158),(408,180),(425,182),(445,196),(458,220),(456,245),(446,262),(430,275),(428,295),(410,312),(390,328),(362,326),(345,322),(331,345),(328,380),(332,420),(340,460),(354,490),(372,508),(352,508),(330,516),(312,508),(292,516),(275,508),(240,506),(262,494),(280,475),(292,440),(296,400),(290,360),(270,335),(240,325),(220,320),(200,343),(176,345),(160,330),(150,312),(125,316),(106,306),(104,280),(108,262),(100,245),(112,222),(118,210),(140,206),(148,190),(140,170),(150,155),(146,136),(170,130),(182,110),(202,104),(214,88),(238,84)]),
    'tree4': (meadow, 1780, 0, 2.234, [(178,58),(206,58),(232,76),(258,92),(278,112),(284,124),(310,120),(326,130),(326,150),(336,170),(338,196),(356,205),(368,222),(360,240),(366,268),(352,290),(344,300),(334,340),(322,366),(308,350),(304,318),(280,330),(262,348),(240,358),(224,385),(213,412),(207,440),(204,470),(214,500),(246,518),(262,530),(240,534),(210,528),(188,538),(160,536),(130,530),(100,534),(120,518),(148,500),(160,470),(170,430),(186,395),(184,360),(172,330),(160,318),(140,300),(116,296),(96,300),(88,312),(74,330),(56,334),(48,318),(36,330),(22,316),(24,290),(14,270),(6,246),(12,222),(28,226),(36,206),(22,182),(30,160),(50,150),(60,134),(56,114),(74,106),(98,110),(118,94),(138,82),(160,66)])}
BRANCH = {'tree1': 292 + 280 / 1.52, 'tree2': 292 + 280 / 1.52, 'tree4': 236}      # below this the branches show, in the same measure as the outlines, from the top of the painting


def light(im, far):      # where the sky or the hills show: light, and not green
    return Image.frombytes('L', im.size, bytes(255 if (R * .3 + G * .59 + B * .11 > far and G < R - 5) or (far < 190 and B > G + 2 and R * .3 + G * .59 + B * .11 > 128) else 0 for R, G, B in zip(*(c.tobytes() for c in im.split()))))


def house(name):
    pts = [(x * 1.25, y * 1.25 + 330) for x, y in HOUSE[name]]; m = Image.new('L', meadow.size, 0); ImageDraw.Draw(m).polygon(pts, fill=255)
    box = m.getbbox(); box = (box[0] - 4, box[1] - 4, box[2] + 4, round(max(y for _, y in pts))); m = m.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1)).crop(box)
    dark = meadow.crop(box); gone = light(dark, 195).filter(ImageFilter.MaxFilter(3))
    if name == 'tower': ImageDraw.Draw(gone).ellipse([1588 - box[0], 463 - box[1], 1677 - box[0], 558 - box[1]], fill=0)      # the shine on its globe is not the sky
    m = ImageChops.multiply(m, ImageChops.invert(gone).filter(ImageFilter.GaussianBlur(1)))
    dark = dark.convert('RGBA'); dark.putalpha(m); on = dark.copy(); glow = lit.crop(box); glow.putalpha(ImageChops.multiply(glow.getchannel('A'), m)); on.alpha_composite(glow)
    return dark, on


def tree(name):
    src, dx, dy, k, pts = TREE[name]; pts = [(x * k + dx, y * k + dy) for x, y in pts]; m = Image.new('L', src.size, 0); ImageDraw.Draw(m).polygon(pts, fill=255); box = m.getbbox(); inside = m.crop(box); im = src.crop(box)
    # Sky outside the crown's ink line goes, and everything light between the branches. The light leaves inside the line stay.
    gone = light(im, 165); out = ImageChops.lighter(gone, ImageChops.invert(inside)); edge = Image.new('L', (im.width + 2, im.height + 2), 255); edge.paste(out.point(lambda a: 255 if a else 0), (1, 1)); ImageDraw.floodfill(edge, (0, 0), 100)
    sky = edge.crop((1, 1, im.width + 1, im.height + 1)).point(lambda a: 255 if a == 100 else 0); low = round(BRANCH[name] * k - box[1]); sky.paste(ImageChops.lighter(sky, gone).crop((0, low, im.width, im.height)), (0, low))
    im = im.convert('RGBA'); im.putalpha(ImageChops.multiply(inside, ImageChops.invert(sky.filter(ImageFilter.MaxFilter(3)))).filter(ImageFilter.GaussianBlur(1.2))); return im


cards = {}
for n in HOUSE: cards[n], cards[n + '+'] = house(n)
for n in TREE: im = tree(n); cards[n] = im.resize((round(im.width * 380 / im.height), 380), Image.LANCZOS)
W = 1500; x = y = row = 0; at = {}
for n, im in sorted(cards.items(), key=lambda c: -c[1].height):
    if x + im.width + 4 > W: x, y, row = 0, y + row + 4, 0
    at[n] = [x, y, im.width, im.height]; x += im.width + 4; row = max(row, im.height)
sheet = Image.new('RGBA', (W, y + row))
for n, im in cards.items(): sheet.paste(im, at[n][:2])
sheet.save(OUT / 'voltara_fly.webp', quality=84, method=6, alpha_quality=90); (OUT / 'fly.json').write_text(json.dumps(at, separators=(',', ':')))
print('houses and trees:', len(cards), 'on', sheet.size)
