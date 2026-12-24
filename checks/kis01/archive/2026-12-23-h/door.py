"""Tilt the flat H5 trophy door onto the right wall of the H2 Launch Bay."""
from pathlib import Path
import json
import numpy as np
from PIL import Image, ImageDraw

T = Path(__file__).resolve().parent / "textures"
# Where the outer corners of the frame go in the 2000 x 1125 room.
# Both lower corners stand on the line where the wall meets the floor.
FAR, NEAR = 1625, 1850
ROOM = [(FAR, 186), (NEAR, 325), (NEAR, 891), (FAR - 14, 586)]
BOX = (FAR - 19, 181, NEAR + 5, 896)
# The edge of the finished frame, inside BOX.
OUTLINE = [(27.6, 10.5), (225, 132), (232, 137), (243.8, 161), (244, 709), (5.4, 404.5), (18.6, 20.4)]
K = 448 / 673          # the tile's scale from the H5 sheet
corner = lambda x, y: ((x * 2496 / 1500 - 134) * K, (y * 2496 / 1500 - 91) * K)
TILE = [corner(142, 100), corner(357, 62), corner(357, 447), corner(142, 410)]


def solve(room, tile):
    a, b = [], []
    for (x, y), (u, v) in zip(room, tile):
        a += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        b += [u, v]
    return np.linalg.solve(np.array(a, float), np.array(b, float))


sizes = json.loads((T / "sizes.json").read_text())
here = [(x - BOX[0], y - BOX[1]) for x, y in ROOM]
size = (BOX[2] - BOX[0], BOX[3] - BOX[1])
for name, tile in (("Door_shut", "H5_1"), ("Door_open", "H5_2")):
    door = Image.open(T / f"{tile}.webp").convert("RGBA").transform(size, Image.PERSPECTIVE, solve(here, TILE), Image.BICUBIC)
    # The sheet drew a short piece of skirting on each side. The room has its own.
    m = np.array(door)
    edge = Image.new("L", (size[0] * 4, size[1] * 4))
    ImageDraw.Draw(edge).polygon([(x * 4, y * 4) for x, y in here], fill=255)
    m[..., 3] = np.minimum(m[..., 3], np.array(edge.resize(size, Image.LANCZOS)))
    # One dark line round the frame, as the other doors have. The sheet's own line was trimmed off.
    line = Image.new("L", (size[0] * 4, size[1] * 4))
    ImageDraw.Draw(line).line([(x * 4, y * 4) for x, y in OUTLINE + OUTLINE[:1]], fill=255, width=13, joint="curve")
    ink = np.array(line.resize(size, Image.LANCZOS), float)[..., None] / 255
    m = np.concatenate([m[..., :3] * (1 - ink) + np.array([27, 44, 68]) * ink, np.maximum(m[..., 3:], ink * 255)], -1).round().astype("uint8")
    Image.fromarray(m).save(T / f"{name}.webp", quality=90, method=6)
    sizes[name] = list(size)
(T / "sizes.json").write_text(json.dumps(sizes, indent=1) + "\n")
print(BOX)
