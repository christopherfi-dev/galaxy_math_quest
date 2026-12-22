function routeSky(){
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const colors={1:'#ff8876',5:'#ffd465',10:'#eefbff',25:'#67ccff'};
 const names={1:'Red dwarf',5:'Yellow star',10:'White star',25:'Blue giant'};
 const facts={1:'Small and cooler than the Sun.',5:'Our Sun is one.',10:'Hotter than our Sun.',25:'Huge and very hot.'};
 const ring=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
 const at=(x,y,s,art)=>`<g transform="translate(${x},${y}) scale(${s})">${art}</g>`;
 function star(v){
   const c=colors[v],k=v===5?5:4;
   const body=v===1?ring(0,0,21,c):v===25?`<path fill="${c}" d="M0-28L21 0 0 28-21 0Z"/>`:
    `<polygon fill="${c}" points="${repeat(2*k,j=>{
      const a=Math.PI*j/k-Math.PI/2,r=j%2?12:28;
      return (r*Math.cos(a)).toFixed(1)+','+(r*Math.sin(a)).toFixed(1)+' ';
    })}"/>`;
   return `<g>${ring(0,0,38,c+'15')}${ring(0,0,30,c+'28')}${body}${ring(-4,-5,6,'#ffffff77')}</g>`;
 }
 function port(i){
   const panels=`<path d="M-50-15H50V15H-50Z" fill="#3970b5" stroke="#c2f5ff" stroke-width="3"/>
    <path d="M-49 0H49M-40-14V14M-28-14V14M40-14V14M28-14V14" stroke="#9fecff" stroke-width="1.7"/>`;
   const pod=`<rect x="-15" y="-24" width="30" height="51" rx="7" fill="#d9e9fe" stroke="#234677" stroke-width="3"/>
    <path fill="#f59838" d="M-15 6H15V19H-15Z"/>${ring(0,-7,9,'#152f55')}${ring(0,-7,6,'#76fff8')}`;
   if(!i)return `<g transform="rotate(-20)">${panels}${pod}<path stroke="#d6feff" stroke-width="3" d="M0-23V-39"/>
    ${ring(0,-39,7,'#ff9f6e')}${ring(0,-39,4,'#fff4b3')}</g>`;
   if(i===1)return `<g transform="rotate(32)">${panels}${pod}
    <path d="M-38-48Q0 13 38-48Z" fill="#9dcaed" stroke="#fff" stroke-width="3"/>
    <ellipse cy="-48" rx="38" ry="8" fill="#1d4670" stroke="#e7ffff" stroke-width="2"/>
    <path d="M-12-44L0-66L12-44" fill="none" stroke="white" stroke-width="3"/>${ring(0,-66,5,'#ffcc66')}</g>`;
   return `<g><circle r="43" fill="#152c58" stroke="#7e98c2" stroke-width="11"/>
   <circle r="43" fill="none" stroke="#aefcff" stroke-width="4" stroke-dasharray="8 5"/>
   ${panels}${pod}<path d="M-10-23L-8-50H8L10-23" fill="#8fdbe7"/>${ring(0,-50,5,'#ffac5e')}</g>`;
 }
 function background(){
   return `<defs>
   <radialGradient id="neb" cx="76%" cy="15%" r="85%"><stop stop-color="#374682"/><stop offset=".45" stop-color="#192353"/><stop offset="1" stop-color="#071734"/></radialGradient>
   <radialGradient id="world" cx="62%" cy="9%" r="85%"><stop stop-color="#387b9d"/><stop offset=".48" stop-color="#184375"/><stop offset="1" stop-color="#0d1e46"/></radialGradient></defs>
   <rect width="900" height="340" fill="url(#neb)"/>
   ${repeat(126,i=>ring((i*367+9)%899,(i*43+i*i*9+23)%337,i%9===0?1.8:.85,i%3?'#b1d7f076':'#fff9'))}
   <g opacity=".66" transform="rotate(-15 731 390)">
   <ellipse cx="731" cy="403" rx="256" ry="33" fill="none" stroke="#8cd2fa" stroke-width="10" opacity=".38"/>
   <circle cx="731" cy="423" r="164" fill="url(#world)" stroke="#70c7eb" stroke-width="4"/>
   <path d="M475 403a256 33 0 0 0 512 0" stroke="#81cdfc" fill="none" stroke-width="7" opacity=".44"/></g>`;
 }
 function draw(where,d,ship){
   const one=d.leg===0,finished=d.phase==='land',scale=one?1.36:1;
   const points=d.maps[d.leg].map((r,j)=>[[63,166],...r.map((v,i)=>{
     const x=one?310+i*265:176+i*(548/(r.length-1));
     return [x,one?125+i*32:(j?221:68)+(i%2?14:-4)];
   }),[830,166]]);
   let art=background();
   d.maps[d.leg].forEach((r,j)=>{
     const on=d.choice===j,track=points[j],c=on?'#ffd16a':'#94b7db';
     art+=`<polyline points="${track.join(' ')}" stroke="${c}" stroke-width="${on?5:3}" stroke-dasharray="${on?'12 9':'5 10'}" stroke-linecap="round" fill="none"/>`;
     r.forEach((v,i)=>{
       const [x,y]=track[i+1];
       art+=at(x,y,scale,star(v)+`<rect x="-34" y="31" width="68" height="47" rx="14" fill="#081834" stroke="${colors[v]}" stroke-width="2"/>
        <text y="65" class="${on?'addend':''}" text-anchor="middle" fill="${colors[v]}" font-size="36" font-weight="800">${v}</text>`);
     });
     if(!one)art+=at(58,j?277:52,1,`<circle r="26" fill="${on?c:'#111e40'}" stroke="${c}" stroke-width="3"/>
       <text y="11" text-anchor="middle" fill="${on?'#11263d':c}" font-size="32" font-weight="850">${j?'B':'A'}</text>`);
   });
   art+=at(830,166,1.08,port(d.leg));
   where.innerHTML=`<svg viewBox="0 0 900 340" preserveAspectRatio="none" role="img" aria-label="Star Map to ${GMQRoutes.ports[d.leg]}. ${d.maps[d.leg].map((r,i)=>(i?'B':'A')+': '+r.join(', ')).join('. ')}">${art}</svg>`;
   const pilot=window.document.createElement('img');
   pilot.src=ship;pilot.alt='Your ship';pilot.className='pilot';
   where.append(pilot);
   const move=(x,y,angle=0)=>{
     pilot.style.left=x/9+'%';pilot.style.top=y/3.4+'%';
     pilot.style.transform=`translate(-50%,-50%) rotate(${angle}deg)`;
   };
   move(finished?736:63,166);
   return {points,move};
 }
 return {draw,names,colors,facts,star,port};
}
