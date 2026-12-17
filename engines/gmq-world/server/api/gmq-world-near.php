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
/* [0.4.4, places: Marc, 6 December, decisions 2 and 3 (a)] the rooms of the places where classmates are drawn, as the game names them; and the size of each picture.
   Tally Station: painted rooms, 2000 x 1125. The KIS Station: tiles. [0.4.4, every place] Voltara, the small worlds, Brindaro and Chronosia's scenes: a scene and x along the ground; Chronosia's map, Xylophora and the mission ship: tiles. All here now, so no later place needs a server update. */
const NEAR_ROOMS = ['tally' => ['observatory', 'listening', 'control', 'power', 'greenhouse', 'living', 'common', 'engine', 'water', 'galley', 'entry', 'fuel', 'sickbay', 'food', 'docking', 'hangar'],
    'station' => ['dock', 'shield', 'nav', 'launch', 'engine', 'weapons', 'power', 'store', 'tunnel'],
    'planet' => ['meadow', 'river', 'plaza', 'homes', 'shops', 'works', 'hall', 'tunnel', 'hollow'],      // Voltara's scenes (VSC); x is a part of the width, 0 to 1
    'world' => ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'],      // the 20 small worlds, one scene each
    'len' => ['strip', 'shop', 'hall', 'matrix', 'rift'],      // Brindaro's scenes (LSC)
    'chrono' => ['map', 'tower', 'quake', 'hall', 'grove', 'ridge', 'cave', 'shop', 'stair'],      // Chronosia: the map (tiles) and its scenes (CSC; x a part of the width)
    'xylo' => ['map'], 'star' => ['ship']];      // Xylophora's map and the mission ship: one tile map each (the game hides a classmate on a tile this child has not seen)
const NEAR_SIZE = ['tally' => [2000, 1125], 'station' => [37, 20], 'planet' => [1, 1], 'world' => [1, 1], 'len' => [1, 1], 'chrono' => [20, 13], 'xylo' => [40, 26], 'star' => [28, 18]];      // tiles, or parts of the width
const NEAR_FACES = ['front', 'back', 'left', 'right'];

function nearOn(array $class): bool { return ($class['near'] ?? 'off') === 'on'; }
function nearPath(string $code): string { return liveDir($code) . '/near.json'; }
function nearLock(string $code): string { return 'near-' . slug($code, 12); }
function nearSecs(): float { return liveCfg('near_seconds', 10); }
// Check the current policy when sending every response. A peer's last ping
// might have been a few seconds before the teacher changed the setting.
function nearName(array $v, array $class): ?array {
    $show = $class['show'] ?? 'cadet';
    if ($show === 'ship') return ($v['ship'] ?? '') !== '' ? ['cadet' => '', 'ship' => $v['ship']] : null;
    if (($v['cadet'] ?? '') === '') return null;
    return ['cadet' => $v['cadet'], 'ship' => $show === 'first' ? '' : ($v['ship'] ?? '')];
}
/* the five part colours, from the server's copy of the saved game (never from the page): 0 red, 1 green, 2 light blue, 3 gold; null when not fitted */
/* the painted cadet a child picked (1 to 8), from the server's copy of the saved game */
function nearLook(array $s): int { $c = $s['state']['cadet'] ?? ($s['state']['tally']['cadet'] ?? 1); return is_int($c) && $c >= 1 && $c <= 8 ? $c : 1; }
function nearTiers(array $s): array { $pv = is_array($s['state']['pv'] ?? null) ? $s['state']['pv'] : []; $t = [];
    foreach (NEAR_PARTS as $p) { $i = $pv[$p]['i'] ?? null; $t[] = is_int($i) && $i >= 0 && $i <= 3 ? $i : null; } return $t; }
/* where the iPad says it is, cleaned; null if any id is not on the lists */
function nearWhere(array $in): ?array {
    $w = (string)($in['where'] ?? ''); $g = (string)($in['g'] ?? '');
    if ($w === 'galaxy') return in_array($g, NEAR_GALAXIES, true) ? ['where' => 'galaxy', 'g' => $g] : null;
    if ($w === 'place') { $pl = (string)($in['place'] ?? ''); if (!in_array($g, NEAR_GALAXIES, true) || !in_array($pl, NEAR_PLACES, true)) return null; $o = ['where' => 'place', 'g' => $g, 'place' => $pl];
        /* a room and a spot, only where classmates are drawn; a room not on the list, or a spot outside the picture, is refused */
        if (array_key_exists('room', $in) && isset(NEAR_ROOMS[$pl])) { $rm = (string)$in['room']; $x = $in['x'] ?? null; $y = $in['y'] ?? null; [$W, $H] = NEAR_SIZE[$pl];
            if (!in_array($rm, NEAR_ROOMS[$pl], true) || !is_numeric($x) || !is_numeric($y) || $x < 0 || $y < 0 || $x > $W || $y > $H) return null;
            $o += ['room' => $rm, 'x' => round((float)$x, 1), 'y' => round((float)$y, 1), 'face' => in_array($in['face'] ?? '', NEAR_FACES, true) ? (string)$in['face'] : 'front']; }
        return $o; }
    if ($w === 'fly') { $a = (string)($in['from'] ?? ''); $b = (string)($in['to'] ?? ''); $k = $in['part'] ?? null;
        if (!in_array($a, NEAR_GALAXIES, true) || !in_array($b, NEAR_GALAXIES, true) || $a === $b || !is_numeric($k)) return null;
        return ['where' => 'fly', 'from' => $a, 'to' => $b, 'part' => round(max(0, min(1, (float)$k)), 3)]; }
    return null; }

