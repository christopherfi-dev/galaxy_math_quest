function mountSignal(parent,d,persist){
 const M=GMQSignal,art=signalPictures(),doc=window.document;
 function add(p,tag,cls,text=''){
   const el=doc.createElement(tag);el.className=cls;el.textContent=text;p.append(el);return el;
 }
 const el=add(parent,'section','signalDesk');
 const speech=window.speechSynthesis;
 let speaking=false,notice='',showLog=false,showHelp=false,photo=d.observed,zoomed=d.pilot,brief=false;
 function stop(){if(speaking&&speech)speech.cancel();speaking=false}
 function read(){
   if(!speech)return;
   const utterance=new SpeechSynthesisUtterance([...el.querySelectorAll('[data-read]')].map(n=>n.innerText).join('. '));
   utterance.rate=.88;utterance.lang='en';speaking=true;speech.speak(utterance);
 }
 function button(p,key,text,cls=''){
   const b=add(p,'button',cls,text);b.type='button';b.dataset.sig=key;
   b.onclick=()=>act(key);return b;
 }
 function words(p,cls,text){
   const a=add(p,'div',cls,text);a.dataset.read='';return a;
 }
 function head(p,label){
   const h=add(p,'h2','sigTitle',label);h.dataset.read='';h.tabIndex=-1;return h;
 }
 function image(p,code,cls='sigArt'){
   const a=add(p,'div',cls);a.innerHTML=code;return a;
 }
 function act(key,value){
   stop();
   if(key==='read'){read();return}
   notice='';
   const was=M.day(d);
   if(key==='brief'){brief=true;showLog=false}
   else if(key==='wide')zoomed=false;
   else if(key==='log')showLog=!showLog;
   else if(key==='photo'||key==='trail')photo=key==='photo';
   else{
     if(key==='help')showHelp=!showHelp;
     if(key==='open')brief=false;
     if(key==='window')zoomed=true;
     if(key==='aim')photo=true;
     const [action,n]=key.split('-');
     notice=M.act(d,action,n===undefined?value:Number(n))||'';
     if(M.day(d)!==was)showHelp=false;
     persist();
   }
   render();
   const target=el.querySelector('[data-sig="'+key+'"]');
   if(was!==M.day(d)||!target)el.querySelector('h2')?.focus({preventScroll:true});
   else target.focus({preventScroll:true});
 }
 function frame(p,id,alt){
   const box=add(p,'div','sigArt sigFrame');
   const img=add(box,'img','sigScene');
   img.alt=alt;img.src=scoutFrames[id];
   return box;
 }
 function story(p){
   const pane=add(p,'div','sigFeature');
   frame(pane,'last-photo','A purple alien ship flies towards Scout beside a gold star.');
   const col=add(pane,'div','sigText');
   head(col,'Scout’s last photo');
   const intro=add(col,'div','sigIntro');
   image(intro,art.drone(),'sigDrone');
   words(intro,'sigLead','Scout is our new deep-space drone. It sent us a photo every month.');
   words(col,'sigLead','An alien ship came closer! Scout took this photo and flew straight home to KIS.');
   words(col,'sigQuote','Where did Scout see the ship?');
   button(col,'open',d.opened||d.stops.length?'Back to my route':'Trace Scout’s trip backwards','sigGold');
 }
 function reveal(p){
   const pane=add(p,'div','sigFeature'),close=d.pilot&&zoomed;
   const box=frame(pane,close?'window':'telescope',close?'An alien pilot holds up a picture of Scout.':'The same ship by the gold star. A tiny light shines inside its round window.');
   if(!close){
     const target=button(box,'window','','sigHidden');
     target.setAttribute('aria-label','Look closer at the ship’s window');
   }
   const col=add(pane,'div','sigText');
   head(col,close?'They saw Scout too!':'It’s still there!');
   if(close){
     words(col,'sigLead','Look at the photo the pilot is holding. That’s our little gold drone!');
     words(col,'sigQuote','Maybe they were just as curious about us.');
     button(col,'wide','Zoom out');
   }else{
     words(col,'sigLead','Your telescope is pointing at '+M.pair(M.here(d))+'. It’s the same purple ship!');
     words(col,'sigQuote',d.pilot?'The pilot is in the round window.':'Something flashed. Can you see it?');
   }
   button(col,'trail','See my route');
 }
 function log(p){
   head(p,'Scout’s flight home');
   words(p,'sigLead','Scout took the photo, then flew home. Start with the last day and work backwards.');
   const rows=add(p,'div','sigRows');
   for(let i=d.days.length;i>0;i--){
     const idx=d.days.length-i;
     const row=add(rows,'div','sigRow'+(i===M.day(d)?' sigCurrent':''));
     add(row,'strong','','Day '+i);
     add(row,'span','',M.words(d.days[i-1]).join(', '));
     add(row,'span','',d.stops[idx]?M.pair(d.stops[idx]):'(?, ?)');
     row.dataset.read='';
   }
   words(p,'sigNote','The numbers show where each day started.');
   const bar=add(p,'div','sigBar');
   button(bar,'brief','Scout’s photo');
   button(bar,'log','Back to the map','sigGold');
 }
 function chart(p){
   const panel=add(p,'div','sigPanel');
   const canvas=image(panel,art.chart(d),'sigChart');
   canvas.onclick=e=>{
     const point=e.target.closest('[data-point]');
     if(point)act('mark',point.dataset.point.split(',').map(Number));
   };
   const legend=add(panel,'div','sigLegend');
   add(legend,'span','','KIS '+M.pair(d.home));
   if(M.day(d)){
     add(legend,'span','','◉ Now');
     add(legend,'span','','○ Your mark');
   }else add(legend,'span','','★ Star '+M.pair(M.here(d)));
 }
 function puzzle(col,k){
   const last=k===d.days.length;
   head(col,k===1?'Where did Scout see the ship?':'Where did Day '+k+' start?');
   words(col,'sigOrigin','Go backwards from '+(last?'KIS ':'')+M.pair(M.here(d))+'.');
   const strip=add(col,'div','sigStrip');
   const [x,y]=M.move(d),w=M.words([x,y]);
   add(strip,'strong','','Scout flew');
   add(strip,'span','',(x<0?'← ':'→ ')+w[0]);
   add(strip,'span','',(y<0?'↓ ':'↑ ')+w[1]);
   strip.dataset.read='';
   words(col,'sigPrompt','Tap the map. Enter your two numbers.');
   const entry=add(col,'div','sigEntry');
   for(let i=0;i<2;i++){
     const b=button(entry,'field-'+i,'');
     b.setAttribute('aria-pressed',String(i===d.field));
     add(b,'span','',i?'↑ Up':'→ Across');
     add(b,'strong','',String(d.entry[i]??'?'));
   }
   const keys=add(col,'div','sigPad');
   for(let i=0;i<=10;i++)button(keys,'value-'+i,String(i));
   button(keys,'clear','⌫').setAttribute('aria-label','Erase number');
   const bar=add(col,'div','sigBar');
   button(bar,'undo','Undo tap').disabled=!d.marks.length;
   button(bar,'help',showHelp?'Hide':'Help');
   button(bar,'check',k===1?'Mark star':'Check stop','sigGold');
   const hint=showHelp?'Undo both moves. '+(x>0?'Right becomes left.':'Left becomes right.')+(y>0?' Up becomes down.':' Down becomes up.'):(k===1?'The first day began at the star.':'');
   const feedback=words(col,'sigNotice',notice||hint);
   feedback.setAttribute('role','status');
 }
 function render(){
   el.replaceChildren();
   const k=M.day(d);
   const bar=add(el,'div','sigHead');
   add(bar,'strong','','NAVIGATION BAY');
   if(d.opened&&!photo&&!showLog&&!brief){
     const logButton=button(bar,'log','Flight log');
     logButton.setAttribute('aria-label','Flight log');
   }
   if(speech)button(bar,'read','Read to me');
   if(!d.opened||brief)return story(el);
   if(photo)return reveal(el);
   if(showLog)return log(el);
   const layout=add(el,'div','sigLayout'),col=add(layout,'div','sigSide');
   const counter=add(col,'div','sigProgress');
   add(counter,'strong','',k?'Day '+k+' of '+d.days.length:'All '+d.days.length+' days traced');
   for(let j=d.days.length;j>0;j--)add(counter,'i',j>k?'sigLit':j===k?'sigNext':'');
   if(k)puzzle(col,k);
   else{
     head(col,'You found the star!');
     words(col,'sigLead','Scout took the photo at '+M.pair(M.here(d))+'. Your ship can steer by this star now.');
     words(col,'sigQuote',d.observed?'The purple ship is still there!':'Is the alien ship still there?');
     button(col,d.observed?'photo':'aim',d.observed?'Look again':'Aim the telescope','sigGold');
   }
   chart(layout);
   if(k)layout.classList.add('sigActive');
 }
 render();
 return {stop};
}
