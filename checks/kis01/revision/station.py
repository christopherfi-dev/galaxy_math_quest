"""Restore the original controls and hook the student systems into the F/G room engine."""
from pathlib import Path

def source(name):
    return Path(__file__).with_name(name).read_text()

def restore(html):
    def patch(before, after):
        nonlocal html
        assert html.count(before)==1, before
        html=html.replace(before,after)
    patch("#flightDock,#writeBtn{display:none}", source("station.css")+"\n#flightDock,#writeBtn{display:none}")
    # Move the real buttons. Keep the class client's dot, counts, events and ARIA.
    patch("const n = menuCounts(); document.querySelectorAll('#menu .mbtn')",
          "const n = menuCounts(); document.querySelectorAll('#menu .mbtn,#tbrief .mbtn')")
    patch("body.onCase:not([data-tray=\"more\"]) #panels",
          "body.onCase:not([data-tray=\"more\"]):not([data-tray=\"quick\"]) #panels")
    patch(" $('acts').onclick=()=>tray('actions');", """ $('tbrief').append($('m_ship'),$('m_cards'));
 for(const button of [$('m_ship'),$('m_cards')]){
   button.addEventListener('click',e=>{
     e.stopImmediatePropagation();
     if(READ.open||widget)return;
     if(MENU.open===button.dataset.m)return fold();
     tray('quick');
     body.dataset.tray='quick';
     menuOpen(button.dataset.m);
   },true);
 }
 $('acts').onclick=()=>tray('actions');""")
    patch("if (el && el.scrollIntoView) setTimeout(() => el.scrollIntoView({ block: 'nearest' }), 30);",
          """if (el) requestAnimationFrame(()=>{ const side=$('side');
      if(side.contains(el))side.scrollTop=0;
    });""")
    patch("placeObjects(plan);installPip(plan);", "placeObjects(plan);installPip(plan);\n"+source('launch.js')+"\n")
    patch(" drawPipProps(id,place);", " drawPipProps(id,place);\n if(id==='launch')trainingScreen(place);")
    patch("   if(key==='tools')symbol=cupboardArt();", """   if(id==='launch'&&key==='door')continue;
   if(key==='tools')symbol=cupboardArt();""")
    patch(next(line for line in html.splitlines() if line.startswith('<link rel="stylesheet" href="https://fonts.googleapis')), '')
    patch("   if(objectCommand(text))return true;", """   if(/^(battle|practice battle|training screen|launch)$/.test(text)){
     visitLaunch(text==='launch'?'console':'trainer');return true;
   }
   if(objectCommand(text))return true;""")
    patch("   if(!selected && p.id==='drones')", """   if(p.id==='trainer'){
     if(selected){selected=null;clearPick();tSay('The screen responds to a tap.');return true}
     batPanel();return true;
   }
   if(!selected && p.id==='console'){flightDesk();return true}
   if(!selected && p.id==='drones')""")
    patch("if(module.added&&module.count===5)return 'All five parts are fitted! Your ship has power.';",
          """if(module.added&&module.count===5)return s.room==='launch'?'Your ship is ready. Tap the star on the flight desk when you want to fly.':
   'All five parts are fitted! You can stay here or fly from Launch Bay.';""")
    # Avoid mapping the hidden old KIS station to this game's painted rooms.
    patch("S = load(); if (S.mode === 'star')", """S = load();
if(S.kisHome)location.replace('flight.html');
if (S.mode === 'star')""")
    patch('const rehearsal=(function(giveCard,storeShip){','const rehearsal=S.kisHome?null:(function(giveCard,storeShip){')
    patch('})(card,save);kisBegin();', '})(card,save);if(rehearsal)kisBegin();')
    patch("  { const cb = $('cardbook'); if (cb) cb.onclick = cardsBook; }", """  { const cb = $('cardbook'); if (cb) cb.onclick = cardsBook; }
  const train=document.createElement('button');
  train.type='button';train.className='btn quiet';train.id='walkBattle';
  train.textContent='Practice in Launch Bay';
  train.onclick=()=>{if(widget||READ.open)return;menuOpen(null);delete document.body.dataset.tray;act('battle');};
  if($('cardbook'))$('cardbook').parentElement.append(' ',train);else $('cards').append(train);""")
    return html
