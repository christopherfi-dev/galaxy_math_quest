"""Export the same chart and story used by the Navigation Bay screen."""
from pathlib import Path
import sys
from scout_art import scout_art
here=Path(__file__).resolve().parent
scripts=scout_art()+'\n'.join((here/f).read_text() for f in ['route.js','pictures.js','game.js'])
html="""<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Scout’s last photo · Galaxy Math Quest</title>
<style>
body{margin:0;background:radial-gradient(ellipse at 30% 22%,#1a4262,#06152c 80%);color:#edf9ff;font:600 16px system-ui,sans-serif;min-height:100svh;display:grid;place-items:center}
main{width:min(94vw,960px);padding:6px 0}
footer{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #34536a;margin-top:8px;padding-top:6px}
footer span{color:#b8dae6;font-size:14px}
"""+(here/'game.css').read_text()+"""</style>
<main id="signalDemo"><div id="closeLook"></div>
<footer><span>Coordinate Plotting · Practice</span><button id="again">New plan</button></footer></main>
<script>"""+scripts+"""
const key='gmq-navigation-signal-01',box=document.getElementById('closeLook');
let model,view;
try{model=GMQSignal.restore(JSON.parse(localStorage.getItem(key)))}catch{}
function show(d){
 model=d;view?.stop();box.replaceChildren();
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(d))}catch{}};
 save();view=mountSignal(box,d,save);
}
show(model||GMQSignal.example());
document.getElementById('again').onclick=()=>{
 if((model.opened||model.stops.length||model.marks.length||model.entry.some(n=>n!==null))&&GMQSignal.day(model)>0&&!confirm('Start a new flight plan? This clears your route.'))return;
 show(GMQSignal.fresh());
};
</script></html>"""
Path(sys.argv[1]).write_text(html)
