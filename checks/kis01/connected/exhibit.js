// The wall and the case share these models. No gradients with document-wide IDs:
// several rooms and a close-up can show the same model at the same time.
function exhibitIcon(system,index){
 const colour=PTIER[index][1], ink='#08172d', navy='#1e3b62', steel='#7291b1',
       silver='#bdd6e9', light='#f5ffff', glow='#75ffff';
 const path=(d,fill,stroke=ink,w=2.4)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
 const paint=(d,c)=>path(d,c,'none');
 const line=(d,c=ink,w=2)=>path(d,'none',c,w);
 const disc=(x,y,r,c,b=ink,w=2.4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
 const turn=(a,s)=>`<g transform="rotate(${a} 50 50)">${s}</g>`;
 const pair=s=>s+`<g transform="translate(100 0) scale(-1 1)">${s}</g>`;
 const ring=(n,s)=>Array.from({length:n},(_,i)=>turn(360*i/n,s)).join('');
 const lens=(x,y,r)=>disc(x,y,r,steel)+disc(x,y,r*.76,navy)+disc(x,y,r*.54,colour,'none')
    +disc(x-r*.14,y-r*.16,r*.31,light,'none')+disc(x+r*.23,y+r*.24,r*.09,light,'none');
 const star=paint('M50 30L54 45 68 50 54 54 50 70 46 54 32 50 46 45Z',light);
 const whiteShine=paint('M42 21L21 42 21 30Z',light);
 let model;
 if(system==='Shield'){
   const shield=[
    'M50 10L86 22 78 33 83 40 71 66 50 90 29 66 17 40 22 33 14 22Z',
    'M50 7Q67 17 85 18Q85 69 50 92Q15 69 15 18Q33 17 50 7Z',
    'M15 13H29V21H40V10H60V21H71V13H85V66L72 79 50 89 28 79 15 66Z',
    'M50 5L67 19 84 15 81 44 70 71 50 93 30 71 19 44 16 15 33 19Z'
   ][index];
   const face=[
     pair(path('M13 38L32 49 44 74 22 59Z',silver)+line('M20 46L31 54',light,3))
       +path('M50 20L66 41 50 74 34 41Z',navy)+paint('M50 26V65L60 42Z',colour)+disc(50,42,5,light),
     path('M50 20L74 27Q72 60 50 78Q28 60 26 27Z',navy)+pair(path('M22 30L50 48V66L24 47Z',colour))
       +line('M25 34L50 50 75 34',light,2.8)+lens(50,44,11),
     pair(path('M10 31H31V73L10 63Z',steel)+path('M10 31H26V57L10 51Z',colour)
       +line('M14 37H22',light,3)+disc(20,61,2,ink,'none'))
       +path('M33 29H67V67L50 78 33 67Z',navy)+line('M39 39H61M39 50H61M39 61H61',colour,6)
       +line('M40 38H49M40 49H49M40 60H49',light),
     pair(path('M30 30L4 20 10 39 22 45 9 42 17 56 34 60Z',silver)
       +paint('M12 29L27 36 28 40 14 34ZM17 48L29 52 29 56 20 52Z',light))
       +path('M50 16L58 37 77 34 63 51 66 69 50 60 34 69 37 51 23 34 42 37Z',navy)
       +disc(50,47,11,colour)+star
   ][index];
   model=path(shield,colour,ink,4)+path(shield,'none',silver,1.8)
     +`<path d="M50 11V86L70 65 79 38 77 24Z" fill="${ink}" opacity=".21"/>`
     +(index<2?whiteShine:'')+face;
 }else if(system==='Engine Core'){
   const cap=path('M26 14L33 9H67L74 14V23H26Z',steel)+line('M32 15H64',light,3)
     +line('M38 21H62',ink,3);
   model=[
     pair(path('M30 20H19L12 30V68L24 76 29 63Z',steel)+line('M17 34V53',glow,4))
       +disc(50,50,35,colour)+line('M25 40Q28 30 42 25',light,4)
       +ring(3,path('M44 27L41 11H59L56 27Z',silver)+line('M47 17H53'))
       +lens(50,50,21)+turn(30,line('M33 50H67',glow,2)),
     pair(path('M30 26L13 35V67L30 75Z',steel)+line('M16 42H24M16 50H24M16 58H24',navy,4))
       +path('M25 17H75V83H25Z',colour)+paint('M63 21H71V80H63Z',navy)
       +line('M32 23V75',light,4)+cap+turn(180,cap)
       +line('M28 33H72M28 67H72',ink,3)+lens(50,50,18),
     pair(path('M30 16L10 32V68L30 84 38 73V26Z',colour)
       +path('M14 34L25 24V75L14 65Z',navy)+line('M19 36V61',glow,4))
       +path('M50 5L76 50 50 95 24 50Z',silver)+path('M50 16L68 50 50 84 32 50Z',colour)
       +paint('M50 21V79L37 50Z',light)+lens(50,50,13),
     ring(6,path('M40 20L50 4 60 20 53 35 43 31Z',colour)+line('M49 13L45 21',light,3))
       +disc(50,50,34,steel)+disc(50,50,29,navy)+ring(8,path('M42 26H58L54 33H46Z',colour,ink,1.4))
       +disc(50,50,16,colour)+star
   ][index];
 }else if(system==='Navigation'){
   const needle=path('M50 23L58 50 50 77 42 50Z',light)+paint('M44 51H56L50 71Z',colour)+disc(50,50,4,silver);
   const stand=path('M16 77L28 69H72L84 77V89H16Z',steel)+path('M16 80H84V90H16Z',navy)
     +line('M35 85H65',colour,4)+pair(disc(23,85,2,light,'none'));
   model=[
     disc(50,13,9,silver)+disc(50,13,4,ink)
       +disc(50,53,35,colour)+disc(50,53,26,navy)
       +ring(8,line('M50 21V26',light,2.5))
       +line('M13 53H87M50 27V78',steel)+turn(43,needle),
     ring(4,path('M39 21L50 6 61 21Z',silver))+disc(50,50,34,colour)
       +disc(50,50,27,navy)+ring(12,line('M50 26V30',silver))
       +turn(90,needle)+turn(20,needle)+disc(50,50,4,light),
     stand+path('M13 14H87L92 21V60L85 67H15L8 60V21Z',colour)
       +path('M15 21H85V60H15Z',navy)
       +line('M33 22V59M50 22V59M67 22V59M16 34H84M16 47H84',steel,1)
       +line('M23 51L40 32 58 47 76 29',glow,3)
       +[[23,51],[40,32],[58,47],[76,29]].map(([x,y])=>disc(x,y,4,light,ink,1.4)).join(''),
     stand+disc(50,42,34,colour)+disc(50,42,28,navy)
       +line('M50 15C26 21 26 63 50 69C74 63 74 21 50 15ZM23 42H77M50 15V69',steel)
       +path('M24 36C-23 63 12 81 69 46C101 27 100 12 80 18C121 15 8 86 12 54Z',colour,ink,1.3)
       +disc(74,39,6,light)+paint('M43 19L46 29 56 32 46 35 43 46 40 35 30 32 40 29Z',light)
   ][index];
 }else if(system==='Weapons'){
   const barrel=path('M38 43H89V57H38Z',steel)+line('M55 47H81',light,3)
     +path('M73 41H88L92 46V54L88 59H73Z',colour)+line('M86 45V55',ink,3);
   const twin=`<g transform="translate(0 -10)">${barrel}</g><g transform="translate(0 10)">${barrel}</g>`;
   const turret=[
    barrel+path('M9 45L24 35H61L55 61 22 67 9 57Z',colour)+line('M29 40H52',light,3),
    twin+path('M12 33H57L65 43V57L57 67H12L6 50Z',colour)
      +line('M19 39H50',light,3)+line('M54 48L49 59M61 48L56 59',navy,3),
    path('M15 41V25L35 31H77Q90 35 97 50Q90 65 77 69H35L15 75V59Z',colour)
      +path('M72 31Q89 34 97 50Q89 66 72 69Z',silver)+line('M36 37H67',light,4)
      +path('M6 40H53V60H6Z',navy)+line('M44 46V54',glow,4),
    twin+path('M6 46L15 24 63 22 46 39 69 50 46 61 63 78 15 76Z',colour)
      +line('M19 30H47M19 70H47',light,3)+disc(33,50,20,steel)+disc(33,50,15,navy)
      +`<g transform="translate(-17 0)">${star}</g>`
   ][index];
   model=path('M24 59H51L57 78 66 83V90H11V83L18 78Z',steel)
     +line('M21 83H55',navy,4)+turn(-35,turret+(index===3?'':lens(32,51,13)));
 }else{
   const bolt=path('M57 24L33 54H47L41 77 68 43H54Z',light);
   const plug=path('M39 21V9H61V21Z',silver)+line('M45 13H55',light,2);
   model=[
    plug+turn(180,plug)+path('M33 16H67L77 29V71L67 84H33L23 71V29Z',colour)
      +line('M25 33H75M25 67H75',navy,5)+line('M32 27L36 22H52',light,3)
      +disc(50,50,21,navy)+bolt,
    plug+path('M25 18H75L80 23V85L75 90H25L20 85V23Z',colour)
      +line('M27 74V26H60',light,4)+line('M74 27V75',navy,3)
      +path('M20 78H80V86L75 91H25L20 86Z',steel)+line('M34 84H65',navy,3)+bolt,
    ring(6,path('M37 27L38 11H62L63 27Z',steel)+line('M43 16H57',light,3))
      +disc(50,50,34,colour)+ring(8,line('M50 19V23',light,4))
      +disc(50,50,24,navy)+bolt,
    pair(path('M9 34L17 23H29L38 33V74L31 82H17L9 74Z',steel)
      +path('M10 37H29V70H10Z',colour)+line('M16 42V62',light,3))
      +plug+path('M30 18H70V30L78 40V66L70 76V87H30V76L22 66V40L30 30Z',colour)
      +line('M36 24H61',light,3)+line('M37 81H63',navy,4)+disc(50,52,22,navy)+bolt
   ][index];
 }
 return `<svg viewBox="0 0 100 100" role="img" aria-label="${PVER[system][index][0]}" stroke-linejoin="round" stroke-linecap="round">${model}</svg>`;
}

// An inspection compares ship bonuses only. It never opens the reward or rolls a draw.
function showExhibit(system){
 const page=window.document;
 if(page.getElementById('exhibit'))return;
 const jobs={
   'Engine Core':'It starts your engine for takeoff.',
   Navigation:'This guide helps you find a planet called Voltara.',
   Shield:'It blocks rocks in space.',
   Weapons:'Why fire two cannons together? Try one on Nia’s model.',
   Power:'It powers your lights and radio.'
 };
 const parts=PVER[system],standard=parts[1];
 const heart='<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="#ff8785" d="M10 18C7 15 1 11 1 6Q3 -1 10 4Q17 -1 19 6C19 11 13 15 10 18Z"/></svg>';
 const target='<svg viewBox="0 0 20 20" aria-hidden="true" stroke="#84e9ff" stroke-width="2" fill="none"><circle cx="10" cy="10" r="6.6"/><circle cx="10" cy="10" r="1"/><path d="M10 0V6M10 14V20M0 10H6M14 10H20"/></svg>';
 const dialog=page.createElement('dialog');
 dialog.id='exhibit';
 dialog.setAttribute('aria-labelledby','exhibit-name');
 dialog.setAttribute('aria-describedby','exhibit-job');
 dialog.innerHTML=`
   <div class="ex-bar">
    <h2 id="exhibit-name">${system}</h2>
    <button type="button" class="ex-back" autofocus><svg viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2L3 10L10 18" stroke="#ffda86" stroke-width="4" fill="none"/></svg>Back to bay</button>
   </div>
   <p id="exhibit-job">${jobs[system]}</p>
   <div class="ex-key">
    <span><span>${heart} HP = health points</span>Stay in a card battle longer.</span>
    <span><span>${target} AP = attack points</span>Hit harder in a card battle.</span>
   </div>
   <div class="ex-case">
    ${parts.map(([name,hp,ap],i)=>`
      <button type="button" data-variant="${i}" aria-pressed="false" style="--tier:${PTIER[i][1]}"
        aria-label="${name}, ${hp} health points, ${ap} attack points">
       <span class="ex-model">${exhibitIcon(system,i)}</span>
       <strong>${name}</strong>
       <span class="ex-stats"><span>${heart} ${hp} HP</span><span>${target} ${ap} AP</span></span>
      </button>`).join('')}
   </div>
   <div id="ex-comparison" class="ex-read" role="status" aria-atomic="true">Tap a picture to compare.</div>
   <button type="button" class="ex-rule" aria-controls="ex-comparison" aria-expanded="false"></button>`;
 const cards=dialog.querySelectorAll('[data-variant]');
 const read=dialog.querySelector('.ex-read');
 // This sign only explains the rule. No draw, part choice or task starts here.
 const info=dialog.querySelector('.ex-rule');
 const course=system==='Engine Core'?engineCourse:system==='Shield'?shieldCourse:null;
 const report=system==='Engine Core'?engineReport:shieldReport;
 const label=course?.state().choice?'About my part':course?.count()===3?'Where do I get mine?':course?'How can I earn one?':'Can I earn this today?';
 let comparison=read.innerHTML;
 function explain(open){
   info.setAttribute('aria-expanded',String(open));
   info.textContent=open?'Back to comparison':label;
   if(open){
     const a=course?.state();
     if(!course)read.textContent='This is practice. Today you can earn the Engine Core and Shield Generator.';
     else if(a.choice)read.textContent=report();
     else if(a.boosted)read.textContent='Your new draw has '+a.bag[3]+' gold cards out of 10. See Coach Rae to choose Standard or draw once.';
     else if(course.count()===3)read.textContent=report()+' You can take Standard or try one Lucky Draw.';
     else read.textContent=(course===engineCourse?'Finish three Engine tasks. ':'Finish three Shield tasks. ')+
       (course===engineCourse?engineClue():shieldClue());
   }
   else read.innerHTML=comparison;
 }
 explain(false);
 info.onclick=()=>explain(info.getAttribute('aria-expanded')!=='true');
 cards.forEach((button,i)=>{
   button.onclick=()=>{
     cards.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
     const [,hp,ap]=parts[i];
     const compare=(a,b)=>a===b?'same':Math.abs(a-b)+(a>b?' more':' fewer');
     comparison=i===1?`<b>${standard[0]}</b> adds ${hp} HP and ${ap} AP to your ship.`:
       `<b>Compared with Standard</b> ${compare(hp,standard[1])} HP · ${compare(ap,standard[2])} AP`;
     if(system==='Navigation'){
       if(i===0)comparison+=' An astrolabe helps you use the stars to find your way.';
       if(i===2)comparison+=' A cartographer makes maps.';
     }
     explain(false);
   };
 });
 dialog.querySelector('.ex-back').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 page.body.append(dialog);
 dialog.showModal();
}
