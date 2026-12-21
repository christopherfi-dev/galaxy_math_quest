// Lamp Bot is the first robot from the Power Bay introduction. The same instruments
// appear in the room and close up. A still picture also shows both outcomes.
function airInstruments(level){
 const life=level>0,flow=level>1;
 const repeat=(n,paint)=>Array.from({length:n},(_,i)=>paint(i)).join('');
 const fill=life?'#49efcc':'#467699',blade=flow?'#87fff2':'#799cbd';
 const duct=(x,length,on)=>'<rect x="'+x+'" y="95" width="'+length+'" height="24" rx="8" fill="#09182e" stroke="#8babc9" stroke-width="3"/>'+
   '<path d="M'+x+' 107h'+length+'" stroke="'+(on?'#ffdc68':'#365570')+'" stroke-width="9" stroke-dasharray="12 6"/>';
 return `<svg class="airView" aria-hidden="true" viewBox="0 0 640 210">
 <defs>
  <linearGradient id="airNight" x1="0" y1="0" x2=".95" y2="1"><stop stop-color="#0c1739"/><stop offset=".7" stop-color="#254b88"/><stop offset="1" stop-color="#714ba3"/></linearGradient>
  <linearGradient id="airMetal" x2=".25" y2="1"><stop stop-color="#e3f4ff"/><stop offset=".3" stop-color="#84b9d6"/><stop offset=".55" stop-color="#365a8b"/><stop offset="1" stop-color="#182947"/></linearGradient>
  <linearGradient id="airFlask"><stop stop-color="#ffffff" stop-opacity=".65"/><stop offset=".2" stop-color="#75edff" stop-opacity=".14"/><stop offset=".78" stop-color="#3ea6de" stop-opacity=".26"/><stop offset="1" stop-color="#8dedff" stop-opacity=".68"/></linearGradient>
  <radialGradient id="airPulse"><stop stop-color="#75ffe9"/><stop offset="1" stop-color="#32ffca" stop-opacity="0"/></radialGradient>
 </defs>
 <rect width="640" height="210" rx="18" fill="url(#airNight)"/>
 ${repeat(80,i=>'<circle cx="'+(17+i*115%610)+'" cy="'+(7+i*i*97%145)+'" r="'+(.7+i%3*.65)+'" fill="#fff" opacity="'+(.45+i%4*.15)+'"/>')}
 <path d="M0 72Q148 6 340 167H0" fill="#3776bb" stroke="#81ebff" stroke-width="4"/>
 <path d="M0 105Q140 20 279 177H0" fill="#264787"/>
 <path d="M0 162H640V191Q640 210 621 210H19Q0 210 0 191Z" fill="#142849"/>
 <path d="M0 162H640" stroke="#91c4e7" stroke-width="5"/>
 ${repeat(15,i=>'<path d="M'+(i*48)+' 167l-21 43" stroke="#304c72" stroke-width="3"/>')}
 <ellipse cx="101" cy="186" rx="73" ry="9" fill="#061228" opacity=".6"/>
 ${duct(128,124,life)}${duct(267,120,flow)}
 <g transform="translate(194 13)">
  <rect x="3" y="16" width="114" height="144" rx="32" fill="#0a2346" stroke="#7cadd5" stroke-width="5"/>
  <rect x="13" y="34" width="94" height="113" rx="19" fill="${life?'#106b82':'#142b47'}"/>
  ${life?'<circle cx="58" cy="95" r="70" fill="url(#airPulse)" opacity=".56"/>':''}
  ${repeat(8,i=>'<circle cx="'+(27+i*i*7%66)+'" cy="'+(45+i*29%80)+'" r="'+(3+i%3*2)+'" stroke="'+fill+'" stroke-width="2.5" fill="none"/>')}
  <path d="M60 94H34M60 68v52M60 94h26" stroke="${life?'#bcffbf':'#829fc4'}" stroke-width="18" stroke-linecap="round"/>
  <rect x="9" y="26" width="102" height="121" rx="22" fill="url(#airFlask)"/>
  <path d="M24 120V52" stroke="white" stroke-width="5" opacity=".55" stroke-linecap="round"/>
  ${[9,140].map(y=>'<rect x="0" y="'+y+'" width="120" height="30" rx="11" fill="url(#airMetal)" stroke="#10203d" stroke-width="4"/><rect x="25" y="'+(y+9)+'" width="70" height="12" rx="5" stroke="#132b41" stroke-width="4" fill="'+fill+'"/>').join('')}
 </g>
 <g transform="translate(403 101)">
  <rect x="-80" y="-80" width="160" height="160" rx="31" fill="url(#airMetal)" stroke="#0c203e" stroke-width="5"/>
  ${repeat(4,i=>'<circle cx="61" cy="61" transform="rotate('+90*i+')" r="5" fill="#132b43" stroke="#80aed5" stroke-width="2"/>')}
  <circle r="65" fill="#0a1930" stroke="${flow?'#69ffdf':'#4c70a1'}" stroke-width="6"/>
  <g class="${flow?'airFan':''}">${repeat(6,i=>'<path transform="rotate('+60*i+')" d="M0 0C-12 -13 -33 -22 -26 -43Q-20 -60 1 -57C14 -56 23 -45 11 -31Q0 -17 0 0" fill="'+blade+'" stroke="#1e436a" stroke-width="3"/>')}</g>
  <circle r="16" fill="#ffca55" stroke="#173059" stroke-width="5"/><circle r="7" fill="#ffe9ac"/>
 </g>
 <path d="M483 54H518" stroke="#132b49" stroke-width="11"/><circle cx="514" cy="54" r="8" fill="#fff2c8" stroke="#24375c" stroke-width="3"/>
 ${flow?'<g stroke="#9dfffb" fill="none" stroke-width="5" stroke-linecap="round"><path d="M495 99h74q31 0 22 17q-5 9-17 3M495 121h53q33 0 17 21M501 144h30"/></g>':''}
 <g class="${flow?'airFlag':''}" transform="translate(514 54) rotate(${flow?0:84})">
  <path d="M0 -8C25 -29 62 4 108 -10L94 6L108 21C72 33 28 2 0 17Z" fill="#ff6049" stroke="#671e48" stroke-width="3"/>
  <path d="M22 -15L32 9M54 -9L65 17" stroke="#ffe28d" stroke-width="10"/>
 </g>
 <svg x="2" y="28" width="189" height="168" viewBox="0 0 228 196">${swapArt().robot(0,life)}</svg>
 </svg>`;
}
