"""Build only the isolated F/G guest. Keep the approved locker export immutable."""
import base64,hashlib,json
from pathlib import Path
here=Path(__file__).resolve().parent
base=(here.parent/'2026-12-23-locker/Locker.html').read_bytes()
assert hashlib.sha256(base).hexdigest()=='89b8c7a95bb6918de85795f13043867d33043e582a13ae5a57afc71f8b16f208'
html=base.decode().replace('gmq-rehearsal-kis-locker-01-','gmq-rehearsal-kis-fg-01-').replace('kis-locker-story-01','kis-fg-story-01')
head,tail=html.split('function stamp(key,',1)
html='function stamp(key,'+tail
def once(a,b):
 global html
 assert html.count(a)==1,(a,html.count(a))
 html=html.replace(a,b)
def between(a,b,t):
 i=html.index(a)
 once(html[i:html.index(b,i)],t)
def before(a,b):once(a,b+'\n'+a)
def source(name):return (here/name).read_text()
sizes=json.loads(source('textures/sizes.json'))
images={k:'data:image/webp;base64,'+base64.b64encode((here/'textures'/(k+'.webp')).read_bytes()).decode() for k in sizes}
before('function definition(){','Object.assign(roomArt,'+json.dumps(images)+');Object.assign(roomArt.sizes,'+json.dumps(sizes)+');\n'+source('station.js'))
# Register the same objects with the saved story and the walkable guest.
before(" labels.pippass='Pip’s key card';",""" for(const [id,[rid,label,text]] of Object.entries(belongings)){
   labels[id]=label;
   spec.rooms[rid].spots.push({id,name:label,item:id,label,text,empty:'Gone.',box:[1,1,25,25],stand:[300,420]});
 }""")
once("spec.start='ks_engine';\n placeSamples(r);","spec.start='ks_dock';")
once('installPip(plan);','placeObjects(plan);installPip(plan);')
between('// The left crate is freestanding.', '// A guest-only favour.', '')
once("if(id==='mess'){drawSamples(place);return breakfastArt(place)}","drawLoose(id,place);\n if(id==='mess')return breakfastArt(place);")
once(" if(id==='samples')return sampleChoices();",""" if(Object.hasOwn(stock,id)||id==='pushed')return supplyOptions(id);
 if(Object.hasOwn(belongings,id)&&!s.taken[id])return collectOptions(id);
 if(Object.hasOwn(fixtures,id))return [fixtures[id][2],{}];""")
between(" case 'dock_tunnel':\n   if(s.moved)return null;"," case 'wing':\n   if(s.wingOpen)return null;","")
between(" case 'stack':\n   return ['The crew stacked"," case 'poster':\n   if(s.light||s.turned)",'')
once(" if(mouth()==='mess')text=sampleCommand(text);",r""" if(mouth()==='dock'){
   if(/^(take one|take a card|take a battle card)$/.test(text)&&S.kisSample==='open')text='take one upper right crate';
   if(/^(?:(?:push|take|open|move|look at|inspect|look behind|look under) (?:the )?)?(?:crate|box|crates|boxes)$/.test(text)){
     tSay('Which crate? Tap the one you mean.');return true;
   }
 }""")
# The separate Actions menu also lets players look behind or under any crate.
between("   if(['dock_tunnel','pushed'].includes(p.id)", "   tryObject(p,({'look closer at'", """   if((Object.hasOwn(stock,p.id)||p.id==='pushed')&&
      !(p.id==='dock_tunnel'&&s.moved)&&['look under','look behind'].includes(verb)){
     const stacked=['supply_a','supply_b'].includes(p.id);
     const reply=verb==='look behind'?'You press your cheek against the crate. It’s too close to the wall to see behind it.':
       stacked?'There’s another crate underneath.':'You get down on your knees. The crate sits flat on the floor.';
     tryObject(p,'',reply);
     return;
   }
""")
once("if(p.id==='samples'&&selected){","if(selected&&(Object.hasOwn(stock,p.id)||p.id==='pushed'||belongings[p.id]||fixtures[p.id])){")
once("tSay('You put it back in your bag. The crate is just as you found it.');","tSay('You put it back in your bag.');")
once("   if(!selected&&tryObject(p))return true;","""   if(!selected&&['grate','well'].includes(p.id)){inspectDrain(p.id);return true}
   if(!selected&&tryObject(p))return true;""")
