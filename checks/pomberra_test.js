// Version 137: Pomberra, slice 1 (design/numerix_planet/SLICE_1.md, its acceptance checks), at 1180x745, 820x1180 and a phone (390x844).
//   - Teacher > Go to Pomberra lands on PM01; every screen is a placeholder, marked "placeholder"; the five screens walk; no page errors
//   - N1, the order: Gisla's lines first; the message fills the picture with f family marks and no number; a quiet "Show me"; each miss line
//     (f, 10, f + 10, f × 10 × p, other) says what that answer did; a second miss brings "Do one together": Fenn's hay stalls, done together, then back;
//     only 10 × f is right; the message goes in the Bag
//   - N2, fill a crate: the rake and the basket; each tap rakes one cluster; at the crate, too few fills those cells and leaves the rest empty;
//     too many fills the crate, says the pods left over, and tips them back (nothing lost); only C ÷ p ends it; the nest box, done together
//   - leaving mid-N2, and closing and opening the game, keep the basket and the crate; the seed gives the same numbers after a reload
//   - no picture or line shows T, C or C ÷ p before the child answers; the way to PM05 is shut, with its line
//   - the crate full: "array" goes in the word book (the word after the child has done it); the moss tears
//   - python3 -I checks/pomberra_numbers_check.py passes
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/pomberra_test.js [folder for pictures]
const { chromium } = require('playwright'); const path = require('path'); const { execFileSync } = require('child_process');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), SHOTS = process.argv[2], bad = [];
const want = (l, ok, x) => { if (!ok) { bad.push(l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 300) : '')); console.log('FAIL ' + l); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  try { const o = execFileSync('python3', ['-I', path.join(__dirname, 'pomberra_numbers_check.py')]).toString(); want('the numbers check passes', /PASS/.test(o), o.slice(-200)); } catch (e) { want('the numbers check passes', false, String(e.stdout || e).slice(-200)); }
  const b = await chromium.launch(), errs = [];
  for (const [nm, W, H] of [['sideways', 1180, 745], ['upright', 820, 1180], ['phone', 390, 844]]) {
    const c = await b.newContext({ viewport: { width: W, height: H } }), p = await c.newPage(); p.on('pageerror', e => errs.push(nm + ': ' + e.message));
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto(FILE); await sleep(600); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1500 }); } catch (e) {}
    const L = s => `${nm}: ${s}`, shot = async n => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, `pom_${n}_${W}.png`) }); };
    const btn = async re => { const ok = await p.evaluate(src => { const r = new RegExp(src); const x = [...document.querySelectorAll('#toy button')].find(e => r.test(e.textContent)); if (x) x.click(); return !!x; }, re.source); await sleep(220); return ok; };
    const last = () => p.evaluate(() => (lines[lines.length - 1] || {}).text || ''), msg = () => p.evaluate(() => (($('msg') || {}).textContent || '').trim());
    const go = r => p.evaluate(r => { const P = PB(), R = POM.api.ROOMS[r]; P.room = r; P.x = R.start.x; P.y = R.start.y; POM.api.place(r, P.x, P.y, R.start.face); POM.sig = ''; closeToy(); }, r);
    const phSeen = new Set(), phCheck = async () => { await sleep(350); const r = await p.evaluate(() => { const id = PB().room, el = POM.api.roomEls[id], im = el ? [...el.querySelectorAll('img.bg')] : []; return { id, ok: im.length > 0 && im.every(i => /^data:/.test(i.src) && /placeholder/.test(decodeURIComponent(i.src))) }; }); if (r.ok) phSeen.add(r.id); };
    const settle = () => p.evaluate(() => { try { while (READ.open) readOk(true); } catch (e) {} });
    await p.evaluate(() => { skipIntro(); }); await sleep(300); await p.click('#t_pom').catch(() => p.evaluate(() => goPomberra())); await sleep(1800); await settle();
    want(L('Teacher > Go to Pomberra lands on the landing shelf'), await p.evaluate(() => S.mode === 'pomberra' && PB().room === 'pm01'));
    const N = await p.evaluate(() => pmNums());
    await phCheck(); await shot('1_landing');
    // the way to PM05 is shut, with its line
    await go('pm04'); await sleep(500); await phCheck(); await p.evaluate(() => pmSpot('ramp')); await sleep(200); want(L('the ramp to PM05 is up, with its line'), /ramp is up until there's a load to carry/.test(await last()), await last());
    await p.evaluate(() => { closeToy(); act('go right'); }); await sleep(200); want(L('"go right" in the barn says the same'), /ramp is up/.test(await last()), await last());
    await go('pm06'); await sleep(400); await phCheck(); await shot('2_packing'); await go('pm03'); await sleep(400); await phCheck(); await shot('3_terraces');
    // ---- N1
    await go('pm02'); await sleep(800);
    await phCheck(); want(L('every screen is a placeholder, marked "placeholder" (each checked on arrival)'), phSeen.size === 5, [...phSeen]); await p.evaluate(() => pmSpot('gisla')); await sleep(200); await btn(/Talk to Gisla/);
    const said = []; for (let i = 0; i < 4; i++) { said.push(await last()); if (!(await btn(/^Go on$/))) break; } said.push(await last());
    want(L('Gisla tells the story reason before the maths: the orchard, the message, the pod, the marks'), /orchard rotted/.test(said.join(' ')) && /One pod in a hole, one tree/.test(said.join(' ')) && /Count them for me: how many pods do we send/.test(said.join(' ')), said);
    want(L('nothing Gisla says gives the order'), !said.some(t => new RegExp(`\\b${N.T}\\b`).test(t)), said);
    await btn(/Look at the message/); await sleep(300);
    const n1 = await p.evaluate(() => { const s = document.querySelector('#pmjob .tmj-svg'); return { open: !!s && !$('pmjob').hidden, digits: s ? /\d/.test(s.textContent) : true, marks: s ? s.querySelectorAll('g[stroke-width="12"]').length : 0, show: $('hxshow') && $('hxshow').textContent, quiet: $('hxshow') && $('hxshow').classList.contains('quiet') }; });
    want(L('N1: the message fills the picture, with one mark for each family and no number on it'), n1.open && !n1.digits && n1.marks === N.f, n1);
    want(L('N1: a quiet "Show me"'), n1.show === 'Show me' && n1.quiet, n1);
    await shot('4_message');
    const tryN1 = async v => { await p.fill('#pmn', String(v)); await p.click('#try'); await sleep(250); return msg(); };
    const M = [[N.f, /one pod for each family/], [10, /one family's row/], [N.f + 10, /one more row/], [N.f * 10 * N.p, /whole cluster in every hole/], [N.T + 1, /not the whole order/]];
    let first = true; for (const [v, re] of M) { const m = await tryN1(v); want(L(`N1: ${v} says what that answer did`), re.test(m), m);
      if (first) { first = false; want(L('N1: one miss: still only "Show me"'), await p.evaluate(() => $('hxshow').textContent === 'Show me')); }
      else if (v === 10) { want(L('N1: a second miss: "Do one together", under the line, with the offer'), await p.evaluate(() => $('hxshow').textContent === 'Do one together' && !!document.querySelector('#toy .hxoffer'))); await shot('5_offer'); } }
    await p.evaluate(() => $('hxshow').click()); await sleep(300); want(L('N1 help: Fenn\'s hay stalls, I do first, in the picture'), await p.evaluate(() => HXNOW && HXNOW.key === 'stalls' && HXNOW.who === 'i' && !$('pmjob').hidden));
    await shot('6_stalls'); await p.click('#hxnext'); await sleep(200); await p.fill('#hxn', '25'); await p.click('#hxok'); await sleep(200);
    want(L('N1 help: a wrong answer in "we do" gets help'), await p.evaluate(() => HXNOW.who === 'we' && /Not 25/.test($('hxmsg').textContent)));
    await p.fill('#hxn', '20'); await p.click('#hxok'); await sleep(200); await p.fill('#hxn', '30'); await p.click('#hxok'); await sleep(200);
    want(L('N1 help: I do, we do, you do, then its way back'), await p.evaluate(() => HXNOW && HXNOW.who === 'end')); await p.click('#hxgo'); await sleep(300);
    want(L('N1: back to the message, the offer waits for two more misses'), await p.evaluate(() => POM.job && POM.job.kind === 'n1' && $('hxshow').textContent === 'Show me'));
    await tryN1(N.T); want(L('N1: only 10 × f is right; the message goes in the Bag'), await p.evaluate(() => PB().n1.done && pmHas('message') && !POM.job));
    // ---- N2
    await p.evaluate(() => pmSpot('rake')); await sleep(150); await btn(/Take the rake/); await p.evaluate(() => pmSpot('basket')); await sleep(150); await btn(/Take the basket/);
    want(L('N2: the rake and the basket are taken'), await p.evaluate(() => pmHas('rake') && pmHas('basket')));
    const q = N.C / N.p; for (let i = 0; i < q - 1; i++) { await p.evaluate(() => pmSpot('cluster')); await sleep(120); await btn(/Rake it down/); }
    want(L('N2: each tap rakes one cluster into the basket'), await p.evaluate(q => PB().n2.basket === q - 1, q));
    await go('pm04'); await sleep(500); await p.evaluate(() => pmSpot('tamsin')); await sleep(150); await btn(/Talk to Tamsin/);
    const ts = []; for (let i = 0; i < 4; i++) { ts.push(await last()); if (!(await btn(/^Go on$/))) break; } ts.push(await last());
    want(L('N2: Tamsin names the crate by its rows, and never its cells'), ts.some(t => new RegExp(`${N.R} rows of five`).test(t)) && !ts.some(t => new RegExp(`\\b${N.C}\\b`).test(t)), ts);
    await btn(/Look at the crate/); await sleep(300); await shot('7_crate');
    want(L('N2: the crate fills the picture: its cells, no number'), await p.evaluate(() => !$('pmjob').hidden && !/\d/.test(document.querySelector('#pmjob .tmj-svg').textContent)));
    await p.click('#try'); await sleep(Math.max(1500, N.C * 130)); let m = await msg();
    want(L(`N2: too few: those cells fill, the rest stay empty`), new RegExp(`filled ${(q - 1) * N.p} cells\\. ${N.p} ${N.p === 1 ? 'is' : 'are'} still empty`).test(m) && await p.evaluate(x => PB().n2.crate === x && PB().n2.basket === 0, (q - 1) * N.p), m);
    // leave, and close and open the game: the crate and the numbers are kept
    await p.click('#leave'); await sleep(200); await sleep(600); await p.reload(); await sleep(1800); await settle();
    const back = await p.evaluate(() => ({ mode: S.mode, crate: PB().n2.crate, nums: pmNums(), room: PB().room }));
    want(L('closing and opening keeps the crate, and the same numbers'), back.mode === 'pomberra' && back.crate === (q - 1) * N.p && JSON.stringify(back.nums) === JSON.stringify(N), back);
    await go('pm02'); await sleep(400); for (let i = 0; i < 2; i++) { await p.evaluate(() => pmRakeCluster()); await sleep(120); } await p.evaluate(() => closeToy());
    await go('pm04'); await sleep(400); await p.evaluate(() => pmCrateOpen()); await sleep(300); want(L('N2: the basket is kept'), await p.evaluate(() => PB().n2.basket === 2));
    const cr0 = await p.evaluate(() => PB().n2.crate); await p.click('#try'); await sleep(120); await p.evaluate(() => pmLeaveJob()); await sleep(300);
    want(L('N2: stepping back mid-pour keeps the basket'), await p.evaluate(c => PB().n2.basket === 2 && PB().n2.crate === c, cr0), await p.evaluate(() => PB().n2));
    await p.evaluate(() => pmCrateOpen()); await sleep(300);
    await p.click('#try'); await sleep(Math.max(1500, N.C * 130)); m = await msg();
    want(L('N2: too many: the crate fills, the pods left over are said, and tipped back (nothing lost)'), new RegExp(`full and ${N.p} pods? (is|are) left over`).test(m) && await p.evaluate(q => PB().n2.crate === 0 && PB().n2.basket === q + 1, q), m);
    want(L('N2: a second miss brings "Do one together"'), await p.evaluate(() => $('hxshow') && $('hxshow').textContent === 'Do one together'));
    await p.evaluate(() => $('hxshow').click()); await sleep(300); const nest = await p.evaluate(() => ({ key: HXNOW && HXNOW.key, n: HX().ex.nest.n }));
    want(L('N2 help: the nest box; its pairs are never the child\'s clusters, its hollows never the crate'), nest.key === 'nest' && nest.n[0] * nest.n[1] / 2 !== q && nest.n[0] * nest.n[1] !== N.C, nest);
    await sleep(900); want(L('N2 help: the nest box fills the picture (no crate timer draws over it)'), await p.evaluate(() => !!document.querySelector('#pmjob #hxpic') && !$('pmjob').hidden));
    await shot('8_nest'); await p.click('#hxnext'); await sleep(200); await p.fill('#hxn', '4'); await p.click('#hxok'); await sleep(200); await p.fill('#hxn', String(nest.n[0] * nest.n[1] / 2)); await p.click('#hxok'); await sleep(200);
    want(L('N2 help: done together, then its way back'), await p.evaluate(() => HXNOW && HXNOW.who === 'end')); await p.click('#hxgo'); await sleep(300);
    await p.click('#pmout'); await sleep(200); want(L('N2: a cluster can be taken out'), await p.evaluate(q => PB().n2.basket === q, q));
    await p.click('#try'); await sleep(Math.max(1500, N.C * 130) + 400);
    want(L('N2: only C ÷ p fills it exactly: "Full. Not a rattle."; "array" goes in the word book'), await p.evaluate(() => PB().n2.done && S.words && !!S.words.array) && /Not a rattle/.test(await p.evaluate(() => $('toy').innerText)));
    await shot('9_full'); await btn(/^Go on$/); const end = []; for (let i = 0; i < 3; i++) { end.push(await last()); if (!(await btn(/^Go on$/))) break; } end.push(await last());
    want(L('the end: the moss tears; Tamsin sets up the next jobs'), await p.evaluate(() => PB().f.mossTorn) && /The moss tears/.test(end.join(' ')) && /how many crates/.test(end.join(' ')), end);
    await shot('10_end');
    want(L('the teacher\'s record has both jobs'), await p.evaluate(() => S.log.some(l => l.what === 'Pomberra: the order') && S.log.some(l => l.what === 'Pomberra: fill a crate')));
    await c.close(); }
  want('no page errors', !errs.length, errs.slice(0, 3));
  await b.close(); console.log(bad.length ? `FAULTS (${bad.length}):\n  ` + bad.join('\n  ') : 'Pomberra, slice 1: every acceptance check passes, at three sizes.');
  console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0);
})();
