// Version 115a: which pictures Tally Station loads. The game asks the browser to decode a tiny webp (Safari says no to
// canvas.toDataURL('image/webp') even when it shows webp, so iPads were loading the bigger jpg and png copies).
//   webp on:  the cadet picker and the station use .webp, and every picture loads
//   webp off: (the tiny webp fails to decode, as in a browser without webp) they use .jpg and .png, and every picture still loads
// The rooms piece decides for its own pictures (room backgrounds, cut-outs) with the same decode test (the painted rooms thread's d090588).
// Run: node checks/tally_webp_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = [];
const want = (l, ok, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + l + (!ok && x !== undefined ? ': ' + String(x).slice(0, 300) : '')); if (!ok) bad.push(l); };
(async () => { const b = await chromium.launch();
  for (const off of [false, true]) { const tag = off ? 'webp off' : 'webp on';
    const ctx = await b.newContext({ viewport: { width: 1180, height: 745 } }), p = await ctx.newPage(), errs = [], failed = [], pics = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => failed.push(r.url())); p.on('request', r => { if (/rooms\/img\//.test(r.url())) pics.push(r.url()); });
    await p.addInitScript(off => { window.GMQ_NO_CARDPOP = true; try { localStorage.setItem('gmq-flyin', 'off'); } catch (e) {}
      if (off) { const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src'); Object.defineProperty(HTMLImageElement.prototype, 'src', { configurable: true, get() { return d.get.call(this); },
        set(v) { if (/^data:image\/webp/.test(v)) { setTimeout(() => this.onerror && this.onerror(new Event('error')), 0); return; } d.set.call(this, v); } }); } }, off);
    await p.goto(FILE); await p.waitForTimeout(800);
    const pick = await p.evaluate(() => [...document.querySelectorAll('#cadpick img')].map(i => i.getAttribute('src')));
    want(`${tag}: the game's answer`, await p.evaluate(() => TWEBP.done && TWEBP.ok) === !off);
    want(`${tag}: the cadet picker's pictures are ${off ? '.png' : '.webp'}`, pick.length === 8 && pick.every(s => off ? /\.png$/.test(s) : /\.webp$/.test(s)), pick.join(' '));
    await p.click('#cadpick [data-cad="5"]'); await p.evaluate(() => { skipIntro(); goStardust(); }); await p.waitForTimeout(2500);
    await p.evaluate(() => { TS().room = 'entry'; save(); TALLY.api.refresh(); }); await p.waitForTimeout(1500);
    const imgs = await p.evaluate(() => [...document.querySelectorAll('#tallyview img')].filter(i => i.getAttribute('src')).map(i => ({ s: i.getAttribute('src'), w: i.naturalWidth, c: i.complete })));
    const broken = imgs.filter(i => i.c && !i.w);
    want(`${tag}: every picture on the station loads (${imgs.length} pictures)`, imgs.length > 5 && !broken.length && !failed.length, JSON.stringify(broken.slice(0, 3)) + ' ' + failed.slice(0, 3).join(' '));
    const kinds = [...new Set(pics.map(u => (u.match(/\.(\w+)$/) || [])[1]))];
    console.log(`     ${tag}: picture kinds requested from rooms/img: ${kinds.join(', ')}`); if (process.env.SHOWPNG) console.log(pics.filter(u => /png$/.test(u)).map(u => u.split('/').pop()).join(' '));
    want(`${tag}: the rooms piece asks for ${off ? 'no .webp at all' : '.webp pictures'} (its own check decodes the same tiny webp, since the painted rooms thread's d090588)`, off ? kinds.indexOf('webp') < 0 && kinds.indexOf('jpg') >= 0 : kinds.indexOf('webp') >= 0 && kinds.indexOf('jpg') < 0, kinds.join(', '));
    want(`${tag}: no page errors`, !errs.length, errs.join(' | '));
    await ctx.close(); }
  await b.close(); console.log('RESULT: ' + (bad.length ? 'FAIL' : 'PASS')); process.exit(bad.length ? 1 : 0); })();
