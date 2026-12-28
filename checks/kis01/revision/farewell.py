"""Leaving and coming home. The finished ship, the goodbye, the take-off, and Jo at the end.

Marc, 28 December: "Ok. One at a time. Do the first one". He had read the four new lines and seen pictures of the empty goodbye.
1. When the fifth part is on, Jo taps the ship twice and says it is ready.
2. Pip is in Launch Bay before the first flight. It is the first ship he ever fixed.
3. The ship leaves along the runway while the crew wave from the window. It is the child's own ship, out in space as well (flight.py).
4. When the cadet comes home, Jo is there.
"""

GUEST = r"""// Someone is in Launch Bay when it matters. Pip comes before the first flight, and Jo is there when the cadet comes home.
let joWaits=!!S.kisDocked;
const goodbyeShip='“That’s the first ship I ever fixed. Look after her!”',homeAgain='“You came back safe!”';
const launchGuest=()=>s.room!=='launch'?null:joWaits?'jo':!S.launched&&batShip()?'pip':null;
const pipHere=()=>mouth()==='engine'||launchGuest()==='pip';
Object.defineProperty(cast,'launch',{get:()=>({
  pip:{name:'Pip',look:cast.engine.look,x:512,question:goodbyeShip,answers:[]},
  jo:{name:'Jo',look:cast.engine.look,x:512,question:homeAgain,answers:knockBack()}
 })[launchGuest()]});
// The crew's two taps are an old habit by now, or something new to ask about.
function knockBack(){
 return s.knowsKnock?[['Knock twice','Tap, tap. Jo smiles and taps twice, too.']]:
   [['Why two taps?',()=>{s.knowsKnock=true;save();return '“My pilot did that for me. It means ‘Come back safe.’”'}]];
}
function welcomeHome(){
 tSay('Jo taps twice. '+homeAgain,[...knockBack().map(([q,a])=>[q,()=>tSay(typeof a==='function'?a():a)]),['Leave',()=>{}]]);
}
"""

READY = r"""// The fifth part finishes the ship. Jo has seen every repair, so she is the one who says so.
const shipReady=()=>'“All five parts! '+(S.ship?S.ship.replace(/[.!?]+$/,''):'Your ship')+' is ready to fly.”';
const uncheered=()=>!s.cheered&&!S.launched&&!!batShip();
const stepBack=()=>uncheered()?['Leave',finishedShip]:leave;
function finishedShip(){
 s.cheered=true;save();drawStatus();
 say('Jo taps your ship twice. '+shipReady(),[['Go to Launch Bay',()=>{travelling=true;setTimeout(()=>visitLaunch('console'),60)},true],leave]);
 const scene=document.createElement('div');
 scene.className='kis-test kis-ready';
 // The Dock itself, seen closer. Everything keeps the size it has in the room.
 let ship='';
 drawCradle((key,x,y,w,h,z,art)=>{ship+='<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 100 100" preserveAspectRatio="none" overflow="visible">'+art+'</svg>'},...layout.dock.calib);
 scene.innerHTML='<div class="kis-test-stage" aria-hidden="true"><svg viewBox="800 430 1000 500" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">'+
   '<image href="'+roomArt.F1+'" width="2000" height="1125"/>'+ship+
   '<ellipse cx="985" cy="908" rx="62" ry="9" fill="#061629" opacity=".5"/>'+stamp('B5_4',900,500,170,410)+
   [0,1].map(i=>'<g class="readyTap" style="animation-delay:'+(.5+i*.42)+'s"><circle cx="1096" cy="702" r="30"/><circle cx="1096" cy="702" r="54"/></g>').join('')+
   '</svg></div><strong>5 of 5 parts added</strong>';
 panel().prepend(scene);
 for(const at of [500,920])setTimeout(()=>beep(190,.07,'triangle'),at);
}
"""

