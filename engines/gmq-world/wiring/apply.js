// Applies engines/gmq-world/wiring/net_v03.js to a game file: node engines/gmq-world/wiring/apply.js <game.html> [out.html]
// With no out file it writes the game file itself; that is the main thread's to do. It changes nothing if any old text is
// missing or found more than once, and says which. A game that already carries every change is left as it is.
const fs = require('fs'); const path = require('path');
/* Each change is made where its old text is found the expected number of times. A game that already carries a change (its new text is
   there, and its old text is gone) is left as it is: the main thread applied the patch in version 108, so the tests then check the game
   file itself. A game half changed, or changed some other way, is refused. */
function apply(text) {
  const changes = require(path.join(__dirname, 'net_v03.js')), bad = []; let already = 0;
  const count = (t, x) => t.split(x).length - 1;
  changes.forEach(([from, to, , want], i) => { const n = count(text, from), w = want || 1;
    if (n === w) return;
    if (n === 0 && count(text, to) >= 1) { already++; return; }
    bad.push(`change ${i + 1}: the old text is in the game ${n} times, not ${w === 1 ? 'once' : w + ' times'}, and its new text is not there either (${from.slice(0, 70)}...)`); });
  if (bad.length) return { bad, already };
  if (already && already < changes.length) return { bad: [`${already} of ${changes.length} changes are in the game already, and the others are not: the game was changed by hand, not by this patch`], already };
  changes.forEach(([from, to]) => { if (count(text, from)) text = text.split(from).join(to); });
  return { text, bad, already };
}
if (require.main === module) {
  const [src, out] = process.argv.slice(2); if (!src) { console.log('Usage: node apply.js <game.html> [out.html]'); process.exit(2); }
  const r = apply(fs.readFileSync(src, 'utf8')); if (r.bad.length) { r.bad.forEach(b => console.log('  STOP', b)); console.log('Nothing was changed.'); process.exit(1); }
  fs.writeFileSync(out || src, r.text); const N = require(path.join(__dirname, 'net_v03.js')).length;
  console.log(r.already === N ? `All ${N} changes are in ${src} already; nothing to make.` : `All ${N} changes made in ${out || src}.`);
}
module.exports = apply;
