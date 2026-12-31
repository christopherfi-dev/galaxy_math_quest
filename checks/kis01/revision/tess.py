"""Tess, the locked Trophy Room, the way behind the wall, and the inside of the child's ship. Released with Tess.

Marc, 30 December: "The cockpit stays locked." "The child first discovers Tess inside the locked Trophy Room." "No minimum number of
ship parts." "No automatic appearance of the cockpit key." The way there is the one the station already had: magnet and string, steel
key, Trophy Room. A child can also finish the station and launch without any of this. No cards, no hints and no maths.

tess.js has Tess, her mystery and the passage. myship.js is the inside of the ship. tess.css is for both.
The art is temporary: archive/2026-12-30-tess-and-ship/paint.py makes the four rooms from pictures already in the game.
"""
import re
from pathlib import Path
import base64, json

HERE = Path(__file__).resolve().parent
ART = HERE.parent / "archive/2026-12-30-tess-and-ship/pictures"


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    before = ".fixture[data-prop=sample] .jarWait circle{animation:jarWait 2.4s infinite}"
    patch(before, (HERE / "tess.css").read_text().strip() + "\n" + before)
    art = {p.stem: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode() for p in sorted(ART.glob("*.webp"))}
    pictures = ("Object.assign(roomArt," + json.dumps(art) + ");\nObject.assign(roomArt.sizes," +
                json.dumps({k: [2000, 1125] for k in art if not k.endswith('_trim')}) + ");\n")
    patch("installFinds(plan);\ninstallDisplayWalls(plan);",
          pictures + (HERE / "tess.js").read_text() + (HERE / "myship.js").read_text() +
          "installTess(plan);\ninstallFinds(plan);\ninstallDisplayWalls(plan);")

    patch("el('.dm-where').textContent='You are in the '+current().name;",
          "el('.dm-where').textContent='You are '+({'Your Ship':'in your ship','Your Kitchen':'in your kitchen','Your Bedroom':'in your bedroom','Behind the Wall':'behind the wall'}[current().name]||'in the '+current().name);")
    # Two rooms that only a secret way leads to, and the key that Tess has.
    patch("tunnel:'Crawl Tunnel',store:'Old Store'};", "tunnel:'Crawl Tunnel',store:'Old Store',cabin:'Your Ship',wall:'Behind the Wall',kitchen:'Your Kitchen',bed:'Your Bedroom'};")
    patch("  power:[['board','Wire board','grid',27,63,187,165],", "  cabin:[],wall:[],kitchen:[],bed:[],\n  power:[['board','Wire board','grid',27,63,187,165],")
    patch("const layout={\n dock:{wing:", "const layout={\n cabin:{},wall:{},kitchen:{},bed:{},\n dock:{wing:")
    patch("const decor={\n dock:", "const decor={\n cabin:['#ee8436','docking','Make yourself at home.'],\n wall:['#7a5a3c','living','Somebody has been here a lot.'],\n kitchen:['#ee8436','living','Something smells of toast.'],\n bed:['#ee8436','living','Your bed looks very comfy.'],\n dock:")
    patch("rooms.club.mapHidden=rooms.tunnel.mapHidden=", "rooms.cabin.mapHidden=rooms.kitchen.mapHidden=rooms.bed.mapHidden=rooms.wall.mapHidden=rooms.club.mapHidden=rooms.tunnel.mapHidden=")
    patch("spec=withWorkshop(definition())", "spec=withTess(withWorkshop(definition()))")
    patch("for (const id of reachable) for (const s of Object.values(edges[id]))\n        if (s.exit.shortcut!==true && (",
          "for (const id of reachable) for (const s of [...Object.values(edges[id]),...shortcuts[id].filter(s=>s.exit.only)])\n        if ((s.exit.shortcut!==true || s.exit.only) && (")
    patch("club:'H3',tunnel:'G2',store:'G3'}[id];", "club:'H3',tunnel:'G2',store:'G3',cabin:'Cabin',wall:'Behind_wall',kitchen:'Kitchen',bed:'Bedroom'}[id];")
    patch(" drawFinds(id,place,host);", " drawFinds(id,place,host);\n drawTess(id,place,host);")

    # Everything new answers a tap in the same way as the rest of the station.
    patch("function objectChoices(id){\n", "function objectChoices(id){\n if(Object.hasOwn(tessThings,id)){const pair=tessThings[id]();if(pair)return pair}\n")
    patch("function tryObject(p,verb='',reply=''){\n", "function tryObject(p,verb='',reply=''){\n if(Object.hasOwn(tessNow,p.id)){tessNow[p.id]();return true}\n")
    patch(" shut(id){\n   if(id===permit){permit=null;return false}\n", " shut(id){\n   if(id===permit){permit=null;return false}\n   if(Object.hasOwn(tessDoors,id))return !tessDoors[id]();\n")
    patch("const shut=p=>!!opened[p.id]&&!s[opened[p.id]];", "const shut=p=>Object.hasOwn(tessDoors,p.id)?!tessDoors[p.id]():!!opened[p.id]&&!s[opened[p.id]];")
    patch("pippass:['tools']};\n", "pippass:['tools'],wings:['dock_cabin']};\n")
    patch(" if(findProps[id])return useOnFind(k,id);\n", " if(findProps[id])return useOnFind(k,id);\n if(k==='wings'&&id==='dock_cabin')return openShip();\n")
    patch("const things={pippass:'Pip’s card has a spanner on it.',", "const things={wings:'A little key with wings. They wiggle.',pippass:'Pip’s card has a spanner on it.',")
    patch("window.stationRooms=Object.fromEntries(", "window.stationIcons['kis:wings']=uriOf(wingsArt);\nwindow.stationRooms=Object.fromEntries(")
    # A treasure on a shelf in the ship isn't in the Bag.
    patch(" const rows=s.pocket.filter(k=>!s.tied || k!=='string').map(", " const rows=s.pocket.filter(k=>(!s.tied || k!=='string')&&!onShelf(k)).map(")

    # The blue door slides open in front of the child.
    patch(" if(k==='key'&&id==='door'){\n   s.unlocked=true;show();return touch('door');\n }", " if(k==='key'&&id==='door'){\n   s.unlocked=true;show();return slideDoor();\n }")
    patch("say('The door is open.',[['Go in',()=>go(world.here('launch_club'))],leave])", "say('The blue door is wide open.',[['Go in',()=>go(world.here('launch_club'))],leave])")
    # The ship always offers its cockpit first, wherever on the ship the child taps.
    start = html.index("function inspectShip(){\n if(uncheered())"); end = html.index("\n}\n", start)
    body = html[start:end]
    assert body.count("say(identity+") == 8, body.count("say(identity+")
    html = html[:start] + body.replace("say(identity+", "hullSay(identity+") + html[end:]
    # Redrawing a room leaves the picture of another room inside it alone.
    patch("function drawFurniture(id,host) {\n host.querySelectorAll('.fixture').forEach(el=>el.remove());", "function drawFurniture(id,host) {\n host.querySelectorAll('.fixture').forEach(el=>{if(!el.closest('.roomCopy'))el.remove()});")

    # Tess stands in the rooms as the other cadets do.
    patch(" engine.setMates([]);\n if(!crew)return;\n", " engine.setMates([]);\n if(!crew){engine.setMates(tessMates(id));dressTess(id);return}\n")
    patch("x:crew.x,y,face,tall:tall[id]}]);\n", "x:crew.x,y,face,tall:tall[id]},...tessMates(id)]);\n   dressTess(id);\n")
    patch(" mateTap:()=>{rememberPerson();return greet()},", " mateTap:id=>{if(id==='tess')return meetTess();rememberPerson();return greet()},")
    patch("   const touched=selector=>Array.from(here.querySelectorAll(selector)).some(node=>{\n",
          "   const touched=(selector,name)=>Array.from(here.querySelectorAll(selector)).some(node=>{\n     if(name&&node.textContent!==name)return false;\n")
    patch("   if(touched('.rm-mate:not(.fixture)')){", "   if(touched('.rm-mate:not(.fixture)','Tess')){meetTess();return true}\n   if(touched('.rm-mate:not(.fixture)')){")
    patch("     if(person&&!widget&&knownName(person.name.toLowerCase()))", "     if(tessHere()&&!widget&&knownName('tess'))words.unshift(['tess','Tess']);\n     if(person&&!widget&&knownName(person.name.toLowerCase()))")
    patch("   if(objectCommand(text)||carryWords(text))return true;\n", "   if(tessHere()&&/^(?:(?:talk to|speak to|ask|look at|look) )?tess$/.test(text)){meetTess();return true}\n   if(objectCommand(text)||carryWords(text))return true;\n")
    patch(" w=w.replace(/^(?:cadet|coach) /,'');\n", " w=w.replace(/^(?:cadet|coach) /,'');\n if(w==='tess'&&tessHere())return meetTess;\n")
    patch("const someoneHere=()=>", "const someoneHere=()=>tessHere()||")
    patch("   save();refresh();startShift(s.room);drawStatus();dockWords();cheer();\n", "   save();refresh();startShift(s.room);drawStatus();dockWords();cheer();tessArrives(s.room);\n")
    patch("const rehearsal=startWorld(plan,connection);\ndockWords();\n", "const rehearsal=startWorld(plan,connection);\ndockWords();\nwatchTess();wear();if(aboardShip(s.room))refresh();\n")

    # What everybody says about Tess: one question each, among the ones they already have.
    patch(" return s.seenPhoto&&crew.memory?[...crew.answers,[s.newPhoto?'Our new photo':'The old photo',crew.memory]]:crew.answers.slice();",
          " const more=['dock','weapons'].includes(mouth())?tessAsk(mouth()):[];\n"
          " return s.seenPhoto&&crew.memory?[...more,...crew.answers,[s.newPhoto?'Our new photo':'The old photo',crew.memory]]:[...more,...crew.answers];")
    patch("   ['What happened?',()=>tSay('“I was late for breakfast. I got here in one boot and one sock!”')],\n",
          "   ['What happened?',()=>tSay('“I was late for breakfast. I got here in one boot and one sock!”')],\n   ...tessAsk('mess',chat),\n")
    patch(" if(s.boot==='told')return tSay('Lou grins. “I’ll check the dock. I hope that boot fits!”');", " if(s.boot==='told')return tSay('Lou grins. “I’ll check the dock. I hope that boot fits!”',[...tessAsk('mess',chat),['Leave',()=>{}]]);")
    patch("You’ll never guess what I found inside it. A piece of toast!”')],['Leave',()=>{}]]);", "You’ll never guess what I found inside it. A piece of toast!”')],...tessAsk('mess',chat),['Leave',()=>{}]]);")
    patch("   [s.mug?'My mug':'The parcel',mugChoice],['Which mug is yours?',", "   [s.mug?'My mug':'The parcel',mugChoice],...tessAsk('bea',text=>say(text,[['Back',bea],leave])),['Which mug is yours?',")
    patch("That one’s mine.”')],...photos,['What about Scout?',askBeaAboutSignal],leave]);", "That one’s mine.”')],...(photos.length?[['Something else',()=>say('“What would you like to know?”',[...photos,['What about Scout?',askBeaAboutSignal],['Back',bea],leave])]]:[['What about Scout?',askBeaAboutSignal]]),leave]);")
    patch(" replies.push(['What are those pictures?',aboutShields],\n", " replies.push(...tessAsk('shield',chat),['What are those pictures?',aboutShields],\n")
    patch("     ['Leave',()=>{}]\n   ]);\n   else tSay(news);\n", "     ...tessAsk('shield',chat),['Leave',()=>{}]\n   ]);\n   else tSay(news,[...tessAsk('shield',chat),['Leave',()=>{}]]);\n")
    patch("['What’s for lunch?',lunch],['Can I see your drawing?',drawing],...island,", "['What’s for lunch?',lunch],...tessAsk('leo',text=>say(text,[leave])),['Can I see your drawing?',drawing],...island,")
    patch("[['What are you drawing?',drawing],...island,['Can we fly", "[['What are you drawing?',drawing],...tessAsk('leo',text=>say(text,[leave])),...island,['Can we fly")
    patch("     ['Leave',()=>{}]]);\n };\n ask();\n}\nfunction creditNavigation(){", "     ...tessAsk('power',text=>salSays(text,more)),['Leave',()=>{}]]);\n };\n ask();\n}\nfunction creditNavigation(){")
    patch("   if(routesOpen())asks.push(['The two extra routes',()=>offerRoutes()]);\n   const [cargo,scout,start,routes,out,island,extra]=asks,plan=extra||start;\n",
          "   if(routesOpen())asks.push(['The two extra routes',()=>offerRoutes()]);\n   const [cargo,scout,start,routes,out,island,extra]=asks,plan=extra||start;\n   const [song]=tessAsk('nav',text=>salSays(text,back));\n")
    patch(":!s.loaded?[cargo,plan]:[plan,scout]),island];", ":!s.loaded?[cargo,plan]:[plan,scout]),song];")
    # Pip's questions are picked by number, so this one goes in with his stories.
    patch("[choices[0],...choices.slice(3),['Back',back]]);", "[...tessAsk('engine',text=>pipLine(text.replace(/^“|”$/g,''),[['Ask another question',back]])),choices[0],...choices.slice(3),['Back',back]].filter(([q],i,all)=>q!=='Back'||all.length<5));")
    # Jo is asked about the locked cockpit, and is the first to say Tess's name.
    patch(" if(choices.length)choices.push(['More questions',()=>say(card&&progress?progress:'“What would you like to know?”',[ship,knock,lesson,['Back',meetJo],leave])]);\n else choices.push(ship,knock,lesson);",
          " const inside=askJoInside();\n if(choices.length)choices.push(['More questions',()=>say(card&&progress?progress:'“What would you like to know?”',[inside,ship,knock,lesson,leave])]);\n else choices.push(inside,ship,knock,lesson);")
    patch("   if(choices.length===4)choices.splice(0,4,", "   if(choices.length>3)choices.splice(0,4,")
    # Two functions with one name don't cause an error: the later one silently takes over. That broke Target Practice on 31 December.
    mine = html.index((HERE / "tess.js").read_text()[:400])
    names = re.findall(r"^function (\w+)\(", html[html.rindex("<script", 0, mine):html.index("</script>", mine)], re.M)
    twice = {n for n in names if names.count(n) > 1}
    assert not twice, twice
    return html
