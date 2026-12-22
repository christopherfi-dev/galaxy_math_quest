// Each choice has a destination and, sometimes, a change to Tess's memory.
// Render without side effects so leaving, reloading and rereading are safe.
function tessTalk(m,id,room={}){
 const row=(words,...choices)=>({words,choices});
 const again=['Talk about something else','home'];
 const end=(words,...choices)=>row(words,...choices,again);
 const ship=m.name||'the little ship';
 const signal=m.signal==='wave'?'wave':'tap twice';
 const take=['Keep the paper ship','kept',{ship:true}];

 const fly=['Let’s count down.','count'];
 switch(id){
 case 'home':{
   const welcome=m.flight==='quiet'?(m.signal==='wave'?'Tess gives you a tiny wave.':'Tess taps twice and grins.') :
     m.flight==='crew'?'Tess taps out Lou’s stomping song.':'';
   const news=m.louReply&&!m.reported?'“Did Lou hear our message?”':
     m.ship?'“Did the wings on '+ship+' stay up?”':
     m.noise?'“Shh. I think the wall just sneezed.”':
     m.met?'“You’re back! I saved you a seat.”':'Tess folds a piece of paper. “Five, four, three, two…” She stops. Something goes CLUNK.';
   return row([welcome,news].filter(Boolean).join(' '),
     m.ship?['About '+ship+'…','test']:m.name?['Can I see our ship?','offer']:['What are you making?','fold'],
     m.louReply&&!m.reported?['Lou sent an answer!','report',{reported:true}]:m.code?['About the secret knocks…','code']:['What went CLUNK?','noise',{noise:true}],
     m.flight?['Where shall we go next?','next']:['Why stop at two?','two']);
 }
 case 'fold':return row('“A ship. Well, it was a ship. Now it looks like a duck. What would you do?”',
   ['Give it a beak.','duck'],['Show me how to fold it.','learn'],['Where did it come from?','letter']);
 case 'duck':return row('“A space duck! What does it eat? Please don’t say paper. That’s what it’s made of.”',
   ['Crumbs from the moon.','moon',{passenger:'duck'}],['My homework.','homework',{passenger:'duck'}],['What if it eats stars?','stars',{passenger:'duck'}]);
 case 'moon':return row('“That explains the holes in the moon! Quick, where shall we hide the duck?”',
   ['Inside the ship.','seat'],['Give it a space helmet.','helmet'],['Let it drive!','captain']);
 case 'homework':return row('“My duck ate my homework. Do you think my teacher will believe that?”',
   ['Show her the duck.','captain'],['Only if it can spell.','spell'],['I’ll write you a note.','letter']);
 case 'stars':return row('“Then its tummy would glow in the dark! Could it help us find our way home?”',
   ['Put it on the nose.','helmet'],['Make it the pilot.','captain'],['Give it a window.','seat']);
 case 'learn':return row('“Fold this corner down. Now the other one. Oh! I’ve torn the wing. Can we save it?”',
   ['Fold both wings shorter.','short'],['Use the torn bit for a tail.','tail'],['Who taught you?','brother']);
 case 'short':return row('“It spins! My brother would say that’s a crash. What do you call it?”',
   ['A trick!','trick'],['A very small turn.','circle'],['Can I meet your brother?','brother']);
 case 'tail':return row('“It flies straight now. Look at that little bit sticking up. What does it need?”',
   ['A flag.','flag',{passenger:'flag'}],['A tail light.','light',{passenger:'light'}],['A tiny pilot.','seat',{passenger:'duck'}]);
 case 'brother':return row('“My little brother taught me. He’s on Earth. We used to send ships under our bedroom doors.”',
   ['What did you write?','note'],['Do you miss him?','miss'],['What did he send back?','reply']);
 case 'letter':return row('“I made it from a lunch bag. I write notes inside my ships. Want to see one?”',
   ['Yes, please.','note'],['Who gets them?','brother'],['Is that why you fold them?','miss']);
 case 'note':return row('“This one says, ‘Can I fly too?’ I put it in a red boot. I thought it was a mailbox.”',
   ['A boot? Really?','boot',{boot:true}],['You can fly with me.',m.flight?'next':'seats'],['What would you write now?','reply']);
 case 'boot':return end('“It was dark! I found toast in there too. Who puts toast in a boot?”',
   ['Can we make another ship?','name'],['Maybe it was a duck.','duck']);
 case 'miss':return row('“At bedtime I still look under my door. What could I send him from here?”',
   ['A drawing of Earth.','earth',{passenger:'Earth'}],['A joke.','joke'],['A little ship like his.','name']);
 case 'reply':return row('“He always wrote, ‘Save me a seat.’ Can we fit one more in ours?”',
   ['I’ll make a seat.','seat',{passenger:'seat'}],['He can steer.','captain',{passenger:'seat'}],['Let’s draw him a window.','earth',{passenger:'Earth'}]);
 case 'joke':return end('“Why did the moon stay home? It was full! He’ll groan. That means he likes it.”',
   ['Write it on the wing.','name',{passenger:'joke'}],['Let’s try a duck joke.','duck']);
 case 'spell':return end('“Q… U… A… C… K. That’s all it knows. We’d better teach it its name.”',['Let’s name the ship too.','name']);
 case 'trick':return end('“I’m calling that the Tess Twist. You get to name the ship.”',['Let me think.','name']);
 case 'circle':return end('“One trip around my thumb. Shortest flight ever! We need a very grand name.”',['I have one.','name']);
 case 'flag':return end('“A flag with a little flag on it. How many flags can we fit?”',['Save room for a name.','name']);
 case 'light':return end('“One yellow dot. Now it looks like a firefly.”',['It needs a name.','name']);
 case 'earth':return end('“There. A blue circle. And that dot is our house.”',['Let’s name the ship.','name'],['Tell me about your brother.','brother']);
 case 'seat':return end('“There. A little seat by the window. Best view on the ship!”',['Now it needs a name.','name']);
 case 'helmet':return end('“I drew a bubble round its head. Now the duck looks like a fish!”',['What shall we call the ship?','name']);
 case 'captain':return end('“The captain gets the big chair. What shall we call our ship?”',['I have an idea.','name']);
 case 'name':if(m.name)return end('“Our ship already has a name. Remember '+ship+'?”',[m.ship?'Let’s fly it.':'May I keep it?',m.ship?'test':'offer']);return row('“I’ve got a pencil. What should I write on the side?”',
   ['The Crumb','offer',{name:'The Crumb'}],['Star Duck','offer',{name:'Star Duck'}],['Little Comet','offer',{name:'Little Comet'}]);
 case 'offer':return end('“'+ship+' is ready. Would you like to keep it? I can look after it too.”',take,['Keep it safe for me.','safe']);
 case 'safe':return end('“I’ll tuck it behind my ear. Remind me before I wash my hair!”',take);
 case 'kept':return end('You put '+ship+' in your Bag. Tess grins. “Try it in the air by the little yellow handle.”',['What happens there?','wind']);
 case 'test':return row('“Where should we try '+ship+'?”',
   ['By the yellow handle.','wind'],['Right at you!','nose'],['Can we look inside?','inside']);
 case 'nose':return end('“Ow! A perfect landing. Right on my nose.” Tess balances the ship there until she sneezes.',
   ['Try the yellow handle.','wind'],['Let me see inside.','inside']);
 case 'inside':return end('“Look under the wing. I drew two little boots. One for each of us.”',['Why boots?','note'],['Teach me another fold.','learn']);
 case 'wind':return end(room.ladder?'“It’s the air from the ladder! It carries the ship up. Catch it!”':'“The air blows up from below. Even the scrap of paper moves. What’s behind that grille?”',
   ['I’ll go and look.','look']);
 case 'look':return end('“I’ll stay here and catch anything that blows back.”');
 case 'sounds':return row('“My turn! Guess what this is. PSSSHHHH… plop!”',
   ['A broken pipe?','splash'],['A space duck?','diver'],['Is that a sneeze?','sneeze']);
 case 'splash':return end('“That’s what Pip thought too. He came running with a bucket. I was opening a bottle of juice!”',['Make another sound.','moo']);
 case 'diver':return end('“It was my juice bottle. But now I can see a duck in a tiny space suit diving into it.”',['Show me the duck.','duck']);
 case 'sneeze':return end('“No, but once I sneezed into the pipe and someone said bless you from two rooms away!”',['Was it Lou?','ear']);
 case 'noise':return row('“It came from the wall. I knocked once and something knocked back. What do you think lives in there?”',
   ['A hungry monster.','monster'],['Is it just an echo?','echo'],['Let’s knock again.','knock']);
 case 'monster':return row('“It must be tiny. The pipe is only this wide.” Tess makes a ring with her fingers.',
   ['Offer it a crumb.','crumb'],['Call it Pip.','pip'],['Ask if it can hear us.','knock']);
 case 'crumb':return end('“It sent the crumb back. Very polite for a monster.”',['Maybe it wants to talk.','knock'],['Could it be a person?','ear']);
 case 'pip':return end('“We already have a Pip! Imagine calling them both for lunch.”',['Which one eats bolts?','bolts'],['Let’s listen again.','ear']);
 case 'bolts':return end('“Neither, I hope! Pip had one in his soup once. Now I always stir mine first.”',['Listen to the pipe.','ear']);
 case 'echo':return row('“An echo copies you. What could we try to find out?”',
   ['Do one slow knock.','knock'],['Whisper something.','ear'],['Make a silly noise.','moo']);
 case 'moo':return end('Tess moos into the pipe. Someone laughs. “Well, I didn’t do THAT bit!”',['Who’s there?','ear'],['Tap on the pipe.','knock']);
 case 'ear':return row('“I hear plates. And someone asking for more toast. Where would you hear that?”',
   ['The Dining Hall.','plates'],['In a very hungry wall.','wall'],['Let’s send a message.','knock']);
 case 'wall':return end('“Quick! Hide the chairs before it eats them.” The pipe goes clunk again.',['Make a code.','knock'],['Listen for plates.','plates']);
 case 'plates':return end('“Yes! Lou eats there. We need a way to say hello through the pipe.”',['I know a way.','knock']);
 case 'knock':if(m.code)return end('Three knocks come back. “'+tessCode(m)+' Remember?”',['Let’s make silly sounds.','sounds']);return row('You knock once. Three quick knocks come back. “That’s no echo! What shall three knocks mean?”',
   ['Save me some toast.','code',{code:'toast'}],['A monster is coming!','code',{code:'monster'}],['I miss you.','code',{code:'friend'}]);
 case 'code':if(m.louReply)return end('“I remember our code. '+tessCode(m)+'”',['What did Lou say?','report'],['Let’s play with sounds again.','sounds']);return end('“Three knocks mean ‘'+tessCode(m)+'’ now. Will you tell Lou in the Dining Hall?”',
   ['I’ll tell Lou.','tell',{tell:true}],['Let’s keep it between us.','secret',{tell:false}]);
 case 'tell':return end('“Tell Lou to tap an answer on the pipe. I’ll keep my ear right here.”');
 case 'secret':return end('“All right. Three knocks are just for us.” Tess taps three times.',['Can I tell Lou after all?','tell',{tell:true}]);
 case 'report':return end(m.code==='toast'?'“Three knocks and a crunch? Lou ate my toast!”':m.code==='monster'?'“A roar? I knew that monster was real!”':'“A little heart on the pipe? I’m drawing one on this end too.”',
   ['Can we make another sound?','moo']);
 case 'two':return row('“At one, I have to say ‘Lift off!’ Last time my voice squeaked. Everyone laughed.”',
   ['That happened to me too.','same'],['Who laughed?','laugh'],['Want to practise?','seats']);
 case 'same':return row('“Really? What did you do?”',
   ['I tried again.','again'],['I hid.','hide'],['I made a louder squeak.','squeak']);
 case 'laugh':return row('“I did, at first. Then I wanted to finish. Nobody could hear me.”',
   ['I’ll listen.','hide'],['Make it a mouse ship!','squeak'],['Shall we say it together?','together',{duet:true}]);
 case 'again':return end('“Were you still scared? My knees are shaking and I’m sitting down.”',['We can try it sitting down.','seats'],['We can do it together.','together',{duet:true}]);
 case 'hide':return end('“That’s why I come here. Even my knees can stop shaking here.”',['Can I sit beside you?','seats'],['We can just fold paper.','fold']);
 case 'squeak':return end('Tess squeaks. “Captain Mouse reporting for duty! That helped. Shall we fly?”',['Yes, Captain Mouse!','seats',{mouse:true}],['Let’s make a paper ship.','fold']);
 case 'seats':return row('“Two chairs and a box for a radio. You steer. Can I say ‘Lift off!’?”',
   ['It’s your turn.','audience',{duet:false}],['Say it with me.','together',{duet:true}],['Let’s practise quietly.','practice']);
 case 'practice':return end('“Lift… off.” Tess smiles. “I heard it that time.”',['Ready to fly?','audience',{duet:false}],['I can join in too.','together',{duet:true}]);
 case 'together':return end('“If my voice squeaks, we’ll be a choir of mice.”',['Who should listen?','audience'],['Let’s practise first.','practice']);
 case 'audience':return row('“I want you here. Maybe Lou could make the engine noise over the radio. What do you think?”',
   ['Just us.','quiet',{audience:'quiet'}],['Would you like Lou to listen?','crew',{audience:'crew'}],['Let’s wait a bit.','practice']);
 case 'quiet':case 'crew':return row(id==='quiet'?'“Just us. The radio stays off. How will I know it’s time?”':'“Yes! I’ll call Lou when we’re ready. How will I know it’s time?”',
   ['I’ll wave.','ready',{signal:'wave'}],['I’ll tap twice.','ready',{signal:'tap'}],['Let’s decide again.','audience']);
 case 'ready':return end('“You’ll '+signal+'. '+(m.audience==='crew'?'I’ll call Lou on my real radio.':'Nobody else will hear us.')+' Ready?”',fly,['Wait. Who’s listening?','audience']);
 case 'count':return row((m.audience==='crew'?'Lou answers the radio. “Standing by!” ':'')+'You count down. “Three, two, one…” Tess looks at you.',
   [(signal==='wave'?'Wave':'Tap twice')+(m.duet?' and say “Lift off!”':'.'),'launch',{flight:m.audience}],['Give Tess a moment.','wait']);
 case 'wait':return end('“Thanks for waiting. I’ll take one big breath.”',fly);
 case 'launch':return end((m.duet?'Together you call':'Tess calls')+' “Lift off!” Paper stars fly past the chairs. '+(m.flight==='crew'?'Lou stomps over the radio. “BRRRRM!”':'Tess smiles. “Our secret flight.”'),
   ['Where are we going?','next']);
 case 'next':return row((m.mouse?'“Captain Mouse here! ':'“')+(m.place?'I remember '+m.place+'. Where to now?”':'You steer. Where shall we land?”'),
   ['On a moon of cheese.','cheese',{place:'the cheese moon'}],['Under the ocean.','ocean',{place:'the ocean'}],['Back home.','return',{place:'Earth'}]);
 case 'cheese':return end('“We’ve landed in a hole! Quick, eat us a tunnel.”',['Call the space duck.','duck'],['Try another landing.','next']);
 case 'ocean':return end('“A whale just waved at us. Oh! That was its tail. Wave back anyway.”',['Wave to the whale.','whale'],['Find another planet.','next']);
 case 'whale':return end('“It followed us home. Where are we going to keep a whale?”',['In the bath.','bath'],['Fly it home.','next']);
 case 'bath':return end('“Fine. But you have to get it out when I need a wash.”');
 case 'return':return end('“There’s my house! I can see a paper ship in the window.”',['Who made it?','brother'],['One more trip?','next']);
 default:throw Error('Unknown Tess conversation '+id);
 }
}
function tessCode(m){
 return {toast:'Save me some toast.',monster:'A monster is coming!',friend:'I miss you.'}[m.code];
}

