// Battle thread, 26 November. Plays the game's piece (GMQBattleOwn, docs/battle/own.html) as a child would, at three screen sizes:
// a battle with your own cards. Run:  node checks/battle_own_test.js [folder for pictures]
// The last line is "ALL OK" or the list of what failed.
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + path.resolve(__dirname, '..', 'docs', 'battle', 'own.html');
const SHOTS = process.argv[2] || null;
const SIZES = [['ipad_sideways', 1180, 745], ['ipad_upright', 820, 1180], ['phone', 390, 760]];
const bad = [];
function want(label, ok, extra) { console.log((ok ? 'ok   ' : 'FAIL ') + label + (extra ? ': ' + extra : '')); if (!ok) bad.push(label); }
(async () => {
  const browser = await chromium.launch();
  for (const [name, w, h] of SIZES) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
    const page = await ctx.newPage(); const errs = [];
    page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('dialog', d => d.accept());
    await page.goto(FILE);
    const fr = page.frameLocator('#gmqbattle iframe');
    const inner = async fn => (await page.frames().find(f => f !== page.mainFrame()).evaluate(fn));
    async function openFor(who) { await page.locator('#who button[data-k="' + who + '"]').click(); await page.locator('#open').click(); await fr.locator('#ownsetup.open').waitFor(); }
    async function closed() { await page.waitForFunction(() => !document.getElementById('gmqbattle')); }

    // 1. a new cadet with 4 cards: the station lends 11
    await openFor('new');
    const box = await page.evaluate(() => { const b = document.getElementById('gmqbattle').getBoundingClientRect(); return [b.left, b.top, b.width, b.height, innerWidth, innerHeight]; });
    want(name + ': the battle fills the whole screen, over the game', box[0] === 0 && box[1] === 0 && Math.abs(box[2] - box[4]) < 1 && Math.abs(box[3] - box[5]) < 1, box.join(','));
    let t = await fr.locator('#odeck').textContent();
    want(name + ': a cadet with 4 cards: the deck is 15, and 11 are borrowed from the station, in short lines', /Your deck: 15 cards, shuffled\. You hold 5\. When you play a card, you draw the next one from your deck, and the card you played goes to the bottom\./.test(t) && /You have 4 cards of your own, so you borrow 11 from the station for this battle\./.test(t), t);
    // Marc, 29 November: the children do not see their deck. No card of the deck is on the start screen
    want(name + ': the start screen shows no deck: no card but the five ship parts', await inner(() => document.querySelectorAll('#ownsetup .dc').length === 0 && !/open/.test(document.getElementById('odeckv').className)) && !(await fr.locator('#ospyrow').isVisible()));
    await fr.locator('#olook').click();
    want(name + ': "Look at my deck" opens the deck on its own screen: 15 cards, 11 marked "borrowed"', await fr.locator('#odeckv.open').isVisible() && await fr.locator('#ogrid .dc').count() === 15 && await fr.locator('#ogrid .dc i').count() === 11 && /nobody chooses the order/.test(await fr.locator('#odeckvp').textContent()));
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_1b_deck.png') });

    want(name + ': the game\'s rules switches are not offered to a child', !(await fr.locator('#brules').isVisible()));
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_1_new.png') });
    // a card in the deck opens large, above the setup screen, and closes
    await fr.locator('#ogrid .dc').nth(2).click();
    const pop = await inner(() => { const p = document.getElementById('pop'), r = p.getBoundingClientRect(), z = getComputedStyle(p).zIndex, s = getComputedStyle(document.getElementById('ownsetup')).zIndex; return { open: /open/.test(p.className), z: +z, s: +s, w: r.width }; });
    want(name + ': a tapped card opens large, above the deck', pop.open && pop.z > pop.s, JSON.stringify(pop));
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_2_card.png') });
    await fr.locator('#popx').click();
    want(name + ': Back closes the large card', !(await inner(() => /open/.test(document.getElementById('pop').className))));
    await fr.locator('#oclose').click();
    want(name + ': Back closes the deck, and the start screen is as before', !(await inner(() => /open/.test(document.getElementById('odeckv').className))) && await fr.locator('#ownsetup.open').isVisible() && await inner(() => document.getElementById('ogrid').children.length === 0));
    await fr.locator('#oback').click(); await closed();
    want(name + ': Back returns to the game, and the game is told', /closed \(left\)/.test(await page.locator('#said').textContent()));

    // 2. three Spy cards: one goes in, and the child chooses which; the choice is kept
    await openFor('spies');
    t = await fr.locator('#ospyp').textContent();
    const spyName = s => (s.match(/Your Spy for this battle: ([^.]+)\./) || [])[1];
    const first = spyName(t);
    want(name + ': three Spy cards: a row with only the Spy cards, the one chosen lit, and the words say so', /You have 3 Spy cards\. One goes in your deck/.test(t) && !!first && await fr.locator('#ospies .dc').count() === 3 && await fr.locator('#ospies .dc.on').count() === 1 && /Your deck: 15 cards/.test(await fr.locator('#odeck').textContent()), t);
    want(name + ': the Spy row shows Spy cards only', await inner(() => Array.from(document.querySelectorAll('#ospies .dc')).every(d => GMQB.B.isSpy(d.getAttribute('data-id')))));
    want(name + ': the ship part the cadet owns can be chosen: the words name it', /You have more than one Engine Core: tap it to change/.test(await fr.locator('#oshiph').textContent()));
    await fr.locator('#ospies .dc:not(.on)').first().click();
    t = await fr.locator('#ospyp').textContent(); const second = spyName(t);
    want(name + ': tapping the Spy changes it to another of the cadet\'s Spy cards', !!second && second !== first, first + ' then ' + second);
    want(name + ': still only one Spy in the deck', await inner(() => GMQB.B.ownDeck(GMQB.own.cards, GMQB.own.seed, (GMQB.own.upgrades === 'card' ? 'card' : 'lasting'), GMQB.U.spy).deck.filter(id => GMQB.B.isSpy(id)).length) === 1);
    await fr.locator('#oship button').nth(0).click();
    want(name + ': tapping the Engine Core gives the gold engine the cadet owns', /Stellar Reactor/.test(await fr.locator('#oship button').nth(0).textContent()));
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_3_spies.png') });
    await fr.locator('#oback').click(); await closed();
    await page.reload(); await openFor('spies');
    want(name + ': the chosen Spy and part are kept after the game is closed and opened again', spyName(await fr.locator('#ospyp').textContent()) === second && /Stellar Reactor/.test(await fr.locator('#oship button').nth(0).textContent()));
    await fr.locator('#oback').click(); await closed();

    // 3. the end of today's game: 86 cards, 76 in the deck (one Spy of eleven)
    await openFor('end');
    t = await fr.locator('#odeck').textContent() + ' ' + await fr.locator('#ospyp').textContent();
    want(name + ': a cadet with 86 cards: every battle card is in, with one Spy', /Your deck: 76 cards/.test(t) && /You have 11 Spy cards\. One goes in your deck/.test(t), t);
    want(name + ': 86 cards, and still no deck on the start screen', await inner(() => document.querySelectorAll('#ownsetup .dc').length === document.querySelectorAll('#ospies .dc').length));
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_4_end.png') });
    await fr.locator('#oback').click(); await closed();

    // 4. a battle: start, play a round, leave, come back to the same battle
    await openFor('starter');
    await fr.locator('#ogo').click();
    await fr.locator('.hc.mine').first().waitFor();
    const deck0 = await inner(() => GMQB.U.S.P[0].deck.concat(GMQB.U.S.P[0].hand).slice().sort().join(','));
    const want0 = await inner(() => GMQB.B.ownDeck(GMQB.own.cards, GMQB.own.seed, (GMQB.own.upgrades === 'card' ? 'card' : 'lasting'), GMQB.U.spy).deck.slice().sort().join(','));
    want(name + ': the battle is played with the cadet\'s own deck', deck0 === want0);
    want(name + ': the hand is on the screen, 5 cards', await fr.locator('.hc.mine').count() === 5);
    want(name + ': in the battle no list of the deck anywhere: the hand of 5, and nothing else of the deck', await inner(() => document.querySelectorAll('.hc.mine').length === 5 && !/open/.test(document.getElementById('odeckv').className) && document.getElementById('ogrid').children.length === 0 && !/open/.test(document.getElementById('ownsetup').className)));
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_5_battle.png') });
    await fr.locator('.hc.mine').first().tap();
    await fr.locator('#playit').tap();
    await page.waitForFunction(() => { const f = document.querySelector('#gmqbattle iframe'); const U = f && f.contentWindow.GMQB && f.contentWindow.GMQB.U; return U && (U.phase === 'roundend' || U.req || U.phase === 'over'); }, null, { timeout: 60000 });
    // if a hit must be placed, let the page's own computer chooser place it, as the tests of the practice battle do
    const rep = await inner(() => { const U = GMQB.U, S = U.S; if (U.phase !== 'roundend' || !S.start) return 'not at the end of a round'; const Q = GMQB.B.replay(JSON.parse(JSON.stringify(S.start)), JSON.parse(JSON.stringify(S.rec)));
      return Q.round === S.round && JSON.stringify(Q.P.map(p => p.parts.map(x => x.hp).concat([p.shield]))) === JSON.stringify(S.P.map(p => p.parts.map(x => x.hp).concat([p.shield]))) && S.rec.length === S.log.length ? 'same' : 'different'; });
    if (rep !== 'not at the end of a round') want(name + ': a round played on the screen, played again from its record, ends the same', rep === 'same', rep);
    const round1 = await inner(() => GMQB.U.S.round);
    await fr.locator('#bnew').click();   // Leave (the confirm is accepted)
    await closed();
    want(name + ': Leave returns to the game; the battle is saved', /closed \(left\)/.test(await page.locator('#said').textContent()));
    await page.reload(); await page.locator('#who button[data-k="starter"]').click(); await page.locator('#open').click();
    await fr.locator('#stage').waitFor();
    const back = await inner(() => ({ round: GMQB.U.S && GMQB.U.S.round, setup: /open/.test(document.getElementById('ownsetup').className) }));
    want(name + ': opened again, the same battle goes on', back.round === round1 && !back.setup, JSON.stringify(back) + ' round before ' + round1);

    want(name + ': the game can ask whether a battle is saved half-way (GMQBattleOwn.inProgress)', await page.evaluate(() => { const p = GMQBattleOwn.inProgress(); return !!p && p.round >= 1; }));
    // 5. the end of a battle: the game is told who won, and "Back to the station" closes it
    await inner(() => { const S = GMQB.U.S; S.P[1].parts.forEach(p => { p.hp = 0; }); S.over = { winner: 0, why: 'All five enemy parts are at 0. You win.' }; GMQB.U.anim = false; GMQB.endRound(); });
    await fr.locator('#goback').waitFor({ timeout: 20000 });
    want(name + ': at the end the game hears who won', /the cadet won/.test(await page.locator('#said').textContent()), await page.locator('#said').textContent());
    want(name + ': the way back says "Back to the station"', (await fr.locator('#goback').textContent()) === 'Back to the station');
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_6_end.png') });
    await fr.locator('#goback').click(); await closed();
    want(name + ': Back to the station closes the battle', /closed \(finished\)\. The cadet won/.test(await page.locator('#said').textContent()), await page.locator('#said').textContent());
    want(name + ': a finished battle is not "in progress"', await page.evaluate(() => GMQBattleOwn.inProgress() === null));
    // Marc, 28 November: battles are rationed. With again: false there is no "Battle again": every battle starts from the game
    await page.evaluate(() => localStorage.removeItem('gmq_battle_own_v1'));
    await page.evaluate(() => GMQBattleOwn.open({}, { cards: GMQBattleOwn.starter(5), seed: 5, again: false, back: 'Back to the station' }, function (r) { window.__r = r; }));
    await fr.locator('#ogo').click(); await fr.locator('.hc.mine').first().waitFor();
    await inner(() => { const S = GMQB.U.S; S.P[1].parts.forEach(p => { p.hp = 0; }); S.over = { winner: 0, why: 'All five enemy parts are at 0. You win.' }; GMQB.U.anim = false; GMQB.endRound(); });
    await fr.locator('#goback').waitFor({ timeout: 20000 });
    want(name + ': with again: false, the end offers no "Battle again"', await fr.locator('#again').count() === 0);
    await fr.locator('#goback').click(); await closed();
    // 6. lasting upgrades (Marc, 29 November; the default): the parts start at Level 2 and the cards stay out of the deck
    want(name + ': upgrades last by default (Marc, 29 November)', await page.evaluate(() => document.querySelector('#ups button.on').getAttribute('data-u')) === 'lasting');
    await openFor('spies');
    t = await fr.locator('#odeck').textContent();
    want(name + ': lasting upgrades: the deck says which parts are Level 2, and holds no upgrade card', /Your upgrades make your (Weapons|Shield Gen) and your (Weapons|Shield Gen) Level 2/.test(t) && await inner(() => GMQB.B.ownDeck(GMQB.own.cards, GMQB.own.seed, 'lasting', GMQB.U.spy).deck.every(id => GMQB.B.card(id).type !== 'upgrade')), t);
    await fr.locator('#ogo').click(); await fr.locator('.hc.mine').first().waitFor();
    want(name + ': and the battle starts with them at Level 2', await inner(() => GMQB.U.S.P[0].parts.filter(p => p.lvl === 2).map(p => p.part).sort().join(',')) === 'Shield Generator,Weapons System');
    await fr.locator('#bnew').click(); await closed();
    const rec6 = await page.evaluate(() => localStorage.getItem('gmq_battle_own_v1'));
    want(name + ': the battle\'s record says the upgrades last (record.start.upgrades), so a check can build the decks the same way', /"upgrades":"lasting"/.test(rec6 || ''));
    // the old way, kept only to check old battles: the upgrade cards are in the deck, and the parts start at Level 1
    await page.evaluate(() => localStorage.removeItem('gmq_battle_own_v1'));
    await page.locator('#ups button[data-u="card"]').click();
    await openFor('spies');
    want(name + ': the old way (upgrades: \'card\'): 17 cards, with the two upgrade cards, and no Level 2 line', /Your deck: 17 cards/.test(await fr.locator('#odeck').textContent()) && !/Level 2/.test(await fr.locator('#odeck').textContent()));
    await fr.locator('#oback').click(); await closed();
    await page.locator('#ups button[data-u="lasting"]').click();
    await page.evaluate(v => localStorage.setItem('gmq_battle_own_v1', v), rec6);   // the battle left open in section 6, which section 7 finds again

    // 7. a classmate's saved deck (job 5; the server's battle_start): friendly, then a challenge with the cards at stake
    await page.locator('#who button[data-k="starter"]').click();
    await page.locator('#vs button[data-v="cpu"]').click(); await page.locator('#open').click(); await fr.locator('#stage').waitFor();
    const practiceRound = await inner(() => { const U = GMQB.U; if (!U.S || U.S.over) return -1; return U.S.round; });
    await fr.locator('#bnew').click(); await closed();
    await page.locator('#vs button[data-v="friendly"]').click(); await page.locator('#open').click(); await fr.locator('#ownsetup.open').waitFor();
    want(name + ': a classmate\'s deck: the setup is new, not the practice battle left open', practiceRound > 0 && /A friendly battle against Blue Fox/.test(await fr.locator('#otitle').textContent()));
    want(name + ': friendly: nothing at stake, and it says so', !(await fr.locator('#ostake').isVisible()) && /Nothing is at stake/.test(await fr.locator('#ostory').textContent()));
    want(name + ': the classmate\'s cards are not shown before the battle, only how many', /Blue Fox’s deck has \d+ cards/.test(await fr.locator('#oenemy').textContent()) && /only when they are played/.test(await fr.locator('#oenemy').textContent()));
    await fr.locator('#ogo').click(); await fr.locator('.hc.mine').first().waitFor();
    const rv = await inner(() => { const U = GMQB.U, R = GMQB.own.rival, d = GMQB.B.ownDeck(R.cards, R.seed, (GMQB.own.upgrades === 'card' ? 'card' : 'lasting'), null).deck.slice().sort().join(','), S = U.S;
      return { same: S.P[1].deck.concat(S.P[1].hand).slice().sort().join(',') === d, weapons: S.P[1].parts[3].kind, seed: R.seed }; });
    want(name + ': the computer flies the classmate\'s own deck, by the same deck rules', rv.same);
    want(name + ': and the classmate\'s ship, with the part card in their deck (a Lucky Draw weapon)', rv.weapons === 'lucky', rv.weapons);
    const deal = await inner(() => { const U = GMQB.U, R = GMQB.own.rival, P = GMQB.B.ownDeck(GMQB.own.cards, GMQB.own.seed, (GMQB.own.upgrades === 'card' ? 'card' : 'lasting'), U.spy), F = GMQB.B.ownDeck(R.cards, R.seed, (GMQB.own.upgrades === 'card' ? 'card' : 'lasting'), null);
      const T = GMQB.B.newBattle(GMQB.B.defaults(), U.kinds, U.S.P[1].parts.map(p => p.kind), R.seed, [P.deck, F.deck], [P.lvl2, F.lvl2]); return T.P[0].hand.join() === U.S.P[0].hand.join() && T.P[1].hand.join() === U.S.P[1].hand.join(); });
    want(name + ': the deal comes from the server\'s seed, so the battle could be played again', deal);
    await fr.locator('#bnew').click(); await closed();
    want(name + ': leaving says the battle is saved', /It is saved, to finish later/.test(await page.locator('#said').textContent()));
    await page.locator('#vs button[data-v="cpu"]').click(); await page.locator('#open').click(); await fr.locator('#stage').waitFor();
    want(name + ': the practice battle left open is still there, at its round', await inner(() => GMQB.U.S && GMQB.U.S.round) === practiceRound);
    await fr.locator('#bnew').click(); await closed();
    await page.locator('#vs button[data-v="friendly"]').click(); await page.locator('#open').click(); await fr.locator('#stage').waitFor();
    want(name + ': and the friendly battle goes on too', await inner(() => !!GMQB.U.S && GMQB.own.rival && GMQB.own.rival.kind === 'friendly' && !/open/.test(document.getElementById('ownsetup').className)));
    await fr.locator('#bnew').click(); await closed();
    // a challenge: both cards at stake first; back out; then agree
    await page.locator('#vs button[data-v="challenge"]').click(); await page.locator('#open').click(); await fr.locator('#ownsetup.open').waitFor();
    want(name + ': challenge: both cards at stake are shown before agreeing', await fr.locator('#ostake').isVisible() && await fr.locator('#ostakes .st svg').count() === 2 && /You put up/.test(await fr.locator('#ostakes').textContent()) && /Blue Fox puts up/.test(await fr.locator('#ostakes').textContent()));
    want(name + ': the rules of the stake, in words (Marc, 23 November)', /yours from your deck, Blue Fox’s from Blue Fox’s deck\. The winner gets both cards\. In a tie, you each keep your own card\. Both cards stay in their decks, so you may each play yours\./.test(await fr.locator('#ostakep').textContent()));
    want(name + ': the buttons say "I agree" and "Back out"', (await fr.locator('#ogo').textContent()) === 'I agree: start the battle' && (await fr.locator('#oback').textContent()) === 'Back out');
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_7_challenge.png') });
    await fr.locator('#ostakes .st[data-id]').first().click();
    want(name + ': a card at stake opens large when tapped, and Back closes it', await inner(() => /open/.test(document.getElementById('pop').className)) && (await fr.locator('#popx').click(), !(await inner(() => /open/.test(document.getElementById('pop').className)))));
    await fr.locator('#oback').click(); await closed();
    want(name + ': backing out moves nothing, and the game is told', /\(backed out\)\. Nothing moves/.test(await page.locator('#said').textContent()), await page.locator('#said').textContent());
    await page.locator('#open').click(); await fr.locator('#ownsetup.open').waitFor();
    await fr.locator('#ogo').click(); await fr.locator('.hc.mine').first().waitFor();
    want(name + ': agreeing tells the game (battle_accept), and the battle starts', /battle_accept, demo-challenge/.test(await page.locator('#said').textContent()));
    await inner(() => { const S = GMQB.U.S; S.P[0].parts.forEach(p => { p.hp = 0; }); S.log.push({ round: 1, card: ['A01', 'A01'], lines: ['A test round.'] }); S.over = { winner: 1, why: 'All five of your parts are at 0. The enemy wins.' }; GMQB.U.anim = false; GMQB.endRound(); });
    await fr.locator('#goback').waitFor({ timeout: 20000 });
    want(name + ': after a classmate\'s battle there is no "Battle again" (a new one starts on the server)', await fr.locator('#again').count() === 0);
    await fr.locator('#goback').click(); await closed();
    want(name + ': the game gets the result from the child\'s side and a log for the teacher', /battle_end, lost, with a log of [1-9]\d* letters and a record of \d+ rounds?/.test(await page.locator('#said').textContent()), await page.locator('#said').textContent());
    await page.locator('#vs button[data-v="oldcard"]').click(); await page.locator('#open').click(); await fr.locator('#ownsetup.open').waitFor();
    want(name + ': a card at stake that is not in the catalogue (an old card) shows its name and kind', /Void Vortex/.test(await fr.locator('#ostakes .plain').textContent()) && /rare card/.test(await fr.locator('#ostakes .plain').textContent()));
    await fr.locator('#oback').click(); await closed();
    await page.locator('#vs button[data-v="cpu"]').click();
    // 8. the ship the child fitted at the station: it flies on the battle's scale (green = Standard; the main thread's option (a), 5 December), and the computer's ship is the same
    await page.evaluate(() => localStorage.removeItem('gmq_battle_own_v1'));   // no practice battle left open on this iPad
    await page.locator('#who button[data-k="station"]').click(); await page.locator('#vs button[data-v="cpu"]').click();
    await page.locator('#open').click(); await fr.locator('#ownsetup.open').waitFor();
    want(name + ': the station ship: the screen says so, and shows its five parts', (await fr.locator('#oshiph').textContent()) === 'Your ship, as you fitted it at the station' && /Stellar Reactor/.test(await fr.locator('#oship').textContent()) && /Neutron Wall/.test(await fr.locator('#oship').textContent()));
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_8_station_ship.png') });
    await fr.locator('#ogo').click(); await fr.locator('.hc.mine').first().waitFor();
    const sp = await inner(() => GMQB.U.S.P.map(pl => pl.parts.map(p => p.name + ' ' + p.max + '/' + p.ap).join(', ')));
    want(name + ': the battle flies those parts on the battle\'s scale (green = Standard; 5 December), for both ships', sp[0] === 'Stellar Reactor 40/5, Standard Navigator 15/10, Neutron Wall 40/5, Standard Arsenal 10/20, Standard Battery 25/15' && sp[1] === sp[0], sp.join(' | '));
    await page.reload(); await page.locator('#who button[data-k="station"]').click(); await page.locator('#open').click(); await fr.locator('#stage').waitFor();
    want(name + ': closed and opened again, the station ship\'s battle goes on and draws', await inner(() => !!GMQB.U.S && document.querySelectorAll('#stage .pod').length >= 10));
    await fr.locator('#bnew').click(); await closed();
    await page.locator('#who button[data-k="starter"]').click();

    // the order box over a ship shows 3 lines of 30 letters: every card's words, and the enemy's words for it, must fit (from the independent review)
    await page.locator('#open').click(); await fr.locator('#stage').waitFor();   // (the practice battle left open earlier goes on: that is right)
    const long = await inner(() => GMQB.B && window.GMQB ? (function () { const D = JSON.parse(document.getElementById('carddata').textContent), out = []; D.cards.concat(D.upgrades).forEach(c => { if (GMQB.wrap(c.text, 30).length > 3) out.push(c.id + ' own'); if (GMQB.wrap(GMQB.theirs(c), 30).length > 3) out.push(c.id + ' enemy'); }); return out; })() : ['no page']);
    want(name + ': every card\'s words fit the order box, on both sides', long.length === 0, long.join(', '));
    await fr.locator('#bnew').click(); await closed();

    // 9. the practice deck (Marc, 29 November): 20 cards, the same for everyone; all five parts Standard; the enemy the same; nothing won or lost.
    // The cadet with three Spy cards, a gold engine and two upgrades (lasting): none of it goes in.
    const prefs0 = await page.evaluate(() => localStorage.getItem('gmq_battle_prefs_v1'));
    const own0 = await page.evaluate(() => JSON.stringify(GMQBattleOwn.inProgress()));
    await page.locator('#ups button[data-u="lasting"]').click();
    await page.locator('#decks button[data-d="practice"]').click(); await page.locator('#vs button[data-v="friendly"]').click();
    await openFor('spies');
    t = await fr.locator('#odeck').textContent();
    want(name + ': the practice deck: its own words on the first screen', /^The practice deck: the same 20 cards for everyone\. Your deck is shuffled\. You hold 5\. When you play a card, you draw the next one from your deck, and the card you played goes to the bottom\.\nNothing is won or lost: it is practice\.$/.test(t), JSON.stringify(t));
    want(name + ': the practice deck: the title and the story say so, with no classmate and nothing at stake', (await fr.locator('#otitle').textContent()) === 'A practice battle with the practice deck' && /Both ships fly the practice deck and the practice ship: 3 parts below Standard \(red: Navigation, Shield Gen and Power\) and 2 Standard \(Engine and Weapons\), so nobody has better cards\./.test(await fr.locator('#ostory').textContent()) && !(await fr.locator('#ostake').isVisible()) && (await fr.locator('#ogo').textContent()) === 'Start the battle');
    want(name + ': the practice deck: no Spy to choose (the cadet owns three), nothing borrowed, no upgrade', !(await fr.locator('#ospyrow').isVisible()) && !/borrow|upgrade|Level 2|Spy cards/.test(t));
    const ship9 = await inner(() => ({ head: document.getElementById('oshiph').textContent, names: Array.from(document.querySelectorAll('#oship button')).map(b => b.textContent).join(' | '), std: JSON.parse(document.getElementById('carddata').textContent).parts.filter(p => p.kind === 'standard').map(p => p.name) }));
    want(name + ': the practice deck: the ship is the practice ship, three red parts and two Standard (not the cadet\'s gold engine), and the words say so [5 December]', /^Your ship, the practice ship: 3 parts below Standard \(red: Navigation, Shield Gen and Power\) and 2 Standard \(Engine and Weapons\). The same for everyone$/.test(ship9.head) && /Astrolabe Navigator/.test(ship9.names) && /Quantum Deflector/.test(ship9.names) && /Proton Generator/.test(ship9.names) && !/Stellar Reactor/.test(ship9.names), JSON.stringify(ship9));
    want(name + ': the practice deck: the enemy\'s line says it has the same', /^The enemy has the same 20 cards and the same practice ship\. Its deck is shuffled too/.test(await fr.locator('#oenemy').textContent()));
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_9_practice_deck.png') });
    await fr.locator('#olook').click();
    const look = await inner(() => ({ n: document.querySelectorAll('#ogrid .dc').length, lent: document.querySelectorAll('#ogrid .dc i').length, ids: Array.from(document.querySelectorAll('#ogrid .dc')).map(d => d.getAttribute('data-id')).sort().join(','), pd: GMQB.B.practiceDeck().slice().sort().join(','), p: document.getElementById('odeckvp').textContent }));
    want(name + ': "Look at my deck" shows the 20 practice cards, none borrowed', look.n === 20 && look.lent === 0 && look.ids === look.pd && /^The practice deck: everyone has these 20 cards, and so does the enemy\. Your deck has 20 cards: 9 attack, 1 defence, 8 repair, 1 Spy and 1 Station Guard\./.test(look.p), JSON.stringify(look));
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_9b_practice_look.png') });
    await fr.locator('#oclose').click();
    await fr.locator('#ogo').click(); await fr.locator('.hc.mine').first().waitFor();
    const pb = await inner(() => { const S = GMQB.U.S, key = a => a.slice().sort().join(','), pd = key(GMQB.B.practiceDeck());
      return { both: S.P.every(p => key(p.deck.concat(p.hand)) === pd), parts: S.P.every(p => JSON.stringify(p.parts.map(q => [q.name, q.hp, q.ap, q.lvl])) === JSON.stringify(GMQB.B.practiceShip().map((k, j) => typeof k === 'object' ? [k.name, k.hp, k.ap, 1] : (q => [q.name, q.hp, q.ap, 1])(JSON.parse(document.getElementById('carddata').textContent).parts.find(x => x.part === GMQB.B.PARTS[j] && x.kind === 'standard'))))), order: S.P[0].deck.concat(S.P[0].hand).join() !== S.P[1].deck.concat(S.P[1].hand).join(), start: !!S.start && S.start.decks.every(d => key(d) === pd) }; });
    want(name + ': the practice deck: both ships hold the same 20 cards and the practice ship at Level 1 (the lasting upgrades are not used)', pb.both && pb.parts && pb.start, JSON.stringify(pb));
    want(name + ': the practice deck: each deck is shuffled on its own, so the two come out in different orders', pb.order);
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '_own_9c_practice_battle.png') });
    await fr.locator('.hc.mine').first().tap();
    await fr.locator('#playit').tap();
    await page.waitForFunction(() => { const f = document.querySelector('#gmqbattle iframe'); const U = f && f.contentWindow.GMQB && f.contentWindow.GMQB.U; return U && (U.phase === 'roundend' || U.req || U.phase === 'over'); }, null, { timeout: 60000 });
    const rep9 = await inner(() => { const U = GMQB.U, S = U.S; if (U.phase !== 'roundend' || !S.start) return 'not at the end of a round'; const Q = GMQB.B.replay(JSON.parse(JSON.stringify(S.start)), JSON.parse(JSON.stringify(S.rec)));
      return Q.round === S.round && JSON.stringify(Q.P.map(p => p.parts.map(x => x.hp).concat([p.shield]))) === JSON.stringify(S.P.map(p => p.parts.map(x => x.hp).concat([p.shield]))) ? 'same' : 'different'; });
    if (rep9 !== 'not at the end of a round') want(name + ': the practice deck: a round on the screen, played again from its record, ends the same', rep9 === 'same', rep9);
    const round9 = await inner(() => GMQB.U.S.round);
    await fr.locator('#bnew').click(); await closed();
    want(name + ': the practice deck: Leave saves it, and the game can ask (inProgress({ deck: \'practice\' }))', await page.evaluate(r => { const p = GMQBattleOwn.inProgress({ deck: 'practice' }); return !!p && p.round === r; }, round9));
    want(name + ': the practice deck never touches the battle with the cadet\'s own cards, or the cadet\'s choices (Spy, parts)', own0 === await page.evaluate(() => JSON.stringify(GMQBattleOwn.inProgress())) && prefs0 === await page.evaluate(() => localStorage.getItem('gmq_battle_prefs_v1')), own0 + ' | ' + prefs0);
    await page.reload(); await page.locator('#decks button[data-d="practice"]').click(); await page.locator('#who button[data-k="spies"]').click(); await page.locator('#open').click(); await fr.locator('#stage').waitFor();
    want(name + ': the practice deck: closed and opened again, the same battle goes on', await inner(() => !!GMQB.U.S && !/open/.test(document.getElementById('ownsetup').className) && GMQB.U.S.P.every(p => p.parts.map(q => q.name).join() === 'Standard Reactor,Astrolabe Navigator,Quantum Deflector,Standard Arsenal,Proton Generator')) && await inner(() => GMQB.U.S.round) === round9);
    await inner(() => { const S = GMQB.U.S; S.P[1].parts.forEach(p => { p.hp = 0; }); S.over = { winner: 0, why: 'All five enemy parts are at 0. You win.' }; GMQB.U.anim = false; GMQB.endRound(); });
    await fr.locator('#goback').waitFor({ timeout: 20000 });
    want(name + ': the practice deck: at the end, nothing on the screen says a card was won', !/card(s)? (won|lost)|you get|wins? the card/i.test(await inner(() => document.getElementById('tray').textContent + ' ' + document.getElementById('msg').textContent)));
    await fr.locator('#goback').click(); await closed();
    want(name + ': the practice deck: a finished battle is not "in progress"', await page.evaluate(() => GMQBattleOwn.inProgress({ deck: 'practice' }) === null));
    await page.evaluate(() => GMQBattleOwn.open({}, { deck: 'practice', cards: GMQBattleOwn.starter(9), seed: 9, again: false, rival: { name: 'Blue Fox', cards: ['A01'], kind: 'challenge', battle: 'x' } }, function (r) { window.__p = r; }));
    await fr.locator('#ownsetup.open').waitFor();
    want(name + ': the practice deck with a classmate given: no classmate and nothing at stake (live battles are not built)', (await fr.locator('#otitle').textContent()) === 'A practice battle with the practice deck' && !(await fr.locator('#ostake').isVisible()));
    await fr.locator('#oback').click(); await closed();
    want(name + ': the practice deck: the game is told which deck it was (result.deck)', await page.evaluate(() => window.__p && window.__p.deck === 'practice' && window.__p.why === 'left'));
    want(name + ': the game can read the 20 cards (GMQBattleOwn.practiceDeck())', await page.evaluate(() => { const a = GMQBattleOwn.practiceDeck(), b = GMQBattleOwn.cardList().practice_deck.ids; return a.length === 20 && a.join() === b.join() && a !== b; }));
    await page.locator('#decks button[data-d="own"]').click(); await page.locator('#ups button[data-u="lasting"]').click(); await page.locator('#vs button[data-v="cpu"]').click();
    await page.locator('#who button[data-k="spies"]').click(); await page.locator('#open').click(); await fr.locator('#ownsetup.open, #stage').first().waitFor();
    want(name + ': after it, the battle with the cadet\'s own cards is as it was: the chosen Spy, the gold engine', await inner(() => /open/.test(document.getElementById('ownsetup').className)) ? (spyName(await fr.locator('#ospyp').textContent()) === second && /Stellar Reactor/.test(await fr.locator('#oship button').nth(0).textContent())) : true);
    if (await inner(() => /open/.test(document.getElementById('ownsetup').className))) { await fr.locator('#oback').click(); } else { await fr.locator('#bnew').click(); }
    await closed();
    want(name + ': no error on the page', errs.length === 0, errs.join(' | '));
    await ctx.close();
  }
  await browser.close();
  console.log(bad.length ? 'FAILED: ' + bad.join('; ') : 'ALL OK');
  process.exit(bad.length ? 1 : 0);
})();
