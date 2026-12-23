"""Check the guest against both Git trees and the browser-tested bytes."""
import hashlib
from pathlib import Path
import subprocess
import sys

here = Path(__file__).resolve().parent
live = sys.argv[1]
route = 'docs/kis-dev/locker/index.html'

def git(*args):
    return subprocess.check_output(['git',*args],cwd=here)

guest = (here/'Locker.html').read_bytes()
assert hashlib.sha256(guest).hexdigest()==(here/'build.log').read_text().strip().split()[-1]
assert git('show','HEAD:checks/kis01/archive/2026-12-23-locker/Locker.html') == guest
assert git('show',live+':'+route)==guest
assert git('diff','--name-only',live+'^',live).decode().splitlines()==[route]
for protected in ['docs/kis-dev/index.html','docs/kis-dev/tess/index.html','docs/kis-dev/samples/index.html','docs/index.html','docs/tally-demo/index.html','docs/kis-demo/index.html']:
    assert git('rev-parse',live+'^:'+protected)==git('rev-parse',live+':'+protected),protected
print('Single changed route',route,live)
print('Same browser-tested, archived and Pages file',hashlib.sha256(guest).hexdigest())
print('Unchanged main guest, Tess, samples, class, Tally and older KIS')
print('https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/locker/?v='+live[:8])
