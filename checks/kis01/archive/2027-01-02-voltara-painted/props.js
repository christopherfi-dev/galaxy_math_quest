// The few things the seven paintings don't have, drawn in their style: brown ink, a wash of colour, paper grain. make.py runs this.
// Each one is a picture with a clear background, at the paintings' own size (2720 across).
const { chromium } = require('playwright'), OUT = (process.argv[2] || '.').replace(/\/$/, '') + '/';
const INK = '#43302f', P = {};
const line = (d, w = 5, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fill = (d, c, w = 5, s = INK) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const wash = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
const DEFS = seed => `<defs>
 <filter id="hand" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>
 <filter id="paint" x="-6%" y="-6%" width="112%" height="112%">
  <feTurbulence type="fractalNoise" baseFrequency=".014 .02" numOctaves="4" seed="${seed + 4}" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 .28  0 0 0 0 .2  0 0 0 0 .38  1.3 0 0 0 -.56" result="d"/><feComposite in="d" in2="SourceAlpha" operator="in" result="dark"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .9  0 1.1 0 0 -.56" result="l"/><feComposite in="l" in2="SourceAlpha" operator="in" result="light"/>
  <feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="${seed + 9}" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 .98  0 0 0 0 .94  .5 0 0 0 -.21" result="gg"/><feComposite in="gg" in2="SourceAlpha" operator="in" result="grain"/>
  <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -2.4 -2.4 -2.4 1 1.9" result="i0"/><feComposite in="i0" in2="SourceAlpha" operator="in" result="ink"/><feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="dark"/><feMergeNode in="light"/><feMergeNode in="grain"/><feMergeNode in="ink"/></feMerge>
  <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="${seed}" result="h"/><feDisplacementMap in="m" in2="h" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>
 <filter id="soft"><feGaussianBlur stdDeviation="7"/></filter><filter id="soft3"><feGaussianBlur stdDeviation="3"/></filter></defs>`;
const pic = (name, w, h, paint, over = '', seed = 3) => { P[name] = [w, h, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${DEFS(seed)}<g filter="url(#paint)">${paint}</g><g filter="url(#hand)">${over}</g></svg>`]; };

// ---- four stepping stones, each with its number carved on the top ----
const DIGIT = { 1: 'M-13 -14 L4 -28 V30 M-14 30 H22', 2: 'M-22 -12 C-20 -34 22 -34 20 -8 C18 8 -12 14 -22 30 H24', 3: 'M-20 -20 C-8 -36 24 -30 18 -8 C14 2 2 2 -4 1 C12 0 26 10 20 22 C12 38 -14 34 -22 20', 4: 'M10 30 V-28 L-24 12 H26' };
[1, 2, 3, 4].forEach(n => {
  const top = ['M14 62 C20 26 90 10 158 12 C230 12 286 32 288 64 C286 96 222 112 150 110 C74 110 12 94 14 62Z', 'M12 58 C24 22 102 12 166 10 C238 14 292 38 286 68 C276 100 208 110 142 110 C66 108 8 92 12 58Z', 'M16 66 C14 30 78 8 146 10 C216 8 290 28 290 60 C288 96 232 112 160 112 C88 112 20 98 16 66Z', 'M14 60 C22 28 84 12 152 10 C226 10 284 36 288 66 C282 98 214 112 148 110 C80 110 10 92 14 60Z'][n - 1];
  const side = 'M14 62 C12 96 22 128 52 142 C104 160 206 160 254 140 C282 126 290 98 288 64 C284 98 220 112 150 110 C76 110 14 96 14 62Z';
  const dig = `<g transform="translate(150 58) scale(1.3 .84)">`;
  pic('stone' + n, 302, 168, fill(side, '#857c95') + wash('M150 112 C220 112 282 98 288 66 C290 98 282 126 254 140 C226 152 190 156 150 156Z', '#5b5272', .45) + fill(top, '#cfc8d6') + wash('M40 50 C70 24 150 18 200 24 C150 30 84 40 60 66Z', '#f4eff2', .7)
    + wash('M18 70 C34 92 66 102 98 104 C76 88 52 78 18 70Z', '#8fb07a', .9) + wash('M226 20 C262 26 284 42 286 58 C264 50 240 40 226 20Z', '#9dbb80', .85),
    dig + line(DIGIT[n], 13, '#6c5f7c') + `<g transform="translate(-1.500 -2.500)">${line(DIGIT[n], 9, '#4a3c52')}</g></g>` + line('M92 128 L96 144 M206 124 L212 142 M58 98 C70 104 84 106 98 107', 3, '#5b4b58') + line('M30 76 l4 -9 M40 82 l3 -10 M52 88 l5 -9', 3, '#58773f'), 3 + n);
});

// ---- the round rock, and the little mound with the tiny door behind it ----
pic('rock', 300, 262, fill('M30 176 C14 112 54 44 124 24 C196 8 262 54 276 122 C286 178 268 226 214 240 C150 252 54 246 30 176Z', '#a9a3b8') + wash('M276 122 C286 178 268 226 214 240 C150 252 62 246 36 190 C96 222 190 220 236 176 C262 150 270 140 276 122Z', '#6d6488', .55)
  + wash('M66 82 C88 48 128 34 160 36 C128 52 104 76 92 112 C78 108 66 98 66 82Z', '#eee9f0', .8) + wash('M40 186 C60 168 92 176 104 196 C118 214 92 234 70 226 C54 218 42 206 40 186Z', '#8cab72', .85),
  line('M182 60 C196 84 190 98 206 118 M206 118 l16 -4 M126 150 C142 162 150 160 166 172 M58 132 l14 12', 3.500, '#5d5068') + line('M14 246 l8 -20 M26 250 l2 -24 M40 250 l10 -22 M232 250 l8 -20 M248 250 l2 -26 M262 250 l12 -22', 4, '#4f7a3c'), 11);
const hump = 'M4 300 C10 268 30 250 42 214 C58 164 96 120 140 100 C176 80 232 66 282 82 C336 94 372 132 394 178 C410 212 424 224 436 262 C440 276 442 288 444 300 Z', tuft = (x, y, s = 1, c = '#4f7a3c') => line(`M${x} ${y} l${-7 * s} ${-20 * s} M${x + 8 * s} ${y} l${1 * s} ${-27 * s} M${x + 16 * s} ${y} l${9 * s} ${-19 * s}`, 4, c);
pic('door', 448, 312, wash(hump, '#9dbd63') + wash('M4 300 C10 268 30 250 42 214 C58 164 96 120 140 100 C160 92 190 84 214 82 C150 120 112 190 104 300Z', '#cfe08a', .6) + wash('M444 300 C442 276 424 224 410 200 C394 150 350 100 282 82 C326 120 356 200 352 300Z', '#5f8a4e', .5)
  + fill('M150 292 V194 C150 144 184 120 216 120 C250 120 284 144 284 194 V292Z', '#b9a58e') + fill('M168 292 V198 C168 160 192 142 217 142 C242 142 266 160 266 198 V292Z', '#a8643c') + wash('M168 292 V198 C168 174 178 160 192 152 V292Z', '#cf8a58', .7)
  + `<circle cx="217" cy="184" r="15" fill="#f7e6a0" stroke="${INK}" stroke-width="4"/>`,
  line('M30 246 C34 236 38 226 42 214 C58 164 96 120 140 100 C176 80 232 66 282 82 C336 94 372 132 394 178 C402 194 410 206 418 220', 5) + line('M192 154 V290 M217 200 V290 M242 154 V290', 3, '#6f3d22') + line('M217 170 V198 M203 184 H231', 3) + `<circle cx="253" cy="230" r="6" fill="#e5b84c" stroke="${INK}" stroke-width="3"/>` + line('M150 194 l14 4 M158 162 l13 8 M184 132 l7 12 M217 121 v14 M250 133 l-7 11 M276 162 l-13 8 M284 194 l-14 4', 3, '#7c6a58')
  + line('M200 292 C222 276 292 280 322 292 C340 300 362 296 384 302', 5, '#3b3a4a') + [[20, 300, 1], [62, 296, 1.1], [112, 300, 1], [300, 308, .8], [352, 300, 1.1], [404, 300, 1], [92, 144, .8], [150, 102, .8], [300, 92, .8], [368, 148, .8], [58, 220, .7], [380, 230, .7]].map(q => tuft(...q)).join('')
  + [[98, 218], [350, 176], [328, 236], [86, 180]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="${['#f6c1d8', '#fff3c0'][i % 2]}" stroke="#8a5a72" stroke-width="2.500"/>`).join(''), 17);

// ---- the sign on the far bank ----
pic('citysign', 330, 330, fill('M150 90 L176 88 L180 322 L150 322Z', '#9a6a44') + wash('M166 90 L176 88 L180 322 L168 322Z', '#6b4429', .6) + fill('M22 40 L232 26 L304 78 L236 132 L26 126 L36 84Z', '#d9ad77') + wash('M34 44 L230 31 L252 48 L36 62Z', '#f2d4a2', .8) + wash('M30 110 L244 112 L236 130 L28 124Z', '#9c6b42', .55),
  line('M52 74 C90 66 120 78 158 70 M196 112 C214 106 226 110 240 106 M60 116 C92 110 110 118 140 112', 2.500, '#9a6b42')
  + line('M84 62 C70 54 52 62 54 82 C54 102 74 106 86 98 M102 60 L102 102 M118 61 L146 59 M132 60 L132 103 M156 59 L169 79 L183 58 M169 79 L169 102', 8, '#4a2c22') + line('M204 81 H256 M240 66 L258 81 L242 96', 8, '#4a2c22')
  + line('M138 322 l-8 -22 M148 324 l-2 -28 M186 324 l6 -26 M196 324 l12 -20', 4, '#4f7a3c') + `<circle cx="163" cy="46" r="4.500" fill="#5b4b48"/><circle cx="164" cy="114" r="4.500" fill="#5b4b48"/>`, 23);

// ---- SOS, by hand, on the blank notice ----
pic('sos', 290, 186, '', line('M84 42 C66 22 30 30 34 54 C38 78 84 70 84 98 C82 122 44 124 30 104', 15, '#b3392c') + line('M146 30 C112 30 108 116 144 118 C182 116 180 30 146 30Z', 15, '#b3392c') + line('M254 42 C238 22 202 30 206 54 C210 78 256 70 256 98 C254 122 216 124 202 104', 15, '#b3392c')
  + line('M34 146 C60 140 84 150 110 144 C136 140 150 150 176 145 M192 146 C212 142 234 150 256 144 M44 166 C70 161 96 170 128 165 M146 166 C176 162 206 170 240 165', 4.500, '#5b4b48'), 31);

// ---- the tower's door, standing open: the energy inside ----
const gem = (x, y, w, h, a, b, c) => `<g transform="translate(${x} ${y})">${fill(`M0 ${-h} L${w} ${-h * .62} L${w * .82} 0 L${-w * .82} 0 L${-w} ${-h * .62}Z`, a, 3.500, '#33264a')}${wash(`M0 ${-h} L${w * .2} ${-h * .56} L0 0 L${-w * .82} 0 L${-w} ${-h * .62}Z`, b, .9)}${wash(`M0 ${-h} L${w} ${-h * .62} L${w * .2} ${-h * .56}Z`, c, .9)}</g>`;
// the doorway's own shape, twice the painting's size
const DOORWAY = 'M6 282 V94 C8 54 34 20 76 3 C118 20 144 54 146 94 V282Z';
pic('opendoor', 152, 284, wash(DOORWAY, '#1b1533') + `<clipPath id="in"><path d="${DOORWAY}"/></clipPath><g clip-path="url(#in)">` + wash('M0 284 V150 C30 116 122 116 152 150 V284Z', '#4b3a8c', .75)
  + gem(46, 196, 20, 74, '#a58bf0', '#cdbcff', '#f2ecff') + gem(108, 198, 20, 66, '#63c987', '#a4eebb', '#eafff0') + gem(77, 214, 24, 96, '#ffb547', '#ffd98c', '#fff6dc') + gem(32, 274, 24, 74, '#63c987', '#a4eebb', '#eafff0') + gem(122, 274, 24, 78, '#a58bf0', '#cdbcff', '#f2ecff') + gem(77, 284, 27, 82, '#8b73e6', '#c3b0ff', '#f2ecff') + '</g>', '', 41);

// ---- what lies about when the Recycling Plant was dark ----
const sack = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${fill('M-44 0 C-60 -40 -34 -70 -12 -76 L-18 -94 L14 -96 L10 -76 C36 -68 58 -38 44 0Z', c)}${wash('M10 -76 C36 -68 58 -38 44 0 L16 0 C34 -30 26 -60 10 -76Z', '#3d3350', .4)}</g>`;
const tin = (x, y, s, a, c) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${fill('M-20 -52 V0 C-20 10 20 10 20 0 V-52Z', c)}<ellipse cx="0" cy="-52" rx="20" ry="7" fill="#e9e4ea" stroke="${INK}" stroke-width="5"/>${line('M-20 -36 C-8 -30 8 -30 20 -36 M-20 -14 C-8 -8 8 -8 20 -14', 3)}</g>`;
const box = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${fill('M-50 -52 L20 -58 L24 0 L-48 6Z', c)}${fill('M20 -58 L50 -44 L52 -2 L24 0Z', '#8d6242')}${fill('M-50 -52 L-20 -70 L48 -66 L50 -44 L20 -58Z', '#dcb487')}${line('M-16 -54 L-13 2', 3)}</g>`;
pic('heap1', 300, 150, sack(92, 132, 1.05, '#8a8398') + box(196, 130, 1, '#bd8d5f') + tin(140, 140, .8, 62, '#c9603f') + tin(262, 138, .7, -8, '#6f9fb0'), line('M60 142 C110 148 200 148 274 142', 3, '#6b5a68'), 51);
pic('heap2', 240, 130, box(84, 112, .9, '#b28558') + tin(150, 118, .9, -70, '#7fae8a') + sack(188, 116, .75, '#a19186') + tin(40, 118, .6, 14, '#d5a24a'), line('M30 122 C80 128 170 128 220 122', 3, '#6b5a68'), 57);

// ---- the brass plate on the long desk ----
P.plate = [300, 60, `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="60" viewBox="0 0 300 60">${DEFS(61)}<g filter="url(#hand)"><text x="150" y="42" text-anchor="middle" font-family="Caladea, serif" font-weight="700" font-size="33" textLength="272" fill="#f3dfa6" opacity=".8">ENERGY COUNCIL</text></g><g filter="url(#hand)" transform="translate(-1.200 -2)"><text x="150" y="42" text-anchor="middle" font-family="Caladea, serif" font-weight="700" font-size="33" textLength="272" fill="#3f2a17">ENERGY COUNCIL</text></g></svg>`];

(async () => { const b = await chromium.launch(), p = await b.newPage({ deviceScaleFactor: 1 });
  for (const k in P) { const [w, h, svg] = P[k]; await p.setViewportSize({ width: w, height: h }); await p.setContent(`<style>*{margin:0;padding:0}html,body{background:transparent;overflow:hidden}svg{display:block}</style>${svg}`); await p.screenshot({ path: `${OUT}p_${k}.png`, omitBackground: true }); }
  await b.close(); console.log(Object.keys(P).join(' ')); })();
