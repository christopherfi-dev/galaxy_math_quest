"""One Bag for KIS Station, Tally Station, Voltara and the ship.

Marc, 2 January 2027, passed on with his go-ahead: "Yes to building one shared Bag in my private copy. Keep everything children carry, preserve
existing saves and deliberately placed ship decorations. Local items first. Both ways of interacting must work. Avoid buttons that give away
puzzle solutions. Where someone has already explicitly requested an item, use your judgement. Consider how children will find things when they
eventually have 100 items."

The rules are in WORLD_MECHANICS.md, "One Bag, everywhere". The code is in onebag/:
    rows.js    what the child carries, from every place (both pages)
    window.js  the Bag's window (both pages)
    kis.js     KIS Station and the rooms of the ship
    away.js    Tally Station, Voltara and the ship's menu in space
    bag.css    the tabs and the small cards
It needs the trips, giving from the talk, and Voltara played like KIS. The children don't have it yet:

    python3 checks/kis01/revision/build.py --next trips --next fromtalk --next voltarakis --next onebag --out /tmp/kis
"""
import re
from pathlib import Path

import bagflow
import voltarakis

HERE = Path(__file__).resolve().parent / "onebag"
ROWS, WINDOW, KIS, AWAY, CSS = ((HERE / name).read_text(encoding="utf8") for name in ("rows.js", "window.js", "kis.js", "away.js", "bag.css"))


def patcher(page):
    def patch(old, new, times=1):
        assert page[0].count(old) == times, (page[0].count(old), old[:120])
        page[0] = page[0].replace(old, new)
    return patch


def cut(text, start, end):
    """The one stretch of text from start up to end."""
    assert text.count(start) == 1, (text.count(start), start)
    a = text.index(start)
    return text[a:text.index(end, a)]


