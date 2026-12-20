"""Build one independent copy of the same controls for a phone playtest."""
import argparse
from pathlib import Path
here=Path(__file__).resolve().parent

def build():
    rules=(here.parents[1]/'discoveries/lock.js').read_text().split('function cannonLock(){')[0]
    return """<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<title>Launch Bay · Practice cannons</title>
<style>
body{margin:0;display:grid;place-items:center;min-height:100dvh;background:radial-gradient(circle at 20% 25%,#164261,#041323 72%);color:white}
#closeLook{overflow:auto}
"""+(here/'stand.css').read_text()+"""
</style></head><body><main id="closeLook"><div id="range"></div></main><script>
"""+rules+(here/'range.js').read_text()+(here/'stand.js').read_text()+"""
const key='kis-practice-cannons-v1';
function write(g){try{localStorage.setItem(key,JSON.stringify(g))}catch{}}
function play(g){
 write(g);
 mountRange(document.getElementById('range'),g,{write,newCode:()=>play(makeLock())});
}
let previous;
try{previous=JSON.parse(localStorage.getItem(key))}catch{}
play(previous||makeLock());
</script></body></html>"""

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    parser.parse_args().output.write_text(build())
