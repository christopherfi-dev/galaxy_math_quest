/* VOLTARA PLAYED LIKE KIS STATION.
   [Marc, 2 January 2027: "Do what you can to align this with the KIS station."]
   Voltara keeps its side view, its maths and its story. Its cadet gets KIS's steps, and the child gets KIS's full-screen picture, bar, card and Bag.
   Everything here waits for Voltara: no other place changes. `var`, because the page may ask before these lines run. */
function vKis() { return !!S && S.mode === 'planet'; }

/* ---------- KIS's steps ---------- */
/* The same pictures and the same rhythm as the station: four drawn frames for two steps, counted from how far the cadet has moved, so the feet don't slide. */
var VSTEP = .43, VSTAND = 1, VFRAMES = {}, VME = {}, VPACE = 0;
const vTall = h => Math.max(48, h * .175);      // the cadet: a little under the Council Hall's door
/* How far to move now. The pace belongs to the cadet's height, as at KIS. It starts and stops softly. A hop over the river keeps its old speed. */
function vPace(dark, d, dt) {
  const w = vw, H = vTall(Math.max(220, vh)) * .95;
  if (PL.idle) VPACE = 0;
  VPACE += dt;
  if (V().sc === 'river' && PL.x > .19 && PL.x < .81) return .3 * dt;
  const soft = calm ? 1 : Math.max(.32, Math.min(1, .43 + VPACE * 5, .36 + Math.abs(d) * 2000 / 82));
  return Math.min(.2, 2.1 * H / w) * (dark ? .45 : 1) * soft * dt;
}
function vFrame(name) {
  let o = VFRAMES[name];
  if (!o && !TWEBP.done) return { ok: false };      // a moment later the page knows which kind of picture it can use
  if (!o) { o = VFRAMES[name] = { im: new Image(), ok: false }; o.im.onload = () => { o.ok = true; snap = true; }; o.im.src = TALLY_IMG + name + (TWEBP.ok ? '.webp' : '.png'); }
  return o;
}
// Cadet 2 has no drawn steps. At KIS that cadet walks with legs cut from the standing picture, and it does the same here.
const vFrames = look => look === 2 ? null : [1, 2, 3, 4].map(n => vFrame('cadet_' + look + '_walk_R_' + n)), vSides = look => ['left', 'right'].map(d => nearImg(look, d));
function vLegs(im, w, H, phase, right) {
  const part = (top, bottom) => cx.drawImage(im, 0, im.naturalHeight * top, im.naturalWidth, im.naturalHeight * (bottom - top), -w / 2, H * (top - 1), w, H * (bottom - top));
  const turn = (x, y, deg) => { const X = (x - .5) * w, Y = (y - 1) * H; cx.translate(X, Y); cx.rotate(deg * Math.PI / 180); cx.translate(-X, -Y); };
  const sw = Math.sin(phase * Math.PI), sp = Math.cos(phase * Math.PI), fwd = right ? -1 : 1;
  const leg = (swing, knee, far) => {
    cx.save(); if (far) cx.filter = 'brightness(.8)';
    turn(.49, .67, fwd * 22 * swing); part(.67, .84);
    turn(.49, .82, -fwd * 42 * Math.max(0, knee)); part(.81, 1);
    cx.restore();
  };
  leg(-sw, -sp, true); part(0, .69); leg(sw, sp);
}
/* One cadet on the ground, the child's own or a classmate. o remembers how far this one has walked. up: how high a hop is. Until the steps are here, the
   cadet faces the front. */
