"""A standalone practice with the same board as the guest bench."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
html="""<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Battery swap · Galaxy Math Quest</title>
<style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:radial-gradient(ellipse at 30% 10%,#204d66,#07142a 77%);color:#ebf7ff;font:650 16px system-ui,sans-serif}
main{width:min(95vw,990px);padding:6px 0}
footer{margin-top:10px;border-top:1px solid #36546c;padding-top:9px;color:#a9c7dc;font-size:14px;display:flex;justify-content:space-between;align-items:center}
#again{padding:9px;color:#edf9ff;background:#123351;border-radius:12px;border:1px solid #7fb0c5;min-height:44px;font:inherit}
"""+(here/'swap.css').read_text()+"""</style>
<main id="swapDemo"><div id="closeLook"></div><footer>Power Bay · KIS<button id="again" hidden>Play again</button></footer></main>
<script>"""+'\n'.join((here/f).read_text() for f in ['model.js','crew.js','illustrations.js','play.js'])+"""
const key='gmq-power-swap-01',box=document.getElementById('closeLook'),again=document.getElementById('again');
// A direct mission review has its own save and never credits the station or practice.
const review=new URLSearchParams(location.search).get('crew');
const pair=review==='pair',direct=pair||review==='1';
const linkKey=key+(pair?'-pair':direct?'-crew-only':'-crew');
let model,desk,radio;
try{
 if(!direct)model=GMQSwap.restore(JSON.parse(localStorage.getItem(key)));
 radio=GMQRadio.restore(JSON.parse(localStorage.getItem(linkKey)));
}catch{}
function start(d,r){
 model=d;radio=r;desk?.stop();box.replaceChildren();
 if(direct)GMQRadio.act(radio,'mission');
 // Separate preview of the last two, with the first three already powered.
 if(pair&&!radio.order.length){
   for(const i of [0,1,2]){
     GMQRadio.act(radio,'bot'+i);
     for(const digit of String(GMQRadio.task(radio).answer))GMQRadio.act(radio,digit);
     GMQRadio.act(radio,'send');GMQRadio.act(radio,'crew');
   }
 }
 function save(){
   again.hidden=!radio.reply;
   try{
     if(!direct)localStorage.setItem(key,JSON.stringify(model));
     localStorage.setItem(linkKey,JSON.stringify(radio));
   }catch{}
 }
 desk=mountSwap(box,model,save,radio);save();
}
start(model||GMQSwap.example(),(direct||model?.done)&&radio||GMQRadio.make());
again.onclick=()=>start(GMQSwap.fresh(),GMQRadio.varied());
</script></html>"""
Path(sys.argv[1]).write_text(html)
