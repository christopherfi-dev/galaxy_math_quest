// Makes the pictures for the space map and the insides of the galaxies.
//   node bake.js            (about 20 seconds; needs Playwright's Chromium)
// The galaxies, KIS Station and the ship are Gemini's paintings from 30 December. The planets, the rocks and Tally Station
// are drawn here, one pixel at a time, because drawing them on an old iPad while a child plays would be too slow.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const KIS = path.join(__dirname, '../../archive/2026-12-30-gemini-26');
const uri = f => 'data:image/' + (f.endsWith('jpg') ? 'jpeg' : 'webp') + ';base64,' + fs.readFileSync(f).toString('base64');
const page = () => {
const hash = (x, y, z) => { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); };
const noise = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = x - i, g = y - j, h = z - k, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h), L = (a, b, t) => a + (b - a) * t;
  return L(L(L(hash(i, j, k), hash(i + 1, j, k), u), L(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v), L(L(hash(i, j, k + 1), hash(i + 1, j, k + 1), u), L(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), u), v), w); };
const fbm = (x, y, z) => { let a = .5, s = 0; for (let i = 0; i < 5; i++) { s += a * noise(x, y, z); x *= 2.03; y *= 2.03; z *= 2.03; a *= .5; } return s; };
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); return a.map((v, i) => v + (b[i] - v) * t); };
const ramp = (cs, t) => { t = Math.max(0, Math.min(.9999, t)) * (cs.length - 1); const i = Math.floor(t); return mix(cs[i], cs[i + 1], t - i); };
const sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const cells = (x, y, z, s) => { x *= s; y *= s; z *= s; let a = 9, b = 9, id = 0; const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
  for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) for (let r = -1; r < 2; r++) { const X = i + p, Y = j + q, Z = k + r, d = Math.hypot(X + hash(X, Y, Z) - x, Y + hash(X + 9, Y, Z) - y, Z + hash(X, Y + 7, Z) - z); if (d < a) { b = a; a = d; id = hash(X, Y, Z + 3); } else if (d < b) b = d; }
  return [b - a, id]; };
