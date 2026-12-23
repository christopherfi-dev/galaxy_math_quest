// The optional guest server advertises itself on this exact page. Keep NET off.
// The station save never goes to the room. Only battle inputs travel between guests.
window.kisClassroom = (() => {
  const key = KEY + '-synthetic-guest';
  let guest = null, available = false;
  try { guest = JSON.parse(localStorage.getItem(key)); } catch {}
  function remember() {
    try { localStorage.setItem(key, JSON.stringify(guest)); } catch {}
  }
  function progress() {
    const count = gmqBattleCount(S, 0);
    return {
      used: guest.used, computer: count.used_game, jobs: count.jobs + count.finds,
      quests: count.quests, belts: count.belts, seed: S.packSeed || 1,
      done: Object.fromEntries(TASKS.map(([id]) => [id, !!S.done[id]])),
      parts: Object.fromEntries(PARTS.map(part => [part, S.pv?.[part]?.i])),
      cards: (S.cards || []).map(c => c?.id).filter(Boolean)
    };
  }
  async function call(body) {
    if (!available || !guest || !kisTab.current()) return null;
    const timer = new AbortController();
    const timeout = setTimeout(() => timer.abort(), 8000);
    try {
      if (body.action === 'room') body = {...body, progress: progress()};
      const result = await fetch('./classmates', {
        method:'POST', mode:'same-origin', redirect:'error', cache:'no-store',
        headers:{'Content-Type':'application/json', 'X-KIS-Guest':guest.id},
        body: JSON.stringify(body), signal:timer.signal
      });
      const data = await result.json();
      if (Number.isInteger(data.liveUsed) && guest.used !== data.liveUsed && kisTab.current()) {
        guest.used = data.liveUsed;
        remember();
      }
      return data;
    } catch { return null; }
    finally { clearTimeout(timeout); }
  }
  function enter() {
    if (!available || !kisTab.current() || batHalf()) return;
    if (!guest) {
      const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2,'0')).join('');
      guest = {id, used:0};
      remember();
    }
    liveRoom();
  }
  async function connect() {
    if (!/^https?:$/.test(location.protocol)) return;
    try {
      const r = await fetch(location.pathname, {method:'HEAD', mode:'same-origin', cache:'no-store', redirect:'error'});
      available = r.ok && r.headers.get('X-KIS-Classmates') === 'guest-v1';
    } catch { return; }
    if (!available || !kisTab.current()) return;
    if (widget?.kind === 'trainer') batPanel();
    else if (guest && !widget && !batHalf()) liveResume();
  }
  window.addEventListener('load', connect, {once:true});
  return {enter, call, get available() { return available; }, get used() { return guest?.used || 0; }};
})();
