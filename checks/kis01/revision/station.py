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
    # The F/G room study forced every new pilot past the opening. Keep its
    # direct Dock route for testing. The private root plays the existing introduction.
    patch("if(!S.kisOpening){S.cadet=1;S.kisOpening='done'}",
          """if(S.kisOpening===undefined && !S.tally?.world && !S.kisHome &&
   /^https?:$/.test(location.protocol) && location.pathname==='/Station.html'){
  S.cadet=S.cadet||1;S.kisOpening='done';
}""")
    # Limit the dark strip below the near view without shifting the floor or cropping a door.
    patch('height:min(100dvh - 174px, calc(69vw + 153px))!important;',
          'height:min(100dvh - 174px, calc(65.25vw + 135px))!important;')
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
    patch('function save() { if(!kisTab.current())return;', 'function save() { if(S?.kisHome||!kisTab.current())return;')
    patch('<p class="eyebrow">Launch Bay · training screen</p><h3>Practice battles</h3>', '<p class="eyebrow" id="trainingChoices" data-top>Launch Bay · training screen</p><h3>Practice battles</h3>')
    patch('  if (half) h += `<p>Your last battle', '''  if (own) h += batShip() ? '<p class="note">With your own cards, you fly ' + esc(S.ship || 'your ship') + ' with all five fitted parts.</p>' :
    '<p class="note">Finish fitting all five parts at the Dock to fly your ship in battle.</p>';
  if (half) h += `<p>Your last battle''')
    # TASKWORD belongs to the student game. Keep the same keys and pictures,
    # updating the child's memory of the jobs whose setting has changed.
    patch("const trainingPack={", """const kisMoments={
 core:'You counted sockets by shape to fit the engine plugs.',
 species:'You made a bar graph to find the hottest pipe.',
 drones:'You used odd and even numbers to aim the practice cannons.',
 racks:'You made pairs of shots for the two cannons.',
 hop:'You used coordinates to follow Scout’s photos.',
 blocks:'You regrouped hundreds, tens and ones to keep the air moving.'
};
const trainingPack={
 remember(pilot,id){
   const word=TASKWORD[id];
   if(!word||!WORDBOOK[word[0]]||pilot.words?.[word[0]])return false;
   (pilot.words??={})[word[0]]={m:kisMoments[id]||word[2],t:Date.now()};
   return true;
 },""")
    patch("   const before=count();\n   const logs=", "   let learned=false;\n   const before=count();\n   const logs=")
    patch("       deal(job);", "       deal(job);\n       if(training.remember?.(pilot,job))learned=true;")
    patch("   if(n!==before||earned||pilot.log?.length>logs||dealt)savePilot();",
          "   if(learned||n!==before||earned||pilot.log?.length>logs||dealt)savePilot();")
    # Classroom alternatives are off by default, as in the student client.
    patch("function startSlip(id) {", "function startSlip(id, onPass) {")
    patch("pass = () => taskWon(id, 'Real-life task'", "pass = () => onPass ? onPass() : taskWon(id, 'Real-life task'")
    patch("function creditPower(){",source('hands-on.js')+"\nfunction creditPower(){")
    patch("   if(!selected&&jobs[p.id])pausePipErrand();", """   if(!selected&&classroomWork(p.id))return true;
   if(!selected&&jobs[p.id])pausePipErrand();""")
    patch("   const row={task:id,what,room,skill,result:'Completed'};", """   const row={task:id,what,room,skill,result:'Completed'};
   if(pilot.kisClasswork?.[id]){
     log.push({...row,skill:'Real-life task',result:'Confirmed by teacher',classroom:true});
     return;
   }""")
    patch("owned.push(cards.record(card,why,{st:1,task:id}));",
          """const reason=pilot.kisClasswork?.[id]?'For completing '+what+' in class.':why;
   owned.push(cards.record(card,reason,{st:1,task:id}));""")
    patch("S.done.alloc?'Earth heard the radio call.':''", """S.done.alloc?(S.kisClasswork?.alloc?'You powered four systems in class.':'Earth heard the radio call.'):''""")
    # Avoid mapping the hidden old KIS station to this game's painted rooms.
    patch("S = load(); if (S.mode === 'star')", """S = load();
if(S.kisHome)location.replace('flight.html'+(REALON.on?'?real':''));
if (S.mode === 'star')""")
    patch('const rehearsal=(function(giveCard,storeShip){','const rehearsal=S.kisHome?null:(function(giveCard,storeShip){')
    patch('})(card,save);kisBegin();', '''})(card,save);
if(rehearsal){
  kisBegin();
  // The flight client sets this flag only on a completed return. Consume it
  // after reconciling the station finds, without repeating on normal loads.
  if(S.kisDocked && kisTab.current()){
    delete S.kisDocked;
    save();
    tSay('You dock at the KIS Station. Everything is as you left it.'+
      (stationLeft()?' Some secrets may still be hidden here.':''),[['OK',()=>{}]]);
  }
}''')
    patch("  { const cb = $('cardbook'); if (cb) cb.onclick = cardsBook; }", """  { const cb = $('cardbook'); if (cb) cb.onclick = cardsBook; }
  const train=document.createElement('button');
  train.type='button';train.className='btn quiet';train.id='walkBattle';
  train.textContent='Practice in Launch Bay';
  train.onclick=()=>{if(widget||READ.open)return;menuOpen(null);delete document.body.dataset.tray;act('battle');};
  if($('cardbook'))$('cardbook').parentElement.append(' ',train);else $('cards').append(train);""")
    return html
