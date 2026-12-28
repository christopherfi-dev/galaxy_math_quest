"""Pip's first ship, the jar that remembers, and a bar that goes to the line a child touches.

Marc, 28 December: "Ok. I agree with your three fixes. Do those". He had read Pip's new words, and a picture of each fault.
1. The child's ship is the first one Pip ever fixed (his answer A). Once a child has looked at Pip's photo, they can ask Pip about it.
2. A child who woke the dots in Sal's jar and came back halfway was asked what happens when you tilt it. Now the dots are waiting.
3. On the heat scan's bar graph, a touch on the 3 line made the bar 4. The bar now goes to the line nearest the finger.
"""

PIP = r"""// The cadet's ship is the first one Pip ever fixed. The question comes once the cadet has looked at his photo.
// He doesn't bring it up again in the same visit, and the question goes once every part of the story has been told.
let heard=[];
function aboutTheShip(back){
 const told=heard.includes('What was wrong with it?')&&heard.includes('How did I get it?')&&(!s.open||heard.includes('Where did the number go?'));
 return s.examined?.launch?.includes('framed photo')&&!told?[['Is that my ship in your photo?',()=>shipStory(back)]]:[];
}
function shipStory(back){
 const tell=(text,...first)=>pipLine(text,[...first,
   ...asks.filter(([q,,ready=true])=>ready&&!heard.includes(q)).map(([q,answer])=>[q,()=>{heard.push(q);answer()}]),['Back',back]]);
 const asks=[
  ['What was wrong with it?',()=>tell('Everything! It had no lights and a hole in one wing. Everyone said it would never fly again.',
    ['But it did!',()=>tell('It did! I was so excited, I forgot to put the ladder away. It’s still bent.')])],
  ['How did I get it?',()=>tell('It flew for years, until its parts wore out.\fThen Jo asked me which ship could look for Earth’s new home. I picked this one, and she picked you.')],
  // The number was the code for his locker, so this waits until the locker is open.
  ['Where did the number go?',()=>tell('I painted over it, so you could choose a name.'+(S.ship?' '+S.ship.replace(/[.!?]+$/,'')+'. I like it!':'')),!!s.open]
 ];
 heard.push('hello');
 tell('You noticed! Yes, that’s the first ship I ever fixed.');
}
"""

CSS = """/* The dots in Sal's jar keep blinking while they wait for an answer. Awake, they stay bright between blinks. */
.fixture[data-prop=sample] .jarWait circle{animation:jarWait 2.4s infinite}
@keyframes jarWait{0%,16%,32%,48%,100%{fill:#74d14e;stroke:#e4ffc4}8%,24%,40%{fill:#fbffb0;stroke:#fff}}
@media(prefers-reduced-motion:reduce){.fixture[data-prop=sample] .jarWait circle{animation:none;fill:#d9f58a}}
.heatDesk .heatCol>button.level:first-child::before{content:"";position:absolute;inset:-14px 0 auto;height:14px}
"""


