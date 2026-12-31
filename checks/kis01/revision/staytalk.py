"""A talk stays open until the child says goodbye. No tasks changed.

Marc, 31 December, about Cadet Sam: "Her responses are small text at bottom. We don't stay in the chat. We need to check every person
we talk to and make sure that does not happen". The game shows words with nothing to tap as small text once a child has read them, and
many answers had nothing to tap. Every answer now comes on the card, with the questions the child hasn't asked yet.
"""
import re

TALK = """
// ---- Staying in a talk ----
// Each answer keeps the questions that haven't been asked, and can bring new ones. An answer is words, or a function that gives words.
// A function that gives nothing opens something else instead.
const facing=()=>{if(!parting.facing?.person)facePart({person:true})};
function talkOn(line,asks,tell=tSay,end=[['Leave',()=>{}]],done=new Set()){
 const left=(typeof asks==='function'?asks(done):asks).filter(([q])=>!done.has(q));
 tell(line,[...left.map(([q,a,gold])=>[q,()=>{
   done.add(q);
   const next=typeof a==='function'?a():a;
   if(typeof next==='string')talkOn(next,asks,tell,end,done);
 },gold]),...end]);
}
const mayAsk=again=>[...(again?[['Can I ask you something?',again]]:[]),['Leave',()=>{}]];
"""

LOU = """function meetLou(){
 // Lou's questions name the boot, because they can come after a word about Tess.
 const boot=()=>s.boot==='found'?[['Where was your boot?','“It was under my seat on the shuttle. You’ll never guess what I found inside it. A piece of toast!”']]:[
   ...(s.boot==='heard'?[['They found a boot at the dock!',()=>{
     s.boot='told';save();
     return '“That sounds like my boot! I’ll run over to the dock. Well, maybe I’ll hop.”';
   }]]:[]),
   ['Where did you leave your boot?','“I took it off on the shuttle to get a stone out. My right boot has a red lace.”'],
   ['What happened to your boot?','“I was late for breakfast. I got here in one boot and one sock!”']];
 talkOn(s.boot==='told'?'Lou grins. “I’ll check the dock. I hope that boot fits!”':
   s.boot==='found'?'Lou stamps twice. “Two boots! Thanks to you, I can run all the way to class without slipping.”':
   'Lou looks down at one blue sock. “Have you seen my other boot? I had two when I left home.”',()=>[...boot(),...tessAsk('mess')]);
}
"""

RAE = """function helpRae(){
 talkOn('Coach Rae says, '+raeRequest(),()=>[
   ...(S.done.battle?[]:[['The little ship','“See the rocks on the left screen? The pilot can see them coming. Can you get the shield ready in time?”']]),
   ...(S.done.grid?[]:[['The mechanic','“See those blue lights on the right? Each one powers part of the shield. Tap that screen to talk to the mechanic.”']]),
   ...tessAsk('shield'),['What are those pictures?',aboutShields]]);
}
"""

ROBOT = """function talkRobot(){
 facing();
 if(s.armFixed)return talkOn('“Look! I can wave again!”',[['How does it feel?','“Much better! I can bend my arm now.”']],say,[leave]);
 talkOn('The robot beeps. “Hello! My arm won’t lift.”',done=>[
   ['Look at the arm','The arm hangs down. A bolt sticks out at the top.'],
   ...(done.has('Look at the arm')?[['Can you move?','“I can roll. I can’t wave.”']]:[]),
   ['What happened to your arm?','“I waved at every ship today. Then my arm went clunk!”']],say,[leave]);
}
"""

