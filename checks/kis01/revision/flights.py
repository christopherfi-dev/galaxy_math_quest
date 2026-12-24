"""Star Map: five flights, close calls at the end, one recheck, then new numbers."""
from pathlib import Path


def apply(html: str) -> str:
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    start = html.index("const GMQRoutes=(()=>{")
    end = html.index("if(typeof module==='object'&&module.exports)module.exports=GMQRoutes;", start)
    engine = (Path(__file__).with_name("star-flights.js")).read_text()
    engine = engine[engine.index("const GMQRoutes"):engine.index("if(typeof module")]
    html = html[:start] + engine + html[end:]

    # Two new stops, drawn like the other three.
    patch("   return `<g><circle r=\"43\" fill=\"#152c58\"", """   if(i===2)return `<g transform="rotate(-12)">${panels}<path d="M0 24V-34M-13 24L0-34L13 24M-8 4H8" fill="none" stroke="#d9e9fe" stroke-width="5"/>
    <path d="M-15-40a21 21 0 0 1 30 0M-26-51a37 37 0 0 1 52 0" fill="none" stroke="#9dfbe9" stroke-width="4" stroke-linecap="round"/>${ring(0,-32,8,'#ff9f6e')}${ring(0,-32,4,'#fff4b3')}</g>`;
   if(i===3)return `<g transform="rotate(14)">${panels}<rect x="-27" y="-28" width="54" height="50" rx="9" fill="#d9e9fe" stroke="#234677" stroke-width="3"/>
    <path fill="#f59838" d="M-13-40H9V-28H-13Z"/>${ring(0,-3,18,'#152f55')}${ring(0,-3,12,'#4fb6e8')}${ring(-5,-8,4,'#f2ffff')}</g>`;
   return `<g><circle r="43" fill="#152c58\"""")
    # Up to eight stars must fit on one path.
    patch("const one=d.leg===0,finished=d.phase==='land',scale=one?1.36:1;",
          "const one=d.leg===0,finished=d.phase==='land',most=Math.max(...d.maps[d.leg].map(r=>r.length)),scale=one?1.36:most>5?.88:1;")
    patch("one?310+i*265:176+i*(548/(r.length-1))", "one?310+i*265:most>5?158+i*(582/(r.length-1)):176+i*(548/(r.length-1))")
    patch("art+=at(830,166,1.08,port(d.leg));", "art+=at(830,166,1.08,port(GMQRoutes.place(d,d.leg)));")
    patch("Star Map to ${GMQRoutes.ports[d.leg]}.", "Star Map to ${GMQRoutes.portName(d,d.leg)}.")
    patch("+(d.leg===2?'Limit 40.':'Count each star once.');\n }\n function explain", "+(R.risky(d)?'Limit 40.':'Count each star once.');\n }\n function explain")
    patch("+(d.leg===2?'Check all five stars.':'Count each star once.');", "+'Count each star once.';")
    patch("   const total=route.reduce((a,b)=>a+b,0);\n   if(entered===total&&total>R.limit)", """   const total=route.reduce((a,b)=>a+b,0);
   if(R.recheck(d)||d.phase==='back')return '';
   if(entered===total&&total>R.limit)""")
    patch("over three flights.”'", "over '+(d.maps.length===5?'five':'three')+' flights.”'")
    patch("""     if(d.leg===1)return 'Pip says, “I saw you take '+pathName(d.choice)+'. Let’s cool down to zero for the trip home.”';
""", """     if(d.leg===1)return d.maps.length===5?'Pip says, “I saw you take '+pathName(d.choice)+'. The next flights get close to 40. Add up both paths before you fly!”':
       'Pip says, “I saw you take '+pathName(d.choice)+'. Let’s cool down to zero for the trip home.”';
     if(!R.last(d))return 'Pip says, “'+(R.answer(d)==='40'?'Right on the limit! ':'You stayed below 40! ')+(d.leg===2?'The next one is even closer.':'One more flight and we’re home.')+'”';
""")
    patch("   if(d.leg===0)return 'Each star heats your engine.", """   if(d.phase==='back'){
     const heat=R.sum(R.selected(d)),typed=Number(R.answer(d));
     return 'Pip says, “'+(typed===heat?'You added it right, but '+heat+' is above 40. There goes the alarm!':
       heat>R.limit?'I counted '+heat+' on that path. That’s above 40. There goes the alarm!':
       'You said '+typed+', but I counted '+heat+'.')+(d.leg===2?' Let’s try Flight 3 again with new paths.”':' Let’s go back to Flight 3 and try new paths.”');
   }
   const again=R.recheck(d);
   if(again)return 'Pip says, “'+(again.water===again.total?'You added it right, but '+again.total+' is above 40. Check the paths one more time.':'Check your math one more time.')+
     ' In space, this is serious. Here is where we learn to do it right.”';
   if(d.leg===0)return 'Each star heats your engine.""")
    patch("return 'Above 40 is too hot. Which path gets you home safely?';", "return 'Above 40 is too hot. Which path '+(R.last(d)?'gets you home safely?':'is safe?');")
    patch("title.lastChild", "title.lastChild")
    patch("'HEAT STEPS  /  '+R.ports[leg]+", "'HEAT STEPS  /  '+R.portName(d,leg)+")
    patch("const choice=d.log[leg],route=", "const missed=d.phase==='back'&&leg===d.leg,choice=missed?d.choice:d.log[leg],route=")
    patch("last?'You landed with '+points(after)+'.':", "last?(missed?'That path adds '+points(after)+'.':'You landed with '+points(after)+'.'):")
    patch("const home=d.phase==='home',land=d.phase==='land';", "const home=d.phase==='home',land=d.phase==='land',back=d.phase==='back';")
    patch("'STAR MAP   /   FLIGHT '+(d.leg+1)+' OF 3'", "'STAR MAP   /   FLIGHT '+(d.leg+1)+' OF '+d.maps.length")
    patch("'To '+(d.leg===0?'the satellite':d.leg===1?'the telescope':'KIS Station')", "'To '+(R.last(d)?'KIS Station':'the '+R.portName(d,d.leg).toLowerCase())")
    patch("box.dataset.view=guide?'guide':home?'log':land?'land':'plan';", "box.dataset.view=guide?'guide':home?'log':land||back?'land':'plan';")
    patch("${art.port(i)}</svg>`;\n       const detail=el(row,'span','tripName');", "${art.port(R.place(d,i))}</svg>`;\n       const detail=el(row,'span','tripName');")
    patch("el(detail,'strong','',R.ports[i]+", "el(detail,'strong','',R.portName(d,i)+")
    patch("if(d.leg!==0&&!land)d.maps[d.leg].forEach", "if(d.leg!==0&&!land&&!back)d.maps[d.leg].forEach")
    patch("heat(land?Number(R.answer(d)):0);", "heat(land?Number(R.answer(d)):back?R.sum(route):0);\n     if(back&&R.sum(route)>R.limit)meter.closest('.heatBand').classList.add('tooHot');")
    patch("if(!home&&d.leg>0&&!land){", "if(!home&&d.leg>0&&!land&&!back){")
    patch("   if(land){\n     route.forEach((v,i)=>{", "   if(land||back){\n     if(route.length>5)eq.classList.add('longSum');\n     route.forEach((v,i)=>{")
    patch("el(eq,'strong','result',R.answer(d));", "el(eq,'strong','result',String(R.sum(route)));")
    patch("if(!land&&!d.filled&&(picked||home)){", "if(!land&&!back&&!d.filled&&(picked||home)){")
    patch("if(!land&&!d.filled)button(foot,'',help?", "if(!land&&!back&&!d.filled)button(foot,'',help?")
    patch("     land?d.leg===2?(!engineProgress", "     back?'You’re safe. This is only practice.':land?R.last(d)?(!engineProgress")
    patch("button(foot,'flyNow',d.leg===2?'Flight log':'Next flight','next');\n   }else if", "button(foot,'flyNow',R.last(d)?'Flight log':'Next flight','next');\n   }else if(back){\n     button(foot,'','Heat steps','missSteps');\n     button(foot,'flyNow',d.leg===2?'Try new paths':'Back to Flight 3','next');\n   }else if")
    patch("   if(task==='replay'&&reduced())return showStep(d.leg,0);", "   if(task==='missSteps'||(task==='replay'&&reduced()))return showStep(d.leg,0);")
    patch("const key=d.phase==='home'?'steps'+review.leg:'replay';", "const key=d.phase==='home'?'steps'+review.leg:d.phase==='back'?'missSteps':'replay';")
    patch("     if(run.result!=='land')render(explain(run));", "     if(run.result!=='land'){render(explain(run));if(d.phase==='back'||R.recheck(d))box.querySelector('.pilotTask')?.focus({preventScroll:true})}")
    patch(".starPilot .unit{font-size:19px}", ".starPilot .unit{font-size:19px}\n.starPilot .starSum.longSum{flex-wrap:wrap;justify-content:center;font-size:clamp(20px,2.6vw,28px);gap:3px 7px}\n#closeLook .starPilot .tripRow:nth-last-child(n+5),#closeLook .starPilot .tripRow:nth-last-child(n+5)~.tripRow{min-height:52px;padding-block:2px}\n.starPilot .tripRow:nth-last-child(n+5) svg,.starPilot .tripRow:nth-last-child(n+5)~.tripRow svg{height:42px}\n.starPilot .heatBand.tooHot{background:#5a1a22}\n.starPilot .heatBand.tooHot b{color:#ffb3a6}")

    # The room, the card and Pip read the same trip.
    patch("const trip=s.starTrip=GMQRoutes.restore(s.starTrip)||GMQRoutes.fresh();", "const trip=s.starTrip=GMQRoutes.upgrade(GMQRoutes.restore(s.starTrip))||GMQRoutes.fresh();")
    patch("if(s.starPractice&&!GMQRoutes.restore(s.starPractice))delete s.starPractice;",
          "if(s.starPractice){s.starPractice=GMQRoutes.upgrade(GMQRoutes.restore(s.starPractice));if(!s.starPractice)delete s.starPractice}")
    patch("lit===3?ice", "trip.log.length===flights?ice", 2)
    patch(" const lit=trip.log.length,star=(x,y,k,n)", " const lit=trip.log.length,flights=trip.maps.length,star=(x,y,k,n)")
    patch(" const lit=trip.log.length;\n", " const lit=trip.log.length,flights=trip.maps.length;\n")
    patch("(lit===3?68:9)+'\" y=\"'+(lit===3?14:41)", "(lit===flights?68:9)+'\" y=\"'+(lit===flights?14:41)")
    patch("(lit===3?66:3)+'\" y=\"'+(lit===3?16:44)", "(lit===flights?66:3)+'\" y=\"'+(lit===flights?16:44)")
    patch("many(3,i=>rect(29+i*15,62.5,11,4.5,", "many(flights,i=>rect(flights===5?18+i*13:29+i*15,62.5,flights===5?10:11,4.5,")
    patch("many(3,i=>rect(17+i*24,86,18,7,", "many(flights,i=>rect(flights===5?10+i*16.5:17+i*24,86,flights===5?13:18,7,")
    patch("practice&&practice.log.length<3;", "practice&&!GMQRoutes.flown(practice);")
    patch("if(!extra&&d.log.length===3&&!S.done.starmap)", "if(!extra&&GMQRoutes.flown(d)&&!S.done.starmap)")
    patch("if(trip.log.length===3)options.push", "if(GMQRoutes.flown(trip))options.push")
    patch("if(practice?.log.length===3)options.push", "if(practice&&GMQRoutes.flown(practice))options.push")
    patch("starmap:trip.log.length===3}", "starmap:GMQRoutes.flown(trip)}")
    patch("const d=s.starPractice?.log.length===3?s.starPractice:trip;\n if(d.log.length!==3)", "const d=s.starPractice&&GMQRoutes.flown(s.starPractice)?s.starPractice:trip;\n if(!GMQRoutes.flown(d))")
    patch("const heat=GMQRoutes.cost(d)[2];\n const path=d.log[2]?", "const heat=GMQRoutes.cost(d).at(-1);\n const path=d.log.at(-1)?")
    patch("const resumed=current&&current.log.length<3&&", "const resumed=current&&!GMQRoutes.flown(current)&&")
    patch("const next=current.log.length===2?'Now find a safe path home.':'Let’s try the flight to the telescope.';",
          "const at=current.log.length,next=at===4?'Now find a safe path home.':'Let’s try the flight to the '+GMQRoutes.portName(current,at).toLowerCase()+'.';")
    patch("&&trip.log.length===3?flightHome()", "&&GMQRoutes.flown(trip)?flightHome()")
    patch("const over=attempts.filter(a=>a.result==='over'&&a.water===d.maps[a.leg][a.path].reduce((x,y)=>x+y,0)).length;",
          "const over=attempts.filter(a=>a.result==='over'&&a.water===(a.total??d.maps[a.leg][a.path].reduce((x,y)=>x+y,0))).length;")
    patch("const misses=attempts.length-(id==='core'?1:3);", "const misses=id==='starmap'?attempts.filter(a=>a.result!=='land').length:attempts.length-(id==='core'?1:3);")

    # The number of flights, wherever Pip says it.
    patch("Let’s test the cooling pipes on three practice flights.", "Let’s test the cooling pipes on five practice flights.")
    patch("The Star Map lets us try three flights on a screen.", "The Star Map lets us try five flights on a screen.")
    patch("Let’s try three flights on this screen.", "Let’s try five flights on this screen.")
    patch("Let’s try three practice flights on the Star Map.", "Let’s try five practice flights on the Star Map.")
    patch("Help me test three flights on the Star Map.", "Help me test five flights on the Star Map.")
    # Two finished trips need names that tell them apart.
    patch("if(GMQRoutes.flown(trip))options.push([trip.phase==='home'?", "if(GMQRoutes.flown(trip))options.push([practice&&GMQRoutes.flown(practice)?'See my first trip':trip.phase==='home'?")
    patch("options.push(['See practice results',", "options.push(['See my latest trip',")
    return html
