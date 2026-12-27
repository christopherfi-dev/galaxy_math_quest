"""Put, Give and Use from the Actions menu, and Put, Give and Drop in the Bag, as Tally Station does them.

Marc, 27 December: "Repair Put and Give. Codex discovered another problem. Choosing Actions → Put → Paper bird loses the
intended action. Give has the same problem. Study how Tally Station handles these actions and restore that behaviour in KIS."
The rules and the places are in putgive.js. This file joins them to the room, the Bag, the menu and typed words.
"""
from pathlib import Path

CODE = (Path(__file__).resolve().parent / "putgive.js").read_text()


def apply(html: str) -> str:
    def patch(old: str, new: str, times: int = 1) -> None:
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    # The story keeps what was chosen (selected) and now also what the child wants to do with it (doing).
    patch("const held=world.held;\nlet selected=null;\n", "const held=world.held;\nlet selected=null,doing='use';\n")
    patch("spec=withWorkshop(definition())", "spec=carryable(withWorkshop(definition()))")
    patch("function aimTool(k){\n clearPick();\n world.cancel();\n selected=held(k)?k:null;\n if(!selected)return;\n",
          CODE + "function aimTool(k,verb='use'){\n clearPick();\n world.cancel();\n selected=held(k)?k:null;\n if(!selected)return;\n doing=verb;\n")
    patch(" aim.textContent=title(k)+' · Tap a person or thing · Cancel ×';",
          " aim.textContent=title(k)+' · '+({put:'Tap a place',give:'Tap someone'}[verb]||'Tap a person or thing')+' · Cancel ×';")

    # The Bag's own buttons. Give shows only when someone is here, as Tally's does.
    patch("use:()=>aimTool(k),...pairActions(k)\n",
          "use:()=>aimTool(k),...pairActions(k),\n   put:()=>aimTool(k,'put'),drop:()=>dropHere(k),give:host&&people().length?()=>giveFromBag(k):null\n")

    # Pip’s key card, not “the pip’s key card”.
    patch("`What will you do with the ${pick.name.charAt(0).toLowerCase() + pick.name.slice(1)}?`",
          "`What will you do with ${/^[A-Z]\\w*’s /.test(pick.name) ? pick.name : 'the ' + pick.name.charAt(0).toLowerCase() + pick.name.slice(1)}?`")

    # Actions, then Put, Give or Use. It used to open the Bag and forget what the child wanted to do.
    patch("      delete document.body.dataset.tray;\n      $('acts').textContent='Actions ▾';\n      clearPick();invOpen();return;\n",
          "      delete document.body.dataset.tray;\n      $('acts').textContent='Actions ▾';\n      scene.pickFor(b.dataset.v);return;\n")
    patch("    const direct=!verb && !targetItem;\n",
          "    const direct=!verb && !targetItem;\n    if(verb && !engine.busy && scene?.tapLeft?.(ev)){\n      ev.stopImmediatePropagation();\n      return;\n    }\n")
    patch("b.onclick=()=>{fold();takeLeft(p)};left.appendChild(b);\n   }",
          "b.onclick=()=>{fold();takeLeft(p)};left.appendChild(b);\n   }\n   for(const [text,take] of window.kisLeftHere?.()||[]){\n"
          "     const b=document.createElement('button');b.type='button';b.className='btn';b.style.minHeight='44px';\n"
          "     b.textContent=text;b.onclick=()=>{fold();if(!READ.open)take()};left.appendChild(b);\n   }")
    patch("""rows:rows.slice(0,4))chip(item.name,'item',()=>{clearPick();invOpen(item.id)});""",
          """rows:rows.slice(0,4))chip(item.name,'item',()=>{
       // A doing word that is already waiting is for this thing.
       const verb=window.document.getElementById('cmd').value.trim();
       clearPick();
       if(['put','give','use'].includes(verb))aimTool(item.id.slice(4),verb);else invOpen(item.id);
     });""")

    # Every way to cancel ends in clearPick, so it lets go of the chosen thing too.
    patch("   globalId('aim').onclick=()=>{selected=null;clearPick()};\n",
          "   const clearHint=clearPick;\n   clearPick=()=>{selected=null;doing='use';clearHint()};\n   globalId('aim').onclick=()=>clearPick();\n"
          "   window.kisLeftHere=()=>leftThings().map(p=>['Pick up '+the(p.thing),()=>fetchLeft(p)]);\n")
    patch("const connection={\n inventory:true,\n", "const connection={\n inventory:true,\n pickFor,\n tapLeft,\n")

    # A tap in the room: a person first, then a thing the child left, then the place or the thing under the finger.
    patch("   if(selected!=='cap'||!touched('.spr .cad'))return false;\n   selected=null;clearPick();\n",
          "   if(selected!=='cap'||!touched('.spr .cad'))return carryTap(ev);\n   clearPick();\n")
    patch("     crate:Object.hasOwn(stock,p.id)||p.id==='pushed'});\n",
          "     crate:Object.hasOwn(stock,p.id)||p.id==='pushed'});\n"
          "   if(selected&&doing!=='use'&&!pairs(selected,p.id)){declined(selected,doing,FRIENDS[p.id]);return true}\n")
    patch("""   if(mouth()==='dock'&&selected&&belongings[selected])return showSam(selected);
   if(selected==='pippass'||(selected&&mouth()==='engine')){
     const gift=selected;
     selected=null;clearPick();
     if(gift==='pippass'&&mouth()==='engine')return givePipPass();
     return tSay('That doesn’t work here. You keep it in your bag.');
   }
""", """   if(selected){
     const k=selected,how=doing;
     clearPick();
     if(mouth()==='dock'&&belongings[k])return showSam(k);
     if(mouth()==='engine'&&k==='pippass')return givePipPass();
     return declined(k,how,workerName());
   }
""")
    patch(" const tool=selected;\n clearPick();\n present(()=>{\n   if(!tool)return action();\n",
          " const tool=selected,how=doing;\n if(id==='robot'&&tool&&how!=='use'&&!pairs(tool,id)){declined(tool,how,'the robot');return true}\n"
          " clearPick();\n present(()=>{\n   if(!tool)return action();\n")
    patch("   if(objectCommand(text))return true;\n", "   if(objectCommand(text)||carryWords(text))return true;\n")

    # Draw what was left, and keep it on the first crate when that slides away.
    patch("   if(plan.rooms[rid])drawFurniture(local(rid),el);\n }\n",
          "   if(plan.rooms[rid])drawFurniture(local(rid),el);\n }\n settleLeft();\n"
          " for(const [rid,el] of Object.entries(host.engine.roomEls))if(plan.rooms[rid])drawLeft(local(rid),el);\n")
    patch(""" const crate=host.engine.roomEls.ks_dock.querySelector('[data-prop="crate"]');
 if(crate?.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
""", """ for(const crate of host.engine.roomEls.ks_dock.querySelectorAll('[data-prop="crate"],[data-rides="crate"]'))
 if(crate.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
""")

    patch("return {...rehearsal,story:s,repaint:refresh,","return {...rehearsal,story:s,repaint:refresh,leftAt,")  # for the play tests

    # Pip's key card may be on a table somewhere. The clue says where, and Pip doesn't say that it is still in his locker.
    patch(" return held('pippass')?'You have Pip’s key card. He’s in Engine Bay.':\n",
          " if(cardLeft())return cardLeft();\n return held('pippass')?'You have Pip’s key card. He’s in Engine Bay.':\n")
    patch(" if(s.open)return pipLine('You’ve already opened my moon locker!",
          " if(cardLeft())return tSay(cardLeft(),[why,training,['Leave',()=>{}]]);\n"
          " if(s.open)return pipLine('You’ve already opened my moon locker!")
    patch("#toy .stationActions .btn{min-height:46px}\n", "#toy .stationActions .btn{min-height:46px}\n"
          "#toy .fromBag .btn{scroll-margin-bottom:90px}\n"
          "#toy .fromBag .quiet{position:sticky;bottom:0;flex:1 0 100%;margin-top:22px;background:#0b1322;box-shadow:0 12px #0b1322}\n"
          "#toy .fromBag .quiet::before{content:'';position:absolute;left:0;right:0;bottom:calc(100% + 1px);height:30px;background:linear-gradient(#0b132200,#0b1322);pointer-events:none}\n")
    return html
