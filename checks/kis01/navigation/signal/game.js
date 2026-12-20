function mountSignal(parent,d,persist){
 const M=GMQSignal,art=signalPictures(),doc=window.document;
 function add(p,tag,cls,text=''){
   const el=doc.createElement(tag);el.className=cls;el.textContent=text;p.append(el);return el;
 }
 const el=add(parent,'section','signalDesk');
 const speech=window.speechSynthesis;
 let speaking=false,notice='',showLog=false,showHelp=false,brief=false;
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
   else if(key==='log')showLog=!showLog;
   else{
     if(key==='help')showHelp=!showHelp;
     if(key==='open')brief=false;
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
   frame(pane,'last-photo','A huge dark ship with three towers blocks the light of a gold star.');
   const col=add(pane,'div','sigText');
   head(col,'Scout’s last photo');
   const intro=add(col,'div','sigIntro');
   image(intro,art.drone(),'sigDrone');
   words(intro,'sigLead','Scout, our deep-space drone, sent a photo every month.');
   words(col,'sigLead','The last photo shows a huge alien ship coming closer. Now Scout is missing.');
   words(col,'sigQuote','Scout’s last message included a plan to fly home. Where did Scout take this photo?');
   button(col,'open',d.opened?'Back to my map':d.stops.length?'See my map':'Trace the plan backwards','sigGold');
 }
 function log(p){
   head(p,'Scout’s flight plan');
   words(p,'sigLead','The plan starts where Scout took the photo. It ends at KIS. Work backwards from KIS.');
   const rows=add(p,'div','sigRows');
   for(let i=d.days.length;i>0;i--){
     const idx=d.days.length-i;
     const row=add(rows,'div','sigRow'+(i===M.day(d)?' sigCurrent':''));
     add(row,'strong','','Day '+i);
     add(row,'span','',M.words(d.days[i-1]).join(', '));
     add(row,'span','',d.stops[idx]?M.pair(d.stops[idx]):'(?, ?)');
     row.dataset.read='';
   }
   words(p,'sigNote','Each pair marks the start of a day in the plan.');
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
   head(col,k===1?'Where was the photo taken?':'Where does Day '+k+' start?');
   words(col,'sigOrigin','Go backwards from '+(last?'KIS ':'')+M.pair(M.here(d))+'.');
   const strip=add(col,'div','sigStrip');
   const [x,y]=M.move(d),w=M.words([x,y]);
   add(strip,'strong','','Plan');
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
   const hint=showHelp?'Undo both moves. '+(x>0?'Right becomes left.':'Left becomes right.')+(y>0?' Up becomes down.':' Down becomes up.'):(k===1?'The plan starts at the star.':'');
   const feedback=words(col,'sigNotice',notice||hint);
   feedback.setAttribute('role','status');
 }
 function render(){
   el.replaceChildren();
   const k=M.day(d);
   const bar=add(el,'div','sigHead');
   add(bar,'strong','','NAVIGATION BAY');
   if(d.opened&&!showLog&&!brief){
     const logButton=button(bar,'log','Flight plan');
     logButton.setAttribute('aria-label','Flight plan');
   }
   if(speech)button(bar,'read','Read to me');
   if(!d.opened||brief)return story(el);
   if(showLog)return log(el);
   const layout=add(el,'div','sigLayout'),col=add(layout,'div','sigSide');
   const counter=add(col,'div','sigProgress');
   add(counter,'strong','',k?'Day '+k+' of '+d.days.length:'All '+d.days.length+' days traced');
   for(let j=d.days.length;j>0;j--)add(counter,'i',j>k?'sigLit':j===k?'sigNext':'');
   if(k)puzzle(col,k);
   else{
     head(col,'You marked the star!');
     words(col,'sigLead','Scout took this photo near the star at '+M.pair(M.here(d))+'.');
     words(col,'sigQuote','Scout is still missing. Where did it go next?');
     button(col,'brief','See the last photo');
   }
   chart(layout);
   if(k)layout.classList.add('sigActive');
 }
 render();
 return {stop};
}
