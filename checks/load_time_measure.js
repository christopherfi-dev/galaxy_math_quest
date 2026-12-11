// Load time on a busy school network (the main thread's ask, 11 December): 14 iPads share one connection.
// Throttled to about 1.5 Mbps down, 0.75 Mbps up, 150 ms round trip, and a CPU 4 times slower; every run from a cold cache.
// Served locally with gzip for text (as GitHub Pages serves it). Nothing outside this machine is contacted: every other host is blocked.
// For each place: time to the first picture, time to the first tap that works, and every picture the place loads (size, and when it finished).
// Run: NODE_PATH=/opt/node-tools/node_modules [DPR=2] [ONLY=Tally,Tamber] node checks/load_time_measure.js [out.json]   (DPR=2 is an iPad's screen: the painted worlds then load their 2360-wide pictures)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.resolve(__dirname, '..'), OUT = process.argv[2] || '/tmp/load_time.json';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => { const u = decodeURIComponent(req.url.split('?')[0]), f = path.join(ROOT, u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  const ext = path.extname(f).toLowerCase(), type = TYPES[ext] || 'application/octet-stream', body = fs.readFileSync(f), text = /^text|json|svg|javascript/.test(type);
  if (text && /gzip/.test(req.headers['accept-encoding'] || '')) { res.writeHead(200, { 'Content-Type': type, 'Content-Encoding': 'gzip', 'Cache-Control': 'max-age=600' }); return res.end(zlib.gzipSync(body)); }
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': body.length, 'Cache-Control': 'max-age=600' }); res.end(body); });
const NET = { offline: false, latency: 150, downloadThroughput: 1.5e6 / 8, uploadThroughput: 0.75e6 / 8 }, CPU = 4;
// [name, page, how to enter it after the page is up (null: the page's own first screen), a tap that works: an act() that answers]
const PLACES = [
  ['class link: first screen', 'docs/index.html', null, 'look'],
  ['game: first screen (station)', 'prototypes/kis_station_sketch.html', null, 'look'],
  ['station, after the intro', 'prototypes/kis_station_sketch.html', 'skipIntro()', 'look'],
  ['Voltara', 'prototypes/kis_station_sketch.html', 'skipIntro(); goVoltara()', 'look'],
  ['Tally Station', 'prototypes/kis_station_sketch.html', 'skipIntro(); S.storyTold = true; goStardust()', 'look'],
  ['Chronosia', 'prototypes/kis_station_sketch.html', 'skipIntro(); goChronosia()', 'look'],
  ['Xylophora', 'prototypes/kis_station_sketch.html', 'skipIntro(); goXylophora()', 'look'],
  ['Brindaro', 'prototypes/kis_station_sketch.html', 'skipIntro(); goLengthar()', 'look'],
  ['Tamber', 'prototypes/kis_station_sketch.html', 'skipIntro(); goTamber()', 'look'],
  ['Orrindell', 'prototypes/kis_station_sketch.html', 'skipIntro(); goOrrindell()', 'look'],
  ['Ossaline', 'prototypes/kis_station_sketch.html', 'skipIntro(); goOssaline()', 'look'],
  ['a small world', 'prototypes/kis_station_sketch.html', "skipIntro(); S.ended = true; landWorld('A')", 'look'] ];