def apply(html: str) -> str:
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    # 1. Pip.
    patch("function visitPip(answers){\n", PIP + "function visitPip(answers){\n")
    patch("   if(mouth()==='engine')return visitPipLocker(answers);\n", "   if(mouth()==='engine'){heard=[];return visitPipLocker(answers)}\n")
    patch(" const photo=s.examined?.launch?.includes('framed photo');\n", " const photo=!heard.includes('hello')&&s.examined?.launch?.includes('framed photo');\n")
    # “She picked you” belongs on the same card as Jo's name. A long speech can now say where its next card starts.
    patch("function readPages(text) { const all = String(text).trim(); ", "function readPages(text) { const all = String(text).trim(); if (all.includes('\\f')) return all.split('\\f'); ")
    # Five buttons are enough on a phone. While the plugs are in the talk, they lead to the pipes, so the pipes can wait there.
    patch(" pipLine(lead,[['What can I try?',now],...(done?[flight]:[choices[1]]),choices[2],",
          " const ship=aboutTheShip(back);\n pipLine(lead,[['What can I try?',now],...ship,...(done?[flight]:[choices[1]]),...(ship.length&&!done?[]:[choices[2]]),")
    patch("   'The engine needs plugs to start and water to stay cool. Can you help me get it running?';",
          "   'Your ship needs an engine. This one needs plugs to start and water to stay cool. Can you help me get it running?';")
    # The photo is where the locker's code is, so most children meet Pip with his errand still open.
    patch(" const training=['Engine training',()=>{pausePipErrand();visitPip(answers)}];\n",
          " const training=['Engine training',()=>{pausePipErrand();visitPip(answers)}];\n const myShip=aboutTheShip(()=>visitPipLocker(answers,errand));\n")
    patch("['Give Pip the key card',givePipPass],training\n", "['Give Pip the key card',givePipPass],...myShip,training\n")
    patch("Can you bring it to me?',[why,training]);", "Can you bring it to me?',[why,...myShip,training]);")
    patch("Can you get my key card from it?',[why,training]);", "Can you get my key card from it?',[why,...myShip,training]);")
    # Only the opening request can greet the photo. Returning from the code uses Pip's ordinary request.
    patch(" const request=photo?", " const ask=greet=>pipLine(greet?")
    patch("Can you get it for me?';\n const ask=()=>pipLine(request,[", "Can you get it for me?',[")
    patch("      ['Which locker?',ask],training\n   ])],training\n ]);\n ask();\n",
          "      ['Which locker?',()=>ask(false)],training\n   ])],...myShip,training\n ]);\n ask(photo);\n")

    # 2. The jar. The dots wait for an answer from the moment they wake until the second pattern is solved.
    patch("const jarAwake=()=>s.jarTest?.part==='done';\n", "const jarAwake=()=>s.jarTest?.part==='done';\nconst jarWaits=()=>['steady','growing'].includes(s.jarTest?.part);\n")
    patch("function jarExperiment(){\n", "function jarExperiment(straight){\n")
    patch(" else put(btn('Watch the dots',()=>listen(),'jxGold')),", " else if(straight===true)Object.assign(now,{low:0,dark:.72}),listen();\n else put(btn('Watch the dots',()=>listen(),'jxGold')),")
    patch(" say(s.report?'Your note to Sal says “'+s.report+'”':call,[\n   ['Tilt the jar',tiltJar],",
          " say(jarWaits()?'The dots in Sal’s jar are blinking again. They’re waiting for you!':s.report?'Your note to Sal says “'+s.report+'”':call,[\n   toJar(),")
    patch("   ['See the shore',seeShore],['Tilt the jar',tiltJar],['Back',fieldReport],leave]);", "   ['See the shore',seeShore],toJar(),['Back',fieldReport],leave]);")
    patch("function fieldReport(){\n", "const toJar=()=>jarWaits()?['Watch the dots',()=>jarExperiment(true)]:['Tilt the jar',tiltJar];\nfunction fieldReport(){\n")
    # Seen from the room, the dots blink too, from the moment they wake.
    patch("  if(r.wake){at(1.2,()=>{to.low=0});", "  if(r.wake){drawFurniture('survey',host.engine.roomEls.ks_survey);at(1.2,()=>{to.low=0});")
    patch("+(s.tilted?many(11,i=>circle(", "+(s.tilted?(jarWaits()?'<g class=\"jarWait\">':'<g>')+many(11,i=>circle(")
    patch("s.jarTest?.part==='done'?'#fff':'#2a6b48',1)):'');", "s.jarTest?.part==='done'?'#fff':'#2a6b48',1))+'</g>':'');")

    # 3. The bar graph.
    patch("     d.bars[i]=d.bars[i]===h?h-1:h;\n   }\n", "     d.bars[i]=h;\n   }\n   if(task==='empty'&&stage==='bars'&&Number.isInteger(n)&&n>=0&&n<4)d.bars[n]=0;\n")
    patch("""         cell.setAttribute('aria-label',name+' '+k+(k===1?' drop':' drops'));
""", """         cell.setAttribute('aria-label',name+' '+k+(k===1?' drop':' drops'));
         // The bar goes to the line nearest the finger. The keyboard chooses its own step.
         cell.onclick=e=>{
           const box=col.getBoundingClientRect(),line=e.detail?Math.min(8,Math.round((box.bottom-e.clientY)/box.height*8+.02)):k;
           line>0?handle('bar',8*i+line-1):handle('empty',i);
         };
""")
    patch("'Tap inside a step to fill it. Tap the top step again to go down one.'", "'The bar goes to the line you tap. Tap a lower line to make it shorter.'")
    patch("'Tap just below the line you want.'", "'Tap the line you want.'")

    patch("#toy .stationActions .btn{min-height:46px}\n", "#toy .stationActions .btn{min-height:46px}\n" + CSS)
    return html
