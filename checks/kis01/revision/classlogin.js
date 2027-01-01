/* THE CLASS LOG-IN. A child's whole game goes to Marc's own class server, so it follows them to any iPad.
   The station and the flight are two pages with one game. Both run this, after the game has started.
   - What goes up is always what this iPad has already saved, never a half-made moment.
   - The game on this iPad is never thrown away. Before the class's game takes its place, a copy is kept here.
   - A child who doesn't join plays on as before. */
const kisClass=(()=>{
const STORY='kis-fg-story-01',DEV='kis-class',BEFORE='kis-class-before',FIRST='kis-class-first',TOKEN='gmq-rehearsal-kis-fg-01-net-session';
const AWAY=typeof rehearsal==='undefined';                               // the flight page
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v);return true}catch{return false}};
const json=v=>{try{return JSON.parse(v)}catch{return null}};

// What this iPad remembers: who plays here, and how far the class has been told.
// rev: the class's count of saves when this iPad last agreed with it. n: saves sent from here. ok: the last one the class said yes to.
const dev=()=>{const d=json(get(DEV))||{};d.id||=netMark();d.n||=0;d.ok||=0;return d};
const keep=d=>put(DEV,JSON.stringify(d));
const mine=()=>{const main=get(KEY),story=get(STORY),g=json(main);return g?{main,story,g}:null};
const count=(x,k)=>x&&x[k]&&typeof x[k]==='object'?(Array.isArray(x[k])?x[k].length:Object.values(x[k]).filter(Boolean).length):0;
const weigh=g=>g?count(g,'cards')+5*count(g,'done')+5*count(g,'parts')+(g.ship?1:0)+(g.kisOpening==='done'?1:0):0;

/* One game, both saves. In the class it reads like a class game: at the station, or away in the ship. The Commander's Desk shows where the
   child is, and the older class page can open it without harm. The station's rooms travel as kis, its people and bag as kisStory. */
function pack(g,story){
  const s={...g,kisStory:story};
  if(s.kisHome){s.kis=s.kisHome;delete s.kisHome}
  else{s.kis=s.tally;s.tally=s.kisAway||null;s.mode='station';delete s.kisAway}
  return s;
}
function unpack(s){
  const g={...s},kis=g.kis,story=g.kisStory||null;
  for(const k of ['kis','kisStory','net'])delete g[k];
  if(['station','intro','arrive'].includes(g.mode)){
    g.mode='tally';
    if(g.tally)g.kisAway=g.tally;
    g.tally=kis;
  }else g.kisHome=kis;
  return {g,story};
}

/* Saving. One save at a time, three seconds after the last change and never later than fifteen. */
let timer=0,since=0,last=Promise.resolve(),sent='',wait=0,state='';
const says=t=>{
  state=t;
  const b=document.getElementById('kisClassBtn');
  if(b)b.textContent=NET.on?NET.name+' · '+t:get(TOKEN)?(dev().name||'My class')+' · not saved yet':'Join my class';
};
// A card needs its own mark before it can move between classmates.
function mark(){
  let n=0;
  for(const c of S.cards||[])if(c&&typeof c==='object'&&!c.u){c.u=netMark();n++}
  if(n)save();
}
function soon(ms=3000){
  if(!NET.on)return;
  since||=Date.now();
  clearTimeout(timer);
  timer=setTimeout(go,Math.max(0,Math.min(ms,since+15000-Date.now())));
}
function go(){
  clearTimeout(timer);since=0;
  const turn=last.then(post,post);
  last=turn.catch(()=>null);
  return turn;
}
async function post(again=0){
  if(!NET.on)return false;
  mark();
  const now=mine();
  if(!now)return false;
  const whole=now.main+now.story;
  if(whole===sent)return true;
  says('saving…');
  const d=dev();d.n++;keep(d);
  const r=await call({action:'save',state:{...pack(now.g,json(now.story)),net:{d:d.id,n:d.n,t:now.g.t}},rev:d.rev||0,caps:['rev','cards']});
  if(!r||(!r.ok&&r.http>=500)){
    says('not saved yet');
    wait=Math.min(wait*2||15000,120000);
    clearTimeout(timer);timer=setTimeout(go,wait);
    return false;
  }
  wait=0;
  if(r.ok){
    sent=whole;
    const e=dev();e.rev=r.rev;e.ok=Math.max(e.ok,d.n);keep(e);
    says('saved');
    if(r.live_used!=null)NET.liveUsed=+r.live_used||0;
    if(AWAY&&r.near!=null)nearSet(r.near==='on');
    if(r.cards)traded(now.g.cards||[],r.cards);
    if(r.ship?.name&&r.ship.name!==now.g.ship&&S.ship===now.g.ship)netShip(r.ship);
    netNews(r.news);
    return true;
  }
  if(r.moved){elsewhere();return false}
  if(r.newer){
    // This iPad's own save can arrive without its answer. Then the class is not ahead of us.
    if(own(r,dev())&&again<3){const e=dev();e.rev=r.rev;keep(e);return post(again+1)}
    NET.on=false;
    const x=await call({action:'load'});
    if(x?.ok)await settle(x,'Your Commander changed your game.');
    return false;
  }
  NET.on=false;                                                          // the log-in has run out: asked for when the game opens next
  says('');
  return false;
}
// Cards that came or went in a battle with a classmate. A card won while the save was on its way stays.
function traded(before,after){
  const had=new Set(before.map(c=>c?.u)),has=new Set(after.map(c=>c?.u));
  const now=(S.cards||[]).filter(c=>!c?.u||!had.has(c.u)||has.has(c.u));
  const here=new Set(now.map(c=>c?.u));
  for(const c of after)if(c?.u&&!had.has(c.u)&&!here.has(c.u))now.push(c);
  S.cards=now;save();drawCards();
}
const own=(r,d)=>{const s=r.state;return !!s?.net&&s.net.d===d.id&&s.net.t===s.t&&s.net.n>=d.ok};

