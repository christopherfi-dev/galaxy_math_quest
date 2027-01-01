/* ===== KIS TO GALAXY METRICA: the space map, one wormhole, and the scan =====
   Marc, 1 January: KIS in the middle. Each galaxy has its own wormhole and its own planets. "We are trying to find new planets. The ones that are safe
   for humans to walk on and breathe are able to be tapped or lit up." This is one trip, for him to try. No other galaxy changes until he has.
   trip.py puts this into the children's version of the flight. The planets, their jobs, cards, battles and KIS stay as they are. */
const SPIMG = {}; for (const n in SPPIC) SPIMG[n] = Object.assign(new Image(), { src: SPPIC[n] });
const spImg = n => { const i = SPIMG[n]; return i && i.complete && i.naturalWidth ? i : null; };
function spPut(n, X, Y, W, turn) { const i = spImg(n); if (!i) return; const H = W * i.naturalHeight / i.naturalWidth; cx.save(); cx.translate(X, Y); if (turn) cx.rotate(turn); cx.drawImage(i, -W / 2, -H / 2, W, H); cx.restore(); }
const spEase = k => k * k * (3 - 2 * k), spStep = (a, b, x) => spEase(Math.max(0, Math.min(1, (x - a) / (b - a))));
const spTall = () => vw < vh;
const ktFloor = (y, up) => Math.min(y, vh - (KT.cap || 70) - up);      /* a name never hides behind the words: KT.cap is how tall the words are now */

/* ---- the words Marc has been shown ---- */
const KTW = {
  space: 'You are in space. Earth needs a new home, and your ship can search for one. Tap a galaxy to fly there.',
  worm: 'Hold on! The wormhole pulls you in.',
  metrica: 'Galaxy Metrica. Your ship scans every planet. The ones that light up have air you can breathe and ground you can walk on.',
  hint: 'Tap a planet that is lit up to land on it. To see all the galaxies, tap Space map.',
  map: 'Tap a galaxy to fly there.',
  airless: "There is no air here. You can't land.",
  molten: "The ground is melted rock. Your ship would sink. You can't land.",
  cloudy: "This planet is all cloud. There is no ground to stand on. You can't land.",
  frozen: "It is so cold here that the air has frozen. You can't land." };

/* ---- what is in Galaxy Metrica. "wide" is for a screen on its side, "tall" for one held upright: across, down, size ---- */
const METRICA = { wide: [.13, .79], tall: [.2, .8], here: [
  { id: 'chronosia', name: 'Chronosia', rim: '#ffc9b0', wide: [.31, .33, .15], tall: [.29, .25, .175], go: () => landChrono() },
  { id: 'brindaro', name: 'Brindaro', rim: '#8fe0dc', wide: [.66, .25, .115], tall: [.74, .2, .135], go: () => landLen() },
  { id: 'xylophora', name: 'Xylophora', rim: '#9fe8d8', wide: [.77, .62, .14], tall: [.72, .55, .16], go: () => landXylo() },
  { id: 'tamber', name: 'Tamber', rim: '#ffb870', wide: [.45, .68, .078], tall: [.33, .58, .095], go: () => landTamber() },
  { id: 'cloudy', dark: true, span: 1.9, wide: [.905, .32, .07], tall: [.86, .385, .064] },
  { id: 'airless', dark: true, wide: [.11, .5, .042], tall: [.53, .36, .05] },
  { id: 'molten', dark: true, wide: [.5, .41, .05], tall: [.11, .43, .055] },
  { id: 'frozen', dark: true, wide: [.595, .8, .048], tall: [.56, .74, .055] }] };
const spSpot = o => { const a = spTall() ? o.tall : o.wide, m = Math.min(vw, vh); return { x: a[0] * vw, y: a[1] * vh, r: (a[2] || 0) * m }; };
const SPMODE = { chrono: 'chronosia', xylo: 'xylophora', len: 'brindaro', tamber: 'tamber' };      /* which planet the ship rises from */
const SPBELT = { x: .5, y: .735 };      /* the belt is one more place on the map, for those who want it */
const KT = { worm: null, scan: null, hop: null, in: 0, ask: null, menu: false, full: null };
const ktIn = () => S.mode === 'space' && S.at === 'metrica' && !SP.to && !SP.out;      /* inside Galaxy Metrica */
const ktNear = () => S.mode === 'space' && S.at === 'numerix' && !SP.to && !SP.out;      /* the close view of Voltara, as it was */
const ktDone = () => !KT.scan || tNow - KT.scan.t0 > KT.scan.t;
const spBusy = () => !!(widget && widget.kind !== 'nearask');

/* ---- drawing: the sky, the ship, the names ---- */
const SPSKY = { key: '', c: null };
function spSky() { const dpr = cv.width / Math.max(1, vw), key = cv.width + 'x' + cv.height; if (SPSKY.key !== key) { const c = SPSKY.c = document.createElement('canvas'), g = c.getContext('2d'); SPSKY.key = key; c.width = Math.max(1, cv.width); c.height = Math.max(1, cv.height); g.scale(dpr, dpr);
    g.fillStyle = '#0a1230'; g.fillRect(0, 0, vw, vh); const M = Math.max(vw, vh); for (const [x, y, r, q] of [[.5, .5, .8, 'rgba(52,62,130,.5)'], [.16, .2, .5, 'rgba(70,52,120,.3)'], [.86, .74, .5, 'rgba(30,86,140,.34)']]) { const G = g.createRadialGradient(vw * x, vh * y, 0, vw * x, vh * y, M * r); G.addColorStop(0, q); G.addColorStop(1, 'rgba(6,8,28,0)'); g.fillStyle = G; g.fillRect(0, 0, vw, vh); }
    for (let i = 0; i < 260; i++) { const r = .45 + Math.pow(beltHash(i, 31), 4) * 1.7; g.fillStyle = `rgba(255,244,226,${.3 + .6 * beltHash(i, 41)})`; g.beginPath(); g.arc(beltHash(i, 11) * vw, beltHash(i, 21) * vh, r, 0, 7); g.fill(); } }
  cx.drawImage(SPSKY.c, 0, 0, vw, vh);
  if (!calm) for (let i = 0; i < 16; i++) { const a = .35 + .35 * Math.sin(tNow * (1 + beltHash(i, 3)) + i * 2); cx.fillStyle = `rgba(255,248,232,${a})`; circ(beltHash(i, 71) * vw, beltHash(i, 81) * vh, 1.7); cx.fill(); } }