function nearAction(array $in, string $code, string $id, array $class): void {
    if (!nearOn($class)) out(['ok' => true, 'on' => false]);
    $now = microtime(true); $here = !array_key_exists('here', $in) || !empty($in['here']);
    $at = $here ? nearWhere($in) : null; if ($here && !$at) fail('That place is not known.', 400);
    $me = needStudent(); $mine = null;
    if ($here && liveVisible($me, $class)) $mine = ['t' => $now, 'at' => $at, 'busy' => !empty($in['busy']), 'hid' => liveHid($code, $id), 'tiers' => nearTiers($me), 'own' => stationDone($me), 'look' => nearLook($me)] + nearName(liveRecordName($me), $class);
    $all = withLocks([nearLock($code)], static function () use ($code, $id, $mine, $now) {
        $n = readJson(nearPath($code)) ?? []; $n = is_array($n['c'] ?? null) ? $n['c'] : [];
        if ($mine) $n[$id] = $mine; else unset($n[$id]);
        foreach ($n as $k => $v) if ($now - (float)($v['t'] ?? 0) > 60) unset($n[$k]);      // gone a minute: out of the file, so it stays small
        writeJson(nearPath($code), ['c' => $n]); return $n; });
    $mates = [];
    foreach ($all as $k => $v) { if ($k === $id || $now - (float)$v['t'] > nearSecs()) continue;
        $label = nearName($v, $class); if (!$label) continue;
        $at2 = $v['at']; if (!$at || ($at['place'] ?? '') !== ($at2['place'] ?? '') || ($at['room'] ?? null) === null || ($at['room'] ?? '') !== ($at2['room'] ?? '')) unset($at2['room'], $at2['x'], $at2['y'], $at2['face']);      // a classmate's spot goes only to a cadet in the same room
        $here = $at && ($at['where'] ?? '') === 'galaxy' && ($v['at']['where'] ?? '') === 'galaxy' && ($v['at']['g'] ?? '') === ($at['g'] ?? '');      // "own ship or not" only for the ships that can be asked: at my galaxy
        $mates[] = $label + ['id' => (string)$v['hid'], 'tiers' => $v['tiers'], 'busy' => !empty($v['busy'])] + ($here ? ['own' => !empty($v['own'])] : []) + $at2 + (isset($at2['room']) ? ['look' => (int)($v['look'] ?? 1)] : []); }
    usort($mates, static function ($a, $b) { return strcmp($a['cadet'] . $a['ship'], $b['cadet'] . $b['ship']); });
    $bc = battleCount($me['state'] ?? null, (int)($me['live_used'] ?? 0));
    out(['ok' => true, 'on' => true, 'show' => $class['show'] ?? 'cadet', 'mates' => $mates, 'every' => 2, 'live' => liveOn($class), 'me' => ['own' => stationDone($me)], 'left' => $bc['left'], 'next' => $bc['next']] + nearInvites($code, $id, $me, $now, $class));
}
/* [0.4.4] the battle from space: the invites asked in space, as the battle room tells them (room.json), and the battle this cadet is in.
   Only the cadets in an invite are read, never the whole class. */
