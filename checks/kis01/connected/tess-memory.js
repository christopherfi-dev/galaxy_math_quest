// V3. A visit, a flight and the two main stories have independent lifetimes.
// Reading a menu never advances a story. Each choice commits before the next tap.
const TessMemory=(()=>{
 const inRange=(n,a,b)=>n>=a&&n<=b;
 const naming=['The Crumb','Star Duck','Little Comet'];
 const flightEnds=[101,102,125,126];
 const bootEnds=[38,88,89,93,122];
 const atLou=[34,35,68,69];
 const topic=id=>inRange(id,1,21)||inRange(id,39,60)||[90,113,115,116,117,118].includes(id)?'count':
   inRange(id,75,87)||[119,120].includes(id)?'gift':
   inRange(id,95,105)||[108,109,125,126].includes(id)?'trip':
   id===124?'menu':'pipe';

 function restore(old={}){
   // Do not interpret v1's string page names or a crew flight as v3 progress.
   // Retain the original named ship, including its hand-made decoration.
   if(old?.version!==3){
     const kept=old?.ship&&typeof old.name==='string';
     return kept?{version:3,ship:true,name:old.name,detail:old.detail}:{version:3};
   }
   const m={...old};
   for(const k of ['count','pipe','gift','trip']){
     if(!Number.isInteger(m[k])||!tessPages[m[k]]||topic(m[k])!==k)delete m[k];
   }
   return m;
 }
 function move(m,from,to){
   if(from==='store'&&to!=='store'&&m.letter==='sent')m.letter='arrived';
   if(from==='store'&&to==='survey')m.climbed=true;
 }
 function enter(m,id){
   if(id===124)return;
   if(!tessPages[id])throw Error('No Tess box '+id);
   m.met=true;
   const key=topic(id);
   m[key]=id;
   if([14,58].includes(id))m.flight=id===14?'early':'one';
   if([16,47,57].includes(id))m.draft=id;
   if([17,118].includes(id)&&!m.letter)m.letter='sent';
   // The envelope is visible at 20. The child has only read it at 21.
   if(id===21)m.letter='read';
   if([33,67].includes(id))m.errand=id;
   if([35,69].includes(id)){m.report=id===35?36:70;delete m.errand}
   if([37,71,72].includes(id)){m.knowsLou=true;delete m.report}
   if(bootEnds.includes(id)){
     m.resolved=true;
     delete m.report;delete m.errand;
   }
   if([78,79,80].includes(id)&&!m.ship){
     m.name=naming[id-78];m.ship=true;m.miloShip=true;
   }
   if(id===83)m.ladderKnown=true;
   if([97,108,103,109].includes(id))m.launch=[108,109].includes(id)?'one':'early';
   if(flightEnds.includes(id)){m.lastTrip=id;delete m.trip}
 }
 function countdown(id){
   if([1,2,39].includes(id))return 39;
   if([4,5,43,44,45].includes(id))return 113;
   if([48,50].includes(id))return 116;
   if([6,7,40,41,42,49,51,59,60].includes(id))return 115;
   if([8,11,54,55,56].includes(id))return 90;
   if(id===12)return 117;
   // 9/10 still need the taps. At 13/46 the child has already picked a role.
   if(id===14)return 15;
   if(id===58)return 47;
   if([16,47,57].includes(id))return 118;
   return id;
 }
 function pipe(m,found){
   const id=m.pipe;
   if(m.resolved)return;
   if(m.report)return m.report;
   if(m.errand)return m.errand;
   if(m.knowsLou)return found?38:106;
   if(found){
     if(!id)return;
     if([29,30,31,32,73,91,121].includes(id))return 121;
     return id===94?94:92;
   }
   if(!id||[22,23,61,62].includes(id))return 23;
   if([25,26].includes(id))return 110;
   if([27,28,64].includes(id))return 111;
   if(id===65)return 112;
   if(id===29||id===30)return 91;
   if(id===31)return 32;
   if(id===66)return 67;
   return id;
 }
 function ready(m,found){
   return m.letter==='read'&&found&&(!m.pipe||m.resolved);
 }
 function first(m,room){
   if(!m.met)return 1;
   const found=room.boot==='found';
   // Announce news once. Leaving an unanswered question makes it a menu
   // option on the next visit instead of an unavoidable conversation.
   if(m.report&&m.pipe!==m.report)return m.report;
   if(m.letter==='arrived'&&m.count!==20)return 20;
   if(m.knowsLou&&found&&!m.resolved)return 38;
   if(ready(m,found)){
     if(!m.ship)return m.gift?119:75;
     if([78,79,80,81,120].includes(m.gift))return 120;
     if(m.gift===82&&m.climbed&&!m.ladderKnown)return 87;
     if(m.gift===87)return 87;
     if(m.trip)return 124;
     return 84;
   }
   if(m.letter==='read'&&!m.pipe&&!found)return 22;
   return 124;
 }
 const label=target=>tessPages[124].choices.find(c=>c[1]===target)[0];
 function menu(m,room){
   const options=[];
   if(!m.letter){
     const id=countdown(m.count||1);
     // A child who asked about Milo still has a question to ask. Preserve
     // the authored question itself, even if they explored the pipe first.
     if(id===3)options.push(tessPages[3].choices[0]);
     else options.push([label([9,10,13,46,52,53].includes(id)?39:id),id]);
   }else if(m.letter!=='read'){
     options.push([label(19),m.letter==='sent'?19:20]);
   }
   const id=pipe(m,room.boot==='found');
   if(id){
     const alternative={36:'About Lou…',70:'About Lou…',24:tessPages[23].choices[0][0]};
     options.push([alternative[id]||label(({73:91,94:92})[id]||id),id]);
   }
   if(ready(m,room.boot==='found')&&m.ship)options.push([label(39),84]);
   if(m.flight)options.push([label(95),m.trip||95]);
   return options;
 }
 function choices(m,id,room){
   const found=room.boot==='found';
   const rows=id===124?menu(m,room):tessPages[id].choices.filter(([,to])=>{
     if(to===65)return m.metLou;
     if(to===74)return room.boot==='heard';
     if(to===83)return m.climbed;
     if([37,71,72].includes(to))return !found;
     if([88,89].includes(to))return found;
     return true;
   });
   // Explicit "Goodbye, Tess." is already the exit at 17 and 118.
   return rows.some(([text])=>text.startsWith('Goodbye'))?rows:[...rows,['Goodbye',null]];
 }
 return {restore,move,first,enter,choices,atLou,topic};
})();