function vWalker(o, X, Y, s, look, dir, moving, up = 0) {
  if (location.protocol === 'file:') return false;
  const side = dir === 'left' || dir === 'right', H = s * .95, foot = Y + s * .37, frames = vFrames(look), ready = frames ? frames.every(f => f.ok) : vSides(look).every(f => f && f.ok);
  const gone = Math.abs(X - (o.at ?? X)); o.at = X;
  if (moving && gone < vw * .2) o.phase = (o.phase || 0) + gone / (VSTEP * H);
  else if (!moving) o.phase = 0;
  if (!side || !ready) return nearPaint(X, Y + up, s, look, 'down', false, 0);
  const stepping = moving && !calm, phase = o.phase || 0, hop = up < -s * .02, flip = !!frames && dir === 'left';
  const im = (frames ? frames[hop ? 0 : stepping ? Math.floor(phase * 2) % 4 : VSTAND] : nearImg(look, dir)).im;
  const tall = H * (stepping || calm ? 1 : 1 + Math.sin(tNow * 1.8) * .006), w = H * im.naturalWidth / im.naturalHeight;
  const bob = stepping && !hop ? -Math.abs(Math.sin(phase * Math.PI)) * H * .014 : 0;
  cx.fillStyle = 'rgba(0,0,0,.32)'; cx.beginPath(); cx.ellipse(X, foot, s * .24, s * .08, 0, 0, 7); cx.fill();
  cx.save(); cx.translate(X, foot + up + bob); if (flip) cx.scale(-1, 1);
  if (!frames && stepping && !hop) vLegs(im, w, tall, phase, dir === 'right'); else cx.drawImage(im, -w / 2, -tall, w, tall);
  cx.restore();
  return true;
}
/* The child's own cadet. As at KIS, standing keeps the way they walked, and now and then the cadet looks round. */
function vMe(X, Y, up, s, moving) {
  const look = myCadet(), side = PL.face > 0 ? 'right' : 'left';
  if (moving) { VME.glance = ''; VME.next = 6; VME.walked = true; }
  else if (!calm && PL.idle > (VME.next || 6)) { VME.glance = VME.glance ? '' : VME.walked ? 'down' : Math.random() < .5 ? 'left' : 'right'; VME.next = PL.idle + (VME.glance ? .9 : 7 + Math.random() * 6); }
  const dir = moving ? side : VME.glance || (VME.walked ? side : 'down');
  if (!vWalker(VME, X, Y, s, look, dir, moving, up) && !nearPaint(X, Y + up, s, look, dir, moving, PL.step)) drawAstro(X, Y + up, s, moving, dir, PL.step);
  if (NEARTAGS.length) nearTagFlush((NEAR.tagMe || [X, Y])[0], (NEAR.tagMe || [X, Y])[1]);
}
/* Where to stop: beside a person, so that both can be seen, or in front of a thing. */
function vBeside(t) { const side = PL.x < t.x ? -1 : 1; return vSomeone(t) ? side * .065 : Math.abs(PL.x - t.x) < .03 ? 0 : side * .035; }
/* Once there, the cadet turns to the person or the thing, as at KIS. */
function vTurn(t) { if (Math.abs(t.x - PL.x) > .005) PL.face = t.x > PL.x ? 1 : -1; VME.glance = ''; VME.next = 6; VME.walked = true; PL.idle = 0; }
/* KIS's gold ring shows where the cadet is going. */
function vRing(w, gy) {
  if (PL.to == null || PL.to > .98 || PL.to < .02 || Math.abs(PL.to - PL.x) * w < w * .04) return;
  const k = w / 2000 * 1.15; cx.save(); cx.strokeStyle = '#ffe2a7'; cx.lineWidth = Math.max(2, 4 * k); cx.shadowColor = '#ffb84a'; cx.shadowBlur = 10 * k;
  cx.beginPath(); cx.ellipse(PL.to * w, gy, 44 * k, 16 * k, 0, 0, 7); cx.stroke(); cx.restore();
}
/* The name over a thing nearby. Two things can stand close together, as the ship and the fruit tree do on a phone. Then the second name goes above the first. */
var VPILLS = [];
function vPill(text, X, Y) {
  cx.font = `700 ${Math.max(12, vw * .018)}px "Andika", "Trebuchet MS", sans-serif`;      // pill()'s own
  const half = cx.measureText(text).width / 2 + 9;
  while (VPILLS.some(p => Math.abs(p.X - X) < p.half + half && Math.abs(p.Y - Y) < 24)) Y -= 24;
  VPILLS.push({ X, Y, half }); pill(text, X, Y);
}