function nearInvites(string $code, string $id, array $me, float $now, array $class): array {
    if (!liveOn($class)) return ['invites' => [], 'sent' => null, 'answer' => null, 'battle' => null];
    $r = readJson(roomPath($code)) ?? []; $who = []; $rec = static function (string $sid) use ($code, &$who) { if (!array_key_exists($sid, $who)) $who[$sid] = readJson(studentPath($code, $sid)); return $who[$sid]; };
    $card = static function (string $sid) use ($code, $rec, $class) { $s = $rec($sid); return $s && liveVisible($s, $class) ? ['id' => liveHid($code, $sid)] + liveName($s, $class) + ['own' => stationDone($s)] : null; };
    $invites = []; $sent = null; $answer = null;
    foreach ((array)($r['invites'] ?? []) as $iid => $v) { if (($v['where'] ?? '') !== 'space' || !liveVisible($me, $class)) continue; $open = ($v['status'] ?? 'open') === 'open'; $live = $now <= (float)$v['ends'];
        if ($v['to'] === $id && $open && $live && ($c = $card($v['from']))) $invites[] = ['id' => $iid, 'from' => $c, 'kind' => liveKind($v['kind'] ?? ''), 'ends_in' => (int)ceil((float)$v['ends'] - $now)];
        if ($v['from'] === $id && ($c = $card($v['to']))) { if ($open && $live) $sent = ['id' => $iid, 'to' => $c, 'kind' => liveKind($v['kind'] ?? ''), 'ends_in' => (int)ceil((float)$v['ends'] - $now)];
            elseif ($now > (float)$v['ends'] + 30) {}      // an old answer is not told again (the battle room drops it then too)
            elseif (($v['status'] ?? '') === 'no') $answer = $c['cadet'] . ' said no thanks.'; elseif ($open && !$live) $answer = $c['cadet'] . ' did not answer in time.'; } }
    $battle = null;
    if (!empty($me['live'])) { $bb = liveFresh($code, (string)$me['live']); $seat = $bb ? array_search($id, $bb['seats'], true) : false;
        if ($bb && $seat !== false && liveIn($bb, $id)) $battle = ['id' => $bb['id'], 'seat' => (int)$seat, 'with' => livePeer($bb, (int)$seat, $class)]; }
    return ['invites' => $invites, 'sent' => $sent, 'answer' => $answer, 'battle' => $battle];
}
/* [0.4.4] may this cadet ask that classmate for a battle in space? '' if yes; else the words why (Grade 3). Read from near.json, never from the page. */
function nearCanMeet(string $code, string $id, array $to, array $class, float $now): string {
    $who = liveName($to, $class)['cadet'];
    if (!nearOn($class)) return 'Seeing each other is off today.';
    $n = readJson(nearPath($code)) ?? []; $n = is_array($n['c'] ?? null) ? $n['c'] : []; $a = $n[$id] ?? null; $b = $n[$to['id']] ?? null;
    $me = readJson(studentPath($code, $id)) ?? [];
    if (!empty($me['live']) && liveIn(liveFresh($code, (string)$me['live']), $id)) return 'Finish your battle first.';      // the words fit what the asker is doing
    if (!$a || $now - (float)$a['t'] > nearSecs() || ($a['at']['where'] ?? '') !== 'galaxy') return 'Stop your ship by a galaxy first.';
    if (!empty($a['busy'])) return 'Finish what you are doing first.';
    if (!$b || $now - (float)$b['t'] > nearSecs() || ($b['at']['where'] ?? '') === 'place') return "$who is not out in space now.";
    if (($b['at']['where'] ?? '') !== 'galaxy' || ($b['at']['g'] ?? '') !== ($a['at']['g'] ?? '')) return "$who's ship is not at your galaxy. Fly there to meet it.";
    if (!empty($b['busy'])) return "$who is busy now.";
    $r = readJson(roomPath($code)) ?? []; $no = (float)(($r['noes'] ?? [])[$id . '>' . $to['id']] ?? 0);
    if ($no && $now - $no < liveCfg('near_block', 300)) return "$who said no thanks a moment ago. You can ask again in a few minutes.";
    return ''; }

// A quick off/on should not resurrect an old invitation or summon a player
// whose last map or room visit was before the change. Saved matches are separate.
function clearPresence(string $code, bool $liveChanged, bool $nearChanged): void {
    withLocks([roomLock($code), nearLock($code)], static function () use ($code, $liveChanged, $nearChanged) {
        if ($nearChanged) writeJson(nearPath($code), ['c' => []]);
        $room = readJson(roomPath($code));
        if (!$room) return;
        if ($liveChanged) $room['here'] = [];
        foreach ($room['invites'] ?? [] as $key => $v) {
            if ($liveChanged || ($v['where'] ?? '') === 'space') unset($room['invites'][$key]);
        }
        writeJson(roomPath($code), $room);
    });
}

/* the Desk: how many are in space and in places now (first names are not needed for this) */
function teacherNear(string $code, array $class): void {
    $n = readJson(nearPath($code)) ?? []; $now = microtime(true); $space = 0; $places = 0;
    foreach ((is_array($n['c'] ?? null) ? $n['c'] : []) as $v) { if ($now - (float)($v['t'] ?? 0) > nearSecs()) continue; if (($v['at']['where'] ?? '') === 'place') $places++; else $space++; }
    out(['ok' => true, 'on' => nearOn($class), 'space' => $space, 'places' => $places]);
}
