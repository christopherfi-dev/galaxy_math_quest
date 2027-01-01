// Tries the unzipped kit offline, as a person would use it: every button, file, link and tick, and a phone.
//   node check.js /path/to/GMQ-Gemini-Space
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'); const K = path.resolve(process.argv[2]), url = 'file://' + K + '/START.html';
let ok = 0, bad = []; const want = (n, c, x = '') => c ? ok++ : bad.push(n + ' ' + x);
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1280, height: 900 }, offline: true, permissions: ['clipboard-read', 'clipboard-write'] }), p = await c.newPage(); p.on('requestfailed', r => bad.push('failed ' + r.url())); p.on('pageerror', e => bad.push('error ' + e));
  await p.goto(url); want('title', await p.title() === 'Ten space pictures · Galaxy Math Quest');
  want('every picture shows', await p.evaluate(() => [...document.images].every(i => i.complete && i.naturalWidth > 0)));
  await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
  // every Copy button puts exactly the text of its file on the clipboard
  const M = Object.fromEntries(fs.readdirSync(K + '/Messages').map(f => [f[0] === '1' ? 'S' + (f[1] === 'a' ? 1 : 2) : f[0], fs.readFileSync(K + '/Messages/' + f, 'utf8')])); const P = Object.fromEntries(fs.readdirSync(K + '/Prompts').map(f => [f.slice(0, -4), fs.readFileSync(K + '/Prompts/' + f, 'utf8')]));
  const keys = await p.$$eval('[data-copy]', e => e.map(x => x.dataset.copy)); want('16 copy buttons', keys.length === 16, keys.join());
  for (let i = 0; i < keys.length; i++) { await p.locator('[data-copy]').nth(i).click(); const t = (await p.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, ''), k = keys[i], f = { ...P, ...M }[k]; if (f) want('copy ' + k, t === f, t.slice(0, 60)); else want('line ' + k, fs.readFileSync(K + '/00-READ-ME.txt', 'utf8').includes(t.trim())); const n = await p.textContent('#notice'); want('notice ' + k, n.includes('copied'), n); }
  // every Read link shows the text, and its plain file is there
  const reads = await p.$$eval('[data-view]', e => e.map(x => [x.dataset.view, x.getAttribute('href')])); for (let i = 0; i < reads.length; i++) { await p.locator('[data-view]').nth(i).click(); const v = await p.inputValue('textarea'); want('read ' + reads[i][0], v === fs.readFileSync(path.join(K, reads[i][1]), 'utf8')); await p.click('#dismiss'); }
  for (const h of (await p.$$eval('a[href]', e => e.map(x => x.getAttribute('href')))).map(h => h.replace('file://' + K + '/', ''))) want('link ' + h, fs.existsSync(path.join(K, h)));
  // the files that each prompt names are in the folder of its card
  const folder = { S1: 1, S2: 1, S3: 2, S4: 2, S5: 3, S6: 3, S7: 3, S8: 4, S9: 4, S10: 4, 2: 2, 3: 3, 4: 4 }; for (const [k, t] of Object.entries({ ...P, ...M })) { const names = [...new Set(t.match(/[A-Z][A-Za-z-]+\.(jpg|png)/g) || [])], there = fs.readdirSync(`${K}/${folder[k]}-Attach`); for (const n of names) want(`${k} names ${n}`, there.includes(n)); if (/^[234]$/.test(k)) want(`card ${k}: every attached picture is named`, there.every(n => names.includes(n)), there.join()); }
  // ticks stay
  await p.locator('[data-done="S3"]').check(); await p.reload(); want('tick stays', await p.isChecked('[data-done="S3"]') && (await p.textContent('#score')) === '1 of 10 pictures saved', await p.textContent('#score'));
  // without clipboard rights the text opens, already selected
  const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, offline: true }), q = await c2.newPage(); await q.addInitScript(() => { navigator.clipboard.writeText = () => Promise.reject(1); document.execCommand = () => false; }); await q.goto(url); want('no sideways scrolling on a phone', await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await q.evaluate(() => document.documentElement.scrollWidth));
  await q.locator('[data-copy="2"]').click(); want('fallback', await q.evaluate(() => { const a = document.querySelector('textarea'); return document.querySelector('dialog').open && a.selectionEnd - a.selectionStart === a.value.length && a.value.length > 4000; }));
  console.log(ok + ' right'); if (bad.length) console.log('WRONG:\n' + bad.join('\n')); await b.close(); })();
