"""Assemble the isolated locker guest from the preserved sample guest and local changes."""
from hashlib import sha256
from pathlib import Path

here = Path(__file__).resolve().parent
base = (here.parent / '2026-12-23-samples' / 'Samples.html').read_bytes()
assert sha256(base).hexdigest() == '1361511c057a88ee0db8801bbe0f018da68f158f7d77178a8d671c404ba48a9b'
html = base.decode()

def once(source, replacement):
    global html
    assert html.count(source) == 1, source
    html = html.replace(source, replacement)

def between(first, end, replacement):
    start = html.index(first)
    once(html[start:html.index(end, start)], replacement)

def before(hook, addition):
    once(hook, addition + '\n' + hook)

# No progress or settings from the main game or the two previous guests.
for key in ['gmq-rehearsal-kis-samples-01-', 'kis-samples-story-01']:
    assert key in html
    html = html.replace(key, key.replace('samples', 'locker'))
once("spec.start='ks_mess';\n placeSamples(r);", "spec.start='ks_engine';\n placeSamples(r);")

# Remove both ways into the former count-the-boxes lock, including the paper
# study's fallback. The stack is still inspectable in its own right.
between('function readDockPaper(){', '// Cargo IDs and load ordering', '')
once("['note','Scrap of paper','note',46,187,91,94],", '')
once("note:[1406,146,135,102,1470,520],loose:", 'loose:')
once("     if(key==='note')symbol=rect(-15,1,130,10,'#7da0b6',3)+symbol+moon;\n", '')
once(" case 'note':return say('Someone wrote, “Count the boxes in the stack.”');\n", '')
between(" case 'locker':\n   if(s.open)return offer", " case 'fridge':", '')
between("     if(p.id==='note'&&typeof readDockPaper", "     if(action){present(action);return true}", '')
between(" case 'locker':\n   if(s.open)return null;", " case 'stack':\n   return ['The crew stacked", """ case 'locker':return lockerChoices();
 case 'note':return reminderChoices();
 case 'pipphoto':return portraitChoices();
""")
before(' const action=buttons.find(([name])=>name.toLowerCase()===verb);', """ if(p.id==='locker'&&verb==='open'&&!s.open)verb='enter passcode';
 if(p.id==='note'&&verb==='open')verb='read';""")
before(" if(mouth()==='mess')text=sampleCommand(text);", """ if(mouth()==='engine'&&/^give (?:the )?(?:pip[’']?s )?key card to pip$/.test(text)&&held('pippass')){
   rememberPerson();aimTool('pippass');greet();return true;
 }
 if(mouth()==='dock'&&/^enter (?:the )?(?:passcode|code)$/.test(text))text='open locker';""")

# Use the existing inventory, recipient and saved handover system.
once("function withWorkshop(spec){", """function withWorkshop(spec){
 labels.pippass='Pip’s key card';
 spec.rooms.dock.spots.push({id:'pass_shelf',name:labels.pippass,item:'pippass',
   label:labels.pippass,text:'A key card for the tool cupboard.',empty:'Empty.',
   movable:true,picture:'pippass',box:[1,1,25,25],stand:[300,420]});
 spec.rooms.engine.spots.push({id:'pip',name:'Pip',text:'Pip',box:[1,1,25,25],stand:[300,420],
   recipient:{name:'Pip',sprite:'pip',base:[320,230],hand:[328,194],ratio:1,accepts:['pippass']}});
""")
once("const things={badge:", "const things={pippass:'Pip’s card has a spanner on it.',badge:")
once('const symbols={wrench:', 'const symbols={pippass:passArt(),wrench:')
once("group:k==='mustard'&&s.heardLunch&&!s.shared?'quest':'other'",
     "group:k==='pippass'||(k==='mustard'&&s.heardLunch&&!s.shared)?'quest':'other'")
once("   (s.open&&!t.magnet?stamp('A2_1',32,35,36,25,155/214):'');", """   (s.open&&!t.magnet?stamp('A2_1',32,35,36,25,155/214):'')+
   (s.open&&!t.pippass?'<g transform="translate(27 60) scale(.44 .32)">'+passArt()+'</g>':'');""")
