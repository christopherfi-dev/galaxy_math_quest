"""Make the short radio cabinet for Launch Bay from the station's long painted counter."""
from io import BytesIO
from pathlib import Path
import base64, json, re
import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
T = HERE / "textures"
html = (HERE.parent / "2026-12-23-fg/Station.html").read_text()
found = re.search(r'["\s,{]Counter"?:\s*"data:image/\w+;base64,([^"]+)"', html)
long = np.array(Image.open(BytesIO(base64.b64decode(found[1]))).convert("RGBA"), float)
def join(a, b, blend=45):
    t = np.linspace(0, 1, blend)[None, :, None]
    return np.concatenate([a[:, :-blend], a[:, -blend:] * (1 - t) + b[:, :blend] * t, b[:, blend:]], 1)


# Both ends keep their own edges, and the drawer keeps its handle in the middle.
short = join(join(long[:, :150], long[:, 215:535]), long[:, 1290:])

# It stands left of the middle of the room, so both ends of its top lean to the right, towards
# the far point. The counter it was cut from stood in the middle, and its ends leaned inwards.
TOP, WIDER = 44, 16
high, wide = short.shape[:2]
out = np.zeros((high, wide + WIDER, 4))
out[TOP:, :wide] = short[TOP:]
clear = short * np.array([1, 1, 1, 0]) + np.concatenate([short[..., 3:]] * 4, -1) * np.array([0, 0, 0, 1])
for y in range(4, TOP):
    seen = np.where(short[y, :, 3] > 128)[0]
    a, b = seen.min(), seen.max()
    up = (TOP - y) / TOP
    c, d = 2 + 35 * up, wide - 3 + 17 * up          # both edges aim at the far point
    xs = np.arange(int(c) - 1, int(d) + 3)
    ends = np.clip(np.minimum(xs - c + 1, d + 1 - xs), 0, 1)
    # The corners keep their size. Only the plain middle is stretched.
    at = np.where(xs < c + 60, a + xs - c, np.where(xs > d - 60, b + xs - d, np.interp(xs, [c + 60, d - 60], [a + 60, b - 60])))
    for i in range(4):
        out[y, xs, i] = np.interp(at, np.arange(wide), clear[y, :, i])
    out[y, xs, 3] *= ends
short = out
Image.fromarray(short.round().astype("uint8")).save(T / "Shelf.webp", quality=90, method=6)
sizes = json.loads((T / "sizes.json").read_text())
sizes["Shelf"] = [short.shape[1], short.shape[0]]
(T / "sizes.json").write_text(json.dumps(sizes, indent=1) + "\n")
print(sizes["Shelf"])
