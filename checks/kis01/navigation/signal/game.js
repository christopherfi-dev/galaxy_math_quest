const scoutMessage='Sal says, “That star is in Galaxy Patternox! Scout is still missing. When your ship is strong enough, we’ll send you to bring Scout home.”';
function mountSignal(parent,d,persist,course){
 const M=GMQSignal,art=signalPictures(),doc=window.document;
 function add(p,tag,cls,text=''){
   const el=doc.createElement(tag);el.className=cls;el.textContent=text;p.append(el);return el;
 }
 const el=add(parent,'section','signalDesk');
 const speech=window.speechSynthesis;
 let speaking=false,showLog=false,brief=false;
 function stop(){if(speaking&&speech)speech.cancel();speaking=false}
 function read(){
   if(!speech)return;
   const utterance=new SpeechSynthesisUtterance([...el.querySelectorAll('[data-read]')].map(n=>n.dataset.read||n.innerText).join('. '));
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
   if(key==='collect'){course.leave();return}
   if(key==='read'){read();return}
   if(key==='log')showLog=!showLog;
   else if(key==='brief'){brief=true;showLog=false}
   else{
     if(key==='open')brief=false;
     M.act(d,key,value);
     persist();
   }
   render();
 }
 function frame(p,id,alt){
   const box=add(p,'div','sigArt sigFrame');
   const img=add(box,'img','sigScene');
   img.alt=alt;img.dataset.read=alt;img.src=scoutFrames[id];
   return box;
 }
 function lastPhoto(p){
   return frame(p,'last-photo','A huge dark ship with three towers blocks the light of a gold star.');
 }
 function story(p){
   const pane=add(p,'div','sigFeature');
   lastPhoto(pane);
   const col=add(pane,'div','sigText');
   head(col,'Scout’s last photo');
   const intro=add(col,'div','sigIntro');
   image(intro,art.drone(),'sigDrone');
   words(intro,'sigLead','Every month, our drone Scout sent a photo from space.');
   words(col,'sigLead','This was the last one. An alien ship was coming closer. Now Scout is missing.');
   words(col,'sigQuote','Use the two numbers on each photo to trace Scout’s path. The last spot tells us where to start looking.');
   button(col,'open',d.opened||d.stops.length?'Back to Scout’s map':'Open Scout’s map','sigGold');
 }
 function log(p){
   head(p,'Scout’s photo spots');
   words(p,'sigLead','Each pair of numbers shows where Scout took a photo.');
   const rows=add(p,'div','sigRows');
   d.signals.forEach((xy,i)=>{
     const placed=i<d.stops.length,now=i===d.stops.length&&!d.waiting;
     const row=add(rows,'div','sigRow'+(now?' sigCurrent':''));
     add(row,'strong','','Photo '+(i+1));
     add(row,'span','',placed||now?xy[0]+' across, '+xy[1]+' up':'—');
     add(row,'span','',placed?M.pair(xy):now?'Now':'');
     row.dataset.read='Photo '+(i+1)+(placed||now?'. '+xy[0]+' across and '+xy[1]+' up.':' is still to come.');
   });
   const bar=add(p,'div','sigBar');
   if(M.remaining(d))button(bar,'brief','Last photo');
   button(bar,'log',M.remaining(d)?'Back to map':'Close list','sigGold');
 }
 function chart(p){
   const canvas=image(p,art.chart(d),'sigChart');
   if(M.remaining(d)&&!d.waiting)canvas.dataset.read=canvas.querySelector('.sigGrid').getAttribute('aria-label');
   canvas.onclick=e=>{
     const point=e.target.closest('[data-point]');
     if(point)act('tap',point.dataset.point.split(',').map(Number));
   };
 }
 function puzzle(col){
   const [x,y]=M.goal(d),guide=M.guided(d);
   const up=y===1?'Tap the first dot above '+x+'.':'Go up '+y+' dots. Tap that spot.';
   const prompt=d.across?(d.miss?'Find '+y+' up on the blue line.':up):
     guide||d.miss?'Tap '+x+' on the bottom row.':'Tap the dot where the numbers meet.';
   head(col,prompt);
   const clue=add(col,'div','sigPair');
   words(clue,'sigX'+(d.across?' sigUsed':''),'→ '+x+' across').dataset.read=x+' across';
   words(clue,'sigY'+(d.across?' sigChosen':''),'↑ '+y+' up').dataset.read=y+' up';
   const tip=M.feedback(d)||(M.assisted(d)?'Count the gold rings.':d.across?'Count the dots on the blue line.':
     guide?'Start at 0 in the bottom left.':'Start at 0 each time. Go across, then up.');
   const feedback=words(col,'sigTip'+(d.miss?' sigRetry':''),tip);
   feedback.setAttribute('role','status');
   const bar=add(col,'div','sigBar');
   if(d.across||d.miss)button(bar,'undo',d.miss?'Clear my tap':'Clear the blue line');
   button(bar,'help',M.assisted(d)?'Show again':'Show me');
 }
 function found(col){
   const n=d.stops.length,point=d.stops.at(-1),xy=M.pair(point),done=!M.remaining(d);
   const place=point[0]+' across and '+point[1]+' up';
   if(done){
     // The final tap is the finish. Show the evidence with the answer
     // instead of linking back into the opening question.
     head(col,'You finished the map!').setAttribute('role','status');
     words(col,'sigResult','Scout saw the ship near the star at '+xy+'.').dataset.read='Scout saw the ship near the star at '+place+'.';
     const end=add(col,'div','sigEnding');
     lastPhoto(end);
     words(end,'sigLead',scoutMessage);
     if(course){
       words(col,'sigCredit','Navigation · '+course.count()+' of 3 tasks complete');
       if(course.pending())button(col,'collect','Collect my battle card','sigGold');
     }
     return;
   }
   head(col,'You found the spot!');
   words(col,'sigResult',n===1?'We write '+place+' as '+xy+'.':'Scout took photo '+n+' at '+xy+'.').dataset.read='Scout took this photo '+place+'.';
   const note=words(col,'sigTip',n===1?'The next dot will start a trail.':'Start at 0 again to find the next spot.');
   note.setAttribute('role','status');
   button(add(col,'div','sigBar'),'next','Next pair →','sigGold');
 }
 function render(){
   el.replaceChildren();
   const count=d.stops.length,active=M.remaining(d)&&!d.waiting,playing=d.opened&&!showLog&&!brief;
   el.classList.toggle('sigPlaying',playing);
   const done=!M.remaining(d);
   el.classList.toggle('sigDone',done);
   const bar=add(el,'div','sigHead');
   const progress=add(bar,'strong','',done?'✓ '+count+' of '+count+' photos':playing?'Photo '+(count+(active?1:0))+' of '+d.signals.length:'Navigation Bay');
   if(playing)progress.dataset.read=progress.textContent.replace('✓ ','');
   if(playing)button(bar,'log','My trail');
   if(speech)button(bar,'read','Read to me');
   if(!d.opened||brief)return story(el);
   if(showLog)return log(el);
   const layout=add(el,'div','sigLayout'),col=add(layout,'div','sigSide');
   if(active)puzzle(col);else found(col);
   chart(layout);
 }
 render();
 return {stop};
}