/* the child's own painted ship. It is a side view, so it tips up or down and turns round, and never spins */
function spShip(X, Y, W, tilt, flip, flame, pic) { const i = spImg(pic || 'ship'); if (!i) return rocket(X, Y, W * .7, flip ? Math.PI : 0, { flame }); const H = W * i.naturalHeight / i.naturalWidth; cx.save(); cx.translate(X, Y); if (flip) cx.scale(-1, 1); cx.rotate(tilt || 0);
  if (flame) { const f = calm ? 1 : 1 + Math.sin(tNow * 40) * .15; for (const [ex, ey] of [[-.45, -.27], [-.44, 0]]) for (const [l, t, c] of [[.28, .07, 'rgba(255,150,50,.9)'], [.16, .038, '#fff0b0']]) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(W * (ex + .02), H * ey - W * t * .6); cx.lineTo(W * (ex - l * f), H * ey); cx.lineTo(W * (ex + .02), H * ey + W * t * .6); cx.fill(); } }
  cx.drawImage(i, -W / 2, -H / 2, W, H); cx.restore(); }
const spTilt = (dx, dy) => Math.max(-.42, Math.min(.42, Math.atan2(dy, Math.abs(dx) + 1e-6) * .6));
function spTag(text, X, Y, fs, bold, bg, col) { cx.font = `${bold ? 700 : 400} ${fs}px "Andika", "Trebuchet MS", sans-serif`; const w = cx.measureText(text).width + 16, h = fs * 1.6, x = Math.max(w / 2 + 4, Math.min(vw - w / 2 - 4, X)); cx.fillStyle = bg; rr(x - w / 2, Y - h / 2, w, h, 7); cx.fill(); cx.fillStyle = col; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, x, Y + 1); cx.textBaseline = 'alphabetic'; return [x - w / 2, Y - h / 2, x + w / 2, Y + h / 2]; }
const spName = (t, X, Y, fs) => spTag(t, X, Y, fs || Math.max(15, Math.min(20, vw * .02)), true, 'rgba(6,9,18,.82)', '#fff'), spLine = (t, X, Y) => spTag(t, X, Y, Math.max(13, Math.min(16, vw * .0155)), false, 'rgba(6,9,18,.6)', '#dfe6f0');
/* what a finger can touch right now. Each frame writes it afresh, so nothing hidden can be touched */
let SPHIT = [];
const spHit = (px, py) => { let best = null, bs = 1; for (const h of SPHIT) { let s = h.r ? Math.hypot(px - h.x, py - h.y) / h.r : 9; for (const b of h.box || []) if (b && px > b[0] - 5 && px < b[2] + 5 && py > b[1] - 5 && py < b[3] + 5) s = Math.min(s, .5); if (s <= bs) { bs = s; best = h; } } return best; };

