// Version 151: the shared understanding layer. [Marc, 13 December: "Every single noun should be something that the game recognizes almost every single adjective as well."]
// Part A builds thousands of child-like commands from the game's own tables, for every world: each verb phrase children use x each thing in that world,
// with filler ("please", "can I", "I want to"), articles ("the", "my", "some") and one or two letters wrong (frots, latern, lok), and asks the layer (und()) what
// it understood. A command counts as found when the layer gives the right doing word and the thing's word. The number is said per world; it must be 98% or more.
// Part B plays a sample of them in each world through act(): no answer may say the game does not know the doing word, or ask for a doing word.
// Part C: the cases by name (the conductor's list), the question when two words are equally close, the kept lines and the Teacher menu.
// Run: node checks/understanding_test.js      (about 3 minutes)
const { chromium } = require('playwright'); const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'prototypes', 'kis_station_sketch.html');
(async () => {
  const b = await chromium.launch(), bad = [], errs = []; let n = 0; const ok = (c, what) => { n++; if (!c) bad.push(what); };
  const mk = async () => { const ctx = await b.newContext({ viewport: { width: 1180, height: 745 } }), p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { window.GMQ_NO_CARDPOP = true; });
    await p.goto(FILE); await p.waitForTimeout(400); await p.evaluate(() => { skipIntro(); S.storyTold = true; S.battleSeen = true; save(); readOk(true); }); return [ctx, p]; };
  const WORLDS = [['station', null, "Object.values(OBJ).map(o => (o.words || [])[0])"], ['small worlds', "landWorld('A')", "[].concat(...Object.values(WPARTW)).concat(['ship', 'sky', 'ground'])"],
    ['Voltara', "act('teacher voltara')", "Object.values(VT).map(t => t.words[0])"], ['Brindaro', "act('teacher brindaro')", "LT.map(t => t.words[0])"], ['Xylophora', "act('teacher xylophora')", "XT.map(t => t.words[0])"],
    ['Tally', "act('teacher stardust')", "[].concat(...Object.values(TVIS)).map(t => t.words[0])"], ['Chronosia', "act('teacher chronosia')", "[].concat(...Object.values(CVIS)).map(t => String(t[1]).split('|')[0])"],
    ['Tamber', "act('teacher tamber')", "[].concat(...Object.values(TMVIS)).map(t => String(t[1]).split('|')[0])"], ['Orrindell', "act('teacher orrindell')", "[].concat(...Object.values(ORVIS)).map(t => String(t[1]).split('|')[0])"],
    ['Ossaline', "act('teacher ossaline')", "[].concat(...Object.values(OSVIS)).map(t => String(t[1]).split('|')[0])"]];
  /* the verb phrases children use, and the doing word each must become (a group: any of the game's words for it counts) */
  const PH = [['take X', 'take'], ['pick up X', 'take'], ['pick X up', 'take'], ['grab X', 'take'], ['collect X', 'take'], ['put X in my bag', 'take'], ['get X', 'take'],
    ['look at X', 'look'], ['have a look at X', 'look'], ['check out X', 'look'], ['examine X', 'look'], ['peek at X', 'look'], ['look X', 'look'], ['inspect X', 'look'],
    ['talk to X', 'talk'], ['speak to X', 'talk'], ['say hello to X', 'talk'], ['ask X about the storm', 'talk'], ['go to X', 'go'], ['walk to X', 'go'], ['head to X', 'go'], ['run to X', 'go'],
    ['touch X', 'touch'], ['feel X', 'touch'], ['poke X', 'touch'], ['smell X', 'smell'], ['sniff X', 'smell'], ['open X', 'open'], ['shut X', 'close'], ['push X', 'push'], ['pull X', 'push'], ['use X', 'use'],
    ['hand X to the chief', 'give'], ['give X to the chief', 'give'], ['kick X', 'kick'], ['climb X', 'climb'], ['listen to X', 'listen'], ['knock on X', 'knock'], ['shake X', 'shake'], ['hug X', 'hug']];
  const FILL = ['', '', 'please ', 'can i ', 'i want to ', 'let me ', 'could i ', 'i will ', 'try to ', 'now '], ART = ['', 'the ', 'the ', 'my ', 'some ', 'a ', 'that '];
  try {
    const [ctx, p] = await mk(); const per = {};
    for (const [wn, go, thingsExpr] of WORLDS) {
      const res = await p.evaluate(([go, thingsExpr, PH, FILL, ART]) => {
        if (go) { eval(go); readOk(true); closeToy(); }
        let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, pick = a => a[Math.floor(rnd() * a.length)];
        const V = uVocab(), things = [...new Set(eval(thingsExpr).filter(w => w && /^[a-z]+$/.test(w) && w.length > 1))];
        const groupOf = { take: VERBS.take.concat(['take']), look: VERBS.look.concat(['look']), talk: VERBS.talk.concat(['talk']), go: VERBS.go.concat(['go']), open: ['open'], close: ['close'], push: VERBS.push, use: ['use'], give: ['give'], touch: ['touch'], smell: ['smell'], kick: ['kick'], climb: ['climb'], listen: ['listen'], knock: ['knock'], shake: ['shake'], hug: ['hug'] };
        const typo = (w, k) => { const L = 'abcdefghijklmnopqrstuvwxyz'; for (let t = 0; t < 20; t++) { let x = w; for (let j = 0; j < k; j++) { const i = rnd() < .1 ? 0 : 1 + Math.floor(rnd() * (x.length - 1)), r = rnd();      /* children mostly get the first letter right: it is changed in 1 typo of 10 */ x = r < .3 ? x.slice(0, i) + x.slice(i + 1) : r < .55 && i < x.length - 1 ? x.slice(0, i) + x[i + 1] + x[i] + x.slice(i + 2) : r < .8 ? x.slice(0, i) + pick(L.split('')) + x.slice(i + 1) : x.slice(0, i) + pick(L.split('')) + x.slice(i); } if (x !== w && !V.has(x) && x.length > 3) return x; } return null; };
        let tot = 0, found = 0, asked = 0; const miss = [];
        for (const th of things) for (const [ph, want] of PH) { if (ph.includes('chief') && want === 'give' && th === 'chief') continue; if (S.mode === 'tamber' && /^(walk|head|run) to/.test(ph)) continue;      /* Tamber's go waits for 150.7 */
          for (let rep = 0; rep < 2; rep++) { let thw = th, verbw = null; const r = rnd(); let mode = 'clean';
            if (r < .35 && th.length >= 4) { const k = th.length >= 7 && rnd() < .5 ? 2 : 1, x = typo(th, k); if (x) { thw = x; mode = 'typo ' + k; } }
            let line = pick(FILL) + ph.replace('X', pick(ART) + thw);
            if (r > .85) { const v = line.split(' ').find(w => w.length >= 4 && Object.values(groupOf).flat().includes(w)); if (v) { const x = typo(v, 1); if (x) { line = line.replace(v, x); mode += ' verb'; } } }
            const u = und(line); tot++; const vOk = (groupOf[want] || [want]).includes(u.verb), tOk = [th, th + 's', th + 'es', th.replace(/s$/, ''), th.replace(/es$/, '')].some(f => (' ' + u.obj + ' ').includes(' ' + f + ' '));      /* the thing, or its plural or singular (every handler takes either) */
            if (vOk && tOk) found++; else if (u.ask && u.ask.opts.includes(th)) { asked++; miss.push(`${line} -> asks ${u.ask.opts.join('/')}`); } else miss.push(`${line} -> "${u.text}"`); } }
        return { tot, found, asked, miss: miss.slice(0, 40), nmiss: miss.length, things: things.length };
      }, [go, thingsExpr, PH, FILL, ART]);
      const pc = res.tot ? 100 * res.found / res.tot : 0; per[wn] = res; console.log(`${wn}: ${res.found} of ${res.tot} found (${pc.toFixed(1)}%), ${res.things} things; ${res.asked} answered with a question that names the right thing`);
      res.miss.forEach(m => console.log('   miss: ' + m)); ok(pc >= 98, `${wn}: ${pc.toFixed(1)}% found (98% needed)`);
    }
    await ctx.close();
    // PART B: a sample played through act() in each world: the doing word is never "not known"
    const NOTKNOWN = /does not know that|Start with a doing word|Type a doing word|not a doing word|know the word/i;
    for (const [wn, go, thingsExpr] of WORLDS) { const [ctx2, q] = await mk();
      const r = await q.evaluate(([go, thingsExpr]) => { if (go) { eval(go); readOk(true); closeToy(); } let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        const things = [...new Set(eval(thingsExpr).filter(w => w && /^[a-z]+$/.test(w)))], verbs = ['smell', 'sniff', 'touch', 'feel', 'poke', 'kick', 'hug', 'shake', 'listen to', 'knock on', 'climb', 'pat', 'lick', 'taste', 'wave at', 'sit on', 'throw', 'pick up', 'have a look at', 'say hello to'];
        const badl = []; let tot = 0;
        for (let i = 0; i < 30; i++) { const c = verbs[i % verbs.length] + ' the ' + things[Math.floor(rnd() * things.length)]; try { closeToy(); readOk(true); } catch (e) {} const mk0 = lines.length; try { act(c); } catch (e) { badl.push(c + ' THROW ' + e.message); continue; } readOk(true);
          const said = lines.slice(mk0).map(l => l.text).filter(Boolean).join(' ') + ' ' + (typeof SAYQ !== 'undefined' ? SAYQ.join(' ') : '') + ' ' + ($('toy').hidden ? '' : $('toy').innerText); tot++;
          if (/does not know that|Start with a doing word|Type a doing word|not a doing word|know the word/i.test(said)) badl.push(c + ' -> ' + said.slice(0, 120)); }
        return { tot, badl }; }, [go, thingsExpr]);
      console.log(`${wn}: played ${r.tot}; ${r.badl.length} answered "not known"`); r.badl.slice(0, 6).forEach(x => console.log('   ' + x)); ok(r.badl.length === 0, `${wn}: ${r.badl.length} played lines said the doing word is not known`);
      await ctx2.close(); }
    // PART C: the cases by name
    { const [ctx3, q] = await mk();
      const c = await q.evaluate(() => { const u = x => und(x).text; return {
        frots: u('frots'), latern: u('latern'), tak: u('tak wrench'), lok: u('lok vent'), please: u('please can i pick up the wrench'), want: u('i want to have a look at the vent'), letme: u('let me grab the fuse'),
        cold: und('look at the cold frost').obj, white: und('take white frost').obj, hello: u('say hello to the robot'), head: u('head to the dock'), hand: u('hand the oil to the robot'), shut: u('shut the door'), thru: u('go thru door'),
        unknown: und('blargh the zorp').unknown }; });
      ok(c.frots === 'frost' && c.latern === 'lantern' && c.tak === 'take wrench' && c.lok === 'look vent', `spelling: frots, latern, tak, lok: ${JSON.stringify([c.frots, c.latern, c.tak, c.lok])}`);
      ok(c.please === 'take wrench' && c.want === 'look vent' && c.letme === 'take fuse', `filler: ${JSON.stringify([c.please, c.want, c.letme])}`);
      ok(/\bfrost\b/.test(c.cold) && /\bfrost\b/.test(c.white) && !/white/.test(c.white), `adjectives: "the cold frost" -> ${c.cold}; "white frost" -> ${c.white}`);
      ok(c.hello === 'talk to robot' && c.head === 'go to dock' && c.hand === 'give oil to robot' && c.shut === 'close door' && /through door/.test(c.thru), `phrases: ${JSON.stringify([c.hello, c.head, c.hand, c.shut, c.thru])}`);
      ok(c.unknown.join() === 'blargh,zorp', `only unknown words are unknown: ${c.unknown}`);
      // the question when two words on this screen are equally close; the answer finishes the line
      const qa = await q.evaluate(() => { const r = und('look at the boc'); return r.ask ? r.ask.opts : null; });
      const amb = await q.evaluate(() => { const old = uHere; uHere = () => ({ verbs: new Set(['look', 'take']), things: new Set(['frost', 'front']) });      /* two things on the screen, both one letter from "fronst" */
        try { const mk0 = lines.length; act('look at the fronst'); readOk(true); const q1 = lines.slice(mk0).map(l => l.text).filter(Boolean).join(' '); const pend = UND.pending ? UND.pending.line : null;
          const seen = []; const realUnd = und; und = t => { seen.push(t); return realUnd(t); }; act('frost'); und = realUnd; return { q1, pend, seen }; } finally { uHere = old; } });
      ok(amb.q1 === 'Do you mean the frost or the front?' && /fronst/.test(amb.pend || ''), `two equally close things: "look at the fronst" asks in words: ${amb.q1}`);
      ok(amb.seen[0] === 'look at the frost', `the one-word answer finishes the line: ${JSON.stringify(amb.seen)}`);
      // kept lines and the Teacher menu
      const kept = await q.evaluate(() => { S.notUnd = []; act('blargh the zorp'); readOk(true); act('blargh the zorp'); readOk(true); act('xyzzy'); readOk(true); menuOpen('teacher'); const el = $('notund'); el.open = true; return { list: S.notUnd.slice(), html: el.innerText }; });
      ok(kept.list.length >= 3 && kept.list.every(l => l.length <= 60 && l === l.toLowerCase()), `the lines kept: ${JSON.stringify(kept.list)}`);
      ok(/Words the game did not understand/.test(kept.html) && /blargh zorp\s*× 2|blargh the zorp\s*× 2/.test(kept.html), `the Teacher menu shows them with counts: ${kept.html.replace(/\s+/g, ' ').slice(0, 200)}`);
      const known = await q.evaluate(() => { S.notUnd = []; ['take wrench', 'lok at vent', 'please can i grab the fuse', 'smell the vent'].forEach(c => { act(c); readOk(true); }); return S.notUnd.slice(); });
      ok(known.length === 0, `lines the game understands are not kept: ${JSON.stringify(known)}`);
      await ctx3.close(); }
  } catch (e) { bad.push('THROW ' + e.message); }
  await b.close(); console.log(`${n} checks.`); bad.forEach(x => console.log('FAIL ' + x)); errs.slice(0, 5).forEach(e => console.log('page error: ' + e));
  console.log(bad.length || errs.length ? `RESULT: FAIL (${bad.length})` : 'RESULT: PASS'); process.exit(bad.length || errs.length ? 1 : 0);
})();
