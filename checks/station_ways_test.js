// Version 145: the fixes from the play-as-a-child review of 11 December (proposals/GMQ_Review_Play_As_A_Child_2026-12-11.md, on its own branch).
//   Finding 1: a compass word (north, south, east, west, and up, down, left, right) walks through that side's door, in every station room.
//              Where a room has no door that way, the reply names the room's doors. Before 145, "go north" in the Shield Bay walked into the wall.
//   Finding 5: "count artifacts" (the game says "Count each kind") opens the Engine Core's four dials.
//   Finding 11: Tally Station, "take handbook" (the radio says "take it") puts the Handbook in the Bag.
//   Finding 12: Brindaro, "look" on its own says where you are, what is here, and which ways go on.
//   Findings 6 and 10: tap targets. Every word, button and sound switch is 44 px tall. The star chart's points, the cargo crates and the alien graph's steps
//              are 44 px on iPad sideways and upright. On a phone, the crates and the graph steps are 44 px too; the chart's points are as big as a phone allows (at least 24 px).
// Played as a child: wrong words, walking back, closing the game and opening it again.
// Run: node checks/station_ways_test.js [folder for pictures]      (about 1 minute)
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'); let n = 0;
  const SIZES = [['side', 1180, 745], ['up', 820, 1180], ['phone', 390, 844]];
  for (const [name, w, h] of SIZES) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); });
    await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { if (!localStorage.getItem('gmq-test-set')) { __set('gmq-test-set', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => __set(k, 'off')); } } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(400);
    const ok = (c, what) => { n++; if (!c) bad.push(`${name}: ${what}`); }, expect = (got, re, what) => { n++; if (!re.test(String(got))) bad.push(`${name}: ${what}: got "${got}"`); };
    const shot = async k => { if (out) { await p.waitForTimeout(350); await p.screenshot({ path: path.join(out, `145_${k}_${name}.png`) }); } };
    const settle = async () => { for (let i = 0; i < 80; i++) { if (!(await p.evaluate(() => (typeof P !== 'undefined' && P.route.length) || (typeof PL !== 'undefined' && PL.to != null)))) break; await p.waitForTimeout(100); } };
    const say = async t => { const n0 = await p.evaluate(() => { readOk(true); return lines.length; }); await p.fill('#cmd', t); await p.press('#cmd', 'Enter'); await p.waitForTimeout(150); await settle(); await p.waitForTimeout(100);
      return p.evaluate(n0 => { const got = lines.slice(n0).map(l => l.text).filter(Boolean).join(' '); return got || (READ.open ? READ.q.flat().join(' ') : '') || (lines[lines.length - 1].text || ''); }, n0); };      /* every line the game wrote for this command, in order */
    const room = () => p.evaluate(() => S.room);
    const place = (r, x, y) => p.evaluate(([r, x, y]) => { readOk(true); closeToy(); S.mode = 'station'; S.room = r; S.x = x; S.y = y; P.x = x; P.y = y; P.route = []; P.then = null; if (!S.seen.includes(r)) S.seen.push(r); snap = true; save(); }, [r, x, y]);
    try {
      await p.evaluate(() => { skipIntro(); S.storyTold = true; S.battleSeen = true; S.done.cargo = true; save(); readOk(true); });
      if (name === 'side') {
        // FINDING 1. Every door, both ways, by its compass word; from a far corner of the room, not in line with the door
        const WAYS = [['shield', 2, 12, 'north', 'engine'], ['engine', 10, 1, 'south', 'shield'], ['shield', 2, 6, 'east', 'dock'], ['dock', 24, 13, 'west', 'shield'], ['dock', 12, 4, 'east', 'nav'],
          ['nav', 34, 7, 'west', 'dock'], ['nav', 26, 12, 'north', 'launch'], ['launch', 34, 1, 'south', 'nav'], ['shield', 10, 6, 'south', 'weapons'], ['weapons', 10, 17, 'north', 'shield'],
          ['nav', 34, 6, 'south', 'power'], ['power', 34, 17, 'north', 'nav']];
        for (const [from, x, y, d, to] of WAYS) { await place(from, x, y); const r = await say(d); expect(r, new RegExp(`^You walk ${d}, through the door, into the `), `${from} "${d}"`); ok(await room() === to, `${from} "${d}" ends in the ${to}: in ${await room()}`); }
        // the review's own case: the Shield Bay, the sign "↑ Engine Bay", the cadet in the middle of the room; NORTH twice never says "You cannot go that way"
        await place('shield', 7, 9); expect(await say('go north'), /into the Engine Bay/, 'Shield Bay "go north"'); ok(await room() === 'engine', 'in the Engine Bay');
        expect(await say('south'), /into the Shield Bay/, 'and "south" goes back'); await shot('1_back_in_shield');
        // the other words for the same sides
        await place('shield', 7, 9); await say('up'); ok(await room() === 'engine', '"up" is north'); await place('shield', 7, 9); await say('right'); ok(await room() === 'dock', '"right" is east');
        await place('dock', 14, 10); await say('walk left'); ok(await room() === 'shield', '"walk left" is west'); await place('shield', 4, 9); await say('down'); ok(await room() === 'weapons', '"down" is south');
        // sides with no door: a short walk, then the room's doors, named; the cadet stays in the room
        const NONE = [['dock', 'north', /no door on the north side of the Arrival Dock\. Its doors go east to the Navigation Bay and west to the Shield Bay\./],
          ['dock', 'south', /no door on the south side of the Arrival Dock\./], ['shield', 'west', /Its doors go north to the Engine Bay, east to the Arrival Dock and south to the Weapons Bay\./],
          ['engine', 'north', /Its only way out goes south to the Shield Bay\./], ['engine', 'east', /no door on the east side/], ['engine', 'west', /no door on the west side/],
          ['weapons', 'south', /Its only way out goes north to the Shield Bay\./], ['launch', 'east', /Its only way out goes south to the Navigation Bay\./], ['launch', 'north', /no door/],
          ['power', 'east', /Its only way out goes north to the Navigation Bay\./], ['nav', 'east', /Its doors go north to the Launch Bay, south to the Power Bay and west to the Arrival Dock\./]];
        for (const [r, d, re] of NONE) { await place(r, ...({ dock: [14, 10], shield: [6, 9], engine: [6, 3], weapons: [6, 15], launch: [30, 3], power: [30, 15], nav: [30, 9] })[r]); const t = await say(d); expect(t, re, `${r} "${d}"`); ok(!/cannot go that way/.test(t), `${r} "${d}" never says "You cannot go that way"`); ok(await room() === r, `${r} "${d}": still in the ${r}`); }
        await place('shield', 2, 9); expect(await say('west'), /^There is no door on the west side of the Shield Bay\. Its doors/, 'at the wall already: no walk, just the doors'); await shot('2_no_door_west');
        // standing in a doorway
        await place('dock', 11, 9); await p.evaluate(() => { P.x = 11; P.y = 9; }); expect(await say('north'), /^You are standing in a doorway\. Go east or west\./, 'in the Shield Bay doorway, "north"');
        await p.evaluate(() => { P.x = 11; P.y = 9; }); await say('east'); ok(await room() === 'dock', 'from the doorway, "east" goes into the Arrival Dock');
        // the cargo pile in front of the Power Bay door, before the cargo is loaded
        await p.evaluate(() => { S.done.cargo = false; }); await place('nav', 30, 9); expect(await say('south'), /cargo pile is in front of the Power Bay door/, 'Navigation Bay "south" before the cargo'); ok(await room() === 'nav', 'still in the Navigation Bay'); await p.evaluate(() => { S.done.cargo = true; save(); });
        // the secret gap: before it is found, the Dock has no door south; found, south crawls in; past it, the dark; with the lights on, the Old Store
        await place('dock', 15, 12); expect(await say('south'), /no door on the south side/, 'before the gap is found'); ok(!/Tunnel/.test(await say('south')), 'and the reply does not give the secret away');
        await p.evaluate(() => { S.crate = true; S.gap = true; S.poster = false; save(); }); await place('dock', 15, 12); expect(await say('south'), /^You crawl south, through the gap, into the Crawl Tunnel\./, 'gap found: "south"'); ok(await room() === 'tunnel', 'in the tunnel');
        expect(await say('east'), /pitch dark/, 'the dark tunnel "east"'); ok(await room() === 'tunnel', 'stays at the gap in the dark');
        expect(await say('north'), /into the Arrival Dock/, 'tunnel "north" goes back'); ok(await room() === 'dock', 'back in the Dock');
        await p.evaluate(() => { S.poster = true; save(); }); await place('tunnel', 15, 14); expect(await say('east'), /into the Old Store|You found a hidden room/, 'lights on: tunnel "east" reaches the Old Store'); ok(await room() === 'store', 'in the Old Store');
        expect(await say('west'), /You crawl west, into the Crawl Tunnel|into the Crawl Tunnel/, 'Old Store "west"'); ok(await room() === 'tunnel', 'back in the tunnel');
        // wrong words stay kind
        await place('shield', 6, 9); expect(await say('go nowhere'), /Go where\? Type north, south, east or west\. Or tap the floor\./, '"go nowhere"');
        // closing the game and opening it again keeps the room the compass word walked to
        await place('shield', 6, 9); await say('north'); await p.waitForTimeout(300); await p.reload(); await p.waitForTimeout(700); ok(await room() === 'engine', 'reloaded: still in the Engine Bay');
        // FINDING 5. "count artifacts" opens the cage's four dials; "count" elsewhere looks
        await p.evaluate(() => { readOk(true); closeToy(); S.done.core = false; save(); }); await place('engine', 4, 3); await say('count artifacts'); for (let i = 0; i < 40 && !(await p.evaluate(() => widget && widget.kind)); i++) await p.waitForTimeout(100);
        ok(await p.evaluate(() => widget && widget.kind === 'core'), '"count artifacts" in the Engine Bay opens the dials: ' + await p.evaluate(() => widget && widget.kind)); await shot('3_count_artifacts');
        await p.evaluate(() => closeToy()); await place('engine', 4, 3); await say('count the gems'); ok(await p.evaluate(() => widget && widget.kind === 'core'), '"count the gems" too');
        await p.evaluate(() => closeToy()); await place('dock', 14, 10); const cd = await say('count crates'); ok(!/doing word/.test(cd), '"count crates" in the Dock is understood as look: ' + cd);
        // FINDING 11. Tally Station: "take handbook"
        await p.evaluate(() => { closeToy(); S.storyTold = true; goStardust(); }); await p.waitForTimeout(1300); await p.evaluate(() => { readOk(true); TS().room = 'hangar'; });
        ok(!(await p.evaluate(() => tHas('handbook'))), 'no Handbook yet'); expect(await say('take handbook'), /on the welcome crate in the Docking Bay/, 'Tally, the Hangar: "take handbook" says where it is');
        await p.evaluate(() => { TS().room = 'docking'; }); expect(await say('take the handbook'), /You take the Station Handbook from the welcome crate\. It goes in your Bag\./, 'Tally, the Docking Bay: "take the handbook"');
        ok(await p.evaluate(() => tHas('handbook')), 'the Handbook is in the Bag'); expect(await say('take handbook'), /already|Bag/, 'taking it twice'); await shot('4_tally_handbook');
        await p.reload(); await p.waitForTimeout(900); ok(await p.evaluate(() => tHas('handbook')), 'reloaded: the Handbook is still in the Bag');
        // FINDING 12. Brindaro: "look"
        await p.evaluate(() => { readOk(true); closeToy(); goLengthar(); }); await p.waitForTimeout(700); await p.evaluate(() => { readOk(true); });
        expect(await say('look'), /^You are on the Landing Strip\. Your ship stands at the west end, and a Measuronian waits in the middle\. A signpost points east\. The path goes east\.$/, 'Brindaro "look"'); await shot('5_brindaro_look');
        expect(await say('look around'), /^You are on the Landing Strip/, '"look around"');
        for (const [sc, re] of [['shop', /^You are in the Workshop\. This is a stone workshop\..*Paths go east and west\./], ['rift', /^You are at the Guardian's Rift\..*The path goes west\./]]) { await p.evaluate(sc => { LEN().sc = sc; save(); }, sc); expect(await say('look'), re, `Brindaro "look" at ${sc}`); }
        await p.evaluate(() => { LEN().sc = 'strip'; save(); }); expect(await say('look sign'), /signpost/, '"look sign" still looks at the sign');
      }
      // FINDINGS 6 and 10. Tap sizes, on all three screens
      await p.reload(); await p.waitForTimeout(700); await p.evaluate(() => { readOk(true); closeToy(); goStation && goStation(); }); await p.waitForTimeout(500); await p.evaluate(() => { readOk(true); });
      if (await p.$('#wbtn')) { const v = await p.evaluate(() => $('wbtn').getAttribute('aria-expanded')); if (v === 'false') await p.click('#wbtn'); await p.waitForTimeout(200); }
      const small = await p.evaluate(() => [...document.querySelectorAll('button.word, button.snd, button.btn')].filter(e => e.offsetParent && e.getBoundingClientRect().height > 0).map(e => [e.textContent.trim().slice(0, 14), Math.round(e.getBoundingClientRect().height)]).filter(x => x[1] < 44));
      ok(!small.length, 'every word, button and sound switch is 44 px tall: ' + JSON.stringify(small)); await shot('6_words');
      const big = name === 'phone' ? 24 : 44;
      for (const [k, fn, sel, need] of [['hop', 'startHop()', '#pic [data-t]', big], ['cargo', 'startCargo()', '#pic [data-c]', 44], ['species', 'startSpecies()', '#pic [data-t]', 44]]) {
        await p.evaluate(fn => { readOk(true); closeToy(); eval(fn); }, fn); await p.waitForTimeout(500);
        const m = await p.evaluate(sel => { const a = [...document.querySelectorAll(sel)].map(e => e.getBoundingClientRect()).filter(r => r.width); return [a.length, Math.min(...a.map(r => r.width)), Math.min(...a.map(r => r.height))]; }, sel);
        ok(m[0] > 0 && m[1] >= need - .5 && m[2] >= need - .5, `${k}: each target is at least ${need} px: ${m[0]} targets, smallest ${m[1].toFixed(1)} x ${m[2].toFixed(1)}`);
        ok(await p.evaluate(() => { const sv = $('stageview'); return !!sv && !sv.hidden && !!sv.querySelector('#pic, svg'); }), `${k}: the task is in the picture`);
        if (k === 'hop') {      // a tap a little off a point lands on that point (every point owns its whole square)
          const pt = await p.evaluate(() => { const r = document.querySelector('#pic [data-t="c:5,5"]').getBoundingClientRect(); return [r.left + r.width * .85, r.top + r.height * .2]; });
          await p.touchscreen.tap(pt[0], pt[1]); await p.waitForTimeout(150); ok(await p.evaluate(() => { const t = widget.trail[widget.trail.length - 1]; return t && t[0] === 5 && t[1] === 5; }), 'hop: a tap near (5, 5) marks (5, 5)');
          await p.evaluate(() => { widget.trail.pop(); save(); }); }
        if (k === 'species') { const pt = await p.evaluate(() => { const r = document.querySelector('#pic [data-t="b:1,3"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
          await p.evaluate(() => { const sv = $('stageview'); const e = document.querySelector('#pic [data-t="b:1,3"]'); e.scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(150);
          const pt2 = await p.evaluate(() => { const r = document.querySelector('#pic [data-t="b:1,3"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
          await p.touchscreen.tap(pt2[0], pt2[1]); await p.waitForTimeout(150); ok(await p.evaluate(() => widget.st.h[1] === 3), 'species: tapping the third step of the Zigs bar builds it to 3: ' + await p.evaluate(() => widget.st.h.join(','))); void pt; }
        if (k === 'cargo') { await p.evaluate(() => document.querySelector('#pic [data-c="0"]').scrollIntoView({ block: 'center' })); await p.waitForTimeout(150); const pt = await p.evaluate(() => { const r = document.querySelector('#pic [data-c="0"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await p.touchscreen.tap(pt[0], pt[1]); await p.waitForTimeout(150);
          ok(await p.evaluate(() => widget.on.has(0)), 'cargo: tapping a crate loads it'); await p.evaluate(() => { widget.on.delete(0); S.cargoTry = []; save(); }); }
        await shot('7_' + k);
        await p.evaluate(() => closeToy()); ok(!(await p.evaluate(() => document.body.classList.contains('pictap'))), `${k}: leaving the task gives the screen back`);
      }
    } catch (e) { bad.push(name + ': ' + e.message.split('\n')[0]); }
    await ctx.close();
  }
  await b.close();
  for (const e of errs) bad.push('console: ' + e);
  console.log(`${n} checks.`); if (bad.length) { console.log(bad.join('\n')); console.log('RESULT: FAIL'); process.exit(1); } console.log('RESULT: PASS');
})();
