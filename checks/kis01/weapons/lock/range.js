// Side view of the same enclosed simulator in Launch Bay and at the controls.
// The wall offers a play button until the safety test earns both stars.
function rangePicture(grid,small=false,shot=false){
 const ready=grid?.open, hit=ready&&grid.tested;
 const id=small?'wallRange':'nearRange';
 const fill=k=>'url(#'+id+k+')';
 const bevel=(k,a,b)=>`<linearGradient id="${id+k}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const two=fn=>[44,112].map(y=>fn(y)).join('');
 const lit=hit?'#ffdc68':ready?'#66ffda':'#ffb351';
 const star='<path d="M0 -22L6 -8L21 -7L10 4L14 20L0 12L-14 20L-10 4L-21 -7L-6 -8Z" fill="#ffe374" stroke="#fe9716" stroke-width="3"/>';
 const tag=ready?
  '<circle r="27" fill="#083c52" stroke="#67ffdf" stroke-width="4"/><path d="M-14 -9L0 13L14 -9" stroke="#76ffe3" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" fill="none"/>':
  small?'<circle class="rangePlay" r="29" fill="#ffdb6e" stroke="#fff3c7" stroke-width="3"/><path d="M-9 -16L17 0L-9 16Z" stroke="#153350" fill="#153350" stroke-width="4" stroke-linejoin="round"/>':
  '<path d="M-15 -6V-17A15 15 0 0 1 15 -17V-6" stroke="#193451" stroke-width="15" fill="none"/><path d="M-15 -6V-17A15 15 0 0 1 15 -17V-6" stroke="#ecf8ff" stroke-width="8" fill="none"/><rect x="-27" y="-11" width="54" height="42" rx="8" fill="#ffc14b" stroke="#422734" stroke-width="4"/><path d="M-22 -4H22" stroke="#ffe591" stroke-width="4"/><circle cy="6" r="7" fill="#492636"/><path d="M0 6V19" stroke="#492636" stroke-width="7"/>';
 return `<svg class="rangeScene${shot?' firing':''}" ${small?'width="100" height="100" preserveAspectRatio="none" aria-hidden="true"':'role="img" aria-label="'+(hit?'Two gold stars on the targets.':ready?'A green V on the unlocked practice cannons.':'A closed lock on two practice cannons facing two targets.')+'"'} viewBox="0 0 434 156">
 <defs>${bevel('case','#5382a1','#263c62')}${bevel('glass','#061328','#24416b')}${bevel('shell','#fff7df','#ff9140')}${bevel('metal','#c4e7fa','#457599')}${bevel('red','#ff9267','#cd3043')}</defs>
 <rect x="2" y="2" width="430" height="152" rx="23" fill="${fill('case')}" stroke="#071622" stroke-width="4"/>
 <rect x="10" y="9" width="414" height="138" rx="16" fill="${fill('glass')}" stroke="#9bbfd9" stroke-width="2"/>
 <path d="M14 78H420M239 12V144M311 12V144" stroke="#7497c4" stroke-width="1.2" opacity=".28"/>
 <path d="M201 13H231L183 143H153ZM241 13H254L206 143H193Z" fill="white" opacity=".055"/>
 <path d="M21 34V21H53M389 21H414V34M414 121V136H389M21 121V136H53" stroke="#57759c" stroke-width="3" fill="none"/>
 ${two(y=>`<g transform="translate(0 ${y})">
  <path d="M133 0H362" stroke="#75b6d4" stroke-dasharray="6 8" stroke-width="2" opacity=".55"/>
  <g class="rangeBarrel" stroke="#061931" stroke-width="3">
   <rect x="85" y="-11" width="69" height="22" rx="3" fill="${fill('metal')}"/>
   <path d="M109 -7V7M118 -7V7M127 -7V7" stroke="#2a5069"/>
   <rect x="138" y="-16" width="22" height="32" rx="5" fill="${fill('shell')}"/>
   <rect x="155" y="-13" width="11" height="26" rx="4" fill="#244062"/>
   <path d="M162 -8V8" stroke="${lit}" stroke-width="4"/>
  </g>
  <g transform="translate(364 0)"><circle r="30" fill="${fill('metal')}" stroke="#081127" stroke-width="3"/>
   <circle r="25" fill="${hit?'#173e56':fill('red')}"/>
   ${hit?'<g class="rangeStar">'+star+'</g>':'<circle r="17" fill="#fff1d6"/><circle r="9" fill="#ff5146"/><circle r="3" fill="#fffde6"/>'}
  </g>
  ${shot?'<g class="rangeBeam" stroke-linecap="round"><path d="M165 0H357" stroke="#42eafa" stroke-width="13" opacity=".6"/><path d="M165 0H357" stroke="#fffef5" stroke-width="5"/></g>':''}
 </g>`)}
 <rect x="34" y="25" width="74" height="106" rx="25" fill="${fill('shell')}" stroke="#061835" stroke-width="5"/>
 <rect x="45" y="37" width="52" height="82" rx="14" fill="#102945" stroke="#c17247" stroke-width="3"/>
 <g transform="translate(71 77) scale(${small?1.32:1})">${tag}</g>
 <path d="M209 8H269M209 148H269" stroke="${lit}" stroke-width="5" stroke-linecap="round"/>
 </svg>`;
}
