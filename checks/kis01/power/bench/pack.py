"""A standalone practice with the same board as the guest bench."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
html="""<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Power the ship · Galaxy Math Quest</title>
<style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:radial-gradient(ellipse at 30% 10%,#204d66,#07142a 77%);color:#ebf7ff;font:650 16px system-ui,sans-serif}
main{width:min(95vw,990px);padding:6px 0}
footer{margin-top:10px;border-top:1px solid #36546c;padding-top:9px;color:#a9c7dc;font-size:14px;display:flex;justify-content:space-between;align-items:center}
#again{padding:9px;color:#edf9ff;background:#123351;border-radius:12px;border:1px solid #7fb0c5;min-height:44px;font:inherit}
"""+(here/'bench.css').read_text()+"""</style>
<main><div id="closeLook"></div><footer>Power Allocation · Practice<button id="again" hidden>Play again</button></footer></main>
<script>"""+'\n'.join((here/f).read_text() for f in ['model.js','pictures.js','bench.js'])+"""
const key='gmq-power-bench-01',box=document.getElementById('closeLook'),again=document.getElementById('again');
let model,desk;
try{model=GMQAllocation.restore(JSON.parse(localStorage.getItem(key)))}catch{}
function start(d){
 model=d;desk?.stop();box.replaceChildren();
 function save(){again.hidden=!model.done;try{localStorage.setItem(key,JSON.stringify(model))}catch{}}
 desk=mountAllocation(box,model,save);save();
}
start(model||GMQAllocation.fresh());again.onclick=()=>start(GMQAllocation.fresh());
</script></html>"""
Path(sys.argv[1]).write_text(html)
