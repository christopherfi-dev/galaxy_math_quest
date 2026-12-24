"""Make the ammo rack from J4 taller, so five colours of shots fit inside. Its posts and back are stretched, not its shelf or lip."""
from pathlib import Path
import numpy as np
from PIL import Image

ART = Path(__file__).resolve().parent / "textures"
A, B, MORE = 128, 186, 78                    # the plain stretch of posts and back

if __name__ == "__main__":
    rack = Image.open(ART / "J4_1.webp").convert("RGBA")
    w, h = rack.size
    tall = Image.new("RGBA", (w, h + MORE))
    tall.paste(rack.crop((0, 0, w, A)), (0, 0))
    tall.paste(rack.crop((0, A, w, B)).resize((w, B - A + MORE), Image.BICUBIC), (0, A))
    tall.paste(rack.crop((0, B, w, h)), (0, B + MORE))
    tall.save(ART / "Rack_tall.webp", quality=90, method=6)
    print("Rack_tall", tall.size)
