"""Offline practice. The station runs the same model, instruments and controls."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
html="""<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Emergency Power · Galaxy Math Quest</title>
<style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:radial-gradient(ellipse at 31% 10%,#1a4763,#07142a 80%);color:#ecf7ff;font:650 16px system-ui,sans-serif}
main{width:min(95vw,980px);padding:6px 0}
footer{margin-top:12px;border-top:1px solid #375a77;padding:8px 0;color:#afcde2;font-size:14px}
"""+(here/'bay.css').read_text()+"""</style>
<main><div id="closeLook"></div><footer>Power Bay · KIS</footer></main>
<script>"""+'\n'.join((here/f).read_text() for f in ['../swap/illustrations.js','model.js','panel.js','play.js'])+"""
const quick=new URLSearchParams(location.search).get('try')==='tray';
const key='gmq-emergency-air-01'+(quick?'-tray':'');
let drill;
try{drill=GMQAir.restore(JSON.parse(localStorage.getItem(key)))}catch{}
if(!drill){
 drill=GMQAir.fresh();
 // A separate teacher preview, with the opening reserve already counted.
 if(quick)for(const k of ['2','3','2','send'])GMQAir.act(drill,k);
}
mountAir(document.getElementById('closeLook'),drill,()=>{
 try{localStorage.setItem(key,JSON.stringify(drill))}catch{}
},true);
</script></html>"""
Path(sys.argv[1]).write_text(html)
