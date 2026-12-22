function asteroidRock(){return `
  <path d="M-14 -7L-3 -15 8 -13 15 -4 14 6 5 15 -8 13 -15 4Z" fill="#3f2736" stroke="#110e24" stroke-width="2"/>
  <path d="M-14 -7L-3 -15 8 -13 15 -4 12 5 4 12 -7 10 -15 4Z" fill="#b76240"/>
  <path d="M-14 -7L-3 -15 8 -13 12 -8 8 0 -3 7 -15 3Z" fill="#f19752"/>
  <path d="M-14 -7L-3 -15 8 -13 2 -10 -7 -9 -13 1Z" fill="#ffe8ae"/>
  <path d="M4 12L8 0 15 -4 12 5Z" fill="#914037"/>
  <circle cx="-4" cy="-4" r="4.1" fill="#ffbf76"/><ellipse cx="-4" cy="-5" rx="4" ry="3.6" fill="#a14a35"/>
  <circle cx="5" cy="4" r="2.6" fill="#79373b"/><circle cx="-6" cy="5" r="1.45" fill="#954432"/>
`}
// Each rock and each shield slot share an address. Keep both anchored
// to the top left in wave four so that changing the plan never moves a rock.
function asteroidSky(m,clue=false){
 const A=AsteroidField,f=A.field(m),state=A.mode(m),fit=state==='fit';
 const covered=state==='held'||state==='safe';
 const cols=fit||state==='safe'?A.limit.width:f.width;
 const rows=fit||state==='safe'?A.limit.rows:f.rows;
 const pitch=Math.min(70,418/cols,256/rows);
 const left=223-(cols-1)*pitch/2,top=151-(rows-1)*pitch/2;
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const plan=fit?m:covered?f:null;
 const label=f.rows+' rows of '+f.width+' rocks.'+(fit?
   ' Your shield plan has '+m.rows+(m.rows===1?' row':' rows')+' of '+m.width+(m.width===1?' cell.':' cells.'):
   covered?' Every rock has one shield cell.':'');
 const defs=`<defs>
 <radialGradient id="af-sky" cx=".13" cy=".03" r="1.07"><stop stop-color="#1f5380"/><stop offset=".68" stop-color="#0f2246"/><stop offset="1" stop-color="#070f2c"/></radialGradient>
 <linearGradient id="af-world" x2=".2" y2="1"><stop stop-color="#78edff"/><stop offset=".13" stop-color="#4374c7"/><stop offset=".36" stop-color="#213576"/><stop offset="1" stop-color="#151644"/></linearGradient>
 <linearGradient id="af-wing" x2=".2" y2="1"><stop stop-color="#fff8bd"/><stop offset=".45" stop-color="#ffb03f"/><stop offset="1" stop-color="#d34829"/></linearGradient>
 <linearGradient id="af-hull" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset=".5" stop-color="#c0e4ff"/><stop offset="1" stop-color="#43598b"/></linearGradient>
 <linearGradient id="af-glass" x2=".35" y2="1"><stop stop-color="#c2fcff"/><stop offset=".4" stop-color="#35d4e8"/><stop offset="1" stop-color="#155189"/></linearGradient>
 <g id="af-stone">
${asteroidRock()}
 </g></defs>`;
 const sky=`<rect width="570" height="302" fill="url(#af-sky)"/>
 <path d="M-10 94Q201 20 325 -10H194Q115 21 -10 48" fill="#5378e8" opacity=".11"/>
 ${repeat(99,i=>'<circle cx="'+((i*83+7)%569)+'" cy="'+((i*i*53+23)%302)+'" r="'+(.52+(i%4)*.42)+'" fill="#e0fcff" opacity="'+(.32+i%6*.08)+'"/>')}
 <path d="M282 310Q460 229 590 251V314" fill="url(#af-world)" stroke="#6fcdf4" stroke-width="2"/>
 <path d="M398 298Q491 269 574 269" fill="none" stroke="#b2ecff" opacity=".32" stroke-width="4"/>`;
 const ship=`<g transform="translate(493 148)">
 <path d="M24 -95Q-78 0 24 95" stroke="#3ceffe" stroke-opacity=".15" stroke-width="19" fill="none"/>
 <path d="M24 -95Q-78 0 24 95" stroke="${covered?'#86ffcd':'#67d0f9'}" stroke-width="${covered?8:4}" stroke-linecap="round" ${covered?'':'stroke-dasharray="10 10"'} fill="none"/>
 <path d="M41 -10L77 0 41 10" fill="#46e0fc"/><path d="M39 -6L66 0 39 6" fill="white"/>
 <g stroke="#07162f" stroke-width="4" stroke-linejoin="round">
 <path d="M7 0L37 -52 51 -49 44 -9 44 9 51 49 37 52Z" fill="url(#af-wing)"/>
 <rect x="32" y="-15" width="20" height="30" rx="5" fill="#395d7f"/>
 <path d="M-13 -5Q10 -28 42 -15V15Q10 28 -13 5Q-17 0 -13 -5Z" fill="url(#af-hull)"/>
 <path d="M-4 0Q4 -12 18 -11L22 -2 18 10Q4 12 -4 0Z" fill="url(#af-glass)"/>
 </g><path d="M31 -14V14" stroke="#fa8c29" stroke-width="6"/><path d="M6 -4L12 -7" stroke="white" stroke-width="3" stroke-linecap="round"/>
 </g>`;
 let scene='';
 if(clue&&!covered){
   scene+='<rect x="'+(left-pitch*.49)+'" y="'+(top-pitch*.49)+'" width="'+(f.width*pitch-.02*pitch)+'" height="'+(pitch*.98)+'" rx="9" fill="#ffbf35" fill-opacity=".21" stroke="#ffdd72" stroke-width="3"/>';
 }
 for(let r=0;r<f.rows;r++)for(let c=0;c<f.width;c++){
   scene+='<use class="af-rock" href="#af-stone" transform="translate('+(left+c*pitch)+' '+(top+r*pitch)+') scale('+pitch/44+') rotate('+((r*71+c*37)%106-53)+')"/>';
 }
 if(plan)for(let r=0;r<plan.rows;r++)for(let c=0;c<plan.width;c++){
   const hit=r<f.rows&&c<f.width;
   scene+='<rect class="af-slot'+(hit?' af-hit':'')+'" x="'+(left+(c-.445)*pitch)+'" y="'+(top+(r-.445)*pitch)+'" width="'+pitch*.89+'" height="'+pitch*.89+'" rx="'+pitch*.18+'" stroke-width="'+Math.max(2.5,pitch*.062)+'" '+(hit?'stroke="#75ffdf" fill="#29e9ca" fill-opacity=".12"':'stroke="#8fceff" stroke-dasharray="5 3" fill="#5097ef" fill-opacity=".17"')+'/>';
 }
 return '<svg class="af-window" viewBox="0 0 570 302" role="img" aria-label="'+label+'">'+defs+sky+ship+scene+'</svg>';
}
