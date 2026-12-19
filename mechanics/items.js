// Connect the station's Bag, target picker, placed-item hits and Actions tray to
// room-local rules. This rehearsal never transfers items to another live player.
function stationItems(world,engine,store) {
  const {state,items,rooms}=world;
  const current=()=>rooms[state.room];
  const name=k=>items[k].label;
  const recipients=()=>current().spots.filter(s=>s.recipient);
  const art=picture=>TALLY_IMG+'things/'+picture+'_160.webp';
  // Tally replaces a walk on redirect. Opening a new item picker can also
  // supersede a transfer while the original path is merely paused.
  let revision=0;
  function interrupt() { revision++; world.cancel(); }
  for (const [k,s] of Object.entries(items)) if(s.picture) INVPIC['tally:'+k]=s.picture;

  function draw() {
    // Tally uses these same hit records for the picture and the Actions tray.
    for (const [id,room] of Object.entries(engine.roomEls)) {
      if (!rooms[id]) continue;
      room.querySelectorAll('[data-loose],[data-holder]').forEach(el=>el.remove());
      const hits=[];
      leftTargets.set(id,hits);
      function paint(k,x,y,p,hand=null) {
        const el=document.createElement('div');
        el.dataset.loose=k;
        const floor=p?.how==='floor';
        const box=hand?Math.round(engine.depthH(rooms[id],hand.base[1])*.31):floor?84:76;
        el.style.cssText='position:absolute;pointer-events:none;display:grid;place-items:center;'+
          'left:'+(x-box/2)+'px;top:'+(hand?y:y-box)+'px;width:'+box+'px;height:'+box+'px;'+
          'z-index:'+(hand?hand.base[1]+1:floor?8000:Math.round(y+45))+';';
        if (hand) el.dataset.carried='true';
        if (floor) el.style.cssText+='background:#142742ce;border:4px solid #ffda73;border-radius:50%;box-sizing:border-box;';
        else el.style.filter='drop-shadow(0 4px 3px #0009)';
        const img=new Image();
        img.alt=name(k);
        img.src=art(items[k].picture);
        img.width=img.height=floor?64:box;
        img.style.objectFit='contain';
        el.append(img);
        room.append(el);
        if(p) hits.push({p,x,y:y-box/2});
      }
      for (const s of rooms[id].spots) {
        if (s.surface?.holder) {
          const {holder,base:[x,y],size}=s.surface;
          const img=new Image();
          img.src=TALLY_IMG+holder;
          img.alt=s.name;
          img.dataset.holder=s.id;
          img.style.cssText='position:absolute;pointer-events:none;object-fit:contain;filter:drop-shadow(0 5px 3px #0009);'+
            'left:'+(x-size/2)+'px;top:'+(y-size)+'px;width:'+size+'px;height:'+size+'px;z-index:'+y+';';
          room.append(img);
        }
        if(s.movable && !state.taken[s.item] && s.surface?.how==='on') paint(s.item,...s.surface.base);
      }
      for (const p of state.handed.filter(p=>p.room===id)) {
        const hand=rooms[id].spots.find(s=>s.id===p.at).recipient;
        paint(p.thing,...hand.hand,null,hand);
      }
      for (const p of state.placed.filter(p=>p.room===id)) {
        if(p.how==='floor') paint(p.thing,p.x,p.y,p);
        if(p.how==='on') paint(p.thing,...rooms[id].spots.find(s=>s.id===p.at).surface.base,p);
      }
    }
  }
  function changed() {
    store();
    draw(); drawBag(); drawWords();
  }
  function walk(s,done) {
    if (!s || engine.busy || state.recovery) return;
    const turn=++revision;
    engine.walkTo(...s.stand,()=>{
      if (turn!==revision) return;
      if (world.here(s.id)!==s || Math.hypot(state.x-s.stand[0],state.y-s.stand[1])>=1) return;
      state.face=s.face;
      done();
    });
  }
  function recover(p) {
    clearPick();
    if (!p || p.room!==state.room || state.recovery || engine.busy) return;
    const finish=()=>{
      if (!world.retrieve(p)) return;
      changed();
      tSay('You put the '+name(p.thing)+' back in your bag.');
    };
    if (p.at) walk(world.here(p.at),finish);
    else {
      const turn=++revision;
      engine.walkTo(p.x,p.y,()=>{
        if (turn===revision && Math.hypot(state.x-p.x,state.y-p.y)<1) finish();
      });
    }
  }
  // Both tapLeft and the existing Actions shortcut call this with the original record.
  takeLeft=recover;
  function offer(s) {
    const p=world.at(s.id);
    if (!p) return false;
    const item=name(p.thing);
    if (s.recipient) {
      tSay('The '+s.recipient.name+' is holding your '+item+'.',[
        ['Ask for it back',()=>recover(p)],['Let them keep it',()=>{}]]);
    } else {
      tSay('You left the '+item+' '+p.how+' the '+s.name+'.',[
        ['Pick up the '+item,()=>recover(p)],['Leave it here',()=>{}]]);
    }
    return true;
  }
  function send(k,verb,s,how) {
    clearPick();
    if (!s || !world.held(k)) return;
    const error=world.problem(k,s.id,verb,how);
    if (error) return tSay(error);
    walk(s,()=>{
      const choice=world.propose(k,s.id,verb,how);
      if (choice.error) return tSay(choice.error);
      const give=verb==='give';
      const phrase='the '+name(k)+(give?' to the '+s.recipient.name:' '+s.surface.how+' the '+s.name);
      function finish() {
        if (!choice.commit()) return;
        changed();
        tSay(give?'The '+s.recipient.name+' keeps the '+name(k)+' for you.':'You put '+phrase+'.');
      }
      if (give) tSay('Give '+phrase+'?', [['Give it',finish],['Keep it in my bag',world.cancel]]);
      else finish();
    });
  }
  function aim(k,verb) {
    interrupt();
    if (!world.held(k)) return;
    if (!items[k].movable) return tSay('Keep the '+name(k)+'. You still need it.');
    if (verb==='give' && !recipients().length) return tSay('There is no one here to give it to.');
    aimAt(k,verb);
  }
  function drop(k) {
    clearPick();
    if (!world.held(k) || !items[k].movable) return tSay('Keep that in your bag.');
    if (engine.walking || engine.busy) return tSay('Stop walking first.');
    if (world.drop(k)) {
      changed();
      tSay('You put the '+name(k)+' down. Tap it to pick it up again.');
    } else tSay('Walk a few steps first. There is already something here.');
  }
  function inventory(k) {
    const s=items[k];
    const row={id:'tp:'+k,name:tPLabel(k),look:s.description || s.label};
    if (s.movable) {
      row.put=()=>aim(k,'put');
      row.drop=()=>drop(k);
      if (recipients().length) row.give=()=>aim(k,'give');
      row.use=()=>aim(k,'use');
    }
    return row;
  }
  INVW.splice(0,INVW.length,{w:'tally',here:()=>true,list:()=>state.pocket.map(inventory)});

  // The Tally read-aloud card delays the buttons. Attach each item's Bag
  // picture when the shell actually renders that choice, including on replay.
  const buttons=tBtns;
  tBtns=options=>{
    buttons(options);
    options.forEach((option,i)=>{
      if (!option.picture) return;
      const button=$('toy').querySelector('[data-tb="'+i+'"]');
      if (!button) return;
      const img=new Image(40,40);
      img.alt='';
      img.src=art(option.picture);
      img.style.cssText='object-fit:contain;vertical-align:middle;margin-right:6px;pointer-events:none';
      button.prepend(img);
    });
  };
  function itemChoice(k,action) {
    return Object.assign([tPLabel(k),action],{picture:items[k].picture});
  }
  function matches(k,word) {
    return [name(k),...(items[k].itemWords||[])].some(w=>w.toLowerCase()===word);
  }
  function choose(options) {
    if (options.length===1) options[0][1]();
    else tSay('Which one?', [...options,['Cancel',clearPick]]);
  }
  function destination(k,verb,how,where) {
    if (verb==='drop' && !where) return drop(k);
    if (!where) return aim(k,verb);
    const targets=current().spots.filter(s=>[s.name,...(s.words||[])].includes(where));
    if (!targets.length) return tSay('You can’t find that here.');
    choose(targets.map(s=>[s.name,()=>send(k,verb,s,how)]));
  }
  // A typed name can refer to several things. Keep the exact ID or placement
  // in each choice. A guess must never list a find hidden inside a container.
  function command(text) {
    const pickup=text.match(/^(?:take|pick up) (?:the )?(.+)$/);
    if (pickup) {
      const options=[];
      for (const p of state.placed) if (p.room===state.room && matches(p.thing,pickup[1])) {
        options.push(itemChoice(p.thing,()=>recover(p)));
      }
      for (const s of current().spots) {
        if (s.movable && s.surface?.how==='on' && !state.taken[s.item] && matches(s.item,pickup[1])) {
          options.push(itemChoice(s.item,()=>engine.tapSpot(s.id)));
        }
      }
      if (!options.length) return false;
      interrupt();
      choose(options);
      return true;
    }
    const m=text.match(/^(put|give|drop|use) (?:the )?(.+?)(?: (in|on|under|behind|to) (?:the )?(.+))?$/);
    if(!m) return false;
    const [,verb,what,how,where]=m;
    const keys=state.pocket.filter(k=>matches(k,what));
    if (!keys.length) return false;
    interrupt();
    choose(keys.map(k=>itemChoice(k,()=>destination(k,verb,how,where))));
    return true;
  }
  return {aim,send,command,changed,draw,offer,interrupt,itemChoice};
}