/* Talking to the class. No answer in time counts as no answer: the game goes on, and the save is tried again. */
async function call(body){
  const stop=new AbortController(),late=setTimeout(()=>stop.abort(),body.action==='save'?20000:12000);
  const text=JSON.stringify(body),headers={'Content-Type':'application/json'},token=get(TOKEN);
  if(token)headers['X-GMQ-Session']=token;
  try{
    const r=await fetch(NET.api,{method:'POST',headers,body:text,signal:stop.signal,credentials:'same-origin',keepalive:document.hidden&&text.length<60000});
    const j=await r.json();
    j.http=r.status;if(j.status===undefined)j.status=r.status;
    if(j.session)put(TOKEN,j.session);
    if(r.status===401||body.action==='logout')put(TOKEN,null);
    return j;
  }catch{return null}
  finally{clearTimeout(late)}
}

/* Whose game is played here? r is what the class has for this child. */
async function settle(r,note='',code){
  const d=dev(),here=mine(),s=r.state,who=(code||d.code||'')+'/'+String(r.name).toLowerCase();
  const same=d.who===who,others=!!d.who&&!same;
  if(code){d.code=code;keep(d)}
  d.name=r.name;                                                         // kept once it is settled whose game this is
  if(r.newest===false)return elsewhere();
  // A game from the older class page isn't this game. Leave both alone.
  if(s&&!s.kis&&weigh(s))return leave(`<h2>${esc(r.name)} already has a class game.</h2><p>It is on the class link. Nothing was changed, here or there. Ask your Commander which one to use.</p>`);
  if(same&&(r.rev===(d.rev||0)||own(r,d))){d.rev=r.rev;keep(d);return inClass(r)}
  if(!s?.kis){
    if(!r.first&&!r.bring&&same)return take(r,d,who,note||'Your Commander changed your game.');
    // Under a new name too. The class knows whose game this is, and says so if it is somebody else's.
    if(here)return bring(r,d,who);
    Object.assign(d,{who,rev:r.rev||0});keep(d);
    return inClass(r,true);
  }
  // An older save of this very iPad is back: that is done on the Commander's Desk.
  if(same&&s.net?.d===d.id)note||='Your Commander changed your game.';
  if(!here||others)return take(r,d,who,note);
  const a=weigh(here.g),b=weigh(s);
  if(same?a<=b:!a)return take(r,d,who,note);
  if(r.bring&&a>b+4)return bring(r,d,who,true);                            // hardly begun in the class, well on its way here
  return choose(r,d,who,here);
}
// Nothing joined, nothing changed.
async function leave(html){
  await call({action:'logout'});
  const d=dev();d.later=true;keep(d);
  says('');
  page(html,[['Back to my game',shut,1]]);
}

