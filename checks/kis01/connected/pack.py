"""Assemble the walking design study from the pinned Tally guest and the picture story."""
import argparse,base64,json,sys
from pathlib import Path
here=Path(__file__).resolve().parent
shared=here.parents[2]/'mechanics'
story=here.parent/'discoveries'
sys.path.insert(0,str(shared))
from preview import source, IMAGES
from draw import draw_script

def build(client=None,images=IMAGES,arrival=False,fresh=False,breakfast=False,painted=False):
    html=source(client).replace('trail-demo-gmq-', 'gmq-rehearsal-kis-connected-01-')
    if painted:
        from card_language import adapt
        html=adapt(html)
    def once(old,new):
        nonlocal html
        assert html.count(old)==1,old
        html=html.replace(old,new)
    # KIS waits for all panels to close before showing a card. Fold the
    # active panel with its tray, including outside taps and switching to Actions.
    once("const fold=()=>{left.replaceChildren();",
         "const fold=()=>{if(MENU.open)menuOpen(null);left.replaceChildren();")
    # Let Pip speak after the second card has actually been collected.
    after_card='drawCards(); drawStatus(); if (GMQCards.unseen(S.cards).length) cardsSoon(); });'
    once(after_card,after_card.replace('cardsSoon();','cardsSoon(); else rehearsal.afterCard(c);'))
    # Guard both save records in this private guest, including the Tally
    # reload helper which can answer another tab's request for a lost save.
    once('let S, widget = null;', (here/'guest-tab.js').read_text()+'\nlet S, widget = null;')
    once('function save() { try { invCheckUse();', 'function save() { if(!kisTab.current())return;try { invCheckUse();')
    once('localStorage.setItem(KEY, j); saveCh.postMessage', 'if(!kisTab.store(KEY,j))return; saveCh.postMessage')
    once('localStorage.setItem(KEY, m.have); sessionStorage', 'if(!kisTab.store(KEY,m.have))return; sessionStorage')
    once('localStorage.setItem(KEY, j); } catch (e) {} try { sessionStorage', 'if(!kisTab.store(KEY,j))return; } catch (e) {} try { sessionStorage')
    pictures={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode()
              for p in sorted(images.glob('cadet_[1-8]_*.webp'))}
    assert all(f'cadet_{n}_front' in pictures for n in range(1,9))
    pictures['robot']='data:image/webp;base64,'+base64.b64encode((images/'robot.webp').read_bytes()).decode()
    pictures['dockShip']='data:image/webp;base64,'+base64.b64encode((here.parent/'story/ship.webp').read_bytes()).decode()
    if painted:
        assert fresh and not breakfast, 'Use --fresh --painted for the full first day'
        tiles=here/'paint/tiles'
        pictures['sizes']=json.loads((tiles/'sizes.json').read_text())
        for name in pictures['sizes']:
            pictures[name]='data:image/webp;base64,'+base64.b64encode((tiles/(name+'.webp')).read_bytes()).decode()
    if breakfast or painted:
        plate=here.parent/'archive/2026-12-21-art-review/dining-2.jpeg'
        pictures['breakfast']='data:image/jpeg;base64,'+base64.b64encode(plate.read_bytes()).decode()
    power=here.parent/'power'
    survey=here.parent/'survey'
    fuel=here.parent/'navigation/fuel'
    signal=here.parent/'navigation/signal'
    sys.path.insert(0,str(signal))
    from scout_art import scout_art
    drawing=(power/'air'/'bay.css').read_text()+(power/'swap'/'swap.css').read_text()+(signal/'game.css').read_text()+(fuel/'simulator.css').read_text()+(survey/'flight.css').read_text()+(here.parent/'engine/heat.css').read_text()+(power/'schematic.css').read_text().replace('.schematic','#closeLook .schematic')
    drawing+='\n'.join((here/f).read_text() for f in ('exhibit.css','coach.css','chance-lesson.css'))
    repair=here.parent/'shield/repair'
    drawing+=(repair/'repair.css').read_text()
    grid=here.parent/'shield/grid'
    drawing+=(grid/'grid.css').read_text()
    lift=here.parent/'navigation/cargo'
    drawing+=(lift/'lift.css').read_text()
    field=here.parent/'shield/asteroids'
    drawing+=(field/'field.css').read_text()
    practice_lock=here.parent/'weapons/lock'
    drawing+=(practice_lock/'stand.css').read_text()
    if painted:
        drawing+=(practice_lock/'patrol.css').read_text()+(here/'dock-paper.css').read_text()
    header='<meta charset="utf-8">'
    assert html.startswith(header)
    html=header+"""<meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <style>"""+drawing+(here/'close.css').read_text()+(here/'opening.css').read_text()+'</style><script>const roomArt='+json.dumps(pictures,separators=(',',':'))+';</script>'+html[len(header):]
    once('function bgSrc(name, bigW) {','function bgSrc(name, bigW) { if(window.stationRooms?.[name])return window.stationRooms[name];')
    once('function sprSrc(name) {','function sprSrc(name) { if(roomArt[name])return roomArt[name];')
    once('const invPic = (t, size) => {','const invPic = (t, size) => { if(window.stationIcons?.[t.id])return stationIcons[t.id];')
    # Keep the guest's actual cadet on screen while Tally slides the rooms.
    # The original arrival block still owns saves, map, camera and walk-in.
    once('function goThrough(ex, leftBy) {', (here/'doorway.js').read_text()+'\n  function goThrough(ex, leftBy) {')
    once('    to.style.transition = from.style.transition = \'transform .55s cubic-bezier(.45,.05,.35,1)\';',
         '    kisPassage(ex, function () {\n    to.style.transition = from.style.transition = \'transform .55s cubic-bezier(.45,.05,.35,1)\';')
    once('    setTimeout(function () {\n      to.style.transition = from.style.transition',
         '    }, function () {\n      to.style.transition = from.style.transition')
    once('walkTo(ex.walkIn[0], ex.walkIn[1]);\n    }, 570);', 'walkTo(ex.walkIn[0], ex.walkIn[1]);\n    });')
    once('litSprite(cadet[f], \'cadet\', S.room, S.x, S.y, h, true);',
         'litSprite(cadet[f], \'cadet\', S.room, S.x, S.y, h, true); if(crossing)crossing();')
    once("d._w = w; d.style.visibility = 'hidden';",
         "if(D.mask)d.style.clipPath=D.mask; d._w = w; d.style.visibility = 'hidden';")
    # Keep the existing Tally companion trail. This wheeled robot has no
    # jumping idle animation. Let a following robot yield taps to scenery.
    once('S.robotFlip, S.robotAwake ? -Math.abs(Math.sin(performance.now() / 160)) * 6 : 0','S.robotFlip, 0')
    once("var st = k === 'robot' ? [S.rx - 90, S.ry + 40]", "var st = k === 'robot' ? [S.rx - 132, S.ry + 40]")
    once('var k = hitThing(x, y);', '''var k = hitThing(x, y);
    if(k==='robot' && S.robotAwake && ROOMS[S.room].spots.some(sp=>(!sp.when||sp.when(S))&&inBox(x,y,sp.box)))k=null;''')
    # Reuse the guest chooser and the KIS shuttle animation, without the old distress plot.
    once('''${TWEBP.done ? `src="${TALLY_IMG}cadet_${n}_front.${TWEBP.ok ? 'webp' : 'png'}"` : `data-pic="${TALLY_IMG}cadet_${n}_front"`}''',
         'src="${roomArt["cadet_"+n+"_front"]}"')
    once("b = S.mode === 'arrive' ? 7 : S.beat;", "b = S.kisOpening==='ride'?7:S.kisOpening;")
    once("if (S.mode === 'intro' || S.mode === 'arrive') { drawIntro(dt);",
         "if (Number.isInteger(S.kisOpening) || S.kisOpening==='ride') { drawIntro(dt);")
    # Let the island photo sit on the same starfield without a cropped caption.
    camera=next(line for line in html.splitlines() if line.startswith('  else if (b === 2) { earth(w * .26'))
    once(camera,'  else if (b === 2) return;')
    once('else if (b === 4) bigStation(w * .5, h * .5, m * .22, true);',
         'else if (b === 4) return;')
    once("rocket(w * .5, h * .42 + Math.sin(tNow * 30) * 1.5, m * .42, -Math.PI / 2, { flame: true, damage: true });",
         "rocket(w * .5, h * .42, m * .42, -Math.PI / 2, { flame: true });")
    once("bigStation(sX, sY, R, true);","bigStation(sX, sY, R, false);")
    once("rocket(X + Math.sin(tNow * 25) * 1.5, Y, m * (.26 - e * .12), -.55, { flame: arr < .95, damage: true }); if (arr >= 1) shipReport();",
         "rocket(X, Y, m * (.26 - e * .12), -.55, { flame: arr < .95 }); if (arr >= 1) kisDock();")
    # A training desk is a native dialog, distinct from the Tally toy.
    # Defer the card until the desk and the reading guard both close.
    once("if (READ.open || widget || FLY) return; clearInterval(tm); widget = { kind: 'cards' }",
         "if (READ.open || widget || FLY || MENU.open || (S.kisOpening==='done' && (S.kisWeapons?.notice || S.kisNavigation?.notice || S.kisPower?.notice)) || document.querySelector('dialog[open]')) return; clearInterval(tm); widget = { kind: 'cards' }")
    once("why: c.why, whyHead: 'How you got it'", """why: n>1 ? [...new Set(owned().filter(k=>k.id===c.id).map(k=>k.why).filter(Boolean))].join(' ') : c.why, whyHead: 'How you got it'""")
    once('No cards yet. Secrets, mini quests and mini battles give random cards. A project gives an epic card.',
         'Complete a training task to earn a battle card. Explore KIS for hidden cards too. You can collect cards here and read what they do.')
    if painted:
        # These are the controls inherited from the pinned guest. Adapt the
        # KIS copy only. Keep the action words, room parser and timers intact.
        once('Your word book is empty. When someone gives a name to something you just did, it goes in here.', 'There are no words in your book yet.')
        once('Tap a thing in the picture.', 'Tap an item to see what you can do with it.')
        once('Empty. Find things and take them.', 'Your bag is empty.')
        for old,new,n in [
            ('Your bag is empty. Find things and take them.', 'Your bag is empty. You can keep things you find as you explore.',2),
            ('Type a command','Type an action',3),
            ('Read…','Get ready…',6),
            ('Take a look…','Get ready…',2),
        ]:
            assert html.count(old)==n,old
            html=html.replace(old,new)
        # Show the destination during the card animation and reading pause.
        # The original fill and disabled interval still control when to tap.
        once("lab.textContent = c.kind === 'show' ? 'Get ready…' : 'Get ready…';",
             "lab.textContent = label === 'Add to my cards' ? label : 'Get ready…';")
        once('var d = desk(\'<div class="field"><button class="btn" type="button" id="gmqc-add" disabled><span class="gmqc-fill"></span><b>Get ready…</b>',
             'var d = desk(\'<div class="field"><button class="btn" type="button" id="gmqc-add" disabled><span class="gmqc-fill"></span><b>Add to my cards</b>')
        once('Go where? Tap a word below. Or tap the picture.', 'Which way? Tap a door or a direction.')
        once("b.textContent+' · Tap a target  ×'", "b.textContent+(b.dataset.v==='go'?' · Tap a door or direction  ×':' · Tap a person or object  ×')")
        once("The game did not start. Its code did not finish loading, or this browser is too old to read it. Reload the page. If it keeps happening on an iPad, check that iOS is 13 or newer.",
             "The game is taking a while to start. Wait a moment, then reload the page. If you’re still stuck, ask a grown-up for help.")
        once("The game cannot start: JavaScript is turned off or blocked on this device. On a school iPad or laptop, a school setting may block it. Ask the school's IT team to allow christopherfi-dev.github.io.",
             "The game needs help to start. Please show this message to a grown-up. JavaScript is off or blocked for christopherfi-dev.github.io.")
        once("const BEATLINES = { numerix: 'Dive into number riddles!', patternox: 'Navigate the ever-changing patterns!', metrica: 'Where numbers dance and play!', geometrica: 'A universe of wild shapes!', databa: 'A maze bursting with cosmic facts!' };",
             "const BEATLINES = { numerix: 'Can you solve a number puzzle?', patternox: 'What comes next?', metrica: 'How far is it?', geometrica: 'What shapes do you see?', databa: 'What can a graph tell you?' };")
        once('placeholder="like: push crate"','placeholder="Try typing map"')
        once("'like: push crate'", "'Try typing map'")
        # The legacy teacher notes reveal secrets and refer to a different game.
        once('id="m_teacher">Teacher', 'id="m_teacher" hidden inert style="display:none">Teacher')
    once('Tally · Flight 2','KIS Station')
    once('aria-label="Your mission on Voltara"','aria-label="Your KIS mission"')
    once('id="status" data-m="ship"', 'id="status" hidden')
    once('aria-label="Your ship parts and tasks"', 'aria-label="Your ship and cadet"')
    first=html.index("  $('status').innerHTML = ",html.index('function drawStatus()'))
    end=html.index('\n}',first)
    once(html[first:end],'  drawMission();kisIdentity();')
    controls='\n'.join((shared/f).read_text() for f in ('world.js','items.js','room-controls.js','shell.js'))
    if painted:
        controls=controls.replace("ok.disabled?'Read…'", "ok.disabled?'Get ready…'")
        controls=controls.replace("map(s=>[s.name,s.name])","map(s=>[s.name,({jo:'Jo',kit:'Kit',bea:'Bea'})[s.id]||s.name])")
    # The story renders into a private template. The walking scene takes the
    # interaction panel only, so a room can never change via the paper links.
    adapter="""const rehearsal=(function(giveCard,storeShip){
    const root=window.document.createElement('main');
    root.innerHTML='<header><h1></h1><button id="map"></button><button id="bag"></button></header><div id="scene"></div><div id="box"><p id="msg" role="status"></p><div id="actions"></div></div><nav></nav><button id="reset"></button><span id="save"></span>';
    const cache=Object.fromEntries([...root.querySelectorAll('[id]')].map(x=>[x.id,x]));
    const document={getElementById:id=>cache[id]||cache.box.querySelector('#'+id),
      querySelector:q=>root.querySelector(q),createElement:t=>window.document.createElement(t)};
    """
    if painted:
        adapter+='\n'.join((here/name).read_text() for name in ('album.js','paint/props.js','paint/dining.js'))+'\n'
        adapter+=(here/'dock-paper.js').read_text()+'\n'
    source_js='\n'.join((story/f).read_text() for f in ('rooms.js','art.js','lock.js','story.js'))
    # Replace the paper trolley with the shared playable scale. Leave the
    # original picture study intact for comparisons.
    a=source_js.index('const crates=')
    b=source_js.index("$('reset').onclick",a)
    source_js=source_js[:a]+(here/'cargo.js').read_text()+source_js[b:]
    adapter+='\n'+'\n'.join((lift/f).read_text() for f in ('model.js','crates.js','desk.js'))
    for old,new in [
      ('...photos,leave]',"...photos,['What about Scout?',askBeaAboutSignal],leave]"),
      ('localStorage.setItem(key,JSON.stringify(s))', 'kisTab.store(key,JSON.stringify(s))'),
      ('spec=definition()', 'spec=withWorkshop(definition())'),
      ("key='kis-between-flights-v1'", "key='kis-connected-story-01'"),
      ("b.onclick=fn;", "b.onclick=panel.id==='numbers'?fn:()=>present(fn);"),
      ("s.room=to;if(!s.seen.includes(to))s.seen.push(to);\n show();idle();", "goThere(spot.id);"),
      ("if(e.key==='Enter')check()", "if(e.key==='Enter')present(check)"),
      ('show();idle();\n\nfunction picture','function picture')]:
        assert source_js.count(old)==1,old
        source_js=source_js.replace(old,new)
    adapter+='\n'+'\n'.join((field/f).read_text() for f in ('model.js','sky.js','desk.js'))
    target=here.parent/'weapons/targets'
    page=(target/'wall.html').read_text()
    css=page.split('<style>',1)[1].split('</style>',1)[0].replace(':root',':host')
    main=page[page.index('<main>'):page.index('</main>')+7]
    css+='''
    :host{display:block;color:var(--text);width:100%}
    main{width:100%;margin:0}
    header{margin-bottom:10px}
    #grid{max-width:52dvh;margin:auto}
    #intro:has(details[open])>:not(details){display:none}
    @media(max-width:700px){#grid{max-width:38dvh}aside{padding:9px}}
    '''
    adapter+='const targetTemplate='+json.dumps('<style>'+css+'</style>'+main)+';'
    adapter+='\n'.join((target/f).read_text() for f in ('rules.js','wall.js'))
    adapter+='\n'.join((power/f).read_text() for f in ('wires.js','schematic.js'))
    adapter+='\n'.join((here.parent/'engine'/f).read_text() for f in ('heat.js','scan.js'))
    adapter+='\n'.join((survey/f).read_text() for f in ('routes.js','sky.js','flight.js'))
    adapter+='\n'.join((fuel/f).read_text() for f in ('fuel.js','instruments.js','simulator.js'))
    adapter+='\n'.join((power/'swap'/f).read_text() for f in ('model.js','crew.js','illustrations.js','play.js'))
    adapter+='\n'.join((power/'air'/f).read_text() for f in ('model.js','panel.js','play.js'))
    adapter+=scout_art()+'\n'.join((signal/f).read_text() for f in ('route.js','pictures.js','game.js'))
    adapter+='\n'.join((practice_lock/f).read_text() for f in ('range.js','patrol.js' if painted else 'stand.js'))
    adapter+='\n'+'\n'.join((repair/f).read_text() for f in ('model.js','shuttle.js','desk.js'))
    adapter+='\n'+'\n'.join((grid/f).read_text() for f in ('model.js','ship.js','desk.js'))
    scene=draw_script(html)+'\n'+'\n'.join((here/f).read_text() for f in ('layout.js','cradle.js','scenery.js','crew.js','arrival.js','workshop.js','shield.js','mat-model.js','mat.js','repair.js','circuit-model.js','circuit.js','racks-model.js','racks.js','plugs-model.js','plugs.js','heat.js','starmap.js','fuel.js','signal.js','allocation.js','emergency.js','target.js','lock.js','exhibit.js','display-walls.js','chance-lesson.js','coach.js','shield-award.js','award-room.js','pip.js','tess.js','connect.js'))
    if painted:
        hook='let paceTimer,paceHeld=false;'
        assert scene.count(hook)==1
        scene=scene.replace(hook,(here/'paint/people.js').read_text()+'\n'+hook)
    once('netWhenIn(caseInit);',controls+'\n'+(here/'opening.js').read_text()+'\n'+adapter+source_js+'\n'+scene+'\n})(card,save);kisBegin();')
    if painted:
        # Restore the visible panel as well as its words after either boot path.
        once("drawMission=()=>{ $('mission').textContent=spec.mission; };",
             "drawMission=()=>{const el=$('mission');el.hidden=false;el.setAttribute('aria-label','Your KIS mission');el.textContent=spec.mission;};")
    if breakfast:
        # The art study has a separate pilot and story slot. No existing
        # cadet is relocated and the normal arrival sequence is unchanged.
        once("const kisReturning=", "if(!S.kisOpening){S.cadet=1;S.kisOpening='done'}\nconst kisReturning=")
    if breakfast or painted:
        dining=(here/'breakfast.js').read_text()
        if painted:
            dining=dining.split('// Provisional furniture.')[0]
        once("const plan=floorPlan(),modal=", dining+"\nconst plan=breakfastPlan(),modal=")
        once("function roomDrawing(id,r) {", "function roomDrawing(id,r) {if(id==='mess')return roomArt.breakfast;")
        once(" drawWorkshop(id,place);"," if(id==='mess')return breakfastArt(place);\n drawWorkshop(id,place);")
        once(" interact(p){", " interact(p){if(p.id==='breakfast'){breakfastVisit();return true}")
        # Keep Lou's name and walking path clear of the serving counter.
        once("const start=id==='shield'?640:", "const start=id==='mess'?726:id==='shield'?640:")
        once("const stride=id==='engine'?3:id==='shield'?2:", "const stride=id==='mess'?5:id==='engine'?3:id==='shield'?2:")
        # Use the same painted outline for direct touch, a selected action
        # and the companion. The shared movement and exit calls stay intact.
        once("if (inBox(x, y, sp.box)) { tapSpot(sp); return; }",
             "if (inBox(x, y, sp.box) && (!sp.hit || sp.hit(x,y))) { tapSpot(sp); return; }")
        once("&&inBox(x,y,sp.box)))k=null;", "&&inBox(x,y,sp.box)&&(!sp.hit||sp.hit(x,y))))k=null;")
        once("const matches=current().spots.filter(", "const matches=current().spots.filter(p=>!p.hit||p.hit(x,y)).filter(")
    if arrival or fresh or breakfast:
        slot='breakfast' if breakfast else 'cadet' if fresh else 'arrival'
        html=html.replace('gmq-rehearsal-kis-connected-01-', f'gmq-rehearsal-kis-{slot}-01-')
        html=html.replace('kis-connected-story-01', f'kis-{slot}-story-01')
    return html
