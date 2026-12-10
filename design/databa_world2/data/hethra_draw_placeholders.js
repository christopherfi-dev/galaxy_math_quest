// Run: node design/databa_world2/data/hethra_draw_placeholders.js (from the repository; needs Playwright)
// Version 139: Hethra's placeholder backdrops, drawn from design/databa_world2/data/hethra_placeholder_layout.json.
// Writes docs/rooms/img/he_<code>_1180.(jpg|webp) and he_<code>_2360.(jpg|webp), the same names and sizes as Tamber's, so Marc's pictures drop in.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..'), L = JSON.parse(fs.readFileSync(path.join(ROOT, 'design/databa_world2/data/hethra_placeholder_layout.json'), 'utf8'));
const NAMES = { HE01: 'Landing shelf', HE02: 'Hollowside lane', HE03: 'The Grit Stone square', HE04: "Teffin's home", HE05: "Grandmother Hussa's home", HE06: 'The gumbal fold', HU1: 'The pebble board, close up', HU2: 'The cloth, close up' };
const ink = '#3a1d10';
function shape(k, b) { const [x0, y0, x1, y1] = b, w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2;
  const o = `stroke="${ink}" stroke-width="6" stroke-linejoin="round"`;
  switch (k) {
    case 'fins': return [0, 1, 2, 3, 4, 5, 6].map(i => { const x = x0 + i * w / 7, ww = w / 7 * .8; return `<path d="M${x} ${y1} L${x + ww * .2} ${y0 + 40 + (i % 3) * 30} Q${x + ww * .5} ${y0 + (i % 2) * 40} ${x + ww * .8} ${y0 + 50} L${x + ww} ${y1} Z" fill="#9b4a2a" ${o}/><circle cx="${x + ww * .3}" cy="${y1 - 50}" r="16" fill="#5a2a18"/>`; }).join('');
    case 'shelf': return `<path d="M${x0} ${y0 + 40} Q${cx} ${y0 - 20} ${x1} ${y0 + 60} L${x1} ${y1} L${x0} ${y1} Z" fill="#b5603a" ${o}/>`;
    case 'rock': return `<path d="M${x0} ${y1} Q${x0 + w * .1} ${y0} ${cx} ${y0} Q${x1} ${y0 + h * .2} ${x1} ${y1} Z" fill="#8c4426" ${o}/><path d="M${x0 - 60} ${y1} Q${x0 - 20} ${y0 + h * .5} ${x0 + w * .15} ${y0 + h * .3} L${x0 + w * .1} ${y1} Z" fill="#d9874f"/>`;
    case 'ship': return `<g ${o}><ellipse cx="${cx}" cy="${y0 + h * .55}" rx="${w * .42}" ry="${h * .22}" fill="#e8eef4"/><circle cx="${cx + w * .18}" cy="${y0 + h * .5}" r="${h * .1}" fill="#4a8ad0"/><path d="M${cx - w * .3} ${y0 + h * .7} L${cx - w * .38} ${y1} M${cx + w * .3} ${y0 + h * .7} L${cx + w * .38} ${y1}" stroke="${ink}" stroke-width="10"/><path d="M${cx - w * .42} ${y0 + h * .55} L${cx - w * .5} ${y0 + h * .3} L${cx - w * .3} ${y0 + h * .45}" fill="#e07a3a"/></g>`;
    case 'finL': case 'finR': { const l = k === 'finL'; return `<path d="M${x0} ${y1} L${x0} ${y0 + 80} Q${cx} ${y0 - 40} ${x1} ${y0 + 120} L${x1} ${y1} Z" fill="#a0502c" ${o}/>`; }
    case 'finBack': return `<path d="M${x0} ${y1} L${x0} ${y0 + 60} Q${x0 + w * .25} ${y0} ${x0 + w * .5} ${y0 + 50} Q${x0 + w * .75} ${y0 + 10} ${x1} ${y0 + 70} L${x1} ${y1} Z" fill="#a85a32" ${o}/>`;
    case 'door': case 'doorShut': return `<ellipse cx="${cx}" cy="${(y0 + y1) / 2}" rx="${w / 2}" ry="${h / 2}" fill="${k === 'door' ? '#2a120a' : '#7a3c22'}" ${o}/>` + (k === 'door' ? `<ellipse cx="${x1 + 10}" cy="${(y0 + y1) / 2}" rx="${w * .18}" ry="${h / 2}" fill="#7a3c22" ${o}/>` : `<circle cx="${cx}" cy="${(y0 + y1) / 2}" r="${w * .08}" fill="#4a2414"/>`);
    case 'path': return `<path d="M${x0} ${y1} Q${cx} ${y0} ${x1} ${y1}" fill="#d48a58" stroke="none"/>`;
    case 'pathDown': return `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#d08453"/>`;
    case 'bench': return `<g ${o}><rect x="${x0}" y="${y0}" width="${w}" height="30" rx="8" fill="#8a5a36"/><rect x="${x0 + 30}" y="${y0 + 30}" width="24" height="${h - 30}" fill="#6a4226"/><rect x="${x1 - 54}" y="${y0 + 30}" width="24" height="${h - 30}" fill="#6a4226"/><circle cx="${x0 + 42}" cy="${y1 - 10}" r="20" fill="#6c625a"/><circle cx="${x1 - 42}" cy="${y1 - 10}" r="20" fill="#6c625a"/></g>`;
    case 'peg': return `<g ${o}><rect x="${cx - 8}" y="${y0}" width="16" height="30" fill="#6a4226"/><path d="M${x0} ${y0 + 30} Q${cx} ${y0 + 10} ${x1} ${y0 + 30} L${x1 + 10} ${y1} L${x0 - 10} ${y1} Z" fill="#c9a160"/></g>`;
    case 'gritStone': return `<path d="M${x0} ${y1} L${x0 + 20} ${y0 + 40} Q${cx} ${y0 - 20} ${x1 - 20} ${y0 + 30} L${x1} ${y1} Z" fill="#8e7a6c" ${o}/>`;
    case 'pole': return `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#6a4226" ${o}/><circle cx="${cx}" cy="${y0}" r="16" fill="#6a4226" ${o}/>`;
    case 'jar': return `<path d="M${x0 + w * .15} ${y0} L${x1 - w * .15} ${y0} Q${x1 + 10} ${y0 + h * .4} ${x1 - w * .1} ${y1} L${x0 + w * .1} ${y1} Q${x0 - 10} ${y0 + h * .4} ${x0 + w * .15} ${y0} Z" fill="#c98a58" ${o}/><ellipse cx="${cx}" cy="${y0}" rx="${w * .35}" ry="10" fill="#3a1d10"/>`;
    case 'shelter': return `<g ${o}><rect x="${x0}" y="${y0}" width="${w}" height="40" rx="10" fill="#8a7464"/>${[x0 + 20, x1 - 40].map(x => `<rect x="${x}" y="${y0 + 40}" width="20" height="${h + 160}" fill="#7a6656"/>`).join('')}</g>`;
    case 'board': { let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="14" fill="#9a8a7a" ${o}/>`; for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) s += `<circle cx="${x0 + 70 + i * (w - 100) / 8}" cy="${y0 + 22 + r * (h - 20) / 4}" r="9" fill="#4a3a30"/>`; return s; }
    case 'boardBig': { let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="40" fill="#9a8a7a" ${o}/>`; for (let r = 0; r < 4; r++) { s += `<rect x="${x0 + 30}" y="${300 + r * 180 - 60}" width="150" height="120" rx="16" fill="#b8a898" stroke="${ink}" stroke-width="4"/>`; for (let i = 0; i < 8; i++) s += `<circle cx="${720 + i * 95}" cy="${300 + r * 180}" r="30" fill="#4a3a30" stroke="${ink}" stroke-width="4"/>`; } return s; }
    case 'cloth': return `<path d="M${x0} ${y0 + 40} Q${cx} ${y0 - 10} ${x1} ${y0 + 30} L${x1 - 20} ${y1} Q${cx} ${y1 + 20} ${x0 + 20} ${y1 - 10} Z" fill="#e0b46a" ${o}/><path d="M${x0 + 60} ${y0 + 80} L${x1 - 60} ${y0 + 80} M${x0 + 60} ${y1 - 60} L${x1 - 60} ${y1 - 60}" stroke="#b5853f" stroke-width="10" stroke-dasharray="30 20"/>`;
    case 'blanket': return `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="10" fill="#e07a2a" ${o}/><path d="M${x0} ${y0 + h * .3} L${x1} ${y0 + h * .3} M${x0} ${y0 + h * .6} L${x1} ${y0 + h * .6}" stroke="#a84a1a" stroke-width="14"/>`;
    case 'hook': return `<path d="M${cx} ${y0} L${cx} ${y1} Q${cx} ${y1 + 20} ${cx + 18} ${y1 + 10}" fill="none" stroke="${ink}" stroke-width="8"/>`;
    case 'table': return `<g ${o}><rect x="${x0}" y="${y0}" width="${w}" height="26" rx="8" fill="#7a5232"/><rect x="${x0 + 20}" y="${y0 + 26}" width="20" height="${h - 26}" fill="#5a3a22"/><rect x="${x1 - 40}" y="${y0 + 26}" width="20" height="${h - 26}" fill="#5a3a22"/></g>`;
    case 'fire': return `<g ${o}><ellipse cx="${cx}" cy="${y1 - 20}" rx="${w / 2}" ry="26" fill="#6c625a"/><path d="M${cx - 50} ${y1 - 30} Q${cx - 30} ${y0} ${cx} ${y0 + 30} Q${cx + 30} ${y0 - 10} ${cx + 50} ${y1 - 30} Z" fill="#f0a03a"/></g>`;
    case 'chalkJar': return `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="12" fill="#b0886a" ${o}/>`;
    case 'doorway': return `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#f0b47a" ${o}/>`;
    case 'loom': return `<g ${o}><rect x="${x0}" y="${y0}" width="24" height="${h}" fill="#6a4226"/><rect x="${x1 - 24}" y="${y0}" width="24" height="${h}" fill="#6a4226"/><rect x="${x0}" y="${y0}" width="${w}" height="24" fill="#6a4226"/><rect x="${x0 + 30}" y="${y0 + 40}" width="${w - 60}" height="${h * .45}" fill="#5a7ac0"/></g>`;
    case 'bowl': return `<path d="M${x0} ${y0} L${x1} ${y0} Q${x1} ${y1} ${cx} ${y1} Q${x0} ${y1} ${x0} ${y0} Z" fill="#b07a4a" ${o}/>`;
    case 'oldHood': return `<path d="M${x0} ${y1} Q${cx} ${y0} ${x1} ${y1} Z" fill="#b8955a" ${o}/>`;
    case 'wall': return `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#9a6a44" ${o}/>`;
    case 'trough': return `<path d="M${x0} ${y0} L${x1} ${y0} L${x1 - 30} ${y1} L${x0 + 30} ${y1} Z" fill="#7a6656" ${o}/><rect x="${x0 + 20}" y="${y0 + 6}" width="${w - 40}" height="22" fill="#5a8ab0"/>`;
    case 'fur': return `<g ${o}>${[0, 1, 2, 3, 4].map(i => `<circle cx="${x0 + 30 + i * 36}" cy="${y1 - 30 - (i % 2) * 30}" r="38" fill="#e8802a"/>`).join('')}</g>`;
    case 'gate': return `<g ${o}><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#d08453"/>${[0, 1, 2].map(i => `<rect x="${x0 + 10}" y="${y0 + 40 + i * 100}" width="${w - 20}" height="20" fill="#6a4226"/>`).join('')}</g>`;
  } return ''; }
