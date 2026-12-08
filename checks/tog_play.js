// [v122] Plays an example done together, as a child: "Your turn" after the game's step; then each step the child does,
// with the right answer (typed, picked, tapped in the picture, or a dot tapped on the grid). Returns the examples played, in order.
// Used by the Tally Station tests before they go on to a job. tally_jobs_test.js checks the wrong answers and the three levels.
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function togPlay(p, opts) { opts = opts || {}; const played = []; let n = 0;
  while (n++ < 40) { const now = await p.evaluate(() => typeof TJTOGNOW !== 'undefined' ? TJTOGNOW : null); if (!now) break;
    if (!played.length || played[played.length - 1].key !== now.key) played.push({ key: now.key, steps: [] }); played[played.length - 1].steps.push(now.who);
    await p.evaluate(now => { const st = now;
      if (st.who === 'i') return $('tjnext').click();
      if (st.kind === 'num') { $('tjn').value = String(st.ans); return $('tjok').click(); }
      if (st.kind === 'pick') return [...document.querySelectorAll('[data-pick]')].find(b => b.textContent === st.ans).click();
      if (st.kind === 'tap') return document.querySelector(`#tjob [data-t="${st.ans}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (st.kind === 'grid') { const svg = document.querySelector('#tjob .tjgridpic svg'), q = svg.createSVGPoint(); q.x = 50 + st.ans[0] * 44; q.y = 470 - st.ans[1] * 44; const r = q.matrixTransform(svg.getScreenCTM());
        return svg.querySelector('[data-t="grid"]').dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.x, clientY: r.y })); } }, now);
    await sleep(opts.wait || 60); }
  return played; }
module.exports = { togPlay };
