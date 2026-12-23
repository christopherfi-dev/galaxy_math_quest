"""Make Marc's phone copy of the private build for docs/kis-dev/rooms/.

Same game as revision/Station.html. Only the address, the picture folder and
the names of its saves differ, so it cannot read or change the class game or
the F/G test on the same site. Usage: python3 -B page.py --out DIR
"""
from pathlib import Path
import argparse, hashlib

BUILD = Path(__file__).resolve().parents[2] / "revision"
SAVES = (("gmq-rehearsal-kis-fg-01-", "gmq-rehearsal-kis-rooms-01-"),
         ("trail_demo_gmq_battle_", "trail_rooms_gmq_battle_"),
         ("kis-fg-story-01", "kis-rooms-story-01"))


def swap(html, old, new, count=1):
    assert html.count(old) == count, (html.count(old), old)
    return html.replace(old, new)


def pages():
    station = (BUILD / "Station.html").read_text()
    flight = (BUILD / "flight.html").read_text()
    # Open at the Dock, as the F/G test does. The opening is unchanged in the build.
    station = swap(station, "location.pathname==='/Station.html'", "/\\/kis-dev\\/rooms\\//.test(location.pathname)")
    station = swap(station, "const TALLY_IMG = '../rooms/img/';", "const TALLY_IMG = '../../rooms/img/';")
    start = flight.index("const TALLY_IMG = ")
    end = flight.index(";", start)
    flight = flight[:start] + "const TALLY_IMG = '../../rooms/img/'" + flight[end:]
    flight = swap(flight, "location.replace('Station.html'", "location.replace('./'", 2)
    out = {"index.html": station, "flight.html": flight}
    for name, html in out.items():
        for old, new in SAVES:
            assert old in html, (name, old)
            html = html.replace(old, new)
        assert "kis-fg-" not in html and "trail_demo_" not in html and "Station.html'" not in html
        out[name] = html
    return out


if __name__ == "__main__":
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--out", type=Path, required=True)
    out = args.parse_args().out
    out.mkdir(parents=True, exist_ok=True)
    for name, html in pages().items():
        (out / name).write_text(html)
        print(hashlib.sha256(html.encode()).hexdigest(), name)
