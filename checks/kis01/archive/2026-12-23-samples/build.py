"""Build only the Dining Hall test, using the preserved object trial as its base."""
from hashlib import sha256
from pathlib import Path

here = Path(__file__).resolve().parent
original = here.parent / '2026-12-23-crate' / 'Objects.html'
target = here / 'Samples.html'

def build():
    base = original.read_bytes()
    assert sha256(base).hexdigest() == '29be7c2620244a02472d44cd365c85ee898390255ce133c24babb28bc0e6c6d5'
    html = base.decode()
    def once(old, new):
        nonlocal html
        assert html.count(old) == 1, old
        html = html.replace(old, new)
    for key in ('gmq-rehearsal-kis-objects-01-', 'kis-objects-story-01'):
        assert key in html
        html = html.replace(key, key.replace('objects', 'samples'))
    # Extend the painted room before creating the walking world. Its start is
    # used for new cadets only. Existing pilots always keep their actual room.
    once('const plan=breakfastPlan(),modal=',
         (here / 'samples.js').read_text() + '\nconst plan=breakfastPlan(),modal=')
    once('const spec=floorPlan(), r=spec.rooms.ks_mess;',
         "const spec=floorPlan(), r=spec.rooms.ks_mess;\n spec.start='ks_mess';\n placeSamples(r);")
    once("if(id==='mess')return breakfastArt(place);",
         "if(id==='mess'){drawSamples(place);return breakfastArt(place)}")
    once('function objectChoices(id){', """function objectChoices(id){
 if(id==='samples')return sampleChoices();""")
    once("   if(p.id==='breakfast'){breakfastVisit();return true}", """   if(p.id==='samples'&&selected){
     selected=null;clearPick();
     tSay('You put it back in your bag. The crate is just as you found it.');
     return true;
   }
   if(p.id==='breakfast'){breakfastVisit();return true}""")
    once("function objectCommand(text){\n if(selected)return false;", """function objectCommand(text){
 if(selected)return false;
 if(mouth()==='mess')text=sampleCommand(text);""")
    # A longer command must match before "take" can absorb "one" into the noun.
    once('inspect|open|take|push|move|lift|listen to|read|knock on|press) ',
         'inspect|open|take one|take|push|move|lift|listen to|read|knock on|press|shake) ')
    # Clarify this gift only. Keep the original deck, reveal and acknowledgement.
    hook = 'var v = bigView(card, o); v.card = card; L.appendChild(v.big);'
    once(hook, """if (o.why==='A free sample from the Dining Hall.')
    o.count = o.count.replace('Different cards saved','Cards found');
  """ + hook)
    target.write_text(html)
    print(target.name, target.stat().st_size, sha256(target.read_bytes()).hexdigest())

if __name__=='__main__':
    build()
