<?php
/* [server 0.4.4] Seeing each other: where each classmate is now. The server loads this file; it is never opened by itself.
   [Source: Marc, 6 December: "Yes to having them see each other. And being able to battle that way in space. And no to the leaving notes."]
   The plan: proposals/GMQ_Seeing_Each_Other_Plan_v1_2026-12-06.md (§5). Step 1, space: classmates' own ships on the space map.
   - Each iPad sends where it is, about every 2 seconds, while the space map (or a place) is showing: action 'near' with
       { where: 'galaxy', g }                 parked by a galaxy, the child on the space map
       { where: 'fly', from, to, part }       flying from one galaxy to another; part is how far along, 0 to 1
       { where: 'place', g, place }           inside a place (the station, a planet, a world, the trade market); g is the galaxy it is parked by
       busy: true | false                     in a task, the asteroid belt, the trade market, a battle
       here: false                            this iPad leaves (the space map closed, the page hidden)
   - Every id is checked against the fixed lists below. Nothing else is stored: no word from the page ever reaches another iPad.
   - The answer: the class's other cadets seen in the last 10 seconds ('near_seconds'), with a hidden id (the same as the battle room's),
     the name from the server's own records (the Desk's names setting), the ship's name, the five part colours (0 red .. 3 gold, from the saved game), where, busy.
   - One small file for the class: data/live/CLASS/near.json, written under a lock (two iPads at once never lose an entry). Each cadet's name and part
     colours are kept in it when that cadet writes, so a call never opens the other cadets' saved games (16 iPads every 2 seconds).
   - The Desk switch 'near' (on / off; off until the teacher turns it on). Off: the answer is { on: false } and nothing is written. */

const NEAR_GALAXIES = ['station', 'numerix', 'metrica', 'geometrica', 'databa', 'patternox'];
const NEAR_PLACES = ['station', 'planet', 'world', 'chrono', 'xylo', 'len', 'tally', 'star', 'trade'];      // the game's S.mode values, and the trade market
const NEAR_PARTS = ['Engine Core', 'Navigation', 'Shield', 'Weapons', 'Power'];

function nearOn(array $class): bool { return ($class['near'] ?? 'off') === 'on'; }
function nearPath(string $code): string { return liveDir($code) . '/near.json'; }
function nearLock(string $code): string { return 'near-' . slug($code, 12); }
function nearSecs(): float { return liveCfg('near_seconds', 10); }
/* a name as the Desk's setting says: 'cadet' (Cadet Nova, with the ship), 'ship' (the ship's name only), 'first' (Cadet Nova, no ship) */
function nearName(array $s, array $class): array { $n = liveName($s); $show = (string)($class['show'] ?? 'cadet');
    if ($show === 'ship' && $n['ship'] !== '') return ['cadet' => '', 'ship' => $n['ship']];
    if ($show === 'first') return ['cadet' => $n['cadet'], 'ship' => ''];
    return $n; }
/* the five part colours, from the server's copy of the saved game (never from the page): 0 red, 1 green, 2 light blue, 3 gold; null when not fitted */
function nearTiers(array $s): array { $pv = is_array($s['state']['pv'] ?? null) ? $s['state']['pv'] : []; $t = [];
    foreach (NEAR_PARTS as $p) { $i = $pv[$p]['i'] ?? null; $t[] = is_int($i) && $i >= 0 && $i <= 3 ? $i : null; } return $t; }
/* where the iPad says it is, cleaned; null if any id is not on the lists */
function nearWhere(array $in): ?array {
    $w = (string)($in['where'] ?? ''); $g = (string)($in['g'] ?? '');
    if ($w === 'galaxy') return in_array($g, NEAR_GALAXIES, true) ? ['where' => 'galaxy', 'g' => $g] : null;
    if ($w === 'place') return in_array($g, NEAR_GALAXIES, true) && in_array((string)($in['place'] ?? ''), NEAR_PLACES, true) ? ['where' => 'place', 'g' => $g, 'place' => (string)$in['place']] : null;
    if ($w === 'fly') { $a = (string)($in['from'] ?? ''); $b = (string)($in['to'] ?? ''); $k = $in['part'] ?? null;
        if (!in_array($a, NEAR_GALAXIES, true) || !in_array($b, NEAR_GALAXIES, true) || $a === $b || !is_numeric($k)) return null;
        return ['where' => 'fly', 'from' => $a, 'to' => $b, 'part' => round(max(0, min(1, (float)$k)), 3)]; }
    return null; }

function nearAction(array $in, string $code, string $id, array $class): void {
    if (!nearOn($class)) out(['ok' => true, 'on' => false]);
    $now = microtime(true); $here = !array_key_exists('here', $in) || !empty($in['here']);
    $at = $here ? nearWhere($in) : null; if ($here && !$at) fail('That place is not known.', 400);
    $me = needStudent(); $mine = null;
    if ($here) $mine = ['t' => $now, 'at' => $at, 'busy' => !empty($in['busy']), 'hid' => liveHid($code, $id), 'tiers' => nearTiers($me)] + nearName($me, $class);
    $all = withLocks([nearLock($code)], static function () use ($code, $id, $mine, $now) {
        $n = readJson(nearPath($code)) ?? []; $n = is_array($n['c'] ?? null) ? $n['c'] : [];
        if ($mine) $n[$id] = $mine; else unset($n[$id]);
        foreach ($n as $k => $v) if ($now - (float)($v['t'] ?? 0) > 60) unset($n[$k]);      // gone a minute: out of the file, so it stays small
        writeJson(nearPath($code), ['c' => $n]); return $n; });
    $mates = [];
    foreach ($all as $k => $v) { if ($k === $id || $now - (float)$v['t'] > nearSecs()) continue;
        $mates[] = ['id' => (string)$v['hid'], 'cadet' => (string)$v['cadet'], 'ship' => (string)$v['ship'], 'tiers' => $v['tiers'], 'busy' => !empty($v['busy'])] + $v['at']; }
    usort($mates, static function ($a, $b) { return strcmp($a['cadet'] . $a['ship'], $b['cadet'] . $b['ship']); });
    out(['ok' => true, 'on' => true, 'mates' => $mates, 'every' => 2]);
}

/* the Desk: how many are in space and in places now (first names are not needed for this) */
function teacherNear(string $code, array $class): void {
    $n = readJson(nearPath($code)) ?? []; $now = microtime(true); $space = 0; $places = 0;
    foreach ((is_array($n['c'] ?? null) ? $n['c'] : []) as $v) { if ($now - (float)($v['t'] ?? 0) > nearSecs()) continue; if (($v['at']['where'] ?? '') === 'place') $places++; else $space++; }
    out(['ok' => true, 'on' => nearOn($class), 'space' => $space, 'places' => $places]);
}