def station(html):
    page = [html]
    patch = patcher(page)

    # ---- The window ----
    # Pictures of things from other places stand beside the game's folders, not in this file.
    patch("img-src data: blob:;", "img-src 'self' data: blob:;")
    where = "const bagPic = name => (/\\/kis-play\\/kis\\//.test(location.pathname) ? '../../' : '../') + name;\nlet tallyNames = null;\n"
    patch(cut(page[0], "function invOpen(sel, ask, few) {", "\nfunction mark()"), where + ROWS + WINDOW.rstrip("\n"))
    # KIS names its own things in the same table as Tally. Tally's names are kept for what the child brought from there.
    patch("  for (const [key,s] of Object.entries(world.items)) TPOCKET[key]=s.label;\n", "  tallyNames={...TPOCKET};\n  for (const [key,s] of Object.entries(world.items)) TPOCKET[key]=s.label;\n")
    page[0] = page[0].rstrip() + "\n<style>\n" + CSS + "</style>\n"

    # ---- A thing from anywhere can be chosen ----
    patch("const held=world.held;\n", "const held=k=>k?.includes?.(':')?!!away(k):world.held(k);\n")
    patch("const title=k=>s.tied&&k==='magnet'?'Magnet on string':labels[k];", "const title=k=>away(k)?.name??(s.tied&&k==='magnet'?'Magnet on string':labels[k]);")
    patch("const the=k=>s.tied", "const the=k=>away(k)?theThing(title(k)):s.tied")
    patch("(name.endsWith('and string')?' are':' is')", "(name.endsWith('and string')||isMany(title(k))?' are':' is')")
    patch("id:'kis:'+k,w:'kis',name:title(k),", "id:'kis:'+k,w:'kis',from:BAG_PLACES[0],name:title(k),")
    patch("invAll=()=>inSpace()?[...heldRows(),...planetRows()]:heldRows();", "invAll=everything;")
    patch("take:id=>id.startsWith('kis:')?begin(id.slice(4),verb):tSay(CANT)", "take:id=>begin(keyOf(id),verb)")
    patch("const bagged=heldRows().map(row=>row.id.slice(4));", "const bagged=invAll().map(row=>keyOf(row.id));")
    patch(" if(doing==='give')return askWho();\n if(findProps", " if(doing==='give')return askWho();\n if(away(k)){clearPick();return sayCard(CANT)}\n if(findProps")
    # Joining: any two things in the bag.
    patch("const others=s.pocket.filter(x=>x!==k&&!(s.tied&&['string','magnet'].includes(x)));", "const others=[...s.pocket.filter(x=>x!==k&&!(s.tied&&['string','magnet'].includes(x))),...awayThings().filter(t=>t.id!==k)];")
    patch("skip:'kis:'+k,take:id=>present(()=>{\n       const x=id.slice(4);", "skip:idOf(k),take:id=>present(()=>{\n       const x=keyOf(id);")
    patch("[['Bag',()=>invOpen('kis:'+k)],leave]", "[['Bag',()=>invOpen(idOf(k))],leave]")
    patch("       const line=pair.includes('magnet')&&pair.some(", "       if(mapHalves(k,x))return say(mapHalves(k,x),[['Bag',()=>invOpen(idOf(k))],leave]);\n       const line=pair.includes('magnet')&&pair.some(")

    # ---- Starting from the person or the thing ----
    old = cut(page[0], "function fromBag(note,take,back){", "\nconst giveLeo=")
    patch(old, "const fromBag=(note,take,back)=>openBag(note,k=>present(()=>take(k)),()=>present(back));\n" + KIS.rstrip("\n"))
    patch("const giveLeo=back=>heldRows().length?", "const giveLeo=back=>invAll().length?")
    patch(" say(line,heldRows().length?", " say(line,invAll().length?")
    patch("    const out=partingWord(text,choices.map(([word])=>word));", "    if(parting.offer)choices=parting.offer(text,choices);\n    const out=partingWord(text,choices.map(([word])=>word));")
    patch("parting.facing?.person) buttons=[['Leave',()=>{}]];", "parting.facing?.person || plain && !buttons?.length && parting.stuck?.()) buttons=[['Leave',()=>{}]];")
    # The goodbye stays the same when the child comes back to the same person from the bag.
    patch("function facePart(p){\n  parting.facing=p;\n", "function facePart(p){\n  const same=p.id&&parting.facing?.id===p.id;\n  parting.facing=p;\n  if(same)return;\n")
    patch("   facePart({person:['jo','kit','bea','sal','pip','worker'].includes(p.id),\n", "   facePart({id:p.id,person:['jo','kit','bea','sal','pip','worker'].includes(p.id),\n")
    patch(" facePart({person:true});\n\n const x=person.x+", " facePart({person:true,id:'worker'});\n\n const x=person.x+")
    patch("""     clearPick();
     tellWhere(k,workerName());
     if(mouth()==='dock'&&belongings[k])return showSam(k);
     if(pipHere()&&k==='pippass')return givePipPass();
     return noThanks(crew.answers?.length||mouth()!=='launch'?()=>talk(crew):null);
""", "     clearPick();\n     return workerTakes(k);\n")
    patch("done=connection.meet(p);", "done=trying(p.id,()=>connection.meet(p));")
    patch("function robotTap(){\n", "function robotTap(){\n facePart({person:true,id:'robot'});\n")
    patch(" tSay(line,[...first,...shown,...last]);\n", " tSay(line,[...first,...shown,...giveTess(()=>tessHome(line)),...last]);\n")
    patch(" say('There are two round gaps in the wooden box.',[leave]);\n", " say('There are two round gaps in the wooden box.',[...bagButton({id:'projector'},()=>present(panFront)),leave]);\n")
    patch(" choices.push(['Stay here',()=>{}]);\n tSay(chart+' '+info,choices);", " choices.push(...bagButton({id:'console'},flightDesk),['Stay here',()=>{}]);\n tSay(chart+' '+info,choices);")
    patch("     closer?[leave]:[['Look closer',()=>look(true)],leave]);", "     [...(closer?[]:[['Look closer',()=>look(true)]]),...bagButton({id},()=>present(()=>look(closer))),leave]);")

    # ---- The Bag row in Actions ----
    # With more than five things, the last button opens the Bag. It used to unfold a long list of names.
    patch("for(const item of bagOpen||rows.length<=5?rows:rows.slice(0,4))", "for(const item of rows.length<=5?rows:rows.slice(0,4))")
    patch("chip(bagOpen?'fewer':'+ '+(rows.length-4)+' more','fold',()=>{bagOpen=!bagOpen;drawBag()})", "chip('+ '+(rows.length-4)+' more','fold',()=>{clearPick();invOpen()})")
    return page[0]


