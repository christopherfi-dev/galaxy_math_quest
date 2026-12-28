"""Giving, using and joining things from the bag.

Marc, 27 December: "I kind of liked how the newer version was. Where I could touch an item and I could merge your items together
and I could choose to give or use an item and touch the thing. I think that's the one thing with the tally station was not good."
"There's no need to actually drop anything ever?" "Because this one has a lot more quests and tally did we actually have to find
things and give them to different people". He agreed to these steps the same day: touch the thing, choose Give, Use or Join with,
then touch the person or the thing. There is no Put and no Drop.
The rules are in bagflow.js. This file joins them to the room, the bag, the menu and typed words.
"""
from pathlib import Path

CODE = (Path(__file__).resolve().parent / "bagflow.js").read_text()
CSS = """#aim:has(.aimx){display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 10px}
#aim .aimx{margin-left:auto;padding:3px 11px;border-radius:9px;background:#08294b;color:#ffe499;white-space:nowrap}
@media(min-width:900px) and (orientation:landscape){
 body.onCase.desk #tbrief:has(#aim:not([hidden]) .aimx) .mbtn{display:none!important}
 body.onCase.desk #tbrief #aim:has(.aimx){grid-column:1/-1;min-height:44px}
 body.onCase.desk #tbrief #aim:not(:has(.aimx)){margin:0;padding:5px 9px;font-size:14px;line-height:1.25}
}
body.onCase:has(#stageview:not([hidden])>.invpic) .console>.log{display:none}
body.onCase:has(#stageview:not([hidden])>.invpic) .console{grid-template-rows:minmax(0,1fr)!important}
body.onCase #stageview:has(>.invpic){padding-bottom:4px}
body.onCase #stageview>.invpic{gap:6px}
#stageview .invpic>.invdet{order:1}
#stageview .invgap{visibility:hidden}
#stageview .invhere{gap:10px;padding:8px 10px}
#stageview .invhere .invbig{width:72px;height:72px}
#stageview .invhere h4{margin:0 0 2px;font-size:1.1rem}
#stageview .invhere p{font-size:1rem;line-height:1.25}
body.onCase #stageview>.invpic.snug{gap:5px;padding-top:8px;padding-bottom:4px}
#stageview .snug .invgrid{gap:6px}
#stageview .snug .invh{margin:0;font-size:1rem}
#stageview .snug .invdet{padding:6px 12px}
#stageview .snug .invdet h4{margin:0 0 2px;font-size:1.1rem}
#stageview .snug .invdet p{font-size:1.05rem;line-height:1.25}
#stageview .snug>.invdet{min-height:92px;box-sizing:border-box}
#stageview .snug .invbig{width:72px;height:72px}
#stageview .snug .invhere .invbig{width:56px;height:56px}
#stageview .snug .invcard{min-height:52px;padding:4px 10px}
#stageview .snug .invcard .invimg{width:42px;height:42px}
#stageview .snug .invcard .invs{-webkit-line-clamp:2}
#stageview .tight .invcard .invs{display:none}
#stageview .tight .invbig{width:56px;height:56px}
@media(min-width:600px) and (orientation:portrait){
 body.onCase:not(.task) #tbrief:not([hidden]){min-height:95px;align-content:start}
}
@media(max-width:599px) and (orientation:portrait){
 body.onCase:has(#stageview:not([hidden])>.invpic) .console{height:calc(100dvh - 76px)!important}
}
"""


