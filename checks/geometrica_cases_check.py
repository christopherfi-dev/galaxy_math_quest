"""Recompute Marc's two Gallery Mysteries cases (the Geometrica writer, 10 December 2026).
Run from the repo root:  python3 -I checks/geometrica_cases_check.py
The values are read from the case PDFs' text and pictures (reference/marc-2026/7_Gallery_Mysteries/). Every answer is worked out,
and each case is checked to have exactly one suspect who fits every clue. Prints PASS or the failures."""
fails = []
def check(name, got, want):
    if got != want: fails.append(f'{name}: got {got}, want {want}')

# ---------------- Case 1 ----------------
# 2. the Shape Room: an L-shaped hexagon; the walls clockwise from the top: 11, 3, ?, 5, 7, 8
top, right_top, right_low, bottom, left = 11, 3, 5, 7, 8
check('C1 right side = left side', right_top + right_low, left)
missing = top - bottom
check('C1 missing wall', missing, 4)
check('C1 perimeter', top + right_top + missing + right_low + bottom + left, 38)
# 3./4. the wall's shapes: frame -> (sides of each shape)
frames = {1: [4, 4, 4], 2: [3, 8, 3], 4: [4, 4, 5, 3], 5: [4, 3, 5], 6: [4, 4, 6]}
count = {}
for sh in frames.values():
    for s in sh: count[s] = count.get(s, 0) + 1
check('C1 count by sides', count, {3: 4, 4: 8, 5: 2, 6: 1, 8: 1})
total = sum(count.values())
check('C1 quadrilaterals are half', count[4] * 2 == total, True)
# Gallery List: name -> shapes; the one missing from the wall
lists = {'City Windows': 1, 'Desert Sun': 2, 'Mountain Steps': 5, 'Night Kite': None, 'Ocean Tiles': 6, 'Tall Towers': 4}
check('C1 missing painting', [k for k, v in lists.items() if v is None], ['Night Kite'])
# 5. the camera: 90 degrees a minute, back to the door
m = 1
while (90 * m) % 360: m += 1
check('C1 camera minutes', m, 4); check('C1 camera degrees', 90 * m, 360)
# 7. the lock
tri = 180 - 90 - 60; quad = 360 - 80 - 100 - 70
check('C1 lock', (tri, quad), (30, 110))
clues1 = ('F', 'rhombus', (30, 110))
suspects1 = {'Pim': ('B', 'rhombus', (30, 110)), 'Carl': ('F', 'rectangle', (30, 110)), 'Gigi': ('F', 'rhombus', (30, 110)), 'Fred': ('F', 'rhombus', (45, 110))}
check('C1 thief', [k for k, v in suspects1.items() if v == clues1], ['Gigi'])

# ---------------- Case 3 ----------------
A = 90                                   # lines a and c are perpendicular
C = 180 - 110                            # on straight line b
D = 360 - (70 + 120 + 60)                # four pieces meet at D
B1 = 180 - (180 - 40 - 50)               # way 1: the little triangle, then the straight line
B2 = 360 - (A + C + D)                   # way 2: the whole hole
check('C3 hole corners', (A, B1, C, D), (90, 90, 70, 110)); check('C3 the two ways for B agree', B1, B2)
hole = sorted([A, B1, C, D])
def quad_name(angles_in_order):
    """angles in order round the shape; parallel sides when two neighbouring corners add to 180"""
    a = angles_in_order
    pairs = sum(1 for i in range(2) if a[i] + a[i + 1] == 180 and a[i + 2] + a[(i + 3) % 4] == 180)
    if all(x == 90 for x in a): return 'rectangle', 2
    if pairs == 2: return 'parallelogram', 2
    if pairs == 1: return 'trapezoid', 1
    return 'quadrilateral', 0
check('C3 hole name', quad_name([A, B1, C, D]), ('trapezoid', 1))
# the photos, angles in order round each shape (the unmarked right angles found with a paper corner)
photos = {'Ploy': ([110, 70, 70], 'trapezoid'), 'Arun': ([110, 90, 90], 'rectangle'), 'Sasha': ([60, 120, 60], 'parallelogram'), 'Mr Lee': ([120, 90, 90], 'trapezoid')}
order = {'Ploy': lambda k, x: [k[0], k[1], k[2], x], 'Arun': lambda k, x: [k[1], k[2], x, k[0]], 'Sasha': lambda k, x: [k[0], k[1], k[2], x], 'Mr Lee': lambda k, x: [k[1], k[2], k[0], x]}
want_missing = {'Ploy': 110, 'Arun': 70, 'Sasha': 120, 'Mr Lee': 60}
shoe = {'Ploy': 'triangles', 'Arun': 'hexagons', 'Sasha': 'hexagons', 'Mr Lee': 'squares'}
fits = []
for who, (known, said) in photos.items():
    x = 360 - sum(known)
    check(f'C3 {who} missing angle', x, want_missing[who])
    name, _ = quad_name(order[who](known, x))
    truth = name == said
    match = sorted(known + [x]) == hole
    if shoe[who] == 'hexagons' and match and not truth: fits.append(who)
    if who == 'Arun': check('C3 Arun lied and matches', (truth, match), (False, True))
check('C3 thief', fits, ['Arun'])
# bonus: the pentagon
check('C3 pentagon', (180 - 40) + (180 - 50) + 3 * 90, 3 * 180)

print('PASS' if not fails else 'FAIL\n - ' + '\n - '.join(fails))
raise SystemExit(1 if fails else 0)
