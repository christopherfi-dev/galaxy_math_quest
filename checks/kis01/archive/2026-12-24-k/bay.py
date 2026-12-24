"""Fit Marc's K1 painting to the one far point, room (1000, -200), like the rooms before it.

The painting looked up at its ceiling and down at its floor. Kaem, on another room: "The problem is
the ceiling. It goes zig zag." The side walls now run straight up out of the picture. The back wall
keeps its viewport and gets the light strip the Launch Bay has. The two cargo rails hung from the
ceiling and sloped the wrong way, so they are gone, and so are their shadows.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

HERE = Path(__file__).resolve().parent
OLD = HERE.parent / "2026-12-23-h"
sys.path.insert(0, str(OLD))
import arch, hang                       # noqa: E402
import surround as frames               # noqa: E402

VIOLET = dict(side=(96, 78, 103), face=(150, 122, 153), line=(84, 66, 92), panel=(90, 122, 150), shade=(56, 82, 112), deep=(48, 72, 102))
INK = np.array([33, 45, 66.])


def seam_x(y, side):
    """The upright seam on each half of the back wall, counted from that half's own edge."""
    return 693.8 + (y - 180) * .047 if side < 0 else 690.8 + (y - 180) * .042


def back_wall(picture):
    """The top of the back wall: light strip, blue band, viewport and the thin violet line."""
    img = picture.convert("RGB")
    assert img.width == 2000
    data = np.array(img, float)
    own = data.copy()
    # One plain column of the Launch Bay's light strip, beside its window, carried across.
    strip = np.array(Image.open(OLD / "doorways/H2.webp").convert("RGB"), float)[:70, 500:530].mean(1)
    beam = np.repeat(strip[:, None], 1120, 1)
    # This room's trim is a quieter blue than the Launch Bay's.
    light = (beam.sum(2, keepdims=True) > 560) * 1.
    light = ndimage.gaussian_filter(light, (1, 1, 0))
    grey = beam.mean(2, keepdims=True)
    quiet = grey * np.array([.80, 1.02, 1.18])
    top = beam * light + quiet * (1 - light)
    x = np.arange(440, 1560)
    # Light falls from the middle. The painter's own band, just beside the viewport, gives the colour.
    fall = np.interp(np.abs(x - 1000), [0, 230, 540], [1.02, 1, .8])[None, :, None]
    band = np.zeros((165 - 66, len(x), 3))
    clean = data[100:163, 768:777].mean(1)
    rows = np.arange(66, 165)
    for c in range(3):
        fit = np.polyfit(np.arange(100, 163), clean[:, c], 1)
        band[..., c] = np.polyval(fit, np.maximum(rows, 84))[:, None]
    band = band.mean(2, keepdims=True) * np.array([.80, .99, 1.17]) * fall
    band *= np.interp(rows, [66, 78], [.80, 1])[:, None, None]      # the beam's soft shadow
    # Keep the viewport, its frame and its shadow as painted.
    mask = Image.new("L", (1120 * 4, 99 * 4))
    ImageDraw.Draw(mask).rounded_rectangle([(779 - 440) * 4, (81 - 66) * 4, (1221 - 440) * 4, (157 - 66) * 4], 27 * 4, fill=255)
    keep = np.asarray(mask.resize((1120, 99), Image.LANCZOS), float)[..., None] / 255
    part = data[66:165, 440:1560]
    shade = np.asarray(mask.resize((1120, 99), Image.LANCZOS).filter(ImageFilter.GaussianBlur(4)), float)[..., None] / 255
    band *= 1 - .22 * np.roll(shade, 3, 0)
    data[66:165, 440:1560] = part * keep + band * (1 - keep)
    data[:66, 440:1560] = (top * np.interp(np.abs(x - 1000), [0, 540], [1, .92])[None, :, None])[:66]
    data[65:68, 440:1560] = INK
    data[:180, 440:460], data[:180, 1540:1560] = own[:180, 440:460], own[:180, 1540:1560]       # the side walls
    # The rails' shadows go from the violet line and the white wall. Both are plain, so their colour
    # beside the door is carried to the corner, a little darker as it goes. The seams are put back.
    for side in (-1, 1):
        flat = data if side < 0 else data[:, ::-1]                  # work on the left half either way
        at = 843 if side < 0 else 2000 - 1157
        xs = np.arange(458, at - 14)
        for y0, y1 in ((168, 178), (178, 360)):
            block = flat[y0:y1, xs[0]:xs[-1] + 1]
            near = np.median(flat[y0:y1, at - 62:at - 34], 1)
            if y1 > 200:
                near = ndimage.gaussian_filter1d(near, 8, axis=0, mode="nearest")
            want = near[:, None] * (1 - .13 * ((at - 48 - xs).clip(0) / 330) ** 1.3)[None, :, None]
            fade = np.clip((at - 18 - xs) / 26, 0, 1)[None, :, None] * np.ones((y1 - y0, 1, 1))
            if y1 > 200:
                down = np.arange(y0, y1)[:, None]
                stop = np.interp(xs, [546, 588], [325, 360])[None] - 2   # the violet panel starts lower down
                fade = fade * np.clip((stop - down) / 9, 0, 1)[..., None]
                fade = fade * np.clip((xs[None] - 463.5 - (down - 177) * .099) / 2, 0, 1)[..., None]     # the corner's line stays
                # The seam's own shading, from clean wall lower down.
                rows = np.arange(312, 346)
                line = np.array([np.interp(np.arange(-7, 8) + seam_x(r, side), np.arange(2000), flat[r].mean(1)) for r in rows])
                line = np.mean(line / ((line[:, :2].mean(1) + line[:, -2:].mean(1)) / 2)[:, None], 0)
                mark = np.array([np.interp(xs - seam_x(r, side), np.arange(-7, 8), line, left=1, right=1) for r in range(y0, y1)])
                want = want * mark[..., None]
            flat[y0:y1, xs[0]:xs[-1] + 1] = block * (1 - fade) + want * fade
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def aim_frame(picture):
    """The violet frame on the right wall. Its top was a few degrees too flat. Lift its far end."""
    data = np.array(picture.convert("RGB"), float)
    y, x = np.mgrid[0:560, 1590:1960].astype(float)
    top = 192 + .5 * (x - 1685)
    near = np.interp(y - top, [-70, -8, 60, 210], [0, 1, 1, 0])
    move = (x - 1735) * .115 * near * np.clip((x - 1590) / 20, 0, 1) * np.clip((1959 - x) / 14, 0, 1)
    for c in range(3):
        data[:560, 1590:1960, c] = ndimage.map_coordinates(data[..., c], [y - move, x], order=1)
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def soft_wall(picture):
    """The old round frame left a dark smudge on the wall above the new one. Give it clean wall and a light shadow."""
    data = np.array(picture.convert("RGB"), float)
    mask = Image.new("L", (440, 520))
    ImageDraw.Draw(mask).polygon([tuple(map(float, p)) for p in frames.wall()(frames.ring(1))], fill=255)
    gap = ndimage.distance_transform_edt(np.asarray(mask) == 0)
    wall = ndimage.gaussian_filter(data[:520, :440], (6, 6, 0))
    _, (row, col) = ndimage.distance_transform_edt(gap < 40, return_indices=True)
    col = np.clip(col, 50, 380)
    clean = ndimage.gaussian_filter(wall[row, col], (5, 5, 0)) * (1 - .17 * np.exp(-gap / 7))[..., None]
    y, x = np.mgrid[0:520, 0:440]
    share = np.clip((40 - gap) / 14, 0, 1) * np.clip((gap - 1.8) / 1.4, 0, 1) * np.clip((x - 47) / 4, 0, 1) * np.clip((384 - x) / 6, 0, 1) * np.clip((430 - y) / 40, 0, 1)
    data[:520, :440] = data[:520, :440] * (1 - share[..., None]) + clean * share[..., None]
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def navigation(picture):
    done = arch.straighten(picture, "left")
    done = arch.clear_line(arch.clear_line(done, "left"), "right")
    done = hang.aim_front(done, "both")
    done = hang.raise_walls(back_wall(done), skip=46)
    done = aim_frame(hang.aim_tops(done, "left"))
    return soft_wall(frames.surround(done, "left", VIOLET, None))


if __name__ == "__main__":
    out = HERE / "doorways"
    out.mkdir(exist_ok=True)
    navigation(Image.open(HERE / "textures/K1.webp")).save(out / "K1.webp", quality=88, method=6)
    print("K1", (out / "K1.webp").stat().st_size)
