"""The first crew's homemade star projector, in the Old Store. Not released: Marc plays it first.

Marc, 29 December, about the chip under the floor plate: "And then there's just a star chip ? What is that? What do they do with it?"
He approved a projector the first crew made from a colander and a lamp. It takes both star chips. He asked for sockets that match the
chips when examined "without giving the answer away", a pilot's seat where "the child actually fl[ies] the Flying Pan" with the dinner
plate, and a switch, so children can come back and play. Everything is optional: no card, no score, no hint and no maths.

The first chip, either one, fills the room with stars. The second makes them move, and then the pilot's seat flies.
Four of the stars have the shapes on the crew's four mugs. Once Bea has painted the child's mug, their own shape shines there too.
The art is temporary, drawn here from pictures already in the game.
"""

CSS = """
.fixture[data-prop="pan-drift"]{will-change:transform}
.fixture[data-prop="pan-drift"].go{animation:panDrift 90s linear infinite}
@keyframes panDrift{to{transform:translateX(-2000px)}}
@media(prefers-reduced-motion:reduce){.fixture[data-prop="pan-drift"].go{animation-duration:400s}}
#panFlight{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;overflow:hidden;outline:none;touch-action:none;user-select:none;-webkit-user-select:none}
#panFlight::backdrop{background:#050c20}
#panFlight{background:#3c5a86}
#panFlight>*{position:absolute}
#panFlight>.wall,#panFlight>.dim,#panFlight>canvas{left:0;top:0;width:100%;height:100%;pointer-events:none}
#panFlight>.dim{background:radial-gradient(ellipse 75% 70% at 50% 36%,rgba(5,11,36,.7),rgba(3,7,24,.92))}
@media(max-aspect-ratio:1/1){#panFlight>.wall{height:66%}}
#panFlight .plate{left:50%;bottom:max(3vh,env(safe-area-inset-bottom));width:min(46vh,64vw);aspect-ratio:1;transform:translateX(-50%);cursor:grab;outline:none}
#panFlight .plate:focus-visible{filter:drop-shadow(0 0 7px #ffe9a0)}
#panFlight .plate svg{width:100%;height:100%;overflow:visible;display:block}
#panFlight button{right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));min-height:48px;padding:0 20px;border-radius:14px;border:2px solid #ffe298;background:#17375c;color:#fff;font-family:inherit;font-size:18px;font-weight:800}
"""

