// Version 143.3 (11 December, the Stardust builder): Xylophora, every thing and every doing word.
// [Source] the every-thing-every-verb review (branch claude/review-verbs-2026-12-11, section "Planet Xylophora", X1 to X7; its CSV).
//   1. Every B and C row the review found on Xylophora (checks/data/review_verbs_xylophora_2026-12-11.json, 161 rows) is typed again, standing where the
//      review stood. Its answer must not be one of the faults: "You do not see that here", "does not know", "Start with a doing word",
//      "not found" for a thing in the Bag, "the your", a wall or a cobweb out of doors; and look under/behind/in must not repeat the look words.
//      Words that are not things (the review's NOTE rows) are left out. The echo (E1) is the 146 builder's and is not checked here.
//   2. The things a description names answer look, take, use and push, and talk where they are people.
//   3. The leaf-print stone: take, look, use, bag, drop (back on the soft sand, drawn there again), take again. A leaf: drop and take again.
//   4. Taps on the Sun Ledge and the building ground say what they are; the tap still walks.
//   5. At three sizes: the Bag line and a drop, with pictures.
// Run: node checks/xylophora_verbs_test.js [folder for pictures]
const { chromium, devices } = require('playwright'); const path = require('path');
const GAME = 'file://' + (process.env.GAME ? path.resolve(process.env.GAME) : path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html')), SHOTS = process.argv[2];
const ROWS = require('./data/review_verbs_xylophora_2026-12-11.json');
const bad = [], errs = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 300) : '')); };
const FAULT = /You do not see that here|does not know that|Start with a doing word|You have not found that yet|the your |cobweb|\bwall\b.*dust|Only dust|fluff|crumbs/;
(async () => { const b = await chromium.launch();
  const open = async opt => { const ctx = await b.newContext(opt), p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { try { localStorage.setItem('gmq-cpaint', 'off'); localStorage.setItem('gmq-flyin', 'off'); localStorage.setItem('gmq-cards', 'off'); } catch (e) {} });
    await p.goto(GAME); await p.waitForTimeout(900);
    await p.evaluate(() => { skipIntro(); closeToy(); S.cadetAsked = true; S.cadet = 1; S.storyTold = true; READ.on = false; delete S.xy; goXylophora(); const c = XY(); c.intro = 1; c.seen = '1'.repeat(XW * XH); c.done.skin = true; c.done.floors = true; c.saw.skin = 1; c.finds.push('print'); save(); });
    return [ctx, p]; };
  // run one command and give back everything it said, after any walk
  const run = (p, cmd) => p.evaluate(async cmd => { const n0 = lines.length, before = lines.slice(); act(cmd); for (let i = 0; i < 400 && (XM.route.length || XM.then); i++) { await new Promise(r => setTimeout(r, 60)); } await new Promise(r => setTimeout(r, 80));
    return lines.filter(l => before.indexOf(l) < 0 && l.text).map(l => l.text).join(' | '); }, cmd);
  const standBy = (p, label) => p.evaluate(label => { widget = null; const t = XT.find(t => t.label === label || t.id === label || t.words[0] === label) || XT.find(t => t.words.indexOf(label) >= 0); if (!t) return false; const sp = xSpot(t); if (!sp) return false; const c = XY(); c.x = sp[0]; c.y = sp[1]; XM.px = c.x; XM.py = c.y; XM.route = []; XM.then = null; return true; }, label);
  try {
    // ---- 1. the review's rows
    { const [ctx, p] = await open({ viewport: { width: 1180, height: 745 }, hasTouch: true }); let n = 0, skipped = 0;
      const GONE = /\b(fluff|wall|cobweb|crumbs|dust)\b/;      /* nouns from the indoor "nothing here" lines, which Xylophora no longer says (X5) */
      ok(await p.evaluate(() => !/fluff|wall|cobweb|crumbs|dust/.test(JSON.stringify(XNOTHING))), 'the outdoor lines name nothing that is not there');
      for (const r of ROWS) { if (GONE.test(r.command)) continue;
        if (r.screen === 'stone taken') { await p.evaluate(() => { const c = XY(); c.pst = true; if (!S.inv.includes('printstone')) S.inv.push('printstone'); }); }
        else { await p.evaluate(() => { const c = XY(); c.pst = false; S.inv = S.inv.filter(i => i !== 'printstone'); }); const where = r.screen.replace(/^beside /, ''); if (!(await standBy(p, where))) { skipped++; continue; } }
        const ans = await run(p, r.command); n++;
        ok(!FAULT.test(ans), `review row "${r.command}" (${r.screen}; ${r.verdict.slice(0, 40)})`, ans);
        if (/^look (under|behind|in) /.test(r.command)) { const plain = await run(p, r.command.replace(/^look (under|behind|in) /, 'look ')); ok(ans !== plain, `review row "${r.command}": not the look words again`, ans); }
        if (/^(drop|put)/.test(r.command) && r.screen !== 'stone taken') ok(/not carrying|Keep the|put|lean/.test(ans), `review row "${r.command}": drop answers`, ans);
      }
      console.log(`review rows typed again: ${n} (${skipped} could not be stood beside)`); ok(skipped < 5, 'nearly every row could be stood beside', skipped);
      // ---- 2. the named things
      for (const [at, word, who] of [['tent', 'tools'], ['tent', 'plans'], ['tent', 'rope'], ['tent', 'smoke'], ['chief', 'plan'], ['chief', 'suit'], ['post', 'cutters', 1], ['field', 'grass'], ['ring', 'sand'], ['giant', 'ridges'], ['board', 'posts'], ['pines', 'branch'], ['post', 'rectangle']]) {
        await standBy(p, at);
        for (const v of ['look', 'take', 'use', 'push'].concat(who ? ['talk'] : [])) { const ans = await run(p, `${v} ${word}`); ok(ans && !FAULT.test(ans), `${v} ${word} (beside the ${at})`, ans); }
      }
      await standBy(p, 'tent'); ok(/coil of rope/.test(await run(p, 'look rope')), '"look rope" at the tent finds the tent\'s rope, not the offcuts heap');
      await standBy(p, 'ship'); ok(/crouch|look under/.test(await run(p, 'look under ship')) && !/the your/.test(await run(p, 'look behind ship')), 'look under/behind your ship: outdoor words, no "the your"');
      await standBy(p, 'chief'); ok(/Nothing is hidden under the Site Chief\. You could talk to the Site Chief instead\./.test(await run(p, 'look under chief')), 'look under a person');
      // ---- 3. the stone and a leaf
      await p.evaluate(() => { const c = XY(); c.pst = false; S.inv = S.inv.filter(i => i !== 'printstone'); }); await standBy(p, 'pstone');
      ok(/You take the flat stone/.test(await run(p, 'take stone')), 'take stone');
      ok(/leaf pressed into it/.test(await run(p, 'look stone')), 'look stone, in the Bag');
      ok(/turn the stone over/.test(await run(p, 'use stone')), 'use stone, in the Bag');
      ok((await run(p, 'bag'), await p.evaluate(() => { const r = !!(widget && widget.kind === 'inv' && invAll().some(t => /leaf-print stone/i.test(t.name))); closeToy(); return r; })), 'bag opens the inventory, which lists the stone (149)');
      await standBy(p, 'tent'); const d = await run(p, 'drop stone'); ok(/back on the soft sand, where you found it/.test(d), 'drop stone: back on the soft sand', d);
      ok(await p.evaluate(() => !S.inv.includes('printstone') && XY().pst === false && XT.find(t => t.id === 'pstone').when()), 'the stone lies on the sand again, and can be seen there');
      ok(/You take the flat stone/.test(await run(p, 'take stone')), 'take stone again');
      ok(/put the flat stone back/.test(await run(p, 'put down stone')), 'put down stone');
      ok(/not carrying/.test(await run(p, 'drop tent')), 'drop a thing not carried');
      const lv = await p.evaluate(() => { const c = XY(); c.bag = 2; return xLeavesLeft(); }); ok(/lean the leaf/.test(await run(p, 'drop leaf')), 'drop leaf');
      ok(await p.evaluate(lv => XY().bag === 1 && xLeavesLeft() === lv + 1, lv), 'a dropped leaf is on a Xylotree again, to take');
      ok(/Keep the .* in your Bag/.test(await p.evaluate(() => { S.inv.push('wrench'); let r = ''; xDrop(['wrench'], t => { r = t; }); S.inv = S.inv.filter(i => i !== 'wrench'); return r; })), 'a thing from another place stays in the Bag');
      // ---- 4. taps on the ledge and the ground
      for (const id of ['ledge', 'ground']) { const r = await p.evaluate(async id => { const t = XT.find(t => t.id === id), c = XY(); c.x = XSTART[0]; c.y = XSTART[1]; XM.px = c.x; XM.py = c.y; widget = null; $('cmd').value = '';
          let tile = null; for (let y = t.rect[1]; y < t.rect[1] + t.rect[3] && !tile; y++) for (let x = t.rect[0]; x < t.rect[0] + t.rect[2] && !tile; x++) if (xOpen(x, y) && xSeen(x, y)) tile = [x, y];
          const r = cv.getBoundingClientRect(), n0 = lines.length; xTap({ clientX: r.left + XM.ox + (tile[0] - XM.cx + .5) * XM.ts, clientY: r.top + XM.oy + (tile[1] - XM.cy + .5) * XM.ts });
          for (let i = 0; i < 600 && (XM.route.length || XM.then); i++) { await new Promise(q => setTimeout(q, 40)); } await new Promise(q => setTimeout(q, 100)); return { said: lines.slice(-2).map(l => l.text).join(' | '), inside: xIn(t.rect, XY().x, XY().y) }; }, id);
        ok(r.inside && new RegExp(id === 'ledge' ? 'The Sun Ledge' : 'The building ground').test(r.said), `a tap on the ${id} walks there and says what it is`, r); }
      await ctx.close(); }
    // ---- 5. three sizes
    for (const [sz, opt] of [['side', { viewport: { width: 1180, height: 745 }, hasTouch: true }], ['up', { viewport: { width: 820, height: 1180 }, hasTouch: true }], ['phone', devices['iPhone 13']]]) {
      const [ctx, p] = await open(opt); await p.evaluate(() => { const c = XY(); c.pst = false; }); await standBy(p, 'pstone'); await run(p, 'take stone');
      ok((await run(p, 'bag'), await p.evaluate(() => { const r = !!(widget && widget.kind === 'inv' && invAll().some(t => /leaf-print stone/i.test(t.name))); return r; })), `${sz}: bag (the inventory, 149)`); if (SHOTS) await p.screenshot({ path: `${SHOTS}/1433_bag_${sz}.png` });
      await standBy(p, 'tent'); const t = await run(p, 'look tools'); ok(/spades and hammers\. Good tools, but nothing/.test(t), `${sz}: look tools`, t); if (SHOTS) await p.screenshot({ path: `${SHOTS}/1433_tools_${sz}.png` });
      await ctx.close(); }
  } catch (e) { bad.push('crash: ' + e.stack); }
  await b.close(); const real = errs.filter(e => !/favicon|ResizeObserver/.test(e)); if (real.length) bad.push('page errors: ' + real.slice(0, 5).join(' / '));
  console.log(bad.length ? 'FAIL\n- ' + bad.slice(0, 80).join('\n- ') + `\n(${bad.length} in all)\nRESULT: FAIL` : 'Xylophora, every thing and every doing word (143.3): every check passed.\nRESULT: PASS'); process.exit(bad.length ? 1 : 0); })();
