// Temporary blocking art. Ship is the same transparent image as the opening
// story. The pad sits on the floor, separate from the depth-sorted hull.
function drawCradle(place,x,y,w,h){
  const pad=`<defs>
    <linearGradient id="alloy" x2="0" y2="1">
      <stop stop-color="#b7d5db"/><stop offset=".5" stop-color="#54778d"/><stop offset="1" stop-color="#293e57"/>
    </linearGradient>
    <radialGradient id="contact"><stop stop-color="#021322" stop-opacity=".95"/><stop offset="1" stop-color="#021322" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="50" cy="55" rx="50" ry="46" fill="#162b3e"/>
    <ellipse cx="50" cy="51" rx="49" ry="44" stroke="#193245" stroke-width="1.2" fill="url(#alloy)"/>
    <ellipse cx="50" cy="49" rx="47" ry="40" stroke="#a5c9cd" stroke-width="1" fill="#273b50"/>
    <ellipse cx="50" cy="49" rx="44" ry="36" stroke="#b29255" stroke-dasharray="3.5 2" stroke-width="2" fill="#425c6c"/>
    <ellipse cx="50" cy="48" rx="39" ry="31" fill="#576f7f" stroke="#85a7b7" stroke-width=".7"/>
    <ellipse cx="51" cy="48" rx="42" ry="34" fill="url(#contact)"/>`
    +path('M28 84Q50 95 72 84','none','#ffcd66',2);
  place('pad',x-45,y+103,w+90,205,1,pad);
  // Only a part the cadet actually added powers the field around their hull.
  if(S.pv?.Shield){
    const c=PTIER[S.pv.Shield.i][1];
    place('shield-field',x-20,y-15,w+40,h,865,`<path d="M2 75C-1 -4 102 -4 98 75Q55 93 2 75" fill="${c}" fill-opacity=".15" stroke="${c}" stroke-width="1.4"/>
      <path d="M10 47Q20 23 46 20" stroke="white" opacity=".7" stroke-width="1.1" fill="none"/>`);
  }
  const leg=(x,y)=>'<g transform="translate('+x+' '+y+')">'+
    '<ellipse cy="2" rx="11" ry="3" opacity=".7" fill="#061628"/>'+
    path('M-1 -19L-4 0H1L4 -19Z','#8097a4',ink,1)+
    path('M-7 0H5L7 3H-9Z','#475869',ink,1)+path('M-5 0H4','none','#a7c0cc',.8)+'</g>';
  place('calib',x,y,w,h,866,leg(24,72)+leg(51,78)+leg(74,77)+
    '<image href="'+roomArt.dockShip+'" width="100" height="'+(100*w*464/(960*h))+'" preserveAspectRatio="none"/>'
   +shipDecals());
}
function shipDecals(){
 const field=S.pv?.Shield;
 const n=S.ship||'';
 const title=n?'<g transform="rotate(8 60 45)"><rect x="42" y="40" width="36" height="9" fill="#fff2ce" rx="2" stroke="#71533a" stroke-width=".5"/><text x="60" y="46.5" text-anchor="middle" font-family="system-ui" font-size="5.4" textLength="'+Math.min(32,n.length*3.4)+'" lengthAdjust="spacingAndGlyphs" font-weight="900" fill="#162947">'+esc(n)+'</text></g>':'';
 const generator=field?'<g class="mounted-generator" transform="translate(39 12) scale(.16 .24)">'+exhibitIcon('Shield',field.i).replace('<svg ','<svg width="100" height="100" ')+'</g>':'';
 const core=S.pv?.['Engine Core'];
 // A mounted reactor sits on the rear housing, away from the name and shield.
 const engine=core?`<g class="mounted-core" transform="translate(12 24) scale(.21 .30)">
   <circle cx="50" cy="50" r="48" fill="#0d253b" stroke="${PTIER[core.i][1]}" stroke-width="6"/>
   ${exhibitIcon('Engine Core',core.i).replace('<svg ','<svg width="100" height="100" ')}
   </g>`:'';
 const guns=S.pv?.Weapons;
 const pair=guns?[28,56].map(y=>`<g class="mounted-cannon" transform="translate(66 ${y})" stroke="#092340" stroke-width="1.2">
   <rect x="6" y="-3" width="18" height="6" rx="1.5" fill="#c5e7f6"/>
   <rect y="-5" width="13" height="10" rx="3" fill="${PTIER[guns.i][1]}"/>
   <path d="M3 0H9" stroke="white" stroke-width="2"/>
   <rect x="21" y="-4" width="4" height="8" rx="1" fill="#67fce5"/>
 </g>`).join(''):'';
 const nav=S.pv?.Navigation;
 const guide=nav?`<g class="mounted-navigator" transform="translate(53 14) scale(.17 .24)">
   <circle cx="50" cy="50" r="48" fill="#081e37" stroke="${PTIER[nav.i][1]}" stroke-width="6"/>
   ${exhibitIcon('Navigation',nav.i).replace('<svg ','<svg width="100" height="100" ')}
 </g>`:'';
 const power=S.pv?.Power;
 const battery=power?`<g class="mounted-power" transform="translate(31 41) scale(.16 .22)">
   <circle cx="50" cy="50" r="48" fill="#0b2238" stroke="${PTIER[power.i][1]}" stroke-width="6"/>
   ${exhibitIcon('Power',power.i).replace('<svg ','<svg width="100" height="100" ')}
   </g>`:'';
 return title+generator+engine+pair+guide+battery;
}