if __name__=='__main__':
    opt=argparse.ArgumentParser()
    opt.add_argument('--client',type=Path)
    opt.add_argument('--images',type=Path,default=IMAGES)
    slot=opt.add_mutually_exclusive_group()
    slot.add_argument('--fresh',action='store_true',help='Use the separate, persistent first-day review slot')
    slot.add_argument('--arrival',action='store_true',help='Separate owner save for a new cadet')
    slot.add_argument('--breakfast',action='store_true',help='Separate private Dining Hall art study')
    opt.add_argument('--painted',action='store_true',help='Include Gemini art and the working Dining Hall in the cadet guest')
    opt.add_argument('out',type=Path)
    opt.add_argument('--tess-memory',action='store_true',help='Test separate bookmarks in the Tess trial only')
    opt.add_argument('--tess',action='store_true',help='Open a separate Old Store guest')
    args=opt.parse_args()
    guest=build(args.client,args.images,args.arrival,args.fresh,args.breakfast,args.painted)
    if args.tess:
        assert args.fresh and args.painted
        guest=guest.replace("ok.disabled?'Get ready…'", "ok.disabled?'Read first…'").replace('content:"Get ready…";','content:"Read first…";')
        # Do not move a main-game cadet or change the route through the crate.
        guest=guest.replace('gmq-rehearsal-kis-cadet-01-', 'gmq-rehearsal-kis-tess-01-').replace('kis-cadet-story-01','kis-tess-story-01')
        guest=guest.replace("const kisReturning=", "if(!S.kisOpening){S.cadet=1;S.kisOpening='done'}\nconst kisReturning=")
        guest=guest.replace("const rehearsal=startWorld(plan,connection);", '''if(!S.tally?.world){
 plan.start='ks_store';
 Object.assign(s,{moved:true,light:true,room:'store',seen:['dock','tunnel','store']});
}
plan.tessTrial=true;
const rehearsal=startWorld(plan,connection);''')
    if args.tess_memory:
        assert args.tess
        from tess_script import read_tess
        # Keep the earlier build command and the main station reproducible.
        def replace_guest(old,new):
            global guest
            assert guest.count(old)==1,old[:50]
            guest=guest.replace(old,new)
        legacy=(here/'tess.js').read_text()
        ship=legacy[legacy.index('function tessShip('):legacy.index('function tessReminder(')]
        stars=legacy[legacy.index('function tessStars('):legacy.index('function tessLou(')]
        pages=json.dumps(read_tess(),ensure_ascii=False).replace('</','<\\/')
        replace_guest(legacy, 'const tessPages='+pages+';\n'+(here/'tess-memory.js').read_text()+
                      ship+stars+(here/'tess-visit.js').read_text())
        replace_guest('   s.room=local(rid);','   tessMove(s.room,local(rid));\n   s.room=local(rid);')
        replace_guest("look:'A paper ship you made with Tess. '+", "look:m.miloShip?'A paper ship Milo folded for you.':'A paper ship you made with Tess. '+")
        replace_guest(" drawWorkshop(id,place);"," if(id==='store')drawTessPipe(place);\n drawWorkshop(id,place);")
    args.out.write_text(guest)
