"""Pack the standalone trial from the same module as Navigation Bay."""
from pathlib import Path
import sys,base64
here=Path(__file__).resolve().parent
ship=base64.b64encode((here.parents[1]/'story/ship.webp').read_bytes()).decode()
scripts='\n'.join((here/f).read_text() for f in ['fuel.js','instruments.js','simulator.js'])
html="""<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fuel Calculation · Galaxy Math Quest</title>
<style>
body{margin:0;background:radial-gradient(ellipse at 46% 0,#1b4058,#061426 85%);color:#f5fbff;font:600 17px system-ui,sans-serif;min-height:100svh;display:grid;place-items:center}
main{width:min(94vw,894px);padding:10px 0}
footer{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #34536a;margin-top:10px;padding-top:7px}
footer span{color:#b8dae6;font-size:15px}
"""+(here/'simulator.css').read_text()+"""</style>
<main id="fuelDemo"><div id="closeLook"></div>
<footer><span>Fuel Calculation · Practice</span><button id="again">New map</button></footer></main>
<script>"""+scripts+"""
const key='gmq-nav-fuel-01',box=document.getElementById('closeLook'),ship='data:image/webp;base64,"""+ship+"""';
let model,view;
try{model=GMQFuel.restore(JSON.parse(localStorage.getItem(key)))}catch{}
function show(d){
 model=d;view?.stop();box.replaceChildren();
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(d))}catch{}};
 save();view=mountFuel(box,d,ship,save);
}
show(model||GMQFuel.example());
document.getElementById('again').onclick=()=>{
 if(model.winner===null&&(model.active!==null||model.flights.some(f=>f.attempts.length))&&
   !confirm('Start a new map? This clears all five routes.'))return;
 show(GMQFuel.fresh());
};
</script></html>"""
Path(sys.argv[1]).write_text(html)
