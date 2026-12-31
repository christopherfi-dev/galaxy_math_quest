/* ===== THE SPACE MAP, THE INSIDE OF EACH GALAXY, AND THE WAY OUT =====
   Marc, 31 December: "I think we do A for now." "We should be able to fly into the galaxy." "Within each galaxy should be different planets."
   "Getting a leaving places is also messed up. We need to fix that."
   Children choose where to go. Nothing stands in the way. The asteroid belt is one more place on the map, for those who want it.
   The pictures come from leaving/art (space.py puts them in SPPIC). leaving/README.md says what each part does. */
const SPIMG = {}; for (const n in SPPIC) SPIMG[n] = Object.assign(new Image(), { src: SPPIC[n] });
const spImg = n => { const i = SPIMG[n]; return i && i.complete && i.naturalWidth ? i : null; };
function spPut(n, X, Y, W, turn, flip) { const i = spImg(n); if (!i) return; const H = W * i.naturalHeight / i.naturalWidth; cx.save(); cx.translate(X, Y); if (flip) cx.scale(-1, 1); if (turn) cx.rotate(turn); cx.drawImage(i, -W / 2, -H / 2, W, H); cx.restore(); }
const spEase = k => k * k * (3 - 2 * k), spStep = (a, b, x) => spEase(Math.max(0, Math.min(1, (x - a) / (b - a))));
/* The planets of each galaxy. "wide" is for an iPad, "tall" is for a phone: across, down, and size. "line" is one short reason to go. */
const SPIN = {
  numerix: { wide: [.15, .84], tall: [.2, .88], here: [
    { id: 'voltara', name: 'Voltara', line: () => (S.v && (V().shone || (V().hist || []).length) ? 'The city shines again.' : 'A city without light.'), wide: [.6, .43, .25], tall: [.62, .4, .27], now: true, go: () => landSay(vLandLine(), say) },
    { id: 'beacon', name: 'Trade beacon', line: () => (tradeOpen() ? 'Buy and sell with gems.' : 'It is silent.'), wide: [.17, .3, .085], tall: [.19, .16, .105], here: true, go: () => say(tradeTry()) }] },
  metrica: { wide: [.15, .86], tall: [.2, .9], here: [
    { id: 'chronosia', name: 'Chronosia', line: () => (S.c && C().done.clocks && C().done.quakes ? 'Time runs again.' : 'The sun has stopped.'), wide: [.28, .27, .15], tall: [.27, .19, .165], go: () => landChrono() },
    { id: 'brindaro', name: 'Brindaro', line: () => 'Everything is measured.', wide: [.73, .24, .125], tall: [.75, .15, .135], go: () => landLen() },
    { id: 'xylophora', name: 'Xylophora', line: () => 'A land of squares.', wide: [.76, .7, .14], tall: [.72, .56, .16], go: () => landXylo() },
    { id: 'tamber', name: 'Tamber', line: () => 'Its long day is ending.', wide: [.42, .71, .08], tall: [.24, .6, .095], go: () => landTamber() }] },
  geometrica: { wide: [.14, .84], tall: [.2, .88], here: [
    { id: 'zephyron', pic: 'closed', name: 'Zephyron', line: () => 'Hidden in thick clouds.', wide: [.58, .42, .16], tall: [.56, .4, .2], shut: true, here: true, go: () => say(spShut()) }] },
  databa: { wide: [.14, .84], tall: [.2, .88], here: [
    { id: 'tally', name: 'Tally Station', line: () => (spTally() ? 'The lights are on again.' : 'Dark and quiet.'), wide: [.58, .42, .3], tall: [.58, .4, .36], tower: true, go: () => landTally() }] } };
const spTally = () => !!(S.tally && S.tally.power);
const spShut = () => 'Thick clouds hide Zephyron. Nobody can land there yet.';
const SPBELT = { x: .36, y: .17 };      /* the belt's place on the map: clear of every name on an iPad and on a phone */
const SPMODE = { planet: 'voltara', world: 'beacon', chrono: 'chronosia', xylo: 'xylophora', len: 'brindaro', tamber: 'tamber', orrindell: 'zephyron', tally: 'tally' };      /* which picture the ship rises from */
const spInside = () => !!(S && S.mode === 'space' && S.at && SPIN[S.at] && !SP.to && !SP.out);
const spBusy = () => !!(widget && widget.kind !== 'nearask');
/* where a thing of the galaxy's sits: below the title, above the picture's edge */
function spSpot(o) { const tall = vw < 520, a = (tall ? o.tall : o.wide), top = 50, h = Math.max(120, vh - top), m = Math.min(vw, h * (tall ? .74 : 1.02)); return { x: a[0] * vw, y: top + a[1] * h, r: (a[2] || 0) * m }; }
const spPark = id => id === 'station' ? [GAL.station.x - .145, GAL.station.y - .085] : [GAL[id].x + .07, GAL[id].y + .04];      /* on the map, the ship waits beside a place, never on top of it */
/* the planets a child has traded with, as small balls along the bottom. More than fit: the rest are in the list */
function spSmall() { if (S.at !== 'numerix') return []; const open = worldsOpen(); if (!open.length) return []; const tall = vw < 520, max = tall ? 3 : 6, show = open.length > max ? open.slice(0, max - 1) : open, out = [];
  const n = show.length + (open.length > show.length ? 1 : 0), y = tall ? .8 : .88, x0 = tall ? .46 : .36, step = tall ? .2 : .115;
  for (let i = 0; i < n; i++) { const w = show[i]; out.push({ id: w ? 'small' + w : 'smallall', ball: w || '', name: w ? wKit(w).name : 'More', line: () => '', wide: [x0 + step * i, y, .032], tall: [x0 + step * i, y, .055], go: () => { const t = w ? worldLand(w) : worldsList(); if (t) say(t); } }); } return out; }