once(" if(id==='dock' && (key==='calib'||key==='jo'))p.face='right';"," if(id==='dock' && (key==='calib'||key==='jo'))p.face='right';\n     if(key==='poster')p.face='left';\n     if(key==='stack')continue;")
once("dock_tunnel:s.moved?'steps':'crate on the floor'","dock_tunnel:s.moved?'steps':stock.dock_tunnel[0]")
once("p.words=s.moved?['stairs']:['crate','loose crate'];","p.words=s.moved?['stairs']:[];")
once("name:'crate on the floor',words:['crate']","name:'first floor crate',words:[]")
once("loose:[610,745,232,210,954,831]","loose:[342,836,130,119,422,761]")
once("stand:[470,617],face:'front'","stand:[360,750],face:'front'")
once("tSay('The crate slides along the wall. Steps lead down behind it!',","tSay('SCRAAAPE! A cool breeze tickles your ankles. You’ve uncovered a secret staircase! '+(s.light?'Light spills down the steps.':'The steps disappear into the dark.'),")
once("if(s.moved)place('steps',x,y,w,h,2,stairArt());","if(s.moved)place('steps',x-6,y+30,w+10,h-35,2,stairArt());")
once("function roomDrawing(id,r) {if(id==='mess')return roomArt.breakfast;","""function roomDrawing(id,r) {if(id==='mess')return roomArt.breakfast;
 const painting={dock:'F1',shield:'G1',tunnel:'G2',store:'G3'}[id];
 if(painting)return roomArt[painting];""")
once("if(roomArt.sizes)for(const [id,key] of Object.entries({magnet:", """for(const [id,[,,,i]] of Object.entries(belongings))window.stationIcons['kis:'+id]=roomArt['F4_'+i];
if(roomArt.sizes)for(const [id,key] of Object.entries({badge:'G6_3',pippass:'F2_2',ventchip:'F3_3',magnet:""")
before('function drawFurniture(id,host)',source('paint.js'))
once(' drawWorkshop(id,place);',' drawFittings(id,place);')
once('   let symbol=key===\'battle\'',"""   if(paintFG(id,key,place,x,y,w,h))continue;
   let symbol=key==='battle'""")
between('  const pad=`<defs>', '  // Only a part the cadet',"""  place('pad',x-32,y+106,w+64,286,1,stamp('F2_6',0,0,100,100,(w+64)/286));
""")
between('   <rect x="4" y="8" width="256" height="200"', '   <path d="M43 186', """   <image x="0" y="0" width="264" height="211" href="${roomArt.F2_3}"/>
   <rect x="27" y="35" width="210" height="140" rx="9" fill="${on?'url(#rescue-blue)':'#102337'}" stroke="${edge}" stroke-width="4"/>
""")
between('function passArt(){','function cupboardArt(){',"""function passArt(){
 return stamp('F2_2',1,4,98,80)+'<text x="63" y="71" font-family="system-ui" font-weight="900" font-size="21" text-anchor="middle" fill="#122940">PIP</text>';
}
""")
between("   let hatch=rect(0,0,100,100,'#10243a'", "   const [x,y,u,v]=plan.rooms", """   const hatch=latch?
     (s.passage?stamp('G5_4',0,0,100,100,186/196):rect(10,3,80,94,'#415b6e',6,'#92acb9',4)+
       stamp('G5_5',15,5,70,58)+rect(67,65,14,21,sun,3)+path('M34 61L58 65L48 84L29 77Z','#fff3dc')) :
     stamp(s.passage?'G5_6':'G5_5',0,0,100,100,220/137);
""")
between("   if(!latch&&!s.passage)hatch=", "   place('grille'", "")
once("s.passage=true;save();","s.passage=true;save();refresh();")
once("trail:[890,758,220,147,1000,690]","trail:[890,707,220,240,1000,653]")
once("pipe:[1265,175,245,248,1331,548]","pipe:[1238,184,225,170,1331,548]")
once("cable:[685,294,149,140,781,549]","cable:[685,345,180,148,781,569]")
once("chest:[435,237,237,193,594,565]","chest:[435,301,237,193,594,579]")
once("nose?840:id==='dock'?759","id==='dock'?793")
once("name:'Cadet Sam',look:2,x:888","name:'Cadet Sam',look:2,x:829")
once("engine.walkTo(x,nose?918:person.y","engine.walkTo(x,person.y")
once("x:nose?1710:crew.x","x:crew.x")
once("p=>p.item&&!s.taken[p.item]","p=>p.item&&!belongings[p.item]&&!s.taken[p.item]")
once("print:[1309,207,144,157,1382,537]","print:[1423,338,147,107,1478,549]")
once("curtain:[1162,130,321,301,1248,550]","curtain:[1162,130,300,315,1248,550]")
once("   if(p.id==='dock_tunnel')p.words=s.moved?['stairs']:[];","""   if(p.id==='dock_tunnel')p.words=s.moved?['stairs']:[];
   if(p.id==='print')p.inside='curtain';""")
