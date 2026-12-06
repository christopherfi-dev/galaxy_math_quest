// Version 124.18 (server 0.4.4): the battle from space, played as children on pretend iPads, through the real PHP server.
// [Source: Marc, 6 December: "Meet in space. I agree. The card battle game. Always. It's the motivation to do more quests. Get more cards. Get stronger."
//  Decision 1 (a): a classmate at the same galaxy, both on the space map, not flying, not in a task.] Made-up cadets only (Nova, Orbit, Lyra).
//   1. who can be asked: a ship at another galaxy, or busy, gives no "Battle ...?"; the server refuses an ask from space that is not at the same galaxy
//   2. Nova (own ship: all 15 station tasks) taps Orbit's ship at Metrica: it comes alongside, "Battle Cadet Orbit?", the kinds and who flies which ship and cards
//   3. Orbit's desk: "Cadet Nova's ship comes alongside." with the same words from Orbit's side; "No thanks"; Nova is told; asking again within 5 minutes is refused kindly
//   4. a whole battle (a win on one iPad, a loss on the other, or a tie): both come back to space, at Galaxy Metrica, told who won; "Back to space" on the battle's last screen
//   5. a battle where Nova leaves: the computer flies Nova's ship; Orbit finishes; both back in space
//   6. a battle where Orbit's game is closed: Nova finishes alone; Orbit opens the game again and is back in space, told how it ended or offered the battle back
//   7. the Launch Bay's battle room still works as before (live_room_test.js plays it)
// Run: node checks/near_battle_test.js [folder for screenshots]
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqnearbat-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9300 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`;
const GAME = process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html');
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.copyFileSync(GAME, path.join(WEB, 'play.html')); fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => ''], 'live_seconds' => 12];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const OUT = process.argv[2], bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 400) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tc = ''; const T = async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
const TASKS = ['battle', 'grid', 'calib', 'core', 'species', 'starmap', 'drones', 'racks', 'target', 'fuel', 'hop', 'cargo', 'board', 'alloc', 'blocks'];
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch(); let CODE = ''; const all = [];
  async function iPad(name, w, h, own, reopen) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); } catch (e) {} });
    await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
    await p.fill('#lc', CODE); await p.fill('#ln', name); await p.fill('#lp', '2468'); await p.click('#try');
    await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });
    if (!reopen) await p.evaluate(([own, tasks]) => { skipIntro(); S.storyTold = true; S.cadetAsked = true; S.cadet = S.cadet || 2; S.pv = { 'Engine Core': { i: 1 }, Navigation: { i: 2 }, Shield: { i: 0 }, Weapons: { i: 3 }, Power: { i: 1 } };
      if (own) { S.done = S.done || {}; tasks.forEach(t => { S.done[t] = true; }); } save(); netPush(true); }, [own, TASKS]); await sleep(900);
    const me = { name, p, ctx, errs, fr: p.frameLocator('#gmqbattle iframe') };
    me.inner = async fn => { const f = p.frames().find(x => x !== p.mainFrame() && /srcdoc/.test(x.url())); return f ? f.evaluate(fn) : null; };
    all.push(me); return me; }
  const toSpace = (me, g) => me.p.evaluate(g => { tidy(); closeToy(); widget = null; delete S.vFirst; S.mode = 'space'; S.launched = true; S.ended = true; S.at = g; SP.x = GAL[g].x; SP.y = GAL[g].y; SP.to = null; SP.zoom = 0; save(); drawStatus(); }, g);
  const until = async (me, fn, arg, ms) => { for (let t = 0; t < (ms || 12000) / 250; t++) { if (await me.p.evaluate(fn, arg).catch(() => false)) return true; await sleep(250); } return false; };
  const desk = me => me.p.evaluate(() => $('toy').hidden ? '' : $('toy').innerText.replace(/\s+/g, ' ')).catch(() => '');
  const waitDesk = async (me, re, ms) => { for (let t = 0; t < (ms || 12000) / 200; t++) { if (re.test(await desk(me))) return true; await sleep(200); } return false; };
  const last = me => me.p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
  const tapShip = async (me, who) => { const at = await me.p.evaluate(w => { const m = NEAR.mates.find(q => q.cadet === w), d = m && NEAR.drawn.find(o => o.id === m.id), r = cv.getBoundingClientRect(); return d ? [r.left + d.x, r.top + d.y] : null; }, who);
    if (!at) return '(not drawn)'; await me.p.mouse.click(at[0], at[1]); await sleep(250); return last(me); };
  const shot = async (me, n) => { if (OUT) { await sleep(400); await me.p.screenshot({ path: path.join(OUT, `nearbat_${n}.png`) }); } };
  async function child(me) { const s = await me.inner(() => { const U = GMQB.U, LV = GMQB.LV; if (!U.S || !LV || !LV.begun) return 'start'; if (U.S.over) return 'over'; if (U.anim) return 'busy'; if (U.phase === 'pick') return 'pick'; if (U.req && LV.done) return 'choose'; return 'wait'; }).catch(() => 'busy');
    if (s === 'start') await me.fr.locator('#ogo').click({ timeout: 2000 }).catch(() => {});
    else if (s === 'pick') { const k = await me.fr.locator('.hc.mine').count(); if (k) { await me.fr.locator('.hc.mine').nth(Math.floor(Math.random() * k)).click({ timeout: 2000 }).catch(() => {}); await me.fr.locator('#playit').click({ timeout: 2000 }).catch(() => {}); } }
    else if (s === 'choose') await me.inner(() => { const U = GMQB.U, T = JSON.parse(JSON.stringify(U.S)); T.opts.cpu = 'clever'; const ch = GMQB.B.cpuChoose(T, U.req); if (GMQB.LV.done) GMQB.LV.done(ch); });
    return s; }
  const isOpen = me => me.p.evaluate(() => GMQBattleOwn.isOpen()).catch(() => false);
  const nMoves = me => me.inner(() => GMQB.U.S ? GMQB.U.S.lv.n : 0).catch(() => 0);
  const inSpace = me => me.p.evaluate(() => S.mode === 'space' && S.at === 'metrica' && !GMQBattleOwn.isOpen() && (!widget || widget.kind === 'nearask'));
  const ask = async (A, B, kind) => { await until(A, () => NEAR.mates.some(m => m.cadet === 'Cadet Orbit' && m.where === 'galaxy' && m.g === 'metrica' && !m.busy), null, 15000);
    await tapShip(A, 'Cadet Orbit'); await A.p.click(kind === 'friendly' ? '#nearfr' : '#nearpr'); return waitDesk(B, /comes alongside/, 15000); };
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); CODE = (await T({ action: 't_new_class', name: 'Pretend 3C' })).code; await T({ action: 't_set', class: CODE, near: 'on', show: 'cadet' });
    const A = await iPad('Nova', 1180, 745, true), B = await iPad('Orbit', 820, 1180, false), C = await iPad('Lyra', 390, 844, false);
    await B.p.evaluate(() => netCall({ action: 'ship_pick', name: 'Swift Comet' })); await A.p.evaluate(() => netCall({ action: 'ship_pick', name: 'Brave Nebula' }));
    for (const me of [A, B, C]) { await me.p.evaluate(() => { save(); netPush(true); }); await toSpace(me, me === C ? 'numerix' : 'metrica'); }
    // ---- 1. who can be asked
    await until(A, () => NEAR.mates.length === 2 && NEAR.mates.every(m => m.where === 'galaxy'), null, 15000);      /* both ships out in space, not still on the station */
    await tapShip(A, 'Cadet Lyra'); want('a ship at another galaxy: no "Battle ...?" on the desk', !(await A.p.evaluate(() => widget && widget.kind === 'nearask')) && /Fly there to meet it\./.test(await last(A)), await last(A));
    const far = await A.p.evaluate(() => netCall({ action: 'invite', to: NEAR.mates.find(m => m.cadet === 'Cadet Lyra').id, kind: 'practice', from: 'space' }));
    want('the server refuses an ask from space to a ship at another galaxy', !far.ok && /not at your galaxy\. Fly there to meet it\./.test(far.error), JSON.stringify(far));
    await B.p.evaluate(() => actSpace('practice belt', say));
    await until(A, () => NEAR.mates.some(m => m.cadet === 'Cadet Orbit' && m.busy && m.where === 'galaxy'));
    await tapShip(A, 'Cadet Orbit'); want('a ship whose cadet is busy (in the asteroid belt): no "Battle ...?"', !(await A.p.evaluate(() => widget && widget.kind === 'nearask')) && /busy now\./.test(await last(A)), await last(A));
    const busy = await A.p.evaluate(() => netCall({ action: 'invite', to: NEAR.mates.find(m => m.cadet === 'Cadet Orbit').id, kind: 'practice', from: 'space' }));
    want('the server refuses an ask to a busy classmate', !busy.ok && /Cadet Orbit is busy now\./.test(busy.error), JSON.stringify(busy));
    await B.p.evaluate(() => { tidy(); closeToy(); widget = null; });
    const own = await A.p.evaluate(() => { const l = NEAR.mates.find(m => m.cadet === 'Cadet Lyra'); return l ? 'own' in l : null; });
    want('"own ship or not" is sent only for ships at your own galaxy (not for Lyra at Numerix)', own === false, own);
    const busyMe = await A.p.evaluate(async () => { await netCall({ action: 'near', where: 'galaxy', g: 'metrica', busy: true }); const r = await netCall({ action: 'invite', to: NEAR.mates.find(m => m.cadet === 'Cadet Orbit').id, kind: 'practice', from: 'space' }); await netCall({ action: 'near', where: 'galaxy', g: 'metrica', busy: false }); return r; });
    want('an asker who is busy is told so in their own words: "Finish what you are doing first."', !busyMe.ok && busyMe.error === 'Finish what you are doing first.', JSON.stringify(busyMe));
    // ---- 2. Nova asks (the panels also at phone size, 390 x 844)
    await until(A, () => NEAR.mates.some(m => m.cadet === 'Cadet Orbit' && !m.busy));
    await tapShip(A, 'Cadet Orbit');
    const dA = await desk(A);
    want('Nova: "Battle Cadet Orbit?" with the battles left', /Battle Cadet Orbit\? The Swift Comet is right beside your ship\. You have 3 battles left\./.test(dA), dA);
    want('Nova: the friendly battle says who flies which ship and cards', /Friendly battle You fly your own ship\. Cadet Orbit flies the station's practice ship\. Nothing is won or lost\./.test(dA), dA);
    want('Nova: the practice battle says the same 20 cards and five parts', /Practice battle You both fly the practice deck and the practice ship: the same 20 cards and the same five parts\./.test(dA), dA);
    want('the ship comes alongside Nova\'s own', await A.p.evaluate(() => { const m = NEAR.mates.find(q => q.cadet === 'Cadet Orbit'), d = NEAR.drawn.find(o => o.id === m.id); return d && Math.hypot(d.x - SP.x * vw, d.y - SP.y * vh) < Math.min(vw, vh) * .135 * 1.3; }));
    await shot(A, '1_ask_ipad'); await A.p.setViewportSize({ width: 390, height: 844 }); await sleep(500); await shot(A, '1_ask_phone'); await A.p.setViewportSize({ width: 1180, height: 745 }); await sleep(300);
    await A.p.click('#nearfr');
    want('Nova waits: "You asked Cadet Orbit (Swift Comet) for a friendly battle. Waiting for an answer…"', await waitDesk(A, /You asked Cadet Orbit \(Swift Comet\) for a friendly battle\. Waiting for an answer…/), await desk(A));
    // ---- 3. Orbit's side, and a no thanks
    want('Orbit: "Cadet Nova\'s ship comes alongside." and who flies what, from Orbit\'s side', await waitDesk(B, /Cadet Nova's ship comes alongside\. Cadet Nova \(Brave Nebula\) asks you for a friendly battle\. \(\d+ seconds\) Cadet Nova flies their own ship\. You fly the station's practice ship\. Nothing is won or lost\./, 15000), await desk(B));
    await shot(B, '2_asked_upright'); await B.p.setViewportSize({ width: 390, height: 844 }); await sleep(500); await shot(B, '2_asked_phone'); await B.p.setViewportSize({ width: 820, height: 1180 }); await sleep(300);
    await B.p.click('#nearno');
    want('Nova is told "Cadet Orbit said no thanks."', await waitDesk(A, /Cadet Orbit said no thanks\./, 10000), await desk(A));
    if (await A.p.$('#nearfr')) await A.p.click('#nearfr');
    want('asking again at once: "Cadet Orbit said no thanks a moment ago. You can ask again in a few minutes."', await waitDesk(A, /Cadet Orbit said no thanks a moment ago\. You can ask again in a few minutes\./, 8000), await desk(A));
    await A.p.click('#nearnot').catch(() => {});
    // ---- 4. a whole battle (Orbit asks Nova: the block is only Nova to Orbit)
    /* Orbit asks Nova: only once BOTH are free (the asker too: back in space, the server's answer has no battle for them) */
    const askB = async () => { await until(B, () => !GMQBattleOwn.isOpen() && (!widget || widget.kind === 'nearask') && NEAR.r && !NEAR.r.battle && NEAR.mates.some(m => m.cadet === 'Cadet Nova' && m.where === 'galaxy' && m.g === 'metrica' && !m.busy), null, 20000);
      const at = await B.p.evaluate(() => { const m = NEAR.mates.find(q => q.cadet === 'Cadet Nova'), d = m && NEAR.drawn.find(o => o.id === m.id), r = cv.getBoundingClientRect(); return d ? [r.left + d.x, r.top + d.y] : null; }); if (at) await B.p.mouse.click(at[0], at[1]); await sleep(250);
      await B.p.click('#nearfr'); return waitDesk(A, /comes alongside/, 15000); };
    want('Orbit asks Nova (Orbit has no ship of their own: friendly is open because Nova has one)', await askB(), await desk(A));
    await A.p.click('#nearyes');
    await A.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {}); await B.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    want('a yes opens today\'s live battle on both iPads', await isOpen(A) && await isOpen(B));
    want('it is a friendly battle: Nova flies their own ship, Orbit the station\'s practice ship (from the server)', await A.p.evaluate(() => LIVE.kind === 'friendly' && !LIVE.pr) && await B.p.evaluate(() => LIVE.kind === 'friendly' && LIVE.pr), await A.p.evaluate(() => JSON.stringify([LIVE.kind, LIVE.pr])));
    await shot(A, '3_battle_ipad');
    let backLabel = '';
    for (let t = 0; t < 9000 && (await isOpen(A) || await isOpen(B)); t++) { const sa = await child(A), sb = await child(B);
      if (sa === 'over') { backLabel = backLabel || await A.fr.locator('#goback').textContent().catch(() => ''); await A.fr.locator('#goback').click({ timeout: 1500 }).catch(() => {}); }
      if (sb === 'over') await B.fr.locator('#goback').click({ timeout: 1500 }).catch(() => {}); await sleep(60); }
    want('the battle ends; the last screen says "Back to space"', !(await isOpen(A)) && !(await isOpen(B)) && /Back to space/.test(backLabel), backLabel);
    const la = await last(A), lb = await last(B);
    want('both are back in space, at Galaxy Metrica, told who won (a win on one iPad, a loss on the other, or a tie)', /^You are back in space, at Galaxy Metrica\. (You won the battle with Cadet Orbit!|Cadet Orbit won this battle\. You flew well\.|Nobody won the battle with Cadet Orbit\.)/.test(la) && /^You are back in space, at Galaxy Metrica\. (You won the battle with Cadet Nova!|Cadet Nova won this battle\. You flew well\.|Nobody won the battle with Cadet Nova\.)/.test(lb) && await inSpace(A) && await inSpace(B), la + ' | ' + lb);
    const won = /You won/.test(la) ? 'Nova' : /You won/.test(lb) ? 'Orbit' : 'nobody'; console.log('      (the winner: ' + won + ')');
    want('one battle used each: 2 left', await until(A, () => NEAR.r && NEAR.r.left === 2) && await until(B, () => NEAR.r && NEAR.r.left === 2));
    want('and each sees the other again at Metrica, not busy', await until(A, () => NEAR.mates.some(m => m.cadet === 'Cadet Orbit' && m.g === 'metrica' && m.where === 'galaxy' && !m.busy)) && await until(B, () => NEAR.mates.some(m => m.cadet === 'Cadet Nova' && m.g === 'metrica' && !m.busy)));
    await shot(B, '4_back_upright');
    // ---- 5. Nova leaves a battle
    want('step 5: Orbit can ask Nova again at once after the first battle (both free)', await askB(), await desk(B) + ' | ' + await desk(A));
    await A.p.click('#nearyes'); await A.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {}); await B.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    for (let t = 0; t < 600 && (await nMoves(A)) < 4; t++) { await child(A); await child(B); await sleep(60); }
    await A.fr.locator('#bnew').click(); await sleep(900);
    want('Nova leaves: "The computer flies your ship against Cadet Orbit." and Nova is back in space', /You leave the battle\. The computer flies your ship against Cadet Orbit\./.test(await last(A)) && await inSpace(A), await last(A));
    for (let t = 0; t < 9000 && await isOpen(B); t++) { const s = await child(B); if (s === 'over') await B.fr.locator('#goback').click({ timeout: 1500 }).catch(() => {}); await sleep(50); }
    const l5 = await last(B);
    want('Orbit finishes alone and is back in space, at Galaxy Metrica; a loss says the computer flew Nova\'s ship', !(await isOpen(B)) && /^You are back in space, at Galaxy Metrica\. (You won the battle with Cadet Nova!|Cadet Nova's ship won this battle\. The computer flew it after Cadet Nova left\.|Nobody won the battle with Cadet Nova\.)/.test(l5) && await inSpace(B), l5);
    want('Orbit is free at once: the server\'s answer has no battle for Orbit within 3 seconds', await until(B, () => NEAR.r && !NEAR.r.battle, null, 3000), await B.p.evaluate(() => JSON.stringify(NEAR.r && NEAR.r.battle)));
    // ---- 6. Orbit's game is closed in a battle
    want('step 6: Orbit asks Nova again right after finishing alone', await askB(), await desk(B) + ' | ' + await desk(A));
    await A.p.click('#nearyes'); await A.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {}); await B.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    for (let t = 0; t < 600 && (await nMoves(A)) < 4; t++) { await child(A); await child(B); await sleep(60); }
    await B.ctx.close(); all.splice(all.indexOf(B), 1);
    for (let t = 0; t < 12000 && await isOpen(A); t++) { const s = await child(A); if (s === 'over') await A.fr.locator('#goback').click({ timeout: 1500 }).catch(() => {}); await sleep(50); }
    want('Orbit\'s game closed: Nova finishes (the computer flies Orbit\'s ship) and is back in space', !(await isOpen(A)) && /^You are back in space, at Galaxy Metrica\./.test(await last(A)) && await inSpace(A), await last(A));
    want('and Nova is free at once (no battle in the server\'s answer within 3 seconds)', await until(A, () => NEAR.r && !NEAR.r.battle, null, 3000));
    await A.p.setViewportSize({ width: 1180, height: 745 }); await shot(A, '6_back_line_ipad');
    const B2 = await iPad('Orbit', 820, 1180, false, true); await sleep(2500);      /* as a child: log in again, nothing else */
    const lb2 = await last(B2), d2 = await desk(B2);
    want('Orbit opens the game again: back in space, told how the battle ended (or offered it back)', await B2.p.evaluate(() => S.mode === 'space' && S.at === 'metrica') && (/ended|won|Nobody won|computer/.test(lb2) || /Your live battle is still going\./.test(d2)), lb2 + ' | ' + d2);
    await shot(B2, '5_reopened_upright');
    want('three battles used: none left for Nova, and the ask says so', await until(A, () => NEAR.r && NEAR.r.left === 0, null, 8000));
    for (const me of all) want(`no error on ${me.name}'s page`, !me.errs.length, me.errs.join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); }
  console.log(bad.length ? 'RESULT: FAIL (' + bad.length + ')' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();