// The game on this iPad goes to the class.
async function bring(r,d,who,chosen=false){
  mark();
  const here=mine();
  page(`<h2>Saving your game in your class…</h2><p>One moment.</p>`);
  if(!get(FIRST))put(FIRST,JSON.stringify({at:Date.now(),main:here.main,story:here.story}));
  if(chosen&&r.state)copy('the game in the class, packed, before this iPad’s game took its place',JSON.stringify(r.state));
  const n=d.n+1,x=await call({action:'save',state:{...pack(here.g,json(here.story)),net:{d:d.id,n,t:here.g.t}},rev:r.rev||0,caps:['rev','cards']});
  if(!x||(!x.ok&&x.http>=500))return noAnswer(()=>bring(r,d,who,chosen));
  if(x.claimed)return leave(`<h2>This game is in your class already, with another name.</h2><p>Is it yours? Join with that name. Is it somebody else’s? Open the page again and pick your own player. Nothing was changed.</p>`);
  if(!x.ok)return page(`<h2>That didn’t work.</h2><p>${esc(x.error||'')} Your game is still here on this iPad.</p>`,[['Back to my game',shut,1]]);
  Object.assign(d,{who,rev:x.rev,n,ok:n,later:false});keep(d);
  inClass({...r,...x,name:r.name},true);
}

// The class's game comes to this iPad. The one that was here is kept as a copy.
function take(r,d,who,note){
  page(`<h2>Getting your game…</h2><p>One moment.</p>`);
  copy(d.who?'before a newer game came':'the game that was on this iPad',get(KEY),get(STORY),!d.who);
  const u=r.state?.kis?unpack(r.state):null;
  if(u){u.g.ship=r.ship?.name||u.g.ship||'';u.g.t=Date.now()}
  const main=u&&JSON.stringify(u.g),story=u?.story?JSON.stringify(u.story):null;
  // Written past the page that is open now, so that page can't save over it.
  if(!put(KEY,main)||!put(STORY,story)||get(KEY)!==main)return page(`<h2>There is no room to save on this iPad.</h2><p>Your game is safe in your class. Ask a grown-up to make some space.</p>`);
  try{main?sessionStorage.setItem(KEY,main):sessionStorage.removeItem(KEY)}catch{}
  // From here on this iPad has agreed with the class. An older save of its own that comes back later is the Desk's doing.
  Object.assign(d,{who,rev:r.rev,later:false,n:d.n+1,ok:d.n+1});keep(d);
  if(note)try{sessionStorage.setItem('kis-class-note',note)}catch{}
  location.reload();
}
function copy(why,main,story=null,own=false){
  if(!main)return;
  const list=(json(get(BEFORE))||[]).filter(x=>x.main!==main);
  list.unshift({at:Date.now(),why,own,main,story});
  while(list.length>3){let i=list.length-1;while(i>1&&list[i].own)i--;list.splice(i,1)}
  while(list.length&&!put(BEFORE,JSON.stringify(list)))list.pop();
}

// Joined: save as the child plays.
async function inClass(r,fresh=false){
  Object.assign(NET,{on:true,moved:false,name:r.name,ai:AWAY&&!!r.ai,liveUsed:+r.live_used||0,tallyNames:r.tally_names!==false,names:r.names||NET.names});
  says('saved');
  if(AWAY&&r.share)nearSet(r.share.near==='on');
  if(!fresh)shut();
  // Each ship's name belongs to one child in the class. This one is asked for after the game is safe there.
  if(S.ship&&r.ship?.name!==S.ship){
    const x=await call({action:'ship_pick',name:S.ship});
    if(x&&!x.ok&&x.offers)await new Promise(done=>rename(S.ship,x.offers,()=>{shut();done()}));
  }
  if(fresh)page(`<h2>You’re in, ${esc(r.name)}!</h2><p>Your class is keeping your game safe now. You can play it on any iPad.</p>`,[['Play',shut,1]]);
  let note='';try{note=sessionStorage.getItem('kis-class-note')||'';sessionStorage.removeItem('kis-class-note')}catch{}
  if(note)say(note);
  netNews(r.news);
  if(AWAY)liveResume().catch(()=>{});
  go();
}

