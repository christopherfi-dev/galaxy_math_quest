// Seven story pages from the KIS 07 release, blob 3e02d057.
const KIS_PAGES = [
  ['Earth Needs Your Help!', 'It is the year 2028. Earth has a big problem.'],
  ['A big problem', 'Our cities are too crowded. The oceans are getting dirty. It is hard to grow food. We need a new place to live!'],
  ['Project Second Home', 'Earth needs explorers. Their job is to find out where else people could live. You signed up to be a cadet. That means you are learning to fly!'],
  ['Your flight school', 'Every cadet trains at Kepler International Space Station. We call it KIS. A shuttle will take you there.'],
  ['A ship of your own', 'Your ship is waiting at the dock. Can you start its engine? Can you steer by the stars? The crew will teach you how.'],
  ['Five galaxies', 'Look at all those worlds! Once you earn your wings, you can meet the people who live there. Send Earth a report about what you find.'],
  ['All aboard!', '“Welcome aboard the shuttle, Cadet. Buckle up! I’ll fly you to KIS. Next time you leave the station, you’ll be the pilot.”']];
// This is the start of a KIS guest game. The demo's caseInit never runs.
// The shell attaches the saved walking world before we let the player move.
const kisArrival = document.createElement('dialog');
kisArrival.id='kisArrival';
kisArrival.setAttribute('aria-label','KIS Station');
document.body.append(kisArrival);
const kisCanvasHome=document.createComment('flight canvas');
const kisReturning=S.tally?.world==='kis-connected-01';
if(S.kisOpening===undefined){
  // A walk saved before the opening existed already has a room and a cadet.
  if(kisReturning){
    S.kisOpening='done';
    S.cadet=myCadet();
    S.tally.cadet=S.cadet;
  } else S.kisOpening=S.cadet?0:'choose';
}
function kisSpeakStop(){window.speechSynthesis?.cancel()}
function kisSaveStep(step){S.kisOpening=step;save()}
function kisPage(content){
  kisArrival.replaceChildren();
  kisArrival.innerHTML=content;
  if(!kisArrival.open)kisArrival.showModal();
  kisArrival.scrollTop=0;
}
function kisChoose(first){
  menuOpen(null);
  kisPage('<div class="kis-kicker">Galaxy Math Quest · KIS Station</div>');
  tPick(first,()=>{
    kisArrival.close();
    if(first)kisStory(0);
    else {drawStatus();save()}
  });
  kisArrival.append($('cadpick'));
  if(!first)kisArrival.append($('tpkeep'));
  const heading=kisArrival.querySelector('h2');
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
}
function kisStory(i){
  kisSpeakStop();
  kisSaveStep(i);
  const [title,words]=KIS_PAGES[i];
  const last=i===KIS_PAGES.length-1;
  if(!kisArrival.contains(cv))cv.replaceWith(kisCanvasHome);
  kisPage(`<div class="kis-kicker">${last?'Jo, your pilot':'Galaxy Math Quest'} · ${i+1} of ${KIS_PAGES.length}</div>
    <div class="kis-sky">${i===4?'<img src="'+roomArt.dockShip+'" alt="Your orange ship">':''}</div>
    <section aria-live="polite"><h2>${title}</h2><p>${words}</p></section>
    <div class="kis-row">
      <button class="primary" id="next">${last?'Ride the shuttle':'Next'}</button>
      ${window.speechSynthesis?'<button id="readme">Read to me</button>':''}
      <button id="skipintro">Skip</button></div>`);
  kisArrival.querySelector('.kis-sky').append(cv);
  size();
  $('next').onclick=()=>{
    if(!last)return kisStory(i+1);
    kisSpeakStop();
    if(calm)return kisDock();
    arr=0;TRAIL.length=0;
    kisSaveStep('ride');
    kisArrival.querySelector('section').innerHTML='<h2>Your shuttle is docking at KIS Station.</h2>';
    $('next').remove();$('readme')?.remove();
  };
  if($('readme'))$('readme').onclick=()=>{kisSpeakStop();speak(title+'. '+words)};
  $('skipintro').onclick=kisDock;
  $('next').focus({preventScroll:true});
}
function kisDock(){
  kisSpeakStop();
  if(kisCanvasHome.isConnected)kisCanvasHome.replaceWith(cv);
  S.storyTold=true;
  kisSaveStep('name');
  if(S.ship)return kisReady();
  kisNames(true);
}
function kisNames(first=false){
  menuOpen(null);
  const offers=shipOffer();
  kisPage(`<div class="kis-kicker">KIS Station · Arrival Dock</div>
    <div class="kis-ship"><img alt="Your orange ship" src="${roomArt.dockShip}"></div>
    <section><h2>${first?'“That’s yours,” says Jo.':S.ship?'The '+esc(S.ship):'Your ship'}</h2>
      <p>${S.ship?'Which name do you want to paint on the side?':'What will you call it?'}</p></section>
    <div class="kis-row names" aria-live="polite">${offers.map((n,i)=>`<button data-ship="${i}">${esc(n)}</button>`).join('')}</div>
    <div class="kis-row"><button id="shipmore">Show me three more</button>
      <button id="leave">${S.ship?'Keep my name':'Later'}</button></div>`);
  const finish=()=>first?kisReady():kisArrival.close();
  $('shipmore').onclick=()=>kisNames(first);
  $('leave').onclick=finish;
  kisArrival.querySelectorAll('[data-ship]').forEach(b=>b.onclick=()=>{
    SHIPPICK.then=()=>{SHIPPICK.then=null;finish();say('You paint “'+S.ship+'” on the side of your ship.')};
    shipTake(offers[+b.dataset.ship],b);
  });
}
function kisReady(){
  kisSaveStep('done');
  kisArrival.close();
  drawStatus();
  // The dock is immediately playable. A name choice gets its own acknowledgement.
  lines=[{text:S.ship?'Your ship is on the pad.':'You can name your ship later in My ship.'}];
  drawLog();
}
function kisBegin(){
  if(S.kisOpening==='done')return;
  if(!S.cadet)return kisChoose(true);
  if(S.kisOpening==='name'||S.kisOpening==='ride')return kisDock();
  kisStory(Number.isInteger(S.kisOpening)?S.kisOpening:0);
}
kisArrival.oncancel=e=>{
  e.preventDefault();
  if(S.kisOpening==='done'){
    if($('tpkeep'))$('tpkeep').click();else kisArrival.close();
  }else if(S.kisOpening==='name')kisReady();
};

// Keep the common dock and menu. The training guest has no production
// task ledger. Tally's secret count and stale equipment rows misreport KIS.
function kisIdentity(){
  const box=$('partsbox');
  box.innerHTML=`<div class="kis-id"><img alt="" src="${roomArt.dockShip}">
    <strong>${S.ship?esc(S.ship):'Your ship'}</strong>
    <button class="btn quiet" type="button" data-shipname>${S.ship?'Change the name':'Name my ship'}</button>
    <img alt="" src="${roomArt['cadet_'+myCadet()+'_front']}">
    <strong>Your cadet</strong>
    <button class="btn quiet" type="button" data-cadetpick>Change my cadet</button></div>`;
  kisIdentity.progress?.(box);
  box.querySelector('[data-shipname]').onclick=()=>{if(!widget)kisNames()};
  box.querySelector('[data-cadetpick]').onclick=()=>{if(!widget||widget.kind==='tally')kisChoose(false)};
}
