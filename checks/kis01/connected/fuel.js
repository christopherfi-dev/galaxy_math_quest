// A practice plan cannot spend real fuel or launch the real ship.
let fuelView;
const fuelPlan=s.fuelPlan=GMQFuel.restore(s.fuelPlan)||GMQFuel.fresh();
const fuelBrief='Sal says, “Voltara’s landing pad gets busy. We might have to fly around and wait. Which route leaves us the most fuel?”';
function fuelReport(){
 const w=fuelPlan.winner;
 return w===null?'Sal saved your flight plan.':
   'Sal saved the '+GMQFuel.names[w]+' route with '+fuelPlan.flights[w].tank+' units left.';
}
function fuelClue(){
 if(fuelPlan.winner!==null)return fuelReport()+' Tap the gauge to look back.';
 const count=GMQFuel.count(fuelPlan);
 if(count===5)return 'All five routes tested. Tap the gauge to choose the one with the most fuel left.';
 return (count?count+' of 5 routes tested. ':'Sal needs fuel to wait for a landing pad. ')+'Tap the fuel gauge just right of the back door.';
}
// Show the time left on the existing reading pause. The reader still
// owns the buttons and decides when they can be used.
function salSays(text,answers){
 tSay(text,answers);
 const doc=window.document,ok=doc.getElementById('cardok');
 if(!READ.open||!ok.disabled)return;
 const timer=READ.tm,end=performance.now()+READ.wait;
 function tick(){
   if(!READ.open||timer!==READ.tm||!ok.disabled)return;
   const left=end-performance.now(),n=Math.max(1,Math.ceil(left/1000));
   if(ok.hidden)doc.getElementById('cardrow').dataset.wait='Tap in '+n+'s';
   else doc.getElementById('cardlab').textContent='OK in '+n+'s';
   if(left>0)setTimeout(tick,Math.max(25,left-(n-1)*1000+5));
 }
 window.requestAnimationFrame(tick);
}
function visitSal(crew,answers){
 const leave=['Leave',()=>{}];
 const back=[['Ask Sal again',ask],leave];
 const reply=text=>()=>salSays('“'+text+'”',back);
 function ask(){
   const a=navigationCourse.state();
   if(navigationCourse.count()!==3)return questions();
   const offer=replay=>offerPart(navigationCourse,roomArt.B6_1||roomArt.cadet_7_front,navigationReport,replay);
   const actions=a.added?(a.choice.how==='draw'?[['Watch again',()=>offer(true)]]:[]):
     [[a.choice?'See my Navigator':'Choose my Navigator',()=>offer(false)]];
   const line=a.choice?navigationReport():'Congratulations! You planned a route, mapped Scout’s trail and packed the tower supplies. Choose a Navigator to guide your ship to Voltara.';
   salSays('Sal says, “'+line+'”',[...actions,['Other questions',questions],leave]);
 }
 function questions(){
   const w=fuelPlan.winner;
   const line=w===null?fuelBrief:'Sal says, “I saved your '+GMQFuel.names[w]+' route. With '+fuelPlan.flights[w].tank+' units left, we can keep flying if the pad is busy!”';
   const cargoLine=s.loaded?'Both starred crates are aboard. The way to Power Bay is clear.':towerBrief;
   salSays(S.done.fuel&&S.done.hop&&!s.loaded?'Sal says, “'+towerBrief+' Tap the trolley on the right.”':line,[
     ['Cargo lift',()=>salSays('“'+cargoLine+'”',[['How much can it carry?',reply(liftBalance)],...back])],
     ['What about Scout?',()=>salSays(S.done.hop?scoutMessage:'“Scout is missing. Tap the flight map left of the back door. Mark each photo so we know where to start looking.”',back)],
     [w===null?'Where do I start?':'Where’s my plan?',reply('Tap the fuel gauge just right of the back door. The five little lights show how many routes you’ve checked.')],
     ['Why test five routes?',reply('The moons are different distances away. Some pumps give more fuel than others. Test each route so we can compare what’s left.')],
     ['What if I run out?',reply('These are practice flights. If you can’t reach the next stop, work out how much more you need. Each route starts with a full tank.')],
     ['About the island',()=>salSays('Sal says, '+crew.question,[...answers.map(([q,a])=>[q,()=>salSays(typeof a==='function'?a():a,back)]),...back])],
     leave
   ]);
 }
 ask();
}
function gaugeFace(){
 const n=GMQFuel.count(fuelPlan),ready=fuelPlan.winner!==null;
 return rect(0,0,100,100,'#19384e',10,'#839cb0',4)+
   rect(9,7,82,60,'#07182b',9,'#4894a1',2)+
   path('M19 47A31 23 0 0 1 81 47','none',ready?ice:'#ffc865',5)+
   many(5,i=>path('M'+(20+15*i)+' '+[43,28,25,28,43][i]+'v6','none',white,3))+
   path('M50 52L'+(23+10*n)+' '+[43,37,32,32,37,43][n],'none','#ff8c74',5)+
   circle(50,52,6,white)+many(5,i=>rect(9+17*i,75,14,12,i<n?ice:'#0b1d33',3))+
   (ready?path('M32 91L45 97L68 87','none',ice,5):rect(23,90,54,5,'#44566e',2));
}
function inspectFuel(){
 const d=fuelPlan,done=d.winner!==null,started=d.active!==null||d.flights.some(f=>f.attempts.length);
 const msg=done?'Fuel Calculation passed! '+fuelReport():
   started?'Sal saved your flights. Which route leaves the most fuel in case the landing pad is busy?':fuelBrief;
 function open(plan){
   const practice=plan!==fuelPlan;
   say('Fuel Calculation');
   let lights=GMQFuel.count(plan);
   fuelView=mountFuel(panel(),plan,roomArt.dockShip,()=>{
     save();
     if(!practice&&(lights!==GMQFuel.count(plan)||plan.winner!==null)){
       lights=GMQFuel.count(plan);
       if(plan.winner!==null){
         creditNavigation();
         lines=[...lines.slice(-3),{text:'Fuel Calculation passed! '+fuelReport()}];drawLog();
       }
       drawStatus();drawFurniture('nav',host.engine.roomEls.ks_nav);
     }
   },{practice,leave:closeLook,count:()=>navigationCourse.count(),pending:()=>S.cards.some(c=>c.task==='fuel'&&c.unseen)});
 }
 const options=[[done?'Look back':started?'Keep testing':'Test routes',()=>open(d),true]];
 if(done){
   const replay=GMQFuel.restore(s.fuelPractice);
   const resume=replay&&replay.winner===null;
   options.push([resume?'Resume practice':'Try a new map',()=>{
     s.fuelPractice=resume?replay:GMQFuel.fresh();save();open(s.fuelPractice);
   }]);
 }
 say(msg,[...options,leave]);
}
