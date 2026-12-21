// Keep the seven original camera beats. The third lets the cadet ask a
// question of their own. A child can skip, choose later or keep exploring.
const KIS_PAGES = [
  ['Earth needs your help!', 'It’s 2028. Our cities are crowded. Our oceans are dirty. It’s getting harder to grow food.'],
  ['Project Second Home', 'Could people live on another world? Earth needs explorers to find out.'],
  ['Why you?', 'Explorers need fresh ideas. You might spot something the grown-ups missed. What would you ask Sal about this photo?'],
  ['Your flight school', 'You’re a cadet. That means you’re learning to fly at Kepler International Space Station. We call it KIS.'],
  ['A ship of your own', 'The crew has some old ships to fix. This one is yours to rebuild. It needs five parts to fly.'],
  ['Five galaxies', 'Out there, help may be far away. Learn to fly, protect your ship and fix it. Tell Earth what you find.'],
  ['All aboard!', '“Buckle up, Cadet! I’ll fly you to KIS. Next time you leave the station, you’ll be the pilot.”']];

// A crop of the same bent island Kit keeps on the table. Save the shore
// view and the sample for Survey. Neither choice buys progress or a prize.
function kisIsland(){
  if(roomArt.A7)return '<img src="'+roomArt.A7+'" alt="Sal’s photo shows a green island curving through blue water. There’s a hill on the island." style="border:5px solid #fff4dd;width:auto;height:auto;max-width:90%;max-height:87%;inset:0;margin:auto;transform:rotate(-3deg);box-shadow:0 7px 14px #001029">';
  return `<svg class="kis-island" viewBox="0 0 100 78" role="img" aria-label="Sal’s photo of a green island shaped like a bent finger, surrounded by blue water">
    <defs>
      <linearGradient id="sea" x2=".22" y2="1"><stop stop-color="#184886"/><stop offset="1" stop-color="#299dc6"/></linearGradient>
      <linearGradient id="land" x2=".5" y2=".8"><stop stop-color="#acdb58"/><stop offset="1" stop-color="#368357"/></linearGradient>
      <path id="coast" d="M19 70L26 41 56 28 76 31 55 43 38 43 42 61Z"/>
    </defs>
    <g transform="rotate(-4 50 39)">
      <rect width="92" height="70" x="4" y="4" fill="#fff7da" rx="2"/>
      <rect width="86" height="60" x="7" y="7" fill="url(#sea)"/>
      <g transform="translate(3 -12)" stroke-linejoin="round">
        <use href="#coast" fill="none" stroke="#4ed8d9" stroke-width="9" opacity=".53"/>
        <use href="#coast" fill="none" stroke="#aef9e9" stroke-width="4.5"/>
        <use href="#coast" fill="url(#land)" stroke="#fde6a2" stroke-width="2.4"/>
        <path d="M24 61L30 46 37 56 33 53Z M40 37L55 31 65 32 52 35Z" fill="#a0cd59"/>
        <path d="M30 46L28 57 33 53 37 56Z M55 31L52 35 65 32Z" fill="#246d50"/>
        <path d="M49 59h8m10-13h5M62 63h11M16 35h7M50 70h4" fill="none" stroke="#92eced" stroke-width="1.5" stroke-linecap="round"/>
      </g>
    </g>
  </svg>`;
}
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
  const looks=['Short brown hair and orange gloves','Two short braids and orange gloves','Straight black hair with a fringe','Red hair swept to one side','Short curls and blue gloves','Brown curls and orange gloves','Short blond hair and orange gloves','Two high puffs above the helmet'];
  kisArrival.querySelectorAll('[data-cad]').forEach(btn=>{
    btn.setAttribute('aria-description',looks[Number(btn.dataset.cad)-1]);
    if(btn.classList.contains('on'))btn.setAttribute('aria-current','true');
  });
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
  const topic=rehearsal.story.kisQuestion;
  const reply=i===3 && topic ? (topic==='hill'?
    'Sal says, “I took another photo from the shore. It’s beside my jar in the Survey Room.”':
    'Sal says, “I brought back some water. Look for my jar in the Survey Room.”') : '';
  if(!kisArrival.contains(cv))cv.replaceWith(kisCanvasHome);
  kisPage(`<div class="kis-kicker">${last?'Jo, your pilot':'Galaxy Math Quest'} · ${i+1} of ${KIS_PAGES.length}</div>
    <div class="kis-sky">${i===2?kisIsland():i===4?'<img src="'+roomArt.dockShip+'" alt="Your orange ship">':''}</div>
    <section aria-live="polite"><h2>${title}</h2><p>${words}</p>${reply?'<p class="kis-reply">'+reply+'</p>':''}</section>
    <div class="kis-row">
      ${i===2?'<button class="primary" data-ask="hill">The hill</button><button class="primary" data-ask="water">The water</button>':''}
      <button class="${i===2?'':'primary'}" id="next">${i===2?'Maybe later':last?'Ride the shuttle':'Next'}</button>
      ${window.speechSynthesis?'<button id="readme">Read to me</button>':''}
      <button id="skipintro" aria-description="Go straight to the Arrival Dock">Skip</button></div>`);
  kisArrival.querySelector('.kis-sky').append(cv);
  size();
  for(const btn of kisArrival.querySelectorAll('[data-ask]')){
    btn.onclick=()=>{rehearsal.askSal(btn.dataset.ask);kisStory(i+1)};
  }
  $('next').onclick=()=>{
    if(!last)return kisStory(i+1);
    kisSpeakStop();
    if(calm)return kisDock();
    arr=0;TRAIL.length=0;
    kisSaveStep('ride');
    kisArrival.querySelector('section').innerHTML='<h2>Your shuttle is docking at KIS Station.</h2>';
    $('next').remove();$('readme')?.remove();
  };
  const picture=i===2?kisArrival.querySelector('.kis-sky img')?.alt||'Sal’s photo shows a green island in blue water. There is a hill on it.':
    i===5?'The map shows five galaxies. They are Numerix, Patternox, Metrica, Geometrica and Databa.':'';
  cv.setAttribute('aria-label',picture||title);
  if($('readme'))$('readme').onclick=()=>{
    kisSpeakStop();
    speak([title,picture,words,reply,i===2?'The hill, the water, or maybe later.':''].filter(Boolean).join(' '));
  };
  $('skipintro').onclick=kisDock;
  (kisArrival.querySelector('[data-ask]')||$('next')).focus({preventScroll:true});
}
function kisDock(){
  kisSpeakStop();
  if(kisCanvasHome.isConnected)kisCanvasHome.replaceWith(cv);
  cv.setAttribute('aria-label','Tap the floor to walk. Tap something in the room to look at it.');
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
    <section><h2>${first?'Jo says, “This ship is yours!”':S.ship?'The '+esc(S.ship):'Your ship'}</h2>
      <p>${first?'Your ship needs five parts to fly. Today you can earn the Engine Core and Shield Generator. Each takes three tasks.</p><p>What will you name your ship?':S.ship?'Which name do you want to paint on the side?':'What will you call it?'}</p></section>
    <div class="kis-row names" aria-live="polite">${offers.map((n,i)=>`<button data-ship="${i}">${esc(n)}</button>`).join('')}</div>
    <div class="kis-row"><button id="shipmore">Show me three more</button>
      <button id="leave">${S.ship?'Keep my name':'Later'}</button></div>`);
  const finish=()=>first?kisReady():kisArrival.close();
  $('shipmore').onclick=()=>kisNames(first);
  $('leave').onclick=finish;
  kisArrival.querySelectorAll('[data-ship]').forEach(b=>b.onclick=()=>{
    SHIPPICK.then=()=>{
      SHIPPICK.then=null;finish();rehearsal.repaint();
      say('You name your ship '+S.ship+'.'+(first?' '+kisWelcome:''));
    };
    shipTake(offers[+b.dataset.ship],b);
  });
}
const kisWelcome='“I’m Jo, the pilot by the back door. Want to hear about my first ship?”';
function kisReady(){
  kisSaveStep('done');
  kisArrival.close();
  drawStatus();
  rehearsal.repaint();
  // The dock is immediately playable. A name choice gets its own acknowledgement.
  lines=[{text:S.ship?kisWelcome:'Jo says, “You can name your ship later in My Ship. What do you want to explore first?”'}];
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
    <strong>Cadet ${myCadet()}</strong>
    <button class="btn quiet" type="button" data-cadetpick>Change my cadet</button></div>`;
  kisIdentity.progress?.(box);
  box.querySelector('[data-shipname]').onclick=()=>{if(!widget)kisNames()};
  box.querySelector('[data-cadetpick]').onclick=()=>{if(!widget||widget.kind==='tally')kisChoose(false)};
}