TAKEOFF = r"""// The runway beyond the Launch Bay window, seen from outside. The wall and its window are Marc's own Launch Bay painting.
// The crew wave from inside. Every size here comes from the Dock: the ship is a little under twice as long as Jo is tall.
function takeOff(done){
 const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const doc=window.document,ink='#1d2c44',many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const person=(key,x,tall,hop)=>{
   const [w,h]=roomArt.sizes[key],wide=tall*w/h;
   return '<g class="loHop" style="animation-delay:'+hop+'s"><image href="'+roomArt[key]+'" x="'+(x-wide/2)+'" y="'+(486-tall)+'" width="'+wide+'" height="'+tall+'"/></g>';
 };
 let seed=7;const any=()=>(seed=seed*16807%2147483647)/2147483647;
 const stars=(n,size,wide)=>many(n,()=>'<circle cx="'+Math.round(any()*wide-1200)+'" cy="'+Math.round(any()*2700-1000)+'" r="'+(size*(.5+any())).toFixed(1)+'" opacity="'+(.35+any()*.65).toFixed(2)+'"/>');
 const view=doc.createElement('div');
 view.id='liftoff';
 view.innerHTML='<style>#liftoff{position:fixed;inset:0;z-index:2147483000;overflow:hidden;touch-action:none;background:radial-gradient(ellipse at 74% 22%,#33336f 0,#141b44 38%,#070b1c 78%)}'+
   '#liftoff>svg{position:absolute;inset:0;width:100%;height:100%}'+
   '#liftoff .loWords{position:absolute;left:0;right:0;top:7%;text-align:center;font:900 clamp(58px,13vmin,130px)/1 system-ui,sans-serif;color:#ffd45f;-webkit-text-stroke:.16em #14243f;paint-order:stroke fill;filter:drop-shadow(0 4px 0 #0008)}'+
   '#liftoff .loSkip{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));min-height:46px;padding:8px 18px;border-radius:23px;border:1px solid #9fc1e2;background:#0c1d36cc;color:#fff;font:600 17px system-ui,sans-serif}'+
   '#liftoff .loFade{position:absolute;inset:0;background:#060a18;opacity:0;pointer-events:none}'+
   '@keyframes loHop{0%,55%,100%{transform:none}25%{transform:translateY(-15px)}}@keyframes loLamp{0%,30%{opacity:1}45%,100%{opacity:.25}}'+
   '@media(prefers-reduced-motion:no-preference){#liftoff .loHop{animation:loHop .86s ease-in-out infinite}#liftoff .loLamp{animation:loLamp 1.05s linear infinite}}</style>'+
  '<svg aria-hidden="true"><defs>'+
   '<linearGradient id="loWarm" x2="0" y2="1"><stop stop-color="#fff3cf"/><stop offset="1" stop-color="#e2c48d"/></linearGradient>'+
   '<linearGradient id="loDeck" x2="0" y2="1"><stop stop-color="#8da2b2"/><stop offset="1" stop-color="#b6c6d0"/></linearGradient>'+
   '<linearGradient id="loHull" x2="0" y2="1"><stop stop-color="#345d93"/><stop offset="1" stop-color="#101d3a"/></linearGradient>'+
   '<radialGradient id="loGlow"><stop stop-color="#fff6cf"/><stop offset=".3" stop-color="#ffc45c" stop-opacity=".85"/><stop offset="1" stop-color="#ff7a2c" stop-opacity="0"/></radialGradient>'+
   '<clipPath id="loWall"><rect x="500" y="14" width="1000" height="436"/></clipPath><clipPath id="loGlass"><rect x="177" y="154" width="950" height="273" rx="66"/></clipPath></defs>'+
   '<g class="loFar" fill="#fff">'+stars(190,1.7,5200)+'</g><g class="loNear" fill="#dfeaff">'+stars(70,3.1,6400)+'</g>'+
   // The station: its roof, the painted wall, and the hull under the runway.
   '<path d="M-3000 60V4H1196L1300 60Z" fill="#2f5589" stroke="'+ink+'" stroke-width="5"/><path d="M-3000 24H1230" stroke="#6f97c6" stroke-width="5"/>'+
   '<rect x="-3000" y="60" width="3002" height="567" fill="#e8e2d2"/>'+many(9,i=>'<path d="M'+(-330*i-60)+' 60V540" stroke="#a49d8d" stroke-width="3"/>')+
   '<path d="M-3000 312H0" stroke="#a49d8d" stroke-width="3"/><rect x="-3000" y="540" width="3002" height="87" fill="#3f6ba6" stroke="'+ink+'" stroke-width="4"/>'+
   '<rect x="-3000" y="627" width="4240" height="2600" fill="url(#loHull)"/>'+many(8,i=>'<path d="M'+(1120-420*i)+' 860V3000M-3000 '+(1010+190*i)+'H1240" stroke="#0c1730" stroke-width="4" opacity=".6"/>')+
   // The wall carries on to the left, so its panels and stripes join.
   ['translate(-650 41.8) scale(1.3)','translate(652 41.8) scale(-1.3 1.3)'].map(at=>'<g transform="'+at+'"><g clip-path="url(#loWall)"><image href="'+roomArt.H2+'" width="2000" height="1125"/></g></g>').join('')+
   '<g clip-path="url(#loGlass)"><rect x="170" y="150" width="970" height="290" fill="url(#loWarm)"/><path d="M170 250H1140M330 150V440M650 150V440M970 150V440" stroke="#c7a970" stroke-width="3" opacity=".6"/>'+
     person('B6_1',300,268,.31)+person('A5_3',430,256,.52)+person('A6_6',575,246,0)+person('A5_1',735,258,.22)+person('A5_2',880,256,.4)+person('B6_5',1015,254,.13)+
     person('A4_3',505,206,.62)+person('A4_2',810,206,.7)+
     '<path d="M250 150L150 440H250L350 150ZM420 150L320 440H350L450 150Z" fill="#fff" opacity=".16"/></g>'+
   '<path d="M1300 60V627" stroke="'+ink+'" stroke-width="8"/><path d="M1290 60V627" stroke="#dfe6ec" stroke-width="12"/>'+
   // The runway, with the class game's running lights along its edge.
   '<path d="M-3000 627H2560L2700 806H-3000Z" fill="url(#loDeck)" stroke="'+ink+'" stroke-width="4"/>'+
   many(21,i=>'<path d="M'+(-560+150*i)+' 627L'+(-590+162*i)+' 806" stroke="#6d8394" stroke-width="3"/>')+'<path d="M-3000 700H2616" stroke="#6d8394" stroke-width="3"/>'+
   '<path d="M-3000 784H2684" stroke="#f0b13e" stroke-width="9" stroke-dasharray="74 40"/>'+
   '<path d="M-3000 806H2700L2676 866H-3000Z" fill="#33598f" stroke="'+ink+'" stroke-width="4"/><path d="M-3000 812H2698" stroke="#dfe8ef" stroke-width="7"/>'+
   many(26,i=>'<g transform="translate('+(-500+122*i)+' 838)"><circle r="23" fill="#ffb23e" opacity=".22" class="loLamp" style="animation-delay:'+(.075*i-2).toFixed(2)+'s"/><circle r="10" fill="#5b3c17" stroke="'+ink+'" stroke-width="3"/><circle r="8" fill="#ffd27a" class="loLamp" style="animation-delay:'+(.075*i-2).toFixed(2)+'s"/></g>')+
   '<ellipse class="loShade" rx="215" ry="17" fill="#0a1a30" opacity=".42"/>'+
   '<g class="loShip"><g class="loFire">'+[[42,110,1],[62,226,.9],[164,32,.7]].map(([x,y,k])=>'<g transform="translate('+x+' '+y+') scale('+k+')"><ellipse cx="-60" rx="170" ry="66" fill="url(#loGlow)"/><path d="M18 -30Q-110 -26 -250 0Q-110 26 18 30Z" fill="#ff9a35" opacity=".9"/><path d="M18 -17Q-70 -14 -150 0Q-70 14 18 17Z" fill="#fff6cf"/></g>').join('')+'</g>'+
     '<g class="loLegs" stroke="'+ink+'" stroke-width="5" stroke-linejoin="round">'+[[215,392],[500,436],[730,434]].map(([x,y])=>'<path d="M'+(x-9)+' '+(y-60)+'V'+y+'H'+(x+9)+'V'+(y-60)+'Z" fill="#8097a4"/><path d="M'+(x-34)+' '+y+'H'+(x+34)+'L'+(x+42)+' '+(480-0)+'H'+(x-42)+'Z" fill="#475869"/>').join('')+'</g>'+
     '<image href="'+roomArt.dockShip+'" width="960" height="464"/><g transform="scale(9.6 6.528)">'+shipDecals()+'</g></g></svg>'+
  '<div class="loWords" aria-live="assertive"></div><button class="loSkip" type="button">Tap to skip</button><div class="loFade"></div>';
 doc.body.append(view);
 const part=c=>view.querySelector('.'+c),svg=view.querySelector('svg'),words=part('loWords');
 const calls=[[.5,'3',330],[1.35,'2',330],[2.2,'1',330],[3.05,'Lift off!',0]],GO=3.05,END=6.5;
 let said=0,over=false,start=0;
 const leaveNow=()=>{if(over)return;over=true;part('loFade').style.opacity=1;done()};
 part('loSkip').onclick=leaveNow;
 function draw(t){
   const u=Math.max(0,t-GO),up=Math.max(0,u-1.25),size=.545*(1-Math.min(.45,up*.2));
   const x=390+300*u*u,lift=95*up*up+30*up,angle=-17*Math.min(1,up/.9);
   const power=Math.min(1,Math.max(0,(t-1.9)/1.3)),shake=t>1.9&&u<1.25?Math.sin(t*75)*2.2*power:0;
   part('loFire').setAttribute('opacity',power.toFixed(2));
   part('loFire').setAttribute('transform','translate(110 0) scale('+(power*(.72+.5*Math.min(1,u))*(1+.09*Math.sin(t*46))).toFixed(3)+' 1) translate(-110 0)');
   part('loLegs').setAttribute('opacity',Math.max(0,1-up*2.4).toFixed(2));
   part('loShip').setAttribute('transform','translate('+(x+262).toFixed(1)+' '+(770-131-lift+shake).toFixed(1)+') rotate('+angle.toFixed(2)+') scale('+size.toFixed(3)+') translate(-480 -240)');
   part('loShade').setAttribute('transform','translate('+(x+262).toFixed(1)+' 770) scale('+Math.max(.2,1-up*.7).toFixed(2)+')');
   part('loShade').setAttribute('opacity',(.42*Math.max(0,1-up*.9)).toFixed(2));
   // Follow the ship, then let it go.
   const ratio=view.clientWidth/view.clientHeight,w=ratio>1?1000*ratio:900,h=w/ratio,camera=655+(x-390)*.74;
   svg.setAttribute('viewBox',[camera-w/2,(ratio>1?-70:430-h*.47)-lift*.25,w,h].map(v=>v.toFixed(1)).join(' '));
   part('loFar').setAttribute('transform','translate('+((camera-655)*.92).toFixed(1)+' 0)');
   part('loNear').setAttribute('transform','translate('+((camera-655)*.78).toFixed(1)+' 0)');
   part('loFade').style.opacity=Math.max(0,(t-END+.7)/.7);
   words.style.opacity=u>1.5?Math.max(0,1-(u-1.5)*2):1;
 }
 if(still){draw(GO+1.7);words.textContent='Lift off!';words.style.opacity=1;setTimeout(leaveNow,2600);return}
 draw(0);
 requestAnimationFrame(function frame(now){
   if(over)return;
   start||=now;
   const t=(now-start)/1000;
   while(said<calls.length&&t>=calls[said][0]){
     const [,word,note]=calls[said++];words.textContent=word;
     note?beep(note,.12):beep(120,1.2,'sawtooth');
   }
   draw(t);
   t<END?requestAnimationFrame(frame):leaveNow();
 });
 // A phone can stop drawing when the child looks away. The flight still starts.
 setTimeout(leaveNow,(END+4)*1000);
}
"""

