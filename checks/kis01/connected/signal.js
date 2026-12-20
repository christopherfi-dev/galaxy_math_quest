// The flight map belongs to Navigation. The old crew photograph, drawer
// and Sal's cooling route are independent stories and remain available.
let signalView;
const signalLog=s.signalLog=GMQSignal.restore(s.signalLog)||GMQSignal.fresh();
function signalFace(){
 const d=signalLog,stops=[d.home,...d.stops];
 const pos=([x,y])=>[11+7.8*x,78-6.8*y];
 const [x,y]=pos(GMQSignal.here(d));
 return rect(0,0,100,100,'#577693',6,'#95cbea',3)+rect(5,8,90,78,'#0a203d',3)+
   many(6,i=>path('M'+(11+i*15.6)+' 10V78M11 '+(10+i*13.6)+'H89','none','#315573',.8))+
   path('M'+stops.map(p=>pos(p).join(' ')).join('L'),'none',ice,2)+
   (GMQSignal.day(d)?circle(x,y,6,'none',ice,2)+circle(x,y,2,sun,'none'):
    at(x,y,1,path('M0 -14L2 -4L8 0L2 4L0 14L-2 4L-8 0L-2 -4Z',sun,white,1)))+
   (!d.opened?rect(65,16,23,32,sun,4)+circle(77,32,7,ink,white,2)+circle(78,30,2,ice,'none'):'')+
   rect(42,90,16,5,d.received?ice:sun,2);
}
function inspectSignal(){
 const d=signalLog,done=!GMQSignal.day(d);
 say(done?'A gold star shines on the flight map.':d.opened?'Jo’s flight log is still open.':'A beep. Then silence. There’s a picture of a camera on the flight map.',[
   [done?'Look back':d.opened?'Keep tracing':'Look closer',()=>{
     say('One last beep');
     signalView=mountSignal(panel(),d,()=>{
       save();drawFurniture('nav',host.engine.roomEls.ks_nav);
     });
   },true],leave]);
}
function askBeaAboutSignal(){
 const d=signalLog;
 const line=d.blue?'“Two stars? All that time I was looking at the big one!”':
   d.received?'“A photo! I wonder what else is in that picture.”':
   !GMQSignal.day(d)?'“You found the star! Can the dish pick up my camera?”':
   '“I spilled my juice on the map. Jo still has the flight log in Navigation Bay.”';
 say(line,[['Back',bea],leave]);
}
