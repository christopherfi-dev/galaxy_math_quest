// Friendly battles builder, 30 November. A FRIENDLY live battle end to end: the real PHP server (engines/gmq-world/server, api/gmq-world-live.php)
// and the battle piece (docs/battle/own.html) in two browser pages, one for each child. [Source: Marc, 30 November: "After they have their own ship
// ... they can battle each other ... just the fun battles with each other ... they should have their upgrades in their ship with their own cards."]
// Two made-up cadets, Nova and Orbit, each own a different deck, different part cards and different upgrades. This test checks:
//   1. the room says who can have a friendly battle (all 15 station tasks); [124.11] a friendly invite to or from a cadet without their own ship is allowed when the other has one (checks/live_end_test.js J3 for the seat);
//      a practice invite to them still works
//   2. the server builds each side from ITS copy of the saved game: cards a child claims in the request are ignored; a Spy they do not own is dropped
//   3. both iPads build the same two ships; each child sees their own deck size, borrowed cards, Level 2 parts and Spy, and never a card of the other side
//   4. the whole battle through the server: every move taken, the two iPads exact mirrors all through, the same winner, closed as over
//   5. nothing is won or lost: both saved card books are exactly as before; one battle used from each child's count
//   6. the record the iPad sends plays again to the same winner (the teacher's Desk)
//   7. pictures of the first screen at 1180 x 745, 820 x 1180 and a phone, when a folder is given
// Made-up cadets only. Run: node checks/friendly_live_server_test.js [folder for pictures]      The last line is "ALL OK" or the list of what failed.
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), SRC = path.join(ROOT, 'engines', 'gmq-world', 'server'), SHOTS = process.argv[2] || '';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqfriend-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9300 + Math.floor(Math.random() * 300);
fs.cpSync(SRC, WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => ''], 'live_seconds' => 10, 'friendly_ship' => false];`);   // parts 1-7: the station ship turned off; part 8: the default (on)
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const CARDS = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), 'utf8'));
const FILE = 'file://' + path.resolve(ROOT, 'docs', 'battle', 'own.html');
const bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 300) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
const api = () => { let cookie = ''; return async body => { const r = await fetch(`http://127.0.0.1:${PORT}/api/gmq-world-api.php`, { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: JSON.stringify(body) });
  const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0]; let j = {}; try { j = await r.json(); } catch (e) {} return Object.assign(j, { http: r.status }); }; };
const TASKS = ['battle', 'grid', 'calib', 'core', 'species', 'starmap', 'drones', 'racks', 'target', 'fuel', 'hop', 'cargo', 'board', 'alloc', 'blocks'];
let uid = 0; const card = id => { const c = CARDS.cards.concat(CARDS.upgrades, CARDS.parts).find(x => x.id === id); return { id, n: c.name, r: c.rarity === 'epic' ? 'gold' : (c.rarity || 'common'), u: 'tst' + String(++uid).padStart(5, '0') }; };
const byType = (t, r) => CARDS.cards.filter(c => c.type === t && (!r || c.rarity === r)).map(c => c.id);
const partId = (part, kind) => CARDS.parts.find(p => p.part === part && p.kind === kind).id;
const upId = part => CARDS.upgrades.find(u => u.part === part).id;
const spies = byType('spy');
// Nova: a big deck (no borrowing), two Spies (she chose the second), a Striker Weapons System and a Guardian Shield Generator, upgrades for Weapons and Engine
const NOVA = [].concat(byType('attack').slice(0, 8), byType('defence').slice(0, 6), byType('repair').slice(0, 4), byType('guard').slice(0, 2), [spies[0], spies[1]],
  [partId('Weapons System', 'striker'), partId('Shield Generator', 'guardian'), upId('Weapons System'), upId('Engine Core')]);
