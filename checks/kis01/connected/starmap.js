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
function inspectStars(){
 const done=trip.log.length===3;
 const started=trip.tries.length||trip.answers[0][0];
 say(done?'All three lights are on! Star Map counts as one Engine task. '+engineReport():
   'Stars heat up your engine. Pack just enough water to keep it cool. Land with no drops left to light a lamp. All three practice flights count as one Engine task.',[
   [done?(trip.phase==='home'?'See my flight log':'See my landing'):started?'Keep flying':'Try a flight',()=>{
     say('Star Map');
     starView=mountStarMap($('actions'),trip,roomArt.dockShip,()=>{
       save();
       if(trip.log.length===3&&!S.done.starmap)creditEngine();
       drawFurniture('survey',host.engine.roomEls.ks_survey);
     },()=>engineCourse.count());
   },true],leave]);
}