CSS = """/* Jo's two taps on the finished ship. */
.kis-ready .kis-test-stage{border:2px solid #6f97c6}
.readyTap circle{fill:none;stroke:#fff3b8;stroke-width:9;opacity:0}
.readyTap{transform-origin:1096px 702px}
@media(prefers-reduced-motion:no-preference){.readyTap{animation:readyTap .5s ease-out both}.readyTap circle{opacity:1}@keyframes readyTap{0%{transform:scale(.3);opacity:0}30%{opacity:1}100%{transform:scale(1.15);opacity:0}}}
@media(prefers-reduced-motion:reduce){.readyTap circle{opacity:.9}}
"""


def apply(html: str) -> str:
    def patch(old, new, times=1):
        nonlocal html
        assert html.count(old) == times, (html.count(old), old[:90])
        html = html.replace(old, new)

    # 1. The finished ship.
    patch("function dockShield(add){\n", READY + "function dockShield(add){\n")
    a, b = html.index("function dockShield(add){"), html.index("function dockPower(add){")
    b = html.index("\n}\n", b)
    docks = html[a:b]
    assert docks.count(",leave]") == 5
    html = html[:a] + docks.replace(",leave]", ",stepBack()]") + html[b:]
    patch("function inspectShip(){\n", "function inspectShip(){\n if(uncheered())return finishedShip();\n")
    patch(" const progress=power.choice&&!power.added?", " const progress=batShip()?S.launched?'':shipReady():power.choice&&!power.added?")

    # 2 and 4. Pip before the first flight, and Jo when the cadet comes home.
    patch("let paceTimer,paceHeld=false;\n", GUEST + "let paceTimer,paceHeld=false;\n")
    patch("const crewPoses={\n", "const crewPoses={\n get launch(){return launchGuest()==='jo'?['A5_1','A5_1','B5_4']:['A5_2','A5_2','B5_5']},\n")
    patch("const tall={", "const tall={launch:1.22,")
    patch("   const waiting=(id==='nav'&&", "   const waiting=id==='launch'||(id==='nav'&&")
    patch("   const start=id==='mess'?756:", "   const start=id==='launch'?806:id==='mess'?756:")
    patch("if(mouth()==='engine'&&k==='pippass')return givePipPass();", "if(pipHere()&&k==='pippass')return givePipPass();")
    patch(" if(!kisTab.current()||mouth()!=='engine'||!held('pippass')||pipHasCard())return;",
          " if(!kisTab.current()||!pipHere()||!held('pippass')||pipHasCard())return;")
    patch("   recipient:{name:'Pip',sprite:'pip',base:[320,230],hand:[328,194],ratio:1,accepts:['pippass']}});\n",
          "   recipient:{name:'Pip',sprite:'pip',base:[320,230],hand:[328,194],ratio:1,accepts:['pippass']}});\n"
          " // Pip can take his key card in Launch Bay too.\n spec.rooms.launch.spots.push({...spec.rooms.engine.spots.at(-1),id:'pip_launch'});\n")
    patch("world.propose('pippass','pip','give','to')", "world.propose('pippass',mouth()==='launch'?'pip_launch':'pip','give','to')")
    patch("p.thing==='pippass'&&p.at==='pip'", "p.thing==='pippass'&&['pip','pip_launch'].includes(p.at)")
    patch("   s.room=local(rid);\n   if(s.room==='store')", "   s.room=local(rid);\n   if(s.room!=='launch')joWaits=false;\n   if(s.room==='store')")
    patch("""    tSay('You dock at the KIS Station. Everything is as you left it.'+
      (stationLeft()?' Some secrets may still be hidden here.':''),[['OK',()=>{}]]);
""", "    rehearsal.welcomeHome();\n")
    patch("return {...rehearsal,story:s,", "return {...rehearsal,welcomeHome,story:s,")

    # 3. The goodbye and the take-off.
    patch("' An asteroid belt guards the galaxy. You’ll have two minutes for ten sums. The clock starts when you press Go.'",
          "' Space rocks are in the way! Each right answer gets you past some. Be quick!'")
    patch(" tSay(route+belt,[['Lift off',depart]", " tSay((launchGuest()==='pip'?'Pip says, '+goodbyeShip+'\\f':'')+route+belt,[['Lift off',depart]")
    patch("function depart(){\n", TAKEOFF + "function depart(){\n")
    patch(" S.kisHome=S.tally;\n location.replace('flight.html'+(REALON.on?'?real':''));\n",
          " S.kisHome=S.tally;\n // The flight is saved. Closing the game during the take-off opens it in space.\n"
          " takeOff(()=>location.replace('flight.html'+(REALON.on?'?real':'')));\n")

    patch("#toy .stationActions .btn{min-height:46px}\n", "#toy .stationActions .btn{min-height:46px}\n" + CSS)
    return html
