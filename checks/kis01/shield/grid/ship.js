// A model freighter inside the Shield Bay simulator. All power cells live
// in the rows below, so the picture introduces no second set to count.
function gridShip(step,cargo=false){
 const active=step===3,testing=step===1||step===2;
 const glow=active?'#68ffc9':testing?'#ffc77b':'#65dcff';
 const stars=Array.from({length:58},(_,i)=>
   '<circle cx="'+(i*113%491)+'" cy="'+((i*i*17+23*i+7)%137)+'" r="'+(.6+i%4*.3)+'" opacity="'+(.3+i%6*.13)+'"/>').join('');
 return `<svg class="eg-ship" role="img" aria-label="${cargo?'Cargo':'Practice'} ship. ${active?'Backup shield on.':testing?'Testing the backup plan.':'Shield on.'}" viewBox="0 0 492 144" preserveAspectRatio="xMidYMid slice">
 <defs>
  <linearGradient id="eg-sky" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#091830"/><stop offset=".57" stop-color="#23356a"/><stop offset="1" stop-color="#60488f"/></linearGradient>
  <linearGradient id="eg-planet" x1="0" y1="0" x2=".68" y2=".85"><stop stop-color="#ffdd96"/><stop offset=".38" stop-color="#f59b86"/><stop offset=".66" stop-color="#b55a94"/><stop offset="1" stop-color="#582f78"/></linearGradient>
  <linearGradient id="eg-steel" x1="0" y1="0" x2="0" y2="1"><stop stop-color="white"/><stop offset=".5" stop-color="#c6e3ee"/><stop offset=".52" stop-color="#89a6c3"/><stop offset="1" stop-color="#355485"/></linearGradient>
  <linearGradient id="eg-glass" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#c9feff"/><stop offset=".38" stop-color="#52cfe8"/><stop offset="1" stop-color="#143962"/></linearGradient>
  <radialGradient id="eg-dome"><stop offset=".5" stop-color="${glow}" stop-opacity="0"/><stop offset=".88" stop-color="${glow}" stop-opacity=".16"/><stop offset="1" stop-color="${glow}" stop-opacity=".63"/></radialGradient>
 </defs>
 <rect width="492" height="144" fill="url(#eg-sky)"/>${cargo?'<rect width="492" height="144" fill="#042b45" opacity=".56"/>':''}<g fill="#fff">${stars}</g>
 <g transform="${cargo?'translate(418 39) rotate(20) scale(.82)':'translate(60 39) rotate(-24)'}">
  <circle r="28" fill="url(#eg-planet)"/>
  <path d="M-20 -20Q-6 -14 20 -19M-27 -8Q-10 -3 27 -6" stroke="#ffe8b9" opacity=".35" stroke-width="4" fill="none"/>
  <path d="M-29 -6C-98 0 -15 16 39 5Q65 0 29 -6" fill="none" stroke="#ffc1c4" stroke-width="4"/>
 </g>
 <path d="M337 146Q407 88 512 72V155Z" fill="#1b3059" stroke="#88c7fa" stroke-width="4"/>
 <path d="M372 144L435 116L460 117L488 99L506 98V148Z" fill="#334674"/>
 <ellipse cx="246" cy="72" rx="151" ry="64" fill="url(#eg-dome)" stroke="${glow}" stroke-width="${active?5:3}" ${testing?'stroke-dasharray="13 7"':''}/>
 <path d="M132 40Q169 17 229 16M324 121Q359 114 376 95" stroke="#effeff" opacity=".73" stroke-linecap="round" stroke-width="3" fill="none"/>
 <g class="eg-freighter" stroke="#0a1b35" stroke-linejoin="round" stroke-width="3">
  ${cargo?`<path d="M174 50Q129 52 111 67Q144 78 175 76M175 87Q135 85 123 94Q142 105 175 101" fill="#79dfff" stroke="#3774b7"/>
  <path d="M157 67L126 66L157 58M159 97L136 94L159 90" fill="#faffff" stroke="none"/>
  <path d="M174 91L159 42L173 28L202 48H290L288 99Z" fill="#248887"/>
  <path d="M161 72H288L300 44H326L349 64L368 74V91L334 103H178Z" fill="url(#eg-steel)"/>
  <path d="M296 68L306 49H325L345 66Z" fill="url(#eg-glass)"/>
  <path d="M321 50L330 66M293 73H354" fill="none" stroke="#19395c"/>
  <path d="M187 86H285L301 78H368V91L334 103H183Z" fill="#37b7a9"/>
  <path d="M201 93H284L300 86H350" fill="none" stroke="#a2ffef" stroke-width="4"/>
  <path d="M209 99H282L270 108H216Z" fill="#456c87"/>
  <path d="M168 49H204V98H166Z" fill="url(#eg-steel)"/>
  <path d="M176 52H157V75H176M176 84H160V101H176" fill="#4c7899"/>
  <path d="M156 55V71M159 87V99" stroke="#a7fffa" stroke-width="5"/>
  <rect x="202" y="39" width="84" height="43" rx="6" fill="#f59547"/>
  <path d="M208 45H280M208 77H280" stroke="#ffdc7a" stroke-width="4"/>
  <path d="M218 40V81M270 40V81" stroke="#754338" stroke-width="6"/>
  <path d="M235 65L244 54L253 65M244 57V71" stroke="#fff5bf" fill="none" stroke-width="5"/>
  <path d="M358 83H366" stroke="${glow}" stroke-width="5"/>`:`
  <path d="M178 63Q148 54 114 72Q144 90 178 81" fill="#3bc7ff" stroke="#2884d1"/>
  <path d="M181 68L129 72L181 77" stroke="none" fill="#dcffff"/>
  <path d="M193 73L162 31L185 32L239 61L291 55Q321 53 331 66L351 71Q372 79 338 88L298 91L241 91L194 112L175 109L204 83Z" fill="#ee854b"/>
  <path d="M190 61L248 60L274 42L300 42L328 61L346 65Q372 74 346 84L301 91H184Z" fill="url(#eg-steel)"/>
  <path d="M268 58L280 46H299L321 60Z" fill="url(#eg-glass)"/>
  <path d="M296 46L308 60M263 65H333" stroke="#1d4870"/>
  <path d="M324 77L326 88L348 84L354 76Z" fill="#ffaf41" stroke="none"/>
  <path d="M195 61V90H167L163 56H193Z" fill="url(#eg-steel)"/>
  <path d="M165 62H154V83H166" fill="#3377ac"/>
  <path d="M169 70L191 72M208 72H252" stroke="#f29f42" stroke-width="8"/>
  <path d="M217 79H287L239 108H195Z" fill="url(#eg-steel)"/>
  <path d="M201 99H246L234 107H196Z" fill="#ffac4d" stroke="none"/>
  <path d="M275 74H310" stroke="#234069" stroke-width="8" stroke-linecap="round"/>
  <path d="M276 73H307" stroke="${glow}" stroke-width="3" stroke-linecap="round"/>
 ` }
 </g></svg>`;
}
