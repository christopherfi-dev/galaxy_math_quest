"""Build one responsive Star Map, with the same ship and rules as the station."""
from pathlib import Path
import base64,sys
here=Path(__file__).resolve().parent
ship=base64.b64encode((here.parent/'story/ship.webp').read_bytes()).decode()
js='\n'.join((here/n).read_text() for n in ['routes.js','sky.js','flight.js'])
html="""<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Star Map · Galaxy Math Quest</title>
<style>
*{box-sizing:border-box}
body{min-height:100svh;margin:0;display:grid;place-items:center;background:radial-gradient(ellipse at 45% 0,#1a405e 0,#0c213d 57%,#07152b);color:#eef8ff;font:600 17px/1.3 system-ui,sans-serif}
main{width:min(94vw,936px);padding:14px 0}
footer{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #375572;margin-top:12px;padding-top:10px}
footer span{font-size:14px;color:#b8cfe3}
#tripDemo footer button{font-size:15px;background:#113050}
"""+(here/'flight.css').read_text()+"""</style>
<main id="tripDemo"><div id="closeLook"></div>
<footer><span>KIS Station · Practice</span><button id="again">New trip</button></footer></main>
<script>"""+js+"""
const key='gmq-starmap-trial-01',panel=document.getElementById('closeLook'),ship='data:image/webp;base64,"""+ship+"""';
let model,view;
try{model=GMQRoutes.restore(JSON.parse(localStorage.getItem(key)))}catch{}
function show(d){
 model=d;view?.suspend();panel.replaceChildren();
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(model))}catch{}};
 save();view=mountStarMap(panel,d,ship,save);
}
show(model||GMQRoutes.example());
document.getElementById('again').onclick=()=>{
 if(!model.filled&&(model.tries.length||model.answers.flat().some(Boolean))&&
    !confirm('Leave this trip and start a new one?'))return;
 show(GMQRoutes.fresh());
};
</script></html>"""
Path(sys.argv[1]).write_text(html)
