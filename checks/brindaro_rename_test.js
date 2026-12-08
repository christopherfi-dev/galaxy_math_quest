// Lengthar was renamed Brindaro (Marc, 1 December; version 120.1). An old save that finished Lengthar, opened in the new copy at the same address:
// its log lines say Brindaro, the Chaos Guardian still counts as a quest, and the battles left do not change.
// Run: node checks/brindaro_rename_test.js [class copy] [new copy]   (defaults: docs/index.html -> prototypes/kis_station_sketch.html)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), http = require('http');
const OLD = fs.readFileSync(process.argv[2] || 'docs/index.html'), NEW = fs.readFileSync(process.argv[3] || 'prototypes/kis_station_sketch.html');      /* [the Stardust builder, 121] the class copy and the new copy can be given */ let serving = OLD;
(async () => { const srv = http.createServer((q, r) => { r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); r.end(serving); }); await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
  const URL = `http://127.0.0.1:${srv.address().port}/`, b = await chromium.launch(), p = await (await b.newContext()).newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; });
  await p.goto(URL); await p.waitForTimeout(600); if (await p.locator('#cadpick').count()) { await p.click('#cadpick [data-cad="2"]'); await p.waitForTimeout(200); }
  const before = await p.evaluate(() => { skipIntro(); goLengthar(); const c = LEN(); ['rod', 'hall', 'plot', 'guard'].forEach(k => c.done[k] = true);
    S.log.push({ what: 'Lengthar: the measuring rod', skill: 'x', result: 'solved' }); questEnd('Lengthar: the Chaos Guardian', 'x'); save(); return { left: batLeft(), lines: S.log.filter(l => /Lengthar|Brindaro/.test(l.what)).map(l => l.what + (l.quest ? ' [quest]' : '')) }; });
  serving = NEW; await p.reload(); await p.waitForTimeout(1200); if (await p.locator('#cadpick').count()) { await p.click('#cadpick [data-cad="2"]'); await p.waitForTimeout(200); }
  const after = await p.evaluate(() => ({ ver: $('t_ver').textContent, left: batLeft(), lines: S.log.filter(l => /Lengthar|Brindaro/.test(l.what)).map(l => l.what + (l.quest ? ' [quest]' : '')), place: $('place').textContent }));
  console.log('before', JSON.stringify(before)); console.log('after ', JSON.stringify(after)); console.log('errors', errs.length ? errs.slice(0, 2) : 'none');
  const ok = after.left === before.left && after.lines.includes('Brindaro: the Chaos Guardian [quest]') && !after.lines.some(x => /Lengthar/.test(x)) && (v => v[0] > 120 || (v[0] === 120 && v[1] >= 1))((after.ver.match(/(\d+)(?:\.(\d+))?/) || []).slice(1).map(Number).map(x => x || 0)) &&      /* 120.1 or later, never one version only */ !errs.length;
  console.log(ok ? 'RESULT: PASS' : 'RESULT: FAIL'); await b.close(); srv.close(); })();
