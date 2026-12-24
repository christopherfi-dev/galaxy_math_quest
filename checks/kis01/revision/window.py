"""The Observatory window answers, and a closer look shows Marc's nebula painting."""
from pathlib import Path
import base64

VIEW = Path(__file__).resolve().parent.parent / "archive/2026-12-23-h/window.webp"
# Proposed to Marc on 23 December.
SEE = "This is the Observatory, a room for watching the sky. A green cloud glows far beyond the glass."
CLOSER = "It’s a nebula, a giant cloud of gas and dust. New stars are being born inside it."


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new, 1)

    patch(" plan.rooms.ks_mess.spots.push({id:'skyline',", """ plan.rooms.ks_survey.spots.push({id:'nebula',name:'Window',words:['window','nebula','cloud','sky','stars'],text:'A green cloud glows beyond the glass.',
   box:[640,84,1376,330],stand:[1000,560],face:'back'});
 plan.rooms.ks_mess.spots.push({id:'skyline',""")
    patch("||p.id==='skyline')){", "||p.id==='skyline'||p.id==='nebula')){")
    patch(" if(id==='earth'||id==='skyline')return", " if(id==='nebula')return ['" + SEE + "',{'Look closer':lookSky}];\n if(id==='earth'||id==='skyline')return")
    patch(".starPilot .unit{font-size:19px}", """.starPilot .unit{font-size:19px}
dialog#closeLook:has(.skyView){width:min(96vw,980px,calc((100dvh - 190px)*16/9));max-height:97dvh}
.skyView{display:block;width:100%;aspect-ratio:16/9;border-radius:14px;margin-bottom:10px}""")
    uri = "data:image/webp;base64," + base64.b64encode(VIEW.read_bytes()).decode()
    patch("function lookHome(){", """const nebulaView='""" + uri + """';
function lookSky(){
 present(()=>{
   say('""" + CLOSER + """',[leave]);
   const view=new Image();
   view.src=nebulaView;
   view.alt='A glowing green cloud in space. Bright new stars shine inside it.';
   view.className='skyView';
   $('actions').prepend(view);
 });
}
function lookHome(){""")
    return html
