// Chronosia life test (painted rooms thread, 29 November 2026): docs/rooms/chronosia.html
// Run from the repo root:  node checks/rooms_life_test.js [outdir]
// Checks: no moving thing (except the wisps, which are taps themselves) ever covers a must-tap box, over 3 minutes of
// sampled positions; the bird crosses, and sometimes backwards; leaves rise; calm and off; a wisp can be caught.
// Measures the page's own work per frame, normal and with the CPU slowed 4 times (a rough stand-in for an old iPad).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', 'docs');
const OUT = process.argv[2] || path.join(require('os').tmpdir(), 'gmq_life_pictures');
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' };
const server = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  await new Promise(r => server.listen(0, r));
  const URL = 'http://localhost:' + server.address().port + '/rooms/chronosia.html';
  const b = await chromium.launch();
  for (const [tag, vp] of [['ipad_sideways', { width: 1180, height: 745 }], ['ipad_upright', { width: 820, height: 1180 }], ['phone_sideways', { width: 844, height: 390 }]]) {
    const p = await b.newPage({ viewport: vp }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(URL); await p.waitForTimeout(1500);
    await p.evaluate(() => GMQLife.sendBird(true)); await p.waitForTimeout(3000);
    await p.screenshot({ path: path.join(OUT, `life_${tag}.png`) });
    ok(errs.length === 0, `${tag}: no errors`);
    await p.close();
  }
  const p = await b.newPage({ viewport: { width: 1180, height: 745 } });
  await p.goto(URL); await p.waitForTimeout(1200);
  // never cover a must-tap box: sample for about 3 minutes of page time (sped up by sampling often while the page runs)
  const coveredBy = new Set(); let covered = 0, samples = 0, backSeen = false, birdSeen = false, leafRose = false;
  let lastLeafY = null;
  for (let i = 0; i < 120; i++) {
    if (i % 20 === 0) await p.evaluate(k => GMQLife.sendBird(k % 40 === 0), i);
    const r = await p.evaluate(() => GMQLife.items.filter(it => it.kind !== 'wisp' && it.d.style.display !== 'none' && it.d.style.visibility !== 'hidden').map(it => {
      const b = GMQLife.boxOf(it); return { kind: it.kind, back: !!it.back, on: it.on, hit: GMQLife.hitsTap(b[0], b[1], b[2], b[3]), y: b[1] }; }));
    samples++; r.forEach(x => { if (x.hit) { covered++; coveredBy.add(x.kind); } if (x.kind === 'bird' && x.on) { birdSeen = true; if (x.back) backSeen = true; } });
    const leaf = r.find(x => x.kind === 'leaf'); if (leaf && lastLeafY !== null && leaf.y < lastLeafY) leafRose = true; if (leaf) lastLeafY = leaf.y;
    await p.waitForTimeout(250);
  }
  ok(covered === 0, `nothing moving covers the door (${samples} samples of every moving thing)${covered ? ': covered by ' + [...coveredBy].join(',') : ''}`);
  const lowBird = await p.evaluate(() => { const b = GMQLife.items.find(i => i.kind === 'bird'), top = Math.min(...GMQLife.SCENE.taps.map(t => t[1])); let bad = 0;
    for (let i = 0; i < 500; i++) { GMQLife.sendBird(); if (b.y + 46 > top) bad++;   /* the bird is 40 tall and bobs 6 */ } return bad; });
  ok(lowBird === 0, `500 birds sent: every one flies above every tap box (${lowBird} too low)`);
  ok(birdSeen && backSeen, 'the bird crosses the sky, and sometimes flies backwards');
  ok(leafRose, 'the leaves rise');
  const wispsInTaps = await p.evaluate(() => GMQLife.items.filter(it => it.kind === 'wisp').some(it => { const b = GMQLife.boxOf(it); return GMQLife.hitsTap(b[0], b[1], b[2], b[3]); }));
  ok(!wispsInTaps, 'no wisp floats over the door');
  const before = await p.evaluate(() => GMQLife.caught);
  const wb = await p.evaluate(() => { const it = GMQLife.items.find(i => i.kind === 'wisp'); const r = it.d.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await p.mouse.click(wb[0], wb[1]); await p.waitForTimeout(200);
  ok((await p.evaluate(() => GMQLife.caught)) === before + 1, 'a tap catches a wisp');
  await p.click('[data-life="calm"]'); await p.waitForTimeout(300);
  const calmMoving = await p.evaluate(() => GMQLife.items.filter(it => it.d.style.visibility !== 'hidden' && it.d.style.display !== 'none').map(i => i.kind));
  ok(calmMoving.every(k => k === 'cloud'), `calm: only the clouds move (${[...new Set(calmMoving)].join(',')})`);
  await p.click('[data-life="off"]'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => GMQLife.items.every(it => it.d.style.visibility === 'hidden')), 'off: nothing moves');
  await p.click('[data-life="on"]');
  // cost
  const stat = async () => p.evaluate(() => { const w = GMQLife.workTimes.slice().sort((a, b) => a - b), f = GMQLife.frameTimes.slice().sort((a, b) => a - b);
    return { n: w.length, wMed: w[w.length >> 1], w95: w[Math.floor(w.length * .95)], fMed: f[f.length >> 1], f95: f[Math.floor(f.length * .95)] }; });
  await p.evaluate(() => { GMQLife.workTimes.length = 0; GMQLife.frameTimes.length = 0; GMQLife.sendBird(); }); await p.waitForTimeout(5000);
  const s1 = await stat();
  const cdp = await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await p.evaluate(() => { GMQLife.workTimes.length = 0; GMQLife.frameTimes.length = 0; GMQLife.sendBird(); }); await p.waitForTimeout(5000);
  const s4 = await stat();
  const moving = await p.evaluate(() => GMQLife.items.filter(it => it.d.style.display !== 'none').length);
  console.log(`\nMEASURES (Chromium on Linux, not an iPad): ${moving} moving things.`);
  console.log(`  normal: the page's work per frame median ${s1.wMed.toFixed(2)} ms, 95th ${s1.w95.toFixed(2)} ms; frames median ${s1.fMed.toFixed(1)} ms, 95th ${s1.f95.toFixed(1)} ms (${s1.n} frames)`);
  console.log(`  CPU slowed 4x: work median ${s4.wMed.toFixed(2)} ms, 95th ${s4.w95.toFixed(2)} ms; frames median ${s4.fMed.toFixed(1)} ms, 95th ${s4.f95.toFixed(1)} ms (${s4.n} frames)`);
  await b.close(); server.close();
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})();