// Orbit: a small deck (the station lends cards), no Spy of his own, a Lucky Navigation and a Guardian Navigation, an upgrade for Power
const ORBIT = [].concat(byType('attack').slice(10, 13), byType('defence').slice(8, 10), byType('repair').slice(6, 7), [partId('Navigation', 'lucky'), partId('Navigation', 'guardian'), upId('Power Module')]);
const PV5 = { 'Engine Core': { i: 3 }, Navigation: { i: 1 }, Shield: { i: 2 }, Weapons: { i: 0 }, Power: { i: 1 } };
const game = (cards, station, pack, pv) => ({ pv: pv || {}, mode: 'station', done: station ? Object.fromEntries(TASKS.map(t => [t, true])) : { battle: true }, cards: cards.map(card), packSeed: pack, secrets: [],
  log: Array.from({ length: 30 }, (_, i) => ({ what: 'Job ' + i })), bat: { used: 0 } });

(async () => {
  const srv = spawn('php', ['-d', 'opcache.revalidate_freq=0', '-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch();
  try {
    const T = api(); await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3F' })).code;
    const kid = async (name, cards, station, pack, pv) => { const c = api(); const j = await c({ action: 'join', class: CODE, name, pin: '2468' }); const s = await c({ action: 'save', state: game(cards, station, pack, pv), rev: j.rev, caps: ['rev'] }); c.ok = s.ok; return c; };
    const N = await kid('Nova', NOVA, true, 123457, PV5), O = await kid('Orbit', ORBIT, true, 98765, { 'Engine Core': { i: 1 }, Navigation: { i: 2 }, Shield: { i: 1 }, Weapons: { i: 2 } }), L = await kid('Lyra', ORBIT, false, 555);
    await O({ action: 'ship_pick', name: 'Kind Fox' });
    want('three made-up cadets saved their games', N.ok && O.ok && L.ok);
    const bookOf = async c => JSON.stringify(((await c({ action: 'load' })).state.cards || []).map(x => x.u).sort());
    const before = { N: await bookOf(N), O: await bookOf(O) };
    for (const c of [N, O, L]) await c({ action: 'room', here: true });
    const roomN = await N({ action: 'room' }), mate = nm => roomN.here.find(h => h.cadet === 'Cadet ' + nm);
    want('the room says who has their own ship (all 15 station tasks): Orbit yes, Lyra not yet, and Nova herself yes', mate('Orbit').own === true && mate('Lyra').own === false && roomN.me.own === true, JSON.stringify(roomN.here));
    // ---------- 1. who may have a friendly battle ----------
    const toLyra = await N({ action: 'invite', to: mate('Lyra').id, kind: 'friendly' });
    want('[124.11; Marc, 5 December] a friendly invite to a classmate without their own ship is allowed (they fly the station\'s practice ship)', toLyra.ok && toLyra.invite.kind === 'friendly', JSON.stringify(toLyra));
    if (toLyra.ok) await N({ action: 'invite_cancel', id: toLyra.invite.id });
    const roomL = await L({ action: 'room' }), fromLyra = await L({ action: 'invite', to: roomL.here.find(h => h.cadet === 'Cadet Nova').id, kind: 'friendly' });
    want('[124.11] a friendly invite from a cadet without their own ship, to one with, is allowed too', fromLyra.ok && fromLyra.invite.kind === 'friendly', JSON.stringify(fromLyra));
    if (fromLyra.ok) await L({ action: 'invite_cancel', id: fromLyra.invite.id });
    const pr = await N({ action: 'invite', to: mate('Lyra').id, kind: 'practice' });
    want('a practice invite to Lyra still works (the practice deck needs no ship)', pr.ok && pr.invite.kind === 'practice', JSON.stringify(pr));
    const rl = await L({ action: 'room' });
    want('Lyra sees the invite as a practice battle', rl.invites[0] && rl.invites[0].kind === 'practice' && rl.invites[0].deck === 'practice', JSON.stringify(rl.invites));
    await L({ action: 'invite_answer', id: rl.invites[0].id, yes: false });
    // ---------- 2. the server builds both sides from its own saved games ----------
    const leftBefore = { N: (await N({ action: 'room' })).left, O: (await O({ action: 'room' })).left };
    const inv = await N({ action: 'invite', to: mate('Orbit').id, kind: 'friendly', ship: { spy: spies[1], kinds: ['standard', 'standard', 'guardian', 'striker', 'standard'], cards: ['E01', 'E02', 'E03'] } });
    want('Nova invites Orbit to a friendly battle', inv.ok && inv.invite.kind === 'friendly', JSON.stringify(inv));
    const ro = await O({ action: 'room' });
    want('Orbit sees "a friendly battle" (deck: own)', ro.invites[0] && ro.invites[0].kind === 'friendly' && ro.invites[0].deck === 'own', JSON.stringify(ro.invites));
    const notMine = spies.find(s => !ORBIT.includes(s));
    const yes = await O({ action: 'invite_answer', id: ro.invites[0].id, yes: true, ship: { spy: notMine, kinds: ['golden', 'lucky', 'lucky', 'lucky', 'lucky'] }, own: [{ cards: ['E01', 'E01'] }, { cards: ['E01'] }] });
    want('Orbit says yes: the battle starts (seat 1), as a friendly battle', yes.ok && yes.battle && yes.battle.kind === 'friendly', JSON.stringify(yes));
    let BID = yes.battle.id; const first = await N({ action: 'live', battle: BID, seen: 0, wait: null });
    const ids = list => list.slice().sort().join();
    want('the server sends each seat\'s own cards, from its saved game (Nova\'s 24, Orbit\'s 9), not the cards claimed in the request', first.deck === 'own' && first.kind === 'friendly' && ids(first.own[0].cards) === ids(NOVA) && ids(first.own[1].cards) === ids(ORBIT), JSON.stringify(first.own && first.own.map(o => o.cards.length)));
    want('the flag turned off (\'friendly_ship\' => false): no station ship is sent, although Nova fitted all five parts', !('ship' in first.own[0]) && !('ship' in first.own[1]), JSON.stringify(first.own[0].ship));
    want('the starter pack seeds are the saved games\' own (packSeed)', first.own[0].pack === 123457 && first.own[1].pack === 98765, JSON.stringify(first.own.map(o => o.pack)));
    want('Nova\'s chosen Spy is kept (she owns it); Orbit\'s Spy is dropped (he does not own it)', first.own[0].spy === spies[1] && first.own[1].spy === null, JSON.stringify(first.own.map(o => o.spy)));
    want('part kinds are cleaned ("golden" is not a kind)', JSON.stringify(first.own[1].kinds) === JSON.stringify(['standard', 'lucky', 'lucky', 'lucky', 'lucky']), JSON.stringify(first.own[1].kinds));
    const leftNow = { N: (await N({ action: 'room' })).left, O: (await O({ action: 'room' })).left };
    want('a friendly battle uses one battle from each child\'s count', leftNow.N === leftBefore.N - 1 && leftNow.O === leftBefore.O - 1, JSON.stringify([leftBefore, leftNow]));
    // ---------- 3. the two iPads ----------
    async function iPad(seat, call, size) {
      const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: 1, hasTouch: true }); const page = await ctx.newPage(); const errs = [];
      page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); page.on('dialog', d => d.accept());
      const me = { seat, page, ctx, errs, over: null, done: null, refused: 0, sent: 0, call };
      await page.exposeFunction('__send', async m => { me.sent++; const a = await call({ action: 'live_move', battle: BID, move: m }); if (a.http === 409) me.refused++; if (a.moves) await page.evaluate(x => GMQBattleOwn.receive(x), a).catch(() => {}); });
      await page.exposeFunction('__leave', async () => { me.left = true; await call({ action: 'live_leave', battle: BID }); });
      await page.exposeFunction('__over', async r => { me.over = r; me.end = await call({ action: 'live_end', battle: BID, result: { winner: r.winner, rounds: r.rounds, rec: r.record } }); });
      await page.exposeFunction('__done', r => { me.done = r; });
      await page.goto(FILE);
      const a = await call({ action: 'live', battle: BID, seen: 0, wait: null });
      await page.evaluate(o => GMQBattleOwn.open({ send: m => window.__send(m), leave: b => window.__leave(b), over: r => window.__over(r) },
        { live: o, back: 'Back to the Launch Bay', fast: true }, r => window.__done(r)),
        { battle: BID, seat: a.seat, seed: a.seed, deck: a.deck, own: a.own, cards_version: a.cards_version, names: a.names, seconds: a.seconds, moves: a.moves });
      me.fr = page.frameLocator('#gmqbattle iframe');
      me.inner = async (fn, arg) => { const f = page.frames().find(x => x !== page.mainFrame()); return f ? f.evaluate(fn, arg) : null; };
      return me;
    }
    async function poll(me) {
      if (me.done || me.left) return;
      const st = await me.page.evaluate(() => GMQBattleOwn.isOpen() ? GMQBattleOwn.liveState() : null).catch(() => null); if (!st) return;
      const a = await me.call({ action: 'live', battle: BID, seen: st.seen, wait: st.wait }); me.last = a;
      await me.page.evaluate(x => GMQBattleOwn.receive(x), a).catch(() => {});
    }
    async function child(me) {
      if (me.done || me.left) return;
      const s = await me.inner(() => { const U = GMQB.U, LV = GMQB.LV; if (!U.S || !LV || !LV.begun) return 'start'; if (U.S.over) return 'over'; if (U.anim) return 'busy'; if (U.phase === 'pick') return 'pick'; if (U.req && LV.done) return 'choose'; return 'wait'; }).catch(() => 'busy');
      if (s === 'start') { await me.fr.locator('#ogo').click().catch(() => {}); }
      else if (s === 'pick') { const k = await me.fr.locator('.hc.mine').count(); if (k) { await me.fr.locator('.hc.mine').nth(Math.floor(Math.random() * k)).click(); await me.fr.locator('#playit').click().catch(() => {}); } }
      else if (s === 'choose') { await me.inner(() => { const U = GMQB.U, T = JSON.parse(JSON.stringify(U.S)); T.opts.cpu = 'clever'; const ch = GMQB.B.cpuChoose(T, U.req); if (GMQB.LV.done) GMQB.LV.done(ch); }); }
      return s;
    }
    const state = me => me.inner(() => { const S = GMQB.U.S; return S ? JSON.parse(JSON.stringify({ P: S.P, ord: S.ord, round: S.round, seed: S.seed, n: S.lv.n, start: S.start })) : null; });
    const mirror = (a, b) => { if (!a || !b) return 'no battle'; for (let s = 0; s < 2; s++) { const x = a.P[a.ord[s]], y = b.P[b.ord[s]]; if (JSON.stringify(x.parts) !== JSON.stringify(y.parts) || x.shield !== y.shield || x.hand.join() !== y.hand.join() || x.deck.join() !== y.deck.join()) return 'seat ' + s; } return a.seed === b.seed ? '' : 'dice'; };
    const A = await iPad(0, N, [1180, 745]), Bp = await iPad(1, O, [820, 1180]);
    await A.fr.locator('#ownsetup.open').waitFor(); await Bp.fr.locator('#ownsetup.open').waitFor();
    const words = async me => ({ title: await me.fr.locator('#otitle').textContent(), story: await me.fr.locator('#ostory').textContent(), deck: await me.fr.locator('#odeck').textContent(), enemy: await me.fr.locator('#oenemy').textContent(), ship: await me.fr.locator('#oshiph').textContent(), all: await me.fr.locator('#ownsetup').innerText() });
    const wa = await words(A), wb = await words(Bp);
    want('Nova\'s first screen: "A friendly battle with Cadet Orbit"; Orbit\'s: "... with Cadet Nova"', wa.title === 'A friendly battle with Cadet Orbit' && wb.title === 'A friendly battle with Cadet Nova', wa.title + ' / ' + wb.title);
    want('the first screen says nothing is won or lost', /Nothing is won or lost/.test(wa.story) && /Nothing is won or lost: it is a friendly battle\./.test(wa.deck) && /Nothing is won or lost/.test(wb.story), wa.story);
    want('Nova: her own deck of 20 cards (21 battle cards, one of her two Spies goes in), her Weapons and Engine at Level 2, her chosen Spy; no borrowing', /^Your deck: 20 cards, shuffled\./.test(wa.deck) && /Level 2/.test(wa.deck) && wa.deck.includes(CARDS.cards.find(c => c.id === spies[1]).name) && !/borrow/.test(wa.deck), wa.deck);
    want('Orbit: he borrows from the station (6 of his own), and his Power Module is Level 2', /You have 6 cards of your own, so you borrow/.test(wb.deck) && /Power Module Level 2|Power Level 2|Level 2/.test(wb.deck), wb.deck);
    want('each child sees how many cards the other has, never which', /flies Cadet Orbit’s own deck: \d+ cards/.test(wa.enemy) && /only when they are played/.test(wa.enemy), wa.enemy);
    const orbitOnly = ORBIT.map(id => (CARDS.cards.concat(CARDS.upgrades, CARDS.parts).find(c => c.id === id) || {}).name).filter(n => n && !NOVA.map(id => (CARDS.cards.concat(CARDS.upgrades, CARDS.parts).find(c => c.id === id) || {}).name).includes(n));
    want('no card of Orbit\'s is named on Nova\'s first screen (the deck is hidden)', orbitOnly.every(n => !wa.all.includes(n)), orbitOnly.filter(n => wa.all.includes(n)).join(', '));
    want('Nova\'s ship shows her own part cards', /your own part cards/.test(wa.ship), wa.ship);
    const hA = await A.fr.locator('#oenemyh').textContent(), hB = await Bp.fr.locator('#oenemyh').textContent();
    want('the classmate\'s ship is named, not "the enemy": "The Kind Fox, Cadet Orbit\'s ship" / "Cadet Nova\'s ship" (no ship name yet)', hA === 'The Kind Fox, Cadet Orbit\u2019s ship' && hB === 'Cadet Nova\u2019s ship' && !/the enemy/i.test(wa.enemy), hA + ' / ' + hB + ' / ' + wa.enemy);
    if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await A.page.screenshot({ path: path.join(SHOTS, 'friendly_first_1180x745.png') }); await Bp.page.screenshot({ path: path.join(SHOTS, 'friendly_first_820x1180.png') }); }
    const look = await A.fr.locator('#olook').isVisible();
    if (look) { await A.fr.locator('#olook').click(); await sleep(200); const g = await A.fr.locator('#ogrid').innerText().catch(() => ''); const n = await A.fr.locator('#ogrid .dc').count();
      want('"Look at my deck" shows Nova\'s own 20 cards', n === 20, n); await A.fr.locator('#odeckv button').first().click().catch(() => {}); await A.inner(() => { document.getElementById('odeckv').className = 'ov'; }); }
    let looks = 0, worst = '';
    for (let t = 0; t < 8000 && !(A.over && Bp.over); t++) {
      await poll(A); await poll(Bp); await child(A); await child(Bp);
      if (t % 3 === 2) { const x = await state(A), y = await state(Bp); if (x && y && x.n === y.n) { looks++; const m = mirror(x, y); if (m) worst = m + ' at move ' + x.n; } }
      if (t === 30) { if (SHOTS) { await A.page.screenshot({ path: path.join(SHOTS, 'friendly_battle_1180x745.png') }); await Bp.page.screenshot({ path: path.join(SHOTS, 'friendly_battle_820x1180.png') }); }
        const la = await A.inner(() => document.getElementById('eatk').textContent + ' | ' + document.getElementById('stagewrap').textContent).catch(() => ''), lb = await Bp.inner(() => document.getElementById('eatk').textContent).catch(() => '');
        want('in the battle the top bar and the stage name the classmate\'s ship ("THE KIND FOX"), never "ENEMY"', /THE KIND FOX ATTACK/.test(la) && /THE KIND FOX/.test(la.split(' | ')[1] || '') && !/ENEMY/.test(la) && (/CADET NOVA/.test(lb) || lb === 'NO ATTACK'), la.slice(0, 200) + ' / ' + lb); }   /* 'NO ATTACK': at that moment Nova's ship fired nothing that round (the bar then names no one), seen once on 124.14 */
      await sleep(30);
    }
    const sa = await state(A);
    want('in the battle, Nova flies her own parts: Striker Weapons, Guardian Shield, Level 2 Weapons and Engine', sa && (() => { const P = sa.P[0].parts, k = n => P.find(p => p.part === n); return k('Weapons System').kind === 'striker' && k('Shield Generator').kind === 'guardian' && k('Weapons System').lvl === 2 && k('Engine Core').lvl === 2 && k('Navigation').lvl === 1; })(), JSON.stringify(sa && sa.P[0].parts.map(p => [p.kind, p.lvl])));
    want('Orbit flies a Lucky Navigation (his own choice was junk: the first part card he owns for it) and a Level 2 Power Module', sa && (() => { const P = sa.P[1].parts, k = n => P.find(p => p.part === n); return k('Navigation').kind === 'lucky' && k('Power Module').lvl === 2 && k('Weapons System').kind === 'standard'; })(), JSON.stringify(sa && sa.P[1].parts.map(p => [p.kind, p.lvl])));
    want('the friendly battle ends on both iPads, through the real server', !!(A.over && Bp.over), JSON.stringify([A.over && A.over.result, Bp.over && Bp.over.result]));
    want('all through it the two iPads were exact mirrors, decks included (' + looks + ' looks)', looks > 3 && !worst, worst);
    want('the server took every move', A.refused + Bp.refused === 0 && A.sent + Bp.sent > 10, A.refused + '+' + Bp.refused + ' of ' + (A.sent + Bp.sent));
    for (let t = 0; t < 10; t++) { await poll(A); await poll(Bp); await sleep(100); }
    const a = await N({ action: 'live', battle: BID, seen: 0, wait: null });
    want('both iPads reported the same winner; the server closed the battle as over', a.status === 'over' && A.over && Bp.over && A.over.winner === Bp.over.winner, a.status + ' ' + JSON.stringify(a.result));
    if (SHOTS) await Bp.page.screenshot({ path: path.join(SHOTS, 'friendly_end_820x1180.png') });
    // ---------- 5. nothing moves ----------
    await N({ action: 'save', state: (await N({ action: 'load' })).state, rev: (await N({ action: 'load' })).rev, caps: ['rev'] });
    want('nothing is won or lost: both saved card books are exactly as before', (await bookOf(N)) === before.N && (await bookOf(O)) === before.O);
    // ---------- 6. the record plays again ----------
    const rec = A.over.record, R = await A.inner(r => { const S = GMQB.B.replayLive(r.start, r.moves); return S.over ? (S.over.winner < 0 ? -1 : GMQB.B.seatOf(S, S.over.winner)) : 'none'; }, rec).catch(e => 'error ' + e.message);
    want('the record (start by seat, and the server\'s moves) plays again to the same winner (the Desk)', rec && rec.start && rec.start.deck === 'own' && R === A.over.winner, R + ' vs ' + A.over.winner);
    want('no error on either page', !A.errs.length && !Bp.errs.length, A.errs.concat(Bp.errs).join(' | '));
    await A.ctx.close(); await Bp.ctx.close();
    // ---------- 8. the default (on): the ship fitted at the station flies (Marc, 30 November, decision 10: yes) ----------
    {
      fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => ''], 'live_seconds' => 10];`);   // no friendly_ship key: the default, on (Marc, 30 November) await sleep(1100);   // config.php changed: the server is started with opcache.revalidate_freq=0, and a file's time is in whole seconds
      for (const c of [N, O]) await c({ action: 'room', here: true });
      const r3 = await N({ action: 'room' }); await N({ action: 'invite', to: r3.here.find(h => h.cadet === 'Cadet Orbit').id, kind: 'friendly', ship: { kinds: ['standard', 'standard', 'standard', 'striker', 'standard'] } });
      const o3 = await O({ action: 'room' }), y3 = await O({ action: 'invite_answer', id: o3.invites[0].id, yes: true, ship: { ship: [{ part: 'Weapons', name: 'Mega Gun', hp: 99, ap: 99 }] } });
      BID = y3.battle.id; const f3 = await N({ action: 'live', battle: BID, seen: 0, wait: null }), sh = f3.own[0].ship || [];
      want('on by default: the server sends Nova\'s station ship, from her saved game (Stellar Reactor 40/5, Pulsar Phaser 9/10 ...: the table of 124.16)', sh.length === 5 && sh[0].name === 'Stellar Reactor' && sh[0].hp === 40 && sh[0].ap === 5 && sh[3].name === 'Pulsar Phaser' && sh[3].hp === 9 && sh[3].ap === 10 && sh[3].tier === 'red', JSON.stringify(sh));
      want('on by default: Orbit fitted only four parts, so no station ship; a ship claimed in the request is ignored', !('ship' in f3.own[1]), JSON.stringify(f3.own[1].ship));
      const A = await iPad(0, N, [1180, 745]), Bp = await iPad(1, O, [820, 1180]);
      await A.fr.locator('#ownsetup.open').waitFor(); await Bp.fr.locator('#ownsetup.open').waitFor();
      const w3 = await words(A);
      want('Nova\'s first screen: "Your ship, as you fitted it at the station"; she owns two upgrades, so "… Level 2: more HP and AP than at the station." and "Your other parts have the same HP and AP as at the station." (124.21)', /as you fitted it at the station/.test(w3.ship) && /Level 2: more HP and AP than at the station\.[\s\S]*Your other parts have the same HP and AP as at the station\./.test(w3.deck) && !/Your parts have the same HP and AP/.test(w3.deck), w3.ship + ' | ' + w3.deck);
      if (SHOTS) await A.page.screenshot({ path: path.join(SHOTS, 'friendly_station_ship_1180x745.png') });
      let looks = 0, worst = '', first3 = null;
      for (let t = 0; t < 8000 && !(A.over && Bp.over); t++) {
        await poll(A); await poll(Bp); await child(A); await child(Bp);
        if (t % 3 === 2) { const x = await state(A), y = await state(Bp); if (!first3 && x) first3 = x; if (x && y && x.n === y.n) { looks++; const m = mirror(x, y); if (m) worst = m + ' at move ' + x.n; } }
        await sleep(30);
      }
      const P0 = first3 && first3.start.kinds[0];
      want('in the battle Nova flies the station ship: the Pulsar Phaser has 9 HP (as at the station, 124.16), the Stellar Reactor 40 (gold, on the battle\'s scale) + 4 for her Level 2 Engine', P0 && P0[3].name === 'Pulsar Phaser' && P0[3].hp === 9 && P0[0].name === 'Stellar Reactor' && first3.P[0].parts[0].max === 44, JSON.stringify(P0 && P0.map(k => [k.name, k.hp])));
      want('Orbit (no full station ship) flies his part cards, the same on both iPads', first3 && first3.start.kinds[1][1] === 'lucky', JSON.stringify(first3 && first3.start.kinds[1]));
      want('on by default: the battle ends on both iPads, exact mirrors all through (' + looks + ' looks)', !!(A.over && Bp.over) && looks > 3 && !worst, worst);
      want('no error on either page (on by default)', !A.errs.length && !Bp.errs.length, A.errs.concat(Bp.errs).join(' | '));
      await A.ctx.close(); await Bp.ctx.close();
    }
    // ---------- 7. the phone ----------
    if (SHOTS) {
      for (const c of [N, O]) await c({ action: 'room', here: true });
      const r2 = await N({ action: 'room' }), i2 = await N({ action: 'invite', to: r2.here.find(h => h.cadet === 'Cadet Orbit').id, kind: 'friendly' }); const o2 = await O({ action: 'room' });
      const y2 = await O({ action: 'invite_answer', id: o2.invites[0].id, yes: true });
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true }); const page = await ctx.newPage(); await page.goto(FILE);
      const f2 = await O({ action: 'live', battle: y2.battle.id, seen: 0, wait: null });
      await page.evaluate(o => GMQBattleOwn.open({}, { live: o, back: 'Back to the Launch Bay', fast: true }, () => {}), { battle: y2.battle.id, seat: f2.seat, seed: f2.seed, deck: f2.deck, own: f2.own, cards_version: f2.cards_version, names: f2.names, seconds: f2.seconds, moves: [] });
      await page.frameLocator('#gmqbattle iframe').locator('#ownsetup.open').waitFor(); await page.screenshot({ path: path.join(SHOTS, 'friendly_first_390x844.png') });
      const pg = await page.frameLocator('#gmqbattle iframe').locator('#ownsetup').evaluate(e => ({ sw: e.scrollWidth, cw: e.clientWidth }));
      want('the first screen fits a phone\'s width (no sideways scroll)', pg.sw <= pg.cw + 1, JSON.stringify(pg));
      await ctx.close();
    }
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); }
  console.log(bad.length ? 'FAILED: ' + bad.join('; ') : 'ALL OK');
  process.exit(bad.length ? 1 : 0);
})();