# Keep the return walk inside the wider central aisle.
once("return [[x,y,x+w,y+h],[sx,sy],[990,656],'left']","return [[x,y,x+w,y+h+42],[sx,sy],[811,612],'front']")
# The Dock is already painted with open arches. Keep Tally's passage
# crossing. Only a closed, painted door should split into sliding leaves.
once("if(dx && spot.exit.passage && id!=='mess')","if(dx && spot.exit.passage && !['mess','dock','shield'].includes(id))")
once("if(dir==='north'){\n       r.doors","if(dir==='north'&&id!=='dock'){\n       r.doors")
before("     if(dir==='south'&&!gates[edge.id])","""     if(id==='dock'){
       if(dir==='north')spot.box=[840,294,1158,480];
       if(dx){
         const east=dx>0;
         spot.box=east?[1610,202,1940,835]:[60,202,390,835];
         spot.hit=(x,y)=>{
           const u=east?2000-x:x;
           return y>=207+(390-u)*.52 && y<=Math.min(835,590+(390-u)*1.18);
         };
       }
     }""")
# Match G1's two recessed back panels. Leave the doorway clear.
once('battle:[391,178,257,219,570,554],poster:[676,177,146,216,739,530]', 'battle:[535,179,234,208,502,636],poster:[299,206,106,148,441,580]')
once('grid:[1172,168,379,231,1380,550]', 'grid:[1230,179,234,208,1490,634]')
once('box:right?[1668,186,1984,608]:[16,186,332,608]',"box:room==='shield'?[30,161,290,624]:right?[1668,186,1984,608]:[16,186,332,608]")
once(" if(Object.hasOwn(stock,id)||id==='pushed')return supplyOptions(id);", """ if(id==='earth')return ['That blue curve beyond the glass is Earth. You can see the clouds from here.',{'Look closer':lookHome}];
 if(Object.hasOwn(stock,id)||id==='pushed')return supplyOptions(id);""")
once('||belongings[p.id]||fixtures[p.id]',"||belongings[p.id]||fixtures[p.id]||p.id==='earth'")
once("grate:[492,740,245,119,825,825]", "grate:[492,740,245,119,920,825]")
# Let the child see what they are about to pocket, including on a small screen.
once(" else tSay(reply||line,[...buttons,['Leave',()=>{}]]);", """ else {
   tSay(reply||line,[...buttons,['Leave',()=>{}]]);
   const item=belongings[p.id];
   if(item&&READ.open&&!reply){
     const still=new Image();
     still.src=roomArt['F4_'+item[3]];
     still.className='pocketPicture';
     still.alt=item[1];
     window.document.getElementById('cardtext').prepend(still);
   }
 }""")
once("id==='shield'?640:id==='power'", "id==='shield'?716:id==='power'")
once("wing:[1331,759,120,91,1040,819],dockvent:[389,90,160,122,525,532]","wing:[1357,757,101,76,985,808],dockvent:[451,94,155,110,529,621]")
once("locker:[386,218,155,214,585,550]","locker:[454,221,146,235,531,645]")
once("calib:[1160,597,456,308,1040,819]","calib:[1062,549,676,396,985,808]")
once("1558,589],[1384,589","1558,558],[1412,558")
once("layout.dock.loose[2]-12","layout.dock.loose[2]-10")
# Join the entire front row to the sill, including after the slide.
once('const left=s.moved?crateLeft:x, top=y+10, right=x+w, bottom=y+h+2;',
     'const left=(s.moved?crateLeft:x)-14, top=y-27, right=918, bottom=1004;')
