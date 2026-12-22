// One view throughout the repair. Energy is read from the same model that
// moves the units. The pilot's orange ship stays parked in Arrival Dock.
function repairPicture(m,action=''){
 const {complete,sections}=ShuttleRepair,limit=m.full/sections;
 const tapping=m.phase==='share'&&m.method==='tap';
 const fixed=complete(m),move=m.phase==='balance',locate=move||m.phase==='find';
 const interactive=locate||tapping;
 const coord=(r,t)=>[210+r*Math.sin(t),200-r*Math.cos(t)].map(n=>n.toFixed(2)).join(' ');
 const arc=(r,t,u)=>'M'+coord(r,t)+' A'+r+' '+r+' 0 0 1 '+coord(r,u);
 const names=['Upper right','Right','Bottom','Left','Upper left'];
 const low=Math.min(...m.levels);
 const light= fixed?'#7affc8':'#74dcff';
 const cells=m.levels.map((value,i)=>{
   const mid=(i+.5)*2*Math.PI/5,half=Math.PI/5-.014,l=mid-half,r=mid+half;
   const base=arc(170,l,r)+' L'+coord(94,r)+' A94 94 0 0 0 '+coord(94,l)+'Z';
   const [x,y]=coord(132,mid).split(' ');
   const chosen=m.from===i;
   const gap=locate&&value===low;
   const tint=chosen?'#ffd470':gap?'#ff8668':fixed?'#83ffcd':'#95ecff';
   const paint=chosen?'held':gap?'weak':fixed?'full':'blue';
   // A dark break in the outside edge is the weak spot. Close the break
   // only when all five sections have the same charge.
   const rim=gap?arc(174,l,mid-.21)+' '+arc(174,mid+.21,r):arc(174,l,r);
   // Each dot is a new unit. No empty slots or preset stopping point give away the share.
   const added=m.groups[i];
   const dots=tapping?Array.from({length:added},(_,j)=>{
     const row=Math.floor(j/18),column=j%18;
     const count=Math.min(18,added-row*18);
     const angle=mid+(column-(count-1)/2)*(count>12 ? .063 : .083);
     const [cx,cy]=coord(row?194:183,angle).split(' ');
     return '<circle class="sr-dot" cx="'+cx+'" cy="'+cy+'" r="5.4" fill="#ffda68" stroke="#573818" stroke-width="1.3"/>';
   }).join(''):'';
   const label=names[i]+' section, '+value+(value===1?' unit':' units')+(tapping?', plus '+added:'');
   const role=interactive?'role="button" tabindex="0"'+(move?' aria-pressed="'+chosen+'"':''):'role="img"';
   return `<g class="sr-sector${chosen?' chosen':''}" data-sector="${i}" ${role} aria-label="${label}">
     <path class="sr-plate" d="${base}" fill="url(#sr-${paint})" stroke="${tint}" stroke-width="2"/>
     ${tapping?'':`<path d="${arc(101,l+.05,r-.05)}" stroke="#061e36" stroke-width="7" fill="none" stroke-linecap="round"/>
     ${value?`<path d="${arc(101,l+.05,l+.05+(2*half-.1)*value/limit)}" fill="none" stroke="${tint}" stroke-width="6" stroke-linecap="round"/>`:''}
     `}
     <path d="${rim}" stroke="${tint}" stroke-linecap="round" stroke-width="6" fill="none" opacity=".9"/>
     ${gap?`<g transform="rotate(${(i+.5)*72} 210 200)">
       <path d="M175 29L193 41L204 34L217 47L226 36L245 29" stroke="#ff9467" stroke-width="4" fill="none"/>
       <path d="M188 8l13 11m15 3l10 -11m-18 5l-1 -9" stroke="#ffcf75" stroke-width="4" stroke-linecap="round"/></g>`:''}
     <text class="sr-level" x="${x}" y="${Number(y)+(tapping?-4:12)}" text-anchor="middle" fill="${chosen?'#122b45':'#fff'}">${value}</text>
     ${tapping?`<text class="sr-plus" x="${x}" y="${Number(y)+25}" text-anchor="middle" fill="#ffe079">+${added}</text>${dots}`:''}
   </g>`;
 }).join('');
 const rock=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">
   <path d="M-20 -7L-8 -19L9 -18L20 -6L15 12L0 19L-17 10Z" fill="url(#sr-stone)" stroke="#241f36" stroke-width="2"/>
   <path d="M-17 -6L-7 -16L9 -15L2 -10L-10 -3Z" fill="#ebba85"/>
   <ellipse cx="6" cy="0" rx="8" ry="6" fill="#665365"/><circle cx="-7" cy="6" r="3" fill="#51425b"/>
 </g>`;
 const strike=action==='test'?Array.from({length:5},(_,i)=>`<g transform="rotate(${(i+.5)*72} 210 200)">
  <g class="sr-impact" style="animation-delay:${i*.12}s">${rock(210,9,.72)}</g>
  <path class="sr-bounce" style="animation-delay:${i*.12+.25}s" d="M183 28Q210 34 237 28" fill="none" stroke="#fffbc6" stroke-width="9" stroke-linecap="round"/></g>`).join(''):'';
 return `<svg class="sr-dial ${action==='send'?'sr-charge':''}" viewBox="0 0 420 400" role="group" aria-label="Shuttle 3 and its five shield sections">
 <defs>
  ${[['blue','#205b86','#11395d'],['weak','#9c3f44','#512339'],['held','#ffe795','#ffb84e'],['full','#127969','#113d50'],['stone','#c09471','#594462'],['fin','#5fd7e6','#20618e']].map(([id,a,b])=>`<linearGradient id="sr-${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}
  <linearGradient id="sr-metal"><stop stop-color="#6188ac"/><stop offset=".27" stop-color="#f2f8ff"/><stop offset=".5" stop-color="#fff6df"/><stop offset="1" stop-color="#668fae"/></linearGradient>
  <radialGradient id="sr-cabin" cx=".3" cy=".15" r=".9"><stop stop-color="#d4ffff"/><stop offset=".32" stop-color="#54cedf"/><stop offset="1" stop-color="#113664"/></radialGradient>
  <radialGradient id="sr-glow"><stop stop-color="#143d5c"/><stop offset=".76" stop-color="#0b1a36"/><stop offset=".88" stop-color="${light}" stop-opacity=".26"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
 </defs>
 <circle cx="210" cy="200" r="200" fill="url(#sr-glow)"/>
 <circle cx="210" cy="200" r="187" fill="none" stroke="${light}" stroke-dasharray="1 7" stroke-width="3" opacity=".55"/>
 ${rock(45,47,.85)}${rock(74,23,.36)}${rock(371,331,.67)}${rock(395,297,.32)}${rock(363,69,.44)}
 ${cells}
 <g aria-hidden="true" pointer-events="none">
 <circle cx="210" cy="200" r="89" fill="#081931" stroke="#4e7898" stroke-width="2"/>
 <g transform="translate(210 200)" stroke="#071b38" stroke-width="3" stroke-linejoin="round">
  <ellipse rx="51" ry="72" fill="#134770" opacity=".46"/>
  ${[-1,1].map(s=>`<g transform="scale(${s} 1)">
   <path d="M9 -27L61 13Q68 19 67 43L10 35Z" fill="url(#sr-fin)"/>
   <path d="M23 -10L59 19L60 29L24 12Z" stroke="none" fill="#ffc36a"/>
   <path d="M28 44Q37 ${fixed?'88':'66'} 45 44" fill="#60eaf6" stroke="#258ac8"/>
   <rect x="27" y="-11" width="19" height="57" rx="9" fill="url(#sr-metal)"/>
   <rect x="25" y="31" width="23" height="13" rx="4" fill="#4486b5"/>
   <path d="M29 23h15" stroke="#f48036" stroke-width="6"/>
  </g>`).join('')}
  <path d="M0 -77Q-33 -53 -21 33L-31 54L0 48L31 54L21 33Q33 -53 0 -77" fill="url(#sr-metal)"/>
  <path d="M-18 -48Q0 -59 18 -48L13 -60L0 -76L-12 -61Z" fill="#ff9c56"/>
  <path d="M0 -46Q-17 -39 -15 -15Q0 -6 15 -15Q17 -39 0 -46" fill="url(#sr-cabin)"/>
  <path d="M-8 -22Q-9 -32 -2 -36" fill="none" stroke="white" stroke-linecap="round"/>
  <path d="M-20 27H20" stroke="#e67334" stroke-width="8"/>
  <text x="0" y="14" font-size="20" font-weight="900" font-family="system-ui" text-anchor="middle" fill="#193554" stroke="none">03</text>
 </g></g>
 ${strike}
 </svg>`;
}