const spThings = () => S.at && SPIN[S.at] ? SPIN[S.at].here.concat(spSmall()) : [];

/* ---- drawing ---- */
const SPSKY = { key: '', c: null };
function spSky() { const dpr = cv.width / Math.max(1, vw), key = cv.width + 'x' + cv.height; if (SPSKY.key !== key) { const c = SPSKY.c = document.createElement('canvas'), g = c.getContext('2d'); SPSKY.key = key; c.width = Math.max(1, cv.width); c.height = Math.max(1, cv.height); g.scale(dpr, dpr);
    g.fillStyle = '#0a1230'; g.fillRect(0, 0, vw, vh); const G = g.createRadialGradient(vw * .5, vh * .45, 0, vw * .5, vh * .45, Math.max(vw, vh) * .8); G.addColorStop(0, 'rgba(52,62,130,.6)'); G.addColorStop(.6, 'rgba(24,26,72,.35)'); G.addColorStop(1, 'rgba(6,8,28,0)'); g.fillStyle = G; g.fillRect(0, 0, vw, vh);
    for (let i = 0; i < 190; i++) { const r = .45 + Math.pow(beltHash(i, 31), 4) * 1.7; g.fillStyle = `rgba(255,244,226,${.3 + .6 * beltHash(i, 41)})`; g.beginPath(); g.arc(beltHash(i, 11) * vw, beltHash(i, 21) * vh, r, 0, 7); g.fill(); } }
  cx.drawImage(SPSKY.c, 0, 0, vw, vh);
  if (!calm) for (let i = 0; i < 14; i++) { const a = .35 + .35 * Math.sin(tNow * (1 + beltHash(i, 3)) + i * 2); cx.fillStyle = `rgba(255,248,232,${a})`; circ(beltHash(i, 71) * vw, beltHash(i, 81) * vh, 1.7); cx.fill(); } }
/* the child's own ship is the painted one from the Dock. It is a side view, so it tips up or down and turns round, and never spins */
/* the same ship, standing on a planet: its shadow, three short legs, and the ship */
const spStandH = W => W * .483;
function spStand(X, gy, W) { const i = spImg('ship'); if (!i) return rocket(X, gy - W * .4, W * .7, -Math.PI / 2, {}); const H = spStandH(W), up = W * .07; cx.fillStyle = 'rgba(0,0,20,.3)'; cx.beginPath(); cx.ellipse(X, gy + W * .015, W * .46, W * .05, 0, 0, 7); cx.fill();
  cx.lineCap = 'round'; for (const [a, b] of [[-.26, -.3], [.02, .02], [.3, .35]]) for (const [c, l] of [[INK, W * .04], ['#8d97aa', W * .02]]) { cx.strokeStyle = c; cx.lineWidth = l; cx.beginPath(); cx.moveTo(X + a * W, gy - up - H * .16); cx.lineTo(X + b * W, gy); cx.lineTo(X + b * W + W * .035, gy); cx.stroke(); } cx.lineCap = 'butt';
  cx.drawImage(i, X - W / 2, gy - up - H, W, H); }
/* where it stands: big enough to climb into, and always whole inside the picture */
const spStandAt = (x, w, h) => { const W = Math.min(Math.max(54, h * .15) * 1.75, w * .25); return [Math.max(x * w, W / 2 + 5), W]; };
function spShip(X, Y, W, tilt, flip, flame, pic) { const i = spImg(pic || 'ship'); if (!i) return rocket(X, Y, W * .7, flip ? Math.PI : 0, { flame }); const H = W * i.naturalHeight / i.naturalWidth; cx.save(); cx.translate(X, Y); if (flip) cx.scale(-1, 1); cx.rotate(tilt || 0);
  if (flame) { const f = calm ? 1 : 1 + Math.sin(tNow * 40) * .15; for (const [ex, ey] of [[-.45, -.27], [-.44, 0]]) for (const [l, t, c] of [[.28, .07, 'rgba(255,150,50,.9)'], [.16, .038, '#fff0b0']]) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(W * (ex + .02), H * ey - W * t * .6); cx.lineTo(W * (ex - l * f), H * ey); cx.lineTo(W * (ex + .02), H * ey + W * t * .6); cx.fill(); } }
  cx.drawImage(i, -W / 2, -H / 2, W, H); cx.restore(); }
const spTilt = (dx, dy) => Math.max(-.42, Math.min(.42, Math.atan2(dy, Math.abs(dx) + 1e-6) * .6));
/* names: one box each, kept inside the picture. Each is also part of what a finger can touch */
function spName(text, X, Y, o) { o = o || {}; const fs = o.fs || Math.max(14, Math.min(18, vw * .022)); cx.font = `700 ${fs}px "Andika", "Trebuchet MS", sans-serif`; const w = cx.measureText(text).width + 16, h = fs * 1.6, x = Math.max(w / 2 + 4, Math.min(vw - w / 2 - 4, X)), y = Math.min(vh - h / 2 - 3, Y);
  cx.fillStyle = 'rgba(6,9,18,.82)'; rr(x - w / 2, y - h / 2, w, h, 7); cx.fill(); cx.fillStyle = o.c || '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, x, y + 1); cx.textBaseline = 'alphabetic'; return [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; }
function spLine(text, X, Y) { if (!text) return null; const fs = Math.max(13, Math.min(15, vw * .018)); cx.font = `${fs}px "Andika", "Trebuchet MS", sans-serif`; const w = cx.measureText(text).width + 12, h = fs * 1.5, x = Math.max(w / 2 + 4, Math.min(vw - w / 2 - 4, X)); if (Y + h / 2 > vh - 2) return null;
  cx.fillStyle = 'rgba(6,9,18,.66)'; rr(x - w / 2, Y - h / 2, w, h, 6); cx.fill(); cx.fillStyle = '#dfe6f0'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, x, Y + 1); cx.textBaseline = 'alphabetic'; return [x - w / 2, Y - h / 2, x + w / 2, Y + h / 2]; }
