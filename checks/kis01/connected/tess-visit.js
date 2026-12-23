// Only the separate Old Store guest loads this adapter. The station owns
// the boot, curtain and passage. Tess stores no second copy of those flags.
s.tess=TessMemory.restore(s.tess);
function tessMove(from,to){
 TessMemory.move(s.tess,from,to);
}
function tessReminder(){
 const m=s.tess;
 if(m.errand){
   return {store:'Lou is in the Dining Hall. Take the back door to the tunnel.',
     tunnel:'Go up to the dock, then through the back door to the Dining Hall.',
     dock:'Lou is in the Dining Hall. Walk through the back door.',
     mess:'Talk to Lou about the sound in the pipe.',survey:'Lou is in the Dining Hall, to the left.'}[s.room];
 }
 if(s.room==='store'){
   if(m.report)return 'Tess is listening for Lou’s answer.';
   if(m.letter==='arrived')return 'Tess has news from Milo.';
   return m.met?'Talk to Tess again or explore the Old Store.':'Somebody keeps counting down. They always stop at two.';
 }
 if(s.room==='tunnel')return 'The back door leads to the dock. Follow the footprints to visit Tess.';
}
function drawTessPipe(place){
 place('sound-pipe',690,74,116,215,435,
   '<path d="M45 0V67Q45 79 63 79H94" stroke="#0b1728" stroke-width="49" fill="none"/>'+
   '<path d="M45 0V67Q45 79 63 79H94" stroke="#78aec5" stroke-width="39" fill="none"/>'+
   '<path d="M35 0V67" stroke="#c9eefa" stroke-width="6"/>'+
   rect(17,14,56,9,'#38637d',2)+rect(17,43,56,9,'#38637d',2)+
   '<ellipse cx="94" cy="79" rx="14" ry="23" fill="#0a1b31" stroke="#edb45e" stroke-width="6"/>');
}
function tessEffects(id){
 const doc=window.document;
 doc.getElementById('tessSound')?.remove();
 if([14,58,97,108,103,109].includes(id))tessStars();
 if([56,14,58,97,108,103,109,125,126,101,102].includes(id)){
   s.curtain=true;refresh();
   const sky=doc.querySelector('.room.on [data-prop="curtain"] svg');
   if(sky&&[97,108,103,109].includes(id)){
     const whale=id===97||id===108;
     sky.querySelector('rect')?.setAttribute('fill',whale?'#107bb6':'#ffdb64');
     sky.querySelector('circle')?.remove();
     sky.insertAdjacentHTML('beforeend',whale?
       '<path d="M50 38Q53 15 24 9Q27 27 47 26Q46 35 45 38M50 38Q45 17 78 9Q73 27 53 26L55 38" fill="#10304d"/>':
       many(4,i=>circle(13+i*22,10+i%2*14,6,'#cb812e')));
   }
 }
 const twoBoots=[38,88,89,92,121].includes(id);
 const sock=id===27||id===63;
 if(!twoBoots&&!sock&&![22,23,24,31].includes(id))return;
 const sounds=id===31?['CLUNK']:twoBoots?['CLUNK','CLUNK','CLUNK','CLUNK']:
   sock?['CLUNK','pff','CLUNK','pff']:['CLUNK','CLUNK'];
 const caption=doc.createElement('div');
 caption.id='tessSound';
 caption.style.cssText='position:absolute;left:4%;top:13%;font:bold clamp(14px,2vw,24px) system-ui;color:#fff1ab;background:#071c32;border:2px solid #72cfe7;border-radius:12px;padding:6px 10px;pointer-events:none';
 doc.getElementById('roomReading').append(caption);
 sounds.forEach((sound,i)=>setTimeout(()=>{
   if(!caption.isConnected)return;
   caption.textContent+=(i?(i%2&&sounds.length===4?' ':' … '):'')+sound;
   if(typeof beep==='function')beep(sound==='pff'?230:107,.11,'triangle');
 },(sounds.length===4?380:690)*i));
}
function tessShow(id,ordinary){
 const m=s.tess;
 TessMemory.enter(m,id);
 const rows=TessMemory.choices(m,id,s);
 if([35,69].includes(id))rows.unshift(['About your boot…','boot']);
 save();drawStatus();
 tSay(tessPages[id].words,rows.map(([label,to])=>[label,()=>{
   window.document.getElementById('tessSound')?.remove();
   if(to==='boot')return ordinary();
   if(to===null)return;
   tessShow(to,ordinary);
 }]));
 tessEffects(id);
 if(id===56)save();
}
function visitTess(){
 tessShow(TessMemory.first(s.tess,s));
}
function tessLou(ordinary){
 const m=s.tess;
 m.metLou=true;save();
 if(m.errand)return tessShow(m.errand===33?34:68,ordinary);
 return ordinary();
}
