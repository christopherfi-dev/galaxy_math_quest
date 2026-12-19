// Adapter for the local guest rehearsal, inside the existing Tally script.
// Keep all dependencies on its global names here. World files are data only.
function startWorld(spec) {
  const world = GMQWorld.create(spec, S.tally);
  const {state,rooms,edges} = world;
  // Retain the guest shell's normal state shape, with an independent key per world.
  const defaults = TS();
  // The renderer, rules and save must all observe the very same object.
  Object.assign(state,{...defaults,...state});
  S.tally = state;
  S.mode='tally'; S.caseStart=true; S.ended=true; S.cadetAsked=true;
  state.told=1;
  document.title=spec.name;
  const view=$('tallyview');
  view.dataset.mode='tally';
  view.hidden=false;
  document.body.classList.add('onCase');
  const current=()=>rooms[state.room];
  let engine;
  const store=()=>{
    if(!state.seen.includes(state.room)) state.seen.push(state.room);
    state.pocket=Object.keys(state.taken);
    save();
  };
  // The existing shell reads room and inventory names from these registries.
  for (const [id,r] of Object.entries(rooms)) {
    if (Object.hasOwn(GMQRooms.ROOMS,id)) throw new Error('Give this room a distinct ID: '+id);
    TNAME[id]=r.name;
    TBOARD[id]=Object.fromEntries(Object.entries(edges[id]).map(([dir,s])=>[dir[0],s.exit.to]));
  }
  for (const [key,s] of Object.entries(world.items)) TPOCKET[key]=s.label;
  INVW.splice(0,INVW.length,{w:'tally',here:()=>true,list:()=>state.pocket.map(k=>({
    id:'tp:'+k, name:world.items[k].label, look:world.items[k].description || world.items[k].label
  }))});
  hereWords=()=>widget ? [] : current().spots.filter(s=>!s.exit).map(s=>[s.name,s.name]);
  dirWords=()=>widget ? [] : Object.keys(edges[state.room]);
  caseLead=()=>current().readyHint && Object.values(edges[state.room]).every(s=>world.canPass(s.id))
    ? current().readyHint : current().hint || spec.hint;
  tCall=()=>tSay(spec.control,[['Goodbye',()=>tSay('Control out.')]]);
  drawMission=()=>{ $('mission').textContent=spec.mission; };
  $('tbrief').hidden=false;
  $('nextLead').textContent=spec.mission;
  $('trailBtn').querySelector('strong').textContent=spec.name;
  $('trailBtn').onclick=()=>{document.body.dataset.tray='more';menuOpen('mission');};
  $('aim').onclick=clearPick;
  // Keep Tally's modal, pause, close and zoom. Show only this world's visited rooms.
  renderDeck=()=>{
    const el=sel=>deckDialog.querySelector(sel);
    el('.dm-brow').textContent=spec.name;
    el('.dm-progress').textContent=state.seen.length+' visited';
    el('.dm-where').textContent=current().name;
    el('.dm-plan').replaceChildren();
    for (const id of state.seen) {
      const cell=document.createElement('div');
      cell.className='dm-cell '+(id===state.room?'dm-here':'dm-seen');
      cell.dataset.deckRoom=id;
      if(id===state.room) cell.setAttribute('aria-current','location');
      cell.textContent=rooms[id].name;
      el('.dm-plan').append(cell);
    }
    el('.dm-key').textContent=Object.entries(edges[state.room]).map(([dir,s])=>
      dir+' · '+rooms[s.exit.to].name+(world.canPass(s.id)?'':' (locked)')).join('   /   ');
  };

  function recover() {
    const s=world.here(state.recovery);
    function choose(choice) {
      const result=world.resolve(choice);
      if (!result) return;
      store();
      if (result.choice==='retry') interact(result.id);
      else tSay('You step back. Your things are still in your bag.');
    }
    tSay(s.setback,[['Try again',()=>choose('retry')],['Leave',()=>choose('leave')]]);
  }
  function interact(id) {
    const s=world.here(id);
    if (!s) return true;
    if (state.recovery) { recover(); return true; }
    if (s.item && !state.taken[s.item]) {
      tOfferFind(s.item,'the '+s.label,s.text,()=>{
        if (!world.take(s.id)) return;
        store(); drawBag(); tSay('You put the '+s.label+' in your bag.');
      });
    } else if (s.setback) {
      // A repeatable failure fixture, not the rules for a live battle.
      tSay(s.text,[['Simulate a setback',()=>{if(world.fail(id)){store();recover();}}],['Not now',()=>{}]]);
    } else tSay(s.item ? s.empty : s.text);
    return true;
  }

  engine=GMQWorld.makeEngine(world,GMQRoomsMake,window.GMQ_ROOMS_HOST,{
    save:store, spot:interact,
    arrive(id) {
      clearPick();
      store(); drawWords(); tSay(rooms[id].name);
    }
  });
  TALLY.api=engine;
  // Always use the same Tally door path as a direct tap. Never assign a destination here.
  function select(s) {
    if (!s || engine.busy || READ.open || state.recovery) return;
    engine.tapSpot(s.id);
  }
  act=raw=>{
    if (READ.open || engine.busy || deckDialog?.open) return;
    if (state.recovery) return recover();
    if (widget && widget.kind!=='tally') return;
    if (widget?.kind==='tally') closeToy();
    const text=String(raw).trim().toLowerCase().replace(/\s+/g,' ');
    clearPick();
    if (text==='map') return showDeck();
    if (text==='hint') return tSay(caseLead());
    if (text==='call control') return tCall();
    if (['bag','inventory'].includes(text)) return invOpen();
    const d=text.replace(/^(go|walk) /,'');
    if (Object.hasOwn(edges[state.room],d)) return select(edges[state.room][d]);
    const match=text.match(/^(?:(look at|look|inspect|open|go|take|use) )?(?:the )?(.+)$/);
    if (!match) return;
    const [,verb,noun]=match;
    const found=current().spots.filter(s=>[s.name,...(s.words||[])].includes(noun));
    if(found.length!==1) return tSay('Which thing? Tap it in the room.');
    const s=found[0];
    if (s.exit && ['look','inspect','look at'].includes(verb)) {
      return engine.walkTo(...s.stand,()=>tSay(world.canPass(s.id) ? rooms[s.exit.to].name : s.text));
    }
    if ((s.exit && verb && !['go','open','use'].includes(verb)) ||
        (!s.exit && (verb==='go' || (verb==='take' && !s.item)))) return tSay('That won’t work here.');
    select(s);
  };
  // Prevent a selected verb (e.g. Look) from inadvertently opening a door.
  view.addEventListener('click', ev=>{
    if (!ev.target.closest('.rm-wrap')) return;
    if (READ.open || state.recovery || (widget && widget.kind!=='tally')) {
      ev.stopImmediatePropagation(); return;
    }
    if(widget?.kind==='tally') closeToy();
    const verb=$('cmd').value.trim();
    if(!verb) return;
    ev.stopImmediatePropagation();
    const b=view.querySelector('.rm-stage').getBoundingClientRect();
    const x=(ev.clientX-b.left)*2000/b.width,y=(ev.clientY-b.top)*1125/b.height;
    const hits=current().spots.filter(({box:[l,u,r,v]})=>x>=l&&x<=r&&y>=u&&y<=v);
    if(hits.length===1) act(verb+' '+hits[0].name);
    else {clearPick();tSay('Tap one thing in the room.');}
  },true);
  touchDock();
  $('side').addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(b?.dataset.w) {e.stopPropagation();act(($('cmd').value.trim()||'look')+' '+b.dataset.w);}
  },true);
  // A recovery decision must survive a reload and cannot be dismissed by moving.
  document.addEventListener('click',e=>{
    if(state.recovery && !e.target.closest('#toy,#card')) e.stopImmediatePropagation();
  },true);
  engine.init();
  store();drawStatus();drawWords();drawBag();
  if(state.recovery) recover(); else tSay(current().name);
  return {world,engine};
}
