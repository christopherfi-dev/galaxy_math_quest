// ---- One Bag on Tally Station, on Voltara and in the ship's menu ----
const bagPic = name => name.startsWith('tally-demo/art/') ? tallyNew(name.slice(15)) : TALLY_IMG + name.slice(10);
const bagShared = () => !!S && ['tally', 'planet', 'space'].includes(S.mode);
const bagPlace = () => ({ tally: 'Tally Station', planet: 'Voltara' })[S.mode] || BAG_PLACES[0];
/* Everything the child carries. The things on the ship's shelf stay on the shelf. In space there is nobody to give things to, so they can only be looked at. */
function vInvAll() {
  const s = vStory(), shelf = (s.myShip || {}).shelf || [];
  const kis = (s.pocket || []).filter(k => !(s.tied && k === 'string') && !shelf.includes(k)).map(k => [k, VKT[k === 'magnet' && s.tied ? 'magnet-tied' : k]]).filter(x => x[1])
    .map(([k, [name, look, pic]]) => ({ id: 'kis:' + k, name, look, w: 'kis', from: BAG_PLACES[0], pic, big: pic }));
  const all = bagInOrder(bagThings(INVW, S.tally).map(t => ({ ...t, group: itemGroup(t) })).concat(kis), bagPlace());
  return S.mode === 'space' ? all : all.map(t => ({ ...t, give: () => bagAim(t, 'give'), use: () => bagAim(t, 'use'), ...bagReads(t), ...vJoins(t, all.length, s) }));
}
/* Tally calls its own things by a short name (battery). Everything else keeps its whole id (kis:magnet). */
const bagKey = id => id === 'x:leaf' ? 'leaf' : id.startsWith('tp:') ? id.slice(3) : id, bagRow = k => vInvAll().find(t => bagKey(t.id) === k);
const bagAim = (t, verb) => S.mode === 'tally' ? aimAt(bagKey(t.id), verb) : vAim(t, verb);
/* What happened, with what the child can do next. Tally keeps its own buttons beside the picture. Voltara has KIS's card. */
const bagSay = (text, options) => S.mode === 'tally' ? tSay(text, options.map(([word, go]) => [word, go, /^(Step back|Bye|Goodbye)/.test(word) ? 0 : 1])) : vAsk(text, options);
/* The things with words on them are read on Tally, as before. */
function bagReads(t) {
  const k = bagKey(t.id); if (S.mode !== 'tally' || t.w !== 'tally') return {};
  if (k === 'handbook') return { read: tjHandbookMenu, use: null };
  return TVFREAD[k] || ['note', 'diary', 'clipboard'].includes(k) ? { read: () => bagSay(tVerbBag('read', k), [['Bag', () => vInvOpen(t.id)], ['Step back', () => {}]]) } : {};
}
/* The Bag row in Actions: up to five things. With more than that, the last button opens the Bag. */
function vBagRow() {
  const all = vInvAll(), few = all.length > 5 ? all.slice(0, 4) : all, open = id => { clearPick(); vInvOpen(id); };
  $('bag').innerHTML = '<span class="lab">Bag</span><button class="word invb" type="button" id="invb">Inventory</button>' + few.map(t => `<button class="word item" type="button" data-vb="${t.id}">${esc(t.name)}</button>`).join('') + (few.length < all.length ? `<button class="word fold" type="button" data-vb="">+ ${all.length - few.length} more</button>` : '');
  $('invb').onclick = () => open(); $('bag').querySelectorAll('[data-vb]').forEach(b => b.onclick = () => open(b.dataset.vb || undefined));
}

/* ---------- From a talk, or from something that is stuck, to the Bag and back ---------- */
/* One touch on a thing gives it. Back returns to the same words. */
function bagAsk(note, take, back) {
  clearPick();
  vInvOpen(null, { note, take, back });
  const things = document.querySelector('#stageview .invpic'); things.style.pointerEvents = 'none'; setTimeout(() => { things.style.pointerEvents = ''; }, 400);      // a quick second tap on the button must not choose the thing that is now under it
}
/* The button never says which thing, and there is none while the Bag is empty. same() remembers the words to come back to. */
const bagButton = (word, note, take, same) => vInvAll().length ? [['🎒 ' + word, () => bagAsk(note, take, same())]] : [];

