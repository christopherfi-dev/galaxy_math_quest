// 153: a painted room is never black, and never shows a broken picture (the main thread, 13 December: an outside play run saw Tamber's
// rooms come up black, with broken-image icons, after a slow or dropped download).
// For Tamber, Chronosia, Tally Station and Ossaline, in two ways:
//   BLOCKED: every picture from rooms/img is refused. Then: the room is not black (its own soft colours), its name shows, no broken-image icon,
//            and walking through a way out still works, into a room that is not black either. Then the pictures are let through: the painting
//            comes, the name goes, and still no broken icon.
//   SLOW:    every picture from rooms/img comes 3 s late. The room shows its colours and name at once, and its painting when it arrives.
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/picture_fallback_test.js [picture folder]
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2];
const bad = []; let n = 0; const want = (l, ok, x) => { n++; console.log((ok ? 'ok   ' : 'FAIL ') + l + (!ok && x !== undefined ? ': ' + JSON.stringify(x).slice(0, 300) : '')); if (!ok) bad.push(l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const WORLDS = [['Tamber', 'goTamber()', 'TM().room'], ['Chronosia', 'goChronosia()', 'CPS().room'], ['Tally Station', 'S.storyTold = true; goStardust()', 'TS().room'], ['Ossaline', 'goOssaline()', 'OSP().room']];
const IMGRE = /rooms\/img\//;
(async () => { const b = await chromium.launch(); if (OUT) fs.mkdirSync(OUT, { recursive: true });
  // what the child sees in the room they are in
  const look = (p, roomExpr) => p.evaluate(re => { const id = (new Function('return ' + re))(), el = [...document.querySelectorAll('#tallyview .room')].find(e => e.dataset.room === id && e.offsetParent !== null && getComputedStyle(e).display !== 'none');
    const nm = el && el.querySelector('.rm-phname'), bg = el && el.querySelector('.bg'), shown = e => { const c = getComputedStyle(e); return e.offsetParent !== null && c.visibility !== 'hidden' && c.display !== 'none' && +c.opacity > 0; };
    const broken = [...document.querySelectorAll('#tallyview img')].filter(i => i.getAttribute('src') && i.complete && !i.naturalWidth && shown(i)).map(i => (i.getAttribute('src') || '').split('/').pop());
    return { id, el: !!el, grad: el ? /gradient/.test(getComputedStyle(el).backgroundImage) : false, name: nm && shown(nm) ? nm.textContent : '', painted: !!(bg && bg.complete && bg.naturalWidth), broken }; }, roomExpr);
  // the stage's middle, from a screenshot: not black
  const bright = async p => { const v = await p.$('#tallyview'); if (!v) return 0; const buf = await v.screenshot(); const img = await p.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = 40; c.height = 24; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 40, 24); const d = x.getImageData(0, 0, 40, 24).data; let s = 0; for (let k = 0; k < d.length; k += 4) s += (d[k] + d[k + 1] + d[k + 2]) / 3; return s / (d.length / 4); }, buf.toString('base64')); return Math.round(img); };
  // tap a way out of the room in the picture, as a child does; try each until the room changes
  const walkOut = async (p, roomExpr) => { const from = await p.evaluate(re => (new Function('return ' + re))(), roomExpr);
    const ways = await p.evaluate(([re, id]) => { const A = [TALLY.api, CPAINT.api, TAM.api, ORR.api, OSS.api].find(a => a && a.ROOMS && a.ROOMS[id] && a.roomEls && a.roomEls[id] && a.roomEls[id].offsetParent !== null); if (!A) return [];
      const w = A.roomEls[id].closest('.rm-wrap').getBoundingClientRect(), sc = A.scale; return A.ROOMS[id].spots.filter(s => s.exit && s.box).map(s => [w.left + (s.box[0] + s.box[2]) / 2 * sc, w.top + (s.box[1] + s.box[3]) / 2 * sc, s.exit.to]); }, [roomExpr, from]);
    for (const [x, y, to] of ways) { await p.evaluate(() => { try { closeToy(); } catch (e) {} try { while (READ.open) readOk(true); } catch (e) {} }); await p.mouse.click(x, y);
      for (let k = 0; k < 40; k++) { await sleep(200); const now = await p.evaluate(re => (new Function('return ' + re))(), roomExpr); if (now !== from) return { from, to: now }; } }
    return { from, to: from, ways: ways.length }; };
  for (const [world, enter, roomExpr] of WORLDS) {
    // ---------- BLOCKED, then let through
    { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      let block = true; await ctx.route(IMGRE, r => block ? r.abort() : r.continue());
      await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; });
      await p.goto(FILE); await sleep(700); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1500 }); } catch (e) {}
      await p.evaluate(e => { skipIntro(); (new Function(e))(); }, enter); await sleep(3000); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} try { while (SAYQ.length) sayNextPart(); } catch (e) {} });
      let v = await look(p, roomExpr), br = await bright(p);
      want(`${world}, pictures refused: the room (${v.id}) has its own soft colours, not black (brightness ${br})`, v.el && v.grad && br > 30, { v, br });
      want(`${world}, pictures refused: the room's name shows ("${v.name}")`, v.name.length > 1, v);
      want(`${world}, pictures refused: no broken-image icon`, !v.broken.length, v.broken.slice(0, 5));
      if (OUT) await p.screenshot({ path: path.join(OUT, `fallback_${world.split(' ')[0].toLowerCase()}_refused.png`) });
      const w = await walkOut(p, roomExpr); want(`${world}, pictures refused: walking through a way out works (${w.from} to ${w.to})`, w.to !== w.from, w);
      v = await look(p, roomExpr); br = await bright(p);
      want(`${world}, pictures refused: the next room (${v.id}) is not black either, with its name and no broken icon`, v.grad && br > 30 && v.name.length > 1 && !v.broken.length, { v, br });
      block = false; let k = 0; for (; k < 40; k++) { await sleep(500); v = await look(p, roomExpr); if (v.painted) break; }
      want(`${world}, pictures let through: the painting comes (after ${(k + 1) / 2} s), the name goes`, v.painted && !v.name, v);
      await sleep(1500); v = await look(p, roomExpr); want(`${world}, pictures let through: no broken-image icon anywhere`, !v.broken.length, v.broken.slice(0, 5));
      if (OUT) await p.screenshot({ path: path.join(OUT, `fallback_${world.split(' ')[0].toLowerCase()}_through.png`) });
      want(`${world}: no page errors`, !errs.length, errs); await ctx.close(); }
    // ---------- SLOW: every picture 3 s late
    { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 }, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await ctx.route(IMGRE, async r => { await sleep(3000); try { await r.continue(); } catch (e) {} });
      await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; });
      await p.goto(FILE); await sleep(4500); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1500 }); } catch (e) {}
      await p.evaluate(e => { skipIntro(); (new Function(e))(); }, enter); await sleep(1200);
      let v = await look(p, roomExpr), br = await bright(p);
      want(`${world}, pictures slow: at once, the room's colours and name, not black (brightness ${br})`, v.grad && br > 30 && (v.painted || v.name.length > 1) && !v.broken.length, { v, br });
      let k = 0; for (; k < 30; k++) { await sleep(500); v = await look(p, roomExpr); if (v.painted) break; }
      want(`${world}, pictures slow: the painting arrives (${(k + 1) / 2} s later) and the name goes`, v.painted && !v.name && !v.broken.length, v);
      want(`${world}, slow: no page errors`, !errs.length, errs); await ctx.close(); }
  }
  await b.close(); console.log(bad.length ? `FAILED ${bad.length} of ${n}` : `RESULT: PASS (${n} checks)`); process.exit(bad.length ? 1 : 0); })();