/* ---------- KIS's bar ---------- */
/* Turned on when the child lands and off when they leave. */
function vBar(on) {
  document.body.classList.toggle('volt', on);
  if (on) VME = {};
  const ship = $('m_ship'), cards = $('m_cards');
  if (on) $('tbrief').append(ship, cards); else $('m_words').before(ship, cards);
  const title = $('trailBtn').querySelector('strong'); vBar.title ??= title.innerHTML; title.innerHTML = on ? 'Planet Voltara' : vBar.title;
  vBar.lead = ''; vAimOff(); vCard.place(); drawBag();
  if (on && !$('toy').hidden) return;
  delete document.body.dataset.tray; document.body.classList.remove('writing'); if (MENU.open) menuOpen(null);
  $('writeBtn').textContent = vTypeWord();
}
const vTypeWord = () => vKis() ? 'Type an action' : 'Type a command';
/* What to do next: the Mission's own first step that isn't done. */
function vLead() {
  const next = STEPS.find(s => !vDone(s[0])), words = next ? next[1] : 'Voltara shines.';
  if (vBar.lead !== words) { vBar.lead = words; $('nextLead').textContent = words; }
  if (VAIM && VAIM.sc !== V().sc) vAimWords();      // somewhere new: someone may be here
}
/* My ship and My cards sit in the bar, as at KIS. */
$('tbrief').addEventListener('click', e => {
  const b = vKis() && e.target.closest('.mbtn'); if (!b) return;
  e.stopImmediatePropagation(); if (READ.open || widget) return;
  if (MENU.open === b.dataset.m) return vBar.fold();
  vBar.tray('quick'); document.body.dataset.tray = 'quick'; menuOpen(b.dataset.m);
}, true);
/* Actions. The doing words are KIS's, with Voltara's own talk, eat and dig. A doing word waits in the yellow bar for a touch. A thing in the Here row is the same as touching it in the picture. */
const VTAP = { go: 'Tap a door or direction', dig: 'Tap the ground', eat: 'Tap a thing', use: 'Tap a thing or choose from your bag' };
document.addEventListener('click', e => {
  const b = vKis() && !widget && !READ.open && e.target.closest('#side button'); if (!b) return;
  if (b.id === 'hintb' || b.closest('#dirs')) return vBar.fold();
  const { v, w, vb } = b.dataset; if (!v && !w && !vb) return;
  e.stopImmediatePropagation();
  if (v) {
    clearPick(); if (!['use', 'go'].includes(v)) vBar.fold(); if (v === 'give') return vPickFor('give');
    $('cmd').value = v + ' '; mark(); return vAimBar(v + ' · ' + (VTAP[v] || 'Tap a person or object') + '  ×');
  }
  const verb = vDraft(), t = w ? vThings().find(t => t.x != null && (t.spot ? t.spot.name.toLowerCase() : t.words[0]) === w) : vInvAll().find(t => t.id === vb); vBar.fold(); if (!t) return;
  if (w) return vTap(t, verb) || act(verb + ' ' + w);
  if (verb === 'use') return vAim(t, 'use');
  if (verb && vb.startsWith('i:')) return act(verb + ' ' + ITEM_WORDS[vb.slice(2)][0]);
  clearPick(); vInvOpen(vb);
}, true);
/* Only typed words are shown back in blue. A touch isn't, as at KIS. */
var VTYPED = false;
function vHush() { return vKis() && !VTYPED; }
/* The doing word that waits. "Go" needs no waiting: every touch walks. */
function vDraft() { const d = $('cmd').value.trim().toLowerCase(); if (d !== 'go') return d; clearPick(); return ''; }
/* The Bag row in Actions: everything the child carries. */
function vBagRow() {
  const all = vInvAll();
  $('bag').innerHTML = '<span class="lab">Bag</span><button class="word invb" type="button" id="invb">Inventory</button>' + all.map(t => `<button class="word item" type="button" data-vb="${t.id}">${esc(t.name)}</button>`).join('');
  $('invb').onclick = () => { clearPick(); vInvOpen(); };
}

