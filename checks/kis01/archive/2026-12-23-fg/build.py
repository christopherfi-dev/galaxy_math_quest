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
once("if(p.id==='samples'&&selected){","if(selected&&(Object.hasOwn(stock,p.id)||p.id==='pushed'||belongings[p.id]||fixtures[p.id])){")
once("tSay('You put it back in your bag. The crate is just as you found it.');","tSay('You put it back in your bag.');")
once("   if(!selected&&tryObject(p))return true;","""   if(!selected&&['grate','well'].includes(p.id)){inspectDrain(p.id);return true}
   if(!selected&&tryObject(p))return true;""")
once(" if(id==='dock' && (key==='calib'||key==='jo'))p.face='right';"," if(id==='dock' && (key==='calib'||key==='jo'))p.face='right';\n     if(key==='stack')continue;")
once("dock_tunnel:s.moved?'steps':'crate on the floor'","dock_tunnel:s.moved?'steps':stock.dock_tunnel[0]")
once("p.words=s.moved?['stairs']:['crate','loose crate'];","p.words=s.moved?['stairs']:[];")
once("name:'crate on the floor',words:['crate']","name:'second floor crate',words:[]")
once("loose:[610,745,232,210,954,831]","loose:[610,778,194,177,710,706]")
once("stand:[470,617],face:'front'","stand:[496,706],face:'front'")
once("tSay('The crate slides along the wall. Steps lead down behind it!',","tSay('The crate slides along the wall.',")
once("if(s.moved)place('steps',x,y,w,h,2,stairArt());","if(s.moved)place('steps',x,788,w,210,2,stairArt());")
once("function roomDrawing(id,r) {if(id==='mess')return roomArt.breakfast;","""function roomDrawing(id,r) {if(id==='mess')return roomArt.breakfast;
 const painting={dock:'F1',shield:'G1',tunnel:'G2',store:'G3'}[id];
 if(painting)return roomArt[painting];""")
once("if(roomArt.sizes)for(const [id,key] of Object.entries({magnet:", """for(const [id,[,,,i]] of Object.entries(belongings))window.stationIcons['kis:'+id]=roomArt['F4_'+i];
if(roomArt.sizes)for(const [id,key] of Object.entries({badge:'G6_3',pippass:'F2_2',ventchip:'F3_3',magnet:""")
before('function drawFurniture(id,host)',source('paint.js'))
once(' drawWorkshop(id,place);',' drawFittings(id,place);')
once('   let symbol=key===\'battle\'',"""   if(paintFG(id,key,place,x,y,w,h))continue;
   let symbol=key==='battle'""")
between('  const pad=`<defs>', '  // Only a part the cadet',"""  place('pad',x-45,y+95,w+90,230,1,stamp('F2_6',0,0,100,100,(w+90)/230));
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
once("nose?840:id==='dock'?759","nose?630:id==='dock'?759")
once("x:nose?1710:crew.x","x:nose?1520:crew.x")
once("p=>p.item&&!s.taken[p.item]","p=>p.item&&!belongings[p.item]&&!s.taken[p.item]")
once("print:[1309,207,144,157,1382,537]","print:[1423,338,147,107,1478,549]")
once("curtain:[1162,130,321,301,1248,550]","curtain:[1162,130,300,315,1248,550]")
once("   if(p.id==='dock_tunnel')p.words=s.moved?['stairs']:[];","""   if(p.id==='dock_tunnel')p.words=s.moved?['stairs']:[];
   if(p.id==='print')p.inside='curtain';""")
# Keep the return walk inside the wider central aisle.
once("return [[x,y,x+w,y+h],[sx,sy],[990,656],'left']","return [[x,y,x+w,y+h+42],[sx,sy],[811,612],'front']")
html=html.replace("1040,819","1092,819")
html=head.replace("A free sample from the Dining Hall.","A free sample from the Arrival Dock.")+html
target=here/'Station.html'
target.write_text(html)
print(target.name,target.stat().st_size,hashlib.sha256(target.read_bytes()).hexdigest())