// A standing pilot keeps Jo's uniform, star and cap from the paper study.
// The illustration is anchored at her boots. No portrait shelf or nameplate.
function drawPilot(place,x,y,w,h){
  place('jo',x,y,w,h,y+h,`<svg viewBox="0 0 120 212" width="100" height="100" preserveAspectRatio="none">
    <defs>
      <linearGradient id="suitJo"><stop stop-color="#89b3c9"/><stop offset=".4" stop-color="#eff9ff"/><stop offset="1" stop-color="#b2d5e6"/></linearGradient>
      <linearGradient id="capJo" x2="0" y2="1"><stop stop-color="#3b7592"/><stop offset="1" stop-color="#173658"/></linearGradient>
    </defs>
    <ellipse cx="58" cy="204" rx="54" ry="8" fill="#061629" opacity=".58"/>
    <g stroke="#14283e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M33 127L29 183L53 185L60 148L68 186L92 183L86 128Z" fill="#24445e"/>
      <path d="M37 149L35 174M81 148L85 174" stroke="#54839a"/>
      <path d="M27 175H55V202H12Q6 191 25 187ZM65 175H93L94 187Q110 192 106 202H65Z" fill="#223348"/>
      <path d="M28 181H52M69 181H91" stroke="#e9aa52" stroke-width="4"/>
      <path d="M17 198H49M70 198H101" stroke="#7995a5"/>
      <path d="M34 86Q13 91 11 133L29 139L39 110M82 88Q107 87 108 135L87 140L79 113" fill="url(#suitJo)"/>
      <path d="M10 131L29 136L26 151Q12 159 8 144Z" fill="#334b60"/>
      <path d="M33 88L47 82L74 82L88 90L89 141Q61 147 30 141Z" fill="url(#suitJo)"/>
      <path d="M46 83L57 111L73 83M58 113V137" fill="#23597d"/>
      <path d="M29 133L89 133V144H29Z" fill="#254056"/>
      <rect x="50" y="132" width="15" height="12" rx="3" fill="#e9b65a"/>
      <path d="M23 90L41 83M75 85L93 90" stroke="#ffb548" stroke-width="6"/>
      <circle cx="40" cy="109" r="9" fill="#df5839" stroke-width="1.4"/>
      <path d="M40 101L42 106L48 106L43 110L45 116L40 112L35 116L37 110L32 106L38 106Z" fill="#ffe89e" stroke="none"/>
      <rect x="71" y="104" width="35" height="42" rx="5" transform="rotate(12 89 125)" fill="#235068"/>
      <path class="pilot-screen" d="M79 113L99 118M78 120L92 123" stroke="#6ee0e4"/>
      <path d="M109 133Q98 125 94 128L83 137Q83 152 100 149L108 143Z" fill="#365268"/>
      <path d="M25 72Q9 52 23 26Q57 1 91 24Q110 56 91 80L76 86L32 83Z" fill="#382331"/>
      <path d="M28 57Q15 47 19 66L29 72M87 55Q103 48 99 65L87 73" fill="#a85a38"/>
      <path d="M26 44Q24 86 57 89Q91 86 91 46L78 29L38 30Z" fill="#b96a44"/>
      <path d="M32 50Q40 45 46 49M65 49Q72 44 80 50" fill="none" stroke="#482737"/>
      <g fill="#201c2c" stroke="none">
        <ellipse cx="40" cy="60" rx="4.5" ry="6"/><ellipse cx="72" cy="60" rx="4.5" ry="6"/>
        <circle cx="39" cy="58" r="1.6" fill="white"/><circle cx="71" cy="58" r="1.6" fill="white"/>
      </g>
      <path d="M48 74Q56 81 65 73" fill="none" stroke="#582c2e"/>
      <path d="M17 36L13 18Q55 -8 103 16L94 38Z" fill="url(#capJo)"/>
      <path d="M15 35Q54 26 95 35Q76 48 21 43Z" fill="#182a40"/>
      <path d="M17 35Q55 29 93 35" stroke="#f8bb44" stroke-width="5"/>
      <path d="M55 8L59 16L68 17L61 23L63 32L55 27L47 32L49 23L42 17L51 16Z" fill="#ffd679" stroke-width="1.6"/>
    </g>
  </svg>`);
}

// The room refreshes when a reply is selected. Cue the newly drawn screen
// once per gesture. The text also works with reduced motion or no animation.
function signalJo(){
 requestAnimationFrame(()=>{
   if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const screen=host.engine.roomEls.ks_dock.querySelector('.pilot-screen');
   screen?.animate([{stroke:'#6ee0e4'},{stroke:'#ffdf66',strokeWidth:7,offset:.35},
      {stroke:'#6ee0e4',strokeWidth:3,offset:.78}],{duration:600,iterations:2});
 });
}
