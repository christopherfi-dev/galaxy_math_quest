// Keep the drawings from the Navigation Bay scale study.
function cargoCrate(i){
const icons=[
'M21 14h18l-2 17H23z M26 11h8',
'M20 14h20v17H20z M25 17v11m5-11v11m5-11v11',
'M25 12h10m-8 0v7l-7 11h20l-7-11v-7m-8 12h10',
'M30 11Q15 28 30 32Q45 28 30 11Z',
'M22 30V19h16v11z M24 18l12-8M26 24h2m6 0h.1',
'M20 29l11-11q-2-7 6-7l-4 4 3 3 4-4q-1 8-7 7L23 32z',
'M30 12a10 10 0 1 1-.1 0M30 19a3 3 0 1 1-.1 0',
'M32 10L22 23h7l-1 10 11-14h-8z',
'M20 27v-6a10 10 0 0 1 20 0v6l-5 4H25z M24 18h12v7H24z',
'M19 14l7-3 8 3 7-3v18l-7 3-8-3-7 3zM26 11v18m8-15v18',
'M29 17q-12-6-8 8 4 10 9 5 6 5 9-5 4-14-10-8m1 0q0-6 6-6'
];
 const color=CargoLift.required.includes(i)?'#ffbc56':['#63dfd7','#88baff','#d6a8fc'][i%3];
 return `<svg viewBox="0 0 60 44" aria-hidden="true"><rect x="3" y="5" width="54" height="34" rx="5" fill="${color}" stroke="#071e34" stroke-width="2"/><path d="M7 8h46" stroke="#fff" opacity=".5" stroke-width="3"/><path d="M6 35h48M13 6v30M47 6v30" stroke="#102837" stroke-width="4" opacity=".35"/><path d="${icons[i]}" stroke="#14334a" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" fill="none"/></svg>`;
}