/* The screens. */
const box=document.createElement('dialog');
box.id='kisClass';box.tabIndex=-1;box.setAttribute('aria-label','Your class');
box.oncancel=e=>e.preventDefault();
document.body.append(box);
function page(html,buttons=[]){
  box.onkeydown=null;
  box.innerHTML=html+(buttons.length?'<div class="row"></div>':'');
  for(const [text,act,gold] of buttons){
    const b=document.createElement('button');
    b.textContent=text;b.onclick=act;if(gold)b.className='gold';
    box.lastElementChild.append(b);
  }
  if(!box.open)box.showModal();
  box.focus({preventScroll:true});                                        // not a box to type in: the iPad's keyboard waits for a tap
  box.scrollTop=0;
}
const shut=()=>{if(box.open)box.close();says(state)};
const noAnswer=retry=>page(`<h2>Your class didn’t answer.</h2><p>Your game is safe on this iPad. Check the Wi-Fi.</p>`,[['Try again',retry,1],['Play on this iPad',shut]]);
const sum=g=>{
  const n=count(g,'cards'),p=count(g,'parts');
  return `<span class="game"><b>${esc(g?.ship||'A ship with no name yet')}</b><span>${n} card${n===1?'':'s'} · ${p} of 5 ship parts</span></span>`;
};
const PAD='<div class="keys">'+[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<i></i>':`<button type="button" data-k="${k}"${k==='⌫'?' aria-label="Rub out"':''}>${k}</button>`).join('')+'</div>';

function join(back=true,msg=''){
  const d=dev(),here=mine(),known=back&&d.name&&d.code;
  page(`<div class="two"><div>
    <h2>${known?'Welcome back, '+esc(d.name)+'!':'Join your class'}</h2>
    ${!known&&here&&weigh(here.g)?'<p>This game goes with you:</p>'+sum(here.g):''}
    <p>${known?'Type your secret number.':'Your class keeps your game safe. You can play it on any iPad.'}</p>
    ${known?'':`<label>Class code<input id="kcCode" maxlength="8" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(d.code||'')}"></label>
    <label>Your first name<input id="kcName" maxlength="16" autocapitalize="words" autocomplete="off" autocorrect="off" spellcheck="false"></label>`}
    <p class="bad" role="alert">${esc(msg)}</p></div>
    <div><p class="pinname">Secret number</p><div class="pin" aria-live="polite"><b></b><b></b><b></b><b></b></div>${PAD}
    ${known?'':'<p class="small">New? Choose any 4 numbers. Remember them. They open your game.</p>'}</div></div>`,
    [[known?'Open my game':'Join',enter,1],...(known?[['I’m not '+d.name,()=>join(false)]]:[]),['Not now',()=>{const e=dev();e.later=true;keep(e);try{sessionStorage.setItem('kis-class-later','1')}catch{}shut()}]]);
  let pin='',busy=false;
  const bad=box.querySelector('.bad'),on=box.querySelector('.gold'),cells=box.querySelectorAll('.pin b');
  const draw=()=>cells.forEach((c,i)=>{c.textContent=pin[i]||'';c.className=i===pin.length?'next':''});
  const key=k=>{
    if(busy)return;
    if(k==='⌫')pin=pin.slice(0,-1);else if(pin.length<4)pin+=k;
    bad.textContent='';draw();
  };
  box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{document.activeElement?.blur?.();key(b.dataset.k)});
  box.onkeydown=e=>{
    if(e.target.tagName==='INPUT'){if(e.key==='Enter'){e.preventDefault();e.target.id==='kcCode'?box.querySelector('#kcName').focus():e.target.blur()}return}
    if(/^[0-9]$/.test(e.key))key(e.key);else if(e.key==='Backspace')key('⌫');else return;
    e.preventDefault();
  };
  draw();
  async function enter(){
    if(busy)return;
    const code=known?d.code:box.querySelector('#kcCode').value.trim().toLowerCase(),name=known?d.name:box.querySelector('#kcName').value.trim();
    const no=t=>{busy=false;on.disabled=false;on.textContent=known?'Open my game':'Join';bad.textContent=t;bad.scrollIntoView({block:'nearest'})};
    if(!code)return no('Type your class code.');
    if(name.length<2)return no('Type your first name.');
    if(pin.length<4)return no('Your secret number has 4 numbers.');
    busy=true;on.disabled=true;on.textContent='One moment…';bad.textContent='';
    const r=await call({action:'join',class:code,name,pin});
    if(!r)return no('Your class didn’t answer. Check the Wi-Fi, then try again.');
    if(!r.ok){pin='';draw();return no(r.error||'That didn’t work.')}
    settle(r,'',code);
  }
}
function rename(old,offers,then){
  page(`<h2>Somebody in your class already flies the ${esc(old)}.</h2><p>Pick a new name for your ship.</p>`,offers.map(n=>[n,async()=>{
    box.querySelectorAll('button').forEach(b=>b.disabled=true);
    const x=await call({action:'ship_pick',name:n});
    if(!x)return noAnswer(()=>rename(old,offers,then));
    if(!x.ok)return rename(n,x.offers||offers,then);
    S.ship=n;S.wantShip='';save();drawStatus();
    then();
  },1]));
}
function choose(r,d,who,here){
  const there=r.state,same=d.who===who;
  page(`<h2>You have two games, ${esc(r.name)}.</h2><p>Which one do you want to keep playing?</p>
    <div class="two pick"><button class="gold" data-g="here">${sum(here.g)}<span>On this iPad</span></button><button class="gold" data-g="there">${sum({...there,ship:r.ship?.name})}<span>${same?'From your other iPad':'In your class'}</span></button></div>
    <p class="small">The other one is kept as a copy.</p>`);
  box.querySelector('[data-g=here]').onclick=()=>bring(r,d,who,true);
  box.querySelector('[data-g=there]').onclick=()=>take(r,d,who,'');
}
function elsewhere(){
  NET.on=false;NET.moved=false;says('');
  page(`<h2>Your game is open on another iPad.</h2><p>Do you want to play it here?</p>`,[['Play here',async()=>{
    page(`<h2>Getting your game…</h2><p>One moment.</p>`);
    const r=await call({action:'claim'});
    if(!r)return noAnswer(elsewhere);
    if(r.http===401)return join();
    settle(r);
  },1]]);
}
function card(){
  if(!NET.on)return get(TOKEN)?noAnswer(()=>{page(`<h2>Asking your class…</h2><p>One moment.</p>`);ask(true)}):join();
  page(`<h2>${esc(NET.name)}</h2><p>${state==='saved'?'Your game is saved in your class.':state==='saving…'?'Saving your game…':'Your class hasn’t answered for a while. Your game is safe on this iPad. It goes to your class when the Wi-Fi is back.'}</p>`,
    [['Back to my game',shut,1],['Log out',out]]);
}
async function out(){
  page(`<h2>Saving your game…</h2><p>One moment.</p>`);
  if(!await go()&&NET.on)return noAnswer(out);
  await call({action:'logout'});
  NET.on=false;
  const d=dev(),list=json(get(BEFORE))||[],i=list.findIndex(x=>x.own);
  // A game that was on this iPad before somebody logged in here comes back.
  if(i>=0){
    const [b]=list.splice(i,1);
    put(KEY,b.main);put(STORY,b.story);
    try{sessionStorage.setItem(KEY,b.main)}catch{}
    put(BEFORE,JSON.stringify(list));
    for(const k of ['who','name','rev'])delete d[k];
    d.later=true;
  }
  keep(d);
  location.reload();
}

