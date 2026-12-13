# [153] Each painting's soft colours, for the room shown while its picture is missing (never black): the average colour of the
# top half and of the bottom half of every docs/rooms/img/*_1180 painting. Writes the table between the game's RMAVG lines.
#   python3 -I checks/rooms_avg_colours.py          (run again when paintings are added)
import os, json
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); IMG = os.path.join(ROOT, 'docs', 'rooms', 'img'); GAME = os.path.join(ROOT, 'prototypes', 'kis_station_sketch.html')
names = sorted(set(f.rsplit('_1180.', 1)[0] for f in os.listdir(IMG) if '_1180.' in f)); T = {}
for n in names:
    f = os.path.join(IMG, n + '_1180.jpg'); f = f if os.path.exists(f) else os.path.join(IMG, n + '_1180.webp')
    px = list(Image.open(f).convert('RGB').resize((8, 8)).getdata())
    avg = lambda L: '%02x%02x%02x' % tuple(sum(c[i] for c in L) // len(L) for i in range(3))
    T[n] = [avg(px[:32]), avg(px[32:])]
s = open(GAME).read(); a = s.index('/* RMAVG: start */') + len('/* RMAVG: start */'); z = s.index('/* RMAVG: end */')
s = s[:a] + '\nconst RMAVG = ' + json.dumps(T, separators=(',', ':')) + ';\n' + s[z:]; open(GAME, 'w').write(s); print('written: %d paintings' % len(T))
