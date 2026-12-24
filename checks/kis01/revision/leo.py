"""Leo runs the Star Map in the Observatory. Pip still explains why, in Engine Bay."""


def apply(html: str) -> str:
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    # During the flights.
    a = html.index(" function prompt(home,land){")
    b = html.index(" function heatBand(){", a)
    flight = html[a:b]
    assert flight.count("Pip says") == 8 and flight.count("Pip asks") == 1, (flight.count("Pip says"), flight.count("Pip asks"))
    html = html[:a] + flight.replace("Pip says", "Leo says").replace("Pip asks", "Leo asks") + html[b:]

    # Tapping the map, or asking Leo.
    patch("continuing?'Pip calls on the radio. “I saved", "continuing?'Leo says, “I saved")
    patch("done?'Pip calls on the radio. “'+idea+' Want", "done?'Leo says, “'+idea+' Want")
    patch("'Pip calls on the radio. “'+idea+' Let’s test the cooling pipes on five practice flights. Stay at 40 heat points or less.”'",
          "'Leo says, “'+(s.pipIdea?idea:'Pip needs to know if the engine stays cool near stars. Each star adds heat.')+' Let’s fly five practice flights. Stay at 40 heat points or less.”'")
    patch("['Talk to Pip',()=>{\n   // Leave the paper-story button wrapper idle while Pip uses", "['Ask Leo',()=>{\n   // Leave the paper-story button wrapper idle while Leo uses")
    patch("['Can I see your drawing?',drawing],...island,leave]);\n }", "['Can I see your drawing?',drawing],...island,...(S.done.starmap?[]:[['Can we fly the Star Map?',inspectStars]]),leave]);\n }")
    patch("return say('“I saved half of my sandwich for you. It tastes much better with mustard!”',[['What are you drawing?',drawing],...island,leave]);",
          "return say('“I saved half of my sandwich for you. It tastes much better with mustard!”',[['What are you drawing?',drawing],...island,...(S.done.starmap?[]:[['Can we fly the Star Map?',inspectStars]]),leave]);")
    patch("return 'Pip is in Engine Bay. Tap the Star Map beside the jar to talk by radio.';", "return 'Leo can help you test the engine. Tap the Star Map beside the jar.';")

    # The longer talk. Pip keeps the words Marc approved in Engine Bay.
    a = html.index("function pipFlight(back,atMap=false){")
    b = html.index("\nfunction visitPip(", a)
    talk = html[a:b]

    def swap(old, new):
        nonlocal talk
        assert talk.count(old) == 1, (talk.count(old), old[:90])
        talk = talk.replace(old, new)

    talk = talk.replace("pipLine(", "line(")
    swap("function pipFlight(back,atMap=false){\n", """function pipFlight(back,atMap=false){
 const line=(text,options)=>atMap?tSay('Leo says, “'+text+'”',[...options,['Leave',()=>{}]]):pipLine(text,options);
""")
    swap("I’ll stay in Engine Bay. Go right through the Dining Hall to the Observatory. Tap the Star Map beside the jar to call me.",
         "I have to stay with the engines. Go right through the Dining Hall to the Observatory. Leo runs the Star Map there.")
    swap("line('I once took a shortcut past two blue giants. My alarm went off! What do you think I missed?'",
         "line(atMap?'Pip once took a shortcut past two blue giants. The alarm went off! What do you think Pip missed?':'I once took a shortcut past two blue giants. My alarm went off! What do you think I missed?'")
    swap("plan('Exactly! Two stars looked easy. I forgot how hot they were.')", "plan(atMap?'Exactly! Two stars looked easy. Pip forgot how hot they were.':'Exactly! Two stars looked easy. I forgot how hot they were.')")
    swap("['Your pipes broke?',()=>plan('I checked", "[atMap?'The pipes broke?':'Your pipes broke?',()=>plan((atMap?'Pip':'I')+' checked")
    swap("['What did you try?',mistake]", "[atMap?'What did Pip try?':'What did you try?',mistake]")
    swap("'You work out the heat. I’ll watch the gauge as we fly.'", "(atMap?'You work out the heat. I’ll watch the gauge as we fly.':'You work out the heat. Leo will watch the gauge as you fly.')")
    swap("line(current.log.length?'I saved your flight log. '+next:'Your practice flight is still on the Star Map. Want to try it together?',[",
         "line(current.log.length?(atMap?'I saved your flight log. ':'Leo saved your flight log. ')+next:'Your practice flight is still on the Star Map. '+(atMap?'Want to try it together?':'Leo can help you finish it.'),[")
    swap("['Did you ever get stuck?',mistake]", "[atMap?'Did Pip ever get stuck?':'Did you ever get stuck?',mistake]")
    swap("line('That’s what I thought! Then I took a shortcut past two blue giants. My heat alarm went off.'",
         "line(atMap?'That’s what Pip thought! Then Pip took a shortcut past two blue giants. The heat alarm went off.':'That’s what I thought! Then I took a shortcut past two blue giants. My heat alarm went off.'")
    swap("line('That’s what worries me. Help me test five flights on the Star Map. Which stars should we watch?'",
         "line(atMap?'That’s what worries Pip. Let’s test five flights on the Star Map. Which stars should we watch?':'That’s what worries me. Test five flights on the Star Map with Leo. Which stars should you watch?'")
    html = html[:a] + talk + html[b:]
    return html