const RAINBOW = ['#ff8fb8', '#ffb37a', '#ffe58a', '#9fe3b0', '#8fc9ff', '#b9a3ff', '#ff9ec8'].map(hx);
// Each planet has one big feature, taken from the picture a child sees after landing.
const WORLD = {
  voltara: { rim: '#ffb0e0', s(x, y, z) { const n = fbm(x * 2, y * 2, z * 2) - .5, b = (y + 1) / 2 + n * .13; let c = ramp(RAINBOW, b); c = mix(c, [255, 255, 255], Math.max(0, Math.sin((b * 7 + n * 1.5) * 6.28)) * .12);
    const cl = fbm(x * 3 + 5, y * 6, z * 3 + 2), pk = fbm(x * 2 + 11, y * 3, z * 2) > .5; return mix(c, pk ? [255, 214, 236] : [255, 255, 255], sm(.55, .66, cl) * .9); } },
  chronosia: { rim: '#ffc9b0', s(x, y, z) { const n = fbm(x * 2.2 + 3, y * 2.2, z * 2.2), f = fbm(x * 7, y * 7, z * 7);
    let c = n > .46 ? ramp([[92, 136, 74], [128, 168, 88], [176, 188, 108]], (f - .25) * 1.7) : ramp([[84, 150, 160], [122, 186, 184]], (f - .2) * 1.6);
    if (n > .44 && n < .465) c = [226, 208, 160];
    const bands = ['#ffc2a8', '#f7b5cf', '#bfe3dc', '#cdbcf0'].map(hx), bi = Math.floor((y + 1) * 3.6 + fbm(x * 1.5, y * 1.5, z * 1.5) * 1.6), cl = fbm(x * 1.6 + 9, y * 8, z * 1.6); c = mix(c, bands[((bi % 4) + 4) % 4], sm(.48, .64, cl) * .8);
    const cr = Math.abs(x * .62 + y * .42 + .1 + (fbm(y * 3.5, 2, 1) - .47) * .7 + (noise(y * 16, 3, 2) - .5) * .05); c = mix(c, [92, 66, 110], sm(.04, .024, cr) * .8); return mix(c, [255, 250, 226], sm(.022, .009, cr)); } },
  xylophora: { rim: '#9fe8d8', s(x, y, z) { const lon = Math.atan2(x, z), lat = Math.asin(Math.max(-1, Math.min(1, y))), N = 5.2, u = Math.floor(lon * N), v = Math.floor(lat * N), fu = lon * N - u, fv = lat * N - v, n = noise(u * .45 + 4, v * .45 + 7, 1) * .75 + hash(u, v, 2) * .25;
    const G = ['#46a878', '#4fb06a', '#2f8f86', '#3d9a68', '#5cbf8a'].map(hx); let c = n < .4 ? mix([36, 42, 92], [48, 66, 122], hash(u, v, 5)) : hash(u, v, 1) > .88 ? hx('#e4d098') : G[Math.floor(hash(u + 3, v, 8) * 5)];
    const e = Math.min(fu, 1 - fu, fv, 1 - fv); c = mix(c, [18, 40, 60], sm(.07, .02, e) * .55); if (e > .07 && (fu < .14 || fv < .14)) c = mix(c, [255, 255, 255], .14); return mix(c, [255, 255, 255], (fbm(x * 6, y * 6, z * 6) - .5) * .25); } },
  brindaro: { rim: '#8fe0dc', s(x, y, z) { const n = fbm(x * 2.4 + 1, y * 4, z * 2.4), f = fbm(x * 9, y * 9, z * 9); let c = ramp(['#b88b4e', '#d9b676', '#ecd6a0', '#cfa765'].map(hx), n * 1.5 - .3 + (f - .5) * .3);
    const d = y * .97 - x * .2; if (Math.abs(d - .08) < .17) c = mix(c, [250, 232, 186], .85); if (Math.abs(Math.abs(d - .08) - .17) < .011) c = [96, 70, 44];      // the ruler: even marks, a long one every fifth
    const lon = Math.atan2(x, z) * 11, i = Math.round(lon), big = ((i % 5) + 5) % 5 === 0; if (Math.abs(lon - i) < (big ? .11 : .075) && d - .08 > -.17 && d - .08 < -.17 + (big ? .24 : .13)) c = [96, 70, 44];
    if (y < -.55) c = mix(c, [104, 190, 190], sm(-.55, -.8, y + (f - .5) * .4)); if (y > .6) c = mix(c, [74, 130, 150], sm(.6, .85, y + (f - .5) * .4)); return c; } },
  tamber: { rim: '#ffb870', s(x, y, z) { const [e, id] = cells(x + 3, y + 3, z + 3, 3.1), f = fbm(x * 8, y * 8, z * 8); let c = mix([92, 74, 92], [140, 108, 112], id * .8 + (f - .5)); c = mix([226, 108, 46], c, sm(.02, .09, e));
    const w = x * .9 + y * .25 + (f - .5) * .35; c = mix(c, [222, 234, 246], sm(.12, .42, w) * (.55 + .45 * sm(.03, .12, e))); return w < -.05 && hash(Math.floor(x * 26), Math.floor(y * 26), 7) > .955 ? [255, 214, 110] : c; } },
  closed: { rim: '#7f8bb0', s(x, y, z) { const q = fbm(x * 1.8 + 2, y * 1.8, z * 1.8), n = fbm(x * 2 + q * 2.4, y * 5 + q * 1.6, z * 2); return ramp(['#2b3150', '#4a5278', '#6c7599', '#8d95b4'].map(hx), n * 1.7 - .35); } } };
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
function planet(id, D) { const [c, g] = sheet(D, D), im = g.createImageData(D, D), d = im.data, w = WORLD[id], R = D / 2 - 2, rim = hx(w.rim);
  for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) { const x = (i - D / 2 + .5) / R, y = (j - D / 2 + .5) / R, q = x * x + y * y; if (q > 1.03) continue; const z = Math.sqrt(Math.max(0, 1 - q)), k = (j * D + i) * 4;
    let col = w.s(x, y, z); const l = x * -.55 + y * -.5 + z * .67, t = sm(-.35, .75, l); col = [col[0] * (.42 + .66 * t), col[1] * (.40 + .67 * t), col[2] * (.5 + .54 * t)]; col = mix(mix(col, [26, 22, 62], .72), col, sm(-.32, .3, l));      // warm light from the upper left, cool shadow
    col = mix(col, rim, Math.pow(1 - z, 2.6) * .75 * sm(-.25, .6, l)); col = mix(col, [255, 255, 255], Math.pow(Math.max(0, l), 14) * .16);
    const r = Math.sqrt(q); col = mix(col, [16, 16, 40], sm(.972, .995, r) * .85); d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255 * Math.max(0, Math.min(1, (1 - r) * R + .5)); }
  g.putImageData(im, 0, 0); return c; }
