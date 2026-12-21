// The flight map belongs to Navigation. The old crew photograph, drawer
// and Sal's cooling route are independent stories and remain available.
let signalView;
const signalLog=s.signalLog=GMQSignal.restore(s.signalLog)||GMQSignal.fresh();
function signalFace(){
 const d=signalLog,stops=d.stops.length?d.stops:[[5,5]];
 const pos=([x,y])=>[11+7.8*x,78-6.8*y];
 const [x,y]=pos(stops.at(-1));
 return rect(0,0,100,100,'#577693',6,'#95cbea',3)+rect(5,8,90,78,'#0a203d',3)+
   many(6,i=>path('M'+(11+i*15.6)+' 10V78M11 '+(10+i*13.6)+'H89','none','#315573',.8))+
   path('M'+stops.map(p=>pos(p).join(' ')).join('L'),'none',ice,2)+
   (GMQSignal.remaining(d)?circle(x,y,6,'none',ice,2)+circle(x,y,2,sun,'none'):
    at(x,y,1,path('M0 -14L2 -4L8 0L2 4L0 14L-2 4L-8 0L-2 -4Z',sun,white,1)))+
   (!d.opened?rect(65,16,23,32,sun,4)+circle(77,32,7,ink,white,2)+circle(78,30,2,ice,'none'):'')+
   rect(42,90,16,5,GMQSignal.remaining(d)?sun:ice,2);
}
function inspectSignal(){
 const d=signalLog,done=!GMQSignal.remaining(d);
 say(!d.opened?'Our little drone Scout is missing. Its last photo is here on the flight map.':
   done?'The star marks where Scout took the last photo. We haven’t heard from Scout since.':
   (d.stops.length?'Your marks are still on Scout’s map. ':'Scout’s map is ready. ')+'Where did Scout take the last photo?',[
   [!d.opened?'Look closer':done?'Look back':'Keep tracing',()=>{
     say('Scout’s last photo');
     signalView=mountSignal(panel(),d,()=>{
       save();drawFurniture('nav',host.engine.roomEls.ks_nav);
     });
   },true],leave]);
}
function askBeaAboutSignal(){
 const d=signalLog;
 const line=GMQSignal.remaining(d)?
   '“Our little drone Scout sent us a photo every month. You can see the last one on the flight map in Navigation Bay. I keep hoping another one will come.”':
   '“Thanks for marking that star. I’ll keep listening for Scout.”';
 say(line,[['Back',bea],leave]);
}