/* The start. A child who has joined plays at once, and the class is asked in the background. */
function start(api){
  // Only on the game's own website. A private copy has no class.
  if(!/(^|\.)github\.io$|^127\.0\.0\.1$/.test(location.hostname))return;
  NET.api=api;NET.found=true;
  netCall=call;
  netPush=now=>now?go():soon();
  netMoved=elsewhere;
  netLogin=()=>join();
  netAfter=()=>{};
  // The bag and the people are saved apart from the pilot. Both go up.
  const store=kisTab.store;
  kisTab.store=(k,v)=>{const ok=store(k,v);if(ok)soon();return ok};
  // In the station, a name somebody in the class already flies is asked for again on this screen.
  if(!AWAY){
    const take=shipTake;
    shipTake=async(name,b)=>{
      if(!NET.on||!name)return take(name,b);
      if(b)b.disabled=true;
      const done=()=>{const then=SHIPPICK.then;shut();chime();then?then(''):say('You paint the name on the hull: '+S.ship+'.')};
      const x=await call({action:'ship_pick',name});
      if(x&&!x.ok&&x.offers)return rename(name,x.offers,done);
      S.ship=name;S.wantShip='';save();drawStatus();done();
    };
  }
  const b=document.createElement('button');
  b.id='kisClassBtn';b.type='button';b.className='word';b.onclick=()=>{if(!widget&&!READ.open)card()};
  $('menu').insertBefore(b,$('snd'));
  says('');
  addEventListener('online',()=>NET.on?go():ask());
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&NET.on)go()});
  if(get(TOKEN))return ask();
  // Not now: a child who never joined isn't asked again. One who did is asked when the game is next opened.
  const d=dev();let later=d.later;
  if(d.who)try{later=sessionStorage.getItem('kis-class-later')}catch{}
  if(!later)join();
}
let asking=false,again=0;
async function ask(now=false){
  clearTimeout(again);
  if(asking||NET.on||!get(TOKEN))return;
  if(box.open&&!now){again=setTimeout(ask,15000);return}
  asking=true;
  const r=await call({action:'load'});
  asking=false;
  if(r?.ok)return settle(r);
  if(r?.http===401)return join();
  says('');
  if(now)return card();
  again=setTimeout(ask,30000);
}
return {start,pack,unpack};
})();
