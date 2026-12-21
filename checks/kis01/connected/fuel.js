// A practice plan cannot spend real fuel or launch the real ship.
let fuelView;
const fuelPlan=s.fuelPlan=GMQFuel.restore(s.fuelPlan)||GMQFuel.fresh();
function gaugeFace(){
 const n=GMQFuel.count(fuelPlan),ready=fuelPlan.winner!==null;
 return rect(0,0,100,100,'#19384e',10,'#839cb0',4)+
   rect(9,7,82,60,'#07182b',9,'#4894a1',2)+
   path('M19 47A31 23 0 0 1 81 47','none',ready?ice:'#ffc865',5)+
   many(5,i=>path('M'+(20+15*i)+' '+[43,28,25,28,43][i]+'v6','none',white,3))+
   path('M50 52L'+(23+10*n)+' '+[43,37,32,32,37,43][n],'none','#ff8c74',5)+
   circle(50,52,6,white)+many(5,i=>rect(9+17*i,75,14,12,i<n?ice:'#0b1d33',3))+
   rect(23,90,54,5,ready?ice:'#44566e',2);
}
function inspectFuel(){
 const d=fuelPlan,w=d.winner,started=d.active!==null||d.flights.some(f=>f.attempts.length);
 const msg=w!==null?'You picked the '+GMQFuel.names[w]+' route. You had '+d.flights[w].tank+' units of fuel left on your practice flight.':
   started?'Your practice flights are saved. Which route leaves the most fuel at Voltara?':
   'Let’s practise flying to Voltara. You might need to fly a little farther. Which route leaves the most fuel when you land?';
 say(msg,[[w!==null?'Look back':started?'Keep testing':'Test routes',()=>{
   say('Fuel Calculation');
   fuelView=mountFuel(panel(),d,roomArt.dockShip,()=>{
     save();
     drawFurniture('nav',host.engine.roomEls.ks_nav);
   });
 },true],leave]);
}
