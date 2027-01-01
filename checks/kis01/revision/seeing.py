"""Classmates see each other in the painted rooms of KIS, and can battle each other from the training screen in Launch Bay.

Marc, 1 January 2027: everything the children have done is saved first, "especially they start seeing each other on the server". Then: "Begin".
His choices of 6 December stand: no messages, never at a secret's spot, each as their own painted cadet, and the Desk's switch.
The class game's station has both already, so the new KIS must not lose them.

His server knows nine of these rooms as it is. The Dining Hall, the Observatory, the Trophy Room and the way behind the wall need the newer
gmq-world-near.php. Until it is there, nobody is drawn in those four.
"""
from pathlib import Path

HERE = Path(__file__).resolve().parent

CSS = """#tallyview .friend.comes {animation:friendIn .35s ease-out}
#tallyview .friend.walks img {animation:friendStep .26s ease-in-out infinite alternate}
@keyframes friendIn {from {opacity:0}}
@keyframes friendStep {from {transform:rotate(-1.6deg)} to {transform:translateY(-3%) rotate(1.6deg)}}
@media (prefers-reduced-motion:reduce) {#tallyview .friend.comes, #tallyview .friend.walks img {animation:none}}
"""


def station(html):
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    # The room's own engine: the crew and the classmates are two lists, drawn together. The crew's list is set many times a second while they
    # work, and only once with "reduce motion". A classmate has a mark of their own, so nobody takes them for the crew.
    patch("  function matesAt() {", "  var crewList = [], friendList = [];\n  function matesAt() {")
    patch("    setMates: setMates, matesAt: matesAt,",
          "    setMates: function (list) { crewList = list || []; setMates(crewList.concat(friendList)); }, get crew() { return crewList; },\n"
          "    setFriends: function (list) { friendList = list || []; setMates(crewList.concat(friendList)); }, matesAt: matesAt,")
    patch("o.d.classList.add('mate');", "o.d.classList.add('mate'); if (m.friend) { o.d.classList.add('friend'); o.d.classList.toggle('comes', !o.tag); o.d.dataset.friend = m.id; }")
    patch("o.tag.className = 'rm-mate'; }", "o.tag.className = 'rm-mate'; if (m.friend) { o.tag.classList.add('friend'); o.tag.dataset.friend = m.id; } } o.friend = !!m.friend;")
    patch("o.tag.textContent = m.name;", "if (o.tag.textContent !== m.name) o.tag.textContent = m.name;")
    # Names: the crew's first, then the nearest four classmates', and none over Jo's.
    patch("return Math.hypot(A.x - S.x, A.y - S.y) - Math.hypot(B.x - S.x, B.y - S.y); });      // [124.20]",
          "return A.friend - B.friend || Math.hypot(A.x - S.x, A.y - S.y) - Math.hypot(B.x - S.x, B.y - S.y); }), friends = 0, own = el.kisTag;\n"
          "    if (own) { var fo = Math.max(30, 12 / (view.scale || 1)) / 30, wo = (own.tag.textContent.length * 17 + 30) * fo; shown.push([own.x - wo / 2, own.y - 46 * fo, own.x + wo / 2, own.y]); }      // [124.20]")
    patch("var ok = shown.length < 4 && !shown.some(", "var ok = !(o.friend && friends > 3) && !shown.some(")
    patch("if (ok) shown.push(b);\n", "if (ok) { shown.push(b); if (o.friend) friends++; }\n")
    patch("querySelector('.mate img')", "querySelector('.mate:not(.friend) img')", 3)
    patch(""".querySelector('.mate[data-art^="cadet_6_"] img')""", """.querySelector('.mate:not(.friend)[data-art^="cadet_6_"] img')""", 2)
    patch("touched('.rm-mate:not(.fixture)", "touched('.rm-mate:not(.fixture):not(.friend)", 2)
    # A thing or a way out behind a classmate still gets the tap.
    patch("if (mk && HOST && HOST.mateTap) { HOST.mateTap(mk); return; }",
          "if (mk && mates[mk].friend && (hitThing(x, y) || ROOMS[S.room].spots.some(function (sp) { return (!sp.when || sp.when(S)) && inBox(x, y, sp.box) && (!sp.hit || sp.hit(x, y)); }))) mk = null;\n"
          "    if (mk && HOST && HOST.mateTap) { HOST.mateTap(mk); return; }")
    patch("    else {clearPick();tSay('Tap one thing in the room.');}",
          "    else {const seen=verb==='look'&&!targetItem&&!hits.length&&kisSeen.at(x,y);clearPick();tSay(seen||'Tap one thing in the room.');if(seen&&!READ.open)readShow(seen);}")
    # A tap on a classmate, or on their name.
    patch("const personAt=(x,y)=>", """const friendTap=id=>{
 const line=kisSeen.who(id),k=selected;
 if(!line)return false;
 clearPick();
 return sayCard(k?CANT:line);
};
const personAt=(x,y)=>""")
    patch("mateTap:id=>{if(id==='tess')return meetTess();", "mateTap:id=>{if(id==='tess')return meetTess();if(friendTap(id))return;")
    patch("   const self=touched('.spr .cad');\n", """   const name=Array.from(here.querySelectorAll('.rm-mate.friend')).find(node=>{
     const b=node.getBoundingClientRect();
     return b.width>0&&ev.clientX>=b.left&&ev.clientX<=b.right&&ev.clientY>=b.top&&ev.clientY<=b.bottom;
   });
   if(name&&!spotAt(...tapPoint(ev))&&friendTap(name.dataset.friend))return true;
   const self=touched('.spr .cad');
""")

    # A room the class server doesn't know yet: ask again without it.
    patch("  if (r && r.ok && r.on === false) return nearSet(false);",
          "  if (r && r.http === 400 && w.room) { kisSeen.unknown(w.room); return nearSoon(100); }\n  if (r && r.ok && r.on === false) return nearSet(false);")
    # The log-in says whether the Desk's switch is on. Until now only the flight listened.
    patch("    if(AWAY&&r.near!=null)nearSet", "    if(r.near!=null)nearSet")
    patch("  if(AWAY&&r.share)nearSet", "  if(r.share)nearSet")

    # The training screen: a child who has joined battles classmates on the class server.
    patch("  return {enter, call, get available() { return available; }, get used() { return guest?.used || 0; }};",
          "  return {enter: () => NET.on ? liveRoom() : enter(), call: body => NET.on ? netCall(body) : call(body),\n"
          "    get available() { return NET.on || available; }, get used() { return guest?.used || 0; }};")
    patch("  $('leave').onclick = liveOut; liveTick(); }",
          "  $('leave').onclick = liveOut; (NET.on ? Promise.race([netPush(true), new Promise(go => setTimeout(go, 3000))]) : Promise.resolve()).then(liveTick); }")
    patch("  if(AWAY)liveResume().catch(()=>{});", "  liveResume().catch(()=>{});")

    script = (HERE / "seeing.js").read_text(encoding="utf8")
    start = "<script>\n/* THE CLASS LOG-IN."
    patch(start, f"<style>\n{CSS}</style>\n<script>\n{script}</script>\n" + start)
    return html
