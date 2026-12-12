// [147.1] The signs at Chronosia's ways out. Run from the repo root:  node checks/chronosia_signs_check.js [--pictures]
//   On every outdoor screen: each way out has one sign (a secret way only once it is found); the sign names the screen the way really leads to;
//   it sits on the right edge (left, right, up into the distance, down toward the viewer, or beside a door); it covers no find and no person;
//   it is inside the picture and above the game's bar; on an iPad its tap target is at least 44 px; a tap on it walks through that way
//   (or answers as before, for a way the story holds shut). Typed "go north / south / east / west" walks out each way that is not a door.
//   On a phone (390x844) the signs show the arrow only. The grove's way back is south. --pictures: proposals/pictures_147_1/.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), PICS = process.argv.includes('--pictures'), OUT = path.resolve(__dirname, '..', 'proposals', 'pictures_147_1');
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 300) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => { const b = await chromium.launch(); if (PICS) fs.mkdirSync(OUT, { recursive: true });
  const open = async (w, h) => { const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { if (!sessionStorage.getItem('gmqT')) { sessionStorage.setItem('gmqT', '1'); ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } } catch (e) {} });      /* [147.3] once per tab: no store write when the page reloads */
    await p.goto(FILE); await sleep(800); await p.evaluate(() => { skipIntro(); goChronosia(); }); await sleep(2200); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); return { ctx, p, errs }; };
  const place = (p, r, x, y) => p.evaluate(([r, x, y]) => { closeToy(); const R = CPAINT.api.ROOMS[r], c = C(); if (CPPLACE[r]) c.at = CPPLACE[r]; else { c.at = 'map'; c.x = CPSQ[r][0]; c.y = CPSQ[r][1]; } CPS().room = r; CPAINT.api.place(r, x == null ? R.start.x : x, y == null ? R.start.y : y); save(); }, [r, x, y]);
  const idle = async p => { for (let i = 0; i < 80; i++) { await sleep(120); if (await p.evaluate(() => CPAINT.api && !CPAINT.api.walking && !CPAINT.api.busy)) break; } await sleep(300); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); };
  let { ctx, p, errs } = await open(1180, 745);
  await p.evaluate(() => { C().seen = new Array(CW * CH).fill('1').join(''); save(); });      // every place found, so every way (the secret one too) has its sign
  const rooms = await p.evaluate(() => Object.keys(CPAINT.api.ROOMS).filter(k => { const R = CPAINT.api.ROOMS[k]; return R.world === 'chrono' && !R.inside && !R.view; }));
  const secrets = [];
  for (const r of rooms) {
    await place(p, r); await sleep(500);
    const info = await p.evaluate(r => { const A = CPAINT.api, R = A.ROOMS[r], el = A.roomEls[r], sg = (el && el._signs) || [], pic = A.roomEls[r] && document.querySelector('#tallyview').getBoundingClientRect();
      return { sg: sg.map(s => ({ exitId: s.exitId, to: s.to, side: s.side, label: s.label, full: s.full, hit: s.hit, exitBox: s.exitBox, clash: s.clash, secret: s.secret, shown: cpDrawOn('wsign', s) })),
        exits: R.spots.filter(s => s.exit).map(s => ({ id: s.id, to: s.exit.to, dx: s.exit.dx, dy: s.exit.dy, box: s.box, door: !!CPPLACE[s.exit.to], toName: A.ROOMS[s.exit.to].name.replace(/^The /, '') })),
        avoid: R.spots.filter(s => !s.exit && (CPF[s.id] || CPT[s.id])).map(s => [s.id, s.box]), scale: pic ? pic.width / 2000 : 0 }; }, r);
    for (const e of info.exits) { const s = info.sg.find(q => q.exitId === e.id), w = `${r}/${e.id}`;
      want(`${w}: one sign`, !!s && info.sg.filter(q => q.exitId === e.id).length === 1); if (!s) continue;
      if (s.secret) secrets.push(`${w} (${s.secret})`);
      want(`${w}: names the screen it leads to (${e.toName})`, s.to === e.to && s.label.indexOf(e.toName) >= 0, s.label);
      const side = e.door ? 'door' : e.dx < 0 ? 'left' : e.dx > 0 ? 'right' : e.dy < 0 ? 'up' : 'down', f = s.full, cx = (f[0] + f[2]) / 2, bx = (e.box[0] + e.box[2]) / 2;
      want(`${w}: the arrow points the way (${side})`, s.side === side && (side === 'door' || s.label.indexOf({ left: '←', right: '→', up: '↑', down: '↓' }[side]) >= 0), s);
      const edge = side === 'left' ? f[0] <= 20 : side === 'right' ? f[2] >= 1980 : side === 'up' ? f[3] <= e.box[1] + 40 && Math.abs(cx - bx) <= 300 : side === 'down' ? f[3] <= 1000 && f[1] >= 600 && Math.abs(cx - bx) <= 300 : Math.abs(cx - bx) <= (f[2] - f[0]) / 2 + 320 && Math.abs((f[1] + f[3]) / 2 - (e.box[1] + e.box[3]) / 2) <= 400;
      want(`${w}: sits on its edge, beside its way out`, edge, { f, box: e.box });
      want(`${w}: inside the picture and above the bar`, f[0] >= 0 && f[2] <= 2000 && f[1] >= 0 && f[3] < 1000, f);
      const over = info.avoid.filter(a => f[0] < a[1][2] && f[2] > a[1][0] && f[1] < a[1][3] && f[3] > a[1][1]).map(a => a[0]);
      want(`${w}: covers no find and no person`, !s.clash && !over.length, over);
      want(`${w}: a tap target of 44 px or more on an iPad`, (s.hit[3] - s.hit[1]) * info.scale >= 44 && (s.hit[2] - s.hit[0]) * info.scale >= 44, { h: (s.hit[3] - s.hit[1]) * info.scale, scale: info.scale });
      // a tap on the sign walks through the way (or answers, if the story holds it shut)
      await place(p, r); await sleep(250); const shut = await p.evaluate(id => cpShut(id), e.id);
      await p.evaluate(([x, y]) => CPAINT.api.tapAt(x, y), [cx, (f[1] + f[3]) / 2]); await idle(p);
      const now = await p.evaluate(() => CPS().room);
      want(`${w}: a tap on the sign ${shut ? 'answers, the way is shut' : 'walks through it'}`, shut ? now === r : now === e.to, { now, to: e.to, shut });
      // typed directions, for ways that are not doors
      if (!e.door && !shut) { await place(p, r); await sleep(250); const word = e.dx < 0 ? 'west' : e.dx > 0 ? 'east' : e.dy < 0 ? 'north' : 'south';
        const two = info.exits.filter(q => !q.door && q.dx === e.dx && q.dy === e.dy).length;
        await p.evaluate(wd => { act('go ' + wd); }, word); await idle(p); const t = await p.evaluate(() => CPS().room);
        want(`${w}: "go ${word}" walks out this way${two > 1 ? ' (or the other way on the same side)' : ''}`, two > 1 ? info.exits.some(q => q.dx === e.dx && q.dy === e.dy && q.to === t) : t === e.to, { t, to: e.to }); } }
    want(`${r}: no extra signs`, info.sg.length === info.exits.length, info.sg.map(s => s.exitId)); }
  // the secret way: no sign until it is found
  await p.evaluate(() => { C().seen = ''; save(); }); await place(p, 'meterwood'); await sleep(300);
  const sec = await p.evaluate(() => { const s = (CPAINT.api.roomEls.meterwood._signs || []).find(q => q.exitId === 'mwGap'); return { found: cFound('G'), shown: s && cpDrawOn('wsign', s) }; });
  want('the grove\'s gap: no sign until the grove is found', sec.found ? sec.shown : !sec.shown, sec);
  // the grove: the way back is south
  const gr = await p.evaluate(() => { const s = CPAINT.api.ROOMS.grove.spots.find(q => q.id === 'grOut'), m = CPAINT.api.ROOMS.meterwood.spots.find(q => q.id === 'mwGap'); return { box: s.box, dy: s.exit.dy, enter: m.exit.enter, walk: CPAINT.api.walkable(CPAINT.api.ROOMS.grove, m.exit.enter[0], m.exit.enter[1]) && CPAINT.api.walkable(CPAINT.api.ROOMS.grove, m.exit.walkIn[0], m.exit.walkIn[1]) }; });
  want('the grove: its way back sits on its south edge, and the cadet arrives there on its floor', gr.box[3] === 1000 && gr.box[1] >= 900 && gr.dy === 1 && gr.enter[1] >= 940 && gr.walk, gr);
  await place(p, 'bridge'); await sleep(400); await p.reload(); await sleep(3500); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
  const rl = await p.evaluate(() => ({ room: CPS().room, n: ((CPAINT.api.roomEls[CPS().room] || {})._signs || []).length }));
  want('after a reload, the screen the cadet is on has its signs', rl.room === 'bridge' && rl.n === 4, rl);
  want('no page errors (iPad)', !errs.length, errs); await ctx.close();
  // the phone: arrows only
  ({ ctx, p, errs } = await open(390, 844)); await place(p, 'bridge'); await sleep(500);
  const ph = await p.evaluate(() => { const el = CPAINT.api.roomEls.bridge, f = el.querySelector('[data-draw="wsign"] .wsf'), a = el.querySelector('[data-draw="wsign"] .wsa'); return { f: f && getComputedStyle(f).display, a: a && getComputedStyle(a).display }; });
  want('on a phone, the arrow only', ph.f === 'none' && ph.a !== 'none', ph); await ctx.close();
  if (PICS) for (const [sz, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) { ({ ctx, p } = await open(w, h)); await p.evaluate(() => { C().seen = new Array(CW * CH).fill('1').join(''); save(); });
    for (const r of ['bridge', 'riverwalk', 'pool', 'hollow', 'square', 'meterwood']) { await place(p, r); await sleep(900); await p.screenshot({ path: path.join(OUT, `${r}_${sz}.png`) }); } await ctx.close(); }
  console.log('Secret ways (no sign until found): ' + (secrets.join(', ') || 'none'));
  await b.close(); console.log(`${n - bad.length} of ${n} passed`); console.log('RESULT:', bad.length ? 'FAIL' : 'PASS'); process.exit(bad.length ? 1 : 0); })();