JS = r"""// The Flying Pan's star projector. Either star chip lights it, and both make the stars move.
const PANGAPS=['gap_a','gap_b'],STARCHIPS=['platechip','ventchip'];
const panChips=()=>s.placed.filter(p=>PANGAPS.includes(p.at)).length;
const panOn=()=>panChips()>0&&!s.panOff;
// The same shapes as the marks on the mugs, cut out of tin. Each one is centred on 37,60.
const dotPath=(x,y,r)=>'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+-2*r+' 0Z';
const panShapes={
 Star:'M37 35L44 50L61 52L49 64L51 81L37 73L22 81L25 64L13 52L30 50Z',
 Stripe:'M6 53H69V67H6Z',
 Moon:'M45 37A22 22 0 1 0 58 72A23 23 0 0 1 45 37Z',
 Dots:[18,37,56].map(x=>dotPath(x,60,6.500)).join(''),
 Rocket:'M36 33L51 55L58 74L37 69L15 74L22 55Z'+dotPath(37,54,6),
 Fish:'M13 56Q29 36 49 52L61 42V72L49 64Q29 79 13 56Z'+dotPath(24,55,3.500),
 Sun:dotPath(37,60,14)+[0,1,2,3,4,5,6,7].map(i=>dotPath(+(37+22*Math.cos(.785*i)).toFixed(1),+(60+22*Math.sin(.785*i)).toFixed(1),3)).join('')
};
const panMarks=()=>['Star','Stripe','Moon','Dots',...(['Rocket','Fish','Sun'].includes(s.mug)?[s.mug]:[])];
const panShape=(mark,x,y,size)=>'<g transform="translate('+x+' '+y+') scale('+size/50+') translate(-37 -60)" fill-rule="evenodd"><path d="'+panShapes[mark]+
 '" fill="none" stroke="#ffd873" stroke-opacity=".12" stroke-width="16" stroke-linejoin="round"/><path d="'+panShapes[mark]+'" fill="none" stroke="#ffd873" stroke-opacity=".2" stroke-width="8" stroke-linejoin="round"/><path d="'+panShapes[mark]+'" fill="#fff8dc"/></g>';
// A brass rim like the chip's own, with the chip's star pressed faintly into the metal behind it.
function panGap(x,y,r,full){
 if(full)return '<image href="'+roomArt.F3_3+'" x="'+(x-r)+'" y="'+(y-r)+'" width="'+2*r+'" height="'+2*r+'"/>';
 const star=[...Array(10)].map((_,i)=>{const a=Math.PI*(i/5-.5),q=r*(i%2?.25:.58);return (i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}).join('')+'Z';
 return circle(x,y,r*.95,'#c98f35','#6b3a18',r*.08)+circle(x,y,r*.86,'none','#f3cf7d',r*.05)+circle(x,y,r*.75,'#22303f','#5f3515',r*.06)+
   '<path d="'+star+'" transform="translate('+r*.03+' '+r*.04+')" fill="none" stroke="#0f1822" stroke-width="'+r*.07+'" stroke-linejoin="round"/>'+
   '<path d="'+star+'" fill="#2b3b4c" stroke="#4d6276" stroke-width="'+r*.045+'" stroke-linejoin="round"/>';
}
function panHoles(rows){
 return rows.map(([y,half,n,r])=>many(n,i=>'<ellipse cx="'+(65+half*(n>1?2*i/(n-1)-1:0)).toFixed(1)+'" cy="'+y+'" rx="'+r+'" ry="'+r*.86+'" fill="'+(panOn()?'#fff0b0':'#2c3b49')+'"/>')).join('');
}
function panArt(){
 const n=panChips(),on=panOn();
 return '<svg width="100" height="100" viewBox="0 0 130 150" preserveAspectRatio="none" style="overflow:visible">'+
   '<defs><linearGradient id="panTin" x1="0" x2="1"><stop stop-color="#7f909d"/><stop offset=".3" stop-color="#dbe4ea"/><stop offset=".62" stop-color="#aebcc7"/><stop offset="1" stop-color="#6b7c8b"/></linearGradient></defs>'+
   // Handles, foot and bowl, upside down.
   '<path d="M17 63H4Q0 63 0 67Q0 72 5 72H17M113 63H126Q130 63 130 67Q130 72 125 72H113" fill="none" stroke="#26364b" stroke-width="7"/><path d="M17 63H4Q0 63 0 67Q0 72 5 72H17M113 63H126Q130 63 130 67Q130 72 125 72H113" fill="none" stroke="#a9b8c4" stroke-width="3.500"/>'+
   '<path d="M46 9L49 2H81L84 9Z" fill="#94a4b1" stroke="#26364b" stroke-width="2.500" stroke-linejoin="round"/>'+
   '<path d="M14 66C15 26 36 7 65 7S115 26 116 66Z" fill="url(#panTin)" stroke="#26364b" stroke-width="3"/>'+
   panHoles([[17,17,4,2.700],[28,30,6,3],[40,38,7,3.200],[52,43,8,3.300]])+
   '<path d="M11 62H119V71H11Z" fill="#c4d0d9" stroke="#26364b" stroke-width="2.500" stroke-linejoin="round"/>'+
   '<path d="M30 71H100V80H30Z" fill="'+(on?'#ffe07a':'#4a5866')+'" stroke="#26364b" stroke-width="2.500"/>'+
   // An old wooden box holds the lamp.
   '<path d="M8 80H122V146H8Z" fill="#a8713d" stroke="#3f2917" stroke-width="3" stroke-linejoin="round"/><path d="M10 82H120V88H10Z" fill="#c78f55"/><path d="M9 124H121" stroke="#6f4522" stroke-width="2"/><path d="M16 93q18 4 34 0M84 139q16-4 32 0M14 131q12 4 26 1" stroke="#875529" stroke-width="1.500" fill="none"/>'+
   many(4,i=>circle(i%2?116:14,i>1?140:94,1.800,'#4b3a2c','none'))+
   panGap(39,107,17,n>0)+panGap(91,107,17,n>1)+
   '<path d="M58 131H72V141H58Z" fill="#26364b" stroke="#141f2c" stroke-width="1.500"/>'+circle(on?68.500:61.500,136,3.600,on?'#7ff0c0':'#d5dde3','#141f2c',1)+'</svg>';
}
// It is plugged into the black cable, which goes behind the chest.
function panCord(){
 const line=d=>['#12181f:11','#39434f:6'].map(x=>{const [c,w]=x.split(':');return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'}).join('');
 return '<svg width="100" height="100" viewBox="640 460 240 260" preserveAspectRatio="none" style="overflow:visible">'+line('M735 530C756 546 706 572 618 488')+line('M786 556C768 584 830 604 806 652')+'</svg>';
}
const panSky=[];
for(let i=0,a=7;i<150;i++){const next=()=>(a=(a*16807)%2147483647)/2147483647;next();panSky.push([Math.round(next()*2000),Math.round(next()*1125),+(1.800+next()*next()*6).toFixed(1),+(.55+next()*.45).toFixed(2)])}
function panStars(place,roomNode){
 // The room goes dark around the lamp. The stars fall on the walls, the floor and everybody in it.
 place('pan-dark',0,0,2000,1125,1100,'<defs><radialGradient id="panGlow" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(37.750 58) scale(24 40)"><stop stop-color="#ffdf8a" stop-opacity=".42"/><stop offset=".16" stop-color="#d9b56a" stop-opacity=".26"/><stop offset=".42" stop-color="#1b2145" stop-opacity=".56"/><stop offset="1" stop-color="#050b22" stop-opacity=".76"/></radialGradient></defs><rect width="100" height="100" fill="url(#panGlow)"/>');
 const dot=([x,y,r,o])=>(r>5?'<circle cx="'+x+'" cy="'+y+'" r="'+r*2.200+'" fill="#ffe9a0" opacity=".16"/>':'')+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff3c9" opacity="'+o+'"/>';
 const one=panSky.map(dot).join('');
 place('pan-drift',0,0,4000,1125,1101,'<svg width="100" height="100" viewBox="0 0 4000 1125" preserveAspectRatio="none">'+one+'<g transform="translate(2000 0)">'+one+'</g></svg>');
 const drift=roomNode.querySelector('[data-prop="pan-drift"]');
 // The room is drawn again often. The stars carry on from where they were.
 if(panChips()>1){drift.classList.add('go');drift.style.animationDelay=-(performance.now()/1000%90)+'s'}
 const at={Star:[372,430],Stripe:[762,300],Moon:[1548,300],Dots:[1330,690]},mine=[470,790];
 place('pan-marks',0,0,2000,1125,1102,'<svg width="100" height="100" viewBox="0 0 2000 1125" preserveAspectRatio="none">'+
   panMarks().map(mark=>panShape(mark,...(at[mark]||mine),78)).join('')+'</svg>');
}
const widen=()=>{$('actions').firstChild.firstChild.style.width='min(74vw,300px)'};
function panFront(){
 say('There are two round gaps in the wooden box.',[leave]);
 const n=panChips();
 picture('<path d="M0 0H100V24H0Z" fill="#c4d0d9" stroke="#26364b" stroke-width="1.500"/>'+many(9,i=>'<circle cx="'+(6+i*11)+'" cy="9" r="3.400" fill="'+(panOn()?'#fff0b0':'#2c3b49')+'"/>')+
   '<path d="M0 24H100V100H0Z" fill="#a8713d"/><path d="M0 24H100V29H0Z" fill="#c78f55"/><path d="M0 91H100" stroke="#6f4522" stroke-width="1.500"/><path d="M4 36q18 4 36 0M60 86q16-3 34 0M6 84q14 3 26 0" stroke="#875529" stroke-width="1" fill="none"/>'+
   panGap(27,60,21,n>0)+panGap(73,60,21,n>1));
 widen();
}
function panLook(){
 const mine=panMarks()[4];
 say('Some of the stars have shapes: a star, a stripe, a moon and three dots.'+(mine?' Someone has added your '+mine.toLowerCase()+'!':''),[leave]);
 const at=mine?[[21,25],[78,25],[21,74],[78,74],[50,50]]:[[26,28],[74,28],[26,72],[74,72]];
 picture(rect(0,0,100,100,'#0a1633',6,'none')+panSky.slice(0,46).map(([x,y,r,o])=>'<circle cx="'+x/20+'" cy="'+y/11.250+'" r="'+r/7+'" fill="#fff3c9" opacity="'+o*.8+'"/>').join('')+panMarks().map((mark,i)=>panShape(mark,...at[i],mine?23:27)).join(''));
 widen();
}
function panSwitch(on){
 if(!panChips())return tryObject({id:'projector'},'','Click. Nothing happens.');
 s.panOff=!on;save();refresh();beep(on?620:330,.12);
}
function panOptions(){
 const again=text=>()=>tryObject({id:'projector'},'',text),look={'Look closer':()=>present(panFront)};
 if(!panChips())return ['Someone put a kitchen colander upside down on this old lamp. It looks like a helmet full of holes!',{...look,'Switch it on':()=>panSwitch(true),Take:again('The box is too big for your bag.')}];
 if(!panOn())return ['The colander sits on the old lamp. The light is off.',{'Switch it on':()=>panSwitch(true),...look}];
 return ['Light shines through all the little holes.',{'Look at the stars':()=>present(panLook),...look,'Switch it off':()=>panSwitch(false)}];
}
function panUse(k){
 if(STARCHIPS.includes(k)){
   const gap=PANGAPS[panChips()],fit=gap&&world.propose(k,gap,'put','in');
   if(!fit?.commit?.())return say(CANT);
   s.panOff=false;save();refresh();chime();
   return say(panChips()>1?'Click! The stars begin to move!':'Click! It fits. Stars shine all over the room!');
 }
 return say(k==='badge'?'The wings on the badge stick out too far. You keep the badge.':CANT+' You keep '+the(k)+'.');
}
// The pilot's seat. Turning the plate turns the sky, as long as the child likes.
function flyPan(){
 const page=window.document,box=page.createElement('dialog'),calm=noMotion();
 box.id='panFlight';box.setAttribute('aria-label','The Flying Pan');
 const glove=side=>'<g transform="translate(50 50) scale('+side+' 1) translate(-50 -50)"><g fill="#ef7f43" stroke="#26364b" stroke-width="1.300" stroke-linejoin="round"><path d="M99 36Q108 37 108 50T99 65Z" fill="#f4f1ea"/><path d="M101 35Q93 30 86 35L80 31Q76 28 74 31Q73 34 77 37L88 45L101 45Z"/>'+many(4,i=>'<rect x="'+(84+Math.abs(i-1.3)*1.2)+'" y="'+(38+i*6.6)+'" width="'+(17-Math.abs(i-1.3)*1.2)+'" height="7" rx="3.500"/>')+'</g><path d="M104 41V59" stroke="#c9c4ba" stroke-width="1.300"/></g>';
 box.innerHTML='<svg class="wall" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><rect x="-1000" y="-1000" width="3000" height="3000" fill="#8496a3"/><path d="M-1000 520H2000V2000H-1000Z" fill="#3c5a86"/>'+
   '<rect x="318" y="86" width="364" height="252" fill="#fff7e2" stroke="#4a3a3c" stroke-width="4"/><svg x="332" y="100" width="336" height="224" viewBox="886 119 142 116" preserveAspectRatio="xMidYMid slice"><image href="'+roomArt.F1+'" width="2000" height="1125"/></svg>'+
   '<image href="'+roomArt.G6_5+'" x="110" y="34" width="780" height="560" preserveAspectRatio="none"/></svg><div class="dim"></div>'+
   '<canvas aria-hidden="true"></canvas><div class="plate" tabindex="0" role="slider" aria-label="Dinner plate steering wheel" aria-valuemin="-120" aria-valuemax="120" aria-valuenow="0"><svg viewBox="0 0 100 100"><g><image href="'+roomArt.A3_3+'" width="100" height="100"/>'+glove(-1)+glove(1)+'</g></svg></div><button type="button">Get up</button>';
 page.body.append(box);
 const canvas=box.querySelector('canvas'),ctx=canvas.getContext('2d'),plate=box.querySelector('.plate'),turner=plate.querySelector('g');
 const R=7,LIMIT=120,rand=()=>Math.random()*2*R-R;
 const tint=['#fff3c9','#fff3c9','#ffffff','#ffe08a','#cfe6ff','#ffd3c2'];
 const sky=Array.from({length:950},(_,i)=>({x:rand(),y:rand()*.6,z:rand(),r:.017+Math.random()**3*.04,c:tint[i%6]}));
 // The shapes hang in the sky too, so a child can steer towards one.
 const shapes=panMarks(),marks=[...shapes,...shapes].map((mark,i,all)=>{const a=i/all.length*Math.PI*2+.3,q=i%2?5.600:3.400;return {path:new Path2D(panShapes[mark]),x:q*Math.sin(a),y:[-.250,.350,-.600,.100,-.450][i%5],z:q*Math.cos(a)}});
 let wheel=0,want=0,grip=null,keys=0,heading=0,cx=0,cz=0,last=0,born=0,raf=0,W=0,H=0,touched=false;
 const size=()=>{const d=Math.min(2,window.devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0)};
 const wrap=v=>((v+R)%(2*R)+2*R)%(2*R)-R;
 function frame(now){
   raf=requestAnimationFrame(frame);
   if(!born){born=last=now;size()}
   const dt=Math.min(.05,(now-last)/1000);last=now;
   // The gloves turn the plate a little at first, so the child sees what it does.
   const age=(now-born)/1000;
   if(keys)want=Math.max(-LIMIT,Math.min(LIMIT,want+keys*170*dt));
   else if(!grip)want=!touched&&age>.6&&age<3.200?30*Math.sin((age-.6)/2.600*Math.PI*2):want*Math.exp(-2.200*dt);
   wheel+=(want-wheel)*Math.min(1,dt*14);
   heading+=wheel/LIMIT*(calm?.35:1.150)*dt;
   const speed=calm?.3:1.250;
   cx=wrap(cx+Math.sin(heading)*speed*dt);cz=wrap(cz+Math.cos(heading)*speed*dt);
   turner.setAttribute('transform','rotate('+wheel.toFixed(1)+' 50 50)');
   plate.setAttribute('aria-valuenow',Math.round(wheel));
   ctx.clearRect(0,0,W,H);ctx.save();
   ctx.translate(W/2,H*.36);if(!calm)ctx.rotate(-wheel/LIMIT*.42);
   const f=Math.max(W,H)*.62,sin=Math.sin(heading),cos=Math.cos(heading);
   const seen=p=>{const x=wrap(p.x-cx),z=wrap(p.z-cz),far=Math.hypot(x,z);const d=x*sin+z*cos;return d>.14&&far<R?{x:(x*cos-z*sin)/d*f,y:p.y/d*f,d,a:Math.min(1,(R-far)/2.200)*Math.min(1,(d-.14)*4)}:null};
   ctx.lineCap='round';
   for(const p of sky){
     const q=seen(p);if(!q)continue;
     // Near stars leave a short streak, pointing back to where they came from.
     const wide=Math.min(13,Math.max(1.200,p.r/q.d*f*.55)),back=q.d/(q.d+(calm?.02:.13)),bend=calm?0:wheel/LIMIT*f*.055;
     ctx.strokeStyle=p.c;
     if(wide>3.500){ctx.globalAlpha=q.a*.18;ctx.lineWidth=wide*2.600;ctx.beginPath();ctx.moveTo(q.x*back+bend,q.y*back);ctx.lineTo(q.x,q.y);ctx.stroke()}
     ctx.globalAlpha=q.a*.5;ctx.lineWidth=wide*.7;ctx.beginPath();ctx.moveTo(q.x*back+bend,q.y*back);ctx.lineTo(q.x,q.y);ctx.stroke();
     ctx.globalAlpha=q.a;ctx.lineWidth=wide;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.x+.01,q.y);ctx.stroke();
   }
   for(const m of marks){const q=seen(m);if(!q)continue;const k=Math.min(3.200,.62/q.d*f/50);q.a*=Math.min(1,Math.max(0,(q.d-.45)*3));if(q.a<.02)continue;
     ctx.save();ctx.globalAlpha=q.a;ctx.translate(q.x,q.y);if(!calm)ctx.rotate(wheel/LIMIT*.42);ctx.scale(k,k);ctx.translate(-37,-60);
     ctx.lineJoin='round';for(const [w,o] of [[20,.1],[11,.18]]){ctx.lineWidth=w;ctx.strokeStyle='rgba(255,216,115,'+o+')';ctx.stroke(m.path)}ctx.fillStyle='#fff8dc';ctx.fill(m.path,'evenodd');ctx.restore()}
   ctx.restore();
 }
 // On the plate, a finger turns it round its middle. Anywhere else, sliding left or right turns it too.
 const angle=ev=>{const r=plate.getBoundingClientRect();return Math.atan2(ev.clientY-r.y-r.height/2,ev.clientX-r.x-r.width/2)*57.300};
 box.addEventListener('pointerdown',ev=>{
   if(ev.target.closest('button')||grip)return;
   ev.preventDefault();touched=true;
   grip={id:ev.pointerId,round:plate.contains(ev.target),a:angle(ev),x:ev.clientX,from:wheel};want=wheel;
   try{box.setPointerCapture(ev.pointerId)}catch{}
 });
 box.addEventListener('pointermove',ev=>{
   if(grip?.id!==ev.pointerId)return;
   if(grip.round){const a=angle(ev);let by=a-grip.a;by-=Math.round(by/360)*360;grip.a=a;grip.from+=by}
   else{grip.from+=(ev.clientX-grip.x)/Math.min(W,900)*330;grip.x=ev.clientX}
   grip.from=Math.max(-LIMIT,Math.min(LIMIT,grip.from));want=grip.from;
 });
 for(const name of ['pointerup','pointercancel'])box.addEventListener(name,ev=>{if(grip?.id===ev.pointerId)grip=null});
 box.addEventListener('keydown',ev=>{ev.stopPropagation();const way={ArrowLeft:-1,ArrowRight:1}[ev.key];if(way){ev.preventDefault();keys=way;touched=true}});
 box.addEventListener('keyup',ev=>{if({ArrowLeft:-1,ArrowRight:1}[ev.key]===keys)keys=0});
 window.addEventListener('resize',size);
 box.addEventListener('close',()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',size);box.remove()},{once:true});
 box.querySelector('button').onclick=()=>box.close();
 box.tabIndex=-1;box.showModal();box.focus({preventScroll:true});
 raf=requestAnimationFrame(frame);
}
"""


