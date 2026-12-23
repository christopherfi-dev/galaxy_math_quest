"""Restore the old school station's finds and cargo in the private F/G rehearsal."""
from pathlib import Path

HERE = Path(__file__).resolve().parent


def apply(html: str) -> str:
    def change(old, new):
        nonlocal html
        count = html.count(old)
        if count != 1:
            raise ValueError(f"Expected one discovery hook, found {count}: {old[:70]}")
        html = html.replace(old, new, 1)

    # The same inventory handle survives save/restore. A fitted fuse lives in
    # the box, just as a returned key card belongs to its recipient.
    change("function withWorkshop(spec){", """function withWorkshop(spec){
 for(const [room,id,item,name] of [
   ['nav','bolt','bolt','Silver bolt'],['engine','toolbox','oil','Oil can'],
   ['weapons','ammo','fuse','Spare fuse'],['power','plate','platechip','Power star chip']
 ]){
   labels[item]=name;
   spec.rooms[room].spots.push({id,name:id,item,label:name,text:name,empty:'Empty.',
     box:[1,1,25,25],stand:[300,420],...(item==='fuse'?{movable:true,picture:item}:{})});
 }
 spec.rooms.power.spots.push({id:'fusebox',name:'fuse box',text:'A fuse box.',
   box:[1,1,25,25],stand:[300,420],surface:{how:'in'}});""")
    change("placeObjects(plan);installPip(plan);",
           "placeObjects(plan);installPip(plan);installFinds(plan);")
    hook = "const plan=breakfastPlan(),modal=window.document.createElement('dialog');"
    change(hook, '\n'.join((HERE / part).read_text(encoding='utf8') for part in
                            ('discover-gear.js', 'discover-art.js')) + '\n' + hook)
    change("window.stationIcons=Object.fromEntries", """Object.assign(symbols,{oil:oilArt(),fuse:fuseArt(),bolt:boltArt(),platechip:chipIcon});
window.stationIcons=Object.fromEntries""")
    change("function objectChoices(id){", """function objectChoices(id){
 if(findProps[id])return findOptions(id);""")
    change("if(!held(k))return idle();\n if(k==='wrench'", """if(!held(k))return idle();
 if(findProps[id])return useOnFind(k,id);
 if(k==='wrench'""")
    change("if(!selected&&tryObject(p))return true;", """if(!selected&&tryObject(p))return true;
   if(selected&&findProps[p.id]){
     const k=selected;clearPick();present(()=>use(k,p.id));return true;
   }""")
    change("function objectCommand(text){\n if(selected)return false;", """function objectCommand(text){
 if(selected)return false;
 if(tryFindCommand(text))return true;""")
    change("s.up=true;show();return touch('grate');", "s.up=true;show();recordFind('keycard');return touch('grate');")
    change("s.drawer=true;show();return touch('drawer')", "s.drawer=true;show();recordFind('drawer');return touch('drawer')")
    change("s.armFixed=true;save();", "s.armFixed=true;save();recordFind('bot');")
    change("s.scanned=true;show();return say(", "s.scanned=true;show();recordFind('course');return say(")
    change("if(kisTab.current()&&s.open)recordFind('locker');", "if(kisTab.current())restoreFinds();")
    change("cell.star=s.scanned&&spec.rooms[id].spots.some(p=>p.item&&!belongings[p.item]&&!s.taken[p.item]);",
           "cell.star=s.scanned&&Object.keys(SEC_ROOM).some(k=>SEC_ROOM[k]===id&&!S.secrets.includes(k));")
    change("const finds=spec.rooms[c.id].spots.some(o=>o.item&&!s.taken[o.item]);",
           "const finds=Object.keys(SEC_ROOM).some(k=>SEC_ROOM[k]===c.id&&!S.secrets.includes(k));")
    change("hint.textContent=cells.some(cell=>cell.star)?'★ There’s something to collect here. Close the map to walk.':'Close the map. Walk through a door.';",
           """hint.textContent=(S.secrets.length?(Object.keys(SEC_ROOM).length-stationLeft())+' of 18 secrets found. ':'')+
       (cells.some(cell=>cell.star)?'★ A star marks a room with more to discover. ':'')+'Close the map to walk.';""")
    for old in ("A star on the map means there’s something left to collect in that room.",
                "A star marks a room with something left to collect.",
                "A star on your map marks a room with something left to collect."):
        change(old, "A star marks a room with more to discover." if "on your map" not in old else "A star on your map marks a room with more to discover.")

    # Direct Use always aims at the room. Pairing experiments are sibling
    # actions on a selected item. The two compatible items get no special cue.
    change("pick.use && ['use', 'Use'], pick.put", """pick.use && ['use', 'Use'], pick.join && ['join', 'Join with…'], pick.untie && ['untie', 'Untie'], pick.put""")
    change("use:()=>useFromBag(k)", "use:()=>aimTool(k),...pairActions(k)")
    a, b = "function useFromBag(k){", "function heldRows(){"
    change(html[html.index(a):html.index(b, html.index(a))], "")
    a, b = "function choose(k){\n const other=k==='magnet'?", "function give(id,k){"
    change(html[html.index(a):html.index(b, html.index(a))], "function choose(k){invOpen('kis:'+k)}\n")

    # Use the approved manifest and progress, not a second crate puzzle.
    change("if(p.id==='nav_power'){tSay('Load the trolley on the right to clear the lift. Both starred crates must go to Voltara.');return true}",
           "if(p.id==='nav_power'){present(cargo);return true}")
    change("Tap the trolley on the right.”", "Tap the crates in front of the door to Power Bay.”")
    change("Tap the trolley on the right. Voltara", "Tap the crates in front of the door to Power Bay. Voltara")
    change("return 'Scout’s map is on the left. The fuel gauge and cargo trolley are on the right.';",
           "return 'Scout’s map is on the left. The fuel gauge is on the right. '+(s.loaded?'Power Bay is open.':'The crates are in front of the door to Power Bay.');")
    change("cargo:[1354,252,266,185,1440,542]", "cargo:[589,740,749,198,1070,691]")
    change("if(paintFG(id,key,place,x,y,w,h))continue;",
           "if(key==='cargo'||paintFG(id,key,place,x,y,w,h))continue;")
    change("if(id==='nav'&&!s.loaded)place('lift',815,923,370,69,959,rect(0,0,100,100,'#1b2c3b',7)+many(8,i=>path('M'+(i*12)+' 95l7 -90','none',sun,5)));",
           "drawFinds(id,place);")
    change("dockBlocks(plan.rooms.ks_dock);", "dockBlocks(plan.rooms.ks_dock);\n setFindFloor(plan);")
    change("if(m.loaded)s.loaded=true;\n     save();", """if(m.loaded){s.loaded=true;liftLeaving=true}
     save();
     if(!m.loaded)paintLiftSelection();""")
    change("stopCargo?.();stopCargo=null;", "stopCargo?.();stopCargo=null;\n if(liftLeaving)sendCrates();")
    return html
