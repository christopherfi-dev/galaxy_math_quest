// Version 125: the full picture with a menu button (Marc, 28 November and 3 December; proposals/pictures_menu_2026-12-03/).
//   1. sideways (1180x745), outside a task: the picture fills the screen; ☰ Menu starts open, with the typing box and Actions, beside the picture's right;
//      the panel is only as tall as what it holds
//   2. ☰ closes it; it stays closed after a reload (S.menuShut); 🎒 Bag opens the Bag row alone, and closes again
//   3. a tap on the floor under the story box walks there (the box lets taps through)
//   4. the story box shows the newest sentence from its first word, sideways, upright and on a phone
//   5. the reading card shows above the story box, and its OK can be tapped; in a task the number pad is in view
//   6. during a task nothing changes: the desk is beside the task's picture
//   7. turning: sideways with ☰ open, upright (today's layout), back sideways (☰ as it was)
//   8. Teacher's switch (gmq-full off): the side panel beside the picture, as before
// Run: node checks/full_picture_test.js      Pictures go to $SHOTS (default: the system's temp folder, gmq_full_shots/)
const { chromium, devices } = require('playwright'); const path = require('path'); const fs = require('fs'); const os = require('os');
const GAME = 'file://' + (process.env.GAME ? path.resolve(process.env.GAME) : path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'));
const SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'gmq_full_shots'); fs.mkdirSync(SHOTS, { recursive: true });
const bad = [], errs = []; const ok = (c, what, extra) => { if (!c) bad.push(what + (extra !== undefined ? ': ' + JSON.stringify(extra).slice(0, 400) : '')); };
const LONG = 'Mission Control: "Welcome to Tally Station, cadet. Nobody has come to meet you. Start in the Docking Bay: the logbook on the stand says who visited each month. Then make a picture graph. What was the first month with no visits at all? And when you can: the shuttle sent its log home. It is on the big screen in the Hangar."';
(async () => { const b = await chromium.launch();
  const ctxOf = async (o, off) => { const ctx = await b.newContext(Object.assign({ hasTouch: true }, o)); await ctx.addInitScript(off => { window.GMQ_NO_CARDPOP = true; window.GMQ_NO_PV = true; try { ['gmq-cards', 'gmq-flyin', 'gmq-hazards', 'gmq-rats', 'gmq-wisps'].forEach(k => localStorage.setItem(k, 'off')); if (off) localStorage.setItem('gmq-full', 'off'); } catch (e) {} }, !!off); return ctx; };
  const open = async (ctx, fresh) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(GAME); await p.waitForTimeout(800);
    if (fresh) await p.evaluate(() => { skipIntro(); closeToy(); S.cadetAsked = true; S.cadet = 1; S.storyTold = true; S.inv = ['wrench']; drawBag(); save(); try { readOk(true); } catch (e) {} fit(); }); await p.waitForTimeout(500); return p; };
  const L = p => p.evaluate(() => { const r = e => { const x = typeof e === 'string' ? document.querySelector(e) : e; if (!x) return null; const b = x.getBoundingClientRect(); return b.width && getComputedStyle(x).display !== 'none' ? { x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), r: Math.round(b.right), b: Math.round(b.bottom) } : null; };
    const cl = document.body.classList; return { full: cl.contains('full'), fside: cl.contains('fside'), fbag: cl.contains('fbag'), task: cl.contains('task'), col: cl.contains('sidecol'), W: innerWidth, H: innerHeight, stage: r('.stage'), side: r('#side'), cmd: r('#cmd'), bag: r('#bag'), log: r('.console > .log') || r('.log'), fmenu: r('#fmenu'), shut: !!S.menuShut, docH: document.documentElement.scrollHeight }; });
  const newTop = p => p.evaluate(() => { const n = document.querySelector('#log .new'), Lg = n && n.closest('.log'); if (!n) return null; const a = n.getBoundingClientRect(), g = Lg.getBoundingClientRect(); return { off: Math.round(a.top - g.top), inBox: a.top >= g.top - 1 && a.top < g.bottom - 10, text: n.textContent.slice(0, 30) }; });
  try {
    // ---- 1. sideways: full, ☰ open
    const c1 = await ctxOf({ viewport: { width: 1180, height: 745 } }); const p = await open(c1, true); let l = await L(p);
    ok(l.full && l.fside && l.stage.w > 1100 && l.cmd && l.cmd.x > l.W / 2 && l.side.h < l.H * .6 && l.docH <= l.H + 1, 'sideways: the picture fills the screen, ☰ starts open with the typing box, only as tall as its contents', l);
    await p.screenshot({ path: path.join(SHOTS, 'full_1_open.png') });
    // ---- 4. the story box: the newest sentence from its first word
    await p.evaluate(t => say(t), LONG); await p.waitForTimeout(300); let nt = await newTop(p); ok(nt && nt.inBox && /^Mission Control/.test(nt.text), 'sideways: the story box shows the newest sentence from its first word', nt);
    // ---- 2. ☰ closes and stays closed; 🎒 Bag
    await p.click('#fmenu'); await p.waitForTimeout(300); l = await L(p); ok(l.full && !l.fside && !l.side && l.shut, '☰ closes the panel (and the child\'s choice is kept)', l);
    await p.screenshot({ path: path.join(SHOTS, 'full_2_closed.png') });
    await p.click('#fbag'); await p.waitForTimeout(300); l = await L(p); ok(l.fbag && l.bag && !l.cmd && l.bag.x > l.W / 2, '🎒 opens the Bag row alone', l);
    await p.screenshot({ path: path.join(SHOTS, 'full_3_bag.png') }); await p.click('#fbag'); await p.waitForTimeout(300); l = await L(p); ok(!l.fbag && !l.side, '🎒 again closes it', l);
    await p.reload(); await p.waitForTimeout(1200); await p.evaluate(() => { try { readOk(true); } catch (e) {} }); l = await L(p); ok(l.full && !l.fside && l.shut, 'after a reload ☰ stays closed', l);
    // ---- 3. a tap on the floor under the story box walks there
    await p.evaluate(t => say(t), 'Your ship limps into the dock. The station is a mess.'); await p.waitForTimeout(300); l = await L(p);
    const tx = l.log.x + 200, ty = l.log.y + Math.round(l.log.h / 2); const under = await p.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e && (e.id || e.tagName); }, [tx, ty]);
    ok(under === 'cv', 'the story box lets taps through to the picture', under);
    await p.evaluate(() => { window.__taps = 0; cv.addEventListener('pointerdown', () => window.__taps++, true); }); await p.mouse.click(tx, ty); await p.waitForTimeout(300);
    ok(await p.evaluate(() => window.__taps) === 1, 'a tap on the story box reaches the picture (and walks, where there is floor)');
    // ---- 5. the reading card above the story box
    await p.evaluate(() => { READ.on = true; readShow('A short card to read. Tap OK when you have read it.'); }); await p.waitForTimeout(4500);
    const card = await p.evaluate(() => { const b = $('cardok').getBoundingClientRect(), e = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return { open: READ.open, top: e === $('cardok') || $('cardok').contains(e), vis: b.bottom <= innerHeight && b.width > 0 }; });
    ok(card.open && card.top && card.vis, 'the reading card shows above the story box, and its OK can be tapped', card); await p.evaluate(() => { readOk(true); READ.on = false; });
    // ---- 6. a task: nothing changes; the number pad in view
    await p.evaluate(() => toy('<p class="q">How many rocks?</p><div class="field"><input id="tt" inputmode="numeric"></div><div class="field"><button class="btn" type="button" id="try">Check</button></div>')); await p.waitForTimeout(300);
    await p.tap('#tt'); await p.waitForTimeout(500); l = await L(p); const pad = await p.evaluate(() => { const r = $('pad').getBoundingClientRect(); return { hidden: $('pad').hidden, inView: r.top >= 0 && r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1 }; });
    ok(l.task && !l.full && l.col && l.side && l.side.x >= l.stage.r, 'during a task nothing changes: the desk beside the task\'s picture', l);
    ok(!pad.hidden && pad.inView, 'in a task the number pad is in view', pad); await p.screenshot({ path: path.join(SHOTS, 'full_4_task.png') });
    await p.evaluate(() => closeToy()); await p.waitForTimeout(300); l = await L(p); ok(l.full && !l.task, 'after the task, the full picture again', l);
    // ---- 7. turning with ☰ open
    await p.click('#fmenu'); await p.waitForTimeout(200); await p.setViewportSize({ width: 820, height: 1180 }); await p.evaluate(() => window.dispatchEvent(new Event('orientationchange'))); await p.waitForTimeout(1200); l = await L(p);
    ok(!l.full && !l.col && l.side && l.side.y >= l.stage.b - 2 && l.cmd, 'turned upright with ☰ open: today\'s upright layout, the desk under the picture', l); await p.screenshot({ path: path.join(SHOTS, 'full_5_upright.png') });
    await p.evaluate(t => say(t), LONG); await p.waitForTimeout(300); nt = await newTop(p); ok(nt && nt.inBox, 'upright: the strip shows the newest sentence from its first word', nt);
    await p.setViewportSize({ width: 1180, height: 745 }); await p.evaluate(() => window.dispatchEvent(new Event('orientationchange'))); await p.waitForTimeout(1200); l = await L(p);
    ok(l.full && l.fside, 'turned back sideways: the full picture, ☰ open as it was', l); await c1.close();
    // ---- 4 on a phone
    const ph = devices['iPhone 13'], c2 = await ctxOf({ viewport: ph.viewport, isMobile: true }); const q = await open(c2, true); await q.evaluate(t => say(t), LONG); await q.waitForTimeout(300);
    l = await L(q); nt = await newTop(q); ok(!l.full && nt && nt.inBox, 'phone: today\'s layout, the strip from the sentence\'s first word', [l.full, nt]); await q.screenshot({ path: path.join(SHOTS, 'full_6_phone.png') }); await c2.close();
    // ---- 8. Teacher's switch
    const c3 = await ctxOf({ viewport: { width: 1180, height: 745 } }, true); const t3 = await open(c3, true); l = await L(t3);
    ok(!l.full && l.col && l.side && l.side.x >= l.stage.r && l.cmd, 'Teacher\'s switch off: the side panel beside the picture, as before', l); await c3.close();
    ok(!errs.length, 'no page errors', errs.slice(0, 4));
  } catch (e) { bad.push('the test stopped: ' + e.message.split('\n')[0] + ' at ' + ((e.stack || '').match(/full_picture_test.js:\d+/g) || []).join(' ')); }
  await b.close(); console.log('  pictures in', SHOTS); for (const t of bad) console.log('  PROBLEM', t); console.log(bad.length ? 'RESULT: FAIL' : 'RESULT: PASS'); process.exit(bad.length ? 1 : 0);
})();