function rock(seed, D) { const [c, g] = sheet(D, D), im = g.createImageData(D, D), d = im.data, R = D / 2 - 3, F = [], K = [];
  for (let i = 0; i < 16; i++) { const a = hash(seed, i, 1) * 6.283, z = hash(seed, i, 2) * 2 - 1, r = Math.sqrt(1 - z * z); F.push([Math.cos(a) * r, Math.sin(a) * r, z, .74 + .22 * hash(seed, i, 3)]); }
  for (let i = 0; i < 5; i++) K.push([hash(seed, i, 5) * 1.3 - .65, hash(seed, i, 6) * 1.3 - .65, .09 + .13 * hash(seed, i, 7)]);
  const hit = (x, y) => { let z = 2, n = null, lo = -2; for (const f of F) { const e = f[3] - x * f[0] - y * f[1]; if (Math.abs(f[2]) < 1e-3) { if (e < 0) return null; continue; } const t = e / f[2]; if (f[2] > 0) { if (t < z) { z = t; n = f; } } else if (t > lo) lo = t; } return z > lo && n && x * x + y * y < 1.1 ? n : null; };
  for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) { const x = (i - D / 2) / R * 1.05, y = (j - D / 2) / R * 1.05, h = hit(x, y); if (!h) continue; const k = (j * D + i) * 4, n = [h[0], h[1], h[2]];
    n[0] += (fbm(x * 5 + seed, y * 5, 1) - .47) * 1.1; n[1] += (fbm(x * 5, y * 5 + seed, 4) - .47) * 1.1; let dk = 1;
    for (const q of K) { const dx = (x - q[0]) / q[2], dy = (y - q[1]) / q[2] * 1.25, r = Math.hypot(dx, dy); if (r < 1) { n[0] -= dx * .9; n[1] -= dy * .9; dk = .74; } else if (r < 1.25) { n[0] += dx * .5; n[1] += dy * .5; } }
    const l = (n[0] * -.55 + n[1] * -.55 + n[2] * .6) / Math.hypot(...n), t = sm(-.25, .95, l); let col = mix([44, 42, 74], [186, 172, 160], t); col = mix(col, [232, 214, 190], sm(.75, 1, l) * .6).map(v => v * dk * (.9 + .2 * fbm(x * 11, y * 11, seed)));
    if ([[2.4, 0], [-2.4, 0], [0, 2.4], [0, -2.4]].some(([a, b]) => !hit(x + a / R * 1.05, y + b / R * 1.05))) col = [18, 18, 38]; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255; }
  g.putImageData(im, 0, 0); return c; }
