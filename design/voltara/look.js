// Opens Voltara with a finished KIS ship and saves a screenshot of each place. Looks only; changes nothing.
// node design/voltara/look.js OUTPUT_FOLDER [pad|phone]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../../checks/kis01/revision'), out = process.argv[2], phone = process.argv[3] === 'phone';
const start = JSON.parse(fs.readFileSync(path.join(__dirname, '../../checks/kis01/archive/2026-12-29-star-projector/private/starts.json')))['8'];
const places = ['meadow', 'river', 'plaza', 'hall', 'homes', 'shops', 'works', 'tunnel', 'hollow'];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: phone ? { width: 390, height: 745 } : { width: 1180, height: 745 }, hasTouch: true })).newPage();
  await page.route('**/*', r => { const f = path.join(root, new URL(r.request().url()).pathname); return fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ path: f }) : r.fulfill({ status: 404, body: '' }); });
  await page.goto('http://kis.test/none');
  await page.evaluate(s => { for (const k in s) { const d = JSON.parse(s[k]); if (d.mode) { d.kisHome = d.kisHome || d.tally; d.mode = 'planet'; d.at = 'numerix'; d.v = { need: {}, sc: 'meadow' }; } localStorage.setItem(k, JSON.stringify(d)); } }, start);
  await page.goto('http://kis.test/flight.html');
  await page.waitForTimeout(2500);
  for (const p of places) {
    // S.v holds how far the child is: crossed, met, count, need {R,C,I}, short, plan, lost, houses, final, shone
    await page.evaluate(p => { closeToy(); vGo(p, .45); save(); drawStatus(); }, p);
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(out, p + '.png') });
  }
  console.log(await page.evaluate(() => S.mode + ' ' + V().sc));
  await browser.close();
})();
