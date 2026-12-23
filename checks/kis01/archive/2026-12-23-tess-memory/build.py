"""Build the painted KIS guest beside this script using archived inputs."""
import base64
import hashlib
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

here = Path(__file__).resolve().parent
station = here.parents[1]
client = here.parent/'2026-12-21-conductor'/ 'tally-client.html'
guest = here / 'Tess.html'

def check(data, expected, name):
    actual = hashlib.sha256(data).hexdigest()
    if actual != expected:
        raise SystemExit(f'{name} differs from the handoff. Observed {actual}. Check revision before drawing conclusions.')
    print('MATCH', name, len(data), actual)

def rebuild():
    check(client.read_bytes(), '8907d3e174658d7590cf6f9b11a4fc24ac5785eb6ef1e37558a96b248999e7b2', 'pinned Tally input')
    old = (here.parent/'2026-12-21-flight'/'KIS-Cadet.html').read_bytes()
    check(old, '8e52c5960b2c56ef5b7f02dfa6972a330318eb7ba524c07121a42fbb25910f1c', 'old guest containing the cadets and robot')
    art = json.JSONDecoder().raw_decode(old.decode().split('const roomArt=',1)[1])[0]
    with TemporaryDirectory() as temp:
        images = Path(temp)
        for key, uri in art.items():
            if key.startswith('cadet_') or key == 'robot':
                (images / (key+'.webp')).write_bytes(base64.b64decode(uri.split(',',1)[1]))
        built = images/'Tess.html'
        subprocess.run([sys.executable, '-B', str(station/'connected'/'pack.py'),
                        '--client', str(client), '--images', temp, '--fresh', '--painted', '--tess', '--tess-memory', str(built)],
                       check=True, cwd=station/'connected')
        guest.write_bytes(built.read_bytes())
        print(guest, hashlib.sha256(guest.read_bytes()).hexdigest())

if __name__ == '__main__':
    rebuild()
