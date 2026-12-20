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
   rect(42,90,16,5,d.observed?ice:sun,2);
}
function inspectSignal(){
 const d=signalLog,done=!GMQSignal.day(d);
 say(!d.opened?'Our drone is back at KIS. Its last photo shows an alien ship.':done?'Scout’s star shines on the flight map.':'Scout’s flight log is still open.',[
   [!d.opened?'Look closer':done?'Look back':'Keep tracing',()=>{
     say('Scout’s last photo');
     signalView=mountSignal(panel(),d,()=>{
       save();drawFurniture('nav',host.engine.roomEls.ks_nav);
     });
   },true],leave]);
}
function askBeaAboutSignal(){
 const d=signalLog;
 const line=d.pilot?'“They took a photo of Scout? I wonder what they call us!”':
   d.observed?'“A flash in the window? Try looking closer.”':
   !GMQSignal.day(d)?'“You found the star! Can you see the ship through the telescope?”':
   '“I look for Scout’s picture every month. Have you seen the one in Navigation Bay?”';
 say(line,[['Back',bea],leave]);
}