// The inside of a galaxy: the same painting, close up. The game draws the planets, the ship and the names on top.
function inside(img, cx, cy, sw, W, H) { const [c, g] = sheet(W, H), sh = sw * H / W; g.filter = 'blur(1.4px) brightness(.72)'; g.drawImage(img, cx - sw / 2, cy - sh / 2, sw, sh, -4, -4, W + 8, H + 8); return c; }
const shrink = (img, W) => { const [c, g] = sheet(W, Math.round(W * img.naturalHeight / img.naturalWidth)); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height); return c; };
Object.assign(window, { planet, rock, inside, shrink, WORLD, sheet });
};
// Tally Station from outside, drawn here until there is a painting: one tall tower with a listening dish, never a wheel.
const TALLY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520" width="400" height="520"><defs>
<linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="#8fc3c4"/><stop offset=".35" stop-color="#5d969d"/><stop offset=".75" stop-color="#2f5a6b"/><stop offset="1" stop-color="#1c3a4d"/></linearGradient>
<linearGradient id="d" x1="0" x2="1"><stop offset="0" stop-color="#4d7f89"/><stop offset=".6" stop-color="#27495a"/><stop offset="1" stop-color="#152c3e"/></linearGradient>
<radialGradient id="b" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#e9f3ee"/><stop offset=".5" stop-color="#a9c5c4"/><stop offset="1" stop-color="#4c7480"/></radialGradient>
<radialGradient id="g" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#dff6ff" stop-opacity=".95"/><stop offset=".5" stop-color="#6fb3cf" stop-opacity=".75"/><stop offset="1" stop-color="#1e4a68" stop-opacity=".9"/></radialGradient></defs>
<g stroke="#12172c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M126 262H40M274 262H360" stroke-width="13"/><path d="M126 262H40M274 262H360" stroke="#4d7f89" stroke-width="6"/>
<g fill="#24466f"><path d="M10 206H70V318H10zM330 206H390V318H330z"/></g><path d="M40 206V318M10 243H70M10 281H70M360 206V318M330 243H390M330 281H390" stroke="#7fb0d6" stroke-width="2.500"/>
<path d="M200 118V64" stroke-width="11"/><path d="M200 118V64" stroke="#8fc3c4" stroke-width="4"/>
<path d="M150 148Q150 96 200 96Q250 96 250 148Z" fill="url(#g)"/><path d="M200 98V146M172 104Q162 120 160 146M228 104Q238 120 240 146" fill="none" stroke-width="2.500"/>
<path d="M136 148H264L274 176H126Z" fill="url(#d)"/>
<path d="M126 176H274V352H126Z" fill="url(#m)"/><path d="M116 214H284V234H116zM116 296H284V316H116z" fill="url(#d)"/>
<path d="M138 352H262L244 420H156Z" fill="url(#d)"/><path d="M172 420H228V462H172Z" fill="url(#m)"/><path d="M184 462H216L200 500Z" fill="#27495a"/>
</g>
<g fill="#ffbf57" stroke="#12172c" stroke-width="3"><rect x="146" y="188" width="20" height="16" rx="4" fill="#1d3345"/><rect x="178" y="188" width="20" height="16" rx="4" fill="#1d3345"/><rect x="210" y="188" width="20" height="16" rx="4" fill="#1d3345"/>
<rect x="146" y="250" width="22" height="30" rx="5" fill="#1d3345"/><rect x="184" y="250" width="22" height="30" rx="5" fill="#1d3345"/><rect x="222" y="250" width="22" height="30" rx="5" fill="#1d3345"/><rect x="168" y="368" width="16" height="14" rx="3" fill="#1d3345"/><rect x="194" y="368" width="16" height="14" rx="3" fill="#1d3345"/></g>
<g fill="#cfe6e4" opacity=".65"><circle cx="134" cy="184" r="2.400"/><circle cx="134" cy="206" r="2.400"/><circle cx="134" cy="244" r="2.400"/><circle cx="134" cy="286" r="2.400"/><circle cx="134" cy="326" r="2.400"/><circle cx="134" cy="342" r="2.400"/></g>
<path d="M150 330L262 330" stroke="#f1954a" stroke-width="7"/>
<g transform="translate(256 84) rotate(28)" stroke="#12172c" stroke-width="4" stroke-linejoin="round"><path d="M-8 24L-32 66L-14 72L10 30Z" fill="url(#d)"/><ellipse cx="0" cy="0" rx="86" ry="42" fill="url(#d)"/><ellipse cx="2" cy="-7" rx="80" ry="34" fill="url(#b)"/><path d="M-46 -20L6 -62L46 -22" fill="none" stroke-width="3"/><circle cx="6" cy="-64" r="8" fill="#ff7b5c"/><ellipse cx="2" cy="-5" rx="34" ry="13" fill="none" stroke="#4c7480" stroke-width="2"/></g></svg>`;
// The trade beacon: a buoy with a gem on it, because gems are what traders pay with. The game adds the blinking lamp.
const BEACON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300"><defs>
<linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="#ffe3a0"/><stop offset=".4" stop-color="#e2a94a"/><stop offset="1" stop-color="#8a5a24"/></linearGradient>
<linearGradient id="d" x1="0" x2="1"><stop offset="0" stop-color="#7c879c"/><stop offset="1" stop-color="#39435a"/></linearGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6fbff"/><stop offset=".5" stop-color="#7fe3ff"/><stop offset="1" stop-color="#2d8fc0"/></linearGradient></defs>
<g stroke="#12172c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<path d="M150 168H100M270 168H320" stroke-width="15"/><path d="M150 168H100M270 168H320" stroke="#7c879c" stroke-width="6"/>
<path d="M12 128H100V208H12zM320 128H408V208H320z" fill="#24466f"/><path d="M41 128V208M71 128V208M12 168H100M349 128V208M379 128V208M320 168H408" stroke="#7fb0d6" stroke-width="3"/>
<path d="M210 84V46" stroke-width="13"/><path d="M210 84V46" stroke="#c9d3e2" stroke-width="4"/><circle cx="210" cy="34" r="15" fill="#5a4a2c"/>
<path d="M168 92Q210 66 252 92V106H168Z" fill="url(#d)"/>
<path d="M156 104H264L282 168L264 232H156L138 168Z" fill="url(#m)"/>
<path d="M170 232H250L236 262H184Z" fill="url(#d)"/><path d="M196 262H224L210 288Z" fill="#39435a"/>
<circle cx="210" cy="168" r="44" fill="#1a2a48"/>
<path d="M186 150H234L248 168L210 206L172 168Z" fill="url(#g)" stroke-width="4"/><path d="M172 168H248M186 150L198 168L210 206L222 168L234 150M198 168L210 150L222 168" fill="none" stroke-width="2.500"/></g>
<g fill="#fff4cf" opacity=".8"><circle cx="164" cy="118" r="3.500"/><circle cx="256" cy="118" r="3.500"/><circle cx="164" cy="218" r="3.500"/><circle cx="256" cy="218" r="3.500"/></g></svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { throw e; });
  await p.setContent('<body></body>'); await p.evaluate(page);
  const load = (k, src) => p.evaluate(([k, s]) => new Promise((r, no) => { const i = new Image(); i.onload = () => { window[k] = i; r(); }; i.onerror = no; i.src = s; }), [k, src]);
  await load('five', uri(KIS + '/originals/M4.jpg')); await load('ship', fs.readFileSync(path.join(__dirname, '../../revision/Station.html'), 'utf8').match(/dockShip"?: ?["'](data:image\/[^"']+)/)[1]); await load('wheel', uri(KIS + '/textures/Station_wheel.webp')); await load('panels', uri(KIS + '/textures/Station_panels.webp'));
  await load('tally', 'data:image/svg+xml;base64,' + Buffer.from(TALLY).toString('base64'));
  await load('beacon', 'data:image/svg+xml;base64,' + Buffer.from(BEACON).toString('base64'));
  for (const n of ['numerix', 'metrica', 'geometrica', 'databa', 'patternox']) await load('g_' + n, uri(KIS + '/textures/Galaxy_' + n + '.webp'));
  const jobs = {};
  for (const n of ['voltara', 'chronosia', 'xylophora', 'brindaro', 'tamber', 'closed']) jobs[n] = [`planet('${n}',${n === 'voltara' ? 560 : n === 'tamber' || n === 'closed' ? 280 : 400})`, .86];
  for (let i = 0; i < 5; i++) jobs['rock' + i] = [`rock(${i * 3.7 + 2},150)`, .84];
  // where each galaxy sits in the painting of all five, and how much of it to show
  for (const [n, x, y, w] of [['numerix', .2, .31, 720], ['metrica', .735, .755, 700], ['geometrica', .243, .745, 720], ['databa', .598, .212, 680]]) jobs['in_' + n] = [`inside(five,${2720 * x},${1530 * y},${w},1000,900)`, .62];
  for (const n of ['numerix', 'metrica', 'geometrica', 'databa', 'patternox']) jobs['g_' + n] = [`shrink(g_${n},340)`, .8];
  jobs.ship = ['shrink(ship,480)', .86]; jobs.mate = [`(()=>{const [c,g]=sheet(200,Math.round(200*ship.naturalHeight/ship.naturalWidth));g.imageSmoothingQuality='high';g.filter='hue-rotate(185deg) saturate(.9)';g.drawImage(ship,0,0,c.width,c.height);return c})()`, .84];      // other cadets' ships are blue
  jobs.wheel = ['shrink(wheel,260)', .84]; jobs.panels = ['shrink(panels,480)', .84]; jobs.tally = ['shrink(tally,300)', .88]; jobs.beacon = ['shrink(beacon,240)', .88];
  let all = 0; for (const [n, [js, q]] of Object.entries(jobs)) { const u = await p.evaluate(`${js}.toDataURL('image/webp',${q})`), bytes = Buffer.from(u.split(',')[1], 'base64'); all += bytes.length; fs.writeFileSync(path.join(__dirname, n + '.webp'), bytes); console.log(n, Math.round(bytes.length / 1024) + ' KB'); }
  console.log('all', Math.round(all / 1024) + ' KB'); await b.close();
})();