def apply(html: str) -> str:
    def patch(old, new):
        nonlocal html
        assert html.count(old) == 1, (html.count(old), old[:90])
        html = html.replace(old, new)

    patch(".fixture[data-prop=sample] .jarWait circle{animation:jarWait 2.4s infinite}", CSS.strip() + "\n.fixture[data-prop=sample] .jarWait circle{animation:jarWait 2.4s infinite}")
    patch("function tryFindCommand(text){", JS + "function tryFindCommand(text){")

    # Both chips are the same thing: painted the same, and able to leave the Bag for a gap.
    patch("...(item==='fuse'?{movable:true,picture:item}:{})});", "...(['fuse','platechip'].includes(item)?{movable:true,picture:item}:{})});")
    patch(" spec.rooms.power.spots.push({id:'fusebox',name:'fuse box',text:'A fuse box.',",
          " for(const id of ['gap_a','gap_b'])spec.rooms.store.spots.push({id,name:'round gap',text:'A round gap.',box:[1,1,25,25],stand:[300,420],surface:{how:'in'}});\n"
          " spec.rooms.power.spots.push({id:'fusebox',name:'fuse box',text:'A fuse box.',")
    patch("   spec.rooms.dock.spots.push({id,name,item,label:labels[item],empty:'Empty.',\n     text:name,",
          "   spec.rooms.dock.spots.push({id,name,item,label:labels[item],empty:'Empty.',...(item==='ventchip'?{movable:true,picture:item}:{}),\n     text:name,")
    patch("ventchip:'F3_3',magnet:'A2_1'", "ventchip:'F3_3',platechip:'F3_3',magnet:'A2_1'")
    patch("'A little star to remember the vent you opened at the dock.'", "'A blue chip with a gold star on it. It was behind the vent at the dock.'")

    # The lamp stands by the cable in the Old Store.
    patch(" plate:['power','floor plate',['plate','tile','loose plate'],[1480,640,272,172],[1436,640],()=>!!s.fuse]\n",
          " plate:['power','floor plate',['plate','tile','loose plate'],[1480,640,272,172],[1436,640],()=>!!s.fuse],\n"
          " projector:['store','old lamp',['lamp','light','colander','projector','star projector','box'],[690,600,130,150],[890,728]]\n")
    patch("'ks_nav','ks_engine','ks_weapons'].includes(rid)", "'ks_nav','ks_engine','ks_weapons','ks_store'].includes(rid)")
    patch("   power:s.taken.platechip?[[1489,648,1760,818]]:[],\n", "   power:s.taken.platechip?[[1489,648,1760,818]]:[],store:[[694,704,816,748]],\n")
    patch("plate:looseTile};\n", "plate:looseTile,projector:panArt};\n if(id==='store')place('pan-cord',640,460,240,260,3,panCord());\n")
    patch("(wall||rid==='engine'||rid==='weapons'||key==='bolt'||key==='plate'?'':floorShadow)+paint[key]());\n }\n",
          "(wall||rid==='engine'||rid==='weapons'||key==='bolt'||key==='plate'?'':floorShadow)+paint[key]());\n }\n if(id==='store'&&panOn())panStars(place,roomNode);\n")
    patch("function drawFinds(id,place){", "function drawFinds(id,place,roomNode){")
    patch(" drawFinds(id,place);", " drawFinds(id,place,host);")
    patch(" case 'plate':return s.taken.platechip?['Only dust is left under the plate.',{}]:",
          " case 'projector':return panOptions();\n case 'plate':return s.taken.platechip?['A thick black cable runs under the floor. There’s a round mark in the dust beside it.',{}]:")
    patch("function useOnFind(k,id){\n", "function useOnFind(k,id){\n if(id==='projector')return panUse(k);\n")
    patch("wrench:['plate','dockvent','robot'],", "platechip:['projector'],ventchip:['projector'],wrench:['plate','dockvent','robot'],")
    patch("say(s.curtain?'A thick cable curls up beside the chairs.':'A thick cable curls up beside the curtain.')",
          "say('A thick black cable comes out from behind the chest. It’s plugged into the old lamp.')")
    patch("   if(s.curtain)return say('You sit in the pilot’s seat and hold the plate like a steering wheel. From here, you can see Earth.');",
          "   if(s.curtain&&panOn())return panChips()>1?flyPan():say('You sit in the pilot’s seat and turn the plate. The stars stay still.');\n"
          "   if(s.curtain)return say('You sit in the pilot’s seat and hold the plate like a steering wheel. From here, you can see Earth.');")

    # The same black cable runs under the floor in Power Bay, where the chip was.
    patch(" tSay('You lift the plate. A gold star shines through the dust! You put the star chip in your bag.');",
          " tSay('You lift the plate. A gold star shines beside a thick black cable! You put the star chip in your bag.');")
    patch("'You lift the corner with the wrench. You brush off a star chip and put it in your bag.'",
          "'You lift the corner with the wrench. A star chip lies beside a thick black cable! You put the chip in your bag.'")
    patch("""   '<g fill="#7f97a8" opacity=".8"><ellipse cx="1622" cy="752" rx="26" ry="6"/>""",
          """   '<g fill="none" stroke-linecap="round"><path d="M1512 690C1560 676 1580 722 1622 716S1676 742 1712 786" stroke="#0a0f15" stroke-width="15"/><path d="M1512 690C1560 676 1580 722 1622 716S1676 742 1712 786" stroke="#5a6673" stroke-width="8"/></g>'+
   '<g fill="#7f97a8" opacity=".8"><ellipse cx="1622" cy="752" rx="26" ry="6"/>""")
    return html
