// Original instrument drawings. Keep the map geometry identical to the tap surface.
function signalPictures(){
 const times=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
 const sky=(w,h)=>'<rect width="100%" height="100%" fill="url(#sigSky)"/>'+
   times(145,i=>'<circle cx="'+(i*127.14%w)+'" cy="'+((i*i*233.7+19)%h)+'" r="'+(.4+i%4*.26)+'" fill="#e7f3ff" opacity="'+(.25+i%8*.093)+'"/>');
 const glow=(id,colour)=>'<radialGradient id="'+id+'"><stop stop-color="'+colour+'"/><stop offset="1" stop-color="'+colour+'" stop-opacity="0"/></radialGradient>';
 const defs='<defs><linearGradient id="sigSky" x2=".8" y2="1"><stop stop-color="#091431"/><stop offset=".47" stop-color="#183459"/><stop offset="1" stop-color="#081127"/></linearGradient>'+
   glow('sigFire','#ff8236')+glow('sigCool','#6fc7ff')+glow('sigHaze','#8958cc')+
   '<radialGradient id="sigSun" cx=".38" cy=".3" r=".66"><stop stop-color="#ffffe1"/><stop offset=".57" stop-color="#ffe365"/><stop offset=".9" stop-color="#ff982f"/><stop offset="1" stop-color="#fffcc2"/></radialGradient>'+
   '<linearGradient id="sigMetal" x2=".1" y2="1"><stop stop-color="#ffffcf"/><stop offset=".3" stop-color="#ffcc52"/><stop offset="1" stop-color="#da672a"/></linearGradient>'+
   '<radialGradient id="sigLens"><stop stop-color="#207ac5"/><stop offset=".55" stop-color="#09244e"/><stop offset=".94" stop-color="#3d94ae"/><stop offset="1" stop-color="#62edff"/></radialGradient></defs>';
 function camera(){
   const panel='<rect x="68" y="-19" width="86" height="54" rx="4" fill="#263b86" stroke="#98dbff" stroke-width="4"/><path d="M71 8H153M90 -18V33M111 -18V33M132 -18V33" stroke="#7194f4" stroke-width="2"/>';
   return '<svg viewBox="0 0 500 274" role="img" aria-label="A gold space camera with a blue lens and two solar panels">'+defs+sky(500,274)+
   '<circle cx="410" cy="323" r="224" fill="url(#sigHaze)"/><path d="M212 275Q319 189 501 206V275" fill="#21468b" stroke="#a7e3ff" stroke-width="3"/><path d="M261 275Q340 208 501 211V275" fill="#101b49"/>'+
   '<g transform="translate(242 142) rotate(-12)"><path d="M-77 7H77" stroke="#9dbdd6" stroke-width="14"/>'+panel+'<g transform="scale(-1 1)">'+panel+'</g>'+
   '<path d="M38 -41L51 -79" stroke="#fff7cc" stroke-width="5"/><circle r="7" cx="51" cy="-79" fill="#80ffec"/>'+
   times(3,i=>'<path d="M62 -94Q'+(78+i*13)+' -84 '+(68+i*14)+' -63" fill="none" stroke="#77fff3" stroke-width="3" opacity="'+(1-i*.26)+'" transform="translate('+(i*10)+' '+(-i*4)+')"/>')+
   '<rect x="-55" y="-42" width="113" height="103" rx="22" fill="#8b452b" stroke="#081328" stroke-width="5"/><rect x="-58" y="-52" width="112" height="102" rx="21" fill="url(#sigMetal)" stroke="#fff4b0" stroke-width="3"/><rect x="-51" y="-45" width="20" height="8" rx="4" fill="#83452f"/><circle cx="40" cy="-38" r="5" fill="#83ffcf" stroke="#67452b" stroke-width="3"/>'+
   '<circle r="41" fill="#101e31" stroke="#ffeaaa" stroke-width="4"/><circle r="33" fill="url(#sigLens)" stroke="#395778" stroke-width="4"/><circle r="14" fill="#04152b"/><ellipse cx="-12" cy="-15" rx="11" ry="6" transform="rotate(-28 -12 -15)" fill="#e0ffff"/><circle cx="13" cy="13" r="4" fill="#73d2ff"/></g></svg>';
 }
 function photo(){
   return '<svg viewBox="0 0 500 320" role="img" aria-label="A photo from the camera. A bright gold star over a dark planet. A much smaller light glows at the right.">'+defs+sky(500,320)+
    '<ellipse cx="340" cy="159" rx="336" ry="90" fill="url(#sigHaze)" transform="rotate(-24 340 159)"/>'+
    '<circle cx="178" cy="130" r="225" fill="url(#sigFire)"/><g transform="translate(178 130)">'+
    times(86,i=>'<path transform="rotate('+i*360/86+')" d="M-1 -72L0 -'+(96+53*Math.sin(i*751)**2)+'L2 -72" fill="#ffb760" opacity=".23"/>')+
    times(14,i=>'<path transform="rotate('+i*79+')" d="M-32 -68Q-19 -'+(115+i%5*5)+' 5 -76T34 -63" fill="none" stroke="#ffb253" stroke-width="2" opacity=".76"/>')+
    '<circle r="81" fill="url(#sigSun)" stroke="#fff8be" stroke-width="3"/>'+
    times(47,i=>'<path d="M-13 -'+(18+i%6*10)+'q12 -5 23 0" transform="rotate('+i*132+')" stroke="#ff9c45" fill="none" opacity=".2" stroke-width="3"/>')+'</g>'+
    '<g transform="translate(333 104)"><circle r="84" fill="url(#sigCool)"/><path d="M0 -45L4 -5L47 0L4 4L0 42L-4 4L-46 0L-4 -5Z" fill="#9fefff"/><circle r="15" fill="#91e6ff" stroke="#ebffff" stroke-width="2"/><circle r="10" fill="#edffff"/></g>'+
    '<path d="M0 261Q260 159 500 301V320H0Z" fill="#0a1732" stroke="#ffdb89" stroke-width="4"/><path d="M0 267Q260 167 500 308V326H0Z" fill="#050c21" stroke="#b94555" stroke-width="6"/></svg>';
 }
 function chart(d){
   const M=GMQSignal,k=M.day(d),X=i=>50+44*i,Y=i=>470-44*i,origin=p=>'translate('+X(p[0])+' '+Y(p[1])+')';
   const grid=times(11,i=>'<path d="M'+X(i)+' 30V470M50 '+Y(i)+'H490" stroke="'+(i===0?'#a5dbe7':i===5?'#568aaa':'#3e6889')+'" stroke-width="'+(i===0?3:1.4)+'"/>'+
    '<text x="'+X(i)+'" y="501">'+i+'</text><text x="24" y="'+(Y(i)+8)+'">'+i+'</text>');
   const trail=[d.home,...d.stops];
   const line='<polyline points="'+trail.map(p=>X(p[0])+','+Y(p[1])).join(' ')+'" stroke="#67ebd8" fill="none" stroke-width="4" stroke-linejoin="round"/>';
   const station='<g transform="'+origin(d.home)+'"><rect x="-14" y="-14" width="28" height="28" rx="6" fill="#9bf9ed" stroke="#051329" stroke-width="3"/><path d="M-7 -8V8M-6 1L6 -8M-3 -2L7 8" fill="none" stroke="#0a3c49" stroke-width="4"/></g>';
   const marker=d.marks.at(-1);
   const ring=marker?'<g transform="'+origin(marker)+'"><circle r="17" stroke="#ffc84e" stroke-width="5" fill="#ffbb3920"/><circle r="4" fill="#ffdf73"/></g>':'';
   const last='<g transform="'+origin(M.here(d))+'">'+(k?'<circle r="18" fill="none" stroke="#8cfff1" stroke-width="3"/>':
    '<circle r="38" fill="url(#sigFire)"/><path d="M0 -23L6 -7L23 -7L10 4L14 21L0 11L-14 21L-10 4L-23 -7L-6 -7Z" fill="#ffd05c" stroke="#ffffb6" stroke-width="3"/>')+'</g>';
   // Each crossing owns the whole half-interval on every side.
   const taps=k?times(121,i=>'<rect data-point="'+i%11+','+Math.floor(i/11)+'" x="'+(X(i%11)-22)+'" y="'+(Y(Math.floor(i/11))-22)+'" width="44" height="44" fill="transparent"/>'):'';
   return '<svg viewBox="0 0 520 520" class="sigGrid" role="img" aria-label="Map from zero to ten across and up. KIS is at '+M.pair(d.home)+'.">'+defs+sky(520,520)+
    '<g text-anchor="middle" fill="#ebfaff" font-size="23" font-weight="700">'+grid+'</g>'+line+station+
     d.stops.map(p=>'<circle transform="'+origin(p)+'" r="9" fill="#95fff2" stroke="#08203a" stroke-width="3"/>').join('')+last+ring+taps+'</svg>';
 }
 return {camera,photo,chart};
}
