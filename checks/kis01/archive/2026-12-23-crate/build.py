"""Overlay one opt-in room trial on the exact approved KIS export."""
from pathlib import Path
from hashlib import sha256

here = Path(__file__).resolve().parent
base = here.parent / '2026-12-22-air' / 'KIS-Cadet.html'
export = here / 'Objects.html'

def build():
    assert sha256(base.read_bytes()).hexdigest() == '7224492b3d0d27c0c8b7f950e62404dc986f321bfeda10865cae4ad99f5a1505'
    html = base.read_text()
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, old
        html = html.replace(old, new)
    # Leave the public guest, Tally, Tess and all three sets of saves alone.
    for old, new in [('gmq-rehearsal-kis-cadet-01-', 'gmq-rehearsal-kis-objects-01-'),
                     ('kis-cadet-story-01', 'kis-objects-story-01')]:
        assert old in html
        html = html.replace(old, new)
    patch('const kisReturning=', "if(!S.kisOpening){S.cadet=1;S.kisOpening='done'}\nconst kisReturning=")
    # Same reading time and tap guard. The fill shows when the buttons unlock.
    patch("row.dataset.wait=ok.disabled?'Get ready…':'';",
          """row.style.setProperty('--reading-time',READ.wait+'ms');
    row.dataset.wait=ok.disabled?'waiting':'';""")
    patch("    #roomReading #cardrow:has([data-tb])::after { content:attr(data-wait); font-size:1rem; color:#42536c }",
          """    #roomReading #cardrow:has([data-tb]) {position:relative;padding-bottom:9px}
    #roomReading #cardrow[data-wait]:has([data-tb])::after {
      position:absolute; left:0; bottom:0; height:4px; border-radius:4px; content:""; background:#23799f;
    }
    #roomReading #cardrow[data-wait="waiting"]::after {width:100%}
    @media(prefers-reduced-motion:no-preference) {
      #roomReading #cardrow[data-wait="waiting"]::after {animation:cardfill var(--reading-time) linear both}
    }""")
    patch('content:"Get ready…";','content:"";')
    patch("$('cardlab').textContent = 'Get ready…';","$('cardlab').textContent = READ.i < n-1 ? 'Next' : 'OK';")
    patch('id="cardlab">Get ready…', 'id="cardlab">OK')
    patch('Tap Jo by the back door at the Arrival Dock. A pilot has called for help!',
          'A pilot needs help! Ask Jo by the back door at the Arrival Dock how you can help.')
    patch("if(!tool)return action();", """if(!tool)return action();
   if(tool==='magnet'&&id==='dockvent'&&!s.ventOpen){
     return say('Clink! The magnet sticks to the bars. You pull it free.');
   }""")
    patch("if(k==='copy'&&id==='bea')return camera();",
          """if(k==='wrench'&&id==='loose'&&!s.moved)return say('The wrench slips off the smooth clips. You put it back in your bag.');
 if(k==='copy'&&id==='bea')return camera();""")
    # Keep the original find IDs at the moment the child opens the object.
    patch('s.wingOpen=true;save();wingDoor()', "s.wingOpen=true;save();recordFind('wrench');wingDoor()")
    patch('s.ventOpen=true;save();inspectVent();',"s.ventOpen=true;save();recordFind('vent');inspectVent();")
    patch('   s.open=true;\n   lines=',"   s.open=true;recordFind('locker');\n   lines=")
    patch("if(p.exit?.shortcut){present(grille);return true}",
          """if(p.exit?.shortcut){
     if(selected){const tool=selected;clearPick();present(()=>use(tool,p.id))}
     else present(grille);
     return true
   }""")
    # The top of the near wall is at y=954. Match the floor block, hit target,
    # landing point and sprite. Both the crate and the revealed steps use it.
    patch('loose:[574,670,182,158,840,795]', 'loose:[610,745,232,210,954,831]')
    patch('return [[574,670,756,828],[840,795],[955,666],\'left\'];',
          "{const [x,y,w,h,sx,sy]=layout.dock.loose;return [[x,y,x+w,y+h],[sx,sy],[990,656],'left']}")
    patch("place('scratches',left,y,w,h,1,path('M16 75H113M23 92H116','none','#bac8bc',3));", '')
    patch("if(s.moved)place('steps',x,y,w,h,2,rect(0,18,99,70,ink)+many(4,i=>rect(9+i*4,23+i*14,80-i*8,9,s.light?blue:'#203043',1)));",
          "if(s.moved)place('steps',x,y,w,h,2,stairArt());")
    patch('const hatch=rect(0,0,100,100,', 'let hatch=rect(0,0,100,100,')
    patch("place('grille',x,y,u-x,v-y,latch?500:1,hatch);",
          "if(!latch&&!s.passage)hatch=hatch.split('<g class=\"draft\">')[0];\n   place('grille',x,y,u-x,v-y,latch?500:1,hatch);")
    patch("case 'poster':return s.light?", "case 'poster':return s.light||s.turned?")
    patch("rect(10,12,80,78,blue)+circle(50,45,21,sun)+rect(32,71,36,8,ice):rect(3,0,94,98,paper)",
          "switchArt():rect(3,0,94,98,paper)")
    patch("poster:s.light?'switch':'poster'", "poster:s.turned||s.light?'switch':'poster'")
    # Don't offer an invisible second destination under a selected verb.
    patch('const matches=current().spots.filter(p=>!p.hit||p.hit(x,y))',
          'const matches=current().spots.filter(p=>!p.when||p.when(state)).filter(p=>!p.hit||p.hit(x,y))')
    patch("tally: ['look', 'look in', 'look under', 'look behind', 'take', 'open', 'sit'",
          "tally: ['look', 'look in', 'look under', 'look behind', 'take', 'open', 'push', 'sit'")
    patch("const words=sceneryWords();", "const words=sceneryWords().filter(([name])=>knownName(name));")
    patch("if(person&&!widget)words.unshift", "if(person&&!widget&&knownName(person.name.toLowerCase()))words.unshift")
    patch("mateTap:greet,", "mateTap:()=>{rememberPerson();return greet()},")
    patch('     greet();return true;', '     rememberPerson();greet();return true;')
    patch(" command(text,select){\n   const person=cast[mouth()];",
          " command(text,select){\n   if(objectCommand(text))return true;\n   const person=cast[mouth()];")
    patch(" interact(p){if(p.id==='breakfast')", """ interact(p){
   rememberObject(p);
   if(!selected&&tryObject(p))return true;
   if(p.id==='breakfast')""")
    patch("   s.room=local(rid);", "   s.room=local(rid);\n   if(s.room==='store')recordFind('store');")
    patch("const rehearsal=startWorld(plan,connection);",
          (here/'objects.js').read_text() + '\nconst rehearsal=startWorld(plan,connection);')
    # These obsolete branches should never be alternate solutions.
    start=html.index(" case 'loose':return steps();")
    end=html.index(" case 'lamp':return say(",start)
    html=html[:start]+html[end:]
    patch(" if(!s.moved)return say('Two scratches lead up to this crate.',[['Push the crate',()=>{s.moved=true;show();steps()}],leave]);", " if(!s.moved)return;")
    patch(" if(!up)return say('The paper flutters in the breeze. You can’t reach the handle from this side.');", " if(!up)return;")
    patch("It’s too dark to see the next step. There’s a lamp down there, but it’s off.",
          "You put one foot on the top step. It’s too dark to see the next one. You climb back up.")
    export.write_text(html)
    print(export.name, len(html.encode()), sha256(export.read_bytes()).hexdigest())

if __name__=='__main__':
    build()
