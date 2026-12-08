// Friendly battles builder, 30 November. The game's side of a friendly battle, played as children on three iPads, through the real PHP server.
// [Source: Marc, 30 November: "After they have their own ship with their own battles, they can battle each other ... just the fun battles with each other.
//  ... they should have their upgrades in their ship with their own cards."] [Proposal, 30 November] friendly only when both had their own ship; [Source: Marc, 5 December] now when one of the two has.
//   1. the training screen tells a child with their own ship that friendly battles exist
//   2. in the battle room, a classmate tapped: "Practice battle" and "Friendly battle", each with one plain sentence; Friendly when one of the two has their own ship [124.11],
//      with who flies what (from either side)
//   3. Nova invites Orbit to a friendly battle (her Spy choice goes with it); Orbit sees "a friendly battle" and its sentence; Yes
//   4. both iPads open the friendly battle: "A friendly battle with Cadet ...", each with their own deck and parts; played to the end
//   5. nothing is won or lost: both card books are the same after; one battle used; the log line says it was a friendly battle
//   6. [124.11; Source: Marc, 5 December] a mixed friendly battle: Nova (her own ship) and Lyra (no ship yet) flies the station's practice ship;
//      who flies what on both first screens; the same battle on both iPads; Lyra's end line points ahead; nothing moves; one battle used
//   7. pictures at 1180 x 745, 820 x 1180 and a phone (390 x 844), when a folder is given
// Made-up cadets only. Run: node checks/friendly_room_test.js [folder for pictures]      The last line is "ALL OK" or the list of what failed.
const { chromium } = require('playwright'); const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'gmqfroom-')), WEB = path.join(TMP, 'web'), DATA = path.join(TMP, 'data'), PORT = 9600 + Math.floor(Math.random() * 300), URL = `http://127.0.0.1:${PORT}`;
fs.cpSync(path.join(ROOT, 'engines', 'gmq-world', 'server'), WEB, { recursive: true }); fs.mkdirSync(DATA);
fs.copyFileSync(process.env.GAME ? path.resolve(process.env.GAME) : path.join(ROOT, 'prototypes', 'kis_station_sketch.html'), path.join(WEB, 'play.html'));
fs.copyFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), path.join(WEB, 'api', 'cards.json'));
fs.writeFileSync(path.join(WEB, 'api', 'config.php'), `<?php return ['data_dir' => ${JSON.stringify(DATA)}, 'ai' => ['provider' => ''], 'live_seconds' => 12];`);
execFileSync('php', [path.join(WEB, 'tools', 'set-teacher-password.php'), 'orbit-teacher-77', DATA]);
const CARDS = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', 'battle', 'cards.json'), 'utf8'));
const OUT = process.argv[2], bad = []; function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra !== undefined && !ok ? ': ' + String(extra).slice(0, 400) : '')); if (!ok) bad.push(label); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tc = ''; const T = async body => { const r = await fetch(URL + '/api/gmq-world-api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: tc }, body: JSON.stringify(body) }); const sc = r.headers.get('set-cookie'); if (sc) tc = sc.split(';')[0]; return r.json(); };
const TASKS = ['battle', 'grid', 'calib', 'core', 'species', 'starmap', 'drones', 'racks', 'target', 'fuel', 'hop', 'cargo', 'board', 'alloc', 'blocks'];
const ALL = CARDS.cards.concat(CARDS.upgrades, CARDS.parts), cardOf = id => { const c = ALL.find(x => x.id === id); return { id, n: c.name, r: c.rarity === 'epic' ? 'gold' : (c.rarity || c.group), why: 'A test card.' }; };
const byType = t => CARDS.cards.filter(c => c.type === t).map(c => c.id), spies = byType('spy');
const partId = (part, kind) => CARDS.parts.find(p => p.part === part && p.kind === kind).id, upId = part => CARDS.upgrades.find(u => u.part === part).id;
const NOVA = [].concat(byType('attack').slice(0, 8), byType('defence').slice(0, 6), byType('repair').slice(0, 4), byType('guard').slice(0, 1), [spies[0], spies[1]], [partId('Weapons System', 'striker'), upId('Weapons System')]);
const ORBIT = [].concat(byType('attack').slice(10, 14), byType('defence').slice(8, 10), [partId('Navigation', 'lucky'), upId('Power Module')]);
const station = cards => ({ done: Object.fromEntries(TASKS.map(t => [t, true])), parts: ['Shield', 'Engine Core', 'Weapons', 'Navigation', 'Power'], cards: cards.map(cardOf) });
(async () => {
  const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WEB], { stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '8' }) }); await sleep(900);
  const browser = await chromium.launch(); let CODE = '';
  async function iPad(name, w, h, setup, prefs) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/40[0-9]|Failed to load resource/.test(m.text())) errs.push(m.text()); }); p.on('dialog', d => d.accept());
    await p.addInitScript(pf => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-flyin', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); localStorage.setItem('gmq-words', 'open'); if (pf) localStorage.setItem('gmq_battle_prefs_v1', pf); } catch (e) {} }, prefs ? JSON.stringify(prefs) : '');
    await p.goto(URL + '/play.html'); await p.waitForFunction(() => widget && widget.kind === 'login', null, { timeout: 10000 });
    await p.fill('#lc', CODE); await p.fill('#ln', name); await p.fill('#lp', '2468'); await p.click('#try');
    await p.waitForFunction(() => typeof NET !== 'undefined' && NET.on, null, { timeout: 15000 });
    await p.evaluate(s => { skipIntro(); S.storyTold = true; if (s) Object.assign(S, JSON.parse(s)); save(); netPush(true); }, setup ? JSON.stringify(setup) : ''); await sleep(900);
    const me = { name, p, ctx, errs, fr: p.frameLocator('#gmqbattle iframe') };
    me.inner = async fn => { const f = p.frames().find(x => x !== p.mainFrame() && /srcdoc/.test(x.url())); return f ? f.evaluate(fn) : null; };
    return me;
  }
  const desk = me => me.p.evaluate(() => $('toy').hidden ? '' : $('toy').innerText.replace(/\s+/g, ' '));
  const toRoom = async me => { await me.p.evaluate(() => { tidy(); S.mode = 'station'; S.room = 'launch'; S.x = 32; S.y = 3; P.x = S.x; P.y = S.y; if (S.seen.indexOf('launch') < 0) S.seen.push('launch'); snap = true; save(); });
    await me.p.fill('#cmd', 'use screen'); await me.p.press('#cmd', 'Enter'); await me.p.waitForSelector('#trylive', { timeout: 15000 }); me.panel = await desk(me); await me.p.click('#trylive'); await me.p.waitForFunction(() => widget && widget.kind === 'liveroom'); };
  const waitDesk = async (me, re, ms) => { for (let t = 0; t < (ms || 12000) / 200; t++) { if (re.test(await desk(me))) return true; await sleep(200); } return false; };
  const tapMate = async (me, cadet) => { await me.p.waitForFunction(c => [...document.querySelectorAll('#stageview [data-mate]')].some(g => g.textContent.indexOf(c) >= 0), cadet, { timeout: 12000 }).catch(() => {});
    await me.p.locator('#stageview [data-mate]').filter({ hasText: cadet }).first().click(); await sleep(250); };
  const shot = async (me, n) => { if (OUT) { await sleep(300); await me.p.screenshot({ path: path.join(OUT, `friendly_room_${n}.png`) }); } };
  const fits = me => me.p.evaluate(() => { const d = document.documentElement; return d.scrollWidth <= d.clientWidth + 1; });
  async function child(me) { const s = await me.inner(() => { const U = GMQB.U, LV = GMQB.LV; if (!U.S || !LV || !LV.begun) return 'start'; if (U.S.over) return 'over'; if (U.anim) return 'busy'; if (U.phase === 'pick') return 'pick'; if (U.req && LV.done) return 'choose'; return 'wait'; }).catch(() => 'busy');
    if (s === 'start') await me.fr.locator('#ogo').click({ timeout: 2000 }).catch(() => {});
    else if (s === 'pick') { const k = await me.fr.locator('.hc.mine').count(); if (k) { await me.fr.locator('.hc.mine').nth(Math.floor(Math.random() * k)).click({ timeout: 2000 }).catch(() => {}); await me.fr.locator('#playit').click({ timeout: 2000 }).catch(() => {}); } }
    else if (s === 'choose') await me.inner(() => { const U = GMQB.U, T = JSON.parse(JSON.stringify(U.S)); T.opts.cpu = 'clever'; const ch = GMQB.B.cpuChoose(T, U.req); if (GMQB.LV.done) GMQB.LV.done(ch); });
    return s; }
  try {
    await T({ action: 't_login', password: 'orbit-teacher-77' }); CODE = (await T({ action: 't_new_class', name: 'Pretend 3F' })).code;
    const A = await iPad('Nova', 1180, 745, station(NOVA), { spy: spies[1], kinds: ['standard', 'standard', 'standard', 'striker', 'standard'] });
    const B = await iPad('Orbit', 820, 1180, station(ORBIT)), L = await iPad('Lyra', 390, 844, null);
    await B.p.evaluate(() => netCall({ action: 'ship_pick', name: 'Swift Comet' }));
    const books = async () => Promise.all([A, B].map(me => me.p.evaluate(() => JSON.stringify(S.cards.map(c => c.id + (c.u || '')).sort()))));
    // ---- 1. the training screen
    await toRoom(A); await toRoom(B); await toRoom(L);
    want('the training screen tells a child with their own ship about friendly battles', /a friendly battle with your own ship and cards/.test(A.panel), A.panel);
    want('a child without their own ship is told about the practice deck, and a friendly battle with a classmate who has their own ship [124.11]', /Or battle a classmate, live: with the practice deck, or a friendly battle with a classmate who has their own ship\./.test(L.panel), L.panel);
    // ---- 2. the two kinds
    await tapMate(A, 'Cadet Orbit');
    const d1 = await desk(A);
    want('a classmate tapped: "Practice battle" and "Friendly battle", each with one plain sentence', /Invite Cadet Orbit \(Swift Comet\) to a battle\. Which kind\? Practice battle You both fly the practice deck and the practice ship: the same 20 cards and the same five parts\. Friendly battle You each fly your own ship, with your own cards and upgrades\. Nothing is won or lost\./.test(d1), d1);
    want('the desk holds the words and buttons; the classmates stay in the picture', !(await A.p.evaluate(() => !!document.querySelector('#toy [data-mate]'))) && await A.p.evaluate(() => !!document.querySelector('#stageview [data-mate]')));
    await shot(A, '1_kinds_1180x745'); want('no sideways scroll at 1180 x 745', await fits(A));
    await tapMate(A, 'Cadet Lyra');
    const d2 = await desk(A);
    want('Lyra (no ship yet) tapped: "Practice battle" and "Friendly battle", which says who flies what [124.11; Marc, 5 December]', !!(await A.p.$('#liveinv')) && !!(await A.p.$('#liveinvfr')) && /Friendly battle You fly your own ship\. Cadet Lyra flies the station's practice ship\. Nothing is won or lost\./.test(d2), d2);
    await tapMate(L, 'Cadet Nova');
    const d3 = await desk(L);
    want('Lyra\'s own room: a friendly battle with Nova is offered, and says who flies what [124.11]', !!(await L.p.$('#liveinv')) && !!(await L.p.$('#liveinvfr')) && /Friendly battle Cadet Nova flies their own ship\. You fly the station's practice ship\. Nothing is won or lost\./.test(d3), d3);
    await shot(L, '2_no_ship_390x844'); want('no sideways scroll on a phone', await fits(L));
    // ---- 3. the invite
    const before = await books(), leftA = await A.p.evaluate(() => batLeft()), leftB = await B.p.evaluate(() => batLeft());
    await tapMate(A, 'Cadet Orbit'); await A.p.click('#liveinvfr');
    want('Nova: "You invited Cadet Orbit (Swift Comet) to a friendly battle. Waiting for an answer…"', await waitDesk(A, /You invited Cadet Orbit \(Swift Comet\) to a friendly battle\. Waiting for an answer… \(\d+ seconds\)/), await desk(A));
    want('Orbit: "Cadet Nova invites you to a friendly battle." with its sentence, Yes and No thanks', await waitDesk(B, /Cadet Nova invites you to a friendly battle\. \(\d+ seconds\) You each fly your own ship, with your own cards and upgrades\. Nothing is won or lost\. Yes No thanks/), await desk(B));
    await shot(B, '3_invited_820x1180'); want('no sideways scroll at 820 x 1180', await fits(B));
    await B.p.click('#liveyes');
    // ---- 4. the battle
    for (const me of [A, B]) await me.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    await A.fr.locator('#ownsetup.open').waitFor({ timeout: 10000 }).catch(() => {}); await B.fr.locator('#ownsetup.open').waitFor({ timeout: 10000 }).catch(() => {});
    const ta = await A.fr.locator('#otitle').textContent().catch(() => ''), tb = await B.fr.locator('#otitle').textContent().catch(() => '');
    want('both iPads open the friendly battle: "A friendly battle with Cadet Orbit" / "... with Cadet Nova"', ta === 'A friendly battle with Cadet Orbit' && tb === 'A friendly battle with Cadet Nova', ta + ' / ' + tb);
    const da = await A.fr.locator('#odeck').textContent().catch(() => ''), db = await B.fr.locator('#odeck').textContent().catch(() => '');
    want('Nova flies her own deck with the Spy she chose on the training screen, and her Level 2 Weapons', /^Your deck: 20 cards/.test(da) && da.includes('Your Spy for this battle: ' + CARDS.cards.find(c => c.id === spies[1]).name) && /Weapons Level 2/.test(da), da);
    want('Orbit flies his own deck (borrowing up to 15) with his Level 2 Power Module', /^Your deck: 15 cards/.test(db) && /You have 6 cards of your own, so you borrow 9/.test(db) && /Power Level 2/.test(db), db);
    await shot(A, '4_first_screen_1180x745');
    for (let t = 0; t < 4000; t++) { const a = await child(A), b = await child(B); if (a === 'over' && b === 'over') break; await sleep(40); }
    const sa = await A.inner(() => GMQB.U.S && GMQB.U.S.over ? 'over' : 'on').catch(() => ''), sb = await B.inner(() => GMQB.U.S && GMQB.U.S.over ? 'over' : 'on').catch(() => '');
    want('the friendly battle is played to the end on both iPads', sa === 'over' && sb === 'over', sa + ' ' + sb);
    await sleep(1500);
    for (const me of [A, B]) { await me.fr.locator('#goback, #ownback, button:has-text("Back to the Launch Bay")').first().click({ timeout: 5000 }).catch(() => {}); }
    for (const me of [A, B]) await me.p.waitForFunction(() => !GMQBattleOwn.isOpen(), null, { timeout: 8000 }).catch(() => {});
    // ---- 5. nothing moves
    const logA = await A.p.evaluate(() => S.log.filter(l => l.what === 'Practice battle').map(l => l.skill).pop() || '');
    want('the log line says it was a friendly battle with her own ship', logA === 'A friendly battle with your own ship, against Cadet Orbit', logA);
    await sleep(1500);
    want('nothing is won or lost: both card books are the same after the battle', JSON.stringify(await books()) === JSON.stringify(before));
    const la = await A.p.evaluate(() => batLeft()), lb = await B.p.evaluate(() => batLeft());
    want('one battle used from each child', la === leftA - 1 && lb === leftB - 1, [leftA, la, leftB, lb].join(','));
    // ---- 6. [124.11; Source: Marc, 5 December] a mixed friendly battle: Nova (her own ship) and Lyra (no ship yet: the station's practice ship)
    await toRoom(A); await toRoom(L); await tapMate(A, 'Cadet Lyra'); await A.p.click('#liveinvfr');
    want('Lyra: "Cadet Nova invites you to a friendly battle." and who flies what; she may say no', await waitDesk(L, /Cadet Nova invites you to a friendly battle\. \(\d+ seconds\) Cadet Nova flies their own ship\. You fly the station's practice ship\. Nothing is won or lost\. Yes No thanks/), await desk(L));
    await shot(L, '5_mixed_invite_390x844');
    const leftL = await L.p.evaluate(() => batLeft()), bookL = await L.p.evaluate(() => JSON.stringify(S.cards.map(c => c.id).sort()));
    await L.p.click('#liveyes');
    for (const me of [A, L]) await me.p.waitForFunction(() => GMQBattleOwn.isOpen(), null, { timeout: 15000 }).catch(() => {});
    await A.fr.locator('#ownsetup.open').waitFor({ timeout: 10000 }).catch(() => {}); await L.fr.locator('#ownsetup.open').waitFor({ timeout: 10000 }).catch(() => {});
    // the practice ship's words follow the one setting B.PRACTICE_AP (5 each = 25, or 'standard' = the Standard parts' own 30)
    const PAP = await A.inner(() => GMQB.B.PRACTICE_AP).catch(() => 5), PW = PAP === 'standard' ? 'the practice ship: the five Standard parts' : 'the practice ship: the five Standard parts, with ' + PAP + ' AP each';
    const sA = await A.fr.locator('#ostory').textContent().catch(() => ''), sL = await L.fr.locator('#ostory').textContent().catch(() => '');
    want('Nova\'s first screen: "You fly your own ship ... Cadet Lyra flies the station\'s practice ship"', sA.indexOf('You fly your own ship, with your own cards and your own upgrades. Cadet Lyra flies ' + PW + ', and the practice deck.') >= 0, sA);
    want('Lyra\'s first screen: "Cadet Nova flies their own ship. You fly the station\'s practice ship"', sL.indexOf('Cadet Nova flies their own ship. You fly ' + PW + ', and the practice deck.') >= 0, sL);
    const hL = await L.fr.locator('#oshiph').textContent().catch(() => ''), dL = await L.fr.locator('#odeck').textContent().catch(() => ''), eA = await A.fr.locator('#oenemy').textContent().catch(() => '');
    want('Lyra flies five Standard parts and the practice deck (20 cards)', hL === 'Your ship, ' + PW && /^Your deck: the practice deck, the same 20 cards for everyone/.test(dL), hL + ' | ' + dL);
    want('Nova is told Lyra flies the practice ship', eA.indexOf('Cadet Lyra flies ' + PW + ', and the practice deck') === 0, eA);
    await shot(A, '6_mixed_first_1180x745'); await shot(L, '7_mixed_first_390x844'); want('no sideways scroll on the phone, first screen', await fits(L));
    for (let t = 0; t < 8000; t++) { const a = await child(A), b = await child(L); if (a === 'over' && b === 'over') break; await sleep(40); }
    const ships = await Promise.all([A, L].map(me => me.inner(() => JSON.stringify(GMQB.U.S.start.kinds)).catch(() => '')));
    want('both iPads built the same battle (start, by seat)', ships[0] && ships[0] === ships[1], ships.join(' / '));
    const st = ships[0] ? JSON.parse(ships[0]) : [[], []];
    want('seat 1 (Lyra) flies five Standard parts; seat 0 (Nova) her own part card (Striker Weapons)', st[1].length === 5 && st[1].every(k => k && k.kind === 'standard' && k.tier === 'practice' && (PAP === 'standard' || k.ap === PAP)) && st[0][3] === 'striker', ships[0]);
    await sleep(1500);
    for (const me of [A, L]) { await me.fr.locator('#goback, #ownback, button:has-text("Back to the Launch Bay")').first().click({ timeout: 5000 }).catch(() => {}); }
    for (const me of [A, L]) await me.p.waitForFunction(() => !GMQBattleOwn.isOpen(), null, { timeout: 8000 }).catch(() => {});
    const endL = await L.p.evaluate(() => (lines[lines.length - 1] || {}).text || ''), endA = await A.p.evaluate(() => (lines[lines.length - 1] || {}).text || '');
    want('Lyra\'s end line points ahead: "Finish all 15 station tasks, and you fly your own ship."', /Finish all 15 station tasks, and you fly your own ship\.$/.test(endL), endL);
    want('Nova\'s end line does not', !/Finish all 15/.test(endA), endA);
    const logL = await L.p.evaluate(() => S.log.filter(l => l.what === 'Practice battle').map(l => l.skill).pop() || '');
    want('Lyra\'s log line: a friendly battle in the station\'s practice ship', logL === 'A friendly battle in the station\'s practice ship, against Cadet Nova', logL);
    await sleep(1500);
    want('nothing is won or lost for Lyra, and one battle is used', (await L.p.evaluate(() => JSON.stringify(S.cards.map(c => c.id).sort()))) === bookL && (await L.p.evaluate(() => batLeft())) === leftL - 1);
    const dk = await T({ action: 't_live', class: CODE }); const row = (dk.live || []).find(r => r.first_names && r.first_names.join() === 'Nova,Lyra');
    want('the Desk lists the mixed battle as over', row && row.status === 'over', JSON.stringify(row || dk).slice(0, 300));
    want('no error on any page', !A.errs.length && !B.errs.length && !L.errs.length, A.errs.concat(B.errs, L.errs).join(' | '));
  } catch (e) { want('the test ran to the end', false, e && e.stack); }
  finally { await browser.close(); srv.kill(); }
  console.log(bad.length ? 'FAILED: ' + bad.join('; ') : 'ALL OK');
  process.exit(bad.length ? 1 : 0);
})();
