# Lists the painted-room pictures (docs/rooms/img/) that a game file can load, for the test folder zip.
#   python3 -I engines/gmq-world/room_pictures.py GAME.html     prints one file name per line
# A picture counts when the game names its stem in a string (the size suffix _1180 / _2360 taken off), and all eight cadets
# (the game builds 'cadet_' + n + ...). Both the webp and the jpg/png copies are listed: a browser that says it cannot make
# webp loads the jpg/png copy (the game's test: canvas.toDataURL('image/webp')).
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
game = open(sys.argv[1], encoding='utf-8').read()
D = os.path.join(ROOT, 'docs', 'rooms', 'img')
lits = set(re.findall(r"['\"]([A-Za-z0-9_\-]+)['\"]", game))
stem = lambda f: re.sub(r'_\d{3,4}$', '', os.path.splitext(f)[0])
for f in sorted(os.listdir(D)):
    if f.rsplit('.', 1)[-1] in ('webp', 'jpg', 'png') and (stem(f) in lits or re.match(r'cadet_[1-8]_', f)):
        print(f)
