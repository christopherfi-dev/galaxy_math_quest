// [140] Ossaline, slice 1, played as a child (the Ossaline builder, 10 December 2026). Run from the repo root:  node checks/ossaline_test.js [outdir]
//   A. "teacher ossaline" lands on the slope at three sizes; Ossaline's stage fills the picture; other worlds' stages are hidden; no page errors.
//   B. Every thing in every slice-1 screen answers look at, and Look around it -> under, behind, in (none empty); typed "look under bench".
//   C. The ways: walking by a tap; the Flats and the rim say "not yet"; the bench hides the strip until you look under it; take the strip.
//   D. Corvel's ask; the watch: eight fires played in the picture; a wrong patch gets its line and a second wrong one rings the rim; the turning is four.
//   E. The wheel: a wrong carving; Kettle lifted; P1 on several seeds: the old turning's answer gets its own line; a second miss brings the
//      trays example done together, then a fresh fire; the right carving solves it.
//   F. P2 for each kind of M (odd, even not every fourth, every fourth): a wrong yes/no rings fire M; a wrong reason gets its line; the pairs
//      example after a second miss; the right reason ends the slice; "even" goes in the word book.
//   G. Close and reopen: the same screen, bag and progress.
//   J. [142] Slice 2 on two seeds: the crossing (a step onto the next spout's stone, a green stone, the pointer after a second miss), Kettle's
//      throat, the far edge, the Rim Ledge's mist, Ivet's strips (short, long, right), g turnings as fires (5g, then the batches example
//      and a fresh g), the salt crust, the water skin, a pour at the wrong moment and the right one, Kettle pegged back, Grumble's next fire
//      (the four-turning's answer, the loaves example, a fresh K), a wrong reason, the right one, the keepsake card, "pattern" in the word book.
//   K. [140.1] The teacher's record (S.log): one row when each puzzle (P1 to P5) is done, with its try, its help and its numbers; never a
//      "started" row; the Mission report lists a puzzle started and not done (osReportOpen); an old save gets one row for each puzzle
//      already done, "done (before this record began)", once. (E, F and J check the rows their play writes.)
//   H. Every line Ossaline says fits the 107 px words box at 1180x745, 820x1180 and on a phone (390x844).
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2];
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SAID = new Set();      // [142] every line said in the slice-2 runs, measured in part H too
(async () => {
  const b = await chromium.launch();
  /* [147.4] a save is read by a second page only once a plain page (store_probe.html) sees it; a reopened page touches nothing in the store at start-up (the main thread, 12 December) */
  const PROBE = 'file://' + path.resolve(__dirname, 'store_probe.html');
  const storeSees = async (ctx, re) => { for (let k = 0; k < 25; k++) { const q = await ctx.newPage(); await q.goto(PROBE); const ok = await q.evaluate(src => { const r = new RegExp(src); return Object.keys(localStorage).some(x => /gmq-station-sketch/.test(x) && r.test(localStorage.getItem(x) || '')); }, re); await q.close(); if (ok) return true; await sleep(200); } return false; };
  const open = async (w, h, ctx0, quiet) => { const ctx = ctx0 || await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, reducedMotion: 'reduce' }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND/.test(m.text())) errs.push(m.text()); });
    if (quiet) await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); else await p.addInitScript(() => { const __set = (k, v) => { try { if (localStorage.getItem(k) !== String(v)) localStorage.setItem(k, v); } catch (e) {} };      /* [147.4] a switch is written only when its value differs, so a reloaded or reopened page writes nothing at start-up unless the game changed a switch (the main thread, 12 December: a start-up write could leave that page an empty store) */  window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => __set(k, 'off')); } catch (e) {} });
    await p.goto(FILE); await sleep(700); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1500 }); } catch (e) {} return { ctx, p, errs }; };
  const T = p => ({
    read: () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }),
    last: () => p.evaluate(() => lines.slice(-1)[0].text || ''),
    btns: () => p.evaluate(() => [...document.querySelectorAll('#toy button')].map(e => e.textContent)),
    press: async label => { const ok = await p.evaluate(l => { const e = [...document.querySelectorAll('#toy button')].find(x => x.textContent === l); if (e) e.click(); return !!e; }, label); await sleep(120); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); return ok; },
    k: key => p.evaluate(k => { const e = document.querySelector(`#ossjob [data-k="${k}"]`); if (!e) return false; e.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }, key),
    place: r => p.evaluate(r => { closeToy(); osJobClose(); const R = OSS.api.ROOMS[r]; OSS.api.place(r, R.start.x, R.start.y); OSP().room = r; save(); }, r),
    idle: async () => { for (let i = 0; i < 100; i++) { await sleep(100); if (await p.evaluate(() => OSS.api && !OSS.api.walking && !OSS.api.busy && !(OSS.job && OSS.job.busy))) break; } await sleep(150); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); },
    shot: async name => { if (OUT) await p.screenshot({ path: path.join(OUT, name + '.png') }); } });
  const go = async (p, seed) => { await p.evaluate(sd => { skipIntro(); if (sd) { S.oss = null; OSP().seed = sd; } goOssaline(); }, seed || 0); await sleep(1500); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); };

  const ONLY = process.env.OS_ONLY || '';
  // ---------- A. landing at three sizes ----------
  if (!ONLY || ONLY.includes('A'))
  for (const [w, h, nm] of [[1180, 745, 'ipad_wide'], [820, 1180, 'ipad_tall'], [390, 844, 'phone']]) {
    const { ctx, p, errs } = await open(w, h); await go(p); const t = T(p);
    const st = await p.evaluate(() => { const v = $('tallyview'), r = v.getBoundingClientRect(), mine = [...v.querySelectorAll('.rm-wrap')].filter(e => getComputedStyle(e).display !== 'none').map(e => e.dataset.world);
      return { mode: S.mode, room: OSP().room, vis: !v.hidden, w: r.width, h: r.height, mine, place: $('place') ? $('place').textContent : '', ver: $('t_ver').textContent }; });
    want(`A ${nm}: Ossaline mode on the slope`, st.mode === 'ossaline' && st.room === 'os01', st);
    want(`A ${nm}: only Ossaline's stage shows`, st.mine.length >= 1 && st.mine.every(x => x === 'ossaline'), st.mine);
    want(`A ${nm}: the picture has a size`, st.w > 200 && st.h > 100, st);
    want(`A ${nm}: version 142`, /Sketch version 1(4[2-9]|[5-9]\d)/.test(st.ver), st.ver);
    want(`A ${nm}: the landing line`, /warm grey slope/.test(await t.last()));
    await t.shot('A_' + nm); want(`A ${nm}: no page errors`, errs.length === 0, errs); await ctx.close(); }

  // ---------- B, C. every thing's four looks; the ways; the strip ----------
  if (!ONLY || ONLY.includes('B')) { const { ctx, p, errs } = await open(1180, 745); await go(p); const t = T(p);
    const rooms = await p.evaluate(() => Object.keys(OSVIS));
    for (const r of rooms) { await t.place(r); await sleep(300);
      const ids = await p.evaluate(r => OSVIS[r].map(x => x[0]).filter(id => osPropOn(id)), r);
      for (const id of ids) { await p.evaluate(id => { closeToy(); osJobClose(); osSpot(id); }, id); await sleep(60); await t.read();
        const at = await t.last(), bs = await t.btns(); want(`B ${r}.${id}: look at answers`, at && at.length > 3, at); if (id !== 'ivet') want(`B ${r}.${id}: at most two buttons`, bs.length <= 2, bs);      /* Ivet's tap opens her job (P4), as Corvel's does */
        if (bs.indexOf('Look around it') < 0) { if (!/^(corvel|quenna|ivet)$/.test(id)) want(`B ${r}.${id}: Look around it`, false, bs); continue; }
        await t.press('Look around it');
        for (const L of ['Look under', 'Look behind', 'Look in']) { const ok = await t.press(L); const said = await t.last(); want(`B ${r}.${id}: ${L}`, ok && said && said.length > 3 && said !== 'Where do you look?', [ok, said]); } } }
    await t.place('os04'); await p.evaluate(() => { closeToy(); osAct('look under bench', x => x && say(x)); }); await t.read();
    want('C typed look under bench finds the strip', /strip of cloth/.test(await t.last()), await t.last());
    await p.evaluate(() => { closeToy(); osSpot('strip'); }); await t.press('Take the strip'); want('C the strip is in the Bag', await p.evaluate(() => osHas('strip')));
    await p.evaluate(() => { closeToy(); osSpot('bench'); }); await t.press('Look around it'); await t.press('Look under'); want('C under the bench, now empty', /ground now/.test(await t.last()), await t.last());
    await t.place('os07'); await p.evaluate(() => { closeToy(); osSpot('toOS08'); }); want('C the Flats are not yet, before the turning is known', /stay off the Flats/.test(await t.last()), await t.last());
    await p.evaluate(() => { OSP().p2.solved = true; save(); closeToy(); osSpot('toOS08'); }); want('C then the Flats need boots first', /boots/i.test(await t.last()), await t.last()); await p.evaluate(() => { OSP().p2.solved = false; save(); });
    await t.place('os02'); await p.evaluate(() => { closeToy(); osSpot('toOS11'); }); want('C the rim is not yet', /rim/.test(await t.last()), await t.last());
    await p.evaluate(() => { closeToy(); const s = OSS.api.ROOMS.os02.spots.find(q => q.id === 'toOS04'), b = s.box; OSS.api.tapAt((b[0] + b[2]) / 2, (b[1] + b[3]) / 2); }); await sleep(400); await t.idle(); await sleep(600); await t.idle();
    want('C a tap on the lane walks to the Bakehouse yard', await p.evaluate(() => OSP().room) === 'os04', await p.evaluate(() => OSP().room));
    await t.place('os06'); await p.evaluate(() => { closeToy(); osSpot('boots'); }); await t.press('Take the boots'); want('C boots taken', await p.evaluate(() => osHas('boots')));
    await t.place('os07'); await p.evaluate(() => { closeToy(); osSpot('toOS08'); }); want('C with boots, the Flats are still "not yet" in slice 1', /stay off the Flats/.test(await t.last()), await t.last());
    want('B C no page errors', errs.length === 0, errs); await ctx.close(); }

  // ---------- D, E. the watch, the wheel and P1, on several seeds ----------
  if (!ONLY || ONLY.includes('D')) for (const seed of [11, 4242, 777]) { const { ctx, p, errs } = await open(1180, 745); await go(p, seed); const t = T(p);
    await t.place('os06'); await p.evaluate(() => { closeToy(); osCorvel(); }); for (let i = 0; i < 5; i++) { const bs = await t.btns(); if (bs.indexOf('Go on') >= 0) await t.press('Go on'); else break; }
    want(`D ${seed}: Corvel's ask`, await t.press('Take the strip and patches') && await p.evaluate(() => !!OSP().f.asked));
    await t.place('os07'); await p.evaluate(() => { closeToy(); osSpot('spouts'); }); await t.press('Watch the spouts');
    want(`D ${seed}: the watch fills the picture`, await p.evaluate(() => !$('ossjob').hidden && OSS.job && OSS.job.kind === 'watch'));
    if (seed === 11) await t.shot('D_watch');
    const order = ['grumble', 'featherfall', 'copperthroat', 'yawn'], COL = { grumble: 'grey', featherfall: 'white', copperthroat: 'orange', yawn: 'yellow' };
    for (let i = 0; i < 8; i++) { await t.press('Wait for the next spout'); await sleep(1400); await t.idle();
      if (i === 0) { const mid = await p.evaluate(() => OSS.job && OSS.job.fire); want(`D ${seed}: the first fire is Grumble`, mid === 'grumble', mid);
        await t.press('green'); want(`D ${seed}: a wrong patch: its line`, /Little Kettle's colour\. Listen again/.test(await t.last()), await t.last());
        await t.press('white'); want(`D ${seed}: a second wrong patch rings the rim`, /ringed in the picture/.test(await t.last()) && await p.evaluate(() => /f0b13a/.test(document.querySelector('#ossjob .osj-svg').innerHTML)), await t.last()); }
      if (i === 2 && seed === 11) await t.shot('D_fire3');
      await t.press(COL[order[i % 4]]); }
    want(`D ${seed}: eight patches, the turning is four`, await p.evaluate(() => OSP().p1.done && OSP().p1.laid.join() === 'grumble,featherfall,copperthroat,yawn,grumble,featherfall,copperthroat,yawn'), await p.evaluate(() => OSP().p1.laid));
    want(`D ${seed}: Corvel says four`, /Four\./.test(await t.last()), await t.last());
    await t.press('Back to the hall');
    await t.place('os06'); await p.evaluate(() => { closeToy(); osSpot('wheel'); }); await t.press('Go to the wheel');
    want(`E ${seed}: the wheel fills the picture`, await p.evaluate(() => OSS.job && OSS.job.kind === 'wheel' && !$('ossjob').hidden));
    await t.k('c_yawn'); want(`E ${seed}: a wrong carving`, /Yawn's carving\. Which spout didn't fire/.test(await t.last()), await t.last());
    await t.k('c_kettle'); await sleep(1100); await t.read(); want(`E ${seed}: Kettle lifted`, await p.evaluate(() => OSP().p1.wheel));
    const q = await p.evaluate(() => { const N = osNum(OSP()).N; return { N, four: osAt(OS_FOUR, N), five: osAt(OS_FIVE, N) }; });
    want(`E ${seed}: the question names fire N`, (await t.last()).indexOf('fire number ' + q.N + '?') >= 0 && /Call that fire number 1\./.test(await t.last()), await t.last());
    if (seed === 11) await t.shot('E_wheel');
    const other = ['grumble', 'featherfall', 'copperthroat', 'yawn'].find(x => x !== q.four && x !== q.five);
    if (q.five !== 'kettle') { await t.k('c_' + q.five); want(`E ${seed}: the old turning's answer, its own line`, /old turning, with Kettle in it/.test(await t.last()), await t.last()); }
    else { await t.k('c_' + other); want(`E ${seed}: another wrong answer: lay it out`, /Lay your strip out round by round/.test(await t.last()), await t.last()); }
    await t.k('c_' + other); want(`E ${seed}: second miss brings the example`, /smaller one together/.test(await t.last()), await t.last()); await t.press('Go on');
    want(`E ${seed}: the trays example fills the picture`, await p.evaluate(() => OSS.job && OSS.job.kind === 'trays'));
    await t.press('Go on'); await t.press('blue'); want(`E ${seed}: in the example, a wrong colour gets a hint`, /starts the turn again/.test(await t.last()), await t.last()); await t.press('red');
    want(`E ${seed}: the example ends, a fresh fire`, /new fire/.test(await t.last()), await t.last()); await t.press('Back to the wheel');
    const q2 = await p.evaluate(() => { const N = osNum(OSP()).N; return { N, four: osAt(OS_FOUR, N) }; });
    want(`E ${seed}: a fresh N after the example`, q2.N !== q.N, [q.N, q2.N]);
    const open1 = await p.evaluate(() => osReportOpen().find(r => r.what === 'Ossaline: the new turning'));
    want(`E ${seed}: [140.1] the report lists P1 started, not done, with its misses and help (and no maths named)`, !!open1 && open1.result === 'started, not done yet; 2 misses, help shown once' && open1.skill === 'Shown when it is done', open1);
    want(`E ${seed}: [140.1] nothing in S.log before P1 is done`, await p.evaluate(() => !S.log.some(l => /^Ossaline/.test(l.what))));
    await t.k('c_' + q2.four); want(`E ${seed}: the right carving solves P1`, await p.evaluate(() => OSP().p1.solved), await t.last());
    const row1 = await p.evaluate(() => S.log.filter(l => l.what === 'Ossaline: the new turning'));
    want(`E ${seed}: [140.1] one S.log row for P1: try 3, help once, fire N and its spout`, row1.length === 1 && row1[0].result === `done on try 3, help shown once; fire ${q2.N}: ${await p.evaluate(k => OS_SP[k].name, q2.four)}` && row1[0].tries === 3 && row1[0].need === 1 && /3\.OA\.9/.test(row1[0].skill), row1);
    want(`E ${seed}: [140.1] P1 no longer listed as open`, await p.evaluate(() => !osReportOpen().some(r => r.what === 'Ossaline: the new turning')));
    want(`D E ${seed}: no page errors`, errs.length === 0, errs); await ctx.close(); }

  // ---------- F. P2 for each kind ----------
  const kinds = {}; if (!ONLY || ONLY.includes('F')) { const { ctx, p } = await open(800, 600); await go(p); for (let sd = 1; sd < 400 && Object.keys(kinds).length < 3; sd++) { const k = await p.evaluate(sd => { S.oss = null; OSP().seed = sd; return osNum(OSP()).kind; }, sd); if (!kinds[k]) kinds[k] = sd; } await ctx.close(); }
  if (!ONLY || ONLY.includes('F')) want('F all three kinds of M are reachable', Object.keys(kinds).length === 3, kinds);
  if (!ONLY || ONLY.includes('F')) for (const [kind, seed] of Object.entries(kinds)) { const { ctx, p, errs } = await open(1180, 745); await go(p, seed); const t = T(p);
    await p.evaluate(() => { const q = OSP(); q.f.asked = true; q.p1.done = true; q.p1.wheel = true; q.p1.solved = true; q.p1.laid = ['grumble', 'featherfall', 'copperthroat', 'yawn', 'grumble', 'featherfall', 'copperthroat', 'yawn']; save(); });
    await t.place('os05'); await p.evaluate(() => { closeToy(); osSpot('quenna'); }); await t.read();
    const M = await p.evaluate(() => osNum(OSP()).M); want(`F ${kind}: the question names fire M`, (await t.last()).indexOf('fire ' + M) >= 0, await t.last());
    if (kind === 'odd') await t.shot('F_yawn');
    const right = kind === 'four'; await t.press(right ? 'No' : 'Yes');
    want(`F ${kind}: a wrong yes/no rings fire M`, /Lay your strip out to fire/.test(await t.last()) && await p.evaluate(() => /f0b13a/.test(document.querySelector('#ossjob .osj-svg').innerHTML)), await t.last());
    await t.press(right ? 'No' : 'Yes'); want(`F ${kind}: second miss brings the pairs example`, /smaller one together/.test(await t.last()), await t.last()); await t.press('Go on');
    await t.press('Go on'); await t.press('Yes'); want(`F ${kind}: in the example, a wrong answer counts on`, /Count on/.test(await t.last()), await t.last()); await t.press('No'); await t.press('Back to Yawn');
    const M2 = await p.evaluate(() => osNum(OSP()).M); want(`F ${kind}: a fresh M of the same kind`, M2 !== M || kind === 'four', [M, M2]);
    await t.press(right ? 'Yes' : 'No');
    const whys = (await t.btns()).filter(x => x !== 'Leave it'); want(`F ${kind}: three reasons offered`, whys.length === 3, whys);
    const wrongWhy = await p.evaluate(k => Object.keys(OS_WHY).filter(z => z !== k).map(z => OS_WHY[z])[0], kind); await t.press(wrongWhy);
    want(`F ${kind}: a wrong reason gets its line`, /true of some numbers/.test(await t.last()), await t.last());
    await t.press(await p.evaluate(k => OS_WHY[k], kind)); await t.press('Go on'); await t.press('Go on');
    want(`F ${kind}: the slice ends`, await p.evaluate(() => lines.some(l => /take the turning across/.test(l.text || ''))), await t.last());
    want(`F ${kind}: "even" in the word book`, await p.evaluate(() => !!(S.words && S.words.even)));
    const row2 = await p.evaluate(() => S.log.filter(l => l.what === 'Ossaline: Yawn\'s fires'));
    want(`F ${kind}: [140.1] one S.log row for P2: try 4 (two wrong yes/no, one wrong reason), help once, fire M and the answer`, row2.length === 1 && row2[0].result === `done on try 4, help shown once; fire ${M2}: ${kind === 'four' ? 'yes, Yawn fires' : 'no'}, and why`, row2);
    want(`F ${kind}: no page errors`, errs.length === 0, errs); await ctx.close(); }

  // ---------- G. close and reopen ----------
  if (!ONLY || ONLY.includes('G')) { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, reducedMotion: 'reduce' }); let o = await open(0, 0, ctx); await go(o.p, 99); const t = T(o.p);
    await t.place('os04'); await o.p.evaluate(() => { closeToy(); osSpot('strip'); }); await t.press('Take the strip'); await o.p.evaluate(() => { OSP().f.asked = true; OSP().p1.laid = ['grumble', 'featherfall']; OSP().p1.fire = 2; save(); });
    want('G the save is in the store before the game closes (seen from a second page)', await storeSees(ctx, '"laid":\\["grumble","featherfall"\\]')); await o.p.close(); o = await open(0, 0, ctx, true); await sleep(1500); await T(o.p).read();
    const st = await o.p.evaluate(() => ({ mode: S.mode, room: OSP().room, strip: osHas('strip'), laid: OSP().p1.laid.length, asked: OSP().f.asked, seed: OSP().seed, vis: !$('tallyview').hidden }));
    want('G reopen: the same world, screen, Bag and progress', st.mode === 'ossaline' && st.room === 'os04' && st.strip && st.laid === 2 && st.asked && st.seed === 99 && st.vis, st);
    want('G no page errors', o.errs.length === 0, o.errs); await ctx.close(); }

  // ---------- J. [142] slice 2 ----------
  if (!ONLY || ONLY.includes('J')) for (const seed of [11, 4242]) { const { ctx, p, errs } = await open(1180, 745); await go(p, seed); const t = T(p);
    const num = async v => { await p.evaluate(v => { const i = $('ans'); i.value = String(v); $('osok').click(); }, v); await sleep(150); await t.read(); };
    await p.evaluate(() => { const q = OSP(); Object.assign(q.f, { asked: true, p1done: true }); q.p1.done = q.p1.solved = q.p2.solved = true; q.p1.wheel = true; q.p1.laid = ['grumble', 'featherfall', 'copperthroat', 'yawn', 'grumble', 'featherfall', 'copperthroat', 'yawn']; q.bag.push('boots'); save(); });
    await t.place('os07'); await p.evaluate(() => { closeToy(); osSpot('toOS08'); }); want(`J ${seed}: the way onto the Flats offers the crossing`, await t.press('Cross the Flats'));
    want(`J ${seed}: the crossing fills the picture`, await p.evaluate(() => OSS.job && OSS.job.kind === 'cross' && !$('ossjob').hidden));
    if (seed === 11) await t.shot('J_cross');
    let st = await p.evaluate(() => ({ last: OSP().p3.last, cands: OSS.job.cands, next: osNext4(OSP().p3.last), first: osAt(OS_FOUR, osNum(OSP()).start) }));
    want(`J ${seed}: the first "just fired" is the child's own start`, st.last === st.first, st);
    await t.k('s_' + st.next); want(`J ${seed}: the next spout's stone: step back`, /is next\. Step back!/.test(await t.last()), await t.last());
    await t.k('s_kettle'); want(`J ${seed}: a green stone, and the pointer after a second miss`, /cold and cracked/.test(await t.last()) && /What fired last/.test(await t.last()), await t.last());
    for (let i = 0; i < 3; i++) { st = await p.evaluate(() => ({ cands: OSS.job.cands, next: osNext4(OSP().p3.last) })); const ok = st.cands.find(c => c !== st.next && c !== 'kettle'); await t.k('s_' + ok); await sleep(900); await t.read(); }
    await sleep(600); want(`J ${seed}: across to the middle of the Flats`, await p.evaluate(() => OSP().room === 'os08' && OSP().f.cross1), await p.evaluate(() => OSP().room));
    await p.evaluate(() => { closeToy(); osSpot('kettle_rim'); }); await t.press('Look in'); want(`J ${seed}: Kettle's throat: the white plug`, /something white sits in its throat/.test(await t.last()), await t.last());
    await p.evaluate(() => { closeToy(); osSpot('lostboot'); }); await t.press('Take the boot'); want(`J ${seed}: the lost boot taken`, await p.evaluate(() => osHas('lostboot')));
    await p.evaluate(() => { closeToy(); osSpot('toOS09'); }); await t.press('Cross on');
    for (let i = 0; i < 3; i++) { st = await p.evaluate(() => ({ cands: OSS.job.cands, next: osNext4(OSP().p3.last) })); const ok = st.cands.find(c => c !== st.next && c !== 'kettle'); await t.k('s_' + ok); await sleep(900); await t.read(); }
    await sleep(600); want(`J ${seed}: on to the far edge`, await p.evaluate(() => OSP().room === 'os09'), await p.evaluate(() => OSP().room));
    await t.place('os10'); await p.evaluate(() => { closeToy(); osSpot('pirro'); }); want(`J ${seed}: Pirro gets his boot back`, /My boot!/.test(await t.last()), await t.last());
    await p.evaluate(() => { closeToy(); osSpot('ivet'); }); await t.read(); want(`J ${seed}: Ivet doubts the strip`, /same fires/.test(await t.last()), await t.last());
    if (seed === 11) await t.shot('J_strips');
    for (let i = 0; i < 4; i++) await t.press('Lay a round of yours'); await t.press('Done'); want(`J ${seed}: four rounds: shorter`, /shorter than Ivet/.test(await t.last()), await t.last());
    await t.press('Lay a round of yours'); await t.press('Lay a round of yours'); await t.press('Done'); want(`J ${seed}: six rounds: longer`, /longer than Ivet/.test(await t.last()), await t.last());
    await t.press('Take one back'); await t.press('Done'); want(`J ${seed}: five rounds: twenty and twenty`, /Twenty\. And twenty/.test(await t.last()), await t.last());
    await t.press('Listen'); const g = await p.evaluate(() => osNum(OSP()).g); want(`J ${seed}: the horn's question names g`, (await t.last()).indexOf(g + ' turnings of four') >= 0, await t.last());
    if (seed === 11) await t.shot('J_count');
    await num(5 * g); want(`J ${seed}: 5g gets "turnings of five"`, /turnings of five/.test(await t.last()), await t.last());
    await num(20); want(`J ${seed}: a second miss brings the batches example`, /smaller one together/.test(await t.last()), await t.last()); await t.press('Go on');
    await t.press('Go on'); await t.press('10'); want(`J ${seed}: in the example, a nudge`, /Nine, and one more/.test(await t.last()), await t.last()); await t.press('12'); await t.press('Back to Ivet'); await sleep(200); await t.read();
    const g2 = await p.evaluate(() => osNum(OSP()).g); want(`J ${seed}: a fresh g`, g2 !== g, [g, g2]);
    await num(4 * g2); want(`J ${seed}: 4g: same fires`, await p.evaluate(() => OSP().p4.done), await t.last()); await t.press('Go on'); await t.read();
    want(`J ${seed}: Ivet tells of the salt crust`, await p.evaluate(() => lines.some(l => /Salt crust/.test(l.text || ''))), await t.last());
    await p.evaluate(() => { closeToy(); osSpot('barrel'); }); await t.press('Fill the water skin'); want(`J ${seed}: the skin is full`, await p.evaluate(() => osHas('skin_full')));
    await t.place('os08'); await p.evaluate(() => { closeToy(); osSpot('kettle_rim'); }); await t.press('Pour into Kettle');
    if (seed === 11) await t.shot('J_pour');
    await t.press('Pour now'); want(`J ${seed}: pouring at the wrong moment`, /just sits on the salt/.test(await t.last()), await t.last());
    for (let i = 0; i < 6; i++) { if (await p.evaluate(() => OSP().p5.last) === 'featherfall') break; await t.press('Wait for the next spout'); await sleep(800); await t.read(); }
    await t.press('Pour now'); await sleep(700); await t.read(); want(`J ${seed}: Kettle fires again`, await p.evaluate(() => OSP().f.kettleBack) && /turning is five again/.test(await t.last()), await t.last());
    await t.press('Go to the wheel'); await t.place('os06'); await p.evaluate(() => { closeToy(); osCorvel(); }); await t.k('back_kettle'); await sleep(900); await t.read();
    const K = await p.evaluate(() => osNum(OSP()).K); want(`J ${seed}: the question names K`, (await t.last()).indexOf('was number ' + K + '.') >= 0 && /that was fire number 1\./.test(await t.last()), await t.last());
    if (seed === 11) await t.shot('J_grumble');
    const r5 = await p.evaluate(K => ({ right: osGrumbleNext(K, 5), four: osGrumbleNext(K, 4) }), K);
    if (r5.four !== r5.right) { await num(r5.four); want(`J ${seed}: the four-turning's answer, its line`, /turning of four/.test(await t.last()), await t.last()); } else { await num(K + 1); want(`J ${seed}: K+1, its line`, /very next fire/.test(await t.last()), await t.last()); }
    await num(K + 1 === r5.right ? K + 2 : K + 1); want(`J ${seed}: a second miss brings the loaves example`, /smaller one together/.test(await t.last()), await t.last()); await t.press('Go on'); await t.press('Go on'); await t.press('16'); await t.press('Back to the wheel'); await sleep(200); await t.read();
    const K2 = await p.evaluate(() => osNum(OSP()).K); want(`J ${seed}: a fresh K`, K2 !== K, [K, K2]);
    await num(await p.evaluate(K => osGrumbleNext(K, 5), K2)); await t.press('Grumble fires on every odd number.'); want(`J ${seed}: a wrong reason`, /true of some numbers/.test(await t.last()), await t.last());
    await t.press(await p.evaluate(() => OS_WHY5[0])); await t.press('Go on'); await t.press('Go on'); await t.press('Go on');
    want(`J ${seed}: the keepsake card`, await p.evaluate(() => (S.cards || []).some(c => c && c.id === 'OS-TURNING')));
    want(`J ${seed}: "pattern" in the word book, said just after`, await p.evaluate(() => !!(S.words && S.words.pattern)) && await p.evaluate(() => lines.some(l => /A pattern, and it holds/.test(l.text || ''))));
    want(`J ${seed}: the gatherers home, golden bread`, await p.evaluate(() => OSP().f.home && lines.some(l => /Golden!/.test(l.text || ''))));
    const rowsJ = await p.evaluate(() => S.log.filter(l => /^Ossaline/.test(l.what)).map(l => [l.what, l.result, l.tries]));
    const gK = await p.evaluate(() => { const q = osNum(OSP()); return { g: q.g, K: q.K, st: q.start, nx: osGrumbleNext(q.K, 5) }; });
    want(`J ${seed}: [140.1] three S.log rows, P3, P4 and P5, once each (P1 and P2 were set up, not played)`, rowsJ.length === 3 && rowsJ.map(r => r[0]).join('|') === 'Ossaline: across the Flats|Ossaline: the gatherers\' strip|Ossaline: Little Kettle', rowsJ);
    want(`J ${seed}: [140.1] P3: try 3, Corvel's pointer counted as help, the child's start`, rowsJ[0] && rowsJ[0][1] === `done on try 3, help shown once; three fires crossed, from fire ${gK.st}`, rowsJ[0]);
    want(`J ${seed}: [140.1] P4: try 5, help once, g turnings and 4g fires`, rowsJ[1] && rowsJ[1][1] === `done on try 5, help shown once; ${gK.g} turnings of four: ${4 * gK.g} fires`, rowsJ[1]);
    want(`J ${seed}: [140.1] P5: try 5, help once, K and Grumble's next fire`, rowsJ[2] && rowsJ[2][1] === `done on try 5, help shown once; last fire ${gK.K}: Grumble next on ${gK.nx}, and why`, rowsJ[2]);
    want(`J ${seed}: [140.1] nothing open in the report once all is done`, await p.evaluate(() => osReportOpen().length === 0), await p.evaluate(() => osReportOpen()));
    await t.place('os11'); await p.evaluate(() => { OSP().f.ledgeSeen = false; save(); osArrive('os11'); closeToy(); osSpot('toOS12'); }); want(`J ${seed}: the Rim Ledge: Grumble's mist`, await t.press('Wait for it to clear'));
    want(`J ${seed}: the mist clears`, /path is clear/.test(await t.last()) && await p.evaluate(() => !OSP().f.ledgeMist), await t.last());
    (await p.evaluate(() => lines.map(l => l.text || ''))).forEach(x => { if (x.length >= 20) SAID.add(x); });
    want(`J ${seed}: no page errors`, errs.length === 0, errs); await ctx.close(); }

  // ---------- K. [140.1] the teacher's record: an old save, the open rows, the Mission report ----------
  if (!ONLY || ONLY.includes('K')) { const { ctx, p, errs } = await open(1180, 745); await go(p, 77); const t = T(p);
    const k1 = await p.evaluate(() => { const o = JSON.parse(JSON.stringify(OSP())); delete o.rec; Object.assign(o.f, { asked: true, p1done: true, cross1: true, cross2: true, kettleBack: true, home: true });
      o.p1.done = o.p1.solved = o.p1.wheel = true; o.p2.solved = true; o.p4.done = true; o.p5.done = true; S.oss = o; S.log = S.log.filter(l => !/^Ossaline/.test(l.what)); OSP(); OSP(); save();
      return S.log.filter(l => /^Ossaline/.test(l.what)).map(l => [l.what, l.result, l.tries, l.need]); });
    want('K an old save with all five done: five rows, once each, "done (before this record began)"', k1.length === 5 && k1.every(r => r[1] === 'done (before this record began)' && r[2] === 1 && r[3] === 1) && new Set(k1.map(r => r[0])).size === 5, k1);
    await p.reload(); await sleep(1500); await t.read();
    want('K after a reload: still five rows, none twice', await p.evaluate(() => S.log.filter(l => /^Ossaline/.test(l.what)).length) === 5);
    const k2 = await p.evaluate(() => { const o = JSON.parse(JSON.stringify(OSP())); delete o.rec; o.p1.solved = true; o.p2.solved = false; o.f.cross1 = false; o.p4.done = false; o.p5.done = false; S.oss = o; S.log = S.log.filter(l => !/^Ossaline/.test(l.what)); OSP(); return S.log.filter(l => /^Ossaline/.test(l.what)).map(l => l.what); });
    want('K an old save with P1 done only: one row, P1', k2.length === 1 && k2[0] === 'Ossaline: the new turning', k2);
    await t.place('os05'); await p.evaluate(() => { closeToy(); OSP().f.asked = true; OSP().p1.done = OSP().p1.wheel = true; osSpot('quenna'); }); await t.read(); await t.press('Yes'); await t.press('No');
    const k3 = await p.evaluate(() => ({ open: osReportOpen(), log: S.log.filter(l => /^Ossaline/.test(l.what)).length, rec: OSP().rec.p2 }));
    want('K P2 started with misses: the report lists it, S.log does not', k3.log === 1 && k3.open.length === 1 && k3.open[0].what === 'Ossaline: Yawn\'s fires' && /^started, not done yet; [12] miss/.test(k3.open[0].result) && !!k3.rec.start, k3);
    const k4 = await p.evaluate(() => { closeToy(); osJobClose(); showEnding(); const tx = $('report').textContent; $('report').hidden = true; return /Ossaline: the new turning/.test(tx) && /Ossaline: Yawn's fires/.test(tx) && /started, not done yet/.test(tx); });
    want('K the Mission report shows the done row and the open one', k4);
    want('K no quest: true on any Ossaline row yet (the battle rule is about to change)', await p.evaluate(() => !S.log.some(l => /^Ossaline/.test(l.what) && l.quest)));
    want('K no page errors', errs.length === 0, errs); await ctx.close(); }

  // ---------- H. every line fits the words box ----------
  if (!ONLY || ONLY.includes('H')) for (const [w, h] of [[1180, 745], [820, 1180], [390, 844]]) { const { ctx, p } = await open(w, h); await go(p);
    const r = await p.evaluate(said => { const L = said.slice(), add = x => { if (typeof x === 'string') L.push(x); };
      Object.values(OSW).forEach(v => typeof v === 'string' ? add(v) : typeof v === 'function' ? ['grumble', 'yawn', 'copperthroat'].forEach(k => { try { add(v(k)); } catch (e) {} try { add(v(23)); } catch (e) {} }) : Object.values(v).forEach(add));
      Object.values(OSVIS).forEach(a => a.forEach(t => [2, 3, 4, 5].forEach(i => add(t[i])))); Object.values(OS_WHY).forEach(add); Object.values(OS_RIGHT2).forEach(add);
      ['grumble', 'featherfall', 'copperthroat', 'yawn', 'kettle'].forEach(k => { add(`That's ${OS_SP[k].name}'s colour. Listen again: whose gurgle was that?`); add(`That's ${OS_SP[k].name}'s colour. The rim that fired is ringed in the picture: look at the stones that run to it.`); });
      add('Quenna slides trays into the oven, always in turn: red, blue, white. "Tray 1 red, tray 2 blue, tray 3 white."'); add('"Together: tray 4 is red again. Tray 5 is blue." Now you finish: what colour is tray 7?');
      add('"Together: the 3rd is plain, the 4th is grey. Every second one." Now you: is the 7th stone grey?'); add('"Plain," Corvel says. "Grey ones are every second: 2, 4, 6. Never 7." Back to Yawn, with a new fire.');
      add(OSW.wrongYes(23) + ' It is ringed on your strip.');
      try { while (READ.open) readOk(true); } catch (e) {} READ.on = false; closeToy(); const lg = $('log'), box = lg.parentNode.clientHeight, out = [];
      L.forEach(x => { say(x); const nw = lg.querySelector('.new'); if (nw && nw.offsetHeight > box + 1) out.push([Math.round(nw.offsetHeight), box, x]); }); return { n: L.length, box, out }; }, [...SAID]);
    want(`H ${w}x${h}: all ${r.n} lines fit the ${r.box}px words box`, r.out.length === 0, r.out.slice(0, 4)); await ctx.close(); }

  await b.close(); console.log(`${n} checks, ${bad.length} failed`); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0); })();
