// Version 144.2: every thing a Voltara screen draws or names answers every doing word (the every-thing-every-verb review, Voltara, V1 to V12).
//   - every noun the review found missing, on its own screen: look, look under, look behind, look in, take, open, push, use, talk
//     never "You do not see that here.", never "Start with a doing word", never "the your", never a wall or a cobweb out of doors (the hall, the tunnel and the hollow are inside)
//   - singulars and plurals; Lumi and the councillors by name or colour; people answer talk; the rolled rock; "take zebra"; drop and put down;
//     "touch"; "give fruit to butterfly"
// Run: NODE_PATH=/opt/node-tools/node_modules node checks/voltara_verbs_test.js
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html'), bad = []; let n = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms)), want = (l, ok, x) => { n++; if (!ok) { bad.push(l); console.log('FAIL ' + l + (x !== undefined ? ': ' + JSON.stringify(x).slice(0, 240) : '')); } };
// the review's missing nouns, screen by screen (its CSV, verdict B, "You do not see that here."), without the old cobweb line's own words
const NOUNS = { meadow: ['grass', 'ground', 'flowers', 'hills', 'path', 'window', 'windows'], river: ['bank', 'grass', 'tree', 'fruit tree'], plaza: ['plaza', 'pump'],
  homes: ['doctor', 'doors', 'fridge', 'fridges', 'glow swings', 'swings', 'house', 'lamp', 'lamps', 'lights', 'park', 'school', 'stilts', 'rows', 'window', 'windows'],
  shops: ['actor', 'candles', 'cave', 'guests', 'hotel', 'ovens', 'restaurant', 'scoreboard', 'shop', 'shops', 'stage', 'timetable'],
  works: ['belt', 'box', 'boxes', 'factories', 'machines', 'pump', 'pumps', 'smoke'],
  hall: ['lumi', 'pink', 'green', 'blue', 'light', 'lights', 'lamp', 'pillar', 'pillars', 'tower', 'window', 'windows'],
  tunnel: ['tunnel', 'wall', 'dark', 'hand'], hollow: ['beard', 'crumb', 'glass', 'jar', 'jars', 'passage', 'rock', 'shelf', 'shelves', 'thumb'] };
const VERBS = ['look', 'look under', 'look behind', 'look in', 'take', 'open', 'push', 'use', 'talk to'];
const BAD = [/You do not see that here/, /^Start with a doing word/, /\bthe your\b/i, /wall, and a cobweb/, /Nothing but the wall/];
(async () => { const b = await chromium.launch(), errs = [], p = await (await b.newContext({ viewport: { width: 1180, height: 745 } })).newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-rats', 'gmq-cards', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
  await p.goto(FILE); await sleep(500); await p.evaluate(() => { skipIntro(); goVoltara(); }); await sleep(800);
  const cmd = async (sc, c) => p.evaluate(async ([sc, c]) => { try { while (READ.open) readOk(true); } catch (e) {} closeToy(); V().sc = sc; PL.to = null; PL.then = null; const n0 = lines.length, t0 = (lines[lines.length - 1] || {}).text; if (lines.length) lines[lines.length - 1].text = '\u200b'; act(c);
      for (let i = 0; i < 40 && (PL.to != null || PL.then); i++) await new Promise(r => setTimeout(r, 100)); await new Promise(r => setTimeout(r, 60)); try { while (READ.open) readOk(true); } catch (e) {} closeToy();
      return (lines.length > n0 ? lines.slice(n0) : lines.slice(-1)).map(l => l.text || '').join(' ‖ '); }, [sc, c]);      /* with a reading card open, a new line replaces the last one */
  let tried = 0, faults = [];
  for (const sc of Object.keys(NOUNS)) for (const noun of NOUNS[sc]) for (const v of VERBS) { const c = `${v} ${noun}`, a = await cmd(sc, c); tried++;
    if (!a || BAD.slice(0, 3).some(r => r.test(a)) || (!['hall', 'tunnel', 'hollow'].includes(sc) && BAD.slice(3).some(r => r.test(a)))) faults.push(`${sc}: "${c}" → ${a.slice(0, 90)}`); }
  want(`every named thing answers every doing word (${tried} commands on 9 screens)`, !faults.length, faults.slice(0, 40));
  // the things already in the game still answer, with outdoor under/behind lines
  for (const [sc, c, re] of [['meadow', 'look behind ship', /^(?!.*the your)(?!.*cobweb)/], ['meadow', 'look under fruit', /^(?!.*cobweb)/], ['river', 'look behind gumblefish', /talk instead/]]) { const a = await cmd(sc, c); want(`${sc}: "${c}"`, !!a && re.test(a), a); }
  // the hall: Lumi by name, before and after meeting her
  let a = await cmd('hall', 'talk lumi'); want('hall: "talk lumi" reaches Lumi', /Lumi/.test(a) && !/do not see/.test(a), a);
  a = await cmd('hall', 'look pink'); want('hall: "look pink" looks at the Council', /pink one, Lumi/.test(a), a);
  // the people on the streets
  a = await cmd('homes', 'talk doctor'); want('homes: the doctor answers', /doctor/i.test(a) && !/do not see/.test(a), a);
  a = await cmd('shops', 'talk actor'); want('shops: the actor answers', /actor/i.test(a), a);
  a = await cmd('shops', 'talk guests'); want('shops: a guest answers', /guest/i.test(a), a);
  // V10: take zebra; V9: the rolled rock; V8: touch; V12: give fruit to butterfly; V5: drop and put down
  a = await cmd('homes', 'take zebra'); want('homes: "take zebra" has its own line, not the Zoo\'s energy', /too big/.test(a) && !/uses \d+ energy/.test(a), a);
  await p.evaluate(() => { S.rock = true; save(); }); a = await cmd('meadow', 'look rock'); want('meadow: after the push, "look rock" answers', /rolled away/.test(a), a);
  a = await cmd('meadow', 'push rock'); want('meadow: after the push, "push rock" answers', /will not roll back/.test(a), a);
  a = await cmd('meadow', 'touch tree'); want('meadow: "touch tree" is understood', !!a && !/Start with a doing word|does not know/.test(a), a);
  await p.evaluate(() => { give('burst'); }); a = await cmd('meadow', 'give fruit to butterfly'); want('meadow: "give fruit to butterfly"', /sips a little juice/.test(a), a);
  a = await cmd('meadow', 'drop fruit'); want('meadow: "drop fruit" puts it down', /put the FlavorBurst down/.test(a) && await p.evaluate(() => !S.inv.includes('burst')), a);
  await p.evaluate(() => { give('burst'); }); a = await cmd('river', 'put down fruit'); want('river: "put down fruit" puts it down', /put the FlavorBurst down/.test(a) && await p.evaluate(() => !S.inv.includes('burst')), a);
  await p.evaluate(() => { give('ckey'); }); a = await cmd('plaza', 'drop key'); want('plaza: a quest thing is kept', /You keep the crystal key/.test(a) && await p.evaluate(() => S.inv.includes('ckey')), a);
  // V2: singulars of places
  for (const [sc, w] of [['homes', 'school'], ['homes', 'park'], ['shops', 'hotel'], ['shops', 'restaurant'], ['shops', 'shop']]) { a = await cmd(sc, 'look ' + w); want(`${sc}: "look ${w}"`, !!a && !/do not see/.test(a), a); }
  await b.close(); want('no page errors', !errs.length, errs);
  console.log(bad.length ? `FAILED ${bad.length} of ${n}` : `RESULT: PASS (${n} checks, ${tried} commands)`); process.exit(bad.length ? 1 : 0); })();
