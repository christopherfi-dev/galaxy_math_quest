// The print, its Bag copy and the close view share one 1200 × 800 composition.
// The cream border fits a 3:2 print inside the room's 100 × 100 symbol.
const albumDescriptions={
 A7:'From above, a bent green island with a dark patch on the hill.',
 B2:'From the shore, three trees above the waves.',
 C4:'A girl in a pot helmet steers with a plate. A star marks her mug.',
 B3:'One child wears a cooking pot as a hat. The other two wear helmets. The mugs show a star, a stripe, a moon and three dots.',
 C3:'You sit beside Bea, who holds the plate. Jo, Pip and Nia stand behind you. The mugs show a star, a stripe, a moon and three dots.'
};
function albumStill(key,overlay=''){
 return `<svg data-album="${key}" width="100" height="100" viewBox="-30 -20 1260 840" role="img" aria-label="${albumDescriptions[key]}">
   ${rect(-30,-20,1260,840,'#fff4dd',10,ink,5)}
   <image width="1200" height="800" href="${roomArt[key]}"/>${overlay}
 </svg>`;
}
function albumPrint(now){
 // Jo's star matches the single mug in C4. Bea's dots stay on the right.
 const navy='#243e61';
 const marks=at(298,719,1,path('M0 -32L10 -10L34 -8L16 9L21 33L0 21L-21 33L-16 9L-34 -8L-10 -10Z',navy,navy,3))+
   at(499,722,1,path('M-53 -16Q-1 -6 54 -16V7Q0 20 -53 7Z','#c85037','#984030',2))+
   at(694,723,1,path('M9 -33A34 34 0 1 0 31 11A29 29 0 0 1 9 -33Z',navy,navy,2))+
   many(3,i=>circle(859+i*31,722,10.5,navy,'none'));
 if(!now)return albumStill('B3',marks);
 // Seat the chosen cadet in front of the chair back. Follow the painted
 // ledge and the rim of the moon mug where they cross the cadet's lap.
 const cadet=roomArt['cadet_'+myCadet()+'_front'];
 const seat=`<clipPath id="albumSeat">
   <path d="M0 0H1200V578H724Q716 578 716 587V639Q631 633 634 656Q634 664 640 667V685H0Z"/>
 </clipPath>
 <g clip-path="url(#albumSeat)">
   <ellipse cx="723" cy="577" rx="108" ry="32" fill="#142540" opacity=".48"/>
   <image x="610" y="240" width="234" height="476" href="${cadet}"/>
 </g>`;
 return albumStill('C3',seat+marks);
}
function albumPanel(prints,sideways=false){
 const panel=document.createElement('div');
 panel.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:9px;width:100%';
 const view=sideways?'16.6667 0 66.6667 100':'0 16.6667 100 66.6667';
 panel.innerHTML=prints.map(print=>`<svg viewBox="${view}" style="flex:1 1 208px;min-width:0;max-height:var(--print-height,max(136px,93dvh - 171px))">${print}</svg>`).join('');
 if(prints.length>1){
   panel.className='albumPair';
   panel.insertAdjacentHTML('afterbegin','<style>@media(max-width:520px){.albumPair{--print-height:max(100px,46.5dvh - 90px)}}</style>');
 }
 // Reveal the timer print only once both images are ready. Never flash
 // the empty chair if the base decodes before this cadet's suit.
 if(panel.querySelector('[data-album="C3"]')){
   panel.style.visibility='hidden';
   const ready=[...panel.querySelectorAll('image')].map(image=>image.decode());
   Promise.all(ready).then(()=>{panel.style.visibility='visible'});
 }
 $('actions').prepend(panel);
}
function albumPicture(markup){
 const turn='<g transform="rotate(90 50 50)">';
 const sideways=markup.startsWith(turn);
 if(!markup.startsWith('<svg data-album=',sideways?turn.length:0))return false;
 albumPanel([markup],sideways);
 return true;
}
function albumIsland(){
 albumPanel([albumStill('A7'),albumStill('B2')]);
}
