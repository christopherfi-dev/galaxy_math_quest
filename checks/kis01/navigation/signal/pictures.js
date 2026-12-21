// Original instrument drawings. Keep the map geometry identical to the tap surface.
function signalPictures(){
 const times=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
 const sky=(w,h)=>'<rect width="100%" height="100%" fill="url(#sigSky)"/>'+
   times(145,i=>'<circle cx="'+(i*127.14%w)+'" cy="'+((i*i*233.7+19)%h)+'" r="'+(.4+i%4*.26)+'" fill="#e7f3ff" opacity="'+(.25+i%8*.093)+'"/>');
 const glow=(id,colour)=>'<radialGradient id="'+id+'"><stop stop-color="'+colour+'"/><stop offset="1" stop-color="'+colour+'" stop-opacity="0"/></radialGradient>';
 const defs='<defs><linearGradient id="sigSky" x2=".8" y2="1"><stop stop-color="#091431"/><stop offset=".47" stop-color="#183459"/><stop offset="1" stop-color="#081127"/></linearGradient>'+
   glow('sigFire','#ff8236')+glow('sigHaze','#8958cc')+
   '<linearGradient id="sigMetal" x2=".1" y2="1"><stop stop-color="#ffffcf"/><stop offset=".3" stop-color="#ffcc52"/><stop offset="1" stop-color="#da672a"/></linearGradient>'+
   '<radialGradient id="sigLens"><stop stop-color="#207ac5"/><stop offset=".55" stop-color="#09244e"/><stop offset=".94" stop-color="#3d94ae"/><stop offset="1" stop-color="#62edff"/></radialGradient></defs>';
 function drone(){
   const panel='<rect x="68" y="-19" width="86" height="54" rx="4" fill="#263b86" stroke="#98dbff" stroke-width="4"/><path d="M71 8H153M90 -18V33M111 -18V33M132 -18V33" stroke="#7194f4" stroke-width="2"/>';
   return '<svg viewBox="0 0 500 274" role="img" aria-label="Scout, a gold drone with a blue lens and two solar panels">'+defs+sky(500,274)+
   '<circle cx="410" cy="323" r="224" fill="url(#sigHaze)"/><path d="M212 275Q319 189 501 206V275" fill="#21468b" stroke="#a7e3ff" stroke-width="3"/><path d="M261 275Q340 208 501 211V275" fill="#101b49"/>'+
   '<g transform="translate(242 142) rotate(-12)"><path d="M-77 7H77" stroke="#9dbdd6" stroke-width="14"/>'+panel+'<g transform="scale(-1 1)">'+panel+'</g>'+
   '<path d="M38 -41L51 -79" stroke="#fff7cc" stroke-width="5"/><circle r="7" cx="51" cy="-79" fill="#80ffec"/>'+
   times(3,i=>'<path d="M62 -94Q'+(78+i*13)+' -84 '+(68+i*14)+' -63" fill="none" stroke="#77fff3" stroke-width="3" opacity="'+(1-i*.26)+'" transform="translate('+(i*10)+' '+(-i*4)+')"/>')+
   '<rect x="-55" y="-42" width="113" height="103" rx="22" fill="#8b452b" stroke="#081328" stroke-width="5"/><rect x="-58" y="-52" width="112" height="102" rx="21" fill="url(#sigMetal)" stroke="#fff4b0" stroke-width="3"/><rect x="-51" y="-45" width="20" height="8" rx="4" fill="#83452f"/><circle cx="40" cy="-38" r="5" fill="#83ffcf" stroke="#67452b" stroke-width="3"/>'+
   '<circle r="41" fill="#101e31" stroke="#ffeaaa" stroke-width="4"/><circle r="33" fill="url(#sigLens)" stroke="#395778" stroke-width="4"/><circle r="14" fill="#04152b"/><ellipse cx="-12" cy="-15" rx="11" ry="6" transform="rotate(-28 -12 -15)" fill="#e0ffff"/><circle cx="13" cy="13" r="4" fill="#73d2ff"/></g></svg>';
 }
 // Build a small distant spiral behind the chart. The selectable dots are
 // larger, sit exactly on the grid and have a dark outline.
 function galaxy(){
   const dust=times(205,i=>{
     const r=(i%41)*4.75,a=r*.021+(i%3)*2.094+Math.sin(i*321)*.21;
     return '<circle cx="'+(r*Math.cos(a)).toFixed(1)+'" cy="'+(r*Math.sin(a)).toFixed(1)+'" r="'+(1+i%4)+'" fill="'+['#ffd3ff','#92adff','#cf95ff'][i%3]+'" opacity=".33"/>';
   });
   return '<defs>'+glow('sBlue','#237ceb')+glow('sPink','#df6aba')+glow('sStar','#ffc151')+
    '<radialGradient id="sJade" cx=".32" cy=".18" r=".83"><stop stop-color="#e6ffee"/><stop offset=".4" stop-color="#58edcf"/><stop offset=".75" stop-color="#147bae"/><stop offset="1" stop-color="#1c326a"/></radialGradient>'+
    '<radialGradient id="sCoral" cx=".25" cy=".22" r=".8"><stop stop-color="#fff6ab"/><stop offset=".6" stop-color="#fa826f"/><stop offset="1" stop-color="#992761"/></radialGradient>'+
    '<radialGradient id="sLilac" cx=".26" cy=".23" r=".78"><stop stop-color="#d9e5ff"/><stop offset=".6" stop-color="#9774f7"/><stop offset="1" stop-color="#352265"/></radialGradient></defs>'+
    '<path fill="#070e2e" d="M0 0H530V510H0Z"/><circle cx="112" cy="337" r="256" fill="url(#sBlue)" opacity=".42"/>'+
    '<circle cx="353" cy="84" r="249" fill="url(#sigHaze)" opacity=".55"/>'+
    '<g transform="translate(367 151) rotate(-32) scale(1.3 .52)"><ellipse rx="250" ry="220" fill="url(#sPink)" opacity=".38"/>'+
    dust+'<ellipse rx="119" ry="90" fill="url(#sigHaze)"/><ellipse rx="52" ry="31" fill="url(#sPink)"/><ellipse rx="13" ry="8" fill="#ffe6ff" opacity=".65"/></g>'+
    times(175,i=>'<circle cx="'+(i*113.47%530).toFixed(1)+'" cy="'+((i*i*139.1+28)%510).toFixed(1)+'" r="'+(.42+i%4*.24)+'" fill="white" opacity=".68"/>')+
    '<g transform="translate(107 105) rotate(-24)" opacity=".67"><ellipse rx="51" ry="13" fill="none" stroke="#aea1df" stroke-width="5"/><circle r="32" fill="url(#sLilac)"/><path d="M-51 0A51 13 0 0 0 51 0" stroke="#e2c8ff" stroke-width="5" fill="none"/></g>';
 }
 const backdrop=galaxy();
 function beacon(i,gold){
   const ball=['sJade','sCoral','sLilac','sJade'][i%4];
   if(gold)return '<circle r="47" fill="url(#sStar)"/><path d="M0 -23L6 -7L23 -7L10 4L14 21L0 11L-14 21L-10 4L-23 -7L-6 -7Z" fill="#ffd05c" stroke="#ffffb6" stroke-width="3"/>';
   return '<circle r="19" fill="#091932" stroke="#fff" stroke-width="2"/><circle r="16" fill="url(#'+ball+')"/>'+
    (i%2===0?'<g transform="rotate(-25)"><path d="M-16 -5C-58 6 46 16 17 -4" stroke="#bfeaff" stroke-width="3" fill="none"/></g>':
     '<path d="M-12 -7Q1 2 16 1M-14 1Q-4 8 10 10" stroke="#fff1cf" stroke-width="3" opacity=".5" fill="none"/>');
 }
 function chart(d){
   const M=GMQSignal,X=i=>51+44*i,Y=i=>474-44*i,at=([x,y])=>'translate('+X(x)+' '+Y(y)+')';
   const active=!d.waiting&&M.remaining(d)>0,selected=active&&d.across;
   const [gx,gy]=M.goal(d)||[];
   const assist=active&&M.assisted(d);
   const mark=d.miss;
   const axisY=Y(0),axisX=X(0),col=X(gx);
   const grid=times(11,i=>'<path d="M'+X(i)+' 34V474M51 '+Y(i)+'H491" fill="none" stroke="#8fbfee" opacity=".47" stroke-width="1.6"/>');
   const dots=times(110,i=>'<circle cx="'+X(i%11)+'" cy="'+Y(1+Math.floor(i/11))+'" r="4.5" fill="#deeeff" stroke="#18375d" stroke-width="1.6"/>');
   const route=d.stops.length>1?'<polyline points="'+d.stops.map(p=>X(p[0])+','+Y(p[1])).join(' ')+'" stroke="#122842" stroke-width="9" fill="none" stroke-linejoin="round"/><polyline points="'+d.stops.map(p=>X(p[0])+','+Y(p[1])).join(' ')+'" stroke="#7affdc" stroke-width="4.5" fill="none" stroke-dasharray="8 7" stroke-linecap="round"/>':'';
   const trail=d.stops.map((p,i)=>'<g transform="'+at(p)+'">'+beacon(i,i===d.signals.length-1)+'</g>').join('');
   let guide='';
   if(selected){
     guide='<path d="M'+col+' 34V474" stroke="#39d5ff" opacity=".32" stroke-width="28" stroke-linecap="round"/>'+
       '<path d="M'+col+' 450V34" stroke="#8bf6ff" stroke-width="4"/>'+
       times(10,i=>'<circle cx="'+col+'" cy="'+Y(i+1)+'" r="8.5" fill="#a4f3ff" stroke="#063157" stroke-width="3"/>');
   }
   // A voluntary worked hint counts the spaces in sequence on the active axis.
   const steps=assist?times(selected?gy:gx,i=>'<g class="sigCount" style="animation-delay:'+i*.38+'s" transform="'+at(selected?[gx,i+1]:[i+1,0])+'"><circle r="19" fill="none" stroke="#ffcb64" stroke-width="4"/></g>'):'';
   const current=mark||(!active?d.stops.at(-1):null);
   const trace=current?'<path d="M'+axisX+' '+Y(current[1])+'H'+X(current[0])+'V'+axisY+'" fill="none" stroke="'+(mark?'#ffbc82':'#ffdd87')+'" stroke-width="2.5" stroke-dasharray="5 4"/>':'';
   const highlight=active&&!selected&&M.guided(d);
   const row='<rect x="29" y="452" width="484" height="44" rx="16" fill="'+(highlight?'#164d77':'#0b2444')+'" stroke="'+(highlight?'#93e6ff':'#4b739c')+'" stroke-width="2"/>';
   const labels=times(11,i=>{
     const hot=selected&&gx===i,lit=hot||(current&&current[0]===i),colour=hot?'#9bf3fe':mark?'#ffc387':'#ffe192';
     const side=i?'<text x="19" y="'+(Y(i)+9)+'" fill="'+(current&&current[1]===i?colour:'#ffe398')+'">'+i+'</text>':'';
     return side+(lit?'<rect x="'+(X(i)-19)+'" y="455" width="38" height="38" rx="11" fill="'+colour+'"/>':'')+
       '<text x="'+X(i)+'" y="483" fill="'+(lit?'#0b2638':'#b7f2ff')+'">'+i+'</text>';
   });
   const miss=mark&&mark[1]?'<g transform="'+at(mark)+'"><circle r="15" fill="#441f3f" stroke="#ffc486" stroke-width="4"/><path d="M-5 -5L5 5M-5 5L5 -5" stroke="#ffe4bf" stroke-linecap="round" stroke-width="3"/></g>':'';
   const taps=active?times(121,i=>'<rect data-point="'+i%11+','+Math.floor(i/11)+'" x="'+(X(i%11)-22)+'" y="'+(Y(Math.floor(i/11))-22)+'" width="44" height="44" fill="transparent"/>'):'';
   return '<svg viewBox="0 0 530 510" class="sigGrid" role="img" aria-label="Scout’s map. Zero is at the bottom left. Blue numbers go across. Gold numbers go up.">'+defs+backdrop+grid+dots+route+trace+trail+guide+row+
    '<g text-anchor="middle" font-size="25" font-weight="800">'+labels+'</g>'+steps+miss+taps+'</svg>';
 }
 return {drone,chart};
}