def apply(html: str) -> str:
    def patch(old: str, new: str, times: int = 1) -> None:
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    # The story keeps what was chosen (selected) and what the child wants to do with it (doing).
    patch("const held=world.held;\nlet selected=null;\n", "const held=world.held;\nlet selected=null,doing='use';\n")
    # Builds tried on 27 December could leave things in rooms. Those things go back in the bag before the save is checked.
    patch("try{old=JSON.parse(localStorage.getItem(key))}catch{}\nconst world=GMQWorld.create(spec,old),s=world.state;\n",
          "try{old=JSON.parse(localStorage.getItem(key))}catch{}\nif(Array.isArray(old?.placed))old.placed=old.placed.filter(p=>p?.how!=='floor');\n"
          "const world=GMQWorld.create(spec,old),s=world.state;\n")
    patch("function aimTool(k){\n clearPick();\n world.cancel();\n selected=held(k)?k:null;\n if(!selected)return;\n",
          CODE + "function aimTool(k,verb='use'){\n clearPick();\n world.cancel();\n selected=held(k)?k:null;\n if(!selected)return;\n doing=verb;\n")
    patch(" const aim=window.document.getElementById('aim');\n aim.hidden=false;\n aim.textContent=title(k)+' · Tap a person or thing · Cancel ×';",
          " telling++;aimBar(aimWords(k,verb),true);")
    patch("   if(selected)aimTool(selected);\n   return;\n", "   if(selected)aimTool(selected,doing);\n   return;\n")

    # The bag. Touching a thing shows its picture and words, so it needs no Look button here.
    patch("use:()=>aimTool(k),...pairActions(k)\n", "use:()=>begin(k,'use'),give:()=>begin(k,'give'),...pairActions(k)\n")
    patch("const vb = pick ? [['look', 'Look'],",
          "const vb = pick ? pick.w === 'kis' ? [['give', 'Give'], ['use', 'Use'], pick.join && ['join', 'Join with…'], pick.untie && ['untie', 'Untie']].filter(Boolean) : [['look', 'Look'],")
    patch("`What will you do with the ${pick.name.charAt(0).toLowerCase() + pick.name.slice(1)}?`",
          "`What will you do with ${/^[A-Z]\\w*’s /.test(pick.name) ? pick.name : 'the ' + pick.name.charAt(0).toLowerCase() + pick.name.slice(1)}?`")
    # The bag can also ask for one thing (ask): the thing to give or use, or the one to join to another. One touch is enough.
    patch("function invOpen(sel) {", "function invOpen(sel, ask) {")
    patch("const all = invAll(), per = invPer(),", "ask = ask || (sel == null && widget && widget.kind === 'inv' ? widget.ask : null); const all = invAll().filter(t => t.id !== ask?.skip || t.id === sel), per = invPer(),")
    patch("  widget = { kind: 'inv', page, sel: pick ? pick.id : null };\n", "  widget = { kind: 'inv', page, sel: pick ? pick.id : null, ask };\n")
    patch("${all.length ? (pick ? `What", "${ask ? ask.note : all.length ? (pick ? `What")
    patch("b.onclick = () => { beep(560, .04); invOpen(b.dataset.inv); });",
          "b.onclick = () => { beep(560, .04); if (ask) { const id = b.dataset.inv; closeToy(); invUsed([id]); return ask.take(id); } invOpen(b.dataset.inv); });")
    # Joining stays in the bag: touch the other thing. It used to be a list of words.
    patch(""" return {join:()=>present(()=>{
   say('What would you like to join to the '+title(k).toLowerCase()+'?',[
     ...others.map(x=>[title(x),()=>{
""", """ return {join:()=>invOpen(null,{note:'What would you like to join to '+the(k)+'?',skip:'kis:'+k,at:Math.floor(invAll().findIndex(t=>t.id==='kis:'+k)/invPer()),take:id=>present(()=>{
       const x=id.slice(4);
""")
    patch("""       say(line+' You still have both.',[['Bag',bag],leave]);
     }]),['Cancel',bag]
   ]);
 })};
""", """       say(line+' You still have both.',[['Bag',()=>invOpen('kis:'+k)],leave]);
     })})};
""")
    # Bag goes back to the thing they were joining. It used to go back to page 1.
    patch("['Use',()=>{selected='magnet'}],['Bag',bag],leave]);", "['Use',()=>{selected='magnet'}],['Bag',()=>invOpen('kis:magnet')],leave]);")
    patch("""</div>` : ''}<div class="field"><button class="btn quiet" type="button" id="leave">Close</button></div>`);
  const sv = $('stageview'); sv.innerHTML = `<div class="invpic">""", """</div>` : ''}<div class="field"><button class="btn quiet" type="button" id="leave">${ask?.skip ? 'Back' : 'Close'}</button></div>`);
  const sv = $('stageview'); sv.innerHTML = `<div class="invpic">""")
    patch("  $('leave').onclick = () => closeToy(); }\nfunction mark()", "  $('leave').onclick = () => ask?.skip ? invOpen(ask.skip) : closeToy(); }\nfunction mark()")
    # The other thing is often beside the first one, so joining starts on the same page.
    patch("let page = w ? Math.min(w.page, pages - 1) : 0;", "let page = Math.min(w ? w.page : ask?.at || 0, pages - 1);")
    # On an iPad the open thing goes under the list, in a place kept for it, so the list never moves. On top, it pushed every card
    # down and the next touch landed on the wrong thing. On a phone the card opens where it is. A big picture on top pushed the last things off the screen.
    patch("<div class=\"invpic\">${pick ? `<div class=\"invdet", "<div class=\"invpic\">${!pick && all.length && window.innerWidth >= 600 ? '<div class=\"invdet haspic invgap\"><i class=\"invbig\"></i></div>' : ''}${pick && window.innerWidth >= 600 ? `<div class=\"invdet")
    patch("<div class=\"invgrid\">${a.map(t => `", "<div class=\"invgrid\">${a.map(t => pick && pick.id === t.id && window.innerWidth < 600 ? `<div class=\"invdet haspic invhere\" data-inv=\"${t.id}\">${invPic(t, 400) ? `<img class=\"invbig\" src=\"${invPic(t, 400)}\" alt=\"\">` : ''}<div><h4>${t.name}</h4><p>${t.look}</p></div></div>` : `")
    # Nothing on the page may hide below the edge. If the page is too tall, the pictures and gaps get smaller.
    patch("  sv.querySelectorAll('[data-inv]').forEach(b => b.onclick = () => { beep(560, .04);",
          "  const fit = sv.firstElementChild; for (const c of ['snug', 'tight']) if (fit.scrollHeight > fit.clientHeight + 1) fit.classList.add(c);\n"
          "  sv.querySelectorAll('[data-inv]').forEach(b => b.onclick = () => { beep(560, .04);")
    # More things to a page, so fewer hide on the next one, and page buttons that say where they go.
    patch("function invPer() { return window.innerWidth < 600 ? 4 : 6; }", "function invPer() { const w = window.innerWidth, h = window.innerHeight; return h < 720 && (w < 600 || h < 500) ? 3 : w < 600 ? 4 : 9; }")
    patch("""<button class="btn quiet" type="button" data-ipg="-1"${page ? '' : ' disabled'}>Back</button><span class="note">Page ${page + 1} of ${pages}</span><button class="btn quiet" type="button" data-ipg="1"${page < pages - 1 ? '' : ' disabled'}>Next</button>""",
          """${page ? `<button class="btn quiet" type="button" data-ipg="-1">◀ Page ${page}</button>` : ''}<span class="note">Page ${page + 1} of ${pages}</span>${page < pages - 1 ? `<button class="btn quiet" type="button" data-ipg="1">Page ${page + 2} ▶</button>` : ''}""")
    patch("#toy .stationActions .btn{min-height:46px}\n", "#toy .stationActions .btn{min-height:46px}\n" + CSS)

    # The Actions menu has no Put.
    patch("'push', 'sit', 'put', 'give', 'use', 'go'] };", "'push', 'sit', 'give', 'use', 'go'] };")
    patch("      delete document.body.dataset.tray;\n      $('acts').textContent='Actions ▾';\n      clearPick();invOpen();return;\n",
          "      delete document.body.dataset.tray;\n      $('acts').textContent='Actions ▾';\n      scene.pickFor(b.dataset.v);return;\n")

    # Every way to cancel ends in clearPick, so it lets go of the chosen thing too. A door doesn't cancel.
    patch("   globalId('aim').onclick=()=>{selected=null;clearPick()};\n",
          "   const clearHint=clearPick;\n   clearPick=()=>{selected=through=null;doing='use';clearHint()};\n   globalId('aim').onclick=()=>clearPick();\n"
          "   globalId('roomReading').addEventListener('click',tapPast);\n")
    patch("addEventListener('click',()=>{selected=null;permit=null},true);", "addEventListener('click',()=>{selected=null;permit=null;if(!READ.open)freshWords()},true);")
    patch("    arrive(id) {\n      placeMarker();\n      clearPick();\n      scene?.arrive?.(id);\n",
          "    arrive(id) {\n      const keep=scene?.holding?.();\n      placeMarker();\n      clearPick();\n      scene?.arrive?.(id);\n      keep?.();\n")
    patch("const connection={\n inventory:true,\n", "const connection={\n inventory:true,\n pickFor,\n holding,\n")

    # A tap in the room.
    patch("   if(selected!=='cap'||!touched('.spr .cad'))return false;\n   selected=null;clearPick();\n",
          "   const self=touched('.spr .cad');\n   if(selected!=='cap'||doing==='give'||!self)return carryTap(ev,self);\n   clearPick();tellWhere('cap');\n")
    patch(" interact(p){\n   rememberObject(p);\n", " interact:interactWith,\n meet(p){\n   rememberObject(p);\n")
    patch("     crate:Object.hasOwn(stock,p.id)||p.id==='pushed'});\n",
          "     crate:Object.hasOwn(stock,p.id)||p.id==='pushed'});\n   const answer=carried(p);\n   if(answer!==null)return answer;\n")
    patch(" onRobot:()=>workshopAction('robot'),\n", " onRobot:robotTap,\n")
    # Using a thing in the wrong place gets one plain answer, in Marc's words. Finds and the keypad keep their own.
    patch("wrenchReply(p.id):'That doesn’t work here. You keep it in your bag.')", "wrenchReply(p.id):CANT)", 2)
    patch("   'There’s nothing here that fits the jaws of your wrench.';", "   CANT;")
    patch(" say('That didn’t work. You still have it.');\n", " say(CANT);\n")
    # Marc, 28 December: say what the try did, not “you can't do that!!”
    patch("return tSay('You can’t do that with the '+s.name+'.');", "return tSay('That didn’t work here.');")
    patch("return 'You can’t do that here.';", "return 'That didn’t work here.';")
    # Anyone at work takes the thing, has something to say about it, or says no thanks.
    patch("""   if(mouth()==='dock'&&selected&&belongings[selected])return showSam(selected);
   if(selected==='pippass'||(selected&&mouth()==='engine')){
     const gift=selected;
     selected=null;clearPick();
     if(gift==='pippass'&&mouth()==='engine')return givePipPass();
     return tSay('That doesn’t work here. You keep it in your bag.');
   }
""", """   if(selected){
     const k=selected;
     clearPick();
     tellWhere(k,workerName());
     if(mouth()==='dock'&&belongings[k])return showSam(k);
     if(mouth()==='engine'&&k==='pippass')return givePipPass();
     return noThanks();
   }
""")
    patch("   if(objectCommand(text))return true;\n", "   if(objectCommand(text)||carryWords(text))return true;\n")
    return html
