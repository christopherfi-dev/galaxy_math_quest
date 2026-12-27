"""Repair the five faults Codex found by playing every room on 26 December.

Marc, 26 December: "Ready means these faults are fixed" and "Make the fixed. Then we send it to codex to check".
The faults, with pictures, are in archive/2026-12-26-codex-audit/README.md. The numbers here are the same.
"""

FLOORS = r"""// The Dock, Shield Bay, Crawl Tunnel and Old Store kept the floor of the pictures they had before Marc's paintings, so boots
// could stand on the walls. They now use the same floor as the other painted rooms. Only two of them open at the front.
function fitFloors(plan){
 const opens={ks_dock:false,ks_store:false,ks_shield:true,ks_tunnel:true};
 plan.layout=15;
 const edge=y=>512-(y-473)*294/441;
 for(const [id,open] of Object.entries(opens)){
   const r=plan.rooms[id],dock=id==='ks_dock',store=id==='ks_store';
   // In the Dock, the ship and the crates reach the front wall. The cadet can go behind them and between them. The ship's nose
   // fills the lower half of the right doorway, so the cadet leaves by the upper half.
   r.floor=dock?[[512,473],[1488,473],[1567,592],[1690,600],[1706,634],[1040,634],[1040,914],[940,914],[940,806],[290,806]]:
     [[512,473],[1488,473],[1782,914],...(open?[[1156,914],[1156,999],[844,999],[844,914]]:[]),[218,914]];
   // An older save may have boots or a dropped item where the wall is painted. Step them in, level with where they were.
   const strips=dock?[[0,0,520,544,480,590],[520,0,860,484,870,560],[860,0,1200,484,1000,560],[1200,0,2000,484,1400,570],
       [0,780,918,1125,394,770],[918,900,1100,1125,985,870],[1100,900,2000,1125,1480,590]]:
     [...(store?[[0,0,720,560,600,590],[720,0,2000,484,1000,560]]:[[0,0,2000,484,1000,560]]),
       [0,906,488,1125,470,880],[488,906,860,1125,820,880],[1140,906,1226,1125,1150,880],[1226,906,2000,1125,1590,870],
       ...(open?[]:[[860,906,1140,1125,1000,880]])];
   for(let y=484;y<906;y+=30){
     const at=edge(y+30),level=Math.min(900,Math.max(500,y+15));
     strips.push([0,y,at+34,y+30,at+80,level],
       dock&&y>=604?[1966-at,y,2000,y+30,1480,590]:[1966-at,y,2000,y+30,1920-at,level]);
   }
   r.formerFloor=[...(r.formerFloor||[]),...Array.from({length:14},(_,i)=>i+1).flatMap(from=>
     strips.map(([l,t,a,b,x,y])=>({from,box:[l,t,a,b],feet:[x,y],drop:[x,y]})))];
 }
 // Shield Bay's crew pictures are on the wall. The cadet stops on the floor below them, as in Engine Bay.
 plan.rooms.ks_shield.spots.find(p=>p.id==='display_shield').stand=[452,652];
}
fitFloors(plan);
"""

BAG = r"""   invAll=heldRows;
   // The Bag row under Actions lists the same things as the Bag button. It folds as Tally's does: five things show, or four and a count.
   const words=drawBag;
   drawBag=()=>{
     words();
     const rows=heldRows(), row=window.document.getElementById('bag');
     row.innerHTML='<span class="lab">Bag</span>'+(rows.length?'':'<span class="note">Your bag is empty.</span>');
     if(!rows.length)return;
     const chip=(text,kind,tap)=>{
       const b=window.document.createElement('button');
       b.type='button';b.className='word '+kind;b.textContent=text;b.onclick=tap;
       row.append(b);
     };
     chip('Inventory','invb',()=>{clearPick();invOpen()});
     for(const item of bagOpen||rows.length<=5?rows:rows.slice(0,4))chip(item.name,'item',()=>{clearPick();invOpen(item.id)});
     if(rows.length>5)chip(bagOpen?'fewer':'+ '+(rows.length-4)+' more','fold',()=>{bagOpen=!bagOpen;drawBag()});
   };
"""

