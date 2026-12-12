// Version 109: "Your Commander changed your game." is the first thing a child reads after the Commander's Desk changes the game.
//   [The server thread, 29 November: after the Desk brings back a copy, the page reloads; the note came after Mission Control's storm
//    message and the room's lines, so on a phone a child read the storm message again first.]
//   netTake() keeps the note for the reload (sessionStorage 'gmq-net-note'); the game now says it before anything else, once.
//   Checked at iPad sideways and on a phone, with a game whose story is not told yet (Mission Control speaks), and one already playing.
// Run: node checks/commander_note_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + (process.env.GAME ? path.resolve(process.env.GAME) : path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'));
(async () => { const b = await chromium.launch(), bad = [], errs = [];
  for (const [name, w, h] of [['ipad', 1180, 745], ['phone', 390, 844]]) for (const told of [false, true]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage(), who = `${name}, story ${told ? 'told' : 'not told'}`;
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-flyin', 'off'); __set('gmq-words', 'open'); } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(600);
    await p.evaluate(t => { skipIntro(); S.storyTold = t; S.t = Date.now(); const j = JSON.stringify(S); localStorage.setItem(KEY, j); sessionStorage.setItem(KEY, j); sessionStorage.setItem('gmq-net-note', 'Your Commander changed your game.'); }, told);      /* [142.5] the state is written to the store as netTake writes it (save() never writes a game with no progress) */
    await p.reload(); await p.waitForTimeout(900);
    const r = await p.evaluate(() => ({ first: (lines.find(l => l && l.text) || {}).text || '', all: lines.map(l => l.text || '').filter(Boolean), left: sessionStorage.getItem('gmq-net-note') }));
    if (r.first !== 'Your Commander changed your game.') bad.push(`${who}: the first line is "${r.first.slice(0, 80)}"`);
    if (r.all.filter(t => t === 'Your Commander changed your game.').length !== 1) bad.push(`${who}: the note is said ${r.all.filter(t => t === 'Your Commander changed your game.').length} times`);
    if (r.left) bad.push(`${who}: the note is still kept after it was said`);
    if (!told && !r.all.some(t => /^Mission Control: "A cosmic storm/.test(t))) bad.push(`${who}: Mission Control's story did not follow`);
    await p.reload(); await p.waitForTimeout(700);
    if (await p.evaluate(() => lines.some(l => l && l.text === 'Your Commander changed your game.'))) bad.push(`${who}: the note comes back after another reload`);
    await ctx.close(); }
  await b.close(); if (errs.length) bad.push('page errors: ' + [...new Set(errs)].slice(0, 3).join(' | '));
  console.log(bad.length ? 'FAULTS:\n  ' + bad.join('\n  ') : 'The Commander\'s note comes first, once, on two screens.'); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();
