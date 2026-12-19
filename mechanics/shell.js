// Adapter for the local guest rehearsal, inside the existing Tally script.
// Keep all dependencies on its global names here. World files are data only.
function startWorld(spec, scene=null) {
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
  if (spec.roomControls) roomControls();
  let engine;
  const store=()=>{
    if(!state.seen.includes(state.room)) state.seen.push(state.room);
    save();
  };
  // The existing shell reads room and inventory names from these registries.
  for (const [id,r] of Object.entries(rooms)) {
    if (Object.hasOwn(GMQRooms.ROOMS,id)) throw new Error('Give this room a distinct ID: '+id);
    TNAME[id]=r.name;
    for (const s of r.spots) TSNAME[s.id]=s.name;
    TBOARD[id]=Object.fromEntries(Object.entries(edges[id]).map(([dir,s])=>[dir[0],s.exit.to]));
  }
  for (const [key,s] of Object.entries(world.items)) TPOCKET[key]=s.label;
  hereWords=()=>widget ? [] : current().spots.filter(s=>(!s.exit || s.inspectable) && (!s.when || s.when(state))).map(s=>[s.name,s.name]);
  dirWords=()=>widget ? [] : Object.keys(edges[state.room]).filter(d=>!scene?.hidden?.(edges[state.room][d].id));
  caseLead=()=>current().readyHint && Object.values(edges[state.room]).every(s=>world.canPass(s.id))
    ? current().readyHint : current().hint || spec.hint;
  tCall=()=>tSay(spec.control,[['Goodbye',()=>tSay('Control out.')]]);
  drawMission=()=>{ $('mission').textContent=spec.mission; };
  $('tbrief').hidden=false;
  $('nextLead').textContent=spec.mission;
  $('trailBtn').querySelector('strong').textContent=spec.name;
  $('trailBtn').onclick=()=>{document.body.dataset.tray='more';menuOpen('mission');};
  $('aim').onclick=clearPick;
  // Reuse the station map faces, icons, connectors, legend and current-room marker.
  renderDeck=()=>{
    const el=sel=>deckDialog.querySelector(sel);
    const cells=world.deck();
    scene?.map?.(cells);
    const plan=el('.dm-plan');
    const columns=Math.max(...cells.map(c=>c.column));
    const kinds=new Set();
    plan.style.gridTemplateColumns='repeat('+columns+',minmax(0,1fr))';
    plan.style.maxWidth=columns*220+'px';
    plan.style.marginInline='auto';
    plan.replaceChildren();
    for (const {id,row,column,width=1,seen,here,links,star} of cells) {
      const cell=document.createElement('div');
      cell.style.gridArea=row+' / '+(column-width+1)+' / span 1 / span '+width;
      cell.className='dm-cell '+(here?'dm-here':seen?'dm-seen':'');
      cell.dataset.deckRoom=id;
      if(here) cell.setAttribute('aria-current','location');
      const icon=rooms[id].icon;
      cell.innerHTML='<div class="dm-face">'+deckIcon(Object.hasOwn(deckSymbols,icon)?icon:'map')+
        '<span>'+esc(rooms[id].name)+(star?' ★':'')+'</span>'+(here?'<i class="dm-dot" aria-hidden="true"></i>':'')+'</div>';
      for(const {to,dir,kind} of links) {
        kinds.add(kind);
        const link=document.createElement('span');
        link.className='dm-link dm-'+kind+' dm-'+dir;
        if(dir==='south' && width===2) {
          link.style.width='calc((100% - var(--gap)) / 2)';
          link.style.left='auto';
          link.style.right='0';
        }
        link.setAttribute('role','img');
        link.setAttribute('aria-label',(kind==='locked'?'Locked door':'Door')+' to '+rooms[to].name);
        if(kind==='locked') link.innerHTML=deckIcon(kind);
        cell.append(link);
      }
      plan.append(cell);
    }
    el('.dm-brow').textContent=spec.name;
    el('.dm-progress').textContent=cells.filter(c=>c.seen).length+' of '+cells.length+' rooms visited';
    el('.dm-where').textContent='You are in the '+current().name;
    el('.dm-key').innerHTML='<span><i></i>Visited</span><span><i></i>Unvisited</span>'+
      [...kinds].map(k=>'<span class="dm-'+k+'">'+deckIcon(k)+(k==='locked'?'Locked':'Door')+'</span>').join('');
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
    if (scene?.interact?.(s)) return true;
    if (gear.offer(s)) return true;
    if (s.item && !state.taken[s.item]) {
      tOfferFind(s.item,'the '+s.label,s.text,()=>{
        if (!world.take(s.id)) return;
        gear.changed(); tSay('You put the '+s.label+' in your bag.');
      });
    } else if (s.setback) {
      // A repeatable failure fixture, not the rules for a live battle.
      tSay(s.text,[['Simulate a setback',()=>{if(world.fail(id)){store();recover();}}],['Not now',()=>{}]]);
    } else tSay(s.item ? s.empty : s.text);
    return true;
  }

  // Each room has its own stacking context. Keep the target above the floor
  // and behind boots, furniture and door leaves, including after a transition.
  function placeMarker() {
    const marker=view.querySelector('.deck-destination');
    marker.style.zIndex='1';
    engine.roomEls[state.room].append(marker);
  }

  // A visible rehearsal recipient uses the same depth, shadow and hit testing as Tally.
  const things={},ratio={...window.GMQ_ROOMS_HOST.ratio};
  for (const [room,r] of Object.entries(rooms)) for (const s of r.spots) {
    if (!s.recipient) continue;
    const {sprite,base:[x,y]}=s.recipient;
    things[s.id]={room,x,y,h:300,img:sprite,stand:s.stand};
    ratio[sprite]=s.recipient.ratio;
  }
  if(scene?.robot)things.robot=scene.robot;
  engine=GMQWorld.makeEngine(world,GMQRoomsMake,window.GMQ_ROOMS_HOST,{
    save:store, spot:interact, things,ratio,
    thing:id=>id==='robot' && scene?.onRobot ? scene.onRobot() : interact(id),
    shut:id=>scene?.shut?.(id),
    ...(scene?.mateTap?{mateTap:scene.mateTap}:{}),
    walk(){scene?.walking?.();world.cancel();window.GMQ_ROOMS_HOST.walk();},
    // Don't finish a pending pickup behind the Bag, or while answering a call.
    paused:()=>!!widget || !!scene?.paused?.(),
    arrive(id) {
      placeMarker();
      clearPick();
      scene?.arrive?.(id);
      store(); gear.draw(); drawWords();
      if (deckDialog?.open) renderDeck();
      if (!spec.roomControls) tSay(rooms[id].name);
    }
  });
  TALLY.api=engine;
  const gear=stationItems(world,engine,store);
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
    if (['bag','inventory'].includes(text)) {gear.interrupt();return invOpen();}
    if (gear.command(text)) return;
    if (scene?.command?.(text,select)) return;
    const d=text.replace(/^(go|walk) /,'');
    if (Object.hasOwn(edges[state.room],d) && !scene?.hidden?.(edges[state.room][d].id)) return select(edges[state.room][d]);
    const match=text.match(/^(?:(look at|look in|look under|look behind|look|inspect|open|go|take|use|sit|put|give) )?(?:the )?(.+)$/);
    if (!match) return;
    const [,verb,noun]=match;
    const found=current().spots.filter(s=>(!s.when || s.when(state)) && [s.name,...(s.words||[])].includes(noun));
    if(found.length!==1) return tSay('Which thing? Tap it in the room.');
    const s=found[0];
    if (['look under','look behind','look in'].includes(verb) && !(verb==='look in' && (s.item || s.surface?.how==='in'))) {
      const where=verb.slice(5);
      const line=s.examine?.[where] || ('You find nothing '+where+' the '+s.name+'.');
      return engine.walkTo(...s.stand,()=>{state.face=s.face;tSay(line);});
    }
    if (['sit','put','give'].includes(verb)) return tSay('You can’t do that with the '+s.name+'.');
    if (s.exit && !s.inspectable && ['look','inspect','look at'].includes(verb)) {
      return engine.walkTo(...s.stand,()=>{
        state.face=s.face;
        tSay(world.canPass(s.id) ? rooms[s.exit.to].name : s.text);
      });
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
    const direct=!verb && !targetItem;
    if(direct && !current().edgeExit) return;
    const b=view.querySelector('.rm-stage').getBoundingClientRect();
    const x=(ev.clientX-b.left)*2000/b.width,y=(ev.clientY-b.top)*1125/b.height;
    const matches=current().spots.filter(({box:[l,u,r,v]})=>x>=l&&x<=r&&y>=u&&y<=v);
    const hits=matches.filter(p=>!matches.some(detail=>detail.inside===p.id));
    // A moving companion has no fixed spot. Give Look on its body to the
    // same approach as an ordinary tap. Scenery still wins when following.
    if(scene?.robot && state.robotRoom===state.room && !hits.length && !targetItem && verb==='look'){
      const body=engine.roomEls[state.room].querySelector('[data-art="robot"]')?.getBoundingClientRect();
      if(body && ev.clientX>=body.left && ev.clientX<=body.right && ev.clientY>=body.top && ev.clientY<=body.bottom){
        clearPick();return;
      }
    }
    if(direct) {
      // The guest ignores the bottom 125 logical pixels. Extend only an
      // explicitly declared painted passage. No override for controls or walls.
      if(y<1000 || hits.length!==1 || !hits[0].exit || hits[0].id!==current().edgeExit ||
         !engine.roomEls[state.room].contains(ev.target)) return;
      ev.stopImmediatePropagation();
      select(hits[0]);
      return;
    }
    ev.stopImmediatePropagation();
    if(hits.length===1 && targetItem) gear.send(targetItem.k,targetItem.verb,hits[0]);
    else if(hits.length===1) act(verb+' '+hits[0].name);
    else {clearPick();tSay('Tap one thing in the room.');}
  },true);
  touchDock();
  $('packBtn').addEventListener('click',gear.interrupt,true);
  $('side').addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(READ.open || widget || engine.busy) return;
    if(scene?.inventory && ['use','give','put'].includes(b?.dataset.v)) {
      e.stopPropagation();
      delete document.body.dataset.tray;
      $('acts').textContent='Actions ▾';
      clearPick();invOpen();return;
    }
    if(['put','give','use'].includes(b?.dataset.v)) {
      e.stopPropagation();
      const verb=b.dataset.v;
      clearPick();
      delete document.body.dataset.tray;
      $('acts').textContent='Actions ▾';
      const choices=state.pocket.map(k=>gear.itemChoice(k,()=>gear.aim(k,verb)));
      if (choices.length) tSay('Choose something from your bag.',[...choices,['Cancel',clearPick]]);
      else tSay('Your bag is empty.');
      return;
    }
    if(b?.dataset.tp) {e.stopPropagation();invOpen('tp:'+b.dataset.tp);return;}
    if(spec.roomControls && b?.dataset.v && b.dataset.v!=='go') {
      // Keep the Here words available. A pictured target still works directly.
      e.stopPropagation();
      clearPick();
      $('cmd').value=b.dataset.v+' ';
      mark();
      $('aim').hidden=false;
      $('aim').textContent=b.textContent+' · Choose a word or tap the picture  ×';
      return;
    }
    if(b?.dataset.w) {
      e.stopPropagation();
      const command=($('cmd').value.trim()||'look')+' '+b.dataset.w;
      if(spec.roomControls) {
        delete document.body.dataset.tray;
        $('acts').textContent='Actions ▾';
      }
      act(command);
    }
  },true);
  // A recovery decision must survive a reload and cannot be dismissed by moving.
  document.addEventListener('click',e=>{
    if(state.recovery && !e.target.closest('#toy,#card')) e.stopImmediatePropagation();
    if(engine.busy && e.target.closest('#side')) e.stopImmediatePropagation();
  },true);
  scene?.bind?.({engine,world,store,select});
  engine.init();
  placeMarker();
  scene?.arrive?.(state.room);
  gear.changed();drawStatus();
  if(state.recovery) recover(); else if (!spec.roomControls) tSay(current().name);
  return {world,engine};
}
