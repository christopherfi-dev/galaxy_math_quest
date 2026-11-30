// The cadet, alive (painted rooms thread, 30 November 2026). Run from the repo root:  node checks/rooms_alive_test.js [outdir]
// Checks, on Tally Station and on Chronosia: the legs move while walking (front/back: each leg lifts in turn; sides: the legs
// swing) and are still when standing; the cadet still stops exactly where it should; puffs of dust only on dusty ground, never
// more than four, and they take no taps; a tap on a thing behind the cadet still works; standing, the cadet breathes and now and
// then looks to one side without changing the saved way it faces; Reduce Motion and the switch give the plain glide; no errors;
// pictures at iPad sideways, iPad upright and phone; a frame strip; the cost on a CPU slowed 4 times.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'docs');
const OUT = process.argv[2] || path.join(require('os').tmpdir(), 'gmq_alive_pictures');
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const legs = () => { const c = GMQRooms.cadetEl(); const f = Object.keys(c).find(k => c[k].style.display !== 'none'), d = c[f]._cad;
  const wf = c[f]._wf ? c[f]._wf.findIndex(im => im.style.display !== 'none') : null;
  const side = !!d._legF, on = side ? d._legF.style.display !== 'none' : true;
  return { face: f, a: side ? null : d._legL.style.transform, b: side ? null : d._legR.style.transform, s: side && on ? d._legF.style.transform : null,
    knees: side ? [d._legF._knee.style.transform, d._legK._knee.style.transform] : [d._legL._knee.style.transform, d._legR._knee.style.transform], wf, all: d.style.transform }; };

