"""Connect only the rehearsal's Launch Bay to an isolated copy of the GMQ live rules."""
import argparse
import json
import re
import secrets
import shutil
import subprocess
import tempfile
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

HERE = Path(__file__).resolve().parent
API = HERE.parents[2] / "engines/gmq-world/server/api"
ART = HERE.parents[2] / "docs/rooms/img"
ACTIONS = {"room", "invite", "invite_answer", "invite_cancel", "live", "live_move", "live_leave", "live_end"}


def apply(html):
    """Leave the class login, cloud saves and the original offline battle engine alone."""
    old = 'font-src data:">'
    if html.count(old) != 1:
        raise ValueError("Check the guest CSP")
    html = html.replace(old, '''font-src data:; frame-src 'self' blob: data:; connect-src 'self'">''')
    head, section = html.split("function batLeft() {")
    training, section = section.split("function liveRoom(note) {")
    live, tail = section.split("/* the game's keys do nothing under the battle")
    if training.count("NET.on ? NET.liveUsed || 0 : 0") != 2:
        raise ValueError("Check the host battle counter")
    training = training.replace("NET.on ? NET.liveUsed || 0 : 0", "window.kisClassroom.used")
    for old, new in [
        ("if (NET.on && !half)", "if (window.kisClassroom.available && !half)"),
        ("$('trylive').onclick = () => liveRoom()", "$('trylive').onclick = () => window.kisClassroom.enter()"),
    ]:
        if training.count(old) != 1:
            raise ValueError(old)
        training = training.replace(old, new)
    # liveRoom sends current card IDs and progress when it joins. Never push a save.
    live = live.replace("!NET.on", "!window.kisClassroom.available")
    live = live.replace("netCall(", "window.kisClassroom.call(")
    live = re.sub(r"Promise\.race\(\[netPush\(true\).*?\.then\(liveTick\);[^\n]*", "liveTick(); }", live)
    live = live.replace("fitSoon(); netPush(true);", "fitSoon();")
    live = live.replace("A live battle with a classmate on another iPad.",
                        "${r && r.me ? 'You are ' + esc(r.me.cadet) + '. ' : ''}A live battle with a classmate on another iPad.")
    if "netPush(" in live or "netCall(" in live:
        raise ValueError("Check the host live handlers")
    bridge = (HERE / "classmates-bridge.js").read_text(encoding="utf-8")
    return (head + bridge + "\nfunction batLeft() {" + training + "function liveRoom(note) {" +
            live + "/* the game's keys do nothing under the battle" + tail)


class GuestRoom:
    """One synthetic room for this process. No code path to a class config or save."""
    def __init__(self, php, game, temp):
        self.lock = threading.Lock()
        self.guests = {}
        self.command = [php, "-n", "-d", "display_errors=stderr",
                        str(HERE / "classmates-guest.php"), str(API), str(temp)]
        catalogue, _ = json.JSONDecoder().raw_decode(game.split("window.GMQC_LIST =", 1)[1].lstrip())
        (temp / "cards.json").write_text(json.dumps(catalogue))
        (temp / "guests").mkdir()
        self.invoke({})  # fail before advertising availability if PHP or a module is missing

    def invoke(self, args):
        result = subprocess.run(self.command, input=json.dumps(args).encode(), stdout=subprocess.PIPE,
                                check=True, timeout=5)
        return json.loads(result.stdout)

    def call(self, key, msg):
        # Live and room changes are serialized, including the check and debit of both seats.
        with self.lock:
            if key not in self.guests:
                if msg["action"] != "room":
                    return {"ok": False, "http": 409, "error": "Please go back to the battle room."}
                n = len(self.guests)
                names = ["Comet", "Orbit", "Nova", "Moon", "Aurora", "Meteor", "Eclipse", "Nebula"]
                name = names[n] if n < len(names) else f"Star {n + 1}"
                self.guests[key] = (secrets.token_hex(10), name)
            guest, name = self.guests[key]
            return self.invoke({"id": guest, "name": name, "body": msg})


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass  # never log URLs, guest identifiers or moves

    def reply(self, status, data=b"", mime="text/plain"):
        self.send_response(status)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Content-Type", mime if mime.startswith("image/") else mime + "; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        if status == 200 and urlsplit(self.path).path in ("/", "/Station.html"):
            self.send_header("X-KIS-Classmates", "guest-v1")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    def do_GET(self):
        path = urlsplit(self.path).path
        sprite = re.fullmatch(r"/rooms/img/([a-zA-Z0-9_-]+\.(webp|jpe?g|png))", path)
        if sprite:
            art = ART / sprite[1]
            if art.is_file() and not art.is_symlink() and art.resolve().parent == ART:
                return self.reply(200, art.read_bytes(), "image/" + ("jpeg" if sprite[2]=="jpg" else sprite[2]))
            return self.reply(404)
        data = self.server.pages.get(path)
        if data is None:
            return self.reply(404)
        self.reply(200, data, "text/html")

    do_HEAD = do_GET

    def do_POST(self):
        if self.path != "/classmates":
            return self.reply(404)
        # JSON + a custom header require a preflight cross-origin. No CORS support.
        key = self.headers.get("X-KIS-Guest", "")
        if (self.headers.get("Sec-Fetch-Site", "same-origin") != "same-origin" or
                self.headers.get_content_type() != "application/json" or not re.fullmatch("[0-9a-f]{32}", key)):
            return self.reply(403)
        try:
            n = int(self.headers.get("Content-Length", "0"))
            if not 0 < n <= 350000:
                return self.reply(413)
            msg = json.loads(self.rfile.read(n))
            if not isinstance(msg, dict) or msg.get("action") not in ACTIONS or "from" in msg:
                return self.reply(400)
        except (TypeError, ValueError, RecursionError):
            return self.reply(400)
        try:
            result = self.server.room.call(key, msg)
        except (ValueError, subprocess.SubprocessError):
            return self.reply(500)
        self.reply(result.get("http", 200), json.dumps(result).encode(), "application/json")


def serve(directory, php, port=8756, bind="127.0.0.1"):
    if (directory / "Station.html").is_symlink():
        raise ValueError("Select a regular Station.html file")
    station = (directory / "Station.html").read_bytes()
    pages = {"/": station, "/Station.html": station}
    flight = directory / "flight.html"
    if flight.is_file() and not flight.is_symlink():
        pages["/flight.html"] = flight.read_bytes()
    with tempfile.TemporaryDirectory(prefix="kis-room-") as tmp:
        room = GuestRoom(php, station.decode("utf-8"), Path(tmp))
        with ThreadingHTTPServer((bind, port), Handler) as server:
            server.pages = pages
            server.room = room
            print(f"Private guest rehearsal on http://{bind}:{server.server_port}/", flush=True)
            server.serve_forever()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--directory", type=Path, required=True, help="Contains Station.html and optional flight.html")
    parser.add_argument("--port", type=int, default=8756)
    parser.add_argument("--bind", choices=["127.0.0.1", "0.0.0.0"], default="127.0.0.1",
                        help="Use 0.0.0.0 only behind an authenticated, private preview")
    parser.add_argument("--php", default="php", help="PHP CLI executable")
    args = parser.parse_args()
    if not shutil.which(args.php):
        parser.error("Install PHP CLI 8 or pass its path with --php")
    try:
        serve(**vars(args))
    except KeyboardInterrupt:
        pass
