// Makes the pictures for the trips from KIS to every galaxy.   node bake.js   (about a minute)   or   node bake.js numerix   for the ones with that in their name
// The five galaxies and KIS Station are Gemini's paintings from 30 December, cut out again at full size.
// The planets, Tally Station and the beacon were drawn by code too, until Marc's Gemini pictures came: ../gemini/fit/fit.py makes those. The drawn ones are in git, at 2a277519.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const KIS = path.join(__dirname, '../../archive/2026-12-30-gemini-26'), OLD = fs.readFileSync(path.join(__dirname, '../art/bake.js'), 'utf8');
const uri = f => `data:image/${f.endsWith('jpg') ? 'jpeg' : 'webp'};base64,` + fs.readFileSync(f).toString('base64');
const shared = OLD.slice(OLD.indexOf('const hash ='), OLD.indexOf('Object.assign(window,'));
const more = `
/* one galaxy out of the painting: the dark sky around it fades away, the light stays */
function cut(img, x, y, w, D) { const [c, g] = sheet(D, D); g.imageSmoothingQuality = 'high'; g.drawImage(img, x - w / 2, y - w / 2, w, w, 0, 0, D, D); const im = g.getImageData(0, 0, D, D), d = im.data;
  for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) { const k = (j * D + i) * 4, r = Math.hypot(i - D / 2, j - D / 2) / (D / 2), v = Math.max(d[k] - 14, d[k + 1] - 20, d[k + 2] - 52) / 255, a = sm(.02, .34, v) * sm(1, .82, r), up = a > .02 ? 1 / Math.max(.45, a) : 1; for (let q = 0; q < 3; q++) d[k + q] = Math.min(255, d[k + q] * (1 + (up - 1) * .35)); d[k + 3] = 255 * a; }
  g.putImageData(im, 0, 0); return c; }
Object.assign(window, { cut, inside, shrink, sheet });`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { throw e; }); await p.setContent('<body></body>'); await p.addScriptTag({ content: '(()=>{' + shared + more + '})()' });
  const load = (k, src) => p.evaluate(([k, s]) => new Promise((r, no) => { const i = new Image(); i.onload = () => { window[k] = i; r(); }; i.onerror = no; i.src = s; }), [k, src]);
  await load('five', uri(KIS + '/originals/M4.jpg')); await load('wheel', uri(KIS + '/textures/Station_wheel.webp')); await load('panels', uri(KIS + '/textures/Station_panels.webp'));
  const jobs = { wheel: ['shrink(wheel,460)', .84], panels: ['shrink(panels,900)', .82],
    in_metrica: ['inside(five,2000,1156,760,1500,1200)', .6], in_numerix: ['inside(five,548,482,760,1500,1200)', .6], in_databa: ['inside(five,1630,330,640,1500,1200)', .6], in_geometrica: ['inside(five,660,1150,760,1500,1200)', .6] };
  for (const [n, x, y, w] of [['numerix', 548, 482, 640], ['databa', 1630, 330, 560], ['patternox', 2280, 584, 560], ['geometrica', 660, 1150, 640], ['metrica', 2000, 1156, 690]]) jobs['g_' + n] = [`cut(five,${x},${y},${w},620)`, .8];
  const only = process.argv[2]; let all = 0;
  for (const [n, [js, q]] of Object.entries(jobs)) { if (only && !n.includes(only)) continue; const u = await p.evaluate(`${js}.toDataURL('image/webp',${q})`), bytes = Buffer.from(u.split(',')[1], 'base64'); all += bytes.length; fs.writeFileSync(path.join(__dirname, 'art', n + '.webp'), bytes); }
  console.log('all', Math.round(all / 1024) + ' KB'); await b.close();
})();
