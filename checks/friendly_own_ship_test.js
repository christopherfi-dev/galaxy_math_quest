// Friendly battles builder, 30 November. The ship fitted at the station flies in every battle with the child's own cards.
// [Source: Marc, 30 November, decision 10: "Once they finish the KIS space station initial quests they should have their own ship that they battle with."]
// The game's own-cards battle against the computer (batGo -> GMQBattleOwn.open) passes opts.ship (batShip(): the five parts from S.pv and PVER).
// [124.15] a fitted part flies its station numbers (at least 1 HP; since 124.16 no part has less than 5).
// Checked at iPad sideways, iPad upright and a phone:
//   1. all five fitted, the red Pulsar Phaser among them: the first screen shows "Your ship, as you fitted it at the station", the five parts,
//      the lines "Your upgrades make your Engine Level 2: more HP and AP than at the station." and "Your other parts have the same HP and AP as at the station." (it owns U-EC; 124.21); in the battle the Pulsar Phaser has 9 HP and its 10 AP
//   2. the practice deck keeps five Standard parts
//   3. a ship with only four parts fitted: no station ship (the part cards, as before), and no floor line
// Run: node checks/friendly_own_ship_test.js [folder for pictures]      The last line is "ALL OK" or the list of what failed.
const { chromium } = require('playwright'); const path = require('path'), http = require('http'), fs = require('fs');
(async () => {
  const ROOT = path.resolve(__dirname, '..'), GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html');
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u === '/game.html' ? GAME : path.join(ROOT, u); if (!f.startsWith(ROOT) && f !== GAME || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : /\.json$/.test(f) ? 'application/json' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(res => srv.listen(0, '127.0.0.1', res));
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], URL = `http://127.0.0.1:${srv.address().port}/game.html`;
  const want = (label, ok, extra) => { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 300) : '')); if (!ok) bad.push(label); };
  const PV5 = { 'Engine Core': { i: 3 }, Navigation: { i: 1 }, Shield: { i: 2 }, Weapons: { i: 0 }, Power: { i: 1 } };
  for (const [name, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|40[0-9]/.test(m.text())) errs.push(name + ': ' + m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto(URL); await p.waitForTimeout(500);
    const fr = p.frameLocator('#gmqbattle iframe'), inner = fn => p.frames().find(x => x !== p.mainFrame() && /srcdoc/.test(x.url())).evaluate(fn);
    const shot = async n => { if (out) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(out, `own_ship_${name}_${n}.png`) }); } };
    const opened = () => p.waitForFunction(() => GMQBattleOwn.isOpen() && document.querySelector('#gmqbattle iframe') && document.querySelector('#gmqbattle iframe').contentWindow.GMQB, null, { timeout: 15000 });
    const leave = async () => { await p.evaluate(() => GMQBattleOwn.close({ why: 'left', winner: null, rounds: 0 })); await p.waitForTimeout(200); };
    try {
      await p.evaluate(pv => { skipIntro(); S.storyTold = true; TASKS.forEach(t => { S.done[t[0]] = true; stationCard(t[0]); }); S.parts = PARTS.slice(); S.pv = pv; S.mode = 'station'; S.room = 'launch';
        S.cards.push(GMQCards.record('U-EC', 'A test upgrade.')); save(); }, PV5);
      await p.waitForFunction(() => S.packSeed > 0, null, { timeout: 5000 });
      const ship = await p.evaluate(() => batShip());
      want(name + ': batShip() gives the five fitted parts from S.pv (Stellar Reactor 40 HP ... Pulsar Phaser 9 HP, red: the station table of 124.16)', ship && ship.length === 5 && ship[0].name === 'Stellar Reactor' && ship[0].hp === 40 && ship[0].ap === 5 && ship[3].name === 'Pulsar Phaser' && ship[3].hp === 9 && ship[3].ap === 10 && ship[3].tier === 'red', JSON.stringify(ship));
      // ---- 1. the own-cards battle against the computer
      await p.evaluate(() => { closeToy(); batGo('own'); }); await opened(); await fr.locator('#ownsetup.open').waitFor({ timeout: 15000 });
      const head = await fr.locator('#oshiph').textContent(), parts = await fr.locator('#oship').innerText(), deck = await fr.locator('#odeck').textContent();
      want(name + ': the first screen shows "Your ship, as you fitted it at the station"', head === 'Your ship, as you fitted it at the station', head);
      want(name + ': the five fitted parts are on it, the Pulsar Phaser with 5 HP', /Stellar Reactor/.test(parts) && /Pulsar Phaser/.test(parts) && /Neutron Wall/.test(parts), parts.replace(/\s+/g, ' ').slice(0, 200));
      /* [124.21; main thread, 7 December] this child owns U-EC: the line must not read as if nothing changes */
      want(name + ': with the Engine upgrade: "Your upgrades make your Engine Level 2: more HP and AP than at the station." then "Your other parts have the same HP and AP as at the station.", and not "Your parts have the same…"', /Your upgrades make your Engine Level 2: more HP and AP than at the station\.[\s\S]*Your other parts have the same HP and AP as at the station\./.test(deck) && !/Your parts have the same HP and AP/.test(deck), deck);
      const fits = await fr.locator('#ownsetup').evaluate(e => e.scrollWidth <= e.clientWidth + 1);
      want(name + ': no sideways scroll on the first screen', fits);
      await shot('1_first_screen');
      await fr.locator('#ogo').click(); await p.waitForTimeout(400);
      const P = await inner(() => GMQB.U.S.P[0].parts.map(x => ({ part: x.part, name: x.name, hp: x.hp, ap: x.ap, lvl: x.lvl })));
      const wp = P.find(x => x.part === 'Weapons System'), ec = P.find(x => x.part === 'Engine Core');
      want(name + ': the battle flies the station\'s numbers: the Pulsar Phaser (red) 9 HP and 10 AP; the Stellar Reactor (gold) 40 HP and 5 AP; Level 2 adds 4 HP and 5 AP (124.21)', wp && wp.name === 'Pulsar Phaser' && wp.hp === 9 + (wp.lvl === 2 ? 4 : 0) && wp.ap === 10 + (wp.lvl === 2 ? 5 : 0) && ec.name === 'Stellar Reactor' && ec.hp === 40 + (ec.lvl === 2 ? 4 : 0) && ec.ap === 5 + (ec.lvl === 2 ? 5 : 0), JSON.stringify(P));
      await shot('2_battle'); await leave();
      // ---- 2. the practice deck stays Standard
      await p.evaluate(() => { localStorage.removeItem('gmq_battle_own_v1'); batGo('practice'); }); await opened(); await fr.locator('#ownsetup.open').waitFor({ timeout: 15000 });
      await fr.locator('#ogo').click(); await p.waitForTimeout(400);
      const K = await inner(() => GMQB.U.S.P[0].parts.map(x => x.kind));
      want(name + ': the practice deck keeps five Standard parts', K.every(k => k === 'standard'), K.join());
      await leave(); await p.evaluate(() => { localStorage.removeItem('gmq_battle_pdeck_v1'); });
      // ---- 3. four parts fitted: no station ship
      await p.evaluate(() => { delete S.pv.Power; save(); });
      want(name + ': with only four parts fitted, batShip() gives nothing', (await p.evaluate(() => batShip())) === undefined);
      await p.evaluate(() => { batGo('own'); }); await opened(); await fr.locator('#ownsetup.open').waitFor({ timeout: 15000 });
      const head2 = await fr.locator('#oshiph').textContent(), deck2 = await fr.locator('#odeck').textContent();
      want(name + ': four parts fitted: the part cards fly, as before (no "fitted at the station", no floor line)', !/fitted it at the station/.test(head2) && !/same HP and AP as at the station/.test(deck2), head2);
      await leave();
    } catch (e) { want(name + ': the test ran to the end', false, e && e.stack); }
    await ctx.close();
  }
  want('no error on any page', !errs.length, errs.join(' | '));
  await b.close(); srv.close();
  console.log(bad.length ? 'FAILED: ' + bad.join('; ') : 'ALL OK');
  process.exit(bad.length ? 1 : 0);
})();
