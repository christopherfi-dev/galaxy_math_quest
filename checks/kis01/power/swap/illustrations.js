// Original workshop characters. The appliance and the robot react to the same state.
function swapArt(){
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const palettes=[['#ffef9a','#ffac29','#b9582a'],['#a4fcff','#42b4ed','#3052ac'],['#ffa9bb','#eb548a','#963976']];
 function robot(i,on){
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
   const eye=x=>on?'<path d="M'+(x-9)+' 87q9 -18 18 0" fill="none" stroke="'+shine+'" stroke-width="6" stroke-linecap="round"/>':
     '<ellipse cx="'+x+'" cy="83" rx="7" ry="10" fill="#b4efff"/><circle cx="'+(x-2)+'" cy="80" r="2.5" fill="#fff"/>';
   return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -5 228 199" aria-hidden="true">'+
    '<defs><linearGradient id="sxShell" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="'+light+'"/><stop offset=".53" stop-color="'+mid+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient>'+
    '<linearGradient id="sxScreen" x1=".4" y1="0" x2=".55" y2="1"><stop stop-color="#102943"/><stop offset="1" stop-color="#154a65"/></linearGradient>'+
    '<radialGradient id="sxGlow"><stop stop-color="#fff698"/><stop offset="1" stop-color="#ffb100" stop-opacity="0"/></radialGradient></defs>'+
    '<ellipse cx="113" cy="179" rx="80" ry="9" fill="#050e29" opacity=".68"/>'+
    [lamp,fan,radio][i]+
    many(2,k=>'<g transform="'+(k?'translate(228 0) scale(-1 1)':'')+'">'+
       '<rect x="63" y="145" width="40" height="34" rx="14" fill="#122842" stroke="#567597" stroke-width="3"/>'+
       '<path d="M70 123Q33 136 44 155" stroke="#1c3350" stroke-width="17" fill="none"/>'+
       '<path d="M70 121Q33 134 44 153" stroke="#96b7d6" stroke-width="7" fill="none"/>'+
       '<circle cx="44" cy="153" r="14" fill="url(#sxShell)" stroke="#132349" stroke-width="4"/>'+
       '<rect x="31" y="67" width="31" height="40" rx="13" stroke="#122746" stroke-width="4" fill="url(#sxShell)"/></g>')+
    '<rect x="64" y="101" width="100" height="62" rx="24" fill="url(#sxShell)" stroke="#142446" stroke-width="5"/>'+
    '<rect x="79" y="128" width="70" height="23" rx="8" fill="#102845" stroke="'+light+'" stroke-width="2"/>'+
    many(4,k=>'<rect x="'+(85+k*15)+'" y="133" width="12" height="13" rx="3" fill="'+(on?'#7ef9bb':'#496784')+'"/>')+
    '<rect x="43" y="42" width="142" height="82" rx="'+[32,21,39][i]+'" fill="url(#sxShell)" stroke="#0f2440" stroke-width="5"/>'+
    '<path d="M63 52Q72 47 96 49" stroke="white" fill="none" stroke-width="4" stroke-linecap="round" opacity=".72"/>'+
    '<rect x="55" y="57" width="118" height="55" rx="24" fill="url(#sxScreen)" stroke="#162746" stroke-width="4"/>'+
    '<path d="M59 86Q57 62 83 61H130L106 78Z" fill="#558bb5" opacity=".31"/>'+
    eye(84)+eye(144)+'<path d="M106 93q8 '+(on?11:4)+' 16 0" stroke="#b3faff" fill="none" stroke-width="3.8" stroke-linecap="round"/>'+
    '<path d="M66 96h7m82 0h7" stroke="#ff97a5" stroke-width="4" stroke-linecap="round" opacity=".86"/></svg>';
 }
 return {robot};
}
