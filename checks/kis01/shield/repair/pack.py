"""Make an offline copy of the repair used in the Arrival Dock guest."""
import argparse
from pathlib import Path

here=Path(__file__).resolve().parent

def build():
    return """<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>Shuttle 3 · Shield repair</title>
<style>
body{margin:0;display:grid;place-items:center;min-height:100vh;min-height:100dvh;background:radial-gradient(circle at 20% 25%,#164261,#041323 72%);color:white}
"""+(here/'repair.css').read_text()+"""
</style></head><body><main id="closeLook"><div id="repairPanel"></div></main><script>
"""+'\n'.join((here/f).read_text() for f in ('model.js','shuttle.js','desk.js'))+"""
// Standalone review shortcut. The walking guest always starts with the damage.
const shareOnly=location.hash==='#share';
const key=shareOnly?'kis-shuttle-sharing-01':'kis-shuttle-repair-01';
function newRound(offset=0){
 const m=ShuttleRepair.fresh(offset);
 if(shareOnly){
   m.phase='share';m.levels.fill(ShuttleRepair.left/ShuttleRepair.sections);
   m.reserve=ShuttleRepair.missing;
 }
 return m;
}
function write(m){try{localStorage.setItem(key,JSON.stringify(m))}catch{}}
function play(m){
 write(m);
 mountRepair(document.getElementById('repairPanel'),m,{
   write,replay:()=>play(newRound(Math.floor(Math.random()*5)))
 });
}
let previous;
try{previous=JSON.parse(localStorage.getItem(key))}catch{}
const saved=ShuttleRepair.restore(previous);
play(shareOnly&&saved.phase!=='share'&&!ShuttleRepair.complete(saved)?newRound():saved);
window.addEventListener('hashchange',()=>location.reload());
</script></body></html>"""

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    parser.parse_args().output.write_text(build())