JO_TALKS = """ const more=[['Back',meetJo],leave];
 const ship=['What was your first ship?',()=>talkOn('“The Flying Pan! We made it out of two chairs.”',[
   ['Did it fly?','“We pretended it could fly. My helmet was a pot!”'],
   ['Who flew with you?','“Pip and Nia. They got the two real helmets!”']],say,more)];
 const lesson=['How can I fly my ship?',()=>talkOn('“You need five parts to fly. Finish three tasks to earn each part.”',[
   ['Why train here?','“You can call me from space. But I can’t pass you a wrench through the radio! Let’s practise here together.”'],
   ['How do I earn an engine?',()=>engineCourse.count()?engineClue():'“Test the plugs and cool the pipes in Engine Bay. Fly the Star Map in the Observatory. Those are your three tasks.”'],
   ['What about my shield?',joShieldAnswer]],say,more)];
"""

def apply(html: str) -> str:
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:110])
        html = html.replace(old, new)

    def whole(start, end, new):
        nonlocal html
        assert html.count(start) == 1, (html.count(start), start)
        a = html.index(start)
        html = html[:a] + new + html[html.index(end, a):]

    # ---- The card ----
    # The answer to a tap always comes on the card, even if the child has read it before. A person's words always have a goodbye.
    patch("  tSay=(text,buttons)=>{\n    if(!buttons?.length || TAUTO || widget || typeof text!=='string') return speak(text,buttons);\n",
          "  let answering=false;\n"
          "  tSay=(text,buttons)=>{\n"
          "    const plain=typeof text==='string' && !TAUTO && !widget;\n"
          "    if(plain && !buttons?.length && answering && parting.facing?.person) buttons=[['Leave',()=>{}]];\n"
          "    if(!buttons?.length || !plain) {\n"
          "      speak(text,buttons);\n"
          "      if(plain && answering && !READ.open) { readShow(text); clearTimeout(READ.tm); ok.disabled=false; }\n"
          "      return;\n"
          "    }\n")
    patch("          readOk(true);\n          refresh();\n          answer();\n",
          "          readOk(true);\n          refresh();\n          answering=true;\n          try { answer(); } finally { answering=false; }\n")
    # A person gets a goodbye, even while they hold something out.
    patch("  if(labels.some(w=>/^(Take|Pick up)( |$)/.test(w)))return 'Leave it there';\n  if(p?.person||",
          "  if(!p?.person&&labels.some(w=>/^(Take|Pick up)( |$)/.test(w)))return 'Leave it there';\n  if(p?.person||")
    # “Let’s go!” is an ending of its own. It doesn't need “Not now” beside it.
    patch("if(btns.length===1 && !/^(Continue|Next|", "if(btns.length===1 && !/^(Let’s go|Continue|Next|")
    # After a goodbye, nobody is being talked to.
    patch("    choices=choices.map(([word,...rest])=>[word==='Leave'?out:word,...rest]).filter(([word])=>word);\n    refresh();",
          "    choices=choices.map(([word,go,...rest])=>word==='Leave'?[out,()=>{parting.facing=null;go()},...rest]:[word,go,...rest]).filter(([word])=>word);\n    refresh();")
    patch("function idle(){say('Tap something you notice.')}", "function idle(){parting.facing=null;say('Tap something you notice.')}")
    patch("function begin(k,verb){freshWords();", "function begin(k,verb){parting.facing=null;freshWords();")
    patch(" arrive(rid){\n   permit=null;selected=null;\n", " arrive(rid){\n   permit=null;selected=null;parting.facing=null;\n")

    # ---- The crew who walk about ----
    patch("function meetLou(){\n", TALK.lstrip("\n") + "function meetLou(){\n")
    whole("function meetLou(){\n", "// How tall each person is beside a cadet.", LOU)
    patch("function talk(crew){\n", "function talk(crew){\n   facing();\n")
    # “Why?” came up after other answers too, where it meant something else.
    patch("   ['Why?', '“My feet are on the floor.", "   ['Why do you feel like you’re flying?', '“My feet are on the floor.")
    patch("   const choices=answers.map(([q,a])=>[q,()=>tSay(typeof a==='function'?a():a)]);\n"
          "   tSay(crew.name+' says, '+crew.question,[...choices,['Leave',()=>{}]]);\n",
          "   talkOn(crew.name+' says, '+crew.question,()=>answersFrom(cast[mouth()]||crew));\n")
    patch(" tSay('Jo taps twice. '+homeAgain,[...knockBack().map(([q,a])=>[q,()=>tSay(typeof a==='function'?a():a)]),['Leave',()=>{}]]);\n",
          " facing();talkOn('Jo taps twice. '+homeAgain,knockBack);\n")
    whole("function helpRae(){\n", "function showSam(item){", RAE)
    patch("const aboutShields=()=>tSay('“Those are four kinds of shields. Tap the pictures on the left to compare them before you choose.”');",
          "const aboutShields='“Those are four kinds of shields. Tap the pictures on the left to compare them before you choose.”';")
    patch("return tSay('Coach Rae says, “Three out of three! You saved the Firefly, stopped those rocks and kept the mechanic’s shield on. I’m so proud of you! Choose your own shield!”',"
          "[['Choose my shield',choose,true],['What are those pictures?',aboutShields],['Leave',()=>{}]]);",
          "return talkOn('Coach Rae says, “Three out of three! You saved the Firefly, stopped those rocks and kept the mechanic’s shield on. I’m so proud of you! Choose your own shield!”',"
          "()=>[['Choose my shield',()=>{choose()},true],['What are those pictures?',aboutShields],...tessAsk('shield')]);")
    # Rae said nothing once a shield was chosen. The picture just opened. Nia and Pip both say it's ready first.
    patch("   if(a.choice)return choose();\n", "   if(a.choice)return talkOn('Coach Rae says, “'+shieldReport()+'”',()=>[['See my shield',()=>{choose()},true],...tessAsk('shield')]);\n")
    patch("""   if(a.choice.how==='draw')tSay(news,[
     ['Watch again',()=>offerPart(shieldCourse,coachPortrait(),shieldReport,true)],
     ...tessAsk('shield',chat),['Leave',()=>{}]
   ]);
   else tSay(news,[...tessAsk('shield',chat),['Leave',()=>{}]]);
""", """   talkOn(news,()=>[...(a.choice.how==='draw'?[['Watch again',()=>{offerPart(shieldCourse,coachPortrait(),shieldReport,true)}]]:[]),...tessAsk('shield')]);
""")
    patch("   ['No, thanks',()=>salSays('“That’s fine! They’ll be on the fuel gauge if you change your mind.”',[['Leave',()=>{}]])]]);",
          "   ['No, thanks',()=>salSays('“That’s fine! They’ll be on the fuel gauge if you change your mind.”',mayAsk(()=>talk(cast.nav)))]]);")

    # Sal sometimes speaks first. That's a talk too.
    patch(" s.routesAsked=true;save();\n salSays(", " s.routesAsked=true;save();facing();\n salSays(")
    patch("function thankForRoute(){\n", "function thankForRoute(){\n facing();\n")
    # The news that a job is finished doesn't come from the last person the child talked to.
    patch(" speak(part+' · '+n+' of 3 tasks complete. '+news);\n", " parting.facing=null;\n speak(part+' · '+n+' of 3 tasks complete. '+news);\n")
    patch("()=>awardOnce(jarCard)]]);", "()=>{awardOnce(jarCard);salAgain()}],leave]);")
    patch("   [['Thank you!',()=>awardOnce(routeCard,'rare')]]);\n}\n",
          "   [['Thank you!',()=>{awardOnce(routeCard,'rare');salAgain()}],['Leave',()=>{}]]);\n}\n"
          "// Sal has more to say after the card, once the child has put it away.\n"
          "const salAgain=()=>whenCalm(()=>talk(cast.nav),1200);\n")
    patch("()=>salSays('Sal says, '+crew.question,[...answers.map(([q,a])=>[q,()=>salSays(typeof a==='function'?a():a,back)]),...back])]",
          "()=>talkOn('Sal says, '+crew.question,answers,salSays,back)]")

    # ---- Pip ----
    patch("I need my tools, but I can’t leave the engines.',[training])];", "I need my tools, but I can’t leave the engines.',[...myShip,training])];")
    patch("      ['Which locker?',()=>ask(false)],training\n", "      ['Which locker?',()=>ask(false)],...myShip,training\n")

    # ---- Giving somebody a thing ----
    patch("const noThanks=()=>{clearPick();return sayCard('“No thanks. You keep it.”')};",
          "const noThanks=again=>{clearPick();facing();tSay('“No thanks. You keep it.”',mayAsk(again));return true};")
    patch("     if(pipHere()&&k==='pippass')return givePipPass();\n     return noThanks();\n",
          "     if(pipHere()&&k==='pippass')return givePipPass();\n     return noThanks(crew.answers?.length||mouth()!=='launch'?()=>talk(crew):null);\n")
    patch(" if(FRIENDS[p.id])return noThanks();\n", " if(FRIENDS[p.id])return noThanks(()=>connection.meet(p));\n")
    patch("!pairs(k,'robot')?noThanks():workshopAction('robot');", "!pairs(k,'robot')?noThanks(()=>workshopAction('robot')):workshopAction('robot');")
    patch(" tSay(answers[item]||'Sam shakes his head. “You hang on to that.”');", " tSay(answers[item]||'Sam shakes his head. “You hang on to that.”',mayAsk(()=>talk(cast.dock)));")
    patch("And here’s a battle card for helping me!”');\n", "And here’s a battle card for helping me!”',mouth()==='engine'?mayAsk(()=>talk(cast.engine)):[['Leave',()=>{}]]);\n")

    # ---- The robot at the Dock ----
    whole("function talkRobot(){\n", "function workshopAction(id){", ROBOT)
    patch("     say('You tighten the bolt. The robot lifts its arm. “Thanks! I’ll come with you.”');\n",
          "     say('You tighten the bolt. The robot lifts its arm. “Thanks! I’ll come with you.”',[['Let’s go!',idle]]);\n")

    patch("if(s.armFixed)return say('The bolt is tight. The robot waves.');", "if(s.armFixed){facing();return say('The bolt is tight. The robot waves.',mayAsk(talkRobot))}")
    # Use on the robot is the same as Use on anyone else: a polite no, and the talk goes on.
    patch("done=k&&doing==='give'&&!pairs(k,'robot')?noThanks(", "done=k&&!pairs(k,'robot')?noThanks(")

    # ---- Jo ----
    whole(" const ship=['What was your first ship?',", " const knock=['Why two taps?',", JO_TALKS)
    patch("function meetJo(showCheck=true){\n", "function meetJo(showCheck=true,line=''){\n const askHow=!S.done.calib&&!rescueStarted();\n")
    patch(" else choices.push(inside,ship,knock,lesson);\n",
          " else if(askHow)choices.push(inside,ship,['More questions',()=>say('“What would you like to know?”',[knock,lesson,['Back',meetJo],leave])]);\n"
          " else choices.push(inside,ship,knock,lesson);\n"
          " // The Firefly still needs help, whatever the child asks about first.\n if(askHow&&choices.length<4)choices.unshift(['How can I help?',offerRescue,true]);\n")
    patch(" say('Jo taps her screen twice. '+greeting,[...choices,leave]);\n", " say(line||'Jo taps her screen twice. '+greeting,[...choices,leave]);\n")
    patch("say('“Look for the river. From the sky it looks like a silver ribbon!”')", "say('“Look for the river. From the sky it looks like a silver ribbon!”',[['Back',meetJo],leave])")
    patch("but someone had to hold the camera!”')],leave]);", "but someone had to hold the camera!”',[['Back',meetJo],leave])],['Back',meetJo],leave]);")
    patch("say('Jo puts the card in your hand. “It’s yours. Tell me where you take it.”');",
          "say('Jo puts the card in your hand. “It’s yours. Tell me where you take it.”',[['Back',meetJo],leave]);")
    patch("say('Jo slips the card into her pocket. “I’ll keep it safe.”')", "say('Jo slips the card into her pocket. “I’ll keep it safe.”',[['Back',meetJo],leave])")
    patch("say('“It’s yours now, Cadet. You can take it on your first flight.”')", "say('“It’s yours now, Cadet. You can take it on your first flight.”',[['Back',meetJo],leave])")
    patch("The green tick means the Firefly is safe.”',[['Got it',idle]])", "The green tick means the Firefly is safe.”',[['Other questions',()=>meetJo(false)],['Got it',idle]])")
    patch("   say('Tap, tap. Jo smiles and taps twice, too.');\n", "   say('Tap, tap. Jo smiles and taps twice, too.',[['Back',inspectShip],leave]);\n")

    patch("   },true],['Maybe later',idle]]);\n}\nconst monitorCall=", "   },true],['Maybe later',()=>meetJo(true,'“What would you like to know?”')]]);\n}\nconst monitorCall=")
    patch(" button('Not now',idle);\n}\nfunction joCard(){", " button('Not now',()=>id==='jo'?meetJo(true,'“What would you like to know?”'):talkToLeo());\n}\nfunction joCard(){")

    patch("[['Tell me about it',memory],['See you',idle]]", "[['Tell me about it',memory],['Back',meetJo],leave]")

    # ---- Bea ----
    # Her hello is for a child who has just walked up. Coming back to her in the same talk uses words she already had.
    patch("function bea(){\n", "const beaAgain=()=>bea('“What would you like to know?”');\n"
          "const thanksBea=['Thanks, Bea!',()=>bea('“I can always tell which mug is yours now!”')];\nfunction bea(line){\n facing();\n")
    patch(" say(s.newPhoto?'Bea grins.", " say(line?line:s.newPhoto?'Bea grins.")
    patch("function mugChoice(){\n", "function mugChoice(){\n facing();\n")
    patch("       s.full=false;show();say('You take a long drink and set your empty mug back on the counter.');",
          "       s.full=false;show();say('You take a long drink and set your empty mug back on the counter.',[thanksBea,leave]);")
    patch("     }],leave]);\n     return picture(mug(s.mug,true));", "     }],['Back',beaAgain],leave]);\n     return picture(mug(s.mug,true));")
    patch("say('Bea fills your mug with cold water and slides it across the counter.');picture(mug(s.mug,true))}],leave]);",
          "say('Bea fills your mug with cold water and slides it across the counter.',[thanksBea,leave]);picture(mug(s.mug,true))}],['No, thanks',beaAgain],leave]);")
    patch("' on your mug and sets it beside the other four.');", "' on your mug and sets it beside the other four.',[thanksBea,leave]);")
    patch(" }]),['Not now',idle]]);\n}\n", " }]),['Not now',beaAgain]]);\n}\n")
    patch("See the three little dots on the last mug? That one’s mine.”')]", "See the three little dots on the last mug? That one’s mine.”',[['Back',bea],leave])]")
    patch("     }],['Maybe later',idle]]);\n     if(typeof stamp==='function')picture(stamp('A1_6'));\n   }],leave]);",
          "     }],['Maybe later',beaAgain]]);\n     if(typeof stamp==='function')picture(stamp('A1_6'));\n   }],['Back',beaAgain],leave]);")
    patch("and you’re right beside her.',[['Old photo',oldPhoto],leave]);", "and you’re right beside her.',[['Old photo',oldPhoto],...(mouth()==='mess'?[['Back',beaAgain]]:[]),leave]);")
    patch(" if(s.newPhoto)choices.push(['New photo',newPhoto]);\n", " if(s.newPhoto)choices.push(['New photo',newPhoto]);\n if(mouth()==='mess')choices.push(['Back',beaAgain]);\n")
    assert html.count("['Back',bea]") == 4, html.count("['Back',bea]")
    html = html.replace("['Back',bea]", "['Back',beaAgain]")

    # ---- Leo ----
    patch("function lunch(){", "function talkToLeo(){facing();touch('kit')}\nfunction lunch(){facing();")
    patch("tessAsk('leo',text=>say(text,[leave]))", "tessAsk('leo',text=>say(text,[['Back',talkToLeo],leave]))", 2)
    patch("Maybe we could grow food there, too!”',[leave])", "Maybe we could grow food there, too!”',[['Back',talkToLeo],leave])")
    patch("I wish I had some mustard to put on it.”',[['Can I see your drawing?',drawing],leave])", "I wish I had some mustard to put on it.”',[['Can I see your drawing?',drawing],['Back',talkToLeo],leave])")
    patch("   s.snackSeat?[leave]:[['A seat for your lunch!',()=>{s.snackSeat=true;save();drawing()}],leave]);",
          "   [...(s.snackSeat?[]:[['A seat for your lunch!',()=>{s.snackSeat=true;save();drawing()}]]),['Back',talkToLeo],leave]);")
    patch("“How did you know I love mustard? I’ll save half of my sandwich for you.”')}", "“How did you know I love mustard? I’ll save half of my sandwich for you.”',[['Back',talkToLeo],leave])}")
    # The string comes up in two ways: after the mustard, and when the child asks for it.
    patch("     say('Leo unties the bag. “Thanks for the mustard! Would you like the string? I’m finished with it.”',[\n"
          "       ['Take',()=>{world.take('parcel');show();say('You put the string in your bag.')}],\n       ['Leave',()=>say('Leo leaves the string by the sandwich.')]]);",
          "     leoString('Leo unties the bag. “Thanks for the mustard! Would you like the string? I’m finished with it.”');")
    patch("s.unwrapped=true;show();offer('parcel','Leo pulls the loop and the bag opens. “Sure, you can keep the string.”')}],leave]);",
          "s.unwrapped=true;show();leoString('Leo pulls the loop and the bag opens. “Sure, you can keep the string.”')}],['Back',talkToLeo],leave]);")
    patch("function knot(){\n", "function leoString(line){\n const more=[['Back',talkToLeo],leave];\n"
          " say(line,[['Take',()=>{world.take('parcel');show();say('You put the string in your bag.',more)},true],['No, thanks',()=>say('Leo leaves the string by the sandwich.',more)]]);\n}\n"
          "function knot(){\n facing();\n")
    patch("function give(id,k){\n", "function give(id,k){\n facing();\n")
    # The Star Map is a long talk with Leo. There's a way back to the other questions.
    patch("   idle();pipFlight(()=>present(launch),true);\n }],leave]);", "   const who=parting.facing;idle();parting.facing=who;facing();pipFlight(()=>present(launch),true);\n }],...(parting.facing?.person?[['Back',talkToLeo]]:[]),leave]);")
    patch("function pipFlight(back,atMap=false){\n", "function pipFlight(back,atMap=false){\n const leo=()=>present(talkToLeo);\n")
    patch("...(atMap?[]:[['Talk about something else',back]])]);", "['Talk about something else',atMap?leo:back]]);")
    patch("go,...(atMap?[]:[['Back',back]])]);", "go,['Back',atMap?leo:back]]);")
    patch("go,...(atMap?[]:[['Ask about something else',back]])]);", "go,['Ask about something else',atMap?leo:back]]);")
    patch("say('“It’s not mine. Who wears a pot on their head?”')", "say('“It’s not mine. Who wears a pot on their head?”',[['Back',talkToLeo],leave])")
    # Two functions with one name don't cause an error: the later one silently takes over (see tess.py).
    mine = html.index("const facing=()=>")
    names = re.findall(r"^function (\w+)\(", html[html.rindex("<script", 0, mine):html.index("</script>", mine)], re.M)
    twice = {n for n in names if names.count(n) > 1}
    assert not twice, twice
    return html
