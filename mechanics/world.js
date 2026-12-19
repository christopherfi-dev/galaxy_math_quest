// Shared decisions for an authored world. No DOM, clock, network or global user save.
(function (root) {
  'use strict';
  const directions = {north:[0,-1], south:[0,1], east:[1,0], west:[-1,0]};
  const owns = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  function check(ok,message) { if (!ok) throw new Error(message); }
  // Derive a compass grid from the same reciprocal doors the cadet walks through.
  // Reject overlaps and contradictory loops instead of showing a misleading map.
  // A wide room extends west of its anchor. North and south doors stay on
  // the anchor column. Map size never changes a walking direction or a sill.
  function deckLayout(start,edges,width) {
    const positions=new Map([[start,[0,0]]]);
    for (const [id,[x,y]] of positions) {
      for (const {exit:{to,dx,dy}} of Object.values(edges[id])) {
        const next=[x+dx*(dx>0 ? width(to) : width(id)),y+dy];
        if (positions.has(to)) {
          check(positions.get(to).join(',')===next.join(','),'Conflicting map directions at '+to);
        } else {
          positions.set(to,next);
        }
      }
    }
    const used=new Set();
    for (const [id,[x,y]] of positions) {
      for(let i=0;i<width(id);i++) {
        const key=[x-i,y].join(',');
        check(!used.has(key),'Overlapping map rooms at '+id);
        used.add(key);
      }
    }
    return positions;
  }

  function create(spec, previous) {
    const {rooms,start} = spec;
    check(/^[a-z][a-z0-9-]+$/.test(spec.id) && owns(rooms,start), 'Invalid world ID or start');
    const items = {}, spots = {}, edges = {}, shortcuts = {};
    const valid = id => typeof id==='string' && /^[a-z][a-z0-9_]+$/.test(id) && !owns(Object.prototype,id);
    const pair = p => Array.isArray(p) && p.length===2 && p.every(Number.isFinite);
    const polygon = a => Array.isArray(a) && a.length>=3 && a.every(pair);
    const point = p => pair(p)
      && p[0]>=0 && p[0]<2000 && p[1]>=0 && p[1]<990;
    for (const [id,r] of Object.entries(rooms)) {
      check(valid(id) && point([r.start.x,r.start.y]), 'Bad room '+id);
      check(!r.view && polygon(r.floor) && Array.isArray(r.blocks) && r.blocks.every(polygon)
        && Array.isArray(r.furniture) && r.furniture.every(b=>b.length===4 && b.every(Number.isFinite))
        && r.depth.hFront>=r.depth.hBack && r.depth.hBack>0 && r.depth.yFront>r.depth.yBack, 'Bad geometry '+id);
      check(!r.fronts || r.fronts.every(f=>Number.isFinite(f.base) && polygon(f.poly)), 'Bad foreground '+id);
      edges[id] = {};
      shortcuts[id] = [];
      for (const s of r.spots) {
        check(valid(s.id) && !owns(spots,s.id), 'Repeated or invalid target '+s.id);
        check(point(s.stand) && s.box.length===4 && s.box.every(Number.isFinite)
          && s.box[0]<s.box[2] && s.box[1]<s.box[3], 'Bad target '+s.id);
        check(s.name && (s.text || (s.exit && !s.requires)) && !(s.requires && !s.exit) && !(s.item && (!s.label || !s.empty))
          && [s.item,s.exit,s.setback].filter(Boolean).length<=1, 'Bad action '+s.id);
        if (s.surface) check(['in','on'].includes(s.surface.how) &&
          (s.surface.how==='in' || point(s.surface.base)) && !s.exit && !s.recipient && !s.setback, 'Bad surface '+s.id);
        if (s.surface?.holder) check(s.surface.how==='in' && /^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(?:png|webp)$/.test(s.surface.holder) && point(s.surface.base)
          && Number.isFinite(s.surface.size) && s.surface.size>0, 'Bad container '+s.id);
        if (s.itemWords) check(s.item && Array.isArray(s.itemWords) && s.itemWords.every(w=>typeof w==='string' && w.trim()),
          'Bad item words '+s.id);
        if (s.recipient) check(s.recipient.name && valid(s.recipient.sprite) && point(s.recipient.base) && point(s.recipient.hand)
          && Number.isFinite(s.recipient.ratio) && s.recipient.ratio>0 && Array.isArray(s.recipient.accepts) && !s.exit &&
          !s.item && !s.setback, 'Bad recipient '+s.id);
        if (s.movable) check(s.item && valid(s.picture), 'Missing picture '+s.id);
        spots[s.id] = {room:id,spot:s};
        if (s.item) {
          check(!owns(items,s.item) && valid(s.item), 'Duplicate or invalid item '+s.item);
          check(!Object.values(items).some(other=>other.label.toLowerCase()===s.label.toLowerCase()),
            'Give each item a distinct label: '+s.label);
          items[s.item] = s;
        }
        if (s.exit) {
          const e=s.exit, dir=Object.keys(directions).find(d => directions[d][0]===e.dx && directions[d][1]===e.dy);
          check(dir && (e.shortcut===true || !edges[id][dir]) && owns(rooms,e.to) && e.to!==id && point(e.enter) && point(e.walkIn), 'Bad exit '+s.id);
          check(!r.view && (!s.door || r.doors?.[s.door]), 'Exit needs a walkable room and valid door '+s.id);
          check((e.walkIn[0]-e.enter[0])*e.dx+(e.walkIn[1]-e.enter[1])*e.dy>0, 'Wrong walk-in direction '+s.id);
          if (s.door) {
            const sill=r.doors[s.door].arriveAt;
            check(point(sill) && sill.every((v,i)=>v===s.stand[i]), 'Door leaf misses sill '+s.id);
          }
          if (e.shortcut===true) shortcuts[id].push(s);
          else edges[id][dir] = s;
        }
      }
    }
    for (const {spot:s} of Object.values(spots)) if (s.recipient) {
      check(!owns(items,s.id) && s.recipient.accepts.every(k=>owns(items,k)&&items[k].movable),
        'Bad recipient item '+s.id);
    }
    // A discovered passage connects two existing locations. It must have a
    // matching return, but never changes the public grid or grants initial access.
    for (const [from, exits] of Object.entries(edges)) for (const s of [...Object.values(exits),...shortcuts[from]]) {
      const e=s.exit;
      const back=(e.shortcut===true?shortcuts[e.to]:Object.values(edges[e.to])).find(b => b.exit.to===from && b.exit.dx===-e.dx && b.exit.dy===-e.dy);
      check(back && e.enter.every((v,i)=>v===back.stand[i]), 'Mismatched return sill '+s.id);
      check(!s.requires || (owns(items,s.requires) && !items[s.requires].movable), 'Unknown or movable key '+s.id);
    }
    // Keys in this format are permanent. Compute which rooms can actually be unlocked.
    const reachable = new Set([start]), found = new Set();
    let before;
    do {
      before=reachable.size;
      for (const id of reachable) for (const s of rooms[id].spots) if (s.item) found.add(s.item);
      for (const id of reachable) for (const s of Object.values(edges[id]))
        if (s.exit.shortcut!==true && (!s.requires || found.has(s.requires))) reachable.add(s.exit.to);
    } while (reachable.size!==before);
    check(reachable.size===Object.keys(rooms).length, 'Unreachable room or key behind its own gate');
    const layout=spec.layout ?? 1;
    // Each footprint maps directly to today's safe floor, even if the
    // player has skipped a previous layout. Keep single-rule worlds valid.
    const rules=r=>Array.isArray(r.formerFloor)?r.formerFloor:r.formerFloor?[r.formerFloor]:[];
    const supported=new Set([1,layout]);
    for(const room of Object.values(rooms))for(const fix of rules(room)){
      check(Number.isInteger(fix.from) && fix.from>=1 && fix.from<=layout &&
        Array.isArray(fix.box) && fix.box.length===4 && fix.box.every(Number.isFinite) &&
        fix.box[0]<fix.box[2] && fix.box[1]<fix.box[3] && point(fix.feet) && point(fix.drop),
        'Bad floor migration');
      supported.add(fix.from);
    }
    check(Number.isInteger(layout) && layout>0 && (!previous || supported.has(previous.layout ?? 1)),
      'Unknown save layout. Preserve it for migration.');
    const upgrade=previous && (previous.layout ?? 1)!==layout;
    // Work on a copy until the new floor, including relocated saves, passes route checks.
    const state = (upgrade ? structuredClone(previous) : previous) ?? {world:spec.id,version:1, room:start, ...rooms[start].start,
      taken:{}, seen:[start], recovery:null, lit:true, showB:true, showC:true, darkOpt:'a1'};
    check(state.version===1 && state.world===spec.id && owns(rooms,state.room) && point([state.x,state.y])
      && Array.isArray(state.seen) && state.seen.every(k=>owns(rooms,k)) && state.taken && typeof state.taken==='object'
      && !Array.isArray(state.taken) && Object.keys(state.taken).every(k=>owns(items,k)&&state.taken[k]===true)
      && (state.recovery===null || (owns(spots,state.recovery) && spots[state.recovery].room===state.room
        && spots[state.recovery].spot.setback)), 'Unknown save. Preserve it for migration.');
    // "Taken" remembers the discovery. A discovered item is in exactly one place.
    // Existing guest saves predate the two location lists. Reject contradictions before saving.
    const placed=state.placed ?? [], handed=state.handed ?? [];
    const away=new Set(), occupied=new Set();
    for (const [list,gift] of [[placed,false],[handed,true]]) {
      check(Array.isArray(list),'Unknown save. Preserve it for migration.');
      for (const p of list) {
        const s=spots[p?.at];
        const floor=!gift && p?.how==='floor' && p.at===null;
        check((floor ? owns(rooms,p.room) && point([p.x,p.y]) : s && s.room===p.room && !occupied.has(p.at)
          && (!s.spot.item || state.taken[s.spot.item])) &&
          owns(items,p.thing) && items[p.thing].movable &&
          state.taken[p.thing] && !away.has(p.thing) &&
          (floor || (gift ? s.spot.recipient?.accepts.includes(p.thing)
            : s.spot.surface && s.spot.surface.how===p.how)),
          'Unknown save. Preserve it for migration.');
        away.add(p.thing);
        if (!floor) occupied.add(p.at);
      }
    }
    if (upgrade) {
      // Only explicitly mapped former floor may move. Keep floor items out of
      // the Bag, including those saved in a different room from the cadet.
      for (const p of [state,...placed.filter(p=>p.how==='floor')]) {
        const fix=rules(rooms[p.room]).find(({from,box:[l,t,r,b]})=>
          from===(state.layout ?? 1) && p.x>=l && p.x<=r && p.y>=t && p.y<=b);
        if(fix)[p.x,p.y]=p===state ? fix.feet : fix.drop;
      }
    }
    state.layout=layout;
    state.placed=placed;
    state.handed=handed;
    function held(k) {
      return owns(items,k) && state.taken[k]===true &&
        !placed.some(p=>p.thing===k) && !handed.some(p=>p.thing===k);
    }
    function syncBag() { state.pocket=Object.keys(state.taken).filter(held); }
    syncBag();
    function at(id) {
      return [...placed,...handed].find(p=>p.at===id && p.room===state.room);
    }
    function problem(k,id,verb,how) {
      const s=here(id);
      if (!s || state.recovery) return 'You can’t do that here.';
      if (!held(k)) return 'That item is no longer in your bag.';
      if (!items[k].movable) return 'Keep the '+items[k].label+'. You still need it.';
      if (verb==='give') {
        if (how && how!=='to') return 'Choose who to give it to.';
        if (!s.recipient) return 'Choose someone here to give it to.';
        if (!s.recipient.accepts.includes(k)) return 'They hand it back to you.';
      } else if (verb==='put') {
        if (!s.surface) return s.blocked || 'There is no place to put it there.';
        if (how && how!==s.surface.how) return 'Try “'+s.surface.how+' the '+s.name+'” instead.';
      } else return 'Choose Put or Give first.';
      if (at(id) || (s.item && !state.taken[s.item])) {
        return s.surface?.how==='in' ? 'The '+s.name+' is full.' : 'That place is already in use.';
      }
      return null;
    }
    // A proposal lives only while the child is choosing. A second proposal or a
    // changed inventory invalidates it, even if the same thing comes back later.
    let pending=null;
    function cancel() { pending=null; }
    function propose(k,id,verb,how) {
      cancel();
      const error=problem(k,id,verb,how);
      if (error) return {error};
      const room=state.room;
      const choice={commit(){
        if (pending!==choice) return false;
        cancel();
        if (state.room!==room || problem(k,id,verb,how)) return false;
        const p={thing:k,room,at:id};
        if (verb==='give') handed.push(p);
        else placed.push({...p,how:here(id).surface.how});
        syncBag();
        return true;
      }};
      pending=choice;
      return choice;
    }
    function drop(k) {
      if (state.recovery || !held(k) || !items[k].movable) return false;
      cancel();
      const {room,x,y}=state;
      // Keep the two floor touch targets separate.
      if (placed.some(p=>p.room===room && p.how==='floor' && Math.hypot(x-p.x,y-p.y)<100)) return false;
      placed.push({thing:k,room,at:null,how:'floor',x,y});
      syncBag();
      return true;
    }
    function retrieve(p) {
      if (!p || state.recovery || state.room!==p.room || (!placed.includes(p) && !handed.includes(p))) return false;
      const list=placed.includes(p)?placed:handed;
      cancel();
      list.splice(list.indexOf(p),1);
      syncBag();
      return true;
    }
    const width=id=>rooms[id].mapWidth ?? 1;
    for (const id of Object.keys(rooms)) check([1,2].includes(width(id)),'Bad map width '+id);
    const positions=deckLayout(start,edges,width);
    function deck() {
      const visible=Array.from(positions.keys()).filter(id=>!rooms[id].mapHidden || state.seen.includes(id) || state.room===id);
      const left=Math.min(...visible.map(id=>positions.get(id)[0]-width(id)+1));
      const top=Math.min(...visible.map(id=>positions.get(id)[1]));
      return visible.map(id=>{
        const [x,y]=positions.get(id), links=[];
        for (const [dir,opposite] of [['south','north'],['east','west']]) {
          const s=edges[id][dir], to=s?.exit.to;
          if (!s || !visible.includes(to)) continue;
          const locked=[s,edges[to][opposite]].some(door=>door.requires && !state.taken[door.requires]);
          links.push({to,dir,kind:locked?'locked':'door'});
        }
        const here=state.room===id;
        return {id,column:x-left+1,row:y-top+1,...(width(id)>1?{width:width(id)}:{}),here,seen:here||state.seen.includes(id),links};
      });
    }
    function here(id) {
      return owns(spots,id) && spots[id].room===state.room ? spots[id].spot : null;
    }
    function canPass(id) {
      const s=here(id);
      return !!(s && s.exit && !state.recovery && (!s.requires || state.taken[s.requires]));
    }
    // The host offers a choice first. Recheck location and ownership when it is accepted.
    function take(id) {
      const s=here(id);
      if (!s?.item || state.recovery || state.taken[s.item]) return false;
      cancel();
      state.taken[s.item]=true;
      syncBag();
      return true;
    }
    // For a new, non-staked practice encounter. Existing battle/travel rules own their consequences.
    function fail(id) {
      if (!here(id)?.setback || state.recovery) return false;
      cancel();
      state.recovery=id;
      return true;
    }
    function resolve(choice) {
      const id=state.recovery;
      if (!id || !['retry','leave'].includes(choice)) return null;
      state.recovery=null;
      return {id,choice};
    }
    return {state,rooms,items,edges,deck,here,canPass,take,held,at,problem,propose,cancel,drop,retrieve,fail,resolve};
  }
  // Tally's findPath can snap or call a continuation after failing. Reject bad authored endpoints before play.
  function verifyRoutes(world, engine) {
    for (const [id,r] of Object.entries(world.rooms)) {
      const targets=[[r.start.x,r.start.y], ...r.spots.map(s=>s.stand)];
      for (const p of world.state.placed) if (p.room===id && p.how==='floor') targets.push([p.x,p.y]);
      if (id===world.state.room) targets.push([world.state.x,world.state.y]);
      for (const source of Object.values(world.rooms)) for (const {exit:e} of source.spots)
        if (e?.to===id) targets.push(e.enter,e.walkIn);
      for (const p of targets) check(engine.walkable(r,...p), id+' blocked feet '+p);
      for (const p of targets) {
        for (const q of targets) {
          if (p[0]===q[0] && p[1]===q[1]) continue;
          const path=engine.findPath(r,p,q);
          const end=path?.at(-1);
          check(end && Math.hypot(end[0]-q[0],end[1]-q[1])<1, id+' unreachable '+p+' to '+q);
          let [x,y]=p;
          for (const [u,v] of path) {
            const n=Math.ceil(Math.hypot(u-x,v-y)/.75);
            for(let i=1;i<=n;i++) {
              check(engine.walkable(r,x+(u-x)*i/n,y+(v-y)*i/n), id+' crosses a block '+p+' to '+q);
            }
            x=u; y=v;
          }
        }
      }
    }
  }

  // One entry for a painted world in a Tally-compatible host. Story hooks stay with the caller.
  function makeEngine(world, factory, base, hooks) {
    const {rooms,state}=world;
    const host={
      ...base, ...hooks,
      world:'station', idp:state.world+'-', only:Object.keys(rooms), rooms,
      things:hooks.things || {}, state:()=>state,
      shut:id=>!world.canPass(id) || !!hooks.shut?.(id,state),
      paused:()=>!!state.recovery || !!base.paused?.() || !!hooks.paused?.()
    };
    const engine=factory(host);
    check(engine.WORLD==='station', 'Expected Tally movement and controls');
    verifyRoutes(world,engine);
    return engine;
  }
  // A view of already visible Bag rows. Keep discovery order inside each group.
  // The host supplies known requests. Never infer one from a future puzzle.
  function bagOrder(rows, currentWorld) {
    const rank=row=>(row.w===currentWorld?0:2)+(row.group==='quest'?0:1);
    return [...rows].sort((a,b)=>rank(a)-rank(b));
  }
  const api={create,verifyRoutes,makeEngine,bagOrder};
  if(typeof module!=='undefined' && module.exports) module.exports=api;
  else root.GMQWorld=api;
})(globalThis);