(async () => {
  await new Promise(r => server.listen(0, r));
  const BASE = 'http://localhost:' + server.address().port + '/rooms/';
  const b = await chromium.launch();
  const errs = [];
  for (const [world, url, key] of [['Chronosia', BASE + '?world=chronosia', 'gmqRoomsTest_chrono_v1'], ['Tally Station', BASE + '?seed=3', 'gmqRoomsTest_v1']]) {   // the drawn steps were made from the old cadet
    const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); p.on('pageerror', e => errs.push(world + ': ' + e.message));
    await p.goto(url); await p.evaluate(k => localStorage.removeItem(k), key); await p.reload(); await p.waitForTimeout(700);
    const st = await p.evaluate(() => ({ x: GMQRooms.state.x, y: GMQRooms.state.y, room: GMQRooms.state.room }));
    // walk right (a side view), sample the legs
    const tgtX = st.x + 500, tgtY = st.y;
    await p.evaluate(([x, y]) => GMQRooms.walkTo(x, y), [tgtX, tgtY]);
    const seen = new Set(); let face = '';
    for (let i = 0; i < 12; i++) { await p.waitForTimeout(60); const l = await p.evaluate(legs.toString().replace(/^\(\) => /, '(()=>') + ')()'); face = l.face; seen.add('f' + l.wf); }
    ok(face === 'right' && seen.size === 4, `${world}: walking right, the drawn steps play: all four frames seen in 12 samples (${[...seen].join(',')})`);
    await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
    const end = await p.evaluate(() => [GMQRooms.state.x, GMQRooms.state.y]);
    const want = [tgtX, tgtY];
    ok(Math.abs(end[0] - want[0]) < 0.5 && Math.abs(end[1] - want[1]) < 0.5, `${world}: the cadet stops exactly where it was sent (${end.map(Math.round)})`);
    // walk towards the viewer (the front view): legs lift in turn
    await p.evaluate(([x, y]) => GMQRooms.walkTo(x, y), [tgtX, tgtY + 1]);   // turn
    await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
    await p.evaluate(([x, y]) => GMQRooms.walkTo(x, y), [tgtX - 20, tgtY - 160]);
    const lifts = { a: false, b: false }, backFrames = new Set();   // CV1 walks away with drawn frames (CW1-B); the old cadet with cut-out legs
    for (let i = 0; i < 12; i++) { await p.waitForTimeout(50); const l = await p.evaluate(legs.toString().replace(/^\(\) => /, '(()=>') + ')()');
      if (l.wf !== null && l.wf >= 0) backFrames.add(l.wf);
      if (l.a && /translateY\(-[1-9]/.test(l.a)) lifts.a = true; if (l.b && /translateY\(-[1-9]/.test(l.b)) lifts.b = true; }
    ok((lifts.a && lifts.b) || backFrames.size === 4, `${world}: walking away (the back view), ${backFrames.size ? 'the four drawn frames play (' + [...backFrames].sort().join(',') + ')' : 'each leg lifts in turn'}`);
    await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
    await p.waitForTimeout(200);
    const still = await p.evaluate(legs.toString().replace(/^\(\) => /, '(()=>') + ')()');
    ok(!still.a && !still.b && !still.s && (!still.all || /scaleY/.test(still.all)), `${world}: standing, the legs are still (only breathing: "${still.all}")`);
    // walking left: the same frames, mirrored
    await p.evaluate(([x, y]) => GMQRooms.walkTo(x, y), [tgtX - 400, tgtY - 160]); await p.waitForTimeout(300);
    const lf = await p.evaluate(legs.toString().replace(/^\(\) => /, '(()=>') + ')()');
    ok(lf.face === 'left' && lf.wf !== null && /scaleX\(-1\)/.test(lf.all), `${world}: walking left plays the same drawn steps, mirrored ("${lf.all}")`);
    await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
    await p.evaluate(([x, y]) => GMQRooms.walkTo(x, y), [tgtX, tgtY - 160]); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
    // idle look: force the timer, check the saved face does not change
    const look = await p.evaluate(async () => { const A = GMQRooms.ALIVE, f0 = GMQRooms.state.face; A.idle = 0; A.lookNext = 0.2; await new Promise(r => setTimeout(r, 400));
      const during = A.look; return { f0, during, f1: GMQRooms.state.face }; });
    ok(look.during && look.during !== look.f0 && look.f1 === look.f0, `${world}: standing, the cadet looks ${look.during} and back; its saved way (${look.f0}) is unchanged`);
    // puffs
    const puffs = await p.evaluate(() => ({ n: document.querySelectorAll('.puff').length, events: [...document.querySelectorAll('.puff')].every(d => getComputedStyle(d).pointerEvents === 'none'), dust: !!GMQRooms.ROOMS[GMQRooms.state.room].dust }));
    ok(puffs.dust ? (puffs.n >= 1 && puffs.n <= 4 && puffs.events) : puffs.n === 0, `${world}: dust puffs ${puffs.dust ? 'on dusty ground: ' + puffs.n + ' (at most 4), taking no taps' : 'none indoors'}`);
    // the cadet takes no taps
    const pe = await p.evaluate(() => Object.values(GMQRooms.cadetEl()).every(d => getComputedStyle(d).pointerEvents === 'none'));
    ok(pe, `${world}: the cadet takes no taps (a tap goes to what is behind it)`);
    // the switch: drawn steps -> cut-out legs -> plain -> drawn steps
    await p.click('#aliveBtn'); await p.evaluate(([x, y]) => GMQRooms.walkTo(x, y), [st.x, st.y - 160]); await p.waitForTimeout(150);   // 500 to the left: a side view
    const cutSeen = new Set(); for (let i = 0; i < 8; i++) { await p.waitForTimeout(50); const l = await p.evaluate(legs.toString().replace(/^\(\) => /, '(()=>') + ')()'); cutSeen.add(l.s); }
    ok([...cutSeen].filter(Boolean).length >= 3, `${world}: the switch's second state: the cut-out legs swing (${cutSeen.size} poses)`);
    await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
    await p.click('#aliveBtn'); await p.evaluate(([x, y]) => GMQRooms.walkTo(x, y), [st.x, st.y]); await p.waitForTimeout(250);
    const plain = await p.evaluate(legs.toString().replace(/^\(\) => /, '(()=>') + ')()');
    ok(!plain.a && !plain.b && !plain.s && (plain.wf === null || plain.wf === 1 || plain.wf === -1), `${world}: the third state gives the plain glide (one still picture)`);
    await p.click('#aliveBtn'); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
    await p.close();
  }
  // a tap on a thing behind the cadet still works (Chronosia: the burrow, with the cadet standing in front of it)
  {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '?world=chronosia'); await p.evaluate(() => localStorage.removeItem('gmqRoomsTest_chrono_v1')); await p.reload(); await p.waitForTimeout(600);
    await p.evaluate(() => GMQRooms.walkTo(1650, 830)); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
    const r = await p.evaluate(() => { const c = GMQRooms.cadetEl(); const d = Object.values(c).find(x => x.style.display !== 'none').getBoundingClientRect(); return [d.left + d.width / 2, d.top + d.height * 0.8]; });
    await p.mouse.click(r[0], r[1]); await p.waitForTimeout(300); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 }); await p.waitForTimeout(200);
    ok((await p.textContent('#say')).includes('burrow'), 'a tap on the cadet, standing in front of the burrow, reaches the burrow');
    await p.close();
  }
  // Reduce Motion
  {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 }, reducedMotion: 'reduce' }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '?world=chronosia'); await p.evaluate(() => localStorage.removeItem('gmqRoomsTest_chrono_v1')); await p.reload(); await p.waitForTimeout(600);
    await p.evaluate(() => GMQRooms.walkTo(1500, 880)); await p.waitForTimeout(400);
    const l = await p.evaluate(legs.toString().replace(/^\(\) => /, '(()=>') + ')()');
    const n = await p.evaluate(() => document.querySelectorAll('.puff').length);
    ok(!l.s && !l.a && !l.b && (!l.all || l.all === 'scaleX(-1) ') && (l.wf === null || l.wf === 1 || l.wf === -1) && n === 0, 'Reduce Motion: the plain glide (one still picture), no dust, no breathing');
    await p.close();
  }
  // the cadet is Stardust's CV1 in all four views; with it, the side views use the cut-out legs (CW1 was drawn from another cadet)
  {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '?world=chronosia&cadet=cv1'); await p.evaluate(() => localStorage.removeItem('gmqRoomsTest_chrono_v1')); await p.reload(); await p.waitForTimeout(800);
    const srcs = await p.evaluate(() => { const c = GMQRooms.cadetEl(); return Object.keys(c).map(f => [...c[f].querySelectorAll('img')].filter(i => !i.classList.contains('wf')).map(i => i.src.split('/').pop().split('.')[0])[0]); });
    ok(srcs.every((s, i) => s === 'cadet_1_' + ['front', 'back', 'left', 'right'][i]), `the default cadet is CV1 from all four sides (${srcs.join(', ')})`);
    const frames = await p.evaluate(() => { const c = GMQRooms.cadetEl(); return Object.keys(c).map(f => c[f]._wf ? c[f]._wf.map(i => i.src.split('/').pop().split('.')[0]).join('+') : 'cut-out'); });
    ok(/cadet_1_walk_F_1/.test(frames[0]) && /cadet_1_walk_B_1/.test(frames[1]) && /cadet_1_walk_R_1/.test(frames[2]) && /cadet_1_walk_R_1/.test(frames[3]),
       `CV1 walks with its own drawn steps from the front (CW1-F), the back (CW1-B) and the sides (CW1-R) (${frames.map(f => f.split('+')[0]).join(', ')})`);
    await p.close();
  }
  // cadets 2 to 8 (?cadet=N): each shows its own four views; a direction with a walk sheet plays its own drawn frames, the rest keep the cut-out legs
  {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '?seed=3'); await p.evaluate(() => localStorage.removeItem('gmqRoomsTest_v1'));
    const sheets = await p.evaluate(() => { const m = document.documentElement.innerHTML.match(/var CADET_WALKS = (\{[^;]*\});/); return m ? m[1] : '{}'; });
    const W = Function('return ' + sheets)();
    for (let n = 2; n <= 8; n++) {
      await p.evaluate(() => localStorage.removeItem('gmqRoomsTest_v1')); await p.goto(BASE + '?seed=3&cadet=' + n); await p.waitForTimeout(500);   // each cadet from the room's start
      const r = await p.evaluate(() => { const c = GMQRooms.cadetEl(); return Object.keys(c).map(f => [[...c[f].querySelectorAll('img')].filter(i => !i.classList.contains('wf')).map(i => i.src.split('/').pop().split('.')[0])[0],
        c[f]._wf ? c[f]._wf.map(i => i.src.split('/').pop().split('.')[0]).join('+') : 'cut-out']); });
      const want = ['front', 'back', 'left', 'right'].map(f => { const d = { front: 'F', back: 'B', left: 'R', right: 'R' }[f]; return (W[n] || {})[d] ? [1, 2, 3, 4].map(i => `cadet_${n}_walk_${d}_${i}`).join('+') : 'cut-out'; });
      ok(r.every((v, i) => v[0] === `cadet_${n}_${['front', 'back', 'left', 'right'][i]}` && v[1] === want[i]),
         `cadet ${n}: its own four views, and ${want.every(w => w === 'cut-out') ? 'the cut-out legs everywhere (no walk sheet yet)' : 'its drawn steps where a sheet is in (' + r.map(v => v[1] === 'cut-out' ? 'cut-out' : v[1].split('+')[0]).join(', ') + ')'}`);
      if (W[n] && W[n].R) {      // walking right plays all four of its frames
        const st = await p.evaluate(() => [GMQRooms.state.x, GMQRooms.state.y]); await p.evaluate(([x, y]) => GMQRooms.walkTo(x + 500, y), st);
        const seen = new Set(); for (let i = 0; i < 12; i++) { await p.waitForTimeout(60); seen.add(await p.evaluate(() => { const c = GMQRooms.cadetEl().right; return c.style.display !== 'none' && c._wf ? c._wf.findIndex(im => im.style.display !== 'none') : -1; })); }
        ok([0, 1, 2, 3].every(k => seen.has(k)), `cadet ${n}: walking right, all four of its drawn frames play (${[...seen].sort().join(',')})`);
        await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
      }
    }
    await p.close();
  }
  // CV1's cut-out walk: each leg on its own, in opposite phase, the knee bending in turn; no whole-body lean or rocking
  {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '?world=chronosia&cadet=cv1'); await p.evaluate(() => localStorage.removeItem('gmqRoomsTest_chrono_v1')); await p.reload(); await p.waitForTimeout(800);
    await p.click('#aliveBtn');   // the cut-out legs (the fallback): drawn steps -> cut-out
    const sample = async (x, y) => { await p.evaluate(([x, y]) => GMQRooms.walkTo(x, y), [x, y]); const out = [];
      for (let i = 0; i < 14; i++) { await p.waitForTimeout(45); out.push(await p.evaluate(() => { const c = GMQRooms.cadetEl(); const f = Object.keys(c).find(k => c[k].style.display !== 'none'), d = c[f]._cad;
        const num = s => +((/(-?[\d.]+)/.exec(s || '') || [0, 0])[1]);
        return d._legF ? { side: true, a: num(d._legF.style.transform), b: num(d._legK.style.transform), ka: num(d._legF._knee.style.transform), kb: num(d._legK._knee.style.transform), body: d.style.transform }
                       : { side: false, a: num(d._legL.style.transform), b: num(d._legR.style.transform), ka: num(d._legL._knee.style.transform), kb: num(d._legR._knee.style.transform), body: d.style.transform }; })); }
      await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 }); return out; };
    const side = await sample(1600, 880);
    const opp = side.filter(s => Math.abs(s.a) > 2).every(s => Math.sign(s.a) === -Math.sign(s.b));
    ok(side[0].side && opp && side.some(s => s.ka !== 0) && side.some(s => s.kb !== 0) && side.every(s => !/rotate|skew/.test(s.body)),
       `CV1 from the side: the two legs swing in opposite phase, each knee bends in turn, and the body does not lean (${side.length} samples)`);
    await p.evaluate(() => GMQRooms.walkTo(1000, 600)); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 20000 });
    const front = await sample(1000, 960);
    const turns = front.filter(s => !s.side);
    ok(turns.length > 5 && turns.some(s => s.a < -1) && turns.some(s => s.b < -1) && turns.every(s => !(s.a < -1 && s.b < -1)) && turns.every(s => !/rotate/.test(s.body)),
       `CV1 from the front: one leg lifts while the other stands, never both; no rocking (${turns.length} samples)`);
    await p.close();
  }
  // the cadet lit by the scene: never darker than the minimum, anywhere on any floor; the rock in front when the cadet is behind it
  for (const [world, url, key] of [['Chronosia', BASE + '?world=chronosia', 'gmqRoomsTest_chrono_v1'], ['Tally Station', BASE + '?seed=3', 'gmqRoomsTest_v1']]) {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(url); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const G = GMQRooms, out = { n: 0, low: [], min: 9, max: 0 };
      for (const id in G.ROOMS) { const R = G.ROOMS[id]; if ((R.world || 'station') !== G.WORLD) continue;
        for (let y = 560; y <= 990; y += 40) for (let x = 40; x <= 1960; x += 80) { if (!G.walkable(R, x, y)) continue;
          const st = G.state, room0 = st.room; st.room = id; const s = G.floorRGB(id, x, y, G.depthH(R, y)); st.room = room0;
          if (!s) continue; const m = G.lightMul(s, false); out.n++; out.min = Math.min(out.min, m[3]); out.max = Math.max(out.max, m[3]); if (m[3] < G.LIGHT.min - 1e-6) out.low.push(id + '@' + x + ',' + y); } }
      return out; });
    ok(r.n > 100 && r.low.length === 0, `${world}: the cadet's light, over ${r.n} floor points in every room, is never below the minimum ${0.62} (from ${r.min.toFixed(2)} to ${r.max.toFixed(2)})`);
    await p.close();
  }
  {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 } }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '?world=chronosia'); await p.evaluate(() => { const s = GMQRooms.state; s.room = 'cave'; s.x = 1600; s.y = 640; s.face = 'back'; localStorage.setItem('gmqRoomsTest_chrono_v1', JSON.stringify(s)); }); await p.reload(); await p.waitForTimeout(1200);
    const z = await p.evaluate(() => { const fr = [...document.querySelectorAll('[data-room="cave"] .front')].map(d => +d.style.zIndex), c = Object.values(GMQRooms.cadetEl()).find(d => d.style.display !== 'none');
      return { fronts: fr, cadet: +c.style.zIndex, filter: c._cad.style.filter }; });
    ok(z.fronts.length === 2 && z.fronts[0] > z.cadet, `behind the flat rock, the painted rock is drawn over the cadet (rock ${z.fronts[0]}, cadet ${z.cadet})`);
    ok(/lf-cadet/.test(z.filter), 'the cadet is lit by the scene (its colour matrix is on)');
    await p.click('#lightBtn'); await p.waitForTimeout(200);
    const off = await p.evaluate(() => Object.values(GMQRooms.cadetEl()).find(d => d.style.display !== 'none')._cad.style.filter);
    ok(!/lf-cadet/.test(off), `the switch turns the scene light off (as before: "${off}")`);
    await p.close();
  }
  // pictures and a frame strip
  for (const [tag, vp] of [['ipad_sideways', { width: 1180, height: 745 }], ['ipad_upright', { width: 820, height: 1180 }], ['phone_sideways', { width: 844, height: 390 }]]) {
    const p = await b.newPage({ viewport: vp }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '?world=chronosia'); await p.evaluate(() => localStorage.removeItem('gmqRoomsTest_chrono_v1')); await p.reload(); await p.waitForTimeout(600);
    await p.evaluate(() => GMQRooms.walkTo(1500, 880)); await p.waitForTimeout(700);
    await p.screenshot({ path: path.join(OUT, `alive_${tag}.png`) });
    if (tag === 'ipad_sideways') for (let i = 0; i < 8; i++) {
      const r = await p.evaluate(() => { const c = GMQRooms.cadetEl(); const d = Object.values(c).find(x => x.style.display !== 'none').getBoundingClientRect(); return [d.left, d.top, d.width, d.height]; });
      await p.screenshot({ path: path.join(OUT, `alive_strip_${i}.png`), clip: { x: r[0] - 30, y: r[1] - 10, width: r[2] + 60, height: r[3] + 25 } }); await p.waitForTimeout(60);
    }
    await p.close();
  }
  ok(errs.length === 0, `no page errors${errs.length ? ': ' + errs.join(' | ') : ''}`);
  // cost
  {
    const p = await b.newPage({ viewport: { width: 1180, height: 745 } });
    await p.goto(BASE + '?world=chronosia'); await p.evaluate(() => localStorage.removeItem('gmqRoomsTest_chrono_v1')); await p.reload(); await p.waitForTimeout(600);
    const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const run = async () => { await p.evaluate(() => { GMQRooms.frameTimes.length = 0; GMQRooms.workTimes.length = 0; });
      for (const x of [1600, 400, 1500, 500]) { await p.evaluate(x => GMQRooms.walkTo(x, 880), x); await p.waitForFunction(() => !GMQRooms.walking, null, { timeout: 30000 }); }
      return p.evaluate(() => { const w = GMQRooms.workTimes.slice().sort((a, c) => a - c), f = GMQRooms.frameTimes.slice().sort((a, c) => a - c);
        return { n: f.length, wMed: w[w.length >> 1], w95: w[Math.floor(w.length * .95)], f95: f[Math.floor(f.length * .95)] }; }); };
    const on = await run(); await p.click('#aliveBtn'); await p.click('#aliveBtn'); const off = await run();
    console.log(`\nMEASURES (Chromium on Linux, CPU slowed 4x; not an iPad): the page's work per frame while walking, alive median ${on.wMed.toFixed(2)} ms, 95th ${on.w95.toFixed(2)} ms, frames 95th ${on.f95.toFixed(1)} ms; plain median ${off.wMed.toFixed(2)} ms, 95th ${off.w95.toFixed(2)} ms, frames 95th ${off.f95.toFixed(1)} ms.`);
    ok(on.f95 < 20, 'alive: frames stay at 60 a second on the slowed CPU');
    await p.close();
  }
  console.log('pictures in ' + OUT);
  await b.close(); server.close();
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})();
