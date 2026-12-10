// [10 December, the help-after-a-miss builder; Tamber's part M method, the main thread's survey] Replays every recorded line into the words box of its own world, at 1180x745 and 820x1180 (Tamber's part M method), and lists the lines taller than the box.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ARGS = process.argv.slice(2), STRICT = ARGS.includes('--strict'), D = ARGS.find(a => a !== '--strict') || '', FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
const lines = new Map();      // text -> { mode, src }
if (!D) for (const o of JSON.parse(fs.readFileSync(path.join(__dirname, 'visible_data', 'said_lines_2026-12-10.json'), 'utf8'))) if (o.t && o.t.length >= 20 && !lines.has(o.t)) lines.set(o.t, { mode: o.mode || 'station', src: o.src, live: [] });
if (D) for (const f of fs.readdirSync(D).filter(f => f.endsWith('.jsonl'))) for (const l of fs.readFileSync(path.join(D, f), 'utf8').split('\n')) { if (!l) continue; let o; try { o = JSON.parse(l); } catch (e) { continue; }
  if (!o.t || o.t.length < 20) continue; const k = o.t; if (!lines.has(k)) lines.set(k, { mode: o.mode || 'station', src: f.replace('.jsonl', ''), live: [] }); if (o.h != null && o.box && ((o.vw === 1180 && o.vh === 745) || (o.vw === 820 && o.vh === 1180))) lines.get(k).live.push([o.vw, o.h, o.box]); }
const ENTER = { station: 'goStation()', planet: 'goVoltara()', chrono: 'goChronosia()', xylo: 'goXylophora()', len: 'goLengthar()', tally: 'S.storyTold = true; goStardust()', tamber: 'goTamber()', hethra: 'goHethra()', star: 'goStardustShip()', world: 'landWorld(0)', space: 'goSpace()' };
(async () => { const b = await chromium.launch(), out = [], boxes = {};
  const byMode = {}; for (const [t, o] of lines) { const m = ENTER[o.mode] ? o.mode : 'station'; (byMode[m] = byMode[m] || []).push(t); }
  for (const [W, H] of [[1180, 745], [820, 1180]]) for (const [mode, list] of Object.entries(byMode)) {
    const c = await b.newContext({ viewport: { width: W, height: H } }), p = await c.newPage(); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-wisps', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
    await p.goto(FILE); await p.waitForTimeout(700); try { await p.click('#cadpick [data-cad="6"]', { timeout: 1500 }); } catch (e) {}
    await p.evaluate(e => { try { skipIntro(); } catch (x) {} try { (new Function(e))(); } catch (x) {} }, ENTER[mode]); await p.waitForTimeout(1500);
    const r = await p.evaluate(list => { try { while (READ.open) readOk(true); } catch (e) {} READ.on = false; try { closeToy(); } catch (e) {} const bad = [], L = $('log'); let box = 0;
      list.forEach(x => { say(x); const nw = L.querySelector('.new'); box = L.parentNode.clientHeight; if (nw && nw.offsetHeight > box + 1) bad.push([Math.round(nw.offsetHeight), box, x]); }); return { bad, box, mode: S.mode }; }, list);
    boxes[`${W}x${H} ${mode}`] = `${r.box}px (entered: ${r.mode})`; r.bad.forEach(x => out.push({ size: `${W}x${H}`, mode, got: r.mode, h: x[0], box: x[1], src: lines.get(x[2]).src, t: x[2] })); await c.close(); }
  if (D) fs.writeFileSync(path.join(D, 'tall.json'), JSON.stringify({ n: lines.size, boxes, tall: out }, null, 1));
  console.log(`${lines.size} lines; ${out.length} too tall`); console.log(JSON.stringify(boxes, null, 1)); const u = [...new Set(out.map(x => x.t))]; u.forEach(t => { const o = out.filter(x => x.t === t); console.log(`  TOO TALL (${o[0].mode}) ${o.map(x => x.size + ': ' + x.h + ' > ' + x.box).join(', ')}: ${t.slice(0, 90)}`); });
  console.log('RESULT: ' + (u.length ? (STRICT ? 'FAIL' : 'DONE') + ` (${u.length} lines too tall)` : 'PASS')); await b.close(); process.exit(STRICT && u.length ? 1 : 0); })();