once("Rocks are heading for a little ship on the screen.","Each orange dot is a rock heading for a little ship. Can you protect it?")
once("Click! You hear a low hum somewhere far away.", "Click! Somewhere beyond this room, a light flickers on.")
once("You lift the poster. There’s a switch underneath!", "You fold up the poster. There’s a switch underneath!")
once("'<g class=\"arm\">'+rect(83", "'<g transform=\"translate(9 6)\"><g class=\"arm\">'+rect(83")
once("at(74,57,.23,nut)+'</svg>'", "at(74,57,.23,nut)+'</g></svg>'")
once("spec.layout=4;","""spec.layout=6;
   const arrival=spec.rooms.ks_dock;
   // Keep the same cadet, finds and cards. Only move feet or dropped
   // things that are now inside the enlarged hull or the new row.
   arrival.formerFloor=[1,2,3,4].flatMap(from=>[
     [1008,625,1780,960],[s.moved?165:299,814,939,980],[1195,475,1330,535]
   ].map(box=>({from,box,feet:[978,716],drop:[972,778]})));
   for(const from of [1,2,3,4,5]){
     for(const box of [[406,420,860,539],[s.moved?148:285,799,970,1010]]){
       arrival.formerFloor.push({from,box,feet:[978,716],drop:[972,778]});
     }
   }""")
between("     // Both older layouts", "   if(id==='survey')block", """     block(1050,639,684,302);
     block(1224,481,73,45);
     r.depth={yBack:430,hBack:163,yFront:990,hFront:252};
     r.start={x:981,y:718,face:'back'};
   }
""")
between("     const moon=path('M77 6A13", "     if(key==='loose')", "")
once("place('calib',x,y,w,h,866,leg(24,72)+leg(51,78)+leg(74,77)","place('calib',x,y,w,h,915,leg(24,82)+leg(51,88)+leg(74,87)")
once("w+40,h,865,","w+40,h,914,")

once("place('jo-name',1160,173,165,103,548,","place('jo-name',1196,200,127,79,548,")
once("p.box=[1158,168,1326,529]","p.box=[1187,209,1326,529]")
once("look,name:crew.name,room:destination(id)", "look,name:id==='dock'&&innerWidth<600?'Sam':crew.name,room:destination(id)")
once("   // With a companion, keep the approach to the ship clear. The cadet\n   // takes a short walk beside the nose instead of through the pair.", "   // The Dock has a standing position clear of the new hull.")
once(" const nose=mouth()==='dock' && s.armFixed;","")
once("       // The right-hand steps stay at the old box position. The box slides\n       // left along the scuffs, away from the locker and the left doorway.", "       // The end crate slides out of the row along the foreground wall.")
# The painted monitor is beside Jo. The name plate clears the arch.
once('monitor behind Jo','monitor beside Jo')
html=html.replace('monitor behind me','monitor beside me')
# Transparent corners of the hull should never win over the right doorway.
before("     if(key==='wing'){p.face=","""     if(key==='calib')p.hit=(x,y)=>x<1600||y>630+(x-1600)*.77;""")
# Use the Tally words strip on first entry and return, without giving away a find.
once("const rehearsal=startWorld(plan,connection);","""function dockWords(){
 if(READ.open||SAYQ.length||lines.length||s.room!=='dock')return;
 lines.push({text:s.moved?(s.light?'A stripe of light spills up the secret stairs.':'Cold air creeps up the dark stairs and curls around your boots.'):
   'Your boots clank on the metal floor. Beyond the glass, Earth is a long way down.'});
 drawLog();
}
const rehearsal=startWorld(plan,connection);
dockWords();""")
once("save();refresh();startShift(s.room);drawStatus();","save();refresh();startShift(s.room);drawStatus();dockWords();")
once(" if(shieldCourse.count()===3)return shieldReport();",""" if(shieldCourse.count()===3)return shieldReport();
 if(s.room==='dock'&&S.done.calib)return 'Take the left door to Shield Bay. Coach Rae is waiting for you.';""")