/* ---------- Tally Station ---------- */
const tCarries = k => k === 'leaf' ? !!(S.xy && S.xy.bag) : k.includes(':') ? vHeld(k) : tHas(k);
const tNokHere = () => tAtTable() || (TTHINGS.chief && TTHINGS.chief.room === TS().room) || (TS().room === 'observatory' && TS().chief !== 'free'), tMopHere = () => TS().robotAwake && TS().robotRoom === TS().room;
const tAnyone = () => tNokHere() || tMopHere();
/* Back from the Bag: the words that were there, with their buttons. */
const lastSaid = () => (lines[lines.length - 1] || {}).text || '', tSame = () => { const said = lastSaid(), btns = tBtns.last; return () => tSay(said, btns); };
const tGiveBtn = (name, take, same = tSame) => bagButton('Give ' + name + ' something', 'What will you give ' + name + '?', take, same);
/* One tap on a person or a thing, then it is finished, as at KIS. Only Give on a thing waits for a person. */
function tTry(item, id) {
  const t = bagRow(item.k); if (!t) return;
  if (item.verb === 'give' && tAtTable() && /^(cardTable|v:stools|seat\d)$/.test(id)) return tCrewWho(t);
  if (applyItem(item.k, item.verb, id) === 'who') return aimAt(item.k, item.verb);
  invUsed([t.id]); vStill(t);
}
/* Through an open door the child takes the choice along. */
const tOnward = id => { const way = tExitOf(id); return !!way && !/vent/i.test(id) && !(TS().room === 'greenhouse' && way.to === 'observatory') && !tShut(id); };
/* Nok keeps talking after a gift, whatever it is. */
const tNokSays = text => tSay(text, tNokBtns(tNokGifts()));
const tNokBag = () => tGiveBtn('Nok', id => { const k = bagKey(id), t = bagRow(k); tGiveTo(k, 'chief', tNokSays); if (t) vStill(t); });
/* Mop has no arms, but he likes to look. */
const tMopSays = text => tSay(text, [...tGiveBtn('Mop', id => { const k = bagKey(id), t = bagRow(k); tGiveTo(k, 'mop', tMopSays); if (t) vStill(t); }), ['Bye, Mop!', () => {}, 0]]);
/* The crew at the card table. */
function tCrewTakes(k, id, show) {
  const key = bagKey(id), t = bagRow(key); if (!t) return;
  if (k === 'nok') tGiveTo(key, 'chief', text => show(text, [], true)); else show(k === 'teo' && key === 'rocket' ? 'My lucky rocket! Keep it safe until our next flight.' : 'No thanks. You keep it.');
  vStill(t);
}
const tCrewGive = (k, show) => tGiveBtn(TCREW07[k].voice, id => tCrewTakes(k, id, show), () => () => tCrewChat(k)).map(([word, go]) => ['give07', word, go, 1]);
/* A thing in hand, and a tap on the table where they all sit. */
const tCrewWho = t => tSay('Who will you give ' + theThing(t.name) + ' to?', [...Object.keys(TCREW07).map(k => [TCREW07[k].voice, () => tCrewChat(k, t.id), 1]), ['Never mind', () => {}, 0]]);
/* Something from the Bag for Mop's back, the empty bed or the locker's slot. The right thing does what it always did. */
function tBagPick(ask, right, done, miss) {
  const back = tSame();
  bagAsk(ask.replace(/^You look in your Bag\. /, ''), id => {
    const k = bagKey(id), t = bagRow(k); if (k === right) return done();
    tSay(miss(tPName(k), k), [['🎒 Try something from your Bag', () => tBagPick(ask, right, done, miss), 1], ['Step back', () => {}, 0]]); vStill(t);
  }, back);
}

/* ---------- Voltara ---------- */
const VGIVE = { butterfly: 'the butterfly', gumble: 'the Gumblefish', council: 'Lumi', elder: 'the elder', glassmaker: 'the glassmaker' };
function vHandOver(t, id) { const row = vInvAll().find(x => x.id === id); if (!row) return; VAIM = { t: row, verb: VGIVE[t.id] ? 'give' : 'use' }; vAimTap(t); }
/* Under what someone says, or under a lock: the same button as at KIS. */
function vOffer(t, text) {
  const who = VGIVE[t.id]; if (widget || t.id === 'council' || !who && !(t.id === 'tower' && !V().count)) return;
  const take = id => vHandOver(t, id), same = () => () => { say(text); vOffer(t, text); };
  const give = who ? bagButton('Give ' + who + ' something', 'What will you give ' + who + '?', take, same) : bagButton('Try something from your Bag', 'What will you try?', take, same);
  if (give.length) vCard.ask([...give, [who ? 'Bye for now!' : 'Step back', () => {}]]);
}
/* Lumi has her own choices. Giving is one more of them. */
const vLumiGive = () => bagButton('Give Lumi something', 'What will you give Lumi?', id => vHandOver(vThings().find(t => t.id === 'council'), id), () => { const said = lastSaid(); return () => { say(said); vLumiMenu(); }; });