FLIGHT_CSS = """/* On Tally, a card with words lies lowest on the picture, where the thing in hand is named. The words come first. */
body.kbag.kread:not(.volt) #aim{display:none}
/* In space the Bag looks as it does in every other place. */
body.kship{background:radial-gradient(ellipse at top,#233e62,#081223 72%);--bg:#0e1d34;--panel:#152943;--ink:#fff4d6;--line:#546885;--muted:#d2def2;--accent:#ffda88;--accent-ink:#182540;color:#f5f7ff}
body.kship :is(.console>.log,#side>:not(#toy)){display:none!important}
"""


def flight(html):
    page = [html]
    patch = patcher(page)

    # ---- The window, its rows and the Bag row in Actions, once for Tally, Voltara and the ship's menu ----
    window = WINDOW
    for name in ("invOpen(", "invAll()", "invPer()"):
        assert name in window
        window = window.replace(name, "vI" + name[1:])
    assert window.count("{ readOk(true);\n") == 1
    window = window.replace("{ readOk(true);\n", "{ readOk(true); document.body.classList.toggle('kship', S.mode === 'space');\n")
    patch(cut(page[0], "function vInvOpen(sel, ask, few) {", "\nfunction touchDock(){"), ROWS + window + AWAY.rstrip("\n"))
    for old in ("function vInvAll() {\n  const mine", "function vBagRow() {\n  const all = vInvAll();\n"):
        patch(cut(page[0], old, "\n}\n") + "\n}\n", "")
    css = voltarakis.voltara_only(bagflow.CSS + CSS).replace("body.volt", "body.kbag").replace(":where(.volt)", ":where(.kbag)")
    end = page[0].rindex("</style>", 0, page[0].index('<div class="wrap">'))
    page[0] = page[0][:end] + css + "\n" + FLIGHT_CSS + page[0][end:]
    patch("document.body.classList.remove('market', 'pictap');", "document.body.classList.remove('market', 'pictap', 'kship');")
    patch(" document.body.classList.toggle('onCase',active);\n", " document.body.classList.toggle('onCase',active);document.body.classList.toggle('kbag',bagShared());\n")
    patch("function invOpen(sel) { if (vKis()) return vInvOpen(sel);", "function invOpen(sel) { if (bagShared()) return vInvOpen(sel);")
    patch("  if (vBar.update && vKis()) vBagRow();\n", "  if (vBar.update && (vKis() || S.mode === 'tally')) vBagRow();\n")
    patch("function ktTray(k) { ", "function ktTray(k) { if (k === 'bag') { ktShut(); return invOpen(); } ")
    # Joining, in every place.
    patch("vAsk('You untie the string", "bagSay('You untie the string")
    patch("return vAsk('You tie the string", "return bagSay('You tie the string")
    patch("['Use', () => vAim(m, 'use')]", "['Use', () => bagAim(m, 'use')]")
    plain = lambda text: re.sub(r"[“”\"’'\\\\]", "", text)
    assert plain(re.search(r"The whole map: .*? sings\.", ROWS)[0]) in plain(cut(page[0], "const TMAPBOTH = ", "\n")), "Tally's words about the star map have changed"
    patch("    const line = s.tied || !any('magnet', 'string')", "    if (mapHalves(...pair)) return bagSay(mapHalves(...pair), [bag, back]);\n    const line = s.tied || !any('magnet', 'string')")
    patch("    vAsk(line + ' You still have both.'", "    bagSay(line + ' You still have both.'")
    patch("if (t) vAim(t, verb); } });", "if (t) bagAim(t, verb); } });")

    # ---- Tally: choosing a thing, then one tap ----
    patch(cut(page[0], "function aimAt(k,verb='use'){", "\n}\n") + "\n}\n", """function aimAt(k,verb='use'){
 const t=bagRow(k);clearPick();if(!t)return;
 targetItem={k,verb};lines.length=0;drawLog();
 vAimBar((verb==='give'?'Give ':'Use ')+theThing(t.name)+' · '+(verb!=='give'?'Tap a person or thing':tAnyone()?'Tap a person':'Find a person'),true);
}
""")
    patch(cut(page[0], "function applyItem(k,verb,id,requested=null,out=tSay){", "\n}\n") + "\n}\n", """function applyItem(k,verb,id,requested=null,out=tSay){
 const t=TS(),room=t.room;
 if(!tCarries(k))return out('Check your Bag. You don’t have that item.');
 // Used on a person, a thing is given. Given to one of these, it is used, so a child who mixes them up still gets there.
 if(id==='chief')return tGiveTo(k,'chief',out===tSay?tNokSays:out);
 if(room==='fuel'&&['drumGap','robot'].includes(id)&&!t.robotAwake&&k==='battery'){
   if(!t.found.mop)return tMop();
   if(requested&&requested!=='in')return out('The battery stays in your Bag.');
   return tWakeMop()
 }
 if(id==='robot'&&t.robotAwake)return tGiveTo(k,'mop',out===tSay?tMopSays:out);
 if(room==='common'&&['ada','teo','ravi'].includes(k)&&['cardTable','v:stools','bigScreen'].includes(id)&&
    (!requested||['on','in'].includes(requested)))return tjTable();
 if(k==='keycard'&&room==='living'&&['chiefLocker','v:padlock'].includes(id)&&requested!=='under')return nokLocker();
 if(k==='seeds'&&room==='greenhouse'&&id==='emptyBed'&&!t.planted&&(!requested||requested==='in'||requested==='on'))return tPlantSeeds();
 if(k==='recorder'&&room==='listening'&&tAlias(id)==='radio')return TJ().done.j13&&t.power?tjRaviStart():tSpot('radio');
 if(k==='can'&&room==='greenhouse'&&/^(bed[123]|emptyBed)$/.test(tAlias(id)))return tAlias(id)==='emptyBed'?tSpot('emptyBed'):tjJ14Start();
 if(verb==='put')return tPut(k,{id},requested,out);
 if(verb==='give'){out(tAnyone()?'Tap the person you want to give it to.':'There’s no one here. Find someone to give it to.');return 'who'}
 return out('That didn’t work here.')
}
""")
    patch(" clearPick();\n if(item){applyItem(item.k,item.verb,id);return true}\n", " if(item&&tOnward(id))return false;\n clearPick();\n if(item){tTry(item,id);return true}\n")
    patch("function tArrive(id, from) { clearPick(); const t = TS();", "function tArrive(id, from) { if (targetItem) aimAt(targetItem.k, targetItem.verb); else clearPick(); const t = TS();")
    patch(cut(page[0], "if(v){clearPick();if(['give','put'].includes(v)){", "· Cancel ×';return}}") + "· Cancel ×';return}}", "if(v){clearPick();if(['give','use'].includes(v)){e.stopImmediatePropagation();return vPickFor(v)}}")

    # ---- Tally: starting from the person or the thing ----
    patch("  widget = { kind: 'tally', btns };\n", "  widget = { kind: 'tally', btns }; tBtns.last = btns;\n")
    patch(cut(page[0], "function tBagPick(ask, ok, onOk, miss) {", "\n") + "\n", "")
    patch(cut(page[0], "function tLockerPick() {", ".concat([['Never mind', () => {}, 0]])); }") + ".concat([['Never mind', () => {}, 0]])); }",
          "const tLockerPick = () => tBagPick('What will you try in the thin slot?', 'keycard', nokLocker, n => `You try ${n} in the thin slot. It doesn’t fit. The gold padlock stays shut.`);")
    for old, new in (("if (!t.gave.locker && (t.pocket || []).length) B.push(['Try something", "if (!t.gave.locker && vInvAll().length) B.push(['🎒 Try something"),
                     ("const B = (t.pocket || []).length ? [['Try something", "const B = vInvAll().length ? [['🎒 Try something"),
                     ("if (!t.planted && (t.pocket || []).length) B.push(['Try something", "if (!t.planted && vInvAll().length) B.push(['🎒 Try something")):
        patch(old, new)
    # Nok asked for the first-aid kit and the two notes, so those buttons say what they are. Everything else goes through the Bag.
    patch("""  [['cocoa', 'Give her the cocoa'], ['presents', 'Give her the presents'], ['badge', 'Give her the badge'], ['stick', 'Give her the walking stick']].forEach(([k, l]) => { if (tHas(k)) B.push([l, () => tChiefGift(k), 1]); }); if (t.chief""", "  if (t.chief")
    patch("  B.push(['Goodbye.', () => { tSay(TJ().done.launch?'Nok waves.", "  B.push(...tNokBag(), ['Goodbye.', () => { tSay(TJ().done.launch?'Nok waves.")
    patch("return tSay(tEndWords(), tNokGifts());", "return tSay(tEndWords(), tNokBtns(tNokGifts()));")
    patch("I’ll keep it here while I work on the supplies.\"' }[k]); }", "I’ll keep it here while I work on the supplies.\"' }[k], tNokBtns(tNokGifts())); }")
    patch("  if(k==='leaf'?!(S.xy&&S.xy.bag):!tHas(k))return out('Check your Bag. You don’t have that item.');\n  const t = TS(), chiefHere", "  if(!tCarries(k))return out('Check your Bag. You don’t have that item.');\n  const t = TS(), chiefHere")
    patch("  if (['cocoa', 'presents', 'badge', 'stick'].indexOf(k) >= 0 && t.chief === 'free') { tChiefGift(k); return; }\n  if (k === 'firstaid') { tChief(); return; }\n",
          "  if (!tMetNok() && !TJ().done.launch) { tChief(); return; }      /* she says who she is first */\n  if (['cocoa', 'presents', 'badge', 'stick'].indexOf(k) >= 0) { tChiefGift(k); return; }\n  if (k === 'firstaid' && t.chief !== 'free') { tNokKit(); return; }\n")
    patch("(TS().robotAwake ? tSay('Mop. He beeps, and follows you everywhere.') : tMop())", "(TS().robotAwake ? tMopSays('Mop. He beeps, and follows you everywhere.') : tMop())")
    patch(" const show=(text,extra=[])=>{\n  const choices=lines.map(", " const show=(text,extra=[],plain=false)=>{\n  const choices=lines.map(")
    patch("tTablePanel(tRoomArtwork(k),p.name,'“'+text+'”',extra.length?extra.concat([back]):choices.concat([['duel07','Play '+p.voice,()=>tCrewOffer(k)],back]));", "tTablePanel(tRoomArtwork(k),p.name,plain?text:'“'+text+'”',extra.length?extra.concat([back]):choices.concat([['duel07','Play '+p.voice,()=>tCrewOffer(k)],...tCrewGive(k,show),back]));")
    # Things from other places have their own names.
    patch("const tPName = k => k==='pens'", "const tPName = k => k.includes(':') ? theThing((bagRow(k) || {}).name || 'thing') : k==='pens'")

    patch("function tCrewChat(k){\n", "function tCrewChat(k,gift){\n")
    patch(" show(k==='ravi'&&m.voyage?(m.voyage==='yes'?", " if(gift)return tCrewTakes(k,gift,show);\n show(k==='ravi'&&m.voyage?(m.voyage==='yes'?")
    patch("  const t = TS(), chiefHere = (TTHINGS.chief && TTHINGS.chief.room === t.room) || (t.room === 'observatory' && t.chief !== 'free'), mopHere = t.robotAwake && t.robotRoom === t.room;\n", "  const t = TS(), chiefHere = tNokHere(), mopHere = tMopHere();\n")
    # A typed name can be a thing from any place. This place's own things win when two are called the same.
    patch(" const keys=TS().pocket.slice();\n if(S.xy&&S.xy.bag>0)keys.push('leaf');\n", " const keys=vInvAll().map(t=>bagKey(t.id));\n")
    patch("return [k,tScore(w,names)+(label.join(' ')===w.join(' ')?2:0)]", "return [k,tScore(w,names)+(label.join(' ')===w.join(' ')?2:0)+(k.includes(':')?0:.1)]")
    # A card with words lies lowest on the picture, where the thing in hand is named. The words come first.
    patch("function readKeep() { if (!S || READNOKEEP) return;", "function readKeep() { document.body.classList.toggle('kread', READ.open); if (!S || READNOKEEP) return;")

    # ---- Tally: nothing is put down any more, and what was put down comes back ----
    patch(cut(page[0], "function tPut(k, at, how, out) {", "\nfunction ") + "\n", "function tPut(k, at, how, out) { return out(tCarries(k) ? 'Keep that in your bag.' : 'Check your Bag. You don’t have that item.'); }\n")
    patch("function tPlacedDraw() { if (!TALLY.api) return; ", "function tPlacedDraw() { if (!TALLY.api) return; if (bagBack(TS())) { save(); drawBag(); } ")
    patch("tally: ['look', 'look in', 'look under', 'look behind', 'take', 'open', 'sit', 'put', 'give', 'use', 'go']", "tally: ['look', 'look in', 'look under', 'look behind', 'take', 'open', 'sit', 'give', 'use', 'go']")
    patch("Nothing happens. You could drop it, put it somewhere, or give it to someone.`", "Nothing happens. You could use it on something or give it to someone.`")
    patch("return out(`Put ${tPName(k)} where? Try: put ${(TPSYN[k] || [k])[0]} on the table, or drop it.`), true;", "return tPut(k, null, null, out), true;")
    patch("'Which one? Choose Put and tap the exact spot. You keep it for now.'", "'Which one? Tap it in the picture. You keep it for now.'")
    patch("const tHolderHint = () => 'Try another spot or use Drop to leave it on the floor.';", "const tHolderHint = () => 'You keep it in your bag.';")
    patch("  B.push(['Drop it here', () => tPut(k, null, null, tSay), 0]);\n", "")

    # ---- Voltara: starting from the person or the thing ----
    patch("if (r !== undefined && r !== true) say(r); }\n/* walk to a thing first, then run */", "if (r !== undefined && r !== true) { say(r); if (v === 'talk' || v === 'use' && VGIVE[best.id] || best.id === 'tower' && ['look', 'open'].includes(v)) vOffer(best, r); } }\n/* walk to a thing first, then run */")
    patch("    else vSayCard(who ? '“No thanks. You keep it.”' : 'That didn’t work here.');\n", "    else { const words = who ? '“No thanks. You keep it.”' : 'That didn’t work here.'; vSayCard(words); if (t.id === 'council') vLumiMenu(); else vOffer(t, words); }\n")
    patch("vLumiLater(); }]).concat([['Goodbye.',", "vLumiLater(); }]).concat(vLumiGive(), [['Goodbye.',")
    return page[0]