MENU = """    if(b?.id==='acts'){
      drawBag();
      // Opening Actions again keeps the doing word, so a child can still finish with a word from the list.
      const verb=document.body.dataset.tray!=='actions'&&$('cmd').value.trim(), hint=$('aim').textContent;
      if(verb&&!$('aim').hidden)setTimeout(()=>{
        if(document.body.dataset.tray!=='actions'||$('cmd').value)return;
        $('cmd').value=verb+' ';mark();$('aim').hidden=false;$('aim').textContent=hint;
      });
      return;
    }
    if(spec.roomControls && b?.dataset.v && b.dataset.v!=='go') {
      // Fold the menu, as Tally does, so it never covers the thing the child wants to tap.
      e.stopPropagation();
      clearPick();
      $('cmd').value=b.dataset.v+' ';
      mark();
      $('aim').hidden=false;
      $('aim').textContent=b.textContent+' · Tap a person or object  ×';
      delete document.body.dataset.tray;
      $('acts').textContent='Actions ▾';
      return;
    }
"""


def apply(html: str) -> str:
    def patch(old: str, new: str, times: int = 1) -> None:
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    # 1. The Firefly sum always ended in the goal, so it said 65 + 20 = 95. Before a child types it asks 65 + ? = 95. While they
    # type it says 65 + 20 = ?. After Get energy it ends in what their number really makes, 85. The goal stays in the question
    # and beside the bar. The space for the answer never changes, so the sum doesn't move while a child reads it.
    patch("#closeLook .sr output{display:inline-block;", "#closeLook .sr .sr-makes{display:inline-block;min-width:3ch}\n#closeLook .sr output{display:inline-block;")
    patch("= ${full}`:'+ <output aria-label=\"Units to add\">", "= <span class=\"sr-makes\">${full}</span>`:'+ <output aria-label=\"Units to add\">")
    patch("   const out=$('output');\n   if(out)out.textContent=state.digits||'?';\n }\n function type(k){\n   stop();R.key(state,k)",
          "   const out=$('output');\n   if(out)out.textContent=state.digits||'?';\n   const makes=$('.sr-makes');\n"
          "   if(makes)makes.textContent=!state.digits?full:state.notice?left+Number(state.digits):'?';\n }\n function type(k){\n   stop();R.key(state,k)")

    # 2. Actions said the Bag was empty. It was reading the Tally Station bag.
    patch("   invAll=heldRows;\n", BAG)

    # 3. The Actions menu stayed open over the room after a doing word.
    start = html.index("    if(spec.roomControls && b?.dataset.v && b.dataset.v!=='go') {\n      // Keep the Here words available.")
    end = html.index("    if(b?.dataset.w) {\n", start)
    html = html[:start] + MENU + html[end:]

    # 4. Boots on the wall. This runs before the doorways are opened, which cuts each side door into the floor.
    patch("fitPower(plan);\n// The side doorways", "fitPower(plan);\n" + FLOORS + "// The side doorways")

    # 5. Pip's key card did nothing at his own cupboard. The child had the right idea, so Pip notices and asks for it in the
    # words he already uses. Marc approved the new line for a thing used in the wrong place. It is Tally Station's.
    patch("   if(selected&&(selected==='pippass'||['pipphoto','note','locker','tools'].includes(p.id))){\n",
          "   if(selected==='pippass'&&p.id==='tools'){selected=null;clearPick();visitPipLocker(answersFrom(cast.engine),true);return true}\n"
          "   if(selected&&(selected==='pippass'||['pipphoto','note','locker','tools'].includes(p.id))){\n")
    patch("""   const answers=crew.answers.slice();
   if(s.seenPhoto&&crew.memory)answers.push([s.newPhoto?'Our new photo':'The old photo',crew.memory]);
   if(mouth()==='engine')""", """   const answers=answersFrom(crew);
   if(mouth()==='engine')""")
    patch("function greet(){\n", """function answersFrom(crew){
 return s.seenPhoto&&crew.memory?[...crew.answers,[s.newPhoto?'Our new photo':'The old photo',crew.memory]]:crew.answers.slice();
}
function greet(){
""")
    patch("'You put it back in your bag.'", "'That doesn’t work here. You keep it in your bag.'", 3)
    return html
