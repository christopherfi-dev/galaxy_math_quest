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
left, right, blend = long[:, :475], long[:, 1290:], 50     # both ends keep their own edges
t = np.linspace(0, 1, blend)[None, :, None]
short = np.concatenate([left[:, :-blend], left[:, -blend:] * (1 - t) + right[:, :blend] * t, right[:, blend:]], 1)
Image.fromarray(short.round().astype("uint8")).save(T / "Shelf.webp", quality=90, method=6)
sizes = json.loads((T / "sizes.json").read_text())
sizes["Shelf"] = [short.shape[1], short.shape[0]]
(T / "sizes.json").write_text(json.dumps(sizes, indent=1) + "\n")
print(sizes["Shelf"])
