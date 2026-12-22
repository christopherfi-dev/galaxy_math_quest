// The Survey Room screen shows a practice trip. No real craft is launched.
let starView;
const trip=s.starTrip=GMQRoutes.restore(s.starTrip)||GMQRoutes.fresh();
function starFace(){
 const lit=trip.log.length;
 return rect(0,0,100,100,'#294865',9,'#a6c3d5',3)+rect(6,7,88,73,'#081933',5)+
   many(13,i=>circle(11+17*i%79,13+29*i%57,1,'#a4c3e0','none'))+
   path('M10 51L36 28L64 52L87 27','none',lit===3?ice:'#83a3ce',2)+
   at(36,28,.34,routeSky().star(5))+at(64,52,.31,routeSky().star(10))+
   '<image href="'+roomArt.dockShip+'" x="'+(lit===3?66:3)+'" y="'+(lit===3?16:44)+'" width="29" height="15"/>'+
   many(3,i=>rect(17+i*24,86,18,7,i<lit?ice:'#0d2039',3));
}
// A cadet who already earned this card can fly a separate practice trip.
// Retain the first log, including any unfinished optional total.
if(s.starPractice&&!GMQRoutes.restore(s.starPractice))delete s.starPractice;
function inspectStars(){
 const done=!!S.done.starmap;
 const practice=s.starPractice;
 const continuing=done&&practice&&practice.log.length<3;
 const started=!done&&(trip.tries.length||trip.answers[0][0]);
 const open=(d,extra)=>{
   say('Star Map');
   starView=mountStarMap($('actions'),d,roomArt.dockShip,()=>{
     save();
     if(!extra&&d.log.length===3&&!S.done.starmap)creditEngine();
     drawFurniture('survey',host.engine.roomEls.ks_survey);
   },extra||done?undefined:()=>engineCourse.count());
 };
 const launch=()=>{
   if(!done)return open(trip,false);
   if(!continuing){s.starPractice=GMQRoutes.fresh();save()}
   open(s.starPractice,true);
 };
 const label=done?(continuing?'Continue practice':'Fly again'):(started?'Keep flying':'Try a flight');
 const options=[[label,launch,true]];
 if(done){
   if(trip.log.length===3)options.push([trip.phase==='home'?'See my flight log':'See my landing',()=>open(trip,false)]);
   if(practice?.log.length===3)options.push(['See practice results',()=>open(practice,true)]);
 }
 const idea=s.pipIdea==='sum'?'You do the sums. I’ll watch the gauge.':s.pipIdea==='gauge'?'You watch the gauge. Predict the heat first.':'Each star adds heat to the engine.';
 const message=continuing?'Pip calls on the radio. “I saved your practice flight. Let’s pick up where we left off.”':
   done?'Pip calls on the radio. “'+idea+' Want to fly again? The limit is 40 heat points.”':
   'Pip calls on the radio. “'+idea+' Let’s test the cooling pipes on three practice flights. Stay at 40 heat points or less.”';
 say(message,[...options,['Talk to Pip',()=>{
   // Leave the paper-story button wrapper idle while Pip uses the reading card.
   idle();pipFlight(()=>present(launch),true);
 }],leave]);
}