/* ---------- KIS's card ---------- */
/* Words come up over the whole screen, low enough to leave the cadet in sight. What the child can do about them is on the same card. */
var vCard = (() => {
  const card = $('card'), row = $('cardrow'), ok = $('cardok'), home = card.parentNode, after = card.nextSibling, role = card.getAttribute('role'), label = card.getAttribute('aria-label');
  const layer = document.createElement('dialog'); layer.id = 'roomReading'; layer.setAttribute('aria-labelledby', 'cardtext'); layer.addEventListener('cancel', e => e.preventDefault()); document.body.append(layer);
  let choices = null;
  function place() {
    const here = card.parentNode === layer; if (vKis() === here) return;
    if (here) { layer.close(); home.insertBefore(card, after); card.setAttribute('role', role); card.setAttribute('aria-label', label); }
    else { layer.append(card); card.removeAttribute('role'); card.removeAttribute('aria-label'); }
  }
  function refresh() {
    place();
    if (card.hidden || !READ.open) {
      if (layer.open) layer.close(); ok.hidden = false; row.querySelectorAll('[data-tb]').forEach(b => b.remove()); delete row.dataset.wait; choices = null; return;
    }
    if (card.parentNode !== layer) return;
    if (!layer.open) layer.showModal();
    const show = choices && READ.i === READ.q.length - 1; ok.hidden = !!show; if (!show) return;
    if (!row.querySelector('[data-tb]')) { const active = choices; active.forEach(([word, answer], i) => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.tb = i; b.textContent = word; b.addEventListener('pointerdown', e => e.stopPropagation());
      b.onclick = () => { if (choices !== active || ok.disabled || !READ.open) return; const asked = lines[lines.length - 1]; readOk(true); refresh(); answer(); if (!READ.open && !SAYQ.length && lines[lines.length - 1] === asked) { lines.length = 0; drawLog(); } };
      row.append(b); }); }
    row.style.setProperty('--reading-time', READ.wait + 'ms'); row.dataset.wait = ok.disabled ? 'waiting' : ''; row.querySelectorAll('[data-tb]').forEach(b => { b.disabled = ok.disabled; });
  }
  // Enter and the space bar never answer for the child.
  window.addEventListener('keydown', e => { if (layer.open && choices && ok.hidden && ['Enter', ' '].includes(e.key)) e.stopPropagation(); }, true);
  const watch = new MutationObserver(refresh); watch.observe(card, { attributes: true, attributeFilter: ['hidden', 'class'] }); watch.observe(ok, { attributes: true, attributeFilter: ['disabled'] });
  /* Put choices under the words on the card. Words the child has read before still need their card, but not their wait. */
  function ask(options) { if (!READ.open) { const last = lines[lines.length - 1]; readShow(last ? last.text : ''); clearTimeout(READ.tm); ok.disabled = false; } choices = options; refresh(); }
  return { place, ask };
})();
const vAsk = (text, options) => { say(text); vCard.ask(options); };
const vSayCard = text => { say(text); if (!READ.open) readShow(text); };
/* Where a long text may be cut into cards. Someone's first word or two, such as "1,650?", stay with what they say next. */
function vTogether(sentences) {
  const out = [];
  for (const s of sentences) { const last = out[out.length - 1]; if (last && /^["“][^"”]*$/.test(last) && READW(last) < 3) out[out.length - 1] += s; else out.push(s); }
  return out;
}

/* ---------- touching things ---------- */
const vMeet = (t, verb, item) => { FOCUS = { k: 'planet:' + V().sc, id: t.spot ? t.spot.name : t.id }; vGoTo(t, () => vDo(t, verb, item)); };
/* A touch on a person or a thing: the cadet walks there, then one answer. Something to take and the way home are offered on the card. */
function vTap(t, draft) {
  if (VAIM) { if (t.id) vAimTap(t); return true; }
  if (draft === 'dig') { vGoTo(t, () => act('dig')); return true; }      // beside it, where a hole can be
  if (/^look (in|under|behind)$/.test(draft)) { act(draft + ' ' + (t.spot ? t.spot.name.toLowerCase() : t.words[0])); return true; }
  if (!t.id || /^(look|take|open|push|use|talk|eat|give|feed|dig)$| (on|to)$/.test(draft)) return false;      // the sky, or a doing word that waits: act() puts the two together
  if (t.id === 'fruit' && !has('burst')) vGoTo(t, () => vAsk(VDO.fruit.look, [['Take one', () => vDo(t, 'take')], ['Leave it there', () => {}]]));
  else if (t.id === 'ship') vGoTo(t, () => vAsk(VDO.ship.look, [['Fly away', () => act('fly')], ['Step back', () => {}]]));
  else vMeet(t, t.tap || 'look');
  return true;
}
/* A touch on the ground. "Dig" digs there. */
const vThere = draft => draft === 'dig' ? () => act('dig') : null;

