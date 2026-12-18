// Version 149: the inventory. [Marc, 13 December: "Inventory button. Could fill the page. Possible quest items. Random things. Each with a small description."]
// In every world: carry two things, open the inventory (the button, and the words "inventory", "bag" and "i"), read it, tap a thing,
// drop it where that world lets you drop, close it; then close the game, open it again, and the inventory still lists what is carried.
// Checks too: the inventory fills the picture (the things are in #stageview, the desk holds only buttons), every tap target is at least 44 px,
// 6 to 9 things a page with page buttons, every description is whole sentences, and no description gives a total or says what a thing is for.
// Pictures at 1180x745, 820x1180 and 390x844 go to the folder given.
// Run: node checks/inventory_test.js [folder for pictures]      (about 3 minutes)
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const out = process.argv[2], b = await chromium.launch(), bad = [], errs = [], FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'); let n = 0;
  const ok = (c, what) => { n++; if (!c) bad.push(what); };
  if (out) fs.mkdirSync(out, { recursive: true });
  const mk = async (w, h) => { const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; });      /* a new context has an empty store: nothing to clear (clearing on a reload is what a reopen must survive) */
    await p.goto(FILE); await p.waitForTimeout(400); await p.evaluate(() => { skipIntro(); S.storyTold = true; S.battleSeen = true; save(); readOk(true); }); return [ctx, p]; };
  const view = p => p.evaluate(() => { const sv = $('stageview'); return { open: !!(widget && widget.kind === 'inv'), pic: !sv.hidden && !!sv.querySelector('.invpic'), names: [...sv.querySelectorAll('.invcard .invn')].map(b => b.textContent), shorts: [...sv.querySelectorAll('.invcard')].map(b => [(b.querySelector('.invn') || {}).textContent, (b.querySelector('.invs') || {}).textContent || '']), det: (sv.querySelector('.invdet p') || {}).textContent || '',
    deskThings: document.querySelectorAll('#toy .invcard').length, iv: [...document.querySelectorAll('#toy [data-iv]')].map(b => b.dataset.iv) }; });
  const typed = (p, c) => p.evaluate(c => { for (let i = 0; i < 30 && READ.open; i++) readOk(true); act(c); readOk(true); }, c);      /* every reading card that waits (after a reopen) is read first */
  /* each world: how to go there, and how to put two things in its own place */
  const WORLDS = [
    ['station', null, () => { ['wrench', 'oil'].forEach(k => S.inv.includes(k) || S.inv.push(k)); }, ['Wrench', 'Oil can'], 'drop'],
    ['a small world', () => landWorld('A'), () => { ['pebble', 'wreed'].forEach(k => S.inv.includes(k) || S.inv.push(k)); }, ['Small stone', 'Piece of reed'], 'drop'],
    ['Brindaro', () => act('teacher brindaro'), () => { ['sruler', 'tape'].forEach(k => S.inv.includes(k) || S.inv.push(k)); }, ["Ship's ruler", 'Measuring tape'], 'drop'],
    ['Voltara', () => act('teacher voltara'), () => { ['stone', 'ckey'].forEach(k => S.inv.includes(k) || S.inv.push(k)); }, ['Glow stone', 'Crystal key'], 'use'],
    ['Chronosia', () => act('teacher chronosia'), () => { ['clkey', 'wstone'].forEach(k => S.inv.includes(k) || S.inv.push(k)); }, ['Guard key', 'Warm stone'], 'use'],
    ['Xylophora', () => act('teacher xylophora'), () => { ['sand'].forEach(k => S.inv.includes(k) || S.inv.push(k)); XY().bag = 2; }, ['Soft sand', 'Square leaves × 2'], 'use'],
    ['Tally Station', () => act('teacher stardust'), () => { ['battery', 'seeds'].forEach(k => TS().pocket.includes(k) || TS().pocket.push(k)); }, ['Spare battery', 'Apple seeds'], 'drop'],
    ['Tamber', () => act('teacher tamber'), () => { const t = TM(); if (!t.bag) t.bag = []; ['chip', 'frost_pinch'].forEach(k => t.bag.includes(k) || t.bag.push(k)); }, ['Glowsap chip', 'Pinch of frost'], 'use'],      /* 148: a sample, read through the Tamber adapter */
    ['Orrindell', () => act('teacher orrindell'), () => { const o = OR(); ['hand_mirror', 'button'].forEach(k => o.bag.includes(k) || o.bag.push(k)); }, ['Hand mirror', 'Lost button'], 'use'],
    ['Ossaline', () => act('teacher ossaline'), () => { if (!S.oss.bag) S.oss.bag = []; ['bread', 'skin'].forEach(k => S.oss.bag.includes(k) || S.oss.bag.push(k)); }, ['Spout-bread', 'Empty water skin'], 'use']];
  try {
    for (const [wname, go, put, want, act2] of WORLDS) { const [ctx, p] = await mk(1180, 745);
      try {
        await p.evaluate(([go, put]) => { if (go) eval('(' + go + ')()'); readOk(true); closeToy(); eval('(' + put + ')()'); save(); drawBag(); readOk(true); }, [go ? go.toString() : null, put.toString()]);
        await p.waitForTimeout(300); await p.evaluate(() => { readOk(true); closeToy(); });
        ok(await p.$('#invb') !== null, `${wname}: the Inventory button is in the Bag row`);
        await p.click('#invb'); await p.waitForTimeout(150); let v = await view(p);
        ok(v.open && v.pic, `${wname}: the button opens the inventory in the picture`); ok(v.deskThings === 0, `${wname}: no thing is on the desk`);
        ok(want.every(x => v.names.includes(x)), `${wname}: lists ${want.join(' and ')}: got ${v.names.join(', ')}`);
        ok(v.shorts.every(([nm, sh]) => sh.length > 5 && /[.!?"]$/.test(sh)), `${wname}: each card has its short description under the name: ${JSON.stringify(v.shorts)}`);
        await p.click(`.invcard .invn:text-is("${want[0]}")`); await p.waitForTimeout(150); v = await view(p);
        ok(v.det.length > 10 && /^[A-Z].*[.!?"]$/.test(v.det), `${wname}: tapping ${want[0]} shows its description: "${v.det}"`);
        ok(v.iv.includes('look') && v.iv.includes(act2), `${wname}: ${want[0]} has Look and ${act2}: ${v.iv.join(', ')}`);
        const look0 = v.det; await p.click('#toy [data-iv="look"]'); await p.waitForTimeout(100);
        ok(await p.evaluate(t => lines.some(l => l.text === t), look0), `${wname}: Look says the description`);
        if (act2 === 'drop') { await p.click('#toy [data-iv="drop"]'); await p.waitForTimeout(400); await p.evaluate(() => { readOk(true); if (P && P.route && P.route.length > 1) { const L = P.route[P.route.length - 1]; P.x = L[0]; P.y = L[1]; P.route = []; } });
          await p.waitForTimeout(300); const left = await p.evaluate(() => (widget ? widget.kind : 'none'));
          ok(left !== 'inv', `${wname}: Drop closes the inventory`); await typed(p, 'inventory'); v = await view(p);
          ok(v.open && !v.names.includes(want[0]) && v.names.includes(want[1]), `${wname}: after Drop, ${want[0]} is gone and ${want[1]} stays: ${v.names.join(', ')}`); }
        await p.click('#leave'); v = await view(p); ok(!v.open && !(await p.evaluate(() => !$('stageview').hidden && !!$('stageview').querySelector('.invpic'))), `${wname}: Close closes it`);
        for (const w of ['bag', 'i']) { await typed(p, w); v = await view(p); ok(v.open, `${wname}: "${w}" opens it`); await p.evaluate(() => closeToy()); }
        await p.waitForTimeout(3300); await p.evaluate(() => save()); await p.reload();      await p.waitForTimeout(7000);      /* past the 142.1 save hold, and its second read of the store */ await p.evaluate(() => { try { readOk(true); closeToy(); } catch (e) {} });
        await typed(p, 'inventory'); v = await view(p); const keep = act2 === 'drop' ? [want[1]] : want;
        ok(v.open && keep.every(x => v.names.includes(x)), `${wname}: after closing the game and opening it again, the inventory lists ${keep.join(' and ')}: ${v.names.join(', ')}`);
      } catch (e) { bad.push(`${wname}: ${e.message.split('\n')[0]}`); }
      await ctx.close(); }
    // [149, Marc's pick B] the two groups: a thing starts in Other things; it joins Quest things when the story asks for it, or when it is used in a quest; it stays after a reopen
    { const groups = p => p.evaluate(() => { const o = {}; document.querySelectorAll('#stageview .invh').forEach(h => { o[h.textContent] = [...h.nextElementSibling.querySelectorAll('.invcard .invn')].map(b => b.textContent); }); return o; });
      const [ctx, p] = await mk(1180, 745);
      await p.evaluate(() => { act('teacher brindaro'); readOk(true); if (!S.inv.includes('pebble')) S.inv.push('pebble'); save(); invOpen(); });
      let g = await groups(p); ok((g['Other things'] || []).includes("Ship's ruler") && !g['Quest things'], `groups: the ship's ruler starts in Other things: ${JSON.stringify(g)}`);
      await p.evaluate(() => { closeToy(); act('talk measuronian'); }); await p.waitForTimeout(4000);
      await p.evaluate(() => { readOk(true); closeToy(); invOpen(); }); g = await groups(p);
      ok((g['Quest things'] || []).includes("Ship's ruler") && (g['Other things'] || []).includes('Small stone'), `groups: when the Measuronian asks for it, the ruler joins Quest things, and the small stone stays in Other things: ${JSON.stringify(g)}`);
      ok(await p.evaluate(() => { const h = [...document.querySelectorAll('#stageview .invh')].map(x => x.textContent); return h[0] === 'Quest things'; }), 'groups: Quest things come first');
      await p.evaluate(() => { closeToy(); if (!S.inv.includes('wrench')) S.inv.push('wrench'); act('use wrench'); S.log.push({ what: 'inventory test: a quest step', skill: 'x', result: 'solved' }); save(); invOpen(); }); g = await groups(p);
      ok((g['Quest things'] || []).includes('Wrench'), `groups: a thing used just before a quest step joins Quest things (the step is put in by the test): ${JSON.stringify(g)}`);
      // [149.1] only a sentence that asks for THIS thing, with no "not", moves it
      const moved = await p.evaluate(() => { const r = {}; if (!S.inv.includes('oil')) S.inv.push('oil'); if (!S.inv.includes('magnet')) S.inv.push('magnet');
        for (const [k, line] of [['nice', '"What a nice magnet," says the keeper.'], ['not', 'You do not need the magnet.'], ['dont', '"I don\'t need your magnet," says Nok.'], ['noneed', 'There is no need for the magnet.'], ['ask', '"Please bring me the oil can," says the robot.']]) { const before = INVQ().slice(); say(line); readOk(true); r[k] = INVQ().filter(x => !before.includes(x)); }
        return r; });
      ok(!moved.nice.length && !moved.not.length && !moved.dont.length && !moved.noneed.length, `groups: naming a thing, or "not / don't / no need", does not move it: ${JSON.stringify(moved)}`);
      ok(moved.ask.includes('i:oil') && moved.ask.length === 1, `groups: "Please bring me the oil can" moves the oil can, and only it: ${JSON.stringify(moved.ask)}`);
      await p.waitForTimeout(3300); await p.evaluate(() => save()); await p.reload(); await p.waitForTimeout(7000); await p.evaluate(() => { try { readOk(true); closeToy(); } catch (e) {} invOpen(); }); g = await groups(p);
      ok(["Ship's ruler", 'Wrench'].every(x => (g['Quest things'] || []).includes(x)), `groups: after closing the game and opening it again, both stay in Quest things: ${JSON.stringify(g)}`);
      await ctx.close(); }
    // [150.3] the things' pictures: a thing with a picture shows it on its card (160 px) and in the large view (400 px); a thing without keeps the old card; nothing is fetched until the inventory opens
    for (const [w, h, nm] of [[1180, 745, 'side'], [820, 1180, 'up'], [390, 844, 'phone']]) { const [ctx, p] = await mk(w, h); const req = []; p.on('request', r => { if (/\/things\//.test(r.url())) req.push(r.url().split('/').pop()); });
      await p.evaluate(() => { act('teacher tamber'); readOk(true); closeToy(); const t = TM(); ['frost_pinch', 'insert', 'water_jar', 'piece_q', 'bark_strip', 'face_down_tile'].forEach(k => t.bag.includes(k) || t.bag.push(k)); save(); drawBag(); readOk(true); });      /* [150.6] the chip, the nuts and the sap cake have pictures since Marc's batch 1: the test's things without a picture are now the warm plug, the short channel piece and the fallen tile */
      await p.waitForTimeout(600); ok(req.length === 0, `${nm}: no thing picture is fetched before the inventory opens (${req.join(', ')})`);
      await p.evaluate(() => invOpen()); await p.waitForTimeout(700);
      const c = await p.evaluate(() => { const card = id => document.querySelector(`[data-inv="${id}"]`); const im = id => { const i = card(id) && card(id).querySelector('img'); return i ? [i.getAttribute('src').split('/').pop(), i.naturalWidth, Math.round(i.getBoundingClientRect().width)] : null; };
        return { frost: im('tm:frost_pinch'), water: im('tm:water_jar'), chip: im('tm:insert'), nuts: im('tm:piece_q'), chipHasPicClass: card('tm:insert').classList.contains('pic'), clip: [...document.querySelectorAll('#stageview .invs')].filter(e => e.scrollHeight > e.clientHeight + 2).length, small: [...document.querySelectorAll('#stageview .invcard, #toy .btn')].filter(b => b.getBoundingClientRect().height < 44).length, per: document.querySelectorAll('#stageview .invcard').length }; });
      ok(c.frost && c.frost[0] === 'tamber_frost_pinch_160.webp' && c.frost[1] === 160 && c.water && c.water[1] === 160, `${nm}: a thing with a picture shows it on its card: ${JSON.stringify([c.frost, c.water])}`);
      ok(c.chip === null && c.nuts === null && !c.chipHasPicClass, `${nm}: a thing without a picture keeps the old card (no image, no empty box)`);
      ok(c.clip === 0 && c.small === 0 && c.per === (nm === 'phone' ? 4 : 6), `${nm}: nothing cut, 44 px, ${c.per} a page`);
      ok(req.some(r => /_160\.webp$/.test(r)) && !req.some(r => /_400\.webp$/.test(r)), `${nm}: opening fetches the card pictures only: ${req.join(', ')}`);
      await p.click('[data-inv="tm:water_jar"]'); await p.waitForTimeout(700);
      const big = await p.evaluate(() => { const i = document.querySelector('#stageview .invdet img.invbig'); return i ? [i.getAttribute('src').split('/').pop(), i.naturalWidth] : null; });
      ok(big && big[0] === 'tamber_water_jar_400.webp' && big[1] === 400, `${nm}: the large view shows the bigger picture: ${JSON.stringify(big)}`);
      if (out) await p.screenshot({ path: path.join(out, `150_3_pictures_${nm}.png`) });
      await p.click('[data-inv="tm:insert"]'); await p.waitForTimeout(300); ok(await p.evaluate(() => !document.querySelector('#stageview .invdet img') && !document.querySelector('#stageview .invdet.haspic')), `${nm}: the large view of a thing without a picture has no image`);
      await ctx.close(); }
    // every description: whole sentences, no totals, nothing about what a thing is for; pages; sizes at three screens
    for (const [w, h, nm] of [[1180, 745, 'side'], [820, 1180, 'up'], [390, 844, 'phone']]) { const [ctx, p] = await mk(w, h);
      const all = await p.evaluate(() => { S.inv = Object.keys(ITEMS); TS().pocket = Object.keys(TPOCKET); save(); drawBag(); readOk(true); invOpen(); return invAll().map(t => [t.name, t.look]); });
      if (nm === 'side') all.forEach(([name, look]) => { ok(/^[A-Z"].*[.!?"]$/.test(look) && look.split(/\s+/).length >= 3, `the description of ${name} is whole sentences: "${look}"`); ok(!/you need|you will need|use it (for|to)|total|altogether/i.test(look), `the description of ${name} gives nothing away: "${look}"`); });
      const v = await p.evaluate(() => { const per = document.querySelectorAll('#stageview .invcard').length, r = [...document.querySelectorAll('#stageview .invcard, #toy .btn, #invb')].map(b => b.getBoundingClientRect()).filter(r => r.width); return { per, clip: [...document.querySelectorAll('#stageview .invs')].filter(e => e.scrollHeight > e.clientHeight + 2).length, small: r.filter(r => r.height < 44).length, pages: !!document.querySelector('#toy [data-ipg]') }; });
      ok(v.per === (nm === 'phone' ? 4 : 6) && v.pages, `${nm}: ${v.per} things a page (6 on an iPad, 4 on a phone), with page buttons`); ok(v.clip === 0, `${nm}: no card's short description is cut (${v.clip} cut)`); ok(v.small === 0, `${nm}: every tap target is 44 px or more (${v.small} smaller)`);
      if (out) await p.screenshot({ path: path.join(out, `149_inventory_${nm}.png`) });
      await p.click('#stageview .invcard'); await p.waitForTimeout(150); if (out) await p.screenshot({ path: path.join(out, `149_inventory_thing_${nm}.png`) });
      await p.click('#toy [data-ipg="1"]'); await p.waitForTimeout(150); ok(await p.evaluate(() => widget.page === 1), `${nm}: Next turns the page`);
      await ctx.close(); }
  } catch (e) { bad.push('THROW ' + e.message); }
  await b.close();
  console.log(`${n} checks.`); bad.forEach(x => console.log('FAIL ' + x)); errs.slice(0, 5).forEach(e => console.log('page error: ' + e));
  console.log(bad.length || errs.length ? `RESULT: FAIL (${bad.length})` : 'RESULT: PASS'); process.exit(bad.length || errs.length ? 1 : 0);
})();
