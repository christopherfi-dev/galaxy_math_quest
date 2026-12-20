"""Portable version of the Cargo Load activity used inside Navigation Bay."""
from pathlib import Path
import argparse
here=Path(__file__).resolve().parent
def build():
    return """<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>Navigation Bay · Cargo lift</title><style>
body{margin:0;display:grid;place-items:center;min-height:100vh;min-height:100dvh;background:radial-gradient(circle at 20% 25%,#164261,#041323 72%);color:white}
"""+(here.parents[1]/'shield/repair/repair.css').read_text()+(here/'lift.css').read_text()+"""
</style></head><body><main id="closeLook"><div id="cargoPanel"></div></main><script>
"""+'\n'.join((here/f).read_text() for f in ('model.js','crates.js','desk.js'))+"""
const example=location.hash==='#swap';
const key='kis-cargo-lift-01'+(example?'-swap':'');
function write(m){try{localStorage.setItem(key,JSON.stringify(m))}catch{}}
function play(raw){
 const m=CargoLift.restore(raw||(example?{load:CargoLift.example}:{}));
 write(m);
 mountCargo(document.getElementById('cargoPanel'),m,{write,replay:()=>play()});
}
let previous;
try{previous=JSON.parse(localStorage.getItem(key))}catch{}
play(previous);
window.addEventListener('hashchange',()=>location.reload());
</script></body></html>"""
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    parser.parse_args().output.write_text(build())
