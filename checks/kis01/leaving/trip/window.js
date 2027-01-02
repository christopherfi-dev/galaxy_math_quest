// Makes the pictures for the ship's big window: one for each place, and a second one for what a child can light up.   node window.js BUILD   (a BUILD from trip.py)
// The real flight page draws them, so the window shows the same planets in the same places. Names, signs and the ship itself are left out: nobody writes names on space.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http'), { execFileSync } = require('child_process');
const build = path.resolve(process.argv[2]), out = path.join(__dirname, 'window'), W = 1760, H = Math.round(W * 468 / 1100), FINE = 1.5;      // the same shape as the hole in the cockpit wall: DOCK_VIEW in KIS. FINE: from the pilot's seat it fills an iPad, so it needs more dots
const start = JSON.parse(fs.readFileSync(path.join(__dirname, '../private/starts.json'), 'utf8'))['2'];
const site = http.createServer((q, r) => fs.readFile(path.join(build, path.basename(q.url.split('?')[0])), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': 'text/html' }); r.end(e ? '' : d); }));
const beside = `(() => { spSky(); for (const [id, x, y] of [['metrica', .9, .78], ['geometrica', .09, .74], ['numerix', .17, .2]]) spPut('g_' + id, x * vw, y * vh, vh * .2); const X = vw * .6, Y = vh * .47, R = vh * .66, g = cx.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, 'rgba(160,200,255,.3)'); g.addColorStop(1, 'rgba(160,200,255,0)'); cx.fillStyle = g; circ(X, Y, R); cx.fill(); spPut('panels', X, Y, vh * 1.26, .12); spPut('wheel', X, Y, vh * .62, .12); })()`;
(async () => {
  await new Promise(k => site.listen(0, '127.0.0.1', k)); const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: FINE, reducedMotion: 'reduce' })).newPage(), url = `http://127.0.0.1:${site.address().port}/`;
  await p.goto(url + 'nothing.html'); await p.evaluate(s => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, start); await p.goto(url + 'flight.html');
  await p.waitForFunction(`typeof KT !== 'undefined' && KT.full && Object.values(SPIMG).every(i => i.complete)`, null, { timeout: 60000 });
  await p.evaluate(`S.sos = 1; ktShut(); spTag = ktSign = ktOwn = nearDrawZoom = nearDraw = drawLog = () => null; 0`);
  for (const name of ['station', 'metrica', 'numerix', 'databa', 'geometrica', 'numerix_lit', 'databa_lit']) {
    const [at, lit] = name.split('_'); await p.evaluate(`S.tally = ${lit ? '{ power: true }' : 'null'}; S.v = ${lit ? '{ plan: [0] }' : 'null'}; if (ktLit('${at}') !== ${!!lit}) throw Error('the lights are wrong at ${name}'); S.at = '${at}'; KT.scan = KT.ask = KT.hop = null; KT.in = ${at === 'station' ? 0 : 1}; 0`); await p.waitForTimeout(700);
    const png = path.join(out, name + '.png'), d = await p.evaluate(at === 'station' ? `${beside}, cv.toDataURL('image/png')` : `cv.toDataURL('image/png')`); fs.writeFileSync(png, Buffer.from(d.split(',')[1], 'base64'));
    execFileSync('python3', ['-c', `from PIL import Image; import sys; i = Image.open(sys.argv[1]).convert('RGB'); print(sys.argv[2], i.size); i.resize((${Math.round(W * FINE)}, ${Math.round(H * FINE)}), Image.LANCZOS).save(sys.argv[2], quality=86, method=6)`, png, path.join(out, name + '.webp')], { stdio: 'inherit' }); fs.unlinkSync(png);
  }
  await b.close(); site.close();
})().catch(e => { console.error(e.message); process.exit(1); });
