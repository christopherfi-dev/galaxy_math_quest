// Version 146: every thing, every doing word, on the KIS Station, in space, on Tally Station, on the 20 small worlds and on Brindaro.
//   [Review, every thing and every doing word, 11 December (branch claude/review-verbs-2026-12-11): its B and C rows for these worlds are kept in
//    checks/visible_data/verbs_rows_146.json, 1,715 commands. Marc, 1 December: "you want to take everything". Marc, 2 December: "Anything that mentions in a description...
//    it must be something that we can look at."]
// Part A replays every one of those commands and fails on:
//   - "You do not see that here." for a thing that is there (things that are hidden until found, or in another room, are listed below as allowed)
//   - "does not know that yet", "Start with a doing word", or Tally's "Tap a thing in the picture to look at it. Or type: north..." for a thing in the room
//   - a doing word that flies the ship or steers into the asteroid belt when it did not mean to (only fly, launch, leave, board, land and practice may)
//   - an echo line with "…" for a real word (the guard against unkind words stays: it is checked in part C)
// Part B plays as a child: drop and take again, on the station, a small world and Brindaro; closing the game and opening it again; looking in space.
// Part C: the echo still hides an unkind word, and shows the words the game itself used.
// Pictures of the changed screens at 1180x745, 820x1180 and 390x844 go to the folder given.
// Run: node checks/every_verb_test.js [folder for pictures]      (about 6 minutes)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROWS = JSON.parse(fs.readFileSync(path.join(__dirname, 'visible_data', 'verbs_rows_146.json'), 'utf8'));
/* answers that are right as they are: the thing is not there yet, or is somewhere else */
const ALLOWED = [
  ['station', /^look gaps?$/], ['station', /(bolt|screw)/], ['station', /plates?$/], ['station', /^look (dock|crate store|robot|the stars)$/],
  ['World', /(box|shell|lock)$/], ['World', /^drop trade post$/], ['World', /^take thing$/],
  ['Brindaro', /^(look|take|measure|use ruler on|look at|look at the)( [a-z]+)? (spoon|whistle|straw|comb|chalk|brush|twig|pod|bolt|quill|pencil|key|glass|tin|silver|shell|paint|feather|copper|brass|crystal|seed)$/],
  ['Brindaro', /(whiskers|sawdust|hand|tape|tail|numbers|marks|rulers|swirl|eyes|lines)$/], ['Brindaro', /thing$/]];