/* ---- the map: KIS in the middle, five galaxies around it ---- */
function ktMap(R, dt) { const S0 = GAL.station, live = KT.in === 0 && !KT.worm;
  for (const [id, g] of Object.entries(GAL)) { if (id === 'station') continue; const bad = id === 'patternox'; cx.strokeStyle = bad ? 'rgba(255,90,77,.45)' : 'rgba(170,200,255,.3)'; cx.lineWidth = 2; cx.setLineDash([3, 8]); cx.lineDashOffset = calm ? 0 : -tNow * 12; cx.beginPath(); cx.moveTo(S0.x * vw, S0.y * vh); cx.lineTo(g.x * vw, g.y * vh); cx.stroke(); cx.setLineDash([]);
    if (bad) { const at = vw < 520 ? .36 : .5, mx = (S0.x + (g.x - S0.x) * at) * vw, my = (S0.y + (g.y - S0.y) * at) * vh; cx.strokeStyle = '#ff5a4d'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(mx - 9, my - 9); cx.lineTo(mx + 9, my + 9); cx.moveTo(mx + 9, my - 9); cx.lineTo(mx - 9, my + 9); cx.stroke(); } }
  for (const [id, g] of Object.entries(GAL)) { const X = g.x * vw, Y = g.y * vh; if (id === 'station') { const gl = cx.createRadialGradient(X, Y, 0, X, Y, R * 1.5); gl.addColorStop(0, 'rgba(160,200,255,.32)'); gl.addColorStop(1, 'rgba(160,200,255,0)'); cx.fillStyle = gl; circ(X, Y, R * 1.5); cx.fill(); spPut('panels', X, Y, R * 2.5, .12); spPut('wheel', X, Y, R * 1.24, .12 + (calm ? 0 : tNow * .08)); } else { cx.globalAlpha = id === 'patternox' ? .55 : 1; spPut('g_' + id, X, Y, R * 2.9, calm ? 0 : Math.sin(tNow * .12 + X) * .04); cx.globalAlpha = 1; } }
  if (HAZON.on) { const X = SPBELT.x * vw, Y = SPBELT.y * vh, Q = R * .74; for (let i = 0; i < 9; i++) { const u = (i - 4) / 4; spPut('rock' + i % 5, X + u * Q * 1.15 + (beltHash(i, 2) - .5) * Q * .2, Y + u * u * Q * .22 + (beltHash(i, 4) - .5) * Q * .5 + (calm ? 0 : Math.sin(tNow * .8 + i * 1.9) * 2), Q * (.26 + .3 * beltHash(i, 6)) * (1.15 - Math.abs(u) * .35), (calm ? 0 : tNow * (.05 + .05 * beltHash(i, 8)) * (i % 2 ? 1 : -1)) + i); } }
  if (S.pullZone) { const g = GAL.databa, X = g.x * vw + R * 1.55, Y = g.y * vh + R * .35, rz = R * .55, gr = cx.createRadialGradient(X, Y, 0, X, Y, rz);      /* [v120] the pull's trail end, as it was */
    gr.addColorStop(0, 'rgba(190,90,255,.45)'); gr.addColorStop(1, 'rgba(190,90,255,0)'); cx.fillStyle = gr; circ(X, Y, rz); cx.fill(); cx.setLineDash([4, 6]); cx.strokeStyle = 'rgba(220,170,255,.8)'; cx.lineWidth = 2; circ(X, Y, rz * .8); cx.stroke(); cx.setLineDash([]); cx.font = `${Math.max(12, vw * .016)}px "Andika", sans-serif`; cx.fillStyle = '#e9d6ff'; cx.textAlign = 'center'; cx.fillText('the pull', X, Y + 5); }
  if (!live) return;
  for (const [id, g] of Object.entries(GAL)) { const X = g.x * vw, Y = g.y * vh, ly = ktFloor(Y + R * (id === 'station' ? .84 : .98), vw >= 520 ? 42 : 18), box = [spName(g.name, X, ly)]; if (vw >= 520) box.push(spLine(g.line, X, ly + 27)); SPHIT.push({ kind: 'galaxy', id, x: X, y: Y, r: R * (id === 'station' ? .85 : 1.1), box }); }
  if (HAZON.on) { const X = SPBELT.x * vw, Y = SPBELT.y * vh; SPHIT.push({ kind: 'belt', id: 'belt', x: X, y: Y, r: Math.max(28, R * .7), box: [spName('Asteroid belt', X, ktFloor(Y + R * .62 + 6, 18), Math.max(13, Math.min(16, vw * .0155)))] }); } }
const spPark = id => id === 'station' ? (spTall() ? [.26, .5] : [.35, .38]) : [GAL[id].x + (GAL[id].x > .7 ? -.09 : .09) * (spTall() ? 1.25 : 1), GAL[id].y + .045];      /* the ship waits beside a place, never on top of it */
function ktFly(R, dt) { let dx = 1, dy = -.3, W = R * 1.02, flame = false, ox = 0, oy = 0; const w = KT.worm;
  if (w) { const q = w.mouth ? spEase(w.q) : 0; if (!w.mouth) return; dx = w.left ? -1 : 1; dy = .3; const a = q * 2.2, L = Math.hypot(w.sx - w.x, w.sy - w.y) * (1 - q), A = Math.atan2(w.sy - w.y, w.sx - w.x) + a; return spShip(w.x + Math.cos(A) * L, w.y + Math.sin(A) * L, W * (1 - .93 * q), spTilt(dx, dy), dx < 0, true); }
  if (SP.to) { const T = GAL[SP.to]; dx = (T.x - SP.x) * vw; dy = (T.y - SP.y) * vh; const d = Math.hypot(T.x - SP.x, T.y - SP.y), step = .26 * dt, stop = SP.to === 'metrica' ? .13 : .085; flame = true; SP.ang = Math.atan2(dy, dx);
    if (KT.d0 == null || KT.to !== SP.to) { KT.d0 = d; KT.to = SP.to; const S0 = GAL.station; KT.side = dx * (S0.y - SP.y) * vh - dy * (S0.x - SP.x) * vw > 0 ? -1 : 1; } if (d <= step + stop) { KT.to = null; if (SP.to === 'metrica') return ktWorm('in'); return ktArrive(); } SP.x += (T.x - SP.x) / d * step; SP.y += (T.y - SP.y) / d * step; const L = Math.hypot(dx, dy) || 1, o = Math.sin(Math.PI * Math.max(0, Math.min(1, (KT.d0 - d) / Math.max(.01, KT.d0 - stop)))) * R * 1.35 * KT.side; ox = -dy / L * o; oy = dx / L * o; }
  else if (S.at) { const h = KT.hop && KT.hop.id === 'belt' ? KT.hop : null, p = h ? [SPBELT.x, SPBELT.y] : spPark(S.at), q = Math.min(1, dt * (h ? 3.2 : 4)); if (h) { dx = (p[0] - SP.x) * vw; dy = (p[1] - SP.y) * vh; flame = true; W *= 1 - .75 * spEase(Math.min(1, (tNow - h.t0) / h.t)); } SP.x += (p[0] - SP.x) * q; SP.y += (p[1] - SP.y) * q; }
  cx.globalCompositeOperation = 'lighter'; for (const t of TRAIL) { t[2] -= dt * .9; cx.fillStyle = `rgba(255,190,90,${Math.max(0, t[2]) * .6})`; circ(t[0] * vw, t[1] * vh, R * .045 * (1.4 - t[2])); cx.fill(); } cx.globalCompositeOperation = 'source-over'; while (TRAIL.length && TRAIL[0][2] <= 0) TRAIL.shift();
  const X = KT.px = SP.x * vw + ox, Y = KT.py = SP.y * vh + oy; if (SP.to) TRAIL.push([X / vw, Y / vh, 1]); spShip(X, Y, W, spTilt(dx, dy), dx < 0, flame);
  if (S.ship && !KT.hop && !SP.to) { cx.font = `italic 700 ${Math.max(13, Math.min(16, vw * .016))}px "Andika", "Trebuchet MS", sans-serif`; cx.textAlign = 'center'; const tw = cx.measureText(S.ship).width / 2, x = Math.max(tw + 4, Math.min(vw - tw - 4, X)), free = y => !SPHIT.some(h => (h.box || []).some(b => b && x + tw > b[0] && x - tw < b[2] && y + 5 > b[1] && y - 13 < b[3])), y = [Y - R * .36, Y + R * .5].find(free);
    if (y) { cx.lineJoin = 'round'; cx.lineWidth = 4; cx.strokeStyle = 'rgba(6,9,18,.85)'; cx.strokeText(S.ship, x, y); cx.fillStyle = '#ffd98a'; cx.fillText(S.ship, x, y); } } }