once('Someone scratched “Pip” above the keypad.', 'Someone scratched “Pip” above the number pad.')
once('   if(roomArt.sizes && !READ.open && !SAYQ.length){lines.length=0;drawLog()}','''   if(roomArt.sizes && !READ.open && !SAYQ.length){
     lines.length=0;
     if(local(rid)==='shield')lines.push({text:'Orange dots glow on one screen. Rows of blue lights shine on the other.'});
     drawLog();
   }''')
once("say('You leave it here. You can come back for it.')","say('You leave the '+name+' here. You can come back for it.')")
# Identify the ship once. Let the inspection continue under the wing.
assert html.count("shipIdentity()+")==3
html=html.replace("shipIdentity()+",'')
between('function stairArt(){','function switchArt(){',source('polish/details.js'))
once("'Look closer':()=>look('Someone scratched “Pip” above the number pad.'),","'Look closer':inspectPipPad,")
once("return circle(u,v,r,'#db8952',paper,1)+circle(u-r*.27,v-r*.33,r*.24,paper,'none');",
     """return '<g transform="translate('+u+' '+v+') scale('+(r/15)+') rotate('+((x*41+y*73)%360)+')">'+asteroidRock()+'</g>';""")
once("Each orange dot is a rock heading for a little ship. Can you protect it?", "A shower of rocks is heading for a little ship. Can you shield it?")
once('Orange dots glow on one screen. Rows of blue lights shine on the other.', 'One screen shows a shower of space rocks. Rows of blue lights glow on the other.')
once('In Shield Bay, look for the screen with rocks and the grid of lights.', 'In Shield Bay, try either screen first. The rocks are on the left. The blue lights are on the right.')
before("function visitRae(){",source("polish/crew.js"))
once("['Can I help?',()=>tSay(shieldClue())]", "['Can I help?',helpRae]")
once("['What about my shield?',()=>say(shieldClue(),[['Back',meetJo],leave])]", """['What about my shield?',()=>say(joShieldAnswer(),[
     ...(!S.done.calib&&!rescueStarted()?[['How can I help?',offerRescue]]:[]),['Back',meetJo],leave])]""")
before("   if(selected==='pippass'||(selected&&mouth()==='engine')){",
       "   if(mouth()==='dock'&&selected&&belongings[selected])return showSam(selected);")
head,html=html,head
# In the two repainted rooms, use a closer first view in portrait.
# Both doors remain visible. Zoom + and Full room keep Tally's meanings.
once('    view.scale=lens.zoom?zoom:fit;',"""    const portrait=window.innerHeight>window.innerWidth;
    const near=portrait&&!lens.zoom&&!lens.full&&/^(ks_dock|ks_shield)$/.test(S.room);
    const amount=1.16;
    HOST.el.dataset.framed=near?'near':'normal';
    view.scale=lens.zoom?zoom:near?Math.min(fit*amount,(h-45)/1070):fit;""")
once('    else style.left=Math.round((w-ww)/2)',"""    else if(near)moveLens((w-ww)*.4);
    else style.left=Math.round((w-ww)/2)""")
once('    els.zoom.onclick=function(){lens.zoom=!lens.zoom;layout();};',
     '    els.zoom.onclick=function(){lens.zoom=!lens.zoom;lens.full=!lens.zoom;layout();};')
once("if(lens.zoom && !busy && !els.close.classList.contains('show')) lens.drag=", "if((lens.zoom||HOST.el.dataset.framed==='near') && !busy && !els.close.classList.contains('show')) lens.drag=")
once("style.touchAction=lens.zoom?'none':'manipulation';","style.touchAction=lens.zoom||near?'none':'manipulation';")
head,html=html,head
head=head.replace('Different cards saved · ', 'Cards found · ')
html=head.replace("A free sample from the Dining Hall.","A free sample from the Arrival Dock.")+html
# The same portrait layout is used through zoom and rotation.
html=html.replace('<div id="kb" hidden', '<style>'+source('refit/layout.css')+'</style><div id="kb" hidden',1)
assert source('refit/layout.css') in html
target=here/'Station.html'
target.write_text(html)
print(target.name,target.stat().st_size,hashlib.sha256(target.read_bytes()).hexdigest())
