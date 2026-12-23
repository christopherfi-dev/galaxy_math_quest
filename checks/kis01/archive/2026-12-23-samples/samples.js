// The left crate is freestanding. Keep the arch, the path from Engine Bay,
// the breakfast tray and the south exit clear. The room uses a 2000 x 1125 grid.
const sampleBox={x:442,y:656,w:272,h:250};
const sampleReason='A free sample from the Dining Hall.';
function placeSamples(r){
 const {x,y,w,h}=sampleBox, bottom=y+h, right=x+w;
 const top=y+112;
 r.blocks.push([[x,top],[right,top],[right,bottom],[x,bottom]]);
 r.furniture.push([x,top,right,bottom]);
 r.spots.push({id:'samples',name:'crate',words:['box','sample crate','orange crate','free samples','samples'],
   box:[x,y,right,bottom],stand:[830,816],face:'left',text:'An orange crate with a paper label.'});
}
function sampleTaken(){
 return S.kisSample==='taken'||S.cards.some(card=>card.why===sampleReason);
}
function animateSamples(selector,frames){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const group=host.engine.roomEls.ks_mess.querySelector('[data-prop="samples"] '+selector);
 if(group?.animate)group.animate(frames,{duration:490,easing:'ease-out'});
}
function sampleCommand(text){
 // Keep the regular command path and its walk. A label never appears in Here.
 if(/^(?:read|look at|inspect) (?:the )?(?:crate label|label)$/.test(text))return 'look crate';
 if(/^(?:take|pick up) (?:one|a packet|a sample|one packet|a card|a battle card)$/.test(text))return 'take one crate';
 return text;
}
function sampleChoices(){
 if(sampleTaken())return ['You already took your free sample. The rest are for the other cadets.',{}];
 if(S.kisSample==='open')return ['Inside are little silver packets. Each one has a picture of a spaceship.',{
   'Take one':takeSample
 }];
 const look=line=>tryObject({id:'samples'},'',line);
 return ['The label on the crate says “FREE SAMPLES. One per cadet.”',{
   'Look closer':()=>look('Someone drew two tiny spaceships on the label. The lid is loose.'),
   Open:()=>{
     if(!kisTab.current()||sampleTaken())return;
     S.kisSample='open';
     storeShip();
     refresh();
     animateSamples('.sample-lid',[{transform:'scaleY(.06)'},{transform:'scaleY(1)'}]);
     animateSamples('.sample-packets',[{transform:'translateY(15px)'},{transform:'translateY(0)'}]);
     tryObject({id:'samples'});
   },
   Shake:()=>{
     animateSamples('.sample-body',[{transform:'rotate(0deg)'},{transform:'rotate(-3deg)'},{transform:'rotate(2deg)'},{transform:'rotate(0deg)'}]);
     look('Something rustles inside. It sounds like a pile of crisp packets.');
   }
 }];
}
function takeSample(){
 if(!kisTab.current()||sampleTaken()||S.kisSample!=='open'||mouth()!=='mess')return;
 // The original award stores the card and its claim in the same pilot save.
 // An interrupted reveal resumes via cardsStart without drawing a second card.
 S.kisSample='taken';
 giveCard('rare',sampleReason);
 refresh();
}
function drawSamples(place){
 const {x,y,w,h}=sampleBox;
 const open=S.kisSample==='open'||sampleTaken();
 const body=stamp('C5_4',0,0,100,100,w/h);
 const sticker=`<g transform="rotate(-6 50 65)">
  <rect x="17" y="45" width="66" height="41" rx="2.8" fill="#7f431d" opacity=".6"/>
  <rect x="17" y="43" width="66" height="41" rx="2.8" fill="#fff6cf" stroke="#694327" stroke-width="1.5"/>
  <path d="M21 47H79M21 80H79" stroke="#cf6842" stroke-width="1.8"/>
  <g font-family="system-ui,sans-serif" fill="#122942" font-weight="900" text-anchor="middle">
    <text x="50" y="61" font-size="15">FREE</text>
    <text x="50" y="75" textLength="56" lengthAdjust="spacingAndGlyphs" font-size="12">SAMPLES</text>
  </g></g>`;
 const packet=(dx,dy,tilt)=>`<g transform="translate(${dx} ${dy}) rotate(${tilt} 11 18)">
  <rect width="22" height="31" rx="2" fill="#d6ecf0" stroke="#273548" stroke-width="1.6"/>
  <path d="M2 3H20M2 27H20" stroke="#75a1b4" stroke-width="2"/>
  <rect x="2" y="6" width="18" height="18" rx="2" fill="#3e4674"/>
  <path d="M5 19L12 8L17 18L11 16Z" fill="#fff9da"/><path d="M9 18L10 23L13 18" fill="#ffbe42"/>
 </g>`;
 const inside=`<g class="sample-lid" style="transform-origin:50px 12px">
   <path d="M10 12L8 -10Q8 -15 14 -15H86Q92 -15 92 -10L90 12Z" fill="#ed913f" stroke="#67371f" stroke-width="2"/>
   <rect x="15" y="-10" width="70" height="19" rx="3" fill="#9f451b" stroke="#ffbf6c" stroke-width="2"/>
   <path d="M23 8V-9M77 8V-9" stroke="#bf652a" stroke-width="3"/>
 </g>
 <path d="M10 10H90L99 35H1Z" fill="#f69d4d" stroke="#713b26" stroke-width="2"/>
 <path d="M14 14H86L93 33H7Z" fill="#542c24"/>
 <g class="sample-packets">${packet(16,7,-11)}${packet(61,5,12)}${sampleTaken()?'':packet(38,1,-3)}</g>
 <path d="M5 34H95" stroke="#ffc67b" stroke-width="3"/>`;
 const shadow='<ellipse cx="50" cy="98" rx="55" ry="6" fill="#0c203b" opacity=".44"/>';
 const crate=open?inside+'<svg y="36" width="100" height="64" viewBox="0 36 100 64" overflow="hidden">'+body+'</svg>':body;
 place('samples',x,y,w,h,y+h,shadow+'<g class="sample-body" style="transform-origin:50px 98px">'+crate+sticker+'</g>');
}