function ktArrive() { const id = SP.to; SP.to = null; SP.out = false; S.at = id; delete S.fly; save(); beep(520, .15); drawWords();
  say(id === 'metrica' ? KTW.metrica : id === 'numerix' ? 'Galaxy Numerix. One planet shines here: Voltara. A trade beacon floats beside it. Tap the planet to land. Or tap the beacon to trade.' : id === 'station' ? 'The KIS Station. Home. Tap it, or type dock, to go inside.' : `${GAL[id].name}. ${GAL[id].line} ${{ geometrica: 'One planet waits here: Zephyron. It is not built yet.', databa: 'Tally Station floats here, dark and quiet. A mission called Operation Stardust waits inside. Tap the galaxy again to dock. Or type: dock.' }[id] || ''}`); }

/* ---- Metrica's wormhole. Metrica is where things are measured, so measuring tapes wind along its walls ---- */
const KTGL = { c: null, g: null, u: null, no: false, px: 900, slow: 0 };      /* px: how finely it is drawn. An older iPad that falls behind gets a softer tunnel, never a jerky one */
const KTFRAG = `precision highp float; uniform vec2 R; uniform float T, Z, E;
float h(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fb(vec3 p) { return .55 * n(p) + .28 * n(p * 2.03 + 3.1) + .17 * n(p * 4.1 + 7.7); }
void main() { vec2 p = (gl_FragCoord.xy - .5 * R) / min(R.x, R.y) * 2.; p += .3 * vec2(sin(T * .9), cos(T * .7)) * (1. - smoothstep(0., 1.5, length(p)));
  float r = length(p) + 1e-4, a = atan(p.y, p.x), d = .6 / r + Z, tw = a + .5 * sin(d * .32) + d * .16; vec3 q = vec3(cos(tw) * 1.5, sin(tw) * 1.5, d * .8);
  float f = fb(q * 1.25), g = fb(q * vec3(3.4, 3.4, .55) + 9.), rg = pow(1. - abs(2. * g - 1.), 6.);
  vec3 c = mix(vec3(.015, .04, .17), vec3(.06, .33, .80), smoothstep(.3, .68, f)); c += vec3(.34, .10, .55) * smoothstep(.48, .74, fb(q * .8 + 20.)); c += vec3(.42, .88, 1.) * rg * .85;
  float k = fract(tw * 3. / 6.28318), s = (k - .5) / .085, near = smoothstep(.10, .34, r), al = d * 6., i = floor(al + .5), e = abs(al - i), big = step(mod(i, 5.), .5);
  float tape = smoothstep(1., .88, abs(s)), edge = smoothstep(.78, .88, abs(s)), tick = smoothstep(.13, .07, e) * step(s, mix(-.1, .5, big));
  vec3 gold = mix(vec3(.99, .84, .48), vec3(.86, .55, .22), edge); gold = mix(gold, vec3(.20, .11, .10), tick * near); c = mix(c, gold * (.55 + .6 * f) * (.35 + .75 * near), tape * smoothstep(.05, .2, r));
  float ring = smoothstep(.10, .0, abs(fract(d * .5) - .5)) * .5; c += vec3(.3, .7, 1.) * ring * ring * near;
  c *= .22 + 1.05 * smoothstep(.02, .8, r); c += vec3(.55, .84, 1.) * exp(-r * 7.) * 1.1; c *= 1. - .3 * smoothstep(1.1, 2.2, r);
  float w = E * 2.6; c = mix(c, vec3(.80, .93, 1.), smoothstep(w, w * .35 - .02, r) * step(.001, E)); gl_FragColor = vec4(c, 1.); }`;
function ktGl() { if (KTGL.g || KTGL.no) return KTGL.g; try { const c = document.createElement('canvas'), g = c.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!g) throw 0; const pr = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }'], [g.FRAGMENT_SHADER, KTFRAG]]) { const sh = g.createShader(t); g.shaderSource(sh, s); g.compileShader(sh); if (!g.getShaderParameter(sh, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(sh)); g.attachShader(pr, sh); }
    g.linkProgram(pr); g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'p'); g.vertexAttribPointer(g.getAttribLocation(pr, 'p'), 2, g.FLOAT, false, 0, 0); g.enableVertexAttribArray(g.getAttribLocation(pr, 'p'));
    KTGL.u = Object.fromEntries(['R', 'T', 'Z', 'E'].map(n => [n, g.getUniformLocation(pr, n)])); c.addEventListener('webglcontextlost', () => { KTGL.no = true; KTGL.g = null; }); KTGL.c = c; KTGL.g = g; } catch (e) { console.warn('wormhole: drawn the simple way', e); KTGL.no = true; } return KTGL.g; }
