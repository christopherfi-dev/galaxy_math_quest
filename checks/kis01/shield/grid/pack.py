"""Make an offline copy of the Energy Grid used in the Shield Bay guest."""
import argparse
from pathlib import Path

here=Path(__file__).resolve().parent

def build():
    return """<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>Shield Bay · Energy Grid</title>
<style>
body{margin:0;display:grid;place-items:center;min-height:100vh;min-height:100dvh;background:radial-gradient(circle at 20% 25%,#164261,#041323 72%);color:white}
"""+(here.parent/'repair/repair.css').read_text()+(here/'grid.css').read_text()+"""
</style></head><body><main id="closeLook"><div id="gridPanel"></div></main><script>
"""+'\n'.join((here/f).read_text() for f in ('model.js','ship.js','desk.js'))+"""
// A private, standalone review link can start on the second job. It
// never reads or writes the full exercise or the station's progress.
const cargoOnly=location.hash==='#cargo';
const key=cargoOnly?'kis-backup-cargo-01':'kis-backup-grid-01';
function write(m){try{localStorage.setItem(key,JSON.stringify(m))}catch{}}
function play(m){
 write(m);
 mountGrid(document.getElementById('gridPanel'),m,{write,replay:()=>play(BackupGrid.fresh(cargoOnly?1:0))});
}
let previous;
try{previous=JSON.parse(localStorage.getItem(key))}catch{}
const saved=BackupGrid.restore(previous);
play(cargoOnly&&saved.job!==1?BackupGrid.fresh(1):saved);
window.addEventListener('hashchange',()=>location.reload());
</script></body></html>"""

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    parser.parse_args().output.write_text(build())