once("   if(mouth()==='engine')return visitPip(answers);","   if(mouth()==='engine')return visitPipLocker(answers);")
before("   if(mouth()==='power')return visitLamp();", """   if(selected==='pippass'||(selected&&mouth()==='engine')){
     const gift=selected;
     selected=null;clearPick();
     if(gift==='pippass'&&mouth()==='engine')return givePipPass();
     return tSay('You put it back in your bag.');
   }""")
before("   if(!selected&&tryObject(p))return true;", """   if(selected&&(selected==='pippass'||['pipphoto','note','locker','tools'].includes(p.id))){
     selected=null;clearPick();tSay('You put it back in your bag.');return true;
   }""")

# A usable tool cupboard, the number on the hull and the folded paper.
once("['tools','Toolbox','tools',", "['tools','Tool cupboard','tools',")
once(" case 'tools':return say('A rusty wheel left a mark on the lid of this toolbox. It smells of oil.');",
     """ case 'tools':return say(pipHasCard()?'Pip’s tool cupboard is open. A spanner is missing from its hook.':'Pip’s tool cupboard is locked. There’s a slot for a key card.');""")
before("   if(key==='drones')symbol=rangePicture(s.cannon,true);", "   if(key==='tools')symbol=cupboardArt();")
before(" if(id==='mess'){drawSamples(place);return breakfastArt(place)}", " drawPipProps(id,place);")
before('const plan=breakfastPlan(),modal=', (here/'locker.js').read_text())
before('installDisplayWalls(plan);', 'installPip(plan);')
# The room name used to lag behind the artwork for the last step through
# a doorway. Keep the walk and save boundary untouched.
once('  let sliding=null;\n  if(lens.zoom)followCadet();',
     '  let sliding=null,labelChanged=false;\n  if(lens.zoom)followCadet();')
before('    const offset=step?reach*(Math.min(1,spent/step)-2*pan+',
       '    if(!labelChanged&&pan>=.5){labelChanged=true;HOST?.roomLabel?.(ex.to)}')
before('    save:store, spot:interact, things,ratio,',
       "    roomLabel:id=>{$('place').textContent=rooms[id].name},")

# The first visitor was being directed to several unrelated tasks while
# looking for the pass. Only follow that favour until another job is chosen.
once("return 'Talk to Pip about the Engine Core.';", "return 'Pip is watching the engines. Tap him to say hello.';")
once("function nextStep(){\n if(s.room==='power')", """function nextStep(){
 if(pipReminder())return pipReminder();
 if(s.room==='power')""")
once("   get control(){\n     if(s.room==='survey'", """   get control(){
     if(pipReminder())return pipReminder();
     if(s.room==='survey'""")
once("  caseLead=()=>current().readyHint &&", """  caseLead=()=>scene?.reminder?.() || (current().readyHint &&""")
once("    ? current().readyHint : current().hint || spec.hint;", "    ? current().readyHint : current().hint || spec.hint);")
before("   if(!selected&&tryObject(p))return true;", "   if(!selected&&jobs[p.id])pausePipErrand();")
before(" mateTap:()=>{rememberPerson();return greet()},", " reminder:pipReminder,")

once('paused(){return modal.open||exhibitOpen()||coachOpen()}', 'paused(){return passDialog.open||modal.open||exhibitOpen()||coachOpen()}')
before('if(S.kisOpening===\'done\')setTimeout(announceAward,500);', """// Resume if the page was closed between the story save and the pilot save.
if(kisTab.current()&&pipHasCard())awardOnce(pipReason);
if(kisTab.current()&&s.open)recordFind('locker');""")
once("if (o.why==='A free sample from the Dining Hall.')", "if (o.why==='A free sample from the Dining Hall.'||o.why==='For returning Pip’s key card.')")
before('</style><script>const roomArt=', '\n'+(here/'locker.css').read_text())
out = here/'Locker.html'
out.write_text(html)
print(out.name,out.stat().st_size,sha256(out.read_bytes()).hexdigest())