/* the tunnel, painted into a box of the picture. On a device that can't run the shader, rings do */
function ktTunnel(x, y, w, h, t, z, end) { const g = ktGl(); if (g) { const c = KTGL.c, s = Math.min(1, KTGL.px / Math.max(vw, vh)), W = Math.round(vw * s), H = Math.round(vh * s); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; g.viewport(0, 0, W, H); } g.uniform2f(KTGL.u.R, W, H); g.uniform1f(KTGL.u.T, t); g.uniform1f(KTGL.u.Z, z); g.uniform1f(KTGL.u.E, end); g.drawArrays(g.TRIANGLES, 0, 3); return cx.drawImage(c, x, y, w, h); }
  cx.fillStyle = '#071036'; cx.fillRect(x, y, w, h); const X = x + w / 2, Y = y + h / 2, M = Math.hypot(w, h) / 2; for (let i = 14; i > 0; i--) { const q = ((i - z * 2 % 1) / 14), r = M * q * q; cx.strokeStyle = i % 5 ? `rgba(90,180,255,${q})` : `rgba(255,214,122,${q})`; cx.lineWidth = 2 + q * 12; circ(X, Y, Math.max(1, r)); cx.stroke(); } if (end > 0) { cx.fillStyle = `rgba(206,238,255,${Math.min(1, end)})`; circ(X, Y, M * end); cx.fill(); } }
/* the window of the ship, seen from the pilot's seat */
function ktCockpit(al, t) { const j = calm ? 0 : Math.sin(t * 23) * 1.6 + Math.sin(t * 37) * 1.1, tall = spTall(), b = vh * (tall ? .84 : .8), e = Math.min(vw, vh) * .045; cx.save(); cx.globalAlpha = al; cx.translate(j, j * .7);
  const hole = () => { cx.moveTo(-20, b); cx.quadraticCurveTo(vw / 2, b - vh * .07, vw + 20, b); cx.lineTo(vw - e * .9, vh * .3); cx.quadraticCurveTo(vw - e * 1.4, e, vw - e * 5, e); cx.lineTo(e * 5, e); cx.quadraticCurveTo(e * 1.4, e, e * .9, vh * .3); cx.closePath(); };
  cx.beginPath(); cx.rect(-30, -30, vw + 60, vh + 60); hole(); const g = cx.createLinearGradient(0, 0, 0, vh); g.addColorStop(0, '#1b2444'); g.addColorStop(.75, '#121a35'); g.addColorStop(1, '#0a1024'); cx.fillStyle = g; cx.fill('evenodd');
  cx.beginPath(); hole(); cx.strokeStyle = '#e88a3a'; cx.lineWidth = Math.max(3, e * .16); cx.stroke(); cx.strokeStyle = 'rgba(150,220,255,.55)'; cx.lineWidth = 1.5; cx.stroke();
  for (const s of [-1, 1]) { cx.beginPath(); cx.moveTo(vw / 2 + s * vw * .17, -10); cx.lineTo(vw / 2 + s * vw * .3, b - vh * .028); cx.strokeStyle = '#16203f'; cx.lineWidth = e * .62; cx.stroke(); cx.strokeStyle = 'rgba(150,220,255,.3)'; cx.lineWidth = 1.5; cx.stroke(); }
  const n = tall ? 2 : 4; for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) / n, X = vw / 2 + (u + Math.sign(u) * .1) * vw * (tall ? 1.1 : .98), Y = b + vh * .02 + u * u * vh * .09, r = e * .52; cx.fillStyle = '#060b1c'; circ(X, Y + r, r); cx.fill(); cx.strokeStyle = '#f2dcae'; cx.lineWidth = 2; cx.stroke(); const A = -2.4 + 1.6 * (1 + Math.sin(t * (2.1 + i * .7) + i)); cx.strokeStyle = '#ffb23e'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(X, Y + r); cx.lineTo(X + Math.sin(A) * r * .75, Y + r - Math.cos(A) * r * .75); cx.stroke(); }
  cx.restore(); }
/* in: from the map into Metrica. out: from Metrica back to KIS */
function ktWorm(way) { const seen = (S.worm || {}).metrica, R = Math.min(vw, vh) * .135, X = (way === 'in' ? GAL.metrica.x : SP.x) * vw, Y = (way === 'in' ? GAL.metrica.y : SP.y) * vh; KT.worm = { way, t0: tNow, a: calm ? .01 : 1.25, b: calm ? .9 : seen ? 2.6 : 4.2, mouth: true, q: 0, x: X, y: Y, sx: way === 'in' ? KT.px : X - R * 1.4, sy: way === 'in' ? KT.py : Y, left: way === 'in' && X < KT.px, z: 0, seen: !!seen }; TRAIL.length = 0; say(KTW.worm); beep(90, 1.1, 'sawtooth'); }
function ktWormDraw(dt) { const w = KT.worm, t = tNow - w.t0; KTGL.slow = KTGL.slow * .9 + dt * .1; if (KTGL.slow > .036 && KTGL.px > 500) KTGL.px = 500; if (w.skip || t >= w.a + w.b) return ktWormEnd(); w.q = Math.min(1, t / w.a); w.mouth = w.q < 1; const u = Math.max(0, (t - w.a) / w.b); w.z += dt * (.9 + 2.6 * spStep(0, .5, u)); if (calm) w.z = 0;
  const end = spStep(.74, 1, u), m = Math.min(vw, vh) * .49, k = .03 + .97 * spStep(0, .78, w.q), f = spStep(.62, 1, w.q), r = m * k + (Math.hypot(vw, vh) * .51 - m) * f * k, X = w.x + (vw / 2 - w.x) * k, Y = w.y + (vh / 2 - w.y) * k, W = vw * (k + .25 * f * (1 - k)), H = vh * (k + .25 * f * (1 - k));
  if (w.mouth) { const gl = cx.createRadialGradient(X, Y, r * .8, X, Y, r * 1.25 + 14); gl.addColorStop(0, 'rgba(120,215,255,.85)'); gl.addColorStop(1, 'rgba(60,120,255,0)'); cx.fillStyle = gl; circ(X, Y, r * 1.25 + 14); cx.fill(); cx.save(); circ(X, Y, r); cx.clip(); ktTunnel(X - W / 2, Y - H / 2, W, H, t, w.z, 0); cx.restore(); } else { ktTunnel(0, 0, vw, vh, t, w.z, end); ktCockpit(spStep(0, .1, u), t); } }
