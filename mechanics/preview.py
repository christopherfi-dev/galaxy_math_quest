"""Run a new world against the actual guest Tally client, without editing it."""
import argparse
import hashlib
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import mimetypes
from pathlib import Path
import subprocess
from urllib.parse import unquote, urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
PIN = '048902c80877b107cdb98a1eea1c03495ba662db'
BLOB = '0b16759d4865b391c77d661964870f64a24a0b96'
CLIENT = 'docs/tally-demo/index.html'
IMAGES = ROOT / 'docs/rooms/img'


CSP = "default-src 'self' data: blob:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'none'"


def source(path=None):
    path = Path(path) if path else ROOT / CLIENT
    raw = path.read_bytes() if path.is_file() else b''
    if not raw or blob(raw) != BLOB:
        if path != ROOT / CLIENT:
            raise ValueError('Unrecognised Tally client. Check the pinned revision.')
        try:
            raw = subprocess.check_output(['git', 'show', PIN + ':' + CLIENT], cwd=ROOT)
        except subprocess.CalledProcessError as e:
            raise SystemExit(f'Fetch the reference once: git fetch origin {PIN}') from e
    if blob(raw) != BLOB:
        raise ValueError('Tally reference changed. Review and pin it intentionally.')
    return raw.decode()


def blob(data):
    # Git object identity, for reproducible provenance.
    return hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest()


def build(spec, client=None):
    import re
    if not re.fullmatch('[a-z][a-z0-9-]+', spec['id']):
        raise ValueError('Invalid world ID')
    html = source(client)
    boot = 'netWhenIn(caseInit);'
    if html.count(boot) != 1:
        raise ValueError('Guest entry point changed')
    # Separate the rehearsal's storage and broadcast keys before the guest starts.
    html = html.replace('trail-demo-gmq-', 'gmq-rehearsal-' + spec['id'] + '-')
    data = json.dumps(spec, ensure_ascii=True).replace('<', r'\u003c')
    code = '\n'.join((HERE / f).read_text() for f in ('world.js', 'items.js', 'room-controls.js', 'shell.js'))
    return html.replace(boot, code + '\nconst rehearsal = startWorld(' + data + ');')


def asset(url, images=IMAGES):
    path = unquote(urlsplit(url).path)
    if not path.startswith('/rooms/img/'):
        return None
    p = (images / path[len('/rooms/img/'):]).resolve()
    if p.is_relative_to(images.resolve()) and p.suffix in ('.webp', '.png', '.jpg') and p.is_file():
        return p
    # The same original prop lives with the demo on the default branch.
    if path == '/rooms/img/tally/welcome-crate.png':
        alternate = images.parent.parent / 'tally-demo/art/welcome-crate.png'
        if alternate.is_file():
            return alternate


def serve(html, images, port):
    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path == '/demo/':
                body, kind = html.encode(), 'text/html; charset=utf-8'
            elif (p := asset(self.path, images)):
                body, kind = p.read_bytes(), mimetypes.guess_type(p.name)[0]
            else:
                return self.send_error(404)
            self.send_response(200)
            self.send_header('Content-Type', kind)
            self.send_header('Content-Length', str(len(body)))
            self.send_header('Content-Security-Policy', CSP)
            self.end_headers()
            self.wfile.write(body)

    with ThreadingHTTPServer(('127.0.0.1', port), Handler) as server:
        print(f'http://127.0.0.1:{server.server_port}/demo/', flush=True)
        server.serve_forever()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('world', type=Path, nargs='?', default=HERE/'example.json')
    parser.add_argument('--client', type=Path)
    parser.add_argument('--images', type=Path, default=IMAGES)
    parser.add_argument('--port', type=int, default=8765)
    args = parser.parse_args()
    if not args.images.is_dir():
        parser.error('Check out docs/rooms/img or pass --images DIR')
    serve(build(json.loads(args.world.read_text()), args.client), args.images, args.port)
