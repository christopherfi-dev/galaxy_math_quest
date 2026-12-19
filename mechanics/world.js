// Shared decisions for an authored world. No DOM, clock, network or global user save.
(function (root) {
  'use strict';
  const directions = {north:[0,-1], south:[0,1], east:[1,0], west:[-1,0]};
  const owns = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  function check(ok,message) { if (!ok) throw new Error(message); }
  // Derive a compass grid from the same reciprocal doors the cadet walks through.
  // Reject overlaps and contradictory loops instead of showing a misleading map.
  function deckLayout(start,edges) {
    const positions=new Map([[start,[0,0]]]), used=new Set(['0,0']);
    for (const [id,[x,y]] of positions) {
      for (const {exit:{to,dx,dy}} of Object.values(edges[id])) {
        const next=[x+dx,y+dy], key=next.join(',');
        if (positions.has(to)) {
          check(positions.get(to).join(',')===key,'Conflicting map directions at '+to);
        } else {
          check(!used.has(key),'Overlapping map rooms at '+to);
          used.add(key);
          positions.set(to,next);
        }
      }
    }
    return positions;
  }

  function create(spec, previous) {
    const {rooms,start} = spec;
    check(/^[a-z][a-z0-9-]+$/.test(spec.id) && owns(rooms,start), 'Invalid world ID or start');
    const items = {}, spots = {}, edges = {};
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
      for (const s of r.spots) {
        check(valid(s.id) && !owns(spots,s.id), 'Repeated or invalid target '+s.id);
        check(point(s.stand) && s.box.length===4 && s.box.every(Number.isFinite)
          && s.box[0]<s.box[2] && s.box[1]<s.box[3], 'Bad target '+s.id);
        check(s.name && (s.text || (s.exit && !s.requires)) && !(s.requires && !s.exit) && !(s.item && (!s.label || !s.empty))
          && [s.item,s.exit,s.setback].filter(Boolean).length<=1, 'Bad action '+s.id);
        spots[s.id] = {room:id,spot:s};
        if (s.item) {
          check(!owns(items,s.item) && valid(s.item), 'Duplicate or invalid item '+s.item);
          items[s.item] = s;
        }
        if (s.exit) {
          const e=s.exit, dir=Object.keys(directions).find(d => directions[d][0]===e.dx && directions[d][1]===e.dy);
          check(dir && !edges[id][dir] && owns(rooms,e.to) && e.to!==id && point(e.enter) && point(e.walkIn), 'Bad exit '+s.id);
          check(!r.view && (!s.door || r.doors?.[s.door]), 'Exit needs a walkable room and valid door '+s.id);
          check((e.walkIn[0]-e.enter[0])*e.dx+(e.walkIn[1]-e.enter[1])*e.dy>0, 'Wrong walk-in direction '+s.id);
          if (s.door) {
            const sill=r.doors[s.door].arriveAt;
            check(point(sill) && sill.every((v,i)=>v===s.stand[i]), 'Door leaf misses sill '+s.id);
          }
          edges[id][dir] = s;
        }
      }
    }
    for (const [from, exits] of Object.entries(edges)) for (const s of Object.values(exits)) {
      const e=s.exit;
      const back=Object.values(edges[e.to]).find(b => b.exit.to===from && b.exit.dx===-e.dx && b.exit.dy===-e.dy);
      check(back && e.enter.every((v,i)=>v===back.stand[i]), 'Mismatched return sill '+s.id);
      check(!s.requires || owns(items,s.requires), 'Unknown key '+s.id);
    }
    // Keys in this format are permanent. Compute which rooms can actually be unlocked.
    const reachable = new Set([start]), found = new Set();
    let before;
    do {
      before=reachable.size;
      for (const id of reachable) for (const s of rooms[id].spots) if (s.item) found.add(s.item);
      for (const id of reachable) for (const s of Object.values(edges[id]))
        if (!s.requires || found.has(s.requires)) reachable.add(s.exit.to);
    } while (reachable.size!==before);
    check(reachable.size===Object.keys(rooms).length, 'Unreachable room or key behind its own gate');
    const state = previous ?? {world:spec.id,version:1, room:start, ...rooms[start].start,
      taken:{}, seen:[start], recovery:null, lit:true, showB:true, showC:true, darkOpt:'a1'};
    check(state.version===1 && state.world===spec.id && owns(rooms,state.room) && point([state.x,state.y])
      && Array.isArray(state.seen) && state.seen.every(k=>owns(rooms,k)) && state.taken && typeof state.taken==='object'
      && !Array.isArray(state.taken) && Object.keys(state.taken).every(k=>owns(items,k)&&state.taken[k]===true)
      && (state.recovery===null || (owns(spots,state.recovery) && spots[state.recovery].room===state.room
        && spots[state.recovery].spot.setback)), 'Unknown save. Preserve it for migration.');
    const positions=deckLayout(start,edges);
    function deck() {
      const visible=Array.from(positions.keys()).filter(id=>!rooms[id].mapHidden || state.seen.includes(id) || state.room===id);
      const left=Math.min(...visible.map(id=>positions.get(id)[0]));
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
        return {id,column:x-left+1,row:y-top+1,here,seen:here||state.seen.includes(id),links};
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
      state.taken[s.item]=true;
      return true;
    }
    // For a new, non-staked practice encounter. Existing battle/travel rules own their consequences.
    function fail(id) {
      if (!here(id)?.setback || state.recovery) return false;
      state.recovery=id;
      return true;
    }
    function resolve(choice) {
      const id=state.recovery;
      if (!id || !['retry','leave'].includes(choice)) return null;
      state.recovery=null;
      return {id,choice};
    }
    return {state,rooms,items,edges,deck,here,canPass,take,fail,resolve};
  }
  // Tally's findPath can snap or call a continuation after failing. Reject bad authored endpoints before play.
  function verifyRoutes(world, engine) {
    for (const [id,r] of Object.entries(world.rooms)) {
      const targets=[[r.start.x,r.start.y], ...r.spots.map(s=>s.stand)];
      if (id===world.state.room) targets.push([world.state.x,world.state.y]);
      for (const exits of Object.values(world.edges)) for (const {exit:e} of Object.values(exits))
        if (e.to===id) targets.push(e.enter,e.walkIn);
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
  const api={create,verifyRoutes,makeEngine};
  if(typeof module!=='undefined' && module.exports) module.exports=api;
  else root.GMQWorld=api;
})(globalThis);