function ktWormEnd() { const w = KT.worm; KT.worm = null; (S.worm || (S.worm = {})).metrica = 1; KT.glow = tNow; beep(620, .35);
  if (w.way === 'in') { ktArrive(); const p = spPark('metrica'); SP.x = p[0]; SP.y = p[1]; KT.in = 1; KT.scan = { t0: tNow + (calm ? 0 : .5), t: calm ? .01 : w.seen ? 1.5 : 3.4 }; return; }
  const p = spPark('station'); SP.x = p[0]; SP.y = p[1]; KT.in = 0; if (SP.to === 'station') return ktArrive(); save(); }
const ktGlow = () => { const k = KT.glow == null ? 1 : (tNow - KT.glow) / .7; if (k >= 1) return; cx.fillStyle = `rgba(206,238,255,${(1 - spEase(k)) * .95})`; cx.fillRect(0, 0, vw, vh); };

/* ---- inside Galaxy Metrica: the scan goes out from the ship. A planet that is safe lights up. The others stay dark ---- */
const KTDARK = {};
function ktDark(id) { const i = spImg(id); if (!i) return null; if (!KTDARK[id]) { const c = KTDARK[id] = document.createElement('canvas'), g = c.getContext('2d'); c.width = i.naturalWidth; c.height = i.naturalHeight; g.filter = 'none'; g.drawImage(i, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(14,20,50,.74)'; g.fillRect(0, 0, c.width, c.height); } return KTDARK[id]; }
const ktHome = () => { const p = spSpot(METRICA), W = Math.min(vw, vh) * .23; return [p.x, p.y, W]; };
function ktReach(p) { const s = KT.scan; if (!s) return 1; const h = ktHome(), d = Math.hypot(p.x - h[0], p.y - h[1]), far = Math.hypot(vw, vh), r = far * (tNow - s.t0) / s.t; return Math.max(0, Math.min(1, (r - d) / (far * .09))); }
function ktMetrica(k, dt) { const bg = spImg('in_metrica'); cx.globalAlpha = spStep(.1, .7, k); if (bg) { const s = Math.max(vw / bg.naturalWidth, vh / bg.naturalHeight) * (1.02 + .1 * k), W = bg.naturalWidth * s, H = bg.naturalHeight * s; cx.fillStyle = '#070d22'; cx.fillRect(0, 0, vw, vh); cx.drawImage(bg, vw / 2 - W / 2, vh / 2 - H / 2, W, H); }
  for (let i = 0; i < 90; i++) { cx.fillStyle = `rgba(226,240,255,${.3 + .5 * beltHash(i, 13) + (calm || i % 6 ? 0 : .2 * Math.sin(tNow * 1.4 + i))})`; circ(beltHash(i, 17) * vw, beltHash(i, 19) * vh, .5 + Math.pow(beltHash(i, 23), 4) * 1.7); cx.fill(); }
  const big = .25 + .75 * spEase(k), list = METRICA.here, at = list.map(spSpot), done = ktDone(); if (done && KT.scan) KT.scan = null; cx.save(); cx.translate(vw / 2, vh / 2); cx.scale(big, big); cx.translate(-vw / 2, -vh / 2);
  list.forEach((o, i) => { const p = at[i], W = p.r * 2 * (o.span || 1), Y = p.y + (calm ? 0 : Math.sin(tNow * .5 + p.x) * 2.2), q = ktReach(p), lit = o.dark ? 0 : spEase(q), im = spImg(o.id), dk = ktDark(o.id); if (!im) return; const H = W * im.naturalHeight / im.naturalWidth;
    if (lit > 0) { const pu = calm ? 1 : 1 + .1 * Math.sin(tNow * 1.7 + i), R1 = p.r * (1.5 + .25 * (1 - lit)) * pu, g = cx.createRadialGradient(p.x, Y, p.r * .85, p.x, Y, R1); g.addColorStop(0, rgba(o.rim, .62 * lit)); g.addColorStop(1, rgba(o.rim, 0)); cx.fillStyle = g; circ(p.x, Y, R1); cx.fill(); }
    if (dk && lit < 1) cx.drawImage(dk, p.x - W / 2, Y - H / 2, W, H); const ask = KT.ask && KT.ask.id === o.id ? 1 - Math.min(1, (tNow - KT.ask.t0) / 5) : 0, al = k * (o.dark ? .5 * spStep(0, .25, ask) : lit); if (al > 0) { const A = cx.globalAlpha; cx.globalAlpha = A * al; cx.drawImage(im, p.x - W / 2, Y - H / 2, W, H); cx.globalAlpha = A; }
    if (KT.scan && q > 0 && q < 1 || ask > .8) { const z = ask > .8 ? (1 - ask) * 5 : q; cx.strokeStyle = o.dark ? `rgba(190,205,240,${.8 * (1 - z)})` : rgba(o.rim, .95 * (1 - z)); cx.lineWidth = 3; circ(p.x, Y, p.r * (1.05 + .4 * z)); cx.stroke(); } });
  if (KT.scan) { const s = KT.scan, h = ktHome(), far = Math.hypot(vw, vh), r = far * (tNow - s.t0) / s.t; if (r > 0) { const g = cx.createRadialGradient(h[0], h[1], Math.max(0, r - far * .13), h[0], h[1], r); g.addColorStop(0, 'rgba(110,235,200,0)'); g.addColorStop(1, 'rgba(140,255,220,.3)'); cx.fillStyle = g; circ(h[0], h[1], r); cx.fill(); cx.strokeStyle = 'rgba(190,255,232,.85)'; cx.lineWidth = 2.5; circ(h[0], h[1], r); cx.stroke(); } }
  cx.restore(); cx.globalAlpha = 1;
  if (k > .9) list.forEach((o, i) => { const p = at[i]; if (o.dark) { if (ktReach(p) >= 1) SPHIT.push({ kind: 'dark', id: o.id, o, x: p.x, y: p.y, r: Math.max(30, p.r * 1.25) }); return; } const q = ktReach(p); if (q < 1) return; SPHIT.push({ kind: 'planet', id: o.id, o, x: p.x, y: p.y, r: Math.max(30, p.r * 1.08), box: [spName(o.name, p.x, ktFloor(p.y + p.r + 20, 20))] }); });
  ktOwn(k, list, at); }
/* the ship in the galaxy: it waits low on the left, shrinks as it flies to a planet, and grows as it comes back from one */
function ktOwn(k, list, at) { const h = ktHome(), hop = KT.hop; let x = h[0], y = h[1] + (calm ? 0 : Math.sin(tNow * .6) * 3), w = h[2], dx = 1, dy = -.45, q0 = spStep(.3, 1, k); if (q0 <= 0) return;
  if (hop) { const i = list.findIndex(o => o.id === hop.id), p = at[i]; if (p) { const u = spEase(Math.max(0, Math.min(1, (tNow - hop.t0) / hop.t))), q = hop.back ? 1 - u : u; x = h[0] + (p.x - h[0]) * q; y = h[1] + (p.y - h[1]) * q - Math.sin(q * Math.PI) * vh * .05; w = h[2] * (1 - .9 * q); dx = (p.x - h[0]) * (hop.back ? -1 : 1); dy = (p.y - h[1]) * (hop.back ? -1 : 1); if (hop.back && u > .8) dx = 1; } } else if (k < 1) x = h[0] - (1 - q0) * (h[0] + h[2]);
  spShip(x, y, w, spTilt(dx, dy), dx < 0, !!hop || k < 1); if (!hop && k > .9) SPHIT.push({ kind: 'ship', id: 'ship', x, y, r: w * .42 }); }

/* ---- one frame of space ---- */
function drawSpace(dt) {
  if (widget && widget.kind === 'haz') return drawBelt(dt);
  if (widget && widget.kind === 'market') return GMQTrade.frame(dt);
  if (widget && widget.kind === 'trade') return drawTrade(dt);
  if (SP.seen == null || tNow - SP.seen > .4) { const from = SP.seen == null ? null : KT.last; SP.out = false; KT.hop = null; KT.worm = null; KT.scan = null; KT.ask = null; KT.in = ktIn() ? 1 : 0; if (KT.in && SPMODE[from]) KT.hop = { id: SPMODE[from], t0: tNow, t: calm ? .5 : 1.3, back: true }; KT.last = null; if (SP.to === 'metrica' && !S.at) { S.at = 'metrica'; SP.to = null; delete S.fly; KT.in = 1; } }      /* back in space from a world: open inside the galaxy, with the ship rising from it */
  SP.seen = tNow; SPHIT = []; const R = Math.min(vw, vh) * .135;
  if (KT.worm && !KT.worm.mouth) { ktWormDraw(dt); return ktGlow(); }
  KT.in = Math.max(0, Math.min(1, KT.in + (ktIn() ? 1.3 : -1.7) * (calm ? 3 : 1) * dt)); const k = KT.in;
  if (k < 1) { spSky(); cx.save(); if (k > 0) { const e = spEase(k), z = 1 + e * 3.4, X = GAL.metrica.x * vw, Y = GAL.metrica.y * vh; cx.translate(X + (vw / 2 - X) * e, Y + (vh / 2 - Y) * e); cx.scale(z, z); cx.translate(-X, -Y); } ktMap(R, dt); if (k === 0 && !KT.worm) nearDraw(R, dt); if (KT.worm) ktWormDraw(dt); if (k < .3) ktFly(R, dt); cx.restore(); }
  if (k > 0) { NEAR.drawn = []; ktMetrica(k, dt); }
  SP.zoom = Math.max(0, Math.min(1, SP.zoom + (ktNear() ? .9 : -3) * dt)); if (SP.zoom > 0) ktNumerix();
  ktGlow(); const hop = KT.hop; if (hop && tNow - hop.t0 >= hop.t) { KT.hop = null; if (!hop.back && hop.done) hop.done(); } }

/* ---- choosing ---- */
function flyTo(id, out) {
  if (id === 'patternox') return out('The wormhole to Patternox is broken. It is closed for now.');
  if (spBusy()) return out('You are in the middle of a task. Finish it first.');
  if (SP.to || !S.at) return out(`Your ship is on its way to ${galName(SP.to || id)}. Wait until it gets there.`);
  if (KT.hop && !KT.hop.back) return;
  if (id === 'station' && S.at === 'station') return dockStation(out);
  if (id === S.at) { if (!SP.out) return out('You are here already.'); SP.out = false; drawWords(); beep(420, .1); return out(id === 'metrica' ? KTW.hint : spaceHint()); }
  const from = S.at; widget = null; closeToy(); KT.hop = null; KT.ask = null; SP.out = false; hazFly(id); save(); drawWords(); out(`You fly to ${galName(id)}.`); if (from === 'metrica') ktWorm('out'); }
function hazFly(id) { SP.from = S.at || SP.from || null; SP.to = id; S.at = null; S.fly = id; beep(200, .4, 'sawtooth'); }      /* S.fly: where the ship is going, so a game closed on the way opens there */
function ktOut() { if (!(ktIn() || ktNear()) || spBusy() || (KT.hop && !KT.hop.back)) return; KT.hop = null; KT.scan = null; KT.ask = null; SP.out = true; const p = spPark(S.at); SP.x = p[0]; SP.y = p[1]; drawWords(); beep(320, .12); say(KTW.map); }
function ktBelt() { beep(200, .4, 'sawtooth'); KT.hop = { id: 'belt', t0: tNow, t: calm ? .4 : 1.2, done: () => { say('You steer into the asteroid belt, for practice.'); startHaz(BELT().lvl, null); } }; }
function tapSpace(e) { const r = cv.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * vw, py = (e.clientY - r.top) / r.height * vh;
  if (widget && widget.kind === 'market') return GMQTrade.tap(px, py);
  if (widget && widget.kind === 'trade') return tradeTap(px / vw, py / vh);
  if (widget && widget.kind === 'haz') return;
  if (KT.worm || (KT.hop && !KT.hop.back)) return;
  if (ktNear() && SP.zoom > .6) { const m = Math.min(vw, vh); if (Math.hypot(px - .2 * vw, py - .26 * vh) < m * .1) return say(tradeTry()); if (Math.hypot(px - .56 * vw, py - .5 * vh) < m * .34) return landSay(vLandLine(), say); return; }
  if (ktIn() && KT.scan) { KT.scan.t0 = tNow - KT.scan.t; return beep(520, .04); }      /* a touch finishes the scan */
  const own = spHit(px, py), sure = own && (own.kind === 'planet' || Math.hypot(px - own.x, py - own.y) < own.r * .6), mate = sure || ktIn() ? null : nearHit(px, py);
  if (mate) { if (mate.chip) { beep(520, .04); return say(nearChipWords(mate)); } NEAR.sel = mate.id; beep(520, .04); say(nearAbout(mate)); if (nearCanAsk(mate)) nearAsk(mate); return; }      /* [124.18] a classmate's ship; at my galaxy: ask for a battle */
  if (!own) { if (!NEAR.live && KT.in === 0 && GHOSTS.some(g => { const [gx, gy] = ghostPos(g); return Math.hypot(px - gx * vw, py - gy * vh) < 28; })) say("Another cadet. Battles with other cadets come later. A practice battle waits in the station's Launch Bay."); return; }
  if (spBusy()) return say('You are in the middle of a task. Finish it first.');
  if (own.kind === 'ship') return say(`Your ship${S.ship ? ', the ' + S.ship : ''}. ` + spaceHint());
  if (own.kind === 'dark') { KT.ask = { id: own.id, t0: tNow }; beep(180, .18); return say(KTW[own.id]); }
  if (own.kind === 'belt') return SP.to ? say(spaceHint()) : ktBelt();
  if (own.kind === 'galaxy') { if (own.id === 'databa' && S.at === 'databa' && !SP.to) return landTally(); return flyTo(own.id, say); }
  beep(200, .4, 'sawtooth'); KT.ask = null; if (!widget) closeToy(); KT.hop = { id: own.id, t0: tNow, t: calm ? .5 : 1.4, done: own.o.go }; }
function spaceHint() { if (SP.to) return 'Your ship is on its way. Wait until it arrives.';
  if (ktIn()) return KTW.hint;
  if (S.at === 'numerix' && !SP.out) return tradeOpen() ? 'Tap the trade beacon to trade. Or tap the planet to land on Voltara.' : 'Tap the planet to land on Voltara.';
  if (S.at === 'station') return 'Tap the KIS Station to dock. Or tap a galaxy to fly there.';
  return S.at === 'databa' ? 'Tap the galaxy again to dock. Or tap another galaxy to fly there.' : KTW.map; }

/* ---- the picture fills the screen while you fly. Everything that was beside it is behind Menu ---- */
function ktTick() { if (KT.full && !((KT.n = (KT.n | 0) + 1) % 8)) { const l = document.getElementById('log'); KT.cap = l && l.offsetHeight ? l.offsetHeight + 16 : 20; } if (S.mode !== 'space') KT.last = S.mode; const full = S.mode === 'space' && !widget && !FLY, b = document.body; if (KT.full !== full) { KT.full = full; if (full && READ.open) readOk(true); b.classList.toggle('trip', full); if (!full) KT.menu = false; try { fit(); } catch (e) {} }
  if (b.classList.contains('tripmenu') !== (full && KT.menu)) { b.classList.toggle('tripmenu', full && KT.menu); $('ktmenu').textContent = KT.menu ? 'Close' : 'Menu'; $('ktmenu').setAttribute('aria-expanded', String(KT.menu)); }
  const show = (id, on) => { const el = $(id); if (el.hidden === on) el.hidden = !on; }, w = KT.worm; show('ktmenu', full && !w); show('ktmap', full && !w && !(KT.hop && !KT.hop.back) && (ktIn() || ktNear())); show('ktskip', full && !!w && w.seen); if (b.classList.contains('tripworm') !== !!w) b.classList.toggle('tripworm', !!w); }
$('ktmenu').addEventListener('click', () => { KT.menu = !KT.menu; beep(420, .05); });
$('ktmap').addEventListener('click', () => { KT.menu = false; ktOut(); });
$('ktskip').addEventListener('click', () => { if (KT.worm) KT.worm.skip = true; });
