// [10 December, the help-after-a-miss builder] Preload for any play test: node -r ./checks/said_recorder.js checks/<test>.js (SAID_OUT=<file.jsonl>).
// Records every line say() shows, with its world (S.mode), and at the two iPad sizes its live height against the words box. Read by checks/words_box_fit_check.js.
const Module = require('module'), fs = require('fs'), OUT = process.env.SAID_OUT || '/tmp/said.jsonl';
const INIT = `(() => { const hook = () => { if (typeof window.say !== 'function' || window.say.__rec) return; const o = window.say;
  const w = function (t) { const r = o.apply(this, arguments); try { const L = document.getElementById('log'), nw = L && L.querySelector('.new'), S0 = (typeof S !== 'undefined' && S) || null;
      console.debug('__SAID__' + JSON.stringify({ t: String(t), mode: S0 && S0.mode, room: S0 && (S0.room || S0.at), vw: innerWidth, vh: innerHeight, h: nw ? Math.round(nw.offsetHeight) : null, box: L && L.parentNode ? L.parentNode.clientHeight : null })); } catch (e) {} return r; };
  w.__rec = true; window.say = w; }; document.addEventListener('DOMContentLoaded', hook); setInterval(hook, 500); })();`;
const wrapCtx = ctx => { ctx.addInitScript(INIT).catch(() => {}); const on = p => p.on('console', m => { const s = m.text(); if (s.startsWith('__SAID__')) fs.appendFileSync(OUT, s.slice(8) + '\n'); }); ctx.pages().forEach(on); ctx.on('page', on); return ctx; };
const orig = Module._load;
Module._load = function (req) { const m = orig.apply(this, arguments);
  if (req === 'playwright' && m.chromium && !m.chromium.__rec) { const L = m.chromium.launch.bind(m.chromium);
    m.chromium.launch = async (...a) => { const b = await L(...a), nc = b.newContext.bind(b), np = b.newPage.bind(b);
      b.newContext = async (...x) => wrapCtx(await nc(...x)); b.newPage = async (...x) => { const p = await np(...x); wrapCtx(p.context()); await p.addInitScript(INIT).catch(() => {}); p.on('console', mm => { const s = mm.text(); if (s.startsWith('__SAID__')) fs.appendFileSync(OUT, s.slice(8) + '\n'); }); return p; }; return b; };
    m.chromium.__rec = true; }
  return m; };
