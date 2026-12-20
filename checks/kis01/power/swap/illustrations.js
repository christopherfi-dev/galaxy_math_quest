// Original workshop characters. The appliance and the robot react to the same state.
function swapArt(){
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const palettes=[['#ffef9a','#ffac29','#b9582a'],['#a4fcff','#42b4ed','#3052ac'],['#ffa9bb','#eb548a','#963976'],
   ['#aeffe2','#3be3bc','#0c907e'],['#ffdf8d','#ff854b','#bf4041'],
   ['#d6c2ff','#ab83ff','#6044b3'],['#ffffbb','#ffd447','#cd6a25'],['#a1faff','#29bff6','#2759ac']];
 function robot(i,on,signal=false){
   const [light,mid,shade]=palettes[i],shine=on?'#9dffdb':'#9cb6ca';
   const lamp='<path d="M114 61V30" stroke="#3a5379" stroke-width="10"/>'+
     (on?'<circle cx="114" cy="26" r="46" fill="url(#sxGlow)"/>'+many(8,k=>'<path d="M114 4v-6" transform="rotate('+45*k+' 114 26)" stroke="#ffe986" stroke-width="3" stroke-linecap="round"/>'):'')+
     '<circle cx="114" cy="26" r="15" fill="'+(on?'#fff896':'#506780')+'" stroke="#192f52" stroke-width="4"/><path d="M106 24q1 -6 7 -6" stroke="white" stroke-width="4" stroke-linecap="round" fill="none"/>';
   const fan='<path d="M114 57V28" stroke="#374c70" stroke-width="8"/><g class="'+(on?'sxSpin':'')+'">'+
     many(4,k=>'<path transform="rotate('+90*k+' 114 26)" d="M114 26Q84 2 111 4Q125 4 114 26" fill="'+(on?'#8fffd2':'#c3e4ff')+'" stroke="#15314b" stroke-width="2"/>')+
     '<circle cx="114" cy="26" r="6" fill="#ffc754" stroke="#163b65" stroke-width="3"/></g>';
   const radio='<path d="M81 60 66 20M149 60 164 20" stroke="#a2cfff" stroke-width="6"/>'+
     many(2,k=>'<circle cx="'+(66+98*k)+'" cy="20" r="8" fill="'+(on?'#92ffc5':'#feb585')+'" stroke="#293051" stroke-width="3"/>')+
     (on?many(3,k=>'<path d="M'+(100-7*k)+' '+(35-8*k)+'q'+(14+7*k)+' -12 '+(28+14*k)+' 0" stroke="#a1ffd2" stroke-width="4" stroke-linecap="round" fill="none"/>'):'');
   function antenna(j){
     const common='<path d="M114 53V23" stroke="#9ac2e5" stroke-width="7"/>';
     const ink=on?'#afffcd':light;
     if(j===3)return common+'<path d="M116 0 97 23h14l-1 13 21-23h-14z" fill="'+ink+'" stroke="#183859" stroke-width="3"/>';
     if(j===4)return common+'<path d="M87 27Q114 52 141 27L114 9Z" stroke="#233a5c" stroke-width="4" fill="'+ink+'"/><circle cx="114" cy="10" r="8" fill="'+mid+'"/>';
     if(j===5)return radio;
     if(j===6)return common+'<path d="M114 1 120 13 134 15 124 25 126 38 114 32 102 38 104 25 94 15 108 13Z" fill="'+ink+'" stroke="#bf743c" stroke-width="3"/>';
     return common+many(3,k=>'<path d="M'+(103-k*6)+' '+(29-k*9)+'q'+(11+6*k)+' -10 '+(22+12*k)+' 0" fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-width="5"/>');
   }
   const eye=x=>on?'<path d="M'+(x-9)+' 87q9 -18 18 0" fill="none" stroke="'+shine+'" stroke-width="6" stroke-linecap="round"/>':
     '<ellipse cx="'+x+'" cy="83" rx="7" ry="10" fill="#b4efff"/><circle cx="'+(x-2)+'" cy="80" r="2.5" fill="#fff"/>';
   return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -5 228 199" aria-hidden="true">'+
    '<defs><linearGradient id="sxShell" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="'+light+'"/><stop offset=".53" stop-color="'+mid+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient>'+
    '<linearGradient id="sxScreen" x1=".4" y1="0" x2=".55" y2="1"><stop stop-color="#102943"/><stop offset="1" stop-color="#154a65"/></linearGradient>'+
    '<radialGradient id="sxGlow"><stop stop-color="#fff698"/><stop offset="1" stop-color="#ffb100" stop-opacity="0"/></radialGradient></defs>'+
    '<ellipse cx="113" cy="179" rx="80" ry="9" fill="#050e29" opacity=".68"/>'+
    (i<3?[lamp,fan,radio][i]:antenna(i))+
    many(2,k=>'<g transform="'+(k?'translate(228 0) scale(-1 1)':'')+'">'+
       '<rect x="63" y="145" width="40" height="34" rx="14" fill="#122842" stroke="#567597" stroke-width="3"/>'+
       '<path d="M70 123Q33 136 44 155" stroke="#1c3350" stroke-width="17" fill="none"/>'+
       '<path d="M70 121Q33 134 44 153" stroke="#96b7d6" stroke-width="7" fill="none"/>'+
       '<circle cx="44" cy="153" r="14" fill="url(#sxShell)" stroke="#132349" stroke-width="4"/>'+
       '<rect x="31" y="67" width="31" height="40" rx="13" stroke="#122746" stroke-width="4" fill="url(#sxShell)"/></g>')+
    '<rect x="64" y="101" width="100" height="62" rx="24" fill="url(#sxShell)" stroke="#142446" stroke-width="5"/>'+
    '<rect x="79" y="128" width="70" height="23" rx="8" fill="#102845" stroke="'+light+'" stroke-width="2"/>'+
    many(4,k=>'<rect x="'+(85+k*15)+'" y="133" width="12" height="13" rx="3" fill="'+(on?'#7ef9bb':'#496784')+'"/>')+
    '<rect x="43" y="42" width="142" height="82" rx="'+[32,21,39,17,36,26,36,22][i]+'" fill="url(#sxShell)" stroke="#0f2440" stroke-width="5"/>'+
    (signal?'<g transform="translate(174 45)">'+
      (on?'<circle r="36" fill="url(#sxGlow)"/>'+many(6,k=>'<path d="M0 -19v-6" transform="rotate('+60*k+')" stroke="#ffe792" stroke-width="3" stroke-linecap="round"/>'):'')+
      '<circle r="14" fill="'+(on?'#fff6a0':'#4a5162')+'" stroke="#13234d" stroke-width="4"/>'+
      '<circle r="11" fill="none" stroke="#ffca57" stroke-width="3"/><circle cx="-4" cy="-4" r="3" fill="#fff8dd"/></g>':'')+
    '<path d="M63 52Q72 47 96 49" stroke="white" fill="none" stroke-width="4" stroke-linecap="round" opacity=".72"/>'+
    '<rect x="55" y="57" width="118" height="55" rx="24" fill="url(#sxScreen)" stroke="#162746" stroke-width="4"/>'+
    '<path d="M59 86Q57 62 83 61H130L106 78Z" fill="#558bb5" opacity=".31"/>'+
    eye(84)+eye(144)+'<path d="M106 93q8 '+(on?11:4)+' 16 0" stroke="#b3faff" fill="none" stroke-width="3.8" stroke-linecap="round"/>'+
    '<path d="M66 96h7m82 0h7" stroke="#ff97a5" stroke-width="4" stroke-linecap="round" opacity=".86"/></svg>';
 }
 function sky(d){
   const pts=[[93,84],[320,84],[547,84],[438,274],[217,274]];
   const lit=GMQRadio.live(d);
   const link=(a,b,on)=>'<path d="M'+a.join(' ')+'L'+b.join(' ')+'" fill="none" stroke="'+(on?'#89ffe8':'#69a1ca')+'" stroke-width="'+(on?6:4)+'" stroke-dasharray="'+(on?'13 6':'5 10')+'" stroke-linecap="round"/>';
   return '<svg viewBox="0 0 640 374" preserveAspectRatio="none" aria-hidden="true">'+
    '<defs><radialGradient id="sxPlanet" cx=".75" cy=".25"><stop stop-color="#60ceff"/><stop offset=".55" stop-color="#287dc6"/><stop offset="1" stop-color="#142960"/></radialGradient><clipPath id="sxPlanetEdge"><circle cx="17" cy="361" r="112"/></clipPath></defs>'+
    many(120,j=>'<circle cx="'+((j*253.21)%640)+'" cy="'+((j*j*35.8)%374)+'" r="'+(j%4*.4+.55)+'" fill="#d6e4ff" opacity="'+(.18+j%5*.15)+'"/>')+
    many(4,i=>link(pts[i],pts[i+1],d.bots[i].won&&d.bots[i+1].won))+link(pts[4],[104,320],lit)+
    '<circle cx="17" cy="361" r="120" fill="#57e3ff" opacity=".16"/><circle cx="17" cy="361" r="112" fill="url(#sxPlanet)" stroke="#a8f6ff" stroke-width="4"/>'+
    '<g clip-path="url(#sxPlanetEdge)"><path d="M-5 245 17 256 34 275 23 282 49 293 43 305 12 317-6 312ZM98 290 82 297 64 294 54 315 67 328 56 339 64 348 78 343 88 363 107 365 131 334ZM-8 318 19 325 40 345 35 362 23 365 12 393-1 387Z" fill="#57ce9a"/>'+
    '<path d="M-25 299Q14 313 74 281M12 361Q59 358 124 320" stroke="white" opacity=".5" stroke-linecap="round" stroke-width="8" fill="none"/></g>'+
    '<text x="12" y="363" fill="white" font-size="25" font-weight="900" stroke="#102445" stroke-width="6" paint-order="stroke">Earth</text>'+
    (lit?'<circle cx="104" cy="320" r="12" fill="#fff58c" stroke="#193b67" stroke-width="3"/>':'')+'</svg>';
 }
 return {robot,sky};
}
