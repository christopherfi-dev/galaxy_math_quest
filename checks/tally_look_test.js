// Version 123: everything seen is really there (Marc, 2 December: "I type look under the pillow and it says tap on something to see it...
// the world I'm looking at is not actually there"; "there's something under the pillow, or there's nothing under the pillow, but at least I'm curious").
// The list of things is the painted rooms thread's docs/rooms/tally_visible_things.json (in the game as TVIS).
// Checks, as a child typing, for every listed thing in every room (with the power on, and the Chief free):
//   1. look at, look under, look behind, look in, look on, and take: a line in the story. Never the dead end ("Tap a thing in the picture..."),
//      never "You don't see", never "You look for ... but there isn't one", never silence, never another thing's sentence (for "look at");
//   2. "look at X" never finds anything: what the child has found, taken and carries is the same before and after;
//   3. the words Marc and the main thread typed (the Sick Bay's pillow, pills, tray, bedside table, medicine; the Living Quarters' pillow,
//      blanket, slippers, lockers; the Galley's chairs, the space under the table, plates); "look under the pillow" never answers about the bed;
//      the bed's secret shows only on "look under the bed";
//   4. a tap on the centre of every new thing's box gives that thing (the smallest box under the finger);
//   5. a word scan: the nouns in each room's own words are in the list, or are on the short list of words that are not things.
// Run: node checks/tally_look_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DEAD = /Tap a thing in the picture to look at it\. Or type/, NOTSEE = /You don't see|but there (isn't one|aren't any)/;
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { __set('gmq-cards', 'off'); __set('gmq-flyin', 'off'); } catch (e) {} });
  await p.goto(FILE); await sleep(700); await p.click('#cadpick [data-cad="6"]'); await sleep(200);
  await p.evaluate(() => { skipIntro(); S.storyTold = true; goStardust(); }); await sleep(1400);
  await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} const o = window.say; window.__said = []; window.say = function (t) { window.__said.push(t); return o.apply(this, arguments); }; tPowerBack(true); TS().chief = 'free'; save(); });
  const place = r => p.evaluate(r => { try { tjClose(); closeToy(); while (READ.open) readOk(true); } catch (e) {} TS().room = r; save(); TALLY.api.refresh(); tLight(); }, r);
  const type = c => p.evaluate(c => { window.__said = []; try { tjClose(); } catch (e) {} const st = JSON.stringify([TS().found, TS().pocket, TS().taken, TS().gone]); act(c); try { while (READ.open) readOk(true); } catch (e) {} const job = !!($('tjob') && !$('tjob').hidden); try { tjClose(); closeToy(); } catch (e) {}
    return { line: window.__said.slice(-1)[0] || (job ? '(a job or a close-up opened)' : ''), n: window.__said.length + (job ? 1 : 0), same: st === JSON.stringify([TS().found, TS().pocket, TS().taken, TS().gone]) }; }, c);
  const rooms = await p.evaluate(() => Object.keys(TVIS));
  let n = 0;
  for (const r of rooms) { await place(r);
    const items = await p.evaluate(r => TVIS[r].map(it => { const all = TVIS[r].filter(x => x !== it).map(x => x.words).flat(), w = it.words.find(x => all.indexOf(x) < 0) || it.words[0]; return { id: it.id, w, uniq: all.indexOf(w) < 0, gap: it.carry === 'gap', says: it.says, existing: it.existing }; }), r);      /* the words that name this thing only, where there are some */
    const others = await p.evaluate(() => { const o = {}; TVIS[TS().room].forEach(it => { o[it.id] = [it.says, it.existing ? tWords(it.existing) : ''].filter(Boolean); }); return o; });
    for (const it of items) {
      const words = it.gap ? [`look ${it.w}`] : ['look at', 'look under', 'look behind', 'look in', 'look on', 'take'].map(v => `${v} the ${it.w}`);
      for (const c of words) { await place(r); const res = await type(c); n++;
        want(`[${r}] "${c}" answers in the story`, res.n > 0 && res.line && !DEAD.test(res.line) && !NOTSEE.test(res.line) && !/\bthe thing\b/i.test(res.line), res.line || '(silence)');      /* [v123.1] never "the thing" */
        if (/^look at/.test(c) && it.uniq) { want(`[${r}] "${c}" finds nothing by itself`, res.same, res.line);
          const mine = items.filter(x => x.w === it.w).map(x => x.id); const theirs = Object.keys(others).filter(k => mine.indexOf(k) < 0 && !(it.existing && items.find(x => x.id === k).existing === it.existing)).map(k => others[k]).flat();
          want(`[${r}] "${c}" is not another thing's sentence`, theirs.indexOf(res.line) < 0, res.line); } } } }
  console.log(`typed ${n} commands in ${rooms.length} rooms`);
  // 3. the words that were typed in class, and on the preview
  const CASES = [['sickbay', 'look under the pillow', /pillow/i, /bed\b/i], ['sickbay', 'look at the pills', /bottles/], ['sickbay', 'look at the tray', /tray/], ['sickbay', 'take pills', /bottles/], ['sickbay', 'take the pills', /bottles/],
    ['sickbay', 'look at the bedside table', /table on wheels/], ['sickbay', 'look at the medicine', /bottles/], ['sickbay', 'look at the tablets', /bottles/],
    ['living', 'look under the pillow', /pillow/i, /under the bunk|loose panel|snack tin/], ['living', 'look under the blanket', /./, /snack tin|loose panel/], ['living', 'look under the bunk', /loose panel|snack tin/], ['living', 'look at the slippers', /slippers/], ['living', 'look at the lockers', /lockers/],
    ['galley', 'look at the chairs', /chairs/i], ['galley', 'look under the table', /dust|crumbs|nothing|Nothing/], ['galley', 'look at the plates', /no plates out/]];
  for (const [r, c, re, never] of CASES) { await place(r); const res = await type(c); want(`[${r}] "${c}"`, re.test(res.line) && (!never || !never.test(res.line)) && !DEAD.test(res.line), res.line); }
  // [v123.1, the main thread] doors say where they lead; the mattress is not the bed; "look closely" does what the Look closely button does
  for (const r of rooms) { await place(r); const res = await type('look behind the door'); want(`[${r}] "look behind the door" answers, never "the thing"`, res.line && !/\bthe thing\b/i.test(res.line) && !DEAD.test(res.line), res.line); }
  await p.evaluate(() => { TS().found.notebook = false; save(); }); await place('sickbay');
  const um = await type('look under the mattress'); want('[sickbay] "look under the mattress" has its own line (no notebook)', /mattress/.test(um.line) && !/notebook/i.test(um.line), um.line);
  await p.evaluate(() => { window.__said = []; const s = TALLY.api.ROOMS.sickbay.spots.find(q => q.id === 'v:mattress'); TALLY.api.tapAt((s.box[0] + s.box[2]) / 2, (s.box[1] + s.box[3]) / 2); });
  await p.waitForFunction(() => window.__said.length > 0, null, { timeout: 8000 }).catch(() => {}); await sleep(400);
  const tb = await p.evaluate(() => [...document.querySelectorAll('#toy button')].map(b => b.textContent).join(' / '));
  want('[sickbay] a tap on the mattress shows the bed, with "Look under the bed"', /Look under the bed/.test(tb) && !/mattress/i.test(tb), tb);
  await p.evaluate(() => { TS().found.height = false; save(); }); await place('sickbay');
  const lc = await type('look closely at the height chart'); want('[sickbay] "look closely at the height chart" is the Look closely button', /Mop, age 1/.test(lc.line), lc.line);
  await place('entry'); await p.evaluate(() => tPowerBack(true)); const ed = await type('examine the duty board'); want('[entry] "examine the duty board" is its Look closely', /duty board/i.test(ed.line), ed.line);
  await place('sickbay');
  const lb = await type('look at the bed'); want('[sickbay] "look at the bed" describes the bed only (no notebook)', !/notebook/i.test(lb.line) && lb.same, lb.line);
  const ub = await type('look under the bed'); want('[sickbay] "look under the bed": the child chose to look, so the notebook is found', /notebook/i.test(ub.line), ub.line);
  // 4. a tap on each new thing gives that thing
  for (const r of rooms) { await place(r); await sleep(300);
    const res = await p.evaluate(() => { const R = TALLY.api.ROOMS[TS().room], out = []; R.spots.filter(s => s.vis && tArea(s.box) < 90000 || s.exit).forEach(s => {      /* small things (under 4% of the picture), and every way out: its centre must stay the door */ const x = (s.box[0] + s.box[2]) / 2, y = (s.box[1] + s.box[3]) / 2;
      const hit = R.spots.find(q => (!q.when || q.when(TS())) && x >= q.box[0] && x <= q.box[2] && y >= q.box[1] && y <= q.box[3]); out.push([s.id, hit ? hit.id : null, hit && hit.id !== s.id && ((!hit.exit && !hit.vis && tArea(hit.box) < tArea(s.box)) || (hit.exit && s.vis && s.box[0] <= (hit.box[0] + hit.box[2]) / 2 && (hit.box[0] + hit.box[2]) / 2 <= s.box[2]))]); });      /* allowed: a smaller thing on its middle, or a door in its middle (keypads on both sides of a door) */ return out; });
    const lost = res.filter(([a, h, onTop]) => a !== h && !onTop), onTop = res.filter(x => x[2]); if (onTop.length) console.log(`[${r}] a smaller thing, or a door, sits on the middle of: ${onTop.map(x => x[0] + ' (' + x[1] + ')').join(', ')}`); console.log(`[${r}] taps: ${res.length - lost.length} of ${res.length} new things answer their own tap${lost.length ? '; under a way out or a bigger thing: ' + lost.map(([a, h]) => a + ' -> ' + h).join(', ') : ''}`);
    want(`[${r}] a tap on the centre of each small new thing, and of each way out, gives that thing`, !lost.length, lost.map(x => x.join('->')).join(', ')); }
  // one real tap, walked: the Sick Bay's pills
  await place('sickbay'); await p.evaluate(() => { try { if (document.querySelector('.rm-close.show, .show.rm-close')) TALLY.api.closeUp(); } catch (e) {} }); await sleep(200); await p.evaluate(() => { window.__said = []; const s = TALLY.api.ROOMS.sickbay.spots.find(q => q.id === 'v:pills'); TALLY.api.tapAt((s.box[0] + s.box[2]) / 2, (s.box[1] + s.box[3]) / 2); });
  await p.waitForFunction(() => window.__said.some(x => /bottles/.test(x)), null, { timeout: 8000 }).catch(() => {}); const tp = await p.evaluate(() => window.__said.find(x => /bottles/.test(x)) || window.__said.slice(-1)[0] || '');
  want('[sickbay] a tap on the pill bottles walks there and says what they are', /bottles/.test(tp), tp);
  // [v123.1] six painted things can be taken (the rooms thread's covers): into the Bag, the patch laid on, and it stays taken after a reload
  await p.evaluate(() => { const t = TS(); ['trayTaken', 'slippersLeftTaken', 'commonMugTaken', 'plantTaken', 'counterTinTaken'].forEach(f => { t[f] = false; }); t.pocket = t.pocket.filter(k => ['tray', 'slippers', 'mug2', 'plant', 'tin2'].indexOf(k) < 0); t.placed = (t.placed || []).filter(x => ['tray', 'slippers', 'mug2', 'plant', 'tin2'].indexOf(x.thing) < 0); save(); });      /* the sweep above has taken them already */
  const SIX = [['sickbay', 'tray', 'trayTaken', 'tray'], ['living', 'slippers', 'slippersLeftTaken', 'slippers'], ['common', 'mug', 'commonMugTaken', 'mug2'], ['common', 'plant', 'plantTaken', 'plant'], ['galley', 'tin', 'counterTinTaken', 'tin2']];
  for (const [r, w, flag, k] of SIX) { await place(r); const res = await type(`take the ${w}`);
    const st = await p.evaluate(([flag, k]) => ({ flag: !!TS()[flag], bag: TS().pocket.indexOf(k) >= 0, patch: [...document.querySelectorAll('#tallyview img, #tallyview image')].some(e => /_gone_/.test(e.getAttribute('src') || e.getAttribute('href') || '') && getComputedStyle(e.closest('[style]') || e).display !== 'none') }), [flag, k]);
    want(`[${r}] "take the ${w}": it goes in the Bag and the picture loses it`, /goes in your Bag|go in your Bag/.test(res.line) && st.flag && st.bag, res.line + ' ' + JSON.stringify(st));
    const again = await type(`look at the ${w}`); want(`[${r}] "look at the ${w}" after taking it says it was taken`, /Nothing there now: you took|is in your Bag/.test(again.line), again.line); }
  await p.reload(); await sleep(1600); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} const o = window.say; window.__said = []; window.say = function (t) { window.__said.push(t); return o.apply(this, arguments); }; });
  want('the six taken things stay taken after a reload', await p.evaluate(() => TS().trayTaken && TS().plantTaken && TS().pocket.indexOf('tin2') >= 0));
  await place('food'); const cr = await type('take crate'); want('[food] "take crate": the packing crates (the heap of sealed stores is a different thing)', /packed right here/.test(cr.line), cr.line);
  // [v123.2] the echo of what the child typed shows Tally Station's words (no "…"); and in the Living Quarters "door" means the open arches
  const echo = await p.evaluate(() => { const out = []; Object.keys(TVIS).forEach(r => TVIS[r].forEach(it => { const e = echoSafe('look at the ' + it.words[0]); if (/…/.test(e)) out.push(r + ': ' + e); })); ['take the tray', 'look under the pillow', 'look closely at the height chart', 'put the spoon in the drawer', 'inventory'].forEach(c => { const e = echoSafe(c); if (/…/.test(e)) out.push(e); }); return out; });
  want('the echo shows every listed thing\'s word', !echo.length, echo.slice(0, 8).join(' | '));
  await place('living'); const ld = await type('look behind the door'); want('[living] "look behind the door": the open arches are its doors', /^Behind the door is the /.test(ld.line), ld.line);
  // 5. the word scan
  const scan = await p.evaluate(() => { const NOT = TWORDSCAN_OK, out = {};
    Object.keys(TVIS).forEach(r => { TS().room = r; const have = new Set(); TVIS[r].forEach(it => it.words.join(' ').toLowerCase().split(/[^a-z]+/).forEach(w => have.add(w)));
      TALLY.api.ROOMS[r].spots.forEach(s => (tSName(s.id) || '').toLowerCase().split(/[^a-z]+/).concat(TSYN[s.id] || []).forEach(w => have.add(w)));
      const txt = TALLY.api.ROOMS[r].spots.filter(s => !s.exit && !s.vis).map(s => tWords(s.id) || '').join(' ').toLowerCase();
      const miss = [...new Set(txt.split(/[^a-z']+/).map(w => w.replace(/'s$/, '')))].filter(w => w.length > 2 && !have.has(w) && !have.has(w.replace(/s$/, '')) && !have.has(w + 's') && NOT.indexOf(w) < 0 && NOT.indexOf(w.replace(/s$/, '')) < 0);
      if (miss.length) out[r] = miss; }); return out; });
  for (const r of Object.keys(scan)) console.log(`[${r}] words in the room's own sentences that are not things in the list: ${scan[r].join(', ')}`);
  want('the word scan: every word in each room\'s own sentences is a listed thing, or on the list of words that are not things', !Object.keys(scan).length, JSON.stringify(scan));
  want('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.slice(0, 60).join('\n  ') : 'Tally Station: every thing in every picture can be looked at, under, behind, in and on, and tried; nothing finds itself.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();