const allowed = (w, c, scr, a) => /do not see/.test(a) && ALLOWED.some(([k, re]) => w.startsWith(k) && re.test(c));
(async () => {
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'); let n = 0;
  const ok = (c, what) => { n++; if (!c) bad.push(what); };
  const mk = async (w, h) => { const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { __set('gmq-test-set', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); } } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(400); await p.evaluate(() => { skipIntro(); S.storyTold = true; S.battleSeen = true; save(); readOk(true); }); return [ctx, p]; };
  /* send a command; walks are hurried along; every line the game writes comes back, with the echo */
  const send = (p, c) => p.evaluate(c => { window.__mk = lines[lines.length - 1]; try { act(c); } catch (e) { lines.push({ text: 'THROW ' + e.message }); } }, c);
  const reply = async p => { for (let i = 0; i < 60; i++) { const busy = await p.evaluate(() => { if (S.mode === 'station' && P.route.length > 1) { const L = P.route[P.route.length - 2]; P.x = L[0]; P.y = L[1]; P.route = P.route.slice(-1); } if (typeof PL !== 'undefined' && PL.to != null && S.mode !== 'station') PL.x = PL.to; return (S.mode === 'station' && P.route.length > 0) || (typeof PL !== 'undefined' && PL.to != null && S.mode !== 'station'); }); if (!busy) break; await p.waitForTimeout(40); }
    await p.waitForTimeout(60); return p.evaluate(() => { const ix = lines.indexOf(window.__mk), nl = lines.slice(ix + 1); return { a: nl.map(l => l.text).filter(Boolean).join(' ') || (READ.open ? READ.q.flat().join(' ') : ''), e: (nl.find(l => l.you) || {}).you || '', mode: S.mode }; }); };
  const say = async (p, c) => { await send(p, c); return reply(p); };
  try {
    // PART A: the review's rows
    { const [ctx, p] = await mk(1180, 745); let last = '';
      for (const [w, scr, c] of ROWS) {
        const mode0 = await p.evaluate(([W, scr]) => { try { readOk(true); closeToy(); } catch (e) {}
          if (W === 'station') { if (!ROOMS[scr]) return null; S.mode = 'station'; S.room = scr; const R = ROOMS[scr]; let best = null; for (let y = R.y; y < R.y + R.h; y++) for (let x = R.x; x < R.x + R.w; x++) if (walkable(x, y) && (!best || Math.abs(x - R.x - R.w / 2) + Math.abs(y - R.y - R.h / 2) < Math.abs(best[0] - R.x - R.w / 2) + Math.abs(best[1] - R.y - R.h / 2))) best = [x, y]; if (!best) return null; P.x = S.x = best[0]; P.y = S.y = best[1]; P.route = []; FOCUS = null; if (!S.seen.includes(scr)) S.seen.push(scr); }
          if (W.startsWith('galactic')) { if (S.mode !== 'space') goSpace(); if (scr && GAL[scr]) S.at = scr; SP.to = null; }
          if (W === 'tally station') { if (S.mode !== 'tally') goStardust(); readOk(true); TS().room = scr; }
          if (W.startsWith('World')) { if (S.mode !== 'world' || WORLD().at !== W[6]) landWorld(W[6]); readOk(true); PL.to = null; }
          if (W === 'Brindaro') { if (S.mode !== 'len') goLengthar(); readOk(true); LEN().sc = scr; PL.to = null; }
          return S.mode; }, [w, scr]);
        if (!mode0) continue;
        const r = await say(p, c), tag = `A ${w} ${scr}: "${c}"`;
        if (/THROW/.test(r.a)) { ok(false, `${tag}: the game threw: ${r.a}`); continue; }
        ok(!!r.a, `${tag}: no answer at all`);
        if (/do not see that here/.test(r.a)) ok(allowed(w, c, scr, r.a), `${tag}: "You do not see that here."`);
        ok(!/does not know that yet|Start with a doing word/.test(r.a), `${tag}: ${r.a.slice(0, 80)}`);
        ok(!/^Tap a thing in the picture to look at it\. Or type: north/.test(r.a), `${tag}: Tally's dead end`);
        ok(!/You lift off|steer into the asteroid belt/.test(r.a) || /^(fly|launch|leave|board|land|practice)\b/.test(c), `${tag}: the ship flew or steered: ${r.a.slice(0, 60)}`);
        ok(!/…/.test(r.e) || allowed(w, c, scr, r.a), `${tag}: the echo hid a word: "${r.e}"`);
        if (r.mode !== mode0) await p.evaluate(m => { if (m === 'station') goStation(); }, mode0);
      }
      await ctx.close(); }
    // PART B and the pictures, on three screens
    for (const [name, W, H] of [['side', 1180, 745], ['up', 820, 1180], ['phone', 390, 844]]) {
      const [ctx, p] = await mk(W, H), shot = async k => { if (out) { await p.waitForTimeout(350); await p.screenshot({ path: path.join(out, `146_${k}_${name}.png`) }); } }, t = s => `B ${name}: ${s}`;
      // the station: open a door, look at a wall, the vent's screws, drop the wrench and take it again, after closing the game
      await p.evaluate(() => { readOk(true); S.mode = 'station'; S.room = 'dock'; S.x = 20; S.y = 6; P.x = 20; P.y = 6; P.route = []; if (!S.inv.includes('wrench')) S.inv.push('wrench'); snap = true; save(); });
      let r = await say(p, 'open door'); ok(/open by themselves.*Its doors go|The doors go/.test(r.a) || /east to the Navigation Bay/.test(r.a), t(`"open door": ${r.a}`));
      r = await say(p, 'look wall'); ok(/walls are smooth metal/i.test(r.a), t(`"look wall": ${r.a}`));
      r = await say(p, 'look screws'); ok(/screws hold the vent shut|screws are out/.test(r.a), t(`"look screws": ${r.a}`)); ok(!/…/.test(r.e), t(`"look screws" echo: ${r.e}`));
      r = await say(p, 'look vents'); ok(/vent/i.test(r.a) && !/do not see/.test(r.a), t(`"look vents": ${r.a}`));
      r = await say(p, 'drop wrench'); ok(/You put the wrench down on the floor/.test(r.a), t(`"drop wrench": ${r.a}`)); ok(await p.evaluate(() => !S.inv.includes('wrench') && S.floorIt.some(f => f[0] === 'wrench' && f[1] === 'dock')), t('the wrench is on the Dock floor'));
      ok(await p.evaluate(() => hereWords().some(x => x[1] === 'wrench')), t('the Here row offers the wrench on the floor')); await shot('1_station_drop');
      await p.reload(); await p.waitForTimeout(700); await p.evaluate(() => readOk(true));
      ok(await p.evaluate(() => S.floorIt.some(f => f[0] === 'wrench')), t('reloaded: the wrench is still on the floor'));
      r = await say(p, 'take wrench'); ok(/You pick up the wrench/.test(r.a), t(`"take wrench" again: ${r.a}`)); ok(await p.evaluate(() => S.inv.includes('wrench')), t('the wrench is back in the bag'));
      r = await say(p, 'drop banana'); ok(/You are not carrying that/.test(r.a), t(`"drop banana": ${r.a}`));
      // space: looking never flies; fly still does
      await p.evaluate(() => { readOk(true); goSpace(); S.at = 'station'; SP.to = null; save(); });
      r = await say(p, 'look asteroids'); ok(/asteroid belt drifts/.test(r.a) && !(await p.evaluate(() => !!widget)), t(`"look asteroids" does not steer in: ${r.a}`));
      r = await say(p, 'look numerix'); ok(/To fly there, type: fly to numerix/.test(r.a) && await p.evaluate(() => !SP.to), t(`"look numerix" does not fly: ${r.a}`));
      r = await say(p, 'take star'); ok(/far away/.test(r.a), t(`"take star": ${r.a}`)); await shot('2_space_look');
      // a small world: take ship stays; take fruit or stone; drop it; take it again; fly still leaves
      await p.evaluate(() => { readOk(true); landWorld('A'); readOk(true); });
      r = await say(p, 'take ship'); ok(/too big to carry/.test(r.a) && await p.evaluate(() => S.mode === 'world'), t(`"take ship" stays on the world: ${r.a}`));
      r = await say(p, 'push ship'); ok(/type: fly/.test(r.a) && await p.evaluate(() => S.mode === 'world'), t(`"push ship" stays: ${r.a}`));
      r = await say(p, 'look sky'); ok(/sky/i.test(r.a) && !/do not see/.test(r.a), t(`"look sky": ${r.a}`));
      r = await say(p, 'look behind your ship'); ok(!/the your|cobweb|wall/.test(r.a), t(`"look behind your ship": ${r.a}`));
      const kp = await p.evaluate(() => { const k = wKit(WORLD().at); return k.rock[0] === 'pile of stones' ? ['take stones', 'pebble', 'stone'] : k.flora.includes('bulb') ? ['take lamp tree', 'wfruit', 'fruit'] : k.flora.includes('reed') ? ['take reeds', 'wreed', 'reed'] : null; });
      if (kp) { r = await say(p, kp[0]); ok(await p.evaluate(i => S.inv.includes(i), kp[1]), t(`"${kp[0]}" puts a keepsake in the bag: ${r.a}`));
        r = await say(p, 'drop ' + kp[2]); ok(/down on the ground/.test(r.a), t(`"drop ${kp[2]}": ${r.a}`)); await shot('3_world_drop');
        r = await say(p, 'take ' + kp[2]); ok(/pick up/.test(r.a) && await p.evaluate(i => S.inv.includes(i), kp[1]), t(`"take ${kp[2]}" again: ${r.a}`)); }
      else ok(false, t('world A has no keepsake to test'));
      r = await say(p, 'fly'); ok(await p.evaluate(() => S.mode === 'space'), t(`"fly" still leaves the world: ${r.a}`));
      // Brindaro: push ship stays; take rod; the bench things; drop the ruler
      await p.evaluate(() => { readOk(true); goLengthar(); readOk(true); });
      r = await say(p, 'push ship'); ok(await p.evaluate(() => S.mode === 'len') && /type: fly/.test(r.a), t(`Brindaro "push ship" stays: ${r.a}`));
      r = await say(p, 'push measuronian'); ok(!(await p.evaluate(() => !!widget)) && /does not like being pushed/.test(r.a), t(`"push measuronian" does not start the lesson: ${r.a}`));
      r = await say(p, 'look under sign'); ok(/^You look under/.test(r.a), t(`"look under sign": ${r.a}`));
      await p.evaluate(() => { LEN().sc = 'hall'; PL.x = .06; save(); }); const ob = await p.evaluate(() => lNums(LEN().seed).names[2]);
      r = await say(p, 'look ' + ob[1]); ok(new RegExp(ob[0] + ' lies on the bench').test(r.a), t(`"look ${ob[1]}" in the Long Hall: ${r.a}`)); ok(!/…/.test(r.e), t(`echo of "look ${ob[1]}": ${r.e}`)); await shot('4_brindaro_bench');
      r = await say(p, 'take ' + ob[1]); ok(/keeper needs/.test(r.a), t(`"take ${ob[1]}": ${r.a}`));
      await p.evaluate(() => { if (!S.inv.includes('sruler')) S.inv.push('sruler'); save(); });
      r = await say(p, 'drop ruler'); ok(/down on the ground/.test(r.a), t(`Brindaro "drop ruler": ${r.a}`)); r = await say(p, 'take ruler'); ok(/pick up/.test(r.a), t(`Brindaro "take ruler" again: ${r.a}`));
      r = await say(p, 'fly'); ok(/Landing Strip, to the west/.test(r.a), t(`Brindaro "fly" in the Long Hall says where the ship is: ${r.a}`)); await p.evaluate(() => { LEN().sc = 'strip'; PL.x = .14; save(); }); r = await say(p, 'fly'); ok(await p.evaluate(() => S.mode !== 'len'), t(`Brindaro "fly" by the ship still leaves: ${r.a}`));
      // Tally: use a lamp, look at the floor
      await p.evaluate(() => { readOk(true); goStardust(); readOk(true); TS().room = 'docking'; });
      r = await say(p, 'look floor'); ok(/floor of the Docking Bay/.test(r.a), t(`Tally "look floor": ${r.a}`));
      // PART C: the echo keeps the guard against unkind words, and shows words the game used
      const e = await p.evaluate(() => [echoSafe('look stupid'), echoSafe('look idiot'), (sawWords('A gleaming quorbit sits here.'), echoSafe('look quorbit'))]);
      ok(/…/.test(e[0]) && /…/.test(e[1]), t(`the echo still hides unkind words: ${e[0]} / ${e[1]}`)); ok(e[2] === 'look quorbit', t(`the echo shows a word the game used: ${e[2]}`));
      await ctx.close();
    }
  } catch (e) { bad.push('stopped: ' + e.message.split('\n')[0]); }
  await b.close(); for (const e of errs) bad.push('page error: ' + e);
  console.log(`${n} checks.`); if (bad.length) { console.log(bad.slice(0, 60).join('\n')); if (bad.length > 60) console.log(`... and ${bad.length - 60} more`); console.log('RESULT: FAIL'); process.exit(1); } console.log('RESULT: PASS');
})();
