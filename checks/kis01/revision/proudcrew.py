"""Each of the five crew members notices when a child has done all three of their jobs, and says so with a cheer.

Marc, 29 December, from children playing: "Nia doesn't really notice when you get all 3 tasks." Then: "make sure each person responds
correctly and with excitement if a studnet comes to them after finishin their 3 tasks". They waited for a tap, and Rae said nothing.
Now the crew member hops and speaks first, once, when the child is in the room. After that a tap brings the same words.
He approved Nia's new words and "There must be a light switch somewhere!" the same day.
"""

NIA = "You did it! All three jobs! '+(met?'When we met, my':'My')+' model ship kept spinning around. Now both cannons are ready, and you kept our own ships safe too. Come and choose the Weapons for your ship!"
RAE = "Three out of three! You saved the Firefly, stopped those rocks and kept the mechanic’s shield on. I’m so proud of you! Choose your own shield!"
SAL = "Wow! You finished all three jobs! You planned a route, mapped Scout’s trail and packed the tower supplies. Now choose a Navigator to guide your ship to Voltara!"
LAMP = "Hooray! Three jobs done! You lit the runway, '+(S.kisClasswork?.alloc?'powered four systems':'called Earth')+' and kept the air moving. Choose your Power Module!"

CHEER = """// The first time a cadet is here with all three jobs done, the crew member speaks first.
const proudOf=()=>{
 const course={shield:shieldCourse,engine:engineCourse,nav:navigationCourse,weapons:weaponsCourse,power:powerCourse}[s.room];
 return course?.count()===3&&!course.state().choice?course:null;
};
const cheerWaits=()=>!!proudOf()&&!s.cheered?.includes(s.room);
let cheerTimer;
function cheer(hopped=false){
 clearTimeout(cheerTimer);
 if(!cheerWaits())return;
 const again=(hopped,ms)=>{cheerTimer=setTimeout(cheer,ms,hopped)};
 if(READ.open||widget||MENU.open||modal.open||coachOpen()||GMQCards.isOpen()||window.document.querySelector('dialog[open]')||
    host.engine.busy||host.engine.walking)return again(hopped,300);
 if(GMQCards.unseen(S.cards).length&&!window.GMQ_NO_CARDPOP){cardNow();return again(hopped,300)}
 if(hopped)return talk(cast[s.room]);
 const crew=host.engine.roomEls[destination(s.room)].querySelector('.mate img');
 if(crew&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
   crew.animate([{translate:'0 0'},{translate:'0 -9%'},{translate:'0 0'}],{duration:320,iterations:2,easing:'ease-out'});
 again(true,700);
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    # A tap walks over first. The words themselves can now start without one.
    patch("   if(mouth()==='power')return visitLamp();\n", "   talk(crew);\n });\n}\n" + CHEER +
          "function talk(crew){\n   if(cheerWaits()){(s.cheered??=[]).push(s.room);save()}\n   if(mouth()==='power')return visitLamp();\n")
    patch("   tSay(crew.name+' says, '+crew.question,[...choices,['Leave',()=>{}]]);\n });\n}",
          "   tSay(crew.name+' says, '+crew.question,[...choices,['Leave',()=>{}]]);\n}")
    patch("   save();refresh();startShift(s.room);drawStatus();dockWords();\n", "   save();refresh();startShift(s.room);drawStatus();dockWords();cheer();\n")
    patch(" leaveSpare();\n announceAward();\n}", " leaveSpare();\n announceAward();\n cheer();\n}")
    patch("if(S.kisOpening==='done')setTimeout(announceAward,500);", "if(S.kisOpening==='done')setTimeout(()=>{announceAward();cheer()},500);")
    # Beside the crew member, their own words take the place of the plain box that sent the child to find them.
    patch(" const n=(power?powerCourse:nav?navigationCourse:weapons?weaponsCourse:engine?engineCourse:shieldCourse).acknowledge();\n if(!n)return;\n drawStatus();\n",
          " const course=power?powerCourse:nav?navigationCourse:weapons?weaponsCourse:engine?engineCourse:shieldCourse,n=course.acknowledge();\n if(!n)return;\n drawStatus();\n"
          " if(n===3&&proudOf()===course){cheer();if(pending())setTimeout(announceAward,500);return}\n")
    # Sal's two extra routes wait until he has said well done.
    patch("   if(S.kisNavigation?.notice||READ.open){setTimeout(()=>this.afterCard(c),300);return}",
          "   if(S.kisNavigation?.notice||READ.open||cheerWaits()||coachOpen()){setTimeout(()=>this.afterCard(c),300);return}")

    # Nia
    patch("     let hi=s.metNia?'':'Hi, I’m Nia! ';\n", "     const met=s.metNia;\n     let hi=met?'':'Hi, I’m Nia! ';\n")
    patch("'You gave both cannons equal shots and power. Then you spotted our EVEN codes and held your fire. Our ships got home safely! Choose your Weapons.'", f"'{NIA}'")
    patch("function ammoClue(){\n if(weaponsCourse.count()===3)return weaponsReport();",
          "function ammoClue(){\n if(weaponsCourse.count()===3)return weaponsCourse.state().choice?weaponsReport():'Talk to Nia to choose your Weapons.';")
    # Rae
    patch("   offerPart(shieldCourse,coachPortrait(),shieldReport);\n   return;\n }\n helpRae();", f"""   const choose=()=>offerPart(shieldCourse,coachPortrait(),shieldReport);
   if(a.choice)return choose();
   return tSay('Coach Rae says, “{RAE}”',[['Choose my shield',choose,true],['What are those pictures?',aboutShields],['Leave',()=>{{}}]]);
 }}
 helpRae();""")
    patch("['What are those pictures?',()=>tSay('“Those are four kinds of shields. Tap the pictures on the left to compare them before you choose.”')]", "['What are those pictures?',aboutShields]")
    patch("function helpRae(){\n", "const aboutShields=()=>tSay('“Those are four kinds of shields. Tap the pictures on the left to compare them before you choose.”');\nfunction helpRae(){\n")
    # Pip
    patch("(a.choice?'I saved your Engine Core for you.':\n     (S.kisLastPart", "(a.choice?'I saved your Engine Core for you.':\n     'You did it! '+(S.kisLastPart")
    # Sal
    patch("'Congratulations! You planned a route, mapped Scout’s trail and packed the tower supplies. Choose a Navigator to guide your ship to Voltara.'", f"'{SAL}'")
    # Lamp Bot
    patch("'Congratulations! You lit the runway, called Earth and kept the air moving. Choose your Power Module.'", f"'{LAMP}'")

    # The dark steps say what to look for.
    patch("It’s too dark to see the next one. You climb back up.'", "It’s too dark to see the next one. You climb back up. There must be a light switch somewhere!'")
    return html
