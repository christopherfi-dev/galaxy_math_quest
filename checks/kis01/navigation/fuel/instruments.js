function fuelInstruments(){
 const paints=['#ff9379','#65e0b8','#ffca65','#c1a2ff','#68caff'];
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const svg=(w,h,art)=>`<svg aria-hidden="true" viewBox="0 0 ${w} ${h}">${art}</svg>`;
 const moon=i=>{
   const c=paints[i],shade=['#922e47','#126567','#a74a25','#5c3fa0','#24539b'][i];
   return svg(108,90,`<defs><radialGradient id="coat${i}" cx=".31" cy=".2" r=".88">
    <stop stop-color="#fff9ec"/><stop offset=".3" stop-color="${c}"/><stop offset=".72" stop-color="${shade}"/><stop offset="1" stop-color="#0e1b38"/></radialGradient>
    <clipPath id="disk${i}"><circle cx="54" cy="45" r="34"/></clipPath></defs>
    <g transform="rotate(${[-22,18,-13,8,-30][i]} 54 45)">
    <ellipse cx="54" cy="45" rx="53" ry="11" stroke="${c}" stroke-width="3.5" fill="none"/>
    <circle cx="54" cy="45" r="34" fill="url(#coat${i})" stroke="${c}" stroke-width="1.8"/>
    <g clip-path="url(#disk${i})">
     <path d="M15 18Q39 36 95 22M7 65Q43 56 95 75" fill="none" stroke="${c}" opacity=".45" stroke-width="5"/>
     ${repeat(4,j=>`<circle cx="${34+(j*17+13*i)%43}" cy="${18+(j*i*9+j*13)%49}" r="${2+j*1.8}" fill="${shade}" opacity=".28"/>`)}
    </g>
    <path d="M1 45a53 11 0 0 0 106 0" stroke="${c}" fill="none" stroke-width="4"/>
    <path d="M4 47Q44 64 100 50" stroke="#fff4cb" fill="none" stroke-width="1.4" opacity=".83"/></g>`);
 };
 const station=svg(100,90,`<g transform="rotate(-16 50 45)"><circle cx="50" cy="44" r="32" fill="#102344" stroke="#a6c3e1" stroke-width="8"/>
   <circle cx="50" cy="44" r="31" fill="none" stroke="#5af4ed" stroke-width="3" stroke-dasharray="7 6"/>
   <path d="M2 34h96v20H2Z" stroke="#cbf0fb" stroke-width="2" fill="#416995"/>
   <path d="M12 34V54M23 34V54M77 34V54M88 34V54M2 44H98" stroke="#b6fff1"/>
   <rect x="37" y="14" width="26" height="62" fill="#ebf4ff" rx="8"/><path fill="#e48c44" d="M37 52h26v13H37Z"/>
   <circle cx="50" cy="35" r="9" fill="#19567a"/><circle cx="50" cy="35" r="6" fill="#73fff1"/></g>`);
 const pump=svg(100,90,`<path d="M63 40Q78 35 78 61T91 60V29L83 19" stroke="#a7e8ed" stroke-width="5" fill="none" stroke-linejoin="round"/>
   <rect x="16" y="7" width="52" height="71" rx="9" fill="#4cd1ad" stroke="#cffff0" stroke-width="3"/>
   <rect x="22" y="14" width="40" height="29" rx="4" fill="#103752"/>
   <path d="M28 36L33 29M42 30V20M55 36L51 29" stroke="#e6ffff" stroke-width="3"/>
   <path d="M42 37L47 24" stroke="#ffb24b" stroke-width="4"/>
   <rect x="9" y="73" width="66" height="10" rx="4" fill="#bfedee"/>
   <path d="M25 55H58M25 63H58" stroke="#156077" stroke-width="4"/>`);
 const world=svg(100,90,`<defs><radialGradient id="blueSea" cx=".31" cy=".25" r=".85">
   <stop stop-color="#8cf5ff"/><stop offset=".47" stop-color="#359bde"/><stop offset="1" stop-color="#162265"/></radialGradient></defs>
   <circle cx="50" cy="45" r="36" fill="url(#blueSea)" stroke="#9ce6ff" stroke-width="2"/>
   <path d="M19 32L32 18L51 17L55 29L44 32L42 43L33 42L30 49L19 41ZM51 53L67 41L75 48L72 62L55 75L48 64ZM64 17L78 28L71 33L61 26Z" fill="#9cdb8c"/>
   <path d="M24 26Q38 39 66 29M28 56Q48 65 62 56" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".66"/>`);
 const stars=svg(900,220,repeat(112,i=>`<circle cx="${(13+i*377)%893}" cy="${(i*i*19+i*7)%213}" r="${i%10?1:2}" fill="${i%4?'#9ecbfb':'#ffffff'}" opacity=".61"/>`));
 return {paints,moon,station,pump,world,stars};
}
