<?php
/* [server 0.4] How many battles a cadet has. [Source: Marc, 29 November 2026, decision 5: "Earning battles after the first 3: the server
   thread's rule (3 tasks or finds, or a quest, or 2 belts)"; Marc, 28 November: battles are rationed, earned by doing maths, never by waiting.]

   battles left = 3 + earned - used                                                       [the exact rule: proposals/GMQ_Server_Names_Battles_v1_2026-11-29.md]
   earned       = floor((jobs + finds) / 3) + quests + floor(belts / 2)
   - jobs:   the different "what" texts in the game's learning log (S.log), one for each piece of maths finished anywhere in the game
             (a station task, a Voltara job, a skill star, a Chronosia case ...). Doing the same job again does not count again.
             Left out: "Practice credits turned in", "Practice battle", every "Ship part: ..." (a choice, not maths), and quest ends.
   - finds:  the different things found: S.secrets (the station), S.c.finds (Chronosia), S.xy.finds (Xylophora), S.sd.finds (Stardust), S.w.finds (the small worlds).
   - quests: the different log entries the game marks { quest: true } at the end of a quest. Until the game marks them, 0
             (the jobs inside a quest still count as jobs).
   - belts:  asteroid belts cleared, at any level (the sum of S.belt.pass).
   - used:   the game's own count (S.bat.used: practice battles, battles against a classmate's saved deck) + live battles, which the server
             counts itself (they start on the server, so a page cannot leave them out).
   Practice credits no longer buy battles (S.bat.bought is not read); they still buy cards. [Proposal]
   The same rule in JavaScript, for the game: ../battle-count.js. checks/server_battle_count_check.js compares the two on 5,000 games.
   Pure: reads only the saved game it is given. */
function battleCount(?array $state, int $liveUsed = 0): array {
    $st = is_array($state) ? $state : []; $isList = static function ($v): bool { return is_array($v) && $v === array_values($v); };   // a list, as the game saves it (not an object)
    $jobs = []; $quests = [];
    foreach (($isList($st['log'] ?? null) ? $st['log'] : []) as $l) {
        if (!is_array($l) || ($l && $isList($l))) continue; $w = trim(is_scalar($l['what'] ?? null) ? (string)$l['what'] : '');
        if ($w === '' || $w === 'Practice credits turned in' || $w === 'Practice battle' || (strpos($w, 'A game of cards with ') === 0 && ($w !== 'A game of cards with Chief Nok' || ($l['crewGame'] ?? false) === true)) || strpos($w, 'Ship part:') === 0) continue;
        if (($l['quest'] ?? null) === true) $quests[$w] = 1; else $jobs[$w] = 1;
    }
    foreach ($quests as $w => $one) unset($jobs[$w]);                                   // a quest's own end never counts twice
    $finds = [];
    $in = static function ($o, string $k) use ($isList) { return is_array($o) && !($o && $isList($o)) ? ($o[$k] ?? null) : null; };      // a field of an object (not of a list)
    $lists = ['s' => $st['secrets'] ?? null, 'c' => $in($st['c'] ?? null, 'finds'), 'x' => $in($st['xy'] ?? null, 'finds'), 'd' => $in($st['sd'] ?? null, 'finds'), 'w' => $in($st['w'] ?? null, 'finds')];
    foreach ($lists as $k => $l) if ($isList($l)) foreach ($l as $f) if (is_scalar($f) && (string)$f !== '') $finds[$k . ':' . (string)$f] = 1;
    $belts = 0; $pass = $in($st['belt'] ?? null, 'pass');
    if (is_array($pass)) foreach ($pass as $v) $belts += is_numeric($v) ? max(0, (int)$v) : 0;
    $jf = count($jobs) + count($finds); $q = count($quests);
    $earned = intdiv($jf, 3) + $q + intdiv($belts, 2);
    $u = $in($st['bat'] ?? null, 'used'); $usedGame = is_numeric($u) ? max(0, (int)$u) : 0; $usedLive = max(0, $liveUsed);
    $a = 3 - $jf % 3; $b = 2 - $belts % 2;
    return ['start' => 3, 'jobs' => count($jobs), 'finds' => count($finds), 'quests' => $q, 'belts' => $belts, 'earned' => $earned,
        'used_game' => $usedGame, 'used_live' => $usedLive, 'used' => $usedGame + $usedLive, 'left' => max(0, 3 + $earned - $usedGame - $usedLive),
        'next' => 'Another battle comes with ' . $a . ' more ' . ($a === 1 ? 'job or find' : 'jobs or finds') . ', ' . $b . ' more asteroid ' . ($b === 1 ? 'belt' : 'belts') . ', or a finished quest.'];
}
