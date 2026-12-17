/* [server 0.4] How many battles a cadet has: the same rule as the server's api/gmq-world-count.php, for the game to copy as it is.
   [Source: Marc, 29 November 2026, decision 5.] The rule, in words: proposals/GMQ_Server_Names_Battles_v1_2026-11-29.md section 2.
     battles left = 3 + earned - used;  earned = floor((jobs + finds) / 3) + quests + floor(belts / 2)
   gmqBattleCount(S, liveUsed) -> { jobs, finds, quests, belts, earned, used_game, used_live, used, left, next }
   liveUsed: live battles the server has counted (it sends live_used with every log in, load and save). checks/server_battle_count_check.js
   compares this file with the server's on 5,000 games. */
function gmqBattleCount(S, liveUsed) {
  S = S && typeof S === 'object' ? S : {};
  const jobs = new Set(), quests = new Set(), finds = new Set(), str = v => (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') ? String(v === true ? 1 : v === false ? '' : v) : null;
  (Array.isArray(S.log) ? S.log : []).forEach(l => {
    if (!l || typeof l !== 'object' || Array.isArray(l)) return; const w = (str(l.what) || '').trim();
    if (!w || w === 'Practice credits turned in' || w === 'Practice battle' || (w.indexOf('A game of cards with ') === 0 && (w !== 'A game of cards with Chief Nok' || l.crewGame === true)) || w.indexOf('Ship part:') === 0) return;
    (l.quest === true ? quests : jobs).add(w);
  });
  quests.forEach(w => jobs.delete(w));                                                    // a quest's own end never counts twice
  const at = (o, k) => (o && typeof o === 'object' && !Array.isArray(o)) ? o[k] : undefined;
  [['s', S.secrets], ['c', at(S.c, 'finds')], ['x', at(S.xy, 'finds')], ['d', at(S.sd, 'finds')], ['w', at(S.w, 'finds')]].forEach(([k, l]) => {
    if (Array.isArray(l)) l.forEach(f => { const v = str(f); if (v) finds.add(k + ':' + v); }); });
  let belts = 0; const pass = at(S.belt, 'pass');
  if (pass && typeof pass === 'object') Object.values(pass).forEach(v => { const n = typeof v === 'number' ? v : (typeof v === 'string' && /^\s*-?\d+(\.\d+)?\s*$/.test(v) ? Number(v) : NaN); if (!isNaN(n)) belts += Math.max(0, Math.trunc(n)); });
  const jf = jobs.size + finds.size, earned = Math.floor(jf / 3) + quests.size + Math.floor(belts / 2);
  const u = at(S.bat, 'used'), usedGame = typeof u === 'number' ? Math.max(0, Math.trunc(u)) : (typeof u === 'string' && /^\s*-?\d+(\.\d+)?\s*$/.test(u) ? Math.max(0, Math.trunc(Number(u))) : 0);
  const usedLive = Math.max(0, Math.trunc(Number(liveUsed) || 0)), a = 3 - jf % 3, b = 2 - belts % 2;
  return { start: 3, jobs: jobs.size, finds: finds.size, quests: quests.size, belts, earned, used_game: usedGame, used_live: usedLive, used: usedGame + usedLive,
    left: Math.max(0, 3 + earned - usedGame - usedLive),
    next: `Another battle comes with ${a} more ${a === 1 ? 'job or find' : 'jobs or finds'}, ${b} more asteroid ${b === 1 ? 'belt' : 'belts'}, or a finished quest.` };
}
if (typeof module !== 'undefined') module.exports = { gmqBattleCount };
