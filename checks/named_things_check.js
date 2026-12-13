// [148] NAMED THINGS: every thing a screen's words name is really there. [Marc, 13 December, playing Tamber: "every thing i see. the sap. the frost.
//   the empty anything.. I WANT TO TAKE IT! ... why does everything say 'you don't see that here'? I just said there was frost!"; CLAUDE.md: "Every thing
//   drawn in the picture, and every thing a description names ... answers look at, look under, look behind and look in".]
//   Run from the repo root:  node checks/named_things_check.js [world ...]     (worlds: tamber orrindell ossaline tally chronosia; default all)
//   For each screen of each painted world: the arrival line and every look line of every thing on that screen are read; each thing they name
//   (the word after a, an, the, some, its, their ... up to the end of its noun group) is typed as "look <thing>" on that screen, the way a child would.
//   A named thing that answers "You do not see that here" (or the world's own "not here") has nothing behind it, and is listed.
//   FAIL if Tamber lists anything (Tamber must be clean, 148). The other worlds are reported only (the main thread gives those out).
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
const WORLDS = process.argv.slice(2).length ? process.argv.slice(2) : ['tamber', 'orrindell', 'ossaline', 'tally', 'chronosia'];      /* the station, Voltara, the small worlds, Xylophora, Stardust and Brindaro keep their things in other forms: not read here yet */
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1180, height: 745 } }), errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; try { ['gmq-cards', 'gmq-hazards', 'gmq-rats', 'gmq-flyin'].forEach(k => localStorage.setItem(k, 'off')); } catch (e) {} });
  await p.goto(FILE); await new Promise(r => setTimeout(r, 800));
  let fail = false; const report = {};
  for (const W of WORLDS) {
    const r = await p.evaluate(async W => {
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      const K = { tamber: { go: () => goTamber(), R: () => TMR, VIS: r => tmVisRoom(r).filter(q => tmPresent(q[0])),      /* what is on the screen now (a thing still hidden is read once it is found) */ arrive: r => (TMW.arrive || {})[r] || '', place: r => { const A = TAM.api, R = A.ROOMS[r]; A.place(r, R.start.x, R.start.y); TM().room = r; TM().f.inCave = !!TMR[r].cave; }, act: (t, o) => tmAct(t, o), close: () => { try { tmJobClose(); } catch (e) {} } },
        orrindell: { go: () => goOrrindell(), R: () => ORR_R, VIS: r => (typeof orVisRoom === 'function' ? orVisRoom(r) : (ORVIS[r] || [])), arrive: r => (ORW.arrive || {})[r] || '', place: r => { const A = ORR.api, R = A.ROOMS[r]; A.place(r, R.start.x, R.start.y); OR().room = r; }, act: (t, o) => orAct(t, o), close: () => { try { orJobClose(); } catch (e) {} } },
        tally: { go: () => { try { skipIntro(); } catch (e) {} landTally(); }, R: () => Object.fromEntries(Object.keys(TVIS).map(k => [k, 1])), VIS: r => (TVIS[r] || []).map(o => [o.id, '', o.says, o.under || o.lookUnder || '', o.behind || o.lookBehind || '', o.inside || o.in || o.lookIn || '']), arrive: r => '', place: r => { const A = TALLY.api, R = A && A.ROOMS[r]; if (R) { A.place(r, R.start.x, R.start.y); } TS().room = r; }, act: (t, o) => tAct(t, o), close: () => {} },
        chronosia: { go: () => goChronosia(), R: () => Object.fromEntries(Object.keys(CVIS).map(k => [k, 1])), VIS: r => (CVIS[r] || []).map(t => [t[0], t[1], t[3], t[4], t[5], t[6]]), arrive: r => { const R = CPAINT.api && CPAINT.api.ROOMS[r]; return R && R.arrive || ''; }, place: r => { const A = CPAINT.api, R = A.ROOMS[r]; A.place(r, R.start.x, R.start.y); CPS().room = r; }, act: (t, o) => actChrono(t, o), close: () => {} },
        ossaline: { go: () => goOssaline(), R: () => OSR, VIS: r => osVisRoom(r), arrive: r => (OSW.arrive || {})[r] || '', place: r => { const A = OSS.api, R = A.ROOMS[r]; A.place(r, R.start.x, R.start.y); OSP().room = r; }, act: (t, o) => osAct(t, o), close: () => { try { osJobClose(); } catch (e) {} } } }[W];
      if (!K) return { skipped: true };
      try { skipIntro(); } catch (e) {} S.storyTold = true; K.go(); await sleep(1200); READ.on = false;
      const DET = /\b(a|an|the|some|its|their|his|her|your|two|three|four|five|six|many|every|each|other|old|little)\s+/g;      /* not "no": "there is no handle" names a thing that is not there */
      const STOP = new Set('kept you one ones now of in on at to from with and or but that which who as by for into onto over under behind through across along round around up down out off than then so it is are was were be been has have had its their this these those there here where when while if until like near past still all both just only very more less most much few'.split(' '));
      const ABSTRACT = new Set('direction length section room way ways time times day days night moment end side sides top bottom edge edges middle part parts rest sound sounds noise air dark darkness light shadow shadows silence quiet warmth cold heat color colour colours colors shape shapes size number numbers turn turns pattern patterns order line lines row rows half quarter minute minutes beat beats second seconds hour hours week weeks year years left right front back kind kinds sort piece bit lot thing things something nothing anything everything someone nobody anyone place places spot view distance first last next same hint idea word words name names voice breath step steps hand hands feet foot eyes face head arm arms home life world sky sun moon wind dusk noon dawn evening morning glow smell taste feel weight need care work help'.split(' '));
      const VERBY = new Set('hangs hang settles spills meets rise rises climbs climb runs run holds hold leans lean glows glow lies lie sits sit stands stand rests rest turns turn rolls roll swings swing drips drip curls curl creaks waits wait hums hum sings sing seeps seep shines shine falls fall reaches reach leads lead blows blow keeps keep looks look feels feel smells shows show marks mark carries carry stays stay ends end opens open shuts shut covers cover fills fill grows grow points point tips tip'.split(' '));
      const ADJ = new Set('huge tiny white black brown green yellow red blue orange grey gray golden silver pink purple wooden made straight zig-zags uneven heavy short tall bright little frozen open great small big large long low high wide narrow deep thick thin warm cold cool hot dry wet old new dark pale soft hard round square flat smooth rough worn empty full dusty quiet silent other same whole last first next only own single many few several each every whichever exactly towards itself ago the'.split(' '));
      const nounsOf = line => { const s = String(line || '').toLowerCase().replace(/[“”"'’]/g, ' ').replace(/[^a-z\s-]/g, ' . '); const out = []; let m; DET.lastIndex = 0;
        while ((m = DET.exec(s))) { const before = s.slice(0, m.index).trim().split(/\s+/).pop(); if (before === 'as' || before === 'like' || before === 'than') continue;      /* "thick as a blanket": a likeness, not a thing */
          const ws = s.slice(m.index + m[0].length).split(/\s+/).slice(0, 4); let head = null; for (const w of ws) { if (!w || w === '.' || STOP.has(w) || VERBY.has(w) || /(ly|ed|ing)$/.test(w) && !/(thing|ring|ceiling|building|opening|bed|shed|sled|reed|seed|weed|sled)$/.test(w)) break; head = w; }
          if (head && head.length > 2 && !ADJ.has(head) && !ABSTRACT.has(head) && !ABSTRACT.has(head.replace(/s$/, ''))) out.push(head); } return out; };
      const NOTHERE = /You do not see that here|You don't see that here|do not see that|there isn't one in|not here\.?$/i;      /* Tally says "You look for a X, but there isn't one in the ..." */
      const out = [], rooms = Object.keys(K.R());
      for (const r of rooms) { try { K.close(); closeToy(); K.place(r); } catch (e) { out.push([r, '(could not open: ' + e.message + ')', '']); continue; } await sleep(30);
        const lines = [['arrival', K.arrive(r)]].concat((K.VIS(r) || []).flatMap(t => [2, 3, 4, 5].map(i => [t[0], t[i]]))).filter(q => q[1] && typeof q[1] === 'string');
        const seen = new Set(); for (const [src, line] of lines) for (const n of nounsOf(line)) { if (seen.has(n)) continue; seen.add(n); let said = null; try { K.close(); closeToy(); K.act('look ' + n, x => { said = x; }); } catch (e) { said = 'ERROR ' + e.message; } try { while (READ.open) readOk(true); } catch (e) {}
          if (said != null && NOTHERE.test(String(said))) out.push([r, n, src + ': ' + line.slice(0, 90)]); } }
      try { K.close(); closeToy(); } catch (e) {} return { rooms: rooms.length, missing: out }; }, W);
    report[W] = r;
    if (r.skipped) { console.log(`${W}: not covered by this check`); continue; }
    console.log(`\n${W}: ${r.rooms} screens, ${r.missing.length} named things with nothing behind them${r.missing.length ? ':' : ''}`);
    r.missing.forEach(m => console.log(`  ${m[0]}  "${m[1]}"   (${m[2]})`));
    if (W === 'tamber' && r.missing.length) fail = true; }
  if (errs.length) { console.log('page errors: ' + errs.join(' | ')); fail = true; }
  await b.close(); console.log('\nRESULT: ' + (fail ? 'FAIL (Tamber must name nothing that is not there)' : 'PASS')); process.exitCode = fail ? 1 : 0; })();
