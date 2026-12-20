"""Build a standalone guest from the same heat scanner used in Engine Bay."""
from pathlib import Path
import sys

here=Path(__file__).resolve().parent
def src(name):
    return (here/name).read_text()

html="""<!DOCTYPE html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Engine Bay · Heat scan</title>
<style>
body{margin:0;background:radial-gradient(ellipse at 50% 0,#1b4058,#061426 85%);color:#f5fbff;font:600 17px system-ui,sans-serif;min-height:100svh;display:grid;place-items:center}
main{width:min(94vw,930px);padding:12px 0}
footer{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #34536a;margin-top:10px;padding-top:8px}
footer span{color:#b8dae6;font-size:15px}
footer button{font:inherit;font-size:16px;background:#183649;color:white;border:1px solid #638aa2;border-radius:12px;min-height:46px;cursor:pointer;padding:6px 12px}
"""+src('heat.css')+"""</style>
<main><div id="closeLook"></div>
<footer><span>KIS Station · Practice</span><button id="again">New scan</button></footer>
</main>
<script>"""+src('heat.js')+src('scan.js')+"""
const key='gmq-heat-practice-01',box=document.getElementById('closeLook');
let d;
try{d=GMQHeat.restore(JSON.parse(localStorage.getItem(key)))}catch{}
function show(scan){
 d=scan;d.started=true;
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(d))}catch{}};
 save();box.replaceChildren();mountHeat(box,d,save);
}
show(d||GMQHeat.example());
document.getElementById('again').onclick=()=>{
 if((!GMQHeat.cool(d)||d.stage==='double')&&(d.bars.some(Boolean)||d.tries.length)&&
    !confirm('Leave this scan and start a new one?'))return;
 show(GMQHeat.fresh());
};
</script></html>"""
Path(sys.argv[1]).write_text(html)