function spGlow(X, Y, R, c) { const g = cx.createRadialGradient(X, Y, R * .9, X, Y, R * 1.35); g.addColorStop(0, rgba(c, .38)); g.addColorStop(1, rgba(c, 0)); cx.fillStyle = g; circ(X, Y, R * 1.35); cx.fill(); }
const SPRIM = { voltara: '#ffb0e0', chronosia: '#ffc9b0', xylophora: '#9fe8d8', brindaro: '#8fe0dc', tamber: '#ffb870' };
function spBall(X, Y, r, n) { const c = wKit(n).sky, a = Array.isArray(c) ? c : []; cx.save(); circ(X, Y, r); cx.clip(); const g = cx.createLinearGradient(X, Y - r, X, Y + r); g.addColorStop(0, /^#/.test(a[0]) ? a[0] : '#9fd3ff'); g.addColorStop(1, /^#/.test(a[1]) ? a[1] : TR_COL[TR[n].i % 10]); cx.fillStyle = g; cx.fillRect(X - r, Y - r, 2 * r, 2 * r);
  const s = cx.createRadialGradient(X - r * .5, Y - r * .5, r * .3, X - r * .4, Y - r * .4, r * 1.8); s.addColorStop(0, 'rgba(255,255,255,.35)'); s.addColorStop(.35, 'rgba(20,12,60,0)'); s.addColorStop(1, 'rgba(14,8,48,.9)'); cx.fillStyle = s; cx.fillRect(X - r, Y - r, 2 * r, 2 * r); cx.restore(); cx.strokeStyle = 'rgba(16,16,40,.9)'; cx.lineWidth = 1.5; circ(X, Y, r); cx.stroke(); }
function spBeacon(X, Y, r) { const open = tradeOpen(), blink = open && Math.sin(tNow * 5) > 0; if (spImg('beacon')) { spPut('beacon', X, Y, r * 2.5); if (open) { const ly = Y - r * 2.5 * .276; cx.fillStyle = blink ? '#ffe58a' : '#a8862f'; circ(X, ly, r * .085); cx.fill(); if (blink) { cx.globalCompositeOperation = 'lighter'; cx.fillStyle = 'rgba(255,229,138,.35)'; circ(X, ly, r * .3); cx.fill(); cx.globalCompositeOperation = 'source-over'; } } return; }
  const z = r * .62; cx.fillStyle = '#5f7aa8'; cx.fillRect(X - z * 1.7, Y - z * .22, z * 1.1, z * .44); cx.fillRect(X + z * .6, Y - z * .22, z * 1.1, z * .44); cx.strokeStyle = INK; cx.lineWidth = 1.5; cx.strokeRect(X - z * 1.7, Y - z * .22, z * 1.1, z * .44); cx.strokeRect(X + z * .6, Y - z * .22, z * 1.1, z * .44);
  cx.fillStyle = '#c4cfdf'; rr(X - z * .5, Y - z * .5, z, z, z * .2); cx.fill(); ol(2); cx.fillStyle = blink ? '#ffe58a' : open ? '#a8862f' : '#39415c'; circ(X, Y - z * .78, z * .2); cx.fill(); ol(1); if (blink) { cx.globalCompositeOperation = 'lighter'; cx.fillStyle = 'rgba(255,229,138,.35)'; circ(X, Y - z * .78, z * .6); cx.fill(); cx.globalCompositeOperation = 'source-over'; } }
function spPlanet(o, p, k) { const r = p.r * k, bob = calm || o.ball ? 0 : Math.sin(tNow * .5 + p.x) * 2, Y = p.y + bob;
  if (o.id === 'beacon') return spBeacon(p.x, Y, r);
  if (o.id === 'smallall') { for (const [a, b] of [[-.55, .2], [.55, .2], [0, -.55]]) { cx.fillStyle = '#8fa6cf'; circ(p.x + a * r, Y + b * r, r * .42); cx.fill(); ol(1.5); } return; }
  if (o.ball) return spBall(p.x, Y, r, o.ball);
  if (o.tower) { const W = r * 1.5, lit = spTally(); spPut('tally', p.x, Y, W, calm || lit ? 0 : Math.sin(tNow * .35) * .02); if (lit) { cx.fillStyle = '#ffd27a'; for (const [a, b, c, d] of [[146, 188, 20, 16], [178, 188, 20, 16], [210, 188, 20, 16], [146, 250, 22, 30], [184, 250, 22, 30], [222, 250, 22, 30]]) cx.fillRect(p.x + (a - 197) / 400 * W, Y + (b - 257) / 400 * W, (c - 6) / 400 * W, (d - 6) / 400 * W); } return; }
  if (SPRIM[o.id]) spGlow(p.x, Y, r, SPRIM[o.id]); spPut(o.pic || o.id, p.x, Y, r * 2);
  if (o.id === 'voltara' && S.v && (V().shone || (V().hist || []).length)) for (let i = 0; i < 26; i++) { const an = .15 + beltHash(i, 5) * 1.15, d = r * (.5 + beltHash(i, 7) * .4); cx.fillStyle = `rgba(255,226,140,${.6 + .35 * Math.sin(tNow * 2 + i)})`; cx.fillRect(p.x + Math.cos(an) * d, Y + Math.sin(an) * d, 2.4, 2.4); } }      /* the city lights show only once the child has lit the city */

/* what a finger can touch right now. Each frame writes it afresh, so nothing hidden can be touched */
let SPHIT = [];
const spHit = (px, py) => { let best = null, bs = 1; for (const h of SPHIT) { let s = h.r ? Math.hypot(px - h.x, py - h.y) / h.r : 9; for (const b of h.box || []) if (b && px > b[0] - 5 && px < b[2] + 5 && py > b[1] - 5 && py < b[3] + 5) s = Math.min(s, .5); if (s <= bs) { bs = s; best = h; } } return best; };
function spStationArt(X, Y, R) { spPut('panels', X, Y, R * 2.12, .12); spPut('wheel', X, Y, R, .12 + (calm ? 0 : tNow * .08)); }
function spBeltArt(X, Y, R) { for (let i = 0; i < 9; i++) { const u = (i - 4) / 4, x = X + u * R * 1.05 + (beltHash(i, 2) - .5) * R * .2, y = Y + u * u * R * .22 + (beltHash(i, 4) - .5) * R * .6, r = R * (.13 + .16 * beltHash(i, 6)) * (1.15 - Math.abs(u) * .35); spPut('rock' + i % 5, x, y + (calm ? 0 : Math.sin(tNow * .8 + i * 1.9) * 2), r * 2, (calm ? 0 : tNow * (.05 + .05 * beltHash(i, 8)) * (i % 2 ? 1 : -1)) + i); } }
function spMap(R, dt, live) { const S0 = GAL.station;
  for (const [id, g] of Object.entries(GAL)) { if (id === 'station') continue; const bad = id === 'patternox'; cx.strokeStyle = bad ? 'rgba(255,90,77,.45)' : 'rgba(170,200,255,.36)'; cx.lineWidth = 2; cx.setLineDash([3, 8]); cx.lineDashOffset = calm ? 0 : -tNow * 12; cx.beginPath(); cx.moveTo(S0.x * vw, S0.y * vh); cx.lineTo(g.x * vw, g.y * vh); cx.stroke(); cx.setLineDash([]);
    if (bad) { const mk = vw < 520 ? .7 : .4, mx = (S0.x + (g.x - S0.x) * mk) * vw, my = (S0.y + (g.y - S0.y) * mk) * vh; cx.strokeStyle = '#ff5a4d'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(mx - 9, my - 9); cx.lineTo(mx + 9, my + 9); cx.moveTo(mx + 9, my - 9); cx.lineTo(mx - 9, my + 9); cx.stroke(); } }
  for (const [id, g] of Object.entries(GAL)) { const X = g.x * vw, Y = g.y * vh; if (id === 'station') spStationArt(X, Y, R * .92); else { cx.globalAlpha = id === 'patternox' ? .55 : 1; spPut('g_' + id, X, Y - R * .08, R * 2.9); cx.globalAlpha = 1; } }
  if (HAZON.on) spBeltArt(SPBELT.x * vw, SPBELT.y * vh, R * .74);
  if (S.pullZone) { const g = GAL.databa, X = g.x * vw + R * 1.55, Y = g.y * vh + R * .35, rz = R * .55, gr = cx.createRadialGradient(X, Y, 0, X, Y, rz);      /* [v120] the pull's trail end: a shaded zone near Galaxy Databa */
    gr.addColorStop(0, 'rgba(190,90,255,.45)'); gr.addColorStop(1, 'rgba(190,90,255,0)'); cx.fillStyle = gr; circ(X, Y, rz); cx.fill(); cx.setLineDash([4, 6]); cx.strokeStyle = 'rgba(220,170,255,.8)'; cx.lineWidth = 2; circ(X, Y, rz * .8); cx.stroke(); cx.setLineDash([]); cx.font = `${Math.max(12, vw * .016)}px "Andika", sans-serif`; cx.fillStyle = '#e9d6ff'; cx.textAlign = 'center'; cx.fillText('the pull', X, Y + 5); }
  if (!live) return;
  for (const [id, g] of Object.entries(GAL)) { const X = g.x * vw, Y = g.y * vh, ly = Math.min(Y + (id === 'station' ? R * .78 : R * .98), vh - (vw >= 520 ? 42 : 16)), box = [spName(g.name, X, ly)]; if (vw >= 520 || SP.to === id) box.push(spLine(g.line, X, ly + 25)); SPHIT.push({ kind: 'galaxy', id, x: X, y: Y, r: id === 'station' ? R * .8 : R * 1.05, box }); }
  if (HAZON.on) { const X = SPBELT.x * vw, Y = SPBELT.y * vh; SPHIT.push({ kind: 'belt', id: 'belt', x: X, y: Y, r: Math.max(26, R * .62), box: [spName('Asteroid belt', X, Y + R * .72 + 6, { fs: Math.max(13, Math.min(15, vw * .018)) })] }); } }
/* the inside of a galaxy: its painting close up, its planets, the child's ship */
function spGalaxy(id, k, dt) { const bg = spImg('in_' + id), a = spStep(.2, .7, k), big = .2 + .8 * spEase(k), fx = GAL[id].x * vw, fy = GAL[id].y * vh, ox = fx + (vw / 2 - fx) * spEase(k), oy = fy + (vh / 2 - fy) * spEase(k); if (a <= 0) return;
  cx.globalAlpha = a; if (bg) { const s = Math.max(vw / bg.naturalWidth, vh / bg.naturalHeight) * (1 + .14 * k), W = bg.naturalWidth * s, H = bg.naturalHeight * s; cx.fillStyle = '#070d22'; cx.fillRect(0, 0, vw, vh); cx.drawImage(bg, vw / 2 - W / 2, vh / 2 - H / 2, W, H); }
  for (let i = 0; i < 60; i++) { cx.fillStyle = `rgba(226,240,255,${.3 + .5 * beltHash(i, 13) + (calm || i % 6 ? 0 : .2 * Math.sin(tNow * 1.4 + i))})`; circ(beltHash(i, 17) * vw, beltHash(i, 19) * vh, .5 + Math.pow(beltHash(i, 23), 4) * 1.6); cx.fill(); }
  const list = spThings(), at = list.map(spSpot); cx.save(); cx.translate(ox, oy); cx.scale(big, big); cx.translate(-vw / 2, -vh / 2); list.forEach((o, i) => spPlanet(o, at[i], 1)); cx.restore(); cx.globalAlpha = 1;
  if (k > .9) list.forEach((o, i) => { const p = at[i], ly = p.y + (o.tower ? p.r * 1.02 : p.r) + 17, small = o.ball || o.id === 'smallall', box = [spName(o.name, p.x, ly, small ? { fs: 13 } : null)]; if (!small && (vw >= 520 || vh > 430)) box.push(spLine(o.line(), p.x, ly + 24)); SPHIT.push({ kind: 'planet', id: o.id, o, x: p.x, y: p.y, r: Math.max(24, o.tower ? p.r * 1.05 : p.r * 1.08), box }); });
  spOwn(id, k, dt, list, at); }
/* the ship inside a galaxy: it waits low on the left, shrinks as it flies to a planet, and grows as it comes back from one */
function spOwn(id, k, dt, list, at) { const tall = vw < 520, home = spSpot(SPIN[id]), W = Math.min(vw, vh) * (tall ? .27 : .21), hop = SP.hop, bob = calm ? 0 : Math.sin(tNow * .6) * 3; let x = home.x, y = home.y + bob, w = W, dx = 1, dy = -.45; const fl = !!hop || k < 1, q0 = spStep(.3, 1, k); SP.sx = x; SP.sy = y; if (q0 <= 0) return;
  if (hop) { const i = list.findIndex(o => o.id === hop.id), p = at[i]; if (p) { const u = spEase(Math.max(0, Math.min(1, (tNow - hop.t0) / hop.t))), q = hop.back ? 1 - u : u; x = home.x + (p.x - home.x) * q; y = home.y + (p.y - home.y) * q - Math.sin(q * Math.PI) * vh * .05; w = W * (1 - .9 * q); dx = (p.x - home.x) * (hop.back ? -1 : 1); dy = (p.y - home.y) * (hop.back ? -1 : 1); if (hop.back && u > .8) dx = 1; } }
  else if (k < 1) { x = home.x - (1 - q0) * (home.x + W * .8); }
  SP.sx = x; SP.sy = y; spShip(x, y, w, spTilt(dx, dy), dx < 0, fl); if (!hop && k > .9) SPHIT.push({ kind: 'ship', id: 'ship', x, y, r: W * .42 }); }
function drawSpace(dt) {
  if (SP.seen == null || tNow - SP.seen > .4) { const from = SP.seen == null ? null : SP.last; SP.out = false; SP.hop = null; SP.zoom = spInside() ? 1 : 0; SP.g = spInside() ? S.at : null; if (SP.zoom && from && SPMODE[from]) SP.hop = { id: SPMODE[from], t0: tNow, t: calm ? .5 : 1.3, back: true }; SP.last = null; if (S.at && !SP.to) { const p = spPark(S.at); SP.x = p[0]; SP.y = p[1]; } }      /* back in space from a world: open inside that world's galaxy, with the ship rising from it */
  SP.seen = tNow; SPHIT = [];
  if (widget && widget.kind === 'haz') return drawBelt(dt);
  if (widget && widget.kind === 'market') return GMQTrade.frame(dt);
  if (widget && widget.kind === 'trade') return drawTrade(dt);
  const R = Math.min(vw, vh) * .135, want = spInside(); if (want) SP.g = S.at;
  SP.zoom = Math.max(0, Math.min(1, SP.zoom + (want ? 1.1 : -1.6) * (calm ? 3 : 1) * dt)); const k = SP.zoom, g = SP.g && GAL[SP.g];
  spSky();
  if (k < .75 || !g) { cx.save(); if (k > 0 && g) { const e = spEase(k), z = 1 + e * 3.4, X = g.x * vw, Y = g.y * vh; cx.translate(X + (vw / 2 - X) * e, Y + (vh / 2 - Y) * e); cx.scale(z, z); cx.translate(-X, -Y); } spMap(R, dt, k === 0); if (k === 0) { nearDraw(R, dt); } spFly(R, dt); cx.restore(); }
  if (k > 0 && g) { spGalaxy(SP.g, k, dt); if (k > .9 && want) nearDrawZoom(); }
  const hop = SP.hop; if (hop && tNow - hop.t0 >= hop.t) { SP.hop = null; if (!hop.back && hop.done) hop.done(); } }
/* the ship on the map: waiting beside a place, flying to one, or going in to the belt */
function spFly(R, dt) { let dx = 1, dy = -.4, W = R * .92, flame = false;
  if (SP.to) { const T = GAL[SP.to]; dx = (T.x - SP.x) * vw; dy = (T.y - SP.y) * vh; const d = Math.hypot(T.x - SP.x, T.y - SP.y), step = .24 * dt; flame = true; SP.ang = Math.atan2(dy, dx); TRAIL.push([SP.x, SP.y, 1]);
    if (d <= step + .075) spArrive(); else { SP.x += (T.x - SP.x) / d * step; SP.y += (T.y - SP.y) / d * step; } }
  else if (S.at) { const h = SP.hop && SP.hop.id === 'belt' ? SP.hop : null, p = h ? [SPBELT.x, SPBELT.y + .02] : spPark(S.at), q = Math.min(1, dt * (h ? 3.2 : 4)); dx = h ? (p[0] - SP.x) * vw : S.at === 'station' ? -1 : 1; dy = h ? (p[1] - SP.y) * vh : -.4 * Math.abs(dx); if (h) { flame = true; TRAIL.push([SP.x, SP.y, 1]); const u = (tNow - h.t0) / h.t; W *= 1 - .75 * spEase(Math.max(0, Math.min(1, u))); } SP.x += (p[0] - SP.x) * q; SP.y += (p[1] - SP.y) * q; }
  cx.globalCompositeOperation = 'lighter'; for (const t of TRAIL) { t[2] -= dt * .9; cx.fillStyle = `rgba(255,190,90,${Math.max(0, t[2]) * .6})`; circ(t[0] * vw, t[1] * vh, R * .045 * (1.4 - t[2])); cx.fill(); } cx.globalCompositeOperation = 'source-over'; while (TRAIL.length && TRAIL[0][2] <= 0) TRAIL.shift();
  SP.sx = SP.x * vw; SP.sy = SP.y * vh; if (SP.zoom > .2) return; spShip(SP.sx, SP.sy, W, spTilt(dx, dy), dx < 0, flame);
  if (S.ship && !SP.hop && SP.zoom === 0) { cx.font = `italic 700 ${Math.max(12, Math.min(15, vw * .018))}px "Andika", "Trebuchet MS", sans-serif`; cx.textAlign = 'center'; const tw = cx.measureText(S.ship).width / 2, x = Math.max(tw + 4, Math.min(vw - tw - 4, SP.sx)), free = y => !SPHIT.some(h => (h.box || []).some(b => b && x + tw > b[0] && x - tw < b[2] && y + 5 > b[1] && y - 13 < b[3])), y = [SP.sy - R * .42, SP.sy + R * .58].find(free);
    if (y) { cx.lineJoin = 'round'; cx.lineWidth = 4; cx.strokeStyle = 'rgba(6,9,18,.85)'; cx.strokeText(S.ship, x, y); cx.fillStyle = '#ffd98a'; cx.fillText(S.ship, x, y); } }      /* the ship's name is gold and has no box, so it does not look like a place */
  if (SP.zoom === 0 && !SP.to) SPHIT.push({ kind: 'ship', id: 'ship', x: SP.sx, y: SP.sy, r: R * .34 }); }
function spArrive() { const id = SP.to; SP.to = null; SP.out = false; S.at = id; delete S.fly; save(); beep(520, .15); drawWords();
  say(id === 'station' ? 'The KIS Station. Home. Tap it to go inside.' : `${GAL[id].name}. ${{ numerix: 'One planet shines here: Voltara. A trade beacon floats beside it.', metrica: 'Where numbers dance and play! Three planets and a small moon float here. Tap one to land.', geometrica: 'A universe of wild shapes! ' + spShut(), databa: 'Tally Station floats here, dark and quiet. A mission waits inside. Tap the station to dock.' }[id] || GAL[id].line}`); }

/* ---- choosing ---- */
function flyTo(id, out) {
  if (id === 'patternox') return out('The wormhole to Patternox is broken. It is closed for now.');
  if (spBusy()) return out('You are in the middle of a task. Finish it first.');
  if (SP.to) return out(`Your ship is on its way to ${galName(SP.to)}. Wait until it gets there.`);
  if (SP.hop && !SP.hop.back) return out('Your ship is already on its way.');
  if (id === 'station' && S.at === 'station') return dockStation(out);
  if (id === S.at) { if (!SP.out) return out('You are here already.'); SP.out = false; drawWords(); beep(420, .1); return out(`You fly into ${GAL[id].name}.`); }
  spQuiet(); SP.hop = null; hazFly(id); save(); drawWords(); out(`You fly to ${galName(id)}.`); }
function hazFly(id) { SP.from = S.at || SP.from || null; SP.to = id; S.at = null; S.fly = id; beep(200, .4, 'sawtooth'); }      /* S.fly: where the ship is going, so a game closed on the way opens there */
/* back to the map of all five galaxies */
/* a battle question belongs to the place where it was asked */
function spQuiet() { if (!widget || widget.kind === 'nearask') { widget = null; closeToy(); } }
function spOut(out) { if (!spInside()) return out('You can see the whole space map already.'); if (spBusy()) return out('You are in the middle of a task. Finish it first.'); if (SP.hop && !SP.hop.back) return; spQuiet(); SP.hop = null; SP.out = true; const p = spPark(S.at); SP.x = p[0]; SP.y = p[1]; drawWords(); beep(320, .12); out('The space map. Tap a galaxy to fly there.'); }
function spBelt(out) { if (SP.to) return out(`Your ship is on its way to ${galName(SP.to)}. Wait until it gets there.`); if (SP.hop && !SP.hop.back) return out('Your ship is already on its way.'); if (spBusy()) return out('You are in the middle of a task. Finish it first.'); spQuiet(); out('You fly toward the asteroid belt.'); beep(200, .4, 'sawtooth'); SP.hop = { id: 'belt', t0: tNow, t: calm ? .4 : 1.2, done: () => startHaz(BELT().lvl, null) }; }
function tapSpace(e) { const r = cv.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * vw, py = (e.clientY - r.top) / r.height * vh, s = t => { if (t) say(t); };
  if (widget && widget.kind === 'market') return GMQTrade.tap(px, py);
  if (widget && widget.kind === 'trade') return tradeTap(px / vw, py / vh);
  if (widget && widget.kind === 'haz') return;
  /* a planet, or the middle of anything else, always wins. A classmate's ship answers where nothing of the picture is under the finger */
  const own = spHit(px, py), sure = own && (own.kind === 'planet' || Math.hypot(px - own.x, py - own.y) < own.r * .6 || (own.box || []).some(b => b && px > b[0] && px < b[2] && py > b[1] && py < b[3])), mate = sure ? null : nearHit(px, py);
  if (mate && NEAR.live) { if (mate.chip) { beep(520, .04); return say(nearChipWords(mate)); } NEAR.sel = mate.id; beep(520, .04); say(nearAbout(mate)); if (nearCanAsk(mate)) nearAsk(mate); return; }      /* [124.18] a classmate's ship; at my galaxy: ask for a battle */
  if (!own) { if (!NEAR.live && SP.zoom === 0 && GHOSTS.some(g => { const [gx, gy] = ghostPos(g); return Math.hypot(px - gx * vw, py - gy * vh) < 26; })) say("Another cadet. Battles with other cadets come later. A practice battle waits in the station's Launch Bay."); return; }
  if (spBusy()) return say('You are in the middle of a task. Finish it first.');
  if (SP.hop && !SP.hop.back) return;
  if (own.kind === 'ship') return say(`Your ship${S.ship ? ', the ' + S.ship : ''}. ` + spaceHint());
  if (own.kind === 'belt') return spBelt(s);
  if (own.kind === 'galaxy') return flyTo(own.id, s);
  const o = own.o; if (o.now) { if (!widget) closeToy(); SP.hop = null; return o.go(); }      /* Voltara has its own flight down, seen from the cockpit */
  if (o.here || o.ball || o.id === 'smallall') { beep(520, .04); return o.go(); }
  beep(200, .4, 'sawtooth'); if (!widget) closeToy(); SP.hop = { id: o.id, t0: tNow, t: calm ? .5 : 1.4, done: o.go }; }
/* what to do in space, by where the ship is */
function spaceHint() { if (SP.to) return 'Your ship is on its way. Wait until it arrives.';
  if (spInside()) return { numerix: 'Tap Voltara to land. Or tap the trade beacon.', metrica: 'Tap a planet to land on it.', geometrica: spShut(), databa: 'Tap Tally Station to dock.' }[S.at] + ' To see all the galaxies, tap Space map.';
  return (S.at === 'station' ? 'Tap a galaxy to fly there. Or tap KIS Station to go inside.' : 'Tap a galaxy to fly there.') + (HAZON.on ? ' You can fly through the asteroid belt to win cards and credits.' : ''); }
/* the words in the Here row */
function spWords() { const map = Object.keys(GAL).map(g => ['fly to ' + g, GAL[g].name]);
  if (!spInside()) return (S.at === 'station' && !SP.to ? [['dock', 'go inside KIS Station']] : []).concat(map.filter(m => m[0] !== 'fly to station' || S.at !== 'station'), HAZON.on ? [['asteroid belt', 'asteroid belt']] : []);
  const at = { numerix: [['land', 'land on Voltara'], ['trade', 'trade beacon']].concat(tradeOpen() && (has('blantern') || (S.lant || {}).glass) && !has('stone') && !has('lantern') ? [['trade glow stone', 'glow stones']] : []).concat(worldsOpen().length ? [['land small worlds', 'small worlds']] : []),
    metrica: [['land', 'land on Chronosia'], ['land xylophora', 'land on Xylophora'], ['land brindaro', 'land on Brindaro'], ['land tamber', 'land on Tamber']], geometrica: [['look zephyron', 'Zephyron']], databa: [['dock', 'dock at Tally Station']] }[S.at];
  return at.concat([['space map', 'space map'], ['fly to station', 'KIS Station']]); }

/* ---- one way out, always in the same corner ---- */
const WAYNAME = { planet: () => 'Voltara', world: () => wKit(WORLD().at).name, chrono: () => 'Chronosia', xylo: () => 'Xylophora', len: () => 'Brindaro', tamber: () => 'Tamber', orrindell: () => 'Orrindell', ossaline: () => 'Ossaline', tally: () => 'Tally Station' };
const WAYTALK = ['tally', 'tamber', 'orrindell', 'ossaline', 'vtalk', 'nearask'];      /* talking never locks a child in. A maths task has its own Leave button */
const wayShown = id => { const e = $(id); return !!e && !e.hidden && e.getClientRects().length > 0; };
function wayWhat() { if (!S || FLY || (typeof NETGATE !== 'undefined' && NETGATE.on) || (widget && WAYTALK.indexOf(widget.kind) < 0) || wayShown('stageview') || wayShown('cadpick')) return null;
  if (S.mode === 'space') { if (SP.to || (SP.hop && !SP.hop.back)) return null; return spInside() ? ['map', 'Space map'] : S.at === 'station' ? ['dock', 'Go inside KIS'] : ['home', 'Fly home']; }
  if (!WAYNAME[S.mode] || TAM.job || ORR.job || OSS.job || ['tjob', 'tamjob', 'orjob', 'ossjob'].some(wayShown)) return null; return S.mode === 'tamber' && TMR[TM().room] && TMR[TM().room].cave ? ['cave', 'Way out'] : ['leave', 'Fly away']; }
function wayTick() { if (S.mode !== 'space') SP.last = S.mode; const w = wayWhat(), b = $('wayout'), sig = w ? w[0] : ''; if (b.classList.contains('dim') !== !!READ.open) b.classList.toggle('dim', !!READ.open); if (b.dataset.w === sig) return; b.dataset.w = sig; wayTick.at = performance.now(); b.hidden = !w; if (w) b.textContent = w[1]; }
function wayGo() { const w = wayWhat(); if (!w || READ.open || performance.now() - (wayTick.at || 0) < 700) return;      /* the word under the finger has only just changed: a double touch does one thing */
  const s = t => { if (t) say(t); }; beep(420, .05); if (w[0] === 'map') return spOut(s); if (w[0] === 'home' || w[0] === 'dock') return flyTo('station', s); wayAsk(); }
$('wayout').addEventListener('click', wayGo);
/* every world says the same thing, whether the child touches the button or the ship. One touch by mistake never flies a child away */
function wayAsk() { const m = S.mode; if (!WAYNAME[m]) return; tjClose();
  if (m === 'tamber' && TMR[TM().room] && TMR[TM().room].cave) return leaveTamber(t => tmSay(t));      /* the caves are a part of the story: their own way out */
  if (m === 'planet' && lastDay()) { closeToy(); widget = null; return startEnding(); }      /* Voltara's own ending */
  closeToy(); widget = { kind: 'leaving' };
  toy(`<p class="eyebrow">Your ship</p><h3>Fly away from ${WAYNAME[m]()}?</h3><p>You can come back any time. Everything here will be as you left it.</p><div class="field">${m === 'tally' ? '<button class="btn" type="button" id="wayhome">Fly home to KIS Station</button><button class="btn quiet" type="button" id="try">Fly out to space</button>' : '<button class="btn" type="button" id="try">Fly away</button>'}<button class="btn quiet" type="button" id="leave">Stay here</button></div>`);
  $('try').onclick = () => { closeToy(); widget = null; wayLeave(); }; $('leave').onclick = () => { closeToy(); widget = null; drawWords(); };
  if ($('wayhome')) $('wayhome').onclick = () => { closeToy(); widget = null; tallyHome(); }; }
function wayLeave() { const out = t => say(t); switch (S.mode) {
  case 'planet': liftOff(); drawStatus(); beep(200, .4, 'sawtooth'); return out(`You lift off. Voltara shrinks below you. ${planetState()}`);
  case 'world': return leaveWorld(out); case 'chrono': C().at = 'map'; return leaveChrono(out); case 'xylo': return leaveXylo(out); case 'len': return leaveLen(out); case 'tamber': return leaveTamber(out);
  case 'orrindell': OR().room = 'or01'; return leaveOrrindell(out); case 'ossaline': return leaveOssaline(out);
  case 'tally': Object.assign(TS(), { room: 'docking', x: 1000, y: 760, face: 'front' }); return tLeave(); } }
/* Tally Station and KIS Station: straight there, straight back */
function tallyHome() { Object.assign(TS(), { room: 'docking', x: 1000, y: 760, face: 'front' }); dockStation(t => tSay(t)); }
/* Voltara: the first two things a child needs to do there, by touch. Picking the fruit and giving it to the Gumblefish used to need the Actions list.
   The buttons do exactly what the typed words do. They come after the words, once the cadet has walked there. */
function vHand(id) { const B = id === 'fruit' ? (has('burst') ? ['Take a bite', 'eat flavorburst'] : ['Pick a FlavorBurst', 'take flavorburst']) : id === 'gumble' && has('burst') && !V().fed ? ['Give the FlavorBurst', 'give flavorburst to gumblefish'] : null, my = vHand.n = (vHand.n || 0) + 1, sc = V().sc; if (!B) return;
  const go = () => { if (vHand.n !== my || S.mode !== 'planet' || V().sc !== sc || widget) return; if (READ.open || PL.to != null) return void setTimeout(go, 200);
    widget = { kind: 'vtalk' }; toy(`<div class="row"><button class="btn" type="button" id="vhand">${B[0]}</button></div>`); $('vhand').onclick = () => { closeToy(); widget = null; act(B[1]); }; }; setTimeout(go, 200); }
/* While the question about leaving is open, a touch on the picture means "stay here" */
{ const box = cv.parentElement, stay = e => { if (e.type === 'click' && performance.now() - (stay.at || 0) < 700) { e.stopPropagation(); e.preventDefault(); return; }
    if (e.type !== 'pointerdown' || !widget || widget.kind !== 'leaving' || (e.target.closest && e.target.closest('#toy, #card, #wayout'))) return; stay.at = performance.now(); e.stopPropagation(); $('leave').click(); };
  ['pointerdown', 'click'].forEach(t => box.addEventListener(t, stay, true)); }
