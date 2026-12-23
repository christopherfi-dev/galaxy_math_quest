"""KIS guest changes to rooms and Shield Bay. The pinned F/G export stays unchanged."""


def apply(html: str) -> str:
    # Every edit belongs to one known section of the pinned export.
    def patch(old, new):
        nonlocal html
        count = html.count(old)
        if count != 1:
            raise ValueError(f"Expected one room patch target, got {count}: {old[:90]!r}")
        html = html.replace(old, new, 1)

    # Shared Shield controls. Keep the existing two-row layout on narrow screens.
    patch("#closeLook .af .sr-feedback:empty{display:none}",
          "#closeLook .af:is([data-wave=held],[data-wave=safe]) .sr-feedback:empty{display:none}")
    patch("#closeLook .af .sr-feedback{min-height:0}",
          "#closeLook .af .sr-feedback{min-height:2.6em}")
    patch("for(const k of ['1','2','3','4','5','6','7','8','9','back','0','clear']){\n     const b=window.document.createElement('button');",
          "for(const k of ['1','2','3','4','5','6','7','8','9','clear','0','back']){\n     const b=window.document.createElement('button');")
    # Keep the comparison labels clear of the cells, including the larger practice grid.
    patch("""     line('Before',base,0,'eg-before');""", """     line('A · Before',base,0,'eg-before');""")
    patch("""line('Backup',each,0,'eg-plan');""", """line('A · Backup',each,0,'eg-plan');""")
    patch("""line('Backup',base,gain,'eg-plan');""", """line('A · Backup',base,gain,'eg-plan');""")
    patch("#closeLook .eg .eg-wide .eg-plan strong{width:30%}", """#closeLook .eg .eg-wide .eg-plan strong{width:30%}
#closeLook .eg .eg-row:is(.eg-before,.eg-plan) strong{min-width:5.45em}
#closeLook .eg[data-job="0"][data-stage="3"] .sr-exit{
 background:linear-gradient(#8ae3d4,#63c7bd);color:#10253d;border-color:#bafbf4
}
#closeLook .eg[data-job="0"][data-stage="3"] .sr-main{
 background:#183750;color:white;border-color:#6795b3;box-shadow:none
}""")
    patch("['Cargo ship practice',()=>{BackupGrid.next(j);save();openBackup()},true]",
          "['Cargo ship practice',()=>{BackupGrid.next(j);save();openBackup()}]")

    # Give the earned engine priority without making the favour disappear or
    # counting the visit as a conversation about the locker before it happens.
    patch("""function visitPipLocker(answers){
 if(pipHasCard())return visitPip(answers);""", """function visitPipLocker(answers,errand=false){
 if(pipHasCard()||(!errand&&engineCourse.count()===3&&!engineCourse.state().added))return visitPip(answers);""")
    patch("""     ['About the Star Map…',()=>pipFlight(chat)],['Talk to Pip',chat],['Leave',()=>{}]]);""",
          """     ...(pipHasCard()?[]:[[held('pippass')?'I found your key card':s.pipAsked?'About your key card…':'Need a hand?',()=>visitPipLocker(answers,true)]]),
     ['About the Star Map…',()=>pipFlight(chat)],['Talk to Pip',chat],['Leave',()=>{}]]);""")
    patch("You earned your Engine Core!')+'”',[", "Three jobs done! You earned your Engine Core!')+'”',[")
    patch("if(!s.pipHelping||pipHasCard())return '';",
          "if(!s.pipHelping||pipHasCard()||(engineCourse.count()===3&&!engineCourse.state().added))return '';")
    patch("stamp('C5_3',25,20,25,44,244/191)+",
          """circle(35,21,6,'#697c8e',ink,2)+path('M35 20V33Q35 41 42 37L44 31','none','#e6eef4',4)+""")
    patch("Tap that screen to see how close they are. The pilot is counting on you!",
          "The pilot can see them coming. Can you get the shield ready in time?")
    # Begin with Rae's own stage question. Only the crews still waiting
    # for help precede the pictures and Leave. Completed trainees still fit parts.
    patch(""" if(replies.length)replies.push(['Leave',()=>{}]);
 tSay(raeRequest(),replies);""", """ replies.push(['What are those pictures?',()=>tSay('“Those are four kinds of shields. Tap the pictures on the left to compare them before you choose.”')],
   ['Leave',()=>{}]);
 tSay('Coach Rae says, '+raeRequest(),replies);""")
    patch(""" tSay('Coach Rae says, “A shield stops rocks from hitting your ship.” '+shieldReport(),[
   ['Can I help?',helpRae],
   ['What are those pictures?',()=>tSay('“Those are four kinds of shields. Tap the pictures on the left to compare them before you choose.”')],
   ['Leave',()=>{}]
 ]);""", " helpRae();")
    # Share the exact first call with the classroom mat. Preserve each saved
    # repair's own progress line on the screen route.
    call = "The Firefly’s pilot calls on the radio. “We’re flying through a field of rocks. Can you fix our shield before the next rock hits?”"
    patch("   '"+call+"';", "   fireflyCall;")
    patch("function inspectPad(){", "const fireflyCall='"+call+"';\nfunction inspectPad(){")
    # Let a tap on the lit screen finish this particular handover after the
    # reading delay. The usual Got it, then tap path also stays available.
    patch("""function pointToMonitor(){
 say('Jo says, “See the monitor beside me? Tap the glowing screen with the little spaceship to talk to the pilot.”',[""",
          """const monitorCall='Jo says, “See the glowing screen beside me? When you’re ready, tap the little spaceship to talk to the pilot.”';
function pointToMonitor(){
 say(monitorCall,[""")
    patch("""   const globalId=id=>window.document.getElementById(id);
   globalId('aim').onclick""", """   const globalId=id=>window.document.getElementById(id);
   globalId('roomReading').addEventListener('click',ev=>{
     if(mouth()!=='dock'||!READ.open||ev.target.closest('#cardbox')||
        globalId('cardtext').textContent.trim()!==monitorCall)return;
     const ready=globalId('cardrow').querySelector('[data-tb="0"]:enabled');
     const screen=host.engine.roomEls.ks_dock.querySelector('[data-prop=rescue_monitor]');
     if(!ready||!screen)return;
     const r=screen.getBoundingClientRect();
     if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)return;
     ready.click();
     if(!READ.open)host.engine.tapSpot('rescue_monitor');
   });
   globalId('aim').onclick""")

    # Render the player's actual installed parts, using the hull's existing
    # coordinates and keeping the first visit and optional rename in sync.
    patch('return {...rehearsal,story:s,repaint:refresh,afterCard(c){',
          'return {...rehearsal,story:s,repaint:refresh,shipDecals,afterCard(c){')
    patch('<div class="kis-ship"><img alt="Your orange ship" src="${roomArt.dockShip}"></div>',
          """<div class="kis-ship"><svg role="img" aria-label="Your orange ship" viewBox="0 0 100 48.34" width="100%" height="100%" style="position:absolute;inset:0">
      <image href="${roomArt.dockShip}" width="100" height="48.34"/>
      <g transform="scale(1 .68)">${rehearsal.shipDecals()}</g>
    </svg></div>""")

    # Keep the whole arch for walking. Give Earth a separate glass window
    # above the computer. Borrow the painted empty passage from Shield Bay.
    patch("// The view ends at the railing. The passage below it still goes to the Dining Hall.",
          "// The whole centre arch leads to Dining. The window sits above Jo’s monitor.")
    patch("box:[843,114,1156,293],stand:[997,538],face:'back'",
          "box:[1330,72,1576,243],stand:[1440,550],face:'back'")
    patch("if(dir==='north')spot.box=[840,294,1158,480];",
          "if(dir==='north')spot.box=[823,94,1174,497];")
    patch("function drawFittings(id,place){", "function drawFittings(id,place,roomNode){")
    patch(" drawFittings(id,place);", " drawFittings(id,place,host);")
    patch("   node.className='fixture';node.dataset.prop=key;",
          """   node.className=key==='dining-arch'||key==='earth'?'dock-window':'fixture';
   node.dataset.prop=key;""")
    patch(""" place('glass',864,128,272,175,30,'<g fill="#effaff" opacity=".19"><path d="M28 0H38L6 69H0V60Z M41 0H44L12 69H9Z M89 0H94L63 69H58Z"/></g>');""",
          """ // Leave the two large, unchanging paintings mounted across room refreshes.
 if(!roomNode.querySelector('.dock-window')){
 place('dining-arch',854,121,292,322,29,
   '<svg width="100" height="100" viewBox="0 0 292 322" preserveAspectRatio="none">'+
   '<defs><clipPath id="diningOpening"><path d="M0 322V26Q0 0 26 0H266Q292 0 292 26V322Z"/></clipPath></defs>'+
   '<g clip-path="url(#diningOpening)"><svg width="292" height="322" viewBox="864 178 272 250" preserveAspectRatio="none">'+
   '<image width="2000" height="1125" href="'+roomArt.G1+'"/></svg></g></svg>');
 place('earth',1335,86,233,149,31,
   '<svg width="100" height="100" viewBox="0 0 233 149" preserveAspectRatio="none">'+
   '<defs><clipPath id="dockWindow"><rect x="15" y="15" width="203" height="119" rx="18"/></clipPath></defs>'+
   '<rect x="3" y="6" width="227" height="142" rx="26" fill="#173653" opacity=".55"/>'+
   '<rect x="2" y="2" width="229" height="141" rx="26" fill="#c1ccd4" stroke="#32485c" stroke-width="3"/>'+
   '<rect x="9" y="9" width="215" height="131" rx="23" fill="#21364a"/>'+
   '<g clip-path="url(#dockWindow)"><svg x="15" y="15" width="203" height="119" viewBox="866 119 268 139" preserveAspectRatio="xMidYMid slice">'+
   '<image href="'+roomArt.F1+'" width="2000" height="1125"/></svg>'+
   '<path d="M38 9H50L0 100V81Z M58 8H62L0 119V112Z M190 9H197L118 152H111Z" fill="white" opacity=".19"/></g></svg>');
 }""")
    patch(" if(room==='dock'&&dir==='east')return",
          """ if(room==='shield'&&dir==='south')return [[809,839,1191,1125],...doors.south.slice(1)];
 if(room==='dock'&&dir==='east')return""")
    patch("   const panel='<g transform=\"scale(.89 1)\">'+shieldCase()+'</g>';",
          """   place('south-sill',891,913,218,114,2,
     '<path d="M22 20L50 48L78 20M22 57L50 85L78 57" stroke-linejoin="round" stroke-linecap="round" stroke="#725932" stroke-width="13" fill="none"/>'+
     '<path d="M22 20L50 48L78 20M22 57L50 85L78 57" stroke-linejoin="round" stroke-linecap="round" stroke="#ffe298" stroke-width="9" fill="none"/>');
   const panel='<g transform="scale(.89 1)">'+shieldCase()+'</g>';""")

    # Name tags share the walking crew's type and minimum on-screen size.
    # Check logical geometry during the existing animation, without layout reads.
    patch("""       place('jo-name',1196,200,127,79,548,
         '<rect width="100" height="100" rx="23" fill="#07152c" opacity=".94"/><text x="50" y="74" text-anchor="middle" fill="#fff" font-family="system-ui" font-weight="700" font-size="77" transform="translate(22 0) scale(.56 1)">Jo</text>');""",
          """       const name=host.kisJo=document.createElement('div');
       name.className='fixture rm-mate';
       name.dataset.prop='jo-name';
       name.textContent='Jo';
       name.style.cssText='left:1260px;top:284px';
       host.append(name);""")
    patch("     depth:{yBack:430,hBack:175,yFront:990,hFront:300},mapHidden:",
          "     crewLabels:true,depth:{yBack:430,hBack:175,yFront:990,hFront:300},mapHidden:")
    patch("if (ok) shown.push(b); o.tag.style.display = ok ? '' : 'none';",
          """if (ok) shown.push(b);
      if(R.crewLabels){
        const height=depthH(R,S.y),left=S.x-height*.34,right=S.x+height*.34;
        const covers=(x,y,r)=>left<x+r&&right>x-r&&S.y-height-6<y&&S.y>y-46*f;
        // Padding stays at 14 logical pixels when phone text scales up.
        if(covers(o.x,t,w/2+6-15*(f-1)))ok=false;
        if(el.kisJo){
          el.kisJo.style.fontSize=o.fz+'px';
          el.kisJo.style.visibility=covers(1260,284,36*f)?'hidden':'visible';
        }
      }
      o.tag.style.display = ok ? '' : 'none';""")
    patch("name:id==='dock'&&innerWidth<600?'Sam':crew.name",
          "name:id==='dock'?'Sam':id==='shield'?'Rae':crew.name")
    patch("tSay(crew.name+' '+crew.question,[...choices,['Leave',()=>{}]]);",
          "tSay(crew.name+' says, '+crew.question,[...choices,['Leave',()=>{}]]);")

    # Name tags and actors lead to the same encounter. All four cadet poses
    # are mounted, so only use the visible one when trying on the hat.
    patch("    if(direct && !current().edgeExit) return;",
          """    if(direct && !engine.busy && scene?.actorTap?.(ev)){
      ev.stopImmediatePropagation();
      return;
    }
    if(direct && !current().edgeExit) return;""")
    patch(" mateTap:()=>{rememberPerson();return greet()},",
          """ actorTap(ev){
   const here=host.engine.roomEls[host.world.state.room];
   const touched=selector=>Array.from(here.querySelectorAll(selector)).some(node=>{
     const b=node.getBoundingClientRect();
     return b.width>0&&ev.clientX>=b.left&&ev.clientX<=b.right&&ev.clientY>=b.top&&ev.clientY<=b.bottom;
   });
   if(touched('.rm-mate:not(.fixture)')){rememberPerson();greet();return true}
   if(selected!=='cap'||!touched('.spr .cad'))return false;
   selected=null;clearPick();
   tSay('You try to pull the woolly hat on. It gets stuck on top of your helmet! You tuck it back in your bag.');
   return true;
 },
 mateTap:()=>{rememberPerson();return greet()},""")
    patch("function use(k,id){\n selected=null;",
          """function wrenchReply(id){
 return id==='locker'?'The wrench bumps against the keypad. There’s no bolt to turn.':
   'There’s nothing here that fits the jaws of your wrench.';
}
function use(k,id){
 selected=null;""")
    patch(""" if(id==='kit'||id==='jo')return say('“No thanks. You keep it.”');
 say('That didn’t work. You still have it.');""",
          """ if(id==='kit'||id==='jo')return say('“No thanks. You keep it.”');
 if(k==='wrench')return say(wrenchReply(id));
 say('That didn’t work. You still have it.');""")
    patch("""     selected=null;clearPick();tSay('You put it back in your bag.');return true;""",
          """     const tool=selected;
     selected=null;clearPick();tSay(tool==='wrench'?wrenchReply(p.id):'You put it back in your bag.');return true;""")
    patch("""     selected=null;clearPick();
     tSay('You put it back in your bag.');
     return true;""",
          """     const tool=selected;
     selected=null;clearPick();
     tSay(tool==='wrench'?wrenchReply(p.id):'You put it back in your bag.');
     return true;""")

    # Small affordances remain visible in the room, with no advance marking
    # of secrets. The steps receive light only after both relevant actions.
    patch("""    (s.wingOpen&&!s.taken.wrench?stamp('C5_3',15,10,70,77,124/91):'')+'</g>');""",
          """    (s.wingOpen?(s.taken.wrench?'':stamp('C5_3',15,10,70,77,124/91)):
      rect(65,24,17,47,'#ffcf36',5,'#614126',3)+path('M70 29V64','none','#ffed89',3))+'</g>');""")
    patch("const rocker=stamp('G4_2',13,34,74,53,w/h);", "const rocker=stamp('G4_2',3,28,94,66,w/h);")
    patch("""       path('M'+(l-3)+' '+(y+d)+'H'+(r+2),'none',edges[i],2);
 });""", """       path('M'+(l-3)+' '+(y+d)+'H'+(r+2),'none',edges[i],2);
 })+(lit?'<path d="M10 86H92L102 107H0Z" fill="#ffd27c" opacity=".36"/>'+
   path('M8 90H94','none','#ffdb87',5)+path('M14 88H88','none','#fff2c4',2):'');""")
    # The same grate, depth, bars and prize are used throughout inspection,
    # tool use and retrieval. The string is only shown if it has been tied.
    patch("function drainView(deep,closer){", "function drainView(deep,closer,action='inspect'){")
    patch(""" const item=deep?stamp('A2_3',39,38,24,23):stamp('A2_2',27,13,46,35);""",
          """ const raised=action==='raised',pull=action==='pull',tool=pull||action==='short';
 const item=raised?(deep?stamp('A2_3',44,18,40,47):stamp('A2_2',22,6,56,44)):
   deep?stamp('A2_3',39,38,24,23):stamp('A2_2',27,13,46,35);
 const title=raised?(deep?'Steel key on the edge':'Clipped card on the bars'):
   tool?(pull?'The magnet touches the key':'The magnet above the key'):
   deep?'Steel key below the grate':'Clipped card below the grate';
 const magnetArt=tool?'<g transform="translate(65 '+(pull?42:23)+') rotate(180)">'+
   stamp('A2_1',0,0,20,20)+'</g>':'';
 const cord=pull?'<path d="M57 0Q53 8 55 25" fill="none" stroke="#103659" stroke-width="2.4"/>'+
   '<path d="M57 0Q53 8 55 25" fill="none" stroke="#65c8ff" stroke-width="1.4"/>':'';""")
    patch("""(deep?'Steel key below the grate':'Clipped card below the grate')+""", """title+""")
    patch("""   stamp(base,0,0,100,h)+item+'<g data-bars="closed">'+cover+'</g></svg>';""",
          """   stamp(base,0,0,100,h)+(raised?'':item)+magnetArt+'<g data-bars="closed">'+cover+'</g>'+
   (raised?item:'')+cord+'</svg>';""")
    patch(""" if(tile&&typeof stamp==='function')picture(stamp(tile));""", """ if(id==='grate'||id==='well')drainView(id==='well',false,'raised');
 else if(tile&&typeof stamp==='function')picture(stamp(tile));""")
    patch(""" const diagram=document.createElement('div');
 diagram.style.cssText='width:100%;max-width:360px;margin:auto';
 diagram.innerHTML=svg(rect(0,0,300,138,ink)+path('M0 11H126M176 11H300M0 132H300','none',blue,8)+
 (success?path('M146 0V74','none',ice,3):'')+
 (typeof stamp==='function'?
    '<g transform="translate(162 '+(success?104:45)+') rotate(180) scale(.32)">'+stamp('A2_1')+'</g>'+
      stamp('A2_3',145,success?96:101,32,32):
    '<g transform="translate(161 '+(success?106:43)+') rotate(180) scale(.30)">'+magnet+'</g>'+
    circle(146,success?108:121,9,'none',sun,5)+path('M155 '+(success?108:121)+'h41v9m-9 0v-9','none',sun,5)),300,138);
 $('actions').prepend(diagram);""",
          """ drainView(true,false,success?'pull':'short');""")
    # A returning pilot should recognise the work that is already on screen.
    patch(" const action=full?'Check shield':repair.phase==='find'?'Repair shield':'Continue repair';",
          """ const action=full?'Check shield':repair.phase==='find'?'Repair shield':'Continue repair';
 const resume={
   balance:'“You found the weak spot. Can you share the power equally?”',
   report:'All five sections match. The pilot is waiting for your call.',
   radio:'“The gap is closed! We need full power to get past the rocks.”',
   order:'“You fixed the shield! How much more energy do we need for full power?”',
   share:'“The extra energy is here. Can you share it equally between the five sections?”'
 }[repair.phase];""")
    patch(" say(message,[[action,repairShuttle,true]", " say(resume||message,[[action,repairShuttle,true]")
    return html
