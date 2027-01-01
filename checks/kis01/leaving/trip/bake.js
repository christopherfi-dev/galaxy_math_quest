// Makes the pictures for the KIS to Metrica trip.   node bake.js   (about a minute)
// The five galaxies and KIS Station are Gemini's paintings from 30 December, cut out again at full size.
// The four dark planets are drawn here in the same way as the planets a child can land on (../art/bake.js).
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const KIS = path.join(__dirname, '../../archive/2026-12-30-gemini-26'), OLD = fs.readFileSync(path.join(__dirname, '../art/bake.js'), 'utf8');
const uri = f => `data:image/${f.endsWith('jpg') ? 'jpeg' : 'webp'};base64,` + fs.readFileSync(f).toString('base64');
const shared = OLD.slice(OLD.indexOf('const hash ='), OLD.indexOf('Object.assign(window,'));
const more = `
const PITS = Array.from({ length: 34 }, (_, i) => { const a = hash(i, 3, 1) * 6.283, z = hash(i, 4, 2) * 1.5 - .5, r = Math.sqrt(Math.max(0, 1 - z * z)); return [Math.cos(a) * r, Math.sin(a) * r, z, .05 + .17 * Math.pow(hash(i, 5, 3), 2)]; });
WORLD.airless = { rim: '#aeb4c8', s(x, y, z) { const f = fbm(x * 6, y * 6, z * 6), n = fbm(x * 1.7 + 4, y * 1.7, z * 1.7); let c = ramp(['#6b6a74', '#8f8c90', '#b9b3ac'].map(hx), n * 1.5 - .25 + (f - .5) * .5);
  for (const [a, b, e, r] of PITS) { const d = Math.hypot(x - a, y - b, z - e) / r; if (d < 1) c = mix(c, [58, 56, 68], .7 * sm(1, .55, d)); else if (d < 1.28) c = mix(c, [214, 208, 200], .6 * sm(1.28, 1.02, d)); } return c; } };
WORLD.molten = { rim: '#ff9a5a', s(x, y, z) { const q = fbm(x * 2 + 1, y * 2, z * 2), n = fbm(x * 3 + q * 2.6, y * 3 + q * 1.4, z * 3), f = fbm(x * 9, y * 9, z * 9); const hot = ramp(['#b3240f', '#ee5a18', '#ffad33', '#ffe89a'].map(hx), (n - .3) * 2.3 + (f - .5) * .3);
  return mix(hot, mix([44, 26, 34], [88, 52, 50], f), sm(.47, .56, fbm(x * 2.6 + 7, y * 2.6 + 3, z * 2.6))); } };
WORLD.cloudy = { rim: '#ffe2c0', s(x, y, z) { const w = fbm(x * 2.2, y * 9, z * 2.2) - .5, b = y * 4.6 + w * 1.5; let c = ramp(['#8d5f86', '#c98f7e', '#f0cf9f', '#fff0d2', '#d9a07c', '#a86f84'].map(hx), (Math.sin(b * 1.9) * .5 + .5) * .8 + (fbm(x * 5, y * 22, z * 5) - .5) * .5 + .08);
  const sx = (x - .28) / .24, sy = (y - .33) / .12, d = Math.hypot(sx, sy); if (d < 1.15) { const sw = Math.sin(Math.atan2(sy, sx) * 2 + d * 9); c = mix(c, mix([196, 84, 66], [248, 190, 150], sw * .5 + .5), sm(1.15, .8, d)); } return c; } };
WORLD.frozen = { rim: '#d6f4ff', s(x, y, z) { const n = fbm(x * 2 + 8, y * 2, z * 2), f = fbm(x * 8, y * 8, z * 8), e = cells(x + 5, y + 2, z + 6, 2.1)[0], e2 = cells(x + 1, y + 7, z + 2, 5)[0]; let c = ramp(['#8fc0de', '#c4e4f2', '#f3fbff'].map(hx), n * 1.6 - .3 + (f - .5) * .4);
  c = mix([62, 118, 172], c, sm(.015, .075, e)); return mix([128, 178, 214], c, .55 + .45 * sm(.01, .05, e2)); } };
/* a planet of cloud, with a ring that passes behind it and in front of it */
function ringed(D) { const [c, g] = sheet(Math.round(D * 1.9), Math.round(D * 1.16)), X = c.width / 2, Y = c.height / 2, half = front => { g.save(); g.translate(X, Y); g.rotate(-.2); g.beginPath(); g.rect(-c.width, front ? 0 : -c.height, c.width * 2, c.height); g.clip();
    for (let i = 0; i < 60; i++) { const r = D * (.6 + i * .0052); if (i > 33 && i < 39) continue; g.strokeStyle = 'rgba(' + (front ? '255,232,200,' : '196,168,160,') + (.16 + .6 * hash(i, 9, 2)) + ')'; g.lineWidth = D * .0058; g.beginPath(); g.ellipse(0, 0, r, r * .22, 0, 0, 7); g.stroke(); } g.restore(); };
  half(false); g.drawImage(planet('cloudy', D), X - D / 2, Y - D / 2); half(true); return c; }
/* one galaxy out of the painting: the dark sky around it fades away, the light stays */
function cut(img, x, y, w, D) { const [c, g] = sheet(D, D); g.imageSmoothingQuality = 'high'; g.drawImage(img, x - w / 2, y - w / 2, w, w, 0, 0, D, D); const im = g.getImageData(0, 0, D, D), d = im.data;
  for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) { const k = (j * D + i) * 4, r = Math.hypot(i - D / 2, j - D / 2) / (D / 2), v = Math.max(d[k] - 14, d[k + 1] - 20, d[k + 2] - 52) / 255, a = sm(.02, .34, v) * sm(1, .82, r), up = a > .02 ? 1 / Math.max(.45, a) : 1; for (let q = 0; q < 3; q++) d[k + q] = Math.min(255, d[k + q] * (1 + (up - 1) * .35)); d[k + 3] = 255 * a; }
  g.putImageData(im, 0, 0); return c; }
Object.assign(window, { planet, ringed, cut, inside, shrink, WORLD, sheet });`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { throw e; }); await p.setContent('<body></body>'); await p.addScriptTag({ content: '(()=>{' + shared + more + '})()' });
  const load = (k, src) => p.evaluate(([k, s]) => new Promise((r, no) => { const i = new Image(); i.onload = () => { window[k] = i; r(); }; i.onerror = no; i.src = s; }), [k, src]);
  await load('five', uri(KIS + '/originals/M4.jpg')); await load('wheel', uri(KIS + '/textures/Station_wheel.webp')); await load('panels', uri(KIS + '/textures/Station_panels.webp'));
  const jobs = { airless: ["planet('airless',220)", .84], molten: ["planet('molten',240)", .84], frozen: ["planet('frozen',240)", .84], cloudy: ['ringed(330)', .84], wheel: ['shrink(wheel,460)', .84], panels: ['shrink(panels,900)', .82],
    in_metrica: ['inside(five,2000,1156,760,1500,1200)', .6] };
  for (const [n, x, y, w] of [['numerix', 548, 482, 640], ['databa', 1630, 330, 560], ['patternox', 2280, 584, 560], ['geometrica', 660, 1150, 640], ['metrica', 2000, 1156, 690]]) jobs['g_' + n] = [`cut(five,${x},${y},${w},620)`, .8];
  const only = process.argv[2]; let all = 0;
  for (const [n, [js, q]] of Object.entries(jobs)) { if (only && !n.includes(only)) continue; const u = await p.evaluate(`${js}.toDataURL('image/webp',${q})`), bytes = Buffer.from(u.split(',')[1], 'base64'); all += bytes.length; fs.writeFileSync(path.join(__dirname, 'art', n + '.webp'), bytes); }
  console.log('all', Math.round(all / 1024) + ' KB'); await b.close();
})();