/* ---------- KIS's Bag ---------- */
/* Touch the thing. Choose Give, Use or Join with. Then touch the person or the thing. Nothing is ever put down. */
var VAIM = null, VTELL = 0;
const VKT = /*KTTHINGS*/;
const VSTORY = 'kis-fg-story-01', vStory = () => { try { return JSON.parse(localStorage.getItem(VSTORY)) || {}; } catch (e) { return {}; } };
const vInvPer = () => { const w = window.innerWidth, h = window.innerHeight; return h < 720 && (w < 600 || h < 500) ? 3 : w < 600 ? 4 : h > 900 && w < h ? 12 : 9; };
const vInvPic = (t, size) => t.pic || invPic({ id: t.id, w: t.from }, size);
/* What the child carries: Voltara's things first, then what came from KIS Station and Tally Station. */
function vInvAll() {
  const mine = invAll().filter(t => ['travels', 'tally'].includes(t.w)).map(t => ({ id: t.id, name: t.name, look: t.look, group: t.group, from: t.w }));
  const s = vStory(), shelf = (s.myShip || {}).shelf || [], kis = (s.pocket || []).filter(k => !(s.tied && k === 'string') && !shelf.includes(k)).map(k => [k, VKT[k === 'magnet' && s.tied ? 'magnet-tied' : k]]).filter(x => x[1])
    .map(([k, [name, look, pic]]) => ({ id: 'kis:' + k, name, look, pic, group: 'other', from: 'kis' }));
  const quest = mine.filter(t => t.group === 'quest'), all = quest.concat(mine.filter(t => t.group !== 'quest'), kis);
  return all.map(t => ({ ...t, w: 'kis', give: () => vAim(t, 'give'), use: () => vAim(t, 'use'), ...vJoins(t, all.length, s) }));
}
const vHeld = id => vInvAll().some(t => t.id === id);
const vTheRow = t => /^[A-Z]\w*[’']s /.test(t.name) ? t.name : 'the ' + (/^[A-Z][a-z]+[A-Z]/.test(t.name) ? t.name : t.name.charAt(0).toLowerCase() + t.name.slice(1));      // the FlavorBurst keeps its capitals
/* Joining, in KIS's words. The string still ties to the magnet, and the station knows about it when the child comes back. This is the one thing Voltara
   writes in the station's save. It goes through kisTab, which guards both saves. */
function vTie(on) { const s = vStory(); s.tied = on; try { if (!s.pocket || !kisTab.store(VSTORY, JSON.stringify(s))) return false; } catch (e) { return false; } drawBag(); return true; }
function vJoins(t, n, s) {
  const bag = ['Bag', () => vInvOpen(t.id)], back = ['Step back', () => {}];
  if (t.id === 'kis:magnet' && s.tied) return { untie: () => { if (vTie(false)) vAsk('You untie the string from the magnet. You have both.', [bag, back]); } };
  if (n < 2) return {};
  return { join: () => vInvOpen(null, { note: 'What would you like to join to ' + vTheRow(t) + '?', skip: t.id, take: id => {
    const pair = [t.id, id], any = (...k) => k.some(x => pair.includes('kis:' + x));
    if (any('magnet') && any('string')) { if (!vTie(true)) return; const m = vInvAll().find(x => x.id === 'kis:magnet'); return vAsk('You tie the string to the loop on the magnet.', [['Bag', () => vInvOpen('kis:magnet')], ['Use', () => vAim(m, 'use')], back]); }
    const line = s.tied || !any('magnet', 'string') ? 'You try to fit them together. They won’t stay put.' : any('magnet') && any('wrench', 'bolt', 'key', 'card') ? 'Clink! The magnet sticks. You pull it off again.' : any('string') ? 'The string slips off when you pull it tight.' : 'You press them together. They pull apart too easily.';
    vAsk(line + ' You still have both.', [bag, back]); } }) };
}
function vPickFor(verb) {
  clearPick(); if (!vInvAll().length) return say('Your bag is empty. Tap a thing to examine it.');
  vInvOpen(null, { note: 'Tap the thing you want to ' + verb + '.', take: id => { const t = vInvAll().find(t => t.id === id); if (t) vAim(t, verb); } });
}
/* Who can be given something: the people here, and the animals who talk. */
const vSomeone = t => t.tap === 'talk', vAnyone = () => vThings().some(vSomeone);
/* On these a thing does something. Give does the same as Use, so a child who mixes them up still gets there. */
const VFITS = { burst: ['gumble', 'butterfly', 'Zoo'], ckey: ['tower'], stone: ['hatch', 'glassmaker'], lantern: ['hatch', 'glassmaker'], blantern: ['glassmaker'], sand: ['glassmaker'] };
/* Through these the child takes the choice along. */
const VWAYS = { hall: 'go', exit: 'go', hatch: 'open' };
function vAimBar(words, cancel) { const aim = $('aim'); aim.hidden = false; aim.textContent = words; if (cancel) aim.insertAdjacentHTML('beforeend', ' <b class="aimx">Cancel\u00a0×</b>'); }
function vAimOff() { VAIM = null; VTELL++; }
function vAim(t, verb) {
  clearPick(); VAIM = { t, verb }; lines.length = 0; drawLog(); vAimWords(); vBar.update();
}
function vAimWords() { const { t, verb } = VAIM; VAIM.sc = V().sc; vAimBar((verb === 'give' ? 'Give ' : 'Use ') + vTheRow(t) + ' · ' + (verb === 'use' ? 'Tap a person or thing' : vAnyone() ? 'Tap someone' : 'Find someone'), true); }
function vAimTap(t) {
  const { t: thing, verb } = VAIM, k = thing.id.startsWith('i:') ? thing.id.slice(2) : '', fits = !!k && (VFITS[k] || []).includes(t.spot ? t.spot.name : t.id), who = vSomeone(t);
  if (VWAYS[t.id] && !fits) return vMeet(t, VWAYS[t.id]);
  if (verb === 'give' && !who && !fits) return vSayCard(vAnyone() ? 'Tap someone to give it to.' : 'There’s no one here. Find someone to give it to.');      // the choice waits
  const aimed = VAIM;
  vGoTo(t, () => { if (VAIM !== aimed) return; clearPick(); invUsed([thing.id]);
    if (fits || t.id === 'gumble' && !V().fed) vDo(t, 'use', k || thing.id);      // the hungry Gumblefish says what it wants
    else vSayCard(who ? '“No thanks. You keep it.”' : 'That didn’t work here.');
    vStill(thing); });
}
/* Afterwards the yellow bar says it if the thing is still in the Bag. */
const vCovered = () => READ.open || widget || GMQCards.isOpen() || !!document.querySelector('dialog[open]');
function vStill(t) {
  const mine = ++VTELL; let calmly = 0;
  const wait = setInterval(() => { if (mine !== VTELL) return clearInterval(wait); calmly = vCovered() ? 0 : calmly + 1; if (calmly < 3) return; clearInterval(wait); if (!vHeld(t.id)) return;
    const the = vTheRow(t); vAimBar(the[0].toUpperCase() + the.slice(1) + ' is still in your bag.'); let seen = 0;
    const fade = setInterval(() => { if (mine !== VTELL) return clearInterval(fade); if (!vCovered() && ++seen > 66) { clearInterval(fade); clearPick(); } }, 90); }, 90);
}
/*KISBAG*/