function tessShip(m){
 const extra={duck:'A duck in a helmet sits at the wheel.',flag:'A tiny flag sticks up at the back.',light:'A yellow dot lights up the tail.',Earth:'You drew Earth in the window.',seat:'There’s a spare seat for Tess’s brother.',joke:'Why did the moon stay home? It was full!'};
 return {id:'kis:paperShip',w:'kis',group:'other',name:m.name,look:'A paper ship you made with Tess. '+(extra[m.detail]||'Two tiny boots are drawn under a wing.'),
   use:()=>tSay(mouth()==='store'?'The paper ship floats past the grille and loops back into your hands.':'It flies in a circle and lands in your hand.',[['Back to my Bag',()=>invOpen()],['Close',()=>{}]])};
}

function tessReminder(){
 const m=s.tess;
 if(m?.tell&&!m.louReply){
   return {store:'You promised to tell Lou. The back door leads to the tunnel.' ,tunnel:'The back door leads to the dock. Go through the dock to the Dining Hall.',dock:'Lou is in the Dining Hall. Walk through the back door.',mess:'You promised Tess you’d tell Lou what three knocks mean.',survey:'Lou is in the Dining Hall, to the left.'}[s.room];
 }
 if(s.room==='store'){
   if(m?.louReply&&!m.reported)return 'Tess is listening for Lou’s answer.';
   if(m?.flight)return 'Tess saved you a seat. Where will you go this time?';
   return m?.met?'Talk to Tess again or explore the Old Store.':'Tess is folding something. What’s that noise behind her?';
 }
 if(s.room==='tunnel')return 'The back door leads to the dock. Follow the footprints to visit Tess.';
}
function visitTess(){
 const m=s.tess??={};
 function open(id,changes){
   if(changes?.ship)m.detail=m.passenger||'';
   Object.assign(m,changes);
   const page=tessTalk(m,id,{ladder:s.passage});
   m.met=true;
   m.page=id;
   save();drawStatus();
   const actions=page.choices.map(([label,to,patch])=>[label,()=>open(to,patch)]);
   // Completing a thought and leaving is different from interrupting a question.
   const finished=page.choices.some(c=>c[1]==='home');
   actions.push(['Goodbye',()=>{if(finished){m.page='home';save()}}]);
   if(id==='launch')tessStars();
   tSay(page.words,actions);
 }
 if(m.page&&m.page!=='home'&&m.page!=='launch'){
   return tSay('Tess moves over. “I saved your seat. Shall we carry on?”',[
     ['Yes, let’s carry on.',()=>open(m.page)],['Let’s talk about something else.',()=>open('home')],['Goodbye',()=>{}]]);
 }
 open('home');
}
function tessStars(){
 const doc=window.document;
 const sky=doc.createElement('div');
 sky.style.cssText='position:fixed;inset:0 0 50%;pointer-events:none;z-index:30;overflow:hidden';
 sky.setAttribute('aria-hidden','true');
 const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 for(let i=0;i<15;i++){
   const star=doc.createElement('span');
   star.textContent='★';
   star.style.cssText='position:absolute;color:'+(i%2?'#ffe590':'#a9f6ff')+';font-size:'+(19+i%4*9)+'px;top:'+(i*37%86)+'%;left:'+(i*17%97)+'%;text-shadow:1px 2px #563e50';
   sky.append(star);
   if(!still)star.animate([{transform:'translateX(110vw)'},{transform:'translateX(-110vw) rotate(120deg)'}],{duration:2600+i*85,fill:'both'});
 }
 doc.body.append(sky);
 setTimeout(()=>sky.remove(),4000);
}
function tessLou(ordinary){
 const m=s.tess;
 if(!m||(!m.tell&&m.flight!=='crew'&&!m.boot))return ordinary();
 const options=[];
 if(m.tell)options.push([m.louReply?'Remember the knocks?':'Tess and I made a code.',()=>{
   const reply={toast:'Crunch! Sorry, that was the last piece.',monster:'ROAR! Was that scary enough?',friend:'I drew a heart on my end of the pipe.'}[m.code];
   const line=m.louReply?'“Three knocks! I remember. '+tessCode(m)+'”':'You explain the three knocks. Lou taps back. “'+reply+'”';
   m.louReply=true;save();drawStatus();tSay(line,[['Talk to Lou',ordinary],['Goodbye',()=>{}]]);
 }]);
 if(m.boot)options.push(['About the paper note…',()=>tSay('“That was my boot! I thought someone had wrapped my toast.”',[['About your boot…',ordinary],['Goodbye',()=>{}]])]);
 if(m.flight==='crew')options.push(['Remember our flight?',()=>tSay('“My foot still hurts from making that engine noise. Next time I get to steer!”',[['About your boot…',ordinary],['Goodbye',()=>{}]])]);
 tSay('Lou waves. “What’s up?”',[...options,['About your boot…',ordinary],['Goodbye',()=>{}]]);
}
