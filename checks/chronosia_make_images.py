"""Painted Chronosia, step 1 (8 December): the screens not yet on the test page, made into the test page's sizes.
Run from the repo root:  python3 -I checks/chronosia_make_images.py
Each screen: 1180 and 2360 wide, WebP (q80) and JPEG (q78, for iPads older than iOS 14), as checks/rooms_make_images.py does.
The source pictures are Marc's, made in Gemini (29 and 30 November), in proposals/pictures_chronosia_painted_2026-11-29/."""
from PIL import Image
import os
SRC = 'proposals/pictures_chronosia_painted_2026-11-29/'
OUT = 'docs/rooms/img/'
SCREENS = {   # the test page's picture name: Marc's picture
    'ka1': 'KA1', 'ka2': 'KA2', 'ka3': 'KA3', 'ka4': 'KA4', 'ka4w': 'KA4-whole',   # ka4w: the arch mended (Marc, 9 December)
   
    'kb1': 'KB1', 'kb1e': 'KB1-evening', 'kb3': 'KB3', 'kb4': 'KB4', 'kb4e': 'KB4-evening',
    'kc1': 'KC1', 'kc2': 'KC2', 'kc3': 'KC3', 'kn3': 'KN3',
    'kp1': 'KP1', 'kp2': 'KP2', 'kp3': 'KP3', 'kp4': 'KP4', 'kp6': 'KP6', 'kp7': 'KP7', 'kp8': 'KP8', 'kp8e': 'KP8-evening',
    'ln1': '../pictures_chronosians_2026-12-09/L1', 'ln1e': '../pictures_chronosians_2026-12-09/L2'}   # [129] Tick Lane built for both speeds (Marc's L1, L2): in place of KN2
ONLY = [a for a in __import__('sys').argv[1:]]
if __name__ == '__main__':
    for name, f in SCREENS.items():
        if ONLY and name not in ONLY: continue
        im = Image.open(SRC + f + '.webp').convert('RGB')
        for w in (1180, 2360):
            h = round(im.height * w / im.width)
            r = im.resize((w, h), Image.LANCZOS)
            r.save(OUT + f'{name}_{w}.webp', quality=80, method=6)
            r.save(OUT + f'{name}_{w}.jpg', quality=78, optimize=True, progressive=True)
        print(name, ' '.join(f'{w}:{os.path.getsize(OUT + f"{name}_{w}.webp") // 1024}KB' for w in (1180, 2360)))
