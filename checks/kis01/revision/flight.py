"""Keep the student flight, planets, return trip and guest save in the same isolated origin."""
import re
import space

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
delete S.vFirst;
if (S.mode === 'star')""")
    # Marc, 31 December: "I don't think they should have to go voltara rigth away." The child picks the galaxy.
    # A child who is already in space with the old rule in the saved game is free too.
    gate=html.index("  if (S.vFirst && id !== 'numerix' && id !== 'station') return out(")
    html=html[:gate]+html[html.index('\n',gate)+1:]
    # The other worlds' paintings are in the website's own rooms folder, two folders up from the children's copy.
    # Without this, Chronosia, Tamber and Tally Station open as a black screen.
    patch(": 'rooms/img/';", r""": /\/kis-play\/kis\//.test(location.pathname) ? '../../rooms/img/' : 'rooms/img/';""")
    # An outdated tab must never write back over a later checkpoint in either direction.
    html=html.replace('localStorage.setItem(KEY, j);', 'if(!kisTab.store(KEY,j))return;')
    patch('function save() { if (S && !saveFresh', 'function save() { if (!S?.kisHome||!kisTab.current())return; if (S && !saveFresh')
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
    html=space.add(html)
    head, tail=html.split('function batLeft() {')
    part,tail=tail.split('function batHalf(deck)')
    part=part.replace('NET.on ? NET.liveUsed || 0 : 0','guestBattles()')
    return head+"""function guestBattles(){
  try{return JSON.parse(localStorage.getItem(KEY+'-synthetic-guest'))?.used||0}catch{return 0}
}
function batLeft() {"""+part+'function batHalf(deck)'+tail
