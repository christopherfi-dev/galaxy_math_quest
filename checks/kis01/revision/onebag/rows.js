// ---- One Bag: what the child carries, from every place ----
// Each place keeps its own list in the save, as it always has. The Bag only shows them together, so nothing can be lost between two lists.
const BAG_PLACES = ['KIS Station', 'Tally Station', 'Voltara', 'Chronosia', 'Brindaro', 'Xylophora', 'Tamber', 'Ossaline', 'Orrindell', 'Small worlds'];
const BAG_LISTS = { tally: 'Tally Station', xylophora: 'Xylophora', ossaline: 'Ossaline', tamber: 'Tamber', chronosia: 'Chronosia', orrindell: 'Orrindell' };
// The travel list (S.inv) holds things from several worlds.
const BAG_FROM = { burst: 'Voltara', stone: 'Voltara', ckey: 'Voltara', lantern: 'Voltara', clkey: 'Chronosia', wstone: 'Chronosia', cnote: 'Chronosia', blantern: 'Chronosia', spring: 'Chronosia',
  sruler: 'Brindaro', tape: 'Brindaro', sand: 'Xylophora', printstone: 'Xylophora', wfruit: 'Small worlds', wreed: 'Small worlds', pebble: 'Small worlds' };
// Pictures Tally already has. The rest of its things show their name until they are painted.
const BAG_PICS = { battery: 'battery', keycard: 'card', stick: 'c3b_stick', firstaid: 'c3b_firstaid', cocoa: 'c3b_cocoa', badge: 'c6_badge', suit: 'suit', cup: 'c3_mug', peas: 'c3_peas', diary: 'c3b_notebook',
  note: 'c6_sticky', can: 'c3_watering_can', clipboard: 'c3_clipboard', vitamins: 'vitamins', tray: 'tray', slippers: 'slippers_left', slippers2: 'slippers_right' };
const curly = t => String(t || '').replace(/'/g, '’');
// "Nok’s cup" takes no "the". The FlavorBurst, the Chief and the Station Handbook keep their capitals.
const theThing = name => /^(?!Chief)[A-Z]\w*[’']s /.test(name) ? name : /^Half /.test(name) ? 'h' + name.slice(1) : 'the ' + (/^(Chief|Station H|[A-Z][a-z]+[A-Z])/.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1));
const isMany = name => /[^s]s$/.test(name.replace(/ (?:of|from|for|with|×) .*$/, ''));
const stillInBag = name => { const t = theThing(name); return t[0].toUpperCase() + t.slice(1) + (isMany(name) ? ' are' : ' is') + ' still in your bag.'; };
function bagThings(tables, tally, names) {
  const kept = S.tally, words = { ...TPOCKET }, out = [];
  const has = { travels: S.inv, tally: tally && tally.pocket, xylophora: S.xy && S.xy.bag, ossaline: S.oss && S.oss.bag, tamber: S.tam && S.tam.bag, chronosia: S.c && S.c.samp, orrindell: S.orr && S.orr.bag };
  try {
    S.tally = tally; if (names) Object.assign(TPOCKET, names);
    for (const table of tables) {
      const list = has[table.w]; if (!list || Array.isArray(list) && !list.length) continue;
      try {
        for (const t of table.list()) {
          const k = t.id.slice(t.id.indexOf(':') + 1), f = INVPIC[table.w + ':' + k], own = table.w !== 'tally' ? '' : k === 'handbook' ? bagPic('tally-demo/art/station-handbook.png') : BAG_PICS[k] ? bagPic('rooms/img/' + BAG_PICS[k] + '.webp') : '';
          out.push({ id: t.id, name: curly(t.name), look: curly(t.look), w: table.w, from: table.w === 'travels' ? BAG_FROM[k] || BAG_PLACES[0] : BAG_LISTS[table.w],
            pic: f ? bagPic('rooms/img/things/' + f + '_160.webp') : own, big: f ? bagPic('rooms/img/things/' + f + '_400.webp') : own });
        }
      } catch (e) {}
    }
  } finally { S.tally = kept; if (names) Object.assign(TPOCKET, words); }
  return out;
}
// This place first. The others always come in the same order.
function bagInOrder(rows, here) {
  const rank = t => t.from === here ? -1 : BAG_PLACES.indexOf(t.from);
  return rows.map(t => ({ ...t, here: t.from === here, group: t.from === here && t.group === 'quest' ? 'quest' : 'other' }))
    .map((t, i) => [t, i]).sort(([a, i], [b, j]) => rank(a) - rank(b) || (b.group === 'quest') - (a.group === 'quest') || i - j).map(([t]) => t);
}
// Nothing is put down any more. What the child put down on Tally comes back to the bag.
function bagBack(tally) {
  const left = tally && tally.placed; if (!left || !left.length) return false;
  for (const p of left.splice(0)) if (p.thing === 'leaf') XY().bag = (XY().bag || 0) + 1; else if (!tally.pocket.includes(p.thing)) tally.pocket.push(p.thing);
  return true;
}
// The two halves of the star map belong together, wherever the child joins them.
const mapHalves = (a, b) => [a, b].sort().join() === 'tp:mapA,tp:mapB' ? 'The two halves fit together! The whole map: the crew’s names for the stars, and an arrow marked “the hum”. On the back: “Put your ear where the engine sings.”' : '';
