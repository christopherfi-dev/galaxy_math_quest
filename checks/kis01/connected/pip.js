// Pip remembers an idea the cadet wanted to try. A guess never affects credit.
function pipLine(text,options){
 tSay('Pip says, “'+text+'”',[...options,['Leave',()=>{}]]);
}
function flightHome(){
 const d=s.starPractice?.log.length===3?s.starPractice:trip;
 if(d.log.length!==3)return 'You got home safely. You can spot a safe path through the stars!';
 const heat=GMQRoutes.cost(d)[2];
 const path=d.log[2]?'B':'A';
 return 'Path '+path+' got you home with '+heat+' heat points. '+
   (heat===40?'Right on the limit!':'You stayed below 40!');
}
function pipFlight(back,atMap=false){
 const ready=S.done.core&&S.done.species;
 const replay=S.done.starmap;
 const current=replay?s.starPractice:trip;
 const resumed=current&&current.log.length<3&&(current.tries.length||current.answers[0][0]);
 const where=()=>pipLine('I’ll stay in Engine Bay. Go right through the Dining Hall to the Survey Room. Tap the Star Map beside the jar to call me.',[
   ['Is my ship going up?',practice],['What should I watch?',gauge],['Back',back]]);
 const go=atMap?['Open Star Map',back]:['Where’s the Star Map?',where];
 const practice=()=>pipLine('Your ship stays at the dock. The Star Map lets us try three flights on a screen. Even if we get too hot, we’re safe.',[
   ['What makes it hot?',stars],['What if I get stuck?',mistake],go]);
 const stars=()=>pipLine('Each star adds heat as you fly past. A blue giant adds 25 points. A little red star adds just 1.',[
   ['So fewer stars are safer?',mistake],['Can I see the heat?',gauge],go]);
 const mistake=()=>pipLine('I once took a shortcut past two blue giants. My alarm went off! What do you think I missed?',[
   ['You only counted the stars.',()=>plan('Exactly! Two stars looked easy. I forgot how hot they were.')],
   ['Your pipes broke?',()=>plan('I checked them twice! Each giant added 25. Even good pipes have a limit.')],go]);
 const gauge=()=>pipLine('Watch the heat gauge. It starts at zero on each flight. At 40 we’re still safe. Above 40 the engine gets too hot.',[
   ['How does it cool down?',cool],['How do I choose a path?',mistake],go]);
 const cool=()=>pipLine('The pipes carry heat away while we’re stopped. That’s why we wait for zero before the next flight.',[
   ['What happens near a star?',stars],['What did you try?',mistake],go]);
 function plan(reply){
   pipLine(reply+' How will you check your path?',[
     ['I’ll add the heat.',()=>remember('sum')],['I’ll watch the gauge.',()=>remember('gauge')],go]);
 }
 function remember(idea){
   s.pipIdea=idea;save();
   pipLine((idea==='sum'?'You work out the heat. I’ll watch the gauge as we fly.':'You watch the gauge. First, predict how high it will go.')+' Let’s see if they match!',[
     go,['What’s the limit?',gauge],...(atMap?[]:[['Talk about something else',back]])]);
 }
 if(resumed){
   const next=current.log.length===2?'Now find a safe path home.':'Let’s try the flight to the telescope.';
   return pipLine(current.log.length?'I saved your flight log. '+next:'Your practice flight is still on the Star Map. Want to try it together?',[
     ['Remind me about the heat.',gauge],['Did you ever get stuck?',mistake],go,...(atMap?[]:[['Back',back]])]);
 }
 const opener=atMap?'Let’s try three flights on this screen. Near stars the engine heats up. Think the pipes can handle it?':replay?'Want to fly the Star Map again? Picture us flying close to a star. What happens to the engine?':
   ready?'The pipes are cool here. Let’s try three practice flights on the Star Map. Can the pipes handle the heat near stars?':
   'I’m testing an engine on the Star Map. Flying past stars heats it up. Think the pipes can handle it?';
 pipLine(opener,[
   ['The pipes will keep it cool.',()=>pipLine('That’s what I thought! Then I took a shortcut past two blue giants. My heat alarm went off.',[
     ['Were the pipes broken?',()=>plan('No, they were working! Even good pipes can’t keep up above 40 heat points.')],
     ['How hot was it?',()=>plan('Each giant added 25 points. That made 50. Our limit is 40!')],go])],
   ['It might get too hot.',()=>pipLine('That’s what worries me. Help me test three flights on the Star Map. Which stars should we watch?',[
     ['The big blue ones?',()=>plan('Good eye! One blue giant adds 25 points. Above 40 we’re in trouble.')],
     ['Do they all add heat?',stars],go])],
   go,...(atMap?[]:[['Ask about something else',back]])]);
}
function visitPip(answers){
 if(!s.metPip){s.metPip=true;save();drawStatus()}
 const a=engineCourse.state();
 const chat=()=>talkToPip(answers);
 if(engineCourse.count()===3&&!a.added){
   const choose=()=>offerPart(engineCourse,roomArt.A5_2||roomArt['cadet_'+(myCadet()===5?1:5)+'_front'],engineReport);
   return tSay('Pip says, “'+(a.choice?'I saved your Engine Core for you.':
     (S.kisLastPart==='Engine Core'&&trip.log.length===3?flightHome()+' ':'')+'You earned your Engine Core!')+'”',[
     [a.choice?'See my engine':'Choose my engine',choose,true],
     ['About the Star Map…',()=>pipFlight(chat)],['Talk to Pip',chat],['Leave',()=>{}]]);
 }
 if(S.done.core&&S.done.species&&!S.done.starmap)return pipFlight(chat);
 chat();
}
function talkToPip(answers){
 const back=()=>talkToPip(answers);
 const stars=()=>pipFlight(back);
 const flight=['About the Star Map…',stars];
 const now=()=>{
   if(S.done.core&&S.done.species&&!S.done.starmap)return stars();
   const text=engineCourse.state().added?'Your engine is ready. Try it at the dock.':engineClue();
   pipLine(text,[flight,['Ask another question',back]]);
 };
 const choices=answers.map(([q,a],i)=>[q,()=>{
   const text=(typeof a==='function'?a():a).replace(/^“|”$/g,'');
   const follow=i===0?['What did it sound like?',()=>pipLine('Clink, clink, clink. Then a SPLASH. Guess where my tin landed.',[
       ['In a pipe?',()=>pipLine('In my soup! Jo still checks the bowls for bolts.',[flight,['Ask another question',back]])],
       ['In the kitchen?',()=>pipLine('Right in my soup! Jo made me fish out every bolt.',[flight,['Ask another question',back]])]])]:
     i===1?['What about the pipes?',choices[2][1]]:i===2?['Will it stay cool in space?',stars]:['What are you fixing now?',now];
   pipLine(text,[follow,['Ask another question',back]]);
 }]);
 const done=S.done.starmap;
 const lead=done?flightHome():S.done.core&&S.done.species?'Let’s test the engine on the Star Map. What else would you like to know?':
   S.done.core?'The test light is on! But I can feel the heat from here. Can you cool those pipes?':
   S.done.species?'The pipes are cool now. I still need a hand with the plugs before we test the engine.':
   'The engine needs plugs to start and water to stay cool. Can you help me get it running?';
 // Keep the main conversation short enough for a phone. The photo and
 // the story of the bolts are still available away from the workbench talk.
 const stories=()=>pipLine('You should have seen me on my first day here.',[choices[0],...choices.slice(3),['Back',back]]);
 pipLine(lead,[['What can I try?',now],...(done?[flight]:[choices[1]]),choices[2],['Tell me a story.',stories]]);
}