function svgFor(code) { const s = L[code]; let g = '';
  if (s.kind === 'out') g += `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky}"/><stop offset="1" stop-color="#f3c48e"/></linearGradient></defs><rect width="2000" height="1125" fill="url(#sky)"/><rect y="560" width="2000" height="565" fill="${s.ground}"/>`
    + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 260 - 40} ${700 + (i % 3) * 90} q120 -18 240 0" stroke="#e8a06a" stroke-width="7" fill="none" opacity=".6"/>`).join('');
  else if (s.kind === 'in') g += `<rect width="2000" height="1125" fill="${s.wall}"/><path d="M0 640 L2000 600 L2000 1125 L0 1125 Z" fill="${s.ground}"/>`;
  else g += `<rect width="2000" height="1125" fill="${s.ground}"/>`;
  s.shapes.forEach(([k, b]) => g += shape(k, b));
  g += `<rect x="1400" y="1070" width="590" height="44" rx="10" fill="#000" opacity=".35"/><text x="1695" y="1101" font-size="26" text-anchor="middle" fill="#fff" font-family="sans-serif">Placeholder · ${code} · ${NAMES[code]}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2000 1125" width="2000" height="1125">${g}</svg>`; }
(async () => { const b = await chromium.launch(), p = await b.newPage(); await p.setContent('<canvas id="c"></canvas>');
  for (const code of Object.keys(L).filter(k => !k.startsWith('_'))) { const svg = svgFor(code); 
    for (const W of [1180, 2360]) { const H = Math.round(W * 1125 / 2000) + (W === 1180 ? 0 : 0), h = W === 1180 ? 664 : 1328;
      const out = await p.evaluate(async ([svg, W, h]) => { const im = new Image(); im.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg))); await im.decode(); const c = document.getElementById('c'); c.width = W; c.height = h; const x = c.getContext('2d'); x.drawImage(im, 0, 0, W, h); return [c.toDataURL('image/jpeg', .82), c.toDataURL('image/webp', .8)]; }, [svg, W, h]);
      const name = 'he_' + code.toLowerCase() + '_' + W; fs.writeFileSync(path.join(ROOT, 'docs/rooms/img', name + '.jpg'), Buffer.from(out[0].split(',')[1], 'base64')); fs.writeFileSync(path.join(ROOT, 'docs/rooms/img', name + '.webp'), Buffer.from(out[1].split(',')[1], 'base64')); } console.log('drew', code); }
  await b.close(); })();