(async () => { await new Promise(r => server.listen(0, '127.0.0.1', r)); const PORT = server.address().port, BASE = `http://127.0.0.1:${PORT}/`;
  const b = await chromium.launch(), out = [];
  const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;      /* [144.4] ONLY=Tamber,Ossaline: only the places whose names start so */
  for (const [name, page, enter, tap] of PLACES.filter(x => !ONLY || ONLY.some(o => x[0].startsWith(o)))) for (const vp of [[1180, 820]]) {
    const ctx = await b.newContext({ viewport: { width: vp[0], height: vp[1] }, deviceScaleFactor: +(process.env.DPR || 1) }),      /* DPR=2: an iPad's screen */ p = await ctx.newPage();
    await ctx.route(u => !u.href.startsWith(BASE) && !u.href.startsWith('data:') && !u.href.startsWith('blob:'), r => r.abort());      /* no outside host, ever (the class link names a server) */
    await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; });
    const cdp = await ctx.newCDPSession(p); await cdp.send('Network.enable'); await cdp.send('Network.setCacheDisabled', { cacheDisabled: false }); await cdp.send('Network.emulateNetworkConditions', NET); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
    const reqs = new Map(); let t0 = Date.now();
    cdp.on('Network.requestWillBeSent', e => reqs.set(e.requestId, { url: e.request.url, t: Date.now() - t0 }));
    cdp.on('Network.loadingFinished', e => { const r = reqs.get(e.requestId); if (r) { r.done = Date.now() - t0; r.bytes = e.encodedDataLength; } });
    t0 = Date.now(); const row = { name, page };
    try { await p.goto(BASE + page, { waitUntil: 'domcontentloaded', timeout: 180000 }); row.dom = Date.now() - t0;
      if (enter) { await p.waitForFunction(() => typeof skipIntro === 'function', null, { timeout: 120000 }); try { await p.click('#cadpick [data-cad="6"]', { timeout: 3000 }); } catch (e) {}
        t0 = Date.now(); reqs.forEach(r => { r.before = true; }); await p.evaluate(e => { try { (new Function(e))(); } catch (x) { window.__enterErr = String(x); } }, enter); }
      // the first tap that works: a typed "look" that gets an answer
      const tapT = Date.now(); let tapOk = false; for (let i = 0; i < 300 && !tapOk; i++) { tapOk = await p.evaluate(c => { try { if (typeof act !== 'function' || typeof lines === 'undefined' || !Array.isArray(lines)) return false;      /* lines is a let, not on window */ try { while (READ.open) readOk(true); } catch (e) {} const n0 = lines.length, t0 = (lines[lines.length - 1] || {}).text; act(c); return lines.length > n0 || ((lines[lines.length - 1] || {}).text !== t0); } catch (e) { return false; } }, tap).catch(() => false); if (!tapOk) await p.waitForTimeout(200); }
      row.tapWorks = tapOk ? Date.now() - t0 : null;
      // wait until no picture has been asked for, or finished, for 4 s (at most 120 s)
      let quiet = 0, last = -1; for (let i = 0; i < 240 && quiet < 8; i++) { await p.waitForTimeout(500); const k = [...reqs.values()].filter(r => !r.before).map(r => (r.done || 0) + r.t).reduce((a, b) => a + b, 0); quiet = k === last && [...reqs.values()].filter(r => !r.before).every(r => r.done != null) ? quiet + 1 : 0; last = k; }
      const pics = [...reqs.values()].filter(r => !r.before && /\.(webp|jpe?g|png|svg)(\?|$)/i.test(r.url)).map(r => ({ url: r.url.replace(BASE, ''), kb: Math.round((r.bytes || 0) / 1024), done: r.done }));
      row.firstPicture = pics.filter(x => x.done != null).reduce((a, x) => Math.min(a, x.done), Infinity); if (row.firstPicture === Infinity) row.firstPicture = null;
      row.allPictures = pics.filter(x => x.done != null).reduce((a, x) => Math.max(a, x.done), 0) || null; row.pictures = pics.length; row.pictureKB = pics.reduce((a, x) => a + x.kb, 0);
      row.htmlKB = Math.round([...reqs.values()].filter(r => /\.html/.test(r.url)).reduce((a, r) => a + (r.bytes || 0), 0) / 1024); row.list = pics.sort((a, b) => b.kb - a.kb);
      row.err = await p.evaluate(() => window.__enterErr || null); }
    catch (e) { row.error = String(e.message).split('\n')[0]; }
    out.push(row); console.log(JSON.stringify({ ...row, list: undefined, top: (row.list || []).slice(0, 3) })); await ctx.close(); }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1)); await b.close(); server.close(); })();
