// Version 112: the earning rule in the game [Source: Marc, 29 November, decision 5: after the first 3, "3 tasks or finds, or a quest, or 2 belts"].
//   1. the game's GMQ BATTLECOUNT block is engines/gmq-world/server/battle-count.js, as it is
//   2. quest ends: each quest's end is one log entry marked quest: true (Voltara shines, Galactic Trade: supplies for Voltara, Chronosia: Timekeeper Cadet,
//      Xylophora: the colony, Stardust: cleared for launch, Lengthar: the Chaos Guardian); a second time adds nothing; an older game gets its marks on opening
//   3. batLeft() is the rule; My ship shows "Battles left"; 2,000 made-up games give the same number in the page as in node
//   4. with the real PHP server: the number on the iPad equals the server's (the Desk's), before and after a live battle the server counted
// Made-up cadets only. Run: node checks/battle_count_wired_test.js
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), G = path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + l + (!ok && x !== undefined ? ': ' + String(x).slice(0, 300) : '')); if (!ok) bad.push(l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const { gmqBattleCount } = require(path.join(ROOT, 'engines', 'gmq-world', 'server', 'battle-count.js'));
(async () => {
  const game = fs.readFileSync(G, 'utf8'), src = fs.readFileSync(path.join(ROOT, 'engines', 'gmq-world', 'server', 'battle-count.js'), 'utf8').replace(/\n+$/, '');
  const a = game.indexOf('/* ===== GMQ BATTLECOUNT: start ===== */\n'), z = game.indexOf('\n/* ===== GMQ BATTLECOUNT: end ===== */');
  want('1. the game\'s block is battle-count.js as it is', a > 0 && z > a && game.slice(a + '/* ===== GMQ BATTLECOUNT: start ===== */\n'.length, z) === src);
  for (const [w, re] of [['Voltara shines', /what: 'Voltara shines', quest: true/], ['Xylophora: the colony', /what: 'Xylophora: the colony', quest: true/], ['Stardust: cleared for launch', /what: 'Stardust: cleared for launch', quest: true/],
    ['Chronosia: Timekeeper Cadet (4 places)', /questEnd\('Chronosia: Timekeeper Cadet'/g], ['Galactic Trade: supplies for Voltara', /if \(why === 'finished'\) questEnd\('Galactic Trade: supplies for Voltara'/], ['Brindaro: the Chaos Guardian', /k === 'guard' \? \{ quest: true \}/]])
    want('2. the quest end is marked: ' + w, w.includes('4 places') ? (game.match(re) || []).length === 5 : re.test(game));      /* 4 wins and the older-game mark [the main thread, 13 December: since 147 the Council's week is a fourth way to finish; questEnd logs it once, whichever comes last] */
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(), errs = []; p.on('pageerror', e => errs.push(e.message + ' ' + (e.stack || '').split('\n').slice(0, 3).join(' / ')));
  await p.goto('file://' + G); await p.waitForTimeout(500);
  const r = await p.evaluate(() => { skipIntro(); const o = {};
    o.l0 = batLeft(); questEnd('Chronosia: Timekeeper Cadet', 'x'); questEnd('Chronosia: Timekeeper Cadet', 'x'); o.once = S.log.filter(l => l.what === 'Chronosia: Timekeeper Cadet' && l.quest === true).length; o.l1 = batLeft();
    delete S.ln; LEN(); lWin('the Chaos Guardian', 'Measure', 'guard', 'won'); lWin('the measuring rod', 'Fractions', 'rod', 'won');
    o.guard = S.log.find(l => l.what === 'Brindaro: the Chaos Guardian').quest === true; o.rod = S.log.find(l => l.what === 'Brindaro: the measuring rod').quest === undefined; o.l2 = batLeft();
    drawStatus(); o.chip = $('status').textContent.replace(/\s+/g, ' '); return o; });
  want('2. a quest end is logged once, and counts 1 battle', r.once === 1 && r.l1 === r.l0 + 1, JSON.stringify(r));
  want('2. Brindaro (once Lengthar): the Chaos Guardian is a quest; the measuring rod is a job', r.guard && r.rod, JSON.stringify(r));
  want('3. My ship shows "Battles left"', new RegExp(`Battles left ${r.l2}`).test(r.chip), r.chip);
  // an older game: its quest ends get their marks on opening
  await p.evaluate(() => { S.log = [{ what: 'Voltara shines', skill: 'x' }, { what: 'Stardust: cleared for launch' }]; C().gold = true; S.market = { seed: 1, step: 'done' }; save(); });
  await p.reload(); await p.waitForTimeout(500);
  const old = await p.evaluate(() => ({ q: S.log.filter(l => l.quest === true).map(l => l.what).sort(), left: batLeft() }));
  want('2. an older game: Voltara, Stardust, Chronosia and the Trade quest are counted on opening (3 + 4 = 7 left)', old.q.join('|') === 'Chronosia: Timekeeper Cadet|Galactic Trade: supplies for Voltara|Stardust: cleared for launch|Voltara shines' && old.left === 7, JSON.stringify(old));
  // 2,000 made-up games: the page equals node
  let seed = 7; const rnd = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  const games = []; for (let i = 0; i < 2000; i++) games.push({ log: Array.from({ length: rnd(20) }, () => ({ what: ['Fuel Calculation', 'Energy Grid', 'Place value', 'Practice battle', 'Ship part: Engine', 'Voltara shines', 'Stardust: the signal'][rnd(7)], quest: rnd(5) === 0 ? true : undefined })),
    secrets: ['wrench', 'gem', 'key'].slice(0, rnd(4)), belt: { pass: { 1: rnd(4), 2: rnd(3) } }, bat: { used: rnd(9) }, c: { finds: ['clock'].slice(0, rnd(2)) } });
  const pg = await p.evaluate(gs => gs.map(g => { S = Object.assign(fresh(), JSON.parse(JSON.stringify(g))); return batLeft(); }), games);
  want('3. 2,000 made-up games: batLeft() in the page equals the rule in node', pg.every((v, i) => v === gmqBattleCount(games[i], 0).left));
  want('no page error', !errs.length, errs.join(' | '));
  // 4. the real server
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqcountw-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9800 + Math.floor(Math.random() * 90), URL = `http://127.0.0.1:${PORT}`;
  fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA); fs.copyFileSync(G, path.join(WEB, 'play.html')); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
  fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => '']];`); execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore' }); await sleep(900);
  let tc = ''; const T = async body => { const q = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = q.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return q.json(); };
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); const CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code;
    const kid = async nm => { const ctx = await b.newContext({ viewport: { width: 820, height: 1180 } }), q = await ctx.newPage(); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; });
      await q.goto(URL + '/play.html'); await q.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 }); await q.fill('#lc', CODE); await q.fill('#ln', nm); await q.fill('#lp', '2468'); await q.click('#try');
      await q.waitForFunction(() => NET.on, null, { timeout: 15000 }); await sleep(500); await q.evaluate(() => { skipIntro(); S.storyTold = true; S.ship = 'Swift Comet'; closeToy(); }); return q; };
    const A = await kid('Nova'), B = await kid('Orbit');
    const desk = async nm => { const c = await T({ action: 't_class', class: CODE }); const row = (c.cadets || []).find(x => x.name === nm); return row && row.battles ? row.battles.left : null; };
    await A.evaluate(() => { S.log.push({ what: 'Fuel Calculation' }, { what: 'Energy Grid' }, { what: 'Voltara shines', quest: true }); S.secrets.push('wrench', 'gem'); S.belt = { pass: { 1: 3 } }; S.bat = { used: 1 }; save(); netPush(true); }); await sleep(900);
    const g1 = await A.evaluate(() => batLeft()), d1 = await desk('Nova');
    want('4. the iPad and the Desk show the same number (' + g1 + ')', g1 === d1 && g1 === 3 + 1 + 1 + 1 - 1, g1 + ' and ' + d1);
    for (const q of [A, B]) await q.evaluate(() => netCall({ action: 'room', here: true }));
    const room = await A.evaluate(() => netCall({ action: 'room', here: true })); const mate = room.here.find(h => h.cadet === 'Cadet Orbit');
    await A.evaluate(id => netCall({ action: 'invite', to: id }), mate.id); const ro = await B.evaluate(() => netCall({ action: 'room', here: true })); await B.evaluate(id => netCall({ action: 'invite_answer', id, yes: true }), ro.invites[0].id);
    await A.evaluate(() => netPush(true)); await sleep(900);
    const g2 = await A.evaluate(() => batLeft()), d2 = await desk('Nova');
    want('4. after a live battle the server counted: one less on the iPad and on the Desk (' + g2 + ')', g2 === g1 - 1 && d2 === g2, g2 + ' and ' + d2);
  } catch (e) { want('4. the server part ran to the end', false, e.stack); }
  finally { srv.kill(); await b.close(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();
