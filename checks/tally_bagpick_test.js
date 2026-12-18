// Version 128: item buttons, choice A (Marc, 9 December: "A. And yes."). Where the child sees something is wrong and must work out which thing helps,
// the button is "Try something from your Bag", and the thing's own line does not name the item.
// Checks, for Mop behind the drums and the empty plant bed:
//   1. the thing's line does not name the battery or the seeds; the only item button is "Try something from your Bag", even when the child carries the right thing;
//   2. the picker lists every carried thing and "Never mind"; a wrong thing gets a story line and changes nothing, and stays in the Bag;
//   3. the right thing works (Mop wakes; the seeds are planted) and leaves the Bag; then no picker;
//   4. with an empty Bag there is no picker; a reload in the middle keeps the state.
// Run: node checks/tally_bagpick_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 300) : '')); } else console.log('ok   ' + l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
  const start = async () => { await p.goto(FILE); await sleep(700); const pk = await p.$('#cadpick [data-cad="6"]'); if (pk) { await pk.click(); await sleep(200); await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); } await sleep(1400);
    await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} tPowerBack(true); TS().chief = 'free'; save(); }); };
  await start();
  const place = r => p.evaluate(r => { try { tjClose(); closeToy(); while (READ.open) readOk(true); } catch (e) {} TS().room = r; save(); TALLY.api.refresh(); tLight(); }, r);
  const look = async id => { await p.evaluate(id => { try { while (READ.open) readOk(true); } catch (e) {} tSpot(id); }, id); await sleep(500); return state(); };
  const state = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} return { said: (lines[lines.length - 1] || {}).text || '', b: [...document.querySelectorAll('#toy [data-tb]')].map(e => e.textContent) }; });
  const press = async re => { const n = await p.evaluate(src => { const b = [...document.querySelectorAll('#toy [data-tb]')].find(e => new RegExp(src).test(e.textContent)); if (b) b.click(); return !!b; }, re.source); await sleep(500); return n; };
  const give = ks => p.evaluate(ks => { const t = TS(); ks.forEach(k => { if (t.pocket.indexOf(k) < 0) t.pocket.push(k); }); save(); }, ks);
  for (const [room, id, right, flag, rightBtn, wrongBtn, wrongRe, okRe, noName] of [
    ['fuel', 'drumGap', 'battery', 'robotAwake', /^Spare battery$/, /^Walking stick$/, /Nothing happens/, /It is Mop/, /battery/i],
    ['greenhouse', 'emptyBed', 'seeds', 'planted', /^Apple seeds$/, /^Walking stick$/, /will not grow/, /press the seeds/, /seed/i]]) {
    await place(room); await p.evaluate(() => { TS().pocket = []; save(); });
    let r = await look(id); want(`${id}: an empty Bag: no picker`, r.b.indexOf('Try something from your Bag') < 0, r);
    await give(['stick', right]); r = await look(id);
    want(`${id}: the line does not name the item`, !noName.test(r.said), r.said);
    want(`${id}: the one item button is "Try something from your Bag" (the right thing is carried, still not named)`, r.b.indexOf('Try something from your Bag') >= 0 && !r.b.some(x => noName.test(x)), r.b);
    await press(/^Try something from your Bag$/); r = await state();
    want(`${id}: the picker lists every carried thing and Never mind`, r.b.some(x => rightBtn.test(x)) && r.b.some(x => wrongBtn.test(x)) && r.b.indexOf('Never mind') >= 0, r.b);
    await press(wrongBtn); r = await state();
    want(`${id}: a wrong thing answers in the story and changes nothing`, wrongRe.test(r.said) && await p.evaluate(f => !TS()[f] && TS().pocket.indexOf('stick') >= 0, flag), r.said);
    await p.reload(); await start(); await place(room);
    want(`${id}: after a reload, the state is kept`, await p.evaluate(([f, k]) => !TS()[f] && TS().pocket.indexOf(k) >= 0, [flag, right]));
    r = await look(id); await press(/^Try something from your Bag$/); await press(rightBtn); r = await state();
    want(`${id}: the right thing works and leaves the Bag`, okRe.test(r.said) && await p.evaluate(([f, k]) => !!TS()[f] && TS().pocket.indexOf(k) < 0, [flag, right]), r.said);
    if (id === 'emptyBed') { r = await look(id); want(`${id}: done: no picker`, r.b.indexOf('Try something from your Bag') < 0, r); } }
  // typing works as the picker does (before 128, "put the battery in the robot" and "plant the seeds" answered nothing)
  for (const [room, c, f, k] of [['fuel', 'put the battery in the robot', 'robotAwake', 'battery'], ['greenhouse', 'plant the apple seeds', 'planted', 'seeds']]) {
    await place(room); await p.evaluate(([f, k]) => { const t = TS(); t[f] = false; t.found.mop = 1; if (t.pocket.indexOf(k) < 0) t.pocket.push(k); save(); }, [f, k]);
    await p.evaluate(c => act(c), c); await sleep(500);
    want(`typed "${c}" works`, await p.evaluate(([f, k]) => !!TS()[f] && TS().pocket.indexOf(k) < 0, [f, k]), (await state()).said); }
  want('no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
  console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'Mop and the plant bed: the child chooses from the Bag; nothing names the item.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();
