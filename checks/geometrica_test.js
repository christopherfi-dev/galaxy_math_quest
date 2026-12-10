// [136] Orrindell, slice 1 (Galaxy Geometrica), played as a child. Run from the repo root:  node checks/geometrica_test.js [outdir]
//   A. "Go to Orrindell" lands on Ironslate Landing, at three sizes (iPad sideways, upright, a phone): the screen fills the picture box, marked
//      "placeholder"; the other worlds' stages are hidden; a picture of every screen and close-up when an outdir is given.
//   B. Every thing in every screen answers look at, under, behind and in (review note 1), and every drawn box is a thing with lines.
//   C. The landing: under the bench, the stone; under the stone, the notched glass; take it; close the game and open it: still in the Bag.
//   D. The marsh path without the mirror: a step sinks, nothing lost. Wait at the rest stone: the moon moves, the stripes change.
//      Back for the mirror: its spot holds until moved, and the cadet crosses. The splaywalks carry you over one stripe.
//   E. Hollowreach and the Lodge: the gap before Ostra shows no puzzle; Ostra's ask, the corner glass (no "right angle" at the hand-over),
//      the Panel Book fills the picture, the panel page given; the first square fit says "right angle" (review note 3).
//   F. G1 on every gap size (the six): each wrong panel's line is true on the cadet's numbers (review note 2); no number or count is drawn
//      in the gap (review note 5); two misses bring the practice frame, done together; the Long Window ends the slice; S.log has its row.
//   G. The JS numbers on 10,000 seeds: one panel fits; the same-count panels; the Wide Pane only for 12 cells; the miss lines.
//   H. Typed words; Teacher > Go to Orrindell is preview only (no landing from space); no page errors.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), OUT = process.argv[2];
if (OUT) fs.mkdirSync(OUT, { recursive: true });
const bad = []; let n = 0; const want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + String(typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 500) : '')); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  const open = async (w, h, ctx0) => { const ctx = ctx0 || await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND/.test(m.text())) errs.push(m.text()); });
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto(FILE); await sleep(700); return { ctx, p, errs }; };
  const T = p => ({
    last: () => p.evaluate(() => lines.slice(-1)[0].text || ''),
    idle: async () => { for (let i = 0; i < 120; i++) { await sleep(100); if (await p.evaluate(() => ORR.api && !ORR.api.walking && !ORR.api.busy && !(ORR.job && ORR.job.busy))) break; } await sleep(200); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); await sleep(150); },
    place: (r, x, y) => p.evaluate(([r, x, y]) => { closeToy(); orJobClose(); const R = ORR.api.ROOMS[r]; ORR.api.place(r, x == null ? R.start.x : x, y == null ? R.start.y : y); save(); }, [r, x, y]),
    spot: async (id) => { const at = await p.evaluate(id => { const sp = ORR.api.ROOMS[OR().room].spots, s = sp.find(q => q.id === id); if (!s) return null; const b = s.box, i = sp.indexOf(s);
        for (let k = 0; k < 400; k++) { const x = b[0] + (b[2] - b[0]) * (.5 + ((k * 37) % 19 - 9) / 20), y = Math.min(990, b[1] + (b[3] - b[1]) * (.5 + ((k * 53) % 17 - 8) / 18)); if (!sp.slice(0, i).some(q => (!q.when || q.when(OR())) && x > q.box[0] && x < q.box[2] && y > q.box[1] && y < q.box[3])) return [x, y]; } return null; }, id);
      if (!at) return false; await p.evaluate(([x, y]) => ORR.api.tapAt(x, y), at); return true; },
    btns: () => p.evaluate(() => [...document.querySelectorAll('#toy button')].map(e => e.textContent)),
    press: label => p.evaluate(l => { const e = [...document.querySelectorAll('#toy button')].find(x => x.textContent === l); if (e) e.click(); return !!e; }, label),
    k: key => p.evaluate(k => { const e = document.querySelector(`#orjob [data-k="${k}"]`); if (!e) return false; e.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }, key),
    type: async text => { await p.evaluate(t => { $('cmd').value = t; act(t); }, text); await sleep(250); },
    shot: async name => { if (OUT) await p.screenshot({ path: path.join(OUT, name + '.png') }); } });
  const go = async p => { await p.evaluate(() => { skipIntro(); goOrrindell(); }); await sleep(1600); await p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} }); };

  // ---------------- A: three sizes; every screen and close-up looked at
  for (const [nm, w, h] of [['ipad', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const { ctx, p, errs } = await open(w, h), t = T(p); await go(p);
    const A = await p.evaluate(() => { const v = $('tallyview'), r = v.getBoundingClientRect(), wr = v.querySelector('.rm-wrap[data-world="orrindell"]'), others = [...v.querySelectorAll('.rm-wrap')].filter(e => e.dataset.world !== 'orrindell' && getComputedStyle(e).display !== 'none');
      const bg = ORR.api.roomEls.or01.querySelector('img.bg'); return { mode: v.dataset.mode, hidden: v.hidden, w: r.width, h: r.height, wr: !!wr && getComputedStyle(wr).display !== 'none', others: others.length, place: $('place').textContent, ph: bg && /^data:image\/svg/.test(bg.src) }; });
    want(`A ${nm}: Orrindell's stage shows, the others hidden`, A.mode === 'orrindell' && !A.hidden && A.wr && !A.others, A);
    want(`A ${nm}: the place name`, /Orrindell · Ironslate Landing/.test(A.place), A.place);
    want(`A ${nm}: the placeholder picture (no painting yet)`, A.ph);
    await t.shot(`${nm}_or01`);
    for (const r of ['or02', 'or03', 'or04', 'or07', 'or09']) { await t.place(r); await sleep(600); await t.shot(`${nm}_${r}`); }
    await p.evaluate(() => { const q = OR(); q.f.metOstra = true; orTake('panel_page'); orTake('corner_glass'); orTake('hand_mirror'); }); await t.place('or09'); await sleep(300);
    await p.evaluate(() => orG1Open()); await sleep(300); await p.evaluate(() => { ORR.job.glass = true; orG1Tap('k0'); orG1Tap('c0_0'); orG1Tap('c1_0'); orG1Tap('p1'); }); await sleep(200); await t.shot(`${nm}_g1`);
    if (nm === 'phone') { const pad = await t.btns(); want('A phone: the panels and corners repeated as desk buttons', pad.some(x => /Long Window|Reed Stalk|Heron|Dribbet/.test(x)) && pad.some(x => /corner/.test(x)), pad); }
    await p.evaluate(() => { orG1Help(); }); await sleep(4800); await t.shot(`${nm}_help`);
    await p.evaluate(() => { orJobClose(); closeToy(); orCrossOpen(true); ORR.job.spot = 0; orJobSvg(orCrossSvg()); }); await sleep(200); await t.shot(`${nm}_cross`);
    await p.evaluate(() => { orJobClose(); closeToy(); orBookOpen(false); }); await sleep(200); await t.shot(`${nm}_book`);
    const fit = await p.evaluate(() => { const v = $('tallyview').getBoundingClientRect(), j = document.querySelector('#orjob .tmj-in').getBoundingClientRect(); return { v: [v.width, v.height], j: [j.width, j.height] }; });
    want(`A ${nm}: a close-up fills the picture`, Math.abs(fit.j[0] - fit.v[0]) < 3 || Math.abs(fit.j[1] - fit.v[1]) < 3, fit);
    want(`A ${nm}: no page errors`, !errs.length, errs);
    await ctx.close(); }

  const { ctx, p, errs } = await open(1180, 745), t = T(p); await go(p);
  await p.evaluate(() => { window.__said = []; const o = window.say; window.say = function (x) { window.__said.push(x); return o.apply(this, arguments); }; });

  // ---------------- B: every thing answers four looks; every placeholder box is a thing
  { const B = await p.evaluate(() => { const out = { missing: [], nolines: [], nobox: [] }; Object.keys(ORR_R).forEach(r => { const T = ORR_R[r];
      Object.keys(T.things).forEach(k => { const t = orVis(k, r); if (!t) return out.missing.push(r + '.' + k); [2, 3, 4, 5].forEach(i => { if (!t[i] || typeof t[i] !== 'string' || t[i].length < 3) out.nolines.push(r + '.' + k + '.' + i); }); });
      (ORVIS[r] || []).forEach(t => { if (!T.things[t[0]]) out.nobox.push(r + '.' + t[0]); }); }); return out; });
    want('B every thing in every screen has lines', !B.missing.length, B.missing);
    want('B every thing answers look at, under, behind and in', !B.nolines.length, B.nolines);
    want('B every thing with lines has a box to tap', !B.nobox.length, B.nobox);
    const typed = await p.evaluate(() => { const out = []; Object.keys(ORVIS).forEach(r => { OR().room = r; ORVIS[r].forEach(t => { if (ORWHEN[r + '.' + t[0]] && !ORWHEN[r + '.' + t[0]](OR())) return; const nm = t[1].split('|')[0], f = orVisThing(nm.split(' ')); if (!f || f[0] !== t[0]) out.push(r + ': "' + nm + '" -> ' + (f && f[0])); }); }); OR().room = 'or01'; return out; });
    want('B each thing\'s own name, typed, finds that thing', !typed.length, typed);
    const desc = await p.evaluate(() => { const named = { or01: ['bench', 'stone', 'mirror', 'hook', 'basket', 'splaywalks', 'pole', 'rope', 'ring', 'marsh', 'ship', 'moon'], or02: ['shadows', 'stone', 'reeds', 'path', 'pole'], or03: ['pool', 'houses', 'doorsteps', 'ladder', 'mirror', 'trail', 'glint', 'bridges'], or04: ['ostra', 'book', 'table', 'pegs', 'glue', 'cord', 'frame', 'dust', 'mirror', 'post'], or07: ['causeway', 'skeelers', 'stone', 'stones'], or09: ['moonwell', 'gap', 'ladder', 'footprints', 'hole'] }, out = [];
      Object.keys(named).forEach(r => { OR().room = r; named[r].forEach(w => { if (!orVisThing([w])) out.push(r + ': ' + w); }); }); OR().room = 'or01'; return out; });
    want('B everything the lines name can be looked at (typed)', !desc.length, desc); }

  // ---------------- C: the landing; the glass found by the child's own looking; kept over a close and open
  await t.place('or01'); await t.idle();
  await t.spot('hut_bench'); await t.idle(); want('C the bench: looking at it does not look under it', !/loose stone/i.test(await t.last()), await t.last());
  await t.press('Look under the bench'); await sleep(200); want('C under the bench: a loose stone', /A loose stone/.test(await t.last()));
  want('C the glass is not there to tap before the stone is looked under', !(await p.evaluate(() => ORR.api.ROOMS.or01.spots.find(s => s.id === 'notched_glass').when(OR()))));
  await t.spot('loose_stone'); await t.idle(); await t.press('Look under the stone'); await sleep(200); want('C under the stone: something wrapped in reed cloth', /reed cloth/.test(await t.last()));
  await t.spot('notched_glass'); await t.idle(); want('C the glass: what it looks like, never what it is', /notch/.test(await t.last()) && !/setting piece|Long Window/.test(await t.last()));
  await t.press('Take it'); await sleep(200); want('C the notched glass in the Bag', await p.evaluate(() => orHas('notched_glass') && /notched glass/.test($('bag').textContent)));
  { const ctx2 = ctx; const st = await p.evaluate(() => localStorage.getItem(Object.keys(localStorage).find(k => /gmq/.test(k) && /orr/.test(localStorage.getItem(k) || '')) || '')); const q = await ctx2.newPage(); await q.addInitScript(() => { window.GMQ_NO_CARDPOP = true; }); await q.goto(FILE); await sleep(1500);
    const back = await q.evaluate(() => ({ mode: S.mode, glass: !!(S.orr && S.orr.bag.indexOf('notched_glass') >= 0), room: S.orr && S.orr.room, view: $('tallyview').dataset.mode }));
    want('C closed and opened again: on Orrindell, the glass still in the Bag', back.mode === 'orrindell' && back.glass && back.view === 'orrindell', back); await q.close(); }

  // ---------------- D: the marsh path
  await t.place('or01'); await t.idle(); await t.spot('toOR02'); await t.idle(); await sleep(600);
  want('D on the marsh path, on the landing side', await p.evaluate(() => OR().room === 'or02' && OR().side02 === 'near'));
  const moon0 = await p.evaluate(() => OR().moon), m0 = await p.evaluate(() => ORR.api.roomEls.or02.querySelector('svg.ormarks').innerHTML);
  await t.spot('toOR03'); await t.idle(); want('D the far end: the shadows fill the picture', await p.evaluate(() => ORR.job && ORR.job.kind === 'cross' && !$('orjob').hidden));
  want('D without the mirror: no mirror button', !(await t.btns()).includes('Tilt the mirror'));
  await t.press('Step forward'); await sleep(300); want('D a step onto a shadow sinks, and you step back', /sinks to the ankle/.test(await t.last()) && await p.evaluate(() => ORR.job.pos === 0));
  await sleep(1000); await t.press('Turn back'); await sleep(200);
  await t.spot('rest_stone'); await t.idle(); await t.press('Wait for the moon'); await sleep(300);
  const m1 = await p.evaluate(() => ORR.api.roomEls.or02.querySelector('svg.ormarks').innerHTML);
  want('D wait: the moon moves one step, the stripes swing (the picture changes)', await p.evaluate(m => OR().moon === m + 1, moon0) && m1 !== m0 && /shadows swing/.test(await t.last()));
  want('D the middle moon: one stripe across the path', await p.evaluate(() => ORSTRIPES[OR().moon].length === 1));
  await t.place('or02', 1000, 900); await t.idle(); await t.spot('toOR01'); await t.idle(); await sleep(800); want('D back at the landing', await p.evaluate(() => OR().room === 'or01'));
  await t.spot('hand_mirror'); await t.idle(); await t.press('Take the mirror'); await sleep(200); await t.spot('splaywalks'); await t.idle(); await t.press('Take them'); await sleep(200);
  await t.spot('toOR02'); await t.idle(); await sleep(600); await t.spot('rest_stone'); await t.idle(); await t.press('Wait for the moon'); await sleep(200);
  want('D the low moon: three stripes', await p.evaluate(() => OR().moon === 2 && ORSTRIPES[2].length === 3));
  await t.spot('rest_stone'); await t.idle(); await t.press('Wait for the moon'); await sleep(200); want('D the moon never goes past low (Darkfall: not yet)', await p.evaluate(() => OR().moon === 2) && /Darkfall/.test(await t.last()));
  await t.spot('toOR03'); await t.idle();
  await t.press('Tilt the mirror'); await sleep(200); want('D the mirror: the show-how in the story, the spot on the first stripe', /spot of blue light lands on the shadow/.test(await t.last()) && await p.evaluate(() => ORR.job.spot === 0));
  await t.press('Step forward'); await sleep(200); want('D over the lit stripe', await p.evaluate(() => ORR.job.pos === 1));
  await t.press('Step forward'); await sleep(300); want('D the next stripe is dark: a sink (the spot stays where it was)', /sinks/.test(await t.last()) && await p.evaluate(() => ORR.job.pos === 1 && ORR.job.spot === 0)); await sleep(1000);
  await t.k('s1'); await sleep(150); want('D tap a stripe: the spot moves there', await p.evaluate(() => ORR.job.spot === 1));
  await t.press('Step forward'); await sleep(200); await t.press('Put on the splaywalks'); await sleep(150); await t.press('Step forward'); await sleep(200);
  want('D the splaywalks: over one dark stripe, slowly', await p.evaluate(() => window.__said.slice(-3).some(x => /splaywalks spread your weight/.test(x || '')) && ORR.job.pos === 3));
  want('D across: Go on', (await t.btns()).includes('Go on')); await t.press('Go on'); await sleep(800);
  want('D in Hollowreach', await p.evaluate(() => OR().room === 'or03') && /Hollowreach/.test(await t.last()));

  // ---------------- E: Hollowreach, the gap before Ostra, Ostra and the book
  await t.spot('villager_a'); await t.idle(); await t.press('Talk to the Pellifer'); await sleep(200); want('E a villager points to the Lodge', /Ostra/.test(await t.last()));
  await t.spot('toOR07'); await t.idle(); await sleep(700); await t.spot('toOR09'); await t.idle(); await sleep(700); want('E the long way: the causeway, then the Moonwell', await p.evaluate(() => OR().room === 'or09'));
  await t.spot('gap'); await t.idle(); want('E the gap before Ostra: shown, with no puzzle', await p.evaluate(() => ORR.job && ORR.job.kind === 'g1' && !document.querySelector('#orjob [data-k^="p"]')) && !(await t.btns()).includes('This is the one'));
  await t.press('Leave it'); await sleep(200);
  await t.spot('peg_hole'); await t.idle(); await t.press('Hold up the notched glass'); await sleep(200); want('E the notched glass at the peg hole: a clue, not a use', /fits the notch, but the hole is empty/.test(await t.last()));
  await t.place('or04'); await t.idle(); await t.spot('ostra'); await t.idle(); await t.press('Talk to Ostra'); await sleep(200);
  want('E Ostra\'s ask comes first', /lost a panel/.test(await t.last()));
  await t.press('Go on'); await sleep(200); const handover = await t.last();
  want('E the corner glass: a show-how, and no "right angle" at the hand-over', /If it sits flat, the corner is square/.test(handover) && !/right angle/.test(handover) && await p.evaluate(() => orHas('corner_glass')), handover);
  await t.press('Go on'); await sleep(200); await t.press('Look in the book'); await sleep(300);
  want('E the Panel Book fills the picture', await p.evaluate(() => ORR.job && ORR.job.kind === 'book' && !$('orjob').hidden));
  await t.press('Close the book'); await sleep(200); want('E the panel page given', await p.evaluate(() => orHas('panel_page') && OR().f.metOstra) && /lowest row/.test(await t.last()));
  want('E nobody has said "right angle" yet', await p.evaluate(() => !window.__said.some(x => /right angle/.test(x || ''))));

  // ---------------- F: G1 on each of the six gaps
  const seeds = await p.evaluate(() => { const out = {}; for (let s = 1; Object.keys(out).length < 6 && s < 999; s++) { const g = orGapOf(s).join('x'); if (!out[g]) out[g] = s; } return out; });
  want('F a seed for each of the six gaps', Object.keys(seeds).length === 6, seeds);
  let first = true;
  for (const g of Object.keys(seeds)) {
    await p.evaluate(s => { const q = OR(); q.seed = s; q.g1 = { dots: [], glass: [], miss: 0, help: 0, picks: [], done: false }; q.rec = {}; S.log = S.log.filter(l => !/^Orrindell/.test(l.what)); save(); }, seeds[g]);
    await t.place('or09'); await t.idle(); await t.spot('gap'); await t.idle();
    const F = await p.evaluate(() => { const svg = document.querySelector('#orjob .tmj-svg'), page = orPage(OR().seed), [w, h] = orGap(), cells = svg.querySelectorAll('[data-k^="c"]').length;
      const txt = [...svg.querySelectorAll('text')].map(e => e.textContent); return { w, h, cells, txt, kinds: page.map(P => P.k), n: page.length }; });
    want(`F ${g}: the gap is ${g} cells, each one tappable`, F.cells === F.w * F.h, F);
    want(`F ${g}: no number anywhere in the close-up`, !F.txt.some(x => /\d/.test(x)), F.txt);
    await t.k('c0_0'); await t.k('c1_0'); await t.k('c0_1');
    const dots = await p.evaluate(() => ({ n: OR().g1.dots.length, txt: [...document.querySelectorAll('#orjob text')].map(e => e.textContent).join(' '), desk: $('toy').textContent }));
    want(`F ${g}: chalk dots, and never a running count`, dots.n === 3 && !/\d/.test(dots.txt) && !/\d/.test(dots.desk), dots);
    if (first) { await t.press('Hold up the corner glass'); await sleep(150); await t.k('k2'); await sleep(150);
      want('F the first square fit: "right angle", once, from Ostra (review note 3)', /right angle/.test(await t.last()) && await p.evaluate(() => OR().f.rightAngle));
      await t.k('k0'); await sleep(150); want('F a second corner: no "right angle" again', !/right angle/.test(await t.last())); await t.press('Put the glass away'); await sleep(150); }
    const wrong = F.kinds.map((k, i) => [k, i]).filter(q => q[0] !== 'long'), lines2 = [];
    for (const [k, i] of wrong.slice(0, first ? 1 : wrong.length)) {
      await p.evaluate(() => { OR().g1.miss = 0; ORR.job.helped = true; }); await t.k('p' + i); await sleep(100); await t.press('This is the one'); await sleep(250); lines2.push([k, await t.last()]); }
    const truth = await p.evaluate(L => { const [w, h] = orGap(), a = w * h, page = orPage(OR().seed), out = [];
      L.forEach(([k, line]) => { const P = page.find(q => q.k === k), n = P.cells.length, W = Math.max(...P.cells.map(q => q[0])) + 1, H = Math.max(...P.cells.map(q => q[1])) + 1;
        const set = new Set(P.cells.map(q => q.join(','))), has = (x, y) => set.has(x + ',' + y); let corners = 0;      /* corners of a cell shape: the grid points where the outline turns */
        for (let x = 0; x <= W; x++) for (let y = 0; y <= H; y++) { const q = [has(x - 1, y - 1), has(x, y - 1), has(x - 1, y), has(x, y)], c = q.filter(Boolean).length; if (c === 1 || c === 3 || (c === 2 && q[0] === q[3])) corners++; }
        const nums = (line.match(/\d+/g) || []).map(Number);
        if (k === 'stalk' && !(n === a && W === 1 && nums.includes(a) && /one cell wide/.test(line))) out.push(k + ': ' + line);
        if (k === 'heron' && !(n === a && corners === 6 && nums.includes(a) && /six corners/.test(line))) out.push(k + ': ' + line + ' corners ' + corners);
        if (k === 'wide' && !(n === a && corners === 4 && W > 1 && !(W === w && H === h) && nums.length === 2 && nums[0] === W && nums[1] === H && /Count along the gap's sides/.test(line))) out.push(k + ': ' + line);
        if (k === 'dribbet' && !(n !== a && corners === 4 && W === w && H === h + 1 && /one row too tall/.test(line))) out.push(k + ': ' + line); });
      return out; }, lines2);
    want(`F ${g}: every wrong panel's line is true on these numbers`, !truth.length, truth);
    want(`F ${g}: a wrong panel's outline is drawn over the gap`, await p.evaluate(() => !!document.querySelector('#orjob rect[stroke="#ff8a7a"]')));
    want(`F ${g}: the Wide Pane is on the page only when the cells make a second rectangle`, F.kinds.includes('wide') === (F.w * F.h === 12), F.kinds);
    if (first) { // two misses: the practice frame, done together
      await p.evaluate(() => { OR().g1.miss = 1; ORR.job.helped = false; }); const i = F.kinds.findIndex(k => k !== 'long'); await t.k('p' + i); await t.press('This is the one'); await sleep(300);
      want('F the second miss: no buttons while it waits', !(await t.btns()).includes('This is the one'));
      await sleep(2600); want('F the practice frame fills the picture, Ostra beside you', await p.evaluate(() => ORR.job && ORR.job.kind === 'g1help') && /practice frame/.test(await t.last()));
      await sleep(4500); want('F the game counts the four cells first', /One, two, three, four/.test(await t.last()) && (await t.btns()).includes('Go on'));
      await t.press('Go on'); await sleep(200); want('F together: Ostra holds the glass to one corner, the child to another', /You try another/.test(await t.last()) && !(await t.btns()).includes('Go on'));
      await t.k('hk2'); await sleep(200); want('F the child\'s corner sits flat', /sits flat too/.test(await t.last()));
      await t.k('hst'); await sleep(200); want('F the long piece: four cells, but one wide; it sticks out', /one cell wide/.test(await t.last()) && !(await t.btns()).includes('Back to the gap'));
      await t.k('hsq'); await sleep(200); want('F the square piece fits; back to the gap', /square piece drops in/.test(await t.last()) && (await t.btns()).includes('Back to the gap'));
      await t.press('Back to the gap'); await sleep(300); want('F back at the real gap, Show me still there', await p.evaluate(() => ORR.job && ORR.job.kind === 'g1') && (await t.btns()).includes('Show me')); }
    const li = F.kinds.indexOf('long'); await t.k('p' + li); await t.press('This is the one'); await sleep(300);
    want(`F ${g}: the Long Window: Ostra's line, the slice ends`, /The Long Window. Of course/.test(await t.last()) && await p.evaluate(() => OR().g1.done));
    const row = await p.evaluate(() => S.log.filter(l => /^Orrindell/.test(l.what)).map(l => l.what + ' | ' + l.skill + ' | ' + l.result));
    want(`F ${g}: one row in the teacher's record`, row.length === 1 && new RegExp(`the gap ${g.replace('x', ' by ')} cells`).test(row[0]), row);
    if (first) console.log('   F row: ' + row[0]);
    await t.press('Back'); await sleep(300); first = false; }
  await t.shot('ipad_after');

  // ---------------- G: the game's own number rules, on 10,000 seeds
  { const G = await p.evaluate(() => { const out = { fails: [], gaps: {} };
      for (let s = 1; s <= 10000; s++) { const [w, h] = orGapOf(s), a = w * h, page = orPage(s); out.gaps[w + 'x' + h] = (out.gaps[w + 'x' + h] || 0) + 1;
        const fits = page.filter(P => P.sides && P.sides[0] === w && P.sides[1] === h && P.cells.length === a); if (fits.length !== 1 || fits[0].k !== 'long') out.fails.push(s + ': fits ' + fits.length);
        const same = page.filter(P => P.cells.length === a); if (same.length < 3) out.fails.push(s + ': same-count ' + same.length);
        if (page.filter(P => P.cells.length !== a).length !== 1) out.fails.push(s + ': other count');
        if (new Set(page.map(P => P.name)).size !== page.length) out.fails.push(s + ': names');
        page.filter(P => P.k !== 'long').forEach(P => { if (!orMissLine(P, s)) out.fails.push(s + ': no line ' + P.k); });
        if (w >= h) out.fails.push(s + ': w >= h'); if (out.fails.length > 20) break; }
      return out; });
    want('G 10,000 seeds: one panel fits, at least two others of the same cells, a line for every wrong one', !G.fails.length, G.fails);
    want('G every gap size is used', Object.keys(G.gaps).length === 6 && Object.values(G.gaps).every(v => v > 1200), G.gaps); }

  // ---------------- H: typed words; the teacher's way only; the report
  await t.place('or01'); await t.idle();
  await t.type('look under bench'); want('H typed "look under bench"', /A loose stone/.test(await t.last()));
  await t.type('look in basket'); want('H typed "look in basket"', /dry reed|Splaywalks/i.test(await t.last()));
  await t.type('look behind pole'); want('H typed "look behind pole"', /marsh/i.test(await t.last()));
  await t.type('go north'); await t.idle(); await sleep(600); want('H typed "go north": to the marsh path', await p.evaluate(() => OR().room === 'or02'));
  await t.type('fly'); want('H fly away from the ship: not here', /back at Ironslate Landing/.test(await t.last()));
  await t.type('go west'); want('H the way to the reed beds: not yet', /Not yet/.test(await t.last()));
  { const rep = await p.evaluate(() => { showEnding(); const r = $('report').textContent; $('report').hidden = true; return r; }); want('H the Mission report shows Orrindell', /Orrindell: which panel is gone/.test(rep)); }
  { const sp = await p.evaluate(() => { S.mode = 'space'; S.at = 'geometrica'; SP.to = null; const out = []; const o = window.say; let got = ''; const f = x => { got = x; }; act('land orrindell'); return { mode: S.mode }; }); want('H no landing on Orrindell from space (preview only)', sp.mode !== 'orrindell', sp); }
  want('H no page errors in the play-through', !errs.length, errs.join(' | '));
  await b.close();
  console.log(`${n - bad.length} of ${n} checks passed`); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS'));
})().catch(e => { console.log(e); console.log('RESULT: FAIL'); process.exit(1); });
