"""Keep the student flight, planets, return trip and guest save in the same isolated origin."""
import re

def client(original, station):
    # Same pilot key as F/G. Keep the visited Tally world separate from KIS's room renderer.
    # Never start the class endpoint, copy a server login or use the student storage keys.
    html=re.sub(r'^<meta name="gmq-api".*$', '', original, flags=re.M)
    html=re.sub(r'^<link rel="stylesheet" href="https://fonts.googleapis.*$', '', html,flags=re.M)
    html=html.replace('gmq-', 'gmq-rehearsal-kis-fg-01-').replace('gmq_battle_', 'trail_demo_gmq_battle_')
    def patch(before, after):
        nonlocal html
        assert html.count(before)==1, before
        html=html.replace(before,after)
    patch('<title>KIS Station Sketch</title>',"""<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src data:; frame-src 'self' blob: data:">
<link rel="icon" href="data:,"><style>#m_teacher,#teacherbox{display:none!important}</style>
<title>Galaxy Math Quest · Flight</title>""")
    patch('\nnetStart();','\nnetOpen();')
    guard=station[station.index('const kisTab='):station.index('let S, widget = null;')]
    patch('let S, widget = null;',guard+'let S, widget = null;')
    patch("S = load(); if (S.mode === 'star')", """S = load();
if(!S.kisHome)location.replace('Station.html'+(REALON.on?'?real':''));
if (S.mode === 'star')""")
    # The other worlds' paintings are in the website's own rooms folder, two folders up from the children's copy.
    # Without this, Chronosia, Tamber and Tally Station opened as a black screen there.
    patch(": 'rooms/img/';", r": /\/kis-play\/kis\//.test(location.pathname) ? '../../rooms/img/' : 'rooms/img/';")
    # Any galaxy first. Marc: "I don't think they should have to go voltara rigth away." The words are in freechoice.py
    start = html.index("  if (S.vFirst && id !== 'numerix' && id !== 'station') return out(")
    html = html[:start] + html[html.index("\n", start) + 1:]
    # Orrindell is an unfinished test world. Marc: "Orindell shouldn't be a place we can visit right now." Every way in is shut.
    # A game saved there opens in space, in the same galaxy. To open it again, take this block out.
    # The trip (../leaving/trip/trip.py) has the same block: when the trip is released, one of the two goes.
    start = html.index("  if (S.at === 'geometrica' && !SP.to && (tk.includes('orrindell')")
    end = html.index("  if (S.at === 'metrica' && !SP.to && (tk.includes('land')", start)
    html = html[:start] + html[end:]
    patch("  if (S.at === 'databa' && !SP.to && ['dock', 'land', 'stardust', 'board', 'tally']", "  if (tk.includes('orrindell')) return out(spaceHint());\n"
          "  if (S.at === 'geometrica' && !SP.to && (tk.includes('land') || tk.includes('zephyron'))) return out('One planet waits here: Zephyron. It is not built yet.');\n"
          "  if (S.at === 'databa' && !SP.to && ['dock', 'land', 'stardust', 'board', 'tally']")
    patch(", orrindell: ['geometrica', 'Orrindell']", "")
    patch("S.at === 'geometrica' && !SP.to ? [['land orrindell', 'land on Orrindell']] : ", "")
    patch("|tamber|orrindell|ossaline)$/.test(text)) return readNudge();", "|tamber|ossaline)$/.test(text)) return readNudge();")
    start = html.index("  if (text === 'teacher orrindell')")
    html = html[:start] + html[html.index("  if (text === 'teacher ossaline')", start):]
    patch('<button class="word" type="button" id="t_orr">Go to Orrindell</button>', "")
    patch("$('t_orr').onclick = goOrrindell; ", "")
    patch("if (S.mode === 'star') S.mode = 'tally';", "if (S.mode === 'orrindell') { S.mode = 'space'; S.at = 'geometrica'; delete S.card; }\nif (S.mode === 'star') S.mode = 'tally';")
    # An outdated tab must never write back over a later checkpoint in either direction.
    html=html.replace('localStorage.setItem(KEY, j);', 'if(!kisTab.store(KEY,j))return;')
    patch('function save() { try { invCheckUse(); } catch (e) {} if (S && !saveFresh', 'function save() { if (!S?.kisHome||!kisTab.current())return; try { invCheckUse(); } catch (e) {} if (S && !saveFresh')
    start=html.index('function dockStation(out) {')
    end=html.index('function flyTo(id, out)',start)
    html=html[:start]+"""function dockStation(out) {
  if(!S.kisHome||!kisTab.current())return;
  tidy();flyStop();
  // Write one complete return checkpoint. Keep flight saves guarded until navigation.
  const home={...S,kisDocked:true,mode:'tally',tally:S.kisHome,kisAway:S.tally,at:'station',t:Date.now()};
  delete home.kisHome;
  delete home.fly;
  const raw=JSON.stringify(home);
  try {
    if(!kisTab.store(KEY,raw))return;
  } catch {return out('There is no room to save. Make some space, then tap the station again.')}
  try {sessionStorage.setItem(KEY,raw)} catch {}
  delete S.kisHome;
  location.replace('Station.html'+(REALON.on?'?real':''));
}
"""+html[end:]
    patch('function restart(all) {', '''function restart(all) {
  if(S.kisHome)return say('Return to KIS Station to manage your game.');''')
    # The old restart would discard just one of this guest's two save records.
    patch('<button class="btn quiet" type="button" id="again">Play again</button>', '')
    patch("$('again').onclick = () => askRestart($('again'));","")
    head, tail=html.split('function batLeft() {')
    part,tail=tail.split('function batHalf(deck)')
    part=part.replace('NET.on ? NET.liveUsed || 0 : 0','guestBattles()')
    return head+"""function guestBattles(){
  try{return JSON.parse(localStorage.getItem(KEY+'-synthetic-guest'))?.used||0}catch{return 0}
}
function batLeft() {"""+part+'function batHalf(deck)'+tail
